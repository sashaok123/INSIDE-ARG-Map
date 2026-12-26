<div align="center">

# Sådan gav printeren på Xbox ordene NEW PLANET DISCOVERED

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I INSIDE på Xbox One udskriver printeren rækker af prikker, streger og skråstreger.
De lange rækker danner en cirkel.
Læs stregerne inde i cirklen som punktskrift, og se, hvorfor spillerne tvivlede på et af bogstaverne.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=circle-xbox-strings)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at læse cirklen på

</div>

**I hånden.** Brug ternet papir eller et regneark med kvadratiske felter.
Du skal kun bruge tegnrækkerne og tabellerne nedenfor.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i mappen `09-xbox-circle`.

Kør disse kommandoer i PowerShell.

    python -m pip install Pillow
    python scripts/sort_circle.py
    python scripts/circle_to_braille.py

Begge scripts læser filerne i `materials` hver for sig.
Sammenlign indholdet af `out` med [facit](result).
Det første script sammenligner cirklen med et billede. Det andet sammenligner tegnene med en besked.
Du kan gøre begge dele uden spillet og uden adgang til hjemmesiden.

<div align="center">

## Det har du fra starten

</div>

Den 25. juni 2018 skrev PitchBright om 36 tegn på Xbox mod 32 på pc ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=61#c1727575977538923141)).
Den 26. juni delte <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** [listen](materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257)) og talte 47 forskellige rækker ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461285019919450123)).
Den 27. juni delte Cowrus en optagelse fra en anden Xbox ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461361318658834432)).

<div align="center">

## Trin for trin

</div>

### 1. Sortér de 35 lange rækker

Den 26. juni 2018 beskrev et indlæg de lige brede kanter på mange rækker ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461314979010969600)).
Den 27. juni viste <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** de sorterede rækker ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777)).
Én række gik igen 9 gange i 210 forsøg ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461451069336190987)).
Pitch Bright foreslog at bruge den to gange ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461462294753312768)) og forklarede den 30. juni, hvordan det giver et kvadrat på 36 × 36 felter ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462621326096728064)).

1. Læg de 12 rækker med færre end 36 tegn til side.
2. Sammenlign de øvrige fra venstre mod højre. Ved første forskel skal `-` stå før `.` og `.` før `/`.
3. Giv rækkerne numrene 101 til 135. Række 101 har 14 streger, 8 skråstreger og 14 streger.

`sort_circle.py` viser streger med blåt, prikker med orange og skråstreger med rødt.

<p align="center">
<img src="result/1_sorted.png" width="590" alt="I række 101 til 135 danner de røde skråstreger en bue langs venstre kant.">
</p>

### 2. Lav to halvdele

Den 1. juli 2018 viste et billede [to halvdele](result/members/2018-07-01_deleted-account_halves.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443)).
De sidste fire rækker i den øverste halvdel skiftede fra `128 129 131 133` til `129 128 133 131` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483)).
Reglen afgør ikke rækkefølgen inden for grupperne med afstand 3, 2, 1 og 0. Brug den rettede tegning fra den 1. juli. Numrene står i [ties.txt](materials/ties.txt).

1. Læs fra begge ender af hver række på én gang. Find det første par skråstreger med samme afstand til hver sin kant.
2. Tæl tegnene foran parret i den ene side. Tæl også enlige skråstreger med. De danner ikke parret. I række 109 er afstanden 11.
3. Gruppér rækkerne efter afstand. Brug 101 to gange. Del hver gruppe i to lige store dele efter antallet af skråstreger.
4. Læg rækkerne med færrest skråstreger øverst og resten nederst.
5. Brug afstandene `14 11 9 7 6 5 4 3 3 2 2 1 1 1 0 0 0 0` i begge halvdele.

Forklaringen fra den 5. juli beskriver parrene ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825)) og antallet af skråstreger ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464296784026664960)).
Efter afstanden hører den første halvdel af numrene til det øverste billede og resten til det nederste.
Ved afstand 0 har både 128 og 134 ni skråstreger.

<p align="center">
<img src="result/2_halves.png" width="590" alt="De to halvdele har hver 18 rækker og begynder med 101. Den nederste har flest røde felter.">
</p>

### 3. Luk cirklen

Den 1. juli 2018 foreslog <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DAD3ANK** at vende den ene halvdel om ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462975560910635017)).
To minutter senere viste **Sean** [den første cirkel](result/members/2018-07-01_Sean_circle.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000)).

Sæt den nederste halvdel øverst i cirklen.
Tilføj grupperne fra den øverste halvdel i rækkefølge fra afstand 0 til 14.
Behold rækkefølgen inden for hver gruppe, og læs fra venstre mod højre.
Sådan genskaber scriptet Seans billede.

