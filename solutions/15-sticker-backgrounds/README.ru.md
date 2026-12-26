<div align="center">

# Девять фонов стикеров

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

Белый стикер скреплял пакет с коллекционным изданием INSIDE. За крупным знаком видны мелкие точки. Они образуют часть картинки. Соберите её из девяти фонов и сравните буквы с адресом из чата.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=nine-sticker-backgrounds-give-address)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа собрать картинку

</div>

**Вручную.** Возьмите GIMP и калькулятор. Имя каждого снимка в [materials](materials) совпадает с номером стикера. По номеру определите место снимка.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `15-sticker-backgrounds` и выполните обе команды.

    python -m pip install Pillow
    python scripts/nine_pieces.py

Сравните файлы в `out` с [результатами](result).
Сценарий работает без сети.

<div align="center">

## Что дано

</div>

14 декабря 2019 года в сообщении <img src="../../media/faces/5942e15267dfe2c6.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Phoenix** упомянуты косая черта и число 59 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/655544476131000339)). 5 января 2020 года Zet объясняет, где найти стикер на бумажном пакете ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/663508123696234537)). На одном и том же фоне могут быть разные знаки. В центре бывает точка, тире или косая черта. Об этом есть запись rono от 20 марта 2020 года ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/690407910148276245)).

Девять фрагментов взяты из [каталога Twinysam](https://github.com/twinysam/INSIDE-ARG/blob/master/stickers.md). На каждом видна середина стикера в оттенках серого, 450 на 450 пикселей. Номер остался за краем фрагмента. На снимках 059 и 182 номер был справа. Мы повернули эти снимки на 90° по часовой стрелке, чтобы номер оказался снизу.

14 декабря 2019 года в сообщении kobutsu появились снимки **Dareitus** ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/655530872182800395)). На следующий день у kobutsu есть уточнение номера 171 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/655592380266840077)). По каталогу <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam**, снимок 328 от **mepo_pines** попал в чат через dragonslayer875 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915)). Для снимка 132 от <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** в каталоге стоит дата 2 января 2020 года. Отдельного сообщения с этим снимком мы не нашли.

<div align="center">

## По шагам

</div>

### 1. Найдите точки вокруг крупного знака

26 января 2020 года у dragonslayer875 возник вопрос об узоре вокруг знака ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915)). В ответе <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** появились `4` и `8` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/670905344305922078)). В сообщении <img src="../../media/faces/b5381a6c3ab6067f.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**HTML_Earth** есть снимок ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671007784543977543)). По словам Athelas, при увеличении видно бледное изображение ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671032449937178665)).

**Вручную.** Откройте [242.png](materials/242.png) в GIMP. Выберите Colors → Levels и шкалу Perceptual. Задайте входной уровень чёрного 184, белого 208. Оставьте гамму 1 и выходные уровни от 0 до 255. Подтвердите выбор и нажмите Colors → Invert. Посмотрите над чертой.

**Сценарий** `nine_pieces.py` показывает фрагмент и его негатив рядом. Уровни мы подобрали под эти снимки. В сообщениях нет точных настроек.

<p align="center">
<img src="result/1_points.png" width="640" alt="Стикер 242 до и после усиления контраста. Над чертой видны точки">
</p>

### 2. Разложите фоны по номерам

26 января 2020 года у <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** появилась версия о девяти фонах ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671042954407968788)). У стикеров 059 и 248 фон совпал ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671043245328957465)). Разница между номерами равна 189, или 21 раз по 9 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671043279722381323)). В записи Pitch Bright от 1 февраля первым стоит I, поскольку A соответствует номеру 001 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/673186638943485952)).

**Вручную.** Разделите каждый номер на 9 и запишите остаток. Например, `171 = 19 × 9 + 0` даёт I. Для `334 = 37 × 9 + 1` возьмите A. Заполните строки слева направо с нулевого остатка.

**Сценарий** `nine_pieces.py` выводит расчёт для каждого стикера. На схеме в каждой ячейке стоят номер стикера, голубой остаток и жёлтая буква.

<p align="center">
<img src="result/2_order.png" width="580" alt="I A B, C D E, F G H по остаткам от 0 до 8">
</p>
### 3. Соедините девять частей

21 февраля 2020 года в сообщении <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** появилось предположение о принтере ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/680421234244059170)). 18 марта появился рисунок <img src="../../media/faces/c76cb7209b43df5c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Biscy** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/689932937554034708)). 20 марта в сообщении <img src="../../media/faces/a2cd8e1adf2224f0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Boognish** появился стикер 066 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/690392081583177739)). Через 11 минут у <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** был готов [первый рисунок со всеми девятью частями](result/members/2020-03-20_aperson1_unknown.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/690395145245425724)).

