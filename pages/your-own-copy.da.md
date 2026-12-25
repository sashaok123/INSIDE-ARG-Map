<p align="center">
<a href="your-own-copy.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-en-light.avif"><img src="../.github/readme/lang-en-dark.avif" height="39" alt="English"></picture></a>
<a href="your-own-copy.da.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-da-now-light.avif"><img src="../.github/readme/lang-da-now-dark.avif" height="39" alt="Dansk"></picture></a>
<a href="your-own-copy.ru.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-ru-light.avif"><img src="../.github/readme/lang-ru-dark.avif" height="39" alt="Русский"></picture></a>
</p>

<h1><img src="../.github/readme/banner-copy-da.avif" width="100%" alt="Kør din egen kopi. Hjemmesiden på din egen computer"></h1>

<p align="center">
<a href="../README.da.md">Forsiden</a> |
<a href="solved-puzzles.da.md">Løste gåder</a> |
<a href="still-open.da.md">Ikke løst endnu</a> |
<a href="stickers.da.md">Klistermærkerne</a> |
<a href="cut-from-the-game.da.md">Klippet ud af spillet</a> |
<a href="thanks.da.md">Tak og kilder</a> |
<b>Kør din egen kopi</b>
</p>

Hjemmesiden er en mappe med færdige filer. Den skal køre på en webserver. Det er ikke nok at dobbeltklikke på `index.html`. Har du Git og Python installeret, så kør:

```sh
git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git
cd INSIDE-ARG-Map
python -m http.server
```

På macOS og Linux kan den sidste kommando hedde `python3 -m http.server`. Åbn derefter http://localhost:8000. Du henter i alt nogle hundrede megabyte, mest billeder.

<a id="folders"></a>

<div align="center">

## Det ligger der i mapperne

</div>

<div align="center">

| Mappe | Indhold |
| :--- | :--- |
| `data/` | fund, beskeder og forbindelser som gzip-komprimeret JSON |
| `data/files/` | de filer, du kan hente, se nedenfor |
| `find/`, `sticker/` | en lille side til hvert fund og hvert klistermærke |
| `media/` | billeder og klip |
| `pages/` | de sider, du kan læse her på GitHub |
| `solutions/` | løste gåder, du kan løse forfra, med filer og scripts |
| `js/`, `css/`, `fonts/`, `start/` | scripts, stylesheets, skrifttyper og baggrundsbilleder |
| `live/` | spillernes liste over klistermærker fra GitHub, som tjekkes én gang om dagen |

</div>

---

<a id="files"></a>

<div align="center">

## Kun fundene

</div>

Du behøver ikke hele hjemmesiden for at arbejde med fundene. På siden [Om kortet](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=about) kan du hente dem som JSON, printerens tegnrækker som ren tekst og alle fund som en bog. Vil du bygge noget med dem, så brug dem bare.

<p align="center">
<a href="../README.da.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/button-front-da-light.avif"><img src="../.github/readme/button-front-da-dark.avif" height="44" alt="Forsiden"></picture></a>
</p>

<p align="center">
Forrige side: <a href="thanks.da.md">Tak og kilder</a>
</p>
