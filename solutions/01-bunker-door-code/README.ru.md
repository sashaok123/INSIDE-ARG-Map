<div align="center">

# Код рычага у двери бункера

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В INSIDE под кукурузным полем есть бункер с круглой дверью.
Её открывают рычагом.
Два игрока могут начать с разных движений, и у обоих дверь откроется.
Все 14 движений идут по кругу. Проверить это можно на бумаге.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=how-open-hidden-bunker-hatch)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа проверить код

</div>

**Вручную.** Возьмите лист бумаги и откройте два текстовых файла из `materials`.
Игра понадобится, если захотите услышать звуки или открыть дверь.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `01-bunker-door-code`.

Выполните команды в PowerShell.

    python -m pip install Pillow
    python scripts/tones_to_moves.py

Сравните четыре рисунка и `starts.txt` из `out` с [образцами](result).
Сценарий читает записи участников. Звук из игры он не анализирует.

<div align="center">

## Что дано

</div>

Путь к рычагу описан в руководстве от 12 июля 2017 года (**Gila**) ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=963706434)).
Отключите все 14 сфер, включая большую, и вернитесь на кукурузное поле.
Найдите люк слева на первой прогалине.
Зажмите кнопку захвата и поднимите люк.
Спуститесь по лестнице и пройдите направо к рычагу.

5 июня 2020 года появились две подсказки.
В поле уходит жёлтый провод (Pickle) ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788)).
Над люком шаги звучат как удар по металлу (<img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**aperson1**) ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090)).

<p align="center">
<img src="materials/0_hatch.png" width="1240" alt="Мальчик у открытого люка в кукурузном поле. Слева от мальчика видна тёмная крышка.">
</p>

Мальчик у открытого люка в кукурузном поле. Слева от мальчика видна тёмная крышка. Снимок осветлён.

<div align="center">

## По шагам

</div>

### 1. Запишите 14 движений

29 июня 2016 года под видео появилась запись движений, которые открыли дверь (**ZZZZZZach**) ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R)).
В описании другого видео есть благодарность ZZZZZZach за решение (Brett Makedonski) ([YouTube](https://www.youtube.com/watch?v=v8jTtvgXbMQ)).
В тот же вечер появилась подсказка про магнитофон (**petereggboy**) ([YouTube](https://www.youtube.com/watch?v=zRJ2-tEb89U&lc=Ugg0za2QMR8uoXgCoAEC)).

Прочитайте первую строку [starts.txt](materials/starts.txt) слева направо.
Буква `U` означает движение вверх, `R` вправо, `L` влево.
Сценарий показывает каждое движение стрелкой.

<p align="center">
<img src="result/1_moves.png" width="760" alt="Из 14 движений первые три направлены вверх, а последние три вправо.">
</p>

В игре проверьте, горит ли лампа у двери. Повторите рычагом все 14 движений по стрелкам.
Круглая дверь должна открыться. Условие с лампой есть в руководстве <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** от 7 июля 2016 года ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162)).

<p align="center">
<img src="materials/1_lever.png" width="610" alt="Слева стоит рычаг. Над круглой дверью горит лампа.">
</p>

Для снимка мы вручную включили свет, который появляется после отключения большой сферы. Обе лампы светят втрое ярче обычного.

### 2. Сравните два начала

1 июля 2016 года при сравнении двух кодов выяснилось, что один начинается с середины другого (balbright78) ([YouTube](https://www.youtube.com/watch?v=8JrxAhIRM3k&lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5)).
7 июля в руководстве Steam появилась вторая строка файла (<img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl**) ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162)).
На следующий день в комментарии fqpl прозвучало предположение, что начать можно с любого места ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046)).

1. Запишите `UURLRRRUUURLLL` по кругу по часовой стрелке. Первую `U` поставьте сверху.
2. Прочитайте буквы с 8-й по 14-ю, затем с 1-й по 7-ю.
3. Сравните результат с первой строкой. В обоих случаях получится `UUURLLLUURLRRR`.

<p align="center">
<img src="result/2_starts.png" width="480" alt="На круге из 14 стрелок оранжевым отмечены начала двух записей. У fqpl это место 1, у ZZZZZZach место 8.">
</p>

### 3. Сопоставьте звуки с движениями

11 июля 2016 года в комментарии Ribbit Rocket появилось объяснение. Каждому звуку соответствует одно направление рычага ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058)).
23 июля в сообщении MASTAN упомянуты места возле сфер 5, 12 и 13 ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907)).
Ссылка на альбом есть в сообщении **i_hate_drm** от 23 июля 2016 года ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/)).
В подписи к снимку i_hate_drm есть буквы и стрелки ([Imgur](https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP)).

1. Откройте [tones.txt](materials/tones.txt). Сравните каждую букву со стрелкой под ней.
2. Замените `A` на `R`, `C` на `U`, а `F` на `L`.
3. Прочитайте круг по часовой стрелке с места 5. Получится `RRRUUURLLLUURL`.

