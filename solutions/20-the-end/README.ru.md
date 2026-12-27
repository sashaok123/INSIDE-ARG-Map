<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Слова «the end» на вырезанном листе с кадрами

</div>

В файлах INSIDE лежит картинка FX_TheSecretScreens, лист со 128 маленькими кадрами. Если смотреть каждый столбец с нижнего ряда вверх, люди обмякают и падают. Поверх кадров виден шум. В готовой игре этого листа не увидеть, его вырезали. 24 декабря 2026 года <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Аватар Kappa">&nbsp;**Kappa** прочитал в этом шуме два слова: «the end», «конец». Повторить это можно самому, руками или скриптами: понадобятся своя копия игры и файлы из этой папки.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=words-end-noise-four-films"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Что понадобится

</div>

- **Сама игра.** Все шаги проверены на версии для ПК из Steam.
- **Если делать руками:** программа, которая достаёт картинки из игр на Unity, например AssetRipper, и графический редактор вроде GIMP или Photoshop.<br>AssetRipper <a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetRipper"></a>
- **Если скриптами:** Python 3 с библиотеками numpy и Pillow, а для первого шага ещё UnityPy.<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "../INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

В кавычках укажите папку, где игра стоит у вас. В самой игре скрипты ничего не меняют, только читают. Картинки появятся в папке `out`, а в конце каждый скрипт напишет, сошёлся ли результат. Готовые картинки для сравнения лежат в `result`.

`try_orders.py` работает и без игры: остаток от кадров он возьмёт из <code>2_<wbr>pieces_<wbr>all.png</code>.<br><code>2_<wbr>pieces_<wbr>all.png</code> <a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · 2_pieces_all.png · result/2_pieces_all.png"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

Лист с кадрами, одна картинка в файлах игры. Это часть игры, поэтому здесь её нет. Где искать её в своей копии, написано в первом шаге.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Посмотреть на кадры

В версии из Steam лист находится в файле `INSIDE_Data/sharedassets151.assets`. Откройте его в AssetRipper, найдите текстуру FX_TheSecretScreens и сохраните в PNG. То же самое делает `take_picture.py`.

Лист шириной 256 пикселей и высотой 2048. На нём четыре столбца, первый слева. В каждом 32 кадра, один под другим, и каждый кадр квадратный, 64 на 64 пикселя.

<p align="center">
<img src="result/1_frames.png" width="760" alt="Четыре квадратных кадра, по одному из каждого столбца: люди в зале, свет в темноте, человек в луче света, люди на платформе">
</p>

Слева направо: 28-й кадр четвёртого столбца, 4-й первого, 19-й второго и 12-й третьего. Кадры считаются с нуля.

### 2. Убрать картинку

Способ описан ещё в 2019 году (<img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm**): из каждого кадра вычесть среднее по всем кадрам столбца, а то, что осталось, усилить в восемь раз. Всё неподвижное исчезнет. Останутся тёмные куски, похожие на разрезанные буквы.<br>24 февраля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Algorythm"></a>

**Руками в GIMP или Photoshop.** Все 128 кадров можно обработать сразу:

1. Откройте картинку и сделайте копию слоя. Нижний слой останется как есть.
2. На верхнем слое соберите среднее. Сделайте его копию, сдвиньте её вниз на 1024 пикселя, поставьте непрозрачность 50 % и объедините с предыдущим слоем. Повторите то же самое со сдвигом на 512, 256, 128 и 64 пикселя. Сдвиг находится в меню Layer > Transform > Offset (GIMP) или Filter > Other > Offset (Photoshop), и там нужно включить Wrap around. В конце все 32 кадра столбца станут одинаковыми, только люди на них размыты.
3. Вычтите среднее. В GIMP поставьте верхнему слою режим «Извлечение зерна» (Grain extract) и объедините его с нижним. В Photoshop выберите нижний слой, откройте Image > Apply Image, укажите верхний слой, Subtract, scale 1, offset 128, а потом скройте верхний слой.
4. Усильте контраст в восемь раз: откройте уровни (Levels) и поставьте на входе 112 и 144.

В первом столбце после середины меняется свет. Поэтому с простым средним многие его куски выходят чёрными или белыми. Слова всё равно можно прочесть.

**Скриптом.** `the_end.py` сравнивает каждую половину кадра только с теми половинами, где такой же свет. Поэтому первый столбец у него получается чище, чем руками.

В каждом кадре два куска: один в верхней половине, другой в нижней.

<p align="center">
<img src="result/2_pieces.png" width="760" alt="Те же четыре кадра: серые, с тёмными пятнами, у которых ровные и круглые края. Цветная линия отделяет верхнюю половину от нижней.">
</p>

### 3. Сложить половины по порядку

