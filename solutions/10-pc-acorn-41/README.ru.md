<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Жёлудь с принтера на ПК

</div>

В INSIDE на ПК и PlayStation 4 ближе к концу игры стоит старый принтер. Он печатает строки из точек, тире и косых черт. Если 32 из них расставить по порядку, получится жёлудь с числом 41. А вместе с игрой «Жизнь» он даёт слова LIFE DETECTED, «обнаружена жизнь». Здесь собрано всё, чтобы пройти этот путь самому.

<p align="center">
<img src="result/3_acorn.png" width="380" alt="Квадрат 32 на 32 клетки. Светлые клетки рисуют жёлудь и число 41, поверх его нижней части лежат оранжевые.">
</p>

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=acorn-number-41"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Два способа

</div>

**Руками.** Откройте в браузере страницу, где строки можно двигать. Или возьмите файлы GIMP и Photoshop, которые делали сами игроки, они лежат в `materials/members`.<br><a href="https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html?lang=ru"><img src="../../.github/readme/links/jump-move-lines-ru.avif" width="449" alt="Сдвинуть строки"></a>

**Скриптами.** Понадобится Python 3 с библиотеками numpy и Pillow.<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

Картинки появятся в папке `out`, а в конце каждый скрипт напишет, сошёлся ли результат. Готовые картинки для сравнения лежат в `result`.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

В файле <code>printer_<wbr>lines.txt</code> все строки, которые печатает принтер. Их 41: в 32 строках по 32 знака, ещё девять короче.<br><code>printer_<wbr>lines.txt</code> <a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · printer_lines.txt · materials/printer_lines.txt"></a>

Первые строки переписаны с видео 27 июля 2016 года (Talhante). К 18 февраля 2017 года список был полным: у **AsinoEsel** набралось шесть часов записи с принтера, и новый список сверили со старыми (**i_hate_drm**). В июне 2018 года те же 41 строка нашлась и в коде игры (**thingy**).<br>27 июля 2016, Talhante <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 27 июля 2016, Talhante"></a><br>18 февраля 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 18 февраля 2017, AsinoEsel"></a><br>27 июня 2018, thingy <a href="https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Из строк выходит квадрат

26 февраля 2017 года, **Sean** и **AsinoEsel**. 32 строки по 32 знака складываются в квадрат. Значит, строки могут оказаться рядами картинки. Здесь они стоят по алфавиту. Косая черта светлая, точка оранжевая, тире тёмное. Части фигуры уже видны, но вразнобой.<br>26 февраля 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 26 февраля 2017, AsinoEsel"></a>

<p align="center">
<img src="result/1_alphabet.png" width="320" alt="32 строки по алфавиту: две разбитые половины фигуры, одна над другой">
</p>

### 2. Порядок подсказывают косые черты на краях

27 февраля 2017 года, <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation**: строки можно разложить вручную, по тому, где в них гуще всего косые черты.<br>27 февраля 2017, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 27 февраля 2017, TranceFormation"></a>

8 июля 2018 года, сообщение в Discord без имени: ровно половина строк кончается косой чертой.<br>8 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, Сообщение в Discord без имени"></a>

9 июля 2018 года, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**: косые черты на краях распределены 1:3 и 1:2. В готовой картинке с косой черты начинается каждый третий ряд (1, 4, 7 и так далее), а кончается ею каждый второй (2, 4, 6 и так далее).<br>9 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a>

