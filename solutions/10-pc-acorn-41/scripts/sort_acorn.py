"""Puts the 32 long lines of the PC printer in order until they show the acorn with the number 41: python scripts/sort_acorn.py
REBUILT for the INSIDE ARG map after the messages of Neuralzen, Pitch Bright, LukeFZ and redclover, 9 July 2018. The members moved the lines by hand. Here a draft is made by likeness, then the lines go to the places that redclover posted.
It writes three pictures into the folder out."""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image

HOME = Path(__file__).resolve().parents[1]
LINES = HOME / "materials/printer_lines.txt"
POSTED = HOME / "materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"
OUT = HOME / "out"
SIDE, STARTS, SPREAD, DOT = 32, 1000, 2.0, 24
NEIGHBOURS = {1: 1.0, 2: 0.7, 3: 0.5, 4: 0.3}
COLOURS = {"-": (24, 32, 38), "/": (228, 220, 203), ".": (240, 160, 50)}


def draw(lines: list[str], name: str) -> None:
    cells = np.array([[COLOURS[sign] for sign in line] for line in lines], np.uint8)
    Image.fromarray(cells.repeat(DOT, 0).repeat(DOT, 1)).save(OUT / name)


def edges(line: str) -> tuple[bool, bool]:
    return line[0] == "/", line[-1] == "/"


def wanted_edges(row: int) -> tuple[bool, bool]:
    return row % 3 == 0, row % 2 == 1


def unlikeness(lines: list[str]) -> np.ndarray:
    slashes = np.array([[sign == "/" for sign in line[1:-1]] for line in lines], float)
    place = np.arange(slashes.shape[1])
    blur = np.exp(-((place[:, None] - place) ** 2) / (2 * SPREAD**2))
    soft = slashes @ (blur / blur.sum(1, keepdims=True))
    return ((soft[:, None] - soft) ** 2).sum(2)


def draft(lines: list[str]) -> list[str]:
    far = unlikeness(lines)
    steps = np.abs(np.arange(SIDE)[:, None] - np.arange(SIDE))
    weight = sum(value * (steps == step) for step, value in NEIGHBOURS.items())
    rows_of = {kind: [row for row in range(SIDE) if wanted_edges(row) == kind] for kind in {edges(line) for line in lines}}
    swaps = [(a, b) for rows in rows_of.values() for a in rows for b in rows if a < b]
    random, best = np.random.default_rng(41), (np.inf, np.arange(SIDE))
    for _ in range(STARTS):
        order = np.empty(SIDE, int)
        for kind, rows in rows_of.items():
            order[rows] = random.permutation([i for i, line in enumerate(lines) if edges(line) == kind])
        cost, moved = (weight * far[np.ix_(order, order)]).sum(), True
        while moved:
            moved = False
            for a, b in swaps:
                other = order.copy()
                other[[a, b]] = order[[b, a]]
                new = (weight * far[np.ix_(other, other)]).sum()
                if new < cost - 1e-9:
                    order, cost, moved = other, new, True
        best = min(best, (cost, order), key=lambda one: one[0])
    return [lines[i] for i in best[1]]


def main() -> None:
    OUT.mkdir(exist_ok=True)
    everything = LINES.read_text().split()
    lines = sorted(line for line in everything if len(line) == SIDE)
    print(len(everything), "lines,", len(lines), "of them with 32 signs")
    print("begin with a slash:", sum(edges(line)[0] for line in lines), " end with a slash:", sum(edges(line)[1] for line in lines))
    draw(lines, "1_alphabet.png")
    first = draft(lines)
    draw(first, "2_draft.png")
    acorn = POSTED.read_text().split()
    wrong = [row + 1 for row in range(SIDE) if first[row] != acorn[row]]
    print("draft:", SIDE - len(wrong), "lines at the right place, still to move by eye: rows", *wrong)
    draw(acorn, "3_acorn.png")
    dots = sum(line.count(".") for line in acorn)
    right = sorted(acorn) == lines and dots == 103 and all(edges(line) == wanted_edges(row) for row, line in enumerate(acorn))
    print("dots:", dots)
    print("CHECK", "ok: the same 32 lines, every third begins and every second ends with a slash, 103 dots" if right else "FAILED")
    raise SystemExit(not right)


if __name__ == "__main__":
    main()
