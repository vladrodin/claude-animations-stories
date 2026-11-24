#!/usr/bin/env python3
"""
V4 Hybrid Blueprint Engine (Rover 2.0s ASL + Kino Scale Contrast + Exact faster-whisper Word Sync).
13 crisp shots across 25.03s (ASL = 1.92s):
  - Zero continuous bobblehead shaking (impact shudder clamped <= 0.22s!)
  - Every action/VFX locked to exact faster-whisper spoken syllable (-0.08s lead)
  - Real animated VFX: branching lightning bolts, flickering wrist flames, curved hammer smear
  - Clean anatomy & grips: 2-hand overhead sword block, clean kneeling oath, Ares reaching arm,
    chains physically wrapped onto forearms, hanging chains on ignited Blades
"""
import argparse, json, math, subprocess
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-v4")
PARTS = ROOT / "parts"
AUDIO = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-v3/audio")
OUT = ROOT / "out"
OUT.mkdir(parents=True, exist_ok=True)
SOUND_PACK = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/sound-pack")

W, H, FPS = 1280, 720, 30
F_TITLE = ImageFont.truetype("/System/Library/Fonts/Supplemental/Copperplate.ttc", 54)

def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease_out(t): t = clamp(t); return 1.0 - (1.0 - t) ** 3
def ease_in(t): t = clamp(t); return t ** 3
def ease_io(t): t = clamp(t); return t * t * (3.0 - 2.0 * t)
def kick(dt):
    if dt <= 0 or dt > 0.45: return 1.0
    return 1.0 + 0.12 * math.exp(-12.0 * dt) * math.cos(24.0 * dt)
def shake(dt, amp=16.0, dur=0.24):
    """Clamped crisp impact shake (<= 0.24s, NEVER continuous bobblehead jitter!)."""
    if dt <= 0 or dt > dur: return 0.0, 0.0
    e = amp * (1.0 - dt / dur) ** 2
    return e * math.sin(72.0 * dt), e * math.cos(58.0 * dt)

def load_rgba(n): return np.array(Image.open(PARTS / f"{n}.png").convert("RGBA"))
def load_rgb(n): return np.array(Image.open(PARTS / f"{n}.png").convert("RGB"))

