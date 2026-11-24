#!/usr/bin/env python3
"""
Shared 2.5D Articulated Acting Engine for Kratos Style Comparison.
Animates separate rigged parts (torso, 3-state head, pivoting arms, blades,
spears, chains, rising Ares + speaking jaw) synced to 12.1s voiceover + SFX.
"""
import argparse, json, math, subprocess
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles")
AUDIO_DIR = ROOT / "audio"
OUT_DIR = ROOT / "out"
OUT_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1280, 720
FPS = 30
FONT_PATH = "/System/Library/Fonts/Supplemental/Copperplate.ttc"
FONT_BIG = ImageFont.truetype(FONT_PATH, 56)
FONT_SUB = ImageFont.truetype(FONT_PATH, 24)
FONT_TAG = ImageFont.truetype(FONT_PATH, 20)

def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))

def ease_out_cubic(t):
    t = clamp(t)
    return 1.0 - (1.0 - t) ** 3

def ease_out_back(t, s=1.55):
    t = clamp(t)
    return 1.0 + (s + 1.0) * ((t - 1.0) ** 3) + s * ((t - 1.0) ** 2)

def load_rgba(p):
    return np.array(Image.open(p).convert("RGBA"))

def load_rgb(p):
    return np.array(Image.open(p).convert("RGB"))

