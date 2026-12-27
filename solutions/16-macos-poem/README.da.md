<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Printeren på macOS og et digt

</div>

Printeren i INSIDE til macOS giver prikker og streger. Mellemrummene viser, hvor hver linje passer i et digt af **E. E. Cummings**. Prikkerne markerer en besked.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=macos-printer-16-strings"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Åbn digtet ved siden af `materials/masks.txt`. Brug en skrifttype med fast tegnbredde. Gem kun de 16 linjer som `poem.txt` i UTF-8. Bevar tegnsætning og mellemrum.<br>digtet <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · digtet"></a>

**Med Python 3.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a><br>Åbn PowerShell i `16-macos-poem`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/poem_overlay.py poem.txt

Sammenlign `out` med facit. Udelad `poem.txt`, hvis du ikke har teksten. Så tjekker programmet kun de gemte placeringer og de 34 markerede bogstaver.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 24. juni 2020 skrev kobutsu om udgivelsen til macOS. oliver delte første linje. Den 25. juni talte <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="Avatar for shikshake">&nbsp;**shikshake** 16 forskellige linjer i 100 forsøg. Brug rækkefølgen fra <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar for aperson1">&nbsp;**aperson1**.<br>24. juni 2020, kobutsu <a href="https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. juni 2020, kobutsu"></a><br>24. juni 2020, oliver <a href="https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. juni 2020, oliver"></a><br>25. juni 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, shikshake"></a><br>25. juni 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, aperson1"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Genskab et mellemrum

Den 25. juni 2020 savnede <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Avatar for Bob_blib">&nbsp;**Bob_blib** et mellemrum og tjekkede regnearket. Del de første 12 streger efter streg 4. Sammenlign med `masks.txt`. Programmet tjekker denne ene ændring.<br>25. juni 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Bob_blib"></a><br>25. juni 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Bob_blib"></a>

<p align="center">
<img src="result/1_space.png" width="760" alt="Det manglende mellemrum">
</p>

### 2. Få mellemrummene til at passe

Den 25. juni 2020 foreslog **EitherOr** at lægge prikkerne over tekst. <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="Avatar for Mykonos">&nbsp;**Mykonos** valgte digtet fra ruderne i mappe 03. Tæl også tegnsætningen med. Første linje har grupper på 4, 4, 4, 8 og 10 tegn. Læg printerens linje 11 under den. Læs bogstaverne over de seks prikker. Programmet sammenligner gruppernes længder for hver linje.<br>25. juni 2020, EitherOr <a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, EitherOr"></a><br>25. juni 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Mykonos"></a><br>25. juni 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Mykonos"></a>

<p align="center">
<img src="result/2_overlay.png" width="760" alt="Linje 11 giver HIBERN">
</p>

### 3. Læs i digtets rækkefølge

<img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="Avatar for Mykonos">&nbsp;**Mykonos** fandt alle 16 par den 25. juni 2020. <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="Avatar for shikshake">&nbsp;**shikshake** delte tabellen. Læs fra venstre mod højre. Linje 12 og 16 giver ingen bogstaver. Mykonos delte svaret. Hver kolonne viser digtets linje, printerens linje og bogstaverne. Programmet tjekker dem mod svaret.<br>25. juni 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Mykonos"></a><br>25. juni 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, shikshake"></a><br>25. juni 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Mykonos"></a>

<p align="center">
<img src="result/3_message.png" width="760" alt="Alle 16 par">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

Den 25. juni 2020 tvivlede <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar for aperson1">&nbsp;**aperson1** på, at mellemrummene hjalp. Uden dem kan man ikke skelne alle par på længden. Tabellen giver nu HTTP 410. <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Avatar for Santi">&nbsp;**Santi** gemte linjerne den 25. juni. Kopien er identisk med den rettede fil fra Bob_blib.<br>25. juni 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, aperson1"></a><br>25. juni 2020, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Santi"></a><br>25. juni 2020, Bob&#95;blib · <code>2020-06-25_<wbr>Bob_<wbr>blib_<wbr>macos_<wbr>printer_<wbr>codes_<wbr>corrected.txt</code> <a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · den rettede fil fra Bob_blib · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Var mellemrummene med på udskriften? Det spurgte **thingy** om den 25. juni 2020. <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar for aperson1">&nbsp;**aperson1** svarede ja. Den 26. juni viste <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Avatar for Santi">&nbsp;**Santi**, hvordan linjerne lå over hinanden.<br>25. juni 2020, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, thingy"></a><br>25. juni 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, aperson1"></a><br>26. juni 2020, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. juni 2020, Santi"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 11 filer</b></summary>

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>aperson1_<wbr>order.txt</code> <a href="materials/members/2020-06-25_aperson1_order.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2020-06-25_aperson1_order.txt"></a><br>Fundrækkefølge<br>Original · 25. juni 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, aperson1"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>shikshake_<wbr>codes.txt</code> <a href="materials/members/2020-06-25_shikshake_codes.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2020-06-25_shikshake_codes.txt"></a><br>Første liste<br>Original · 25. juni 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, shikshake"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>Twinysam_<wbr>bits.txt</code> <a href="materials/members/2020-06-25_Twinysam_bits.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2020-06-25_Twinysam_bits.txt"></a><br>Nuller og ettaller<br>Original af Twinysam<br>25. juni 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, twinysam"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>Bob_<wbr>blib_<wbr>macos_<wbr>printer_<wbr>codes_<wbr>corrected.txt</code> <a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a><br>Rettet liste<br>Original · 25. juni 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Bob_blib"></a> |
| <code>materials/<wbr>masks.txt</code> <a href="materials/masks.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/masks.txt"></a><br>Prikker og streger som tekst<br>Genskabt til kortet efter Bob_blib<br>25. juni 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Bob_blib"></a> |
| <code>materials/<wbr>positions.txt</code> <a href="materials/positions.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/positions.txt"></a><br>Kun de markerede bogstaver<br>Genskabt til kortet efter Mykonos<br>25. juni 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, Mykonos"></a> |
| <code>scripts/<wbr>poem_<wbr>overlay.py</code> <a href="scripts/poem_overlay.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/poem_overlay.py"></a><br>Find de ens mellemrum<br>Genskabt til kortet efter EitherOr, Mykonos og shikshake<br>25. juni 2020, EitherOr <a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, EitherOr"></a> |
| <code>result/<wbr>1_<wbr>space.png</code> <a href="result/1_space.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_space.png"></a><br>Det manglende mellemrum<br>Resultat af `scripts/poem_overlay.py` |
| <code>result/<wbr>2_<wbr>overlay.png</code> <a href="result/2_overlay.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_overlay.png"></a><br>Linje 11 giver HIBERN<br>Resultat af `scripts/poem_overlay.py` |
| <code>result/<wbr>3_<wbr>message.png</code> <a href="result/3_message.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_message.png"></a><br>Alle 16 par<br>Resultat af `scripts/poem_overlay.py` |
| <code>result/<wbr>letters.txt</code> <a href="result/letters.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/letters.txt"></a><br>De 34 bogstaver<br>Resultat af `scripts/poem_overlay.py` |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **pity this busy monster, manunkind** · E. E. Cummings <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · pity this busy monster, manunkind"></a><br>Mykonos brugte digtet. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
