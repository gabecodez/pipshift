"""Normalize recent local activity into (timestamp_ms, snapshot) pairs.

Readers export only visible assistant prose and recognized shell summaries.
Discovery adds missing managers and flattens delegation. The bridge then runs
Continuity.reconcile to resolve replacement sessions and strip private flags.
"""
from contextlib import closing
from hashlib import sha256
import json
import os
import re
import shlex
from pathlib import Path
import sqlite3
import sys
import time

import communication
import terminal_preview as terminal
import inspection
from continuity import boundary
from launchers import config_root
from projects import detected

ACTIVE_MS = 300_000
IDLE_MS = 90_000
FINISHED_MS = 60_000
TRANSCRIPT_TAIL_BYTES = 512 * 1024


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
    """Give discovery, the launcher and parent links one stable, path-free ID."""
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
         "custom_tool_call", "skill", "skill_call", "server_tool_use", "tool", "mcp_tool_call",
         "web_search_call", "local_shell_call", "computer_call", "command_execution", "file_change",
         "collab_tool_call", "web_search", "dynamic_tool_call"}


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


def orca_scope(turn, child):
    """Restrict both animation and monitor queries to one visible producer."""
    owner = "root=1" if child is None else "root=0 AND producer_agent_id=?"
    params = turn if child is None else (*turn, child)
    return f"session_id=? AND epoch=? AND turn_item_id=? AND hidden=0 AND {owner}", params


def orca_state(db, turn, child=None, completed=False, between_steps=False):
    where, params = orca_scope(turn, child)
    running = not completed and db.execute(f"""SELECT 1 FROM journal_items WHERE {where}
        AND kind IN ('tool-call','tool_call','skill','command','file-change','diff')
        AND lifecycle_state IN ('running','in_progress','in-progress','executing','started') LIMIT 1""", params).fetchone()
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
    # Orca records a running Codex turn without separate reasoning events.
    # Allow fresh public messages to play before showing a waiting pose.
    if between_steps and (not last or last[0] in ("message", "diff") or
                          (last[0] in ("tool-call", "command", "skill", "file-change")
                           and last[1] in ("completed", "failed"))):
        return "thinking"
    return "thinking" if last and any(value in THINKING for value in last) else "active"


def with_screen(item, snippet):
    if snippet and not item[1].get("_compacting"):
        item[1]["terminal"] = snippet
    return item


def known_wait(command, started):
    """Only explicit delays have a predictable duration. A timeout is not an ETA."""
    if type(started) is not int or not isinstance(command, (str, list)):
        return None
    try:
        words = shlex.split(command) if isinstance(command, str) else command
        if not all(isinstance(word, str) for word in words):
            return None
        if len(words) == 3 and Path(words[0]).name in ("bash", "sh", "zsh") and words[1] in ("-lc", "-c"):
            words = shlex.split(words[2])
    except ValueError:
        return None
    if len(words) == 2 and words[0] in ("sleep", "/bin/sleep", "/usr/bin/sleep"):
        duration = re.fullmatch(r"([0-9]{1,5})([sm]?)", words[1])
        if duration:
            seconds = int(duration[1]) * (60 if duration[2] == "m" else 1)
            if 1 <= seconds <= 86400:
                return started + seconds * 1000
    return None


