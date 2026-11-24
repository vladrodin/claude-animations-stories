"""Getaway Math channel branding (RETIRED name; the channel is Heist Anatomy, see export_heist_anatomy.py): profile picture (800x800) and banner (2560x1440).

Drawn in code in the same flat look as the episodes (kit/flat.js): navy night, lamp glow, black outlines,
the masked robber head, gold bars and masking-tape labels. Fonts: Anton (titles) and Comic Neue Bold (tape writing, like 'Hand').
Run from the repo root: .venv/bin/python 2D/Heists/channel/branding/make_branding.py
"""
import math
import pathlib

from PIL import Image, ImageDraw, ImageFilter, ImageFont

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
ANTON = str(ROOT / "_shared/toolkit/fonts/Anton-Regular.ttf")
HAND = str(ROOT / "_shared/toolkit/fonts/ComicNeue-Bold.ttf")

INK = (27, 28, 38)
NAVY = (22, 32, 58)
NAVY_DEEP = (11, 16, 32)
CREAM = (241, 230, 200)
TAPE = (232, 214, 160)
MASK = (35, 35, 43)
SKIN = (232, 185, 143)
GOLD = (242, 182, 50)
GOLD_TOP = (255, 211, 92)
GOLD_DARK = (190, 130, 30)
RED = (235, 52, 40)
SS = 2  # draw at 2x and shrink, for smooth edges


def night(w, h, cx, cy, r):
    """Navy background with a warm lamp glow at (cx, cy)."""
    im = Image.new("RGB", (w, h), NAVY_DEEP)
    glow = Image.new("L", (w, h), 0)
    gd = ImageDraw.Draw(glow)
    for i in range(60, 0, -1):
        rr = r * i / 60
        gd.ellipse([cx - rr, cy - rr * 0.8, cx + rr, cy + rr * 0.8], fill=int(255 * (1 - i / 60) ** 1.4))
    glow = glow.filter(ImageFilter.GaussianBlur(r / 20))
    mid = Image.new("RGB", (w, h), NAVY)
    im = Image.composite(mid, im, glow)
    warm = Image.new("RGB", (w, h), (70, 62, 70))
    return Image.composite(warm, im, glow.point(lambda v: int(v * 0.35)))


def backlight(img, cx, cy, r, col=(58, 72, 116)):
    """Soft lighter-navy halo so the dark balaclava stands off the night."""
    m = Image.new("L", img.size, 0)
    ImageDraw.Draw(m).ellipse([cx - r, cy - r, cx + r, cy + r], fill=255)
    img.paste(Image.new("RGBA", img.size, col + (255,)), (0, 0), m.filter(ImageFilter.GaussianBlur(r * 0.35)))


def robber_head(d, cx, cy, R, ow):
    """The series' masked robber: dark balaclava, skin eye slot, dot eyes, bobble on top."""
    d.ellipse([cx - R * 0.15 - ow, cy - R * 1.15 - ow, cx + R * 0.15 + ow, cy - R * 0.85 + ow], fill=INK)
    d.ellipse([cx - R * 0.15, cy - R * 1.15, cx + R * 0.15, cy - R * 0.85], fill=MASK)
    d.ellipse([cx - R - ow, cy - R - ow, cx + R + ow, cy + R + ow], fill=INK)
    d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=MASK)
    for i in range(-5, 6):  # knit ribs, very faint, kept inside the head
        x = cx + i * R * 0.17
        hh = math.sqrt(max(0, (R * 0.93) ** 2 - (x - cx) ** 2))
        d.line([x, cy - hh, x, cy + hh], fill=(44, 44, 54), width=max(2, int(R * 0.04)))
    ex = cx + R * 0.1
    sw, sh = R * 1.44, R * 0.47
    d.rounded_rectangle([ex - sw / 2 - ow * 0.6, cy - sh * 0.55 - ow * 0.6, ex + sw / 2 + ow * 0.6, cy + sh * 0.45 + ow * 0.6], radius=sh / 2 + ow * 0.6, fill=INK)
    d.rounded_rectangle([ex - sw / 2, cy - sh * 0.55, ex + sw / 2, cy + sh * 0.45], radius=sh / 2, fill=SKIN)
    for k in (-1, 1):
        x = ex + k * R * 0.3
        d.ellipse([x - R * 0.08, cy - R * 0.12, x + R * 0.08, cy + R * 0.09], fill=INK)


def gold_bar(d, cx, cy, w, ow):
    """A gold bar seen from the front: trapezoid body and lighter top face, black outline."""
    h = w * 0.36
    body = [(cx - w / 2, cy + h / 2), (cx + w / 2, cy + h / 2), (cx + w * 0.38, cy - h * 0.1), (cx - w * 0.38, cy - h * 0.1)]
    top = [(cx - w * 0.38, cy - h * 0.1), (cx + w * 0.38, cy - h * 0.1), (cx + w * 0.3, cy - h / 2), (cx - w * 0.3, cy - h / 2)]
    for poly, col in ((body, GOLD), (top, GOLD_TOP)):
        d.polygon(poly, fill=col, outline=INK, width=ow)
    d.line([(cx - w * 0.22, cy + h * 0.2), (cx + w * 0.22, cy + h * 0.2)], fill=GOLD_DARK, width=max(2, ow // 2))


def tape(img, cx, cy, text, size, angle=-1.5, col=TAPE, fg=INK):
    """Masking tape strip with marker writing, torn zig-zag ends (as tag() in kit/flat.js)."""
    f = ImageFont.truetype(HAND, size)
    tw = ImageDraw.Draw(img).textlength(text, font=f)
    w, h = tw + size * 1.6, size * 1.6
    pad = int(size)
    layer = Image.new("RGBA", (int(w) + 2 * pad, int(h) + 2 * pad), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    x0, y0, x1, y1 = pad, pad, pad + w, pad + h
    zig = size * 0.22
    pts = [(x0 + (i % 2) * zig, y0 + i * h / 6) for i in range(7)] + [(x1 - ((i + 1) % 2) * zig, y0 + i * h / 6) for i in range(6, -1, -1)]
    shadow = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).polygon([(x, y + size * 0.12) for x, y in pts], fill=(0, 0, 0, 110))
    layer.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(size * 0.12)))
    ld.polygon(pts, fill=col + (242,))
    ld.text(((x0 + x1) / 2, (y0 + y1) / 2 + size * 0.05), text, font=f, fill=fg, anchor="mm")
    layer = layer.rotate(angle, resample=Image.BICUBIC, expand=True)
    img.alpha_composite(layer, (int(cx - layer.width / 2), int(cy - layer.height / 2)))


