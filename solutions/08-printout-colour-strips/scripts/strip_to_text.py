"""Read the red, green and blue strips. Run python scripts/strip_to_text.py
REBUILT for the INSIDE ARG map after ___mh___., Sean, mechler, Pitch Bright and thingy, July 2018 and April 2019.
Writes four diagrams, the measured groups and both messages to out."""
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
    "y":"000011110f010e", ".":"00000000000606", "_":"0000000000001f", "/":"01010204081010",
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


SOURCE = DATA / "members"
FILES = ["2018-07-03_TranceFormation_index.png", "2018-07-07_Sean_secret2.png"]
ANSWERS = [
    "warning |factor 1 security passed| - |[] factors remaining| warning",
    "warning |factor 2 security passed| | [error] factors remaining| warning",
]
COLOURS = {"R": "#ff5e54", "G": "#50d38c", "B": "#5798fd"}


def red_row(image, y):
    band = image.crop((0, y, image.width, y + 1)).convert("RGB")
    if sum(n for n, (r, g, b) in band.getcolors(image.width) if r > 130 and r > max(g, b)) < 20:
        return []
    pixels = band.load()
    row = (pixels[x, 0] for x in range(band.width))
    reds = "".join("r" if r > 130 and r > max(g, b) else "." for r, g, b in row)
    lines = [[]]
    for match in re.finditer("r+", reds):
        x = (match.start() + match.end() - 1) / 2
        if lines[-1] and not 19 <= x - lines[-1][-1] <= 21.5:
            lines.append([])
        lines[-1].append(x)
    return max(lines, key=len)


