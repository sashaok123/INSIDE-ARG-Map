"""Read the saved transparency of printout three and make speech. Run python scripts/pdf_alpha_to_sound.py
REBUILT for the INSIDE ARG map after thingy, Rozza and Juicy, 13 April 2019.
Writes diagrams and a text record in out.
"""
from pathlib import Path
import wave,sys,zlib,re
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


def load_mask():
    if len(sys.argv)==1:
        mask = Image.open(DATA/"members/2019-04-13_thingy_image_3.png")
        check(mask.size==(6656,6656) and mask.mode=="L","expected the full grayscale mask")
        return mask
    check(len(sys.argv)==2,"supply one optional path to the original PDF")
    raw = Path(sys.argv[1]).read_bytes()
    check(raw.startswith(b"%PDF-"),"not a PDF")
    for ref in re.findall(rb"/SMask\s+(\d+)\s+0\s+R",raw):
        block = re.search(rb"(?m)^"+ref+rb"\s+0\s+obj\s*<<(.*?)>>\s*stream\r?\n",raw,re.S)
        if not block:
            continue
        header = block[1]
        if not all(re.search(rb"/"+key+rb"\s*"+value+rb"\b",header) for key,value in
                   [(b"Width",b"6656"),(b"Height",b"6656"),(b"BitsPerComponent",b"8"),
                    (b"ColorSpace",b"/DeviceGray"),(b"Filter",b"/FlateDecode")]):
            continue
        stream = zlib.decompressobj()
        pixels = stream.decompress(raw[block.end():],6656**2+1)
        check(len(pixels)==6656**2 and stream.eof,"unsupported mask stream")
        return Image.frombytes("L",(6656,6656),pixels)
    raise ValueError("no 6656 x 6656 grayscale Flate mask. Use the saved mask without an argument")


def speak(spectrum):
    rate = 44100
    hop = 256
    size = 2048
    bins = np.fft.rfftfreq(size,1/rate)
    pitch = 60*np.log2(np.maximum(1,bins)/27.5)
    indices = np.rint(pitch).astype(int)
    valid = (bins>=60)&(indices<571)
    rng = np.random.default_rng(41)
    total = spectrum.shape[1]*hop
    samples = np.zeros(total+size)
    window = np.hanning(size)
    scale = np.where(np.arange(46)==0,0,10**((np.arange(46)-45)/15))
    columns = spectrum[::-1][indices[valid]].T
    energy = np.zeros(size//2+1,complex)
    for n,values in enumerate(columns):
        phase = rng.uniform(0,2*np.pi,len(values))
        energy[valid] = scale[values]*np.exp(1j*phase)
        samples[n*hop:n*hop+size] += np.fft.irfft(energy)*window
    sound = samples[size//2:size//2+total]
    peak = np.max(np.abs(sound))
    check(peak>0 and len(sound)==1703936,"no audio")
    pcm = np.rint(sound*(28000/peak)).astype("<i2")
    with wave.open(str(OUT/"voice.wav"),"wb") as writer:
        writer.setparams((1,2,rate,0,"NONE","NONE"))
        writer.writeframes(pcm.tobytes())
    return pcm


def solve():
    mask = load_mask()
    x = mask.getbbox()[0] if mask.getbbox() else -1
    check(x==1739,"the first occupied column changed")
    strip = mask.crop((x,0,x+571,6656)).transpose(Image.Transpose.ROTATE_90)
    values = 255-np.asarray(strip)
    ref = Image.open(DATA/"members/2019-04-13_Rozza_spec2.png").convert("L")
    check(np.array_equal(values,np.asarray(ref)) and values.max()==45,"the strip differs from the crop by Rozza")
    image,d = board(1480,900)
    image.paste(mask.resize((800,800)).convert("RGB"),(50,50))
    left = 50+round(800*x/6656)
    d.rectangle((left,46,left+69,854),outline=GOLD,width=7)
    d.line((left+69,390,930,390),fill=GOLD,width=5)
    mark(d,1168,272,"6656 x 6656",66)
    mark(d,1168,390,"1739 : 2310",63,GOLD)
    mark(d,1168,520,"571 x 6656",66)
    image.save(OUT/"1_mask.png")
    Image.fromarray(values).save(OUT/"strip.png")
    detail = Image.fromarray(np.rint(values.astype(float)*255/45).astype("uint8"))
    image,d = board(1840,850)
    image.paste(detail.resize((1740,150)).convert("RGB"),(50,50))
    image.paste(detail.crop((4840,0,6580,571)).convert("RGB"),(50,230))
    d.rectangle((1314,48,1772,202),outline=GOLD,width=5)
    image.save(OUT/"2_voice.png")
    sound = speak(values)
    image,d = board(1740,600)
    envelope = np.max(np.abs(sound.reshape(832,2048)),axis=1)
    for i,peak in enumerate(envelope):
        height = max(1,int(peak)*220//28000)
        d.line((38+2*i,274-height,38+2*i,274+height),fill=GOLD if i>=620 else LIGHT,width=2)
    for sec in range(0,36,5):
        mark(d,38+round(sec*44100/1024),540,str(sec)+"s",38,FAINT)
    image.save(OUT/"3_wave.png")
    text = "Mask 6656 x 6656\nColumns 1739 to 2309 (zero based)\n6656 x 571 = 3800576 matching pixels\n44100 Hz / 256 samples per column\n1703936 samples, 38.638 seconds\n"
    (OUT/"measurements.txt").write_bytes(text.encode("ascii"))
    print(text,end="")
    print("CHECK ok: all 3800576 pixels match Rozza. Listen to voice.wav for the words.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        solve()
    except (OSError, ValueError, IndexError, KeyError, TypeError) as error:
        print("CHECK FAILED:", error)
        raise SystemExit(1)
