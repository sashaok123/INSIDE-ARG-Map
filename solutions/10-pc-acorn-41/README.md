<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<div align="center">

# The acorn from the PC printer

</div>

<p align="center"><b>In INSIDE on PC and PlayStation 4 an old printer near the end of the game prints lines of dots, dashes and slashes.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>In the right order 32 of these lines draw an acorn with the number 41.</b><br>
Together with the Game of Life the acorn gives two words, LIFE DETECTED.<br>
With the files here you can do every step yourself.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_acorn.png" width="380" alt="A square of 32 by 32 cells. Light cells draw an acorn and the number 41, orange cells lie across its lower part."></picture>
</p>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=acorn-number-41"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Two ways to do it

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>By hand.</b><br>
Open the page for moving the lines in a browser, or work with the GIMP and Photoshop files of the players.<br>
They lie in <code>materials/members</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With scripts.</b><br>
You need Python 3 with numpy and Pillow.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html"><img src="../../.github/readme/links/jump-move-lines-en.avif" width="449" alt="Move the lines"></a> <a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a></p>

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Tip</b><br>
The scripts write their pictures into the folder <code>out</code>.<br>
At the end each one says whether the result is right.<br>
The right pictures are in <code>result</code>.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What is given

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · printer_lines.txt · materials/printer_lines.txt"></a></td><td width="880" colspan="2" valign="middle"><b><code>printer_lines.txt</code> has all 41 lines that the printer prints.</b><br>
32 of them have 32 signs, nine are shorter.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 27 July 2016, Talhante"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 18 February 2017, AsinoEsel"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/54.svg" width="24" align="absmiddle" alt="Talhante"></picture>&nbsp;<b>Talhante</b> &nbsp;<sub>27 July 2016</sub><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>18 February 2017</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>27 June 2018</sub><br>
Talhante copied the first lines from a video on 27 July 2016.<br>
On 18 February 2017 the list was complete: <b>AsinoEsel</b> had recorded the printer for six hours, and <b>i_hate_drm</b> compared the lists.<br>
In June 2018 <b>thingy</b> found the same 41 lines in the code of the game.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Step by step

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>The lines make a square</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 26 February 2017, AsinoEsel"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>26 February 2017</sub><br>
26 February 2017, <b>Sean</b> and <b>AsinoEsel</b>: 32 lines with 32 signs each make a square.<br>
So the lines may be the rows of a picture.<br>
Here they are in alphabetical order.<br>
A slash is light, a dot is orange, a dash is dark.<br>
Parts of a figure can already be seen, but in pieces.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_alphabet.png" width="320" alt="The 32 lines in alphabetical order: two broken halves of a figure, one above the other"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>The slashes at the edges give the order</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 27 February 2017, TranceFormation"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>27 February 2017</sub><br>
27 February 2017, TranceFormation: the lines could be sorted by hand, by where the slashes stand closest.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>8 July 2018</sub><br>
8 July 2018, Discord message without a name: exactly half of the lines end with a slash.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 July 2018</sub><br>
9 July 2018, Pitch Bright: the slashes at the edges are spread 1:3 and 1:2.<br>
In the finished picture every third line begins with a slash (rows 1, 4, 7 and so on), and every second line ends with one (rows 2, 4, 6 and so on).</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>In the browser:</b><br>
press "Sort by the edges" on the page.<br>
After that a row only changes places with rows that have the same edges.<br>
Drag the rows until the outline of the figure runs on from row to row.<br>
The text below the picture counts the rows that are right.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the file of 8 July · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a></td><td colspan="2" valign="middle"><b>In GIMP:</b><br>
open the file of 8 July.<br>
Each line is a layer that is one pixel high.<br>
Zoom in to 800 %, choose a layer and move it with the Move tool and the arrow keys.<br>
At the bottom 8 rows are free, where you can put lines aside.<br>
<code>2018-07-08_​deleted-account_​pc_long2.xcf</code></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · mechler&#x27;s file · materials/members/2018-07-08_mechler_pc-code-image.psd"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>8 July 2018</sub><br>
<b>In Photoshop:</b><br>
mechler's file has the 32 rows as layers in the group Rows, each 13 pixels high.<br>
The columns are in the hidden group Columns.<br>
<code>2018-07-08_​mechler_pc-code-​image.psd</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With the script:</b><br>
<code>sort_acorn.py</code> puts each line on a row that fits its edges, and lines with similar slashes next to each other.<br>
This is only a draft: 18 of the 32 lines are at the right place, the others have to be moved by eye.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_draft.png" width="320" alt="The draft of the script: the cap and the outline of an acorn can be seen, some rows are wrong"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/paper.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Players arranged the strings by hand.</b><br>
On 9 July 2018 <b>Neuralzen</b> showed a picture made by alternating the PC strings.<br>
The draft script illustrates one possible approach.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>The picture comes out</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/time.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>All on 9 July 2018:</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Neuralzen"></a><br>
<a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · upside down · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9 July 2018</sub><br>
<b>Neuralzen</b> posted the first picture, still upside down.<br>
<code>2018-07-09_​Neuralzen_pc_​codes_object.jpg</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 July 2018</sub><br>
Pitch Bright already had a similar picture and had thought of an acorn, but doubted it.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9 July 2018</sub><br>
LukeFZ changed the order of some lines and read the number 71.<br>
Then came the whole picture, the right way up.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture><br>
<picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 July 2018</sub><br>
ftsh read the number as 41.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, redclover"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture><br>
<picture><img src="../../media/faces/00f35bad06403746.avif" width="24" align="absmiddle" alt="redclover"></picture>&nbsp;<b>redclover</b> &nbsp;<sub>9 July 2018</sub><br>
redclover posted the order as text.<br>
Both scripts here read this file.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 July 2018</sub><br>
On 9 July 2018 ftsh reported that just one of about a thousand arrangements gave a complete figure.<br>
The picture above shows 103 orange dots on the acorn.<br>
On 10 June 2021 <b>4987372</b> showed how to read them with the Game of Life.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>The word is guessed</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, MKL"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 April 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-mkl.avif" width="24" align="absmiddle" alt="MKL"></picture>&nbsp;<b>MKL</b> &nbsp;<sub>13 April 2019</sub><br>
13 April 2019.<br>
The printers of other platforms had given NEW PLANET DISCOVERED and MULTIPLE PROBES DISPATCHED.<br>
<b>thingy</b> thought that a sign of life belongs between the two.<br>
Ten minutes later <b>MKL</b> typed LIFEDETECTED on playdead.com, and the site accepted it.<br>
How the acorn leads to this word was still unknown.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>The acorn is a pattern in the Game of Life</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 June 2021</sub><br>
10 June 2021, <b>4987372</b>: Conway's Game of Life has a start pattern called Acorn, and 41 is the number of steps.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The Game of Life is a grid of cells.</b><br>
In each step a living cell with two or three living neighbours stays alive, and an empty cell with exactly three comes alive.<br>
All others are empty after the step.</td></tr>
<tr><td align="center" valign="middle"><a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · playgameoflife.com"></a></td><td colspan="2" valign="middle"><b>In the browser:</b><br>
open playgameoflife.com and press NEXT until the counter says 41.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With the script:</b><br>
<code>life_41.py</code> does the 41 steps.<br>
Then 102 cells are alive, in a field of 15 rows and 30 columns.</td></tr>
</table>