def crop_zoom(img_rgb, scale=1.0, cx=0.5, cy=0.5):
    ih, iw = img_rgb.shape[:2]
    cw = iw / scale
    ch = ih / scale
    # Keep 16:9
    if cw / ch > W / H:
        cw = ch * (W / H)
    else:
        ch = cw * (H / W)
    x0 = clamp(cx * iw - cw / 2.0, 0, iw - cw)
    y0 = clamp(cy * ih - ch / 2.0, 0, ih - ch)
    M = np.array([
        [W / cw, 0, -x0 * (W / cw)],
        [0, H / ch, -y0 * (H / ch)]
    ], dtype=np.float32)
    return cv2.warpAffine(img_rgb, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

def paste_part(canvas, rgba, x, y, scale_x=1.0, scale_y=None, angle_deg=0.0, pivot=(0.5, 0.5), flip_x=False, opacity=1.0):
    """Paste RGBA sprite with rotation around normalized pivot (px, py) and scaling."""
    if opacity <= 0.01:
        return canvas
    if scale_y is None:
        scale_y = scale_x
    src = cv2.flip(rgba, 1) if flip_x else rgba
    sh, sw = src.shape[:2]
    nw = max(2, int(round(sw * abs(scale_x))))
    nh = max(2, int(round(sh * abs(scale_y))))
    part = cv2.resize(src, (nw, nh), interpolation=cv2.INTER_LINEAR)
    px, py = pivot[0] * nw, pivot[1] * nh

    if abs(angle_deg) > 0.05:
        rad = math.radians(angle_deg)
        c, s = abs(math.cos(rad)), abs(math.sin(rad))
        rw = int(math.ceil(nw * c + nh * s)) + 4
        rh = int(math.ceil(nw * s + nh * c)) + 4
        M = cv2.getRotationMatrix2D((nw / 2.0, nh / 2.0), -angle_deg, 1.0)
        M[0, 2] += (rw - nw) / 2.0
        M[1, 2] += (rh - nh) / 2.0
        part = cv2.warpAffine(part, M, (rw, rh), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
        # Transform pivot point
        v = np.array([px, py, 1.0])
        px, py = float(M[0] @ v), float(M[1] @ v)
        nw, nh = rw, rh

    x0 = int(round(x - px))
    y0 = int(round(y - py))
    x1, y1 = x0 + nw, y0 + nh
    bx0, by0 = max(0, x0), max(0, y0)
    bx1, by1 = min(W, x1), min(H, y1)
    if bx1 <= bx0 or by1 <= by0:
        return canvas
    fx0, fy0 = bx0 - x0, by0 - y0
    fx1, fy1 = fx0 + (bx1 - bx0), fy0 + (by1 - by0)
    a = (part[fy0:fy1, fx0:fx1, 3:4].astype(np.float32) / 255.0) * opacity
    fg = part[fy0:fy1, fx0:fx1, :3].astype(np.float32)
    roi = canvas[by0:by1, bx0:bx1].astype(np.float32)
    canvas[by0:by1, bx0:bx1] = np.clip(roi * (1.0 - a) + fg * a, 0, 255).astype(np.uint8)
    return canvas

def draw_kratos_rig(canvas, P, cx, cy, scale=1.0, expr="grim", breath_t=0.0,
                    head_ang=0.0, arm_L_ang=0.0, arm_R_ang=0.0, show_blades=False, flip_x=False, pop=1.0):
    """Composite articulated Kratos rig: seamless bent arms (+ gripped blades), torso, breathing, head."""
    s = scale * pop
    s_x = s * (1.0 + 0.012 * math.sin(breath_t * 3.2))
    s_y = s * (1.0 - 0.012 * math.sin(breath_t * 3.2))
    bob = 4.0 * s * math.sin(breath_t * 3.2)
    sign = -1.0 if flip_x else 1.0

    # Shoulder & neck offsets relative to torso center (torso is 460x520)
    shL_x = cx - sign * 128 * s_x
    shL_y = cy - 135 * s_y + bob
    shR_x = cx + sign * 128 * s_x
    shR_y = cy - 135 * s_y + bob
    neck_x = cx
    neck_y = cy - 180 * s_y + bob

    armL_img = P["kratos_arm_L_blade"] if show_blades else P["kratos_arm_L"]
    armR_img = P["kratos_arm_R_blade"] if show_blades else P["kratos_arm_R"]

    # Back/right arm & left arm (440x440, shoulder pivot at (0.636, 0.273) for L and (0.364, 0.273) for R)
    paste_part(canvas, armR_img, shR_x, shR_y, scale_x=s, angle_deg=sign * arm_R_ang, pivot=(0.364, 0.273), flip_x=flip_x)
    paste_part(canvas, armL_img, shL_x, shL_y, scale_x=s, angle_deg=sign * arm_L_ang, pivot=(0.636, 0.273), flip_x=flip_x)

    # Torso
    paste_part(canvas, P["kratos_torso"], cx, cy + bob, scale_x=s_x, scale_y=s_y, pivot=(0.5, 0.5), flip_x=flip_x)
    # Head (slightly larger & expressive, sunk cleanly into traps)
    head_key = f"kratos_head_{expr}"
    paste_part(canvas, P[head_key], neck_x, neck_y, scale_x=s * 1.08, scale_y=s * 1.08, angle_deg=sign * head_ang, pivot=(0.5, 0.88), flip_x=flip_x)
    return canvas

# Embers & vignette
_yy, _xx = np.mgrid[0:H, 0:W]
VIG = np.clip((((_xx - W/2)/(W/2))**2 + ((_yy - H/2)/(H/2))**2 - 0.42)/1.35, 0, 1).astype(np.float32)
rng = np.random.default_rng(7)
N_EMB = 65
EX, EY = rng.uniform(0, W, N_EMB), rng.uniform(0, H, N_EMB)
EVX, EVY = rng.uniform(15, 55, N_EMB), rng.uniform(-85, -25, N_EMB)
ER, EPH = rng.uniform(1.5, 3.8, N_EMB), rng.uniform(0, 6.28, N_EMB)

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
    out *= (1.0 - 0.36 * VIG[..., None])
    return np.clip(out, 0, 255).astype(np.uint8)

def draw_sparks(frame, dt):
    if dt < 0 or dt > 1.1:
        return frame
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
    if alpha <= 0.01:
        return frame
    im = Image.fromarray(frame).convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    tb = d.textbbox((0, 0), title, font=FONT_BIG)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    sb = d.textbbox((0, 0), sub, font=FONT_SUB) if sub else (0, 0, 0, 0)
    sw = sb[2] - sb[0]
    if align == "center":
        x = (W - tw) // 2
        sx = (W - sw) // 2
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

def render_frame(P, t, total_dur, style_label=""):
    T1_END = 4.15
    T2_END = 7.60
    CLAMP_T = 8.55
    ROAR_T = 9.45

    # --- BEAT 1 (0.00 - 4.15s): Surrounded & Desperate (Spears thrust in, face grim -> grit) ---
    if t < T1_END:
        u = t / T1_END
        frame = crop_zoom(P["bg_battle"], scale=1.04 + 0.10 * u, cx=0.48 + 0.03 * u, cy=0.52)
        # Expression swaps grim -> grit at 1.95s when spears close in!
        expr = "grim" if t < 1.95 else "grit"
        pop = 1.0 + 0.05 * math.exp(-abs(t - 1.95) * 18.0) if t >= 1.95 else 1.0
        # Subtle tense tremor once surrounded
        trem_x = 3.0 * math.sin(t * 44) if t > 2.1 else 0.0
        head_ang = -4.0 if t < 1.95 else 7.0 * ease_out_cubic((t - 1.95) / 0.25)
        armL = 12.0 if t < 1.95 else 28.0 * ease_out_cubic((t - 1.95) / 0.25)
        armR = -10.0 if t < 1.95 else -26.0 * ease_out_cubic((t - 1.95) / 0.25)
        draw_kratos_rig(frame, P, 395 + trem_x, 485, scale=0.96 + 0.05 * u, expr=expr,
                        breath_t=t, head_ang=head_ang, arm_L_ang=armL, arm_R_ang=armR, pop=pop)
        # 3 barbarian spears thrusting in from the right!
        spears = [
            (0.65, 920, 290, -10),
            (1.25, 860, 415, 2),
            (1.85, 910, 540, 14),
        ]
        for st, sx_end, sy, sang in spears:
            if t >= st:
                p = ease_out_back((t - st) / 0.26, s=1.3)
                sx = 1540 + (sx_end - 1540) * p
                paste_part(frame, P["spear"], sx, sy, scale_x=1.05, angle_deg=sang, pivot=(0.15, 0.5))
        frame = draw_embers(frame, t, 0.85)
        if t < 0.30:
            frame = (frame.astype(np.float32) * (t / 0.30)).astype(np.uint8)

    # --- BEAT 2 (4.15 - 7.60s): Scale Contrast — Tiny Kratos + Colossal Rising Speaking Ares! ---
    elif t < T2_END:
        lt = t - T1_END
        u = lt / (T2_END - T1_END)
        # Rumble as Ares rises
        rumble = 6.0 * max(0.0, 1.0 - lt / 1.2) * math.sin(lt * 55)
        frame = crop_zoom(P["bg_ares"], scale=1.03 + 0.08 * u, cx=0.50, cy=0.50 + rumble / H)
        # Colossal Ares rises from behind horizon on right!
        rise = ease_out_cubic(lt / 1.05)
        ares_s = 0.94 + 0.05 * u
        ares_x = 915
        ares_y = 700 - rise * 285 + 6 * math.sin(t * 2.1)
        paste_part(frame, P["ares_body"], ares_x, ares_y, scale_x=ares_s, pivot=(0.5, 0.5))
        # Ares jaw sits snugly at bottom of upper skull (y=286 on 820px body -> offset -124*ares_s) and drops to speak!
        jaw_drop = 0.0
        if 1.15 <= lt <= 3.05:
            jaw_drop = 24.0 * abs(math.sin((lt - 1.15) * 9.5)) + 5.0
        paste_part(frame, P["ares_jaw"], ares_x, ares_y - 124 * ares_s + jaw_drop,
                   scale_x=ares_s, pivot=(0.5, 0.10))
        # Tiny Kratos foreground-left looking UP at the towering god!
        draw_kratos_rig(frame, P, 230, 610, scale=0.42, expr="grit", breath_t=t,
                        head_ang=-18.0, arm_L_ang=15.0, arm_R_ang=-15.0)
        frame = draw_embers(frame, t, 1.05)
        ta = clamp((lt - 0.85) / 0.35) * clamp((T2_END - 0.20 - t) / 0.25)
        frame = draw_title(frame, "ARES", "GOD OF WAR", ta, x=72, y=150, align="left")

    # --- BEAT 3 (7.60 - end): Chains Whip In & Clamp -> Arms Throw Wide -> Roar + Blades Ignite! ---
    else:
        lt = t - T2_END
        dt_clamp = t - CLAMP_T
        dt_roar = t - ROAR_T
        # Camera shake on chain clamp AND roar impact!
        shx, shy = 0.0, 0.0
        if 0.0 <= dt_clamp < 0.32:
            dec = 1.0 - dt_clamp / 0.32
            shx = 12 * dec * math.sin(dt_clamp * 90)
            shy = 9 * dec * math.cos(dt_clamp * 82)
        elif 0.06 <= dt_roar < 0.45:
            dec = 1.0 - (dt_roar - 0.06) / 0.39
            shx = 18 * dec * math.sin(dt_roar * 95)
            shy = 14 * dec * math.cos(dt_roar * 86)

        sc_bg = 1.12 + 0.12 * ease_out_cubic(lt / 3.5)
        frame = crop_zoom(P["bg_battle"], scale=sc_bg, cx=0.50 + shx / W, cy=0.50 + shy / H)
        frame = (frame.astype(np.float32) * 0.65).astype(np.uint8)

        # Arm & expression choreography (natural bent warrior poses!)
        if t < CLAMP_T:
            expr = "grit"
            armL, armR = 6.0, -6.0
            blades = False
            pop = 1.0
        elif t < ROAR_T:
            # Chains clamped! Arms pulled slightly inward
            p = ease_out_cubic(dt_clamp / 0.25)
            expr = "grit"
            armL, armR = 6.0 - 22.0 * p, -6.0 + 22.0 * p
            blades = False
            pop = 1.0 + 0.06 * math.exp(-dt_clamp * 14.0)
        else:
            # ROAR! Arms throw outward & up, Blades of Chaos ignite directly in fists!
            p = ease_out_back(dt_roar / 0.28, s=1.35)
            expr = "roar"
            armL, armR = -16.0 + 78.0 * p, 16.0 - 78.0 * p
            blades = True
            pop = 1.0 + 0.08 * math.exp(-dt_roar * 12.0)

        ks = 1.08 + 0.08 * ease_out_cubic(lt / 3.5)
        draw_kratos_rig(frame, P, W * 0.5 + shx, 495 + shy, scale=ks,
                        expr=expr, breath_t=t, head_ang=0.0, arm_L_ang=armL, arm_R_ang=armR,
                        show_blades=blades, pop=pop)

        # Chains whip in from both sides (8.15s -> 8.55s) and latch right at his forearms!
        if t >= 8.15:
            cp = ease_out_cubic((t - 8.15) / 0.38)
            cy_chain = 470 if t < ROAR_T else 400
            lx = -260 + (390 - (-260)) * cp
            rx = 1540 + (890 - 1540) * cp
            paste_part(frame, P["chain_whip"], lx, cy_chain + shy, scale_x=0.95, angle_deg=10, pivot=(0.95, 0.5))
            paste_part(frame, P["chain_whip"], rx, cy_chain + shy, scale_x=0.95, angle_deg=-10, pivot=(0.05, 0.5), flip_x=True)

        frame = draw_embers(frame, t, 1.15)
        frame = draw_sparks(frame, dt_roar)

        # 2-frame white hit-stop flash on blade ignition!
        if 0.0 <= dt_roar < 0.068:
            frame = np.clip(frame.astype(np.float32) * 0.38 + 255.0 * 0.62, 0, 255).astype(np.uint8)
        elif 0.0 <= dt_clamp < 0.05:
            frame = np.clip(frame.astype(np.float32) * 0.65 + 255.0 * 0.35, 0, 255).astype(np.uint8)

        ta = clamp((dt_roar - 0.12) / 0.28) * clamp((total_dur - 0.45 - t) / 0.40)
        frame = draw_title(frame, "BLADES OF CHAOS", "", ta, y=H - 125, align="center")
        if t > total_dur - 0.55:
            frame = (frame.astype(np.float32) * clamp((total_dur - t) / 0.55)).astype(np.uint8)

    # Subtle style label badge in top-right for easy comparison
    if style_label:
        im = Image.fromarray(frame).convert("RGBA")
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        tb = d.textbbox((0, 0), style_label, font=FONT_TAG)
        tw, th = tb[2] - tb[0], tb[3] - tb[1]
        d.rounded_rectangle([W - tw - 36, 18, W - 16, 18 + th + 16], radius=6, fill=(10, 8, 12, 165))
        d.text((W - tw - 26, 24), style_label, font=FONT_TAG, fill=(240, 224, 190, 235))
        frame = np.array(Image.alpha_composite(im, ov).convert("RGB"))
    return frame

def build_audio(total_dur):
    import soundfile as sf
    vo, sr = sf.read(str(AUDIO_DIR / "vo.wav"))
    if vo.ndim > 1:
        vo = vo.mean(axis=1)
    n = int(total_dur * sr)
    vo = np.pad(vo, (0, max(0, n - len(vo))))[:n]
    vo = vo / (np.max(np.abs(vo)) + 1e-6) * 0.85
    t = np.arange(n, dtype=np.float32) / sr

    # Dark cinematic synth bed
    drone = (
        0.40 * np.sin(2 * np.pi * 36.71 * t)
        + 0.22 * np.sin(2 * np.pi * 73.42 * t)
        + 0.16 * np.sin(2 * np.pi * 55.00 * t)
    )
    swell = np.clip((t - 4.0) / 4.5, 0, 1) * np.clip((total_dur - t) / 0.8, 0, 1)
    brass = 0.22 * np.tanh(2.4 * np.sin(2 * np.pi * 73.42 * t)) * swell

    sfx = np.zeros(n, dtype=np.float32)
    def add_boom(t0, amp=0.55, dur=1.2, f0=105.0, f1=26.0):
        i0 = int(t0 * sr)
        ln = min(int(dur * sr), n - i0)
        if ln <= 0: return
        lt = np.arange(ln, dtype=np.float32) / sr
        ph = 2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-lt * 5.0)) / sr
        sfx[i0:i0+ln] += amp * np.sin(ph) * np.exp(-lt * 2.8) * np.minimum(1.0, lt / 0.01)

    def add_whoosh(t0, amp=0.28, dur=0.28):
        i0 = int(t0 * sr)
        ln = min(int(dur * sr), n - i0)
        if ln <= 0: return
        lt = np.arange(ln, dtype=np.float32) / sr
        wn = np.convolve(rng.normal(0, 1, ln).astype(np.float32), np.ones(14, dtype=np.float32)/14.0, mode="same")
        sfx[i0:i0+ln] += amp * wn * (np.sin(np.pi * lt / dur) ** 2)

    def add_clang(t0, amp=0.35):
        i0 = int(t0 * sr)
        ln = min(int(0.65 * sr), n - i0)
        if ln <= 0: return
        lt = np.arange(ln, dtype=np.float32) / sr
        ring = (0.4 * np.sin(2*np.pi*1240*lt) + 0.3 * np.sin(2*np.pi*1910*lt) + 0.2 * np.sin(2*np.pi*2880*lt)) * np.exp(-lt * 7.5)
        sfx[i0:i0+ln] += amp * ring

    # Synced SFX on spears, Ares rise, chain clamp, and blade roar!
    for st in [0.65, 1.25, 1.85]:
        add_whoosh(st, amp=0.22, dur=0.22)
    add_boom(4.18, amp=0.62, dur=1.4)
    add_whoosh(8.15, amp=0.32, dur=0.35)
    add_clang(8.55, amp=0.45)
    add_boom(8.55, amp=0.48, dur=0.8)
    add_boom(9.45, amp=0.72, dur=1.5, f0=145, f1=26)
    add_clang(9.45, amp=0.50)

    m_env = np.minimum(1.0, t / 0.4) * np.minimum(1.0, (total_dur - t) / 0.7)
    mix = np.tanh((vo + (drone * 0.22 + brass * 0.22) * m_env + sfx) * 1.05) * 0.92
    out_wav = AUDIO_DIR / "mix.wav"
    sf.write(str(out_wav), mix.astype(np.float32), sr)
    return out_wav

