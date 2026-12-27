<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Ordene "the end" på et udskåret ark med billeder

</div>

I filerne til INSIDE ligger et billede, der hedder FX_TheSecretScreens, et ark med 128 små billeder. Se hver kolonne fra nederste række og op. Menneskene bliver slappe og falder. Der ligger støj over billederne. Det færdige spil viser aldrig arket, det er klippet ud. Den 24. december 2026 tydede <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar for Kappa">&nbsp;**Kappa** to ord i støjen. Med filerne her og din egen kopi af spillet kan du gøre det igen, i hånden eller med scripts.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=words-end-noise-four-films"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Det skal du bruge

</div>

- **Spillet.** Trinene er efterprøvet med pc-versionen fra Steam.
- **I hånden:** et program, der henter billeder ud af Unity-spil, for eksempel AssetRipper, og et billedprogram som GIMP eller Photoshop.<br>AssetRipper <a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetRipper"></a>
- **Med scripts:** Python 3 med numpy og Pillow, og UnityPy til trin 1.<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a>

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "../INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

Skriv mappen med dit eget spil mellem anførselstegnene. Scriptene læser kun i spillet. De gemmer deres billeder i mappen `out`, og til sidst skriver hvert af dem, om resultatet er rigtigt. De rigtige billeder ligger i `result`.

`try_orders.py` kører også uden spillet: Det tager resten af billederne fra <code>2_<wbr>pieces_<wbr>all.png</code>.<br><code>2_<wbr>pieces_<wbr>all.png</code> <a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · 2_pieces_all.png · result/2_pieces_all.png"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Arket med billeder, én fil fra spillet. Det er en del af spillet, så det ligger ikke i mappen her. I trin 1 står der, hvor du finder det i din egen kopi.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Se på billederne

I Steam-versionen ligger arket i filen `INSIDE_Data/sharedassets151.assets`. Åbn filen i AssetRipper, find teksturen FX_TheSecretScreens, og gem den som PNG. `take_picture.py` gør det samme.

Arket er 256 pixels bredt og 2048 højt. Det har fire kolonner, med kolonne 1 til venstre. Hver kolonne har 32 billeder, det ene under det andet, og hvert billede er et kvadrat på 64 gange 64 pixels.

<p align="center">
<img src="result/1_frames.png" width="760" alt="Fire kvadratiske billeder, et fra hver kolonne: folk i en hal, lys i mørket, en person i en lyskegle, folk på en platform">
</p>

Fra venstre mod højre: kolonne 4 billede 28, kolonne 1 billede 4, kolonne 2 billede 19, kolonne 3 billede 12. Billederne tælles fra 0.

### 2. Fjern motivet

<img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar for Algorythm">&nbsp;**Algorythm** beskrev metoden i 2019: Træk gennemsnittet af alle billeder i en kolonne fra hvert billede, og gør resten otte gange stærkere. Alt, hvad der står stille, forsvinder. Tilbage er mørke stykker, der ligner opskårne bogstaver.<br>24. februar 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Algorythm"></a>

**I hånden med GIMP eller Photoshop.** Du kan tage alle 128 billeder på én gang:

1. Åbn billedet, og dupliker laget. Det nederste lag bliver, som det er.
2. Lav gennemsnittet på det øverste lag. Dupliker det, flyt kopien 1024 pixels ned, giv kopien en dækkraft på 50 %, og flet den nedad. Gør det samme igen med 512, 256, 128 og 64 pixels. Du flytter med Layer > Transform > Offset i GIMP eller Filter > Other > Offset i Photoshop, begge med "Wrap around". Til sidst ser alle 32 billeder i en kolonne ens ud, kun personerne er slørede.
3. Træk gennemsnittet fra. I GIMP giver du det øverste lag tilstanden Grain extract og fletter det nedad. I Photoshop vælger du det nederste lag og derefter Image > Apply Image med det øverste lag, Subtract, scale 1, offset 128. Skjul så det øverste lag.
4. Gør kontrasten otte gange stærkere: Åbn Levels, og sæt input til 112 og 144.

Lyset i kolonne 1 skifter efter den første halvdel. Med det simple gennemsnit bliver mange af kolonnens stykker derfor sorte eller hvide, når du gør det i hånden. Ordene kan stadig læses.

**Med scriptet.** `the_end.py` sammenligner kun hver halvdel af et billede med halvdele, der har samme lys. Derfor bliver kolonne 1 tydeligere end i hånden.

Hvert billede rummer to stykker, ét i den øvre halvdel og ét i den nedre.

<p align="center">
<img src="result/2_pieces.png" width="760" alt="De samme fire billeder: grå, med mørkere områder, der har lige og runde kanter. En farvet linje skiller den øvre halvdel fra den nedre.">
</p>

### 3. Sæt halvdelene i rækkefølge

