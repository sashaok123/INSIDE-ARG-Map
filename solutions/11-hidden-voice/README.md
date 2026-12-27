<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The voice hidden in the third printout

</div>

The third printout shows an astronaut. Part of the drawing controls how much you can see through it. Play this part as sound to hear the path to gate/98.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=third-printout-new-art"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Open the mask in GIMP. Use Photosounder to hear the strip, or listen to our recording from 29 seconds.<br><code>voice.wav</code> <a href="result/voice.wav"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · our recording · result/voice.wav"></a>

**With Python 3.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a><br>Open PowerShell in `11-hidden-voice` and run these commands.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/pdf_alpha_to_sound.py

Compare `out` with the results. Check the 3,800,576 pixels in the strip. Listen to the words yourself. The script does not recognize speech.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 13 April 2019, **thingy** saw two images in the PDF and used Origami. The separate grayscale image was the transparency mask. Start with the copy that thingy posted. All the posts below are from 13 April 2019.<br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476576229687316"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476863187320862"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566710882235580427"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Select the strip

**thingy** asked if the pattern showed sound frequencies. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** saw transparency at the top. Open `image_3.png` in `materials/members`. Use Rectangle Select. Set Position to `1739, 0` and Size to `571, 6656` pixels. Choose Image → Crop to Selection. The script finds the first occupied column. We measured the width against the image in step 2.<br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566617353639559191"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566631920268607509"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Rozza"></a>

<p align="center">
<img src="result/1_mask.png" width="760" alt="Columns 1739 to 2309">
</p>

### 2. Match the picture that Rozza used

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** posted the exact input. Choose Image → Transform → Rotate 90° counterclockwise, then Colors → Invert. Export a PNG. Compare it with `spec2.png`. Time runs to the right. Higher frequencies are at the top. The script checks each pixel and increases contrast only in the diagram below.<br>13 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Rozza"></a>

<p align="center">
<img src="result/2_voice.png" width="760" alt="Strip and enlarged end">
</p>

### 3. Play the strip

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** recorded the voice. Open `strip.png` in Photosounder and press Play. <img src="../../media/faces/4a27f4103e527971.avif" width="20" height="20" align="absmiddle" alt="Avatar of Juicy">&nbsp;**Juicy** wrote the words down. Listen for `repo`, `comms`, `gate`, `98`, `connect` and a beep. Our script writes `voice.wav`. The end is orange below.<br>13 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566645855017369621"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Rozza"></a><br>13 April 2019, Juicy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566649693267034136"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Juicy"></a>

<p align="center">
<img src="result/3_wave.png" width="760" alt="Volume in the last seconds">
</p>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## How the words gave a path

</div>

<img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="Avatar of SSSZmeY">&nbsp;**SSSZmeY** reported `comms/gate/98/connect.html`. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** had included `repo`. SSSZmeY explained that `repo` came before the path in another entry. Compare the words on paper. The next folder has the saved picture.<br>13 April 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, SSSZmeY"></a><br>13 April 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566714219131699230"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Pitch Bright"></a><br>13 April 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566715678804017182"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, SSSZmeY"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

The first Photosounder test by **thingy** failed. Later, thingy heard the voice in BeepMap. The file `Playdead1.pdf` belongs to LIFEDETECTED. Its mask is only 2,222 pixels wide.<br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566623034320879636"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566656510789287946"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566692545531346975"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Which settings did <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar of Rozza">&nbsp;**Rozza** use? On 13 April 2019, **thingy** asked. Rozza answered “just normal settings”. The saved posts give no exact speed or frequency range. We chose 44,100 samples per second and 256 samples per column. Our version lasts 38.638 seconds.<br>13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646754733195284"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a><br>13 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646782562402307"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>members/<wbr>2019-04-13_<wbr>thingy_<wbr>image_<wbr>3.png</code> <a href="materials/members/2019-04-13_thingy_image_3.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/members/2019-04-13_thingy_image_3.png"></a><br>Transparency mask<br>Original · 13 April 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, thingy"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-13_<wbr>Rozza_<wbr>spec2.png</code> <a href="materials/members/2019-04-13_Rozza_spec2.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/members/2019-04-13_Rozza_spec2.png"></a><br>Input for Photosounder<br>Original · 13 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Rozza"></a> |
| <code>scripts/<wbr>pdf_<wbr>alpha_<wbr>to_<wbr>sound.py</code> <a href="scripts/pdf_alpha_to_sound.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/pdf_alpha_to_sound.py"></a><br>Read the mask and play the strip<br>Rebuilt for this map after thingy and Rozza<br>13 April 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 13 April 2019, Rozza"></a> |
| <code>result/<wbr>1_<wbr>mask.png</code> <a href="result/1_mask.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_mask.png"></a><br>Columns 1739 to 2309<br>Comes out of `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>2_<wbr>voice.png</code> <a href="result/2_voice.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_voice.png"></a><br>Strip and enlarged end<br>Comes out of `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>3_<wbr>wave.png</code> <a href="result/3_wave.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_wave.png"></a><br>Volume in the last seconds<br>Comes out of `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>strip.png</code> <a href="result/strip.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/strip.png"></a><br>Exact strip<br>Comes out of `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>voice.wav</code> <a href="result/voice.wav"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/voice.wav"></a><br>Speech from the strip<br>Comes out of `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>measurements.txt</code> <a href="result/measurements.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/measurements.txt"></a><br>Pixel and sample counts<br>Comes out of `scripts/pdf_alpha_to_sound.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · GIMP"></a><br>Use the menus in the manual steps. |
| **Origami** · gdelugre <a href="https://github.com/gdelugre/origami"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Origami"></a><br>thingy extracted the two images. |
| **Photosounder** <a href="https://photosounder.com/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Photosounder"></a><br>Rozza played the strip. |
| **Photosounder recording** · Rozza <a href="https://drive.google.com/file/d/18Ue0MB3xlrsoMVE_U9W_rAdXcAFk6Uqt/view"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · Photosounder recording"></a><br>The screen and the voice. |
| **ARSS** <a href="https://arss.sourceforge.net/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · ARSS"></a><br>gsBASE suggested this program. |
| **Illustrator** <a href="https://www.adobe.com/products/illustrator.html"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Illustrator"></a><br>Pitch Bright saw the transparency. Not tested here (HTTP 403). |
| **Sonic Visualiser** <a href="https://www.sonicvisualiser.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Sonic Visualiser"></a><br>Zet suggested this program to see frequencies. |
| **Binwalk** · ReFirmLabs <a href="https://github.com/ReFirmLabs/binwalk"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Binwalk"></a><br>thingy suggested a search for embedded files. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
