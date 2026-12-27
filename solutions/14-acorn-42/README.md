<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The acorn with the number 42 in a text fragment

</div>

On the page `saf_dat_col`, three characters led players to a picture. They read `42` on an acorn. Use the saved fragment to see how the number helped them read two lines of letters.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=restored-picture-42-42"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Two ways to see the letters

</div>

**By hand.** Use a hex editor such as HxD to change individual bytes. Use GIMP to enlarge the picture and work with layers. To start with the picture, go to step 2.

**With Python 3 and Pillow.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

Open PowerShell in `14-acorn-42` and run the commands.

    python -m pip install Pillow
    python scripts/text_to_bmp.py
    python scripts/light_pixels.py
    python scripts/life_42.py

Compare the files in `out` with the results.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a><br>
The scripts work offline.

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 14 April 2019 thingy2 pointed to the page. Its text reminded <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar of gsBASE">&nbsp;**gsBASE** of a picture opened as text. <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** noticed a different stretch between rows of slashes.<br>14 April 2019, thingy2 <a href="https://discord.com/channels/460626942190813184/461275582970462209/567001702725713965"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, thingy2"></a><br>14 April 2019, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/567003098988412939"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, gsBASE"></a><br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567027211454906378"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a>

Use a copy of Rozza’s fragment from 15 April 2019. Look for `BM8` at the start. Count bytes from zero. A pair of hexadecimal digits stands for one byte.<br>15 April 2019, Rozza · <code>2019-04-15_<wbr>Rozza_<wbr>image_<wbr>data.txt</code> <a href="materials/members/2019-04-15_Rozza_image_data.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · Rozza’s fragment · materials/members/2019-04-15_Rozza_image_data.txt"></a><br>15 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Turn BM8 into a picture

On 14 April 2019 <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar of LukeFZ">&nbsp;**LukeFZ** recognised the start of a BMP image. <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** predicted 42 by 42 pixels and posted a first picture. <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** posted another version. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** recognised an acorn.<br>14 April 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567030446966177804"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, LukeFZ"></a><br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567083290096304138"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a><br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a><br>14 April 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, TranceFormation"></a><br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567114131271057418"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a>

On 15 April Rozza mentioned a hex editor and showed the grey picture. A Discord message without a name reads `42`. Rozza traced the extra bytes to Windows line breaks. Algorythm changed spaces only in the header and kept three pairs together.<br>15 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567160545954758686"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Rozza"></a><br>15 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Rozza"></a><br>15 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/567185803176837131"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Discord message without a name"></a><br>15 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567203984696410163"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Rozza"></a><br>15 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Algorythm"></a><br>15 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567214192575119370"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Algorythm"></a>

**By hand in HxD.** These edits reproduce the BMP from Algorythm.<br>15 April 2019, Algorythm · <code>2019-04-15_<wbr>Algorythm_<wbr>image_<wbr>data_<wbr>fixed.bmp</code> <a href="materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · BMP from Algorythm · materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"></a><br>15 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Algorythm"></a>

1. Open the 5537-byte copy. Press Ctrl+R, select Hex-values and replace all 108 instances of `0D 0A` with `0A`.
2. Select offsets `00` to `35` inclusive in hexadecimal. Replace `20` with `00` only in this selection. Expect 38 replacements.
3. Press Ctrl+G and go to hexadecimal offset `E07` (3591). Select three bytes, `0A 0A 0A`. Replace them with `0D 0A 0D 0A 0D 0A`.
4. Save as `acorn.bmp`. Check the size, 5432 bytes. Open the file in GIMP and zoom to 1600%.

**With the script.** `text_to_bmp.py` leaves 542 spaces after the header. All 5432 bytes match the original post. The copy in this folder has the same pixels. Its header and row padding changed when we removed metadata.

<p align="center">
<img src="result/1_acorn.png" width="420" alt="A grey acorn, the number 42 and scattered dots">
</p>

### 2. Mark the light grey dots

