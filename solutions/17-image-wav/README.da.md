<div align="center">

# Billedet i image.wav

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

Lyden `image.wav` fra INSIDE giver et billede af en person med et reb på kanten af en klippe. Du kan tjekke de første fem punkter her. Brug lyden fra dit eget spil til hele billedet. Du behøver ikke afspille den.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=hidden-sound-image-wav)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Brug `materials/sample.txt`, en lommeregner og de tre rækker i trin 1. Gem din WAV-fil som `image.wav` ved siden af denne vejledning til den fulde kontrol.

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `17-image-wav`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/sound_to_picture.py
    python scripts/sound_to_picture.py image.wav

Sammenlign `out` med [facit](result). Første kørsel tjekker fem punkter. Spring sidste kommando over, hvis du ikke har lyden. Med lydfilen gemmer programmet også `out/image_wav.png` og sammenligner alle 229.360 punkter.

<div align="center">

## Det har du fra starten

</div>

Den 25. juni 2020 delte garden6 navnet `andreas\superSecret\image.wav` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/725546152883126293)). Den 12. oktober advarede <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** om den høje lyd ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/765234762922065950)). Den 27. marts 2026 beskrev probablynotbEaRd eksport med foobar2000 og vgmstream ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/1486953538214035546)). Vælg lydspor 6585 i Game2 med nummer `681347534` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1493009394370351195)). Vælg Convert → WAV, mono, 16-bit PCM, 48.000 Hz. Bevar den oprindelige lydstyrke. Filen har 688.080 målinger.

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_wave.png" width="760" alt="Gentagne grupper på tre">
</p>

<div align="center">

## Trin for trin

</div>

### 1. Lav rækker med 610 målinger

Den 27. marts 2026 spurgte <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith**, om lyden kunne vise et billede ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487064026541330622)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** så grupper på tre ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586)) og rettede bredden til 610 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487129790233186415)). Del målingerne i rækker på 610. Programmet får 1.128 rækker. Figuren viser starten på de første tre.

<p align="center">
<img src="result/1_rows.png" width="760" alt="Rækker på 610">
</p>

### 2. Læs hver kolonne som en farve

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** viste regnestykket i Mathematica den 27. marts 2026 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407)). Måling 1, 611 og 1221 giver rød, grøn og blå. Beregn `(s + 32768) × 65535 / 65536` for hvert tal `s`. Afrund til nærmeste heltal. Vælg det lige tal ved præcis en halv. Dividér med 256, og behold heltalsdelen. Det genskaber den delte fil. Første punkt er `210 191 168`.

<p align="center">
<img src="result/2_pixels.png" width="760" alt="De første fem punkter">
</p>

### 3. Saml 376 rækker

<img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** delte billedet den 27. marts 2026 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613)). Tag de næste tre rækker til hver ny linje. Sammenlign rebet, stenen og klippekanten. Programmet tjekker hvert punkt i PNG-filen.

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_image_wav.png" width="760" alt="En person med et reb ved en klippekant">
</p>

<div align="center">

## Det virkede ikke

</div>

Det første tal på 710 var en tællefejl ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586)). Den 27. marts 2026 viste Twinysam resultatet fra `audio-detective.py` ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487177410792263780)). Kildekoden mangler i de gemte indlæg.

<div align="center">

## Åbne spørgsmål

</div>

Høres lyden i spillet? Den 30. juli 2026 foreslog <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith**, at lyden måske var udeladt ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1532483677538226378)). Den 1. oktober fandt <img src="../../media/faces/b32f118c90b5696e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Meower** den svage lyd ved den store kugle ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1555241414785237003)). <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** bekræftede stedet samme dag ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1555253498181058563)).

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/sample.txt](materials/sample.txt) | Fem kolonner med målinger | Genskabt til kortet efter ghaith, [den 27. marts 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487063710500393062) |
| [tools/members/2026-03-27_DarkMatter_steps.txt](tools/members/2026-03-27_DarkMatter_steps.txt) | Trin i Mathematica uden lokale stier | Genskabt til kortet efter DarkMatter, [den 27. marts 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407) |
| [scripts/sound_to_picture.py](scripts/sound_to_picture.py) | Læs lyden som farver | Genskabt til kortet efter DarkMatter, [den 27. marts 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407) |
| [result/members/2026-03-27_DarkMatter_wave.png](result/members/2026-03-27_DarkMatter_wave.png) | Gentagne grupper på tre | Original af DarkMatter, [den 27. marts 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586) |
| [result/members/2026-03-27_DarkMatter_image_wav.png](result/members/2026-03-27_DarkMatter_image_wav.png) | En person med et reb ved en klippekant | Original af DarkMatter, [den 27. marts 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613) |
| [result/1_rows.png](result/1_rows.png) | Rækker på 610 | Resultat af `scripts/sound_to_picture.py` |
| [result/2_pixels.png](result/2_pixels.png) | De første fem punkter | Resultat af `scripts/sound_to_picture.py` |
| [result/pixels.txt](result/pixels.txt) | Kontroltal | Resultat af `scripts/sound_to_picture.py` |

</div>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [Mathematica](https://www.wolfram.com/mathematica/) | Wolfram | DarkMatter brugte programmet til beregningen. |
| [Wwise-Unpacker 1.0.3](https://github.com/Vextil/Wwise-Unpacker/releases/tag/1.0.3) | Vextil | ghaith foreslog et andet værktøj til eksport. |
| [foobar2000](https://www.foobar2000.org/) |  | probablynotbEaRd gemte lydene i WAV-filer. |
| [vgmstream](https://www.foobar2000.org/components/view/foo_input_vgmstream) |  | Tilføjelsen læser spillets lyd i foobar2000. |

</div>

<!-- /links -->
