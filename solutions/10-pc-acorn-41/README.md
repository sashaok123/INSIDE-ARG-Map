<div align="center">

# The acorn from the PC printer

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

In INSIDE on PC and PlayStation 4 an old printer near the end of the game prints lines of dots, dashes and slashes. In the right order 32 of these lines draw an acorn with the number 41. Together with the Game of Life the acorn gives two words, LIFE DETECTED. With the files here you can do every step yourself.

<p align="center">
<img src="result/3_acorn.png" width="380" alt="A square of 32 by 32 cells. Light cells draw an acorn and the number 41, orange cells lie across its lower part.">
</p>

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=acorn-number-41)
- [All solved puzzles that you can repeat](../README.md)

<div align="center">

## Two ways to do it

</div>

**By hand.** Open [the page for moving the lines](https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html) in a browser, or work with the GIMP and Photoshop files of the players. They lie in `materials/members`.

**With scripts.** You need Python 3 with numpy and Pillow. [How to download one folder](../README.md#one-folder)

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

The scripts write their pictures into the folder `out`. At the end each one says whether the result is right. The right pictures are in `result`.

<div align="center">

## What is given

</div>

[printer_lines.txt](materials/printer_lines.txt) has all 41 lines that the printer prints. 32 of them have 32 signs, nine are shorter.

Talhante copied the first lines ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727)) from a video on 27 July 2016. On 18 February 2017 the list was complete ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656)): **AsinoEsel** had recorded the printer for six hours, and **i_hate_drm** compared the lists. In June 2018 **thingy** found the same 41 lines ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608)) in the code of the game.

<div align="center">

## Step by step

</div>

### 1. The lines make a square

26 February 2017, **Sean** and **AsinoEsel**: 32 lines with 32 signs each ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673)) make a square. So the lines may be the rows of a picture. Here they are in alphabetical order. A slash is light, a dot is orange, a dash is dark. Parts of a figure can already be seen, but in pieces.

<p align="center">
<img src="result/1_alphabet.png" width="320" alt="The 32 lines in alphabetical order: two broken halves of a figure, one above the other">
</p>

### 2. The slashes at the edges give the order

27 February 2017, <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation**: the lines could be sorted by hand ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852)), by where the slashes stand closest.

8 July 2018, a member whose account is deleted: exactly half of the lines end with a slash ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928)).

9 July 2018, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**: the slashes at the edges are spread 1:3 and 1:2 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961)). In the finished picture every third line begins with a slash (rows 1, 4, 7 and so on), and every second line ends with one (rows 2, 4, 6 and so on).

- **In the browser:** press "Sort by the edges" on the page. After that a row only changes places with rows that have the same edges. Drag the rows until the outline of the figure runs on from row to row. The text below the picture counts the rows that are right.
- **In GIMP:** open [the file of 8 July](materials/members/2018-07-08_deleted-account_pc_long2.xcf). Each line is a layer that is one pixel high. Zoom in to 800 %, choose a layer and move it with the Move tool and the arrow keys. At the bottom 8 rows are free, where you can put lines aside.
- **In Photoshop:** [mechler's file](materials/members/2018-07-08_mechler_pc-code-image.psd) has the 32 rows as layers in the group Rows, each 13 pixels high. The columns are in the hidden group Columns.
- **With the script:** `sort_acorn.py` puts each line on a row that fits its edges, and lines with similar slashes next to each other. This is only a draft: 18 of the 32 lines are at the right place, the others have to be moved by eye.

<p align="center">
<img src="result/2_draft.png" width="320" alt="The draft of the script: the cap and the outline of an acorn can be seen, some rows are wrong">
</p>

Players arranged the strings by hand. On 9 July 2018 Neuralzen showed a picture made by alternating the PC strings. The draft script illustrates one possible approach.

### 3. The picture comes out

All on 9 July 2018:

1. **Neuralzen** posted the first picture ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297)), still [upside down](result/members/2018-07-09_Neuralzen_pc_codes_object.jpg).
2. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** already had a similar picture and had thought of an acorn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560)), but doubted it.
3. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** changed the order of some lines and read the number 71 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970)). Then came the whole picture ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076)), the right way up.
4. <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ftsh** read the number as 41 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824)).
5. <img src="../../media/faces/00f35bad06403746.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**redclover** posted the order as text ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532)). Both scripts here read this file.

On 9 July 2018 ftsh reported that just one of about a thousand arrangements gave a complete figure ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520)). The picture above shows 103 orange dots on the acorn. On 10 June 2021 4987372 showed how to read them with the Game of Life.

