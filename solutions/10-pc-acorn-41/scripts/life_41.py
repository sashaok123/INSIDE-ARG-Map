"""Lays step 41 of the Game of Life pattern Acorn over the acorn of the PC printer and shows LIFE DETECTED: python scripts/life_41.py
REBUILT for the INSIDE ARG map after the messages of 4987372 (10 and 25 June 2021) and Pitch Bright (25 June 2021). The picture is the order of lines that redclover posted on 9 July 2018.
It writes three pictures into the folder out."""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image

HOME = Path(__file__).resolve().parents[1]
POSTED = HOME / "materials/members/2018-07-09_redclover_inside-pc-long-ascii.txt"
OUT = HOME / "out"
ACORN = ((0, 1, 0, 0, 0, 0, 0), (0, 0, 0, 1, 0, 0, 0), (1, 1, 0, 0, 1, 1, 1))
STEPS, ROOM, DOT = 41, 60, 24
DASH, SLASH, POINT, CELL, HIT = (24, 32, 38), (228, 220, 203), (240, 160, 50), (90, 175, 230), (120, 205, 140)
WORDS = """
....................#..#.##.##..
....................#....#..#...
....................#..#.##.##..
....................#..#.#..#...
....................##.#.#..##..
................................
..##..##.###.##.##.###.##.##....
..#.#.#...#..#..#...#..#..#.#...
..#.#.##..#..##.#...#..##.#.#...
..#.#.#...#..#..#...#..#..#.#...
..##..##..#..##.##..#..##.##....
"""


def draw(cells: np.ndarray, name: str) -> None:
    Image.fromarray(cells.astype(np.uint8).repeat(DOT, 0).repeat(DOT, 1)).save(OUT / name)


def step(field: np.ndarray) -> np.ndarray:
    around = sum(np.roll(field, (down, right), (0, 1)) for down in (-1, 0, 1) for right in (-1, 0, 1)) - field
    return ((around == 3) | ((field == 1) & (around == 2))).astype(int)


def grown() -> np.ndarray:
    field = np.zeros((2 * ROOM, 2 * ROOM), int)
    field[ROOM:ROOM + 3, ROOM:ROOM + 7] = ACORN
    for _ in range(STEPS):
        field = step(field)
    rows, columns = np.nonzero(field)
    return field[rows.min():rows.max() + 1, columns.min():columns.max() + 1].astype(bool)


def main() -> None:
    OUT.mkdir(exist_ok=True)
    signs = np.array([list(line) for line in POSTED.read_text().split()])
    dots, slashes, life = signs == ".", signs == "/", grown()
    high, wide = life.shape
    print("step", STEPS, "has", life.sum(), "living cells in", high, "rows and", wide, "columns")
    places = [((dots[top:top + high, left:left + wide] & life).sum(), top, left) for top in range(33 - high) for left in range(33 - wide)]
    (hits, top, left), second = sorted(places, reverse=True)[:2]
    print("best place: row", top + 1, "column", left + 1, "with", hits, "cells on dots. Second best place:", second[0])
    over = np.zeros((32, 32), bool)
    over[top:top + high, left:left + wide] = life

    picture = np.full((32, 32, 3), DASH)
    picture[slashes], picture[dots] = SLASH, POINT
    alone = np.full((32, 32, 3), DASH)
    alone[over] = CELL
    draw(alone, "4_step_41.png")
    both = picture.copy()
    both[over], both[over & dots] = CELL, HIT
    draw(both, "5_both.png")
    left_over = (dots & ~over) | (over & ~dots & ~slashes)
    words = np.full((32, 32, 3), DASH)
    words[left_over] = POINT
    draw(words, "6_words.png")

    print("dots before:", dots.sum(), " taken away:", (dots & over).sum(), " dashes turned into dots:", (over & ~dots & ~slashes).sum(), " cells on slashes:", (over & slashes).sum())
    read = ["".join("#" if dot else "." for dot in row) for row in left_over]
    print("\n".join(read[15:28]).replace(".", " "))
    right = life.sum() == 102 and hits == 52 and read[16:27] == WORDS.split() and left_over.sum() == WORDS.count("#")
    print("CHECK", "ok: 102 cells, 52 of them on dots, the dots that are left say LIFE DETECTED" if right else "FAILED")
    raise SystemExit(not right)


if __name__ == "__main__":
    main()
