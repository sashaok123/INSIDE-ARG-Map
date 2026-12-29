<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-en-current-medium.avif"><img src="../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="your-own-copy.da.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-da-medium.avif"><img src="../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="your-own-copy.ru.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-ru-medium.avif"><img src="../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../README.md"><img src="../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<h1><picture><img src="../.github/readme/banner-copy-en.avif" width="100%" alt="Run your own copy. The site on your own computer"></picture></h1>

<p align="center"><b>The site needs a local web server.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="940" colspan="2" valign="middle"><b>Install Git and Python first.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Run these commands in PowerShell.</b></td></tr>
</table>

```powershell
git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git
Set-Location INSIDE-ARG-Map
python -m http.server --bind 127.0.0.1
```

<p align="center"><b><code>http://127.0.0.1:8000/</code></b></p>

<p align="center">
<a href="http://127.0.0.1:8000/"><img src="../.github/readme/links/jump-map-en.avif" width="449" alt="Open the local map."></a>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>macOS · Linux</b><br>
On macOS and Linux, use <code>cd INSIDE-ARG-Map</code> and <code>python3 -m http.server --bind 127.0.0.1</code> after the download.</td></tr>
</table>

<a id="folders"></a>

<h2 align="center">What the folders hold</h2>

<table>
<tr><td width="160" align="center"><code>data/</code></td><td width="852" colspan="2">finds, messages and connections as gzipped JSON</td></tr>
<tr><td align="center"><code>data/files/</code></td><td colspan="2">the files to download, see below</td></tr>
<tr><td align="center"><code>find/</code><br>
<code>sticker/</code></td><td colspan="2">one small page for each find and each sticker</td></tr>
<tr><td align="center"><code>media/</code></td><td colspan="2">Pictures and sounds.<br>
The videos and full-size pictures have a separate repository.</td></tr>
<tr><td align="center"><code>pages/</code></td><td colspan="2">the pages that you can read here on GitHub</td></tr>
<tr><td align="center"><code>solutions/</code></td><td colspan="2">solved puzzles to do again, with files and scripts</td></tr>
<tr><td align="center"><code>js/</code><br>
<code>css/</code><br>
<code>fonts/</code><br>
<code>start/</code></td><td colspan="2">scripts, styles, fonts and background pictures</td></tr>
<tr><td align="center"><code>live/</code></td><td colspan="2">the players' sticker list from GitHub, checked once a day</td></tr>
</table>

<picture><img src="../.github/readme/links/divider-your-own-copy-1.svg" width="100%" alt=""></picture>

<a id="files"></a>

<h2 align="center">Only the finds</h2>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>JSON</b><br>
You don't need the whole site to work with the finds.<br>
The page <b>About this map</b> has them as JSON, the printer strings as plain text and all finds as a book.<br>
If you want to build something with them, go ahead.</td></tr>
</table>

<p align="center">
<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=about"><img src="../.github/readme/links/jump-about-en.avif" width="449" alt="About this map"></a>
</p>

<a id="data"></a>

<h2 align="center">Data for videos</h2>

<h3 align="center"><code>data/people.json</code></h3>

<table>
<tr><td width="132" align="center" valign="middle"><a href="../data/people.json"><img src="../.github/readme/links/link-inline-file-en.avif" height="28" alt="data/people.json"></a></td><td width="880" colspan="2" valign="middle">Each person has one <b><code>id</code></b>.<br>
The <b><code>lists.stickers</code></b> field groups their contributions by platform.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/puzzle.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">The <b><code>lists.arg.items</code></b> field lists the steps they took.<br>
Each item includes a puzzle, the person's contribution and a source.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/people.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">The <b><code>arg_order</code></b> array sets the order of names.<br>
The names at the top of the ARG page have <b><code>lists.arg.core</code></b> set to <b><code>true</code></b>.<br>
The <b><code>lists.arg.text</code></b> field summarizes each person’s contribution.</td></tr>
</table>

<h3 align="center"><code>data/hunt.json</code></h3>

<table>
<tr><td width="132" align="center" valign="middle"><a href="../data/hunt.json"><img src="../.github/readme/links/link-inline-file-en.avif" height="28" alt="data/hunt.json"></a></td><td width="880" colspan="2" valign="middle">The <b><code>arrivals</code></b> list gives each sticker number, sign, place, date and source.<br>
The <b><code>sum</code></b> field counts numbers and places separately.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/sticker.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">The <b><code>reported</code></b> list covers signs without photos.<br>
The <b><code>cards</code></b> list tracks losses and unresolved cases.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/book.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">Use <b><code>credits</code></b> to name contributors.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">Both JSON files use UTF-8.<br>
Choose <b><code>en</code></b>, <b><code>ru</code></b> or <b><code>da</code></b> for translated fields.<br>
A missing value appears as <b><code>null</code></b> or an empty list.</td></tr>
</table>

<p align="center">
<a href="sticker-hunters.md"><img src="../.github/readme/links/jump-hunters-en.avif" width="449" alt="Sticker hunt contributors"></a>
<a href="puzzle-solvers.md"><img src="../.github/readme/links/jump-solvers-en.avif" width="449" alt="ARG contributors"></a>
<a href="sticker-hunt.md"><img src="../.github/readme/links/jump-hunt-en.avif" width="449" alt="Sticker hunt"></a>
<a href="sticker-hunt.md#credits"><img src="../.github/readme/links/jump-credits-en.avif" width="449" alt="Video credits"></a>
</p>

<p align="center">
<a href="../README.md"><img src="../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-en-current-medium.avif"><img src="../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="your-own-copy.da.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-da-medium.avif"><img src="../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="your-own-copy.ru.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-ru-medium.avif"><img src="../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
