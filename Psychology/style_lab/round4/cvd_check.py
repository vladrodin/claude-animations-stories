"""cvd_check.py: how a frame reads without colour (style lab round 4, 7 Dec 2026). Writes ONE small sheet per frame:
normal | greyscale (luma) | deuteranopia | protanopia, each at --w px wide (default 600, the phone-size check).
The meaning colours (red = wrong, green = right, amber = ambiguous; COLOUR.md) must stay apart in all four.
usage (from Animation/): .venv/bin/python 2D/Psychology/style_lab/round4/cvd_check.py IMG [IMG ...] --out OUT.jpg [--w 600]
Simulation: Machado, Oliveira & Fernandes 2009, severity 1.0, applied in linear RGB."""
import sys, argparse, numpy as np
from PIL import Image, ImageDraw
M = {"deuteranopia": np.array([[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]]),
     "protanopia": np.array([[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]])}
def lin(a): return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
def srgb(a): a = np.clip(a, 0, 1); return np.where(a <= 0.0031308, a * 12.92, 1.055 * a ** (1 / 2.4) - 0.055)
def views(im):
    a = np.asarray(im.convert("RGB"), dtype=np.float64) / 255; L = lin(a); out = [("normal", im.convert("RGB"))]
    y = L @ np.array([0.2126, 0.7152, 0.0722]); g = srgb(y)[..., None].repeat(3, 2)
    out.append(("greyscale", Image.fromarray((g * 255).astype(np.uint8))))
    for k, m in M.items(): out.append((k, Image.fromarray((srgb(L @ m.T) * 255).astype(np.uint8))))
    return out
ap = argparse.ArgumentParser(); ap.add_argument("imgs", nargs="+"); ap.add_argument("--out", required=True); ap.add_argument("--w", type=int, default=600)
o = ap.parse_args(); rows = []
for p in o.imgs:
    im = Image.open(p); h = round(im.height * o.w / im.width); rows.append([(k, v.resize((o.w, h), Image.LANCZOS)) for k, v in views(im)])
h = rows[0][0][1].height; S = Image.new("RGB", (4 * o.w + 5 * 6, len(rows) * (h + 22) + 6), "#111"); d = ImageDraw.Draw(S)
for i, r in enumerate(rows):
    for j, (k, v) in enumerate(r):
        x, y = 6 + j * (o.w + 6), 6 + i * (h + 22); d.text((x, y), f"{o.imgs[i].split('/')[-1]} · {k}", fill="#ddd"); S.paste(v, (x, y + 16))
S.save(o.out, quality=88); print(o.out, S.size)
