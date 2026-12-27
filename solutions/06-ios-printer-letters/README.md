<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# How 25 sheets from the iOS printer make one letter

</div>

In INSIDE on iOS the printer produces sheets with a black square and sheets that are blank.
Draw one letter for each hour of the day to read a message.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=ios-printer-24-strings"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Two ways to read the sheets

</div>

**By hand.** Use <code>sheets.txt</code>, squared paper and a pencil. You can use a spreadsheet with square cells instead.<br><code>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · sheets.txt · materials/sheets.txt"></a>

**With Python 3 and Pillow.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

Open PowerShell in `06-ios-printer-letters` and run both commands.

    python -m pip install Pillow
    python scripts/sheets_to_letters.py

Compare the files in `out` with the results.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a><br>
The script works offline.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 30 June 2018 <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Avatar of Dodo0303">&nbsp;**Dodo0303** described the iPhone printer and shared a recording.<br>30 June 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462627107491807235"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Dodo0303"></a><br>30 June 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462629083038089226"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Dodo0303"></a><br>
An unsigned summary distinguished the black squares from the blank sheets.<br>30 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/462638288755490837"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Discord message without a name"></a>

Each line of `sheets.txt` starts with the local hour. The 25 digits after the space represent sheets. A `1` means a black square and a `0` means a blank sheet.
The hours come from a table of 2 July 2018. The digits match a list from 1 July.<br>2 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a><br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462800231944159233"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Put the lines in local time order

On 30 June 2018 <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Avatar of Dodo0303">&nbsp;**Dodo0303** compared ten recordings. The first nine matched. The tenth differed and came at the start of a new hour.<br>30 June 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462756934102286340"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Dodo0303"></a><br>30 June 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462756953719046145"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Dodo0303"></a><br>30 June 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462757035574820894"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 June 2018, Dodo0303"></a><br>
On 1 July Dodo0303 saw the old line at 01:59 and a new one after 02:00.<br>1 July 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462769304471863327"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Dodo0303"></a><br>1 July 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462769723248214047"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Dodo0303"></a><br>
**thingy** suggested changing the clock. Dodo0303 set it to 03:00 and got another line.<br>1 July 2018, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/462771310418853899"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, thingy"></a><br>1 July 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462773104742236161"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Dodo0303"></a><br>1 July 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462773676572409866"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Dodo0303"></a>

A Discord message without a name showed all 24 hours. Read the hour after `rec` on the right. In this picture `201` means hour `00`. On 2 July `201` meant hour `02`.<br><code>2018-07-01_<wbr>deleted-account_<wbr>iphonestrings8.PNG</code> <a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · all 24 hours · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a>

1. Move the last two lines of `sheets.txt`, `00` and `01`, above `02`. Keep their order.
2. Check that the hours now run from `00` to `23`. Keep repeated lines. Hours `02` and `06` have the same 25 sheets.

`sheets_to_letters.py` sorts the hours and shows the three rows from the clock test.

<p align="center">
<img src="result/1_hours.png" width="680" alt="Each of the hours 01, 02 and 03 gives a different row of 25 sheets.">
</p>

### 2. Make a square from five groups

On 1 July 2018 a Discord message without a name showed 15 different lines in groups of five. The other nine were repeats.<br><code>2018-07-01_<wbr>deleted-account_<wbr>firefox_<wbr>2018-06-30_<wbr>22-13-17.png</code> <a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · 15 different lines in groups of five · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a><br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798547436306438"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a><br>
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** hinted at the answer that morning with “we need to dispatch multiple probes”.<br>1 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/462926878567825419"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Pitch Bright"></a><br>
Later that day hi shared another recording. <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Avatar of Dodo0303">&nbsp;**Dodo0303** confirmed that the local clock mattered.<br>1 July 2018, hi <a href="https://discord.com/channels/460626942190813184/463106924708233216/463111342816100353"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, hi"></a><br>1 July 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/463106924708233216/463111581035921415"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Dodo0303"></a>

Pitch Bright posted the letters on 1 July. The explanation followed on 2 July (UTC). It showed the first line in five rows.<br>1 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Pitch Bright"></a><br>2 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146169409732629"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Pitch Bright"></a><br>2 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146360267603968"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Pitch Bright"></a>

1. Take the 25 digits after `00`. Split them from the left into `10001 11011 10101 10001 10001`.
2. Put one group in each row of a 5 × 5 square. Start at the top left. Write each row from left to right.
3. Colour the cells with `1` black. Leave the cells with `0` blank. The black cells form an `M`.<br>2 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146723016048650"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Pitch Bright"></a>

The script draws the same square. In the terminal `#` marks a black cell and `.` marks a blank one.

<p align="center">
<img src="result/2_fives.png" width="630" alt="The row for hour 00 splits into five groups. The black cells trace an M.">
</p>

### 3. Read all 24 letters

On 1 July 2018 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** paired every line with a letter. Three minutes later hi shared the website printout for the answer without spaces.<br>1 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Pitch Bright"></a><br>1 July 2018, hi · <code>2018-07-01_<wbr>hi_<wbr>multiple_<wbr>probes_<wbr>dispatched_<wbr>printer_<wbr>response.png</code> <a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · the website printout · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>1 July 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, hi"></a>

