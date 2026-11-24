#!/usr/bin/env python3
"""Render Style #10 Handmade Cutout 4-angle Kratos video with tactile paper grain & boil."""
import json, subprocess, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image

sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles")
import animate_style2_variants as eng

ROOT = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/2D/Kratos/vid1 (Kratos test)/kratos-styles")
HM = ROOT / "handmade"
OUT = HM / "out"
OUT.mkdir(parents=True, exist_ok=True)

W, H, FPS = eng.W, eng.H, eng.FPS

# Precompute 4 subtle procedural paper-grain textures for 8fps handmade tactile boil!
rng = np.random.default_rng(101)
GRAINS = []
for _ in range(4):
    fine = rng.normal(0, 11, (H, W)).astype(np.float32)
    coarse = cv2.resize(rng.normal(0, 14, (H // 6, W // 6)).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)
    g = (fine * 0.55 + coarse * 0.45)[..., None]
    GRAINS.append(g)

def apply_paper_texture(frame, fi):
    g = GRAINS[(fi // 4) % 4]  # subtle 7.5fps handmade paper boil!
    out = frame.astype(np.float32) + g
    # Slight warm parchment tint
    out[..., 0] *= 1.03
    out[..., 2] *= 0.94
    return np.clip(out, 0, 255).astype(np.uint8)

def load_hm():
    P = {}
    for k in ["bg_battle", "bg_ares", "kratos_eye_cu_1", "kratos_eye_cu_2"]:
        P[k] = eng.load_rgb(HM / f"{k}.png")
    for k in ["kratos_kneel_34", "kratos_ots", "ares_body", "ares_jaw", "spear", "chain_whip",
              "kratos_torso", "kratos_head_grit", "kratos_head_roar",
              "kratos_arm_L", "kratos_arm_R", "kratos_arm_L_blade", "kratos_arm_R_blade"]:
        P[k] = eng.load_rgba(HM / f"{k}.png")
    return P

def main():
    with open(ROOT / "audio/timings.json") as f:
        total_dur = json.load(f)["total_dur"]
    P = load_hm()
    label = "10 · HANDMADE CUTOUT"

    # 1. Save 2x2 proof sheet across all 4 angles
    frames_4 = [apply_paper_texture(eng.render_frame(P, ts, total_dur, label), i * 4) for i, ts in enumerate([1.8, 3.4, 6.0, 10.0])]
    s = [cv2.resize(fr, (640, 360)) for fr in frames_4]
    proof = np.vstack([np.hstack([s[0], s[1]]), np.hstack([s[2], s[3]])])
    Image.fromarray(proof).save(OUT / "handmade_proof.jpg", quality=93)
    print("Saved proof ->", OUT / "handmade_proof.jpg")

    # 2. Render 12-second MP4
    out_mp4 = OUT / "handmade_cutout_kratos.mp4"
    mix_wav = ROOT / "audio/mix.wav"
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
        fr = apply_paper_texture(eng.render_frame(P, fi / FPS, total_dur, label), fi)
        proc.stdin.write(fr.tobytes())
    proc.stdin.close()
    ret = proc.wait()
    print(f"Rendered {out_mp4} (exit={ret})")

if __name__ == "__main__":
    main()
