<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The macOS printer and a poem

</div>

The printer in INSIDE for macOS gives dots and dashes. The spaces show where each line fits in a poem by **E. E. Cummings**. The dots mark a message.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=macos-printer-16-strings"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Open the poem beside `materials/masks.txt`. Use a fixed-width font. Save only the 16 lines as `poem.txt` in UTF-8. Keep punctuation and spaces.<br>the poem <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · the poem"></a>

**With Python 3.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a><br>Open PowerShell in `16-macos-poem` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/poem_overlay.py poem.txt

Compare `out` with the results. Without `poem.txt`, omit the argument. This checks the saved positions and the 34 marked letters only.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 24 June 2020, kobutsu reported the macOS release. oliver posted the first line. On 25 June, <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="Avatar of shikshake">&nbsp;**shikshake** counted 16 distinct lines in 100 trials. Use the order from <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar of aperson1">&nbsp;**aperson1**.<br>24 June 2020, kobutsu <a href="https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 June 2020, kobutsu"></a><br>24 June 2020, oliver <a href="https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 June 2020, oliver"></a><br>25 June 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, shikshake"></a><br>25 June 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Restore a space

On 25 June 2020, <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Avatar of Bob_blib">&nbsp;**Bob_blib** noticed a missing space and checked the spreadsheet. Split the first group of 12 dashes after dash 4. Compare the result with `masks.txt`. The script checks this one change.<br>25 June 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a><br>25 June 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a>

<p align="center">
<img src="result/1_space.png" width="760" alt="The missing space">
</p>

### 2. Match the spaces

On 25 June 2020, **EitherOr** suggested placing the dots over text. <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="Avatar of Mykonos">&nbsp;**Mykonos** chose the poem from the windows in folder 03. Count punctuation too. The first line has groups of 4, 4, 4, 8 and 10 characters. Place printer line 11 below it. Read the letters above its six dots. The script matches group lengths for every line.<br>25 June 2020, EitherOr <a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, EitherOr"></a><br>25 June 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a><br>25 June 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a>

<p align="center">
<img src="result/2_overlay.png" width="760" alt="Mask 11 gives HIBERN">
</p>

### 3. Read in the order of the poem

<img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="Avatar of Mykonos">&nbsp;**Mykonos** matched all 16 lines on 25 June 2020. <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="Avatar of shikshake">&nbsp;**shikshake** shared the table. Read each row from left to right. Lines 12 and 16 give no letters. Mykonos posted the answer. Each column below shows the poem line, printer line and letters. The script checks the joined letters against that answer.<br>25 June 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a><br>25 June 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, shikshake"></a><br>25 June 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a>

<p align="center">
<img src="result/3_message.png" width="760" alt="All 16 pairs">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

On 25 June 2020, <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar of aperson1">&nbsp;**aperson1** doubted that spaces would help. Without spaces, the lengths no longer identify the pairs. The table now returns HTTP 410. <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Avatar of Santi">&nbsp;**Santi** saved the rows on 25 June. The copy matches the corrected file by Bob_blib.<br>25 June 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a><br>25 June 2020, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Santi"></a><br>25 June 2020, Bob&#95;blib · <code>2020-06-25_<wbr>Bob_<wbr>blib_<wbr>macos_<wbr>printer_<wbr>codes_<wbr>corrected.txt</code> <a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the corrected file by Bob_blib · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Did the printer itself include the spaces? On 25 June 2020, **thingy** asked. <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar of aperson1">&nbsp;**aperson1** answered yes. On 26 June, <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Avatar of Santi">&nbsp;**Santi** showed the overlap.<br>25 June 2020, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, thingy"></a><br>25 June 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a><br>26 June 2020, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 June 2020, Santi"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 11 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>aperson1_<wbr>order.txt</code> <a href="materials/members/2020-06-25_aperson1_order.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2020-06-25_aperson1_order.txt"></a><br>Order of discovery<br>Original · 25 June 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>shikshake_<wbr>codes.txt</code> <a href="materials/members/2020-06-25_shikshake_codes.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2020-06-25_shikshake_codes.txt"></a><br>First list<br>Original · 25 June 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, shikshake"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>Twinysam_<wbr>bits.txt</code> <a href="materials/members/2020-06-25_Twinysam_bits.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2020-06-25_Twinysam_bits.txt"></a><br>Zeros and ones<br>Original by Twinysam<br>25 June 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, twinysam"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>Bob_<wbr>blib_<wbr>macos_<wbr>printer_<wbr>codes_<wbr>corrected.txt</code> <a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a><br>Corrected list<br>Original · 25 June 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a> |
| <code>materials/<wbr>masks.txt</code> <a href="materials/masks.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/masks.txt"></a><br>Dots and dashes in plain text<br>Rebuilt for this map after Bob_blib<br>25 June 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a> |
| <code>materials/<wbr>positions.txt</code> <a href="materials/positions.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/positions.txt"></a><br>Only the marked letters<br>Rebuilt for this map after Mykonos<br>25 June 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a> |
| <code>scripts/<wbr>poem_<wbr>overlay.py</code> <a href="scripts/poem_overlay.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/poem_overlay.py"></a><br>Match the spaces<br>Rebuilt for this map after EitherOr, Mykonos and shikshake<br>25 June 2020, EitherOr <a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, EitherOr"></a> |
| <code>result/<wbr>1_<wbr>space.png</code> <a href="result/1_space.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_space.png"></a><br>The missing space<br>Comes out of `scripts/poem_overlay.py` |
| <code>result/<wbr>2_<wbr>overlay.png</code> <a href="result/2_overlay.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_overlay.png"></a><br>Mask 11 gives HIBERN<br>Comes out of `scripts/poem_overlay.py` |
| <code>result/<wbr>3_<wbr>message.png</code> <a href="result/3_message.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_message.png"></a><br>All 16 pairs<br>Comes out of `scripts/poem_overlay.py` |
| <code>result/<wbr>letters.txt</code> <a href="result/letters.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/letters.txt"></a><br>The 34 letters<br>Comes out of `scripts/poem_overlay.py` |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **pity this busy monster, manunkind** · E. E. Cummings <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · pity this busy monster, manunkind"></a><br>Mykonos used the poem. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
