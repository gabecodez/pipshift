"""Download only signed desktop releases. All paths and URLs are selected here."""
import base64
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import platform
import re
import shutil
import ssl
import stat
import subprocess
import sys
import tarfile
import tempfile
from urllib.parse import urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, HTTPSHandler, Request
from zipfile import ZipFile

from desktop.installer import app_binary, fresh_env

REPO = "https://github.com/gabecodez/pipshift/releases"
CLICK = REPO + "/latest#install-"
API = "https://api.github.com/repos/gabecodez/pipshift/releases/latest"
ROOT = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parents[1]))
MAX_BYTES = 768 * 1024**2


class UpdateError(Exception):
    pass


def version_tuple(text):
    if not isinstance(text, str) or not re.fullmatch(r"(?:0|[1-9][0-9]{0,8})(?:\.(?:0|[1-9][0-9]{0,8})){2}", text):
        raise UpdateError("Invalid release version.")
    return tuple(map(int, text.split(".")))


def package_name(system, machine):
    cpu = machine.lower()
    if cpu in ("amd64", "x86_64"):
        cpu = "x64"
    if cpu == "aarch64":
        cpu = "arm64"
    suffix = {("darwin", "arm64"): "macOS-arm64.zip", ("darwin", "x64"): "macOS-x64.zip",
              ("linux", "x64"): "Linux-x64.tar.gz", ("win32", "x64"): "Windows-x64.zip"}
    if (system, cpu) not in suffix:
        raise UpdateError("No desktop update is available for this processor.")
    return "Pipshift-" + suffix[system, cpu]


def install_root():
    exe = Path(sys.executable).resolve()
    root = exe.parents[2] if sys.platform == "darwin" else exe.parent
    if not getattr(sys, "frozen", False) or app_binary(root) != exe:
        raise UpdateError("Install a packaged copy of Pipshift first.")
    # Swapping a directory must never move unrelated files if somebody
    # extracted the program directly into their home or Downloads folder.
    if sys.platform == "darwin":
        dedicated = root.suffix == ".app" and (root / "Contents").is_dir()
    else:
        allowed = {exe.name, "_internal", "desktop.ini", ".DS_Store"}
        dedicated = (root / "_internal").is_dir() and all(p.name in allowed for p in root.iterdir())
    if not dedicated or root == Path.home():
        raise UpdateError("Move Pipshift into its own folder before installing updates.")
    return root


class ReleaseRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        url = urlsplit(newurl)
        if url.scheme != "https" or url.netloc not in (
            "github.com", "release-assets.githubusercontent.com", "objects.githubusercontent.com"
        ):
            raise UpdateError("Unexpected download host.")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def open_release(url):
    import certifi
    ctx = ssl.create_default_context(cafile=certifi.where())
    opener = build_opener(ReleaseRedirect(), HTTPSHandler(context=ctx))
    return opener.open(Request(url, headers={"User-Agent": "Pipshift-Desktop"}), timeout=40)


def metadata(url):
    with open_release(url) as response:
        data = response.read(256 * 1024 + 1)
    if len(data) > 256 * 1024:
        raise UpdateError("Release information is too large.")
    return json.loads(data)


def verified_digest(envelope, key, version, filename):
    from cryptography.exceptions import InvalidSignature
    from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey
    try:
        raw = base64.b64decode(envelope["payload"], validate=True)
        sig = base64.b64decode(envelope["signature"], validate=True)
        Ed25519PublicKey.from_public_bytes(key).verify(sig, raw)
        signed = json.loads(raw)
        digest = signed["files"][filename]
        if signed["version"] == version and re.fullmatch("[0-9a-f]{64}", digest):
            return digest
    except (KeyError, ValueError, TypeError, InvalidSignature):
        pass
    raise UpdateError("The update signature could not be verified. Your copy is unchanged.")


