"""Check five pixels or read an optional image.wav. Run python scripts/sound_to_picture.py
REBUILT for the INSIDE ARG map after DarkMatter, 27 March 2026.
Writes diagrams and a text record in out.
"""
from pathlib import Path
import sys,wave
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


def convert(samples):
    scaled = (samples.astype(np.float64)+32768)*65535/65536
    return (np.rint(scaled).astype(np.uint16)>>8).astype(np.uint8)


def solve():
    check(len(sys.argv)<3,"supply one optional path to image.wav")
    example = np.loadtxt(DATA/"sample.txt",dtype=np.int32)
    check(example.shape==(3,5) and np.all(np.abs(example)<=32768),"expected three rows of five samples")
    reference = Image.open(ROOT/"result/members/2026-03-27_DarkMatter_image_wav.png").convert("RGB")
    check(reference.size==(610,376),"expected a 610 by 376 reference")
    pixels = convert(example).T
    check(np.array_equal(pixels,np.asarray(reference)[0,:5]),"five control pixels differ")
    diagram,d = board(1620,580)
    for i,shade in enumerate(["#ff756b","#76d398","#69a6ff"]):
        y = 130+i*163
        mark(d,90,y,"RGB"[i],69,shade)
        for j in range(5):
            x = 318+j*218
            mark(d,x,y,int(example[i,j]),55)
            d.line((x-95,y+51,x+95,y+51),fill=shade,width=7)
        mark(d,1450,y,"... 610",54,shade)
    diagram.save(OUT/"1_rows.png")
    diagram,d = board(1600,520)
    for j,color in enumerate(pixels):
        x = 192+j*303
        d.rectangle((x-121,66,x+121,310),fill=tuple(map(int,color)))
        mark(d,x,400," ".join(map(str,color)),40)
    diagram.save(OUT/"2_pixels.png")
    text = "Samples 1, 611, 1221: 21002 16193 10417\nRGB values by column\n"+"\n".join(" ".join(map(str,c)) for c in pixels)+"\n610 x 3 x 376 = 688080\n"
    (OUT/"pixels.txt").write_bytes(text.encode("ascii"))
    print(text,end="")
    if len(sys.argv)==1:
        print("CHECK ok: 5 control pixels. Supply image.wav to repeat the full conversion.")
        return
    with wave.open(str(Path(sys.argv[1])),"rb") as wav:
        check((wav.getnchannels(),wav.getsampwidth(),wav.getnframes())==(1,2,688080),"expected 688080 mono 16-bit PCM samples")
        raw = np.frombuffer(wav.readframes(688080),dtype="<i2")
    check(raw.size==688080,"incomplete WAV")
    rows = raw.reshape(376,3,610)
    check(np.array_equal(rows[0,:,:5],example),"unexpected first samples")
    rgb = convert(rows).transpose(0,2,1)
    check(np.array_equal(rgb,np.asarray(reference)),"the image differs from the picture by DarkMatter")
    Image.fromarray(rgb).save(OUT/"image_wav.png")
    print("CHECK ok: 610 x 376. All 688080 channel values match DarkMatter.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (wave.Error, EOFError, OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
