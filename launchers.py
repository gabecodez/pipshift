"""Fixed launch profiles. Only trusted, local configuration may supply an argv."""
from dataclasses import dataclass
import json
import os
from pathlib import Path
import re
import shutil
import sys


@dataclass(frozen=True)
class Launch:
    mode: str
    argv: tuple


# Commands are taken from the ACP registry's distribution entries, with
# installed binaries in place of package downloaders. Try alternatives in order.
ACP = {
    "GitHub Copilot": ("copilot --acp",),
    "Antigravity": ("agy acp --process-per-session",),
    "Grok": ("grok agent stdio",),
    "Cursor": ("cursor-agent acp",),
    "Gemini CLI": ("gemini --acp",),
    "OpenClaw": ("openclaw acp",),
    "Goose": ("goose acp",),
    "Qwen Code": ("qwen --acp",),
    "Kimi Code": ("kimi acp", "kimi-code acp"),
    "Hermes Agent": ("hermes acp", "hermes-acp"),
    "Cline": ("cline --acp",),
    "Kilo Code": ("kilo acp", "kilocode acp"),
    "OpenHands": ("openhands acp",),
    "Droid": ("droid exec --output-format acp-daemon",),
    "Mistral Vibe": ("vibe-acp",),
    "Kiro": ("kiro-cli acp", "kiro-cli-chat acp"),
    "Junie": ("junie --acp=true",),
    "Amp": ("amp-acp",),
    "Auggie": ("auggie --acp",),
    "Autohand": ("autohand --acp",),
    "IBM Bob": ("bob acp",),
    "CodeBuddy": ("codebuddy --acp",),
    "Cortex Code": ("cortex acp serve",),
    "Deep Agents": ("deepagents-acp",),
    "Devin": ("devin acp",),
    "DimCode": ("dimcode acp",),
    "FastAgent": ("fast-agent-acp -x",),
    "GitLab Duo": ("duo acp",),
    "GLM": ("glm-acp-agent",),
    "Harn": ("harn serve acp",),
    "Kimchi": ("kimchi --mode acp",),
    "Minion Code": ("minion-code acp",),
    "Muse Code": ("muse acp",),
    "Qoder": ("qodercli --acp",),
    "Stakpak": ("stakpak acp",),
    "VT Code": ("vtcode acp",),
}

# Headless tools without a stable cross-process session identifier get
# bounded conversational context from this desk on subsequent invocations.
HEADLESS = {
    "Codex": ("codex exec --ephemeral --skip-git-repo-check --sandbox read-only --web-search disabled --json -",),
    "Aider": ("aider --no-git --chat-mode ask --no-pretty --no-stream --message-file",),
    "Roo Code": ("roo --print --mode ask --output-format text --prompt-file",),
    "Continue": ("cn --readonly -p",),
    "Crush": ("crush run",),
    "Amazon Q": ("qchat --no-interactive", "q chat --no-interactive"),
    "Amp": ("amp -x",),
}
NATIVE = {"OpenCode": "opencode", "Pi": "pi", "Claude Code": "claude"}
ACP_FALLBACK = {
    "Codex": ("codex-acp",), "Claude Code": ("claude-agent-acp",), "Pi": ("pi-acp",),
}
HANDOFF = {"Orca": "orca-ide", "Windsurf": "windsurf"}


def config_root():
    if os.name == "nt":
        return Path(os.getenv("APPDATA") or Path.home() / "AppData/Roaming")
    if sys.platform == "darwin":
        return Path.home() / "Library/Application Support"
    return Path(os.getenv("XDG_CONFIG_HOME") or Path.home() / ".config")