def download(url, path, expected, report):
    digest = hashlib.sha256()
    with open_release(url) as response, path.open("xb") as output:
        size = int(response.headers.get("Content-Length", 0))
        count = 0
        while chunk := response.read(1024**2):
            count += len(chunk)
            if max(count, size) > MAX_BYTES:
                raise UpdateError("The download exceeds the package limit.")
            digest.update(chunk)
            output.write(chunk)
            report(f"Downloading {count // 1024**2} MB", min(89, count * 90 // size) if size else 0)
    if (size and size != count) or digest.hexdigest() != expected:
        raise UpdateError("The package did not match its signed checksum. Please retry.")


def unpack(archive, dest, filename):
    dest.mkdir()
    if filename.endswith(".tar.gz"):
        with tarfile.open(archive, "r:gz") as bundle:
            # PyInstaller relies on internal relative symlinks on Linux.
            bundle.extractall(dest, filter="data")
    else:
        with ZipFile(archive) as bundle:
            for entry in bundle.infolist():
                name = PurePosixPath(entry.filename)
                if (name.is_absolute() or ".." in name.parts or "\\" in entry.filename
                        or ":" in entry.filename):
                    raise UpdateError("Invalid archive path.")
                if stat.S_ISLNK(entry.external_attr >> 16):
                    # macOS frameworks contain links to adjacent versions.
                    target = (dest / name.parent / os.fsdecode(bundle.read(entry))).resolve()
                    if not target.is_relative_to(dest.resolve()):
                        raise UpdateError("Invalid archive link.")
            if sys.platform == "darwin":
                subprocess.run(["/usr/bin/ditto", "-x", "-k", str(archive), str(dest)],
                               check=True, timeout=180, env=fresh_env())
            else:
                bundle.extractall(dest)
    payload = dest / ("Pipshift.app" if sys.platform == "darwin" else "Pipshift")
    binary = app_binary(payload)
    if (payload.is_symlink() or not binary.is_file() or binary.is_symlink()
            or not binary.resolve().is_relative_to(payload.resolve())):
        raise UpdateError("The archive is missing the expected application.")
    return payload


def prepare(version, report):
    root = install_root()
    current = json.loads((ROOT / "package.json").read_text())["version"]
    if version_tuple(version) <= version_tuple(current):
        raise UpdateError("This copy is already up to date.")
    filename = package_name(sys.platform, platform.machine())
    report("Checking the release signature…", 0)
    latest = metadata(API)
    if latest.get("draft") or latest.get("prerelease") or latest.get("tag_name") != "v" + version:
        raise UpdateError("The latest release has changed. Check for updates again.")
    base = REPO + "/download/v" + version + "/"
    key = bytes.fromhex((ROOT / "desktop/update.pub").read_text().strip())
    digest = verified_digest(metadata(base + "update.json"), key, version, filename)
    if shutil.disk_usage(root.parent).free < 2 * 1024**3:
        raise UpdateError("Free at least 2 GB beside Pipshift before updating.")
    try:
        stage = Path(tempfile.mkdtemp(prefix=".pipshift-update-", dir=root.parent))
    except PermissionError as exc:
        raise UpdateError("Move Pipshift into a folder you can write to before updating.") from exc
    try:
        archive = stage / filename
        download(base + filename, archive, digest, report)
        report("Unpacking the verified application…", 90)
        payload = unpack(archive, stage / "unpacked", filename)
        archive.unlink()
        report("Testing the new application…", 96)
        subprocess.run([str(app_binary(payload)), "--check-package", version], cwd=stage,
                       check=True, timeout=90, env=fresh_env())
        helper = "PipshiftUpdater" + (".exe" if os.name == "nt" else "")
        shutil.copy2(ROOT / "installer" / helper, stage / helper)
        subprocess.run([str(stage / helper), "--check-helper"], check=True, timeout=45,
                       cwd=stage, env=fresh_env())
        return stage
    except BaseException:
        shutil.rmtree(stage, ignore_errors=True)
        raise
