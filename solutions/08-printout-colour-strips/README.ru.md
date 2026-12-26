<div align="center">

# Как прочитать цветные полосы на двух распечатках

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

Раньше после каждого принятого слова сайт Playdead выдавал новую распечатку. На первых двух листах есть тонкая полоса красных, зелёных и синих меток. Прочитайте их и сравните сообщения.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=coloured-strip-first-printer-picture)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа прочитать полосы

</div>

**Вручную.** Подготовьте GIMP, бумагу и [таблицу ASCII](materials/ascii.txt). В кодировке ASCII у каждого знака есть номер. В таблице каждый номер записан восемью двоичными цифрами.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `08-printout-colour-strips` и выполните обе команды.

    python -m pip install Pillow
    python scripts/strip_to_text.py

Сравните файлы в `out` с [результатами](result).
Сценарий работает без сети.

<div align="center">

## Что дано

</div>

1 июля 2018 года в чате появился [снимок листа](materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png) от <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** без подписи ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708)). Через четыре часа в сообщении hi появился [ответ](../06-ios-printer-letters/result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) на `MULTIPLEPROBESDISPATCHED` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578)).
Возьмите полноразмерные [index.png](materials/members/2018-07-03_TranceFormation_index.png) и [secret2.png](materials/members/2018-07-07_Sean_secret2.png). Размер каждого изображения 2222 × 2222 пикселя. Считайте `x` вправо и `y` вниз от точки `0,0` в левом верхнем углу.

<div align="center">

## По шагам

</div>

### 1. Найдите два ряда на первом листе

2 июля 2018 года в сообщении <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** упомянуты цветные пиксели ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463435654169362481)). Следом в чате появился [фрагмент двух рядов](materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png) от `___mh___.` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948)).
3 июля в сообщении `___mh___.` отмечена каждая девятая красная метка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463543891572948996)). В приложенной таблице [67 групп](materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892)). Позже от TranceFormation поступило полное изображение ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560)).

Схема показывает начало каждого ряда. `B` означает синий, `G` зелёный, `R` красный. Первая красная метка нижнего ряда завершает последнюю группу верхнего.

1. Откройте `index.png` в GIMP через Ctrl+O. Установите внизу масштаб 1600 %. Координаты указателя видны слева внизу.
2. Читайте ряд `y=160` от `x=925` до `1744`. Между красными разделителями запишите по восемь меток. Ширина метки около двух пикселей. Разделите широкие одноцветные участки поровну.
3. После 41 группы перейдите к ряду `y=166` от `x=925` до `1445`. Пропустите первый красный разделитель и прочитайте 26 групп. Остановитесь после восьмой метки группы 67.

Сценарий `strip_to_text.py` находит красные метки через равные промежутки и читает цвета между ними по центрам меток. В [groups.txt](result/groups.txt) указана первая точка каждой группы.

<p align="center">
<img src="result/1_rows.png" width="730" alt="Верхний ряд начинается с синей метки, нижний с красного разделителя. Оба фрагмента начинаются на x=924.">
</p>

### 2. Прочитайте восемь меток как один знак

В сообщении `___mh___.` от 3 июля 2018 года синему приписана единица ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685149889003530)). В самих цифрах цвета расставлены наоборот ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685169346510868)). Красный отделяет группы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195)).

1. Запишите первые восемь меток как `BGGGBGGG`. Пропустите красный разделитель.
2. Замените зелёный на `1`, синий на `0`. Найдите `01110111` в таблице ASCII. Числу 119 соответствует строчная `w`.
3. Прочитайте остальные группы по порядку. Сохраните `00100000` как пробел и `01111100` как `|`.

Сценарий проверяет оба варианта. Единица для зелёного даёт 67 печатных знаков ASCII. Единица для синего не даёт ни одного.

<p align="center">
<img src="result/2_bits.png" width="740" alt="Синий и зелёный дают 01110111. Красный отделяет первый знак от следующего.">
</p>

### 3. Проверьте пропущенную букву

3 июля 2018 года в сообщении <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** отмечено `warnng` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463814741366931456)) в [записи из 66 групп](materials/members/2018-07-03_mechler_bits.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450)). В ответе без подписи описано, как при чтении с конца нашлась `i` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463816457848094720)). 4 июля в сводке **Sean** приведён полный текст с единицей для зелёного ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/463905599877283852)).

Отсчитайте три группы от правого края нижнего ряда. Группа 65 даёт `01101001`, букву `i`. Сравните также группы 39 и 40. Скобки `[]` стоят рядом. Сценарий сверяет все 67 групп с исходной таблицей цветов.

`warning |factor 1 security passed| - |[] factors remaining| warning`

<p align="center">
<img src="result/3_warning.png" width="655" alt="Группы 39 и 40 дают скобки. Группа 65 возвращает пропущенную i в warning.">
</p>

### 4. Прочитайте вторую распечатку

7 июля 2018 года в сообщении **Sean** описан ввод `NEWPLANETDISCOVERED` после первого слова ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614)). Следом появилась вторая распечатка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624)). Тем же способом ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465262973590437898)) получилось `factod` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263105669201921)). В следующем сообщении Sean под вопросом оказалась последняя буква. Возможно, это `r` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465263128850989067)).

