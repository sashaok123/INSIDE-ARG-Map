<div align="center">

# The acorn with the number 42 in a text fragment

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

On the page `saf_dat_col`, three characters led players to a picture. They read `42` on an acorn. Use the saved fragment to see how the number helped them read two lines of letters.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=restored-picture-42-42)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to see the letters

</div>

**By hand.** Use a hex editor such as HxD to change individual bytes. Use GIMP to enlarge the picture and work with layers. To start with the picture, go to step 2.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `14-acorn-42` and run the commands.

    python -m pip install Pillow
    python scripts/text_to_bmp.py
    python scripts/light_pixels.py
    python scripts/life_42.py

Compare the files in `out` with [the results](result).
The scripts work offline.

<div align="center">

## What is given

</div>

On 14 April 2019 thingy2 pointed to the page ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567001702725713965)). Its text reminded <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** of a picture opened as text ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567003098988412939)). <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** noticed a different stretch between rows of slashes ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567027211454906378)).

Use a copy of [Rozza’s fragment](materials/members/2019-04-15_Rozza_image_data.txt) from 15 April 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447)). Look for `BM8` at the start. Count bytes from zero. A pair of hexadecimal digits stands for one byte.

<div align="center">

## Step by step

</div>

### 1. Turn BM8 into a picture

On 14 April 2019 <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** recognised the start of a BMP image ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567030446966177804)). <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** predicted 42 by 42 pixels ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567083290096304138)) and posted a first picture ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041)). <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** posted another version ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173)). <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** recognised an acorn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567114131271057418)).

On 15 April Rozza mentioned a hex editor ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567160545954758686)) and showed the grey picture ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054)). A Discord message without a name reads `42` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567185803176837131)). Rozza traced the extra bytes to Windows line breaks ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567203984696410163)). Algorythm changed spaces only in the header ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090)) and kept three pairs together ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567214192575119370)).

**By hand in HxD.** These edits reproduce the [BMP from Algorythm](materials/members/2019-04-15_Algorythm_image_data_fixed.bmp) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756)).

1. Open the 5537-byte copy. Press Ctrl+R, select Hex-values and replace all 108 instances of `0D 0A` with `0A`.
2. Select offsets `00` to `35` inclusive in hexadecimal. Replace `20` with `00` only in this selection. Expect 38 replacements.
3. Press Ctrl+G and go to hexadecimal offset `E07` (3591). Select three bytes, `0A 0A 0A`. Replace them with `0D 0A 0D 0A 0D 0A`.
4. Save as `acorn.bmp`. Check the size, 5432 bytes. Open the file in GIMP and zoom to 1600%.

**With the script.** `text_to_bmp.py` leaves 542 spaces after the header. All 5432 bytes match the original post. The copy in this folder has the same pixels. Its header and row padding changed when we removed metadata.

<p align="center">
<img src="result/1_acorn.png" width="420" alt="A grey acorn, the number 42 and scattered dots">
</p>

### 2. Mark the light grey dots

On 15 April 2019 a Discord message without a name showed damaged pixels in blue ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052)). A second message without a name marked light grey dots in red and gave the reading `F O R _   C I P H E R` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785)).

**By hand.** Open the BMP in GIMP. Choose Tools → Selection Tools → By Color Select. Disable antialiasing and set Threshold to 0. Click pixel (5, 19) from the top left, counting from zero. Set the foreground to `ff0000`. Choose Edit → Fill with FG Color.

**With the script.** `light_pixels.py` marks only the 31 pixels with RGB values (245, 245, 245).

<p align="center">
<img src="result/2_light.png" width="420" alt="The 31 light grey pixels in red">
</p>

### 3. Run Acorn for 42 generations

On 10 June 2021 **4987372** identified Acorn, a starting pattern in Conway’s Game of Life ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892)). A Discord message without a name suggested generation 42 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852616367806873611)). The pattern from 4987372 fitted the second acorn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796)).

