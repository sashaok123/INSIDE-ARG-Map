<div align="center">

# Sådan læser du de farvede striber på to udskrifter

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

Playdeads hjemmeside gav en ny udskrift for hvert godkendt kodeord. På de første to billeder er der en tynd stribe med røde, grønne og blå felter. Læs felterne, og se, hvad der ændrede sig.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=coloured-strip-first-printer-picture)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at læse striberne på

</div>

**I hånden.** Brug GIMP, papir og [ASCII-tabellen](materials/ascii.txt). I ASCII har hvert tegn et nummer. Tabellen viser hvert nummer med otte binære cifre.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i `08-printout-colour-strips`, og kør begge kommandoer.

    python -m pip install Pillow
    python scripts/strip_to_text.py

Sammenlign filerne i `out` med [resultaterne](result).
Scriptet virker uden netforbindelse.

<div align="center">

## Det har du fra starten

</div>

Den 1. juli 2018 delte <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** [arket](materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png) uden billedtekst ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708)). Fire timer senere viste hi [svaret](../06-ios-printer-letters/result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) på `MULTIPLEPROBESDISPATCHED` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578)).
Brug [index.png](materials/members/2018-07-03_TranceFormation_index.png) og [secret2.png](materials/members/2018-07-07_Sean_secret2.png) i fuld størrelse. Begge er på 2222 × 2222 pixel. Tæl `x` mod højre og `y` nedad fra `0,0` øverst til venstre.

<div align="center">

## Trin for trin

</div>

### 1. Find de to rækker på det første ark

Den 2. juli 2018 fik <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** øje på farvede pixel ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463435654169362481)). `___mh___.` sammenlignede [øverste og nederste række](materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948)).
Den 3. juli talte `___mh___.` et rødt felt på hver niende plads ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463543891572948996)) og delte [67 grupper](materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892)). Senere delte TranceFormation hele billedet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560)).

Tegningen viser starten på hver række. `B` betyder blå, `G` grøn og `R` rød. Det første røde felt i nederste række afslutter den sidste gruppe ovenover.

1. Åbn `index.png` i GIMP med Ctrl+O. Sæt zoom nederst til 1600 %. Aflæs markørens koordinater nederst til venstre.
2. Læs langs `y=160` fra `x=925` til `1744`. Skriv de otte felter mellem de røde skel ned. Hvert felt er omtrent to pixel bredt. Del brede ensfarvede felter i lige store dele.
3. Fortsæt efter 41 grupper langs `y=166` fra `x=925` til `1445`. Spring det første røde skel over, og læs 26 grupper. Stop efter det ottende felt i gruppe 67.

`strip_to_text.py` finder røde felter med faste mellemrum og aflæser midten af felterne imellem dem. [groups.txt](result/groups.txt) viser det første aflæste punkt i hver gruppe.

<p align="center">
<img src="result/1_rows.png" width="730" alt="Øverste række begynder med blå, nederste med et rødt skel. Begge udsnit begynder ved x=924.">
</p>

### 2. Læs otte felter som ét tegn

Den 3. juli 2018 skrev `___mh___.`, at blå betød 1 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685149889003530)). I de offentliggjorte cifre var det omvendt ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685169346510868)). Rød adskilte grupperne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195)).

1. Skriv `BGGGBGGG` for de første otte felter. Udelad det røde skel.
2. Skriv `1` for grøn og `0` for blå. Find `01110111` i ASCII-tabellen. Det giver 119, et lille `w`.
3. Læs resten af grupperne i rækkefølge. Behold `00100000` som mellemrum og `01111100` som `|`.

Scriptet prøver begge muligheder. Grøn som 1 giver 67 læsbare ASCII-tegn. Blå som 1 giver ingen.

<p align="center">
<img src="result/2_bits.png" width="740" alt="Blå og grøn giver 01110111. Rød skiller det første tegn fra det næste.">
</p>

### 3. Find det manglende bogstav

Den 3. juli 2018 bemærkede <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** `warnng` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463814741366931456)) i [de 66 grupper](materials/members/2018-07-03_mechler_bits.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450)). I et svar uden navn stod der, at `i` var fundet ved at tælle bagfra ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463816457848094720)). Den 4. juli delte **Sean** hele teksten med grøn som 1 ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/463905599877283852)).

Tæl tre grupper fra højre i den nederste række. Gruppe 65 er `01101001`, altså `i`. Sammenlign også gruppe 39 og 40. Parenteserne `[]` står lige efter hinanden. Scriptet sammenligner alle 67 grupper med den oprindelige farvetabel.

`warning |factor 1 security passed| - |[] factors remaining| warning`

<p align="center">
<img src="result/3_warning.png" width="655" alt="Gruppe 39 og 40 er parenteser. Gruppe 65 giver det manglende i i warning.">
</p>

### 4. Læs den anden udskrift

Den 7. juli 2018 beskrev **Sean**, hvordan `NEWPLANETDISCOVERED` fulgte efter det første kodeord ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614)), og delte det andet ark ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624)). Sean brugte samme metode ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262973590437898)), læste `factod` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263105669201921)) og foreslog `r` som sidste bogstav ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263128850989067)).

