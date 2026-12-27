import json
import sqlite3
import unittest
from unittest.mock import patch
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer
from threading import Thread
import bridge
import discovery
from terminal_preview import latest, preview


class Screens(unittest.TestCase):
    def test_detected_excerpt_is_restricted(self):
        out = "\x1b[32m24 passed\x1b[0m\nAPI_TOKEN=secret\nprivate-file.txt\n0 failed"
        self.assertEqual(preview(["bash","-lc","cd project && npm test --key xyz"], out, 0),
                         {"input":"npm test","output":"24 passed\n0 failed","exitCode":0})
        self.assertEqual(preview("cat .env", "private text\nraw data"), {"input":"cat"})
        self.assertEqual(preview(None, None, 1), {"exitCode":1})

    def test_pair_results_and_clear_after_new_user_request(self):
        rows = [
            {"message":{"role":"assistant","content":[
                {"type":"toolCall","id":"a","name":"bash","arguments":{"command":"git status"}},
                {"type":"toolCall","id":"b","name":"read","arguments":{"command":"other"}}]}},
            {"message":{"role":"toolResult","toolCallId":"a","content":[{"type":"text","text":"On branch main"}]}},
            {"message":{"role":"toolResult","toolCallId":"b","content":"0 failed"}},
            {"message":{"role":"assistant","content":[{"type":"thinking","text":"private"}]}}]
        self.assertEqual(latest(list(map(json.dumps,rows)), "Pi"),
                         {"input":"git status","output":"On branch main"})
        rows.append({"message":{"role":"user","content":"private"}})
        self.assertFalse(latest(list(map(json.dumps,rows)), "Pi"))

    def test_codex_command_and_claude_tool_result(self):
        event = dict(type="event_msg",payload=dict(type="exec_command_end",command=["npm","test"],
                                                   aggregated_output="tests passed",exit_code=0))
        self.assertEqual(latest([json.dumps(event)],"Codex"),
                         {"input":"npm test","output":"tests passed","exitCode":0})
        events = [{"message":{"role":"assistant","content":[{"id":"a","name":"Bash","type":"tool_use",
                                                              "input":{"command":"pytest"}}]}},
                  {"message":{"role":"user","content":[{"type":"tool_result","tool_use_id":"a",
                                                        "content":"2 passed in 0.10s"}]}}]
        self.assertEqual(latest(list(map(json.dumps,events)),"Claude Code"),
                         {"input":"pytest","output":"2 passed in 0.10s"})

    def test_orca_scope_and_hidden_events(self):
        with sqlite3.connect(":memory:") as db:
            db.execute("CREATE TABLE journal_items(session_id,epoch,turn_item_id,hidden,root,producer_agent_id,kind,ordinal,payload_json)")
            for n,command in enumerate(["npm test","git diff","cat","ls"]):
                raw=json.dumps({"body":{"name":"shell","input":{"command":command},
                                        "output":{"head":"PASS"},"exitCode":0}})
                db.execute("INSERT INTO journal_items VALUES ('s',1,?,?,?,'mini','tool-call',?,?)",
                           ("old" if n==3 else "t",int(n==2),int(n!=1),n,raw))
            scope=("s",1,"t")
            self.assertEqual(discovery.orca_screen(db,scope),{"input":"npm test","output":"PASS","exitCode":0})
            self.assertEqual(discovery.orca_screen(db,scope,"mini")["input"],"git diff")

    def test_opencode_shell_variants(self):
        with sqlite3.connect(":memory:") as db:
            db.execute("CREATE TABLE session_part(message_id,type,ordinal,data)")
            db.execute("CREATE TABLE part(message_id,time_updated,data)")
            current={"name":"shell","state":{"input":{"command":"npm run build"},
                     "content":[{"type":"text","text":"Build succeeded"}],"metadata":{"exit":0}}}
            old={"type":"tool","tool":"bash","state":{"input":{"command":"pytest"},"output":"1 failed"}}
            db.execute("INSERT INTO session_part VALUES ('m','tool',0,?)",(json.dumps(current),))
            db.execute("INSERT INTO part VALUES ('m',0,?)",(json.dumps(old),))
            self.assertEqual(discovery.opencode_screen(db,"m"),{"input":"npm run build","output":"Build succeeded","exitCode":0})
            self.assertEqual(discovery.opencode_screen(db,"m",True),{"input":"pytest","output":"1 failed"})

    @patch.dict(bridge.agents,clear=True)
    def test_explicit_update_and_clear(self):
        agent=dict(id="test",name="Test",task="task",progress=1,state="working")
        _,row=bridge.handle("POST","/agents",dict(agent,terminal={"input":"build docs","output":"one\nsecond\nthird\nlast"}))
        self.assertEqual(row["terminal"],{"input":"build docs","output":"second\nthird\nlast"})
        self.assertNotIn("terminal",bridge.handle("GET","/roster",{})[1]["agents"][0])
        with self.assertRaises(ValueError):
            bridge.handle("POST","/agents",dict(agent,terminal={"output":{"untrusted":1}}))
        self.assertNotIn("terminal",bridge.handle("POST","/agents",agent)[1])

    @patch.dict(bridge.agents,clear=True)
    @patch("bridge.discover")
    def test_detected_terminal_is_loopback_ui_only(self, discover):
        discover.side_effect=lambda:[dict(id="a",harness="Pi",name="Pi",state="working",terminal={"input":"make"})]
        with ThreadingHTTPServer(("127.0.0.1",0),bridge.Handler) as server:
            server.studio=None
            server.scan=True
            server.token=b"test"
            server.order=[]
            Thread(target=server.serve_forever,daemon=True).start()
            try:
                for headers,local in [({"Sec-Fetch-Site":"same-origin","X-Pipshift":"local"},True),
                                      ({"Authorization":"Bearer test"},False)]:
                    conn=HTTPConnection(*server.server_address,timeout=3)
                    conn.request("GET","/agents",headers={"Host":"127.0.0.1:8765",**headers})
                    item=json.loads(conn.getresponse().read())["agents"][0]
                    conn.close()
                    self.assertEqual("terminal" in item,local)
            finally:
                server.shutdown()
