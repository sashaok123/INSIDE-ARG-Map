<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# How the Xbox printer spelled NEW PLANET DISCOVERED

</div>

In INSIDE on Xbox One, the printer produces lines of dots, dashes and slashes.
The long lines form a circle.
Read the dashes inside it as Braille and you can see why the players questioned one letter.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=circle-xbox-strings"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Two ways to read the circle

</div>

**By hand.** Use squared paper or a spreadsheet with square cells.
You need only the posted lines and the tables below.

**With Python 3 and Pillow.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

Open PowerShell in `09-xbox-circle`.

Run these commands in PowerShell.

    python -m pip install Pillow
    python scripts/sort_circle.py
    python scripts/circle_to_braille.py

Both scripts read `materials` independently.
Compare `out` with the results.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a><br>
The first script checks the circle against a bitmap. The second compares the transcription with a message.
Neither needs the game or a live website.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 25 June 2018 PitchBright reported 36 signs on Xbox, compared with 32 on PC.<br>25 June 2018, PitchBright <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=61#c1727575977538923141"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 25 June 2018, PitchBright"></a><br>
On 26 June <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** shared the list and counted 47 distinct lines.<br>26 June 2018, Pitch Bright · <code>2018-06-26_<wbr>Pitch-Bright_<wbr>Master_<wbr>Morse_<wbr>36.txt</code> <a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the list · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>26 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Pitch Bright"></a><br>26 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461285019919450123"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Pitch Bright"></a><br>
On 27 June Cowrus shared a recording from another Xbox.<br>27 June 2018, Cowrus (Steam + Xbox One) <a href="https://discord.com/channels/460626942190813184/461275582970462209/461361318658834432"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Cowrus (Steam + Xbox One)"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Sort the 35 long lines

On 26 June 2018 a Discord message without a name described matching margins.<br>26 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/461314979010969600"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Discord message without a name"></a><br>
On 27 June <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** showed the sorted lines.<br>27 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a><br>
One line appeared 9 times in 210 trials.<br>27 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461451069336190987"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a><br>
Pitch Bright suggested using it twice and explained the 36 × 36 square on 30 June.<br>27 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461462294753312768"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a><br>30 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/462621326096728064"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Pitch Bright"></a>

1. Set aside the 12 lines shorter than 36 signs.
2. Sort the rest from left to right. At the first difference, put `-` before `.` and `.` before `/`.
3. Number the lines from 101 to 135. Line 101 has 14 dashes, 8 slashes and 14 dashes.

`sort_circle.py` uses blue for a dash, orange for a dot and red for a slash.

<p align="center">
<img src="result/1_sorted.png" width="590" alt="Rows 101 to 135 in sorted order. Red slashes trace a curve along the left edge.">
</p>

### 2. Make two halves

On 1 July 2018 a post showed two halves.<br><code>2018-07-01_<wbr>deleted-account_<wbr>halves.png</code> <a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · two halves · result/members/2018-07-01_deleted-account_halves.png"></a><br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a><br>
The last four rows of the upper half changed from `128 129 131 133` to `129 128 133 131`.<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a><br>
The rule cannot determine the order within margins 3, 2, 1 and 0. Use the order from the revised diagram of 1 July. You can find the line numbers in <code>ties.txt</code>.<br><code>ties.txt</code> <a href="materials/ties.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · ties.txt · materials/ties.txt"></a>

1. Scan each line from both ends at once. Stop at the first pair of slashes equally far from the ends.
2. Count the signs before that pair on one side. Count stray slashes too. They do not form the pair. Line 109 has a margin of 11.
3. Group lines by margin. Use 101 twice. Split each group equally by the total number of slashes.
4. Put the lines with fewer slashes in the upper half and the others in the lower half.
5. In each half use the margins `14 11 9 7 6 5 4 3 3 2 2 1 1 1 0 0 0 0`.

