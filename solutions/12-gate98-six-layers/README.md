<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Six layers and a path in the gate/98 picture

</div>

Six Switch codes select six colors in the noise from gate/98. Each color gives part of a letter. After the players read the text, they found a second picture in the dots.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=six-hidden-colour-layers"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Use Photoshop or open the saved layers in GIMP. Count pixels from zero at the upper left. Work on a copy.

**With Python 3.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a><br>Open PowerShell in `12-gate98-six-layers` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/six_layers.py

Compare `out` with the results. Read `2_address.png` by eye. The script checks seven grids and all 2,304 cells of the small picture.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 13 April 2019, <img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="Avatar of SSSZmeY">&nbsp;**SSSZmeY** posted the path to this picture. <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** saw different dark shades. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** marked pure black in white. Open `materials/gate98.png` at 2048 × 4096. The six lines in `colours.txt` come from the Switch puzzle in folder 07.<br>13 April 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, SSSZmeY"></a><br>13 April 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/566769525563850813"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, TranceFormation"></a><br>13 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566774079198330881"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Isolate each color

On 14 April 2019, <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** used Select → Color Range. <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar of gsBASE">&nbsp;**gsBASE** suggested the Switch colors. Rozza wrote the six codes. In Photoshop set the foreground to `#020206`. Use Color Range with Sampled Colors and Fuzziness 0. Copy the selection to a new layer. Repeat from the original for each code. The script keeps exact RGB matches. Below, each panel shows only the area with letters.<br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566780848020389888"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a><br>14 April 2019, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/566787714188312587"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, gsBASE"></a><br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a>

<p align="center">
<img src="result/1_colours.png" width="760" alt="Letter fragments">
</p>

For the original layers, open the eight PNG files from <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright**’s Codes.psd of 14 April 2019. The file list gives the position of each layer’s upper left corner on a 4096 × 8192 canvas. The three pairs of digits in the names give blue, green and red in that order.<br><code>layers</code> <a href="result/layers"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the eight PNG files · result/layers"></a><br>14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a>

The six numbered layers match the PNGs in an unsigned Discord message from 14 April 2019.<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a>

### 2. Align the circles

On 14 April 2019, <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** matched the circles and showed the result. For a precise repeat, use these points measured for this map. Each pair gives the column and row in the original. Move all six points to the same place.<br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566797180032122883"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a><br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566796503092559875"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a>

`020206 (1204,1777)`, `030101 (68,60)`, `030303 (66,875)`, `050105 (51,1660)`, `010401 (1081,81)`, `030300 (1157,811)`.

For the script’s crop, start 45 pixels left and 757 down from this point. Select 887 × 114 pixels. The diagram expands each dot to 3 × 3 for legibility.

<p align="center">
<img src="result/2_address.png" width="760" alt="Two lines in six colors">
</p>

### 3. Read across the line break

On 14 April 2019, <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** read the text and suggested lowercase `sys`. Read `REPO/SYS/ACTIVATE_SHUTDOWN_PROT` followed by `OCOL/PROT6y723g90ty9r80234`. Join `PROT` and `OCOL`. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** confirmed the path that day. The last part keeps its case. The script copies this reading into `alignment.txt`.<br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566796690384748554"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a><br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566801621208530944"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a><br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566801809272995844"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## How the dots made a grid

</div>

On 14 April 2019, <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** saw a spacing of 16 pixels. <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** took every 16th pixel. Start at each pair below. Count 16 pixels to the right and down between samples. The script selects the most populated grid for each color. For the manual check, open the 128 × 256 grids in `result/members`. Their names give blue, green, red in that order. For example, `060202` means RGB `020206`. The post used 30 times each value. Black appears white.<br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566859289361252375"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a><br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566878534539280404"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a><br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/566906662234095618"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a><br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095069728047105"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a>

<p align="center">
<img src="result/3_grids.png" width="760" alt="Seven starting points">
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Six squares of 48 × 48

</div>

A post on 14 April 2019 shows the six layers together. The author compared the shape to a planet. A post on 15 April names GraphicsGale. In GIMP select 48 × 48 pixels at `left, top` in `alignment.txt` for each grid except black. Paste as layers in a new 48 × 48 image. Use Lighten only. We measured the corners from the finished picture. The script checks that all 1,660 colored dots occupy different cells.<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a><br>15 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/567488016244015120"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Discord message without a name"></a>

