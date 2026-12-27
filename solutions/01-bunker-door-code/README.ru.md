<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Код рычага у двери бункера

</div>

В INSIDE под кукурузным полем есть бункер с круглой дверью.
Её открывают рычагом.
Два игрока могут начать с разных движений, и у обоих дверь откроется.
Все 14 движений идут по кругу. Проверить это можно на бумаге.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=how-open-hidden-bunker-hatch"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Два способа проверить код

</div>

**Вручную.** Возьмите лист бумаги и откройте два текстовых файла из `materials`.
Игра понадобится, если захотите услышать звуки или открыть дверь.

**С помощью Python 3 и Pillow.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

Откройте PowerShell в папке `01-bunker-door-code`.

Выполните команды в PowerShell.

    python -m pip install Pillow
    python scripts/tones_to_moves.py

Сравните четыре рисунка и `starts.txt` из `out` с образцами.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a><br>
Сценарий читает записи участников. Звук из игры он не анализирует.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

Путь к рычагу описан в руководстве от 12 июля 2017 года (**Gila**).<br>12 июля 2017, Gila <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Steam, 12 июля 2017, Gila"></a><br>
Отключите все 14 сфер, включая большую, и вернитесь на кукурузное поле.
Найдите люк слева на первой прогалине.
Зажмите кнопку захвата и поднимите люк.
Спуститесь по лестнице и пройдите направо к рычагу.

5 июня 2020 года появились две подсказки.
В поле уходит жёлтый провод (Pickle).<br>5 июня 2020, Pickle <a href="https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июня 2020, Pickle"></a><br>
Над люком шаги звучат как удар по металлу (<img src="../../media/faces/5dcaf663ebaca40a.avif" width="20" height="20" align="absmiddle" alt="Аватар aperson1">&nbsp;**aperson1**).<br>5 июня 2020, aperson1 <a href="https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июня 2020, aperson1"></a>

<p align="center">
<img src="materials/0_hatch.png" width="1240" alt="Мальчик у открытого люка в кукурузном поле. Слева от мальчика видна тёмная крышка.">
</p>

Мальчик у открытого люка в кукурузном поле. Слева от мальчика видна тёмная крышка. Снимок осветлён.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Запишите 14 движений

29 июня 2016 года под видео появилась запись движений, которые открыли дверь (**ZZZZZZach**).<br>29 июня 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, ZZZZZZach"></a><br>
В описании другого видео есть благодарность ZZZZZZach за решение (Brett Makedonski).<br>29 июня 2016, Brett Makedonski <a href="https://www.youtube.com/watch?v=v8jTtvgXbMQ"><img src="../../.github/readme/links/link-video-ru.avif" height="28" alt="Ролик · YouTube, 29 июня 2016, Brett Makedonski"></a><br>
В тот же вечер появилась подсказка про магнитофон (**petereggboy**).<br>29 июня 2016, petereggboy <a href="https://www.youtube.com/watch?v=zRJ2-tEb89U&amp;lc=Ugg0za2QMR8uoXgCoAEC"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, petereggboy"></a>

Прочитайте первую строку <code>starts.txt</code> слева направо.<br><code>starts.txt</code> <a href="materials/starts.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · starts.txt · materials/starts.txt"></a><br>
Буква `U` означает движение вверх, `R` вправо, `L` влево.
Сценарий показывает каждое движение стрелкой.

<p align="center">
<img src="result/1_moves.png" width="760" alt="Из 14 движений первые три направлены вверх, а последние три вправо.">
</p>

В игре проверьте, горит ли лампа у двери. Повторите рычагом все 14 движений по стрелкам.
Круглая дверь должна открыться. Условие с лампой есть в руководстве <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Аватар fqpl">&nbsp;**fqpl** от 7 июля 2016 года.<br>7 июля 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Steam, 7 июля 2016, fqpl"></a>

<p align="center">
<a href="materials/1_lever.png"><img src="../../.github/readme/solutions/step-01.avif" width="610" alt="Открыть полный рисунок. Слева стоит рычаг. Над круглой дверью горит лампа."></a>
</p>

Для снимка мы вручную включили свет, который появляется после отключения большой сферы. Обе лампы светят втрое ярче обычного.

### 2. Сравните два начала