### 4. The word is guessed

13 April 2019. The printers of other platforms had given NEW PLANET DISCOVERED and MULTIPLE PROBES DISPATCHED. **thingy** thought that a sign of life ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616)) belongs between the two. Ten minutes later **MKL** typed LIFEDETECTED on playdead.com, and the site accepted it ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556)). How the acorn leads to this word was still unknown.

### 5. The acorn is a pattern in the Game of Life

10 June 2021, **4987372**: Conway's Game of Life has a start pattern called Acorn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892)), and 41 is the number of steps.

The Game of Life is a grid of cells. In each step a living cell with two or three living neighbours stays alive, and an empty cell with exactly three comes alive. All others are empty after the step.

- **In the browser:** open [playgameoflife.com](https://playgameoflife.com/lexicon/acorn) and press NEXT until the counter says 41.
- **With the script:** `life_41.py` does the 41 steps. Then 102 cells are alive, in a field of 15 rows and 30 columns.

<p align="center">
<img src="result/4_step_41.png" width="320" alt="Step 41 of the pattern: 102 blue cells in the lower half of the square">
</p>

### 6. The dots say LIFE DETECTED

The same day **4987372** laid step 41 over the acorn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384)). The upper left corner of the pattern comes to row 17, column 2. How this place was found was not described. The script tries all places and takes the one with the most cells on dots: 52. The second best place has 40.

Under the pattern dots and dashes change places: a dot goes away, and a dash becomes a dot. Slashes stay. On 25 June 2021 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** showed this in pictures ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277)). Two hours later 4987372 named the rule ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652)): XOR. A place gets a dot if there was a dot or a living cell, but not both.

- **In GIMP or Photoshop:** lay [4_step_41.png](result/4_step_41.png) as a layer over [3_acorn.png](result/3_acorn.png), both have the same size. Make it half transparent. Rub out every dot under a blue cell, and paint a dot on every dash under one. Leave all the slashes in place. The 90 dots spell LIFE DETECTED.
- **With the script:** `life_41.py` draws both pictures.

<p align="center">
<img src="result/5_both.png" width="320" alt="Step 41 over the acorn: green cells lie on dots, blue cells beside them">
</p>

<p align="center">
<img src="result/6_words.png" width="320" alt="Only the dots that are left: LIFE in the upper line, DETECTED in the lower line">
</p>

<div align="center">

## What did not work

</div>

- [Morse code](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530) (TranceFormation, 2017): far too many readings, none with sense
- [Sorting by alphabet](https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864) (ftsh, 2018), each time with another sign first: nothing came out
- [Lines cut out of paper](https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740) and moved by hand (DAD3ANK, 2018): nothing certain
- ["acorn" as a code word](https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888) on the site (DAD3ANK, 2018): not accepted, and neither were [acorn41](https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136) and similar words (ftsh)
- [Reading the 103 dots](https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320) as Braille, as Morse code or by counting (list by Kil, 2018): no text
- [The acorn picture itself](https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843) as the start of the Game of Life (Mykonos, 2020): nothing
- [Step 41](https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302) was proposed by SSSZmeY as early as April 2019. thingy tried it and [saw nothing interesting](https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626).

[More tries](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=ways&at=acorn-number-41) are on the map.

<div align="center">

## What is still unknown

</div>

