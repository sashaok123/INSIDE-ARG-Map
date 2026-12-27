"""Build all 12 sets of posts and the shared copy for the artwork."""
import argparse
import json
from pathlib import Path
import re
import sys

BASE = Path(__file__).resolve().parent
ROOT = BASE.parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(BASE))
from preview import facts, read, HUNT, ISSUE

LANG = dict(zip("en ru da es pt-br de fr it pl ja ko zh".split(),
                "English|Русский|Dansk|Español|Português (Brasil)|Deutsch|Français|Italiano|Polski|日本語|한국어|简体中文".split("|")))
POSTS = ("short", "medium", "long", "alt", "title")
ROUTES = ("hunt", "discord", "github")
TERMS = {
    "en": ("sticker", "sign"), "ru": ("стикер", "знак"), "da": ("klistermærke", "tegn"),
    "es": ("pegatina", "signo"), "pt-br": ("adesivo", "sina"), "de": ("sticker", "zeichen"),
    "fr": ("autocollant", "signe"), "it": ("adesiv", "segn"), "pl": ("naklejk", "znak"),
    "ja": ("シール", "記号"), "ko": ("스티커", "기호"), "zh": ("贴纸", "记号"),
}


def require(cond, message):
    if not cond:
        raise ValueError(message)


def inspect_source(data, routes=None):
    n = data["places"]
    numbers = set(data["numbers"])
    cells = {(int(num)-1) % n + 1 for num in numbers}
    signs = {int(k): v for k, v in data["signs"].items()}
    require(len(numbers) == len(data["numbers"]) == data["photos"], "Check the number of photos.")
    require(cells == signs.keys() and set(signs.values()) <= set("/.-"), "Check the row of signs.")
    require(len(cells) == data["known"] == n - data["missing"], "Check the empty places.")
    series = [data[k] for k in "abc"]
    require(all(k in numbers and int(k) == int(series[0]) + i*n for i,k in enumerate(series)), "Check the example.")
    require(signs[(int(series[0])-1) % n + 1] == "/", "The three stickers must have a slash.")
    pos = data["recent_place"]
    require(data["recent"] in numbers and pos == (int(data["recent"])-1) % n + 1 and signs[pos] == ".", "Check the dot.")
    links = [data[k] for k in ROUTES]
    require(links == [HUNT, "https://discord.gg/dS7uYDNzrw", ISSUE], "Check the three addresses.")
    if routes:
        actual = {x["id"]: x["url"] for x in read(routes)["routes"]}
        require(actual == dict(zip(("website", "discord", "github"), links)), "The addresses differ from the campaign.")


def language(lang, data):
    doc = read(BASE / (lang + ".json"))
    poster = doc["poster"]
    labels = {k: text.format(**data) for k, text in poster.items()}
    if "post_ask" in doc:
        labels["ask"] = doc["post_ask"]
    labels["need"] = re.split(r"(?<=[.。])", labels["count"], maxsplit=1)[0]
    title = labels["title1"] + ("" if lang in ("zh","ja") else " ") + labels["title2"]
    require("INSIDE" in title and len(title) <= 40, f"{lang} headline length {len(title)}")
    require(set(doc["routes"]) == {"website","free","discord","talk","github","archive"}, f"{lang} captions")
    links = [data[k] for k in ROUTES]
    tags = dict(data, headline=title, links="\n".join(links)) | labels
    tags["ways"] = doc["channels"].format(**tags)
    row = {k: doc[k].format(**tags) for k in POSTS}
    row["head"] = doc["head"]
    require(len(set(doc["head"])) == 5 and len(doc["head"]) == 5, f"{lang} headings")
    require(len(row["short"]) <= 250, f"{lang} short post length {len(row['short'])}")
    for key in ("short","medium","long"):
        body = row[key]
        require(body.startswith(title), f"{lang} {key} headline")
        require(re.findall(r"https?://\S+", body) == links, f"{lang} {key} links")
        if key != "short":
            for k in ("intro","location","ask","count","send"):
                require(body.count(labels[k]) == 1, f"{lang} {key} {k}")
            for name in ("Playdead Unofficial", "twinysam", "Raezores"):
                require(name in body, f"{lang} {key} {name}")
    for key in ("short","medium","long","alt"):
        body = row[key].casefold()
        for word in TERMS[lang]:
            require(word in body, f"{lang} {key} {word}")
    for k in ("a","b","c","recent","recent_place","photos","known","places","missing"):
        require(str(data[k]) in row["long"], f"{lang} long {k}")
    for k in ("missing","places"):
        require(str(data[k]) in labels["need"], f"{lang} count {k}")
    for k in ("location", "ask", "need"):
        require(labels[k] in row["alt"], f"{lang} image description {k}")
    text = "\n\n".join(f"## {heading}\n\n{row[k]}" for heading,k in zip(doc["head"],POSTS)) + "\n"
    require(not re.search(r"[{}]|\ufffd|[A-Za-z]:[\\/](?!/)|\r",text), f"{lang} text")
    if lang == "ru":
        require("наклей" not in text.casefold(), "Check the Russian term for sticker.")
    if lang == "en":
        require("symbol" not in text.casefold(), "Check the English term for sign.")
    return doc, row, text


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2) + "\n"


def export(files, check):
    for path, content in files.items():
        if path.exists() and path.read_bytes() == content.encode("utf-8"):
            continue
        require(not check, f"Rebuild {path.name} in {path.parent.name}.")
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(content.encode("utf-8"))


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--project", type=Path, help="Read the sticker data from the project.")
    ap.add_argument("--readme", type=Path, help="Use the invitation in the site README.")
    ap.add_argument("--routes", type=Path, help="Compare the addresses with the campaign file.")
    ap.add_argument("--blind", type=Path, help="Write only the translations for independent review.")
    ap.add_argument("--check", action="store_true", help="Compare all outputs without writing files.")
    ap.add_argument("--gallery", action="store_true", help="Include all files after the artwork is ready.")
    args = ap.parse_args()
    if not __debug__:
        ap.error("Run Python without optimization to check the source data.")
    data_file = BASE / "facts.json"
    if args.project:
        p = args.project
        if not args.readme:
            ap.error("Specify --readme with --project.")
        data = facts(p/"brain/data/sticker_cards.json",p/"docs/discord/stickers/places.json",
                     p/"code/known_residues.json",args.readme)
    else:
        data = read(data_file)
    inspect_source(data, args.routes)
    print(data["photos"], "numbers,", data["known"], "places,", data["missing"], "missing")
    files = {data_file: dumps(data)}
    artwork, blind, entries = {}, {}, {}
    for lang in LANG:
        doc, row, text = language(lang, data)
        files[ROOT/lang/"text.md"] = text
        files[BASE/(lang+".json")] = dumps(doc)
        artwork[lang] = {k: doc[k] for k in ("poster","routes")}
        entries[lang] = row
        if args.blind and lang != "en":
            captions = {k: v.format(**data) for k, v in doc["poster"].items()}
            blind[lang] = {"poster": captions, "routes": doc["routes"]}
            files[args.blind/(lang+".json")] = dumps(row)
        print(lang, len(row["title"]), len(row["short"]), len(row["medium"]), len(row["long"]))
    files[BASE/"posters.json"] = dumps(artwork)
    if args.blind:
        require(not args.blind.resolve().is_relative_to(ROOT), "Keep review copies outside the share folder.")
        files[args.blind/"leaflets.json"] = dumps(blind)
    from gallery import guides
    files |= guides(ROOT, LANG, entries, data, args.gallery)
    export(files, args.check)


if __name__ == "__main__":
    main()
