<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Как прочитать цветные полосы на двух распечатках

</div>

Раньше после каждого принятого слова сайт Playdead выдавал новую распечатку. На первых двух листах есть тонкая полоса красных, зелёных и синих меток. Прочитайте их и сравните сообщения.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=coloured-strip-first-printer-picture"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Два способа прочитать полосы

</div>

**Вручную.** Подготовьте GIMP, бумагу и таблицу ASCII. В кодировке ASCII у каждого знака есть номер. В таблице каждый номер записан восемью двоичными цифрами.<br><code>ascii.txt</code> <a href="materials/ascii.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · таблицу ASCII · materials/ascii.txt"></a>

**С помощью Python 3 и Pillow.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

Откройте PowerShell в папке `08-printout-colour-strips` и выполните обе команды.

    python -m pip install Pillow
    python scripts/strip_to_text.py

Сравните файлы в `out` с результатами.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a><br>
Сценарий работает без сети.

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

1 июля 2018 года в чате появился снимок листа от <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** без подписи. Через четыре часа в сообщении hi появился ответ на `MULTIPLEPROBESDISPATCHED`.<br>1 июля 2018, Pitch Bright · <code>2018-07-01_<wbr>Pitch-Bright_<wbr>Screen_<wbr>Shot_<wbr>2018-07-01_<wbr>at_<wbr>2.57.55_<wbr>PM.png</code> <a href="materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · снимок листа · materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"></a><br>1 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a><br>1 июля 2018, hi · <code>2018-07-01_<wbr>hi_<wbr>multiple_<wbr>probes_<wbr>dispatched_<wbr>printer_<wbr>response.png</code> <a href="../06-ios-printer-letters/result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · ответ · ../06-ios-printer-letters/result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>1 июля 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a><br>
Возьмите полноразмерные index.png и secret2.png. Размер каждого изображения 2222 × 2222 пикселя. Считайте `x` вправо и `y` вниз от точки `0,0` в левом верхнем углу.<br>3 июля 2018, TranceFormation · <code>2018-07-03_<wbr>TranceFormation_<wbr>index.png</code> <a href="materials/members/2018-07-03_TranceFormation_index.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · index.png · materials/members/2018-07-03_TranceFormation_index.png"></a><br>7 июля 2018, Sean · <code>2018-07-07_<wbr>Sean_<wbr>secret2.png</code> <a href="materials/members/2018-07-07_Sean_secret2.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · secret2.png · materials/members/2018-07-07_Sean_secret2.png"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Найдите два ряда на первом листе

2 июля 2018 года в сообщении <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation** упомянуты цветные пиксели. Следом в чате появился фрагмент двух рядов от `___mh___.`.<br>2 июля 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/463435654169362481"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, TranceFormation"></a><br>2 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. · <code>2018-07-02_<wbr>_<wbr>_<wbr>_<wbr>mh_<wbr>_<wbr>_<wbr>_<wbr>Screen_<wbr>Shot_<wbr>2018-07-02_<wbr>at_<wbr>4.33.21_<wbr>PM.png</code> <a href="materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · фрагмент двух рядов · materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"></a><br>2 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, ___mh___."></a><br>
3 июля в сообщении `___mh___.` отмечена каждая девятая красная метка. В приложенной таблице 67 групп. Позже от TranceFormation поступило полное изображение.<br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463543891572948996"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. · <code>2018-07-03_<wbr>_<wbr>_<wbr>_<wbr>mh_<wbr>_<wbr>_<wbr>_<wbr>MulProDisRGBlines.rtf.txt</code> <a href="materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · 67 групп · materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"></a><br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>3 июля 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, TranceFormation"></a>

Схема показывает начало каждого ряда. `B` означает синий, `G` зелёный, `R` красный. Первая красная метка нижнего ряда завершает последнюю группу верхнего.

1. Откройте `index.png` в GIMP через Ctrl+O. Установите внизу масштаб 1600 %. Координаты указателя видны слева внизу.
2. Читайте ряд `y=160` от `x=925` до `1744`. Между красными разделителями запишите по восемь меток. Ширина метки около двух пикселей. Разделите широкие одноцветные участки поровну.
3. После 41 группы перейдите к ряду `y=166` от `x=925` до `1445`. Пропустите первый красный разделитель и прочитайте 26 групп. Остановитесь после восьмой метки группы 67.

Сценарий `strip_to_text.py` находит красные метки через равные промежутки и читает цвета между ними по центрам меток. В <code>groups.txt</code> указана первая точка каждой группы.<br><code>groups.txt</code> <a href="result/groups.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · groups.txt · result/groups.txt"></a>

<p align="center">
<img src="result/1_rows.png" width="730" alt="Верхний ряд начинается с синей метки, нижний с красного разделителя. Оба фрагмента начинаются на x=924.">
</p>

### 2. Прочитайте восемь меток как один знак

