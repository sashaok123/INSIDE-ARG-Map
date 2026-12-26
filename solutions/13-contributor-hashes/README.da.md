<div align="center">

# Navnene på listen over bidragydere

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

Listen over bidragydere ændrede sig i april 2019. Se, hvilke linjer der går igen, og hvornår procenttallene ændrede sig. Kortet angiver offentlige navne til 115 af 118 forskellige linjer. Linje 87, 89 og 102 har endnu ingen offentliggjorte navne.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=address-inside-saf-dat-col)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Hent hver tekstfil som én kolonne med tekst i et regneark. Vælg tabulator som skilletegn i `published_pairs.txt`.

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `13-contributor-hashes`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/verify_register.py

Sammenlign `out` med [facit](result). Kontrollér tallene i `counts.txt`. Programmet tjekker kun de par, der allerede står på kortet.

<div align="center">

## Det har du fra starten

</div>

Den 14. april 2019 fandt <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** listen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567024560701177877)). En henvisning i `saf_dat_col` viste vej ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776)). De tre uddrag bevarer rækkefølgen af linjerne med 64 tegn. Linjerne med `loss` angiver procenttallene for sig.

<div align="center">

## Trin for trin

</div>

### 1. Tæl linjerne

Den 14. april 2019 talte **thingy** 117 linjer ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322)). Spring `loss` over, og tæl linjerne i hvert ark. Kopiér kolonnen, og vælg Data → Fjern dubletter i kopien. Programmet viser gentagelser med gråt. Den første kopi har 102 forskellige linjer. De to andre har hver 118.

<p align="center">
<img src="result/1_counts.png" width="760" alt="Linjer med og uden gentagelser">
</p>

### 2. Sammenlign de offentliggjorte par

Den 14. april 2019 genkendte **Sean** linjerne som SHA-256-kontrolsummer af navne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567045437656268840)). Samme dag meldte **thingy** om 74 fund ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322)). Den 15. april genkendte thescentofpaper sit eget navn ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/567355712741834764)).

Brug Søg til at finde første felt i hvert offentliggjort par i arket fra den 16. april. Programmet tjekker kontrolsummen for hvert navn i parrene. Grøn viser de 115 bekræftede par. Tre linjer har intet par i denne tabel.

<p align="center">
<img src="result/2_records.png" width="760" alt="Offentliggjorte par med grønt">
</p>

### 3. Sammenlign procenttallene

Den 17. april 2019 meldte <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** om en ændring ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568074633106948106)). HellyOne så 100 % ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568077988982161471)). Den 22. april 2020 viste <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** de to versioner side om side ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573)). Sammenlign den 16. april ([Link](https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html)) med den 19. april ([Link](https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html)). Programmet tjekker alle 133 linjer i rækkefølge. Kun de 12 tal for tab er forskellige i uddragene. Orange viser de ældre tal.

<p align="center">
<img src="result/3_loss.png" width="760" alt="Den 16. og 19. april">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 21. april 2020 foreslog Twinysam, at den anden kopi havde fået et ekstra navn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702226774704259144)). Ingen linjer med kontrolsummer ændrede sig fra den 16. til den 19. april. Den 29. maj 2022 talte **4987372** stadig fem linjer uden navne ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/980493729146232892)).

<div align="center">

## Åbne spørgsmål

</div>

Hvorfor er der to versioner? Det spurgte <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** om den 21. april 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702226635151114262)). Datoerne i trin 3 viser, at kopien med 100 % kom sidst. Indlæggene forklarer ikke ændringen. Den 22. april spurgte <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib**, hvor stien kom fra ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702459679451906141)). <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** havde vist henvisningen den 14. april 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776)).

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 11 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/register_20190414.txt](materials/register_20190414.txt) | Uddrag fra den 14. april | Genskabt til kortet efter Internet Archive, [den 14. april 2019](https://web.archive.org/web/20190414164226id_/http://terminal41.link/dat/breach_contribution_reg.html) |
| [materials/register_20190416.txt](materials/register_20190416.txt) | Uddrag fra den 16. april | Genskabt til kortet efter Internet Archive, [den 16. april 2019](https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html) |
| [materials/register_20190419.txt](materials/register_20190419.txt) | Uddrag fra den 19. april | Genskabt til kortet efter Internet Archive, [den 19. april 2019](https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html) |
| [materials/published_pairs.txt](materials/published_pairs.txt) | Offentlige par fra kortet | Lavet til kortet |
| [scripts/verify_register.py](scripts/verify_register.py) | Kontrollér listen | Lavet til kortet |
| [result/1_counts.png](result/1_counts.png) | Linjer med og uden gentagelser | Resultat af `scripts/verify_register.py` |
| [result/2_records.png](result/2_records.png) | Offentliggjorte par med grønt | Resultat af `scripts/verify_register.py` |
| [result/3_loss.png](result/3_loss.png) | Den 16. og 19. april | Resultat af `scripts/verify_register.py` |
| [result/counts.txt](result/counts.txt) | Antal og procenttal | Resultat af `scripts/verify_register.py` |
| [result/members/2020-04-21_Panda_register.png](result/members/2020-04-21_Panda_register.png) | Billedet BACKUP | Original af Panda, [den 21. april 2020](https://discord.com/channels/460626942190813184/461275582970462209/702226669120782407) |
| [result/members/2020-04-22_Bob_blib_comparison.png](result/members/2020-04-22_Bob_blib_comparison.png) | To versioner sammen | Original af Bob_blib, [den 22. april 2020](https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573) |

</div>

</details>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->



<!-- /links -->
