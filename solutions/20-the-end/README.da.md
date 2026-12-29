<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a>
</p>

<div align="center">

# Ordene "the end" på et udskåret ark med billeder

</div>

<p align="center"><b>I filerne til INSIDE ligger et billede, der hedder FX_TheSecretScreens, et ark med 128 små billeder.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/screen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Se hver kolonne fra nederste række og op.</b><br>
Menneskene bliver slappe og falder.<br>
Der ligger støj over billederne.<br>
Det færdige spil viser aldrig arket, det er klippet ud.<br>
Den 24. december 2026 tydede <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> to ord i støjen.<br>
Med filerne her og din egen kopi af spillet kan du gøre det igen, i hånden eller med scripts.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=words-end-noise-four-films"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Det skal du bruge

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Spillet.</b><br>
Trinene er efterprøvet med pc-versionen fra Steam.</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetRipper"></a></td><td colspan="2" valign="middle"><b>I hånden:</b><br>
et program, der henter billeder ud af Unity-spil, for eksempel AssetRipper, og et billedprogram som GIMP eller Photoshop.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med scripts:</b><br>
Python 3 med numpy og Pillow, og UnityPy til trin 1.</td></tr>
</table>

<p align="center"><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a></p>

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "../INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Godt råd</b><br>
Skriv mappen med dit eget spil mellem anførselstegnene.<br>
Scriptene læser kun i spillet.<br>
De gemmer deres billeder i mappen <code>out</code>, og til sidst skriver hvert af dem, om resultatet er rigtigt.<br>
De rigtige billeder ligger i <code>result</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · 2_pieces_all.png · result/2_pieces_all.png"></a></td><td colspan="2" valign="middle"><b><code>try_orders.py</code> kører også uden spillet: Det tager resten af billederne fra <code>2_pieces_all.png</code>.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Det har du fra starten

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Arket med billeder, én fil fra spillet.</b><br>
Det er en del af spillet, så det ligger ikke i mappen her.<br>
I trin 1 står der, hvor du finder det i din egen kopi.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Trin for trin

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="940" colspan="2" valign="middle"><b>Se på billederne</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/folder.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>I Steam-versionen ligger arket i filen <code>INSIDE_Data/​sharedassets151.​assets</code>.</b><br>
Åbn filen i AssetRipper, find teksturen FX_TheSecretScreens, og gem den som PNG.<br>
<code>take_picture.py</code> gør det samme.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/number.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Arket er 256 pixels bredt og 2048 højt.</b><br>
Det har fire kolonner, med kolonne 1 til venstre.<br>
Hver kolonne har 32 billeder, det ene under det andet, og hvert billede er et kvadrat på 64 gange 64 pixels.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_frames.png" width="760" alt="Fire kvadratiske billeder, et fra hver kolonne: folk i en hal, lys i mørket, en person i en lyskegle, folk på en platform"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Fra venstre mod højre: kolonne 4 billede 28, kolonne 1 billede 4, kolonne 2 billede 19, kolonne 3 billede 12.</b><br>
Billederne tælles fra 0.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Fjern motivet</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Algorythm"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e7d9d524bf7ba965.avif" width="24" align="absmiddle" alt="Algorythm"></picture>&nbsp;<b>Algorythm</b> &nbsp;<sub>24. februar 2019</sub><br>
Algorythm beskrev metoden i 2019: Træk gennemsnittet af alle billeder i en kolonne fra hvert billede, og gør resten otte gange stærkere.<br>
Alt, hvad der står stille, forsvinder.<br>
Tilbage er mørke stykker, der ligner opskårne bogstaver.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>I hånden med GIMP eller Photoshop.</b><br>
Du kan tage alle 128 billeder på én gang:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Åbn billedet, og dupliker laget.</b><br>
Det nederste lag bliver, som det er.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Lav gennemsnittet på det øverste lag.</b><br>
Dupliker det, flyt kopien 1024 pixels ned, giv kopien en dækkraft på 50 %, og flet den nedad.<br>
Gør det samme igen med 512, 256, 128 og 64 pixels.<br>
Du flytter med Layer > Transform > Offset i GIMP eller Filter > Other > Offset i Photoshop, begge med "Wrap around".<br>
Til sidst ser alle 32 billeder i en kolonne ens ud, kun personerne er slørede.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Træk gennemsnittet fra.</b><br>
I GIMP giver du det øverste lag tilstanden Grain extract og fletter det nedad.<br>
I Photoshop vælger du det nederste lag og derefter Image > Apply Image med det øverste lag, Subtract, scale 1, offset 128.<br>
Skjul så det øverste lag.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Gør kontrasten otte gange stærkere: Åbn Levels, og sæt input til 112 og 144.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Lyset i kolonne 1 skifter efter den første halvdel.</b><br>
Med det simple gennemsnit bliver mange af kolonnens stykker derfor sorte eller hvide, når du gør det i hånden.<br>
Ordene kan stadig læses.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med scriptet.</b><br>
<code>the_end.py</code> sammenligner kun hver halvdel af et billede med halvdele, der har samme lys.<br>
Derfor bliver kolonne 1 tydeligere end i hånden.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Hvert billede rummer to stykker, ét i den øvre halvdel og ét i den nedre.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/2_pieces.png" width="760" alt="De samme fire billeder: grå, med mørkere områder, der har lige og runde kanter. En farvet linje skiller den øvre halvdel fra den nedre."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="940" colspan="2" valign="middle"><b>Sæt halvdelene i rækkefølge</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Stykkerne ligger på siden og er spejlvendt.</b><br>
Derfor bliver hver halvdel drejet 90 grader med uret og derefter vendt fra venstre til højre.<br>
Nu er den 32 pixels bred og 64 høj.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Hver af arkets kolonner rummer en fjerdedel af bogstavernes højde.</b><br>
Oppefra og ned er det kolonne 4, 1, 2, 3.<br>
Striben har 66 pladser ved siden af hinanden, og hver er så bred som én halvdel.<br>
Både pladser og billeder tælles fra 0:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>den øvre halvdel af billede n kommer på plads 65 - 2n</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>den nedre halvdel af billede n kommer på plads 62 - 2n</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>I hånden.</b><br>
Arkets fire kolonner kan blive sammen, så du flytter 64 strimler og ikke 256 stykker:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Drej hele billedet 90 grader med uret, og vend det fra venstre til højre.</b><br>
Nu er det 2048 pixels bredt og 256 højt.<br>
Kolonnerne er blevet til rækker, med kolonne 1 øverst.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Lav et nyt billede på 2112 gange 256 pixels.</b><br>
Skær det drejede billede op i 64 lodrette strimler, hver 32 pixels bred.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Læg den 1. strimmel 2080 pixels fra venstre, den 3. ved 2016, den 5. ved 1952, altid 64 mindre.</b><br>
Det er de øvre halvdele.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Læg den 2. strimmel ved 1984, den 4. ved 1920, den 6. ved 1856, altid 64 mindre.</b><br>
Det er de nedre halvdele.<br>
Den sidste strimmel ender ved 0.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Kolonne 4 er nu den nederste række.</b><br>
Klip den række ud, den er 64 pixels høj, flyt de tre andre 64 pixels ned, og læg den øverst.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20-3_square.avif" width="760" alt="En grå stribe med ordene the end i meget brede bogstaver, skåret i strimler"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Stykkerne danner ordene.</b><br>
Men billederne er stadig kvadratiske, og bogstaverne er meget brede.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/search.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Sådan blev rækkefølgen fundet.</b><br>
Et script prøvede rækkefølgerne.<br>
<code>try_orders.py</code> gør det igen i en kort udgave.<br>
I den rigtige rækkefølge fortsætter en linje fra den ene halvdel ind i den næste.<br>
Scriptet prøver de mulige pladser til halvdelene og måler, hvor godt kanterne passer sammen.<br>
Denne rækkefølge passer bedst, og ingen af 300 tilfældige kommer i nærheden af den.<br>
Så tegner scriptet alle 24 rækkefølger af de fire kolonner, og øjet vælger: Kun én af dem giver to ord.<br>
Det er den syvende stribe i højre kolonne.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20.avif" width="760" alt="24 striber, en for hver rækkefølge af kolonnerne. Kun striben 4, 1, 2, 3 viser hele bogstaver."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/warning.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>En fejl undervejs: Først blev striben lukket til en ring, og en tom strimmel havnede midt i d'et.</b><br>
Men linjen har en begyndelse og en slutning.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Stræk billederne til 16:9</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/screen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Det er formatet på en bred skærm.</b><br>
Stykkerne ligger på siden, så et billedes bredde er stribens højde.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>I GIMP eller Photoshop:</b><br>
Ændr stribens højde fra 256 til 455 pixels, og behold bredden.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med scriptet:</b><br>
<code>the_end.py</code> gør det til sidst.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20-4_wide.avif" width="760" alt="Den samme stribe, men højere: ordene the end i bogstaver med normal bredde"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Striben er den samme, og nu ser bogstaverne normale ud.</b><br>
Plads 1 og 64 er tomme, fordi de ikke findes i noget billede.<br>
Plads 64 hører til d'et.<br>
Striben er rå, og intet er tegnet ind.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Billederne på kortet er lavet i den samme rækkefølge, men lyset blev jævnet ud på en anden måde.</b><br>
Derfor ser støjen lidt anderledes ud der.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Find skrifttypen</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/review.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Den kunne først bestemmes, da bogstaverne havde normal bredde.</b><br>
Det er Arial eller en, der ligner meget.<br>
Dette billede er ikke fra spillet: Det viser de samme ord sat med Arial.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_arial.webp" width="760" alt="Ordene the end med sorte Arial-bogstaver på lys baggrund"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Vil du sammenligne, så skriv "the end" med Arial i dit eget program, og læg det oven på striben.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Det virkede ikke

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/play.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>At se billederne køre.</b><br>
Medlemmer lavede et levende billede af dem, og <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> bragte de fire skærme under bunkeren tilbage i et mod.<br>
Når billederne kører, glider der kun mørke stykker hen over dem, og ordene kan næsten ikke læses.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, TranceFormation"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>24. februar 2019</sub><br>
<b>At tage det for en filmeffekt.</b><br>
I 2019 tænkte TranceFormation på et almindeligt filmfilter.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 12. juli 2020, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>12. juli 2020</sub><br>
<b>Et tidligere forsøg på at tage bogstaverne ud.</b><br>
I 2020 huskede Pitch Bright et forsøg, og at man nok havde ment, at der ikke var noget i det.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Åbne spørgsmål

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Hvorfor står der "the end" på arket?</b><br>
Ordene kan være slutteksten fra en slutning, der blev klippet ud, eller fra en gammel film, der blev brugt som støj.<br>
Begge dele er gæt.<br>
Ordene står i filerne til både pc og Android.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Idéerne, der førte hertil

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 24. juli 2016, Atøm"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-atom.avif" width="24" align="absmiddle" alt="Atøm"></picture>&nbsp;<b>Atøm</b> &nbsp;<sub>24. juli 2016</sub><br>
2016: <b>Atøm</b> fandt arket i spillets filer og viste det på Steam</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 25. juli 2016, i_hate_drm"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-i_hate_drm.avif" width="24" align="absmiddle" alt="i_hate_drm"></picture>&nbsp;<b>i&#95;hate&#95;drm</b> &nbsp;<sub>25. juli 2016</sub><br>
2016: <b>i_hate_drm</b> lavede et bevægeligt billede af billederne på arket</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Algorythm"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e7d9d524bf7ba965.avif" width="24" align="absmiddle" alt="Algorythm"></picture>&nbsp;<b>Algorythm</b> &nbsp;<sub>24. februar 2019</sub><br>
2019: Algorythm forstærkede støjen og så, at hvert billede er delt i en øvre og en nedre halvdel</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Pickles"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/7e4edb681efa71bd.avif" width="24" align="absmiddle" alt="Pickles"></picture>&nbsp;<b>Pickles</b> &nbsp;<sub>24. februar 2019</sub><br>
2019: Pickles tænkte, at der måske er en skjult besked, når billederne står ved siden af hinanden, men holdt det for støj</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 24. februar 2019, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>24. februar 2019</sub><br>
2019: Pitch Bright så bogstaver, der er drejet 90 grader</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 12. juli 2020, HurgBurg"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/529fe4662915aaec.avif" width="24" align="absmiddle" alt="HurgBurg"></picture>&nbsp;<b>HurgBurg</b> &nbsp;<sub>12. juli 2020</sub><br>
2020: HurgBurg så opskårne bogstaver og tal, der glider opad</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 27. december 2025, pingwheel"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="pingwheel"></picture>&nbsp;<b>pingwheel</b> &nbsp;<sub>27. december 2025</sub><br>
2025: <b>pingwheel</b> så bogstaver og spurgte, hvilket ord det var</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/history.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>2026: <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> satte stykkerne i rækkefølge og læste ordene</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">Fil</th><th colspan="2" valign="middle">Hvad det er · Hvor den kommer fra</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="scripts/take_picture.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/take_picture.py"></a></td><td width="880" colspan="2" valign="middle"><b><code>scripts/take_​picture.py</code></b><br>
Henter billedet ud af din egen kopi af spillet<br>
Lavet til kortet</td></tr>
<tr><td align="center" valign="middle"><a href="scripts/the_end.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/the_end.py"></a></td><td colspan="2" valign="middle"><b><code>scripts/the_end.py</code></b><br>
Fjerner motivet og sætter stykkerne sammen til ordene<br>
Lavet til kortet</td></tr>
<tr><td align="center" valign="middle"><a href="scripts/try_orders.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/try_orders.py"></a></td><td colspan="2" valign="middle"><b><code>scripts/try_​orders.py</code></b><br>
Prøver rækkefølgerne af de halve billeder og af arkets kolonner<br>
Lavet til kortet</td></tr>
<tr><td align="center" valign="middle"><a href="result/1_frames.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/1_frames.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_frames.png</code></b><br>
Et billede fra hver af arkets kolonner<br>
Resultat af <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/2_pieces.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_pieces.png</code></b><br>
De samme billeder uden motivet<br>
Resultat af <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/2_pieces_all.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_pieces_​all.png</code></b><br>
Resten af alle 128 billeder<br>
Resultat af <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_all_orders.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/3_all_orders.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_all_​orders.png</code></b><br>
De 24 rækkefølger af de fire kolonner<br>
Resultat af <code>scripts/try_​orders.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_square.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/3_square.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_square.png</code></b><br>
Ordene af de kvadratiske billeder<br>
Resultat af <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_wide.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/4_wide.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_wide.png</code></b><br>
Den samme stribe med billederne i 16:9<br>
Resultat af <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_arial.webp"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/5_arial.webp"></a></td><td colspan="2" valign="middle"><b><code>result/5_arial.webp</code></b><br>
De samme ord sat med Arial, ikke fra spillet<br>
Lavet til kortet</td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">Af · Hvad det er</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetRipper"></a></td><td width="880" colspan="2" valign="middle"><b>AssetRipper</b><br>
Henter billeder ud af Unity-spil, med vinduer og knapper</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/Perfare/AssetStudio"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetStudio"></a></td><td colspan="2" valign="middle"><b>AssetStudio</b><br>
Gør det samme.<br>
Bliver ikke længere opdateret</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/K0lb3/UnityPy"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · UnityPy"></a></td><td colspan="2" valign="middle"><b>UnityPy</b><br>
Python-bibliotek, som take_picture.py bruger</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · GIMP"></a></td><td colspan="2" valign="middle"><b>GIMP</b><br>
Gratis billedprogram til at gøre det i hånden</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
