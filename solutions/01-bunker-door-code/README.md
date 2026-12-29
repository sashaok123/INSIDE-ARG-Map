<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<div align="center">

# The lever code for the bunker door

</div>

<p align="center"><b>Under the cornfield in INSIDE, a lever opens a round door.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/controller.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Two players can start with different moves and both open it.</b><br>
The 14 moves form a loop.<br>
You can check every starting point on paper.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=how-open-hidden-bunker-hatch"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Two ways to check the code

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>By hand.</b><br>
Use paper and the two text files in <code>materials</code>.<br>
You only need the game to hear the sounds or open the door.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With Python 3 and Pillow.</b><br>
Open PowerShell in <code>01-bunker-door-code</code>.<br>
Run these commands in PowerShell.</td></tr>
</table>

<p align="center"><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a></p>

```powershell
python -m pip install Pillow
python scripts/tones_to_moves.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Tip</b><br>
Compare the four diagrams and <code>starts.txt</code> in <code>out</code> with the results.<br>
The script reads the players' transcriptions.<br>
It does not listen to the game.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## What is given

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Steam, 12 July 2017, Gila"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="Gila"></picture>&nbsp;<b>Gila</b> &nbsp;<sub>12 July 2017</sub><br>
On 12 July 2017 <b>Gila</b> described how to reach the lever.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Switch off all 14 orbs, including the large one, then return to the cornfield.</b><br>
Find the hatch on the left of the first clearing.<br>
Hold the grab control and lift the hatch.<br>
Climb down the ladder and go right to the lever.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 5 June 2020, Pickle"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="Pickle"></picture>&nbsp;<b>Pickle</b> &nbsp;<sub>5 June 2020</sub><br>
On 5 June 2020 Pickle mentioned the yellow wire leading into the field.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 5 June 2020, aperson1"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>5 June 2020</sub><br>
Listen for a metallic footstep over the hatch, as aperson1 described that day.</td></tr>
</table>

<p align="center">
<picture><img src="materials/0_hatch.png" width="1240" alt="The boy stands at the open hatch in the cornfield. The dark lid is to his left."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/location.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>The boy stands at the open hatch in the cornfield.</b><br>
The dark lid is to his left.<br>
This picture has been brightened.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Step by step

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Write down the 14 moves</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, ZZZZZZach"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29 June 2016</sub><br>
On 29 June 2016 <b>ZZZZZZach</b> posted the moves after opening the door.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=v8jTtvgXbMQ"><img src="../../.github/readme/links/link-inline-video-en.avif" height="28" alt="Video · YouTube, 29 June 2016, Brett Makedonski"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-brett_makedonski.avif" width="24" align="absmiddle" alt="Brett Makedonski"></picture>&nbsp;<b>Brett Makedonski</b> &nbsp;<sub>29 June 2016</sub><br>
Brett Makedonski credited ZZZZZZach in the video description.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=zRJ2-tEb89U&amp;lc=Ugg0za2QMR8uoXgCoAEC"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, petereggboy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-petereggboy.avif" width="24" align="absmiddle" alt="petereggboy"></picture>&nbsp;<b>petereggboy</b> &nbsp;<sub>29 June 2016</sub><br>
That evening <b>petereggboy</b> identified the tape recorder as a clue.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/starts.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · starts.txt · materials/starts.txt"></a></td><td colspan="2" valign="middle"><b>Read the first line of <code>starts.txt</code> from left to right.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>U</code> means up, <code>R</code> right and <code>L</code> left.</b><br>
The script draws an arrow for each move.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_moves.png" width="760" alt="The 14 moves start with three upward moves and end with three moves to the right."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Steam, 7 July 2016, fqpl"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7 July 2016</sub><br>
In the game, disconnect the plug of the giant orb.<br>
Move the lever once for each arrow.<br>
The round door should open, as fqpl described on 7 July 2016.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-01.avif" width="610" alt="The lever on the left and the lit lamp above the round door."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/camera.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Light added.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Compare two starting points</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=8JrxAhIRM3k&amp;lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · YouTube, 1 July 2016, balbright78"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-balbright78.avif" width="24" align="absmiddle" alt="balbright78"></picture>&nbsp;<b>balbright78</b> &nbsp;<sub>1 July 2016</sub><br>
On 1 July 2016 balbright78 noticed that one code started halfway through another.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Steam, 7 July 2016, fqpl"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7 July 2016</sub><br>
On 7 July fqpl posted the second line of the file in a Steam guide.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · Steam, 8 July 2016, fqpl"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>8 July 2016</sub><br>
The next day fqpl suggested that any start might work.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Write <code>UURLRRRUUURLLL</code> clockwise around a circle.</b><br>
Put the first <code>U</code> at the top.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Start at position 8.</b><br>
Read through position 14, then continue from 1 to 7.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Compare the result with the first line.</b><br>
Both give <code>UUURLLLUURLRRR</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_starts.png" width="480" alt="Fourteen arrows around a circle. The orange arrows mark the starts used by fqpl at 1 and ZZZZZZach at 8."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Match each sound to a direction</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · Steam, 11 July 2016, Ribbit Rocket"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/52.svg" width="24" align="absmiddle" alt="Ribbit Rocket"></picture>&nbsp;<b>Ribbit Rocket</b> &nbsp;<sub>11 July 2016</sub><br>
On 11 July 2016 Ribbit Rocket explained that each sound corresponds to one direction.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 23 July 2016, MASTAN"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-mastan.avif" width="24" align="absmiddle" alt="MASTAN"></picture>&nbsp;<b>MASTAN</b> &nbsp;<sub>23 July 2016</sub><br>
On 23 July MASTAN named the locations near orbs 5, 12 and 13.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 23 July 2016, i_hate_drm"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-i_hate_drm.avif" width="24" align="absmiddle" alt="i_hate_drm"></picture>&nbsp;<b>i&#95;hate&#95;drm</b> &nbsp;<sub>23 July 2016</sub><br>
On 23 July 2016 <b>i_hate_drm</b> linked the album on Steam.</td></tr>
<tr><td align="center" valign="middle"><a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-inline-archive-en.avif" height="28" alt="Archive · Steam, 23 July 2016, i_hate_drm · Imgur"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/49.svg" width="24" align="absmiddle" alt="i_hate_drm · Imgur"></picture>&nbsp;<b>i&#95;hate&#95;drm · Imgur</b> &nbsp;<sub>23 July 2016</sub><br>
The caption by i_hate_drm pairs letters with arrows.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/tones.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tones.txt · materials/tones.txt"></a></td><td colspan="2" valign="middle" align="center"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<b>Open <code>tones.txt</code>.</b><br>
Compare each letter with the arrow below it.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Replace <code>A</code> with <code>R</code>, <code>C</code> with <code>U</code> and <code>F</code> with <code>L</code>.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Read <code>RRRUUURLLLUURL</code> clockwise from position 5 on the circle.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/3_tones.png" width="760" alt="The letters above the arrows give right for A, up for C and left for F."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="result/starts.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · all 14 starting points · result/starts.txt"></a></td><td width="880" colspan="2" valign="middle"><b>The script checks the letters against the arrows and lists all 14 starting points.</b><br>
<code>starts.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · Steam, 11 April 2017, Barking Sands"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/42.svg" width="24" align="absmiddle" alt="Barking Sands"></picture>&nbsp;<b>Barking Sands</b> &nbsp;<sub>11 April 2017</sub><br>
Barking Sands described a full loop on 11 April 2017.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 23 October 2022, Ghost Walker"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-ghost_walker.avif" width="24" align="absmiddle" alt="Ghost Walker"></picture>&nbsp;<b>Ghost Walker</b> &nbsp;<sub>23 October 2022</sub><br>
On 23 October 2022 Ghost Walker explained how to do it by ear.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/audio.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Learn the three sounds at the lever, then write down one loop at the recorder.</b><br>
In chapter 16, climb down the ladder to reach the recorder, as <picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> describes.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Why the door opened on trial 22

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/review.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>This later test explains one result from 2023.</b><br>
You can open the door with the 14 moves above.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · 81 trials · materials/members/2023-10-15_BHKR_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, BHKR"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/05269d99dfd0cd8c.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>15 October 2023</sub><br>
On 15 October 2023 BHKR posted 81 trials that vary at positions 2, 4, 11 and 12.<br>
<code>2023-10-15_BHKR_​combos.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, Raezores"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/873834502e184dbb.avif" width="24" align="absmiddle" alt="Raezores"></picture>&nbsp;<b>Raezores</b> &nbsp;<sub>15 October 2023</sub><br>
Raezores reported that the door opened during trial 22.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 October 2023</sub><br>
grky repeated trials 21 and 22 together.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Take the last three moves of trial 21, <code>LLL</code>.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Append the first eleven of trial 22, <code>UURLRRRUUUR</code>.</b></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the list by grky · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 October 2023</sub><br>
Find <code>LLLUURLRRRUUUR</code> at number 12 in the list by grky.<br>
<code>2023-10-15_grky_​orig_combos.txt</code></td></tr>
</table>

<p align="center">
<picture><img src="result/4_overlap.png" width="760" alt="The last three moves of trial 21 and the first eleven of trial 22 form one complete code."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, Raezores"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/873834502e184dbb.avif" width="24" align="absmiddle" alt="Raezores"></picture>&nbsp;<b>Raezores</b> &nbsp;<sub>22 October 2023</sub><br>
The script checks all 15 ways to take 14 consecutive moves from the two trials.<br>
Only the sequence starting at move 12 matches.<br>
On 22 October 2023 Raezores reported eight more successful trials.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>22 October 2023</sub><br>
grky identified all eight in the list.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 12 November 2023, Penta"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-penta.avif" width="24" align="absmiddle" alt="Penta"></picture>&nbsp;<b>Penta</b> &nbsp;<sub>12 November 2023</sub><br>
On 12 November 2023 Penta shared the game's check for the lever.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 12 April 2026, EropKol"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4d9bb52582b5b43a.avif" width="24" align="absmiddle" alt="EropKol"></picture>&nbsp;<b>EropKol</b> &nbsp;<sub>12 April 2026</sub><br>
On 12 April 2026 EropKol reported four matching sound cues in the game files.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## What did not work

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, ZZZZZZach"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29 June 2016</sub><br>
On 29 June 2016 <b>ZZZZZZach</b> tried the dots in the background without opening the door.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 October 2023</sub><br>
Trial 22 alone differs from all 14 starts.<br>
The match includes part of trial 21.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 29 October 2023, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 October 2023</sub><br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>29 October 2023</sub><br>
<b>BigDusty</b> searched for other codes from 22 October 2023.<br>
On 29 October DarkMatter explained why the test list missed combinations across its ends.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 October 2023</sub><br>
The files in tools/members document that later search.<br>
Read them as text only.<br>
The AutoHotkey scripts can send keys to other windows.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 November 2023, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 October 2023</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>7 November 2023</sub><br>
The long 5B list and sections remain in the messages.</td></tr>
</table>

<p align="center"><a href="tools/members"><img src="../../.github/readme/links/jump-tools-en.avif" width="449" alt="Tools from players"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Open questions

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 28 October 2018, s o u p"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="s o u p"></picture>&nbsp;<b>s o u p</b> &nbsp;<sub>28 October 2018</sub><br>
How did the first player find the code?<br>
On 28 October 2018 s o u p asked about the first solution.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 28 October 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>28 October 2018</sub><br>
A reply that day linked each lever position to a sound.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · Steam, 5 January 2024, NervXT"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4e.svg" width="24" align="absmiddle" alt="NervXT"></picture>&nbsp;<b>NervXT</b> &nbsp;<sub>5 January 2024</sub><br>
On 5 January 2024 NervXT described the same sounds at the lever and the recorder in chapter 16.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-inline-youtube-en.avif" height="28" alt="Comment · YouTube, 29 June 2016, ZZZZZZach"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29 June 2016</sub><br>
<b>ZZZZZZach</b> gave the moves on 29 June 2016.<br>
The comment does not explain how ZZZZZZach found them.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 5 June 2020, Atom"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-atom.avif" width="24" align="absmiddle" alt="Atom"></picture>&nbsp;<b>Atom</b> &nbsp;<sub>5 June 2020</sub><br>
Did anyone find the ending without a guide?<br>
Atom asked on 5 June 2020.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 11 June 2020, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>11 June 2020</sub><br>
On 11 June 2020 Pitch Bright answered yes.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The saved posts do not identify the first person to open the hatch.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Files in this folder

</div>

<!-- files -->

<details>
<summary><b>Show all 34 files</b></summary>

<table>
<thead><tr><th valign="middle">File</th><th colspan="2" valign="middle">What it is · Where it comes from</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/0_hatch.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · materials/0_hatch.png"></a><br>
<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Steam, 12 July 2017, Gila"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/0_hatch.​png</code></b><br>
Open hatch in the cornfield<br>
Original · <picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="Gila"></picture>&nbsp;<b>Gila</b> &nbsp;<sub>12 July 2017</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/1_lever.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · materials/1_lever.png"></a></td><td colspan="2" valign="middle"><b><code>materials/1_lever.​png</code></b><br>
Lever and lamp beside the round door<br>
Made for this map, 26 December 2026</td></tr>
<tr><td align="center" valign="middle"><a href="materials/starts.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/starts.txt"></a><br>
<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Steam, 7 July 2016, fqpl"></a></td><td colspan="2" valign="middle"><b><code>materials/starts.​txt</code></b><br>
The two sequences in U, R and L<br>
Rebuilt for this map after ZZZZZZach and fqpl<br>
<picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7 July 2016</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/tones.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/tones.txt"></a><br>
<a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-inline-archive-en.avif" height="28" alt="Archive · Steam, 23 July 2016, i_hate_drm · Imgur"></a></td><td colspan="2" valign="middle"><b><code>materials/tones.txt</code></b><br>
Letters and arrows from the caption for orbs 5, 12 and 13<br>
Rebuilt for this map after i_hate_drm<br>
<picture><img src="../../.github/readme/initials/49.svg" width="24" align="absmiddle" alt="i_hate_drm · Imgur"></picture>&nbsp;<b>i&#95;hate&#95;drm · Imgur</b> &nbsp;<sub>23 July 2016</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2023-10-15_BHKR_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, BHKR"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-15_BHKR_​combos.txt</code></b><br>
81 trials with changes in four positions<br>
Original · <picture><img src="../../media/faces/05269d99dfd0cd8c.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>15 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-15_grky_​orig_combos.txt</code></b><br>
The 14 starting points<br>
Original · <picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/tones_to_moves.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/tones_to_moves.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 15 October 2023, grky"></a></td><td colspan="2" valign="middle"><b><code>scripts/tones_to_​moves.py</code></b><br>
Convert the letters to moves and check the two trials<br>
Rebuilt for this map after i_hate_drm, BHKR and grky<br>
<picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_moves.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/1_moves.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_moves.png</code></b><br>
The 14 moves in the first comment with the answer<br>
Comes out of <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_starts.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_starts.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_starts.png</code></b><br>
Two starts on the same circle<br>
Comes out of <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_tones.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/3_tones.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_tones.png</code></b><br>
One lever move for each letter<br>
Comes out of <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_overlap.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/4_overlap.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_overlap.​png</code></b><br>
The match across trials 21 and 22<br>
Comes out of <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/starts.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · result/starts.txt"></a></td><td colspan="2" valign="middle"><b><code>result/starts.txt</code></b><br>
The 14 sequences in the order used by grky<br>
Comes out of <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-22_BigDusty_sequence.py.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tools/members/2023-10-22_BigDusty_sequence.py.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-22_​BigDusty_sequence.​py.txt</code></b><br>
Python text for a later search for other codes<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-22_BigDusty_first.ahk.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tools/members/2023-10-22_BigDusty_first.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 22 October 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-22_​BigDusty_first.​ahk.txt</code></b><br>
First AutoHotkey script as text<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-26_BigDusty_5B.ahk.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tools/members/2023-10-26_BigDusty_5B.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-26_​BigDusty_5B.ahk.txt</code></b><br>
AutoHotkey text for 5B.txt<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-26_BigDusty_test.ahk.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tools/members/2023-10-26_BigDusty_test.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-26_​BigDusty_test.ahk.​txt</code></b><br>
AutoHotkey text for test.txt<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-26_BigDusty_test.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2023-10-26_BigDusty_test.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 26 October 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-26_​BigDusty_test.txt</code></b><br>
Test input for the later search<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-28_BigDusty_test.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2023-10-28_BigDusty_test.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 28 October 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-28_​BigDusty_test.txt</code></b><br>
Test input for the later search<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>28 October 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members"><img src="../../.github/readme/links/link-inline-files-15-en.avif" height="28" alt="Open folder · BigDusty_Inside_N · 15 files"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 28 October 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 November 2023, BigDusty"></a></td><td colspan="2" valign="middle"><code>BigDusty_Inside_N</code> (1-13, 17-18)<br>
AutoHotkey text for the numbered sections<br>
BigDusty<br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>28 October 2023</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>7 November 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-29_DarkMatter_missing.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · tools/members/2023-10-29_DarkMatter_missing.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 29 October 2023, DarkMatter"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-29_​DarkMatter_​missing.txt</code></b><br>
Wolfram code from a screenshot, with the local folder removed<br>
Rebuilt for this map after DarkMatter<br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>29 October 2023</sub></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">By · What it is</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://www.autohotkey.com/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · AutoHotkey"></a></td><td width="880" colspan="2" valign="middle"><b>AutoHotkey</b><br>
BigDusty used it in the later search for other codes</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Mathematica"></a></td><td colspan="2" valign="middle"><b>Mathematica</b><br>
DarkMatter compared the trial lists in Wolfram Language</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
