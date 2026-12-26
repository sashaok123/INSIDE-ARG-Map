<div align="center">

# Hvad gemte sig på indlæsningssiderne på terminal41.link?

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

Hver sort side sendte straks browseren videre til den næste.
Find et ord og navnene på to mapper i sidernes gemte kildetekst.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=hidden-text-hidden-page-load-complete)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at læse siderne på

</div>

**I hånden.** Åbn [loading.txt](materials/loading.txt) i en teksteditor. Slå automatisk linjeskift til.

**Med Python 3 og Pillow.** [Hent en enkelt mappe](../README.da.md#one-folder).

Åbn PowerShell i `05-terminal41-hidden-text`, og kør begge kommandoer.

    python -m pip install Pillow
    python scripts/hidden_text.py

Sammenlign filerne i `out` med [resultaterne](result).
Scriptet virker uden netforbindelse.

<div align="center">

## Det har du fra starten

</div>

Den 24. juni 2018 skrev **khbat** siderne ned i den rækkefølge, browseren åbnede dem ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=60#c1727575977537446319)).
Den 25. juni viste <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation**, at `meta` angav næste side ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460644907132911616)).

Filen samler 19 gemte sider fra det arkiv, som <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** delte den 21. april 2020 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503)).
Mellem to sæt `===` står sidens navn. Den sidste side findes i to udgaver.

<div align="center">

## Trin for trin

</div>

### 1. Find de første to brudstykker

Den 25. juni 2018 delte <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** `HI_` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282)) og navnet på siden, der ender på `DONE.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635144144027648)).
To minutter senere delte <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** en længere linje ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635605420998656)) fra `__.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635770575781890)).

Tegningen følger indlæggene. Browseren nåede først til `__.html`.

1. Begynd ved `index.html`. Læs navnet efter `url=`. Gå fra `loadSys/` til `loadSys/index.html`.
2. Følg `_.html` videre til `__.html`. Find `[aux.` mellem `<pre>` og `</pre>`. Kopiér `HIDDE` efter det første `][`.
3. Find `[error:` på samme linje. Kopiér de tre efterfølgende felter i kantede parenteser. Arkivet viser erstatningstegn før dem.
4. Fortsæt til `___________DONE.html`. Kopiér `HI_` efter `][`. Behold understregningstegnet.

`hidden_text.py` følger navnene og gemmer de fulde linjer i [lines.txt](result/lines.txt).

<p align="center">
<img src="result/1_fragments.png" width="660" alt="De to sider viser HI_ og HIDDE. Den lange linje ender på [dirs exp.][dir sys][dir dat].">
</p>

### 2. Find hele ordet

