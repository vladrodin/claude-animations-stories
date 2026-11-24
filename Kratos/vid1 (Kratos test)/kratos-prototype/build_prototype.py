#!/usr/bin/env python3
"""
Kratos 'Mythic Ink & Ember' 2.5D Lore Prototype
Demonstrates upgraded KinoMakesSense-style 2.5D pipeline with an original graphic-novel art style.
"""
import json, math, os, subprocess
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-prototype")
ASSETS = ROOT / "assets"
OUT = ROOT / "out"
OUT.mkdir(parents=True, exist_ok=True)

W, H = 1280, 720
FPS = 30

# ---------- Easing & helpers ----------
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))

def ease_out_cubic(t):
    t = clamp(t)
    return 1.0 - (1.0 - t) ** 3

def ease_in_out(t):
    t = clamp(t)
    return t * t * (3.0 - 2.0 * t)

def load_rgb(path):
    im = Image.open(path).convert("RGB")
    return np.array(im)

def extract_green_cutout(path):
    """Extract clean RGBA cutout from green-screen character image with spill suppression."""
    bgr = cv2.imread(str(path), cv2.IMREAD_COLOR)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
    # Detect bright green background
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    # Green hue in OpenCV is ~35..88
    green_mask = (h >= 34) & (h <= 92) & (s >= 65) & (v >= 55)
    # Also compute green dominance for soft edges
    r_f, g_f, b_f = rgb[..., 0].astype(np.float32), rgb[..., 1].astype(np.float32), rgb[..., 2].astype(np.float32)
    g_dom = g_f - np.maximum(r_f, b_f)
    alpha = np.where(green_mask | (g_dom > 35), 0.0, 255.0).astype(np.float32)
    # Clean small specks & soften edge slightly
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    alpha_u8 = alpha.astype(np.uint8)
    alpha_u8 = cv2.morphologyEx(alpha_u8, cv2.MORPH_OPEN, k)
    alpha_u8 = cv2.erode(alpha_u8, k, iterations=1)
    alpha_u8 = cv2.GaussianBlur(alpha_u8, (3, 3), 0.8)
    # Spill suppression on edge pixels
    spill = g_f > np.maximum(r_f, b_f)
    rgb_clean = rgb.copy()
    rgb_clean[spill, 1] = np.minimum(g_f[spill], np.maximum(r_f[spill], b_f[spill])).astype(np.uint8)
    rgba = np.dstack([rgb_clean, alpha_u8])
    # Crop to tight bounding box of foreground
    ys, xs = np.where(alpha_u8 > 25)
    if len(xs) > 0:
        x0, x1 = max(0, xs.min() - 6), min(rgba.shape[1], xs.max() + 6)
        y0, y1 = max(0, ys.min() - 6), min(rgba.shape[0], ys.max() + 6)
        rgba = rgba[y0:y1, x0:x1]
    return rgba

