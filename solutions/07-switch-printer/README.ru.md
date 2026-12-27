<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Принтер на Switch и шесть цветов Joy-Con

</div>

В INSIDE на Nintendo Switch принтер передаёт сообщение азбукой Морзе. Следующее сообщение зависит от контроллеров.
Прочитайте записи и узнайте, как принтер подсказывал игрокам, какой контроллер сдвинуть.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=switch-printer-first-string"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Два способа прочитать распечатки

</div>

**Вручную.** Откройте семь строк и таблицу Морзе. Консоль понадобится только для повторения опыта с контроллерами на шаге 3.<br><code>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · семь строк · materials/sheets.txt"></a><br><code>morse.txt</code> <a href="materials/morse.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · таблицу Морзе · materials/morse.txt"></a>

**С помощью Python 3 и Pillow.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a>

Откройте PowerShell в папке `07-switch-printer` и выполните обе команды.

    python -m pip install Pillow
    python scripts/sheets_to_morse.py

Сравните файлы в `out` с результатами.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a><br>
Сценарий работает без сети.

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

1 июля 2018 года в сообщении police chief kojima упомянуты чёрные квадраты, а затем серые листы. В записи **AsinoEsel** указано 108 листов. В тот же день в чате появилась поправка gareB3AR. Листов было 107.<br>1 июля 2018, police chief kojima <a href="https://discord.com/channels/460626942190813184/461275526716194818/462804389254529054"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, police chief kojima"></a><br>1 июля 2018, AsinoEsel <a href="https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=64#c1727575977561899467"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 1 июля 2018, AsinoEsel"></a><br>1 июля 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/462840348930998277"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gareB3AR"></a>

В `sheets.txt` единица означает лист с чёрным квадратом, ноль означает пустой лист. Серые листы после сигнала в запись не входят.

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Посчитайте чёрные листы и паузы

1 июля 2018 года в сообщении **Sean** описаны группы чёрных листов и паузы. Схема показывает первые 15 листов строки `start`.<br>1 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958401232699392"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a>

1. Отметьте каждую группу `000` как границу слов. Оставшиеся пары `00` отделяют буквы.
2. Замените одиночную `1` точкой, а `11` тире. Одиночный `0` разделяет знаки внутри буквы.
3. Разделите `110101101` по одиночным нулям на `11 1 11 1`. Получится `-.-.`. Следующая буква состоит из группы `11`, одного тире.

Сценарий `sheets_to_morse.py` насчитывает в первой строке 56 листов с чёрным квадратом и 51 пустой лист.

<p align="center">
<img src="result/1_runs.png" width="650" alt="Первые четыре знака дают C. Два пустых листа отделяют C от T.">
</p>

### 2. Прочитайте три слова

1 июля 2018 года в чате появились две записи **Sean**. В первой стояли знаки Морзе, во второй слова `CTRL CON DISCON`. В сообщении gareB3AR упомянуты контроллеры Joy-Con. Затем от <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Аватар gsBASE">&nbsp;**gsBASE** поступило предложение отсоединить их.<br>1 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958914321776650"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a><br>1 июля 2018, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/462958966092070913"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Sean"></a><br>1 июля 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/463014191511633930"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gareB3AR"></a><br>1 июля 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/463014435322331136"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gsBASE"></a>

Найдите каждую группу в таблице Морзе и выпишите соответствующую букву. Сохраните три слова из 4, 3 и 6 букв. Сверьте ответ с выводом сценария.<br><code>morse.txt</code> <a href="result/morse.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · выводом сценария · result/morse.txt"></a>

<p align="center">
<img src="result/2_words.png" width="610" alt="Знаки над буквами дают CTRL, CON и DISCON.">
</p>

### 3. Проследите за ответами принтера

