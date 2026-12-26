"""Run Acorn for 42 generations and invert the selected pixels. Run python scripts/life_42.py.
REBUILT for the INSIDE ARG map after the messages of 4987372, 10 June 2021, and DarkMatter, 26 January 2023.
Writes 3_base.png, 3_mask.png, 3_life.png, 4_inverted.png and 4_detail.png in out."""
from collections import Counter
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops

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

def panel(image, path):
    sheet = Image.new("RGB", (720, 720), "#10191e")
    sheet.paste(image.resize((672, 672), Image.Resampling.NEAREST), (24, 24))
    sheet.save(OUT / path)


def generation(live):
    counts = Counter((x + dx, y + dy) for x, y in live
                     for dx in (-1, 0, 1) for dy in (-1, 0, 1) if dx or dy)
    return {point for point, n in counts.items() if n == 3 or n == 2 and point in live}


def diagram(seed, mask):
    sheet, draw = canvas(1020, 566)
    for y in range(3):
        for x in range(7):
            u, v = 42 + x * 48, 227 + y * 48
            draw.rectangle((u, v, u + 43, v + 43), fill=GOLD if (x, y) in seed else PANEL)
    label(draw, "0", 208, 49, 5, GOLD)
    arrow(draw, 401, 294, 503)
    label(draw, "42", 760, 49, 5, GOLD)
    label(draw, "7", 208, 526, 4, BLUE)
    label(draw, str(mask.histogram()[255]), 760, 526, 4, BLUE)
    sample = Image.new("RGB", (42, 42), PANEL)
    sample.paste(PAPER, mask=mask)
    sheet.paste(sample.resize((420, 420), Image.Resampling.NEAREST), (550, 83))
    sheet.save(OUT / "3_life.png")


def main():
    src = DATA / "members"
    raw = (src / "2023-02-13_DarkMatter_4_bmp_fixed.txt").read_bytes()
    text = (src / "2019-04-15_Rozza_image_data.txt").read_bytes()
    if raw != text.replace(b"\r\n", b"\n").replace(b" ", b"\x00") or len(raw) != 5429:
        raise ValueError("Check the 5429 bytes of DarkMatter's fragment.")
    marker = 54 + 26 * 128 + 37 * 3
    with Image.open(BytesIO(raw[:marker] + b"\x00\x00\xff" + raw[marker:])) as bmp:
        image = bmp.convert("RGB")
    if image.size != (42, 42) or image.getpixel((37, 15)) != (255, 0, 0):
        raise ValueError("Check the red marker at (37, 15).")
    print(f"Marker at byte {marker}: 00 00 FF, x=37, y=15")
    seed = {(1, 0), (3, 1), (0, 2), (1, 2), (4, 2), (5, 2), (6, 2)}
    live = seed
    for _ in range(42):
        live = generation(live)
    left, top = min(x for x, y in live), min(y for x, y in live)
    shape = {(x - left, y - top) for x, y in live}
    width = max(x for x, y in shape) + 1
    height = max(y for x, y in shape) + 1
    print(f"Generation 42: {len(live)} cells in {width} x {height}")
    lights = {(x, y) for x in range(42) for y in range(42) if image.getpixel((x, y)) == (245, 245, 245)}
    positions = [(x, y) for x in range(43 - width) for y in range(43 - height)
                 if all((u - x, v - y) in shape for u, v in lights)]
    print(f"{(43-width)*(43-height)} positions, {len(positions)} cover all {len(lights)} light pixels: {positions}")
    if (len(live), width, height, len(lights)) != (92, 30, 15, 31) or positions != [(2, 13)]:
        raise ValueError("The mask does not match the acorn.")
    dx, dy = positions[0]
    mask = Image.new("L", image.size)
    for x, y in shape:
        mask.putpixel((x + dx, y + dy), 255)
    inverted = ImageChops.difference(image, mask.convert("RGB"))
    image.save(OUT / "3_base.png")
    mask.save(OUT / "3_mask.png")
    diagram(seed, mask)
    inverted.save(OUT / "4_inverted.png")
    panel(inverted, "4_detail.png")
    print("CHECK ok: 92 pixels inverted, 31 of them light grey.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        main()
    except (OSError, ValueError, KeyError, IndexError) as error:
        print(f"CHECK FAILED: {error}")
        raise SystemExit(1)
