<div align="center">

# Sådan danner 25 ark fra printeren på iOS ét bogstav

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I INSIDE på iOS udskriver printeren både ark med en sort firkant og blanke ark.
Tegn et bogstav for hver time i døgnet, og læs beskeden.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=ios-printer-24-strings)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at læse arkene på

</div>

**I hånden.** Brug [sheets.txt](materials/sheets.txt), ternet papir og en blyant. Du kan også bruge et regneark med kvadratiske celler.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i `06-ios-printer-letters`, og kør begge kommandoer.

    python -m pip install Pillow
    python scripts/sheets_to_letters.py

Sammenlign filerne i `out` med [resultaterne](result).
Scriptet virker uden netforbindelse.

<div align="center">

## Det har du fra starten

</div>

Den 30. juni 2018 beskrev <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** printeren på iPhone ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462627107491807235)) og delte en optagelse ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462629083038089226)).
Et resumé uden navn skelnede mellem sorte firkanter og blanke ark ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/462638288755490837)).

Hver linje i `sheets.txt` begynder med timetallet på enheden. De 25 cifre efter mellemrummet svarer til arkene. `1` betyder en sort firkant, og `0` betyder et blankt ark.
Timetallene stammer fra en tabel uden navn fra 2. juli 2018 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090)). Cifrene svarer til en liste uden navn fra 1. juli ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462800231944159233)).

<div align="center">

## Trin for trin

</div>

### 1. Sortér linjerne efter lokal tid

Den 30. juni 2018 sammenlignede <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** ti optagelser. De første ni var ens ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462756934102286340)). Den tiende var anderledes ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462756953719046145)) og faldt lige ved timeskiftet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462757035574820894)).
Den 1. juli så Dodo0303 den gamle linje kl. 01.59 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462769304471863327)) og en ny efter kl. 02.00 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462769723248214047)).
**thingy** foreslog at stille uret ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462771310418853899)). Dodo0303 stillede det til 03.00 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462773104742236161)) og fik endnu en ny linje ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462773676572409866)).

Et indlæg uden navn viste [alle 24 timer](materials/members/2018-07-01_deleted-account_iphonestrings8.PNG) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093)). Læs timetallet efter `rec` til højre. På billedet er `201` fra kl. 00. Den 2. juli stod `201` for kl. 02.

1. Flyt de sidste to linjer i `sheets.txt`, `00` og `01`, op foran `02`. Behold rækkefølgen.
2. Kontrollér, at timerne går fra `00` til `23`. Behold gentagelserne. Timerne `02` og `06` har de samme 25 ark.

`sheets_to_letters.py` sorterer timerne og viser de tre rækker fra forsøget med uret.

<p align="center">
<img src="result/1_hours.png" width="680" alt="For hver af timerne 01, 02 og 03 er der en ny række med 25 ark.">
</p>

### 2. Lav et kvadrat af fem grupper

Den 1. juli 2018 viste et indlæg uden navn [15 forskellige linjer i grupper af fem](materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714)). De øvrige ni var gentagelser ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462798547436306438)).
Samme morgen antydede <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** svaret med ordene “we need to dispatch multiple probes” ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462926878567825419)).
Senere samme dag delte hi endnu en optagelse ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/463111342816100353)). <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** bekræftede, at det lokale klokkeslæt afgjorde rækken ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/463111581035921415)).

Pitch Bright delte bogstaverne den 1. juli ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938)). Forklaringen kom den 2. juli efter UTC. Den viste den første linje ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146169409732629)) fordelt på fem rækker ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146360267603968)).

1. Tag de 25 cifre efter `00`. Del dem fra venstre i `10001 11011 10101 10001 10001`.
2. Sæt hver gruppe i sin række i et kvadrat på 5 × 5 felter. Begynd øverst til venstre. Skriv hver række fra venstre mod højre.
3. Farv felterne med `1` sorte. Lad felterne med `0` stå tomme. De sorte felter danner et `M` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146723016048650)).

Scriptet tegner det samme kvadrat. I terminalen viser `#` et sort felt og `.` et tomt felt.

<p align="center">
<img src="result/2_fives.png" width="630" alt="Rækken for time 00 er delt i fem grupper. De sorte felter danner et M.">
</p>

### 3. Læs alle 24 bogstaver

Den 1. juli 2018 satte <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** et bogstav ud for hver linje ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938)). Tre minutter senere delte hi [udskriften fra hjemmesiden](result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) for svaret uden mellemrum ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578)).

