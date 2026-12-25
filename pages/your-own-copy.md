<p align="center">
<a href="your-own-copy.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-en-now-light.avif"><img src="../.github/readme/lang-en-now-dark.avif" height="39" alt="English"></picture></a>
<a href="your-own-copy.da.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-da-light.avif"><img src="../.github/readme/lang-da-dark.avif" height="39" alt="Dansk"></picture></a>
<a href="your-own-copy.ru.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-ru-light.avif"><img src="../.github/readme/lang-ru-dark.avif" height="39" alt="Русский"></picture></a>
</p>

<h1><img src="../.github/readme/banner-copy-en.avif" width="100%" alt="Run your own copy. The site on your own computer"></h1>

<p align="center">
<a href="../README.md">Front page</a> |
<a href="solved-puzzles.md">Solved puzzles</a> |
<a href="still-open.md">Not solved yet</a> |
<a href="stickers.md">The stickers</a> |
<a href="cut-from-the-game.md">Cut from the game</a> |
<a href="thanks.md">Thanks and sources</a> |
<b>Run your own copy</b>
</p>

The site is a folder of ready files. It has to come from a web server, so a double click on `index.html` is not enough. If you have Git and Python, run:

```sh
git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git
cd INSIDE-ARG-Map
python -m http.server
```

On macOS and Linux the last command may be `python3 -m http.server`. Then open http://localhost:8000. The download is a few hundred megabytes, mostly pictures.

<a id="folders"></a>

<div align="center">

## What the folders hold

</div>

<div align="center">

| Folder | What is in it |
| :--- | :--- |
| `data/` | finds, messages and connections as gzipped JSON |
| `data/files/` | the files to download, see below |
| `find/`, `sticker/` | one small page for each find and each sticker |
| `media/` | pictures and clips |
| `pages/` | the pages that you can read here on GitHub |
| `solutions/` | solved puzzles to do again, with files and scripts |
| `js/`, `css/`, `fonts/`, `start/` | scripts, styles, fonts and background pictures |
| `live/` | the players' sticker list from GitHub, checked once a day |

</div>

---

<a id="files"></a>

<div align="center">

## Only the finds

</div>

You don't need the whole site to work with the finds. The page [About this map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=about) has them as JSON, the printer strings as plain text and all finds as a book. If you want to build something with them, go ahead.

<p align="center">
<a href="../README.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/button-front-en-light.avif"><img src="../.github/readme/button-front-en-dark.avif" height="44" alt="Front page"></picture></a>
</p>

<p align="center">
Previous page: <a href="thanks.md">Thanks and sources</a>
</p>
