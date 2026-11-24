#!/usr/bin/env python3
"""
4-Angle Acting Engine for Style 2 Sub-Variations (2A Anime-Cartoon, 2B Chunky Heavy-Ink, 2C Expressive TV-Cartoon):
  Shot 1 (0.00-2.45s): 3/4-View Kneeling Kratos surrounded by thrusting spears
  Shot 2 (2.45-4.15s): Extreme Close-Up on Kratos's eyes/brow/scar -> snapping to intense fury
  Shot 3 (4.15-7.60s): Over-the-Shoulder (OTS) foreground Kratos looking UP at colossal rising speaking Ares
  Shot 4 (7.60-12.10s): Low-Angle Heroic Front -> chains whip & clamp -> arms throw wide, roar + Blades of Chaos ignite!
"""
import argparse, json, math, subprocess
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles")
V2 = ROOT / "v2"
AUDIO_DIR = ROOT / "audio"
OUT_DIR = V2 / "out"
OUT_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1280, 720
FPS = 30
FONT_PATH = "/System/Library/Fonts/Supplemental/Copperplate.ttc"
FONT_BIG = ImageFont.truetype(FONT_PATH, 56)
FONT_SUB = ImageFont.truetype(FONT_PATH, 24)
FONT_TAG = ImageFont.truetype(FONT_PATH, 20)

def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease_out_cubic(t): t = clamp(t); return 1.0 - (1.0 - t) ** 3
def ease_out_back(t, s=1.45): t = clamp(t); return 1.0 + (s + 1.0) * ((t - 1.0) ** 3) + s * ((t - 1.0) ** 2)

def load_rgba(p): return np.array(Image.open(p).convert("RGBA"))
def load_rgb(p): return np.array(Image.open(p).convert("RGB"))

