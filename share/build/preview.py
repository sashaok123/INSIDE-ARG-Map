"""Read photographed sticker numbers and check each sign against the row."""
from collections import defaultdict
import json
import re

SITE = "https://sashaok123.github.io/INSIDE-ARG-Map/"
HUNT = SITE + "#view=stickers&at=hunt"

ISSUE = "https://github.com/twinysam/INSIDE-ARG/issues/new"


def read(path):
    return json.loads(path.read_bytes())


def facts(cards, places, residues, readme):
    record = read(cards)
    grid = read(places)
    period = len(grid)
    assert set(map(int, grid)) == set(range(1, period + 1))
    known = {int(k) or period: {"G": "/", "Y": ".", "R": "-"}[v] for k, v in read(residues).items()}
    photos = {k: v for k, v in record["cards"].items() if v["state"] == "photo"}
    group = defaultdict(list)
    for key, info in photos.items():
        pos = info["place"]
        sign = info["symbol"].replace("•", ".").replace("·", ".")
        assert info["photos"] and int(key) in grid[str(pos)]["known"]
        assert pos == (int(key) - 1) % period + 1 and known[pos] == sign, key
        group[pos].append(key)
    assert set(group) == set(known)
    assert len(group) + sum(len(v) - 1 for v in group.values()) == len(photos)
    a, b, c = next((n, f"{int(n)+period:03}", f"{int(n)+2*period:03}")
                   for n in sorted(photos) if known[photos[n]["place"]] == "/"
                   and all(f"{int(n)+i*period:03}" in photos for i in (1, 2)))
    recent = "300"
    cell = photos[recent]["place"]
    assert known[cell] == "." and cell == 84
    discord = re.search(r'https://discord\.gg/[a-zA-Z0-9_-]+', readme.read_text("utf-8")).group()
    return dict(hunt=HUNT, github=ISSUE, discord=discord,
                signs={str(k): known[k] for k in sorted(known)},
                numbers=sorted(photos),
                places=period, missing=period-len(known), known=len(known), photos=len(photos),
                a=a, b=b, c=c, recent=recent, recent_place=cell)


