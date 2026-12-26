<div align="center">

# The Switch printer and the six Joy-Con colours

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

In INSIDE on Nintendo Switch the printer gives a message in Morse code. The next message depends on the controllers.
Read the saved sheets and see how the printer showed the players which controller to move.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=switch-printer-first-string)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to read the sheets

</div>

**By hand.** Open [the seven lines](materials/sheets.txt) and [the Morse table](materials/morse.txt). You need a Switch only to repeat the physical test in step 3.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `07-switch-printer` and run both commands.

    python -m pip install Pillow
    python scripts/sheets_to_morse.py

Compare the files in `out` with [the results](result).
The script works offline.

<div align="center">

## What is given

</div>

On 1 July 2018 police chief kojima saw black squares and then grey sheets ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054)). **AsinoEsel** counted 108 sheets ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467)). On Discord gareB3AR corrected the count to 107 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277)).

In `sheets.txt`, `1` is a sheet with a black square and `0` is a blank sheet. The trailing grey sheets are outside the message.

<div align="center">

## Step by step

</div>

### 1. Count black sheets and gaps

On 1 July 2018 **Sean** described the runs of black sheets and the pauses ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392)). The diagram shows the first 15 sheets of `start`.

1. Mark every `000` as a word break. Mark each remaining `00` as a letter break.
2. Read a single `1` as a dot and `11` as a dash. A single `0` separates signs within one letter.
3. Split `110101101` into `11 1 11 1` at the single zeros. This gives `-.-.`. The next letter is `11`, a single dash.

`sheets_to_morse.py` counts 56 black sheets and 51 blank sheets in the first line.

<p align="center">
<img src="result/1_runs.png" width="650" alt="The first four marks spell C. Two blank sheets separate C from T.">
</p>

### 2. Read the three words

On 1 July 2018 **Sean** posted the Morse signs ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650)) and read `CTRL CON DISCON` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913)). gareB3AR thought of the Joy-Con controllers ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930)). <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** asked about disconnecting them ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136)).

Use the Morse table to match each group to one letter. Keep the three groups of 4, 3 and 6 letters. Compare your reading with [morse.txt from the script](result/morse.txt).

<p align="center">
<img src="result/2_words.png" width="610" alt="The signs above the letters give CTRL, CON and DISCON.">
</p>

### 3. Follow the printer’s cues

On 6 July 2018 **Neuralzen** saw white or black sheets among the grey ones ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155)). Five successive moves gave one, two, three, four and five white sheets ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046)). The next signal read `R3G1B1` twice ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145)).
Neuralzen posted [the order](materials/members/2018-07-06_Neuralzen_order.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000)). The messages do not list each trial. <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** repeated the sequence on another Switch ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163)).

Read the marked sides from left to right. `R` means right and `L` means left. The arrow marks the new signal.

1. At the printer, wait for the first signal to end and the grey sheets to return ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008)).
2. For each move, press the release button, slide the marked controller halfway out and slide it back ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096)).
3. Use `R R L R L L`. If a black sheet appears during the moves, start the sequence again ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699)).

The script reads the order from the post. It cannot determine the moves from the 107 sheets.

<p align="center">
<img src="result/3_order.png" width="670" alt="The highlighted sides are R R L R L L. One to five white sheets precede the new code.">
</p>

### 4. Match six signals to colours

On 6 July 2018 <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** suggested red, green and blue for `R G B` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571)). <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** asked about the controller colours ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435)). **Neuralzen** had two red ones ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536)) and later reported a match between code and colour ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156)).
<img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** suggested a tool for changing the stored colour ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224)). <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** posted [all six codes](materials/members/2018-07-06_mechler_colours.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776)). A Discord message without a name said that a program had supplied the yellow setting ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864)).

Read each remaining line of `sheets.txt` as in steps 1 and 2. Each line gives one controller’s code. For `blue`, `.-. ..---` gives `R2`. Check the other four characters against the diagram.

The script checks the six readings against mechler’s list. The colour samples use 38 times each RGB value so you can see the differences.

