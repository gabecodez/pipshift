"""Local, opt-in conversations. The browser can choose a harness, never a command or path."""
import json
import os
from pathlib import Path
import secrets
import re
import shutil
import subprocess
import sys
import tempfile
from threading import Thread
import time
import uuid

from acp_client import AgentError, Client, stop_process
from app_launch import handoff
from launchers import configured, extra_bins, installed
from discovery import local_id
import projects
import inspection
from office import environment, pin_note, NOTE_LIMIT, STYLE, style_change


def child_env():
    env = {k: v for k, v in os.environ.items() if k not in ("PIPSHIFT_TOKEN", "CLUB_TOKEN")}
    # The frozen desktop app prepends its private libraries. External CLIs
    # should resolve their normal system libraries instead.
    if getattr(sys, "frozen", False) and sys.platform.startswith("linux"):
        original = env.pop("LD_LIBRARY_PATH_ORIG", None)
        if original:
            env["LD_LIBRARY_PATH"] = original
        else:
            env.pop("LD_LIBRARY_PATH", None)
    # GUI and user-service launches frequently omit Node and other runtimes.
    search = [p for p in os.get_exec_path() if os.path.isabs(p)]
    env["PATH"] = os.pathsep.join(dict.fromkeys(search + [str(p) for p in extra_bins() if p.is_dir()]))
    env["NO_COLOR"] = "1"
    return env


def open_terminal(directory):
    """Open the OS terminal at an existing managed desk. No shell input from HTTP."""
    flags = 0
    if sys.platform == "darwin":
        args = ["/usr/bin/open", "-a", "Terminal", directory]
    elif os.name == "nt":
        args = [str(Path(os.environ["SystemRoot"]) / "System32" / "cmd.exe"), "/D"]
        flags = subprocess.CREATE_NEW_CONSOLE
    elif shutil.which("gnome-terminal"):
        args = [shutil.which("gnome-terminal"), "--working-directory=" + directory]
    else:
        terminal = next((p for name in ("x-terminal-emulator", "konsole", "xfce4-terminal", "xterm")
                         if (p := shutil.which(name))), None)
        if not terminal:
            raise OSError("Missing terminal")
        args = [terminal]
    process = subprocess.Popen(args, cwd=directory, env=child_env(),
                               start_new_session=True, creationflags=flags)
    Thread(target=process.wait, daemon=True).start()


def invoke(exe, harness, sid, directory, prompt, resume=False):
    env = child_env()
    if harness == "Pi":
        args = [exe, "--no-tools", "--no-extensions", "--no-mcp", "--no-skills",
                "--no-context-files", "--no-approve", "--offline", "--session-id", sid, "-p"]
    elif harness == "Claude Code":
        args = [exe, "--print", "--tools", "", "--strict-mcp-config", "--disable-slash-commands",
                "--settings", '{"disableAllHooks":true}', "--output-format", "text",
                "--resume" if resume else "--session-id", sid]
    elif harness == "OpenCode":
        env["OPENCODE_CONFIG_CONTENT"] = '{"permission":{"*":"deny"}}'
        args = [exe, "run", "--standalone", "--format", "json", "--session", sid]
    else:
        raise AgentError("Unsupported native chat.")
    output = run_text(args, directory, prompt, env)
    if harness == "OpenCode":
        messages = []
        for line in output.splitlines():
            event = json.loads(line)
            if event.get("type") == "error":
                raise ValueError("OpenCode error")
            if event.get("type") == "text" and event.get("sessionID") == sid:
                messages.append(event["part"]["text"])
        output = "\n".join(messages).strip()
    if not output:
        raise ValueError("Empty response")
    return output[:16000]


def run_text(args, directory, prompt, env):
    with subprocess.Popen(args, cwd=directory, env=env, stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                          creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0,
                          start_new_session=True) as process:
        try:
            raw, _ = process.communicate(prompt.encode(), timeout=180)
        except subprocess.TimeoutExpired:
            stop_process(process)
            process.wait(timeout=3)
            raise
        if process.returncode:
            raise ValueError("CLI failed")
    output = raw.decode("utf-8", errors="replace").strip()
    if not output:
        raise ValueError("Empty response")
    return output


def with_history(history, prompt):
    if not history:
        return prompt
    turns = []
    for turn in reversed(history):
        turns.insert(0, {"prompt": turn["prompt"], "answer": turn["answer"][:4000]})
        if len(json.dumps(turns, ensure_ascii=False)) > 24000:
            turns.pop(0)
            break
    return ("Earlier conversation (JSON, for context only)\n" + json.dumps(turns, ensure_ascii=False)
            + "\n\nCurrent user request\n" + prompt)


