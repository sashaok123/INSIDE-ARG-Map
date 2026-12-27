<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Как из 25 листов принтера на iOS получается буква

</div>

В INSIDE на iOS принтер выдаёт листы с чёрным квадратом и пустые листы.
Соберите по букве за каждый час суток и прочитайте сообщение.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=ios-printer-24-strings"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Два способа прочитать распечатки

</div>

**Вручную.** Откройте <code>sheets.txt</code>. Возьмите бумагу в клетку и карандаш. Подойдёт и электронная таблица с квадратными ячейками.<br><code>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · sheets.txt · materials/sheets.txt"></a>

**С помощью Python 3 и Pillow.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

Откройте PowerShell в папке `06-ios-printer-letters` и выполните обе команды.

    python -m pip install Pillow
    python scripts/sheets_to_letters.py

Сравните файлы в `out` с результатами.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a><br>
Сценарий работает без сети.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

30 июня 2018 года в чате появились описание принтера на iPhone от <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Аватар Dodo0303">&nbsp;**Dodo0303** и запись его работы.<br>30 июня 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462627107491807235"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>30 июня 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462629083038089226"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>
В сводке без подписи отдельно отметили чёрные квадраты и пустые листы.<br>30 июня 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/462638288755490837"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Сообщение в Discord без имени"></a>

В начале каждой строки `sheets.txt` стоит час по местному времени устройства. После пробела идут 25 цифр. Единица означает чёрный квадрат, ноль означает пустой лист.
Часы взяты из таблицы без подписи за 2 июля 2018 года. Цифры совпадают со списком без подписи за 1 июля.<br>2 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a><br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462800231944159233"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Расставьте строки по местному времени

30 июня 2018 года в чате появилось сравнение десяти записей от <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Аватар Dodo0303">&nbsp;**Dodo0303**. Первые девять совпали. Десятая отличалась. Её сделали в начале нового часа.<br>30 июня 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462756934102286340"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>30 июня 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462756953719046145"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>30 июня 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462757035574820894"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июня 2018, Dodo0303"></a><br>
По записям Dodo0303, 1 июля в 01:59 принтер ещё выдавал прежнюю строку. После 02:00 она сменилась.<br>1 июля 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462769304471863327"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a><br>1 июля 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462769723248214047"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a><br>
В чате появилось предложение **thingy** перевести часы. В следующем опыте на часах Dodo0303 было 03:00. Строка снова изменилась.<br>1 июля 2018, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/462771310418853899"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, thingy"></a><br>1 июля 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462773104742236161"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a><br>1 июля 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/461275582970462209/462773676572409866"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a>

В сообщении без подписи есть все 24 часа. Берите час после `rec` справа. На снимке у строки `201` указан час `00`. В таблице за 2 июля у строки `201` стоит `02`.<br><code>2018-07-01_<wbr>deleted-account_<wbr>iphonestrings8.PNG</code> <a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · все 24 часа · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a>

1. Перенесите две последние строки `sheets.txt`, `00` и `01`, перед `02`. Сохраните их порядок.
2. Проверьте порядок часов от `00` до `23`. Оставьте повторы. Для `02` и `06` все 25 знаков совпадают.

Сценарий `sheets_to_letters.py` сортирует записи по часам и показывает три строки из опыта Dodo0303.

<p align="center">
<img src="result/1_hours.png" width="680" alt="Для 01, 02 и 03 видны три разные строки по 25 листов.">
</p>

### 2. Сложите квадрат из пяти групп

1 июля 2018 года в сообщении без подписи показали 15 разных строк с группами по пять. Ещё девять строк повторялись.<br><code>2018-07-01_<wbr>deleted-account_<wbr>firefox_<wbr>2018-06-30_<wbr>22-13-17.png</code> <a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · 15 разных строк с группами по пять · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798547436306438"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>
В то же утро в чате появился намёк <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** на ответ. В сообщении стояло «we need to dispatch multiple probes».<br>1 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/462926878567825419"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a><br>
Позже в тот же день от hi поступила ещё одна запись. Ответ <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="Аватар Dodo0303">&nbsp;**Dodo0303** подтвердил зависимость строки от местного времени.<br>1 июля 2018, hi <a href="https://discord.com/channels/460626942190813184/463106924708233216/463111342816100353"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a><br>1 июля 2018, Dodo0303 <a href="https://discord.com/channels/460626942190813184/463106924708233216/463111581035921415"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Dodo0303"></a>

