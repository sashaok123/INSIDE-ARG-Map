<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<div align="center">

# The words "the end" on a cut sheet of frames

</div>

<p align="center"><b>The files of INSIDE hold a picture named FX_TheSecretScreens, a sheet of 128 small frames.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/screen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Read each column from the bottom row to the top.</b><br>
The people go limp and fall beneath a layer of noise.<br>
The finished game never shows this sheet, it is cut content.<br>
On 24 December 2026 <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> read two words in the noise.<br>
With the files here and your own copy of the game you can do it again, by hand or with scripts.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=words-end-noise-four-films"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## What you need

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>The game.</b><br>
The steps were checked with the PC version from Steam.</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetRipper"></a></td><td colspan="2" valign="middle"><b>By hand:</b><br>
a program that takes pictures out of Unity games, for example AssetRipper, and a picture editor like GIMP or Photoshop.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With scripts:</b><br>
Python 3 with numpy and Pillow, and UnityPy for step 1.</td></tr>
</table>

<p align="center"><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a></p>

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "../INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Tip</b><br>
Put the folder of your own game between the quotation marks.<br>
The scripts only read the game.<br>
They write their pictures into the folder <code>out</code>, and each one says at the end whether the result is right.<br>
The right pictures are in <code>result</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · 2_pieces_all.png · result/2_pieces_all.png"></a></td><td colspan="2" valign="middle"><b><code>try_orders.py</code> runs without the game too: it takes what is left of the frames from <code>2_pieces_all.png</code>.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## What is given

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>The sheet of frames, one picture in the files of the game.</b><br>
It is a part of the game, so it is not in this folder.<br>
Step 1 says where to find it in your own copy.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Step by step

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="940" colspan="2" valign="middle"><b>Look at the frames</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/folder.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>In the Steam version the sheet is in the file <code>INSIDE_Data/​sharedassets151.​assets</code>.</b><br>
Open this file in AssetRipper, look for the texture FX_TheSecretScreens and save it as PNG.<br>
<code>take_picture.py</code> does the same.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/number.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The sheet is 256 pixels wide and 2048 high.</b><br>
It has four columns, with column 1 on the left.<br>
Each column has 32 frames, one below the other, and each frame is a square of 64 by 64 pixels.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_frames.png" width="760" alt="Four square frames, one from each column: people in a hall, light in the dark, a person in a spotlight, people on a platform"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>From left to right: column 4 frame 28, column 1 frame 4, column 2 frame 19, column 3 frame 12.</b><br>
Frames are counted from 0.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Take the picture away</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Algorythm"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e7d9d524bf7ba965.avif" width="24" align="absmiddle" alt="Algorythm"></picture>&nbsp;<b>Algorythm</b> &nbsp;<sub>24 February 2019</sub><br>
Algorythm described the way in 2019: take the average of all frames of a column away from each frame, and make the rest eight times stronger.<br>
What stands still disappears.<br>
Dark pieces are left, and they look like cut up letters.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>By hand in GIMP or Photoshop.</b><br>
You can do all 128 frames at once:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Open the picture and duplicate its layer.</b><br>
The lower layer stays as it is.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Make the average on the upper layer.</b><br>
Duplicate it, move the copy down by 1024 pixels, set the copy to an opacity of 50 % and merge it down.<br>
Do the same again with 512, 256, 128 and 64 pixels.<br>
To move it, use Layer > Transform > Offset in GIMP or Filter > Other > Offset in Photoshop, with "Wrap around".<br>
At the end all 32 frames of a column look the same, only the people are blurred.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Take the average away.</b><br>
In GIMP set the upper layer to the mode Grain extract and merge it down.<br>
In Photoshop choose the lower layer, then Image > Apply Image with the upper layer, Subtract, scale 1, offset 128, and hide the upper layer.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Make the contrast eight times stronger: open Levels and set the input to 112 and 144.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The light in column 1 changes after the first half.</b><br>
So with the plain average many pieces of this column turn black or white by hand.<br>
The words can still be read.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With the script.</b><br>
<code>the_end.py</code> compares each half of a frame only with halves that have the same light.<br>
So column 1 comes out clearer than by hand.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Each frame holds two pieces, one in the upper half and one in the lower half.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/2_pieces.png" width="760" alt="The same four frames: grey, with darker areas that have straight and round edges. A coloured line parts the upper half from the lower half."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="940" colspan="2" valign="middle"><b>Put the halves in order</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The pieces lie on their side and are mirrored.</b><br>
So each half is turned clockwise by 90 degrees and then flipped from left to right.<br>
Now it is 32 pixels wide and 64 high.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Each column of the sheet holds a quarter of the height of the letters.</b><br>
From top to bottom the columns are 4, 1, 2, 3.<br>
The strip has 66 places side by side, and each is as wide as one half.<br>
Places and frames are counted from 0:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>the upper half of frame n goes to place 65 - 2n</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>the lower half of frame n goes to place 62 - 2n</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>By hand.</b><br>
The four columns can stay together, so you move 64 slices, not 256 pieces:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Turn the whole picture clockwise by 90 degrees and flip it from left to right.</b><br>
Now it is 2048 pixels wide and 256 high.<br>
The columns have become rows, with column 1 at the top.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Make a new picture of 2112 by 256 pixels.</b><br>
Cut the turned one into 64 upright slices, each 32 pixels wide.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Put the 1st slice at 2080 pixels from the left, the 3rd at 2016, the 5th at 1952, always 64 less.</b><br>
These are the upper halves.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Put the 2nd slice at 1984, the 4th at 1920, the 6th at 1856, always 64 less.</b><br>
These are the lower halves.<br>
The last slice comes to 0.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Column 4 is the lowest row now.</b><br>
Cut out this row, 64 pixels high, move the other three down by 64 and put it at the top.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20-3_square.avif" width="760" alt="A grey strip with the words the end in very wide letters, cut into slices"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>The pieces give the words.</b><br>
But the frames are still square, and the letters are very wide.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/search.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>How the order was found.</b><br>
A script tried the orders.<br>
<code>try_orders.py</code> does it again in a short form.<br>
In the right order a line that ends in one half goes on in the next one.<br>
The script tries the possible places of the halves and measures how well the edges fit.<br>
This order fits best, and none of 300 random orders comes near it.<br>
Then it draws all 24 orders of the four columns, and the eye chooses: only one gives two words.<br>
It is the seventh strip in the right column.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20.avif" width="760" alt="24 strips, one for each order of the columns. Only the strip 4, 1, 2, 3 shows whole letters."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/warning.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>One mistake on the way: at first the strip was closed to a ring, and an empty slice fell into the middle of the d.</b><br>
But the line has a beginning and an end.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Stretch the frames to 16:9</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/screen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>This is the shape of a wide screen.</b><br>
The pieces lie on their side, so the width of a frame is the height of the strip.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>In GIMP or Photoshop:</b><br>
change the height of the strip from 256 to 455 pixels and keep the width.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With the script:</b><br>
<code>the_end.py</code> does it at the end.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20-4_wide.avif" width="760" alt="The same strip, higher: the words the end in letters of normal width"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>The strip is the same one, and now the letters look normal.</b><br>
Places 1 and 64 stay empty, because no frame holds them.<br>
Place 64 belongs to the d.<br>
The strip is raw, and nothing is drawn in.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The pictures on the map were made in the same order, but with another way of evening out the light.</b><br>
So the noise looks a little different there.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Name the font</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/review.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Kappa compared the lettering with Arial after correcting the width.</b><br>
It is Arial or a very similar one.<br>
This picture is not from the game: it shows the same words set in Arial.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_arial.webp" width="760" alt="The words the end in black Arial letters on a light ground"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>To compare, write "the end" in Arial in your own editor and lay it over the strip.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## What did not work

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/play.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Watching the frames run.</b><br>
Members made a moving picture from the frames, and <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> brought the four screens under the bunker back in a mod.<br>
While the frames run, only dark pieces slide over them, and the words can hardly be made out.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, TranceFormation"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>24 February 2019</sub><br>
<b>Taking it for a film effect.</b><br>
In 2019 TranceFormation thought of an ordinary film filter.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 12 July 2020, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>12 July 2020</sub><br>
<b>An earlier try to take the letters out.</b><br>
In 2020 Pitch Bright remembered one, and that the letters were most likely judged to mean nothing.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Open questions

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Why does the sheet contain the words "the end"?</b><br>
They could be a title card from a cut ending or the closing title of an old film used for noise.<br>
Both are guesses.<br>
The words appear in both the PC and Android files.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Whose ideas led here

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 24 July 2016, Atøm"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-atom.avif" width="24" align="absmiddle" alt="Atøm"></picture>&nbsp;<b>Atøm</b> &nbsp;<sub>24 July 2016</sub><br>
2016: <b>Atøm</b> found the sheet in the game files and showed it on Steam</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 25 July 2016, i_hate_drm"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-i_hate_drm.avif" width="24" align="absmiddle" alt="i_hate_drm"></picture>&nbsp;<b>i&#95;hate&#95;drm</b> &nbsp;<sub>25 July 2016</sub><br>
2016: <b>i_hate_drm</b> made a moving picture from the frames</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Algorythm"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e7d9d524bf7ba965.avif" width="24" align="absmiddle" alt="Algorythm"></picture>&nbsp;<b>Algorythm</b> &nbsp;<sub>24 February 2019</sub><br>
2019: Algorythm made the noise stronger and saw that each frame is split into top and bottom</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Pickles"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/7e4edb681efa71bd.avif" width="24" align="absmiddle" alt="Pickles"></picture>&nbsp;<b>Pickles</b> &nbsp;<sub>24 February 2019</sub><br>
2019: Pickles thought that there may be a hidden message in the lined up frames, but took it for noise</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 24 February 2019, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>24 February 2019</sub><br>
2019: Pitch Bright saw letters turned by 90 degrees</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 12 July 2020, HurgBurg"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/529fe4662915aaec.avif" width="24" align="absmiddle" alt="HurgBurg"></picture>&nbsp;<b>HurgBurg</b> &nbsp;<sub>12 July 2020</sub><br>
2020: HurgBurg saw cut up letters and numbers that slide upwards</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 December 2025, pingwheel"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="pingwheel"></picture>&nbsp;<b>pingwheel</b> &nbsp;<sub>27 December 2025</sub><br>
2025: <b>pingwheel</b> saw letters and asked what the word is</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/history.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>2026: <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> put the pieces in order and read the words</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Files in this folder

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">File</th><th colspan="2" valign="middle">What it is · Where it comes from</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="scripts/take_picture.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/take_picture.py"></a></td><td width="880" colspan="2" valign="middle"><b><code>scripts/take_​picture.py</code></b><br>
Takes the picture out of your own copy of the game<br>
Made for this map</td></tr>
<tr><td align="center" valign="middle"><a href="scripts/the_end.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/the_end.py"></a></td><td colspan="2" valign="middle"><b><code>scripts/the_end.py</code></b><br>
Takes the still picture away and joins the pieces to the words<br>
Made for this map</td></tr>
<tr><td align="center" valign="middle"><a href="scripts/try_orders.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/try_orders.py"></a></td><td colspan="2" valign="middle"><b><code>scripts/try_​orders.py</code></b><br>
Tries the orders of the half frames and of the columns of the sheet<br>
Made for this map</td></tr>
<tr><td align="center" valign="middle"><a href="result/1_frames.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/1_frames.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_frames.png</code></b><br>
One frame from each column of the sheet<br>
Comes out of <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_pieces.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_pieces.png</code></b><br>
The same frames without the still picture<br>
Comes out of <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_pieces_all.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_pieces_​all.png</code></b><br>
What is left of all 128 frames<br>
Comes out of <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_all_orders.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/3_all_orders.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_all_​orders.png</code></b><br>
The 24 orders of the four columns<br>
Comes out of <code>scripts/try_​orders.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_square.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/3_square.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_square.png</code></b><br>
The words from square frames<br>
Comes out of <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_wide.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/4_wide.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_wide.png</code></b><br>
The same strip with the frames at 16:9<br>
Comes out of <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_arial.webp"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/5_arial.webp"></a></td><td colspan="2" valign="middle"><b><code>result/5_arial.webp</code></b><br>
The same words set in Arial, not from the game<br>
Made for this map</td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">By · What it is</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetRipper"></a></td><td width="880" colspan="2" valign="middle"><b>AssetRipper</b><br>
Takes pictures out of Unity games, with windows and buttons</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/Perfare/AssetStudio"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetStudio"></a></td><td colspan="2" valign="middle"><b>AssetStudio</b><br>
Does the same.<br>
No longer updated by its author</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/K0lb3/UnityPy"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · UnityPy"></a></td><td colspan="2" valign="middle"><b>UnityPy</b><br>
Python library that take_picture.py uses</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · GIMP"></a></td><td colspan="2" valign="middle"><b>GIMP</b><br>
Free picture editor for the way by hand</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