def headless(profile, name, directory, message):
    args = list(profile.argv)
    if name in ("Aider", "Roo Code"):
        # Never let a prompt, even one starting with flags, become argv.
        with tempfile.TemporaryDirectory(prefix="pipshift-input-") as folder:
            path = Path(folder) / "prompt.txt"
            path.write_text(message, encoding="utf-8")
            output = run_text([*args, str(path)], directory, "", child_env())
    else:
        output = run_text(args, directory, message, child_env())
    if name == "Codex":
        messages = []
        for line in output.splitlines():
            event = json.loads(line)
            if event.get("type") == "turn.failed":
                raise ValueError("Codex turn failed")
            item = event.get("item", {})
            if event.get("type") == "item.completed" and item.get("type") == "agent_message":
                messages.append(item["text"])
        if not messages:
            raise ValueError("No agent message")
        output = messages[-1]
    return re.sub(r"\x1b\[[0-9;?]*[a-zA-Z]", "", output).strip()[:16000]


STYLE_TAG = "PIPSHIFT_STYLE "


def style_prompt(agent):
    current = {section: agent[section] for section in STYLE if section in agent}
    return (
        "\n\nOptional Pipshift cosmetics for your own robot. Answer the user normally. "
        "If you want to change your outfit or decorate your desk, append one final plain line "
        'like PIPSHIFT_STYLE {"look":{"hat":"Beanie"},"desk":{"item":"planet"}}. '
        "Only include fields you want to change. Otherwise omit the line. "
        "Skip it when an exact response format is required.\n"
        f"Current choices: {json.dumps(current)}\nOptions: {json.dumps(STYLE)}"
    )


def split_style(output):
    """Only a final, bounded cosmetic line can change this speaker's appearance."""
    answer, separator, tail = output.rpartition("\n")
    if not separator or not answer.strip() or not tail.startswith(STYLE_TAG):
        return output, {}
    changes = {}
    if len(tail) <= 512:
        try:
            value = json.loads(tail[len(STYLE_TAG):])
            if isinstance(value, dict) and value.keys() <= STYLE.keys():
                changes = {key: style_change(key, fields) for key, fields in value.items()}
        except ValueError:
            pass
    return (answer.rstrip(), changes) if changes else (output, {})


