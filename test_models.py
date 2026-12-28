"""Local launch contracts. Tests use synthetic catalogs and no provider accounts."""
from pathlib import Path
import json
import sys
import tempfile
from threading import Lock
from unittest import TestCase, mock

import app_launch
from acp_client import AgentError, Client
from launchers import Launch
import model_choices
import runner


class ModelTests(TestCase):
    def setUp(self):
        self.studio = runner.Studio(Lock())
        self.studio.tools = {"Pi": Launch("chat", ("pi",)), "Orca": Launch("app", ("orca",))}
        self.addCleanup(self.studio.close)
        self.addCleanup(lambda: [s["folder"].cleanup() for s in self.studio.sessions.values()])

    @mock.patch("runner.Thread")
    def test_selection_is_local_and_per_desk(self, thread):
        for choice in ("provider/one", "two", ""):
            status, data = self.studio.action("create", dict(harness="Pi", model=choice, prompt="Hello"))
            self.assertEqual(status, 202)
            desk = self.studio.sessions[data["id"]]
            with mock.patch("runner.run_text", return_value="Reply") as cli:
                self.studio.turn(desk, "Hello")
                follow = dict(id=data["id"], prompt="Next")
                self.assertEqual(400, self.studio.action("prompt", dict(follow, model="other"))[0])
                self.assertEqual(202, self.studio.action("prompt", follow)[0])
                self.studio.turn(desk, "Next")
                self.assertEqual(cli.call_count, 2)
                for call in cli.call_args_list:
                    args = call.args[0]
                    self.assertEqual("--model" in args, bool(choice))
                    if choice:
                        self.assertEqual(args[args.index("--model")+1], choice)
        self.assertEqual(["provider/one", "two", None], [a.get("model") for a in self.studio.merge([], True)])
        self.assertFalse(self.studio.merge([], False))

    @mock.patch("runner.Thread")
    def test_reject_flags_and_unsafe_ids_before_launch(self, thread):
        for value in (None, {}, [], "--flag", "a\nb", "x & echo", "../foo", "x%PATH%", "x"*201):
            data = dict(harness="Pi", prompt="Hi", model=value)
            self.assertEqual(400, self.studio.action("create", data)[0])
        self.assertFalse(self.studio.sessions)
        thread.assert_not_called()
        for payload in [dict(harness="Unknown"), dict(harness="Pi", argv=["bad"])]:
            self.assertEqual(self.studio.external("models", payload)[0], 400)

    @mock.patch("model_choices.subprocess.run")
    def test_models_are_ids_only(self, run):
        run.return_value.stdout = b"provider model context max-out thinking images\nlocal tiny 2k 1k yes no\n"
        self.assertEqual(self.studio.external("models", {"harness":"Pi"}), (200, {"models":["local/tiny"]}))
        self.assertIn("--offline", run.call_args.args[0])
        run.return_value.stdout = b"local/test-v1\nlocal/test-v1\n--flag\nwarning: not available\n"
        self.assertEqual(["local/test-v1"], model_choices.list_models("OpenCode", Launch("chat", ("oc",)), {}))
        with tempfile.TemporaryDirectory() as directory, mock.patch.dict("os.environ", CODEX_HOME=directory):
            Path(directory, "models_cache.json").write_text(json.dumps({"models":[
                {"slug":"test","instructions":"excluded"}, {"slug":"secret","visibility":"hide"}]}))
            self.assertEqual(["test"], model_choices.codex_models())

    @mock.patch("app_launch.orca")
    def test_orca_model_tracks_validated_provider(self, cli):
        installed = {"agents":[{"id":"codex","name":"Codex"}]}
        cli.side_effect = [installed, {"models":[{"id":"model-1","description":"ignored"}]}, installed, {}]
        data = {"harness":"Orca","provider":"codex"}
        self.assertEqual(self.studio.external("models", data), (200, {"models":["model-1"]}))
        self.assertEqual(self.studio.external("handoff", dict(data, model="model-1"))[0], 200)
        self.assertEqual(cli.call_args.args[1][-2:], ["--model", "model-1"])
        self.assertEqual(app_launch.handoff(Launch("app", ("windsurf",)), "handoff",
                         {"harness":"Windsurf","model":"test"}, {})[0], 400)

    def test_acp_handles_groups_legacy_and_rejected_models(self):
        options = {"configOptions": [
            {"id":"permissions","category":"mode","type":"select","options":[{"value":"approve"}]},
            {"id":"engine","category":"model","type":"select","currentValue":"default",
             "options":[{"group":"local","options":[{"value":"one"},{"value":"two"}]}]}]}
        client = Client.__new__(Client)
        client.session = "desk"
        client._call = mock.Mock(return_value=options)
        with mock.patch.object(client, "_start", return_value=options):
            client.timeout, client.process = 5, None
            self.assertEqual(client.models(), ["one", "two"])
        with self.assertRaises(AgentError):
            client._select_model(options, "approve", 100)
        client._call.assert_not_called()
        with self.assertRaises(AgentError):
            client._select_model(options, "two", 100)
        options["configOptions"][1]["currentValue"] = "one"
        client._call.return_value = {"configOptions":[dict(options["configOptions"][1], currentValue="two")]}
        client._select_model(options, "two", 100)
        client._call.assert_called_with("session/set_config_option",
                                        {"sessionId":"desk", "configId":"engine", "value":"two"}, 100)
        client._select_model({"models":{"availableModels":[{"modelId":"old"}]}}, "old", 100)
        client._call.assert_called_with("session/set_model", {"sessionId":"desk","modelId":"old"}, 100)

    def test_codex_reports_parallel_tools_while_running(self):
        events = [{"type":"turn.started"}]
        for status, key in (("started","1"),("started","2"),("completed","1"),("completed","2")):
            events.append({"type":"item."+status,"item":{"type":"mcp_tool_call","id":key}})
        for tag in ("reasoning", "agent_message"):
            events.append({"type":"item.completed", "item":{"type":tag, "text":tag}})
        program = "import sys; sys.stdin.read(); print(" + repr("\n".join(map(json.dumps, events))) + ")"
        phases = []
        with tempfile.TemporaryDirectory() as cwd:
            answer = runner.codex_stream([sys.executable, "-c", program], cwd, "Hi",
                                         lambda state, *args: phases.append(state))
        self.assertEqual(answer, "agent_message")
        self.assertEqual(phases, ["thinking","working","working","working","thinking","thinking","active"])