1. Repeat step 2 for hours `01` to `23`. Read the black cells. The first three squares give `M U L`.
2. Check hours `08` and `09`. At `09` rows four and five each have another black cell on the right. This changes `P` to `R`.
3. Read the hours from `00` to `23`. Join the words `MULTIPLE PROBES DISPATCHED` without spaces.

The script draws all 24 squares. It uses a table of 15 shapes from the pairs that Pitch Bright posted to check `MULTIPLEPROBESDISPATCHED`.

<p align="center">
<img src="result/3_message.png" width="790" alt="The hour appears above each square and the letter below it. The three rows spell MULTIPLE PROBES DISPATCHED.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

On 14 December 2018 skyfox corrected a transcription of 23 sheets. The full 25 matched the letter `D`.<br>14 December 2018, skyfox <a href="https://discord.com/channels/460626942190813184/461275582970462209/522956514420588546"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 December 2018, skyfox"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Later checks

</div>

On 2 July 2018 **Sean** linked the answer to two new status pages, `005` and `006`.<br>2 July 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/463196213899034634"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Sean"></a><br>
On 4 July <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** described the test. The hint in the chat left the log unchanged. The log changed as soon as Pitch Bright entered the answer on the site.<br>4 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463958329429983232"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 4 July 2018, Pitch Bright"></a><br>4 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463958455171153920"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 4 July 2018, Pitch Bright"></a><br>
On 10 July a Discord message without a name showed the construction of M.<br><code>2018-07-10_<wbr>deleted-account_<wbr>iOS.PNG</code> <a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · the construction of M · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>10 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 July 2018, Discord message without a name"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

On 10 January 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** asked about standing at the printer at 12:12. On 24 April <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** reported no response at 12:12 without naming the platform.<br>10 January 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/665044496039280645"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 January 2020, Pitch Bright"></a><br>24 April 2020, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/703114038451896400"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 April 2020, Algorythm"></a>

On 24 November 2026 Wakerra asked specifically about iOS. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** could confirm the 24 hours, but was unsure about 12:12.<br>24 November 2026, Wakerra <a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814497816715267"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 November 2026, Wakerra"></a><br>24 November 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814960494706730"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 November 2026, DarkMatter"></a><br>
The earlier test by hi on 1 July 2018 covered 12:30 and 12:40. The Discord and Steam exports do not confirm an iOS test at 12:12.<br>1 July 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463068304123232256"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, hi"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>iphonestrings8.PNG</code> <a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>All 24 rows in local time order<br>Original by an unnamed participant<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>firefox_<wbr>2018-06-30_<wbr>22-13-17.png</code> <a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>The 15 different rows in groups of five<br>Original by an unnamed participant<br>1 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a> |
| <code>materials/<wbr>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/sheets.txt"></a><br>The local hour and 25 sheets per line<br>Rebuilt for this map after an unnamed participant<br>2 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 2 July 2018, Discord message without a name"></a> |
| <code>scripts/<wbr>sheets_<wbr>to_<wbr>letters.py</code> <a href="scripts/sheets_to_letters.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/sheets_to_letters.py"></a><br>Sort the sheets by hour and read the letters<br>Rebuilt for this map after Dodo0303, thingy, an unnamed participant and Pitch Bright<br>1 July 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Pitch Bright"></a> |
| <code>result/<wbr>1_<wbr>hours.png</code> <a href="result/1_hours.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_hours.png"></a><br>Three successive hours<br>Comes out of `scripts/sheets_to_letters.py` |
| <code>result/<wbr>2_<wbr>fives.png</code> <a href="result/2_fives.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_fives.png"></a><br>The five rows of the letter M<br>Comes out of `scripts/sheets_to_letters.py` |
| <code>result/<wbr>3_<wbr>message.png</code> <a href="result/3_message.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_message.png"></a><br>All 24 letters with their hours<br>Comes out of `scripts/sheets_to_letters.py` |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>hi_<wbr>multiple_<wbr>probes_<wbr>dispatched_<wbr>printer_<wbr>response.png</code> <a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>The printout from the website<br>Original · 1 July 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, hi"></a> |
| <code>result/<wbr>members/<wbr>2018-07-10_<wbr>deleted-account_<wbr>iOS.PNG</code> <a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>The players’ diagram of the letter M<br>Original by an unnamed participant<br>10 July 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 July 2018, Discord message without a name"></a> |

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
| **iPhone Morse** 30 June 2018, AsinoEsel <a href="https://www.youtube.com/watch?v=xgGshg7gyjE"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 30 June 2018, AsinoEsel"></a><br>The players shared this recording of the printer on 30 June. |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · INSIDE - PRINTER SECRET"></a><br>AsinoEsel and other players collected the rows and the solution. |
| **The 24 rows of zeros and ones** <a href="https://pastebin.com/RT0puPD4"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · The 24 rows of zeros and ones"></a><br>The saved copy matches the rows posted on 1 July. The author is not listed. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
