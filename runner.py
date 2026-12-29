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
from threading import BoundedSemaphore, Thread, Timer
import time
import uuid

from acp_client import AgentError, Client, stop_process
from app_launch import handoff
from launchers import configured, extra_bins, installed
from discovery import CALLS, known_wait, local_id
import projects
import inspection
import model_choices
from office import environment, pin_note, NOTE_LIMIT, STYLE, style_change


def child_env(harness=None):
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
    # Pi's managed shim uses /usr/bin/env node. A desktop session can put
    # an obsolete system Node ahead of the user's installed nvm runtime.
    if harness == "Pi" and os.name != "nt":
        runtime = next((p for p in extra_bins() if p.parent.parent.name == "node"
                        and (p / "node").is_file()), None)
        if runtime:
            search.insert(0, str(runtime))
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


def project_directory(label):
    """Allocate an empty, durable workspace. Browser input never selects a path."""
    root = Path.home() / "Pipshift Projects"
    root.mkdir(mode=0o700, exist_ok=True)
    if root.is_symlink() or root.resolve() != Path.home().resolve() / root.name:
        raise OSError("Unexpected project directory")
    slug = re.sub("[^a-zA-Z0-9]+", "-", label).strip("-")[:48] or "project"
    return tempfile.mkdtemp(prefix=slug + "-", dir=root)


def opencode_config(build):
    # The legacy task key maps to subagent in OpenCode 2. Keep shell, MCP
    # and external_directory denied. These are CLI rules, not OS isolation.
    rules = {"*": "deny"}
    if build:
        files = {"*": "allow", "*.env*": "deny", "*.git/*": "deny",
                 "*.opencode/*": "deny", "*opencode.json*": "deny"}
        rules.update(read=files, edit=files, glob="allow", grep="allow",
                     task={"general": "allow", "explore": "allow"})
    return json.dumps({"permission": rules})


def invoke(exe, harness, sid, directory, prompt, resume=False, model=None, build=False):
    env = child_env(harness)
    if harness == "Pi":
        args = [exe, "--no-tools", "--no-extensions", "--no-mcp", "--no-skills",
                "--no-context-files", "--no-approve", "--offline", "--session-id", sid, "-p"]
    elif harness == "Claude Code":
        args = [exe, "--print", "--tools", "", "--strict-mcp-config", "--disable-slash-commands",
                "--settings", '{"disableAllHooks":true}', "--output-format", "text",
                "--resume" if resume else "--session-id", sid]
    elif harness == "OpenCode":
        env["OPENCODE_CONFIG_CONTENT"] = opencode_config(build)
        args = [exe, "run", "--standalone", "--format", "json", "--session", sid]
        if build:
            args.extend(["--agent", "build"])
    else:
        raise AgentError("Unsupported native chat.")
    if model:
        args.extend(["--model", model])
    output = run_text(args, directory, prompt, env, timeout=900) if build else run_text(args, directory, prompt, env)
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


def run_text(args, directory, prompt, env, timeout=180):
    with subprocess.Popen(args, cwd=directory, env=env, stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                          creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0,
                          start_new_session=True) as process:
        try:
            raw, _ = process.communicate(prompt.encode(), timeout=timeout)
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


def codex_stream(args, directory, message, activity):
    """Read structured progress while exec runs. Retain only visible replies."""
    with subprocess.Popen(args, cwd=directory, env=child_env(), stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                          creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0,
                          start_new_session=True) as process:
        timeout = Timer(180, stop_process, (process,))
        timeout.daemon = True
        timeout.start()
        running = set()
        answer = ""
        try:
            process.stdin.write(message.encode())
            process.stdin.close()
            for line in process.stdout:
                event = json.loads(line)
                kind, item = event.get("type"), event.get("item") or {}
                if kind == "turn.failed":
                    raise ValueError("Codex turn failed")
                if kind == "turn.started":
                    activity("thinking")
                if kind not in ("item.started", "item.updated", "item.completed"):
                    continue
                done = kind == "item.completed"
                tag = item.get("type")
                if tag in CALLS:
                    key = item.get("id", tag)
                    if kind == "item.updated" and key in running:
                        continue
                    if done:
                        running.discard(key)
                    else:
                        running.add(key)
                    until = None
                    if kind == "item.started" and len(running) == 1 and tag == "command_execution":
                        until = known_wait(item.get("command"), int(time.time() * 1000))
                    activity("working" if running else "thinking", True, until)
                elif tag == "reasoning" and not running:
                    activity("thinking")
                elif tag == "agent_message":
                    if done:
                        answer = item["text"]
                    if not running:
                        activity("active")
            if process.wait():
                if not timeout.is_alive():
                    raise subprocess.TimeoutExpired("Codex", 180)
                raise ValueError("CLI failed")
            return answer[:16000]
        finally:
            timeout.cancel()
            stop_process(process)


