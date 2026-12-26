<div align="center">

# Klistermærkernes ni baggrunde

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

Et hvidt klistermærke lukkede posen om samlerudgaven af INSIDE. Svage prikker bag det store tegn danner en del af et billede. Sæt ni baggrunde sammen, og sammenlign bogstaverne med en adresse fra chatten.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=nine-sticker-backgrounds-give-address)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at samle billedet på

</div>

**I hånden.** Brug GIMP og en lommeregner. Hvert billede i [materials](materials) har mærkets nummer som filnavn. Brug nummeret til at placere billedet.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i `15-sticker-backgrounds`, og kør begge kommandoer.

    python -m pip install Pillow
    python scripts/nine_pieces.py

Sammenlign filerne i `out` med [resultaterne](result).
Scriptet virker uden netforbindelse.

<div align="center">

## Det har du fra starten

</div>

Den 14. december 2019 beskrev <img src="../../media/faces/5942e15267dfe2c6.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Phoenix** en skråstreg og tallet 59 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/655544476131000339)). Den 5. januar 2020 viste Zet, hvor mærket sad på papirposen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/663508123696234537)). Prikken, stregen eller skråstregen i midten kan skifte, selv når baggrunden er den samme. Den 20. marts 2020 forklarede rono forskellen ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/690407910148276245)).

De ni udsnit kommer fra [Twinysams oversigt](https://github.com/twinysam/INSIDE-ARG/blob/master/stickers.md). Hvert udsnit viser midten i gråtoner, 450 gange 450 punkter, uden nummeret. På 059 og 182 stod nummeret til højre. Vi drejede de to billeder 90° med uret, så nummeret kom nederst.

Den 14. december 2019 delte kobutsu fotos fra **Dareitus** ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/655530872182800395)) og oplyste næste dag nummeret 171 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/655592380266840077)). Ifølge <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** kom 328 fra **mepo_pines** via dragonslayer875 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915)). Oversigten angiver den 2. januar 2020 for foto 132 fra <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**. Vi fandt intet særskilt indlæg med det foto.

<div align="center">

## Trin for trin

</div>

### 1. Find prikkerne omkring det store tegn

Den 26. januar 2020 spurgte dragonslayer875 om mønstret omkring tegnet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915)). <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** så `4` og `8` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905344305922078)). <img src="../../media/faces/b5381a6c3ab6067f.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**HTML_Earth** delte et foto ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671007784543977543)). Athelas kunne se et svagt billede efter forstørrelse ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671032449937178665)).

**I hånden.** Åbn [242.png](materials/242.png) i GIMP. Vælg Colors → Levels og den perceptuelle skala. Sæt input for sort til 184 og for hvid til 208. Behold gamma på 1 og output fra 0 til 255. Bekræft, og vælg Colors → Invert. Se over stregen.

**Med scriptet.** `nine_pieces.py` viser udsnittet ved siden af dets negativ. Vi valgte niveauerne til disse fotos. Beskederne angiver ingen præcise værdier.

<p align="center">
<img src="result/1_points.png" width="640" alt="Mærke 242 før og efter ændringen af kontrasten med prikker over stregen">
</p>

### 2. Sortér baggrundene efter nummer

Den 26. januar 2020 foreslog <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** ni baggrunde ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671042954407968788)). Mærkerne 059 og 248 havde samme baggrund ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671043245328957465)). Forskellen er 189, altså 21 gange 9 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671043279722381323)). Den 1. februar satte Pitch Bright I først, fordi A svarede til 001 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/673186638943485952)).

**I hånden.** Dividér hvert nummer med 9, og behold resten. For eksempel giver `171 = 19 × 9 + 0` bogstavet I. Brug A for `334 = 37 × 9 + 1`. Læs rækkerne fra venstre mod højre med start ved nul.

**Med scriptet.** `nine_pieces.py` viser divisionen for hvert mærke. I hvert felt står mærkets nummer, resten med blåt og bogstavet med gult.

<p align="center">
<img src="result/2_order.png" width="580" alt="I A B, C D E, F G H i rækkefølge efter resten fra 0 til 8">
</p>
### 3. Saml de ni dele

Den 21. februar 2020 genkendte <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** printeren ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/680421234244059170)). <img src="../../media/faces/c76cb7209b43df5c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Biscy** delte en tegning den 18. marts ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/689932937554034708)). Den 20. marts viste <img src="../../media/faces/a2cd8e1adf2224f0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Boognish** mærke 066 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/690392081583177739)). Elleve minutter senere viste <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** den [første tegning med alle ni dele](result/members/2020-03-20_aperson1_unknown.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/690395145245425724)).

