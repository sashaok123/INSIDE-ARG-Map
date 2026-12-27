<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Printeren på Switch og de seks Joy-Con-farver

</div>

I INSIDE på Nintendo Switch udskriver printeren en besked i morse. Den næste besked afhænger af controllerne.
Læs de gemte ark, og se, hvordan printeren viste spillerne, hvilken controller de skulle flytte.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=switch-printer-first-string"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## To måder at læse arkene på

</div>

**I hånden.** Åbn de syv linjer og morsetabellen. Du behøver kun en Switch, hvis du selv vil udføre forsøget med controllerne i trin 3.<br><code>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · de syv linjer · materials/sheets.txt"></a><br><code>morse.txt</code> <a href="materials/morse.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · morsetabellen · materials/morse.txt"></a>

**Med Python 3 og Pillow.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a>

Åbn PowerShell i `07-switch-printer`, og kør begge kommandoer.

    python -m pip install Pillow
    python scripts/sheets_to_morse.py

Sammenlign filerne i `out` med resultaterne.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a><br>
Scriptet virker uden netforbindelse.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 1. juli 2018 så police chief kojima sorte firkanter og derefter grå ark. **AsinoEsel** talte 108 ark. På Discord rettede gareB3AR antallet til 107.<br>1. juli 2018, police chief kojima <a href="https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, police chief kojima"></a><br>1. juli 2018, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 1. juli 2018, AsinoEsel"></a><br>1. juli 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gareB3AR"></a>

I `sheets.txt` står `1` for et ark med en sort firkant og `0` for et blankt ark. De grå ark bagefter hører ikke til beskeden.

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Tæl sorte ark og pauser

Den 1. juli 2018 beskrev **Sean** grupperne af sorte ark og pauserne. Tegningen viser de første 15 ark fra `start`.<br>1. juli 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Sean"></a>

1. Sæt en grænse mellem ord ved hvert `000`. Del derefter bogstaverne ved hvert `00`.
2. Læs `1` som en prik og `11` som en streg. Et enkelt `0` skiller tegnene i samme bogstav.
3. Del `110101101` ved de enkelte nuller i `11 1 11 1`. Det giver `-.-.`. Det næste bogstav er `11`, én streg.

`sheets_to_morse.py` tæller 56 ark med sort firkant og 51 blanke ark i første linje.

<p align="center">
<img src="result/1_runs.png" width="650" alt="De første fire tegn giver C. To blanke ark adskiller C og T.">
</p>

### 2. Læs de tre ord

Den 1. juli 2018 delte **Sean** morsetegnene og læste `CTRL CON DISCON`. gareB3AR kom i tanke om Joy-Con-controllerne. <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar for gsBASE">&nbsp;**gsBASE** foreslog at koble dem fra.<br>1. juli 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Sean"></a><br>1. juli 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Sean"></a><br>1. juli 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gareB3AR"></a><br>1. juli 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gsBASE"></a>

Find ét bogstav for hver gruppe i morsetabellen. Behold opdelingen i 4, 3 og 6 bogstaver. Sammenlign med scriptets morse.txt.<br><code>morse.txt</code> <a href="result/morse.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scriptets morse.txt · result/morse.txt"></a>

<p align="center">
<img src="result/2_words.png" width="610" alt="Tegnene over bogstaverne giver CTRL, CON og DISCON.">
</p>

### 3. Følg printerens signaler

Den 6. juli 2018 så **Neuralzen** hvide eller sorte ark mellem de grå. Fem bevægelser i træk gav ét, to, tre, fire og fem hvide ark. Næste signal gav `R3G1B1` to gange.<br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>
Neuralzen delte rækkefølgen. Indlæggene beskriver ikke hvert forsøg. <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Avatar for TheMysticalBard">&nbsp;**TheMysticalBard** gentog rækkefølgen på en anden Switch.<br>6. juli 2018, Neuralzen · <code>2018-07-06_<wbr>Neuralzen_<wbr>order.txt</code> <a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · rækkefølgen · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>6. juli 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a>

Læs de markerede sider fra venstre mod højre. `R` betyder højre, og `L` betyder venstre. Pilen viser det nye signal.

