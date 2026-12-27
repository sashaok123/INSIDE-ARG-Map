<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# De to svar i nuller og ettaller

</div>

I juni 2018 fik spillere mails fra Anthony T. Setrinamairé. Otte cifre svarer til ét tegn. Kun sidste linje skifter i de to svar.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=two-emails-anthony-t-setrinamaire"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Åbn de gemte bit, og brug en ASCII-tabel med tegnnumre.<br><code>input_<wbr>bits.txt</code> <a href="materials/input_bits.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · de gemte bit · materials/input_bits.txt"></a>

**Med Python 3.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a><br>Åbn PowerShell i `04-binary-emails`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/binary_to_text.py

Sammenlign `out` med facit. Scriptet læser kun lokale filer. Det genskaber den anden række bit ud fra teksten i chatten.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 4. juni 2018 skrev <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar for TranceFormation">&nbsp;**TranceFormation** om en printerknap. Samme dag viste chimera201 et billede af en mail. Den 6. maj 2022 delte <img src="../../media/faces/f84354b428b2100c.avif" width="20" height="20" align="absmiddle" alt="Avatar for otanim">&nbsp;**otanim** en kopi fra TranceFormation. Her er kun grupperne på otte bit og det lille printerbillede uden metadata.<br>4. juni 2018, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956071756"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, TranceFormation"></a><br>4. juni 2018, chimera201 <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956131861"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, chimera201"></a><br>6. maj 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. maj 2022, otanim"></a><br>6. maj 2022, otanim · <code>2022-05-06_<wbr>otanim_<wbr>printer.jpg</code> <a href="materials/members/2022-05-06_otanim_printer.jpg"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · det lille printerbillede · materials/members/2022-05-06_otanim_printer.jpg"></a><br>6. maj 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. maj 2022, otanim"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Læs første bogstav

Den 4. juni 2018 læste **MASTAN** billedet og delte et program. Skriv `128 64 32 16 8 4 2 1` over `01100111`. Læg tallene over ettallerne sammen. Scriptet får 103, et lille g i ASCII.<br>4. juni 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, MASTAN"></a><br>4. juni 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, MASTAN"></a>

<p align="center">
<img src="result/1_byte.png" width="760" alt="De fem ettaller i 01100111 giver 103">
</p>

### 2. Læs ti linjer

Gentag for alle 228 grupper. Filen viser 23 grupper ad gangen. Skift kun linje ved koderne 13 og 10 i træk. Kode 32 er et mellemrum, 47 en skråstreg og 95 en understregning. Sammenlign <code>input.txt</code> med svaret fra **MASTAN** den 4. juni.<br><code>input.txt</code> <a href="result/input.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · input.txt · result/input.txt"></a><br>4. juni 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956308450"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, MASTAN"></a>

<p align="center">
<img src="result/2_message.png" width="760" alt="Der står rejected i linje syv">
</p>

### 3. Sammenlign de sidste linjer

Den 4. juni fik **MASTAN** svaret `overload`. Den 29. juni delte **AsinoEsel** den tekst og `comms handle input`. Sammenlign linje 10. I den anden tekst indsætter scriptet 13 og 10 mellem linjerne og skriver otte bit pr. tegn.<br>4. juni 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956287955"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, MASTAN"></a><br>29. juni 2018, AsinoEsel · <code>2018-06-29_<wbr>AsinoEsel_<wbr>overload.txt</code> <a href="materials/members/2018-06-29_AsinoEsel_overload.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · den tekst · materials/members/2018-06-29_AsinoEsel_overload.txt"></a><br>29. juni 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 29. juni 2018, Discord-indlæg uden navn"></a><br>29. juni 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320860863397888"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 29. juni 2018, Discord-indlæg uden navn"></a>

<p align="center">
<img src="result/3_reasons.png" width="760" alt="To grunde under samme overskrift">
</p>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

