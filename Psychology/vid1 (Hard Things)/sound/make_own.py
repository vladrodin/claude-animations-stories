"""Hard Things: build the one-shot sounds of the sound-effects fix (10 Dec 2026, owner: "some sound effects repeat too fast ...
not on cue ... not quality") into sound/own/ (media, git-ignored; this script rebuilds them). Free: cuts and repairs of files we own.
Run from Animation/:  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/make_own.py"
  - clock-tick-1..3   single ticks cut from the 23 s wall-clock-tick loop (each cue used to play 2-3 ticks, 1.1 s early)
  - walk-indoor / run-indoor   dry wooden-floor walk (0.5 s steps) and run (0.28 s) from wood-porch-step takes; replaces the
                      tunnel-reverb footsteps-tunnel on indoor walks
  - <name>-b          the other PixelLab take of each owner-approved sound (sound/pixellab/), trimmed like the pick: variants
  - wood-porch-step-b, lock-tap-b   pitched-down copies (a heavier step, a lower tap) so runs alternate between real takes
  - footstep-stone, stone-knock-hollow   copied in from _shared/sound-pack/made (the mixer finds own/ + sfx/ only)
  - door-creak        a door's creak (first 1.3 s of scale-creak-rest) for the doors that used the 91 %-sub, clipped creak-door-wind
  - pulse-thud        a mid-range soft thump (stamp-thud 3 semitones down) for the zoom pulses that used the 93 %-sub drum-impact-subtle
  - <pack name>       de-clipped copies of the pack files with real flat tops (metal-tool-drop, pop-explainer, wood-porch-step;
                      own/ wins over the pack)
"""
import sys, json, pathlib
import numpy as np, soundfile as sf
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "_shared/story-kit/tools"))
import mix as M
from scipy.interpolate import CubicSpline
SR = M.SR; V = pathlib.Path(__file__).resolve().parents[1]; OWN = V / "sound/own"; PX = V / "sound/pixellab"; PACK = ROOT / "_shared/sound-pack"

