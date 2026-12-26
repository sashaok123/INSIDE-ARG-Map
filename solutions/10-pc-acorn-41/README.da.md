<div align="center">

# Agernet fra printeren på pc

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I INSIDE til pc og PlayStation 4 står der en gammel printer tæt på slutningen af spillet. Den udskriver rækker af prikker, streger og skråstreger. Sat i den rigtige rækkefølge tegner 32 af rækkerne et agern med tallet 41. Sammen med Game of Life giver agernet to ord, LIFE DETECTED ("liv fundet"). Med filerne her kan du selv gå alle trinene igennem.

<p align="center">
<img src="result/3_acorn.png" width="380" alt="Et kvadrat med 32 gange 32 felter. Lyse felter tegner et agern og tallet 41, orange felter ligger hen over den nederste del.">
</p>

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=acorn-number-41)
- [Alle løste gåder, som du selv kan prøve](../README.da.md)

<div align="center">

## To måder at gøre det på

</div>

**I hånden.** Åbn [siden, hvor du kan flytte tegnrækkerne](https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html?lang=da), i en browser, eller brug spillernes filer til GIMP og Photoshop. De ligger i `materials/members`.

**Med scripts.** Du skal bruge Python 3 med numpy og Pillow. [Sådan henter du en enkelt mappe](../README.da.md#one-folder)

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

Scriptene gemmer deres billeder i mappen `out`. Til sidst skriver de, om resultatet er rigtigt. De rigtige billeder ligger i `result`.

<div align="center">

## Det har du fra starten

</div>

[printer_lines.txt](materials/printer_lines.txt) indeholder alle 41 tegnrækker, som printeren udskriver. 32 af dem har 32 tegn, og ni er kortere.

Talhante skrev de første rækker af ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727)) fra en video den 27. juli 2016. Den 18. februar 2017 var listen komplet ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656)): **AsinoEsel** havde optaget printeren i seks timer, og **i_hate_drm** sammenlignede listerne. I juni 2018 fandt **thingy** de samme 41 rækker ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608)) i spillets kode.

<div align="center">

## Trin for trin

</div>

### 1. Rækkerne danner et kvadrat

Den 26. februar 2017, **Sean** og **AsinoEsel**: 32 rækker med 32 tegn i hver ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673)) giver et kvadrat. Så måske er tegnrækkerne linjerne i et billede. Her står de i alfabetisk orden. En skråstreg er lys, en prik er orange, og en streg er mørk. Man kan allerede se dele af en figur, men de hænger ikke sammen.

<p align="center">
<img src="result/1_alphabet.png" width="320" alt="De 32 tegnrækker i alfabetisk orden: to ødelagte halvdele af en figur, den ene over den anden">
</p>

### 2. Skråstregerne ved kanterne viser rækkefølgen

Den 27. februar 2017, <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation**: Man kunne sortere rækkerne i hånden ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852)) efter, hvor skråstregerne står tættest.

Den 8. juli 2018, et medlem, hvis konto er slettet: Præcis halvdelen af rækkerne ender med en skråstreg ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928)).

Den 9. juli 2018, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**: Skråstregerne ved kanterne er fordelt 1:3 og 1:2 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961)). I det færdige billede begynder hver tredje række med en skråstreg (række 1, 4, 7 og så videre), og hver anden ender med en (række 2, 4, 6 og så videre).

- **I browseren:** Tryk på "Sortér efter kanterne" på siden. Derefter bytter en række kun plads med rækker, der har de samme kanter. Træk rækkerne, til figurens omrids fortsætter fra række til række. Teksten under billedet tæller, hvor mange der står rigtigt.
- **I GIMP:** Åbn [filen fra den 8. juli](materials/members/2018-07-08_deleted-account_pc_long2.xcf). Hver tegnrække er et lag, der er én pixel højt. Zoom ind til 800 %, vælg et lag, og flyt det med flytteværktøjet og piletasterne. Nederst er der 8 tomme rækker, hvor du kan lægge tegnrækker til side.
- **I Photoshop:** [mechlers fil](materials/members/2018-07-08_mechler_pc-code-image.psd) har de 32 rækker som lag i gruppen Rows, hver 13 pixels høj. Kolonnerne ligger i den skjulte gruppe Columns.
- **Med scriptet:** `sort_acorn.py` sætter hver tegnrække på en plads, der passer til dens kanter, og lægger rækker med ens skråstreger ved siden af hinanden. Det er kun en kladde: 18 af de 32 rækker står rigtigt, og resten skal flyttes efter øjemål.