Куски лежат на боку и отражены. Поэтому каждую половину надо повернуть на 90 градусов по часовой стрелке, а потом отразить слева направо. Теперь она шириной 32 пикселя и высотой 64.

В каждом столбце листа четверть высоты букв. Сверху вниз идут столбцы 4, 1, 2, 3. В полосе 66 мест в ряд, каждое шириной в одну половину. И места, и кадры считаются с нуля:

- верхняя половина кадра n встаёт на место 65 - 2n
- нижняя половина кадра n встаёт на место 62 - 2n

**Руками.** Столбцы листа можно не разделять, тогда двигать придётся 64 полоски вместо 256 кусков:

1. Поверните всю картинку на 90 градусов по часовой стрелке и отразите слева направо. Теперь она шириной 2048 пикселей и высотой 256. Столбцы стали рядами, первый оказался сверху.
2. Создайте новую картинку 2112 на 256 пикселей. Повёрнутую разрежьте на 64 вертикальные полоски шириной по 32 пикселя.
3. Первую полоску поставьте на 2080 пикселей от левого края, третью на 2016, пятую на 1952, каждый раз на 64 меньше. Это верхние половины.
4. Вторую полоску поставьте на 1984, четвёртую на 1920, шестую на 1856, тоже каждый раз на 64 меньше. Это нижние половины. Последняя полоска придётся на 0.
5. Четвёртый столбец сейчас стал самым нижним рядом. Вырежьте этот ряд высотой 64 пикселя, остальные три сдвиньте вниз на 64, а его поставьте наверх.

<p align="center">
<a href="result/3_square.png"><img src="../../.github/readme/solutions/step-20-3_square.avif" width="760" alt="Открыть полный рисунок. Серая полоса со словами the end, буквы очень широкие и нарезаны на полоски"></a>
</p>

Куски складываются в слова. Но кадры пока квадратные, и буквы получаются очень широкими.

**Как нашёлся порядок.** Его перебирал скрипт. В `try_orders.py` тот же перебор, только короче. Если порядок верный, линия с края одной половины продолжается на следующей. Скрипт пробует возможные места половин и измеряет, насколько хорошо сходятся края. Этот порядок сходится лучше всех, а из 300 случайных к нему не приблизился ни один. Потом скрипт рисует все 24 порядка четырёх столбцов, и дальше решает глаз: два слова выходят только в одном. Это седьмая полоса в правом столбце.

<p align="center">
<a href="result/3_all_orders.png"><img src="../../.github/readme/solutions/step-20.avif" width="760" alt="Открыть полный рисунок. 24 полосы, по одной на каждый порядок столбцов. Целые буквы видны только в полосе 4, 1, 2, 3."></a>
</p>

По дороге была и ошибка: сначала полосу замкнули в кольцо, и пустое место попало в середину буквы d. На самом деле у полосы есть начало и конец.

### 4. Растянуть кадры до 16:9

Это пропорции широкого экрана. Куски лежат на боку, поэтому ширина кадра здесь становится высотой полосы.

- **В GIMP или Photoshop:** измените высоту полосы с 256 на 455 пикселей, а ширину оставьте прежней.
- **Скриптом:** `the_end.py` делает это в самом конце.

<p align="center">
<a href="result/4_wide.png"><img src="../../.github/readme/solutions/step-20-4_wide.avif" width="760" alt="Открыть полный рисунок. Та же полоса, но выше: слова the end буквами обычной ширины"></a>
</p>

Полоса та же самая, но буквы стали нормальными. Места 1 и 64 пустые: для них нет ни одного кадра. Место 64 приходится на букву d. Полоса сырая, ничего не дорисовано.

Картинки на карте сложены в том же порядке, но свет для них выравнивали по-другому. Поэтому шум там выглядит немного иначе.

### 5. Назвать шрифт

Узнать его удалось, только когда буквы стали обычной ширины. Это Arial или очень похожий. Картинка ниже не из игры: на ней те же слова, набранные шрифтом Arial.

<p align="center">
<img src="result/5_arial.webp" width="760" alt="Слова the end чёрными буквами Arial на светлом фоне">
</p>

Чтобы сравнить самому, наберите в редакторе «the end» шрифтом Arial и наложите на полосу.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

