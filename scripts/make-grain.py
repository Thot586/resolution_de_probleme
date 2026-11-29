"""Generate the paper grain (assets/grain.png), embedded in index.html by the build (__GRAIN_PNG__).

A small tile of neutral mid-grey specks with a very low, random opacity (0 to 9 %, about 3 % on average): the same tile
darkens the light theme a little and lightens the dark theme a little. A fixed image is cheaper to paint than an SVG
turbulence filter, everywhere (including Safari and software rendering). The opacity takes a few levels only, so the
PNG stays small. The seed is fixed: the file only changes if this script changes.

Usage (needs Pillow): python scripts/make-grain.py
Then run: npm run build
"""
import os
import random

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TARGET = os.path.join(ROOT, "assets", "grain.png")
SIZE = 96
LEVELS = (0, 0, 0, 0, 10, 16, 24)  # alpha out of 255: mostly clear, some specks

rng = random.Random(1729)
tile = Image.new("LA", (SIZE, SIZE))
tile.putdata([(128, rng.choice(LEVELS)) for _ in range(SIZE * SIZE)])
tile.save(TARGET, optimize=True)
print(f"{TARGET}: {os.path.getsize(TARGET)} B")
