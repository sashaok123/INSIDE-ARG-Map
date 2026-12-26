"""Read the eight groups on the wall. Run python scripts/morse_sign.py
REBUILT for the INSIDE ARG map after the post by xzs, 8 July 2016.
Writes diagrams and a text record in out.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "materials"
OUT = ROOT / "out"
INK, GOLD, LIGHT, FAINT, BOX = "#10191e", "#ffad46", "#f6eddc", "#96aeb3", "#30464e"


def mark(draw, x, y, text, size, color=LIGHT):
    draw.text((x, y), str(text), fill=color, anchor="mm", font=ImageFont.load_default(size=size))


def board(width, height):
    image = Image.new("RGB", (width, height), INK)
    draw = ImageDraw.Draw(image)
    draw.rectangle((2, 2, width-3, height-3), outline=BOX, width=4)
    return image, draw


def check(ok, message):
    if not ok:
        raise ValueError(message)


def show(groups, letters, name):
    image, draw = board(1584, 300 if letters else 184)
    for i, group in enumerate(groups):
        x = 120 + i*192
        mark(draw, x, 49, i+1, 40, FAINT)
        width = sum(44 if s=="-" else 18 for s in group)+11*(len(group)-1)
        left = x-width//2
        for s in group:
            if s == "-":
                draw.rectangle((left,107,left+43,123), fill=LIGHT)
                left += 55
            else:
                draw.ellipse((left,106,left+17,123), fill=LIGHT)
                left += 29
        if letters:
            mark(draw, x, 224, letters[i], 89, GOLD)
        if i:
            draw.line((x-96,25,x-96,image.height-25), fill=BOX, width=3)
    image.save(OUT/name)


def solve():
    alphabet = ".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..".split()
    groups = (DATA/"sign.txt").read_text(encoding="ascii").split()
    letters = "".join(chr(65+alphabet.index(part)) for part in groups)
    check(letters=="GLADBLAD" and sum(map(len,groups))==25, "the eight groups differ from the wall")
    show(groups, "", "1_groups.png")
    show(groups, letters, "2_letters.png")
    lines = [f"{i}  {g:4}  {c}" for i,(g,c) in enumerate(zip(groups, letters),1)]
    report = "\n".join(lines+[letters])+"\n"
    (OUT/"word.txt").write_bytes(report.encode("ascii"))
    print(report,end="")
    print("CHECK ok: 25 marks, 8 groups, GLADBLAD")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
