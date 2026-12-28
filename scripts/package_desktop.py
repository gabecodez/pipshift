"""Build a native application with the current OS and Python architecture."""
from pathlib import Path
import os
import platform
import shutil
import struct
import subprocess
import sys
import tarfile

from PySide6.QtGui import QImage, QPainter
from PySide6.QtSvg import QSvgRenderer


ROOT = Path(__file__).resolve().parents[1]


def icons():
    """Rasterize the project's own pixel logo for each platform's icon container."""
    renderer = QSvgRenderer("docs/logo.svg")
    for size in (16, 32, 64, 128, 256, 512, 1024):
        image = QImage(size, size, QImage.Format.Format_ARGB32)
        image.fill(0)
        painter = QPainter(image)
        renderer.render(painter)
        painter.end()
        if not image.save(f"build/icon-{size}.png"):
            raise RuntimeError("Could not create application icon")
    shutil.copy("build/icon-512.png", "build/icon.png")
    if sys.platform == "win32":
        # PNG entries in an ICO directory. A size byte of zero means 256.
        sizes = (16, 32, 64, 128, 256)
        header = struct.pack("<HHH", 0, 1, len(sizes))
        payload = b""
        for size in sizes:
            data = Path(f"build/icon-{size}.png").read_bytes()
            header += struct.pack("<BBBBHHII", size % 256, size % 256, 0, 0, 1, 32,
                                  len(data), 6 + 16 * len(sizes) + len(payload))
            payload += data
        Path("build/icon.ico").write_bytes(header + payload)
    if sys.platform == "darwin":
        folder = Path("build/icon.iconset")
        folder.mkdir(exist_ok=True)
        for size in (16, 32, 128, 256, 512):
            for scale in (1, 2):
                suffix = "@2x" if scale == 2 else ""
                shutil.copy(f"build/icon-{size*scale}.png", folder / f"icon_{size}x{size}{suffix}.png")
        subprocess.run(["iconutil", "-c", "icns", str(folder)], check=True)


def main():
    os.chdir(ROOT)
    Path("build").mkdir(exist_ok=True)
    icons()
    subprocess.run([sys.executable, "-m", "PyInstaller", "--noconfirm", "--onefile",
                    "--console" if sys.platform != "win32" else "--windowed",
                    "--specpath", "build", "--name", "PipshiftUpdater", "desktop/installer.py"],
                   check=True)
    subprocess.run([sys.executable, "-m", "PyInstaller", "--noconfirm", "desktop/Pipshift.spec"],
                   check=True)
    os.chdir("dist")
    arch = {"x86_64": "x64", "amd64": "x64", "aarch64": "arm64"}.get(
        platform.machine().lower(), platform.machine().lower())
    if sys.platform == "darwin":
        executable = "Pipshift.app/Contents/MacOS/Pipshift"
    else:
        executable = "Pipshift/Pipshift.exe" if sys.platform == "win32" else "Pipshift/Pipshift"
    import json
    version = json.loads((ROOT / "package.json").read_text())["version"]
    subprocess.run([str(Path(executable).resolve()), "--check-package", version], check=True, timeout=90)
    helper = Path("PipshiftUpdater.exe" if sys.platform == "win32" else "PipshiftUpdater")
    subprocess.run([str(helper.resolve()), "--check-helper"], check=True, timeout=45)
    if sys.platform == "darwin":
        subprocess.run(["ditto", "-c", "-k", "--keepParent", "Pipshift.app",
                        f"Pipshift-macOS-{arch}.zip"], check=True)
    elif sys.platform == "win32":
        shutil.make_archive(f"Pipshift-Windows-{arch}", "zip", ".", "Pipshift")
    else:
        with tarfile.open(f"Pipshift-Linux-{arch}.tar.gz", "w:gz", compresslevel=5) as archive:
            archive.add("Pipshift")


if __name__ == "__main__":
    main()
