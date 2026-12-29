<a id="top"></a>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a>
</p>

<div align="center">

# Принтер на Switch и шесть цветов Joy-Con

</div>

<p align="center"><b>В INSIDE на Nintendo Switch принтер передаёт сообщение азбукой Морзе.</b></p>

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/controller.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Следующее сообщение зависит от контроллеров.</b><br>
Прочитайте записи и узнайте, как принтер подсказывал игрокам, какой контроллер сдвинуть.</td></tr>
</table>

<p align="center"><a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=switch-printer-first-string"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Два способа прочитать распечатки

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · семь строк · materials/sheets.txt"></a><br>
<a href="materials/morse.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · таблицу Морзе · materials/morse.txt"></a></td><td width="880" colspan="2" valign="middle"><b>Вручную.</b><br>
Откройте семь строк и таблицу Морзе.<br>
Консоль понадобится только для повторения опыта с контроллерами на шаге 3.<br>
<code>sheets.txt</code><br>
<code>morse.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/terminal.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>С помощью Python 3 и Pillow.</b><br>
Откройте PowerShell в папке <code>07-switch-printer</code> и выполните обе команды.</td></tr>
</table>

<p align="center"><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a></p>

```powershell
python -m pip install Pillow
python scripts/sheets_to_morse.py
```

<table>
<tr><td width="72" align="center" valign="middle"><picture><img src="../../.github/readme/icons/tip.svg" width="44" alt=""></picture></td><td width="940" colspan="2" valign="middle"><b>Совет</b><br>
Сравните файлы в <code>out</code> с результатами.<br>
Сценарий работает без сети.</td></tr>
</table>

<p align="center"><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a></p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что дано

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, police chief kojima"></a><br>
<a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467"><img src="../../.github/readme/links/link-inline-steam-en.avif" height="28" alt="Обсуждение · Steam, 1 июля 2018, AsinoEsel"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gareB3AR"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/50.svg" width="24" align="absmiddle" alt="police chief kojima"></picture>&nbsp;<b>police chief kojima</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в сообщении police chief kojima упомянуты чёрные квадраты, а затем серые листы.<br>
В записи <b>AsinoEsel</b> указано 108 листов.<br>
В тот же день в чате появилась поправка gareB3AR.<br>
Листов было 107.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>В <code>sheets.txt</code> единица означает лист с чёрным квадратом, ноль означает пустой лист.</b><br>
Серые листы после сигнала в запись не входят.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## По шагам

</div>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td width="880" colspan="2" valign="middle"><b>Посчитайте чёрные листы и паузы</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в сообщении <b>Sean</b> описаны группы чёрных листов и паузы.<br>
Схема показывает первые 15 листов строки <code>start</code>.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture></td><td colspan="2" valign="middle"><b>Отметьте каждую группу <code>000</code> как границу слов.</b><br>
Оставшиеся пары <code>00</code> отделяют буквы.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td colspan="2" valign="middle"><b>Замените одиночную <code>1</code> точкой, а <code>11</code> тире.</b><br>
Одиночный <code>0</code> разделяет знаки внутри буквы.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td colspan="2" valign="middle"><b>Разделите <code>110101101</code> по одиночным нулям на <code>11 1 11 1</code>.</b><br>
Получится <code>-.-.</code>.<br>
Следующая буква состоит из группы <code>11</code>, одного тире.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий <code>sheets_to_morse.py</code> насчитывает в первой строке 56 листов с чёрным квадратом и 51 пустой лист.</b></td></tr>
</table>

<p align="center">
<picture><img src="result/1_runs.png" width="650" alt="Первые четыре знака дают C. Два пустых листа отделяют C от T."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture></td><td width="880" colspan="2" valign="middle"><b>Прочитайте три слова</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gareB3AR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gsBASE"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../media/faces/a8c77a3127784000.avif" width="24" align="absmiddle" alt="gsBASE"></picture>&nbsp;<b>gsBASE</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в чате появились две записи <b>Sean</b>.<br>
В первой стояли знаки Морзе, во второй слова <code>CTRL CON DISCON</code>.<br>
В сообщении gareB3AR упомянуты контроллеры Joy-Con.<br>
Затем от gsBASE поступило предложение отсоединить их.</td></tr>
<tr><td align="center" valign="middle"><a href="result/morse.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · выводом сценария · result/morse.txt"></a></td><td colspan="2" valign="middle"><b>Найдите каждую группу в таблице Морзе и выпишите соответствующую букву.</b><br>
Сохраните три слова из 4, 3 и 6 букв.<br>
Сверьте ответ с выводом сценария.<br>
<code>morse.txt</code></td></tr>
</table>

