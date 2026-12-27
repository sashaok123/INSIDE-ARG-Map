<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The two replies in zeros and ones

</div>

In June 2018 readers received messages from Anthony T. Setrinamairé. A group of eight digits represents one character. Two replies differ only in the last line.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=two-emails-anthony-t-setrinamaire"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Two ways to repeat the solution

</div>

**By hand.** Open the saved bits and use a table of ASCII character numbers.<br><code>input_<wbr>bits.txt</code> <a href="materials/input_bits.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the saved bits · materials/input_bits.txt"></a>

**With Python 3.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a><br>Open PowerShell in `04-binary-emails` and run these commands.

    python -m pip install "Pillow>=10.1.0"
    python scripts/binary_to_text.py

Compare `out` with the results. The script reads local files only. It recreates the second bit stream from the posted text.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 4 June 2018 <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Avatar of TranceFormation">&nbsp;**TranceFormation** reported a printer button. That day chimera201 posted a picture of an email. On 6 May 2022 <img src="../../media/faces/f84354b428b2100c.avif" width="20" height="20" align="absmiddle" alt="Avatar of otanim">&nbsp;**otanim** shared a copy from TranceFormation. This folder keeps only the groups of eight bits and the small printer picture without metadata.<br>4 June 2018, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956071756"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, TranceFormation"></a><br>4 June 2018, chimera201 <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956131861"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, chimera201"></a><br>6 May 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 May 2022, otanim"></a><br>6 May 2022, otanim · <code>2022-05-06_<wbr>otanim_<wbr>printer.jpg</code> <a href="materials/members/2022-05-06_otanim_printer.jpg"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · the small printer picture · materials/members/2022-05-06_otanim_printer.jpg"></a><br>6 May 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 May 2022, otanim"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Read the first letter

On 4 June 2018 **MASTAN** read the picture and posted a converter. Write `128 64 32 16 8 4 2 1` above `01100111`. Add the numbers over the ones. The script reads 103, a lowercase g in ASCII.<br>4 June 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, MASTAN"></a><br>4 June 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, MASTAN"></a>

<p align="center">
<img src="result/1_byte.png" width="760" alt="The five ones in 01100111 give 103">
</p>

### 2. Read ten lines

Use the same rule for all 228 groups. The file wraps after 23 groups for convenience. Only codes 13 and 10 together start a new line. Code 32 is a space, 47 a slash and 95 an underscore. Compare <code>input.txt</code> with the report **MASTAN** posted on 4 June.<br><code>input.txt</code> <a href="result/input.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · input.txt · result/input.txt"></a><br>4 June 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956308450"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, MASTAN"></a>

<p align="center">
<img src="result/2_message.png" width="760" alt="The report says rejected on line seven">
</p>

### 3. Compare the last lines

On 4 June **MASTAN** reported `overload`. On 29 June **AsinoEsel** posted that version and `comms handle input`. Compare line 10. For the second version the script inserts codes 13 and 10 between lines, then writes eight bits per character.<br>4 June 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956287955"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, MASTAN"></a><br>29 June 2018, AsinoEsel · <code>2018-06-29_<wbr>AsinoEsel_<wbr>overload.txt</code> <a href="materials/members/2018-06-29_AsinoEsel_overload.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · that version · materials/members/2018-06-29_AsinoEsel_overload.txt"></a><br>29 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 29 June 2018, Discord message without a name"></a><br>29 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320860863397888"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 29 June 2018, Discord message without a name"></a>

<p align="center">
<img src="result/3_reasons.png" width="760" alt="Both reasons below the same heading">
</p>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

On 4 June 2018 the first attempt by **MASTAN** lost letters in the picture. It gave `gatway`. The saved bits give `gateway`.<br>4 June 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, MASTAN"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

Did two requests cause `overload`? **AsinoEsel** asked on 4 June 2018. On 27 August Mat described a limit for repeated requests on the site. This does not establish how the email selected the reason. On 4 June **khbat** also reported a 7.3 kB picture. The archived attachment here is the smaller one.<br>4 June 2018, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956542067"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, AsinoEsel"></a><br>27 August 2018, Mat <a href="https://discord.com/channels/460626942190813184/461275582970462209/483566936471371808"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 27 August 2018, Mat"></a><br>4 June 2018, khbat <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956529660"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, khbat"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>input_<wbr>bits.txt</code> <a href="materials/input_bits.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/input_bits.txt"></a><br>The 228 groups from the saved email<br>Rebuilt for this map after TranceFormation and otanim<br>6 May 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 May 2022, otanim"></a> |
| <code>materials/<wbr>members/<wbr>2018-06-29_<wbr>AsinoEsel_<wbr>overload.txt</code> <a href="materials/members/2018-06-29_AsinoEsel_overload.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2018-06-29_AsinoEsel_overload.txt"></a><br>The ten lines ending with overload<br>Original by AsinoEsel<br>29 June 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 29 June 2018, Discord message without a name"></a> |
| <code>materials/<wbr>members/<wbr>2022-05-06_<wbr>otanim_<wbr>printer.jpg</code> <a href="materials/members/2022-05-06_otanim_printer.jpg"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/members/2022-05-06_otanim_printer.jpg"></a><br>The 29 by 29 printer picture<br>Original · 6 May 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 6 May 2022, otanim"></a> |
| <code>scripts/<wbr>binary_<wbr>to_<wbr>text.py</code> <a href="scripts/binary_to_text.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/binary_to_text.py"></a><br>Read ASCII and compare both replies<br>Rebuilt for this map after MASTAN<br>4 June 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 4 June 2018, MASTAN"></a> |
| <code>result/<wbr>1_<wbr>byte.png</code> <a href="result/1_byte.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_byte.png"></a><br>The five ones in 01100111 give 103<br>Comes out of `scripts/binary_to_text.py` |
| <code>result/<wbr>2_<wbr>message.png</code> <a href="result/2_message.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_message.png"></a><br>The report says rejected on line seven<br>Comes out of `scripts/binary_to_text.py` |
| <code>result/<wbr>3_<wbr>reasons.png</code> <a href="result/3_reasons.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_reasons.png"></a><br>Both reasons below the same heading<br>Comes out of `scripts/binary_to_text.py` |
| <code>result/<wbr>input.txt</code> <a href="result/input.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/input.txt"></a><br>The decoded body of the saved email<br>Comes out of `scripts/binary_to_text.py` |
| <code>result/<wbr>overload_<wbr>rebuilt.txt</code> <a href="result/overload_rebuilt.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/overload_rebuilt.txt"></a><br>Rebuilt bits for the overload version<br>Comes out of `scripts/binary_to_text.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **C++ Shell** · MASTAN <a href="http://cpp.sh/9uxv3"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · C++ Shell"></a><br>Link to the converter in the post of 4 June 2018 |
| **Ideone** · MASTAN <a href="https://ideone.com/WwzyHl"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Ideone"></a><br>Link to the converter in the post of 4 June 2018 |
| **RapidTables** <a href="https://www.rapidtables.com/convert/number/binary-to-ascii.html"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · RapidTables"></a><br>Check the ASCII reading locally with the table |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