1. Gentag trin 2 for timerne `01` til `23`. Læs de sorte felter. De første tre kvadrater giver `M U L`.
2. Sammenlign `08` og `09`. Ved `09` har både fjerde og femte række et ekstra sort felt yderst til højre. Det gør `P` til `R`.
3. Læs timerne fra `00` til `23`. Skriv ordene `MULTIPLE PROBES DISPATCHED` uden mellemrum.

Scriptet tegner alle 24 kvadrater. Det bruger de 15 forskellige bogstavformer i tabellen fra Pitch Bright til at kontrollere `MULTIPLEPROBESDISPATCHED`.

<p align="center">
<img src="result/3_message.png" width="790" alt="Timetallet står over hvert kvadrat og bogstavet under det. De tre rækker viser MULTIPLE PROBES DISPATCHED.">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 14. december 2018 rettede skyfox en afskrift med 23 ark. Alle 25 ark gav bogstavet `D` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/522956514420588546)).

<div align="center">

## Senere undersøgelser

</div>

Den 2. juli 2018 satte **Sean** svaret i forbindelse med to nye statussider, `005` og `006` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/463196213899034634)).
Den 4. juli beskrev <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** forsøget. Hentydningen i chatten ændrede ikke loggen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463958329429983232)). Loggen ændrede sig, så snart Pitch Bright skrev svaret på siden ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463958455171153920)).
Den 10. juli viste et indlæg uden navn [hvordan M dannes](result/members/2018-07-10_deleted-account_iOS.PNG) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588)).

<div align="center">

## Åbne spørgsmål

</div>

Den 10. januar 2020 spurgte <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**, om nogen havde stået ved printeren kl. 12.12 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/665044496039280645)). Den 24. april skrev <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm**, at printeren ikke reagerede kl. 12.12. Platformen var ikke angivet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/703114038451896400)).

Den 24. november 2026 spurgte Wakerra specifikt til iOS ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1574814497816715267)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** kendte resultaterne for alle 24 timer, men var usikker på kl. 12.12 ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1574814960494706730)).
Den tidligere prøve fra hi den 1. juli 2018 gjaldt kl. 12.30 og 12.40 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463068304123232256)). De gemte indlæg fra Discord og Steam bekræfter ikke en prøve på iOS kl. 12.12.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/members/2018-07-01_deleted-account_iphonestrings8.PNG](materials/members/2018-07-01_deleted-account_iphonestrings8.PNG) | Alle 24 rækker i lokal tidsorden | Original af en deltager uden navn, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093) |
| [materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png](materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png) | De 15 forskellige rækker i grupper af fem | Original af en deltager uden navn, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714) |
| [materials/sheets.txt](materials/sheets.txt) | Det lokale timetal og 25 ark pr. linje | Genskabt til kortet efter en deltager uden navn, [den 2. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090) |
| [scripts/sheets_to_letters.py](scripts/sheets_to_letters.py) | Sortér arkene efter time, og læs bogstaverne | Genskabt til kortet efter Dodo0303, thingy, en deltager uden navn og Pitch Bright, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938) |
| [result/1_hours.png](result/1_hours.png) | Tre timer i træk | Resultat af `scripts/sheets_to_letters.py` |
| [result/2_fives.png](result/2_fives.png) | De fem rækker i bogstavet M | Resultat af `scripts/sheets_to_letters.py` |
| [result/3_message.png](result/3_message.png) | Alle 24 bogstaver med klokkeslæt | Resultat af `scripts/sheets_to_letters.py` |
| [result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png](result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) | Udskriften fra hjemmesiden | Original af hi, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578) |
| [result/members/2018-07-10_deleted-account_iOS.PNG](result/members/2018-07-10_deleted-account_iOS.PNG) | Spillernes tegning af bogstavet M | Original af en deltager uden navn, [den 10. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588) |

</div>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [iPhone Morse](https://www.youtube.com/watch?v=xgGshg7gyjE) | AsinoEsel | Spillerne delte denne optagelse af printeren den 30. juni. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | AsinoEsel og andre spillere samlede rækkerne og løsningen. |
| [De 24 rækker med nuller og ettaller](https://pastebin.com/RT0puPD4) |  | Kopien svarer til rækkerne fra 1. juli. Navnet på forfatteren mangler. |

</div>

<!-- /links -->