The explanation on 5 July gives the pairs and slash counts.<br>5 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 5 July 2018, Discord message without a name"></a><br>5 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/464296784026664960"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 5 July 2018, Discord message without a name"></a><br>
After the margin, the first half of each line lists the upper diagram and the rest the lower one.
At margin 0, lines 128 and 134 both have nine slashes.

<p align="center">
<img src="result/2_halves.png" width="590" alt="Two groups of 18 rows begin with 101. The lower group contains more red slashes.">
</p>

### 3. Close the circle

On 1 July 2018 <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="Avatar of DAD3ANK">&nbsp;**DAD3ANK** suggested turning one half over.<br>1 July 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975560910635017"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, DAD3ANK"></a><br>
Two minutes later **Sean** posted the first circle.<br>1 July 2018, Sean · <code>2018-07-01_<wbr>Sean_<wbr>circle.png</code> <a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · the first circle · result/members/2018-07-01_Sean_circle.png"></a><br>1 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a>

Keep the lower diagram as the top of the circle.
Append the upper diagram in groups from margin 0 to margin 14.
Keep each group's internal order and read each line from left to right.
The script uses these groups to reproduce Sean's picture.

<p align="center">
<img src="result/3_first.png" width="590" alt="The first circle has 121, 118, 115 and 114 in positions 26 to 29.">
</p>

### 4. Check the gaps

Later on 1 July a post pointed out gaps without blue squares.<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462991098998947850"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a><br>
The revised circle shows two swaps.<br><code>2018-07-01_<wbr>deleted-account_<wbr>gaps.png</code> <a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · revised circle · result/members/2018-07-01_deleted-account_gaps.png"></a><br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a><br>
On 3 July the author still had doubts about those pairs.<br>3 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463515222863511582"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a>

Swap rows 26 and 27, then 28 and 29.
The labels now read `118 121 114 115`.
Compare the row numbers with your work.<br><code>order.txt</code> <a href="result/order.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the row numbers · result/order.txt"></a><br>
The script checks all 1,296 signs against the bitmap from 3 July.<br><code>2018-07-03_<wbr>deleted-account_<wbr>xbox_<wbr>long_<wbr>rearranged.bmp</code> <a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · the bitmap · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>3 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a>

<p align="center">
<img src="result/4_circle.png" width="590" alt="The orange marks point to rows 118, 121, 114 and 115 in the revised circle.">
</p>

### 5. Turn the circle clockwise

On 2 July 2018 one diagram showed the marks on their own and a post counted 88 groups.<br>2 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a><br>2 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463458429898326016"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a><br>
On 7 July **Sean** explained that the orientation mattered.<br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465261156899094528"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br>
On 8 July the summary linked to section 2.3.<br>section 2.3 <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit#heading=h.ud0zjcq2l0hb"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · section 2.3"></a><br>8 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/465318077970513920"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 8 July 2018, Discord message without a name"></a>

Turn the square 90 degrees clockwise without the row labels.
The top row becomes the right column.
`circle_to_braille.py` repeats the turn.

<p align="center">
<img src="result/5_turn.png" width="540" alt="After the turn the red area occupies the lower right part of the circle.">
</p>

### 6. Read the letters

On 7 July 2018 **Sean** posted the cells and pointed to those with a mark in the top row.<br>7 July 2018, Sean · <code>2018-07-07_<wbr>Sean_<wbr>cells.png</code> <a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · the cells · result/members/2018-07-07_Sean_cells.png"></a><br>7 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a><br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262322189991936"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a>

1. Keep the 36 × 36 grid. In each column, find the paired slashes from the top and bottom.
2. Mark only the blue dashes between them. Each of the 235 dashes becomes a raised dot.
3. Count from 1 at the top left. Start each band at the row and column below.
4. Take two columns and three rows per cell. Move three columns right for each new cell.

