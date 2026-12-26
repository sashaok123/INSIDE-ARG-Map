<div align="center">

# Koden til bunkerdøren under majsmarken

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I INSIDE åbner du den runde dør under majsmarken med et håndtag.
To spillere kan begynde med hver sin bevægelse og begge få døren op.
De 14 bevægelser gentager sig i en ring. Du kan afprøve alle startsteder på papir.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=how-open-hidden-bunker-hatch)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at tjekke koden på

</div>

**I hånden.** Brug et ark papir og de to tekstfiler i `materials`.
Du behøver kun spillet, hvis du vil høre lydene eller åbne døren.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i mappen `01-bunker-door-code`.

Kør disse kommandoer i PowerShell.

    python -m pip install Pillow
    python scripts/tones_to_moves.py

Sammenlign de fire billeder og `starts.txt` i `out` med [facit](result).
Scriptet læser spillernes noter. Det analyserer ikke lyden fra spillet.

<div align="center">

## Det har du fra starten

</div>

Den 12. juli 2017 beskrev **Gila** vejen til håndtaget ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=963706434)).
Sluk alle 14 kugler, også den store, og vend tilbage til majsmarken.
Find lemmen til venstre i den første lysning.
Hold knappen til at gribe fat nede, og løft lemmen.
Kravl ned ad stigen, og gå til højre hen til håndtaget.

Den 5. juni 2020 nævnte Pickle den gule ledning, der fører ind i marken ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788)).
Samme dag beskrev <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** metalklangen, når drengen træder på lemmen ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090)).

<p align="center">
<img src="materials/0_hatch.png" width="1240" alt="Drengen står ved den åbne lem i majsmarken. Det mørke låg ses til venstre for drengen.">
</p>

Drengen står ved den åbne lem i majsmarken. Det mørke låg ses til venstre for drengen. Billedet er gjort lysere.

<div align="center">

## Trin for trin

</div>

### 1. Skriv de 14 bevægelser ned

Den 29. juni 2016 åbnede **ZZZZZZach** døren og skrev de 14 bevægelser i en kommentar ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R)).
Brett Makedonski takkede ZZZZZZach i beskrivelsen af sin video ([YouTube](https://www.youtube.com/watch?v=v8jTtvgXbMQ)).
Samme aften pegede **petereggboy** på båndoptageren i spillet ([YouTube](https://www.youtube.com/watch?v=zRJ2-tEb89U&lc=Ugg0za2QMR8uoXgCoAEC)).

Læs første linje i [starts.txt](materials/starts.txt) fra venstre mod højre.
`U` betyder op, `R` til højre og `L` til venstre.
Scriptet tegner en pil for hver bevægelse.

<p align="center">
<img src="result/1_moves.png" width="760" alt="De første tre af de 14 pile peger opad, og de sidste tre peger mod højre.">
</p>

Se efter, om lampen ved døren lyser i spillet. Bevæg håndtaget én gang for hver pil.
Så skulle den runde dør åbne, som <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** beskrev den 7. juli 2016 ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162)).

<p align="center">
<img src="materials/1_lever.png" width="610" alt="Håndtaget til venstre og lampen, der lyser over den runde dør.">
</p>

Til billedet tændte vi manuelt lyset fra tiden efter den store kugle og tredoblede begge lampers lysstyrke.

### 2. Sammenlign to startsteder

Den 1. juli 2016 opdagede balbright78, at den ene kode begyndte midt i den anden ([YouTube](https://www.youtube.com/watch?v=8JrxAhIRM3k&lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5)).
Den 7. juli viste <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** den anden linje i filen i en vejledning på Steam ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162)).
Dagen efter foreslog fqpl, at man kunne begynde hvor som helst ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046)).

1. Skriv `UURLRRRUUURLLL` i en ring med uret. Sæt det første `U` øverst.
2. Læs fra plads 8 til 14 og derefter fra plads 1 til 7.
3. Sammenlign med første linje. Begge giver `UUURLLLUURLRRR`.

<p align="center">
<img src="result/2_starts.png" width="480" alt="De orange pile på cirklen viser de to startsteder. fqpl begynder på plads 1 og ZZZZZZach på plads 8.">
</p>

### 3. Find den bevægelse, der passer til hver lyd

Den 11. juli 2016 forklarede Ribbit Rocket, at hver lyd svarer til en retning på håndtaget ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058)).
Den 23. juli nævnte MASTAN stederne ved kugle 5, 12 og 13 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907)).
Den 23. juli 2016 delte **i_hate_drm** albummet på Steam ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/)).
I billedteksten viste i_hate_drm både bogstaver og pile ([Imgur](https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP)).

1. Åbn [tones.txt](materials/tones.txt). Sammenlign hvert bogstav med pilen nedenunder.
2. Erstat `A` med `R`, `C` med `U` og `F` med `L`.
3. Læs cirklen med uret fra plads 5. Du får `RRRUUURLLLUURL`.

