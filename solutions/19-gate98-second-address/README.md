<div align="center">

# The same path appears twice in gate/98

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

In 2019 the group read a path from six colors in folder 12. In 2026 they found the first line again among the dark points below. The second line is almost entirely hidden.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=text-repo-sys-activate-shutdown-prot)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Place [folder 12](../12-gate98-six-layers) beside this folder. Both use the same [gate98.png](../12-gate98-six-layers/materials/gate98.png). Count from zero at the upper left.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `19-gate98-second-address` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/second_address.py

Compare `out` with [the results](result). You can also give the script the path to the PNG in quotes. Check the 1,409 × 537 crop. Read the letters yourself.

<div align="center">

## What is given

</div>

On 20 December 2025, <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** inverted the picture and kept the brightest points ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643)). On 25 April 2026, EropKol pointed to possible letters in the lower half ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151)). Open the original PNG. Use the JPG for comparison only.

<div align="center">

## Step by step

</div>

### 1. Keep a value of one

On 27 April 2026, **ripecentipede** kept only values of 1 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699)). In GIMP choose Colors → Components → Decompose → RGB. For each layer use Colors → Threshold with both limits at 1. A match becomes 255. Everything else becomes zero. Compose the layers in blue, green, red order. We found this order by comparing all 756,633 pixels in the published crop. The example starts at `(3,2972)`. The script checks that crop against `value1.png`.

<p align="center">
<img src="result/1_filter.png" width="760" alt="One color sample before and after the filter">
</p>

### 2. Reduce the height

On 27 April 2026, **ripecentipede** read the beginning ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498371498392551487)). <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** confirmed `REPO/SYS/ACTIVATE_SHU` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280)). To make the letters easier to see, crop the lower 2048 × 2048 pixels. In GIMP use Image → Scale Image. Unlink the dimensions and set the height to 512. Keep the width at 2048. Our script takes the maximum in each group of four vertical pixels. Interpolation in GIMP can give fainter dots. Inspect rows 212 to 369 of `lower.png`.

<p align="center">
<img src="result/2_quarter.png" width="760" alt="The row of letters">
</p>

### 3. Compare the reading

On 27 April 2026, <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** gave the whole first line and noted the dotted rule above it ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144)). Compare it with `2_address.png` in folder 12. For contrast we counted channel matches in 4 × 4 squares across rows 3060 to 3319. The lower caption gives the reading by DarkMatter. The script does not recognize letters.

<p align="center">
<img src="result/3_reading.png" width="760" alt="Dots and text">
</p>

<div align="center">

## What remains of the second line

</div>

On 27 April 2026, <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** looked just below the text ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498374644703432856)). On 24 December, a separate check for the map showed three strokes in the positions of `y`, `g` and `y`. Compare them with `OCOL/PROT6y723g90ty9r80234` in folder 12. The rest of that reading comes from 2019. The diagram below shows the separate check.

<p align="center">
<img src="result/december.png" width="760" alt="Three letter tails in December">
</p>

<div align="center">

## What did not work

</div>

The April crop did not give the whole second line. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** suggested that the band hid part of the path ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144)).

<div align="center">

## Open questions

</div>

Was this path new? Man asked on 27 April 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498379182898544763)). <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** linked the 2019 record that day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498379214011760942)). **AsinoEsel** had posted the path on Steam on 17 April 2019 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1679189548052448061)). The group had found another copy of the same text.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 14 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/window.txt](materials/window.txt) | Column, row, width and height | Rebuilt for this map after ripecentipede, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [scripts/second_address.py](scripts/second_address.py) | Filter and compare the dots | Rebuilt for this map after ripecentipede, EropKol and DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [result/1_filter.png](result/1_filter.png) | One color sample before and after the filter | Comes out of `scripts/second_address.py` |
| [result/window.png](result/window.png) | Published crop repeated | Comes out of `scripts/second_address.py` |
| [result/lower.png](result/lower.png) | Lower half at a quarter of the height | Comes out of `scripts/second_address.py` |
| [result/2_quarter.png](result/2_quarter.png) | The row of letters | Comes out of `scripts/second_address.py` |
| [result/3_reading.png](result/3_reading.png) | Dots and text | Comes out of `scripts/second_address.py` |
| [result/reading.txt](result/reading.txt) | Channel counts and reading | Comes out of `scripts/second_address.py` |
| [result/december.png](result/december.png) | Three letter tails in December | Made for this map |
| [result/members/2025-12-20_EropKol_thing.jpg](result/members/2025-12-20_EropKol_thing.jpg) | First trace | Original by EropKol, [20 December 2025](https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643) |
| [result/members/2026-04-25_EropKol_letters.png](result/members/2026-04-25_EropKol_letters.png) | Possible letters | Original by EropKol, [25 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151) |
| [result/members/2026-04-27_ripecentipede_value1.png](result/members/2026-04-27_ripecentipede_value1.png) | Only values of 1 | Original by ripecentipede, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [result/members/2026-04-27_EropKol_part.png](result/members/2026-04-27_EropKol_part.png) | The first letters | Original by EropKol, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280) |
| [result/members/2026-04-27_DarkMatter_line.png](result/members/2026-04-27_DarkMatter_line.png) | The dotted line | Original by DarkMatter, [27 April 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144) |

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

</div>

<!-- /links -->
