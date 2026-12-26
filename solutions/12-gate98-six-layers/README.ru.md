<div align="center">

# Шесть слоёв и путь на картинке gate/98

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

Шесть кодов Switch задают шесть цветов в шуме gate/98. Каждый цвет даёт части букв. После чтения текста участники нашли в точках ещё один рисунок.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=six-hidden-colour-layers)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте Photoshop или загрузите готовые слои в GIMP. Отсчитайте пиксели от нуля слева вверху. Работайте с копией.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `12-gate98-six-layers` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/six_layers.py

Сравните файлы в `out` с [образцами](result). Прочитайте `2_address.png` сами. Сценарий проверяет семь сеток и все 2304 клетки маленького рисунка.

<div align="center">

## Что дано

</div>

13 апреля 2019 года <img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**SSSZmeY** указал путь к картинке ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030)). <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** различил тёмные оттенки ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566769525563850813)). <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** отметил белым все чисто чёрные точки ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566774079198330881)). Откройте `materials/gate98.png` размером 2048 × 4096. Шесть строк в `colours.txt` взяты из решения для Switch в папке 07.

<div align="center">

## По шагам

</div>

### 1. Выделите каждый цвет

14 апреля 2019 года <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** выбрал в Photoshop Select → Color Range ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566780848020389888)). <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** предложил цвета Switch ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566787714188312587)). Rozza записал шесть кодов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528)). Задайте цвет переднего плана `#020206`. В Color Range выберите Sampled Colors и Fuzziness 0. Скопируйте выделение на новый слой. Повторите на исходнике для каждого кода. Сценарий отбирает точные значения RGB. На схеме показаны участки с буквами.

<p align="center">
<img src="result/1_colours.png" width="760" alt="Части букв">
</p>

Откройте [восемь слоёв в PNG](result/layers) из файла Codes.psd, который <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** выложил 14 апреля 2019 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376)). В таблице файлов указаны координаты левого верхнего угла каждого слоя на холсте 4096 × 8192. Три пары цифр в имени обозначают синий, зелёный и красный.

Шесть пронумерованных слоёв совпадают с PNG из сообщения без подписи от 14 апреля 2019 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161)).

### 2. Совместите круги

14 апреля 2019 года <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** совместил круги ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566797180032122883)) и показал результат ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566796503092559875)). Для повтора мы измерили опорные точки. В каждой паре сначала указан столбец, потом строка исходника. Переместите шесть точек в одно место.

`020206 (1204,1777)`, `030101 (68,60)`, `030303 (66,875)`, `050105 (51,1660)`, `010401 (1081,81)`, `030300 (1157,811)`.

Отступите от общей точки на 45 пикселей влево и на 757 вниз. Выделите 887 × 114 пикселей. Для наглядности сценарий расширяет каждую точку до 3 × 3.

<p align="center">
<img src="result/2_address.png" width="760" alt="Две строки из шести цветов">
</p>

### 3. Соедините строки

14 апреля 2019 года <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** прочитал текст ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566796690384748554)) и предложил написать `sys` строчными ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566801621208530944)). Прочитайте `REPO/SYS/ACTIVATE_SHUTDOWN_PROT`, затем `OCOL/PROT6y723g90ty9r80234`. Соедините `PROT` и `OCOL`. В тот же день <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** подтвердил путь ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566801809272995844)). В конце сохраните регистр букв. В `alignment.txt` сценарий приводит готовое чтение.

<div align="center">

## Как из точек получилась сетка

</div>

14 апреля 2019 года <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** увидел шаг в 16 пикселей ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566859289361252375)). <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** взял каждый шестнадцатый пиксель ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566878534539280404)). Начните с пар координат под рисунками. Отсчитайте по 16 пикселей вправо и вниз между точками. Сценарий выбирает сетку с наибольшим числом точек каждого цвета. Для ручной проверки откройте сетки 128 × 256 из `result/members`. В именах сначала идёт синий, затем зелёный и красный ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566906662234095618)). Например, `060202` означает RGB `020206`. В сообщении значения умножены на 30 ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567095069728047105)). Чёрные точки показаны белым.

<p align="center">
<img src="result/3_grids.png" width="760" alt="Семь точек отсчёта">
</p>

<div align="center">

## Шесть квадратов 48 × 48

</div>

