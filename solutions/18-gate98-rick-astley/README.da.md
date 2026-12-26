<div align="center">

# Rick Astley i støjen fra gate/98

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

De seks farver i mappe 12 viser en sti. Et andet sted på samme billede ses en person. Sammenlign den røde kanal, portrættet og de rettede farver.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=rick-astley-gate-98-picture)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Læg [mappe 12](../12-gate98-six-layers) ved siden af denne mappe. Begge bruger samme [gate98.png](../12-gate98-six-layers/materials/gate98.png). Tæl fra nul i øverste venstre hjørne.

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `18-gate98-rick-astley`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/values_200_207.py

Sammenlign `out` med [facit](result). Hvis PNG-filen ligger et andet sted, skal du tilføje stien i anførselstegn. Programmet tjekker hele den røde og den samlede version før farveskiftet.

**Otte ekstra billeder.** Tilføj `--sheets` til kommandoen for at genskabe de to RGB-lag fra <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa**, 25. april 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987)). Så får du også de seks oversigter fra <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** fra 27. april 2026. Udsnittene ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540)) bruger felter på 4 × 4. De fulde billeder ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785)) bruger felter på 8 × 8. Programmet tjekker alle billedpunkter mod originalerne og gemmer billederne i `out/sheets`.

<div align="center">

## Det har du fra starten

</div>

Den 25. april 2026 så <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** et omrids nær midten ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810)). Brug række 1025 til 2048, når du tæller fra en. Programmet kalder dem række 1024 til 2047.

<div align="center">

## Trin for trin

</div>

### 1. Se på to bit i den røde kanal

<img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** foreslog en Rickroll den 25. april 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987)). Dagen efter nævnte Indruna Rick Astley ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497797707753062410)). Åbn filerne, der ender på `R_bitplane_1.png` og `R_bitplane_2.png`. Dividér rød med 2 eller 4, og behold heltalsdelen. Ulige giver hvid og lige giver sort. Programmet sammenligner begge lag med billederne fra Kappa.

<p align="center">
<img src="result/1_planes.png" width="760" alt="Røde bit 1 og 2">
</p>

### 2. Tæl værdier i ét kvadrat

Den 27. april 2026 skilte <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** kanalerne ad ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540)) og viste optællingen i 4 × 4 felter ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035)). Brug farvepipetten i GIMP uden gennemsnit. Begynd ved kolonne 900, række 1356. Læs 16 røde værdier i fire rækker. Behold kun 200 til 207. Brug den hyppigste værdi. Ved lighed bruges den første i læseretningen. Et tomt felt giver sort. Her findes 202 fem gange.

<p align="center">
<img src="result/2_square.png" width="760" alt="Fem målinger på 202">
</p>

### 3. Saml kanalerne

Den 27. april 2026 gav <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** 200 lysstyrken 8/8 og 207 lysstyrken 1/8 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886)). Træk værdien fra 208, og dividér med 8. Gang med 255, og afrund. Her får du 191. Gentag for grøn og blå. Programmet samler kanalerne og tjekker hvert punkt mod farvebilledet ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498134297209733151)).

<p align="center">
<img src="result/3_channels.png" width="760" alt="Udsnit fra tre kanaler">
</p>

### 4. Kontrollér farverne

Den 27. april 2026 fandt <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** billedet ved 2:21 i Never Gonna Give You Up ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498421988899946726)) og drejede farvetonen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498446592938741860)). Indlægget angiver ikke skiftet i skala. Giv 200 værdien 1/8 og 207 værdien 8/8 for at genskabe det andet billede. Lad manglende værdier stå på nul. Træk hver kanalværdi fra summen af den højeste og laveste værdi. Afrund først til sidst. Af 393.216 værdier afviger 1.914 med én. Figuren viser midten før og efter.

<p align="center">
<img src="result/4_hue.png" width="760" alt="De to skalaer og forskellen i farvetone">
</p>

<div align="center">

## Sammenligningen i december

</div>

Den 24. december 2026 sammenlignede <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** en særskilt beregning ud fra støjen med billedet fra april. Her er det gemte resultat. Programmet gentager kun metoden fra april.

<p align="center">
<img src="result/december.png" width="760" alt="Beregning fra december ved Kappa">
</p>

<div align="center">

## Det virkede ikke

</div>

Den 26. april 2026 tvivlede <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** på navnet, fordi skulderen så anderledes ud ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498023934019375344)). Den første skala gav også jakken en forkert farve.

<div align="center">

## Åbne spørgsmål

</div>