- **В браузере:** нажмите на странице «Разложить по краям». После этого ряд меняется местами только с теми, у которых такие же края. Перетаскивайте ряды, пока контур фигуры не сойдётся от ряда к ряду. Под картинкой написано, сколько рядов уже на своих местах.
- **В GIMP:** откройте файл от 8 июля. Каждая строка в нём отдельный слой высотой в один пиксель. Увеличьте масштаб до 800 %, выберите слой и двигайте его инструментом «Перемещение» и стрелками. Внизу есть 8 пустых рядов, туда можно отложить лишние строки.<br><code>2018-07-08_<wbr>deleted-account_<wbr>pc_<wbr>long2.xcf</code> <a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · файл от 8 июля · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a>
- **В Photoshop:** в файле от mechler все 32 ряда лежат отдельными слоями в группе Rows, каждый высотой 13 пикселей. Столбцы в скрытой группе Columns.<br>8 июля 2018, mechler · <code>2018-07-08_<wbr>mechler_<wbr>pc-code-image.psd</code> <a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · файле от mechler · materials/members/2018-07-08_mechler_pc-code-image.psd"></a>
- **Скриптом:** `sort_acorn.py` ставит строку только туда, куда она подходит по краям, а рядом кладёт строки с похожими косыми чертами. Это лишь черновик: на своих местах оказываются 18 строк из 32, остальные надо переставить на глаз.

<p align="center">
<img src="result/2_draft.png" width="320" alt="Черновик скрипта: шляпка и контур жёлудя уже видны, но часть рядов не на месте">
</p>

Игроки расставляли строки вручную. 9 июля 2018 года получилась картинка из чередующихся строк принтера на ПК (**Neuralzen**). Черновик скрипта показывает один из возможных способов.

### 3. Появляется картинка

Всё это 9 июля 2018 года:

1. **Neuralzen** выкладывает первую картинку, пока ещё вверх ногами.<br>9 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Neuralzen"></a><br>9 июля 2018, Neuralzen · <code>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>codes_<wbr>object.jpg</code> <a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · вверх ногами · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a>
2. У <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** похожая картинка уже есть. Первая мысль была о жёлуде, но остались сомнения.<br>9 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a>
3. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Аватар LukeFZ">&nbsp;**LukeFZ** меняет местами несколько строк и видит число 71. Следом готова вся картинка, уже в правильном положении.<br>9 июля 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a><br>9 июля 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a>
4. <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="Аватар ftsh">&nbsp;**ftsh** читает число как 41.<br>9 июля 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a>
5. <img src="../../media/faces/00f35bad06403746.avif" width="20" height="20" align="absmiddle" alt="Аватар redclover">&nbsp;**redclover** выкладывает порядок строк текстом. Этот файл читают оба скрипта.<br>9 июля 2018, redclover <a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, redclover"></a>

9 июля 2018 года из примерно тысячи вариантов расположения строк только один дал цельный рисунок (ftsh). На рисунке с жёлудем видны 103 оранжевые точки. 10 июня 2021 года появился способ прочитать их с помощью игры «Жизнь» (**4987372**).<br>9 июля 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a>

### 4. Слово угадали

13 апреля 2019 года. Принтеры на других платформах уже дали фразы NEW PLANET DISCOVERED и MULTIPLE PROBES DISPATCHED. По догадке **thingy**, между ними должен быть признак жизни. Через десять минут на playdead.com ввели LIFEDETECTED (**MKL**), и слово подошло. Но как к нему ведёт жёлудь, оставалось неизвестным.<br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, MKL <a href="https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, MKL"></a>

### 5. Жёлудь нашёлся в игре «Жизнь»

10 июня 2021 года, **4987372**: в игре «Жизнь» Конвея есть начальная фигура Acorn, то есть «жёлудь», а 41 означает число шагов.<br>10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a>

«Жизнь» идёт на поле из клеток. На каждом шаге живая клетка с двумя или тремя живыми соседями остаётся живой, а пустая оживает, если соседей ровно три. Остальные клетки после шага пустые.

- **В браузере:** откройте playgameoflife.com и нажимайте NEXT, пока счётчик не покажет 41.<br>playgameoflife.com <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · playgameoflife.com"></a>
- **Скриптом:** `life_41.py` делает 41 шаг. После них живы 102 клетки, и занимают они 15 рядов и 30 столбцов.

<p align="center">
<img src="result/4_step_41.png" width="320" alt="41-й шаг фигуры: 102 голубые клетки в нижней половине квадрата">
</p>

### 6. Точки складываются в слова LIFE DETECTED

