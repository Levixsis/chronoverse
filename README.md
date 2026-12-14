# DMZ Chronoverse player wiki

[Read the wiki](https://levixsis.github.io/chronoverse/) · [Getting started](https://levixsis.github.io/chronoverse/getting-started.html) · [FAQ](https://levixsis.github.io/chronoverse/faq.html)

This repository contains the player guides and static website for DMZ Chronoverse, a Minecraft server running DragonMine Z. Players can look up commands, check how training points and story rewards work, and find guides to clans, professions and the economy.

## Preview locally

Download the repository ZIP from **Code > Download ZIP**, extract it and open `index.html` in a browser. Keep the files together so the links, images and shared stylesheet load correctly. No build step is required.

## Check for broken links

Run `python tools/check_links.py` from the repository root with Python 3.10 or later. The [checker](tools/check_links.py) reports missing files and section links by page and line number. It works offline and needs no extra packages. See [testing instructions](CONTRIBUTING.md#check-links-before-publishing).

## Help improve the wiki

[Contribution guide](CONTRIBUTING.md) · [Wiki roadmap](ROADMAP.md)

If a guide is out of date, [open an issue](https://github.com/Levixsis/chronoverse/issues/new) with the page URL, the current wording and what you observed in the game. Remove player names and private server details from examples.

For a pull request, edit the relevant HTML page or the shared `wiki.css`. Check the changed page at phone and desktop widths, follow the affected links and explain how you verified any gameplay corrections.

## License

The [MIT License](LICENSE) covers the original HTML markup and CSS only. Guide text, artwork, branding and third-party materials are excluded. This repository contains the wiki only. It does not distribute the server or mod code.