def crop_zoom(img_rgb, scale=1.0, cx=0.5, cy=0.5, out_w=W, out_h=H):
    """Smooth subpixel-like pan/zoom crop of RGB image to (out_w, out_h)."""
    ih, iw = img_rgb.shape[:2]
    # Fit aspect ratio first
    target_ar = out_w / out_h
    cur_ar = iw / ih
    if cur_ar > target_ar:
        base_h = ih
        base_w = ih * target_ar
    else:
        base_w = iw
        base_h = iw / target_ar
    cw = base_w / scale
    ch = base_h / scale
    x0 = cx * iw - cw / 2.0
    y0 = cy * ih - ch / 2.0
    x0 = clamp(x0, 0, iw - cw)
    y0 = clamp(y0, 0, ih - ch)
    M = np.array([
        [out_w / cw, 0, -x0 * (out_w / cw)],
        [0, out_h / ch, -y0 * (out_h / ch)]
    ], dtype=np.float32)
    return cv2.warpAffine(img_rgb, M, (out_w, out_h), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

def alpha_blend(bg_rgb, fg_rgba, x, y, scale_x=1.0, scale_y=1.0, opacity=1.0):
    """Composite RGBA sprite onto RGB frame at center-bottom or center (x, y)."""
    fh, fw = fg_rgba.shape[:2]
    nw = max(1, int(round(fw * scale_x)))
    nh = max(1, int(round(fh * scale_y)))
    fg = cv2.resize(fg_rgba, (nw, nh), interpolation=cv2.INTER_LINEAR)
    x0 = int(round(x - nw / 2.0))
    y0 = int(round(y - nh / 2.0))
    x1, y1 = x0 + nw, y0 + nh
    bx0, by0 = max(0, x0), max(0, y0)
    bx1, by1 = min(bg_rgb.shape[1], x1), min(bg_rgb.shape[0], y1)
    if bx1 <= bx0 or by1 <= by0:
        return bg_rgb
    fx0, fy0 = bx0 - x0, by0 - y0
    fx1, fy1 = fx0 + (bx1 - bx0), fy0 + (by1 - by0)
    a = (fg[fy0:fy1, fx0:fx1, 3:4].astype(np.float32) / 255.0) * opacity
    fg_rgb = fg[fy0:fy1, fx0:fx1, :3].astype(np.float32)
    roi = bg_rgb[by0:by1, bx0:bx1].astype(np.float32)
    bg_rgb[by0:by1, bx0:bx1] = np.clip(roi * (1.0 - a) + fg_rgb * a, 0, 255).astype(np.uint8)
    return bg_rgb

def add_vignette_and_grade(frame, warm=0.0, cold=0.0, vig=0.45):
    f = frame.astype(np.float32)
    if warm > 0:
        f[..., 0] = np.clip(f[..., 0] * (1.0 + 0.14 * warm), 0, 255)
        f[..., 2] = np.clip(f[..., 2] * (1.0 - 0.10 * warm), 0, 255)
    if cold > 0:
        f[..., 2] = np.clip(f[..., 2] * (1.0 + 0.15 * cold), 0, 255)
        f[..., 0] = np.clip(f[..., 0] * (1.0 - 0.08 * cold), 0, 255)
    f *= (1.0 - vig * VIG_MASK[..., None])
    return np.clip(f, 0, 255).astype(np.uint8)

# Precompute vignette mask
_yy, _xx = np.mgrid[0:H, 0:W]
_dx = (_xx - W / 2.0) / (W / 2.0)
_dy = (_yy - H / 2.0) / (H / 2.0)
VIG_MASK = np.clip((_dx**2 + _dy**2 - 0.35) / 1.35, 0.0, 1.0).astype(np.float32)

# Deterministic ember / ash particle bank
rng = np.random.default_rng(42)
N_EMB = 85
EMB_X = rng.uniform(0, W, N_EMB)
EMB_Y = rng.uniform(0, H, N_EMB)
EMB_VX = rng.uniform(18, 65, N_EMB)
EMB_VY = rng.uniform(-95, -28, N_EMB)
EMB_R = rng.uniform(1.5, 4.2, N_EMB)
EMB_PH = rng.uniform(0, 2 * math.pi, N_EMB)

def draw_embers(frame, t, cold=False, intensity=1.0):
    overlay = np.zeros_like(frame)
    for i in range(N_EMB):
        px = int((EMB_X[i] + EMB_VX[i] * t + 14 * math.sin(t * 2.1 + EMB_PH[i])) % W)
        py = int((EMB_Y[i] + EMB_VY[i] * t) % H)
        r = max(1, int(EMB_R[i]))
        flick = 0.55 + 0.45 * math.sin(t * 7.5 + EMB_PH[i])
        if cold:
            col = (int(170 * flick), int(215 * flick), int(255 * flick))
        else:
            col = (int(255 * flick), int(125 * flick + 50), int(30 * flick))
        cv2.circle(overlay, (px, py), r, col, -1)
    glow = cv2.GaussianBlur(overlay, (9, 9), 2.5)
    out = np.clip(frame.astype(np.float32) + (overlay.astype(np.float32) + glow.astype(np.float32) * 0.85) * intensity, 0, 255)
    return out.astype(np.uint8)

# Burst sparks for climax impact
N_SPK = 75
SPK_ANG = rng.uniform(0, 2 * math.pi, N_SPK)
SPK_SPD = rng.uniform(220, 920, N_SPK)
SPK_LEN = rng.uniform(10, 34, N_SPK)

def draw_slash_and_sparks(frame, dt_impact):
    """Draw procedural glowing fiery crescent slash + burst sparks after impact."""
    if dt_impact < -0.15 or dt_impact > 1.3:
        return frame
    overlay = np.zeros_like(frame)
    # Fiery slash arc sweep (-0.10s to +0.28s)
    if -0.10 <= dt_impact <= 0.30:
        p = clamp((dt_impact + 0.10) / 0.25)
        fade = 1.0 - clamp((dt_impact - 0.08) / 0.22)
        pts = []
        for k in range(36):
            u = k / 35.0
            if u > p:
                break
            ang = math.radians(-145 + u * 165)
            rx = int(W * 0.52 + math.cos(ang) * 520)
            ry = int(H * 0.62 + math.sin(ang) * 320)
            pts.append((rx, ry))
        if len(pts) >= 2:
            arr = np.array(pts, dtype=np.int32)
            cv2.polylines(overlay, [arr], False, (255, 90, 20), 26, cv2.LINE_AA)
            cv2.polylines(overlay, [arr], False, (255, 225, 130), 10, cv2.LINE_AA)
            glow = cv2.GaussianBlur(overlay, (35, 35), 11)
            frame = np.clip(frame.astype(np.float32) + (overlay * 0.9 + glow * 1.1) * fade, 0, 255).astype(np.uint8)
    # Exploding sparks (0.0s to 1.2s)
    if 0.0 <= dt_impact <= 1.2:
        spk_ov = np.zeros_like(frame)
        fade = max(0.0, 1.0 - dt_impact / 1.15)
        cx, cy = W * 0.52, H * 0.48
        for i in range(N_SPK):
            dist = SPK_SPD[i] * (dt_impact ** 0.72)
            x1 = int(cx + math.cos(SPK_ANG[i]) * dist)
            y1 = int(cy + math.sin(SPK_ANG[i]) * dist + 140 * (dt_impact ** 2))
            x2 = int(x1 - math.cos(SPK_ANG[i]) * SPK_LEN[i] * fade)
            y2 = int(y1 - math.sin(SPK_ANG[i]) * SPK_LEN[i] * fade)
            cv2.line(spk_ov, (x1, y1), (x2, y2), (255, 195, 85), 2, cv2.LINE_AA)
        glow = cv2.GaussianBlur(spk_ov, (11, 11), 3)
        frame = np.clip(frame.astype(np.float32) + (spk_ov + glow * 0.9) * fade, 0, 255).astype(np.uint8)
    return frame

FONT_PATH = "/System/Library/Fonts/Supplemental/Copperplate.ttc"
FONT_BIG = ImageFont.truetype(FONT_PATH, 54)
FONT_SUB = ImageFont.truetype(FONT_PATH, 24)

def draw_title_card(frame, title, subtitle, alpha, align="left", y_pos=None):
    """AAA-style chiselled typography with dark gradient scrim & animated gold rule."""
    if alpha <= 0.01:
        return frame
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)

    tb = d.textbbox((0, 0), title, font=FONT_BIG)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    sb = d.textbbox((0, 0), subtitle, font=FONT_SUB) if subtitle else (0, 0, 0, 0)
    sw, sh = sb[2] - sb[0], sb[3] - sb[1]

    if align == "left":
        tx = 72
        ty = y_pos if y_pos is not None else 260
        # Soft dark scrim on left
        for x in range(0, 620, 4):
            sc = int(175 * alpha * (1.0 - x / 620.0) ** 1.4)
            d.rectangle([x, ty - 55, x + 4, ty + th + sh + 75], fill=(6, 4, 8, sc))
        sx = tx + 2
        rule_x0, rule_x1 = tx, tx + int(max(tw, sw, 260) * ease_out_cubic(alpha))
    else:
        tx = (W - tw) // 2
        ty = y_pos if y_pos is not None else H - 150
        # Bottom gradient scrim
        for y in range(ty - 45, H, 3):
            sc = int(185 * alpha * clamp((y - (ty - 45)) / 140.0))
            d.rectangle([0, y, W, y + 3], fill=(6, 4, 8, sc))
        sx = (W - sw) // 2
        half = int((max(tw, 280) * 0.5) * ease_out_cubic(alpha))
        rule_x0, rule_x1 = W // 2 - half, W // 2 + half

    # Drop shadow + ivory/gold title
    a_i = int(255 * alpha)
    d.text((tx + 3, ty + 4), title, font=FONT_BIG, fill=(0, 0, 0, int(210 * alpha)))
    d.text((tx, ty), title, font=FONT_BIG, fill=(246, 232, 200, a_i))
    # Animated molten gold horizontal rule
    ry = ty + th + 16
    d.rectangle([rule_x0, ry, rule_x1, ry + 3], fill=(235, 165, 65, a_i))
    if subtitle:
        d.text((sx + 2, ry + 14), subtitle, font=FONT_SUB, fill=(0, 0, 0, int(200 * alpha)))
        d.text((sx, ry + 12), subtitle, font=FONT_SUB, fill=(224, 152, 68, int(235 * alpha)))

    out = Image.alpha_composite(im, ov).convert("RGB")
    return np.array(out)

