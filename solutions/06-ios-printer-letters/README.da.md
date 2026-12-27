<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Sådan danner 25 ark fra printeren på iOS ét bogstav

</div>

I INSIDE på iOS udskriver printeren både ark med en sort firkant og blanke ark.
Tegn et bogstav for hver time i døgnet, og læs beskeden.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=ios-printer-24-strings"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## To måder at læse arkene på

</div>

**I hånden.** Brug <code>sheets.txt</code>, ternet papir og en blyant. Du kan også bruge et regneark med kvadratiske celler.<br><code>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · sheets.txt · materials/sheets.txt"></a>

**Med Python 3 og Pillow.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a>

Åbn PowerShell i `06-ios-printer-letters`, og kør begge kommandoer.

    python -m pip install Pillow
    python scripts/sheets_to_letters.py

Sammenlign filerne i `out` med resultaterne.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a><br>
Scriptet virker uden netforbindelse.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 30. juni 2018 beskrev <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Avatar for Dodo0303">&nbsp;**Dodo0303** printeren på iPhone og delte en optagelse.<br>30. juni 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462627107491807235"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 30. juni 2018, Dodo0303"></a><br>30. juni 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462629083038089226"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 30. juni 2018, Dodo0303"></a><br>
Et resumé uden navn skelnede mellem sorte firkanter og blanke ark.<br>30. juni 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/462637922944811028/462638288755490837"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 30. juni 2018, Discord-indlæg uden navn"></a>

Hver linje i `sheets.txt` begynder med timetallet på enheden. De 25 cifre efter mellemrummet svarer til arkene. `1` betyder en sort firkant, og `0` betyder et blankt ark.
Timetallene stammer fra en tabel uden navn fra 2. juli 2018. Cifrene svarer til en liste uden navn fra 1. juli.<br>2. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 2. juli 2018, Discord-indlæg uden navn"></a><br>1. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462800231944159233"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Sortér linjerne efter lokal tid

Den 30. juni 2018 sammenlignede <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Avatar for Dodo0303">&nbsp;**Dodo0303** ti optagelser. De første ni var ens. Den tiende var anderledes og faldt lige ved timeskiftet.<br>30. juni 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462756934102286340"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 30. juni 2018, Dodo0303"></a><br>30. juni 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462756953719046145"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 30. juni 2018, Dodo0303"></a><br>30. juni 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462757035574820894"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 30. juni 2018, Dodo0303"></a><br>
Den 1. juli så Dodo0303 den gamle linje kl. 01.59 og en ny efter kl. 02.00.<br>1. juli 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462769304471863327"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Dodo0303"></a><br>1. juli 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462769723248214047"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Dodo0303"></a><br>
**thingy** foreslog at stille uret. Dodo0303 stillede det til 03.00 og fik endnu en ny linje.<br>1. juli 2018, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/462771310418853899"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, thingy"></a><br>1. juli 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462773104742236161"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Dodo0303"></a><br>1. juli 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462773676572409866"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Dodo0303"></a>

Et indlæg uden navn viste alle 24 timer. Læs timetallet efter `rec` til højre. På billedet er `201` fra kl. 00. Den 2. juli stod `201` for kl. 02.<br><code>2018-07-01_<wbr>deleted-account_<wbr>iphonestrings8.PNG</code> <a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · alle 24 timer · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>1. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a>

1. Flyt de sidste to linjer i `sheets.txt`, `00` og `01`, op foran `02`. Behold rækkefølgen.
2. Kontrollér, at timerne går fra `00` til `23`. Behold gentagelserne. Timerne `02` og `06` har de samme 25 ark.

`sheets_to_letters.py` sorterer timerne og viser de tre rækker fra forsøget med uret.

<p align="center">
<img src="result/1_hours.png" width="680" alt="For hver af timerne 01, 02 og 03 er der en ny række med 25 ark.">
</p>

### 2. Lav et kvadrat af fem grupper

