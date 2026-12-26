"""Read seven Switch printer lines. Run python scripts/sheets_to_morse.py
REBUILT for the INSIDE ARG map after Sean, Neuralzen, TheMysticalBard and mechler, 1 to 6 July 2018.
Writes four diagrams and the Morse transcription to out. The controller sequence comes from Neuralzen."""
from pathlib import Path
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
    "y":"000011110f010e", ".":"0000000c0c0000", "_":"0000000000001f", "/":"01010204081010",
    " ":"00000000000000", "[":"0e08080808080e", "]":"0e02020202020e",
    "G":"0f10101311110e", "X":"11110a040a1111", "Y":"11110a04040404",
    "b":"10101e1111111e", "k":"10101214181412", "j":"0200060202120c",
    "q":"00000f110f0101", "z":"00001f0204081f", "W":"1111111515150a",
    "-":"0000001f000000", "|":"04040404040404", "#":"000a1f0a1f0a00",
    "=":"00001f001f0000", "?":"0e110102040004", "+":"0004041f040400",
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


MORSE = dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", (
    ".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. "
    "----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----."
).split()))
LETTERS = {code: letter for letter, code in MORSE.items()}
RESULTS = {
    "start": "CTRL CON DISCON", "blue": "R2G2B6", "red": "R3G1B1", "grey": "R3G3B3",
    "pink": "R5G1B5", "green": "R1G4B1", "yellow": "R3G3B0",
}


def read_line(sheets):
    if not re.fullmatch("1[01]+1", sheets):
        raise ValueError("a line needs black sheets at both ends and only 0 or 1 inside")
    rules = {"1": ".", "11": "-", "0": "", "00": " ", "000": " / "}
    groups = re.findall(r"1+|0+", sheets)
    if not all(g in rules for g in groups):
        raise ValueError("a run of identical sheets is too long")
    code = "".join(rules[g] for g in groups)
    words = ["".join(LETTERS[token] for token in word.split()) for word in code.split(" / ")]
    return code, " ".join(words)


def first_bits(sheets):
    image, d = canvas(1300, 430)
    for j, value in enumerate(sheets[:15]):
        x = 91 + 80 * j
        label(d, value, x, 65, 6, BLUE)
        d.rectangle((x - 35, 121, x + 35, 210), fill=INK if value == "1" else PAPER, outline=LINE, width=4)
    for pos in re.finditer("1+", sheets[:15]):
        left, right = 91 + 80 * pos.start(), 91 + 80 * (pos.end() - 1)
        d.line((left - 28, 230, right + 28, 230), fill=BLUE, width=4)
        label(d, "-" if left != right else ".", (left + right) // 2, 261, 9)
    for start, end, char in ((0, 8, "C"), (11, 12, "T")):
        left, right = 56 + start * 80, 126 + end * 80
        d.line((left, 320, right, 320), fill=LINE, width=4)
        label(d, char, (left + right) // 2, 374, 9, GOLD)
    image.save(OUT / "1_runs.png")


def first_message(code, text):
    image, d = canvas(1270, 680)
    for k, (word, signs) in enumerate(zip(text.split(), code.split(" / "))):
        y = 124 + k * 215
        for j, (char, group) in enumerate(zip(word, signs.split())):
            x = 635 + 100 * (2 * j + 1 - len(word))
            d.rectangle((x - 93, y - 91, x + 93, y + 91), fill=PANEL)
            label(d, group, x, y - 58, 7)
            label(d, char, x, y + 34, 10, GOLD)
    image.save(OUT / "2_words.png")


def order_diagram(order):
    image, d = canvas(1360, 438)
    for n, side in enumerate(order):
        x = 145 + n * 214
        label(d, str(n + 1), x, 63, 6, BLUE)
        d.rounded_rectangle((x - 89, 128, x + 89, 236), radius=23, fill=LINE)
        d.rectangle((x - 52, 135, x + 52, 229), fill=PANEL)
        left = x - 89 if side == "L" else x + 56
        d.rounded_rectangle((left, 127, left + 33, 237), radius=12, fill=GOLD)
        label(d, side, x, 182, 8)
        if n < 5:
            for i in range(n + 1):
                a = x - n * 16 + i * 32
                d.rectangle((a - 12, 326, a + 12, 362), fill=PAPER)
        else:
            arrow(d, x - 52, 345, x + 52)
    image.save(OUT / "3_order.png")


def colour_diagram(values):
    image, d = canvas(1440, 700)
    for i, (name, code) in enumerate(values):
        x, y = 252 + (i % 3) * 468, 184 + (i // 3) * 332
        channels = [int(c) for c in code[1::2]]
        light = tuple(c * 38 for c in channels)
        d.rectangle((x - 214, y - 144, x + 214, y + 144), fill=PANEL)
        d.rectangle((x - 214, y - 144, x + 214, y - 77), fill=light)
        label(d, name, x, y - 26, 6, PAPER)
        label(d, code, x, y + 69, 10, GOLD)
    image.save(OUT / "4_colours.png")


def solve():
    entries = [line.split() for line in (DATA / "sheets.txt").read_text(encoding="ascii").splitlines()]
    rows = dict(entries)
    if len(entries) != 7 or list(rows) != list(RESULTS):
        raise ValueError("expected a starting line and all six colours in the posted order")
    first = rows["start"]
    if len(first) != 107 or first.count("1") != 56:
        raise ValueError("expected 107 sheets, 56 black and 51 blank")
    decoded = {name: read_line(sheets) for name, sheets in rows.items()}
    values = {name: text for name, (signs, text) in decoded.items()}
    if values != RESULTS:
        raise ValueError("the Morse letters differ from the reported results")
    member = DATA / "members"
    words = (member / "2018-07-06_Neuralzen_order.txt").read_text(encoding="ascii").strip().split(", ")
    order = "".join({"Left": "L", "Right": "R"}[w] for w in words)
    if order != "RRLRLL":
        raise ValueError("the controller order differs from the reported sequence")
    table = (member / "2018-07-06_mechler_colours.txt").read_text(encoding="ascii").splitlines()
    pairs = list(values.items())[1:]
    if len(table) != 2 or [a for a, b in pairs] != table[0].lower().split() or [b for a, b in pairs] != table[1].split():
        raise ValueError("the colour rows disagree with the 6 July table")
    report = ["107 sheets: 56 black, 51 blank"]
    for name, (signs, text) in decoded.items():
        report.append(f"{name} ({len(rows[name])}): {signs} = {text}")
        if name == "start":
            report.append("Controller order from Neuralzen: " + order)
    OUT.mkdir(exist_ok=True)
    first_bits(first)
    first_message(*decoded["start"])
    order_diagram(order)
    colour_diagram(pairs)
    (OUT / "morse.txt").write_bytes(("\n".join(report) + "\n").encode("ascii"))
    print(*report, sep="\n")
    print("CHECK ok:", order, *values.values())


if __name__ == "__main__":
    try:
        solve()
    except (OSError, KeyError, ValueError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
