<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Agernet fra printeren på pc

</div>

I INSIDE til pc og PlayStation 4 står der en gammel printer tæt på slutningen af spillet. Den udskriver rækker af prikker, streger og skråstreger. Sat i den rigtige rækkefølge tegner 32 af rækkerne et agern med tallet 41. Sammen med Game of Life giver agernet to ord, LIFE DETECTED ("liv fundet"). Med filerne her kan du selv gå alle trinene igennem.

<p align="center">
<img src="result/3_acorn.png" width="380" alt="Et kvadrat med 32 gange 32 felter. Lyse felter tegner et agern og tallet 41, orange felter ligger hen over den nederste del.">
</p>

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=acorn-number-41"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## To måder at gøre det på

</div>

**I hånden.** Åbn siden, hvor du kan flytte tegnrækkerne, i en browser, eller brug spillernes filer til GIMP og Photoshop. De ligger i `materials/members`.<br><a href="https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html?lang=da"><img src="../../.github/readme/links/jump-move-lines-da.avif" width="449" alt="Flyt rækkerne"></a>

**Med scripts.** Du skal bruge Python 3 med numpy og Pillow.<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a>

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

Scriptene gemmer deres billeder i mappen `out`. Til sidst skriver de, om resultatet er rigtigt. De rigtige billeder ligger i `result`.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

<code>printer_<wbr>lines.txt</code> indeholder alle 41 tegnrækker, som printeren udskriver. 32 af dem har 32 tegn, og ni er kortere.<br><code>printer_<wbr>lines.txt</code> <a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · printer_lines.txt · materials/printer_lines.txt"></a>

Talhante skrev de første rækker af fra en video den 27. juli 2016. Den 18. februar 2017 var listen komplet: **AsinoEsel** havde optaget printeren i seks timer, og **i_hate_drm** sammenlignede listerne. I juni 2018 fandt **thingy** de samme 41 rækker i spillets kode.<br>27. juli 2016, Talhante <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 27. juli 2016, Talhante"></a><br>18. februar 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 18. februar 2017, AsinoEsel"></a><br>27. juni 2018, thingy <a href="https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. juni 2018, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Rækkerne danner et kvadrat

Den 26. februar 2017, **Sean** og **AsinoEsel**: 32 rækker med 32 tegn i hver giver et kvadrat. Så måske er tegnrækkerne linjerne i et billede. Her står de i alfabetisk orden. En skråstreg er lys, en prik er orange, og en streg er mørk. Man kan allerede se dele af en figur, men de hænger ikke sammen.<br>26. februar 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 26. februar 2017, AsinoEsel"></a>

<p align="center">
<img src="result/1_alphabet.png" width="320" alt="De 32 tegnrækker i alfabetisk orden: to ødelagte halvdele af en figur, den ene over den anden">
</p>

### 2. Skråstregerne ved kanterne viser rækkefølgen

Den 27. februar 2017, <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar for TranceFormation">&nbsp;**TranceFormation**: Man kunne sortere rækkerne i hånden efter, hvor skråstregerne står tættest.<br>27. februar 2017, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 27. februar 2017, TranceFormation"></a>

Den 8. juli 2018, Discord-indlæg uden navn: Præcis halvdelen af rækkerne ender med en skråstreg.<br>8. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, Discord-indlæg uden navn"></a>

Den 9. juli 2018, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright**: Skråstregerne ved kanterne er fordelt 1:3 og 1:2. I det færdige billede begynder hver tredje række med en skråstreg (række 1, 4, 7 og så videre), og hver anden ender med en (række 2, 4, 6 og så videre).<br>9. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Pitch Bright"></a>

