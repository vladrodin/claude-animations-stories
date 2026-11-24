#!/usr/bin/env python3
"""
V3 Quality Jump — 18-Second Continuous Action Test (Exact Card #10 Handmade Cutout).
Applies all 7 fixes:
  1. True 4-layer 2.5D parallax diorama (far sky 0.22x, ruins/banners/fire 0.58x, ground 1.0x, dark FG rocks 1.65x)
  2. Zero clunky UI boxes — pure visual storytelling + 1 clean editorial finale title
  3. Dynamic camera action: Dutch angles, fast punch-in zoom snaps, whip-pans, parallax pans
  4. 5 expressive Card #10 faces (shock tiny pupils, beg looking up, pain > <, grit, roar)
  5. Snappy cartoon timing: anticipation -> 3-frame whip -> 2-frame hit-stop -> squash/overshoot
  6. Continuous spatial cause-and-effect in ONE battlefield (zero floating-prop detours)
  7. Broadcast Mixkit audio mix (-14 LUFS)
"""
import argparse, json, math, subprocess
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-v3")
PARTS = ROOT / "parts"
AUDIO = ROOT / "audio"
OUT = ROOT / "out"
OUT.mkdir(parents=True, exist_ok=True)
SOUND_PACK = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/sound-pack")

W, H, FPS = 1280, 720, 30
FONT_BOLD = "/System/Library/Fonts/Supplemental/Copperplate.ttc"
F_TITLE = ImageFont.truetype(FONT_BOLD, 54)

def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease_out(t): t = clamp(t); return 1.0 - (1.0 - t) ** 3
def ease_in(t): t = clamp(t); return t ** 3
def ease_io(t): t = clamp(t); return t * t * (3.0 - 2.0 * t)
def pop_back(dt, dur=0.24):
    if dt <= 0: return 0.0
    p = clamp(dt / dur)
    return 1.0 + 2.9 * ((p - 1.0) ** 3) + 1.9 * ((p - 1.0) ** 2)
def kick(dt):
    if dt <= 0 or dt > 0.6: return 1.0
    return 1.0 + 0.14 * math.exp(-11.0 * dt) * math.cos(24.0 * dt)
def shake(dt, amp=18.0):
    if dt <= 0 or dt > 0.55: return 0.0, 0.0
    e = amp * math.exp(-9.0 * dt)
    return e * math.sin(68.0 * dt), e * math.cos(53.0 * dt)

def load_rgba(n): return np.array(Image.open(PARTS / f"{n}.png").convert("RGBA"))
def load_rgb(n): return np.array(Image.open(PARTS / f"{n}.png").convert("RGB"))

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

def draw_shadow(canvas, cx, cy, rx, ry, op=0.48):
    ov = canvas.copy()
    cv2.ellipse(ov, (int(cx), int(cy)), (int(rx), int(ry)), 0, 0, 360, (12, 9, 7), -1)
    cv2.addWeighted(ov, op, canvas, 1.0 - op, 0, canvas)

# ---------- TRUE 4-LAYER 2.5D PARALLAX DIORAMA ----------
def render_stage_bg(P, cam_x=0.0, cam_y=0.0, zoom=1.0):
    """Render Layers 0, 1, 2 with true depth parallax (0.22x, 0.58x, 1.0x)."""
    # Base canvas from env_sky (1680x945)
    ih, iw = P["env_sky"].shape[:2]
    def slice_layer(img, p_factor, is_rgba=False):
        cw, ch = W / zoom, H / zoom
        # Map center + parallax offset
        cx = iw * 0.5 + cam_x * p_factor
        cy = ih * 0.5 + cam_y * p_factor
        x0 = clamp(cx - cw / 2.0, 0, iw - cw)
        y0 = clamp(cy - ch / 2.0, 0, ih - ch)
        M = np.array([[W / cw, 0, -x0 * (W / cw)], [0, H / ch, -y0 * (H / ch)]], dtype=np.float32)
        return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

    fr = slice_layer(P["env_sky"], 0.22)
    for layer_name, pf in [("env_mid", 0.58), ("env_ground", 1.0)]:
        lay = slice_layer(P[layer_name], pf, True)
        a = lay[..., 3:4].astype(np.float32) / 255.0
        fr = np.clip(fr.astype(np.float32) * (1.0 - a) + lay[..., :3].astype(np.float32) * a, 0, 255).astype(np.uint8)
    return fr