I et indlæg uden navn fra 25. juni 2018 stod der, at der var en tredje linje ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460640493278199810)). Teksten i `<pre>` kom frem, da siden blev genindlæst ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460640761491226624)).
To andre indlæg angav ordet `HIDDEN` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460641931802836994)) og sidens navn `LOAD_COMPLETE.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460644261407490048)).

1. Følg viderestillingerne fra `DONE` til `LOAD_COM-----.html`. Den peger på `LOAD_COMPLETE.html`.
2. Læs kopien med navnet `LOAD_COMPLETE (june 24).html`. Find `[aux.` under de tomme linjer.
3. Sammenlign `[HIDDEN]` med `HI_` og `HIDDE`. I den anden kopi mangler hele linjen.

Scriptet følger hver udgave gennem 18 sider. De første 17 er ens. Tegningen viser, hvor siden førte hen, og hvilken tekst den indeholdt.

<p align="center">
<img src="result/2_last_page.png" width="720" alt="Den ældre side fører til viewgate og indeholder HIDDEN. I kopien med viewgate_002 mangler linjen.">
</p>

### 3. Læs navnene på de to mapper

Den 25. juni 2018 nævnte to indlæg uden navn `/sys/` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650638603190275)) og `/dat/` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650651748139009)).
Begge stier førte tilbage til forsiden ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650755506831361)). Begge sidetitler endte på `aux. dir conf.` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938)).

Find de to felter fra trin 1, hvor der står `dir` i ental. Sæt en skråstreg på hver side af navnene. Sammenlign stierne med [uddragene fra Discord](materials/directories.txt).
Scriptet sammenligner stierne med indlæggene. De to mappers startsider mangler i de gemte filer.

<p align="center">
<img src="result/3_folders.png" width="490" alt="Felterne dir sys og dir dat giver /sys/ og /dat/. Begge titler ender på aux. dir conf.">
</p>

Senere samme dag førte et spor med teksten `/dat/breachlog` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460788959723913216)) til `breachlog.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460789018058031107)) ifølge indlæg uden navn. Et andet nævnte `/sys/printreqstatus.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460790093058277376)).

<div align="center">

## Det virkede ikke

</div>

Et indlæg uden navn den 25. juni 2018 beskrev, at linjen manglede efter skiftet til `viewgate_002` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460937861987041281)).
Den 17. april 2019 fik <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** fejl 403 for begge mapper. Hverken `/exp/` eller `/exp./` gav noget resultat ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568197788634972181)).

<div align="center">

## Senere undersøgelser

</div>

Den 3. juli 2018 delte <img src="../../media/faces/2c7af0588b315636.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ciarán** kildeteksten til to sider ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463766941471866891)). Et indlæg uden navn henviste til den tredje ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463797796156211240)).
Den 21. april 2020 så <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** fillisterne ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049047107731526)). Efter 35 minutter skrev Panda, at listerne var væk ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702057882065043476)).
Panda delte billeder af [listen for /sys/](result/members/2020-04-21_Panda_Index_of__sys.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254)) og listen for `/dat/` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702171863140401212)).

<div align="center">

## Åbne spørgsmål

</div>

Den 14. juli 2026 spurgte ЕropKol, om nogen huskede `all_sys_hibernate` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1526736119369044018)).
På billedet fra <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** står navnet. I de gemte indlæg fra Discord og Steam er der intet svar om mappens indhold.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/loading.txt](materials/loading.txt) | Kildeteksten til 19 gemte sider med begge udgaver af den sidste side | Genskabt til kortet efter Twinysam, [den 21. april 2020](https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503) |
| [materials/directories.txt](materials/directories.txt) | To stier og de to siders fælles titel | Genskabt til kortet efter en deltager uden navn, [den 25. juni 2018](https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938) |
| [scripts/hidden_text.py](scripts/hidden_text.py) | Følg viderestillingerne, og find de skjulte linjer | Genskabt til kortet efter TranceFormation, gsBASE og en deltager uden navn, [den 25. juni 2018](https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282) |
| [result/1_fragments.png](result/1_fragments.png) | De to første brudstykker og slutningen af den lange linje | Resultat af `scripts/hidden_text.py` |
| [result/2_last_page.png](result/2_last_page.png) | De to udgaver af LOAD_COMPLETE | Resultat af `scripts/hidden_text.py` |
| [result/3_folders.png](result/3_folders.png) | Stierne og den sidste del af sidetitlen | Resultat af `scripts/hidden_text.py` |
| [result/lines.txt](result/lines.txt) | Begge forløb og de fulde linjer | Resultat af `scripts/hidden_text.py` |
| [result/members/2020-04-21_Panda_Index_of__sys.png](result/members/2020-04-21_Panda_Index_of__sys.png) | Fillisten for /sys/ | Original af Panda, [den 21. april 2020](https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254) |

</div>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [Arkiv over terminal41.link](https://github.com/twinysam/INSIDE-ARG/tree/master/terminal41.link) | Twinysam | Twinysam gemte kopier af siderne i denne gåde. |
| [To indlæsningssider](https://gist.github.com/ciaran/e9b40b2595a5995e8ca4a2009038f951) | ciarán | ciarán delte kildeteksten med HI_ og HIDDE. |
| [Den tidlige udgave af LOAD_COMPLETE](https://pastebin.com/Ccxe0WTC) | en deltager uden navn | Et indlæg fra 3. juli henviste til teksten før ændringen. |
| [Logbog for terminal41](https://docs.google.com/document/d/1V9TsI8D-NG191aNplbQxnteboUc_TYl0IViFtkwDKWA/edit) |  | Spillerne noterede ændringerne på indlæsningssiderne. |

</div>

<!-- /links -->