<p align="center">
<img src="result/3_first.png" width="590" alt="I den første cirkel står 121, 118, 115 og 114 på plads 26 til 29.">
</p>

### 4. Tjek mellemrummene

Senere den 1. juli stod der i chatten, at nogle mellemrum ikke havde blå felter ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462991098998947850)).
På [det nye billede](result/members/2018-07-01_deleted-account_gaps.png) har to par rækker byttet plads ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938)).
Den 3. juli var medlemmet stadig i tvivl om de to par ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463515222863511582)).

Byt om på række 26 og 27 og derefter på 28 og 29.
Nu står der `118 121 114 115`.
Sammenlign [numrene](result/order.txt) med din tegning.
Scriptet tjekker alle 1.296 tegn mod [billedet](materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp) fra den 3. juli ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145)).

<p align="center">
<img src="result/4_circle.png" width="590" alt="De orange mærker viser rækkerne 118, 121, 114 og 115 efter de to ombytninger.">
</p>

### 5. Drej cirklen med uret

Den 2. juli 2018 viste et billede mærkerne alene ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790)) og et indlæg nævnte 88 grupper ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463458429898326016)).
Den 7. juli forklarede **Sean**, at billedet skulle vende rigtigt ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465261156899094528)).
Den 8. juli henviste resuméet til [afsnit 2.3](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit#heading=h.ud0zjcq2l0hb) ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465318077970513920)).

Drej kvadratet 90 grader med uret uden rækkenumrene.
Den øverste række bliver kolonnen længst til højre.
`circle_to_braille.py` drejer billedet på samme måde.

<p align="center">
<img src="result/5_turn.png" width="540" alt="Efter drejningen ligger det røde område nederst til højre i cirklen.">
</p>

### 6. Læs bogstaverne

Den 7. juli 2018 viste **Sean** [tegnene i felter](result/members/2018-07-07_Sean_cells.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738)) og fremhævede dem med et punkt i øverste række ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262322189991936)).

1. Behold gitteret på 36 × 36 felter. Find parret af skråstreger fra toppen og bunden af hver kolonne.
2. Markér kun de blå streger mellem dem. Hver af de 235 streger bliver til et hævet punkt.
3. Tæl fra 1 i øverste venstre hjørne. Find begyndelsen på hver linje i tabellen.
4. Brug to kolonner og tre rækker pr. tegn. Ryk tre kolonner til højre for hvert nyt tegn.

| Øverste række | Første kolonne | Tegn |
| --- | --- | --- |
| 6 | 8 | 8 |
| 9 | 5 | 10 |
| 12 | 3 | 11 |
| 15 | 2 | 11 |
| 18 | 2 | 11 |
| 21 | 3 | 11 |
| 24 | 4 | 10 |
| 27 | 6 | 9 |
| 30 | 9 | 7 |

Scriptet bruger placeringerne fra Seans billede.
Beskederne forklarer ikke, hvordan spillerne valgte den første kolonne i hver linje.

<p align="center">
<img src="result/6_cells.png" width="650" alt="De 235 store punkter danner 88 tegn på ni linjer. De små prikker viser tomme pladser.">
</p>

Nummerér pladserne oppefra og ned. Til venstre står `1 2 3` og til højre `4 5 6`.
I det andet tegn giver punkterne `1345` bogstavet `N`.
Læs først bogstaverne i tabellen. De øvrige tegn stammer fra den senere læsning med Braille ASCII.

<pre>
A=1     C=14    D=145   E=15
I=24    L=123   N=1345  O=135
P=1234  R=1235  S=234   T=2345
V=1236  W=2456  !=2346  '=3
0=356   1=2     2=23    3=25
4=256   6=235   7=2356  8=236
9=35    -=36
</pre>

Bogstaverne alene giver `NEWPLANETDICOVERED`.
Sean og <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** havde prøvet `NEWPLANETDISCOVERED` omkring fem timer før Seans forklaring ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263744650313749)).
I første omgang så der ikke ud til at ske noget.
Så fandt **thingy** en ny statusside ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465249496180326410)) og fik øje på `PLANET` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465249617034870785)).

Ifølge Sean gav Xbox-koden sammen med iOS-koden `MULTIPLEPROBESDISPATCHED` en ny udskrift.
Beskeden ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614)) og resuméet ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108)) angiver koderne i modsat rækkefølge.

### 7. Læs alle 88 tegn

