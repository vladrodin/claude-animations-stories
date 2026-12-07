"""make_compare.py: style lab round 4 (grown-up variations) comparison sheet -> compare.jpg (7 Dec 2026).
usage (from Animation/): .venv/bin/python 2D/Psychology/style_lab/round4/make_compare.py
One row per variation, one column per moment (kitchen, hq, result, punch, + any alt frames such as deep_ink's hq_nobrain).
Round 3's look is the first row, for reference."""
import pathlib
from PIL import Image, ImageDraw, ImageFont
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[3]
INTER = str(ROOT / "_shared" / "toolkit" / "fonts" / "Inter.ttf")
def font(size, wt):
    f = ImageFont.truetype(INTER, size)
    try: f.set_variation_by_axes([wt, 24])
    except Exception: pass
    return f
HEAD, SUB, COLH = font(34, 650), font(21, 420), font(24, 600)
R3 = HERE.parent / "three_modes"
COLS = [("kitchen", "STORY 3D · craving / resisting"), ("hq", "MECHANISM 3D · the tug of war"), ("result", "NOTEBOOK 2D · the result"),
        ("punch", "PUNCH · “never in it”"), ("hq_nobrain", "ALT · HQ without the brain"), ("punch_red", "ALT · punch in red")]
ROWS = [  # (label, subtitle, {column: path})
    ("Round 3 (reference)", "Full-Colour Flat: judged “too colourful, made for kids”",
     {"kitchen": R3 / "story/out/story_A.png", "hq": R3 / "hq/out/hq_wide.png", "result": R3 / "notebook/out/note_result.png", "punch": R3 / "hq/out/hq_close.png"}),
    ("A · ink_night", "black stick figure, 3D world at night (IFOLOGY principles) · no curl/tee, no brain", None),
    ("B · deep_ink", "our look grown up · curl + yellow tee kept, brain kept (alt: without)", None),
    ("C · quiet_figure", "our look grown up · anonymous adult figure, no curl/tee, no brain", None),
    ("D · mono_red", "near-monochrome night, one red · curl kept, no tee, no brain", None),
    ("D2 · mono_red_v2", "the owner's pick + meaning colours (COLOUR.md): red = wrong · green = right · amber = open", None),
    ("D3 · mono_red_v3", "PICKED: hand-chalked Kalam in the world · the result as a scene (result_two), no chart",
     {k: HERE / "mono_red_v3" / "out" / f"{v}.png" for k, v in [("kitchen", "kitchen"), ("hq", "hq"), ("result", "result_two"), ("punch", "punch")]}),
]
TW, TH, PAD, LH, CH = 640, 360, 14, 64, 44
cols = [c for c in COLS if any((r[2] or {}).get(c[0]) or (HERE / r[0].split(" · ")[-1] / "out" / f"{c[0]}.png").exists() for r in ROWS)]
W = PAD + len(cols) * (TW + PAD); H = PAD + CH + len(ROWS) * (LH + TH + PAD)
sheet = Image.new("RGB", (W, H), "#17141C"); d = ImageDraw.Draw(sheet)
for j, (k, t) in enumerate(cols): d.text((PAD + j * (TW + PAD), PAD + 6), t.upper(), font=COLH, fill="#B9B2A6")
for i, (lab, sub, files) in enumerate(ROWS):
    y = PAD + CH + i * (LH + TH + PAD)
    d.text((PAD, y + 4), lab, font=HEAD, fill="#F4EDE1"); d.text((PAD + d.textlength(lab, font=HEAD) + 24, y + 16), sub, font=SUB, fill="#9C958A")
    for j, (k, _) in enumerate(cols):
        p = (files or {}).get(k) or (HERE / lab.split(" · ")[-1] / "out" / f"{k}.png")
        x = PAD + j * (TW + PAD)
        if p.exists(): sheet.paste(Image.open(p).convert("RGB").resize((TW, TH), Image.LANCZOS), (x, y + LH))
        else: pass   # no frame for this moment in this row
out = HERE / "compare.jpg"; sheet.save(out, quality=90); print(out, sheet.size)
