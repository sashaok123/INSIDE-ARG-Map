<div align="center">

# Tallene på laboratoriets tre vinduer

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I INSIDE har hvert vindue et stort nummer. To små cifre giver et bogstav. Ordene førte spillerne til et digt af **E. E. Cummings**.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=polybius-square)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Brug ternet papir og de tre billeder i [materials](materials).

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `03-window-digits`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/polybius_windows.py

Sammenlign `out` med [facit](result). Scriptet bruger tekstfilerne ved siden af billederne. Det aflæser ikke cifre på billeder.

<div align="center">

## Det har du fra starten

</div>

Den 10. juli 2016 delte **i_hate_drm** to rækker fra hvert af vinduerne 04 og 4 og takkede MrHassanSan og GregUCF90 ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/)). MASTAN delte billeder i 4K samme dag ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547950465523)). De tre billeder her kommer fra kortet.

<p align="center">
<img src="materials/0_glass_04.png" width="760" alt="Vindue 04 med begge talrækker">
</p>

<div align="center">

## Trin for trin

</div>

### 1. Tegn Polybios’ kvadrat

Den 11. juli 2016 beskrev **i_hate_drm** tabellen ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). Nummerér fem kolonner fra venstre og fem rækker fra toppen. Skriv A til X række for række. Del det sidste felt mellem Y og Z. Scriptet fremhæver kolonne 2 og række 1.

<p align="center">
<img src="result/1_square.png" width="760" alt="Kolonne 2 og række 1 mødes i B">
</p>

### 2. Læs vindue 04

Begynd med [21](materials/glass_04.txt). Første ciffer angiver kolonnen, det andet rækken. Du får B. Gentag for begge rækker. Ved 55 vælger scriptet Y ligesom **i_hate_drm** ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). Tabellen tillader også Z.

<p align="center">
<img src="result/2_glass_04.png" width="760" alt="På vindue 04 står der BUSY MONSTER">
</p>

### 3. Læs vindue 4 for sig

Sammenlign [billedet](materials/0_glass_4.png) med [cifrene](materials/glass_4.txt). Begynd med 33, som giver M. Behold linjeskiftet efter MANUN. Den 11. juli genkendte **i_hate_drm** [digtet](https://web.cs.dal.ca/`johnston/poetry/pitmonster.html) ud fra de to vinduer ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). Den 12. juli forklarede camdevs ordspillet med mankind og unkind ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547957395966)).

<p align="center">
<img src="result/3_glass_4.png" width="760" alt="På vindue 4 står der MANUN KIND">
</p>

### 4. Tjek vindue 03

Den 14. juli fandt **Atøm** [to rækker mere](materials/glass_03.txt) i filerne ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476)). Læs 14 som P. Den 23. august foreslog Atøm vindue 03 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=11#c361798516960606150)) og bekræftede det med et 4K-billede den 28. august ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)). Sammenlign tallene med [den oplyste rude](materials/0_glass_03.png). Sæt ordene først. Scriptet bevarer fundenes rækkefølge.

<p align="center">
<img src="result/4_glass_03.png" width="760" alt="På vindue 03 står der PITY THIS">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 28. juli 2016 kunne <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** ikke se cifrene på vindue 03 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813)). Et tydeligere billede bekræftede stedet for **Atøm** ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)).

<div align="center">

## Åbne spørgsmål

</div>

Hvad står der på vindue 03? Det spurgte <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** om den 28. juli 2016 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813)). Den 28. august 2016 bekræftede **Atøm** ordene PITY THIS ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)). Den 26. juni 2020 forklarede Santi, hvordan digtet også passer til udskriften fra macOS ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113)).

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 12 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/0_glass_04.png](materials/0_glass_04.png) | Vindue 04 med begge talrækker | Lavet til kortet |
| [materials/glass_04.txt](materials/glass_04.txt) | Cifferpar på vindue 04 | Genskabt til kortet efter i_hate_drm, [den 10. juli 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/) |
| [materials/0_glass_4.png](materials/0_glass_4.png) | Vindue 4 med begge talrækker | Lavet til kortet |
| [materials/glass_4.txt](materials/glass_4.txt) | Cifferpar på vindue 4 | Genskabt til kortet efter i_hate_drm, [den 10. juli 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/) |
| [materials/0_glass_03.png](materials/0_glass_03.png) | Vindue 03 med begge talrækker | Lavet til kortet |
| [materials/glass_03.txt](materials/glass_03.txt) | Cifferpar på vindue 03 | Genskabt til kortet efter Atøm, [den 14. juli 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476) |
| [scripts/polybius_windows.py](scripts/polybius_windows.py) | Læs kolonnen før rækken | Genskabt til kortet efter i_hate_drm og Atøm, [den 11. juli 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123) |
| [result/1_square.png](result/1_square.png) | Kolonne 2 og række 1 mødes i B | Resultat af `scripts/polybius_windows.py` |
| [result/2_glass_04.png](result/2_glass_04.png) | På vindue 04 står der BUSY MONSTER | Resultat af `scripts/polybius_windows.py` |
| [result/3_glass_4.png](result/3_glass_4.png) | På vindue 4 står der MANUN KIND | Resultat af `scripts/polybius_windows.py` |
| [result/4_glass_03.png](result/4_glass_03.png) | På vindue 03 står der PITY THIS | Resultat af `scripts/polybius_windows.py` |
| [result/windows.txt](result/windows.txt) | De tre fund i rækkefølge | Resultat af `scripts/polybius_windows.py` |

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
| [pity this busy monster, manunkind](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) | E. E. Cummings | Sammenlign ordene med første linje |

</div>

<!-- /links -->
