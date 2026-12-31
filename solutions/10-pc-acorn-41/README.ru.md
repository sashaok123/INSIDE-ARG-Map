<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Жёлудь с принтера на ПК

</div>

<p align="center"><b>В INSIDE на ПК и PlayStation 4 ближе к концу игры стоит старый принтер.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Он печатает строки из точек, тире и косых черт.</b><br>
Если 32 из них расставить по порядку, получится жёлудь с числом 41.<br>
А вместе с игрой «Жизнь» он даёт слова LIFE DETECTED, «обнаружена жизнь».<br>
Здесь собрано всё, чтобы пройти этот путь самому.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_acorn.png" width="380" alt="Квадрат 32 на 32 клетки. Светлые клетки рисуют жёлудь и число 41, поверх его нижней части лежат оранжевые."></picture>
</p>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=acorn-number-41"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Два способа

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Руками.</b><br>
Откройте в браузере страницу, где строки можно двигать.<br>
Или возьмите файлы GIMP и Photoshop, которые делали сами игроки, они лежат в <code>materials/members</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Скриптами.</b><br>
Понадобится Python 3 с библиотеками numpy и Pillow.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html?lang=ru"><img src="../../.github/readme/links/jump-move-lines-ru.avif" width="449" alt="Сдвинуть строки"></a> <a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Совет</b><br>
Картинки появятся в папке <code>out</code>, а в конце каждый скрипт напишет, сошёлся ли результат.<br>
Готовые картинки для сравнения лежат в <code>result</code>.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · printer_lines.txt · materials/printer_lines.txt"></a></td><td width="880" colspan="2" valign="middle"><b>В файле <code>printer_lines.txt</code> все строки, которые печатает принтер.</b><br>
Их 41: в 32 строках по 32 знака, ещё девять короче.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 27 июля 2016, Talhante"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 18 февраля 2017, AsinoEsel"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/54.svg" width="24" align="absmiddle" alt="Talhante"></picture>&nbsp;<b>Talhante</b> &nbsp;<sub>27 июля 2016</sub><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>18 февраля 2017</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>27 июня 2018</sub><br>
Первые строки переписаны с видео 27 июля 2016 года (Talhante).<br>
К 18 февраля 2017 года список был полным: у <b>AsinoEsel</b> набралось шесть часов записи с принтера, и новый список сверили со старыми (<b>i_hate_drm</b>).<br>
В июне 2018 года те же 41 строка нашлась и в коде игры (<b>thingy</b>).</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Из строк выходит квадрат</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 26 февраля 2017, AsinoEsel"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>26 февраля 2017</sub><br>
26 февраля 2017 года, <b>Sean</b> и <b>AsinoEsel</b>.<br>
32 строки по 32 знака складываются в квадрат.<br>
Значит, строки могут оказаться рядами картинки.<br>
Здесь они стоят по алфавиту.<br>
Косая черта светлая, точка оранжевая, тире тёмное.<br>
Части фигуры уже видны, но вразнобой.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_alphabet.png" width="320" alt="32 строки по алфавиту: две разбитые половины фигуры, одна над другой"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Порядок подсказывают косые черты на краях</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 27 февраля 2017, TranceFormation"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>27 февраля 2017</sub><br>
27 февраля 2017 года, TranceFormation: строки можно разложить вручную, по тому, где в них гуще всего косые черты.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>8 июля 2018</sub><br>
8 июля 2018 года, сообщение в Discord без имени: ровно половина строк кончается косой чертой.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 июля 2018</sub><br>
9 июля 2018 года, Pitch Bright: косые черты на краях распределены 1:3 и 1:2.<br>
В готовой картинке с косой черты начинается каждый третий ряд (1, 4, 7 и так далее), а кончается ею каждый второй (2, 4, 6 и так далее).</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В браузере:</b><br>
нажмите на странице «Разложить по краям».<br>
После этого ряд меняется местами только с теми, у которых такие же края.<br>
Перетаскивайте ряды, пока контур фигуры не сойдётся от ряда к ряду.<br>
Под картинкой написано, сколько рядов уже на своих местах.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · файл от 8 июля · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a></td><td colspan="2" valign="middle"><b>В GIMP:</b><br>
откройте файл от 8 июля.<br>
Каждая строка в нём отдельный слой высотой в один пиксель.<br>
Увеличьте масштаб до 800 %, выберите слой и двигайте его инструментом «Перемещение» и стрелками.<br>
Внизу есть 8 пустых рядов, туда можно отложить лишние строки.<br>
<code>2018-07-08_​deleted-account_​pc_long2.xcf</code></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · файле от mechler · materials/members/2018-07-08_mechler_pc-code-image.psd"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>8 июля 2018</sub><br>
<b>В Photoshop:</b><br>
в файле от mechler все 32 ряда лежат отдельными слоями в группе Rows, каждый высотой 13 пикселей.<br>
Столбцы в скрытой группе Columns.<br>
<code>2018-07-08_​mechler_pc-code-​image.psd</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Скриптом:</b><br>
<code>sort_acorn.py</code> ставит строку только туда, куда она подходит по краям, а рядом кладёт строки с похожими косыми чертами.<br>
Это лишь черновик: на своих местах оказываются 18 строк из 32, остальные надо переставить на глаз.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_draft.png" width="320" alt="Черновик скрипта: шляпка и контур жёлудя уже видны, но часть рядов не на месте"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/paper.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Игроки расставляли строки вручную.</b><br>
9 июля 2018 года получилась картинка из чередующихся строк принтера на ПК (<b>Neuralzen</b>).<br>
Черновик скрипта показывает один из возможных способов.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Появляется картинка</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/time.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Всё это 9 июля 2018 года:</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Neuralzen"></a><br>
<a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · вверх ногами · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9 июля 2018</sub><br>
<b>Neuralzen</b> выкладывает первую картинку, пока ещё вверх ногами.<br>
<code>2018-07-09_​Neuralzen_pc_​codes_object.jpg</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 июля 2018</sub><br>
У Pitch Bright похожая картинка уже есть.<br>
Первая мысль была о жёлуде, но остались сомнения.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9 июля 2018</sub><br>
LukeFZ меняет местами несколько строк и видит число 71.<br>
Следом готова вся картинка, уже в правильном положении.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture><br>
<picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 июля 2018</sub><br>
ftsh читает число как 41.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, redclover"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture><br>
<picture><img src="../../media/faces/00f35bad06403746.avif" width="24" align="absmiddle" alt="redclover"></picture>&nbsp;<b>redclover</b> &nbsp;<sub>9 июля 2018</sub><br>
redclover выкладывает порядок строк текстом.<br>
Этот файл читают оба скрипта.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 июля 2018</sub><br>
9 июля 2018 года из примерно тысячи вариантов расположения строк только один дал цельный рисунок (ftsh).<br>
На рисунке с жёлудем видны 103 оранжевые точки.<br>
10 июня 2021 года появился способ прочитать их с помощью игры «Жизнь» (<b>4987372</b>).</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Слово угадали</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, MKL"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-mkl.avif" width="24" align="absmiddle" alt="MKL"></picture>&nbsp;<b>MKL</b> &nbsp;<sub>13 апреля 2019</sub><br>
13 апреля 2019 года.<br>
Принтеры на других платформах уже дали фразы NEW PLANET DISCOVERED и MULTIPLE PROBES DISPATCHED.<br>
По догадке <b>thingy</b>, между ними должен быть признак жизни.<br>
Через десять минут на playdead.com ввели LIFEDETECTED (<b>MKL</b>), и слово подошло.<br>
Но как к нему ведёт жёлудь, оставалось неизвестным.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Жёлудь нашёлся в игре «Жизнь»</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 июня 2021</sub><br>
10 июня 2021 года, <b>4987372</b>: в игре «Жизнь» Конвея есть начальная фигура Acorn, то есть «жёлудь», а 41 означает число шагов.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>«Жизнь» идёт на поле из клеток.</b><br>
На каждом шаге живая клетка с двумя или тремя живыми соседями остаётся живой, а пустая оживает, если соседей ровно три.<br>
Остальные клетки после шага пустые.</td></tr>
<tr><td align="center" valign="middle"><a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · playgameoflife.com"></a></td><td colspan="2" valign="middle"><b>В браузере:</b><br>
откройте playgameoflife.com и нажимайте NEXT, пока счётчик не покажет 41.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Скриптом:</b><br>
<code>life_41.py</code> делает 41 шаг.<br>
После них живы 102 клетки, и занимают они 15 рядов и 30 столбцов.</td></tr>
</table>