# ---------- Audio Synth & Mix ----------
def build_audio(vo_path, out_wav, total_dur):
    import soundfile as sf
    vo, sr = sf.read(str(vo_path))
    if vo.ndim > 1:
        vo = vo.mean(axis=1)
    n = int(total_dur * sr)
    if len(vo) < n:
        vo = np.pad(vo, (0, n - len(vo)))
    else:
        vo = vo[:n]

    t = np.arange(n, dtype=np.float32) / sr
    # Normalize VO clearly
    vo = vo / (np.max(np.abs(vo)) + 1e-6) * 0.85

    # Dark cinematic D-minor orchestral synth drone (D1=36.71, A1=55, D2=73.42, F2=87.31)
    drone = (
        0.42 * np.sin(2 * np.pi * 36.71 * t)
        + 0.25 * np.sin(2 * np.pi * 73.42 * t + 0.5 * np.sin(2 * np.pi * 0.35 * t))
        + 0.18 * np.sin(2 * np.pi * 55.00 * t)
        + 0.14 * np.sin(2 * np.pi * 110.0 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.18 * t))
    )
    # Add tension minor-second / brass swell from 9s to 18.5s
    swell = np.clip((t - 8.5) / 6.5, 0, 1) * np.clip((19.0 - t) / 1.2, 0, 1)
    brass = (
        0.22 * np.tanh(2.5 * np.sin(2 * np.pi * 73.42 * t))
        + 0.16 * np.sin(2 * np.pi * 155.56 * t)  # Eb tension
    ) * swell
    # Cold eerie Olympus shimmer (18.6s - end)
    oly_env = np.clip((t - 18.6) / 0.8, 0, 1) * np.clip((total_dur - t) / 1.2, 0, 1)
    oly_pad = (0.12 * np.sin(2 * np.pi * 293.66 * t) + 0.08 * np.sin(2 * np.pi * 440.0 * t)) * oly_env

    # Lowpass ambient fire/storm noise
    noise = rng.normal(0, 1, n).astype(np.float32)
    # Simple moving average lowpass
    k_lp = np.ones(45, dtype=np.float32) / 45.0
    amb = np.convolve(noise, k_lp, mode="same") * 0.16

    sfx = np.zeros(n, dtype=np.float32)

    def add_boom(t0, amp=0.55, dur=1.6, f_start=92.0, f_end=26.0):
        i0 = int(t0 * sr)
        ln = min(int(dur * sr), n - i0)
        if ln <= 0: return
        lt = np.arange(ln, dtype=np.float32) / sr
        freq = f_end + (f_start - f_end) * np.exp(-lt * 4.5)
        phase = 2 * np.pi * np.cumsum(freq) / sr
        env = np.exp(-lt * 2.4) * np.minimum(1.0, lt / 0.012)
        sfx[i0:i0+ln] += amp * np.sin(phase) * env

    def add_whoosh(t0, amp=0.28, dur=0.45):
        i0 = int(t0 * sr)
        ln = min(int(dur * sr), n - i0)
        if ln <= 0: return
        lt = np.arange(ln, dtype=np.float32) / sr
        env = np.sin(np.pi * lt / dur) ** 2
        wn = rng.normal(0, 1, ln).astype(np.float32)
        wn = np.convolve(wn, np.ones(18, dtype=np.float32) / 18.0, mode="same")
        sfx[i0:i0+ln] += amp * wn * env

    def add_blade_impact(t0):
        add_boom(t0, amp=0.72, dur=1.4, f_start=140.0, f_end=28.0)
        add_whoosh(t0 - 0.18, amp=0.45, dur=0.35)
        # Metallic clang harmonics
        i0 = int(t0 * sr)
        ln = min(int(0.85 * sr), n - i0)
        if ln > 0:
            lt = np.arange(ln, dtype=np.float32) / sr
            ring = (
                0.28 * np.sin(2 * np.pi * 1180 * lt)
                + 0.22 * np.sin(2 * np.pi * 1840 * lt)
                + 0.16 * np.sin(2 * np.pi * 2730 * lt)
            ) * np.exp(-lt * 6.5)
            sfx[i0:i0+ln] += ring

    # Synced booms, whooshes, thunder & blade impact
    add_boom(0.05, amp=0.50)
    add_whoosh(5.15, amp=0.25)
    add_whoosh(10.05, amp=0.30)
    add_boom(10.22, amp=0.58)
    add_boom(11.80, amp=0.35, dur=1.1, f_start=110, f_end=35)  # thunder
    add_whoosh(13.95, amp=0.34)
    add_blade_impact(15.35)  # EXACT sync with fiery slash & 2-frame white flash!
    add_whoosh(18.50, amp=0.30)
    add_boom(18.68, amp=0.60)
    add_boom(20.20, amp=0.40, dur=1.2, f_start=130, f_end=34)  # Olympus lightning

    # Global music fade in/out
    m_env = np.minimum(1.0, t / 0.8) * np.minimum(1.0, (total_dur - t) / 1.1)
    music = (drone * 0.22 + brass * 0.20 + oly_pad * 0.24 + amb * 0.35) * m_env

    mix = vo + music + sfx
    # Soft limiter
    mix = np.tanh(mix * 1.05) * 0.92
    sf.write(str(out_wav), mix.astype(np.float32), sr)
    print(f"Mixed audio -> {out_wav} ({total_dur:.2f}s)")

