<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Agernet med tallet 42 i et tekststykke

</div>

På siden `saf_dat_col` førte tre tegn spillerne til et billede. På et agern læste de `42`. Brug det gemte tekststykke til at se, hvordan tallet hjalp dem med at læse to linjer.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=restored-picture-42-42"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## To måder at se bogstaverne på

</div>

**I hånden.** Brug en hexeditor som HxD til at ændre enkelte byte. Forstør billedet i GIMP, og arbejd med lag. Begynd ved trin 2, hvis du vil starte med billedet.

**Med Python 3 og Pillow.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a>

Åbn PowerShell i `14-acorn-42`, og kør kommandoerne.

    python -m pip install Pillow
    python scripts/text_to_bmp.py
    python scripts/light_pixels.py
    python scripts/life_42.py

Sammenlign filerne i `out` med resultaterne.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a><br>
Scripterne virker uden netforbindelse.

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 14. april 2019 henviste thingy2 til siden. Tegnene mindede <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar for gsBASE">&nbsp;**gsBASE** om et billede åbnet som tekst. <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar for Algorythm">&nbsp;**Algorythm** så et stykke mellem rækker af skråstreger, hvor tegnene så anderledes ud.<br>14. april 2019, thingy2 <a href="https://discord.com/channels/460626942190813184/461275582970462209/567001702725713965"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, thingy2"></a><br>14. april 2019, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/567003098988412939"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, gsBASE"></a><br>14. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567027211454906378"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Algorythm"></a>

Brug en kopi af tekststykket fra Rozza fra den 15. april 2019. Find `BM8` i starten. Tæl byte fra nul. To hexadecimale cifre står for én byte.<br>15. april 2019, Rozza · <code>2019-04-15_<wbr>Rozza_<wbr>image_<wbr>data.txt</code> <a href="materials/members/2019-04-15_Rozza_image_data.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tekststykket fra Rozza · materials/members/2019-04-15_Rozza_image_data.txt"></a><br>15. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Lav BM8 om til et billede

Den 14. april 2019 genkendte <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar for LukeFZ">&nbsp;**LukeFZ** starten på et BMP-billede. <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar for Algorythm">&nbsp;**Algorythm** foreslog 42 gange 42 billedpunkter og viste det første billede. <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar for TranceFormation">&nbsp;**TranceFormation** viste en anden udgave. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar for Rozza">&nbsp;**Rozza** genkendte et agern.<br>14. april 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567030446966177804"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, LukeFZ"></a><br>14. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567083290096304138"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Algorythm"></a><br>14. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Algorythm"></a><br>14. april 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, TranceFormation"></a><br>14. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567114131271057418"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Rozza"></a>

Den 15. april nævnte Rozza en hexeditor og viste det grå billede. I en Discord-besked uden navn står der `42`. Rozza knyttede de ekstra byte til linjeskift i Windows. Algorythm ændrede kun mellemrum i filhovedet og bevarede tre par i træk.<br>15. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567160545954758686"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Rozza"></a><br>15. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Rozza"></a><br>15. april 2019, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/567185803176837131"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Discord-indlæg uden navn"></a><br>15. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567203984696410163"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Rozza"></a><br>15. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Algorythm"></a><br>15. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567214192575119370"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Algorythm"></a>

**I hånden i HxD.** Sådan får du billedet fra Algorythm.<br>15. april 2019, Algorythm · <code>2019-04-15_<wbr>Algorythm_<wbr>image_<wbr>data_<wbr>fixed.bmp</code> <a href="materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · billedet fra Algorythm · materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"></a><br>15. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Algorythm"></a>

1. Åbn kopien på 5537 byte. Tryk Ctrl+R, vælg Hex-values, og erstat alle 108 par `0D 0A` med `0A`.
2. Markér fra `00` til og med `35` i hexadecimal. Erstat `20` med `00` kun i markeringen. Der er 38 mellemrum.
3. Tryk Ctrl+G, og gå til `E07` i hexadecimal (3591). Markér tre byte, `0A 0A 0A`. Erstat dem med `0D 0A 0D 0A 0D 0A`.
4. Gem filen som `acorn.bmp`. Tjek størrelsen på 5432 byte. Åbn filen i GIMP, og forstør til 1600 %.

**Med scriptet.** `text_to_bmp.py` bevarer 542 mellemrum efter filhovedet. Alle 5432 byte svarer til den oprindelige fil. Kopien her har de samme billedpunkter. Da vi fjernede metadata, ændrede filhovedet og fyldet efter rækkerne sig.

<p align="center">
<img src="result/1_acorn.png" width="420" alt="Et gråt agern, tallet 42 og spredte prikker">
</p>

