#!/usr/bin/env python3
"""ONE-MINUTE SOUND TEST, Hard Things 7:30.0-8:31.3 (scenes p34-p38), the StarCraft chapter 1 way (owner 11 Dec 2026:
"Yes, test one minute", after "the timing of the cues is better but the sound effects still suck").

What changes against the automatic mix (story-kit mix.py), and why (StarCraft S01_backwater/sound/mix.py is the model):
  1. Every cue is written here by hand: its sound, its own level (dB against the voice's active level), its own length (cap)
     with a 0.12 s fade, and a plain reason. No class levels, no blanket -6 dB under speech, no spacing drops: every visible
     action sounds; runs vary by take + pitch instead of being thinned.
  2. Each place has a real background (never a drone or hiss: owner 10 Dec "some weird wind blowing in the background"):
     the lab = a quiet office room, the home (kitchen, hall) = a quiet night city through the window, the dark scale room =
     music only. Beds change on the cut (0.2 s crossfade).
  3. Quiet music under everything, lower while the narrator speaks (a smooth speech gate), like chapter 1's sidechain.
  4. Contacts are layered: a landing = the hit + the pan's creak after it.
Unchanged: the voice (build/stems.npz 'vo', already compressed + presence EQ), the clarity cut under speech (owner's 9 dB),
the never-cover-a-word cap, and the master: the full film's fixed gain (mix_report master gain) + the same limiter.
Times come from build/sfx.json (the scenes' own sfx() calls); nothing is typed by hand except which cue gets which sound.

Run from Animation/:  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/test_minute.py" [piano|doc]
Writes animatic/out/test_minute/{after_<music>.wav, before.mp4, after_<music>.mp4, report_<music>.json}. Media: never in git.
"""
import sys, json, subprocess
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/_shared/story-kit/tools")
import kit, mix as M
sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/.claude/skills/sound-design/scripts")
import design as sd

SR = 48000
A, B = 450.03, 511.33                      # p34's first frame to p39's first frame (cuts on both ends)
PAD = 2.0                                  # mixed with 2 s either side so tails and fades are real, then cut
v = kit.video("2D/Psychology/vid1 (Hard Things)"); S = kit.story(v); mx = M.Mixer(v, S); BLD = v / "animatic/build"
OUT = v / "animatic/out/test_minute"; OUT.mkdir(parents=True, exist_ok=True)
V = mx.voice_db                            # the voice's active level (-19.9)
PACK = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/_shared/sound-pack")
MUSIC = {"piano": (PACK / "music/sad-piano-reflections.mp3", 20.0), "doc": (PACK / "music/documentary-discover.mp3", 0.0)}
which = sys.argv[1] if len(sys.argv) > 1 else "piano"

def file(n): return PACK / "made/earth/footstep-stone-b.wav" if n == "footstep-stone-b" else mx.file(n)
def load(f): return M.load_audio(f)

# ------------------------------------------------------------------ the scenes' own cue times (pre-swap names)
EV = sorted([e for e in json.loads((BLD / "sfx.json").read_text()) if A - 1 <= e["t"] < B], key=lambda e: e["t"])
def times(name, t0, t1): return [e["t"] for e in EV if e["name"] == name and t0 <= e["t"] < t1]
def one(name, t0, t1):
    x = times(name, t0, t1); assert len(x) == 1, (name, t0, t1, x); return x[0]

