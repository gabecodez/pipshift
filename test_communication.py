"""Synthetic harness events. No account, network or real transcripts required."""
import json
from pathlib import Path
import sqlite3
import tempfile
from threading import Lock
import time
import unittest
from unittest.mock import patch

import communication
import discovery
import runner


class Conversations(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name)
        self.now = time.time_ns() // 1_000_000

    def event(self, kind, age=40, **data):
        return {"timestamp": self.now - age, "type": "response_item", "payload": {"type": kind, **data}}

    def codex(self, name, *events, parent=None, task=None, hosted=False):
        header = {"id": name, "originator": "orca_desktop" if hosted else "codex-tui"}
        if parent:
            header.update(parent_thread_id=parent, agent_path="/root/" + task)
        directory = self.base / "acct/home/sessions/2026/12/01" if hosted else self.base
        directory.mkdir(parents=True, exist_ok=True)
        path = directory / f"rollout-date-{name}.jsonl"
        messages = [{"type": "session_meta", "payload": header}, self.event("task_started"), *events]
        path.write_text("".join(json.dumps(event) + "\n" for event in messages))
        return path

    def roster(self):
        return {agent["id"]: agent for _, agent in discovery.transcripts(
            "Codex", self.base.glob("*.jsonl"), self.now)}

    def test_codex_direct_and_relative_peers_do_not_cross_families(self):
        self.codex("lead", self.event("function_call", name="send_message",
                                    arguments=json.dumps({"target": "qa", "message": "private"})))
        self.codex("helper", self.event("function_call", name="send_input", arguments={"id": "lead"}),
                   parent="lead", task="qa")
        self.codex("unrelated", parent="other", task="qa")
        rows = self.roster()
        lead, helper = (discovery.local_id("Codex", name) for name in ("lead", "helper"))
        self.assertEqual(rows[lead]["talkingTo"], helper)
        self.assertEqual(rows[helper]["talkingTo"], lead)
        self.assertNotIn("private", json.dumps(rows))
        self.assertEqual(rows[lead]["state"], "working")
        self.codex("duplicate", parent="lead", task="qa")
        self.assertNotIn("talkingTo", self.roster()[lead])

    def test_codex_incoming_envelope_never_becomes_public_prose(self):
        self.codex("lead", self.event("message", role="assistant", content=[{"type":"output_text","text":"public"}]),
                   self.event("agent_message", author="/root/qa", recipient="/root",
                              content=[{"text": "private"}], message="private"))
        self.codex("helper", parent="lead", task="qa")
        rows = self.roster()
        lead, helper = (discovery.local_id("Codex", name) for name in ("lead", "helper"))
        self.assertEqual(rows[lead]["output"], "public")
        self.assertEqual(rows[helper]["talkingTo"], lead)
        self.assertNotIn("private", json.dumps(rows))

    def test_wait_stale_failure_boundary_and_unrelated_turns_do_not_animate(self):
        self.codex("helper", parent="lead", task="qa")
        send = self.event("function_call", name="send_message", arguments={"target": "/root/qa"})
        for events in [
            [self.event("function_call", name="wait_agent", arguments={"target": "helper"})],
            [self.event("collab_agent_interaction_end", receiver_thread_id="helper", age=communication.TALK_MS)],
            [self.event("function_call", name="send_input", arguments={"id": "helper"}, status="failed")],
            [send, self.event("task_started")], [send, self.event("context_compacted")],
            [self.event("agent_message", author="/root", recipient="/root/qa")],
            [self.event("function_call", name="send_message", arguments="{")],
            [self.event("function_call", name="send_message", arguments={"target": "/root"})],
        ]:
            with self.subTest(events=events):
                self.codex("lead", *events)
                self.assertTrue(all("talkingTo" not in a for a in self.roster().values()))

    def test_hosted_threads_reuse_journal_ids_and_ignore_unmatched_files(self):
        lead, helper = [f"01234567-0123-0123-0123-01234567890{n}" for n in (1, 2)]
        self.codex(lead, self.event("function_call", name="send_message",
                                    arguments={"target":"qa","message":"private"}), hosted=True)
        self.codex(helper, parent=lead, task="qa", hosted=True)
        manager = dict(id="journal", state="working", _providerAliases=[discovery.local_id("Codex", lead)])
        mini = dict(id="mini", state="active", parentId="journal",
                    _providerAliases=[discovery.local_id("Codex", helper)])
        discovery.hosted_peers(self.base, [manager], self.now + 50)
        self.assertNotIn("talkingTo", manager)
        discovery.hosted_peers(self.base, [manager, mini], self.now + 50)
        self.assertEqual(manager["talkingTo"], "mini")
        self.assertNotIn("private", json.dumps(manager))
        self.assertNotIn("output", manager)

    def test_orca_launch_is_visible_only_while_fresh_and_helper_time_is_independent(self):
        path = self.base / "orca.db"
        with sqlite3.connect(path) as db:
            db.executescript("""
            CREATE TABLE journal_chat_state(session_id,epoch,last_activity_at);
            INSERT INTO journal_chat_state VALUES('s',1,100000);
            CREATE TABLE journal_item_subagent_names(session_id,epoch,item_id,subagent_id,hidden);
            INSERT INTO journal_item_subagent_names VALUES('s',1,'launch','helper',0);
            CREATE TABLE journal_items(session_id,epoch,item_id,lifecycle_state,turn_marker,
                turn_item_id,hidden,root,ordinal,kind,assistant_prose,message_role,payload_json,
                producer_agent_id,subagent_row);
            INSERT INTO journal_items VALUES('s',1,'t','running',1,NULL,0,1,0,'turn',0,NULL,NULL,NULL,0);
            INSERT INTO journal_items VALUES('s',1,'launch',NULL,0,'t',0,1,1,'message',0,'system',
                '{"observedAt":99900}',NULL,1);
            INSERT INTO journal_items VALUES('s',1,'work','running',0,'t',0,0,2,'tool-call',0,NULL,
                '{"observedAt":99950}', 'helper',0);
            """)
        (_, manager), (stamp, mini) = discovery.orca(path, 100000)
        self.assertEqual(manager["talkingTo"], mini["id"])
        self.assertEqual(stamp, 99950)
        self.assertEqual(mini["state"], "working")
        self.assertNotIn("talkingTo", next(discovery.orca(path, 108001))[1])
        with sqlite3.connect(path) as db:
            db.execute("UPDATE journal_item_subagent_names SET hidden=1")
            db.execute("UPDATE journal_chat_state SET last_activity_at=200000")
        (_, manager), (stamp, mini) = discovery.orca(path, 100000)
        self.assertNotIn("talkingTo", manager)
        self.assertEqual(stamp, 99950)

    def test_codex_opaque_marker_survives_result_and_resets_on_prompt(self):
        call = self.event("function_call", name="shell", status="completed", call_id="sensitive")
        result = self.event("function_call_output", call_id="sensitive", output="private")
        def read(*events):
            path = self.codex("lead", *events)
            return discovery.transcript("Codex", path, self.now)[1]
        start, end = read(call), read(call, result)
        self.assertEqual(start["state"], "working")
        self.assertEqual(end["state"], "active")
        self.assertEqual(start["toolEvent"], end["toolEvent"])
        self.assertNotIn("sensitive", json.dumps(start))
        self.assertNotIn("toolEvent", read(call, result, self.event("user_message")))

    def test_pi_and_claude_tool_results_share_the_original_marker(self):
        for source, block, result in [
            ("Pi", {"type":"toolCall","id":"token"}, {"role":"toolResult","toolCallId":"token"}),
            ("Claude Code", {"type":"tool_use","id":"token"},
             {"role":"user","content":[{"type":"tool_result","tool_use_id":"token"}]}),
        ]:
            path = self.base / "log.jsonl"
            with path.open("w") as stream:
                for msg in [{"role":"assistant","content":[block]}, result]:
                    stream.write(json.dumps({"type":"message","message":msg})+"\n")
                    stream.flush()
                    item = discovery.transcript(source, path, self.now)[1]
                    self.assertEqual(item["toolEvent"], discovery.local_id("tool", "token"))
                    self.assertNotIn("token", json.dumps(item))

    def test_opencode_subagent_tool_metadata_and_parallel_calls(self):
        path = self.base / "session.db"
        with sqlite3.connect(path) as db:
            db.executescript("""
                CREATE TABLE session_message(session_id,id,type,time_updated,seq);
                CREATE TABLE session_part(session_id,message_id,type,ordinal,data);
                CREATE TABLE session_v2(id,parent_id);
                INSERT INTO session_message VALUES('a','m','assistant',10000,1);
                INSERT INTO session_message VALUES('b','n','assistant',10000,2);
                INSERT INTO session_v2 VALUES('b','a');
            """)
            part = dict(id="x", name="subagent", state={"status":"running", "metadata":{"sessionID":"b"},
                                                        "input":{"prompt":"private"}}, time={"ran": 9800})
            for n, data in enumerate([part, dict(id="y", name="read", state={"status":"completed"})]):
                db.execute("INSERT INTO session_part VALUES('a','m','tool',?,?)", (n,json.dumps(data)))
        child, manager = [r[1] for r in discovery.opencode(path, 10000)]
        self.assertEqual(manager["state"], "working")
        self.assertEqual(manager["talkingTo"], child["id"])
        self.assertEqual(manager["id"], child["parentId"])
        self.assertNotIn("private", json.dumps(manager))
        self.assertNotIn("talkingTo", list(discovery.opencode(path, 18000))[-1][1])

    def test_managed_aliases_route_both_directions_without_mutating_sessions(self):
        with patch("runner.Studio.reload"):
            studio = runner.Studio(Lock())
        agent = dict(id="managed", harness="Pi", state="active")
        studio.sessions["managed"] = {"agent":agent, "alias":"native"}
        child = dict(id="child", parentId="native", talkingTo="native", state="active")
        reading = dict(id="native", talkingTo="child", state="working", toolEvent="call")
        mini, manager = studio.merge([reading, child], True)
        self.assertEqual(mini["parentId"], "managed")
        self.assertEqual(mini["talkingTo"], "managed")
        self.assertEqual(manager["talkingTo"], "child")
        self.assertEqual(manager["toolEvent"], "call")
        self.assertNotIn("talkingTo", agent)
        self.assertEqual(child["talkingTo"], "native")
