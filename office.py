"""Optional agent-controlled decorations and temporary office activities."""
import json
import os
import tempfile
import secrets
import time

import projects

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


ROOM_CAPACITY = 4


def occupied_venues(rows):
    return {a.get("venue", "hall") for a in rows if a.get("meeting")}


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


DEFAULT_UPGRADES = dict(conference=True, gym=True, reception=True, kitchen=True, extraRooms=False)
UPGRADES = tuple(DEFAULT_UPGRADES)


def room_enabled(upgrades, key):
    return key == "hall" or (upgrades.get("conference") and (key == "a" or upgrades.get("extraRooms", False)))


def environment(rows, uid=None, upgrades=None):
    """Only share geometry and counts. Agent-controlled text stays private."""
    upgrades = DEFAULT_UPGRADES if upgrades is None else upgrades
    seats, rooms = projects.seating(rows)
    occupant = next((a for a in rows if a["id"] == uid), {})
    desk = seats.get(occupant.get("parentId", uid))
    total = len(rooms) * 2
    states = {state: sum(a["state"] == state for a in rows)
              for state in ("active", "working", "thinking", "help", "idle", "done")}
    scene = {
        "cubicles": {"total": total, "occupied": len(seats), "perRow": 2},
        "yourDesk": desk,
        "yourRow": (desk + 1) // 2 if desk else None,
        "yourSide": ("left" if desk % 2 else "right") if desk else None,
        "minis": len(rows) - len(seats),
        "agentsByState": states,
        "styleOptions": {"look": LOOK} if occupant.get("parentId") else STYLE,
        "entrance": {"location": "front right", "door": "automatic"},
        "bulletinBoard": {"location": "reception corridor", "maxCharacters": NOTE_LIMIT},
        "breakRoom": {"location": "beside the kitchen", "stations": ["sofa"]},
        "arcade": {"location": "past the break room", "stations": ["arcade"]},
        "kitchen": {"location": "through the back hallway", "stations": ["water", "snack"],
                    "busy": any((a.get("outing") or {}).get("kind") in ("snack","water") for a in rows)},
        "gym": {"location": "back right, along the first aisle", "stations": ["dumbbells"],
                "busy": any((a.get("outing") or {}).get("kind") == "gym" for a in rows)},
        "lobby": {"location": "front entrance", "service": "office status", "receptionist": "Pippy"},
        "conferenceRooms": {key: {"capacity": ROOM_CAPACITY, "busy": key in occupied_venues(rows)}
                            for key in rooms if room_enabled(upgrades, key)},
        "meetingArea": {"location": "cubicle hall", "busy": "hall" in occupied_venues(rows)},
    }
    for key, room in (("reception", "lobby"), ("kitchen", "kitchen"), ("kitchen", "breakRoom"),
                      ("kitchen", "arcade"), ("gym", "gym")):
        if not upgrades.get(key):
            del scene[room]
    return scene


