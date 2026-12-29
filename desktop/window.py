"""Native window around the shared office. No Python objects are exposed to JavaScript."""
from PySide6.QtCore import QEvent, QTimer, QUrl, Qt
from PySide6.QtGui import QDesktopServices, QIcon, QKeySequence
from PySide6.QtWebEngineCore import QWebEnginePage, QWebEnginePermission, QWebEngineProfile, QWebEngineSettings
from PySide6.QtWebEngineWidgets import QWebEngineView
from PySide6.QtWidgets import QApplication, QMainWindow, QMessageBox

import re
import sys
import bridge
from desktop import update_ui
from desktop.graphics import configure
from desktop.updates import CLICK
from desktop.runtime import LocalOffice, issue_link, local_page

GUIDE = "https://github.com/gabecodez/pipshift"


def external(url):
    # Only the project's fixed help links may leave the sandboxed web view.
    if url.toString().split("#", 1)[0] in (GUIDE, GUIDE + "/releases/latest"):
        QDesktopServices.openUrl(url)


class Page(QWebEnginePage):
    def acceptNavigationRequest(self, url, kind, main_frame):
        if main_frame and local_page(url.toString()):
            return True
        if main_frame and kind == self.NavigationType.NavigationTypeLinkClicked:
            external(url)
        return False


class Window(QMainWindow):
    def __init__(self, office, profile, smoke, graphics):
        super().__init__()
        self.office = office
        self.smoke = smoke
        self.graphics = graphics
        self.download = self.installing = None
        self.setWindowTitle("Pipshift")
        self.resize(1180, 820)
        self.setMinimumSize(560, 420)
        self.view = QWebEngineView(self)
        self.page = Page(profile, self.view)
        self.page.settings().setAttribute(QWebEngineSettings.WebAttribute.PlaybackRequiresUserGesture, False)
        self.view.setPage(self.page)
        self.setCentralWidget(self.view)
        self.page.newWindowRequested.connect(self.open_link)
        self.page.permissionRequested.connect(self.permission)
        self.view.loadFinished.connect(self.loaded)
        self.menu()
        self.view.setUrl(QUrl(bridge.LOCAL + "/"))

    def menu(self):
        office = self.menuBar().addMenu("&Office")
        office.addAction("Local office", QKeySequence("Ctrl+L"), self.home)
        office.addAction("Demo office", lambda: self.view.setUrl(QUrl(bridge.LOCAL + "/?demo")))
        office.addAction("Open in browser", lambda: QDesktopServices.openUrl(QUrl(bridge.LOCAL + "/")))
        office.addSeparator()
        office.addAction("Quit Pipshift", QKeySequence.StandardKey.Quit, self.close)
        view = self.menuBar().addMenu("&View")
        view.addAction("Reload", QKeySequence.StandardKey.Refresh, self.view.reload)
        view.addAction("Full screen", QKeySequence("F11"), self.fullscreen)
        pin = view.addAction("Always on top")
        pin.setCheckable(True)
        pin.toggled.connect(self.pin)
        if self.graphics:
            mode = view.addAction("Graphics compatibility mode (after restart)")
            mode.setCheckable(True)
            mode.setChecked(self.graphics.enabled)
            mode.toggled.connect(self.graphics.save)
        help_menu = self.menuBar().addMenu("&Help")
        help_menu.addAction("Setup guide", lambda: external(QUrl(GUIDE + "#start-your-office")))
        help_menu.addAction("Check for updates", lambda: self.page.runJavaScript(
            "window.dispatchEvent(new Event('pipshift-check-updates'))"))
        help_menu.addAction("About Pipshift", self.about)
        help_menu.addAction("About Qt", QApplication.aboutQt)

    def home(self):
        self.view.setUrl(QUrl(bridge.LOCAL + "/"))

    def fullscreen(self):
        self.showNormal() if self.isFullScreen() else self.showFullScreen()

    def pin(self, enabled):
        self.setWindowFlag(Qt.WindowType.WindowStaysOnTopHint, enabled)
        self.show()

    def about(self):
        owner = "Started by this window" if self.office.server else "Shared with another local office"
        QMessageBox.about(self, "About Pipshift",
                          f"Pipshift · A harness for your harnesses\n\n{owner}\n{bridge.LOCAL}\n\n"
                          "Open source · MIT license\nBuilt with PySide6 and Qt WebEngine.")

    def open_link(self, request):
        if request.isUserInitiated():
            url = request.requestedUrl()
            if (getattr(sys, "frozen", False) and local_page(self.page.url().toString())
                    and re.fullmatch(re.escape(CLICK) + r"[0-9]{1,9}\.[0-9]{1,9}\.[0-9]{1,9}", url.toString())):
                update_ui.start(self, url.toString()[len(CLICK):])
            elif local_page(url.toString()):
                self.home()
            elif local_page(self.page.url().toString()) and issue_link(bytes(url.toEncoded()).decode("ascii")):
                QDesktopServices.openUrl(url)
            else:
                external(url)

    def permission(self, request):
        if (request.permissionType() == QWebEnginePermission.PermissionType.MediaAudioCapture
                and local_page(request.origin().toString())
                and QMessageBox.question(self, "Microphone", "Allow Pipshift to use your microphone?",
                                         defaultButton=QMessageBox.StandardButton.No)
                == QMessageBox.StandardButton.Yes):
            request.grant()
        else:
            request.deny()

    def loaded(self, ok):
        if not ok:
            self.failed()
            return
        self.page.runJavaScript("""
            Boolean(document.querySelector('#world')?.getContext('webgl2')
              && document.querySelector('#agents svg')
              && document.querySelector('#labels .tag'))
        """, self.checked)

    def checked(self, ready):
        if not ready:
            self.failed()
        elif self.smoke:
            QApplication.exit(0)
        else:
            if self.graphics:
                self.graphics.ready()
            update_ui.mark_ready()

    def failed(self):
        if self.smoke:
            QApplication.exit(1)
            return
        QMessageBox.warning(self, "Office unavailable",
            "Pipshift couldn't render the office. Check the local bridge and WebGL 2 support. "
            "You can also choose Office → Open in browser.")

    def closeEvent(self, event):
        if self.download:
            event.ignore()
            return
        if self.installing:
            event.accept()
            return
        running, unsaved = self.office.work()
        if running:
            QMessageBox.information(self, "Agent busy",
                                    "A local chat is working. Minimize the window or wait for its reply before quitting.")
            event.ignore()
        elif unsaved and QMessageBox.question(
            self, "Close this office?",
            "Quitting stops this office and clears its in-memory chats, notes and registrations. Quit?",
            defaultButton=QMessageBox.StandardButton.No,
        ) != QMessageBox.StandardButton.Yes:
            event.ignore()
        else:
            event.accept()


