<div align="center">

# How to read the coloured strips on two printouts

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

The Playdead site once printed a different picture after each accepted word. The first two pictures have a thin strip of red, green and blue marks. Read the marks to see what changed.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=coloured-strip-first-printer-picture)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to read the strips

</div>

**By hand.** Use GIMP, paper and [the ASCII table](materials/ascii.txt). ASCII assigns a number to each character. The table shows each number as eight binary digits.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `08-printout-colour-strips` and run both commands.

    python -m pip install Pillow
    python scripts/strip_to_text.py

Compare the files in `out` with [the results](result).
The script works offline.

<div align="center">

## What is given

</div>

On 1 July 2018 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** posted [the sheet](materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png) without a caption ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708)). Four hours later hi showed [the response](../06-ios-printer-letters/result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) to `MULTIPLEPROBESDISPATCHED` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578)).
Use the two full images, [index.png](materials/members/2018-07-03_TranceFormation_index.png) and [secret2.png](materials/members/2018-07-07_Sean_secret2.png). Both measure 2222 × 2222 pixels. Count `x` to the right and `y` down from `0,0` at the top left.

<div align="center">

## Step by step

</div>

### 1. Find the two rows on the first sheet

On 2 July 2018 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** noticed coloured pixels ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463435654169362481)). `___mh___.` compared [the upper and lower rows](materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948)).
On 3 July `___mh___.` counted a red mark at every ninth position ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463543891572948996)) and posted [67 groups](materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892)). TranceFormation later shared the full image ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560)).

The diagram shows the left end of each row. `B` means blue, `G` green and `R` red. The first red mark on the lower row ends the last group above.

1. Open `index.png` in GIMP with Ctrl+O. Set the zoom at the bottom to 1600%. Read the pointer coordinates at the bottom left.
2. Read across `y=160` from `x=925` to `1744`. Copy eight marks between red separators. Each mark is about two pixels wide. Split wide blocks of one colour into equal marks.
3. After 41 groups, continue along `y=166` from `x=925` to `1445`. Skip the initial red separator and read 26 groups. Stop after the eighth mark of group 67.

`strip_to_text.py` finds regularly spaced red marks and samples the centres of the intervening marks. [groups.txt](result/groups.txt) gives the first pixel sampled in each group.

<p align="center">
<img src="result/1_rows.png" width="730" alt="The first row starts with blue. The second starts with a red separator. Both crops start at x=924.">
</p>

### 2. Read eight marks as a character

On 3 July 2018 `___mh___.` named blue as 1 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685149889003530)). The posted digits used the opposite assignment ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685169346510868)). Red separated the groups ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195)).

1. Write `BGGGBGGG` for the first eight marks. Omit the red separator.
2. Replace green with `1` and blue with `0`. Find `01110111` in the ASCII table. It gives 119, a lowercase `w`.
3. Read the remaining groups in order. Keep `00100000` as a space and `01111100` as `|`.

The script tries both assignments. Green as 1 gives 67 printable ASCII characters. Blue as 1 gives none.

<p align="center">
<img src="result/2_bits.png" width="740" alt="Blue and green give 01110111. Red separates the first character from the next.">
</p>

### 3. Check the missing letter

On 3 July 2018 <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** noticed `warnng` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463814741366931456)) in [the 66 groups](materials/members/2018-07-03_mechler_bits.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450)). An unsigned reply found `i` by reading backwards from the end ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463816457848094720)). On 4 July **Sean** gave the full text with green as 1 ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/463905599877283852)).

Count three groups from the right end of the second row. Group 65 is `01101001`, or `i`. Compare groups 39 and 40 too. The brackets `[]` are adjacent. The script checks all 67 groups against the original colour table.

`warning |factor 1 security passed| - |[] factors remaining| warning`

<p align="center">
<img src="result/3_warning.png" width="655" alt="Groups 39 and 40 are brackets. Group 65 restores the missing i in warning.">
</p>

### 4. Read the second printout

On 7 July 2018 **Sean** described using `NEWPLANETDISCOVERED` after the earlier word ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614)) and shared the second sheet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624)). Sean used the same method ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262973590437898)), read `factod` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263105669201921)) and suspected that the last letter was `r` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263128850989067)).

1. Open `secret2.png` at 1600%. Read the single row at `y=298` from `x=328` to `1748`. There are 70 red separators and 71 groups.
2. Try both assignments on `GBBBGBBB`. Blue as `1` and green as `0` give the same `w` as before.
3. Read group 15 as `01110010`, or `r`. Keep this colour assignment for the whole row.

