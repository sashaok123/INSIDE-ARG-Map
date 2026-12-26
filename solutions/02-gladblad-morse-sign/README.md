<div align="center">

# How to read GLADBLAD on the wall

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

A faint sign appears near the submarine in INSIDE. Players read its eight letters years before they found the wall.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=gladblad-hidden-morse-sign-wall)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Use [the transcription](materials/sign.txt) and the five letters below.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `02-gladblad-morse-sign` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/morse_sign.py

Compare `out` with [the results](result). The script reads the spaces from the file. It cannot locate the wall.

<div align="center">

## What is given

</div>

On 8 July 2016 **xzs** found a picture called `Sign_SecretMorse` in the game files and read the word ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)). The post gives the answer without a letter table.

<div align="center">

## Step by step

</div>

### 1. Separate the marks

On 28 September 2026 <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** wrote the groups with spaces ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176)). Copy one group into each box. A short mark is a dot. A long one is a dash. The script counts 25 marks in eight groups.

<p align="center">
<img src="result/1_groups.png" width="760" alt="Eight groups with 25 marks in all">
</p>

### 2. Read one letter per group

Use `--. G`, `.-.. L`, `.- A`, `-.. D`, `-... B`. Read from left to right. The last three groups repeat groups 2, 3 and 4. The script checks the word against the answer from **xzs** ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)).

<p align="center">
<img src="result/2_letters.png" width="760" alt="The eight groups spell GLADBLAD">
</p>

<div align="center">

## Where to see the sign

</div>

On 25 April 2020 Pickle asked where the sign appears ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/703402044249342012)). On 8 May 2026 <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** found it by jumping near the wall by the submarine orb ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1502324005242409052)).

On 24 September 2026 Fortisq Studio reported four entries ([Steam](https://steamcommunity.com/app/304430/discussions/0/572675720491528157/#c594068102506991599)). Step onto the ledge against the left wall. Leave the spot and return three times. Wait two minutes. <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** described the slow fade on 28 September ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176)).

<div align="center">

## What did not work

</div>

On 18 October 2020 abho suggested the word for the printer ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/767185947783069707)). The test by <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** failed ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/767186776456036353)).

<div align="center">

## Open questions

</div>

What does the word mean? On 8 July 2016 **xzs** raised the question ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)). On 16 July Talhante linked the word to an artist’s site ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942108152943)). On 22 September 2026 pex identified the artist as Tobias Biehl ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1552070816743825479)). The posts give no reason for the word on the wall.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/sign.txt](materials/sign.txt) | The eight groups as Kappa wrote them | Rebuilt for this map after Kappa, [28 September 2026](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176) |
| [scripts/morse_sign.py](scripts/morse_sign.py) | Read the Morse groups | Rebuilt for this map after xzs, [8 July 2016](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/) |
| [result/1_groups.png](result/1_groups.png) | Eight groups with 25 marks in all | Comes out of `scripts/morse_sign.py` |
| [result/2_letters.png](result/2_letters.png) | The eight groups spell GLADBLAD | Comes out of `scripts/morse_sign.py` |
| [result/word.txt](result/word.txt) | The groups and their letters | Comes out of `scripts/morse_sign.py` |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [Morse Code World](https://morsecode.world/international/translator.html) |  | Check the spaces and the eight letters |

</div>

<!-- /links -->
