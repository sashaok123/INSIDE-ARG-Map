<a id="top"></a>

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# The lever code for the bunker door

</div>

Under the cornfield in INSIDE, a lever opens a round door.
Two players can start with different moves and both open it.
The 14 moves form a loop.
You can check every starting point on paper.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=how-open-hidden-bunker-hatch"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Two ways to check the code

</div>

**By hand.** Use paper and the two text files in `materials`.
You only need the game to hear the sounds or open the door.

**With Python 3 and Pillow.**<br><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a>

Open PowerShell in `01-bunker-door-code`.

Run these commands in PowerShell.

    python -m pip install Pillow
    python scripts/tones_to_moves.py

Compare the four diagrams and `starts.txt` in `out` with the results.<br><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a><br>
The script reads the players' transcriptions. It does not listen to the game.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## What is given

</div>

On 12 July 2017 **Gila** described how to reach the lever.<br>12 July 2017, Gila <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Steam, 12 July 2017, Gila"></a><br>
Switch off all 14 orbs, including the large one, then return to the cornfield.
Find the hatch on the left of the first clearing.
Hold the grab control and lift the hatch.
Climb down the ladder and go right to the lever.

On 5 June 2020 Pickle mentioned the yellow wire leading into the field.<br>5 June 2020, Pickle <a href="https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 5 June 2020, Pickle"></a><br>
Listen for a metallic footstep over the hatch, as <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Avatar of aperson1">&nbsp;**aperson1** described that day.<br>5 June 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 5 June 2020, aperson1"></a>

<p align="center">
<img src="materials/0_hatch.png" width="1240" alt="The boy stands at the open hatch in the cornfield. The dark lid is to his left.">
</p>

The boy stands at the open hatch in the cornfield. The dark lid is to his left. This picture has been brightened.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Step by step

</div>

### 1. Write down the 14 moves

On 29 June 2016 **ZZZZZZach** posted the moves after opening the door.<br>29 June 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, ZZZZZZach"></a><br>
Brett Makedonski credited ZZZZZZach in the video description.<br>29 June 2016, Brett Makedonski <a href="https://www.youtube.com/watch?v=v8jTtvgXbMQ"><img src="../../.github/readme/links/link-video-en.avif" height="28" alt="Video · YouTube, 29 June 2016, Brett Makedonski"></a><br>
That evening **petereggboy** identified the tape recorder as a clue.<br>29 June 2016, petereggboy <a href="https://www.youtube.com/watch?v=zRJ2-tEb89U&amp;lc=Ugg0za2QMR8uoXgCoAEC"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, petereggboy"></a>

Read the first line of <code>starts.txt</code> from left to right.<br><code>starts.txt</code> <a href="materials/starts.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · starts.txt · materials/starts.txt"></a><br>
`U` means up, `R` right and `L` left.
The script draws an arrow for each move.

<p align="center">
<img src="result/1_moves.png" width="760" alt="The 14 moves start with three upward moves and end with three moves to the right.">
</p>

In the game, check that the lamp by the door is on. Move the lever once for each arrow.
The round door should open, as <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Avatar of fqpl">&nbsp;**fqpl** described on 7 July 2016.<br>7 July 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Steam, 7 July 2016, fqpl"></a>

<p align="center">
<a href="materials/1_lever.png"><img src="../../.github/readme/solutions/step-01.avif" width="610" alt="Open the full image. The lever on the left and the lit lamp above the round door."></a>
</p>

For this shot we switched on the lighting that follows the giant orb and tripled the brightness of both lamps.

### 2. Compare two starting points

On 1 July 2016 balbright78 noticed that one code started halfway through another.<br>1 July 2016, balbright78 <a href="https://www.youtube.com/watch?v=8JrxAhIRM3k&amp;lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · YouTube, 1 July 2016, balbright78"></a><br>
On 7 July <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Avatar of fqpl">&nbsp;**fqpl** posted the second line of the file in a Steam guide.<br>7 July 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Steam, 7 July 2016, fqpl"></a><br>
The next day fqpl suggested that any start might work.<br>8 July 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · Steam, 8 July 2016, fqpl"></a>