**By hand.** On squared paper copy these seven live cells (`#`). Leave 42 blank cells on each side. This is generation zero.

    .#.....
    ...#...
    ##..###

Count the eight neighbours of each cell, including diagonals. On a new sheet mark every cell with three live neighbours. Keep a live cell with two live neighbours as well. Leave the rest empty. Repeat for 42 generations. The 92 live cells fit in a rectangle 30 cells wide and 15 high.

**With the script.** `life_42.py` starts with the same seven cells and writes a [mask](result/3_mask.png). White marks a live cell. The next step explains its position.

<p align="center">
<img src="result/3_life.png" width="640" alt="Seven cells at the start and 92 in generation 42">
</p>

### 4. Invert the pixels under the live cells

On 26 January 2023 <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** marked one missing pixel in red ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897)). Inverting the pixels under generation 42 revealed `FO` and `CIPHER` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315)). Use the 2023 version here. The mask covers 31 light dots in this version and 29 in the 2019 BMP.

**By hand.** Use the [2023 picture](result/3_base.png) or make it from [DarkMatter’s bytes](materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt) of 13 February 2023 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130)).

1. For the second option open a copy in HxD. Insert `00 00 FF` before byte 3493 in decimal. Save as BMP. This places the marker at (37, 15), as in DarkMatter’s picture. The original position is uncertain.
2. In GIMP open the 42 by 42 picture. Choose File → Open as Layers and select `3_mask.png`. The bounds of the white cells start two pixels from the left and 13 from the top.
3. Set the top layer to Difference (legacy), opacity 100%. White replaces each channel value `v` with `255 − v`. Black leaves the pixel unchanged.

**With the script.** `life_42.py` tests all 364 placements of the rectangle. Only (2, 13) covers all 31 light dots. The script inverts 92 pixels.

<p align="center">
<img src="result/4_detail.png" width="420" alt="FO on the first line, CIPHER below and a red marker on the right">
</p>

<div align="center">

## What did not work

</div>

- On 14 April 2019 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** traced errors to copying the displayed text instead of its source ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567118532568023050)).
- On 15 April 2019 <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** lost one pixel after shortening three consecutive line breaks ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567214225710252043)).

<div align="center">

## Later checks

</div>

On 5 July 2020 mixedracecouplegood placed different colours on separate GIMP layers ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/729411806526701680)).

On 26 January 2023 <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** described the conversion of UTF-8 to single bytes ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067959891953717370)). On 4 February 2023 DarkMatter posted the [UTF-8 fragment](materials/members/2023-02-04_DarkMatter_4_bmp.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610)). The first script converts it to Windows-1252, keeping the bytes `81 8D 8F 9D`. The 5429 bytes match <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza**’s fragment after the first replacement. On 13 February DarkMatter compared that length with 5432 in the header ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1074829445015289888)). The difference is three bytes, one colour pixel.

<div align="center">

## Open questions

</div>

On 17 April 2019 <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** asked why the new acorn carried 42 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568190205929062405)). The match from **4987372** on 10 June 2021 gives that number a use ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796)). On 26 June 2021 PitchBright reported the reading `LIFE DETECTED` for the first acorn ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3046104336675238049)). That post gives no reading for 42.

