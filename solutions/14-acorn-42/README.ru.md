<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Жёлудь с числом 42 в отрывке текста

</div>

На странице `saf_dat_col` игроки по трём знакам нашли картинку. На жёлуде они прочитали `42`. По сохранённому отрывку можно увидеть, как это число помогло прочитать две строки букв.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=restored-picture-42-42"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Два способа увидеть буквы

</div>

**Вручную.** Чтобы изменить отдельные байты, возьмите редактор HxD. Для увеличения картинки и работы со слоями откройте GIMP. Если у вас уже есть картинка, начните с шага 2.

**С помощью Python 3 и Pillow.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

Откройте PowerShell в папке `14-acorn-42` и выполните команды.

    python -m pip install Pillow
    python scripts/text_to_bmp.py
    python scripts/light_pixels.py
    python scripts/life_42.py

Сравните файлы в `out` с результатами.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a><br>
Сценарии работают без сети.

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

14 апреля 2019 года в сообщении thingy2 появилась ссылка на страницу. Знаки на ней напомнили <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Аватар gsBASE">&nbsp;**gsBASE** картинку, открытую как текст. В сообщении <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm** выделен отрывок между рядами косых черт.<br>14 апреля 2019, thingy2 <a href="https://discord.com/channels/460626942190813184/461275582970462209/567001702725713965"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, thingy2"></a><br>14 апреля 2019, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/567003098988412939"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, gsBASE"></a><br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567027211454906378"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a>

Возьмите копию отрывка Rozza от 15 апреля 2019 года. Найдите `BM8` в начале. Считайте байты с нуля. Пара шестнадцатеричных цифр обозначает один байт.<br>15 апреля 2019, Rozza · <code>2019-04-15_<wbr>Rozza_<wbr>image_<wbr>data.txt</code> <a href="materials/members/2019-04-15_Rozza_image_data.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · отрывка Rozza · materials/members/2019-04-15_Rozza_image_data.txt"></a><br>15 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Соберите картинку из отрывка с BM8

14 апреля 2019 года в сообщении <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Аватар LukeFZ">&nbsp;**LukeFZ** появилась версия о начале файла BMP. У <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm** есть оценка размера в 42 на 42 пикселя и первая картинка. За ней появился вариант <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation**. В сообщении <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** упомянут жёлудь.<br>14 апреля 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567030446966177804"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, LukeFZ"></a><br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567083290096304138"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a><br>14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a><br>14 апреля 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, TranceFormation"></a><br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567114131271057418"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a>

15 апреля у Rozza есть упоминание о редакторе байтов и серая картинка. В сообщении Discord без подписи есть ответ `42`. По версии Rozza, лишние байты появились из-за перевода строк в Windows. По словам Algorythm, замена пробелов коснулась только заголовка. Три пары байтов подряд остались на месте.<br>15 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567160545954758686"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Rozza"></a><br>15 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Rozza"></a><br>15 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/567185803176837131"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Сообщение в Discord без имени"></a><br>15 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567203984696410163"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Rozza"></a><br>15 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Algorythm"></a><br>15 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567214192575119370"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Algorythm"></a>

**Вручную в HxD.** Эти замены дают картинку Algorythm.<br>15 апреля 2019, Algorythm · <code>2019-04-15_<wbr>Algorythm_<wbr>image_<wbr>data_<wbr>fixed.bmp</code> <a href="materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · картинку Algorythm · materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"></a><br>15 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Algorythm"></a>

1. Откройте копию на 5537 байтов. Нажмите Ctrl+R и выберите Hex-values. Замените все 108 пар `0D 0A` на `0A`.
2. Выделите байты с `00` по `35` включительно в шестнадцатеричной записи. Только в выделении замените `20` на `00`. Получится 38 замен.
3. Нажмите Ctrl+G. Перейдите к шестнадцатеричному адресу `E07` (3591). Выделите три байта `0A 0A 0A`. Замените их на `0D 0A 0D 0A 0D 0A`.
4. Сохраните файл как `acorn.bmp`. Проверьте размер в 5432 байта. Откройте файл в GIMP и увеличьте до 1600 %.

**Сценарий** `text_to_bmp.py` сохраняет 542 пробела после заголовка. Все 5432 байта совпадают с исходным вложением. В копии для сравнения сохранились все пиксели. При очистке метаданных изменились заголовок и заполнение строк.

<p align="center">
<img src="result/1_acorn.png" width="420" alt="Серый жёлудь, число 42 и разбросанные точки">
</p>

### 2. Выделите светло-серые точки

15 апреля 2019 года в сообщении Discord без подписи повреждённые точки отмечены синим. В другом сообщении без подписи светло-серые точки отмечены красным. Там же есть вариант прочтения `F O R _   C I P H E R`.<br>15 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Сообщение в Discord без имени"></a><br>15 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Сообщение в Discord без имени"></a>