On 15 April 2019 a Discord message without a name showed damaged pixels in blue. A second message without a name marked light grey dots in red and gave the reading `F O R _   C I P H E R`.<br>15 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Discord message without a name"></a><br>15 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Discord message without a name"></a>

**By hand.** Open the BMP in GIMP. Choose Tools → Selection Tools → By Color Select. Disable antialiasing and set Threshold to 0. Click pixel (5, 19) from the top left, counting from zero. Set the foreground to `ff0000`. Choose Edit → Fill with FG Color.

**With the script.** `light_pixels.py` marks only the 31 pixels with RGB values (245, 245, 245).

<p align="center">
<img src="result/2_light.png" width="420" alt="The 31 light grey pixels in red">
</p>

### 3. Run Acorn for 42 generations

On 10 June 2021 **4987372** identified Acorn, a starting pattern in Conway’s Game of Life. A Discord message without a name suggested generation 42. The pattern from 4987372 fitted the second acorn.<br>10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a><br>10 June 2021, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/852616367806873611"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, Discord message without a name"></a><br>10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a>

**By hand.** On squared paper copy these seven live cells (`#`). Leave 42 blank cells on each side. This is generation zero.

    .#.....
    ...#...
    ##..###

Count the eight neighbours of each cell, including diagonals. On a new sheet mark every cell with three live neighbours. Keep a live cell with two live neighbours as well. Leave the rest empty. Repeat for 42 generations. The 92 live cells fit in a rectangle 30 cells wide and 15 high.

**With the script.** `life_42.py` starts with the same seven cells and writes a mask. White marks a live cell. The next step explains its position.<br><code>3_<wbr>mask.png</code> <a href="result/3_mask.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · mask · result/3_mask.png"></a>

<p align="center">
<img src="result/3_life.png" width="640" alt="Seven cells at the start and 92 in generation 42">
</p>

### 4. Invert the pixels under the live cells

On 26 January 2023 <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** marked one missing pixel in red. Inverting the pixels under generation 42 revealed `FO` and `CIPHER`. Use the 2023 version here. The mask covers 31 light dots in this version and 29 in the 2019 BMP.<br>26 January 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 January 2023, DarkMatter"></a><br>26 January 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 January 2023, DarkMatter"></a>

**By hand.** Use the 2023 picture or make it from DarkMatter’s bytes of 13 February 2023.<br><code>3_<wbr>base.png</code> <a href="result/3_base.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · 2023 picture · result/3_base.png"></a><br>13 February 2023, DarkMatter · <code>2023-02-13_<wbr>DarkMatter_<wbr>4_<wbr>bmp_<wbr>fixed.txt</code> <a href="materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · DarkMatter’s bytes · materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"></a><br>13 February 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 February 2023, DarkMatter"></a>

1. For the second option open a copy in HxD. Insert `00 00 FF` before byte 3493 in decimal. Save as BMP. This places the marker at (37, 15), as in DarkMatter’s picture. The original position is uncertain.
2. In GIMP open the 42 by 42 picture. Choose File → Open as Layers and select `3_mask.png`. The bounds of the white cells start two pixels from the left and 13 from the top.
3. Set the top layer to Difference (legacy), opacity 100%. White replaces each channel value `v` with `255 − v`. Black leaves the pixel unchanged.

**With the script.** `life_42.py` tests all 364 placements of the rectangle. Only (2, 13) covers all 31 light dots. The script inverts 92 pixels.

<p align="center">
<img src="result/4_detail.png" width="420" alt="FO on the first line, CIPHER below and a red marker on the right">
</p>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

- On 14 April 2019 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** traced errors to copying the displayed text instead of its source.<br>14 April 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567118532568023050"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, TranceFormation"></a>
- On 15 April 2019 <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** lost one pixel after shortening three consecutive line breaks.<br>15 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567214225710252043"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Later checks

</div>

On 5 July 2020 mixedracecouplegood placed different colours on separate GIMP layers.<br>5 July 2020, mixedracecouplegood <a href="https://discord.com/channels/460626942190813184/461275582970462209/729411806526701680"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 5 July 2020, mixedracecouplegood"></a>

