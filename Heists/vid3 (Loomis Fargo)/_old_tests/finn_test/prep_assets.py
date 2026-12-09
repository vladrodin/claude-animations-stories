"""Cut out 6 Finn character sprites from sheet_cast.png (chroma-green key incl. interior pockets + despilling),
remove grocery items above Michelle's brown kraft bag, and extract lobby_counter.png overlay."""
import json, pathlib
import numpy as np
import cv2
from PIL import Image

DIR = pathlib.Path(__file__).resolve().parent
ART = DIR / "art"
SPR = DIR / "sprites"
SPR.mkdir(exist_ok=True)


def chroma_key(rgb_img):
    im = rgb_img.astype(np.int16)
    R, G, B = im[..., 0], im[..., 1], im[..., 2]
    border = np.concatenate([im[0, :], im[-1, :], im[:, 0], im[:, -1]], axis=0)
    med_g = np.median(border[:, 1])
    # Border-connected green + any pure chroma-green interior pockets (legs/arms/bag gaps)
    is_green = ((G - np.maximum(R, B)) > 35) & (np.abs(G - med_g) < 115)
    n_labels, labels = cv2.connectedComponents(is_green.astype(np.uint8), connectivity=4)
    border_labels = set(np.unique(labels[0, :])) | set(np.unique(labels[-1, :])) | set(np.unique(labels[:, 0])) | set(np.unique(labels[:, -1]))
    border_labels.discard(0)
    interior_chroma = (G > 135) & ((G - np.maximum(R, B)) > 48)
    bg = np.isin(labels, list(border_labels)) | interior_chroma

    alpha = (~bg).astype(np.float32)
    eroded = cv2.erode(alpha, np.ones((3, 3), np.uint8), iterations=1)
    edge = (alpha > 0.5) & (eroded < 0.5)
    alpha_soft = cv2.GaussianBlur(alpha, (3, 3), 0.8)
    alpha_final = np.where(bg, 0.0, np.where(edge, np.clip(alpha_soft * 1.15, 0, 1), 1.0))

    out = im.copy()
    dil_bg = cv2.dilate(bg.astype(np.uint8), np.ones((5, 5), np.uint8), iterations=1) > 0
    fringe = (~bg) & dil_bg
    out[..., 1] = np.where(fringe, np.minimum(out[..., 1], np.maximum(out[..., 0], out[..., 2]) + 3), out[..., 1])
    return np.dstack([np.clip(out, 0, 255).astype(np.uint8), np.clip(alpha_final * 255, 0, 255).astype(np.uint8)])


sheet = np.array(Image.open(ART / "sheet_cast.png").convert("RGB"))
H, W, _ = sheet.shape
names = [
    ["michelle_walk", "michelle_stand", "michelle_ask"],
    ["teller_calm", "teller_skeptic", "bystander_shock"],
]
meta = {}
cell_w, cell_h = W // 3, H // 2
for r in range(2):
    for c in range(3):
        name = names[r][c]
        crop = sheet[r * cell_h:(r + 1) * cell_h, c * cell_w:(c + 1) * cell_w]
        rgba = chroma_key(crop)
        ys, xs = np.where(rgba[..., 3] > 20)
        y0, y1 = max(0, ys.min() - 4), min(rgba.shape[0], ys.max() + 5)
        x0, x1 = max(0, xs.min() - 4), min(rgba.shape[1], xs.max() + 5)
        spr = rgba[y0:y1, x0:x1].copy()

        # Clean grocery items peeking out above Michelle's brown kraft bag
        if name in ("michelle_walk", "michelle_stand"):
            sh, sw, _ = spr.shape
            bx0 = int(sw * (0.64 if name == "michelle_walk" else 0.50))
            bx1 = int(sw * (0.98 if name == "michelle_walk" else 0.94))
            by0 = int(sh * (0.44 if name == "michelle_walk" else 0.34))
            by1 = int(sh * (0.64 if name == "michelle_walk" else 0.57))
            sub = spr[by0:by1, bx0:bx1].astype(np.int16)
            R, G, B, A = sub[..., 0], sub[..., 1], sub[..., 2], sub[..., 3]
            is_baguette = (A > 20) & (R > 190) & (G > 105) & (B < 95) & ((R - B) > 105)
            is_veggie = (A > 20) & (G > R + 2) & (G > B + 18)
            is_tomato = (A > 20) & (R > 175) & (G < 115) & (B < 85) & ((R - G) > 70)
            grocery = cv2.dilate((is_baguette | is_veggie | is_tomato).astype(np.uint8), np.ones((5, 5), np.uint8), iterations=1) > 0
            is_bag_tan = (R > 155) & (R < 228) & (G > 115) & (G < 188) & (B > 75) & (B < 148)
            # Also protect Michelle's brown hair/skin on left side of stand
            is_hair = (R < 130) & (G < 90) & (B < 75)
            kill = grocery & (~is_bag_tan) & (~is_hair)
            spr[by0:by1, bx0:bx1, 3] = np.where(kill, 0, spr[by0:by1, bx0:bx1, 3])

        Image.fromarray(spr).save(SPR / f"{name}.png")
        meta[name] = {"w": int(spr.shape[1]), "h": int(spr.shape[0])}

