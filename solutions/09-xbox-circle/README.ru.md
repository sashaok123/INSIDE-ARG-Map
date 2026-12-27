<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Как прочитали NEW PLANET DISCOVERED на распечатках Xbox

</div>

В INSIDE на Xbox One принтер печатает строки из точек, тире и косых черт.
Из длинных строк складывается круг.
Если прочитать тире внутри круга по Брайлю, станет видно, почему одна буква вызвала сомнения.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=circle-xbox-strings"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Два способа прочитать круг

</div>

**Вручную.** Возьмите бумагу в клетку или откройте электронную таблицу с квадратными ячейками.
Вам понадобятся исходные строки и таблицы ниже.

**С помощью Python 3 и Pillow.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

Откройте PowerShell в папке `09-xbox-circle`.

Выполните команды в PowerShell.

    python -m pip install Pillow
    python scripts/sort_circle.py
    python scripts/circle_to_braille.py

Каждый сценарий сам читает исходные файлы из `materials`.
Сравните содержимое `out` с образцами.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a><br>
Первый сценарий сверяет круг с рисунком. Второй сверяет знаки с сообщением участника.
Игра и подключение к сайту для проверки не нужны.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

25 июня 2018 года в Steam появилась запись о 36 знаках на Xbox вместо 32 на ПК (PitchBright).<br>25 июня 2018, PitchBright <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=61#c1727575977538923141"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 25 июня 2018, PitchBright"></a><br>
26 июня в списке Pitch Bright оказалось 47 разных строк.<br>26 июня 2018, Pitch Bright · <code>2018-06-26_<wbr>Pitch-Bright_<wbr>Master_<wbr>Morse_<wbr>36.txt</code> <a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · списке Pitch Bright · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>26 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Pitch Bright"></a><br>26 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461285019919450123"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Pitch Bright"></a><br>
27 июня появилась запись работы принтера на другой консоли Xbox (Cowrus).<br>27 июня 2018, Cowrus (Steam + Xbox One) <a href="https://discord.com/channels/460626942190813184/461275582970462209/461361318658834432"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Cowrus (Steam + Xbox One)"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Отсортируйте 35 длинных строк

26 июня 2018 года в чате упомянули равные отступы по краям.<br>26 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/461314979010969600"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Сообщение в Discord без имени"></a><br>
27 июня в чате появился снимок строк после сортировки (<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**).<br>27 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a><br>
Одна строка встретилась 9 раз за 210 попыток.<br>27 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461451069336190987"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a><br>
Тогда же возникла идея повторить её.<br>27 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461462294753312768"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a><br>
30 июня в сообщении Pitch Bright появилось объяснение, как получить квадрат 36 × 36.<br>30 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/462621326096728064"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Pitch Bright"></a>

1. Отложите 12 строк короче 36 знаков.
2. Сравните остальные слева направо до первого различия. Поставьте `-` перед `.`, а `.` перед `/`.
3. Пронумеруйте строки от 101 до 135. В строке 101 стоят 14 тире, 8 косых черт и 14 тире.

Сценарий `sort_circle.py` отмечает тире синим, точки оранжевым, косые черты красным.

<p align="center">
<img src="result/1_sorted.png" width="590" alt="В строках с 101 по 135 красные косые черты образуют дугу вдоль левого края.">
</p>

### 2. Сложите две половины

1 июля 2018 года в чате появились две половины.<br><code>2018-07-01_<wbr>deleted-account_<wbr>halves.png</code> <a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · две половины · result/members/2018-07-01_deleted-account_halves.png"></a><br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>
В конце верхней половины вместо `128 129 131 133` появились `129 128 133 131`.<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>
При отступах 3, 2, 1 и 0 правило не определяет порядок внутри группы. Возьмите его с исправленного рисунка от 1 июля. Номера строк есть в <code>ties.txt</code>.<br><code>ties.txt</code> <a href="materials/ties.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · ties.txt · materials/ties.txt"></a>

1. Просмотрите каждую строку с обоих концов. Найдите первую пару косых черт на равном расстоянии от краёв.
2. Посчитайте знаки перед парой с одной стороны. Учтите и одиночные косые черты. У строки 109 отступ равен 11.
3. Сгруппируйте строки по отступу. Возьмите строку 101 дважды. Разделите каждую группу поровну по числу косых черт.
4. Соберите верхнюю половину из строк с меньшим числом черт. Остальные поместите в нижнюю.
5. В обеих половинах соблюдайте порядок отступов `14 11 9 7 6 5 4 3 3 2 2 1 1 1 0 0 0 0`.

