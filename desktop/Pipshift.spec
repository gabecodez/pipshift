# Run from the repository root via scripts/package_desktop.py.
from pathlib import Path
import json
from importlib.metadata import distribution
import sys

root = Path(SPECPATH).parent
version = json.loads((root / "package.json").read_text())["version"]
assets = [
    ("package.json", "."), ("desktop/update.pub", "desktop"),
    ("dist/PipshiftUpdater.exe" if sys.platform == "win32" else "dist/PipshiftUpdater", "installer"),
    ("docs", "docs"), ("src/harnesses.json", "src"),
    ("LICENSE", "."), ("desktop/NOTICES.md", "."), ("desktop/licenses", "licenses"),
    ("build/icon.png", "docs"),
]
for dep in ("cryptography", "certifi", "cffi", "pycparser"):
    for file in distribution(dep).files or []:
        if "licenses" in file.parts and file.name.startswith("LICENSE"):
            assets.append((str(file.locate()), "licenses/" + dep))
binaries = []
if sys.platform == "linux":
    # The build machine may provide this outside the default library search path.
    import subprocess
    path = subprocess.check_output(["ldconfig", "-p"], text=True)
    cursor = next((line.split(" => ")[-1] for line in path.splitlines()
                   if "libxcb-cursor.so.0 " in line), None)
    local = root / "build/xcb/usr/lib/x86_64-linux-gnu/libxcb-cursor.so.0"
    if local.exists():
        cursor = str(local)
    if cursor:
        binaries.append((cursor, "."))

a = Analysis([str(root / "desktop_app.py")], pathex=[str(root)], binaries=binaries, datas=[(str(root / src), dest) for src, dest in assets])
pyz = PYZ(a.pure)
icon = {"win32": "build/icon.ico", "darwin": "build/icon.icns"}.get(sys.platform)
if icon:
    icon = str(root / icon)
exe = EXE(pyz, a.scripts, [], exclude_binaries=True, name="Pipshift",
          console=False, icon=icon, upx=False)
folder = COLLECT(exe, a.binaries, a.datas, name="Pipshift", upx=False)
if sys.platform == "darwin":
    app = BUNDLE(folder, name="Pipshift.app", icon=icon, bundle_identifier="dev.gabecodez.pipshift",
                 version=version, info_plist={
                     "NSMicrophoneUsageDescription": "Use your microphone for dictation or voice mode.",
                     "NSHighResolutionCapable": True,
                     "LSMinimumSystemVersion": "14.0",
                 })
