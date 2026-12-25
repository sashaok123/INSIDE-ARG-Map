<div align="center">

# Løs gåderne selv

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

Siden 2016 har spillere løst gåderne omkring INSIDE. Her får hver løst gåde sin egen mappe med alt, hvad du skal bruge for at gøre det igen: det, man havde fra starten, spillernes trin, deres filer, scriptene og det rigtige resultat. Der kommer nye mapper til en efter en.

<div align="center">

[Forsiden](../README.da.md) · [De løste gåder i kort form](../pages/solved-puzzles.da.md) · [Kortet med alle fund](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da)

</div>

<div align="center">

## Gåderne

</div>

<!-- folders -->

<table>
<tr>
<td width="280" align="center"><a href="10-pc-acorn-41/README.da.md"><img src="10-pc-acorn-41/result/3_acorn.png" width="260" alt="Et kvadrat med 32 gange 32 felter. Lyse felter tegner et agern og tallet 41, orange felter ligger hen over den nederste del."></a></td>
<td>

**[Agernet fra printeren på pc](10-pc-acorn-41/README.da.md)**

Sæt printerens tegnrækker i rækkefølge, til de tegner et agern, og læg så et trin af Game of Life ovenpå.

Løst den 10. juni 2021 · Sværhed: middel

</td>
</tr>
<tr>
<td width="280" align="center"><a href="20-the-end/README.da.md"><img src="20-the-end/result/4_wide.png" width="260" alt="Den samme stribe, men højere: ordene the end i bogstaver med normal bredde"></a></td>
<td>

**[Ordene "the end" på et udskåret ark med billeder](20-the-end/README.da.md)**

Sæt 256 stykker støj fra et udskåret ark med billeder sammen til to ord. Du skal have spillet.

Løst den 24. december 2026 · Sværhed: svær

</td>
</tr>
</table>

<!-- /folders -->

Hver mappe røber svaret, allerede øverst på siden.

<div align="center">

## Det ligger der i en mappe

</div>

- `README.da.md`: trinene i rækkefølge med navne, datoer og links til beskederne. Ved hvert trin står der, hvordan du gør det i hånden og med et script
- `materials`: det, man havde fra starten, og spillernes arbejdsfiler
- `scripts`: én kommando til et trin eller to
- `tools`: små værktøjer til browseren, hvor de er en hjælp
- `result`: de billeder eller tekster, der skal komme ud af det

Nederst i hver README står der, hvor hver fil kommer fra:

- **Original:** delt af en spiller. Navne på computere, mapper og personer er fjernet fra filerne, resten er, som det var
- **Genskabt til kortet:** Spilleren beskrev metoden, men delte ingen fil. Scriptet er skrevet efter beskrivelsen, så det er ikke spillerens eget
- **Lavet til kortet:** et værktøj, en kontrol eller et fund fra kortet

Har en spiller sin egen hjemmeside, sit eget repository eller en gist, så er der et link i listen og ingen kopi her. Spillets filer ligger her heller ikke. Hvor de er nødvendige, henter scriptet dem fra din egen kopi.

<a id="one-folder"></a>

<div align="center">

## Hent en enkelt mappe

</div>

Med Git, for eksempel til agernet:

```sh
git clone --depth 1 --filter=blob:none --sparse https://github.com/sashaok123/INSIDE-ARG-Map.git
cd INSIDE-ARG-Map
git sparse-checkout set solutions/10-pc-acorn-41
cd solutions/10-pc-acorn-41
```

Uden Git: Åbn en fil her på GitHub, og tryk på knappen "Download raw file". Behold mappernes navne: Et script leder efter `materials` og `result` ved siden af sin egen mappe `scripts`.

Scriptene kræver [Python 3](https://www.python.org/downloads/). Kør dem fra gådens mappe. På macOS og Linux kan kommandoen hedde `python3` i stedet for `python`.

<div align="center">

## Mangler der noget, eller er noget forkert?

</div>

Har du stadig et gammelt script, eller kan du huske, hvordan et trin blev gjort? [Så opret gerne et issue](https://github.com/sashaok123/INSIDE-ARG-Map/issues). En original er altid bedre end en genskabt fil.
