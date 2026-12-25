"""Takes the picture FX_TheSecretScreens out of your own copy of INSIDE: python scripts/take_picture.py "<folder of the game>"
OUR OWN script, made for the INSIDE ARG map. It needs UnityPy (pip install UnityPy). It only reads the game and writes out/FX_TheSecretScreens.png."""
from __future__ import annotations

import sys
from pathlib import Path

import UnityPy

OUT = Path(__file__).resolve().parents[1] / "out"
NAME = "FX_TheSecretScreens"
FIRST = "sharedassets151.assets"


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    files = sorted(Path(sys.argv[1]).rglob("sharedassets*.assets"), key=lambda path: (path.name != FIRST, path.name))
    print(len(files), "files to look into")
    for path in files:
        for thing in UnityPy.load(str(path)).objects:
            if thing.type.name == "Texture2D" and thing.peek_name() == NAME:
                picture = thing.read().image
                OUT.mkdir(exist_ok=True)
                picture.convert("RGB").save(OUT / f"{NAME}.png")
                print("CHECK", "ok:" if picture.size == (256, 2048) else "FAILED:", path.name, picture.size)
                raise SystemExit(picture.size != (256, 2048))
    raise SystemExit(f"{NAME} is not in these files. Is this the folder of the game?")


if __name__ == "__main__":
    main()