<p align="center">
<img src="result/4_planet.png" width="760" alt="Six squares together">
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Check the black grid

</div>

The black grid appeared on 14 April 2019. Take a square from column 4, row 3. On this map, 1,540 cells match five colors. The two extra cells are at `(3,0)` and `(14,0)`. The 120 red dots are absent. Compare the three panels below.<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a>

<p align="center">
<img src="result/5_black.png" width="760" alt="Black, red and all six colors">
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

On 14 April 2019, benrt tried the file as audio in Audacity. This did not reveal the letters.<br>14 April 2019, benrt <a href="https://discord.com/channels/460626942190813184/461275582970462209/566791273781002240"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, benrt"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Where does each grid start? <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** asked on 14 April 2019 and posted the six pairs later that day. Another post linked each pair to its color. On 15 April, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** asked which 48 × 48 picture the group meant. The picture is in the post from 14 April.<br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566878628898537490"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a><br>14 April 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566883716723638303"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Algorythm"></a><br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/566933400100012032"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a><br>15 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/567244578751774733"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Pitch Bright"></a><br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 44 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>gate98.png</code> <a href="materials/gate98.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/gate98.png"></a><br>Noise from gate/98<br>Original · 13 April 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, SSSZmeY"></a> |
| <code>materials/<wbr>colours.txt</code> <a href="materials/colours.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/colours.txt"></a><br>Switch codes<br>Rebuilt for this map after Rozza<br>14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a> |
| <code>scripts/<wbr>six_<wbr>layers.py</code> <a href="scripts/six_layers.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/six_layers.py"></a><br>Separate and align the layers<br>Rebuilt for this map after Rozza, gsBASE, Algorythm and an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>1_<wbr>colours.png</code> <a href="result/1_colours.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_colours.png"></a><br>Letter fragments<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>2_<wbr>address.png</code> <a href="result/2_address.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_address.png"></a><br>Two lines in six colors<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>3_<wbr>grids.png</code> <a href="result/3_grids.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_grids.png"></a><br>Seven starting points<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>4_<wbr>planet.png</code> <a href="result/4_planet.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_planet.png"></a><br>Six squares together<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>5_<wbr>black.png</code> <a href="result/5_black.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/5_black.png"></a><br>Black, red and all six colors<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>alignment.txt</code> <a href="result/alignment.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/alignment.txt"></a><br>Offsets and counts<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>planet.png</code> <a href="result/planet.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/planet.png"></a><br>48 × 48<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>020206.png</code> <a href="result/grid_020206.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/grid_020206.png"></a><br>RGB 020206 · 128 × 256<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>030101.png</code> <a href="result/grid_030101.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/grid_030101.png"></a><br>RGB 030101 · 128 × 256<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>030303.png</code> <a href="result/grid_030303.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/grid_030303.png"></a><br>RGB 030303 · 128 × 256<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>050105.png</code> <a href="result/grid_050105.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/grid_050105.png"></a><br>RGB 050105 · 128 × 256<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>010401.png</code> <a href="result/grid_010401.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/grid_010401.png"></a><br>RGB 010401 · 128 × 256<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>030300.png</code> <a href="result/grid_030300.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/grid_030300.png"></a><br>RGB 030300 · 128 × 256<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>000000.png</code> <a href="result/grid_000000.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/grid_000000.png"></a><br>RGB 000000 · 128 × 256<br>Comes out of `scripts/six_layers.py` |
| <code>result/<wbr>layers/<wbr>merged-inverted.png</code> <a href="result/layers/merged-inverted.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/merged-inverted.png"></a><br>Codes Group Merged and Inverted · (0, 0)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>white.png</code> <a href="result/layers/white.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/white.png"></a><br>White background · (0, 0)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>010401.png</code> <a href="result/layers/010401.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/010401.png"></a><br>Layer 010401 · (678, 2194)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>050105.png</code> <a href="result/layers/050105.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/050105.png"></a><br>Layer 050105 · (1705, 613)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>000303.png</code> <a href="result/layers/000303.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/000303.png"></a><br>Layer 000303 · (602, 1464)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>060202.png</code> <a href="result/layers/060202.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/060202.png"></a><br>Layer 060202 · (568, 496)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>030303.png</code> <a href="result/layers/030303.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/030303.png"></a><br>Layer 030303 · (1709, 1400)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>010103.png</code> <a href="result/layers/010103.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/layers/010103.png"></a><br>Layer 010103 · (1707, 2215)<br>Original · 14 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Pitch Bright"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>1.png</code> <a href="result/members/2019-04-14_Rozza_1.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_Rozza_1.png"></a><br>Layer 1<br>Original · 14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>2.png</code> <a href="result/members/2019-04-14_Rozza_2.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_Rozza_2.png"></a><br>Layer 2<br>Original · 14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>3.png</code> <a href="result/members/2019-04-14_Rozza_3.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_Rozza_3.png"></a><br>Layer 3<br>Original · 14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>4.png</code> <a href="result/members/2019-04-14_Rozza_4.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_Rozza_4.png"></a><br>Layer 4<br>Original · 14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>5.png</code> <a href="result/members/2019-04-14_Rozza_5.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_Rozza_5.png"></a><br>Layer 5<br>Original · 14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>6.png</code> <a href="result/members/2019-04-14_Rozza_6.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_Rozza_6.png"></a><br>Layer 6<br>Original · 14 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>out2_<wbr>000000.png</code> <a href="result/members/2019-04-14_deleted-account_out2_000000.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_out2_000000.png"></a><br>BGR 000000 · 2048 × 4096<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>000000.png</code> <a href="result/members/2019-04-14_deleted-account_000000.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_000000.png"></a><br>BGR 000000 · 128 × 256<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>000303.png</code> <a href="result/members/2019-04-14_deleted-account_000303.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_000303.png"></a><br>BGR 000303 · 128 × 256<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094768832741377"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>010103.png</code> <a href="result/members/2019-04-14_deleted-account_010103.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_010103.png"></a><br>BGR 010103 · 128 × 256<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094781310664742"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>010401.png</code> <a href="result/members/2019-04-14_deleted-account_010401.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_010401.png"></a><br>BGR 010401 · 128 × 256<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094788810342402"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>030303.png</code> <a href="result/members/2019-04-14_deleted-account_030303.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_030303.png"></a><br>BGR 030303 · 128 × 256<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094792836612158"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>050105.png</code> <a href="result/members/2019-04-14_deleted-account_050105.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_050105.png"></a><br>BGR 050105 · 128 × 256<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094796179472395"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>060202.png</code> <a href="result/members/2019-04-14_deleted-account_060202.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_060202.png"></a><br>BGR 060202 · 128 × 256<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094799065153579"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>planet.png</code> <a href="result/members/2019-04-14_deleted-account_planet.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2019-04-14_deleted-account_planet.png"></a><br>Published composite<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-13_<wbr>thingy_<wbr>bytes.py.txt</code> <a href="tools/members/2019-04-13_thingy_bytes.py.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2019-04-13_thingy_bytes.py.txt"></a><br>Byte values<br>Original · 13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566741984186990603"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-14_<wbr>thingy_<wbr>rgb.py.txt</code> <a href="tools/members/2019-04-14_thingy_rgb.py.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2019-04-14_thingy_rgb.py.txt"></a><br>RGB<br>Original · 14 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566877919629017135"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, thingy"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>bgr.py.txt</code> <a href="tools/members/2019-04-14_deleted-account_bgr.py.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2019-04-14_deleted-account_bgr.py.txt"></a><br>BGR<br>Original by an unnamed participant<br>14 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/566911720275312641"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Discord message without a name"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-15_<wbr>deleted-account_<wbr>contrast.py.txt</code> <a href="tools/members/2019-04-15_deleted-account_contrast.py.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2019-04-15_deleted-account_contrast.py.txt"></a><br>Contrast<br>Original by an unnamed participant<br>15 April 2019, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/567490943574474764"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 April 2019, Discord message without a name"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · GIMP"></a><br>Use the menus in the manual steps. |
| **GraphicsGale** <a href="https://graphicsgale.com/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · GraphicsGale"></a><br>A participant joined the layers here. |
| **Photoshop** <a href="https://www.adobe.com/products/photoshop.html"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Photoshop"></a><br>Rozza selected colors. Not tested here (HTTP 403). |
| **OpenCV** <a href="https://github.com/opencv/opencv-python"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · OpenCV"></a><br>thingy used this library. |
| **Audacity** <a href="https://www.audacityteam.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Audacity"></a><br>benrt tried the image as audio. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
