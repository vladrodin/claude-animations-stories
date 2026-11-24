#!/usr/bin/env python3
"""Export final Heist Anatomy (B8-P6) branding (800x800 avatar + 2560x1440 banner + previews)."""
from pathlib import Path
import shutil
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
UPLOAD_DIR = ROOT.parent / "upload" / "1_channel"

PROFILE_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:800px;height:800px;overflow:hidden;background:#e4ddd0}
</style></head><body>
<svg viewBox="0 0 400 400" width="800" height="800" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="#e4ddd0"/>
  <!-- Magnifying glass handle -->
  <line x1="258" y1="258" x2="322" y2="322" stroke="#141518" stroke-width="34" stroke-linecap="round"/>
  <!-- Crisp white lens with heavy ink rim -->
  <circle cx="184" cy="184" r="96" fill="#ffffff" stroke="#141518" stroke-width="16"/>
  <!-- Subtle crosshair grid inside lens -->
  <g stroke="#141518" stroke-opacity="0.12" stroke-width="3">
    <line x1="184" y1="98" x2="184" y2="270"/>
    <line x1="98" y1="184" x2="270" y2="184"/>
  </g>
  <!-- Magnified vermilion weak-point X -->
  <g stroke="#d63629" stroke-width="18" stroke-linecap="round">
    <line x1="146" y1="146" x2="222" y2="222"/>
    <line x1="222" y1="146" x2="146" y2="222"/>
  </g>
  <!-- Subtle lens reflection arc -->
  <path d="M124 148 A68 68 0 0 1 154 118" fill="none" stroke="#e4ddd0" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
</svg>
</body></html>"""

BANNER_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{
  width:2560px;height:1440px;overflow:hidden;
  background:#e4ddd0;
  font-family:"Avenir Next","Helvetica Neue",sans-serif;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
}
.row-t{
  display:flex;align-items:center;gap:28px;
}
.w1,.w2{
  font-size:114px;
  font-weight:900;
  letter-spacing:3.5px;
  line-height:1;
  text-transform:uppercase;
}
.w1{color:#141518}
.w2{color:#d63629}
.bar{
  width:112px;
  height:7px;
  background:#141518;
  border-radius:3px;
  margin:24px 0 20px;
}
.sub{
  font-family:ui-monospace,"SF Mono",Menlo,monospace;
  font-size:21px;
  font-weight:700;
  color:#524d45;
  letter-spacing:5.5px;
  text-transform:uppercase;
}
</style></head><body>
  <div class="row-t">
    <div class="w1">HEIST</div>
    <div class="w2">ANATOMY</div>
  </div>
  <div class="bar"></div>
  <div class="sub">CLOSER LOOK AT REAL HEISTS</div>
</body></html>"""


def make_circle_preview(src_path: Path, dst_path: Path) -> None:
    im = Image.open(src_path).convert("RGBA")
    canvas = Image.new("RGBA", (1040, 560), (15, 17, 22, 255))

    big = im.resize((440, 440), Image.LANCZOS)
    mask = Image.new("L", (440, 440), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 439, 439), fill=255)
    canvas.paste(big, (60, 60), mask)

    for size, (x, y) in [(160, (580, 120)), (88, (580, 320)), (44, (700, 342))]:
        r = im.resize((size, size), Image.LANCZOS)
        m = Image.new("L", (size, size), 0)
        ImageDraw.Draw(m).ellipse((0, 0, size - 1, size - 1), fill=255)
        canvas.paste(r, (x, y), m)

    light = Image.new("RGBA", (220, 440), (255, 255, 255, 255))
    canvas.paste(light, (780, 60))
    for size, (x, y) in [(120, (830, 120)), (56, (862, 290)), (36, (872, 380))]:
        r = im.resize((size, size), Image.LANCZOS)
        m = Image.new("L", (size, size), 0)
        ImageDraw.Draw(m).ellipse((0, 0, size - 1, size - 1), fill=255)
        canvas.paste(r, (x, y), m)

    canvas.convert("RGB").save(dst_path)


def make_safe_preview(src_path: Path, dst_path: Path) -> None:
    im = Image.open(src_path).convert("RGBA")
    w, h = 1280, 720
    im = im.resize((w, h), Image.LANCZOS)
    ov = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)

    # Desktop strip: 2560x423 -> 1280x211.5
    y0, y1 = int((1440 - 423) / 4), int((1440 + 423) / 4)
    d.rectangle((0, 0, w, y0), fill=(0, 0, 0, 45))
    d.rectangle((0, y1, w, h), fill=(0, 0, 0, 45))

    # Tablet: 1855x423
    tx0, tx1 = int((2560 - 1855) / 4), int((2560 + 1855) / 4)
    d.rectangle((tx0, y0, tx1, y1), outline=(52, 152, 219, 200), width=2)

    # Mobile / All devices safe area: 1546x423
    mx0, mx1 = int((2560 - 1546) / 4), int((2560 + 1546) / 4)
    d.rectangle((mx0, y0, mx1, y1), outline=(214, 54, 41, 240), width=3)

    # Desktop full width outline
    d.rectangle((1, y0, w - 2, y1), outline=(230, 126, 34, 200), width=2)

    out = Image.alpha_composite(im, ov).convert("RGB")
    out.save(dst_path)


def main() -> None:
    prof_path = ROOT / "profile_800x800.png"
    ban_path = ROOT / "banner_2560x1440.png"

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 800, "height": 800}, device_scale_factor=1)
        page.set_content(PROFILE_HTML)
        page.screenshot(path=str(prof_path), type="png")
        page.close()

        page = browser.new_page(viewport={"width": 2560, "height": 1440}, device_scale_factor=1)
        page.set_content(BANNER_HTML)
        page.screenshot(path=str(ban_path), type="png")
        page.close()
        browser.close()

    make_circle_preview(prof_path, ROOT / "profile_800x800_circle_preview.png")
    make_safe_preview(ban_path, ROOT / "banner_2560x1440_safe_preview.png")

    if UPLOAD_DIR.exists():
        shutil.copy2(prof_path, UPLOAD_DIR / "profile_800x800.png")
        shutil.copy2(ban_path, UPLOAD_DIR / "banner_2560x1440.png")

    print("Exported:")
    for p_out in [
        prof_path,
        ROOT / "profile_800x800_circle_preview.png",
        ban_path,
        ROOT / "banner_2560x1440_safe_preview.png",
    ]:
        im = Image.open(p_out)
        print(f"  {p_out.relative_to(ROOT.parent)}  {im.size[0]}x{im.size[1]}  {p_out.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
