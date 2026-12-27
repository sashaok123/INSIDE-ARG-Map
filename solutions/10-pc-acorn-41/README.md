<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The acorn from the PC printer

</div>

In INSIDE on PC and PlayStation 4 an old printer near the end of the game prints lines of dots, dashes and slashes. In the right order 32 of these lines draw an acorn with the number 41. Together with the Game of Life the acorn gives two words, LIFE DETECTED. With the files here you can do every step yourself.

<p align="center">
<img src="result/3_acorn.png" width="380" alt="A square of 32 by 32 cells. Light cells draw an acorn and the number 41, orange cells lie across its lower part.">
</p>

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=acorn-number-41"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Two ways to do it

</div>

**By hand.** Open the page for moving the lines in a browser, or work with the GIMP and Photoshop files of the players. They lie in `materials/members`.<br><a href="https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html"><img src="../../.github/readme/links/jump-move-lines-en.avif" width="449" alt="Move the lines"></a>

**With scripts.** You need Python 3 with numpy and Pillow.<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

The scripts write their pictures into the folder `out`. At the end each one says whether the result is right. The right pictures are in `result`.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

<code>printer_<wbr>lines.txt</code> has all 41 lines that the printer prints. 32 of them have 32 signs, nine are shorter.<br><code>printer_<wbr>lines.txt</code> <a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · printer_lines.txt · materials/printer_lines.txt"></a>

Talhante copied the first lines from a video on 27 July 2016. On 18 February 2017 the list was complete: **AsinoEsel** had recorded the printer for six hours, and **i_hate_drm** compared the lists. In June 2018 **thingy** found the same 41 lines in the code of the game.<br>27 July 2016, Talhante <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 27 July 2016, Talhante"></a><br>18 February 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 18 February 2017, AsinoEsel"></a><br>27 June 2018, thingy <a href="https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. The lines make a square

26 February 2017, **Sean** and **AsinoEsel**: 32 lines with 32 signs each make a square. So the lines may be the rows of a picture. Here they are in alphabetical order. A slash is light, a dot is orange, a dash is dark. Parts of a figure can already be seen, but in pieces.<br>26 February 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 26 February 2017, AsinoEsel"></a>

<p align="center">
<img src="result/1_alphabet.png" width="320" alt="The 32 lines in alphabetical order: two broken halves of a figure, one above the other">
</p>

### 2. The slashes at the edges give the order

27 February 2017, <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation**: the lines could be sorted by hand, by where the slashes stand closest.<br>27 February 2017, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 27 February 2017, TranceFormation"></a>

8 July 2018, Discord message without a name: exactly half of the lines end with a slash.<br>8 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, Discord message without a name"></a>

9 July 2018, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright**: the slashes at the edges are spread 1:3 and 1:2. In the finished picture every third line begins with a slash (rows 1, 4, 7 and so on), and every second line ends with one (rows 2, 4, 6 and so on).<br>9 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a>

- **In the browser:** press "Sort by the edges" on the page. After that a row only changes places with rows that have the same edges. Drag the rows until the outline of the figure runs on from row to row. The text below the picture counts the rows that are right.
- **In GIMP:** open the file of 8 July. Each line is a layer that is one pixel high. Zoom in to 800 %, choose a layer and move it with the Move tool and the arrow keys. At the bottom 8 rows are free, where you can put lines aside.<br><code>2018-07-08_<wbr>deleted-account_<wbr>pc_<wbr>long2.xcf</code> <a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the file of 8 July · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a>
- **In Photoshop:** mechler's file has the 32 rows as layers in the group Rows, each 13 pixels high. The columns are in the hidden group Columns.<br>8 July 2018, mechler · <code>2018-07-08_<wbr>mechler_<wbr>pc-code-image.psd</code> <a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · mechler&#x27;s file · materials/members/2018-07-08_mechler_pc-code-image.psd"></a>
- **With the script:** `sort_acorn.py` puts each line on a row that fits its edges, and lines with similar slashes next to each other. This is only a draft: 18 of the 32 lines are at the right place, the others have to be moved by eye.

<p align="center">
<img src="result/2_draft.png" width="320" alt="The draft of the script: the cap and the outline of an acorn can be seen, some rows are wrong">
</p>

