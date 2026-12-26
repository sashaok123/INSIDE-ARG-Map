"""Raise the contrast of nine sticker details and arrange them in a square. Run python scripts/nine_pieces.py.
REBUILT for the INSIDE ARG map after the messages of HTML_Earth and Pitch Bright, 26 January and 1 February 2020.
Writes four illustrations including 3_square.png and the two posted readings in 4_paths.txt in out."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "materials"
OUT = ROOT / "out"
INK, PAPER, GOLD, LINE = "#10191e", "#f4ebd7", "#ffb050", "#405158"
PANEL, BLUE = "#192a32", "#93cfdf"
GLYPHS = {
    "F":"1f10101e101010",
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

LEVELS = {
    171: (160, 201), 334: (212, 226), 182: (203, 237),
    66: (213, 241), 328: (208, 226), 59: (197, 225),
    132: (227, 244), 97: (153, 178), 242: (184, 208),
}
TOTALS = [32213643, 40005517, 40489726, 42016950, 39832439, 38920971, 43458347, 31993169, 35056421]


def detail(photo, piece, low, high):
    sheet, draw = canvas(1080, 566)
    label(draw, "242", 255, 49, 5, GOLD)
    label(draw, f"{low} / {high}", 825, 49, 5, GOLD)
    sheet.paste(photo, (30, 84))
    sheet.paste(piece, (600, 84))
    arrow(draw, 502, 310, 578)
    sheet.save(OUT / "1_points.png")


def table(numbers):
    sheet, draw = canvas(960, 528)
    for i, number in enumerate(numbers):
        x, y = 25 + i % 3 * 308, 23 + i // 3 * 162
        draw.rectangle((x, y, x + 293, y + 148), fill=PANEL)
        label(draw, f"{number:03d}", x + 74, y + 73, 5)
        label(draw, str(i), x + 173, y + 73, 4, BLUE)
        label(draw, "IABCDEFGH"[i], x + 246, y + 73, 6, GOLD)
    sheet.save(OUT / "2_order.png")


def readings():
    rows = (DATA / "readings.txt").read_text(encoding="utf-8").splitlines()
    paths = [row.split("\t")[0] for row in rows]
    if paths != ["dat/534brn953f9rnd", "dat/534brn9653f9j8mmd"]:
        raise ValueError("Check the readings from March and April.")
    sheet, draw = canvas(1110, 322)
    for i, row in enumerate(paths):
        y = 85 + i * 152
        draw.rectangle((18, y - 62, 1091, y + 62), fill=PANEL)
        label(draw, ["2020-03-22", "2020-04-21"][i], 175, y, 4, BLUE)
        label(draw, row, 696, y, 6, PAPER if i == 0 else GOLD)
    sheet.save(OUT / "4_address.png")
    (OUT / "4_paths.txt").write_bytes(("\n".join(paths) + "\n").encode("ascii"))
    print("March reading:", paths[0])
    print("April address from Panda:", paths[1])


def main():
    numbers = sorted((int(p.stem) for p in DATA.glob("*.png")), key=lambda n: n % 9)
    if len(numbers) != 9 or set(numbers) != set(LEVELS):
        raise ValueError("Expected the nine numbered photos.")
    square = Image.new("L", (1350, 1350))
    for position, number in enumerate(numbers):
        with Image.open(DATA / f"{number:03d}.png") as photo:
            if photo.size != (450, 450) or photo.mode != "L" or sum(photo.tobytes()) != TOTALS[position]:
                raise ValueError(f"Check photo {number:03d}.")
            low, high = LEVELS[number]
            piece = photo.point([255 - round(255 * max(0, min(1, (v - low) / (high - low)))) for v in range(256)])
            letter = "IABCDEFGH"[position]
            print(f"{number:03d} = 9 x {number // 9} + {number % 9}   {letter}   levels {low} {high}")
            square.paste(piece, (position % 3 * 450, position // 3 * 450))
            if number == 242:
                detail(photo, piece, low, high)
    table(numbers)
    square.save(OUT / "3_square.png")
    readings()
    print("CHECK ok: nine photos in order IAB CDE FGH. The two readings come from messages.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        main()
    except (OSError, ValueError, KeyError, IndexError) as error:
        print(f"CHECK FAILED: {error}")
        raise SystemExit(1)
