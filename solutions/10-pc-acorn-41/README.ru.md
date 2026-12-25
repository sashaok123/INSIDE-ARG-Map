<div align="center">

# Жёлудь с принтера на ПК

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В INSIDE на ПК и PlayStation 4 ближе к концу игры стоит старый принтер. Он печатает строки из точек, тире и косых черт. Если 32 из них расставить по порядку, получится жёлудь с числом 41. А вместе с игрой «Жизнь» он даёт слова LIFE DETECTED, «обнаружена жизнь». Здесь собрано всё, чтобы пройти этот путь самому.

<p align="center">
<img src="result/3_acorn.png" width="380" alt="Квадрат 32 на 32 клетки. Светлые клетки рисуют жёлудь и число 41, поверх его нижней части лежат оранжевые.">
</p>

- [Эта загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=acorn-number-41)
- [Все решённые загадки, которые можно повторить](../README.ru.md)

<div align="center">

## Два способа

</div>

**Руками.** Откройте в браузере [страницу, где строки можно двигать](https://sashaok123.github.io/INSIDE-ARG-Map/solutions/10-pc-acorn-41/tools/move_lines.html?lang=ru). Или возьмите файлы GIMP и Photoshop, которые делали сами игроки, они лежат в `materials/members`.

**Скриптами.** Понадобится Python 3 с библиотеками numpy и Pillow. [Как скачать только одну папку](../README.ru.md#one-folder)

```sh
python -m pip install numpy pillow
python scripts/sort_acorn.py
python scripts/life_41.py
```

Картинки появятся в папке `out`, а в конце каждый скрипт напишет, сошёлся ли результат. Готовые картинки для сравнения лежат в `result`.

<div align="center">

## Что дано

</div>

В файле [printer_lines.txt](materials/printer_lines.txt) все строки, которые печатает принтер. Их 41: в 32 строках по 32 знака, ещё девять короче.

Первые строки ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=2#c360670708776595727)) переписаны с видео 27 июля 2016 года (Talhante). К 18 февраля 2017 года список был полным ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656)): у **AsinoEsel** набралось шесть часов записи с принтера, и новый список сверили со старыми (**i_hate_drm**). В июне 2018 года те же 41 строка ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/461621695921389608)) нашлась и в коде игры (**thingy**).

<div align="center">

## По шагам

</div>

### 1. Из строк выходит квадрат

26 февраля 2017 года, **Sean** и **AsinoEsel**. 32 строки по 32 знака ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510148090765673)) складываются в квадрат. Значит, строки могут оказаться рядами картинки. Здесь они стоят по алфавиту. Косая черта светлая, точка оранжевая, тире тёмное. Части фигуры уже видны, но вразнобой.

<p align="center">
<img src="result/1_alphabet.png" width="320" alt="32 строки по алфавиту: две разбитые половины фигуры, одна над другой">
</p>

### 2. Порядок подсказывают косые черты на краях

27 февраля 2017 года, <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation**: строки можно разложить вручную ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510194251731852)), по тому, где в них гуще всего косые черты.

8 июля 2018 года, участник с удалённым аккаунтом: ровно половина строк кончается косой чертой ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465381717524348928)).

9 июля 2018 года, <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**: косые черты на краях распределены 1:3 и 1:2 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961)). В готовой картинке с косой черты начинается каждый третий ряд (1, 4, 7 и так далее), а кончается ею каждый второй (2, 4, 6 и так далее).

- **В браузере:** нажмите на странице «Разложить по краям». После этого ряд меняется местами только с теми, у которых такие же края. Перетаскивайте ряды, пока контур фигуры не сойдётся от ряда к ряду. Под картинкой написано, сколько рядов уже на своих местах.
- **В GIMP:** откройте [файл от 8 июля](materials/members/2018-07-08_deleted-account_pc_long2.xcf). Каждая строка в нём отдельный слой высотой в один пиксель. Увеличьте масштаб до 800 %, выберите слой и двигайте его инструментом «Перемещение» и стрелками. Внизу есть 8 пустых рядов, туда можно отложить лишние строки.
- **В Photoshop:** в [файле от mechler](materials/members/2018-07-08_mechler_pc-code-image.psd) все 32 ряда лежат отдельными слоями в группе Rows, каждый высотой 13 пикселей. Столбцы в скрытой группе Columns.
- **Скриптом:** `sort_acorn.py` ставит строку только туда, куда она подходит по краям, а рядом кладёт строки с похожими косыми чертами. Это лишь черновик: на своих местах оказываются 18 строк из 32, остальные надо переставить на глаз.

