<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The picture in image.wav

</div>

An INSIDE sound called `image.wav` gives a picture of a person with a rope at the edge of a cliff. You can check the first five pixels here. For the whole picture, use the sound from your copy of the game. You do not need to play it.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=hidden-sound-image-wav"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Use `materials/sample.txt`, a calculator and the three rows in step 1. For the full check, save your WAV beside this README as `image.wav`.

**With Python 3.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a><br>Open PowerShell in `17-image-wav` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/sound_to_picture.py
    python scripts/sound_to_picture.py image.wav

Compare `out` with the results. The first run checks the five sample pixels. Omit the last command without the WAV. With the WAV, the script also writes `out/image_wav.png` and compares all 229,360 pixels.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 25 June 2020, garden6 posted the name `andreas\superSecret\image.wav`. On 12 October, <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Avatar of ghaith">&nbsp;**ghaith** warned that the noise was loud. On 27 March 2026, probablynotbEaRd described export with foobar2000 and vgmstream. In the Game2 bank select stream 6585, ID `681347534`. Use Convert → WAV, mono, 16-bit PCM, 48,000 Hz. Keep the original volume. The file has 688,080 samples.<br>25 June 2020, garden6 <a href="https://discord.com/channels/460626942190813184/460626942190813186/725546152883126293"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, garden6"></a><br>12 October 2020, ghaith <a href="https://discord.com/channels/460626942190813184/461275526716194818/765234762922065950"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 12 October 2020, ghaith"></a><br>27 March 2026, probablynotbEaRd <a href="https://discord.com/channels/460626942190813184/461275526716194818/1486953538214035546"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, probablynotbEaRd"></a><br>12 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/460626942190813186/1493009394370351195"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 12 April 2026, EropKol"></a>

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_wave.png" width="760" alt="Repeating groups of three">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Make rows of 610 samples

On 27 March 2026, <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Avatar of ghaith">&nbsp;**ghaith** asked about a possible image. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** noticed groups of three and corrected the width to 610. Split the values into rows of 610. The script gets 1,128 rows. The diagram shows the start of the first three.<br>27 March 2026, ghaith <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487064026541330622"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, ghaith"></a><br>27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a><br>27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129790233186415"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a>

<p align="center">
<img src="result/1_rows.png" width="760" alt="Rows of 610">
</p>

### 2. Read each column as a color

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** showed the calculation in Mathematica on 27 March 2026. Samples 1, 611 and 1221 give red, green and blue. For each number `s`, calculate `(s + 32768) × 65535 / 65536`. Round to the nearest integer, with ties to even. Divide by 256 and keep the integer part. This reproduces the published export. The first pixel is `210 191 168`.<br>27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a>

<p align="center">
<img src="result/2_pixels.png" width="760" alt="First five pixels">
</p>

### 3. Join 376 rows

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** posted the picture on 27 March 2026. Take the next three rows for each new line. Compare the rope, rock and cliff edge. The script checks the original PNG one pixel at a time.<br>27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a>

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_image_wav.png" width="760" alt="A person with a rope at the edge of a cliff">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

The first width of 710 was a miscount. On 27 March 2026, Twinysam showed the output of `audio-detective.py`. The saved messages have no source code for it.<br>27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a><br>27 March 2026, twinysam <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487177410792263780"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, twinysam"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Does the sound play in the game? On 30 July 2026, <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Avatar of ghaith">&nbsp;**ghaith** suggested that it might be unused. On 1 October, <img src="../../media/faces/b32f118c90b5696e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Meower">&nbsp;**Meower** identified the quiet sound near the large sphere. <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar of Kappa">&nbsp;**Kappa** confirmed the location that day.<br>30 July 2026, ghaith <a href="https://discord.com/channels/460626942190813184/460626942190813186/1532483677538226378"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 30 July 2026, ghaith"></a><br>1 October 2026, Meower <a href="https://discord.com/channels/460626942190813184/460626942190813186/1555241414785237003"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 October 2026, Meower"></a><br>1 October 2026, Kappa <a href="https://discord.com/channels/460626942190813184/460626942190813186/1555253498181058563"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 1 October 2026, Kappa"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>sample.txt</code> <a href="materials/sample.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/sample.txt"></a><br>Five columns of sample values<br>Rebuilt for this map after ghaith<br>27 March 2026, ghaith <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487063710500393062"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, ghaith"></a> |
| <code>tools/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>steps.txt</code> <a href="tools/members/2026-03-27_DarkMatter_steps.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2026-03-27_DarkMatter_steps.txt"></a><br>Mathematica steps with filenames only<br>Rebuilt for this map after DarkMatter<br>27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a> |
| <code>scripts/<wbr>sound_<wbr>to_<wbr>picture.py</code> <a href="scripts/sound_to_picture.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/sound_to_picture.py"></a><br>Read the sound as colors<br>Rebuilt for this map after DarkMatter<br>27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>wave.png</code> <a href="result/members/2026-03-27_DarkMatter_wave.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2026-03-27_DarkMatter_wave.png"></a><br>Repeating groups of three<br>Original · 27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>image_<wbr>wav.png</code> <a href="result/members/2026-03-27_DarkMatter_image_wav.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/members/2026-03-27_DarkMatter_image_wav.png"></a><br>A person with a rope at the edge of a cliff<br>Original · 27 March 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a> |
| <code>result/<wbr>1_<wbr>rows.png</code> <a href="result/1_rows.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_rows.png"></a><br>Rows of 610<br>Comes out of `scripts/sound_to_picture.py` |
| <code>result/<wbr>2_<wbr>pixels.png</code> <a href="result/2_pixels.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_pixels.png"></a><br>First five pixels<br>Comes out of `scripts/sound_to_picture.py` |
| <code>result/<wbr>pixels.txt</code> <a href="result/pixels.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/pixels.txt"></a><br>Control values<br>Comes out of `scripts/sound_to_picture.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **Mathematica** · Wolfram <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Mathematica"></a><br>DarkMatter used this program for the calculation. |
| **Wwise-Unpacker 1.0.3** · Vextil <a href="https://github.com/Vextil/Wwise-Unpacker/releases/tag/1.0.3"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Wwise-Unpacker 1.0.3"></a><br>ghaith suggested another export tool. |
| **foobar2000** <a href="https://www.foobar2000.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · foobar2000"></a><br>probablynotbEaRd exported WAV files. |
| **vgmstream** <a href="https://www.foobar2000.org/components/view/foo_input_vgmstream"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · vgmstream"></a><br>The input component for foobar2000. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
