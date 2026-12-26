"""Mark the light grey pixels in red. Run python scripts/light_pixels.py.
REBUILT for the INSIDE ARG map after a Discord message without a name, 15 April 2019.
Writes 2_light.png in out."""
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
    with Image.open(DATA / "2019-04-15_Algorythm_image_data_fixed.bmp") as file:
        image = file.convert("RGB")
    if image.size != (42, 42):
        raise ValueError("Expected a 42 x 42 BMP.")
    selected = [(x, y) for y in range(42) for x in range(42) if image.getpixel((x, y)) == (245, 245, 245)]
    print(f"RGB 245 245 245: {len(selected)} pixels")
    if len(selected) != 31:
        raise ValueError("Expected 31 light grey pixels.")
    for point in selected:
        image.putpixel(point, (255, 0, 0))
    panel(image, "2_light.png")
    print("CHECK ok: 31 pixels marked in red.")


if __name__ == "__main__":
    try:
        OUT.mkdir(exist_ok=True)
        main()
    except (OSError, ValueError, KeyError, IndexError) as error:
        print(f"CHECK FAILED: {error}")
        raise SystemExit(1)
