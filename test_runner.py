from http.server import ThreadingHTTPServer
from http.client import HTTPConnection
import json
import tempfile
from pathlib import Path
from threading import Lock, Thread
from unittest import TestCase, mock

import bridge
import runner
from launchers import Launch


class StudioTest(TestCase):
    def setUp(self):
        self.studio = runner.Studio(Lock())
        self.studio.tools = {"Pi": Launch("chat", ("/bin/pi",)), "OpenCode": Launch("chat", ("/bin/opencode",))}
        self.data = {"harness": "Pi", "prompt": "Hello"}
        self.addCleanup(lambda: [s["folder"].cleanup() for s in self.studio.sessions.values() if s.get("folder")])

    @mock.patch("runner.Thread")
    def test_build_desk_creates_a_persistent_folder_and_keeps_permissions(self, thread):
        with tempfile.TemporaryDirectory() as root, mock.patch("runner.Path.home", return_value=Path(root)):
            data = dict(harness="OpenCode", project="Recipe Site", build=True, prompt="Make it", model="local/test")
            uid = self.studio.action("create", data)[1]["id"]
            session = self.studio.sessions[uid]
            folder = Path(session["directory"])
            self.assertEqual(folder.parent, Path(root, "Pipshift Projects"))
            page = folder / "index.html"
            page.write_text("Recipes")
            reading = dict(id=uid, state="working", compacting=True, terminal={"output":"one"})
            child = dict(id="mini", state="active", parentId=uid, harness="OpenCode", name="Helper")
            manager, mini = bridge.seat_local(self.studio.merge([reading, child], True), [])
            self.assertTrue(manager["compacting"])
            self.assertEqual(manager["terminal"]["output"], "one")
            self.assertEqual(manager["projectFolder"], str(folder))
            self.assertEqual(mini["name"], "Baby OpenCode")
            self.assertEqual([], bridge.seat_local(self.studio.merge([reading, child], False), []))
            with mock.patch("runner.run_text") as run:
                run.return_value = json.dumps(dict(type="text", sessionID=session["sid"], part={"text":"Done"}))
                for prompt in ("Make it", "Update it"):
                    if prompt == "Update it":
                        self.assertEqual(202, self.studio.action("prompt", dict(id=uid, prompt=prompt))[0])
                    self.studio.turn(*thread.call_args.kwargs["args"])
                    args, cwd, message, env = run.call_args.args
                    self.assertEqual(cwd, str(folder))
                    self.assertEqual(args[-4:], ["--agent","build","--model","local/test"])
                    self.assertNotIn("--auto", args)
                    rules = json.loads(env["OPENCODE_CONFIG_CONTENT"])["permission"]
                    self.assertEqual(rules["*"], "deny")
                    self.assertEqual(rules["edit"]["*"], "allow")
                    self.assertEqual(rules["task"], {"general":"allow", "explore":"allow"})
                    self.assertEqual(run.call_args.kwargs["timeout"], 900)
            self.assertEqual(200, self.studio.action("dismiss", dict(id=uid))[0])
            self.assertEqual(page.read_text(), "Recipes")

    @mock.patch("runner.Thread")
    def test_build_is_explicit_and_only_for_native_opencode(self, thread):
        self.assertEqual(400, self.studio.action("create", dict(self.data, build=True))[0])
        data = dict(self.data, harness="OpenCode")
        self.assertEqual(400, self.studio.action("create", dict(data, build="true"))[0])
        uid = self.studio.action("create", data)[1]["id"]
        self.assertEqual(400, self.studio.action("prompt", dict(id=uid, prompt="edit", build=True))[0])
        self.assertNotIn("projectFolder", self.studio.sessions[uid]["agent"])
        self.assertEqual(json.loads(runner.opencode_config(False)), {"permission":{"*":"deny"}})

    @mock.patch("runner.Thread")
    def test_pin_is_one_turn_only_and_does_not_truncate_chat(self, thread):
        uid = self.studio.action("create", dict(self.data, pin=True))[1]["id"]
        with mock.patch("runner.invoke", return_value="a" * 700) as call:
            self.studio.turn(*thread.call_args.kwargs["args"])
            self.assertIn("bulletin board", call.call_args.args[4])
        note, = self.studio.notes
        self.assertEqual(note["agentId"], uid)
        self.assertEqual(len(note["text"]), 600)
        self.assertEqual(len(self.studio.sessions[uid]["agent"]["output"]), 700)
        self.studio.action("prompt", dict(id=uid, prompt="Next"))
        with mock.patch("runner.invoke", return_value="No pin") as call:
            self.studio.turn(*thread.call_args.kwargs["args"])
            self.assertEqual(call.call_args.args[4], "Next")
        self.studio.action("dismiss", dict(id=uid))
        self.assertEqual(self.studio.notes, [note])

    def test_managed_notes_are_only_in_local_agent_feed(self):
        self.studio.notes = [dict(id="private", created=123)]
        with ThreadingHTTPServer(("127.0.0.1", 0), bridge.Handler) as server:
            server.studio = self.studio
            server.scan = False
            server.token = b"test"
            server.order = []
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                def read(headers):
                    conn = HTTPConnection(*server.server_address, timeout=4)
                    conn.request("GET", "/agents", headers={"Host": "127.0.0.1:8765", **headers})
                    res = conn.getresponse()
                    self.assertEqual(res.status, 200)
                    notes = json.loads(res.read())["notes"]
                    conn.close()
                    return [note["id"] for note in notes]
                self.assertIn("private", read({"Sec-Fetch-Site": "same-origin", "X-Pipshift": "local"}))
                self.assertNotIn("private", read({"Authorization": "Bearer test"}))
            finally:
                server.shutdown()

    @mock.patch("runner.Thread")
    def test_optional_self_styling_is_local_to_a_single_agent(self, thread):
        uid = self.studio.action("create", dict(self.data, personalize=True, pin=True))[1]["id"]
        response = 'All clear!\nPIPSHIFT_STYLE {"look":{"hat":"Headphones"},"desk":{"item":"arcade"}}'
        with mock.patch("runner.invoke", return_value=response) as call:
            self.studio.turn(*thread.call_args.kwargs["args"])
            call.assert_called_once()
            self.assertIn("PIPSHIFT_STYLE", call.call_args.args[4])
        a, = self.studio.merge([], True)
        self.assertEqual(a["look"], {"hat": "Headphones"})
        self.assertEqual(a["desk"], {"item": "arcade"})
        self.assertEqual(a["output"], "All clear!")
        self.assertEqual(a["history"][0]["answer"], "All clear!")
        self.assertEqual(self.studio.notes[0]["text"], "All clear!")
        self.studio.action("prompt", dict(id=uid, prompt="Next"))
        with mock.patch("runner.invoke", return_value='Hi\nPIPSHIFT_STYLE {"look":{"color":"Mint"}}'):
            self.studio.turn(*thread.call_args.kwargs["args"])
        self.assertEqual(self.studio.merge([], True)[0]["look"], {"hat": "Headphones", "color": "Mint"})
        self.studio.action("prompt", dict(id=uid, prompt="Last", personalize=False))
        with mock.patch("runner.invoke", return_value="OK") as call:
            self.studio.turn(*thread.call_args.kwargs["args"])
            self.assertEqual(call.call_args.args[4], "Last")
        self.assertEqual(self.studio.merge([], True)[0]["desk"], {"item": "arcade"})

    def test_style_footer_only_allows_catalog_properties(self):
        text = 'Here is an example\nPIPSHIFT_STYLE {"look":{"hat":"Crown"}}\nEnd.'
        self.assertEqual(runner.split_style(text), (text, {}))
        for tail in ('[]', 'oops', '{"id":"other","look":{"hat":"Crown"}}',
                     '{"desk":{"item":"planet"},"look":{"hat":"Unknown"}}',
                     '{"look":{"hat":[]}}', '{"desk":{"progress":42}}'):
            self.assertEqual(runner.split_style("Hi\nPIPSHIFT_STYLE " + tail)[1], {})

    @mock.patch("runner.Thread")
    @mock.patch("runner.open_terminal")
    def test_terminal_accepts_only_an_existing_desk(self, launch, thread):
        _, result = self.studio.action("create", self.data)
        uid = next(iter(self.studio.sessions))
        for extra in ("command", "cwd", "prompt"):
            self.assertEqual(400, self.studio.action("terminal", {"id": uid, extra: "x"})[0])
        self.assertEqual(404, self.studio.action("terminal", {"id": "unknown"})[0])
        launch.assert_not_called()
        self.assertEqual(200, self.studio.action("terminal", {"id": uid})[0])
        launch.assert_called_once_with(self.studio.sessions[uid]["folder"].name)
        launch.side_effect = OSError()
        self.assertEqual(503, self.studio.action("terminal", {"id": uid})[0])

    @mock.patch.dict("os.environ", {"PIPSHIFT_TOKEN": "private", "CLUB_TOKEN": "secret"})
    @mock.patch("runner.Thread")
    @mock.patch("runner.subprocess.Popen")
    def test_native_terminal_environment(self, popen, thread):
        with mock.patch("runner.shutil.which", return_value="/usr/bin/gnome-terminal"):
            runner.open_terminal("/tmp/testdesk")
        opts = popen.call_args.kwargs
        self.assertEqual(opts["cwd"], "/tmp/testdesk")
        self.assertNotIn("PIPSHIFT_TOKEN", opts["env"])
        self.assertNotIn("CLUB_TOKEN", opts["env"])
        self.assertFalse(opts.get("shell"))

    def test_launch_control(self):
        with ThreadingHTTPServer(("127.0.0.1", 0), bridge.Handler) as server:
            server.studio = self.studio
            server.scan = False
            server.token = b"test"
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                def post(origin, path="/tools"):
                    headers = {"Host": "127.0.0.1:8765", "Origin": origin, "Sec-Fetch-Site": "same-origin",
                               "X-Pipshift": "local", "Authorization": "Bearer test", "Content-Type": "application/json"}
                    conn = HTTPConnection(*server.server_address, timeout=4)
                    conn.request("POST", path, "{}", headers)
                    res = conn.getresponse()
                    conn.close()
                    return res.status
                self.assertEqual(403, post("https://gabecodez.github.io", "/create"))
                self.assertEqual(403, post("https://pipshift.tech", "/create"))
                self.assertEqual(403, post("http://127.0.0.1:8080", "/prompt"))
                for path in ("/terminal", "/files", "/providers", "/models", "/handoff"):
                    self.assertEqual(403, post("https://gabecodez.github.io", path))
                self.assertEqual(404, post(bridge.LOCAL, "/terminal"))
                self.assertEqual(200, post(bridge.LOCAL))
                server.studio = None
                self.assertEqual(403, post(bridge.LOCAL))
            finally:
                server.shutdown()

    @mock.patch("runner.Thread")
    def test_only_known_tools_and_nonempty_prompts(self, thread):
        for change in [{"harness": "shell"}, {"prompt": " "}, {"prompt": "a"*4001}]:
            self.assertEqual(400, self.studio.action("create", {**self.data, **change})[0])
        self.assertEqual(404, self.studio.action("prompt", {"id": "unrelated"})[0])
        thread.assert_not_called()

    @mock.patch("runner.Thread")
    def test_resume_and_dismiss(self, thread):
        uid = self.studio.action("create", self.data)[1]["id"]
        session = self.studio.sessions[uid]
        follow = dict(id=uid, prompt="Next")
        self.assertEqual(409, self.studio.action("prompt", follow)[0])
        self.assertEqual(409, self.studio.action("dismiss", follow)[0])
        with mock.patch("runner.invoke", return_value="Yes") as invoke:
            self.studio.turn(session, "Hello")
            before = session["agent"]["completionId"]
            status, receipt = self.studio.action("prompt", follow)
            self.assertEqual(202, status)
            self.assertNotEqual(before, receipt["messageId"])
            self.assertEqual(session["agent"]["completionId"], receipt["messageId"])
            self.studio.turn(session, "Next")
            self.assertEqual(invoke.call_args_list[0].args[2], invoke.call_args_list[1].args[2])
        rows = [{"id":uid}]
        self.assertEqual([], self.studio.merge(rows, False))
        current, = self.studio.merge(rows, True)
        self.assertEqual(2, len(current["history"]))
        self.assertEqual("done", current["state"])
        self.assertEqual(200, self.studio.action("dismiss", follow)[0])
        self.assertEqual([], self.studio.merge(rows, True))

    @mock.patch.dict("os.environ", {"PIPSHIFT_TOKEN": "private"})
    @mock.patch("runner.subprocess.Popen")
    def test_stdin_and_visible_output(self, popen):
        proc = popen.return_value.__enter__.return_value
        proc.returncode = 0
        payload = "\n".join(json.dumps(dict(type=kind, sessionID="sid", part={"text":kind}))
                            for kind in ("reasoning", "text", "tool"))
        proc.communicate.return_value = (payload.encode(), None)
        prompt = "--another-flag @file"
        self.assertEqual("text", runner.invoke("opencode", "OpenCode", "sid", "/tmp", prompt))
        self.assertNotIn(prompt, popen.call_args.args[0])
        self.assertFalse(popen.call_args.kwargs.get("shell"))
        self.assertNotIn("PIPSHIFT_TOKEN", popen.call_args.kwargs["env"])
        self.assertEqual(prompt.encode(), proc.communicate.call_args.args[0])

    @mock.patch("runner.Thread")
    def test_prompt_context_is_opt_in_and_never_reveals_other_agents(self, thread):
        rows = [dict(id="secret", name="secret", state="idle", output="secret")]
        self.studio.action("create", self.data, rows)
        self.assertIsNone(thread.call_args.kwargs["args"][2])
        data = dict(self.data, environment=True)
        self.studio.action("create", data, rows)
        session, prompt, context = thread.call_args.kwargs["args"]
        self.assertEqual(context["yourDesk"], 2)
        self.assertEqual(context["agentsByState"]["active"], 1)
        with mock.patch("runner.invoke", return_value="OK") as invoke:
            self.studio.turn(session, prompt, context)
            message = invoke.call_args.args[4]
            self.assertIn("kitchen", message)
            self.assertNotIn("secret", message)
        self.assertEqual(session["agent"]["history"][0]["prompt"], self.data["prompt"])

    @mock.patch("runner.subprocess.Popen")
    def test_claude_starts_and_resumes_chat_with_tools_disabled(self, popen):
        proc = popen.return_value.__enter__.return_value
        proc.returncode = 0
        proc.communicate.return_value = (b"Hello", None)
        for resume in (False, True):
            reply = runner.invoke("claude", "Claude Code", "sid", "/tmp", "Hi", resume)
            self.assertEqual("Hello", reply)
            args = popen.call_args.args[0]
            self.assertEqual(args[-2:], ["--resume" if resume else "--session-id", "sid"])
            self.assertEqual("", args[args.index("--tools")+1])
            self.assertIn("--strict-mcp-config", args)
            self.assertEqual(b"Hi", proc.communicate.call_args.args[0])

    @mock.patch("runner.Thread")
    def test_turn_locks_are_independent_of_the_current_pose(self, thread):
        uid = self.studio.action("create", self.data)[1]["id"]
        for phase in ("active", "thinking", "working", "done"):
            row, = self.studio.merge([dict(id=uid,state=phase)], True)
            self.assertEqual(row["state"], "active" if phase == "done" else phase)
            self.assertEqual(self.studio.action("dismiss", dict(id=uid))[0], 409)
