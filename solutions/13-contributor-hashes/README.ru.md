<div align="center">

# Имена в списке участников

</div>

<div align="center">

[English](README.md) · [Dansk](README.da.md) · Русский

</div>

В апреле 2019 года список участников изменился. Проверьте, какие строки повторяются и когда изменились проценты. На карте есть опубликованные имена для 115 из 118 разных строк. Для строк 87, 89 и 102 опубликованных имён нет.

- [Загадка на карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&find=address-inside-saf-dat-col)
- [Все решённые загадки](../README.ru.md)

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте каждый текстовый файл в таблице как один столбец текста. Для файла `published_pairs.txt` выберите разделитель «Табуляция».

**С помощью Python 3.** [Скачайте одну папку](../README.ru.md#one-folder). Откройте PowerShell в `13-contributor-hashes` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/verify_register.py

Сравните файлы в `out` с [образцами](result). Сверьте числа в `counts.txt`. Сценарий проверяет только готовые пары с карты.

<div align="center">

## Что дано

</div>

14 апреля 2019 года <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** нашёл список ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567024560701177877)). На него указывала запись в `saf_dat_col` ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776)). В трёх выписках сохранён порядок строк из 64 знаков. Проценты приведены отдельно в строках `loss`.

<div align="center">

## По шагам

</div>

### 1. Посчитайте записи

14 апреля 2019 года **thingy** насчитал 117 строк ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322)). Исключите `loss` и посчитайте строки на каждом листе. Скопируйте столбец и выберите для копии «Данные → Удалить дубликаты». Сценарий отмечает повторы серым. В первой копии 102 разные строки. В остальных по 118.

<p align="center">
<img src="result/1_counts.png" width="760" alt="Строки с повторами и без">
</p>

### 2. Сверьте опубликованные пары

14 апреля 2019 года **Sean** узнал в строках контрольные суммы SHA-256 имён ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567045437656268840)). В тот день **thingy** сообщил о 74 совпадениях ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567069435139981322)). 15 апреля thescentofpaper узнал своё имя ([Discord](https://discord.com/channels/460626942190813184/461275526716194818/567355712741834764)).

Найдите первое поле каждой опубликованной пары на листе за 16 апреля. Сценарий сверит контрольную сумму имени в каждой паре. Зелёным отмечены 115 подтверждённых пар. У трёх строк в этой таблице пары нет.

<p align="center">
<img src="result/2_records.png" width="760" alt="Опубликованные пары отмечены зелёным">
</p>

### 3. Сравните проценты

17 апреля 2019 года <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** заметил изменение ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568074633106948106)). HellyOne увидел 100 % ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/568077988982161471)). 22 апреля 2020 года <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** показал две версии рядом ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573)). Сравните 16 апреля ([Link](https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html)) и 19 апреля ([Link](https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html)). Сценарий проверит все 133 строки по порядку. В выписках различаются лишь 12 значений потерь. Оранжевым показаны прежние значения.

<p align="center">
<img src="result/3_loss.png" width="760" alt="16 и 19 апреля">
</p>

<div align="center">

## Что не сработало

</div>

21 апреля 2020 года Twinysam предположил, что во вторую копию добавили пропущенное имя ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702226774704259144)). С 16 по 19 апреля строки с контрольными суммами не изменились. 29 мая 2022 года **4987372** ещё насчитал пять строк без имён ([Discord](https://discord.com/channels/460626942190813184/463106924708233216/980493729146232892)).

<div align="center">

## Открытые вопросы

</div>

Зачем нужны две версии? Об этом спросил <img src="../../media/faces/75653099ed7ae167.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Panda** 21 апреля 2020 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702226635151114262)). По датам из шага 3 видно, что копия со 100 % появилась позже. В выгрузках нет объяснения, зачем изменили проценты. 22 апреля <img src="../../media/faces/14403a659c7cab34.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**Bob_blib** спросил, откуда взяли путь ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/702459679451906141)). <img src="../../media/faces/99b969ec486f0bf3.avif" width="20" height="20" align="absmiddle" alt="">&nbsp;**LukeFZ** показал эту отсылку 14 апреля 2019 года ([Discord](https://discord.com/channels/460626942190813184/461275582970462209/567046840416075776)).

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<details>
<summary><b>Показать все файлы (11)</b></summary>

<div align="center">

| Файл | Что это | Откуда |
| :--- | :--- | :--- |
| [materials/register_20190414.txt](materials/register_20190414.txt) | Выписка за 14 апреля | Восстановлено для этой карты, основа: Internet Archive, [14 апреля 2019](https://web.archive.org/web/20190414164226id_/http://terminal41.link/dat/breach_contribution_reg.html) |
| [materials/register_20190416.txt](materials/register_20190416.txt) | Выписка за 16 апреля | Восстановлено для этой карты, основа: Internet Archive, [16 апреля 2019](https://web.archive.org/web/20190416155952id_/http://terminal41.link/dat/breach_contribution_reg.html) |
| [materials/register_20190419.txt](materials/register_20190419.txt) | Выписка за 19 апреля | Восстановлено для этой карты, основа: Internet Archive, [19 апреля 2019](https://web.archive.org/web/20190419123835id_/http://terminal41.link:80/dat/breach_contribution_reg.html) |
| [materials/published_pairs.txt](materials/published_pairs.txt) | Опубликованные пары с карты | Сделано для этой карты |
| [scripts/verify_register.py](scripts/verify_register.py) | Сверить список | Сделано для этой карты |
| [result/1_counts.png](result/1_counts.png) | Строки с повторами и без | Результат `scripts/verify_register.py` |
| [result/2_records.png](result/2_records.png) | Опубликованные пары отмечены зелёным | Результат `scripts/verify_register.py` |
| [result/3_loss.png](result/3_loss.png) | 16 и 19 апреля | Результат `scripts/verify_register.py` |
| [result/counts.txt](result/counts.txt) | Число строк и проценты | Результат `scripts/verify_register.py` |
| [result/members/2020-04-21_Panda_register.png](result/members/2020-04-21_Panda_register.png) | Снимок BACKUP | Оригинал: Panda, [21 апреля 2020](https://discord.com/channels/460626942190813184/461275582970462209/702226669120782407) |
| [result/members/2020-04-22_Bob_blib_comparison.png](result/members/2020-04-22_Bob_blib_comparison.png) | Две версии рядом | Оригинал: Bob_blib, [22 апреля 2020](https://discord.com/channels/460626942190813184/461275582970462209/702385266337513573) |

</div>

</details>

<!-- /files -->

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->



<!-- /links -->
