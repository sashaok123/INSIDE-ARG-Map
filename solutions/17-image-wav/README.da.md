<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Billedet i image.wav

</div>

Lyden `image.wav` fra INSIDE giver et billede af en person med et reb på kanten af en klippe. Du kan tjekke de første fem punkter her. Brug lyden fra dit eget spil til hele billedet. Du behøver ikke afspille den.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=hidden-sound-image-wav"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Brug `materials/sample.txt`, en lommeregner og de tre rækker i trin 1. Gem din WAV-fil som `image.wav` ved siden af denne vejledning til den fulde kontrol.

**Med Python 3.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a><br>Åbn PowerShell i `17-image-wav`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/sound_to_picture.py
    python scripts/sound_to_picture.py image.wav

Sammenlign `out` med facit. Første kørsel tjekker fem punkter. Spring sidste kommando over, hvis du ikke har lyden. Med lydfilen gemmer programmet også `out/image_wav.png` og sammenligner alle 229.360 punkter.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 25. juni 2020 delte garden6 navnet `andreas\superSecret\image.wav`. Den 12. oktober advarede <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Avatar for ghaith">&nbsp;**ghaith** om den høje lyd. Den 27. marts 2026 beskrev probablynotbEaRd eksport med foobar2000 og vgmstream. Vælg lydspor 6585 i Game2 med nummer `681347534`. Vælg Convert → WAV, mono, 16-bit PCM, 48.000 Hz. Bevar den oprindelige lydstyrke. Filen har 688.080 målinger.<br>25. juni 2020, garden6 <a href="https://discord.com/channels/460626942190813184/460626942190813186/725546152883126293"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2020, garden6"></a><br>12. oktober 2020, ghaith <a href="https://discord.com/channels/460626942190813184/461275526716194818/765234762922065950"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 12. oktober 2020, ghaith"></a><br>27. marts 2026, probablynotbEaRd <a href="https://discord.com/channels/460626942190813184/461275526716194818/1486953538214035546"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, probablynotbEaRd"></a><br>12. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/460626942190813186/1493009394370351195"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 12. april 2026, EropKol"></a>

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_wave.png" width="760" alt="Gentagne grupper på tre">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Lav rækker med 610 målinger

Den 27. marts 2026 spurgte <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Avatar for ghaith">&nbsp;**ghaith**, om lyden kunne vise et billede. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** så grupper på tre og rettede bredden til 610. Del målingerne i rækker på 610. Programmet får 1.128 rækker. Figuren viser starten på de første tre.<br>27. marts 2026, ghaith <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487064026541330622"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, ghaith"></a><br>27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a><br>27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129790233186415"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a>

<p align="center">
<img src="result/1_rows.png" width="760" alt="Rækker på 610">
</p>

### 2. Læs hver kolonne som en farve

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** viste regnestykket i Mathematica den 27. marts 2026. Måling 1, 611 og 1221 giver rød, grøn og blå. Beregn `(s + 32768) × 65535 / 65536` for hvert tal `s`. Afrund til nærmeste heltal. Vælg det lige tal ved præcis en halv. Dividér med 256, og behold heltalsdelen. Det genskaber den delte fil. Første punkt er `210 191 168`.<br>27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a>

<p align="center">
<img src="result/2_pixels.png" width="760" alt="De første fem punkter">
</p>

### 3. Saml 376 rækker

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** delte billedet den 27. marts 2026. Tag de næste tre rækker til hver ny linje. Sammenlign rebet, stenen og klippekanten. Programmet tjekker hvert punkt i PNG-filen.<br>27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a>

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_image_wav.png" width="760" alt="En person med et reb ved en klippekant">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

Det første tal på 710 var en tællefejl. Den 27. marts 2026 viste Twinysam resultatet fra `audio-detective.py`. Kildekoden mangler i de gemte indlæg.<br>27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a><br>27. marts 2026, twinysam <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487177410792263780"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, twinysam"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Høres lyden i spillet? Den 30. juli 2026 foreslog <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Avatar for ghaith">&nbsp;**ghaith**, at lyden måske var udeladt. Den 1. oktober fandt <img src="../../media/faces/b32f118c90b5696e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Meower">&nbsp;**Meower** den svage lyd ved den store kugle. <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar for Kappa">&nbsp;**Kappa** bekræftede stedet samme dag.<br>30. juli 2026, ghaith <a href="https://discord.com/channels/460626942190813184/460626942190813186/1532483677538226378"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 30. juli 2026, ghaith"></a><br>1. oktober 2026, Meower <a href="https://discord.com/channels/460626942190813184/460626942190813186/1555241414785237003"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. oktober 2026, Meower"></a><br>1. oktober 2026, Kappa <a href="https://discord.com/channels/460626942190813184/460626942190813186/1555253498181058563"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. oktober 2026, Kappa"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>sample.txt</code> <a href="materials/sample.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/sample.txt"></a><br>Fem kolonner med målinger<br>Genskabt til kortet efter ghaith<br>27. marts 2026, ghaith <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487063710500393062"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, ghaith"></a> |
| <code>tools/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>steps.txt</code> <a href="tools/members/2026-03-27_DarkMatter_steps.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tools/members/2026-03-27_DarkMatter_steps.txt"></a><br>Trin i Mathematica uden lokale stier<br>Genskabt til kortet efter DarkMatter<br>27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a> |
| <code>scripts/<wbr>sound_<wbr>to_<wbr>picture.py</code> <a href="scripts/sound_to_picture.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/sound_to_picture.py"></a><br>Læs lyden som farver<br>Genskabt til kortet efter DarkMatter<br>27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>wave.png</code> <a href="result/members/2026-03-27_DarkMatter_wave.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2026-03-27_DarkMatter_wave.png"></a><br>Gentagne grupper på tre<br>Original · 27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>image_<wbr>wav.png</code> <a href="result/members/2026-03-27_DarkMatter_image_wav.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2026-03-27_DarkMatter_image_wav.png"></a><br>En person med et reb ved en klippekant<br>Original · 27. marts 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. marts 2026, DarkMatter"></a> |
| <code>result/<wbr>1_<wbr>rows.png</code> <a href="result/1_rows.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_rows.png"></a><br>Rækker på 610<br>Resultat af `scripts/sound_to_picture.py` |
| <code>result/<wbr>2_<wbr>pixels.png</code> <a href="result/2_pixels.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_pixels.png"></a><br>De første fem punkter<br>Resultat af `scripts/sound_to_picture.py` |
| <code>result/<wbr>pixels.txt</code> <a href="result/pixels.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/pixels.txt"></a><br>Kontroltal<br>Resultat af `scripts/sound_to_picture.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **Mathematica** · Wolfram <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Mathematica"></a><br>DarkMatter brugte programmet til beregningen. |
| **Wwise-Unpacker 1.0.3** · Vextil <a href="https://github.com/Vextil/Wwise-Unpacker/releases/tag/1.0.3"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Wwise-Unpacker 1.0.3"></a><br>ghaith foreslog et andet værktøj til eksport. |
| **foobar2000** <a href="https://www.foobar2000.org/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · foobar2000"></a><br>probablynotbEaRd gemte lydene i WAV-filer. |
| **vgmstream** <a href="https://www.foobar2000.org/components/view/foo_input_vgmstream"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · vgmstream"></a><br>Tilføjelsen læser spillets lyd i foobar2000. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
