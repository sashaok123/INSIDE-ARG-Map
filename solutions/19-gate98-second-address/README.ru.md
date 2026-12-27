<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Второй экземпляр пути в gate/98

</div>

В 2019 году участники прочитали путь по шести цветам из папки 12. В 2026 году они нашли первую строку ещё раз среди тёмных точек внизу. Вторую строку почти целиком закрывает полоса.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=text-repo-sys-activate-shutdown-prot"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Положите папку 12 рядом с этой папкой. У них общий исходник <code>gate98.png</code>. Начните отсчёт с нуля слева вверху.<br>13 апреля 2019, SSSZmeY · <code>gate98.png</code> <a href="../12-gate98-six-layers/materials/gate98.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · gate98.png · ../12-gate98-six-layers/materials/gate98.png"></a><br><a href="../12-gate98-six-layers"><img src="../../.github/readme/links/jump-folder-12-ru.avif" width="449" alt="Папка 12"></a>

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `19-gate98-second-address` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/second_address.py

Сравните файлы в `out` с образцами. Путь к PNG можно добавить к команде в кавычках. Сверьте фрагмент 1409 × 537. Прочитайте буквы сами.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

20 декабря 2025 года <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Аватар EropKol">&nbsp;**EropKol** инвертировал картинку и оставил самые яркие точки. 25 апреля 2026 года EropKol указал на возможные буквы в нижней половине. Откройте исходный PNG. Используйте JPG только для сравнения.<br>20 декабря 2025, EropKol <a href="https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 20 декабря 2025, EropKol"></a><br>25 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 апреля 2026, EropKol"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Оставьте значение 1

27 апреля 2026 года **ripecentipede** оставил только значения 1. В GIMP выберите «Цвет → Составляющие → Разобрать → RGB». Для каждого слоя откройте «Порог» и задайте обе границы 1. Единица станет числом 255, остальные значения станут нулями. Соберите слои в порядке синий, зелёный, красный. Этот порядок мы установили по всем 756 633 пикселям фрагмента. Пример начинается в точке `(3,2972)`. Сценарий сверит фрагмент с `value1.png`.<br>27 апреля 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, ripecentipede"></a>

<p align="center">
<img src="result/1_filter.png" width="760" alt="Фрагмент до и после отбора">
</p>

### 2. Уменьшите высоту

27 апреля 2026 года **ripecentipede** прочитал начало. <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Аватар EropKol">&nbsp;**EropKol** подтвердил `REPO/SYS/ACTIVATE_SHU`. Для удобства чтения вырежьте нижние 2048 × 2048 пикселей. В GIMP выберите «Изображение → Размер изображения». Отключите связь размеров и задайте высоту 512. Сохраните ширину 2048. Наш сценарий выбирает максимум из четырёх пикселей по вертикали. В GIMP из-за интерполяции точки могут быть бледнее. Найдите в `lower.png` строки с 212 по 369.<br>27 апреля 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371498392551487"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, ripecentipede"></a><br>27 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, EropKol"></a>

<p align="center">
<a href="result/2_quarter.png"><img src="../../.github/readme/solutions/step-19-2_quarter.avif" width="760" alt="Открыть полный рисунок. Полоса букв"></a>
</p>

### 3. Сверьте чтение

27 апреля 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** привёл всю первую строку и отметил пунктир над ней. Сравните с `2_address.png` в папке 12. Для контраста мы посчитали единицы в каналах каждого квадрата 4 × 4 со строки 3060 по 3319. Под рисунком приведено чтение DarkMatter. Сценарий не распознаёт буквы.<br>27 апреля 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, DarkMatter"></a>

<p align="center">
<a href="result/3_reading.png"><img src="../../.github/readme/solutions/step-19-3_reading.avif" width="760" alt="Открыть полный рисунок. Точки и чтение"></a>
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Что осталось от второй строки

</div>

27 апреля 2026 года <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Аватар EropKol">&nbsp;**EropKol** искал продолжение под первой строкой. При отдельной проверке для карты 24 декабря обнаружили три хвостика на местах `y`, `g` и `y`. Сравните их со строкой `OCOL/PROT6y723g90ty9r80234` из папки 12. Остальные знаки известны по чтению 2019 года. На схеме показана отдельная проверка.<br>27 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498374644703432856"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, EropKol"></a>

