<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a>
</p>

<div align="center">

# Agernet fra printeren på pc

</div>

<p align="center"><b>I INSIDE til pc og PlayStation 4 står der en gammel printer tæt på slutningen af spillet.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Den udskriver rækker af prikker, streger og skråstreger.</b><br>
Sat i den rigtige rækkefølge tegner 32 af rækkerne et agern med tallet 41.<br>
Sammen med Game of Life giver agernet to ord, LIFE DETECTED ("liv fundet").<br>
Med filerne her kan du selv gå alle trinene igennem.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_acorn.png" width="380" alt="Et kvadrat med 32 gange 32 felter. Lyse felter tegner et agern og tallet 41, orange felter ligger hen over den nederste del."></picture>
</p>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=acorn-number-41"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## To måder at gøre det på

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>I hånden.</b><br>
Åbn siden, hvor du kan flytte tegnrækkerne, i en browser, eller brug spillernes filer til GIMP og Photoshop.<br>
De ligger i <code>materials/members</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med scripts.</b><br>
Du skal bruge Python 3 med numpy og Pillow.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html?lang=da"><img src="../../.github/readme/links/jump-move-lines-da.avif" width="449" alt="Flyt rækkerne"></a> <a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a></p>

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Godt råd</b><br>
Scriptene gemmer deres billeder i mappen <code>out</code>.<br>
Til sidst skriver de, om resultatet er rigtigt.<br>
De rigtige billeder ligger i <code>result</code>.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Det har du fra starten

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · printer_lines.txt · materials/printer_lines.txt"></a></td><td width="880" colspan="2" valign="middle"><b><code>printer_lines.txt</code> indeholder alle 41 tegnrækker, som printeren udskriver.</b><br>
32 af dem har 32 tegn, og ni er kortere.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 27. juli 2016, Talhante"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 18. februar 2017, AsinoEsel"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 27. juni 2018, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/54.svg" width="24" align="absmiddle" alt="Talhante"></picture>&nbsp;<b>Talhante</b> &nbsp;<sub>27. juli 2016</sub><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>18. februar 2017</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>27. juni 2018</sub><br>
Talhante skrev de første rækker af fra en video den 27. juli 2016.<br>
Den 18. februar 2017 var listen komplet: <b>AsinoEsel</b> havde optaget printeren i seks timer, og <b>i_hate_drm</b> sammenlignede listerne.<br>
I juni 2018 fandt <b>thingy</b> de samme 41 rækker i spillets kode.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Trin for trin

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Rækkerne danner et kvadrat</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 26. februar 2017, AsinoEsel"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>26. februar 2017</sub><br>
Den 26. februar 2017, <b>Sean</b> og <b>AsinoEsel</b>: 32 rækker med 32 tegn i hver giver et kvadrat.<br>
Så måske er tegnrækkerne linjerne i et billede.<br>
Her står de i alfabetisk orden.<br>
En skråstreg er lys, en prik er orange, og en streg er mørk.<br>
Man kan allerede se dele af en figur, men de hænger ikke sammen.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_alphabet.png" width="320" alt="De 32 tegnrækker i alfabetisk orden: to ødelagte halvdele af en figur, den ene over den anden"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Skråstregerne ved kanterne viser rækkefølgen</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 27. februar 2017, TranceFormation"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>27. februar 2017</sub><br>
Den 27. februar 2017, TranceFormation: Man kunne sortere rækkerne i hånden efter, hvor skråstregerne står tættest.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, Discord-indlæg uden navn"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>8. juli 2018</sub><br>
Den 8. juli 2018, Discord-indlæg uden navn: Præcis halvdelen af rækkerne ender med en skråstreg.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9. juli 2018</sub><br>
Den 9. juli 2018, Pitch Bright: Skråstregerne ved kanterne er fordelt 1:3 og 1:2.<br>
I det færdige billede begynder hver tredje række med en skråstreg (række 1, 4, 7 og så videre), og hver anden ender med en (række 2, 4, 6 og så videre).</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>I browseren:</b><br>
Tryk på "Sortér efter kanterne" på siden.<br>
Derefter bytter en række kun plads med rækker, der har de samme kanter.<br>
Træk rækkerne, til figurens omrids fortsætter fra række til række.<br>
Teksten under billedet tæller, hvor mange der står rigtigt.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · filen fra den 8. juli · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a></td><td colspan="2" valign="middle"><b>I GIMP:</b><br>
Åbn filen fra den 8. juli.<br>
Hver tegnrække er et lag, der er én pixel højt.<br>
Zoom ind til 800 %, vælg et lag, og flyt det med flytteværktøjet og piletasterne.<br>
Nederst er der 8 tomme rækker, hvor du kan lægge tegnrækker til side.<br>
<code>2018-07-08_​deleted-account_​pc_long2.xcf</code></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · mechlers fil · materials/members/2018-07-08_mechler_pc-code-image.psd"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>8. juli 2018</sub><br>
<b>I Photoshop:</b><br>
mechlers fil har de 32 rækker som lag i gruppen Rows, hver 13 pixels høj.<br>
Kolonnerne ligger i den skjulte gruppe Columns.<br>
<code>2018-07-08_​mechler_pc-code-​image.psd</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med scriptet:</b><br>
<code>sort_acorn.py</code> sætter hver tegnrække på en plads, der passer til dens kanter, og lægger rækker med ens skråstreger ved siden af hinanden.<br>
Det er kun en kladde: 18 af de 32 rækker står rigtigt, og resten skal flyttes efter øjemål.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_draft.png" width="320" alt="Scriptets kladde: Man kan se agernets hat og omrids, men nogle rækker står forkert"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/paper.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Spillerne lagde tegnrækkerne i hånden.</b><br>
Den 9. juli 2018 viste <b>Neuralzen</b> et billede med skiftevis den ene og den anden slags tegnrække fra pc-versionen.<br>
Udkastet til scriptet viser én mulig metode.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Billedet kommer frem</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/time.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Alt sammen den 9. juli 2018:</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Neuralzen"></a><br>
<a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · på hovedet · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9. juli 2018</sub><br>
<b>Neuralzen</b> delte det første billede, som endnu stod på hovedet.<br>
<code>2018-07-09_​Neuralzen_pc_​codes_object.jpg</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9. juli 2018</sub><br>
Pitch Bright havde allerede et lignende billede og havde tænkt på et agern, men var i tvivl.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9. juli 2018</sub><br>
LukeFZ byttede om på nogle rækker og læste tallet 71.<br>
Så kom hele billedet, den rigtige vej op.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture><br>
<picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9. juli 2018</sub><br>
ftsh læste tallet som 41.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, redclover"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture><br>
<picture><img src="../../media/faces/00f35bad06403746.avif" width="24" align="absmiddle" alt="redclover"></picture>&nbsp;<b>redclover</b> &nbsp;<sub>9. juli 2018</sub><br>
redclover delte rækkefølgen som tekst.<br>
Begge scripts her læser den fil.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9. juli 2018</sub><br>
Den 9. juli 2018 skrev ftsh, at kun én af cirka tusind rækkefølger gav en hel figur.<br>
På agernet ses 103 orange prikker.<br>
Den 10. juni 2021 viste <b>4987372</b>, hvordan man kan tyde dem med Game of Life.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Ordet bliver gættet</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, MKL"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13. april 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-mkl.avif" width="24" align="absmiddle" alt="MKL"></picture>&nbsp;<b>MKL</b> &nbsp;<sub>13. april 2019</sub><br>
Den 13. april 2019 havde printerne på andre platforme allerede givet NEW PLANET DISCOVERED og MULTIPLE PROBES DISPATCHED.<br>
<b>thingy</b> tænkte, at der manglede et tegn på liv mellem de to.<br>
Ti minutter senere skrev <b>MKL</b> LIFEDETECTED på playdead.com, og hjemmesiden godtog det.<br>
Hvordan agernet fører til ordet, vidste ingen endnu.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Agernet er et mønster i Game of Life</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10. juni 2021</sub><br>
Den 10. juni 2021, <b>4987372</b>: Conways Game of Life har et startmønster, der hedder Acorn, altså agern, og 41 er antallet af trin.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Game of Life er et gitter af celler.</b><br>
I hvert trin overlever en levende celle med to eller tre levende naboer, og en tom celle med præcis tre bliver levende.<br>
Alle andre er tomme efter trinnet.</td></tr>
<tr><td align="center" valign="middle"><a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · playgameoflife.com"></a></td><td colspan="2" valign="middle"><b>I browseren:</b><br>
Åbn playgameoflife.com, og tryk på NEXT, til tælleren viser 41.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med scriptet:</b><br>
<code>life_41.py</code> tager de 41 trin.<br>
Så er 102 celler levende, i et felt på 15 rækker og 30 kolonner.</td></tr>
</table>

