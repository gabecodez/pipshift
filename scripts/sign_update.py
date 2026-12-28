"""Maintainer tool. Keep the signing key outside the project and the build runners."""
import argparse
import base64
import json
import os
from pathlib import Path

from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat, PrivateFormat, NoEncryption

ROOT = Path(__file__).resolve().parents[1]
KEY = Path.home() / ".config/pipshift-release/ed25519.key"


def public(key):
    return key.public_key().public_bytes(Encoding.Raw, PublicFormat.Raw).hex()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--generate", action="store_true")
    parser.add_argument("--checksums", type=Path)
    args = parser.parse_args()
    if args.generate:
        KEY.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        private = Ed25519PrivateKey.generate()
        with os.fdopen(os.open(KEY, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "wb") as stream:
            stream.write(private.private_bytes(Encoding.Raw, PrivateFormat.Raw, NoEncryption()))
        print("Public verification key:", public(private))
        return
    if not args.checksums:
        parser.error("Pass --checksums path/to/SHA256SUMS.txt after reviewing the draft")
    private = Ed25519PrivateKey.from_private_bytes(KEY.read_bytes())
    if public(private) != (ROOT / "desktop/update.pub").read_text().strip():
        parser.error("This signing key does not match desktop/update.pub")
    version = json.loads((ROOT / "package.json").read_text())["version"]
    files = {}
    for line in args.checksums.read_text().splitlines():
        digest, name = line.split()
        if name in files or len(digest) != 64 or len(bytes.fromhex(digest)) != 32:
            parser.error("Invalid checksum list")
        files[name] = digest
    expected = {"Pipshift-" + platform for platform in
                ("Linux-x64.tar.gz", "Windows-x64.zip", "macOS-arm64.zip", "macOS-x64.zip")}
    if set(files) != expected:
        parser.error("Expected all four desktop packages")
    payload = json.dumps({"version": version, "files": files}, sort_keys=True).encode()
    envelope = dict(payload=base64.b64encode(payload).decode(),
                    signature=base64.b64encode(private.sign(payload)).decode())
    output = args.checksums.with_name("update.json")
    output.write_text(json.dumps(envelope))
    print("Signed Pipshift", version, output)


if __name__ == "__main__":
    main()