Players arranged the strings by hand. On 9 July 2018 **Neuralzen** showed a picture made by alternating the PC strings. The draft script illustrates one possible approach.

### 3. The picture comes out

All on 9 July 2018:

1. **Neuralzen** posted the first picture, still upside down.<br>9 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Neuralzen"></a><br>9 July 2018, Neuralzen · <code>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>codes_<wbr>object.jpg</code> <a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · upside down · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a>
2. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** already had a similar picture and had thought of an acorn, but doubted it.<br>9 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a>
3. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar of LukeFZ">&nbsp;**LukeFZ** changed the order of some lines and read the number 71. Then came the whole picture, the right way up.<br>9 July 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a><br>9 July 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a>
4. <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="Avatar of ftsh">&nbsp;**ftsh** read the number as 41.<br>9 July 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a>
5. <img src="../../media/faces/00f35bad06403746.avif" width="20" height="20" align="absmiddle" alt="Avatar of redclover">&nbsp;**redclover** posted the order as text. Both scripts here read this file.<br>9 July 2018, redclover <a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, redclover"></a>

On 9 July 2018 ftsh reported that just one of about a thousand arrangements gave a complete figure. The picture above shows 103 orange dots on the acorn. On 10 June 2021 **4987372** showed how to read them with the Game of Life.<br>9 July 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a>

### 4. The word is guessed

13 April 2019. The printers of other platforms had given NEW PLANET DISCOVERED and MULTIPLE PROBES DISPATCHED. **thingy** thought that a sign of life belongs between the two. Ten minutes later **MKL** typed LIFEDETECTED on playdead.com, and the site accepted it. How the acorn leads to this word was still unknown.<br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, MKL <a href="https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, MKL"></a>

### 5. The acorn is a pattern in the Game of Life

10 June 2021, **4987372**: Conway's Game of Life has a start pattern called Acorn, and 41 is the number of steps.<br>10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a>

The Game of Life is a grid of cells. In each step a living cell with two or three living neighbours stays alive, and an empty cell with exactly three comes alive. All others are empty after the step.

- **In the browser:** open playgameoflife.com and press NEXT until the counter says 41.<br>playgameoflife.com <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · playgameoflife.com"></a>
- **With the script:** `life_41.py` does the 41 steps. Then 102 cells are alive, in a field of 15 rows and 30 columns.

<p align="center">
<img src="result/4_step_41.png" width="320" alt="Step 41 of the pattern: 102 blue cells in the lower half of the square">
</p>

### 6. The dots say LIFE DETECTED

The same day **4987372** laid step 41 over the acorn. The upper left corner of the pattern comes to row 17, column 2. How this place was found was not described. The script tries all places and takes the one with the most cells on dots: 52. The second best place has 40.<br>10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a>

Under the pattern dots and dashes change places: a dot goes away, and a dash becomes a dot. Slashes stay. On 25 June 2021 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** showed this in pictures. Two hours later 4987372 named the rule: XOR. A place gets a dot if there was a dot or a living cell, but not both.<br>25 June 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, Pitch Bright"></a><br>25 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, 4987372"></a>

- **In GIMP or Photoshop:** lay <code>4_<wbr>step_<wbr>41.png</code> as a layer over <code>3_<wbr>acorn.png</code>, both have the same size. Make it half transparent. Rub out every dot under a blue cell, and paint a dot on every dash under one. Leave all the slashes in place. The 90 dots spell LIFE DETECTED.<br><code>4_<wbr>step_<wbr>41.png</code> <a href="result/4_step_41.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · 4_step_41.png · result/4_step_41.png"></a><br><code>3_<wbr>acorn.png</code> <a href="result/3_acorn.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · 3_acorn.png · result/3_acorn.png"></a>
- **With the script:** `life_41.py` draws both pictures.

<p align="center">
<img src="result/5_both.png" width="320" alt="Step 41 over the acorn: green cells lie on dots, blue cells beside them">
</p>

<p align="center">
<img src="result/6_words.png" width="320" alt="Only the dots that are left: LIFE in the upper line, DETECTED in the lower line">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

