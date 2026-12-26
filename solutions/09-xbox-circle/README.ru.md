<div align="center">

# Как прочитали NEW PLANET DISCOVERED на распечатках Xbox

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В INSIDE на Xbox One принтер печатает строки из точек, тире и косых черт.
Из длинных строк складывается круг.
Если прочитать тире внутри круга по Брайлю, станет видно, почему одна буква вызвала сомнения.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=circle-xbox-strings)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа прочитать круг

</div>

**Вручную.** Возьмите бумагу в клетку или откройте электронную таблицу с квадратными ячейками.
Вам понадобятся исходные строки и таблицы ниже.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `09-xbox-circle`.

Выполните команды в PowerShell.

    python -m pip install Pillow
    python scripts/sort_circle.py
    python scripts/circle_to_braille.py

Каждый сценарий сам читает исходные файлы из `materials`.
Сравните содержимое `out` с [образцами](result).
Первый сценарий сверяет круг с рисунком. Второй сверяет знаки с сообщением участника.
Игра и подключение к сайту для проверки не нужны.

<div align="center">

## Что дано

</div>

25 июня 2018 года в Steam появилась запись о 36 знаках на Xbox вместо 32 на ПК (PitchBright) ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=61#c1727575977538923141)).
26 июня в [списке Pitch Bright](materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257)) оказалось 47 разных строк ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461285019919450123)).
27 июня появилась запись работы принтера на другой консоли Xbox (Cowrus) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461361318658834432)).

<div align="center">

## По шагам

</div>

### 1. Отсортируйте 35 длинных строк

26 июня 2018 года в чате упомянули равные отступы по краям ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461314979010969600)).
27 июня в чате появился снимок строк после сортировки (<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777)).
Одна строка встретилась 9 раз за 210 попыток ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461451069336190987)).
Тогда же возникла идея повторить её ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/461462294753312768)).
30 июня в сообщении Pitch Bright появилось объяснение, как получить квадрат 36 × 36 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462621326096728064)).

1. Отложите 12 строк короче 36 знаков.
2. Сравните остальные слева направо до первого различия. Поставьте `-` перед `.`, а `.` перед `/`.
3. Пронумеруйте строки от 101 до 135. В строке 101 стоят 14 тире, 8 косых черт и 14 тире.

Сценарий `sort_circle.py` отмечает тире синим, точки оранжевым, косые черты красным.

<p align="center">
<img src="result/1_sorted.png" width="590" alt="В строках с 101 по 135 красные косые черты образуют дугу вдоль левого края.">
</p>

### 2. Сложите две половины

1 июля 2018 года в чате появились [две половины](result/members/2018-07-01_deleted-account_halves.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443)).
В конце верхней половины вместо `128 129 131 133` появились `129 128 133 131` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483)).
При отступах 3, 2, 1 и 0 правило не определяет порядок внутри группы. Возьмите его с исправленного рисунка от 1 июля. Номера строк есть в [ties.txt](materials/ties.txt).

1. Просмотрите каждую строку с обоих концов. Найдите первую пару косых черт на равном расстоянии от краёв.
2. Посчитайте знаки перед парой с одной стороны. Учтите и одиночные косые черты. У строки 109 отступ равен 11.
3. Сгруппируйте строки по отступу. Возьмите строку 101 дважды. Разделите каждую группу поровну по числу косых черт.
4. Соберите верхнюю половину из строк с меньшим числом черт. Остальные поместите в нижнюю.
5. В обеих половинах соблюдайте порядок отступов `14 11 9 7 6 5 4 3 3 2 2 1 1 1 0 0 0 0`.

5 июля в чате объяснили, как найти пары ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825)) и сравнить число черт ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464296784026664960)).
Сценарий читает те же номера. После отступа идёт поровну номеров для верхней и нижней половин. Сначала идут номера верхней.
При отступе 0 у строк 128 и 134 по девять косых черт.

<p align="center">
<img src="result/2_halves.png" width="590" alt="Обе половины начинаются со строки 101. В каждой по 18 строк. В нижней больше красных черт.">
</p>

### 3. Замкните круг

1 июля 2018 года в чате появилось предложение перевернуть одну половину (<img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DAD3ANK**) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462975560910635017)).
Через две минуты в сообщении **Sean** появился [первый круг](result/members/2018-07-01_Sean_circle.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000)).

