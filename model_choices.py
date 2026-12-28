"""Per-desk model selection. Only fixed, installed profiles can list models."""
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile

from acp_client import Client


def valid_model(value, *, acp=False):
    # ACP IDs are opaque JSON strings, checked against the session before use.
    # CLI IDs must be a single argument, including through Windows shims.
    if not isinstance(value, str) or len(value) > 200:
        return False
    if acp:
        return value.isprintable() and bool(value.strip())
    return bool(re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._:/+@#-]*", value)
                and ".." not in value and "//" not in value)


def source(name, profile):
    if profile.mode == "acp":
        # Copilot supports --model even when its ACP session exposes only
        # permissions and modes. Never add flags to arbitrary ACP wrappers.
        if (name == "GitHub Copilot" and profile.argv[1:] == ("--acp",)
                and Path(profile.argv[0]).stem.lower() == "copilot"):
            return "custom"
        return "acp"
    if profile.mode == "app":
        return "list" if name == "Orca" else None
    if name in ("Pi", "OpenCode", "Claude Code", "Codex"):
        return "list"
    return "custom"


def catalog(ids, *, acp=False):
    return list(dict.fromkeys(v for v in ids if valid_model(v, acp=acp)))[:1500]


def codex_models():
    root = Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex")
    with (root / "models_cache.json").open("rb") as stream:
        data = json.loads(stream.read(4 * 1024 * 1024))
    return catalog(row.get("slug") for row in data["models"]
                   if isinstance(row, dict) and row.get("visibility", "list") == "list")


def list_models(name, profile, env):
    """Use the same local executable as Create, outside the office lock."""
    if profile.mode == "acp":
        with tempfile.TemporaryDirectory(prefix="pipshift-list-") as directory:
            client = Client(profile.argv, directory, env, timeout=12)
            try:
                return catalog(client.models(), acp=True)
            finally:
                client.close()
    if name == "Claude Code":
        return ["sonnet", "opus", "haiku"]
    if name == "Codex":
        return codex_models()
    if name == "Pi":
        args = ["--offline", "--no-extensions", "--no-mcp", "--no-skills",
                "--no-context-files", "--list-models"]
    elif name == "OpenCode":
        args = ["models", "--standalone"]
    else:
        return []
    with tempfile.TemporaryDirectory(prefix="pipshift-list-") as directory:
        result = subprocess.run([profile.argv[0], *args], cwd=directory, env=env,
                                stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                                stderr=subprocess.DEVNULL, check=True, timeout=12,
                                creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0)
    lines = result.stdout.decode("utf-8", "replace").splitlines()
    if name == "Pi":
        rows = [line.split() for line in lines]
        return catalog(f"{row[0]}/{row[1]}" for row in rows if len(row) >= 4
                       and row[:2] != ["provider", "model"] and row[-1] in ("yes", "no"))
    return catalog(s.strip() for s in lines if "/" in s)