Vi brugte et senere eksempel på A, mærke 334 fra <img src="../../media/faces/e709c5552b34c24f.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**midway23** den 13. april 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/699065915123433522)). Andre mærker kan give andre store tegn i firkanten.

**I hånden i GIMP.** Hver linje viser nummeret, de to inputniveauer og afstanden fra venstre (X) og fra toppen (Y) i billedpunkter.

    I  171   160 201     0   0
    A  334   212 226   450   0
    B  182   203 237   900   0
    C  066   213 241     0 450
    D  328   208 226   450 450
    E  059   197 225   900 450
    F  132   227 244     0 900
    G  097   153 178   450 900
    H  242   184 208   900 900

1. Opret et billede på 1350 gange 1350 punkter. Vælg File → Open as Layers, og vælg de ni oprindelige PNG-filer i `materials`.
2. Vælg Layer → Edit Layer Attributes for hvert lag. Indtast X og Y for det pågældende nummer.
3. Udfør trin 1 én gang på hvert lag med niveauerne fra tabellen. Tilføj et gennemsigtigt lag. Tegn bogstaverne med blyanten som på tegningen fra aperson1.

**Med scriptet.** `nine_pieces.py` samler billederne. Sammenlign mærkerne over den nederste række tegn med tegningen. Du skal selv læse bogstaverne.

<p align="center">
<img src="result/3_square.png" width="600" alt="Ni baggrunde med svage bogstaver over den nederste række store tegn">
</p>

### 4. Sammenlign et gæt med adressen

Den 22. marts 2020 læste <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** `534brn9` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/691099829975122011)). Samme dag foreslog <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** flere muligheder, blandt andet `dat/534brn953f9rnd` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/691105332608368691)). Den 6. april sammenlignede <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** skrifttyper ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/696794850342731826)).

Den 21. april 2020 viste **Panda/Conor** den fulde adresse ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702048976941350932)) fra en offentlig filliste ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049047107731526)). <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** genkendte adressen fra mærkerne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049654040166451)). Stien er `dat/534brn9653f9j8mmd`.

**I hånden.** Åbn [de to læsninger](materials/readings.txt). Begge begynder med `dat/534brn9`. I april står der et `6` før `53f9`, og stien slutter på `j8mmd`.

**Med scriptet.** `nine_pieces.py` kopierer begge linjer fra indlæggene ind i billedet. Scriptet kan ikke læse adressen ud fra prikkerne alene.

<p align="center">
<img src="result/4_address.png" width="640" alt="Et gæt fra marts over stien fra april">
</p>

<div align="center">

## Det virkede ikke

</div>

- Den 28. januar 2020 fandt abho tegnene sværere at se ved høj kontrast ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671518581971877898)).
- Den 21. april 2020 tvivlede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** på, at spillerne kunne have læst `mmd` på billederne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702151385407553636)).

<div align="center">

## Senere undersøgelser

</div>

Den 28. april 2020 samlede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** [billederne og adressen](result/members/2020-04-28_Pitch-Bright_StickerSolution.png) ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/704767641499205693)). Den 28. februar 2023 gennemgik <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** datoerne. Ved mærke nummer 26 i samlingen havde spillerne alle ni baggrunde ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1080178049796034676)).

<div align="center">

## Åbne spørgsmål

</div>

Den 11. januar 2020 spurgte PitchBright på Steam, om nogen havde købt samlerudgaven ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1736634807196072539)). Den 19. januar svarede ucchon, at det ikke var lykkedes at købe den ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3974924520877210525)). Svaret indeholder intet foto.

Den 21. april 2020 spurgte <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1**, hvordan <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** genkendte adressen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050186318446692)). Twinysam henviste til bogstaverne på de ni fotos ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050242710863875)) og forklarede, at de enkelte tegn havde været usikre ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050596823498764)). Indlæggene viser ingen metode til at læse alle tegn ud fra billederne alene.

