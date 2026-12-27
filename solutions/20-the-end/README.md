<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The words "the end" on a cut sheet of frames

</div>

The files of INSIDE hold a picture named FX_TheSecretScreens, a sheet of 128 small frames. Read each column from the bottom row to the top. The people go limp and fall beneath a layer of noise. The finished game never shows this sheet, it is cut content. On 24 December 2026 <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar of Kappa">&nbsp;**Kappa** read two words in the noise. With the files here and your own copy of the game you can do it again, by hand or with scripts.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=words-end-noise-four-films"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## What you need

</div>

- **The game.** The steps were checked with the PC version from Steam.
- **By hand:** a program that takes pictures out of Unity games, for example AssetRipper, and a picture editor like GIMP or Photoshop.<br>AssetRipper <a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetRipper"></a>
- **With scripts:** Python 3 with numpy and Pillow, and UnityPy for step 1.<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "../INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

Put the folder of your own game between the quotation marks. The scripts only read the game. They write their pictures into the folder `out`, and each one says at the end whether the result is right. The right pictures are in `result`.

`try_orders.py` runs without the game too: it takes what is left of the frames from <code>2_<wbr>pieces_<wbr>all.png</code>.<br><code>2_<wbr>pieces_<wbr>all.png</code> <a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · 2_pieces_all.png · result/2_pieces_all.png"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

The sheet of frames, one picture in the files of the game. It is a part of the game, so it is not in this folder. Step 1 says where to find it in your own copy.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Look at the frames

In the Steam version the sheet is in the file `INSIDE_Data/sharedassets151.assets`. Open this file in AssetRipper, look for the texture FX_TheSecretScreens and save it as PNG. `take_picture.py` does the same.

The sheet is 256 pixels wide and 2048 high. It has four columns, with column 1 on the left. Each column has 32 frames, one below the other, and each frame is a square of 64 by 64 pixels.

<p align="center">
<img src="result/1_frames.png" width="760" alt="Four square frames, one from each column: people in a hall, light in the dark, a person in a spotlight, people on a platform">
</p>

From left to right: column 4 frame 28, column 1 frame 4, column 2 frame 19, column 3 frame 12. Frames are counted from 0.

### 2. Take the picture away

<img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** described the way in 2019: take the average of all frames of a column away from each frame, and make the rest eight times stronger. What stands still disappears. Dark pieces are left, and they look like cut up letters.<br>24 February 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Algorythm"></a>

**By hand in GIMP or Photoshop.** You can do all 128 frames at once:

1. Open the picture and duplicate its layer. The lower layer stays as it is.
2. Make the average on the upper layer. Duplicate it, move the copy down by 1024 pixels, set the copy to an opacity of 50 % and merge it down. Do the same again with 512, 256, 128 and 64 pixels. To move it, use Layer > Transform > Offset in GIMP or Filter > Other > Offset in Photoshop, with "Wrap around". At the end all 32 frames of a column look the same, only the people are blurred.
3. Take the average away. In GIMP set the upper layer to the mode Grain extract and merge it down. In Photoshop choose the lower layer, then Image > Apply Image with the upper layer, Subtract, scale 1, offset 128, and hide the upper layer.
4. Make the contrast eight times stronger: open Levels and set the input to 112 and 144.

The light in column 1 changes after the first half. So with the plain average many pieces of this column turn black or white by hand. The words can still be read.

**With the script.** `the_end.py` compares each half of a frame only with halves that have the same light. So column 1 comes out clearer than by hand.

Each frame holds two pieces, one in the upper half and one in the lower half.

<p align="center">
<img src="result/2_pieces.png" width="760" alt="The same four frames: grey, with darker areas that have straight and round edges. A coloured line parts the upper half from the lower half.">
</p>

### 3. Put the halves in order

The pieces lie on their side and are mirrored. So each half is turned clockwise by 90 degrees and then flipped from left to right. Now it is 32 pixels wide and 64 high.

