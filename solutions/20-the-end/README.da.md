<div align="center">

# Ordene "the end" på et udskåret ark med billeder

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I filerne til INSIDE ligger et billede, der hedder FX_TheSecretScreens, et ark med 128 små billeder. Se hver kolonne fra nederste række og op. Menneskene bliver slappe og falder. Der ligger støj over billederne. Det færdige spil viser aldrig arket, det er klippet ud. Den 24. december 2026 tydede <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** to ord i støjen. Med filerne her og din egen kopi af spillet kan du gøre det igen, i hånden eller med scripts.

- [Fundet på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=words-end-noise-four-films)
- [Alle løste gåder, som du selv kan prøve](../README.da.md)

<div align="center">

## Det skal du bruge

</div>

- **Spillet.** Trinene er efterprøvet med pc-versionen fra Steam.
- **I hånden:** et program, der henter billeder ud af Unity-spil, for eksempel [AssetRipper](https://github.com/AssetRipper/AssetRipper), og et billedprogram som GIMP eller Photoshop.
- **Med scripts:** Python 3 med numpy og Pillow, og UnityPy til trin 1. [Sådan henter du en enkelt mappe](../README.da.md#one-folder)

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "C:/Program Files (x86)/Steam/steamapps/common/INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

Skriv mappen med dit eget spil mellem anførselstegnene. Scriptene læser kun i spillet. De gemmer deres billeder i mappen `out`, og til sidst skriver hvert af dem, om resultatet er rigtigt. De rigtige billeder ligger i `result`.

`try_orders.py` kører også uden spillet: Det tager resten af billederne fra [2_pieces_all.png](result/2_pieces_all.png).

<div align="center">

## Det har du fra starten

</div>

Arket med billeder, én fil fra spillet. Det er en del af spillet, så det ligger ikke i mappen her. I trin 1 står der, hvor du finder det i din egen kopi.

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

<img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** beskrev metoden i 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313)): Træk gennemsnittet af alle billeder i en kolonne fra hvert billede, og gør resten otte gange stærkere. Alt, hvad der står stille, forsvinder. Tilbage er mørke stykker, der ligner opskårne bogstaver.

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
<img src="result/3_square.png" width="760" alt="En grå stribe med ordene the end i meget brede bogstaver, skåret i strimler">
</p>

Stykkerne danner ordene. Men billederne er stadig kvadratiske, og bogstaverne er meget brede.

**Sådan blev rækkefølgen fundet.** Et script prøvede rækkefølgerne. `try_orders.py` gør det igen i en kort udgave. I den rigtige rækkefølge fortsætter en linje fra den ene halvdel ind i den næste. Scriptet prøver de mulige pladser til halvdelene og måler, hvor godt kanterne passer sammen. Denne rækkefølge passer bedst, og ingen af 300 tilfældige kommer i nærheden af den. Så tegner scriptet alle 24 rækkefølger af de fire kolonner, og øjet vælger: Kun én af dem giver to ord. Det er den syvende stribe i højre kolonne.

<p align="center">
<img src="result/3_all_orders.png" width="760" alt="24 striber, en for hver rækkefølge af kolonnerne. Kun striben 4, 1, 2, 3 viser hele bogstaver.">
</p>

En fejl undervejs: Først blev striben lukket til en ring, og en tom strimmel havnede midt i d'et. Men linjen har en begyndelse og en slutning.

### 4. Stræk billederne til 16:9

Det er formatet på en bred skærm. Stykkerne ligger på siden, så et billedes bredde er stribens højde.

- **I GIMP eller Photoshop:** Ændr stribens højde fra 256 til 455 pixels, og behold bredden.
- **Med scriptet:** `the_end.py` gør det til sidst.

<p align="center">
<img src="result/4_wide.png" width="760" alt="Den samme stribe, men højere: ordene the end i bogstaver med normal bredde">
</p>

Striben er den samme, og nu ser bogstaverne normale ud. Plads 1 og 64 er tomme, fordi de ikke findes i noget billede. Plads 64 hører til d'et. Striben er rå, og intet er tegnet ind.

Billederne på kortet er lavet i den samme rækkefølge, men lyset blev jævnet ud på en anden måde. Derfor ser støjen lidt anderledes ud der.

### 5. Find skrifttypen