Den 1. juli 2018 viste et indlæg uden navn 15 forskellige linjer i grupper af fem. De øvrige ni var gentagelser.<br><code>2018-07-01_<wbr>deleted-account_<wbr>firefox_<wbr>2018-06-30_<wbr>22-13-17.png</code> <a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · 15 forskellige linjer i grupper af fem · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>1. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a><br>1. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798547436306438"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a><br>
Samme morgen antydede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** svaret med ordene “we need to dispatch multiple probes”.<br>1. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/462926878567825419"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Pitch Bright"></a><br>
Senere samme dag delte hi endnu en optagelse. <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Avatar for Dodo0303">&nbsp;**Dodo0303** bekræftede, at det lokale klokkeslæt afgjorde rækken.<br>1. juli 2018, hi <a href="https://discord.com/channels/460626942190813184/463106924708233216/463111342816100353"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, hi"></a><br>1. juli 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/463106924708233216/463111581035921415"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Dodo0303"></a>

Pitch Bright delte bogstaverne den 1. juli. Forklaringen kom den 2. juli efter UTC. Den viste den første linje fordelt på fem rækker.<br>1. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Pitch Bright"></a><br>2. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146169409732629"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 2. juli 2018, Pitch Bright"></a><br>2. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146360267603968"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 2. juli 2018, Pitch Bright"></a>

1. Tag de 25 cifre efter `00`. Del dem fra venstre i `10001 11011 10101 10001 10001`.
2. Sæt hver gruppe i sin række i et kvadrat på 5 × 5 felter. Begynd øverst til venstre. Skriv hver række fra venstre mod højre.
3. Farv felterne med `1` sorte. Lad felterne med `0` stå tomme. De sorte felter danner et `M`.<br>2. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146723016048650"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 2. juli 2018, Pitch Bright"></a>

Scriptet tegner det samme kvadrat. I terminalen viser `#` et sort felt og `.` et tomt felt.

<p align="center">
<img src="result/2_fives.png" width="630" alt="Rækken for time 00 er delt i fem grupper. De sorte felter danner et M.">
</p>

### 3. Læs alle 24 bogstaver

Den 1. juli 2018 satte <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** et bogstav ud for hver linje. Tre minutter senere delte hi udskriften fra hjemmesiden for svaret uden mellemrum.<br>1. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Pitch Bright"></a><br>1. juli 2018, hi · <code>2018-07-01_<wbr>hi_<wbr>multiple_<wbr>probes_<wbr>dispatched_<wbr>printer_<wbr>response.png</code> <a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · udskriften fra hjemmesiden · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>1. juli 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, hi"></a>

1. Gentag trin 2 for timerne `01` til `23`. Læs de sorte felter. De første tre kvadrater giver `M U L`.
2. Sammenlign `08` og `09`. Ved `09` har både fjerde og femte række et ekstra sort felt yderst til højre. Det gør `P` til `R`.
3. Læs timerne fra `00` til `23`. Skriv ordene `MULTIPLE PROBES DISPATCHED` uden mellemrum.

Scriptet tegner alle 24 kvadrater. Det bruger de 15 forskellige bogstavformer i tabellen fra Pitch Bright til at kontrollere `MULTIPLEPROBESDISPATCHED`.

<p align="center">
<img src="result/3_message.png" width="790" alt="Timetallet står over hvert kvadrat og bogstavet under det. De tre rækker viser MULTIPLE PROBES DISPATCHED.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

Den 14. december 2018 rettede skyfox en afskrift med 23 ark. Alle 25 ark gav bogstavet `D`.<br>14. december 2018, skyfox <a href="https://discord.com/channels/460626942190813184/461275582970462209/522956514420588546"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. december 2018, skyfox"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Senere undersøgelser

</div>