Поставьте нижнюю половину рисунка наверх.
Под ней разместите группы из верхней половины по отступам от 0 до 14.
Сохраните порядок строк внутри групп и направление чтения слева направо.
Так сценарий повторяет рисунок Sean.

<p align="center">
<img src="result/3_first.png" width="590" alt="В первом круге на местах с 26 по 29 стоят строки 121, 118, 115 и 114.">
</p>

### 4. Проверьте промежутки

Позднее 1 июля в чате обратили внимание на промежутки без синих клеток ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462991098998947850)).
На [новом рисунке](result/members/2018-07-01_deleted-account_gaps.png) две пары строк поменялись местами ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938)).
3 июля у автора ещё оставались сомнения в порядке этих пар ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463515222863511582)).

Поменяйте местами строки 26 и 27, затем 28 и 29.
Получится `118 121 114 115`.
Сверьте [номера строк](result/order.txt) со своим рисунком.
Сценарий сверяет все 1296 знаков с [рисунком](materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp) от 3 июля ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145)).

<p align="center">
<img src="result/4_circle.png" width="590" alt="Оранжевые метки стоят у строк 118, 121, 114 и 115 после перестановки.">
</p>

### 5. Поверните круг вправо

2 июля 2018 года в чате появились отдельные метки ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790)).
На рисунке насчитали 88 групп ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463458429898326016)).
7 июля в объяснении **Sean** появилось условие о повороте ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465261156899094528)).
8 июля в сводке появилась ссылка на [раздел 2.3](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit#heading=h.ud0zjcq2l0hb) ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465318077970513920)).

Поверните квадрат без номеров строк на 90° по часовой стрелке.
Верхняя строка станет правым столбцом.
Сценарий `circle_to_braille.py` повторяет поворот.

<p align="center">
<img src="result/5_turn.png" width="540" alt="После поворота красная часть круга оказалась внизу справа.">
</p>

### 6. Прочитайте буквы

7 июля 2018 года в чате появилась [схема ячеек](result/members/2018-07-07_Sean_cells.png) от **Sean** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738)).
Для букв нужны ячейки с точкой в верхнем ряду ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262322189991936)).

1. Сохраните сетку 36 × 36. В каждом столбце найдите парные косые черты, отсчитывая клетки сверху и снизу.
2. Отметьте только синие тире между ними. Каждое из 235 тире станет выпуклой точкой.
3. Начните счёт с 1 в левом верхнем углу. Найдите начало каждого ряда по таблице.
4. Отведите под ячейку два столбца и три строки. Для следующей ячейки сдвиньтесь на три столбца вправо.

| Верхняя строка | Первый столбец | Ячеек |
| --- | --- | --- |
| 6 | 8 | 8 |
| 9 | 5 | 10 |
| 12 | 3 | 11 |
| 15 | 2 | 11 |
| 18 | 2 | 11 |
| 21 | 3 | 11 |
| 24 | 4 | 10 |
| 27 | 6 | 9 |
| 30 | 9 | 7 |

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
По словам Sean, примерно за пять часов до сообщения они вместе с <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** проверили `NEWPLANETDISCOVERED` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263744650313749)).
Сначала они не заметили изменений.
Затем в чате появилась ссылка на страницу состояния (**thingy**) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465249496180326410)) со словом `PLANET` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465249617034870785)).

По сообщению Sean, вместе с кодом iOS `MULTIPLEPROBESDISPATCHED` код Xbox дал новую распечатку.
В сообщении ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614)) и сводке ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108)) порядок ввода разный.

### 7. Прочитайте все 88 знаков

Позднее 7 июля в чате появился вариант `NEWPLANETDI!COVERED` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281749715255308)).
В следующей записи есть [все девять строк](materials/members/2018-07-07_deleted-account_braille.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224)).
Таблица Braille ASCII сопоставляет каждому узору печатный знак.
По словам <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**, у участников при первом чтении была другая таблица ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465290802654871553)).

Прочитайте все 25 узоров по таблице.
Оставьте буквы и восклицательный знак. Сравните свои строки с [reading.txt](result/reading.txt).

