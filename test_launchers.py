"""Run real subprocesses with a deterministic local ACP peer. No provider traffic."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from threading import Lock
import time
from unittest import TestCase, mock

from acp_client import Client
import app_launch
import launchers
from launchers import Launch
import runner


PEER = r'''
import json, sys
def write(**msg):
    print(json.dumps({"jsonrpc":"2.0", **msg}), flush=True)

def update(kind, text, sid="desk"):
    write(method="session/update", params={"sessionId":sid, "update":{
        "sessionUpdate":kind, "content":{"type":"text", "text":text}}})

turns = 0
for line in sys.stdin:
    data = json.loads(line)
    method = data["method"]
    if method == "initialize":
        assert data["params"]["clientCapabilities"] == {}
        write(id=data["id"], result={"protocolVersion":1})
    elif method == "session/new":
        write(id=data["id"], result={"sessionId":"desk"})
    elif method == "session/prompt":
        assert data["params"]["sessionId"] == "desk"
        turns += 1
        prompt = data["params"]["prompt"][0]["text"]
        if prompt == "hang":
            import time
            time.sleep(10)
        write(id=17,method="session/request_permission",params={})
        assert json.loads(sys.stdin.readline())["result"]["outcome"]["outcome"] == "cancelled"
        write(id=18,method="terminal/create",params={})
        assert json.loads(sys.stdin.readline())["error"]["code"] == -32601
        update("agent_message_chunk", "someone else's reply", "other")
        update("agent_thought_chunk", "not public")
        update("tool_call", "not public")
        update("agent_message_chunk", str(turns) + " / ")
        update("agent_message_chunk", prompt)
        write(id=data["id"],result={"stopReason":"end_turn"})
'''


class LauncherTest(TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.peer = (sys.executable, "-u", "-c", PEER)

    def test_all_registered_harnesses_have_a_launch_path(self):
        names = json.loads(Path("src/harnesses.json").read_text())
        with mock.patch("launchers.resolve", side_effect=lambda exe: "/opt/" + exe):
            profiles = launchers.installed()
        self.assertEqual(set(names), set(profiles))
        self.assertEqual("app", profiles["Orca"].mode)
        self.assertEqual("cli", profiles["Codex"].mode)
        self.assertEqual("acp", profiles["GitHub Copilot"].mode)
        self.assertEqual(profiles["Cortex Code"].argv, ("/opt/cortex", "acp", "serve"))

    def test_custom_acp_config_is_local_only(self):
        config = self.root / "pipshift/agents.json"
        config.parent.mkdir()
        with mock.patch("launchers.config_root", return_value=self.root):
            config.write_text(json.dumps({"Windsurf":list(self.peer)}))
            profiles, warning = launchers.configured()
            self.assertIsNone(warning)
            self.assertEqual(profiles["Windsurf"], Launch("acp", self.peer))
            config.write_text(json.dumps({"Bad": "not an argument list"}))
            self.assertTrue(launchers.configured()[1])
            config.write_text(json.dumps({"Bad": ["./here"]}))
            self.assertTrue(launchers.configured()[1])

    @mock.patch("launchers.extra_bins", return_value=[])
    def test_orca_provider_paths_and_alias(self, extras):
        binary = "codex.exe" if os.name == "nt" else "codex"
        for version in ("0.9.0", "0.10.0"):
            exe = self.root / "orca/agent-runtimes/codex" / version / "bin" / binary
            exe.parent.mkdir(parents=True)
            exe.touch(mode=0o755)
        with mock.patch("launchers.config_root", return_value=self.root), mock.patch.dict(os.environ, {"PATH":str(self.root)}):
            self.assertEqual(Path(launchers.resolve("codex")), exe)
            if os.name == "posix":
                agent = self.root / ".grok/bin/agent"
                agent.parent.mkdir(parents=True)
                agent.touch(mode=0o755)
                (self.root / "cursor-agent").symlink_to(agent)
                self.assertIsNone(launchers.resolve("cursor-agent"))

    def test_protocol_lifecycle_and_visible_output(self):
        client = Client(self.peer, str(self.root), runner.child_env(), timeout=5)
        self.addCleanup(client.close)
        activity = []
        self.assertEqual("1 / hello", client.turn("hello", activity.append))
        self.assertEqual(["thinking", "working", "active", "active"], activity)
        self.assertEqual("2 / --flag\n@file", client.turn("--flag\n@file"))
        client.close()
        self.assertIsNotNone(client.process.poll())

    def test_timeout(self):
        client = Client(self.peer, str(self.root), runner.child_env(), timeout=.4)
        self.addCleanup(client.close)
        with self.assertRaises((subprocess.TimeoutExpired, runner.AgentError)):
            client.turn("hang")

    def test_chat_stays_on_same_session_after_rescan(self):
        studio = runner.Studio(Lock())
        self.addCleanup(studio.close)
        studio.tools = {"Test": Launch("acp", self.peer)}
        status, result = studio.action("create", {"harness":"Test", "prompt":"first"})
        self.assertEqual(status, 202)
        uid = result["id"]
        desk = studio.sessions[uid]

        def wait():
            end = time.monotonic() + 6
            while desk["agent"]["state"] == "active" and time.monotonic() < end:
                time.sleep(.01)
            self.assertEqual("done", desk["agent"]["state"], desk["agent"]["failure"])

        wait()
        studio.tools = {}
        self.assertEqual(202, studio.action("prompt", {"id":uid,"prompt":"second"})[0])
        wait()
        self.assertEqual("2 / second", desk["agent"]["output"])
        self.assertEqual([], studio.merge([{"id":desk["alias"]}], False))
        self.assertEqual(200, studio.action("dismiss", {"id":uid})[0])
        self.assertIsNotNone(desk["client"].process.poll())

    def test_codex_parses_only_visible_messages(self):
        events = [{"type":"item.completed","item":{"type":name,"text":name}}
                  for name in ("reasoning","agent_message","command_execution")]
        profile = Launch("cli", ("codex","exec","--json","-"))
        with mock.patch("runner.subprocess.Popen") as run:
            process = run.return_value.__enter__.return_value
            process.stdout = [json.dumps(e).encode() for e in events]
            process.wait.return_value = 0
            answer = runner.headless(profile, "Codex", self.root, "--flag", "test-model")
            self.assertEqual("agent_message", answer)
            process.stdin.write.assert_called_once_with(b"--flag")
            self.assertEqual(run.call_args.args[0][-3:], ["--model", "test-model", "-"])
            self.assertNotIn("--flag",run.call_args.args[0])

    def test_headless_uses_history_and_private_prompt_file(self):
        text = runner.with_history([dict(prompt="first",answer="response")],"next")
        self.assertIn("response",text)
        self.assertTrue(text.endswith("next"))
        with mock.patch("runner.run_text", side_effect=lambda args,*_: Path(args[-1]).read_text()) as run:
            self.assertEqual(text,runner.headless(Launch("cli",("roo",)), "Roo Code", self.root, text))
            self.assertFalse(Path(run.call_args.args[0][-1]).exists())

    @mock.patch("app_launch.orca")
    def test_handoff_requires_installed_provider_and_fixed_target(self, orca):
        orca.return_value={"agents":[{"id":"codex","name":"Codex"}]}
        profile=Launch("app",("orca-ide",))
        data={"harness":"Orca","provider":"codex","prompt":"--model unexpected"}
        self.assertEqual(400, app_launch.handoff(profile,"handoff",{**data,"provider":"unknown"},{})[0])
        self.assertEqual(400, app_launch.handoff(profile,"handoff",{**data,"worktree":"other"},{})[0])
        self.assertEqual(200, app_launch.handoff(profile,"handoff",data,{})[0])
        args=orca.call_args.args[1]
        self.assertEqual("active",args[args.index("--worktree")+1])
        self.assertTrue(args[-1].startswith("User request:"))
