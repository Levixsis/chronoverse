"""Check the static wiki without network access or third-party packages."""
from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == "id" or (tag == "a" and key == "name"):
                self.ids.add(value)
            if key in ("href", "src") and value:
                self.links.append((self.getpos()[0], value.strip()))


def check(root):
    files = {path.relative_to(root).as_posix() for path in root.rglob("*")
             if path.is_file() and ".git" not in path.relative_to(root).parts}
    pages = {}
    for name in sorted(files):
        if name.endswith(".html"):
            page = Page()
            page.feed((root / name).read_text(encoding="utf-8"))
            page.close()
            pages[name] = page

    errors = []
    count = 0
    for name, page in pages.items():
        for line, link in page.links:
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            count += 1
            path = unquote(url.path)
            dest = (root / name).parent / path if path else root / name
            if path.endswith("/"):
                dest /= "index.html"
            try:
                target = dest.resolve().relative_to(root).as_posix()
            except ValueError:
                target = None
            prefix = f"{name}:{line} -> {link}"
            if target not in files:
                errors.append(f"{prefix} (missing file)")
            elif target in pages and url.fragment and unquote(url.fragment) not in pages[target].ids:
                errors.append(f"{prefix} (missing section)")
    return len(pages), count, errors


if __name__ == "__main__":
    pages, links, errors = check(Path(__file__).resolve().parents[1])
    for error in errors:
        print(error)
    print(f"{pages} pages, {links} local references, {len(errors)} errors")
    sys.exit(1 if errors or not pages else 0)
