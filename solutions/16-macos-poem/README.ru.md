<div align="center">

# Принтер на macOS и стихотворение

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

Принтер в INSIDE для macOS выдаёт точки и тире. Пробелы помогают найти соответствующие строки в стихотворении Э. Э. Каммингса. Точки отмечают буквы сообщения.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=macos-printer-16-strings)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте [стихотворение](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) рядом с `materials/masks.txt`. Выберите моноширинный шрифт. Сохраните только 16 строк в `poem.txt` в кодировке UTF-8. Сохраните знаки препинания и пробелы.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `16-macos-poem` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/poem_overlay.py poem.txt

Сравните файлы в `out` с [образцами](result). Если у вас нет `poem.txt`, опустите имя файла в команде. Сценарий проверит только сохранённые позиции и 34 отмеченные буквы.

<div align="center">

## Что дано

</div>

24 июня 2020 года kobutsu сообщил о выпуске версии для macOS ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725178095811821578)). Первую строку опубликовал oliver ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725227325750378506)). 25 июня <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**shikshake** насчитал 16 разных строк за 100 попыток ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725528444762456227)). Возьмите порядок из списка <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268)).

<div align="center">

## По шагам

</div>

### 1. Верните пробел

25 июня 2020 года <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** заметил пропуск ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725643425138999346)) и сверился с таблицей ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049)). Разделите первые 12 тире пробелом после четвёртого. Сравните с `masks.txt`. Сценарий проверит эту единственную правку.

<p align="center">
<img src="result/1_space.png" width="760" alt="Пропущенный пробел">
</p>

### 2. Совместите пробелы

25 июня 2020 года **EitherOr** предложил наложить точки на текст ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042)). <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Mykonos** выбрал стихотворение по подсказке на окнах из папки 03 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725846244966137926)). Учтите и знаки препинания ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725847045314707517)). В первой строке группы из 4, 4, 4, 8 и 10 знаков. Подставьте под неё строку 11 принтера. Прочитайте буквы над шестью точками. Сценарий сопоставит длины групп для всех строк.

<p align="center">
<img src="result/2_overlay.png" width="760" alt="Строка 11 даёт HIBERN">
</p>

### 3. Прочитайте в порядке стихотворения

25 июня 2020 года <img src="../../media/faces/db6dc7d19a8ca7e2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Mykonos** подобрал все 16 пар ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725846904172314716)). Таблицу опубликовал <img src="../../media/faces/2e7da4591d4f451d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**shikshake** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725847363868033115)). Прочитайте строки слева направо. Строки 12 и 16 не дают букв. Ответ опубликовал Mykonos ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964)). На схеме идут номер строки стихотворения, номер строки принтера и буквы. Сценарий сверит их с ответом.

<p align="center">
<img src="result/3_message.png" width="760" alt="Все 16 пар">
</p>

<div align="center">

## Что не сработало

</div>

25 июня 2020 года <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** усомнился в пользе пробелов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653427564052530)). Без них длина строки не позволяет различить все пары. Таблица теперь возвращает HTTP 410. Копию строк 25 июня сохранил <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725815907951050852)). Эта копия совпадает с [исправленным файлом Bob_blib](materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt).

<div align="center">

## Открытые вопросы

</div>

Были ли пробелы на самих распечатках? Об этом спросил **thingy** 25 июня 2020 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653736130740294)). В тот же день <img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1** ответил утвердительно ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/725653767571374203)). 26 июня <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** показал наложение строк ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113)).

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (11)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/members/2020-06-25_aperson1_order.txt](materials/members/2020-06-25_aperson1_order.txt) | Порядок находок | Оригинал: aperson1, [25 июня 2020](https://discord.com/channels/460626942190813184/461275582970462209/725501557579317268) |
| [materials/members/2020-06-25_shikshake_codes.txt](materials/members/2020-06-25_shikshake_codes.txt) | Первый список | Оригинал: shikshake, [25 июня 2020](https://discord.com/channels/460626942190813184/461275582970462209/725532913600561162) |
| [materials/members/2020-06-25_Twinysam_bits.txt](materials/members/2020-06-25_Twinysam_bits.txt) | Нули и единицы | Оригинал: Twinysam, [25 июня 2020](https://discord.com/channels/460626942190813184/461275582970462209/725545548081528862) |
| [materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt](materials/members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt) | Исправленный список | Оригинал: Bob_blib, [25 июня 2020](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049) |
| [materials/masks.txt](materials/masks.txt) | Точки и тире в текстовом файле | Восстановлено для этой карты, основа: Bob_blib, [25 июня 2020](https://discord.com/channels/460626942190813184/461275582970462209/725644061469442049) |
| [materials/positions.txt](materials/positions.txt) | Только отмеченные буквы | Восстановлено для этой карты, основа: Mykonos, [25 июня 2020](https://discord.com/channels/460626942190813184/461275582970462209/725849274813906964) |
| [scripts/poem_overlay.py](scripts/poem_overlay.py) | Совместить пробелы | Восстановлено для этой карты, основа: EitherOr, Mykonos и shikshake, [25 июня 2020](https://discord.com/channels/460626942190813184/461275582970462209/725840196490494042) |
| [result/1_space.png](result/1_space.png) | Пропущенный пробел | Результат `scripts/poem_overlay.py` |
| [result/2_overlay.png](result/2_overlay.png) | Строка 11 даёт HIBERN | Результат `scripts/poem_overlay.py` |
| [result/3_message.png](result/3_message.png) | Все 16 пар | Результат `scripts/poem_overlay.py` |
| [result/letters.txt](result/letters.txt) | Все 34 буквы | Результат `scripts/poem_overlay.py` |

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
| [pity this busy monster, manunkind](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) | E. E. Cummings | Mykonos взял текст стихотворения. |

</div>

<!-- /links -->
