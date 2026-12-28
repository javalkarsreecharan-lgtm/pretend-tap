"""Pack the whole site into one HTML file that opens with a double click.

Run from the project folder: python3 tools/make-one-file.py out.html
"""
import base64
import re
import sys
from pathlib import Path


def b64(path):
    return base64.b64encode(Path(path).read_bytes()).decode()


page = Path("index.html").read_text()
css = re.sub(r"url\((fonts/[^)]+)\)", lambda m: f"url(data:font/woff2;base64,{b64(m[1])})", Path("style.css").read_text())
page = page.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
page = page.replace("default-src 'self';", "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:;")
page = re.sub(r'<script src="([^"]+)"></script>', lambda m: f"<script>{Path(m[1]).read_text()}</script>", page)
for picture in ("icon.svg", "bob.svg", "hero.svg", "duck.svg", "night.svg"):
    page = page.replace(picture, "data:image/svg+xml;base64," + b64(picture))
Path(sys.argv[1]).write_text(page)