On 26 January 2023 <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** described the conversion of UTF-8 to single bytes. On 4 February 2023 DarkMatter posted the UTF-8 fragment. The first script converts it to Windows-1252, keeping the bytes `81 8D 8F 9D`. The 5429 bytes match <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza**’s fragment after the first replacement. On 13 February DarkMatter compared that length with 5432 in the header. The difference is three bytes, one colour pixel.<br>26 January 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067959891953717370"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 January 2023, DarkMatter"></a><br>4 February 2023, DarkMatter · <code>2023-02-04_<wbr>DarkMatter_<wbr>4_<wbr>bmp.txt</code> <a href="materials/members/2023-02-04_DarkMatter_4_bmp.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · UTF-8 fragment · materials/members/2023-02-04_DarkMatter_4_bmp.txt"></a><br>4 February 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 4 February 2023, DarkMatter"></a><br>13 February 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829445015289888"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 February 2023, DarkMatter"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

On 17 April 2019 <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** asked why the new acorn carried 42. The match from **4987372** on 10 June 2021 gives that number a use. On 26 June 2021 PitchBright reported the reading `LIFE DETECTED` for the first acorn. That post gives no reading for 42.<br>17 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/568190205929062405"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 17 April 2019, Rozza"></a><br>10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a><br>26 June 2021, PitchBright <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3046104336675238049"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 26 June 2021, PitchBright"></a>

