# Pipshift desktop notices

Pipshift is released under the MIT license. The source, build scripts and instructions are available at https://github.com/gabecodez/pipshift. The bundled office uses Three.js, Pixelify Sans and Nunito. Their notices are in the docs directory.

The desktop distribution uses dynamically loaded Qt, PySide6 and Shiboken libraries from The Qt Company under the GNU Lesser General Public License v3. The libraries are separate files and can be replaced with compatible builds. See the included GPL-3 and LGPL-3 texts. The Qt WebEngine runtime also includes Chromium and its third-party components. See LGPL-2.1 and the corresponding notices and source links below.

- Qt sources and license information at https://download.qt.io/archive/qt/6.12/6.12.1/ and https://doc.qt.io/qt-6/licenses-used-in-qt.html
- Qt for Python sources at https://download.qt.io/official_releases/QtForPython/ and https://code.qt.io/cgit/pyside/pyside-setup.git/
- Qt WebEngine and Chromium notices at https://doc.qt.io/qtwebengine/qtwebengine-licensing.html and sources at https://code.qt.io/cgit/qt/qtwebengine.git/
- Python 3.12 at https://www.python.org/downloads/source/ under the Python Software Foundation license
- PyInstaller bootloader at https://pyinstaller.org/en/stable/license.html under GPL with the bootloader exception

Release verification uses cryptography, cffi, pycparser and certifi. See the bundled licenses directory for their notices.

The Linux distribution includes the XCB cursor library. See xcb-cursor.txt.
