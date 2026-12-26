<div align="center">

# Голос, спрятанный в третьей распечатке

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

На третьей распечатке виден космонавт. У рисунка есть маска, которая задаёт прозрачность каждой точки. Если прочитать часть маски как звук, можно услышать путь к gate/98.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=third-printout-new-art)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте маску в GIMP. Прослушайте полосу в Photosounder или включите [нашу запись](result/voice.wav) с 29-й секунды.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `11-hidden-voice` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/pdf_alpha_to_sound.py

Сравните файлы в `out` с [образцами](result). Сверьте 3 800 576 точек полосы. Прослушайте слова сами. Сценарий не распознаёт речь.

<div align="center">

## Что дано

</div>

13 апреля 2019 года **thingy** нашёл в PDF два изображения ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566476576229687316)) и использовал Origami ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566476863187320862)). Чёрно-белое изображение оказалось маской прозрачности ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566710882235580427)). Возьмите копию маски из сообщения thingy ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618)). Все сообщения ниже относятся к 13 апреля 2019 года.

<div align="center">

## По шагам

</div>

### 1. Выделите полосу

**thingy** спросил, не показывает ли узор частоты звука ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566617353639559191)). <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** заметил прозрачный участок вверху ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566631920268607509)). Откройте `image_3.png` в `materials/members`. Выберите прямоугольное выделение. Задайте позицию `1739, 0` и размер `571, 6656` в пикселях. Выберите «Изображение → Кадрировать в выделение». Сценарий находит первый непустой столбец. Ширину мы определили по рисунку из шага 2.

<p align="center">
<img src="result/1_mask.png" width="760" alt="Столбцы с 1739 по 2309">
</p>

### 2. Повторите рисунок Rozza

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** показал исходник для программы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182)). Выберите «Изображение → Преобразования → Повернуть на 90° против часовой стрелки», затем «Цвет → Инвертировать». Сохраните в PNG. Сравните с `spec2.png`. Время идёт вправо, высокие частоты находятся вверху. Сценарий сверяет каждую точку. Контраст увеличен только на схеме.

<p align="center">
<img src="result/2_voice.png" width="760" alt="Полоса и её конец крупно">
</p>

### 3. Прослушайте полосу

<img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** записал голос ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566645855017369621)). Откройте `strip.png` в Photosounder и нажмите Play. <img src="../../media/faces/4a27f4103e527971.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Juicy** записал слова ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566649693267034136)). Найдите на слух `repo`, `comms`, `gate`, `98`, `connect` и короткий сигнал. Сценарий создаёт `voice.wav`. Конец записи выделен оранжевым.

<p align="center">
<img src="result/3_wave.png" width="760" alt="Громкость в конце записи">
</p>

<div align="center">

## Как из слов получился путь

</div>

<img src="../../media/faces/827003be76db8e46.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**SSSZmeY** указал путь `comms/gate/98/connect.html` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566713360221995030)). <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** включил в него `repo` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566714219131699230)). SSSZmeY показал другую запись, где `repo` стояло перед путём ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566715678804017182)). Сопоставьте слова на бумаге. Картинка сохранена в следующей папке.

<div align="center">

## Что не сработало

</div>

У **thingy** первая попытка с Photosounder не удалась ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566623034320879636)). Позже thingy услышал голос в BeepMap ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566656510789287946)). Файл `Playdead1.pdf` относится к LIFEDETECTED ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566692545531346975)). Ширина его маски всего 2222 пикселя.

<div align="center">

## Открытые вопросы

</div>

Какие настройки использовал <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza**? 13 апреля 2019 года об этом спросил **thingy** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566646754733195284)). В тот же день Rozza ответил «just normal settings» ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566646782562402307)). Точной скорости и диапазона частот в выгрузках нет. Мы выбрали 44 100 отсчётов в секунду и 256 на столбец. Запись длится 38,638 секунды.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/members/2019-04-13_thingy_image_3.png](materials/members/2019-04-13_thingy_image_3.png) | Маска прозрачности | Оригинал: thingy, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566476924952772618) |
| [materials/members/2019-04-13_Rozza_spec2.png](materials/members/2019-04-13_Rozza_spec2.png) | Полоса для Photosounder | Оригинал: Rozza, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182) |
| [scripts/pdf_alpha_to_sound.py](scripts/pdf_alpha_to_sound.py) | Получить звук из маски | Восстановлено для этой карты, основа: thingy и Rozza, [13 апреля 2019](https://discord.com/channels/460626942190813184/461275582970462209/566646857229402182) |
| [result/1_mask.png](result/1_mask.png) | Столбцы с 1739 по 2309 | Результат `scripts/pdf_alpha_to_sound.py` |
| [result/2_voice.png](result/2_voice.png) | Полоса и её конец крупно | Результат `scripts/pdf_alpha_to_sound.py` |
| [result/3_wave.png](result/3_wave.png) | Громкость в конце записи | Результат `scripts/pdf_alpha_to_sound.py` |
| [result/strip.png](result/strip.png) | Полоса без усиления контраста | Результат `scripts/pdf_alpha_to_sound.py` |
| [result/voice.wav](result/voice.wav) | Голос из полосы | Результат `scripts/pdf_alpha_to_sound.py` |
| [result/measurements.txt](result/measurements.txt) | Число пикселей и отсчётов | Результат `scripts/pdf_alpha_to_sound.py` |

</div>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [GIMP](https://www.gimp.org/) |  | Для ручного повтора по инструкции. |
| [Origami](https://github.com/gdelugre/origami) | gdelugre | thingy извлёк два изображения. |
| [Photosounder](https://photosounder.com/) |  | Rozza прослушал полосу. |
| [Запись из Photosounder](https://drive.google.com/file/d/18Ue0MB3xlrsoMVE_U9W_rAdXcAFk6Uqt/view) | Rozza | Экран программы и голос. |
| [ARSS](https://arss.sourceforge.net/) |  | Программу предложил gsBASE. |
| [Illustrator](https://www.adobe.com/products/illustrator.html) |  | Pitch Bright увидел прозрачную область. Здесь проверить не удалось (HTTP 403). |
| [Sonic Visualiser](https://www.sonicvisualiser.org/) |  | Zet предложил эту программу для просмотра частот. |
| [Binwalk](https://github.com/ReFirmLabs/binwalk) | ReFirmLabs | thingy предложил поиск вложенных файлов. |

</div>

<!-- /links -->