<p align="center">
<img src="result/2_draft.png" width="320" alt="Scriptets kladde: Man kan se agernets hat og omrids, men nogle rækker står forkert">
</p>

Spillerne lagde tegnrækkerne i hånden. Den 9. juli 2018 viste Neuralzen et billede med skiftevis den ene og den anden slags tegnrække fra pc-versionen. Udkastet til scriptet viser én mulig metode.

### 3. Billedet kommer frem

Alt sammen den 9. juli 2018:

1. **Neuralzen** delte det første billede ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297)), som endnu stod [på hovedet](result/members/2018-07-09_Neuralzen_pc_codes_object.jpg).
2. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** havde allerede et lignende billede og havde tænkt på et agern ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560)), men var i tvivl.
3. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** byttede om på nogle rækker og læste tallet 71 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970)). Så kom hele billedet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076)), den rigtige vej op.
4. <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ftsh** læste tallet som 41 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824)).
5. <img src="../../media/faces/00f35bad06403746.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**redclover** delte rækkefølgen som tekst ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532)). Begge scripts her læser den fil.

Den 9. juli 2018 skrev ftsh, at kun én af cirka tusind rækkefølger gav en hel figur ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520)). På agernet ses 103 orange prikker. Den 10. juni 2021 viste 4987372, hvordan man kan tyde dem med Game of Life.

### 4. Ordet bliver gættet

Den 13. april 2019 havde printerne på andre platforme allerede givet NEW PLANET DISCOVERED og MULTIPLE PROBES DISPATCHED. **thingy** tænkte, at der manglede et tegn på liv ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616)) mellem de to. Ti minutter senere skrev **MKL** LIFEDETECTED på playdead.com, og hjemmesiden godtog det ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556)). Hvordan agernet fører til ordet, vidste ingen endnu.

### 5. Agernet er et mønster i Game of Life

Den 10. juni 2021, **4987372**: Conways Game of Life har et startmønster, der hedder Acorn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892)), altså agern, og 41 er antallet af trin.

Game of Life er et gitter af celler. I hvert trin overlever en levende celle med to eller tre levende naboer, og en tom celle med præcis tre bliver levende. Alle andre er tomme efter trinnet.

- **I browseren:** Åbn [playgameoflife.com](https://playgameoflife.com/lexicon/acorn), og tryk på NEXT, til tælleren viser 41.
- **Med scriptet:** `life_41.py` tager de 41 trin. Så er 102 celler levende, i et felt på 15 rækker og 30 kolonner.

<p align="center">
<img src="result/4_step_41.png" width="320" alt="Mønsterets 41. trin: 102 blå celler i den nederste halvdel af kvadratet">
</p>

### 6. Prikkerne skriver LIFE DETECTED

Samme dag lagde **4987372** det 41. trin oven på agernet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384)). Mønsterets øverste venstre hjørne ligger i række 17, kolonne 2. Hvordan pladsen blev fundet, er ikke beskrevet. Scriptet prøver alle pladser og tager den, hvor flest celler ligger på prikker: 52. Den næstbedste har 40.

Under mønsteret bytter prikker og streger plads: En prik forsvinder, og en streg bliver til en prik. Skråstregerne bliver stående. Den 25. juni 2021 viste <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** det i billeder ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277)). To timer senere nævnte 4987372 reglen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652)): XOR. En plads får en prik, hvis der var en prik eller en levende celle, men ikke begge dele.

- **I GIMP eller Photoshop:** Læg [4_step_41.png](result/4_step_41.png) som et lag oven på [3_acorn.png](result/3_acorn.png), de er lige store. Gør laget halvt gennemsigtigt. Fjern hver prik, der ligger under en blå celle, og mal en prik, hvor der er en streg under en. Lad alle skråstregerne stå. De 90 prikker danner ordene LIFE DETECTED.
- **Med scriptet:** `life_41.py` tegner begge billeder.