Stykkerne ligger på siden og er spejlvendt. Derfor bliver hver halvdel drejet 90 grader med uret og derefter vendt fra venstre til højre. Nu er den 32 pixels bred og 64 høj.

Hver af arkets kolonner rummer en fjerdedel af bogstavernes højde. Oppefra og ned er det kolonne 4, 1, 2, 3. Striben har 66 pladser ved siden af hinanden, og hver er så bred som én halvdel. Både pladser og billeder tælles fra 0:

- den øvre halvdel af billede n kommer på plads 65 - 2n
- den nedre halvdel af billede n kommer på plads 62 - 2n

**I hånden.** Arkets fire kolonner kan blive sammen, så du flytter 64 strimler og ikke 256 stykker:

1. Drej hele billedet 90 grader med uret, og vend det fra venstre til højre. Nu er det 2048 pixels bredt og 256 højt. Kolonnerne er blevet til rækker, med kolonne 1 øverst.
2. Lav et nyt billede på 2112 gange 256 pixels. Skær det drejede billede op i 64 lodrette strimler, hver 32 pixels bred.
3. Læg den 1. strimmel 2080 pixels fra venstre, den 3. ved 2016, den 5. ved 1952, altid 64 mindre. Det er de øvre halvdele.
4. Læg den 2. strimmel ved 1984, den 4. ved 1920, den 6. ved 1856, altid 64 mindre. Det er de nedre halvdele. Den sidste strimmel ender ved 0.
5. Kolonne 4 er nu den nederste række. Klip den række ud, den er 64 pixels høj, flyt de tre andre 64 pixels ned, og læg den øverst.

<p align="center">
<a href="result/3_square.png"><img src="../../.github/readme/solutions/step-20-3_square.avif" width="760" alt="Åbn hele billedet. En grå stribe med ordene the end i meget brede bogstaver, skåret i strimler"></a>
</p>

Stykkerne danner ordene. Men billederne er stadig kvadratiske, og bogstaverne er meget brede.

**Sådan blev rækkefølgen fundet.** Et script prøvede rækkefølgerne. `try_orders.py` gør det igen i en kort udgave. I den rigtige rækkefølge fortsætter en linje fra den ene halvdel ind i den næste. Scriptet prøver de mulige pladser til halvdelene og måler, hvor godt kanterne passer sammen. Denne rækkefølge passer bedst, og ingen af 300 tilfældige kommer i nærheden af den. Så tegner scriptet alle 24 rækkefølger af de fire kolonner, og øjet vælger: Kun én af dem giver to ord. Det er den syvende stribe i højre kolonne.

<p align="center">
<a href="result/3_all_orders.png"><img src="../../.github/readme/solutions/step-20.avif" width="760" alt="Åbn hele billedet. 24 striber, en for hver rækkefølge af kolonnerne. Kun striben 4, 1, 2, 3 viser hele bogstaver."></a>
</p>

En fejl undervejs: Først blev striben lukket til en ring, og en tom strimmel havnede midt i d'et. Men linjen har en begyndelse og en slutning.

### 4. Stræk billederne til 16:9

Det er formatet på en bred skærm. Stykkerne ligger på siden, så et billedes bredde er stribens højde.

- **I GIMP eller Photoshop:** Ændr stribens højde fra 256 til 455 pixels, og behold bredden.
- **Med scriptet:** `the_end.py` gør det til sidst.

<p align="center">
<a href="result/4_wide.png"><img src="../../.github/readme/solutions/step-20-4_wide.avif" width="760" alt="Åbn hele billedet. Den samme stribe, men højere: ordene the end i bogstaver med normal bredde"></a>
</p>

Striben er den samme, og nu ser bogstaverne normale ud. Plads 1 og 64 er tomme, fordi de ikke findes i noget billede. Plads 64 hører til d'et. Striben er rå, og intet er tegnet ind.

Billederne på kortet er lavet i den samme rækkefølge, men lyset blev jævnet ud på en anden måde. Derfor ser støjen lidt anderledes ud der.

### 5. Find skrifttypen

Den kunne først bestemmes, da bogstaverne havde normal bredde. Det er Arial eller en, der ligner meget. Dette billede er ikke fra spillet: Det viser de samme ord sat med Arial.

<p align="center">
<img src="result/5_arial.webp" width="760" alt="Ordene the end med sorte Arial-bogstaver på lys baggrund">
</p>

Vil du sammenligne, så skriv "the end" med Arial i dit eget program, og læg det oven på striben.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

