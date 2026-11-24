#!/usr/bin/env python3
"""
55-Second Kratos Pilot — Exact Card #10 Handmade Cutout 16-Shot Engine.
Implements Finn's 10min-story.txt physics/graphics/audio laws + PRODUCTION_SPEC.md:
  - Beat-locked timing (-0.08s lead from audio/beats.json)
  - Physics primitives: pop, spring, kick, shake (no plain fades on elements)
  - Living Card #10 puppets: breathing, speaking nods, seeded natural blinks, walk bob
  - Transitions: Push Left (0.24s) + Ink/Paper Splat Wipe (0.20s in / 0.20s out)
  - World-integrated handmade paper graphics: Place Card, Pointer Tags, Roll-Up Counters,
    Red X, Slamming Stamps, Speech Bubble, Paper Puff Clouds
  - Real Mixkit music beds + peak-aligned SFX from sound-pack/, ducked under voice & mastered to -14 LUFS
"""
import argparse, json, math, subprocess
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-pilot")
PARTS = ROOT / "parts"
AUDIO = ROOT / "audio"
OUT = ROOT / "out"
OUT.mkdir(parents=True, exist_ok=True)
SOUND_PACK = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/sound-pack")

W, H, FPS = 1280, 720, 30
INK = (28, 23, 20)
CREAM = (242, 233, 216)
CRIMSON = (184, 44, 38)
GOLD = (212, 156, 66)

FONT_BOLD = "/System/Library/Fonts/Supplemental/Copperplate.ttc"
FONT_SANS = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
F_H1 = ImageFont.truetype(FONT_BOLD, 48)
F_H2 = ImageFont.truetype(FONT_BOLD, 34)
F_TAG = ImageFont.truetype(FONT_BOLD, 24)
F_SUB = ImageFont.truetype(FONT_SANS, 18)
F_NUM = ImageFont.truetype(FONT_BOLD, 78)
F_STAMP = ImageFont.truetype(FONT_BOLD, 58)

# ---------- Physics Primitives (Finn spec) ----------
def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease_in_out(t): t = clamp(t); return t * t * (3.0 - 2.0 * t)
def ease_out_cubic(t): t = clamp(t); return 1.0 - (1.0 - t) ** 3

def pop_ease(dt, dur=0.30):
    if dt <= 0: return 0.0
    p = clamp(dt / dur)
    return 1.0 + 2.9 * ((p - 1.0) ** 3) + 1.9 * ((p - 1.0) ** 2)

def spring_in(dt):
    if dt <= 0: return 0.0
    return 1.0 - math.exp(-6.5 * dt) * math.cos(13.0 * dt)

def kick(dt):
    if dt <= 0 or dt > 0.7: return 1.0
    return 1.0 + 0.11 * math.exp(-10.0 * dt) * math.cos(22.0 * dt)

def shake_xy(dt, amp=14.0):
    if dt <= 0 or dt > 0.65: return 0.0, 0.0
    env = amp * math.exp(-8.0 * dt)
    return env * math.sin(61.0 * dt), env * math.cos(47.0 * dt)

# ---------- Image & Camera Helpers ----------
def load_rgba(name): return np.array(Image.open(PARTS / f"{name}.png").convert("RGBA"))
def load_rgb(name): return np.array(Image.open(PARTS / f"{name}.png").convert("RGB"))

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

def draw_shadow(canvas, cx, cy, rx, ry, opacity=0.42):
    ov = canvas.copy()
    cv2.ellipse(ov, (int(cx), int(cy)), (int(rx), int(ry)), 0, 0, 360, (12, 9, 7), -1)
    cv2.addWeighted(ov, opacity, canvas, 1.0 - opacity, 0, canvas)

# ---------- Living Card #10 Kratos Puppet ----------
def draw_kratos(canvas, P, cx, cy, sc=1.0, expr="grim", t=0.0, speaking=False,
                armL=0.0, armR=0.0, blades=False, head_ang=0.0, pop=1.0, seed=1.3):
    s = sc * pop
    br = 1.0 + 0.009 * math.sin(2.3 * t)
    s_x, s_y = s * br, s * (2.0 - br)
    bob = 3.5 * s * math.sin(2.3 * t)
    # Speaking vs idle head nod (Finn spec!)
    nod = (1.5 * math.sin(7.0 * t) + 1.2 * math.sin(11.3 * t)) if speaking else (1.4 * math.sin(2.1 * t))
    # Seeded natural blink every 3.2s for 0.14s (only on calm/grim face)
    blinking = (expr == "grim") and (((t + seed) % 3.2) < 0.14)
    h_key = "kratos_head_blink" if blinking else f"kratos_head_{expr}"

    draw_shadow(canvas, cx, cy + 165 * s, 95 * s, 16 * s)
    shL_x, shL_y = cx - 92 * s_x, cy - 102 * s_y + bob
    shR_x, shR_y = cx + 92 * s_x, cy - 102 * s_y + bob
    aL = P["kratos_arm_L_blade"] if blades else P["kratos_arm_L"]
    aR = P["kratos_arm_R_blade"] if blades else P["kratos_arm_R"]
    paste(canvas, aR, shR_x, shR_y, sx=s, ang=armR, piv=(0.556, 0.275))
    paste(canvas, aL, shL_x, shL_y, sx=s, ang=armL, piv=(0.444, 0.275))
    paste(canvas, P["kratos_torso"], cx, cy + bob, sx=s_x, sy=s_y, piv=(0.5, 0.5))
    paste(canvas, P[h_key], cx, cy - 134 * s_y + bob, sx=s * 1.04, sy=s * 1.04, ang=head_ang + nod, piv=(0.5, 0.85))
    return canvas

