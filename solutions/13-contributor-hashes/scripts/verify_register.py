"""Compare archived register rows and check the public map records. Run python scripts/verify_register.py
OUR OWN script, made for the INSIDE ARG map.
Writes diagrams and a text record in out.
"""
from pathlib import Path
import re,hashlib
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


def load(day):
    path = DATA/f"register_201904{day}.txt"
    rows,loss = [],[]
    for line in path.read_text(encoding="ascii").splitlines():
        if re.fullmatch(r"[A-F0-9]{64}",line):
            rows.append(line)
        elif re.fullmatch(r"loss \d{2,3}",line):
            loss.append(int(line[5:]))
        else:
            raise ValueError("invalid archived line")
    return rows,loss


def solve():
    days = [14,16,19]
    registers = [load(d) for d in days]
    rows = registers[1][0]
    check(rows==registers[2][0],"16 and 19 April differ")
    check([(len(r),len(set(r)),len(loss)) for r,loss in registers]==[(117,102,8),(133,118,12),(133,118,12)],"register counts differ")
    check(set(registers[0][0])<=set(rows),"unexpected early line")
    listed = {}
    for entry in (DATA/"published_pairs.txt").read_text(encoding="utf8").splitlines():
        digest,display = entry.split("\t")
        check(digest in rows and digest not in listed,"unexpected or duplicate public record")
        check(hashlib.sha256(display.encode("utf8")).hexdigest().upper()==digest,"a published pair does not match")
        listed[digest] = display
    check(len(listed)==115,"expected 115 published pairs")
    before,after = registers[1][1],registers[2][1]
    check(before==[0,1,23,1,12,5,4,32,1,7,93,56] and after==[100]*12,"the percentages changed")
    image,d = board(1670,620)
    for j,(day,(entries,loss)) in enumerate(zip(days,registers)):
        start = 59+j*537
        mark(d,start+235,66,f"{day}.04.2019",46)
        seen = set()
        for i,value in enumerate(entries):
            x,y = start+i%15*32,135+i//15*33
            d.rectangle((x,y,x+25,y+25),fill=BOX if value in seen else GOLD)
            seen.add(value)
        mark(d,start+235,523,f"{len(entries)}  /  {len(seen)}",68)
    image.save(OUT/"1_counts.png")
    image,d = board(1710,570)
    keys = list(dict.fromkeys(rows))
    for i,key in enumerate(keys):
        x,y = 64+i%24*67,66+i//24*68
        d.rectangle((x,y,x+50,y+50),fill="#69c7a6" if key in listed else GOLD)
    mark(d,850,480,"115 + 3 = 118",76)
    image.save(OUT/"2_records.png")
    image,d = board(1730,680)
    for i,(l,r) in enumerate(zip(before,after)):
        x = 58+i*136
        for j,value in enumerate([l,r]):
            y = 494-value*4
            ink = GOLD if j==0 else FAINT
            d.rectangle((x+j*52,y,x+46+j*52,498),fill=ink)
        mark(d,x+50,552,f"{l}%",46,GOLD)
        mark(d,x+50,619,f"{r}%",43,FAINT)
    image.save(OUT/"3_loss.png")
    lines = [f"April {d}: {len(a)} rows, {len(set(a))} distinct, {len(b)} percentages" for d,(a,b) in zip(days,registers)]
    lines += ["April 16: "+" ".join(map(str,before)), "April 19: "+" ".join(map(str,after)), "115 published names verified. 3 rows have no published name."]
    text = "\n".join(lines)+"\n"
    (OUT/"counts.txt").write_bytes(text.encode("ascii"))
    print(text,end="")
    print("CHECK ok: 115 public pairs, 3 unlabelled rows. All 133 rows stay in order.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
