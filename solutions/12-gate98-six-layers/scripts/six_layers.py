"""Separate the controller colours and compare the 16-pixel grids. Run python scripts/six_layers.py
REBUILT for the INSIDE ARG map after Rozza, gsBASE, Algorythm and a deleted account, 14 April 2019.
Writes diagrams and a text record in out.
"""
from pathlib import Path
import re
import numpy as np
from PIL import ImageColor, ImageFilter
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


MEM = ROOT/"result/members"
ANCHORS = {"020206":(75,111),"030101":(4,3),"030303":(4,54),"050105":(3,103),"010401":(67,5),"030300":(72,50),"000000":(4,3)}
TINT = ["#8c9cff","#ff7966","#faefdc","#f783e5","#67d995","#ffe267","#eef7f6"]


def magnify(values, factor):
    return Image.fromarray(values).resize((values.shape[1]*factor,values.shape[0]*factor), Image.Resampling.NEAREST)


def solve():
    source = Image.open(DATA/"gate98.png")
    check(source.size==(2048,4096),"expected 2048 by 4096 pixels")
    pixels = np.asarray(source.convert("RGB"))
    lines = (DATA/"colours.txt").read_text(encoding="ascii").splitlines()
    codes = []
    for line in lines:
        raw,code = line.split(" = ")
        check(re.fullmatch(r"R\dG\dB\d",raw) and bytes(map(int,raw[1::2])).hex()==code,"RGB mismatch")
        codes.append(code)
    check(codes==list(ANCHORS)[:-1],"the order differs from the six Switch codes")
    sheet,draw = board(1800,448)
    gallery,g = board(1930,680)
    labels = ["RGB   x   y   count   grid   left   top"]
    planet = np.zeros((48,48,3),np.uint8)
    text = np.zeros((114,887,3),np.uint8)
    for i,code in enumerate(codes+["000000"]):
        color = bytes.fromhex(code)
        mask = np.all(pixels==list(color),axis=2)
        counts = mask.reshape(256,16,128,16).sum(axis=(0,2))
        dy,dx = map(int,np.unravel_index(counts.argmax(),counts.shape))
        small = mask[dy::16,dx::16]
        check(small.sum()==counts.max(),"position mismatch")
        tint = np.array(list(color),dtype=np.uint8)*30 if i<6 else np.array([255]*3,dtype=np.uint8)
        rgb = small[:,:,None]*tint
        name = "2019-04-14_deleted-account_"+color[::-1].hex()+".png"
        reference = Image.open(MEM/name).convert("RGB")
        check(np.array_equal(rgb,np.asarray(reference)),"the grid differs from "+name)
        Image.fromarray(rgb).save(OUT/("grid_"+code+".png"))
        left,top = ANCHORS[code]
        cell = rgb[top:top+48,left:left+48]
        labels.append(f"{code} {dx:2} {dy:2} {int(mask.sum()):7} {int(small.sum()):5} {left:5} {top:5}")
        patch = np.where(small[:,:,None],ImageColor.getrgb(TINT[i]),ImageColor.getrgb(INK)).astype("uint8")
        x = 16+271*i
        gallery.paste(magnify(patch,2),(x,90))
        g.rectangle((x+2*left,90+2*top,x+2*left+96,90+2*top+96),outline=GOLD,width=2)
        mark(g,x+128,48,code,44,TINT[i])
        mark(g,x+128,638,f"({dx},{dy})",38)
        if i==6:
            colored = planet.any(2)
            red = np.all(planet==[90,30,30],axis=2)
            black = cell.any(2)
            check(colored.sum()==1660 and red.sum()==120 and np.array_equal(black & colored,colored & ~red),"black overlap")
            check(np.argwhere(black & ~colored).tolist()==[[0,3],[0,14]],"other black marks")
            break
        check(not (planet.any(2) & cell.any(2)).any(),"two layers collide")
        planet += cell
        u,v = dx+16*left,dy+16*top
        letters = mask[v+757:v+871,u-45:u+842]
        text[letters] = ImageColor.getrgb(TINT[i])
        px,py = 25+(i%3)*590,10+(i//3)*224
        mark(draw,px+280,py+40,code,41,TINT[i])
        sub = np.zeros((114,887,3),np.uint8)
        sub[letters] = ImageColor.getrgb(TINT[i])
        for line in range(2):
            part = Image.fromarray(sub[57*line:57*(line+1)]).filter(ImageFilter.MaxFilter(5))
            sheet.paste(part.resize((560,36),Image.Resampling.BOX),(px,py+90+line*54))
    sheet.save(OUT/"1_colours.png")
    first = Image.fromarray(text).filter(ImageFilter.MaxFilter(3))
    image,d = board(1870,340)
    image.paste(first.resize((1774,228),Image.Resampling.NEAREST),(48,56))
    image.save(OUT/"2_address.png")
    gallery.save(OUT/"3_grids.png")
    published = np.asarray(Image.open(MEM/"2019-04-14_deleted-account_planet.png").convert("RGB"))
    check(np.array_equal(planet,published[13:253:5,12:252:5]),"the 48 by 48 reference differs")
    Image.fromarray(planet).save(OUT/"planet.png")
    image,d = board(1440,1440)
    for row,col in zip(*np.where(colored)):
        idx = next(i for i,k in enumerate(codes) if list(planet[row,col])==[n*30 for n in bytes.fromhex(k)])
        x,y = 48+col*28,48+row*28
        d.rectangle((x,y,x+26,y+26),fill=TINT[idx])
    image.save(OUT/"4_planet.png")
    image,d = board(1632,650)
    for n,(m,color) in enumerate([(black,LIGHT),(red,TINT[1]),(colored,GOLD)]):
        visible = np.where(m[:,:,None],ImageColor.getrgb(color),ImageColor.getrgb(INK)).astype("uint8")
        image.paste(magnify(visible,10),(32+n*544,32))
        mark(d,272+n*544,570,["1540 + 2","120","1660"][n],56,color)
    image.save(OUT/"5_black.png")
    labels.extend(["","Reading by Algorythm, 14 April 2019:","REPO/SYS/ACTIVATE_SHUTDOWN_PROT","OCOL/PROT6y723g90ty9r80234"])
    report = "\n".join(labels)+"\n"
    (OUT/"alignment.txt").write_bytes(report.encode("ascii"))
    print(report,end="")
    print("CHECK ok: 7 grids, 1660 separate pixels, 1540 also black. Read the two lines by eye.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
