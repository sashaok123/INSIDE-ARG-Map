"""Filter values of one and compress the lower half of gate98.png. Run python scripts/second_address.py
REBUILT for the INSIDE ARG map after ripecentipede, EropKol and DarkMatter, 27 April 2026.
Writes diagrams and a text record in out.
"""
from pathlib import Path
import sys
import numpy as np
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


def solve():
    check(len(sys.argv)<3,"supply one optional path to gate98.png")
    path = Path(sys.argv[1]) if len(sys.argv)==2 else ROOT.parent/"12-gate98-six-layers/materials/gate98.png"
    check(path.is_file(),"place folder 12 beside this folder or supply its gate98.png")
    with Image.open(path) as source:
        check(source.size==(2048,4096),"expected a 2048 by 4096 PNG")
        pixels = np.asarray(source.convert("RGB"))
    x,y,w,h = map(int,(DATA/"window.txt").read_text(encoding="ascii").split())
    check((x,y,w,h)==(3,2972,1409,537),"unexpected crop")
    marks = pixels==1
    ref = np.asarray(Image.open(ROOT/"result/members/2026-04-27_ripecentipede_value1.png").convert("RGB"))
    sample = marks[y:y+h,x:x+w,::-1].astype(np.uint8)*255
    check(np.array_equal(sample,ref),"the crop differs from the posted picture")
    Image.fromarray(sample).save(OUT/"window.png")
    panel,d = board(1650,680)
    for i,array in enumerate([pixels[y:y+4,x:x+4],sample[:4,:4]]):
        for row,col in np.ndindex(4,4):
            color = array[row,col]
            xx,yy = 144+col*181+i*840,98+row*156
            d.rectangle((xx-83,yy-70,xx+83,yy+70),fill=BOX if not i else tuple(map(int,color)),outline=GOLD if (row,col)==(1,2) else FAINT,width=6 if (row,col)==(1,2) else 1)
            mark(d,xx,yy," ".join(map(str,color)),28 if max(color)>100 else 34)
    panel.save(OUT/"1_filter.png")
    field = marks[2048:,:,::-1].astype(np.uint8)*255
    strip = field.reshape(512,4,2048,3).max(1)
    Image.fromarray(strip).save(OUT/"lower.png")
    image = Image.fromarray(strip[212:370])
    image.save(OUT/"2_quarter.png")
    count = marks[3060:3320].reshape(65,4,512,4,3).sum(axis=(1,3,4))
    check(count.shape==(65,512),"unexpected grid")
    level = np.minimum(count*44,255).astype(np.uint8)
    section = Image.fromarray(level).resize((2048,260),Image.Resampling.NEAREST)
    panel,d = board(2144,510)
    panel.paste(section,(48,45))
    line = "REPO/SYS/ACTIVATE_SHUTDOWN_PROT"
    mark(d,1072,396,line,91,GOLD)
    panel.save(OUT/"3_reading.png")
    values = [int(np.count_nonzero(ref[:,:,i])) for i in range(3)]
    check(values==[22612,25422,24791],"unexpected channel counts")
    report = "Window x=3 y=2972 width=1409 height=537\nPublished RGB counts after the swap: 22612 25422 24791\nRows 2048 to 4095 compressed to 512 rows\nReading by eye, 27 April 2026: "+line+"\n"
    (OUT/"reading.txt").write_bytes(report.encode("ascii"))
    print(report,end="")
    print("CHECK ok:",w*h,"pixels match ripecentipede. Read the letters by eye.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