- **I browseren:** Tryk på "Sortér efter kanterne" på siden. Derefter bytter en række kun plads med rækker, der har de samme kanter. Træk rækkerne, til figurens omrids fortsætter fra række til række. Teksten under billedet tæller, hvor mange der står rigtigt.
- **I GIMP:** Åbn filen fra den 8. juli. Hver tegnrække er et lag, der er én pixel højt. Zoom ind til 800 %, vælg et lag, og flyt det med flytteværktøjet og piletasterne. Nederst er der 8 tomme rækker, hvor du kan lægge tegnrækker til side.<br><code>2018-07-08_<wbr>deleted-account_<wbr>pc_<wbr>long2.xcf</code> <a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · filen fra den 8. juli · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a>
- **I Photoshop:** mechlers fil har de 32 rækker som lag i gruppen Rows, hver 13 pixels høj. Kolonnerne ligger i den skjulte gruppe Columns.<br>8. juli 2018, mechler · <code>2018-07-08_<wbr>mechler_<wbr>pc-code-image.psd</code> <a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · mechlers fil · materials/members/2018-07-08_mechler_pc-code-image.psd"></a>
- **Med scriptet:** `sort_acorn.py` sætter hver tegnrække på en plads, der passer til dens kanter, og lægger rækker med ens skråstreger ved siden af hinanden. Det er kun en kladde: 18 af de 32 rækker står rigtigt, og resten skal flyttes efter øjemål.

<p align="center">
<img src="result/2_draft.png" width="320" alt="Scriptets kladde: Man kan se agernets hat og omrids, men nogle rækker står forkert">
</p>

Spillerne lagde tegnrækkerne i hånden. Den 9. juli 2018 viste **Neuralzen** et billede med skiftevis den ene og den anden slags tegnrække fra pc-versionen. Udkastet til scriptet viser én mulig metode.

### 3. Billedet kommer frem

Alt sammen den 9. juli 2018:

1. **Neuralzen** delte det første billede, som endnu stod på hovedet.<br>9. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Neuralzen"></a><br>9. juli 2018, Neuralzen · <code>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>codes_<wbr>object.jpg</code> <a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · på hovedet · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a>
2. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** havde allerede et lignende billede og havde tænkt på et agern, men var i tvivl.<br>9. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Pitch Bright"></a>
3. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar for LukeFZ">&nbsp;**LukeFZ** byttede om på nogle rækker og læste tallet 71. Så kom hele billedet, den rigtige vej op.<br>9. juli 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a><br>9. juli 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a>
4. <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="Avatar for ftsh">&nbsp;**ftsh** læste tallet som 41.<br>9. juli 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a>
5. <img src="../../media/faces/00f35bad06403746.avif" width="20" height="20" align="absmiddle" alt="Avatar for redclover">&nbsp;**redclover** delte rækkefølgen som tekst. Begge scripts her læser den fil.<br>9. juli 2018, redclover <a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, redclover"></a>

Den 9. juli 2018 skrev ftsh, at kun én af cirka tusind rækkefølger gav en hel figur. På agernet ses 103 orange prikker. Den 10. juni 2021 viste **4987372**, hvordan man kan tyde dem med Game of Life.<br>9. juli 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a>

### 4. Ordet bliver gættet

Den 13. april 2019 havde printerne på andre platforme allerede givet NEW PLANET DISCOVERED og MULTIPLE PROBES DISPATCHED. **thingy** tænkte, at der manglede et tegn på liv mellem de to. Ti minutter senere skrev **MKL** LIFEDETECTED på playdead.com, og hjemmesiden godtog det. Hvordan agernet fører til ordet, vidste ingen endnu.<br>13. april 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, thingy"></a><br>13. april 2019, MKL <a href="https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, MKL"></a>

### 5. Agernet er et mønster i Game of Life

Den 10. juni 2021, **4987372**: Conways Game of Life har et startmønster, der hedder Acorn, altså agern, og 41 er antallet af trin.<br>10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a>

Game of Life er et gitter af celler. I hvert trin overlever en levende celle med to eller tre levende naboer, og en tom celle med præcis tre bliver levende. Alle andre er tomme efter trinnet.

- **I browseren:** Åbn playgameoflife.com, og tryk på NEXT, til tælleren viser 41.<br>playgameoflife.com <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · playgameoflife.com"></a>
- **Med scriptet:** `life_41.py` tager de 41 trin. Så er 102 celler levende, i et felt på 15 rækker og 30 kolonner.

