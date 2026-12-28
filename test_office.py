import unittest
from unittest.mock import patch

from office import Office


class OfficeTest(unittest.TestCase):
    def setUp(self):
        self.office = Office()
        self.office.configure(dict.fromkeys(self.office.upgrades, True))
        self.team = [dict(id=uid, state="working", progress=45) for uid in "abcd"]

    def act(self, action, uid="a", **kwargs):
        return self.office.act(dict(id=uid, action=action, **kwargs), self.team)[0]

    def view(self):
        return self.office.view(self.team)

    def test_upgrades_survive_restart_and_removal_cancels_only_affected_trips(self):
        from pathlib import Path
        from tempfile import TemporaryDirectory
        from office import environment
        with TemporaryDirectory() as folder:
            path = Path(folder) / "office.json"
            self.office = Office(path)
            scene = environment(self.team)
            self.assertEqual(list(scene["conferenceRooms"]), ["a"])
            self.assertEqual(scene["kitchen"]["location"], "through the back hallway")
            self.assertEqual(scene["bulletinBoard"]["location"], "reception corridor")
            self.assertEqual(scene["gym"]["location"], "back right, along the first aisle")
            self.assertTrue(all(key in scene for key in ("lobby", "kitchen", "gym", "entrance")))
            self.office.configure(dict.fromkeys(self.office.upgrades, False))
            self.assertNotIn("lobby", environment(self.team, upgrades=self.office.upgrades))
            for activity in ("gym", "water", "snack"):
                self.assertEqual(409, self.act(activity))
            self.assertEqual(200, self.act("meet", invite=["b"]))
            self.assertEqual("hall", self.view()[0]["venue"])
            self.assertEqual(200, self.act("upgrades", upgrades={"gym": True}))
            self.team[2]["state"]="idle"
            self.assertEqual(200, self.act("gym", "c"))
            self.assertTrue(Office(path).upgrades["gym"])
            self.assertEqual(200, self.act("upgrades", upgrades={"gym": False}))
            self.assertNotIn("outing", self.view()[2])
            self.assertEqual("hall", self.view()[0]["venue"])
            for invalid in ({"foo": True}, {"gym": "yes"}, []):
                with self.assertRaises(ValueError):
                    self.act("upgrades", upgrades=invalid)

    def test_shared_room_dispute_preserves_reservation_and_expires(self):
        self.office = Office()
        for i, row in enumerate(self.team):
            row["project"] = "Web" if i < 2 else "API"
        with patch("office.time.monotonic", return_value=100):
            self.assertEqual(200, self.act("meet", invite=["b"], venue="a", seconds=60))
            self.assertEqual(409, self.act("meet", "c", invite=["d"], venue="a"))
            self.assertEqual("a", self.view()[2]["dispute"]["host"])
            self.assertNotIn("meeting", self.view()[2])
            self.assertEqual(200, self.act("meet", "c", invite=["d"]))
            self.assertEqual(["a","a","hall","hall"], [a["venue"] for a in self.view()])
        with patch("office.time.monotonic", return_value=123):
            self.assertNotIn("dispute", self.view()[2])
            self.assertEqual("a", self.view()[0]["venue"])

    def test_same_project_does_not_argue(self):
        self.assertEqual(200, self.act("meet", invite=["b"], venue="a"))
        self.assertEqual(409, self.act("meet", "c", invite=["d"], venue="a"))
        self.assertNotIn("dispute", self.view()[2])

    def test_desk_follows_agent(self):
        self.assertEqual(200, self.act("desk", color="sky", item="lamp"))
        self.assertEqual(200, self.act("desk", mug="lemon"))
        self.team.reverse()
        self.assertEqual(self.view()[-1]["desk"], dict(color="sky", item="lamp", mug="lemon"))
        self.assertNotIn("desk", self.view()[0])
        with self.assertRaises(ValueError):
            self.act("desk", item="invalid")
        self.office.leave("a")
        self.assertNotIn("desk", self.view()[-1])

    def test_outfit_and_desk_changes_are_independent_and_atomic(self):
        self.assertEqual(self.act("outfit", outfit="hoodie", color="sky", hat="Kitty ears"), 200)
        self.assertEqual(self.act("outfit", accessory="Bow tie"), 200)
        self.assertEqual(self.act("desk", item="cat", color="mint"), 200)
        with self.assertRaises(ValueError):
            self.act("outfit", hat="Crown", color="invalid")
        with self.assertRaises(ValueError):
            self.act("outfit")
        self.team.reverse()
        agent = self.view()[-1]
        self.assertEqual(agent["look"], dict(outfit="Hoodie", color="Sky", hat="Kitty ears", accessory="Bow tie"))
        self.assertEqual(agent["desk"], dict(item="cat", color="mint"))
        self.assertEqual(agent["state"], "working")
        self.assertEqual(agent["progress"], 45)
        self.assertNotIn("look", self.view()[0])
        self.office.leave("a")
        self.assertEqual(self.view(), self.team)

    def test_mini_has_outfit_and_shares_manager_desk(self):
        self.team[1]["parentId"] = "a"
        self.assertEqual(self.act("outfit", "b", hat="Beanie"), 200)
        self.assertEqual(self.act("desk", "b", item="planet"), 409)
        self.assertEqual(self.view()[1]["look"], {"hat": "Beanie"})
        self.assertNotIn("look", self.view()[0])

    def test_only_idle_agents_take_breaks_and_new_work_cancels_them(self):
        for kind in ("snack", "water", "sofa", "gym"):
            for state in ("active", "working", "thinking", "help", "done"):
                self.team[0]["state"] = state
                self.assertEqual(self.act(kind), 409)
                self.team[0]["state"] = "idle"
                self.assertEqual(self.act(kind), 200)
                self.team[0]["state"] = state
                self.assertNotIn("outing", self.view()[0])

    def test_break_is_temporary(self):
        for a in self.team: a["state"] = "idle"
        with patch("office.time.monotonic", return_value=100):
            self.assertEqual(200, self.act("snack"))
            self.assertEqual(409, self.act("water", "b"))
            self.assertEqual("snack", self.view()[0]["outing"]["kind"])
            self.assertEqual(45, self.view()[0]["progress"])
        with patch("office.time.monotonic", return_value=113):
            self.assertNotIn("outing",self.view()[0])
            self.assertEqual(200,self.act("water","b"))
            self.assertEqual(200,self.act("return","b"))
            self.assertNotIn("outing",self.view()[1])

    def test_gym_reserves_time_for_travel_and_both_sets(self):
        for a in self.team: a["state"] = "idle"
        with patch("office.time.monotonic", return_value=100):
            self.assertEqual(200, self.act("gym"))
        with patch("office.time.monotonic", return_value=129):
            self.assertEqual("gym", self.view()[0]["outing"]["kind"])
        with patch("office.time.monotonic", return_value=130):
            self.assertNotIn("outing", self.view()[0])

    def test_shared_gym(self):
        for a in self.team: a["state"] = "idle"
        from office import environment
        self.assertEqual(200, self.act("gym"))
        scene = environment(self.view(), upgrades=self.office.upgrades)
        self.assertTrue(scene["gym"]["busy"])
        self.assertFalse(scene["kitchen"]["busy"])
        self.assertEqual(409, self.act("gym", "b"))
        self.assertEqual(200, self.act("return"))
        self.assertFalse(environment(self.view(), upgrades=self.office.upgrades)["gym"]["busy"])

    def test_invite_busy_or_missing(self):
        self.team[1]["state"]="idle"
        self.assertEqual(409,self.act("meet", invite=["b","c"]))
        self.assertEqual(404,self.act("meet", invite=["c","x"]))
        self.assertEqual(self.team,self.view())

    def test_help_and_host_departure(self):
        self.assertEqual(200,self.act("meet",invite=["b","c"]))
        a,b,c,d=self.view()
        self.assertEqual(a["meeting"],c["meeting"])
        self.assertEqual(b["host"],"a")
        self.assertNotIn("meeting",d)
        self.team[1]["question"]="What now?"
        self.assertNotIn("meeting",self.view()[1])
        self.office.leave("a")
        self.assertNotIn("meeting",self.view()[2])

    def test_meeting_ends(self):
        with patch("office.time.monotonic",return_value=100):
            self.assertEqual(200,self.act("meet",invite=["b","c"],seconds=15))
        with patch("office.time.monotonic",return_value=116):
            self.assertEqual(self.view(),self.team)

    def test_concurrent_venues_and_environment(self):
        from office import environment
        self.team.extend(dict(id=k, state="active") for k in "efgh")
        self.assertEqual(200, self.act("meet", invite=["b"]))
        self.assertEqual("a", self.view()[0]["venue"])
        self.assertEqual(409, self.act("meet", "c", invite=["d"], venue="a"))
        self.assertEqual(200, self.act("meet", "c", invite=["d"]))
        self.assertEqual("b", self.view()[2]["venue"])
        self.assertEqual(200, self.act("meet", "e", invite=["f"], venue="hall"))
        self.assertEqual(200, self.act("meet", "g", invite=["h"]))
        self.assertEqual("c", self.view()[6]["venue"])
        snapshot = environment(self.view(), upgrades=self.office.upgrades)
        self.assertTrue(snapshot["meetingArea"]["busy"])
        self.assertEqual(snapshot["conferenceRooms"]["a"], {"capacity": 4, "busy": True})
        self.assertEqual(409, self.act("return", meeting="stale"))
        self.office.leave("a")
        rooms = environment(self.view(), upgrades=self.office.upgrades)["conferenceRooms"]
        self.assertFalse(rooms["a"]["busy"])
        self.assertTrue(rooms["b"]["busy"])

    def test_filtered_roster_does_not_evict_local_participants(self):
        self.assertEqual(200, self.act("meet", invite=["b"], venue="a"))
        visible = self.office.view(self.team[1:], hidden={"a"})
        self.assertEqual("a", visible[0]["venue"])
        self.assertEqual(3, len(visible))
        self.assertIn("meeting", self.view()[0])
        self.assertNotIn("meeting", self.office.view(self.team[1:])[0])

    def test_oversized_meetings_use_hall(self):
        self.team.append(dict(id="e", state="working"))
        with self.assertRaises(ValueError):
            self.act("meet", invite=["b"], venue="roof")
        self.assertEqual(409, self.act("meet", invite=list("bcde"), venue="b"))
        self.assertEqual(200, self.act("meet", invite=list("bcde")))
        self.assertTrue(all(a["venue"] == "hall" for a in self.view()))
