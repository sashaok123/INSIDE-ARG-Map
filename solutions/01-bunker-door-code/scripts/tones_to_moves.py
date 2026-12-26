"""Convert the posted symbols to lever moves. Run python scripts/tones_to_moves.py
REBUILT for the INSIDE ARG map after i_hate_drm (23 July 2016), BHKR and grky (15 October 2023).
Writes four diagrams and all 14 starts to out. No sound or game files are needed."""
from itertools import product
from math import cos, pi, sin
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "materials"
OUT = ROOT / "out"
INK, GOLD, PAPER, MUTED, LINE = "#10191e", "#ffb050", "#f4ebd7", "#95a7aa", "#405158"

GLYPHS = {
    "0":"0e11131519110e", "1":"040c040404040e", "2":"0e11010204081f", "3":"1e01010e01011e",
    "4":"02060a121f0202", "5":"1f10101e01011e", "6":"0e10101e11110e", "7":"1f010204080808",
    "8":"0e11110e11110e", "9":"0e11110f01010e", "A":"0e11111f111111", "C":"0f10101010100f",
    "F":"1f10101e101010", "=":"00001f001f0000", "L":"1010101010101f", "R":"1e11111e141211", "U":"1111111111110e",
}


def label(draw, text, x, y, size, colour):
    for i, char in enumerate(str(text)):
        left = x + (i * 6 - len(str(text)) * 3) * size + size // 2
        for r, value in enumerate(bytes.fromhex(GLYPHS[char])):
            for c in range(5):
                if value & (16 >> c):
                    u, v = left + c * size, y + r * size - 7 * size // 2
                    draw.rectangle((u, v, u + size - 1, v + size - 1), fill=colour)


def arrow(draw, move, x, y, colour):
    outline = [(0,-40), (36,-4), (26,6), (7,-13), (7,38), (-7,38), (-7,-13), (-26,6), (-36,-4)]
    dx, dy = {"U":(1,0), "R":(0,1), "L":(0,-1)}[move]
    draw.polygon([(x + dx*u - dy*v, y + dy*u + dx*v) for u,v in outline], fill=colour)


def panel(width, height):
    image = Image.new("RGB", (width, height), INK)
    draw = ImageDraw.Draw(image)
    draw.rectangle((3, 3, width-4, height-4), outline=LINE, width=5)
    return image, draw


def strip(top, moves, name):
    image, draw = panel(1680, 360)
    for i, (tag, move) in enumerate(zip(top, moves)):
        x = 112 + i * 112
        label(draw, tag, x, 66, 6, MUTED)
        arrow(draw, move, x, 180, GOLD)
        label(draw, move, x, 290, 10, PAPER)
    image.save(OUT / name)


def wheel(code):
    image, draw = panel(1280, 1280)
    draw.ellipse((146,146,1134,1134), outline=LINE, width=7)
    for i, move in enumerate(code):
        angle = i * pi / 7
        x, y = 640 + round(494*sin(angle)), 640 - round(494*cos(angle))
        tone = GOLD if i in (0,7) else PAPER
        draw.ellipse((x-81,y-81,x+81,y+81), fill=INK, outline=tone if i in (0,7) else LINE, width=6)
        arrow(draw, move, x, y, tone)
        label(draw, i+1, 640 + round(348*sin(angle)), 640 - round(348*cos(angle)), 7, tone)
    draw.arc((483,483,797,797), -148, 142, fill=GOLD, width=14)
    draw.polygon([(490,702),(507,787),(567,741)], fill=GOLD)
    label(draw, 14, 640, 640, 15, PAPER)
    image.save(OUT / "2_starts.png")


def overlap(a, b, split):
    image, draw = panel(1680, 530)
    for r, row in enumerate([a,b,a[split:]+b[:split]]):
        y = (94,228,418)[r]
        label(draw, (21,22,"=")[r], 112, y, 10, PAPER)
        for i, move in enumerate(row):
            x = 274 + 98*i
            lit = (i>=split, i<split, i<len(a)-split)[r]
            colour = GOLD if lit and r!=1 else PAPER if lit or r==2 else MUTED
            label(draw, move, x, y, 12, colour)
            if lit or r==2:
                draw.line((x-47,y+60,x+47,y+60),fill=colour,width=6)
    draw.line((48,326,1632,326),fill=LINE,width=4)
    image.save(OUT / "4_overlap.png")


def solve():
    first, guide = (DATA / "starts.txt").read_text(encoding="ascii").split()
    notes, signs = (DATA / "tones.txt").read_text(encoding="ascii").split()
    code = "".join({"A":"R","C":"U","F":"L"}[c] for c in notes)
    arrows = signs.translate(str.maketrans(">^<","RUL"))
    if len(code)!=14 or code!=arrows or first!="UUURLLLUURLRRR" or guide!="UURLRRRUUURLLL":
        raise ValueError("the archived transcriptions disagree")
    turns = [code[i:]+code[:i] for i in range(14)]
    starts = turns[turns.index(guide):] + turns[:turns.index(guide)]
    published = (DATA / "members/2023-10-15_grky_orig_combos.txt").read_text(encoding="ascii").split()
    if starts!=published or len(set(starts))!=14 or starts[7]!=first or starts[4]!=code:
        raise ValueError("the 14 starts do not match the published lists")
    trials = (DATA / "members/2023-10-15_BHKR_combos.txt").read_text(encoding="ascii").splitlines()
    expected = []
    for choices in product("URL",repeat=4):
        trial = list(guide)
        for p, value in zip((2,4,11,12),choices):
            trial[p-1] = value
        expected.append("".join(trial))
    if [row.split() for row in trials]!=[[str(i),s] for i,s in enumerate(expected,1)]:
        raise ValueError("the 81 numbered trials do not match")
    a,b = [t.split()[1] for t in trials[20:22]]
    hits = [(i,(a+b)[i:i+14]) for i in range(15) if (a+b)[i:i+14] in starts]
    if hits!=[(11,"LLLUURLRRRUUUR")]:
        raise ValueError("the two trials do not yield the reported overlap")
    OUT.mkdir(exist_ok=True)
    strip(range(1,15),first,"1_moves.png")
    wheel(guide)
    strip(notes,code,"3_tones.png")
    overlap(a,b,hits[0][0])
    listing = "\n".join(f"{i:02}  {s}" for i,s in enumerate(starts,1))
    (OUT / "starts.txt").write_bytes((listing+"\n").encode("ascii"))
    print("ZZZZZZach",first," / fqpl",guide," / i_hate_drm",code)
    print(listing)
    print("81 trials | 21:",a,"| 22:",b)
    print("15 windows | 1 match:",a[-3:],"+",b[:11],"=",hits[0][1])
    print("CHECK ok: 14 starts match grky, 21 + 22 give start 12")


if __name__ == "__main__":
    try:
        solve()
    except (ValueError, KeyError, OSError, IndexError) as error:
        print("CHECK FAILED:",error)
        raise SystemExit(1)
