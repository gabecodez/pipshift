"""Read recent local agent activity. Only recognized terminal summaries and visible assistant prose are exported."""
from contextlib import closing
from hashlib import sha256
import json
import os
from pathlib import Path
import sqlite3
import sys
import time
import terminal_preview as terminal
from continuity import boundary

ACTIVE_MS = 300_000
FINISHED_MS = 60_000


def snapshot(source, key, stamp, state, text):
    compacting = state == "compacting"
    if compacting:
        state, text = "active", ""
    item = dict(id=local_id(source, key), name=source, harness=source,
                task=f"{source} session", state=state,
                progress=100 if state == "done" else None, detected=True,
                output=text.strip()[-4000:])
    if compacting:
        item["_compacting"] = True
    return stamp, item


def local_id(source, key):
    return f"local-{source}-" + sha256(str(key).encode()).hexdigest()[:12]


def predecessor(metadata):
    # Parent and fork IDs mean delegation, not replacement.
    for field in ("continuedFromSessionId", "continued_from_session_id"):
        old = metadata.get(field)
        if isinstance(old, str) and old:
            return old


def continuation(item, metadata):
    old = predecessor(metadata)
    if old:
        item[1]["_continues"] = local_id(item[1]["harness"], old)
    return item


def read_db(path):
    db = sqlite3.connect(path.absolute().as_uri() + "?mode=ro", uri=True, timeout=.15)
    db.execute("PRAGMA query_only = ON")
    return closing(db)


RUNNING = {"running", "in_progress", "in-progress", "executing", "started"}
THINKING = {"thinking", "reasoning", "agent_reasoning", "reasoning_delta", "thinking_delta"}
CALLS = {"tool_use", "toolCall", "tool_call", "functionCall", "function_call",
         "custom_tool_call", "skill", "skill_call", "server_tool_use"}


def block_state(blocks):
    """Classify the latest structured event without interpreting any prose."""
    if isinstance(blocks, list):
        for block in reversed(blocks):
            if not isinstance(block, dict):
                continue
            kind = block.get("type")
            if kind in CALLS:
                status = block.get("status")
                return "working" if not status or status in RUNNING else "active"
            if kind in THINKING:
                return "thinking"
            if kind in ("text", "tool_result", "toolResult"):
                break
    return "active"


def orca_state(db, turn, child=None, completed=False):
    # A turn can include several workers. An open tool belongs to its producer.
    owner = "root=1" if child is None else "root=0 AND producer_agent_id=?"
    params = turn if child is None else (*turn, child)
    where = f"""session_id=? AND epoch=? AND turn_item_id=? AND hidden=0 AND {owner}"""
    running = not completed and db.execute(f"""SELECT 1 FROM journal_items WHERE {where}
        AND kind IN ('tool-call','skill','command','file-change','diff')
        AND lifecycle_state IN ('running','in_progress','executing','started') LIMIT 1""", params).fetchone()
    if running:
        return "working"
    last = db.execute(f"""SELECT kind,lifecycle_state,
        CASE WHEN kind='status' AND json_valid(payload_json)
             THEN json_extract(payload_json,'$.body.presentation') END
        FROM journal_items WHERE {where} ORDER BY ordinal DESC LIMIT 1""", params).fetchone()
    if last and last[2] == "compaction":
        return "compacting"
    if completed:
        return "done"
    return "thinking" if last and any(value in THINKING for value in last) else "active"


def with_screen(item, snippet):
    if snippet and not item[1].get("_compacting"):
        item[1]["terminal"] = snippet
    return item


def orca_screen(db, scope, child=None):
    owner = "root=1" if child is None else "root=0 AND producer_agent_id=?"
    params = scope if child is None else (*scope, child)
    row = db.execute(f"""SELECT json_extract(payload_json,'$.body') FROM journal_items
        WHERE session_id=? AND epoch=? AND turn_item_id=? AND hidden=0 AND {owner}
        AND kind IN ('tool-call','command') AND json_valid(payload_json)
        AND (kind='command' OR lower(json_extract(payload_json,'$.body.name'))
            IN ('shell','bash','exec_command','shell_command','powershell'))
        ORDER BY ordinal DESC LIMIT 1""", params).fetchone()
    if not row or not isinstance(row[0], str):
        return {}
    body = json.loads(row[0])
    if not isinstance(body, dict):
        return {}
    output = body.get("output")
    if isinstance(output, dict):
        output = output.get("tail") or output.get("head")
    return terminal.tool(body.get("name", "shell"), body.get("input") or body,
                         output, body.get("exitCode"))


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
            state = {"running": "active", "completed": "done"}.get(turn[1])
            if turn[1] in ("compacting", "handoff"):
                yield snapshot("Orca", sid, stamp, "compacting", "")
                continue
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
            scope = (sid, epoch, turn[0])
            manager_phase = orca_state(db, scope, completed=state == "done")
            manager = snapshot("Orca", sid, stamp, manager_phase, text)
            yield with_screen(manager, orca_screen(db, scope))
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
                # The turn marker belongs to the team. A context-only end
                # must not report successful completions for all the minis.
                if manager_phase == "compacting" and state == "done":
                    phase = "compacting"
                else:
                    phase = orca_state(db, scope, child, completed=manager_phase == "done")
                mini = snapshot("Orca", sid+child, stamp, phase, output)
                mini[1].update(parentId=manager[1]["id"], name=f"Mini {number}", task="Orca subagent")
                yield with_screen(mini, orca_screen(db, scope, child))