1. Откройте `secret2.png` при масштабе 1600 %. Прочитайте единственный ряд `y=298` от `x=328` до `1748`. В нём 70 красных разделителей и 71 группа.
2. Проверьте оба варианта на `GBBBGBBB`. При замене синего на `1` и зелёного на `0` снова получится `w`.
3. Прочитайте группу 15 как `01110010`, букву `r`. Сохраните это соответствие цветов для всего ряда.

Сценарий получает 71 печатный знак только при замене синего на единицу.

`warning |factor 2 security passed| | [error] factors remaining| warning`

<p align="center">
<img src="result/4_second.png" width="740" alt="Цвета для единицы и нуля поменялись местами. Первый знак w, пятнадцатый r.">
</p>

<div align="center">

## Что не сработало

</div>

2 июля 2018 года в сообщении `___mh___.` появилась догадка. Красная метка над зелёной могла обозначать начало или конец ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948)). Подсчёт 3 июля показал, что красный разделяет знаки ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195)).

<div align="center">

## Поздние проверки

</div>

13 апреля 2019 года в записи <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** для второй полосы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702945102725140)) зелёному соответствовал ноль ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702920830287895)), синему единица ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566702933387903001)). В ответе **thingy** стоит `factor 2` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297)).

<div align="center">

## Открытые вопросы

</div>

3 июля 2018 года в чате появился вопрос `___mh___.` о возможном числе внутри скобок ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463731645892263946)). На [первом листе](result/members/2019-04-13_thingy_first_unknown.png) у **thingy** 13 апреля 2019 года скобки тоже пусты ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841)).

13 апреля 2019 года в чате появился вопрос <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**. Всегда ли `MULTIPLEPROBESDISPATCHED` даёт один и тот же лист ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566703670381510656))? В опыте thingy участвовали это слово, `LIFEDETECTED` и `NEWPLANETDISCOVERED`. Любое из трёх слов на первом месте давало первый лист ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841)). Любое из двух оставшихся давало [второй лист](result/members/2019-04-13_thingy_second_unknown.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946)).
В выгрузках Discord и Steam нет объяснения, почему цвета поменялись местами.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (15)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png](materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png) | Первый снимок распечатки | Оригинал: Pitch Bright, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708) |
| [materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png](materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png) | Фрагмент двух рядов крупным планом | Оригинал: ___mh___., [2 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948) |
| [materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt](materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt) | 67 групп в исходном тексте RTF | Оригинал: ___mh___., [3 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892) |
| [materials/members/2018-07-03_TranceFormation_index.png](materials/members/2018-07-03_TranceFormation_index.png) | Первая распечатка 2222 × 2222 | Оригинал: TranceFormation, [3 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560) |
| [materials/members/2018-07-03_mechler_bits.txt](materials/members/2018-07-03_mechler_bits.txt) | 66 групп с пропущенной буквой | Оригинал: mechler, [3 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450) |
| [materials/members/2018-07-07_Sean_secret2.png](materials/members/2018-07-07_Sean_secret2.png) | Вторая распечатка 2222 × 2222 | Оригинал: Sean, [7 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624) |
| [materials/ascii.txt](materials/ascii.txt) | Восемь битов, десятичное число и знак ASCII | Сделано для этой карты |
| [scripts/strip_to_text.py](scripts/strip_to_text.py) | Найти полосы и прочитать оба сообщения | Восстановлено для этой карты, основа: ___mh___., Sean, mechler, Pitch Bright и thingy, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297) |
| [result/1_rows.png](result/1_rows.png) | Начало двух рядов на первом листе | Результат `scripts/strip_to_text.py` |
| [result/2_bits.png](result/2_bits.png) | Восемь меток и один разделитель | Результат `scripts/strip_to_text.py` |
| [result/3_warning.png](result/3_warning.png) | Две скобки и пропущенная буква | Результат `scripts/strip_to_text.py` |
| [result/4_second.png](result/4_second.png) | Первый и пятнадцатый знаки на втором листе | Результат `scripts/strip_to_text.py` |
| [result/groups.txt](result/groups.txt) | Координаты, цвета и текст всех 138 групп | Результат `scripts/strip_to_text.py` |
| [result/members/2019-04-13_thingy_first_unknown.png](result/members/2019-04-13_thingy_first_unknown.png) | Первое слово в повторном опыте | Оригинал: thingy, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841) |
| [result/members/2019-04-13_thingy_second_unknown.png](result/members/2019-04-13_thingy_second_unknown.png) | Второе слово в повторном опыте | Оригинал: thingy, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946) |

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
| [RapidTables](https://www.rapidtables.com/convert/number/binary-to-ascii.html) | участник без подписи | В сообщении без подписи есть ссылка на перевод двоичных чисел в ASCII. |
| [Cryptii](https://cryptii.com/) |  | В сообщении mechler есть ссылка на сайт для группировки битов. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | В общей записи AsinoEsel и других игроков есть ответы принтера. |
| [Game Detectives](https://wiki.gamedetectives.net/index.php?title=Inside_ARG) | Crash, Sean, Layk и Thingy | Группа собрала решения загадок с принтером. Здесь проверить не удалось (HTTP 403). |

</div>

<!-- /links -->