<p align="center">
<picture><img src="result/2_words.png" width="610" alt="Знаки над буквами дают CTRL, CON и DISCON."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture></td><td width="880" colspan="2" valign="middle"><b>Проследите за ответами принтера</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 июля 2018</sub><br>
6 июля 2018 года в сообщении <b>Neuralzen</b> упомянуты белые и чёрные листы среди серых.<br>
Число белых листов после каждого из первых пяти действий росло от одного до пяти.<br>
Следом дважды пришло <code>R3G1B1</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · порядок действий · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 июля 2018</sub><br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 июля 2018</sub><br>
В чате сохранился порядок действий от Neuralzen.<br>
В сообщениях нет списка всех попыток.<br>
На другой Switch опыт повторился у TheMysticalBard.<br>
<code>2018-07-06_​Neuralzen_order.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/eye.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Читайте выделенные стороны слева направо.</b><br>
<code>R</code> означает правый контроллер, <code>L</code> означает левый.<br>
Стрелка отмечает начало нового сигнала.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-1.svg" width="44" alt="1"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 июля 2018</sub><br>
Дождитесь у принтера конца первого сигнала и возвращения серых листов.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-2.svg" width="44" alt="2"></picture><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 июля 2018</sub><br>
Для каждого действия нажмите кнопку отсоединения.<br>
Сдвиньте выделенный контроллер до половины и верните на место.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../.github/readme/icons/step-3.svg" width="44" alt="3"></picture><br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 июля 2018</sub><br>
Выполните <code>R R L R L L</code>.<br>
Если во время этих действий выйдет чёрный лист, начните последовательность заново.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий берёт порядок из сообщения Neuralzen.</b><br>
По 107 листам он определяет только слова.</td></tr>
</table>

<p align="center">
<picture><img src="result/3_order.png" width="670" alt="Выделены стороны R R L R L L. Перед новым кодом выходит от одного до пяти белых листов."></picture>
</p>

<table>
<tr><td width="132" align="center" valign="middle"><picture><img src="../../.github/readme/icons/step-4.svg" width="44" alt="4"></picture></td><td width="880" colspan="2" valign="middle"><b>Сопоставьте шесть сигналов с цветами</b></td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, gsBASE"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Pitch Bright"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/a8c77a3127784000.avif" width="24" align="absmiddle" alt="gsBASE"></picture>&nbsp;<b>gsBASE</b> &nbsp;<sub>6 июля 2018</sub><br>
<picture><img src="../../media/faces/29114da1bc81723e.avif" width="24" align="absmiddle" alt="Pitch Bright"></picture>&nbsp;<b>Pitch Bright</b> &nbsp;<sub>6 июля 2018</sub><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 июля 2018</sub><br>
6 июля 2018 года в чате появилась версия gsBASE.<br>
Знаки <code>R G B</code> могли означать красный, зелёный и синий.<br>
В ответе <b>Neuralzen</b> на вопрос Pitch Bright о цвете контроллеров указано, что оба красные.<br>
Позже в сообщении Neuralzen появилась связь между кодом и цветом.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, LukeFZ"></a><br>
<a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · таблица шести кодов · materials/members/2018-07-06_mechler_colours.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/99b969ec486f0bf3.avif" width="24" align="absmiddle" alt="LukeFZ"></picture>&nbsp;<b>LukeFZ</b> &nbsp;<sub>6 июля 2018</sub><br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>6 июля 2018</sub><br>
В сообщении LukeFZ предложена программа для смены цвета в памяти контроллера.<br>
Затем появилась таблица шести кодов от mechler.<br>
В сообщении без подписи уточнили, что жёлтый цвет задали программой.<br>
<code>2018-07-06_​mechler_colours.txt</code></td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/file.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Прочитайте оставшиеся строки <code>sheets.txt</code> по шагам 1 и 2.</b><br>
В каждой строке записан код одного контроллера.<br>
Для <code>blue</code> группы <code>.-. ..---</code> дают <code>R2</code>.<br>
Сверьте остальные четыре знака со схемой.</td></tr>
<tr><td align="center" valign="middle"><picture><img src="../../.github/readme/icons/code.svg" width="44" alt=""></picture></td><td colspan="2" valign="middle"><b>Сценарий сверяет шесть кодов с таблицей mechler.</b><br>
На схеме каждое значение RGB увеличено в 38 раз, чтобы различить цвета.</td></tr>
</table>