- **At se billederne køre.** Medlemmer lavede et levende billede af dem, og <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar for Kappa">&nbsp;**Kappa** bragte de fire skærme under bunkeren tilbage i et mod. Når billederne kører, glider der kun mørke stykker hen over dem, og ordene kan næsten ikke læses.
- **At tage det for en filmeffekt.** I 2019 tænkte <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar for TranceFormation">&nbsp;**TranceFormation** på et almindeligt filmfilter.<br>24. februar 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, TranceFormation"></a>
- **Et tidligere forsøg på at tage bogstaverne ud.** I 2020 huskede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** et forsøg, og at man nok havde ment, at der ikke var noget i det.<br>12. juli 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 12. juli 2020, Pitch Bright"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Hvorfor står der "the end" på arket? Ordene kan være slutteksten fra en slutning, der blev klippet ud, eller fra en gammel film, der blev brugt som støj. Begge dele er gæt. Ordene står i filerne til både pc og Android.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Idéerne, der førte hertil

</div>

- 2016: **Atøm** fandt arket i spillets filer og viste det på Steam<br>24. juli 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 24. juli 2016, Atøm"></a>
- 2016: **i_hate_drm** lavede et bevægeligt billede af billederne på arket<br>25. juli 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 25. juli 2016, i_hate_drm"></a>
- 2019: <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar for Algorythm">&nbsp;**Algorythm** forstærkede støjen og så, at hvert billede er delt i en øvre og en nedre halvdel<br>24. februar 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Algorythm"></a>
- 2019: <img src="../../media/faces/7e4edb681efa71bd.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pickles">&nbsp;**Pickles** tænkte, at der måske er en skjult besked, når billederne står ved siden af hinanden, men holdt det for støj<br>24. februar 2019, Pickles <a href="https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Pickles"></a>
- 2019: <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** så bogstaver, der er drejet 90 grader<br>24. februar 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Pitch Bright"></a>
- 2020: <img src="../../media/faces/529fe4662915aaec.avif" width="20" height="20" align="absmiddle" alt="Avatar for HurgBurg">&nbsp;**HurgBurg** så opskårne bogstaver og tal, der glider opad<br>12. juli 2020, HurgBurg <a href="https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 12. juli 2020, HurgBurg"></a>
- 2025: **pingwheel** så bogstaver og spurgte, hvilket ord det var<br>27. december 2025, pingwheel <a href="https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. december 2025, pingwheel"></a>
- 2026: <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Avatar for Kappa">&nbsp;**Kappa** satte stykkerne i rækkefølge og læste ordene

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>scripts/<wbr>take_<wbr>picture.py</code> <a href="scripts/take_picture.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/take_picture.py"></a><br>Henter billedet ud af din egen kopi af spillet<br>Lavet til kortet |
| <code>scripts/<wbr>the_<wbr>end.py</code> <a href="scripts/the_end.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/the_end.py"></a><br>Fjerner motivet og sætter stykkerne sammen til ordene<br>Lavet til kortet |
| <code>scripts/<wbr>try_<wbr>orders.py</code> <a href="scripts/try_orders.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/try_orders.py"></a><br>Prøver rækkefølgerne af de halve billeder og af arkets kolonner<br>Lavet til kortet |
| <code>result/<wbr>1_<wbr>frames.png</code> <a href="result/1_frames.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_frames.png"></a><br>Et billede fra hver af arkets kolonner<br>Resultat af `scripts/the_end.py` |
| <code>result/<wbr>2_<wbr>pieces.png</code> <a href="result/2_pieces.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_pieces.png"></a><br>De samme billeder uden motivet<br>Resultat af `scripts/the_end.py` |
| <code>result/<wbr>2_<wbr>pieces_<wbr>all.png</code> <a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_pieces_all.png"></a><br>Resten af alle 128 billeder<br>Resultat af `scripts/the_end.py` |
| <code>result/<wbr>3_<wbr>all_<wbr>orders.png</code> <a href="result/3_all_orders.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_all_orders.png"></a><br>De 24 rækkefølger af de fire kolonner<br>Resultat af `scripts/try_orders.py` |
| <code>result/<wbr>3_<wbr>square.png</code> <a href="result/3_square.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_square.png"></a><br>Ordene af de kvadratiske billeder<br>Resultat af `scripts/the_end.py` |
| <code>result/<wbr>4_<wbr>wide.png</code> <a href="result/4_wide.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/4_wide.png"></a><br>Den samme stribe med billederne i 16:9<br>Resultat af `scripts/the_end.py` |
| <code>result/<wbr>5_<wbr>arial.webp</code> <a href="result/5_arial.webp"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/5_arial.webp"></a><br>De samme ord sat med Arial, ikke fra spillet<br>Lavet til kortet |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **AssetRipper** <a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetRipper"></a><br>Henter billeder ud af Unity-spil, med vinduer og knapper |
| **AssetStudio** <a href="https://github.com/Perfare/AssetStudio"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetStudio"></a><br>Gør det samme. Bliver ikke længere opdateret |
| **UnityPy** <a href="https://github.com/K0lb3/UnityPy"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · UnityPy"></a><br>Python-bibliotek, som take_picture.py bruger |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · GIMP"></a><br>Gratis billedprogram til at gøre det i hånden |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
