<div align="center">

# Printeren på Switch og de seks Joy-Con-farver

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I INSIDE på Nintendo Switch udskriver printeren en besked i morse. Den næste besked afhænger af controllerne.
Læs de gemte ark, og se, hvordan printeren viste spillerne, hvilken controller de skulle flytte.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=switch-printer-first-string)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at læse arkene på

</div>

**I hånden.** Åbn [de syv linjer](materials/sheets.txt) og [morsetabellen](materials/morse.txt). Du behøver kun en Switch, hvis du selv vil udføre forsøget med controllerne i trin 3.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i `07-switch-printer`, og kør begge kommandoer.

    python -m pip install Pillow
    python scripts/sheets_to_morse.py

Sammenlign filerne i `out` med [resultaterne](result).
Scriptet virker uden netforbindelse.

<div align="center">

## Det har du fra starten

</div>

Den 1. juli 2018 så police chief kojima sorte firkanter og derefter grå ark ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054)). **AsinoEsel** talte 108 ark ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467)). På Discord rettede gareB3AR antallet til 107 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277)).

I `sheets.txt` står `1` for et ark med en sort firkant og `0` for et blankt ark. De grå ark bagefter hører ikke til beskeden.

<div align="center">

## Trin for trin

</div>

### 1. Tæl sorte ark og pauser

Den 1. juli 2018 beskrev **Sean** grupperne af sorte ark og pauserne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392)). Tegningen viser de første 15 ark fra `start`.

1. Sæt en grænse mellem ord ved hvert `000`. Del derefter bogstaverne ved hvert `00`.
2. Læs `1` som en prik og `11` som en streg. Et enkelt `0` skiller tegnene i samme bogstav.
3. Del `110101101` ved de enkelte nuller i `11 1 11 1`. Det giver `-.-.`. Det næste bogstav er `11`, én streg.

`sheets_to_morse.py` tæller 56 ark med sort firkant og 51 blanke ark i første linje.

<p align="center">
<img src="result/1_runs.png" width="650" alt="De første fire tegn giver C. To blanke ark adskiller C og T.">
</p>

### 2. Læs de tre ord

Den 1. juli 2018 delte **Sean** morsetegnene ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650)) og læste `CTRL CON DISCON` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913)). gareB3AR kom i tanke om Joy-Con-controllerne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930)). <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** foreslog at koble dem fra ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136)).

Find ét bogstav for hver gruppe i morsetabellen. Behold opdelingen i 4, 3 og 6 bogstaver. Sammenlign med [scriptets morse.txt](result/morse.txt).

<p align="center">
<img src="result/2_words.png" width="610" alt="Tegnene over bogstaverne giver CTRL, CON og DISCON.">
</p>

### 3. Følg printerens signaler

Den 6. juli 2018 så **Neuralzen** hvide eller sorte ark mellem de grå ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155)). Fem bevægelser i træk gav ét, to, tre, fire og fem hvide ark ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046)). Næste signal gav `R3G1B1` to gange ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145)).
Neuralzen delte [rækkefølgen](materials/members/2018-07-06_Neuralzen_order.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000)). Indlæggene beskriver ikke hvert forsøg. <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** gentog rækkefølgen på en anden Switch ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163)).

Læs de markerede sider fra venstre mod højre. `R` betyder højre, og `L` betyder venstre. Pilen viser det nye signal.

1. Vent ved printeren, til det første signal slutter, og de grå ark kommer igen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008)).
2. Tryk på udløserknappen for hvert trin. Skub den markerede controller halvt ud og tilbage igen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096)).
3. Følg `R R L R L L`. Begynd forfra, hvis der kommer et sort ark undervejs ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699)).

Scriptet henter rækkefølgen fra indlægget. Den kan ikke udledes af de 107 ark alene.

<p align="center">
<img src="result/3_order.png" width="670" alt="De markerede sider er R R L R L L. Der kommer et til fem hvide ark før den nye kode.">
</p>

### 4. Knyt seks signaler til farver

Den 6. juli 2018 foreslog <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** rød, grøn og blå for `R G B` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571)). <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** spurgte om farven på controllerne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435)). **Neuralzen** havde to røde ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536)) og fandt senere en sammenhæng mellem kode og farve ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156)).
<img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** foreslog et program til at ændre den gemte farve ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224)). <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** delte [alle seks koder](materials/members/2018-07-06_mechler_colours.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776)). Et indlæg uden navn fortalte, at et program havde sat farven til gul ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864)).

Læs resten af linjerne i `sheets.txt` som i trin 1 og 2. Hver linje giver koden for én controller. For `blue` giver `.-. ..---` tegnene `R2`. Sammenlign de sidste fire tegn med tegningen.

