<div align="center">

# How 25 sheets from the iOS printer make one letter

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

In INSIDE on iOS the printer produces sheets with a black square and sheets that are blank.
Draw one letter for each hour of the day to read a message.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=ios-printer-24-strings)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to read the sheets

</div>

**By hand.** Use [sheets.txt](materials/sheets.txt), squared paper and a pencil. You can use a spreadsheet with square cells instead.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `06-ios-printer-letters` and run both commands.

    python -m pip install Pillow
    python scripts/sheets_to_letters.py

Compare the files in `out` with [the results](result).
The script works offline.

<div align="center">

## What is given

</div>

On 30 June 2018 <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** described the iPhone printer ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462627107491807235)) and shared a recording ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462629083038089226)).
An unsigned summary distinguished the black squares from the blank sheets ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/462638288755490837)).

Each line of `sheets.txt` starts with the local hour. The 25 digits after the space represent sheets. A `1` means a black square and a `0` means a blank sheet.
The hours come from a table of 2 July 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090)). The digits match a list from 1 July ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462800231944159233)).

<div align="center">

## Step by step

</div>

### 1. Put the lines in local time order

On 30 June 2018 <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** compared ten recordings. The first nine matched ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462756934102286340)). The tenth differed ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462756953719046145)) and came at the start of a new hour ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462757035574820894)).
On 1 July Dodo0303 saw the old line at 01:59 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462769304471863327)) and a new one after 02:00 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462769723248214047)).
**thingy** suggested changing the clock ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462771310418853899)). Dodo0303 set it to 03:00 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462773104742236161)) and got another line ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462773676572409866)).

A Discord message without a name showed [all 24 hours](materials/members/2018-07-01_deleted-account_iphonestrings8.PNG) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093)). Read the hour after `rec` on the right. In this picture `201` means hour `00`. On 2 July `201` meant hour `02`.

1. Move the last two lines of `sheets.txt`, `00` and `01`, above `02`. Keep their order.
2. Check that the hours now run from `00` to `23`. Keep repeated lines. Hours `02` and `06` have the same 25 sheets.

`sheets_to_letters.py` sorts the hours and shows the three rows from the clock test.

<p align="center">
<img src="result/1_hours.png" width="680" alt="Each of the hours 01, 02 and 03 gives a different row of 25 sheets.">
</p>

### 2. Make a square from five groups

On 1 July 2018 a Discord message without a name showed [15 different lines in groups of five](materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714)). The other nine were repeats ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462798547436306438)).
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** hinted at the answer that morning with “we need to dispatch multiple probes” ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462926878567825419)).
Later that day hi shared another recording ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/463111342816100353)). <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** confirmed that the local clock mattered ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/463111581035921415)).

Pitch Bright posted the letters on 1 July ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938)). The explanation followed on 2 July (UTC). It showed the first line ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146169409732629)) in five rows ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146360267603968)).

1. Take the 25 digits after `00`. Split them from the left into `10001 11011 10101 10001 10001`.
2. Put one group in each row of a 5 × 5 square. Start at the top left. Write each row from left to right.
3. Colour the cells with `1` black. Leave the cells with `0` blank. The black cells form an `M` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146723016048650)).

The script draws the same square. In the terminal `#` marks a black cell and `.` marks a blank one.

<p align="center">
<img src="result/2_fives.png" width="630" alt="The row for hour 00 splits into five groups. The black cells trace an M.">
</p>

### 3. Read all 24 letters

On 1 July 2018 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** paired every line with a letter ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938)). Three minutes later hi shared [the website printout](result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) for the answer without spaces ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578)).

1. Repeat step 2 for hours `01` to `23`. Read the black cells. The first three squares give `M U L`.
2. Check hours `08` and `09`. At `09` rows four and five each have another black cell on the right. This changes `P` to `R`.
3. Read the hours from `00` to `23`. Join the words `MULTIPLE PROBES DISPATCHED` without spaces.

The script draws all 24 squares. It uses a table of 15 shapes from the pairs that Pitch Bright posted to check `MULTIPLEPROBESDISPATCHED`.

<p align="center">
<img src="result/3_message.png" width="790" alt="The hour appears above each square and the letter below it. The three rows spell MULTIPLE PROBES DISPATCHED.">
</p>

<div align="center">

## What did not work

</div>

On 14 December 2018 skyfox corrected a transcription of 23 sheets. The full 25 matched the letter `D` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/522956514420588546)).

<div align="center">

## Later checks

</div>

On 2 July 2018 **Sean** linked the answer to two new status pages, `005` and `006` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/463196213899034634)).
On 4 July <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** described the test. The hint in the chat left the log unchanged ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463958329429983232)). The log changed as soon as Pitch Bright entered the answer on the site ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463958455171153920)).
On 10 July a Discord message without a name showed [the construction of M](result/members/2018-07-10_deleted-account_iOS.PNG) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588)).

<div align="center">

## Open questions

</div>

On 10 January 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** asked about standing at the printer at 12:12 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/665044496039280645)). On 24 April <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** reported no response at 12:12 without naming the platform ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/703114038451896400)).

On 24 November 2026 Wakerra asked specifically about iOS ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1574814497816715267)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** could confirm the 24 hours, but was unsure about 12:12 ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1574814960494706730)).
The earlier test by hi on 1 July 2018 covered 12:30 and 12:40 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463068304123232256)). The Discord and Steam exports do not confirm an iOS test at 12:12.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/members/2018-07-01_deleted-account_iphonestrings8.PNG](materials/members/2018-07-01_deleted-account_iphonestrings8.PNG) | All 24 rows in local time order | Original by an unnamed participant, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093) |
| [materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png](materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png) | The 15 different rows in groups of five | Original by an unnamed participant, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714) |
| [materials/sheets.txt](materials/sheets.txt) | The local hour and 25 sheets per line | Rebuilt for this map after an unnamed participant, [2 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090) |
| [scripts/sheets_to_letters.py](scripts/sheets_to_letters.py) | Sort the sheets by hour and read the letters | Rebuilt for this map after Dodo0303, thingy, an unnamed participant and Pitch Bright, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938) |
| [result/1_hours.png](result/1_hours.png) | Three successive hours | Comes out of `scripts/sheets_to_letters.py` |
| [result/2_fives.png](result/2_fives.png) | The five rows of the letter M | Comes out of `scripts/sheets_to_letters.py` |
| [result/3_message.png](result/3_message.png) | All 24 letters with their hours | Comes out of `scripts/sheets_to_letters.py` |
| [result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png](result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) | The printout from the website | Original by hi, [1 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578) |
| [result/members/2018-07-10_deleted-account_iOS.PNG](result/members/2018-07-10_deleted-account_iOS.PNG) | The players’ diagram of the letter M | Original by an unnamed participant, [10 July 2018](https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588) |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [iPhone Morse](https://www.youtube.com/watch?v=xgGshg7gyjE) | AsinoEsel | The players shared this recording of the printer on 30 June. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | AsinoEsel and other players collected the rows and the solution. |
| [The 24 rows of zeros and ones](https://pastebin.com/RT0puPD4) |  | The saved copy matches the rows posted on 1 July. The author is not listed. |

</div>

<!-- /links -->