- Do the nine short strings from the PC printer contain a message?
- <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ftsh** had a MATLAB script ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097)) that sorts the lines, but did not post it.
- Several web pages for mixing or shifting the lines are gone, for example the one by late night wife alert ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350)). `move_lines.html` was made in their place.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 25 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/printer_lines.txt](materials/printer_lines.txt) | All 41 lines of the printer, sorted by alphabet | Rebuilt for this map after AsinoEsel and i_hate_drm, [18 February 2017](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656) |
| [materials/members/2018-07-08_deleted-account_pc_long2.xcf](materials/members/2018-07-08_deleted-account_pc_long2.xcf) | GIMP file: each long line is a layer of its own | Original by a member whose account is deleted, [8 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417) |
| [materials/members/2018-07-08_mechler_pc-code-image.psd](materials/members/2018-07-08_mechler_pc-code-image.psd) | Photoshop file: the 32 rows and the 32 columns as layers | Original by mechler, [8 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523) |
| [materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf](materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf) | GIMP file with the first order that shows an object | Original by Neuralzen, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144) |
| [materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf](materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf) | GIMP file with the acorn, the order at the bottom still in doubt | Original by LukeFZ, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721) |
| [materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt](materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt) | The 32 lines in the order of the acorn, as text | Original by redclover, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532) |
| [materials/members/2018-07-09_mechler_pc_codes.xlsx](materials/members/2018-07-09_mechler_pc_codes.xlsx) | Excel table for rearranging and counting the lines | Original by mechler, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553) |
| [materials/members/2018-07-11_LukeFZ_acorn.xcf](materials/members/2018-07-11_LukeFZ_acorn.xcf) | GIMP file with all long lines in the right order | Original by LukeFZ, [11 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955) |
| [materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf](materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf) | GIMP file with the acorn, each line a layer | Original by a member whose account is deleted, [11 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003) |
| [scripts/sort_acorn.py](scripts/sort_acorn.py) | Sorts the lines and draws the acorn | Rebuilt for this map after Neuralzen, Pitch Bright, LukeFZ and redclover, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961) |
| [scripts/life_41.py](scripts/life_41.py) | Runs Acorn for 41 steps and lays it over the acorn | Rebuilt for this map after 4987372 and Pitch Bright, [25 June 2021](https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652) |
| [tools/move_lines.html](tools/move_lines.html) | Page for moving the lines by hand, opens in any browser | Made for this map |
| [result/1_alphabet.png](result/1_alphabet.png) | The 32 long lines in alphabetical order | Comes out of `scripts/sort_acorn.py` |
| [result/2_draft.png](result/2_draft.png) | Draft of the script, 18 lines at the right place | Comes out of `scripts/sort_acorn.py` |
| [result/3_acorn.png](result/3_acorn.png) | The acorn with the number 41 | Comes out of `scripts/sort_acorn.py` |
| [result/4_step_41.png](result/4_step_41.png) | Step 41 of Acorn at its place on the field | Comes out of `scripts/life_41.py` |
| [result/5_both.png](result/5_both.png) | Step 41 over the acorn, green where a cell lies on a dot | Comes out of `scripts/life_41.py` |
| [result/6_words.png](result/6_words.png) | The words LIFE DETECTED | Comes out of `scripts/life_41.py` |
| [result/members/2018-07-09_Neuralzen_pc_codes_object.jpg](result/members/2018-07-09_Neuralzen_pc_codes_object.jpg) | The first picture, upside down | Original by Neuralzen, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297) |
| [result/members/2018-07-09_LukeFZ_unknown.png](result/members/2018-07-09_LukeFZ_unknown.png) | The whole picture, upright | Original by LukeFZ, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076) |
| [result/members/2018-07-09_ftsh_D4.jpg](result/members/2018-07-09_ftsh_D4.jpg) | The picture turned by 90 degrees | Original by ftsh, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657) |
| [result/members/2018-07-09_ftsh_D7.jpg](result/members/2018-07-09_ftsh_D7.jpg) | Only the 103 dots | Original by ftsh, [9 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142) |
| [result/members/2021-06-10_4987372_unknown.png](result/members/2021-06-10_4987372_unknown.png) | Step 41 of Acorn | Original by 4987372, [10 June 2021](https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284) |
| [result/members/2021-06-10_4987372_41.png](result/members/2021-06-10_4987372_41.png) | Step 41 over the acorn | Original by 4987372, [10 June 2021](https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384) |
| [result/members/2021-06-25_Pitch-Bright_Screen_Shot.png](result/members/2021-06-25_Pitch-Bright_Screen_Shot.png) | The words, put together from two pictures | Original by Pitch Bright, [25 June 2021](https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150) |

</div>

</details>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [Game of Life in the browser](https://playgameoflife.com/lexicon/acorn) |  | Opens with the pattern Acorn. 4987372 posted this link in 2021 |
| [Acorn in the wiki of the Game of Life](https://conwaylife.com/wiki/Acorn) |  | Page about the pattern, linked by 4987372. The page checks the browser first |
| [GIMP](https://www.gimp.org/) |  | Free picture editor, opens the xcf files |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | The shared document of the players with all printer lines |
| [Film with 126 printed lines](https://www.youtube.com/watch?v=B_u_0o-c3vo) | AsinoEsel | Recorded in the game in February 2017 |
| [The dots of the acorn as zeros and ones](https://pastebin.com/DAfU67wV) |  | Posted without a name in July 2018. thingy shared the link in the chat in 2019 |
| [inside_arg.ipynb](https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb) | shirazkn | Notebook with the lines of the PC and the Xbox as data |
| [Page for shifting the PC lines](https://output.jsbin.com/xaweyereqo/) | thingy | A try from June 2020 that did not lead further. The site checks the browser first, so it was not tested here |

</div>

<!-- /links -->
