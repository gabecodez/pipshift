"""Project identities stay independent of launch permissions and agent IDs."""
from collections import Counter
from hashlib import sha256
import os
from pathlib import Path


def label(value):
    if not isinstance(value, str) or not 0 < len(value.strip()) <= 64 or not value.isprintable() or any(c in value for c in "/\\"):
        raise ValueError("Invalid project name")
    return value.strip()


def identity(root):
    name = label(root.name[:64])
    return {"project": name, "projectId": sha256(os.fsencode(os.path.normcase(str(root)))).hexdigest()[:24]}


def detected(cwd):
    """Use the nearest worktree. Never register a folder for editing from telemetry."""
    if not isinstance(cwd, str) or not os.path.isabs(cwd):
        return {}
    try:
        folder = Path(cwd).resolve()
        if folder == Path.home() or not folder.name:
            return {}
        root = next((p for p in (folder, *folder.parents)
                     if (p / ".git").is_file() or (p / ".git/HEAD").is_file()), folder)
        return identity(root)
    except (ValueError, OSError, RuntimeError):
        return {}


def venue(row):
    return chr(97 + row) if row < 26 else f"r{row + 1}"


def seating(rows):
    """Mirror navigation.layout. Each project starts a new pair of cubicles."""
    groups = {}
    children = Counter(a.get("parentId") for a in rows)
    for a in rows:
        if not a.get("parentId"):
            key = (a.get("projectId"), a.get("project"))
            groups.setdefault(key, []).append(a["id"])
    seats = {}
    count = 0
    for ids in groups.values():
        count += count % 2
        seats.update((uid, count + i + 1) for i, uid in enumerate(ids))
        count += sum(max(1, (children[uid] + 1) // 2) for uid in ids)
    return seats, [venue(i) for i in range(max(2, (count + 1) // 2))]
