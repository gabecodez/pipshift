"""Entry point for the standalone desktop app and its packaged startup test."""
import sys

from desktop.runtime import prepare_path


if __name__ == "__main__":
    prepare_path()
    from desktop.window import run
    if "--check-package" in sys.argv:
        # Hosted build runners lack a display. Verify the packaged runtime,
        # frontend and embedded server without reading any real sessions.
        import bridge
        from desktop.runtime import LocalOffice, office_running
        with LocalOffice(manual=True):
            files = [bridge.ASSETS / name for name in bridge.TYPES]
            files.append(bridge.ASSETS.parent / "src/harnesses.json")
            sys.exit(0 if all(p.is_file() for p in files) and office_running() else 1)
    sys.exit(run(smoke="--smoke-test" in sys.argv))
