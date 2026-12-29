<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Код рычага у двери бункера

</div>

<p align="center"><b>В INSIDE под кукурузным полем есть бункер с круглой дверью.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/controller.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Её открывают рычагом.</b><br>
Два игрока могут начать с разных движений, и у обоих дверь откроется.<br>
Все 14 движений идут по кругу.<br>
Проверить это можно на бумаге.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=how-open-hidden-bunker-hatch"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Два способа проверить код

</div>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/pen.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Вручную.</b><br>
Возьмите лист бумаги и откройте два текстовых файла из <code>materials</code>.<br>
Игра понадобится, если захотите услышать звуки или открыть дверь.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>С помощью Python 3 и Pillow.</b><br>
Откройте PowerShell в папке <code>01-bunker-door-code</code>.<br>
Выполните команды в PowerShell.</td></tr>
</table>

<p align="center"><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```powershell
python -m pip install Pillow
python scripts/tones_to_moves.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Совет</b><br>
Сравните четыре рисунка и <code>starts.txt</code> из <code>out</code> с образцами.<br>
Сценарий читает записи участников.<br>
Звук из игры он не анализирует.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Steam, 12 июля 2017, Gila"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="Gila"></picture>&nbsp;<b>Gila</b> &nbsp;<sub>12 июля 2017</sub><br>
Путь к рычагу описан в руководстве от 12 июля 2017 года (<b>Gila</b>).</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/game.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Отключите все 14 сфер, включая большую, и вернитесь на кукурузное поле.</b><br>
Найдите люк слева на первой прогалине.<br>
Зажмите кнопку захвата и поднимите люк.<br>
Спуститесь по лестнице и пройдите направо к рычагу.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718516501287796788"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июня 2020, Pickle"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="Pickle"></picture>&nbsp;<b>Pickle</b> &nbsp;<sub>5 июня 2020</sub><br>
5 июня 2020 года появились две подсказки.<br>
В поле уходит жёлтый провод (Pickle).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718546563747545090"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июня 2020, aperson1"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/5dcaf663ebaca40a.avif" width="24" align="absmiddle" alt="aperson1"></picture>&nbsp;<b>aperson1</b> &nbsp;<sub>5 июня 2020</sub><br>
Над люком шаги звучат как удар по металлу (aperson1).</td></tr>
</table>

<p align="center">
<picture><img src="materials/0_hatch.png" width="1240" alt="Мальчик у открытого люка в кукурузном поле. Слева от мальчика видна тёмная крышка."></picture>
</p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/location.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Мальчик у открытого люка в кукурузном поле.</b><br>
Слева от мальчика видна тёмная крышка.<br>
Снимок осветлён.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Запишите 14 движений</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, ZZZZZZach"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29 июня 2016</sub><br>
29 июня 2016 года под видео появилась запись движений, которые открыли дверь (<b>ZZZZZZach</b>).</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=v8jTtvgXbMQ"><img src="../../.github/readme/links/link-inline-video-ru.avif" height="28" alt="Ролик · YouTube, 29 июня 2016, Brett Makedonski"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-brett_makedonski.avif" width="24" align="absmiddle" alt="Brett Makedonski"></picture>&nbsp;<b>Brett Makedonski</b> &nbsp;<sub>29 июня 2016</sub><br>
В описании другого видео есть благодарность ZZZZZZach за решение (Brett Makedonski).</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=zRJ2-tEb89U&amp;lc=Ugg0za2QMR8uoXgCoAEC"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, petereggboy"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-petereggboy.avif" width="24" align="absmiddle" alt="petereggboy"></picture>&nbsp;<b>petereggboy</b> &nbsp;<sub>29 июня 2016</sub><br>
В тот же вечер появилась подсказка про магнитофон (<b>petereggboy</b>).</td></tr>
<tr><td align="center" valign="middle"><a href="materials/starts.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · starts.txt · materials/starts.txt"></a></td><td colspan="2" valign="middle"><b>Прочитайте первую строку <code>starts.txt</code> слева направо.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/arrow.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Буква <code>U</code> означает движение вверх, <code>R</code> вправо, <code>L</code> влево.</b><br>
Сценарий показывает каждое движение стрелкой.</td></tr>
</table>

<p align="center">
<picture><img src="result/1_moves.png" width="760" alt="Из 14 движений первые три направлены вверх, а последние три вправо."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Steam, 7 июля 2016, fqpl"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7 июля 2016</sub><br>
В игре вытащите вилку из большой сферы.<br>
Повторите рычагом все 14 движений по стрелкам.<br>
Круглая дверь должна открыться.<br>
Условие с лампой есть в руководстве fqpl от 7 июля 2016 года.</td></tr>
</table>

<p align="center">
<picture><img src="../../.github/readme/solutions/step-01.avif" width="610" alt="Слева стоит рычаг. Над круглой дверью горит лампа."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/camera.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Свет добавлен.</b>
</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Сравните два начала</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=8JrxAhIRM3k&amp;lc=Ugik2DlJB2LzHXgCoAEC.8FlrnzXLDzU8Fo0fkomWu5"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 1 июля 2016, balbright78"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-balbright78.avif" width="24" align="absmiddle" alt="balbright78"></picture>&nbsp;<b>balbright78</b> &nbsp;<sub>1 июля 2016</sub><br>
1 июля 2016 года при сравнении двух кодов выяснилось, что один начинается с середины другого (balbright78).</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Steam, 7 июля 2016, fqpl"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7 июля 2016</sub><br>
7 июля в руководстве Steam появилась вторая строка файла (fqpl).</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417008722124046"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · Steam, 8 июля 2016, fqpl"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>8 июля 2016</sub><br>
На следующий день в комментарии fqpl прозвучало предположение, что начать можно с любого места.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Запишите <code>UURLRRRUUURLLL</code> по кругу по часовой стрелке.</b><br>
Первую <code>U</code> поставьте сверху.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Прочитайте буквы с 8-й по 14-ю, затем с 1-й по 7-ю.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Сравните результат с первой строкой.</b><br>
В обоих случаях получится <code>UUURLLLUURLRRR</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/2_starts.png" width="480" alt="На круге из 14 стрелок оранжевым отмечены начала двух записей. У fqpl это место 1, у ZZZZZZach место 8."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Сопоставьте звуки с движениями</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_358417461601864058"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · Steam, 11 июля 2016, Ribbit Rocket"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/52.svg" width="24" align="absmiddle" alt="Ribbit Rocket"></picture>&nbsp;<b>Ribbit Rocket</b> &nbsp;<sub>11 июля 2016</sub><br>
11 июля 2016 года в комментарии Ribbit Rocket появилось объяснение.<br>
Каждому звуку соответствует одно направление рычага.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/#c359543951720873907"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 23 июля 2016, MASTAN"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-mastan.avif" width="24" align="absmiddle" alt="MASTAN"></picture>&nbsp;<b>MASTAN</b> &nbsp;<sub>23 июля 2016</sub><br>
23 июля в сообщении MASTAN упомянуты места возле сфер 5, 12 и 13.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 23 июля 2016, i_hate_drm"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-i_hate_drm.avif" width="24" align="absmiddle" alt="i_hate_drm"></picture>&nbsp;<b>i&#95;hate&#95;drm</b> &nbsp;<sub>23 июля 2016</sub><br>
Ссылка на альбом есть в сообщении <b>i_hate_drm</b> от 23 июля 2016 года.</td></tr>
<tr><td align="center" valign="middle"><a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-inline-archive-ru.avif" height="28" alt="Архив · Steam, 23 июля 2016, i_hate_drm · Imgur"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/49.svg" width="24" align="absmiddle" alt="i_hate_drm · Imgur"></picture>&nbsp;<b>i&#95;hate&#95;drm · Imgur</b> &nbsp;<sub>23 июля 2016</sub><br>
В подписи к снимку i_hate_drm есть буквы и стрелки.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/tones.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · tones.txt · materials/tones.txt"></a></td><td colspan="2" valign="middle" align="center"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<b>Откройте <code>tones.txt</code>.</b><br>
Сравните каждую букву со стрелкой под ней.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Замените <code>A</code> на <code>R</code>, <code>C</code> на <code>U</code>, а <code>F</code> на <code>L</code>.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Прочитайте круг по часовой стрелке с места 5.</b><br>
Получится <code>RRRUUURLLLUURL</code>.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_tones.png" width="760" alt="Под буквами стоят стрелки. Букве A соответствует движение вправо, C вверх, F влево."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="result/starts.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · все 14 вариантов · result/starts.txt"></a></td><td width="880" colspan="2" valign="middle"><b>Сценарий сверяет буквы со стрелками и выводит все 14 вариантов.</b><br>
<code>starts.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=722870367#comment_133261907143049631"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · Steam, 11 апреля 2017, Barking Sands"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/42.svg" width="24" align="absmiddle" alt="Barking Sands"></picture>&nbsp;<b>Barking Sands</b> &nbsp;<sub>11 апреля 2017</sub><br>
11 апреля 2017 года в комментарии Barking Sands описан полный круг.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/app/304430/discussions/0/3494256256413451650/"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 23 октября 2022, Ghost Walker"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-ghost_walker.avif" width="24" align="absmiddle" alt="Ghost Walker"></picture>&nbsp;<b>Ghost Walker</b> &nbsp;<sub>23 октября 2022</sub><br>
23 октября 2022 года в Steam появился способ подобрать код на слух (Ghost Walker).</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/audio.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Запомните три звука у рычага, затем запишите один повтор у магнитофона.</b><br>
В руководстве <picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> указан магнитофон у подножия лестницы в главе 16.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Почему дверь открылась на попытке 22

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/review.svg" width="44" alt=""></picture></td><td width="880" colspan="2" valign="middle"><b>Этот опыт 2023 года объясняет результат одной проверки.</b><br>
Чтобы открыть дверь, достаточно 14 движений из шага 1.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · список из 81 варианта · materials/members/2023-10-15_BHKR_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, BHKR"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/05269d99dfd0cd8c.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>15 октября 2023</sub><br>
15 октября 2023 года в чате появился список из 81 варианта с изменениями на местах 2, 4, 11 и 12 (BHKR).<br>
<code>2023-10-15_BHKR_​combos.txt</code></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163151729198628915"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, Raezores"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/873834502e184dbb.avif" width="24" align="absmiddle" alt="Raezores"></picture>&nbsp;<b>Raezores</b> &nbsp;<sub>15 октября 2023</sub><br>
У Raezores дверь открылась во время попытки 22.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 октября 2023</sub><br>
В опыте grky попытки 21 и 22 шли подряд.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Возьмите последние три движения попытки 21, <code>LLL</code>.</b></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Допишите первые одиннадцать движений попытки 22, <code>UURLRRRUUUR</code>.</b></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · списке grky · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 октября 2023</sub><br>
Найдите <code>LLLUURLRRRUUUR</code> под номером 12 в списке grky.<br>
<code>2023-10-15_grky_​orig_combos.txt</code></td></tr>
</table>

<p align="center">
<picture><img src="result/4_overlap.png" width="760" alt="Три движения из конца строки 21 и одиннадцать из начала строки 22 образуют полный код."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165628808859234386"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, Raezores"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../media/faces/873834502e184dbb.avif" width="24" align="absmiddle" alt="Raezores"></picture>&nbsp;<b>Raezores</b> &nbsp;<sub>22 октября 2023</sub><br>
В двух строках можно 15 способами выбрать 14 движений подряд.<br>
Сценарий нашёл одно совпадение.<br>
Оно начинается с движения 12.<br>
22 октября 2023 года у Raezores сработали ещё восемь вариантов.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165631107434303608"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>22 октября 2023</sub><br>
Все восемь уже были в списке grky.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1173355904180158545"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 12 ноября 2023, Penta"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-penta.avif" width="24" align="absmiddle" alt="Penta"></picture>&nbsp;<b>Penta</b> &nbsp;<sub>12 ноября 2023</sub><br>
12 ноября 2023 года в сообщении Penta появилась проверка кода рычага из игры.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/1492984749491359745"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 12 апреля 2026, EropKol"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4d9bb52582b5b43a.avif" width="24" align="absmiddle" alt="EropKol"></picture>&nbsp;<b>EropKol</b> &nbsp;<sub>12 апреля 2026</sub><br>
12 апреля 2026 года в файлах игры нашлись четыре звуковые подсказки с кодом (EropKol).</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, ZZZZZZach"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29 июня 2016</sub><br>
29 июня 2016 года попытки открыть дверь по точкам на заднем плане не дали результата (<b>ZZZZZZach</b>).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 октября 2023</sub><br>
В списке нет кода из строки 22.<br>
Для совпадения нужен конец строки 21 (grky).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1168242306160267324"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 29 октября 2023, DarkMatter"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 октября 2023</sub><br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>29 октября 2023</sub><br>
22 октября 2023 года в чате появился сценарий для поиска других кодов (<b>BigDusty</b>).<br>
29 октября в сообщении DarkMatter нашлось объяснение пропусков.<br>
При проверке списка его конец не соединяли с началом.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468006642614332"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 октября 2023</sub><br>
В tools/members лежат тексты программ для поиска других кодов.<br>
Откройте их только для чтения.<br>
Сценарии AutoHotkey могут отправлять нажатия клавиш в другие окна.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274770193588284"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 ноября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 октября 2023</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>7 ноября 2023</sub><br>
Длинный список 5B и отдельные части списка доступны в сообщениях.</td></tr>
</table>

<p align="center"><a href="tools/members"><img src="../../.github/readme/links/jump-tools-ru.avif" width="449" alt="Программы игроков"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/506002888284176384"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2018, s o u p"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/53.svg" width="24" align="absmiddle" alt="s o u p"></picture>&nbsp;<b>s o u p</b> &nbsp;<sub>28 октября 2018</sub><br>
Как первый игрок нашёл код?<br>
Такой вопрос появился в чате 28 октября 2018 года (s o u p).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/506022185983279120"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>28 октября 2018</sub><br>
В ответе за тот же день каждому положению рычага соответствует свой звук.</td></tr>
<tr><td align="center" valign="middle"><a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162#comment_4035854109131657215"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · Steam, 5 января 2024, NervXT"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4e.svg" width="24" align="absmiddle" alt="NervXT"></picture>&nbsp;<b>NervXT</b> &nbsp;<sub>5 января 2024</sub><br>
5 января 2024 года NervXT описывает те же звуки у рычага и на магнитофоне в главе 16.</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.youtube.com/watch?v=m-faFj_rW8Y&amp;lc=UggiPL-9-QQF03gCoAEC.8FiCO93OmmC8FiFLAbdt0R"><img src="../../.github/readme/links/link-inline-youtube-ru.avif" height="28" alt="Комментарий · YouTube, 29 июня 2016, ZZZZZZach"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-youtube-zzzzzzach.avif" width="24" align="absmiddle" alt="ZZZZZZach"></picture>&nbsp;<b>ZZZZZZach</b> &nbsp;<sub>29 июня 2016</sub><br>
В комментарии <b>ZZZZZZach</b> от 29 июня 2016 года есть движения.<br>
Как удалось их найти, в нём не сказано.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/718567002389872711"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 5 июня 2020, Atom"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-steam-atom.avif" width="24" align="absmiddle" alt="Atom"></picture>&nbsp;<b>Atom</b> &nbsp;<sub>5 июня 2020</sub><br>
Кому удалось найти концовку без руководства?<br>
Этот вопрос появился 5 июня 2020 года (Atom).</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/460626942190813186/720633752543297547"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 11 июня 2020, Pitch Bright"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>11 июня 2020</sub><br>
11 июня 2020 года в чате появился ответ Pitch Bright.<br>
Удалось пройти самостоятельно.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/question.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В сохранённых сообщениях нет имени игрока, который первым открыл люк.</b></td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-bunker-1.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (34)</b></summary>

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/0_hatch.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/0_hatch.png"></a><br>
<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=963706434"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Steam, 12 июля 2017, Gila"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/0_hatch.​png</code></b><br>
Открытый люк в кукурузном поле<br>
Оригинал · <picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="Gila"></picture>&nbsp;<b>Gila</b> &nbsp;<sub>12 июля 2017</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/1_lever.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · materials/1_lever.png"></a></td><td colspan="2" valign="middle"><b><code>materials/1_lever.​png</code></b><br>
Рычаг и лампа у круглой двери<br>
Сделано для этой карты, 26 декабря 2026</td></tr>
<tr><td align="center" valign="middle"><a href="materials/starts.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/starts.txt"></a><br>
<a href="https://steamcommunity.com/sharedfiles/filedetails/?id=719831162"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Steam, 7 июля 2016, fqpl"></a></td><td colspan="2" valign="middle"><b><code>materials/starts.​txt</code></b><br>
Две записи движений буквами U, R и L<br>
Восстановлено для этой карты, основа: ZZZZZZach и fqpl<br>
<picture><img src="../../media/faces/041ef3782e78a499.avif" width="24" align="absmiddle" alt="fqpl"></picture>&nbsp;<b>fqpl</b> &nbsp;<sub>7 июля 2016</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/tones.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/tones.txt"></a><br>
<a href="https://web.archive.org/web/20180604213403/https://imgur.com/a/TnMsM#O4R1weP"><img src="../../.github/readme/links/link-inline-archive-ru.avif" height="28" alt="Архив · Steam, 23 июля 2016, i_hate_drm · Imgur"></a></td><td colspan="2" valign="middle"><b><code>materials/tones.txt</code></b><br>
Буквы и стрелки из подписи i_hate_drm о звуках у сфер 5, 12 и 13<br>
Восстановлено для этой карты, основа: i_hate_drm<br>
<picture><img src="../../.github/readme/initials/49.svg" width="24" align="absmiddle" alt="i_hate_drm · Imgur"></picture>&nbsp;<b>i&#95;hate&#95;drm · Imgur</b> &nbsp;<sub>23 июля 2016</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_BHKR_combos.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-15_BHKR_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163142735973335091"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, BHKR"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-15_BHKR_​combos.txt</code></b><br>
81 попытка с изменениями на четырёх местах<br>
Оригинал · <picture><img src="../../media/faces/05269d99dfd0cd8c.avif" width="24" align="absmiddle" alt="BHKR"></picture>&nbsp;<b>BHKR</b> &nbsp;<sub>15 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-15_grky_orig_combos.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-15_grky_orig_combos.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163172168914440202"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-15_grky_​orig_combos.txt</code></b><br>
Все 14 начал<br>
Оригинал · <picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/tones_to_moves.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/tones_to_moves.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1163167475148541992"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 15 октября 2023, grky"></a></td><td colspan="2" valign="middle"><b><code>scripts/tones_to_​moves.py</code></b><br>
Перевести буквы в движения и проверить две попытки<br>
Восстановлено для этой карты, основа: i_hate_drm, BHKR и grky<br>
<picture><img src="../../media/faces/4cf40f63067d3eea.avif" width="24" align="absmiddle" alt="grky"></picture>&nbsp;<b>grky</b> &nbsp;<sub>15 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_moves.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_moves.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_moves.png</code></b><br>
14 движений из комментария с ответом<br>
Результат <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_starts.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_starts.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_starts.png</code></b><br>
Два начала на одном круге<br>
Результат <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_tones.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_tones.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_tones.png</code></b><br>
Движение рычага для каждой буквы<br>
Результат <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_overlap.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/4_overlap.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_overlap.​png</code></b><br>
Код на стыке попыток 21 и 22<br>
Результат <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/starts.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · result/starts.txt"></a></td><td colspan="2" valign="middle"><b><code>result/starts.txt</code></b><br>
14 вариантов в порядке grky<br>
Результат <code>scripts/tones_to_​moves.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-22_BigDusty_sequence.py.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-22_BigDusty_sequence.py.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1165467355292373112"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-22_​BigDusty_sequence.​py.txt</code></b><br>
Текст программы на Python для поиска других кодов<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-22_BigDusty_first.ahk.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-22_BigDusty_first.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1165468098820853811"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 22 октября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-22_​BigDusty_first.​ahk.txt</code></b><br>
Первый сценарий AutoHotkey в виде текста<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>22 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-26_BigDusty_5B.ahk.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-26_BigDusty_5B.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167221182525866107"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-26_​BigDusty_5B.ahk.txt</code></b><br>
Текст сценария AutoHotkey для 5B.txt<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-26_BigDusty_test.ahk.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-26_BigDusty_test.ahk.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-26_​BigDusty_test.ahk.​txt</code></b><br>
Текст сценария AutoHotkey для test.txt<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-26_BigDusty_test.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-26_BigDusty_test.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167229249007124510"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 26 октября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-26_​BigDusty_test.txt</code></b><br>
Пробные движения для поиска других кодов<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>26 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2023-10-28_BigDusty_test.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2023-10-28_BigDusty_test.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167893173415194756"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2023-10-28_​BigDusty_test.txt</code></b><br>
Пробные движения для поиска других кодов<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>28 октября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members"><img src="../../.github/readme/links/link-inline-files-15-ru.avif" height="28" alt="Открыть папку · BigDusty_Inside_N · 15 файлов"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1167896300193333399"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 28 октября 2023, BigDusty"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1171274278063329393"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 ноября 2023, BigDusty"></a></td><td colspan="2" valign="middle"><code>BigDusty_Inside_N</code> (1-13, 17-18)<br>
Тексты AutoHotkey для пронумерованных частей<br>
BigDusty<br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>28 октября 2023</sub><br>
<picture><img src="../../.github/readme/people-discord-bigdusty.avif" width="24" align="absmiddle" alt="BigDusty"></picture>&nbsp;<b>BigDusty</b> &nbsp;<sub>7 ноября 2023</sub></td></tr>
<tr><td align="center" valign="middle"><a href="tools/members/2023-10-29_DarkMatter_missing.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · tools/members/2023-10-29_DarkMatter_missing.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/463106924708233216/1168241468075421767"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 29 октября 2023, DarkMatter"></a></td><td colspan="2" valign="middle"><b><code>tools/members/​2023-10-29_​DarkMatter_​missing.txt</code></b><br>
Код Wolfram со снимка без пути на компьютере участника<br>
Восстановлено для этой карты, основа: DarkMatter<br>
<picture><img src="../../media/faces/ed6235fbab268f3c.avif" width="24" align="absmiddle" alt="DarkMatter"></picture>&nbsp;<b>DarkMatter</b> &nbsp;<sub>29 октября 2023</sub></td></tr>
</table>

</details>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-bunker-2.svg" width="100%" alt=""></picture>

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Ссылка</th><th colspan="2" valign="middle">Автор · Что это</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://www.autohotkey.com/"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · AutoHotkey"></a></td><td width="880" colspan="2" valign="middle"><b>AutoHotkey</b><br>
Для поиска других кодов (BigDusty)</td></tr>
<tr><td align="center" valign="middle"><a href="https://www.wolfram.com/mathematica/"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Mathematica"></a></td><td colspan="2" valign="middle"><b>Mathematica</b><br>
Сравнение списков на Wolfram Language (DarkMatter)</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
