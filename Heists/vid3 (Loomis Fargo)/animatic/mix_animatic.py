"""Paper Billions-style continuous music bed + cartoon/documentary SFX mix for Loomis Fargo.
Builds animatic/mix.wav from animatic/narration.wav + local _shared/sound-pack/music/ + _shared/sound-pack/sfx/ (0 credits / $0).
Mastered to ~-15 LUFS with ducked continuous music bed (zero dead silence) that abruptly cuts to silence + sad piano at dark_turn!"""
import json, pathlib, subprocess, sys, wave
import numpy as np

ENABLE_MUSIC = ("--music" in sys.argv)  # Music disabled for now per owner request (pass --music to re-enable)

H = pathlib.Path(__file__).resolve().parent
MAIN = pathlib.Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation")
MUS = MAIN / "_shared/sound-pack/music"
SFX = MAIN / "_shared/sound-pack/sfx"
SR = 24000

CUTS = json.loads((H / "cuts.json").read_text())
SH = {s["id"]: s for s in CUTS["shots"]}
DUR = float(CUTS["duration"]) + 1.0
N = int(DUR * SR)


def load_wav(path, max_s=None):
    cmd = ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SR)]
    if max_s:
        cmd += ["-t", str(max_s)]
    cmd += ["-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def loop_track(path, length_s, fade_in=0.8, fade_out=1.2, offset_s=0.0):
    src = load_wav(path)
    want = int(length_s * SR)
    if want <= 0 or len(src) == 0:
        return np.zeros(max(0, want), np.float32)
    off = int(offset_s * SR) % len(src)
    if off > 0:
        src = np.concatenate([src[off:], src[:off]])
    reps = (want // len(src)) + 2
    out = np.tile(src, reps)[:want].copy()
    fi = min(int(fade_in * SR), want // 3)
    fo = min(int(fade_out * SR), want // 3)
    if fi > 0:
        out[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)
    if fo > 0:
        out[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32)
    # Normalize music track RMS to 0.14 before ducking
    rms = float(np.sqrt(np.mean(out ** 2))) or 1.0
    return out * (0.14 / rms)


# 1. Load multi-voice narration
vox = load_wav(H / "narration.wav")
if len(vox) < N:
    vox = np.pad(vox, (0, N - len(vox)))
else:
    vox = vox[:N]

# Normalize voice gently to target speech RMS (~0.175)
v_active = vox[np.abs(vox) > 0.01]
if len(v_active) > 0:
    v_rms = float(np.sqrt(np.mean(v_active ** 2)))
    vox *= (0.175 / max(0.03, v_rms))

# 2. Build dynamic 17-chapter music arc (~64s avg cue, 16 distinct Mixkit beds, crisp drops on key turns!)
t = lambda sid: SH[sid]["start"]
segments = [
    # (start, end, track, fade_in, fade_out, gain, offset_s)
    (0.0,                   t("bank_pipeline") - 0.4, MUS / "mystery-valley-sunset.mp3",       0.4, 0.45, 0.90, 0.0),   # Cold open night mystery -> crisp drop into title card!
    (t("bank_pipeline"),    t("kelly_intro"),         MUS / "documentary-classical-vibes-2.mp3", 0.7, 0.9, 0.86, 0.0),  # Loomis depot & $8/hr shift grind
    (t("kelly_intro"),      t("why_twenties"),        MUS / "jazz-groovy.mp3",                 0.7, 0.8, 0.88, 0.0),    # Kelly, Steve Chambers & kitchen-table napkin plan
    (t("why_twenties"),     t("sat_shift"),           MUS / "jazz-upbeat.mp3",                 0.6, 0.7, 0.86, 0.0),    # $20-bill bulk balloon math & two blind spots
    (t("sat_shift"),        t("missed_camera"),       MUS / "driving-ambition.mp3",            0.7, 0.6, 0.92, 0.0),    # Saturday night 2,000-lb solo vault loading
    (t("missed_camera"),    t("trunk_physics"),       MUS / "documentary-discover.mp3",        0.5, 0.5, 0.88, 0.0),    # Missed CCTV camera & quiet getaway drive
    (t("trunk_physics"),    t("morning_alarm"),       MUS / "playful-comical.mp3",             0.3, 0.7, 0.92, 0.0),    # Trunk physics slapstick & $3.3M left behind
    (t("morning_alarm"),    t("mexico_hideout"),      MUS / "jazz-upbeat.mp3",                 0.6, 0.8, 0.88, 38.0),   # Sunday alarm, FBI watches "instructional video", 0.35% split
    (t("mexico_hideout"),   t("monday_morning"),      MUS / "latin-spanish-heart.mp3",         0.7, 0.8, 0.90, 0.0),    # Playa del Carmen hideout & waiting for cash
    (t("monday_morning"),   t("trailer_to_mansion"),  MUS / "latin-hip-jazz.mp3",              0.6, 0.7, 0.88, 0.0),    # Michelle at Mount Holly bank & $10K structuring trap
    (t("trailer_to_mansion"), t("storage_headache"),  MUS / "funk-midnight.mp3",               0.5, 0.8, 0.92, 0.0),    # $635K mansion, BMW Z3, Rolex & luxury spree
    (t("storage_headache"), t("fbi_ledger"),          MUS / "playful-keep-smiling.mp3",        0.6, 0.8, 0.86, 0.0),    # Hiding $14M under beds & 24 people knowing one secret
    (t("fbi_ledger"),       t("dark_turn"),           MUS / "mystery-fright-night.mp3",        0.8, 0.15, 0.92, 0.0),   # FBI corkboard + wiretap -> abrupt drop right into dark_turn!
    (t("dark_turn") + 1.1,  t("fbi_clock"),           MUS / "sad-piano-silent-descent.mp3",    0.9, 0.8, 0.96, 0.0),    # Chilling silence -> murder-for-hire plot ("The jokes stop here")
    (t("fbi_clock"),        t("seizure_sweep"),       MUS / "tension-epical-drums.mp3",        0.5, 0.9, 0.94, 0.0),    # FBI races the clock, Mexico knock & NC raids
    (t("seizure_sweep"),    t("recovery_bar"),        MUS / "documentary-echoes.mp3",          0.8, 1.0, 0.88, 0.0),    # Seizures, government auctions & 24 federal sentences
    (t("recovery_bar"),     DUR - 0.3,                MUS / "sad-piano-reflections.mp3",       0.9, 2.2, 0.92, 0.0),    # 12% still missing & closing empty van ("How long could you...")
]

music = np.zeros(N, np.float32)
if ENABLE_MUSIC:
    for t0, t1, track, fi, fo, gain, off in segments:
        if not track.exists() or t1 <= t0:
            continue
        seg = loop_track(track, t1 - t0, fade_in=fi, fade_out=fo, offset_s=off) * gain
        i0 = int(t0 * SR)
        i1 = min(N, i0 + len(seg))
        music[i0:i1] += seg[:i1 - i0]

    # Smooth sidechain ducking: music sits cleanly audible under speech (-26 dB) and lifts warmly in pauses (-19 dB)
    win = int(0.18 * SR)
    env = np.convolve(np.abs(vox), np.ones(win, dtype=np.float32) / win, mode="same")
    speech_mask = np.clip((env - 0.012) / 0.045, 0.0, 1.0)
    duck_gain = 0.56 * (1.0 - speech_mask) + 0.24 * speech_mask
    music *= duck_gain

# 3. Layer crisp cartoon & documentary SFX synced to real cut timestamps!
sfx_bus = np.zeros(N, np.float32)
sfx_cache = {}

def add_sfx(fname, t_sec, gain=0.35, max_s=2.0):
    p = SFX / fname
    if not p.exists():
        return
    if fname not in sfx_cache:
        a = load_wav(p, max_s=max_s)
        pk = float(np.max(np.abs(a))) or 1.0
        sfx_cache[fname] = a / pk
    clip = sfx_cache[fname] * gain
    i0 = int(max(0.0, t_sec) * SR)
    i1 = min(N, i0 + len(clip))
    if i1 > i0:
        sfx_bus[i0:i1] += clip[:i1 - i0]

# Trigger tasteful SFX on matching shot/angle beats
for c in CUTS["cuts"]:
    key = f"{c['shot']}:{c['angle']}"
    ang = c["angle"]
    t = c["t"]
    if ang in ("van_open", "door_open"):
        add_sfx("door-slam.mp3", t + 0.15, 0.28, 1.2)
    elif ang in ("stamp_cu", "sar_cu", "stamp_ok", "tape_cu"):
        add_sfx("drum-impact-subtle.mp3", t + 0.25, 0.30, 1.0)
    elif ang in ("trunk_cu", "springs_cu", "tire_cu"):
        add_sfx("boing.mp3", t + 0.2, 0.20, 0.8)
    elif ang in ("phone_cu", "booth_cu"):
        add_sfx("camera-shutter.mp3", t + 0.1, 0.14, 0.6)
    elif ang in ("timer_cu", "vcr_hand", "vcr_cu"):
        add_sfx("dial-knob-spin.mp3", t + 0.15, 0.22, 1.0)
    elif ang in ("gavel_court", "gavel_cu"):
        add_sfx("door-hard-shut.mp3", t + 0.35, 0.32, 0.9)
    elif ang in ("cash_pile", "cash_slide", "coin_cu", "bling_cu"):
        add_sfx("coins-clink.mp3", t + 0.2, 0.18, 0.9)
    elif key in ("cold_hook:tape_cu", "normal_rule_split:cal_flip", "mckinney_hired:mckinney_hired_cut1", "trailer_to_mansion:mansion_wide", "nc_raids:mansion_wide"):
        add_sfx("dagger-woosh.mp3", t, 0.22, 0.7)

# Add subtle pop SFX whenever EVERYMAN/TELLER/COP banter starts
for t0, t1, sp in CUTS.get("lines", []):
    if sp != "NARRATOR":
        add_sfx("correct-ding.mp3", max(0.0, t0 - 0.08), 0.11, 0.4)

# 4. Combine & soft-limit, then master to -15 LUFS via ffmpeg loudnorm
raw_mix = np.tanh((vox + music + sfx_bus) * 0.95).astype(np.float32)
tmp = H / "mix_raw.wav"
with wave.open(str(tmp), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(raw_mix, -1, 1) * 32767).astype(np.int16).tobytes())

out_wav = H / "mix.wav"
subprocess.run([
    "ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp),
    "-af", "loudnorm=I=-15:TP=-1.5:LRA=7",
    "-ar", str(SR), "-ac", "1", str(out_wav)
], check=True)
tmp.unlink(missing_ok=True)
print(f"Built Paper Billions mix.wav ({DUR:.1f}s, continuous ducked music + SFX, -15 LUFS)")