**Вручную.** Откройте BMP в GIMP. Выберите Tools → Selection Tools → By Color Select. Отключите сглаживание и задайте порог Threshold равным 0. Щёлкните точку (5, 19). Считайте с нуля от левого верхнего угла. Задайте цвет переднего плана `ff0000`. Выберите Edit → Fill with FG Color.

**Сценарий** `light_pixels.py` отмечает только 31 точку с цветом RGB (245, 245, 245).

<p align="center">
<img src="result/2_light.png" width="420" alt="31 светло-серая точка выделена красным">
</p>

### 3. Постройте 42-е поколение фигуры Acorn

10 июня 2021 года в сообщении **4987372** появилась фигура Acorn из игры «Жизнь» Джона Конвея. В сообщении Discord без подписи предложили проверить 42-е поколение. Рисунок 4987372 подошёл ко второму жёлудю.<br>10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a><br>10 июня 2021, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/852616367806873611"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, Сообщение в Discord без имени"></a><br>10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a>

**Вручную.** Перенесите семь живых клеток (`#`) на бумагу в клетку. Оставьте по 42 пустые клетки с каждой стороны. Это нулевое поколение.

    .#.....
    ...#...
    ##..###

Сосчитайте живых соседей каждой клетки по восьми направлениям, включая диагонали. На новом листе отметьте все клетки с тремя живыми соседями. Сохраните также живые клетки с двумя живыми соседями. Остальные оставьте пустыми. Повторите до 42-го поколения. Его 92 живые клетки занимают прямоугольник 30 на 15.

**Сценарий** `life_42.py` начинает с тех же семи клеток и строит маску. Белые точки соответствуют живым клеткам. На следующем шаге выберите положение маски.<br><code>3_<wbr>mask.png</code> <a href="result/3_mask.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · маску · result/3_mask.png"></a>

<p align="center">
<img src="result/3_life.png" width="640" alt="Семь клеток в начале и 92 в поколении 42">
</p>

### 4. Инвертируйте цвета под живыми клетками

26 января 2023 года на картинке <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** появилась красная метка вместо пропавшего пикселя. После инверсии цветов под 42-м поколением проявились `FO` и `CIPHER`. Возьмите вариант 2023 года. На нём маска перекрывает 31 светлую точку, на BMP 2019 года только 29.<br>26 января 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 января 2023, DarkMatter"></a><br>26 января 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 января 2023, DarkMatter"></a>

**Вручную.** Возьмите картинку 2023 года или соберите её из файла DarkMatter от 13 февраля 2023 года.<br><code>3_<wbr>base.png</code> <a href="result/3_base.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · картинку 2023 года · result/3_base.png"></a><br>13 февраля 2023, DarkMatter · <code>2023-02-13_<wbr>DarkMatter_<wbr>4_<wbr>bmp_<wbr>fixed.txt</code> <a href="materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · файла DarkMatter · materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"></a><br>13 февраля 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 февраля 2023, DarkMatter"></a>

1. Для второго варианта откройте копию в HxD. Вставьте `00 00 FF` перед байтом с десятичным номером 3493. Сохраните как BMP. Метка попадёт в точку (37, 15), как у DarkMatter. Исходное место пропавшего пикселя неизвестно.
2. Откройте картинку 42 на 42 в GIMP. Выберите File → Open as Layers и добавьте `3_mask.png`. Границы белых точек начинаются с отступом 2 пикселя слева и 13 сверху.
3. Выберите для верхнего слоя режим Difference (legacy) и непрозрачность 100 %. Под белым значение `v` каждого канала станет `255 − v`. Под чёрным цвет сохранится.

**Сценарий** `life_42.py` проверяет 364 положения прямоугольника. Только при отступе (2, 13) он покрывает все 31 светлую точку. Сценарий меняет цвета 92 пикселей.

<p align="center">
<img src="result/4_detail.png" width="420" alt="Вверху FO, внизу CIPHER, справа красная метка">
</p>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

- 14 апреля 2019 года <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation** объясняет ошибки копированием текста с экрана. Исходный текст отличался.<br>14 апреля 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567118532568023050"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, TranceFormation"></a>
- 15 апреля 2019 года у <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** после сокращения трёх переводов строки подряд пропал один пиксель.<br>15 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567214225710252043"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Поздние проверки

</div>

5 июля 2020 года в сообщении mixedracecouplegood есть пример разделения цветов по слоям в GIMP.<br>5 июля 2020, mixedracecouplegood <a href="https://discord.com/channels/460626942190813184/461275582970462209/729411806526701680"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июля 2020, mixedracecouplegood"></a>

