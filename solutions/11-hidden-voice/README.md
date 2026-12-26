<div align="center">

# The voice hidden in the third printout

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

The third printout shows an astronaut. Part of the drawing controls how much you can see through it. Play this part as sound to hear the path to gate/98.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=third-printout-new-art)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Open the mask in GIMP. Use Photosounder to hear the strip, or listen to [our recording](result/voice.wav) from 29 seconds.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `11-hidden-voice` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/pdf_alpha_to_sound.py

Compare `out` with [the results](result). Check the 3,800,576 pixels in the strip. Listen to the words yourself. The script does not recognize speech.

<div align="center">

## What is given

</div>

On 13 April 2019, **thingy** saw two images in the PDF ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566476576229687316)) and used Origami ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566476863187320862)). The separate grayscale image was the transparency mask ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566710882235580427)). Start with the copy that thingy posted ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618)). All the posts below are from 13 April 2019.

<div align="center">

## Step by step

</div>

### 1. Select the strip

**thingy** asked if the pattern showed sound frequencies ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566617353639559191)). <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** saw transparency at the top ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566631920268607509)). Open `image_3.png` in `materials/members`. Use Rectangle Select. Set Position to `1739, 0` and Size to `571, 6656` pixels. Choose Image → Crop to Selection. The script finds the first occupied column. We measured the width against the image in step 2.

<p align="center">
<img src="result/1_mask.png" width="760" alt="Columns 1739 to 2309">
</p>

### 2. Match the picture that Rozza used

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** posted the exact input ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182)). Choose Image → Transform → Rotate 90° counterclockwise, then Colors → Invert. Export a PNG. Compare it with `spec2.png`. Time runs to the right. Higher frequencies are at the top. The script checks each pixel and increases contrast only in the diagram below.

<p align="center">
<img src="result/2_voice.png" width="760" alt="Strip and enlarged end">
</p>

### 3. Play the strip

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** recorded the voice ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566645855017369621)). Open `strip.png` in Photosounder and press Play. <img src="../../media/faces/4a27f4103e527971.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Juicy** wrote the words down ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566649693267034136)). Listen for `repo`, `comms`, `gate`, `98`, `connect` and a beep. Our script writes `voice.wav`. The end is orange below.

<p align="center">
<img src="result/3_wave.png" width="760" alt="Volume in the last seconds">
</p>

<div align="center">

## How the words gave a path

</div>

<img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**SSSZmeY** reported `comms/gate/98/connect.html` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030)). <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** had included `repo` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566714219131699230)). SSSZmeY explained that `repo` came before the path in another entry ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566715678804017182)). Compare the words on paper. The next folder has the saved picture.

<div align="center">

## What did not work

</div>

The first Photosounder test by **thingy** failed ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566623034320879636)). Later, thingy heard the voice in BeepMap ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566656510789287946)). The file `Playdead1.pdf` belongs to LIFEDETECTED ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566692545531346975)). Its mask is only 2,222 pixels wide.

<div align="center">

## Open questions

</div>

Which settings did <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** use? On 13 April 2019, **thingy** asked ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566646754733195284)). Rozza answered “just normal settings” ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566646782562402307)). The saved posts give no exact speed or frequency range. We chose 44,100 samples per second and 256 samples per column. Our version lasts 38.638 seconds.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/members/2019-04-13_thingy_image_3.png](materials/members/2019-04-13_thingy_image_3.png) | Transparency mask | Original by thingy, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618) |
| [materials/members/2019-04-13_Rozza_spec2.png](materials/members/2019-04-13_Rozza_spec2.png) | Input for Photosounder | Original by Rozza, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182) |
| [scripts/pdf_alpha_to_sound.py](scripts/pdf_alpha_to_sound.py) | Read the mask and play the strip | Rebuilt for this map after thingy and Rozza, [13 April 2019](https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182) |
| [result/1_mask.png](result/1_mask.png) | Columns 1739 to 2309 | Comes out of `scripts/pdf_alpha_to_sound.py` |
| [result/2_voice.png](result/2_voice.png) | Strip and enlarged end | Comes out of `scripts/pdf_alpha_to_sound.py` |
| [result/3_wave.png](result/3_wave.png) | Volume in the last seconds | Comes out of `scripts/pdf_alpha_to_sound.py` |
| [result/strip.png](result/strip.png) | Exact strip | Comes out of `scripts/pdf_alpha_to_sound.py` |
| [result/voice.wav](result/voice.wav) | Speech from the strip | Comes out of `scripts/pdf_alpha_to_sound.py` |
| [result/measurements.txt](result/measurements.txt) | Pixel and sample counts | Comes out of `scripts/pdf_alpha_to_sound.py` |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [GIMP](https://www.gimp.org/) |  | Use the menus in the manual steps. |
| [Origami](https://github.com/gdelugre/origami) | gdelugre | thingy extracted the two images. |
| [Photosounder](https://photosounder.com/) |  | Rozza played the strip. |
| [Photosounder recording](https://drive.google.com/file/d/18Ue0MB3xlrsoMVE_U9W_rAdXcAFk6Uqt/view) | Rozza | The screen and the voice. |
| [ARSS](https://arss.sourceforge.net/) |  | gsBASE suggested this program. |
| [Illustrator](https://www.adobe.com/products/illustrator.html) |  | Pitch Bright saw the transparency. Not tested here (HTTP 403). |
| [Sonic Visualiser](https://www.sonicvisualiser.org/) |  | Zet suggested this program to see frequencies. |
| [Binwalk](https://github.com/ReFirmLabs/binwalk) | ReFirmLabs | thingy suggested a search for embedded files. |

</div>

<!-- /links -->
