<div align="center">

# Что скрывали страницы загрузки terminal41.link

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

Чёрные страницы на сайте сменяли друг друга почти мгновенно.
Найдите в сохранённом коде страниц слово и названия двух папок.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=hidden-text-hidden-page-load-complete)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа прочитать страницы

</div>

**Вручную.** Откройте [loading.txt](materials/loading.txt) в текстовом редакторе. Включите перенос строк.

**С помощью Python 3 и Pillow.** [Как скачать одну папку](../README.ru.md#one-folder).

Откройте PowerShell в папке `05-terminal41-hidden-text` и выполните обе команды.

    python -m pip install Pillow
    python scripts/hidden_text.py

Сравните файлы в `out` с [результатами](result).
Сценарий работает без сети.

<div align="center">

## Что дано

</div>

24 июня 2018 года в списке **khbat** страницы шли в порядке загрузки ([Steam](https://steamcommunity.com/app/304430/discussions/0/359543951720753445/?ctp=60#c1727575977537446319)).
25 июня в сообщении <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation** появилось пояснение. В теге `meta` указана следующая страница ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460644907132911616)).

Файл объединяет 19 страниц из архива <img src="../../media/faces/5833876bf81b9af0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Twinysam**. Ссылка на архив появилась в чате 21 апреля 2020 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503)).
Между знаками `===` стоит имя страницы. Для последней сохранились две версии.

<div align="center">

## По шагам

</div>

### 1. Найдите два фрагмента слова

25 июня 2018 года в чате появились два сообщения <img src="../../media/faces/167f8301db70f2b0.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**TranceFormation**. В первом стояло `HI_` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282)), во втором имя страницы с окончанием `DONE.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635144144027648)).
Через две минуты в чате появилась длинная строка от <img src="../../media/faces/a8c77a3127784000.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**gsBASE** ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635605420998656)) со страницы `__.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460635770575781890)).

На схеме строки идут в порядке сообщений. Браузер сначала загружал `__.html`.

1. Начните с `index.html`. Прочитайте имя после `url=`. Для `loadSys/` найдите раздел `loadSys/index.html`.
2. Перейдите по тексту от `_.html` к `__.html`. Найдите `[aux.` между `<pre>` и `</pre>`. Выпишите `HIDDE` после первого `][`.
3. Найдите `[error:` на той же строке. Выпишите три группы в скобках после него. Перед ними в архиве стоят знаки замены.
4. Дойдите до `___________DONE.html`. Выпишите `HI_` после `][`. Сохраните знак подчёркивания.

Сценарий `hidden_text.py` прослеживает переходы и сохраняет полные строки в [lines.txt](result/lines.txt).

<p align="center">
<img src="result/1_fragments.png" width="660" alt="На двух страницах видны HI_ и HIDDE. Длинная строка заканчивается на [dirs exp.][dir sys][dir dat].">
</p>

### 2. Найдите слово целиком

25 июня 2018 года в сообщении без подписи упомянули третью строку ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460640493278199810)). Текст внутри `<pre>` появился после обновления страницы ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460640761491226624)).
В двух других сообщениях указали слово `HIDDEN` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460641931802836994)) и имя страницы `LOAD_COMPLETE.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460644261407490048)).

1. Проследите переходы от `DONE` до `LOAD_COM-----.html`. Следом идёт `LOAD_COMPLETE.html`.
2. Откройте раздел `LOAD_COMPLETE (june 24).html`. Найдите `[aux.` после пустых строк.
3. Сравните `[HIDDEN]` с `HI_` и `HIDDE`. В другой копии строка отсутствует.

В каждой версии сценарий проходит 18 страниц. Первые 17 совпадают. Слева на схеме указана цель перехода, справа текст страницы загрузки.

<p align="center">
<img src="result/2_last_page.png" width="720" alt="В старой версии с переходом на viewgate есть HIDDEN. В копии с переходом на viewgate_002 строка отсутствует.">
</p>

### 3. Прочитайте названия двух папок

25 июня 2018 года в двух сообщениях без подписи указали `/sys/` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650638603190275)) и `/dat/` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650651748139009)).
Оба пути возвращали на главную страницу ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650755506831361)). Заголовки обеих страниц заканчивались на `aux. dir conf.` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938)).

Возьмите два поля из шага 1, где после `dir` стоит пробел. Поставьте косую черту до и после каждого имени. Сверьте пути с [выдержками из чата](materials/directories.txt).
Сценарий сверяет пути с сообщениями. Начальных страниц двух папок в копии нет.

<p align="center">
<img src="result/3_folders.png" width="490" alt="Из полей dir sys и dir dat получаются /sys/ и /dat/. У обоих заголовков одно окончание, aux. dir conf.">
</p>

Позже в тот же день в сообщениях без подписи объяснили, как по упоминанию `/dat/breachlog` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460788959723913216)) нашли `breachlog.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460789018058031107)). В другом сообщении указали `/sys/printreqstatus.html` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460790093058277376)).

