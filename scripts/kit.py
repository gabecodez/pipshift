"""Build a portable brand kit from a fixed manifest without the rest of the site."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

assets = ["logo.svg", "office.png", "gabecodez.png", "nunito.woff2", "pixelify-sans.woff2",
          "nunito-LICENSE.txt", "pixelify-sans-LICENSE.txt",
          "pi-kitty.png", "pi-royal.png", "pi-winter.png", "pi-studio.png"]
brand = ["lockup.svg", "palette.svg", "tokens.css", "tokens.json", "README.md",
         "components.css", "samples.html"]
with ZipFile("docs/downloads/pipshift-brand-kit.zip", "w") as archive:
    files = [Path("docs", f) for f in assets] + [Path("docs/brand", f) for f in brand]
    for path in files + [Path("LICENSE"), Path("docs/downloads/pipshift-brand.pdf")]:
        info = ZipInfo("Pipshift/" + path.name)
        info.external_attr = 0o644 << 16
        data = path.read_bytes()
        if path.name in ("samples.html", "components.css"):
            data = data.replace(b"../", b"")
        archive.writestr(info, data, compress_type=ZIP_DEFLATED)
