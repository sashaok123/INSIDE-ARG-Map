<div align="center">

# Six layers and a path in the gate/98 picture

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

Six Switch codes select six colors in the noise from gate/98. Each color gives part of a letter. After the players read the text, they found a second picture in the dots.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=six-hidden-colour-layers)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Use Photoshop or open the saved layers in GIMP. Count pixels from zero at the upper left. Work on a copy.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `12-gate98-six-layers` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/six_layers.py

Compare `out` with [the results](result). Read `2_address.png` by eye. The script checks seven grids and all 2,304 cells of the small picture.

<div align="center">

## What is given

</div>

On 13 April 2019, <img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**SSSZmeY** posted the path to this picture ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030)). <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** saw different dark shades ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566769525563850813)). <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** marked pure black in white ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566774079198330881)). Open `materials/gate98.png` at 2048 × 4096. The six lines in `colours.txt` come from the Switch puzzle in folder 07.

<div align="center">

## Step by step

</div>

### 1. Isolate each color

On 14 April 2019, <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** used Select → Color Range ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566780848020389888)). <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** suggested the Switch colors ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566787714188312587)). Rozza wrote the six codes ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528)). In Photoshop set the foreground to `#020206`. Use Color Range with Sampled Colors and Fuzziness 0. Copy the selection to a new layer. Repeat from the original for each code. The script keeps exact RGB matches. Below, each panel shows only the area with letters.

<p align="center">
<img src="result/1_colours.png" width="760" alt="Letter fragments">
</p>

For the original layers, open [the eight PNG files](result/layers) from <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**’s Codes.psd of 14 April 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376)). The file list gives the position of each layer’s upper left corner on a 4096 × 8192 canvas. The three pairs of digits in the names give blue, green and red in that order.

The six numbered layers match the PNGs in an unsigned Discord message from 14 April 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161)).

### 2. Align the circles

On 14 April 2019, <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** matched the circles ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566797180032122883)) and showed the result ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566796503092559875)). For a precise repeat, use these points measured for this map. Each pair gives the column and row in the original. Move all six points to the same place.

`020206 (1204,1777)`, `030101 (68,60)`, `030303 (66,875)`, `050105 (51,1660)`, `010401 (1081,81)`, `030300 (1157,811)`.

For the script’s crop, start 45 pixels left and 757 down from this point. Select 887 × 114 pixels. The diagram expands each dot to 3 × 3 for legibility.

<p align="center">
<img src="result/2_address.png" width="760" alt="Two lines in six colors">
</p>

### 3. Read across the line break

On 14 April 2019, <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** read the text ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566796690384748554)) and suggested lowercase `sys` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566801621208530944)). Read `REPO/SYS/ACTIVATE_SHUTDOWN_PROT` followed by `OCOL/PROT6y723g90ty9r80234`. Join `PROT` and `OCOL`. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** confirmed the path that day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566801809272995844)). The last part keeps its case. The script copies this reading into `alignment.txt`.

<div align="center">

## How the dots made a grid

</div>

On 14 April 2019, <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** saw a spacing of 16 pixels ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566859289361252375)). <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** took every 16th pixel ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566878534539280404)). Start at each pair below. Count 16 pixels to the right and down between samples. The script selects the most populated grid for each color. For the manual check, open the 128 × 256 grids in `result/members`. Their names give blue, green, red in that order ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566906662234095618)). For example, `060202` means RGB `020206`. The post used 30 times each value ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567095069728047105)). Black appears white.

<p align="center">
<img src="result/3_grids.png" width="760" alt="Seven starting points">
</p>

<div align="center">

## Six squares of 48 × 48

</div>

A post on 14 April 2019 shows the six layers together ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634)). The author compared the shape to a planet. A post on 15 April names GraphicsGale ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567488016244015120)). In GIMP select 48 × 48 pixels at `left, top` in `alignment.txt` for each grid except black. Paste as layers in a new 48 × 48 image. Use Lighten only. We measured the corners from the finished picture. The script checks that all 1,660 colored dots occupy different cells.

<p align="center">
<img src="result/4_planet.png" width="760" alt="Six squares together">
</p>

<div align="center">

## Check the black grid

</div>

The black grid appeared on 14 April 2019 ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774)). Take a square from column 4, row 3. On this map, 1,540 cells match five colors. The two extra cells are at `(3,0)` and `(14,0)`. The 120 red dots are absent. Compare the three panels below.

<p align="center">
<img src="result/5_black.png" width="760" alt="Black, red and all six colors">
</p>

<div align="center">

## What did not work

</div>

On 14 April 2019, benrt tried the file as audio in Audacity ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566791273781002240)). This did not reveal the letters.

<div align="center">

## Open questions

</div>