Для A мы взяли более поздний пример, стикер 334 из сообщения <img src="../../media/faces/e709c5552b34c24f.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**midway23** от 13 апреля 2020 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/699065915123433522)). При другом наборе стикеров крупные знаки могут отличаться.

**Вручную в GIMP.** В каждой строке указаны номер, два входных уровня и отступы в пикселях слева (X) и сверху (Y).

    I  171   160 201     0   0
    A  334   212 226   450   0
    B  182   203 237   900   0
    C  066   213 241     0 450
    D  328   208 226   450 450
    E  059   197 225   900 450
    F  132   227 244     0 900
    G  097   153 178   450 900
    H  242   184 208   900 900

1. Создайте изображение 1350 на 1350 пикселей. Выберите File → Open as Layers и откройте девять исходных PNG из `materials`.
2. Для каждого слоя выберите Layer → Edit Layer Attributes. Введите X и Y из строки с его номером.
3. Повторите шаг 1 по одному разу для каждого слоя с уровнями из таблицы. Добавьте прозрачный слой. Обведите буквы карандашом, как на рисунке aperson1.

**Сценарий** `nine_pieces.py` соединяет снимки. Сравните штрихи над нижним рядом знаков с рисунком. Буквы прочитайте сами.

<p align="center">
<img src="result/3_square.png" width="600" alt="Девять фонов. Над нижним рядом крупных знаков видны бледные буквы">
</p>

### 4. Сравните догадку с адресом

22 марта 2020 года у <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** получилось `534brn9` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/691099829975122011)). В тот же день в списке <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** появился вариант `dat/534brn953f9rnd` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/691105332608368691)). 6 апреля в сообщении <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** есть сравнение шрифтов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/696794850342731826)).

21 апреля 2020 года у **Panda/Conor** появился полный адрес ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702048976941350932)) из открытого списка файлов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049047107731526)). В ответе <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** есть подтверждение связи со стикерами ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049654040166451)). Полный путь записан как `dat/534brn9653f9j8mmd`.

**Вручную.** Откройте [два варианта](materials/readings.txt). Оба начинаются с `dat/534brn9`. В апрельской строке перед `53f9` есть `6`, а в конце стоит `j8mmd`.

**Сценарий** `nine_pieces.py` переносит обе строки из сообщений на картинку. По одним точкам он адрес не определяет.

<p align="center">
<img src="result/4_address.png" width="640" alt="Вверху одна из мартовских догадок, внизу апрельский путь">
</p>

<div align="center">

## Что не сработало

</div>

- По словам abho от 28 января 2020 года, при сильном контрасте знаки стало труднее различить ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/671518581971877898)).
- 21 апреля 2020 года в сообщении <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** прозвучало сомнение, что по снимкам можно было прочитать `mmd` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702151385407553636)).

<div align="center">

## Поздние проверки

</div>

28 апреля 2020 года у <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** появились [снимки вместе с адресом](result/members/2020-04-28_Pitch-Bright_StickerSolution.png) ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/704767641499205693)). По подсчёту <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** от 28 февраля 2023 года, все девять фонов собрались с появлением 26-го стикера ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1080178049796034676)).

<div align="center">

## Открытые вопросы

</div>

11 января 2020 года PitchBright спрашивает в Steam, кто купил коллекционное издание ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1736634807196072539)). По ответу ucchon от 19 января, купить его не удалось ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3974924520877210525)). Снимка в этом ответе нет.

21 апреля 2020 года <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** спрашивает, как <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam** удалось узнать адрес ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050186318446692)). В ответе Twinysam есть ссылка на буквы с девяти снимков ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050242710863875)) и уточнение, что точные знаки оставались под вопросом ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702050596823498764)). По сообщениям нельзя установить, как прочитать каждый знак только по снимкам.