1. Vent ved printeren, til det første signal slutter, og de grå ark kommer igen.<br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a>
2. Tryk på udløserknappen for hvert trin. Skub den markerede controller halvt ud og tilbage igen.<br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a>
3. Følg `R R L R L L`. Begynd forfra, hvis der kommer et sort ark undervejs.<br>6. juli 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a>

Scriptet henter rækkefølgen fra indlægget. Den kan ikke udledes af de 107 ark alene.

<p align="center">
<img src="result/3_order.png" width="670" alt="De markerede sider er R R L R L L. Der kommer et til fem hvide ark før den nye kode.">
</p>

### 4. Knyt seks signaler til farver

Den 6. juli 2018 foreslog <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Avatar for gsBASE">&nbsp;**gsBASE** rød, grøn og blå for `R G B`. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** spurgte om farven på controllerne. **Neuralzen** havde to røde og fandt senere en sammenhæng mellem kode og farve.<br>6. juli 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, gsBASE"></a><br>6. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Pitch Bright"></a><br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>
<img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar for LukeFZ">&nbsp;**LukeFZ** foreslog et program til at ændre den gemte farve. <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="Avatar for mechler">&nbsp;**mechler** delte alle seks koder. Et indlæg uden navn fortalte, at et program havde sat farven til gul.<br>6. juli 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, LukeFZ"></a><br>6. juli 2018, mechler · <code>2018-07-06_<wbr>mechler_<wbr>colours.txt</code> <a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · alle seks koder · materials/members/2018-07-06_mechler_colours.txt"></a><br>6. juli 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a><br>6. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Discord-indlæg uden navn"></a>

Læs resten af linjerne i `sheets.txt` som i trin 1 og 2. Hver linje giver koden for én controller. For `blue` giver `.-. ..---` tegnene `R2`. Sammenlign de sidste fire tegn med tegningen.

Scriptet sammenligner de seks koder med listen fra mechler. Hver RGB-værdi er ganget med 38 i farveprøverne, så forskellene bliver synlige.

<p align="center">
<img src="result/4_colours.png" width="690" alt="Blå, rød, grå, pink, grøn og gul ses over de seks koder.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

Den 1. juli 2018 ændrede gareB3AR dato og klokkeslæt. Første signal var det samme. Ifølge et indlæg uden navn gav `CTRL CON DISCON` det sædvanlige svar på hjemmesiden.<br>1. juli 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gareB3AR"></a><br>1. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a><br>
I den gemte liste fra Pastebin mangler ark 57 i `red`. De 68 ark her svarer til den første kode i indlægget fra <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Avatar for TheMysticalBard">&nbsp;**TheMysticalBard** den 6. juli.<br>6. juli 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Senere undersøgelser

</div>

Den 7. juli 2018 fik hofstee `R5G1B5 R1G4B1` med pink og grøn sammen. Et resumé uden navn knyttede de seks koder til nye statussider.<br>7. juli 2018, hofstee <a href="https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 7. juli 2018, hofstee"></a><br>7. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 7. juli 2018, Discord-indlæg uden navn"></a><br>
Den 14. april 2019 skrev <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Avatar for Rozza">&nbsp;**Rozza** RGB-værdierne med seks cifre, blandt andet `020206` for `R2G2B6`. Den 27. september 2026 viste Kira samme rækkefølge `rrlrll` i spillet.<br>14. april 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Rozza"></a><br>27. september 2026, Kira <a href="https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. september 2026, Kira"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Den 4. juli 2018 spurgte Oakmoss til en Pro Controller med kabel. Den 14. april 2019 fik <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="Avatar for DAD3ANK">&nbsp;**DAD3ANK** kun det første signal.<br>4. juli 2018, Oakmoss <a href="https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 4. juli 2018, Oakmoss"></a><br>14. april 2019, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, DAD3ANK"></a>