1 июля 2016 года при сравнении двух кодов выяснилось, что один начинается с середины другого (balbright78).<br>1 июля 2016, balbright78 <a href="https://www.youtube.com/watch?v=8JrxAhIRM3k&amp;lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 1 июля 2016, balbright78"></a><br>
7 июля в руководстве Steam появилась вторая строка файла (<img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Аватар fqpl">&nbsp;**fqpl**).<br>7 июля 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Steam, 7 июля 2016, fqpl"></a><br>
На следующий день в комментарии fqpl прозвучало предположение, что начать можно с любого места.<br>8 июля 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · Steam, 8 июля 2016, fqpl"></a>

1. Запишите `UURLRRRUUURLLL` по кругу по часовой стрелке. Первую `U` поставьте сверху.
2. Прочитайте буквы с 8-й по 14-ю, затем с 1-й по 7-ю.
3. Сравните результат с первой строкой. В обоих случаях получится `UUURLLLUURLRRR`.

<p align="center">
<img src="result/2_starts.png" width="480" alt="На круге из 14 стрелок оранжевым отмечены начала двух записей. У fqpl это место 1, у ZZZZZZach место 8.">
</p>

### 3. Сопоставьте звуки с движениями

11 июля 2016 года в комментарии Ribbit Rocket появилось объяснение. Каждому звуку соответствует одно направление рычага.<br>11 июля 2016, Ribbit Rocket <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · Steam, 11 июля 2016, Ribbit Rocket"></a><br>
23 июля в сообщении MASTAN упомянуты места возле сфер 5, 12 и 13.<br>23 июля 2016, MASTAN <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 23 июля 2016, MASTAN"></a><br>
Ссылка на альбом есть в сообщении **i_hate_drm** от 23 июля 2016 года.<br>23 июля 2016, i&#95;hate&#95;drm <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 23 июля 2016, i_hate_drm"></a><br>
В подписи к снимку i_hate_drm есть буквы и стрелки.<br>23 июля 2016, i&#95;hate&#95;drm · Imgur <a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-archive-ru.avif" height="28" alt="Архив · Steam, 23 июля 2016, i_hate_drm · Imgur"></a>

1. Откройте <code>tones.txt</code>. Сравните каждую букву со стрелкой под ней.<br><code>tones.txt</code> <a href="materials/tones.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tones.txt · materials/tones.txt"></a>
2. Замените `A` на `R`, `C` на `U`, а `F` на `L`.
3. Прочитайте круг по часовой стрелке с места 5. Получится `RRRUUURLLLUURL`.

<p align="center">
<img src="result/3_tones.png" width="760" alt="Под буквами стоят стрелки. Букве A соответствует движение вправо, C вверх, F влево.">
</p>

Сценарий сверяет буквы со стрелками и выводит все 14 вариантов.<br><code>starts.txt</code> <a href="result/starts.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · все 14 вариантов · result/starts.txt"></a><br>
11 апреля 2017 года в комментарии Barking Sands описан полный круг.<br>11 апреля 2017, Barking Sands <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · Steam, 11 апреля 2017, Barking Sands"></a><br>
23 октября 2022 года в Steam появился способ подобрать код на слух (Ghost Walker).<br>23 октября 2022, Ghost Walker <a href="https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 23 октября 2022, Ghost Walker"></a><br>
Запомните три звука у рычага, затем запишите один повтор у магнитофона.
В руководстве <img src="../../media/faces/041ef3782e78a499.avif" width="20" height="20" align="absmiddle" alt="Аватар fqpl">&nbsp;**fqpl** указан магнитофон у подножия лестницы в главе 16.

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Почему дверь открылась на попытке 22

</div>

Этот опыт 2023 года объясняет результат одной проверки. Чтобы открыть дверь, достаточно 14 движений из шага 1.

15 октября 2023 года в чате появился список из 81 варианта с изменениями на местах 2, 4, 11 и 12 (<img src="../../media/faces/05269d99dfd0cd8c.avif" width="20" height="20" align="absmiddle" alt="Аватар BHKR">&nbsp;**BHKR**).<br>15 октября 2023, BHKR · <code>2023-10-15_<wbr>BHKR_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · список из 81 варианта · materials/members/2023-10-15_BHKR_combos.txt"></a><br>15 октября 2023, BHKR <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, BHKR"></a><br>
У <img src="../../media/faces/873834502e184dbb.avif" width="20" height="20" align="absmiddle" alt="Аватар Raezores">&nbsp;**Raezores** дверь открылась во время попытки 22.<br>15 октября 2023, Raezores <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, Raezores"></a><br>
В опыте <img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="Аватар grky">&nbsp;**grky** попытки 21 и 22 шли подряд.<br>15 октября 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a>

1. Возьмите последние три движения попытки 21, `LLL`.
2. Допишите первые одиннадцать движений попытки 22, `UURLRRRUUUR`.
3. Найдите `LLLUURLRRRUUUR` под номером 12 в списке grky.<br>15 октября 2023, grky · <code>2023-10-15_<wbr>grky_<wbr>orig_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · списке grky · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>15 октября 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a>

<p align="center">
<img src="result/4_overlap.png" width="760" alt="Три движения из конца строки 21 и одиннадцать из начала строки 22 образуют полный код.">
</p>

В двух строках можно 15 способами выбрать 14 движений подряд.
Сценарий нашёл одно совпадение. Оно начинается с движения 12.
22 октября 2023 года у Raezores сработали ещё восемь вариантов.<br>22 октября 2023, Raezores <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, Raezores"></a><br>
Все восемь уже были в списке grky.<br>22 октября 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, grky"></a><br>
12 ноября 2023 года в сообщении Penta появилась проверка кода рычага из игры.<br>12 ноября 2023, Penta <a href="https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 12 ноября 2023, Penta"></a><br>
12 апреля 2026 года в файлах игры нашлись четыре звуковые подсказки с кодом (<img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Аватар EropKol">&nbsp;**EropKol**).<br>12 апреля 2026, EropKol <a href="https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 12 апреля 2026, EropKol"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

- 29 июня 2016 года попытки открыть дверь по точкам на заднем плане не дали результата (**ZZZZZZach**).<br>29 июня 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, ZZZZZZach"></a>
- В списке нет кода из строки 22. Для совпадения нужен конец строки 21 (<img src="../../media/faces/4cf40f63067d3eea.avif" width="20" height="20" align="absmiddle" alt="Аватар grky">&nbsp;**grky**).<br>15 октября 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a>
- 22 октября 2023 года в чате появился сценарий для поиска других кодов (**BigDusty**). 29 октября в сообщении <img src="../../media/faces/ed6235fbab268f3c.avif" width="20" height="20" align="absmiddle" alt="Аватар DarkMatter">&nbsp;**DarkMatter** нашлось объяснение пропусков. При проверке списка его конец не соединяли с началом.<br>22 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a><br>29 октября 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 29 октября 2023, DarkMatter"></a>

В tools/members лежат тексты программ для поиска других кодов.<br><a href="tools/members"><img src="../../.github/readme/links/jump-tools-ru.avif" width="449" alt="Программы игроков"></a><br>
Откройте их только для чтения. Сценарии AutoHotkey могут отправлять нажатия клавиш в другие окна.<br>22 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a><br>
Длинный список 5B и отдельные части списка доступны в сообщениях.<br>26 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a><br>7 ноября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 ноября 2023, BigDusty"></a>

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Как первый игрок нашёл код? Такой вопрос появился в чате 28 октября 2018 года (s o u p).<br>28 октября 2018, s o u p <a href="https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2018, s o u p"></a><br>
В ответе за тот же день каждому положению рычага соответствует свой звук.<br>28 октября 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2018, Сообщение в Discord без имени"></a><br>
5 января 2024 года NervXT описывает те же звуки у рычага и на магнитофоне в главе 16.<br>5 января 2024, NervXT <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · Steam, 5 января 2024, NervXT"></a><br>
В комментарии **ZZZZZZach** от 29 июня 2016 года есть движения. Как удалось их найти, в нём не сказано.<br>29 июня 2016, ZZZZZZach <a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, ZZZZZZach"></a>

Кому удалось найти концовку без руководства? Этот вопрос появился 5 июня 2020 года (Atom).<br>5 июня 2020, Atom <a href="https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июня 2020, Atom"></a><br>
11 июня 2020 года в чате появился ответ <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright**. Удалось пройти самостоятельно.<br>11 июня 2020, Pitch Bright <a href="https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июня 2020, Pitch Bright"></a><br>
В сохранённых сообщениях нет имени игрока, который первым открыл люк.

<img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (34)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>0_<wbr>hatch.png</code> <a href="materials/0_hatch.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/0_hatch.png"></a><br>Открытый люк в кукурузном поле<br>Оригинал · 12 июля 2017, Gila <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Steam, 12 июля 2017, Gila"></a> |
| <code>materials/<wbr>1_<wbr>lever.png</code> <a href="materials/1_lever.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · materials/1_lever.png"></a><br>Рычаг и лампа у круглой двери<br>Сделано для этой карты, 26 декабря 2026 |
| <code>materials/<wbr>starts.txt</code> <a href="materials/starts.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/starts.txt"></a><br>Две записи движений буквами U, R и L<br>Восстановлено для этой карты, основа: ZZZZZZach и fqpl<br>7 июля 2016, fqpl <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Steam, 7 июля 2016, fqpl"></a> |
| <code>materials/<wbr>tones.txt</code> <a href="materials/tones.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/tones.txt"></a><br>Буквы и стрелки из подписи i_hate_drm о звуках у сфер 5, 12 и 13<br>Восстановлено для этой карты, основа: i_hate_drm<br>23 июля 2016, i&#95;hate&#95;drm · Imgur <a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-archive-ru.avif" height="28" alt="Архив · Steam, 23 июля 2016, i_hate_drm · Imgur"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-15_<wbr>BHKR_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-15_BHKR_combos.txt"></a><br>81 попытка с изменениями на четырёх местах<br>Оригинал · 15 октября 2023, BHKR <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, BHKR"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-15_<wbr>grky_<wbr>orig_<wbr>combos.txt</code> <a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>Все 14 начал<br>Оригинал · 15 октября 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a> |
| <code>scripts/<wbr>tones_<wbr>to_<wbr>moves.py</code> <a href="scripts/tones_to_moves.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/tones_to_moves.py"></a><br>Перевести буквы в движения и проверить две попытки<br>Восстановлено для этой карты, основа: i_hate_drm, BHKR и grky<br>15 октября 2023, grky <a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a> |
| <code>result/<wbr>1_<wbr>moves.png</code> <a href="result/1_moves.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_moves.png"></a><br>14 движений из комментария с ответом<br>Результат `scripts/tones_to_moves.py` |
| <code>result/<wbr>2_<wbr>starts.png</code> <a href="result/2_starts.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_starts.png"></a><br>Два начала на одном круге<br>Результат `scripts/tones_to_moves.py` |
| <code>result/<wbr>3_<wbr>tones.png</code> <a href="result/3_tones.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_tones.png"></a><br>Движение рычага для каждой буквы<br>Результат `scripts/tones_to_moves.py` |
| <code>result/<wbr>4_<wbr>overlap.png</code> <a href="result/4_overlap.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_overlap.png"></a><br>Код на стыке попыток 21 и 22<br>Результат `scripts/tones_to_moves.py` |
| <code>result/<wbr>starts.txt</code> <a href="result/starts.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/starts.txt"></a><br>14 вариантов в порядке grky<br>Результат `scripts/tones_to_moves.py` |
| <code>tools/<wbr>members/<wbr>2023-10-22_<wbr>BigDusty_<wbr>sequence.py.txt</code> <a href="tools/members/2023-10-22_BigDusty_sequence.py.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-22_BigDusty_sequence.py.txt"></a><br>Текст программы на Python для поиска других кодов<br>Оригинал · 22 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-22_<wbr>BigDusty_<wbr>first.ahk.txt</code> <a href="tools/members/2023-10-22_BigDusty_first.ahk.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-22_BigDusty_first.ahk.txt"></a><br>Первый сценарий AutoHotkey в виде текста<br>Оригинал · 22 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>5B.ahk.txt</code> <a href="tools/members/2023-10-26_BigDusty_5B.ahk.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-26_BigDusty_5B.ahk.txt"></a><br>Текст сценария AutoHotkey для 5B.txt<br>Оригинал · 26 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>test.ahk.txt</code> <a href="tools/members/2023-10-26_BigDusty_test.ahk.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-26_BigDusty_test.ahk.txt"></a><br>Текст сценария AutoHotkey для test.txt<br>Оригинал · 26 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-26_<wbr>BigDusty_<wbr>test.txt</code> <a href="materials/members/2023-10-26_BigDusty_test.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-26_BigDusty_test.txt"></a><br>Пробные движения для поиска других кодов<br>Оригинал · 26 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a> |
| <code>materials/<wbr>members/<wbr>2023-10-28_<wbr>BigDusty_<wbr>test.txt</code> <a href="materials/members/2023-10-28_BigDusty_test.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-28_BigDusty_test.txt"></a><br>Пробные движения для поиска других кодов<br>Оригинал · 28 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2023, BigDusty"></a> |
| `BigDusty_Inside_N` (1-13, 17-18) <a href="tools/members"><img src="../../.github/readme/links/link-files-15-ru.avif" height="28" alt="Открыть папку · BigDusty_Inside_N · 15 файлов"></a><br>Тексты AutoHotkey для пронумерованных частей<br>BigDusty<br>28 октября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2023, BigDusty"></a><br>7 ноября 2023, BigDusty <a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 ноября 2023, BigDusty"></a> |
| <code>tools/<wbr>members/<wbr>2023-10-29_<wbr>DarkMatter_<wbr>missing.txt</code> <a href="tools/members/2023-10-29_DarkMatter_missing.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-29_DarkMatter_missing.txt"></a><br>Код Wolfram со снимка без пути на компьютере участника<br>Восстановлено для этой карты, основа: DarkMatter<br>29 октября 2023, DarkMatter <a href="https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 29 октября 2023, DarkMatter"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **AutoHotkey** <a href="https://www.autohotkey.com/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · AutoHotkey"></a><br>Для поиска других кодов (BigDusty) |
| **Mathematica** <a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Mathematica"></a><br>Сравнение списков на Wolfram Language (DarkMatter) |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
