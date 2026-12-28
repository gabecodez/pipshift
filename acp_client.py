"""Minimal ACP v1 stdio client. One process, session and outstanding turn per desk."""
import json
from contextlib import contextmanager
import os
from queue import Queue, Empty, Full
import signal
import subprocess
from threading import Event, Thread, Timer
import time


class AgentError(Exception):
    """An error suitable for the office UI, without raw provider diagnostics."""


def model_options(result):
    """Return only model choices, never modes, approval policies or effort."""
    for option in result.get("configOptions") or []:
        if option.get("type") != "select" or option.get("category", option["id"]) != "model":
            continue
        ids = [item["value"] for group in option["options"]
               for item in group.get("options", [group])]
        return option["id"], ids, option.get("currentValue")
    # Earlier ACP implementations expose a dedicated model selector.
    models = result.get("models") or {}
    return None, [row["modelId"] for row in models.get("availableModels", [])], models.get("currentModelId")


def stop_process(process):
    if process.poll() is None:
        try:
            if os.name == "posix":
                os.killpg(process.pid, signal.SIGKILL)
            else:
                process.kill()
        except OSError:
            pass


class Client:
    def __init__(self, argv, directory, env, timeout=180):
        self.directory = directory
        self.timeout = timeout
        self.seq = 0
        self.session = None
        self.dead = Event()
        self.events = Queue(maxsize=256)
        self.process = subprocess.Popen(
            argv, cwd=directory, env=env, start_new_session=True,
            creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0,
            stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
            bufsize=0)
        Thread(target=self._read, daemon=True).start()

    def _read(self):
        import io
        try:
            with io.BufferedReader(self.process.stdout) as stream:
                while not self.dead.is_set():
                    line = stream.readline(2**20)
                    if not line or not line.endswith(b"\n"):
                        break
                    if not line.strip():
                        continue
                    msg = json.loads(line)
                    if not isinstance(msg, dict):
                        break
                    self.events.put_nowait(msg)
        except (OSError, ValueError, Full, RecursionError):
            pass
        finally:
            try:
                self.events.put_nowait(None)
            except Full:
                self.close()

    def close(self):
        self.dead.set()
        stop_process(self.process)
        self.process.stdin.close()
        try:
            self.process.wait(timeout=2)
        except subprocess.TimeoutExpired:
            pass

    def _send(self, **data):
        line = memoryview((json.dumps({"jsonrpc": "2.0", **data}) + "\n").encode())
        while line:
            count = self.process.stdin.write(line)
            if not count:
                raise BrokenPipeError()
            line = line[count:]

    def _call(self, method, params, deadline, chunks=None, activity=None):
        self.seq += 1
        self._send(id=self.seq, method=method, params=params)
        size = 0
        running = set()
        while True:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise Empty()
            event = self.events.get(timeout=remaining)
            if event is None or self.dead.is_set():
                raise AgentError("ACP stopped. Check CLI support, account sign-in and provider settings.")
            if "method" in event:
                if "id" in event:
                    # No terminal, filesystem or approval capabilities are delegated.
                    if event["method"] == "session/request_permission":
                        self._send(id=event["id"], result={"outcome": {"outcome": "cancelled"}})
                    else:
                        self._send(id=event["id"], error={"code": -32601, "message": "Unsupported method"})
                    continue
                data = event.get("params", {})
                if (chunks is None or event["method"] != "session/update"
                        or data.get("sessionId") != self.session):
                    continue
                update = data.get("update", {})
                kind = update.get("sessionUpdate")
                if kind == "usage_update":
                    from inspection import context
                    self.context_usage = context(update.get("used"), update.get("size"))
                content = update.get("content", {})
                if activity and kind in ("tool_call", "tool_call_update", "agent_thought_chunk", "agent_message_chunk"):
                    if kind.startswith("tool_call"):
                        key = update.get("toolCallId", "")
                        if update.get("status") in ("completed", "failed", "cancelled"):
                            running.discard(key)
                        else:
                            running.add(key)
                        activity("working" if running else "active")
                    elif not running or running == {""}:
                        activity("thinking" if kind == "agent_thought_chunk" else "active")
                if kind == "agent_message_chunk" and content.get("type") == "text" and size < 16000:
                    chunk = content["text"][:16000-size]
                    chunks.append(chunk)
                    size += len(chunk)
                continue
            if event.get("id") != self.seq:
                continue
            if "error" in event:
                if event["error"].get("code") == -32000:
                    raise AgentError("Sign in to the harness from its CLI, then try again.")
                raise AgentError("The ACP agent rejected the request. Check its version and sign-in.")
            return event["result"]

    def initialize(self, deadline):
        result = self._call("initialize", {"protocolVersion": 1, "clientCapabilities": {},
                            "clientInfo": {"name": "pipshift", "version": "0.6.0"}}, deadline)
        if result.get("protocolVersion") != 1:
            raise AgentError("This harness needs ACP v1 support.")
        return result

    @contextmanager
    def _deadline(self):
        deadline = time.monotonic() + self.timeout
        # Bound blocked writes on every OS as well as reads.
        timer = Timer(self.timeout, stop_process, (self.process,))
        timer.daemon = True
        timer.start()
        try:
            yield deadline
        except Empty as exc:
            raise subprocess.TimeoutExpired("ACP", self.timeout) from exc
        finally:
            timer.cancel()

    def _start(self, deadline):
        self.initialize(deadline)
        result = self._call("session/new", {"cwd": self.directory, "mcpServers": []}, deadline)
        self.session = result["sessionId"]
        if not isinstance(self.session, str) or not self.session:
            raise AgentError("Invalid ACP session.")
        return result

    def models(self):
        with self._deadline() as deadline:
            return model_options(self._start(deadline))[1]

    def _select_model(self, result, model, deadline):
        config, choices, current = model_options(result)
        if model not in choices:
            raise AgentError("Model unavailable. Reopen Create to refresh the harness’s models.")
        if current == model:
            return
        if config is None:
            self._call("session/set_model", {"sessionId": self.session, "modelId": model}, deadline)
            return
        changed = self._call("session/set_config_option", {
            "sessionId": self.session, "configId": config, "value": model,
        }, deadline)
        if model_options(changed)[2] != model:
            raise AgentError("The harness did not confirm the selected model. No prompt was sent.")

    def turn(self, prompt, activity=None, model=None):
        with self._deadline() as deadline:
            if self.session is None:
                result = self._start(deadline)
                if model:
                    self._select_model(result, model, deadline)
            chunks = []
            result = self._call("session/prompt", {"sessionId": self.session,
                                "prompt": [{"type": "text", "text": prompt}]}, deadline, chunks, activity)
            answer = "".join(chunks).strip()
            if result.get("stopReason") != "end_turn" or not answer:
                raise AgentError("No complete reply. Check the harness for sign-in or permission requests.")
            return answer
