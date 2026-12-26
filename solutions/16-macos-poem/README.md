<div align="center">

# The macOS printer and a poem

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

The printer in INSIDE for macOS gives dots and dashes. The spaces show where each line fits in a poem by **E. E. Cummings**. The dots mark a message.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=macos-printer-16-strings)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Open [the poem](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) beside `materials/masks.txt`. Use a fixed-width font. Save only the 16 lines as `poem.txt` in UTF-8. Keep punctuation and spaces.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `16-macos-poem` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/poem_overlay.py poem.txt

Compare `out` with [the results](result). Without `poem.txt`, omit the argument. This checks the saved positions and the 34 marked letters only.

<div align="center">

## What is given

</div>

On 24 June 2020, kobutsu reported the macOS release ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578)). oliver posted the first line ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506)). On 25 June, <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**shikshake** counted 16 distinct lines in 100 trials ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227)). Use the order from <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268)).

<div align="center">

## Step by step

</div>

### 1. Restore a space

On 25 June 2020, <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** noticed a missing space ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346)) and checked the spreadsheet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049)). Split the first group of 12 dashes after dash 4. Compare the result with `masks.txt`. The script checks this one change.

<p align="center">
<img src="result/1_space.png" width="760" alt="The missing space">
</p>

### 2. Match the spaces

On 25 June 2020, **EitherOr** suggested placing the dots over text ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042)). <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Mykonos** chose the poem from the windows in folder 03 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926)). Count punctuation too ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517)). The first line has groups of 4, 4, 4, 8 and 10 characters. Place printer line 11 below it. Read the letters above its six dots. The script matches group lengths for every line.

<p align="center">
<img src="result/2_overlay.png" width="760" alt="Mask 11 gives HIBERN">
</p>

### 3. Read in the order of the poem

<img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Mykonos** matched all 16 lines on 25 June 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716)). <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**shikshake** shared the table ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115)). Read each row from left to right. Lines 12 and 16 give no letters. Mykonos posted the answer ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964)). Each column below shows the poem line, printer line and letters. The script checks the joined letters against that answer.

<p align="center">
<img src="result/3_message.png" width="760" alt="All 16 pairs">
</p>

<div align="center">

## What did not work

</div>

On 25 June 2020, <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** doubted that spaces would help ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530)). Without spaces, the lengths no longer identify the pairs. The table now returns HTTP 410. <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** saved the rows on 25 June ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852)). The copy matches [the corrected file by Bob_blib](materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt).

<div align="center">

## Open questions

</div>

Did the printer itself include the spaces? On 25 June 2020, **thingy** asked ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294)). <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** answered yes ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203)). On 26 June, <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** showed the overlap ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113)).

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 11 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/members/2020-06-25_aperson1_order.txt](materials/members/2020-06-25_aperson1_order.txt) | Order of discovery | Original by aperson1, [25 June 2020](https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268) |
| [materials/members/2020-06-25_shikshake_codes.txt](materials/members/2020-06-25_shikshake_codes.txt) | First list | Original by shikshake, [25 June 2020](https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162) |
| [materials/members/2020-06-25_Twinysam_bits.txt](materials/members/2020-06-25_Twinysam_bits.txt) | Zeros and ones | Original by Twinysam, [25 June 2020](https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862) |
| [materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt](materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt) | Corrected list | Original by Bob_blib, [25 June 2020](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049) |
| [materials/masks.txt](materials/masks.txt) | Dots and dashes in plain text | Rebuilt for this map after Bob_blib, [25 June 2020](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049) |
| [materials/positions.txt](materials/positions.txt) | Only the marked letters | Rebuilt for this map after Mykonos, [25 June 2020](https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964) |
| [scripts/poem_overlay.py](scripts/poem_overlay.py) | Match the spaces | Rebuilt for this map after EitherOr, Mykonos and shikshake, [25 June 2020](https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042) |
| [result/1_space.png](result/1_space.png) | The missing space | Comes out of `scripts/poem_overlay.py` |
| [result/2_overlay.png](result/2_overlay.png) | Mask 11 gives HIBERN | Comes out of `scripts/poem_overlay.py` |
| [result/3_message.png](result/3_message.png) | All 16 pairs | Comes out of `scripts/poem_overlay.py` |
| [result/letters.txt](result/letters.txt) | The 34 letters | Comes out of `scripts/poem_overlay.py` |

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
| [pity this busy monster, manunkind](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) | E. E. Cummings | Mykonos used the poem. |

</div>

<!-- /links -->
