<div align="center">

# Числа на трёх окнах лаборатории

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В INSIDE крупные цифры обозначают номера окон. Каждая пара мелких цифр даёт одну букву. По словам игроки узнали стихотворение Э. Э. Каммингса.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=polybius-square)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте три снимка в [materials](materials) и возьмите бумагу в клетку.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `03-window-digits` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/polybius_windows.py

Сравните файлы в `out` с [образцами](result). Сценарий читает пары из текстовых файлов. Он не распознаёт цифры на снимках.

<div align="center">

## Что дано

</div>

10 июля 2016 года в Steam появилась запись **i_hate_drm** с двумя рядами цифр для каждого окна, 04 и 4. В ней есть благодарность MrHassanSan и GregUCF90 ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/)). В тот же день в ответе MASTAN появились снимки в 4K ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547950465523)). Здесь показаны три снимка с карты.

<p align="center">
<img src="materials/0_glass_04.png" width="760" alt="Окно 04 с двумя рядами цифр">
</p>

<div align="center">

## По шагам

</div>

### 1. Начертите квадрат Полибия

11 июля 2016 года в Steam появилось описание таблицы **i_hate_drm** ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). Пронумеруйте пять столбцов слева направо и пять строк сверху вниз. Впишите по строкам буквы от A до X. В последнюю клетку впишите Y и Z. Сценарий выделит столбец 2 и строку 1.

<p align="center">
<img src="result/1_square.png" width="760" alt="В столбце 2 на строке 1 стоит B">
</p>

### 2. Прочитайте окно 04

Начните с [21](materials/glass_04.txt). Первая цифра задаёт столбец, вторая задаёт строку. Получится B. Прочитайте так оба ряда. Для 55 сценарий выберет Y по записи **i_hate_drm** ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). Сама таблица допускает и Z.

<p align="center">
<img src="result/2_glass_04.png" width="760" alt="Окно 04 даёт BUSY MONSTER">
</p>

### 3. Прочитайте окно 4 отдельно

Сравните [кадр](materials/0_glass_4.png) с [парами цифр](materials/glass_4.txt). Начните с 33. Это M. Сохраните перенос после MANUN. По двум окнам удалось узнать автора. В записи **i_hate_drm** от 11 июля есть ссылка на [стихотворение](https://web.cs.dal.ca/`johnston/poetry/pitmonster.html) ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123)). В ответе camdevs от 12 июля есть объяснение игры слов mankind и unkind ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547957395966)).

<p align="center">
<img src="result/3_glass_4.png" width="760" alt="Окно 4 даёт MANUN KIND">
</p>

### 4. Проверьте окно 03

14 июля в сообщении **Atøm** появились [ещё два ряда](materials/glass_03.txt) ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476)). Прочитайте 14 как P. В записи Atøm от 23 августа есть догадка об окне 03 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=11#c361798516960606150)). 28 августа её подтвердил снимок в 4K ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)). Сверьте пары с [кадром с подсветкой стекла](materials/0_glass_03.png). Поставьте эти слова первыми. Сценарий сохранит порядок находок.

<p align="center">
<img src="result/4_glass_03.png" width="760" alt="Окно 03 даёт PITY THIS">
</p>

<div align="center">

## Что не сработало

</div>

28 июля 2016 года <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** не удалось различить цифры на окне 03 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813)). Более чёткая фотография **Atøm** подтвердила место ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)).

<div align="center">

## Открытые вопросы

</div>

Что написано на окне 03? На вопрос <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Santi** от 28 июля 2016 года ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813)) есть ответ **Atøm** от 28 августа 2016 года. На стекле написано PITY THIS ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303)). 26 июня 2020 года в сводке Santi появилось объяснение связи стихотворения с распечаткой macOS ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113)).

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (12)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/0_glass_04.png](materials/0_glass_04.png) | Окно 04 с двумя рядами цифр | Сделано для этой карты |
| [materials/glass_04.txt](materials/glass_04.txt) | Пары цифр на окне 04 | Восстановлено для этой карты, основа: i_hate_drm, [10 июля 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/) |
| [materials/0_glass_4.png](materials/0_glass_4.png) | Окно 4 с двумя рядами цифр | Сделано для этой карты |
| [materials/glass_4.txt](materials/glass_4.txt) | Пары цифр на окне 4 | Восстановлено для этой карты, основа: i_hate_drm, [10 июля 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/) |
| [materials/0_glass_03.png](materials/0_glass_03.png) | Окно 03 с двумя рядами цифр | Сделано для этой карты |
| [materials/glass_03.txt](materials/glass_03.txt) | Пары цифр на окне 03 | Восстановлено для этой карты, основа: Atøm, [14 июля 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476) |
| [scripts/polybius_windows.py](scripts/polybius_windows.py) | Прочитать сначала столбец, затем строку | Восстановлено для этой карты, основа: i_hate_drm и Atøm, [11 июля 2016](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123) |
| [result/1_square.png](result/1_square.png) | В столбце 2 на строке 1 стоит B | Результат `scripts/polybius_windows.py` |
| [result/2_glass_04.png](result/2_glass_04.png) | Окно 04 даёт BUSY MONSTER | Результат `scripts/polybius_windows.py` |
| [result/3_glass_4.png](result/3_glass_4.png) | Окно 4 даёт MANUN KIND | Результат `scripts/polybius_windows.py` |
| [result/4_glass_03.png](result/4_glass_03.png) | Окно 03 даёт PITY THIS | Результат `scripts/polybius_windows.py` |
| [result/windows.txt](result/windows.txt) | Три надписи в порядке находок | Результат `scripts/polybius_windows.py` |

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
| [pity this busy monster, manunkind](https://web.cs.dal.ca/~johnston/poetry/pitmonster.html) | E. E. Cummings | Сравнить слова с первой строкой |

</div>

<!-- /links -->
