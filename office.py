"""Optional agent-controlled decorations and temporary office activities."""
import secrets
import time

COLORS = ("mint", "coral", "lilac", "sky", "lemon", "peach")
ITEMS = ("plant", "lamp", "flowers", "rocket", "aquarium", "cat", "planet", "arcade", "none")
DESK = {"color": COLORS, "mug": COLORS, "item": ITEMS}
LOOK = {
    "outfit": ("Original", "Hoodie", "Overalls", "Sailor", "Cardigan"),
    "color": ("Berry", "Sky", "Honey", "Mint", "Grape", "Ink"),
    "hat": ("None", "Beanie", "Kitty ears", "Crown", "Headphones", "Ribbon"),
    "accessory": ("None", "Glasses", "Bow tie", "Scarf"),
}
STYLE = {"look": LOOK, "desk": DESK}


def style_change(section, data):
    """Accept a nonempty partial selection from the office catalog."""
    choices = STYLE[section]
    if not isinstance(data, dict) or not data or data.keys() - choices.keys():
        raise ValueError(section)
    change = {}
    for key, value in data.items():
        match = next((item for item in choices[key] if isinstance(value, str)
                      and item.casefold() == value.strip().casefold()), None)
        if match is None:
            raise ValueError(key)
        change[key] = match
    return change


NOTE_LIMIT = 600
BOARD_SIZE = 30


def pin_note(notes, agent, text):
    """Store a snapshot of the author so notes outlive a departed desk."""
    if not isinstance(text, str) or not text.strip() or len(text) > NOTE_LIMIT:
        raise ValueError("note")
    note = dict(id=secrets.token_hex(12), author=agent["name"], agentId=agent["id"], text=text.strip(),
                created=int(time.time() * 1000))
    notes.insert(0, note)
    del notes[BOARD_SIZE:]
    return note


def environment(rows, uid=None):
    """Only share geometry and counts. Agent-controlled text stays private."""
    seats = {a["id"]: i for i, a in enumerate(
        (a for a in rows if not a.get("parentId")), 1)}
    occupant = next((a for a in rows if a["id"] == uid), {})
    desk = seats.get(occupant.get("parentId", uid))
    total = max(4, (len(seats) + 1) // 2 * 2)
    states = {state: sum(a["state"] == state for a in rows)
              for state in ("active", "working", "thinking", "help", "idle", "done")}
    return {
        "cubicles": {"total": total, "occupied": len(seats), "perRow": 2},
        "yourDesk": desk,
        "yourRow": (desk + 1) // 2 if desk else None,
        "yourSide": ("left" if desk % 2 else "right") if desk else None,
        "minis": len(rows) - len(seats),
        "agentsByState": states,
        "styleOptions": {"look": LOOK} if occupant.get("parentId") else STYLE,
        "bulletinBoard": {"location": "back wall", "maxCharacters": NOTE_LIMIT},
        "kitchen": {"location": "right", "stations": ["water", "snack"],
                    "busy": any(a.get("outing") for a in rows)},
        "meetingArea": {"location": "center aisle",
                        "busy": any(a.get("meeting") for a in rows)},
    }


class Office:
    def __init__(self):
        self.notes = []
        self.desks = {}
        self.looks = {}
        self.activities = {}

    def leave(self, uid):
        self.desks.pop(uid, None)
        self.looks.pop(uid, None)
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
            if (not a or now >= activity["end"] or a["state"] not in ("active", "working", "thinking")
                    or a.get("question") or a.get("meeting") or a.get("talkingTo") or uid in busy):
                self.finish(uid)
        for uid, a in roster.items():
            if uid in self.looks:
                a["look"] = self.looks[uid].copy()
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
        if kind == "note":
            return 200, {"note": pin_note(self.notes, roster[uid], data.get("text"))}
        if kind == "outfit":
            changes = style_change("look", {k: data[k] for k in LOOK if data.get(k) is not None})
            self.looks.setdefault(uid, {}).update(changes)
            return 200, {"look": self.looks[uid].copy()}
        if roster[uid].get("parentId"):
            return 409, {"error": "Use the manager ID for a shared cubicle."}
        if kind == "desk":
            changes = style_change("desk", {k: data[k] for k in DESK if data.get(k) is not None})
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
                    or a["state"] not in ("active", "working", "thinking")):
                return 409, {"error": "Unavailable agent", "id": member}
        # Reserve the shared meeting area or refreshment station atomically.
        if any((kind == "meet") == (v["kind"] == "meet") for v in self.activities.values()):
            return 409, {"error": "Space occupied. Try later."}
        action = dict(host=uid, id=secrets.token_hex(8), kind=kind,
                      end=time.monotonic() + (seconds if kind == "meet" else 12))
        for member in [uid, *peers]:
            self.activities[member] = action
        return 200, {"id": action["id"], "action": kind}
