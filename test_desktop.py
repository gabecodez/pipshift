"""These tests need only the standard library, even in a web-only checkout."""
import json
import socket
from http.client import HTTPConnection
import unittest
from unittest.mock import patch

import bridge
from desktop.runtime import LocalOffice, issue_link, local_page, office_running


class DesktopTest(unittest.TestCase):
    def patched(self, change):
        change.start()
        self.addCleanup(change.stop)

    def setUp(self):
        with socket.socket() as sock:
            sock.bind((bridge.HOST, 0))
            port = sock.getsockname()[1]
        self.patched(patch.object(bridge, "PORT", port))
        self.patched(patch.object(bridge, "LOCAL", f"http://{bridge.HOST}:{port}"))
        self.patched(patch.object(bridge, "ORIGINS", {bridge.LOCAL}))

    def test_window_owns_only_the_bridge_it_starts(self):
        with LocalOffice() as owner:
            self.assertTrue(owner.server.scan)
            self.assertTrue(office_running())
            with LocalOffice() as attached:
                self.assertIsNone(attached.server)
                self.assertEqual(attached.work(), (False, False))
            self.assertTrue(office_running())
            self.assertTrue(owner.thread.is_alive())
        self.assertFalse(owner.thread.is_alive())
        self.assertFalse(office_running())

    def test_busy_and_unsaved_chats_are_distinct(self):
        with LocalOffice() as owner:
            studio = owner.server.studio
            studio.sessions["fake"] = {"agent": {"state": "active"}}
            self.assertEqual(owner.work(), (True, True))
            studio.sessions["fake"]["agent"]["state"] = "done"
            self.assertEqual(owner.work(), (False, True))

    def test_manual_package_check_never_scans_or_launches(self):
        with LocalOffice(manual=True) as office:
            self.assertFalse(office.server.scan)
            self.assertIsNone(office.server.studio)
            self.assertTrue(office_running())

    def test_loopback_meeting_controls_do_not_grant_unrelated_actions(self):
        manager = dict(name="Worker", state="working", task="Review", progress=25)
        self.patched(patch.object(bridge, "agents", {}))
        self.patched(patch.object(bridge, "office", bridge.Office()))
        self.patched(patch.object(bridge, "discover", return_value=[dict(manager, id="reader", harness="Orca")]))
        headers = {"Sec-Fetch-Site": "same-origin", "X-Pipshift": "local",
                   "Content-Type": "application/json", "Origin": bridge.LOCAL}

        def post(data, meta):
            conn = HTTPConnection(bridge.HOST, bridge.PORT, timeout=5)
            try:
                conn.request("POST", "/actions", json.dumps(data), meta)
                response = conn.getresponse()
                return response.status, json.loads(response.read())
            finally:
                conn.close()

        with LocalOffice() as owner:
            owner.server.studio.sessions["author"] = {
                "agent": dict(manager, id="author", harness="Pi", state="active")}
            invite = dict(action="meet", id="author", invite=["reader"], venue="b")
            self.assertEqual(post(invite, {})[0], 401)
            self.assertEqual(post(dict(action="note", id="reader", text="test"), headers)[0], 403)
            self.assertEqual(post(invite, headers)[0], 409)
            self.assertEqual(post(dict(action="upgrades", upgrades={"extraRooms": True}), headers)[0], 200)
            status, result = post(invite, headers)
            self.assertEqual(status, 200)
            self.assertEqual(result["venue"], "b")
            self.assertEqual(post(dict(action="return", id="author", meeting=result["id"]), headers)[0], 200)
            self.assertEqual(bridge.office.activities, {})

    def test_port_conflict_is_reported_without_loading_unrelated_content(self):
        with socket.socket() as sock:
            sock.bind((bridge.HOST, bridge.PORT))
            with self.assertRaisesRegex(RuntimeError, "Cannot open"):
                with LocalOffice():
                    self.fail("Unexpected server")

    def test_report_can_only_open_the_project_issue_editor(self):
        url = "https://github.com/gabecodez/pipshift/issues/new?title=Flash&body=One%0ATwo%23"
        self.assertTrue(issue_link(url))
        for bad in (url.replace("github.com", "github.com.example"), url.replace("pipshift", "other"),
                    url.replace("https:", "http:"), url + "&labels=x", url + "&body=extra",
                    url + "#fragment", url + "x" * 2000, url.split("&")[0], url.split("One")[0]):
            self.assertFalse(issue_link(bad))

    def test_desktop_navigation_stays_inside_the_office(self):
        for url in [bridge.LOCAL, bridge.LOCAL + "/", bridge.LOCAL + "/?demo"]:
            self.assertTrue(local_page(url))
        for url in ["file:///etc/hosts", bridge.LOCAL + "/agents", bridge.LOCAL + "@other.test",
                    "https://example.org/", bridge.LOCAL + "/?token=example"]:
            self.assertFalse(local_page(url))