26 января 2023 года в сообщении <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** есть описание перевода из UTF-8 в одиночные байты. 4 февраля 2023 года у DarkMatter появился отрывок в UTF-8. Первый сценарий переводит его в Windows-1252 и сохраняет значения `81 8D 8F 9D`. Все 5429 байтов совпадают с отрывком <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** после первой замены. 13 февраля в сообщении DarkMatter есть сравнение с числом 5432 из заголовка. Разница в три байта соответствует одному цветному пикселю.<br>26 января 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067959891953717370"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 января 2023, DarkMatter"></a><br>4 февраля 2023, DarkMatter · <code>2023-02-04_<wbr>DarkMatter_<wbr>4_<wbr>bmp.txt</code> <a href="materials/members/2023-02-04_DarkMatter_4_bmp.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · отрывок в UTF-8 · materials/members/2023-02-04_DarkMatter_4_bmp.txt"></a><br>4 февраля 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 4 февраля 2023, DarkMatter"></a><br>13 февраля 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829445015289888"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 февраля 2023, DarkMatter"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

17 апреля 2019 года у <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** возник вопрос о числе 42 на новом жёлуде. В сообщении **4987372** от 10 июня 2021 года видно, для чего годится это число. 26 июня 2021 года в Steam у PitchBright речь шла о словах `LIFE DETECTED` на первом жёлуде. Прочтения для 42 там нет.<br>17 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/568190205929062405"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 17 апреля 2019, Rozza"></a><br>10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a><br>26 июня 2021, PitchBright <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3046104336675238049"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 26 июня 2021, PitchBright"></a>