def run(smoke=False):
    graphics = configure(smoke)
    app = QApplication(["Pipshift"])
    app.setApplicationName("Pipshift")
    app.setDesktopFileName("pipshift")
    icon = bridge.ASSETS / "icon.png"
    app.setWindowIcon(QIcon(str(icon if icon.is_file() else bridge.ASSETS / "logo.svg")))
    profile = QWebEngineProfile() if smoke else QWebEngineProfile("Pipshift")
    if getattr(sys, "frozen", False):
        profile.setHttpUserAgent(profile.httpUserAgent() + " PipshiftDesktop/1")
    else:
        profile.setHttpUserAgent(profile.httpUserAgent() + " PipshiftLocal/1")
    profile.setPersistentPermissionsPolicy(QWebEngineProfile.PersistentPermissionsPolicy.AskEveryTime)
    profile.downloadRequested.connect(lambda download: download.cancel())
    try:
        with LocalOffice(manual=smoke) as office:
            window = Window(office, profile, smoke, graphics)
            if smoke:
                QTimer.singleShot(30000, lambda: app.exit(2))
            window.show()
            if "--update-failed" in sys.argv:
                QMessageBox.warning(window, "Update rolled back",
                    "The new version couldn’t start. Pipshift restored the previous copy.")
            code = app.exec()
            stage = window.installing
            window.deleteLater()
            app.sendPostedEvents(None, QEvent.Type.DeferredDelete)
        if stage:
            (stage / "commit").touch()
        return code
    except RuntimeError as error:
        if not smoke:
            QMessageBox.critical(None, "Pipshift", str(error))
        return 1
