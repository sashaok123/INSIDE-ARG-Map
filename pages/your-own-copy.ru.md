<a id="top"></a>

<p align="center">
<a href="your-own-copy.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-en-medium.avif"><img src="../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="your-own-copy.da.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-da-medium.avif"><img src="../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-ru-current-medium.avif"><img src="../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../README.ru.md"><img src="../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<h1><picture><img src="../.github/readme/banner-copy-ru.avif" width="100%" alt="Запустить у себя. Весь сайт на своём компьютере"></picture></h1>

<p align="center"><b>Для сайта нужен локальный веб-сервер.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="940" colspan="2" valign="middle"><b>Сначала установите Git и Python.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Выполните команды в PowerShell.</b></td></tr>
</table>

```powershell
git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git
Set-Location INSIDE-ARG-Map
python -m http.server --bind 127.0.0.1
```

<p align="center"><b><code>http://127.0.0.1:8000/</code></b></p>

<p align="center">
<a href="http://127.0.0.1:8000/"><img src="../.github/readme/links/jump-map-ru.avif" width="449" alt="Откройте карту на своём компьютере."></a>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>macOS · Linux</b><br>
На macOS и Linux после загрузки выполните <code>cd INSIDE-ARG-Map</code> и <code>python3 -m http.server --bind 127.0.0.1</code>.</td></tr>
</table>

<a id="folders"></a>

<h2 align="center">Что лежит в папках</h2>

<table>
<tr><td width="160" align="center"><code>data/</code></td><td width="852" colspan="2">находки, сообщения и связи в JSON, сжатом gzip</td></tr>
<tr><td align="center"><code>data/files/</code></td><td colspan="2">файлы для скачивания, о них ниже</td></tr>
<tr><td align="center"><code>find/</code><br>
<code>sticker/</code></td><td colspan="2">по маленькой странице на каждую находку и каждый стикер</td></tr>
<tr><td align="center"><code>media/</code></td><td colspan="2">Картинки и звуки.<br>
У роликов и полноразмерных картинок отдельное хранилище.</td></tr>
<tr><td align="center"><code>pages/</code></td><td colspan="2">страницы, которые можно читать прямо на GitHub</td></tr>
<tr><td align="center"><code>solutions/</code></td><td colspan="2">решённые загадки, которые можно пройти заново, с файлами и скриптами</td></tr>
<tr><td align="center"><code>js/</code><br>
<code>css/</code><br>
<code>fonts/</code><br>
<code>start/</code></td><td colspan="2">скрипты, оформление, шрифты и фоновые картинки</td></tr>
<tr><td align="center"><code>live/</code></td><td colspan="2">список стикеров, который игроки ведут на GitHub, он проверяется раз в день</td></tr>
</table>

<picture><img src="../.github/readme/links/divider-your-own-copy-1.svg" width="100%" alt=""></picture>

<a id="files"></a>

<h2 align="center">Только находки</h2>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>JSON</b><br>
Чтобы работать с находками, весь сайт не нужен.<br>
На странице <b>Об этой карте</b> они лежат в JSON, там же строки принтера простым текстом и все находки в виде книги.<br>
Если захотите сделать из этого что-то своё, берите.</td></tr>
</table>

<p align="center">
<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=about"><img src="../.github/readme/links/jump-about-ru.avif" width="449" alt="Об этой карте"></a>
</p>

<a id="data"></a>

<h2 align="center">Данные для роликов</h2>

<h3 align="center"><code>data/people.json</code></h3>

<table>
<tr><td width="132" align="center" valign="middle"><a href="../data/people.json"><img src="../.github/readme/links/link-inline-file-ru.avif" height="28" alt="data/people.json"></a></td><td width="880" colspan="2" valign="middle">У каждого участника один ключ <b><code>id</code></b>.<br>
В <b><code>lists.stickers</code></b> дела сгруппированы по площадкам.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/puzzle.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">В <b><code>lists.arg.items</code></b> перечислены шаги участника.<br>
Для каждого шага указаны загадка, вклад и источник.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/people.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">Массив <b><code>arg_order</code></b> задаёт порядок имён.<br>
Участники из начала страницы ARG отмечены значением <b><code>true</code></b> в поле <b><code>lists.arg.core</code></b>.<br>
В поле <b><code>lists.arg.text</code></b> кратко описан вклад участника.</td></tr>
</table>

<h3 align="center"><code>data/hunt.json</code></h3>

<table>
<tr><td width="132" align="center" valign="middle"><a href="../data/hunt.json"><img src="../.github/readme/links/link-inline-file-ru.avif" height="28" alt="data/hunt.json"></a></td><td width="880" colspan="2" valign="middle">В <b><code>arrivals</code></b> указаны номер стикера, знак, место, дата и источник.<br>
В <b><code>sum</code></b> номера и места посчитаны отдельно.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/sticker.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">В <b><code>reported</code></b> собраны сообщения без фото.<br>
В <b><code>cards</code></b> описаны потери и случаи без ответа.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/book.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">Имена для титров есть в <b><code>credits</code></b>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle">Оба файла JSON записаны в UTF-8.<br>
В полях с переводами выберите <b><code>en</code></b>, <b><code>ru</code></b> или <b><code>da</code></b>.<br>
Если данных нет, стоит <b><code>null</code></b> или пустой список.</td></tr>
</table>

<p align="center">
<a href="sticker-hunters.ru.md"><img src="../.github/readme/links/jump-hunters-ru.avif" width="449" alt="Вклад в охоту на стикеры"></a>
<a href="puzzle-solvers.ru.md"><img src="../.github/readme/links/jump-solvers-ru.avif" width="449" alt="Вклад в разгадку ARG"></a>
<a href="sticker-hunt.ru.md"><img src="../.github/readme/links/jump-hunt-ru.avif" width="449" alt="Охота на стикеры"></a>
<a href="sticker-hunt.ru.md#credits"><img src="../.github/readme/links/jump-credits-ru.avif" width="449" alt="Для авторов роликов"></a>
</p>

<p align="center">
<a href="../README.ru.md"><img src="../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="your-own-copy.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-en-medium.avif"><img src="../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="your-own-copy.da.md"><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-da-medium.avif"><img src="../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../.github/readme/links/language-ru-current-medium.avif"><img src="../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