В сообщении `___mh___.` от 3 июля 2018 года синему приписана единица. В самих цифрах цвета расставлены наоборот. Красный отделяет группы.<br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463685149889003530"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463685169346510868"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a>

1. Запишите первые восемь меток как `BGGGBGGG`. Пропустите красный разделитель.
2. Замените зелёный на `1`, синий на `0`. Найдите `01110111` в таблице ASCII. Числу 119 соответствует строчная `w`.
3. Прочитайте остальные группы по порядку. Сохраните `00100000` как пробел и `01111100` как `|`.

Сценарий проверяет оба варианта. Единица для зелёного даёт 67 печатных знаков ASCII. Единица для синего не даёт ни одного.

<p align="center">
<img src="result/2_bits.png" width="740" alt="Синий и зелёный дают 01110111. Красный отделяет первый знак от следующего.">
</p>

### 3. Проверьте пропущенную букву

3 июля 2018 года в сообщении <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="Аватар mechler">&nbsp;**mechler** отмечено `warnng` в записи из 66 групп. В ответе без подписи описано, как при чтении с конца нашлась `i`. 4 июля в сводке **Sean** приведён полный текст с единицей для зелёного.<br>3 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/463814741366931456"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, mechler"></a><br>3 июля 2018, mechler · <code>2018-07-03_<wbr>mechler_<wbr>bits.txt</code> <a href="materials/members/2018-07-03_mechler_bits.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · записи из 66 групп · materials/members/2018-07-03_mechler_bits.txt"></a><br>3 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, mechler"></a><br>3 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463816457848094720"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a><br>4 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/463905599877283852"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Sean"></a>

Отсчитайте три группы от правого края нижнего ряда. Группа 65 даёт `01101001`, букву `i`. Сравните также группы 39 и 40. Скобки `[]` стоят рядом. Сценарий сверяет все 67 групп с исходной таблицей цветов.

`warning |factor 1 security passed| - |[] factors remaining| warning`

<p align="center">
<img src="result/3_warning.png" width="655" alt="Группы 39 и 40 дают скобки. Группа 65 возвращает пропущенную i в warning.">
</p>

### 4. Прочитайте вторую распечатку

7 июля 2018 года в сообщении **Sean** описан ввод `NEWPLANETDISCOVERED` после первого слова. Следом появилась вторая распечатка. Тем же способом получилось `factod`. В следующем сообщении Sean под вопросом оказалась последняя буква. Возможно, это `r`.<br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262973590437898"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465263105669201921"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465263128850989067"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a>

1. Откройте `secret2.png` при масштабе 1600 %. Прочитайте единственный ряд `y=298` от `x=328` до `1748`. В нём 70 красных разделителей и 71 группа.
2. Проверьте оба варианта на `GBBBGBBB`. При замене синего на `1` и зелёного на `0` снова получится `w`.
3. Прочитайте группу 15 как `01110010`, букву `r`. Сохраните это соответствие цветов для всего ряда.

Сценарий получает 71 печатный знак только при замене синего на единицу.

`warning |factor 2 security passed| | [error] factors remaining| warning`

<p align="center">
<img src="result/4_second.png" width="740" alt="Цвета для единицы и нуля поменялись местами. Первый знак w, пятнадцатый r.">
</p>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

2 июля 2018 года в сообщении `___mh___.` появилась догадка. Красная метка над зелёной могла обозначать начало или конец. Подсчёт 3 июля показал, что красный разделяет знаки.<br>2 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, ___mh___."></a><br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Поздние проверки

</div>

13 апреля 2019 года в записи <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** для второй полосы зелёному соответствовал ноль, синему единица. В ответе **thingy** стоит `factor 2`.<br>13 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566702945102725140"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>13 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566702920830287895"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>13 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566702933387903001"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

3 июля 2018 года в чате появился вопрос `___mh___.` о возможном числе внутри скобок. На первом листе у **thingy** 13 апреля 2019 года скобки тоже пусты.<br>3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463731645892263946"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>13 апреля 2019, thingy · <code>2019-04-13_<wbr>thingy_<wbr>first_<wbr>unknown.png</code> <a href="result/members/2019-04-13_thingy_first_unknown.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · первом листе · result/members/2019-04-13_thingy_first_unknown.png"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a>

