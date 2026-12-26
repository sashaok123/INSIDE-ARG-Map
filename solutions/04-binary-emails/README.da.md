<div align="center">

# De to svar i nuller og ettaller

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I juni 2018 fik spillere mails fra Anthony T. Setrinamairé. Otte cifre svarer til ét tegn. Kun sidste linje skifter i de to svar.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=two-emails-anthony-t-setrinamaire)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Åbn [de gemte bit](materials/input_bits.txt), og brug en ASCII-tabel med tegnnumre.

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `04-binary-emails`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0"
    python scripts/binary_to_text.py

Sammenlign `out` med [facit](result). Scriptet læser kun lokale filer. Det genskaber den anden række bit ud fra teksten i chatten.

<div align="center">

## Det har du fra starten

</div>

Den 4. juni 2018 skrev <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** om en printerknap ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956071756)). Samme dag viste chimera201 et billede af en mail ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956131861)). Den 6. maj 2022 delte <img src="../../media/faces/f84354b428b2100c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**otanim** en kopi fra TranceFormation ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766)). Her er kun grupperne på otte bit og [det lille printerbillede](materials/members/2022-05-06_otanim_printer.jpg) uden metadata ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854)).

<div align="center">

## Trin for trin

</div>

### 1. Læs første bogstav

Den 4. juni 2018 læste **MASTAN** billedet ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248)) og delte et program ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053)). Skriv `128 64 32 16 8 4 2 1` over `01100111`. Læg tallene over ettallerne sammen. Scriptet får 103, et lille g i ASCII.

<p align="center">
<img src="result/1_byte.png" width="760" alt="De fem ettaller i 01100111 giver 103">
</p>

### 2. Læs ti linjer

Gentag for alle 228 grupper. Filen viser 23 grupper ad gangen. Skift kun linje ved koderne 13 og 10 i træk. Kode 32 er et mellemrum, 47 en skråstreg og 95 en understregning. Sammenlign [input.txt](result/input.txt) med svaret fra **MASTAN** den 4. juni ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956308450)).

<p align="center">
<img src="result/2_message.png" width="760" alt="Der står rejected i linje syv">
</p>

### 3. Sammenlign de sidste linjer

Den 4. juni fik **MASTAN** svaret `overload` ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956287955)). Den 29. juni delte **AsinoEsel** [den tekst](materials/members/2018-06-29_AsinoEsel_overload.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324)) og `comms handle input` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462320860863397888)). Sammenlign linje 10. I den anden tekst indsætter scriptet 13 og 10 mellem linjerne og skriver otte bit pr. tegn.

<p align="center">
<img src="result/3_reasons.png" width="760" alt="To grunde under samme overskrift">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 4. juni 2018 mistede **MASTAN** bogstaver ved aflæsningen af billedet. Der stod `gatway` i det første forsøg ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248)). De gemte bit giver `gateway`.

<div align="center">

## Åbne spørgsmål

</div>

Gav to forespørgsler svaret `overload`? Det spurgte **AsinoEsel** om den 4. juni 2018 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956542067)). Den 27. august beskrev Mat en grænse for gentagne forespørgsler på siden ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/483566936471371808)). Det forklarer ikke valget af svar i mailen. Den 4. juni nævnte **khbat** også et billede på 7,3 kB ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956529660)). Her er kun det lille billede.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/input_bits.txt](materials/input_bits.txt) | De 228 grupper fra den gemte mail | Genskabt til kortet efter TranceFormation og otanim, [den 6. maj 2022](https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766) |
| [materials/members/2018-06-29_AsinoEsel_overload.txt](materials/members/2018-06-29_AsinoEsel_overload.txt) | De ti linjer med overload til sidst | Original af AsinoEsel, [den 29. juni 2018](https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324) |
| [materials/members/2022-05-06_otanim_printer.jpg](materials/members/2022-05-06_otanim_printer.jpg) | Printeren på 29 gange 29 billedpunkter | Original af otanim, [den 6. maj 2022](https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854) |
| [scripts/binary_to_text.py](scripts/binary_to_text.py) | Læs ASCII, og sammenlign begge svar | Genskabt til kortet efter MASTAN, [den 4. juni 2018](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053) |
| [result/1_byte.png](result/1_byte.png) | De fem ettaller i 01100111 giver 103 | Resultat af `scripts/binary_to_text.py` |
| [result/2_message.png](result/2_message.png) | Der står rejected i linje syv | Resultat af `scripts/binary_to_text.py` |
| [result/3_reasons.png](result/3_reasons.png) | To grunde under samme overskrift | Resultat af `scripts/binary_to_text.py` |
| [result/input.txt](result/input.txt) | Den læste tekst fra mailen | Resultat af `scripts/binary_to_text.py` |
| [result/overload_rebuilt.txt](result/overload_rebuilt.txt) | Genskabte bit til teksten med overload | Resultat af `scripts/binary_to_text.py` |

</div>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [C++ Shell](http://cpp.sh/9uxv3) | MASTAN | Link til programmet i indlægget fra 4. juni 2018 |
| [Ideone](https://ideone.com/WwzyHl) | MASTAN | Link til programmet i indlægget fra 4. juni 2018 |
| [RapidTables](https://www.rapidtables.com/convert/number/binary-to-ascii.html) |  | Tjek tegnene i ASCII-tabellen |

</div>

<!-- /links -->