1. Åbn `secret2.png` ved 1600 %. Læs den ene række ved `y=298` fra `x=328` til `1748`. Der er 70 røde skel og 71 grupper.
2. Prøv begge muligheder på `GBBBGBBB`. Blå som `1` og grøn som `0` giver samme `w` som før.
3. Læs gruppe 15 som `01110010`, et `r`. Brug de samme værdier for farverne i hele rækken.

Kun blå som 1 giver scriptet 71 læsbare tegn.

`warning |factor 2 security passed| | [error] factors remaining| warning`

<p align="center">
<img src="result/4_second.png" width="740" alt="Farverne for 1 og 0 har byttet plads. Første tegn er w og det femtende er r.">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 2. juli 2018 overvejede `___mh___.`, om rød over grøn markerede start eller slutning ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948)). Optællingen den 3. juli viste, at rød skilte tegnene ad ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195)).

<div align="center">

## Senere undersøgelser

</div>

Den 13. april 2019 skrev <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** farverne fra den anden stribe ned ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702945102725140)) med grøn som 0 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702920830287895)) og blå som 1 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702933387903001)). **thingy** læste `factor 2` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297)).

<div align="center">

## Åbne spørgsmål

</div>

Den 3. juli 2018 spurgte `___mh___.`, om der skulle stå et tal mellem parenteserne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463731645892263946)). Den 13. april 2019 fandt **thingy** de samme tomme parenteser på [det første ark](result/members/2019-04-13_thingy_first_unknown.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841)).

Den 13. april 2019 spurgte <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**, om `MULTIPLEPROBESDISPATCHED` altid gav samme udskrift ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566703670381510656)). thingy prøvede det ord, `LIFEDETECTED` og `NEWPLANETDISCOVERED`. Alle tre gav det første ark, når de stod først ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841)). Begge de resterende ord gav [det andet ark](result/members/2019-04-13_thingy_second_unknown.png) som nummer to ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946)).
De gemte indlæg fra Discord og Steam forklarer ikke, hvorfor farverne bytter plads.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 15 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png](materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png) | Det første billede af arket | Original af Pitch Bright, [den 1. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708) |
| [materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png](materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png) | Et nærbillede af de to rækker | Original af ___mh___., [den 2. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948) |
| [materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt](materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt) | De 67 grupper som RTF-kildetekst | Original af ___mh___., [den 3. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892) |
| [materials/members/2018-07-03_TranceFormation_index.png](materials/members/2018-07-03_TranceFormation_index.png) | Første udskrift i 2222 × 2222 | Original af TranceFormation, [den 3. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560) |
| [materials/members/2018-07-03_mechler_bits.txt](materials/members/2018-07-03_mechler_bits.txt) | De 66 grupper, hvor ét bogstav mangler | Original af mechler, [den 3. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450) |
| [materials/members/2018-07-07_Sean_secret2.png](materials/members/2018-07-07_Sean_secret2.png) | Anden udskrift i 2222 × 2222 | Original af Sean, [den 7. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624) |
| [materials/ascii.txt](materials/ascii.txt) | Otte bit, decimaltal og ASCII-tegn | Lavet til kortet |
| [scripts/strip_to_text.py](scripts/strip_to_text.py) | Find striberne, og læs de to beskeder | Genskabt til kortet efter ___mh___., Sean, mechler, Pitch Bright og thingy, [den 13. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297) |
| [result/1_rows.png](result/1_rows.png) | Begyndelsen af begge rækker på det første ark | Resultat af `scripts/strip_to_text.py` |
| [result/2_bits.png](result/2_bits.png) | Otte felter og ét skilletegn | Resultat af `scripts/strip_to_text.py` |
| [result/3_warning.png](result/3_warning.png) | De to parenteser og det manglende bogstav | Resultat af `scripts/strip_to_text.py` |
| [result/4_second.png](result/4_second.png) | Første og femtende tegn på det andet ark | Resultat af `scripts/strip_to_text.py` |
| [result/groups.txt](result/groups.txt) | Koordinater, farver og tekst for alle 138 grupper | Resultat af `scripts/strip_to_text.py` |
| [result/members/2019-04-13_thingy_first_unknown.png](result/members/2019-04-13_thingy_first_unknown.png) | Første kodeord i det senere forsøg | Original af thingy, [den 13. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841) |
| [result/members/2019-04-13_thingy_second_unknown.png](result/members/2019-04-13_thingy_second_unknown.png) | Andet kodeord i det senere forsøg | Original af thingy, [den 13. april 2019](https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946) |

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
| [RapidTables](https://www.rapidtables.com/convert/number/binary-to-ascii.html) | en deltager uden navn | Et indlæg uden navn henviste til denne omregner fra binære tal til ASCII. |
| [Cryptii](https://cryptii.com/) |  | mechler delte siden til inddeling af bit i grupper. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | AsinoEsel og gruppen samlede svarene fra printeren. |
| [Game Detectives](https://wiki.gamedetectives.net/index.php?title=Inside_ARG) | Crash, Sean, Layk og Thingy | Gruppen samlede løsningerne på printergåderne. Ikke testet her (HTTP 403). |

</div>

<!-- /links -->