Only blue as 1 gives the script 71 printable characters.

`warning |factor 2 security passed| | [error] factors remaining| warning`

<p align="center">
<img src="result/4_second.png" width="740" alt="The colours for 1 and 0 have changed places. The first character is w and the fifteenth is r.">
</p>

<div align="center">

## What did not work

</div>

On 2 July 2018 `___mh___.` considered using a red mark above a green one as a start or stop sign ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948)). The count on 3 July showed that red separated characters ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195)).

<div align="center">

## Later checks

</div>

On 13 April 2019 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** transcribed the second strip in colours ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702945102725140)) with green as 0 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702920830287895)) and blue as 1 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702933387903001)). **thingy** read `factor 2` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297)).

<div align="center">

## Open questions

</div>

On 3 July 2018 `___mh___.` asked if a number belonged between the brackets ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463731645892263946)). On 13 April 2019 **thingy** found the same empty brackets on [the first sheet](result/members/2019-04-13_thingy_first_unknown.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841)).

On 13 April 2019 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** asked whether `MULTIPLEPROBESDISPATCHED` always gave the same printout ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566703670381510656)). thingy tried that word, `LIFEDETECTED` and `NEWPLANETDISCOVERED`. Any of the three gave the first sheet when entered first ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841)). Either remaining word gave [the second sheet](result/members/2019-04-13_thingy_second_unknown.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946)).
The Discord and Steam exports give no reason for the change in colour assignment.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 15 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png](materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png) | The first view of the sheet | Original by Pitch Bright, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708) |
| [materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png](materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png) | A close view of the two rows | Original by ___mh___., [2 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948) |
| [materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt](materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt) | The 67 groups as RTF source text | Original by ___mh___., [3 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892) |
| [materials/members/2018-07-03_TranceFormation_index.png](materials/members/2018-07-03_TranceFormation_index.png) | First printout at 2222 × 2222 | Original by TranceFormation, [3 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560) |
| [materials/members/2018-07-03_mechler_bits.txt](materials/members/2018-07-03_mechler_bits.txt) | The 66 groups with one letter missing | Original by mechler, [3 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450) |
| [materials/members/2018-07-07_Sean_secret2.png](materials/members/2018-07-07_Sean_secret2.png) | Second printout at 2222 × 2222 | Original by Sean, [7 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624) |
| [materials/ascii.txt](materials/ascii.txt) | Eight bits, decimal number and ASCII character | Made for this map |
| [scripts/strip_to_text.py](scripts/strip_to_text.py) | Find the strips and read the two messages | Rebuilt for this map after ___mh___., Sean, mechler, Pitch Bright and thingy, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297) |
| [result/1_rows.png](result/1_rows.png) | The starts of the two rows on sheet one | Comes out of `scripts/strip_to_text.py` |
| [result/2_bits.png](result/2_bits.png) | Eight marks and one separator | Comes out of `scripts/strip_to_text.py` |
| [result/3_warning.png](result/3_warning.png) | The two brackets and the missing letter | Comes out of `scripts/strip_to_text.py` |
| [result/4_second.png](result/4_second.png) | The first and fifteenth characters on sheet two | Comes out of `scripts/strip_to_text.py` |
| [result/groups.txt](result/groups.txt) | Coordinates, colours and text of all 138 groups | Comes out of `scripts/strip_to_text.py` |
| [result/members/2019-04-13_thingy_first_unknown.png](result/members/2019-04-13_thingy_first_unknown.png) | First word in the later test | Original by thingy, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841) |
| [result/members/2019-04-13_thingy_second_unknown.png](result/members/2019-04-13_thingy_second_unknown.png) | Second word in the later test | Original by thingy, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946) |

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
| [RapidTables](https://www.rapidtables.com/convert/number/binary-to-ascii.html) | an unnamed participant | An unsigned post suggested this binary to ASCII converter. |
| [Cryptii](https://cryptii.com/) |  | mechler shared the site for grouping bits. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | AsinoEsel and the group recorded the answers from the printer. |
| [Game Detectives](https://wiki.gamedetectives.net/index.php?title=Inside_ARG) | Crash, Sean, Layk and Thingy | The group summarised the printer puzzles. Not tested here (HTTP 403). |

</div>

<!-- /links -->
