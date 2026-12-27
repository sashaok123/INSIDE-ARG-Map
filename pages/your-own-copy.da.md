<a id="top"></a>

<p align="center">
<a href="../README.da.md"><img src="../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="your-own-copy.md"><img src="../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="your-own-copy.ru.md"><img src="../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a>
</p>

<h1><img src="../.github/readme/banner-copy-da.avif" width="100%" alt="Kør din egen kopi. Hjemmesiden på din egen computer"></h1>

Hjemmesiden kræver en lokal webserver.<br>
Installér først Git og Python.

Kør kommandoerne i PowerShell.

1. `git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git`
2. `Set-Location INSIDE-ARG-Map`
3. `python -m http.server --bind 127.0.0.1`

`http://127.0.0.1:8000/`

<p align="center">
<a href="http://127.0.0.1:8000/"><img src="../.github/readme/links/jump-map-da.avif" width="449" alt="Åbn kortet på din computer."></a>
</p>

På macOS og Linux skal du efter overførslen køre `cd INSIDE-ARG-Map` og `python3 -m http.server --bind 127.0.0.1`.

<a id="folders"></a>

## Det ligger der i mapperne

- `data/`<br>
  fund, beskeder og forbindelser som gzip-komprimeret JSON
- `data/files/`<br>
  de filer, du kan hente, se nedenfor
- `find/`, `sticker/`<br>
  en lille side til hvert fund og hvert klistermærke
- `media/`<br>
  Billeder og lyde.<br>
Videoer og billeder i fuld størrelse ligger i et andet arkiv.
- `pages/`<br>
  de sider, du kan læse her på GitHub
- `solutions/`<br>
  løste gåder, du kan løse forfra, med filer og scripts
- `js/`, `css/`, `fonts/`, `start/`<br>
  scripts, stylesheets, skrifttyper og baggrundsbilleder
- `live/`<br>
  spillernes liste over klistermærker fra GitHub, som tjekkes én gang om dagen

<img src="../.github/readme/links/divider-your-own-copy-1.svg" width="100%" alt="">

<a id="files"></a>

## Kun fundene

Du behøver ikke hele hjemmesiden for at arbejde med fundene.<br>
På siden **Om kortet** kan du hente dem som JSON, printerens tegnrækker som ren tekst og alle fund som en bog.<br>
Vil du bygge noget med dem, så brug dem bare.

<p align="center">
<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=about"><img src="../.github/readme/links/jump-about-da.avif" width="449" alt="Om kortet"></a>
</p>

<a id="data"></a>

## Data til videoer

### `data/people.json`

Hver person har ét `id`.<br>
I `lists.stickers` står bidragene under hvert sted.<br>
I `lists.arg.items` står deltagerens trin.<br>
Hvert trin har en gåde, et bidrag og en kilde.<br>
`arg_order` angiver rækkefølgen af navnene.

<a href="../data/people.json"><img src="../.github/readme/links/link-file-da.avif" height="28" alt="data/people.json"></a>

Navnene øverst på ARG-siden har værdien `true` i `lists.arg.core`.<br>
Feltet `lists.arg.text` beskriver kort personens bidrag.

### `data/hunt.json`

Listen `arrivals` viser nummer, tegn, plads, dato og kilde.<br>
I `sum` står antallet af numre og pladser hver for sig.<br>
`reported` samler meldinger uden fotos.<br>
`cards` beskriver tab og uafklarede sager.<br>
Brug `credits` til at nævne bidragyderne.

<a href="../data/hunt.json"><img src="../.github/readme/links/link-file-da.avif" height="28" alt="data/hunt.json"></a>

Begge JSON-filer bruger UTF-8.<br>
Vælg `en`, `ru` eller `da` for oversatte felter.<br>
En manglende værdi står som `null` eller en tom liste.

<p align="center">
<a href="sticker-hunters.da.md"><img src="../.github/readme/links/jump-hunters-da.avif" width="449" alt="Bidrag til klistermærkejagten"></a>
<a href="puzzle-solvers.da.md"><img src="../.github/readme/links/jump-solvers-da.avif" width="449" alt="Bidrag til ARG’ens løsning"></a>
<a href="sticker-hunt.da.md"><img src="../.github/readme/links/jump-hunt-da.avif" width="449" alt="Jagten på klistermærker"></a>
<a href="sticker-hunt.da.md#credits"><img src="../.github/readme/links/jump-credits-da.avif" width="449" alt="Til videoskabere"></a>
</p>

<p align="center">
<a href="../README.da.md"><img src="../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="your-own-copy.md"><img src="../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <img src="../.github/readme/links/nav-da-now-en.avif" height="34" alt="Dansk"> <a href="your-own-copy.ru.md"><img src="../.github/readme/links/nav-ru-en.avif" height="34" alt="Русский"></a> <a href="#top"><img src="../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a>
</p>