<p align="center">
<a href="result/december.png"><img src="../../.github/readme/solutions/step-19-december.avif" width="760" alt="Открыть полный рисунок. Три хвостика букв в декабре"></a>
</p>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

По апрельскому фрагменту не удалось прочитать вторую строку целиком. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** предположил, что полоса закрывает часть пути.<br>27 апреля 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, DarkMatter"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Новый ли это путь? 27 апреля 2026 года об этом спросил Man. В тот же день <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Аватар EropKol">&nbsp;**EropKol** сослался на запись 2019 года. 17 апреля 2019 года **AsinoEsel** уже опубликовал путь в Steam. Участники обнаружили второй экземпляр текста.<br>27 апреля 2026, Man <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498379182898544763"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, Man"></a><br>27 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498379214011760942"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, EropKol"></a><br>17 апреля 2019, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1679189548052448061"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 17 апреля 2019, AsinoEsel"></a>

<img src="../../.github/readme/links/divider-solutions-transmission-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (14)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>window.txt</code> <a href="materials/window.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/window.txt"></a><br>Столбец, строка, ширина и высота<br>Восстановлено для этой карты, основа: ripecentipede<br>27 апреля 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, ripecentipede"></a> |
| <code>scripts/<wbr>second_<wbr>address.py</code> <a href="scripts/second_address.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/second_address.py"></a><br>Отобрать и сверить точки<br>Восстановлено для этой карты, основа: ripecentipede, EropKol и DarkMatter<br>27 апреля 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, ripecentipede"></a> |
| <code>result/<wbr>1_<wbr>filter.png</code> <a href="result/1_filter.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_filter.png"></a><br>Фрагмент до и после отбора<br>Результат `scripts/second_address.py` |
| <code>result/<wbr>window.png</code> <a href="result/window.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/window.png"></a><br>Повтор фрагмента из сообщения<br>Результат `scripts/second_address.py` |
| <code>result/<wbr>lower.png</code> <a href="result/lower.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/lower.png"></a><br>Нижняя половина с высотой в четверть исходной<br>Результат `scripts/second_address.py` |
| <code>result/<wbr>2_<wbr>quarter.png</code> <a href="result/2_quarter.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_quarter.png"></a><br>Полоса букв<br>Результат `scripts/second_address.py` |
| <code>result/<wbr>3_<wbr>reading.png</code> <a href="result/3_reading.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_reading.png"></a><br>Точки и чтение<br>Результат `scripts/second_address.py` |
| <code>result/<wbr>reading.txt</code> <a href="result/reading.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/reading.txt"></a><br>Числа точек и текст<br>Результат `scripts/second_address.py` |
| <code>result/<wbr>december.png</code> <a href="result/december.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/december.png"></a><br>Три хвостика букв в декабре<br>Сделано для этой карты |
| <code>result/<wbr>members/<wbr>2025-12-20_<wbr>EropKol_<wbr>thing.jpg</code> <a href="result/members/2025-12-20_EropKol_thing.jpg"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2025-12-20_EropKol_thing.jpg"></a><br>Первый след<br>Оригинал · 20 декабря 2025, EropKol <a href="https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 20 декабря 2025, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-25_<wbr>EropKol_<wbr>letters.png</code> <a href="result/members/2026-04-25_EropKol_letters.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2026-04-25_EropKol_letters.png"></a><br>Возможные буквы<br>Оригинал · 25 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 апреля 2026, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>ripecentipede_<wbr>value1.png</code> <a href="result/members/2026-04-27_ripecentipede_value1.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2026-04-27_ripecentipede_value1.png"></a><br>Только единицы<br>Оригинал · 27 апреля 2026, ripecentipede <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, ripecentipede"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>EropKol_<wbr>part.png</code> <a href="result/members/2026-04-27_EropKol_part.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2026-04-27_EropKol_part.png"></a><br>Начало строки<br>Оригинал · 27 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, EropKol"></a> |
| <code>result/<wbr>members/<wbr>2026-04-27_<wbr>DarkMatter_<wbr>line.png</code> <a href="result/members/2026-04-27_DarkMatter_line.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2026-04-27_DarkMatter_line.png"></a><br>Пунктир<br>Оригинал · 27 апреля 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 апреля 2026, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-transmission-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GIMP"></a><br>Для ручного повтора по инструкции. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
