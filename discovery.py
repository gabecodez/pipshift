"""Read recent local agent activity. No prompts, tool arguments or reasoning are exported."""
from contextlib import closing
from hashlib import sha256
import json
import os
from pathlib import Path
import sqlite3
import sys
import time

ACTIVE_MS = 300_000
FINISHED_MS = 60_000


def snapshot(source, key, stamp, state, text):
    uid = sha256(str(key).encode()).hexdigest()[:12]
    return stamp, dict(id=f"local-{source}-{uid}", name=source, harness=source,
                       task=f"{source} session", state=state,
                       progress=100 if state == "done" else None, detected=True,
                       output=text.strip()[-4000:])


def read_db(path):
    db = sqlite3.connect(path.absolute().as_uri() + "?mode=ro", uri=True, timeout=.15)
    db.execute("PRAGMA query_only = ON")
    return closing(db)


def orca(path, now):
    with read_db(path) as db:
        chats = db.execute("""SELECT session_id,epoch,last_activity_at FROM journal_chat_state
                            WHERE last_activity_at>? ORDER BY last_activity_at DESC""",
                           (now - ACTIVE_MS,))
        for sid, epoch, stamp in chats:
            turn = db.execute("""SELECT item_id,lifecycle_state FROM journal_items
                WHERE session_id=? AND epoch=? AND turn_marker=1 AND hidden=0
                ORDER BY ordinal DESC LIMIT 1""", (sid, epoch)).fetchone()
            if not turn:
                continue
            state = {"running": "working", "completed": "done"}.get(turn[1])
            if not state or (state == "done" and stamp < now - FINISHED_MS):
                continue
            # Restrict text to visible assistant message blocks in this turn.
            rows = db.execute("""SELECT payload_json FROM journal_items
                WHERE session_id=? AND epoch=? AND turn_item_id=? AND hidden=0
                AND root=1 AND kind='message' AND assistant_prose=1 AND message_role='assistant'
                ORDER BY ordinal DESC LIMIT 16""", (sid, epoch, turn[0]))
            text = ""
            for payload, in rows:
                if not payload:
                    continue
                blocks = json.loads(payload)["body"]["blocks"]
                if any(b.get("type") == "image-ref" for b in blocks):
                    continue
                text = visible_text(blocks)
                if text:
                    break
            manager = snapshot("Orca", sid, stamp, state, text)
            yield manager
            children = db.execute("""SELECT producer_agent_id FROM journal_items
                WHERE session_id=? AND epoch=? AND turn_item_id=? AND hidden=0
                AND producer_agent_id IS NOT NULL AND root=0
                GROUP BY producer_agent_id ORDER BY min(ordinal)""", (sid,epoch,turn[0]))
            for number, (child,) in enumerate(children, 1):
                row = db.execute("""SELECT payload_json FROM journal_items
                    WHERE session_id=? AND epoch=? AND turn_item_id=? AND hidden=0
                    AND producer_agent_id=? AND kind='message' AND message_role='assistant'
                    AND assistant_prose=1 ORDER BY ordinal DESC LIMIT 1""", (sid,epoch,turn[0],child)).fetchone()
                output = visible_text(json.loads(row[0])["body"]["blocks"]) if row and row[0] else ""
                mini = snapshot("Orca", sid+child, stamp, state, output)
                mini[1].update(parentId=manager[1]["id"], name=f"Mini {number}", task="Orca subagent")
                yield mini


def linked(db, tables, table, sid, stamp, state, text):
    item = snapshot("OpenCode", sid, stamp, state, text)
    if table in tables:
        row = db.execute(f"SELECT parent_id FROM {table} WHERE id=?", (sid,)).fetchone()
        if row and row[0]:
            parent = snapshot("OpenCode", row[0], stamp, "idle", "")
            item[1].update(parentId=parent[1]["id"], task="OpenCode subagent")
    return item