<p align="center">
<picture><img src="result/4_step_41.png" width="320" alt="Mønsterets 41. trin: 102 blå celler i den nederste halvdel af kvadratet"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-6.svg" width="44" alt="6"></picture></td><td width="880" colspan="2" valign="middle"><b>Prikkerne skriver LIFE DETECTED</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10. juni 2021</sub><br>
Samme dag lagde <b>4987372</b> det 41. trin oven på agernet.<br>
Mønsterets øverste venstre hjørne ligger i række 17, kolonne 2.<br>
Hvordan pladsen blev fundet, er ikke beskrevet.<br>
Scriptet prøver alle pladser og tager den, hvor flest celler ligger på prikker: 52.<br>
Den næstbedste har 40.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>25. juni 2021</sub><br>
<picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>25. juni 2021</sub><br>
Under mønsteret bytter prikker og streger plads: En prik forsvinder, og en streg bliver til en prik.<br>
Skråstregerne bliver stående.<br>
Den 25. juni 2021 viste Pitch Bright det i billeder.<br>
To timer senere nævnte 4987372 reglen: XOR.<br>
En plads får en prik, hvis der var en prik eller en levende celle, men ikke begge dele.</td></tr>
<tr><td align="center" valign="middle"><a href="result/4_step_41.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · 4_step_41.png · result/4_step_41.png"></a><br>
<a href="result/3_acorn.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · 3_acorn.png · result/3_acorn.png"></a></td><td colspan="2" valign="middle"><b>I GIMP eller Photoshop:</b><br>
Læg <code>4_step_41.png</code> som et lag oven på <code>3_acorn.png</code>, de er lige store.<br>
Gør laget halvt gennemsigtigt.<br>
Fjern hver prik, der ligger under en blå celle, og mal en prik, hvor der er en streg under en.<br>
Lad alle skråstregerne stå.<br>
De 90 prikker danner ordene LIFE DETECTED.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med scriptet:</b><br>
<code>life_41.py</code> tegner begge billeder.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_both.png" width="320" alt="Trin 41 oven på agernet: Grønne celler ligger på prikker, blå celler ved siden af"></picture>
</p>