<p align="center">
<img src="result/4_step_41.png" width="320" alt="Mønsterets 41. trin: 102 blå celler i den nederste halvdel af kvadratet">
</p>

### 6. Prikkerne skriver LIFE DETECTED

Samme dag lagde **4987372** det 41. trin oven på agernet. Mønsterets øverste venstre hjørne ligger i række 17, kolonne 2. Hvordan pladsen blev fundet, er ikke beskrevet. Scriptet prøver alle pladser og tager den, hvor flest celler ligger på prikker: 52. Den næstbedste har 40.<br>10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a>

Under mønsteret bytter prikker og streger plads: En prik forsvinder, og en streg bliver til en prik. Skråstregerne bliver stående. Den 25. juni 2021 viste <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** det i billeder. To timer senere nævnte 4987372 reglen: XOR. En plads får en prik, hvis der var en prik eller en levende celle, men ikke begge dele.<br>25. juni 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, Pitch Bright"></a><br>25. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, 4987372"></a>

- **I GIMP eller Photoshop:** Læg <code>4_<wbr>step_<wbr>41.png</code> som et lag oven på <code>3_<wbr>acorn.png</code>, de er lige store. Gør laget halvt gennemsigtigt. Fjern hver prik, der ligger under en blå celle, og mal en prik, hvor der er en streg under en. Lad alle skråstregerne stå. De 90 prikker danner ordene LIFE DETECTED.<br><code>4_<wbr>step_<wbr>41.png</code> <a href="result/4_step_41.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · 4_step_41.png · result/4_step_41.png"></a><br><code>3_<wbr>acorn.png</code> <a href="result/3_acorn.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · 3_acorn.png · result/3_acorn.png"></a>
- **Med scriptet:** `life_41.py` tegner begge billeder.

<p align="center">
<img src="result/5_both.png" width="320" alt="Trin 41 oven på agernet: Grønne celler ligger på prikker, blå celler ved siden af">
</p>

<p align="center">
<img src="result/6_words.png" width="320" alt="Kun de prikker, der er tilbage: LIFE i øverste linje, DETECTED i nederste">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

- Morsekode (TranceFormation, 2017): alt for mange læsninger, og ingen gav mening<br>28. februar 2017, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 28. februar 2017, TranceFormation"></a>
- Alfabetisk orden (ftsh, 2018), hver gang med et nyt tegn som det første: Det gav ingenting<br>8. juli 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, ftsh"></a>
- Rækkerne klippet ud af papir og flyttet i hånden (DAD3ANK, 2018): intet sikkert<br>8. juli 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, DAD3ANK"></a>
- "acorn" som kodeord på hjemmesiden (DAD3ANK, 2018): blev ikke godtaget, og det gjorde acorn41 og lignende ord heller ikke (ftsh)<br>11. juli 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, DAD3ANK"></a><br>11. juli 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, ftsh"></a>
- De 103 prikker læst som punktskrift, som morsekode eller talt op (liste af Kil, 2018): ingen tekst<br>2. september 2018, Kil 🇵🇸 <a href="https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 2. september 2018, Kil 🇵🇸"></a>
- Selve billedet af agernet som start i Game of Life (Mykonos, 2020): ingenting<br>27. juni 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. juni 2020, Mykonos"></a>
- Trin 41 blev foreslået af SSSZmeY allerede i april 2019. thingy prøvede det og så ikke noget interessant.<br>13. april 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, SSSZmeY"></a><br>13. april 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 13. april 2019, thingy"></a>

Flere forsøg står på kortet.<br><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=ways&amp;at=acorn-number-41"><img src="../../.github/readme/links/jump-attempts-da.avif" width="449" alt="Flere forsøg"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

