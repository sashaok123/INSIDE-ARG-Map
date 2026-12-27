<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# What the loading pages of terminal41.link hid

</div>

Each black page sent the browser straight to the next page.
Read their saved source to find a word and the names of two folders.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=hidden-text-hidden-page-load-complete"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-terminal41-1.svg" width="100%" alt="">

<div align="center">

## Two ways to read the pages

</div>

**By hand.** Open <code>loading.txt</code> in a text editor. Enable word wrap.<br><code>loading.txt</code> <a href="materials/loading.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · loading.txt · materials/loading.txt"></a>

**With Python 3 and Pillow.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

Open PowerShell in `05-terminal41-hidden-text` and run both commands.

    python -m pip install Pillow
    python scripts/hidden_text.py

Compare the files in `out` with the results.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a><br>
The script works offline.

<img src="../../.github/readme/links/divider-solutions-terminal41-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 24 June 2018 **khbat** listed the pages in the order the browser opened them.<br>24 June 2018, khbat <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=60#c1727575977537446319"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 24 June 2018, khbat"></a><br>
On 25 June <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** pointed out that `meta` named the next page.<br>25 June 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/460626942190813186/460644907132911616"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, TranceFormation"></a>

The file combines 19 saved pages from the archive that <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Avatar of Twinysam">&nbsp;**Twinysam** shared on 21 April 2020.<br>21 April 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, twinysam"></a><br>
Each heading between `===` marks names one page. The last page has two versions.

<img src="../../.github/readme/links/divider-solutions-terminal41-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Find the first two fragments

On 25 June 2018 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** posted `HI_` and named the page ending in `DONE.html`.<br>25 June 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, TranceFormation"></a><br>25 June 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/460626942190813186/460635144144027648"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, TranceFormation"></a><br>
Two minutes later <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar of gsBASE">&nbsp;**gsBASE** posted a longer line from `__.html`.<br>25 June 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/460626942190813186/460635605420998656"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, gsBASE"></a><br>25 June 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/460626942190813186/460635770575781890"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, gsBASE"></a>

The diagram follows the posts. The browser reached `__.html` first.

1. Start at `index.html`. Read the name after `url=`. For `loadSys/` go to `loadSys/index.html`.
2. Follow `_.html` to `__.html`. Find `[aux.` between `<pre>` and `</pre>`. Copy `HIDDE` after the first `][`.
3. Find `[error:` on the same line. Copy the three brackets that follow it. The archive has replacement characters before them.
4. Continue to `___________DONE.html`. Copy `HI_` after `][`. Keep the underscore.

`hidden_text.py` follows the names and saves the full lines in <code>lines.txt</code>.<br><code>lines.txt</code> <a href="result/lines.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · lines.txt · result/lines.txt"></a>

<p align="center">
<img src="result/1_fragments.png" width="660" alt="The two pages give HI_ and HIDDE. The long line ends in [dirs exp.][dir sys][dir dat].">
</p>

### 2. Find the complete word

A Discord message without a name on 25 June 2018 reported a third line. The text inside `<pre>` appeared after a refresh.<br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460640493278199810"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460640761491226624"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>
Two more posts gave the word `HIDDEN` and the page name `LOAD_COMPLETE.html`.<br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460641931802836994"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460644261407490048"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a>

1. Follow the redirects from `DONE` to `LOAD_COM-----.html`. It points to `LOAD_COMPLETE.html`.
2. Read the copy marked `LOAD_COMPLETE (june 24).html`. Find `[aux.` below the blank lines.
3. Compare `[HIDDEN]` with `HI_` and `HIDDE`. In the other copy the whole line is missing.

The script follows both versions through 18 pages each. The first 17 match. The diagram pairs each destination with the text on the loading page.

<p align="center">
<img src="result/2_last_page.png" width="720" alt="The older page leads to viewgate and contains HIDDEN. The copy leading to viewgate_002 lacks the line.">
</p>

### 3. Read the two folder names

On 25 June 2018 two Discord messages without a name named `/sys/` and `/dat/`.<br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460650638603190275"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460650651748139009"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>
Both paths led back to the main page. The two titles ended in `aux. dir conf.`.<br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460650755506831361"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a>

Take the two fields with the singular `dir` in step 1. Put each name between slashes. Compare your paths with the extracts from Discord.<br><code>directories.txt</code> <a href="materials/directories.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the extracts from Discord · materials/directories.txt"></a><br>
The script checks the paths against those posts. The two folder pages are missing from the saved files.

<p align="center">
<img src="result/3_folders.png" width="490" alt="The fields dir sys and dir dat give /sys/ and /dat/. Both titles end in aux. dir conf.">
</p>

Later that day Discord messages without a name linked a reference to `/dat/breachlog` to the file `breachlog.html`. Another named `/sys/printreqstatus.html`.<br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460788959723913216"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460789018058031107"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460790093058277376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a>

<img src="../../.github/readme/links/divider-solutions-terminal41-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

