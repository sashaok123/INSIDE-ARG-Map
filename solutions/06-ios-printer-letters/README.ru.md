<div align="center">

# Как из 25 листов принтера на iOS получается буква

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В INSIDE на iOS принтер выдаёт листы с чёрным квадратом и пустые листы.
Соберите по букве за каждый час суток и прочитайте сообщение.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=ios-printer-24-strings)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа прочитать распечатки

</div>

**Вручную.** Откройте [sheets.txt](materials/sheets.txt). Возьмите бумагу в клетку и карандаш. Подойдёт и электронная таблица с квадратными ячейками.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `06-ios-printer-letters` и выполните обе команды.

    python -m pip install Pillow
    python scripts/sheets_to_letters.py

Сравните файлы в `out` с [результатами](result).
Сценарий работает без сети.

<div align="center">

## Что дано

</div>

30 июня 2018 года в чате появились описание принтера на iPhone от <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462627107491807235)) и запись его работы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462629083038089226)).
В сводке без подписи отдельно отметили чёрные квадраты и пустые листы ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/462638288755490837)).

В начале каждой строки `sheets.txt` стоит час по местному времени устройства. После пробела идут 25 цифр. Единица означает чёрный квадрат, ноль означает пустой лист.
Часы взяты из таблицы без подписи за 2 июля 2018 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090)). Цифры совпадают со списком без подписи за 1 июля ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462800231944159233)).

<div align="center">

## По шагам

</div>

### 1. Расставьте строки по местному времени

30 июня 2018 года в чате появилось сравнение десяти записей от <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303**. Первые девять совпали ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462756934102286340)). Десятая отличалась ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462756953719046145)). Её сделали в начале нового часа ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462757035574820894)).
По записям Dodo0303, 1 июля в 01:59 принтер ещё выдавал прежнюю строку ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462769304471863327)). После 02:00 она сменилась ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462769723248214047)).
В чате появилось предложение **thingy** перевести часы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462771310418853899)). В следующем опыте на часах Dodo0303 было 03:00 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462773104742236161)). Строка снова изменилась ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462773676572409866)).

В сообщении без подписи есть [все 24 часа](materials/members/2018-07-01_deleted-account_iphonestrings8.PNG) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093)). Берите час после `rec` справа. На снимке у строки `201` указан час `00`. В таблице за 2 июля у строки `201` стоит `02`.

1. Перенесите две последние строки `sheets.txt`, `00` и `01`, перед `02`. Сохраните их порядок.
2. Проверьте порядок часов от `00` до `23`. Оставьте повторы. Для `02` и `06` все 25 знаков совпадают.

Сценарий `sheets_to_letters.py` сортирует записи по часам и показывает три строки из опыта Dodo0303.

<p align="center">
<img src="result/1_hours.png" width="680" alt="Для 01, 02 и 03 видны три разные строки по 25 листов.">
</p>

### 2. Сложите квадрат из пяти групп

1 июля 2018 года в сообщении без подписи показали [15 разных строк с группами по пять](materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714)). Ещё девять строк повторялись ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462798547436306438)).
В то же утро в чате появился намёк <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** на ответ. В сообщении стояло «we need to dispatch multiple probes» ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462926878567825419)).
Позже в тот же день от hi поступила ещё одна запись ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/463111342816100353)). Ответ <img src="../../media/faces/5acacf162972f4cc.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Dodo0303** подтвердил зависимость строки от местного времени ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/463111581035921415)).

1 июля в сообщении Pitch Bright уже были буквы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938)). Объяснение появилось 2 июля по всемирному времени. В нём первая строка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146169409732629)) разбита на пять рядов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146360267603968)).

1. Возьмите 25 цифр после `00`. Разделите их слева направо на группы `10001 11011 10101 10001 10001`.
2. Запишите группы по одной в каждом ряду квадрата 5 × 5. Начните сверху слева. Заполняйте ряды слева направо.
3. Закрасьте клетки с единицами. Оставьте клетки с нулями пустыми. Чёрные клетки образуют букву `M` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463146723016048650)).

Сценарий строит такой же квадрат. В окне PowerShell знак `#` означает чёрную клетку, точка означает пустую.

<p align="center">
<img src="result/2_fives.png" width="630" alt="Строка за 00 часов разделена на пять групп. Чёрные клетки образуют букву M.">
</p>

### 3. Прочитайте все 24 буквы

1 июля 2018 года в таблице <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** рядом с каждой строкой стояла буква ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938)). Через три минуты в сообщении hi появилась [распечатка с сайта](result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) для ответа без пробелов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578)).

