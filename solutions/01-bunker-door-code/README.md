<div align="center">

# The lever code for the bunker door

</div>

<div align="center">

English · [Dansk](README.da.md) · [Русский](README.ru.md)

</div>

Under the cornfield in INSIDE, a lever opens a round door.
Two players can start with different moves and both open it.
The 14 moves form a loop.
You can check every starting point on paper.

- [This puzzle on the map](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&find=how-open-hidden-bunker-hatch)
- [All solved puzzles](../README.md)

<div align="center">

## Two ways to check the code

</div>

**By hand.** Use paper and the two text files in `materials`.
You only need the game to hear the sounds or open the door.

**With Python 3 and Pillow.** [Download one folder](../README.md#one-folder).

Open PowerShell in `01-bunker-door-code`.

Run these commands in PowerShell.

    python -m pip install Pillow
    python scripts/tones_to_moves.py

Compare the four diagrams and `starts.txt` in `out` with [the results](result).
The script reads the players' transcriptions. It does not listen to the game.

<div align="center">

## What is given

</div>

On 12 July 2017 **Gila** described how to reach the lever ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=963706434)).
Switch off all 14 orbs, including the large one, then return to the cornfield.
Find the hatch on the left of the first clearing.
Hold the grab control and lift the hatch.
Climb down the ladder and go right to the lever.

On 5 June 2020 Pickle mentioned the yellow wire leading into the field ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788)).
Listen for a metallic footstep over the hatch, as <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** described that day ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090)).

<p align="center">
<img src="materials/0_hatch.png" width="1240" alt="The boy stands at the open hatch in the cornfield. The dark lid is to his left.">
</p>

The boy stands at the open hatch in the cornfield. The dark lid is to his left. This picture has been brightened.

<div align="center">

## Step by step

</div>

### 1. Write down the 14 moves

On 29 June 2016 **ZZZZZZach** posted the moves after opening the door ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R)).
Brett Makedonski credited ZZZZZZach in the video description ([YouTube](https://www.youtube.com/watch?v=v8jTtvgXbMQ)).
That evening **petereggboy** identified the tape recorder as a clue ([YouTube](https://www.youtube.com/watch?v=zRJ2-tEb89U&lc=Ugg0za2QMR8uoXgCoAEC)).

Read the first line of [starts.txt](materials/starts.txt) from left to right.
`U` means up, `R` right and `L` left.
The script draws an arrow for each move.

<p align="center">
<img src="result/1_moves.png" width="760" alt="The 14 moves start with three upward moves and end with three moves to the right.">
</p>

In the game, check that the lamp by the door is on. Move the lever once for each arrow.
The round door should open, as <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** described on 7 July 2016 ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162)).

<p align="center">
<img src="materials/1_lever.png" width="610" alt="The lever on the left and the lit lamp above the round door.">
</p>

For this shot we switched on the lighting that follows the giant orb and tripled the brightness of both lamps.

### 2. Compare two starting points

On 1 July 2016 balbright78 noticed that one code started halfway through another ([YouTube](https://www.youtube.com/watch?v=8JrxAhIRM3k&lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5)).
On 7 July <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** posted the second line of the file in a Steam guide ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162)).
The next day fqpl suggested that any start might work ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046)).

1. Write `UURLRRRUUURLLL` clockwise around a circle. Put the first `U` at the top.
2. Start at position 8. Read through position 14, then continue from 1 to 7.
3. Compare the result with the first line. Both give `UUURLLLUURLRRR`.

<p align="center">
<img src="result/2_starts.png" width="480" alt="Fourteen arrows around a circle. The orange arrows mark the starts used by fqpl at 1 and ZZZZZZach at 8.">
</p>

### 3. Match each sound to a direction

On 11 July 2016 Ribbit Rocket explained that each sound corresponds to one direction ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058)).
On 23 July MASTAN named the locations near orbs 5, 12 and 13 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907)).
On 23 July 2016 **i_hate_drm** linked the album on Steam ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/)).
The caption by i_hate_drm pairs letters with arrows ([Imgur](https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP)).

1. Open [tones.txt](materials/tones.txt). Compare each letter with the arrow below it.
2. Replace `A` with `R`, `C` with `U` and `F` with `L`.
3. Read `RRRUUURLLLUURL` clockwise from position 5 on the circle.