def extra_bins():
    home = Path.home()
    yield from (home / ".local/bin", home / ".opencode/bin", home / ".npm-global/bin",
                home / ".cargo/bin", home / ".bun/bin", home / ".windsurf/bin",
                home / ".grok/bin", home / ".amp/bin", home / ".pi/agent/bin")
    if os.name != "nt":
        versions = (home / ".nvm/versions/node").glob("v*")
        for version in sorted(versions, key=lambda p: tuple(map(int, re.findall(r"\d+", p.name))), reverse=True):
            yield version / "bin"
    if os.name == "nt":
        yield config_root() / "npm"
        local = Path(os.getenv("LOCALAPPDATA") or home / "AppData/Local")
        yield local / "Programs/Windsurf/bin"
        yield local / "Microsoft/WinGet/Links"
    else:
        yield from (Path("/opt/homebrew/bin"), Path("/usr/local/bin"))
    if sys.platform == "darwin":
        yield Path("/Applications/Windsurf.app/Contents/Resources/app/bin")
        yield Path("/Applications/junie.app/Contents/MacOS")


def resolve(name):
    """Exclude relative PATH entries and implicit current-directory lookup on Windows."""
    if Path(name).is_absolute():
        return name if Path(name).is_file() and os.access(name, os.X_OK) else None
    if not re.fullmatch(r"[\w.+-]+", name):
        return None
    dirs = [Path(p) for p in os.get_exec_path() if os.path.isabs(p)] + list(extra_bins())
    if name in ("orca-ide", "orca"):
        dirs.insert(0, config_root() / "orca/linux-orca-cli-shim")
    if name in ("codex", "copilot", "grok"):
        # Orca keeps versioned provider executables outside the normal PATH.
        root = config_root() / "orca/agent-runtimes" / name
        versions = sorted((p for p in root.glob("*") if re.fullmatch(r"\d+(\.\d+)*", p.name)),
                          key=lambda p: tuple(map(int, p.name.split("."))), reverse=True)
        for path in versions:
            dirs.extend([path / "bin", path])
    for folder in dict.fromkeys(dirs):
        # On Linux /usr/bin/orca is usually the GNOME screen reader.
        if name == "orca" and sys.platform.startswith("linux") and folder.name != "linux-orca-cli-shim":
            continue
        exe = shutil.which(str(folder / name))
        if not exe or not Path(exe).is_file():
            continue
        # On some hosts cursor-agent is a compatibility link to Grok Build.
        if name == "cursor-agent" and ".grok" in Path(exe).resolve().parts:
            continue
        return exe
    return None


def installed():
    results = {}
    for name, exe in NATIVE.items():
        path = resolve(exe)
        if path:
            results[name] = Launch("chat", (path,))
    for mode, profiles in (("acp", ACP), ("cli", HEADLESS), ("acp", ACP_FALLBACK)):
        for name, variants in profiles.items():
            if name in results:
                continue
            for variant in variants:
                binary, *args = variant.split()
                path = resolve(binary)
                if path:
                    results[name] = Launch(mode, (path, *args))
                    break
    for name, exe in HANDOFF.items():
        path = resolve(exe) or (resolve("orca") if name == "Orca" else None)
        if path:
            results[name] = Launch("app", (path,))
    return results


def configured():
    """Optional local ACP profiles for IDEs, nonstandard installations and new agents."""
    path = config_root() / "pipshift/agents.json"
    if not path.is_file():
        return {}, None
    try:
        profiles = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(profiles, dict) or len(profiles) > 100:
            raise ValueError()
        results = {}
        for name, args in profiles.items():
            if (not re.fullmatch(r"[A-Za-z0-9][\w .+-]{0,47}", name)
                    or not isinstance(args, list) or not 1 <= len(args) <= 32
                    or not all(isinstance(s, str) and "\x00" not in s for s in args)):
                raise ValueError()
            exe = resolve(args[0])
            if not exe or (os.name == "nt" and Path(exe).suffix.lower() in (".cmd", ".bat")):
                raise ValueError()
            results[name] = Launch("acp", (exe, *args[1:]))
        return results, None
    except (OSError, ValueError, RecursionError):
        return {}, "Check the names and executable paths in your local pipshift/agents.json."