В сообщении от 14 апреля 2019 года шесть слоёв сложены вместе ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634)). Автор сравнил рисунок с планетой. В сообщении от 15 апреля названа GraphicsGale ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567488016244015120)). В GIMP выделите на каждой сетке, кроме чёрной, квадрат 48 × 48 от `left, top` из `alignment.txt`. Вставьте квадраты слоями в рисунок 48 × 48. Выберите режим «Только светлое». Координаты углов мы определили по готовому рисунку. Сценарий проверяет, что все 1660 цветных точек занимают разные клетки.

<p align="center">
<img src="result/4_planet.png" width="760" alt="Шесть квадратов вместе">
</p>

<div align="center">

## Проверка чёрной сетки

</div>

Чёрную сетку опубликовали 14 апреля 2019 года ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774)). Вырежьте квадрат со столбца 4 и строки 3. Наша проверка дала 1540 совпадений с пятью цветами. Две лишние точки стоят в `(3,0)` и `(14,0)`. Все 120 красных точек отсутствуют. Сравните три рисунка.

<p align="center">
<img src="result/5_black.png" width="760" alt="Чёрный, красный и все шесть цветов">
</p>

<div align="center">

## Что не сработало

</div>

14 апреля 2019 года benrt прослушал файл в Audacity ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566791273781002240)). Так прочитать буквы не удалось.

<div align="center">

## Открытые вопросы

</div>

