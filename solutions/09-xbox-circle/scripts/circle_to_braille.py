"""Read the Xbox circle in Braille ASCII. Run python scripts/circle_to_braille.py
REBUILT for the INSIDE ARG map after Sean, Pitch Bright and a member with a deleted account on 7 July 2018.
Writes the rotation, cells, transcription and comparison with S to out. The positions come from Sean's diagram."""
from pathlib import Path
import sys

from PIL import Image, ImageDraw

sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).resolve().parent))
from sort_circle import DATA, OUT, INK, PAPER, GOLD, LINE, assemble, grid, label, margin

STARTS = (8,5,3,2,2,3,4,6,9)
COUNTS = (8,10,11,11,11,11,10,9,7)
LETTERS = "1 12 14 145 15 124 1245 125 24 245 13 123 134 1345 135 1234 12345 1235 234 2345 136 1236 2456 1346 13456 1356"
DIGITS = "356 2 23 25 256 26 235 2356 236 35"
TABLE = dict(zip((LETTERS+" "+DIGITS+" 2346 3 36").split(),"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!'-"))
RED, FAINT = "#ff795b", "#98aeb4"


def read(rows):
    inside = {(r,35-c) for c,line in enumerate(rows) for r,sign in enumerate(line)
              if sign=="-" and margin(line)<r<35-margin(line)}
    taken, cells, text = set(), [], []
    for i,(start,count) in enumerate(zip(STARTS,COUNTS)):
        y, line = 5+3*i, ""
        for k in range(count):
            x = start-1+3*k
            coords = [(y+d,x+e) for e in range(2) for d in range(3)]
            dots = "".join(str(n) for n,point in enumerate(coords,1) if point in inside)
            taken.update(inside.intersection(coords))
            line += TABLE[dots]
            cells.append((x,y,dots,TABLE[dots]))
        text.append(line)
    if len(inside)!=235 or inside!=taken or len(set(cell[2] for cell in cells))!=25:
        raise ValueError("some dashes or patterns differ")
    return cells,text


def dots_at(draw,x,y,step,dots,colour,special=False):
    for i in range(6):
        u,v = x+step*(i//3), y+step*(i%3)
        on = str(i+1) in dots
        radius = step*36//100 if on else step*13//100
        tint = RED if special and i==5 else colour
        draw.ellipse((u-radius,v-radius,u+radius,v+radius),fill=tint if on else LINE)


def diagrams(cells):
    dots = Image.new("RGB",(1800,1584),INK)
    text = Image.new("RGB",(1800,1584),INK)
    a,b = ImageDraw.Draw(dots),ImageDraw.Draw(text)
    for draw in (a,b):
        draw.rectangle((3,3,1796,1580),outline=LINE,width=5)
    for x,y,pattern,char in cells:
        u,v = 68+48*x,84+56*(y-5)
        a.rectangle((u-22,v-22,u+70,v+118),outline=LINE,width=3)
        dots_at(a,u,v,48,pattern,PAPER)
        colour = GOLD if char.isalpha() else RED if char=="!" else FAINT
        label(b,char,u+24,v+48,15 if char.isalpha() or char=="!" else 10,colour)
    dots.save(OUT/"6_cells.png")
    text.save(OUT/"7_reading.png")
    image = Image.new("RGB",(1440,640),INK)
    draw = ImageDraw.Draw(image)
    draw.rectangle((3,3,1436,636),outline=LINE,width=5)
    draw.line((720,50,720,590),fill=LINE,width=4)
    for x,char,pattern in [(136,"!",cells[62][2]),(856,"S","234")]:
        dots_at(draw,x,160,160,pattern,PAPER,char=="!")
        label(draw,char,x+376,320,36,RED if char=="!" else GOLD)
    image.save(OUT/"8_extra.png")


def solve():
    rows = assemble()[-1]
    cells, text = read(rows)
    report = (DATA/"members/2018-07-07_deleted-account_braille.txt").read_text(encoding="ascii")
    reference = ["".join(line.split()) for line in report.splitlines() if line.strip()]
    letters = "".join(c for line in text for c in line if c.isalpha())
    literal = "".join(c for line in text for c in line if c.isalpha() or c=="!")
    proposed = literal.replace("!","S")
    if text!=reference or literal!="NEWPLANETDI!COVERED" or proposed!="NEWPLANETDISCOVERED":
        raise ValueError("the readings differ from the posts of 7 July")
    OUT.mkdir(exist_ok=True)
    grid(["".join(row) for row in zip(*rows[::-1])],"5_turn.png")
    diagrams(cells)
    transcript = "\n".join([" ".join(row) for row in text]+["",letters,literal,proposed])
    (OUT/"reading.txt").write_bytes((transcript+"\n").encode("ascii"))
    print("90 degrees clockwise | 235 dashes | 88 cells | 25 patterns")
    print("Letters only:",letters)
    print("Braille ASCII with !:",literal)
    print("Cell 7.1: ! = 2346, S = 234 | extra dot 6")
    print("CHECK ok: 88 cells match the post, S gives",proposed)


if __name__=="__main__":
    try:
        solve()
    except (ValueError, KeyError, OSError, IndexError) as error:
        print("CHECK FAILED:",error)
        raise SystemExit(1)