<p align="center">
<picture><img src="result/4_step_41.png" width="320" alt="41-й шаг фигуры: 102 голубые клетки в нижней половине квадрата"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-6.svg" width="44" alt="6"></picture></td><td width="880" colspan="2" valign="middle"><b>Точки складываются в слова LIFE DETECTED</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 июня 2021</sub><br>
В тот же день 41-й шаг наложили поверх жёлудя (<b>4987372</b>).<br>
Левый верхний угол фигуры приходится на ряд 17, столбец 2.<br>
Как нашлось это место, в чате не рассказано.<br>
Скрипт пробует все места и берёт то, где на точки попадает больше всего клеток: 52.<br>
В следующем по счёту месте их 40.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, 4987372"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>25 июня 2021</sub><br>
<picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>25 июня 2021</sub><br>
Под фигурой точки и тире меняются местами: точка исчезает, а тире становится точкой.<br>
Косые черты остаются как были.<br>
25 июня 2021 года Pitch Bright показывает это на картинках.<br>
Через два часа 4987372 называет правило: XOR.<br>
Точка ставится там, где была либо точка, либо живая клетка, но не обе сразу.</td></tr>
<tr><td align="center" valign="middle"><a href="result/4_step_41.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · 4_step_41.png · result/4_step_41.png"></a><br>
<a href="result/3_acorn.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · 3_acorn.png · result/3_acorn.png"></a></td><td colspan="2" valign="middle"><b>В GIMP или Photoshop:</b><br>
положите <code>4_step_41.png</code> слоем поверх <code>3_acorn.png</code>, размер у них одинаковый.<br>
Сделайте слой полупрозрачным.<br>
Сотрите каждую точку, которая оказалась под голубой клеткой, а где под клеткой тире, поставьте точку.<br>
Оставьте все косые черты на месте.<br>
Из 90 точек сложатся слова LIFE DETECTED.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Скриптом:</b><br>
обе картинки рисует <code>life_41.py</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_both.png" width="320" alt="41-й шаг поверх жёлудя: зелёные клетки попали на точки, голубые мимо них"></picture>
</p>

