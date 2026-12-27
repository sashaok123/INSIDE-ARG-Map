<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Koden til bunkerdøren under majsmarken

</div>

I INSIDE åbner du den runde dør under majsmarken med et håndtag.
To spillere kan begynde med hver sin bevægelse og begge få døren op.
De 14 bevægelser gentager sig i en ring. Du kan afprøve alle startsteder på papir.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=how-open-hidden-bunker-hatch"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## To måder at tjekke koden på

</div>

**I hånden.** Brug et ark papir og de to tekstfiler i `materials`.
Du behøver kun spillet, hvis du vil høre lydene eller åbne døren.

**Med Python 3 og Pillow.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a>

Åbn PowerShell i mappen `01-bunker-door-code`.

Kør disse kommandoer i PowerShell.

    python -m pip install Pillow
    python scripts/tones_to_moves.py

Sammenlign de fire billeder og `starts.txt` i `out` med facit.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a><br>
Scriptet læser spillernes noter. Det analyserer ikke lyden fra spillet.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 12. juli 2017 beskrev **Gila** vejen til håndtaget.<br>12. juli 2017, Gila <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Steam, 12. juli 2017, Gila"></a><br>
Sluk alle 14 kugler, også den store, og vend tilbage til majsmarken.
Find lemmen til venstre i den første lysning.
Hold knappen til at gribe fat nede, og løft lemmen.
Kravl ned ad stigen, og gå til højre hen til håndtaget.

Den 5. juni 2020 nævnte Pickle den gule ledning, der fører ind i marken.<br>5. juni 2020, Pickle <a href="https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 5. juni 2020, Pickle"></a><br>
Samme dag beskrev <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar for aperson1">&nbsp;**aperson1** metalklangen, når drengen træder på lemmen.<br>5. juni 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 5. juni 2020, aperson1"></a>

<p align="center">
<img src="materials/0_hatch.png" width="1240" alt="Drengen står ved den åbne lem i majsmarken. Det mørke låg ses til venstre for drengen.">
</p>

Drengen står ved den åbne lem i majsmarken. Det mørke låg ses til venstre for drengen. Billedet er gjort lysere.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Skriv de 14 bevægelser ned

Den 29. juni 2016 åbnede **ZZZZZZach** døren og skrev de 14 bevægelser i en kommentar.<br>29. juni 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, ZZZZZZach"></a><br>
Brett Makedonski takkede ZZZZZZach i beskrivelsen af sin video.<br>29. juni 2016, Brett Makedonski <a href="https://www.youtube.com/watch?v=v8jTtvgXbMQ"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 29. juni 2016, Brett Makedonski"></a><br>
Samme aften pegede **petereggboy** på båndoptageren i spillet.<br>29. juni 2016, petereggboy <a href="https://www.youtube.com/watch?v=zRJ2-tEb89U&amp;lc=Ugg0za2QMR8uoXgCoAEC"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, petereggboy"></a>

Læs første linje i <code>starts.txt</code> fra venstre mod højre.<br><code>starts.txt</code> <a href="materials/starts.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · starts.txt · materials/starts.txt"></a><br>
`U` betyder op, `R` til højre og `L` til venstre.
Scriptet tegner en pil for hver bevægelse.

<p align="center">
<img src="result/1_moves.png" width="760" alt="De første tre af de 14 pile peger opad, og de sidste tre peger mod højre.">
</p>

Se efter, om lampen ved døren lyser i spillet. Bevæg håndtaget én gang for hver pil.
Så skulle den runde dør åbne, som <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Avatar for fqpl">&nbsp;**fqpl** beskrev den 7. juli 2016.<br>7. juli 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Steam, 7. juli 2016, fqpl"></a>

<p align="center">
<a href="materials/1_lever.png"><img src="../../.github/readme/solutions/step-01.avif" width="610" alt="Åbn hele billedet. Håndtaget til venstre og lampen, der lyser over den runde dør."></a>
</p>

Til billedet tændte vi manuelt lyset fra tiden efter den store kugle og tredoblede begge lampers lysstyrke.

### 2. Sammenlign to startsteder

Den 1. juli 2016 opdagede balbright78, at den ene kode begyndte midt i den anden.<br>1. juli 2016, balbright78 <a href="https://www.youtube.com/watch?v=8JrxAhIRM3k&amp;lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · YouTube, 1. juli 2016, balbright78"></a><br>
Den 7. juli viste <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Avatar for fqpl">&nbsp;**fqpl** den anden linje i filen i en vejledning på Steam.<br>7. juli 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Steam, 7. juli 2016, fqpl"></a><br>
Dagen efter foreslog fqpl, at man kunne begynde hvor som helst.<br>8. juli 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · Steam, 8. juli 2016, fqpl"></a>

