<div align="center">

# How the Xbox printer spelled NEW PLANET DISCOVERED

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

In INSIDE on Xbox One, the printer produces lines of dots, dashes and slashes.
The long lines form a circle.
Read the dashes inside it as Braille and you can see why the players questioned one letter.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=circle-xbox-strings)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to read the circle

</div>

**By hand.** Use squared paper or a spreadsheet with square cells.
You need only the posted lines and the tables below.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `09-xbox-circle`.

Run these commands in PowerShell.

    python -m pip install Pillow
    python scripts/sort_circle.py
    python scripts/circle_to_braille.py

Both scripts read `materials` independently.
Compare `out` with [the results](result).
The first script checks the circle against a bitmap. The second compares the transcription with a message.
Neither needs the game or a live website.

<div align="center">

## What is given

</div>

On 25 June 2018 PitchBright reported 36 signs on Xbox, compared with 32 on PC ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=61#c1727575977538923141)).
On 26 June <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** shared [the list](materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257)) and counted 47 distinct lines ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461285019919450123)).
On 27 June Cowrus shared a recording from another Xbox ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461361318658834432)).

<div align="center">

## Step by step

</div>

### 1. Sort the 35 long lines

On 26 June 2018 a Discord message without a name described matching margins ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461314979010969600)).
On 27 June <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** showed the sorted lines ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777)).
One line appeared 9 times in 210 trials ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461451069336190987)).
Pitch Bright suggested using it twice ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461462294753312768)) and explained the 36 × 36 square on 30 June ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462621326096728064)).

1. Set aside the 12 lines shorter than 36 signs.
2. Sort the rest from left to right. At the first difference, put `-` before `.` and `.` before `/`.
3. Number the lines from 101 to 135. Line 101 has 14 dashes, 8 slashes and 14 dashes.

`sort_circle.py` uses blue for a dash, orange for a dot and red for a slash.

<p align="center">
<img src="result/1_sorted.png" width="590" alt="Rows 101 to 135 in sorted order. Red slashes trace a curve along the left edge.">
</p>

### 2. Make two halves

On 1 July 2018 a post showed [two halves](result/members/2018-07-01_deleted-account_halves.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443)).
The last four rows of the upper half changed from `128 129 131 133` to `129 128 133 131` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483)).
The rule cannot determine the order within margins 3, 2, 1 and 0. Use the order from the revised diagram of 1 July. You can find the line numbers in [ties.txt](materials/ties.txt).

1. Scan each line from both ends at once. Stop at the first pair of slashes equally far from the ends.
2. Count the signs before that pair on one side. Count stray slashes too. They do not form the pair. Line 109 has a margin of 11.
3. Group lines by margin. Use 101 twice. Split each group equally by the total number of slashes.
4. Put the lines with fewer slashes in the upper half and the others in the lower half.
5. In each half use the margins `14 11 9 7 6 5 4 3 3 2 2 1 1 1 0 0 0 0`.

The explanation on 5 July gives the pairs ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825)) and slash counts ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464296784026664960)).
After the margin, the first half of each line lists the upper diagram and the rest the lower one.
At margin 0, lines 128 and 134 both have nine slashes.

<p align="center">
<img src="result/2_halves.png" width="590" alt="Two groups of 18 rows begin with 101. The lower group contains more red slashes.">
</p>

### 3. Close the circle

On 1 July 2018 <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DAD3ANK** suggested turning one half over ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462975560910635017)).
Two minutes later **Sean** posted [the first circle](result/members/2018-07-01_Sean_circle.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000)).

Keep the lower diagram as the top of the circle.
Append the upper diagram in groups from margin 0 to margin 14.
Keep each group's internal order and read each line from left to right.
The script uses these groups to reproduce Sean's picture.

<p align="center">
<img src="result/3_first.png" width="590" alt="The first circle has 121, 118, 115 and 114 in positions 26 to 29.">
</p>

### 4. Check the gaps

Later on 1 July a post pointed out gaps without blue squares ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462991098998947850)).
The [revised circle](result/members/2018-07-01_deleted-account_gaps.png) shows two swaps ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938)).
On 3 July the author still had doubts about those pairs ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463515222863511582)).

Swap rows 26 and 27, then 28 and 29.
The labels now read `118 121 114 115`.
Compare [the row numbers](result/order.txt) with your work.
The script checks all 1,296 signs against [the bitmap](materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp) from 3 July ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145)).

<p align="center">
<img src="result/4_circle.png" width="590" alt="The orange marks point to rows 118, 121, 114 and 115 in the revised circle.">
</p>

### 5. Turn the circle clockwise

On 2 July 2018 one diagram showed the marks on their own ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790)) and a post counted 88 groups ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463458429898326016)).
On 7 July **Sean** explained that the orientation mattered ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465261156899094528)).
On 8 July the summary linked to [section 2.3](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit#heading=h.ud0zjcq2l0hb) ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465318077970513920)).

Turn the square 90 degrees clockwise without the row labels.
The top row becomes the right column.
`circle_to_braille.py` repeats the turn.

<p align="center">
<img src="result/5_turn.png" width="540" alt="After the turn the red area occupies the lower right part of the circle.">
</p>

### 6. Read the letters

On 7 July 2018 **Sean** posted [the cells](result/members/2018-07-07_Sean_cells.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738)) and pointed to those with a mark in the top row ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262322189991936)).

