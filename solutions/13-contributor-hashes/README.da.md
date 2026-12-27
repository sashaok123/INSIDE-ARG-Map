<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Navnene på listen over bidragydere

</div>

Listen over bidragydere ændrede sig i april 2019. Se, hvilke linjer der går igen, og hvornår procenttallene ændrede sig. Kortet angiver offentlige navne til 115 af 118 forskellige linjer. Linje 87, 89 og 102 har endnu ingen offentliggjorte navne.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=address-inside-saf-dat-col"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Hent hver tekstfil som én kolonne med tekst i et regneark. Vælg tabulator som skilletegn i `published_pairs.txt`.

**Med Python 3.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a><br>Åbn PowerShell i `13-contributor-hashes`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/verify_register.py

Sammenlign `out` med facit. Kontrollér tallene i `counts.txt`. Programmet tjekker kun de par, der allerede står på kortet.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 14. april 2019 fandt <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar for LukeFZ">&nbsp;**LukeFZ** listen. En henvisning i `saf_dat_col` viste vej. De tre uddrag bevarer rækkefølgen af linjerne med 64 tegn. Linjerne med `loss` angiver procenttallene for sig.<br>14. april 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567024560701177877"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, LukeFZ"></a><br>14. april 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, LukeFZ"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Tæl linjerne

Den 14. april 2019 talte **thingy** 117 linjer. Spring `loss` over, og tæl linjerne i hvert ark. Kopiér kolonnen, og vælg Data → Fjern dubletter i kopien. Programmet viser gentagelser med gråt. Den første kopi har 102 forskellige linjer. De to andre har hver 118.<br>14. april 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, thingy"></a>

<p align="center">
<img src="result/1_counts.png" width="760" alt="Linjer med og uden gentagelser">
</p>

### 2. Sammenlign de offentliggjorte par

Den 14. april 2019 genkendte **Sean** linjerne som SHA-256-kontrolsummer af navne. Samme dag meldte **thingy** om 74 fund. Den 15. april genkendte thescentofpaper sit eget navn.<br>14. april 2019, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/567045437656268840"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, Sean"></a><br>14. april 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, thingy"></a><br>15. april 2019, thescentofpaper <a href="https://discord.com/channels/460626942190813184/461275526716194818/567355712741834764"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 15. april 2019, thescentofpaper"></a>

Brug Søg til at finde første felt i hvert offentliggjort par i arket fra den 16. april. Programmet tjekker kontrolsummen for hvert navn i parrene. Grøn viser de 115 bekræftede par. Tre linjer har intet par i denne tabel.

<p align="center">
<img src="result/2_records.png" width="760" alt="Offentliggjorte par med grønt">
</p>

### 3. Sammenlign procenttallene

Den 17. april 2019 meldte <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar for LukeFZ">&nbsp;**LukeFZ** om en ændring. HellyOne så 100 %. Den 22. april 2020 viste <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Avatar for Bob_blib">&nbsp;**Bob_blib** de to versioner side om side. Sammenlign den 16. april med den 19. april. Programmet tjekker alle 133 linjer i rækkefølge. Kun de 12 tal for tab er forskellige i uddragene. Orange viser de ældre tal.<br>17. april 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/568074633106948106"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 17. april 2019, LukeFZ"></a><br>17. april 2019, HellyOne <a href="https://discord.com/channels/460626942190813184/461275582970462209/568077988982161471"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 17. april 2019, HellyOne"></a><br>22. april 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. april 2020, Bob_blib"></a><br>16. april 2019, Internet Archive <a href="https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-da.avif" height="28" alt="Arkiv · Wayback Machine, 16. april 2019, Internet Archive"></a><br>19. april 2019, Internet Archive <a href="https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-da.avif" height="28" alt="Arkiv · Wayback Machine, 19. april 2019, Internet Archive"></a>

<p align="center">
<img src="result/3_loss.png" width="760" alt="Den 16. og 19. april">
</p>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

