<div align="center">

# Принтер на Switch и шесть цветов Joy-Con

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В INSIDE на Nintendo Switch принтер передаёт сообщение азбукой Морзе. Следующее сообщение зависит от контроллеров.
Прочитайте записи и узнайте, как принтер подсказывал игрокам, какой контроллер сдвинуть.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=switch-printer-first-string)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа прочитать распечатки

</div>

**Вручную.** Откройте [семь строк](materials/sheets.txt) и [таблицу Морзе](materials/morse.txt). Консоль понадобится только для повторения опыта с контроллерами на шаге 3.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `07-switch-printer` и выполните обе команды.

    python -m pip install Pillow
    python scripts/sheets_to_morse.py

Сравните файлы в `out` с [результатами](result).
Сценарий работает без сети.

<div align="center">

## Что дано

</div>

1 июля 2018 года в сообщении police chief kojima упомянуты чёрные квадраты, а затем серые листы ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054)). В записи **AsinoEsel** указано 108 листов ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467)). В тот же день в чате появилась поправка gareB3AR. Листов было 107 ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277)).

В `sheets.txt` единица означает лист с чёрным квадратом, ноль означает пустой лист. Серые листы после сигнала в запись не входят.

<div align="center">

## По шагам

</div>

### 1. Посчитайте чёрные листы и паузы

1 июля 2018 года в сообщении **Sean** описаны группы чёрных листов и паузы ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392)). Схема показывает первые 15 листов строки `start`.

1. Отметьте каждую группу `000` как границу слов. Оставшиеся пары `00` отделяют буквы.
2. Замените одиночную `1` точкой, а `11` тире. Одиночный `0` разделяет знаки внутри буквы.
3. Разделите `110101101` по одиночным нулям на `11 1 11 1`. Получится `-.-.`. Следующая буква состоит из группы `11`, одного тире.

Сценарий `sheets_to_morse.py` насчитывает в первой строке 56 листов с чёрным квадратом и 51 пустой лист.

<p align="center">
<img src="result/1_runs.png" width="650" alt="Первые четыре знака дают C. Два пустых листа отделяют C от T.">
</p>

### 2. Прочитайте три слова

1 июля 2018 года в чате появились две записи **Sean**. В первой стояли знаки Морзе ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650)), во второй слова `CTRL CON DISCON` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913)). В сообщении gareB3AR упомянуты контроллеры Joy-Con ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930)). Затем от <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** поступило предложение отсоединить их ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136)).

Найдите каждую группу в таблице Морзе и выпишите соответствующую букву. Сохраните три слова из 4, 3 и 6 букв. Сверьте ответ с [выводом сценария](result/morse.txt).

<p align="center">
<img src="result/2_words.png" width="610" alt="Знаки над буквами дают CTRL, CON и DISCON.">
</p>

### 3. Проследите за ответами принтера

6 июля 2018 года в сообщении **Neuralzen** упомянуты белые и чёрные листы среди серых ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155)). Число белых листов после каждого из первых пяти действий росло от одного до пяти ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046)). Следом дважды пришло `R3G1B1` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145)).
В чате сохранился [порядок действий](materials/members/2018-07-06_Neuralzen_order.txt) от Neuralzen ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000)). В сообщениях нет списка всех попыток. На другой Switch опыт повторился у <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163)).

Читайте выделенные стороны слева направо. `R` означает правый контроллер, `L` означает левый. Стрелка отмечает начало нового сигнала.

1. Дождитесь у принтера конца первого сигнала и возвращения серых листов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008)).
2. Для каждого действия нажмите кнопку отсоединения. Сдвиньте выделенный контроллер до половины и верните на место ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096)).
3. Выполните `R R L R L L`. Если во время этих действий выйдет чёрный лист, начните последовательность заново ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699)).

Сценарий берёт порядок из сообщения Neuralzen. По 107 листам он определяет только слова.

<p align="center">
<img src="result/3_order.png" width="670" alt="Выделены стороны R R L R L L. Перед новым кодом выходит от одного до пяти белых листов.">
</p>

### 4. Сопоставьте шесть сигналов с цветами

6 июля 2018 года в чате появилась версия <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE**. Знаки `R G B` могли означать красный, зелёный и синий ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571)). В ответе **Neuralzen** на вопрос <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright** о цвете контроллеров ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435)) указано, что оба красные ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536)). Позже в сообщении Neuralzen появилась связь между кодом и цветом ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156)).
В сообщении <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** предложена программа для смены цвета в памяти контроллера ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224)). Затем появилась [таблица шести кодов](materials/members/2018-07-06_mechler_colours.txt) от <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776)). В сообщении без подписи уточнили, что жёлтый цвет задали программой ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864)).

Прочитайте оставшиеся строки `sheets.txt` по шагам 1 и 2. В каждой строке записан код одного контроллера. Для `blue` группы `.-. ..---` дают `R2`. Сверьте остальные четыре знака со схемой.

