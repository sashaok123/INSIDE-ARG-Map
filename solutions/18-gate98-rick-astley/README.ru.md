<div align="center">

# Рик Эстли в шуме gate/98

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

Шесть цветов в папке 12 дают путь. В другой части той же картинки виден человек. Сравните красный канал, портрет и позднюю поправку цвета.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=rick-astley-gate-98-picture)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Положите [папку 12](../12-gate98-six-layers) рядом с этой папкой. У них общий исходник [gate98.png](../12-gate98-six-layers/materials/gate98.png). Начните отсчёт с нуля слева вверху.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `18-gate98-rick-astley` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/values_200_207.py

Сравните файлы в `out` с [образцами](result). Если PNG лежит отдельно, добавьте путь к нему в кавычках. До смены оттенка сценарий сверит весь красный канал и цветной рисунок.

**Ещё восемь рисунков.** Чтобы получить два слоя RGB из сообщения <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** от 25 апреля 2026 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987)), добавьте к команде `--sheets`. Сценарий восстановит и шесть таблиц <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** от 27 апреля 2026 года. Для фрагмента ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540)) взяты квадраты 4 × 4, для всей картинки ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785)) квадраты 8 × 8. Сценарий сверит контрольные суммы пикселей с оригиналами и сохранит рисунки в `out/sheets`.

<div align="center">

## Что дано

</div>

25 апреля 2026 года <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** заметил силуэт в центре ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810)). При счёте с единицы нужны строки с 1025 по 2048. В сценарии это строки с 1024 по 2047.

<div align="center">

## По шагам

</div>

### 1. Сравните два бита красного канала

25 апреля 2026 года <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** пошутил про рикролл ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987)). На следующий день Indruna назвал Рика Эстли ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497797707753062410)). Откройте файлы с окончаниями `R_bitplane_1.png` и `R_bitplane_2.png`. Разделите красную составляющую на 2 или 4 и возьмите целую часть. Нечётным числам соответствует белый, чётным чёрный. Сценарий сверит оба слоя с файлами Kappa.

<p align="center">
<img src="result/1_planes.png" width="760" alt="Биты 1 и 2 красного канала">
</p>

### 2. Посчитайте значения в квадрате

27 апреля 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** разделил каналы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540)) и показал подсчёт в квадрате 4 × 4 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035)). В GIMP отключите усреднение у пипетки. Начните со столбца 900 и строки 1356. Прочитайте красную составляющую в 16 точках четырёх рядов. Оставьте значения от 200 до 207. Выберите самое частое. При равенстве возьмите первое при чтении по строкам. Пустой квадрат даёт чёрный. Здесь 202 встречается пять раз.

<p align="center">
<img src="result/2_square.png" width="760" alt="Пять значений 202">
</p>

### 3. Соедините каналы

27 апреля 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** присвоил числу 200 яркость 8/8, а числу 207 яркость 1/8 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886)). Вычтите значение из 208 и разделите на 8. Умножьте на 255 и округлите. Здесь получится 191. Повторите для зелёного и синего. Сценарий соединит каналы и сверит каждый пиксель с цветным рисунком ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498134297209733151)).

<p align="center">
<img src="result/3_channels.png" width="760" alt="Фрагменты трёх каналов">
</p>

### 4. Проверьте цвета

27 апреля 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** нашёл кадр на 2:21 в Never Gonna Give You Up ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498421988899946726)) и повернул оттенок ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498446592938741860)). Смена шкалы в сообщении не описана. Для повтора второго рисунка присвойте числу 200 яркость 1/8, а числу 207 яркость 8/8. Пропуски оставьте нулевыми. Вычтите значение каждого канала из суммы наибольшего и наименьшего значений. Округлите в конце. Из 393 216 значений 1914 отличаются на единицу. На схеме показан центр до и после поправки.

<p align="center">
<img src="result/4_hue.png" width="760" alt="Две шкалы и поправка оттенка">
</p>

<div align="center">

## Сравнение в декабре

</div>

24 декабря 2026 года <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** сравнил отдельный расчёт по шуму с апрельским рисунком. Здесь сохранён результат этой проверки. Сценарий повторяет только апрельский способ.

<p align="center">
<img src="result/december.png" width="760" alt="Декабрьский расчёт Kappa">
</p>

<div align="center">

## Что не сработало

</div>

26 апреля 2026 года <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** усомнился в сходстве из-за формы плеча ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498023934019375344)). Первая шкала дала и другой цвет пиджака.

<div align="center">

## Открытые вопросы

</div>

