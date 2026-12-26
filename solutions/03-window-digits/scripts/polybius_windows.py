"""Read the three windows in the order in which players found them. Run python scripts/polybius_windows.py
REBUILT for the INSIDE ARG map after posts by i_hate_drm and Atom, 11 and 14 July 2016.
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


def square(cells):
    image,draw = board(1040,1040)
    for n in range(1,6):
        mark(draw, 80+160*n, 80, n, 62, GOLD if n==2 else FAINT)
        mark(draw, 80, 80+160*n, n, 62, GOLD if n==1 else FAINT)
    for i, c in enumerate(cells):
        x,y = 240+i%5*160,240+i//5*160
        draw.rectangle((x-77,y-77,x+76,y+76),fill=BOX if i<5 or i%5==1 else INK,outline=BOX,width=3)
        mark(draw,x,y,c,68 if i==24 else 94,GOLD if i in (1,24) else LIGHT)
    image.save(OUT/"1_square.png")


def decode(tag, cells, number):
    lines = (DATA/("glass_"+tag+".txt")).read_text(encoding="ascii").splitlines()
    check(len(lines)==2, "each window needs two lines")
    image, draw = board(1550, 630)
    mark(draw, 775, 72, tag, 82, FAINT)
    words = []
    for n,line in enumerate(lines):
        pairs = line.split("-")
        word = ""
        for i,pair in enumerate(pairs):
            check(len(pair)==2 and set(pair)<=set("12345"),"expected a column and row from 1 to 5")
            col,row = map(int,pair)
            c = cells[5*(row-1)+col-1]
            word += c[0]
            x = 775+(2*i-len(pairs)+1)*98
            y = 186+n*247
            mark(draw,x,y,pair,71)
            mark(draw,x,y+108,c,81 if c=="Y/Z" else 103,GOLD)
        words.append(word)
    image.save(OUT/f"{number}_glass_{tag}.png")
    return " ".join(words)


def solve():
    cells = list("ABCDEFGHIJKLMNOPQRSTUVWX")+["Y/Z"]
    square(cells)
    result = {tag:decode(tag,cells,i) for i,tag in enumerate(("04","4","03"),2)}
    check(result=={"04":"BUSY MONSTER","4":"MANUN KIND","03":"PITY THIS"}, "the window readings changed")
    lines = [tag+"  "+answer for tag,answer in result.items()]
    report = "\n".join(lines)+"\n"
    (OUT/"windows.txt").write_bytes(report.encode("ascii"))
    print(report,end="")
    print("CHECK ok: three windows, column first, Y chosen from Y/Z")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
