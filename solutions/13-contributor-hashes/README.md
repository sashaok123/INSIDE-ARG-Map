<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Names in the list of contributors

</div>

The list of contributors changed in April 2019. You can check which rows repeat and when the percentages changed. The map gives public names for 115 of 118 distinct entries. Entries 87, 89 and 102 still have no published names.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=address-inside-saf-dat-col"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Import each text file as one column of text in a spreadsheet. Open `published_pairs.txt` with Tab as the separator.

**With Python 3.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a><br>Open PowerShell in `13-contributor-hashes` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/verify_register.py

Compare `out` with the results. Check the counts in `counts.txt`. The script verifies only the pairs already on the map.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 14 April 2019, <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar of LukeFZ">&nbsp;**LukeFZ** found the register. A note in `saf_dat_col` pointed to it. The three extracts preserve the order of the 64-character rows. Lines with `loss` give the percentages separately.<br>14 April 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567024560701177877"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, LukeFZ"></a><br>14 April 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, LukeFZ"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Count the entries

On 14 April 2019, **thingy** counted 117 rows. In each sheet, omit `loss` and count the rows. Copy the column and choose Data → Remove Duplicates on the copy. The script marks repeats in gray. The first copy has 102 distinct entries. The other two have 118 each.<br>14 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, thingy"></a>

<p align="center">
<img src="result/1_counts.png" width="760" alt="Rows and distinct entries">
</p>

### 2. Compare the published records

On 14 April 2019, **Sean** identified the lines as SHA-256 checksums of names. That day, **thingy** reported 74 matches. On 15 April, thescentofpaper recognized their own name.<br>14 April 2019, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/567045437656268840"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Sean"></a><br>14 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, thingy"></a><br>15 April 2019, thescentofpaper <a href="https://discord.com/channels/460626942190813184/461275526716194818/567355712741834764"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, thescentofpaper"></a>

Use Find to locate the first column of each published pair in the 16 April sheet. The script verifies the checksum of each paired name. Green shows the 115 verified records. Three entries have no published pair in this table.

<p align="center">
<img src="result/2_records.png" width="760" alt="Published pairs in green">
</p>

### 3. Compare the percentages

On 17 April 2019, <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar of LukeFZ">&nbsp;**LukeFZ** reported a change. HellyOne saw 100%. On 22 April 2020, <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Avatar of Bob_blib">&nbsp;**Bob_blib** placed the two versions together. Compare 16 April with 19 April. The script checks all 133 rows in order. Only the 12 loss values differ in these extracts. Orange shows the earlier values.<br>17 April 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/568074633106948106"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 17 April 2019, LukeFZ"></a><br>17 April 2019, HellyOne <a href="https://discord.com/channels/460626942190813184/461275582970462209/568077988982161471"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 17 April 2019, HellyOne"></a><br>22 April 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 April 2020, Bob_blib"></a><br>16 April 2019, Internet Archive <a href="https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Wayback Machine, 16 April 2019, Internet Archive"></a><br>19 April 2019, Internet Archive <a href="https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Wayback Machine, 19 April 2019, Internet Archive"></a>

<p align="center">
<img src="result/3_loss.png" width="760" alt="April 16 and 19">
</p>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

On 21 April 2020, Twinysam suggested that the second copy added a missing name. No row changed between 16 and 19 April. On 29 May 2022, **4987372** still counted five entries without names.<br>21 April 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226774704259144"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, twinysam"></a><br>29 May 2022, 4987372 <a href="https://discord.com/channels/460626942190813184/463106924708233216/980493729146232892"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 29 May 2022, 4987372"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Why are there two versions? <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="Avatar of Panda">&nbsp;**Panda** asked on 21 April 2020. The dates in step 3 show that the copy with 100% came later. The saved posts do not explain why the percentages changed. On 22 April, <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Avatar of Bob_blib">&nbsp;**Bob_blib** asked where the path came from. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar of LukeFZ">&nbsp;**LukeFZ** had identified the reference on 14 April 2019.<br>21 April 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226635151114262"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, Panda/Conor"></a><br>22 April 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702459679451906141"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 April 2020, Bob_blib"></a><br>14 April 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, LukeFZ"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 11 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>register_<wbr>20190414.txt</code> <a href="materials/register_20190414.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/register_20190414.txt"></a><br>Extract for 14 April<br>Rebuilt for this map after Internet Archive<br>14 April 2019, Internet Archive <a href="https://web.archive.org/web/20190414164226id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Wayback Machine, 14 April 2019, Internet Archive"></a> |
| <code>materials/<wbr>register_<wbr>20190416.txt</code> <a href="materials/register_20190416.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/register_20190416.txt"></a><br>Extract for 16 April<br>Rebuilt for this map after Internet Archive<br>16 April 2019, Internet Archive <a href="https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Wayback Machine, 16 April 2019, Internet Archive"></a> |
| <code>materials/<wbr>register_<wbr>20190419.txt</code> <a href="materials/register_20190419.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/register_20190419.txt"></a><br>Extract for 19 April<br>Rebuilt for this map after Internet Archive<br>19 April 2019, Internet Archive <a href="https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Wayback Machine, 19 April 2019, Internet Archive"></a> |
| <code>materials/<wbr>published_<wbr>pairs.txt</code> <a href="materials/published_pairs.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/published_pairs.txt"></a><br>Public pairs from the map<br>Made for this map |
| <code>scripts/<wbr>verify_<wbr>register.py</code> <a href="scripts/verify_register.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/verify_register.py"></a><br>Check the register<br>Made for this map |
| <code>result/<wbr>1_<wbr>counts.png</code> <a href="result/1_counts.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_counts.png"></a><br>Rows and distinct entries<br>Comes out of `scripts/verify_register.py` |
| <code>result/<wbr>2_<wbr>records.png</code> <a href="result/2_records.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_records.png"></a><br>Published pairs in green<br>Comes out of `scripts/verify_register.py` |
| <code>result/<wbr>3_<wbr>loss.png</code> <a href="result/3_loss.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_loss.png"></a><br>April 16 and 19<br>Comes out of `scripts/verify_register.py` |
| <code>result/<wbr>counts.txt</code> <a href="result/counts.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/counts.txt"></a><br>Counts and percentages<br>Comes out of `scripts/verify_register.py` |
| <code>result/<wbr>members/<wbr>2020-04-21_<wbr>Panda_<wbr>register.png</code> <a href="result/members/2020-04-21_Panda_register.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2020-04-21_Panda_register.png"></a><br>The BACKUP picture<br>Original by Panda<br>21 April 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226669120782407"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 21 April 2020, Panda/Conor"></a> |
| <code>result/<wbr>members/<wbr>2020-04-22_<wbr>Bob_<wbr>blib_<wbr>comparison.png</code> <a href="result/members/2020-04-22_Bob_blib_comparison.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2020-04-22_Bob_blib_comparison.png"></a><br>Two versions together<br>Original · 22 April 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 April 2020, Bob_blib"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->



<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