5 июля в чате объяснили, как найти пары и сравнить число черт.<br>5 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июля 2018, Сообщение в Discord без имени"></a><br>5 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/464296784026664960"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июля 2018, Сообщение в Discord без имени"></a><br>
Сценарий читает те же номера. После отступа идёт поровну номеров для верхней и нижней половин. Сначала идут номера верхней.
При отступе 0 у строк 128 и 134 по девять косых черт.

<p align="center">
<img src="result/2_halves.png" width="590" alt="Обе половины начинаются со строки 101. В каждой по 18 строк. В нижней больше красных черт.">
</p>

### 3. Замкните круг

1 июля 2018 года в чате появилось предложение перевернуть одну половину (<img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="Аватар DAD3ANK">&nbsp;**DAD3ANK**).<br>1 июля 2018, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975560910635017"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, DAD3ANK"></a><br>
Через две минуты в сообщении **Sean** появился первый круг.<br>1 июля 2018, Sean · <code>2018-07-01_<wbr>Sean_<wbr>circle.png</code> <a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · первый круг · result/members/2018-07-01_Sean_circle.png"></a><br>1 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a>

Поставьте нижнюю половину рисунка наверх.
Под ней разместите группы из верхней половины по отступам от 0 до 14.
Сохраните порядок строк внутри групп и направление чтения слева направо.
Так сценарий повторяет рисунок Sean.

<p align="center">
<img src="result/3_first.png" width="590" alt="В первом круге на местах с 26 по 29 стоят строки 121, 118, 115 и 114.">
</p>

### 4. Проверьте промежутки

Позднее 1 июля в чате обратили внимание на промежутки без синих клеток.<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462991098998947850"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>
На новом рисунке две пары строк поменялись местами.<br><code>2018-07-01_<wbr>deleted-account_<wbr>gaps.png</code> <a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · новом рисунке · result/members/2018-07-01_deleted-account_gaps.png"></a><br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>
3 июля у автора ещё оставались сомнения в порядке этих пар.<br>3 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463515222863511582"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a>

Поменяйте местами строки 26 и 27, затем 28 и 29.
Получится `118 121 114 115`.
Сверьте номера строк со своим рисунком.<br><code>order.txt</code> <a href="result/order.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · номера строк · result/order.txt"></a><br>
Сценарий сверяет все 1296 знаков с рисунком от 3 июля.<br><code>2018-07-03_<wbr>deleted-account_<wbr>xbox_<wbr>long_<wbr>rearranged.bmp</code> <a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · рисунком · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>3 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a>

<p align="center">
<img src="result/4_circle.png" width="590" alt="Оранжевые метки стоят у строк 118, 121, 114 и 115 после перестановки.">
</p>

### 5. Поверните круг вправо

2 июля 2018 года в чате появились отдельные метки.<br>2 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a><br>
На рисунке насчитали 88 групп.<br>2 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463458429898326016"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a><br>
7 июля в объяснении **Sean** появилось условие о повороте.<br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465261156899094528"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a><br>
8 июля в сводке появилась ссылка на раздел 2.3.<br>раздел 2.3 <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit#heading=h.ud0zjcq2l0hb"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · раздел 2.3"></a><br>8 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/465318077970513920"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, Сообщение в Discord без имени"></a>

Поверните квадрат без номеров строк на 90° по часовой стрелке.
Верхняя строка станет правым столбцом.
Сценарий `circle_to_braille.py` повторяет поворот.

<p align="center">
<img src="result/5_turn.png" width="540" alt="После поворота красная часть круга оказалась внизу справа.">
</p>

### 6. Прочитайте буквы

7 июля 2018 года в чате появилась схема ячеек от **Sean**.<br>7 июля 2018, Sean · <code>2018-07-07_<wbr>Sean_<wbr>cells.png</code> <a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · схема ячеек · result/members/2018-07-07_Sean_cells.png"></a><br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>
Для букв нужны ячейки с точкой в верхнем ряду.<br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262322189991936"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a>

1. Сохраните сетку 36 × 36. В каждом столбце найдите парные косые черты, отсчитывая клетки сверху и снизу.
2. Отметьте только синие тире между ними. Каждое из 235 тире станет выпуклой точкой.
3. Начните счёт с 1 в левом верхнем углу. Найдите начало каждого ряда по таблице.
4. Отведите под ячейку два столбца и три строки. Для следующей ячейки сдвиньтесь на три столбца вправо.

