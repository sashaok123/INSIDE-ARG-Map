<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The same path appears twice in gate/98

</div>

In 2019 the group read a path from six colors in folder 12. In 2026 they found the first line again among the dark points below. The second line is almost entirely hidden.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=text-repo-sys-activate-shutdown-prot"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Place folder 12 beside this folder. Both use the same <code>gate98.png</code>. Count from zero at the upper left.<br>13 April 2019, SSSZmeY · <code>gate98.png</code> <a href="../12-gate98-six-layers/materials/gate98.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · gate98.png · ../12-gate98-six-layers/materials/gate98.png"></a><br><a href="../12-gate98-six-layers"><img src="../../.github/readme/links/jump-folder-12-en.avif" width="449" alt="Folder 12"></a>

**With Python 3.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a><br>Open PowerShell in `19-gate98-second-address` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/second_address.py

Compare `out` with the results. You can also give the script the path to the PNG in quotes. Check the 1,409 × 537 crop. Read the letters yourself.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 20 December 2025, <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar of EropKol">&nbsp;**EropKol** inverted the picture and kept the brightest points. On 25 April 2026, EropKol pointed to possible letters in the lower half. Open the original PNG. Use the JPG for comparison only.<br>20 December 2025, EropKol <a href="https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 20 December 2025, EropKol"></a><br>25 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 April 2026, EropKol"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Keep a value of one

On 27 April 2026, **ripecentipede** kept only values of 1. In GIMP choose Colors → Components → Decompose → RGB. For each layer use Colors → Threshold with both limits at 1. A match becomes 255. Everything else becomes zero. Compose the layers in blue, green, red order. We found this order by comparing all 756,633 pixels in the published crop. The example starts at `(3,2972)`. The script checks that crop against `value1.png`.<br>27 April 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, ripecentipede"></a>

<p align="center">
<img src="result/1_filter.png" width="760" alt="One color sample before and after the filter">
</p>

### 2. Reduce the height

On 27 April 2026, **ripecentipede** read the beginning. <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar of EropKol">&nbsp;**EropKol** confirmed `REPO/SYS/ACTIVATE_SHU`. To make the letters easier to see, crop the lower 2048 × 2048 pixels. In GIMP use Image → Scale Image. Unlink the dimensions and set the height to 512. Keep the width at 2048. Our script takes the maximum in each group of four vertical pixels. Interpolation in GIMP can give fainter dots. Inspect rows 212 to 369 of `lower.png`.<br>27 April 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371498392551487"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, ripecentipede"></a><br>27 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, EropKol"></a>

<p align="center">
<a href="result/2_quarter.png"><img src="../../.github/readme/solutions/step-19-2_quarter.avif" width="760" alt="Open the full image. The row of letters"></a>
</p>

### 3. Compare the reading

On 27 April 2026, <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** gave the whole first line and noted the dotted rule above it. Compare it with `2_address.png` in folder 12. For contrast we counted channel matches in 4 × 4 squares across rows 3060 to 3319. The lower caption gives the reading by DarkMatter. The script does not recognize letters.<br>27 April 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, DarkMatter"></a>

<p align="center">
<a href="result/3_reading.png"><img src="../../.github/readme/solutions/step-19-3_reading.avif" width="760" alt="Open the full image. Dots and text"></a>
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## What remains of the second line

</div>

On 27 April 2026, <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar of EropKol">&nbsp;**EropKol** looked just below the text. On 24 December, a separate check for the map showed three strokes in the positions of `y`, `g` and `y`. Compare them with `OCOL/PROT6y723g90ty9r80234` in folder 12. The rest of that reading comes from 2019. The diagram below shows the separate check.<br>27 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498374644703432856"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, EropKol"></a>

<p align="center">
<a href="result/december.png"><img src="../../.github/readme/solutions/step-19-december.avif" width="760" alt="Open the full image. Three letter tails in December"></a>
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

The April crop did not give the whole second line. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** suggested that the band hid part of the path.<br>27 April 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, DarkMatter"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Was this path new? Man asked on 27 April 2026. <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar of EropKol">&nbsp;**EropKol** linked the 2019 record that day. **AsinoEsel** had posted the path on Steam on 17 April 2019. The group had found another copy of the same text.<br>27 April 2026, Man <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498379182898544763"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, Man"></a><br>27 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498379214011760942"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, EropKol"></a><br>17 April 2019, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1679189548052448061"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 17 April 2019, AsinoEsel"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 14 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>window.txt</code> <a href="materials/window.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/window.txt"></a><br>Column, row, width and height<br>Rebuilt for this map after ripecentipede<br>27 April 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, ripecentipede"></a> |
| <code>scripts/<wbr>second_<wbr>address.py</code> <a href="scripts/second_address.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/second_address.py"></a><br>Filter and compare the dots<br>Rebuilt for this map after ripecentipede, EropKol and DarkMatter<br>27 April 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, ripecentipede"></a> |
| <code>result/<wbr>1_<wbr>filter.png</code> <a href="result/1_filter.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_filter.png"></a><br>One color sample before and after the filter<br>Comes out of `scripts/second_address.py` |
| <code>result/<wbr>window.png</code> <a href="result/window.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/window.png"></a><br>Published crop repeated<br>Comes out of `scripts/second_address.py` |
| <code>result/<wbr>lower.png</code> <a href="result/lower.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/lower.png"></a><br>Lower half at a quarter of the height<br>Comes out of `scripts/second_address.py` |
| <code>result/<wbr>2_<wbr>quarter.png</code> <a href="result/2_quarter.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_quarter.png"></a><br>The row of letters<br>Comes out of `scripts/second_address.py` |
| <code>result/<wbr>3_<wbr>reading.png</code> <a href="result/3_reading.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_reading.png"></a><br>Dots and text<br>Comes out of `scripts/second_address.py` |
| <code>result/<wbr>reading.txt</code> <a href="result/reading.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/reading.txt"></a><br>Channel counts and reading<br>Comes out of `scripts/second_address.py` |
| <code>result/<wbr>december.png</code> <a href="result/december.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/december.png"></a><br>Three letter tails in December<br>Made for this map |
| <code>result/<wbr>members/<wbr>2025-12-20_<wbr>EropKol_<wbr>thing.jpg</code> <a href="result/members/2025-12-20_EropKol_thing.jpg"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2025-12-20_EropKol_thing.jpg"></a><br>First trace<br>Original · 20 December 2025, EropKol <a href="https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 20 December 2025, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-25_<wbr>EropKol_<wbr>letters.png</code> <a href="result/members/2026-04-25_EropKol_letters.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2026-04-25_EropKol_letters.png"></a><br>Possible letters<br>Original · 25 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 April 2026, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>ripecentipede_<wbr>value1.png</code> <a href="result/members/2026-04-27_ripecentipede_value1.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2026-04-27_ripecentipede_value1.png"></a><br>Only values of 1<br>Original · 27 April 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, ripecentipede"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>EropKol_<wbr>part.png</code> <a href="result/members/2026-04-27_EropKol_part.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2026-04-27_EropKol_part.png"></a><br>The first letters<br>Original · 27 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>DarkMatter_<wbr>line.png</code> <a href="result/members/2026-04-27_DarkMatter_line.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2026-04-27_DarkMatter_line.png"></a><br>The dotted line<br>Original · 27 April 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 April 2026, DarkMatter"></a> |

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

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