<p align="center">
<img src="result/3_tones.png" width="760" alt="Pilene viser bevægelsen for hvert bogstav. A er til højre, C er op og F er til venstre.">
</p>

Scriptet sammenligner bogstaverne med pilene og viser [alle 14 startsteder](result/starts.txt).
Den 11. april 2017 beskrev Barking Sands en hel omgang ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631)).
Den 23. oktober 2022 forklarede Ghost Walker, hvordan man finder koden efter gehør ([Steam](https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/)).
Lær de tre lyde ved håndtaget, og skriv en hel omgang ned ved båndoptageren.
Ifølge <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** står den for foden af stigen i kapitel 16.

<div align="center">

## Hvorfor døren åbnede ved forsøg 22

</div>

Dette forsøg fra 2023 forklarer et senere resultat. Du kan åbne døren med de 14 bevægelser ovenfor.

Den 15. oktober 2023 delte <img src="../../media/faces/05269d99dfd0cd8c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**BHKR** [81 forsøg](materials/members/2023-10-15_BHKR_combos.txt) med ændringer på plads 2, 4, 11 og 12 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091)).
Hos <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** åbnede døren midt i forsøg 22 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915)).
<img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**grky** gentog forsøg 21 og 22 lige efter hinanden ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992)).

1. Tag de sidste tre bevægelser fra forsøg 21, `LLL`.
2. Tilføj de første elleve fra forsøg 22, `UURLRRRUUUR`.
3. Find `LLLUURLRRRUUUR` som nummer 12 på [listen fra grky](materials/members/2023-10-15_grky_orig_combos.txt) ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202)).

<p align="center">
<img src="result/4_overlap.png" width="760" alt="De sidste tre bevægelser i forsøg 21 og de første elleve i forsøg 22 giver hele koden.">
</p>

De to forsøg giver 15 muligheder for at vælge 14 bevægelser i træk.
Scriptet finder kun koden fra bevægelse 12.
Den 22. oktober 2023 åbnede Raezores døren med otte andre varianter ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386)).
grky genkendte alle otte fra listen ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608)).
Den 12. november 2023 viste Penta, hvordan spillet tjekker bevægelserne ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545)).
Den 12. april 2026 fandt <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** fire lydspor med koden i spillets filer ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745)).

<div align="center">

## Det virkede ikke

</div>

- Den 29. juni 2016 prøvede **ZZZZZZach** prikkerne i baggrunden, men døren forblev lukket ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC)).
- Forsøg 22 alene passer ikke med nogen af de 14 varianter. Slutningen af forsøg 21 skal med ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992)).
- Den 22. oktober 2023 delte **BigDusty** et script til at lede efter andre koder ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112)). Den 29. oktober forklarede <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter**, hvorfor listen manglede koder på tværs af slutning og begyndelse ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324)).

Filerne i [tools/members](tools/members) stammer fra den senere søgning.
Læs dem kun som tekst. AutoHotkey kan sende tastetryk til andre vinduer ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332)).
Den lange liste 5B ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107)) og delene ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284)) findes i beskederne.

<div align="center">

## Åbne spørgsmål

</div>

Hvordan fandt den første spiller koden? Det spurgte s o u p om den 28. oktober 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384)).
Et svar samme dag knyttede hver af håndtagets tre stillinger til en lyd ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120)).
Den 5. januar 2024 beskrev NervXT de samme lyde ved håndtaget og på båndoptageren i kapitel 16 ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215)).
Den 29. juni 2016 skrev **ZZZZZZach** bevægelserne ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R)). Kommentaren siger ikke, hvordan ZZZZZZach fandt dem.

