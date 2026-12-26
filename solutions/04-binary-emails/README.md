<div align="center">

# The two replies in zeros and ones

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

In June 2018 readers received messages from Anthony T. Setrinamairé. A group of eight digits represents one character. Two replies differ only in the last line.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=two-emails-anthony-t-setrinamaire)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Open [the saved bits](materials/input_bits.txt) and use a table of ASCII character numbers.

**With Python 3.** [Download one folder](../README.md#one-folder). Open PowerShell in `04-binary-emails` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/binary_to_text.py

Compare `out` with [the results](result). The script reads local files only. It recreates the second bit stream from the posted text.

<div align="center">

## What is given

</div>

On 4 June 2018 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** reported a printer button ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956071756)). That day chimera201 posted a picture of an email ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956131861)). On 6 May 2022 <img src="../../media/faces/f84354b428b2100c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**otanim** shared a copy from TranceFormation ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766)). This folder keeps only the groups of eight bits and [the small printer picture](materials/members/2022-05-06_otanim_printer.jpg) without metadata ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854)).

<div align="center">

## Step by step

</div>

### 1. Read the first letter

On 4 June 2018 **MASTAN** read the picture ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248)) and posted a converter ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053)). Write `128 64 32 16 8 4 2 1` above `01100111`. Add the numbers over the ones. The script reads 103, a lowercase g in ASCII.

<p align="center">
<img src="result/1_byte.png" width="760" alt="The five ones in 01100111 give 103">
</p>

### 2. Read ten lines

Use the same rule for all 228 groups. The file wraps after 23 groups for convenience. Only codes 13 and 10 together start a new line. Code 32 is a space, 47 a slash and 95 an underscore. Compare [input.txt](result/input.txt) with the report **MASTAN** posted on 4 June ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956308450)).

<p align="center">
<img src="result/2_message.png" width="760" alt="The report says rejected on line seven">
</p>

### 3. Compare the last lines

On 4 June **MASTAN** reported `overload` ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956287955)). On 29 June **AsinoEsel** posted [that version](materials/members/2018-06-29_AsinoEsel_overload.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324)) and `comms handle input` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462320860863397888)). Compare line 10. For the second version the script inserts codes 13 and 10 between lines, then writes eight bits per character.

<p align="center">
<img src="result/3_reasons.png" width="760" alt="Both reasons below the same heading">
</p>

<div align="center">

## What did not work

</div>

On 4 June 2018 the first attempt by **MASTAN** lost letters in the picture. It gave `gatway` ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248)). The saved bits give `gateway`.

<div align="center">

## Open questions

</div>

Did two requests cause `overload`? **AsinoEsel** asked on 4 June 2018 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956542067)). On 27 August Mat described a limit for repeated requests on the site ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/483566936471371808)). This does not establish how the email selected the reason. On 4 June **khbat** also reported a 7.3 kB picture ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956529660)). The archived attachment here is the smaller one.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/input_bits.txt](materials/input_bits.txt) | The 228 groups from the saved email | Rebuilt for this map after TranceFormation and otanim, [6 May 2022](https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766) |
| [materials/members/2018-06-29_AsinoEsel_overload.txt](materials/members/2018-06-29_AsinoEsel_overload.txt) | The ten lines ending with overload | Original by AsinoEsel, [29 June 2018](https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324) |
| [materials/members/2022-05-06_otanim_printer.jpg](materials/members/2022-05-06_otanim_printer.jpg) | The 29 by 29 printer picture | Original by otanim, [6 May 2022](https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854) |
| [scripts/binary_to_text.py](scripts/binary_to_text.py) | Read ASCII and compare both replies | Rebuilt for this map after MASTAN, [4 June 2018](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053) |
| [result/1_byte.png](result/1_byte.png) | The five ones in 01100111 give 103 | Comes out of `scripts/binary_to_text.py` |
| [result/2_message.png](result/2_message.png) | The report says rejected on line seven | Comes out of `scripts/binary_to_text.py` |
| [result/3_reasons.png](result/3_reasons.png) | Both reasons below the same heading | Comes out of `scripts/binary_to_text.py` |
| [result/input.txt](result/input.txt) | The decoded body of the saved email | Comes out of `scripts/binary_to_text.py` |
| [result/overload_rebuilt.txt](result/overload_rebuilt.txt) | Rebuilt bits for the overload version | Comes out of `scripts/binary_to_text.py` |

</div>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [C++ Shell](http://cpp.sh/9uxv3) | MASTAN | Link to the converter in the post of 4 June 2018 |
| [Ideone](https://ideone.com/WwzyHl) | MASTAN | Link to the converter in the post of 4 June 2018 |
| [RapidTables](https://www.rapidtables.com/convert/number/binary-to-ascii.html) |  | Check the ASCII reading locally with the table |

</div>

<!-- /links -->
