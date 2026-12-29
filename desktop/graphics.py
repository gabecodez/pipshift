"""Optional Windows workaround for Qt WebEngine D3D11 flicker (QTBUG-123181)."""
import sys


class Graphics:
    key = "graphics/useOpenGL"

    def __init__(self, settings):
        self.settings = settings
        self.enabled = settings.value(self.key, False, type=bool)
        self.trying = self.enabled

    def save(self, enabled):
        self.trying = False
        self.settings.setValue(self.key, enabled)
        self.settings.sync()

    def ready(self):
        if self.trying:
            self.save(True)

    def start(self):
        if not self.enabled:
            return
        # Leave the default renderer selected if this driver crashes on startup.
        self.settings.remove(self.key)
        self.settings.sync()
        from PySide6.QtQuick import QQuickWindow, QSGRendererInterface
        QQuickWindow.setGraphicsApi(QSGRendererInterface.GraphicsApi.OpenGL)


def configure(smoke):
    if sys.platform != "win32" or smoke:
        return None
    from PySide6.QtCore import QSettings
    graphics = Graphics(QSettings("Pipshift", "Pipshift"))
    graphics.start()
    return graphics