Fandt nogen slutningen uden en guide? Det spurgte Atom om den 5. juni 2020 ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711)).
Den 11. juni 2020 svarede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** ja ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547)).
Det fremgår ikke af de gemte indlæg, hvem der først åbnede lemmen.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 34 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/0_hatch.png](materials/0_hatch.png) | Den åbne lem i majsmarken | Original af Gila, [den 12. juli 2017](https://steamcommunity.com/sharedfiles/filedetails/?id=963706434) |
| [materials/1_lever.png](materials/1_lever.png) | Håndtaget og lampen ved den runde dør | Lavet til kortet, den 26. december 2026 |
| [materials/starts.txt](materials/starts.txt) | De to rækkefølger skrevet med U, R og L | Genskabt til kortet efter ZZZZZZach og fqpl, [den 7. juli 2016](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162) |
| [materials/tones.txt](materials/tones.txt) | Bogstaver og pile fra billedteksten til kugle 5, 12 og 13 | Genskabt til kortet efter i_hate_drm, [den 23. juli 2016](https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP) |
| [materials/members/2023-10-15_BHKR_combos.txt](materials/members/2023-10-15_BHKR_combos.txt) | 81 forsøg med ændringer på fire pladser | Original af BHKR, [den 15. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091) |
| [materials/members/2023-10-15_grky_orig_combos.txt](materials/members/2023-10-15_grky_orig_combos.txt) | Alle 14 startsteder | Original af grky, [den 15. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202) |
| [scripts/tones_to_moves.py](scripts/tones_to_moves.py) | Omsæt bogstaverne til bevægelser, og tjek de to forsøg | Genskabt til kortet efter i_hate_drm, BHKR og grky, [den 15. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992) |
| [result/1_moves.png](result/1_moves.png) | De 14 bevægelser i kommentaren med løsningen | Resultat af `scripts/tones_to_moves.py` |
| [result/2_starts.png](result/2_starts.png) | To startsteder på samme cirkel | Resultat af `scripts/tones_to_moves.py` |
| [result/3_tones.png](result/3_tones.png) | En bevægelse for hvert bogstav | Resultat af `scripts/tones_to_moves.py` |
| [result/4_overlap.png](result/4_overlap.png) | Koden på tværs af forsøg 21 og 22 | Resultat af `scripts/tones_to_moves.py` |
| [result/starts.txt](result/starts.txt) | De 14 rækker i den rækkefølge, grky brugte | Resultat af `scripts/tones_to_moves.py` |
| [tools/members/2023-10-22_BigDusty_sequence.py.txt](tools/members/2023-10-22_BigDusty_sequence.py.txt) | Python-tekst fra den senere søgning efter andre koder | Original af BigDusty, [den 22. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112) |
| [tools/members/2023-10-22_BigDusty_first.ahk.txt](tools/members/2023-10-22_BigDusty_first.ahk.txt) | Det første AutoHotkey-script som tekst | Original af BigDusty, [den 22. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811) |
| [tools/members/2023-10-26_BigDusty_5B.ahk.txt](tools/members/2023-10-26_BigDusty_5B.ahk.txt) | AutoHotkey-tekst til 5B.txt | Original af BigDusty, [den 26. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107) |
| [tools/members/2023-10-26_BigDusty_test.ahk.txt](tools/members/2023-10-26_BigDusty_test.ahk.txt) | AutoHotkey-tekst til test.txt | Original af BigDusty, [den 26. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510) |
| [materials/members/2023-10-26_BigDusty_test.txt](materials/members/2023-10-26_BigDusty_test.txt) | Prøvedata fra den senere søgning | Original af BigDusty, [den 26. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510) |
| [materials/members/2023-10-28_BigDusty_test.txt](materials/members/2023-10-28_BigDusty_test.txt) | Prøvedata fra den senere søgning | Original af BigDusty, [den 28. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756) |
| `BigDusty_Inside_N` (1-13, 17-18)<br>[1](tools/members/2023-10-28_BigDusty_Inside_1.ahk.txt) [2](tools/members/2023-10-28_BigDusty_Inside_2.ahk.txt) [3](tools/members/2023-10-28_BigDusty_Inside_3.ahk.txt) [4](tools/members/2023-10-28_BigDusty_Inside_4.ahk.txt) [5](tools/members/2023-10-28_BigDusty_Inside_5.ahk.txt) [6](tools/members/2023-10-28_BigDusty_Inside_6.ahk.txt) [7](tools/members/2023-10-28_BigDusty_Inside_7.ahk.txt) [8](tools/members/2023-10-28_BigDusty_Inside_8.ahk.txt) [9](tools/members/2023-10-28_BigDusty_Inside_9.ahk.txt) [10](tools/members/2023-10-28_BigDusty_Inside_10.ahk.txt) [11](tools/members/2023-11-07_BigDusty_Inside_11.ahk.txt) [12](tools/members/2023-11-07_BigDusty_Inside_12.ahk.txt) [13](tools/members/2023-11-07_BigDusty_Inside_13.ahk.txt) [17](tools/members/2023-11-07_BigDusty_Inside_17.ahk.txt) [18](tools/members/2023-11-07_BigDusty_Inside_18.ahk.txt) | AutoHotkey som tekst til de enkelte dele | BigDusty, [28. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399), [7. november 2023](https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393) |
| [tools/members/2023-10-29_DarkMatter_missing.txt](tools/members/2023-10-29_DarkMatter_missing.txt) | Wolfram-kode fra et skærmbillede uden den lokale mappesti | Genskabt til kortet efter DarkMatter, [den 29. oktober 2023](https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767) |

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
| [AutoHotkey](https://www.autohotkey.com/) |  | BigDusty brugte det til at lede efter andre koder |
| [Mathematica](https://www.wolfram.com/mathematica/) |  | DarkMatter sammenlignede listerne i Wolfram Language |

</div>

<!-- /links -->
