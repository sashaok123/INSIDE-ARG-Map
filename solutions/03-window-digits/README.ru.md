<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Числа на трёх окнах лаборатории

</div>

В INSIDE крупные цифры обозначают номера окон. Каждая пара мелких цифр даёт одну букву. По словам игроки узнали стихотворение Э. Э. Каммингса.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=polybius-square"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте три снимка в materials и возьмите бумагу в клетку.<br><a href="materials"><img src="../../.github/readme/links/jump-inputs-ru.avif" width="449" alt="Материалы"></a>

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `03-window-digits` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/polybius_windows.py

Сравните файлы в `out` с образцами. Сценарий читает пары из текстовых файлов. Он не распознаёт цифры на снимках.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

10 июля 2016 года в Steam появилась запись **i_hate_drm** с двумя рядами цифр для каждого окна, 04 и 4. В ней есть благодарность MrHassanSan и GregUCF90. В тот же день в ответе MASTAN появились снимки в 4K. Здесь показаны три снимка с карты.<br>10 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 10 июля 2016, i_hate_drm"></a><br>10 июля 2016, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547950465523"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 10 июля 2016, MASTAN"></a>

<p align="center">
<a href="materials/0_glass_04.png"><img src="../../.github/readme/solutions/step-03.avif" width="760" alt="Открыть полный рисунок. Окно 04 с двумя рядами цифр"></a>
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Начертите квадрат Полибия

11 июля 2016 года в Steam появилось описание таблицы **i_hate_drm**. Пронумеруйте пять столбцов слева направо и пять строк сверху вниз. Впишите по строкам буквы от A до X. В последнюю клетку впишите Y и Z. Сценарий выделит столбец 2 и строку 1.<br>11 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 11 июля 2016, i_hate_drm"></a>

<p align="center">
<img src="result/1_square.png" width="760" alt="В столбце 2 на строке 1 стоит B">
</p>

### 2. Прочитайте окно 04

Начните с 21. Первая цифра задаёт столбец, вторая задаёт строку. Получится B. Прочитайте так оба ряда. Для 55 сценарий выберет Y по записи **i_hate_drm**. Сама таблица допускает и Z.<br><code>glass_<wbr>04.txt</code> <a href="materials/glass_04.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · 21 · materials/glass_04.txt"></a><br>11 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 11 июля 2016, i_hate_drm"></a>

<p align="center">
<img src="result/2_glass_04.png" width="760" alt="Окно 04 даёт BUSY MONSTER">
</p>

### 3. Прочитайте окно 4 отдельно

Сравните кадр с парами цифр. Начните с 33. Это M. Сохраните перенос после MANUN. По двум окнам удалось узнать автора. В записи **i_hate_drm** от 11 июля есть ссылка на стихотворение. В ответе camdevs от 12 июля есть объяснение игры слов mankind и unkind.<br><code>0_<wbr>glass_<wbr>4.png</code> <a href="materials/0_glass_4.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · кадр · materials/0_glass_4.png"></a><br><code>glass_<wbr>4.txt</code> <a href="materials/glass_4.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · парами цифр · materials/glass_4.txt"></a><br>стихотворение <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · стихотворение"></a><br>11 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 11 июля 2016, i_hate_drm"></a><br>12 июля 2016, camdevs <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547957395966"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 12 июля 2016, camdevs"></a>

<p align="center">
<img src="result/3_glass_4.png" width="760" alt="Окно 4 даёт MANUN KIND">
</p>

### 4. Проверьте окно 03

14 июля в сообщении **Atøm** появились ещё два ряда. Прочитайте 14 как P. В записи Atøm от 23 августа есть догадка об окне 03. 28 августа её подтвердил снимок в 4K. Сверьте пары с кадром с подсветкой стекла. Поставьте эти слова первыми. Сценарий сохранит порядок находок.<br><code>glass_<wbr>03.txt</code> <a href="materials/glass_03.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · ещё два ряда · materials/glass_03.txt"></a><br>14 июля 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 14 июля 2016, Atøm"></a><br>23 августа 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=11#c361798516960606150"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 23 августа 2016, Atøm"></a><br>28 августа 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 28 августа 2016, Atøm"></a><br><code>0_<wbr>glass_<wbr>03.png</code> <a href="materials/0_glass_03.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · кадром с подсветкой стекла · materials/0_glass_03.png"></a>

