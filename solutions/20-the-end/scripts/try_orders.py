"""Tries the orders of the half frames and of the four columns: python scripts/try_orders.py
OUR OWN script, made again in a short form for the INSIDE ARG map after the work of 24 December 2026. It needs no game: it reads the grey sheet of all 128 frames, result/2_pieces_all.png, or your own one in the folder out.
Part 1 asks which half frames continue each other, a fit of 1 is best. Part 2 draws all 24 orders of the columns in one picture, out/3_all_orders.png, and the eye chooses."""
from __future__ import annotations

from itertools import permutations
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

HOME = Path(__file__).resolve().parents[1]
OUT = HOME / "out"
SHEET = "2_pieces_all.png"
COLUMNS, FRAMES, SIDE, HALF, EDGE, RANDOM = 4, 32, 64, 32, 4, 300
STEPS, GAPS = (-3, -2, -1, 1, 2, 3), range(-9, 10)


def halves() -> np.ndarray:
    path = OUT / SHEET if (OUT / SHEET).exists() else HOME / "result" / SHEET
    print("sheet:", path.relative_to(HOME).as_posix())
    sheet = np.asarray(Image.open(path).convert("L")).astype(float)
    frames = sheet.reshape(FRAMES, SIDE, COLUMNS, SIDE).transpose(2, 0, 1, 3)
    return (np.clip(frames, 110, 210) - 190).reshape(COLUMNS, FRAMES, 2, HALF, SIDE)


def places(step: int, gap: int) -> dict[int, tuple[int, int]]:
    upper = {-step * n: (n, 0) for n in range(FRAMES)}
    lower = {-step * n + gap: (n, 1) for n in range(FRAMES)}
    return {} if upper.keys() & lower.keys() else upper | lower


def fit(pieces: np.ndarray, pairs: list[tuple[tuple[int, int], tuple[int, int]]]) -> float:
    ends = [pieces[:, n, half, -EDGE:].mean(1) for (n, half), _ in pairs]
    beginnings = [pieces[:, n, half, :EDGE].mean(1) for _, (n, half) in pairs]
    return float(np.corrcoef(np.ravel(ends), np.ravel(beginnings))[0, 1])


def neighbours(order: dict[int, tuple[int, int]]) -> list[tuple[tuple[int, int], tuple[int, int]]]:
    return [(order[place], order[place + 1]) for place in sorted(order) if place + 1 in order]


def best_places(pieces: np.ndarray) -> tuple[int, int]:
    tried, skipped = [], 0
    for step in STEPS:
        for gap in GAPS:
            order = places(step, gap)
            holes = max(order) - min(order) + 1 - len(order) if order else FRAMES
            if holes > abs(gap):
                skipped += 1
                continue
            tried.append((fit(pieces, neighbours(order)), step, gap))
    tried.sort(reverse=True)
    print(len(tried), "ways to put the halves in places,", skipped, "more leave holes or put two halves in one place")
    for score, step, gap in tried[:4]:
        print(f"   fit {score:.2f}: from frame to frame {step:+} places to the left, lower half {gap:+} places from the upper one")
    return tried[0][1:]


def random_places(pieces: np.ndarray) -> float:
    random, everything = np.random.default_rng(24), [(n, half) for n in range(FRAMES) for half in (0, 1)]
    scores = []
    for _ in range(RANDOM):
        mixed = [everything[i] for i in random.permutation(len(everything))]
        scores.append(fit(pieces, list(zip(mixed, mixed[1:]))))
    return max(scores)


def draw_columns(pieces: np.ndarray, order: dict[int, tuple[int, int]]) -> None:
    first, wide = min(order), max(order) - min(order) + 1
    columns = np.full((COLUMNS, SIDE, wide * HALF), 40, np.uint8)
    for place, (n, half) in order.items():
        columns[:, :, (place - first) * HALF:(place - first + 1) * HALF] = (pieces[:, n, half].transpose(0, 2, 1) + 190).astype(np.uint8)
    small, high, gap = wide * HALF // 2, COLUMNS * SIDE // 2, 26
    sheet = Image.new("RGB", (2 * small + 3 * gap, 12 * (high + gap) + gap), (21, 26, 30))
    pen = ImageDraw.Draw(sheet)
    for i, columns_down in enumerate(permutations(range(COLUMNS))):
        left, top = gap + i // 12 * (small + gap), gap + i % 12 * (high + gap)
        strip = Image.fromarray(np.concatenate([columns[column] for column in columns_down]))
        sheet.paste(strip.resize((small, high), Image.Resampling.BOX).convert("RGB"), (left, top))
        pen.text((left, top - 16), "columns from top to bottom: " + ", ".join(str(column + 1) for column in columns_down), fill=(230, 224, 212))
    sheet.quantize(48).save(OUT / "3_all_orders.png")


def main() -> None:
    OUT.mkdir(exist_ok=True)
    pieces = halves()
    step, gap = best_places(pieces)
    order = places(step, gap)
    ours, others = fit(pieces, neighbours(order)), random_places(pieces)
    print(f"{RANDOM} random orders: the best one fits {others:.2f}, this one {ours:.2f}")
    draw_columns(pieces, order)
    print("now look at out/3_all_orders.png: only one of the 24 orders gives two words")
    right = (step, gap) == (2, -3) and ours > 2 * others
    print("CHECK", "ok: two places to the left with every frame, the lower half three places left of the upper one" if right else "FAILED")
    raise SystemExit(not right)


if __name__ == "__main__":
    main()