В тот же день 41-й шаг наложили поверх жёлудя (**4987372**). Левый верхний угол фигуры приходится на ряд 17, столбец 2. Как нашлось это место, в чате не рассказано. Скрипт пробует все места и берёт то, где на точки попадает больше всего клеток: 52. В следующем по счёту месте их 40.<br>10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a>

Под фигурой точки и тире меняются местами: точка исчезает, а тире становится точкой. Косые черты остаются как были. 25 июня 2021 года <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** показывает это на картинках. Через два часа 4987372 называет правило: XOR. Точка ставится там, где была либо точка, либо живая клетка, но не обе сразу.<br>25 июня 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, Pitch Bright"></a><br>25 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, 4987372"></a>

- **В GIMP или Photoshop:** положите <code>4_<wbr>step_<wbr>41.png</code> слоем поверх <code>3_<wbr>acorn.png</code>, размер у них одинаковый. Сделайте слой полупрозрачным. Сотрите каждую точку, которая оказалась под голубой клеткой, а где под клеткой тире, поставьте точку. Оставьте все косые черты на месте. Из 90 точек сложатся слова LIFE DETECTED.<br><code>4_<wbr>step_<wbr>41.png</code> <a href="result/4_step_41.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · 4_step_41.png · result/4_step_41.png"></a><br><code>3_<wbr>acorn.png</code> <a href="result/3_acorn.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · 3_acorn.png · result/3_acorn.png"></a>
- **Скриптом:** обе картинки рисует `life_41.py`.

<p align="center">
<img src="result/5_both.png" width="320" alt="41-й шаг поверх жёлудя: зелёные клетки попали на точки, голубые мимо них">
</p>

<p align="center">
<img src="result/6_words.png" width="320" alt="Только оставшиеся точки: в верхней строке LIFE, в нижней DETECTED">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

- Азбука Морзе (TranceFormation, 2017): вариантов слишком много, и ни один не имеет смысла<br>28 февраля 2017, TranceFormation <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 28 февраля 2017, TranceFormation"></a>
- Порядок по алфавиту (ftsh, 2018), каждый раз с другим знаком на первом месте: ничего не вышло<br>8 июля 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, ftsh"></a>
- Строки, вырезанные из бумаги, которые двигали руками (DAD3ANK, 2018): ничего определённого<br>8 июля 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, DAD3ANK"></a>
- Слово acorn на сайте (DAD3ANK, 2018): не подошло, как и acorn41 с похожими словами (ftsh)<br>11 июля 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, DAD3ANK"></a><br>11 июля 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, ftsh"></a>
- 103 точки как шрифт Брайля, как азбука Морзе или просто счёт по рядам (список Kil, 2018): текста нет<br>2 сентября 2018, Kil 🇵🇸 <a href="https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 сентября 2018, Kil 🇵🇸"></a>
- Сама картинка с жёлудем вместо начальной фигуры в игре «Жизнь» (Mykonos, 2020): ничего<br>27 июня 2020, Mykonos <a href="https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2020, Mykonos"></a>
- 41-й шаг советовали посмотреть ещё в апреле 2019 года (SSSZmeY). Проверка thingy ничего интересного не показала.<br>13 апреля 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, SSSZmeY"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a>

Остальные попытки есть на карте.<br><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=ways&amp;at=acorn-number-41"><img src="../../.github/readme/links/jump-attempts-ru.avif" width="449" alt="Другие попытки"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

