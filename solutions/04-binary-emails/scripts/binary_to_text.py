"""Read a saved binary email and compare the other reported ending. Run python scripts/binary_to_text.py
REBUILT for the INSIDE ARG map after the Steam posts by chimera201 and MASTAN, 4 June 2018.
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


def solve():
    groups = (DATA/"input_bits.txt").read_text(encoding="ascii").split()
    check(all(len(g)==8 and set(g)<=set("01") for g in groups),"each group must have eight bits")
    text = bytes(int(g,2) for g in groups).decode("ascii")
    other = (DATA/"members/2018-06-29_AsinoEsel_overload.txt").read_text(encoding="ascii").rstrip("\n")
    common = ["gateway: playdead.com","/"*21,"gateway auth.:_______","___required//////////","/"*21,
              "gateway auth.:_______","______rejected///////","/"*21,"rejection reason:____"]
    check(text=="\r\n".join(common+["_comms handle input//"]),"the saved email differs from the report")
    check(other=="\n".join(common+["_overload__________//"]),"the overload report differs")
    bits = " ".join(f"{b:08b}" for b in other.replace("\n","\r\n").encode("ascii"))
    check(bytes(int(g,2) for g in bits.split()).decode("ascii").splitlines()==other.splitlines(),"round trip")
    image,d = board(1560,480)
    for j,bit in enumerate(groups[0]):
        x = 150+j*180
        mark(d,x,86,128>>j,58,FAINT)
        mark(d,x,202,bit,104,GOLD if bit=="1" else LIGHT)
    d.line((70,297,1490,297),fill=BOX,width=5)
    mark(d,780,381,"64 + 32 + 4 + 2 + 1 = 103 = g",75,GOLD)
    image.save(OUT/"1_byte.png")
    image,d = board(1560,1060)
    for i,line in enumerate(text.splitlines()):
        for j,c in enumerate(line):
            mark(d,100+j*68,80+i*100,c,70,GOLD if i in (6,9) else LIGHT)
    image.save(OUT/"2_message.png")
    image,d = board(1560,380)
    for i,line in enumerate([common[-1],text.splitlines()[-1],other.splitlines()[-1]]):
        for j,c in enumerate(line):
            mark(d,100+j*68,70+i*116,c,72,LIGHT if not i else GOLD)
    image.save(OUT/"3_reasons.png")
    (OUT/"input.txt").write_bytes(text.encode("ascii"))
    (OUT/"overload_rebuilt.txt").write_bytes((bits+"\n").encode("ascii"))
    print(len(groups),"bytes |",groups[0],"= 103 = g")
    print(text)
    print("Other reported last line:",other.splitlines()[-1])
    print("CHECK ok: nine common lines, two reasons, one saved bit stream")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