<p align="center">
<img src="result/2_draft.png" width="320" alt="Черновик скрипта: шляпка и контур жёлудя уже видны, но часть рядов не на месте">
</p>

Игроки переставляли строки вручную, а как именно выбирали место для каждой, никто не описал. Черновик скрипта показывает один из способов подойти близко.

### 3. Появляется картинка

Всё это 9 июля 2018 года:

1. **Neuralzen** выкладывает первую картинку ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297)), пока ещё [вверх ногами](result/members/2018-07-09_Neuralzen_pc_codes_object.jpg).
2. У <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** похожая картинка уже есть. Первая мысль была о жёлуде ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465923213243842560)), но остались сомнения.
3. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** меняет местами несколько строк и видит число 71 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465937208386387970)). Следом готова вся картинка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076)), уже в правильном положении.
4. <img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ftsh** читает число как 41 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465941575164493824)).
5. <img src="../../media/faces/00f35bad06403746.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**redclover** выкладывает порядок строк текстом ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532)). Этот файл читают оба скрипта.

У ftsh просмотрена примерно тысяча порядков, и целая фигура вышла только в этом ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466019286176235520)). Результат на картинке в начале страницы. Поверх жёлудя лежат 103 оранжевые точки, и прочесть их не могли почти три года.

### 4. Слово угадали

13 апреля 2019 года. Принтеры на других платформах уже дали фразы NEW PLANET DISCOVERED и MULTIPLE PROBES DISPATCHED. По догадке **thingy**, между ними должен быть признак жизни ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566447964415983616)). Через десять минут на playdead.com ввели LIFEDETECTED (**MKL**), и слово подошло ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566450276345708556)). Но как к нему ведёт жёлудь, оставалось неизвестным.

### 5. Жёлудь нашёлся в игре «Жизнь»

10 июня 2021 года, **4987372**: в игре «Жизнь» Конвея есть начальная фигура Acorn ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892)), то есть «жёлудь», а 41 означает число шагов.

«Жизнь» идёт на поле из клеток. На каждом шаге живая клетка с двумя или тремя живыми соседями остаётся живой, а пустая оживает, если соседей ровно три. Остальные клетки после шага пустые.

- **В браузере:** откройте [playgameoflife.com](https://playgameoflife.com/lexicon/acorn) и нажимайте NEXT, пока счётчик не покажет 41.
- **Скриптом:** `life_41.py` делает 41 шаг. После них живы 102 клетки, и занимают они 15 рядов и 30 столбцов.

<p align="center">
<img src="result/4_step_41.png" width="320" alt="41-й шаг фигуры: 102 голубые клетки в нижней половине квадрата">
</p>

### 6. Точки складываются в слова LIFE DETECTED

В тот же день 41-й шаг наложили поверх жёлудя ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384)) (**4987372**). Левый верхний угол фигуры приходится на ряд 17, столбец 2. Как нашлось это место, в чате не рассказано. Скрипт пробует все места и берёт то, где на точки попадает больше всего клеток: 52. В следующем по счёту месте их 40.

Под фигурой точки и тире меняются местами: точка исчезает, а тире становится точкой. Косые черты остаются как были. 25 июня 2021 года <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** показывает это на картинках ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857981966926217277)). Через два часа 4987372 называет правило ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652)): XOR. Точка ставится там, где была либо точка, либо живая клетка, но не обе сразу.

- **В GIMP или Photoshop:** положите [4_step_41.png](result/4_step_41.png) слоем поверх [3_acorn.png](result/3_acorn.png), размер у них одинаковый. Сделайте слой полупрозрачным. Сотрите каждую точку, которая оказалась под голубой клеткой, а где под клеткой тире, поставьте точку. Косые черты можно не трогать, слова читаются и так.
- **Скриптом:** обе картинки рисует `life_41.py`.

<p align="center">
<img src="result/5_both.png" width="320" alt="41-й шаг поверх жёлудя: зелёные клетки попали на точки, голубые мимо них">
</p>

<p align="center">
<img src="result/6_words.png" width="320" alt="Только оставшиеся точки: в верхней строке LIFE, в нижней DETECTED">
</p>

<div align="center">

## Что не сработало

</div>