Den 21. april 2020 foreslog Twinysam, at den anden kopi havde fået et ekstra navn. Ingen linjer med kontrolsummer ændrede sig fra den 16. til den 19. april. Den 29. maj 2022 talte **4987372** stadig fem linjer uden navne.<br>21. april 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226774704259144"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 21. april 2020, twinysam"></a><br>29. maj 2022, 4987372 <a href="https://discord.com/channels/460626942190813184/463106924708233216/980493729146232892"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 29. maj 2022, 4987372"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Hvorfor er der to versioner? Det spurgte <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="Avatar for Panda">&nbsp;**Panda** om den 21. april 2020. Datoerne i trin 3 viser, at kopien med 100 % kom sidst. Indlæggene forklarer ikke ændringen. Den 22. april spurgte <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Avatar for Bob_blib">&nbsp;**Bob_blib**, hvor stien kom fra. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Avatar for LukeFZ">&nbsp;**LukeFZ** havde vist henvisningen den 14. april 2019.<br>21. april 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226635151114262"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 21. april 2020, Panda/Conor"></a><br>22. april 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702459679451906141"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. april 2020, Bob_blib"></a><br>14. april 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 14. april 2019, LukeFZ"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 11 filer</b></summary>

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>register_<wbr>20190414.txt</code> <a href="materials/register_20190414.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/register_20190414.txt"></a><br>Uddrag fra den 14. april<br>Genskabt til kortet efter Internet Archive<br>14. april 2019, Internet Archive <a href="https://web.archive.org/web/20190414164226id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-da.avif" height="28" alt="Arkiv · Wayback Machine, 14. april 2019, Internet Archive"></a> |
| <code>materials/<wbr>register_<wbr>20190416.txt</code> <a href="materials/register_20190416.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/register_20190416.txt"></a><br>Uddrag fra den 16. april<br>Genskabt til kortet efter Internet Archive<br>16. april 2019, Internet Archive <a href="https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-da.avif" height="28" alt="Arkiv · Wayback Machine, 16. april 2019, Internet Archive"></a> |
| <code>materials/<wbr>register_<wbr>20190419.txt</code> <a href="materials/register_20190419.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/register_20190419.txt"></a><br>Uddrag fra den 19. april<br>Genskabt til kortet efter Internet Archive<br>19. april 2019, Internet Archive <a href="https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-da.avif" height="28" alt="Arkiv · Wayback Machine, 19. april 2019, Internet Archive"></a> |
| <code>materials/<wbr>published_<wbr>pairs.txt</code> <a href="materials/published_pairs.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/published_pairs.txt"></a><br>Offentlige par fra kortet<br>Lavet til kortet |
| <code>scripts/<wbr>verify_<wbr>register.py</code> <a href="scripts/verify_register.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/verify_register.py"></a><br>Kontrollér listen<br>Lavet til kortet |
| <code>result/<wbr>1_<wbr>counts.png</code> <a href="result/1_counts.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_counts.png"></a><br>Linjer med og uden gentagelser<br>Resultat af `scripts/verify_register.py` |
| <code>result/<wbr>2_<wbr>records.png</code> <a href="result/2_records.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_records.png"></a><br>Offentliggjorte par med grønt<br>Resultat af `scripts/verify_register.py` |
| <code>result/<wbr>3_<wbr>loss.png</code> <a href="result/3_loss.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_loss.png"></a><br>Den 16. og 19. april<br>Resultat af `scripts/verify_register.py` |
| <code>result/<wbr>counts.txt</code> <a href="result/counts.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/counts.txt"></a><br>Antal og procenttal<br>Resultat af `scripts/verify_register.py` |
| <code>result/<wbr>members/<wbr>2020-04-21_<wbr>Panda_<wbr>register.png</code> <a href="result/members/2020-04-21_Panda_register.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2020-04-21_Panda_register.png"></a><br>Billedet BACKUP<br>Original af Panda<br>21. april 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226669120782407"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 21. april 2020, Panda/Conor"></a> |
| <code>result/<wbr>members/<wbr>2020-04-22_<wbr>Bob_<wbr>blib_<wbr>comparison.png</code> <a href="result/members/2020-04-22_Bob_blib_comparison.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2020-04-22_Bob_blib_comparison.png"></a><br>To versioner sammen<br>Original · 22. april 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 22. april 2020, Bob_blib"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->



<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
