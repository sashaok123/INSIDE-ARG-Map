<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<div align="center">

# The macOS printer and a poem

</div>

<p align="center"><b>The printer in INSIDE for macOS gives dots and dashes.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/book.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>The spaces show where each line fits in a poem by <b>E. E. Cummings</b>.</b><br>
The dots mark a message.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=macos-printer-16-strings"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Two ways to repeat the solution

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · the poem"></a></td><td width="880" colspan="2" valign="middle"><b>By hand.</b><br>
Open the poem beside <code>materials/masks.txt</code>.<br>
Use a fixed-width font.<br>
Save only the 16 lines as <code>poem.txt</code> in UTF-8.<br>
Keep punctuation and spaces.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With Python 3.</b><br>
Open PowerShell in <code>16-macos-poem</code> and run these commands.</td></tr>
</table>

<p align="center"><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a></p>

```powershell
python -m pip install "Pillow>=10.1.0"
python scripts/poem_overlay.py poem.txt
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Tip</b><br>
Compare <code>out</code> with the results.<br>
Without <code>poem.txt</code>, omit the argument.<br>
This checks the saved positions and the 34 marked letters only.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What is given

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 24 June 2020, kobutsu"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 24 June 2020, oliver"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, shikshake"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-kobutsu.avif" width="24" align="absmiddle" alt="kobutsu"></picture>&nbsp;<b>kobutsu</b> &nbsp;<sub>24 June 2020</sub><br>
<picture><img src="../../.github/readme/people-discord-oliver.avif" width="24" align="absmiddle" alt="oliver"></picture>&nbsp;<b>oliver</b> &nbsp;<sub>24 June 2020</sub><br>
<picture><img src="../../media/faces/2e7da4591d4f451d.avif" width="24" align="absmiddle" alt="shikshake"></picture>&nbsp;<b>shikshake</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 June 2020</sub><br>
On 24 June 2020, kobutsu reported the macOS release. oliver posted the first line.<br>
On 25 June, shikshake counted 16 distinct lines in 100 trials.<br>
Use the order from aperson1.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Step by step

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Restore a space</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 June 2020</sub><br>
On 25 June 2020, Bob_blib noticed a missing space and checked the spreadsheet.<br>
Split the first group of 12 dashes after dash 4.<br>
Compare the result with <code>masks.txt</code>.<br>
The script checks this one change.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_space.png" width="760" alt="The missing space"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Match the spaces</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, EitherOr"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-eitheror.avif" width="24" align="absmiddle" alt="EitherOr"></picture>&nbsp;<b>EitherOr</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>25 June 2020</sub><br>
On 25 June 2020, <b>EitherOr</b> suggested placing the dots over text.<br>
Mykonos chose the poem from the windows in folder 03.<br>
Count punctuation too.<br>
The first line has groups of 4, 4, 4, 8 and 10 characters.<br>
Place printer line 11 below it.<br>
Read the letters above its six dots.<br>
The script matches group lengths for every line.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_overlay.png" width="760" alt="Mask 11 gives HIBERN"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Read in the order of the poem</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, shikshake"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/2e7da4591d4f451d.avif" width="24" align="absmiddle" alt="shikshake"></picture>&nbsp;<b>shikshake</b> &nbsp;<sub>25 June 2020</sub><br>
Mykonos matched all 16 lines on 25 June 2020. shikshake shared the table.<br>
Read each row from left to right.<br>
Lines 12 and 16 give no letters.<br>
Mykonos posted the answer.<br>
Each column below shows the poem line, printer line and letters.<br>
The script checks the joined letters against that answer.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_message.png" width="760" alt="All 16 pairs"></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What did not work

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Santi"></a><br>
<a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the corrected file by Bob_blib · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/5833876bf81b9af0.avif" width="24" align="absmiddle" alt="Santi"></picture>&nbsp;<b>Santi</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 June 2020</sub><br>
On 25 June 2020, aperson1 doubted that spaces would help.<br>
Without spaces, the lengths no longer identify the pairs.<br>
The table now returns HTTP 410.<br>
Santi saved the rows on 25 June.<br>
The copy matches the corrected file by Bob_blib.<br>
<code>2020-06-25_Bob_​blib_macos_​printer_codes_​corrected.txt</code></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Open questions

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 June 2020, Santi"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/5833876bf81b9af0.avif" width="24" align="absmiddle" alt="Santi"></picture>&nbsp;<b>Santi</b> &nbsp;<sub>26 June 2020</sub><br>
Did the printer itself include the spaces?<br>
On 25 June 2020, <b>thingy</b> asked. aperson1 answered yes.<br>
On 26 June, Santi showed the overlap.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 11 files</b></summary>

<table>
<thead><tr><th valign="middle">File</th><th colspan="2" valign="middle">What it is · Where it comes from</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/members/2020-06-25_aperson1_order.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2020-06-25_aperson1_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, aperson1"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_​aperson1_order.txt</code></b><br>
Order of discovery<br>
Original · <picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 June 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2020-06-25_shikshake_codes.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2020-06-25_shikshake_codes.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, shikshake"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_​shikshake_codes.txt</code></b><br>
First list<br>
Original · <picture><img src="../../media/faces/2e7da4591d4f451d.avif" width="24" align="absmiddle" alt="shikshake"></picture>&nbsp;<b>shikshake</b> &nbsp;<sub>25 June 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2020-06-25_Twinysam_bits.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2020-06-25_Twinysam_bits.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, twinysam"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_​Twinysam_bits.txt</code></b><br>
Zeros and ones<br>
Original by Twinysam<br>
<picture><img src="../../.github/readme/people-github-twinysam.avif" width="24" align="absmiddle" alt="twinysam"></picture>&nbsp;<b>twinysam</b> &nbsp;<sub>25 June 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_Bob_​blib_macos_​printer_codes_​corrected.txt</code></b><br>
Corrected list<br>
Original · <picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 June 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/masks.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/masks.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Bob_blib"></a></td><td colspan="2" valign="middle"><b><code>materials/masks.txt</code></b><br>
Dots and dashes in plain text<br>
Rebuilt for this map after Bob_blib<br>
<picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 June 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/positions.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/positions.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, Mykonos"></a></td><td colspan="2" valign="middle"><b><code>materials/​positions.txt</code></b><br>
Only the marked letters<br>
Rebuilt for this map after Mykonos<br>
<picture><img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>25 June 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/poem_overlay.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/poem_overlay.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, EitherOr"></a></td><td colspan="2" valign="middle"><b><code>scripts/poem_​overlay.py</code></b><br>
Match the spaces<br>
Rebuilt for this map after EitherOr, Mykonos and shikshake<br>
<picture><img src="../../.github/readme/people-discord-eitheror.avif" width="24" align="absmiddle" alt="EitherOr"></picture>&nbsp;<b>EitherOr</b> &nbsp;<sub>25 June 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_space.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/1_space.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_space.png</code></b><br>
The missing space<br>
Comes out of <code>scripts/poem_​overlay.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_overlay.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_overlay.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_overlay.​png</code></b><br>
Mask 11 gives HIBERN<br>
Comes out of <code>scripts/poem_​overlay.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_message.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/3_message.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_message.​png</code></b><br>
All 16 pairs<br>
Comes out of <code>scripts/poem_​overlay.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/letters.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · result/letters.txt"></a></td><td colspan="2" valign="middle"><b><code>result/letters.txt</code></b><br>
The 34 letters<br>
Comes out of <code>scripts/poem_​overlay.py</code></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">By · What it is</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · pity this busy monster, manunkind"></a></td><td width="880" colspan="2" valign="middle"><b>pity this busy monster, manunkind</b><br>
<picture><img src="../../.github/readme/initials/45.svg" width="24" align="absmiddle" alt="E. E. Cummings"></picture>&nbsp;<b>E. E. Cummings</b><br>
Mykonos used the poem.</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