Where does each grid start? <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** asked on 14 April 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566878628898537490)) and posted the six pairs later that day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566883716723638303)). Another post linked each pair to its color ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566933400100012032)). On 15 April, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** asked which 48 × 48 picture the group meant ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567244578751774733)). The picture is in the post from 14 April ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634)).

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 44 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/gate98.png](materials/gate98.png) | Noise from gate/98 | Original by SSSZmeY, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030) |
| [materials/colours.txt](materials/colours.txt) | Switch codes | Rebuilt for this map after Rozza, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528) |
| [scripts/six_layers.py](scripts/six_layers.py) | Separate and align the layers | Rebuilt for this map after Rozza, gsBASE, Algorythm and an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774) |
| [result/1_colours.png](result/1_colours.png) | Letter fragments | Comes out of `scripts/six_layers.py` |
| [result/2_address.png](result/2_address.png) | Two lines in six colors | Comes out of `scripts/six_layers.py` |
| [result/3_grids.png](result/3_grids.png) | Seven starting points | Comes out of `scripts/six_layers.py` |
| [result/4_planet.png](result/4_planet.png) | Six squares together | Comes out of `scripts/six_layers.py` |
| [result/5_black.png](result/5_black.png) | Black, red and all six colors | Comes out of `scripts/six_layers.py` |
| [result/alignment.txt](result/alignment.txt) | Offsets and counts | Comes out of `scripts/six_layers.py` |
| [result/planet.png](result/planet.png) | 48 × 48 | Comes out of `scripts/six_layers.py` |
| [result/grid_020206.png](result/grid_020206.png) | RGB 020206 · 128 × 256 | Comes out of `scripts/six_layers.py` |
| [result/grid_030101.png](result/grid_030101.png) | RGB 030101 · 128 × 256 | Comes out of `scripts/six_layers.py` |
| [result/grid_030303.png](result/grid_030303.png) | RGB 030303 · 128 × 256 | Comes out of `scripts/six_layers.py` |
| [result/grid_050105.png](result/grid_050105.png) | RGB 050105 · 128 × 256 | Comes out of `scripts/six_layers.py` |
| [result/grid_010401.png](result/grid_010401.png) | RGB 010401 · 128 × 256 | Comes out of `scripts/six_layers.py` |
| [result/grid_030300.png](result/grid_030300.png) | RGB 030300 · 128 × 256 | Comes out of `scripts/six_layers.py` |
| [result/grid_000000.png](result/grid_000000.png) | RGB 000000 · 128 × 256 | Comes out of `scripts/six_layers.py` |
| [result/layers/merged-inverted.png](result/layers/merged-inverted.png) | Codes Group Merged and Inverted · (0, 0) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/white.png](result/layers/white.png) | White background · (0, 0) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/010401.png](result/layers/010401.png) | Layer 010401 · (678, 2194) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/050105.png](result/layers/050105.png) | Layer 050105 · (1705, 613) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/000303.png](result/layers/000303.png) | Layer 000303 · (602, 1464) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/060202.png](result/layers/060202.png) | Layer 060202 · (568, 496) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/030303.png](result/layers/030303.png) | Layer 030303 · (1709, 1400) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/010103.png](result/layers/010103.png) | Layer 010103 · (1707, 2215) | Original by Pitch Bright, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/members/2019-04-14_Rozza_1.png](result/members/2019-04-14_Rozza_1.png) | Layer 1 | Original by Rozza, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_2.png](result/members/2019-04-14_Rozza_2.png) | Layer 2 | Original by Rozza, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_3.png](result/members/2019-04-14_Rozza_3.png) | Layer 3 | Original by Rozza, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_4.png](result/members/2019-04-14_Rozza_4.png) | Layer 4 | Original by Rozza, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_5.png](result/members/2019-04-14_Rozza_5.png) | Layer 5 | Original by Rozza, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_6.png](result/members/2019-04-14_Rozza_6.png) | Layer 6 | Original by Rozza, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_deleted-account_out2_000000.png](result/members/2019-04-14_deleted-account_out2_000000.png) | BGR 000000 · 2048 × 4096 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161) |
| [result/members/2019-04-14_deleted-account_000000.png](result/members/2019-04-14_deleted-account_000000.png) | BGR 000000 · 128 × 256 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774) |
| [result/members/2019-04-14_deleted-account_000303.png](result/members/2019-04-14_deleted-account_000303.png) | BGR 000303 · 128 × 256 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094768832741377) |
| [result/members/2019-04-14_deleted-account_010103.png](result/members/2019-04-14_deleted-account_010103.png) | BGR 010103 · 128 × 256 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094781310664742) |
| [result/members/2019-04-14_deleted-account_010401.png](result/members/2019-04-14_deleted-account_010401.png) | BGR 010401 · 128 × 256 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094788810342402) |
| [result/members/2019-04-14_deleted-account_030303.png](result/members/2019-04-14_deleted-account_030303.png) | BGR 030303 · 128 × 256 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094792836612158) |
| [result/members/2019-04-14_deleted-account_050105.png](result/members/2019-04-14_deleted-account_050105.png) | BGR 050105 · 128 × 256 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094796179472395) |
| [result/members/2019-04-14_deleted-account_060202.png](result/members/2019-04-14_deleted-account_060202.png) | BGR 060202 · 128 × 256 | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094799065153579) |
| [result/members/2019-04-14_deleted-account_planet.png](result/members/2019-04-14_deleted-account_planet.png) | Published composite | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634) |
| [tools/members/2019-04-13_thingy_bytes.py.txt](tools/members/2019-04-13_thingy_bytes.py.txt) | Byte values | Original by thingy, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566741984186990603) |
| [tools/members/2019-04-14_thingy_rgb.py.txt](tools/members/2019-04-14_thingy_rgb.py.txt) | RGB | Original by thingy, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566877919629017135) |
| [tools/members/2019-04-14_deleted-account_bgr.py.txt](tools/members/2019-04-14_deleted-account_bgr.py.txt) | BGR | Original by an unnamed participant, [14 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566911720275312641) |
| [tools/members/2019-04-15_deleted-account_contrast.py.txt](tools/members/2019-04-15_deleted-account_contrast.py.txt) | Contrast | Original by an unnamed participant, [15 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/567490943574474764) |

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
| [GIMP](https://www.gimp.org/) |  | Use the menus in the manual steps. |
| [GraphicsGale](https://graphicsgale.com/) |  | A participant joined the layers here. |
| [Photoshop](https://www.adobe.com/products/photoshop.html) |  | Rozza selected colors. Not tested here (HTTP 403). |
| [OpenCV](https://github.com/opencv/opencv-python) | OpenCV | thingy used this library. |
| [Audacity](https://www.audacityteam.org/) |  | benrt tried the image as audio. |

</div>

<!-- /links -->
