<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Принтер на macOS и стихотворение

</div>

<p align="center"><b>Принтер в INSIDE для macOS выдаёт точки и тире.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/book.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Пробелы помогают найти соответствующие строки в стихотворении Э. Э. Каммингса.</b><br>
Точки отмечают буквы сообщения.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=macos-printer-16-strings"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Два способа повторить решение

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · стихотворение"></a></td><td width="880" colspan="2" valign="middle"><b>Вручную.</b><br>
Откройте стихотворение рядом с <code>materials/masks.txt</code>.<br>
Выберите моноширинный шрифт.<br>
Сохраните только 16 строк в <code>poem.txt</code> в кодировке UTF-8.<br>
Сохраните знаки препинания и пробелы.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>С помощью Python 3.</b><br>
Откройте PowerShell в <code>16-macos-poem</code> и выполните команды.</td></tr>
</table>

<p align="center"><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```powershell
python -m pip install "Pillow>=10.1.0"
python scripts/poem_overlay.py poem.txt
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Совет</b><br>
Сравните файлы в <code>out</code> с образцами.<br>
Если у вас нет <code>poem.txt</code>, опустите имя файла в команде.<br>
Сценарий проверит только сохранённые позиции и 34 отмеченные буквы.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 июня 2020, kobutsu"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 июня 2020, oliver"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, shikshake"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-kobutsu.avif" width="24" align="absmiddle" alt="kobutsu"></picture>&nbsp;<b>kobutsu</b> &nbsp;<sub>24 июня 2020</sub><br>
<picture><img src="../../.github/readme/people-discord-oliver.avif" width="24" align="absmiddle" alt="oliver"></picture>&nbsp;<b>oliver</b> &nbsp;<sub>24 июня 2020</sub><br>
<picture><img src="../../media/faces/2e7da4591d4f451d.avif" width="24" align="absmiddle" alt="shikshake"></picture>&nbsp;<b>shikshake</b> &nbsp;<sub>25 июня 2020</sub><br>
<picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 июня 2020</sub><br>
24 июня 2020 года kobutsu сообщил о выпуске версии для macOS.<br>
Первую строку опубликовал oliver.<br>
25 июня shikshake насчитал 16 разных строк за 100 попыток.<br>
Возьмите порядок из списка aperson1.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Верните пробел</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 июня 2020</sub><br>
25 июня 2020 года Bob_blib заметил пропуск и сверился с таблицей.<br>
Разделите первые 12 тире пробелом после четвёртого.<br>
Сравните с <code>masks.txt</code>.<br>
Сценарий проверит эту единственную правку.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_space.png" width="760" alt="Пропущенный пробел"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Совместите пробелы</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, EitherOr"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-eitheror.avif" width="24" align="absmiddle" alt="EitherOr"></picture>&nbsp;<b>EitherOr</b> &nbsp;<sub>25 июня 2020</sub><br>
<picture><img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>25 июня 2020</sub><br>
25 июня 2020 года <b>EitherOr</b> предложил наложить точки на текст.<br>
Mykonos выбрал стихотворение по подсказке на окнах из папки 03.<br>
Учтите и знаки препинания.<br>
В первой строке группы из 4, 4, 4, 8 и 10 знаков.<br>
Подставьте под неё строку 11 принтера.<br>
Прочитайте буквы над шестью точками.<br>
Сценарий сопоставит длины групп для всех строк.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_overlay.png" width="760" alt="Строка 11 даёт HIBERN"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Прочитайте в порядке стихотворения</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, shikshake"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>25 июня 2020</sub><br>
<picture><img src="../../media/faces/2e7da4591d4f451d.avif" width="24" align="absmiddle" alt="shikshake"></picture>&nbsp;<b>shikshake</b> &nbsp;<sub>25 июня 2020</sub><br>
25 июня 2020 года Mykonos подобрал все 16 пар.<br>
Таблицу опубликовал shikshake.<br>
Прочитайте строки слева направо.<br>
Строки 12 и 16 не дают букв.<br>
Ответ опубликовал Mykonos.<br>
На схеме идут номер строки стихотворения, номер строки принтера и буквы.<br>
Сценарий сверит их с ответом.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_message.png" width="760" alt="Все 16 пар"></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Santi"></a><br>
<a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · исправленным файлом Bob_blib · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 июня 2020</sub><br>
<picture><img src="../../media/faces/5833876bf81b9af0.avif" width="24" align="absmiddle" alt="Santi"></picture>&nbsp;<b>Santi</b> &nbsp;<sub>25 июня 2020</sub><br>
<picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 июня 2020</sub><br>
25 июня 2020 года aperson1 усомнился в пользе пробелов.<br>
Без них длина строки не позволяет различить все пары.<br>
Таблица теперь возвращает HTTP 410.<br>
Копию строк 25 июня сохранил Santi.<br>
Эта копия совпадает с исправленным файлом Bob_blib.<br>
<code>2020-06-25_Bob_​blib_macos_​printer_codes_​corrected.txt</code></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2020, Santi"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>25 июня 2020</sub><br>
<picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 июня 2020</sub><br>
<picture><img src="../../media/faces/5833876bf81b9af0.avif" width="24" align="absmiddle" alt="Santi"></picture>&nbsp;<b>Santi</b> &nbsp;<sub>26 июня 2020</sub><br>
Были ли пробелы на самих распечатках?<br>
Об этом спросил <b>thingy</b> 25 июня 2020 года.<br>
В тот же день aperson1 ответил утвердительно.<br>
26 июня Santi показал наложение строк.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (11)</b></summary>

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/members/2020-06-25_aperson1_order.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_aperson1_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_​aperson1_order.txt</code></b><br>
Порядок находок<br>
Оригинал · <picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>25 июня 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2020-06-25_shikshake_codes.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_shikshake_codes.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, shikshake"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_​shikshake_codes.txt</code></b><br>
Первый список<br>
Оригинал · <picture><img src="../../media/faces/2e7da4591d4f451d.avif" width="24" align="absmiddle" alt="shikshake"></picture>&nbsp;<b>shikshake</b> &nbsp;<sub>25 июня 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2020-06-25_Twinysam_bits.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_Twinysam_bits.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, twinysam"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_​Twinysam_bits.txt</code></b><br>
Нули и единицы<br>
Оригинал: Twinysam<br>
<picture><img src="../../.github/readme/people-github-twinysam.avif" width="24" align="absmiddle" alt="twinysam"></picture>&nbsp;<b>twinysam</b> &nbsp;<sub>25 июня 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2020-06-25_Bob_​blib_macos_​printer_codes_​corrected.txt</code></b><br>
Исправленный список<br>
Оригинал · <picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 июня 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/masks.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/masks.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a></td><td colspan="2" valign="middle"><b><code>materials/masks.txt</code></b><br>
Точки и тире в текстовом файле<br>
Восстановлено для этой карты, основа: Bob_blib<br>
<picture><img src="../../media/faces/14403a659c7cab34.avif" width="24" align="absmiddle" alt="Bob_blib"></picture>&nbsp;<b>Bob&#95;blib</b> &nbsp;<sub>25 июня 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/positions.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/positions.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a></td><td colspan="2" valign="middle"><b><code>materials/​positions.txt</code></b><br>
Только отмеченные буквы<br>
Восстановлено для этой карты, основа: Mykonos<br>
<picture><img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>25 июня 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/poem_overlay.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/poem_overlay.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, EitherOr"></a></td><td colspan="2" valign="middle"><b><code>scripts/poem_​overlay.py</code></b><br>
Совместить пробелы<br>
Восстановлено для этой карты, основа: EitherOr, Mykonos и shikshake<br>
<picture><img src="../../.github/readme/people-discord-eitheror.avif" width="24" align="absmiddle" alt="EitherOr"></picture>&nbsp;<b>EitherOr</b> &nbsp;<sub>25 июня 2020</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_space.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_space.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_space.png</code></b><br>
Пропущенный пробел<br>
Результат <code>scripts/poem_​overlay.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_overlay.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_overlay.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_overlay.​png</code></b><br>
Строка 11 даёт HIBERN<br>
Результат <code>scripts/poem_​overlay.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_message.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_message.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_message.​png</code></b><br>
Все 16 пар<br>
Результат <code>scripts/poem_​overlay.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/letters.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · result/letters.txt"></a></td><td colspan="2" valign="middle"><b><code>result/letters.txt</code></b><br>
Все 34 буквы<br>
Результат <code>scripts/poem_​overlay.py</code></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Ссылка</th><th colspan="2" valign="middle">Автор · Что это</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · pity this busy monster, manunkind"></a></td><td width="880" colspan="2" valign="middle"><b>pity this busy monster, manunkind</b><br>
<picture><img src="../../.github/readme/initials/45.svg" width="24" align="absmiddle" alt="E. E. Cummings"></picture>&nbsp;<b>E. E. Cummings</b><br>
Mykonos взял текст стихотворения.</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
