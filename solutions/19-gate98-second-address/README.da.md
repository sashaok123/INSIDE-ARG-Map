<div align="center">

# Den samme sti står to steder i gate/98

</div>

<div align="center">

[English](README.md) · Dansk · [Русский](README.ru.md)

</div>

I 2019 læste gruppen en sti ud fra seks farver i mappe 12. I 2026 fandt de første linje igen i de mørke punkter længere nede. Den anden linje er næsten helt skjult.

- [Gåden på kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=flow&find=text-repo-sys-activate-shutdown-prot)
- [Alle løste gåder](../README.da.md)

<div align="center">

## To måder at prøve løsningen på

</div>

**I hånden.** Læg [mappe 12](../12-gate98-six-layers) ved siden af denne mappe. Begge bruger samme [gate98.png](../12-gate98-six-layers/materials/gate98.png). Tæl fra nul i øverste venstre hjørne.

**Med Python 3.** [Hent en enkelt mappe](../README.da.md#one-folder). Åbn PowerShell i `19-gate98-second-address`, og kør disse kommandoer.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/second_address.py

Sammenlign `out` med [facit](result). Du kan også angive stien til PNG-filen i anførselstegn efter kommandoen. Kontrollér udsnittet på 1.409 × 537 punkter. Læs selv bogstaverne.

<div align="center">

## Det har du fra starten

</div>

Den 20. december 2025 vendte <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** farverne og beholdt de lyseste punkter ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643)). Den 25. april 2026 pegede EropKol på mulige bogstaver i den nederste halvdel ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151)). Åbn den oprindelige PNG-fil. Brug kun JPG-filen til sammenligning.

<div align="center">

## Trin for trin

</div>

### 1. Behold værdien 1

Den 27. april 2026 beholdt **ripecentipede** kun værdien 1 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699)). Vælg Farver → Komponenter → Dekomponér → RGB i GIMP. Vælg Tærskel i hvert lag med begge grænser på 1. Værdien 1 bliver til 255. Resten bliver nul. Sammensæt lagene i rækkefølgen blå, grøn, rød. Vi fandt rækkefølgen ved at sammenligne alle 756.633 punkter i det viste udsnit. Eksemplet begynder ved `(3,2972)`. Programmet tjekker udsnittet mod `value1.png`.

<p align="center">
<img src="result/1_filter.png" width="760" alt="Et udsnit før og efter filteret">
</p>

### 2. Gør billedet lavere

Den 27. april 2026 læste **ripecentipede** starten ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498371498392551487)). <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** bekræftede `REPO/SYS/ACTIVATE_SHU` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280)). Beskær billedet til de nederste 2048 × 2048 punkter. Vælg Billede → Skalér billede i GIMP. Fjern forbindelsen mellem målene, og sæt højden til 512. Bevar bredden på 2048. Programmet vælger den højeste værdi for hver fire punkter lodret. GIMP kan vise svagere prikker. Se række 212 til 369 i `lower.png`.

<p align="center">
<img src="result/2_quarter.png" width="760" alt="Rækken af bogstaver">
</p>

### 3. Sammenlign teksten

Den 27. april 2026 skrev <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** hele første linje og bemærkede den stiplede linje ovenover ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144)). Sammenlign med `2_address.png` i mappe 12. Vi talte kanalværdier på 1 i felter på 4 × 4 i række 3060 til 3319. Teksten under billedet er fra DarkMatter. Programmet genkender ikke bogstaver.

<p align="center">
<img src="result/3_reading.png" width="760" alt="Prikker og tekst">
</p>

<div align="center">

## Det ses af anden linje

</div>

Den 27. april 2026 ledte <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** lige under teksten ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498374644703432856)). En særskilt kontrol til kortet den 24. december viste tre streger ved `y`, `g` og `y`. Sammenlign med `OCOL/PROT6y723g90ty9r80234` i mappe 12. Resten af teksten stammer fra 2019. Figuren viser den særskilte kontrol.

<p align="center">
<img src="result/december.png" width="760" alt="Tre nedstreger i december">
</p>

<div align="center">

## Det virkede ikke

</div>

Udsnittet fra april gav ikke hele anden linje. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** foreslog, at striben skjulte en del af stien ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144)).

<div align="center">

## Åbne spørgsmål

</div>

Var stien ny? Det spurgte Man om den 27. april 2026 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498379182898544763)). <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** henviste samme dag til fundet fra 2019 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498379214011760942)). **AsinoEsel** havde delt stien på Steam den 17. april 2019 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1679189548052448061)). Gruppen havde fundet en anden kopi af teksten.

<div align="center">

## Filerne i mappen

</div>

<!-- files -->

<details>
<summary><b>Vis alle 14 filer</b></summary>

<div align="center">

| Fil | Hvad det er | Hvor den kommer fra |
| :--- | :--- | :--- |
| [materials/window.txt](materials/window.txt) | Kolonne, række, bredde og højde | Genskabt til kortet efter ripecentipede, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [scripts/second_address.py](scripts/second_address.py) | Vælg prikkerne, og sammenlign dem | Genskabt til kortet efter ripecentipede, EropKol og DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [result/1_filter.png](result/1_filter.png) | Et udsnit før og efter filteret | Resultat af `scripts/second_address.py` |
| [result/window.png](result/window.png) | Udsnittet genskabt | Resultat af `scripts/second_address.py` |
| [result/lower.png](result/lower.png) | Nederste halvdel i en fjerdedel af højden | Resultat af `scripts/second_address.py` |
| [result/2_quarter.png](result/2_quarter.png) | Rækken af bogstaver | Resultat af `scripts/second_address.py` |
| [result/3_reading.png](result/3_reading.png) | Prikker og tekst | Resultat af `scripts/second_address.py` |
| [result/reading.txt](result/reading.txt) | Antal punkter og tekst | Resultat af `scripts/second_address.py` |
| [result/december.png](result/december.png) | Tre nedstreger i december | Lavet til kortet |
| [result/members/2025-12-20_EropKol_thing.jpg](result/members/2025-12-20_EropKol_thing.jpg) | Første spor | Original af EropKol, [den 20. december 2025](https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643) |
| [result/members/2026-04-25_EropKol_letters.png](result/members/2026-04-25_EropKol_letters.png) | Mulige bogstaver | Original af EropKol, [den 25. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151) |
| [result/members/2026-04-27_ripecentipede_value1.png](result/members/2026-04-27_ripecentipede_value1.png) | Kun værdier på 1 | Original af ripecentipede, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [result/members/2026-04-27_EropKol_part.png](result/members/2026-04-27_EropKol_part.png) | De første bogstaver | Original af EropKol, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280) |
| [result/members/2026-04-27_DarkMatter_line.png](result/members/2026-04-27_DarkMatter_line.png) | Den stiplede linje | Original af DarkMatter, [den 27. april 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144) |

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
| [GIMP](https://www.gimp.org/) |  | Brug menuerne i vejledningen. |

</div>

<!-- /links -->