Each column of the sheet holds a quarter of the height of the letters. From top to bottom the columns are 4, 1, 2, 3. The strip has 66 places side by side, and each is as wide as one half. Places and frames are counted from 0:

- the upper half of frame n goes to place 65 - 2n
- the lower half of frame n goes to place 62 - 2n

**By hand.** The four columns can stay together, so you move 64 slices, not 256 pieces:

1. Turn the whole picture clockwise by 90 degrees and flip it from left to right. Now it is 2048 pixels wide and 256 high. The columns have become rows, with column 1 at the top.
2. Make a new picture of 2112 by 256 pixels. Cut the turned one into 64 upright slices, each 32 pixels wide.
3. Put the 1st slice at 2080 pixels from the left, the 3rd at 2016, the 5th at 1952, always 64 less. These are the upper halves.
4. Put the 2nd slice at 1984, the 4th at 1920, the 6th at 1856, always 64 less. These are the lower halves. The last slice comes to 0.
5. Column 4 is the lowest row now. Cut out this row, 64 pixels high, move the other three down by 64 and put it at the top.

<p align="center">
<a href="result/3_square.png"><img src="../../.github/readme/solutions/step-20-3_square.avif" width="760" alt="Open the full image. A grey strip with the words the end in very wide letters, cut into slices"></a>
</p>

The pieces give the words. But the frames are still square, and the letters are very wide.

**How the order was found.** A script tried the orders. `try_orders.py` does it again in a short form. In the right order a line that ends in one half goes on in the next one. The script tries the possible places of the halves and measures how well the edges fit. This order fits best, and none of 300 random orders comes near it. Then it draws all 24 orders of the four columns, and the eye chooses: only one gives two words. It is the seventh strip in the right column.

<p align="center">
<a href="result/3_all_orders.png"><img src="../../.github/readme/solutions/step-20.avif" width="760" alt="Open the full image. 24 strips, one for each order of the columns. Only the strip 4, 1, 2, 3 shows whole letters."></a>
</p>

One mistake on the way: at first the strip was closed to a ring, and an empty slice fell into the middle of the d. But the line has a beginning and an end.

### 4. Stretch the frames to 16:9

This is the shape of a wide screen. The pieces lie on their side, so the width of a frame is the height of the strip.

- **In GIMP or Photoshop:** change the height of the strip from 256 to 455 pixels and keep the width.
- **With the script:** `the_end.py` does it at the end.

<p align="center">
<a href="result/4_wide.png"><img src="../../.github/readme/solutions/step-20-4_wide.avif" width="760" alt="Open the full image. The same strip, higher: the words the end in letters of normal width"></a>
</p>

The strip is the same one, and now the letters look normal. Places 1 and 64 stay empty, because no frame holds them. Place 64 belongs to the d. The strip is raw, and nothing is drawn in.

The pictures on the map were made in the same order, but with another way of evening out the light. So the noise looks a little different there.

### 5. Name the font

Only with letters of normal width could the font be found. It is Arial or a very similar one. This picture is not from the game: it shows the same words set in Arial.

<p align="center">
<img src="result/5_arial.webp" width="760" alt="The words the end in black Arial letters on a light ground">
</p>

To compare, write "the end" in Arial in your own editor and lay it over the strip.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

- **Watching the frames run.** Members made a moving picture from the frames, and <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar of Kappa">&nbsp;**Kappa** brought the four screens under the bunker back in a mod. While the frames run, only dark pieces slide over them, and the words can hardly be made out.
- **Taking it for a film effect.** In 2019 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** thought of an ordinary film filter.<br>24 February 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, TranceFormation"></a>
- **An earlier try to take the letters out.** In 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** remembered one, and that the letters were most likely judged to mean nothing.<br>12 July 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 12 July 2020, Pitch Bright"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Why does the sheet contain the words "the end"? They could be a title card from a cut ending or the closing title of an old film used for noise. Both are guesses. The words appear in both the PC and Android files.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Whose ideas led here

