"""make_compare.py: style lab round 3 (three modes) comparison sheet -> compare.jpg (7 Dec 2026).
usage (from Animation/): .venv/bin/python 2D/Psychology/style_lab/three_modes/make_compare.py
Frames in narration order, two per row, each labelled with its mode and the line it carries."""
import pathlib
from PIL import Image, ImageDraw, ImageFont
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[3]
FONT = ImageFont.truetype(str(ROOT / "_shared" / "fonts" / "ComicNeue-Bold.ttf"), 30)
SMALL = ImageFont.truetype(str(ROOT / "_shared" / "fonts" / "ComicNeue-Bold.ttf"), 22)
ROWS = [  # (file, mode, line)
    ("notebook/out/note_study.png", "NOTEBOOK 2D", '"In 2012, ... Hofmann and Roy Baumeister ran a study..."'),
    ("story/out/story_A.png", "STORY 3D", '"...asked what they were craving and resisting" (phone survey)'),
    ("story/out/dive_1.png", "DIVE IN 1/3", "transition: push into his head"),
    ("story/out/dive_2.png", "DIVE IN 2/3", "transition: through the folds"),
    ("hq/out/dive_3.png", "DIVE IN 3/3", "arrival in Brain HQ"),
    ("hq/out/hq_wide.png", "MECHANISM 3D", '"...should have been the ones resisting the hardest..."'),
    ("hq/out/hq_close.png", "MECHANISM 3D", '"They weren\'t winning the fight. They were somehow never in it."'),
    ("notebook/out/note_result.png", "NOTEBOOK 2D", '"...weaker desires, less inner conflict, and less resistance overall."'),
]
TW, TH, BAR, PAD = 960, 540, 64, 16
COL = {"NOTEBOOK 2D": "#E9A83A", "STORY 3D": "#FFCF3A", "MECHANISM 3D": "#F2A1AE"}
sheet = Image.new("RGB", (2 * TW + 3 * PAD, 4 * (TH + BAR) + 5 * PAD), "#22192B"); d = ImageDraw.Draw(sheet)
for i, (f, mode, line) in enumerate(ROWS):
    x, y = PAD + (i % 2) * (TW + PAD), PAD + (i // 2) * (TH + BAR + PAD)
    im = Image.open(HERE / f).convert("RGB").resize((TW, TH), Image.LANCZOS); sheet.paste(im, (x, y + BAR))
    c = COL.get(mode, "#FF5B2B"); tw = d.textlength(mode, font=FONT)
    d.rounded_rectangle((x, y + 6, x + tw + 28, y + BAR - 8), 10, fill=c); d.text((x + 14, y + 10), mode, font=FONT, fill="#22192B")
    d.text((x + tw + 44, y + 18), f"{i + 1}. {line}", font=SMALL, fill="#F6E9D0")
out = HERE / "compare.jpg"; sheet.save(out, quality=90); print(out, sheet.size)