Den kunne først bestemmes, da bogstaverne havde normal bredde. Det er Arial eller en, der ligner meget. Dette billede er ikke fra spillet: Det viser de samme ord sat med Arial.

<p align="center">
<img src="result/5_arial.webp" width="760" alt="Ordene the end med sorte Arial-bogstaver på lys baggrund">
</p>

Vil du sammenligne, så skriv "the end" med Arial i dit eget program, og læg det oven på striben.

<div align="center">

## Det virkede ikke

</div>

- **At se billederne køre.** Medlemmer lavede et levende billede af dem, og <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** bragte de fire skærme under bunkeren tilbage i et mod. Når billederne kører, glider der kun mørke stykker hen over dem, og ordene kan næsten ikke læses.
- **At tage det for en filmeffekt.** I 2019 tænkte <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800)) på et almindeligt filmfilter.
- **Et tidligere forsøg på at tage bogstaverne ud.** I 2020 huskede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296)) et forsøg, og at man nok havde ment, at der ikke var noget i det.

<div align="center">

## Det ved man stadig ikke

</div>

Hvorfor står der "the end" på arket? Ordene kan være slutteksten fra en slutning, der blev klippet ud, eller fra en gammel film, der blev brugt som støj. Begge dele er gæt. Ordene står i filerne til både pc og Android.

<div align="center">

## Idéerne, der førte hertil

</div>

- 2016: **Atøm** fandt arket i spillets filer og viste det på Steam ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342))
- 2016: **i_hate_drm** lavede et bevægeligt billede ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291)) af billederne på arket
- 2019: <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** forstærkede støjen og så, at hvert billede er delt i en øvre og en nedre halvdel ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769))
- 2019: <img src="../../media/faces/7e4edb681efa71bd.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pickles** tænkte, at der måske er en skjult besked ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023)), når billederne står ved siden af hinanden, men holdt det for støj
- 2019: <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** så bogstaver, der er drejet 90 grader ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043))
- 2020: <img src="../../media/faces/529fe4662915aaec.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**HurgBurg** så opskårne bogstaver og tal ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589)), der glider opad
- 2025: **pingwheel** så bogstaver ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122)) og spurgte, hvilket ord det var
- 2026: <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** satte stykkerne i rækkefølge og læste ordene

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [scripts/take_picture.py](scripts/take_picture.py) | Henter billedet ud af din egen kopi af spillet | Lavet til kortet |
| [scripts/the_end.py](scripts/the_end.py) | Fjerner motivet og sætter stykkerne sammen til ordene | Lavet til kortet |
| [scripts/try_orders.py](scripts/try_orders.py) | Prøver rækkefølgerne af de halve billeder og af arkets kolonner | Lavet til kortet |
| [result/1_frames.png](result/1_frames.png) | Et billede fra hver af arkets kolonner | Resultat af `scripts/the_end.py` |
| [result/2_pieces.png](result/2_pieces.png) | De samme billeder uden motivet | Resultat af `scripts/the_end.py` |
| [result/2_pieces_all.png](result/2_pieces_all.png) | Resten af alle 128 billeder | Resultat af `scripts/the_end.py` |
| [result/3_all_orders.png](result/3_all_orders.png) | De 24 rækkefølger af de fire kolonner | Resultat af `scripts/try_orders.py` |
| [result/3_square.png](result/3_square.png) | Ordene af de kvadratiske billeder | Resultat af `scripts/the_end.py` |
| [result/4_wide.png](result/4_wide.png) | Den samme stribe med billederne i 16:9 | Resultat af `scripts/the_end.py` |
| [result/5_arial.webp](result/5_arial.webp) | De samme ord sat med Arial, ikke fra spillet | Lavet til kortet |

</div>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [AssetRipper](https://github.com/AssetRipper/AssetRipper) |  | Henter billeder ud af Unity-spil, med vinduer og knapper |
| [AssetStudio](https://github.com/Perfare/AssetStudio) |  | Gør det samme. Bliver ikke længere opdateret |
| [UnityPy](https://github.com/K0lb3/UnityPy) |  | Python-bibliotek, som take_picture.py bruger |
| [GIMP](https://www.gimp.org/) |  | Gratis billedprogram til at gøre det i hånden |

</div>

<!-- /links -->