</div>

- 2016: **Atøm** found the sheet in the game files and showed it on Steam<br>24 July 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 24 July 2016, Atøm"></a>
- 2016: **i_hate_drm** made a moving picture from the frames<br>25 July 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 25 July 2016, i_hate_drm"></a>
- 2019: <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar of Algorythm">&nbsp;**Algorythm** made the noise stronger and saw that each frame is split into top and bottom<br>24 February 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Algorythm"></a>
- 2019: <img src="../../media/faces/7e4edb681efa71bd.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pickles">&nbsp;**Pickles** thought that there may be a hidden message in the lined up frames, but took it for noise<br>24 February 2019, Pickles <a href="https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Pickles"></a>
- 2019: <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** saw letters turned by 90 degrees<br>24 February 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Pitch Bright"></a>
- 2020: <img src="../../media/faces/529fe4662915aaec.avif" width="20" height="20" align="absmiddle" alt="Avatar of HurgBurg">&nbsp;**HurgBurg** saw cut up letters and numbers that slide upwards<br>12 July 2020, HurgBurg <a href="https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 12 July 2020, HurgBurg"></a>
- 2025: **pingwheel** saw letters and asked what the word is<br>27 December 2025, pingwheel <a href="https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 December 2025, pingwheel"></a>
- 2026: <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar of Kappa">&nbsp;**Kappa** put the pieces in order and read the words

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>scripts/<wbr>take_<wbr>picture.py</code> <a href="scripts/take_picture.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/take_picture.py"></a><br>Takes the picture out of your own copy of the game<br>Made for this map |
| <code>scripts/<wbr>the_<wbr>end.py</code> <a href="scripts/the_end.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/the_end.py"></a><br>Takes the still picture away and joins the pieces to the words<br>Made for this map |
| <code>scripts/<wbr>try_<wbr>orders.py</code> <a href="scripts/try_orders.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/try_orders.py"></a><br>Tries the orders of the half frames and of the columns of the sheet<br>Made for this map |
| <code>result/<wbr>1_<wbr>frames.png</code> <a href="result/1_frames.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_frames.png"></a><br>One frame from each column of the sheet<br>Comes out of `scripts/the_end.py` |
| <code>result/<wbr>2_<wbr>pieces.png</code> <a href="result/2_pieces.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_pieces.png"></a><br>The same frames without the still picture<br>Comes out of `scripts/the_end.py` |
| <code>result/<wbr>2_<wbr>pieces_<wbr>all.png</code> <a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_pieces_all.png"></a><br>What is left of all 128 frames<br>Comes out of `scripts/the_end.py` |
| <code>result/<wbr>3_<wbr>all_<wbr>orders.png</code> <a href="result/3_all_orders.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_all_orders.png"></a><br>The 24 orders of the four columns<br>Comes out of `scripts/try_orders.py` |
| <code>result/<wbr>3_<wbr>square.png</code> <a href="result/3_square.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_square.png"></a><br>The words from square frames<br>Comes out of `scripts/the_end.py` |
| <code>result/<wbr>4_<wbr>wide.png</code> <a href="result/4_wide.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_wide.png"></a><br>The same strip with the frames at 16:9<br>Comes out of `scripts/the_end.py` |
| <code>result/<wbr>5_<wbr>arial.webp</code> <a href="result/5_arial.webp"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/5_arial.webp"></a><br>The same words set in Arial, not from the game<br>Made for this map |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **AssetRipper** <a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetRipper"></a><br>Takes pictures out of Unity games, with windows and buttons |
| **AssetStudio** <a href="https://github.com/Perfare/AssetStudio"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetStudio"></a><br>Does the same. No longer updated by its author |
| **UnityPy** <a href="https://github.com/K0lb3/UnityPy"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · UnityPy"></a><br>Python library that take_picture.py uses |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · GIMP"></a><br>Free picture editor for the way by hand |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