Senere den 7. juli kom læsningen `NEWPLANETDI!COVERED` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281749715255308)) og [alle ni linjer](materials/members/2018-07-07_deleted-account_braille.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224)).
I Braille ASCII svarer hvert mønster til et trykt tegn.
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** bekræftede, at spillerne havde brugt en anden tabel ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465290802654871553)).

Læs alle 25 mønstre ved hjælp af tabellen.
Behold bogstaverne og udråbstegnet. Sammenlign dine linjer med [reading.txt](result/reading.txt).

<p align="center">
<img src="result/7_reading.png" width="650" alt="Orange bogstaver står mellem tallene på ni linjer. Et rødt udråbstegn indleder syvende linje.">
</p>

### 8. Sammenlign tegnet med S

Det første tegn på syvende linje har punkterne `2346`.
Bogstavet `S` har `234` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281848445108235)).
<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** havde set printeren gentage rækken flere gange ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586)).

Dæk punktet nederst til højre for at sammenligne.
Scriptet bevarer det oprindelige tegn og viser den godkendte kode `NEWPLANETDISCOVERED` for sig.

<p align="center">
<img src="result/8_extra.png" width="500" alt="Udråbstegnet til venstre har et ekstra punkt nederst til højre i forhold til S.">
</p>

<div align="center">

## Det virkede ikke

</div>

- Den 2. juli 2018 fik <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** ingen sætning ud af punktskriften ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463463479697997825)).
- Den 3. juli beskrev et indlæg endnu et mislykket forsøg ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463773153177501698)).

<div align="center">

## Åbne spørgsmål

</div>

Var der en trykfejl? Det spurgte Unch Punchem om den 7. juli 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281917646798858)). Samme dag skrev <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**, at printeren havde gentaget rækken flere gange ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586)). Det viser ikke, om det ekstra punkt var der med vilje.

Hvad betyder tegnene mellem bogstaverne? Spørgsmålet kom den 7. juli 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465288569087590422)). Pitch Bright foreslog samme dag, at tegnene bare fyldte hullerne ud ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289674714513420)). Samtalen nævner også tallene, apostroffen og bindestregen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289896555315210)).

Var mærkerne i hjørnerne et spor til punktskrift? Det spurgte BHKR om den 17. marts 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483518646247751780)). Samme dag foreslog <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter**, at de bare var pynt ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483522499013640203)). Indlæggene bekræfter ingen af forslagene.