def title(img, cx, cy, size, words):
    """Anton title with a black outline and soft drop shadow (as the thumbnail)."""
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(ANTON, size)
    w = sum(d.textlength(t, font=f) for t, _ in words)
    x = cx - w / 2
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    xx = x
    for t, _ in words:
        sd.text((xx + size * 0.04, cy + size * 0.06), t, font=f, fill=(0, 0, 0, 190), anchor="lm")
        xx += d.textlength(t, font=f)
    img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(size * 0.04)))
    for t, col in words:
        d.text((x, cy), t, font=f, fill=col, anchor="lm", stroke_width=max(4, size // 18), stroke_fill=(10, 10, 14))
        x += d.textlength(t, font=f)


def chalk(img, items, size, alpha):
    """Faint handwritten sums in the dark: the 'math' of a heist."""
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    f = ImageFont.truetype(HAND, size)
    for x, y, t, a in items:
        sub = Image.new("RGBA", (int(ld.textlength(t, font=f)) + 40, size * 2), (0, 0, 0, 0))
        ImageDraw.Draw(sub).text((20, size // 2), t, font=f, fill=CREAM + (alpha,))
        sub = sub.rotate(a, resample=Image.BICUBIC, expand=True)
        layer.alpha_composite(sub, (int(x), int(y)))
    img.alpha_composite(layer)


def profile(out):
    S = 800 * SS
    img = night(S, S, S / 2, S * 0.42, S * 0.75).convert("RGBA")
    backlight(img, S * 0.5, S * 0.4, S * 0.4)
    d = ImageDraw.Draw(img)
    ow = 9 * SS
    robber_head(d, S * 0.5, S * 0.4, S * 0.27, ow)
    for i, (dx, dy) in enumerate([(-0.17, 0.79), (0.17, 0.79), (0.0, 0.69)]):   # three bars stacked in front of him
        gold_bar(d, S * (0.5 + dx), S * dy, S * 0.33, ow)
    img = img.resize((800, 800), Image.LANCZOS)
    img.convert("RGB").save(out)
    prev = Image.new("RGBA", (800, 800), (255, 255, 255, 255))   # how YouTube shows it: a circle
    m = Image.new("L", (800, 800), 0)
    ImageDraw.Draw(m).ellipse([0, 0, 799, 799], fill=255)
    prev.paste(img, (0, 0), m)
    prev.convert("RGB").resize((160, 160), Image.LANCZOS).save(str(out).replace(".png", "_circle_preview.png"))


def banner(out):
    W, Ht = 2560, 1440
    img = night(W, Ht, W / 2, Ht / 2, 1100).convert("RGBA")
    chalk(img, [
        (140, 170, "6 men + 1 inside man", -4), (1660, 150, "3 tons ÷ 1 van = ?", 3),
        (240, 1150, "£26,000,000 ÷ 6", 2), (1720, 1180, "alarm + keys = ?", -3),
        (820, 120, "plan + luck − mistakes", 1), (900, 1240, "how do you sell it?", -2),
        (80, 640, "?", 0), (2420, 640, "?", 0),
    ], 46, 46)
    backlight(img, 640, 690, 150)
    d = ImageDraw.Draw(img)
    # safe area for every device: 1546 x 423, centred (y 508-931)
    ow = 9
    robber_head(d, 640, 690, 118, ow)
    for dx, dy in [(-58, 848), (58, 848), (0, 806)]:
        gold_bar(d, 640 + dx, dy, 120, 6)
    for dx, dy in [(-56, 848), (56, 848), (0, 808)]:
        gold_bar(d, 1945 + dx, dy, 112, 6)
    gold_bar(d, 1945, 768, 112, 6)
    title(img, W / 2 + 80, 655, 170, [("GETAWAY ", (255, 255, 255)), ("MATH", GOLD_TOP)])
    tape(img, W / 2 + 80, 840, "real heists, worked out step by step", 46, angle=-1.2)
    img.convert("RGB").save(out)
    sm = img.convert("RGB").resize((W // 4, Ht // 4), Image.LANCZOS)   # preview with the phone-safe box drawn
    sd = ImageDraw.Draw(sm)
    sd.rectangle([(W - 1546) / 8, (Ht - 423) / 8, (W + 1546) / 8, (Ht + 423) / 8], outline=RED, width=2)
    sm.save(str(out).replace(".png", "_safe_preview.png"))


if __name__ == "__main__":
    profile(H / "profile_800x800.png")
    banner(H / "banner_2560x1440.png")
    print("ok")