def find_rows(image):
    bands = []
    for y in range(image.height):
        red = red_row(image, y)
        if len(red) < 20:
            continue
        if not bands or y > bands[-1][-1][0] + 1 or abs(red[0] - bands[-1][-1][1][0]) > 5:
            bands.append([])
        bands[-1].append((y, red))
    rows = []
    for band in bands:
        best = max(len(red) for y, red in band)
        matches = [(y, red) for y, red in band if len(red) == best]
        if len(matches) >= 2:
            rows.append(matches[len(matches) // 2])
    return rows


def read_row(image, y, red, continuation):
    pitch = (red[-1] - red[0]) / (9 * (len(red) - 1))
    first = 0 if continuation else -8
    samples = [int(red[0] + i * pitch + 0.5) for i in range(first, 9 * len(red))]
    colours = []
    for x in samples:
        rgb = image.getpixel((x, y))[:3]
        if max(rgb) < 120 or rgb.count(max(rgb)) > 1:
            raise ValueError(f"unclear colour at {x},{y}")
        colours.append("RGB"[rgb.index(max(rgb))])
    return samples, "".join(colours)


def read_sheet(index):
    with Image.open(SOURCE / FILES[index]) as image:
        if image.size != (2222, 2222) or image.mode != "RGBA":
            raise ValueError("use the full 2222 x 2222 RGBA printout")
        rows = find_rows(image)
        if len(rows) != 2 - index:
            raise ValueError("could not find the rows of red separators")
        pieces, source_lines = [], []
        for number, (y, red) in enumerate(rows):
            xs, colours = read_row(image, y, red, number > 0)
            pieces.append(colours)
            source_lines.append((y, xs, colours))
            print(f"y={y}: x={xs[0]}..{xs[-1]}, {len(red)} red marks, {len(colours)} samples")
        groups = "".join(pieces).split("R")
        if any(len(s) != 8 for s in groups):
            raise ValueError("expected eight green or blue marks per character")
        options = []
        for one in ("G", "B"):
            bits = ["".join("1" if c == one else "0" for c in group) for group in groups]
            codes = [int(b, 2) for b in bits]
            printable = sum(32 <= value <= 126 for value in codes)
            print(f"{one}=1: {printable}/{len(codes)} printable ASCII characters")
            if printable == len(codes):
                options.append((one, bits, "".join(map(chr, codes))))
        if len(options) != 1:
            raise ValueError("expected exactly one printable reading")
        one, bits, message = options[0]
        if message != ANSWERS[index]:
            raise ValueError(f"printout {index + 1} differs from the later reading")
        print(message)
        if not index:
            picture_rows(image, source_lines)
        return groups, bits, message, source_lines


def picture_rows(sheet, rows):
    image, d = canvas(1500, 508)
    for j, (y, xs, colours) in enumerate(rows):
        top = 45 + j * 235
        left = xs[0] - 1
        sample = sheet.crop((left, y - 2, left + 60, y + 3)).convert("RGB")
        label(d, "y=" + str(y), 173, top + 49, 6, BLUE)
        label(d, "x=" + str(left), 173, top + 133, 6)
        image.paste(sample.resize((1080, 90), Image.Resampling.NEAREST), (355, top))
        for x, c in zip(xs, colours):
            if x >= left + 60:
                break
            label(d, c, 364 + (x - left) * 18, top + 144, 4, COLOURS[c])
    image.save(OUT / "1_rows.png")


def show_bits(d, y, group, bits, char):
    for j, (c, bit) in enumerate(zip(group, bits)):
        x = 115 + 101 * j
        d.rectangle((x - 43, y - 107, x + 43, y - 23), fill=COLOURS[c])
        label(d, c, x, y - 65, 7, INK)
        label(d, bit, x, y + 55, 8)
    d.rectangle((887, y - 107, 968, y + 103), fill=COLOURS["R"])
    label(d, "R", 927, y - 1, 7, INK)
    arrow(d, 1005, y, 1093)
    label(d, str(ord(char)), 1223, y, 8, BLUE)
    arrow(d, 1345, y, 1418)
    label(d, char, 1530, y, 14, GOLD)


def first_example(first):
    image, d = canvas(1650, 350)
    show_bits(d, 175, first[0][0], first[1][0], first[2][0])
    image.save(OUT / "2_bits.png")


def correction(first, posted):
    image, d = canvas(1360, 530)
    label(d, posted[-6:], 326, 104, 10)
    arrow(d, 582, 104, 746)
    label(d, first[2][-7:], 1024, 104, 10, GOLD)
    d.line((58, 189, 1302, 189), fill=LINE, width=3)
    for j, index in enumerate((38, 39, 64)):
        y = 260 + j * 100
        label(d, str(index + 1), 150, y, 7, BLUE)
        label(d, first[1][index], 498, y, 7)
        arrow(d, 733, y, 817)
        label(d, str(ord(first[2][index])), 946, y, 7)
        label(d, first[2][index], 1185, y, 9, GOLD)
    image.save(OUT / "3_warning.png")


def second_example(second):
    image, d = canvas(1650, 768)
    for j, index in enumerate((0, 14)):
        y = 164 + j * 278
        show_bits(d, y, second[0][index], second[1][index], second[2][index])
    d.line((63, 607, 1587, 607), fill=LINE, width=3)
    label(d, "factod", 458, 682, 10)
    arrow(d, 733, 682, 912)
    label(d, second[2][9:15], 1185, 682, 10, GOLD)
    image.save(OUT / "4_second.png")


def solve():
    OUT.mkdir(exist_ok=True)
    first, second = read_sheet(0), read_sheet(1)
    table = (SOURCE / "2018-07-03____mh____MulProDisRGBlines.rtf.txt").read_text(encoding="ascii")
    if [row.upper() for row in re.findall("[bg]{8}", table)] != first[0]:
        raise ValueError("the first strip differs from the 67 handwritten groups")
    posted_bits = (SOURCE / "2018-07-03_mechler_bits.txt").read_text(encoding="ascii").split()
    if posted_bits != first[1][:64] + first[1][65:]:
        raise ValueError("the 66 posted bytes differ at another position")
    posted = "".join(chr(int(b, 2)) for b in posted_bits)
    print("First strip: 67 groups, 66 posted bytes. Group 65 is i.")
    first_example(first)
    correction(first, posted)
    second_example(second)
    report = []
    for index, (groups, bits, text, lines) in enumerate([first, second], 1):
        report.append(f"Sheet {index}: {text}")
        report.append("No.  x    y    RGB       Bits      ASCII")
        coords = [(x, y) for y, xs, colours in lines for x, c in zip(xs, colours) if c != "R"]
        for n, (group, value, char) in enumerate(zip(groups, bits, text)):
            x, y = coords[8 * n]
            report.append(f"{n+1:3} {x:4} {y:4}   {group}  {value}  {ord(char):3}  {char!r}")
        report.append("")
    (OUT / "groups.txt").write_bytes(("\n".join(report) + "\n").encode("ascii"))
    print("CHECK ok: 67 and 71 characters match both printouts")


if __name__ == "__main__":
    try:
        solve()
    except (OSError, KeyError, ValueError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
