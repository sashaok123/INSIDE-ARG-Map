<div align="center">

# Жёлудь с числом 42 в отрывке текста

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

На странице `saf_dat_col` игроки по трём знакам нашли картинку. На жёлуде они прочитали `42`. По сохранённому отрывку можно увидеть, как это число помогло прочитать две строки букв.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=restored-picture-42-42)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа увидеть буквы

</div>

**Вручную.** Чтобы изменить отдельные байты, возьмите редактор HxD. Для увеличения картинки и работы со слоями откройте GIMP. Если у вас уже есть картинка, начните с шага 2.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `14-acorn-42` и выполните команды.

    python -m pip install Pillow
    python scripts/text_to_bmp.py
    python scripts/light_pixels.py
    python scripts/life_42.py

Сравните файлы в `out` с [результатами](result).
Сценарии работают без сети.

<div align="center">

## Что дано

</div>

14 апреля 2019 года в сообщении thingy2 появилась ссылка на страницу ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567001702725713965)). Знаки на ней напомнили <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** картинку, открытую как текст ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567003098988412939)). В сообщении <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** выделен отрывок между рядами косых черт ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567027211454906378)).

Возьмите копию [отрывка Rozza](materials/members/2019-04-15_Rozza_image_data.txt) от 15 апреля 2019 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447)). Найдите `BM8` в начале. Считайте байты с нуля. Пара шестнадцатеричных цифр обозначает один байт.

<div align="center">

## По шагам

</div>

### 1. Соберите картинку из отрывка с BM8

14 апреля 2019 года в сообщении <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** появилась версия о начале файла BMP ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567030446966177804)). У <img src="../../media/faces/e7d9d524bf7ba965.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Algorythm** есть оценка размера в 42 на 42 пикселя ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567083290096304138)) и первая картинка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041)). За ней появился вариант <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173)). В сообщении <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** упомянут жёлудь ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567114131271057418)).

15 апреля у Rozza есть упоминание о редакторе байтов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567160545954758686)) и серая картинка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054)). В сообщении Discord без подписи есть ответ `42` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567185803176837131)). По версии Rozza, лишние байты появились из-за перевода строк в Windows ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567203984696410163)). По словам Algorythm, замена пробелов коснулась только заголовка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090)). Три пары байтов подряд остались на месте ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567214192575119370)).

**Вручную в HxD.** Эти замены дают [картинку Algorythm](materials/members/2019-04-15_Algorythm_image_data_fixed.bmp) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756)).

1. Откройте копию на 5537 байтов. Нажмите Ctrl+R и выберите Hex-values. Замените все 108 пар `0D 0A` на `0A`.
2. Выделите байты с `00` по `35` включительно в шестнадцатеричной записи. Только в выделении замените `20` на `00`. Получится 38 замен.
3. Нажмите Ctrl+G. Перейдите к шестнадцатеричному адресу `E07` (3591). Выделите три байта `0A 0A 0A`. Замените их на `0D 0A 0D 0A 0D 0A`.
4. Сохраните файл как `acorn.bmp`. Проверьте размер в 5432 байта. Откройте файл в GIMP и увеличьте до 1600 %.

**Сценарий** `text_to_bmp.py` сохраняет 542 пробела после заголовка. Все 5432 байта совпадают с исходным вложением. В копии для сравнения сохранились все пиксели. При очистке метаданных изменились заголовок и заполнение строк.

<p align="center">
<img src="result/1_acorn.png" width="420" alt="Серый жёлудь, число 42 и разбросанные точки">
</p>

### 2. Выделите светло-серые точки

15 апреля 2019 года в сообщении Discord без подписи повреждённые точки отмечены синим ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052)). В другом сообщении без подписи светло-серые точки отмечены красным. Там же есть вариант прочтения `F O R _   C I P H E R` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785)).

**Вручную.** Откройте BMP в GIMP. Выберите Tools → Selection Tools → By Color Select. Отключите сглаживание и задайте порог Threshold равным 0. Щёлкните точку (5, 19). Считайте с нуля от левого верхнего угла. Задайте цвет переднего плана `ff0000`. Выберите Edit → Fill with FG Color.

**Сценарий** `light_pixels.py` отмечает только 31 точку с цветом RGB (245, 245, 245).

<p align="center">
<img src="result/2_light.png" width="420" alt="31 светло-серая точка выделена красным">
</p>

### 3. Постройте 42-е поколение фигуры Acorn

10 июня 2021 года в сообщении **4987372** появилась фигура Acorn из игры «Жизнь» Джона Конвея ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852614217034104892)). В сообщении Discord без подписи предложили проверить 42-е поколение ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852616367806873611)). Рисунок 4987372 подошёл ко второму жёлудю ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796)).

