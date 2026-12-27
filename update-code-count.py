"""Update the offline source-line count in About before publishing a release."""

import re
from pathlib import Path

root = Path(__file__).resolve().parent
sources = ("index.html", "webapp.js", "trip-sync.mjs", "sw.js")
documents = {name: (root / name).read_text(encoding="utf-8") for name in sources}
count = sum(bool(line.strip()) for source in documents.values() for line in source.splitlines())
label = f"{count:,}".replace(",", ".")
index = documents["index.html"]
updated, matches = re.subn(
    r'(<strong id="app-source-line-count">)[\d.]+(</strong>)',
    lambda match: match[1] + label + match[2],
    index,
)
if matches != 1:
    raise ValueError("Expected one source line count in index.html")
if updated != index:
    (root / "index.html").write_text(updated, encoding="utf-8")
print(f"{count} non-blank lines across {len(sources)} application files")
