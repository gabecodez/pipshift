"""Entry point for the standalone desktop app and its packaged startup test."""
import sys

from desktop.runtime import prepare_path


if __name__ == "__main__":
    prepare_path()
    if sys.argv[1:] == ["--serve-office"] and sys.platform == "linux":
        from desktop.service import serve
        sys.exit(serve())
    from desktop.window import run
    if "--check-package" in sys.argv:
        # Hosted build runners lack a display. Verify the packaged runtime,
        # frontend and embedded server without reading any real sessions.
        import bridge
        from desktop.runtime import LocalOffice, office_running
        import json
        import socket
        from desktop.updates import ROOT
        from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey
        import certifi
        Ed25519PublicKey.from_public_bytes(bytes.fromhex((ROOT / "desktop/update.pub").read_text()))
        import os
        helper = "PipshiftUpdater.exe" if os.name == "nt" else "PipshiftUpdater"
        if not certifi.where() or not os.access(ROOT / "installer" / helper, os.X_OK):
            sys.exit(1)
        # The current office may still own port 8765 during preflight.
        if len(sys.argv) > 2:
            if json.loads((ROOT / "package.json").read_text())["version"] != sys.argv[2]:
                sys.exit(1)
            with socket.socket() as sock:
                sock.bind((bridge.HOST, 0))
                bridge.PORT = sock.getsockname()[1]
            bridge.LOCAL = f"http://{bridge.HOST}:{bridge.PORT}"
            bridge.ORIGINS = {bridge.LOCAL}
        with LocalOffice(manual=True):
            files = [bridge.ASSETS / name for name in bridge.TYPES]
            files.append(bridge.ASSETS.parent / "src/harnesses.json")
            sys.exit(0 if all(p.is_file() for p in files) and office_running() else 1)
    sys.exit(run(smoke="--smoke-test" in sys.argv))
