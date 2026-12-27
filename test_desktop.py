"""These tests need only the standard library, even in a web-only checkout."""
import socket
import unittest
from unittest.mock import patch

import bridge
from desktop.runtime import LocalOffice, local_page, office_running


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

    def test_port_conflict_is_reported_without_loading_unrelated_content(self):
        with socket.socket() as sock:
            sock.bind((bridge.HOST, bridge.PORT))
            with self.assertRaisesRegex(RuntimeError, "Cannot open"):
                with LocalOffice():
                    self.fail("Unexpected server")

    def test_desktop_navigation_stays_inside_the_office(self):
        for url in [bridge.LOCAL, bridge.LOCAL + "/", bridge.LOCAL + "/?demo"]:
            self.assertTrue(local_page(url))
        for url in ["file:///etc/hosts", bridge.LOCAL + "/agents", bridge.LOCAL + "@other.test",
                    "https://example.org/", bridge.LOCAL + "/?token=example"]:
            self.assertFalse(local_page(url))
