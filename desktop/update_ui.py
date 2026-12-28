"""Desktop-only update UI. The browser supplies a version, never a path or command."""
import os
import shutil
import subprocess
import sys
from pathlib import Path

from PySide6.QtCore import QThread, Qt, Signal
from PySide6.QtWidgets import QMessageBox, QProgressDialog

from desktop import service
from desktop.installer import fresh_env
from desktop.updates import UpdateError, install_root, prepare


class Download(QThread):
    progress = Signal(str, int)

    def __init__(self, window, version):
        super().__init__(window)
        self.version = version
        self.stage = None
        self.problem = ""

    def run(self):
        try:
            self.stage = prepare(self.version, self.progress.emit)
        except UpdateError as error:
            self.problem = str(error)
        except Exception:
            self.problem = ("Couldn’t download or verify this release. Check your connection, free space "
                            "and folder permissions, then retry. Your installed copy is unchanged.")


def start(window, version):
    if window.download or window.installing:
        return
    if not window.office.server and not service.managed():
        QMessageBox.information(window, "Separate bridge",
            "Close the separately started bridge and reopen Pipshift before installing this update.")
        return
    if window.office.work()[0]:
        QMessageBox.information(window, "Agent busy", "Wait for the current reply before updating.")
        return

    progress = QProgressDialog("Preparing the update…", "", 0, 100, window)
    progress.setWindowTitle("Updating Pipshift")
    progress.setWindowModality(Qt.WindowModality.ApplicationModal)
    progress.setCancelButton(None)
    progress.setWindowFlag(Qt.WindowType.WindowCloseButtonHint, False)
    progress.setMinimumWidth(350)
    progress.show()
    job = window.download = Download(window, version)

    def display(text, value):
        progress.setLabelText(text)
        progress.setValue(value)

    def finish():
        progress.close()
        window.download = None
        job.deleteLater()
        if job.problem:
            QMessageBox.warning(window, "Update unavailable", job.problem)
            return
        try:
            commit(window, job.stage)
        finally:
            if not window.installing:
                shutil.rmtree(job.stage, ignore_errors=True)

    job.progress.connect(display)
    job.finished.connect(finish)
    job.start()


def commit(window, stage):
    status, connection = service.acquire(window.office, False)
    if status == "unsaved":
        if QMessageBox.question(window, "Restart and clear this office?",
                "Restarting clears in-memory chats, notes and registrations. Continue?",
                defaultButton=QMessageBox.StandardButton.No) != QMessageBox.StandardButton.Yes:
            return
        status, connection = service.acquire(window.office, True)
    if status != "ok":
        QMessageBox.information(window, "Update postponed",
            "An agent is busy or the local office changed. Check the office and retry when it is idle.")
        return
    try:
        helper = stage / ("PipshiftUpdater.exe" if os.name == "nt" else "PipshiftUpdater")
        # Keep the helper outside both application trees, including its cwd.
        subprocess.Popen([str(helper), str(install_root()), "service" if connection else "app"],
                         env=fresh_env(), cwd=stage, start_new_session=os.name != "nt")
        if connection:
            connection.sendall(b"C")
        window.installing = stage
        window.close()
    except OSError:
        if window.office.server:
            window.office.server.updating = False
        QMessageBox.warning(window, "Update postponed", "Couldn’t start the installer. Your copy is unchanged.")
    finally:
        if connection:
            connection.close()


def mark_ready():
    if len(sys.argv) == 3 and sys.argv[1] == "--updated":
        stage = Path(sys.argv[2])
        if stage.name.startswith(".pipshift-update-") and stage.parent == install_root().parent:
            (stage / "ready").touch()