25 июня 2021 года в сообщении <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Аватар Santi">&nbsp;**Santi** есть чтение `FORD CIPHER`. Вопрос Twinysam касался того, угадали ли игроки эти слова. По словам <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**, игроки сошлись на этом чтении. Конец первого слова виден нечётко. В сообщениях нет подтверждения, для чего нужны эти слова.<br>25 июня 2021, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/857824267743657994"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, Santi"></a><br>25 июня 2021, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/857841215688802354"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, twinysam"></a><br>25 июня 2021, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/857841714419728386"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2021, Pitch Bright"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (23)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>members/<wbr>2019-04-15_<wbr>Rozza_<wbr>image_<wbr>data.txt</code> <a href="materials/members/2019-04-15_Rozza_image_data.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2019-04-15_Rozza_image_data.txt"></a><br>Отрывок со 108 парами байтов перевода строки<br>Оригинал · 15 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Rozza"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-15_<wbr>Algorythm_<wbr>image_<wbr>data_<wbr>fixed.bmp</code> <a href="materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2019-04-15_Algorythm_image_data_fixed.bmp"></a><br>BMP для сравнения. После очистки метаданных пиксели сохранились<br>Оригинал · 15 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Algorythm"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-14_<wbr>TranceFormation_<wbr>hello.c.txt</code> <a href="materials/members/2019-04-14_TranceFormation_hello.c.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2019-04-14_TranceFormation_hello.c.txt"></a><br>Ранняя программа на C в виде текста<br>Оригинал · 14 апреля 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567099244855689237"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, TranceFormation"></a> |
| <code>materials/<wbr>members/<wbr>2023-02-04_<wbr>DarkMatter_<wbr>4_<wbr>bmp.txt</code> <a href="materials/members/2023-02-04_DarkMatter_4_bmp.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2023-02-04_DarkMatter_4_bmp.txt"></a><br>Отрывок с BM8 в UTF-8<br>Оригинал · 4 февраля 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 4 февраля 2023, DarkMatter"></a> |
| <code>materials/<wbr>members/<wbr>2023-02-13_<wbr>DarkMatter_<wbr>4_<wbr>bmp_<wbr>fixed.txt</code> <a href="materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt"></a><br>5429 байтов до вставки красной метки<br>Оригинал · 13 февраля 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 февраля 2023, DarkMatter"></a> |
| <code>scripts/<wbr>text_<wbr>to_<wbr>bmp.py</code> <a href="scripts/text_to_bmp.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/text_to_bmp.py"></a><br>Сборка BMP и сравнение пикселей<br>Восстановлено для этой карты, основа: LukeFZ, Rozza, Algorythm и DarkMatter<br>15 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Algorythm"></a> |
| <code>scripts/<wbr>light_<wbr>pixels.py</code> <a href="scripts/light_pixels.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/light_pixels.py"></a><br>Выделение 31 светло-серой точки красным<br>Восстановлено для этой карты, основа: участник без подписи<br>15 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>scripts/<wbr>life_<wbr>42.py</code> <a href="scripts/life_42.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/life_42.py"></a><br>Подбор положения 42-го поколения и инверсия пикселей<br>Восстановлено для этой карты, основа: 4987372 и DarkMatter<br>26 января 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 января 2023, DarkMatter"></a> |
| <code>result/<wbr>1_<wbr>acorn.bmp</code> <a href="result/1_acorn.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_acorn.bmp"></a><br>5432 байта BMP образца 2019 года<br>Результат `scripts/text_to_bmp.py` |
| <code>result/<wbr>1_<wbr>acorn.png</code> <a href="result/1_acorn.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_acorn.png"></a><br>Жёлудь с увеличением в 16 раз<br>Результат `scripts/text_to_bmp.py` |
| <code>result/<wbr>2_<wbr>light.png</code> <a href="result/2_light.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_light.png"></a><br>Точки с RGB 245, 245, 245 выделены красным<br>Результат `scripts/light_pixels.py` |
| <code>result/<wbr>3_<wbr>base.png</code> <a href="result/3_base.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_base.png"></a><br>Вариант 2023 года с красной меткой<br>Результат `scripts/life_42.py` |
| <code>result/<wbr>3_<wbr>mask.png</code> <a href="result/3_mask.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_mask.png"></a><br>Белые клетки на чёрном поле 42 на 42<br>Результат `scripts/life_42.py` |
| <code>result/<wbr>3_<wbr>life.png</code> <a href="result/3_life.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_life.png"></a><br>Семь исходных клеток и 42-е поколение<br>Результат `scripts/life_42.py` |
| <code>result/<wbr>4_<wbr>inverted.png</code> <a href="result/4_inverted.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_inverted.png"></a><br>Буквы в исходном размере<br>Результат `scripts/life_42.py` |
| <code>result/<wbr>4_<wbr>detail.png</code> <a href="result/4_detail.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_detail.png"></a><br>Две строки крупным планом<br>Результат `scripts/life_42.py` |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>Algorythm_<wbr>output.bmp</code> <a href="result/members/2019-04-14_Algorythm_output.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_Algorythm_output.bmp"></a><br>Первый вариант BMP<br>Оригинал · 14 апреля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Algorythm"></a> |
| <code>result/<wbr>members/<wbr>2019-04-14_<wbr>TranceFormation_<wbr>output.bmp</code> <a href="result/members/2019-04-14_TranceFormation_output.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-14_TranceFormation_output.bmp"></a><br>Второй вариант прочтения байтов<br>Оригинал · 14 апреля 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, TranceFormation"></a> |
| <code>result/<wbr>members/<wbr>2019-04-15_<wbr>Rozza_<wbr>img4.bmp</code> <a href="result/members/2019-04-15_Rozza_img4.bmp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-15_Rozza_img4.bmp"></a><br>Серый жёлудь<br>Оригинал · 15 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Rozza"></a> |
| <code>result/<wbr>members/<wbr>2019-04-15_<wbr>deleted-account_<wbr>Gale_<wbr>2019-04-15_<wbr>14-44-31.png</code> <a href="result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png"></a><br>Повреждённые пиксели отмечены синим<br>Оригинал: участник без подписи<br>15 апреля 2019, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, Сообщение в Discord без имени"></a> |
| <code>result/<wbr>members/<wbr>2021-06-10_<wbr>4987372_<wbr>unknown.png</code> <a href="result/members/2021-06-10_4987372_unknown.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2021-06-10_4987372_unknown.png"></a><br>Живые клетки в поколении 42<br>Оригинал · 10 июня 2021, 4987372 <a href="https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июня 2021, 4987372"></a> |
| <code>result/<wbr>members/<wbr>2023-01-26_<wbr>DarkMatter_<wbr>before_<wbr>image.png</code> <a href="result/members/2023-01-26_DarkMatter_before_image.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2023-01-26_DarkMatter_before_image.png"></a><br>До инверсии<br>Оригинал · 26 января 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 января 2023, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2023-01-26_<wbr>DarkMatter_<wbr>after_<wbr>image.png</code> <a href="result/members/2023-01-26_DarkMatter_after_image.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2023-01-26_DarkMatter_after_image.png"></a><br>После инверсии<br>Оригинал · 26 января 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 января 2023, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **Фигура Acorn в игре «Жизнь»** <a href="https://playgameoflife.com/lexicon/acorn"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Фигура Acorn в игре «Жизнь»"></a><br>В сообщении 4987372 есть ссылка на исходную фигуру. |
| **Mathematica** <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Mathematica"></a><br>В сообщении DarkMatter есть пример чтения байтов. |
| **GraphicsGale** <a href="https://graphicsgale.com/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GraphicsGale"></a><br>В этой программе игрок соединил изображения. |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GIMP"></a><br>Здесь можно выбрать серые точки и сравнить два слоя. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