# ------------------------------------------------------------------ cues: (t, sound, dB vs voice, cap s, snap, cents, why)
# snap: 'hit' = first strong transient on the frame; 'on' = the sound's start on the frame (moves, swells, pens)
FX = []
def fx(t, n, db, cap, snap, why, cents=0): FX.append(dict(t=t, n=n, db=db, cap=cap, snap=snap, cents=cents, why=why))
# p34 h3_bell (dark scale room): 'now?' pops into a bell, it rings, it lifts off its peg and lands on the reward pan
fx(one("pop-explainer", 450, 453), "pop-explainer", -13, 0.2, "hit", "'now?' pops into a bell")
fx(one("service-bell", 450, 453), "service-bell", -12, 0.75, "hit", "the bell rings (cut short: 'choice' follows)")
fx(one("hook-lift", 450, 453), "hook-lift", -17, 0.35, "on", "the bell lifts off its peg")
t = one("wood-hard-hit", 450, 453)
fx(t, "wood-hard-hit", -9, 0.3, "hit", "CONTACT: it lands on the reward pan")
fx(t + 0.06, "scale-creak-rest", -21, 0.7, "on", "the pan dips under it (tail layer)")
# p34 h3_eight (home kitchen): the minute hand hits twelve, the plate is set in the sink, two steps; h3_lid: the laptop lid
fx(one("wall-clock-tick", 453, 454), "clock-tick-2", -11, 0.3, "hit", "the kitchen clock's minute hand hits twelve")
fx(one("metal-plate-drop", 454, 455), "plate-rack", -12, 0.5, "hit", "the plate is set in the sink rack")
for k, t in enumerate(times("wood-porch-step", 454, 456)): fx(t, ["footstep-stone", "footstep-stone-b"][k % 2], -17, 0.3, "hit", "a step across the kitchen floor")
fx(one("paper-slide", 455.5, 456.5), "laptop-lid", -14, 0.6, "on", "the laptop lid lifts (was a paper slide)")
# p34 h3_lines / h3_finish / h3_drawers / h3_path (lab hall)
fx(one("footsteps-tunnel", 458, 459), "walk-indoor", -18, 1.5, "on", "the lines of people walk forward")
fx(one("chalk-tick", 460.5, 461.5), "chalk-tick", -15, 0.25, "hit", "the green check")
for k, t in enumerate(times("pop-bubble", 461, 463)): fx(t, "pop-bubble", -20, 0.2, "hit", "a card-carrier crosses", cents=(-80, 60)[k])
fx(one("chalk-tick", 463.5, 464.5), "chalk-tick-b", -15, 0.25, "hit", "the checks chalk onto the drawers")
for k, t in enumerate(times("grass-step", 466, 469)):
    fx(t, ["footstep-stone", "footstep-stone-b"][k % 2], -21 - (k % 2), 0.25, "hit", "a footprint appears on the path", cents=(0, -60, 40)[k % 3])
# p35 h4_title (home hall): four tally strokes on 'Four.'
fx(one("chalk-tick", 468.9, 469.5), "chalk-tick", -14, 0.3, "hit", "the four tally strokes")
# p36 h4_reel (scale room): the reel winds, the string tightens, the report stops near the scale
fx(one("rewind-tape-fast", 473.5, 474.5), "rewind-tape-fast", -19, 0.6, "on", "the reel starts winding")
fx(one("creak-ship-hull", 474, 475), "scale-creak-rest", -18, 0.8, "on", "the string tightens")
fx(one("metal-tap-pin", 475.5, 476), "metal-tap-pin", -14, 0.25, "hit", "the report stops near the scale")
# p37 (room + hall): the report lifts in its light; the chalk clock ticks; a pebble lands on the cost pan with each tick
fx(one("metal-tap-pin", 480, 480.5), "hook-lift-b", -17, 0.4, "on", "the report lifts in its light (a lift, not a tap)")
for k, t in enumerate(times("wall-clock-tick", 481.5, 484)): fx(t, f"clock-tick-{k % 3 + 1}", -13, 0.3, "hit", "the chalk clock ticks")
PEB = ["lock-tap", "lock-tap-b", "metal-tap-pin", "lock-tap-b"]
for k, t in enumerate(times("wall-clock-tick", 484.4, 489)):
    fx(t, f"clock-tick-{(k + 1) % 3 + 1}", -20, 0.12, "hit", "the clock ticks (each one, quiet, short)", cents=(0, 40, -40)[k % 3])
for k, t in enumerate(times("lock-tap", 484.4, 489)):
    fx(t, PEB[k % 4], -15 - (k % 2) * 2, 0.22, "hit", "a pebble lands on the cost pan (each one; 4 takes + pitch)", cents=(0, -90, 70, -40, 110)[k % 5])
fx(one("chalk-tick", 488.8, 489.2), "chalk-tick", -14, 0.3, "hit", "the first progress tally")
for k, t in enumerate(times("chalk-line", 491.5, 494.2)):
    fx(t, ["chalk-tick-b", "chalk-tick"][k % 2], -25, 0.1, "hit", "a tally chalks on (soft, short: no scribble)", cents=(0, 80, -60)[k % 3])