<p align="center">
<picture><img src="result/4_step_41.png" width="320" alt="Step 41 of the pattern: 102 blue cells in the lower half of the square"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-6.svg" width="44" alt="6"></picture></td><td width="880" colspan="2" valign="middle"><b>The dots say LIFE DETECTED</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 June 2021</sub><br>
The same day <b>4987372</b> laid step 41 over the acorn.<br>
The upper left corner of the pattern comes to row 17, column 2.<br>
How this place was found was not described.<br>
The script tries all places and takes the one with the most cells on dots: 52.<br>
The second best place has 40.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>25 June 2021</sub><br>
<picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>25 June 2021</sub><br>
Under the pattern dots and dashes change places: a dot goes away, and a dash becomes a dot.<br>
Slashes stay.<br>
On 25 June 2021 Pitch Bright showed this in pictures.<br>
Two hours later 4987372 named the rule: XOR.<br>
A place gets a dot if there was a dot or a living cell, but not both.</td></tr>
<tr><td align="center" valign="middle"><a href="result/4_step_41.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · 4_step_41.png · result/4_step_41.png"></a><br>
<a href="result/3_acorn.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · 3_acorn.png · result/3_acorn.png"></a></td><td colspan="2" valign="middle"><b>In GIMP or Photoshop:</b><br>
lay <code>4_step_41.png</code> as a layer over <code>3_acorn.png</code>, both have the same size.<br>
Make it half transparent.<br>
Rub out every dot under a blue cell, and paint a dot on every dash under one.<br>
Leave all the slashes in place.<br>
The 90 dots spell LIFE DETECTED.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With the script:</b><br>
<code>life_41.py</code> draws both pictures.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_both.png" width="320" alt="Step 41 over the acorn: green cells lie on dots, blue cells beside them"></picture>
</p>

