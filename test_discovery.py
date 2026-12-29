import json
import os
from pathlib import Path
import sqlite3
import tempfile
import time
import unittest
from unittest.mock import patch

import discovery


class Readers(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.file = self.root / "agent.jsonl"
        self.now = int(time.time()*1000)
        self.blocks = [{"type":"thinking","text":"excluded"},{"type":"text","text":"shown"}]

    def write(self, *rows):
        self.file.write_text("".join(json.dumps(row)+"\n" for row in rows))

    def test_pi(self):
        self.write({"type":"session","id":"worker","parentSessionId":"leader"},
                   {"type":"message","message":{"role":"assistant","content":self.blocks}})
        item = next(discovery.pi(self.root,self.now))[1]
        self.assertEqual("shown",item["output"])
        self.assertIn("parentId",item)
        self.assertFalse(list(discovery.pi(self.root,self.now+310000)))

    def test_pi_reads_other_sessions_while_a_log_is_rotating(self):
        bad = self.root / "bad.jsonl"
        bad.write_text('{"type":"session"}\n{"type":"message","message":null}\n')
        nested = self.root / "nested.jsonl"
        nested.write_text("[" * 2000 + "]" * 2000)
        self.write({"type": "session", "id": "good", "parentSessionId": "manager"},
                   {"type": "message", "message": {"role": "assistant", "content": self.blocks}})
        with self.file.open("a") as stream:
            stream.write('{"type":"mess')
        rows = list(discovery.transcripts("Pi", [bad, nested, self.file], self.now))
        self.assertEqual(len(rows), 1)
        _, agent = rows[0]
        self.assertEqual(agent["id"], discovery.local_id("Pi", "good"))
        self.assertEqual(agent["parentId"], discovery.local_id("Pi", "manager"))
        self.assertEqual(agent["output"], "shown")

    def test_new_tool_after_compaction_cannot_reuse_old_speech_or_screen(self):
        self.write({"type": "session_meta", "payload": {"id": "test"}},
                   {"type": "event_msg", "payload": {"type": "agent_message", "message": "old"}},
                   {"type": "event_msg", "payload": {"type": "exec_command_end", "command": "npm test"}},
                   {"type": "compacted", "payload": {"message": "summary"}},
                   {"type": "event_msg", "payload": {"type": "skill_started"}})
        _, agent = discovery.transcript("Codex", self.file, self.now)
        self.assertEqual(agent["state"], "working")
        self.assertEqual(agent["output"], "")
        self.assertNotIn("terminal", agent)

    def test_claude(self):
        self.write({"message":{"role":"assistant","content":self.blocks}})
        item = discovery.transcript("Claude Code", self.file,self.now)[1]
        self.assertEqual("shown",item["output"])

    def test_skip_only_orca_managed_processes(self):
        for pid, exe, parent in [(10, "orca-provider-exec", 1), (11, "codex", 10),
                                 (12, "orca-terminal-host", 1), (13, "codex", 12)]:
            folder = self.root / str(pid)
            folder.mkdir()
            (folder / "exe").symlink_to("/bin/" + exe)
            (folder / "status").write_text(f"Name:\t{exe}\nPPid:\t{parent}\n")
        rows = list(discovery.processes(self.root, self.now))
        self.assertTrue(discovery.orca_provider_child(self.root / "11"))
        self.assertFalse(discovery.orca_provider_child(self.root / "13"))
        expected = discovery.snapshot("Codex", "process-presence", self.now, "idle", "")[1]
        self.assertEqual([item["id"] for _,item in rows], [expected["id"]])

    def test_group_cli_and_helpers_without_combining_real_sessions(self):
        for pid in ("20", "21"):
            folder = self.root / pid
            folder.mkdir()
            (folder / "exe").symlink_to("/bin/opencode")
        rows = list(discovery.processes(self.root, self.now))
        self.assertEqual(1, len(rows))
        self.assertTrue(rows[0][1]["presenceOnly"])
        (self.root / "20" / "exe").unlink()
        self.assertEqual(rows, list(discovery.processes(self.root, self.now)))

    def proc(self, pid, exe, parent, comm=None):
        folder = self.root / str(pid)
        folder.mkdir()
        (folder / "exe").symlink_to(exe)
        (folder / "status").write_text(f"PPid:\t{parent}\n")
        if comm:
            (folder / "comm").write_text(comm + "\n")
        return folder

    @unittest.skipUnless(hasattr(os, "getuid"), "Linux process fixture")
    def test_orca_wrappers_and_detached_providers_do_not_make_idle_desks(self):
        runtime = self.root / "orca/agent-runtimes/codex/5.0/bin/codex"
        self.proc(40, "/bin/orca-provider-exec", 1)
        self.proc(41, "/bin/node", 40)
        self.proc(42, "/bin/codex", 41)
        self.proc(43, "/bin/codex", 42)
        self.proc(44, runtime, 0)
        self.proc(45, runtime, 1)
        with patch.object(discovery, "config_root", return_value=self.root):
            self.assertEqual(list(discovery.processes(self.root, self.now)), [])
            self.proc(46, "/bin/bash", 40)
            self.proc(47, runtime, 46)
            standalone = self.proc(48, "/bin/codex", 1)
            unrelated = self.proc(49, self.root / "orca/agent-runtimes-old/codex", 0)
            for folder in (standalone, unrelated, self.root / "47"):
                self.assertFalse(discovery.orca_provider_child(folder))
            rows = list(discovery.processes(self.root, self.now))
            self.assertEqual([a["harness"] for _, a in rows], ["Codex"])

    @unittest.skipUnless(hasattr(os, "getuid"), "Linux process fixture")
    def test_interpreter_names_require_an_exact_script_match_and_same_owner(self):
        self.proc(10, "/usr/bin/node", 1, "pi")
        self.proc(11, "/usr/bin/python3.12", 1, "aider")
        self.proc(12, "/usr/bin/node", 1, "codex-test")
        self.proc(13, "/usr/bin/python3", 1, "python")
        self.proc(14, "/usr/bin/unrelated", 1, "opencode")
        self.proc(15, "/usr/bin/node", 1)
        self.proc(16, "/usr/bin/claude (deleted)", 1)
        rows = list(discovery.processes(self.root, self.now))
        self.assertCountEqual([a["harness"] for _, a in rows], ["Pi", "Aider", "Claude Code"])
        self.assertTrue(all(a["presenceOnly"] and a["state"] == "idle" for _, a in rows))
        with patch.object(os, "getuid", return_value=os.getuid() + 1):
            self.assertEqual(list(discovery.processes(self.root, self.now)), [])

    def test_duplicate_stores_cannot_resurrect_old_activity(self):
        working = discovery.snapshot("Codex", "a", self.now - 60_000, "working", "")
        fresh = discovery.snapshot("Codex", "a", self.now, "done", "Ready")
        other = discovery.snapshot("Codex", "b", self.now - 95_000, "thinking", "")
        with patch.object(Path, "home", return_value=self.root), \
                patch.object(discovery, "config_root", return_value=self.root), \
                patch.object(discovery, "processes", return_value=[]), \
                patch.object(discovery, "pi", return_value=[]), \
                patch.object(discovery, "opencode", return_value=[]):
            for rows in ([working, fresh, other], [fresh, working, other]):
                with patch.object(discovery, "files", return_value=rows):
                    found = discovery.discover()
                    self.assertEqual([(a["state"], a["output"]) for a in found],
                                     [("idle", ""), ("done", "Ready")])

    def test_copying_old_transcripts_does_not_restart_work(self):
        self.write({"type": "session", "id": "pi"},
                   {"type": "message", "timestamp": "2020-01-01T15:00:00.000Z",
                    "message": {"role": "assistant", "content": [{"type": "toolCall"}]}})
        with self.file.open("a") as stream:
            stream.write('{"type":"message"')
        self.assertFalse(list(discovery.pi(self.root, self.now)))
        for event in ({}, {"timestamp": "bad"}, {"timestamp": 123}, {"timestamp": "2099-01-01T00:00:00Z"}):
            self.assertEqual(discovery.transcript_stamp(
                ['{"timestamp":"2020-01-01T00:00:00Z"}', json.dumps(event)], self.now), self.now)
        self.assertEqual(discovery.transcript_stamp(
            [json.dumps({"timestamp": self.now - 8_000})], self.now), self.now - 8_000)

    def test_orca_opencode_aliases_relink_parent_and_both_sides_of_a_message(self):
        handles = [{"handle": {"transport": "acp", "agent": agent, "nativeId": tid}}
                   for agent, tid in [("opencode2", "native"), ("other", "independent")]]
        with sqlite3.connect(self.file) as db:
            db.execute("CREATE TABLE agent_session_records(session_id,record_json)")
            db.execute("INSERT INTO agent_session_records VALUES ('s',?)",
                       (json.dumps(dict(provider="opencode2", providerHandleChain=handles)),))
            host = discovery.snapshot("Orca", "s", self.now, "working", "")
            host[1].update(discovery.orca_provider(db, "s"))
        native, mini, other = [discovery.snapshot("OpenCode", tid, self.now, "active", "")
                               for tid in ("native", "child", "independent")]
        native[1]["talkingTo"] = mini[1]["id"]
        mini[1].update(parentId=native[1]["id"], talkingTo=native[1]["id"])
        results = {row[1]["id"]: row for row in [host, native, mini, other]}
        discovery.merge_hosted(results)
        self.assertEqual(list(results.values()), [host, mini, other])
        self.assertEqual((host[1]["harness"], host[1]["hostHarness"]), ("OpenCode", "Orca"))
        self.assertEqual(host[1]["talkingTo"], mini[1]["id"])
        self.assertEqual(mini[1]["parentId"], host[1]["id"])
        self.assertEqual(mini[1]["talkingTo"], host[1]["id"])
        self.assertNotIn("_providerAliases", host[1])

    def test_only_explicit_delays_have_break_deadlines(self):
        self.assertEqual(discovery.known_wait("sleep 40", 1000), 41000)
        self.assertEqual(discovery.known_wait(["bash", "-lc", "sleep 1m"], 1000), 61000)
        for command in ("timeout 50 npm test", "echo 'sleep 30'", "sleep 5 && do_stuff", "npm test", ""):
            self.assertIsNone(discovery.known_wait(command, 1000))

    def test_codex(self):
        self.write({"payload":{"originator":"codex-tui","id":"test","parent_thread_id":"parent"}},
                   {"type":"event_msg","payload":{"type":"agent_message","message":"visible"}},
                   {"type":"event_msg","payload":{"type":"agent_reasoning","text":"excluded"}})
        item=discovery.transcript("Codex",self.file,self.now)[1]
        self.assertEqual("visible",item["output"])
        self.assertIn("parentId",item)
        self.write({"payload":{"originator":"orca_desktop"}})
        self.assertIsNone(discovery.transcript("Codex",self.file,self.now))

    def test_opencode(self):
        with sqlite3.connect(self.file) as db:
            db.executescript("""
            CREATE TABLE session_message(session_id,id,type,time_updated,seq);
            CREATE TABLE session_part(session_id,message_id,type,ordinal,data);
            CREATE TABLE session_v2(id,parent_id);
            INSERT INTO session_v2 VALUES('a','b');
            INSERT INTO session_message VALUES('a','m','assistant',999,1);
            INSERT INTO session_part VALUES('a','m','text',0,'{"text":"shown"}');
            INSERT INTO session_part VALUES('a','m','reasoning',1,'{"text":"excluded"}');
            """)
        item=next(discovery.opencode(self.file,1000))[1]
        self.assertEqual("shown",item["output"])
        self.assertIn("parentId",item)

    def test_orca(self):
        with sqlite3.connect(self.file) as db:
            db.executescript("""
            CREATE TABLE journal_chat_state(session_id,epoch,last_activity_at);
            INSERT INTO journal_chat_state VALUES('s',1,999);
            CREATE TABLE journal_items(session_id,epoch,item_id,lifecycle_state,turn_marker,
                turn_item_id,hidden,root,ordinal,kind,assistant_prose,message_role,payload_json,
                producer_agent_id);
            INSERT INTO journal_items VALUES('s',1,'t','running',1,NULL,0,1,0,'turn',0,NULL,NULL,NULL);
            """)
            for n,text in enumerate(["manager","child","hidden"]):
                payload=json.dumps({"body":{"blocks":[{"type":"text","text":text}]}})
                db.execute("""INSERT INTO journal_items VALUES('s',1,?,NULL,0,'t',?,?,?,
                           'message',1,'assistant',?,?)""",
                           (n,int(n==2),int(n!=1),n+1,payload,"a" if n==1 else None))
        leader,worker=[item for _,item in discovery.orca(self.file,1000)]
        with sqlite3.connect(self.file) as db:
            db.execute("ALTER TABLE journal_chat_state ADD COLUMN workspace_id")
            db.execute("UPDATE journal_chat_state SET workspace_id=?",("uuid::"+str(self.root / "test-app"),))
        detected=next(discovery.orca(self.file,1000))[1]
        self.assertEqual("test-app", detected["project"])
        self.assertNotIn(str(self.root), str(detected))
        self.assertEqual("manager",leader["output"])
        self.assertEqual("child",worker["output"])
        self.assertEqual(leader["id"],worker["parentId"])
        self.assertEqual(("active","active"),(leader["state"],worker["state"]))
        with sqlite3.connect(self.file) as db:
            db.executescript("""
            INSERT INTO journal_items VALUES('s',1,'w','running',0,'t',0,0,5,'tool-call',0,NULL,NULL,'a');
            INSERT INTO journal_items VALUES('s',1,'r',NULL,0,'t',0,1,6,'thinking',0,NULL,NULL,NULL);
            """)
        leader,worker=[item for _,item in discovery.orca(self.file,1000)]
        self.assertEqual(("thinking","working"),(leader["state"],worker["state"]))
        with sqlite3.connect(self.file) as db:
            db.execute("UPDATE journal_items SET lifecycle_state='completed' WHERE item_id='w'")
        leader,worker=[item for _,item in discovery.orca(self.file,1000)]
        self.assertEqual(("thinking","active"),(leader["state"],worker["state"]))

        with sqlite3.connect(self.file) as db:
            db.execute("CREATE TABLE agent_session_records(session_id, record_json)")
            handles = [{"handle": {"provider": "codex", "threadId": tid}} for tid in ("before", "after")]
            db.execute("INSERT INTO agent_session_records VALUES ('s',?)",
                       (json.dumps(dict(provider="codex", providerHandleChain=handles)),))
        samples = [*discovery.orca(self.file, 1000),
                   *(discovery.snapshot("Codex", tid, 999, "idle", "") for tid in ("before", "after", "cli"))]
        results = {row[1]["id"]: row for row in samples}
        discovery.merge_hosted(results)
        hosted, mini, cli = [item for _, item in results.values()]
        self.assertEqual(hosted["id"], leader["id"])
        self.assertEqual((hosted["harness"], hosted["hostHarness"], hosted["state"]), ("Codex", "Orca", "thinking"))
        self.assertEqual(mini["name"], "Baby Codex")
        self.assertEqual((mini["harness"], mini["parentId"]), ("Codex", hosted["id"]))
        self.assertEqual(cli["id"], discovery.local_id("Codex", "cli"))
        self.assertNotIn("_providerAliases", hosted)
        with sqlite3.connect(self.file) as db:
            db.execute("DELETE FROM journal_items WHERE item_id='r'")
        self.assertEqual("thinking", next(discovery.orca(self.file, 8000))[1]["state"])
        with sqlite3.connect(self.file) as db:
            data = json.dumps({"observedAt":1000,"body":{"name":"shell","input":{"command":"sleep 90"}}})
            db.execute("INSERT INTO journal_items VALUES('s',1,'x','running',0,'t',0,1,7,'tool-call',0,NULL,?,NULL)", (data,))
        active = next(discovery.orca(self.file, 8000))[1]
        self.assertEqual(active["state"], "working")
        self.assertEqual(active["toolWaitUntil"], 91000)
        with sqlite3.connect(self.file) as db:
            db.execute("INSERT INTO journal_items VALUES('s',1,'z','running',0,'t',0,1,6,'tool-call',0,NULL,NULL,NULL)")
        self.assertNotIn("toolWaitUntil", next(discovery.orca(self.file, 8000))[1])

    def test_hosted_codex_suppresses_only_its_process_placeholder(self):
        hosted = discovery.snapshot("Orca", "sid", self.now, "working", "")
        hosted[1].update(harness="Codex", hostHarness="Orca")
        fallback = [discovery.snapshot(name, "process-presence", self.now, "idle", "")
                    for name in ("Codex", "Pi")]
        with patch.object(discovery.sys, "platform", "linux"), patch.object(Path, "home", return_value=self.root), \
                patch.object(Path, "exists", return_value=True), patch.object(discovery, "files", return_value=[]), \
                patch.object(discovery, "orca", return_value=[hosted]), patch.object(discovery, "pi", return_value=[]), \
                patch.object(discovery, "opencode", return_value=[]), patch.object(discovery, "processes", return_value=fallback):
            rows = discovery.discover()
        self.assertEqual([(a["harness"], a["state"]) for a in rows], [("Codex", "working"), ("Pi", "idle")])

    def test_codex_transitions_do_not_guess_from_chat_text(self):
        events = [{"type":"session_meta","payload":{"id":"s"}}]
        for kind, phase in [("task_started","active"), ("agent_reasoning","thinking"),
                            ("exec_command_begin","working"), ("exec_command_end","active"),
                            ("agent_message","active"), ("patch_apply_begin","working"),
                            ("patch_apply_end","active"), ("skill_started","working"),
                            ("skill_completed","active"), ("task_complete","done")]:
            events.append({"type":"event_msg","payload":{"type":kind, "message":"writing code"}})
            self.write(*events)
            agent = discovery.transcript("Codex", self.file, self.now)[1]
            self.assertEqual(agent["state"],phase,kind)

    def test_pi_and_claude_stop_typing_after_tool_result(self):
        for role, block, phase in [("user","text","active"), ("assistant","thinking","thinking"),
                                   ("assistant","tool_use","working"), ("toolResult","text","active"),
                                   ("assistant","text","active")]:
            self.write({"type":"session","id":"s"},
                       {"type":"message","message":{"role":role,"content":[{"type":block,"text":"sample"}]}})
            for agent in (next(discovery.pi(self.root,self.now))[1],
                          discovery.transcript("Claude Code",self.file,self.now)[1]):
                self.assertEqual(agent["state"],phase)
                if role != "assistant" or block != "text":
                    self.assertFalse(agent["output"])

    def test_copilot_tools_and_thinking(self):
        for kind,state in [("user.message","active"),("assistant.reasoning","thinking"),
                           ("tool.execution_start","working"),("tool.execution_complete","active")]:
            self.write({"type":kind, "data":{}})
            self.assertEqual(discovery.transcript("GitHub Copilot", self.file, self.now)[1]["state"],state)

    def test_opencode_latest_part_decides_the_pose(self):
        with sqlite3.connect(self.file) as db:
            db.executescript("""
            CREATE TABLE session_message(session_id,id,type,time_updated,seq);
            CREATE TABLE session_part(session_id,message_id,type,ordinal,data);
            INSERT INTO session_message VALUES('a','m','assistant',999,1);
            """)
            for ordinal,(kind, data, phase) in enumerate([
                ("text",{"text":"Running tests"},"active"),
                ("reasoning",{},"thinking"),
                ("tool",{"state":{"status":"running"}},"working"),
                ("tool",{"state":{"status":"completed"}},"active")]):
                db.execute("INSERT INTO session_part VALUES('a','m',?,?,?)", (kind,ordinal,json.dumps(data)))
                db.commit()
                self.assertEqual(next(discovery.opencode(self.file,1000))[1]["state"],phase)

    def test_legacy_opencode_ignores_old_work_after_new_prompt(self):
        with sqlite3.connect(self.file) as db:
            db.executescript("""
            CREATE TABLE message(session_id,id,time_updated,data);
            CREATE TABLE part(message_id,time_updated,data);
            INSERT INTO message VALUES('a','m',995,'{"role":"assistant"}');
            INSERT INTO part VALUES('m',996,'{"type":"tool","state":{"status":"running"}}');
            """)
        self.assertEqual(next(discovery.opencode(self.file,1000))[1]["state"],"working")
        with sqlite3.connect(self.file) as db:
            db.execute("""INSERT INTO message VALUES('a','n',999,'{"role":"user"}')""")
        self.assertEqual(next(discovery.opencode(self.file,1000))[1]["state"],"active")
