"""Follow the saved loading pages. Run python scripts/hidden_text.py
REBUILT for the INSIDE ARG map after TranceFormation, gsBASE and posts from deleted accounts, 25 June 2018.
Prints both routes and writes three diagrams and the hidden lines to out."""
from pathlib import Path
import posixpath
import re

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "materials"
OUT = ROOT / "out"
INK, PAPER, GOLD, LINE = "#10191e", "#f4ebd7", "#ffb050", "#405158"
PANEL, BLUE = "#192a32", "#93cfdf"
GLYPHS = {
    "0":"0e11131519110e", "1":"040c040404040e", "2":"0e11010204081f", "3":"1e01010e01011e",
    "4":"02060a121f0202", "5":"1f10101e01011e", "6":"0e10101e11110e", "7":"1f010204080808",
    "8":"0e11110e11110e", "9":"0e11110f01010e", "A":"0e11111f111111", "B":"1e11111e11111e",
    "C":"0f10101010100f", "D":"1e11111111111e", "E":"1f10101e10101f", "H":"1111111f111111",
    "I":"0e04040404040e", "L":"1010101010101f", "M":"111b1515111111", "N":"11191915131311",
    "O":"0e11111111110e", "P":"1e11111e101010", "R":"1e11111e141211", "S":"0f10100e01011e",
    "T":"1f040404040404", "U":"1111111111110e", ":":"00040000000400",
    "a":"00000e010f110f", "c":"00000f1010100f", "d":"01010f1111110f", "e":"00000e111f100e",
    "f":"0304081e080808", "g":"00000f110f010e", "h":"10101e11111111", "i":"04000c0404040e",
    "l":"0c04040404040e", "m":"00001a15151515", "n":"00001e11111111", "o":"00000e1111110e",
    "p":"00001e111e1010", "r":"00001619101010", "s":"00000f100e011e", "t":"08081e08080906",
    "u":"0000111111110f", "v":"00001111110a04", "w":"0000111115150a", "x":"0000110a040a11",
    "y":"000011110f010e", ".":"00000000000606", "_":"0000000000001f", "/":"01010204081010",
    " ":"00000000000000", "[":"0e08080808080e", "]":"0e02020202020e",
}


def label(draw, text, x, y, size, colour=PAPER):
    for i, char in enumerate(text):
        left = x + (6 * i - 3 * len(text)) * size + size // 2
        for r, value in enumerate(bytes.fromhex(GLYPHS[char])):
            for c in range(5):
                if value & (16 >> c):
                    u, v = left + c * size, y + r * size - 7 * size // 2
                    draw.rectangle((u, v, u + size - 1, v + size - 1), fill=colour)


def canvas(width, height):
    image = Image.new("RGB", (width, height), INK)
    return image, ImageDraw.Draw(image)


def arrow(draw, x, y, end):
    draw.line((x, y, end - 8, y), fill=BLUE, width=6)
    draw.polygon([(end - 20, y - 15), (end, y), (end - 20, y + 15)], fill=BLUE)


def read_pages():
    raw = (DATA / "loading.txt").read_text(encoding="utf-8")
    parts = re.split(r"^=== (.+?) ===\n", raw, flags=re.MULTILINE)
    pages = dict(zip(parts[1::2], parts[2::2]))
    if len(pages) != 19 or len(parts) != 39:
        raise ValueError("expected 19 saved pages including both versions of LOAD_COMPLETE")
    return pages


def trace(pages, version):
    path = "index.html"
    trail, lines = [], {}
    while True:
        key = version if path == "loadSys/LOAD_COMPLETE.html" else path
        if key in trail or key not in pages:
            raise ValueError("broken redirect at " + key)
        trail.append(key)
        page = pages[key]
        target = re.search(r'<meta http-equiv="refresh" content="0; url=([^"]+)"', page)
        if not target:
            raise ValueError("missing redirect in " + key)
        for body in re.findall(r"<pre>(.*?)</pre>", page, re.S):
            for line in body.splitlines():
                if line.startswith("[aux."):
                    if path in lines:
                        raise ValueError("more than one auxiliary line in " + key)
                    lines[path] = line
        link = target.group(1)
        if link.endswith("/"):
            link += "index.html"
        path = posixpath.normpath(posixpath.join(posixpath.dirname(path), link))
        if key == version:
            return trail, path, lines