On 25 June 2021 <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Avatar of Santi">&nbsp;**Santi** favoured `FORD CIPHER`. Twinysam asked whether players had guessed it. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** called it their shared reading. The image leaves the end of the first word unclear. The messages give no confirmed use for the words.<br>25 June 2021, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/857824267743657994"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, Santi"></a><br>25 June 2021, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/857841215688802354"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, twinysam"></a><br>25 June 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857841714419728386"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2021, Pitch Bright"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 23 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>members/<wbr>2019-04-15_<wbr>Rozza_<wbr>image_<wbr>data.txt</code> <a href="materials/members/2019-04-15_Rozza_image_data.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2019-04-15_Rozza_image_data.txt"></a><br>The fragment with 108 pairs of line break bytes<br>Original · 15 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Rozza"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-15_<wbr>Algorythm_<wbr>image_<wbr>data_<wbr>fixed.bmp</code> <a href="materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"></a><br>The reference BMP with the same pixels after removal of metadata<br>Original · 15 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Algorythm"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-14_<wbr>TranceFormation_<wbr>hello.c.txt</code> <a href="materials/members/2019-04-14_TranceFormation_hello.c.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2019-04-14_TranceFormation_hello.c.txt"></a><br>An early C program as text<br>Original · 14 April 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567099244855689237"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, TranceFormation"></a> |
| <code>materials/<wbr>members/<wbr>2023-02-04_<wbr>DarkMatter_<wbr>4_<wbr>bmp.txt</code> <a href="materials/members/2023-02-04_DarkMatter_4_bmp.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2023-02-04_DarkMatter_4_bmp.txt"></a><br>The BM8 fragment in UTF-8<br>Original · 4 February 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 4 February 2023, DarkMatter"></a> |
| <code>materials/<wbr>members/<wbr>2023-02-13_<wbr>DarkMatter_<wbr>4_<wbr>bmp_<wbr>fixed.txt</code> <a href="materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"></a><br>The 5429 bytes before the red marker<br>Original · 13 February 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 February 2023, DarkMatter"></a> |
| <code>scripts/<wbr>text_<wbr>to_<wbr>bmp.py</code> <a href="scripts/text_to_bmp.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/text_to_bmp.py"></a><br>Build the BMP and compare its pixels<br>Rebuilt for this map after LukeFZ, Rozza, Algorythm and DarkMatter<br>15 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Algorythm"></a> |
| <code>scripts/<wbr>light_<wbr>pixels.py</code> <a href="scripts/light_pixels.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/light_pixels.py"></a><br>Mark 31 light grey pixels in red<br>Rebuilt for this map after an unnamed participant<br>15 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Discord message without a name"></a> |
| <code>scripts/<wbr>life_<wbr>42.py</code> <a href="scripts/life_42.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/life_42.py"></a><br>Find the position of generation 42 and invert its pixels<br>Rebuilt for this map after 4987372 and DarkMatter<br>26 January 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 January 2023, DarkMatter"></a> |
| <code>result/<wbr>1_<wbr>acorn.bmp</code> <a href="result/1_acorn.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_acorn.bmp"></a><br>The 5432 bytes of the 2019 BMP<br>Comes out of `scripts/text_to_bmp.py` |
| <code>result/<wbr>1_<wbr>acorn.png</code> <a href="result/1_acorn.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_acorn.png"></a><br>The acorn at 16 times its size<br>Comes out of `scripts/text_to_bmp.py` |
| <code>result/<wbr>2_<wbr>light.png</code> <a href="result/2_light.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_light.png"></a><br>The pixels with RGB 245, 245, 245 in red<br>Comes out of `scripts/light_pixels.py` |
| <code>result/<wbr>3_<wbr>base.png</code> <a href="result/3_base.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_base.png"></a><br>The 2023 variant with a red marker<br>Comes out of `scripts/life_42.py` |
| <code>result/<wbr>3_<wbr>mask.png</code> <a href="result/3_mask.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_mask.png"></a><br>White cells on a black field, 42 by 42<br>Comes out of `scripts/life_42.py` |
| <code>result/<wbr>3_<wbr>life.png</code> <a href="result/3_life.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_life.png"></a><br>The seven starting cells and generation 42<br>Comes out of `scripts/life_42.py` |
| <code>result/<wbr>4_<wbr>inverted.png</code> <a href="result/4_inverted.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_inverted.png"></a><br>The letters at the original size<br>Comes out of `scripts/life_42.py` |
| <code>result/<wbr>4_<wbr>detail.png</code> <a href="result/4_detail.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_detail.png"></a><br>The two lines enlarged<br>Comes out of `scripts/life_42.py` |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Algorythm_<wbr>output.bmp</code> <a href="result/members/2019-04-14_Algorythm_output.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_Algorythm_output.bmp"></a><br>The first BMP<br>Original · 14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>TranceFormation_<wbr>output.bmp</code> <a href="result/members/2019-04-14_TranceFormation_output.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_TranceFormation_output.bmp"></a><br>A second reading of the bytes<br>Original · 14 April 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, TranceFormation"></a> |
| <code>result/<wbr>members/<wbr>2019-04-15_<wbr>Rozza_<wbr>img4.bmp</code> <a href="result/members/2019-04-15_Rozza_img4.bmp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-15_Rozza_img4.bmp"></a><br>The grey acorn<br>Original · 15 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-15_<wbr>deleted-account_<wbr>Gale_<wbr>2019-04-15_<wbr>14-44-31.png</code> <a href="result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png"></a><br>The damaged pixels in blue<br>Original by an unnamed participant<br>15 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>unknown.png</code> <a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2021-06-10_4987372_unknown.png"></a><br>The live cells in generation 42<br>Original · 10 June 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 10 June 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2023-01-26_<wbr>DarkMatter_<wbr>before_<wbr>image.png</code> <a href="result/members/2023-01-26_DarkMatter_before_image.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2023-01-26_DarkMatter_before_image.png"></a><br>Before inversion<br>Original · 26 January 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 January 2023, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2023-01-26_<wbr>DarkMatter_<wbr>after_<wbr>image.png</code> <a href="result/members/2023-01-26_DarkMatter_after_image.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2023-01-26_DarkMatter_after_image.png"></a><br>After inversion<br>Original · 26 January 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 January 2023, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **Acorn in the Game of Life** <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Acorn in the Game of Life"></a><br>4987372 linked to the starting pattern. |
| **Mathematica** <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Mathematica"></a><br>DarkMatter showed how to read the bytes. |
| **GraphicsGale** <a href="https://graphicsgale.com/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · GraphicsGale"></a><br>A player used it to combine pictures. |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · GIMP"></a><br>Select the grey pixels and compare two layers. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