- **Просто смотреть, как идут кадры.** Из кадров собирали движущуюся картинку, а <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Аватар Kappa">&nbsp;**Kappa** вернул четыре экрана под бункером в своём моде. Пока кадры идут, по ним только скользят тёмные куски, и слов почти не разобрать.
- **Считать шум киноэффектом.** В 2019 году была мысль, что это обычный фильтр «под плёнку» (<img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="Аватар TranceFormation">&nbsp;**TranceFormation**).<br>24 февраля 2019, TranceFormation <a href="https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, TranceFormation"></a>
- **Более ранняя попытка вытащить буквы.** О ней вспомнили в 2020 году (<img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**): тогда, похоже, решили, что там ничего нет.<br>12 июля 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 12 июля 2020, Pitch Bright"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Зачем на листе с кадрами слова «the end»? Возможно, это титр вырезанной концовки. Есть и другая догадка. Для шума могли взять финальный титр старого фильма. В файлах для ПК и Android видны одни и те же слова.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Чьи догадки к этому привели

</div>

- 2016: **Atøm** находит лист в файлах игры и показывает его в Steam<br>24 июля 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 24 июля 2016, Atøm"></a>
- 2016: **i_hate_drm** собирает из кадров движущуюся картинку<br>25 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 25 июля 2016, i_hate_drm"></a>
- 2019: <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm** усиливает шум и замечает, что каждый кадр разделён на верх и низ<br>24 февраля 2019, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Algorythm"></a>
- 2019: у <img src="../../media/faces/7e4edb681efa71bd.avif" width="20" height="20" align="absmiddle" alt="Аватар Pickles">&nbsp;**Pickles** появляется мысль, что в выстроенных в ряд кадрах может быть скрытое сообщение, и тут же оговорка: скорее всего, это просто шум<br>24 февраля 2019, Pickles <a href="https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Pickles"></a>
- 2019: <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** видит буквы, повёрнутые на 90 градусов<br>24 февраля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Pitch Bright"></a>
- 2020: <img src="../../media/faces/529fe4662915aaec.avif" width="20" height="20" align="absmiddle" alt="Аватар HurgBurg">&nbsp;**HurgBurg** видит разрезанные буквы и цифры, которые едут вверх<br>12 июля 2020, HurgBurg <a href="https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 12 июля 2020, HurgBurg"></a>
- 2025: **pingwheel** замечает буквы и спрашивает, что это за слово<br>27 декабря 2025, pingwheel <a href="https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 декабря 2025, pingwheel"></a>
- 2026: <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Аватар Kappa">&nbsp;**Kappa** складывает куски по порядку и читает слова

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>scripts/<wbr>take_<wbr>picture.py</code> <a href="scripts/take_picture.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/take_picture.py"></a><br>Достаёт картинку из вашей копии игры<br>Сделано для этой карты |
| <code>scripts/<wbr>the_<wbr>end.py</code> <a href="scripts/the_end.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/the_end.py"></a><br>Убирает картинку и складывает куски в слова<br>Сделано для этой карты |
| <code>scripts/<wbr>try_<wbr>orders.py</code> <a href="scripts/try_orders.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/try_orders.py"></a><br>Перебирает порядок половин кадров и столбцов листа<br>Сделано для этой карты |
| <code>result/<wbr>1_<wbr>frames.png</code> <a href="result/1_frames.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_frames.png"></a><br>По одному кадру из каждого столбца листа<br>Результат `scripts/the_end.py` |
| <code>result/<wbr>2_<wbr>pieces.png</code> <a href="result/2_pieces.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_pieces.png"></a><br>Те же кадры без картинки<br>Результат `scripts/the_end.py` |
| <code>result/<wbr>2_<wbr>pieces_<wbr>all.png</code> <a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_pieces_all.png"></a><br>Остаток от всех 128 кадров<br>Результат `scripts/the_end.py` |
| <code>result/<wbr>3_<wbr>all_<wbr>orders.png</code> <a href="result/3_all_orders.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_all_orders.png"></a><br>24 порядка четырёх столбцов<br>Результат `scripts/try_orders.py` |
| <code>result/<wbr>3_<wbr>square.png</code> <a href="result/3_square.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_square.png"></a><br>Слова из квадратных кадров<br>Результат `scripts/the_end.py` |
| <code>result/<wbr>4_<wbr>wide.png</code> <a href="result/4_wide.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_wide.png"></a><br>Та же полоса, кадры растянуты до 16:9<br>Результат `scripts/the_end.py` |
| <code>result/<wbr>5_<wbr>arial.webp</code> <a href="result/5_arial.webp"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/5_arial.webp"></a><br>Те же слова шрифтом Arial, не из игры<br>Сделано для этой карты |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **AssetRipper** <a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetRipper"></a><br>Достаёт картинки из игр на Unity, с окнами и кнопками |
| **AssetStudio** <a href="https://github.com/Perfare/AssetStudio"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · AssetStudio"></a><br>Делает то же самое. Автор её больше не обновляет |
| **UnityPy** <a href="https://github.com/K0lb3/UnityPy"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · UnityPy"></a><br>Библиотека Python, на ней работает take_picture.py |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GIMP"></a><br>Бесплатный графический редактор, если делать руками |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