# ---------- World-Integrated Handmade Paper Graphics (Finn Spec) ----------
def draw_place_card(frame, label, title, dt):
    if dt <= 0: return frame
    sc = pop_ease(dt, 0.32)
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    x0, y0 = 46, 40
    cw, ch = int(340 * sc), int(92 * sc)
    if cw < 20 or ch < 15: return frame
    # Paper card shadow + cream parchment card + charcoal border
    d.rounded_rectangle([x0 + 5, y0 + 7, x0 + cw + 5, y0 + ch + 7], radius=12, fill=(10, 8, 6, 145))
    d.rounded_rectangle([x0, y0, x0 + cw, y0 + ch], radius=12, fill=(240, 230, 210, 248), outline=(28, 23, 20, 255), width=4)
    # Red map pin dot
    d.ellipse([x0 + 18, y0 + 24, x0 + 42, y0 + 48], fill=(184, 44, 38, 255), outline=(28, 23, 20, 255), width=3)
    d.text((x0 + 54, y0 + 16), label, font=F_SUB, fill=(105, 92, 80, 255))
    n_ch = int(max(0, (dt - 0.08) * 32))
    d.text((x0 + 54, y0 + 42), title[:n_ch], font=F_H2, fill=(28, 23, 20, 255))
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

def draw_pointer_tag(frame, tx, ty, lx, ly, text, dt, pill_col=(240, 230, 210), txt_col=(28, 23, 20)):
    if dt <= 0: return frame
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    lp = ease_out_cubic(dt / 0.18)
    ex = int(tx + (lx - tx) * lp)
    ey = int(ty + (ly - ty) * lp)
    # Ink dot & pointer line
    d.line([(tx, ty), (ex, ey)], fill=(28, 23, 20, 255), width=7)
    d.line([(tx, ty), (ex, ey)], fill=(240, 230, 210, 255), width=3)
    d.ellipse([tx - 7, ty - 7, tx + 7, ty + 7], fill=(184, 44, 38, 255), outline=(28, 23, 20, 255), width=3)
    if dt > 0.14:
        sc = pop_ease(dt - 0.14, 0.25)
        tb = d.textbbox((0, 0), text, font=F_TAG)
        pw, ph = int((tb[2] - tb[0] + 44) * sc), int((tb[3] - tb[1] + 24) * sc)
        if pw > 10:
            px0, py0 = lx - pw // 2, ly - ph // 2
            d.rounded_rectangle([px0 + 4, py0 + 6, px0 + pw + 4, py0 + ph + 6], radius=10, fill=(10, 8, 6, 150))
            d.rounded_rectangle([px0, py0, px0 + pw, py0 + ph], radius=10, fill=pill_col + (250,), outline=(28, 23, 20, 255), width=4)
            d.text((px0 + 22, py0 + 10), text, font=F_TAG, fill=txt_col + (255,))
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

def draw_red_x(frame, cx, cy, sz, dt):
    if dt <= 0: return frame
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    p1 = ease_out_cubic(dt / 0.11)
    p2 = ease_out_cubic((dt - 0.12) / 0.11)
    x0, y0, x1, y1 = cx - sz, cy - sz, cx + sz, cy + sz
    if p1 > 0:
        ex, ey = int(x0 + (x1 - x0) * p1), int(y0 + (y1 - y0) * p1)
        d.line([(x0 + 5, y0 + 7), (ex + 5, ey + 7)], fill=(12, 8, 6, 150), width=26)
        d.line([(x0, y0), (ex, ey)], fill=(195, 36, 32, 255), width=22)
    if p2 > 0:
        ex, ey = int(x1 + (x0 - x1) * p2), int(y0 + (y1 - y0) * p2)
        d.line([(x1 + 5, y0 + 7), (ex + 5, ey + 7)], fill=(12, 8, 6, 150), width=26)
        d.line([(x1, y0), (ex, ey)], fill=(195, 36, 32, 255), width=22)
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