<p align="center">
<img src="result/5_both.png" width="320" alt="Trin 41 oven på agernet: Grønne celler ligger på prikker, blå celler ved siden af">
</p>

<p align="center">
<img src="result/6_words.png" width="320" alt="Kun de prikker, der er tilbage: LIFE i øverste linje, DETECTED i nederste">
</p>

<div align="center">

## Det virkede ikke

</div>

- [Morsekode](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530) (TranceFormation, 2017): alt for mange læsninger, og ingen gav mening
- [Alfabetisk orden](https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864) (ftsh, 2018), hver gang med et nyt tegn som det første: Det gav ingenting
- [Rækkerne klippet ud af papir](https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740) og flyttet i hånden (DAD3ANK, 2018): intet sikkert
- ["acorn" som kodeord](https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888) på hjemmesiden (DAD3ANK, 2018): blev ikke godtaget, og det gjorde [acorn41](https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136) og lignende ord heller ikke (ftsh)
- [De 103 prikker](https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320) læst som punktskrift, som morsekode eller talt op (liste af Kil, 2018): ingen tekst
- [Selve billedet af agernet](https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843) som start i Game of Life (Mykonos, 2020): ingenting
- [Trin 41](https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302) blev foreslået af SSSZmeY allerede i april 2019. thingy prøvede det og [så ikke noget interessant](https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626).

[Flere forsøg](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=ways&at=acorn-number-41) står på kortet.

<div align="center">

## Det ved man stadig ikke

</div>