def first_picture(short, middle, dirs):
    image, draw = canvas(1344, 432)
    for y, name, text in [(86, "___________DONE.html", short), (202, "__.html", middle)]:
        draw.rectangle((42, y - 47, 1301, y + 47), fill=PANEL)
        label(draw, name, 449, y, 6)
        arrow(draw, 868, y, 956)
        label(draw, text, 1136, y, 8, GOLD)
    draw.line((60, 280, 1284, 280), fill=LINE, width=3)
    label(draw, dirs, 672, 354, 7, GOLD)
    image.save(OUT / "1_fragments.png")


def second_picture(endings, word):
    image, draw = canvas(1500, 394)
    label(draw, "LOAD_COMPLETE.html", 750, 62, 8, BLUE)
    for k, name in enumerate(endings):
        y = 175 + 130 * k
        draw.rectangle((38, y - 55, 1461, y + 55), fill=PANEL)
        label(draw, name, 521, y, 5)
        arrow(draw, 983, y, 1071)
        if k == 0:
            label(draw, "[" + word + "]", 1264, y, 7, GOLD)
        else:
            draw.ellipse((1240, y - 24, 1288, y + 24), outline=PAPER, width=5)
            draw.line((1237, y + 27, 1291, y - 27), fill=PAPER, width=5)
    image.save(OUT / "2_last_page.png")


def third_picture(names, paths, title):
    image, draw = canvas(1024, 444)
    for i, (name, path) in enumerate(zip(names, paths)):
        y = 87 + 122 * i
        draw.rectangle((40, y - 50, 983, y + 50), fill=PANEL)
        label(draw, "[dir " + name + "]", 273, y, 7)
        arrow(draw, 516, y, 625)
        label(draw, path, 804, y, 9, GOLD)
    draw.line((55, 304, 969, 304), fill=LINE, width=3)
    label(draw, title, 512, 368, 8, BLUE)
    image.save(OUT / "3_folders.png")


def solve():
    pages = read_pages()
    first = trace(pages, "loadSys/LOAD_COMPLETE (june 24).html")
    second = trace(pages, "loadSys/LOAD_COMPLETE.html")
    trail, end, lines = first
    revised, next_end, rest = second
    if len(trail) != 18 or trail[:-1] != revised[:-1] or set(trail + revised) != set(pages):
        raise ValueError("expected 17 shared pages and two versions of the last one")
    if (end, next_end) != ("comms_main_viewgate.html", "comms_main_viewgate_002.html"):
        raise ValueError("the final destinations have changed")
    if list(lines) != ["loadSys/__.html", "loadSys/___________DONE.html", "loadSys/LOAD_COMPLETE.html"]:
        raise ValueError("expected three pages with hidden lines")
    if rest != dict(list(lines.items())[:2]):
        raise ValueError("only the last hidden line should disappear")
    two, done, complete = lines.values()
    fragments = [text.split("][")[-1].split("]")[0].split(":")[0] for text in (done, complete)]
    middle = two.partition("][")[2].partition("-")[0]
    dirs = two.partition("[error:")[2]
    result = " / ".join([fragments[0], middle, fragments[1]])
    if result != "HI_ / HIDDE / HIDDEN" or dirs != "[dirs exp.][dir sys][dir dat]":
        raise ValueError("the hidden fragments or directory names differ from the posts")
    names = re.findall(r"\[dir ([a-z]+)\]", dirs)
    paths = ["/" + name + "/" for name in names]
    quoted = (DATA / "directories.txt").read_text(encoding="utf-8").splitlines()
    if paths != quoted[:2] or quoted[2:] != ["/emergency terminal link [41]/ comms redir - aux. dir conf."]:
        raise ValueError("the names or title differ from the reported pages")
    title = quoted[-1].split(" - ")[-1]
    report = [" -> ".join(route + [dest]) for route, dest, _ in (first, second)]
    report.extend(key + "\n" + value for key, value in lines.items())
    report.extend([result, dirs, " ".join(paths) + " : " + title])
    OUT.mkdir(exist_ok=True)
    (OUT / "lines.txt").write_bytes(("\n\n".join(report) + "\n").encode("utf-8"))
    first_picture(fragments[0], middle, dirs)
    second_picture((end, next_end), fragments[1])
    third_picture(names, paths, title)
    print("18 pages per route, 17 in common")
    for section in report:
        print(re.sub(r"/{5,}[^[]*", "...", section))
    print("CHECK ok: " + result + "  " + dirs)


if __name__ == "__main__":
    try:
        solve()
    except (OSError, ValueError, KeyError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