1. Keep the 36 × 36 grid. In each column, find the paired slashes from the top and bottom.
2. Mark only the blue dashes between them. Each of the 235 dashes becomes a raised dot.
3. Count from 1 at the top left. Start each band at the row and column below.
4. Take two columns and three rows per cell. Move three columns right for each new cell.

| Top row | First column | Cells |
| --- | --- | --- |
| 6 | 8 | 8 |
| 9 | 5 | 10 |
| 12 | 3 | 11 |
| 15 | 2 | 11 |
| 18 | 2 | 11 |
| 21 | 3 | 11 |
| 24 | 4 | 10 |
| 27 | 6 | 9 |
| 30 | 9 | 7 |

The script uses the positions from Sean's diagram.
The messages do not explain how the players chose every starting column.

<p align="center">
<img src="result/6_cells.png" width="650" alt="The 235 large dots form 88 six-position cells in nine rows. Small dots show empty positions.">
</p>

Number the left column from top to bottom `1 2 3` and the right one `4 5 6`.
In the second cell, dots `1345` give `N`.
Use the letters in this key first. The other signs belong to the later Braille ASCII reading.

<pre>
A=1     C=14    D=145   E=15
I=24    L=123   N=1345  O=135
P=1234  R=1235  S=234   T=2345
V=1236  W=2456  !=2346  '=3
0=356   1=2     2=23    3=25
4=256   6=235   7=2356  8=236
9=35    -=36
</pre>

Reading only letters gives `NEWPLANETDICOVERED`.
Sean and <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** had already tried `NEWPLANETDISCOVERED` about five hours before Sean described their work ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263744650313749)).
At first nothing seemed to happen.
Then **thingy** found a new status page ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465249496180326410)) and noticed `PLANET` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465249617034870785)).

Sean reported a new printout with the iOS code `MULTIPLEPROBESDISPATCHED` and the Xbox code.
The message ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614)) and summary ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108)) list them in opposite orders.

### 7. Read all 88 cells

Later on 7 July a post gave the reading `NEWPLANETDI!COVERED` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281749715255308)) and [all nine rows](materials/members/2018-07-07_deleted-account_braille.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224)).
Braille ASCII assigns a text character to each pattern.
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** confirmed that the players had used a different table ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465290802654871553)).

Read all 25 patterns with the key.
Keep the letters and the exclamation mark. Compare [reading.txt](result/reading.txt) with your rows.

<p align="center">
<img src="result/7_reading.png" width="650" alt="Orange letters spell the message across nine rows. A red exclamation mark starts row seven.">
</p>

### 8. Compare the sign with S

The first cell of row seven has dots `2346`.
The letter `S` has `234` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281848445108235)).
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** had seen the printer repeat that line several times ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586)).

Cover the bottom right dot for comparison.
The script keeps the original sign and shows the accepted answer separately, `NEWPLANETDISCOVERED`.

<p align="center">
<img src="result/8_extra.png" width="500" alt="The exclamation mark on the left has one extra dot at bottom right compared with S on the right.">
</p>

<div align="center">

## What did not work

</div>

- On 2 July 2018 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** could not read a phrase in Braille ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463463479697997825)).
- On 3 July another attempt failed to reveal words ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463773153177501698)).

<div align="center">

## Open questions

</div>

Did the printer show a typo? Unch Punchem asked on 7 July 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281917646798858)). That day <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** reported seeing the same line several times ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586)). The repeats do not tell us whether the extra dot was deliberate.

What do the signs between letters mean? A participant asked on 7 July 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465288569087590422)). Pitch Bright suggested filler that day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289674714513420)). The discussion also mentions the digits, apostrophe and dash ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289896555315210)).

Did the corner marks point to Braille? BHKR asked on 17 March 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483518646247751780)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** suggested decoration that day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483522499013640203)). The saved discussion confirms neither idea.