Den 5. januar 2021 spurgte <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** om de små mærker ([Discord](https://discord.com/channels/460626942190813184/673252225396637720/796102161288658984)). <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** svarede ([Discord](https://discord.com/channels/460626942190813184/673252225396637720/796102311578435614)) med forklaringen fra rono fra den 20. marts 2020 ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/690407910148276245)).

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 20 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/171.png](materials/171.png) | Udsnit af mærke 171, mønster I | Genskabt til kortet efter Dareitus, [den 14. december 2019](https://discord.com/channels/460626942190813184/461275526716194818/655530872182800395) |
| [materials/334.png](materials/334.png) | Udsnit af mærke 334, mønster A | Genskabt til kortet efter midway23, [den 13. april 2020](https://discord.com/channels/460626942190813184/461275582970462209/699065915123433522) |
| [materials/182.png](materials/182.png) | Udsnit af mærke 182, mønster B | Genskabt til kortet efter midmelon, [den 19. februar 2020](https://discord.com/channels/460626942190813184/461275582970462209/679602539343118341) |
| [materials/066.png](materials/066.png) | Udsnit af mærke 066, mønster C | Genskabt til kortet efter Boognish, [den 20. marts 2020](https://discord.com/channels/460626942190813184/461275582970462209/690392081583177739) |
| [materials/328.png](materials/328.png) | Udsnit af mærke 328, mønster D | Genskabt til kortet efter mepo_pines, [den 26. januar 2020](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915) |
| [materials/059.png](materials/059.png) | Udsnit af mærke 059, mønster E | Genskabt til kortet efter Phoenix, [den 15. december 2019](https://discord.com/channels/460626942190813184/461275582970462209/655633144510283786) |
| [materials/132.png](materials/132.png) | Udsnit af mærke 132, mønster F | Genskabt til kortet efter Pitch Bright, [den 2. januar 2020](https://github.com/twinysam/INSIDE-ARG/blob/master/images/stickers/132.jpg) |
| [materials/097.png](materials/097.png) | Udsnit af mærke 097, mønster G | Genskabt til kortet efter HTML_Earth, [den 26. januar 2020](https://discord.com/channels/460626942190813184/461275582970462209/671007784543977543) |
| [materials/242.png](materials/242.png) | Udsnit af mærke 242, mønster H | Genskabt til kortet efter Depunked, [den 14. januar 2020](https://discord.com/channels/460626942190813184/461275582970462209/666449330324111412) |
| [materials/readings.txt](materials/readings.txt) | Et gæt fra marts og adressen fra april | Genskabt til kortet efter aperson1 og Panda/Conor, [den 21. april 2020](https://discord.com/channels/460626942190813184/461275582970462209/702048976941350932) |
| [materials/members/2020-03-18_Biscy_collector.svg](materials/members/2020-03-18_Biscy_collector.svg) | Tegningen af mærkerne i SVG | Original af Biscy, [den 18. marts 2020](https://discord.com/channels/460626942190813184/461275582970462209/689932937554034708) |
| [materials/members/2020-04-06_Raezores_INSIDE_CODES_fonts.docx](materials/members/2020-04-06_Raezores_INSIDE_CODES_fonts.docx) | Sammenligning af skrifttyper | Original af Raezores, [den 6. april 2020](https://discord.com/channels/460626942190813184/461275582970462209/696794850342731826) |
| [scripts/nine_pieces.py](scripts/nine_pieces.py) | Justér kontrasten og ordn ni dele efter resten ved division | Genskabt til kortet efter HTML_Earth og Pitch Bright, [den 1. februar 2020](https://discord.com/channels/460626942190813184/461275582970462209/673186638943485952) |
| [result/1_points.png](result/1_points.png) | Prikkerne over stregen på 242 | Resultat af `scripts/nine_pieces.py` |
| [result/2_order.png](result/2_order.png) | Mærkets nummer, resten og bogstavet | Resultat af `scripts/nine_pieces.py` |
| [result/3_square.png](result/3_square.png) | Ni baggrunde i en firkant | Resultat af `scripts/nine_pieces.py` |
| [result/4_address.png](result/4_address.png) | De to læsninger på hver sin linje | Resultat af `scripts/nine_pieces.py` |
| [result/4_paths.txt](result/4_paths.txt) | De to læsninger som tekst | Resultat af `scripts/nine_pieces.py` |
| [result/members/2020-03-20_aperson1_unknown.png](result/members/2020-03-20_aperson1_unknown.png) | Den første tegning med alle ni dele | Original af aperson1, [den 20. marts 2020](https://discord.com/channels/460626942190813184/461275582970462209/690395145245425724) |
| [result/members/2020-04-28_Pitch-Bright_StickerSolution.png](result/members/2020-04-28_Pitch-Bright_StickerSolution.png) | Fotografierne og adressen sammen | Original af Pitch Bright, [den 28. april 2020](https://discord.com/channels/460626942190813184/462637922944811028/704767641499205693) |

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
| [Oversigt over klistermærkerne](https://github.com/twinysam/INSIDE-ARG/blob/master/stickers.md) | Twinysam | Twinysam samlede billeder, numre og mønstre. |
| [GIMP](https://www.gimp.org/) |  | Justér niveauerne og dan en firkant med ni lag. |

</div>

<!-- /links -->
