<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Имена в списке участников

</div>

В апреле 2019 года список участников изменился. Проверьте, какие строки повторяются и когда изменились проценты. На карте есть опубликованные имена для 115 из 118 разных строк. Для строк 87, 89 и 102 опубликованных имён нет.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=address-inside-saf-dat-col"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте каждый текстовый файл в таблице как один столбец текста. Для файла `published_pairs.txt` выберите разделитель «Табуляция».

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `13-contributor-hashes` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/verify_register.py

Сравните файлы в `out` с образцами. Сверьте числа в `counts.txt`. Сценарий проверяет только готовые пары с карты.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

14 апреля 2019 года <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Аватар LukeFZ">&nbsp;**LukeFZ** нашёл список. На него указывала запись в `saf_dat_col`. В трёх выписках сохранён порядок строк из 64 знаков. Проценты приведены отдельно в строках `loss`.<br>14 апреля 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567024560701177877"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, LukeFZ"></a><br>14 апреля 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, LukeFZ"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Посчитайте записи

14 апреля 2019 года **thingy** насчитал 117 строк. Исключите `loss` и посчитайте строки на каждом листе. Скопируйте столбец и выберите для копии «Данные → Удалить дубликаты». Сценарий отмечает повторы серым. В первой копии 102 разные строки. В остальных по 118.<br>14 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, thingy"></a>

<p align="center">
<img src="result/1_counts.png" width="760" alt="Строки с повторами и без">
</p>

### 2. Сверьте опубликованные пары

14 апреля 2019 года **Sean** узнал в строках контрольные суммы SHA-256 имён. В тот день **thingy** сообщил о 74 совпадениях. 15 апреля thescentofpaper узнал своё имя.<br>14 апреля 2019, Sean <a href="https://discord.com/channels/460626942190813184/461275582970462209/567045437656268840"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, Sean"></a><br>14 апреля 2019, thingy <a href="https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, thingy"></a><br>15 апреля 2019, thescentofpaper <a href="https://discord.com/channels/460626942190813184/461275526716194818/567355712741834764"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 15 апреля 2019, thescentofpaper"></a>

Найдите первое поле каждой опубликованной пары на листе за 16 апреля. Сценарий сверит контрольную сумму имени в каждой паре. Зелёным отмечены 115 подтверждённых пар. У трёх строк в этой таблице пары нет.

<p align="center">
<img src="result/2_records.png" width="760" alt="Опубликованные пары отмечены зелёным">
</p>

### 3. Сравните проценты

17 апреля 2019 года <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Аватар LukeFZ">&nbsp;**LukeFZ** заметил изменение. HellyOne увидел 100 %. 22 апреля 2020 года <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Аватар Bob_blib">&nbsp;**Bob_blib** показал две версии рядом. Сравните 16 апреля и 19 апреля. Сценарий проверит все 133 строки по порядку. В выписках различаются лишь 12 значений потерь. Оранжевым показаны прежние значения.<br>17 апреля 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/568074633106948106"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 17 апреля 2019, LukeFZ"></a><br>17 апреля 2019, HellyOne <a href="https://discord.com/channels/460626942190813184/461275582970462209/568077988982161471"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 17 апреля 2019, HellyOne"></a><br>22 апреля 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 апреля 2020, Bob_blib"></a><br>16 апреля 2019, Internet Archive <a href="https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-ru.avif" height="28" alt="Архив · Wayback Machine, 16 апреля 2019, Internet Archive"></a><br>19 апреля 2019, Internet Archive <a href="https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-ru.avif" height="28" alt="Архив · Wayback Machine, 19 апреля 2019, Internet Archive"></a>

<p align="center">
<img src="result/3_loss.png" width="760" alt="16 и 19 апреля">
</p>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

