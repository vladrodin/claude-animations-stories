#!/usr/bin/env python3
"""HAND MIX, Hard Things (owner 11 Dec 2026: the one-minute A/B, sound/test_minute.py, won; then "We do not need background music").
The test minute's method over the whole film (0 - end of picture), or over one scene for polishing (--scene pNN):
  - every cue from sound/cues/<scene>.json (drafted by draft_cues.py, then polished by hand): its own sound, level vs the
    voice's active level, length cap + 0.12 s fade, snap ('hit' = first strong transient on the frame, 'on' = its start),
    pitch; "n": null rows are deliberate silences (owner bans: chalk scribble on words, erasers);
  - a real room bed per place from sound/beds.json (never drone / hiss / wind), 0.2 s fades on the cuts; back-to-back
    beds of the same sound and level are one continuous bed (no dip or restart on a cut inside one place);
  - NO background music (beds.json "music": null). The code that loops a track at its most self-similar 3 s windows stays,
    only for a future owner request (beds.json "music": {file, start_s, db, duck_db});
  - the two designed beam slams (sound/moments.json, p04 + p14) exactly as the story-kit mixer builds them;
  - never cover a word (background 4 dB+ under the voice), the owner's 9 dB clarity cut, voice comp + presence EQ,
    master to story.json's -14 LUFS / true peak.
Sounds are found by name in: the video's sound/own, the shared sfx folder, then _shared/sound-pack/library.json (made/ etc.).
Every scene cue (build/sfx.json) must have a row in its scene's cue list (coverage check: stops if one is missing).
Run from Animation/:
  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/hand_mix.py"              whole film -> animatic/build/hand/{mix.wav,report.json,stems.npz}
  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/hand_mix.py" --scene p05  one scene (2 s either side), no master:
      prints and writes animatic/packs/sound/p05/mix_check.txt: per cue its level against the talking voice in the finished
      mix (after the never-cover cap and the clarity cut), BURIED if 20 dB+ under talking voice, and the scene's dead air.
Media: never in git.
"""
import sys, json, glob
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/_shared/story-kit/tools")
import kit, mix as M
sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/.claude/skills/sound-design/scripts")
import design as sd

SR = 48000
ANIM = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation")
v = kit.video("2D/Psychology/vid1 (Hard Things)"); S = kit.story(v); mx = M.Mixer(v, S); BLD = v / "animatic/build"
HERE = v / "sound"; V = mx.voice_db
PACK = ANIM / "_shared/sound-pack"; LIB = json.loads((PACK / "library.json").read_text())
END = 617.033333                                              # the uploaded picture's length (hard_things_sketch.mp4)
shots = json.loads((BLD / "timeline.json").read_text())["shots"]
SCENE = sys.argv[sys.argv.index("--scene") + 1] if "--scene" in sys.argv else None
if SCENE:
    sh = next(s for s in shots if s["id"] == SCENE); T0, T1 = max(0.0, sh["t0"] - 2), min(END, sh["t1"] + 2)
    OUT = v / "animatic/packs/sound" / SCENE
else:
    T0, T1 = 0.0, END; OUT = BLD / "hand"
OUT.mkdir(parents=True, exist_ok=True)
n = int((T1 - T0) * SR)

def file(nm):
    f = mx.file(nm)
    if f.exists(): return f
    if nm in LIB: return ANIM / LIB[nm]["file"]
    return f
_c = {}
def load(f):
    f = str(f)
    if f not in _c: _c[f] = M.load_audio(f)
    return _c[f]
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
hop = SR // 20; frames = range(0, n - hop, hop)

# ------------------------------------------------------------------ cue lists + coverage + checks
EV = json.loads((BLD / "sfx.json").read_text())
ROWS = []; bad = []
for f in sorted(glob.glob(str(HERE / "cues/*.json"))):
    d = json.loads(Path(f).read_text()); ROWS += [dict(r, scene=d["scene"]) for r in d["cues"]]