Где начать отсчёт? 14 апреля 2019 года <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** задал вопрос ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566878628898537490)) и в тот же день привёл шесть пар ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566883716723638303)). В другом сообщении пары подписаны по цветам ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566933400100012032)). 15 апреля <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** спросил, о каком рисунке 48 × 48 идёт речь ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567244578751774733)). Это рисунок из сообщения от 14 апреля ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634)).

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (44)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/gate98.png](materials/gate98.png) | Шум gate/98 | Оригинал: SSSZmeY, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030) |
| [materials/colours.txt](materials/colours.txt) | Коды Switch | Восстановлено для этой карты, основа: Rozza, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528) |
| [scripts/six_layers.py](scripts/six_layers.py) | Разделить и совместить слои | Восстановлено для этой карты, основа: Rozza, gsBASE, Algorythm и участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774) |
| [result/1_colours.png](result/1_colours.png) | Части букв | Результат `scripts/six_layers.py` |
| [result/2_address.png](result/2_address.png) | Две строки из шести цветов | Результат `scripts/six_layers.py` |
| [result/3_grids.png](result/3_grids.png) | Семь точек отсчёта | Результат `scripts/six_layers.py` |
| [result/4_planet.png](result/4_planet.png) | Шесть квадратов вместе | Результат `scripts/six_layers.py` |
| [result/5_black.png](result/5_black.png) | Чёрный, красный и все шесть цветов | Результат `scripts/six_layers.py` |
| [result/alignment.txt](result/alignment.txt) | Смещения и числа точек | Результат `scripts/six_layers.py` |
| [result/planet.png](result/planet.png) | 48 × 48 | Результат `scripts/six_layers.py` |
| [result/grid_020206.png](result/grid_020206.png) | RGB 020206 · 128 × 256 | Результат `scripts/six_layers.py` |
| [result/grid_030101.png](result/grid_030101.png) | RGB 030101 · 128 × 256 | Результат `scripts/six_layers.py` |
| [result/grid_030303.png](result/grid_030303.png) | RGB 030303 · 128 × 256 | Результат `scripts/six_layers.py` |
| [result/grid_050105.png](result/grid_050105.png) | RGB 050105 · 128 × 256 | Результат `scripts/six_layers.py` |
| [result/grid_010401.png](result/grid_010401.png) | RGB 010401 · 128 × 256 | Результат `scripts/six_layers.py` |
| [result/grid_030300.png](result/grid_030300.png) | RGB 030300 · 128 × 256 | Результат `scripts/six_layers.py` |
| [result/grid_000000.png](result/grid_000000.png) | RGB 000000 · 128 × 256 | Результат `scripts/six_layers.py` |
| [result/layers/merged-inverted.png](result/layers/merged-inverted.png) | Codes Group Merged and Inverted · (0, 0) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/white.png](result/layers/white.png) | Белый фон · (0, 0) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/010401.png](result/layers/010401.png) | Слой 010401 · (678, 2194) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/050105.png](result/layers/050105.png) | Слой 050105 · (1705, 613) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/000303.png](result/layers/000303.png) | Слой 000303 · (602, 1464) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/060202.png](result/layers/060202.png) | Слой 060202 · (568, 496) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/030303.png](result/layers/030303.png) | Слой 030303 · (1709, 1400) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/layers/010103.png](result/layers/010103.png) | Слой 010103 · (1707, 2215) | Оригинал: Pitch Bright, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566931859788005376) |
| [result/members/2019-04-14_Rozza_1.png](result/members/2019-04-14_Rozza_1.png) | Слой 1 | Оригинал: Rozza, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_2.png](result/members/2019-04-14_Rozza_2.png) | Слой 2 | Оригинал: Rozza, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_3.png](result/members/2019-04-14_Rozza_3.png) | Слой 3 | Оригинал: Rozza, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_4.png](result/members/2019-04-14_Rozza_4.png) | Слой 4 | Оригинал: Rozza, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_5.png](result/members/2019-04-14_Rozza_5.png) | Слой 5 | Оригинал: Rozza, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_Rozza_6.png](result/members/2019-04-14_Rozza_6.png) | Слой 6 | Оригинал: Rozza, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566855990734094337) |
| [result/members/2019-04-14_deleted-account_out2_000000.png](result/members/2019-04-14_deleted-account_out2_000000.png) | BGR 000000 · 2048 × 4096 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566911700553564161) |
| [result/members/2019-04-14_deleted-account_000000.png](result/members/2019-04-14_deleted-account_000000.png) | BGR 000000 · 128 × 256 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094079784222774) |
| [result/members/2019-04-14_deleted-account_000303.png](result/members/2019-04-14_deleted-account_000303.png) | BGR 000303 · 128 × 256 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094768832741377) |
| [result/members/2019-04-14_deleted-account_010103.png](result/members/2019-04-14_deleted-account_010103.png) | BGR 010103 · 128 × 256 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094781310664742) |
| [result/members/2019-04-14_deleted-account_010401.png](result/members/2019-04-14_deleted-account_010401.png) | BGR 010401 · 128 × 256 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094788810342402) |
| [result/members/2019-04-14_deleted-account_030303.png](result/members/2019-04-14_deleted-account_030303.png) | BGR 030303 · 128 × 256 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094792836612158) |
| [result/members/2019-04-14_deleted-account_050105.png](result/members/2019-04-14_deleted-account_050105.png) | BGR 050105 · 128 × 256 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094796179472395) |
| [result/members/2019-04-14_deleted-account_060202.png](result/members/2019-04-14_deleted-account_060202.png) | BGR 060202 · 128 × 256 | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567094799065153579) |
| [result/members/2019-04-14_deleted-account_planet.png](result/members/2019-04-14_deleted-account_planet.png) | Сводный рисунок из сообщения | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567095660801818634) |
| [tools/members/2019-04-13_thingy_bytes.py.txt](tools/members/2019-04-13_thingy_bytes.py.txt) | Значения байтов | Оригинал: thingy, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566741984186990603) |
| [tools/members/2019-04-14_thingy_rgb.py.txt](tools/members/2019-04-14_thingy_rgb.py.txt) | RGB | Оригинал: thingy, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566877919629017135) |
| [tools/members/2019-04-14_deleted-account_bgr.py.txt](tools/members/2019-04-14_deleted-account_bgr.py.txt) | BGR | Оригинал: участник без подписи, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566911720275312641) |
| [tools/members/2019-04-15_deleted-account_contrast.py.txt](tools/members/2019-04-15_deleted-account_contrast.py.txt) | Контраст | Оригинал: участник без подписи, [15 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567490943574474764) |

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
| [GIMP](https://www.gimp.org/) |  | Для ручного повтора по инструкции. |
| [GraphicsGale](https://graphicsgale.com/) |  | Участник совместил слои. |
| [Photoshop](https://www.adobe.com/products/photoshop.html) |  | Rozza выделил цвета. Здесь проверить не удалось (HTTP 403). |
| [OpenCV](https://github.com/opencv/opencv-python) | OpenCV | Библиотека из программы thingy. |
| [Audacity](https://www.audacityteam.org/) |  | benrt прослушал картинку как звук. |

</div>

<!-- /links -->
