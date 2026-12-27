<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Шесть слоёв и путь на картинке gate/98

</div>

Шесть кодов Switch задают шесть цветов в шуме gate/98. Каждый цвет даёт части букв. После чтения текста участники нашли в точках ещё один рисунок.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=six-hidden-colour-layers"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте Photoshop или загрузите готовые слои в GIMP. Отсчитайте пиксели от нуля слева вверху. Работайте с копией.

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `12-gate98-six-layers` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/six_layers.py

Сравните файлы в `out` с образцами. Прочитайте `2_address.png` сами. Сценарий проверяет семь сеток и все 2304 клетки маленького рисунка.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

13 апреля 2019 года <img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="Аватар SSSZmeY">&nbsp;**SSSZmeY** указал путь к картинке. <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation** различил тёмные оттенки. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** отметил белым все чисто чёрные точки. Откройте `materials/gate98.png` размером 2048 × 4096. Шесть строк в `colours.txt` взяты из решения для Switch в папке 07.<br>13 апреля 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, SSSZmeY"></a><br>13 апреля 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/566769525563850813"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, TranceFormation"></a><br>13 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566774079198330881"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Выделите каждый цвет

14 апреля 2019 года <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** выбрал в Photoshop Select → Color Range. <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Аватар gsBASE">&nbsp;**gsBASE** предложил цвета Switch. Rozza записал шесть кодов. Задайте цвет переднего плана `#020206`. В Color Range выберите Sampled Colors и Fuzziness 0. Скопируйте выделение на новый слой. Повторите на исходнике для каждого кода. Сценарий отбирает точные значения RGB. На схеме показаны участки с буквами.<br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566780848020389888"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a><br>14 апреля 2019, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/566787714188312587"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, gsBASE"></a><br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a>

<p align="center">
<img src="result/1_colours.png" width="760" alt="Части букв">
</p>

Откройте восемь слоёв в PNG из файла Codes.psd, который <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** выложил 14 апреля 2019 года. В таблице файлов указаны координаты левого верхнего угла каждого слоя на холсте 4096 × 8192. Три пары цифр в имени обозначают синий, зелёный и красный.<br><code>layers</code> <a href="result/layers"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · восемь слоёв в PNG · result/layers"></a><br>14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a>

Шесть пронумерованных слоёв совпадают с PNG из сообщения без подписи от 14 апреля 2019 года.<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a>

### 2. Совместите круги

14 апреля 2019 года <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** совместил круги и показал результат. Для повтора мы измерили опорные точки. В каждой паре сначала указан столбец, потом строка исходника. Переместите шесть точек в одно место.<br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566797180032122883"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a><br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566796503092559875"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a>

`020206 (1204,1777)`, `030101 (68,60)`, `030303 (66,875)`, `050105 (51,1660)`, `010401 (1081,81)`, `030300 (1157,811)`.

Отступите от общей точки на 45 пикселей влево и на 757 вниз. Выделите 887 × 114 пикселей. Для наглядности сценарий расширяет каждую точку до 3 × 3.

<p align="center">
<img src="result/2_address.png" width="760" alt="Две строки из шести цветов">
</p>

### 3. Соедините строки

14 апреля 2019 года <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm** прочитал текст и предложил написать `sys` строчными. Прочитайте `REPO/SYS/ACTIVATE_SHUTDOWN_PROT`, затем `OCOL/PROT6y723g90ty9r80234`. Соедините `PROT` и `OCOL`. В тот же день <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** подтвердил путь. В конце сохраните регистр букв. В `alignment.txt` сценарий приводит готовое чтение.<br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566796690384748554"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a><br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566801621208530944"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a><br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566801809272995844"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Как из точек получилась сетка

</div>

14 апреля 2019 года <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** увидел шаг в 16 пикселей. <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm** взял каждый шестнадцатый пиксель. Начните с пар координат под рисунками. Отсчитайте по 16 пикселей вправо и вниз между точками. Сценарий выбирает сетку с наибольшим числом точек каждого цвета. Для ручной проверки откройте сетки 128 × 256 из `result/members`. В именах сначала идёт синий, затем зелёный и красный. Например, `060202` означает RGB `020206`. В сообщении значения умножены на 30. Чёрные точки показаны белым.<br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566859289361252375"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a><br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566878534539280404"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a><br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/566906662234095618"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a><br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095069728047105"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a>

<p align="center">
<img src="result/3_grids.png" width="760" alt="Семь точек отсчёта">
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Шесть квадратов 48 × 48

</div>