def linked(db, tables, table, sid, stamp, state, text):
    item = snapshot("OpenCode", sid, stamp, state, text)
    if table in tables:
        row = db.execute(f"SELECT parent_id FROM {table} WHERE id=?", (sid,)).fetchone()
        if row and row[0]:
            parent = snapshot("OpenCode", row[0], stamp, "idle", "")
            item[1].update(parentId=parent[1]["id"], task="OpenCode subagent")
    return item


def opencode_screen(db, mid, legacy=False):
    table, kind, order = (("part", "json_extract(data,'$.type')", "time_updated")
                          if legacy else ("session_part", "type", "ordinal"))
    for raw, in db.execute(f"""SELECT data FROM {table} WHERE message_id=? AND {kind}='tool'
                              ORDER BY {order} DESC LIMIT 16""", (mid,)):
        part = json.loads(raw)
        state = part.get("state") or {}
        if not isinstance(state, dict):
            continue
        meta = state.get("metadata")
        snippet = terminal.tool(part.get("name") or part.get("tool"), state.get("input"),
                                state.get("output") or state.get("content"),
                                meta.get("exit") if isinstance(meta, dict) else None)
        if snippet:
            return snippet
    return {}


def opencode_state(db, mid, legacy=False):
    table, kind, order = (("part", "json_extract(data,'$.type')", "time_updated")
                          if legacy else ("session_part", "type", "ordinal"))
    row = db.execute(f"""SELECT {kind}, json_extract(data,'$.state.status'),
        json_extract(data,'$.time.end') FROM {table} WHERE message_id=?
        ORDER BY {order} DESC LIMIT 1""", (mid,)).fetchone()
    if row:
        kind, status, ended = row
        if not ended and kind in ("tool", "skill") and status in RUNNING:
            return "working"
        if not ended and kind in THINKING:
            return "thinking"
    return "active"