<p align="center">
<img src="result/3_tones.png" width="760" alt="The letters above the arrows give right for A, up for C and left for F.">
</p>

The script checks the letters against the arrows and lists [all 14 starting points](result/starts.txt).
Barking Sands described a full loop on 11 April 2017 ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631)).
On 23 October 2022 Ghost Walker explained how to do it by ear ([Steam](https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/)).
Learn the three sounds at the lever, then write down one loop at the recorder.
In chapter 16, climb down the ladder to reach the recorder, as <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** describes.

<div align="center">

## Why the door opened on trial 22

</div>

This later test explains one result from 2023. You can open the door with the 14 moves above.

On 15 October 2023 <img src="../../media/faces/05269d99dfd0cd8c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**BHKR** posted [81 trials](materials/members/2023-10-15_BHKR_combos.txt) that vary at positions 2, 4, 11 and 12 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091)).
<img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** reported that the door opened during trial 22 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915)).
<img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**grky** repeated trials 21 and 22 together ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992)).

1. Take the last three moves of trial 21, `LLL`.
2. Append the first eleven of trial 22, `UURLRRRUUUR`.
3. Find `LLLUURLRRRUUUR` at number 12 in [the list by grky](materials/members/2023-10-15_grky_orig_combos.txt) ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202)).

<p align="center">
<img src="result/4_overlap.png" width="760" alt="The last three moves of trial 21 and the first eleven of trial 22 form one complete code.">
</p>

The script checks all 15 ways to take 14 consecutive moves from the two trials.
Only the sequence starting at move 12 matches.
On 22 October 2023 Raezores reported eight more successful trials ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386)).
grky identified all eight in the list ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608)).
On 12 November 2023 Penta shared the game's check for the lever ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545)).
On 12 April 2026 <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** reported four matching sound cues in the game files ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745)).

<div align="center">

## What did not work

</div>

- On 29 June 2016 **ZZZZZZach** tried the dots in the background without opening the door ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC)).
- Trial 22 alone differs from all 14 starts. The match includes part of trial 21 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992)).
- **BigDusty** searched for other codes from 22 October 2023 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112)). On 29 October <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** explained why the test list missed combinations across its ends ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324)).

The files in [tools/members](tools/members) document that later search.
Read them as text only. The AutoHotkey scripts can send keys to other windows ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332)).
The long 5B list ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107)) and sections ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284)) remain in the messages.

<div align="center">

## Open questions

</div>

How did the first player find the code? On 28 October 2018 s o u p asked about the first solution ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384)).
A reply that day linked each lever position to a sound ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120)).
On 5 January 2024 NervXT described the same sounds at the lever and the recorder in chapter 16 ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215)).
**ZZZZZZach** gave the moves on 29 June 2016 ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R)). The comment does not explain how ZZZZZZach found them.

Did anyone find the ending without a guide? Atom asked on 5 June 2020 ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711)).
On 11 June 2020 <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** answered yes ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547)).
The saved posts do not identify the first person to open the hatch.

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 34 files</b></summary>

<div align="center">