<p align="center">
<img src="result/7_reading.png" width="650" alt="Среди цифр видны оранжевые буквы. Седьмой ряд начинается с красного восклицательного знака.">
</p>

### 8. Сравните спорный знак с S

В первой ячейке седьмого ряда стоят точки `2346`.
У буквы `S` стоят `234` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281848445108235)).
По словам <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**, принтер выдавал эту строку несколько раз ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586)).

Закройте для сравнения правую нижнюю точку.
Сценарий сохраняет исходный знак и отдельно показывает принятый ответ `NEWPLANETDISCOVERED`.

<p align="center">
<img src="result/8_extra.png" width="500" alt="Слева у восклицательного знака есть дополнительная точка внизу справа. У буквы S справа этой точки нет.">
</p>

<div align="center">

## Что не сработало

</div>

- 2 июля 2018 года попытка прочитать фразу по Брайлю не дала результата (<img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation**) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463463479697997825)).
- 3 июля в чате появилась ещё одна неудачная попытка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463773153177501698)).

<div align="center">

## Открытые вопросы

</div>

Лишняя точка могла быть опечаткой? Вопрос Unch Punchem от 7 июля 2018 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465281917646798858)). В ответе <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** за тот же день говорится, что принтер несколько раз повторил одну строку ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586)). По повторам нельзя установить, поставили ли точку намеренно.

Что означают знаки между буквами? Вопрос появился 7 июля 2018 года. Имя автора не сохранилось ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465288569087590422)). По версии Pitch Bright за тот же день, знаки заполняют пустые места ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289674714513420)). В обсуждении есть и цифры, и апостроф, и тире ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465289896555315210)).

Подсказывают ли отметки в углах, что нужен шрифт Брайля? Об этом в чате есть вопрос BHKR от 17 марта 2026 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483518646247751780)). В тот же день у <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** появилась версия об украшении ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483522499013640203)). В переписке нет подтверждения ни одной версии.