<div align="center">

## Что не сработало

</div>

25 июня 2018 года в сообщении без подписи отметили исчезновение строки после смены перехода на `viewgate_002` ([Discord](https://discord.com/channels/460626942190813184/460626942190813186/460937861987041281)).
17 апреля 2019 года обе папки вернули <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** ошибку 403. Проверки `/exp/` и `/exp./` ничего не дали ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568197788634972181)).

<div align="center">

## Поздние проверки

</div>

3 июля 2018 года в сообщении <img src="../../media/faces/2c7af0588b315636.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**ciarán** появились копии двух страниц ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463766941471866891)). Ссылку на третью опубликовали без подписи ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/463797796156211240)).
21 апреля 2020 года появилось сообщение <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** о списках файлов ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702049047107731526)). Через 35 минут в чате появилось второе сообщение Panda. Списки уже убрали ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702057882065043476)).
В чате сохранились снимки Panda со [списком /sys/](result/members/2020-04-21_Panda_Index_of__sys.png) ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254)) и списком `/dat/` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702171863140401212)).

<div align="center">

## Открытые вопросы

</div>

14 июля 2026 года в чате появился вопрос ЕropKol. Помнит ли кто-нибудь папку `all_sys_hibernate` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/1526736119369044018))?
На снимке <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** видно имя папки. В выгрузках Discord и Steam нет ответа о её содержимом.

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/loading.txt](materials/loading.txt) | Код 19 сохранённых страниц, включая обе версии последней | Восстановлено для этой карты, основа: Twinysam, [21 апреля 2020](https://discord.com/channels/460626942190813184/461275582970462209/701959239786299503) |
| [materials/directories.txt](materials/directories.txt) | Два пути и общий заголовок страниц | Восстановлено для этой карты, основа: участник без подписи, [25 июня 2018](https://discord.com/channels/460626942190813184/460626942190813186/460650890559356938) |
| [scripts/hidden_text.py](scripts/hidden_text.py) | Проследить переходы и найти скрытые строки | Восстановлено для этой карты, основа: TranceFormation, gsBASE и участник без подписи, [25 июня 2018](https://discord.com/channels/460626942190813184/460626942190813186/460634999683809282) |
| [result/1_fragments.png](result/1_fragments.png) | Два фрагмента слова и конец длинной строки | Результат `scripts/hidden_text.py` |
| [result/2_last_page.png](result/2_last_page.png) | Две версии LOAD_COMPLETE | Результат `scripts/hidden_text.py` |
| [result/3_folders.png](result/3_folders.png) | Пути и конец заголовка страниц | Результат `scripts/hidden_text.py` |
| [result/lines.txt](result/lines.txt) | Обе цепочки переходов и полные строки | Результат `scripts/hidden_text.py` |
| [result/members/2020-04-21_Panda_Index_of__sys.png](result/members/2020-04-21_Panda_Index_of__sys.png) | Список файлов в /sys/ | Оригинал: Panda, [21 апреля 2020](https://discord.com/channels/460626942190813184/461275582970462209/702167232503087254) |

</div>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка | Автор | Что это |
| :--- | :--- | :--- |
| [Архив terminal41.link](https://github.com/twinysam/INSIDE-ARG/tree/master/terminal41.link) | Twinysam | В архиве Twinysam сохранились страницы для этой загадки. |
| [Две страницы загрузки](https://gist.github.com/ciaran/e9b40b2595a5995e8ca4a2009038f951) | ciarán | В копиях от ciarán остались строки с HI_ и HIDDE. |
| [Ранняя версия LOAD_COMPLETE](https://pastebin.com/Ccxe0WTC) | участник без подписи | Ссылка на прежний текст появилась в чате 3 июля. |
| [Журнал terminal41](https://docs.google.com/document/d/1V9TsI8D-NG191aNplbQxnteboUc_TYl0IViFtkwDKWA/edit) |  | Игроки записывали изменения на страницах загрузки. |

</div>

<!-- /links -->