<p align="center">
<img src="result/4_glass_03.png" width="760" alt="Окно 03 даёт PITY THIS">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

28 июля 2016 года <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Аватар Santi">&nbsp;**Santi** не удалось различить цифры на окне 03. Более чёткая фотография **Atøm** подтвердила место.<br>28 июля 2016, Santi <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 28 июля 2016, Santi"></a><br>28 августа 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 28 августа 2016, Atøm"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Что написано на окне 03? На вопрос <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="Аватар Santi">&nbsp;**Santi** от 28 июля 2016 года есть ответ **Atøm** от 28 августа 2016 года. На стекле написано PITY THIS. 26 июня 2020 года в сводке Santi появилось объяснение связи стихотворения с распечаткой macOS.<br>28 июля 2016, Santi <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=3#c360670708781011813"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 28 июля 2016, Santi"></a><br>28 августа 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=12#c359547436756933303"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 28 августа 2016, Atøm"></a><br>26 июня 2020, Santi <a href="https://discord.com/channels/460626942190813184/462637922944811028/725867584209027113"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 июня 2020, Santi"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (12)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>0_<wbr>glass_<wbr>04.png</code> <a href="materials/0_glass_04.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/0_glass_04.png"></a><br>Окно 04 с двумя рядами цифр<br>Сделано для этой карты |
| <code>materials/<wbr>glass_<wbr>04.txt</code> <a href="materials/glass_04.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/glass_04.txt"></a><br>Пары цифр на окне 04<br>Восстановлено для этой карты, основа: i_hate_drm<br>10 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 10 июля 2016, i_hate_drm"></a> |
| <code>materials/<wbr>0_<wbr>glass_<wbr>4.png</code> <a href="materials/0_glass_4.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/0_glass_4.png"></a><br>Окно 4 с двумя рядами цифр<br>Сделано для этой карты |
| <code>materials/<wbr>glass_<wbr>4.txt</code> <a href="materials/glass_4.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/glass_4.txt"></a><br>Пары цифр на окне 4<br>Восстановлено для этой карты, основа: i_hate_drm<br>10 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 10 июля 2016, i_hate_drm"></a> |
| <code>materials/<wbr>0_<wbr>glass_<wbr>03.png</code> <a href="materials/0_glass_03.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/0_glass_03.png"></a><br>Окно 03 с двумя рядами цифр<br>Сделано для этой карты |
| <code>materials/<wbr>glass_<wbr>03.txt</code> <a href="materials/glass_03.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/glass_03.txt"></a><br>Пары цифр на окне 03<br>Восстановлено для этой карты, основа: Atøm<br>14 июля 2016, Atøm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942101890476"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 14 июля 2016, Atøm"></a> |
| <code>scripts/<wbr>polybius_<wbr>windows.py</code> <a href="scripts/polybius_windows.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/polybius_windows.py"></a><br>Прочитать сначала столбец, затем строку<br>Восстановлено для этой карты, основа: i_hate_drm и Atøm<br>11 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/#c365172547954119123"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 11 июля 2016, i_hate_drm"></a> |
| <code>result/<wbr>1_<wbr>square.png</code> <a href="result/1_square.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_square.png"></a><br>В столбце 2 на строке 1 стоит B<br>Результат `scripts/polybius_windows.py` |
| <code>result/<wbr>2_<wbr>glass_<wbr>04.png</code> <a href="result/2_glass_04.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_glass_04.png"></a><br>Окно 04 даёт BUSY MONSTER<br>Результат `scripts/polybius_windows.py` |
| <code>result/<wbr>3_<wbr>glass_<wbr>4.png</code> <a href="result/3_glass_4.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_glass_4.png"></a><br>Окно 4 даёт MANUN KIND<br>Результат `scripts/polybius_windows.py` |
| <code>result/<wbr>4_<wbr>glass_<wbr>03.png</code> <a href="result/4_glass_03.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_glass_03.png"></a><br>Окно 03 даёт PITY THIS<br>Результат `scripts/polybius_windows.py` |
| <code>result/<wbr>windows.txt</code> <a href="result/windows.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/windows.txt"></a><br>Три надписи в порядке находок<br>Результат `scripts/polybius_windows.py` |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **pity this busy monster, manunkind** · E. E. Cummings <a href="https://web.cs.dal.ca/~johnston/poetry/pitmonster.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · pity this busy monster, manunkind"></a><br>Сравнить слова с первой строкой |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