### 2. Markér de lysegrå prikker

Den 15. april 2019 viste en Discord-besked uden navn beskadigede punkter med blåt. En anden besked uden navn viste lysegrå prikker med rødt og foreslog læsningen `F O R _   C I P H E R`.<br>15. april 2019, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Discord-indlæg uden navn"></a><br>15. april 2019, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Discord-indlæg uden navn"></a>

**I hånden.** Åbn BMP-filen i GIMP. Vælg Tools → Selection Tools → By Color Select. Slå kantudjævning fra, og sæt Threshold til 0. Klik på (5, 19) fra øverst til venstre med start ved nul. Vælg `ff0000` som forgrundsfarve. Vælg Edit → Fill with FG Color.

**Med scriptet.** `light_pixels.py` markerer kun de 31 punkter med RGB-værdierne (245, 245, 245).

<p align="center">
<img src="result/2_light.png" width="420" alt="De 31 lysegrå punkter markeret med rødt">
</p>

### 3. Lad Acorn vokse i 42 generationer

Den 10. juni 2021 genkendte **4987372** Acorn, et startmønster i Conways Livets spil. En Discord-besked uden navn foreslog generation 42. Mønstret fra 4987372 passede til det andet agern.<br>10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a><br>10. juni 2021, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/852616367806873611"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, Discord-indlæg uden navn"></a><br>10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a>

**I hånden.** Tegn de syv levende celler (`#`) på ternet papir. Lad 42 felter stå tomme på hver side. Det er generation nul.

    .#.....
    ...#...
    ##..###

Tæl de otte naboer til hver celle, også på skrå. Markér alle celler med tre levende naboer på et nyt ark. Behold også levende celler med to levende naboer. Lad resten stå tomme. Fortsæt til generation 42. De 92 levende celler fylder et rektangel på 30 gange 15 felter.

**Med scriptet.** `life_42.py` starter med de samme syv celler og danner en maske. Hvidt angiver en levende celle. Næste trin viser placeringen.<br><code>3_<wbr>mask.png</code> <a href="result/3_mask.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · maske · result/3_mask.png"></a>

<p align="center">
<img src="result/3_life.png" width="640" alt="Syv celler ved starten og 92 i generation 42">
</p>

### 4. Vend farverne under de levende celler

Den 26. januar 2023 markerede <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** et manglende billedpunkt med rødt. Da DarkMatter vendte farverne under generation 42, kom `FO` og `CIPHER` frem. Brug udgaven fra 2023 her. Masken dækker 31 lyse prikker i den og 29 i BMP-filen fra 2019.<br>26. januar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. januar 2023, DarkMatter"></a><br>26. januar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. januar 2023, DarkMatter"></a>

**I hånden.** Brug billedet fra 2023, eller lav det af filen fra DarkMatter fra den 13. februar 2023.<br><code>3_<wbr>base.png</code> <a href="result/3_base.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · billedet fra 2023 · result/3_base.png"></a><br>13. februar 2023, DarkMatter · <code>2023-02-13_<wbr>DarkMatter_<wbr>4_<wbr>bmp_<wbr>fixed.txt</code> <a href="materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · filen fra DarkMatter · materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"></a><br>13. februar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 13. februar 2023, DarkMatter"></a>

1. Vælger du filen, så åbn en kopi i HxD. Indsæt `00 00 FF` før byte 3493 i titalssystemet. Gem som BMP. Det placerer mærket ved (37, 15) som på billedet fra DarkMatter. Den oprindelige placering er usikker.
2. Åbn billedet på 42 gange 42 punkter i GIMP. Vælg File → Open as Layers, og vælg `3_mask.png`. De hvide punkters ramme begynder to felter fra venstre og 13 fra toppen.
3. Sæt det øverste lag til Difference (legacy) og opaciteten til 100 %. Hvidt erstatter hver farveværdi `v` med `255 − v`. Sort lader punktet være uændret.

**Med scriptet.** `life_42.py` prøver alle 364 placeringer af rektanglet. Kun (2, 13) dækker alle 31 lyse prikker. Scriptet vender farverne i 92 punkter.

<p align="center">
<img src="result/4_detail.png" width="420" alt="FO på første linje, CIPHER nedenunder og et rødt mærke til højre">
</p>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

- Den 14. april 2019 fandt <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar for TranceFormation">&nbsp;**TranceFormation** fejl i en kopi af den viste tekst. Kildeteksten var anderledes.<br>14. april 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567118532568023050"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, TranceFormation"></a>
- Den 15. april 2019 mistede <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar for Rozza">&nbsp;**Rozza** et billedpunkt ved at forkorte tre linjeskift i træk.<br>15. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567214225710252043"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Senere undersøgelser