Сценарий сверяет шесть кодов с таблицей mechler. На схеме каждое значение RGB увеличено в 38 раз, чтобы различить цвета.

<p align="center">
<img src="result/4_colours.png" width="690" alt="Над кодами видны синий, красный, серый, розовый, зелёный и жёлтый цвета.">
</p>

<div align="center">

## Что не сработало

</div>

1 июля 2018 года в опыте gareB3AR смена даты и времени не изменила первый сигнал ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793)). По сообщению без подписи сайт дал обычный ответ на `CTRL CON DISCON` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197)).
В копии списка с Pastebin у `red` нет листа номер 57. Здесь все 68 листов совпадают с первым кодом в сообщении <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** от 6 июля ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211)).

<div align="center">

## Поздние проверки

</div>

7 июля 2018 года у hofstee пара розового и зелёного контроллеров дала `R5G1B5 R1G4B1` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338)). В сводке без подписи шесть кодов связали с появлением новых страниц состояния ([Discord](https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777)).
14 апреля 2019 года в таблице <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Rozza** значения RGB записаны шестью цифрами. Для `R2G2B6` это `020206` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528)). 27 сентября 2026 года в сообщении Kira появился тот же порядок `rrlrll` из игры ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530)).

<div align="center">

## Открытые вопросы

</div>

4 июля 2018 года в чате появился вопрос Oakmoss о проводном Pro Controller ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459)). В опыте <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DAD3ANK** 14 апреля 2019 года вышел только первый сигнал ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416)).

6 июля 2018 года в опыте <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TheMysticalBard** фиолетовый дал код розового ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218)). Выбирает ли игра ближайший цвет? Так звучал вопрос <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**mechler** ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161)). В ответе без подписи упомянули, что белый дал серый ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572)). Эти примеры не устанавливают правило для всех цветов.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/sheets.txt](materials/sheets.txt) | Семь записей по одному сигналу в строке | Восстановлено для этой карты, основа: Pitch Bright, TheMysticalBard и mechler, [6 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211) |
| [materials/morse.txt](materials/morse.txt) | Буквы и цифры азбуки Морзе | Сделано для этой карты |
| [materials/members/2018-07-06_Neuralzen_order.txt](materials/members/2018-07-06_Neuralzen_order.txt) | Шесть действий с контроллерами | Оригинал: Neuralzen, [6 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000) |
| [materials/members/2018-07-06_mechler_colours.txt](materials/members/2018-07-06_mechler_colours.txt) | Список шести кодов | Оригинал: mechler, [6 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776) |
| [scripts/sheets_to_morse.py](scripts/sheets_to_morse.py) | Прочитать сигналы Морзе и сверить со списком | Восстановлено для этой карты, основа: Sean, Neuralzen, TheMysticalBard и mechler, [6 июля 2018](https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776) |
| [result/1_runs.png](result/1_runs.png) | Первые 15 листов | Результат `scripts/sheets_to_morse.py` |
| [result/2_words.png](result/2_words.png) | Три слова азбукой Морзе | Результат `scripts/sheets_to_morse.py` |
| [result/3_order.png](result/3_order.png) | Действия и ответы принтера | Результат `scripts/sheets_to_morse.py` |
| [result/4_colours.png](result/4_colours.png) | Шесть цветов и их коды | Результат `scripts/sheets_to_morse.py` |
| [result/morse.txt](result/morse.txt) | Все семь сигналов азбукой Морзе и текстом | Результат `scripts/sheets_to_morse.py` |

</div>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [Проверка на другой Switch](https://youtu.be/qWvlzS_G7Wc) | TheMysticalBard | На записи TheMysticalBard видна повторная проверка порядка. |
| [R3G1B1](https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view) | Neuralzen | На записи Neuralzen виден ответ для красного. |
| [Два синих контроллера](https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view) | Neuralzen | На записи Neuralzen виден ответ для синего. |
| [Joy-Con Toolkit](https://github.com/CTCaer/jc_toolkit) | CTCaer | В сообщении LukeFZ предложена программа для изменения цвета в памяти контроллера. Здесь достаточно сохранённых строк. |
| [INSIDE - PRINTER SECRET](https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit) | AsinoEsel | В разделе 4 общей записи AsinoEsel и других игроков есть строки Switch. |
| [Переводчик азбуки Морзе](https://morsecode.world/international/translator.html) |  | Ссылка на переводчик есть в сообщении thingy. В папке есть таблица букв и цифр. |
| [Строка из 107 листов](https://pastebin.com/Tgk2stMZ) |  | Копия совпадает с первой строкой. Автор не указан. |
| [Другая запись шести строк](https://pastebin.com/Q8cCS6d8) |  | В копии для красного не хватает пустого листа номер 57. Автор не указан. |
| [Game Detectives](https://wiki.gamedetectives.net/index.php?title=Inside_ARG) | Crash, Sean, Layk и Thingy | Группа собрала решения загадок с принтером. Здесь проверить не удалось (HTTP 403). |

</div>

<!-- /links -->