| Top row · First column · Cells |
| --- · --- · --- |
| 6 · 8 · 8 |
| 9 · 5 · 10 |
| 12 · 3 · 11 |
| 15 · 2 · 11 |
| 18 · 2 · 11 |
| 21 · 3 · 11 |
| 24 · 4 · 10 |
| 27 · 6 · 9 |
| 30 · 9 · 7 |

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
Sean and <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** had already tried `NEWPLANETDISCOVERED` about five hours before Sean described their work.<br>7 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465263744650313749"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a><br>
At first nothing seemed to happen.
Then **thingy** found a new status page and noticed `PLANET`.<br>7 July 2018, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/465249496180326410"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, thingy"></a><br>7 July 2018, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/465249617034870785"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, thingy"></a>

Sean reported a new printout with the iOS code `MULTIPLEPROBESDISPATCHED` and the Xbox code.
The message and summary list them in opposite orders.<br>7 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a><br>7 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a>

### 7. Read all 88 cells

Later on 7 July a post gave the reading `NEWPLANETDI!COVERED` and all nine rows.<br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465281749715255308"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br><code>2018-07-07_<wbr>deleted-account_<wbr>braille.txt</code> <a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · all nine rows · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br>
Braille ASCII assigns a text character to each pattern.
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** confirmed that the players had used a different table.<br>7 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465290802654871553"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a>

Read all 25 patterns with the key.
Keep the letters and the exclamation mark. Compare <code>reading.txt</code> with your rows.<br><code>reading.txt</code> <a href="result/reading.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · reading.txt · result/reading.txt"></a>

<p align="center">
<img src="result/7_reading.png" width="650" alt="Orange letters spell the message across nine rows. A red exclamation mark starts row seven.">
</p>

### 8. Compare the sign with S

The first cell of row seven has dots `2346`.
The letter `S` has `234`.<br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465281848445108235"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br>
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** had seen the printer repeat that line several times.<br>7 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a>

Cover the bottom right dot for comparison.
The script keeps the original sign and shows the accepted answer separately, `NEWPLANETDISCOVERED`.

<p align="center">
<img src="result/8_extra.png" width="500" alt="The exclamation mark on the left has one extra dot at bottom right compared with S on the right.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

- On 2 July 2018 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** could not read a phrase in Braille.<br>2 July 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/463463479697997825"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, TranceFormation"></a>
- On 3 July another attempt failed to reveal words.<br>3 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463773153177501698"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Did the printer show a typo? Unch Punchem asked on 7 July 2018. That day <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** reported seeing the same line several times. The repeats do not tell us whether the extra dot was deliberate.<br>7 July 2018, Unch Punchem <a href="https://discord.com/channels/460626942190813184/461275582970462209/465281917646798858"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Unch Punchem"></a><br>7 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a>

What do the signs between letters mean? A participant asked on 7 July 2018. Pitch Bright suggested filler that day. The discussion also mentions the digits, apostrophe and dash.<br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465288569087590422"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br>7 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289674714513420"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Pitch Bright"></a><br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289896555315210"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a>

Did the corner marks point to Braille? BHKR asked on 17 March 2026. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** suggested decoration that day. The saved discussion confirms neither idea.<br>17 March 2026, BHKR <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483518646247751780"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 17 March 2026, BHKR"></a><br>17 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483522499013640203"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 17 March 2026, DarkMatter"></a>

