<div align="center">

# The words "the end" on a cut sheet of frames

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

The files of INSIDE hold a picture named FX_TheSecretScreens, a sheet of 128 small frames. Read each column from the bottom row to the top. The people go limp and fall beneath a layer of noise. The finished game never shows this sheet, it is cut content. On 24 December 2026 <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** read two words in the noise. With the files here and your own copy of the game you can do it again, by hand or with scripts.

- [This find on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=words-end-noise-four-films)
- [All solved puzzles that you can repeat](../README.md)

<div align="center">

## What you need

</div>

- **The game.** The steps were checked with the PC version from Steam.
- **By hand:** a program that takes pictures out of Unity games, for example [AssetRipper](https://github.com/AssetRipper/AssetRipper), and a picture editor like GIMP or Photoshop.
- **With scripts:** Python 3 with numpy and Pillow, and UnityPy for step 1. [How to download one folder](../README.md#one-folder)

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "C:/Program Files (x86)/Steam/steamapps/common/INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

Put the folder of your own game between the quotation marks. The scripts only read the game. They write their pictures into the folder `out`, and each one says at the end whether the result is right. The right pictures are in `result`.

`try_orders.py` runs without the game too: it takes what is left of the frames from [2_pieces_all.png](result/2_pieces_all.png).

<div align="center">

## What is given

</div>

The sheet of frames, one picture in the files of the game. It is a part of the game, so it is not in this folder. Step 1 says where to find it in your own copy.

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

<img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** described the way in 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313)): take the average of all frames of a column away from each frame, and make the rest eight times stronger. What stands still disappears. Dark pieces are left, and they look like cut up letters.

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
<img src="result/3_square.png" width="760" alt="A grey strip with the words the end in very wide letters, cut into slices">
</p>

The pieces give the words. But the frames are still square, and the letters are very wide.

**How the order was found.** A script tried the orders. `try_orders.py` does it again in a short form. In the right order a line that ends in one half goes on in the next one. The script tries the possible places of the halves and measures how well the edges fit. This order fits best, and none of 300 random orders comes near it. Then it draws all 24 orders of the four columns, and the eye chooses: only one gives two words. It is the seventh strip in the right column.

<p align="center">
<img src="result/3_all_orders.png" width="760" alt="24 strips, one for each order of the columns. Only the strip 4, 1, 2, 3 shows whole letters.">
</p>

One mistake on the way: at first the strip was closed to a ring, and an empty slice fell into the middle of the d. But the line has a beginning and an end.

### 4. Stretch the frames to 16:9

This is the shape of a wide screen. The pieces lie on their side, so the width of a frame is the height of the strip.

- **In GIMP or Photoshop:** change the height of the strip from 256 to 455 pixels and keep the width.
- **With the script:** `the_end.py` does it at the end.

<p align="center">
<img src="result/4_wide.png" width="760" alt="The same strip, higher: the words the end in letters of normal width">
</p>

The strip is the same one, and now the letters look normal. Places 1 and 64 stay empty, because no frame holds them. Place 64 belongs to the d. The strip is raw, and nothing is drawn in.

The pictures on the map were made in the same order, but with another way of evening out the light. So the noise looks a little different there.

### 5. Name the font

Only with letters of normal width could the font be found. It is Arial or a very similar one. This picture is not from the game: it shows the same words set in Arial.

<p align="center">
<img src="result/5_arial.webp" width="760" alt="The words the end in black Arial letters on a light ground">
</p>

To compare, write "the end" in Arial in your own editor and lay it over the strip.

<div align="center">

## What did not work

</div>

- **Watching the frames run.** Members made a moving picture from the frames, and <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** brought the four screens under the bunker back in a mod. While the frames run, only dark pieces slide over them, and the words can hardly be made out.
- **Taking it for a film effect.** In 2019 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800)) thought of an ordinary film filter.
- **An earlier try to take the letters out.** In 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296)) remembered one, and that the letters were most likely judged to mean nothing.

<div align="center">

## What is still unknown

</div>

Why does the sheet contain the words "the end"? They could be a title card from a cut ending or the closing title of an old film used for noise. Both are guesses. The words appear in both the PC and Android files.

<div align="center">

## Whose ideas led here

</div>

- 2016: **Atøm** found the sheet in the game files and showed it on Steam ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342))
- 2016: **i_hate_drm** made a moving picture ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291)) from the frames
- 2019: <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** made the noise stronger and saw that each frame is split into top and bottom ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769))
- 2019: <img src="../../media/faces/7e4edb681efa71bd.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pickles** thought that there may be a hidden message ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023)) in the lined up frames, but took it for noise
- 2019: <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** saw letters turned by 90 degrees ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043))
- 2020: <img src="../../media/faces/529fe4662915aaec.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**HurgBurg** saw cut up letters and numbers ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589)) that slide upwards
- 2025: **pingwheel** saw letters ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122)) and asked what the word is
- 2026: <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** put the pieces in order and read the words

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [scripts/take_picture.py](scripts/take_picture.py) | Takes the picture out of your own copy of the game | Made for this map |
| [scripts/the_end.py](scripts/the_end.py) | Takes the still picture away and joins the pieces to the words | Made for this map |
| [scripts/try_orders.py](scripts/try_orders.py) | Tries the orders of the half frames and of the columns of the sheet | Made for this map |
| [result/1_frames.png](result/1_frames.png) | One frame from each column of the sheet | Comes out of `scripts/the_end.py` |
| [result/2_pieces.png](result/2_pieces.png) | The same frames without the still picture | Comes out of `scripts/the_end.py` |
| [result/2_pieces_all.png](result/2_pieces_all.png) | What is left of all 128 frames | Comes out of `scripts/the_end.py` |
| [result/3_all_orders.png](result/3_all_orders.png) | The 24 orders of the four columns | Comes out of `scripts/try_orders.py` |
| [result/3_square.png](result/3_square.png) | The words from square frames | Comes out of `scripts/the_end.py` |
| [result/4_wide.png](result/4_wide.png) | The same strip with the frames at 16:9 | Comes out of `scripts/the_end.py` |
| [result/5_arial.webp](result/5_arial.webp) | The same words set in Arial, not from the game | Made for this map |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [AssetRipper](https://github.com/AssetRipper/AssetRipper) |  | Takes pictures out of Unity games, with windows and buttons |
| [AssetStudio](https://github.com/Perfare/AssetStudio) |  | Does the same. No longer updated by its author |
| [UnityPy](https://github.com/K0lb3/UnityPy) |  | Python library that take_picture.py uses |
| [GIMP](https://www.gimp.org/) |  | Free picture editor for the way by hand |

</div>

<!-- /links -->