def crop_zoom(img_rgb, scale=1.0, cx=0.5, cy=0.5):
    ih, iw = img_rgb.shape[:2]
    cw, ch = iw / scale, ih / scale
    if cw / ch > W / H: cw = ch * (W / H)
    else: ch = cw * (H / W)
    x0 = clamp(cx * iw - cw / 2.0, 0, iw - cw)
    y0 = clamp(cy * ih - ch / 2.0, 0, ih - ch)
    M = np.array([[W / cw, 0, -x0 * (W / cw)], [0, H / ch, -y0 * (H / ch)]], dtype=np.float32)
    return cv2.warpAffine(img_rgb, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

def paste_part(canvas, rgba, x, y, scale_x=1.0, scale_y=None, angle_deg=0.0, pivot=(0.5, 0.5), flip_x=False, opacity=1.0):
    if opacity <= 0.01: return canvas
    if scale_y is None: scale_y = scale_x
    src = cv2.flip(rgba, 1) if flip_x else rgba
    sh, sw = src.shape[:2]
    nw, nh = max(2, int(round(sw * abs(scale_x)))), max(2, int(round(sh * abs(scale_y))))
    part = cv2.resize(src, (nw, nh), interpolation=cv2.INTER_LINEAR)
    px, py = pivot[0] * nw, pivot[1] * nh
    if abs(angle_deg) > 0.05:
        rad = math.radians(angle_deg)
        c, s = abs(math.cos(rad)), abs(math.sin(rad))
        rw, rh = int(math.ceil(nw * c + nh * s)) + 4, int(math.ceil(nw * s + nh * c)) + 4
        M = cv2.getRotationMatrix2D((nw / 2.0, nh / 2.0), -angle_deg, 1.0)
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
    a = (part[fy0:fy1, fx0:fx1, 3:4].astype(np.float32) / 255.0) * opacity
    fg = part[fy0:fy1, fx0:fx1, :3].astype(np.float32)
    roi = canvas[by0:by1, bx0:bx1].astype(np.float32)
    canvas[by0:by1, bx0:bx1] = np.clip(roi * (1.0 - a) + fg * a, 0, 255).astype(np.uint8)
    return canvas

def draw_hero_rig(canvas, P, cx, cy, scale=1.0, expr="grit", breath_t=0.0,
                  arm_L_ang=0.0, arm_R_ang=0.0, show_blades=False, pop=1.0):
    s = scale * pop
    s_x = s * (1.0 + 0.012 * math.sin(breath_t * 3.2))
    s_y = s * (1.0 - 0.012 * math.sin(breath_t * 3.2))
    bob = 4.0 * s * math.sin(breath_t * 3.2)
    shL_x, shL_y = cx - 128 * s_x, cy - 135 * s_y + bob
    shR_x, shR_y = cx + 128 * s_x, cy - 135 * s_y + bob
    armL = P["kratos_arm_L_blade"] if show_blades else P["kratos_arm_L"]
    armR = P["kratos_arm_R_blade"] if show_blades else P["kratos_arm_R"]
    paste_part(canvas, armR, shR_x, shR_y, scale_x=s, angle_deg=arm_R_ang, pivot=(0.364, 0.273))
    paste_part(canvas, armL, shL_x, shL_y, scale_x=s, angle_deg=arm_L_ang, pivot=(0.636, 0.273))
    paste_part(canvas, P["kratos_torso"], cx, cy + bob, scale_x=s_x, scale_y=s_y, pivot=(0.5, 0.5))
    paste_part(canvas, P[f"kratos_head_{expr}"], cx, cy - 180 * s_y + bob, scale_x=s * 1.08, scale_y=s * 1.08, pivot=(0.5, 0.88))
    return canvas

_yy, _xx = np.mgrid[0:H, 0:W]
VIG = np.clip((((_xx - W/2)/(W/2))**2 + ((_yy - H/2)/(H/2))**2 - 0.42)/1.35, 0, 1).astype(np.float32)
rng = np.random.default_rng(19)
N_EMB = 60
EX, EY = rng.uniform(0, W, N_EMB), rng.uniform(0, H, N_EMB)
EVX, EVY = rng.uniform(15, 55, N_EMB), rng.uniform(-85, -25, N_EMB)
ER, EPH = rng.uniform(1.5, 3.6, N_EMB), rng.uniform(0, 6.28, N_EMB)
N_SPK = 65
SANG, SSPD = rng.uniform(0, 6.28, N_SPK), rng.uniform(240, 880, N_SPK)

def draw_embers(frame, t, intensity=0.85):
    ov = np.zeros_like(frame)
    for i in range(N_EMB):
        px = int((EX[i] + EVX[i] * t + 12 * math.sin(t * 2.2 + EPH[i])) % W)
        py = int((EY[i] + EVY[i] * t) % H)
        fl = 0.55 + 0.45 * math.sin(t * 7.0 + EPH[i])
        cv2.circle(ov, (px, py), int(ER[i]), (int(255 * fl), int(145 * fl + 40), int(35 * fl)), -1)
    gl = cv2.GaussianBlur(ov, (9, 9), 2.5)
    out = np.clip(frame.astype(np.float32) + (ov + gl * 0.8) * intensity, 0, 255)
    out *= (1.0 - 0.34 * VIG[..., None])
    return np.clip(out, 0, 255).astype(np.uint8)

def draw_sparks(frame, dt):
    if dt < 0 or dt > 1.1: return frame
    ov = np.zeros_like(frame)
    fade = max(0.0, 1.0 - dt / 1.05)
    cx, cy = W * 0.5, H * 0.48
    for i in range(N_SPK):
        d = SSPD[i] * (dt ** 0.7)
        x1 = int(cx + math.cos(SANG[i]) * d)
        y1 = int(cy + math.sin(SANG[i]) * d + 130 * dt * dt)
        x2 = int(x1 - math.cos(SANG[i]) * 26 * fade)
        y2 = int(y1 - math.sin(SANG[i]) * 26 * fade)
        cv2.line(ov, (x1, y1), (x2, y2), (255, 205, 95), 2, cv2.LINE_AA)
    gl = cv2.GaussianBlur(ov, (11, 11), 3)
    return np.clip(frame.astype(np.float32) + (ov + gl * 0.9) * fade, 0, 255).astype(np.uint8)

def draw_title(frame, title, sub, alpha, x=72, y=220, align="left"):
    if alpha <= 0.01: return frame
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    tb = d.textbbox((0, 0), title, font=FONT_BIG)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    sb = d.textbbox((0, 0), sub, font=FONT_SUB) if sub else (0, 0, 0, 0)
    sw = sb[2] - sb[0]
    if align == "center":
        x = (W - tw) // 2; sx = (W - sw) // 2
        half = int(max(tw, 240) * 0.5 * ease_out_cubic(alpha))
        rx0, rx1 = W // 2 - half, W // 2 + half
    else:
        sx = x + 2
        rx0, rx1 = x, x + int(max(tw, sw, 220) * ease_out_cubic(alpha))
    a_i = int(255 * alpha)
    d.text((x + 3, y + 4), title, font=FONT_BIG, fill=(0, 0, 0, int(215 * alpha)))
    d.text((x, y), title, font=FONT_BIG, fill=(248, 236, 206, a_i))
    ry = y + th + 14
    d.rectangle([rx0, ry, rx1, ry + 3], fill=(240, 170, 68, a_i))
    if sub:
        d.text((sx + 2, ry + 13), sub, font=FONT_SUB, fill=(0, 0, 0, int(205 * alpha)))
        d.text((sx, ry + 11), sub, font=FONT_SUB, fill=(235, 162, 72, int(240 * alpha)))
    return np.array(Image.alpha_composite(im, ov).convert("RGB"))

def render_frame(P, t, total_dur, label=""):
    T1_END = 2.45   # Shot 1: 3/4 Kneeling surrounded by spears
    T2_END = 4.15   # Shot 2: Extreme Close-Up on eyes/brow/scar
    T3_END = 7.60   # Shot 3: Over-the-Shoulder (OTS) looking UP at colossal speaking Ares
    CLAMP_T = 8.55  # Shot 4: Chains clamp -> roar + blades ignite!
    ROAR_T = 9.45

    # --- SHOT 1: 3/4-VIEW KNEELING & SURROUNDED ---
    if t < T1_END:
        u = t / T1_END
        frame = crop_zoom(P["bg_battle"], scale=1.04 + 0.08 * u, cx=0.48 + 0.03 * u, cy=0.52)
        # Breathing hunched kneeling Kratos on left
        breath = 1.0 + 0.015 * math.sin(t * 4.2)
        trem = 2.5 * math.sin(t * 46) if t > 1.4 else 0.0
        paste_part(frame, P["kratos_kneel_34"], 360 + trem, 440, scale_x=0.92 + 0.04 * u, scale_y=(0.92 + 0.04 * u) * breath)
        # 3 barbarian spears thrusting in from the right!
        for st, sx_end, sy, sang in [(0.45, 795, 290, -10), (0.95, 745, 405, 2), (1.45, 810, 515, 12)]:
            if t >= st:
                p = ease_out_back((t - st) / 0.24, s=1.35)
                sx = 1540 + (sx_end - 1540) * p
                paste_part(frame, P["spear"], sx, sy, scale_x=1.05, angle_deg=sang, pivot=(0.15, 0.5))
        frame = draw_embers(frame, t, 0.85)
        if t < 0.25:
            frame = (frame.astype(np.float32) * (t / 0.25)).astype(np.uint8)

    # --- SHOT 2: EXTREME CLOSE-UP ON EYES, BROW & SCAR ---
    elif t < T2_END:
        lt = t - T1_END
        u = lt / (T2_END - T1_END)
        # Snaps from tense -> intense glowing fury at lt=0.72s ("seconds from death")!
        intense = lt >= 0.72
        img_cu = P["kratos_eye_cu_2"] if intense else P["kratos_eye_cu_1"]
        shx = 7.0 * max(0.0, 1.0 - (lt - 0.72) / 0.30) * math.sin(lt * 95) if intense else 0.0
        shy = 5.0 * max(0.0, 1.0 - (lt - 0.72) / 0.30) * math.cos(lt * 88) if intense else 0.0
        sc = 1.02 + 0.14 * ease_out_cubic(u)
        frame = crop_zoom(img_cu, scale=sc, cx=0.50 + shx / W, cy=0.50 + shy / H)
        frame = draw_embers(frame, t, 0.95)
        if intense and (lt - 0.72) < 0.06:
            frame = np.clip(frame.astype(np.float32) * 0.55 + 255.0 * 0.45, 0, 255).astype(np.uint8)

    # --- SHOT 3: OVER-THE-SHOULDER (OTS) LOOKING UP AT COLOSSAL SPEAKING ARES ---
    elif t < T3_END:
        lt = t - T2_END
        u = lt / (T3_END - T2_END)
        rumble = 6.0 * max(0.0, 1.0 - lt / 1.1) * math.sin(lt * 55)
        frame = crop_zoom(P["bg_ares"], scale=1.03 + 0.08 * u, cx=0.50, cy=0.50 + rumble / H)
        # Colossal Ares rising right-center
        rise = ease_out_cubic(lt / 1.0)
        ares_s = 0.96 + 0.06 * u
        ares_x, ares_y = 890, 700 - rise * 285 + 6 * math.sin(t * 2.1)
        paste_part(frame, P["ares_body"], ares_x, ares_y, scale_x=ares_s, pivot=(0.5, 0.5))
        jaw_drop = 24.0 * abs(math.sin((lt - 1.1) * 9.5)) + 5.0 if 1.1 <= lt <= 3.1 else 0.0
        paste_part(frame, P["ares_jaw"], ares_x, ares_y - 124 * ares_s + jaw_drop, scale_x=ares_s, pivot=(0.5, 0.10))
        # Foreground OTS Kratos back-of-head & shoulder (moves faster for TRUE 2.5D parallax!)
        paste_part(frame, P["kratos_ots"], 175 - 24 * u, 545 + 10 * u, scale_x=0.92 + 0.08 * u, pivot=(0.45, 0.55))
        frame = draw_embers(frame, t, 1.05)
        ta = clamp((lt - 0.80) / 0.35) * clamp((T3_END - 0.20 - t) / 0.25)
        frame = draw_title(frame, "ARES", "GOD OF WAR", ta, x=64, y=95, align="left")

    # --- SHOT 4: LOW-ANGLE HEROIC CHAIN-CLAMP & ROARING BLADES ---
    else:
        lt = t - T3_END
        dt_clamp, dt_roar = t - CLAMP_T, t - ROAR_T
        shx, shy = 0.0, 0.0
        if 0.0 <= dt_clamp < 0.32:
            dec = 1.0 - dt_clamp / 0.32
            shx, shy = 12 * dec * math.sin(dt_clamp * 90), 9 * dec * math.cos(dt_clamp * 82)
        elif 0.06 <= dt_roar < 0.45:
            dec = 1.0 - (dt_roar - 0.06) / 0.39
            shx, shy = 18 * dec * math.sin(dt_roar * 95), 14 * dec * math.cos(dt_roar * 86)

        frame = crop_zoom(P["bg_battle"], scale=1.12 + 0.12 * ease_out_cubic(lt / 3.5), cx=0.50 + shx / W, cy=0.50 + shy / H)
        frame = (frame.astype(np.float32) * 0.65).astype(np.uint8)

        if t < CLAMP_T:
            expr, armL, armR, blades, pop = "grit", 6.0, -6.0, False, 1.0
        elif t < ROAR_T:
            p = ease_out_cubic(dt_clamp / 0.25)
            expr, armL, armR, blades = "grit", 6.0 - 22.0 * p, -6.0 + 22.0 * p, False
            pop = 1.0 + 0.06 * math.exp(-dt_clamp * 14.0)
        else:
            p = ease_out_back(dt_roar / 0.28, s=1.35)
            expr, armL, armR, blades = "roar", -16.0 + 78.0 * p, 16.0 - 78.0 * p, True
            pop = 1.0 + 0.08 * math.exp(-dt_roar * 12.0)

        draw_hero_rig(frame, P, W * 0.5 + shx, 495 + shy, scale=1.08 + 0.08 * ease_out_cubic(lt / 3.5),
                      expr=expr, breath_t=t, arm_L_ang=armL, arm_R_ang=armR, show_blades=blades, pop=pop)

        if t >= 8.15:
            cp = ease_out_cubic((t - 8.15) / 0.38)
            cy_c = 470 if t < ROAR_T else 400
            lx = -260 + (390 - (-260)) * cp
            rx = 1540 + (890 - 1540) * cp
            paste_part(frame, P["chain_whip"], lx, cy_c + shy, scale_x=0.95, angle_deg=10, pivot=(0.95, 0.5))
            paste_part(frame, P["chain_whip"], rx, cy_c + shy, scale_x=0.95, angle_deg=-10, pivot=(0.05, 0.5), flip_x=True)

        frame = draw_embers(frame, t, 1.15)
        frame = draw_sparks(frame, dt_roar)
        if 0.0 <= dt_roar < 0.068:
            frame = np.clip(frame.astype(np.float32) * 0.38 + 255.0 * 0.62, 0, 255).astype(np.uint8)
        elif 0.0 <= dt_clamp < 0.05:
            frame = np.clip(frame.astype(np.float32) * 0.65 + 255.0 * 0.35, 0, 255).astype(np.uint8)
        ta = clamp((dt_roar - 0.12) / 0.28) * clamp((total_dur - 0.45 - t) / 0.40)
        frame = draw_title(frame, "BLADES OF CHAOS", "", ta, y=H - 125, align="center")
        if t > total_dur - 0.55:
            frame = (frame.astype(np.float32) * clamp((total_dur - t) / 0.55)).astype(np.uint8)

    if label:
        im = Image.fromarray(frame).convert("RGBA")
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        tb = d.textbbox((0, 0), label, font=FONT_TAG)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        d.rounded_rectangle([W - tw - 36, 18, W - 16, 18 + th + 16], radius=6, fill=(10, 8, 12, 175))
        d.text((W - tw - 26, 24), label, font=FONT_TAG, fill=(240, 224, 190, 240))
        frame = np.array(Image.alpha_composite(im, ov).convert("RGB"))
    return frame

def load_variant(code):
    d = V2 / code
    P = {}
    for k in ["bg_battle", "bg_ares", "kratos_eye_cu_1", "kratos_eye_cu_2"]:
        P[k] = load_rgb(d / f"{k}.png")
    for k in ["kratos_kneel_34", "kratos_ots", "ares_body", "ares_jaw", "spear", "chain_whip",
              "kratos_torso", "kratos_head_grit", "kratos_head_roar",
              "kratos_arm_L", "kratos_arm_R", "kratos_arm_L_blade", "kratos_arm_R_blade"]:
        P[k] = load_rgba(d / f"{k}.png")
    return P

LABELS = {
    "s2a": "2A · ANIME-CARTOON (SLEEK)",
    "s2b": "2B · CHUNKY HEAVY-INK COMIC",
    "s2c": "2C · EXPRESSIVE TV-CARTOON",
}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--style", required=True, choices=["s2a", "s2b", "s2c", "proof"])
    args = ap.parse_args()
    with open(AUDIO_DIR / "timings.json") as f:
        total_dur = json.load(f)["total_dur"]

    if args.style == "proof":
        rows = []
        for code in ["s2a", "s2b", "s2c"]:
            P = load_variant(code)
            cols = [cv2.resize(render_frame(P, ts, total_dur, LABELS[code]), (400, 225)) for ts in [1.8, 3.4, 6.0, 10.0]]
            rows.append(np.hstack(cols))
        sheet = np.vstack(rows)
        Image.fromarray(sheet).save(OUT_DIR / "proof_style2_3x4.jpg", quality=92)
        print("Saved 3x4 proof ->", OUT_DIR / "proof_style2_3x4.jpg")
        return

    P = load_variant(args.style)
    out_mp4 = OUT_DIR / f"{args.style}_kratos.mp4"
    mix_wav = AUDIO_DIR / "mix.wav"
    total_frames = int(round(total_dur * FPS))
    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-", "-i", str(mix_wav),
        "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", str(out_mp4)
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
    for fi in range(total_frames):
        proc.stdin.write(render_frame(P, fi / FPS, total_dur, LABELS[args.style]).tobytes())
    proc.stdin.close()
    ret = proc.wait()
    print(f"Rendered {out_mp4} (exit={ret})")

if __name__ == "__main__":
    main()