A Discord message without a name on 25 June 2018 reported that the copy leading to `viewgate_002` had lost the line.<br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460937861987041281"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a><br>
On 17 April 2019 <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar of LukeFZ">&nbsp;**LukeFZ** got error 403 for both folders. Neither `/exp/` nor `/exp./` gave a result.<br>17 April 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/568197788634972181"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 17 April 2019, LukeFZ"></a>

<img src="../../.github/readme/links/divider-solutions-terminal41-1.svg" width="100%" alt="">

<div align="center">

## Later checks

</div>

On 3 July 2018 <img src="../../media/faces/2c7af0588b315636.avif" width="20" height="20" align="absmiddle" alt="Avatar of ciarán">&nbsp;**ciarán** shared two page sources. A Discord message without a name linked to the third.<br>3 July 2018, ciarán <a href="https://discord.com/channels/460626942190813184/461275582970462209/463766941471866891"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, ciarán"></a><br>3 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463797796156211240"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a><br>
On 21 April 2020 <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="Avatar of Panda">&nbsp;**Panda** saw the file lists and reported their removal 35 minutes later.<br>21 April 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702049047107731526"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, Panda/Conor"></a><br>21 April 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702057882065043476"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, Panda/Conor"></a><br>
Panda posted pictures of the list for /sys/ and the list for `/dat/`.<br>21 April 2020, Panda · <code>2020-04-21_<wbr>Panda_<wbr>Index_<wbr>of_<wbr>_<wbr>sys.png</code> <a href="result/members/2020-04-21_Panda_Index_of__sys.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · the list for /sys/ · result/members/2020-04-21_Panda_Index_of__sys.png"></a><br>21 April 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, Panda/Conor"></a><br>21 April 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702171863140401212"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, Panda/Conor"></a>

<img src="../../.github/readme/links/divider-solutions-terminal41-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

On 14 July 2026 ЕropKol asked if anyone remembered `all_sys_hibernate`.<br>14 July 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1526736119369044018"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 July 2026, EropKol"></a><br>
<img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="Avatar of Panda">&nbsp;**Panda**’s picture shows the name. The Discord and Steam exports contain no answer about its contents.

<img src="../../.github/readme/links/divider-solutions-terminal41-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>loading.txt</code> <a href="materials/loading.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/loading.txt"></a><br>The source of 19 saved pages, including both versions of the last page<br>Rebuilt for this map after Twinysam<br>21 April 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, twinysam"></a> |
| <code>materials/<wbr>directories.txt</code> <a href="materials/directories.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/directories.txt"></a><br>Two paths and the title both pages shared<br>Rebuilt for this map after an unnamed participant<br>25 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, Discord message without a name"></a> |
| <code>scripts/<wbr>hidden_<wbr>text.py</code> <a href="scripts/hidden_text.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/hidden_text.py"></a><br>Follow the redirects and extract the hidden lines<br>Rebuilt for this map after TranceFormation, gsBASE and an unnamed participant<br>25 June 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2018, TranceFormation"></a> |
| <code>result/<wbr>1_<wbr>fragments.png</code> <a href="result/1_fragments.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_fragments.png"></a><br>The first two fragments and the end of the long line<br>Comes out of `scripts/hidden_text.py` |
| <code>result/<wbr>2_<wbr>last_<wbr>page.png</code> <a href="result/2_last_page.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_last_page.png"></a><br>The two versions of LOAD_COMPLETE<br>Comes out of `scripts/hidden_text.py` |
| <code>result/<wbr>3_<wbr>folders.png</code> <a href="result/3_folders.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_folders.png"></a><br>The paths and the end of the page title<br>Comes out of `scripts/hidden_text.py` |
| <code>result/<wbr>lines.txt</code> <a href="result/lines.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/lines.txt"></a><br>Both routes and the full lines<br>Comes out of `scripts/hidden_text.py` |
| <code>result/<wbr>members/<wbr>2020-04-21_<wbr>Panda_<wbr>Index_<wbr>of_<wbr>_<wbr>sys.png</code> <a href="result/members/2020-04-21_Panda_Index_of__sys.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2020-04-21_Panda_Index_of__sys.png"></a><br>The file list for /sys/<br>Original by Panda<br>21 April 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, Panda/Conor"></a> |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-terminal41-2.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **Archive of terminal41.link** · Twinysam <a href="https://github.com/twinysam/INSIDE-ARG/tree/master/terminal41.link"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Archive of terminal41.link"></a><br>Twinysam kept copies of the pages used here. |
| **Two loading pages** · ciarán <a href="https://gist.github.com/ciaran/e9b40b2595a5995e8ca4a2009038f951"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Two loading pages"></a><br>ciarán shared the source of the two pages with HI_ and HIDDE. |
| **The earlier LOAD_COMPLETE page** · an unnamed participant <a href="https://pastebin.com/Ccxe0WTC"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · The earlier LOAD_COMPLETE page"></a><br>A post of 3 July linked to the text before the change. |
| **Journal of terminal41** <a href="https://docs.google.com/document/d/1V9TsI8D-NG191aNplbQxnteboUc_TYl0IViFtkwDKWA/edit"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Journal of terminal41"></a><br>The players recorded the changes to the loading pages. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
