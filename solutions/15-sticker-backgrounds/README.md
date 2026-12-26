<div align="center">

# The nine backgrounds of the stickers

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

A white sticker sealed the bag around the Collector’s Edition of INSIDE. Faint dots behind the large symbol form part of a picture. Join nine backgrounds and compare the letters with an address from the chat.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=nine-sticker-backgrounds-give-address)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to assemble the picture

</div>

**By hand.** Use GIMP and a calculator. Each photo in [materials](materials) has the sticker number as its name. Use this number to place the photo.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `15-sticker-backgrounds` and run both commands.

    python -m pip install Pillow
    python scripts/nine_pieces.py

Compare the files in `out` with [the results](result).
The script works offline.

<div align="center">

## What is given

</div>

On 14 December 2019 <img src="../../media/faces/5942e15267dfe2c6.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Phoenix** reported a slash and the number 59 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/655544476131000339)). On 5 January 2020 Zet described the sticker on the paper bag ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/663508123696234537)). The dot, dash or slash in the middle can change even when the background repeats. On 20 March 2020 rono explained this distinction ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/690407910148276245)).

The nine crops come from [Twinysam’s catalogue](https://github.com/twinysam/INSIDE-ARG/blob/master/stickers.md). Each shows the centre in grey, 450 by 450 pixels, with the number outside the crop. The number was on the right in 059 and 182. We turned those photos 90° clockwise to put the number at the bottom.

On 14 December 2019 kobutsu shared photos from **Dareitus** ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/655530872182800395)) and identified 171 the next day ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/655592380266840077)). <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** credits 328 to **mepo_pines** via dragonslayer875 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915)). The catalogue dates 132 from <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** to 2 January 2020. We found no separate post for that photo.

<div align="center">

## Step by step

</div>

### 1. Find the dots around the large symbol

On 26 January 2020 dragonslayer875 asked about the pattern around the symbol ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915)). <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** saw `4` and `8` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905344305922078)). <img src="../../media/faces/b5381a6c3ab6067f.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**HTML_Earth** shared a photo ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671007784543977543)). Athelas saw a faint picture after enlargement ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671032449937178665)).

**By hand.** Open [242.png](materials/242.png) in GIMP. Choose Colors → Levels. Use the perceptual scale. Set the black input to 184 and the white input to 208. Keep gamma at 1 and the output range at 0 to 255. Confirm and choose Colors → Invert. Look above the dash.

**With the script.** `nine_pieces.py` shows the crop and its negative side by side. We chose the levels for these photos. The posts give no exact settings.

<p align="center">
<img src="result/1_points.png" width="640" alt="Sticker 242 before and after the contrast change, with dots above the dash">
</p>

### 2. Sort the backgrounds by number

On 26 January 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** proposed nine backgrounds ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671042954407968788)). Stickers 059 and 248 had the same one ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671043245328957465)). Their numbers differ by 189, or 21 times 9 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671043279722381323)). On 1 February Pitch Bright put I first because A corresponded to 001 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/673186638943485952)).

**By hand.** Divide each number by 9. Keep the remainder. For example, `171 = 19 × 9 + 0` gives I. For `334 = 37 × 9 + 1` use A. Read the rows from left to right, starting at zero.

**With the script.** `nine_pieces.py` prints the division for each sticker. In the diagram each box gives the sticker number, the remainder in blue and the letter in gold.

<p align="center">
<img src="result/2_order.png" width="580" alt="I A B, C D E, F G H in order of remainders 0 to 8">
</p>
### 3. Join the nine pieces

On 21 February 2020 <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** recognised the printer ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/680421234244059170)). <img src="../../media/faces/c76cb7209b43df5c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Biscy** shared a drawing on 18 March ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/689932937554034708)). On 20 March <img src="../../media/faces/a2cd8e1adf2224f0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Boognish** posted sticker 066 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/690392081583177739)). Eleven minutes later <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** posted the [first drawing with all nine parts](result/members/2020-03-20_aperson1_unknown.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/690395145245425724)).