6 июля 2018 года в сообщении **Neuralzen** упомянуты белые и чёрные листы среди серых. Число белых листов после каждого из первых пяти действий росло от одного до пяти. Следом дважды пришло `R3G1B1`.<br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464712918106374155"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713203553665046"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713370403078145"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>
В чате сохранился порядок действий от Neuralzen. В сообщениях нет списка всех попыток. На другой Switch опыт повторился у <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Аватар TheMysticalBard">&nbsp;**TheMysticalBard**.<br>6 июля 2018, Neuralzen · <code>2018-07-06_<wbr>Neuralzen_<wbr>order.txt</code> <a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · порядок действий · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>6 июля 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464725079574577163"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a>

Читайте выделенные стороны слева направо. `R` означает правый контроллер, `L` означает левый. Стрелка отмечает начало нового сигнала.

1. Дождитесь у принтера конца первого сигнала и возвращения серых листов.<br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713830228820008"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a>
2. Для каждого действия нажмите кнопку отсоединения. Сдвиньте выделенный контроллер до половины и верните на место.<br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464724268652036096"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a>
3. Выполните `R R L R L L`. Если во время этих действий выйдет чёрный лист, начните последовательность заново.<br>6 июля 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464724828612722699"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a>

Сценарий берёт порядок из сообщения Neuralzen. По 107 листам он определяет только слова.

<p align="center">
<img src="result/3_order.png" width="670" alt="Выделены стороны R R L R L L. Перед новым кодом выходит от одного до пяти белых листов.">
</p>

### 4. Сопоставьте шесть сигналов с цветами

6 июля 2018 года в чате появилась версия <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="Аватар gsBASE">&nbsp;**gsBASE**. Знаки `R G B` могли означать красный, зелёный и синий. В ответе **Neuralzen** на вопрос <img src="../../media/faces/29114da1bc81723e.avif" width="20" height="20" align="absmiddle" alt="Аватар Pitch Bright">&nbsp;**Pitch Bright** о цвете контроллеров указано, что оба красные. Позже в сообщении Neuralzen появилась связь между кодом и цветом.<br>6 июля 2018, gsBASE <a href="https://discord.com/channels/460626942190813184/461275582970462209/464715564842221571"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, gsBASE"></a><br>6 июля 2018, Pitch Bright <a href="https://discord.com/channels/460626942190813184/461275582970462209/464746132569063435"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Pitch Bright"></a><br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464746322239553536"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464795443591643156"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a><br>
В сообщении <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Аватар LukeFZ">&nbsp;**LukeFZ** предложена программа для смены цвета в памяти контроллера. Затем появилась таблица шести кодов от <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="Аватар mechler">&nbsp;**mechler**. В сообщении без подписи уточнили, что жёлтый цвет задали программой.<br>6 июля 2018, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/464821744830644224"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, LukeFZ"></a><br>6 июля 2018, mechler · <code>2018-07-06_<wbr>mechler_<wbr>colours.txt</code> <a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · таблица шести кодов · materials/members/2018-07-06_mechler_colours.txt"></a><br>6 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a><br>6 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/464897402013220864"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Сообщение в Discord без имени"></a>

Прочитайте оставшиеся строки `sheets.txt` по шагам 1 и 2. В каждой строке записан код одного контроллера. Для `blue` группы `.-. ..---` дают `R2`. Сверьте остальные четыре знака со схемой.

Сценарий сверяет шесть кодов с таблицей mechler. На схеме каждое значение RGB увеличено в 38 раз, чтобы различить цвета.

<p align="center">
<img src="result/4_colours.png" width="690" alt="Над кодами видны синий, красный, серый, розовый, зелёный и жёлтый цвета.">
</p>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

1 июля 2018 года в опыте gareB3AR смена даты и времени не изменила первый сигнал. По сообщению без подписи сайт дал обычный ответ на `CTRL CON DISCON`.<br>1 июля 2018, gareB3AR <a href="https://discord.com/channels/460626942190813184/461275582970462209/462889540437409793"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, gareB3AR"></a><br>1 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/463031522958770197"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 1 июля 2018, Сообщение в Discord без имени"></a><br>
В копии списка с Pastebin у `red` нет листа номер 57. Здесь все 68 листов совпадают с первым кодом в сообщении <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Аватар TheMysticalBard">&nbsp;**TheMysticalBard** от 6 июля.<br>6 июля 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Поздние проверки

</div>