# Extract clean teller counter foreground mask from plate_lobby.png (marble top + walnut base, plus subtle frosted glass!)
lobby = np.array(Image.open(ART / "plate_lobby.png").convert("RGB"))
LH, LW, _ = lobby.shape
# Build alpha mask: solid 1.0 on the walnut+marble counter + brochure rack; 0.32 translucent tint on frosted glass!
mask = np.zeros((LH, LW), np.float32)
# Polygon covering marble counter top + walnut base (normalized coordinates measured visually from plate_lobby.png)
counter_pts = np.array([
    [int(LW * 0.580), int(LH * 0.545)],
    [int(LW * 0.614), int(LH * 0.545)],
    [int(LW * 0.618), int(LH * 0.400)],  # brochure rack top-left
    [int(LW * 0.706), int(LH * 0.405)],  # brochure rack top-right
    [int(LW * 0.708), int(LH * 0.556)],
    [int(LW * 1.000), int(LH * 0.576)],
    [int(LW * 1.000), int(LH * 1.000)],
    [int(LW * 0.580), int(LH * 1.000)],
], np.int32)
cv2.fillPoly(mask, [counter_pts], 1.0)
# Translucent frosted glass band above counter (so Teller shows softly behind the glass!)
glass_pts = np.array([
    [int(LW * 0.630), int(LH * 0.365)],
    [int(LW * 1.000), int(LH * 0.352)],
    [int(LW * 1.000), int(LH * 0.576)],
    [int(LW * 0.630), int(LH * 0.552)],
], np.int32)
glass_mask = np.zeros((LH, LW), np.float32)
cv2.fillPoly(glass_mask, [glass_pts], 0.34)
mask = np.maximum(mask, glass_mask)
# Soft 2px edge feather on counter mask
mask = cv2.GaussianBlur(mask, (3, 3), 0.7)
counter_rgba = np.dstack([lobby, np.clip(mask * 255, 0, 255).astype(np.uint8)])
Image.fromarray(counter_rgba).save(SPR / "lobby_counter.png")

# Save true-color RGB contact sheet via PIL!
canvas = Image.new("RGB", (960, 640), (34, 40, 54))
for r in range(2):
    for c in range(3):
        name = names[r][c]
        im = Image.open(SPR / f"{name}.png").convert("RGBA")
        sc = min(280 / im.width, 280 / im.height)
        rs = im.resize((int(im.width * sc), int(im.height * sc)), Image.LANCZOS)
        canvas.paste(rs, (c * 320 + (320 - rs.width) // 2, r * 320 + (320 - rs.height) // 2), rs)
canvas.save(DIR / "cutout_qa.jpg", quality=92)
(DIR / "sprites_meta.json").write_text(json.dumps(meta, indent=2))
print("Saved clean cutout_qa.jpg + lobby_counter.png")
