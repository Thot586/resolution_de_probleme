"""Regenerate the embedded italic font (WOFF2 subset in assets/fonts/, embedded in index.html by the build).

Headings (Jost) and upright body text (Atkinson Hyperlegible Next) come from the shared design system, copied in
vendor/socle/polices: this script does not touch them. The design system has no italic, so the italic of Atkinson
Hyperlegible Next (variable, weights 400 to 800) stays here: the source file covers 200 to 800; the subset keeps the
range the styles use.

SIL Open Font License 1.1 (assets/fonts/OFL-AtkinsonHyperlegibleNext.txt); a subset is a modified version and keeps the
same license.

Usage (needs fontTools and brotli: pip install fonttools brotli):
    python scripts/subset-font.py
Then run: npm run build
"""
import glob
import io
import os
import sys

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, "assets", "fonts")
# (source, target, weight range kept for a variable font, OpenType features kept)
JOBS = (
    ("AtkinsonHyperlegibleNext-Italic[wght].ttf", "AtkinsonHyperlegibleNext-Italic.subset.woff2", (400, 800), ["kern", "ccmp", "locl", "mark", "mkmk", "case", "tnum", "pnum"]),
)

# Characters actually written in the app (pages, scripts, template) ...
used = set()
for pattern in ("pages/*.html", "scripts/*.js", "index.template.html"):
    for path in glob.glob(os.path.join(ROOT, pattern)):
        with open(path, encoding="utf-8") as handle:
            used.update(handle.read())
# ... plus a safety margin so text typed by a person in a heading-styled place never falls back:
# Basic Latin, Latin-1 Supplement, Latin Extended-A, general punctuation, euro sign.
margin = set()
for start, end in ((0x20, 0x7E), (0xA0, 0x17F), (0x2010, 0x2027), (0x2030, 0x203A), (0x20AC, 0x20AC), (0x2122, 0x2122)):
    margin.update(chr(code) for code in range(start, end + 1))
wanted = {ord(char) for char in (used | margin) if char >= " " and char != "\x7f"}

for source_name, target_name, weights, features in JOBS:
    source = os.path.join(FONTS, source_name)
    target = os.path.join(FONTS, target_name)
    font = TTFont(source)
    if weights:
        # Narrow the weight axis, then reload the result so the subsetter sees plain (not lazily loaded) tables.
        buffer = io.BytesIO()
        instancer.instantiateVariableFont(font, {"wght": weights}).save(buffer)
        buffer.seek(0)
        font = TTFont(buffer)
    available = set(font.getBestCmap())
    unicodes = sorted(wanted & available)

    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = features
    options.hinting = False
    options.desubroutinize = True
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]  # keep copyright and license notices
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)
    subset.save_font(font, target, options)

    print(f"{target_name}: {len(unicodes)} characters kept; {os.path.getsize(source)} B (TTF) -> {os.path.getsize(target)} B (WOFF2)")
    missing = sorted(char for char in used if ord(char) >= 0x20 and ord(char) not in available and char not in "\t\n\r\x7f")
    if missing:
        print("  used in the app but absent from the font (they use the fallback font):", " ".join(f"U+{ord(char):04X}" for char in missing)[:400])
sys.exit(0)