def opencode(path, now):
    seen = set()
    with read_db(path) as db:
        tables = {r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        if {"session_message", "session_part"} <= tables:
            for sid, mid, kind, stamp in db.execute("""
                SELECT session_id,id,type,time_updated FROM session_message
                WHERE time_updated>? AND type IN ('assistant','idle','user')
                ORDER BY time_updated DESC,seq DESC""", (now-ACTIVE_MS,)):
                if sid in seen:
                    continue
                seen.add(sid)
                if kind == "idle" and stamp < now - FINISHED_MS:
                    continue
                if kind == "idle":
                    previous = db.execute("""SELECT id FROM session_message WHERE session_id=?
                        AND type='assistant' ORDER BY seq DESC LIMIT 1""", (sid,)).fetchone()
                    if not previous:
                        continue
                    mid = previous[0]
                row = db.execute("""SELECT json_extract(data,'$.text') FROM session_part
                    WHERE session_id=? AND message_id=? AND type='text'
                    ORDER BY ordinal DESC LIMIT 1""", (sid, mid)).fetchone() if kind != "user" else None
                yield linked(db, tables, "session_v2", sid, stamp, "done" if kind=="idle" else "working",
                               row[0] if row and row[0] else "")
        if {"message", "part"} <= tables:
            for sid, mid, stamp, completed in db.execute("""
                SELECT session_id,id,time_updated,json_extract(data,'$.time.completed')
                FROM message WHERE time_updated>? AND json_extract(data,'$.role')='assistant'
                ORDER BY time_updated DESC""", (now-ACTIVE_MS,)):
                if sid in seen:
                    continue
                seen.add(sid)
                if completed and stamp < now - FINISHED_MS:
                    continue
                row = db.execute("""SELECT json_extract(data,'$.text') FROM part
                    WHERE message_id=? AND json_extract(data,'$.type')='text'
                    AND coalesce(json_extract(data,'$.synthetic'),0)=0
                    ORDER BY time_updated DESC LIMIT 1""", (mid,)).fetchone()
                yield linked(db, tables, "session", sid, stamp, "done" if completed else "working",
                               row[0] if row and row[0] else "")


def visible_text(blocks):
    return " ".join(b["text"] for b in blocks if isinstance(b, dict)
                    and b.get("type") == "text" and isinstance(b.get("text"), str))


def pi(directory, now):
    for path in directory.glob("**/*.jsonl"):
        if path.is_symlink() or not path.is_file():
            continue
        stamp = int(path.stat().st_mtime * 1000)
        if stamp < now - ACTIVE_MS:
            continue
        with path.open("rb") as f:
            try:
                header = json.loads(f.readline(65536))
            except ValueError:
                continue
            f.seek(max(0, f.seek(0, 2) - 524288))
            if f.tell():
                f.readline()
            lines = f.readlines()
        state, text = "working", ""
        for line in reversed(lines):
            try:
                item = json.loads(line)
            except ValueError:
                continue
            if item.get("type") != "message":
                continue
            msg = item.get("message", {})
            if msg.get("role") == "user":
                break
            if msg.get("role") != "assistant":
                continue
            if msg.get("stopReason") == "stop":
                state = "done"
            text = visible_text(msg.get("content", []))
            break
        else:
            continue
        if state != "done" or stamp >= now - FINISHED_MS:
            item = snapshot("Pi", header.get("id") or path, stamp, state, text)
            if header.get("parentSessionId"):
                item[1].update(parentId=snapshot("Pi",header["parentSessionId"],stamp,"idle","")[1]["id"],
                               task="Pi subagent")
            yield item


def transcript(source, path, now):
    """Use explicit public record types only. Never render raw JSON or tool content."""
    stamp = int(path.stat().st_mtime * 1000)
    if stamp < now - ACTIVE_MS or not path.is_file() or path.is_symlink():
        return
    with path.open("rb") as stream:
        first = json.loads(stream.readline(1024*1024))
        stream.seek(max(0, stream.seek(0, 2) - 524288))
        if stream.tell():
            stream.readline()
        lines = stream.readlines()
    key, parent = str(path), None
    if source == "Codex":
        meta = first.get("payload", {})
        if meta.get("originator") == "orca_desktop":
            return  # Already represented by the Orca journal.
        key = meta.get("id") or key
        parent = meta.get("parent_thread_id")
        origin = meta.get("source")
        if isinstance(origin, dict):
            parent = parent or origin.get("subagent", {}).get("thread_spawn", {}).get("parent_thread_id")
    elif source == "Claude Code":
        key = path.stem
        if path.parent.name == "subagents":
            parent = path.parent.parent.name
    state, text, found = "working", "", False
    for line in reversed(lines):
        try:
            event = json.loads(line)
        except ValueError:
            continue
        kind = event.get("type")
        if source == "Codex" and kind == "event_msg":
            msg = event["payload"]
            if msg.get("type") in ("task_complete","turn_aborted"):
                state = "done"
            if msg.get("type") == "agent_message":
                text = msg.get("message","")
                found = True
                break
            if msg.get("type") == "task_started":
                found = True
                break
        if source == "GitHub Copilot":
            if kind == "session.idle":
                state = "done"
            if kind in ("assistant.message","user.message"):
                found = True
                if kind == "assistant.message":
                    text = event["data"].get("content","")
                break
        if source in ("Claude Code","Cursor","OpenClaw"):
            msg = event.get("message") or event
            role = msg.get("role")
            if role == "user":
                found = True
                break
            if role == "assistant":
                found = True
                blocks = msg.get("content",[])
                text = visible_text(blocks) if isinstance(blocks,list) else ""
                if msg.get("stop_reason")=="end_turn" or msg.get("stopReason")=="stop":
                    state = "done"
                break
    if found and isinstance(text,str) and (state!="done" or stamp >= now-FINISHED_MS):
        result = snapshot(source,key,stamp,state,text)
        if parent:
            result[1]["parentId"]=snapshot(source,parent,stamp,"idle","")[1]["id"]
        return result


def files(home, now):
    paths = [
        ("Codex", Path(os.environ.get("CODEX_HOME",home/".codex"))/"sessions", "*/*/*/*.jsonl"),
        ("Claude Code",Path(os.environ.get("CLAUDE_CONFIG_DIR",home/".claude"))/"projects","*/**/*.jsonl"),
        ("GitHub Copilot",home/".copilot/session-state","*/events.jsonl"),
        ("Cursor", home/".cursor/projects","*/agent-transcripts/**/*.jsonl"),
        ("OpenClaw",home/".openclaw/agents","*/sessions/*.jsonl"),
    ]
    for source, base, pattern in paths:
        for path in base.glob(pattern):
            try:
                row = transcript(source,path,now)
                if row:
                    yield row
            except (OSError,ValueError,TypeError,AttributeError,KeyError):
                continue
    for path in (home/".gemini/tmp").glob("*/chats/session-*.json"):
        try:
            stamp=int(path.stat().st_mtime*1000)
            if stamp < now-ACTIVE_MS or path.is_symlink() or path.stat().st_size>16_000_000:
                continue
            message=json.loads(path.read_text())["messages"][-1]
            text=message.get("content") if message.get("type")=="gemini" else ""
            yield snapshot("Gemini CLI",path,stamp,"working",text if isinstance(text,str) else "")
        except (OSError,ValueError,TypeError,AttributeError,KeyError,IndexError):
            continue


def orca_provider_child(path):
    # Orca already supplies this worker's activity through the session journal.
    # Check only the direct launcher so a CLI in an Orca terminal stays visible.
    try:
        for line in (path / "status").read_text().splitlines():
            if line.startswith("PPid:"):
                parent = line.split(":", 1)[1].strip()
                return (path.parent / parent / "exe").readlink().name == "orca-provider-exec"
    except (OSError, UnicodeError):
        pass
    return False


def processes(proc, now):
    # Optional Linux fallback. Read executable names, never flags, environment or command text.
    registry=json.loads((Path(__file__).parent/"src/harnesses.json").read_text())
    aliases={exe:name for name,entry in registry.items() for exe in entry[3]}
    reported = set()
    for path in proc.glob("[0-9]*"):
        try:
            if path.stat().st_uid != os.getuid():
                continue
            exe=(path/"exe").readlink().name
            if exe not in aliases or orca_provider_child(path):
                continue
            name=aliases[exe]
            # A CLI, its server and its helpers may share an executable.
            # Only a session record can establish distinct agents.
            if name in reported:
                continue
            reported.add(name)
            row=snapshot(name,"process-presence",now,"idle","")
            row[1].update(task="CLI running · session activity unavailable",presenceOnly=True)
            yield row
        except OSError:
            continue


def discover():
    home = Path.home()
    config = home / ".config"
    if sys.platform == "darwin":
        config = home / "Library/Application Support"
    config = Path(os.environ.get("APPDATA" if os.name == "nt" else "XDG_CONFIG_HOME", config))
    data = Path(os.environ.get("XDG_DATA_HOME", home / ".local/share"))
    pi_home = Path(os.environ.get("PI_CODING_AGENT_DIR", home / ".pi/agent"))
    sources = [(files,home),(orca, config / "orca/agent-session-domain.db"), (pi, pi_home / "sessions")]
    sources.extend((opencode, path) for path in (data / "opencode").glob("opencode*.db"))
    now = time.time_ns() // 1_000_000
    results = {}
    for reader, path in sources:
        try:
            if path.exists():
                for stamp, item in reader(path, now):
                    results[item["id"]] = (stamp, item)
        except (sqlite3.Error, OSError, ValueError, TypeError, KeyError, AttributeError):
            # Unsupported schemas and locked stores must not interrupt other readers.
            continue
    known={item["harness"] for _,item in results.values()}
    if sys.platform.startswith("linux"):
        for stamp,item in processes(Path("/proc"),now):
            if item["harness"] not in known:
                results[item["id"]]=(stamp,item)
    # A parent may be waiting for its child without writing new events.
    for stamp, item in list(results.values()):
        parent = item.get("parentId")
        if parent and parent not in results:
            results[parent] = stamp, dict(id=parent, name=item["harness"], harness=item["harness"],
                task="Project manager", detected=True, progress=None, state="idle", output="")
    # Flatten deeper delegation onto the project manager's desk.
    for stamp,item in results.values():
        parent=item.get("parentId")
        chain={item["id"]}
        while parent and parent not in chain:
            chain.add(parent)
            item["parentId"]=parent
            parent=results[parent][1].get("parentId")
        if parent in chain:
            item.pop("parentId",None)
        if item["state"]=="working" and stamp < now-90000:
            item["state"]="idle"
    rows = sorted(results.values(), key=lambda r: (r[1]["state"] == "done", -r[0]))
    return [item for _, item in rows]