- Morse code (TranceFormation, 2017): far too many readings, none with sense<br>28 February 2017, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 28 February 2017, TranceFormation"></a>
- Sorting by alphabet (ftsh, 2018), each time with another sign first: nothing came out<br>8 July 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, ftsh"></a>
- Lines cut out of paper and moved by hand (DAD3ANK, 2018): nothing certain<br>8 July 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, DAD3ANK"></a>
- "acorn" as a code word on the site (DAD3ANK, 2018): not accepted, and neither were acorn41 and similar words (ftsh)<br>11 July 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, DAD3ANK"></a><br>11 July 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, ftsh"></a>
- Reading the 103 dots as Braille, as Morse code or by counting (list by Kil, 2018): no text<br>2 September 2018, Kil 🇵🇸 <a href="https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 September 2018, Kil 🇵🇸"></a>
- The acorn picture itself as the start of the Game of Life (Mykonos, 2020): nothing<br>27 June 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 June 2020, Mykonos"></a>
- Step 41 was proposed by SSSZmeY as early as April 2019. thingy tried it and saw nothing interesting.<br>13 April 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, SSSZmeY"></a><br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a>

More tries are on the map.<br><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=ways&amp;at=acorn-number-41"><img src="../../.github/readme/links/jump-attempts-en.avif" width="449" alt="More attempts"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

