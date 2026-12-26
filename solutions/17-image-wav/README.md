<div align="center">

# The picture in image.wav

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

An INSIDE sound called `image.wav` gives a picture of a person with a rope at the edge of a cliff. You can check the first five pixels here. For the whole picture, use the sound from your copy of the game. You do not need to play it.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=hidden-sound-image-wav)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Use `materials/sample.txt`, a calculator and the three rows in step 1. For the full check, save your WAV beside this README as `image.wav`.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `17-image-wav` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/sound_to_picture.py
    python scripts/sound_to_picture.py image.wav

Compare `out` with [the results](result). The first run checks the five sample pixels. Omit the last command without the WAV. With the WAV, the script also writes `out/image_wav.png` and compares all 229,360 pixels.

<div align="center">

## What is given

</div>

On 25 June 2020, garden6 posted the name `andreas\superSecret\image.wav` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/725546152883126293)). On 12 October, <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** warned that the noise was loud ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/765234762922065950)). On 27 March 2026, probablynotbEaRd described export with foobar2000 and vgmstream ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/1486953538214035546)). In the Game2 bank select stream 6585, ID `681347534` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1493009394370351195)). Use Convert → WAV, mono, 16-bit PCM, 48,000 Hz. Keep the original volume. The file has 688,080 samples.

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_wave.png" width="760" alt="Repeating groups of three">
</p>

<div align="center">

## Step by step

</div>

### 1. Make rows of 610 samples

On 27 March 2026, <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** asked about a possible image ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487064026541330622)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** noticed groups of three ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586)) and corrected the width to 610 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487129790233186415)). Split the values into rows of 610. The script gets 1,128 rows. The diagram shows the start of the first three.

<p align="center">
<img src="result/1_rows.png" width="760" alt="Rows of 610">
</p>

### 2. Read each column as a color

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** showed the calculation in Mathematica on 27 March 2026 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407)). Samples 1, 611 and 1221 give red, green and blue. For each number `s`, calculate `(s + 32768) × 65535 / 65536`. Round to the nearest integer, with ties to even. Divide by 256 and keep the integer part. This reproduces the published export. The first pixel is `210 191 168`.

<p align="center">
<img src="result/2_pixels.png" width="760" alt="First five pixels">
</p>

### 3. Join 376 rows

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** posted the picture on 27 March 2026 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613)). Take the next three rows for each new line. Compare the rope, rock and cliff edge. The script checks the original PNG one pixel at a time.

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_image_wav.png" width="760" alt="A person with a rope at the edge of a cliff">
</p>

<div align="center">

## What did not work

</div>

The first width of 710 was a miscount ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586)). On 27 March 2026, Twinysam showed the output of `audio-detective.py` ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487177410792263780)). The saved messages have no source code for it.

<div align="center">

## Open questions

</div>

Does the sound play in the game? On 30 July 2026, <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** suggested that it might be unused ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1532483677538226378)). On 1 October, <img src="../../media/faces/b32f118c90b5696e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Meower** identified the quiet sound near the large sphere ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1555241414785237003)). <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** confirmed the location that day ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1555253498181058563)).

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/sample.txt](materials/sample.txt) | Five columns of sample values | Rebuilt for this map after ghaith, [27 March 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487063710500393062) |
| [tools/members/2026-03-27_DarkMatter_steps.txt](tools/members/2026-03-27_DarkMatter_steps.txt) | Mathematica steps with filenames only | Rebuilt for this map after DarkMatter, [27 March 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407) |
| [scripts/sound_to_picture.py](scripts/sound_to_picture.py) | Read the sound as colors | Rebuilt for this map after DarkMatter, [27 March 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407) |
| [result/members/2026-03-27_DarkMatter_wave.png](result/members/2026-03-27_DarkMatter_wave.png) | Repeating groups of three | Original by DarkMatter, [27 March 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586) |
| [result/members/2026-03-27_DarkMatter_image_wav.png](result/members/2026-03-27_DarkMatter_image_wav.png) | A person with a rope at the edge of a cliff | Original by DarkMatter, [27 March 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613) |
| [result/1_rows.png](result/1_rows.png) | Rows of 610 | Comes out of `scripts/sound_to_picture.py` |
| [result/2_pixels.png](result/2_pixels.png) | First five pixels | Comes out of `scripts/sound_to_picture.py` |
| [result/pixels.txt](result/pixels.txt) | Control values | Comes out of `scripts/sound_to_picture.py` |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [Mathematica](https://www.wolfram.com/mathematica/) | Wolfram | DarkMatter used this program for the calculation. |
| [Wwise-Unpacker 1.0.3](https://github.com/Vextil/Wwise-Unpacker/releases/tag/1.0.3) | Vextil | ghaith suggested another export tool. |
| [foobar2000](https://www.foobar2000.org/) |  | probablynotbEaRd exported WAV files. |
| [vgmstream](https://www.foobar2000.org/components/view/foo_input_vgmstream) |  | The input component for foobar2000. |

</div>

<!-- /links -->
