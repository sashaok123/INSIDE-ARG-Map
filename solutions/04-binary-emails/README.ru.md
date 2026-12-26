<div align="center">

# Два письма из нулей и единиц

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В июне 2018 года игроки получали письма от имени Anthony T. Setrinamairé. Восемь цифр обозначают один знак. Два ответа различаются только последней строкой.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=two-emails-anthony-t-setrinamaire)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте [биты письма](materials/input_bits.txt) и таблицу кодов символов ASCII.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `04-binary-emails` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/binary_to_text.py

Сравните файлы в `out` с [образцами](result). Сценарий читает только местные файлы. Биты второго ответа он восстанавливает из сообщения в чате.

<div align="center">

## Что дано

</div>

4 июня 2018 года в Steam появилось сообщение <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** о кнопке принтера ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956071756)). В тот же день в записи chimera201 появился снимок письма ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956131861)). 6 мая 2022 года в чате появилась копия письма от TranceFormation. Её можно найти в сообщении <img src="../../media/faces/f84354b428b2100c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**otanim** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766)). Из неё здесь остались группы по восемь бит и [снимок принтера](materials/members/2022-05-06_otanim_printer.jpg) без метаданных ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854)).

<div align="center">

## По шагам

</div>

### 1. Прочитайте первую букву

В сообщениях **MASTAN** от 4 июня 2018 года есть текст со снимка ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248)) и ссылки на программу ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053)). Запишите `128 64 32 16 8 4 2 1` над `01100111`. Сложите числа над единицами. Получится 103. В ASCII это строчная g.

<p align="center">
<img src="result/1_byte.png" width="760" alt="Пять единиц в 01100111 дают 103">
</p>

### 2. Прочитайте десять строк

Повторите расчёт для 228 групп. В файле для удобства по 23 группы в строке. Перенесите текст на новую строку только после кодов 13 и 10 подряд. Код 32 означает пробел, 47 означает косую черту, 95 означает подчёркивание. Сверьте [input.txt](result/input.txt) с записью **MASTAN** от 4 июня ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956308450)).

<p align="center">
<img src="result/2_message.png" width="760" alt="В седьмой строке стоит rejected">
</p>

### 3. Сравните последние строки

4 июня в сообщении **MASTAN** есть причина `overload` ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956287955)). 29 июня в чате появились [этот вариант](materials/members/2018-06-29_AsinoEsel_overload.txt) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324)) и `comms handle input` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462320860863397888)) (**AsinoEsel**). Сравните строку 10. Для второго письма сценарий вставит между строками коды 13 и 10. Затем он запишет каждый знак восемью битами.

<p align="center">
<img src="result/3_reasons.png" width="760" alt="Две причины под общим заголовком">
</p>

<div align="center">

## Что не сработало

</div>

При чтении снимка 4 июня 2018 года в записи **MASTAN** пропали буквы. Получилось `gatway` ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=51#c1696048879956198248)). Биты сохранённого письма дают `gateway`.

<div align="center">

## Открытые вопросы

</div>

Могли ли два запроса вызвать `overload`? Это вопрос **AsinoEsel** от 4 июня 2018 года ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956542067)). В записи Mat от 27 августа описано ограничение частых запросов на сайте ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/483566936471371808)). Из неё нельзя установить, как система выбирала ответ в письме. В записи **khbat** от 4 июня упомянут снимок размером 7,3 КБ ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=53#c1696048879956529660)). Здесь сохранилась только маленькая картинка.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/input_bits.txt](materials/input_bits.txt) | 228 групп из сохранённого письма | Восстановлено для этой карты, основа: TranceFormation и otanim, [6 мая 2022](https://discord.com/channels/460626942190813184/461275582970462209/972275240434548766) |
| [materials/members/2018-06-29_AsinoEsel_overload.txt](materials/members/2018-06-29_AsinoEsel_overload.txt) | Десять строк с причиной overload | Оригинал: AsinoEsel, [29 июня 2018](https://discord.com/channels/460626942190813184/461275582970462209/462320792147853324) |
| [materials/members/2022-05-06_otanim_printer.jpg](materials/members/2022-05-06_otanim_printer.jpg) | Изображение принтера размером 29 × 29 | Оригинал: otanim, [6 мая 2022](https://discord.com/channels/460626942190813184/461275582970462209/972271423999606854) |
| [scripts/binary_to_text.py](scripts/binary_to_text.py) | Прочитать ASCII и сверить оба ответа | Восстановлено для этой карты, основа: MASTAN, [4 июня 2018](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=52#c1696048879956349053) |
| [result/1_byte.png](result/1_byte.png) | Пять единиц в 01100111 дают 103 | Результат `scripts/binary_to_text.py` |
| [result/2_message.png](result/2_message.png) | В седьмой строке стоит rejected | Результат `scripts/binary_to_text.py` |
| [result/3_reasons.png](result/3_reasons.png) | Две причины под общим заголовком | Результат `scripts/binary_to_text.py` |
| [result/input.txt](result/input.txt) | Текст сохранённого письма | Результат `scripts/binary_to_text.py` |
| [result/overload_rebuilt.txt](result/overload_rebuilt.txt) | Восстановленные биты для варианта overload | Результат `scripts/binary_to_text.py` |

</div>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [C++ Shell](http://cpp.sh/9uxv3) | MASTAN | Ссылка на программу из записи от 4 июня 2018 года |
| [Ideone](https://ideone.com/WwzyHl) | MASTAN | Ссылка на программу из записи от 4 июня 2018 года |
| [RapidTables](https://www.rapidtables.com/convert/number/binary-to-ascii.html) |  | Проверить значения по таблице ASCII |

</div>

<!-- /links -->
