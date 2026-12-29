<a id="top"></a>

<p align="center">
<a href="your-own-copy.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-en-medium.avif"><img src="../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-da-current-medium.avif"><img src="../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="your-own-copy.ru.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-ru-medium.avif"><img src="../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>

<p align="center">
<a href="../README.da.md"><img src="../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a>
</p>

<h1><picture><img src="../.github/readme/banner-copy-da.avif" width="100%" alt="Kør din egen kopi. Hjemmesiden på din egen computer"></picture></h1>

<p align="center"><b>Hjemmesiden kræver en lokal webserver.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="940" colspan="2" valign="middle"><b>Installér først Git og Python.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Kør kommandoerne i PowerShell.</b></td></tr>
</table>

```powershell
git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git
Set-Location INSIDE-ARG-Map
python -m http.server --bind 127.0.0.1
```

<p align="center"><b><code>http://127.0.0.1:8000/</code></b></p>

<p align="center">
<a href="http://127.0.0.1:8000/"><img src="../.github/readme/links/jump-map-da.avif" width="449" alt="Åbn kortet på din computer."></a>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>macOS · Linux</b><br>
På macOS og Linux skal du efter overførslen køre <code>cd INSIDE-ARG-Map</code> og <code>python3 -m http.server --bind 127.0.0.1</code>.</td></tr>
</table>

<a id="folders"></a>

<h2 align="center">Det ligger der i mapperne</h2>

<table>
<tr><td width="160" align="center"><code>data/</code></td><td width="852" colspan="2">fund, beskeder og forbindelser som gzip-komprimeret JSON</td></tr>
<tr><td align="center"><code>data/files/</code></td><td colspan="2">de filer, du kan hente, se nedenfor</td></tr>
<tr><td align="center"><code>find/</code><br>
<code>sticker/</code></td><td colspan="2">en lille side til hvert fund og hvert klistermærke</td></tr>
<tr><td align="center"><code>media/</code></td><td colspan="2">Billeder og lyde.<br>
Videoer og billeder i fuld størrelse ligger i et andet arkiv.</td></tr>
<tr><td align="center"><code>pages/</code></td><td colspan="2">de sider, du kan læse her på GitHub</td></tr>
<tr><td align="center"><code>solutions/</code></td><td colspan="2">løste gåder, du kan løse forfra, med filer og scripts</td></tr>
<tr><td align="center"><code>js/</code><br>
<code>css/</code><br>
<code>fonts/</code><br>
<code>start/</code></td><td colspan="2">scripts, stylesheets, skrifttyper og baggrundsbilleder</td></tr>
<tr><td align="center"><code>live/</code></td><td colspan="2">spillernes liste over klistermærker fra GitHub, som tjekkes én gang om dagen</td></tr>
</table>

<picture><img src="../.github/readme/links/divider-your-own-copy-1.svg" width="100%" alt=""></picture>

<a id="files"></a>

<h2 align="center">Kun fundene</h2>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>JSON</b><br>
Du behøver ikke hele hjemmesiden for at arbejde med fundene.<br>
På siden <b>Om kortet</b> kan du hente dem som JSON, printerens tegnrækker som ren tekst og alle fund som en bog.<br>
Vil du bygge noget med dem, så brug dem bare.</td></tr>
</table>

<p align="center">
<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=da#view=about"><img src="../.github/readme/links/jump-about-da.avif" width="449" alt="Om kortet"></a>
</p>

<a id="data"></a>

<h2 align="center">Data til videoer</h2>

<h3 align="center"><code>data/people.json</code></h3>

<table>
<tr><td width="132" align="center" valign="middle"><a href="../data/people.json"><img src="../.github/readme/links/link-inline-file-da.avif" height="28" alt="data/people.json"></a></td><td width="880" colspan="2" valign="middle">Hver person har ét <b><code>id</code></b>.<br>
I <b><code>lists.stickers</code></b> står bidragene under hvert sted.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/puzzle.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">I <b><code>lists.arg.items</code></b> står deltagerens trin.<br>
Hvert trin har en gåde, et bidrag og en kilde.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/people.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>arg_order</code></b> angiver rækkefølgen af navnene.<br>
Navnene øverst på ARG-siden har værdien <b><code>true</code></b> i <b><code>lists.arg.core</code></b>.<br>
Feltet <b><code>lists.arg.text</code></b> beskriver kort personens bidrag.</td></tr>
</table>

<h3 align="center"><code>data/hunt.json</code></h3>

<table>
<tr><td width="132" align="center" valign="middle"><a href="../data/hunt.json"><img src="../.github/readme/links/link-inline-file-da.avif" height="28" alt="data/hunt.json"></a></td><td width="880" colspan="2" valign="middle">Listen <b><code>arrivals</code></b> viser nummer, tegn, plads, dato og kilde.<br>
I <b><code>sum</code></b> står antallet af numre og pladser hver for sig.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/sticker.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>reported</code></b> samler meldinger uden fotos.<br>
<b><code>cards</code></b> beskriver tab og uafklarede sager.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/book.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">Brug <b><code>credits</code></b> til at nævne bidragyderne.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">Begge JSON-filer bruger UTF-8.<br>
Vælg <b><code>en</code></b>, <b><code>ru</code></b> eller <b><code>da</code></b> for oversatte felter.<br>
En manglende værdi står som <b><code>null</code></b> eller en tom liste.</td></tr>
</table>

<p align="center">
<a href="sticker-hunters.da.md"><img src="../.github/readme/links/jump-hunters-da.avif" width="449" alt="Bidrag til klistermærkejagten"></a>
<a href="puzzle-solvers.da.md"><img src="../.github/readme/links/jump-solvers-da.avif" width="449" alt="Bidrag til ARG’ens løsning"></a>
<a href="sticker-hunt.da.md"><img src="../.github/readme/links/jump-hunt-da.avif" width="449" alt="Jagten på klistermærker"></a>
<a href="sticker-hunt.da.md#credits"><img src="../.github/readme/links/jump-credits-da.avif" width="449" alt="Til videoskabere"></a>
</p>

<p align="center">
<a href="../README.da.md"><img src="../.github/readme/links/nav-home-da.avif" height="34" alt="Forside"></a> <a href="#top"><img src="../.github/readme/links/nav-top-da.avif" height="34" alt="Til toppen"></a>
</p>

<p align="center">
<a href="your-own-copy.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-en-medium.avif"><img src="../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-da-current-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-da-current-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-da-current-medium.avif"><img src="../.github/readme/links/language-da-current-wide.avif" width="33.33%" alt="Dansk"></picture><a href="your-own-copy.ru.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-ru-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-ru-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-ru-medium.avif"><img src="../.github/readme/links/language-ru-wide.avif" width="33.33%" alt="Русский"></picture></a>
</p>
