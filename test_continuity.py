import json
from pathlib import Path
import sqlite3
import tempfile
import time
import unittest

import bridge
from continuity import Continuity
import discovery
from office import Office


def desk(uid, state="working", **kwargs):
    return dict(id=uid, harness="Pi", name="Pi", task="Review", state=state,
                detected=True, progress=46, **kwargs)


class Handoffs(unittest.TestCase):
    def setUp(self):
        self.clock = Continuity()
        self.first = desk("lead", output="Testing", terminal={"input":"npm test"})
        self.child = desk("mini", parentId="lead")
        self.marker = desk("lead", "active", _compacting=True)

    def test_marker_gap_and_replacement_are_invisible_to_the_office(self):
        order = []
        office = Office()
        def poll(t, *rows):
            return office.view(bridge.seat_local(self.clock.reconcile(rows, t), order))
        poll(0, self.first, self.child)
        office.desks["lead"] = {"item":"cat"}
        office.looks["lead"] = {"hat":"Crown"}
        before = poll(1, self.first, self.child)
        self.assertEqual(before, poll(2, self.marker))
        self.assertEqual(before, poll(4, desk("pid", "idle", presenceOnly=True)))
        self.assertEqual(before, poll(5, desk("second", "active", _compacting=True, _continues="lead")))
        self.assertEqual(before, poll(6, desk("lead","done"), desk("second", _continues="lead",
                         output="Testing", terminal={"input":"npm test"}), desk("mini",parentId="second")))
        self.assertEqual(order, ["lead"])
        final = poll(7, desk("second", "done", output="Passed"), desk("lead","done"))
        self.assertEqual([(a["id"],a["state"],a["output"]) for a in final], [("lead","done","Passed")])
        self.assertFalse(poll(8, desk("lead","done")))

    def test_messages_follow_handoffs_without_addressing_the_sender(self):
        self.clock.reconcile([self.first, self.child])
        rows = self.clock.reconcile([
            desk("next", _continues="lead", talkingTo="lead"),
            desk("mini", parentId="next", talkingTo="next"),
        ])
        self.assertNotIn("talkingTo", rows[0])
        self.assertEqual(rows[1]["parentId"], "lead")
        self.assertEqual(rows[1]["talkingTo"], "lead")

    def test_expiry_and_ordinary_closes(self):
        self.clock.reconcile([self.first,desk("unrelated")],0)
        self.assertEqual(self.clock.reconcile([self.marker],1),[self.first])
        self.assertEqual(self.clock.reconcile([],2),[self.first])
        self.assertFalse(self.clock.reconcile([],1+Continuity.GRACE))
        self.clock.reconcile([self.first],60)
        self.assertFalse(self.clock.reconcile([],61))

    def test_mini_only_handoff_and_return_of_manager(self):
        self.clock.reconcile([self.child,self.first],0)
        items=self.clock.reconcile([self.first,desk("mini","active",parentId="lead",_compacting=True)],1)
        self.assertIn(self.child,items)
        self.assertEqual(len(self.clock.reconcile([],2)),2)
        items=self.clock.reconcile([self.first,desk("new",_continues="mini")],3)
        self.assertEqual(items,[self.child,self.first])

    def test_chained_replacements_and_cycles(self):
        a,b,c=desk("a"),desk("b",_continues="a"),desk("c",_continues="b")
        self.assertEqual(self.clock.reconcile([c,b,a]),[a])
        self.assertEqual(self.clock.reconcile([c]),[a])
        self.assertEqual(self.clock.reconcile([desk("c"),desk("a","done"),desk("b","done")]),[a])
        rows=Continuity().reconcile([desk("a",_continues="b"),desk("b",_continues="a")])
        self.assertEqual({a["id"] for a in rows},{"a","b"})

    def test_compaction_of_successor_survives_rotation_and_preserves_mini_order(self):
        second = dict(self.first,id="next",_continues="lead")
        other = desk("other-mini", parentId="lead")
        order = [self.first, self.child, other]
        self.clock.reconcile(order, 0)
        self.clock.reconcile([second, other, self.child], 1)
        marker = desk("next", "active", _compacting=True)
        self.assertEqual(self.clock.reconcile([other, marker, self.child], 2), order)
        self.assertEqual(self.clock.reconcile([], 3), order)
        resumed = desk("last", _continues="next")
        self.assertEqual(self.clock.reconcile([resumed], 4), [desk("lead")])

    def test_other_agents_keep_their_id_and_visibility(self):
        first=self.clock.reconcile([self.first,self.child,desk("another")])
        self.assertEqual(len(first),3)
        self.clock.reconcile([self.marker])[0].pop("terminal")
        self.assertEqual(self.clock.reconcile([self.marker])[0], self.first)


