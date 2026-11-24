"""Loomis Fargo thumbnails: high-drama cartoon plate + bold red/white Anton headline (1280x720 + 320x180 feed preview).
usage: make_thumb.py PLATE OUT.png"""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter

H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[3]
# Fall back to main checkout fonts if worktree doesn't track toolkit/fonts
FONT_CANDIDATES = [
    ROOT / "toolkit/fonts/Anton-Regular.ttf",
    pathlib.Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/toolkit/fonts/Anton-Regular.ttf"),
    pathlib.Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/_shared/fonts/Anton-Regular.ttf"),
]
FONT = str(next((p for p in FONT_CANDIDATES if p.exists()), FONT_CANDIDATES[-1]))
WORDS = [("TOO MUCH", (240, 48, 38)), (" CASH", (255, 255, 255))]


def draw_title(img, words, size=150, y=10):
    f = ImageFont.truetype(FONT, size)
    d = ImageDraw.Draw(img)
    w = sum(d.textlength(t, font=f) for t, _ in words)
    while w > img.width - 80 and size > 90:
        size -= 6
        f = ImageFont.truetype(FONT, size)
        w = sum(d.textlength(t, font=f) for t, _ in words)
    x = (img.width - w) / 2
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    xx = x
    for t, _ in words:
        sd.text((xx + 7, y + 10), t, font=f, fill=(0, 0, 0, 230))
        xx += d.textlength(t, font=f)
    img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)))
    for t, col in words:
        d.text((x, y), t, font=f, fill=col, stroke_width=10, stroke_fill=(8, 8, 12))
        x += d.textlength(t, font=f)


def main(plate, out):
    img = Image.open(plate).convert("RGBA").resize((1280, 720), Image.LANCZOS)
    top = Image.new("RGBA", img.size, (0, 0, 0, 0))
    td = ImageDraw.Draw(top)
    for yy in range(280):
        # Smooth cubic fade hides any sky-band seam while keeping faces bright
        a = int(215 * ((1 - yy / 280) ** 1.5))
        td.line([(0, yy), (1280, yy)], fill=(5, 9, 18, a))
    img.alpha_composite(top)
    draw_title(img, WORDS)
    rgb = img.convert("RGB")
    rgb.save(out)
    rgb.resize((320, 180), Image.LANCZOS).save(str(out).replace(".png", "_small.png"))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