1. Повторите шаг 2 для часов от `01` до `23`. Прочитайте фигуры из чёрных клеток. Первые три квадрата дают `M U L`.
2. Сравните `08` и `09`. В строке за `09` справа в четвёртом и пятом рядах добавляется по чёрной клетке. Буква `P` превращается в `R`.
3. Прочитайте буквы по часам от `00` до `23`. Соедините слова `MULTIPLE PROBES DISPATCHED` без пробелов.

Сценарий рисует 24 квадрата. Он сравнивает их с 15 образцами букв из таблицы Pitch Bright и проверяет ответ `MULTIPLEPROBESDISPATCHED`.

<p align="center">
<img src="result/3_message.png" width="790" alt="Над каждым квадратом указан час, под ним буква. Три ряда дают MULTIPLE PROBES DISPATCHED.">
</p>

<div align="center">

## Что не сработало

</div>

14 декабря 2018 года в сообщении skyfox появилась поправка к записи из 23 листов. Все 25 листов дали букву `D` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/522956514420588546)).

<div align="center">

## Поздние проверки

</div>

2 июля 2018 года **Sean** связал ответ с появлением страниц состояния `005` и `006` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/463196213899034634)).
4 июля в сообщениях <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** появилось описание опыта. После намёка в чате журнал не изменился ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463958329429983232)). Сразу после ввода ответа на сайте появилась новая запись ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463958455171153920)).
10 июля в сообщении без подписи появилась [схема буквы M](result/members/2018-07-10_deleted-account_iOS.PNG) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588)).

<div align="center">

## Открытые вопросы

</div>

10 января 2020 года в чате появился вопрос <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** о проверке у принтера в 12:12 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/665044496039280645)). По сообщению <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** от 24 апреля в 12:12 принтер не отреагировал. Платформа не указана ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/703114038451896400)).

24 ноября 2026 года в чате появился вопрос Wakerra о проверке именно на iOS ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1574814497816715267)). В ответе <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** упомянуты 24 часа, но проверка в 12:12 осталась под вопросом ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1574814960494706730)).
В сообщении hi от 1 июля 2018 года указаны 12:30 и 12:40 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463068304123232256)). В выгрузках Discord и Steam нет подтверждения проверки на iOS в 12:12.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/members/2018-07-01_deleted-account_iphonestrings8.PNG](materials/members/2018-07-01_deleted-account_iphonestrings8.PNG) | Все 24 строки по местному времени | Оригинал: участник без подписи, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/462798455832707093) |
| [materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png](materials/members/2018-07-01_deleted-account_firefox_2018-06-30_22-13-17.png) | 15 разных строк по пять групп в каждой | Оригинал: участник без подписи, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/462803707772403714) |
| [materials/sheets.txt](materials/sheets.txt) | Местный час и 25 листов в каждой строке | Восстановлено для этой карты, основа: участник без подписи, [2 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463132183218094090) |
| [scripts/sheets_to_letters.py](scripts/sheets_to_letters.py) | Расставить листы по часам и прочитать буквы | Восстановлено для этой карты, основа: Dodo0303, thingy, участник без подписи и Pitch Bright, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463121027858300938) |
| [result/1_hours.png](result/1_hours.png) | Три часа подряд | Результат `scripts/sheets_to_letters.py` |
| [result/2_fives.png](result/2_fives.png) | Пять строк буквы M | Результат `scripts/sheets_to_letters.py` |
| [result/3_message.png](result/3_message.png) | Все 24 буквы с указанием часа | Результат `scripts/sheets_to_letters.py` |
| [result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png](result/members/2018-07-01_hi_multiple_probes_dispatched_printer_response.png) | Распечатка с сайта | Оригинал: hi, [1 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/463121711760408578) |
| [result/members/2018-07-10_deleted-account_iOS.PNG](result/members/2018-07-10_deleted-account_iOS.PNG) | Схема буквы M из чата | Оригинал: участник без подписи, [10 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/466058540696600588) |

</div>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [iPhone Morse](https://www.youtube.com/watch?v=xgGshg7gyjE) | AsinoEsel | 30 июня игроки поделились записью работы принтера. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | В общей записи AsinoEsel и других игроков есть строки и решение. |
| [24 строки из нулей и единиц](https://pastebin.com/RT0puPD4) |  | Копия совпадает со строками из чата за 1 июля. Имя автора в выгрузке отсутствует. |

</div>

<!-- /links -->
