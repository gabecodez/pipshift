"""Optional agent-controlled decorations and temporary office activities."""
import secrets
import time

COLORS = ("mint", "coral", "lilac", "sky", "lemon", "peach")
ITEMS = ("plant", "lamp", "flowers", "rocket", "aquarium", "none")


class Office:
    def __init__(self):
        self.desks = {}
        self.activities = {}

    def leave(self, uid):
        self.desks.pop(uid, None)
        self.finish(uid)

    def finish(self, uid):
        action = self.activities.pop(uid, None)
        if action and action["kind"] == "meet":
            remaining = [key for key, value in self.activities.items() if value is action]
            if action["host"] == uid or len(remaining) < 2:
                for key in remaining:
                    del self.activities[key]

    def view(self, rows):
        roster = {a["id"]: dict(a) for a in rows}
        busy = {a.get("talkingTo") for a in rows}
        now = time.monotonic()
        for uid, activity in list(self.activities.items()):
            a = roster.get(uid)
            if (not a or now >= activity["end"] or a["state"] not in ("working", "thinking")
                    or a.get("question") or a.get("meeting") or a.get("talkingTo") or uid in busy):
                self.finish(uid)
        for uid, a in roster.items():
            if uid in self.desks:
                a["desk"] = self.desks[uid].copy()
            act = self.activities.get(uid)
            if act:
                if act["kind"] == "meet":
                    a.update(meeting=act["id"], host=act["host"])
                else:
                    a["outing"] = {"id": act["id"], "kind": act["kind"]}
        return list(roster.values())

    def act(self, data, rows):
        uid, kind = data.get("id"), data.get("action")
        if not isinstance(uid, str):
            raise ValueError("id")
        roster = {a["id"]: a for a in self.view(rows)}
        if uid not in roster:
            return 404, {"error": "Unknown agent. Check roster."}
        if roster[uid].get("parentId"):
            return 409, {"error": "Use the manager ID for a shared cubicle."}
        if kind == "desk":
            changes = {}
            for key, choices in (("color", COLORS), ("mug", COLORS), ("item", ITEMS)):
                if key in data and data[key] is not None:
                    if data[key] not in choices:
                        raise ValueError(key)
                    changes[key] = data[key]
            if not changes:
                raise ValueError("empty desk update")
            self.desks.setdefault(uid, {}).update(changes)
            return 200, {"desk": self.desks[uid].copy()}
        if kind == "return":
            self.finish(uid)
            return 200, {"ok": True}
        if kind not in ("snack", "water", "meet"):
            raise ValueError("action")
        peers = data.get("invite", [])
        if (not isinstance(peers, list) or not all(isinstance(p, str) for p in peers)
                or bool(peers) != (kind == "meet") or uid in peers or len(set(peers)) != len(peers)):
            raise ValueError("invite")
        seconds = data.get("seconds", 25)
        if type(seconds) is not int or not 10 <= seconds <= 600:
            raise ValueError("seconds")
        occupied = {a.get("talkingTo") for a in roster.values()}
        for member in [uid, *peers]:
            a = roster.get(member)
            if not a:
                return 404, {"error": "Unknown invitee"}
            if (a.get("parentId") or a.get("question") or a.get("meeting") or a.get("talkingTo")
                    or member in occupied or member in self.activities
                    or a["state"] not in ("working", "thinking")):
                return 409, {"error": "Unavailable agent", "id": member}
        # Reserve the shared meeting area or refreshment station atomically.
        if any((kind == "meet") == (v["kind"] == "meet") for v in self.activities.values()):
            return 409, {"error": "Space occupied. Try later."}
        action = dict(host=uid, id=secrets.token_hex(8), kind=kind,
                      end=time.monotonic() + (seconds if kind == "meet" else 12))
        for member in [uid, *peers]:
            self.activities[member] = action
        return 200, {"id": action["id"], "action": kind}