1. Write `UURLRRRUUURLLL` clockwise around a circle. Put the first `U` at the top.
2. Start at position 8. Read through position 14, then continue from 1 to 7.
3. Compare the result with the first line. Both give `UUURLLLUURLRRR`.

<p align="center">
<img src="result/2_starts.png" width="480" alt="Fourteen arrows around a circle. The orange arrows mark the starts used by fqpl at 1 and ZZZZZZach at 8.">
</p>

### 3. Match each sound to a direction

On 11 July 2016 Ribbit Rocket explained that each sound corresponds to one direction.<br>11 July 2016, Ribbit Rocket <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · Steam, 11 July 2016, Ribbit Rocket"></a><br>
On 23 July MASTAN named the locations near orbs 5, 12 and 13.<br>23 July 2016, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 23 July 2016, MASTAN"></a><br>
On 23 July 2016 **i_hate_drm** linked the album on Steam.<br>23 July 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 23 July 2016, i_hate_drm"></a><br>
The caption by i_hate_drm pairs letters with arrows.<br>23 July 2016, i&#95;hate&#95;drm · Imgur <a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Steam, 23 July 2016, i_hate_drm · Imgur"></a>

1. Open <code>tones.txt</code>. Compare each letter with the arrow below it.<br><code>tones.txt</code> <a href="materials/tones.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tones.txt · materials/tones.txt"></a>
2. Replace `A` with `R`, `C` with `U` and `F` with `L`.
3. Read `RRRUUURLLLUURL` clockwise from position 5 on the circle.

<p align="center">
<img src="result/3_tones.png" width="760" alt="The letters above the arrows give right for A, up for C and left for F.">
</p>

The script checks the letters against the arrows and lists all 14 starting points.<br><code>starts.txt</code> <a href="result/starts.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · all 14 starting points · result/starts.txt"></a><br>
Barking Sands described a full loop on 11 April 2017.<br>11 April 2017, Barking Sands <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · Steam, 11 April 2017, Barking Sands"></a><br>
On 23 October 2022 Ghost Walker explained how to do it by ear.<br>23 October 2022, Ghost Walker <a href="https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/"><img src="../../.github/readme/links/link-discussion-en.avif" height="28" alt="Discussion · Steam, 23 October 2022, Ghost Walker"></a><br>
Learn the three sounds at the lever, then write down one loop at the recorder.
In chapter 16, climb down the ladder to reach the recorder, as <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Avatar of fqpl">&nbsp;**fqpl** describes.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Why the door opened on trial 22

</div>

This later test explains one result from 2023. You can open the door with the 14 moves above.

On 15 October 2023 <img src="../../media/faces/05269d99dfd0cd8c.avif" width="20" height="20" align="absmiddle" alt="Avatar of BHKR">&nbsp;**BHKR** posted 81 trials that vary at positions 2, 4, 11 and 12.<br>15 October 2023, BHKR · <code>2023-10-15_<wbr>BHKR_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · 81 trials · materials/members/2023-10-15_BHKR_combos.txt"></a><br>15 October 2023, BHKR <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, BHKR"></a><br>
<img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="Avatar of Raezores">&nbsp;**Raezores** reported that the door opened during trial 22.<br>15 October 2023, Raezores <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, Raezores"></a><br>
<img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="Avatar of grky">&nbsp;**grky** repeated trials 21 and 22 together.<br>15 October 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a>

1. Take the last three moves of trial 21, `LLL`.
2. Append the first eleven of trial 22, `UURLRRRUUUR`.
3. Find `LLLUURLRRRUUUR` at number 12 in the list by grky.<br>15 October 2023, grky · <code>2023-10-15_<wbr>grky_<wbr>orig_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · the list by grky · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>15 October 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a>

<p align="center">
<img src="result/4_overlap.png" width="760" alt="The last three moves of trial 21 and the first eleven of trial 22 form one complete code.">
</p>

