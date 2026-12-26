<div align="center">

# Второй экземпляр пути в gate/98

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В 2019 году участники прочитали путь по шести цветам из папки 12. В 2026 году они нашли первую строку ещё раз среди тёмных точек внизу. Вторую строку почти целиком закрывает полоса.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=text-repo-sys-activate-shutdown-prot)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Положите [папку 12](../12-gate98-six-layers) рядом с этой папкой. У них общий исходник [gate98.png](../12-gate98-six-layers/materials/gate98.png). Начните отсчёт с нуля слева вверху.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `19-gate98-second-address` и выполните команды.

    python -m pip install "Pillow>=10.1.0" numpy
    python scripts/second_address.py

Сравните файлы в `out` с [образцами](result). Путь к PNG можно добавить к команде в кавычках. Сверьте фрагмент 1409 × 537. Прочитайте буквы сами.

<div align="center">

## Что дано

</div>

20 декабря 2025 года <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** инвертировал картинку и оставил самые яркие точки ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643)). 25 апреля 2026 года EropKol указал на возможные буквы в нижней половине ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151)). Откройте исходный PNG. Используйте JPG только для сравнения.

<div align="center">

## По шагам

</div>

### 1. Оставьте значение 1

27 апреля 2026 года **ripecentipede** оставил только значения 1 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699)). В GIMP выберите «Цвет → Составляющие → Разобрать → RGB». Для каждого слоя откройте «Порог» и задайте обе границы 1. Единица станет числом 255, остальные значения станут нулями. Соберите слои в порядке синий, зелёный, красный. Этот порядок мы установили по всем 756 633 пикселям фрагмента. Пример начинается в точке `(3,2972)`. Сценарий сверит фрагмент с `value1.png`.

<p align="center">
<img src="result/1_filter.png" width="760" alt="Фрагмент до и после отбора">
</p>

### 2. Уменьшите высоту

27 апреля 2026 года **ripecentipede** прочитал начало ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498371498392551487)). <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** подтвердил `REPO/SYS/ACTIVATE_SHU` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280)). Для удобства чтения вырежьте нижние 2048 × 2048 пикселей. В GIMP выберите «Изображение → Размер изображения». Отключите связь размеров и задайте высоту 512. Сохраните ширину 2048. Наш сценарий выбирает максимум из четырёх пикселей по вертикали. В GIMP из-за интерполяции точки могут быть бледнее. Найдите в `lower.png` строки с 212 по 369.

<p align="center">
<img src="result/2_quarter.png" width="760" alt="Полоса букв">
</p>

### 3. Сверьте чтение

27 апреля 2026 года <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** привёл всю первую строку и отметил пунктир над ней ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144)). Сравните с `2_address.png` в папке 12. Для контраста мы посчитали единицы в каналах каждого квадрата 4 × 4 со строки 3060 по 3319. Под рисунком приведено чтение DarkMatter. Сценарий не распознаёт буквы.

<p align="center">
<img src="result/3_reading.png" width="760" alt="Точки и чтение">
</p>

<div align="center">

## Что осталось от второй строки

</div>

27 апреля 2026 года <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** искал продолжение под первой строкой ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498374644703432856)). При отдельной проверке для карты 24 декабря обнаружили три хвостика на местах `y`, `g` и `y`. Сравните их со строкой `OCOL/PROT6y723g90ty9r80234` из папки 12. Остальные знаки известны по чтению 2019 года. На схеме показана отдельная проверка.

<p align="center">
<img src="result/december.png" width="760" alt="Три хвостика букв в декабре">
</p>

<div align="center">

## Что не сработало

</div>

По апрельскому фрагменту не удалось прочитать вторую строку целиком. <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** предположил, что полоса закрывает часть пути ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144)).

<div align="center">

## Открытые вопросы

</div>

Новый ли это путь? 27 апреля 2026 года об этом спросил Man ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498379182898544763)). В тот же день <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** сослался на запись 2019 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1498379214011760942)). 17 апреля 2019 года **AsinoEsel** уже опубликовал путь в Steam ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=69#c1679189548052448061)). Участники обнаружили второй экземпляр текста.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (14)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/window.txt](materials/window.txt) | Столбец, строка, ширина и высота | Восстановлено для этой карты, основа: ripecentipede, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [scripts/second_address.py](scripts/second_address.py) | Отобрать и сверить точки | Восстановлено для этой карты, основа: ripecentipede, EropKol и DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [result/1_filter.png](result/1_filter.png) | Фрагмент до и после отбора | Результат `scripts/second_address.py` |
| [result/window.png](result/window.png) | Повтор фрагмента из сообщения | Результат `scripts/second_address.py` |
| [result/lower.png](result/lower.png) | Нижняя половина с высотой в четверть исходной | Результат `scripts/second_address.py` |
| [result/2_quarter.png](result/2_quarter.png) | Полоса букв | Результат `scripts/second_address.py` |
| [result/3_reading.png](result/3_reading.png) | Точки и чтение | Результат `scripts/second_address.py` |
| [result/reading.txt](result/reading.txt) | Числа точек и текст | Результат `scripts/second_address.py` |
| [result/december.png](result/december.png) | Три хвостика букв в декабре | Сделано для этой карты |
| [result/members/2025-12-20_EropKol_thing.jpg](result/members/2025-12-20_EropKol_thing.jpg) | Первый след | Оригинал: EropKol, [20 декабря 2025](https://discord.com/channels/460626942190813184/463106924708233216/1452027356330856643) |
| [result/members/2026-04-25_EropKol_letters.png](result/members/2026-04-25_EropKol_letters.png) | Возможные буквы | Оригинал: EropKol, [25 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1497695757216645151) |
| [result/members/2026-04-27_ripecentipede_value1.png](result/members/2026-04-27_ripecentipede_value1.png) | Только единицы | Оригинал: ripecentipede, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498371372592795699) |
| [result/members/2026-04-27_EropKol_part.png](result/members/2026-04-27_EropKol_part.png) | Начало строки | Оригинал: EropKol, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498372050409226280) |
| [result/members/2026-04-27_DarkMatter_line.png](result/members/2026-04-27_DarkMatter_line.png) | Пунктир | Оригинал: DarkMatter, [27 апреля 2026](https://discord.com/channels/460626942190813184/461275582970462209/1498390970788614144) |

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
| [GIMP](https://www.gimp.org/) |  | Для ручного повтора по инструкции. |

</div>

<!-- /links -->