Почему человек виден и при значении 60? Об этом спросил <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** 27 апреля 2026 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498387674350751986)). <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** ответил, что рисунок виден при разных значениях, а при значениях от 200 до 207 он чёткий ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498388347368771604)). 8 мая <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** спросил, есть ли подсказка в имени или субтитрах ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1502119355629043762)). **BigDusty** усомнился ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1502132402003382313)). В сохранённых обсуждениях подтверждения нет.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (26)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/levels.txt](materials/levels.txt) | Яркость в восьмых долях | Восстановлено для этой карты, основа: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886) |
| [tools/members/2026-04-27_DarkMatter_selection.png](tools/members/2026-04-27_DarkMatter_selection.png) | Расчёт в Mathematica | Оригинал: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035) |
| [scripts/values_200_207.py](scripts/values_200_207.py) | Подсчитать значения и повернуть оттенок | Восстановлено для этой карты, основа: Kappa и DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498352589702693035) |
| [result/1_planes.png](result/1_planes.png) | Биты 1 и 2 красного канала | Результат `scripts/values_200_207.py` |
| [result/2_square.png](result/2_square.png) | Пять значений 202 | Результат `scripts/values_200_207.py` |
| [result/3_channels.png](result/3_channels.png) | Фрагменты трёх каналов | Результат `scripts/values_200_207.py` |
| [result/4_hue.png](result/4_hue.png) | Две шкалы и поправка оттенка | Результат `scripts/values_200_207.py` |
| [result/red.png](result/red.png) | Красный | Результат `scripts/values_200_207.py` |
| [result/green.png](result/green.png) | Зелёный | Результат `scripts/values_200_207.py` |
| [result/blue.png](result/blue.png) | Синий | Результат `scripts/values_200_207.py` |
| [result/combined.png](result/combined.png) | Три канала вместе | Результат `scripts/values_200_207.py` |
| [result/turned.png](result/turned.png) | Исправленные цвета | Результат `scripts/values_200_207.py` |
| [result/counts.txt](result/counts.txt) | Сравнение с апрельскими рисунками | Результат `scripts/values_200_207.py` |
| [result/december.png](result/december.png) | Декабрьский расчёт Kappa | Сделано для этой карты |
| [result/members/2026-04-25_Kappa_bitplane_G_b0.png](result/members/2026-04-25_Kappa_bitplane_G_b0.png) | G · 0 | Оригинал: Kappa, [25 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987) |
| [result/members/2026-04-25_Kappa_bitplane_G_b2.png](result/members/2026-04-25_Kappa_bitplane_G_b2.png) | G · 2 | Оригинал: Kappa, [25 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497696086121250987) |
| [result/members/2026-04-25_Kappa_png_R_bitplane_1.png](result/members/2026-04-25_Kappa_png_R_bitplane_1.png) | R · 1 | Оригинал: Kappa, [25 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810) |
| [result/members/2026-04-25_Kappa_png_R_bitplane_2.png](result/members/2026-04-25_Kappa_png_R_bitplane_2.png) | R · 2 | Оригинал: Kappa, [25 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497690221154930810) |
| [result/members/2026-04-27_DarkMatter_200to207.png](result/members/2026-04-27_DarkMatter_200to207.png) | RGB · 200...207 | Оригинал: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498134297209733151) |
| [result/members/2026-04-27_DarkMatter_red200to207.png](result/members/2026-04-27_DarkMatter_red200to207.png) | R · 200...207 | Оригинал: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498351531949297886) |
| [result/members/2026-04-27_DarkMatter_rick_hue_inverted.png](result/members/2026-04-27_DarkMatter_rick_hue_inverted.png) | Поправка оттенка | Оригинал: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498446592938741860) |
| [materials/headings/detail.png](materials/headings/detail.png) | Подписи столбцов · RGB · 1/4 | Восстановлено для этой карты, основа: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498130462999318540) |
| [materials/headings/blue.png](materials/headings/blue.png) | Подписи столбцов · B · 1/8 | Восстановлено для этой карты, основа: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/headings/green.png](materials/headings/green.png) | Подписи столбцов · G · 1/8 | Восстановлено для этой карты, основа: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/headings/red.png](materials/headings/red.png) | Подписи столбцов · R · 1/8 | Восстановлено для этой карты, основа: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498146577544515785) |
| [materials/sheets.json](materials/sheets.json) | Контрольные суммы восьми исходных рисунков | Сделано для этой карты |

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
| [Mathematica](https://www.wolfram.com/mathematica/) | Wolfram | В этой программе DarkMatter выполнил расчёт. |
| [GIMP](https://www.gimp.org/) |  | Для ручного повтора по инструкции. |

</div>

<!-- /links -->
