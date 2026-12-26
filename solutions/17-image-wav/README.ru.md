<div align="center">

# Картинка в файле image.wav

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В звуке `image.wav` из INSIDE скрыт рисунок человека с верёвкой у обрыва. Здесь можно проверить первые пять пикселей. Для полного повтора возьмите звук из своей копии игры. Включать звук не нужно.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=hidden-sound-image-wav)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Возьмите `materials/sample.txt`, калькулятор и три ряда из шага 1. Для полной проверки сохраните WAV рядом с README под именем `image.wav`.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `17-image-wav` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/sound_to_picture.py
    python scripts/sound_to_picture.py image.wav

Сравните файлы в `out` с [образцами](result). Первый запуск проверит пять пикселей. Без WAV пропустите последнюю команду. С файлом звука сценарий также запишет `out/image_wav.png` и сверит все 229 360 пикселей.

<div align="center">

## Что дано

</div>

25 июня 2020 года garden6 указал имя `andreas\superSecret\image.wav` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/725546152883126293)). 12 октября <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** предупредил о громком шуме ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/765234762922065950)). 27 марта 2026 года probablynotbEaRd описал экспорт через foobar2000 и vgmstream ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/1486953538214035546)). В банке Game2 выберите дорожку 6585 с номером `681347534` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1493009394370351195)). Выберите Convert → WAV, моно, PCM, 16 бит, 48 000 Гц. Сохраните исходную громкость. В файле 688 080 отсчётов.

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_wave.png" width="760" alt="Группы из трёх повторов">
</p>

<div align="center">

## По шагам

</div>

### 1. Разделите отсчёты на ряды по 610

27 марта 2026 года <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** спросил, можно ли увидеть картинку ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487064026541330622)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** заметил группы по три ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586)) и уточнил ширину до 610 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487129790233186415)). Разделите значения на ряды по 610. Сценарий получит 1128 рядов. На схеме показано начало первых трёх.

<p align="center">
<img src="result/1_rows.png" width="760" alt="Ряды по 610">
</p>

### 2. Прочитайте цвет по столбцу

27 марта 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** показал расчёт в Mathematica ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407)). Отсчёты 1, 611 и 1221 задают красный, зелёный и синий. Для каждого числа `s` вычислите `(s + 32768) × 65535 / 65536`. Округлите до ближайшего целого, при равенстве выберите чётное. Разделите на 256 и возьмите целую часть. Так мы повторили экспорт. Первый пиксель даёт `210 191 168`.

<p align="center">
<img src="result/2_pixels.png" width="760" alt="Первые пять пикселей">
</p>

### 3. Соберите 376 строк

27 марта 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** показал рисунок ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613)). Для каждой новой строки возьмите следующие три ряда. Сравните верёвку, камень и край обрыва. Сценарий проверит каждый пиксель по исходному PNG.

<p align="center">
<img src="result/members/2026-03-27_DarkMatter_image_wav.png" width="760" alt="Человек с верёвкой у края обрыва">
</p>

<div align="center">

## Что не сработало

</div>

Первая ширина 710 появилась из-за ошибки в подсчёте ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586)). 27 марта 2026 года Twinysam показал вывод `audio-detective.py` ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1487177410792263780)). Исходного текста программы в выгрузке нет.

<div align="center">

## Открытые вопросы

</div>

Звучит ли эта запись в игре? 30 июля 2026 года <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** предположил, что запись могли вырезать ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1532483677538226378)). 1 октября <img src="../../media/faces/b32f118c90b5696e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Meower** указал на тихий звук у большой сферы ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1555241414785237003)). В тот же день <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** подтвердил место ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1555253498181058563)).

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/sample.txt](materials/sample.txt) | Пять столбцов отсчётов | Восстановлено для этой карты, основа: ghaith, [27 марта 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487063710500393062) |
| [tools/members/2026-03-27_DarkMatter_steps.txt](tools/members/2026-03-27_DarkMatter_steps.txt) | Запись шагов Mathematica без местных путей | Восстановлено для этой карты, основа: DarkMatter, [27 марта 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407) |
| [scripts/sound_to_picture.py](scripts/sound_to_picture.py) | Прочитать цвет по звуку | Восстановлено для этой карты, основа: DarkMatter, [27 марта 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487133040890085407) |
| [result/members/2026-03-27_DarkMatter_wave.png](result/members/2026-03-27_DarkMatter_wave.png) | Группы из трёх повторов | Оригинал: DarkMatter, [27 марта 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487124807127404586) |
| [result/members/2026-03-27_DarkMatter_image_wav.png](result/members/2026-03-27_DarkMatter_image_wav.png) | Человек с верёвкой у края обрыва | Оригинал: DarkMatter, [27 марта 2026](https://discord.com/channels/460626942190813184/463106924708233216/1487129873074880613) |
| [result/1_rows.png](result/1_rows.png) | Ряды по 610 | Результат `scripts/sound_to_picture.py` |
| [result/2_pixels.png](result/2_pixels.png) | Первые пять пикселей | Результат `scripts/sound_to_picture.py` |
| [result/pixels.txt](result/pixels.txt) | Контрольные значения | Результат `scripts/sound_to_picture.py` |

</div>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [Mathematica](https://www.wolfram.com/mathematica/) | Wolfram | В этой программе DarkMatter выполнил расчёт. |
| [Wwise-Unpacker 1.0.3](https://github.com/Vextil/Wwise-Unpacker/releases/tag/1.0.3) | Vextil | Другая программа для экспорта по совету ghaith. |
| [foobar2000](https://www.foobar2000.org/) |  | В этой программе probablynotbEaRd сохранил звуки в WAV. |
| [vgmstream](https://www.foobar2000.org/components/view/foo_input_vgmstream) |  | Модуль foobar2000 для чтения звука игры. |

</div>

<!-- /links -->