Пригодились ли 12 коротких строк? Такой вопрос есть у TheMysticalBard от 9 июля 2018 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465959614832443392)). По ответу Pitch Bright за тот же день, эти строки для решения не понадобились ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465959665243783169)).
16 марта 2026 года в чате появилась догадка DarkMatter о слове BRAILLEASCII ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483213758800068781)). По замечанию **BigDusty**, для этого пришлось бы иначе разбить строки ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1483237364636848220)). Подтверждения в переписке нет.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (29)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt](materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt) | 47 разных строк в исходном порядке | Оригинал: Pitch Bright, [26 июня 2018](https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257) |
| [materials/ties.txt](materials/ties.txt) | Номера строк для четырёх групп с несколькими парами | Восстановлено для этой карты, основа: участник без подписи, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483) |
| [materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp](materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp) | Образец из 36 × 36 знаков для сравнения | Оригинал: участник без подписи, [3 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145) |
| [materials/members/2018-07-07_deleted-account_braille.txt](materials/members/2018-07-07_deleted-account_braille.txt) | Все 88 знаков в записи Braille ASCII | Оригинал: участник без подписи, [7 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224) |
| [scripts/sort_circle.py](scripts/sort_circle.py) | Расставить строки по парам косых черт и проверить круг | Восстановлено для этой карты, основа: Pitch Bright, DAD3ANK, Sean и участник без подписи, [5 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825) |
| [scripts/circle_to_braille.py](scripts/circle_to_braille.py) | Прочитать тире и сравнить два варианта | Восстановлено для этой карты, основа: Sean, Pitch Bright и участник без подписи, [7 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738) |
| [result/1_sorted.png](result/1_sorted.png) | Длинные строки с номерами от 101 до 135 | Результат `scripts/sort_circle.py` |
| [result/2_halves.png](result/2_halves.png) | Две половины перед соединением | Результат `scripts/sort_circle.py` |
| [result/3_first.png](result/3_first.png) | Первый круг с отметками у строк с 26 по 29 | Результат `scripts/sort_circle.py` |
| [result/4_circle.png](result/4_circle.png) | Круг после двух перестановок | Результат `scripts/sort_circle.py` |
| [result/order.txt](result/order.txt) | Порядок строк до и после перестановок | Результат `scripts/sort_circle.py` |
| [result/5_turn.png](result/5_turn.png) | Поворот на четверть оборота вправо | Результат `scripts/circle_to_braille.py` |
| [result/6_cells.png](result/6_cells.png) | 235 тире как точки в 88 ячейках | Результат `scripts/circle_to_braille.py` |
| [result/7_reading.png](result/7_reading.png) | Все знаки с оранжевыми буквами | Результат `scripts/circle_to_braille.py` |
| [result/8_extra.png](result/8_extra.png) | Лишняя точка в восклицательном знаке | Результат `scripts/circle_to_braille.py` |
| [result/reading.txt](result/reading.txt) | Девять строк и три варианта чтения | Результат `scripts/circle_to_braille.py` |
| [result/members/2018-06-27_Pitch-Bright_sorted.png](result/members/2018-06-27_Pitch-Bright_sorted.png) | Строки после сортировки | Оригинал: Pitch Bright, [27 июня 2018](https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777) |
| [result/members/2018-06-30_deleted-account_shape.png](result/members/2018-06-30_deleted-account_shape.png) | Дуга в тексте | Оригинал: участник без подписи, [30 июня 2018](https://discord.com/channels/460626942190813184/461275582970462209/462692177445781565) |
| [result/members/2018-06-30_deleted-account_shape2.png](result/members/2018-06-30_deleted-account_shape2.png) | Выделенные косые черты | Оригинал: участник без подписи, [30 июня 2018](https://discord.com/channels/460626942190813184/461275582970462209/462693083792932876) |
| [result/members/2018-06-30_deleted-account_shape3.png](result/members/2018-06-30_deleted-account_shape3.png) | Три цвета до сборки круга | Оригинал: участник без подписи, [30 июня 2018](https://discord.com/channels/460626942190813184/461275582970462209/462694272777453569) |
| [result/members/2018-07-01_deleted-account_halves.png](result/members/2018-07-01_deleted-account_halves.png) | Первые две половины | Оригинал: участник без подписи, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443) |
| [result/members/2018-07-01_deleted-account_revised.png](result/members/2018-07-01_deleted-account_revised.png) | Половины после перестановки | Оригинал: участник без подписи, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483) |
| [result/members/2018-07-01_Sean_circle.png](result/members/2018-07-01_Sean_circle.png) | Первый замкнутый круг | Оригинал: Sean, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000) |
| [result/members/2018-07-01_deleted-account_gaps.png](result/members/2018-07-01_deleted-account_gaps.png) | Промежутки после двух перестановок | Оригинал: участник без подписи, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938) |
| [result/members/2018-07-02_deleted-account_xboxstrings1.png](result/members/2018-07-02_deleted-account_xboxstrings1.png) | Круг 2 июля | Оригинал: участник без подписи, [2 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463455654338625558) |
| [result/members/2018-07-02_deleted-account_blocks.png](result/members/2018-07-02_deleted-account_blocks.png) | Группы до поворота | Оригинал: участник без подписи, [2 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790) |
| [result/members/2018-07-07_Sean_cells.png](result/members/2018-07-07_Sean_cells.png) | Схема расположения ячеек | Оригинал: Sean, [7 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738) |
| [result/members/2018-07-07_Sean_summary.png](result/members/2018-07-07_Sean_summary.png) | Ячейки в сводке | Оригинал: Sean, [7 июля 2018](https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108) |
| [result/members/2018-07-07_deleted-account_braille2.png](result/members/2018-07-07_deleted-account_braille2.png) | Знаки поверх точек | Оригинал: участник без подписи, [7 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465295632140337152) |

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
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | В разделе 2.3 участники описали поворот вправо |
| [Алфавит Брайля](https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/) | PharmaBraille | Таблица для проверки букв из сообщения gareB3AR |
| [Строки Xbox One](https://github.com/gamesbyian/GRA-EDISNI/blob/main/data/printer-reference/xbox-one-raw.txt) | gamesbyian | Список для сверки строк принтера |
| [inside_arg.ipynb](https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb) | shirazkn | В файле есть данные Xbox и ПК |
| [94rsTwt8](https://pastebin.com/94rsTwt8) |  | Строки до сборки круга |
| [8GVvYbpT](https://pastebin.com/8GVvYbpT) |  | Порядок строк в готовом круге |

</div>

<!-- /links -->