- Есть ли послание в девяти коротких строках принтера на ПК?
- Был скрипт для MATLAB, который сортирует строки (<img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="Аватар ftsh">&nbsp;**ftsh**), но в чат он не попал.<br>9 июля 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a>
- Несколько страниц, где строки можно было перемешивать или сдвигать, уже не открываются, например страница от late night wife alert. Вместо них сделана `move_lines.html`.<br>12 июля 2018, late night wife alert <a href="https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 12 июля 2018, late night wife alert"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (25)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>printer_<wbr>lines.txt</code> <a href="materials/printer_lines.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/printer_lines.txt"></a><br>Все 41 строка принтера по алфавиту<br>Восстановлено для этой карты, основа: AsinoEsel и i_hate_drm<br>18 февраля 2017, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 18 февраля 2017, AsinoEsel"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-08_<wbr>deleted-account_<wbr>pc_<wbr>long2.xcf</code> <a href="materials/members/2018-07-08_deleted-account_pc_long2.xcf"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-08_deleted-account_pc_long2.xcf"></a><br>Файл GIMP: каждая длинная строка на своём слое<br>Оригинал: участник без подписи<br>8 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, Сообщение в Discord без имени"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-08_<wbr>mechler_<wbr>pc-code-image.psd</code> <a href="materials/members/2018-07-08_mechler_pc-code-image.psd"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-08_mechler_pc-code-image.psd"></a><br>Файл Photoshop: 32 ряда и 32 столбца отдельными слоями<br>Оригинал · 8 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, mechler"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>long2_<wbr>interlaced_<wbr>object.xcf</code> <a href="materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf"></a><br>Файл GIMP с первым порядком, в котором виден предмет<br>Оригинал · 9 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Neuralzen"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>LukeFZ_<wbr>acorn_<wbr>pccodes.xcf</code> <a href="materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf"></a><br>Файл GIMP с жёлудем, порядок внизу ещё под вопросом<br>Оригинал · 9 июля 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>redclover_<wbr>inside-pc-long-ascii.txt</code> <a href="materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"></a><br>32 строки в порядке жёлудя, текстом<br>Оригинал · 9 июля 2018, redclover <a href="https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, redclover"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-09_<wbr>mechler_<wbr>pc_<wbr>codes.xlsx</code> <a href="materials/members/2018-07-09_mechler_pc_codes.xlsx"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-09_mechler_pc_codes.xlsx"></a><br>Таблица Excel, в которой строки переставляли и считали<br>Оригинал · 9 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, mechler"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-11_<wbr>LukeFZ_<wbr>acorn.xcf</code> <a href="materials/members/2018-07-11_LukeFZ_acorn.xcf"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-11_LukeFZ_acorn.xcf"></a><br>Файл GIMP со всеми длинными строками в верном порядке<br>Оригинал · 11 июля 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, LukeFZ"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-11_<wbr>deleted-account_<wbr>pc_<wbr>long2_<wbr>interlaced_<wbr>object.xcf</code> <a href="materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf"></a><br>Файл GIMP с жёлудем, каждая строка на своём слое<br>Оригинал: участник без подписи<br>11 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июля 2018, Сообщение в Discord без имени"></a> |
| <code>scripts/<wbr>sort_<wbr>acorn.py</code> <a href="scripts/sort_acorn.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/sort_acorn.py"></a><br>Расставляет строки и рисует жёлудь<br>Восстановлено для этой карты, основа: Neuralzen, Pitch Bright, LukeFZ и redclover<br>9 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a> |
| <code>scripts/<wbr>life_<wbr>41.py</code> <a href="scripts/life_41.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/life_41.py"></a><br>Делает 41 шаг фигуры Acorn и накладывает её на жёлудь<br>Восстановлено для этой карты, основа: 4987372 и Pitch Bright<br>25 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, 4987372"></a> |
| <code>tools/<wbr>move_<wbr>lines.html</code> <a href="tools/move_lines.html"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/move_lines.html"></a><br>Страница, где строки можно двигать руками, открывается в любом браузере<br>Сделано для этой карты |
| <code>result/<wbr>1_<wbr>alphabet.png</code> <a href="result/1_alphabet.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_alphabet.png"></a><br>32 длинные строки по алфавиту<br>Результат `scripts/sort_acorn.py` |
| <code>result/<wbr>2_<wbr>draft.png</code> <a href="result/2_draft.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_draft.png"></a><br>Черновик скрипта, на своих местах 18 строк<br>Результат `scripts/sort_acorn.py` |
| <code>result/<wbr>3_<wbr>acorn.png</code> <a href="result/3_acorn.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_acorn.png"></a><br>Жёлудь с числом 41<br>Результат `scripts/sort_acorn.py` |
| <code>result/<wbr>4_<wbr>step_<wbr>41.png</code> <a href="result/4_step_41.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_step_41.png"></a><br>41-й шаг фигуры Acorn на своём месте<br>Результат `scripts/life_41.py` |
| <code>result/<wbr>5_<wbr>both.png</code> <a href="result/5_both.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/5_both.png"></a><br>41-й шаг поверх жёлудя, зелёные клетки легли на точки<br>Результат `scripts/life_41.py` |
| <code>result/<wbr>6_<wbr>words.png</code> <a href="result/6_words.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/6_words.png"></a><br>Слова LIFE DETECTED<br>Результат `scripts/life_41.py` |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>Neuralzen_<wbr>pc_<wbr>codes_<wbr>object.jpg</code> <a href="result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_Neuralzen_pc_codes_object.jpg"></a><br>Первая картинка, вверх ногами<br>Оригинал · 9 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Neuralzen"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>LukeFZ_<wbr>unknown.png</code> <a href="result/members/2018-07-09_LukeFZ_unknown.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_LukeFZ_unknown.png"></a><br>Вся картинка в правильном положении<br>Оригинал · 9 июля 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, LukeFZ"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>ftsh_<wbr>D4.jpg</code> <a href="result/members/2018-07-09_ftsh_D4.jpg"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_ftsh_D4.jpg"></a><br>Картинка, повёрнутая на 90 градусов<br>Оригинал · 9 июля 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a> |
| <code>result/<wbr>members/<wbr>2018-07-09_<wbr>ftsh_<wbr>D7.jpg</code> <a href="result/members/2018-07-09_ftsh_D7.jpg"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-09_ftsh_D7.jpg"></a><br>Только 103 точки<br>Оригинал · 9 июля 2018, ftsh <a href="https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, ftsh"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>unknown.png</code> <a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2021-06-10_4987372_unknown.png"></a><br>41-й шаг фигуры Acorn<br>Оригинал · 10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>41.png</code> <a href="result/members/2021-06-10_4987372_41.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2021-06-10_4987372_41.png"></a><br>41-й шаг поверх жёлудя<br>Оригинал · 10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2021-06-25_<wbr>Pitch-Bright_<wbr>Screen_<wbr>Shot.png</code> <a href="result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2021-06-25_Pitch-Bright_Screen_Shot.png"></a><br>Слова, собранные из двух картинок<br>Оригинал · 25 июня 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, Pitch Bright"></a> |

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
| **Игра «Жизнь» в браузере** <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Игра «Жизнь» в браузере"></a><br>Сразу открывается с фигурой Acorn. Ссылка от 4987372, 2021 год |
| **Acorn в вики об игре «Жизнь»** <a href="https://conwaylife.com/wiki/Acorn"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Acorn в вики об игре «Жизнь»"></a><br>Ссылку на фигуру дал 4987372. Здесь проверить не удалось (HTTP 403). |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GIMP"></a><br>Бесплатный графический редактор, открывает файлы xcf |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a><br>Общий документ игроков со всеми строками принтера |
| **Видео со 126 напечатанными строками** 17 февраля 2017, AsinoEsel <a href="https://www.youtube.com/watch?v=B_u_0o-c3vo"><img src="../../.github/readme/links/link-video-ru.avif" height="28" alt="Ролик · YouTube, 17 февраля 2017, AsinoEsel"></a><br>Записано в игре в феврале 2017 года |
| **Точки жёлудя нулями и единицами** <a href="https://pastebin.com/DAfU67wV"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Точки жёлудя нулями и единицами"></a><br>Выложено без имени в июле 2018 года. В чате ссылка появилась в 2019 году (thingy) |
| **inside_arg.ipynb** · shirazkn <a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a><br>Блокнот Python, в котором строки ПК и Xbox лежат как данные |
| **Страница, где строки ПК сдвигают вбок** · thingy <a href="https://output.jsbin.com/xaweyereqo/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Страница, где строки ПК сдвигают вбок"></a><br>Попытка от июня 2020 года. Здесь проверить не удалось (HTTP 403). |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