<p align="center">
<picture><img src="result/6_words.png" width="320" alt="Только оставшиеся точки: в верхней строке LIFE, в нижней DETECTED"></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 28 февраля 2017, TranceFormation"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>28 февраля 2017</sub><br>
Азбука Морзе (TranceFormation, 2017): вариантов слишком много, и ни один не имеет смысла</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>8 июля 2018</sub><br>
Порядок по алфавиту (ftsh, 2018), каждый раз с другим знаком на первом месте: ничего не вышло</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>8 июля 2018</sub><br>
Строки, вырезанные из бумаги, которые двигали руками (DAD3ANK, 2018): ничего определённого</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, DAD3ANK"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>11 июля 2018</sub><br>
<picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>11 июля 2018</sub><br>
Слово acorn на сайте (DAD3ANK, 2018): не подошло, как и acorn41 с похожими словами (ftsh)</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 сентября 2018, Kil 🇵🇸"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4b.svg" width="24" align="absmiddle" alt="Kil 🇵🇸"></picture>&nbsp;<b>Kil 🇵🇸</b> &nbsp;<sub>2 сентября 2018</sub><br>
103 точки как шрифт Брайля, как азбука Морзе или просто счёт по рядам (список Kil, 2018): текста нет</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2020, Mykonos"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-mykonos.avif" width="24" align="absmiddle" alt="Mykonos"></picture>&nbsp;<b>Mykonos</b> &nbsp;<sub>27 июня 2020</sub><br>
Сама картинка с жёлудем вместо начальной фигуры в игре «Жизнь» (Mykonos, 2020): ничего</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, SSSZmeY"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-ssszmey.avif" width="24" align="absmiddle" alt="SSSZmeY"></picture>&nbsp;<b>SSSZmeY</b> &nbsp;<sub>13 апреля 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub><br>
41-й шаг советовали посмотреть ещё в апреле 2019 года (SSSZmeY).<br>
Проверка thingy ничего интересного не показала.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Остальные попытки есть на карте.</b></td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=ways&amp;at=acorn-number-41"><img src="../../.github/readme/links/jump-attempts-ru.avif" width="449" alt="Другие попытки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Есть ли послание в девяти коротких строках принтера на ПК?</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 июля 2018</sub><br>
Был скрипт для MATLAB, который сортирует строки (ftsh), но в чат он не попал.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 12 июля 2018, late night wife alert"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4c.svg" width="24" align="absmiddle" alt="late night wife alert"></picture>&nbsp;<b>late night wife alert</b> &nbsp;<sub>12 июля 2018</sub><br>
Несколько страниц, где строки можно было перемешивать или сдвигать, уже не открываются, например страница от late night wife alert.<br>
Вместо них сделана <code>move_lines.html</code>.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (25)</b></summary>

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/printer_lines.txt"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 18 февраля 2017, AsinoEsel"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/printer_​lines.txt</code></b><br>
Все 41 строка принтера по алфавиту<br>
Восстановлено для этой карты, основа: AsinoEsel и i_hate_drm<br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>18 февраля 2017</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-08_​deleted-account_​pc_long2.xcf</code></b><br>
Файл GIMP: каждая длинная строка на своём слое<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>8 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-08_mechler_pc-code-image.psd"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-08_​mechler_pc-code-​image.psd</code></b><br>
Файл Photoshop: 32 ряда и 32 столбца отдельными слоями<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>8 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​Neuralzen_pc_​long2_interlaced_​object.xcf</code></b><br>
Файл GIMP с первым порядком, в котором виден предмет<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_LukeFZ_​acorn_pccodes.xcf</code></b><br>
Файл GIMP с жёлудем, порядок внизу ещё под вопросом<br>
Оригинал · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, redclover"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​redclover_inside-​pc-long-ascii.txt</code></b><br>
32 строки в порядке жёлудя, текстом<br>
Оригинал · <picture><img src="../../media/faces/00f35bad06403746.avif" width="24" align="absmiddle" alt="redclover"></picture>&nbsp;<b>redclover</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-09_mechler_pc_codes.xlsx"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_mechler_pc_codes.xlsx"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-09_​mechler_pc_codes.​xlsx</code></b><br>
Таблица Excel, в которой строки переставляли и считали<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-mechler.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-11_LukeFZ_acorn.xcf"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-11_LukeFZ_acorn.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-11_LukeFZ_​acorn.xcf</code></b><br>
Файл GIMP со всеми длинными строками в верном порядке<br>
Оригинал · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>11 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-11_​deleted-account_​pc_long2_​interlaced_object.​xcf</code></b><br>
Файл GIMP с жёлудем, каждая строка на своём слое<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>11 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sort_acorn.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/sort_acorn.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>scripts/sort_​acorn.py</code></b><br>
Расставляет строки и рисует жёлудь<br>
Восстановлено для этой карты, основа: Neuralzen, Pitch Bright, LukeFZ и redclover<br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/life_41.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/life_41.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>scripts/life_41.py</code></b><br>
Делает 41 шаг фигуры Acorn и накладывает её на жёлудь<br>
Восстановлено для этой карты, основа: 4987372 и Pitch Bright<br>
<picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>25 июня 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/gaps_41.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/gaps_41.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466750061410517004"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><b><code>scripts/gaps_41.py</code></b><br>
Сценарий считает, сколько разрывов узора попадает на буквы и на живые клетки. Таблица разрывов: <a href="materials/gaps.txt"><code>materials/gaps.txt</code></a>. Сделано для этой карты по картинке пользователя с ником DAD3ANK.<br>
<picture><img src="../../.github/readme/people-discord-dad3ank.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>11 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/move_lines.html"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · tools/move_lines.html"></a></td><td colspan="2" valign="middle"><b><code>tools/move_lines.​html</code></b><br>
Страница, где строки можно двигать руками, открывается в любом браузере<br>
Сделано для этой карты</td></tr>
<tr><td align="center" valign="middle"><a href="result/1_alphabet.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_alphabet.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_alphabet.​png</code></b><br>
32 длинные строки по алфавиту<br>
Результат <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_draft.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_draft.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_draft.png</code></b><br>
Черновик скрипта, на своих местах 18 строк<br>
Результат <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_acorn.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_acorn.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_acorn.png</code></b><br>
Жёлудь с числом 41<br>
Результат <code>scripts/sort_​acorn.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_step_41.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/4_step_41.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_step_41.​png</code></b><br>
41-й шаг фигуры Acorn на своём месте<br>
Результат <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_both.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/5_both.png"></a></td><td colspan="2" valign="middle"><b><code>result/5_both.png</code></b><br>
41-й шаг поверх жёлудя, зелёные клетки легли на точки<br>
Результат <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/6_words.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/6_words.png"></a></td><td colspan="2" valign="middle"><b><code>result/6_words.png</code></b><br>
Слова LIFE DETECTED<br>
Результат <code>scripts/life_41.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_​Neuralzen_pc_​codes_object.jpg</code></b><br>
Первая картинка, вверх ногами<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_LukeFZ_unknown.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_LukeFZ_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_LukeFZ_​unknown.png</code></b><br>
Вся картинка в правильном положении<br>
Оригинал · <picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_ftsh_D4.jpg"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_ftsh_D4.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_ftsh_​D4.jpg</code></b><br>
Картинка, повёрнутая на 90 градусов<br>
Оригинал · <picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-09_ftsh_D7.jpg"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_ftsh_D7.jpg"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-09_ftsh_​D7.jpg</code></b><br>
Только 103 точки<br>
Оригинал · <picture><img src="../../media/faces/aab8261ba1345f40.avif" width="24" align="absmiddle" alt="ftsh"></picture>&nbsp;<b>ftsh</b> &nbsp;<sub>9 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2021-06-10_4987372_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-10_​4987372_unknown.png</code></b><br>
41-й шаг фигуры Acorn<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 июня 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-10_4987372_41.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2021-06-10_4987372_41.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-10_​4987372_41.png</code></b><br>
41-й шаг поверх жёлудя<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-4987372.avif" width="24" align="absmiddle" alt="4987372"></picture>&nbsp;<b>4987372</b> &nbsp;<sub>10 июня 2021</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2021-06-25_Pitch-​Bright_Screen_​Shot.png</code></b><br>
Слова, собранные из двух картинок<br>
Оригинал · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>25 июня 2021</sub></td></tr>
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
<tr><td width="132" align="center" valign="middle"><a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Игра «Жизнь» в браузере"></a></td><td width="880" colspan="2" valign="middle"><b>Игра «Жизнь» в браузере</b><br>
Сразу открывается с фигурой Acorn.<br>
Ссылка от 4987372, 2021 год</td></tr>
<tr><td align="center" valign="middle"><a href="https://conwaylife.com/wiki/Acorn"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Acorn в вики об игре «Жизнь»"></a></td><td colspan="2" valign="middle"><b>Acorn в вики об игре «Жизнь»</b><br>
Ссылку на фигуру дал 4987372.<br>
Здесь проверить не удалось (HTTP 403).</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · GIMP"></a></td><td colspan="2" valign="middle"><b>GIMP</b><br>
Бесплатный графический редактор, открывает файлы xcf</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
Общий документ игроков со всеми строками принтера</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=B_u_0o-c3vo"><img src="../../.github/readme/links/link-inline-video-ru.avif" height="28" alt="Ролик · YouTube, 17 февраля 2017, AsinoEsel"></a></td><td colspan="2" valign="middle"><b>Видео со 126 напечатанными строками</b> <picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>17 февраля 2017</sub><br>
Записано в игре в феврале 2017 года</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/DAfU67wV"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Точки жёлудя нулями и единицами"></a></td><td colspan="2" valign="middle"><b>Точки жёлудя нулями и единицами</b><br>
Выложено без имени в июле 2018 года.<br>
В чате ссылка появилась в 2019 году (thingy)</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a></td><td colspan="2" valign="middle"><b>inside_arg.ipynb</b><br>
<picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="shirazkn"></picture>&nbsp;<b>shirazkn</b><br>
Блокнот Python, в котором строки ПК и Xbox лежат как данные</td></tr>
<tr><td align="center" valign="middle"><a href="https://output.jsbin.com/xaweyereqo/"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Страница, где строки ПК сдвигают вбок"></a></td><td colspan="2" valign="middle"><b>Страница, где строки ПК сдвигают вбок</b><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b><br>
Попытка от июня 2020 года.<br>
Здесь проверить не удалось (HTTP 403).</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
