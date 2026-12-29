"""Treat a context replacement as part of the same job, before seating agents."""
import time


MARKERS = ("compacted", "compaction", "compact_boundary", "context_compacted",
           "context_compaction", "context_handoff", "compaction_start", "compaction_end",
           "session.compaction_start", "session.compaction_complete")


def boundary(event):
    """Only structured markers count. Never use summary text to identify a job."""
    if not isinstance(event, dict):
        return False
    kind = event.get("type")
    if kind in MARKERS:
        return True
    if kind == "system" and event.get("subtype") == "compact_boundary":
        return True
    if event.get("isCompactSummary") is True:
        return True
    for field in ("payload", "message"):
        part = event.get(field)
        if isinstance(part, dict) and (
            part.get("type") in MARKERS
            or part.get("role") == "compactionSummary" or part.get("isCompactSummary") is True
        ):
            return True
    return False


class Continuity:
    """Per-bridge session identities. Only explicit continuations inherit a seat."""
    GRACE = 30

    def __init__(self):
        self.previous = {}
        self.links = {}
        self.retired = set()
        self.holds = {}

    def reconcile(self, rows, now=None):
        now = time.monotonic() if now is None else now
        visible = {row["id"] for row in rows}
        self.holds = {k: end for k, end in self.holds.items() if now < end}
        self.retired.intersection_update(visible)
        # The old and replacement transcripts may coexist for several polls.
        # Resolve even out-of-order chains before remapping mini parent IDs.
        links = self.links.copy()
        for row in rows:
            uid, prior = row["id"], row.get("_continues")
            if prior and prior != uid and not row.get("_placeholder"):
                links.setdefault(uid, prior)
        aliases, used = {}, {}
        for uid in visible | set(self.links):
            root, seen = uid, set()
            while root in links and root not in seen:
                seen.add(root)
                root = links[root]
            if root in seen:  # Malformed cycle. Keep separate identities.
                continue
            if root != uid and (uid in visible or root in self.holds):
                for source in seen:
                    used[source] = links[source]
                    aliases[source] = root
                    self.retired.add(links[source])
        self.links = used
        current = {}
        for raw in rows:
            uid = raw["id"]
            if uid in self.retired:
                continue
            row = raw.copy()
            row.pop("_continues", None)
            placeholder = row.pop("_placeholder", False)
            key = row["id"] = aliases.get(uid, uid)
            # A peer may still address the successor transcript by its new ID.
            peer = row.get("talkingTo")
            if peer:
                row["talkingTo"] = aliases.get(peer, peer)
                if row["talkingTo"] == key:
                    del row["talkingTo"]
            parent = row.get("parentId")
            if parent:
                row["parentId"] = aliases.get(parent, parent)
                if row["parentId"] == key:
                    del row["parentId"]
            old = self.previous.get(key)
            if uid != key and old and not row.get("project"):
                row.update({k: old[k] for k in ("project", "projectId") if k in old})
            if uid != key and old and old.get("parentId") and not row.get("parentId"):
                row["parentId"] = old["parentId"]
                row["task"] = old["task"]
            if row.pop("_compacting", False) and row["state"] != "idle":
                self.holds[key] = now + self.GRACE
                if old and old["state"] in ("active", "thinking", "working"):
                    row = old
            elif not placeholder:
                self.holds.pop(key, None)
            if placeholder and key in self.holds and old:
                continue
            current[key] = row

        # A file or journal can briefly disappear while being rewritten. Only
        # bridge such gaps after a marker, and never hold a finished result.
        for key, old in self.previous.items():
            if key not in current and old["state"] != "done":
                if key in self.holds or old.get("parentId") in self.holds:
                    current[key] = old
        # A held mini still needs a manager even if both files disappeared.
        for item in list(current.values()):
            parent = item.get("parentId")
            if parent and parent not in current:
                if parent in self.previous:
                    current[parent] = self.previous[parent]
                else:
                    del item["parentId"]
        # A Linux process fallback is redundant while its session is held.
        known = {a["harness"] for a in current.values() if not a.get("presenceOnly")}
        # Preserve mini order as well as desk order when timestamps change.
        order = dict.fromkeys((*self.previous, *current))
        self.previous = {k: current[k] for k in order if k in current and
                         (not current[k].get("presenceOnly") or current[k]["harness"] not in known)}
        return [a.copy() for a in self.previous.values()]
