"""Recover the 42 by 42 BMP from two posted text fragments. Run python scripts/text_to_bmp.py.
REBUILT for the INSIDE ARG map after the messages of LukeFZ, Algorythm and Rozza, 14 and 15 April 2019,
and DarkMatter, 26 January 2023. Writes 1_acorn.bmp and an enlarged 1_acorn.png in out."""
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "materials" / "members"
OUT = ROOT / "out"


def panel(image, path):
    sheet = Image.new("RGB", (720, 720), "#10191e")
    sheet.paste(image.resize((672, 672), Image.Resampling.NEAREST), (24, 24))
    sheet.save(OUT / path)


def main():
    original = (DATA / "2019-04-15_Rozza_image_data.txt").read_bytes()
    text = (DATA / "2023-02-04_DarkMatter_4_bmp.txt").read_bytes().decode("utf-8")
    single = bytes(ord(c) if 128 <= ord(c) < 160 else c.encode("cp1252")[0] for c in text)
    pairs = original.count(b"\r\n")
    print(f"Rozza: {len(original)} bytes, {pairs} CR LF pairs")
    print(f"DarkMatter: {len(text)} characters")
    if not single.startswith(b"BM8") or single != original.replace(b"\r\n", b"\n"):
        raise ValueError("The two BM8 fragments disagree.")
    if len(single) != 5429 or pairs != 108 or single[3591:3594] != b"\n\n\n":
        raise ValueError("Check the three line breaks at offset 3591.")
    header = single[:54].replace(b" ", b"\x00")
    raw = header + single[54:3591] + b"\r\n" * 3 + single[3594:]
    length = int.from_bytes(header[2:6], "little")
    print(f"Header: {single[:54].count(b' ')} spaces changed to zeros. Body: {single[54:].count(b' ')} spaces kept.")
    print(f"CR LF kept at offsets 3591, 3593, 3595. Size: {len(raw)} bytes.")
    if length != len(raw) or length != 5432 or raw[-2:] != b"  ":
        raise ValueError("The file size or the last two bytes changed.")
    with Image.open(BytesIO(raw)) as image:
        image = image.convert("RGB")
    with Image.open(DATA / "2019-04-15_Algorythm_image_data_fixed.bmp") as reference:
        if image.size != (42, 42) or image.tobytes() != reference.convert("RGB").tobytes():
            raise ValueError("The pixels differ from Algorythm's BMP.")
    (OUT / "1_acorn.bmp").write_bytes(raw)
    panel(image, "1_acorn.png")
    print("CHECK ok: all 1764 pixels agree with Algorythm's 42 x 42 BMP.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        main()
    except (OSError, ValueError, KeyError, IndexError) as error:
        print(f"CHECK FAILED: {error}")
        raise SystemExit(1)
