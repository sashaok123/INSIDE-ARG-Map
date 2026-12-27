<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Картинка в файле image.wav

</div>

В звуке `image.wav` из INSIDE скрыт рисунок человека с верёвкой у обрыва. Здесь можно проверить первые пять пикселей. Для полного повтора возьмите звук из своей копии игры. Включать звук не нужно.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=hidden-sound-image-wav"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Возьмите `materials/sample.txt`, калькулятор и три ряда из шага 1. Для полной проверки сохраните WAV рядом с README под именем `image.wav`.

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `17-image-wav` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/sound_to_picture.py
    python scripts/sound_to_picture.py image.wav

Сравните файлы в `out` с образцами. Первый запуск проверит пять пикселей. Без WAV пропустите последнюю команду. С файлом звука сценарий также запишет `out/image_wav.png` и сверит все 229 360 пикселей.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

25 июня 2020 года garden6 указал имя `andreas\superSecret\image.wav`. 12 октября <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Аватар ghaith">&nbsp;**ghaith** предупредил о громком шуме. 27 марта 2026 года probablynotbEaRd описал экспорт через foobar2000 и vgmstream. В банке Game2 выберите дорожку 6585 с номером `681347534`. Выберите Convert → WAV, моно, PCM, 16 бит, 48 000 Гц. Сохраните исходную громкость. В файле 688 080 отсчётов.<br>25 июня 2020, garden6 <a href="https://discord.com/channels/460626942190813184/460626942190813186/725546152883126293"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 июня 2020, garden6"></a><br>12 октября 2020, ghaith <a href="https://discord.com/channels/460626942190813184/461275526716194818/765234762922065950"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 12 октября 2020, ghaith"></a><br>27 марта 2026, probablynotbEaRd <a href="https://discord.com/channels/460626942190813184/461275526716194818/1486953538214035546"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, probablynotbEaRd"></a><br>12 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/460626942190813186/1493009394370351195"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 12 апреля 2026, EropKol"></a>

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_wave.png" width="760" alt="Группы из трёх повторов">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Разделите отсчёты на ряды по 610

27 марта 2026 года <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Аватар ghaith">&nbsp;**ghaith** спросил, можно ли увидеть картинку. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** заметил группы по три и уточнил ширину до 610. Разделите значения на ряды по 610. Сценарий получит 1128 рядов. На схеме показано начало первых трёх.<br>27 марта 2026, ghaith <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487064026541330622"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, ghaith"></a><br>27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a><br>27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129790233186415"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a>

<p align="center">
<img src="result/1_rows.png" width="760" alt="Ряды по 610">
</p>

### 2. Прочитайте цвет по столбцу

27 марта 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** показал расчёт в Mathematica. Отсчёты 1, 611 и 1221 задают красный, зелёный и синий. Для каждого числа `s` вычислите `(s + 32768) × 65535 / 65536`. Округлите до ближайшего целого, при равенстве выберите чётное. Разделите на 256 и возьмите целую часть. Так мы повторили экспорт. Первый пиксель даёт `210 191 168`.<br>27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a>

<p align="center">
<img src="result/2_pixels.png" width="760" alt="Первые пять пикселей">
</p>

### 3. Соберите 376 строк

27 марта 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** показал рисунок. Для каждой новой строки возьмите следующие три ряда. Сравните верёвку, камень и край обрыва. Сценарий проверит каждый пиксель по исходному PNG.<br>27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a>

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_image_wav.png" width="760" alt="Человек с верёвкой у края обрыва">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

Первая ширина 710 появилась из-за ошибки в подсчёте. 27 марта 2026 года Twinysam показал вывод `audio-detective.py`. Исходного текста программы в выгрузке нет.<br>27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a><br>27 марта 2026, twinysam <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487177410792263780"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, twinysam"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Звучит ли эта запись в игре? 30 июля 2026 года <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Аватар ghaith">&nbsp;**ghaith** предположил, что запись могли вырезать. 1 октября <img src="../../media/faces/b32f118c90b5696e.avif" width="20" height="20" align="absmiddle" alt="Аватар Meower">&nbsp;**Meower** указал на тихий звук у большой сферы. В тот же день <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Аватар Kappa">&nbsp;**Kappa** подтвердил место.<br>30 июля 2026, ghaith <a href="https://discord.com/channels/460626942190813184/460626942190813186/1532483677538226378"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 30 июля 2026, ghaith"></a><br>1 октября 2026, Meower <a href="https://discord.com/channels/460626942190813184/460626942190813186/1555241414785237003"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 октября 2026, Meower"></a><br>1 октября 2026, Kappa <a href="https://discord.com/channels/460626942190813184/460626942190813186/1555253498181058563"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 октября 2026, Kappa"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>sample.txt</code> <a href="materials/sample.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/sample.txt"></a><br>Пять столбцов отсчётов<br>Восстановлено для этой карты, основа: ghaith<br>27 марта 2026, ghaith <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487063710500393062"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, ghaith"></a> |
| <code>tools/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>steps.txt</code> <a href="tools/members/2026-03-27_DarkMatter_steps.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2026-03-27_DarkMatter_steps.txt"></a><br>Запись шагов Mathematica без местных путей<br>Восстановлено для этой карты, основа: DarkMatter<br>27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a> |
| <code>scripts/<wbr>sound_<wbr>to_<wbr>picture.py</code> <a href="scripts/sound_to_picture.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/sound_to_picture.py"></a><br>Прочитать цвет по звуку<br>Восстановлено для этой карты, основа: DarkMatter<br>27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>wave.png</code> <a href="result/members/2026-03-27_DarkMatter_wave.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2026-03-27_DarkMatter_wave.png"></a><br>Группы из трёх повторов<br>Оригинал · 27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a> |
| <code>result/<wbr>members/<wbr>2026-03-27_<wbr>DarkMatter_<wbr>image_<wbr>wav.png</code> <a href="result/members/2026-03-27_DarkMatter_image_wav.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2026-03-27_DarkMatter_image_wav.png"></a><br>Человек с верёвкой у края обрыва<br>Оригинал · 27 марта 2026, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 марта 2026, DarkMatter"></a> |
| <code>result/<wbr>1_<wbr>rows.png</code> <a href="result/1_rows.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_rows.png"></a><br>Ряды по 610<br>Результат `scripts/sound_to_picture.py` |
| <code>result/<wbr>2_<wbr>pixels.png</code> <a href="result/2_pixels.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_pixels.png"></a><br>Первые пять пикселей<br>Результат `scripts/sound_to_picture.py` |
| <code>result/<wbr>pixels.txt</code> <a href="result/pixels.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/pixels.txt"></a><br>Контрольные значения<br>Результат `scripts/sound_to_picture.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **Mathematica** · Wolfram <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Mathematica"></a><br>В этой программе DarkMatter выполнил расчёт. |
| **Wwise-Unpacker 1.0.3** · Vextil <a href="https://github.com/Vextil/Wwise-Unpacker/releases/tag/1.0.3"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Wwise-Unpacker 1.0.3"></a><br>Другая программа для экспорта по совету ghaith. |
| **foobar2000** <a href="https://www.foobar2000.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · foobar2000"></a><br>В этой программе probablynotbEaRd сохранил звуки в WAV. |
| **vgmstream** <a href="https://www.foobar2000.org/components/view/foo_input_vgmstream"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · vgmstream"></a><br>Модуль foobar2000 для чтения звука игры. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
