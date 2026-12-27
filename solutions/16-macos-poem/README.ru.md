<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Принтер на macOS и стихотворение

</div>

Принтер в INSIDE для macOS выдаёт точки и тире. Пробелы помогают найти соответствующие строки в стихотворении Э. Э. Каммингса. Точки отмечают буквы сообщения.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=macos-printer-16-strings"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте стихотворение рядом с `materials/masks.txt`. Выберите моноширинный шрифт. Сохраните только 16 строк в `poem.txt` в кодировке UTF-8. Сохраните знаки препинания и пробелы.<br>стихотворение <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · стихотворение"></a>

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `16-macos-poem` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/poem_overlay.py poem.txt

Сравните файлы в `out` с образцами. Если у вас нет `poem.txt`, опустите имя файла в команде. Сценарий проверит только сохранённые позиции и 34 отмеченные буквы.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

24 июня 2020 года kobutsu сообщил о выпуске версии для macOS. Первую строку опубликовал oliver. 25 июня <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="Аватар shikshake">&nbsp;**shikshake** насчитал 16 разных строк за 100 попыток. Возьмите порядок из списка <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Аватар aperson1">&nbsp;**aperson1**.<br>24 июня 2020, kobutsu <a href="https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 июня 2020, kobutsu"></a><br>24 июня 2020, oliver <a href="https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 июня 2020, oliver"></a><br>25 июня 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, shikshake"></a><br>25 июня 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Верните пробел

25 июня 2020 года <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Аватар Bob_blib">&nbsp;**Bob_blib** заметил пропуск и сверился с таблицей. Разделите первые 12 тире пробелом после четвёртого. Сравните с `masks.txt`. Сценарий проверит эту единственную правку.<br>25 июня 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a><br>25 июня 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a>

<p align="center">
<img src="result/1_space.png" width="760" alt="Пропущенный пробел">
</p>

### 2. Совместите пробелы

25 июня 2020 года **EitherOr** предложил наложить точки на текст. <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="Аватар Mykonos">&nbsp;**Mykonos** выбрал стихотворение по подсказке на окнах из папки 03. Учтите и знаки препинания. В первой строке группы из 4, 4, 4, 8 и 10 знаков. Подставьте под неё строку 11 принтера. Прочитайте буквы над шестью точками. Сценарий сопоставит длины групп для всех строк.<br>25 июня 2020, EitherOr <a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, EitherOr"></a><br>25 июня 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a><br>25 июня 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a>

<p align="center">
<img src="result/2_overlay.png" width="760" alt="Строка 11 даёт HIBERN">
</p>

### 3. Прочитайте в порядке стихотворения

25 июня 2020 года <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="Аватар Mykonos">&nbsp;**Mykonos** подобрал все 16 пар. Таблицу опубликовал <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="Аватар shikshake">&nbsp;**shikshake**. Прочитайте строки слева направо. Строки 12 и 16 не дают букв. Ответ опубликовал Mykonos. На схеме идут номер строки стихотворения, номер строки принтера и буквы. Сценарий сверит их с ответом.<br>25 июня 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a><br>25 июня 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, shikshake"></a><br>25 июня 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a>

<p align="center">
<img src="result/3_message.png" width="760" alt="Все 16 пар">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

25 июня 2020 года <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Аватар aperson1">&nbsp;**aperson1** усомнился в пользе пробелов. Без них длина строки не позволяет различить все пары. Таблица теперь возвращает HTTP 410. Копию строк 25 июня сохранил <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Аватар Santi">&nbsp;**Santi**. Эта копия совпадает с исправленным файлом Bob_blib.<br>25 июня 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a><br>25 июня 2020, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Santi"></a><br>25 июня 2020, Bob&#95;blib · <code>2020-06-25_<wbr>Bob_<wbr>blib_<wbr>macos_<wbr>printer_<wbr>codes_<wbr>corrected.txt</code> <a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · исправленным файлом Bob_blib · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Были ли пробелы на самих распечатках? Об этом спросил **thingy** 25 июня 2020 года. В тот же день <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Аватар aperson1">&nbsp;**aperson1** ответил утвердительно. 26 июня <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Аватар Santi">&nbsp;**Santi** показал наложение строк.<br>25 июня 2020, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, thingy"></a><br>25 июня 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a><br>26 июня 2020, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2020, Santi"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (11)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>aperson1_<wbr>order.txt</code> <a href="materials/members/2020-06-25_aperson1_order.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_aperson1_order.txt"></a><br>Порядок находок<br>Оригинал · 25 июня 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, aperson1"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>shikshake_<wbr>codes.txt</code> <a href="materials/members/2020-06-25_shikshake_codes.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_shikshake_codes.txt"></a><br>Первый список<br>Оригинал · 25 июня 2020, shikshake <a href="https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, shikshake"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>Twinysam_<wbr>bits.txt</code> <a href="materials/members/2020-06-25_Twinysam_bits.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_Twinysam_bits.txt"></a><br>Нули и единицы<br>Оригинал: Twinysam<br>25 июня 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, twinysam"></a> |
| <code>materials/<wbr>members/<wbr>2020-06-25_<wbr>Bob_<wbr>blib_<wbr>macos_<wbr>printer_<wbr>codes_<wbr>corrected.txt</code> <a href="materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt"></a><br>Исправленный список<br>Оригинал · 25 июня 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a> |
| <code>materials/<wbr>masks.txt</code> <a href="materials/masks.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/masks.txt"></a><br>Точки и тире в текстовом файле<br>Восстановлено для этой карты, основа: Bob_blib<br>25 июня 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Bob_blib"></a> |
| <code>materials/<wbr>positions.txt</code> <a href="materials/positions.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/positions.txt"></a><br>Только отмеченные буквы<br>Восстановлено для этой карты, основа: Mykonos<br>25 июня 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, Mykonos"></a> |
| <code>scripts/<wbr>poem_<wbr>overlay.py</code> <a href="scripts/poem_overlay.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/poem_overlay.py"></a><br>Совместить пробелы<br>Восстановлено для этой карты, основа: EitherOr, Mykonos и shikshake<br>25 июня 2020, EitherOr <a href="https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, EitherOr"></a> |
| <code>result/<wbr>1_<wbr>space.png</code> <a href="result/1_space.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_space.png"></a><br>Пропущенный пробел<br>Результат `scripts/poem_overlay.py` |
| <code>result/<wbr>2_<wbr>overlay.png</code> <a href="result/2_overlay.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_overlay.png"></a><br>Строка 11 даёт HIBERN<br>Результат `scripts/poem_overlay.py` |
| <code>result/<wbr>3_<wbr>message.png</code> <a href="result/3_message.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_message.png"></a><br>Все 16 пар<br>Результат `scripts/poem_overlay.py` |
| <code>result/<wbr>letters.txt</code> <a href="result/letters.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/letters.txt"></a><br>Все 34 буквы<br>Результат `scripts/poem_overlay.py` |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **pity this busy monster, manunkind** · E. E. Cummings <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · pity this busy monster, manunkind"></a><br>Mykonos взял текст стихотворения. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