<p align="center">
<img src="result/3_tones.png" width="760" alt="Под буквами стоят стрелки. Букве A соответствует движение вправо, C вверх, F влево.">
</p>

Сценарий сверяет буквы со стрелками и выводит [все 14 вариантов](result/starts.txt).
11 апреля 2017 года в комментарии Barking Sands описан полный круг ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631)).
23 октября 2022 года в Steam появился способ подобрать код на слух (Ghost Walker) ([Steam](https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/)).
Запомните три звука у рычага, затем запишите один повтор у магнитофона.
В руководстве <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**fqpl** указан магнитофон у подножия лестницы в главе 16.

<div align="center">

## Почему дверь открылась на попытке 22

</div>

Этот опыт 2023 года объясняет результат одной проверки. Чтобы открыть дверь, достаточно 14 движений из шага 1.

15 октября 2023 года в чате появился [список из 81 варианта](materials/members/2023-10-15_BHKR_combos.txt) с изменениями на местах 2, 4, 11 и 12 (<img src="../../media/faces/05269d99dfd0cd8c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**BHKR**) ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091)).
У <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Raezores** дверь открылась во время попытки 22 ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915)).
В опыте <img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**grky** попытки 21 и 22 шли подряд ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992)).

1. Возьмите последние три движения попытки 21, `LLL`.
2. Допишите первые одиннадцать движений попытки 22, `UURLRRRUUUR`.
3. Найдите `LLLUURLRRRUUUR` под номером 12 в [списке grky](materials/members/2023-10-15_grky_orig_combos.txt) ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202)).

<p align="center">
<img src="result/4_overlap.png" width="760" alt="Три движения из конца строки 21 и одиннадцать из начала строки 22 образуют полный код.">
</p>

В двух строках можно 15 способами выбрать 14 движений подряд.
Сценарий нашёл одно совпадение. Оно начинается с движения 12.
22 октября 2023 года у Raezores сработали ещё восемь вариантов ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386)).
Все восемь уже были в списке grky ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608)).
12 ноября 2023 года в сообщении Penta появилась проверка кода рычага из игры ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545)).
12 апреля 2026 года в файлах игры нашлись четыре звуковые подсказки с кодом (<img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**EropKol**) ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745)).

<div align="center">

## Что не сработало

</div>

- 29 июня 2016 года попытки открыть дверь по точкам на заднем плане не дали результата (**ZZZZZZach**) ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC)).
- В списке нет кода из строки 22. Для совпадения нужен конец строки 21 (<img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**grky**) ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992)).
- 22 октября 2023 года в чате появился сценарий для поиска других кодов (**BigDusty**) ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112)). 29 октября в сообщении <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**DarkMatter** нашлось объяснение пропусков. При проверке списка его конец не соединяли с началом ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324)).

В [tools/members](tools/members) лежат тексты программ для поиска других кодов.
Откройте их только для чтения. Сценарии AutoHotkey могут отправлять нажатия клавиш в другие окна ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332)).
Длинный список 5B ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107)) и отдельные части списка ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284)) доступны в сообщениях.

<div align="center">

## Открытые вопросы

</div>

