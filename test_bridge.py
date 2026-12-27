import unittest
import bridge


class BridgeTest(unittest.TestCase):
    def setUp(self):
        bridge.agents.clear()
        bridge.answers.clear()
        self.agent = dict(id="a", name="Bean", task="Release", state="thinking", progress=20)

    def update(self, **kwargs):
        return bridge.handle("POST", "/agents", {**self.agent, **kwargs})

    def test_reply(self):
        rid = self.update(question="When?")[1]["requestId"]
        reply = dict(id="a", requestId=rid, answer="Today")
        self.assertEqual(rid, self.update(question="When?", progress=21)[1]["requestId"])
        self.assertEqual(200, bridge.handle("POST", "/reply", reply)[0])
        self.assertEqual(409, bridge.handle("POST", "/reply", reply)[0])
        self.assertEqual("Today", bridge.handle("GET", "/answer", reply)[1]["answer"])
        self.assertEqual("working", bridge.agents["a"]["state"])

    def test_replaced(self):
        rid = self.update(question="Where?")[1]["requestId"]
        self.update(question="When?")
        reply = dict(id="a", requestId=rid, answer="Here")
        self.assertEqual(409, bridge.handle("POST", "/reply", reply)[0])

    def test_dynamic_capacity(self):
        for i in range(15):
            self.assertEqual(200, self.update(id=str(i))[0])
        self.assertEqual(15,len(bridge.agents))

    def test_team(self):
        self.update(harness="Codex",output="Public",summary="Reviewing",meeting="review")
        child=self.update(id="b",parentId="a",question="Ready?")[1]
        self.assertEqual("a",child["parentId"])
        self.assertEqual("Public",bridge.agents["a"]["output"])
        self.assertEqual(409,self.update(id="c",parentId="missing")[0])
        self.assertEqual(200,bridge.handle("POST","/reply",dict(id="b",requestId=child["requestId"],answer="Yes"))[0])
        bridge.handle("POST","/leave",{"id":"a"})
        self.assertFalse(bridge.agents)

    def test_validation(self):
        with self.assertRaises(ValueError):
            self.update(progress=103)
