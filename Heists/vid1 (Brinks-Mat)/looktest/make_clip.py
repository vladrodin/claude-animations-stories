"""Look-test clip for Brink's-Mat (13 Nov 2026): the lid-lift beat on the vault plate.
Two angles, cut on the narration word "what"; the lid lifts on "found", the gold glow peaks on "gold".
Slow 2.5D push (plate and figures move at slightly different rates) on top of life: breathing, a head turn, the
crouched robber rearing back, lamp flicker, dust motes. Usage: make_clip.py [OUT.mp4]"""
import cv2, numpy as np, subprocess, sys, json, pathlib, math
H = pathlib.Path(__file__).resolve().parent; EP = H.parent; A = EP / "art"
W_, H_ = 1280, 720; FPS = 24
LEAD = 1.5
words = json.load(open(EP / "voice/words.json"))["lid_lift_1"]["words"]
T = {w[0].strip(",.").lower(): LEAD + w[1] for w in words}
T_CUT, T_LID, T_GOLD = T["what"], T["found"], T["gold"]
DUR = T_GOLD + 2.6

plate = cv2.imread(str(A / "img/vault_wide.jpg")).astype(np.float32) / 255
PH, PW = plate.shape[:2]
def rgba(n):
    im = cv2.imread(str(A / "cut" / f"{n}.png"), -1).astype(np.float32) / 255
    if n in ("box_open", "lid"): return im              # measured in sprite pixels below: keep the padding
    ys, xs = np.nonzero(im[..., 3] > 0.5)               # trim the cutout padding so feet touch the floor
    return im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
S = {n: rgba(n) for n in ["rob_34", "rob_front", "rob_lift", "box_shut", "box_open", "lid"]}
S["rob_34_l"] = S["rob_34"][:, ::-1].copy()          # facing left (toward the box)
S["rob_lift_l"] = S["rob_lift"][:, ::-1].copy()

def put(canvas, spr, cx, by, h, rot=0.0, tint=None, glow=0.0):
    """Draw sprite with its bottom-centre at (cx, by) in plate pixels, height h. glow: warm light from below."""
    s = h / spr.shape[0]; w = max(2, int(spr.shape[1] * s)); hh = max(2, int(h))
    im = cv2.resize(spr, (w, hh), interpolation=cv2.INTER_AREA)
    if rot:
        M = cv2.getRotationMatrix2D((w / 2, hh), rot, 1.0)
        im = cv2.warpAffine(im, M, (w, hh), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))
    rgb, a = im[..., :3].copy(), im[..., 3:4]
    rgb *= np.array(tint or (0.80, 0.82, 0.88), np.float32)          # the vault's cool shadow light
    if glow > 0:                                                    # gold light rising from the box
        g = np.linspace(0.15, 1.0, hh, dtype=np.float32)[:, None, None] ** 1.5
        rgb = rgb * (1 + glow * g * np.array([0.05, 0.35, 0.80], np.float32))   # BGR warm, multiplies (keeps the darks)
    x0, y0 = int(cx - w / 2), int(by - hh)
    xa, ya, xb, yb = max(0, x0), max(0, y0), min(canvas.shape[1], x0 + w), min(canvas.shape[0], y0 + hh)
    if xa >= xb or ya >= yb: return
    sub = (slice(ya - y0, yb - y0), slice(xa - x0, xb - x0))
    c = canvas[ya:yb, xa:xb]; c[..., :3] = c[..., :3] * (1 - a[sub]) + np.clip(rgb[sub], 0, 1) * a[sub]
    c[..., 3:4] = np.maximum(c[..., 3:4], a[sub])

def shadow(canvas, cx, by, w, k=0.8):
    m = np.zeros(canvas.shape[:2], np.float32)
    cv2.ellipse(m, (int(cx), int(by)), (int(w / 2), int(w / 11)), 0, 0, 360, 1, -1)
    m = cv2.GaussianBlur(m, (0, 0), w / 22)[..., None] * k
    canvas[..., :3] *= 1 - m; canvas[..., 3:4] = np.maximum(canvas[..., 3:4], m)

