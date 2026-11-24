#!/usr/bin/env python3
"""Export final V3 Stolen Sums branding (RETIRED name; the channel is Heist Anatomy, see export_heist_anatomy.py) (800x800 avatar + 2560x1440 banner + previews)."""
from pathlib import Path
import shutil
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
UPLOAD_DIR = ROOT.parent / "upload" / "1_channel"

PROFILE_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:800px;height:800px;overflow:hidden;background:#8f2d28}
</style></head><body>
<svg viewBox="0 0 400 400" width="800" height="800" xmlns="http://www.w3.org/2000/svg">
  <rect width="400" height="400" fill="#8f2d28"/>
  <!-- Tilted unlocked padlock -->
  <g transform="rotate(-7 200 212)">
    <!-- Popped-open steel shackle (swung up & open on right) -->
    <path d="M146 184 L146 124 C146 84, 254 84, 254 124 L254 146" fill="none" stroke="#141518" stroke-width="34" stroke-linecap="round"/>
    <path d="M146 184 L146 124 C146 84, 254 84, 254 124 L254 146" fill="none" stroke="#f4f0e6" stroke-width="18" stroke-linecap="round"/>
    <!-- Heavy gold lock body -->
    <rect x="114" y="176" width="172" height="142" rx="22" fill="#f0ba3e" stroke="#141518" stroke-width="10"/>
    <!-- Subtle side shade on lock body -->
    <path d="M254 181 L264 181 C274 181, 281 188, 281 198 L281 296 C281 306, 274 313, 264 313 L254 313 Z" fill="#d99f24"/>
    <!-- Crisp keyhole -->
    <circle cx="200" cy="236" r="20" fill="#141518"/>
    <polygon points="191,244 209,244 215,284 185,284" fill="#141518"/>
  </g>
  <!-- Crisp motion spark lines near popped shackle -->
  <g stroke="#f4f0e6" stroke-width="7" stroke-linecap="round">
    <line x1="278" y1="120" x2="296" y2="108"/>
    <line x1="286" y1="146" x2="306" y2="146"/>
  </g>
</svg>
</body></html>"""

BANNER_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{
  width:2560px;height:1440px;overflow:hidden;
  background:#f4f0e6;
  font-family:"Avenir Next","Helvetica Neue",sans-serif;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
}
.row-t{
  display:flex;align-items:center;gap:24px;
}
.w1{
  font-size:116px;
  font-weight:900;
  color:#141518;
  letter-spacing:-2px;
  line-height:1;
  text-transform:uppercase;
}
.w2{
  font-size:116px;
  font-weight:900;
  color:#f4f0e6;
  background:#141518;
  padding:8px 32px 12px;
  letter-spacing:-2px;
  line-height:1;
  text-transform:uppercase;
  position:relative;
}
.w2::after{
  content:"";
  position:absolute;
  left:0;right:0;bottom:-11px;
  height:7px;
  background:#b8332a;
}
.steps{
  margin-top:34px;
  font-family:ui-monospace,"SF Mono",Menlo,monospace;
  font-size:22px;
  font-weight:700;
  color:#4a4e57;
  letter-spacing:4.2px;
  text-transform:uppercase;
}
.steps b{color:#b8332a}
</style></head><body>
  <div class="row-t">
    <div class="w1">STOLEN</div>
    <div class="w2">SUMS</div>
  </div>
  <div class="steps"><b>01</b> THE PLAN &nbsp;·&nbsp; <b>02</b> THE SCORE &nbsp;·&nbsp; <b>03</b> THE MISTAKE</div>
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
    d.rectangle((mx0, y0, mx1, y1), outline=(184, 51, 42, 240), width=3)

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