- Gemmer de ni korte tegnrækker fra printeren i pc-versionen på en besked?
- <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ftsh** havde et MATLAB-script ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097)), der sorterer rækkerne, men delte det ikke.
- Flere hjemmesider til at blande eller forskyde rækkerne findes ikke længere, for eksempel den af late night wife alert ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350)). `move_lines.html` er lavet i stedet for dem.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 25 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/printer_lines.txt](materials/printer_lines.txt) | Alle printerens 41 tegnrækker i alfabetisk orden | Genskabt til kortet efter AsinoEsel og i_hate_drm, [den 18. februar 2017](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656) |
| [materials/members/2018-07-08_deleted-account_pc_long2.xcf](materials/members/2018-07-08_deleted-account_pc_long2.xcf) | GIMP-fil: Hver lang tegnrække har sit eget lag | Original af et medlem, hvis konto er slettet, [den 8. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417) |
| [materials/members/2018-07-08_mechler_pc-code-image.psd](materials/members/2018-07-08_mechler_pc-code-image.psd) | Photoshop-fil: de 32 rækker og de 32 kolonner som lag | Original af mechler, [den 8. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523) |
| [materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf](materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf) | GIMP-fil med den første rækkefølge, der viser en genstand | Original af Neuralzen, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144) |
| [materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf](materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf) | GIMP-fil med agernet, rækkefølgen nederst er endnu usikker | Original af LukeFZ, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721) |
| [materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt](materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt) | De 32 tegnrækker i agernets rækkefølge som tekst | Original af redclover, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532) |
| [materials/members/2018-07-09_mechler_pc_codes.xlsx](materials/members/2018-07-09_mechler_pc_codes.xlsx) | Excel-ark til at flytte rundt på tegnrækkerne og tælle | Original af mechler, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553) |
| [materials/members/2018-07-11_LukeFZ_acorn.xcf](materials/members/2018-07-11_LukeFZ_acorn.xcf) | GIMP-fil med alle lange tegnrækker i den rigtige rækkefølge | Original af LukeFZ, [den 11. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955) |
| [materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf](materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf) | GIMP-fil med agernet, hver tegnrække på sit eget lag | Original af et medlem, hvis konto er slettet, [den 11. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003) |
| [scripts/sort_acorn.py](scripts/sort_acorn.py) | Sorterer tegnrækkerne og tegner agernet | Genskabt til kortet efter Neuralzen, Pitch Bright, LukeFZ og redclover, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961) |
| [scripts/life_41.py](scripts/life_41.py) | Kører Acorn i 41 trin og lægger resultatet over agernet | Genskabt til kortet efter 4987372 og Pitch Bright, [den 25. juni 2021](https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652) |
| [tools/move_lines.html](tools/move_lines.html) | Side til at flytte tegnrækkerne i hånden, åbner i enhver browser | Lavet til kortet |
| [result/1_alphabet.png](result/1_alphabet.png) | De 32 lange tegnrækker i alfabetisk orden | Resultat af `scripts/sort_acorn.py` |
| [result/2_draft.png](result/2_draft.png) | Scriptets kladde, 18 tegnrækker på den rigtige plads | Resultat af `scripts/sort_acorn.py` |
| [result/3_acorn.png](result/3_acorn.png) | Agernet med tallet 41 | Resultat af `scripts/sort_acorn.py` |
| [result/4_step_41.png](result/4_step_41.png) | Trin 41 af Acorn på sin plads i feltet | Resultat af `scripts/life_41.py` |
| [result/5_both.png](result/5_both.png) | Trin 41 over agernet, grønt hvor en celle ligger på en prik | Resultat af `scripts/life_41.py` |
| [result/6_words.png](result/6_words.png) | Ordene LIFE DETECTED | Resultat af `scripts/life_41.py` |
| [result/members/2018-07-09_Neuralzen_pc_codes_object.jpg](result/members/2018-07-09_Neuralzen_pc_codes_object.jpg) | Det første billede, på hovedet | Original af Neuralzen, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297) |
| [result/members/2018-07-09_LukeFZ_unknown.png](result/members/2018-07-09_LukeFZ_unknown.png) | Hele billedet, den rigtige vej op | Original af LukeFZ, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076) |
| [result/members/2018-07-09_ftsh_D4.jpg](result/members/2018-07-09_ftsh_D4.jpg) | Billedet drejet 90 grader | Original af ftsh, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657) |
| [result/members/2018-07-09_ftsh_D7.jpg](result/members/2018-07-09_ftsh_D7.jpg) | Kun de 103 prikker | Original af ftsh, [den 9. juli 2018](https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142) |
| [result/members/2021-06-10_4987372_unknown.png](result/members/2021-06-10_4987372_unknown.png) | Trin 41 af Acorn | Original af 4987372, [den 10. juni 2021](https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284) |
| [result/members/2021-06-10_4987372_41.png](result/members/2021-06-10_4987372_41.png) | Trin 41 over agernet | Original af 4987372, [den 10. juni 2021](https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384) |
| [result/members/2021-06-25_Pitch-Bright_Screen_Shot.png](result/members/2021-06-25_Pitch-Bright_Screen_Shot.png) | Ordene, sat sammen af to billeder | Original af Pitch Bright, [den 25. juni 2021](https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150) |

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
| [Game of Life i browseren](https://playgameoflife.com/lexicon/acorn) |  | Åbner med mønsteret Acorn. 4987372 delte linket i 2021 |
| [Acorn i wikien om Game of Life](https://conwaylife.com/wiki/Acorn) |  | Side om mønsteret, delt af 4987372. Siden tjekker først browseren |
| [GIMP](https://www.gimp.org/) |  | Gratis billedprogram, åbner xcf-filerne |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | Spillernes fælles dokument med alle tegnrækker fra printeren |
| [Film med 126 udskrevne tegnrækker](https://www.youtube.com/watch?v=B_u_0o-c3vo) | AsinoEsel | Optaget i spillet i februar 2017 |
| [Agernets prikker som nuller og ettaller](https://pastebin.com/DAfU67wV) |  | Lagt op uden navn i juli 2018. thingy delte linket i chatten i 2019 |
| [inside_arg.ipynb](https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb) | shirazkn | Notebook med tegnrækkerne fra pc og Xbox som data |
| [Side til at forskyde tegnrækkerne fra pc](https://output.jsbin.com/xaweyereqo/) | thingy | Et forsøg fra juni 2020, der ikke førte videre. Siden tjekker først browseren, så den er ikke afprøvet her |

</div>

<!-- /links -->
