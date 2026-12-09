"""Build ~30-second Paper Billions Look Test draft audio + word clock + amp30 lip-sync + crisp SFX ($0 Kokoro).
Uses American conversational voices (am_michael narrator, af_heart teller, am_adam customer in line)."""
import json, pathlib, subprocess, wave, base64, re
import numpy as np
from kokoro_onnx import Kokoro

DIR = pathlib.Path(__file__).resolve().parent
MAIN = next(p for p in pathlib.Path(__file__).resolve().parents if (p / "_shared" / "toolkit").is_dir())  # repo root, found from this file
SFX = MAIN / "_shared/sound-pack/sfx"
SR = 24000

# 100% factual Mount Holly Bank scene (zero invented quotes on Michelle; banter strictly on unnamed TELLER + BYSTANDER in line)
LINES = [
    ("01", "NARRATOR", "am_michael", 1.06, "They had one simple rule. Just act normal."),
    ("02", "NARRATOR", "am_michael", 1.06, "It lasted forty-eight hours."),
    ("03", "NARRATOR", "am_michael", 1.05, "Monday morning, Michelle Chambers walks straight into NationsBank in Mount Holly with a bag full of cash."),
    ("04", "NARRATOR", "am_michael", 1.05, "She walks up to the counter and asks the teller a very specific question: how much cash triggers a federal report?"),
    ("05", "TELLER",   "af_heart",   1.04, "Anything over ten thousand dollars."),
    ("06", "BYSTANDER","am_adam",    1.08, "Wait... did she seriously just ask the bank where the alarm wire is?"),
    ("07", "NARRATOR", "am_michael", 1.06, "So she slides over ninety-five hundred dollars. Still wrapped in the original Loomis Fargo bank straps."),
    ("08", "TELLER",   "af_heart",   1.04, "Yeah... I'm definitely filing a report on that."),
    ("09", "NARRATOR", "am_michael", 1.05, "Asking where the tripwire is, then stepping five hundred dollars under it, has a federal name: structuring."),
]

# Find Kokoro model files
kokoro_dir = None
for cand in [
    MAIN / ".venv-voice",
    MAIN / "_shared" / "toolkit",
    MAIN / "_shared" / "models",
    pathlib.Path.home() / ".cache/kokoro",
    MAIN,
]:
    onnx = list(cand.rglob("kokoro*.onnx"))
    if onnx:
        kokoro_dir = onnx[0].parent
        onnx_path = onnx[0]
        voices_path = list(kokoro_dir.glob("voices*.bin"))[0]
        break
assert kokoro_dir is not None, "Could not locate kokoro onnx model!"
kok = Kokoro(str(onnx_path), str(voices_path))

GAP = 0.24
cursor = 0.18
timeline_lines = []
words = []
audio_segs = []

norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()

for lid, sp, voice, speed, text in LINES:
    samples, sr0 = kok.create(text, voice=voice, speed=speed, lang="en-us")
    samples = samples.astype(np.float32)
    if sr0 != SR:
        samples = np.interp(np.arange(int(len(samples) * SR / sr0)) / SR,
                            np.arange(len(samples)) / sr0, samples).astype(np.float32)
    # Trim leading/trailing silence tightly
    nz = np.where(np.abs(samples) > 0.008)[0]
    if len(nz):
        samples = samples[max(0, nz[0] - 800):min(len(samples), nz[-1] + 1200)]
    dur = len(samples) / SR
    t0, t1 = cursor, cursor + dur
    timeline_lines.append({"id": lid, "speaker": sp, "text": text, "t0": round(t0, 3), "t1": round(t1, 3)})
    audio_segs.append((t0, samples))
    # Character-weighted word timestamps inside the line
    toks = [x for x in text.split() if norm(x)]
    wts = [max(2, len(norm(x))) + (4 if x.endswith((".", "!", "?")) else 2 if x.endswith((",", ":", "—")) else 0) for x in toks]
    tot = sum(wts) or 1
    acc = 0
    for tok, wt in zip(toks, wts):
        words.append([norm(tok), round(t0 + dur * acc / tot, 3)])
        acc += wt
    cursor = t1 + (0.34 if lid in ("01", "02") else GAP)

total_dur = round(cursor + 0.65, 3)
N = int((total_dur + 0.2) * SR)
vox = np.zeros(N, np.float32)
for t0, seg in audio_segs:
    i0 = int(t0 * SR)
    i1 = min(N, i0 + len(seg))
    vox[i0:i1] += seg[:i1 - i0]

# Normalize voice RMS
va = vox[np.abs(vox) > 0.01]
if len(va):
    vox *= (0.18 / max(0.03, float(np.sqrt(np.mean(va ** 2)))))

# Compute 30 fps live lip-sync envelope
hop = SR // 30
n_fr = int(len(vox) // hop)
rms = np.sqrt(np.mean(vox[:n_fr * hop].reshape(n_fr, hop) ** 2, axis=1))
peak = max(0.08, float(np.percentile(rms, 98)))
amp_u8 = np.clip(rms / peak * 255.0, 0, 255).astype(np.uint8)
amp30 = base64.b64encode(amp_u8.tobytes()).decode("ascii")

# Layer crisp Paper Billions SFX (no music per owner preference)
sfx = np.zeros(N, np.float32)
def add_sfx(fname, t_sec, gain=0.30, max_s=1.8):
    p = SFX / fname
    if not p.exists():
        return
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-t", str(max_s), "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).copy()
    pk = float(np.max(np.abs(a))) or 1.0
    a = (a / pk) * gain
    i0 = int(max(0.0, t_sec) * SR)
    i1 = min(N, i0 + len(a))
    if i1 > i0:
        sfx[i0:i1] += a[:i1 - i0]

L = {x["id"]: x for x in timeline_lines}
add_sfx("dagger-woosh.mp3", L["02"]["t0"], 0.18, 0.6)
add_sfx("shop-door-bell.mp3", L["03"]["t1"] - 0.9, 0.24, 1.2)
add_sfx("paper-slide.mp3", L["07"]["t0"] + 0.5, 0.28, 1.0)
add_sfx("stamp-thud.mp3", L["09"]["t1"] - 0.85, 0.36, 0.8)

mix = np.tanh((vox + sfx) * 0.95).astype(np.float32)
raw_wav = DIR / "mix_raw.wav"
out_wav = DIR / "mix.wav"
with wave.open(str(raw_wav), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())

subprocess.run([
    "ffmpeg", "-y", "-v", "error", "-i", str(raw_wav),
    "-af", "loudnorm=I=-15:TP=-1.5:LRA=7",
    "-ar", str(SR), "-ac", "1", str(out_wav)
], check=True)
raw_wav.unlink()

meta = {
    "duration": total_dur,
    "lines": timeline_lines,
    "words": words,
    "amp30": amp30,
    "total_chars": sum(len(x[4]) for x in LINES),
}
(DIR / "meta.json").write_text(json.dumps(meta, indent=2))
(DIR / "meta.js").write_text("window.PB_META = " + json.dumps(meta) + ";\n")
print(f"Built pb_test audio: {total_dur:.2f}s, {len(LINES)} lines, {meta['total_chars']} chars")
for x in timeline_lines:
    print(f"  {x['id']} [{x['speaker']:9s}] {x['t0']:5.2f}-{x['t1']:5.2f} ({x['t1']-x['t0']:4.2f}s): {x['text'][:68]}")