13 апреля 2019 года в чате появился вопрос <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**. Всегда ли `MULTIPLEPROBESDISPATCHED` даёт один и тот же лист? В опыте thingy участвовали это слово, `LIFEDETECTED` и `NEWPLANETDISCOVERED`. Любое из трёх слов на первом месте давало первый лист. Любое из двух оставшихся давало второй лист.<br>13 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566703670381510656"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, thingy · <code>2019-04-13_<wbr>thingy_<wbr>second_<wbr>unknown.png</code> <a href="result/members/2019-04-13_thingy_second_unknown.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · второй лист · result/members/2019-04-13_thingy_second_unknown.png"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>
В выгрузках Discord и Steam нет объяснения, почему цвета поменялись местами.

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (15)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>members/<wbr>2018-07-01_<wbr>Pitch-Bright_<wbr>Screen_<wbr>Shot_<wbr>2018-07-01_<wbr>at_<wbr>2.57.55_<wbr>PM.png</code> <a href="materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"></a><br>Первый снимок распечатки<br>Оригинал · 1 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-02_<wbr>_<wbr>_<wbr>_<wbr>mh_<wbr>_<wbr>_<wbr>_<wbr>Screen_<wbr>Shot_<wbr>2018-07-02_<wbr>at_<wbr>4.33.21_<wbr>PM.png</code> <a href="materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"></a><br>Фрагмент двух рядов крупным планом<br>Оригинал · 2 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, ___mh___."></a> |
| <code>materials/<wbr>members/<wbr>2018-07-03_<wbr>_<wbr>_<wbr>_<wbr>mh_<wbr>_<wbr>_<wbr>_<wbr>MulProDisRGBlines.rtf.txt</code> <a href="materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"></a><br>67 групп в исходном тексте RTF<br>Оригинал · 3 июля 2018, &#95;&#95;&#95;mh&#95;&#95;&#95;. <a href="https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a> |
| <code>materials/<wbr>members/<wbr>2018-07-03_<wbr>TranceFormation_<wbr>index.png</code> <a href="materials/members/2018-07-03_TranceFormation_index.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-03_TranceFormation_index.png"></a><br>Первая распечатка 2222 × 2222<br>Оригинал · 3 июля 2018, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, TranceFormation"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-03_<wbr>mechler_<wbr>bits.txt</code> <a href="materials/members/2018-07-03_mechler_bits.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-03_mechler_bits.txt"></a><br>66 групп с пропущенной буквой<br>Оригинал · 3 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, mechler"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-07_<wbr>Sean_<wbr>secret2.png</code> <a href="materials/members/2018-07-07_Sean_secret2.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-07_Sean_secret2.png"></a><br>Вторая распечатка 2222 × 2222<br>Оригинал · 7 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a> |
| <code>materials/<wbr>ascii.txt</code> <a href="materials/ascii.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/ascii.txt"></a><br>Восемь битов, десятичное число и знак ASCII<br>Сделано для этой карты |
| <code>scripts/<wbr>strip_<wbr>to_<wbr>text.py</code> <a href="scripts/strip_to_text.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/strip_to_text.py"></a><br>Найти полосы и прочитать оба сообщения<br>Восстановлено для этой карты, основа: ___mh___., Sean, mechler, Pitch Bright и thingy<br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a> |
| <code>result/<wbr>1_<wbr>rows.png</code> <a href="result/1_rows.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_rows.png"></a><br>Начало двух рядов на первом листе<br>Результат `scripts/strip_to_text.py` |
| <code>result/<wbr>2_<wbr>bits.png</code> <a href="result/2_bits.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_bits.png"></a><br>Восемь меток и один разделитель<br>Результат `scripts/strip_to_text.py` |
| <code>result/<wbr>3_<wbr>warning.png</code> <a href="result/3_warning.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_warning.png"></a><br>Две скобки и пропущенная буква<br>Результат `scripts/strip_to_text.py` |
| <code>result/<wbr>4_<wbr>second.png</code> <a href="result/4_second.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_second.png"></a><br>Первый и пятнадцатый знаки на втором листе<br>Результат `scripts/strip_to_text.py` |
| <code>result/<wbr>groups.txt</code> <a href="result/groups.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/groups.txt"></a><br>Координаты, цвета и текст всех 138 групп<br>Результат `scripts/strip_to_text.py` |
| <code>result/<wbr>members/<wbr>2019-04-13_<wbr>thingy_<wbr>first_<wbr>unknown.png</code> <a href="result/members/2019-04-13_thingy_first_unknown.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-13_thingy_first_unknown.png"></a><br>Первое слово в повторном опыте<br>Оригинал · 13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a> |
| <code>result/<wbr>members/<wbr>2019-04-13_<wbr>thingy_<wbr>second_<wbr>unknown.png</code> <a href="result/members/2019-04-13_thingy_second_unknown.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-13_thingy_second_unknown.png"></a><br>Второе слово в повторном опыте<br>Оригинал · 13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **RapidTables** · участник без подписи <a href="https://www.rapidtables.com/convert/number/binary-to-ascii.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · RapidTables"></a><br>В сообщении без подписи есть ссылка на перевод двоичных чисел в ASCII. |
| **Cryptii** <a href="https://cryptii.com/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Cryptii"></a><br>В сообщении mechler есть ссылка на сайт для группировки битов. |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a><br>В общей записи AsinoEsel и других игроков есть ответы принтера. |
| **Game Detectives** · Crash, Sean, Layk и Thingy <a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Game Detectives"></a><br>Группа собрала решения загадок с принтером. Здесь проверить не удалось (HTTP 403). |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