<p align="center">
<img src="result/4_colours.png" width="690" alt="Blue, red, grey, pink, green and yellow appear above the six codes.">
</p>

<div align="center">

## What did not work

</div>

On 1 July 2018 gareB3AR changed the date and time. The first signal stayed the same ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793)). A Discord message without a name reported the usual response to `CTRL CON DISCON` on the website ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197)).
The archived Pastebin list lacks sheet 57 of `red`. The 68-sheet line here matches the first code in the post by <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** on 6 July ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211)).

<div align="center">

## Later checks

</div>

On 7 July 2018 hofstee got `R5G1B5 R1G4B1` with pink and green together ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338)). An unsigned summary linked the six codes to new status pages ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777)).
On 14 April 2019 <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** wrote the RGB values as six digits, including `020206` for `R2G2B6` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528)). On 27 September 2026 Kira reported the same `rrlrll` order in the game ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530)).

<div align="center">

## Open questions

</div>

On 4 July 2018 Oakmoss asked about a wired Pro Controller ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459)). On 14 April 2019 <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DAD3ANK** reported only the first signal ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416)).

On 6 July 2018 <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** got the pink code for a custom purple ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218)). <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** asked if the game chose the nearest colour ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161)). An unsigned reply mentioned white giving grey ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572)). These examples do not establish the rule for every colour.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/sheets.txt](materials/sheets.txt) | The seven transcriptions, one line per signal | Rebuilt for this map after Pitch Bright, TheMysticalBard and mechler, [6 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211) |
| [materials/morse.txt](materials/morse.txt) | Morse letters and digits | Made for this map |
| [materials/members/2018-07-06_Neuralzen_order.txt](materials/members/2018-07-06_Neuralzen_order.txt) | The six controller moves | Original by Neuralzen, [6 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000) |
| [materials/members/2018-07-06_mechler_colours.txt](materials/members/2018-07-06_mechler_colours.txt) | The list of six codes | Original by mechler, [6 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776) |
| [scripts/sheets_to_morse.py](scripts/sheets_to_morse.py) | Read the Morse signals and compare them with the list | Rebuilt for this map after Sean, Neuralzen, TheMysticalBard and mechler, [6 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776) |
| [result/1_runs.png](result/1_runs.png) | The first 15 sheets | Comes out of `scripts/sheets_to_morse.py` |
| [result/2_words.png](result/2_words.png) | The three words in Morse code | Comes out of `scripts/sheets_to_morse.py` |
| [result/3_order.png](result/3_order.png) | The moves and the printer responses | Comes out of `scripts/sheets_to_morse.py` |
| [result/4_colours.png](result/4_colours.png) | The six colours and their codes | Comes out of `scripts/sheets_to_morse.py` |
| [result/morse.txt](result/morse.txt) | All seven signals in Morse and text | Comes out of `scripts/sheets_to_morse.py` |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [A second Switch](https://youtu.be/qWvlzS_G7Wc) | TheMysticalBard | TheMysticalBard filmed a second test of the sequence. |
| [R3G1B1](https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view) | Neuralzen | Neuralzen recorded the answer for red. |
| [Two blue controllers](https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view) | Neuralzen | Neuralzen recorded the answer for blue. |
| [Joy-Con Toolkit](https://github.com/CTCaer/jc_toolkit) | CTCaer | LukeFZ suggested this program for changing the reported colour. The saved lines suffice here. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | AsinoEsel and the group recorded the Switch sheets in section 4. |
| [Morse Code Translator](https://morsecode.world/international/translator.html) |  | thingy shared the translator. The local table covers all the letters and digits here. |
| [The line of 107 sheets](https://pastebin.com/Tgk2stMZ) |  | The saved copy matches the first line. The author is not listed. |
| [Another transcription of six lines](https://pastebin.com/Q8cCS6d8) |  | The saved red line lacks blank sheet 57. The author is not listed. |
| [Game Detectives](https://wiki.gamedetectives.net/index.php?title=Inside_ARG) | Crash, Sean, Layk and Thingy | The group summarised the printer puzzles. Not tested here (HTTP 403). |

</div>

<!-- /links -->