We used a later example for A, sticker 334 from <img src="../../media/faces/e709c5552b34c24f.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**midway23** on 13 April 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/699065915123433522)). Other choices of stickers change the large symbols in the square.

**By hand in GIMP.** Each row below gives the number, the two input levels and the offsets X and Y in pixels.

    I  171   160 201     0   0
    A  334   212 226   450   0
    B  182   203 237   900   0
    C  066   213 241     0 450
    D  328   208 226   450 450
    E  059   197 225   900 450
    F  132   227 244     0 900
    G  097   153 178   450 900
    H  242   184 208   900 900

1. Create a 1350 by 1350 image. Choose File → Open as Layers and select the nine original PNG files in `materials`.
2. For each layer choose Layer → Edit Layer Attributes. Enter the X and Y offsets for its number.
3. Apply step 1 once per layer with the levels in the table. Add a transparent layer. Trace the letters with the Pencil tool, as in the drawing from aperson1.

**With the script.** `nine_pieces.py` joins the photos. Compare the marks above the bottom row of symbols with the drawing. You must read the letters yourself.

<p align="center">
<img src="result/3_square.png" width="600" alt="Nine backgrounds with faint letters above the lower row of large symbols">
</p>

### 4. Compare a guess with the address

On 22 March 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** read `534brn9` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/691099829975122011)). That day <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** listed several possibilities, including `dat/534brn953f9rnd` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/691105332608368691)). On 6 April <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** compared typefaces ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/696794850342731826)).

On 21 April 2020 **Panda/Conor** posted the full address ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702048976941350932)) from a public file listing ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049047107731526)). <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** recognised the sticker address ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049654040166451)). The path is `dat/534brn9653f9j8mmd`.

**By hand.** Open [the two readings](materials/readings.txt). Both start with `dat/534brn9`. The April line has a `6` before `53f9` and ends in `j8mmd`.

**With the script.** `nine_pieces.py` copies both lines from the posts into the picture. It cannot recover the address from the dots alone.

<p align="center">
<img src="result/4_address.png" width="640" alt="One guess from March above the path from April">
</p>

<div align="center">

## What did not work

</div>

- On 28 January 2020 abho found that high contrast made the characters harder to see ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671518581971877898)).
- On 21 April 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** doubted that the players could have read `mmd` from the photographs ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702151385407553636)).

<div align="center">

## Later checks

</div>

On 28 April 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** put the [photos and the address together](result/members/2020-04-28_Pitch-Bright_StickerSolution.png) ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/704767641499205693)). On 28 February 2023 <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** checked the dates. The 26th sticker completed the set of nine backgrounds ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1080178049796034676)).

<div align="center">

## Open questions

</div>

On 11 January 2020 PitchBright asked on Steam whether anyone had bought the Collector’s Edition ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1736634807196072539)). On 19 January ucchon replied that they could not buy it ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3974924520877210525)). That reply contains no photo.

On 21 April 2020 <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** asked how <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** recognised the address ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050186318446692)). Twinysam pointed to the letters across the nine photos ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050242710863875)) and said the exact characters had been uncertain ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050596823498764)). The posts give no way to read every character from the photos alone.