def load_style(style_name):
    sdir = ROOT / style_name
    P = {}
    for k in ["bg_battle", "bg_ares"]:
        P[k] = load_rgb(sdir / f"{k}.png")
    for k in ["ares_body", "ares_jaw", "kratos_torso", "kratos_head_grim", "kratos_head_grit",
              "kratos_head_roar", "kratos_arm_L", "kratos_arm_R", "kratos_arm_L_blade", "kratos_arm_R_blade",
              "spear", "chain_whip"]:
        P[k] = load_rgba(sdir / f"{k}.png")
    return P

LABELS = {
    "style1": "STYLE 1 · ANGULAR CEL (LINELESS)",
    "style2": "STYLE 2 · BOLD 2D CARTOON",
    "style3": "STYLE 3 · MYTHIC INK & GOLD",
}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--style", required=True, choices=["style1", "style2", "style3", "proof"])
    args = ap.parse_args()

    with open(AUDIO_DIR / "timings.json") as f:
        total_dur = json.load(f)["total_dur"]

    if args.style == "proof":
        # Render 3x3 proof sheet: 3 styles x 3 acting beats (t=2.5s, 6.0s, 10.0s)
        rows = []
        for s in ["style1", "style2", "style3"]:
            P = load_style(s)
            cols = [cv2.resize(render_frame(P, ts, total_dur, LABELS[s]), (480, 270)) for ts in [2.5, 6.0, 10.0]]
            rows.append(np.hstack(cols))
        sheet = np.vstack(rows)
        Image.fromarray(sheet).save(OUT_DIR / "proof_all3.jpg", quality=92)
        print("Saved proof sheet ->", OUT_DIR / "proof_all3.jpg")
        return

    P = load_style(args.style)
    mix_wav = build_audio(total_dur)
    out_mp4 = OUT_DIR / f"{args.style}_kratos.mp4"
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
        fr = render_frame(P, fi / FPS, total_dur, LABELS[args.style])
        proc.stdin.write(fr.tobytes())
    proc.stdin.close()
    ret = proc.wait()
    print(f"Rendered {out_mp4} (exit={ret})")

if __name__ == "__main__":
    main()