| File | What it is | Where it comes from |
| :--- | :--- | :--- |
| [materials/0_hatch.png](materials/0_hatch.png) | Open hatch in the cornfield | Original by Gila, [12 July 2017](https://steamcommunity.com/sharedfiles/filedetails/?id=963706434) |
| [materials/1_lever.png](materials/1_lever.png) | Lever and lamp beside the round door | Made for this map, 26 December 2026 |
| [materials/starts.txt](materials/starts.txt) | The two sequences in U, R and L | Rebuilt for this map after ZZZZZZach and fqpl, [7 July 2016](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162) |
| [materials/tones.txt](materials/tones.txt) | Letters and arrows from the caption for orbs 5, 12 and 13 | Rebuilt for this map after i_hate_drm, [23 July 2016](https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP) |
| [materials/members/2023-10-15_BHKR_combos.txt](materials/members/2023-10-15_BHKR_combos.txt) | 81 trials with changes in four positions | Original by BHKR, [15 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091) |
| [materials/members/2023-10-15_grky_orig_combos.txt](materials/members/2023-10-15_grky_orig_combos.txt) | The 14 starting points | Original by grky, [15 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202) |
| [scripts/tones_to_moves.py](scripts/tones_to_moves.py) | Convert the letters to moves and check the two trials | Rebuilt for this map after i_hate_drm, BHKR and grky, [15 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992) |
| [result/1_moves.png](result/1_moves.png) | The 14 moves in the first comment with the answer | Comes out of `scripts/tones_to_moves.py` |
| [result/2_starts.png](result/2_starts.png) | Two starts on the same circle | Comes out of `scripts/tones_to_moves.py` |
| [result/3_tones.png](result/3_tones.png) | One lever move for each letter | Comes out of `scripts/tones_to_moves.py` |
| [result/4_overlap.png](result/4_overlap.png) | The match across trials 21 and 22 | Comes out of `scripts/tones_to_moves.py` |
| [result/starts.txt](result/starts.txt) | The 14 sequences in the order used by grky | Comes out of `scripts/tones_to_moves.py` |
| [tools/members/2023-10-22_BigDusty_sequence.py.txt](tools/members/2023-10-22_BigDusty_sequence.py.txt) | Python text for a later search for other codes | Original by BigDusty, [22 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112) |
| [tools/members/2023-10-22_BigDusty_first.ahk.txt](tools/members/2023-10-22_BigDusty_first.ahk.txt) | First AutoHotkey script as text | Original by BigDusty, [22 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811) |
| [tools/members/2023-10-26_BigDusty_5B.ahk.txt](tools/members/2023-10-26_BigDusty_5B.ahk.txt) | AutoHotkey text for 5B.txt | Original by BigDusty, [26 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107) |
| [tools/members/2023-10-26_BigDusty_test.ahk.txt](tools/members/2023-10-26_BigDusty_test.ahk.txt) | AutoHotkey text for test.txt | Original by BigDusty, [26 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510) |
| [materials/members/2023-10-26_BigDusty_test.txt](materials/members/2023-10-26_BigDusty_test.txt) | Test input for the later search | Original by BigDusty, [26 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510) |
| [materials/members/2023-10-28_BigDusty_test.txt](materials/members/2023-10-28_BigDusty_test.txt) | Test input for the later search | Original by BigDusty, [28 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756) |
| `BigDusty_Inside_N` (1-13, 17-18)<br>[1](tools/members/2023-10-28_BigDusty_Inside_1.ahk.txt) [2](tools/members/2023-10-28_BigDusty_Inside_2.ahk.txt) [3](tools/members/2023-10-28_BigDusty_Inside_3.ahk.txt) [4](tools/members/2023-10-28_BigDusty_Inside_4.ahk.txt) [5](tools/members/2023-10-28_BigDusty_Inside_5.ahk.txt) [6](tools/members/2023-10-28_BigDusty_Inside_6.ahk.txt) [7](tools/members/2023-10-28_BigDusty_Inside_7.ahk.txt) [8](tools/members/2023-10-28_BigDusty_Inside_8.ahk.txt) [9](tools/members/2023-10-28_BigDusty_Inside_9.ahk.txt) [10](tools/members/2023-10-28_BigDusty_Inside_10.ahk.txt) [11](tools/members/2023-11-07_BigDusty_Inside_11.ahk.txt) [12](tools/members/2023-11-07_BigDusty_Inside_12.ahk.txt) [13](tools/members/2023-11-07_BigDusty_Inside_13.ahk.txt) [17](tools/members/2023-11-07_BigDusty_Inside_17.ahk.txt) [18](tools/members/2023-11-07_BigDusty_Inside_18.ahk.txt) | AutoHotkey text for the numbered sections | BigDusty, [28 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399), [7 November 2023](https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393) |
| [tools/members/2023-10-29_DarkMatter_missing.txt](tools/members/2023-10-29_DarkMatter_missing.txt) | Wolfram code from a screenshot, with the local folder removed | Rebuilt for this map after DarkMatter, [29 October 2023](https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767) |

</div>

</details>

<!-- /files -->

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<div align="center">

| Link | By | What it is |
| :--- | :--- | :--- |
| [AutoHotkey](https://www.autohotkey.com/) |  | BigDusty used it in the later search for other codes |
| [Mathematica](https://www.wolfram.com/mathematica/) |  | DarkMatter compared the trial lists in Wolfram Language |

</div>

<!-- /links -->
