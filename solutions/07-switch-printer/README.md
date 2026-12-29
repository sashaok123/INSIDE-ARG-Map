<a id="top"></a>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a>
</p>

<div align="center">

# The Switch printer and the six Joy-Con colours

</div>

<p align="center"><b>In INSIDE on Nintendo Switch the printer gives a message in Morse code.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/controller.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>The next message depends on the controllers.</b><br>
Read the saved sheets and see how the printer showed the players which controller to move.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=en#view=flow&amp;find=switch-printer-first-string"><img src="../../.github/readme/links/jump-puzzle-map-en.avif" width="449" alt="This puzzle on the map"></a> <a href="../README.md"><img src="../../.github/readme/links/jump-solved-en.avif" width="449" alt="All solved puzzles"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Two ways to read the sheets

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the seven lines · materials/sheets.txt"></a><br>
<a href="materials/morse.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the Morse table · materials/morse.txt"></a></td><td width="880" colspan="2" valign="middle"><b>By hand.</b><br>
Open the seven lines and the Morse table.<br>
You need a Switch only to repeat the physical test in step 3.<br>
<code>sheets.txt</code><br>
<code>morse.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>With Python 3 and Pillow.</b><br>
Open PowerShell in <code>07-switch-printer</code> and run both commands.</td></tr>
</table>

<p align="center"><a href="../README.md#one-folder"><img src="../../.github/readme/links/jump-folder-en.avif" width="449" alt="Download one folder"></a></p>