def env(a, w=SR // 200): return np.convolve(np.abs(a), np.ones(w) / w, mode="same")
def fade(a, fin=0.002, fout=0.03):
    a = a.copy(); i = min(len(a), int(fin * SR)); o = min(len(a), int(fout * SR))
    if i: a[:i] *= np.linspace(0, 1, i)
    if o: a[-o:] *= np.linspace(1, 0, o)
    return a
def trim(a, lead=0.01, floor=0.01, tail=0.05):         # onset (10 % of peak) - lead .. last point over floor + tail
    e = env(a); m = e.max(); s = max(0, int(np.argmax(e > m * 0.1)) - int(lead * SR)); t = int(np.nonzero(e > m * floor)[0][-1]) + int(tail * SR)
    return fade(a[s:t])
def put(name, a, peak_db=None):
    if peak_db is not None: a = a * 10 ** ((peak_db - 20 * np.log10(np.abs(a).max() + 1e-12)) / 20)
    sf.write(OWN / f"{name}.wav", a.astype(np.float32), SR, subtype="PCM_24"); made.append((name, round(len(a) / SR, 2)))
def pk_db(a): return 20 * np.log10(np.abs(a).max() + 1e-12)
def flat_runs(a, n=4):                                  # flat tops: n+ samples in a row within 5 % of the file's maximum (mp3 ripples a clipped top)
    m = np.abs(a).max(); hot = np.abs(a) >= m * 0.95; runs, i = [], 0
    while i < len(a):
        if hot[i]:
            j = i
            while j < len(a) and hot[j] and np.sign(a[j]) == np.sign(a[i]): j += 1
            if j - i >= n: runs.append((i, j))
            i = j
        else: i += 1
    return runs
def declip(a):                                          # rebuild each flat top with a cubic through the good samples around it
    a = a.copy()
    for i, j in flat_runs(a):
        L = max(0, i - 4); R = min(len(a), j + 4); xs = np.r_[np.arange(L, i), np.arange(j, R)]
        if len(xs) >= 4: a[i:j] = CubicSpline(xs, a[xs])(np.arange(i, j))
    return a * (0.89 / max(1e-9, np.abs(a).max()))      # -1 dBFS: headroom for the rebuilt peaks
made = []

# 1 clock ticks
a = M.load_audio(PACK / "sfx/wall-clock-tick.mp3"); e = env(a); m = e.max(); hits = []; i = 0
idx = np.nonzero(e > m * 0.3)[0]
for k in idx:
    if not hits or k - hits[-1] > int(0.3 * SR): hits.append(k)
gaps = np.diff(hits); mid = len(hits) // 2
peaks = [e[h:h + int(0.03 * SR)].max() for h in hits]; med = np.median(peaks)
start = next(i for i in range(mid, len(hits) - 3) if all(abs(20 * np.log10(peaks[i + d] / med)) < 2 for d in range(3)))
for d in range(3):
    h = hits[start + d]; on = h - int(0.005 * SR); end = min(hits[start + d + 1] - int(0.02 * SR), h + int(0.35 * SR))
    put(f"clock-tick-{d + 1}", fade(a[on:end], 0.001, 0.04), -6)
print("clock: ticks found", len(hits), "median gap", round(float(np.median(gaps)) / SR, 3), "s; cut", start, start + 1, start + 2)

# 2 indoor walk / run from wood-porch-step takes
st = trim(M.load_audio(PACK / "sfx/wood-porch-step.mp3"), 0.005); st = st / np.abs(st).max()
def walk(step_s, n, cents, dbs):
    out = np.zeros(int((step_s * (n - 1) + 0.5) * SR), np.float32)
    for k in range(n):
        s = M.pitch(st, cents[k % len(cents)]) * 10 ** (dbs[k % len(dbs)] / 20); i0 = int(k * step_s * SR); out[i0:i0 + len(s)] += s[: len(out) - i0]
    return fade(out)
put("walk-indoor", walk(0.5, 3, [-40, 70, -110], [0, -2.5, -1]), -6)
put("run-indoor", walk(0.28, 6, [60, -50, 120, -90, 30, -20], [0, -2, -1, -3, -1, -2]), -6)

# 3 the other PixelLab take of each approved sound
OTHER = {"chalk-tick": "05_chalk_tick_a", "brass-weight": "08_brass_weight_b", "iron-weight": "09_iron_weight_a", "beam-clunk": "10_beam_clunk_a",
         "plate-rack": "12_plate_rack_b", "hook-lift": "19_hook_lift_a", "glass-tone": "18_glass_tone_b", "cloth-wipe": "17_cloth_wipe_a",
         "spray-squirt": "16_spray_b", "tap-drip": "11_tap_drip_b", "ink-drop": "20_ink_drop_b", "laptop-lid": "13_laptop_lid_a"}
for name, take in OTHER.items():
    pick = M.load_audio(OWN / f"{name}.wav"); b = M.load_audio(PX / f"{take}.wav")
    put(f"{name}-b", trim(b), min(-1.0, pk_db(pick)))

# 4 pitched copies, copies from made/, door creak, pulse thud
put("wood-porch-step-b", fade(M.pitch(st, -170)), -6)
lt = M.load_audio(PACK / "sfx/lock-tap.mp3"); put("lock-tap-b", trim(declip(M.pitch(lt, -220)), 0.005), -3)
for f in ("made/earth/footstep-stone.wav", "made/props/stone-knock-hollow.wav"):
    put(pathlib.Path(f).stem, trim(M.load_audio(PACK / f), 0.005), -3)
cr = M.load_audio(OWN / "scale-creak-rest.wav"); cr = cr[int(np.argmax(env(cr) > env(cr).max() * 0.1)):]; put("door-creak", fade(cr[: int(1.3 * SR)], 0.01, 0.25), -6)
put("pulse-thud", trim(M.pitch(M.load_audio(PACK / "sfx/stamp-thud.mp3"), -300), 0.005), -3)

# 5 de-clipped copies of clipped pack files used in this video
# Only files whose flat tops are real clipping in the mid/high range (10 Dec audit): a sub-heavy file (drum-impact-subtle,
# suspense-bass) stays above 95 % of its peak for many samples naturally, so the run test alone would flag it wrongly.
for nm in ("metal-tool-drop", "pop-explainer", "wood-porch-step"):
    f = PACK / f"sfx/{nm}.mp3"
    if not f.exists() or (OWN / f"{nm}.wav").exists() and nm not in [x[0] for x in made]: continue
    a = M.load_audio(f); r = flat_runs(a)
    if r and max(j - i for i, j in r) >= 8: put(nm, declip(a)); print(f"declip {nm}: {len(r)} flat tops, longest {max(j - i for i, j in r)} samples")
print(json.dumps(made))
