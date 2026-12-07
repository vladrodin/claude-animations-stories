"""avatar_sizes.py: show avatar options the way YouTube does: circle-cropped at 176, 98 and 40 px, on YouTube's light and dark
backgrounds, optionally beside other channels' avatars for context (those stay out of this folder; pass their folder).
usage (from Animation/): .venv/bin/python 2D/Psychology/channel/branding/avatar_sizes.py OUT.png AV.png [AV.png ...] [--lane DIR]"""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFont
ROOT = pathlib.Path(__file__).resolve().parents[4]
FONT = ImageFont.truetype(str(ROOT / "_shared/toolkit/fonts/Inter.ttf"), 13)

def circ(im, d):
    im = im.convert("RGB").resize((d * 4, d * 4), Image.LANCZOS).resize((d, d), Image.LANCZOS)
    m = Image.new("L", (d * 4, d * 4), 0); ImageDraw.Draw(m).ellipse((0, 0, d * 4 - 1, d * 4 - 1), fill=255); m = m.resize((d, d), Image.LANCZOS)
    out = Image.new("RGBA", (d, d)); out.paste(im, (0, 0), m); return out

def main(a):
    out = a[0]; files = [f for f in a[1:] if not f.startswith("--")]
    lane = []
    if "--lane" in a: d = pathlib.Path(a[a.index("--lane") + 1]); files = [f for f in files if f != str(d)]; lane = sorted(d.glob("*.jpg"))
    rows = [(pathlib.Path(f).stem, Image.open(f)) for f in files]
    W = 40 + 176 + 30 + 2 * (98 + 30 + 40 + 30) + 40; RH = 200
    sheet = Image.new("RGB", (max(W, 40 + len(lane) * 110), 40 + RH * len(rows) + (170 if lane else 0)), (24, 24, 24)); dr = ImageDraw.Draw(sheet)
    for i, (n, im) in enumerate(rows):
        y = 30 + i * RH; dr.text((40, y), n, fill=(220, 220, 220), font=FONT); y += 18
        sheet.paste(circ(im, 176), (40, y), circ(im, 176))
        x = 40 + 176 + 30
        for bg in ((255, 255, 255), (15, 15, 15)):   # YouTube light / dark page
            dr.rectangle((x - 10, y, x + 98 + 30 + 40 + 10, y + 176), fill=bg)
            a98 = circ(im, 98); sheet.paste(a98, (x, y + 39), a98); a40 = circ(im, 40); sheet.paste(a40, (x + 98 + 30, y + 68), a40)
            x += 98 + 30 + 40 + 30 + 10
    if lane:
        y = 40 + RH * len(rows); dr.text((40, y), "lane at 98 px (dark page)", fill=(220, 220, 220), font=FONT); y += 20
        dr.rectangle((30, y - 4, 40 + len(lane) * 110, y + 110), fill=(15, 15, 15))
        for j, f in enumerate(lane):
            a98 = circ(Image.open(f), 98); sheet.paste(a98, (40 + j * 110, y + 4), a98)
    sheet.save(out); print("wrote", out)

if __name__ == "__main__":
    main(sys.argv[1:])
