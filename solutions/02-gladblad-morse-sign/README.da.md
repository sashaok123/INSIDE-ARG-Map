<div align="center">

# Sådan læser du GLADBLAD på væggen

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I INSIDE kommer et svagt skilt til syne ved ubåden. Spillerne læste de otte bogstaver flere år før de fandt væggen.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=gladblad-hidden-morse-sign-wall)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Brug [afskriften](materials/sign.txt) og de fem bogstaver nedenfor.

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `02-gladblad-morse-sign`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/morse_sign.py

Sammenlign `out` med [facit](result). Scriptet bruger mellemrummene i filen. Det finder ikke væggen.

<div align="center">

## Det har du fra starten

</div>

Den 8. juli 2016 fandt **xzs** billedet `Sign_SecretMorse` i spillets filer og læste ordet ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)). Indlægget viser svaret uden en bogstavtabel.

<div align="center">

## Trin for trin

</div>

### 1. Del tegnene i grupper

Den 28. september 2026 skrev <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** grupperne med mellemrum ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176)). Skriv en gruppe i hvert felt. Et kort tegn er en prik, et langt en streg. Scriptet tæller 25 tegn i otte grupper.

<p align="center">
<img src="result/1_groups.png" width="760" alt="Otte grupper med 25 tegn i alt">
</p>

### 2. Læs et bogstav for hver gruppe

Brug `--. G`, `.-.. L`, `.- A`, `-.. D`, `-... B`. Læs fra venstre mod højre. De sidste tre grupper gentager gruppe 2, 3 og 4. Scriptet sammenligner ordet med svaret fra **xzs** ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)).

<p align="center">
<img src="result/2_letters.png" width="760" alt="De otte grupper danner GLADBLAD">
</p>

<div align="center">

## Sådan finder du skiltet

</div>

Den 25. april 2020 spurgte Pickle, hvor skiltet dukker op ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/703402044249342012)). Den 8. maj 2026 fandt <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** det ved at hoppe ved væggen nær kuglen ved ubåden ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1502324005242409052)).

Den 24. september 2026 skrev Fortisq Studio, at du skal ind på stedet fire gange ([Steam](https://steamcommunity.com/app/304430/discussions/0/572675720491528157/#c594068102506991599)). Gå ud på kanten ved venstre væg. Gå væk og tilbage tre gange. Vent to minutter. <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** beskrev den langsomme overgang den 28. september ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176)).

<div align="center">

## Det virkede ikke

</div>

Den 18. oktober 2020 foreslog abho ordet til printeren ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/767185947783069707)). Forsøget fra <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** mislykkedes ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/767186776456036353)).

<div align="center">

## Åbne spørgsmål

</div>

Hvad betyder ordet? Det spurgte **xzs** om den 8. juli 2016 ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)). Den 16. juli knyttede Talhante ordet til en grafikers hjemmeside ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942108152943)). Den 22. september 2026 nævnte pex navnet Tobias Biehl ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1552070816743825479)). Indlæggene forklarer ikke, hvorfor ordet står på væggen.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/sign.txt](materials/sign.txt) | De otte grupper fra Kappas indlæg | Genskabt til kortet efter Kappa, [den 28. september 2026](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176) |
| [scripts/morse_sign.py](scripts/morse_sign.py) | Læs morsetegnene | Genskabt til kortet efter xzs, [den 8. juli 2016](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/) |
| [result/1_groups.png](result/1_groups.png) | Otte grupper med 25 tegn i alt | Resultat af `scripts/morse_sign.py` |
| [result/2_letters.png](result/2_letters.png) | De otte grupper danner GLADBLAD | Resultat af `scripts/morse_sign.py` |
| [result/word.txt](result/word.txt) | Grupperne og deres bogstaver | Resultat af `scripts/morse_sign.py` |

</div>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [Morse Code World](https://morsecode.world/international/translator.html) |  | Tjek mellemrummene og de otte bogstaver |

</div>

<!-- /links -->
