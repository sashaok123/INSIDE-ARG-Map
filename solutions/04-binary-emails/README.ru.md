<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Два письма из нулей и единиц

</div>

В июне 2018 года игроки получали письма от имени Anthony T. Setrinamairé. Восемь цифр обозначают один знак. Два ответа различаются только последней строкой.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=two-emails-anthony-t-setrinamaire"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте биты письма и таблицу кодов символов ASCII.<br><code>input_<wbr>bits.txt</code> <a href="materials/input_bits.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · биты письма · materials/input_bits.txt"></a>

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `04-binary-emails` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/binary_to_text.py

Сравните файлы в `out` с образцами. Сценарий читает только местные файлы. Биты второго ответа он восстанавливает из сообщения в чате.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

4 июня 2018 года в Steam появилось сообщение <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation** о кнопке принтера. В тот же день в записи chimera201 появился снимок письма. 6 мая 2022 года в чате появилась копия письма от TranceFormation. Её можно найти в сообщении <img src="../../media/faces/f84354b428b2100c.avif" width="20" height="20" align="absmiddle" alt="Аватар otanim">&nbsp;**otanim**. Из неё здесь остались группы по восемь бит и снимок принтера без метаданных.<br>4 июня 2018, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956071756"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, TranceFormation"></a><br>4 июня 2018, chimera201 <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956131861"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, chimera201"></a><br>6 мая 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 мая 2022, otanim"></a><br>6 мая 2022, otanim · <code>2022-05-06_<wbr>otanim_<wbr>printer.jpg</code> <a href="materials/members/2022-05-06_otanim_printer.jpg"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · снимок принтера · materials/members/2022-05-06_otanim_printer.jpg"></a><br>6 мая 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 мая 2022, otanim"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Прочитайте первую букву

В сообщениях **MASTAN** от 4 июня 2018 года есть текст со снимка и ссылки на программу. Запишите `128 64 32 16 8 4 2 1` над `01100111`. Сложите числа над единицами. Получится 103. В ASCII это строчная g.<br>4 июня 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, MASTAN"></a><br>4 июня 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, MASTAN"></a>

<p align="center">
<img src="result/1_byte.png" width="760" alt="Пять единиц в 01100111 дают 103">
</p>

### 2. Прочитайте десять строк

Повторите расчёт для 228 групп. В файле для удобства по 23 группы в строке. Перенесите текст на новую строку только после кодов 13 и 10 подряд. Код 32 означает пробел, 47 означает косую черту, 95 означает подчёркивание. Сверьте <code>input.txt</code> с записью **MASTAN** от 4 июня.<br><code>input.txt</code> <a href="result/input.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · input.txt · result/input.txt"></a><br>4 июня 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956308450"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, MASTAN"></a>

<p align="center">
<img src="result/2_message.png" width="760" alt="В седьмой строке стоит rejected">
</p>

### 3. Сравните последние строки

4 июня в сообщении **MASTAN** есть причина `overload`. 29 июня в чате появились этот вариант и `comms handle input` (**AsinoEsel**). Сравните строку 10. Для второго письма сценарий вставит между строками коды 13 и 10. Затем он запишет каждый знак восемью битами.<br>4 июня 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956287955"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, MASTAN"></a><br>29 июня 2018, AsinoEsel · <code>2018-06-29_<wbr>AsinoEsel_<wbr>overload.txt</code> <a href="materials/members/2018-06-29_AsinoEsel_overload.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · этот вариант · materials/members/2018-06-29_AsinoEsel_overload.txt"></a><br>29 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 29 июня 2018, Сообщение в Discord без имени"></a><br>29 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320860863397888"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 29 июня 2018, Сообщение в Discord без имени"></a>

<p align="center">
<img src="result/3_reasons.png" width="760" alt="Две причины под общим заголовком">
</p>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

При чтении снимка 4 июня 2018 года в записи **MASTAN** пропали буквы. Получилось `gatway`. Биты сохранённого письма дают `gateway`.<br>4 июня 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, MASTAN"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Могли ли два запроса вызвать `overload`? Это вопрос **AsinoEsel** от 4 июня 2018 года. В записи Mat от 27 августа описано ограничение частых запросов на сайте. Из неё нельзя установить, как система выбирала ответ в письме. В записи **khbat** от 4 июня упомянут снимок размером 7,3 КБ. Здесь сохранилась только маленькая картинка.<br>4 июня 2018, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956542067"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, AsinoEsel"></a><br>27 августа 2018, Mat <a href="https://discord.com/channels/460626942190813184/461275582970462209/483566936471371808"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 августа 2018, Mat"></a><br>4 июня 2018, khbat <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956529660"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, khbat"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>input_<wbr>bits.txt</code> <a href="materials/input_bits.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/input_bits.txt"></a><br>228 групп из сохранённого письма<br>Восстановлено для этой карты, основа: TranceFormation и otanim<br>6 мая 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 мая 2022, otanim"></a> |
| <code>materials/<wbr>members/<wbr>2018-06-29_<wbr>AsinoEsel_<wbr>overload.txt</code> <a href="materials/members/2018-06-29_AsinoEsel_overload.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-06-29_AsinoEsel_overload.txt"></a><br>Десять строк с причиной overload<br>Оригинал: AsinoEsel<br>29 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 29 июня 2018, Сообщение в Discord без имени"></a> |
| <code>materials/<wbr>members/<wbr>2022-05-06_<wbr>otanim_<wbr>printer.jpg</code> <a href="materials/members/2022-05-06_otanim_printer.jpg"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2022-05-06_otanim_printer.jpg"></a><br>Изображение принтера размером 29 × 29<br>Оригинал · 6 мая 2022, otanim <a href="https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 мая 2022, otanim"></a> |
| <code>scripts/<wbr>binary_<wbr>to_<wbr>text.py</code> <a href="scripts/binary_to_text.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/binary_to_text.py"></a><br>Прочитать ASCII и сверить оба ответа<br>Восстановлено для этой карты, основа: MASTAN<br>4 июня 2018, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 4 июня 2018, MASTAN"></a> |
| <code>result/<wbr>1_<wbr>byte.png</code> <a href="result/1_byte.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_byte.png"></a><br>Пять единиц в 01100111 дают 103<br>Результат `scripts/binary_to_text.py` |
| <code>result/<wbr>2_<wbr>message.png</code> <a href="result/2_message.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_message.png"></a><br>В седьмой строке стоит rejected<br>Результат `scripts/binary_to_text.py` |
| <code>result/<wbr>3_<wbr>reasons.png</code> <a href="result/3_reasons.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_reasons.png"></a><br>Две причины под общим заголовком<br>Результат `scripts/binary_to_text.py` |
| <code>result/<wbr>input.txt</code> <a href="result/input.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/input.txt"></a><br>Текст сохранённого письма<br>Результат `scripts/binary_to_text.py` |
| <code>result/<wbr>overload_<wbr>rebuilt.txt</code> <a href="result/overload_rebuilt.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/overload_rebuilt.txt"></a><br>Восстановленные биты для варианта overload<br>Результат `scripts/binary_to_text.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **C++ Shell** · MASTAN <a href="http://cpp.sh/9uxv3"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · C++ Shell"></a><br>Ссылка на программу из записи от 4 июня 2018 года |
| **Ideone** · MASTAN <a href="https://ideone.com/WwzyHl"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Ideone"></a><br>Ссылка на программу из записи от 4 июня 2018 года |
| **RapidTables** <a href="https://www.rapidtables.com/convert/number/binary-to-ascii.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · RapidTables"></a><br>Проверить значения по таблице ASCII |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
