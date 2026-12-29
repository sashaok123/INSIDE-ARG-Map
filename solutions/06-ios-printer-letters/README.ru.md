<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Как из 25 листов принтера на iOS получается буква

</div>

<p align="center"><b>В INSIDE на iOS принтер выдаёт листы с чёрным квадратом и пустые листы.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/printer.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Соберите по букве за каждый час суток и прочитайте сообщение.</b></td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=ios-printer-24-strings"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Два способа прочитать распечатки

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · sheets.txt · materials/sheets.txt"></a></td><td width="880" colspan="2" valign="middle"><b>Вручную.</b><br>
Откройте <code>sheets.txt</code>.<br>
Возьмите бумагу в клетку и карандаш.<br>
Подойдёт и электронная таблица с квадратными ячейками.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>С помощью Python 3 и Pillow.</b><br>
Откройте PowerShell в папке <code>06-ios-printer-​letters</code> и выполните обе команды.</td></tr>
</table>

<p align="center"><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```powershell
python -m pip install Pillow
python scripts/sheets_to_letters.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Совет</b><br>
Сравните файлы в <code>out</code> с результатами.<br>
Сценарий работает без сети.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462627107491807235"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462629083038089226"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/5acacf162972f4cc.avif" width="24" align="absmiddle" alt="Dodo0303"></picture>&nbsp;<b>Dodo0303</b> &nbsp;<sub>30 июня 2018</sub><br>
30 июня 2018 года в чате появились описание принтера на iPhone от Dodo0303 и запись его работы.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/462637922944811028/462638288755490837"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>30 июня 2018</sub><br>
В сводке без подписи отдельно отметили чёрные квадраты и пустые листы.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462800231944159233"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>2 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
В начале каждой строки <code>sheets.txt</code> стоит час по местному времени устройства.<br>
После пробела идут 25 цифр.<br>
Единица означает чёрный квадрат, ноль означает пустой лист.<br>
Часы взяты из таблицы без подписи за 2 июля 2018 года.<br>
Цифры совпадают со списком без подписи за 1 июля.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Расставьте строки по местному времени</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462756934102286340"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462756953719046145"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462757035574820894"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/5acacf162972f4cc.avif" width="24" align="absmiddle" alt="Dodo0303"></picture>&nbsp;<b>Dodo0303</b> &nbsp;<sub>30 июня 2018</sub><br>
30 июня 2018 года в чате появилось сравнение десяти записей от Dodo0303.<br>
Первые девять совпали.<br>
Десятая отличалась.<br>
Её сделали в начале нового часа.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462769304471863327"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462769723248214047"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/5acacf162972f4cc.avif" width="24" align="absmiddle" alt="Dodo0303"></picture>&nbsp;<b>Dodo0303</b> &nbsp;<sub>1 июля 2018</sub><br>
По записям Dodo0303, 1 июля в 01:59 принтер ещё выдавал прежнюю строку.<br>
После 02:00 она сменилась.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462771310418853899"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, thingy"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462773104742236161"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462773676572409866"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../media/faces/5acacf162972f4cc.avif" width="24" align="absmiddle" alt="Dodo0303"></picture>&nbsp;<b>Dodo0303</b> &nbsp;<sub>1 июля 2018</sub><br>
В чате появилось предложение <b>thingy</b> перевести часы.<br>
В следующем опыте на часах Dodo0303 было 03:00.<br>
Строка снова изменилась.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · все 24 часа · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
В сообщении без подписи есть все 24 часа.<br>
Берите час после <code>rec</code> справа.<br>
На снимке у строки <code>201</code> указан час <code>00</code>.<br>
В таблице за 2 июля у строки <code>201</code> стоит <code>02</code>.<br>
<code>2018-07-01_​deleted-account_​iphonestrings8.PNG</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Перенесите две последние строки <code>sheets.txt</code>, <code>00</code> и <code>01</code>, перед <code>02</code>.</b><br>
Сохраните их порядок.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Проверьте порядок часов от <code>00</code> до <code>23</code>.</b><br>
Оставьте повторы.<br>
Для <code>02</code> и <code>06</code> все 25 знаков совпадают.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/time.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий <code>sheets_to_letters.​py</code> сортирует записи по часам и показывает три строки из опыта Dodo0303.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/1_hours.png" width="680" alt="Для 01, 02 и 03 видны три разные строки по 25 листов."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Сложите квадрат из пяти групп</b></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · 15 разных строк с группами по пять · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462798547436306438"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в сообщении без подписи показали 15 разных строк с группами по пять.<br>
Ещё девять строк повторялись.<br>
<code>2018-07-01_​deleted-account_​firefox_2018-06-​30_22-13-17.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462926878567825419"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>1 июля 2018</sub><br>
В то же утро в чате появился намёк Pitch Bright на ответ.<br>
В сообщении стояло «we need to dispatch multiple probes».</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/463111342816100353"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/463111581035921415"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-hi.avif" width="24" align="absmiddle" alt="hi"></picture>&nbsp;<b>hi</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../media/faces/5acacf162972f4cc.avif" width="24" align="absmiddle" alt="Dodo0303"></picture>&nbsp;<b>Dodo0303</b> &nbsp;<sub>1 июля 2018</sub><br>
Позже в тот же день от hi поступила ещё одна запись.<br>
Ответ Dodo0303 подтвердил зависимость строки от местного времени.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463146169409732629"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463146360267603968"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>2 июля 2018</sub><br>
1 июля в сообщении Pitch Bright уже были буквы.<br>
Объяснение появилось 2 июля по всемирному времени.<br>
В нём первая строка разбита на пять рядов.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Возьмите 25 цифр после <code>00</code>.</b><br>
Разделите их слева направо на группы <code>10001 11011 10101 10001 10001</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Запишите группы по одной в каждом ряду квадрата 5 × 5.</b><br>
Начните сверху слева.<br>
Заполняйте ряды слева направо.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463146723016048650"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>2 июля 2018</sub><br>
Закрасьте клетки с единицами.<br>
Оставьте клетки с нулями пустыми.<br>
Чёрные клетки образуют букву <code>M</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий строит такой же квадрат.</b><br>
В окне PowerShell знак <code>#</code> означает чёрную клетку, точка означает пустую.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_fives.png" width="630" alt="Строка за 00 часов разделена на пять групп. Чёрные клетки образуют букву M."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Прочитайте все 24 буквы</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a><br>
<a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · распечатка с сайта · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-hi.avif" width="24" align="absmiddle" alt="hi"></picture>&nbsp;<b>hi</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в таблице Pitch Bright рядом с каждой строкой стояла буква.<br>
Через три минуты в сообщении hi появилась распечатка с сайта для ответа без пробелов.<br>
<code>2018-07-01_hi_​multiple_probes_​dispatched_​printer_response.​png</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Повторите шаг 2 для часов от <code>01</code> до <code>23</code>.</b><br>
Прочитайте фигуры из чёрных клеток.<br>
Первые три квадрата дают <code>M U L</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Сравните <code>08</code> и <code>09</code>.</b><br>
В строке за <code>09</code> справа в четвёртом и пятом рядах добавляется по чёрной клетке.<br>
Буква <code>P</code> превращается в <code>R</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Прочитайте буквы по часам от <code>00</code> до <code>23</code>.</b><br>
Соедините слова <code>MULTIPLE PROBES DISPATCHED</code> без пробелов.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий рисует 24 квадрата.</b><br>
Он сравнивает их с 15 образцами букв из таблицы Pitch Bright и проверяет ответ <code>MULTIPLEPROBESDIS​PATCHED</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_message.png" width="790" alt="Над каждым квадратом указан час, под ним буква. Три ряда дают MULTIPLE PROBES DISPATCHED."></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/522956514420588546"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 14 декабря 2018, skyfox"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="skyfox"></picture>&nbsp;<b>skyfox</b> &nbsp;<sub>14 декабря 2018</sub><br>
14 декабря 2018 года в сообщении skyfox появилась поправка к записи из 23 листов.<br>
Все 25 листов дали букву <code>D</code>.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Поздние проверки

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/462637922944811028/463196213899034634"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Sean"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>2 июля 2018</sub><br>
2 июля 2018 года <b>Sean</b> связал ответ с появлением страниц состояния <code>005</code> и <code>006</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463958329429983232"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463958455171153920"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>4 июля 2018</sub><br>
4 июля в сообщениях Pitch Bright появилось описание опыта.<br>
После намёка в чате журнал не изменился.<br>
Сразу после ввода ответа на сайте появилась новая запись.</td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · схема буквы M · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>10 июля 2018</sub><br>
10 июля в сообщении без подписи появилась схема буквы M.<br>
<code>2018-07-10_​deleted-account_​iOS.PNG</code></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/665044496039280645"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 10 января 2020, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/703114038451896400"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 апреля 2020, Algorythm"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>10 января 2020</sub><br>
<picture><img src="../../media/faces/e7d9d524bf7ba965.avif" width="24" align="absmiddle" alt="Algorythm"></picture>&nbsp;<b>Algorythm</b> &nbsp;<sub>24 апреля 2020</sub><br>
10 января 2020 года в чате появился вопрос Pitch Bright о проверке у принтера в 12:12.<br>
По сообщению Algorythm от 24 апреля в 12:12 принтер не отреагировал.<br>
Платформа не указана.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814497816715267"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 ноября 2026, Wakerra"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814960494706730"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 24 ноября 2026, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-wakerra.avif" width="24" align="absmiddle" alt="Wakerra"></picture>&nbsp;<b>Wakerra</b> &nbsp;<sub>24 ноября 2026</sub><br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>24 ноября 2026</sub><br>
24 ноября 2026 года в чате появился вопрос Wakerra о проверке именно на iOS.<br>
В ответе DarkMatter упомянуты 24 часа, но проверка в 12:12 осталась под вопросом.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463068304123232256"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-hi.avif" width="24" align="absmiddle" alt="hi"></picture>&nbsp;<b>hi</b> &nbsp;<sub>1 июля 2018</sub><br>
В сообщении hi от 1 июля 2018 года указаны 12:30 и 12:40.<br>
В выгрузках Discord и Steam нет подтверждения проверки на iOS в 12:12.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/members/​2018-07-01_​deleted-account_​iphonestrings8.PNG</code></b><br>
Все 24 строки по местному времени<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-01_​deleted-account_​firefox_2018-06-​30_22-13-17.png</code></b><br>
15 разных строк по пять групп в каждой<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/sheets.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>materials/sheets.​txt</code></b><br>
Местный час и 25 листов в каждой строке<br>
Восстановлено для этой карты, основа: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>2 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sheets_to_letters.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/sheets_to_letters.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a></td><td colspan="2" valign="middle"><b><code>scripts/sheets_to_​letters.py</code></b><br>
Расставить листы по часам и прочитать буквы<br>
Восстановлено для этой карты, основа: Dodo0303, thingy, участник без подписи и Pitch Bright<br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_hours.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_hours.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_hours.png</code></b><br>
Три часа подряд<br>
Результат <code>scripts/sheets_to_​letters.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_fives.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_fives.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_fives.png</code></b><br>
Пять строк буквы M<br>
Результат <code>scripts/sheets_to_​letters.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_message.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_message.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_message.​png</code></b><br>
Все 24 буквы с указанием часа<br>
Результат <code>scripts/sheets_to_​letters.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-01_hi_​multiple_probes_​dispatched_​printer_response.​png</code></b><br>
Распечатка с сайта<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-hi.avif" width="24" align="absmiddle" alt="hi"></picture>&nbsp;<b>hi</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2018-07-10_​deleted-account_​iOS.PNG</code></b><br>
Схема буквы M из чата<br>
Оригинал: участник без подписи<br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>10 июля 2018</sub></td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Ссылка</th><th colspan="2" valign="middle">Автор · Что это</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://www.youtube.com/watch?v=xgGshg7gyjE"><img src="../../.github/readme/links/link-inline-video-ru.avif" height="28" alt="Ролик · YouTube, 30 июня 2018, AsinoEsel"></a></td><td width="880" colspan="2" valign="middle"><b>iPhone Morse</b> <picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>30 июня 2018</sub><br>
30 июня игроки поделились записью работы принтера.</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
В общей записи AsinoEsel и других игроков есть строки и решение.</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/RT0puPD4"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · 24 строки из нулей и единиц"></a></td><td colspan="2" valign="middle"><b>24 строки из нулей и единиц</b><br>
Копия совпадает со строками из чата за 1 июля.<br>
Имя автора в выгрузке отсутствует.</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
