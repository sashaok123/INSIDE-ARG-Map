<div align="center">

# Names in the list of contributors

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

The list of contributors changed in April 2019. You can check which rows repeat and when the percentages changed. The map gives public names for 115 of 118 distinct entries. Entries 87, 89 and 102 still have no published names.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=address-inside-saf-dat-col)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Import each text file as one column of text in a spreadsheet. Open `published_pairs.txt` with Tab as the separator.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `13-contributor-hashes` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/verify_register.py

Compare `out` with [the results](result). Check the counts in `counts.txt`. The script verifies only the pairs already on the map.

<div align="center">

## What is given

</div>

On 14 April 2019, <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** found the register ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567024560701177877)). A note in `saf_dat_col` pointed to it ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776)). The three extracts preserve the order of the 64-character rows. Lines with `loss` give the percentages separately.

<div align="center">

## Step by step

</div>

### 1. Count the entries

On 14 April 2019, **thingy** counted 117 rows ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322)). In each sheet, omit `loss` and count the rows. Copy the column and choose Data → Remove Duplicates on the copy. The script marks repeats in gray. The first copy has 102 distinct entries. The other two have 118 each.

<p align="center">
<img src="result/1_counts.png" width="760" alt="Rows and distinct entries">
</p>

### 2. Compare the published records

On 14 April 2019, **Sean** identified the lines as SHA-256 checksums of names ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567045437656268840)). That day, **thingy** reported 74 matches ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322)). On 15 April, thescentofpaper recognized their own name ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/567355712741834764)).

Use Find to locate the first column of each published pair in the 16 April sheet. The script verifies the checksum of each paired name. Green shows the 115 verified records. Three entries have no published pair in this table.

<p align="center">
<img src="result/2_records.png" width="760" alt="Published pairs in green">
</p>

### 3. Compare the percentages

On 17 April 2019, <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** reported a change ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568074633106948106)). HellyOne saw 100% ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568077988982161471)). On 22 April 2020, <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** placed the two versions together ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573)). Compare 16 April ([Link](https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html)) with 19 April ([Link](https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html)). The script checks all 133 rows in order. Only the 12 loss values differ in these extracts. Orange shows the earlier values.

<p align="center">
<img src="result/3_loss.png" width="760" alt="April 16 and 19">
</p>

<div align="center">

## What did not work

</div>

On 21 April 2020, Twinysam suggested that the second copy added a missing name ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702226774704259144)). No row changed between 16 and 19 April. On 29 May 2022, **4987372** still counted five entries without names ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/980493729146232892)).

<div align="center">

## Open questions

</div>

Why are there two versions? <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** asked on 21 April 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702226635151114262)). The dates in step 3 show that the copy with 100% came later. The saved posts do not explain why the percentages changed. On 22 April, <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** asked where the path came from ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702459679451906141)). <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** had identified the reference on 14 April 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776)).

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 11 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/register_20190414.txt](materials/register_20190414.txt) | Extract for 14 April | Rebuilt for this map after Internet Archive, [14 April 2019](https://web.archive.org/web/20190414164226id_/http://terminal41.link/dat/breach_contribution_reg.html) |
| [materials/register_20190416.txt](materials/register_20190416.txt) | Extract for 16 April | Rebuilt for this map after Internet Archive, [16 April 2019](https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html) |
| [materials/register_20190419.txt](materials/register_20190419.txt) | Extract for 19 April | Rebuilt for this map after Internet Archive, [19 April 2019](https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html) |
| [materials/published_pairs.txt](materials/published_pairs.txt) | Public pairs from the map | Made for this map |
| [scripts/verify_register.py](scripts/verify_register.py) | Check the register | Made for this map |
| [result/1_counts.png](result/1_counts.png) | Rows and distinct entries | Comes out of `scripts/verify_register.py` |
| [result/2_records.png](result/2_records.png) | Published pairs in green | Comes out of `scripts/verify_register.py` |
| [result/3_loss.png](result/3_loss.png) | April 16 and 19 | Comes out of `scripts/verify_register.py` |
| [result/counts.txt](result/counts.txt) | Counts and percentages | Comes out of `scripts/verify_register.py` |
| [result/members/2020-04-21_Panda_register.png](result/members/2020-04-21_Panda_register.png) | The BACKUP picture | Original by Panda, [21 April 2020](https://discord.com/channels/460626942190813184/461275582970462209/702226669120782407) |
| [result/members/2020-04-22_Bob_blib_comparison.png](result/members/2020-04-22_Bob_blib_comparison.png) | Two versions together | Original by Bob_blib, [22 April 2020](https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573) |

</div>

</details>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->



<!-- /links -->
