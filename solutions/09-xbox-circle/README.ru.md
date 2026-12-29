<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Как прочитали NEW PLANET DISCOVERED на распечатках Xbox

</div>

<p align="center"><b>В INSIDE на Xbox One принтер печатает строки из точек, тире и косых черт.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/puzzle.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Из длинных строк складывается круг.</b><br>
Если прочитать тире внутри круга по Брайлю, станет видно, почему одна буква вызвала сомнения.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=circle-xbox-strings"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Два способа прочитать круг

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Вручную.</b><br>
Возьмите бумагу в клетку или откройте электронную таблицу с квадратными ячейками.<br>
Вам понадобятся исходные строки и таблицы ниже.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>С помощью Python 3 и Pillow.</b><br>
Откройте PowerShell в папке <code>09-xbox-circle</code>.<br>
Выполните команды в PowerShell.</td></tr>
</table>

<p align="center"><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```powershell
python -m pip install Pillow
python scripts/sort_circle.py
python scripts/circle_to_braille.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Совет</b><br>
Каждый сценарий сам читает исходные файлы из <code>materials</code>.<br>
Сравните содержимое <code>out</code> с образцами.<br>
Первый сценарий сверяет круг с рисунком.<br>
Второй сверяет знаки с сообщением участника.<br>
Игра и подключение к сайту для проверки не нужны.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=61#c1727575977538923141"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 25 июня 2018, PitchBright"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="PitchBright"></picture>&nbsp;<b>PitchBright</b> &nbsp;<sub>25 июня 2018</sub><br>
25 июня 2018 года в Steam появилась запись о 36 знаках на Xbox вместо 32 на ПК (PitchBright).</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · списке Pitch Bright · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461285019919450123"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>26 июня 2018</sub><br>
26 июня в списке Pitch Bright оказалось 47 разных строк.<br>
<code>2018-06-26_Pitch-​Bright_Master_​Morse_36.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461361318658834432"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Cowrus (Steam + Xbox One)"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="Cowrus (Steam + Xbox One)"></picture>&nbsp;<b>Cowrus (Steam + Xbox One)</b> &nbsp;<sub>27 июня 2018</sub><br>
27 июня появилась запись работы принтера на другой консоли Xbox (Cowrus).</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Отсортируйте 35 длинных строк</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461314979010969600"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>26 июня 2018</sub><br>
26 июня 2018 года в чате упомянули равные отступы по краям.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 июня 2018</sub><br>
27 июня в чате появился снимок строк после сортировки (Pitch Bright).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461451069336190987"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 июня 2018</sub><br>
Одна строка встретилась 9 раз за 210 попыток.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/461462294753312768"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 июня 2018</sub><br>
Тогда же возникла идея повторить её.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462621326096728064"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>30 июня 2018</sub><br>
30 июня в сообщении Pitch Bright появилось объяснение, как получить квадрат 36 × 36.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Отложите 12 строк короче 36 знаков.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Сравните остальные слева направо до первого различия.</b><br>
Поставьте <code>-</code> перед <code>.</code>, а <code>.</code> перед <code>/</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Пронумеруйте строки от 101 до 135.</b><br>
В строке 101 стоят 14 тире, 8 косых черт и 14 тире.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий <code>sort_circle.py</code> отмечает тире синим, точки оранжевым, косые черты красным.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/1_sorted.png" width="590" alt="В строках с 101 по 135 красные косые черты образуют дугу вдоль левого края."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Сложите две половины</b></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · две половины · result/members/2018-07-01_deleted-account_halves.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в чате появились две половины.<br>
<code>2018-07-01_​deleted-account_​halves.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
В конце верхней половины вместо <code>128 129 131 133</code> появились <code>129 128 133 131</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/ties.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · ties.txt · materials/ties.txt"></a></td><td colspan="2" valign="middle"><b>При отступах 3, 2, 1 и 0 правило не определяет порядок внутри группы.</b><br>
Возьмите его с исправленного рисунка от 1 июля.<br>
Номера строк есть в <code>ties.txt</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Просмотрите каждую строку с обоих концов.</b><br>
Найдите первую пару косых черт на равном расстоянии от краёв.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Посчитайте знаки перед парой с одной стороны.</b><br>
Учтите и одиночные косые черты.<br>
У строки 109 отступ равен 11.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Сгруппируйте строки по отступу.</b><br>
Возьмите строку 101 дважды.<br>
Разделите каждую группу поровну по числу косых черт.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Соберите верхнюю половину из строк с меньшим числом черт.</b><br>
Остальные поместите в нижнюю.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td colspan="2" valign="middle"><b>В обеих половинах соблюдайте порядок отступов <code>14 11 9 7 6 5 4 3 3 2 2 1 1 1 0 0 0 0</code>.</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июля 2018, Сообщение в Discord без имени"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464296784026664960"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>5 июля 2018</sub><br>
5 июля в чате объяснили, как найти пары и сравнить число черт.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий читает те же номера.</b><br>
После отступа идёт поровну номеров для верхней и нижней половин.<br>
Сначала идут номера верхней.<br>
При отступе 0 у строк 128 и 134 по девять косых черт.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_halves.png" width="590" alt="Обе половины начинаются со строки 101. В каждой по 18 строк. В нижней больше красных черт."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Замкните круг</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462975560910635017"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, DAD3ANK"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/de8f55a7a0135889.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в чате появилось предложение перевернуть одну половину (DAD3ANK).</td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · первый круг · result/members/2018-07-01_Sean_circle.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 июля 2018</sub><br>
Через две минуты в сообщении <b>Sean</b> появился первый круг.<br>
<code>2018-07-01_Sean_​circle.png</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/map.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Поставьте нижнюю половину рисунка наверх.</b><br>
Под ней разместите группы из верхней половины по отступам от 0 до 14.<br>
Сохраните порядок строк внутри групп и направление чтения слева направо.<br>
Так сценарий повторяет рисунок Sean.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_first.png" width="590" alt="В первом круге на местах с 26 по 29 стоят строки 121, 118, 115 и 114."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td width="880" colspan="2" valign="middle"><b>Проверьте промежутки</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462991098998947850"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
Позднее 1 июля в чате обратили внимание на промежутки без синих клеток.</td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · новом рисунке · result/members/2018-07-01_deleted-account_gaps.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
На новом рисунке две пары строк поменялись местами.<br>
<code>2018-07-01_​deleted-account_​gaps.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463515222863511582"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>3 июля 2018</sub><br>
3 июля у автора ещё оставались сомнения в порядке этих пар.</td></tr>
<tr><td align="center" valign="middle"><a href="result/order.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · номера строк · result/order.txt"></a></td><td colspan="2" valign="middle"><b>Поменяйте местами строки 26 и 27, затем 28 и 29.</b><br>
Получится <code>118 121 114 115</code>.<br>
Сверьте номера строк со своим рисунком.<br>
<code>order.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · рисунком · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>3 июля 2018</sub><br>
Сценарий сверяет все 1296 знаков с рисунком от 3 июля.<br>
<code>2018-07-03_​deleted-account_​xbox_long_​rearranged.bmp</code></td></tr>
</table>

<p align="center">
<picture><img src="result/4_circle.png" width="590" alt="Оранжевые метки стоят у строк 118, 121, 114 и 115 после перестановки."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-5.svg" width="44" alt="5"></picture></td><td width="880" colspan="2" valign="middle"><b>Поверните круг вправо</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>2 июля 2018</sub><br>
2 июля 2018 года в чате появились отдельные метки.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463458429898326016"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>2 июля 2018</sub><br>
На рисунке насчитали 88 групп.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465261156899094528"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub><br>
7 июля в объяснении <b>Sean</b> появилось условие о повороте.</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit#heading=h.ud0zjcq2l0hb"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · раздел 2.3"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465318077970513920"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 8 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>8 июля 2018</sub><br>
8 июля в сводке появилась ссылка на раздел 2.3.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Поверните квадрат без номеров строк на 90° по часовой стрелке.</b><br>
Верхняя строка станет правым столбцом.<br>
Сценарий <code>circle_to_braille.​py</code> повторяет поворот.</td></tr>
</table>

<p align="center">
<picture><img src="result/5_turn.png" width="540" alt="После поворота красная часть круга оказалась внизу справа."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-6.svg" width="44" alt="6"></picture></td><td width="880" colspan="2" valign="middle"><b>Прочитайте буквы</b></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · схема ячеек · result/members/2018-07-07_Sean_cells.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub><br>
7 июля 2018 года в чате появилась схема ячеек от <b>Sean</b>.<br>
<code>2018-07-07_Sean_​cells.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465262322189991936"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub><br>
Для букв нужны ячейки с точкой в верхнем ряду.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Сохраните сетку 36 × 36.</b><br>
В каждом столбце найдите парные косые черты, отсчитывая клетки сверху и снизу.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Отметьте только синие тире между ними.</b><br>
Каждое из 235 тире станет выпуклой точкой.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Начните счёт с 1 в левом верхнем углу.</b><br>
Найдите начало каждого ряда по таблице.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td colspan="2" valign="middle"><b>Отведите под ячейку два столбца и три строки.</b><br>
Для следующей ячейки сдвиньтесь на три столбца вправо.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/list.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Верхняя строка · Первый столбец · Ячеек</b><br>
6 · 8 · 8<br>
9 · 5 · 10<br>
12 · 3 · 11<br>
15 · 2 · 11<br>
18 · 2 · 11<br>
21 · 3 · 11<br>
24 · 4 · 10<br>
27 · 6 · 9<br>
30 · 9 · 7</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий берёт положения ячеек со схемы Sean.</b><br>
В сообщениях нет полного объяснения, как участники выбирали первый столбец каждого ряда.</td></tr>
</table>

<p align="center">
<picture><img src="result/6_cells.png" width="650" alt="В девяти рядах расположены 88 ячеек. Крупные точки соответствуют 235 тире. Мелкие отмечают пустые места."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/key.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Пронумеруйте места сверху вниз.</b><br>
Слева стоят <code>1 2 3</code>, справа <code>4 5 6</code>.<br>
Во второй ячейке точки <code>1345</code> дают <code>N</code>.<br>
Сначала прочитайте только буквы по таблице.<br>
Остальные знаки относятся к более позднему чтению по Braille ASCII.</td></tr>
</table>

<pre>
A=1     C=14    D=145   E=15
I=24    L=123   N=1345  O=135
P=1234  R=1235  S=234   T=2345
V=1236  W=2456  !=2346  '=3
0=356   1=2     2=23    3=25
4=256   6=235   7=2356  8=236
9=35    -=36
</pre>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465263744650313749"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub><br>
Из одних букв получается <code>NEWPLANETDICOVERED</code>.<br>
По словам Sean, примерно за пять часов до сообщения они вместе с <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> проверили <code>NEWPLANETDISCOVERED</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465249496180326410"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465249617034870785"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>7 июля 2018</sub><br>
Сначала они не заметили изменений.<br>
Затем в чате появилась ссылка на страницу состояния (<b>thingy</b>) со словом <code>PLANET</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub><br>
По сообщению Sean, вместе с кодом iOS <code>MULTIPLEPROBESDIS​PATCHED</code> код Xbox дал новую распечатку.<br>
В сообщении и сводке порядок ввода разный.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-7.svg" width="44" alt="7"></picture></td><td colspan="2" valign="middle"><b>Прочитайте все 88 знаков</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465281749715255308"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub><br>
Позднее 7 июля в чате появился вариант <code>NEWPLANETDI!COVERED</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · все девять строк · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub><br>
В следующей записи есть все девять строк.<br>
<code>2018-07-07_​deleted-account_​braille.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465290802654871553"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 июля 2018</sub><br>
Таблица Braille ASCII сопоставляет каждому узору печатный знак.<br>
По словам Pitch Bright, у участников при первом чтении была другая таблица.</td></tr>
<tr><td align="center" valign="middle"><a href="result/reading.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · reading.txt · result/reading.txt"></a></td><td colspan="2" valign="middle"><b>Прочитайте все 25 узоров по таблице.</b><br>
Оставьте буквы и восклицательный знак.<br>
Сравните свои строки с <code>reading.txt</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/7_reading.png" width="650" alt="Среди цифр видны оранжевые буквы. Седьмой ряд начинается с красного восклицательного знака."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-8.svg" width="44" alt="8"></picture></td><td width="880" colspan="2" valign="middle"><b>Сравните спорный знак с S</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465281848445108235"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub><br>
В первой ячейке седьмого ряда стоят точки <code>2346</code>.<br>
У буквы <code>S</code> стоят <code>234</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 июля 2018</sub><br>
По словам Pitch Bright, принтер выдавал эту строку несколько раз.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Закройте для сравнения правую нижнюю точку.</b><br>
Сценарий сохраняет исходный знак и отдельно показывает принятый ответ <code>NEWPLANETDISCOVERED</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/8_extra.png" width="500" alt="Слева у восклицательного знака есть дополнительная точка внизу справа. У буквы S справа этой точки нет."></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463463479697997825"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, TranceFormation"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>2 июля 2018</sub><br>
2 июля 2018 года попытка прочитать фразу по Брайлю не дала результата (TranceFormation).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463773153177501698"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>3 июля 2018</sub><br>
3 июля в чате появилась ещё одна неудачная попытка.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465281917646798858"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Unch Punchem"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465287453901848586"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/55.svg" width="24" align="absmiddle" alt="Unch Punchem"></picture>&nbsp;<b>Unch Punchem</b> &nbsp;<sub>7 июля 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 июля 2018</sub><br>
Лишняя точка могла быть опечаткой?<br>
Вопрос Unch Punchem от 7 июля 2018 года.<br>
В ответе Pitch Bright за тот же день говорится, что принтер несколько раз повторил одну строку.<br>
По повторам нельзя установить, поставили ли точку намеренно.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465288569087590422"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289674714513420"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289896555315210"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>7 июля 2018</sub><br>
Что означают знаки между буквами?<br>
Вопрос появился 7 июля 2018 года.<br>
Имя автора не сохранилось.<br>
По версии Pitch Bright за тот же день, знаки заполняют пустые места.<br>
В обсуждении есть и цифры, и апостроф, и тире.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/1483518646247751780"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 17 марта 2026, BHKR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/1483522499013640203"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 17 марта 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bhkr.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>17 марта 2026</sub><br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>17 марта 2026</sub><br>
Подсказывают ли отметки в углах, что нужен шрифт Брайля?<br>
Об этом в чате есть вопрос BHKR от 17 марта 2026 года.<br>
В тот же день у DarkMatter появилась версия об украшении.<br>
В переписке нет подтверждения ни одной версии.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465959614832443392"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, TheMysticalBard"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465959665243783169"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 9 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-channel_themysticalbard.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>9 июля 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>9 июля 2018</sub><br>
Пригодились ли 12 коротких строк?<br>
Такой вопрос есть у TheMysticalBard от 9 июля 2018 года.<br>
По ответу Pitch Bright за тот же день, эти строки для решения не понадобились.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/1483213758800068781"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 16 марта 2026, DarkMatter"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/1483237364636848220"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 16 марта 2026, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>16 марта 2026</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>16 марта 2026</sub><br>
16 марта 2026 года в чате появилась догадка DarkMatter о слове BRAILLEASCII.<br>
По замечанию <b>BigDusty</b>, для этого пришлось бы иначе разбить строки.<br>
Подтверждения в переписке нет.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (29)</b></summary>

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461278054770016257"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2018, Pitch Bright"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/members/​2018-06-26_Pitch-​Bright_Master_​Morse_36.txt</code></b><br>
47 разных строк в исходном порядке<br>
Оригинал · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>26 июня 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/ties.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/ties.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>materials/ties.txt</code></b><br>
Номера строк для четырёх групп с несколькими парами<br>
Восстановлено для этой карты, основа: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-03_deleted-account_xbox_long_rearranged.bmp"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463751616659718145"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-03_​deleted-account_​xbox_long_​rearranged.bmp</code></b><br>
Образец из 36 × 36 знаков для сравнения<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>3 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-07_deleted-account_braille.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-07_deleted-account_braille.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465289802418356224"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-07_​deleted-account_​braille.txt</code></b><br>
Все 88 знаков в записи Braille ASCII<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sort_circle.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/sort_circle.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464296208425549825"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>scripts/sort_​circle.py</code></b><br>
Расставить строки по парам косых черт и проверить круг<br>
Восстановлено для этой карты, основа: Pitch Bright, DAD3ANK, Sean и участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>5 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/circle_to_braille.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/circle_to_braille.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>scripts/circle_to_​braille.py</code></b><br>
Прочитать тире и сравнить два варианта<br>
Восстановлено для этой карты, основа: Sean, Pitch Bright и участник без подписи<br>
<picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_sorted.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_sorted.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_sorted.png</code></b><br>
Длинные строки с номерами от 101 до 135<br>
Результат <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_halves.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_halves.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_halves.png</code></b><br>
Две половины перед соединением<br>
Результат <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_first.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_first.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_first.png</code></b><br>
Первый круг с отметками у строк с 26 по 29<br>
Результат <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_circle.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/4_circle.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_circle.png</code></b><br>
Круг после двух перестановок<br>
Результат <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/order.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · result/order.txt"></a></td><td colspan="2" valign="middle"><b><code>result/order.txt</code></b><br>
Порядок строк до и после перестановок<br>
Результат <code>scripts/sort_​circle.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/5_turn.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/5_turn.png"></a></td><td colspan="2" valign="middle"><b><code>result/5_turn.png</code></b><br>
Поворот на четверть оборота вправо<br>
Результат <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/6_cells.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/6_cells.png"></a></td><td colspan="2" valign="middle"><b><code>result/6_cells.png</code></b><br>
235 тире как точки в 88 ячейках<br>
Результат <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/7_reading.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/7_reading.png"></a></td><td colspan="2" valign="middle"><b><code>result/7_reading.​png</code></b><br>
Все знаки с оранжевыми буквами<br>
Результат <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/8_extra.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/8_extra.png"></a></td><td colspan="2" valign="middle"><b><code>result/8_extra.png</code></b><br>
Лишняя точка в восклицательном знаке<br>
Результат <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/reading.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · result/reading.txt"></a></td><td colspan="2" valign="middle"><b><code>result/reading.txt</code></b><br>
Девять строк и три варианта чтения<br>
Результат <code>scripts/circle_to_​braille.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-27_Pitch-Bright_sorted.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-27_Pitch-Bright_sorted.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/461448705980235777"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 июня 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-27_Pitch-​Bright_sorted.png</code></b><br>
Строки после сортировки<br>
Оригинал · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>27 июня 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-30_deleted-account_shape.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-30_deleted-account_shape.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462692177445781565"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-30_​deleted-account_​shape.png</code></b><br>
Дуга в тексте<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>30 июня 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-30_deleted-account_shape2.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-30_deleted-account_shape2.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462693083792932876"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-30_​deleted-account_​shape2.png</code></b><br>
Выделенные косые черты<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>30 июня 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-06-30_deleted-account_shape3.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-06-30_deleted-account_shape3.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462694272777453569"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-06-30_​deleted-account_​shape3.png</code></b><br>
Три цвета до сборки круга<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>30 июня 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_halves.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_deleted-account_halves.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462974170465042443"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_​deleted-account_​halves.png</code></b><br>
Первые две половины<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_revised.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_deleted-account_revised.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462975111079657483"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_​deleted-account_​revised.png</code></b><br>
Половины после перестановки<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_Sean_circle.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_Sean_circle.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462976097714176000"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_Sean_​circle.png</code></b><br>
Первый замкнутый круг<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_deleted-account_gaps.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_deleted-account_gaps.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462991758608039938"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_​deleted-account_​gaps.png</code></b><br>
Промежутки после двух перестановок<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-02_deleted-account_xboxstrings1.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-02_deleted-account_xboxstrings1.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463455654338625558"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-02_​deleted-account_​xboxstrings1.png</code></b><br>
Круг 2 июля<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>2 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-02_deleted-account_blocks.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-02_deleted-account_blocks.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463457937960992790"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-02_​deleted-account_​blocks.png</code></b><br>
Группы до поворота<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>2 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_Sean_cells.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-07_Sean_cells.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262214321012738"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-07_Sean_​cells.png</code></b><br>
Схема расположения ячеек<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_Sean_summary.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-07_Sean_summary.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465265521382916108"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-07_Sean_​summary.png</code></b><br>
Ячейки в сводке<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-07_deleted-account_braille2.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-07_deleted-account_braille2.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465295632140337152"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-07_​deleted-account_​braille2.png</code></b><br>
Знаки поверх точек<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Ссылка</th><th colspan="2" valign="middle">Автор · Что это</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a></td><td width="880" colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
В разделе 2.3 участники описали поворот вправо</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.pharmabraille.com/pharmaceutical-braille/the-braille-alphabet/"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Алфавит Брайля"></a></td><td colspan="2" valign="middle"><b>Алфавит Брайля</b><br>
<picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="PharmaBraille"></picture>&nbsp;<b>PharmaBraille</b><br>
Таблица для проверки букв из сообщения gareB3AR</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/gamesbyian/GRA-EDISNI/blob/main/data/printer-reference/xbox-one-raw.txt"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · Строки Xbox One"></a></td><td colspan="2" valign="middle"><b>Строки Xbox One</b><br>
<picture><img src="../../.github/readme/people-github-gamesbyian.avif" width="24" align="absmiddle" alt="gamesbyian"></picture>&nbsp;<b>gamesbyian</b><br>
Список для сверки строк принтера</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/shirazkn/puzzles/blob/20a180e/inside-arg/inside_arg.ipynb"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · inside_arg.ipynb"></a></td><td colspan="2" valign="middle"><b>inside_arg.ipynb</b><br>
<picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="shirazkn"></picture>&nbsp;<b>shirazkn</b><br>
В файле есть данные Xbox и ПК</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/94rsTwt8"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · 94rsTwt8"></a></td><td colspan="2" valign="middle"><b>94rsTwt8</b><br>
Строки до сборки круга</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/8GVvYbpT"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · 8GVvYbpT"></a></td><td colspan="2" valign="middle"><b>8GVvYbpT</b><br>
Порядок строк в готовом круге</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