missing = [e for e in EV if not any(r.get("src") == e["name"] and abs(r["t"] - e["t"]) < 0.002 for r in ROWS)]
if missing: raise SystemExit(f"coverage: {len(missing)} scene cues have no row, e.g. {[(round(e['t'], 2), e['name']) for e in missing[:8]]}")
for r in ROWS:
    if not r.get("n"): continue
    if not file(r["n"]).exists(): bad.append(f"{r['scene']} {r['t']}: no sound file named {r['n']}")
    if not isinstance(r.get("db"), (int, float)) or not -40 <= r["db"] <= 0: bad.append(f"{r['scene']} {r['t']}: db must be -40..0, got {r.get('db')}")
    if not isinstance(r.get("cap"), (int, float)) or not 0.05 <= r["cap"] <= 6: bad.append(f"{r['scene']} {r['t']}: cap must be 0.05..6 s, got {r.get('cap')}")
    if r.get("snap") not in ("hit", "on"): bad.append(f"{r['scene']} {r['t']}: snap must be hit or on")
    if not isinstance(r.get("cents", 0), (int, float)) or abs(r.get("cents", 0)) > 600: bad.append(f"{r['scene']} {r['t']}: cents must be -600..600")
BJ = json.loads((HERE / "beds.json").read_text())
for f in sorted(glob.glob(str(HERE / "cues/*.json"))):           # a scene's own "beds" list (polish) replaces beds.json's beds that start inside it
    d = json.loads(Path(f).read_text())
    if "beds" in d:
        BJ["beds"] = [b for b in BJ["beds"] if not d["t0"] - 0.01 <= b["t0"] < d["t1"] - 0.01] + [dict(b, why=b.get("why", "") + f" ({d['scene']})") for b in d["beds"]]
for b in BJ["beds"]:
    if not all(k in b for k in ("t0", "t1", "name", "db")) or not -45 <= b["db"] <= -15: bad.append(f"bed {b}: needs t0, t1, name, db (-45..-15)"); continue
    if not file(b["name"]).exists(): bad.append(f"bed {b['t0']}: no sound file named {b['name']}")
if bad: raise SystemExit("cue list errors:\n  " + "\n  ".join(bad))

# ------------------------------------------------------------------ designed moments (beam slams): as the story-kit mixer
def scene_of(t): return next((s["id"] for s in shots if s["t0"] <= t < s["t1"]), shots[-1]["id"])
ev_sw, _ = mx.swap([dict(e) for e in EV], [], shots)
ev_left, mom_all = sd.apply_moments(ev_sw, mx.moments, scene_of)
left = {round(e["t"], 3) for e in ev_left}
taken = {round(e["t"], 3) for e in ev_sw} - left                 # the loose cues each moment replaces
mom = [{**m, "t": m["t"] - T0} for m in mom_all if T0 - 1 <= m["t"] < T1 + 1]   # times local to the window
hero = np.zeros(n, np.float32)
for m in mom:
    st, c = sd.render_moment(m, lambda nm: load(file(nm)), SR)
    st = st * 10 ** ((V + m.get("db", sd.TIER_DB[m.get("tier", "hero")]) + 20) / 20)
    i0 = int(m["t"] * SR) - c; a0 = max(0, i0)
    if i0 < n: hero[a0:i0 + len(st)] += st[a0 - i0: n - i0]