```powershell
python -m pip install Pillow
python scripts/sheets_to_morse.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Tip</b><br>
Compare the files in <code>out</code> with the results.<br>
The script works offline.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-en.avif" width="449" alt="Results"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What is given

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, police chief kojima"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Discussion · Steam, 1 July 2018, AsinoEsel"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gareB3AR"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="police chief kojima"></picture>&nbsp;<b>police chief kojima</b> &nbsp;<sub>1 July 2018</sub><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>1 July 2018</sub><br>
<picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1 July 2018</sub><br>
On 1 July 2018 police chief kojima saw black squares and then grey sheets.<br>
<b>AsinoEsel</b> counted 108 sheets.<br>
On Discord gareB3AR corrected the count to 107.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>In <code>sheets.txt</code>, <code>1</code> is a sheet with a black square and <code>0</code> is a blank sheet.</b><br>
The trailing grey sheets are outside the message.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Step by step

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Count black sheets and gaps</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 July 2018</sub><br>
On 1 July 2018 <b>Sean</b> described the runs of black sheets and the pauses.<br>
The diagram shows the first 15 sheets of <code>start</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Mark every <code>000</code> as a word break.</b><br>
Mark each remaining <code>00</code> as a letter break.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Read a single <code>1</code> as a dot and <code>11</code> as a dash.</b><br>
A single <code>0</code> separates signs within one letter.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Split <code>110101101</code> into <code>11 1 11 1</code> at the single zeros.</b><br>
This gives <code>-.-.</code>.<br>
The next letter is <code>11</code>, a single dash.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>sheets_to_morse.py</code> counts 56 black sheets and 51 blank sheets in the first line.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/1_runs.png" width="650" alt="The first four marks spell C. Two blank sheets separate C from T."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Read the three words</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gareB3AR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gsBASE"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 July 2018</sub><br>
<picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1 July 2018</sub><br>
<picture><img src="../../media/faces/a8c77a3127784000.avif" width="24" align="absmiddle" alt="gsBASE"></picture>&nbsp;<b>gsBASE</b> &nbsp;<sub>1 July 2018</sub><br>
On 1 July 2018 <b>Sean</b> posted the Morse signs and read <code>CTRL CON DISCON</code>. gareB3AR thought of the Joy-Con controllers. gsBASE asked about disconnecting them.</td></tr>
<tr><td align="center" valign="middle"><a href="result/morse.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · morse.txt from the script · result/morse.txt"></a></td><td colspan="2" valign="middle"><b>Use the Morse table to match each group to one letter.</b><br>
Keep the three groups of 4, 3 and 6 letters.<br>
Compare your reading with morse.txt from the script.<br>
<code>morse.txt</code></td></tr>
</table>

<p align="center">
<picture><img src="result/2_words.png" width="610" alt="The signs above the letters give CTRL, CON and DISCON."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Follow the printer’s cues</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 July 2018</sub><br>
On 6 July 2018 <b>Neuralzen</b> saw white or black sheets among the grey ones.<br>
Five successive moves gave one, two, three, four and five white sheets.<br>
The next signal read <code>R3G1B1</code> twice.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · the order · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 July 2018</sub><br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 July 2018</sub><br>
Neuralzen posted the order.<br>
The messages do not list each trial.<br>
TheMysticalBard repeated the sequence on another Switch.<br>
<code>2018-07-06_​Neuralzen_order.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Read the marked sides from left to right.</b><br>
<code>R</code> means right and <code>L</code> means left.<br>
The arrow marks the new signal.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 July 2018</sub><br>
At the printer, wait for the first signal to end and the grey sheets to return.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 July 2018</sub><br>
For each move, press the release button, slide the marked controller halfway out and slide it back.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 July 2018</sub><br>
Use <code>R R L R L L</code>.<br>
If a black sheet appears during the moves, start the sequence again.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The script reads the order from the post.</b><br>
It cannot determine the moves from the 107 sheets.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_order.png" width="670" alt="The highlighted sides are R R L R L L. One to five white sheets precede the new code."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td width="880" colspan="2" valign="middle"><b>Match six signals to colours</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, gsBASE"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/a8c77a3127784000.avif" width="24" align="absmiddle" alt="gsBASE"></picture>&nbsp;<b>gsBASE</b> &nbsp;<sub>6 July 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>6 July 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 July 2018</sub><br>
On 6 July 2018 gsBASE suggested red, green and blue for <code>R G B</code>.<br>
Pitch Bright asked about the controller colours.<br>
<b>Neuralzen</b> had two red ones and later reported a match between code and colour.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, LukeFZ"></a><br>
<a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · all six codes · materials/members/2018-07-06_mechler_colours.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>6 July 2018</sub><br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 July 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>6 July 2018</sub><br>
LukeFZ suggested a tool for changing the stored colour. mechler posted all six codes.<br>
A Discord message without a name said that a program had supplied the yellow setting.<br>
<code>2018-07-06_​mechler_colours.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Read each remaining line of <code>sheets.txt</code> as in steps 1 and 2.</b><br>
Each line gives one controller’s code.<br>
For <code>blue</code>, <code>.-. ..---</code> gives <code>R2</code>.<br>
Check the other four characters against the diagram.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>The script checks the six readings against mechler’s list.</b><br>
The colour samples use 38 times each RGB value so you can see the differences.</td></tr>
</table>

<p align="center">
<picture><img src="result/4_colours.png" width="690" alt="Blue, red, grey, pink, green and yellow appear above the six codes."></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## What did not work

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, gareB3AR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 1 July 2018, Discord message without a name"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1 July 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>1 July 2018</sub><br>
On 1 July 2018 gareB3AR changed the date and time.<br>
The first signal stayed the same.<br>
A Discord message without a name reported the usual response to <code>CTRL CON DISCON</code> on the website.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 July 2018</sub><br>
The archived Pastebin list lacks sheet 57 of <code>red</code>.<br>
The 68-sheet line here matches the first code in the post by TheMysticalBard on 6 July.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Later checks

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, hofstee"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 7 July 2018, Discord message without a name"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-hofstee.avif" width="24" align="absmiddle" alt="hofstee"></picture>&nbsp;<b>hofstee</b> &nbsp;<sub>7 July 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>7 July 2018</sub><br>
On 7 July 2018 hofstee got <code>R5G1B5 R1G4B1</code> with pink and green together.<br>
An unsigned summary linked the six codes to new status pages.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, Rozza"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 27 September 2026, Kira"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/a564a9019b71ee1b.avif" width="24" align="absmiddle" alt="Rozza"></picture>&nbsp;<b>Rozza</b> &nbsp;<sub>14 April 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-kira.avif" width="24" align="absmiddle" alt="Kira"></picture>&nbsp;<b>Kira</b> &nbsp;<sub>27 September 2026</sub><br>
On 14 April 2019 Rozza wrote the RGB values as six digits, including <code>020206</code> for <code>R2G2B6</code>.<br>
On 27 September 2026 Kira reported the same <code>rrlrll</code> order in the game.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Open questions

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 4 July 2018, Oakmoss"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 14 April 2019, DAD3ANK"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4f.svg" width="24" align="absmiddle" alt="Oakmoss"></picture>&nbsp;<b>Oakmoss</b> &nbsp;<sub>4 July 2018</sub><br>
<picture><img src="../../media/faces/de8f55a7a0135889.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>14 April 2019</sub><br>
On 4 July 2018 Oakmoss asked about a wired Pro Controller.<br>
On 14 April 2019 DAD3ANK reported only the first signal.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Discord message without a name"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 July 2018</sub><br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 July 2018</sub><br>
<picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord message without a name"></picture>&nbsp;<b>Discord message without a name</b> &nbsp;<sub>6 July 2018</sub><br>
On 6 July 2018 TheMysticalBard got the pink code for a custom purple. mechler asked if the game chose the nearest colour.<br>
An unsigned reply mentioned white giving grey.<br>
These examples do not establish the rule for every colour.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Files in this folder

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">File</th><th colspan="2" valign="middle">What it is · Where it comes from</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/sheets.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, TheMysticalBard"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/sheets.​txt</code></b><br>
The seven transcriptions, one line per signal<br>
Rebuilt for this map after Pitch Bright, TheMysticalBard and mechler<br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/morse.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/morse.txt"></a></td><td colspan="2" valign="middle"><b><code>materials/morse.txt</code></b><br>
Morse letters and digits<br>
Made for this map</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-06_​Neuralzen_order.txt</code></b><br>
The six controller moves<br>
Original · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · materials/members/2018-07-06_mechler_colours.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-06_​mechler_colours.txt</code></b><br>
The list of six codes<br>
Original · <picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sheets_to_morse.py"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · scripts/sheets_to_morse.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-en.avif" height="28" alt="Message · Discord, 6 July 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>scripts/sheets_to_​morse.py</code></b><br>
Read the Morse signals and compare them with the list<br>
Rebuilt for this map after Sean, Neuralzen, TheMysticalBard and mechler<br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 July 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_runs.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/1_runs.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_runs.png</code></b><br>
The first 15 sheets<br>
Comes out of <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_words.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/2_words.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_words.png</code></b><br>
The three words in Morse code<br>
Comes out of <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_order.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/3_order.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_order.png</code></b><br>
The moves and the printer responses<br>
Comes out of <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_colours.png"><img src="../../.github/readme/links/link-inline-image-en.avif" height="28" alt="Image · result/4_colours.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_colours.​png</code></b><br>
The six colours and their codes<br>
Comes out of <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/morse.txt"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · result/morse.txt"></a></td><td colspan="2" valign="middle"><b><code>result/morse.txt</code></b><br>
All seven signals in Morse and text<br>
Comes out of <code>scripts/sheets_to_​morse.py</code></td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Pages and programs with a home of their own

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">By · What it is</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://youtu.be/qWvlzS_G7Wc"><img src="../../.github/readme/links/link-inline-video-en.avif" height="28" alt="Video · YouTube, 6 July 2018, TheMysticalBard"></a></td><td width="880" colspan="2" valign="middle"><b>A second Switch</b> <picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 July 2018</sub><br>
TheMysticalBard filmed a second test of the sequence.</td></tr>
<tr><td align="center" valign="middle"><a href="https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · R3G1B1"></a></td><td colspan="2" valign="middle"><b>R3G1B1</b><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b><br>
Neuralzen recorded the answer for red.</td></tr>
<tr><td align="center" valign="middle"><a href="https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view"><img src="../../.github/readme/links/link-inline-file-en.avif" height="28" alt="File · Two blue controllers"></a></td><td colspan="2" valign="middle"><b>Two blue controllers</b><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b><br>
Neuralzen recorded the answer for blue.</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/CTCaer/jc_toolkit"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · Joy-Con Toolkit"></a></td><td colspan="2" valign="middle"><b>Joy-Con Toolkit</b><br>
<picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="CTCaer"></picture>&nbsp;<b>CTCaer</b><br>
LukeFZ suggested this program for changing the reported colour.<br>
The saved lines suffice here.</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
AsinoEsel and the group recorded the Switch sheets in section 4.</td></tr>
<tr><td align="center" valign="middle"><a href="https://morsecode.world/international/translator.html"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Morse Code Translator"></a></td><td colspan="2" valign="middle"><b>Morse Code Translator</b><br>
thingy shared the translator.<br>
The local table covers all the letters and digits here.</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/Tgk2stMZ"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · The line of 107 sheets"></a></td><td colspan="2" valign="middle"><b>The line of 107 sheets</b><br>
The saved copy matches the first line.<br>
The author is not listed.</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/Q8cCS6d8"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Another transcription of six lines"></a></td><td colspan="2" valign="middle"><b>Another transcription of six lines</b><br>
The saved red line lacks blank sheet 57.<br>
The author is not listed.</td></tr>
<tr><td align="center" valign="middle"><a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-inline-web-en.avif" height="28" alt="Web page · Game Detectives"></a></td><td colspan="2" valign="middle"><b>Game Detectives</b><br>
<picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="Crash"></picture>&nbsp;<b>Crash</b>, <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b>, <picture><img src="../../.github/readme/people-discord-layk.avif" width="24" align="absmiddle" alt="Layk"></picture>&nbsp;<b>Layk</b> and <picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="Thingy"></picture>&nbsp;<b>Thingy</b><br>
The group summarised the printer puzzles.<br>
Not tested here (HTTP 403).</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.md"><img src="../../.github/readme/links/nav-home-en.avif" height="34" alt="Home"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-en.avif" height="34" alt="Back to the top"></a>
</p>

<p align="center">
<picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-current-medium.avif"><img src="../../.github/readme/links/language-en-current-wide.avif" width="33.33%" alt="English"></picture><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