class ReaderBoundaries(unittest.TestCase):
    def setUp(self):
        folder=tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.folder=Path(folder.name)
        self.file=self.folder/"a.jsonl"
        self.now=int(time.time()*1000)

    def write(self,*events):
        self.file.write_text("".join(json.dumps(x)+"\n" for x in events))

    def test_jsonl_summaries_neither_wave_nor_disclose_text(self):
        old={"message":{"role":"assistant","content":[{"type":"text","text":"previous"}],"stopReason":"stop"}}
        for source, marker in [
            ("Codex", {"type":"compacted","payload":{"message":"private"}}),
            ("Codex", {"type":"event_msg","payload":{"type":"context_compacted"}}),
            ("Claude Code", {"type":"system","subtype":"compact_boundary"}),
            ("Claude Code", {"type":"user","isCompactSummary":True,
                             "message":{"role":"user","content":"private"}}),
            ("OpenClaw", {"type":"compaction","summary":"private"}),
            ("GitHub Copilot", {"type":"session.compaction_complete","data":{"summary":"private"}})
        ]:
            with self.subTest(source=source,marker=marker):
                self.write({"payload":{"id":"s"}},old,marker)
                row=discovery.transcript(source,self.file,self.now)[1]
                self.assertTrue(row["_compacting"])
                self.assertEqual(row["state"],"active")
                self.assertEqual(row["output"],"")
                self.assertNotIn("private",str(row))

    def test_pi_header_only_replacement_and_new_output(self):
        header={"type":"session","id":"new","continuedFromSessionId":"old"}
        self.write(header)
        def read():
            return next(discovery.pi(self.folder,self.now))[1]
        tracker=Continuity()
        before=discovery.snapshot("Pi","old",0,"thinking","Reviewing")[1]
        tracker.reconcile([before])
        self.assertEqual(tracker.reconcile([read()]),[before])
        msg={"type":"message","message":{"role":"assistant","stopReason":"stop",
             "content":[{"type":"text","text":"compaction is a word"}]}}
        marker={"type":"compaction","summary":"private"}
        self.write(header,msg,marker)
        self.assertEqual(tracker.reconcile([read()]),[before])
        self.write(header,marker,msg)
        row=tracker.reconcile([read()])[0]
        self.assertEqual((row["id"],row["state"],row["output"]),(before["id"],"done","compaction is a word"))

    def test_orca_status_and_resumed_command(self):
        with sqlite3.connect(self.file) as db:
            db.executescript("""
            CREATE TABLE journal_chat_state(session_id,epoch,last_activity_at);
            INSERT INTO journal_chat_state VALUES('s',1,999);
            CREATE TABLE journal_items(session_id,epoch,item_id,lifecycle_state,turn_marker,
                turn_item_id,hidden,root,ordinal,kind,assistant_prose,message_role,payload_json,
                producer_agent_id);
            INSERT INTO journal_items VALUES('s',1,'t','running',1,NULL,0,1,0,'turn',0,NULL,NULL,NULL);
            INSERT INTO journal_items VALUES('s',1,'c',NULL,0,'t',0,1,1,'status',0,NULL,
                '{"body":{"presentation":"compaction","text":"private"}}',NULL);
            """)
            def read():
                db.commit()
                return next(discovery.orca(self.file,1000))[1]
            marker=read()
            self.assertTrue(marker["_compacting"])
            self.assertNotIn("private",str(marker))
            db.execute("INSERT INTO journal_items VALUES('s',1,'mini',NULL,0,'t',0,0,2,'status',0,NULL,NULL,'worker')")
            db.execute("UPDATE journal_items SET lifecycle_state='completed' WHERE item_id='t'")
            db.commit()
            team = [a for _,a in discovery.orca(self.file,1000)]
            self.assertEqual(len(team),2)
            self.assertTrue(all(a.get("_compacting") for a in team))
            db.execute("UPDATE journal_items SET lifecycle_state='running' WHERE item_id='t'")
            db.execute("INSERT INTO journal_items VALUES('s',1,'w','running',0,'t',0,1,3,'tool-call',0,NULL,NULL,NULL)")
            after=read()
            self.assertEqual((after["id"],after["state"]),(marker["id"],"working"))

    def test_opencode_idle_after_compaction_is_not_success(self):
        with sqlite3.connect(self.file) as db:
            db.executescript("""
            CREATE TABLE session_message(session_id,id,type,time_updated,seq);
            CREATE TABLE session_part(session_id,message_id,type,ordinal,data);
            INSERT INTO session_message VALUES('s','a','assistant',990,1);
            INSERT INTO session_message VALUES('s','c','compaction',995,2);
            INSERT INTO session_message VALUES('s','i','idle',999,3);
            INSERT INTO session_part VALUES('s','a','text',1,'{"text":"old output"}');
            CREATE TABLE message(session_id,id,time_updated,data);
            CREATE TABLE part(message_id,time_updated,data);
            INSERT INTO message VALUES('legacy','m',999,'{"role":"assistant","summary":true,"time":{"completed":999}}');
            INSERT INTO part VALUES('m',999,'{"type":"text","text":"private"}');
            """)
        rows=[a for _,a in discovery.opencode(self.file,1000)]
        self.assertEqual(len(rows),2)
        for row in rows:
            self.assertTrue(row["_compacting"])
            self.assertEqual((row["state"],row["output"]),("active",""))