def draw_stamp(frame, text, cx, cy, dt, angle=-7):
    if dt <= 0: return frame
    p = ease_out_cubic(dt / 0.14)
    sc = (2.1 - 1.1 * p) * kick(dt - 0.14)
    alpha = clamp(dt / 0.06)
    tmp = Image.new("RGBA", (540, 150), (0, 0, 0, 0))
    d = ImageDraw.Draw(tmp)
    d.rounded_rectangle([12, 12, 528, 138], radius=14, fill=(242, 232, 214, 230), outline=(184, 34, 30, 255), width=9)
    d.rounded_rectangle([24, 24, 516, 126], radius=8, outline=(184, 34, 30, 255), width=3)
    tb = d.textbbox((0, 0), text, font=F_STAMP)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    d.text(((540 - tw) // 2, (150 - th) // 2 - 4), text, font=F_STAMP, fill=(184, 34, 30, 255))
    paste(frame, np.array(tmp), cx, cy, sx=sc, sy=sc, ang=angle, alpha=alpha)
    return frame

def draw_speech_bubble(frame, text, cx, cy, dt):
    if dt <= 0: return frame
    sc = pop_ease(dt, 0.28)
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    bw, bh = int(430 * sc), int(94 * sc)
    if bw < 30: return frame
    x0, y0 = cx - bw // 2, cy - bh // 2
    d.rounded_rectangle([x0 + 5, y0 + 7, x0 + bw + 5, y0 + bh + 7], radius=24, fill=(10, 8, 6, 145))
    d.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], radius=24, fill=(245, 238, 224, 252), outline=(28, 23, 20, 255), width=5)
    # Tail pointing down toward Kratos
    d.polygon([(cx - 18, y0 + bh - 2), (cx + 12, y0 + bh - 2), (cx - 26, y0 + bh + 32)], fill=(245, 238, 224, 252), outline=(28, 23, 20, 255))
    n_ch = int(max(0, (dt - 0.10) * 32))
    vis = text[:n_ch]
    tb = d.textbbox((0, 0), text, font=F_H2)
    tw = tb[2] - tb[0]
    d.text((cx - tw // 2, y0 + 28), vis, font=F_H2, fill=(28, 23, 20, 255))
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

def draw_puff(frame, cx, cy, dt):
    if dt <= 0 or dt > 0.48: return frame
    p = dt / 0.48
    fade = 1.0 - p
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    for ang, dist, rad in [(0, 40, 38), (65, 52, 32), (135, 48, 36), (210, 54, 30), (295, 46, 34)]:
        px = cx + math.cos(math.radians(ang)) * dist * p * 1.6
        py = cy + math.sin(math.radians(ang)) * dist * p * 1.6
        r = rad * (0.6 + 0.7 * p)
        d.ellipse([px - r, py - r, px + r, py + r], fill=(235, 226, 210, int(215 * fade)), outline=(28, 23, 20, int(180 * fade)), width=3)
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

# Embers & Sparks
_yy, _xx = np.mgrid[0:H, 0:W]
VIG = np.clip((((_xx - W/2)/(W/2))**2 + ((_yy - H/2)/(H/2))**2 - 0.46)/1.35, 0, 1).astype(np.float32)
rng = np.random.default_rng(10)
EX, EY = rng.uniform(0, W, 55), rng.uniform(0, H, 55)
EVX, EVY = rng.uniform(14, 48, 55), rng.uniform(-75, -22, 55)
ER, EPH = rng.uniform(1.4, 3.2, 55), rng.uniform(0, 6.28, 55)
SANG, SSPD = rng.uniform(0, 6.28, 65), rng.uniform(240, 860, 65)

def finish_frame(frame, t, embers=0.45):
    if embers > 0:
        ov = np.zeros_like(frame)
        for i in range(55):
            px = int((EX[i] + EVX[i] * t + 10 * math.sin(t * 2.1 + EPH[i])) % W)
            py = int((EY[i] + EVY[i] * t) % H)
            fl = 0.55 + 0.45 * math.sin(t * 7.0 + EPH[i])
            cv2.circle(ov, (px, py), int(ER[i]), (int(255 * fl), int(155 * fl + 40), int(45 * fl)), -1)
        gl = cv2.GaussianBlur(ov, (9, 9), 2.5)
        frame = np.clip(frame.astype(np.float32) + (ov + gl * 0.75) * embers, 0, 255)
    else:
        frame = frame.astype(np.float32)
    frame *= (1.0 - 0.28 * VIG[..., None])
    return np.clip(frame, 0, 255).astype(np.uint8)

def draw_sparks(frame, dt, cx=640, cy=350):
    if dt < 0 or dt > 1.0: return frame
    ov = np.zeros_like(frame)
    fade = max(0.0, 1.0 - dt / 0.95)
    for i in range(65):
        d = SSPD[i] * (dt ** 0.7)
        x1 = int(cx + math.cos(SANG[i]) * d)
        y1 = int(cy + math.sin(SANG[i]) * d + 125 * dt * dt)
        x2 = int(x1 - math.cos(SANG[i]) * 26 * fade)
        y2 = int(y1 - math.sin(SANG[i]) * 26 * fade)
        cv2.line(ov, (x1, y1), (x2, y2), (255, 205, 95), 2, cv2.LINE_AA)
    gl = cv2.GaussianBlur(ov, (11, 11), 3)
    return np.clip(frame.astype(np.float32) + (ov + gl * 0.9) * fade, 0, 255).astype(np.uint8)

# ---------- Transition Helpers (Finn Spec: Push Left + Chapter Splat) ----------
def apply_splat_wipe(frame_a, frame_b, p):
    """Organic paper-ink splat wipe (0.0 -> 0.5 expands over A; 0.5 -> 1.0 clears to reveal B)."""
    base = frame_a.copy() if p < 0.5 else frame_b.copy()
    q = ease_out_cubic(p * 2.0) if p < 0.5 else (1.0 - ease_out_cubic((p - 0.5) * 2.0))
    cx = int(W * 0.5 + (-110 * (1 - q) if p < 0.5 else 130 * (1 - q)))
    cy = H // 2
    r_main = int(860 * q)
    if r_main > 5:
        cv2.circle(base, (cx, cy), r_main, (30, 24, 20), -1)
        for k in range(12):
            ang = k * 2.39996  # golden angle!
            dx = int(math.cos(ang) * r_main * 0.95)
            dy = int(math.sin(ang) * r_main * 0.65)
            cv2.circle(base, (cx + dx, cy + dy), int(r_main * 0.24), (30, 24, 20), -1)
    return base

# ---------- Load All 35 Card #10 Parts ----------
def load_all():
    P = {}
    for k in ["bg_battle", "bg_ares", "bg_sky_fire", "kratos_eye_cu_1", "kratos_eye_cu_2"]:
        P[k] = load_rgb(k)
    for k in ["kratos_torso", "kratos_head_grim", "kratos_head_grit", "kratos_head_roar", "kratos_head_blink",
              "kratos_arm_L", "kratos_arm_R", "kratos_arm_L_blade", "kratos_arm_R_blade",
              "kratos_kneel_34", "kratos_ots", "kratos_back_walk",
              "spartan_soldier", "barbarian_soldier", "barbarian_king", "barbarian_king_sil", "war_hammer",
              "ares_body", "ares_jaw", "scroll_map", "spear", "spear_half_L", "spear_half_R",
              "spartan_helmet", "bronze_sword", "broken_sword_1", "broken_sword_2",
              "chain_whip", "cloud_L", "cloud_R"]:
        P[k] = load_rgba(k)
    return P

# ---------- 16 Directed Shots ----------
def render_shot(P, sid, lt, dur, t):
    u = clamp(lt / max(0.01, dur))

    # SHOT 01: Picture the hills of Greece at dusk (Diorama Wide + Place Card)
    if sid == "s01":
        fr = camP(P["bg_battle"], 1.00 + 0.08 * ease_in_out(u), 0.49 + 0.02 * u, 0.50)
        # Tiny Spartans breathing on left, barbarians on right
        for i, (sx, sy) in enumerate([(195, 565), (275, 578), (355, 562)]):
            paste(fr, P["spartan_soldier"], sx, sy + 2 * math.sin(t * 2.5 + i), sx=0.38)
        for i, (bx, by) in enumerate([(895, 568), (975, 558), (1055, 575), (1135, 562)]):
            paste(fr, P["barbarian_soldier"], bx, by + 2 * math.sin(t * 2.8 + i), sx=0.38)
        fr = finish_frame(fr, t, 0.45)
        fr = draw_place_card(fr, "PLACE:", "GREECE · DUSK", lt - 0.15)
        if t < 0.28:
            fr = (fr.astype(np.float32) * (t / 0.28)).astype(np.uint8)
        return fr

    # SHOT 02: 50 Spartans vs 500 Barbarians (Split-Panel + Roll-Up Counters + 10x Tag!)
    if sid == "s02":
        fr = camP(P["bg_battle"], 1.04 + 0.05 * u, 0.50, 0.52)
        # Split panel tint: warm bronze left vs dark crimson right + crisp ink divider
        fr[:, :640] = np.clip(fr[:, :640].astype(np.float32) * 0.95, 0, 255).astype(np.uint8)
        fr[:, 640:] = np.clip(fr[:, 640:].astype(np.float32) * np.array([1.08, 0.84, 0.80]), 0, 255).astype(np.uint8)
        # Left Spartans behind shield wall (spring in!)
        sp = spring_in(lt)
        for i, sx in enumerate([135, 295, 455]):
            paste(fr, P["spartan_soldier"], sx - (1 - sp) * 160, 495 + 4 * math.sin(t * 3 + i), sx=0.72)
        # Right Barbarian horde stomping (walk bob!)
        bp = spring_in(lt - 2.1) if lt > 2.1 else 0.0
        for i, (bx, by, sc) in enumerate([(790, 460, 0.62), (960, 480, 0.68), (1130, 465, 0.64), (875, 535, 0.72), (1050, 540, 0.74)]):
            bob = abs(math.sin(t * 7.5 + i)) * 10
            paste(fr, P["barbarian_soldier"], bx + (1 - bp) * 280, by - bob, sx=sc, ang=3.0 * math.sin(t * 7.5 + i))
        cv2.line(fr, (640, 0), (640, H), INK, 10)
        # Roll-up counters (50 on left, 500 on right when mentioned!)
        im = Image.fromarray(fr).convert("RGBA")
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        # Left card: 50 SPARTANS
        c1 = int(50 * ease_out_cubic(lt / 0.8))
        d.rounded_rectangle([185, 52, 455, 195], radius=16, fill=(242, 233, 216, 245), outline=INK + (255,), width=5)
        d.text((222, 68), "SPARTANS", font=F_TAG, fill=(95, 82, 70, 255))
        d.text((255, 102), f"{c1}", font=F_NUM, fill=INK + (255,))
        # Right card: 500 BARBARIANS (pops when "barbarian army" starts ~2.4s)
        if lt > 2.3:
            c2 = int(500 * ease_out_cubic((lt - 2.3) / 1.0))
            d.rounded_rectangle([815, 52, 1105, 195], radius=16, fill=(242, 233, 216, 245), outline=CRIMSON + (255,), width=5)
            d.text((855, 68), "BARBARIANS", font=F_TAG, fill=CRIMSON + (255,))
            d.text((868, 102), f"{c2}", font=F_NUM, fill=CRIMSON + (255,))
        fr = np.array(Image.alpha_composite(im, ov).convert("RGB"))
        if lt > 4.2:
            fr = draw_pointer_tag(fr, 960, 210, 960, 268, "10x LARGER", lt - 4.2, pill_col=CRIMSON, txt_col=CREAM)
        return finish_frame(fr, t, 0.45)

    # SHOT 03: At the front stands Kratos, Sparta's youngest captain (3/4 Hero + Pointer Tag + Blink!)
    if sid == "s03":
        fr = camP(P["bg_battle"], 1.06 + 0.08 * ease_in_out(u), 0.50, 0.50)
        # Background Spartans flanking him
        paste(fr, P["spartan_soldier"], 210, 515, sx=0.58)
        paste(fr, P["spartan_soldier"], 1070, 515, sx=0.58, flip=True)
        # Kratos enters on spring, points forward confidently, blinks naturally!
        kp = spring_in(lt)
        armR = -12.0 - 48.0 * ease_out_cubic((lt - 0.8) / 0.35)
        draw_kratos(fr, P, 640, 492 + (1 - kp) * 60, sc=1.15, expr="grim", t=t, speaking=False, armL=10.0, armR=armR)
        fr = finish_frame(fr, t, 0.50)
        fr = draw_pointer_tag(fr, 745, 340, 965, 220, "KRATOS · CAPTAIN", lt - 0.45)
        return fr

    # SHOT 04: He has never lost a battle. Tonight, that streak ends (Scroll Map + 3 Dings -> RED X + DEFEAT Stamp!)
    if sid == "s04":
        fr = camP(P["bg_battle"], 1.02 + 0.06 * u, 0.50, 0.50)
        fr = (fr.astype(np.float32) * 0.55).astype(np.uint8)
        sp = spring_in(lt)
        shx, shy = shake_xy(lt - 1.95, 16.0)
        paste(fr, P["scroll_map"], 640 + shx, 365 + (1 - sp) * 260 + shy, sx=1.12)
        # 3 green checkmarks popping in on "never lost a battle"
        im = Image.fromarray(fr).convert("RGBA")
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        for i, (cx, cy, t0) in enumerate([(385, 392, 0.30), (640, 365, 0.65), (898, 328, 1.00)]):
            if lt >= t0:
                p = pop_ease(lt - t0, 0.22)
                r = int(28 * p)
                d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(47, 165, 108, 255), outline=INK + (255,), width=4)
                d.line([(cx - 12, cy + 2), (cx - 2, cy + 12), (cx + 15, cy - 11)], fill=(255, 250, 240, 255), width=6)
        fr = np.array(Image.alpha_composite(im, ov).convert("RGB"))
        # "Tonight, that streak ends." -> Giant RED X + Slamming DEFEAT Stamp!
        fr = draw_red_x(fr, 640 + int(shx), 365 + int(shy), 175, lt - 1.55)
        fr = draw_stamp(fr, "DEFEAT", 640 + int(shx), 365 + int(shy), lt - 1.95, angle=-8)
        return finish_frame(fr, t, 0.35)

    # SHOT 05: The barbarians smash straight through the shield wall (Side Crash + Puffs + Shake!)
    if sid == "s05":
        shx, shy = shake_xy(lt - 0.55, 22.0)
        fr = camP(P["bg_battle"], 1.08 + 0.08 * u, 0.54 - 0.06 * u + shx / W, 0.52 + shy / H)
        hit = lt >= 0.55
        # Spartans on left get knocked flying at 0.55s!
        fly = ease_out_cubic((lt - 0.55) / 0.65) if hit else 0.0
        paste(fr, P["spartan_soldier"], 390 - fly * 280, 485 - math.sin(fly * math.pi) * 110, sx=0.82, ang=-fly * 68)
        paste(fr, P["spartan_soldier"], 520 - fly * 210, 515 - math.sin(fly * math.pi) * 75, sx=0.84, ang=-fly * 52)
        # Barbarians charging in from right!
        chg = ease_out_cubic(lt / 0.60)
        paste(fr, P["barbarian_soldier"], 1150 - chg * 440, 495 - abs(math.sin(t * 10)) * 12, sx=0.88, ang=-8)
        paste(fr, P["barbarian_soldier"], 1280 - chg * 400, 515 - abs(math.sin(t * 10 + 1)) * 12, sx=0.86, ang=-6)
        fr = draw_puff(fr, 575, 445, lt - 0.55)
        if 0.0 <= (lt - 0.55) < 0.05:
            fr = np.clip(fr.astype(np.float32) * 0.45 + 255 * 0.55, 0, 255).astype(np.uint8)
        return finish_frame(fr, t, 0.70)

    # SHOT 06: Spears snap. Men drop. (Prop Insert: Snapping Spear + Rolling Helmet!)
    if sid == "s06":
        shx, shy = shake_xy(lt - 0.35, 14.0)
        fr = camP(P["bg_battle"], 1.16 + 0.08 * u, 0.50 + shx / W, 0.60 + shy / H)
        fr = (fr.astype(np.float32) * 0.75).astype(np.uint8)
        snap = ease_out_cubic((lt - 0.35) / 0.45) if lt >= 0.35 else 0.0
        paste(fr, P["spear_half_L"], 525 - snap * 70, 315 + snap * 65, sx=1.25, ang=-10 - snap * 36)
        paste(fr, P["spear_half_R"], 785 + snap * 75, 315 + snap * 75, sx=1.25, ang=8 + snap * 42)
        fr = draw_puff(fr, 645, 315, lt - 0.35)
        # Rolling Spartan helmet drops in on "Men drop." (~0.95s)
        if lt >= 0.85:
            hp = ease_out_cubic((lt - 0.85) / 0.55)
            hx = 520 + hp * 210
            hy = 560 - abs(math.sin(hp * math.pi * 1.5)) * 110 * (1 - hp)
            paste(fr, P["spartan_helmet"], hx, hy, sx=0.92, ang=hp * 155)
            fr = draw_puff(fr, 610, 595, lt - 1.05)
        return finish_frame(fr, t, 0.65)

    # SHOT 07: Barbarian King stands over Kratos with anvil-sized hammer (Low-Angle Scale Contrast + Pointer Tag!)
    if sid == "s07":
        fr = camP(P["bg_battle"], 1.03 + 0.10 * ease_in_out(u), 0.52, 0.55 - 0.08 * u)
        kp = spring_in(lt)
        paste(fr, P["barbarian_king"], 835, 420 + (1 - kp) * 160 + 4 * math.sin(t * 2.2), sx=1.02 + 0.05 * u)
        # Tiny kneeling Kratos in bottom-left foreground for dramatic scale contrast
        paste(fr, P["kratos_kneel_34"], 255, 565, sx=0.68)
        fr = finish_frame(fr, t, 0.65)
        fr = draw_pointer_tag(fr, 675, 195, 385, 145, "ANVIL-SIZED HAMMER", lt - 2.65, pill_col=CRIMSON, txt_col=CREAM)
        return fr

    # SHOT 08: Kratos is on one knee. Sword in two pieces (3/4 Kneeling + Thrusting Spears + Broken Sword + Red X!)
    if sid == "s08":
        fr = camP(P["bg_battle"], 1.04 + 0.08 * u, 0.48 + 0.03 * u, 0.52)
        br = 1.0 + 0.014 * math.sin(t * 4.2)
        trem = 2.5 * math.sin(t * 46) if lt > 1.2 else 0.0
        paste(fr, P["kratos_kneel_34"], 365 + trem, 445, sx=1.05 + 0.04 * u, sy=(1.05 + 0.04 * u) * br)
        # Broken sword halves on ground
        paste(fr, P["broken_sword_1"], 535, 622, sx=0.85, ang=-8)
        paste(fr, P["broken_sword_2"], 705, 632, sx=0.85, ang=14)
        for st, sx_end, sy, sang in [(0.30, 810, 290, -10), (0.75, 760, 405, 2), (1.20, 825, 515, 12)]:
            if lt >= st:
                p = pop_ease(lt - st, 0.24)
                paste(fr, P["spear"], 1540 + (sx_end - 1540) * p, sy, sx=1.02, ang=sang, piv=(0.15, 0.5))
        fr = draw_red_x(fr, 615, 620, 56, lt - 1.85)
        return finish_frame(fr, t, 0.55)

    # SHOT 09: For the first time in his life, he looks up at the sky and begs (Extreme Eye Close-Up!)
    if sid == "s09":
        intense = lt >= 1.55
        img = P["kratos_eye_cu_2"] if intense else P["kratos_eye_cu_1"]
        shx, shy = shake_xy(lt - 1.55, 8.0) if intense else (0.0, 0.0)
        fr = camP(img, 1.02 + 0.14 * ease_out_cubic(u), 0.50 + shx / W, 0.50 - 0.04 * u + shy / H)
        return finish_frame(fr, t, 0.50)

    # SHOT 10: "Ares! Destroy my enemies, and my life is yours." (Hero Looking Up + Speech Bubble!)
    if sid == "s10":
        shx, shy = shake_xy(lt - 0.15, 7.0)
        fr = camP(P["bg_battle"], 1.12 + 0.10 * u, 0.50 + shx / W, 0.48 + shy / H)
        fr = (fr.astype(np.float32) * 0.72).astype(np.uint8)
        draw_kratos(fr, P, 560 + shx, 515 + shy, sc=1.18, expr="roar", t=t, speaking=True, armL=65.0, armR=-65.0, head_ang=-8.0)
        fr = finish_frame(fr, t, 0.80)
        fr = draw_speech_bubble(fr, "MY LIFE IS YOURS.", 885, 165, lt - 1.35)
        return fr

    # SHOT 11: The clouds split open (Cardboard Clouds Slide Apart + Fire Pillar + Lightning!)
    if sid == "s11":
        fr = camP(P["bg_sky_fire"], 1.02 + 0.08 * u, 0.50, 0.45 + 0.08 * u)
        sp = ease_out_cubic(lt / 0.85)
        paste(fr, P["cloud_L"], 360 - sp * 520, 210, sx=1.08)
        paste(fr, P["cloud_R"], 920 + sp * 520, 210, sx=1.08)
        if abs(lt - 0.35) < 0.08:
            fr = np.clip(fr.astype(np.float32) * 0.45 + 255 * 0.55, 0, 255).astype(np.uint8)
        return finish_frame(fr, t, 0.90)

    # SHOT 12: Ares, the God of War, steps down from the fire (OTS Scale Contrast + Speaking Jaw + Place Card!)
    if sid == "s12":
        shx, shy = shake_xy(lt, 10.0)
        fr = camP(P["bg_ares"], 1.03 + 0.08 * u, 0.50 + shx / W, 0.50 + shy / H)
        rise = ease_out_cubic(lt / 0.85)
        ares_s = 0.96 + 0.05 * u
        ax, ay = 890, 695 - rise * 280 + 5 * math.sin(t * 2.2)
        paste(fr, P["ares_body"], ax, ay, sx=ares_s)
        jaw = 22.0 * abs(math.sin((lt - 0.6) * 9.5)) + 5.0 if lt > 0.6 else 0.0
        paste(fr, P["ares_jaw"], ax, ay - 124 * ares_s + jaw, sx=ares_s, piv=(0.5, 0.10))
        paste(fr, P["kratos_ots"], 175 - 22 * u, 545 + 10 * u, sx=0.95 + 0.07 * u, piv=(0.45, 0.55))
        fr = finish_frame(fr, t, 0.85)
        fr = draw_place_card(fr, "GOD OF WAR:", "ARES", lt - 0.35)
        return fr

    # SHOT 13: He doesn't hand Kratos a sword (Bronze Sword Springs In -> Giant RED X -> Paper Poof!)
    if sid == "s13":
        fr = camP(P["bg_ares"], 1.08 + 0.05 * u, 0.50, 0.50)
        fr = (fr.astype(np.float32) * 0.55).astype(np.uint8)
        if lt < 1.35:
            sp = spring_in(lt)
            paste(fr, P["bronze_sword"], 640, 360 + (1 - sp) * 240, sx=1.35 * kick(lt - 0.72), ang=-12)
        fr = draw_red_x(fr, 640, 360, 145, lt - 0.72) if lt < 1.38 else fr
        fr = draw_puff(fr, 640, 360, lt - 1.32)
        return finish_frame(fr, t, 0.50)

    # SHOT 14: He burns two chained blades straight into his forearms (Low-Angle Chain Clamp + Roar + Blades Ignite!)
    if sid == "s14":
        clamp_t, roar_t = 0.72, 1.48
        dt_c, dt_r = lt - clamp_t, lt - roar_t
        shx, shy = shake_xy(dt_r if dt_r >= 0 else dt_c, 18.0 if dt_r >= 0 else 12.0)
        fr = camP(P["bg_battle"], 1.12 + 0.10 * u, 0.50 + shx / W, 0.50 + shy / H)
        fr = (fr.astype(np.float32) * 0.75).astype(np.uint8)
        if lt < clamp_t:
            expr, aL, aR, bl, pop = "grit", 8.0, -8.0, False, 1.0
        elif lt < roar_t:
            p = ease_out_cubic(dt_c / 0.25)
            expr, aL, aR, bl, pop = "grit", 8 - 20 * p, -8 + 20 * p, False, kick(dt_c)
        else:
            p = pop_ease(dt_r, 0.28)
            expr, aL, aR, bl, pop = "roar", -12 + 82 * p, 12 - 82 * p, True, kick(dt_r)
        draw_kratos(fr, P, 640 + shx, 475 + shy, sc=1.22 + 0.06 * u, expr=expr, t=t, armL=aL, armR=aR, blades=bl, pop=pop)
        if lt >= 0.35:
            cp = ease_out_cubic((lt - 0.35) / 0.35)
            cy_c = 470 if lt < roar_t else 390
            paste(fr, P["chain_whip"], -260 + 700 * cp, cy_c + shy, sx=0.92, ang=10, piv=(0.95, 0.5))
            paste(fr, P["chain_whip"], 1540 - 700 * cp, cy_c + shy, sx=0.92, ang=-10, piv=(0.05, 0.5), flip=True)
        fr = finish_frame(fr, t, 0.90)
        fr = draw_sparks(fr, dt_r)
        if 0.0 <= dt_r < 0.068:
            fr = np.clip(fr.astype(np.float32) * 0.38 + 255 * 0.62, 0, 255).astype(np.uint8)
        fr = draw_stamp(fr, "BLADES OF CHAOS", 640, 610, dt_r - 0.15, angle=-2)
        return fr

    # SHOT 15: The barbarian king never finishes his swing (Silhouette Slash + Dropped Hammer!)
    if sid == "s15":
        slash_t = 0.72
        dt_s = lt - slash_t
        shx, shy = shake_xy(dt_s, 20.0)
        fr = camP(P["bg_ares"], 1.10 - 0.06 * u, 0.50 + shx / W, 0.50 + shy / H)
        paste(fr, P["barbarian_king_sil"], 690 + shx, 420 + shy, sx=1.02)
        # War hammer falls from his hand after slash!
        drop = ease_out_cubic(dt_s / 0.55) if dt_s >= 0 else 0.0
        paste(fr, P["war_hammer"], 430 - drop * 60, 215 + drop * 390, sx=0.95, ang=-22 - drop * 95)
        # Glowing fiery crescent slash sweeps across at 0.72s!
        if -0.08 <= dt_s <= 0.45:
            ov = np.zeros_like(fr)
            p = clamp((dt_s + 0.08) / 0.22)
            fade = 1.0 - clamp((dt_s - 0.12) / 0.33)
            pts = [(int(640 + math.cos(math.radians(-155 + (k/30.0)*140))*500), int(460 + math.sin(math.radians(-155 + (k/30.0)*140))*280)) for k in range(31) if (k/30.0) <= p]
            if len(pts) >= 2:
                arr = np.array(pts, dtype=np.int32)
                cv2.polylines(ov, [arr], False, (255, 95, 22), 26, cv2.LINE_AA)
                cv2.polylines(ov, [arr], False, (255, 232, 145), 10, cv2.LINE_AA)
                gl = cv2.GaussianBlur(ov, (31, 31), 10)
                fr = np.clip(fr.astype(np.float32) + (ov + gl) * fade, 0, 255).astype(np.uint8)
        fr = draw_sparks(fr, dt_s, 640, 340)
        if 0.0 <= dt_s < 0.068:
            fr = np.clip(fr.astype(np.float32) * 0.35 + 255 * 0.65, 0, 255).astype(np.uint8)
        return finish_frame(fr, t, 0.70)

    # SHOT 16: Kratos walks away alive... (Plain, quiet slow walk-off — R11!)
    fr = camP(P["bg_battle"], 1.12 - 0.10 * ease_in_out(u), 0.50, 0.50)
    fr = (fr.astype(np.float32) * (0.82 - 0.18 * u)).astype(np.uint8)
    # Slow distant walk away (bob + scale shrink)
    wbob = abs(math.sin(t * 4.5)) * 7.0
    wrock = 2.5 * math.sin(t * 4.5)
    sc = 0.92 - 0.24 * ease_in_out(u)
    draw_shadow(fr, 640, 585 - 35 * u, 80 * sc, 14 * sc)
    paste(fr, P["kratos_back_walk"], 640, 455 - 30 * u - wbob, sx=sc, ang=wrock)
    fr = finish_frame(fr, t, 0.45)
    if lt > dur - 1.15:
        fr = (fr.astype(np.float32) * clamp((dur - lt) / 1.15)).astype(np.uint8)
    return fr

# ---------- Unified Timeline with Transitions (Push Left + Paper Splat) ----------
def build_timeline(beats, total_dur):
    tl = []
    for i, b in enumerate(beats):
        t0 = 0.0 if i == 0 else max(0.0, b["start"] - 0.08)
        t1 = total_dur if i == len(beats) - 1 else max(t0 + 0.5, beats[i + 1]["start"] - 0.08)
        trans = "push" if b["id"] in ("s02", "s04") else ("splat" if b["id"] == "s11" else "cut")
        tl.append({"id": b["id"], "t0": t0, "t1": t1, "dur": t1 - t0, "trans": trans})
    return tl

def frame_at(P, tl, t):
    idx = len(tl) - 1
    for i, s in enumerate(tl):
        if t < s["t1"]:
            idx = i
            break
    cur = tl[idx]
    lt = t - cur["t0"]
    fr = render_shot(P, cur["id"], lt, cur["dur"], t)
    # Apply transition at start of shot
    if idx > 0 and cur["trans"] == "push" and lt < 0.24:
        prev = tl[idx - 1]
        fr_prev = render_shot(P, prev["id"], prev["dur"], prev["dur"], t)
        p = ease_in_out(lt / 0.24)
        shift = int(round(W * p))
        out = np.zeros_like(fr)
        if shift < W: out[:, :W - shift] = fr_prev[:, shift:]
        if shift > 0: out[:, W - shift:] = fr[:, :shift]
        return out
    if idx > 0 and cur["trans"] == "splat" and lt < 0.30:
        prev = tl[idx - 1]
        fr_prev = render_shot(P, prev["id"], prev["dur"], prev["dur"], t)
        return apply_splat_wipe(fr_prev, fr, lt / 0.30)
    return fr

# ---------- Broadcast Audio Mix using Real Mixkit sound-pack/ ----------
def load_audio_mono(path, sr=24000):
    cmd = ["ffmpeg", "-i", str(path), "-f", "f32le", "-acodec", "pcm_f32le", "-ac", "1", "-ar", str(sr), "-v", "error", "-"]
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.float32).copy()