fx(one("hook-lift", 494.5, 495), "hook-lift", -15, 0.35, "on", "the tally weight lifts off peg four")
t = one("metal-plate-drop", 495, 495.6)
fx(t, "brass-weight", -9, 0.45, "hit", "CONTACT: it lands on the reward pan")
fx(t + 0.06, "scale-creak-rest", -20, 0.8, "on", "the reward pan dips (tail layer)")
fx(one("chalk-tick", 496, 496.3), "chalk-tick-b", -15, 0.3, "hit", "the green check")
# p38 (lab): tallies, the walkers, the notebook, the office pens, the page, 'progress', the check
for k, t in enumerate(times("chalk-tick", 498.2, 498.8)): fx(t, ["chalk-tick", "chalk-tick-b"][k % 2], -18, 0.14, "hit", "a tally each", cents=(0, 60, -50)[k])
for k, t in enumerate(times("wood-porch-step", 500, 501.5)): fx(t, ["footstep-stone", "footstep-stone-b"][k % 2], -17, 0.3, "hit", "the walkers step up the line", cents=(0, 0, -50, -50)[k])
fx(one("chalk-tick", 500.7, 501), "chalk-tick", -15, 0.25, "hit", "'goals' check")
fx(one("pen-writing", 503.5, 504), "pen-writing", -17, 0.6, "on", "the notebook is written in")
fx(one("pen-writing", 506, 506.5), "pen-writing", -21, 0.6, "on", "the office pens write", cents=-120)
fx(one("paper-page-big", 508.5, 509), "paper-page-big", -15, 0.5, "on", "the page is lifted into frame")
fx(one("pen-writing", 509, 509.5), "pen-writing", -16, 0.7, "on", "'progress' is written", cents=80)
fx(one("pen-signing", 509.5, 510), "pen-signing", -16, 0.45, "on", "the green check")
fx(one("pen-writing", 510, 510.5), "pen-writing", -18, 0.6, "on", "'a small step' is written", cents=-60)

# ------------------------------------------------------------------ beds: (t0, t1, sound, dB vs voice, why)  0.2 s fades on cuts
sh = {s["id"]: s for s in json.loads((BLD / "timeline.json").read_text())["shots"]}
def view(s, vn): return next((x["t"], x["t1"]) for x in sh[s]["views"] if x["v"] == vn)
BEDS = [(view("p34", "h3_eight")[0], view("p34", "h3_lid")[1], "city-night", -30, "home kitchen + desk at night: the city far off through the window"),
        (view("p34", "h3_lines")[0], sh["p34"]["t1"], "office-ambience", -31, "the lab hall: a quiet room of people"),
        (sh["p35"]["t0"], sh["p35"]["t1"], "city-night", -32, "the home hall at night"),
        (sh["p38"]["t0"], sh["p38"]["t1"], "office-ambience", -29, "the lab with people at their desks")]
# p37's hall views and p34's laptop insert: they are home too
for vn in ("h4_first", "h4_glow"):
    try: BEDS.append((*view("p37", vn), "city-night", -32, "the home hall at night (p37)"))
    except StopIteration: pass