1 июля в сообщении Pitch Bright уже были буквы. Объяснение появилось 2 июля по всемирному времени. В нём первая строка разбита на пять рядов.<br>1 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a><br>2 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146169409732629"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Pitch Bright"></a><br>2 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146360267603968"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Pitch Bright"></a>

1. Возьмите 25 цифр после `00`. Разделите их слева направо на группы `10001 11011 10101 10001 10001`.
2. Запишите группы по одной в каждом ряду квадрата 5 × 5. Начните сверху слева. Заполняйте ряды слева направо.
3. Закрасьте клетки с единицами. Оставьте клетки с нулями пустыми. Чёрные клетки образуют букву `M`.<br>2 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463146723016048650"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Pitch Bright"></a>

Сценарий строит такой же квадрат. В окне PowerShell знак `#` означает чёрную клетку, точка означает пустую.

<p align="center">
<img src="result/2_fives.png" width="630" alt="Строка за 00 часов разделена на пять групп. Чёрные клетки образуют букву M.">
</p>

### 3. Прочитайте все 24 буквы

1 июля 2018 года в таблице <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** рядом с каждой строкой стояла буква. Через три минуты в сообщении hi появилась распечатка с сайта для ответа без пробелов.<br>1 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a><br>1 июля 2018, hi · <code>2018-07-01_<wbr>hi_<wbr>multiple_<wbr>probes_<wbr>dispatched_<wbr>printer_<wbr>response.png</code> <a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · распечатка с сайта · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>1 июля 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a>

1. Повторите шаг 2 для часов от `01` до `23`. Прочитайте фигуры из чёрных клеток. Первые три квадрата дают `M U L`.
2. Сравните `08` и `09`. В строке за `09` справа в четвёртом и пятом рядах добавляется по чёрной клетке. Буква `P` превращается в `R`.
3. Прочитайте буквы по часам от `00` до `23`. Соедините слова `MULTIPLE PROBES DISPATCHED` без пробелов.

Сценарий рисует 24 квадрата. Он сравнивает их с 15 образцами букв из таблицы Pitch Bright и проверяет ответ `MULTIPLEPROBESDISPATCHED`.

<p align="center">
<img src="result/3_message.png" width="790" alt="Над каждым квадратом указан час, под ним буква. Три ряда дают MULTIPLE PROBES DISPATCHED.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

14 декабря 2018 года в сообщении skyfox появилась поправка к записи из 23 листов. Все 25 листов дали букву `D`.<br>14 декабря 2018, skyfox <a href="https://discord.com/channels/460626942190813184/461275582970462209/522956514420588546"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 декабря 2018, skyfox"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Поздние проверки

</div>

2 июля 2018 года **Sean** связал ответ с появлением страниц состояния `005` и `006`.<br>2 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/462637922944811028/463196213899034634"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Sean"></a><br>
4 июля в сообщениях <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** появилось описание опыта. После намёка в чате журнал не изменился. Сразу после ввода ответа на сайте появилась новая запись.<br>4 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463958329429983232"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Pitch Bright"></a><br>4 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463958455171153920"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Pitch Bright"></a><br>
10 июля в сообщении без подписи появилась схема буквы M.<br><code>2018-07-10_<wbr>deleted-account_<wbr>iOS.PNG</code> <a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · схема буквы M · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>10 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июля 2018, Сообщение в Discord без имени"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