- Do the nine short strings from the PC printer contain a message?
- <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="Avatar of ftsh">&nbsp;**ftsh** had a MATLAB script that sorts the lines, but did not post it.<br>9 July 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a>
- Several web pages for mixing or shifting the lines are gone, for example the one by late night wife alert. `move_lines.html` was made in their place.<br>12 July 2018, late night wife alert <a href="https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 12 July 2018, late night wife alert"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 25 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>printer_<wbr>lines.txt</code> <a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/printer_lines.txt"></a><br>All 41 lines of the printer, sorted by alphabet<br>Rebuilt for this map after AsinoEsel and i_hate_drm<br>18 February 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 18 February 2017, AsinoEsel"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-08_<wbr>deleted-account_<wbr>pc_<wbr>long2.xcf</code> <a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a><br>GIMP file: each long line is a layer of its own<br>Original by an unnamed participant<br>8 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, Discord message without a name"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-08_<wbr>mechler_<wbr>pc-code-image.psd</code> <a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-08_mechler_pc-code-image.psd"></a><br>Photoshop file: the 32 rows and the 32 columns as layers<br>Original · 8 July 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, mechler"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>long2_<wbr>interlaced_<wbr>object.xcf</code> <a href="materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"></a><br>GIMP file with the first order that shows an object<br>Original · 9 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Neuralzen"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>LukeFZ_<wbr>acorn_<wbr>pccodes.xcf</code> <a href="materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"></a><br>GIMP file with the acorn, the order at the bottom still in doubt<br>Original · 9 July 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>redclover_<wbr>inside-pc-long-ascii.txt</code> <a href="materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"></a><br>The 32 lines in the order of the acorn, as text<br>Original · 9 July 2018, redclover <a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, redclover"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>mechler_<wbr>pc_<wbr>codes.xlsx</code> <a href="materials/members/2018-07-09_mechler_pc_codes.xlsx"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-09_mechler_pc_codes.xlsx"></a><br>Excel table for rearranging and counting the lines<br>Original · 9 July 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, mechler"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-11_<wbr>LukeFZ_<wbr>acorn.xcf</code> <a href="materials/members/2018-07-11_LukeFZ_acorn.xcf"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-11_LukeFZ_acorn.xcf"></a><br>GIMP file with all long lines in the right order<br>Original · 11 July 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, LukeFZ"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-11_<wbr>deleted-account_<wbr>pc_<wbr>long2_<wbr>interlaced_<wbr>object.xcf</code> <a href="materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"></a><br>GIMP file with the acorn, each line a layer<br>Original by an unnamed participant<br>11 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 11 July 2018, Discord message without a name"></a> |
| <code>scripts/<wbr>sort_<wbr>acorn.py</code> <a href="scripts/sort_acorn.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/sort_acorn.py"></a><br>Sorts the lines and draws the acorn<br>Rebuilt for this map after Neuralzen, Pitch Bright, LukeFZ and redclover<br>9 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a> |
| <code>scripts/<wbr>life_<wbr>41.py</code> <a href="scripts/life_41.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/life_41.py"></a><br>Runs Acorn for 41 steps and lays it over the acorn<br>Rebuilt for this map after 4987372 and Pitch Bright<br>25 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, 4987372"></a> |
| <code>tools/<wbr>move_<wbr>lines.html</code> <a href="tools/move_lines.html"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/move_lines.html"></a><br>Page for moving the lines by hand, opens in any browser<br>Made for this map |
| <code>result/<wbr>1_<wbr>alphabet.png</code> <a href="result/1_alphabet.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_alphabet.png"></a><br>The 32 long lines in alphabetical order<br>Comes out of `scripts/sort_acorn.py` |
| <code>result/<wbr>2_<wbr>draft.png</code> <a href="result/2_draft.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_draft.png"></a><br>Draft of the script, 18 lines at the right place<br>Comes out of `scripts/sort_acorn.py` |
| <code>result/<wbr>3_<wbr>acorn.png</code> <a href="result/3_acorn.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_acorn.png"></a><br>The acorn with the number 41<br>Comes out of `scripts/sort_acorn.py` |
| <code>result/<wbr>4_<wbr>step_<wbr>41.png</code> <a href="result/4_step_41.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_step_41.png"></a><br>Step 41 of Acorn at its place on the field<br>Comes out of `scripts/life_41.py` |
| <code>result/<wbr>5_<wbr>both.png</code> <a href="result/5_both.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/5_both.png"></a><br>Step 41 over the acorn, green where a cell lies on a dot<br>Comes out of `scripts/life_41.py` |
| <code>result/<wbr>6_<wbr>words.png</code> <a href="result/6_words.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/6_words.png"></a><br>The words LIFE DETECTED<br>Comes out of `scripts/life_41.py` |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>codes_<wbr>object.jpg</code> <a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a><br>The first picture, upside down<br>Original · 9 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Neuralzen"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>LukeFZ_<wbr>unknown.png</code> <a href="result/members/2018-07-09_LukeFZ_unknown.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-09_LukeFZ_unknown.png"></a><br>The whole picture, upright<br>Original · 9 July 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, LukeFZ"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>ftsh_<wbr>D4.jpg</code> <a href="result/members/2018-07-09_ftsh_D4.jpg"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-09_ftsh_D4.jpg"></a><br>The picture turned by 90 degrees<br>Original · 9 July 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>ftsh_<wbr>D7.jpg</code> <a href="result/members/2018-07-09_ftsh_D7.jpg"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-09_ftsh_D7.jpg"></a><br>Only the 103 dots<br>Original · 9 July 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, ftsh"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>unknown.png</code> <a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2021-06-10_4987372_unknown.png"></a><br>Step 41 of Acorn<br>Original · 10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>41.png</code> <a href="result/members/2021-06-10_4987372_41.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2021-06-10_4987372_41.png"></a><br>Step 41 over the acorn<br>Original · 10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2021-06-25_<wbr>Pitch-Bright_<wbr>Screen_<wbr>Shot.png</code> <a href="result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"></a><br>The words, put together from two pictures<br>Original · 25 June 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, Pitch Bright"></a> |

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
| **Game of Life in the browser** <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Game of Life in the browser"></a><br>Opens with the pattern Acorn. 4987372 posted this link in 2021 |
| **Acorn in the wiki of the Game of Life** <a href="https://conwaylife.com/wiki/Acorn"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Acorn in the wiki of the Game of Life"></a><br>4987372 linked this pattern. Not tested here (HTTP 403). |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · GIMP"></a><br>Free picture editor, opens the xcf files |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · INSIDE - PRINTER SECRET"></a><br>The shared document of the players with all printer lines |
| **Film with 126 printed lines** 17 February 2017, AsinoEsel <a href="https://www.youtube.com/watch?v=B_u_0o-c3vo"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 17 February 2017, AsinoEsel"></a><br>Recorded in the game in February 2017 |
| **The dots of the acorn as zeros and ones** <a href="https://pastebin.com/DAfU67wV"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · The dots of the acorn as zeros and ones"></a><br>Posted without a name in July 2018. thingy shared the link in the chat in 2019 |
| **inside_arg.ipynb** · shirazkn <a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a><br>Notebook with the lines of the PC and the Xbox as data |
| **Page for shifting the PC lines** · thingy <a href="https://output.jsbin.com/xaweyereqo/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Page for shifting the PC lines"></a><br>A trial from June 2020. Not tested here (HTTP 403). |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
