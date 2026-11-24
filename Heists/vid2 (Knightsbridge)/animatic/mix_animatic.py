"""Sound effects for the animatic (16 Nov 2026, user: "add sound effects"; v2 same day: "some are not heard at all").
Reads sfx.json, places every effect on the animatic's own clock (cuts.json), mixes it under narration.wav -> mix.wav.
render.py uses mix.wav when it exists. Times are ANCHORS, so a re-voice or re-cut never breaks them:
  "cut:SHOT:ANGLE"        start of the first cut with that key   ("cut:SHOT:ANGLE#2" = its 2nd visit)
  "word:SHOT:WORD"        the first spoken word starting with WORD inside that shot ("word:SHOT:WORD#2" = 2nd one)
  "shot:SHOT" / "end:SHOT" shot start / end;   any anchor may end in +0.4 or -0.2 (seconds)
LOUDNESS: the library files differ by up to 40 dB, so every file is level-matched first. "gain" is dB RELATIVE TO THE
VOICE: an effect at 0 dB peaks as loud as normal speech (loudest 0.4 s of the effect vs typical speech), a bed at 0 dB
has the same average level as speech. Typical: hits -3..-6, small actions -8..-12, label taps -16, beds -12..-18.
Entries:
  {"at": ANCHOR, "sfx": NAME, "gain": dB, "len": s, "peak": true (loudest point on the anchor),
   "src": s (start this far into the file), "fin": s (fade-in), "pan": [start, end] (-1 left .. 1 right), "rate": 0.85 (lower/slower)}
  {"bed": NAME, "from": ANCHOR, "to": ANCHOR, "gain": dB}     a looping ambience, faded in/out over 0.6 s
Under the narration effects dip 6 dB and beds 8 dB. The finished mix is raised to -16 LUFS with a -1 dBTP limiter (master step). Prints any sound that ends up buried: an effect > 17 dB or a bed > 22 dB under normal speech (dip included).
usage: mix_animatic.py"""
import json, re, pathlib, subprocess, numpy as np, wave
H = pathlib.Path(__file__).resolve().parent; ROOT = H.parents[3]; SFX = pathlib.Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/sound-pack/sfx")
D = json.load(open(H / "cuts.json")); CUTS, SHOTS, WORDS = D["cuts"], {s["id"]: s for s in D["shots"]}, D["words"]
SR = 48000; N = int((D["duration"] + 1) * SR); W4 = int(0.4 * SR)
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
db = lambda x: 20 * np.log10(max(float(x), 1e-9))

def anchor(a):
    m = re.match(r"(cut|word|shot|end):([^#+\-]+(?::[^#+\-]+)?)(?:#(\d+))?([+-][\d.]+)?$", a)
    if not m: raise SystemExit(f"bad anchor {a}")
    kind, key, nth, off = m.group(1), m.group(2), int(m.group(3) or 1), float(m.group(4) or 0)
    if kind == "cut":
        hits = [c["t"] for c in CUTS if f"{c['shot']}:{c['angle']}" == key]
    elif kind == "word":
        shot, w = key.split(":"); s = SHOTS[shot]; k = norm(w)
        hits = [t for x, t in WORDS if s["start"] - 0.01 <= t <= s["end"] and norm(x).startswith(k)]
    else:
        hits = [SHOTS[key]["start"] if kind == "shot" else SHOTS[key]["end"]]
    if len(hits) < nth: raise SystemExit(f"anchor not found: {a}")
    return hits[nth - 1] + off

def rms_windows(m, w=W4):  # RMS of consecutive w-sample windows of a mono signal
    k = len(m) // w
    return np.sqrt((m[:k * w].reshape(k, w) ** 2).mean(1)) if k else np.array([np.sqrt((m ** 2).mean())])
def peak_level(a): return rms_windows(a.mean(1)).max()                 # loudest 0.4 s
def avg_level(a):                                                       # average of the non-silent part
    r = rms_windows(a.mean(1)); r = r[r > r.max() * 0.05]; return np.sqrt((r ** 2).mean())

_cache = {}
def load(name, rate=1.0):
    k = (name, rate)
    if k not in _cache:
        af = ["-af", f"asetrate={int(SR * rate)},aresample={SR}"] if rate != 1.0 else []
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(SFX / f"{name}.mp3"), *af, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        _cache[k] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _cache[k]
def add(buf, a, start):
    if start < 0: a, start = a[-start:], 0
    a = a[:max(0, N - start)]; buf[start:start + len(a)] += a
