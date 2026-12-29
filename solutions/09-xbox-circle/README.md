<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<div align="center">

# How the Xbox printer spelled NEW PLANET DISCOVERED

</div>

<p align="center"><b>In INSIDE on Xbox One, the printer produces lines of dots, dashes and slashes.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/puzzle.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>The long lines form a circle.</b><br>
Read the dashes inside it as Braille and you can see why the players questioned one letter.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=circle-xbox-strings"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Two ways to read the circle

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>By hand.</b><br>
Use squared paper or a spreadsheet with square cells.<br>
You need only the posted lines and the tables below.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With Python 3 and Pillow.</b><br>
Open PowerShell in <code>09-xbox-circle</code>.<br>
Run these commands in PowerShell.</td></tr>
</table>

<p align="center"><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a></p>

```powershell
python -m pip install Pillow
python scripts/sort_circle.py
python scripts/circle_to_braille.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Tip</b><br>
Both scripts read <code>materials</code> independently.<br>
Compare <code>out</code> with the results.<br>
The first script checks the circle against a bitmap.<br>
The second compares the transcription with a message.<br>
Neither needs the game or a live website.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What is given

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=61#c1727575977538923141"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 25 June 2018, PitchBright"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="PitchBright"></picture>&nbsp;<b>PitchBright</b> &nbsp;<sub>25 June 2018</sub><br>
On 25 June 2018 PitchBright reported 36 signs on Xbox, compared with 32 on PC.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the list · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461285019919450123"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>26 June 2018</sub><br>
On 26 June Pitch Bright shared the list and counted 47 distinct lines.<br>
<code>2018-06-26_Pitch-​Bright_Master_​Morse_36.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461361318658834432"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Cowrus (Steam + Xbox One)"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="Cowrus (Steam + Xbox One)"></picture>&nbsp;<b>Cowrus (Steam + Xbox One)</b> &nbsp;<sub>27 June 2018</sub><br>
On 27 June Cowrus shared a recording from another Xbox.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Step by step

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Sort the 35 long lines</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461314979010969600"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>26 June 2018</sub><br>
On 26 June 2018 a Discord message without a name described matching margins.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 June 2018</sub><br>
On 27 June Pitch Bright showed the sorted lines.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461451069336190987"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 June 2018</sub><br>
One line appeared 9 times in 210 trials.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461462294753312768"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462621326096728064"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 June 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>30 June 2018</sub><br>
Pitch Bright suggested using it twice and explained the 36 × 36 square on 30 June.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Set aside the 12 lines shorter than 36 signs.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Sort the rest from left to right.</b><br>
At the first difference, put <code>-</code> before <code>.</code> and <code>.</code> before <code>/</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Number the lines from 101 to 135.</b><br>
Line 101 has 14 dashes, 8 slashes and 14 dashes.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>sort_circle.py</code> uses blue for a dash, orange for a dot and red for a slash.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/1_sorted.png" width="590" alt="Rows 101 to 135 in sorted order. Red slashes trace a curve along the left edge."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Make two halves</b></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · two halves · result/members/2018-07-01_deleted-account_halves.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub><br>
On 1 July 2018 a post showed two halves.<br>
<code>2018-07-01_​deleted-account_​halves.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub><br>
The last four rows of the upper half changed from <code>128 129 131 133</code> to <code>129 128 133 131</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/ties.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · ties.txt · materials/ties.txt"></a></td><td colspan="2" valign="middle"><b>The rule cannot determine the order within margins 3, 2, 1 and 0.</b><br>
Use the order from the revised diagram of 1 July.<br>
You can find the line numbers in <code>ties.txt</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Scan each line from both ends at once.</b><br>
Stop at the first pair of slashes equally far from the ends.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Count the signs before that pair on one side.</b><br>
Count stray slashes too.<br>
They do not form the pair.<br>
Line 109 has a margin of 11.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Group lines by margin.</b><br>
Use 101 twice.<br>
Split each group equally by the total number of slashes.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Put the lines with fewer slashes in the upper half and the others in the lower half.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>In each half use the margins <code>14 11 9 7 6 5 4 3 3 2 2 1 1 1 0 0 0 0</code>.</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 5 July 2018, Discord message without a name"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464296784026664960"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 5 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>5 July 2018</sub><br>
The explanation on 5 July gives the pairs and slash counts.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>After the margin, the first half of each line lists the upper diagram and the rest the lower one.</b><br>
At margin 0, lines 128 and 134 both have nine slashes.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_halves.png" width="590" alt="Two groups of 18 rows begin with 101. The lower group contains more red slashes."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Close the circle</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462975560910635017"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/de8f55a7a0135889.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>1 July 2018</sub><br>
On 1 July 2018 DAD3ANK suggested turning one half over.</td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · the first circle · result/members/2018-07-01_Sean_circle.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 July 2018</sub><br>
Two minutes later <b>Sean</b> posted the first circle.<br>
<code>2018-07-01_Sean_​circle.png</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Keep the lower diagram as the top of the circle.</b><br>
Append the upper diagram in groups from margin 0 to margin 14.<br>
Keep each group's internal order and read each line from left to right.<br>
The script uses these groups to reproduce Sean's picture.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_first.png" width="590" alt="The first circle has 121, 118, 115 and 114 in positions 26 to 29."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td width="880" colspan="2" valign="middle"><b>Check the gaps</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462991098998947850"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub><br>
Later on 1 July a post pointed out gaps without blue squares.</td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · revised circle · result/members/2018-07-01_deleted-account_gaps.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub><br>
The revised circle shows two swaps.<br>
<code>2018-07-01_​deleted-account_​gaps.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463515222863511582"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>3 July 2018</sub><br>
On 3 July the author still had doubts about those pairs.</td></tr>
<tr><td align="center" valign="middle"><a href="result/order.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the row numbers · result/order.txt"></a></td><td colspan="2" valign="middle"><b>Swap rows 26 and 27, then 28 and 29.</b><br>
The labels now read <code>118 121 114 115</code>.<br>
Compare the row numbers with your work.<br>
<code>order.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · the bitmap · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>3 July 2018</sub><br>
The script checks all 1,296 signs against the bitmap from 3 July.<br>
<code>2018-07-03_​deleted-account_​xbox_long_​rearranged.bmp</code></td></tr>
</table>

<p align="center">
<picture><img src="result/4_circle.png" width="590" alt="The orange marks point to rows 118, 121, 114 and 115 in the revised circle."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td width="880" colspan="2" valign="middle"><b>Turn the circle clockwise</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463458429898326016"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>2 July 2018</sub><br>
On 2 July 2018 one diagram showed the marks on their own and a post counted 88 groups.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465261156899094528"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub><br>
On 7 July <b>Sean</b> explained that the orientation mattered.</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit#heading=h.ud0zjcq2l0hb"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · section 2.3"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465318077970513920"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>8 July 2018</sub><br>
On 8 July the summary linked to section 2.3.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Turn the square 90 degrees clockwise without the row labels.</b><br>
The top row becomes the right column.<br>
<code>circle_to_braille.​py</code> repeats the turn.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_turn.png" width="540" alt="After the turn the red area occupies the lower right part of the circle."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-6.svg" width="44" alt="6"></picture></td><td width="880" colspan="2" valign="middle"><b>Read the letters</b></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · the cells · result/members/2018-07-07_Sean_cells.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262322189991936"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 July 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub><br>
On 7 July 2018 <b>Sean</b> posted the cells and pointed to those with a mark in the top row.<br>
<code>2018-07-07_Sean_​cells.png</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Keep the 36 × 36 grid.</b><br>
In each column, find the paired slashes from the top and bottom.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Mark only the blue dashes between them.</b><br>
Each of the 235 dashes becomes a raised dot.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Count from 1 at the top left.</b><br>
Start each band at the row and column below.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Take two columns and three rows per cell.</b><br>
Move three columns right for each new cell.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Top row · First column · Cells</b><br>
6 · 8 · 8<br>
9 · 5 · 10<br>
12 · 3 · 11<br>
15 · 2 · 11<br>
18 · 2 · 11<br>
21 · 3 · 11<br>
24 · 4 · 10<br>
27 · 6 · 9<br>
30 · 9 · 7</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The script uses the positions from Sean's diagram.</b><br>
The messages do not explain how the players chose every starting column.</td></tr>
</table>

<p align="center">
<picture><img src="result/6_cells.png" width="650" alt="The 235 large dots form 88 six-position cells in nine rows. Small dots show empty positions."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/key.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Number the left column from top to bottom <code>1 2 3</code> and the right one <code>4 5 6</code>.</b><br>
In the second cell, dots <code>1345</code> give <code>N</code>.<br>
Use the letters in this key first.<br>
The other signs belong to the later Braille ASCII reading.</td></tr>
</table>

<pre>
A=1     C=14    D=145   E=15
I=24    L=123   N=1345  O=135
P=1234  R=1235  S=234   T=2345
V=1236  W=2456  !=2346  '=3
0=356   1=2     2=23    3=25
4=256   6=235   7=2356  8=236
9=35    -=36
</pre>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465263744650313749"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 July 2018</sub><br>
Reading only letters gives <code>NEWPLANETDICOVERED</code>.<br>
Sean and <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> had already tried <code>NEWPLANETDISCOVERED</code> about five hours before Sean described their work.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465249496180326410"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465249617034870785"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>7 July 2018</sub><br>
At first nothing seemed to happen.<br>
Then <b>thingy</b> found a new status page and noticed <code>PLANET</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 July 2018</sub><br>
Sean reported a new printout with the iOS code <code>MULTIPLEPROBESDIS​PATCHED</code> and the Xbox code.<br>
The message and summary list them in opposite orders.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-7.svg" width="44" alt="7"></picture></td><td colspan="2" valign="middle"><b>Read all 88 cells</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465281749715255308"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br>
<a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · all nine rows · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub><br>
Later on 7 July a post gave the reading <code>NEWPLANETDI!COVERED</code> and all nine rows.<br>
<code>2018-07-07_​deleted-account_​braille.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465290802654871553"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 July 2018</sub><br>
Braille ASCII assigns a text character to each pattern.<br>
Pitch Bright confirmed that the players had used a different table.</td></tr>
<tr><td align="center" valign="middle"><a href="result/reading.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · reading.txt · result/reading.txt"></a></td><td colspan="2" valign="middle"><b>Read all 25 patterns with the key.</b><br>
Keep the letters and the exclamation mark.<br>
Compare <code>reading.txt</code> with your rows.</td></tr>
</table>

<p align="center">
<picture><img src="result/7_reading.png" width="650" alt="Orange letters spell the message across nine rows. A red exclamation mark starts row seven."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-8.svg" width="44" alt="8"></picture></td><td width="880" colspan="2" valign="middle"><b>Compare the sign with S</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465281848445108235"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub><br>
The first cell of row seven has dots <code>2346</code>.<br>
The letter <code>S</code> has <code>234</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 July 2018</sub><br>
Pitch Bright had seen the printer repeat that line several times.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Cover the bottom right dot for comparison.</b><br>
The script keeps the original sign and shows the accepted answer separately, <code>NEWPLANETDISCOVERED</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/8_extra.png" width="500" alt="The exclamation mark on the left has one extra dot at bottom right compared with S on the right."></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What did not work

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463463479697997825"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, TranceFormation"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>2 July 2018</sub><br>
On 2 July 2018 TranceFormation could not read a phrase in Braille.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463773153177501698"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>3 July 2018</sub><br>
On 3 July another attempt failed to reveal words.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Open questions

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465281917646798858"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Unch Punchem"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/55.svg" width="24" align="absmiddle" alt="Unch Punchem"></picture>&nbsp;<b>Unch Punchem</b> &nbsp;<sub>7 July 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 July 2018</sub><br>
Did the printer show a typo?<br>
Unch Punchem asked on 7 July 2018.<br>
That day Pitch Bright reported seeing the same line several times.<br>
The repeats do not show whether the extra dot was deliberate.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465288569087590422"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289674714513420"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289896555315210"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 July 2018</sub><br>
What do the signs between letters mean?<br>
A participant asked on 7 July 2018.<br>
Pitch Bright suggested filler that day.<br>
The discussion also mentions the digits, apostrophe and dash.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/1483518646247751780"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 17 March 2026, BHKR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/1483522499013640203"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 17 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bhkr.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>17 March 2026</sub><br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>17 March 2026</sub><br>
Did the corner marks point to Braille?<br>
BHKR asked on 17 March 2026.<br>
DarkMatter suggested decoration that day.<br>
The saved discussion confirms neither idea.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465959614832443392"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, TheMysticalBard"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465959665243783169"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-channel_themysticalbard.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>9 July 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 July 2018</sub><br>
Did the 12 short lines help?<br>
TheMysticalBard asked on 9 July 2018.<br>
Pitch Bright answered no that day.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/1483213758800068781"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 16 March 2026, DarkMatter"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/1483237364636848220"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 16 March 2026, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>16 March 2026</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>16 March 2026</sub><br>
On 16 March 2026 DarkMatter wondered whether they spell BRAILLEASCII.<br>
<b>BigDusty</b> noted that the lines would need a different grouping.<br>
The posts give no confirmed reading.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 29 files</b></summary>

<table>
<thead><tr><th valign="middle">File</th><th colspan="2" valign="middle">What it is · Where it comes from</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Pitch Bright"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/members/​2018-06-26_Pitch-​Bright_Master_​Morse_36.txt</code></b><br>
The 47 distinct lines in the posted order<br>
Original · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>26 June 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/ties.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/ties.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>materials/ties.txt</code></b><br>
Row numbers for the four tied widths<br>
Rebuilt for this map after an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-03_​deleted-account_​xbox_long_​rearranged.bmp</code></b><br>
The 36 × 36 bitmap used for comparison<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>3 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-07_​deleted-account_​braille.txt</code></b><br>
All 88 signs in Braille ASCII<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sort_circle.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/sort_circle.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 5 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>scripts/sort_​circle.py</code></b><br>
Sort by paired slashes and compare the circle<br>
Rebuilt for this map after Pitch Bright, DAD3ANK, Sean and an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>5 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/circle_to_braille.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/circle_to_braille.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>scripts/circle_to_​braille.py</code></b><br>
Read the dashes and compare both readings<br>
Rebuilt for this map after Sean, Pitch Bright and an unnamed participant<br>
<picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_sorted.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/1_sorted.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_sorted.png</code></b><br>
Long lines numbered 101 to 135<br>
Comes out of <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_halves.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_halves.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_halves.png</code></b><br>
The two halves before joining<br>
Comes out of <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_first.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/3_first.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_first.png</code></b><br>
The first circle with rows 26 to 29 marked<br>
Comes out of <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_circle.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/4_circle.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_circle.png</code></b><br>
The circle after two swaps<br>
Comes out of <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/order.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · result/order.txt"></a></td><td colspan="2" valign="middle"><b><code>result/order.txt</code></b><br>
Row order before and after the swaps<br>
Comes out of <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_turn.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/5_turn.png"></a></td><td colspan="2" valign="middle"><b><code>result/5_turn.png</code></b><br>
A quarter turn clockwise<br>
Comes out of <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/6_cells.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/6_cells.png"></a></td><td colspan="2" valign="middle"><b><code>result/6_cells.png</code></b><br>
The 235 dashes as dots in 88 cells<br>
Comes out of <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/7_reading.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/7_reading.png"></a></td><td colspan="2" valign="middle"><b><code>result/7_reading.​png</code></b><br>
All signs with the letters in orange<br>
Comes out of <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/8_extra.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/8_extra.png"></a></td><td colspan="2" valign="middle"><b><code>result/8_extra.png</code></b><br>
The extra dot in the exclamation mark<br>
Comes out of <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/reading.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · result/reading.txt"></a></td><td colspan="2" valign="middle"><b><code>result/reading.txt</code></b><br>
The nine rows and the three readings<br>
Comes out of <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-27_Pitch-Bright_sorted.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-06-27_Pitch-Bright_sorted.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-27_Pitch-​Bright_sorted.png</code></b><br>
The sorted printout<br>
Original · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 June 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-30_deleted-account_shape.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-06-30_deleted-account_shape.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462692177445781565"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-30_​deleted-account_​shape.png</code></b><br>
The curve in plain text<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>30 June 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-30_deleted-account_shape2.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-06-30_deleted-account_shape2.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462693083792932876"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-30_​deleted-account_​shape2.png</code></b><br>
The highlighted slashes<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>30 June 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-30_deleted-account_shape3.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-06-30_deleted-account_shape3.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462694272777453569"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-30_​deleted-account_​shape3.png</code></b><br>
Three colours before assembly<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>30 June 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-01_deleted-account_halves.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_​deleted-account_​halves.png</code></b><br>
First two halves<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_revised.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-01_deleted-account_revised.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_​deleted-account_​revised.png</code></b><br>
The revised halves<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-01_Sean_circle.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_Sean_​circle.png</code></b><br>
The first closed circle<br>
Original · <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-01_deleted-account_gaps.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_​deleted-account_​gaps.png</code></b><br>
The spacing after two swaps<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-02_deleted-account_xboxstrings1.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-02_deleted-account_xboxstrings1.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463455654338625558"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-02_​deleted-account_​xboxstrings1.png</code></b><br>
The circle on 2 July<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>2 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-02_deleted-account_blocks.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-02_deleted-account_blocks.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-02_​deleted-account_​blocks.png</code></b><br>
Groups before rotation<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>2 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-07_Sean_cells.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-07_Sean_​cells.png</code></b><br>
The grid used to place the cells<br>
Original · <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_Sean_summary.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-07_Sean_summary.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-07_Sean_​summary.png</code></b><br>
The cells in the summary<br>
Original · <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_deleted-account_braille2.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-07_deleted-account_braille2.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465295632140337152"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-07_​deleted-account_​braille2.png</code></b><br>
The reading over the dots<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub></td></tr>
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
<tr><td width="132" align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · INSIDE - PRINTER SECRET"></a></td><td width="880" colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
The group describes the clockwise turn in section 2.3</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Braille alphabet"></a></td><td colspan="2" valign="middle"><b>Braille alphabet</b><br>
<picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="PharmaBraille"></picture>&nbsp;<b>PharmaBraille</b><br>
gareB3AR shared this alphabet for checking the letters</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/gamesbyian/GRA-EDISNI/blob/main/data/printer-reference/xbox-one-raw.txt"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · Xbox One lines"></a></td><td colspan="2" valign="middle"><b>Xbox One lines</b><br>
<picture><img src="../../.github/readme/people-github-gamesbyian.avif" width="24" align="absmiddle" alt="gamesbyian"></picture>&nbsp;<b>gamesbyian</b><br>
Compare the printer lines with this list</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a></td><td colspan="2" valign="middle"><b>inside_arg.ipynb</b><br>
<picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="shirazkn"></picture>&nbsp;<b>shirazkn</b><br>
The notebook contains Xbox and PC data</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/94rsTwt8"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · 94rsTwt8"></a></td><td colspan="2" valign="middle"><b>94rsTwt8</b><br>
Compare the rows before assembly</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/8GVvYbpT"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · 8GVvYbpT"></a></td><td colspan="2" valign="middle"><b>8GVvYbpT</b><br>
Compare the order in the finished circle</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