Scriptet sammenligner de seks koder med listen fra mechler. Hver RGB-værdi er ganget med 38 i farveprøverne, så forskellene bliver synlige.

<p align="center">
<img src="result/4_colours.png" width="690" alt="Blå, rød, grå, pink, grøn og gul ses over de seks koder.">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 1. juli 2018 ændrede gareB3AR dato og klokkeslæt. Første signal var det samme ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793)). Ifølge et indlæg uden navn gav `CTRL CON DISCON` det sædvanlige svar på hjemmesiden ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197)).
I den gemte liste fra Pastebin mangler ark 57 i `red`. De 68 ark her svarer til den første kode i indlægget fra <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** den 6. juli ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211)).

<div align="center">

## Senere undersøgelser

</div>

Den 7. juli 2018 fik hofstee `R5G1B5 R1G4B1` med pink og grøn sammen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338)). Et resumé uden navn knyttede de seks koder til nye statussider ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777)).
Den 14. april 2019 skrev <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** RGB-værdierne med seks cifre, blandt andet `020206` for `R2G2B6` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528)). Den 27. september 2026 viste Kira samme rækkefølge `rrlrll` i spillet ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530)).

<div align="center">

## Åbne spørgsmål

</div>

Den 4. juli 2018 spurgte Oakmoss til en Pro Controller med kabel ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459)). Den 14. april 2019 fik <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DAD3ANK** kun det første signal ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416)).

Den 6. juli 2018 fik <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** koden for pink med en selvvalgt lilla farve ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218)). <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** spurgte, om spillet valgte den nærmeste farve ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161)). Et svar uden navn nævnte, at hvid gav grå ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572)). Eksemplerne viser ikke, hvordan spillet behandler alle farver.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/sheets.txt](materials/sheets.txt) | De syv afskrifter med ét signal pr. linje | Genskabt til kortet efter Pitch Bright, TheMysticalBard og mechler, [den 6. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211) |
| [materials/morse.txt](materials/morse.txt) | Bogstaver og tal i morse | Lavet til kortet |
| [materials/members/2018-07-06_Neuralzen_order.txt](materials/members/2018-07-06_Neuralzen_order.txt) | De seks bevægelser med controllerne | Original af Neuralzen, [den 6. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000) |
| [materials/members/2018-07-06_mechler_colours.txt](materials/members/2018-07-06_mechler_colours.txt) | Listen med de seks koder | Original af mechler, [den 6. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776) |
| [scripts/sheets_to_morse.py](scripts/sheets_to_morse.py) | Læs morsesignalerne, og sammenlign med listen | Genskabt til kortet efter Sean, Neuralzen, TheMysticalBard og mechler, [den 6. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776) |
| [result/1_runs.png](result/1_runs.png) | De første 15 ark | Resultat af `scripts/sheets_to_morse.py` |
| [result/2_words.png](result/2_words.png) | De tre ord i morse | Resultat af `scripts/sheets_to_morse.py` |
| [result/3_order.png](result/3_order.png) | Bevægelser og svar fra printeren | Resultat af `scripts/sheets_to_morse.py` |
| [result/4_colours.png](result/4_colours.png) | De seks farver og deres koder | Resultat af `scripts/sheets_to_morse.py` |
| [result/morse.txt](result/morse.txt) | Alle syv signaler i morse og tekst | Resultat af `scripts/sheets_to_morse.py` |

</div>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [En anden Switch](https://youtu.be/qWvlzS_G7Wc) | TheMysticalBard | TheMysticalBard filmede endnu et forsøg med rækkefølgen. |
| [R3G1B1](https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view) | Neuralzen | Neuralzen optog svaret for rød. |
| [To blå controllere](https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view) | Neuralzen | Neuralzen optog svaret for blå. |
| [Joy-Con Toolkit](https://github.com/CTCaer/jc_toolkit) | CTCaer | LukeFZ foreslog programmet til at ændre den registrerede farve. Her er de gemte linjer nok. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | AsinoEsel og gruppen noterede arkene fra Switch i afsnit 4. |
| [Morseoversætter](https://morsecode.world/international/translator.html) |  | thingy delte oversætteren. Tabellen i mappen dækker alle bogstaver og tal i gåden. |
| [Rækken med 107 ark](https://pastebin.com/Tgk2stMZ) |  | Kopien svarer til første linje. Forfatterens navn mangler. |
| [En anden afskrift af seks linjer](https://pastebin.com/Q8cCS6d8) |  | I den gemte røde linje mangler det blanke ark nr. 57. Forfatterens navn mangler. |
| [Game Detectives](https://wiki.gamedetectives.net/index.php?title=Inside_ARG) | Crash, Sean, Layk og Thingy | Gruppen samlede løsningerne på printergåderne. Ikke testet her (HTTP 403). |

</div>

<!-- /links -->
