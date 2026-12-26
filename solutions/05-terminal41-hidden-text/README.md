<div align="center">

# What the loading pages of terminal41.link hid

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

Each black page sent the browser straight to the next page.
Read their saved source to find a word and the names of two folders.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=hidden-text-hidden-page-load-complete)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to read the pages

</div>

**By hand.** Open [loading.txt](materials/loading.txt) in a text editor. Enable word wrap.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `05-terminal41-hidden-text` and run both commands.

    python -m pip install Pillow
    python scripts/hidden_text.py

Compare the files in `out` with [the results](result).
The script works offline.

<div align="center">

## What is given

</div>

On 24 June 2018 **khbat** listed the pages in the order the browser opened them ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=60#c1727575977537446319)).
On 25 June <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** pointed out that `meta` named the next page ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460644907132911616)).

The file combines 19 saved pages from the archive that <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** shared on 21 April 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503)).
Each heading between `===` marks names one page. The last page has two versions.

<div align="center">

## Step by step

</div>

### 1. Find the first two fragments

On 25 June 2018 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** posted `HI_` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282)) and named the page ending in `DONE.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635144144027648)).
Two minutes later <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** posted a longer line ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635605420998656)) from `__.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635770575781890)).

The diagram follows the posts. The browser reached `__.html` first.

1. Start at `index.html`. Read the name after `url=`. For `loadSys/` go to `loadSys/index.html`.
2. Follow `_.html` to `__.html`. Find `[aux.` between `<pre>` and `</pre>`. Copy `HIDDE` after the first `][`.
3. Find `[error:` on the same line. Copy the three brackets that follow it. The archive has replacement characters before them.
4. Continue to `___________DONE.html`. Copy `HI_` after `][`. Keep the underscore.

`hidden_text.py` follows the names and saves the full lines in [lines.txt](result/lines.txt).

<p align="center">
<img src="result/1_fragments.png" width="660" alt="The two pages give HI_ and HIDDE. The long line ends in [dirs exp.][dir sys][dir dat].">
</p>

### 2. Find the complete word

A Discord message without a name on 25 June 2018 reported a third line ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460640493278199810)). The text inside `<pre>` appeared after a refresh ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460640761491226624)).
Two more posts gave the word `HIDDEN` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460641931802836994)) and the page name `LOAD_COMPLETE.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460644261407490048)).

1. Follow the redirects from `DONE` to `LOAD_COM-----.html`. It points to `LOAD_COMPLETE.html`.
2. Read the copy marked `LOAD_COMPLETE (june 24).html`. Find `[aux.` below the blank lines.
3. Compare `[HIDDEN]` with `HI_` and `HIDDE`. In the other copy the whole line is missing.

The script follows both versions through 18 pages each. The first 17 match. The diagram pairs each destination with the text on the loading page.

<p align="center">
<img src="result/2_last_page.png" width="720" alt="The older page leads to viewgate and contains HIDDEN. The copy leading to viewgate_002 lacks the line.">
</p>

### 3. Read the two folder names

On 25 June 2018 two Discord messages without a name named `/sys/` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650638603190275)) and `/dat/` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650651748139009)).
Both paths led back to the main page ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650755506831361)). The two titles ended in `aux. dir conf.` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938)).

Take the two fields with the singular `dir` in step 1. Put each name between slashes. Compare your paths with [the extracts from Discord](materials/directories.txt).
The script checks the paths against those posts. The two folder pages are missing from the saved files.

<p align="center">
<img src="result/3_folders.png" width="490" alt="The fields dir sys and dir dat give /sys/ and /dat/. Both titles end in aux. dir conf.">
</p>

Later that day Discord messages without a name linked a reference to `/dat/breachlog` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460788959723913216)) to the file `breachlog.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460789018058031107)). Another named `/sys/printreqstatus.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460790093058277376)).

<div align="center">

## What did not work

</div>

A Discord message without a name on 25 June 2018 reported that the copy leading to `viewgate_002` had lost the line ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460937861987041281)).
On 17 April 2019 <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** got error 403 for both folders. Neither `/exp/` nor `/exp./` gave a result ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568197788634972181)).

<div align="center">

## Later checks

</div>

On 3 July 2018 <img src="../../media/faces/2c7af0588b315636.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ciarán** shared two page sources ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463766941471866891)). A Discord message without a name linked to the third ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463797796156211240)).
On 21 April 2020 <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** saw the file lists ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049047107731526)) and reported their removal 35 minutes later ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702057882065043476)).
Panda posted pictures of [the list for /sys/](result/members/2020-04-21_Panda_Index_of__sys.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254)) and the list for `/dat/` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702171863140401212)).

<div align="center">

## Open questions

</div>

On 14 July 2026 ЕropKol asked if anyone remembered `all_sys_hibernate` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1526736119369044018)).
<img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda**’s picture shows the name. The Discord and Steam exports contain no answer about its contents.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/loading.txt](materials/loading.txt) | The source of 19 saved pages, including both versions of the last page | Rebuilt for this map after Twinysam, [21 April 2020](https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503) |
| [materials/directories.txt](materials/directories.txt) | Two paths and the title both pages shared | Rebuilt for this map after an unnamed participant, [25 June 2018](https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938) |
| [scripts/hidden_text.py](scripts/hidden_text.py) | Follow the redirects and extract the hidden lines | Rebuilt for this map after TranceFormation, gsBASE and an unnamed participant, [25 June 2018](https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282) |
| [result/1_fragments.png](result/1_fragments.png) | The first two fragments and the end of the long line | Comes out of `scripts/hidden_text.py` |
| [result/2_last_page.png](result/2_last_page.png) | The two versions of LOAD_COMPLETE | Comes out of `scripts/hidden_text.py` |
| [result/3_folders.png](result/3_folders.png) | The paths and the end of the page title | Comes out of `scripts/hidden_text.py` |
| [result/lines.txt](result/lines.txt) | Both routes and the full lines | Comes out of `scripts/hidden_text.py` |
| [result/members/2020-04-21_Panda_Index_of__sys.png](result/members/2020-04-21_Panda_Index_of__sys.png) | The file list for /sys/ | Original by Panda, [21 April 2020](https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254) |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [Archive of terminal41.link](https://github.com/twinysam/INSIDE-ARG/tree/master/terminal41.link) | Twinysam | Twinysam kept copies of the pages used here. |
| [Two loading pages](https://gist.github.com/ciaran/e9b40b2595a5995e8ca4a2009038f951) | ciarán | ciarán shared the source of the two pages with HI_ and HIDDE. |
| [The earlier LOAD_COMPLETE page](https://pastebin.com/Ccxe0WTC) | an unnamed participant | A post of 3 July linked to the text before the change. |
| [Journal of terminal41](https://docs.google.com/document/d/1V9TsI8D-NG191aNplbQxnteboUc_TYl0IViFtkwDKWA/edit) |  | The players recorded the changes to the loading pages. |

</div>

<!-- /links -->
