<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<div align="center">

# The picture in image.wav

</div>

<p align="center"><b>An INSIDE sound called <code>image.wav</code> gives a picture of a person with a rope at the edge of a cliff.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/audio.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>You can check the first five pixels here.</b><br>
For the whole picture, use the sound from your copy of the game.<br>
You do not need to play it.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=hidden-sound-image-wav"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt=""></picture>

<div align="center">

## Two ways to repeat the solution

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>By hand.</b><br>
Use <code>materials/sample.​txt</code>, a calculator and the three rows in step 1.<br>
For the full check, save your WAV beside this README as <code>image.wav</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With Python 3.</b><br>
Open PowerShell in <code>17-image-wav</code> and run these commands.</td></tr>
</table>

<p align="center"><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a></p>

```powershell
python -m pip install "Pillow>=10.1.0" numpy
python scripts/sound_to_picture.py
python scripts/sound_to_picture.py image.wav
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Tip</b><br>
Compare <code>out</code> with the results.<br>
The first run checks the five sample pixels.<br>
Omit the last command without the WAV.<br>
With the WAV, the script also writes <code>out/image_wav.png</code> and compares all 229,360 pixels.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt=""></picture>

<div align="center">

## What is given

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/725546152883126293"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 25 June 2020, garden6"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275526716194818/765234762922065950"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 12 October 2020, ghaith"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275526716194818/1486953538214035546"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, probablynotbEaRd"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/1493009394370351195"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 12 April 2026, EropKol"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-garden6.avif" width="24" align="absmiddle" alt="garden6"></picture>&nbsp;<b>garden6</b> &nbsp;<sub>25 June 2020</sub><br>
<picture><img src="../../media/faces/7cfdef2424adc3f2.avif" width="24" align="absmiddle" alt="ghaith"></picture>&nbsp;<b>ghaith</b> &nbsp;<sub>12 October 2020</sub><br>
<picture><img src="../../.github/readme/people-discord-probablynotbeard.avif" width="24" align="absmiddle" alt="probablynotbEaRd"></picture>&nbsp;<b>probablynotbEaRd</b> &nbsp;<sub>27 March 2026</sub><br>
<picture><img src="../../.github/readme/people-discord-eropkol.avif" width="24" align="absmiddle" alt="EropKol"></picture>&nbsp;<b>EropKol</b> &nbsp;<sub>12 April 2026</sub><br>
On 25 June 2020, garden6 posted the name <code>andreas\​superSecret\image.​wav</code>.<br>
On 12 October, ghaith warned that the noise was loud.<br>
On 27 March 2026, probablynotbEaRd described export with foobar2000 and vgmstream.<br>
In the Game2 bank select stream 6585, ID <code>681347534</code>.<br>
Use Convert → WAV, mono, 16-bit PCM, 48,000 Hz.<br>
Keep the original volume.<br>
The file has 688,080 samples.</td></tr>
</table>

<p align="center">
<picture><img src="result/members/2026-03-27_DarkMatter_wave.png" width="760" alt="Repeating groups of three"></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt=""></picture>

<div align="center">

## Step by step

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Make rows of 610 samples</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1487064026541330622"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, ghaith"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129790233186415"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/7cfdef2424adc3f2.avif" width="24" align="absmiddle" alt="ghaith"></picture>&nbsp;<b>ghaith</b> &nbsp;<sub>27 March 2026</sub><br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub><br>
On 27 March 2026, ghaith asked about a possible image.<br>
DarkMatter noticed groups of three and corrected the width to 610.<br>
Split the values into rows of 610.<br>
The script gets 1,128 rows.<br>
The diagram shows the start of the first three.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_rows.png" width="760" alt="Rows of 610"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Read each column as a color</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub><br>
DarkMatter showed the calculation in Mathematica on 27 March 2026.<br>
Samples 1, 611 and 1221 give red, green and blue.<br>
For each number <code>s</code>, calculate <code>(s + 32768) × 65535 / 65536</code>.<br>
Round to the nearest integer, with ties to even.<br>
Divide by 256 and keep the integer part.<br>
This reproduces the published export.<br>
The first pixel is <code>210 191 168</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_pixels.png" width="760" alt="First five pixels"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Join 376 rows</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub><br>
DarkMatter posted the picture on 27 March 2026.<br>
Take the next three rows for each new line.<br>
Compare the rope, rock and cliff edge.<br>
The script checks the original PNG one pixel at a time.</td></tr>
</table>

<p align="center">
<picture><img src="result/members/2026-03-27_DarkMatter_image_wav.png" width="610" alt="A person with a rope at the edge of a cliff"></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt=""></picture>

<div align="center">

## What did not work

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487177410792263780"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, twinysam"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub><br>
<picture><img src="../../.github/readme/people-github-twinysam.avif" width="24" align="absmiddle" alt="twinysam"></picture>&nbsp;<b>twinysam</b> &nbsp;<sub>27 March 2026</sub><br>
The first width of 710 was a miscount.<br>
On 27 March 2026, Twinysam showed the output of <code>audio-detective.py</code>.<br>
The saved messages have no source code for it.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt=""></picture>

<div align="center">

## Open questions

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1532483677538226378"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 30 July 2026, ghaith"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/1555241414785237003"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 October 2026, Meower"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/1555253498181058563"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 October 2026, Kappa"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/7cfdef2424adc3f2.avif" width="24" align="absmiddle" alt="ghaith"></picture>&nbsp;<b>ghaith</b> &nbsp;<sub>30 July 2026</sub><br>
<picture><img src="../../media/faces/b32f118c90b5696e.avif" width="24" align="absmiddle" alt="Meower"></picture>&nbsp;<b>Meower</b> &nbsp;<sub>1 October 2026</sub><br>
<picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> &nbsp;<sub>1 October 2026</sub><br>
Does the sound play in the game?<br>
On 30 July 2026, ghaith suggested that it might be unused.<br>
On 1 October, Meower identified the quiet sound near the large sphere.<br>
Kappa confirmed the location that day.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt=""></picture>

<div align="center">

## Files in this folder

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">File</th><th colspan="2" valign="middle">What it is · Where it comes from</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/sample.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/sample.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487063710500393062"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, ghaith"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/sample.​txt</code></b><br>
Five columns of sample values<br>
Rebuilt for this map after ghaith<br>
<picture><img src="../../media/faces/7cfdef2424adc3f2.avif" width="24" align="absmiddle" alt="ghaith"></picture>&nbsp;<b>ghaith</b> &nbsp;<sub>27 March 2026</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2026-03-27_DarkMatter_steps.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tools/members/2026-03-27_DarkMatter_steps.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2026-03-27_​DarkMatter_steps.​txt</code></b><br>
Mathematica steps with filenames only<br>
Rebuilt for this map after DarkMatter<br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sound_to_picture.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/sound_to_picture.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><b><code>scripts/sound_to_​picture.py</code></b><br>
Read the sound as colors<br>
Rebuilt for this map after DarkMatter<br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2026-03-27_DarkMatter_wave.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2026-03-27_DarkMatter_wave.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2026-03-27_​DarkMatter_wave.png</code></b><br>
Repeating groups of three<br>
Original · <picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2026-03-27_DarkMatter_image_wav.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/members/2026-03-27_DarkMatter_image_wav.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 March 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2026-03-27_​DarkMatter_image_​wav.png</code></b><br>
A person with a rope at the edge of a cliff<br>
Original · <picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>27 March 2026</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_rows.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/1_rows.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_rows.png</code></b><br>
Rows of 610<br>
Comes out of <code>scripts/sound_to_​picture.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pixels.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_pixels.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_pixels.png</code></b><br>
First five pixels<br>
Comes out of <code>scripts/sound_to_​picture.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/pixels.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · result/pixels.txt"></a></td><td colspan="2" valign="middle"><b><code>result/pixels.txt</code></b><br>
Control values<br>
Comes out of <code>scripts/sound_to_​picture.py</code></td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt=""></picture>

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">By · What it is</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Mathematica"></a></td><td width="880" colspan="2" valign="middle"><b>Mathematica</b><br>
<picture><img src="../../.github/readme/initials/57.svg" width="24" align="absmiddle" alt="Wolfram"></picture>&nbsp;<b>Wolfram</b><br>
DarkMatter used this program for the calculation.</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/Vextil/Wwise-Unpacker/releases/tag/1.0.3"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · Wwise-Unpacker 1.0.3"></a></td><td colspan="2" valign="middle"><b>Wwise-Unpacker 1.0.3</b><br>
<picture><img src="../../.github/readme/initials/56.svg" width="24" align="absmiddle" alt="Vextil"></picture>&nbsp;<b>Vextil</b><br>
ghaith suggested another export tool.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.foobar2000.org/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · foobar2000"></a></td><td colspan="2" valign="middle"><b>foobar2000</b><br>
probablynotbEaRd exported WAV files.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.foobar2000.org/components/view/foo_input_vgmstream"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · vgmstream"></a></td><td colspan="2" valign="middle"><b>vgmstream</b><br>
The input component for foobar2000.</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