В сообщении от 14 апреля 2019 года шесть слоёв сложены вместе. Автор сравнил рисунок с планетой. В сообщении от 15 апреля названа GraphicsGale. В GIMP выделите на каждой сетке, кроме чёрной, квадрат 48 × 48 от `left, top` из `alignment.txt`. Вставьте квадраты слоями в рисунок 48 × 48. Выберите режим «Только светлое». Координаты углов мы определили по готовому рисунку. Сценарий проверяет, что все 1660 цветных точек занимают разные клетки.<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a><br>15 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/567488016244015120"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Сообщение в Discord без имени"></a>

<p align="center">
<img src="result/4_planet.png" width="760" alt="Шесть квадратов вместе">
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Проверка чёрной сетки

</div>

Чёрную сетку опубликовали 14 апреля 2019 года. Вырежьте квадрат со столбца 4 и строки 3. Наша проверка дала 1540 совпадений с пятью цветами. Две лишние точки стоят в `(3,0)` и `(14,0)`. Все 120 красных точек отсутствуют. Сравните три рисунка.<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a>

<p align="center">
<img src="result/5_black.png" width="760" alt="Чёрный, красный и все шесть цветов">
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

14 апреля 2019 года benrt прослушал файл в Audacity. Так прочитать буквы не удалось.<br>14 апреля 2019, benrt <a href="https://discord.com/channels/460626942190813184/461275582970462209/566791273781002240"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, benrt"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Где начать отсчёт? 14 апреля 2019 года <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm** задал вопрос и в тот же день привёл шесть пар. В другом сообщении пары подписаны по цветам. 15 апреля <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** спросил, о каком рисунке 48 × 48 идёт речь. Это рисунок из сообщения от 14 апреля.<br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566878628898537490"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a><br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/566883716723638303"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a><br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/566933400100012032"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a><br>15 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/567244578751774733"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Pitch Bright"></a><br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (44)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>gate98.png</code> <a href="materials/gate98.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/gate98.png"></a><br>Шум gate/98<br>Оригинал · 13 апреля 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, SSSZmeY"></a> |
| <code>materials/<wbr>colours.txt</code> <a href="materials/colours.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/colours.txt"></a><br>Коды Switch<br>Восстановлено для этой карты, основа: Rozza<br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a> |
| <code>scripts/<wbr>six_<wbr>layers.py</code> <a href="scripts/six_layers.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/six_layers.py"></a><br>Разделить и совместить слои<br>Восстановлено для этой карты, основа: Rozza, gsBASE, Algorythm и участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>1_<wbr>colours.png</code> <a href="result/1_colours.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_colours.png"></a><br>Части букв<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>2_<wbr>address.png</code> <a href="result/2_address.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_address.png"></a><br>Две строки из шести цветов<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>3_<wbr>grids.png</code> <a href="result/3_grids.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_grids.png"></a><br>Семь точек отсчёта<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>4_<wbr>planet.png</code> <a href="result/4_planet.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_planet.png"></a><br>Шесть квадратов вместе<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>5_<wbr>black.png</code> <a href="result/5_black.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/5_black.png"></a><br>Чёрный, красный и все шесть цветов<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>alignment.txt</code> <a href="result/alignment.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/alignment.txt"></a><br>Смещения и числа точек<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>planet.png</code> <a href="result/planet.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/planet.png"></a><br>48 × 48<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>020206.png</code> <a href="result/grid_020206.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/grid_020206.png"></a><br>RGB 020206 · 128 × 256<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>030101.png</code> <a href="result/grid_030101.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/grid_030101.png"></a><br>RGB 030101 · 128 × 256<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>030303.png</code> <a href="result/grid_030303.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/grid_030303.png"></a><br>RGB 030303 · 128 × 256<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>050105.png</code> <a href="result/grid_050105.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/grid_050105.png"></a><br>RGB 050105 · 128 × 256<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>010401.png</code> <a href="result/grid_010401.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/grid_010401.png"></a><br>RGB 010401 · 128 × 256<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>030300.png</code> <a href="result/grid_030300.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/grid_030300.png"></a><br>RGB 030300 · 128 × 256<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>grid_<wbr>000000.png</code> <a href="result/grid_000000.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/grid_000000.png"></a><br>RGB 000000 · 128 × 256<br>Результат `scripts/six_layers.py` |
| <code>result/<wbr>layers/<wbr>merged-inverted.png</code> <a href="result/layers/merged-inverted.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/merged-inverted.png"></a><br>Codes Group Merged and Inverted · (0, 0)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>white.png</code> <a href="result/layers/white.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/white.png"></a><br>Белый фон · (0, 0)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>010401.png</code> <a href="result/layers/010401.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/010401.png"></a><br>Слой 010401 · (678, 2194)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>050105.png</code> <a href="result/layers/050105.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/050105.png"></a><br>Слой 050105 · (1705, 613)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>000303.png</code> <a href="result/layers/000303.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/000303.png"></a><br>Слой 000303 · (602, 1464)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>060202.png</code> <a href="result/layers/060202.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/060202.png"></a><br>Слой 060202 · (568, 496)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>030303.png</code> <a href="result/layers/030303.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/030303.png"></a><br>Слой 030303 · (1709, 1400)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>layers/<wbr>010103.png</code> <a href="result/layers/010103.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/layers/010103.png"></a><br>Слой 010103 · (1707, 2215)<br>Оригинал · 14 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Pitch Bright"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>1.png</code> <a href="result/members/2019-04-14_Rozza_1.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_Rozza_1.png"></a><br>Слой 1<br>Оригинал · 14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>2.png</code> <a href="result/members/2019-04-14_Rozza_2.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_Rozza_2.png"></a><br>Слой 2<br>Оригинал · 14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>3.png</code> <a href="result/members/2019-04-14_Rozza_3.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_Rozza_3.png"></a><br>Слой 3<br>Оригинал · 14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>4.png</code> <a href="result/members/2019-04-14_Rozza_4.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_Rozza_4.png"></a><br>Слой 4<br>Оригинал · 14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>5.png</code> <a href="result/members/2019-04-14_Rozza_5.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_Rozza_5.png"></a><br>Слой 5<br>Оригинал · 14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Rozza_<wbr>6.png</code> <a href="result/members/2019-04-14_Rozza_6.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_Rozza_6.png"></a><br>Слой 6<br>Оригинал · 14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>out2_<wbr>000000.png</code> <a href="result/members/2019-04-14_deleted-account_out2_000000.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_out2_000000.png"></a><br>BGR 000000 · 2048 × 4096<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>000000.png</code> <a href="result/members/2019-04-14_deleted-account_000000.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_000000.png"></a><br>BGR 000000 · 128 × 256<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>000303.png</code> <a href="result/members/2019-04-14_deleted-account_000303.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_000303.png"></a><br>BGR 000303 · 128 × 256<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094768832741377"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>010103.png</code> <a href="result/members/2019-04-14_deleted-account_010103.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_010103.png"></a><br>BGR 010103 · 128 × 256<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094781310664742"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>010401.png</code> <a href="result/members/2019-04-14_deleted-account_010401.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_010401.png"></a><br>BGR 010401 · 128 × 256<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094788810342402"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>030303.png</code> <a href="result/members/2019-04-14_deleted-account_030303.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_030303.png"></a><br>BGR 030303 · 128 × 256<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094792836612158"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>050105.png</code> <a href="result/members/2019-04-14_deleted-account_050105.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_050105.png"></a><br>BGR 050105 · 128 × 256<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094796179472395"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>060202.png</code> <a href="result/members/2019-04-14_deleted-account_060202.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_060202.png"></a><br>BGR 060202 · 128 × 256<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567094799065153579"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>planet.png</code> <a href="result/members/2019-04-14_deleted-account_planet.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_deleted-account_planet.png"></a><br>Сводный рисунок из сообщения<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-13_<wbr>thingy_<wbr>bytes.py.txt</code> <a href="tools/members/2019-04-13_thingy_bytes.py.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2019-04-13_thingy_bytes.py.txt"></a><br>Значения байтов<br>Оригинал · 13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566741984186990603"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-14_<wbr>thingy_<wbr>rgb.py.txt</code> <a href="tools/members/2019-04-14_thingy_rgb.py.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2019-04-14_thingy_rgb.py.txt"></a><br>RGB<br>Оригинал · 14 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566877919629017135"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, thingy"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-14_<wbr>deleted-account_<wbr>bgr.py.txt</code> <a href="tools/members/2019-04-14_deleted-account_bgr.py.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2019-04-14_deleted-account_bgr.py.txt"></a><br>BGR<br>Оригинал: участник без подписи<br>14 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/566911720275312641"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>tools/<wbr>members/<wbr>2019-04-15_<wbr>deleted-account_<wbr>contrast.py.txt</code> <a href="tools/members/2019-04-15_deleted-account_contrast.py.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2019-04-15_deleted-account_contrast.py.txt"></a><br>Контраст<br>Оригинал: участник без подписи<br>15 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/567490943574474764"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Сообщение в Discord без имени"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GIMP"></a><br>Для ручного повтора по инструкции. |
| **GraphicsGale** <a href="https://graphicsgale.com/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GraphicsGale"></a><br>Участник совместил слои. |
| **Photoshop** <a href="https://www.adobe.com/products/photoshop.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Photoshop"></a><br>Rozza выделил цвета. Здесь проверить не удалось (HTTP 403). |
| **OpenCV** <a href="https://github.com/opencv/opencv-python"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · OpenCV"></a><br>Библиотека из программы thingy. |
| **Audacity** <a href="https://www.audacityteam.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Audacity"></a><br>benrt прослушал картинку как звук. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
