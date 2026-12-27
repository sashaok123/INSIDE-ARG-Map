<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The Switch printer and the six Joy-Con colours

</div>

In INSIDE on Nintendo Switch the printer gives a message in Morse code. The next message depends on the controllers.
Read the saved sheets and see how the printer showed the players which controller to move.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=switch-printer-first-string"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Two ways to read the sheets

</div>

**By hand.** Open the seven lines and the Morse table. You need a Switch only to repeat the physical test in step 3.<br><code>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the seven lines · materials/sheets.txt"></a><br><code>morse.txt</code> <a href="materials/morse.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the Morse table · materials/morse.txt"></a>

**With Python 3 and Pillow.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

Open PowerShell in `07-switch-printer` and run both commands.

    python -m pip install Pillow
    python scripts/sheets_to_morse.py

Compare the files in `out` with the results.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a><br>
The script works offline.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 1 July 2018 police chief kojima saw black squares and then grey sheets. **AsinoEsel** counted 108 sheets. On Discord gareB3AR corrected the count to 107.<br>1 July 2018, police chief kojima <a href="https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, police chief kojima"></a><br>1 July 2018, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 1 July 2018, AsinoEsel"></a><br>1 July 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gareB3AR"></a>

In `sheets.txt`, `1` is a sheet with a black square and `0` is a blank sheet. The trailing grey sheets are outside the message.

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Count black sheets and gaps

On 1 July 2018 **Sean** described the runs of black sheets and the pauses. The diagram shows the first 15 sheets of `start`.<br>1 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a>

1. Mark every `000` as a word break. Mark each remaining `00` as a letter break.
2. Read a single `1` as a dot and `11` as a dash. A single `0` separates signs within one letter.
3. Split `110101101` into `11 1 11 1` at the single zeros. This gives `-.-.`. The next letter is `11`, a single dash.

`sheets_to_morse.py` counts 56 black sheets and 51 blank sheets in the first line.

<p align="center">
<img src="result/1_runs.png" width="650" alt="The first four marks spell C. Two blank sheets separate C from T.">
</p>

### 2. Read the three words

On 1 July 2018 **Sean** posted the Morse signs and read `CTRL CON DISCON`. gareB3AR thought of the Joy-Con controllers. <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar of gsBASE">&nbsp;**gsBASE** asked about disconnecting them.<br>1 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a><br>1 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a><br>1 July 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gareB3AR"></a><br>1 July 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gsBASE"></a>

Use the Morse table to match each group to one letter. Keep the three groups of 4, 3 and 6 letters. Compare your reading with morse.txt from the script.<br><code>morse.txt</code> <a href="result/morse.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · morse.txt from the script · result/morse.txt"></a>

<p align="center">
<img src="result/2_words.png" width="610" alt="The signs above the letters give CTRL, CON and DISCON.">
</p>

### 3. Follow the printer’s cues

On 6 July 2018 **Neuralzen** saw white or black sheets among the grey ones. Five successive moves gave one, two, three, four and five white sheets. The next signal read `R3G1B1` twice.<br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>
Neuralzen posted the order. The messages do not list each trial. <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Avatar of TheMysticalBard">&nbsp;**TheMysticalBard** repeated the sequence on another Switch.<br>6 July 2018, Neuralzen · <code>2018-07-06_<wbr>Neuralzen_<wbr>order.txt</code> <a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the order · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>6 July 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a>

Read the marked sides from left to right. `R` means right and `L` means left. The arrow marks the new signal.

1. At the printer, wait for the first signal to end and the grey sheets to return.<br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a>
2. For each move, press the release button, slide the marked controller halfway out and slide it back.<br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a>
3. Use `R R L R L L`. If a black sheet appears during the moves, start the sequence again.<br>6 July 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a>

The script reads the order from the post. It cannot determine the moves from the 107 sheets.

<p align="center">
<img src="result/3_order.png" width="670" alt="The highlighted sides are R R L R L L. One to five white sheets precede the new code.">
</p>

### 4. Match six signals to colours

On 6 July 2018 <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar of gsBASE">&nbsp;**gsBASE** suggested red, green and blue for `R G B`. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** asked about the controller colours. **Neuralzen** had two red ones and later reported a match between code and colour.<br>6 July 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, gsBASE"></a><br>6 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Pitch Bright"></a><br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>
<img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar of LukeFZ">&nbsp;**LukeFZ** suggested a tool for changing the stored colour. <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="Avatar of mechler">&nbsp;**mechler** posted all six codes. A Discord message without a name said that a program had supplied the yellow setting.<br>6 July 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, LukeFZ"></a><br>6 July 2018, mechler · <code>2018-07-06_<wbr>mechler_<wbr>colours.txt</code> <a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · all six codes · materials/members/2018-07-06_mechler_colours.txt"></a><br>6 July 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a><br>6 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Discord message without a name"></a>

Read each remaining line of `sheets.txt` as in steps 1 and 2. Each line gives one controller’s code. For `blue`, `.-. ..---` gives `R2`. Check the other four characters against the diagram.

The script checks the six readings against mechler’s list. The colour samples use 38 times each RGB value so you can see the differences.

<p align="center">
<img src="result/4_colours.png" width="690" alt="Blue, red, grey, pink, green and yellow appear above the six codes.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