1. Skriv `UURLRRRUUURLLL` i en ring med uret. Sæt det første `U` øverst.
2. Læs fra plads 8 til 14 og derefter fra plads 1 til 7.
3. Sammenlign med første linje. Begge giver `UUURLLLUURLRRR`.

<p align="center">
<img src="result/2_starts.png" width="480" alt="De orange pile på cirklen viser de to startsteder. fqpl begynder på plads 1 og ZZZZZZach på plads 8.">
</p>

### 3. Find den bevægelse, der passer til hver lyd

Den 11. juli 2016 forklarede Ribbit Rocket, at hver lyd svarer til en retning på håndtaget.<br>11. juli 2016, Ribbit Rocket <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · Steam, 11. juli 2016, Ribbit Rocket"></a><br>
Den 23. juli nævnte MASTAN stederne ved kugle 5, 12 og 13.<br>23. juli 2016, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 23. juli 2016, MASTAN"></a><br>
Den 23. juli 2016 delte **i_hate_drm** albummet på Steam.<br>23. juli 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 23. juli 2016, i_hate_drm"></a><br>
I billedteksten viste i_hate_drm både bogstaver og pile.<br>23. juli 2016, i&#95;hate&#95;drm · Imgur <a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-archive-da.avif" height="28" alt="Arkiv · Steam, 23. juli 2016, i_hate_drm · Imgur"></a>

1. Åbn <code>tones.txt</code>. Sammenlign hvert bogstav med pilen nedenunder.<br><code>tones.txt</code> <a href="materials/tones.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tones.txt · materials/tones.txt"></a>
2. Erstat `A` med `R`, `C` med `U` og `F` med `L`.
3. Læs cirklen med uret fra plads 5. Du får `RRRUUURLLLUURL`.

<p align="center">
<img src="result/3_tones.png" width="760" alt="Pilene viser bevægelsen for hvert bogstav. A er til højre, C er op og F er til venstre.">
</p>

Scriptet sammenligner bogstaverne med pilene og viser alle 14 startsteder.<br><code>starts.txt</code> <a href="result/starts.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · alle 14 startsteder · result/starts.txt"></a><br>
Den 11. april 2017 beskrev Barking Sands en hel omgang.<br>11. april 2017, Barking Sands <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · Steam, 11. april 2017, Barking Sands"></a><br>
Den 23. oktober 2022 forklarede Ghost Walker, hvordan man finder koden efter gehør.<br>23. oktober 2022, Ghost Walker <a href="https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 23. oktober 2022, Ghost Walker"></a><br>
Lær de tre lyde ved håndtaget, og skriv en hel omgang ned ved båndoptageren.
Ifølge <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Avatar for fqpl">&nbsp;**fqpl** står den for foden af stigen i kapitel 16.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Hvorfor døren åbnede ved forsøg 22

</div>

Dette forsøg fra 2023 forklarer et senere resultat. Du kan åbne døren med de 14 bevægelser ovenfor.

Den 15. oktober 2023 delte <img src="../../media/faces/05269d99dfd0cd8c.avif" width="20" height="20" align="absmiddle" alt="Avatar for BHKR">&nbsp;**BHKR** 81 forsøg med ændringer på plads 2, 4, 11 og 12.<br>15. oktober 2023, BHKR · <code>2023-10-15_<wbr>BHKR_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · 81 forsøg · materials/members/2023-10-15_BHKR_combos.txt"></a><br>15. oktober 2023, BHKR <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, BHKR"></a><br>
Hos <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="Avatar for Raezores">&nbsp;**Raezores** åbnede døren midt i forsøg 22.<br>15. oktober 2023, Raezores <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, Raezores"></a><br>
<img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="Avatar for grky">&nbsp;**grky** gentog forsøg 21 og 22 lige efter hinanden.<br>15. oktober 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a>

1. Tag de sidste tre bevægelser fra forsøg 21, `LLL`.
2. Tilføj de første elleve fra forsøg 22, `UURLRRRUUUR`.
3. Find `LLLUURLRRRUUUR` som nummer 12 på listen fra grky.<br>15. oktober 2023, grky · <code>2023-10-15_<wbr>grky_<wbr>orig_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · listen fra grky · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>15. oktober 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a>