**Вручную.** Перенесите семь живых клеток (`#`) на бумагу в клетку. Оставьте по 42 пустые клетки с каждой стороны. Это нулевое поколение.

    .#.....
    ...#...
    ##..###

Сосчитайте живых соседей каждой клетки по восьми направлениям, включая диагонали. На новом листе отметьте все клетки с тремя живыми соседями. Сохраните также живые клетки с двумя живыми соседями. Остальные оставьте пустыми. Повторите до 42-го поколения. Его 92 живые клетки занимают прямоугольник 30 на 15.

**Сценарий** `life_42.py` начинает с тех же семи клеток и строит [маску](result/3_mask.png). Белые точки соответствуют живым клеткам. На следующем шаге выберите положение маски.

<p align="center">
<img src="result/3_life.png" width="640" alt="Семь клеток в начале и 92 в поколении 42">
</p>

### 4. Инвертируйте цвета под живыми клетками

26 января 2023 года на картинке <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** появилась красная метка вместо пропавшего пикселя ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897)). После инверсии цветов под 42-м поколением проявились `FO` и `CIPHER` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315)). Возьмите вариант 2023 года. На нём маска перекрывает 31 светлую точку, на BMP 2019 года только 29.

**Вручную.** Возьмите [картинку 2023 года](result/3_base.png) или соберите её из [файла DarkMatter](materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt) от 13 февраля 2023 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130)).

1. Для второго варианта откройте копию в HxD. Вставьте `00 00 FF` перед байтом с десятичным номером 3493. Сохраните как BMP. Метка попадёт в точку (37, 15), как у DarkMatter. Исходное место пропавшего пикселя неизвестно.
2. Откройте картинку 42 на 42 в GIMP. Выберите File → Open as Layers и добавьте `3_mask.png`. Границы белых точек начинаются с отступом 2 пикселя слева и 13 сверху.
3. Выберите для верхнего слоя режим Difference (legacy) и непрозрачность 100 %. Под белым значение `v` каждого канала станет `255 − v`. Под чёрным цвет сохранится.

**Сценарий** `life_42.py` проверяет 364 положения прямоугольника. Только при отступе (2, 13) он покрывает все 31 светлую точку. Сценарий меняет цвета 92 пикселей.

<p align="center">
<img src="result/4_detail.png" width="420" alt="Вверху FO, внизу CIPHER, справа красная метка">
</p>

<div align="center">

## Что не сработало

</div>

- 14 апреля 2019 года <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** объясняет ошибки копированием текста с экрана. Исходный текст отличался ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567118532568023050)).
- 15 апреля 2019 года у <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** после сокращения трёх переводов строки подряд пропал один пиксель ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567214225710252043)).

<div align="center">

## Поздние проверки

</div>

5 июля 2020 года в сообщении mixedracecouplegood есть пример разделения цветов по слоям в GIMP ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/729411806526701680)).

26 января 2023 года в сообщении <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** есть описание перевода из UTF-8 в одиночные байты ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1067959891953717370)). 4 февраля 2023 года у DarkMatter появился [отрывок в UTF-8](materials/members/2023-02-04_DarkMatter_4_bmp.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610)). Первый сценарий переводит его в Windows-1252 и сохраняет значения `81 8D 8F 9D`. Все 5429 байтов совпадают с отрывком <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** после первой замены. 13 февраля в сообщении DarkMatter есть сравнение с числом 5432 из заголовка ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1074829445015289888)). Разница в три байта соответствует одному цветному пикселю.

<div align="center">

## Открытые вопросы

</div>

17 апреля 2019 года у <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** возник вопрос о числе 42 на новом жёлуде ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568190205929062405)). В сообщении **4987372** от 10 июня 2021 года видно, для чего годится это число ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796)). 26 июня 2021 года в Steam у PitchBright речь шла о словах `LIFE DETECTED` на первом жёлуде ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c3046104336675238049)). Прочтения для 42 там нет.

