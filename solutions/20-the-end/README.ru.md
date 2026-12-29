<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Слова «the end» на вырезанном листе с кадрами

</div>

<p align="center"><b>В файлах INSIDE лежит картинка FX_TheSecretScreens, лист со 128 маленькими кадрами.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/screen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Если смотреть каждый столбец с нижнего ряда вверх, люди обмякают и падают.</b><br>
Поверх кадров виден шум.<br>
В готовой игре этого листа не увидеть, его вырезали.<br>
24 декабря 2026 года <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> прочитал в этом шуме два слова: «the end», «конец».<br>
Повторить это можно самому, руками или скриптами: понадобятся своя копия игры и файлы из этой папки.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=words-end-noise-four-films"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Что понадобится

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Сама игра.</b><br>
Все шаги проверены на версии для ПК из Steam.</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetRipper"></a></td><td colspan="2" valign="middle"><b>Если делать руками:</b><br>
программа, которая достаёт картинки из игр на Unity, например AssetRipper, и графический редактор вроде GIMP или Photoshop.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Если скриптами:</b><br>
Python 3 с библиотеками numpy и Pillow, а для первого шага ещё UnityPy.</td></tr>
</table>

<p align="center"><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```sh
python -m pip install numpy pillow UnityPy
python scripts/take_picture.py "../INSIDE"
python scripts/the_end.py out/FX_TheSecretScreens.png
python scripts/try_orders.py
```

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Совет</b><br>
В кавычках укажите папку, где игра стоит у вас.<br>
В самой игре скрипты ничего не меняют, только читают.<br>
Картинки появятся в папке <code>out</code>, а в конце каждый скрипт напишет, сошёлся ли результат.<br>
Готовые картинки для сравнения лежат в <code>result</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · 2_pieces_all.png · result/2_pieces_all.png"></a></td><td colspan="2" valign="middle"><b><code>try_orders.py</code> работает и без игры: остаток от кадров он возьмёт из <code>2_pieces_all.png</code>.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Лист с кадрами, одна картинка в файлах игры.</b><br>
Это часть игры, поэтому здесь её нет.<br>
Где искать её в своей копии, написано в первом шаге.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="940" colspan="2" valign="middle"><b>Посмотреть на кадры</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/folder.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В версии из Steam лист находится в файле <code>INSIDE_Data/​sharedassets151.​assets</code>.</b><br>
Откройте его в AssetRipper, найдите текстуру FX_TheSecretScreens и сохраните в PNG.<br>
То же самое делает <code>take_picture.py</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/number.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Лист шириной 256 пикселей и высотой 2048.</b><br>
На нём четыре столбца, первый слева.<br>
В каждом 32 кадра, один под другим, и каждый кадр квадратный, 64 на 64 пикселя.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_frames.png" width="760" alt="Четыре квадратных кадра, по одному из каждого столбца: люди в зале, свет в темноте, человек в луче света, люди на платформе"></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Слева направо: 28-й кадр четвёртого столбца, 4-й первого, 19-й второго и 12-й третьего.</b><br>
Кадры считаются с нуля.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Убрать картинку</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549050789205901313"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Algorythm"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e7d9d524bf7ba965.avif" width="24" align="absmiddle" alt="Algorythm"></picture>&nbsp;<b>Algorythm</b> &nbsp;<sub>24 февраля 2019</sub><br>
Способ описан ещё в 2019 году (Algorythm): из каждого кадра вычесть среднее по всем кадрам столбца, а то, что осталось, усилить в восемь раз.<br>
Всё неподвижное исчезнет.<br>
Останутся тёмные куски, похожие на разрезанные буквы.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Руками в GIMP или Photoshop.</b><br>
Все 128 кадров можно обработать сразу:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Откройте картинку и сделайте копию слоя.</b><br>
Нижний слой останется как есть.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>На верхнем слое соберите среднее.</b><br>
Сделайте его копию, сдвиньте её вниз на 1024 пикселя, поставьте непрозрачность 50 % и объедините с предыдущим слоем.<br>
Повторите то же самое со сдвигом на 512, 256, 128 и 64 пикселя.<br>
Сдвиг находится в меню Layer > Transform > Offset (GIMP) или Filter > Other > Offset (Photoshop), и там нужно включить Wrap around.<br>
В конце все 32 кадра столбца станут одинаковыми, только люди на них размыты.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Вычтите среднее.</b><br>
В GIMP поставьте верхнему слою режим «Извлечение зерна» (Grain extract) и объедините его с нижним.<br>
В Photoshop выберите нижний слой, откройте Image > Apply Image, укажите верхний слой, Subtract, scale 1, offset 128, а потом скройте верхний слой.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Усильте контраст в восемь раз: откройте уровни (Levels) и поставьте на входе 112 и 144.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В первом столбце после середины меняется свет.</b><br>
Поэтому с простым средним многие его куски выходят чёрными или белыми.<br>
Слова всё равно можно прочесть.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Скриптом.</b><br>
<code>the_end.py</code> сравнивает каждую половину кадра только с теми половинами, где такой же свет.<br>
Поэтому первый столбец у него получается чище, чем руками.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В каждом кадре два куска: один в верхней половине, другой в нижней.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/2_pieces.png" width="760" alt="Те же четыре кадра: серые, с тёмными пятнами, у которых ровные и круглые края. Цветная линия отделяет верхнюю половину от нижней."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="940" colspan="2" valign="middle"><b>Сложить половины по порядку</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Куски лежат на боку и отражены.</b><br>
Поэтому каждую половину надо повернуть на 90 градусов по часовой стрелке, а потом отразить слева направо.<br>
Теперь она шириной 32 пикселя и высотой 64.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В каждом столбце листа четверть высоты букв.</b><br>
Сверху вниз идут столбцы 4, 1, 2, 3.<br>
В полосе 66 мест в ряд, каждое шириной в одну половину.<br>
И места, и кадры считаются с нуля:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>верхняя половина кадра n встаёт на место 65 - 2n</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>нижняя половина кадра n встаёт на место 62 - 2n</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Руками.</b><br>
Столбцы листа можно не разделять, тогда двигать придётся 64 полоски вместо 256 кусков:</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Поверните всю картинку на 90 градусов по часовой стрелке и отразите слева направо.</b><br>
Теперь она шириной 2048 пикселей и высотой 256.<br>
Столбцы стали рядами, первый оказался сверху.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Создайте новую картинку 2112 на 256 пикселей.</b><br>
Повёрнутую разрежьте на 64 вертикальные полоски шириной по 32 пикселя.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Первую полоску поставьте на 2080 пикселей от левого края, третью на 2016, пятую на 1952, каждый раз на 64 меньше.</b><br>
Это верхние половины.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Вторую полоску поставьте на 1984, четвёртую на 1920, шестую на 1856, тоже каждый раз на 64 меньше.</b><br>
Это нижние половины.<br>
Последняя полоска придётся на 0.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Четвёртый столбец сейчас стал самым нижним рядом.</b><br>
Вырежьте этот ряд высотой 64 пикселя, остальные три сдвиньте вниз на 64, а его поставьте наверх.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20-3_square.avif" width="760" alt="Серая полоса со словами the end, буквы очень широкие и нарезаны на полоски"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Куски складываются в слова.</b><br>
Но кадры пока квадратные, и буквы получаются очень широкими.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/search.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Как нашёлся порядок.</b><br>
Его перебирал скрипт.<br>
В <code>try_orders.py</code> тот же перебор, только короче.<br>
Если порядок верный, линия с края одной половины продолжается на следующей.<br>
Скрипт пробует возможные места половин и измеряет, насколько хорошо сходятся края.<br>
Этот порядок сходится лучше всех, а из 300 случайных к нему не приблизился ни один.<br>
Потом скрипт рисует все 24 порядка четырёх столбцов, и дальше решает глаз: два слова выходят только в одном.<br>
Это седьмая полоса в правом столбце.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20.avif" width="760" alt="24 полосы, по одной на каждый порядок столбцов. Целые буквы видны только в полосе 4, 1, 2, 3."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/warning.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>По дороге была и ошибка: сначала полосу замкнули в кольцо, и пустое место попало в середину буквы d.</b><br>
На самом деле у полосы есть начало и конец.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Растянуть кадры до 16:9</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/screen.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Это пропорции широкого экрана.</b><br>
Куски лежат на боку, поэтому ширина кадра здесь становится высотой полосы.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В GIMP или Photoshop:</b><br>
измените высоту полосы с 256 на 455 пикселей, а ширину оставьте прежней.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/computer.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Скриптом:</b><br>
<code>the_end.py</code> делает это в самом конце.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-20-4_wide.avif" width="760" alt="Та же полоса, но выше: слова the end буквами обычной ширины"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Полоса та же самая, но буквы стали нормальными.</b><br>
Места 1 и 64 пустые: для них нет ни одного кадра.<br>
Место 64 приходится на букву d.<br>
Полоса сырая, ничего не дорисовано.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Картинки на карте сложены в том же порядке, но свет для них выравнивали по-другому.</b><br>
Поэтому шум там выглядит немного иначе.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>Назвать шрифт</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/review.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Узнать его удалось, только когда буквы стали обычной ширины.</b><br>
Это Arial или очень похожий.<br>
Картинка ниже не из игры: на ней те же слова, набранные шрифтом Arial.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_arial.webp" width="760" alt="Слова the end чёрными буквами Arial на светлом фоне"></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Чтобы сравнить самому, наберите в редакторе «the end» шрифтом Arial и наложите на полосу.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/play.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Просто смотреть, как идут кадры.</b><br>
Из кадров собирали движущуюся картинку, а <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> вернул четыре экрана под бункером в своём моде.<br>
Пока кадры идут, по ним только скользят тёмные куски, и слов почти не разобрать.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549087764155596800"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, TranceFormation"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>24 февраля 2019</sub><br>
<b>Считать шум киноэффектом.</b><br>
В 2019 году была мысль, что это обычный фильтр «под плёнку» (TranceFormation).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/731885406051762296"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 12 июля 2020, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>12 июля 2020</sub><br>
<b>Более ранняя попытка вытащить буквы.</b><br>
О ней вспомнили в 2020 году (Pitch Bright): тогда, похоже, решили, что там ничего нет.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Зачем на листе с кадрами слова «the end»?</b><br>
Возможно, это титр вырезанной концовки.<br>
Есть и другая догадка.<br>
Для шума могли взять финальный титр старого фильма.<br>
В файлах для ПК и Android видны одни и те же слова.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Чьи догадки к этому привели

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951725694342"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 24 июля 2016, Atøm"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-atom.avif" width="24" align="absmiddle" alt="Atøm"></picture>&nbsp;<b>Atøm</b> &nbsp;<sub>24 июля 2016</sub><br>
2016: <b>Atøm</b> находит лист в файлах игры и показывает его в Steam</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951729033291"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 25 июля 2016, i_hate_drm"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-i_hate_drm.avif" width="24" align="absmiddle" alt="i_hate_drm"></picture>&nbsp;<b>i&#95;hate&#95;drm</b> &nbsp;<sub>25 июля 2016</sub><br>
2016: <b>i_hate_drm</b> собирает из кадров движущуюся картинку</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549049062830112769"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Algorythm"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e7d9d524bf7ba965.avif" width="24" align="absmiddle" alt="Algorythm"></picture>&nbsp;<b>Algorythm</b> &nbsp;<sub>24 февраля 2019</sub><br>
2019: Algorythm усиливает шум и замечает, что каждый кадр разделён на верх и низ</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549048664111317023"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Pickles"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/7e4edb681efa71bd.avif" width="24" align="absmiddle" alt="Pickles"></picture>&nbsp;<b>Pickles</b> &nbsp;<sub>24 февраля 2019</sub><br>
2019: у Pickles появляется мысль, что в выстроенных в ряд кадрах может быть скрытое сообщение, и тут же оговорка: скорее всего, это просто шум</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/549051045842518043"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 февраля 2019, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>24 февраля 2019</sub><br>
2019: Pitch Bright видит буквы, повёрнутые на 90 градусов</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/731763511662870589"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 12 июля 2020, HurgBurg"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/529fe4662915aaec.avif" width="24" align="absmiddle" alt="HurgBurg"></picture>&nbsp;<b>HurgBurg</b> &nbsp;<sub>12 июля 2020</sub><br>
2020: HurgBurg видит разрезанные буквы и цифры, которые едут вверх</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1454386277872046122"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 декабря 2025, pingwheel"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="pingwheel"></picture>&nbsp;<b>pingwheel</b> &nbsp;<sub>27 декабря 2025</sub><br>
2025: <b>pingwheel</b> замечает буквы и спрашивает, что это за слово</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/history.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>2026: <picture><img src="../../media/faces/5fc54e409c5e9f18.avif" width="24" align="absmiddle" alt="Kappa"></picture>&nbsp;<b>Kappa</b> складывает куски по порядку и читает слова</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="scripts/take_picture.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/take_picture.py"></a></td><td width="880" colspan="2" valign="middle"><b><code>scripts/take_​picture.py</code></b><br>
Достаёт картинку из вашей копии игры<br>
Сделано для этой карты</td></tr>
<tr><td align="center" valign="middle"><a href="scripts/the_end.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/the_end.py"></a></td><td colspan="2" valign="middle"><b><code>scripts/the_end.py</code></b><br>
Убирает картинку и складывает куски в слова<br>
Сделано для этой карты</td></tr>
<tr><td align="center" valign="middle"><a href="scripts/try_orders.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/try_orders.py"></a></td><td colspan="2" valign="middle"><b><code>scripts/try_​orders.py</code></b><br>
Перебирает порядок половин кадров и столбцов листа<br>
Сделано для этой карты</td></tr>
<tr><td align="center" valign="middle"><a href="result/1_frames.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_frames.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_frames.png</code></b><br>
По одному кадру из каждого столбца листа<br>
Результат <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_pieces.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_pieces.png</code></b><br>
Те же кадры без картинки<br>
Результат <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_pieces_all.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_pieces_all.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_pieces_​all.png</code></b><br>
Остаток от всех 128 кадров<br>
Результат <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_all_orders.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_all_orders.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_all_​orders.png</code></b><br>
24 порядка четырёх столбцов<br>
Результат <code>scripts/try_​orders.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_square.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_square.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_square.png</code></b><br>
Слова из квадратных кадров<br>
Результат <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_wide.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/4_wide.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_wide.png</code></b><br>
Та же полоса, кадры растянуты до 16:9<br>
Результат <code>scripts/the_end.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_arial.webp"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/5_arial.webp"></a></td><td colspan="2" valign="middle"><b><code>result/5_arial.webp</code></b><br>
Те же слова шрифтом Arial, не из игры<br>
Сделано для этой карты</td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Ссылка</th><th colspan="2" valign="middle">Автор · Что это</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://github.com/AssetRipper/AssetRipper"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetRipper"></a></td><td width="880" colspan="2" valign="middle"><b>AssetRipper</b><br>
Достаёт картинки из игр на Unity, с окнами и кнопками</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/Perfare/AssetStudio"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · AssetStudio"></a></td><td colspan="2" valign="middle"><b>AssetStudio</b><br>
Делает то же самое.<br>
Автор её больше не обновляет</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/K0lb3/UnityPy"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · UnityPy"></a></td><td colspan="2" valign="middle"><b>UnityPy</b><br>
Библиотека Python, на ней работает take_picture.py</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · GIMP"></a></td><td colspan="2" valign="middle"><b>GIMP</b><br>
Бесплатный графический редактор, если делать руками</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
