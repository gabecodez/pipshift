"""Check Windows graphics preferences without a desktop or a real registry."""
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import Mock, patch

from desktop.graphics import Graphics, configure


class NativeGraphicsTest(unittest.TestCase):
    @unittest.skipUnless(sys.platform == "win32", "Windows graphics backend")
    def test_select_opengl_before_the_first_window(self):
        try:
            from PySide6.QtCore import QSettings
            from PySide6.QtQuick import QQuickWindow, QSGRendererInterface
        except ImportError:
            self.skipTest("Desktop dependencies unavailable")
        default = QQuickWindow.graphicsApi()
        self.addCleanup(QQuickWindow.setGraphicsApi, default)
        with TemporaryDirectory() as folder:
            settings = QSettings(folder + "/test.ini", QSettings.Format.IniFormat)
            Graphics(settings).save(True)
            graphics = Graphics(settings)
            graphics.start()
            self.assertEqual(QQuickWindow.graphicsApi(), QSGRendererInterface.GraphicsApi.OpenGL)
            self.assertFalse(Graphics(settings).enabled)
            graphics.ready()
            self.assertTrue(Graphics(settings).enabled)


class GraphicsTest(unittest.TestCase):
    def setUp(self):
        self.store = {}
        settings = Mock()
        settings.value.side_effect = lambda key, default, type: type(self.store.get(key, default))
        settings.setValue.side_effect = self.store.__setitem__
        settings.remove.side_effect = self.store.pop
        self.qt = Mock()
        self.qt.QSettings.return_value = settings
        self.api = self.qt.QQuickWindow.setGraphicsApi
        modules = patch.dict(sys.modules, {"PySide6.QtCore": self.qt, "PySide6.QtQuick": self.qt})
        modules.start()
        self.addCleanup(modules.stop)

    def test_preserve_system_defaults_and_isolate_smoke_tests(self):
        with patch.object(sys, "platform", "linux"):
            self.assertIsNone(configure(False))
        with patch.object(sys, "platform", "win32"):
            self.assertIsNone(configure(True))
            self.qt.QSettings.assert_not_called()
            first = configure(False)
            self.assertFalse(first.enabled)
            first.save(True)
            self.api.assert_not_called()

    @patch.object(sys, "platform", "win32")
    def test_compatibility_requires_successful_start_and_can_be_disabled(self):
        self.store[Graphics.key] = True
        session = configure(False)
        self.api.assert_called_once_with(self.qt.QSGRendererInterface.GraphicsApi.OpenGL)
        self.assertNotIn(Graphics.key, self.store)
        session.ready()
        self.assertTrue(self.store[Graphics.key])
        session.save(False)
        session.ready()  # Reloading the office must not undo a menu change.
        self.assertFalse(configure(False).enabled)
        self.api.assert_called_once()

    @patch.object(sys, "platform", "win32")
    def test_failed_start_returns_to_default_on_next_launch(self):
        self.store[Graphics.key] = True
        configure(False)
        self.assertFalse(configure(False).enabled)
        self.api.assert_called_once()