def with_orca_activity(item, db, scope, child=None):
    # A complete call can fit between two polls. Report only a stable opaque
    # marker for the latest one, without transmitting arguments or results.
    if item[1]["state"] in ("active", "thinking", "working") and not item[1].get("_compacting"):
        where, params = orca_scope(scope, child)
        row = db.execute(f"""SELECT item_id, lifecycle_state,
            CASE WHEN json_valid(payload_json) THEN json_extract(payload_json,'$.observedAt') END,
            CASE WHEN json_valid(payload_json) AND json_extract(payload_json,'$.body.name')='shell'
                THEN json_extract(payload_json,'$.body.input.command') END
            FROM journal_items WHERE {where}
            AND kind IN ('tool-call','tool_call','skill','command','file-change')
            ORDER BY ordinal DESC LIMIT 1""", params).fetchone()
        if row:
            item[1]["toolEvent"] = local_id("tool", row[0])
            until = known_wait(row[3], row[2]) if row[1] in RUNNING else None
            if (until and item[1]["state"] == "working" and not db.execute(f"""
                    SELECT 1 FROM journal_items WHERE {where} AND item_id<>?
                    AND kind IN ('tool-call','tool_call','skill','command','file-change','diff')
                    AND lifecycle_state IN ('running','in_progress','in-progress','executing','started')
                    LIMIT 1""", (*params, row[0])).fetchone()):
                item[1]["toolWaitUntil"] = until
    return with_screen(item, orca_screen(db, scope, child))