<p align="center">
<picture><img src="result/4_colours.png" width="690" alt="Над кодами видны синий, красный, серый, розовый, зелёный и жёлтый цвета."></picture>
</p>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Что не сработало

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gareB3AR"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/47.svg" width="24" align="absmiddle" alt="gareB3AR"></picture>&nbsp;<b>gareB3AR</b> &nbsp;<sub>1 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>1 июля 2018</sub><br>
1 июля 2018 года в опыте gareB3AR смена даты и времени не изменила первый сигнал.<br>
По сообщению без подписи сайт дал обычный ответ на <code>CTRL CON DISCON</code>.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 июля 2018</sub><br>
В копии списка с Pastebin у <code>red</code> нет листа номер 57.<br>
Здесь все 68 листов совпадают с первым кодом в сообщении TheMysticalBard от 6 июля.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Поздние проверки

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, hofstee"></a><br>
<a href="https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/people-discord-hofstee.avif" width="24" align="absmiddle" alt="hofstee"></picture>&nbsp;<b>hofstee</b> &nbsp;<sub>7 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>7 июля 2018</sub><br>
7 июля 2018 года у hofstee пара розового и зелёного контроллеров дала <code>R5G1B5 R1G4B1</code>.<br>
В сводке без подписи шесть кодов связали с появлением новых страниц состояния.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a><br>
<a href="https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 27 сентября 2026, Kira"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/a564a9019b71ee1b.avif" width="24" align="absmiddle" alt="Rozza"></picture>&nbsp;<b>Rozza</b> &nbsp;<sub>14 апреля 2019</sub><br>
<picture><img src="../../.github/readme/people-discord-kira.avif" width="24" align="absmiddle" alt="Kira"></picture>&nbsp;<b>Kira</b> &nbsp;<sub>27 сентября 2026</sub><br>
14 апреля 2019 года в таблице Rozza значения RGB записаны шестью цифрами.<br>
Для <code>R2G2B6</code> это <code>020206</code>.<br>
27 сентября 2026 года в сообщении Kira появился тот же порядок <code>rrlrll</code> из игры.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Открытые вопросы

</div>

<table>
<tr><td width="132" align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Oakmoss"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, DAD3ANK"></a></td><td width="880" colspan="2" valign="middle"><picture><img src="../../.github/readme/initials/4f.svg" width="24" align="absmiddle" alt="Oakmoss"></picture>&nbsp;<b>Oakmoss</b> &nbsp;<sub>4 июля 2018</sub><br>
<picture><img src="../../media/faces/de8f55a7a0135889.avif" width="24" align="absmiddle" alt="DAD3ANK"></picture>&nbsp;<b>DAD3ANK</b> &nbsp;<sub>14 апреля 2019</sub><br>
4 июля 2018 года в чате появился вопрос Oakmoss о проводном Pro Controller.<br>
В опыте DAD3ANK 14 апреля 2019 года вышел только первый сигнал.</td></tr>
<tr><td align="center" valign="middle"><a href="https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Сообщение в Discord без имени"></a></td><td colspan="2" valign="middle"><picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 июля 2018</sub><br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 июля 2018</sub><br>
<picture><img src="../../.github/readme/initials/421.svg" width="24" align="absmiddle" alt="Сообщение в Discord без имени"></picture>&nbsp;<b>Сообщение в Discord без имени</b> &nbsp;<sub>6 июля 2018</sub><br>
6 июля 2018 года в опыте TheMysticalBard фиолетовый дал код розового.<br>
Выбирает ли игра ближайший цвет?<br>
Так звучал вопрос mechler.<br>
В ответе без подписи упомянули, что белый дал серый.<br>
Эти примеры не устанавливают правило для всех цветов.</td></tr>
</table>