def overlay_stage_fg(fr, P, cam_x=0.0, cam_y=0.0, zoom=1.0):
    """Overlay Layer 3 dark foreground silhouettes at 1.65x parallax for instant 3D depth!"""
    ih, iw = P["env_fg"].shape[:2]
    cw, ch = W / zoom, H / zoom
    cx = clamp(iw * 0.5 + cam_x * 1.65, cw / 2.0, iw - cw / 2.0)
    cy = clamp(ih * 0.5 + cam_y * 1.65, ch / 2.0, ih - ch / 2.0)
    x0, y0 = cx - cw / 2.0, cy - ch / 2.0
    M = np.array([[W / cw, 0, -x0 * (W / cw)], [0, H / ch, -y0 * (H / ch)]], dtype=np.float32)
    lay = cv2.warpAffine(P["env_fg"], M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    a = lay[..., 3:4].astype(np.float32) / 255.0
    return np.clip(fr.astype(np.float32) * (1.0 - a) + lay[..., :3].astype(np.float32) * a, 0, 255).astype(np.uint8)

def apply_dutch_tilt(fr, deg):
    if abs(deg) < 0.05: return fr
    # Slight scale-up so tilted corners never show black bars!
    sc = 1.0 + abs(deg) * 0.018
    M = cv2.getRotationMatrix2D((W / 2.0, H / 2.0), deg, sc)
    return cv2.warpAffine(fr, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

# ---------- Living Card #10 Kratos Puppet (5 Expressive Faces!) ----------
def draw_kratos(fr, P, cx, cy, sx=1.0, sy=None, expr="grit", t=0.0, speaking=False,
                armL=0.0, armR=0.0, blades=False, head_ang=0.0, head_trem=0.0):
    if sy is None: sy = sx
    br = 1.0 + 0.010 * math.sin(2.5 * t)
    s_x, s_y = sx * br, sy * (2.0 - br)
    bob = 3.5 * sy * math.sin(2.5 * t)
    nod = (2.0 * math.sin(8.0 * t) + 1.4 * math.sin(13.0 * t)) if speaking else (1.2 * math.sin(2.1 * t))
    tx = head_trem * math.sin(t * 72.0)

    draw_shadow(fr, cx, cy + 160 * sy, 98 * sx, 16 * sy)
    shL_x, shL_y = cx - 92 * s_x, cy - 102 * s_y + bob
    shR_x, shR_y = cx + 92 * s_x, cy - 102 * s_y + bob
    aL = P["kratos_arm_L_blade"] if blades else P["kratos_arm_L"]
    aR = P["kratos_arm_R_blade"] if blades else P["kratos_arm_R"]
    paste(fr, aR, shR_x, shR_y, sx=sx, sy=sy, ang=armR, piv=(0.556, 0.275))
    paste(fr, aL, shL_x, shL_y, sx=sx, sy=sy, ang=armL, piv=(0.444, 0.275))
    paste(fr, P["kratos_torso"], cx, cy + bob, sx=s_x, sy=s_y, piv=(0.5, 0.5))
    paste(fr, P[f"head_{expr}"], cx + tx, cy - 134 * s_y + bob, sx=sx * 1.04, sy=sy * 1.04, ang=head_ang + nod, piv=(0.5, 0.85))
    return fr

# FX: Embers, Radial Impact Burst, Sparks, Smoke Puffs
_yy, _xx = np.mgrid[0:H, 0:W]
VIG = np.clip((((_xx - W/2)/(W/2))**2 + ((_yy - H/2)/(H/2))**2 - 0.44)/1.35, 0, 1).astype(np.float32)
rng = np.random.default_rng(77)
EX, EY = rng.uniform(0, W, 65), rng.uniform(0, H, 65)
EVX, EVY = rng.uniform(18, 62, 65), rng.uniform(-90, -25, 65)
ER, EPH = rng.uniform(1.5, 3.6, 65), rng.uniform(0, 6.28, 65)
SANG, SSPD = rng.uniform(0, 6.28, 85), rng.uniform(260, 960, 85)

def add_embers_vig(fr, t, intensity=0.65):
    ov = np.zeros_like(fr)
    for i in range(65):
        px = int((EX[i] + EVX[i] * t + 12 * math.sin(t * 2.3 + EPH[i])) % W)
        py = int((EY[i] + EVY[i] * t) % H)
        fl = 0.55 + 0.45 * math.sin(t * 7.5 + EPH[i])
        cv2.circle(ov, (px, py), int(ER[i]), (int(255 * fl), int(150 * fl + 45), int(40 * fl)), -1)
    gl = cv2.GaussianBlur(ov, (9, 9), 2.5)
    out = np.clip(fr.astype(np.float32) + (ov + gl * 0.8) * intensity, 0, 255)
    out *= (1.0 - 0.32 * VIG[..., None])
    return np.clip(out, 0, 255).astype(np.uint8)

def draw_impact_burst(fr, cx, cy, dt):
    if dt < 0 or dt > 0.25: return fr
    fade = 1.0 - dt / 0.25
    ov = np.zeros_like(fr)
    r = int(45 + 240 * ease_out(dt / 0.20))
    cv2.circle(ov, (int(cx), int(cy)), r, (255, 225, 140), max(2, int(16 * fade)), cv2.LINE_AA)
    for k in range(14):
        ang = k * (2 * math.pi / 14.0) + 0.2
        x1 = int(cx + math.cos(ang) * (r * 0.45))
        y1 = int(cy + math.sin(ang) * (r * 0.45))
        x2 = int(cx + math.cos(ang) * (r * 1.35))
        y2 = int(cy + math.sin(ang) * (r * 1.35))
        cv2.line(ov, (x1, y1), (x2, y2), (255, 200, 95), max(2, int(7 * fade)), cv2.LINE_AA)
    gl = cv2.GaussianBlur(ov, (15, 15), 4)
    return np.clip(fr.astype(np.float32) + (ov + gl) * fade, 0, 255).astype(np.uint8)

def draw_sparks(fr, dt, cx=640, cy=360):
    if dt < 0 or dt > 1.0: return fr
    ov = np.zeros_like(fr)
    fade = max(0.0, 1.0 - dt / 0.95)
    for i in range(85):
        d = SSPD[i] * (dt ** 0.7)
        x1 = int(cx + math.cos(SANG[i]) * d)
        y1 = int(cy + math.sin(SANG[i]) * d + 135 * dt * dt)
        x2 = int(x1 - math.cos(SANG[i]) * 28 * fade)
        y2 = int(y1 - math.sin(SANG[i]) * 28 * fade)
        cv2.line(ov, (x1, y1), (x2, y2), (255, 205, 95), 2, cv2.LINE_AA)
    gl = cv2.GaussianBlur(ov, (11, 11), 3)
    return np.clip(fr.astype(np.float32) + (ov + gl * 0.9) * fade, 0, 255).astype(np.uint8)

def draw_puff(fr, cx, cy, dt):
    if dt <= 0 or dt > 0.45: return fr
    p = dt / 0.45; fade = 1.0 - p
    im = Image.fromarray(fr).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    for ang, dist, rad in [(0, 42, 38), (65, 55, 32), (135, 50, 36), (210, 56, 30), (295, 48, 34)]:
        px = cx + math.cos(math.radians(ang)) * dist * p * 1.7
        py = cy + math.sin(math.radians(ang)) * dist * p * 1.7
        r = rad * (0.55 + 0.75 * p)
        d.ellipse([px - r, py - r, px + r, py + r], fill=(235, 224, 205, int(215 * fade)), outline=(28, 23, 20, int(185 * fade)), width=3)
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

def load_all():
    P = {}
    for k in ["env_sky"]: P[k] = load_rgb(k)
    for k in ["env_mid", "env_ground", "env_fg", "kratos_torso", "kratos_arm_L", "kratos_arm_R",
              "kratos_arm_L_blade", "kratos_arm_R_blade", "kratos_ots",
              "head_shock", "head_beg", "head_pain", "head_grit", "head_roar",
              "king_body", "king_hammer_arm", "barbarian_king_sil", "war_hammer",
              "ares_body", "ares_jaw", "bronze_sword", "broken_sword_1", "broken_sword_2",
              "chain_whip", "cloud_L", "cloud_R"]:
        P[k] = load_rgba(k)
    return P

# ---------- 6 CONTINUOUS CAUSE-AND-EFFECT SHOTS ----------
def render_frame(P, tl, t, total_dur):
    idx = len(tl) - 1
    for i, s in enumerate(tl):
        if t < s["t1"]:
            idx = i; break
    cur = tl[idx]
    sid, lt, dur = cur["id"], t - cur["t0"], cur["dur"]
    u = clamp(lt / max(0.01, dur))

    # --- B1: HAMMER SWING & SWORD SNAP IN-CAMERA (Dutch tilt + 4-layer parallax + anticipation -> 3-frame smash -> hit-stop!) ---
    if sid == "b1":
        IMP = 1.65
        dt_i = lt - IMP
        shx, shy = shake(dt_i, 24.0)
        # Fast punch-in zoom on impact!
        zoom = 1.04 + 0.06 * ease_out(lt / IMP) + (0.16 * ease_out(dt_i / 0.18) if dt_i > 0 else 0.0)
        cam_x = -60 + 110 * ease_io(u) + shx * 1.4
        cam_y = 20 + shy * 1.4
        fr = render_stage_bg(P, cam_x, cam_y, zoom)

        # Articulated Barbarian King on right: anticipation wind-up (+36°) -> 4-frame whip smash (-56°)!
        if lt < 1.45:
            # Wind up back!
            h_ang = 8.0 + 34.0 * ease_io(lt / 1.45)
        elif lt < IMP:
            # 5-frame violent whip down!
            h_ang = 42.0 - 98.0 * ease_in((lt - 1.45) / (IMP - 1.45))
        else:
            # Impact recoil bounce!
            h_ang = -56.0 + 12.0 * (1.0 - math.exp(-10 * dt_i) * math.cos(20 * dt_i))

        kx_king = 875 - 40 * ease_out(u) + shx
        paste(fr, P["king_body"], kx_king, 430 + shy, sx=1.02)
        paste(fr, P["king_hammer_arm"], kx_king - 68, 392 + shy, sx=1.02, ang=h_ang, piv=(0.78, 0.72))

        # Kratos on left: blocks overhead -> gets SLAMMED down on impact with squash + sword snaps in his hands!
        if dt_i < 0:
            draw_kratos(fr, P, 415, 520, sx=0.95, expr="grit", t=t, armL=68, armR=-72)
            # Holding intact bronze sword overhead defensively!
            paste(fr, P["bronze_sword"], 445, 355, sx=0.82, ang=-14)
        else:
            # Slammed down + squash-and-stretch + shocked expression!
            slam = ease_out(dt_i / 0.16)
            sq_y = 0.84 + 0.16 * min(1.0, dt_i / 0.28)
            sq_x = 1.14 - 0.14 * min(1.0, dt_i / 0.28)
            draw_kratos(fr, P, 385 - slam * 35 + shx, 545 + slam * 22 + shy, sx=0.95 * sq_x, sy=0.95 * sq_y,
                        expr="shock", t=t, armL=22, armR=-24, head_trem=5.0)
            # Sword SNAPS in two! Hilt stays near hand, broken tip spins flying away!
            paste(fr, P["broken_sword_1"], 470 - slam * 20, 445 + slam * 90, sx=0.82, ang=22 + slam * 40)
            paste(fr, P["broken_sword_2"], 530 + slam * 195, 330 - math.sin(slam * math.pi) * 160 + slam * 290, sx=0.82, ang=-25 + slam * 340)
            fr = draw_puff(fr, 495, 355, dt_i)

        fr = overlay_stage_fg(fr, P, cam_x, cam_y, zoom)
        fr = draw_impact_burst(fr, 505, 335, dt_i)
        fr = draw_sparks(fr, dt_i, 505, 335)
        if 0.0 <= dt_i < 0.068:
            fr = np.clip(fr.astype(np.float32) * 0.32 + 255 * 0.68, 0, 255).astype(np.uint8)
        fr = add_embers_vig(fr, t, 0.70)
        return apply_dutch_tilt(fr, -3.2 + (2.0 * ease_out(dt_i / 0.2) if dt_i > 0 else 0.0))

    # --- B2: FAST WHIP-ZOOM TIGHT ON KRATOS (Shock -> Eyes Dart UP & Begs — Pure Facial Acting!) ---
    if sid == "b2":
        # Fast 0.22s whip-zoom punch-in right onto Kratos on the real battlefield!
        z_in = 1.10 + 0.36 * ease_out(lt / 0.26) + 0.08 * u
        fr = render_stage_bg(P, -140 + 40 * u, 30, z_in)
        # Looming dark silhouette of King on far right edge so spatial continuity stays 100% real!
        paste(fr, P["barbarian_king_sil"], 1140 + 30 * u, 420, sx=1.18, alpha=0.85)
        # Expression shifts: shock -> beg (eyes dart UP!) at lt=1.25s ("looks up at the sky")
        expr = "shock" if lt < 1.25 else "beg"
        hang = 4.0 if lt < 1.25 else -12.0 * ease_out((lt - 1.25) / 0.22)
        draw_kratos(fr, P, 490, 565, sx=1.42, expr=expr, t=t, armL=14, armR=-14, head_ang=hang, head_trem=3.0 if lt < 1.25 else 1.5)
        fr = overlay_stage_fg(fr, P, -140 + 40 * u, 30, z_in)
        return apply_dutch_tilt(add_embers_vig(fr, t, 0.72), 2.2 * (1.0 - u))

    # --- B3: "ARES! DESTROY MY ENEMIES, AND MY LIFE IS YOURS!" (Dutch-Tilt Roaring Oath + Lightning!) ---
    if sid == "b3":
        shx, shy = shake(lt - 0.08, 12.0)
        zoom = 1.24 + 0.18 * ease_out(u)
        fr = render_stage_bg(P, -60 + shx, -30 - 30 * u + shy, zoom)
        # Head throws back, arms throw wide, roaring mouth with speaking tremor!
        p_arm = pop_back(lt, 0.24)
        draw_kratos(fr, P, 640 + shx, 540 + shy, sx=1.44, expr="roar", t=t, speaking=True,
                    armL=14 + 62 * p_arm, armR=-14 - 62 * p_arm, head_ang=-14.0, head_trem=4.0)
        fr = overlay_stage_fg(fr, P, -60 + shx, -30 + shy, zoom)
        # Storm lightning flash on "my life is yours!"
        if abs(lt - 1.85) < 0.09:
            fr = np.clip(fr.astype(np.float32) * 0.55 + 255 * 0.45, 0, 255).astype(np.uint8)
        return apply_dutch_tilt(add_embers_vig(fr, t, 0.90), -3.5)

    # --- B4: ARES TEARS CLOUDS & SHOOTS CHAINS DIRECTLY AT KRATOS (Fast Pan + OTS Parallax!) ---
    if sid == "b4":
        shx, shy = shake(lt - 0.15, 14.0)
        # Camera pans DOWN from tearing storm clouds onto OTS Ares!
        pan_y = -190 + 190 * ease_out(lt / 0.70)
        zoom = 1.04 + 0.10 * u
        fr = render_stage_bg(P, 80 + shx, pan_y + shy, zoom)
        # Warm fiery Ares sky tint
        fr = np.clip(fr.astype(np.float32) * np.array([1.18, 0.85, 0.76]), 0, 255).astype(np.uint8)
        # Cardboard clouds ripping apart at top!
        sp = ease_out(lt / 0.85)
        paste(fr, P["cloud_L"], 360 - sp * 580, 140 - pan_y * 0.4, sx=1.08)
        paste(fr, P["cloud_R"], 920 + sp * 580, 140 - pan_y * 0.4, sx=1.08)
        # Colossal Ares descending out of the torn clouds on right!
        desc = ease_out((lt - 0.20) / 0.75)
        ax, ay = 895 + shx, -120 + desc * 525 + 6 * math.sin(t * 2.5)
        paste(fr, P["ares_body"], ax, ay, sx=0.96)
        jaw = 24.0 * abs(math.sin((lt - 0.8) * 10.0)) + 6.0 if lt > 0.8 else 0.0
        paste(fr, P["ares_jaw"], ax, ay - 120 + jaw, sx=0.96, piv=(0.5, 0.10))
        # Chains shoot DIRECTLY from Ares across the frame toward foreground Kratos (at lt=2.2s)!
        if lt >= 2.15:
            cp = ease_out((lt - 2.15) / 0.42)
            paste(fr, P["chain_whip"], ax - 180 - cp * 420, ay + 65 + cp * 165, sx=1.05, ang=-24)
            paste(fr, P["chain_whip"], ax - 120 - cp * 460, ay + 125 + cp * 145, sx=1.05, ang=-18)
        # Foreground OTS Kratos sliding at 1.65x parallax!
        paste(fr, P["kratos_ots"], 175 - 38 * u, 545 + 12 * u, sx=0.98 + 0.08 * u, piv=(0.45, 0.55))
        if abs(lt - 0.30) < 0.07:
            fr = np.clip(fr.astype(np.float32) * 0.42 + 255 * 0.58, 0, 255).astype(np.uint8)
        return add_embers_vig(fr, t, 1.0)

    # --- B5: SEARING PAIN (> <) -> ANTICIPATION CROUCH -> EXPLOSIVE BLADES IGNITE! ---
    if sid == "b5":
        CLAMP_T, CROUCH_T, ROAR_T = 0.28, 1.55, 1.85
        dt_c, dt_r = lt - CLAMP_T, lt - ROAR_T
        shx, shy = shake(dt_r if dt_r >= 0 else dt_c, 22.0 if dt_r >= 0 else 14.0)
        # Punch-in on pain -> fast explosive punch-out kick on blade ignition!
        zoom = 1.18 + 0.12 * ease_out(lt / ROAR_T) - (0.14 * ease_out(dt_r / 0.16) if dt_r > 0 else 0.0)
        fr = render_stage_bg(P, shx * 1.3, shy * 1.3, zoom)

        if lt < CLAMP_T:
            expr, aL, aR, bl, sx, sy, trem = "shock", 10, -10, False, 1.24, 1.24, 0.0
        elif lt < CROUCH_T:
            # CHAINS SEAR INTO FLESH -> EYES SQUEEZED SHUT (> <) IN AGONY!
            p = ease_out(dt_c / 0.18)
            expr, aL, aR, bl = "pain", 10 - 28 * p, -10 + 28 * p, False
            sx, sy, trem = 1.24 * kick(dt_c), 1.24 * kick(dt_c), 6.5
        elif lt < ROAR_T:
            # ANTICIPATION SQUASH CROUCH right before explosive roar!
            p = ease_in((lt - CROUCH_T) / (ROAR_T - CROUCH_T))
            expr, aL, aR, bl = "pain", -18 - 10 * p, 18 + 10 * p, False
            sx, sy, trem = 1.24 * (1 + 0.10 * p), 1.24 * (1 - 0.14 * p), 7.5
        else:
            # EXPLOSIVE 3-FRAME SNAP UP & OUT -> BLADES OF CHAOS IGNITE!
            p = pop_back(dt_r, 0.22)
            expr, aL, aR, bl = "roar", -28 + 104 * p, 28 - 104 * p, True
            sx, sy, trem = 1.26 * kick(dt_r), 1.26 * kick(dt_r), 4.0

        draw_kratos(fr, P, 640 + shx, 495 + (24 if CROUCH_T <= lt < ROAR_T else 0) + shy,
                    sx=sx, sy=sy, expr=expr, t=t, armL=aL, armR=aR, blades=bl, head_trem=trem)

        # Glowing chains latch onto forearms
        cp = ease_out(lt / CLAMP_T)
        cy_c = 475 if lt < ROAR_T else 390
        paste(fr, P["chain_whip"], -260 + 700 * cp, cy_c + shy, sx=0.95, ang=10, piv=(0.95, 0.5))
        paste(fr, P["chain_whip"], 1540 - 700 * cp, cy_c + shy, sx=0.95, ang=-10, piv=(0.05, 0.5), flip=True)
        fr = draw_puff(fr, 480, 470, dt_c)
        fr = draw_puff(fr, 800, 470, dt_c)
        fr = overlay_stage_fg(fr, P, shx * 1.3, shy * 1.3, zoom)
        fr = draw_impact_burst(fr, 640, 380, dt_r)
        fr = draw_sparks(fr, dt_r, 640, 380)
        if 0.0 <= dt_r < 0.068:
            fr = np.clip(fr.astype(np.float32) * 0.30 + 255 * 0.70, 0, 255).astype(np.uint8)
        elif 0.0 <= dt_c < 0.05:
            fr = np.clip(fr.astype(np.float32) * 0.60 + 255 * 0.40, 0, 255).astype(np.uint8)
        return apply_dutch_tilt(add_embers_vig(fr, t, 1.05), 3.0 if lt < ROAR_T else -2.5 * max(0.0, 1.0 - dt_r / 0.5))

    # --- B6: BARBARIAN KING NEVER FINISHES HIS SWING (Whip-Pan + Blazing Slash + Clean Editorial Title!) ---
    SLASH_T = 0.78
    dt_s = lt - SLASH_T
    shx, shy = shake(dt_s, 24.0)
    # Fast whip-pan from left onto the Barbarian King on right!
    cam_x = -120 + 220 * ease_out(lt / 0.32) + shx
    zoom = 1.12 - 0.06 * ease_out(u)
    fr = render_stage_bg(P, cam_x, shy, zoom)

    if dt_s < 0:
        # King mid-swing about to strike
        paste(fr, P["king_body"], 690, 425, sx=1.04)
        paste(fr, P["king_hammer_arm"], 622, 388, sx=1.04, ang=32.0 - 24.0 * ease_in(lt / SLASH_T), piv=(0.78, 0.72))
    else:
        # Frozen silhouette + hammer flying out of grip & slamming into mud!
        paste(fr, P["barbarian_king_sil"], 690 + shx, 425 + shy, sx=1.04)
        drop = ease_out(dt_s / 0.52)
        paste(fr, P["war_hammer"], 430 - drop * 95, 225 + drop * 410, sx=0.98, ang=-22 - drop * 115)
        fr = draw_puff(fr, 335, 635, dt_s - 0.48)

    # 3-frame blazing fiery chain-blade crescent arc!
    if -0.06 <= dt_s <= 0.45:
        ov = np.zeros_like(fr)
        p = clamp((dt_s + 0.06) / 0.16)
        fade = 1.0 - clamp((dt_s - 0.12) / 0.33)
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
    fr = add_embers_vig(fr, t, 0.85)

    # Clean, bold editorial finale title (ZERO clunky UI boxes!)
    if dt_s > 0.65:
        ta = clamp((dt_s - 0.65) / 0.45)
        im = Image.fromarray(fr).convert("RGBA")
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        for y in range(H - 180, H, 3):
            sc = int(175 * ta * clamp((y - (H - 180)) / 140.0))
            d.rectangle([0, y, W, y + 3], fill=(10, 8, 6, sc))
        txt = "THE GHOST OF SPARTA"
        tb = d.textbbox((0, 0), txt, font=F_TITLE)
        tw = tb[2] - tb[0]
        d.text(((W - tw) // 2 + 3, H - 108), txt, font=F_TITLE, fill=(0, 0, 0, int(215 * ta)))
        d.text(((W - tw) // 2, H - 112), txt, font=F_TITLE, fill=(246, 232, 202, int(255 * ta)))
        fr = np.array(Image.alpha_composite(im, ov).convert("RGB"))

    if t > total_dur - 0.75:
        fr = (fr.astype(np.float32) * clamp((total_dur - t) / 0.75)).astype(np.uint8)
    return fr

def load_audio_mono(path, sr=24000):
    raw = subprocess.check_output(["ffmpeg", "-i", str(path), "-f", "f32le", "-acodec", "pcm_f32le", "-ac", "1", "-ar", str(sr), "-v", "error", "-"])
    return np.frombuffer(raw, dtype=np.float32).copy()

def build_audio(tl, total_dur):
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

    by = {s["id"]: s["t0"] for s in tl}
    put("whoosh-fast.mp3", by["b1"] + 1.42, 0.45)
    put("impact-cinematic-big.mp3", by["b1"] + 1.65, 0.68)
    put("metal-plate-drop.mp3", by["b1"] + 1.72, 0.48)
    put("whoosh-transition.mp3", by["b2"], 0.35)
    put("thunder-rumble.mp3", by["b3"] + 0.10, 0.42)
    put("impact-whoosh-deep.mp3", by["b4"], 0.52)
    put("boom-epic-afar.mp3", by["b4"] + 0.25, 0.62)
    put("whoosh-fast.mp3", by["b4"] + 2.15, 0.45)
    put("gear-metal-lock.mp3", by["b5"] + 0.28, 0.60)
    put("fire-flame-burning.mp3", by["b5"] + 0.30, 0.32)
    put("boom-explosion-hit.mp3", by["b5"] + 1.85, 0.72)
    put("whoosh-transition.mp3", by["b6"], 0.38)
    put("knife-fast-hit.mp3", by["b6"] + 0.78, 0.68)
    put("metal-tool-drop.mp3", by["b6"] + 1.25, 0.50)

    raw_wav, master_wav = AUDIO / "mix_raw.wav", AUDIO / "mix_master.wav"
    sf.write(str(raw_wav), (np.tanh((vo + music + sfx) * 1.02) * 0.94).astype(np.float32), sr)
    subprocess.run(["ffmpeg", "-y", "-i", str(raw_wav), "-af", "loudnorm=I=-14:TP=-1.0:LRA=11", "-ar", "48000", "-ac", "2", str(master_wav)],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return master_wav

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["qa", "render"], required=True)
    args = ap.parse_args()
    with open(AUDIO / "beats.json") as f:
        data = json.load(f)
    total_dur = data["total_dur"]
    tl = []
    for i, b in enumerate(data["beats"]):
        t0 = 0.0 if i == 0 else max(0.0, b["start"] - 0.08)
        t1 = total_dur if i == len(data["beats"]) - 1 else max(t0 + 0.5, data["beats"][i+1]["start"] - 0.08)
        tl.append({"id": b["id"], "t0": t0, "t1": t1, "dur": t1 - t0})
    P = load_all()

    if args.mode == "qa":
        # 12 key action/emotion moments across the full 25s sequence
        times = [1.0, 2.0, 4.0, 6.2, 7.6, 10.2, 13.5, 15.8, 18.2, 19.6, 21.8, 23.6]
        times = [min(total_dur - 0.2, ts) for ts in times]
        tiles = []
        for ts in times:
            fr = cv2.resize(render_frame(P, tl, ts, total_dur), (426, 240))
            cv2.putText(fr, f"{ts:.1f}s", (8, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 240, 190), 2, cv2.LINE_AA)
            tiles.append(fr)
        rows = [np.hstack(tiles[r*4:(r+1)*4]) for r in range(3)]
        Image.fromarray(np.vstack(rows)).save(OUT / "v3_proof_12.jpg", quality=92)
        print("Saved 12-frame proof ->", OUT / "v3_proof_12.jpg")
        return

    master = build_audio(tl, total_dur)
    out_mp4 = OUT / "kratos_v3_quality.mp4"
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
        proc.stdin.write(render_frame(P, tl, fi / FPS, total_dur).tobytes())
    proc.stdin.close()
    ret = proc.wait()
    print(f"Rendered {out_mp4} ({total_dur:.2f}s, exit={ret})")

if __name__ == "__main__":
    main()
