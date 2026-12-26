<div align="center">

# Agernet med tallet 42 i et tekststykke

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

På siden `saf_dat_col` førte tre tegn spillerne til et billede. På et agern læste de `42`. Brug det gemte tekststykke til at se, hvordan tallet hjalp dem med at læse to linjer.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=restored-picture-42-42)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at se bogstaverne på

</div>

**I hånden.** Brug en hexeditor som HxD til at ændre enkelte byte. Forstør billedet i GIMP, og arbejd med lag. Begynd ved trin 2, hvis du vil starte med billedet.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i `14-acorn-42`, og kør kommandoerne.

    python -m pip install Pillow
    python scripts/text_to_bmp.py
    python scripts/light_pixels.py
    python scripts/life_42.py

Sammenlign filerne i `out` med [resultaterne](result).
Scripterne virker uden netforbindelse.

<div align="center">

## Det har du fra starten

</div>

Den 14. april 2019 henviste thingy2 til siden ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567001702725713965)). Tegnene mindede <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** om et billede åbnet som tekst ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567003098988412939)). <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** så et stykke mellem rækker af skråstreger, hvor tegnene så anderledes ud ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567027211454906378)).

Brug en kopi af [tekststykket fra Rozza](materials/members/2019-04-15_Rozza_image_data.txt) fra den 15. april 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447)). Find `BM8` i starten. Tæl byte fra nul. To hexadecimale cifre står for én byte.

<div align="center">

## Trin for trin

</div>

### 1. Lav BM8 om til et billede

Den 14. april 2019 genkendte <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** starten på et BMP-billede ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567030446966177804)). <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** foreslog 42 gange 42 billedpunkter ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567083290096304138)) og viste det første billede ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041)). <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** viste en anden udgave ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173)). <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** genkendte et agern ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567114131271057418)).

Den 15. april nævnte Rozza en hexeditor ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567160545954758686)) og viste det grå billede ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054)). I en Discord-besked uden navn står der `42` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567185803176837131)). Rozza knyttede de ekstra byte til linjeskift i Windows ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567203984696410163)). Algorythm ændrede kun mellemrum i filhovedet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090)) og bevarede tre par i træk ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567214192575119370)).

**I hånden i HxD.** Sådan får du [billedet fra Algorythm](materials/members/2019-04-15_Algorythm_image_data_fixed.bmp) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756)).

1. Åbn kopien på 5537 byte. Tryk Ctrl+R, vælg Hex-values, og erstat alle 108 par `0D 0A` med `0A`.
2. Markér fra `00` til og med `35` i hexadecimal. Erstat `20` med `00` kun i markeringen. Der er 38 mellemrum.
3. Tryk Ctrl+G, og gå til `E07` i hexadecimal (3591). Markér tre byte, `0A 0A 0A`. Erstat dem med `0D 0A 0D 0A 0D 0A`.
4. Gem filen som `acorn.bmp`. Tjek størrelsen på 5432 byte. Åbn filen i GIMP, og forstør til 1600 %.

**Med scriptet.** `text_to_bmp.py` bevarer 542 mellemrum efter filhovedet. Alle 5432 byte svarer til den oprindelige fil. Kopien her har de samme billedpunkter. Da vi fjernede metadata, ændrede filhovedet og fyldet efter rækkerne sig.

<p align="center">
<img src="result/1_acorn.png" width="420" alt="Et gråt agern, tallet 42 og spredte prikker">
</p>

### 2. Markér de lysegrå prikker

Den 15. april 2019 viste en Discord-besked uden navn beskadigede punkter med blåt ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052)). En anden besked uden navn viste lysegrå prikker med rødt og foreslog læsningen `F O R _   C I P H E R` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785)).

**I hånden.** Åbn BMP-filen i GIMP. Vælg Tools → Selection Tools → By Color Select. Slå kantudjævning fra, og sæt Threshold til 0. Klik på (5, 19) fra øverst til venstre med start ved nul. Vælg `ff0000` som forgrundsfarve. Vælg Edit → Fill with FG Color.

**Med scriptet.** `light_pixels.py` markerer kun de 31 punkter med RGB-værdierne (245, 245, 245).

<p align="center">
<img src="result/2_light.png" width="420" alt="De 31 lysegrå punkter markeret med rødt">
</p>

### 3. Lad Acorn vokse i 42 generationer

Den 10. juni 2021 genkendte **4987372** Acorn, et startmønster i Conways Livets spil ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892)). En Discord-besked uden navn foreslog generation 42 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852616367806873611)). Mønstret fra 4987372 passede til det andet agern ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796)).

