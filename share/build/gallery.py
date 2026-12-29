"""Write the three language guides. Link only to files in the package."""

NAV = "[English](README.md) · [Русский](README.ru.md) · [Dansk](README.da.md)"
FORMAT = ("post-square", "post-wide", "story")
COPY = {
    "en": (
        "Send a photo of your INSIDE sticker!",
        "Open the Collector’s Edition box. Leave the black paper sealed. Take one photo showing the sign and the number. If you prefer to keep the box sealed, a short note is enough.",
        "Choose where to send it",
        "[Website]({hunt}) without an account · [Playdead Unofficial on Discord]({discord}) · [GitHub archive]({github})",
        "twinysam and Raezores maintain the archive. Anyone can see your GitHub post and attachments. Keep addresses and other personal details out of the photo.",
        "Choose a post",
        "Read the community rules first. Share the request once where people collect games. Do not send the same post repeatedly.",
        "For Discord or Telegram, use the square image and the medium post. For Instagram, use the square image or the vertical story.",
        "For X, use the wide image and the short post. For Reddit, use the suggested title, the wide image and the detailed post.",
        "For Steam or a forum, use the detailed post with the wide image. For print, use the A4 PDF.",
        "Each text file includes three posts, an image description and a Reddit title. Copy the description into the alt text field.",
        "If you speak one of these languages at home, please identify any words that sound unnatural. Send the line and your suggestion through any of the three links above.",
        "Preview|Language|Posts|Leaflet|Square|Wide|Story",
        "Rebuild the posts and the gallery from the saved sticker data with",
        "Check the files with"),
    "ru": (
        "Пришлите фото своего стикера из INSIDE!",
        "Откройте коробку коллекционного издания. Не разворачивайте чёрную бумагу. Сфотографируйте знак и номер вместе. Если хотите оставить коробку запечатанной, просто сообщите об этом.",
        "Куда отправить фото",
        "[Сайт без регистрации]({hunt}) · [Сервер Playdead Unofficial в Discord]({discord}) · [Архив на GitHub]({github})",
        "Архив ведут twinysam и Raezores. На GitHub запись и вложения сразу увидят все. Оставьте за кадром адреса и другие личные данные.",
        "Как выбрать картинку и текст",
        "Сначала прочитайте правила сообщества. Разместите просьбу там, где общаются коллекционеры игр. Не рассылайте один и тот же пост много раз.",
        "Для Discord и Telegram возьмите квадратную картинку и средний пост. Для Instagram выберите квадратную картинку или вертикальную историю.",
        "Для X возьмите широкую картинку и короткий пост. Для Reddit выберите готовый заголовок, широкую картинку и подробный пост.",
        "Для Steam и форумов подойдут подробный пост и широкая картинка. Для печати возьмите PDF формата A4.",
        "В каждом файле text.md есть три поста, описание картинки и заголовок для Reddit. Скопируйте описание в поле альтернативного текста.",
        "Если это ваш родной язык, подскажите, что звучит неестественно. Пришлите строку и свой вариант любым из трёх способов выше.",
        "Картинка|Язык|Посты|Листовка|Квадрат|Широкая|История",
        "Чтобы собрать посты и галерею из сохранённых данных, запустите",
        "Для проверки запустите"),
    "da": (
        "Send et foto af dit INSIDE-klistermærke!",
        "Åbn æsken med samlerudgaven. Lad det sorte papir være lukket. Tag ét foto af tegnet og nummeret. Vil du beholde æsken forseglet, så skriv det blot.",
        "Hvor vil du sende dit foto hen?",
        "[Hjemmesiden uden konto]({hunt}) · [Playdead Unofficial på Discord]({discord}) · [Arkivet på GitHub]({github})",
        "twinysam og Raezores vedligeholder arkivet. Alle kan se dit opslag og dine vedhæftede filer på GitHub. Undgå at få adresser og andre personlige oplysninger med på billedet.",
        "Vælg et billede og en tekst",
        "Læs først gruppens regler. Del opslaget et sted, hvor folk samler på spil. Undgå at sende det samme opslag flere gange.",
        "Til Discord og Telegram passer det kvadratiske billede og den mellemlange tekst. Til Instagram kan du vælge det kvadratiske billede eller en lodret story.",
        "Til X passer det brede billede og den korte tekst. Til Reddit kan du bruge den foreslåede titel, det brede billede og den lange tekst.",
        "Til Steam og andre fora kan du bruge den lange tekst og det brede billede. Brug PDF-filen i A4 til udskrift.",
        "Hver tekstfil indeholder tre opslag, en billedbeskrivelse og en titel til Reddit. Kopiér billedbeskrivelsen til feltet med alternativ tekst.",
        "Er et af sprogene dit modersmål? Skriv gerne, hvad der lyder forkert. Send sætningen og dit forslag via et af de tre links ovenfor.",
        "Billede|Sprog|Opslag|Flyveblad|Kvadratisk|Bredt|Story",
        "Byg alle opslag og galleriet fra de gemte data med",
        "Kontrollér filerne med"),
}


def guides(root, languages, entries, data, full):
    present = {}
    for code in languages:
        for kind in FORMAT:
            options = [name for ext in ("jpg","png","jpeg")
                       if (root/code/(name := kind+"."+ext)).is_file()]
            if full and len(options) != 1:
                raise ValueError(f"Check {code}/{kind}.")
            if options:
                present[code,kind] = options[0]
    include = len(present) == len(languages)*len(FORMAT)
    files = {}
    for lang, copy in COPY.items():
        title, intro, where, links, privacy, how, rules, chat, social, printout, description, note, headings, command, check = copy
        names = headings.split("|")
        columns = names[:4] + (names[4:] if include else [])
        rows = ["| "+" | ".join(columns)+" |", "|"+" --- |"*len(columns)]
        for code, name in languages.items():
            for file in ("leaflet.png","leaflet.pdf"):
                if not (root/code/file).is_file():
                    raise FileNotFoundError(code+"/"+file)
            image = f'<img src="{code}/leaflet.png" width="120" alt="{name} · {entries[code]["title"]}">'
            cells = [f"[{image}]({code}/leaflet.png)", f"[{code.upper()} · {name}]({code}/)",
                     f"[text.md]({code}/text.md)", f"[PDF]({code}/leaflet.pdf) · [PNG]({code}/leaflet.png)"]
            if include:
                cells.extend(f"[{label}]({code}/{present[code,kind]})" for label,kind in zip(names[4:],FORMAT))
            rows.append("| "+" | ".join(cells)+" |")
        guide = ["# "+title,NAV,intro,"## "+where,links.format(**data),privacy,"## "+how,rules]
        guide.extend([chat,social,printout,description,"\n".join(rows),note,
                      command+" `python build/build.py`. "+check+" `python build/build.py --check`."])
        path = root/("README.md" if lang == "en" else "README."+lang+".md")
        files[path] = "\n\n".join(guide)+"\n"
    return files