# ------------------------------------------------------------------ cues (the test minute's placement, unchanged)
fxb = np.zeros(n, np.float32); rep = []; skipped = []; placed = []
for r in sorted(ROWS, key=lambda r: r["t"]):
    if not r["n"] or not T0 - 6 <= r["t"] < T1: continue
    if r.get("src") and round(r["t"], 3) in taken: skipped.append(f"{r['t']:.2f} {r['src']} (in a designed moment)"); continue
    src = load(file(r["n"])); a = M.pitch(src, r["cents"]) if r.get("cents") else src
    env = np.convolve(np.abs(a), np.ones(SR // 200) / (SR // 200), mode="same"); top = env.max()
    if r["snap"] == "hit": j = int(np.argmax(env > top * 0.5)); pk = j + int(np.argmax(env[j: j + int(0.04 * SR)]))
    else: pk = int(np.argmax(env > top * 0.1))
    h0 = max(0, pk - int(0.02 * SR)); a = a[h0:].copy(); pk -= h0
    fi = min(len(a), int(0.003 * SR)); a[:fi] *= np.linspace(0, 1, fi)
    a = a[: int(r["cap"] * SR)].copy(); fl = min(len(a), int(0.12 * SR)); a[len(a) - fl:] *= np.linspace(1, 0, fl)
    a = sd.clip_peaks(a * 10 ** ((V + r["db"] - mx.level(r["n"], src)) / 20), SR, 12.0)
    i0 = int((r["t"] - T0) * SR) - pk
    if i0 >= n or i0 + len(a) <= 0: continue
    fxb[max(0, i0): i0 + len(a)] += a[max(0, -i0): n - i0]; placed.append((r, i0, len(a)))
    rep.append({"t": round(r["t"], 3), "scene": r["scene"], "sound": r["n"], "db_vs_voice": r["db"], "len_s": round(len(a) / SR, 2),
                "cents": r.get("cents", 0), "why": r["why"]})

# ------------------------------------------------------------------ beds (merged when the same sound continues over a cut)
beds = []
for b in sorted(BJ["beds"], key=lambda b: b["t0"]):
    if beds and beds[-1]["name"] == b["name"] and beds[-1]["db"] == b["db"] and abs(beds[-1]["t1"] - b["t0"]) < 0.05: beds[-1]["t1"] = b["t1"]
    else: beds.append(dict(b))
bed = np.zeros(n, np.float32)
for b in beds:
    if b["t1"] <= T0 or b["t0"] >= T1: continue
    src = load(file(b["name"])); s0, s1 = int((b["t0"] - T0) * SR), int((b["t1"] - T0) * SR); L = s1 - s0
    a = M.Mixer.loop(src[int(3 * SR):], L) * 10 ** ((V + b["db"] - mx.level(b["name"], src)) / 20)
    g = np.ones(L); fl = min(L // 2, int(0.2 * SR)); g[:fl] = np.linspace(0, 1, fl); g[-fl:] = np.linspace(1, 0, fl); a = a * g
    c0, c1 = max(0, s0), min(n, s1); bed[c0:c1] += a[c0 - s0: c1 - s0]
    rep.append({"bed": b["name"], "t0": round(b["t0"], 2), "t1": round(b["t1"], 2), "db_vs_voice": b["db"], "why": b["why"]})

# ------------------------------------------------------------------ music (off: owner 11 Dec "We do not need background music")
MU = BJ.get("music"); mu = np.zeros(n, np.float32)
if MU:
    mf = PACK / MU["file"]; ms = load(mf); W = 3.0
    def spec(t):
        x = ms[int(t * SR): int((t + W) * SR)]; x = x[: len(x) // 4096 * 4096]; X = np.abs(np.fft.rfft(x.reshape(-1, 4096) * np.hanning(4096), axis=1)).mean(0)
        X = np.log1p(np.add.reduceat(X, np.unique(np.geomspace(1, len(X) - 1, 64).astype(int)))); return X / (np.linalg.norm(X) + 1e-9)
    outs = np.arange(150, 196 - W, 0.25); ins = np.arange(20, 80, 0.25)
    sim = np.array([spec(t) for t in outs]) @ np.array([spec(t) for t in ins]).T
    oi, ii = np.unravel_index(np.argmax(sim), sim.shape); t_out, t_in = float(outs[oi]), float(ins[ii])
    xf = int(W * SR); full = ms[int(MU["start_s"] * SR): int((t_out + W) * SR)].copy(); loopseg = ms[int(t_in * SR): int((t_out + W) * SR)]
    while len(full) < int(END * SR):
        ramp = np.linspace(0, 1, xf, dtype=np.float32)
        full = np.concatenate([full[:-xf], full[-xf:] * np.sqrt(1 - ramp) + loopseg[:xf] * np.sqrt(ramp), loopseg[xf:]])
    full = full[:int(END * SR)]; fe = int(2.0 * SR); full[:fe] *= np.linspace(0, 1, fe); fo = int(3.0 * SR); full[-fo:] *= np.linspace(1, 0, fo)
    mu = full[int(T0 * SR): int(T0 * SR) + n] * 10 ** ((V + MU["db"] - mx.level(mf.stem, ms)) / 20)

# ------------------------------------------------------------------ voice, speech gate, contrast, caps, clarity
vo = np.zeros(n, np.float32); vv = sd.voice_comp(load(v / "voice" / "vo.wav"), SR)[int(T0 * SR):]; vo[:min(n, len(vv))] = vv[:n]
talk = np.zeros(n, np.float32)
for i in frames:
    if db(vo[i:i + hop]) > -45: talk[i:i + hop + int(0.3 * SR)] = 1
talk = np.clip(np.convolve(talk, np.ones(int(0.25 * SR)) / int(0.25 * SR), mode="same"), 0, 1)[:n]
if MU: mu = mu * 10 ** (-MU["duck_db"] * talk / 20)
cc = sd.contrast_curve(n, SR, mom); fxb = fxb * cc; bed = bed * cc; mu = mu * cc      # everything steps back before each slam
hero = sd.hero_cap(hero, vo, SR, mom)
bg = fxb + bed + mu
cap = np.ones(n, np.float32)                                     # never cover a word: background stays 4 dB+ under the voice
for i in frames:
    dv, dbk = db(vo[i:i + hop]), db(bg[i:i + hop])
    if dv > -35 and dbk > dv - 4: cap[i:i + hop] = 10 ** ((dv - 4 - dbk) / 20)
cap = np.convolve(cap, np.ones(int(0.04 * SR)) / int(0.04 * SR), mode="same")
clar = S["sound"]["clarity"]; w = sd.speech_weight(vo, SR)
cut = lambda x: sd.clarity_carve(x, w, SR, clar.get("cut_db", 9), clar.get("lo", 800), clar.get("hi", 5000))
rest = cut(bg * cap); fxc = cut(fxb * cap); hero = cut(hero); bg = rest + hero
if clar.get("voice_eq", True): vo = sd.voice_presence(vo, SR)
pauses = [i for i in frames if db(vo[i:i + hop]) <= -45 and (SCENE or 2 * SR < i < n - 3 * SR)]

if SCENE:   # ------------------------------------------------------------- one-scene check (no master)
    G = json.loads((BLD / "hand/report.json").read_text())["master_gain_db"] if (BLD / "hand/report.json").exists() else 13.6
    lines = [f"{SCENE} ({sh['place']}) {sh['t0']:.2f}-{sh['t1']:.2f}s   levels in the finished mix after master gain {G:+.1f} dB; voice talking = vo > -45 dBFS"]
    for r, i0, L in placed:
        if not sh["t0"] - 0.5 <= r["t"] < sh["t1"]: continue
        j0, j1 = max(0, i0), min(n, i0 + min(L, int(0.3 * SR)))
        if j1 <= j0: continue
        talking = db(vo[j0:j1]) > -45; lv = db(fxc[j0:j1]) + G
        rel = db(fxc[j0:j1]) - db(vo[j0:j1]) if talking else None
        flag = "BURIED" if talking and rel < -20 else ("loud over voice" if talking and rel > -4 else "")
        lines.append(f"  {r['t']:7.2f} {r['n']:<22} set {r['db']:+5.0f}  in mix {lv:6.1f} dBFS  " + (f"vs talking voice {rel:+5.1f} dB" if talking else "in a pause           ") + f"  {flag}")
    dead = [i for i in pauses if db(bg[i:i + hop]) + G < -60]
    lines.append(f"  pauses: {len(pauses) * hop / SR:.1f} s; dead air (background under -60 dBFS): {len(dead) * hop / SR:.1f} s")
    here = ", ".join(f"{b['name']} {b['db']} ({b['t0']:.1f}-{b['t1']:.1f})" for b in beds if b["t1"] > sh["t0"] and b["t0"] < sh["t1"])
    lines.append("  beds here: " + (here or "none (silent between lines)"))
    (OUT / "mix_check.txt").write_text("\n".join(lines)); print("\n".join(lines)); sys.exit(0)

# ------------------------------------------------------------------ whole film: master + checks
raw = OUT / "mix_raw.wav"; sf.write(raw, vo + bg, SR, subtype="FLOAT")
np.savez_compressed(OUT / "stems.npz", vo=vo.astype(np.float16), hero=hero.astype(np.float16), rest=rest.astype(np.float16))
pre = sd.check_moments(vo + bg, vo, SR, mom)
I, tp, gain = sd.master(raw, OUT / "mix.wav", SR, target=S["sound"]["lufs"], tp=S["sound"]["true_peak"])
fin = M.load_audio(OUT / "mix.wav")
mix_f, vo_f = sd.master_stems(fin, vo + bg, vo, SR, gain)
moments = sd.check_moments(mix_f, vo_f, SR, mom, onsets={r["id"]: r["onset_ms"] for r in pre})
bgf = mix_f[:len(vo_f)] - vo_f
def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))
speech = [i for i in frames if db(vo[i:i + hop]) > -45]
vb, bb = band(vo_f, 1000, 3000).astype(np.float32), band(bgf, 1000, 3000).astype(np.float32)
m13 = np.array([db(vb[i:i + hop]) - db(bb[i:i + hop]) for i in speech])
over = np.array([db(vo_f[i:i + hop]) - db(bgf[i:i + hop]) for i in speech])
dead = sum(1 for i in pauses if db(bgf[i:i + hop]) < -60) / max(1, len(pauses))
buried = []
for r, i0, L in placed:                                          # a cue is buried if it stays 20 dB+ under the talking voice
    j0, j1 = max(0, i0), min(n, i0 + min(L, int(0.3 * SR)))
    if j1 > j0 and db(vo[j0:j1]) > -45 and db(vo[j0:j1]) - db(fxc[j0:j1]) > 20: buried.append(f"{r['t']:.2f} {r['n']} ({r['scene']})")
by_scene = {}
for r in ROWS: by_scene.setdefault(r["scene"], [0, 0])[0 if r["n"] else 1] += 1
REP = {"end_s": END, "lufs": round(I, 2), "true_peak": round(tp, 2), "master_gain_db": round(gain, 2), "voice_db": round(V, 1),
       "cues_in_lists": len(ROWS), "cues_placed": len(placed), "silent_rows": sum(1 for r in ROWS if not r["n"]), "in_moments": skipped,
       "draft_rows": sum(1 for r in ROWS if r["n"] and "[DRAFT]" in r["why"]),
       "dead_air_pct": round(100 * dead, 1), "voice_over_bg_db": {"median": round(float(np.median(over)), 1), "p10": round(float(np.percentile(over, 10)), 1)},
       "voice_margin_1_3k_db": {"median": round(float(np.median(m13)), 1), "p10": round(float(np.percentile(m13, 10)), 1)},
       "buried": buried, "music": {"file": mf.name, "loop_in": t_in, "loop_out": t_out, "similarity": round(float(sim[oi, ii]), 3)} if MU else None,
       "beds": len(beds), "moments": moments, "sounding_silent_by_scene": by_scene, "cues": rep}
(OUT / "report.json").write_text(json.dumps(REP, indent=1)); raw.unlink()
print(json.dumps({k: REP[k] for k in REP if k not in ("cues", "sounding_silent_by_scene", "in_moments")}, indent=1)[:3000])
