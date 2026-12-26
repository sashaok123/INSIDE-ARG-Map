<div align="center">

# Как прочитать GLADBLAD на стене

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В INSIDE у подводной лодки проступает еле заметная надпись. Игроки прочитали восемь букв за несколько лет до того, как нашли стену.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=gladblad-hidden-morse-sign-wall)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте [запись знаков](materials/sign.txt). Для чтения хватит пяти букв ниже.

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `02-gladblad-morse-sign` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/morse_sign.py

Сравните файлы в `out` с [образцами](result). Сценарий берёт границы групп из файла. Место надписи он не определяет.

<div align="center">

## Что дано

</div>

8 июля 2016 года в Steam появилась находка **xzs**. На картинке `Sign_SecretMorse` из файлов игры удалось прочитать слово ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)). В записи есть ответ без таблицы букв.

<div align="center">

## По шагам

</div>

### 1. Разделите знаки на группы

28 сентября 2026 года <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** записал группы через пробел ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176)). Перенесите каждую группу в отдельную клетку. Короткая черта означает точку, длинная означает тире. Сценарий насчитает 25 знаков в восьми группах.

<p align="center">
<img src="result/1_groups.png" width="760" alt="Восемь групп из 25 знаков">
</p>

### 2. Запишите под каждой группой букву

Используйте соответствия `--. G`, `.-.. L`, `.- A`, `-.. D`, `-... B`. Читайте слева направо. Последние три группы повторяют группы 2, 3 и 4. Сценарий сверит слово с ответом **xzs** ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)).

<p align="center">
<img src="result/2_letters.png" width="760" alt="Восемь групп дают слово GLADBLAD">
</p>

<div align="center">

## Где увидеть надпись

</div>

25 апреля 2020 года в чате появился вопрос Pickle о месте надписи ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/703402044249342012)). 8 мая 2026 года в записи <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol** описан прыжок у стены возле сферы. До неё добираются на подлодке ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1502324005242409052)).

24 сентября 2026 года в Steam появилась инструкция Fortisq Studio ([Steam](https://steamcommunity.com/app/304430/discussions/0/572675720491528157/#c594068102506991599)). Встаньте на выступ у левой стены. Трижды сойдите с него и вернитесь. После четвёртого входа подождите две минуты. 28 сентября <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Kappa** объяснил, почему надпись проявляется медленно ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176)).

<div align="center">

## Что не сработало

</div>

18 октября 2020 года в чате появилось предложение abho проверить слово на принтере ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/767185947783069707)). Попытка <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ghaith** не удалась ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/767186776456036353)).

<div align="center">

## Открытые вопросы

</div>

Что означает слово? Этот вопрос есть в сообщении **xzs** от 8 июля 2016 года ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/)). 16 июля в ответе Talhante появилась ссылка на сайт художника ([Steam](https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942108152943)). 22 сентября 2026 года в записи pex указано имя Tobias Biehl ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1552070816743825479)). Зачем слово поместили на стену, в переписке не сказано.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/sign.txt](materials/sign.txt) | Восемь групп в записи Kappa | Восстановлено для этой карты, основа: Kappa, [28 сентября 2026](https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176) |
| [scripts/morse_sign.py](scripts/morse_sign.py) | Прочитать знаки Морзе | Восстановлено для этой карты, основа: xzs, [8 июля 2016](https://steamcommunity.com/app/304430/discussions/0/365172547941461181/) |
| [result/1_groups.png](result/1_groups.png) | Восемь групп из 25 знаков | Результат `scripts/morse_sign.py` |
| [result/2_letters.png](result/2_letters.png) | Восемь групп дают слово GLADBLAD | Результат `scripts/morse_sign.py` |
| [result/word.txt](result/word.txt) | Группы знаков и буквы | Результат `scripts/morse_sign.py` |

</div>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [Morse Code World](https://morsecode.world/international/translator.html) |  | Проверить пробелы и восемь букв |

</div>

<!-- /links -->
