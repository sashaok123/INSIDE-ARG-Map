"""Read the iOS printer sheets. Run python scripts/sheets_to_letters.py
REBUILT for the INSIDE ARG map after Dodo0303, thingy, Pitch Bright and posts from deleted accounts, 30 June to 2 July 2018.
Prints 24 five-by-five letters in local time order and writes three diagrams to out."""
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


SHAPES = {
    (14, 17, 31, 17, 17): "A", (30, 17, 30, 17, 30): "B", (14, 17, 16, 17, 14): "C",
    (30, 17, 17, 17, 30): "D", (31, 16, 28, 16, 31): "E", (17, 17, 31, 17, 17): "H",
    (14, 4, 4, 4, 14): "I", (16, 16, 16, 16, 31): "L", (17, 27, 21, 17, 17): "M",
    (14, 17, 17, 17, 14): "O", (30, 17, 30, 16, 16): "P", (30, 17, 30, 17, 17): "R",
    (15, 16, 14, 1, 30): "S", (31, 4, 4, 4, 4): "T", (17, 17, 17, 17, 14): "U",
}


def read_hours():
    rows = (DATA / "sheets.txt").read_text(encoding="ascii").splitlines()
    hours = {}
    for line in rows:
        if not re.fullmatch(r"[0-9]{2} [01]{25}", line):
            raise ValueError("each line must have an hour and 25 sheets")
        hour, sheets = line.split()
        if hour in hours:
            raise ValueError("more than one line for hour " + hour)
        hours[hour] = [sheets[i:i + 5] for i in range(0, 25, 5)]
    if sorted(hours) != [f"{h:02}" for h in range(24)]:
        raise ValueError("expected one line for each hour from 00 to 23")
    return sorted(hours.items())


def strip(draw, bits, x, y, size, gap=0):
    for i, bit in enumerate(bits):
        left = x + i * size + gap * (i // 5)
        draw.rectangle((left, y, left + size - 3, y + size - 3),
                       fill=INK if bit == "1" else PAPER, outline=LINE, width=2)


def grid(draw, rows, x, y, size):
    draw.rectangle((x - 5, y - 5, x + 5 * size + 4, y + 5 * size + 4), fill=PAPER)
    for r, row in enumerate(rows):
        for c, bit in enumerate(row):
            left, top = x + c * size, y + r * size
            draw.rectangle((left, top, left + size - 1, top + size - 1),
                           fill=INK if bit == "1" else PAPER, outline="#b6b09e", width=1)


def show_hours(records):
    image, draw = canvas(1350, 388)
    for i, (hour, rows) in enumerate(records[1:4]):
        y = 84 + 110 * i
        draw.rectangle((39, y - 44, 1310, y + 44), fill=PANEL)
        label(draw, hour, 139, y, 8, GOLD)
        strip(draw, "".join(rows), 232, y - 20, 41)
    image.save(OUT / "1_hours.png")


def show_example(record, letter):
    hour, rows = record
    image, draw = canvas(1330, 648)
    label(draw, hour, 97, 83, 8, GOLD)
    strip(draw, "".join(rows), 196, 63, 40, 22)
    draw.line((56, 160, 1274, 160), fill=LINE, width=3)
    for j, row in enumerate(rows):
        label(draw, row, 242, 248 + j * 79, 8)
    arrow(draw, 400, 406, 475)
    grid(draw, rows, 517, 208, 79)
    arrow(draw, 955, 406, 1030)
    label(draw, letter, 1153, 406, 29, GOLD)
    image.save(OUT / "2_fives.png")


def show_message(records, answer):
    image, draw = canvas(1760, 910)
    for i, (start, end) in enumerate([(0, 8), (8, 14), (14, 24)]):
        top = 40 + i * 296
        if i:
            draw.line((56, top - 24, 1704, top - 24), fill=LINE, width=3)
        for k in range(start, end):
            x = 880 + (2 * (k - start) + 1 - (end - start)) * 84
            hour, rows = records[k]
            label(draw, hour, x, top + 18, 5, BLUE)
            grid(draw, rows, x - 70, top + 50, 28)
            label(draw, answer[k], x, top + 228, 7, GOLD)
    image.save(OUT / "3_message.png")


def solve():
    records = read_hours()
    letters = []
    for hour, rows in records:
        symbol = SHAPES.get(tuple(int(row, 2) for row in rows))
        if not symbol:
            raise ValueError("unknown five-by-five shape at hour " + hour)
        letters.append(symbol)
    answer = "".join(letters)
    for i in range(0, 24, 6):
        block = records[i:i + 6]
        print("    ".join(" " + time + "  " for time, _ in block))
        for y in range(5):
            print("    ".join(rows[y].translate(str.maketrans("10", "#.")) for _, rows in block))
        print("    ".join("  " + char + "  " for char in letters[i:i + 6]))
        print()
    if answer != "MULTIPLEPROBESDISPATCHED":
        raise ValueError("the message differs from the 24 letters posted on 1 July")
    OUT.mkdir(exist_ok=True)
    show_hours(records)
    show_example(records[0], letters[0])
    show_message(records, answer)
    print(f"{len(records)} hours, 25 sheets each, {len(set(letters))} distinct shapes")
    print("00:", " ".join(records[0][1]))
    print("CHECK ok:", answer)


if __name__ == "__main__":
    try:
        solve()
    except (OSError, ValueError, KeyError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