def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
rng = np.random.default_rng(3)
dust = rng.random((70, 3)) * [PW, PH, 1]

# Angles: (centre x, centre y, zoom) at start and end of each angle, in plate pixels (zoom 1 = whole plate)
WIDE = ((1370, 830, 1.05), (1380, 860, 1.16))
CLOSE = ((1380, 1000, 1.62), (1390, 1010, 1.78))
BOX = (1300, 1290)          # box bottom-centre on the floor
def frame(t):
    close = t >= T_CUT
    (a, b) = CLOSE if close else WIDE
    t0, t1 = (T_CUT, DUR) if close else (0, T_CUT)
    u = ease((t - t0) / (t1 - t0) * 0.85 + 0.15 * ((t - t0) / (t1 - t0)))
    cx, cy, z = [a[i] + (b[i] - a[i]) * u for i in range(3)]
    # --- figures layer (in plate coordinates) ---
    fig = np.zeros((PH, PW, 4), np.float32)
    lid_u = ease((t - T_LID) / 0.7)                         # 0 shut -> 1 lid off
    glow = ease((t - T_LID - 0.15) / 0.6) * (0.85 + 0.15 * math.sin(t * 9)) + 0.35 * max(0, 1 - abs(t - T_GOLD) / 0.6)
    br = lambda ph: 1 + 0.012 * math.sin(t * 2.4 + ph)       # breathing
    RH = 720                                                 # robber height (hero scale: ~47% of the plate)
    # left robber: standing 3/4 facing right, turns from the camera to the box at the cut
    for (x, y, spr, ph, gl) in [(760, 1180, "rob_34", 0.0, 0.6), (1990, 1175, "rob_34_l", 1.7, 0.5)]:
        shadow(fig, x, y, RH * 0.55)
        put(fig, S[spr], x, y, RH * br(ph), rot=1.5 * math.sin(t * 0.9 + ph), glow=glow * gl)
    # the box: the open-box drawing with the lid drawn on top of it, swinging up on its far (hinge) edge.
    # Measured in box_open.png: hinge = rim corners L (26,146) -> B (599,14); depth d = B -> R (878,190); floor point (254,655)
    sb = 560 / 866; ox, oy = BOX[0] - 254 * sb - 60, BOX[1] - 655 * sb
    P = lambda x, y: np.float32([ox + x * sb, oy + y * sb])
    L, B_ = P(26, 146), P(599, 14); d = (np.float32([878, 190]) - np.float32([599, 14])) * sb
    th = math.radians(105 * lid_u); up = np.float32([0, -380 * sb])
    near = d * math.cos(th) + up * math.sin(th)
    quad = np.float32([L, B_, B_ + near, L + near])            # lid's hinge edge, then its free edge
    src = np.float32([[128, 16], [685, 16], [786, 308], [27, 308]])
    shadow(fig, *(P(450, 540)), 760, 0.95)
    def lid_layer():
        M = cv2.getPerspectiveTransform(src, quad)
        lw = cv2.warpPerspective(S["lid"], M, (PW, PH), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))
        k = 0.85 - 0.3 * min(1, lid_u * 1.5)                     # the underside turns toward us: darker
        lw[..., :3] *= np.array([k, k, k * 1.05], np.float32)
        lw[..., :3] *= 1 + glow * 0.6 * np.array([0.05, 0.35, 0.8], np.float32)
        a = lw[..., 3:4]; fig[..., :3] = fig[..., :3] * (1 - a) + lw[..., :3] * a; fig[..., 3:4] = np.maximum(fig[..., 3:4], a)
    if lid_u >= 0.55: lid_layer()                               # upright: behind the box's front walls
    bo = S["box_open"]; put(fig, bo, ox + bo.shape[1] * sb / 2, oy + bo.shape[0] * sb, bo.shape[0] * sb, tint=(0.85, 0.85, 0.9))
    if lid_u < 0.55: lid_layer()                                # closed or low: lies on top of the box
    # crouched robber beside the box (drawn after it: he is a step nearer the camera); rears back an inch on "gold"
    rear = 30 * ease((t - (T_GOLD - 0.25)) / 0.25) * (1 - 0.3 * ease((t - T_GOLD - 0.6) / 0.8))
    shadow(fig, 1660, 1215, RH * 0.55)
    put(fig, S["rob_lift_l"], 1660 + rear * 0.6, 1215, RH * 0.92 * br(0.8), rot=4 * rear / 30, glow=glow * 1.1)
    # --- compose: plate (cam zoom z) + figures (z * 1.03: a touch of 2.5D parallax) ---
    out = np.zeros((H_, W_, 3), np.float32)
    def warp(img, zz):
        sc = W_ / PW * zz
        M = np.float32([[sc, 0, W_ / 2 - cx * sc], [0, sc, H_ / 2 - cy * sc]])
        return cv2.warpAffine(img, M, (W_, H_), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
    bg = warp(plate, z) * (0.93 + 0.04 * math.sin(t * 13) * (rng.random() > 0.9))   # lamp flicker
    fg = warp(fig, z * 1.03)
    out = bg * (1 - fg[..., 3:4]) + fg[..., :3]
    # gold light pool on the floor and faces (screen-space, around the box)
    if glow > 0:
        sc = W_ / PW * z * 1.03
        gx, gy = W_ / 2 + (BOX[0] - 60 - cx) * sc, H_ / 2 + (BOX[1] - 300 - cy) * sc
        yy, xx = np.mgrid[0:H_, 0:W_].astype(np.float32)
        r = np.sqrt((xx - gx) ** 2 + ((yy - gy) * 1.3) ** 2) / (420 * sc / (W_ / PW))
        out += (glow * 0.28 * np.exp(-r * r * 2.6))[..., None] * np.array([0.05, 0.42, 0.85], np.float32)
    # dust motes drifting through the lamp light
    for i, (x, y, s) in enumerate(dust):
        px = W_ / 2 + ((x + 20 * math.sin(t * 0.5 + i)) % PW - cx) * W_ / PW * z
        py = H_ / 2 + ((y - 18 * t * (0.5 + s)) % PH - cy) * W_ / PW * z
        if 0 <= px < W_ and 0 <= py < H_:
            cv2.circle(out, (int(px), int(py)), 1 + int(s * 2), (0.75, 0.85, 0.95), -1, cv2.LINE_AA)
    # vignette + grade
    yy, xx = np.mgrid[0:H_, 0:W_].astype(np.float32)
    v = 1 - 0.35 * (((xx - W_ / 2) / W_) ** 2 + ((yy - H_ / 2) / H_) ** 2) * 2.2
    return np.clip(out * v[..., None], 0, 1)

if __name__ == "__main__":
    out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else H / "looktest.mp4")
    if "--stills" in sys.argv:
        for nm, t in [("wide", 1.0), ("mid", T_LID + 0.35), ("close", T_GOLD + 0.3)]:
            cv2.imwrite(str(H / f"still_{nm}.jpg"), (frame(t) * 255).astype(np.uint8))
        sys.exit()
    n = int(DUR * FPS)
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W_}x{H_}",
                           "-r", str(FPS), "-i", "-", "-itsoffset", str(LEAD), "-i", str(EP / "voice/lid_lift_1.wav"),
                           "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
                           "-threads", "2", "-c:a", "aac", "-t", str(DUR), str(out)], stdin=subprocess.PIPE)
    for i in range(n):
        ff.stdin.write((frame(i / FPS) * 255).astype(np.uint8).tobytes())
    ff.stdin.close(); ff.wait(); print(out, f"{DUR:.1f}s")