<p align="center">
<picture><img src="result/6_words.png" width="320" alt="Only the dots that are left: LIFE in the upper line, DETECTED in the lower line"></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What did not work

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 28 February 2017, TranceFormation"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>28 February 2017</sub><br>
Morse code (TranceFormation, 2017): far too many readings, none with sense</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>8 July 2018</sub><br>
Sorting by alphabet (ftsh, 2018), each time with another sign first: nothing came out</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>8 July 2018</sub><br>
Lines cut out of paper and moved by hand (DAD3ANK, 2018): nothing certain</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, DAD3ANK"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>11 July 2018</sub><br>
<picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>11 July 2018</sub><br>
"acorn" as a code word on the site (DAD3ANK, 2018): not accepted, and neither were acorn41 and similar words (ftsh)</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 2 September 2018, Kil 🇵🇸"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4b.svg" width="24" align="absmiddle" alt="Kil 🇵🇸"></picture>&nbsp;<b>Kil 🇵🇸</b> &nbsp;<sub>2 September 2018</sub><br>
Reading the 103 dots as Braille, as Morse code or by counting (list by Kil, 2018): no text</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 June 2020, Mykonos"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-mykonos.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>27 June 2020</sub><br>
The acorn picture itself as the start of the Game of Life (Mykonos, 2020): nothing</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, SSSZmeY"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-ssszmey.avif" width="24" align="absmiddle" alt="SSSZmeY"></picture>&nbsp;<b>SSSZmeY</b> &nbsp;<sub>13 April 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 April 2019</sub><br>
Step 41 was proposed by SSSZmeY as early as April 2019. thingy tried it and saw nothing interesting.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>More tries are on the map.</b></td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=ways&amp;at=acorn-number-41"><img src="../../.github/readme/links/jump-attempts-en.avif" width="449" alt="More attempts"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Open questions

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Do the nine short strings from the PC printer contain a message?</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 July 2018</sub><br>
ftsh had a MATLAB script that sorts the lines, but did not post it.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 12 July 2018, late night wife alert"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4c.svg" width="24" align="absmiddle" alt="late night wife alert"></picture>&nbsp;<b>late night wife alert</b> &nbsp;<sub>12 July 2018</sub><br>
Several web pages for mixing or shifting the lines are gone, for example the one by late night wife alert.<br>
<code>move_lines.html</code> was made in their place.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 25 files</b></summary>