- Gemmer de ni korte tegnrækker fra printeren i pc-versionen på en besked?
- <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="Avatar for ftsh">&nbsp;**ftsh** havde et MATLAB-script, der sorterer rækkerne, men delte det ikke.<br>9. juli 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a>
- Flere hjemmesider til at blande eller forskyde rækkerne findes ikke længere, for eksempel den af late night wife alert. `move_lines.html` er lavet i stedet for dem.<br>12. juli 2018, late night wife alert <a href="https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 12. juli 2018, late night wife alert"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 25 filer</b></summary>

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>printer_<wbr>lines.txt</code> <a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/printer_lines.txt"></a><br>Alle printerens 41 tegnrækker i alfabetisk orden<br>Genskabt til kortet efter AsinoEsel og i_hate_drm<br>18. februar 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 18. februar 2017, AsinoEsel"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-08_<wbr>deleted-account_<wbr>pc_<wbr>long2.xcf</code> <a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a><br>GIMP-fil: Hver lang tegnrække har sit eget lag<br>Original af en deltager uden navn<br>8. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, Discord-indlæg uden navn"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-08_<wbr>mechler_<wbr>pc-code-image.psd</code> <a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-08_mechler_pc-code-image.psd"></a><br>Photoshop-fil: de 32 rækker og de 32 kolonner som lag<br>Original · 8. juli 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 8. juli 2018, mechler"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>long2_<wbr>interlaced_<wbr>object.xcf</code> <a href="materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"></a><br>GIMP-fil med den første rækkefølge, der viser en genstand<br>Original · 9. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Neuralzen"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>LukeFZ_<wbr>acorn_<wbr>pccodes.xcf</code> <a href="materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"></a><br>GIMP-fil med agernet, rækkefølgen nederst er endnu usikker<br>Original · 9. juli 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>redclover_<wbr>inside-pc-long-ascii.txt</code> <a href="materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"></a><br>De 32 tegnrækker i agernets rækkefølge som tekst<br>Original · 9. juli 2018, redclover <a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, redclover"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>mechler_<wbr>pc_<wbr>codes.xlsx</code> <a href="materials/members/2018-07-09_mechler_pc_codes.xlsx"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-09_mechler_pc_codes.xlsx"></a><br>Excel-ark til at flytte rundt på tegnrækkerne og tælle<br>Original · 9. juli 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, mechler"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-11_<wbr>LukeFZ_<wbr>acorn.xcf</code> <a href="materials/members/2018-07-11_LukeFZ_acorn.xcf"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-11_LukeFZ_acorn.xcf"></a><br>GIMP-fil med alle lange tegnrækker i den rigtige rækkefølge<br>Original · 11. juli 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, LukeFZ"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-11_<wbr>deleted-account_<wbr>pc_<wbr>long2_<wbr>interlaced_<wbr>object.xcf</code> <a href="materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"></a><br>GIMP-fil med agernet, hver tegnrække på sit eget lag<br>Original af en deltager uden navn<br>11. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 11. juli 2018, Discord-indlæg uden navn"></a> |
| <code>scripts/<wbr>sort_<wbr>acorn.py</code> <a href="scripts/sort_acorn.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/sort_acorn.py"></a><br>Sorterer tegnrækkerne og tegner agernet<br>Genskabt til kortet efter Neuralzen, Pitch Bright, LukeFZ og redclover<br>9. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Pitch Bright"></a> |
| <code>scripts/<wbr>life_<wbr>41.py</code> <a href="scripts/life_41.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/life_41.py"></a><br>Kører Acorn i 41 trin og lægger resultatet over agernet<br>Genskabt til kortet efter 4987372 og Pitch Bright<br>25. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, 4987372"></a> |
| <code>tools/<wbr>move_<wbr>lines.html</code> <a href="tools/move_lines.html"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · tools/move_lines.html"></a><br>Side til at flytte tegnrækkerne i hånden, åbner i enhver browser<br>Lavet til kortet |
| <code>result/<wbr>1_<wbr>alphabet.png</code> <a href="result/1_alphabet.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_alphabet.png"></a><br>De 32 lange tegnrækker i alfabetisk orden<br>Resultat af `scripts/sort_acorn.py` |
| <code>result/<wbr>2_<wbr>draft.png</code> <a href="result/2_draft.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_draft.png"></a><br>Scriptets kladde, 18 tegnrækker på den rigtige plads<br>Resultat af `scripts/sort_acorn.py` |
| <code>result/<wbr>3_<wbr>acorn.png</code> <a href="result/3_acorn.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_acorn.png"></a><br>Agernet med tallet 41<br>Resultat af `scripts/sort_acorn.py` |
| <code>result/<wbr>4_<wbr>step_<wbr>41.png</code> <a href="result/4_step_41.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/4_step_41.png"></a><br>Trin 41 af Acorn på sin plads i feltet<br>Resultat af `scripts/life_41.py` |
| <code>result/<wbr>5_<wbr>both.png</code> <a href="result/5_both.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/5_both.png"></a><br>Trin 41 over agernet, grønt hvor en celle ligger på en prik<br>Resultat af `scripts/life_41.py` |
| <code>result/<wbr>6_<wbr>words.png</code> <a href="result/6_words.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/6_words.png"></a><br>Ordene LIFE DETECTED<br>Resultat af `scripts/life_41.py` |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>codes_<wbr>object.jpg</code> <a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a><br>Det første billede, på hovedet<br>Original · 9. juli 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, Neuralzen"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>LukeFZ_<wbr>unknown.png</code> <a href="result/members/2018-07-09_LukeFZ_unknown.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_LukeFZ_unknown.png"></a><br>Hele billedet, den rigtige vej op<br>Original · 9. juli 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, LukeFZ"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>ftsh_<wbr>D4.jpg</code> <a href="result/members/2018-07-09_ftsh_D4.jpg"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_ftsh_D4.jpg"></a><br>Billedet drejet 90 grader<br>Original · 9. juli 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>ftsh_<wbr>D7.jpg</code> <a href="result/members/2018-07-09_ftsh_D7.jpg"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2018-07-09_ftsh_D7.jpg"></a><br>Kun de 103 prikker<br>Original · 9. juli 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 9. juli 2018, ftsh"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>unknown.png</code> <a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2021-06-10_4987372_unknown.png"></a><br>Trin 41 af Acorn<br>Original · 10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>41.png</code> <a href="result/members/2021-06-10_4987372_41.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2021-06-10_4987372_41.png"></a><br>Trin 41 over agernet<br>Original · 10. juni 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juni 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2021-06-25_<wbr>Pitch-Bright_<wbr>Screen_<wbr>Shot.png</code> <a href="result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"></a><br>Ordene, sat sammen af to billeder<br>Original · 25. juni 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. juni 2021, Pitch Bright"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **Game of Life i browseren** <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Game of Life i browseren"></a><br>Åbner med mønsteret Acorn. 4987372 delte linket i 2021 |
| **Acorn i wikien om Game of Life** <a href="https://conwaylife.com/wiki/Acorn"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Acorn i wikien om Game of Life"></a><br>4987372 delte mønsteret. Ikke testet her (HTTP 403). |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · GIMP"></a><br>Gratis billedprogram, åbner xcf-filerne |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · INSIDE - PRINTER SECRET"></a><br>Spillernes fælles dokument med alle tegnrækker fra printeren |
| **Film med 126 udskrevne tegnrækker** 17. februar 2017, AsinoEsel <a href="https://www.youtube.com/watch?v=B_u_0o-c3vo"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 17. februar 2017, AsinoEsel"></a><br>Optaget i spillet i februar 2017 |
| **Agernets prikker som nuller og ettaller** <a href="https://pastebin.com/DAfU67wV"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Agernets prikker som nuller og ettaller"></a><br>Lagt op uden navn i juli 2018. thingy delte linket i chatten i 2019 |
| **inside_arg.ipynb** · shirazkn <a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a><br>Notebook med tegnrækkerne fra pc og Xbox som data |
| **Side til at forskyde tegnrækkerne fra pc** · thingy <a href="https://output.jsbin.com/xaweyereqo/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Side til at forskyde tegnrækkerne fra pc"></a><br>Et forsøg fra juni 2020. Ikke testet her (HTTP 403). |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
