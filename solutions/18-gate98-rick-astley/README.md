<div align="center">

# Rick Astley in the noise from gate/98

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

The six colors in folder 12 reveal a path. Another part of the same picture shows a person. You can compare the red channel, the portrait and the later color correction.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=rick-astley-gate-98-picture)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Place [folder 12](../12-gate98-six-layers) beside this folder. Both use the same [gate98.png](../12-gate98-six-layers/materials/gate98.png). Count from zero at the upper left.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `18-gate98-rick-astley` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/values_200_207.py

Compare `out` with [the results](result). If the PNG is elsewhere, add its path in quotes. The script checks the full red and color pictures before the hue correction.

**Eight more images.** To reproduce the two RGB planes by <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa**, 25 April 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987)), add `--sheets` to the command. The same option restores the six charts by <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** from 27 April 2026. The detail charts ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540)) use 4 × 4 squares. The full charts ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785)) use 8 × 8 squares. The script checks the pixels against the original images and saves the files in `out/sheets`.

<div align="center">

## What is given

</div>

On 25 April 2026, <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** noticed a silhouette near the center ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810)). Use horizontal rows 1025 to 2048 when counting from one. These are rows 1024 to 2047 in the script.

<div align="center">

## Step by step

</div>

### 1. Inspect two bits of red

<img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** suggested a Rickroll on 25 April 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987)). Indruna named Rick Astley the next day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497797707753062410)). Open the two files ending in `R_bitplane_1.png` and `R_bitplane_2.png`. For each red value, divide by 2 or 4 and discard the fraction. Odd gives white. Even gives black. The script compares both full planes with the files from Kappa.

<p align="center">
<img src="result/1_planes.png" width="760" alt="Red bits 1 and 2">
</p>

### 2. Count values in one square

On 27 April 2026, <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** separated the three channels ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540)) and showed a 4 × 4 count ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035)). In GIMP use the Color Picker without averaging. Start at column 900, row 1356. Read 16 red values across four rows. Keep only 200 to 207. The most frequent value wins. For a tie use the first one in reading order. An empty square gives black. Here 202 appears five times.

<p align="center">
<img src="result/2_square.png" width="760" alt="Five samples of 202">
</p>

### 3. Combine the channels

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** assigned brightness 8/8 to 200 and 1/8 to 207 on 27 April 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886)). Subtract the value from 208 and divide by 8. Multiply by 255 and round. Here the result is 191. Repeat for green and blue. The script combines the channels and compares every pixel with the color picture ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498134297209733151)).

<p align="center">
<img src="result/3_channels.png" width="760" alt="Three channel crops">
</p>

### 4. Check the colors

On 27 April 2026, <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** identified the shot at 2:21 in Never Gonna Give You Up ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498421988899946726)) and rotated the hue ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498446592938741860)). The post omits a change of scale. To match the second picture, give 200 a value of 1/8 and 207 a value of 8/8. Keep absent values at zero. For each channel subtract its value from the sum of the highest and lowest channels. Round only at the end. Of 393,216 channel values, 1,914 differ by one. The diagram shows the center before and after the change.

<p align="center">
<img src="result/4_hue.png" width="760" alt="The two scales and the change in hue">
</p>

<div align="center">

## The comparison in December

</div>

On 24 December 2026, <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** compared a separate estimate from the noise with the April picture. This is the saved estimate. The script above repeats the April method only.

<p align="center">
<img src="result/december.png" width="760" alt="December estimate by Kappa">
</p>

<div align="center">

## What did not work

</div>

On 26 April 2026, <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** doubted the identification because the shoulder looked different ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498023934019375344)). The first scale also gave the jacket the wrong color.

<div align="center">

## Open questions

</div>