# ---------- Main Render ----------
def main():
    with open(ASSETS / "vo_timings.json") as f:
        meta = json.load(f)
    total_dur = meta["total_dur"]
    total_frames = int(round(total_dur * FPS))

    # Load all 5 cohesive graphic-novel illustrations
    bg_sparta = load_rgb(ASSETS / "bg_sparta.png")
    kratos_stand = load_rgb(ASSETS / "kratos_stand.png")
    bg_ares = load_rgb(ASSETS / "bg_ares.png")
    bg_slash = load_rgb(ASSETS / "kratos_slash.png")
    bg_olympus = load_rgb(ASSETS / "bg_olympus.png")

    # Mix audio
    audio_wav = OUT / "mix.wav"
    build_audio(ASSETS / "vo.wav", audio_wav, total_dur)

    # Pipe raw frames to ffmpeg
    out_mp4 = OUT / "kratos_mythic_prototype.mp4"
    cmd = [
        "ffmpeg", "-y",
        "-f", "rawvideo", "-vcodec", "rawvideo",
        "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
        "-i", "-",
        "-i", str(audio_wav),
        "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k",
        "-shortest",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)

    # 6 tight shots locked to vo_timings.json (~3.8s ASL)
    T1A_END = 2.35   # "Before he was the Ghost of Sparta..."
    T1B_END = 5.30   # "...Kratos was just a mortal general."
    T2_END = 10.20   # "Surrounded. Outnumbered. Ready to die — he made one fatal mistake."
    T3_END = 14.10   # "He gave his soul to Ares... the God of War."
    T4_END = 18.65   # "In return, the Blades of Chaos were seared onto his flesh forever."
    IMPACT_T = 15.35

    for fi in range(total_frames):
        t = fi / FPS

        # --- SHOT 1A (0.00 - 2.35s): Establishing Spartan Battlefield & Helmet ---
        if t < T1A_END:
            u = t / T1A_END
            frame = crop_zoom(bg_sparta, scale=1.04 + 0.12 * ease_out_cubic(u), cx=0.46 + 0.04 * u, cy=0.52)
            frame = draw_embers(frame, t, cold=False, intensity=0.95)
            frame = add_vignette_and_grade(frame, warm=0.30, vig=0.45)
            ta = clamp((t - 0.35) / 0.45) * clamp((T1A_END - 0.15 - t) / 0.25)
            frame = draw_title_card(frame, "THE GHOST OF SPARTA", "BEFORE THE GODS", ta, align="center", y_pos=H - 155)
            if t < 0.40:
                frame = (frame.astype(np.float32) * (t / 0.40)).astype(np.uint8)

        # --- SHOT 1B (2.35 - 5.30s): Kratos Reveal on Burning Battlefield ---
        elif t < T1B_END:
            lt = t - T1A_END
            u = lt / (T1B_END - T1A_END)
            frame = crop_zoom(kratos_stand, scale=1.03 + 0.14 * ease_out_cubic(u), cx=0.52 + 0.04 * u, cy=0.48 - 0.03 * u)
            frame = draw_embers(frame, t, cold=False, intensity=1.05)
            frame = add_vignette_and_grade(frame, warm=0.35, vig=0.46)
            ta = clamp((lt - 0.25) / 0.40) * clamp((T1B_END - 0.25 - t) / 0.35)
            frame = draw_title_card(frame, "KRATOS", "MORTAL GENERAL", ta, align="left", y_pos=260)

        # --- SHOT 2 (5.30 - 10.20s): Tight Emotional Punch-In Close-Up on Kratos's Face ---
        elif t < T2_END:
            lt = t - T1B_END
            u = lt / (T2_END - T1B_END)
            # Tight punch-in onto Kratos's scarred face (cx=0.69, cy=0.19)
            zoom = 2.45 + 0.55 * ease_in_out(u)
            shx = 0.0022 * math.sin(t * 48) if lt > 3.3 else 0.0
            shy = 0.0020 * math.cos(t * 53) if lt > 3.3 else 0.0
            frame = crop_zoom(kratos_stand, scale=zoom, cx=0.685 + shx, cy=0.205 - 0.02 * u + shy)
            flick = 0.25 + 0.22 * math.sin(t * 9.5) + 0.12 * math.sin(t * 17.0)
            frame = draw_embers(frame, t, cold=False, intensity=1.15)
            frame = add_vignette_and_grade(frame, warm=0.45 + flick * 0.4, vig=0.60)

        # --- SHOT 3 (10.20 - 14.10s): Towering Ares - God of War ---
        elif t < T3_END:
            lt = t - T2_END
            u = lt / (T3_END - T2_END)
            frame = crop_zoom(bg_ares, scale=1.05 + 0.15 * ease_out_cubic(u), cx=0.52, cy=0.56 - 0.07 * u)
            frame = draw_embers(frame, t, cold=False, intensity=1.15)
            if abs(t - 11.80) < 0.12:
                fl = (1.0 - abs(t - 11.80) / 0.12) * 0.45
                frame = np.clip(frame.astype(np.float32) + fl * 255.0, 0, 255).astype(np.uint8)
            frame = add_vignette_and_grade(frame, warm=0.40, vig=0.45)
            ta = clamp((lt - 0.45) / 0.40) * clamp((T3_END - 0.25 - t) / 0.35)
            frame = draw_title_card(frame, "ARES", "GOD OF WAR", ta, align="left", y_pos=240)

        # --- SHOT 4 (14.10 - 18.65s): Blades of Chaos Climax + Hit-Stop + Fiery Slash ---
        elif t < T4_END:
            lt = t - T3_END
            dt_imp = t - IMPACT_T
            if 0.0 <= dt_imp < 0.07:
                sc = 1.24
                shx, shy = 0.0, 0.0
            elif 0.07 <= dt_imp < 0.55:
                decay = 1.0 - (dt_imp - 0.07) / 0.48
                sc = 1.24 - 0.08 * (1.0 - decay)
                shx = 20.0 * decay * math.sin(dt_imp * 95)
                shy = 15.0 * decay * math.cos(dt_imp * 83)
            else:
                sc = 1.04 + 0.20 * ease_out_cubic(clamp(lt / 1.25))
                shx, shy = 0.0, 0.0

            frame = crop_zoom(bg_slash, scale=sc, cx=0.50 + shx / W, cy=0.50 + shy / H)
            frame = draw_embers(frame, t, cold=False, intensity=1.2)
            frame = draw_slash_and_sparks(frame, dt_imp)
            if 0.0 <= dt_imp < 0.068:
                frame = np.clip(frame.astype(np.float32) * 0.35 + 255.0 * 0.65, 0, 255).astype(np.uint8)
            frame = add_vignette_and_grade(frame, warm=0.45, vig=0.42)
            ta = clamp((dt_imp - 0.15) / 0.25) * clamp((T4_END - 0.25 - t) / 0.35)
            frame = draw_title_card(frame, "BLADES OF CHAOS", "SEARED IN FIRE", ta, align="center", y_pos=H - 155)

        # --- SHOT 5 (18.65 - end): Mount Olympus Storm Cliffhanger ---
        else:
            lt = t - T4_END
            u = lt / max(0.01, (total_dur - T4_END))
            frame = crop_zoom(bg_olympus, scale=1.03 + 0.18 * ease_out_cubic(u), cx=0.50 + 0.04 * u, cy=0.48 - 0.04 * u)
            if abs(t - 20.20) < 0.14:
                fl = (1.0 - abs(t - 20.20) / 0.14) * 0.50
                frame = np.clip(frame.astype(np.float32) + fl * 220.0, 0, 255).astype(np.uint8)
            frame = draw_embers(frame, t, cold=True, intensity=0.80)
            frame = add_vignette_and_grade(frame, cold=0.35, vig=0.48)
            ta = clamp((lt - 0.60) / 0.50) * clamp((total_dur - 0.65 - t) / 0.55)
            frame = draw_title_card(frame, "OLYMPUS", "ITS DESTROYER AWAKENS", ta, align="center", y_pos=H - 150)
            if t > total_dur - 0.85:
                fade = clamp((total_dur - t) / 0.85)
                frame = (frame.astype(np.float32) * fade).astype(np.uint8)

        proc.stdin.write(frame.tobytes())

    proc.stdin.close()
    ret = proc.wait()
    print(f"Rendered {out_mp4} (exit={ret})")

if __name__ == "__main__":
    main()