def camP(img_rgb, zoom=1.0, fx=0.5, fy=0.5):
    ih, iw = img_rgb.shape[:2]
    cw, ch = iw / zoom, ih / zoom
    if cw / ch > W / H: cw = ch * (W / H)
    else: ch = cw * (H / W)
    x0 = clamp(fx * iw - cw / 2.0, 0, iw - cw)
    y0 = clamp(fy * ih - ch / 2.0, 0, ih - ch)
    M = np.array([[W / cw, 0, -x0 * (W / cw)], [0, H / ch, -y0 * (H / ch)]], dtype=np.float32)
    return cv2.warpAffine(img_rgb, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

def paste(canvas, rgba, x, y, sx=1.0, sy=None, ang=0.0, piv=(0.5, 0.5), flip=False, alpha=1.0):
    if alpha <= 0.01 or abs(sx) < 0.01: return canvas
    if sy is None: sy = sx
    src = cv2.flip(rgba, 1) if flip else rgba
    sh, sw = src.shape[:2]
    nw, nh = max(2, int(round(sw * abs(sx)))), max(2, int(round(sh * abs(sy))))
    part = cv2.resize(src, (nw, nh), interpolation=cv2.INTER_LINEAR)
    px, py = piv[0] * nw, piv[1] * nh
    if abs(ang) > 0.05:
        rad = math.radians(ang)
        c, s = abs(math.cos(rad)), abs(math.sin(rad))
        rw, rh = int(math.ceil(nw * c + nh * s)) + 4, int(math.ceil(nw * s + nh * c)) + 4
        M = cv2.getRotationMatrix2D((nw / 2.0, nh / 2.0), -ang, 1.0)
        M[0, 2] += (rw - nw) / 2.0; M[1, 2] += (rh - nh) / 2.0
        part = cv2.warpAffine(part, M, (rw, rh), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
        v = np.array([px, py, 1.0])
        px, py = float(M[0] @ v), float(M[1] @ v)
        nw, nh = rw, rh
    x0, y0 = int(round(x - px)), int(round(y - py))
    bx0, by0, bx1, by1 = max(0, x0), max(0, y0), min(W, x0 + nw), min(H, y0 + nh)
    if bx1 <= bx0 or by1 <= by0: return canvas
    fx0, fy0 = bx0 - x0, by0 - y0
    fx1, fy1 = fx0 + (bx1 - bx0), fy0 + (by1 - by0)
    a = (part[fy0:fy1, fx0:fx1, 3:4].astype(np.float32) / 255.0) * alpha
    fg = part[fy0:fy1, fx0:fx1, :3].astype(np.float32)
    roi = canvas[by0:by1, bx0:bx1].astype(np.float32)
    canvas[by0:by1, bx0:bx1] = np.clip(roi * (1.0 - a) + fg * a, 0, 255).astype(np.uint8)
    return canvas

def render_stage_bg(P, cam_x=0.0, cam_y=0.0, zoom=1.0):
    ih, iw = P["env_sky"].shape[:2]
    def sl(img, pf):
        cw, ch = W / zoom, H / zoom
        x0 = clamp(iw * 0.5 + cam_x * pf - cw / 2.0, 0, iw - cw)
        y0 = clamp(ih * 0.5 + cam_y * pf - ch / 2.0, 0, ih - ch)
        M = np.array([[W / cw, 0, -x0 * (W / cw)], [0, H / ch, -y0 * (H / ch)]], dtype=np.float32)
        return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    fr = sl(P["env_sky"], 0.22)
    for ln, pf in [("env_mid_clean", 0.58), ("env_ground", 1.0)]:
        lay = sl(P[ln], pf)
        a = lay[..., 3:4].astype(np.float32) / 255.0
        fr = np.clip(fr.astype(np.float32) * (1.0 - a) + lay[..., :3].astype(np.float32) * a, 0, 255).astype(np.uint8)
    return fr

def overlay_stage_fg(fr, P, cam_x=0.0, cam_y=0.0, zoom=1.0):
    ih, iw = P["env_fg"].shape[:2]
    cw, ch = W / zoom, H / zoom
    x0 = clamp(iw * 0.5 + cam_x * 1.65 - cw / 2.0, 0, iw - cw)
    y0 = clamp(ih * 0.5 + cam_y * 1.65 - ch / 2.0, 0, ih - ch)
    M = np.array([[W / cw, 0, -x0 * (W / cw)], [0, H / ch, -y0 * (H / ch)]], dtype=np.float32)
    lay = cv2.warpAffine(P["env_fg"], M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    a = lay[..., 3:4].astype(np.float32) / 255.0
    return np.clip(fr.astype(np.float32) * (1.0 - a) + lay[..., :3].astype(np.float32) * a, 0, 255).astype(np.uint8)

def dutch(fr, deg):
    if abs(deg) < 0.05: return fr
    M = cv2.getRotationMatrix2D((W / 2.0, H / 2.0), deg, 1.0 + abs(deg) * 0.018)
    return cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

# Embers, Impact Burst, Sparks, Puffs
_yy, _xx = np.mgrid[0:H, 0:W]
VIG = np.clip((((_xx - W/2)/(W/2))**2 + ((_yy - H/2)/(H/2))**2 - 0.44)/1.35, 0, 1).astype(np.float32)
rng = np.random.default_rng(77)
EX, EY = rng.uniform(0, W, 60), rng.uniform(0, H, 60)
EVX, EVY = rng.uniform(18, 58, 60), rng.uniform(-85, -25, 60)
ER, EPH = rng.uniform(1.5, 3.4, 60), rng.uniform(0, 6.28, 60)
SANG, SSPD = rng.uniform(0, 6.28, 80), rng.uniform(260, 940, 80)

def finish(fr, t, emb=0.60):
    ov = np.zeros_like(fr)
    for i in range(60):
        px = int((EX[i] + EVX[i] * t + 10 * math.sin(t * 2.2 + EPH[i])) % W)
        py = int((EY[i] + EVY[i] * t) % H)
        fl = 0.55 + 0.45 * math.sin(t * 7.0 + EPH[i])
        cv2.circle(ov, (px, py), int(ER[i]), (int(255 * fl), int(150 * fl + 45), int(40 * fl)), -1)
    gl = cv2.GaussianBlur(ov, (9, 9), 2.5)
    out = np.clip(fr.astype(np.float32) + (ov + gl * 0.78) * emb, 0, 255)
    out *= (1.0 - 0.30 * VIG[..., None])
    return np.clip(out, 0, 255).astype(np.uint8)

def draw_burst(fr, cx, cy, dt):
    if dt < 0 or dt > 0.24: return fr
    fade = 1.0 - dt / 0.24
    ov = np.zeros_like(fr)
    r = int(42 + 230 * ease_out(dt / 0.18))
    cv2.circle(ov, (int(cx), int(cy)), r, (255, 225, 140), max(2, int(15 * fade)), cv2.LINE_AA)
    for k in range(14):
        ang = k * (2 * math.pi / 14.0) + 0.2
        cv2.line(ov, (int(cx + math.cos(ang)*r*0.45), int(cy + math.sin(ang)*r*0.45)),
                 (int(cx + math.cos(ang)*r*1.35), int(cy + math.sin(ang)*r*1.35)),
                 (255, 200, 95), max(2, int(7 * fade)), cv2.LINE_AA)
    gl = cv2.GaussianBlur(ov, (15, 15), 4)
    return np.clip(fr.astype(np.float32) + (ov + gl) * fade, 0, 255).astype(np.uint8)

def draw_sparks(fr, dt, cx=640, cy=360):
    if dt < 0 or dt > 0.95: return fr
    ov = np.zeros_like(fr)
    fade = max(0.0, 1.0 - dt / 0.90)
    for i in range(80):
        d = SSPD[i] * (dt ** 0.7)
        x1 = int(cx + math.cos(SANG[i]) * d)
        y1 = int(cy + math.sin(SANG[i]) * d + 130 * dt * dt)
        x2 = int(x1 - math.cos(SANG[i]) * 26 * fade)
        y2 = int(y1 - math.sin(SANG[i]) * 26 * fade)
        cv2.line(ov, (x1, y1), (x2, y2), (255, 205, 95), 2, cv2.LINE_AA)
    gl = cv2.GaussianBlur(ov, (11, 11), 3)
    return np.clip(fr.astype(np.float32) + (ov + gl * 0.85) * fade, 0, 255).astype(np.uint8)

def draw_puff(fr, cx, cy, dt):
    if dt <= 0 or dt > 0.42: return fr
    p = dt / 0.42; fade = 1.0 - p
    im = Image.fromarray(fr).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    for ang, dist, rad in [(0, 40, 36), (65, 52, 30), (135, 48, 34), (210, 54, 28), (295, 46, 32)]:
        px, py = cx + math.cos(math.radians(ang))*dist*p*1.6, cy + math.sin(math.radians(ang))*dist*p*1.6
        r = rad * (0.55 + 0.70 * p)
        d.ellipse([px-r, py-r, px+r, py+r], fill=(235, 224, 205, int(210*fade)), outline=(28, 23, 20, int(180*fade)), width=3)
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

def load_all():
    P = {}
    for k in ["env_sky", "bg_sky_fire", "kratos_eye_cu_1", "kratos_eye_cu_2"]:
        P[k] = load_rgb(k)
    for k in ["env_mid_clean", "env_ground", "env_fg", "kratos_block_sword", "kratos_oath_pose",
              "kratos_chains_pain", "kratos_blades_ignite", "kratos_kneel_34", "kratos_ots",
              "ares_cast", "king_body", "king_hammer_arm", "barbarian_king_sil", "war_hammer",
              "broken_sword_1", "broken_sword_2", "chain_whip", "cloud_L", "cloud_R",
              "lightning_fork_1", "lightning_fork_2", "wrist_flames_1", "wrist_flames_2", "hammer_smear"]:
        P[k] = load_rgba(k)
    return P

# 13 WORD-LOCKED SHOTS (ASL = 1.92s — matching Rover's exact 2.0s pace + Kino's scale contrast!)
SHOTS = [
    ("s01", 0.00, 2.92),   # "The Barbarian King swings his hammer straight down." (smear smash at 1.95s)
    ("s02", 2.92, 4.18),   # "Kratos blocks..." (2-hand overhead sword block + clash at 3.30s!)
    ("s03", 4.18, 5.48),   # "...and his sword snaps in two." (SNAP right at 4.22s + hit-stop!)
    ("s04", 5.48, 7.00),   # "For the first time in his life..." (Real 3/4 kneeling Kratos + looming King)
    ("s05", 7.00, 8.95),   # "...he looks up at the sky and begs." (Eye CU -> pupils dart UP at 7.15s!)
    ("s06", 8.95, 10.75),  # "Ares! Destroy my enemies..." (Kneeling oath + REAL lightning fork 1 at 9.05s!)
    ("s07", 10.75, 12.28), # "...and my life is yours!" (Tight oath punch-in + lightning fork 2 at 11.45s!)
    ("s08", 12.28, 14.10), # "Ares tears the clouds apart..." (Dedicated sky-tear clouds ripping open!)
    ("s09", 14.10, 16.05), # "...and drives two burning chains..." (OTS Ares reaching arm firing chains!)
    ("s10", 16.05, 17.35), # "...straight into Kratos's arms." (Chains slam onto Kratos's wrists at 16.55s!)
    ("s11", 17.35, 19.20), # "The iron sears into his flesh." (> < pain + flickering wrist flames!)
    ("s12", 19.20, 20.90), # "The Blades of Chaos ignite." (Crouch -> explosive 20.00s ignition + sparks!)
    ("s13", 20.90, 25.03), # "And the barbarian king never finishes his swing." (Slash at 22.35s + title!)
]

def render_frame(P, t, total_dur):
    sid, t0, t1 = SHOTS[-1]
    for s in SHOTS:
        if t < s[2]:
            sid, t0, t1 = s; break
    lt = t - t0
    dur = max(0.01, t1 - t0)
    u = clamp(lt / dur)

    # S01: King winds hammer back -> 4-frame whip smash with curved motion smear on "straight down" (1.85s)!
    if sid == "s01":
        SWING_T = 1.85
        zoom = 1.04 + 0.14 * ease_out(u)
        cam_x = 40 + 50 * u
        fr = render_stage_bg(P, cam_x, -10, zoom)
        if lt < 1.68:
            h_ang = 10.0 + 38.0 * ease_io(lt / 1.68)
        else:
            h_ang = 48.0 - 92.0 * ease_in((lt - 1.68) / 0.22)
        paste(fr, P["king_body"], 720, 420, sx=1.14)
        paste(fr, P["king_hammer_arm"], 642, 378, sx=1.14, ang=h_ang, piv=(0.78, 0.72))
        if 1.72 <= lt <= 2.15:
            paste(fr, P["hammer_smear"], 490, 320, sx=1.18, alpha=1.0 - (lt - 1.72) / 0.43)
        fr = overlay_stage_fg(fr, P, cam_x, -10, zoom)
        return dutch(finish(fr, t, 0.65), -2.5 * u)

    # S02: Tight cut on Kratos solidly gripping bronze sword overhead -> IMPACT right at 3.30s ("blocks")!
    if sid == "s02":
        IMP = 0.38  # 2.92 + 0.38 = 3.30s ("blocks")
        dt_i = lt - IMP
        shx, shy = shake(dt_i, 18.0, 0.22)
        zoom = 1.18 + 0.14 * ease_out(u)
        fr = render_stage_bg(P, -110 + shx, 10 + shy, zoom)
        sq = 0.90 + 0.10 * min(1.0, max(0.0, dt_i) / 0.18) if dt_i > 0 else 1.0
        paste(fr, P["kratos_block_sword"], 605 + shx, 455 + shy, sx=1.22, sy=1.22 * sq)
        # Hammer head colliding from top-right right on "blocks"!
        if dt_i >= -0.08:
            hp = ease_out((dt_i + 0.08) / 0.10)
            paste(fr, P["war_hammer"], 890 - hp * 185 + shx, 110 + hp * 130 + shy, sx=1.15, ang=-28)
        fr = overlay_stage_fg(fr, P, -110 + shx, 10 + shy, zoom)
        fr = draw_burst(fr, 665, 255, dt_i)
        fr = draw_sparks(fr, dt_i, 665, 255)
        if 0.0 <= dt_i < 0.068:
            fr = np.clip(fr.astype(np.float32) * 0.35 + 255 * 0.65, 0, 255).astype(np.uint8)
        return dutch(finish(fr, t, 0.72), 2.8)

    # S03: "...and his sword snaps in two." (Exact SNAP right at 4.24s!)
    if sid == "s03":
        SNAP = 0.08  # 4.18 + 0.08 = 4.26s ("snaps")
        dt_s = lt - SNAP
        shx, shy = shake(dt_s, 20.0, 0.22)
        zoom = 1.32 - 0.08 * ease_out(u)
        fr = render_stage_bg(P, -90 + shx, 20 + shy, zoom)
        sp = ease_out(dt_s / 0.45)
        # Broken sword halves flying apart cleanly in foreground!
        paste(fr, P["broken_sword_1"], 535 - sp * 115 + shx, 355 + sp * 85 + shy, sx=1.45, ang=-14 - sp * 45)
        paste(fr, P["broken_sword_2"], 755 + sp * 185 + shx, 325 - math.sin(sp * math.pi) * 110 + sp * 115 + shy, sx=1.45, ang=18 + sp * 165)
        fr = draw_puff(fr, 645, 340, dt_s)
        fr = draw_burst(fr, 645, 340, dt_s)
        fr = draw_sparks(fr, dt_s, 645, 340)
        if 0.0 <= dt_s < 0.068:
            fr = np.clip(fr.astype(np.float32) * 0.32 + 255 * 0.68, 0, 255).astype(np.uint8)
        return finish(fr, t, 0.75)

    # S04: "For the first time in his life..." (Real 3/4 kneeling Kratos in mud + looming King shadow!)
    if sid == "s04":
        zoom = 1.06 + 0.10 * ease_io(u)
        cam_x = -80 + 35 * u
        fr = render_stage_bg(P, cam_x, 25, zoom)
        paste(fr, P["barbarian_king_sil"], 1040, 420, sx=1.08, alpha=0.88)
        # Calm heavy breathing (ZERO bobblehead jitter!)
        br = 1.0 + 0.014 * math.sin(t * 3.8)
        paste(fr, P["kratos_kneel_34"], 410, 465, sx=1.05, sy=1.05 * br)
        paste(fr, P["broken_sword_1"], 565, 622, sx=0.78, ang=-10)
        fr = overlay_stage_fg(fr, P, cam_x, 25, zoom)
        return finish(fr, t, 0.60)

    # S05: "...he looks up at the sky and begs." (Extreme Eye Close-Up — pupils snap UP at 7.15s!)
    if sid == "s05":
        up = lt >= 0.18  # 7.00 + 0.18 = 7.18s ("looks up")
        img = P["kratos_eye_cu_2"] if up else P["kratos_eye_cu_1"]
        fr = camP(img, 1.02 + 0.14 * ease_out(u), 0.50, 0.52 - 0.05 * ease_out(u))
        return finish(fr, t, 0.55)

    # S06: "Ares! Destroy my enemies..." (Kneeling Oath Pose + REAL Lightning Fork #1 at 9.05s!)
    if sid == "s06":
        LT_T = 0.12  # 8.95 + 0.12 = 9.07s ("Ares!")
        dt_l = lt - LT_T
        shx, shy = shake(dt_l, 12.0, 0.20)
        zoom = 1.08 + 0.12 * ease_out(u)
        fr = render_stage_bg(P, -40 + shx, -25 + shy, zoom)
        # REAL branching lightning bolt flashing behind Kratos!
        if 0.0 <= dt_l <= 0.30:
            paste(fr, P["lightning_fork_1"], 920, 320, sx=1.15, alpha=1.0 - dt_l / 0.30)
            if dt_l < 0.07:
                fr = np.clip(fr.astype(np.float32) * 0.60 + 255 * 0.40, 0, 255).astype(np.uint8)
        paste(fr, P["kratos_oath_pose"], 620 + shx, 455 + shy, sx=1.12 * kick(dt_l))
        fr = overlay_stage_fg(fr, P, -40 + shx, -25 + shy, zoom)
        return dutch(finish(fr, t, 0.85), -2.5)

    # S07: "...and my life is yours!" (Tight Oath Punch-In + REAL Lightning Fork #2 at 11.45s!)
    if sid == "s07":
        LT_T = 0.70  # 10.75 + 0.70 = 11.45s ("yours!")
        dt_l = lt - LT_T
        shx, shy = shake(dt_l, 12.0, 0.20)
        zoom = 1.24 + 0.16 * ease_out(u)
        fr = render_stage_bg(P, 20 + shx, -45 + shy, zoom)
        if 0.0 <= dt_l <= 0.30:
            paste(fr, P["lightning_fork_2"], 340, 310, sx=1.15, alpha=1.0 - dt_l / 0.30)
            if dt_l < 0.07:
                fr = np.clip(fr.astype(np.float32) * 0.58 + 255 * 0.42, 0, 255).astype(np.uint8)
        paste(fr, P["kratos_oath_pose"], 640 + shx, 515 + shy, sx=1.42 * kick(dt_l))
        return dutch(finish(fr, t, 0.90), 2.8)

    # S08: "Ares tears the clouds apart..." (Dedicated Sky-Tear Wide Shot — clouds visibly rip apart!)
    if sid == "s08":
        TEAR = 0.25  # 12.28 + 0.25 = 12.53s ("tears")
        sp = ease_out((lt - TEAR) / 0.95) if lt >= TEAR else 0.0
        shx, shy = shake(lt - TEAR, 14.0, 0.24)
        fr = camP(P["bg_sky_fire"], 1.02 + 0.12 * ease_out(u), 0.50 + shx / W, 0.46 + 0.06 * u + shy / H)
        paste(fr, P["cloud_L"], 420 - sp * 540, 225, sx=1.12)
        paste(fr, P["cloud_R"], 860 + sp * 540, 225, sx=1.12)
        if 0.25 <= lt <= 0.65:
            paste(fr, P["lightning_fork_1"], 640, 350, sx=1.25, alpha=1.0 - (lt - 0.25) / 0.40)
        return finish(fr, t, 0.95)

    # S09: "...and drives two burning chains..." (OTS Kratos + Ares WITH Reaching Bronze Arm launching chains!)
    if sid == "s09":
        DRIVE = 0.15  # 14.10 + 0.15 = 14.25s ("drives")
        zoom = 1.04 + 0.10 * ease_io(u)
        fr = render_stage_bg(P, 70, -15, zoom)
        fr = np.clip(fr.astype(np.float32) * np.array([1.18, 0.85, 0.76]), 0, 255).astype(np.uint8)
        ax = 860 - 25 * ease_out(u)
        ay = 405 + 5 * math.sin(t * 2.4)
        paste(fr, P["ares_cast"], ax, ay, sx=0.95)
        # Burning chains shoot DIRECTLY out of Ares's thrusting fist (ax-340, ay+110) toward OTS Kratos!
        cp = ease_out((lt - DRIVE) / 0.65)
        if lt >= DRIVE:
            paste(fr, P["chain_whip"], ax - 240 - cp * 360, ay + 95 + cp * 120, sx=1.05, ang=-18)
            paste(fr, P["chain_whip"], ax - 190 - cp * 390, ay + 145 + cp * 110, sx=1.05, ang=-14)
        paste(fr, P["kratos_ots"], 170 - 26 * u, 545 + 8 * u, sx=0.96 + 0.06 * u, piv=(0.45, 0.55))
        return finish(fr, t, 0.95)

    # S10: "...straight into Kratos's arms." (Chains slam physically onto forearms at 16.55s!)
    if sid == "s10":
        SLAM = 0.50  # 16.05 + 0.50 = 16.55s ("arms")
        dt_s = lt - SLAM
        shx, shy = shake(dt_s, 18.0, 0.22)
        zoom = 1.12 + 0.12 * ease_out(u)
        fr = render_stage_bg(P, shx, shy, zoom)
        if dt_s < 0:
            paste(fr, P["kratos_oath_pose"], 640, 470, sx=1.18)
            cp = ease_out(lt / SLAM)
            paste(fr, P["chain_whip"], -260 + 680 * cp, 430, sx=0.98, ang=8, piv=(0.95, 0.5))
            paste(fr, P["chain_whip"], 1540 - 680 * cp, 430, sx=0.98, ang=-8, piv=(0.05, 0.5), flip=True)
        else:
            paste(fr, P["kratos_chains_pain"], 640 + shx, 470 + shy, sx=1.18 * kick(dt_s))
            fr = draw_puff(fr, 485, 455, dt_s)
            fr = draw_puff(fr, 795, 455, dt_s)
            if dt_s < 0.068:
                fr = np.clip(fr.astype(np.float32) * 0.45 + 255 * 0.55, 0, 255).astype(np.uint8)
        fr = overlay_stage_fg(fr, P, shx, shy, zoom)
        return finish(fr, t, 0.90)

    # S11: "The iron sears into his flesh." (> < agony + FLICKERING WRIST FLAMES & tight push-in!)
    if sid == "s11":
        SEAR = 0.35  # 17.35 + 0.35 = 17.70s ("sears")
        shx, shy = shake(lt - SEAR, 10.0, 0.22)
        zoom = 1.24 + 0.16 * ease_out(u)
        fr = render_stage_bg(P, shx, 10 + shy, zoom)
        paste(fr, P["kratos_chains_pain"], 640 + shx, 485 + shy, sx=1.32)
        # REAL animated flickering cel flames burning directly on BOTH seared wrists!
        wf = P["wrist_flames_1"] if (int(t * 14) % 2 == 0) else P["wrist_flames_2"]
        paste(fr, wf, 495 + shx, 455 + shy, sx=0.82, ang=-12)
        paste(fr, wf, 785 + shx, 455 + shy, sx=0.82, ang=12, flip=True)
        fr = overlay_stage_fg(fr, P, shx, 10 + shy, zoom)
        return dutch(finish(fr, t, 1.0), 2.4)

    # S12: "The Blades of Chaos ignite." (Brief anticipation -> EXPLOSIVE IGNITION right at 20.00s!)
    if sid == "s12":
        IGN = 0.80  # 19.20 + 0.80 = 20.00s ("ignite")
        dt_i = lt - IGN
        shx, shy = shake(dt_i, 22.0, 0.24)
        zoom = 1.26 - (0.18 * ease_out(dt_i / 0.18) if dt_i > 0 else -0.06 * ease_in(lt / IGN))
        fr = render_stage_bg(P, shx, shy, zoom)
        if dt_i < 0:
            # Anticipation crouch right before ignition
            p = ease_in(lt / IGN)
            paste(fr, P["kratos_chains_pain"], 640, 485 + 22 * p, sx=1.26 * (1 + 0.08 * p), sy=1.26 * (1 - 0.12 * p))
            wf = P["wrist_flames_1"] if (int(t * 16) % 2 == 0) else P["wrist_flames_2"]
            paste(fr, wf, 500, 465 + 20 * p, sx=0.95)
            paste(fr, wf, 780, 465 + 20 * p, sx=0.95, flip=True)
        else:
            # EXPLOSIVE BLADES IGNITION (hanging chains, clean gripped blades!)
            paste(fr, P["kratos_blades_ignite"], 640 + shx, 465 + shy, sx=1.22 * kick(dt_i))
        fr = overlay_stage_fg(fr, P, shx, shy, zoom)
        fr = draw_burst(fr, 640, 380, dt_i)
        fr = draw_sparks(fr, dt_i, 640, 380)
        if 0.0 <= dt_i < 0.068:
            fr = np.clip(fr.astype(np.float32) * 0.28 + 255 * 0.72, 0, 255).astype(np.uint8)
        return finish(fr, t, 1.05)

    # S13: "And the barbarian king never finishes his swing." (Slash right at 22.35s + Editorial Title!)
    SLASH = 1.45  # 20.90 + 1.45 = 22.35s ("finishes")
    dt_s = lt - SLASH
    shx, shy = shake(dt_s, 22.0, 0.24)
    cam_x = -90 + 170 * ease_out(lt / 0.35) + shx
    zoom = 1.10 - 0.05 * ease_out(u)
    fr = render_stage_bg(P, cam_x, shy, zoom)
    if dt_s < 0:
        paste(fr, P["king_body"], 690, 425, sx=1.06)
        paste(fr, P["king_hammer_arm"], 618, 385, sx=1.06, ang=34 - 22 * ease_in(lt / SLASH), piv=(0.78, 0.72))
    else:
        paste(fr, P["barbarian_king_sil"], 690 + shx, 425 + shy, sx=1.06)
        drop = ease_out(dt_s / 0.50)
        paste(fr, P["war_hammer"], 430 - drop * 95, 225 + drop * 410, sx=0.98, ang=-22 - drop * 115)
        fr = draw_puff(fr, 335, 635, dt_s - 0.46)
    if -0.06 <= dt_s <= 0.42:
        ov = np.zeros_like(fr)
        p = clamp((dt_s + 0.06) / 0.15)
        fade = 1.0 - clamp((dt_s - 0.12) / 0.30)
        pts = [(int(640 + math.cos(math.radians(-160 + (k/30.0)*148))*540), int(460 + math.sin(math.radians(-160 + (k/30.0)*148))*290)) for k in range(31) if (k/30.0) <= p]
        if len(pts) >= 2:
            arr = np.array(pts, dtype=np.int32)
            cv2.polylines(ov, [arr], False, (255, 90, 20), 30, cv2.LINE_AA)
            cv2.polylines(ov, [arr], False, (255, 238, 155), 12, cv2.LINE_AA)
            gl = cv2.GaussianBlur(ov, (33, 33), 11)
            fr = np.clip(fr.astype(np.float32) + (ov + gl) * fade, 0, 255).astype(np.uint8)
    fr = overlay_stage_fg(fr, P, cam_x, shy, zoom)
    fr = draw_sparks(fr, dt_s, 640, 340)
    if 0.0 <= dt_s < 0.068:
        fr = np.clip(fr.astype(np.float32) * 0.25 + 255 * 0.75, 0, 255).astype(np.uint8)
    fr = finish(fr, t, 0.85)
    if dt_s > 0.55:
        ta = clamp((dt_s - 0.55) / 0.45)
        im = Image.fromarray(fr).convert("RGBA")
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        for y in range(H - 175, H, 3):
            d.rectangle([0, y, W, y + 3], fill=(10, 8, 6, int(175 * ta * clamp((y - (H - 175)) / 140.0))))
        txt = "THE GHOST OF SPARTA"
        tw = d.textbbox((0, 0), txt, font=F_TITLE)[2]
        d.text(((W - tw)//2 + 3, H - 106), txt, font=F_TITLE, fill=(0, 0, 0, int(215 * ta)))
        d.text(((W - tw)//2, H - 110), txt, font=F_TITLE, fill=(246, 232, 202, int(255 * ta)))
        fr = np.array(Image.alpha_composite(im, ov).convert("RGB"))
    if t > total_dur - 0.75:
        fr = (fr.astype(np.float32) * clamp((total_dur - t) / 0.75)).astype(np.uint8)
    return fr

def load_audio_mono(path, sr=24000):
    raw = subprocess.check_output(["ffmpeg", "-i", str(path), "-f", "f32le", "-acodec", "pcm_f32le", "-ac", "1", "-ar", str(sr), "-v", "error", "-"])
    return np.frombuffer(raw, dtype=np.float32).copy()

def build_audio(total_dur):
    import soundfile as sf
    sr = 24000
    vo, _ = sf.read(str(AUDIO / "vo.wav"))
    if vo.ndim > 1: vo = vo.mean(axis=1)
    n = int(round(total_dur * sr))
    vo = np.pad(vo, (0, max(0, n - len(vo))))[:n].astype(np.float32)
    vo = vo / (np.max(np.abs(vo)) + 1e-6) * 0.88

    m_epic = load_audio_mono(SOUND_PACK / "music/tension-epical-drums.mp3", sr)
    if len(m_epic) < n: m_epic = np.tile(m_epic, int(math.ceil(n / len(m_epic))))
    m_epic = m_epic[:n]
    t_arr = np.arange(n, dtype=np.float32) / sr
    env = np.convolve(np.abs(vo), np.ones(int(0.16 * sr), dtype=np.float32) / int(0.16 * sr), mode="same")
    duck = np.convolve(np.where(env > 0.025, 0.34, 0.92).astype(np.float32), np.ones(int(0.22 * sr), dtype=np.float32) / int(0.22 * sr), mode="same")
    music = m_epic * 0.25 * duck * np.minimum(1.0, t_arr / 0.3) * np.minimum(1.0, (total_dur - t_arr) / 0.8)

    sfx = np.zeros(n, dtype=np.float32)
    cache = {}
    def put(fn, t0, g=0.5):
        if fn not in cache:
            a = load_audio_mono(SOUND_PACK / "sfx" / fn, sr)
            cache[fn] = a / (np.max(np.abs(a)) + 1e-6)
        c = cache[fn]
        i0 = max(0, int(round(t0 * sr)))
        ln = min(len(c), n - i0)
        if ln > 0: sfx[i0:i0+ln] += c[:ln] * g

    # EXACT word-locked SFX!
    put("whoosh-fast.mp3", 1.72, 0.45)              # hammer swings straight down
    put("impact-big.mp3", 3.30, 0.60)               # Kratos blocks
    put("metal-plate-drop.mp3", 4.24, 0.62)         # sword snaps in two!
    put("impact-cinematic-big.mp3", 4.24, 0.52)
    put("thunder-rumble.mp3", 9.05, 0.55)           # Ares! + lightning fork 1
    put("thunder-rumble.mp3", 11.45, 0.50)          # yours! + lightning fork 2
    put("impact-whoosh-deep.mp3", 12.50, 0.55)      # tears clouds apart
    put("boom-epic-afar.mp3", 14.12, 0.58)          # Ares OTS reveal
    put("whoosh-fast.mp3", 14.25, 0.48)             # drives two burning chains
    put("gear-metal-lock.mp3", 16.55, 0.65)         # straight into Kratos's arms
    put("fire-flame-burning.mp3", 17.50, 0.38)      # iron sears into his flesh
    put("boom-explosion-hit.mp3", 20.00, 0.72)      # Blades of Chaos ignite!
    put("whoosh-transition.mp3", 20.92, 0.38)       # whip-pan to King
    put("knife-fast-hit.mp3", 22.35, 0.68)          # never finishes his swing!
    put("metal-tool-drop.mp3", 22.85, 0.50)         # hammer hits mud

    raw_wav, master_wav = OUT / "mix_raw.wav", OUT / "mix_master.wav"
    sf.write(str(raw_wav), (np.tanh((vo + music + sfx) * 1.02) * 0.94).astype(np.float32), sr)
    subprocess.run(["ffmpeg", "-y", "-i", str(raw_wav), "-af", "loudnorm=I=-14:TP=-1.0:LRA=11", "-ar", "48000", "-ac", "2", str(master_wav)],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return master_wav

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["qa", "render"], required=True)
    args = ap.parse_args()
    total_dur = 25.03
    P = load_all()

    if args.mode == "qa":
        times = [round(i * (total_dur / 30.0) + 0.3, 2) for i in range(30)]
        tiles = []
        for ts in times:
            fr = cv2.resize(render_frame(P, min(total_dur - 0.1, ts), total_dur), (320, 180))
            cv2.putText(fr, f"{ts:.1f}s", (6, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 240, 190), 2, cv2.LINE_AA)
            tiles.append(fr)
        rows = [np.hstack(tiles[r*5:(r+1)*5]) for r in range(6)]
        Image.fromarray(np.vstack(rows)).save(OUT / "v4_audit_30.jpg", quality=92)
        print("Saved 30-frame QA grid ->", OUT / "v4_audit_30.jpg")
        return

    master = build_audio(total_dur)
    out_mp4 = OUT / "kratos_v4_hybrid.mp4"
    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-", "-i", str(master),
        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", str(out_mp4)
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
    for fi in range(int(round(total_dur * FPS))):
        proc.stdin.write(render_frame(P, fi / FPS, total_dur).tobytes())
    proc.stdin.close()
    ret = proc.wait()
    print(f"Rendered {out_mp4} ({total_dur:.2f}s, exit={ret})")

if __name__ == "__main__":
    main()