Hvorfor ses personen også ved 60? Det spurgte <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** om den 27. april 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498387674350751986)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** svarede, at billedet ses ved flere værdier, og at 200 til 207 gav et tydeligt resultat ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498388347368771604)). Den 8. maj spurgte <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa**, om navnet eller underteksterne gav et spor ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1502119355629043762)). **BigDusty** tvivlede ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1502132402003382313)). De gemte indlæg giver intet bekræftet svar.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 26 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/levels.txt](materials/levels.txt) | Lysstyrke i ottendedele | Genskabt til kortet efter DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886) |
| [tools/members/2026-04-27_DarkMatter_selection.png](tools/members/2026-04-27_DarkMatter_selection.png) | Beregning i Mathematica | Original af DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035) |
| [scripts/values_200_207.py](scripts/values_200_207.py) | Tæl værdier, og drej farvetonen | Genskabt til kortet efter Kappa og DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035) |
| [result/1_planes.png](result/1_planes.png) | Røde bit 1 og 2 | Resultat af `scripts/values_200_207.py` |
| [result/2_square.png](result/2_square.png) | Fem målinger på 202 | Resultat af `scripts/values_200_207.py` |
| [result/3_channels.png](result/3_channels.png) | Udsnit fra tre kanaler | Resultat af `scripts/values_200_207.py` |
| [result/4_hue.png](result/4_hue.png) | De to skalaer og forskellen i farvetone | Resultat af `scripts/values_200_207.py` |
| [result/red.png](result/red.png) | Rød | Resultat af `scripts/values_200_207.py` |
| [result/green.png](result/green.png) | Grøn | Resultat af `scripts/values_200_207.py` |
| [result/blue.png](result/blue.png) | Blå | Resultat af `scripts/values_200_207.py` |
| [result/combined.png](result/combined.png) | Tre kanaler samlet | Resultat af `scripts/values_200_207.py` |
| [result/turned.png](result/turned.png) | Rettede farver | Resultat af `scripts/values_200_207.py` |
| [result/counts.txt](result/counts.txt) | Sammenligning med april | Resultat af `scripts/values_200_207.py` |
| [result/december.png](result/december.png) | Beregning fra december ved Kappa | Lavet til kortet |
| [result/members/2026-04-25_Kappa_bitplane_G_b0.png](result/members/2026-04-25_Kappa_bitplane_G_b0.png) | G · 0 | Original af Kappa, [den 25. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987) |
| [result/members/2026-04-25_Kappa_bitplane_G_b2.png](result/members/2026-04-25_Kappa_bitplane_G_b2.png) | G · 2 | Original af Kappa, [den 25. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987) |
| [result/members/2026-04-25_Kappa_png_R_bitplane_1.png](result/members/2026-04-25_Kappa_png_R_bitplane_1.png) | R · 1 | Original af Kappa, [den 25. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810) |
| [result/members/2026-04-25_Kappa_png_R_bitplane_2.png](result/members/2026-04-25_Kappa_png_R_bitplane_2.png) | R · 2 | Original af Kappa, [den 25. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810) |
| [result/members/2026-04-27_DarkMatter_200to207.png](result/members/2026-04-27_DarkMatter_200to207.png) | RGB · 200...207 | Original af DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498134297209733151) |
| [result/members/2026-04-27_DarkMatter_red200to207.png](result/members/2026-04-27_DarkMatter_red200to207.png) | R · 200...207 | Original af DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886) |
| [result/members/2026-04-27_DarkMatter_rick_hue_inverted.png](result/members/2026-04-27_DarkMatter_rick_hue_inverted.png) | Rettet farvetone | Original af DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498446592938741860) |
| [materials/headings/detail.png](materials/headings/detail.png) | Kolonneoverskrifter · RGB · 1/4 | Genskabt til kortet efter DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540) |
| [materials/headings/blue.png](materials/headings/blue.png) | Kolonneoverskrifter · B · 1/8 | Genskabt til kortet efter DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/headings/green.png](materials/headings/green.png) | Kolonneoverskrifter · G · 1/8 | Genskabt til kortet efter DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/headings/red.png](materials/headings/red.png) | Kolonneoverskrifter · R · 1/8 | Genskabt til kortet efter DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/sheets.json](materials/sheets.json) | Kontrolsummer for otte originale billeder | Lavet til kortet |

</div>

</details>

<!-- /files -->

<div align="center">

## Sider og programmer med deres egen hjemmeside

</div>

<!-- links -->

<div align="center">

| Link | Af | Hvad det er |
| :--- | :--- | :--- |
| [Mathematica](https://www.wolfram.com/mathematica/) | Wolfram | DarkMatter brugte programmet til beregningen. |
| [GIMP](https://www.gimp.org/) |  | Brug menuerne i vejledningen. |

</div>

<!-- /links -->
