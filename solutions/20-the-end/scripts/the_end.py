"""Reads the words in the noise on the cut sheet of frames: python scripts/the_end.py FX_TheSecretScreens.png
This original script for the INSIDE ARG map follows Kappa’s discovery on 24 December 2026. The picture comes from your own copy of the game, see README.md, step 1.
It writes one picture for each step into the folder out. Every dot of the strips is a dot of one frame. Nothing is smoothed, repaired or drawn in.
Each half frame is compared with the halves that have the same light, because the light in column 1 changes on the way."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

HOME = Path(__file__).resolve().parents[1]
OUT = HOME / "out"
COLUMNS, FRAMES, SIDE, HALF, PLACES = 4, 32, 64, 32, 66
ORDER = (4, 1, 2, 3)
SHOWN = (28, 4, 19, 12)
COLOURS = ((242, 178, 58), (90, 185, 234), (122, 207, 138), (244, 124, 98))
GROUND, EMPTY = (21, 26, 30), 40
LETTER, SAME_LIGHT, AT_LEAST = 0.08, 0.004, 5


def frames_of(path: Path) -> np.ndarray:
    picture = np.asarray(Image.open(path).convert("RGB"))
    if picture.shape != (FRAMES * SIDE, COLUMNS * SIDE, 3):
        raise SystemExit(f"The picture must be 256 wide and 2048 high, this one is {picture.shape[1]} by {picture.shape[0]}")
    return picture.reshape(FRAMES, SIDE, COLUMNS, SIDE, 3).transpose(2, 0, 1, 3, 4)


def rest_of(column: np.ndarray) -> np.ndarray:
    light = np.log(column @ np.array([0.299, 0.587, 0.114]) + 4)
    rest = np.empty_like(light)
    for half in (slice(0, HALF), slice(HALF, SIDE)):
        part = light[:, half]
        coarse = np.median(part.reshape(FRAMES, 4, 8, 8, 8), axis=(2, 4)).reshape(FRAMES, -1)
        for n in range(FRAMES):
            far = np.maximum(0, np.abs(coarse - coarse[n]) - LETTER).mean(1)
            near = np.lexsort((np.abs(np.arange(FRAMES) - n), far.round(3)))
            same = [i for i in near if far[i] < SAME_LIGHT]
            rest[n, half] = part[n] - np.median(part[same if len(same) >= AT_LEAST else near[:AT_LEAST]], 0)
    return rest


def grey(rest: np.ndarray) -> np.ndarray:
    return np.clip(190 + rest * 1300, 0, 255).astype(np.uint8)


def strip_of(pieces: np.ndarray) -> np.ndarray:
    strip = np.full((COLUMNS * SIDE, PLACES * HALF), EMPTY, np.uint8)
    for row, column in enumerate(ORDER):
        for n in range(FRAMES):
            for half, place in ((pieces[column - 1, n, :HALF], 65 - 2 * n), (pieces[column - 1, n, HALF:], 62 - 2 * n)):
                strip[row * SIDE:(row + 1) * SIDE, place * HALF:(place + 1) * HALF] = half.T
    return strip


def row_of_frames(pictures: np.ndarray, cut: bool) -> Image.Image:
    size, edge, gap = 7 * SIDE, 6, 20
    row = Image.new("RGB", (4 * (size + 2 * edge) + 5 * gap, size + 2 * edge + 2 * gap), GROUND)
    pen = ImageDraw.Draw(row)
    for place, (column, n) in enumerate(zip(ORDER, SHOWN)):
        left = gap + place * (size + 2 * edge + gap)
        pen.rectangle((left, gap, left + size + 2 * edge - 1, gap + size + 2 * edge - 1), fill=COLOURS[place])
        row.paste(Image.fromarray(pictures[column - 1, n]).convert("RGB").resize((size, size), Image.Resampling.NEAREST), (left + edge, gap + edge))
        if cut:
            pen.rectangle((left, gap + edge + size // 2 - 2, left + size + 2 * edge - 1, gap + edge + size // 2 + 1), fill=COLOURS[place])
    return row


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    OUT.mkdir(exist_ok=True)
    columns = frames_of(Path(sys.argv[1]))
    pieces = grey(np.stack([rest_of(column.astype(float)) for column in columns]))
    strip = Image.fromarray(strip_of(pieces))
    row_of_frames(columns, False).save(OUT / "1_frames.png")
    row_of_frames(pieces, True).save(OUT / "2_pieces.png")
    Image.fromarray(pieces.transpose(1, 2, 0, 3).reshape(FRAMES * SIDE, COLUMNS * SIDE)).save(OUT / "2_pieces_all.png")
    strip.save(OUT / "3_square.png")
    strip.resize((strip.width, round(strip.height * 16 / 9)), Image.Resampling.NEAREST).save(OUT / "4_wide.png")
    known = HOME / "result/3_square.png"
    likeness = np.corrcoef(np.asarray(strip).ravel(), np.asarray(Image.open(known)).ravel())[0, 1]
    print("five pictures are in", OUT.name)
    print("CHECK", "ok: the same strip as in the folder result" if likeness > 0.9 else "FAILED: the strip is another one", f"(likeness {likeness:.3f})")
    raise SystemExit(not likeness > 0.9)


if __name__ == "__main__":
    main()
