<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Как прочитать цветные полосы на двух распечатках

</div>

<p align="center"><b>Раньше после каждого принятого слова сайт Playdead выдавал новую распечатку.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>На первых двух листах есть тонкая полоса красных, зелёных и синих меток.</b><br>
Прочитайте их и сравните сообщения.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=coloured-strip-first-printer-picture"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt=""></picture>

<div align="center">

## Два способа прочитать полосы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/ascii.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · таблицу ASCII · materials/ascii.txt"></a></td><td width="880" colspan="2" valign="middle"><b>Вручную.</b><br>
Подготовьте GIMP, бумагу и таблицу ASCII.<br>
В кодировке ASCII у каждого знака есть номер.<br>
В таблице каждый номер записан восемью двоичными цифрами.<br>
<code>ascii.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>С помощью Python 3 и Pillow.</b><br>
Откройте PowerShell в папке <code>08-printout-​colour-strips</code> и выполните обе команды.</td></tr>
</table>

<p align="center"><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```powershell
python -m pip install Pillow
python scripts/strip_to_text.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Совет</b><br>
Сравните файлы в <code>out</code> с результатами.<br>
Сценарий работает без сети.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · снимок листа · materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a><br>
<a href="../06-ios-printer-letters/result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · ответ · ../06-ios-printer-letters/result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-hi.avif" width="24" align="absmiddle" alt="hi"></picture>&nbsp;<b>hi</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в чате появился снимок листа от Pitch Bright без подписи.<br>
Через четыре часа в сообщении hi появился ответ на <code>MULTIPLEPROBESDIS​PATCHED</code>.<br>
<code>2018-07-01_Pitch-​Bright_Screen_​Shot_2018-07-01_​at_2.57.55_PM.png</code><br>
<code>2018-07-01_hi_​multiple_probes_​dispatched_​printer_response.​png</code></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03_TranceFormation_index.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · index.png · materials/members/2018-07-03_TranceFormation_index.png"></a><br>
<a href="materials/members/2018-07-07_Sean_secret2.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · secret2.png · materials/members/2018-07-07_Sean_secret2.png"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>3 июля 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub><br>
Возьмите полноразмерные index.png и secret2.png.<br>
Размер каждого изображения 2222 × 2222 пикселя.<br>
Считайте <code>x</code> вправо и <code>y</code> вниз от точки <code>0,0</code> в левом верхнем углу.<br>
<code>2018-07-03_​TranceFormation_​index.png</code><br>
<code>2018-07-07_Sean_​secret2.png</code></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Найдите два ряда на первом листе</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463435654169362481"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, TranceFormation"></a><br>
<a href="materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · фрагмент двух рядов · materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, ___mh___."></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>2 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>2 июля 2018</sub><br>
2 июля 2018 года в сообщении TranceFormation упомянуты цветные пиксели.<br>
Следом в чате появился фрагмент двух рядов от <code>___mh___.</code>.<br>
<code>2018-07-02____mh__​__Screen_Shot_​2018-07-02_at_4.​33.21_PM.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463543891572948996"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>
<a href="materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · 67 групп · materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, TranceFormation"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>3 июля 2018</sub><br>
<picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>3 июля 2018</sub><br>
3 июля в сообщении <code>___mh___.</code> отмечена каждая девятая красная метка.<br>
В приложенной таблице 67 групп.<br>
Позже от TranceFormation поступило полное изображение.<br>
<code>2018-07-03____mh__​__MulProDisRGBlin​es.rtf.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/photo.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Схема показывает начало каждого ряда.</b><br>
<code>B</code> означает синий, <code>G</code> зелёный, <code>R</code> красный.<br>
Первая красная метка нижнего ряда завершает последнюю группу верхнего.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Откройте <code>index.png</code> в GIMP через Ctrl+O.</b><br>
Установите внизу масштаб 1600 %.<br>
Координаты указателя видны слева внизу.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Читайте ряд <code>y=160</code> от <code>x=925</code> до <code>1744</code>.</b><br>
Между красными разделителями запишите по восемь меток.<br>
Ширина метки около двух пикселей.<br>
Разделите широкие одноцветные участки поровну.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>После 41 группы перейдите к ряду <code>y=166</code> от <code>x=925</code> до <code>1445</code>.</b><br>
Пропустите первый красный разделитель и прочитайте 26 групп.<br>
Остановитесь после восьмой метки группы 67.</td></tr>
<tr><td align="center" valign="middle"><a href="result/groups.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · groups.txt · result/groups.txt"></a></td><td colspan="2" valign="middle"><b>Сценарий <code>strip_to_text.py</code> находит красные метки через равные промежутки и читает цвета между ними по центрам меток.</b><br>
В <code>groups.txt</code> указана первая точка каждой группы.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_rows.png" width="730" alt="Верхний ряд начинается с синей метки, нижний с красного разделителя. Оба фрагмента начинаются на x=924."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Прочитайте восемь меток как один знак</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463685149889003530"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463685169346510868"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>3 июля 2018</sub><br>
В сообщении <code>___mh___.</code> от 3 июля 2018 года синему приписана единица.<br>
В самих цифрах цвета расставлены наоборот.<br>
Красный отделяет группы.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Запишите первые восемь меток как <code>BGGGBGGG</code>.</b><br>
Пропустите красный разделитель.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Замените зелёный на <code>1</code>, синий на <code>0</code>.</b><br>
Найдите <code>01110111</code> в таблице ASCII.<br>
Числу 119 соответствует строчная <code>w</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Прочитайте остальные группы по порядку.</b><br>
Сохраните <code>00100000</code> как пробел и <code>01111100</code> как <code>|</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий проверяет оба варианта.</b><br>
Единица для зелёного даёт 67 печатных знаков ASCII.<br>
Единица для синего не даёт ни одного.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_bits.png" width="740" alt="Синий и зелёный дают 01110111. Красный отделяет первый знак от следующего."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Проверьте пропущенную букву</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463814741366931456"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, mechler"></a><br>
<a href="materials/members/2018-07-03_mechler_bits.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · записи из 66 групп · materials/members/2018-07-03_mechler_bits.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, mechler"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463816457848094720"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, Сообщение в Discord без имени"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/463905599877283852"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>3 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>3 июля 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>4 июля 2018</sub><br>
3 июля 2018 года в сообщении mechler отмечено <code>warnng</code> в записи из 66 групп.<br>
В ответе без подписи описано, как при чтении с конца нашлась <code>i</code>.<br>
4 июля в сводке <b>Sean</b> приведён полный текст с единицей для зелёного.<br>
<code>2018-07-03_​mechler_bits.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/number.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Отсчитайте три группы от правого края нижнего ряда.</b><br>
Группа 65 даёт <code>01101001</code>, букву <code>i</code>.<br>
Сравните также группы 39 и 40.<br>
Скобки <code>[]</code> стоят рядом.<br>
Сценарий сверяет все 67 групп с исходной таблицей цветов.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/key.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>warning |factor 1 security passed| - |[] factors remaining| warning</code></b></td></tr>
</table>

<p align="center">
<picture><img src="result/3_warning.png" width="655" alt="Группы 39 и 40 дают скобки. Группа 65 возвращает пропущенную i в warning."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td width="880" colspan="2" valign="middle"><b>Прочитайте вторую распечатку</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465262816975257614"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262973590437898"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465263105669201921"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465263128850989067"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub><br>
7 июля 2018 года в сообщении <b>Sean</b> описан ввод <code>NEWPLANETDISCOVERED</code> после первого слова.<br>
Следом появилась вторая распечатка.<br>
Тем же способом получилось <code>factod</code>.<br>
В следующем сообщении Sean под вопросом оказалась последняя буква.<br>
Возможно, это <code>r</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Откройте <code>secret2.png</code> при масштабе 1600 %.</b><br>
Прочитайте единственный ряд <code>y=298</code> от <code>x=328</code> до <code>1748</code>.<br>
В нём 70 красных разделителей и 71 группа.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Проверьте оба варианта на <code>GBBBGBBB</code>.</b><br>
При замене синего на <code>1</code> и зелёного на <code>0</code> снова получится <code>w</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Прочитайте группу 15 как <code>01110010</code>, букву <code>r</code>.</b><br>
Сохраните это соответствие цветов для всего ряда.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий получает 71 печатный знак только при замене синего на единицу.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/key.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b><code>warning |factor 2 security passed| | [error] factors remaining| warning</code></b></td></tr>
</table>

<p align="center">
<picture><img src="result/4_second.png" width="740" alt="Цвета для единицы и нуля поменялись местами. Первый знак w, пятнадцатый r."></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, ___mh___."></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463685355514888195"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>2 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>3 июля 2018</sub><br>
2 июля 2018 года в сообщении <code>___mh___.</code> появилась догадка.<br>
Красная метка над зелёной могла обозначать начало или конец.<br>
Подсчёт 3 июля показал, что красный разделяет знаки.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt=""></picture>

<div align="center">

## Поздние проверки

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566702945102725140"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566702920830287895"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566702933387903001"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>13 апреля 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub><br>
13 апреля 2019 года в записи Pitch Bright для второй полосы зелёному соответствовал ноль, синему единица.<br>
В ответе <b>thingy</b> стоит <code>factor 2</code>.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463731645892263946"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a><br>
<a href="result/members/2019-04-13_thingy_first_unknown.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · первом листе · result/members/2019-04-13_thingy_first_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>3 июля 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub><br>
3 июля 2018 года в чате появился вопрос <code>___mh___.</code> о возможном числе внутри скобок.<br>
На первом листе у <b>thingy</b> 13 апреля 2019 года скобки тоже пусты.<br>
<code>2019-04-13_thingy_​first_unknown.png</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566703670381510656"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>
<a href="result/members/2019-04-13_thingy_second_unknown.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · второй лист · result/members/2019-04-13_thingy_second_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>13 апреля 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub><br>
13 апреля 2019 года в чате появился вопрос Pitch Bright.<br>
Всегда ли <code>MULTIPLEPROBESDIS​PATCHED</code> даёт один и тот же лист?<br>
В опыте thingy участвовали это слово, <code>LIFEDETECTED</code> и <code>NEWPLANETDISCOVERED</code>.<br>
Любое из трёх слов на первом месте давало первый лист.<br>
Любое из двух оставшихся давало второй лист.<br>
<code>2019-04-13_thingy_​second_unknown.png</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/archive.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В выгрузках Discord и Steam нет объяснения, почему цвета поменялись местами.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (15)</b></summary>

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-01_Pitch-Bright_Screen_Shot_2018-07-01_at_2.57.55_PM.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463060603234418708"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/members/​2018-07-01_Pitch-​Bright_Screen_​Shot_2018-07-01_​at_2.57.55_PM.png</code></b><br>
Первый снимок распечатки<br>
Оригинал · <picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>1 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-02____mh____Screen_Shot_2018-07-02_at_4.33.21_PM.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463448276797095948"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, ___mh___."></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-02____mh__​__Screen_Shot_​2018-07-02_at_4.​33.21_PM.png</code></b><br>
Фрагмент двух рядов крупным планом<br>
Оригинал · <picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>2 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-03____mh____MulProDisRGBlines.rtf.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463544054748282892"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, ___mh___."></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-03____mh__​__MulProDisRGBlin​es.rtf.txt</code></b><br>
67 групп в исходном тексте RTF<br>
Оригинал · <picture><img src="../../.github/readme/initials/4d.svg" width="24" align="absmiddle" alt="___mh___."></picture>&nbsp;<b>&#95;&#95;&#95;mh&#95;&#95;&#95;.</b> &nbsp;<sub>3 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03_TranceFormation_index.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-03_TranceFormation_index.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463806219744706560"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, TranceFormation"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-03_​TranceFormation_​index.png</code></b><br>
Первая распечатка 2222 × 2222<br>
Оригинал · <picture><img src="../../media/faces/167f8301db70f2b0.avif" width="24" align="absmiddle" alt="TranceFormation"></picture>&nbsp;<b>TranceFormation</b> &nbsp;<sub>3 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-03_mechler_bits.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-03_mechler_bits.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463814660034920450"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 3 июля 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-03_​mechler_bits.txt</code></b><br>
66 групп с пропущенной буквой<br>
Оригинал · <picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>3 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-07_Sean_secret2.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-07_Sean_secret2.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/465262898818842624"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-07_Sean_​secret2.png</code></b><br>
Вторая распечатка 2222 × 2222<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>7 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/ascii.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/ascii.txt"></a></td><td colspan="2" valign="middle"><b><code>materials/ascii.txt</code></b><br>
Восемь битов, десятичное число и знак ASCII<br>
Сделано для этой карты</td></tr>
<tr><td align="center" valign="middle"><a href="scripts/strip_to_text.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/strip_to_text.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566703090305335297"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a></td><td colspan="2" valign="middle"><b><code>scripts/strip_to_​text.py</code></b><br>
Найти полосы и прочитать оба сообщения<br>
Восстановлено для этой карты, основа: ___mh___., Sean, mechler, Pitch Bright и thingy<br>
<picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_rows.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_rows.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_rows.png</code></b><br>
Начало двух рядов на первом листе<br>
Результат <code>scripts/strip_to_​text.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_bits.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_bits.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_bits.png</code></b><br>
Восемь меток и один разделитель<br>
Результат <code>scripts/strip_to_​text.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_warning.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_warning.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_warning.​png</code></b><br>
Две скобки и пропущенная буква<br>
Результат <code>scripts/strip_to_​text.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_second.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/4_second.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_second.png</code></b><br>
Первый и пятнадцатый знаки на втором листе<br>
Результат <code>scripts/strip_to_​text.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/groups.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · result/groups.txt"></a></td><td colspan="2" valign="middle"><b><code>result/groups.txt</code></b><br>
Координаты, цвета и текст всех 138 групп<br>
Результат <code>scripts/strip_to_​text.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2019-04-13_thingy_first_unknown.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-13_thingy_first_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566709285548195841"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2019-04-13_thingy_​first_unknown.png</code></b><br>
Первое слово в повторном опыте<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/members/2019-04-13_thingy_second_unknown.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/members/2019-04-13_thingy_second_unknown.png"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566709469644455946"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a></td><td colspan="2" valign="middle"><b><code>result/members/​2019-04-13_thingy_​second_unknown.png</code></b><br>
Второе слово в повторном опыте<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="thingy"></picture>&nbsp;<b>thingy</b> &nbsp;<sub>13 апреля 2019</sub></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt=""></picture>

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Ссылка</th><th colspan="2" valign="middle">Автор · Что это</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://www.rapidtables.com/convert/number/binary-to-ascii.html"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · RapidTables"></a></td><td width="880" colspan="2" valign="middle"><b>RapidTables</b><br>
<picture><img src="../../.github/readme/initials/423.svg" width="24" align="absmiddle" alt="участник без подписи"></picture>&nbsp;<b>участник без подписи</b><br>
В сообщении без подписи есть ссылка на перевод двоичных чисел в ASCII.</td></tr>
<tr><td align="center" valign="middle"><a href="https://cryptii.com/"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Cryptii"></a></td><td colspan="2" valign="middle"><b>Cryptii</b><br>
В сообщении mechler есть ссылка на сайт для группировки битов.</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
В общей записи AsinoEsel и других игроков есть ответы принтера.</td></tr>
<tr><td align="center" valign="middle"><a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Game Detectives"></a></td><td colspan="2" valign="middle"><b>Game Detectives</b><br>
<picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="Crash"></picture>&nbsp;<b>Crash</b>, <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b>, <picture><img src="../../.github/readme/people-discord-layk.avif" width="24" align="absmiddle" alt="Layk"></picture>&nbsp;<b>Layk</b> и <picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="Thingy"></picture>&nbsp;<b>Thingy</b><br>
Группа собрала решения загадок с принтером.<br>
Здесь проверить не удалось (HTTP 403).</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
