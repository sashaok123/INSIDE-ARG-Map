<a id="top"></a>

<p align="center">
<a href="../README.md"><img src="../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="your-own-copy.da.md"><img src="../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="your-own-copy.ru.md"><img src="../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a>
</p>

<h1><img src="../.github/readme/banner-copy-en.avif" width="100%" alt="Run your own copy. The site on your own computer"></h1>

The site needs a local web server.<br>
Install Git and Python first.

Run these commands in PowerShell.

1. `git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git`
2. `Set-Location INSIDE-ARG-Map`
3. `python -m http.server --bind 127.0.0.1`

`http://127.0.0.1:8000/`

<p align="center">
<a href="http://127.0.0.1:8000/"><img src="../.github/readme/links/jump-map-en.avif" width="449" alt="Open the local map."></a>
</p>

On macOS and Linux, use `cd INSIDE-ARG-Map` and `python3 -m http.server --bind 127.0.0.1` after the download.

<a id="folders"></a>

## What the folders hold

- `data/`<br>
  finds, messages and connections as gzipped JSON
- `data/files/`<br>
  the files to download, see below
- `find/`, `sticker/`<br>
  one small page for each find and each sticker
- `media/`<br>
  Pictures and sounds.<br>
The videos and full-size pictures have a separate repository.
- `pages/`<br>
  the pages that you can read here on GitHub
- `solutions/`<br>
  solved puzzles to do again, with files and scripts
- `js/`, `css/`, `fonts/`, `start/`<br>
  scripts, styles, fonts and background pictures
- `live/`<br>
  the players' sticker list from GitHub, checked once a day

<img src="../.github/readme/links/divider-your-own-copy-1.svg" width="100%" alt="">

<a id="files"></a>

## Only the finds

You don't need the whole site to work with the finds.<br>
The page **About this map** has them as JSON, the printer strings as plain text and all finds as a book.<br>
If you want to build something with them, go ahead.

<p align="center">
<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=about"><img src="../.github/readme/links/jump-about-en.avif" width="449" alt="About this map"></a>
</p>

<a id="data"></a>

## Data for videos

### `data/people.json`

Each person has one `id`.<br>
The `lists.stickers` field groups their contributions by platform.<br>
The `lists.arg.items` field lists the steps they took.<br>
Each item includes a puzzle, the person's contribution and a source.<br>
The `arg_order` array sets the order of names.

<a href="../data/people.json"><img src="../.github/readme/links/link-file-en.avif" height="28" alt="data/people.json"></a>

The names at the top of the ARG page have `lists.arg.core` set to `true`.<br>
The `lists.arg.text` field summarizes each person’s contribution.

### `data/hunt.json`

The `arrivals` list gives each sticker number, sign, place, date and source.<br>
The `sum` field counts numbers and places separately.<br>
The `reported` list covers signs without photos.<br>
The `cards` list tracks losses and unresolved cases.<br>
Use `credits` to name contributors.

<a href="../data/hunt.json"><img src="../.github/readme/links/link-file-en.avif" height="28" alt="data/hunt.json"></a>

Both JSON files use UTF-8.<br>
Choose `en`, `ru` or `da` for translated fields.<br>
A missing value appears as `null` or an empty list.

<p align="center">
<a href="sticker-hunters.md"><img src="../.github/readme/links/jump-hunters-en.avif" width="449" alt="Sticker hunt contributors"></a>
<a href="puzzle-solvers.md"><img src="../.github/readme/links/jump-solvers-en.avif" width="449" alt="ARG contributors"></a>
<a href="sticker-hunt.md"><img src="../.github/readme/links/jump-hunt-en.avif" width="449" alt="Sticker hunt"></a>
<a href="sticker-hunt.md#credits"><img src="../.github/readme/links/jump-credits-en.avif" width="449" alt="Video credits"></a>
</p>

<p align="center">
<a href="../README.md"><img src="../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="your-own-copy.da.md"><img src="../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="your-own-copy.ru.md"><img src="../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>
