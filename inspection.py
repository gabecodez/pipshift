"""Bounded diagnostics and read-only previews of a managed desk's own files."""
import json
import os
from pathlib import Path
import stat

LIMIT = 32768
EXTENSIONS = frozenset("txt md py js jsx mjs ts tsx html css json csv go rs java kt c h cpp hpp cs rb sh swift sql toml yaml yml xml diff patch log vue svelte".split())


def context(used, limit):
    if type(used) is int and type(limit) is int and 0 <= used <= 10**10 and 0 < limit <= 10**10:
        return {"used": used, "limit": limit}


def orca_context(db, sid, epoch):
    # Only extract counts, never the categories or the underlying turn.
    row = db.execute("""SELECT json_extract(payload_json,'$.body.contextUsage.used.usedTokens'),
        json_extract(payload_json,'$.body.contextUsage.used.windowTokens')
        FROM journal_items WHERE session_id=? AND epoch=? AND hidden=0
        AND turn_marker=1 AND json_valid(payload_json)
        ORDER BY ordinal DESC LIMIT 1""", (sid, epoch)).fetchone()
    return context(*row) if row else None


def transcript_context(lines):
    for line in reversed(lines):
        if b'token_count' not in line and b'compacted' not in line:
            continue
        try:
            event = json.loads(line)
            payload = event.get("payload", {})
            if event.get("type") == "compacted" or payload.get("type") == "context_compacted":
                return
            if event.get("type") == "event_msg" and payload.get("type") == "token_count":
                info = payload.get("info") or {}
                latest = info.get("last_token_usage") or {}
                # Session totals count earlier turns repeatedly.
                return context(latest.get("total_tokens"), info.get("model_context_window"))
        except (AttributeError, ValueError):
            continue


def shared_files(rows):
    if not isinstance(rows, list) or len(rows) > 24:
        raise ValueError("files")
    result = []
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("file")
        name, text = row.get("name"), row.get("text")
        if not isinstance(name, str) or not name.strip() or len(name) > 180:
            raise ValueError("file name")
        if text is not None and (not isinstance(text, str) or len(text) > 16000):
            raise ValueError("file text")
        result.append({"name": name, "text": text})
    return result


def safe_entry(info):
    return not getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT


def list_files(root):
    """Limit traversal even if the harness installed a large dependency tree."""
    todo, rows, budget = [(Path(root), 0)], [], 1024
    while todo and budget and len(rows) < 80:
        folder, level = todo.pop()
        info = folder.lstat()
        if not stat.S_ISDIR(info.st_mode) or not safe_entry(info):
            continue
        with os.scandir(folder) as entries:
            for entry in entries:
                if not budget or len(rows) >= 80:
                    break
                budget -= 1
                if entry.name.startswith(".") or entry.name in ("node_modules", "__pycache__", "venv"):
                    continue
                info = entry.stat(follow_symlinks=False)
                if not safe_entry(info):
                    continue
                path = Path(entry.path)
                if stat.S_ISDIR(info.st_mode) and level < 5:
                    todo.append((path, level + 1))
                elif stat.S_ISREG(info.st_mode) and info.st_nlink == 1 and path.suffix[1:].lower() in EXTENSIONS:
                    rows.append({"name": path.relative_to(root).as_posix(), "size": info.st_size, "_info": info})
    return sorted(rows, key=lambda row: row["name"])


def preview_files(root, name=None):
    """Never resolve an incoming path. Open a fresh listed entry and verify its identity."""
    try:
        files = list_files(root)
        if name is None:
            return 200, {"files": [{"name": row["name"], "size": row["size"]} for row in files]}
        entry = next((row for row in files if row["name"] == name), None)
        if entry:
            path = Path(root) / entry["name"]
            if not path.resolve(strict=True).is_relative_to(Path(root).resolve(strict=True)):
                raise ValueError("outside desk")
            flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0) | getattr(os, "O_BINARY", 0)
            with os.fdopen(os.open(path, flags), "rb") as stream:
                info = os.fstat(stream.fileno())
                if not os.path.samestat(entry["_info"], info) or info.st_nlink != 1 or not stat.S_ISREG(info.st_mode):
                    raise ValueError("changed file")
                data = stream.read(LIMIT + 1)
            if b"\0" in data:
                return 415, {"error": "Binary file. Only text can be previewed."}
            return 200, {"name": name, "text": data[:LIMIT].decode("utf-8", "replace"), "truncated": len(data) > LIMIT}
    except (OSError, ValueError, RuntimeError):
        pass
    return 404, {"error": "File unavailable. Refresh the file list."}
