<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a>
</p>

<div align="center">

# Koden til bunkerdøren under majsmarken

</div>

<p align="center"><b>I INSIDE åbner du den runde dør under majsmarken med et håndtag.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/controller.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>To spillere kan begynde med hver sin bevægelse og begge få døren op.</b><br>
De 14 bevægelser gentager sig i en ring.<br>
Du kan afprøve alle startsteder på papir.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=how-open-hidden-bunker-hatch"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## To måder at tjekke koden på

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>I hånden.</b><br>
Brug et ark papir og de to tekstfiler i <code>materials</code>.<br>
Du behøver kun spillet, hvis du vil høre lydene eller åbne døren.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Med Python 3 og Pillow.</b><br>
Åbn PowerShell i mappen <code>01-bunker-door-code</code>.<br>
Kør disse kommandoer i PowerShell.</td></tr>
</table>

<p align="center"><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a></p>

```powershell
python -m pip install Pillow
python scripts/tones_to_moves.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Godt råd</b><br>
Sammenlign de fire billeder og <code>starts.txt</code> i <code>out</code> med facit.<br>
Scriptet læser spillernes noter.<br>
Det analyserer ikke lyden fra spillet.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Det har du fra starten

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Steam, 12. juli 2017, Gila"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="Gila"></picture>&nbsp;<b>Gila</b> &nbsp;<sub>12. juli 2017</sub><br>
Den 12. juli 2017 beskrev <b>Gila</b> vejen til håndtaget.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Sluk alle 14 kugler, også den store, og vend tilbage til majsmarken.</b><br>
Find lemmen til venstre i den første lysning.<br>
Hold knappen til at gribe fat nede, og løft lemmen.<br>
Kravl ned ad stigen, og gå til højre hen til håndtaget.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 5. juni 2020, Pickle"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="Pickle"></picture>&nbsp;<b>Pickle</b> &nbsp;<sub>5. juni 2020</sub><br>
Den 5. juni 2020 nævnte Pickle den gule ledning, der fører ind i marken.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 5. juni 2020, aperson1"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>5. juni 2020</sub><br>
Samme dag beskrev aperson1 metalklangen, når drengen træder på lemmen.</td></tr>
</table>

<p align="center">
<picture><img src="materials/0_hatch.png" width="1240" alt="Drengen står ved den åbne lem i majsmarken. Det mørke låg ses til venstre for drengen."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/location.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Drengen står ved den åbne lem i majsmarken.</b><br>
Det mørke låg ses til venstre for drengen.<br>
Billedet er gjort lysere.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Trin for trin

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Skriv de 14 bevægelser ned</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, ZZZZZZach"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29. juni 2016</sub><br>
Den 29. juni 2016 åbnede <b>ZZZZZZach</b> døren og skrev de 14 bevægelser i en kommentar.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=v8jTtvgXbMQ"><img src="../../.github/readme/links/link-inline-video-en.avif" height="28" alt="Video · YouTube, 29. juni 2016, Brett Makedonski"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-brett_makedonski.avif" width="24" align="absmiddle" alt="Brett Makedonski"></picture>&nbsp;<b>Brett Makedonski</b> &nbsp;<sub>29. juni 2016</sub><br>
Brett Makedonski takkede ZZZZZZach i beskrivelsen af sin video.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=zRJ2-tEb89U&amp;lc=Ugg0za2QMR8uoXgCoAEC"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, petereggboy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-petereggboy.avif" width="24" align="absmiddle" alt="petereggboy"></picture>&nbsp;<b>petereggboy</b> &nbsp;<sub>29. juni 2016</sub><br>
Samme aften pegede <b>petereggboy</b> på båndoptageren i spillet.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/starts.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · starts.txt · materials/starts.txt"></a></td><td colspan="2" valign="middle"><b>Læs første linje i <code>starts.txt</code> fra venstre mod højre.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>U</code> betyder op, <code>R</code> til højre og <code>L</code> til venstre.</b><br>
Scriptet tegner en pil for hver bevægelse.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_moves.png" width="760" alt="De første tre af de 14 pile peger opad, og de sidste tre peger mod højre."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Steam, 7. juli 2016, fqpl"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7. juli 2016</sub><br>
Træk stikket ud af den store kugle i spillet.<br>
Bevæg håndtaget én gang for hver pil.<br>
Så skulle den runde dør åbne, som fqpl beskrev den 7. juli 2016.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-01.avif" width="610" alt="Håndtaget til venstre og lampen, der lyser over den runde dør."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/camera.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Lys tilføjet.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Sammenlign to startsteder</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=8JrxAhIRM3k&amp;lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · YouTube, 1. juli 2016, balbright78"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-balbright78.avif" width="24" align="absmiddle" alt="balbright78"></picture>&nbsp;<b>balbright78</b> &nbsp;<sub>1. juli 2016</sub><br>
Den 1. juli 2016 opdagede balbright78, at den ene kode begyndte midt i den anden.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Steam, 7. juli 2016, fqpl"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7. juli 2016</sub><br>
Den 7. juli viste fqpl den anden linje i filen i en vejledning på Steam.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · Steam, 8. juli 2016, fqpl"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>8. juli 2016</sub><br>
Dagen efter foreslog fqpl, at man kunne begynde hvor som helst.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Skriv <code>UURLRRRUUURLLL</code> i en ring med uret.</b><br>
Sæt det første <code>U</code> øverst.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Læs fra plads 8 til 14 og derefter fra plads 1 til 7.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Sammenlign med første linje.</b><br>
Begge giver <code>UUURLLLUURLRRR</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_starts.png" width="480" alt="De orange pile på cirklen viser de to startsteder. fqpl begynder på plads 1 og ZZZZZZach på plads 8."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Find den bevægelse, der passer til hver lyd</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · Steam, 11. juli 2016, Ribbit Rocket"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/52.svg" width="24" align="absmiddle" alt="Ribbit Rocket"></picture>&nbsp;<b>Ribbit Rocket</b> &nbsp;<sub>11. juli 2016</sub><br>
Den 11. juli 2016 forklarede Ribbit Rocket, at hver lyd svarer til en retning på håndtaget.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 23. juli 2016, MASTAN"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-mastan.avif" width="24" align="absmiddle" alt="MASTAN"></picture>&nbsp;<b>MASTAN</b> &nbsp;<sub>23. juli 2016</sub><br>
Den 23. juli nævnte MASTAN stederne ved kugle 5, 12 og 13.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 23. juli 2016, i_hate_drm"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-i_hate_drm.avif" width="24" align="absmiddle" alt="i_hate_drm"></picture>&nbsp;<b>i&#95;hate&#95;drm</b> &nbsp;<sub>23. juli 2016</sub><br>
Den 23. juli 2016 delte <b>i_hate_drm</b> albummet på Steam.</td></tr>
<tr><td align="center" valign="middle"><a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-inline-archive-da.avif" height="28" alt="Arkiv · Steam, 23. juli 2016, i_hate_drm · Imgur"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/49.svg" width="24" align="absmiddle" alt="i_hate_drm · Imgur"></picture>&nbsp;<b>i&#95;hate&#95;drm · Imgur</b> &nbsp;<sub>23. juli 2016</sub><br>
I billedteksten viste i_hate_drm både bogstaver og pile.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/tones.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · tones.txt · materials/tones.txt"></a></td><td colspan="2" valign="middle" align="center"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<b>Åbn <code>tones.txt</code>.</b><br>
Sammenlign hvert bogstav med pilen nedenunder.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Erstat <code>A</code> med <code>R</code>, <code>C</code> med <code>U</code> og <code>F</code> med <code>L</code>.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Læs cirklen med uret fra plads 5.</b><br>
Du får <code>RRRUUURLLLUURL</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_tones.png" width="760" alt="Pilene viser bevægelsen for hvert bogstav. A er til højre, C er op og F er til venstre."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="result/starts.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · alle 14 startsteder · result/starts.txt"></a></td><td width="880" colspan="2" valign="middle"><b>Scriptet sammenligner bogstaverne med pilene og viser alle 14 startsteder.</b><br>
<code>starts.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · Steam, 11. april 2017, Barking Sands"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/42.svg" width="24" align="absmiddle" alt="Barking Sands"></picture>&nbsp;<b>Barking Sands</b> &nbsp;<sub>11. april 2017</sub><br>
Den 11. april 2017 beskrev Barking Sands en hel omgang.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Debat · Steam, 23. oktober 2022, Ghost Walker"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-ghost_walker.avif" width="24" align="absmiddle" alt="Ghost Walker"></picture>&nbsp;<b>Ghost Walker</b> &nbsp;<sub>23. oktober 2022</sub><br>
Den 23. oktober 2022 forklarede Ghost Walker, hvordan man finder koden efter gehør.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/audio.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Lær de tre lyde ved håndtaget, og skriv en hel omgang ned ved båndoptageren.</b><br>
Ifølge <picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> står den for foden af stigen i kapitel 16.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Hvorfor døren åbnede ved forsøg 22

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/review.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Dette forsøg fra 2023 forklarer et senere resultat.</b><br>
Du kan åbne døren med de 14 bevægelser ovenfor.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · 81 forsøg · materials/members/2023-10-15_BHKR_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, BHKR"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/05269d99dfd0cd8c.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>15. oktober 2023</sub><br>
Den 15. oktober 2023 delte BHKR 81 forsøg med ændringer på plads 2, 4, 11 og 12.<br>
<code>2023-10-15_BHKR_​combos.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, Raezores"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/873834502e184dbb.avif" width="24" align="absmiddle" alt="Raezores"></picture>&nbsp;<b>Raezores</b> &nbsp;<sub>15. oktober 2023</sub><br>
Hos Raezores åbnede døren midt i forsøg 22.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15. oktober 2023</sub><br>
grky gentog forsøg 21 og 22 lige efter hinanden.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Tag de sidste tre bevægelser fra forsøg 21, <code>LLL</code>.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Tilføj de første elleve fra forsøg 22, <code>UURLRRRUUUR</code>.</b></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · listen fra grky · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15. oktober 2023</sub><br>
Find <code>LLLUURLRRRUUUR</code> som nummer 12 på listen fra grky.<br>
<code>2023-10-15_grky_​orig_combos.txt</code></td></tr>
</table>

<p align="center">
<picture><img src="result/4_overlap.png" width="760" alt="De sidste tre bevægelser i forsøg 21 og de første elleve i forsøg 22 giver hele koden."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, Raezores"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/873834502e184dbb.avif" width="24" align="absmiddle" alt="Raezores"></picture>&nbsp;<b>Raezores</b> &nbsp;<sub>22. oktober 2023</sub><br>
De to forsøg giver 15 muligheder for at vælge 14 bevægelser i træk.<br>
Scriptet finder kun koden fra bevægelse 12.<br>
Den 22. oktober 2023 åbnede Raezores døren med otte andre varianter.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>22. oktober 2023</sub><br>
grky genkendte alle otte fra listen.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 12. november 2023, Penta"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-penta.avif" width="24" align="absmiddle" alt="Penta"></picture>&nbsp;<b>Penta</b> &nbsp;<sub>12. november 2023</sub><br>
Den 12. november 2023 viste Penta, hvordan spillet tjekker bevægelserne.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 12. april 2026, EropKol"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4d9bb52582b5b43a.avif" width="24" align="absmiddle" alt="EropKol"></picture>&nbsp;<b>EropKol</b> &nbsp;<sub>12. april 2026</sub><br>
Den 12. april 2026 fandt EropKol fire lydspor med koden i spillets filer.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Det virkede ikke

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, ZZZZZZach"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29. juni 2016</sub><br>
Den 29. juni 2016 prøvede <b>ZZZZZZach</b> prikkerne i baggrunden, men døren forblev lukket.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15. oktober 2023</sub><br>
Forsøg 22 alene passer ikke med nogen af de 14 varianter.<br>
Slutningen af forsøg 21 skal med.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 29. oktober 2023, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22. oktober 2023</sub><br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>29. oktober 2023</sub><br>
Den 22. oktober 2023 delte <b>BigDusty</b> et script til at lede efter andre koder.<br>
Den 29. oktober forklarede DarkMatter, hvorfor listen manglede koder på tværs af slutning og begyndelse.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22. oktober 2023</sub><br>
Filerne i tools/members stammer fra den senere søgning.<br>
Læs dem kun som tekst.<br>
AutoHotkey kan sende tastetryk til andre vinduer.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 7. november 2023, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26. oktober 2023</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>7. november 2023</sub><br>
Den lange liste 5B og delene findes i beskederne.</td></tr>
</table>

<p align="center"><a href="tools/members"><img src="../../.github/readme/links/jump-tools-da.avif" width="449" alt="Spillernes værktøjer"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Åbne spørgsmål

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2018, s o u p"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="s o u p"></picture>&nbsp;<b>s o u p</b> &nbsp;<sub>28. oktober 2018</sub><br>
Hvordan fandt den første spiller koden?<br>
Det spurgte s o u p om den 28. oktober 2018.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2018, Discord-indlæg uden navn"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/44.svg" width="24" align="absmiddle" alt="Discord-indlæg uden navn"></picture>&nbsp;<b>Discord-indlæg uden navn</b> &nbsp;<sub>28. oktober 2018</sub><br>
Et svar samme dag knyttede hver af håndtagets tre stillinger til en lyd.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · Steam, 5. januar 2024, NervXT"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4e.svg" width="24" align="absmiddle" alt="NervXT"></picture>&nbsp;<b>NervXT</b> &nbsp;<sub>5. januar 2024</sub><br>
Den 5. januar 2024 beskrev NervXT de samme lyde ved håndtaget og på båndoptageren i kapitel 16.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-inline-youtube-da.avif" height="28" alt="Kommentar · YouTube, 29. juni 2016, ZZZZZZach"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29. juni 2016</sub><br>
Den 29. juni 2016 skrev <b>ZZZZZZach</b> bevægelserne.<br>
Kommentaren siger ikke, hvordan ZZZZZZach fandt dem.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 5. juni 2020, Atom"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-atom.avif" width="24" align="absmiddle" alt="Atom"></picture>&nbsp;<b>Atom</b> &nbsp;<sub>5. juni 2020</sub><br>
Fandt nogen slutningen uden en guide?<br>
Det spurgte Atom om den 5. juni 2020.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 11. juni 2020, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>11. juni 2020</sub><br>
Den 11. juni 2020 svarede Pitch Bright ja.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Det fremgår ikke af de gemte indlæg, hvem der først åbnede lemmen.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 34 filer</b></summary>

<table>
<thead><tr><th valign="middle">Fil</th><th colspan="2" valign="middle">Hvad det er · Hvor den kommer fra</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/0_hatch.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · materials/0_hatch.png"></a><br>
<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Steam, 12. juli 2017, Gila"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/0_hatch.​png</code></b><br>
Den åbne lem i majsmarken<br>
Original · <picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="Gila"></picture>&nbsp;<b>Gila</b> &nbsp;<sub>12. juli 2017</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/1_lever.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · materials/1_lever.png"></a></td><td colspan="2" valign="middle"><b><code>materials/1_lever.​png</code></b><br>
Håndtaget og lampen ved den runde dør<br>
Lavet til kortet, den 26. december 2026</td></tr>
<tr><td align="center" valign="middle"><a href="materials/starts.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/starts.txt"></a><br>
<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Steam, 7. juli 2016, fqpl"></a></td><td colspan="2" valign="middle"><b><code>materials/starts.​txt</code></b><br>
De to rækkefølger skrevet med U, R og L<br>
Genskabt til kortet efter ZZZZZZach og fqpl<br>
<picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7. juli 2016</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/tones.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/tones.txt"></a><br>
<a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-inline-archive-da.avif" height="28" alt="Arkiv · Steam, 23. juli 2016, i_hate_drm · Imgur"></a></td><td colspan="2" valign="middle"><b><code>materials/tones.txt</code></b><br>
Bogstaver og pile fra billedteksten til kugle 5, 12 og 13<br>
Genskabt til kortet efter i_hate_drm<br>
<picture><img src="../../.github/readme/initials/49.svg" width="24" align="absmiddle" alt="i_hate_drm · Imgur"></picture>&nbsp;<b>i&#95;hate&#95;drm · Imgur</b> &nbsp;<sub>23. juli 2016</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2023-10-15_BHKR_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, BHKR"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-15_BHKR_​combos.txt</code></b><br>
81 forsøg med ændringer på fire pladser<br>
Original · <picture><img src="../../media/faces/05269d99dfd0cd8c.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>15. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-15_grky_​orig_combos.txt</code></b><br>
Alle 14 startsteder<br>
Original · <picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/tones_to_moves.py"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · scripts/tones_to_moves.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 15. oktober 2023, grky"></a></td><td colspan="2" valign="middle"><b><code>scripts/tones_to_​moves.py</code></b><br>
Omsæt bogstaverne til bevægelser, og tjek de to forsøg<br>
Genskabt til kortet efter i_hate_drm, BHKR og grky<br>
<picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_moves.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/1_moves.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_moves.png</code></b><br>
De 14 bevægelser i kommentaren med løsningen<br>
Resultat af <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_starts.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/2_starts.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_starts.png</code></b><br>
To startsteder på samme cirkel<br>
Resultat af <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_tones.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/3_tones.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_tones.png</code></b><br>
En bevægelse for hvert bogstav<br>
Resultat af <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_overlap.png"><img src="../../.github/readme/links/link-inline-image-da.avif" height="28" alt="Billede · result/4_overlap.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_overlap.​png</code></b><br>
Koden på tværs af forsøg 21 og 22<br>
Resultat af <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/starts.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · result/starts.txt"></a></td><td colspan="2" valign="middle"><b><code>result/starts.txt</code></b><br>
De 14 rækker i den rækkefølge, grky brugte<br>
Resultat af <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-22_BigDusty_sequence.py.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · tools/members/2023-10-22_BigDusty_sequence.py.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-22_​BigDusty_sequence.​py.txt</code></b><br>
Python-tekst fra den senere søgning efter andre koder<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-22_BigDusty_first.ahk.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · tools/members/2023-10-22_BigDusty_first.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 22. oktober 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-22_​BigDusty_first.​ahk.txt</code></b><br>
Det første AutoHotkey-script som tekst<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-26_BigDusty_5B.ahk.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · tools/members/2023-10-26_BigDusty_5B.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-26_​BigDusty_5B.ahk.txt</code></b><br>
AutoHotkey-tekst til 5B.txt<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-26_BigDusty_test.ahk.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · tools/members/2023-10-26_BigDusty_test.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-26_​BigDusty_test.ahk.​txt</code></b><br>
AutoHotkey-tekst til test.txt<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-26_BigDusty_test.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2023-10-26_BigDusty_test.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 26. oktober 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-26_​BigDusty_test.txt</code></b><br>
Prøvedata fra den senere søgning<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-28_BigDusty_test.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · materials/members/2023-10-28_BigDusty_test.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-28_​BigDusty_test.txt</code></b><br>
Prøvedata fra den senere søgning<br>
Original · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>28. oktober 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members"><img src="../../.github/readme/links/link-inline-files-15-da.avif" height="28" alt="Åbn mappe · BigDusty_Inside_N · 15 filer"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 28. oktober 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 7. november 2023, BigDusty"></a></td><td colspan="2" valign="middle"><code>BigDusty_Inside_N</code> (1-13, 17-18)<br>
AutoHotkey som tekst til de enkelte dele<br>
BigDusty<br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>28. oktober 2023</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>7. november 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-29_DarkMatter_missing.txt"><img src="../../.github/readme/links/link-inline-file-da.avif" height="28" alt="Fil · tools/members/2023-10-29_DarkMatter_missing.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767"><img src="../../.github/readme/links/link-inline-message-da.avif" height="28" alt="Besked · Discord, 29. oktober 2023, DarkMatter"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-29_​DarkMatter_​missing.txt</code></b><br>
Wolfram-kode fra et skærmbillede uden den lokale mappesti<br>
Genskabt til kortet efter DarkMatter<br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>29. oktober 2023</sub></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Link</th><th colspan="2" valign="middle">Af · Hvad det er</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://www.autohotkey.com/"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · AutoHotkey"></a></td><td width="880" colspan="2" valign="middle"><b>AutoHotkey</b><br>
BigDusty brugte det til at lede efter andre koder</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-inline-web-da.avif" height="28" alt="Webside · Mathematica"></a></td><td colspan="2" valign="middle"><b>Mathematica</b><br>
DarkMatter sammenlignede listerne i Wolfram Language</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-current-medium.avif"><img src="../../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="README.ru.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-medium.avif"><img src="../../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
