<a id="top"></a>

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a></p>

<div align="center">

# Den samme sti står to steder i gate/98

</div>

I 2019 læste gruppen en sti ud fra seks farver i mappe 12. I 2026 fandt de første linje igen i de mørke punkter længere nede. Den anden linje er næsten helt skjult.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&amp;find=text-repo-sys-activate-shutdown-prot"><img src="../../.github/readme/links/jump-puzzle-map-da.avif" width="449" alt="Gåden på kortet"></a> <a href="../README.da.md"><img src="../../.github/readme/links/jump-solved-da.avif" width="449" alt="Alle løste gåder"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Læg mappe 12 ved siden af denne mappe. Begge bruger samme <code>gate98.png</code>. Tæl fra nul i øverste venstre hjørne.<br>13. april 2019, SSSZmeY · <code>gate98.png</code> <a href="../12-gate98-six-layers/materials/gate98.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · gate98.png · ../12-gate98-six-layers/materials/gate98.png"></a><br><a href="../12-gate98-six-layers"><img src="../../.github/readme/links/jump-folder-12-da.avif" width="449" alt="Mappe 12"></a>

**Med Python 3.**<br><a href="../README.da.md#one-folder"><img src="../../.github/readme/links/jump-folder-da.avif" width="449" alt="Hent én mappe"></a><br>Åbn PowerShell i `19-gate98-second-address`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/second_address.py

Sammenlign `out` med facit. Du kan også angive stien til PNG-filen i anførselstegn efter kommandoen. Kontrollér udsnittet på 1.409 × 537 punkter. Læs selv bogstaverne.<br><a href="result"><img src="../../.github/readme/links/jump-results-da.avif" width="449" alt="Resultater"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Det har du fra starten

</div>

Den 20. december 2025 vendte <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar for EropKol">&nbsp;**EropKol** farverne og beholdt de lyseste punkter. Den 25. april 2026 pegede EropKol på mulige bogstaver i den nederste halvdel. Åbn den oprindelige PNG-fil. Brug kun JPG-filen til sammenligning.<br>20. december 2025, EropKol <a href="https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 20. december 2025, EropKol"></a><br>25. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. april 2026, EropKol"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Trin for trin

</div>

### 1. Behold værdien 1

Den 27. april 2026 beholdt **ripecentipede** kun værdien 1. Vælg Farver → Komponenter → Dekomponér → RGB i GIMP. Vælg Tærskel i hvert lag med begge grænser på 1. Værdien 1 bliver til 255. Resten bliver nul. Sammensæt lagene i rækkefølgen blå, grøn, rød. Vi fandt rækkefølgen ved at sammenligne alle 756.633 punkter i det viste udsnit. Eksemplet begynder ved `(3,2972)`. Programmet tjekker udsnittet mod `value1.png`.<br>27. april 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, ripecentipede"></a>

<p align="center">
<img src="result/1_filter.png" width="760" alt="Et udsnit før og efter filteret">
</p>

### 2. Gør billedet lavere

Den 27. april 2026 læste **ripecentipede** starten. <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar for EropKol">&nbsp;**EropKol** bekræftede `REPO/SYS/ACTIVATE_SHU`. Beskær billedet til de nederste 2048 × 2048 punkter. Vælg Billede → Skalér billede i GIMP. Fjern forbindelsen mellem målene, og sæt højden til 512. Bevar bredden på 2048. Programmet vælger den højeste værdi for hver fire punkter lodret. GIMP kan vise svagere prikker. Se række 212 til 369 i `lower.png`.<br>27. april 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371498392551487"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, ripecentipede"></a><br>27. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, EropKol"></a>

<p align="center">
<a href="result/2_quarter.png"><img src="../../.github/readme/solutions/step-19-2_quarter.avif" width="760" alt="Åbn hele billedet. Rækken af bogstaver"></a>
</p>

### 3. Sammenlign teksten

Den 27. april 2026 skrev <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** hele første linje og bemærkede den stiplede linje ovenover. Sammenlign med `2_address.png` i mappe 12. Vi talte kanalværdier på 1 i felter på 4 × 4 i række 3060 til 3319. Teksten under billedet er fra DarkMatter. Programmet genkender ikke bogstaver.<br>27. april 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, DarkMatter"></a>

<p align="center">
<a href="result/3_reading.png"><img src="../../.github/readme/solutions/step-19-3_reading.avif" width="760" alt="Åbn hele billedet. Prikker og tekst"></a>
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Det ses af anden linje

</div>

Den 27. april 2026 ledte <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar for EropKol">&nbsp;**EropKol** lige under teksten. En særskilt kontrol til kortet den 24. december viste tre streger ved `y`, `g` og `y`. Sammenlign med `OCOL/PROT6y723g90ty9r80234` i mappe 12. Resten af teksten stammer fra 2019. Figuren viser den særskilte kontrol.<br>27. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498374644703432856"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, EropKol"></a>