Den 2. juli 2018 satte **Sean** svaret i forbindelse med to nye statussider, `005` og `006`.<br>2. juli 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/463196213899034634"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 2. juli 2018, Sean"></a><br>
Den 4. juli beskrev <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright** forsøget. Hentydningen i chatten ændrede ikke loggen. Loggen ændrede sig, så snart Pitch Bright skrev svaret på siden.<br>4. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463958329429983232"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 4. juli 2018, Pitch Bright"></a><br>4. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463958455171153920"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 4. juli 2018, Pitch Bright"></a><br>
Den 10. juli viste et indlæg uden navn hvordan M dannes.<br><code>2018-07-10_<wbr>deleted-account_<wbr>iOS.PNG</code> <a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · hvordan M dannes · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>10. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juli 2018, Discord-indlæg uden navn"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Den 10. januar 2020 spurgte <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar for Pitch Bright">&nbsp;**Pitch Bright**, om nogen havde stået ved printeren kl. 12.12. Den 24. april skrev <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Avatar for Algorythm">&nbsp;**Algorythm**, at printeren ikke reagerede kl. 12.12. Platformen var ikke angivet.<br>10. januar 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/665044496039280645"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. januar 2020, Pitch Bright"></a><br>24. april 2020, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/703114038451896400"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. april 2020, Algorythm"></a>

Den 24. november 2026 spurgte Wakerra specifikt til iOS. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** kendte resultaterne for alle 24 timer, men var usikker på kl. 12.12.<br>24. november 2026, Wakerra <a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814497816715267"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. november 2026, Wakerra"></a><br>24. november 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814960494706730"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 24. november 2026, DarkMatter"></a><br>
Den tidligere prøve fra hi den 1. juli 2018 gjaldt kl. 12.30 og 12.40. De gemte indlæg fra Discord og Steam bekræfter ikke en prøve på iOS kl. 12.12.<br>1. juli 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463068304123232256"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, hi"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>iphonestrings8.PNG</code> <a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>Alle 24 rækker i lokal tidsorden<br>Original af en deltager uden navn<br>1. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>firefox_<wbr>2018-06-30_<wbr>22-13-17.png</code> <a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>De 15 forskellige rækker i grupper af fem<br>Original af en deltager uden navn<br>1. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Discord-indlæg uden navn"></a> |
| <code>materials/<wbr>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/sheets.txt"></a><br>Det lokale timetal og 25 ark pr. linje<br>Genskabt til kortet efter en deltager uden navn<br>2. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 2. juli 2018, Discord-indlæg uden navn"></a> |
| <code>scripts/<wbr>sheets_<wbr>to_<wbr>letters.py</code> <a href="scripts/sheets_to_letters.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/sheets_to_letters.py"></a><br>Sortér arkene efter time, og læs bogstaverne<br>Genskabt til kortet efter Dodo0303, thingy, en deltager uden navn og Pitch Bright<br>1. juli 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, Pitch Bright"></a> |
| <code>result/<wbr>1_<wbr>hours.png</code> <a href="result/1_hours.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_hours.png"></a><br>Tre timer i træk<br>Resultat af `scripts/sheets_to_letters.py` |
| <code>result/<wbr>2_<wbr>fives.png</code> <a href="result/2_fives.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_fives.png"></a><br>De fem rækker i bogstavet M<br>Resultat af `scripts/sheets_to_letters.py` |
| <code>result/<wbr>3_<wbr>message.png</code> <a href="result/3_message.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_message.png"></a><br>Alle 24 bogstaver med klokkeslæt<br>Resultat af `scripts/sheets_to_letters.py` |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>hi_<wbr>multiple_<wbr>probes_<wbr>dispatched_<wbr>printer_<wbr>response.png</code> <a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>Udskriften fra hjemmesiden<br>Original · 1. juli 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 1. juli 2018, hi"></a> |
| <code>result/<wbr>members/<wbr>2018-07-10_<wbr>deleted-account_<wbr>iOS.PNG</code> <a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>Spillernes tegning af bogstavet M<br>Original af en deltager uden navn<br>10. juli 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 10. juli 2018, Discord-indlæg uden navn"></a> |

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
| **iPhone Morse** 30. juni 2018, AsinoEsel <a href="https://www.youtube.com/watch?v=xgGshg7gyjE"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 30. juni 2018, AsinoEsel"></a><br>Spillerne delte denne optagelse af printeren den 30. juni. |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · INSIDE - PRINTER SECRET"></a><br>AsinoEsel og andre spillere samlede rækkerne og løsningen. |
| **De 24 rækker med nuller og ettaller** <a href="https://pastebin.com/RT0puPD4"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · De 24 rækker med nuller og ettaller"></a><br>Kopien svarer til rækkerne fra 1. juli. Navnet på forfatteren mangler. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