On 25 June 2021 <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** favoured `FORD CIPHER` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/857824267743657994)). Twinysam asked whether players had guessed it ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857841215688802354)). <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** called it their shared reading ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857841714419728386)). The image leaves the end of the first word unclear. The messages give no confirmed use for the words.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 23 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/members/2019-04-15_Rozza_image_data.txt](materials/members/2019-04-15_Rozza_image_data.txt) | The fragment with 108 pairs of line break bytes | Original by Rozza, [15 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447) |
| [materials/members/2019-04-15_Algorythm_image_data_fixed.bmp](materials/members/2019-04-15_Algorythm_image_data_fixed.bmp) | The reference BMP with the same pixels after removal of metadata | Original by Algorythm, [15 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756) |
| [materials/members/2019-04-14_TranceFormation_hello.c.txt](materials/members/2019-04-14_TranceFormation_hello.c.txt) | An early C program as text | Original by TranceFormation, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567099244855689237) |
| [materials/members/2023-02-04_DarkMatter_4_bmp.txt](materials/members/2023-02-04_DarkMatter_4_bmp.txt) | The BM8 fragment in UTF-8 | Original by DarkMatter, [4 February 2023](https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610) |
| [materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt](materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt) | The 5429 bytes before the red marker | Original by DarkMatter, [13 February 2023](https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130) |
| [scripts/text_to_bmp.py](scripts/text_to_bmp.py) | Build the BMP and compare its pixels | Rebuilt for this map after LukeFZ, Rozza, Algorythm and DarkMatter, [15 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090) |
| [scripts/light_pixels.py](scripts/light_pixels.py) | Mark 31 light grey pixels in red | Rebuilt for this map after an unnamed participant, [15 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785) |
| [scripts/life_42.py](scripts/life_42.py) | Find the position of generation 42 and invert its pixels | Rebuilt for this map after 4987372 and DarkMatter, [26 January 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315) |
| [result/1_acorn.bmp](result/1_acorn.bmp) | The 5432 bytes of the 2019 BMP | Comes out of `scripts/text_to_bmp.py` |
| [result/1_acorn.png](result/1_acorn.png) | The acorn at 16 times its size | Comes out of `scripts/text_to_bmp.py` |
| [result/2_light.png](result/2_light.png) | The pixels with RGB 245, 245, 245 in red | Comes out of `scripts/light_pixels.py` |
| [result/3_base.png](result/3_base.png) | The 2023 variant with a red marker | Comes out of `scripts/life_42.py` |
| [result/3_mask.png](result/3_mask.png) | White cells on a black field, 42 by 42 | Comes out of `scripts/life_42.py` |
| [result/3_life.png](result/3_life.png) | The seven starting cells and generation 42 | Comes out of `scripts/life_42.py` |
| [result/4_inverted.png](result/4_inverted.png) | The letters at the original size | Comes out of `scripts/life_42.py` |
| [result/4_detail.png](result/4_detail.png) | The two lines enlarged | Comes out of `scripts/life_42.py` |
| [result/members/2019-04-14_Algorythm_output.bmp](result/members/2019-04-14_Algorythm_output.bmp) | The first BMP | Original by Algorythm, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041) |
| [result/members/2019-04-14_TranceFormation_output.bmp](result/members/2019-04-14_TranceFormation_output.bmp) | A second reading of the bytes | Original by TranceFormation, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173) |
| [result/members/2019-04-15_Rozza_img4.bmp](result/members/2019-04-15_Rozza_img4.bmp) | The grey acorn | Original by Rozza, [15 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054) |
| [result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png](result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png) | The damaged pixels in blue | Original by an unnamed participant, [15 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052) |
| [result/members/2021-06-10_4987372_unknown.png](result/members/2021-06-10_4987372_unknown.png) | The live cells in generation 42 | Original by 4987372, [10 June 2021](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796) |
| [result/members/2023-01-26_DarkMatter_before_image.png](result/members/2023-01-26_DarkMatter_before_image.png) | Before inversion | Original by DarkMatter, [26 January 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897) |
| [result/members/2023-01-26_DarkMatter_after_image.png](result/members/2023-01-26_DarkMatter_after_image.png) | After inversion | Original by DarkMatter, [26 January 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315) |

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
| [Acorn in the Game of Life](https://playgameoflife.com/lexicon/acorn) |  | 4987372 linked to the starting pattern. |
| [Mathematica](https://www.wolfram.com/mathematica/) |  | DarkMatter showed how to read the bytes. |
| [GraphicsGale](https://graphicsgale.com/) |  | A player used it to combine pictures. |
| [GIMP](https://www.gimp.org/) |  | Select the grey pixels and compare two layers. |

</div>

<!-- /links -->
