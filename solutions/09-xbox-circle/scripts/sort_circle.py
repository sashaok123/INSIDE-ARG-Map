"""Build the Xbox circle. Run python scripts/sort_circle.py
REBUILT for the INSIDE ARG map after Pitch Bright, DAD3ANK, Sean and members with deleted accounts, 26 June to 5 July 2018.
Writes four diagrams and a row index to out. The order within tied widths comes from the players' diagrams."""
from collections import defaultdict
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "materials"
OUT = ROOT / "out"
INK, PAPER, GOLD, LINE = "#10191e", "#f4ebd7", "#ffb050", "#405158"
PALETTE = {"-":"#193951", "/":"#e55e42", ".":"#ffb050"}
BMP = {"-":(0,83,168), "/":(255,0,0), ".":(255,127,0)}

GLYPHS = {
    "0":"0e11131519110e", "1":"040c040404040e", "2":"0e11010204081f", "3":"1e01010e01011e",
    "4":"02060a121f0202", "5":"1f10101e01011e", "6":"0e10101e11110e", "7":"1f010204080808",
    "8":"0e11110e11110e", "9":"0e11110f01010e", "A":"0e11111f111111", "C":"0f10101010100f",
    "D":"1e11111111111e", "E":"1f10101e10101f", "F":"1f10101e101010", "I":"0e04040404040e",
    "L":"1010101010101f", "N":"11191915131311", "O":"0e11111111110e", "P":"1e11111e101010",
    "R":"1e11111e141211", "S":"0f10100e01011e", "T":"1f040404040404", "U":"1111111111110e",
    "V":"11111111110a04", "W":"1111111515150a", "!":"04040404040004", "'":"04040800000000",
    "-":"0000001f000000", "+":"0004041f040400", "=":"00001f001f0000", "?":"0e110102040004",
}


def label(draw, text, x, y, size, colour):
    for i, char in enumerate(str(text)):
        left = x + (i * 6 - len(str(text)) * 3) * size + size // 2
        for r, value in enumerate(bytes.fromhex(GLYPHS[char])):
            for c in range(5):
                if value & (16 >> c):
                    u, v = left + c * size, y + r * size - 7 * size // 2
                    draw.rectangle((u, v, u + size - 1, v + size - 1), fill=colour)


def margin(line):
    for gap in range(18):
        if line[gap]==line[-1-gap]=="/":
            return gap
    raise ValueError("a long line has no symmetric pair of slashes")


def collect():
    source = DATA / "members/2018-06-26_Pitch-Bright_Master_Morse_36.txt"
    raw = source.read_text(encoding="ascii").splitlines()
    if len(set(raw))!=47 or len(raw)!=47 or any(set(s)-set("-./") or not 1<=len(s)<=36 for s in raw):
        raise ValueError("expected 47 distinct printer lines")
    long = sorted(line for line in raw if len(line)==36)
    if len(long)!=35 or long[0]!="-"*14+"/"*8+"-"*14:
        raise ValueError("expected 35 long lines and the repeated end row")
    return dict(enumerate(long,101))


def halves(lines):
    order = {}
    for row in (DATA / "ties.txt").read_text(encoding="ascii").splitlines():
        gap, *ids = map(int,row.split())
        order[gap] = ids
    widths = defaultdict(list)
    for number,line in lines.items():
        widths[margin(line)].append(number)
    widths[margin(lines[101])].append(101)
    few, many = [], []
    for gap,ids in sorted(widths.items(),reverse=True):
        if len(ids)%2:
            raise ValueError("a width has an odd number of rows")
        if len(ids)>2:
            ids = order[gap]
            if sorted(ids)!=sorted(widths[gap]):
                raise ValueError("the row labels do not match the width")
        else:
            ids = sorted(ids,key=lambda n:lines[n].count("/"))
        half = len(ids)//2
        if max(lines[n].count("/") for n in ids[:half])>min(lines[n].count("/") for n in ids[half:]):
            raise ValueError("the halves disagree with the slash counts")
        few.extend(ids[:half])
        many.extend(ids[half:])
    return few,many


def assemble():
    lines = collect()
    few,many = halves(lines)
    lower = []
    for gap in sorted(set(margin(lines[n]) for n in few)):
        lower.extend(n for n in few if margin(lines[n])==gap)
    first = many + lower
    final = first.copy()
    for index in (25,27):
        final[index],final[index+1] = final[index+1],final[index]
    rows = [lines[n] for n in final]
    expected = Image.open(DATA / "members/2018-07-03_deleted-account_xbox_long_rearranged.bmp").convert("RGB")
    if expected.size!=(36,36) or expected.tobytes()!=bytes(v for row in rows for sign in row for v in BMP[sign]):
        raise ValueError("the grid differs from the posted bitmap")
    return lines, few, many, first, final, rows


def grid(rows, name, ids=None, split=False, mark=False):
    step = 36
    left = 184 if ids else 36
    height = (len(rows)+2)*step + (72 if split else 0)
    image = Image.new("RGB", (left+37*step,height), INK)
    draw = ImageDraw.Draw(image)
    draw.rectangle((2,2,image.width-3,image.height-3), outline=LINE,width=4)
    for r,row in enumerate(rows):
        y = (r+1)*step + (72 if split and r>=18 else 0)
        if ids:
            changed = mark and 25<=r<=28
            label(draw,ids[r],90,y+18,4,GOLD if changed or ids[r]==101 else PAPER)
            if changed:
                draw.rectangle((147,y+1,163,y+step-2),fill=GOLD)
        for c,sign in enumerate(row):
            x = left+c*step
            draw.rectangle((x,y,x+step-2,y+step-2),fill=PALETTE[sign])
    image.save(OUT/name)


def solve():
    lines, few, many, first, final, rows = assemble()
    OUT.mkdir(exist_ok=True)
    grid(list(lines.values()),"1_sorted.png",list(lines))
    grid([lines[n] for n in few+many],"2_halves.png",few+many,split=True)
    grid([lines[n] for n in first],"3_first.png",first,mark=True)
    grid(rows,"4_circle.png",final,mark=True)
    text = "row  first  final  margin  final string\n"
    for i,(old,new,row) in enumerate(zip(first,final,rows),1):
        text += f"{i:02}   {old}    {new}    {margin(row):2}      {row}\n"
    (OUT/"order.txt").write_bytes(text.encode("ascii"))
    print("47 distinct lines | 35 long + 12 short | use 101 twice")
    print("Margins from the rim:",*(margin(lines[n]) for n in many))
    print("Rows 26-29:",*first[25:29],"->",*final[25:29])
    print("CHECK ok: 36 x 36, all 1296 signs match the 3 July bitmap")


if __name__=="__main__":
    try:
        solve()
    except (ValueError, KeyError, OSError, IndexError) as error:
        print("CHECK FAILED:",error)
        raise SystemExit(1)