<p align="center">
<picture><img src="result/6_words.png" width="320" alt="Kun de prikker, der er tilbage: LIFE i øverste linje, DETECTED i nederste"></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Det virkede ikke

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 28. februar 2017, TranceFormation"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>28. februar 2017</sub><br>
Morsekode (TranceFormation, 2017): alt for mange læsninger, og ingen gav mening</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>8. juli 2018</sub><br>
Alfabetisk orden (ftsh, 2018), hver gang med et nyt tegn som det første: Det gav ingenting</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>8. juli 2018</sub><br>
Rækkerne klippet ud af papir og flyttet i hånden (DAD3ANK, 2018): intet sikkert</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, DAD3ANK"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>11. juli 2018</sub><br>
<picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>11. juli 2018</sub><br>
"acorn" som kodeord på hjemmesiden (DAD3ANK, 2018): blev ikke godtaget, og det gjorde acorn41 og lignende ord heller ikke (ftsh)</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 2. september 2018, Kil 🇵🇸"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4b.svg" width="24" align="absmiddle" alt="Kil 🇵🇸"></picture>&nbsp;<b>Kil 🇵🇸</b> &nbsp;<sub>2. september 2018</sub><br>
De 103 prikker læst som punktskrift, som morsekode eller talt op (liste af Kil, 2018): ingen tekst</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 27. juni 2020, Mykonos"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-mykonos.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>27. juni 2020</sub><br>
Selve billedet af agernet som start i Game of Life (Mykonos, 2020): ingenting</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, SSSZmeY"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-ssszmey.avif" width="24" align="absmiddle" alt="SSSZmeY"></picture>&nbsp;<b>SSSZmeY</b> &nbsp;<sub>13. april 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13. april 2019</sub><br>
Trin 41 blev foreslået af SSSZmeY allerede i april 2019. thingy prøvede det og så ikke noget interessant.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Flere forsøg står på kortet.</b></td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=ways&amp;at=acorn-number-41"><img src="../../.github/readme/links/jump-attempts-da.avif" width="449" alt="Flere forsøg"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Åbne spørgsmål

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Gemmer de ni korte tegnrækker fra printeren i pc-versionen på en besked?</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9. juli 2018</sub><br>
ftsh havde et MATLAB-script, der sorterer rækkerne, men delte det ikke.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 12. juli 2018, late night wife alert"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4c.svg" width="24" align="absmiddle" alt="late night wife alert"></picture>&nbsp;<b>late night wife alert</b> &nbsp;<sub>12. juli 2018</sub><br>
Flere hjemmesider til at blande eller forskyde rækkerne findes ikke længere, for eksempel den af late night wife alert.<br>
<code>move_lines.html</code> er lavet i stedet for dem.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 25 filer</b></summary>

