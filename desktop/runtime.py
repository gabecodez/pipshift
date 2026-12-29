"""Run the same loopback office as the CLI, or share one already running."""
from http.client import HTTPConnection, HTTPException
from pathlib import Path
import os
import secrets
import sys
from threading import Thread
from urllib.parse import parse_qsl, urlsplit

import bridge


def issue_link(url):
    """Only accept the public issue composer for this repository."""
    if (len(url) > 2000 or not url.startswith("https://github.com/gabecodez/pipshift/issues/new?")
            or "#" in url):
        return False
    fields = parse_qsl(urlsplit(url).query, keep_blank_values=True)
    return [key for key, _ in fields] == ["title", "body"] and all(value.strip() for _, value in fields)


def office_running():
    """An occupied port must not silently turn into an unrelated desktop page."""
    connection = HTTPConnection(bridge.HOST, bridge.PORT, timeout=3)
    try:
        for name in ("office.html", "club.js"):
            expected = (bridge.ASSETS / name).read_bytes()
            connection.request("GET", "/" + name)
            response = connection.getresponse()
            if response.status != 200 or response.read(len(expected) + 1) != expected:
                return False
        return True
    except (OSError, HTTPException):
        return False
    finally:
        connection.close()


class LocalOffice:
    """Only stop a server started by this process. Attached sessions outlive the window."""

    def __init__(self, manual=False):
        self.server = None
        self.manual = manual

    def __enter__(self):
        try:
            self.server = bridge.create_server(
                secrets.token_urlsafe(32), scan=not self.manual, launch=not self.manual
            )
        except OSError as error:
            if not office_running():
                raise RuntimeError(
                    f"Cannot open {bridge.LOCAL}. Another app or an older Pipshift bridge "
                    "may be using the port. Close it or update it before trying again."
                ) from error
            return self
        self.thread = Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        return self

    def __exit__(self, *_):
        if self.server:
            self.server.shutdown()
            self.thread.join()
            self.server.server_close()

    def work(self):
        """Return whether the owned office has a running turn or unsaved data."""
        if not self.server or not self.server.studio:
            return False, False
        studio = self.server.studio
        with bridge.lock:
            running = any(s["agent"]["state"] == "active" for s in studio.sessions.values())
            saved = bool(studio.sessions or studio.notes or bridge.agents or bridge.office.notes)
            return running, saved


def prepare_path():
    """GUI launchers often omit Homebrew and per-user CLI folders."""
    home = Path.home()
    extras = [home / ".local/bin", home / ".opencode/bin", home / ".npm-global/bin"]
    if sys.platform == "win32":
        if os.getenv("APPDATA"):
            extras.append(Path(os.environ["APPDATA"]) / "npm")
    else:
        extras.extend([Path("/opt/homebrew/bin"), Path("/usr/local/bin")])
    current = os.environ.get("PATH", "").split(os.pathsep)
    os.environ["PATH"] = os.pathsep.join(dict.fromkeys(
        [p for p in current if p] + [str(p) for p in extras if p.is_dir()]
    ))


def local_page(url):
    parts = urlsplit(url)
    return (parts.scheme == "http" and parts.netloc == f"{bridge.HOST}:{bridge.PORT}"
            and parts.path in ("", "/", "/office.html") and parts.query in ("", "demo"))
