"""Counts how many breaks in the pattern of the acorn lie on letters of LIFE DETECTED and on live cells of step 41: python scripts/gaps_41.py
MADE for the INSIDE ARG map. The breaks are the cells that DAD3ANK framed on 11 July 2018 (materials/gaps.txt).
It also moves the letters to the 246 other places up to 6 rows and 9 columns away and counts again."""
from __future__ import annotations

import numpy as np

from life_41 import HOME, POSTED, grown

GAPS = HOME / "materials/gaps.txt"
DOWN, ACROSS = 6, 9


def framed(kind: str) -> list[tuple[int, int]]:
    rows = [line.split() for line in GAPS.read_text().splitlines()]
    return [(int(row) - 1, int(column) - 1) for name, row, column in (one for one in rows if len(one) == 3) if name == kind]


def layers() -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    signs = np.array([list(line) for line in POSTED.read_text().split()])
    dots, slashes, life = signs == ".", signs == "/", grown()
    high, wide = life.shape
    _, top, left = max(((dots[top:top + high, left:left + wide] & life).sum(), top, left) for top in range(33 - high) for left in range(33 - wide))
    over = np.zeros((32, 32), bool)
    over[top:top + high, left:left + wide] = life
    return slashes, over, (dots & ~over) | (over & ~dots & ~slashes)


def covered(cells: np.ndarray, places: list[tuple[int, int]], down: int = 0, across: int = 0) -> list[tuple[int, int]]:
    return [(row, column) for row, column in places if 0 <= row - down < 32 and 0 <= column - across < 32 and cells[row - down, column - across]]


def named(places: list[tuple[int, int]]) -> str:
    return ", ".join(f"{row + 1}/{column + 1}" for row, column in places)


def main() -> None:
    breaks, extra = framed("break"), framed("extra")
    slashes, over, letters = layers()
    on_letters = covered(letters, breaks)
    on_cells = [place for place in covered(over, breaks) if place not in on_letters]
    alone = [place for place in breaks if place not in on_letters + on_cells]
    unexplained = [place for place in extra if place not in covered(letters | over, extra)]
    moved = [len(covered(letters, breaks, down, across)) for down in range(-DOWN, DOWN + 1) for across in range(-ACROSS, ACROSS + 1) if down or across]

    print("breaks:", len(breaks), " extra slashes:", len(extra), " (row/column)")
    print("on letters:", len(on_letters), "-", named(on_letters))
    print("on live cells:", len(on_cells), "-", named(on_cells))
    print("on neither:", len(alone), "-", named(alone))
    print("extra slashes on neither:", len(unexplained), "-", named(unexplained))
    print("letters moved to", len(moved), "other places cover at most", max(moved), "breaks")
    right = not any(slashes[place] for place in breaks) and all(slashes[place] for place in extra)
    right = right and (len(on_letters), len(on_cells), alone, len(unexplained), len(moved), max(moved)) == (15, 6, [(25, 21)], 4, 246, 12)
    print("CHECK", "ok: 15 breaks on letters, 6 on live cells, one break and four extra slashes left" if right else "FAILED")
    raise SystemExit(not right)


if __name__ == "__main__":
    main()