<p align="center">
<img src="result/4_overlap.png" width="760" alt="De sidste tre bevægelser i forsøg 21 og de første elleve i forsøg 22 giver hele koden.">
</p>

De to forsøg giver 15 muligheder for at vælge 14 bevægelser i træk.
Scriptet finder kun koden fra bevægelse 12.
Den 22. oktober 2023 åbnede Raezores døren med otte andre varianter.<br>22. oktober 2023, Raezores <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, Raezores"></a><br>
grky genkendte alle otte fra listen.<br>22. oktober 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, grky"></a><br>
Den 12. november 2023 viste Penta, hvordan spillet tjekker bevægelserne.<br>12. november 2023, Penta <a href="https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 12. november 2023, Penta"></a><br>
Den 12. april 2026 fandt <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar for EropKol">&nbsp;**EropKol** fire lydspor med koden i spillets filer.<br>12. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 12. april 2026, EropKol"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

- Den 29. juni 2016 prøvede **ZZZZZZach** prikkerne i baggrunden, men døren forblev lukket.<br>29. juni 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, ZZZZZZach"></a>
- Forsøg 22 alene passer ikke med nogen af de 14 varianter. Slutningen af forsøg 21 skal med.<br>15. oktober 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a>
- Den 22. oktober 2023 delte **BigDusty** et script til at lede efter andre koder. Den 29. oktober forklarede <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter**, hvorfor listen manglede koder på tværs af slutning og begyndelse.<br>22. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a><br>29. oktober 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 29. oktober 2023, DarkMatter"></a>

Filerne i tools/members stammer fra den senere søgning.<br><a href="tools/members"><img src="../../.github/readme/links/jump-tools-da.avif" width="449" alt="Spillernes værktøjer"></a><br>
Læs dem kun som tekst. AutoHotkey kan sende tastetryk til andre vinduer.<br>22. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a><br>
Den lange liste 5B og delene findes i beskederne.<br>26. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a><br>7. november 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 7. november 2023, BigDusty"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Hvordan fandt den første spiller koden? Det spurgte s o u p om den 28. oktober 2018.<br>28. oktober 2018, s o u p <a href="https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2018, s o u p"></a><br>
Et svar samme dag knyttede hver af håndtagets tre stillinger til en lyd.<br>28. oktober 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2018, Discord-indlæg uden navn"></a><br>
Den 5. januar 2024 beskrev NervXT de samme lyde ved håndtaget og på båndoptageren i kapitel 16.<br>5. januar 2024, NervXT <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · Steam, 5. januar 2024, NervXT"></a><br>
Den 29. juni 2016 skrev **ZZZZZZach** bevægelserne. Kommentaren siger ikke, hvordan ZZZZZZach fandt dem.<br>29. juni 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, ZZZZZZach"></a>

