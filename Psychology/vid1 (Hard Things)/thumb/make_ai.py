"""Headlines on the AI-generated thumbnail art (Nano Banana Pro via Algrow, owner OK 10 Dec 2026).

The images in ai/ carry no text; this adds the hook in Poppins Black so the words stay crisp.
Usage (from Animation/): .venv/bin/python "2D/Psychology/vid1 (Hard Things)/thumb/make_ai.py" [names]
Writes ai_<name>.png (1920x1080), ai_<name>.jpg (1280x720) and ai_sizes.jpg (full + 360 px feed size).
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

D = Path(__file__).resolve().parent
FONT = str(D / "fonts" / "Poppins-Black.ttf")
INK, OFF, RED, GREEN = (21, 21, 21), (243, 240, 232), (226, 52, 42), (31, 164, 99)
W, H = 1920, 1080


def font(sz):
    return ImageFont.truetype(FONT, sz)


def words(dr, parts, x, y, sz, anchor="l", shadow=None):
    """Draw [(text, colour), ...] on one line. anchor l/r/c on x; y = baseline."""
    f = font(sz); sp = sz * 0.24
    ws = [dr.textlength(t, font=f) for t, _ in parts]; tot = sum(ws) + sp * (len(parts) - 1)
    x0 = {"l": x, "r": x - tot, "c": x - tot / 2}[anchor]; boxes = []
    for (t, col), w in zip(parts, ws):
        dr.text((x0, y), t, font=f, fill=col, anchor="ls")
        boxes.append((x0, y - sz * 0.72, x0 + w, y)); x0 += w + sp
    return boxes


def soft_shadow(base, draw_fn, radius=14, alpha=150):
    """Blurred dark copy of the text under it, for legibility on busy art."""
    m = Image.new("L", base.size, 0); draw_fn(ImageDraw.Draw(m), 255)
    m = m.filter(ImageFilter.GaussianBlur(radius)).point(lambda v: v * alpha // 255)
    base.paste(Image.new("RGB", base.size, (0, 0, 0)), (0, 0), m)


def eyes(name):
    src = Image.open(D / "ai" / f"{name}.png").convert("RGB")
    bg = src.getpixel((40, 40)); im = Image.new("RGB", (W, H), bg)
    s = 1.0; art = src.resize((int(W * s), int(H * s)), Image.LANCZOS)
    m = Image.new("L", art.size, 255); ImageDraw.Draw(m).rectangle([0, 0, art.width - 1, art.height - 1], outline=0, width=40)
    m = m.filter(ImageFilter.GaussianBlur(30)); im.paste(art, ((W - art.width) // 2, 95), m)
    dr = ImageDraw.Draw(im)
    words(dr, [("YOU'RE", OFF), ("AVOIDING", OFF), ("IT", RED)], W / 2, 158, 128, "c")
    return im


def anything(name, head_right):
    im = Image.open(D / "ai" / f"{name}.png").convert("RGB").resize((W, H), Image.LANCZOS)
    x = W - 70
    def txt(dr, fill=None):
        words(dr, [("ANYTHING", fill or INK), ("BUT", fill or INK)], x, 135, 108, "r")
        words(dr, [("THIS", fill or RED)], x, 288, 168, "r")
    soft_shadow(im, lambda d, v: words(d, [("THIS", v)], x, 288, 168, "r"), 16, 170)
    txt(ImageDraw.Draw(im))
    return im


def split(name):
    im = Image.open(D / "ai" / f"{name}.png").convert("RGB").resize((W, H), Image.LANCZOS)
    dr = ImageDraw.Draw(im)
    for label, col, cx in (("EASY", GREEN, W * 0.25), ("HARD", RED, W * 0.75)):
        f = font(140); tw = dr.textlength(label, font=f)
        dr.rounded_rectangle([cx - tw / 2 - 40, 40, cx + tw / 2 + 40, 215], 26, fill=col)
        dr.text((cx, 180), label, font=f, fill=OFF, anchor="ms")
    return im


JOBS = {"eyes1": lambda: eyes("eyes1"), "eyes2": lambda: eyes("eyes2"),
        "any2": lambda: anything("any2", 0), "any3": lambda: anything("any3", 0),
        "split1": lambda: split("split1"), "split3": lambda: split("split3")}

if __name__ == "__main__":
    names = [n for n in sys.argv[1:] if n in JOBS] or list(JOBS)
    rows = []
    for n in names:
        im = JOBS[n](); im.save(D / f"ai_{n}.png")
        sm = im.resize((1280, 720), Image.LANCZOS); sm.save(D / f"ai_{n}.jpg", quality=92)
        rows.append((n, im.resize((640, 360), Image.LANCZOS), im.resize((360, 202), Image.LANCZOS)))
        print("wrote", f"ai_{n}.png")
    sheet = Image.new("RGB", (1060, 380 * len(rows)), (24, 24, 24)); dr = ImageDraw.Draw(sheet)
    for i, (n, a, b) in enumerate(rows):
        sheet.paste(a, (10, 10 + i * 380)); sheet.paste(b, (690, 10 + i * 380)); dr.text((690, 230 + i * 380), n, fill=(220, 220, 220))
    sheet.save(D / "ai_sizes.jpg", quality=90)
