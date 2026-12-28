import unittest
import bridge


class BridgeTest(unittest.TestCase):
    def setUp(self):
        bridge.agents.clear()
        bridge.answers.clear()
        self.addCleanup(bridge.agents.clear)
        self.addCleanup(bridge.answers.clear)
        previous = bridge.office
        self.addCleanup(setattr, bridge, "office", previous)
        bridge.office = bridge.Office()
        bridge.office.configure(dict.fromkeys(bridge.office.upgrades, True))
        self.agent = dict(id="a", name="Bean", task="Release", state="thinking", progress=20)

    def update(self, **kwargs):
        return bridge.handle("POST", "/agents", {**self.agent, **kwargs})

    def test_compaction_is_a_temporary_signal(self):
        self.assertTrue(self.update(state="active", compacting=True)[1]["compacting"])
        self.assertNotIn("compacting", self.update(state="working")[1])
        for bad in (dict(state="done"), dict(question="wait"), dict(compacting="yes")):
            with self.assertRaises(ValueError):
                self.update(**{"state":"active", "compacting":True, **bad})

    def test_minis_pin_independently_and_notes_outlive_their_desk(self):
        self.update()
        self.update(id="mini", name="Pi", harness="Pi", parentId="a")
        post = dict(id="mini", action="note", text="  Tests passed!  ", author="other")
        status, result = bridge.handle("POST", "/actions", post)
        self.assertEqual(status, 200)
        note = result["note"]
        self.assertEqual((note["author"], note["agentId"], note["text"]), ("Baby Pi", "mini", "Tests passed!"))
        self.assertNotIn("notes", bridge.handle("GET", "/roster", {})[1])
        self.assertNotIn("Tests passed!", str(bridge.handle("GET", "/environment", {})))
        bridge.handle("POST", "/leave", {"id": "a"})
        self.assertEqual(bridge.handle("GET", "/agents", {})[1], {"agents": [], "notes": [note], "upgrades": bridge.office.upgrades})
        self.assertEqual(bridge.handle("POST", "/actions", post)[0], 404)

    def test_note_validation_and_retention(self):
        self.update()
        def pin(text):
            return bridge.handle("POST", "/actions", dict(id="a", action="note", text=text))
        for bad in (" ", False, None, "x" * 601):
            with self.assertRaises(ValueError):
                pin(bad)
        for i in range(31):
            pin(str(i))
        notes = bridge.handle("GET", "/agents", {})[1]["notes"]
        self.assertEqual([n["text"] for n in notes], [str(i) for i in range(30, 0, -1)])
        self.assertEqual(bridge.agents["a"], self.agent)

    def test_clothes_survive_updates_and_clear_when_the_manager_leaves(self):
        self.update()
        self.update(id="mini", parentId="a")
        bridge.handle("POST", "/actions", dict(id="mini", action="outfit", hat="Crown"))
        self.update(id="mini", parentId="a", progress=75)
        for path in ("/roster", "/agents"):
            self.assertEqual(bridge.handle("GET", path, {})[1]["agents"][1]["look"], {"hat": "Crown"})
        bridge.handle("POST", "/leave", {"id": "a"})
        self.update(id="mini")
        self.assertNotIn("look", bridge.handle("GET", "/agents", {})[1]["agents"][0])

    def test_named_meeting_venues(self):
        self.assertEqual(200, self.update(meeting="work", venue="a")[0])
        self.assertEqual(409, self.update(id="b", meeting="work", venue="b")[0])
        self.assertEqual(409, self.update(id="b", meeting="other", venue="a")[0])
        self.assertEqual(200, self.update(id="b", meeting="work", venue="a")[0])
        rows = bridge.handle("GET", "/roster", {})[1]["agents"]
        self.assertEqual(["a", "a"], [row["venue"] for row in rows])
        with self.assertRaises(ValueError):
            self.update(venue="b")

    def test_reply(self):
        rid = self.update(question="When?")[1]["requestId"]
        reply = dict(id="a", requestId=rid, answer="Today")
        self.assertEqual(rid, self.update(question="When?", progress=21)[1]["requestId"])
        self.assertEqual(200, bridge.handle("POST", "/reply", reply)[0])
        self.assertEqual(409, bridge.handle("POST", "/reply", reply)[0])
        self.assertEqual("Today", bridge.handle("GET", "/answer", reply)[1]["answer"])
        self.assertEqual("active", bridge.agents["a"]["state"])

    def test_replaced(self):
        rid = self.update(question="Where?")[1]["requestId"]
        self.update(question="When?")
        reply = dict(id="a", requestId=rid, answer="Here")
        self.assertEqual(409, bridge.handle("POST", "/reply", reply)[0])

    def test_dynamic_capacity(self):
        for i in range(15):
            self.assertEqual(200, self.update(id=str(i))[0])
        self.assertEqual(15,len(bridge.agents))

    def test_manager_seats_and_mini_names_survive_reordered_polls(self):
        self.update()
        prior = ["lead", "departed", "next"]
        rows = [
            dict(id="next", name="Pi"),
            dict(id="a", name="Collision"),
            dict(id="mini", parentId="lead", name="First", harness="Codex"),
            dict(id="lead", name="Pi"),
            dict(id="mini2", parentId="lead", name="Second", harness="Codex"),
            dict(id="new", name="Orca"),
            dict(id="orphan", parentId="departed", name="Left", harness="Orca"),
        ]
        seated = bridge.seat_local(rows, prior)
        self.assertEqual(prior, ["lead", "next", "new"])
        self.assertEqual([agent["id"] for agent in seated], ["a", "lead", "next", "new", "mini", "mini2"])
        self.assertEqual([agent["name"] for agent in seated],
                         ["Bean", "Pi EAD", "Pi EXT", "Orca", "Baby Codex", "Baby Codex"])
        self.assertEqual((rows[2]["name"], rows[3]["name"]), ("First", "Pi"))

    def test_invalid_replacement_keeps_question_and_inbox(self):
        _, before = self.update(question="Ship?", messages=True)
        with self.assertRaises(ValueError):
            self.update(terminal={"exitCode": False}, messages=False)
        self.assertEqual(bridge.agents["a"]["requestId"], before["requestId"])
        self.assertTrue(bridge.agents["a"]["messages"])

    def test_team(self):
        self.update(harness="Codex",output="Public",summary="Reviewing",meeting="review")
        child=self.update(id="b",parentId="a",question="Ready?")[1]
        self.assertEqual("a",child["parentId"])
        self.assertEqual("Baby Codex",child["name"])
        self.assertEqual("Public",bridge.agents["a"]["output"])
        self.assertEqual(409,self.update(id="c",parentId="missing")[0])
        self.assertEqual(200,bridge.handle("POST","/reply",dict(id="b",requestId=child["requestId"],answer="Yes"))[0])
        bridge.handle("POST","/leave",{"id":"a"})
        self.assertFalse(bridge.agents)

    def test_wait_requires_an_active_tool_and_does_not_restart_on_poll(self):
        import time
        until = int(time.time() * 1000) + 60000
        for value in ("long", 0, True, until + 86400000):
            with self.assertRaises(ValueError):
                self.update(state="working", toolWaitUntil=value)
        with self.assertRaises(ValueError):
            self.update(state="idle", toolWaitUntil=until)
        a, b = [self.update(state="working", toolWaitUntil=until)[1] for _ in range(2)]
        self.assertEqual(a["toolEvent"], b["toolEvent"])
        self.assertNotIn("toolWaitUntil", self.update(state="working")[1])

    def test_validation(self):
        with self.assertRaises(ValueError):
            self.update(progress=103)

    def test_environment_reports_shared_desk_and_amenities(self):
        self.update(output="private", state="idle")
        for uid in "bcde":
            self.update(id=uid)
        self.update(id="mini", parentId="e")
        bridge.handle("POST", "/actions", {"id": "a", "action": "water"})
        status, info = bridge.handle("GET", "/environment", {"id": "mini"})
        self.assertEqual(200, status)
        self.assertEqual(info["cubicles"], dict(total=6, occupied=5, perRow=2))
        self.assertEqual(info["yourDesk"], 5)
        self.assertEqual(info["yourRow"], 3)
        self.assertEqual(info["minis"], 1)
        self.assertTrue(info["kitchen"]["busy"])
        self.assertNotIn("private", str(info))
        bridge.office.finish("a")

    def test_direct_messages_are_opt_in_and_correlated(self):
        self.update()
        send = dict(id="a", prompt="next step?")
        self.assertEqual(404, bridge.handle("POST", "/message", send)[0])
        self.update(messages=True)
        code, receipt = bridge.handle("POST", "/message", send)
        self.assertEqual(202, code)
        self.update(progress=76)
        self.assertEqual(409, bridge.handle("POST", "/message", send)[0])
        pending = bridge.handle("GET", "/messages", {"id":"a"})[1]["message"]
        self.assertEqual(pending["prompt"], send["prompt"])
        self.assertEqual(pending["messageId"], receipt["messageId"])
        self.assertEqual(409, bridge.handle("POST", "/respond", dict(id="a", messageId="stale", answer="no"))[0])
        self.assertEqual(200, bridge.handle("POST", "/respond", dict(id="a", answer="ship", **receipt))[0])
        self.assertIsNone(bridge.handle("GET", "/messages", {"id":"a"})[1]["message"])
        self.assertEqual("ship",bridge.agents["a"]["conversation"][-1]["answer"])
        self.assertNotIn("conversation", bridge.handle("GET","/roster",{})[1]["agents"][0])
        bridge.handle("POST", "/leave", {"id":"a"})
        self.update(messages=True)
        self.assertEqual([], bridge.agents["a"]["conversation"])