The script checks all 15 ways to take 14 consecutive moves from the two trials.
Only the sequence starting at move 12 matches.
On 22 October 2023 Raezores reported eight more successful trials.<br>22 October 2023, Raezores <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, Raezores"></a><br>
grky identified all eight in the list.<br>22 October 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, grky"></a><br>
On 12 November 2023 Penta shared the game's check for the lever.<br>12 November 2023, Penta <a href="https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 12 November 2023, Penta"></a><br>
On 12 April 2026 <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar of EropKol">&nbsp;**EropKol** reported four matching sound cues in the game files.<br>12 April 2026, EropKol <a href="https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 12 April 2026, EropKol"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## What did not work

</div>

- On 29 June 2016 **ZZZZZZach** tried the dots in the background without opening the door.<br>29 June 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, ZZZZZZach"></a>
- Trial 22 alone differs from all 14 starts. The match includes part of trial 21.<br>15 October 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a>
- **BigDusty** searched for other codes from 22 October 2023. On 29 October <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar of DarkMatter">&nbsp;**DarkMatter** explained why the test list missed combinations across its ends.<br>22 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a><br>29 October 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 29 October 2023, DarkMatter"></a>

The files in tools/members document that later search.<br><a href="tools/members"><img src="../../.github/readme/links/jump-tools-en.avif" width="449" alt="Tools from players"></a><br>
Read them as text only. The AutoHotkey scripts can send keys to other windows.<br>22 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a><br>
The long 5B list and sections remain in the messages.<br>26 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a><br>7 November 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 November 2023, BigDusty"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Open questions

</div>

How did the first player find the code? On 28 October 2018 s o u p asked about the first solution.<br>28 October 2018, s o u p <a href="https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 28 October 2018, s o u p"></a><br>
A reply that day linked each lever position to a sound.<br>28 October 2018, Discord message without a name <a href="https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 28 October 2018, Discord message without a name"></a><br>
On 5 January 2024 NervXT described the same sounds at the lever and the recorder in chapter 16.<br>5 January 2024, NervXT <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · Steam, 5 January 2024, NervXT"></a><br>
**ZZZZZZach** gave the moves on 29 June 2016. The comment does not explain how ZZZZZZach found them.<br>29 June 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, ZZZZZZach"></a>

Did anyone find the ending without a guide? Atom asked on 5 June 2020.<br>5 June 2020, Atom <a href="https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 5 June 2020, Atom"></a><br>
On 11 June 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Avatar of Pitch Bright">&nbsp;**Pitch Bright** answered yes.<br>11 June 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 11 June 2020, Pitch Bright"></a><br>
The saved posts do not identify the first person to open the hatch.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 34 files</b></summary>

<div align="center">