5 января 2021 года у <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** возник вопрос о мелких штрихах ([Discord](https://discord.com/channels/460626942190813184/673252225396637720/796102161288658984)). В ответе <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** ([Discord](https://discord.com/channels/460626942190813184/673252225396637720/796102311578435614)) есть ссылка на объяснение rono от 20 марта 2020 года ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/690407910148276245)).

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (20)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/171.png](materials/171.png) | Фрагмент стикера 171, фон I | Восстановлено для этой карты, основа: Dareitus, [14 декабря 2019](https://discord.com/channels/460626942190813184/461275526716194818/655530872182800395) |
| [materials/334.png](materials/334.png) | Фрагмент стикера 334, фон A | Восстановлено для этой карты, основа: midway23, [13 апреля 2020](https://discord.com/channels/460626942190813184/461275582970462209/699065915123433522) |
| [materials/182.png](materials/182.png) | Фрагмент стикера 182, фон B | Восстановлено для этой карты, основа: midmelon, [19 февраля 2020](https://discord.com/channels/460626942190813184/461275582970462209/679602539343118341) |
| [materials/066.png](materials/066.png) | Фрагмент стикера 066, фон C | Восстановлено для этой карты, основа: Boognish, [20 марта 2020](https://discord.com/channels/460626942190813184/461275582970462209/690392081583177739) |
| [materials/328.png](materials/328.png) | Фрагмент стикера 328, фон D | Восстановлено для этой карты, основа: mepo_pines, [26 января 2020](https://discord.com/channels/460626942190813184/461275582970462209/670905138604539915) |
| [materials/059.png](materials/059.png) | Фрагмент стикера 059, фон E | Восстановлено для этой карты, основа: Phoenix, [15 декабря 2019](https://discord.com/channels/460626942190813184/461275582970462209/655633144510283786) |
| [materials/132.png](materials/132.png) | Фрагмент стикера 132, фон F | Восстановлено для этой карты, основа: Pitch Bright, [2 января 2020](https://github.com/twinysam/INSIDE-ARG/blob/master/images/stickers/132.jpg) |
| [materials/097.png](materials/097.png) | Фрагмент стикера 097, фон G | Восстановлено для этой карты, основа: HTML_Earth, [26 января 2020](https://discord.com/channels/460626942190813184/461275582970462209/671007784543977543) |
| [materials/242.png](materials/242.png) | Фрагмент стикера 242, фон H | Восстановлено для этой карты, основа: Depunked, [14 января 2020](https://discord.com/channels/460626942190813184/461275582970462209/666449330324111412) |
| [materials/readings.txt](materials/readings.txt) | Одна из мартовских догадок и апрельский адрес | Восстановлено для этой карты, основа: aperson1 и Panda/Conor, [21 апреля 2020](https://discord.com/channels/460626942190813184/461275582970462209/702048976941350932) |
| [materials/members/2020-03-18_Biscy_collector.svg](materials/members/2020-03-18_Biscy_collector.svg) | Рисунок со стикерами в SVG | Оригинал: Biscy, [18 марта 2020](https://discord.com/channels/460626942190813184/461275582970462209/689932937554034708) |
| [materials/members/2020-04-06_Raezores_INSIDE_CODES_fonts.docx](materials/members/2020-04-06_Raezores_INSIDE_CODES_fonts.docx) | Сравнение шрифтов | Оригинал: Raezores, [6 апреля 2020](https://discord.com/channels/460626942190813184/461275582970462209/696794850342731826) |
| [scripts/nine_pieces.py](scripts/nine_pieces.py) | Усиление контраста и раскладка девяти частей по остатку от деления | Восстановлено для этой карты, основа: HTML_Earth и Pitch Bright, [1 февраля 2020](https://discord.com/channels/460626942190813184/461275582970462209/673186638943485952) |
| [result/1_points.png](result/1_points.png) | Точки над чертой на стикере 242 | Результат `scripts/nine_pieces.py` |
| [result/2_order.png](result/2_order.png) | Номер стикера, остаток и буква | Результат `scripts/nine_pieces.py` |
| [result/3_square.png](result/3_square.png) | Квадрат из девяти фонов | Результат `scripts/nine_pieces.py` |
| [result/4_address.png](result/4_address.png) | Два варианта прочтения на отдельных строках | Результат `scripts/nine_pieces.py` |
| [result/4_paths.txt](result/4_paths.txt) | Два варианта прочтения в текстовом файле | Результат `scripts/nine_pieces.py` |
| [result/members/2020-03-20_aperson1_unknown.png](result/members/2020-03-20_aperson1_unknown.png) | Первый рисунок со всеми девятью частями | Оригинал: aperson1, [20 марта 2020](https://discord.com/channels/460626942190813184/461275582970462209/690395145245425724) |
| [result/members/2020-04-28_Pitch-Bright_StickerSolution.png](result/members/2020-04-28_Pitch-Bright_StickerSolution.png) | Снимки с подтверждённым адресом | Оригинал: Pitch Bright, [28 апреля 2020](https://discord.com/channels/460626942190813184/462637922944811028/704767641499205693) |

</div>

</details>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [Каталог стикеров](https://github.com/twinysam/INSIDE-ARG/blob/master/stickers.md) | Twinysam | В каталоге Twinysam есть снимки, номера и обозначения фонов. |
| [GIMP](https://www.gimp.org/) |  | Здесь можно настроить уровни и собрать квадрат из девяти слоёв. |

</div>

<!-- /links -->