Hjalp de 12 korte rækker? Det spurgte TheMysticalBard om den 9. juli 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465959614832443392)). Pitch Bright svarede nej samme dag ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465959665243783169)).
Den 16. marts 2026 spurgte DarkMatter, om der kunne stå BRAILLEASCII ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483213758800068781)). **BigDusty** påpegede, at man så skulle dele rækkerne anderledes op ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483237364636848220)). Indlæggene giver ingen sikker læsning.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 29 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt](materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt) | De 47 forskellige tegnrækker i den oprindelige rækkefølge | Original af Pitch Bright, [den 26. juni 2018](https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257) |
| [materials/ties.txt](materials/ties.txt) | Rækkenumre for de fire bredder med flere par | Genskabt til kortet efter en deltager uden navn, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483) |
| [materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp](materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp) | Kontrolbilledet på 36 × 36 felter | Original af en deltager uden navn, [den 3. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145) |
| [materials/members/2018-07-07_deleted-account_braille.txt](materials/members/2018-07-07_deleted-account_braille.txt) | Alle 88 tegn i Braille ASCII | Original af en deltager uden navn, [den 7. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224) |
| [scripts/sort_circle.py](scripts/sort_circle.py) | Sortér efter skråstregpar, og sammenlign cirklen | Genskabt til kortet efter Pitch Bright, DAD3ANK, Sean og en deltager uden navn, [den 5. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825) |
| [scripts/circle_to_braille.py](scripts/circle_to_braille.py) | Aflæs stregerne, og sammenlign de to læsninger | Genskabt til kortet efter Sean, Pitch Bright og en deltager uden navn, [den 7. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738) |
| [result/1_sorted.png](result/1_sorted.png) | De lange rækker med numrene 101 til 135 | Resultat af `scripts/sort_circle.py` |
| [result/2_halves.png](result/2_halves.png) | De to halvdele før samlingen | Resultat af `scripts/sort_circle.py` |
| [result/3_first.png](result/3_first.png) | Den første cirkel med række 26 til 29 markeret | Resultat af `scripts/sort_circle.py` |
| [result/4_circle.png](result/4_circle.png) | Cirklen efter to ombytninger | Resultat af `scripts/sort_circle.py` |
| [result/order.txt](result/order.txt) | Rækkefølgen før og efter ombytningerne | Resultat af `scripts/sort_circle.py` |
| [result/5_turn.png](result/5_turn.png) | En kvart omgang med uret | Resultat af `scripts/circle_to_braille.py` |
| [result/6_cells.png](result/6_cells.png) | 235 streger som punkter i 88 felter | Resultat af `scripts/circle_to_braille.py` |
| [result/7_reading.png](result/7_reading.png) | Alle tegn med bogstaverne i orange | Resultat af `scripts/circle_to_braille.py` |
| [result/8_extra.png](result/8_extra.png) | Det ekstra punkt i udråbstegnet | Resultat af `scripts/circle_to_braille.py` |
| [result/reading.txt](result/reading.txt) | De ni rækker og tre læsninger | Resultat af `scripts/circle_to_braille.py` |
| [result/members/2018-06-27_Pitch-Bright_sorted.png](result/members/2018-06-27_Pitch-Bright_sorted.png) | Den sorterede udskrift | Original af Pitch Bright, [den 27. juni 2018](https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777) |
| [result/members/2018-06-30_deleted-account_shape.png](result/members/2018-06-30_deleted-account_shape.png) | Buen i ren tekst | Original af en deltager uden navn, [den 30. juni 2018](https://discord.com/channels/460626942190813184/461275582970462209/462692177445781565) |
| [result/members/2018-06-30_deleted-account_shape2.png](result/members/2018-06-30_deleted-account_shape2.png) | De markerede skråstreger | Original af en deltager uden navn, [den 30. juni 2018](https://discord.com/channels/460626942190813184/461275582970462209/462693083792932876) |
| [result/members/2018-06-30_deleted-account_shape3.png](result/members/2018-06-30_deleted-account_shape3.png) | Tre farver før samlingen | Original af en deltager uden navn, [den 30. juni 2018](https://discord.com/channels/460626942190813184/461275582970462209/462694272777453569) |
| [result/members/2018-07-01_deleted-account_halves.png](result/members/2018-07-01_deleted-account_halves.png) | De første to halvdele | Original af en deltager uden navn, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443) |
| [result/members/2018-07-01_deleted-account_revised.png](result/members/2018-07-01_deleted-account_revised.png) | De ændrede halvdele | Original af en deltager uden navn, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483) |
| [result/members/2018-07-01_Sean_circle.png](result/members/2018-07-01_Sean_circle.png) | Den første lukkede cirkel | Original af Sean, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000) |
| [result/members/2018-07-01_deleted-account_gaps.png](result/members/2018-07-01_deleted-account_gaps.png) | Mellemrummene efter to ombytninger | Original af en deltager uden navn, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938) |
| [result/members/2018-07-02_deleted-account_xboxstrings1.png](result/members/2018-07-02_deleted-account_xboxstrings1.png) | Cirklen den 2. juli | Original af en deltager uden navn, [den 2. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463455654338625558) |
| [result/members/2018-07-02_deleted-account_blocks.png](result/members/2018-07-02_deleted-account_blocks.png) | Grupperne før drejningen | Original af en deltager uden navn, [den 2. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790) |
| [result/members/2018-07-07_Sean_cells.png](result/members/2018-07-07_Sean_cells.png) | Gitteret med tegnenes placering | Original af Sean, [den 7. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738) |
| [result/members/2018-07-07_Sean_summary.png](result/members/2018-07-07_Sean_summary.png) | Tegnene i resuméet | Original af Sean, [den 7. juli 2018](https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108) |
| [result/members/2018-07-07_deleted-account_braille2.png](result/members/2018-07-07_deleted-account_braille2.png) | Tegnene oven på punkterne | Original af en deltager uden navn, [den 7. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465295632140337152) |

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
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | Gruppen beskriver drejningen med uret i afsnit 2.3 |
| [Alfabetet i punktskrift](https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/) | PharmaBraille | gareB3AR delte alfabetet, så andre kunne tjekke bogstaverne |
| [Tegnrækker fra Xbox One](https://github.com/gamesbyian/GRA-EDISNI/blob/main/data/printer-reference/xbox-one-raw.txt) | gamesbyian | Sammenlign tegnrækkerne med denne liste |
| [inside_arg.ipynb](https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb) | shirazkn | Filen indeholder data fra Xbox og pc |
| [94rsTwt8](https://pastebin.com/94rsTwt8) |  | Sammenlign rækkerne før samlingen |
| [8GVvYbpT](https://pastebin.com/8GVvYbpT) |  | Sammenlign rækkefølgen i den færdige cirkel |

</div>

<!-- /links -->