# ------------------------------------------------------------------ build
T0 = A - PAD; n = int((B - A + 2 * PAD) * SR)
st = np.load(BLD / "stems.npz"); vo = st["vo"].astype(np.float32)[int(T0 * SR): int(T0 * SR) + n]
fxb = np.zeros(n, np.float32); bed = np.zeros(n, np.float32); rep = []
cache = {}
for c in FX:
    if c["n"] not in cache: cache[c["n"]] = load(file(c["n"]))
    a = cache[c["n"]]
    if c["cents"]: a = M.pitch(a, c["cents"])
    env = np.convolve(np.abs(a), np.ones(SR // 200) / (SR // 200), mode="same"); top = env.max()
    if c["snap"] == "hit": j = int(np.argmax(env > top * 0.5)); pk = j + int(np.argmax(env[j: j + int(0.04 * SR)])); lead = 0.02
    else: pk = int(np.argmax(env > top * 0.1)); lead = 0.02
    h0 = max(0, pk - int(lead * SR)); a = a[h0:].copy(); pk -= h0
    fi = min(len(a), int(0.003 * SR)); a[:fi] *= np.linspace(0, 1, fi)
    a = a[: int(c["cap"] * SR)].copy(); fl = min(len(a), int(0.12 * SR)); a[len(a) - fl:] *= np.linspace(1, 0, fl)
    g = 10 ** ((V + c["db"] - mx.level(c["n"], cache[c["n"]])) / 20)
    a = sd.clip_peaks(a * g, SR, 12.0)
    i0 = int((c["t"] - T0) * SR) - pk
    fxb[max(0, i0): i0 + len(a)] += a[max(0, -i0): n - i0]
    rep.append({"t": round(c["t"], 3), "sound": c["n"], "db_vs_voice": c["db"], "len_s": round(len(a) / SR, 2), "cents": c["cents"], "why": c["why"]})
for t0, t1, nm, db, why in BEDS:
    src = load(file(nm)); i0, i1 = int((t0 - T0) * SR), int((t1 - T0) * SR); L = i1 - i0
    a = M.Mixer.loop(src[int(3 * SR):], L) * 10 ** ((V + db - mx.level(nm, src)) / 20)   # skip each file's first 3 s (its fade-in)
    g = np.ones(L); fl = int(0.2 * SR); g[:fl] = np.linspace(0, 1, fl); g[-fl:] = np.linspace(1, 0, fl); bed[i0:i1] += a * g
    rep.append({"bed": nm, "t0": round(t0, 2), "t1": round(t1, 2), "db_vs_voice": db, "why": why})
# music: steady, ducked 7 dB while the narrator talks (30 ms attack, 0.3 s hold, smooth 0.25 s), 1.5 s fades at the clip's ends
mf, m0 = MUSIC[which]; mu = load(mf)[int(m0 * SR): int(m0 * SR) + n]; mu = np.pad(mu, (0, n - len(mu)))
mu = mu * 10 ** ((V - 15 - mx.level(mf.stem, load(mf))) / 20)
hop = SR // 20
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
talk = np.zeros(n, np.float32)
for i in range(0, n - hop, hop):
    if db(vo[i:i + hop]) > -45: talk[i:i + hop + int(0.3 * SR)] = 1
talk = np.clip(np.convolve(talk, np.ones(int(0.25 * SR)) / int(0.25 * SR), mode="same"), 0, 1)
mu = mu * 10 ** (-7 * talk / 20)
fe = int(1.5 * SR); mu[:int(PAD * SR)] = 0; mu[int(PAD * SR): int(PAD * SR) + fe] *= np.linspace(0, 1, fe)
bg = fxb + bed + mu
cap = np.ones(n, np.float32)                                     # never cover a word: background stays 4 dB+ under the voice
for i in range(0, n - hop, hop):
    dv, dbk = db(vo[i:i + hop]), db(bg[i:i + hop])
    if dv > -35 and dbk > dv - 4: cap[i:i + hop] = 10 ** ((dv - 4 - dbk) / 20)
cap = np.convolve(cap, np.ones(int(0.04 * SR)) / int(0.04 * SR), mode="same")
clar = S["sound"]["clarity"]; w = sd.speech_weight(vo, SR)
bg = sd.clarity_carve(bg * cap, w, SR, clar.get("cut_db", 9), clar.get("lo", 800), clar.get("hi", 5000))
raw = OUT / f"raw_{which}.wav"; sf.write(raw, vo + bg, SR, subtype="FLOAT")
gain = json.loads((BLD / "mix_report.json").read_text())["master"]["gain"]
full = OUT / f"full_{which}.wav"; sd.master(raw, full, SR, fixed_gain=gain, tp=S["sound"]["true_peak"])
fin = load(full)[int(PAD * SR): int(PAD * SR) + int((B - A) * SR)]
fe = int(0.05 * SR); fin[-fe:] *= np.linspace(1, 0, fe)
sf.write(OUT / f"after_{which}.wav", fin, SR, subtype="PCM_24"); raw.unlink(); full.unlink()
(OUT / f"report_{which}.json").write_text(json.dumps({"window": [A, B], "music": mf.name, "fixed_gain_db": gain, "cues": len(FX), "cues": rep}, indent=1))
print("wrote", OUT / f"after_{which}.wav", len(FX), "cues,", len(BEDS), "beds, music", mf.name)
