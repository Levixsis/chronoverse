# Contributing to the Chronoverse wiki

## Report an error

[Open an issue](https://github.com/Levixsis/chronoverse/issues/new) with a short title and these details.

- **Page and heading** — Link directly to the section if possible.
- **What the guide says** — Quote the sentence or describe the broken link.
- **What you observed** — Include the steps, relevant game mode and date. For a layout issue, include the browser and screen width.
- **Suggested fix** — A replacement sentence, link or cropped screenshot helps.

Keep player names, chat logs, credentials and private server details out of public reports. Report exploitable bugs privately to server staff.

## Submit a correction

1. Fork the repository and create a branch from `main`. For a small typo, use the pencil button on the affected file in GitHub.
2. Edit the relevant HTML file. The shared styles live in `wiki.css`. If you change a section ID, update links to that section too.
3. Open `index.html` locally and follow the navigation to your page. Check any links you changed and try the page at both phone and desktop widths.
4. Open a pull request against `main`. Explain what changed, how you checked it and which issue it addresses, if any.

For example, when correcting a training point bonus, say whether you tested a story reward or a combat reward. Check the [TP guide](tp.html), [story rewards](story-rewards.html) and [FAQ](faq.html) for related wording.

Only contribute material you have permission to share. See the [license scope](LICENSE) before reusing code or content.

## Check links before publishing

From the repository root, run the following with Python 3.10 or later. No packages or network access are needed.

```sh
python tools/check_links.py
python -B tools/test_check_links.py
```

The first command scans local HTML `href` and `src` references and checks section IDs. It skips external sites, CSS and Markdown. A nonzero exit means the check failed. For example, `faq.html:42 -> tp.html#old (missing section)` means you should check the link on line 42 against the IDs in `tp.html`.

The second command tests the checker in a temporary folder. It deliberately creates a missing image and a stale link without editing the wiki.
