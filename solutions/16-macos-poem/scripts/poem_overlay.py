"""Match the printer masks to 16 lines. Optional argument: poem.txt. Run python scripts/poem_overlay.py
REBUILT for the INSIDE ARG map after EitherOr, Mykonos and shikshake, 25 June 2020.
Writes diagrams and a text record in out.
"""
from pathlib import Path
import sys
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


def draw_mask(draw, mask, x, y, pitch):
    for j,ch in enumerate(mask):
        q = x+j*pitch
        if ch=="-":
            draw.rectangle((q,y-3,q+pitch-6,y+3),fill=FAINT)
        elif ch==".":
            draw.ellipse((q+pitch//2-12,y-12,q+pitch//2+12,y+12),fill=GOLD)


def solve():
    check(len(sys.argv)<3,"supply only the path to the poem")
    path = Path(sys.argv[1]) if len(sys.argv)==2 else DATA/"positions.txt"
    text = [s.strip() for s in path.read_text(encoding="utf-8-sig").splitlines() if s.strip()]
    check(len(text)==16,"use only the 16 nonempty lines, without the heading")
    masks = (DATA/"masks.txt").read_text(encoding="ascii").splitlines()
    first = (DATA/"members/2020-06-25_shikshake_codes.txt").read_text(encoding="ascii").splitlines()
    original = (DATA/"members/2020-06-25_Bob_blib_macos_printer_codes_corrected.txt").read_text(encoding="cp1252").replace("•",".").splitlines()
    check(masks==original and len(masks)==16 and sum(s.count(".") for s in masks)==34,"the corrected masks differ")
    check(first[1:]==masks[1:] and first[0][:4]+" "+first[0][4:]==masks[0],"expected one missing space")
    image,d = board(1540,390)
    for i,row in enumerate([first[0],masks[0]]):
        draw_mask(d,row,72,105+175*i,48)
    d.rectangle((260,215,314,342),outline=GOLD,width=6)
    image.save(OUT/"1_space.png")
    order,parts = [],[]
    for n,line in enumerate(text,1):
        match = [i for i,m in enumerate(masks,1) if [len(x) for x in line.split(" ")]==[len(x) for x in m.split(" ")]]
        check(len(match)==1,f"line {n} has no unique match. Keep all punctuation and spaces")
        order.append(match[0])
        parts.append("".join(ch for ch,slot in zip(line,masks[match[0]-1]) if slot==".").upper())
    check(len(set(order))==16,"one mask was used twice")
    message = "HIBERNATION IN PROGRESS REBOOT PENDING"
    check("".join(parts)==message.replace(" ",""),"the marked letters differ")
    image,d = board(1790,590)
    mask = masks[order[0]-1]
    draw_mask(d,mask,75,258,48)
    start = 0
    for word in mask.split():
        mark(d,75+48*start+24*len(word),90,len(word),65)
        start += len(word)+1
    for j,ch in enumerate(mask):
        if ch==".":
            x = 99+48*j
            d.line((x,292,x,385),fill=GOLD,width=4)
            mark(d,x,455,text[0][j].upper(),57,GOLD)
    image.save(OUT/"2_overlay.png")
    image,d = board(1670,950)
    for i,(index,letters) in enumerate(zip(order,parts)):
        x,y = 112+820*(i//8),80+93*(i%8)
        mark(d,x,y,i+1,46,FAINT)
        mark(d,x+130,y,index,52,LIGHT)
        for k,letter in enumerate(letters):mark(d,x+265+k*63,y,letter,49,GOLD)
        d.line((x-48,y+45,x+640,y+45),fill=BOX,width=3)
    mark(d,835,850,message,64)
    image.save(OUT/"3_message.png")
    report = "Line  Mask  Letters\n"+"".join(f"{i:4}  {row:4}  {s}\n" for i,(row,s) in enumerate(zip(order,parts),1))+message+"\n"
    (OUT/"letters.txt").write_bytes(report.encode("ascii"))
    print("Input:", "reader's text" if len(sys.argv)==2 else "published positions only")
    print(report,end="")
    print("CHECK ok: 16 lines, 34 dots.", message)


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