</div>

Den 5. juli 2020 placerede mixedracecouplegood farverne på hver sit lag i GIMP.<br>5. juli 2020, mixedracecouplegood <a href="https://discord.com/channels/460626942190813184/461275582970462209/729411806526701680"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 5. juli 2020, mixedracecouplegood"></a>

Den 26. januar 2023 beskrev <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** omregningen fra UTF-8 til enkelte byte. Den 4. februar 2023 delte DarkMatter teksten i UTF-8. Det første script omsætter den til Windows-1252 og bevarer værdierne `81 8D 8F 9D`. De 5429 byte svarer til teksten fra <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar for Rozza">&nbsp;**Rozza** efter første erstatning. Den 13. februar sammenlignede DarkMatter længden med 5432 i filhovedet. Forskellen er tre byte, ét farvepunkt.<br>26. januar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067959891953717370"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. januar 2023, DarkMatter"></a><br>4. februar 2023, DarkMatter · <code>2023-02-04_<wbr>DarkMatter_<wbr>4_<wbr>bmp.txt</code> <a href="materials/members/2023-02-04_DarkMatter_4_bmp.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · teksten i UTF-8 · materials/members/2023-02-04_DarkMatter_4_bmp.txt"></a><br>4. februar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 4. februar 2023, DarkMatter"></a><br>13. februar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829445015289888"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 13. februar 2023, DarkMatter"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Den 17. april 2019 spurgte <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar for Rozza">&nbsp;**Rozza**, hvorfor det nye agern bar tallet 42. Den 10. juni 2021 viste **4987372**, hvad tallet kunne bruges til. Den 26. juni 2021 skrev PitchBright om `LIFE DETECTED` på det første agern. Indlægget giver ingen læsning af 42.<br>17. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/568190205929062405"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 17. april 2019, Rozza"></a><br>10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a><br>26. juni 2021, PitchBright <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3046104336675238049"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 26. juni 2021, PitchBright"></a>