Den 6. juli 2018 fik <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Avatar for TheMysticalBard">&nbsp;**TheMysticalBard** koden for pink med en selvvalgt lilla farve. <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="Avatar for mechler">&nbsp;**mechler** spurgte, om spillet valgte den nærmeste farve. Et svar uden navn nævnte, at hvid gav grå. Eksemplerne viser ikke, hvordan spillet behandler alle farver.<br>6. juli 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a><br>6. juli 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a><br>6. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Discord-indlæg uden navn"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/sheets.txt"></a><br>De syv afskrifter med ét signal pr. linje<br>Genskabt til kortet efter Pitch Bright, TheMysticalBard og mechler<br>6. juli 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a> |
| <code>materials/<wbr>morse.txt</code> <a href="materials/morse.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/morse.txt"></a><br>Bogstaver og tal i morse<br>Lavet til kortet |
| <code>materials/<wbr>members/<wbr>2018-07-06_<wbr>Neuralzen_<wbr>order.txt</code> <a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>De seks bevægelser med controllerne<br>Original · 6. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-06_<wbr>mechler_<wbr>colours.txt</code> <a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-06_mechler_colours.txt"></a><br>Listen med de seks koder<br>Original · 6. juli 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a> |
| <code>scripts/<wbr>sheets_<wbr>to_<wbr>morse.py</code> <a href="scripts/sheets_to_morse.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/sheets_to_morse.py"></a><br>Læs morsesignalerne, og sammenlign med listen<br>Genskabt til kortet efter Sean, Neuralzen, TheMysticalBard og mechler<br>6. juli 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a> |
| <code>result/<wbr>1_<wbr>runs.png</code> <a href="result/1_runs.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_runs.png"></a><br>De første 15 ark<br>Resultat af `scripts/sheets_to_morse.py` |
| <code>result/<wbr>2_<wbr>words.png</code> <a href="result/2_words.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_words.png"></a><br>De tre ord i morse<br>Resultat af `scripts/sheets_to_morse.py` |
| <code>result/<wbr>3_<wbr>order.png</code> <a href="result/3_order.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_order.png"></a><br>Bevægelser og svar fra printeren<br>Resultat af `scripts/sheets_to_morse.py` |
| <code>result/<wbr>4_<wbr>colours.png</code> <a href="result/4_colours.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/4_colours.png"></a><br>De seks farver og deres koder<br>Resultat af `scripts/sheets_to_morse.py` |
| <code>result/<wbr>morse.txt</code> <a href="result/morse.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/morse.txt"></a><br>Alle syv signaler i morse og tekst<br>Resultat af `scripts/sheets_to_morse.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **En anden Switch** 6. juli 2018, TheMysticalBard <a href="https://youtu.be/qWvlzS_G7Wc"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 6. juli 2018, TheMysticalBard"></a><br>TheMysticalBard filmede endnu et forsøg med rækkefølgen. |
| **R3G1B1** · Neuralzen <a href="https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · R3G1B1"></a><br>Neuralzen optog svaret for rød. |
| **To blå controllere** · Neuralzen <a href="https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · To blå controllere"></a><br>Neuralzen optog svaret for blå. |
| **Joy-Con Toolkit** · CTCaer <a href="https://github.com/CTCaer/jc_toolkit"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Joy-Con Toolkit"></a><br>LukeFZ foreslog programmet til at ændre den registrerede farve. Her er de gemte linjer nok. |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · INSIDE - PRINTER SECRET"></a><br>AsinoEsel og gruppen noterede arkene fra Switch i afsnit 4. |
| **Morseoversætter** <a href="https://morsecode.world/international/translator.html"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Morseoversætter"></a><br>thingy delte oversætteren. Tabellen i mappen dækker alle bogstaver og tal i gåden. |
| **Rækken med 107 ark** <a href="https://pastebin.com/Tgk2stMZ"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Rækken med 107 ark"></a><br>Kopien svarer til første linje. Forfatterens navn mangler. |
| **En anden afskrift af seks linjer** <a href="https://pastebin.com/Q8cCS6d8"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · En anden afskrift af seks linjer"></a><br>I den gemte røde linje mangler det blanke ark nr. 57. Forfatterens navn mangler. |
| **Game Detectives** · Crash, Sean, Layk og Thingy <a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Game Detectives"></a><br>Gruppen samlede løsningerne på printergåderne. Ikke testet her (HTTP 403). |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
