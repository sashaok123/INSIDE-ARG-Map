<div align="center">

# Printeren på macOS og et digt

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

Printeren i INSIDE til macOS giver prikker og streger. Mellemrummene viser, hvor hver linje passer i et digt af **E. E. Cummings**. Prikkerne markerer en besked.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=macos-printer-16-strings)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Åbn [digtet](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) ved siden af `materials/masks.txt`. Brug en skrifttype med fast tegnbredde. Gem kun de 16 linjer som `poem.txt` i UTF-8. Bevar tegnsætning og mellemrum.

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `16-macos-poem`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/poem_overlay.py poem.txt

Sammenlign `out` med [facit](result). Udelad `poem.txt`, hvis du ikke har teksten. Så tjekker programmet kun de gemte placeringer og de 34 markerede bogstaver.

<div align="center">

## Det har du fra starten

</div>

Den 24. juni 2020 skrev kobutsu om udgivelsen til macOS ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578)). oliver delte første linje ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506)). Den 25. juni talte <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**shikshake** 16 forskellige linjer i 100 forsøg ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227)). Brug rækkefølgen fra <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268)).

<div align="center">

## Trin for trin

</div>

### 1. Genskab et mellemrum

Den 25. juni 2020 savnede <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** et mellemrum ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346)) og tjekkede regnearket ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049)). Del de første 12 streger efter streg 4. Sammenlign med `masks.txt`. Programmet tjekker denne ene ændring.

<p align="center">
<img src="result/1_space.png" width="760" alt="Det manglende mellemrum">
</p>

### 2. Få mellemrummene til at passe

Den 25. juni 2020 foreslog **EitherOr** at lægge prikkerne over tekst ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042)). <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Mykonos** valgte digtet fra ruderne i mappe 03 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926)). Tæl også tegnsætningen med ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517)). Første linje har grupper på 4, 4, 4, 8 og 10 tegn. Læg printerens linje 11 under den. Læs bogstaverne over de seks prikker. Programmet sammenligner gruppernes længder for hver linje.

<p align="center">
<img src="result/2_overlay.png" width="760" alt="Linje 11 giver HIBERN">
</p>

### 3. Læs i digtets rækkefølge

<img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Mykonos** fandt alle 16 par den 25. juni 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716)). <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**shikshake** delte tabellen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115)). Læs fra venstre mod højre. Linje 12 og 16 giver ingen bogstaver. Mykonos delte svaret ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964)). Hver kolonne viser digtets linje, printerens linje og bogstaverne. Programmet tjekker dem mod svaret.

<p align="center">
<img src="result/3_message.png" width="760" alt="Alle 16 par">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 25. juni 2020 tvivlede <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** på, at mellemrummene hjalp ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530)). Uden dem kan man ikke skelne alle par på længden. Tabellen giver nu HTTP 410. <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** gemte linjerne den 25. juni ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852)). Kopien er identisk med [den rettede fil fra Bob_blib](materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt).

<div align="center">

## Åbne spørgsmål

</div>

Var mellemrummene med på udskriften? Det spurgte **thingy** om den 25. juni 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294)). <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** svarede ja ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203)). Den 26. juni viste <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi**, hvordan linjerne lå over hinanden ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113)).

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 11 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/members/2020-06-25_aperson1_order.txt](materials/members/2020-06-25_aperson1_order.txt) | Fundrækkefølge | Original af aperson1, [den 25. juni 2020](https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268) |
| [materials/members/2020-06-25_shikshake_codes.txt](materials/members/2020-06-25_shikshake_codes.txt) | Første liste | Original af shikshake, [den 25. juni 2020](https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162) |
| [materials/members/2020-06-25_Twinysam_bits.txt](materials/members/2020-06-25_Twinysam_bits.txt) | Nuller og ettaller | Original af Twinysam, [den 25. juni 2020](https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862) |
| [materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt](materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt) | Rettet liste | Original af Bob_blib, [den 25. juni 2020](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049) |
| [materials/masks.txt](materials/masks.txt) | Prikker og streger som tekst | Genskabt til kortet efter Bob_blib, [den 25. juni 2020](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049) |
| [materials/positions.txt](materials/positions.txt) | Kun de markerede bogstaver | Genskabt til kortet efter Mykonos, [den 25. juni 2020](https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964) |
| [scripts/poem_overlay.py](scripts/poem_overlay.py) | Find de ens mellemrum | Genskabt til kortet efter EitherOr, Mykonos og shikshake, [den 25. juni 2020](https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042) |
| [result/1_space.png](result/1_space.png) | Det manglende mellemrum | Resultat af `scripts/poem_overlay.py` |
| [result/2_overlay.png](result/2_overlay.png) | Linje 11 giver HIBERN | Resultat af `scripts/poem_overlay.py` |
| [result/3_message.png](result/3_message.png) | Alle 16 par | Resultat af `scripts/poem_overlay.py` |
| [result/letters.txt](result/letters.txt) | De 34 bogstaver | Resultat af `scripts/poem_overlay.py` |

</div>

</details>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [pity this busy monster, manunkind](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) | E. E. Cummings | Mykonos brugte digtet. |

</div>

<!-- /links -->
