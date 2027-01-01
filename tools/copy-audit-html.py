"""Read-only text audit for HTML. HTMLParser resolves character references."""
import json
import sys
from html.parser import HTMLParser
from pathlib import Path

class CopyParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.hits = []
        self.skip = None
        self.examples = 0

    def check(self, value, kind):
        if value and ";" in value:
            self.hits.append(f"{self.getpos()[0]} {kind}: {value.strip()[:120]}")

    def handle_starttag(self, tag, attrs):
        info = dict(attrs)
        for key in ("title", "aria-label", "aria-description", "placeholder",
                    "alt", "data-en", "data-da", "label"):
            self.check(info.get(key), key)
        if tag == "input" and info.get("type") in ("submit", "button", "reset"):
            self.check(info.get("value"), "button value")
        if tag == "meta" and info.get("name") == "description":
            self.check(info.get("content"), "description")
        if tag in ("script", "style"):
            self.skip = tag
        elif tag == "code" and info.get("id") == "firebase-rule-example":
            # Machine-readable, copyable Firestore rules, not prose.
            self.skip = tag
            self.examples += 1

    def handle_endtag(self, tag):
        if tag == self.skip:
            self.skip = None

    def handle_data(self, data):
        if self.skip in ("script", "style"):
            if data.strip():
                # Current app keeps runtime scripts/styles in separate files.
                # Fail rather than silently miss future embedded source.
                self.hits.append(f"{self.getpos()[0]} embedded {self.skip}: needs copy audit")
        elif self.skip is None:
            self.check(data, "text")

def inspect(source):
    parser = CopyParser()
    parser.feed(source)
    parser.close()
    if parser.skip:
        parser.hits.append("Unclosed source/code element")
    return {"hits": parser.hits, "examples": parser.examples}

good = '<p title="A &amp; B">A &amp; B</p><code id="firebase-rule-example">let x=1;</code>'
assert inspect(good) == {"hits": [], "examples": 1}
bad = '<input placeholder="A&#59; B"><p data-en="A&semi; B">A; B</p><code>A;B</code>'
assert len(inspect(bad)["hits"]) == 4
assert inspect('<script>const text="A; B";</script>')["hits"]
print(json.dumps(inspect(Path(sys.argv[1]).read_text(encoding="utf-8")), ensure_ascii=False))