| Верхняя строка · Первый столбец · Ячеек |
| --- · --- · --- |
| 6 · 8 · 8 |
| 9 · 5 · 10 |
| 12 · 3 · 11 |
| 15 · 2 · 11 |
| 18 · 2 · 11 |
| 21 · 3 · 11 |
| 24 · 4 · 10 |
| 27 · 6 · 9 |
| 30 · 9 · 7 |

Сценарий берёт положения ячеек со схемы Sean.
В сообщениях нет полного объяснения, как участники выбирали первый столбец каждого ряда.

<p align="center">
<img src="result/6_cells.png" width="650" alt="В девяти рядах расположены 88 ячеек. Крупные точки соответствуют 235 тире. Мелкие отмечают пустые места.">
</p>

Пронумеруйте места сверху вниз. Слева стоят `1 2 3`, справа `4 5 6`.
Во второй ячейке точки `1345` дают `N`.
Сначала прочитайте только буквы по таблице. Остальные знаки относятся к более позднему чтению по Braille ASCII.

<pre>
A=1     C=14    D=145   E=15
I=24    L=123   N=1345  O=135
P=1234  R=1235  S=234   T=2345
V=1236  W=2456  !=2346  '=3
0=356   1=2     2=23    3=25
4=256   6=235   7=2356  8=236
9=35    -=36
</pre>

Из одних букв получается `NEWPLANETDICOVERED`.
По словам Sean, примерно за пять часов до сообщения они вместе с <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** проверили `NEWPLANETDISCOVERED`.<br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465263744650313749"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>
Сначала они не заметили изменений.
Затем в чате появилась ссылка на страницу состояния (**thingy**) со словом `PLANET`.<br>7 июля 2018, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/465249496180326410"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, thingy"></a><br>7 июля 2018, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/465249617034870785"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, thingy"></a>

По сообщению Sean, вместе с кодом iOS `MULTIPLEPROBESDISPATCHED` код Xbox дал новую распечатку.
В сообщении и сводке порядок ввода разный.<br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a>

### 7. Прочитайте все 88 знаков

Позднее 7 июля в чате появился вариант `NEWPLANETDI!COVERED`.<br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465281749715255308"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a><br>
В следующей записи есть все девять строк.<br><code>2018-07-07_<wbr>deleted-account_<wbr>braille.txt</code> <a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · все девять строк · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a><br>
Таблица Braille ASCII сопоставляет каждому узору печатный знак.
По словам <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**, у участников при первом чтении была другая таблица.<br>7 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465290802654871553"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a>

Прочитайте все 25 узоров по таблице.
Оставьте буквы и восклицательный знак. Сравните свои строки с <code>reading.txt</code>.<br><code>reading.txt</code> <a href="result/reading.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · reading.txt · result/reading.txt"></a>

<p align="center">
<img src="result/7_reading.png" width="650" alt="Среди цифр видны оранжевые буквы. Седьмой ряд начинается с красного восклицательного знака.">
</p>

### 8. Сравните спорный знак с S

В первой ячейке седьмого ряда стоят точки `2346`.
У буквы `S` стоят `234`.<br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465281848445108235"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a><br>
По словам <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**, принтер выдавал эту строку несколько раз.<br>7 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a>

Закройте для сравнения правую нижнюю точку.
Сценарий сохраняет исходный знак и отдельно показывает принятый ответ `NEWPLANETDISCOVERED`.

<p align="center">
<img src="result/8_extra.png" width="500" alt="Слева у восклицательного знака есть дополнительная точка внизу справа. У буквы S справа этой точки нет.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

- 2 июля 2018 года попытка прочитать фразу по Брайлю не дала результата (<img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation**).<br>2 июля 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/463463479697997825"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, TranceFormation"></a>
- 3 июля в чате появилась ещё одна неудачная попытка.<br>3 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463773153177501698"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Лишняя точка могла быть опечаткой? Вопрос Unch Punchem от 7 июля 2018 года. В ответе <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** за тот же день говорится, что принтер несколько раз повторил одну строку. По повторам нельзя установить, поставили ли точку намеренно.<br>7 июля 2018, Unch Punchem <a href="https://discord.com/channels/460626942190813184/461275582970462209/465281917646798858"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Unch Punchem"></a><br>7 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a>

Что означают знаки между буквами? Вопрос появился 7 июля 2018 года. Имя автора не сохранилось. По версии Pitch Bright за тот же день, знаки заполняют пустые места. В обсуждении есть и цифры, и апостроф, и тире.<br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465288569087590422"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a><br>7 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289674714513420"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a><br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289896555315210"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a>