**I hånden.** Tegn de syv levende celler (`#`) på ternet papir. Lad 42 felter stå tomme på hver side. Det er generation nul.

    .#.....
    ...#...
    ##..###

Tæl de otte naboer til hver celle, også på skrå. Markér alle celler med tre levende naboer på et nyt ark. Behold også levende celler med to levende naboer. Lad resten stå tomme. Fortsæt til generation 42. De 92 levende celler fylder et rektangel på 30 gange 15 felter.

**Med scriptet.** `life_42.py` starter med de samme syv celler og danner en [maske](result/3_mask.png). Hvidt angiver en levende celle. Næste trin viser placeringen.

<p align="center">
<img src="result/3_life.png" width="640" alt="Syv celler ved starten og 92 i generation 42">
</p>

### 4. Vend farverne under de levende celler

Den 26. januar 2023 markerede <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** et manglende billedpunkt med rødt ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897)). Da DarkMatter vendte farverne under generation 42, kom `FO` og `CIPHER` frem ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315)). Brug udgaven fra 2023 her. Masken dækker 31 lyse prikker i den og 29 i BMP-filen fra 2019.

**I hånden.** Brug [billedet fra 2023](result/3_base.png), eller lav det af [filen fra DarkMatter](materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt) fra den 13. februar 2023 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130)).

1. Vælger du filen, så åbn en kopi i HxD. Indsæt `00 00 FF` før byte 3493 i titalssystemet. Gem som BMP. Det placerer mærket ved (37, 15) som på billedet fra DarkMatter. Den oprindelige placering er usikker.
2. Åbn billedet på 42 gange 42 punkter i GIMP. Vælg File → Open as Layers, og vælg `3_mask.png`. De hvide punkters ramme begynder to felter fra venstre og 13 fra toppen.
3. Sæt det øverste lag til Difference (legacy) og opaciteten til 100 %. Hvidt erstatter hver farveværdi `v` med `255 − v`. Sort lader punktet være uændret.

**Med scriptet.** `life_42.py` prøver alle 364 placeringer af rektanglet. Kun (2, 13) dækker alle 31 lyse prikker. Scriptet vender farverne i 92 punkter.

<p align="center">
<img src="result/4_detail.png" width="420" alt="FO på første linje, CIPHER nedenunder og et rødt mærke til højre">
</p>

<div align="center">

## Det virkede ikke

</div>

- Den 14. april 2019 fandt <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** fejl i en kopi af den viste tekst. Kildeteksten var anderledes ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567118532568023050)).
- Den 15. april 2019 mistede <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** et billedpunkt ved at forkorte tre linjeskift i træk ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567214225710252043)).

<div align="center">

## Senere undersøgelser

</div>

Den 5. juli 2020 placerede mixedracecouplegood farverne på hver sit lag i GIMP ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/729411806526701680)).

Den 26. januar 2023 beskrev <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** omregningen fra UTF-8 til enkelte byte ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067959891953717370)). Den 4. februar 2023 delte DarkMatter [teksten i UTF-8](materials/members/2023-02-04_DarkMatter_4_bmp.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610)). Det første script omsætter den til Windows-1252 og bevarer værdierne `81 8D 8F 9D`. De 5429 byte svarer til teksten fra <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** efter første erstatning. Den 13. februar sammenlignede DarkMatter længden med 5432 i filhovedet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1074829445015289888)). Forskellen er tre byte, ét farvepunkt.

<div align="center">

## Åbne spørgsmål

</div>

Den 17. april 2019 spurgte <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza**, hvorfor det nye agern bar tallet 42 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568190205929062405)). Den 10. juni 2021 viste **4987372**, hvad tallet kunne bruges til ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796)). Den 26. juni 2021 skrev PitchBright om `LIFE DETECTED` på det første agern ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3046104336675238049)). Indlægget giver ingen læsning af 42.

