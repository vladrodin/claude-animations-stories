"""Mix for the Loomis Fargo animatic (rewritten 24 Nov 2026 for the 2D base SOUND.md). No music: voice, effects and ambience beds only.
Reads narration.wav (from build_cuts.py) and sfx.json (from sfx_plan.py); sounds come from _shared/sound-pack/sfx ($0).
- every effect is RMS-matched to the voice and placed at its "gain" in dB relative to the narration; beds fade in and out over 0.6 s
- while the voice speaks, effects and beds drop 6 dB; then the gate is checked: the voice sits 15 dB or more over everything else
  (median of 100 ms speech frames) and the background is louder than the voice in under 1 % of speech frames
- master: limiter on the few peaks, then two-pass loudnorm to -14 LUFS integrated, true peak -1.5 dBTP on the wav (the mp4 must measure under -1 dBTP)
Writes mix.wav and mix_report.json."""
import json, pathlib, subprocess
import numpy as np, wave

H = pathlib.Path(__file__).resolve().parent
ROOT = next(p for p in H.parents if (p / "_shared" / "toolkit").is_dir())  # repo root, found from this file
SFX = ROOT / "_shared/sound-pack/sfx"
SR = 48000
CUTS = json.loads((H / "cuts.json").read_text())
PLAN = json.loads((H / "sfx.json").read_text())
N = int((float(CUTS["duration"]) + 1.0) * SR)
VREF = 0.175   # speech RMS the voice is set to; effect gains are relative to it


def load(path, max_s=None):
    cmd = ["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SR)] + (["-t", str(max_s)] if max_s else []) + ["-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()


def rms(a):
    a = a[np.abs(a) > 1e-4]
    return float(np.sqrt(np.mean(a ** 2))) if len(a) else 1e-6


vox = load(H / "narration.wav"); vox = np.pad(vox, (0, max(0, N - len(vox))))[:N]
vox *= VREF / max(0.02, rms(vox[np.abs(vox) > 0.01]))

fx = np.zeros(N, np.float32); cache = {}; missing = set()
for e in PLAN["events"]:
    p = SFX / e["sfx"]
    if not p.exists(): missing.add(e["sfx"]); continue
    key = (e["sfx"], e["len"])
    if key not in cache:
        a = load(p, e["len"] + 0.05); f = min(len(a), int(0.04 * SR))
        if f: a[-f:] *= np.linspace(1, 0, f, dtype=np.float32)
        cache[key] = a / rms(a) * VREF
    clip = cache[key] * 10 ** (e["gain"] / 20)
    i0 = int(max(0.0, e["t"]) * SR); i1 = min(N, i0 + len(clip)); fx[i0:i1] += clip[:i1 - i0]
for b in PLAN["beds"]:
    p = SFX / b["sfx"]
    if not p.exists(): missing.add(b["sfx"]); continue
    src = load(p); want = int((b["to"] - b["from"]) * SR)
    if want <= 0: continue
    seg = np.tile(src, want // len(src) + 2)[:want]; seg = seg / rms(seg) * VREF * 10 ** (b["gain"] / 20)
    fd = min(int(0.6 * SR), want // 3); seg[:fd] *= np.linspace(0, 1, fd); seg[-fd:] *= np.linspace(1, 0, fd)
    i0 = int(b["from"] * SR); fx[i0:i0 + want] += seg[:N - i0]

# effects 6 dB under while the voice speaks (smooth envelope: 30 ms attack, 0.45 s release)
K = SR // 1000; nk = N // K   # the envelope runs at 1 kHz, then is stretched back to the sample rate
env = np.convolve(np.abs(vox[:nk * K]).reshape(nk, K).mean(1), np.ones(120) / 120, mode="same")
speech = (env > 0.02).astype(np.float32)
sm = np.copy(speech); a_, r_ = np.exp(-1 / 30), np.exp(-1 / 450)
for i in range(1, nk):   # one-pole attack/release on the speech mask
    k = a_ if speech[i] > sm[i - 1] else r_
    sm[i] = k * sm[i - 1] + (1 - k) * speech[i]
sm = np.pad(np.repeat(sm, K), (0, N - nk * K), mode="edge")
fx *= 1 - 0.5 * sm

# gate: voice vs everything else in 100 ms speech frames
hop = SR // 10; nf = N // hop
vf = np.sqrt(np.mean(vox[:nf * hop].reshape(nf, hop) ** 2, axis=1)) + 1e-9
bf = np.sqrt(np.mean(fx[:nf * hop].reshape(nf, hop) ** 2, axis=1)) + 1e-9
sp = vf > 0.05
ratio = 20 * np.log10(vf[sp] / bf[sp])
gate = {"median_voice_over_bg_db": round(float(np.median(ratio)), 1), "bg_louder_pct": round(float(np.mean(ratio < 0) * 100), 2)}

raw = np.tanh(vox + fx).astype(np.float32); tmp = H / "mix_raw.wav"
with wave.open(str(tmp), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(raw, -1, 1) * 32767).astype(np.int16).tobytes())
# two-pass loudnorm; a limiter first so the few loud peaks do not hold the whole film under -14 LUFS
LIM = "alimiter=limit=0.35:attack=2:release=60:level=false,"
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(tmp), "-af", LIM + "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                   capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = LIM + (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), "-af", af, "-ar", str(SR), "-ac", "1", str(H / "mix.wav")], check=True)
tmp.unlink(missing_ok=True)
rep = {"events": len(PLAN["events"]), "beds": len(PLAN["beds"]), "missing_sounds": sorted(missing), **gate,
       "gate_ok": gate["median_voice_over_bg_db"] >= 15 and gate["bg_louder_pct"] < 1}
(H / "mix_report.json").write_text(json.dumps(rep, indent=1)); print("mix.wav", rep)
