"""Exercise staging with a real release archive and a disposable signing key."""
import base64
import hashlib
import json
import os
from pathlib import Path
import platform
import shutil
import subprocess
import sys
import tempfile
from unittest.mock import patch

from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from desktop import updates
from desktop.installer import app_binary


def main():
    name = updates.package_name(sys.platform, platform.machine())
    version = json.loads((ROOT / "package.json").read_text())["version"]
    package = ROOT / "dist" / name
    with package.open("rb") as stream:
        checksum = hashlib.file_digest(stream, "sha256").hexdigest()
    key = Ed25519PrivateKey.generate()
    public = key.public_key().public_bytes(Encoding.Raw, PublicFormat.Raw)
    raw = json.dumps(dict(version=version, files={name: checksum})).encode()
    signed = dict(payload=base64.b64encode(raw), signature=base64.b64encode(key.sign(raw)))
    with tempfile.TemporaryDirectory(dir=ROOT / "build") as folder:
        temp = Path(folder)
        root = temp / "Test Office"
        root.mkdir()
        (root / "desktop").mkdir()
        (root / "installer").mkdir()
        (root / "desktop/update.pub").write_text(public.hex())
        (root / "package.json").write_text('{"version":"0.0.0"}')
        helper = "PipshiftUpdater" + (".exe" if os.name == "nt" else "")
        shutil.copy2(ROOT / "dist" / helper, root / "installer" / helper)

        def local(url):
            assert url.endswith("/" + name)
            stream = package.open("rb")
            stream.headers = {"Content-Length": package.stat().st_size}
            return stream

        with patch.object(updates, "ROOT", root), patch.object(updates, "install_root", return_value=root), \
                patch.object(updates, "metadata", side_effect=[{"tag_name": "v" + version}, signed]), \
                patch.object(updates, "open_release", side_effect=local):
            stage = updates.prepare(version, lambda *_: None)
        print("Verified, staged and preflighted", name)
        if sys.platform == "linux":
            # Exercise the real helper without a display or a real installation.
            old = app_binary(root)
            old.write_text("#!/bin/sh\nexit 1\n")
            old.chmod(0o755)
            new = app_binary(stage / "unpacked/Pipshift")
            new.unlink()
            new.write_text('#!/bin/sh\ntouch "$2/ready"\n')
            new.chmod(0o755)
            (stage / "commit").touch()
            subprocess.run([str(stage / helper), str(root), "app"], cwd=stage, timeout=90, check=True)
            assert (stage / "ready").is_file() and (stage / "previous/Pipshift").is_file()
            print("Verified frozen swap and restart handshake")


if __name__ == "__main__":
    main()