- [Азбука Морзе](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=22#c135510378523350530) (TranceFormation, 2017): вариантов слишком много, и ни один не имеет смысла
- [Порядок по алфавиту](https://discord.com/channels/460626942190813184/461275582970462209/465520668591652864) (ftsh, 2018), каждый раз с другим знаком на первом месте: ничего не вышло
- [Строки, вырезанные из бумаги](https://discord.com/channels/460626942190813184/461275582970462209/465386772595998740), которые двигали руками (DAD3ANK, 2018): ничего определённого
- [Слово acorn](https://discord.com/channels/460626942190813184/461275582970462209/466402982435749888) на сайте (DAD3ANK, 2018): не подошло, как и [acorn41](https://discord.com/channels/460626942190813184/461275582970462209/466411594201563136) с похожими словами (ftsh)
- [103 точки](https://discord.com/channels/460626942190813184/461275582970462209/485904177503928320) как шрифт Брайля, как азбука Морзе или просто счёт по рядам (список Kil, 2018): текста нет
- [Сама картинка с жёлудем](https://discord.com/channels/460626942190813184/461275582970462209/726328278566305843) вместо начальной фигуры в игре «Жизнь» (Mykonos, 2020): ничего
- [41-й шаг](https://discord.com/channels/460626942190813184/461275582970462209/566605104300556302) советовали посмотреть ещё в апреле 2019 года (SSSZmeY). Проверка thingy [ничего интересного не показала](https://discord.com/channels/460626942190813184/461275582970462209/566611301967855626).

[Остальные попытки](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=ways&at=acorn-number-41) есть на карте.

<div align="center">

## Чего пока не знают

</div>

- Девять коротких строк так никто и не прочёл.
- Был скрипт для MATLAB ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466029662230020097)), который сортирует строки (<img src="../../media/faces/aab8261ba1345f40.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ftsh**), но в чат он не попал.
- Несколько страниц, где строки можно было перемешивать или сдвигать, уже не открываются, например страница от late night wife alert ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466786224070328350)). Вместо них сделана `move_lines.html`.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (25)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/printer_lines.txt](materials/printer_lines.txt) | Все 41 строка принтера по алфавиту | Восстановлено для этой карты, основа: AsinoEsel и i_hate_drm, [18 февраля 2017](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=20#c135509412990975656) |
| [materials/members/2018-07-08_deleted-account_pc_long2.xcf](materials/members/2018-07-08_deleted-account_pc_long2.xcf) | Файл GIMP: каждая длинная строка на своём слое | Оригинал: участник с удалённым аккаунтом, [8 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465540289524924417) |
| [materials/members/2018-07-08_mechler_pc-code-image.psd](materials/members/2018-07-08_mechler_pc-code-image.psd) | Файл Photoshop: 32 ряда и 32 столбца отдельными слоями | Оригинал: mechler, [8 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465540845161152523) |
| [materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf](materials/members/2018-07-09_Neuralzen_pc_long2_interlaced_object.xcf) | Файл GIMP с первым порядком, в котором виден предмет | Оригинал: Neuralzen, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465923098210992144) |
| [materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf](materials/members/2018-07-09_LukeFZ_acorn_pccodes.xcf) | Файл GIMP с жёлудем, порядок внизу ещё под вопросом | Оригинал: LukeFZ, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465966912111902721) |
| [materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt](materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt) | 32 строки в порядке жёлудя, текстом | Оригинал: redclover, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465979293420224532) |
| [materials/members/2018-07-09_mechler_pc_codes.xlsx](materials/members/2018-07-09_mechler_pc_codes.xlsx) | Таблица Excel, в которой строки переставляли и считали | Оригинал: mechler, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/466029826877292553) |
| [materials/members/2018-07-11_LukeFZ_acorn.xcf](materials/members/2018-07-11_LukeFZ_acorn.xcf) | Файл GIMP со всеми длинными строками в верном порядке | Оригинал: LukeFZ, [11 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/466732723097042955) |
| [materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf](materials/members/2018-07-11_deleted-account_pc_long2_interlaced_object.xcf) | Файл GIMP с жёлудем, каждая строка на своём слое | Оригинал: участник с удалённым аккаунтом, [11 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/466732741392597003) |
| [scripts/sort_acorn.py](scripts/sort_acorn.py) | Расставляет строки и рисует жёлудь | Восстановлено для этой карты, основа: Neuralzen, Pitch Bright, LukeFZ и redclover, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465923574717480961) |
| [scripts/life_41.py](scripts/life_41.py) | Делает 41 шаг фигуры Acorn и накладывает её на жёлудь | Восстановлено для этой карты, основа: 4987372 и Pitch Bright, [25 июня 2021](https://discord.com/channels/460626942190813184/461275582970462209/858014250923589652) |
| [tools/move_lines.html](tools/move_lines.html) | Страница, где строки можно двигать руками, открывается в любом браузере | Сделано для этой карты |
| [result/1_alphabet.png](result/1_alphabet.png) | 32 длинные строки по алфавиту | Результат `scripts/sort_acorn.py` |
| [result/2_draft.png](result/2_draft.png) | Черновик скрипта, на своих местах 18 строк | Результат `scripts/sort_acorn.py` |
| [result/3_acorn.png](result/3_acorn.png) | Жёлудь с числом 41 | Результат `scripts/sort_acorn.py` |
| [result/4_step_41.png](result/4_step_41.png) | 41-й шаг фигуры Acorn на своём месте | Результат `scripts/life_41.py` |
| [result/5_both.png](result/5_both.png) | 41-й шаг поверх жёлудя, зелёные клетки легли на точки | Результат `scripts/life_41.py` |
| [result/6_words.png](result/6_words.png) | Слова LIFE DETECTED | Результат `scripts/life_41.py` |
| [result/members/2018-07-09_Neuralzen_pc_codes_object.jpg](result/members/2018-07-09_Neuralzen_pc_codes_object.jpg) | Первая картинка, вверх ногами | Оригинал: Neuralzen, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465922901372043297) |
| [result/members/2018-07-09_LukeFZ_unknown.png](result/members/2018-07-09_LukeFZ_unknown.png) | Вся картинка в правильном положении | Оригинал: LukeFZ, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465941425566253076) |
| [result/members/2018-07-09_ftsh_D4.jpg](result/members/2018-07-09_ftsh_D4.jpg) | Картинка, повёрнутая на 90 градусов | Оригинал: ftsh, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/466015714495430657) |
| [result/members/2018-07-09_ftsh_D7.jpg](result/members/2018-07-09_ftsh_D7.jpg) | Только 103 точки | Оригинал: ftsh, [9 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/466030214279856142) |
| [result/members/2021-06-10_4987372_unknown.png](result/members/2021-06-10_4987372_unknown.png) | 41-й шаг фигуры Acorn | Оригинал: 4987372, [10 июня 2021](https://discord.com/channels/460626942190813184/461275582970462209/852614848104628284) |
| [result/members/2021-06-10_4987372_41.png](result/members/2021-06-10_4987372_41.png) | 41-й шаг поверх жёлудя | Оригинал: 4987372, [10 июня 2021](https://discord.com/channels/460626942190813184/461275582970462209/852615473689657384) |
| [result/members/2021-06-25_Pitch-Bright_Screen_Shot.png](result/members/2021-06-25_Pitch-Bright_Screen_Shot.png) | Слова, собранные из двух картинок | Оригинал: Pitch Bright, [25 июня 2021](https://discord.com/channels/460626942190813184/461275582970462209/857981984713605150) |

</div>

</details>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [Игра «Жизнь» в браузере](https://playgameoflife.com/lexicon/acorn) |  | Сразу открывается с фигурой Acorn. Ссылка от 4987372, 2021 год |
| [Acorn в вики об игре «Жизнь»](https://conwaylife.com/wiki/Acorn) |  | Страница о фигуре, ссылка от 4987372. Сначала сайт проверяет браузер |
| [GIMP](https://www.gimp.org/) |  | Бесплатный графический редактор, открывает файлы xcf |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | Общий документ игроков со всеми строками принтера |
| [Видео со 126 напечатанными строками](https://www.youtube.com/watch?v=B_u_0o-c3vo) | AsinoEsel | Записано в игре в феврале 2017 года |
| [Точки жёлудя нулями и единицами](https://pastebin.com/DAfU67wV) |  | Выложено без имени в июле 2018 года. В чате ссылка появилась в 2019 году (thingy) |
| [inside_arg.ipynb](https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb) | shirazkn | Блокнот Python, в котором строки ПК и Xbox лежат как данные |
| [Страница, где строки ПК сдвигают вбок](https://output.jsbin.com/xaweyereqo/) | thingy | Опыт июня 2020 года, дальше он не привёл. Сначала сайт проверяет браузер, поэтому здесь страница не проверена |

</div>

<!-- /links -->
