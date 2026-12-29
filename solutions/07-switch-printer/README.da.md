<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a>
</p>

<div align="center">

# Printeren på Switch og de seks Joy-Con-farver

</div>

<p align="center"><b>I INSIDE på Nintendo Switch udskriver printeren en besked i morse.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/controller.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Den næste besked afhænger af controllerne.</b><br>
Læs de gemte ark, og se, hvordan printeren viste spillerne, hvilken controller de skulle flytte.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=switch-printer-first-string"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## To måder at læse arkene på

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · de syv linjer · materials/sheets.txt"></a><br>
<a href="materials/morse.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · morsetabellen · materials/morse.txt"></a></td><td width="880" colspan="2" valign="middle"><b>I hånden.</b><br>
Åbn de syv linjer og morsetabellen.<br>
Du behøver kun en Switch, hvis du selv vil udføre forsøget med controllerne i trin 3.<br>
<code>sheets.txt</code><br>
<code>morse.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med Python 3 og Pillow.</b><br>
Åbn PowerShell i <code>07-switch-printer</code>, og kør begge kommandoer.</td></tr>
</table>

<p align="center"><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a></p>

```powershell
python -m pip install Pillow
python scripts/sheets_to_morse.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Godt råd</b><br>
Sammenlign filerne i <code>out</code> med resultaterne.<br>
Scriptet virker uden netforbindelse.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Det har du fra starten

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, police chief kojima"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 1. juli 2018, AsinoEsel"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gareB3AR"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="police chief kojima"></picture>&nbsp;<b>police chief kojima</b> &nbsp;<sub>1. juli 2018</sub><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>1. juli 2018</sub><br>
<picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1. juli 2018</sub><br>
Den 1. juli 2018 så police chief kojima sorte firkanter og derefter grå ark.<br>
<b>AsinoEsel</b> talte 108 ark.<br>
På Discord rettede gareB3AR antallet til 107.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>I <code>sheets.txt</code> står <code>1</code> for et ark med en sort firkant og <code>0</code> for et blankt ark.</b><br>
De grå ark bagefter hører ikke til beskeden.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Trin for trin

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Tæl sorte ark og pauser</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1. juli 2018</sub><br>
Den 1. juli 2018 beskrev <b>Sean</b> grupperne af sorte ark og pauserne.<br>
Tegningen viser de første 15 ark fra <code>start</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Sæt en grænse mellem ord ved hvert <code>000</code>.</b><br>
Del derefter bogstaverne ved hvert <code>00</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Læs <code>1</code> som en prik og <code>11</code> som en streg.</b><br>
Et enkelt <code>0</code> skiller tegnene i samme bogstav.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Del <code>110101101</code> ved de enkelte nuller i <code>11 1 11 1</code>.</b><br>
Det giver <code>-.-.</code>.<br>
Det næste bogstav er <code>11</code>, én streg.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>sheets_to_morse.py</code> tæller 56 ark med sort firkant og 51 blanke ark i første linje.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/1_runs.png" width="650" alt="De første fire tegn giver C. To blanke ark adskiller C og T."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Læs de tre ord</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gareB3AR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gsBASE"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1. juli 2018</sub><br>
<picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1. juli 2018</sub><br>
<picture><img src="../../media/faces/a8c77a3127784000.avif" width="24" align="absmiddle" alt="gsBASE"></picture>&nbsp;<b>gsBASE</b> &nbsp;<sub>1. juli 2018</sub><br>
Den 1. juli 2018 delte <b>Sean</b> morsetegnene og læste <code>CTRL CON DISCON</code>. gareB3AR kom i tanke om Joy-Con-controllerne. gsBASE foreslog at koble dem fra.</td></tr>
<tr><td align="center" valign="middle"><a href="result/morse.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scriptets morse.txt · result/morse.txt"></a></td><td colspan="2" valign="middle"><b>Find ét bogstav for hver gruppe i morsetabellen.</b><br>
Behold opdelingen i 4, 3 og 6 bogstaver.<br>
Sammenlign med scriptets morse.txt.<br>
<code>morse.txt</code></td></tr>
</table>

<p align="center">
<picture><img src="result/2_words.png" width="610" alt="Tegnene over bogstaverne giver CTRL, CON og DISCON."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Følg printerens signaler</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6. juli 2018</sub><br>
Den 6. juli 2018 så <b>Neuralzen</b> hvide eller sorte ark mellem de grå.<br>
Fem bevægelser i træk gav ét, to, tre, fire og fem hvide ark.<br>
Næste signal gav <code>R3G1B1</code> to gange.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · rækkefølgen · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6. juli 2018</sub><br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6. juli 2018</sub><br>
Neuralzen delte rækkefølgen.<br>
Indlæggene beskriver ikke hvert forsøg.<br>
TheMysticalBard gentog rækkefølgen på en anden Switch.<br>
<code>2018-07-06_​Neuralzen_order.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Læs de markerede sider fra venstre mod højre.</b><br>
<code>R</code> betyder højre, og <code>L</code> betyder venstre.<br>
Pilen viser det nye signal.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6. juli 2018</sub><br>
Vent ved printeren, til det første signal slutter, og de grå ark kommer igen.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6. juli 2018</sub><br>
Tryk på udløserknappen for hvert trin.<br>
Skub den markerede controller halvt ud og tilbage igen.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6. juli 2018</sub><br>
Følg <code>R R L R L L</code>.<br>
Begynd forfra, hvis der kommer et sort ark undervejs.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Scriptet henter rækkefølgen fra indlægget.</b><br>
Den kan ikke udledes af de 107 ark alene.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_order.png" width="670" alt="De markerede sider er R R L R L L. Der kommer et til fem hvide ark før den nye kode."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td width="880" colspan="2" valign="middle"><b>Knyt seks signaler til farver</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, gsBASE"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/a8c77a3127784000.avif" width="24" align="absmiddle" alt="gsBASE"></picture>&nbsp;<b>gsBASE</b> &nbsp;<sub>6. juli 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>6. juli 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6. juli 2018</sub><br>
Den 6. juli 2018 foreslog gsBASE rød, grøn og blå for <code>R G B</code>.<br>
Pitch Bright spurgte om farven på controllerne.<br>
<b>Neuralzen</b> havde to røde og fandt senere en sammenhæng mellem kode og farve.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, LukeFZ"></a><br>
<a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · alle seks koder · materials/members/2018-07-06_mechler_colours.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Discord-indlæg uden navn"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>6. juli 2018</sub><br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6. juli 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>6. juli 2018</sub><br>
LukeFZ foreslog et program til at ændre den gemte farve. mechler delte alle seks koder.<br>
Et indlæg uden navn fortalte, at et program havde sat farven til gul.<br>
<code>2018-07-06_​mechler_colours.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Læs resten af linjerne i <code>sheets.txt</code> som i trin 1 og 2.</b><br>
Hver linje giver koden for én controller.<br>
For <code>blue</code> giver <code>.-. ..---</code> tegnene <code>R2</code>.<br>
Sammenlign de sidste fire tegn med tegningen.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Scriptet sammenligner de seks koder med listen fra mechler.</b><br>
Hver RGB-værdi er ganget med 38 i farveprøverne, så forskellene bliver synlige.</td></tr>
</table>

<p align="center">
<picture><img src="result/4_colours.png" width="690" alt="Blå, rød, grå, pink, grøn og gul ses over de seks koder."></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Det virkede ikke

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, gareB3AR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1. juli 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>1. juli 2018</sub><br>
Den 1. juli 2018 ændrede gareB3AR dato og klokkeslæt.<br>
Første signal var det samme.<br>
Ifølge et indlæg uden navn gav <code>CTRL CON DISCON</code> det sædvanlige svar på hjemmesiden.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6. juli 2018</sub><br>
I den gemte liste fra Pastebin mangler ark 57 i <code>red</code>.<br>
De 68 ark her svarer til den første kode i indlægget fra TheMysticalBard den 6. juli.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Senere undersøgelser

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 7. juli 2018, hofstee"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 7. juli 2018, Discord-indlæg uden navn"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-hofstee.avif" width="24" align="absmiddle" alt="hofstee"></picture>&nbsp;<b>hofstee</b> &nbsp;<sub>7. juli 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>7. juli 2018</sub><br>
Den 7. juli 2018 fik hofstee <code>R5G1B5 R1G4B1</code> med pink og grøn sammen.<br>
Et resumé uden navn knyttede de seks koder til nye statussider.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Rozza"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 27. september 2026, Kira"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/a564a9019b71ee1b.avif" width="24" align="absmiddle" alt="Rozza"></picture>&nbsp;<b>Rozza</b> &nbsp;<sub>14. april 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-kira.avif" width="24" align="absmiddle" alt="Kira"></picture>&nbsp;<b>Kira</b> &nbsp;<sub>27. september 2026</sub><br>
Den 14. april 2019 skrev Rozza RGB-værdierne med seks cifre, blandt andet <code>020206</code> for <code>R2G2B6</code>.<br>
Den 27. september 2026 viste Kira samme rækkefølge <code>rrlrll</code> i spillet.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Åbne spørgsmål

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 4. juli 2018, Oakmoss"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, DAD3ANK"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4f.svg" width="24" align="absmiddle" alt="Oakmoss"></picture>&nbsp;<b>Oakmoss</b> &nbsp;<sub>4. juli 2018</sub><br>
<picture><img src="../../media/faces/de8f55a7a0135889.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>14. april 2019</sub><br>
Den 4. juli 2018 spurgte Oakmoss til en Pro Controller med kabel.<br>
Den 14. april 2019 fik DAD3ANK kun det første signal.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Discord-indlæg uden navn"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6. juli 2018</sub><br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6. juli 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>6. juli 2018</sub><br>
Den 6. juli 2018 fik TheMysticalBard koden for pink med en selvvalgt lilla farve. mechler spurgte, om spillet valgte den nærmeste farve.<br>
Et svar uden navn nævnte, at hvid gav grå.<br>
Eksemplerne viser ikke, hvordan spillet behandler alle farver.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">Fil</th><th colspan="2" valign="middle">Hvad det er · Hvor den kommer fra</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/sheets.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, TheMysticalBard"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/sheets.​txt</code></b><br>
De syv afskrifter med ét signal pr. linje<br>
Genskabt til kortet efter Pitch Bright, TheMysticalBard og mechler<br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/morse.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/morse.txt"></a></td><td colspan="2" valign="middle"><b><code>materials/morse.txt</code></b><br>
Bogstaver og tal i morse<br>
Lavet til kortet</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-06_​Neuralzen_order.txt</code></b><br>
De seks bevægelser med controllerne<br>
Original · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-06_mechler_colours.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-06_​mechler_colours.txt</code></b><br>
Listen med de seks koder<br>
Original · <picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sheets_to_morse.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/sheets_to_morse.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 6. juli 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>scripts/sheets_to_​morse.py</code></b><br>
Læs morsesignalerne, og sammenlign med listen<br>
Genskabt til kortet efter Sean, Neuralzen, TheMysticalBard og mechler<br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_runs.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/1_runs.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_runs.png</code></b><br>
De første 15 ark<br>
Resultat af <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_words.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/2_words.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_words.png</code></b><br>
De tre ord i morse<br>
Resultat af <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_order.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/3_order.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_order.png</code></b><br>
Bevægelser og svar fra printeren<br>
Resultat af <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_colours.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/4_colours.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_colours.​png</code></b><br>
De seks farver og deres koder<br>
Resultat af <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/morse.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · result/morse.txt"></a></td><td colspan="2" valign="middle"><b><code>result/morse.txt</code></b><br>
Alle syv signaler i morse og tekst<br>
Resultat af <code>scripts/sheets_to_​morse.py</code></td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">Af · Hvad det er</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://youtu.be/qWvlzS_G7Wc"><img src="../../.github/readme/links/link-inline-video-en.avif" height="28" alt="Video · YouTube, 6. juli 2018, TheMysticalBard"></a></td><td width="880" colspan="2" valign="middle"><b>En anden Switch</b> <picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6. juli 2018</sub><br>
TheMysticalBard filmede endnu et forsøg med rækkefølgen.</td></tr>
<tr><td align="center" valign="middle"><a href="https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · R3G1B1"></a></td><td colspan="2" valign="middle"><b>R3G1B1</b><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b><br>
Neuralzen optog svaret for rød.</td></tr>
<tr><td align="center" valign="middle"><a href="https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · To blå controllere"></a></td><td colspan="2" valign="middle"><b>To blå controllere</b><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b><br>
Neuralzen optog svaret for blå.</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/CTCaer/jc_toolkit"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · Joy-Con Toolkit"></a></td><td colspan="2" valign="middle"><b>Joy-Con Toolkit</b><br>
<picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="CTCaer"></picture>&nbsp;<b>CTCaer</b><br>
LukeFZ foreslog programmet til at ændre den registrerede farve.<br>
Her er de gemte linjer nok.</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
AsinoEsel og gruppen noterede arkene fra Switch i afsnit 4.</td></tr>
<tr><td align="center" valign="middle"><a href="https://morsecode.world/international/translator.html"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Morseoversætter"></a></td><td colspan="2" valign="middle"><b>Morseoversætter</b><br>
thingy delte oversætteren.<br>
Tabellen i mappen dækker alle bogstaver og tal i gåden.</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/Tgk2stMZ"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Rækken med 107 ark"></a></td><td colspan="2" valign="middle"><b>Rækken med 107 ark</b><br>
Kopien svarer til første linje.<br>
Forfatterens navn mangler.</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/Q8cCS6d8"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · En anden afskrift af seks linjer"></a></td><td colspan="2" valign="middle"><b>En anden afskrift af seks linjer</b><br>
I den gemte røde linje mangler det blanke ark nr. 57.<br>
Forfatterens navn mangler.</td></tr>
<tr><td align="center" valign="middle"><a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Game Detectives"></a></td><td colspan="2" valign="middle"><b>Game Detectives</b><br>
<picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="Crash"></picture>&nbsp;<b>Crash</b>, <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b>, <picture><img src="../../.github/readme/people-discord-layk.avif" width="24" align="absmiddle" alt="Layk"></picture>&nbsp;<b>Layk</b> og <picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="Thingy"></picture>&nbsp;<b>Thingy</b><br>
Gruppen samlede løsningerne på printergåderne.<br>
Ikke testet her (HTTP 403).</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