Did the 12 short lines help? TheMysticalBard asked on 9 July 2018. Pitch Bright answered no that day.<br>9 July 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/465959614832443392"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, TheMysticalBard"></a><br>9 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465959665243783169"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 9 July 2018, Pitch Bright"></a><br>
On 16 March 2026 DarkMatter wondered whether they spell BRAILLEASCII. **BigDusty** noted that the lines would need a different grouping. The posts give no confirmed reading.<br>16 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483213758800068781"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 16 March 2026, DarkMatter"></a><br>16 March 2026, BigDusty <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483237364636848220"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 16 March 2026, BigDusty"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 29 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>members/<wbr>2018-06-26_<wbr>Pitch-Bright_<wbr>Master_<wbr>Morse_<wbr>36.txt</code> <a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>The 47 distinct lines in the posted order<br>Original · 26 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 June 2018, Pitch Bright"></a> |
| <code>materials/<wbr>ties.txt</code> <a href="materials/ties.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/ties.txt"></a><br>Row numbers for the four tied widths<br>Rebuilt for this map after an unnamed participant<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-03_<wbr>deleted-account_<wbr>xbox_<wbr>long_<wbr>rearranged.bmp</code> <a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>The 36 × 36 bitmap used for comparison<br>Original by an unnamed participant<br>3 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 3 July 2018, Discord message without a name"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-07_<wbr>deleted-account_<wbr>braille.txt</code> <a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>All 88 signs in Braille ASCII<br>Original by an unnamed participant<br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a> |
| <code>scripts/<wbr>sort_<wbr>circle.py</code> <a href="scripts/sort_circle.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/sort_circle.py"></a><br>Sort by paired slashes and compare the circle<br>Rebuilt for this map after Pitch Bright, DAD3ANK, Sean and an unnamed participant<br>5 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 5 July 2018, Discord message without a name"></a> |
| <code>scripts/<wbr>circle_<wbr>to_<wbr>braille.py</code> <a href="scripts/circle_to_braille.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/circle_to_braille.py"></a><br>Read the dashes and compare both readings<br>Rebuilt for this map after Sean, Pitch Bright and an unnamed participant<br>7 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a> |
| <code>result/<wbr>1_<wbr>sorted.png</code> <a href="result/1_sorted.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_sorted.png"></a><br>Long lines numbered 101 to 135<br>Comes out of `scripts/sort_circle.py` |
| <code>result/<wbr>2_<wbr>halves.png</code> <a href="result/2_halves.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_halves.png"></a><br>The two halves before joining<br>Comes out of `scripts/sort_circle.py` |
| <code>result/<wbr>3_<wbr>first.png</code> <a href="result/3_first.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_first.png"></a><br>The first circle with rows 26 to 29 marked<br>Comes out of `scripts/sort_circle.py` |
| <code>result/<wbr>4_<wbr>circle.png</code> <a href="result/4_circle.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_circle.png"></a><br>The circle after two swaps<br>Comes out of `scripts/sort_circle.py` |
| <code>result/<wbr>order.txt</code> <a href="result/order.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/order.txt"></a><br>Row order before and after the swaps<br>Comes out of `scripts/sort_circle.py` |
| <code>result/<wbr>5_<wbr>turn.png</code> <a href="result/5_turn.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/5_turn.png"></a><br>A quarter turn clockwise<br>Comes out of `scripts/circle_to_braille.py` |
| <code>result/<wbr>6_<wbr>cells.png</code> <a href="result/6_cells.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/6_cells.png"></a><br>The 235 dashes as dots in 88 cells<br>Comes out of `scripts/circle_to_braille.py` |
| <code>result/<wbr>7_<wbr>reading.png</code> <a href="result/7_reading.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/7_reading.png"></a><br>All signs with the letters in orange<br>Comes out of `scripts/circle_to_braille.py` |
| <code>result/<wbr>8_<wbr>extra.png</code> <a href="result/8_extra.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/8_extra.png"></a><br>The extra dot in the exclamation mark<br>Comes out of `scripts/circle_to_braille.py` |
| <code>result/<wbr>reading.txt</code> <a href="result/reading.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/reading.txt"></a><br>The nine rows and the three readings<br>Comes out of `scripts/circle_to_braille.py` |
| <code>result/<wbr>members/<wbr>2018-06-27_<wbr>Pitch-Bright_<wbr>sorted.png</code> <a href="result/members/2018-06-27_Pitch-Bright_sorted.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-06-27_Pitch-Bright_sorted.png"></a><br>The sorted printout<br>Original · 27 June 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 June 2018, Pitch Bright"></a> |
| <code>result/<wbr>members/<wbr>2018-06-30_<wbr>deleted-account_<wbr>shape.png</code> <a href="result/members/2018-06-30_deleted-account_shape.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-06-30_deleted-account_shape.png"></a><br>The curve in plain text<br>Original by an unnamed participant<br>30 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462692177445781565"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-06-30_<wbr>deleted-account_<wbr>shape2.png</code> <a href="result/members/2018-06-30_deleted-account_shape2.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-06-30_deleted-account_shape2.png"></a><br>The highlighted slashes<br>Original by an unnamed participant<br>30 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462693083792932876"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-06-30_<wbr>deleted-account_<wbr>shape3.png</code> <a href="result/members/2018-06-30_deleted-account_shape3.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-06-30_deleted-account_shape3.png"></a><br>Three colours before assembly<br>Original by an unnamed participant<br>30 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462694272777453569"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>halves.png</code> <a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-01_deleted-account_halves.png"></a><br>First two halves<br>Original by an unnamed participant<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>revised.png</code> <a href="result/members/2018-07-01_deleted-account_revised.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-01_deleted-account_revised.png"></a><br>The revised halves<br>Original by an unnamed participant<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>Sean_<wbr>circle.png</code> <a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-01_Sean_circle.png"></a><br>The first closed circle<br>Original · 1 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>gaps.png</code> <a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-01_deleted-account_gaps.png"></a><br>The spacing after two swaps<br>Original by an unnamed participant<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-07-02_<wbr>deleted-account_<wbr>xboxstrings1.png</code> <a href="result/members/2018-07-02_deleted-account_xboxstrings1.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-02_deleted-account_xboxstrings1.png"></a><br>The circle on 2 July<br>Original by an unnamed participant<br>2 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463455654338625558"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-07-02_<wbr>deleted-account_<wbr>blocks.png</code> <a href="result/members/2018-07-02_deleted-account_blocks.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-02_deleted-account_blocks.png"></a><br>Groups before rotation<br>Original by an unnamed participant<br>2 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2018-07-07_<wbr>Sean_<wbr>cells.png</code> <a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-07_Sean_cells.png"></a><br>The grid used to place the cells<br>Original · 7 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a> |
| <code>result/<wbr>members/<wbr>2018-07-07_<wbr>Sean_<wbr>summary.png</code> <a href="result/members/2018-07-07_Sean_summary.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-07_Sean_summary.png"></a><br>The cells in the summary<br>Original · 7 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Sean"></a> |
| <code>result/<wbr>members/<wbr>2018-07-07_<wbr>deleted-account_<wbr>braille2.png</code> <a href="result/members/2018-07-07_deleted-account_braille2.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-07_deleted-account_braille2.png"></a><br>The reading over the dots<br>Original by an unnamed participant<br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/465295632140337152"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a> |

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
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · INSIDE - PRINTER SECRET"></a><br>The group describes the clockwise turn in section 2.3 |
| **Braille alphabet** · PharmaBraille <a href="https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Braille alphabet"></a><br>gareB3AR shared this alphabet for checking the letters |
| **Xbox One lines** · gamesbyian <a href="https://github.com/gamesbyian/GRA-EDISNI/blob/main/data/printer-reference/xbox-one-raw.txt"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Xbox One lines"></a><br>Compare the printer lines with this list |
| **inside_arg.ipynb** · shirazkn <a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a><br>The notebook contains Xbox and PC data |
| **94rsTwt8** <a href="https://pastebin.com/94rsTwt8"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · 94rsTwt8"></a><br>Compare the rows before assembly |
| **8GVvYbpT** <a href="https://pastebin.com/8GVvYbpT"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · 8GVvYbpT"></a><br>Compare the order in the finished circle |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
