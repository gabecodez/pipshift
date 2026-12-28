"""External handoffs stay in the selected app. Never pretend they are managed chats."""
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path
from threading import Thread


def orca(exe, args, env, timeout):
    result = subprocess.run([exe, "agent", *args, "--environment", "local", "--json"],
                            stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                            env=env, timeout=timeout, check=True,
                            creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0)
    reply = json.loads(result.stdout)
    if not reply.get("ok"):
        raise ValueError()
    return reply["result"]


def handoff(profile, command, data, env):
    """Called outside the roster lock. The worktree and argv cannot be supplied by HTTP."""
    if not profile or profile.mode != "app":
        return 400, {"error": "This application is unavailable."}
    exe = profile.argv[0]
    name = data["harness"]
    prompt = data.get("prompt", "")
    if (not isinstance(prompt, str) or len(prompt) > 4000 or "\x00" in prompt
            or not data.keys() <= {"harness", "provider", "prompt"}):
        return 400, {"error": "Invalid application request."}
    try:
        if name == "Orca":
            rows = orca(exe, ["installed"], env, 5)["agents"]
            providers = {a["id"]: a["name"] for a in rows if re.fullmatch(r"[\w.-]+", a["id"])}
            if command == "providers":
                return 200, {"providers": providers}
            provider = data.get("provider")
            if not isinstance(provider, str) or provider not in providers:
                return 400, {"error": "Select an installed Orca provider."}
            args = ["launch", "--agent", provider, "--worktree", "active", "--focus"]
            if prompt:
                if Path(exe).suffix.lower() in (".cmd", ".bat"):
                    return 400, {"error": "Leave the prompt blank and enter it in Orca."}
                args.extend(["--prompt", "User request:\n" + prompt])
            orca(exe, args, env, 30)
            return 200, {"notice": "Agent opened in Orca. Continue there."}
        if name == "Windsurf" and command == "handoff":
            # No public headless Cascade prompt interface. Give the user an
            # editable brief to send from the IDE. Keep it until they remove it.
            folder = Path(tempfile.mkdtemp(prefix="pipshift-windsurf-"))
            task = folder / "Task.txt"
            task.write_text(prompt, encoding="utf-8")
            process = subprocess.Popen([exe, "--new-window", str(folder), str(task)], cwd=folder,
                                       stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                                       stderr=subprocess.DEVNULL, env=env, start_new_session=True)
            Thread(target=process.wait, daemon=True).start()
            return 200, {"notice": "Send Task.txt to Cascade in Windsurf."}
    except subprocess.TimeoutExpired:
        return 504, {"error": "Check the app before trying again. No automatic retry was made."}
    except (subprocess.SubprocessError, OSError, ValueError, KeyError, TypeError, AttributeError):
        return 503, {"error": "Open the app and select a workspace, then check its CLI and sign-in."}
    return 400, {"error": "Unsupported application."}
