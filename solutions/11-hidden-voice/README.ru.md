<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Голос, спрятанный в третьей распечатке

</div>

На третьей распечатке виден космонавт. У рисунка есть маска, которая задаёт прозрачность каждой точки. Если прочитать часть маски как звук, можно услышать путь к gate/98.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=third-printout-new-art"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте маску в GIMP. Прослушайте полосу в Photosounder или включите нашу запись с 29-й секунды.<br><code>voice.wav</code> <a href="result/voice.wav"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · нашу запись · result/voice.wav"></a>

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `11-hidden-voice` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/pdf_alpha_to_sound.py

Сравните файлы в `out` с образцами. Сверьте 3 800 576 точек полосы. Прослушайте слова сами. Сценарий не распознаёт речь.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

13 апреля 2019 года **thingy** нашёл в PDF два изображения и использовал Origami. Чёрно-белое изображение оказалось маской прозрачности. Возьмите копию маски из сообщения thingy. Все сообщения ниже относятся к 13 апреля 2019 года.<br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476576229687316"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476863187320862"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566710882235580427"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Выделите полосу

**thingy** спросил, не показывает ли узор частоты звука. <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** заметил прозрачный участок вверху. Откройте `image_3.png` в `materials/members`. Выберите прямоугольное выделение. Задайте позицию `1739, 0` и размер `571, 6656` в пикселях. Выберите «Изображение → Кадрировать в выделение». Сценарий находит первый непустой столбец. Ширину мы определили по рисунку из шага 2.<br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566617353639559191"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566631920268607509"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Rozza"></a>

<p align="center">
<img src="result/1_mask.png" width="760" alt="Столбцы с 1739 по 2309">
</p>

### 2. Повторите рисунок Rozza

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** показал исходник для программы. Выберите «Изображение → Преобразования → Повернуть на 90° против часовой стрелки», затем «Цвет → Инвертировать». Сохраните в PNG. Сравните с `spec2.png`. Время идёт вправо, высокие частоты находятся вверху. Сценарий сверяет каждую точку. Контраст увеличен только на схеме.<br>13 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Rozza"></a>

<p align="center">
<img src="result/2_voice.png" width="760" alt="Полоса и её конец крупно">
</p>

### 3. Прослушайте полосу

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** записал голос. Откройте `strip.png` в Photosounder и нажмите Play. <img src="../../media/faces/4a27f4103e527971.avif" width="20" height="20" align="absmiddle" alt="Аватар Juicy">&nbsp;**Juicy** записал слова. Найдите на слух `repo`, `comms`, `gate`, `98`, `connect` и короткий сигнал. Сценарий создаёт `voice.wav`. Конец записи выделен оранжевым.<br>13 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566645855017369621"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Rozza"></a><br>13 апреля 2019, Juicy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566649693267034136"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Juicy"></a>

<p align="center">
<img src="result/3_wave.png" width="760" alt="Громкость в конце записи">
</p>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Как из слов получился путь

</div>

<img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="Аватар SSSZmeY">&nbsp;**SSSZmeY** указал путь `comms/gate/98/connect.html`. <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** включил в него `repo`. SSSZmeY показал другую запись, где `repo` стояло перед путём. Сопоставьте слова на бумаге. Картинка сохранена в следующей папке.<br>13 апреля 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, SSSZmeY"></a><br>13 апреля 2019, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/566714219131699230"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Pitch Bright"></a><br>13 апреля 2019, SSSZmeY <a href="https://discord.com/channels/460626942190813184/461275582970462209/566715678804017182"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, SSSZmeY"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

У **thingy** первая попытка с Photosounder не удалась. Позже thingy услышал голос в BeepMap. Файл `Playdead1.pdf` относится к LIFEDETECTED. Ширина его маски всего 2222 пикселя.<br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566623034320879636"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566656510789287946"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566692545531346975"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a>

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Какие настройки использовал <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza**? 13 апреля 2019 года об этом спросил **thingy**. В тот же день Rozza ответил «just normal settings». Точной скорости и диапазона частот в выгрузках нет. Мы выбрали 44 100 отсчётов в секунду и 256 на столбец. Запись длится 38,638 секунды.<br>13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646754733195284"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a><br>13 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646782562402307"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Rozza"></a>

<img src="../../.github/readme/links/divider-solutions-website-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>members/<wbr>2019-04-13_<wbr>thingy_<wbr>image_<wbr>3.png</code> <a href="materials/members/2019-04-13_thingy_image_3.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2019-04-13_thingy_image_3.png"></a><br>Маска прозрачности<br>Оригинал · 13 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, thingy"></a> |
| <code>materials/<wbr>members/<wbr>2019-04-13_<wbr>Rozza_<wbr>spec2.png</code> <a href="materials/members/2019-04-13_Rozza_spec2.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/members/2019-04-13_Rozza_spec2.png"></a><br>Полоса для Photosounder<br>Оригинал · 13 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Rozza"></a> |
| <code>scripts/<wbr>pdf_<wbr>alpha_<wbr>to_<wbr>sound.py</code> <a href="scripts/pdf_alpha_to_sound.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/pdf_alpha_to_sound.py"></a><br>Получить звук из маски<br>Восстановлено для этой карты, основа: thingy и Rozza<br>13 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 13 апреля 2019, Rozza"></a> |
| <code>result/<wbr>1_<wbr>mask.png</code> <a href="result/1_mask.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_mask.png"></a><br>Столбцы с 1739 по 2309<br>Результат `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>2_<wbr>voice.png</code> <a href="result/2_voice.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_voice.png"></a><br>Полоса и её конец крупно<br>Результат `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>3_<wbr>wave.png</code> <a href="result/3_wave.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_wave.png"></a><br>Громкость в конце записи<br>Результат `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>strip.png</code> <a href="result/strip.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/strip.png"></a><br>Полоса без усиления контраста<br>Результат `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>voice.wav</code> <a href="result/voice.wav"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/voice.wav"></a><br>Голос из полосы<br>Результат `scripts/pdf_alpha_to_sound.py` |
| <code>result/<wbr>measurements.txt</code> <a href="result/measurements.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/measurements.txt"></a><br>Число пикселей и отсчётов<br>Результат `scripts/pdf_alpha_to_sound.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-website-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **GIMP** <a href="https://www.gimp.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · GIMP"></a><br>Для ручного повтора по инструкции. |
| **Origami** · gdelugre <a href="https://github.com/gdelugre/origami"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Origami"></a><br>thingy извлёк два изображения. |
| **Photosounder** <a href="https://photosounder.com/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Photosounder"></a><br>Rozza прослушал полосу. |
| **Запись из Photosounder** · Rozza <a href="https://drive.google.com/file/d/18Ue0MB3xlrsoMVE_U9W_rAdXcAFk6Uqt/view"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · Запись из Photosounder"></a><br>Экран программы и голос. |
| **ARSS** <a href="https://arss.sourceforge.net/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · ARSS"></a><br>Программу предложил gsBASE. |
| **Illustrator** <a href="https://www.adobe.com/products/illustrator.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Illustrator"></a><br>Pitch Bright увидел прозрачную область. Здесь проверить не удалось (HTTP 403). |
| **Sonic Visualiser** <a href="https://www.sonicvisualiser.org/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Sonic Visualiser"></a><br>Zet предложил эту программу для просмотра частот. |
| **Binwalk** · ReFirmLabs <a href="https://github.com/ReFirmLabs/binwalk"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Binwalk"></a><br>thingy предложил поиск вложенных файлов. |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