10 января 2020 года в чате появился вопрос <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** о проверке у принтера в 12:12. По сообщению <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="Аватар Algorythm">&nbsp;**Algorythm** от 24 апреля в 12:12 принтер не отреагировал. Платформа не указана.<br>10 января 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/665044496039280645"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 января 2020, Pitch Bright"></a><br>24 апреля 2020, Algorythm <a href="https://discord.com/channels/460626942190813184/461275582970462209/703114038451896400"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 апреля 2020, Algorythm"></a>

24 ноября 2026 года в чате появился вопрос Wakerra о проверке именно на iOS. В ответе <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** упомянуты 24 часа, но проверка в 12:12 осталась под вопросом.<br>24 ноября 2026, Wakerra <a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814497816715267"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 ноября 2026, Wakerra"></a><br>24 ноября 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/460626942190813186/1574814960494706730"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 24 ноября 2026, DarkMatter"></a><br>
В сообщении hi от 1 июля 2018 года указаны 12:30 и 12:40. В выгрузках Discord и Steam нет подтверждения проверки на iOS в 12:12.<br>1 июля 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463068304123232256"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>iphonestrings8.PNG</code> <a href="materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-01_deleted-account_iphonestrings8.PNG"></a><br>Все 24 строки по местному времени<br>Оригинал: участник без подписи<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-01_<wbr>deleted-account_<wbr>firefox_<wbr>2018-06-30_<wbr>22-13-17.png</code> <a href="materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png"></a><br>15 разных строк по пять групп в каждой<br>Оригинал: участник без подписи<br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a> |
| <code>materials/<wbr>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/sheets.txt"></a><br>Местный час и 25 листов в каждой строке<br>Восстановлено для этой карты, основа: участник без подписи<br>2 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 2 июля 2018, Сообщение в Discord без имени"></a> |
| <code>scripts/<wbr>sheets_<wbr>to_<wbr>letters.py</code> <a href="scripts/sheets_to_letters.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/sheets_to_letters.py"></a><br>Расставить листы по часам и прочитать буквы<br>Восстановлено для этой карты, основа: Dodo0303, thingy, участник без подписи и Pitch Bright<br>1 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Pitch Bright"></a> |
| <code>result/<wbr>1_<wbr>hours.png</code> <a href="result/1_hours.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_hours.png"></a><br>Три часа подряд<br>Результат `scripts/sheets_to_letters.py` |
| <code>result/<wbr>2_<wbr>fives.png</code> <a href="result/2_fives.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_fives.png"></a><br>Пять строк буквы M<br>Результат `scripts/sheets_to_letters.py` |
| <code>result/<wbr>3_<wbr>message.png</code> <a href="result/3_message.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_message.png"></a><br>Все 24 буквы с указанием часа<br>Результат `scripts/sheets_to_letters.py` |
| <code>result/<wbr>members/<wbr>2018-07-01_<wbr>hi_<wbr>multiple_<wbr>probes_<wbr>dispatched_<wbr>printer_<wbr>response.png</code> <a href="result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png"></a><br>Распечатка с сайта<br>Оригинал · 1 июля 2018, hi <a href="https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, hi"></a> |
| <code>result/<wbr>members/<wbr>2018-07-10_<wbr>deleted-account_<wbr>iOS.PNG</code> <a href="result/members/2018-07-10_deleted-account_iOS.PNG"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2018-07-10_deleted-account_iOS.PNG"></a><br>Схема буквы M из чата<br>Оригинал: участник без подписи<br>10 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 10 июля 2018, Сообщение в Discord без имени"></a> |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **iPhone Morse** 30 июня 2018, AsinoEsel <a href="https://www.youtube.com/watch?v=xgGshg7gyjE"><img src="../../.github/readme/links/link-video-ru.avif" height="28" alt="Ролик · YouTube, 30 июня 2018, AsinoEsel"></a><br>30 июня игроки поделились записью работы принтера. |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a><br>В общей записи AsinoEsel и других игроков есть строки и решение. |
| **24 строки из нулей и единиц** <a href="https://pastebin.com/RT0puPD4"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · 24 строки из нулей и единиц"></a><br>Копия совпадает со строками из чата за 1 июля. Имя автора в выгрузке отсутствует. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