def orca_screen(db, scope, child=None):
    where, params = orca_scope(scope, child)
    row = db.execute(f"""SELECT json_extract(payload_json,'$.body') FROM journal_items
        WHERE {where}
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


def orca_provider(db, sid):
    """Keep the journal identity across handoffs, even if the provider thread changes."""
    try:
        row = db.execute("SELECT record_json FROM agent_session_records WHERE session_id=?", (sid,)).fetchone()
        record = json.loads(row[0]) if row else {}
        harness = {"codex": "Codex", "opencode2": "OpenCode", "opencode": "OpenCode"}.get(record.get("provider"))
        if not harness:
            return {}
    except (sqlite3.Error, ValueError, AttributeError, TypeError):
        return {}  # Older Orca databases only have a journal.
    aliases = []
    chain = record.get("providerHandleChain")
    for entry in chain if isinstance(chain, list) else ():
        handle = entry.get("handle") if isinstance(entry, dict) else None
        if not isinstance(handle, dict):
            continue
        if harness == "Codex" and handle.get("provider") == "codex":
            thread = handle.get("threadId")
        elif (harness == "OpenCode" and handle.get("transport") == "acp"
              and handle.get("agent") in ("opencode2", "opencode")):
            thread = handle.get("nativeId")
        else:
            continue
        if isinstance(thread, str) and thread:
            aliases.append(local_id(harness, thread))
    return dict(harness=harness, hostHarness="Orca", name=f"{harness} · Orca",
                task=f"{harness} in Orca", _providerAliases=aliases)


def merge_hosted(results):
    """Collapse exact provider threads only. Independent CLI sessions keep their desks."""
    aliases = {alias: item["id"] for _, item in results.values()
               for alias in item.pop("_providerAliases", ())}
    for alias, host in aliases.items():
        native = results.pop(alias, None)
        if native and native[1].get("talkingTo"):
            results[host][1].setdefault("talkingTo", native[1]["talkingTo"])
    for _, item in results.values():
        for field in ("parentId", "talkingTo"):
            target = item.get(field)
            if target in aliases:
                item[field] = aliases[target]
            if item.get(field) == item["id"]:
                del item[field]


def hosted_peers(base, crew, now):
    """Use only known Orca thread IDs. Never display hosted transcript text."""
    rows = {alias: item for item in crew for alias in item.get("_providerAliases", ())}
    if not rows or not base.is_dir():
        return
    peers = communication.CodexPeers(now)
    for path in base.glob("*/home/sessions/*/*/*/rollout-*.jsonl"):
        # Codex puts the UUID at the end of the rollout filename. Filter
        # before opening any files, and verify the ID again in the header.
        thread = path.stem[-36:]
        row = rows.get(local_id("Codex", thread))
        if not row:
            continue
        try:
            if path.is_symlink() or not path.is_file():
                continue
            with path.open("rb") as stream:
                header = json.loads(stream.readline(1024 * 1024)).get("payload", {})
                if header.get("originator") != "orca_desktop" or header.get("id") != thread:
                    continue
                lines = read_tail(stream) if communication.recent(path.stat().st_mtime_ns // 1_000_000, now) else []
                peers.add(row, header, lines)
        except (OSError, ValueError, TypeError, AttributeError):
            continue
    peers.resolve()


def orca(path, now):
    with read_db(path) as db:
        workspace = "workspace_id" if any(r[1] == "workspace_id" for r in db.execute("PRAGMA table_info(journal_chat_state)")) else "NULL"
        launch_fields = {r[1] for r in db.execute("PRAGMA table_info(journal_item_subagent_names)")}
        launch_rows = ({"session_id", "epoch", "item_id", "subagent_id", "hidden"} <= launch_fields
                       and any(r[1] == "subagent_row" for r in db.execute("PRAGMA table_info(journal_items)")))
        chats = db.execute(f"""SELECT session_id,epoch,last_activity_at,{workspace} FROM journal_chat_state
                            WHERE last_activity_at>? ORDER BY last_activity_at DESC""",
                           (now - ACTIVE_MS,))
        for sid, epoch, stamp, workspace_id in chats:
            turn = db.execute("""SELECT item_id,lifecycle_state FROM journal_items
                WHERE session_id=? AND epoch=? AND turn_marker=1 AND hidden=0
                ORDER BY ordinal DESC LIMIT 1""", (sid, epoch)).fetchone()
            if not turn:
                continue
            state = {"running": "active", "completed": "done"}.get(turn[1])
            if turn[1] in ("compacting", "handoff"):
                manager = snapshot("Orca", sid, stamp, "compacting", "")
                manager[1].update(orca_provider(db, sid))
                yield manager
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
            provider = orca_provider(db, sid)
            manager_phase = orca_state(db, scope, completed=state == "done",
                                       between_steps=bool(provider) and now - stamp >= 5000)
            manager = snapshot("Orca", sid, stamp, manager_phase, text)
            manager[1].update(provider)
            usage = inspection.orca_context(db, sid, epoch)
            if usage:
                manager[1]["context"] = usage
            if workspace_id:
                key = sha256(str(workspace_id).encode()).hexdigest()[:24]
                # Orca identifies a checkout as <workspace uuid>::<absolute path>.
                folder = str(workspace_id).split("::", 1)[-1]
                manager[1].update(detected(folder) or {"project": "Workspace " + key[:5], "projectId": key})
            family = [with_orca_activity(manager, db, scope)]
            if launch_rows and not manager[1].get("_compacting") and state != "done":
                launch = db.execute("""SELECT j.subagent_id,
                    CASE WHEN json_valid(i.payload_json) THEN json_extract(i.payload_json,'$.observedAt') END
                    FROM journal_items i JOIN journal_item_subagent_names j USING(session_id,epoch,item_id)
                    WHERE i.session_id=? AND i.epoch=? AND i.turn_item_id=? AND i.hidden=0
                    AND j.hidden=0 AND i.root=1 AND i.subagent_row=1
                    ORDER BY i.ordinal DESC LIMIT 1""", scope).fetchone()
                if launch and isinstance(launch[0], str) and communication.recent(launch[1], now):
                    manager[1]["talkingTo"] = local_id("Orca", sid + launch[0])
            children = db.execute("""SELECT producer_agent_id FROM journal_items
                WHERE session_id=? AND epoch=? AND turn_item_id=? AND hidden=0
                AND producer_agent_id IS NOT NULL AND root=0
                GROUP BY producer_agent_id ORDER BY min(ordinal)""", (sid,epoch,turn[0]))
            for child, in children:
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
                # Manager activity must not keep an inactive helper typing.
                where, params = orca_scope(scope, child)
                observed = db.execute(f"""SELECT CASE WHEN json_valid(payload_json)
                    THEN json_extract(payload_json,'$.observedAt') END FROM journal_items
                    WHERE {where} ORDER BY ordinal DESC LIMIT 1""", params).fetchone()
                last = observed[0] if observed and type(observed[0]) is int else stamp
                mini = snapshot("Orca", sid+child, last, phase, output)
                mini[1].update(parentId=manager[1]["id"], name="Baby " + manager[1]["harness"], task="Orca subagent")
                if manager[1].get("hostHarness"):
                    harness = manager[1]["harness"]
                    mini[1].update(harness=harness, hostHarness="Orca", task=f"{harness} subagent in Orca")
                    if harness == "Codex":
                        mini[1]["_providerAliases"] = [local_id(harness, child)]
                family.append(with_orca_activity(mini, db, scope, child))
            if len(family) > 1 and manager[1]["harness"] == "Codex" and state != "done":
                hosted_peers(path.parent / "codex-accounts", [item for _, item in family], now)
            yield from family


def linked(db, tables, table, sid, stamp, state, text):
    item = snapshot("OpenCode", sid, stamp, state, text)
    if table in tables:
        column = "directory" if any(r[1] == "directory" for r in db.execute(f"PRAGMA table_info({table})")) else "NULL"
        row = db.execute(f"SELECT parent_id,{column} FROM {table} WHERE id=?", (sid,)).fetchone()
        if row:
            item[1].update(detected(row[1]))
        if row and row[0]:
            item[1].update(parentId=local_id("OpenCode", row[0]), task="OpenCode subagent")
    return item


def opencode_parts(legacy):
    """Supply fixed SQL fragments for the two supported OpenCode schemas."""
    if legacy:
        return "part", "json_extract(data,'$.type')", "time_updated"
    return "session_part", "type", "ordinal"


def opencode_screen(db, mid, legacy=False, *, agent=None, now=None):
    """Match explicit delegation metadata and retain the latest shell preview."""
    screen = {}
    table, kind, order = opencode_parts(legacy)
    for raw, in db.execute(f"""SELECT data FROM {table} WHERE message_id=? AND {kind}='tool'
                              ORDER BY {order} DESC LIMIT 16""", (mid,)):
        part = json.loads(raw)
        state = part.get("state") or {}
        if not isinstance(state, dict):
            continue
        meta = state.get("metadata")
        name = part.get("name") or part.get("tool")
        if agent is not None and agent["state"] != "done":
            key = part.get("callID") or part.get("id")
            if isinstance(key, str):
                agent.setdefault("toolEvent", local_id("tool", key))
            timing = part.get("time") or state.get("time")
            started = (timing.get("ran") or timing.get("start")) if isinstance(timing, dict) else None
            if communication.recent(started, now) and state.get("status") not in ("error", "failed", "cancelled"):
                target = communication.peer(name, state.get("input"))
                if name in ("subagent", "task") and isinstance(meta, dict):
                    target = meta.get("sessionID")
                if isinstance(target, str) and target:
                    agent.setdefault("talkingTo", local_id("OpenCode", target))
        if not screen:
            screen = terminal.tool(name, state.get("input"), state.get("output") or state.get("content"),
                                   meta.get("exit") if isinstance(meta, dict) else None)
    return screen


def opencode_state(db, mid, legacy=False):
    table, kind, order = opencode_parts(legacy)
    rows = db.execute(f"""SELECT {kind}, json_extract(data,'$.state.status'),
        coalesce(json_extract(data,'$.callID'),json_extract(data,'$.id')),
        coalesce(json_extract(data,'$.time.end'),json_extract(data,'$.time.completed'),
                 json_extract(data,'$.state.time.end')) FROM {table} WHERE message_id=?
        ORDER BY {order} DESC LIMIT 16""", (mid,))
    phase = "active"
    seen = set()
    for index, (kind, status, key, ended) in enumerate(rows):
        if index and (not key or key in seen):
            continue
        seen.add(key)
        if not ended and kind in ("tool", "skill") and status in RUNNING:
            return "working"
        if not index and not ended and kind in THINKING:
            phase = "thinking"
    return phase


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
                yield with_screen(item, opencode_screen(db, mid, agent=item[1], now=now)) if kind != "user" else item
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
                yield with_screen(item, opencode_screen(db, mid, legacy=True, agent=item[1], now=now))


def visible_text(blocks):
    return " ".join(b["text"] for b in blocks if isinstance(b, dict)
                    and b.get("type") == "text" and isinstance(b.get("text"), str))


COPILOT_PHASES = {
    "session.idle": "done",
    "tool.execution_start": "working",
    "skill.invoked": "working",
    "tool.execution_complete": "active",
    "assistant.reasoning": "thinking",
    "assistant.turn_start": "active",
}


def codex_phase(kind):
    if kind in ("task_complete", "turn_aborted"):
        return "done"
    if kind in THINKING:
        return "thinking"
    if kind in CALLS or kind in ("exec_command_begin", "patch_apply_begin", "mcp_tool_call_begin",
                                "web_search_begin", "skill_started", "tool_call_begin",
                                "dynamic_tool_call_begin", "tool_call_started"):
        return "working"
    if kind.endswith("_end") or kind in (
            "function_call_output", "custom_tool_call_output", "tool_result", "skill_completed",
            "tool_call_completed", "tool_call_failed"):
        return "active"
    return None


def transcript_activity(source, lines):
    """Find the newest phase and the most recent public message in that turn.

    A newer phase wins while scanning backwards for text. Stop at a prompt
    or compaction marker so earlier turns cannot supply the current bubble.
    Return a missing phase when the file contains only metadata.
    """
    state = None
    for line in reversed(lines):
        try:
            event = json.loads(line)
        except ValueError:
            continue  # A writer may still be appending the last line.
        if not isinstance(event, dict):
            continue
        if boundary(event):
            return ("compacting" if state in (None, "done") else state), ""
        kind = event.get("type")
        if source == "Codex" and kind in ("event_msg", "response_item"):
            msg = event["payload"]
            event_type = msg.get("type", "")
            if event_type == "agent_message":
                if kind == "event_msg" and not msg.get("recipient") and isinstance(msg.get("message"), str):
                    return state or "active", msg["message"]
                # Private collaboration envelopes carry routing metadata,
                # not assistant prose. Keep looking for the actual phase.
                continue
            if event_type == "message" and msg.get("role") == "assistant":
                public = " ".join(part["text"] for part in msg.get("content", [])
                                  if isinstance(part, dict) and part.get("type") == "output_text"
                                  and isinstance(part.get("text"), str))
                if public:
                    return state or "active", public
            if event_type == "message" and msg.get("role") == "user":
                return state or "active", ""
            if event_type in ("task_started", "user_message"):
                return state or "active", ""
            # A completed response_item marks the model's emitted call.
            # Only a subsequent result indicates that execution finished.
            if (kind == "response_item" and event_type in ("function_call", "custom_tool_call")
                    and msg.get("call_id") and msg.get("status") == "completed"):
                state = state or "working"
                continue
            if event_type in CALLS and msg.get("status") in ("completed", "failed", "cancelled"):
                state = state or "active"
                continue
            state = state or codex_phase(event_type)
        elif source == "GitHub Copilot":
            if kind == "assistant.message":
                return state or "active", event["data"].get("content", "")
            if kind == "user.message":
                return state or "active", ""
            state = state or COPILOT_PHASES.get(kind)
        elif source in ("Pi", "Claude Code", "Cursor", "OpenClaw"):
            if source == "Pi":
                if kind != "message":
                    continue
                msg = event.get("message", {})
            else:
                msg = event.get("message") or event
            role = msg.get("role")
            if role in ("user", "toolResult", "tool"):
                return "active", ""
            if role == "assistant":
                blocks = msg.get("content", [])
                text = visible_text(blocks) if isinstance(blocks, list) else ""
                done = msg.get("stopReason") == "stop" or (
                    source != "Pi" and msg.get("stop_reason") == "end_turn")
                return ("done" if done else block_state(blocks)), text
    return state, ""


def transcript_tool(lines, source):
    """A call and its result share one opaque marker, even between polls."""
    for line in reversed(lines):
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if not isinstance(event, dict):
            continue
        if boundary(event):
            return
        kind = event.get("type")
        if source == "Codex":
            msg = event.get("payload")
            if not isinstance(msg, dict):
                continue
            tag = msg.get("type")
            if not isinstance(tag, str):
                continue
            if tag in ("task_started", "user_message") or (tag == "message" and msg.get("role") == "user"):
                return
            if tag in CALLS or codex_phase(tag or "") == "working" or tag in (
                    "function_call_output", "custom_tool_call_output", "exec_command_end"):
                key = msg.get("call_id") or msg.get("id")
                if key:
                    return key
        elif source == "GitHub Copilot":
            if kind == "user.message":
                return
            if kind in ("tool.execution_start", "tool.execution_complete"):
                return event.get("data", {}).get("toolCallId")
        else:
            msg = event.get("message") or event
            if not isinstance(msg, dict):
                continue
            if msg.get("role") == "toolResult":
                return msg.get("toolCallId")
            blocks = msg.get("content")
            if isinstance(blocks, list):
                for block in reversed(blocks):
                    if not isinstance(block, dict):
                        continue
                    if block.get("type") == "tool_result":
                        return block.get("tool_use_id")
                    if msg.get("role") == "assistant" and block.get("type") in CALLS:
                        return block.get("id")
            if msg.get("role") == "user":
                return


def transcript_stamp(lines, modified):
    """Touching or restoring a transcript must not revive stale sessions."""
    for line in reversed(lines):
        try:
            event = json.loads(line)
        except ValueError:
            continue  # The writer can still be appending the last event.
        stamp = communication.event_time(event.get("timestamp")) if isinstance(event, dict) else None
        if stamp is not None and stamp >= 1_000_000_000_000:
            return min(modified, stamp)  # Ignore counters and timestamps in seconds.
        # Never apply a previous event's time to an unstamped new event.
        break
    return modified


def read_tail(stream):
    stream.seek(max(0, stream.seek(0, 2) - TRANSCRIPT_TAIL_BYTES))
    if stream.tell():
        stream.readline()  # Discard an incomplete record at the cut.
    return stream.readlines()


def transcript(source, path, now, peers=None):
    """Read the session header and a bounded tail shared by activity and terminal readers."""
    if path.is_symlink() or not path.is_file():
        return
    stamp = int(path.stat().st_mtime * 1000)
    if stamp < now - ACTIVE_MS:
        return
    with path.open("rb") as stream:
        first = json.loads(stream.readline(64 * 1024 if source == "Pi" else 1024 * 1024))
        lines = read_tail(stream)

    stamp = transcript_stamp(lines, stamp)
    if stamp < now - ACTIVE_MS:
        return
    key, parent, metadata = str(path), None, first
    if source == "Codex":
        metadata = first.get("payload", {})
        if metadata.get("originator") == "orca_desktop":
            return  # Already represented by the Orca journal.
        key = metadata.get("id") or key
        parent = metadata.get("parent_thread_id")
        origin = metadata.get("source")
        if isinstance(origin, dict):
            parent = parent or origin.get("subagent", {}).get("thread_spawn", {}).get("parent_thread_id")
    elif source == "Claude Code":
        key = path.stem
        if path.parent.name == "subagents":
            parent = path.parent.parent.name
    elif source == "Pi":
        key = metadata.get("id") or key
        parent = metadata.get("parentSessionId")

    state, text = transcript_activity(source, lines)
    if state is None and predecessor(metadata):
        state = "compacting"
    if state is None or not isinstance(text, str) or (state == "done" and stamp < now - FINISHED_MS):
        return
    result = snapshot(source, key, stamp, state, text)
    result[1].update(detected(metadata.get("cwd")))
    if source == "Codex":
        if state == "active" and 5000 <= now - stamp < IDLE_MS:
            result[1]["state"] = "thinking"
        usage = inspection.transcript_context(lines)
        if usage:
            result[1]["context"] = usage
    if parent:
        result[1]["parentId"] = local_id(source, parent)
        if source == "Pi":
            result[1]["task"] = "Pi subagent"
    if state not in ("done", "compacting"):
        call = transcript_tool(lines, source)
        if isinstance(call, str) and call:
            result[1]["toolEvent"] = local_id("tool", call)
    if peers is not None:
        peers.add(result[1], metadata, lines)
    return with_screen(continuation(result, metadata), terminal.latest(lines, source))


def transcripts(source, paths, now):
    """Isolate rotating or unsupported transcripts from other sessions of the same harness."""
    peers = communication.CodexPeers(now) if source == "Codex" else None
    rows = []
    for path in paths:
        try:
            row = transcript(source, path, now, peers)
            if row:
                if peers:
                    rows.append(row)
                else:
                    yield row
        except (OSError, ValueError, TypeError, AttributeError, KeyError, RecursionError):
            continue
    if peers:
        peers.resolve()
        yield from rows


def pi(directory, now):
    yield from transcripts("Pi", directory.glob("**/*.jsonl"), now)


def files(home, now):
    paths = [
        ("Codex", Path(os.environ.get("CODEX_HOME", home / ".codex")) / "sessions", "*/*/*/*.jsonl"),
        ("Claude Code", Path(os.environ.get("CLAUDE_CONFIG_DIR", home / ".claude")) / "projects", "*/**/*.jsonl"),
        ("GitHub Copilot", home / ".copilot/session-state", "*/events.jsonl"),
        ("Cursor", home / ".cursor/projects", "*/agent-transcripts/**/*.jsonl"),
        ("OpenClaw", home / ".openclaw/agents", "*/sessions/*.jsonl"),
    ]
    for source, base, pattern in paths:
        yield from transcripts(source, base.glob(pattern), now)
    for path in (home / ".gemini/tmp").glob("*/chats/session-*.json"):
        try:
            info = path.stat()
            stamp = int(info.st_mtime * 1000)
            if stamp < now - ACTIVE_MS or path.is_symlink() or info.st_size > 16_000_000:
                continue
            message = json.loads(path.read_text())["messages"][-1]
            text = message.get("content") if message.get("type") == "gemini" else ""
            if boundary(message):
                yield snapshot("Gemini CLI", path, stamp, "compacting", "")
                continue
            calls = message.get("toolCalls") or []
            running = any(call.get("status") in RUNNING for call in calls)
            state = "working" if running else "thinking" if message.get("type") in THINKING else "active"
            item = snapshot("Gemini CLI", path, stamp, state, text if isinstance(text, str) else "")
            snippet = {}
            if message.get("type") == "gemini":
                for call in reversed(calls):
                    snippet = terminal.tool(call.get("name"), call.get("args"), call.get("resultDisplay"))
                    if snippet:
                        break
            yield with_screen(item, snippet)
        except (OSError, ValueError, TypeError, AttributeError, KeyError, IndexError, RecursionError):
            continue


def orca_provider_child(path, executable=None):
    """Follow a short provider launcher chain, stopping at terminals and shells."""
    try:
        executable = executable or (path / "exe").readlink()
        for _ in range(4):
            status = (path / "status").read_text().splitlines()
            parent = next((line[5:].strip() for line in status if line.startswith("PPid:")), "")
            if not parent.isdecimal():
                return False
            if parent in ("0", "1"):
                # Provider daemons may be reparented or live in a PID namespace
                # whose launcher is invisible. Require Orca's exact install root.
                root = config_root() / "orca/agent-runtimes"
                return executable.is_relative_to(root)
            path = path.parent / parent
            launcher = (path / "exe").readlink().name
            if launcher == "orca-provider-exec":
                return True
            if launcher not in ("node", "nodejs", "bun", executable.name):
                return False
    except (OSError, UnicodeError):
        pass
    return False


def processes(proc, now):
    # Optional Linux fallback. Never read flags, environment or command text.
    registry = json.loads((Path(__file__).parent / "src/harnesses.json").read_text())
    aliases = {exe: name for name, entry in registry.items() for exe in entry[3]}
    reported = set()
    for path in proc.glob("[0-9]*"):
        try:
            if path.stat().st_uid != os.getuid():
                continue
            executable = (path / "exe").readlink()
            exe = executable.name.removesuffix(" (deleted)")
            # Some script launchers preserve the CLI's short process name
            # even though /proc/exe points to an interpreter. Match it exactly.
            if exe in ("node", "nodejs", "bun") or re.fullmatch(r"python(?:3(?:\.\d+)?)?", exe):
                exe = (path / "comm").read_bytes().decode("ascii", "replace").rstrip("\n")
            if exe not in aliases or orca_provider_child(path, executable):
                continue
            name = aliases[exe]
            # A CLI, its server and its helpers may share an executable.
            # Only a session record can establish distinct agents.
            if name in reported:
                continue
            reported.add(name)
            row = snapshot(name, "process-presence", now, "idle", "")
            row[1].update(task="CLI running · session activity unavailable", presenceOnly=True)
            try:
                row[1].update(detected(str((path / "cwd").readlink())))
            except OSError:
                pass
            yield row
        except OSError:
            continue


def discover():
    """Collect live sessions, using a process placeholder only for unrepresented harnesses."""
    home = Path.home()
    config = config_root()
    data = Path(os.environ.get("XDG_DATA_HOME", home / ".local/share"))
    pi_home = Path(os.environ.get("PI_CODING_AGENT_DIR", home / ".pi/agent"))
    sources = [(files, home), (orca, config / "orca/agent-session-domain.db"), (pi, pi_home / "sessions")]
    sources.extend((opencode, path) for path in (data / "opencode").glob("opencode*.db"))
    now = time.time_ns() // 1_000_000
    results = {}
    for reader, path in sources:
        try:
            if path.exists():
                for stamp, item in reader(path, now):
                    # A rotated log or copied database may repeat a session.
                    # Filesystem enumeration order must not resurrect older work.
                    previous = results.get(item["id"])
                    if not previous or stamp > previous[0]:
                        results[item["id"]] = (stamp, item)
        except (sqlite3.Error, OSError, ValueError, TypeError, KeyError, AttributeError, RecursionError):
            # Unsupported schemas and locked stores must not interrupt other readers.
            continue
    merge_hosted(results)
    known = {item["harness"] for _, item in results.values()}
    if sys.platform.startswith("linux"):
        for stamp, item in processes(Path("/proc"), now):
            if item["harness"] not in known:
                results[item["id"]] = (stamp, item)
    # A parent may be waiting for its child without writing new events.
    for stamp, item in list(results.values()):
        parent = item.get("parentId")
        if parent and parent not in results:
            results[parent] = stamp, dict(id=parent, name=item["harness"], harness=item["harness"],
                task="Project manager", detected=True, progress=None, state="idle", output="", _placeholder=True,
                **{k: item[k] for k in ("project", "projectId") if k in item})
    # Flatten deeper delegation onto the project manager's desk.
    for stamp, item in results.values():
        parent = item.get("parentId")
        chain = {item["id"]}
        while parent and parent not in chain:
            chain.add(parent)
            item["parentId"] = parent
            parent = results[parent][1].get("parentId")
        if parent in chain:
            item.pop("parentId", None)
        if (item["state"] in ("active", "thinking", "working") and stamp < now - IDLE_MS
                and item.get("toolWaitUntil", 0) <= now):
            item["state"] = "idle"
    rows = sorted(results.values(), key=lambda r: (r[1]["state"] == "done", -r[0]))
    return [item for _, item in rows]