class Office:
    def __init__(self, path=None):
        self.path = path
        self.upgrades = DEFAULT_UPGRADES.copy()
        self.disputes = {}
        if path:
            try:
                saved = json.loads(path.read_text(encoding="utf8"))
                if isinstance(saved, dict):
                    self.upgrades.update({key: saved[key] is True for key in UPGRADES if key in saved})
            except (OSError, ValueError):
                pass
        self.notes = []
        self.desks = {}
        self.projects = {}
        self.looks = {}
        self.activities = {}

    def configure(self, changes):
        if not isinstance(changes, dict) or not changes or any(
                k not in UPGRADES or type(v) is not bool for k, v in changes.items()):
            raise ValueError("upgrades")
        updated = {**self.upgrades, **changes}
        if not updated["conference"]:
            updated["extraRooms"] = False
        if self.path:
            try:
                self.path.parent.mkdir(parents=True, exist_ok=True)
                with tempfile.NamedTemporaryFile(dir=self.path.parent, delete=False) as tmp:
                    tmp.write(json.dumps(updated).encode())
                os.replace(tmp.name, self.path)
            except OSError:
                return 503, {"error": "Could not save office upgrades."}
        self.upgrades = updated
        for uid, act in list(self.activities.items()):
            if act["kind"] == "meet":
                keep = room_enabled(updated, act["venue"])
            else:
                keep = updated["gym" if act["kind"] == "gym" else "kitchen"]
            if not keep:
                self.finish(uid)
        return 200, {"upgrades": updated}

    def contest(self, requester, venue, roster):
        """A brief visual reaction only. The first reservation always stands."""
        now = time.monotonic()
        current = self.disputes.get(venue)
        if current and current["end"] > now:
            return
        members = [a for a in roster if a.get("meeting") and a.get("venue") == venue]
        if not members or not requester or requester.get("parentId"):
            return
        host = next((a for a in members if a.get("host") == a["id"]), members[0])
        def project(a):
            return a.get("projectId") or a.get("project", "")
        if project(host) == project(requester) or host["id"] == requester["id"]:
            return
        self.disputes[venue] = dict(id=secrets.token_hex(8), host=host["id"], guest=requester["id"],
                                    meeting=host["meeting"], end=now + 22)

    def leave(self, uid):
        self.desks.pop(uid, None)
        self.projects.pop(uid, None)
        self.looks.pop(uid, None)
        self.finish(uid)
        for venue, event in list(self.disputes.items()):
            if uid in (event["host"], event["guest"]):
                del self.disputes[venue]

    def finish(self, uid):
        action = self.activities.pop(uid, None)
        if action and action["kind"] == "meet":
            remaining = [key for key, value in self.activities.items() if value is action]
            if action["host"] == uid or len(remaining) < 2:
                for key in remaining:
                    del self.activities[key]

    def view(self, rows, hidden=()):
        roster = {a["id"]: dict(a) for a in rows}
        busy = {a.get("talkingTo") for a in rows}
        now = time.monotonic()
        for uid, activity in list(self.activities.items()):
            a = roster.get(uid)
            # A token client cannot see local chat desks. A scoped read
            # must not cancel their meetings as if they had walked out.
            if a is None and uid in hidden and now < activity["end"]:
                continue
            if (not a or now >= activity["end"] or not available_for(activity["kind"], a)
                    or a.get("question") or a.get("meeting") or a.get("talkingTo") or uid in busy):
                self.finish(uid)
        for uid, a in roster.items():
            if not room_enabled(self.upgrades, a.get("venue", "hall")):
                for key in ("meeting", "host", "venue"):
                    a.pop(key, None)
            if uid in self.projects:
                a.pop("projectId", None)
                a.update(self.projects[uid])
            if uid in self.looks:
                a["look"] = self.looks[uid].copy()
            if uid in self.desks:
                a["desk"] = self.desks[uid].copy()
            act = self.activities.get(uid)
            if act:
                if act["kind"] == "meet":
                    a.update(meeting=act["id"], host=act["host"], venue=act["venue"])
                else:
                    a["outing"] = {"id": act["id"], "kind": act["kind"]}
        for venue, event in list(self.disputes.items()):
            host, guest = roster.get(event["host"]), roster.get(event["guest"])
            if now >= event["end"] or not room_enabled(self.upgrades, venue):
                del self.disputes[venue]
            elif host and guest:
                if host.get("meeting") != event["meeting"] or host.get("venue") != venue:
                    del self.disputes[venue]
                else:
                    guest["dispute"] = dict(id=event["id"], host=host["id"], venue=venue)
        return list(roster.values())

    def act(self, data, rows, hidden=()):
        uid, kind = data.get("id"), data.get("action")
        if kind == "upgrades":
            return self.configure(data.get("upgrades"))
        if not isinstance(uid, str):
            raise ValueError("id")
        roster = {a["id"]: a for a in self.view(rows, hidden)}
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
        if kind == "project":
            if data.get("project"):
                project = {"project": projects.label(data["project"])}
                key = data.get("projectId")
                if key:
                    if not any(a.get("projectId") == key and a.get("project") == project["project"] for a in roster.values()):
                        raise ValueError("projectId")
                    project["projectId"] = key
                self.projects[uid] = project
            else:
                self.projects.pop(uid, None)
            return 200, {"ok": True}
        if kind == "desk":
            changes = style_change("desk", {k: data[k] for k in DESK if data.get(k) is not None})
            self.desks.setdefault(uid, {}).update(changes)
            return 200, {"desk": self.desks[uid].copy()}
        if kind == "return":
            if "meeting" in data and self.activities.get(uid, {}).get("id") != data["meeting"]:
                return 409, {"error": "Meeting has changed."}
            self.finish(uid)
            return 200, {"ok": True}
        if kind not in ("snack", "water", "sofa", "gym", "meet"):
            raise ValueError("action")
        if kind != "meet" and not self.upgrades["gym" if kind == "gym" else "kitchen"]:
            return 409, {"error": "Add this upgrade in Office design first."}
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
                    or not available_for(kind, a)):
                return 409, {"error": "Unavailable agent", "id": member}
        # The bridge holds its lock through both the availability check and booking.
        venue = None
        if kind == "meet":
            venue = data.get("venue", "auto")
            seats, rooms = projects.seating(list(roster.values()))
            if venue not in (*rooms, "hall", "auto"):
                raise ValueError("venue")
            if venue in rooms and not room_enabled(self.upgrades, venue):
                return 409, {"error": "That conference room is disabled. Use the hall."}
            busy = occupied_venues(roster.values())
            busy.update(v.get('venue') for v in self.activities.values())
            large = len(peers) + 1 > ROOM_CAPACITY
            preferred = rooms[(seats[uid] - 1) // 2] if self.upgrades["extraRooms"] and roster[uid].get("project") else "a"
            wanted = preferred if venue == "auto" else venue
            if not large and wanted != "hall" and wanted in busy and room_enabled(self.upgrades, wanted):
                self.contest(roster[uid], wanted, roster.values())
            if venue == "auto":
                available = [v for v in rooms if room_enabled(self.upgrades, v)]
                order = ("hall",) if large or not available else (preferred, *available, "hall")
                venue = next((v for v in order if v not in busy), None)
            if not venue or venue in busy:
                return 409, {"error": "Meeting space occupied. Try another venue."}
            if large and venue != "hall":
                return 409, {"error": "For more than four agents use the hall."}
        elif any(v["kind"] != "meet" for v in self.activities.values()):
            return 409, {"error": "Space occupied. Try later."}
        # Leave time to walk to the mat before the two sets of presses.
        duration = seconds if kind == "meet" else (30 if kind in ("gym", "sofa") else 12)
        action = dict(host=uid, venue=venue, id=secrets.token_hex(8), kind=kind,
                      end=time.monotonic() + duration)
        for member in [uid, *peers]:
            self.activities[member] = action
        return 200, {"id": action["id"], "action": kind, **({"venue": venue} if venue else {})}


def available_for(kind, agent):
    if kind == "meet":
        return agent["state"] in ("active", "working", "thinking")
    return agent["state"] == "idle"