def headless(profile, name, directory, message, model=None, activity=None):
    args = list(profile.argv)
    if model:
        # Keep the stdin marker or the prompt file flag at the end.
        index = -1 if args[-1] in ("-", "--message-file", "--prompt-file", "-p", "-x") else len(args)
        args[index:index] = ["--model", model]
    if name == "Codex":
        output = codex_stream(args, directory, message, activity or (lambda *_: None))
    elif name in ("Aider", "Roo Code"):
        # Never let a prompt, even one starting with flags, become argv.
        with tempfile.TemporaryDirectory(prefix="pipshift-input-") as folder:
            path = Path(folder) / "prompt.txt"
            path.write_text(message, encoding="utf-8")
            output = run_text([*args, str(path)], directory, "", child_env())
    else:
        output = run_text(args, directory, message, child_env())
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
        self.catalog_slots = BoundedSemaphore(3)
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
        if command != "models":
            return handoff(profile, command, data, child_env())
        if not profile or set(data) - {"harness", "provider"}:
            return 400, {"error": "Choose an installed harness."}
        if not self.catalog_slots.acquire(blocking=False):
            return 429, {"error": "Model lists are busy. Try again shortly."}
        try:
            if profile.mode == "app":
                return handoff(profile, command, data, child_env())
            return 200, {"models": model_choices.list_models(name, profile, child_env(name))}
        except AgentError as exc:
            return 503, {"error": str(exc)}
        except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError, AttributeError):
            return 503, {"error": "Couldn’t load models. Check the harness and sign-in."}
        finally:
            self.catalog_slots.release()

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
        if local:
            # Keep launch/close locking independent of the live animation.
            readings = {row["id"]: row for row in rows}
            for session in self.sessions.values():
                agent = session["agent"].copy()
                key = session.get("alias", agent["id"])
                reading = readings.get(key, {})
                phase = session.get("phase") or reading.get("state")
                if agent["state"] == "active":
                    agent.update({k: reading[k] for k in ("terminal", "compacting", "talkingTo") if k in reading})
                    if not session.get("phase"):
                        agent.update({k: reading[k] for k in ("toolEvent", "toolWaitUntil") if k in reading})
                client = session.get("client")
                if client and client.process.poll() is not None:
                    agent["disconnected"] = True
                usage = getattr(client, "context_usage", None)
                if not usage:
                    usage = reading.get("context")
                if usage:
                    agent["context"] = usage
                if agent["state"] == "active" and phase in ("thinking", "working"):
                    agent["state"] = phase
                visible.append(agent)
        for i, row in enumerate(visible):
            links = {field: aliases[row[field]] for field in ("parentId", "talkingTo")
                     if row.get(field) in aliases}
            if links:
                visible[i] = {**row, **links}
        return visible

    def action(self, command, data, rows=(), upgrades=None):
        if command == "tools":
            self.reload()
            return 200, {"tools": list(self.tools), "modes": {k: p.mode for k, p in self.tools.items()},
                         "modelSources": {k: model_choices.source(k, p) for k, p in self.tools.items()},
                         "warning": self.warning}
        if "build" in data and (command != "create" or type(data["build"]) is not bool):
            return 400, {"error": "Choose project access when starting a new desk."}
        if command != "create" and "model" in data:
            return 400, {"error": "Choose a model when starting a new desk."}
        uid = data.get("id")
        if command != "create":
            if not isinstance(uid, str) or uid not in self.sessions:
                return 404, {"error": "This desk has closed."}
            session = self.sessions[uid]
            if command == "files":
                return inspection.preview_files(session["directory"], data.get("name"))
            if command == "terminal":
                if set(data) != {"id"}:
                    return 400, {"error": "Only a desk ID is accepted."}
                try:
                    open_terminal(session["directory"])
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
                if session.get("folder"):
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
            if data.get("build") and (harness != "OpenCode" or profile.mode != "chat"):
                return 400, {"error": "Build project requires the native OpenCode launcher."}
            if profile.mode == "app":
                return 400, {"error": "Choose the app launch option."}
            model = data.get("model", "")
            use_acp = model_choices.source(harness, profile) == "acp"
            if model != "" and not model_choices.valid_model(model, acp=use_acp):
                return 400, {"error": "Enter a valid model ID of up to 200 characters."}
            if len(self.sessions) >= 24:
                return 409, {"error": "Close an unused desk before creating another."}
            sid = "ses_" + secrets.token_hex(14) if harness == "OpenCode" else str(uuid.uuid4())
            uid = local_id(harness, sid)
            agent = dict(id=uid, name=("Grok Build" if harness == "Grok" else harness)+" "+uid[-3:].upper(), harness=harness,
                         managed=True, launchMode=profile.mode, progress=None, history=[])
            if model:
                agent["model"] = model
            if data.get("project"):
                agent["project"] = projects.label(data["project"])
                key = data.get("projectId")
                if isinstance(key, str) and re.fullmatch("[0-9a-f]{24}", key):
                    agent["projectId"] = key
            session = dict(sid=sid, agent=agent, profile=profile)
            if data.get("build"):
                try:
                    session["directory"] = agent["projectFolder"] = project_directory(agent.get("project", "project"))
                except OSError:
                    return 503, {"error": "Couldn’t create a folder under ~/Pipshift Projects."}
            else:
                session["folder"] = tempfile.TemporaryDirectory(prefix="pipshift-")
                session["directory"] = session["folder"].name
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
            directory = session["directory"]
            model = agent.get("model")

            def activity(phase, tool=False, until=None):
                with self.lock:
                    agent.pop("toolWaitUntil", None)
                    if until:
                        agent["toolWaitUntil"] = until
                    if phase == "working" or (tool and session.get("phase") != "working"):
                        agent["toolEvent"] = secrets.token_hex(8)
                    session["phase"] = phase
                    if session.get("client"):
                        session["alias"] = local_id(harness, session["client"].session)

            if profile.mode == "chat":
                output = invoke(profile.argv[0], harness, session["sid"], directory,
                                message, resume=bool(agent["history"]), model=model,
                                build=bool(agent.get("projectFolder")))
            elif profile.mode == "cli":
                output = headless(profile, harness, directory, with_history(agent["history"], message),
                                  model, activity)
            elif profile.mode == "acp":
                argv = profile.argv
                if model and model_choices.source(harness, profile) == "custom":
                    argv = (*argv, "--model", model)
                    model = None
                client = session.get("client")
                if not client or client.process.poll() is not None:
                    if client:
                        client.close()
                    client = Client(argv, directory, child_env())
                    with self.lock:
                        session["client"] = client
                    message = with_history(agent["history"], message)

                output = client.turn(message, activity, model=model)
                activity("active")
            if not output:
                raise ValueError("No visible response")
        except AgentError as error:
            failure = str(error)
        except subprocess.TimeoutExpired:
            minutes = 15 if agent.get("projectFolder") else 3
            failure = f"The agent timed out after {minutes} minutes. Try a shorter prompt."
        except Exception:
            failure = f"{harness} could not reply. Check the CLI version, sign-in and model settings."
        if failure and session.get("client"):
            session["client"].close()
        with self.lock:
            if failure:
                session.pop("client", None)
            session.pop("phase", None)
            agent.pop("toolWaitUntil", None)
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