<picture><img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt=""></picture>

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<table>
<thead><tr><th valign="middle">Файл</th><th colspan="2" valign="middle">Что это · Откуда</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="materials/sheets.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/sheets.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a></td><td width="880" colspan="2" valign="middle"><b><code>materials/sheets.​txt</code></b><br>
Семь записей по одному сигналу в строке<br>
Восстановлено для этой карты, основа: Pitch Bright, TheMysticalBard и mechler<br>
<picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/morse.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/morse.txt"></a></td><td colspan="2" valign="middle"><b><code>materials/morse.txt</code></b><br>
Буквы и цифры азбуки Морзе<br>
Сделано для этой карты</td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-06_​Neuralzen_order.txt</code></b><br>
Шесть действий с контроллерами<br>
Оригинал · <picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b> &nbsp;<sub>6 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-06_mechler_colours.txt"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>materials/members/​2018-07-06_​mechler_colours.txt</code></b><br>
Список шести кодов<br>
Оригинал · <picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="scripts/sheets_to_morse.py"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · scripts/sheets_to_morse.py"></a><br>
<a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-inline-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a></td><td colspan="2" valign="middle"><b><code>scripts/sheets_to_​morse.py</code></b><br>
Прочитать сигналы Морзе и сверить со списком<br>
Восстановлено для этой карты, основа: Sean, Neuralzen, TheMysticalBard и mechler<br>
<picture><img src="../../media/faces/3f77af80ab876a9d.avif" width="24" align="absmiddle" alt="mechler"></picture>&nbsp;<b>mechler</b> &nbsp;<sub>6 июля 2018</sub></td></tr>
<tr><td align="center" valign="middle"><a href="result/1_runs.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/1_runs.png"></a></td><td colspan="2" valign="middle"><b><code>result/1_runs.png</code></b><br>
Первые 15 листов<br>
Результат <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/2_words.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/2_words.png"></a></td><td colspan="2" valign="middle"><b><code>result/2_words.png</code></b><br>
Три слова азбукой Морзе<br>
Результат <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/3_order.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/3_order.png"></a></td><td colspan="2" valign="middle"><b><code>result/3_order.png</code></b><br>
Действия и ответы принтера<br>
Результат <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/4_colours.png"><img src="../../.github/readme/links/link-inline-image-ru.avif" height="28" alt="Изображение · result/4_colours.png"></a></td><td colspan="2" valign="middle"><b><code>result/4_colours.​png</code></b><br>
Шесть цветов и их коды<br>
Результат <code>scripts/sheets_to_​morse.py</code></td></tr>
<tr><td align="center" valign="middle"><a href="result/morse.txt"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · result/morse.txt"></a></td><td colspan="2" valign="middle"><b><code>result/morse.txt</code></b><br>
Все семь сигналов азбукой Морзе и текстом<br>
Результат <code>scripts/sheets_to_​morse.py</code></td></tr>
</table>

<!-- /files -->