Fandt nogen slutningen uden en guide? Det spurgte Atom om den 5. juni 2020.<br>5. juni 2020, Atom <a href="https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 5. juni 2020, Atom"></a><br>
Den 11. juni 2020 svarede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** ja.<br>11. juni 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 11. juni 2020, Pitch Bright"></a><br>
Det fremgår ikke af de gemte indlæg, hvem der først åbnede lemmen.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 34 filer</b></summary>

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>0_<wbr>hatch.png</code> <a href="materials/0_hatch.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · materials/0_hatch.png"></a><br>Den åbne lem i majsmarken<br>Original · 12. juli 2017, Gila <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Steam, 12. juli 2017, Gila"></a> |
| <code>materials/<wbr>1_<wbr>lever.png</code> <a href="materials/1_lever.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · materials/1_lever.png"></a><br>Håndtaget og lampen ved den runde dør<br>Lavet til kortet, den 26. december 2026 |
| <code>materials/<wbr>starts.txt</code> <a href="materials/starts.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/starts.txt"></a><br>De to rækkefølger skrevet med U, R og L<br>Genskabt til kortet efter ZZZZZZach og fqpl<br>7. juli 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Steam, 7. juli 2016, fqpl"></a> |
| <code>materials/<wbr>tones.txt</code> <a href="materials/tones.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/tones.txt"></a><br>Bogstaver og pile fra billedteksten til kugle 5, 12 og 13<br>Genskabt til kortet efter i_hate_drm<br>23. juli 2016, i&#95;hate&#95;drm · Imgur <a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-archive-da.avif" height="28" alt="Arkiv · Steam, 23. juli 2016, i_hate_drm · Imgur"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-15_<wbr>BHKR_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2023-10-15_BHKR_combos.txt"></a><br>81 forsøg med ændringer på fire pladser<br>Original · 15. oktober 2023, BHKR <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, BHKR"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-15_<wbr>grky_<wbr>orig_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>Alle 14 startsteder<br>Original · 15. oktober 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a> |
| <code>scripts/<wbr>tones_<wbr>to_<wbr>moves.py</code> <a href="scripts/tones_to_moves.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/tones_to_moves.py"></a><br>Omsæt bogstaverne til bevægelser, og tjek de to forsøg<br>Genskabt til kortet efter i_hate_drm, BHKR og grky<br>15. oktober 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a> |
| <code>result/<wbr>1_<wbr>moves.png</code> <a href="result/1_moves.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_moves.png"></a><br>De 14 bevægelser i kommentaren med løsningen<br>Resultat af `scripts/tones_to_moves.py` |
| <code>result/<wbr>2_<wbr>starts.png</code> <a href="result/2_starts.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_starts.png"></a><br>To startsteder på samme cirkel<br>Resultat af `scripts/tones_to_moves.py` |
| <code>result/<wbr>3_<wbr>tones.png</code> <a href="result/3_tones.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_tones.png"></a><br>En bevægelse for hvert bogstav<br>Resultat af `scripts/tones_to_moves.py` |
| <code>result/<wbr>4_<wbr>overlap.png</code> <a href="result/4_overlap.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/4_overlap.png"></a><br>Koden på tværs af forsøg 21 og 22<br>Resultat af `scripts/tones_to_moves.py` |
| <code>result/<wbr>starts.txt</code> <a href="result/starts.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/starts.txt"></a><br>De 14 rækker i den rækkefølge, grky brugte<br>Resultat af `scripts/tones_to_moves.py` |
| <code>tools/<wbr>members/<wbr>2023-10-22_<wbr>BigDusty_<wbr>sequence.py.txt</code> <a href="tools/members/2023-10-22_BigDusty_sequence.py.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tools/members/2023-10-22_BigDusty_sequence.py.txt"></a><br>Python-tekst fra den senere søgning efter andre koder<br>Original · 22. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-22_<wbr>BigDusty_<wbr>first.ahk.txt</code> <a href="tools/members/2023-10-22_BigDusty_first.ahk.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tools/members/2023-10-22_BigDusty_first.ahk.txt"></a><br>Det første AutoHotkey-script som tekst<br>Original · 22. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>5B.ahk.txt</code> <a href="tools/members/2023-10-26_BigDusty_5B.ahk.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tools/members/2023-10-26_BigDusty_5B.ahk.txt"></a><br>AutoHotkey-tekst til 5B.txt<br>Original · 26. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>test.ahk.txt</code> <a href="tools/members/2023-10-26_BigDusty_test.ahk.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tools/members/2023-10-26_BigDusty_test.ahk.txt"></a><br>AutoHotkey-tekst til test.txt<br>Original · 26. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>test.txt</code> <a href="materials/members/2023-10-26_BigDusty_test.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2023-10-26_BigDusty_test.txt"></a><br>Prøvedata fra den senere søgning<br>Original · 26. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-28_<wbr>BigDusty_<wbr>test.txt</code> <a href="materials/members/2023-10-28_BigDusty_test.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2023-10-28_BigDusty_test.txt"></a><br>Prøvedata fra den senere søgning<br>Original · 28. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2023, BigDusty"></a> |
| `BigDusty_Inside_N` (1-13, 17-18) <a href="tools/members"><img src="../../.github/readme/links/link-files-15-da.avif" height="28" alt="Åbn mappe · BigDusty_Inside_N · 15 filer"></a><br>AutoHotkey som tekst til de enkelte dele<br>BigDusty<br>28. oktober 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2023, BigDusty"></a><br>7. november 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 7. november 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-29_<wbr>DarkMatter_<wbr>missing.txt</code> <a href="tools/members/2023-10-29_DarkMatter_missing.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tools/members/2023-10-29_DarkMatter_missing.txt"></a><br>Wolfram-kode fra et skærmbillede uden den lokale mappesti<br>Genskabt til kortet efter DarkMatter<br>29. oktober 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 29. oktober 2023, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **AutoHotkey** <a href="https://www.autohotkey.com/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · AutoHotkey"></a><br>BigDusty brugte det til at lede efter andre koder |
| **Mathematica** <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Mathematica"></a><br>DarkMatter sammenlignede listerne i Wolfram Language |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