Why does the person also appear at 60? <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** asked on 27 April 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498387674350751986)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** replied that the image occurs at several values and 200 to 207 gave a clear result ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498388347368771604)). On 8 May, <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** asked if the name or subtitles gave a clue ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1502119355629043762)). **BigDusty** doubted it ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1502132402003382313)). The saved discussions give no confirmed answer.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 26 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/levels.txt](materials/levels.txt) | Brightness in eighths | Rebuilt for this map after DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886) |
| [tools/members/2026-04-27_DarkMatter_selection.png](tools/members/2026-04-27_DarkMatter_selection.png) | Calculation in Mathematica | Original by DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035) |
| [scripts/values_200_207.py](scripts/values_200_207.py) | Count values and rotate hue | Rebuilt for this map after Kappa and DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035) |
| [result/1_planes.png](result/1_planes.png) | Red bits 1 and 2 | Comes out of `scripts/values_200_207.py` |
| [result/2_square.png](result/2_square.png) | Five samples of 202 | Comes out of `scripts/values_200_207.py` |
| [result/3_channels.png](result/3_channels.png) | Three channel crops | Comes out of `scripts/values_200_207.py` |
| [result/4_hue.png](result/4_hue.png) | The two scales and the change in hue | Comes out of `scripts/values_200_207.py` |
| [result/red.png](result/red.png) | Red | Comes out of `scripts/values_200_207.py` |
| [result/green.png](result/green.png) | Green | Comes out of `scripts/values_200_207.py` |
| [result/blue.png](result/blue.png) | Blue | Comes out of `scripts/values_200_207.py` |
| [result/combined.png](result/combined.png) | Three channels together | Comes out of `scripts/values_200_207.py` |
| [result/turned.png](result/turned.png) | Corrected colors | Comes out of `scripts/values_200_207.py` |
| [result/counts.txt](result/counts.txt) | Comparison with April | Comes out of `scripts/values_200_207.py` |
| [result/december.png](result/december.png) | December estimate by Kappa | Made for this map |
| [result/members/2026-04-25_Kappa_bitplane_G_b0.png](result/members/2026-04-25_Kappa_bitplane_G_b0.png) | G · 0 | Original by Kappa, [25 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987) |
| [result/members/2026-04-25_Kappa_bitplane_G_b2.png](result/members/2026-04-25_Kappa_bitplane_G_b2.png) | G · 2 | Original by Kappa, [25 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987) |
| [result/members/2026-04-25_Kappa_png_R_bitplane_1.png](result/members/2026-04-25_Kappa_png_R_bitplane_1.png) | R · 1 | Original by Kappa, [25 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810) |
| [result/members/2026-04-25_Kappa_png_R_bitplane_2.png](result/members/2026-04-25_Kappa_png_R_bitplane_2.png) | R · 2 | Original by Kappa, [25 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810) |
| [result/members/2026-04-27_DarkMatter_200to207.png](result/members/2026-04-27_DarkMatter_200to207.png) | RGB · 200...207 | Original by DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498134297209733151) |
| [result/members/2026-04-27_DarkMatter_red200to207.png](result/members/2026-04-27_DarkMatter_red200to207.png) | R · 200...207 | Original by DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886) |
| [result/members/2026-04-27_DarkMatter_rick_hue_inverted.png](result/members/2026-04-27_DarkMatter_rick_hue_inverted.png) | Hue correction | Original by DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498446592938741860) |
| [materials/headings/detail.png](materials/headings/detail.png) | Column labels · RGB · 1/4 | Rebuilt for this map after DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540) |
| [materials/headings/blue.png](materials/headings/blue.png) | Column labels · B · 1/8 | Rebuilt for this map after DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/headings/green.png](materials/headings/green.png) | Column labels · G · 1/8 | Rebuilt for this map after DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/headings/red.png](materials/headings/red.png) | Column labels · R · 1/8 | Rebuilt for this map after DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/sheets.json](materials/sheets.json) | Checksums for eight original images | Made for this map |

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
| [Mathematica](https://www.wolfram.com/mathematica/) | Wolfram | DarkMatter used this program for the calculation. |
| [GIMP](https://www.gimp.org/) |  | Use the menus in the manual steps. |

</div>

<!-- /links -->