<picture><img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt=""></picture>

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<table>
<thead><tr><th valign="middle">Ссылка</th><th colspan="2" valign="middle">Автор · Что это</th></tr></thead>
<tr><td width="132" align="center" valign="middle"><a href="https://youtu.be/qWvlzS_G7Wc"><img src="../../.github/readme/links/link-inline-video-ru.avif" height="28" alt="Ролик · YouTube, 6 июля 2018, TheMysticalBard"></a></td><td width="880" colspan="2" valign="middle"><b>Проверка на другой Switch</b> <picture><img src="../../media/faces/e3da96295c88f734.avif" width="24" align="absmiddle" alt="TheMysticalBard"></picture>&nbsp;<b>TheMysticalBard</b> &nbsp;<sub>6 июля 2018</sub><br>
На записи TheMysticalBard видна повторная проверка порядка.</td></tr>
<tr><td align="center" valign="middle"><a href="https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · R3G1B1"></a></td><td colspan="2" valign="middle"><b>R3G1B1</b><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b><br>
На записи Neuralzen виден ответ для красного.</td></tr>
<tr><td align="center" valign="middle"><a href="https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view"><img src="../../.github/readme/links/link-inline-file-ru.avif" height="28" alt="Файл · Два синих контроллера"></a></td><td colspan="2" valign="middle"><b>Два синих контроллера</b><br>
<picture><img src="../../.github/readme/people-discord-neuralzen.avif" width="24" align="absmiddle" alt="Neuralzen"></picture>&nbsp;<b>Neuralzen</b><br>
На записи Neuralzen виден ответ для синего.</td></tr>
<tr><td align="center" valign="middle"><a href="https://github.com/CTCaer/jc_toolkit"><img src="../../.github/readme/links/link-inline-github-en.avif" height="28" alt="GitHub · Joy-Con Toolkit"></a></td><td colspan="2" valign="middle"><b>Joy-Con Toolkit</b><br>
<picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="CTCaer"></picture>&nbsp;<b>CTCaer</b><br>
В сообщении LukeFZ предложена программа для изменения цвета в памяти контроллера.<br>
Здесь достаточно сохранённых строк.</td></tr>
<tr><td align="center" valign="middle"><a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a></td><td colspan="2" valign="middle"><b>INSIDE - PRINTER SECRET</b><br>
<picture><img src="../../.github/readme/people-steam-asinoesel.avif" width="24" align="absmiddle" alt="AsinoEsel"></picture>&nbsp;<b>AsinoEsel</b><br>
В разделе 4 общей записи AsinoEsel и других игроков есть строки Switch.</td></tr>
<tr><td align="center" valign="middle"><a href="https://morsecode.world/international/translator.html"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Переводчик азбуки Морзе"></a></td><td colspan="2" valign="middle"><b>Переводчик азбуки Морзе</b><br>
Ссылка на переводчик есть в сообщении thingy.<br>
В папке есть таблица букв и цифр.</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/Tgk2stMZ"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Строка из 107 листов"></a></td><td colspan="2" valign="middle"><b>Строка из 107 листов</b><br>
Копия совпадает с первой строкой.<br>
Автор не указан.</td></tr>
<tr><td align="center" valign="middle"><a href="https://pastebin.com/Q8cCS6d8"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Другая запись шести строк"></a></td><td colspan="2" valign="middle"><b>Другая запись шести строк</b><br>
В копии для красного не хватает пустого листа номер 57.<br>
Автор не указан.</td></tr>
<tr><td align="center" valign="middle"><a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-inline-web-ru.avif" height="28" alt="Страница · Game Detectives"></a></td><td colspan="2" valign="middle"><b>Game Detectives</b><br>
<picture><img src="../../.github/readme/initials/43.svg" width="24" align="absmiddle" alt="Crash"></picture>&nbsp;<b>Crash</b>, <picture><img src="../../.github/readme/people-discord-sean.avif" width="24" align="absmiddle" alt="Sean"></picture>&nbsp;<b>Sean</b>, <picture><img src="../../.github/readme/people-discord-layk.avif" width="24" align="absmiddle" alt="Layk"></picture>&nbsp;<b>Layk</b> и <picture><img src="../../.github/readme/people-discord-thingy.avif" width="24" align="absmiddle" alt="Thingy"></picture>&nbsp;<b>Thingy</b><br>
Группа собрала решения загадок с принтером.<br>
Здесь проверить не удалось (HTTP 403).</td></tr>
</table>

<!-- /links -->

<p align="center">
<a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>

<p align="center">
<a href="README.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-en-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-en-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-en-medium.avif"><img src="../../.github/readme/links/language-en-wide.avif" width="33.33%" alt="English"></picture></a><a href="README.da.md"><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-da-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-da-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-da-medium.avif"><img src="../../.github/readme/links/language-da-wide.avif" width="33.33%" alt="Dansk"></picture></a><picture><source media="(max-width: 389px)" srcset="../../.github/readme/links/language-ru-current-compact.avif"><source media="(max-width: 539px)" srcset="../../.github/readme/links/language-ru-current-phone.avif"><source media="(max-width: 839px)" srcset="../../.github/readme/links/language-ru-current-medium.avif"><img src="../../.github/readme/links/language-ru-current-wide.avif" width="33.33%" alt="Русский"></picture>
</p>