def build_broadcast_audio(tl, total_dur):
    import soundfile as sf
    sr = 24000
    vo, _ = sf.read(str(AUDIO / "vo.wav"))
    if vo.ndim > 1: vo = vo.mean(axis=1)
    n = int(round(total_dur * sr))
    vo = np.pad(vo, (0, max(0, n - len(vo))))[:n].astype(np.float32)
    vo = vo / (np.max(np.abs(vo)) + 1e-6) * 0.88

    # Load real Mixkit music beds: epic drums (shots 1-15) -> quiet sad piano (shot 16!)
    m_battle = load_audio_mono(SOUND_PACK / "music/tension-epical-drums.mp3", sr)
    m_sad = load_audio_mono(SOUND_PACK / "music/sad-piano-silent-descent.mp3", sr)
    if len(m_battle) < n: m_battle = np.tile(m_battle, int(math.ceil(n / len(m_battle))))
    if len(m_sad) < n: m_sad = np.tile(m_sad, int(math.ceil(n / len(m_sad))))
    m_battle, m_sad = m_battle[:n], m_sad[:n]

    # Crossfade music at shot 16 (t_s16)
    t_s16 = [s["t0"] for s in tl if s["id"] == "s16"][0]
    t_arr = np.arange(n, dtype=np.float32) / sr
    cf = np.clip((t_arr - (t_s16 - 0.6)) / 1.8, 0.0, 1.0)
    music = m_battle * (1.0 - cf) * 0.24 + m_sad * cf * 0.28

    # Smooth ducking envelope under voice (voice sits 15+ dB over music!)
    env = np.abs(vo)
    win = int(0.18 * sr)
    env_sm = np.convolve(env, np.ones(win, dtype=np.float32) / win, mode="same")
    duck = np.where(env_sm > 0.025, 0.34, 0.95).astype(np.float32)
    duck = np.convolve(duck, np.ones(int(0.25 * sr), dtype=np.float32) / int(0.25 * sr), mode="same")
    fade_io = np.minimum(1.0, t_arr / 0.6) * np.minimum(1.0, (total_dur - t_arr) / 1.2)
    music = music * duck * fade_io

    # Real Mixkit SFX peak-aligned to events!
    sfx_buf = np.zeros(n, dtype=np.float32)
    sfx_cache = {}
    def place_sfx(fname, t0, gain=0.45):
        if fname not in sfx_cache:
            a = load_audio_mono(SOUND_PACK / "sfx" / fname, sr)
            a = a / (np.max(np.abs(a)) + 1e-6)
            sfx_cache[fname] = a
        clip = sfx_cache[fname]
        i0 = max(0, int(round(t0 * sr)))
        ln = min(len(clip), n - i0)
        if ln > 0:
            sfx_buf[i0:i0 + ln] += clip[:ln] * gain

    by_id = {s["id"]: s["t0"] for s in tl}
    place_sfx("pop-explainer.mp3", by_id["s01"] + 0.15, 0.30)
    place_sfx("whoosh-transition.mp3", by_id["s02"] - 0.02, 0.36)
    place_sfx("pop-explainer.mp3", by_id["s02"] + 2.30, 0.28)
    place_sfx("pop-explainer.mp3", by_id["s02"] + 4.20, 0.32)
    place_sfx("pop-explainer.mp3", by_id["s03"] + 0.45, 0.30)
    place_sfx("whoosh-transition.mp3", by_id["s04"] - 0.02, 0.35)
    place_sfx("correct-ding.mp3", by_id["s04"] + 0.30, 0.26)
    place_sfx("correct-ding.mp3", by_id["s04"] + 0.65, 0.26)
    place_sfx("correct-ding.mp3", by_id["s04"] + 1.00, 0.26)
    place_sfx("knife-fast-hit.mp3", by_id["s04"] + 1.55, 0.42)
    place_sfx("stamp-thud.mp3", by_id["s04"] + 1.95, 0.55)
    place_sfx("impact-big.mp3", by_id["s05"] + 0.55, 0.55)
    place_sfx("wood-hard-hit.mp3", by_id["s06"] + 0.35, 0.50)
    place_sfx("metal-plate-drop.mp3", by_id["s06"] + 1.05, 0.42)
    place_sfx("boom-epic-afar.mp3", by_id["s07"] + 0.10, 0.48)
    place_sfx("pop-explainer.mp3", by_id["s07"] + 2.65, 0.28)
    for dt in [0.30, 0.75, 1.20]:
        place_sfx("whoosh-fast.mp3", by_id["s08"] + dt, 0.34)
    place_sfx("knife-fast-hit.mp3", by_id["s08"] + 1.85, 0.36)
    place_sfx("thunder-rumble.mp3", by_id["s10"] + 0.20, 0.38)
    place_sfx("impact-whoosh-deep.mp3", by_id["s11"] - 0.02, 0.50)
    place_sfx("boom-epic-afar.mp3", by_id["s12"] + 0.05, 0.58)
    place_sfx("pop-explainer.mp3", by_id["s13"] + 0.05, 0.26)
    place_sfx("knife-fast-hit.mp3", by_id["s13"] + 0.72, 0.42)
    place_sfx("whoosh-fast.mp3", by_id["s14"] + 0.35, 0.40)
    place_sfx("gear-metal-lock.mp3", by_id["s14"] + 0.72, 0.55)
    place_sfx("boom-explosion-hit.mp3", by_id["s14"] + 1.48, 0.65)
    place_sfx("knife-fast-hit.mp3", by_id["s15"] + 0.72, 0.60)
    place_sfx("metal-tool-drop.mp3", by_id["s15"] + 1.15, 0.42)
    place_sfx("campfire-crackles.mp3", by_id["s16"] + 0.0, 0.22)

    raw_mix = np.tanh((vo + music + sfx_buf) * 1.02) * 0.94
    raw_wav = AUDIO / "mix_raw.wav"
    norm_wav = AUDIO / "mix_master.wav"
    sf.write(str(raw_wav), raw_mix.astype(np.float32), sr)
    # Loudnorm master to -14 LUFS, true peak -1 dB (Finn spec!)
    subprocess.run([
        "ffmpeg", "-y", "-i", str(raw_wav),
        "-af", "loudnorm=I=-14:TP=-1.0:LRA=11",
        "-ar", "48000", "-ac", "2", str(norm_wav)
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return norm_wav

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["qa", "render"], required=True)
    args = ap.parse_args()

    with open(AUDIO / "beats.json") as f:
        data = json.load(f)
    total_dur = data["total_dur"]
    tl = build_timeline(data["beats"], total_dur)
    P = load_all()

    if args.mode == "qa":
        # 2-second QA contact sheet across the full 56s pilot!
        times = [t for t in range(1, int(total_dur), 2)][:28]
        tiles = []
        for ts in times:
            fr = cv2.resize(frame_at(P, tl, float(ts)), (320, 180))
            cv2.putText(fr, f"{ts}s", (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.65, (255, 240, 190), 2, cv2.LINE_AA)
            tiles.append(fr)
        while len(tiles) < 28:
            tiles.append(np.zeros((180, 320, 3), dtype=np.uint8))
        rows = [np.hstack(tiles[r*4:(r+1)*4]) for r in range(7)]
        Image.fromarray(np.vstack(rows)).save(OUT / "qa_contact_sheet.jpg", quality=91)
        print("Saved 2s QA contact sheet ->", OUT / "qa_contact_sheet.jpg")
        return

    master_wav = build_broadcast_audio(tl, total_dur)
    out_mp4 = OUT / "kratos_pilot_55s.mp4"
    total_frames = int(round(total_dur * FPS))
    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-", "-i", str(master_wav),
        "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", str(out_mp4)
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
    for fi in range(total_frames):
        proc.stdin.write(frame_at(P, tl, fi / FPS).tobytes())
    proc.stdin.close()
    ret = proc.wait()
    print(f"Rendered {out_mp4} ({total_dur:.2f}s, exit={ret})")

if __name__ == "__main__":
    main()