def fade(a, fin, fout):
    a = a.copy(); i, o = min(int(fin * SR), len(a) // 2), min(int(fout * SR), len(a) // 2)
    if i: a[:i] *= np.linspace(0, 1, i)[:, None]
    if o: a[-o:] *= np.linspace(1, 0, o)[:, None]
    return a
def pan(a, p0, p1):
    p = np.linspace(p0, p1, len(a)); th = (p + 1) * np.pi / 4; m = a.mean(1)
    return np.stack([m * np.cos(th), m * np.sin(th)], 1).astype(np.float32) * np.sqrt(2)

# the voice first: its typical speech level is the reference
with wave.open(str(H / "narration.wav")) as w:
    vsr, ch = w.getframerate(), w.getnchannels(); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
v = v.reshape(-1, ch).mean(1) if ch > 1 else v
v = np.interp(np.arange(int(len(v) * SR / vsr)) / SR, np.arange(len(v)) / vsr, v).astype(np.float32)
voice = np.zeros((N, 2), np.float32); voice[:min(N, len(v))] = v[:N, None]
vr = rms_windows(voice[:, 0]); VREF = np.median(vr[vr > vr.max() * 0.1])

fx, beds = np.zeros((N, 2), np.float32), np.zeros((N, 2), np.float32); placed = []
for e in json.load(open(H / "sfx.json"))["events"]:
    g = 10 ** (e.get("gain", 0) / 20)
    if "bed" in e:
        t0, t1 = anchor(e["from"]), anchor(e["to"]); n = int((t1 - t0) * SR); src = load(e["bed"])
        if e.get("src"): src = src[int(e["src"] * SR):]
        reps = int(np.ceil(n / len(src))) + 1; a = np.concatenate([src] * reps)[:n]
        a = a * (VREF / avg_level(a))          # level-match the stretch actually used (some files start quiet)
        a = fade(a, 0.6, 0.6) * g; add(beds, a, int(t0 * SR)); placed.append((t0, e["bed"], "bed", a, int(t0 * SR))); continue
    a = load(e["sfx"], e.get("rate", 1.0))
    if e.get("src"): a = a[int(e["src"] * SR):]
    if e.get("len"): a = a[:int(e["len"] * SR)]
    a = a * (VREF / peak_level(a)) * g
    a = fade(a, e.get("fin", 0.01), min(0.4, len(a) / SR / 3) if e.get("len") else 0)
    if e.get("pan"): a = pan(a, *e["pan"])
    start = int(anchor(e["at"]) * SR)
    if e.get("peak"): env = np.convolve(np.abs(a).max(1), np.ones(480) / 480, mode="same"); start -= int(np.argmax(env))
    add(fx, a, start); placed.append((start / SR, e["sfx"], "fx", a, start))

# duck: envelope of the voice (30 ms attack, 0.45 s release)
env = np.abs(voice[:, 0]); hop = 480; e_ = env[:len(env) // hop * hop].reshape(-1, hop).max(1); on = (e_ > 0.02).astype(np.float32)
sm = np.zeros_like(on); att, rel = 1 - np.exp(-1 / 3), 1 - np.exp(-1 / 45)
for i in range(1, len(on)): sm[i] = sm[i - 1] + (on[i] - sm[i - 1]) * (att if on[i] > sm[i - 1] else rel)
duck = np.repeat(sm, hop); duck = np.pad(duck, (0, N - len(duck)), constant_values=0)[:N, None]
dfx, dbed = 1 - duck * (1 - 10 ** (-6 / 20)), 1 - duck * (1 - 10 ** (-8 / 20))   # 16 Nov: "the voice is too quiet"
mix = voice * 10 ** (2 / 20) + fx * dfx + beds * dbed   # 16 Nov: voice +2 dB ("a bit louder")
peak = np.abs(mix).max(); mix = mix * (0.95 / peak) if peak > 0.95 else mix
with wave.open(str(H / "mix.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
# audibility report: each sound's loudest 0.4 s (after ducking) vs the voice in the same stretch
rep = []
for t, name, kind, a, s0 in placed:
    s1 = min(N, s0 + len(a)); s0c = max(0, s0)
    if s1 - s0c < 480: continue
    d = (dbed if kind == "bed" else dfx)[s0c:s1, 0]; seg = a[s0c - s0:s1 - s0].mean(1) * d
    lv = (avg_level(np.stack([seg, seg], 1)) if kind == "bed" else rms_windows(seg).max())
    rel = db(lv) - db(VREF); rep.append((rel, t, name, kind))
quiet = [r for r in rep if r[0] < (-22 if r[3] == "bed" else -17)]   # allows for the dip under speech
# master: two-pass loudnorm to -16 LUFS integrated, true peak -1.5 dBTP
raw = H / "mix_raw.wav"; (H / "mix.wav").rename(raw)
LN = "loudnorm=I=-14:TP=-1.0:LRA=11"
m = subprocess.run(["ffmpeg", "-i", str(raw), "-af", LN + ":print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1]); I = float(j["input_i"]); lift = -14 - I
af = LN + f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", str(H / "mix.wav")], check=True)
raw.unlink(); print(f"master: {I:.1f} LUFS -> -14, lift {lift:+.1f} dB")
print(f"mix.wav {N / SR:.1f} s, {len(placed)} sounds, peak {peak:.2f}; voice ref {db(VREF):.1f} dBFS")
for rel, t, name, kind in sorted(quiet, key=lambda r: r[1]): print(f"  buried {t:7.2f}s {name:<20} {kind:<3} {rel:+.1f} dB vs voice")
json.dump([dict(t=round(t, 2), sfx=n, kind=k, rel=round(r, 1)) for r, t, n, k in rep], open(H / "build_levels.json", "w"))
