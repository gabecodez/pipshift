"""Coordinate a packaged Linux user service without adding an HTTP update API."""
import os
from pathlib import Path
import secrets
import socket
import subprocess
import sys
import threading

import bridge
from desktop.installer import fresh_env


def reserve(server, confirm):
    """Hold the same lock used by incoming turns, through the write barrier."""
    with bridge.lock:
        studio = server.studio
        if getattr(server, "updating", False):
            return "busy"
        if studio and any(s["agent"]["state"] == "active" for s in studio.sessions.values()):
            return "busy"
        if not confirm and (bridge.agents or bridge.office.notes or
                            (studio and (studio.sessions or studio.notes))):
            return "unsaved"
        server.updating = True
        return "ok"


def address():
    return str(Path(os.environ["XDG_RUNTIME_DIR"]) / "pipshift-office.sock")


def managed():
    if sys.platform != "linux" or not os.getenv("XDG_RUNTIME_DIR"):
        return False
    try:
        pid = subprocess.check_output(
            ["/usr/bin/systemctl", "--user", "show", "pipshift.service", "-p", "MainPID", "--value"],
            env=fresh_env(), text=True, timeout=4).strip()
        return (pid.isdigit() and Path(address()).is_socket()
                and Path("/proc", pid, "exe").resolve() == Path(sys.executable).resolve())
    except (OSError, subprocess.SubprocessError):
        return False


def acquire(office, confirm):
    if office.server:
        return reserve(office.server, confirm), None
    if not managed():
        return "separate", None
    client = socket.socket(socket.AF_UNIX)
    try:
        client.settimeout(5)
        client.connect(address())
        client.sendall(b"Y" if confirm else b"N")
        status = client.recv(32).decode()
        if status == "ok":
            return status, client
        client.close()
        return status, None
    except OSError:
        client.close()
        return "separate", None


def listen(server, sock):
    while True:
        conn, _ = sock.accept()
        with conn:
            held = False
            try:
                conn.settimeout(5)
                request = conn.recv(1)
                if request not in (b"N", b"Y"):
                    continue
                status = reserve(server, request == b"Y")
                held = status == "ok"
                conn.sendall(status.encode())
                if held:
                    conn.settimeout(90)
                    if conn.recv(1) == b"C":
                        # The helper will restart this unit. Release on timeout
                        # if the helper was unable to restart the service.
                        threading.Event().wait(90)
            except OSError:
                pass
            finally:
                if held:
                    with bridge.lock:
                        server.updating = False


def serve():
    token = os.getenv("PIPSHIFT_TOKEN") or os.getenv("CLUB_TOKEN") or secrets.token_urlsafe(32)
    with bridge.create_server(token, scan=True, launch=True) as server, socket.socket(socket.AF_UNIX) as sock:
        path = Path(address())
        if path.is_socket():
            path.unlink()
        sock.bind(str(path))
        path.chmod(0o600)
        sock.listen(1)
        threading.Thread(target=listen, args=(server, sock), daemon=True).start()
        server.serve_forever()