<table>
<thead><tr><th valign="middle">File</th><th colspan="2" valign="middle">What it is · Where it comes from</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/printer_lines.txt"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 18 February 2017, AsinoEsel"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/printer_​lines.txt</code></b><br>
All 41 lines of the printer, sorted by alphabet<br>
Rebuilt for this map after AsinoEsel and i_hate_drm<br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>18 February 2017</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-08_​deleted-account_​pc_long2.xcf</code></b><br>
GIMP file: each long line is a layer of its own<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>8 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-08_mechler_pc-code-image.psd"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-08_​mechler_pc-code-​image.psd</code></b><br>
Photoshop file: the 32 rows and the 32 columns as layers<br>
Original · <picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>8 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​Neuralzen_pc_​long2_interlaced_​object.xcf</code></b><br>
GIMP file with the first order that shows an object<br>
Original · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_LukeFZ_​acorn_pccodes.xcf</code></b><br>
GIMP file with the acorn, the order at the bottom still in doubt<br>
Original · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, redclover"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​redclover_inside-​pc-long-ascii.txt</code></b><br>
The 32 lines in the order of the acorn, as text<br>
Original · <picture><img src="../../media/faces/00f35bad06403746.avif" width="24" align="absmiddle" alt="redclover"></picture>&nbsp;<b>redclover</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_mechler_pc_codes.xlsx"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-09_mechler_pc_codes.xlsx"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​mechler_pc_codes.​xlsx</code></b><br>
Excel table for rearranging and counting the lines<br>
Original · <picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-11_LukeFZ_acorn.xcf"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-11_LukeFZ_acorn.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-11_LukeFZ_​acorn.xcf</code></b><br>
GIMP file with all long lines in the right order<br>
Original · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>11 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-11_​deleted-account_​pc_long2_​interlaced_object.​xcf</code></b><br>
GIMP file with the acorn, each line a layer<br>
Original by an unnamed participant<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>11 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sort_acorn.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/sort_acorn.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>scripts/sort_​acorn.py</code></b><br>
Sorts the lines and draws the acorn<br>
Rebuilt for this map after Neuralzen, Pitch Bright, LukeFZ and redclover<br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/life_41.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/life_41.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>scripts/life_41.py</code></b><br>
Runs Acorn for 41 steps and lays it over the acorn<br>
Rebuilt for this map after 4987372 and Pitch Bright<br>
<picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>25 June 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/gaps_41.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/gaps_41.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466750061410517004"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><b><code>scripts/gaps_41.py</code></b><br>
The script counts how many breaks in the pattern fall on letters and on live cells. The table of breaks is <a href="materials/gaps.txt"><code>materials/gaps.txt</code></a>. Made for this map from a picture by DAD3ANK.<br>
<picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>11 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/move_lines.html"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tools/move_lines.html"></a></td><td colspan="2" valign="middle"><b><code>tools/move_lines.​html</code></b><br>
Page for moving the lines by hand, opens in any browser<br>
Made for this map</td></tr>
<tr><td align="center" valign="middle"><a href="result/1_alphabet.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/1_alphabet.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_alphabet.​png</code></b><br>
The 32 long lines in alphabetical order<br>
Comes out of <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_draft.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_draft.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_draft.png</code></b><br>
Draft of the script, 18 lines at the right place<br>
Comes out of <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_acorn.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/3_acorn.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_acorn.png</code></b><br>
The acorn with the number 41<br>
Comes out of <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_step_41.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/4_step_41.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_step_41.​png</code></b><br>
Step 41 of Acorn at its place on the field<br>
Comes out of <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_both.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/5_both.png"></a></td><td colspan="2" valign="middle"><b><code>result/5_both.png</code></b><br>
Step 41 over the acorn, green where a cell lies on a dot<br>
Comes out of <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/6_words.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/6_words.png"></a></td><td colspan="2" valign="middle"><b><code>result/6_words.png</code></b><br>
The words LIFE DETECTED<br>
Comes out of <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_​Neuralzen_pc_​codes_object.jpg</code></b><br>
The first picture, upside down<br>
Original · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_LukeFZ_unknown.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-09_LukeFZ_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_LukeFZ_​unknown.png</code></b><br>
The whole picture, upright<br>
Original · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_ftsh_D4.jpg"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-09_ftsh_D4.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_ftsh_​D4.jpg</code></b><br>
The picture turned by 90 degrees<br>
Original · <picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_ftsh_D7.jpg"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2018-07-09_ftsh_D7.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_ftsh_​D7.jpg</code></b><br>
Only the 103 dots<br>
Original · <picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2021-06-10_4987372_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-10_​4987372_unknown.png</code></b><br>
Step 41 of Acorn<br>
Original · <picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 June 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-10_4987372_41.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2021-06-10_4987372_41.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-10_​4987372_41.png</code></b><br>
Step 41 over the acorn<br>
Original · <picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 June 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-25_Pitch-​Bright_Screen_​Shot.png</code></b><br>
The words, put together from two pictures<br>
Original · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>25 June 2021</sub></td></tr>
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
<tr><td width="132" align="center" valign="middle"><a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Game of Life in the browser"></a></td><td width="880" colspan="2" valign="middle"><b>Game of Life in the browser</b><br>
Opens with the pattern Acorn. 4987372 posted this link in 2021</td></tr>
<tr><td align="center" valign="middle"><a href="https://conwaylife.com/wiki/Acorn"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Acorn in the wiki of the Game of Life"></a></td><td colspan="2" valign="middle"><b>Acorn in the wiki of the Game of Life</b><br>
4987372 linked this pattern.<br>
Not tested here (HTTP 403).</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · GIMP"></a></td><td colspan="2" valign="middle"><b>GIMP</b><br>
Free picture editor, opens the xcf files</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
The shared document of the players with all printer lines</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=B_u_0o-c3vo"><img src="../../.github/readme/links/link-inline-video-en.avif" height="28" alt="Video · YouTube, 17 February 2017, AsinoEsel"></a></td><td colspan="2" valign="middle"><b>Film with 126 printed lines</b> <picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>17 February 2017</sub><br>
Recorded in the game in February 2017</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/DAfU67wV"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · The dots of the acorn as zeros and ones"></a></td><td colspan="2" valign="middle"><b>The dots of the acorn as zeros and ones</b><br>
Posted without a name in July 2018. thingy shared the link in the chat in 2019</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a></td><td colspan="2" valign="middle"><b>inside_arg.ipynb</b><br>
<picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="shirazkn"></picture>&nbsp;<b>shirazkn</b><br>
Notebook with the lines of the PC and the Xbox as data</td></tr>
<tr><td align="center" valign="middle"><a href="https://output.jsbin.com/xaweyereqo/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Page for shifting the PC lines"></a></td><td colspan="2" valign="middle"><b>Page for shifting the PC lines</b><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b><br>
A trial from June 2020.<br>
Not tested here (HTTP 403).</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