| File · What it is · Where it comes from |
| :--- |
| <code>materials/<wbr>0_<wbr>hatch.png</code> <a href="materials/0_hatch.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/0_hatch.png"></a><br>Open hatch in the cornfield<br>Original · 12 July 2017, Gila <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Steam, 12 July 2017, Gila"></a> |
| <code>materials/<wbr>1_<wbr>lever.png</code> <a href="materials/1_lever.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · materials/1_lever.png"></a><br>Lever and lamp beside the round door<br>Made for this map, 26 December 2026 |
| <code>materials/<wbr>starts.txt</code> <a href="materials/starts.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/starts.txt"></a><br>The two sequences in U, R and L<br>Rebuilt for this map after ZZZZZZach and fqpl<br>7 July 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Steam, 7 July 2016, fqpl"></a> |
| <code>materials/<wbr>tones.txt</code> <a href="materials/tones.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/tones.txt"></a><br>Letters and arrows from the caption for orbs 5, 12 and 13<br>Rebuilt for this map after i_hate_drm<br>23 July 2016, i&#95;hate&#95;drm · Imgur <a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-archive-en.avif" height="28" alt="Archive · Steam, 23 July 2016, i_hate_drm · Imgur"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-15_<wbr>BHKR_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2023-10-15_BHKR_combos.txt"></a><br>81 trials with changes in four positions<br>Original · 15 October 2023, BHKR <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, BHKR"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-15_<wbr>grky_<wbr>orig_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>The 14 starting points<br>Original · 15 October 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a> |
| <code>scripts/<wbr>tones_<wbr>to_<wbr>moves.py</code> <a href="scripts/tones_to_moves.py"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · scripts/tones_to_moves.py"></a><br>Convert the letters to moves and check the two trials<br>Rebuilt for this map after i_hate_drm, BHKR and grky<br>15 October 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a> |
| <code>result/<wbr>1_<wbr>moves.png</code> <a href="result/1_moves.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/1_moves.png"></a><br>The 14 moves in the first comment with the answer<br>Comes out of `scripts/tones_to_moves.py` |
| <code>result/<wbr>2_<wbr>starts.png</code> <a href="result/2_starts.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/2_starts.png"></a><br>Two starts on the same circle<br>Comes out of `scripts/tones_to_moves.py` |
| <code>result/<wbr>3_<wbr>tones.png</code> <a href="result/3_tones.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/3_tones.png"></a><br>One lever move for each letter<br>Comes out of `scripts/tones_to_moves.py` |
| <code>result/<wbr>4_<wbr>overlap.png</code> <a href="result/4_overlap.png"><img src="../../.github/readme/links/link-image-en.avif" height="28" alt="Image · result/4_overlap.png"></a><br>The match across trials 21 and 22<br>Comes out of `scripts/tones_to_moves.py` |
| <code>result/<wbr>starts.txt</code> <a href="result/starts.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · result/starts.txt"></a><br>The 14 sequences in the order used by grky<br>Comes out of `scripts/tones_to_moves.py` |
| <code>tools/<wbr>members/<wbr>2023-10-22_<wbr>BigDusty_<wbr>sequence.py.txt</code> <a href="tools/members/2023-10-22_BigDusty_sequence.py.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2023-10-22_BigDusty_sequence.py.txt"></a><br>Python text for a later search for other codes<br>Original · 22 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-22_<wbr>BigDusty_<wbr>first.ahk.txt</code> <a href="tools/members/2023-10-22_BigDusty_first.ahk.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2023-10-22_BigDusty_first.ahk.txt"></a><br>First AutoHotkey script as text<br>Original · 22 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>5B.ahk.txt</code> <a href="tools/members/2023-10-26_BigDusty_5B.ahk.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2023-10-26_BigDusty_5B.ahk.txt"></a><br>AutoHotkey text for 5B.txt<br>Original · 26 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>test.ahk.txt</code> <a href="tools/members/2023-10-26_BigDusty_test.ahk.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2023-10-26_BigDusty_test.ahk.txt"></a><br>AutoHotkey text for test.txt<br>Original · 26 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>test.txt</code> <a href="materials/members/2023-10-26_BigDusty_test.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2023-10-26_BigDusty_test.txt"></a><br>Test input for the later search<br>Original · 26 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-28_<wbr>BigDusty_<wbr>test.txt</code> <a href="materials/members/2023-10-28_BigDusty_test.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · materials/members/2023-10-28_BigDusty_test.txt"></a><br>Test input for the later search<br>Original · 28 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 28 October 2023, BigDusty"></a> |
| `BigDusty_Inside_N` (1-13, 17-18) <a href="tools/members"><img src="../../.github/readme/links/link-files-15-en.avif" height="28" alt="Open folder · BigDusty_Inside_N · 15 files"></a><br>AutoHotkey text for the numbered sections<br>BigDusty<br>28 October 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 28 October 2023, BigDusty"></a><br>7 November 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 7 November 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-29_<wbr>DarkMatter_<wbr>missing.txt</code> <a href="tools/members/2023-10-29_DarkMatter_missing.txt"><img src="../../.github/readme/links/link-file-en.avif" height="28" alt="File · tools/members/2023-10-29_DarkMatter_missing.txt"></a><br>Wolfram code from a screenshot, with the local folder removed<br>Rebuilt for this map after DarkMatter<br>29 October 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767"><img src="../../.github/readme/links/link-message-en.avif" height="28" alt="Message · Discord, 29 October 2023, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link · By · What it is |
| :--- |
| **AutoHotkey** <a href="https://www.autohotkey.com/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · AutoHotkey"></a><br>BigDusty used it in the later search for other codes |
| **Mathematica** <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-en.avif" height="28" alt="Web page · Mathematica"></a><br>DarkMatter compared the trial lists in Wolfram Language |

</div>

<!-- /links -->

<p align="center"><a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <img src="../../.github/readme/links/nav-en-now-en.avif" height="34" alt="English"> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a></p>