<table>
<thead><tr><th valign="middle">Fil</th><th colspan="2" valign="middle">Hvad det er · Hvor den kommer fra</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/printer_lines.txt"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 18. februar 2017, AsinoEsel"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/printer_​lines.txt</code></b><br>
Alle printerens 41 tegnrækker i alfabetisk orden<br>
Genskabt til kortet efter AsinoEsel og i_hate_drm<br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>18. februar 2017</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, Discord-indlæg uden navn"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-08_​deleted-account_​pc_long2.xcf</code></b><br>
GIMP-fil: Hver lang tegnrække har sit eget lag<br>
Original af en deltager uden navn<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>8. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-08_mechler_pc-code-image.psd"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-08_​mechler_pc-code-​image.psd</code></b><br>
Photoshop-fil: de 32 rækker og de 32 kolonner som lag<br>
Original · <picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>8. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​Neuralzen_pc_​long2_interlaced_​object.xcf</code></b><br>
GIMP-fil med den første rækkefølge, der viser en genstand<br>
Original · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_LukeFZ_​acorn_pccodes.xcf</code></b><br>
GIMP-fil med agernet, rækkefølgen nederst er endnu usikker<br>
Original · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, redclover"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​redclover_inside-​pc-long-ascii.txt</code></b><br>
De 32 tegnrækker i agernets rækkefølge som tekst<br>
Original · <picture><img src="../../media/faces/00f35bad06403746.avif" width="24" align="absmiddle" alt="redclover"></picture>&nbsp;<b>redclover</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_mechler_pc_codes.xlsx"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_mechler_pc_codes.xlsx"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​mechler_pc_codes.​xlsx</code></b><br>
Excel-ark til at flytte rundt på tegnrækkerne og tælle<br>
Original · <picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-11_LukeFZ_acorn.xcf"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-11_LukeFZ_acorn.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-11_LukeFZ_​acorn.xcf</code></b><br>
GIMP-fil med alle lange tegnrækker i den rigtige rækkefølge<br>
Original · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>11. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, Discord-indlæg uden navn"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-11_​deleted-account_​pc_long2_​interlaced_object.​xcf</code></b><br>
GIMP-fil med agernet, hver tegnrække på sit eget lag<br>
Original af en deltager uden navn<br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>11. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sort_acorn.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/sort_acorn.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>scripts/sort_​acorn.py</code></b><br>
Sorterer tegnrækkerne og tegner agernet<br>
Genskabt til kortet efter Neuralzen, Pitch Bright, LukeFZ og redclover<br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/life_41.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/life_41.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>scripts/life_41.py</code></b><br>
Kører Acorn i 41 trin og lægger resultatet over agernet<br>
Genskabt til kortet efter 4987372 og Pitch Bright<br>
<picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>25. juni 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/gaps_41.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/gaps_41.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466750061410517004"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><b><code>scripts/gaps_41.py</code></b><br>
Scriptet tæller, hvor mange brud i mønsteret der falder på bogstaver og på levende celler. Tabellen over bruddene er <a href="materials/gaps.txt"><code>materials/gaps.txt</code></a>. Lavet til dette kort ud fra et billede af DAD3ANK.<br>
<picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>11. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/move_lines.html"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · tools/move_lines.html"></a></td><td colspan="2" valign="middle"><b><code>tools/move_lines.​html</code></b><br>
Side til at flytte tegnrækkerne i hånden, åbner i enhver browser<br>
Lavet til kortet</td></tr>
<tr><td align="center" valign="middle"><a href="result/1_alphabet.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/1_alphabet.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_alphabet.​png</code></b><br>
De 32 lange tegnrækker i alfabetisk orden<br>
Resultat af <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_draft.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/2_draft.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_draft.png</code></b><br>
Scriptets kladde, 18 tegnrækker på den rigtige plads<br>
Resultat af <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_acorn.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/3_acorn.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_acorn.png</code></b><br>
Agernet med tallet 41<br>
Resultat af <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_step_41.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/4_step_41.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_step_41.​png</code></b><br>
Trin 41 af Acorn på sin plads i feltet<br>
Resultat af <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_both.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/5_both.png"></a></td><td colspan="2" valign="middle"><b><code>result/5_both.png</code></b><br>
Trin 41 over agernet, grønt hvor en celle ligger på en prik<br>
Resultat af <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/6_words.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/6_words.png"></a></td><td colspan="2" valign="middle"><b><code>result/6_words.png</code></b><br>
Ordene LIFE DETECTED<br>
Resultat af <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_​Neuralzen_pc_​codes_object.jpg</code></b><br>
Det første billede, på hovedet<br>
Original · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_LukeFZ_unknown.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_LukeFZ_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_LukeFZ_​unknown.png</code></b><br>
Hele billedet, den rigtige vej op<br>
Original · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_ftsh_D4.jpg"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_ftsh_D4.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_ftsh_​D4.jpg</code></b><br>
Billedet drejet 90 grader<br>
Original · <picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_ftsh_D7.jpg"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_ftsh_D7.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_ftsh_​D7.jpg</code></b><br>
Kun de 103 prikker<br>
Original · <picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9. juli 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/members/2021-06-10_4987372_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-10_​4987372_unknown.png</code></b><br>
Trin 41 af Acorn<br>
Original · <picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10. juni 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-10_4987372_41.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/members/2021-06-10_4987372_41.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-10_​4987372_41.png</code></b><br>
Trin 41 over agernet<br>
Original · <picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10. juni 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-25_Pitch-​Bright_Screen_​Shot.png</code></b><br>
Ordene, sat sammen af to billeder<br>
Original · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>25. juni 2021</sub></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">Af · Hvad det er</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Game of Life i browseren"></a></td><td width="880" colspan="2" valign="middle"><b>Game of Life i browseren</b><br>
Åbner med mønsteret Acorn. 4987372 delte linket i 2021</td></tr>
<tr><td align="center" valign="middle"><a href="https://conwaylife.com/wiki/Acorn"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Acorn i wikien om Game of Life"></a></td><td colspan="2" valign="middle"><b>Acorn i wikien om Game of Life</b><br>
4987372 delte mønsteret.<br>
Ikke testet her (HTTP 403).</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · GIMP"></a></td><td colspan="2" valign="middle"><b>GIMP</b><br>
Gratis billedprogram, åbner xcf-filerne</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
Spillernes fælles dokument med alle tegnrækker fra printeren</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=B_u_0o-c3vo"><img src="../../.github/readme/links/link-inline-video-en.avif" height="28" alt="Video · YouTube, 17. februar 2017, AsinoEsel"></a></td><td colspan="2" valign="middle"><b>Film med 126 udskrevne tegnrækker</b> <picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>17. februar 2017</sub><br>
Optaget i spillet i februar 2017</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/DAfU67wV"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Agernets prikker som nuller og ettaller"></a></td><td colspan="2" valign="middle"><b>Agernets prikker som nuller og ettaller</b><br>
Lagt op uden navn i juli 2018. thingy delte linket i chatten i 2019</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a></td><td colspan="2" valign="middle"><b>inside_arg.ipynb</b><br>
<picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="shirazkn"></picture>&nbsp;<b>shirazkn</b><br>
Notebook med tegnrækkerne fra pc og Xbox som data</td></tr>
<tr><td align="center" valign="middle"><a href="https://output.jsbin.com/xaweyereqo/"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Side til at forskyde tegnrækkerne fra pc"></a></td><td colspan="2" valign="middle"><b>Side til at forskyde tegnrækkerne fra pc</b><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b><br>
Et forsøg fra juni 2020.<br>
Ikke testet her (HTTP 403).</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
