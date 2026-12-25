<p align="center">
<a href="your-own-copy.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-en-light.avif"><img src="../.github/readme/lang-en-dark.avif" height="39" alt="English"></picture></a>
<a href="your-own-copy.da.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-da-light.avif"><img src="../.github/readme/lang-da-dark.avif" height="39" alt="Dansk"></picture></a>
<a href="your-own-copy.ru.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/lang-ru-now-light.avif"><img src="../.github/readme/lang-ru-now-dark.avif" height="39" alt="Русский"></picture></a>
</p>

<h1><img src="../.github/readme/banner-copy-ru.avif" width="100%" alt="Запустить у себя. Весь сайт на своём компьютере"></h1>

<p align="center">
<a href="../README.ru.md">Главная</a> |
<a href="solved-puzzles.ru.md">Решённые загадки</a> |
<a href="still-open.ru.md">Ещё не решено</a> |
<a href="stickers.ru.md">Стикеры</a> |
<a href="cut-from-the-game.ru.md">Вырезано из игры</a> |
<a href="thanks.ru.md">Благодарности</a> |
<b>Запустить у себя</b>
</p>

Сайт состоит из готовых файлов. Ему нужен только веб-сервер: открыть `index.html` двойным щелчком не получится. Если установлены Git и Python, выполните три команды:

```sh
git clone --depth 1 https://github.com/sashaok123/INSIDE-ARG-Map.git
cd INSIDE-ARG-Map
python -m http.server
```

На macOS и Linux последняя команда может называться `python3 -m http.server`. Потом откройте http://localhost:8000. Скачается несколько сотен мегабайт, в основном картинки.

<a id="folders"></a>

<div align="center">

## Что лежит в папках

</div>

<div align="center">

| Папка | Что внутри |
| :--- | :--- |
| `data/` | находки, сообщения и связи в JSON, сжатом gzip |
| `data/files/` | файлы для скачивания, о них ниже |
| `find/`, `sticker/` | по маленькой странице на каждую находку и каждый стикер |
| `media/` | картинки и ролики |
| `pages/` | страницы, которые можно читать прямо на GitHub |
| `solutions/` | решённые загадки, которые можно пройти заново, с файлами и скриптами |
| `js/`, `css/`, `fonts/`, `start/` | скрипты, оформление, шрифты и фоновые картинки |
| `live/` | список стикеров, который игроки ведут на GitHub, он проверяется раз в день |

</div>

---

<a id="files"></a>

<div align="center">

## Только находки

</div>

Чтобы работать с находками, весь сайт не нужен. На странице [Об этой карте](https://sashaok123.github.io/INSIDE-ARG-Map/?lang=ru#view=about) они лежат в JSON, там же строки принтера простым текстом и все находки в виде книги. Если захотите сделать из этого что-то своё, берите.

<p align="center">
<a href="../README.ru.md"><picture><source media="(prefers-color-scheme: light)" srcset="../.github/readme/button-front-ru-light.avif"><img src="../.github/readme/button-front-ru-dark.avif" height="44" alt="На главную"></picture></a>
</p>

<p align="center">
Предыдущая страница: <a href="thanks.ru.md">Благодарности</a>
</p>