On 1 July 2018 gareB3AR changed the date and time. The first signal stayed the same. A Discord message without a name reported the usual response to `CTRL CON DISCON` on the website.<br>1 July 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gareB3AR"></a><br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a><br>
The archived Pastebin list lacks sheet 57 of `red`. The 68-sheet line here matches the first code in the post by <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Avatar of TheMysticalBard">&nbsp;**TheMysticalBard** on 6 July.<br>6 July 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Later checks

</div>

On 7 July 2018 hofstee got `R5G1B5 R1G4B1` with pink and green together. An unsigned summary linked the six codes to new status pages.<br>7 July 2018, hofstee <a href="https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, hofstee"></a><br>7 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a><br>
On 14 April 2019 <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** wrote the RGB values as six digits, including `020206` for `R2G2B6`. On 27 September 2026 Kira reported the same `rrlrll` order in the game.<br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a><br>27 September 2026, Kira <a href="https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 September 2026, Kira"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

On 4 July 2018 Oakmoss asked about a wired Pro Controller. On 14 April 2019 <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="Avatar of DAD3ANK">&nbsp;**DAD3ANK** reported only the first signal.<br>4 July 2018, Oakmoss <a href="https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 4 July 2018, Oakmoss"></a><br>14 April 2019, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, DAD3ANK"></a>

On 6 July 2018 <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Avatar of TheMysticalBard">&nbsp;**TheMysticalBard** got the pink code for a custom purple. <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="Avatar of mechler">&nbsp;**mechler** asked if the game chose the nearest colour. An unsigned reply mentioned white giving grey. These examples do not establish the rule for every colour.<br>6 July 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a><br>6 July 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a><br>6 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Discord message without a name"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/sheets.txt"></a><br>The seven transcriptions, one line per signal<br>Rebuilt for this map after Pitch Bright, TheMysticalBard and mechler<br>6 July 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a> |
| <code>materials/<wbr>morse.txt</code> <a href="materials/morse.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/morse.txt"></a><br>Morse letters and digits<br>Made for this map |
| <code>materials/<wbr>members/<wbr>2018-07-06_<wbr>Neuralzen_<wbr>order.txt</code> <a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>The six controller moves<br>Original · 6 July 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-06_<wbr>mechler_<wbr>colours.txt</code> <a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-07-06_mechler_colours.txt"></a><br>The list of six codes<br>Original · 6 July 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a> |
| <code>scripts/<wbr>sheets_<wbr>to_<wbr>morse.py</code> <a href="scripts/sheets_to_morse.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/sheets_to_morse.py"></a><br>Read the Morse signals and compare them with the list<br>Rebuilt for this map after Sean, Neuralzen, TheMysticalBard and mechler<br>6 July 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a> |
| <code>result/<wbr>1_<wbr>runs.png</code> <a href="result/1_runs.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_runs.png"></a><br>The first 15 sheets<br>Comes out of `scripts/sheets_to_morse.py` |
| <code>result/<wbr>2_<wbr>words.png</code> <a href="result/2_words.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_words.png"></a><br>The three words in Morse code<br>Comes out of `scripts/sheets_to_morse.py` |
| <code>result/<wbr>3_<wbr>order.png</code> <a href="result/3_order.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_order.png"></a><br>The moves and the printer responses<br>Comes out of `scripts/sheets_to_morse.py` |
| <code>result/<wbr>4_<wbr>colours.png</code> <a href="result/4_colours.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_colours.png"></a><br>The six colours and their codes<br>Comes out of `scripts/sheets_to_morse.py` |
| <code>result/<wbr>morse.txt</code> <a href="result/morse.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/morse.txt"></a><br>All seven signals in Morse and text<br>Comes out of `scripts/sheets_to_morse.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **A second Switch** 6 July 2018, TheMysticalBard <a href="https://youtu.be/qWvlzS_G7Wc"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 6 July 2018, TheMysticalBard"></a><br>TheMysticalBard filmed a second test of the sequence. |
| **R3G1B1** · Neuralzen <a href="https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · R3G1B1"></a><br>Neuralzen recorded the answer for red. |
| **Two blue controllers** · Neuralzen <a href="https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · Two blue controllers"></a><br>Neuralzen recorded the answer for blue. |
| **Joy-Con Toolkit** · CTCaer <a href="https://github.com/CTCaer/jc_toolkit"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Joy-Con Toolkit"></a><br>LukeFZ suggested this program for changing the reported colour. The saved lines suffice here. |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · INSIDE - PRINTER SECRET"></a><br>AsinoEsel and the group recorded the Switch sheets in section 4. |
| **Morse Code Translator** <a href="https://morsecode.world/international/translator.html"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Morse Code Translator"></a><br>thingy shared the translator. The local table covers all the letters and digits here. |
| **The line of 107 sheets** <a href="https://pastebin.com/Tgk2stMZ"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · The line of 107 sheets"></a><br>The saved copy matches the first line. The author is not listed. |
| **Another transcription of six lines** <a href="https://pastebin.com/Q8cCS6d8"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Another transcription of six lines"></a><br>The saved red line lacks blank sheet 57. The author is not listed. |
| **Game Detectives** · Crash, Sean, Layk and Thingy <a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Game Detectives"></a><br>The group summarised the printer puzzles. Not tested here (HTTP 403). |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
