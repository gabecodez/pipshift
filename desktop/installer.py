"""Small, separately frozen helper. Run from staging so Windows can unlock the app."""
from contextlib import suppress
import os
from pathlib import Path
import subprocess
import sys
import time


def app_binary(root):
    if sys.platform == "darwin":
        return root / "Contents/MacOS/Pipshift"
    return root / ("Pipshift.exe" if os.name == "nt" else "Pipshift")


def fresh_env():
    env = {**os.environ, "PYINSTALLER_RESET_ENVIRONMENT": "1"}
    for var in ("LD_LIBRARY_PATH", "LIBPATH"):
        env.pop(var, None)
        if var + "_ORIG" in env:
            env[var] = env[var + "_ORIG"]
    for var in ("QT_PLUGIN_PATH", "QT_QPA_PLATFORM_PLUGIN_PATH", "QML2_IMPORT_PATH",
                "QTWEBENGINEPROCESS_PATH", "QTWEBENGINE_RESOURCES_PATH", "QTWEBENGINE_LOCALES_PATH"):
        env.pop(var, None)
    return env


def launch(root, *args):
    return subprocess.Popen([str(app_binary(root)), *args], cwd=root.parent, env=fresh_env())


def restart_service():
    subprocess.run(["/usr/bin/systemctl", "--user", "restart", "pipshift.service"],
                   check=True, timeout=40, env=fresh_env())
    # Type=simple reports start before the HTTP listener is ready.
    from http.client import HTTPConnection
    for _ in range(100):
        conn = HTTPConnection("127.0.0.1", 8765, timeout=1)
        try:
            conn.request("GET", "/office.html")
            if conn.getresponse().status == 200:
                return
        except OSError:
            pass
        finally:
            conn.close()
        time.sleep(.2)
    raise RuntimeError("Office service did not restart")


def move(src, dest):
    # Qt WebEngine helper processes sometimes hold files briefly after exit.
    for attempt in range(100):
        try:
            src.rename(dest)
            return
        except PermissionError:
            if attempt == 99:
                raise
            time.sleep(.2)


def replace(root, stage, managed):
    backup = stage / "previous"
    incoming = stage / "unpacked" / ("Pipshift.app" if sys.platform == "darwin" else "Pipshift")
    child = None
    try:
        move(root, backup)
        move(incoming, root)
        if managed:
            restart_service()
        child = launch(root, "--updated", str(stage))
        for _ in range(300):
            if (stage / "ready").is_file():
                return True
            if child.poll() is not None:
                break
            time.sleep(.2)
        raise RuntimeError("New office did not start")
    except Exception as error:
        with suppress(OSError):
            (stage / "failure.txt").write_text(str(error), encoding="utf-8")
        if child and child.poll() is None:
            child.terminate()
            child.wait(timeout=20)
        if backup.exists():
            if root.exists():
                move(root, stage / "failed")
            move(backup, root)
        if managed:
            restart_service()
        launch(root, "--update-failed")
        return False


def main():
    if sys.argv[1:] == ["--check-helper"]:
        return 0
    stage = Path(sys.executable).resolve().parent
    if not stage.name.startswith(".pipshift-update-") or len(sys.argv) != 3:
        return 2
    root = Path(sys.argv[1])
    if root.parent != stage.parent or not app_binary(root).is_file():
        return 2
    # Wait for the owner to close the bridge and Qt to release its files.
    for _ in range(300):
        if (stage / "commit").is_file():
            time.sleep(1)
            return 0 if replace(root, stage, sys.argv[2] == "service") else 1
        time.sleep(.2)
    return 2


if __name__ == "__main__":
    sys.exit(main())