<p align="center">
<a href="result/december.png"><img src="../../.github/readme/solutions/step-19-december.avif" width="760" alt="Åbn hele billedet. Tre nedstreger i december"></a>
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Det virkede ikke

</div>

Udsnittet fra april gav ikke hele anden linje. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Avatar for DarkMatter">&nbsp;**DarkMatter** foreslog, at striben skjulte en del af stien.<br>27. april 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, DarkMatter"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Åbne spørgsmål

</div>

Var stien ny? Det spurgte Man om den 27. april 2026. <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Avatar for EropKol">&nbsp;**EropKol** henviste samme dag til fundet fra 2019. **AsinoEsel** havde delt stien på Steam den 17. april 2019. Gruppen havde fundet en anden kopi af teksten.<br>27. april 2026, Man <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498379182898544763"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, Man"></a><br>27. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498379214011760942"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, EropKol"></a><br>17. april 2019, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1679189548052448061"><img src="../../.github/readme/links/link-discussion-da.avif" height="28" alt="Debat · Steam, 17. april 2019, AsinoEsel"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 14 filer</b></summary>

<div align="center">

| Fil · Hvad det er · Hvor den kommer fra |
| :--- |
| <code>materials/<wbr>window.txt</code> <a href="materials/window.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · materials/window.txt"></a><br>Kolonne, række, bredde og højde<br>Genskabt til kortet efter ripecentipede<br>27. april 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, ripecentipede"></a> |
| <code>scripts/<wbr>second_<wbr>address.py</code> <a href="scripts/second_address.py"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · scripts/second_address.py"></a><br>Vælg prikkerne, og sammenlign dem<br>Genskabt til kortet efter ripecentipede, EropKol og DarkMatter<br>27. april 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, ripecentipede"></a> |
| <code>result/<wbr>1_<wbr>filter.png</code> <a href="result/1_filter.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/1_filter.png"></a><br>Et udsnit før og efter filteret<br>Resultat af `scripts/second_address.py` |
| <code>result/<wbr>window.png</code> <a href="result/window.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/window.png"></a><br>Udsnittet genskabt<br>Resultat af `scripts/second_address.py` |
| <code>result/<wbr>lower.png</code> <a href="result/lower.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/lower.png"></a><br>Nederste halvdel i en fjerdedel af højden<br>Resultat af `scripts/second_address.py` |
| <code>result/<wbr>2_<wbr>quarter.png</code> <a href="result/2_quarter.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/2_quarter.png"></a><br>Rækken af bogstaver<br>Resultat af `scripts/second_address.py` |
| <code>result/<wbr>3_<wbr>reading.png</code> <a href="result/3_reading.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/3_reading.png"></a><br>Prikker og tekst<br>Resultat af `scripts/second_address.py` |
| <code>result/<wbr>reading.txt</code> <a href="result/reading.txt"><img src="../../.github/readme/links/link-file-da.avif" height="28" alt="Fil · result/reading.txt"></a><br>Antal punkter og tekst<br>Resultat af `scripts/second_address.py` |
| <code>result/<wbr>december.png</code> <a href="result/december.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/december.png"></a><br>Tre nedstreger i december<br>Lavet til kortet |
| <code>result/<wbr>members/<wbr>2025-12-20_<wbr>EropKol_<wbr>thing.jpg</code> <a href="result/members/2025-12-20_EropKol_thing.jpg"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2025-12-20_EropKol_thing.jpg"></a><br>Første spor<br>Original · 20. december 2025, EropKol <a href="https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 20. december 2025, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-25_<wbr>EropKol_<wbr>letters.png</code> <a href="result/members/2026-04-25_EropKol_letters.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2026-04-25_EropKol_letters.png"></a><br>Mulige bogstaver<br>Original · 25. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 25. april 2026, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>ripecentipede_<wbr>value1.png</code> <a href="result/members/2026-04-27_ripecentipede_value1.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2026-04-27_ripecentipede_value1.png"></a><br>Kun værdier på 1<br>Original · 27. april 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, ripecentipede"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>EropKol_<wbr>part.png</code> <a href="result/members/2026-04-27_EropKol_part.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2026-04-27_EropKol_part.png"></a><br>De første bogstaver<br>Original · 27. april 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>DarkMatter_<wbr>line.png</code> <a href="result/members/2026-04-27_DarkMatter_line.png"><img src="../../.github/readme/links/link-image-da.avif" height="28" alt="Billede · result/members/2026-04-27_DarkMatter_line.png"></a><br>Den stiplede linje<br>Original · 27. april 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-da.avif" height="28" alt="Besked · Discord, 27. april 2026, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link · Af · Hvad det er |
| :--- |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-da.avif" height="28" alt="Webside · GIMP"></a><br>Brug menuerne i vejledningen. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.da.md"><img src="../../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="README.ru.md"><img src="../../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a></p>