def opencode(path, now):
    seen = set()
    with read_db(path) as db:
        tables = {r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        if {"session_message", "session_part"} <= tables:
            for sid, mid, kind, stamp in db.execute("""
                SELECT session_id,id,type,time_updated FROM session_message
                WHERE time_updated>? AND type IN ('assistant','idle','user','compaction')
                ORDER BY time_updated DESC,seq DESC""", (now-ACTIVE_MS,)):
                if sid in seen:
                    continue
                seen.add(sid)
                if kind == "idle":
                    previous = db.execute("""SELECT id,type FROM session_message WHERE session_id=?
                        AND type IN ('assistant','user','compaction') ORDER BY seq DESC LIMIT 1""", (sid,)).fetchone()
                    if not previous or previous[1] == "user":
                        continue
                    if previous[1] == "compaction":
                        kind = "compaction"
                    mid = previous[0]
                if kind == "compaction":
                    yield linked(db, tables, "session_v2", sid, stamp, "compacting", "")
                    continue
                if kind == "idle" and stamp < now - FINISHED_MS:
                    continue
                row = db.execute("""SELECT json_extract(data,'$.text') FROM session_part
                    WHERE session_id=? AND message_id=? AND type='text'
                    ORDER BY ordinal DESC LIMIT 1""", (sid, mid)).fetchone() if kind != "user" else None
                state = "done" if kind == "idle" else opencode_state(db, mid) if kind == "assistant" else "active"
                item = linked(db, tables, "session_v2", sid, stamp, state, row[0] if row and row[0] else "")
                yield with_screen(item, opencode_screen(db, mid) if kind != "user" else {})
        if {"message", "part"} <= tables:
            for sid, mid, stamp, completed, role, summary, agent in db.execute("""
                SELECT session_id,id,time_updated,json_extract(data,'$.time.completed'),json_extract(data,'$.role'),
                       json_extract(data,'$.summary'),json_extract(data,'$.agent')
                FROM message WHERE time_updated>? AND json_extract(data,'$.role') IN ('user','assistant')
                ORDER BY time_updated DESC""", (now-ACTIVE_MS,)):
                if sid in seen:
                    continue
                seen.add(sid)
                if summary == 1 or agent == "compaction" or (role == "user" and db.execute(
                        "SELECT 1 FROM part WHERE message_id=? AND json_extract(data,'$.type')='compaction' LIMIT 1",
                        (mid,)).fetchone()):
                    yield linked(db, tables, "session", sid, stamp, "compacting", "")
                    continue
                if role == "user":
                    yield linked(db, tables, "session", sid, stamp, "active", "")
                    continue
                if completed and stamp < now - FINISHED_MS:
                    continue
                row = db.execute("""SELECT json_extract(data,'$.text') FROM part
                    WHERE message_id=? AND json_extract(data,'$.type')='text'
                    AND coalesce(json_extract(data,'$.synthetic'),0)=0
                    ORDER BY time_updated DESC LIMIT 1""", (mid,)).fetchone()
                state = "done" if completed else opencode_state(db, mid, legacy=True)
                item = linked(db, tables, "session", sid, stamp, state, row[0] if row and row[0] else "")
                yield with_screen(item, opencode_screen(db, mid, legacy=True))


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
        state, text = "active", ""
        for line in reversed(lines):
            try:
                item = json.loads(line)
            except ValueError:
                continue
            if boundary(item):
                state = "compacting"
                break
            if item.get("type") != "message":
                continue
            msg = item.get("message", {})
            if msg.get("role") in ("user", "toolResult", "tool"):
                break
            if msg.get("role") != "assistant":
                continue
            blocks = msg.get("content", [])
            state = "done" if msg.get("stopReason") == "stop" else block_state(blocks)
            text = visible_text(blocks)
            break
        else:
            if not predecessor(header):
                continue
            state = "compacting"
        if state != "done" or stamp >= now - FINISHED_MS:
            item = snapshot("Pi", header.get("id") or path, stamp, state, text)
            if header.get("parentSessionId"):
                item[1].update(parentId=snapshot("Pi",header["parentSessionId"],stamp,"idle","")[1]["id"],
                               task="Pi subagent")
            yield with_screen(continuation(item, header), terminal.latest(lines, "Pi"))


def transcript(source, path, now):
    """Use explicit public record types only. Never render raw JSON or arbitrary tool content."""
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
    state, text, found = None, "", False
    for line in reversed(lines):
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if boundary(event):
            if not found or state == "done":
                found, state = True, "compacting"
            break
        kind = event.get("type")
        if source == "Codex" and kind in ("event_msg", "response_item"):
            msg = event["payload"]
            event_type = msg.get("type", "")
            if event_type in ("task_complete", "turn_aborted"):
                state = state or "done"
                found = True
            elif event_type in ("agent_message", "task_started", "user_message"):
                if event_type == "agent_message":
                    text = msg.get("message", "")
                found = True
                break
            elif event_type in THINKING:
                state = state or "thinking"
                found = True
            elif event_type in CALLS or event_type in (
                    "exec_command_begin", "patch_apply_begin", "mcp_tool_call_begin",
                    "web_search_begin", "skill_started"):
                state = state or "working"
                found = True
            elif event_type in ("function_call_output", "custom_tool_call_output", "tool_result",
                                "skill_completed") or event_type.endswith("_end"):
                state = state or "active"
                found = True
        elif source == "GitHub Copilot":
            if kind == "session.idle":
                state = state or "done"
                found = True
            elif kind in ("assistant.message", "user.message"):
                found = True
                if kind == "assistant.message":
                    text = event["data"].get("content","")
                break
            elif kind in ("tool.execution_start", "skill.invoked", "tool.execution_complete",
                          "assistant.reasoning", "assistant.turn_start"):
                state = state or {"tool.execution_start": "working", "skill.invoked": "working",
                                  "assistant.reasoning": "thinking"}.get(kind, "active")
                found = True
        elif source in ("Claude Code","Cursor","OpenClaw"):
            msg = event.get("message") or event
            role = msg.get("role")
            if role in ("user", "toolResult", "tool"):
                found = True
                break
            if role == "assistant":
                found = True
                blocks = msg.get("content", [])
                text = visible_text(blocks) if isinstance(blocks,list) else ""
                if msg.get("stop_reason") == "end_turn" or msg.get("stopReason") == "stop":
                    state = "done"
                else:
                    state = block_state(blocks)
                break
    metadata = meta if source == "Codex" else first
    if not found and predecessor(metadata):
        state, found = "compacting", True
    state = state or "active"
    if found and isinstance(text,str) and (state!="done" or stamp >= now-FINISHED_MS):
        result = snapshot(source,key,stamp,state,text)
        if parent:
            result[1]["parentId"]=snapshot(source,parent,stamp,"idle","")[1]["id"]
        return with_screen(continuation(result, metadata), terminal.latest(lines, source))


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
            if boundary(message):
                yield snapshot("Gemini CLI", path, stamp, "compacting", "")
                continue
            calls = message.get("toolCalls") or []
            running = any(call.get("status") in RUNNING for call in calls)
            state = "working" if running else "thinking" if message.get("type") in THINKING else "active"
            item = snapshot("Gemini CLI",path,stamp,state,text if isinstance(text,str) else "")
            snippet = {}
            if message.get("type") == "gemini":
                for call in reversed(calls):
                    snippet = terminal.tool(call.get("name"), call.get("args"), call.get("resultDisplay"))
                    if snippet:
                        break
            yield with_screen(item, snippet)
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
                task="Project manager", detected=True, progress=None, state="idle", output="", _placeholder=True)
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
        if item["state"] in ("active", "thinking", "working") and stamp < now-90000:
            item["state"]="idle"
    rows = sorted(results.values(), key=lambda r: (r[1]["state"] == "done", -r[0]))
    return [item for _, item in rows]
