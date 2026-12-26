"""Read gate98.png in four-pixel squares. Run python scripts/values_200_207.py
REBUILT for the INSIDE ARG map after Kappa and DarkMatter, 25 and 27 April 2026.
Writes diagrams and a text record in out.
"""
from pathlib import Path
import json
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


def read_channel(channel):
    cells = channel.reshape(1024,4,512,4).transpose(0,2,1,3).reshape(1024,512,16)
    counts = np.stack([np.count_nonzero(cells==k,axis=2) for k in range(200,208)],axis=2).astype(np.uint8)
    highest = counts.max(2)
    level = np.zeros(highest.shape,np.uint8)
    for sample in cells.transpose(2,0,1)[::-1]:
        count = np.take_along_axis(counts,((sample-200)%8)[:,:,None],axis=2)[:,:,0]
        take = (sample>=200)&(sample<=207)&(count==highest)
        level[take] = 208-sample[take]
    return level


def picture(levels):
    return np.rint(levels.astype(float)*255/8).astype(np.uint8)


def sheet(channel, color, step):
    if step == 4:
        xs = [0,546,1092,1638,2184,2731,3277,3823,4369,4915,5461,6007,6553,7100,7646,8192]
        ys = [19,300,580,860,1140,1421,1701,1981,2262,2542,2822,3102,3383,3663,3943,4223]
        src = channel[1024:2048]
        width, height = 8704, 4482
        heading = "detail"
    else:
        xs = [0,290,580,870,1160,1451,1741,2031,2321,2611,2901,3191,3481,3772,4062,4352,
              4642,4932,5222,5512,5802,6093,6383,6673,6963,7253,7543,7833,8123,8414,8704,8994]
        ys = [19,556,1092,1628,2164,2701,3237,3773]
        src = channel
        width, height = 9250, 4287
        heading = color
    labels = np.asarray(Image.open(DATA/"headings"/(heading+".png")).convert("L"))
    page = np.full((height,width),255,np.uint8)
    for row,top in enumerate(ys):
        page[top-19:top] = labels[row*19:(row+1)*19]
        for left in xs:
            page[top:top+len(src)//step,left:left+2048//step] = 0
    for start in range(0,len(src),256):
        strip = src[start:start+256]
        y = np.take(np.asarray(ys,np.int32),strip//len(xs)) + np.arange(start,start+256,dtype=np.int32)[:,None]//step
        x = np.take(np.asarray(xs,np.int32),strip%len(xs)) + np.arange(2048,dtype=np.int32)[None,:]//step
        page[y,x] = 255
    return page


def comparison_sheets(rgb):
    from hashlib import sha256
    known = json.loads((DATA/"sheets.json").read_text(encoding="utf8"))
    out = OUT/"sheets"
    out.mkdir(exist_ok=True)
    for name,expected in known.items():
        if "Kappa" in name:
            values = ((rgb >> int(name[-5])) & 1)*255
        else:
            color = name.split("_")[2].split(".")[0]
            index = ("red","green","blue").index(color)
            values = sheet(rgb[:,:,index],color,8 if "_full" in name else 4)
        check(sha256(values.tobytes()).hexdigest()==expected,"the pixels differ in "+name)
        Image.fromarray(values).save(out/name,compress_level=2)
        print("Pixels match:",name)


def solve():
    args = [arg for arg in sys.argv[1:] if arg!="--sheets"]
    check(len(args)<2,"supply one optional path to gate98.png")
    path = Path(args[0]) if args else ROOT.parent/"12-gate98-six-layers/materials/gate98.png"
    check(path.is_file(),"place folder 12 beside this folder or supply its gate98.png")
    with Image.open(path) as source:
        check(source.size==(2048,4096),"expected a 2048 by 4096 PNG")
        rgb = np.asarray(source.convert("RGB"))
    if "--sheets" in sys.argv:
        comparison_sheets(rgb)
    table = np.loadtxt(DATA/"levels.txt",dtype=int).tolist()
    check(table==[[k,208-k] for k in range(200,208)],"expected eight levels from 200 to 207")
    channel = rgb[:,:,0]
    group = ROOT/"result/members"
    panel,d = board(1650,580)
    for i in (1,2):
        layer = ((channel>>i)&1)*255
        ref = Image.open(group/f"2026-04-25_Kappa_png_R_bitplane_{i}.png").convert("L")
        check(np.array_equal(layer,np.asarray(ref)),"the red plane differs")
        panel.paste(Image.fromarray(layer[1024:2048]).resize((780,390)),(30+810*(i-1),38))
        mark(d,420+810*(i-1),503,"R   /   "+str(2**i),54,GOLD)
    panel.save(OUT/"1_planes.png")
    sample = channel[1356:1360,900:904]
    check(np.sum(sample==202)==5,"block at 900, 1356 changed")
    panel,d = board(1530,740)
    for y,x in np.ndindex(4,4):
        k = int(sample[y,x])
        xx,yy = 130+x*160,126+y*161
        d.rectangle((xx-74,yy-72,xx+74,yy+72),fill=GOLD if k==202 else BOX)
        mark(d,xx,yy,k,51,INK if k==202 else LIGHT)
    for i,(label,color) in enumerate([("5 x 202",GOLD),("208 - 202 = 6",LIGHT),("6 / 8",LIGHT),("191",GOLD)]):
        mark(d,1090,140+153*i,label,74,color)
    panel.save(OUT/"2_square.png")
    levels = np.stack([read_channel(rgb[:,:,i]) for i in range(3)],axis=2)
    combined = picture(levels)
    base = "2026-04-27_DarkMatter_"
    for name,values in [("200to207",combined),("red200to207",np.repeat(combined[:,:,:1],3,axis=2))]:
        ref = np.asarray(Image.open(group/(base+name+".png")).convert("RGB"))
        check(np.array_equal(values,ref),"unexpected pixels in "+name)
    Image.fromarray(combined).save(OUT/"combined.png")
    panel,d = board(1650,450)
    for i,name in enumerate(["red","green","blue"]):
        plane = Image.fromarray(combined[:,:,i])
        plane.save(OUT/(name+".png"))
        panel.paste(plane.crop((0,256,512,512)),(30+i*540,38))
        mark(d,286+i*540,364,name[0].upper(),61,["#ff756b","#76d398","#69a6ff"][i])
    panel.save(OUT/"3_channels.png")
    crop = levels[256:512]
    back = np.where(crop,9-crop,0)
    turned = back.max(2,keepdims=True)+back.min(2,keepdims=True)-back
    result = picture(turned)
    ref = np.asarray(Image.open(group/(base+"rick_hue_inverted.png")).convert("RGB"))
    diff = np.abs(result.astype(int)-ref)
    check(diff.max()<=1,"more than one level from the posted hue correction")
    Image.fromarray(result).save(OUT/"turned.png")
    panel,d = board(1660,932)
    for i,data in enumerate([combined[256:512],result]):
        panel.paste(Image.fromarray(data).resize((1536,768),Image.Resampling.NEAREST).crop((384,0,1152,768)),(42+808*i,42))
        mark(d,426+808*i,856,["200 = 8/8","200 = 1/8     +180"][i],52,GOLD)
    panel.save(OUT/"4_hue.png")
    report = "Origin (900,1356) in red: five 202 values. Level 6/8 = 191.\nRed and combined: 524288 matching pixels each.\nHue comparison: "+str(np.count_nonzero(diff))+" channel values differ by one out of "+str(diff.size)+".\n"
    (OUT/"counts.txt").write_bytes(report.encode("ascii"))
    print(report,end="")
    print("CHECK ok: red and RGB match. Maximum hue difference:",int(diff.max()))


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
