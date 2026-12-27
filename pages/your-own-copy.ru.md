<a id="top"></a>

<p align="center">
<a href="../README.ru.md"><img src="../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="your-own-copy.md"><img src="../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="your-own-copy.da.md"><img src="../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский">
</p>

<h1><img src="../.github/readme/banner-copy-ru.avif" width="100%" alt="Запустить у себя. Весь сайт на своём компьютере"></h1>

Для сайта нужен локальный веб-сервер.<br>
Сначала установите Git и Python.

Выполните команды в PowerShell.

1. `git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git`
2. `Set-Location INSIDE-ARG-Map`
3. `python -m http.server --bind 127.0.0.1`

`http://127.0.0.1:8000/`

<p align="center">
<a href="http://127.0.0.1:8000/"><img src="../.github/readme/links/jump-map-ru.avif" width="449" alt="Откройте карту на своём компьютере."></a>
</p>

На macOS и Linux после загрузки выполните `cd INSIDE-ARG-Map` и `python3 -m http.server --bind 127.0.0.1`.

<a id="folders"></a>

## Что лежит в папках

- `data/`<br>
  находки, сообщения и связи в JSON, сжатом gzip
- `data/files/`<br>
  файлы для скачивания, о них ниже
- `find/`, `sticker/`<br>
  по маленькой странице на каждую находку и каждый стикер
- `media/`<br>
  Картинки и звуки.<br>
У роликов и полноразмерных картинок отдельное хранилище.
- `pages/`<br>
  страницы, которые можно читать прямо на GitHub
- `solutions/`<br>
  решённые загадки, которые можно пройти заново, с файлами и скриптами
- `js/`, `css/`, `fonts/`, `start/`<br>
  скрипты, оформление, шрифты и фоновые картинки
- `live/`<br>
  список стикеров, который игроки ведут на GitHub, он проверяется раз в день

<img src="../.github/readme/links/divider-your-own-copy-1.svg" width="100%" alt="">

<a id="files"></a>

## Только находки

Чтобы работать с находками, весь сайт не нужен.<br>
На странице **Об этой карте** они лежат в JSON, там же строки принтера простым текстом и все находки в виде книги.<br>
Если захотите сделать из этого что-то своё, берите.

<p align="center">
<a href="https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=about"><img src="../.github/readme/links/jump-about-ru.avif" width="449" alt="Об этой карте"></a>
</p>

<a id="data"></a>

## Данные для роликов

### `data/people.json`

У каждого участника один ключ `id`.<br>
В `lists.stickers` дела сгруппированы по площадкам.<br>
В `lists.arg.items` перечислены шаги участника.<br>
Для каждого шага указаны загадка, вклад и источник.<br>
Массив `arg_order` задаёт порядок имён.

<a href="../data/people.json"><img src="../.github/readme/links/link-file-ru.avif" height="28" alt="data/people.json"></a>

Участники из начала страницы ARG отмечены значением `true` в поле `lists.arg.core`.<br>
В поле `lists.arg.text` кратко описан вклад участника.

### `data/hunt.json`

В `arrivals` указаны номер стикера, знак, место, дата и источник.<br>
В `sum` номера и места посчитаны отдельно.<br>
В `reported` собраны сообщения без фото.<br>
В `cards` описаны потери и случаи без ответа.<br>
Имена для титров есть в `credits`.

<a href="../data/hunt.json"><img src="../.github/readme/links/link-file-ru.avif" height="28" alt="data/hunt.json"></a>

Оба файла JSON записаны в UTF-8.<br>
В полях с переводами выберите `en`, `ru` или `da`.<br>
Если данных нет, стоит `null` или пустой список.

<p align="center">
<a href="sticker-hunters.ru.md"><img src="../.github/readme/links/jump-hunters-ru.avif" width="449" alt="Вклад в охоту на стикеры"></a>
<a href="puzzle-solvers.ru.md"><img src="../.github/readme/links/jump-solvers-ru.avif" width="449" alt="Вклад в разгадку ARG"></a>
<a href="sticker-hunt.ru.md"><img src="../.github/readme/links/jump-hunt-ru.avif" width="449" alt="Охота на стикеры"></a>
<a href="sticker-hunt.ru.md#credits"><img src="../.github/readme/links/jump-credits-ru.avif" width="449" alt="Для авторов роликов"></a>
</p>

<p align="center">
<a href="../README.ru.md"><img src="../.github/readme/links/nav-home-ru.avif" height="34" alt="Главная"></a> <a href="your-own-copy.md"><img src="../.github/readme/links/nav-en-en.avif" height="34" alt="English"></a> <a href="your-own-copy.da.md"><img src="../.github/readme/links/nav-da-en.avif" height="34" alt="Dansk"></a> <img src="../.github/readme/links/nav-ru-now-en.avif" height="34" alt="Русский"> <a href="#top"><img src="../.github/readme/links/nav-top-ru.avif" height="34" alt="Наверх"></a>
</p>
