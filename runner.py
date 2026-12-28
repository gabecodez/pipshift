"""Local, opt-in conversations. The browser can choose a harness, never a command or path."""
import json
import os
from pathlib import Path
import secrets
import shutil
import signal
import subprocess
import sys
import tempfile
from threading import Thread
import time
import uuid

from discovery import local_id
from office import environment, pin_note, NOTE_LIMIT, STYLE, style_change


def commands():
    return {name: path for name, exe in (("OpenCode", "opencode"), ("Pi", "pi"), ("Claude Code", "claude"))
            if (path := shutil.which(exe))}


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
    else:
        env["OPENCODE_CONFIG_CONTENT"] = '{"permission":{"*":"deny"}}'
        args = [exe, "run", "--standalone", "--format", "json", "--session", sid]
    # Use stdin even for prompts beginning with flags, @paths or shell syntax.
    with subprocess.Popen(args, cwd=directory, env=env, stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                          creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0,
                          start_new_session=True) as process:
        try:
            raw, _ = process.communicate(prompt.encode(), timeout=180)
        except subprocess.TimeoutExpired:
            if os.name == "posix":
                try:
                    os.killpg(process.pid, signal.SIGKILL)
                except ProcessLookupError:
                    pass
            else:
                process.kill()
            process.communicate()
            raise
        if process.returncode:
            raise ValueError("CLI failed")
    output = raw.decode("utf-8", errors="replace").strip()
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
        self.tools = commands()
        self.notes = []
        self.sessions = {}
        self.dismissed = {}

    def merge(self, rows, local):
        now = time.monotonic()
        self.dismissed = {k: t for k, t in self.dismissed.items() if t > now}
        active = {s["agent"]["harness"] for s in self.sessions.values() if s["agent"]["state"] == "active"}
        visible = [a for a in rows if a["id"] not in self.sessions and a["id"] not in self.dismissed
                   and not (a.get("presenceOnly") and a.get("harness") in active)]
        if local:
            # Keep launch/close locking independent of the live animation.
            phases = {row["id"]: row.get("state") for row in rows}
            for session in self.sessions.values():
                agent = session["agent"].copy()
                phase = phases.get(agent["id"])
                if agent["state"] == "active" and phase in ("thinking", "working"):
                    agent["state"] = phase
                visible.append(agent)
        return visible

    def action(self, command, data, rows=()):
        if command == "tools":
            return 200, {"tools": list(self.tools)}
        uid = data.get("id")
        if command != "create":
            if not isinstance(uid, str) or uid not in self.sessions:
                return 404, {"error": "This desk has closed."}
            session = self.sessions[uid]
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
            if len(self.sessions) >= 24:
                return 409, {"error": "Close an unused desk before creating another."}
            sid = "ses_" + secrets.token_hex(14) if harness == "OpenCode" else str(uuid.uuid4())
            uid = local_id(harness, sid)
            agent = dict(id=uid, name=harness+" "+uid[-3:].upper(), harness=harness,
                         managed=True, progress=None, history=[])
            session = dict(sid=sid, agent=agent, folder=tempfile.TemporaryDirectory(prefix="pipshift-"))
            self.sessions[uid] = session
        agent = session["agent"]
        agent.update(task=prompt, state="active", output="", failure="", completionId=secrets.token_hex(8))
        session["pin"] = data.get("pin") is True
        agent["personalize"] = data.get("personalize", agent.get("personalize", False)) is True
        context = None
        if data.get("environment") is True:
            team = {a["id"]: a for a in rows}
            team[uid] = agent
            context = environment(list(team.values()), uid)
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
            output = invoke(self.tools[harness], harness, session["sid"], session["folder"].name,
                            message, resume=bool(agent["history"]))
        except subprocess.TimeoutExpired:
            failure = "The agent timed out after 3 minutes. Try a shorter prompt."
        except Exception:
            failure = f"{harness} could not reply. Check the CLI version, sign-in and model settings."
        with self.lock:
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