Den 25. juni 2021 pegede <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** på `FORD CIPHER` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/857824267743657994)). Twinysam spurgte, om spillerne havde gættet det ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857841215688802354)). <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** kaldte det den læsning, spillerne var enige om ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857841714419728386)). Slutningen af første ord er utydelig. Beskederne giver ingen sikker forklaring på, hvad ordene skal bruges til.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 23 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/members/2019-04-15_Rozza_image_data.txt](materials/members/2019-04-15_Rozza_image_data.txt) | Tekststykket med 108 par byte ved linjeskift | Original af Rozza, [den 15. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447) |
| [materials/members/2019-04-15_Algorythm_image_data_fixed.bmp](materials/members/2019-04-15_Algorythm_image_data_fixed.bmp) | BMP til sammenligning med uændrede billedpunkter efter fjernelse af metadata | Original af Algorythm, [den 15. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756) |
| [materials/members/2019-04-14_TranceFormation_hello.c.txt](materials/members/2019-04-14_TranceFormation_hello.c.txt) | Et tidligt C-program som tekst | Original af TranceFormation, [den 14. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/567099244855689237) |
| [materials/members/2023-02-04_DarkMatter_4_bmp.txt](materials/members/2023-02-04_DarkMatter_4_bmp.txt) | Tekststykket med BM8 i UTF-8 | Original af DarkMatter, [den 4. februar 2023](https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610) |
| [materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt](materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt) | De 5429 byte før den røde markering | Original af DarkMatter, [den 13. februar 2023](https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130) |
| [scripts/text_to_bmp.py](scripts/text_to_bmp.py) | Dan BMP-filen og sammenlign billedpunkterne | Genskabt til kortet efter LukeFZ, Rozza, Algorythm og DarkMatter, [den 15. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090) |
| [scripts/light_pixels.py](scripts/light_pixels.py) | Markér 31 lysegrå billedpunkter med rødt | Genskabt til kortet efter en deltager uden navn, [den 15. april 2019](https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785) |
| [scripts/life_42.py](scripts/life_42.py) | Placér generation 42 og vend farverne på dens felter | Genskabt til kortet efter 4987372 og DarkMatter, [den 26. januar 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315) |
| [result/1_acorn.bmp](result/1_acorn.bmp) | De 5432 byte i BMP-filen fra 2019 | Resultat af `scripts/text_to_bmp.py` |
| [result/1_acorn.png](result/1_acorn.png) | Agernet forstørret 16 gange | Resultat af `scripts/text_to_bmp.py` |
| [result/2_light.png](result/2_light.png) | Billedpunkter med RGB 245, 245, 245 markeret med rødt | Resultat af `scripts/light_pixels.py` |
| [result/3_base.png](result/3_base.png) | Udgaven fra 2023 med en rød markering | Resultat af `scripts/life_42.py` |
| [result/3_mask.png](result/3_mask.png) | Hvide felter på sort bund, 42 gange 42 | Resultat af `scripts/life_42.py` |
| [result/3_life.png](result/3_life.png) | De syv startfelter og generation 42 | Resultat af `scripts/life_42.py` |
| [result/4_inverted.png](result/4_inverted.png) | Bogstaverne i oprindelig størrelse | Resultat af `scripts/life_42.py` |
| [result/4_detail.png](result/4_detail.png) | De to linjer forstørret | Resultat af `scripts/life_42.py` |
| [result/members/2019-04-14_Algorythm_output.bmp](result/members/2019-04-14_Algorythm_output.bmp) | Den første BMP-fil | Original af Algorythm, [den 14. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041) |
| [result/members/2019-04-14_TranceFormation_output.bmp](result/members/2019-04-14_TranceFormation_output.bmp) | En anden læsning af bytene | Original af TranceFormation, [den 14. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173) |
| [result/members/2019-04-15_Rozza_img4.bmp](result/members/2019-04-15_Rozza_img4.bmp) | Det grå agern | Original af Rozza, [den 15. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054) |
| [result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png](result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png) | De beskadigede billedpunkter med blåt | Original af en deltager uden navn, [den 15. april 2019](https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052) |
| [result/members/2021-06-10_4987372_unknown.png](result/members/2021-06-10_4987372_unknown.png) | De levende celler i generation 42 | Original af 4987372, [den 10. juni 2021](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796) |
| [result/members/2023-01-26_DarkMatter_before_image.png](result/members/2023-01-26_DarkMatter_before_image.png) | Før farverne blev vendt | Original af DarkMatter, [den 26. januar 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897) |
| [result/members/2023-01-26_DarkMatter_after_image.png](result/members/2023-01-26_DarkMatter_after_image.png) | Efter at farverne blev vendt | Original af DarkMatter, [den 26. januar 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315) |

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
| [Acorn i Livets spil](https://playgameoflife.com/lexicon/acorn) |  | 4987372 henviste til startmønstret. |
| [Mathematica](https://www.wolfram.com/mathematica/) |  | DarkMatter viste, hvordan man læser bytene. |
| [GraphicsGale](https://graphicsgale.com/) |  | En spiller samlede billeder i programmet. |
| [GIMP](https://www.gimp.org/) |  | Markér de grå billedpunkter og sammenlign to lag. |

</div>

<!-- /links -->
