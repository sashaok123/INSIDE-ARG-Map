<div align="center">

# The numbers on three laboratory windows

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

In INSIDE, the large numbers identify the panes. Each small pair gives one letter. The words led players to a poem by **E. E. Cummings**.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=polybius-square)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Use squared paper and the three photographs in [materials](materials).

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `03-window-digits` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/polybius_windows.py

Compare `out` with [the results](result). The script uses the text beside each picture. It does not recognize digits in an image.

<div align="center">

## What is given

</div>

On 10 July 2016 **i_hate_drm** posted the two rows from each of windows 04 and 4 and credited MrHassanSan and GregUCF90 ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/)). MASTAN supplied 4K pictures that day ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547950465523)). The three pictures here come from the map.

<p align="center">
<img src="materials/0_glass_04.png" width="760" alt="Window 04 with both lines of digits">
</p>

<div align="center">

## Step by step

</div>

### 1. Draw the Polybius square

On 11 July 2016 **i_hate_drm** described the table ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). Number five columns from the left and five rows from the top. Fill the rows with A to X. Put Y and Z together in the last cell. The script highlights column 2 and row 1.

<p align="center">
<img src="result/1_square.png" width="760" alt="Column 2 and row 1 meet at B">
</p>

### 2. Read window 04

Start with [21](materials/glass_04.txt). The first digit selects the column, the second the row. You get B. Repeat for both rows. For 55 the script takes Y, as in the reading by **i_hate_drm** ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). The square alone also permits Z.

<p align="center">
<img src="result/2_glass_04.png" width="760" alt="Window 04 reads BUSY MONSTER">
</p>

### 3. Keep window 4 separate

Compare [the picture](materials/0_glass_4.png) with [the pairs](materials/glass_4.txt). Start at 33, which gives M. Keep the break after MANUN. On 11 July **i_hate_drm** recognized the [poem](https://web.cs.dal.ca/`johnston/poetry/pitmonster.html) from the two windows ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). On 12 July camdevs explained the pun on mankind and unkind ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547957395966)).

<p align="center">
<img src="result/3_glass_4.png" width="760" alt="Window 4 reads MANUN KIND">
</p>

### 4. Check window 03

On 14 July **Atøm** found [two more rows](materials/glass_03.txt) in the files ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476)). Read 14 as P. On 23 August Atøm suggested window 03 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=11#c361798516960606150)) and confirmed it in 4K on 28 August ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)). Compare the pairs with [the illuminated pane](materials/0_glass_03.png). Put these words first. The script retains the order of discovery.

<p align="center">
<img src="result/4_glass_03.png" width="760" alt="Window 03 reads PITY THIS">
</p>

<div align="center">

## What did not work

</div>

On 28 July 2016 <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** could not make out the digits on window 03 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813)). **Atøm** needed the clearer picture to confirm the location ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)).

<div align="center">

## Open questions

</div>

What does window 03 say? <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** asked on 28 July 2016 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813)). **Atøm** confirmed PITY THIS on 28 August 2016 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)). On 26 June 2020 Santi explained how the poem also fits the macOS printout ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113)).

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 12 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/0_glass_04.png](materials/0_glass_04.png) | Window 04 with both lines of digits | Made for this map |
| [materials/glass_04.txt](materials/glass_04.txt) | Digit pairs on window 04 | Rebuilt for this map after i_hate_drm, [10 July 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/) |
| [materials/0_glass_4.png](materials/0_glass_4.png) | Window 4 with both lines of digits | Made for this map |
| [materials/glass_4.txt](materials/glass_4.txt) | Digit pairs on window 4 | Rebuilt for this map after i_hate_drm, [10 July 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/) |
| [materials/0_glass_03.png](materials/0_glass_03.png) | Window 03 with both lines of digits | Made for this map |
| [materials/glass_03.txt](materials/glass_03.txt) | Digit pairs on window 03 | Rebuilt for this map after Atøm, [14 July 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476) |
| [scripts/polybius_windows.py](scripts/polybius_windows.py) | Read each pair as column and row | Rebuilt for this map after i_hate_drm and Atøm, [11 July 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123) |
| [result/1_square.png](result/1_square.png) | Column 2 and row 1 meet at B | Comes out of `scripts/polybius_windows.py` |
| [result/2_glass_04.png](result/2_glass_04.png) | Window 04 reads BUSY MONSTER | Comes out of `scripts/polybius_windows.py` |
| [result/3_glass_4.png](result/3_glass_4.png) | Window 4 reads MANUN KIND | Comes out of `scripts/polybius_windows.py` |
| [result/4_glass_03.png](result/4_glass_03.png) | Window 03 reads PITY THIS | Comes out of `scripts/polybius_windows.py` |
| [result/windows.txt](result/windows.txt) | The three readings in discovery order | Comes out of `scripts/polybius_windows.py` |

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
| [pity this busy monster, manunkind](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) | E. E. Cummings | Compare the words with the first line |

</div>

<!-- /links -->
