"""Resolve short-lived collaboration cues without exporting tool inputs or agent messages."""
from datetime import datetime
import json
import posixpath

from continuity import boundary

TALK_MS = 8000


def recent(stamp, now):
    return type(stamp) is int and 0 <= now - stamp < TALK_MS


def event_time(value):
    if type(value) is int:
        return value
    if isinstance(value, str):
        try:
            return int(datetime.fromisoformat(value.replace("Z", "+00:00")).timestamp() * 1000)
        except (ValueError, OverflowError, OSError):
            pass


def peer(tool, args):
    """Only recognized direct-address calls, never mentions, waits, or broadcasts."""
    if tool not in ("send_message", "send_input", "followup_task", "SendMessage"):
        return
    if isinstance(args, str):
        try:
            args = json.loads(args)
        except ValueError:
            return
    if not isinstance(args, dict):
        return
    if tool == "SendMessage" and args.get("type", "message") != "message":
        return
    target = args.get("target") or args.get("id") or args.get("recipient")
    if isinstance(target, str) and 0 < len(target) <= 512:
        return target


class CodexPeers:
    """Route thread IDs and task paths inside one thread family only.

    Incoming agent_message records can be copied into a fork's history.
    Accept them only at the declared recipient. Keep the newest cue per
    sender, whether it was seen by the sender, the recipient, or both.
    """
    def __init__(self, now):
        self.now = now
        self.roster = {}
        self.events = []

    def add(self, row, header, lines):
        thread = header.get("id")
        if not isinstance(thread, str) or not thread:
            return
        path = header.get("agent_path")
        if not path and not row.get("parentId"):
            path = "/root"
        self.roster[thread] = (row, path if isinstance(path, str) else None)
        for line in reversed(lines):
            if not any(key in line for key in (b'agent_message', b'function_call', b'collab_',
                                               b'task_started', b'user_message', b'compact')):
                continue
            try:
                event = json.loads(line)
            except ValueError:
                continue
            if not isinstance(event, dict):
                continue
            msg = event.get("payload")
            if boundary(event):
                break
            if not isinstance(msg, dict) or event.get("type") not in ("response_item", "event_msg"):
                continue
            kind = msg.get("type")
            if kind in ("task_started", "user_message"):
                break
            stamp = event_time(event.get("timestamp"))
            if not recent(stamp, self.now):
                if stamp is not None and stamp < self.now - TALK_MS:
                    break
                continue
            if msg.get("status") in ("cancelled", "failed"):
                continue
            if kind == "agent_message":
                source, target = msg.get("author"), msg.get("recipient")
                if target not in (thread, path) or not target:
                    continue
            elif kind == "function_call":
                source, target = thread, peer(msg.get("name"), msg.get("arguments"))
            elif kind in ("collab_agent_interaction_begin", "collab_agent_interaction_end"):
                source, target = thread, msg.get("receiver_thread_id")
            elif kind == "collab_agent_spawn_end":
                source, target = thread, msg.get("new_thread_id")
            else:
                continue
            if isinstance(source, str) and isinstance(target, str):
                self.events.append((stamp, thread, source, target))

    def resolve(self):
        if not self.events:
            return
        by_id = {row["id"]: row for row, _ in self.roster.values()}

        def family(row):
            seen = set()
            while row.get("parentId") in by_id and row["id"] not in seen:
                seen.add(row["id"])
                row = by_id[row["parentId"]]
            return row.get("parentId", row["id"])

        routes = {}
        for thread, (row, path) in self.roster.items():
            scope = family(row)
            routes[scope, thread] = row
            if path:
                key = scope, path
                # Reused task names cannot safely identify a unique sibling.
                routes[key] = None if key in routes and routes[key] is not row else row

        for _, thread, source, target in sorted(self.events, key=lambda e: e[0]):
            owner, path = self.roster[thread]
            scope = family(owner)
            sender = routes.get((scope, source))
            recipient = routes.get((scope, target))
            if not recipient and path and source == thread and not target.startswith("/"):
                recipient = routes.get((scope, posixpath.join(path, target)))
            if (sender and recipient and sender is not recipient and
                    all(r["state"] != "done" and not r.get("_compacting") for r in (sender, recipient))):
                sender["talkingTo"] = recipient["id"]
