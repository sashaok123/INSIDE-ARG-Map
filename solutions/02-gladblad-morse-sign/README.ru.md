<a id="top"></a>

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"></p>

<div align="center">

# Как прочитать GLADBLAD на стене

</div>

В INSIDE у подводной лодки проступает еле заметная надпись. Игроки прочитали восемь букв за несколько лет до того, как нашли стену.

<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=flow&amp;find=gladblad-hidden-morse-sign-wall"><img src="../../.github/readme/links/jump-puzzle-map-ru.avif" width="449" alt="Эта загадка на карте"></a> <a href="../README.ru.md"><img src="../../.github/readme/links/jump-solved-ru.avif" width="449" alt="Все решённые загадки"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Два способа повторить решение

</div>

**Вручную.** Откройте запись знаков. Для чтения хватит пяти букв ниже.<br><code>sign.txt</code> <a href="materials/sign.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · запись знаков · materials/sign.txt"></a>

**С помощью Python 3.**<br><a href="../README.ru.md#one-folder"><img src="../../.github/readme/links/jump-folder-ru.avif" width="449" alt="Скачать одну папку"></a><br>Откройте PowerShell в `02-gladblad-morse-sign` и выполните команды.

    python -m pip install "Pillow>=10.1.0"
    python scripts/morse_sign.py

Сравните файлы в `out` с образцами. Сценарий берёт границы групп из файла. Место надписи он не определяет.<br><a href="result"><img src="../../.github/readme/links/jump-results-ru.avif" width="449" alt="Результаты"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Что дано

</div>

8 июля 2016 года в Steam появилась находка **xzs**. На картинке `Sign_SecretMorse` из файлов игры удалось прочитать слово. В записи есть ответ без таблицы букв.<br>8 июля 2016, xzs <a href="https://steamcommunity.com/app/304430/discussions/0/365172547941461181/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 8 июля 2016, xzs"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## По шагам

</div>

### 1. Разделите знаки на группы

28 сентября 2026 года <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Аватар Kappa">&nbsp;**Kappa** записал группы через пробел. Перенесите каждую группу в отдельную клетку. Короткая черта означает точку, длинная означает тире. Сценарий насчитает 25 знаков в восьми группах.<br>28 сентября 2026, Kappa <a href="https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 28 сентября 2026, Kappa"></a>

<p align="center">
<img src="result/1_groups.png" width="760" alt="Восемь групп из 25 знаков">
</p>

### 2. Запишите под каждой группой букву

Используйте соответствия `--. G`, `.-.. L`, `.- A`, `-.. D`, `-... B`. Читайте слева направо. Последние три группы повторяют группы 2, 3 и 4. Сценарий сверит слово с ответом **xzs**.<br>8 июля 2016, xzs <a href="https://steamcommunity.com/app/304430/discussions/0/365172547941461181/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 8 июля 2016, xzs"></a>

<p align="center">
<img src="result/2_letters.png" width="760" alt="Восемь групп дают слово GLADBLAD">
</p>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Где увидеть надпись

</div>

25 апреля 2020 года в чате появился вопрос Pickle о месте надписи. 8 мая 2026 года в записи <img src="../../media/faces/4d9bb52582b5b43a.avif" width="20" height="20" align="absmiddle" alt="Аватар EropKol">&nbsp;**EropKol** описан прыжок у стены возле сферы. До неё добираются на подлодке.<br>25 апреля 2020, Pickle <a href="https://discord.com/channels/460626942190813184/461275582970462209/703402044249342012"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 25 апреля 2020, Pickle"></a><br>8 мая 2026, Ероп <a href="https://discord.com/channels/460626942190813184/460626942190813186/1502324005242409052"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 8 мая 2026, Ероп"></a>

24 сентября 2026 года в Steam появилась инструкция Fortisq Studio. Встаньте на выступ у левой стены. Трижды сойдите с него и вернитесь. После четвёртого входа подождите две минуты. 28 сентября <img src="../../media/faces/5fc54e409c5e9f18.avif" width="20" height="20" align="absmiddle" alt="Аватар Kappa">&nbsp;**Kappa** объяснил, почему надпись проявляется медленно.<br>24 сентября 2026, Fortisq Studio <a href="https://steamcommunity.com/app/304430/discussions/0/572675720491528157/#c594068102506991599"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 24 сентября 2026, Fortisq Studio"></a><br>28 сентября 2026, Kappa <a href="https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 28 сентября 2026, Kappa"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Что не сработало