21 апреля 2020 года Twinysam предположил, что во вторую копию добавили пропущенное имя. С 16 по 19 апреля строки с контрольными суммами не изменились. 29 мая 2022 года **4987372** ещё насчитал пять строк без имён.<br>21 апреля 2020, twinysam <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226774704259144"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 21 апреля 2020, twinysam"></a><br>29 мая 2022, 4987372 <a href="https://discord.com/channels/460626942190813184/463106924708233216/980493729146232892"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 29 мая 2022, 4987372"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Зачем нужны две версии? Об этом спросил <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="Аватар Panda">&nbsp;**Panda** 21 апреля 2020 года. По датам из шага 3 видно, что копия со 100 % появилась позже. В выгрузках нет объяснения, зачем изменили проценты. 22 апреля <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="Аватар Bob_blib">&nbsp;**Bob_blib** спросил, откуда взяли путь. <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="Аватар LukeFZ">&nbsp;**LukeFZ** показал эту отсылку 14 апреля 2019 года.<br>21 апреля 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226635151114262"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 21 апреля 2020, Panda/Conor"></a><br>22 апреля 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702459679451906141"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 апреля 2020, Bob_blib"></a><br>14 апреля 2019, LukeFZ <a href="https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 14 апреля 2019, LukeFZ"></a>

<img src="../../.github/readme/links/divider-solutions-saf_dat-2.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (11)</b></summary>

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>register_<wbr>20190414.txt</code> <a href="materials/register_20190414.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/register_20190414.txt"></a><br>Выписка за 14 апреля<br>Восстановлено для этой карты, основа: Internet Archive<br>14 апреля 2019, Internet Archive <a href="https://web.archive.org/web/20190414164226id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-ru.avif" height="28" alt="Архив · Wayback Machine, 14 апреля 2019, Internet Archive"></a> |
| <code>materials/<wbr>register_<wbr>20190416.txt</code> <a href="materials/register_20190416.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/register_20190416.txt"></a><br>Выписка за 16 апреля<br>Восстановлено для этой карты, основа: Internet Archive<br>16 апреля 2019, Internet Archive <a href="https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-ru.avif" height="28" alt="Архив · Wayback Machine, 16 апреля 2019, Internet Archive"></a> |
| <code>materials/<wbr>register_<wbr>20190419.txt</code> <a href="materials/register_20190419.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/register_20190419.txt"></a><br>Выписка за 19 апреля<br>Восстановлено для этой карты, основа: Internet Archive<br>19 апреля 2019, Internet Archive <a href="https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html"><img src="../../.github/readme/links/link-archive-ru.avif" height="28" alt="Архив · Wayback Machine, 19 апреля 2019, Internet Archive"></a> |
| <code>materials/<wbr>published_<wbr>pairs.txt</code> <a href="materials/published_pairs.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/published_pairs.txt"></a><br>Опубликованные пары с карты<br>Сделано для этой карты |
| <code>scripts/<wbr>verify_<wbr>register.py</code> <a href="scripts/verify_register.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/verify_register.py"></a><br>Сверить список<br>Сделано для этой карты |
| <code>result/<wbr>1_<wbr>counts.png</code> <a href="result/1_counts.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_counts.png"></a><br>Строки с повторами и без<br>Результат `scripts/verify_register.py` |
| <code>result/<wbr>2_<wbr>records.png</code> <a href="result/2_records.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_records.png"></a><br>Опубликованные пары отмечены зелёным<br>Результат `scripts/verify_register.py` |
| <code>result/<wbr>3_<wbr>loss.png</code> <a href="result/3_loss.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/3_loss.png"></a><br>16 и 19 апреля<br>Результат `scripts/verify_register.py` |
| <code>result/<wbr>counts.txt</code> <a href="result/counts.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/counts.txt"></a><br>Число строк и проценты<br>Результат `scripts/verify_register.py` |
| <code>result/<wbr>members/<wbr>2020-04-21_<wbr>Panda_<wbr>register.png</code> <a href="result/members/2020-04-21_Panda_register.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2020-04-21_Panda_register.png"></a><br>Снимок BACKUP<br>Оригинал: Panda<br>21 апреля 2020, Panda/Conor <a href="https://discord.com/channels/460626942190813184/461275582970462209/702226669120782407"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 21 апреля 2020, Panda/Conor"></a> |
| <code>result/<wbr>members/<wbr>2020-04-22_<wbr>Bob_<wbr>blib_<wbr>comparison.png</code> <a href="result/members/2020-04-22_Bob_blib_comparison.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/members/2020-04-22_Bob_blib_comparison.png"></a><br>Две версии рядом<br>Оригинал · 22 апреля 2020, Bob&#95;blib <a href="https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 апреля 2020, Bob_blib"></a> |

</div>

</details>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-saf_dat-1.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->



<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