Did the 12 short lines help? TheMysticalBard asked on 9 July 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465959614832443392)). Pitch Bright answered no that day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465959665243783169)).
On 16 March 2026 DarkMatter wondered whether they spell BRAILLEASCII ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483213758800068781)). **BigDusty** noted that the lines would need a different grouping ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483237364636848220)). The posts give no confirmed reading.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 29 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt](materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt) | The 47 distinct lines in the posted order | Original by Pitch Bright, [26 June 2018](https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257) |
| [materials/ties.txt](materials/ties.txt) | Row numbers for the four tied widths | Rebuilt for this map after an unnamed participant, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483) |
| [materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp](materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp) | The 36 × 36 bitmap used for comparison | Original by an unnamed participant, [3 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145) |
| [materials/members/2018-07-07_deleted-account_braille.txt](materials/members/2018-07-07_deleted-account_braille.txt) | All 88 signs in Braille ASCII | Original by an unnamed participant, [7 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224) |
| [scripts/sort_circle.py](scripts/sort_circle.py) | Sort by paired slashes and compare the circle | Rebuilt for this map after Pitch Bright, DAD3ANK, Sean and an unnamed participant, [5 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825) |
| [scripts/circle_to_braille.py](scripts/circle_to_braille.py) | Read the dashes and compare both readings | Rebuilt for this map after Sean, Pitch Bright and an unnamed participant, [7 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738) |
| [result/1_sorted.png](result/1_sorted.png) | Long lines numbered 101 to 135 | Comes out of `scripts/sort_circle.py` |
| [result/2_halves.png](result/2_halves.png) | The two halves before joining | Comes out of `scripts/sort_circle.py` |
| [result/3_first.png](result/3_first.png) | The first circle with rows 26 to 29 marked | Comes out of `scripts/sort_circle.py` |
| [result/4_circle.png](result/4_circle.png) | The circle after two swaps | Comes out of `scripts/sort_circle.py` |
| [result/order.txt](result/order.txt) | Row order before and after the swaps | Comes out of `scripts/sort_circle.py` |
| [result/5_turn.png](result/5_turn.png) | A quarter turn clockwise | Comes out of `scripts/circle_to_braille.py` |
| [result/6_cells.png](result/6_cells.png) | The 235 dashes as dots in 88 cells | Comes out of `scripts/circle_to_braille.py` |
| [result/7_reading.png](result/7_reading.png) | All signs with the letters in orange | Comes out of `scripts/circle_to_braille.py` |
| [result/8_extra.png](result/8_extra.png) | The extra dot in the exclamation mark | Comes out of `scripts/circle_to_braille.py` |
| [result/reading.txt](result/reading.txt) | The nine rows and the three readings | Comes out of `scripts/circle_to_braille.py` |
| [result/members/2018-06-27_Pitch-Bright_sorted.png](result/members/2018-06-27_Pitch-Bright_sorted.png) | The sorted printout | Original by Pitch Bright, [27 June 2018](https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777) |
| [result/members/2018-06-30_deleted-account_shape.png](result/members/2018-06-30_deleted-account_shape.png) | The curve in plain text | Original by an unnamed participant, [30 June 2018](https://discord.com/channels/460626942190813184/461275582970462209/462692177445781565) |
| [result/members/2018-06-30_deleted-account_shape2.png](result/members/2018-06-30_deleted-account_shape2.png) | The highlighted slashes | Original by an unnamed participant, [30 June 2018](https://discord.com/channels/460626942190813184/461275582970462209/462693083792932876) |
| [result/members/2018-06-30_deleted-account_shape3.png](result/members/2018-06-30_deleted-account_shape3.png) | Three colours before assembly | Original by an unnamed participant, [30 June 2018](https://discord.com/channels/460626942190813184/461275582970462209/462694272777453569) |
| [result/members/2018-07-01_deleted-account_halves.png](result/members/2018-07-01_deleted-account_halves.png) | First two halves | Original by an unnamed participant, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443) |
| [result/members/2018-07-01_deleted-account_revised.png](result/members/2018-07-01_deleted-account_revised.png) | The revised halves | Original by an unnamed participant, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483) |
| [result/members/2018-07-01_Sean_circle.png](result/members/2018-07-01_Sean_circle.png) | The first closed circle | Original by Sean, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000) |
| [result/members/2018-07-01_deleted-account_gaps.png](result/members/2018-07-01_deleted-account_gaps.png) | The spacing after two swaps | Original by an unnamed participant, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938) |
| [result/members/2018-07-02_deleted-account_xboxstrings1.png](result/members/2018-07-02_deleted-account_xboxstrings1.png) | The circle on 2 July | Original by an unnamed participant, [2 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463455654338625558) |
| [result/members/2018-07-02_deleted-account_blocks.png](result/members/2018-07-02_deleted-account_blocks.png) | Groups before rotation | Original by an unnamed participant, [2 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790) |
| [result/members/2018-07-07_Sean_cells.png](result/members/2018-07-07_Sean_cells.png) | The grid used to place the cells | Original by Sean, [7 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738) |
| [result/members/2018-07-07_Sean_summary.png](result/members/2018-07-07_Sean_summary.png) | The cells in the summary | Original by Sean, [7 July 2018](https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108) |
| [result/members/2018-07-07_deleted-account_braille2.png](result/members/2018-07-07_deleted-account_braille2.png) | The reading over the dots | Original by an unnamed participant, [7 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465295632140337152) |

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
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | The group describes the clockwise turn in section 2.3 |
| [Braille alphabet](https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/) | PharmaBraille | gareB3AR shared this alphabet for checking the letters |
| [Xbox One lines](https://github.com/gamesbyian/GRA-EDISNI/blob/main/data/printer-reference/xbox-one-raw.txt) | gamesbyian | Compare the printer lines with this list |
| [inside_arg.ipynb](https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb) | shirazkn | The notebook contains Xbox and PC data |
| [94rsTwt8](https://pastebin.com/94rsTwt8) |  | Compare the rows before assembly |
| [8GVvYbpT](https://pastebin.com/8GVvYbpT) |  | Compare the order in the finished circle |

</div>

<!-- /links -->