On 5 January 2021 <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** asked about the small marks ([Discord](https://discord.com/channels/460626942190813184/673252225396637720/796102161288658984)). <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** replied ([Discord](https://discord.com/channels/460626942190813184/673252225396637720/796102311578435614)) with the explanation from rono of 20 March 2020 ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/690407910148276245)).

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 20 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/171.png](materials/171.png) | A detail of sticker 171, pattern I | Rebuilt for this map after Dareitus, [14 December 2019](https://discord.com/channels/460626942190813184/461275526716194818/655530872182800395) |
| [materials/334.png](materials/334.png) | A detail of sticker 334, pattern A | Rebuilt for this map after midway23, [13 April 2020](https://discord.com/channels/460626942190813184/461275582970462209/699065915123433522) |
| [materials/182.png](materials/182.png) | A detail of sticker 182, pattern B | Rebuilt for this map after midmelon, [19 February 2020](https://discord.com/channels/460626942190813184/461275582970462209/679602539343118341) |
| [materials/066.png](materials/066.png) | A detail of sticker 066, pattern C | Rebuilt for this map after Boognish, [20 March 2020](https://discord.com/channels/460626942190813184/461275582970462209/690392081583177739) |
| [materials/328.png](materials/328.png) | A detail of sticker 328, pattern D | Rebuilt for this map after mepo_pines, [26 January 2020](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915) |
| [materials/059.png](materials/059.png) | A detail of sticker 059, pattern E | Rebuilt for this map after Phoenix, [15 December 2019](https://discord.com/channels/460626942190813184/461275582970462209/655633144510283786) |
| [materials/132.png](materials/132.png) | A detail of sticker 132, pattern F | Rebuilt for this map after Pitch Bright, [2 January 2020](https://github.com/twinysam/INSIDE-ARG/blob/master/images/stickers/132.jpg) |
| [materials/097.png](materials/097.png) | A detail of sticker 097, pattern G | Rebuilt for this map after HTML_Earth, [26 January 2020](https://discord.com/channels/460626942190813184/461275582970462209/671007784543977543) |
| [materials/242.png](materials/242.png) | A detail of sticker 242, pattern H | Rebuilt for this map after Depunked, [14 January 2020](https://discord.com/channels/460626942190813184/461275582970462209/666449330324111412) |
| [materials/readings.txt](materials/readings.txt) | One March guess and the April address | Rebuilt for this map after aperson1 and Panda/Conor, [21 April 2020](https://discord.com/channels/460626942190813184/461275582970462209/702048976941350932) |
| [materials/members/2020-03-18_Biscy_collector.svg](materials/members/2020-03-18_Biscy_collector.svg) | The sticker drawing in SVG | Original by Biscy, [18 March 2020](https://discord.com/channels/460626942190813184/461275582970462209/689932937554034708) |
| [materials/members/2020-04-06_Raezores_INSIDE_CODES_fonts.docx](materials/members/2020-04-06_Raezores_INSIDE_CODES_fonts.docx) | A comparison of typefaces | Original by Raezores, [6 April 2020](https://discord.com/channels/460626942190813184/461275582970462209/696794850342731826) |
| [scripts/nine_pieces.py](scripts/nine_pieces.py) | Adjust contrast and arrange nine pieces by remainder | Rebuilt for this map after HTML_Earth and Pitch Bright, [1 February 2020](https://discord.com/channels/460626942190813184/461275582970462209/673186638943485952) |
| [result/1_points.png](result/1_points.png) | The dots above the dash on 242 | Comes out of `scripts/nine_pieces.py` |
| [result/2_order.png](result/2_order.png) | Sticker number, remainder and letter | Comes out of `scripts/nine_pieces.py` |
| [result/3_square.png](result/3_square.png) | Nine backgrounds in a square | Comes out of `scripts/nine_pieces.py` |
| [result/4_address.png](result/4_address.png) | The two readings on separate lines | Comes out of `scripts/nine_pieces.py` |
| [result/4_paths.txt](result/4_paths.txt) | The two readings as text | Comes out of `scripts/nine_pieces.py` |
| [result/members/2020-03-20_aperson1_unknown.png](result/members/2020-03-20_aperson1_unknown.png) | The first drawing with all nine pieces | Original by aperson1, [20 March 2020](https://discord.com/channels/460626942190813184/461275582970462209/690395145245425724) |
| [result/members/2020-04-28_Pitch-Bright_StickerSolution.png](result/members/2020-04-28_Pitch-Bright_StickerSolution.png) | The photos and the address together | Original by Pitch Bright, [28 April 2020](https://discord.com/channels/460626942190813184/462637922944811028/704767641499205693) |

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
| [Catalogue of the stickers](https://github.com/twinysam/INSIDE-ARG/blob/master/stickers.md) | Twinysam | Twinysam listed the photos, numbers and patterns. |
| [GIMP](https://www.gimp.org/) |  | Adjust the levels and make a square with nine layers. |

</div>

<!-- /links -->
