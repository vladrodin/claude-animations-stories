"""Knightsbridge thumbnails: a painted plate (art/img/th_*.jpg) + the title words drawn in code (Anton, white/red, black outline).
usage: make_thumb.py PLATE OUT.png  ->  1280x720 PNG + a 320x180 preview next to it (how it looks in the YouTube feed)"""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFont, ImageFilter
H = pathlib.Path(__file__).resolve().parent; ROOT = pathlib.Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research")
FONT = str(ROOT / "toolkit/fonts/Anton-Regular.ttf")
WORDS = [("CLOSED", (235, 52, 40)), (" FOR SECURITY", (255, 255, 255))]   # red part first, like the reference

def title(img, words, size=118, y=18):
    f = ImageFont.truetype(FONT, size); d = ImageDraw.Draw(img)
    w = sum(d.textlength(t, font=f) for t, _ in words); x = (img.width - w) / 2
    sh = Image.new("RGBA", img.size, (0, 0, 0, 0)); sd = ImageDraw.Draw(sh); xx = x   # soft drop shadow for lift
    for t, _ in words: sd.text((xx + 6, y + 8), t, font=f, fill=(0, 0, 0, 200)); xx += d.textlength(t, font=f)
    img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(6)))
    for t, col in words: d.text((x, y), t, font=f, fill=col, stroke_width=9, stroke_fill=(10, 10, 14)); x += d.textlength(t, font=f)

def main(plate, out):
    img = Image.open(plate).convert("RGBA").resize((1280, 720), Image.LANCZOS)
    top = Image.new("RGBA", img.size, (0, 0, 0, 0)); td = ImageDraw.Draw(top)   # darken the top band so the words read
    for yy in range(260): td.line([(0, yy), (1280, yy)], fill=(5, 8, 16, int(150 * (1 - yy / 260))))
    img.alpha_composite(top); title(img, WORDS)
    img.convert("RGB").save(out); img.convert("RGB").resize((320, 180), Image.LANCZOS).save(str(out).replace(".png", "_small.png"))

if __name__ == "__main__": main(sys.argv[1], sys.argv[2])
