"""Updater tests use disposable directories, synthetic offices and ephemeral keys."""
import base64
import hashlib
import io
import json
from pathlib import Path
from types import SimpleNamespace
import tarfile
import tempfile
import unittest
from unittest.mock import patch, Mock
from zipfile import ZipFile

from desktop import updates, installer, service

try:
    from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
    from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat
except ImportError:
    Ed25519PrivateKey = None


class UpdateTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name)

    def test_only_a_dedicated_application_directory_can_be_swapped(self):
        root = self.base / "Test.app"
        binary = installer.app_binary(root)
        binary.parent.mkdir(parents=True)
        binary.touch()
        (root / "_internal").mkdir()
        with patch.object(updates.sys, "executable", str(binary)), \
                patch.object(updates.sys, "frozen", True, create=True):
            self.assertEqual(updates.install_root(), root.resolve())
            if installer.sys.platform != "darwin":
                (root / "personal.txt").touch()
                with self.assertRaises(updates.UpdateError):
                    updates.install_root()

    def test_platforms_and_versions(self):
        for system, cpu, expected in (
            ("darwin", "arm64", "macOS-arm64.zip"), ("darwin", "x86_64", "macOS-x64.zip"),
            ("linux", "x86_64", "Linux-x64.tar.gz"), ("win32", "AMD64", "Windows-x64.zip")
        ):
            self.assertEqual(updates.package_name(system, cpu), "Pipshift-" + expected)
        with self.assertRaises(updates.UpdateError):
            updates.package_name("linux", "arm64")
        for bad in ("1.02.0", "1.1.1-beta", "v1.1.0", "../1.2.3", None):
            with self.assertRaises(updates.UpdateError):
                updates.version_tuple(bad)

    def test_rejects_downgrades_and_release_changes_before_downloading(self):
        with patch.object(updates, "install_root", return_value=self.base), \
                patch.object(updates, "metadata", return_value={"tag_name": "v1.0.0"}) as api:
            with self.assertRaises(updates.UpdateError):
                updates.prepare("0.0.1", Mock())
            api.assert_not_called()
            with self.assertRaises(updates.UpdateError):
                updates.prepare("99.0.0", Mock())
            api.assert_called_once_with(updates.API)

    @unittest.skipUnless(Ed25519PrivateKey, "install desktop requirements for signature tests")
    def test_signature_binds_package_version_and_checksum(self):
        key = Ed25519PrivateKey.generate()
        public = key.public_key().public_bytes(Encoding.Raw, PublicFormat.Raw)
        raw = json.dumps({"version": "1.0.0", "files": {"A": "1" * 64}}).encode()
        encode = lambda data: base64.b64encode(data).decode()
        signed = {"payload": encode(raw), "signature": encode(key.sign(raw))}
        self.assertEqual(updates.verified_digest(signed, public, "1.0.0", "A"), "1" * 64)
        for version, asset, env in (
            ("0.0.1", "A", signed), ("1.0.0", "B", signed),
            ("1.0.0", "A", {**signed, "payload": encode(raw + b" ")}),
            ("1.0.0", "A", {**signed, "signature": "!"}), ("1.0.0", "A", {})
        ):
            with self.assertRaises(updates.UpdateError):
                updates.verified_digest(env, public, version, asset)

    def test_download_is_checked_before_unpacking(self):
        for idx, (data, size, success) in enumerate(((b"app", 3, True), (b"bad", 3, False), (b"app", 4, False))):
            stream = io.BytesIO(data)
            stream.headers = {"Content-Length": size}
            dest = self.base / str(idx)
            digest = hashlib.sha256(b"app").hexdigest()
            with patch.object(updates, "open_release", return_value=stream):
                if success:
                    updates.download("test", dest, digest, Mock())
                    self.assertEqual(dest.read_bytes(), data)
                else:
                    with self.assertRaises(updates.UpdateError):
                        updates.download("test", dest, digest, Mock())

    def test_archive_paths_cannot_leave_staging(self):
        archive = self.base / "bad.zip"
        with ZipFile(archive, "w") as bundle:
            bundle.writestr("../outside", "bad")
        with self.assertRaises(updates.UpdateError):
            updates.unpack(archive, self.base / "zip", archive.name)
        archive = self.base / "bad.tar.gz"
        with tarfile.open(archive, "w:gz") as bundle:
            member = tarfile.TarInfo("Pipshift/link")
            member.type = tarfile.SYMTYPE
            member.linkname = "../../outside"
            bundle.addfile(member)
        with self.assertRaises((tarfile.TarError, TypeError)):
            updates.unpack(archive, self.base / "linux", archive.name)
        self.assertFalse((self.base / "outside").exists())

    def test_busy_and_unsaved_sessions_require_attention(self):
        desk = {"agent": {"state": "active"}}
        server = SimpleNamespace(studio=SimpleNamespace(sessions={"a": desk}, notes=[]))
        self.assertEqual(service.reserve(server, True), "busy")
        desk["agent"]["state"] = "done"
        self.assertEqual(service.reserve(server, False), "unsaved")
        self.assertEqual(service.reserve(server, True), "ok")
        self.assertTrue(server.updating)
        self.assertEqual(service.reserve(server, True), "busy")

    def install(self, success, managed):
        stage = self.base / ".pipshift-update-test"
        root = self.base / "My Office"
        incoming = stage / "unpacked" / ("Pipshift.app" if installer.sys.platform == "darwin" else "Pipshift")
        for folder, text in ((root, "old"), (incoming, "new")):
            folder.mkdir(parents=True)
            (folder / "version").write_text(text)
        def simulate(path, flag, *args):
            if flag == "--updated":
                self.assertEqual((path / "version").read_text(), "new")
                if success:
                    (stage / "ready").touch()
            return Mock(**{"poll.return_value": 1})
        with patch.object(installer, "launch", side_effect=simulate) as launch, \
                patch.object(installer, "restart_service") as restart:
            self.assertEqual(installer.replace(root, stage, managed), success)
            self.assertEqual((root / "version").read_text(), "new" if success else "old")
            self.assertEqual(launch.call_count, 1 if success else 2)
            self.assertEqual(restart.call_count, (1 if success else 2) if managed else 0)
            if success:
                self.assertEqual((stage / "previous/version").read_text(), "old")
            else:
                launch.assert_called_with(root, "--update-failed")

    def test_installs_and_waits_for_new_window(self):
        self.install(True, False)

    def test_rolls_back_on_startup_failure_and_restores_service(self):
        self.install(False, True)