Как первый игрок нашёл код? Такой вопрос появился в чате 28 октября 2018 года (s o u p) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384)).
В ответе за тот же день каждому положению рычага соответствует свой звук ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120)).
5 января 2024 года NervXT описывает те же звуки у рычага и на магнитофоне в главе 16 ([Steam](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215)).
В комментарии **ZZZZZZach** от 29 июня 2016 года есть движения ([YouTube](https://www.youtube.com/watch?v=m-faFj_rW8Y&lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R)). Как удалось их найти, в нём не сказано.

Кому удалось найти концовку без руководства? Этот вопрос появился 5 июня 2020 года (Atom) ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711)).
11 июня 2020 года в чате появился ответ <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Pitch Bright**. Удалось пройти самостоятельно ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547)).
В сохранённых сообщениях нет имени игрока, который первым открыл люк.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (34)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/0_hatch.png](materials/0_hatch.png) | Открытый люк в кукурузном поле | Оригинал: Gila, [12 июля 2017](https://steamcommunity.com/sharedfiles/filedetails/?id=963706434) |
| [materials/1_lever.png](materials/1_lever.png) | Рычаг и лампа у круглой двери | Сделано для этой карты, 26 декабря 2026 |
| [materials/starts.txt](materials/starts.txt) | Две записи движений буквами U, R и L | Восстановлено для этой карты, основа: ZZZZZZach и fqpl, [7 июля 2016](https://steamcommunity.com/sharedfiles/filedetails/?id=719831162) |
| [materials/tones.txt](materials/tones.txt) | Буквы и стрелки из подписи i_hate_drm о звуках у сфер 5, 12 и 13 | Восстановлено для этой карты, основа: i_hate_drm, [23 июля 2016](https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP) |
| [materials/members/2023-10-15_BHKR_combos.txt](materials/members/2023-10-15_BHKR_combos.txt) | 81 попытка с изменениями на четырёх местах | Оригинал: BHKR, [15 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091) |
| [materials/members/2023-10-15_grky_orig_combos.txt](materials/members/2023-10-15_grky_orig_combos.txt) | Все 14 начал | Оригинал: grky, [15 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202) |
| [scripts/tones_to_moves.py](scripts/tones_to_moves.py) | Перевести буквы в движения и проверить две попытки | Восстановлено для этой карты, основа: i_hate_drm, BHKR и grky, [15 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992) |
| [result/1_moves.png](result/1_moves.png) | 14 движений из комментария с ответом | Результат `scripts/tones_to_moves.py` |
| [result/2_starts.png](result/2_starts.png) | Два начала на одном круге | Результат `scripts/tones_to_moves.py` |
| [result/3_tones.png](result/3_tones.png) | Движение рычага для каждой буквы | Результат `scripts/tones_to_moves.py` |
| [result/4_overlap.png](result/4_overlap.png) | Код на стыке попыток 21 и 22 | Результат `scripts/tones_to_moves.py` |
| [result/starts.txt](result/starts.txt) | 14 вариантов в порядке grky | Результат `scripts/tones_to_moves.py` |
| [tools/members/2023-10-22_BigDusty_sequence.py.txt](tools/members/2023-10-22_BigDusty_sequence.py.txt) | Текст программы на Python для поиска других кодов | Оригинал: BigDusty, [22 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112) |
| [tools/members/2023-10-22_BigDusty_first.ahk.txt](tools/members/2023-10-22_BigDusty_first.ahk.txt) | Первый сценарий AutoHotkey в виде текста | Оригинал: BigDusty, [22 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811) |
| [tools/members/2023-10-26_BigDusty_5B.ahk.txt](tools/members/2023-10-26_BigDusty_5B.ahk.txt) | Текст сценария AutoHotkey для 5B.txt | Оригинал: BigDusty, [26 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107) |
| [tools/members/2023-10-26_BigDusty_test.ahk.txt](tools/members/2023-10-26_BigDusty_test.ahk.txt) | Текст сценария AutoHotkey для test.txt | Оригинал: BigDusty, [26 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510) |
| [materials/members/2023-10-26_BigDusty_test.txt](materials/members/2023-10-26_BigDusty_test.txt) | Пробные движения для поиска других кодов | Оригинал: BigDusty, [26 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510) |
| [materials/members/2023-10-28_BigDusty_test.txt](materials/members/2023-10-28_BigDusty_test.txt) | Пробные движения для поиска других кодов | Оригинал: BigDusty, [28 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756) |
| `BigDusty_Inside_N` (1-13, 17-18)<br>[1](tools/members/2023-10-28_BigDusty_Inside_1.ahk.txt) [2](tools/members/2023-10-28_BigDusty_Inside_2.ahk.txt) [3](tools/members/2023-10-28_BigDusty_Inside_3.ahk.txt) [4](tools/members/2023-10-28_BigDusty_Inside_4.ahk.txt) [5](tools/members/2023-10-28_BigDusty_Inside_5.ahk.txt) [6](tools/members/2023-10-28_BigDusty_Inside_6.ahk.txt) [7](tools/members/2023-10-28_BigDusty_Inside_7.ahk.txt) [8](tools/members/2023-10-28_BigDusty_Inside_8.ahk.txt) [9](tools/members/2023-10-28_BigDusty_Inside_9.ahk.txt) [10](tools/members/2023-10-28_BigDusty_Inside_10.ahk.txt) [11](tools/members/2023-11-07_BigDusty_Inside_11.ahk.txt) [12](tools/members/2023-11-07_BigDusty_Inside_12.ahk.txt) [13](tools/members/2023-11-07_BigDusty_Inside_13.ahk.txt) [17](tools/members/2023-11-07_BigDusty_Inside_17.ahk.txt) [18](tools/members/2023-11-07_BigDusty_Inside_18.ahk.txt) | Тексты AutoHotkey для пронумерованных частей | BigDusty, [28 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399), [7 ноября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393) |
| [tools/members/2023-10-29_DarkMatter_missing.txt](tools/members/2023-10-29_DarkMatter_missing.txt) | Код Wolfram со снимка без пути на компьютере участника | Восстановлено для этой карты, основа: DarkMatter, [29 октября 2023](https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767) |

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
| [AutoHotkey](https://www.autohotkey.com/) |  | Для поиска других кодов (BigDusty) |
| [Mathematica](https://www.wolfram.com/mathematica/) |  | Сравнение списков на Wolfram Language (DarkMatter) |

</div>

<!-- /links -->