7 июля 2018 года у hofstee пара розового и зелёного контроллеров дала `R5G1B5 R1G4B1`. В сводке без подписи шесть кодов связали с появлением новых страниц состояния.<br>7 июля 2018, hofstee <a href="https://discord.com/channels/460626942190813184/461275582970462209/465100936193507338"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, hofstee"></a><br>7 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/462637922944811028/465122444949323777"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 7 июля 2018, Сообщение в Discord без имени"></a><br>
14 апреля 2019 года в таблице <img src="../../media/faces/a564a9019b71ee1b.avif" width="20" height="20" align="absmiddle" alt="Аватар Rozza">&nbsp;**Rozza** значения RGB записаны шестью цифрами. Для `R2G2B6` это `020206`. 27 сентября 2026 года в сообщении Kira появился тот же порядок `rrlrll` из игры.<br>14 апреля 2019, Rozza <a href="https://discord.com/channels/460626942190813184/461275582970462209/566788275755286528"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Rozza"></a><br>27 сентября 2026, Kira <a href="https://discord.com/channels/460626942190813184/460626942190813186/1553635225790058530"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 27 сентября 2026, Kira"></a>

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

4 июля 2018 года в чате появился вопрос Oakmoss о проводном Pro Controller. В опыте <img src="../../media/faces/de8f55a7a0135889.avif" width="20" height="20" align="absmiddle" alt="Аватар DAD3ANK">&nbsp;**DAD3ANK** 14 апреля 2019 года вышел только первый сигнал.<br>4 июля 2018, Oakmoss <a href="https://discord.com/channels/460626942190813184/461275582970462209/463866911445352459"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 4 июля 2018, Oakmoss"></a><br>14 апреля 2019, DAD3ANK <a href="https://discord.com/channels/460626942190813184/461275582970462209/566792941860028416"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, DAD3ANK"></a>

6 июля 2018 года в опыте <img src="../../media/faces/e3da96295c88f734.avif" width="20" height="20" align="absmiddle" alt="Аватар TheMysticalBard">&nbsp;**TheMysticalBard** фиолетовый дал код розового. Выбирает ли игра ближайший цвет? Так звучал вопрос <img src="../../media/faces/3f77af80ab876a9d.avif" width="20" height="20" align="absmiddle" alt="Аватар mechler">&nbsp;**mechler**. В ответе без подписи упомянули, что белый дал серый. Эти примеры не устанавливают правило для всех цветов.<br>6 июля 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464914305696137218"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a><br>6 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464926909386588161"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a><br>6 июля 2018, Сообщение в Discord без имени <a href="https://discord.com/channels/460626942190813184/461275582970462209/464931665056235572"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Сообщение в Discord без имени"></a>