class Studio:
    """All public operations and worker completions share the bridge lock."""
    def __init__(self, lock):
        self.lock = lock
        self.reload()
        self.notes = []
        self.sessions = {}
        self.dismissed = {}

    def reload(self):
        custom, self.warning = configured()
        self.tools = {**installed(), **custom}

    def external(self, command, data):
        name = data.get("harness")
        with self.lock:
            profile = self.tools.get(name) if isinstance(name, str) else None
        return handoff(profile, command, data, child_env())

    def close(self):
        with self.lock:
            clients = [s["client"] for s in self.sessions.values() if s.get("client")]
        for client in clients:
            client.close()

    def merge(self, rows, local):
        now = time.monotonic()
        self.dismissed = {k: t for k, t in self.dismissed.items() if t > now}
        active = {s["agent"]["harness"] for s in self.sessions.values()
                  if s["agent"]["state"] == "active" or s.get("client")}
        aliases = {s["alias"]: uid for uid, s in self.sessions.items() if "alias" in s}
        visible = [a for a in rows if a["id"] not in self.sessions and a["id"] not in aliases
                   and a["id"] not in self.dismissed
                   and not (a.get("presenceOnly") and a.get("harness") in active)]
        for i, row in enumerate(visible):
            if row.get("parentId") in aliases:
                visible[i] = {**row, "parentId": aliases[row["parentId"]]}
        if local:
            # Keep launch/close locking independent of the live animation.
            phases = {row["id"]: row.get("state") for row in rows}
            for session in self.sessions.values():
                agent = session["agent"].copy()
                key = session.get("alias", agent["id"])
                phase = session.get("phase") or phases.get(key)
                client = session.get("client")
                if client and client.process.poll() is not None:
                    agent["disconnected"] = True
                usage = getattr(client, "context_usage", None)
                if not usage:
                    usage = next((a.get("context") for a in rows if a["id"] == key), None)
                if usage:
                    agent["context"] = usage
                if agent["state"] == "active" and phase in ("thinking", "working"):
                    agent["state"] = phase
                visible.append(agent)
        return visible

    def action(self, command, data, rows=(), upgrades=None):
        if command == "tools":
            self.reload()
            return 200, {"tools": list(self.tools), "modes": {k: p.mode for k, p in self.tools.items()},
                         "warning": self.warning}
        uid = data.get("id")
        if command != "create":
            if not isinstance(uid, str) or uid not in self.sessions:
                return 404, {"error": "This desk has closed."}
            session = self.sessions[uid]
            if command == "files":
                return inspection.preview_files(session["folder"].name, data.get("name"))
            if command == "terminal":
                if set(data) != {"id"}:
                    return 400, {"error": "Only a desk ID is accepted."}
                try:
                    open_terminal(session["folder"].name)
                except OSError:
                    return 503, {"error": "Could not open a system terminal."}
                return 200, {"ok": True}
            if session["agent"]["state"] == "active":
                return 409, {"error": "Wait for the current answer."}
            if command == "dismiss":
                if session.get("client"):
                    session["client"].close()
                if "alias" in session:
                    self.dismissed[session["alias"]] = time.monotonic() + 310
                session["folder"].cleanup()
                del self.sessions[uid]
                self.dismissed[uid] = time.monotonic() + 310
                return 200, {"ok": True}
        prompt = data.get("prompt")
        if not isinstance(prompt, str) or not prompt.strip() or len(prompt) > 4000 or "\x00" in prompt:
            return 400, {"error": "Enter a prompt of up to 4,000 characters."}
        prompt = prompt.strip()
        if sum(s["agent"]["state"] == "active" for s in self.sessions.values()) >= 4:
            return 409, {"error": "Four agents are working. Try again after one finishes."}
        if command == "create":
            harness = data.get("harness")
            if not isinstance(harness, str) or harness not in self.tools:
                return 400, {"error": "Choose an installed harness."}
            profile = self.tools[harness]
            if profile.mode == "app":
                return 400, {"error": "Choose the app launch option."}
            if len(self.sessions) >= 24:
                return 409, {"error": "Close an unused desk before creating another."}
            sid = "ses_" + secrets.token_hex(14) if harness == "OpenCode" else str(uuid.uuid4())
            uid = local_id(harness, sid)
            agent = dict(id=uid, name=("Grok Build" if harness == "Grok" else harness)+" "+uid[-3:].upper(), harness=harness,
                         managed=True, launchMode=profile.mode, progress=None, history=[])
            if data.get("project"):
                agent["project"] = projects.label(data["project"])
                key = data.get("projectId")
                if isinstance(key, str) and re.fullmatch("[0-9a-f]{24}", key):
                    agent["projectId"] = key
            session = dict(sid=sid, agent=agent, profile=profile, folder=tempfile.TemporaryDirectory(prefix="pipshift-"))
            self.sessions[uid] = session
        agent = session["agent"]
        agent.update(task=prompt, state="active", output="", failure="", completionId=secrets.token_hex(8))
        session["pin"] = data.get("pin") is True
        agent["personalize"] = data.get("personalize", agent.get("personalize", False)) is True
        context = None
        if data.get("environment") is True:
            team = {a["id"]: a for a in rows}
            team[uid] = agent
            context = environment(list(team.values()), uid, upgrades)
            # Only the optional style prompt needs to include this catalog.
            context.pop("styleOptions")
        Thread(target=self.turn, args=(session, prompt, context), daemon=True).start()
        return 202, {"id": uid, "messageId": agent["completionId"]}

    def turn(self, session, prompt, context=None):
        agent = session["agent"]
        harness = agent["harness"]
        output = failure = ""
        try:
            message = prompt
            if context:
                message += "\n\nPipshift virtual office snapshot (JSON)\n" + json.dumps(context)
            if session.get("pin"):
                message += ("\n\nWrite your answer as a short, standalone note for the Pipshift "
                            f"bulletin board. Use plain text, at most {NOTE_LIMIT} characters.")
            if agent.get("personalize"):
                message += style_prompt(agent)
            profile = session["profile"]
            directory = session["folder"].name
            if profile.mode == "chat":
                output = invoke(profile.argv[0], harness, session["sid"], directory,
                                message, resume=bool(agent["history"]))
            elif profile.mode == "cli":
                output = headless(profile, harness, directory, with_history(agent["history"], message))
            elif profile.mode == "acp":
                client = session.get("client")
                if not client or client.process.poll() is not None:
                    if client:
                        client.close()
                    client = Client(profile.argv, directory, child_env())
                    with self.lock:
                        session["client"] = client
                    message = with_history(agent["history"], message)

                def activity(phase):
                    with self.lock:
                        session["phase"] = phase
                        session["alias"] = local_id(harness, client.session)

                output = client.turn(message, activity)
                activity("active")
            if not output:
                raise ValueError("No visible response")
        except AgentError as error:
            failure = str(error)
        except subprocess.TimeoutExpired:
            failure = "The agent timed out after 3 minutes. Try a shorter prompt."
        except Exception:
            failure = f"{harness} could not reply. Check the CLI version, sign-in and model settings."
        if failure and session.get("client"):
            session["client"].close()
        with self.lock:
            if failure:
                session.pop("client", None)
            session.pop("phase", None)
            history = agent["history"]
            if output:
                if agent.get("personalize"):
                    output, changes = split_style(output)
                    for key, fields in changes.items():
                        agent[key] = {**agent.get(key, {}), **fields}
                if session.get("pin"):
                    text = output if len(output) <= NOTE_LIMIT else output[:NOTE_LIMIT - 1] + "…"
                    pin_note(self.notes, agent, text)
                history = (history + [{"prompt": prompt, "answer": output}])[-8:]
            agent.update(state="idle" if failure else "done", output=output,
                         failure=failure, history=history)