25 июня 2021 года в сообщении <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** есть чтение `FORD CIPHER` ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/857824267743657994)). Вопрос Twinysam касался того, угадали ли игроки эти слова ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857841215688802354)). По словам <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**, игроки сошлись на этом чтении ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/857841714419728386)). Конец первого слова виден нечётко. В сообщениях нет подтверждения, для чего нужны эти слова.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (23)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/members/2019-04-15_Rozza_image_data.txt](materials/members/2019-04-15_Rozza_image_data.txt) | Отрывок со 108 парами байтов перевода строки | Оригинал: Rozza, [15 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567175967454396447) |
| [materials/members/2019-04-15_Algorythm_image_data_fixed.bmp](materials/members/2019-04-15_Algorythm_image_data_fixed.bmp) | BMP для сравнения. После очистки метаданных пиксели сохранились | Оригинал: Algorythm, [15 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567210807071604756) |
| [materials/members/2019-04-14_TranceFormation_hello.c.txt](materials/members/2019-04-14_TranceFormation_hello.c.txt) | Ранняя программа на C в виде текста | Оригинал: TranceFormation, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567099244855689237) |
| [materials/members/2023-02-04_DarkMatter_4_bmp.txt](materials/members/2023-02-04_DarkMatter_4_bmp.txt) | Отрывок с BM8 в UTF-8 | Оригинал: DarkMatter, [4 февраля 2023](https://discord.com/channels/460626942190813184/461275582970462209/1071563541011775610) |
| [materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt](materials/members/2023-02-13_DarkMatter_4_bmp_fixed.txt) | 5429 байтов до вставки красной метки | Оригинал: DarkMatter, [13 февраля 2023](https://discord.com/channels/460626942190813184/461275582970462209/1074829235702743130) |
| [scripts/text_to_bmp.py](scripts/text_to_bmp.py) | Сборка BMP и сравнение пикселей | Восстановлено для этой карты, основа: LukeFZ, Rozza, Algorythm и DarkMatter, [15 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567213767083950090) |
| [scripts/light_pixels.py](scripts/light_pixels.py) | Выделение 31 светло-серой точки красным | Восстановлено для этой карты, основа: участник без подписи, [15 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567435008654966785) |
| [scripts/life_42.py](scripts/life_42.py) | Подбор положения 42-го поколения и инверсия пикселей | Восстановлено для этой карты, основа: 4987372 и DarkMatter, [26 января 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315) |
| [result/1_acorn.bmp](result/1_acorn.bmp) | 5432 байта BMP образца 2019 года | Результат `scripts/text_to_bmp.py` |
| [result/1_acorn.png](result/1_acorn.png) | Жёлудь с увеличением в 16 раз | Результат `scripts/text_to_bmp.py` |
| [result/2_light.png](result/2_light.png) | Точки с RGB 245, 245, 245 выделены красным | Результат `scripts/light_pixels.py` |
| [result/3_base.png](result/3_base.png) | Вариант 2023 года с красной меткой | Результат `scripts/life_42.py` |
| [result/3_mask.png](result/3_mask.png) | Белые клетки на чёрном поле 42 на 42 | Результат `scripts/life_42.py` |
| [result/3_life.png](result/3_life.png) | Семь исходных клеток и 42-е поколение | Результат `scripts/life_42.py` |
| [result/4_inverted.png](result/4_inverted.png) | Буквы в исходном размере | Результат `scripts/life_42.py` |
| [result/4_detail.png](result/4_detail.png) | Две строки крупным планом | Результат `scripts/life_42.py` |
| [result/members/2019-04-14_Algorythm_output.bmp](result/members/2019-04-14_Algorythm_output.bmp) | Первый вариант BMP | Оригинал: Algorythm, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567106942657495041) |
| [result/members/2019-04-14_TranceFormation_output.bmp](result/members/2019-04-14_TranceFormation_output.bmp) | Второй вариант прочтения байтов | Оригинал: TranceFormation, [14 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567110312562524173) |
| [result/members/2019-04-15_Rozza_img4.bmp](result/members/2019-04-15_Rozza_img4.bmp) | Серый жёлудь | Оригинал: Rozza, [15 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/567184438535127054) |
| [result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png](result/members/2019-04-15_deleted-account_Gale_2019-04-15_14-44-31.png) | Повреждённые пиксели отмечены синим | Оригинал: участник без подписи, [15 апреля 2019](https://discord.com/channels/460626942190813184/462637922944811028/567434450510807052) |
| [result/members/2021-06-10_4987372_unknown.png](result/members/2021-06-10_4987372_unknown.png) | Живые клетки в поколении 42 | Оригинал: 4987372, [10 июня 2021](https://discord.com/channels/460626942190813184/461275582970462209/852617339303755796) |
| [result/members/2023-01-26_DarkMatter_before_image.png](result/members/2023-01-26_DarkMatter_before_image.png) | До инверсии | Оригинал: DarkMatter, [26 января 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960544943947897) |
| [result/members/2023-01-26_DarkMatter_after_image.png](result/members/2023-01-26_DarkMatter_after_image.png) | После инверсии | Оригинал: DarkMatter, [26 января 2023](https://discord.com/channels/460626942190813184/461275582970462209/1067960943809675315) |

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
| [Фигура Acorn в игре «Жизнь»](https://playgameoflife.com/lexicon/acorn) |  | В сообщении 4987372 есть ссылка на исходную фигуру. |
| [Mathematica](https://www.wolfram.com/mathematica/) |  | В сообщении DarkMatter есть пример чтения байтов. |
| [GraphicsGale](https://graphicsgale.com/) |  | В этой программе игрок соединил изображения. |
| [GIMP](https://www.gimp.org/) |  | Здесь можно выбрать серые точки и сравнить два слоя. |

</div>

<!-- /links -->