Den 4. juni 2018 mistede **MASTAN** bogstaver ved aflæsningen af billedet. Der stod `gatway` i det første forsøg. De gemte bit giver `gateway`.<br>4. juni 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, MASTAN"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Gav to forespørgsler svaret `overload`? Det spurgte **AsinoEsel** om den 4. juni 2018. Den 27. august beskrev Mat en grænse for gentagne forespørgsler på siden. Det forklarer ikke valget af svar i mailen. Den 4. juni nævnte **khbat** også et billede på 7,3 kB. Her er kun det lille billede.<br>4. juni 2018, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956542067"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, AsinoEsel"></a><br>27. august 2018, Mat <a href="https://discord.com/channels/460626942190813184/461275582970462209/483566936471371808"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. august 2018, Mat"></a><br>4. juni 2018, khbat <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956529660"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, khbat"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>input_<wbr>bits.txt</code> <a href="materials/input_bits.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/input_bits.txt"></a><br>De 228 grupper fra den gemte mail<br>Genskabt til kortet efter TranceFormation og otanim<br>6. maj 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. maj 2022, otanim"></a> |
| <code>materials/<wbr>members/<wbr>2018-06-29_<wbr>AsinoEsel_<wbr>overload.txt</code> <a href="materials/members/2018-06-29_AsinoEsel_overload.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/members/2018-06-29_AsinoEsel_overload.txt"></a><br>De ti linjer med overload til sidst<br>Original af AsinoEsel<br>29. juni 2018, Discord-indlæg uden navn <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 29. juni 2018, Discord-indlæg uden navn"></a> |
| <code>materials/<wbr>members/<wbr>2022-05-06_<wbr>otanim_<wbr>printer.jpg</code> <a href="materials/members/2022-05-06_otanim_printer.jpg"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · materials/members/2022-05-06_otanim_printer.jpg"></a><br>Printeren på 29 gange 29 billedpunkter<br>Original · 6. maj 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 6. maj 2022, otanim"></a> |
| <code>scripts/<wbr>binary_<wbr>to_<wbr>text.py</code> <a href="scripts/binary_to_text.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/binary_to_text.py"></a><br>Læs ASCII, og sammenlign begge svar<br>Genskabt til kortet efter MASTAN<br>4. juni 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 4. juni 2018, MASTAN"></a> |
| <code>result/<wbr>1_<wbr>byte.png</code> <a href="result/1_byte.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_byte.png"></a><br>De fem ettaller i 01100111 giver 103<br>Resultat af `scripts/binary_to_text.py` |
| <code>result/<wbr>2_<wbr>message.png</code> <a href="result/2_message.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_message.png"></a><br>Der står rejected i linje syv<br>Resultat af `scripts/binary_to_text.py` |
| <code>result/<wbr>3_<wbr>reasons.png</code> <a href="result/3_reasons.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_reasons.png"></a><br>To grunde under samme overskrift<br>Resultat af `scripts/binary_to_text.py` |
| <code>result/<wbr>input.txt</code> <a href="result/input.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/input.txt"></a><br>Den læste tekst fra mailen<br>Resultat af `scripts/binary_to_text.py` |
| <code>result/<wbr>overload_<wbr>rebuilt.txt</code> <a href="result/overload_rebuilt.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/overload_rebuilt.txt"></a><br>Genskabte bit til teksten med overload<br>Resultat af `scripts/binary_to_text.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **C++ Shell** · MASTAN <a href="http://cpp.sh/9uxv3"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · C++ Shell"></a><br>Link til programmet i indlægget fra 4. juni 2018 |
| **Ideone** · MASTAN <a href="https://ideone.com/WwzyHl"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · Ideone"></a><br>Link til programmet i indlægget fra 4. juni 2018 |
| **RapidTables** <a href="https://www.rapidtables.com/convert/number/binary-to-ascii.html"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · RapidTables"></a><br>Tjek tegnene i ASCII-tabellen |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