Подсказывают ли отметки в углах, что нужен шрифт Брайля? Об этом в чате есть вопрос BHKR от 17 марта 2026 года. В тот же день у <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** появилась версия об украшении. В переписке нет подтверждения ни одной версии.<br>17 марта 2026, BHKR <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483518646247751780"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 17 марта 2026, BHKR"></a><br>17 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483522499013640203"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 17 марта 2026, DarkMatter"></a>

Пригодились ли 12 коротких строк? Такой вопрос есть у TheMysticalBard от 9 июля 2018 года. По ответу Pitch Bright за тот же день, эти строки для решения не понадобились.<br>9 июля 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/465959614832443392"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, TheMysticalBard"></a><br>9 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/465959665243783169"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a><br>
16 марта 2026 года в чате появилась догадка DarkMatter о слове BRAILLEASCII. По замечанию **BigDusty**, для этого пришлось бы иначе разбить строки. Подтверждения в переписке нет.<br>16 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483213758800068781"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 16 марта 2026, DarkMatter"></a><br>16 марта 2026, BigDusty <a href="https://discord.com/channels/460626942190813184/461275582970462209/1483237364636848220"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 16 марта 2026, BigDusty"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (29)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>members/<wbr>2018-06-26_<wbr>Pitch-Bright_<wbr>Master_<wbr>Morse_<wbr>36.txt</code> <a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>47 разных строк в исходном порядке<br>Оригинал · 26 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Pitch Bright"></a> |
| <code>materials/<wbr>ties.txt</code> <a href="materials/ties.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/ties.txt"></a><br>Номера строк для четырёх групп с несколькими парами<br>Восстановлено для этой карты, основа: участник без подписи<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-03_<wbr>deleted-account_<wbr>xbox_<wbr>long_<wbr>rearranged.bmp</code> <a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>Образец из 36 × 36 знаков для сравнения<br>Оригинал: участник без подписи<br>3 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-07_<wbr>deleted-account_<wbr>braille.txt</code> <a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>Все 88 знаков в записи Braille ASCII<br>Оригинал: участник без подписи<br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a> |
| <code>scripts/<wbr>sort_<wbr>circle.py</code> <a href="scripts/sort_circle.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/sort_circle.py"></a><br>Расставить строки по парам косых черт и проверить круг<br>Восстановлено для этой карты, основа: Pitch Bright, DAD3ANK, Sean и участник без подписи<br>5 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июля 2018, Сообщение в Discord без имени"></a> |
| <code>scripts/<wbr>circle_<wbr>to_<wbr>braille.py</code> <a href="scripts/circle_to_braille.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/circle_to_braille.py"></a><br>Прочитать тире и сравнить два варианта<br>Восстановлено для этой карты, основа: Sean, Pitch Bright и участник без подписи<br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a> |
| <code>result/<wbr>1_<wbr>sorted.png</code> <a href="result/1_sorted.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_sorted.png"></a><br>Длинные строки с номерами от 101 до 135<br>Результат `scripts/sort_circle.py` |
| <code>result/<wbr>2_<wbr>halves.png</code> <a href="result/2_halves.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_halves.png"></a><br>Две половины перед соединением<br>Результат `scripts/sort_circle.py` |
| <code>result/<wbr>3_<wbr>first.png</code> <a href="result/3_first.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_first.png"></a><br>Первый круг с отметками у строк с 26 по 29<br>Результат `scripts/sort_circle.py` |
| <code>result/<wbr>4_<wbr>circle.png</code> <a href="result/4_circle.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_circle.png"></a><br>Круг после двух перестановок<br>Результат `scripts/sort_circle.py` |
| <code>result/<wbr>order.txt</code> <a href="result/order.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/order.txt"></a><br>Порядок строк до и после перестановок<br>Результат `scripts/sort_circle.py` |
| <code>result/<wbr>5_<wbr>turn.png</code> <a href="result/5_turn.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/5_turn.png"></a><br>Поворот на четверть оборота вправо<br>Результат `scripts/circle_to_braille.py` |
| <code>result/<wbr>6_<wbr>cells.png</code> <a href="result/6_cells.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/6_cells.png"></a><br>235 тире как точки в 88 ячейках<br>Результат `scripts/circle_to_braille.py` |
| <code>result/<wbr>7_<wbr>reading.png</code> <a href="result/7_reading.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/7_reading.png"></a><br>Все знаки с оранжевыми буквами<br>Результат `scripts/circle_to_braille.py` |
| <code>result/<wbr>8_<wbr>extra.png</code> <a href="result/8_extra.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/8_extra.png"></a><br>Лишняя точка в восклицательном знаке<br>Результат `scripts/circle_to_braille.py` |
| <code>result/<wbr>reading.txt</code> <a href="result/reading.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/reading.txt"></a><br>Девять строк и три варианта чтения<br>Результат `scripts/circle_to_braille.py` |
| <code>result/<wbr>members/<wbr>2018-06-27_<wbr>Pitch-Bright_<wbr>sorted.png</code> <a href="result/members/2018-06-27_Pitch-Bright_sorted.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-27_Pitch-Bright_sorted.png"></a><br>Строки после сортировки<br>Оригинал · 27 июня 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a> |
| <code>result/<wbr>members/<wbr>2018-06-30_<wbr>deleted-account_<wbr>shape.png</code> <a href="result/members/2018-06-30_deleted-account_shape.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-30_deleted-account_shape.png"></a><br>Дуга в тексте<br>Оригинал: участник без подписи<br>30 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462692177445781565"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-06-30_<wbr>deleted-account_<wbr>shape2.png</code> <a href="result/members/2018-06-30_deleted-account_shape2.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-30_deleted-account_shape2.png"></a><br>Выделенные косые черты<br>Оригинал: участник без подписи<br>30 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462693083792932876"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-06-30_<wbr>deleted-account_<wbr>shape3.png</code> <a href="result/members/2018-06-30_deleted-account_shape3.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-30_deleted-account_shape3.png"></a><br>Три цвета до сборки круга<br>Оригинал: участник без подписи<br>30 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462694272777453569"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>halves.png</code> <a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_deleted-account_halves.png"></a><br>Первые две половины<br>Оригинал: участник без подписи<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>revised.png</code> <a href="result/members/2018-07-01_deleted-account_revised.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_deleted-account_revised.png"></a><br>Половины после перестановки<br>Оригинал: участник без подписи<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>Sean_<wbr>circle.png</code> <a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_Sean_circle.png"></a><br>Первый замкнутый круг<br>Оригинал · 1 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a> |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>gaps.png</code> <a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_deleted-account_gaps.png"></a><br>Промежутки после двух перестановок<br>Оригинал: участник без подписи<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-07-02_<wbr>deleted-account_<wbr>xboxstrings1.png</code> <a href="result/members/2018-07-02_deleted-account_xboxstrings1.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-02_deleted-account_xboxstrings1.png"></a><br>Круг 2 июля<br>Оригинал: участник без подписи<br>2 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463455654338625558"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-07-02_<wbr>deleted-account_<wbr>blocks.png</code> <a href="result/members/2018-07-02_deleted-account_blocks.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-02_deleted-account_blocks.png"></a><br>Группы до поворота<br>Оригинал: участник без подписи<br>2 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2018-07-07_<wbr>Sean_<wbr>cells.png</code> <a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-07_Sean_cells.png"></a><br>Схема расположения ячеек<br>Оригинал · 7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a> |
| <code>result/<wbr>members/<wbr>2018-07-07_<wbr>Sean_<wbr>summary.png</code> <a href="result/members/2018-07-07_Sean_summary.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-07_Sean_summary.png"></a><br>Ячейки в сводке<br>Оригинал · 7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a> |
| <code>result/<wbr>members/<wbr>2018-07-07_<wbr>deleted-account_<wbr>braille2.png</code> <a href="result/members/2018-07-07_deleted-account_braille2.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-07_deleted-account_braille2.png"></a><br>Знаки поверх точек<br>Оригинал: участник без подписи<br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/465295632140337152"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a> |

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
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a><br>В разделе 2.3 участники описали поворот вправо |
| **Алфавит Брайля** · PharmaBraille <a href="https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Алфавит Брайля"></a><br>Таблица для проверки букв из сообщения gareB3AR |
| **Строки Xbox One** · gamesbyian <a href="https://github.com/gamesbyian/GRA-EDISNI/blob/main/data/printer-reference/xbox-one-raw.txt"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Строки Xbox One"></a><br>Список для сверки строк принтера |
| **inside_arg.ipynb** · shirazkn <a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a><br>В файле есть данные Xbox и ПК |
| **94rsTwt8** <a href="https://pastebin.com/94rsTwt8"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · 94rsTwt8"></a><br>Строки до сборки круга |
| **8GVvYbpT** <a href="https://pastebin.com/8GVvYbpT"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · 8GVvYbpT"></a><br>Порядок строк в готовом круге |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