</div>

18 октября 2020 года в чате появилось предложение abho проверить слово на принтере. Попытка <img src="../../media/faces/7cfdef2424adc3f2.avif" width="20" height="20" align="absmiddle" alt="Аватар ghaith">&nbsp;**ghaith** не удалась.<br>18 октября 2020, abho <a href="https://discord.com/channels/460626942190813184/461275582970462209/767185947783069707"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 18 октября 2020, abho"></a><br>18 октября 2020, ghaith <a href="https://discord.com/channels/460626942190813184/461275582970462209/767186776456036353"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 18 октября 2020, ghaith"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Открытые вопросы

</div>

Что означает слово? Этот вопрос есть в сообщении **xzs** от 8 июля 2016 года. 16 июля в ответе Talhante появилась ссылка на сайт художника. 22 сентября 2026 года в записи pex указано имя Tobias Biehl. Зачем слово поместили на стену, в переписке не сказано.<br>8 июля 2016, xzs <a href="https://steamcommunity.com/app/304430/discussions/0/365172547941461181/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 8 июля 2016, xzs"></a><br>16 июля 2016, Talhante <a href="https://steamcommunity.com/app/304430/discussions/0/365172547948628597/?ctp=2#c366298942108152943"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 16 июля 2016, Talhante"></a><br>22 сентября 2026, pex <a href="https://discord.com/channels/460626942190813184/461275582970462209/1552070816743825479"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 22 сентября 2026, pex"></a>

<img src="../../.github/readme/links/divider-solutions-game_world-1.svg" width="100%" alt="">

<div align="center">

## Файлы в этой папке

</div>

<!-- files -->

<div align="center">

| Файл · Что это · Откуда |
| :--- |
| <code>materials/<wbr>sign.txt</code> <a href="materials/sign.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · materials/sign.txt"></a><br>Восемь групп в записи Kappa<br>Восстановлено для этой карты, основа: Kappa<br>28 сентября 2026, Kappa <a href="https://discord.com/channels/460626942190813184/460626942190813186/1554086058730459176"><img src="../../.github/readme/links/link-message-ru.avif" height="28" alt="Сообщение · Discord, 28 сентября 2026, Kappa"></a> |
| <code>scripts/<wbr>morse_<wbr>sign.py</code> <a href="scripts/morse_sign.py"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · scripts/morse_sign.py"></a><br>Прочитать знаки Морзе<br>Восстановлено для этой карты, основа: xzs<br>8 июля 2016, xzs <a href="https://steamcommunity.com/app/304430/discussions/0/365172547941461181/"><img src="../../.github/readme/links/link-discussion-ru.avif" height="28" alt="Обсуждение · Steam, 8 июля 2016, xzs"></a> |
| <code>result/<wbr>1_<wbr>groups.png</code> <a href="result/1_groups.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/1_groups.png"></a><br>Восемь групп из 25 знаков<br>Результат `scripts/morse_sign.py` |
| <code>result/<wbr>2_<wbr>letters.png</code> <a href="result/2_letters.png"><img src="../../.github/readme/links/link-image-ru.avif" height="28" alt="Изображение · result/2_letters.png"></a><br>Восемь групп дают слово GLADBLAD<br>Результат `scripts/morse_sign.py` |
| <code>result/<wbr>word.txt</code> <a href="result/word.txt"><img src="../../.github/readme/links/link-file-ru.avif" height="28" alt="Файл · result/word.txt"></a><br>Группы знаков и буквы<br>Результат `scripts/morse_sign.py` |

</div>

<!-- /files -->

<img src="../../.github/readme/links/divider-solutions-game_world-2.svg" width="100%" alt="">

<div align="center">

## Страницы и программы, у которых есть свой сайт

</div>

<!-- links -->

<div align="center">

| Ссылка · Автор · Что это |
| :--- |
| **Morse Code World** <a href="https://morsecode.world/international/translator.html"><img src="../../.github/readme/links/link-web-ru.avif" height="28" alt="Страница · Morse Code World"></a><br>Проверить пробелы и восемь букв |

</div>

<!-- /links -->

<p align="center"><a href="../../README.ru.md"><img src="../../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="README.md"><img src="../../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="README.da.md"><img src="../../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a></p>
