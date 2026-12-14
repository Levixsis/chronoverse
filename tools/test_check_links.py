from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from check_links import check


class WikiTest(unittest.TestCase):
    def test_links(self):
        with TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            (root / "guide").mkdir()
            (root / "guide/index.html").write_text(
                '<h1 id="bonus">Bonus</h1><a href="../index.html">Home</a>')
            (root / "index.html").write_text(
                '<a href="guide/?v=2#bonus">OK</a>\n'
                '<a href="https://example.org/">External</a>\n'
                '<img src="lost.jpg">\n'
                '<a href="guide/index.html#old">Stale</a>')
            self.assertEqual(check(root), (2, 4, [
                "index.html:3 -> lost.jpg (missing file)",
                "index.html:4 -> guide/index.html#old (missing section)",
            ]))


if __name__ == "__main__":
    unittest.main()