<img src="../../.github/readme/links/divider-solutions-printer-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>sheets.txt</code> <a href="materials/sheets.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/sheets.txt"></a><br>Семь записей по одному сигналу в строке<br>Восстановлено для этой карты, основа: Pitch Bright, TheMysticalBard и mechler<br>6 июля 2018, TheMysticalBard <a href="https://discord.com/channels/460626942190813184/461275582970462209/464745252108894211"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, TheMysticalBard"></a> |
| <code>materials/<wbr>morse.txt</code> <a href="materials/morse.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/morse.txt"></a><br>Буквы и цифры азбуки Морзе<br>Сделано для этой карты |
| <code>materials/<wbr>members/<wbr>2018-07-06_<wbr>Neuralzen_<wbr>order.txt</code> <a href="materials/members/2018-07-06_Neuralzen_order.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-06_Neuralzen_order.txt"></a><br>Шесть действий с контроллерами<br>Оригинал · 6 июля 2018, Neuralzen <a href="https://discord.com/channels/460626942190813184/461275582970462209/464713678667776000"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, Neuralzen"></a> |
| <code>materials/<wbr>members/<wbr>2018-07-06_<wbr>mechler_<wbr>colours.txt</code> <a href="materials/members/2018-07-06_mechler_colours.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/members/2018-07-06_mechler_colours.txt"></a><br>Список шести кодов<br>Оригинал · 6 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a> |
| <code>scripts/<wbr>sheets_<wbr>to_<wbr>morse.py</code> <a href="scripts/sheets_to_morse.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/sheets_to_morse.py"></a><br>Прочитать сигналы Морзе и сверить со списком<br>Восстановлено для этой карты, основа: Sean, Neuralzen, TheMysticalBard и mechler<br>6 июля 2018, mechler <a href="https://discord.com/channels/460626942190813184/461275582970462209/464878060681035776"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 6 июля 2018, mechler"></a> |
| <code>result/<wbr>1_<wbr>runs.png</code> <a href="result/1_runs.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_runs.png"></a><br>Первые 15 листов<br>Результат `scripts/sheets_to_morse.py` |
| <code>result/<wbr>2_<wbr>words.png</code> <a href="result/2_words.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_words.png"></a><br>Три слова азбукой Морзе<br>Результат `scripts/sheets_to_morse.py` |
| <code>result/<wbr>3_<wbr>order.png</code> <a href="result/3_order.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_order.png"></a><br>Действия и ответы принтера<br>Результат `scripts/sheets_to_morse.py` |
| <code>result/<wbr>4_<wbr>colours.png</code> <a href="result/4_colours.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/4_colours.png"></a><br>Шесть цветов и их коды<br>Результат `scripts/sheets_to_morse.py` |
| <code>result/<wbr>morse.txt</code> <a href="result/morse.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/morse.txt"></a><br>Все семь сигналов азбукой Морзе и текстом<br>Результат `scripts/sheets_to_morse.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-printer-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **Проверка на другой Switch** 6 июля 2018, TheMysticalBard <a href="https://youtu.be/qWvlzS_G7Wc"><img src="../../.github/readme/links/link-video-ru.avif" height="28" alt="Ролик · YouTube, 6 июля 2018, TheMysticalBard"></a><br>На записи TheMysticalBard видна повторная проверка порядка. |
| **R3G1B1** · Neuralzen <a href="https://drive.google.com/file/d/1NJsvw7vaXewfzMNOEtQsG1FJYMF8_UGL/view"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · R3G1B1"></a><br>На записи Neuralzen виден ответ для красного. |
| **Два синих контроллера** · Neuralzen <a href="https://drive.google.com/file/d/1p0cB2_AWsHPyk_C0NTpPLha7mS67sA2G/view"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · Два синих контроллера"></a><br>На записи Neuralzen виден ответ для синего. |
| **Joy-Con Toolkit** · CTCaer <a href="https://github.com/CTCaer/jc_toolkit"><img src="../../.github/readme/links/link-github-en.avif" height="28" alt="GitHub · Joy-Con Toolkit"></a><br>В сообщении LukeFZ предложена программа для изменения цвета в памяти контроллера. Здесь достаточно сохранённых строк. |
| **INSIDE - PRINTER SECRET** · AsinoEsel <a href="https://docs.google.com/document/d/1vlpah0LdCRpJe-OfhnkaiBIcmepGXust5BMbaFJGGt8/edit"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · INSIDE - PRINTER SECRET"></a><br>В разделе 4 общей записи AsinoEsel и других игроков есть строки Switch. |
| **Переводчик азбуки Морзе** <a href="https://morsecode.world/international/translator.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Переводчик азбуки Морзе"></a><br>Ссылка на переводчик есть в сообщении thingy. В папке есть таблица букв и цифр. |
| **Строка из 107 листов** <a href="https://pastebin.com/Tgk2stMZ"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Строка из 107 листов"></a><br>Копия совпадает с первой строкой. Автор не указан. |
| **Другая запись шести строк** <a href="https://pastebin.com/Q8cCS6d8"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Другая запись шести строк"></a><br>В копии для красного не хватает пустого листа номер 57. Автор не указан. |
| **Game Detectives** · Crash, Sean, Layk и Thingy <a href="https://wiki.gamedetectives.net/index.php?title=Inside_ARG"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Game Detectives"></a><br>Группа собрала решения загадок с принтером. Здесь проверить не удалось (HTTP 403). |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