Den 25. juni 2021 pegede <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Avatar for Santi">&nbsp;**Santi** på `FORD CIPHER`. Twinysam spurgte, om spillerne havde gættet det. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** kaldte det den læsning, spillerne var enige om. Slutningen af første ord er utydelig. Beskederne giver ingen sikker forklaring på, hvad ordene skal bruges til.<br>25. juni 2021, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/857824267743657994"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, Santi"></a><br>25. juni 2021, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/857841215688802354"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, twinysam"></a><br>25. juni 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857841714419728386"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, Pitch Bright"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 23 filer</b></summary>

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>members/<wbr>2019-04-15_<wbr>Rozza_<wbr>image_<wbr>data.txt</code> <a href="materials/members/2019-04-15_Rozza_image_data.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2019-04-15_Rozza_image_data.txt"></a><br>Tekststykket med 108 par byte ved linjeskift<br>Original · 15. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Rozza"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-15_<wbr>Algorythm_<wbr>image_<wbr>data_<wbr>fixed.bmp</code> <a href="materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"></a><br>BMP til sammenligning med uændrede billedpunkter efter fjernelse af metadata<br>Original · 15. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Algorythm"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-14_<wbr>TranceFormation_<wbr>hello.c.txt</code> <a href="materials/members/2019-04-14_TranceFormation_hello.c.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2019-04-14_TranceFormation_hello.c.txt"></a><br>Et tidligt C-program som tekst<br>Original · 14. april 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567099244855689237"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, TranceFormation"></a> |
| <code>materials/<wbr>members/<wbr>2023-02-04_<wbr>DarkMatter_<wbr>4_<wbr>bmp.txt</code> <a href="materials/members/2023-02-04_DarkMatter_4_bmp.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2023-02-04_DarkMatter_4_bmp.txt"></a><br>Tekststykket med BM8 i UTF-8<br>Original · 4. februar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 4. februar 2023, DarkMatter"></a> |
| <code>materials/<wbr>members/<wbr>2023-02-13_<wbr>DarkMatter_<wbr>4_<wbr>bmp_<wbr>fixed.txt</code> <a href="materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"></a><br>De 5429 byte før den røde markering<br>Original · 13. februar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 13. februar 2023, DarkMatter"></a> |
| <code>scripts/<wbr>text_<wbr>to_<wbr>bmp.py</code> <a href="scripts/text_to_bmp.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/text_to_bmp.py"></a><br>Dan BMP-filen og sammenlign billedpunkterne<br>Genskabt til kortet efter LukeFZ, Rozza, Algorythm og DarkMatter<br>15. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Algorythm"></a> |
| <code>scripts/<wbr>light_<wbr>pixels.py</code> <a href="scripts/light_pixels.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/light_pixels.py"></a><br>Markér 31 lysegrå billedpunkter med rødt<br>Genskabt til kortet efter en deltager uden navn<br>15. april 2019, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Discord-indlæg uden navn"></a> |
| <code>scripts/<wbr>life_<wbr>42.py</code> <a href="scripts/life_42.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/life_42.py"></a><br>Placér generation 42 og vend farverne på dens felter<br>Genskabt til kortet efter 4987372 og DarkMatter<br>26. januar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. januar 2023, DarkMatter"></a> |
| <code>result/<wbr>1_<wbr>acorn.bmp</code> <a href="result/1_acorn.bmp"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_acorn.bmp"></a><br>De 5432 byte i BMP-filen fra 2019<br>Resultat af `scripts/text_to_bmp.py` |
| <code>result/<wbr>1_<wbr>acorn.png</code> <a href="result/1_acorn.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_acorn.png"></a><br>Agernet forstørret 16 gange<br>Resultat af `scripts/text_to_bmp.py` |
| <code>result/<wbr>2_<wbr>light.png</code> <a href="result/2_light.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_light.png"></a><br>Billedpunkter med RGB 245, 245, 245 markeret med rødt<br>Resultat af `scripts/light_pixels.py` |
| <code>result/<wbr>3_<wbr>base.png</code> <a href="result/3_base.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_base.png"></a><br>Udgaven fra 2023 med en rød markering<br>Resultat af `scripts/life_42.py` |
| <code>result/<wbr>3_<wbr>mask.png</code> <a href="result/3_mask.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_mask.png"></a><br>Hvide felter på sort bund, 42 gange 42<br>Resultat af `scripts/life_42.py` |
| <code>result/<wbr>3_<wbr>life.png</code> <a href="result/3_life.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_life.png"></a><br>De syv startfelter og generation 42<br>Resultat af `scripts/life_42.py` |
| <code>result/<wbr>4_<wbr>inverted.png</code> <a href="result/4_inverted.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/4_inverted.png"></a><br>Bogstaverne i oprindelig størrelse<br>Resultat af `scripts/life_42.py` |
| <code>result/<wbr>4_<wbr>detail.png</code> <a href="result/4_detail.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/4_detail.png"></a><br>De to linjer forstørret<br>Resultat af `scripts/life_42.py` |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Algorythm_<wbr>output.bmp</code> <a href="result/members/2019-04-14_Algorythm_output.bmp"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2019-04-14_Algorythm_output.bmp"></a><br>Den første BMP-fil<br>Original · 14. april 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Algorythm"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>TranceFormation_<wbr>output.bmp</code> <a href="result/members/2019-04-14_TranceFormation_output.bmp"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2019-04-14_TranceFormation_output.bmp"></a><br>En anden læsning af bytene<br>Original · 14. april 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, TranceFormation"></a> |
| <code>result/<wbr>members/<wbr>2019-04-15_<wbr>Rozza_<wbr>img4.bmp</code> <a href="result/members/2019-04-15_Rozza_img4.bmp"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2019-04-15_Rozza_img4.bmp"></a><br>Det grå agern<br>Original · 15. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-15_<wbr>deleted-account_<wbr>Gale_<wbr>2019-04-15_<wbr>14-44-31.png</code> <a href="result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png"></a><br>De beskadigede billedpunkter med blåt<br>Original af en deltager uden navn<br>15. april 2019, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, Discord-indlæg uden navn"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>unknown.png</code> <a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2021-06-10_4987372_unknown.png"></a><br>De levende celler i generation 42<br>Original · 10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2023-01-26_<wbr>DarkMatter_<wbr>before_<wbr>image.png</code> <a href="result/members/2023-01-26_DarkMatter_before_image.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2023-01-26_DarkMatter_before_image.png"></a><br>Før farverne blev vendt<br>Original · 26. januar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. januar 2023, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2023-01-26_<wbr>DarkMatter_<wbr>after_<wbr>image.png</code> <a href="result/members/2023-01-26_DarkMatter_after_image.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2023-01-26_DarkMatter_after_image.png"></a><br>Efter at farverne blev vendt<br>Original · 26. januar 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. januar 2023, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **Acorn i Livets spil** <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Acorn i Livets spil"></a><br>4987372 henviste til startmønstret. |
| **Mathematica** <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Mathematica"></a><br>DarkMatter viste, hvordan man læser bytene. |
| **GraphicsGale** <a href="https://graphicsgale.com/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · GraphicsGale"></a><br>En spiller samlede billeder i programmet. |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · GIMP"></a><br>Markér de grå billedpunkter og sammenlign to lag. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
