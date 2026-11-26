"""SKETCH ANIMATIC: "The Oath to Ares" — checks, contact sheets, render (2D base BUILD.md).
usage (from Animation/, repo .venv):
  python "2D/Kratos/vid2 (Oath to Ares)/animatic/render.py" --check                 node --check every js, page errors, every cut drawn
  python ".../render.py" --sheet                 contact sheet per act (one frame every 2 s) + 3 stills inside every cut -> out/
  python ".../render.py" --scene a1_fifty [--step 0.5]   one scene's sheet (every 0.5 s) + its cut stills -> out/scene_<id>.jpg
  python ".../render.py" --stills 12.3,14.0      full-size stills -> build/still_<t>.jpg
  python ".../render.py"                         the full mp4 (1920x1080, 30 fps, 4 motion-blur subframes, CRF 17) + sound
Before any of them: voice/vo.wav + words.json (kit/voice.py) and build/timeline.js (build_timeline.py) must be current."""
import sys, json, base64, subprocess, asyncio, pathlib, re
import numpy as np, cv2, soundfile as sf

HERE = pathlib.Path(__file__).resolve().parent
VID = HERE.parent
REPO = next(p for p in HERE.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(REPO / "_shared" / "toolkit")); from tk import CHROME
SFX = REPO / "_shared" / "sound-pack" / "sfx"
FPS, SR = 30, 48000
BUILD, OUT = HERE / "build", HERE / "out"
BUILD.mkdir(exist_ok=True); OUT.mkdir(exist_ok=True)
ACTS = [("a0", "Opening", ["open_gaia"]), ("a1", "Chapter 1", ["a1_fifty", "a1_loyal", "a1_wife"]),
        ("a2", "Chapter 2, the battle and the oath", ["a2_horde", "a2_massacre", "a2_king", "a2_oath"]),
        ("a3", "Chapter 2, Ares and the Blades", ["a3_sky", "a3_smash", "a3_blades", "a3_king"]), ("end", "The end", ["end_count"])]

def load_audio(path, sr=SR):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

def timing():
    """build/timing.js: WORDS (script spelling, whisper times) and MOUTH[speaker] (the speaker's voice loudness at 60 Hz, 0..1)"""
    job = json.loads((VID / "voice" / "job.json").read_text()); words = json.loads((VID / "voice" / "words.json").read_text())
    spk = {L["id"]: L.get("speaker", "NARRATOR") for L in job["lines"]}
    vo = load_audio(VID / "voice" / "vo.wav", 24000); rate = 60; hop = 24000 // rate
    rms = np.array([np.sqrt(np.mean(vo[i:i + hop] ** 2)) for i in range(0, len(vo), hop)])
    mouth = {}
    for sp in set(spk.values()):
        mask = np.zeros(len(rms))
        for w in words:
            if spk[w["line"]] == sp: mask[int(w["t0"] * rate):int(w["t1"] * rate) + 2] = 1
        a = np.clip(rms / (np.percentile(rms[mask > 0], 90) + 1e-6), 0, 1) * mask if mask.any() else mask
        mouth[sp] = {"rate": rate, "a": [round(float(x), 2) for x in np.convolve(a, np.ones(3) / 3, mode="same")]}
    (BUILD / "timing.js").write_text(f"window.WORDS={json.dumps(words)};\nwindow.MOUTH={json.dumps(mouth)};\n")

def node_check():
    bad = []
    for f in [HERE / "engine.js", HERE / "cast.js", HERE / "places.js", *sorted((HERE / "scenes").glob("*.js"))]:
        r = subprocess.run(["node", "--check", str(f)], capture_output=True, text=True)
        if r.returncode: bad.append(f"{f.name}: {r.stderr.strip().splitlines()[-1] if r.stderr.strip() else 'error'}")
    return bad

async def page(p):
    b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
    pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    await pg.goto((HERE / "index.html").as_uri())
    try: await pg.wait_for_function("window.READY===true", timeout=60000)
    except Exception: sys.exit("page never got ready; errors: " + json.dumps(errs, indent=1))
    await pg.evaluate("""(() => { const c = document.getElementById('c'), b = document.createElement('canvas'); b.width = 1920; b.height = 1080;
      const bx = b.getContext('2d'); window.grab = (t, n, span, q) => {        // n subframes over `span` seconds, averaged exactly
        for (let i = 0; i < n; i++) { draw(Math.max(0, t + (n > 1 ? (i / (n - 1) - 0.5) * span : 0))); bx.globalAlpha = 1 / (i + 1); bx.drawImage(c, 0, 0); }
        bx.globalAlpha = 1; return b.toDataURL('image/jpeg', q).split(',')[1]; }; })()""")
    return b, pg, errs

def decode(d): return cv2.imdecode(np.frombuffer(base64.b64decode(d), np.uint8), cv2.IMREAD_COLOR)
def label(im, s): cv2.putText(im, s, (8, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.62, (0, 0, 0), 4); cv2.putText(im, s, (8, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.62, (0, 230, 255), 2); return im
def grid(tiles, cols=4):
    while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
    return np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)])

async def check():
    from playwright.async_api import async_playwright
    bad = node_check()
    async with async_playwright() as p:
        b, pg, errs = await page(p); tl = await pg.evaluate("window.TLV")
        for v in tl:
            for u in (0.1, 0.5, 0.9): await pg.evaluate(f"draw({v['t'] + u * (v['t1'] - v['t']):.3f})")
        und = await pg.evaluate("[...window.UNDRAWN]"); await b.close()
    rep = {"node_check_failures": bad, "page_errors": sorted(set(errs)), "views_not_drawn": und, "views": len(tl)}
    print(json.dumps(rep, indent=1)); (BUILD / "check.json").write_text(json.dumps(rep, indent=1))
    return not bad and not errs and not und

async def sheet(scene=None, step=2.0):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, errs = await page(p); tl = await pg.evaluate("window.TLV"); end = await pg.evaluate("window.END")
        shots = json.loads((BUILD / "timeline.json").read_text())["shots"]
        groups = [(f"scene_{scene}", scene, [scene])] if scene else [(f"sheet_{a}", n, ids) for a, n, ids in ACTS]
        for name, title, ids in groups:
            ss = [s for s in shots if s["id"] in ids]; t0, t1 = ss[0]["t0"], ss[-1]["t1"]
            ts = [round(t0 + 0.05 + k * step, 2) for k in range(int((t1 - t0 - 0.1) / step) + 1)]
            tiles = []
            for t in ts:
                v = next(x for x in reversed(tl) if x["t"] <= t + 1e-6)
                tiles.append(label(cv2.resize(decode(await pg.evaluate(f"grab({t}, 1, 0, 0.88)")), (480, 270)), f"{t:6.2f}s {v['v']}"))
            cv2.imwrite(str(OUT / f"{name}.jpg"), grid(tiles), [cv2.IMWRITE_JPEG_QUALITY, 88])
            # stills inside every cut (start, middle, end) to check motion and grounding
            cuts = []
            for v in [x for x in tl if x["shot"] in ids]:
                for u in (0.12, 0.5, 0.92):
                    t = v["t"] + u * (v["t1"] - v["t"]); cuts.append(label(cv2.resize(decode(await pg.evaluate(f"grab({t:.3f}, 1, 0, 0.88)")), (480, 270)), f"{t:6.2f}s {v['v']} {int(u * 100)}%"))
            cv2.imwrite(str(OUT / f"{name}_cuts.jpg"), grid(cuts, 3), [cv2.IMWRITE_JPEG_QUALITY, 88])
            print(f"{name}: {len(ts)} frames every {step} s -> out/{name}.jpg; {len(cuts)} cut stills -> out/{name}_cuts.jpg")
        ev = await pg.evaluate("window.EVENTS"); (BUILD / "sfx.json").write_text(json.dumps(ev, indent=1))
        print(f"{len(ev)} sound events; PAGE ERRORS: {sorted(set(errs)) or 'none'}"); await b.close()

async def stills(ts):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, errs = await page(p)
        for t in ts: cv2.imwrite(str(BUILD / f"still_{t:07.2f}.jpg"), decode(await pg.evaluate(f"grab({t}, 1, 0, 0.92)")))
        print(f"{len(ts)} stills -> build/; PAGE ERRORS: {sorted(set(errs)) or 'none'}"); await b.close()

# ---- the mix (rewritten 25 Nov after the owner's Gate 1 note: "effects overlap, start late, hard to hear") ----
# 1 every sound file is LEVEL-MATCHED to a class target (the pack's files differ by 56 dB; the scene's own gain is only a +/-6 dB nudge);
# 2 the ATTACK lands on the event: the loudest moment of a hit anywhere in its first 1.6 s (it was only searched in the first 0.25 s);
# 3 DENSITY: one copy of a sound per 0.3 s (armies stepping in sync were 221 stacked copies), at most 3 one-shots at once (lowest class drops);
# 4 VOICE FIRST but effects AUDIBLE: under speech effects dip 6 dB and beds 8 dB (the approved 16 Nov rule), smoothed; no 18 dB crush.
# ---- PixelLab sounds (owner picked "use all the new ones", 26 Nov; SOUND_LIST.md). Files: ../sound/px/px-*.wav (out of git).
# The scenes keep their library names; this table swaps each one for the new sound that fits that scene's action.
PX = VID / "sound" / "px"
SWAP_ALL = {"whoosh-transition": "short-wind-swoosh", "heavy-grass-step": "px-step", "grass-step": "px-step", "footsteps-forest-ground": "px-step", "dagger-woosh": "px-sword-swing",
            "shovel-stab": "px-spear-thrust", "metal-tap-pin": "px-shields-raise", "metal-plate-drop": "px-shield-drop", "metal-tool-drop": "px-shield-drop",
            "body-fall-heavy": "px-body-mud", "body-fall-sand": "px-body-mud", "thunder-rumble": "px-thunder-crack", "thunder-distant": "px-thunder-far",
            "tavern-crowd": "px-horde-roar", "keys-moving": "px-chains", "gear-metal-lock": "px-chains",
            "rain-light-loop": "px-rain-field", "wind-blowing": "px-wind-hills"}
SWAP_SCENE = {
    "open_gaia": {"boom-epic-afar": "px-thunder-crack"},
    "a1_loyal": {"body-fall-heavy": "body-fall-heavy", "body-fall-sand": "body-fall-sand"},          # dry Sparta: keep the dry falls
    "a2_horde": {"impact-blow": "px-shield-clash"},
    "a2_massacre": {"impact-blow": "px-shield-clash"},
    "a2_king": {"tavern-crowd": "px-ring-jeer", "fair-crowd": "px-ring-jeer", "whoosh-air": "px-hammer-swing", "impact-cinematic-big": "px-hammer-slam",
                "splash-small": "px-body-mud"},
    "a2_oath": {"boom-epic-afar": "px-god-arrival"},
    "a3_sky": {"boom-epic-afar": "px-sky-tear", "impact-cinematic-big": "px-god-arrival", "fire-crackle": "px-after-battle"},
    "a3_smash": {"fire-flame-burning": "px-fire-wave", "impact-cinematic-big": "px-god-fist", "boom-explosion-hit": "px-god-fist",
                 "fire-crackle": "px-after-battle"},
    "a3_blades": {"shovel-stab": "px-blades-land", "kettle-boiling": "px-chain-sear", "fire-crackle": "px-blades-ignite",
                  "dagger-woosh": "px-fire-blade", "metal-tap-pin": "px-chains"},
    "a3_king": {"dagger-woosh": "px-fire-blade", "whoosh-fast": "px-fire-blade", "metal-tap-pin": "px-chains", "fire-crackle": "px-after-battle"},
    "end_count": {"metal-tap-pin": "px-chains", "fire-crackle": "px-after-battle"},
}
BED_SWAP = {"fire-crackle": {s: "px-after-battle" for s in ("a3_sky", "a3_smash", "a3_blades", "a3_king", "end_count")},
            "fair-crowd": {"a2_horde": "px-horde-roar", "a2_massacre": "px-horde-roar", "a2_king": "px-ring-jeer"},
            "tavern-crowd": {"a2_oath": "px-ring-jeer"}}
EXTRA_BEDS = [("sparta_far", "counter0", "px-army-march"), ("kr_lead", "kr_lead", "px-army-march"), ("loyal", "loyal", "px-army-march"),
              ("march_east", "march_east", "px-army-march"), ("home_door", "east_storm", "px-town-dusk")]
EXTRA_EVENTS = [("charge", 0.1, "px-spartan-shout", 1.0)]
HERO = {"px-horde-roar", "px-spartan-shout", "px-ring-jeer", "px-fire-wave", "px-sky-tear", "px-god-arrival", "px-god-fist", "px-hammer-slam", "px-chain-sear"}
PX_CLASS = {"px-horde-roar": "voice", "px-spartan-shout": "voice", "px-ring-jeer": "voice", "px-step": "step", "px-sword-swing": "move",
            "px-spear-thrust": "hit", "px-shields-raise": "move", "px-shield-drop": "hit", "px-hammer-swing": "move", "px-hammer-slam": "hit",
            "px-body-mud": "hit", "px-sky-tear": "hit", "px-fire-wave": "move", "px-god-arrival": "hit", "px-god-fist": "hit", "px-blades-land": "hit",
            "px-chain-sear": "move", "px-blades-ignite": "move", "px-thunder-crack": "hit", "px-thunder-far": "move", "px-chains": "move",
            "px-fire-blade": "move", "px-shield-clash": "hit"}
def sfx_file(name):
    return PX / f"{name}.wav" if name.startswith("px-") else SFX / f"{name}.mp3"
DROP = {"cartoon-falling-whistle"}                                            # owner 26 Nov: heard as a siren after Ares's first fist
def swap(ev, amb):
    tl = json.loads((BUILD / "timeline.json").read_text()); shots = tl["shots"]
    views = {v["v"]: (v["t"], v["t1"]) for s in shots for v in s["views"]}
    def scene(t): return next((s["id"] for s in shots if s["t0"] <= t < s["t1"]), shots[-1]["id"])
    def pick(name, t): return SWAP_SCENE.get(scene(t), {}).get(name) or SWAP_ALL.get(name, name)
    ev = [{**e, "name": pick(e["name"], e["t"])} for e in ev if e["name"] not in DROP]
    for v, dt, name, g in EXTRA_EVENTS: ev.append({"t": views[v][0] + dt, "name": name, "gain": g})
    amb = [{**b, "name": BED_SWAP.get(b["name"], {}).get(scene(b["t0"])) or SWAP_ALL.get(b["name"], b["name"])} for b in amb]
    for v0, v1, name in EXTRA_BEDS: amb.append({"name": name, "gain": 1, "t0": views[v0][0], "t1": views[v1][1]})
    return sorted(ev, key=lambda e: e["t"]), amb

import importlib.util as _ilu                                                  # sound-design skill: layered moments, contrast, checks
_sp = _ilu.spec_from_file_location("sd", REPO / ".claude" / "skills" / "sound-design" / "scripts" / "design.py"); sd = _ilu.module_from_spec(_sp); _sp.loader.exec_module(sd)
MOMENTS = json.loads((VID / "sound" / "moments.json").read_text())["moments"]

VOICE_DB = -19.7                                                              # active level of voice/vo.wav (measured 25 Nov)
HIT, MOVE, STEP, UI, BED = VOICE_DB - 3, VOICE_DB - 7, VOICE_DB - 11, VOICE_DB - 11, VOICE_DB - 16   # dBFS targets, set against the voice
CLASS = [  # (class, words in the sound's name, target dBFS of its active part, priority)
    ("hit",  ("impact", "boom", "explosion", "punch", "slam", "crash", "thud", "clank", "stab", "slice", "body-fall", "debris", "thunder", "hit", "smash", "metal"), HIT, 3),
    ("move", ("whoosh", "woosh", "swoosh", "sweep", "swing", "chain", "blade", "sword", "fire", "flame", "burn", "sizzle", "kettle", "steam", "door", "grind", "rumble"), MOVE, 2),
    ("step", ("step", "footsteps", "march", "walk", "gallop"), STEP, 1),
    ("voice", ("gasp", "breath", "heartbeat", "crowd", "yell", "roar", "cheer", "scream"), MOVE - 2, 2),
    ("ui",   ("pop", "type", "tick", "click", "boing", "ting", "sparkle", "bubble", "tap", "knob", "stamp"), UI, 0),
]
def sclass(name):
    if name in PX_CLASS:
        c = PX_CLASS[name]
        if name in HERO: return c, (HIT if c == "hit" else MOVE - 1), 4                     # the story's big moments win every crowding fight
        return {"hit": (c, HIT, 3), "move": (c, MOVE, 2), "step": (c, STEP, 1), "voice": (c, MOVE - 2, 2), "ui": (c, UI, 0)}[c]
    for c, words, tgt, pr in CLASS:
        if any(w in name for w in words): return c, tgt, pr
    return "move", MOVE, 2
_LV = {}
def level(name, a):                                                           # dB of the sound's active part (above 10% of its envelope peak)
    if name not in _LV:
        env = np.convolve(np.abs(a), np.ones(SR // 100) / (SR // 100), mode="same"); act = a[env > env.max() * 0.1]
        _LV[name] = 20 * np.log10(np.sqrt(np.mean(act ** 2)) + 1e-9) if len(act) else -60
    return _LV[name]

BED_NUDGE = {"px-army-march": 7, "px-horde-roar": 3, "px-ring-jeer": 3}     # beds that are action, not air, sit a little higher
def loop(src, L, xf=0.4):                                                     # repeat a clip with a crossfade at each seam (no clicks, no pulse)
    x = min(int(xf * SR), len(src) // 3); out = np.zeros(L + len(src), np.float32); fin, fout = np.linspace(0, 1, x), np.linspace(1, 0, x); i = 0
    while i < L:
        c = src.copy(); c[:x] *= fin if i else 1; c[-x:] *= fout; out[i:i + len(c)] += c; i += len(src) - x
    return out[:L]

def mix(end, ev, amb):
    ev, amb = swap(ev, amb)
    shots = json.loads((BUILD / "timeline.json").read_text())["shots"]
    def scene_of(t): return next((s["id"] for s in shots if s["t0"] <= t < s["t1"]), shots[-1]["id"])
    ev, mom = sd.apply_moments(ev, MOMENTS, scene_of); LAST_MOM[:] = []
    n = int(end * SR) + SR // 2
    vo = np.zeros(n, np.float32); v = sd.voice_comp(load_audio(VID / "voice" / "vo.wav"), SR); vo[:min(n, len(v))] = v[:n]
    fx = np.zeros(n, np.float32); missing = []; cache = {}; kept, dropped = [], {"repeat": 0, "crowded": 0}
    med = {}
    for e in ev: med.setdefault(e["name"], []).append(e["gain"])
    med = {k: float(np.median(g)) for k, g in med.items()}
    last = {}
    for e in sorted(ev, key=lambda e: e["t"]):                                # 3a: one copy of a sound per 0.3 s
        if e["t"] - last.get(e["name"], -9) < 0.3: dropped["repeat"] += 1; continue
        last[e["name"]] = e["t"]; kept.append(e)
    plan = []
    for e in kept:
        f = sfx_file(e["name"])
        if not f.exists(): missing.append(e["name"]); continue
        if e["name"] not in cache: cache[e["name"]] = load_audio(f)
        a = cache[e["name"]][: int((e.get("len") or 1.6) * SR)]
        if not len(a): continue
        c, tgt, pr = sclass(e["name"])
        nudge = float(np.clip(20 * np.log10(max(e["gain"], 1e-4) / max(med[e["name"]], 1e-4)), -6, 6))
        g = 10 ** ((tgt - level(e["name"], cache[e["name"]]) + nudge) / 20)
        env = np.convolve(np.abs(a), np.ones(SR // 200) / (SR // 200), mode="same")
        pk = int(np.argmax(env)) if c in ("hit", "ui", "step") else int(np.argmax(env > env.max() * 0.3))   # hits: peak; swells: when they become audible
        loud = np.nonzero(env > env.max() * 0.2)[0]                          # the loud part decides crowding, not the quiet tail
        i0 = max(0, int(e["t"] * SR) - pk); plan.append((i0, i0 + len(a), pr, a * g, e, i0 + loud[0], i0 + loud[-1] + 1))
    busy, placed = [], []                                                              # 3b: at most 3 one-shots sounding at once (keep the higher class)
    for i0, i1, pr, a, e, l0, l1 in sorted(plan, key=lambda p: (-p[2], p[0])):
        live = [b for b in busy if b[0] < l1 and l0 < b[1] and min(b[1], l1) - max(b[0], l0) > 0.15 * SR]
        if len(live) >= 3: dropped["crowded"] += 1; continue
        busy.append((l0, l1)); placed.append((i0, i1, pr, a, e))
        a = sd.clip_peaks(a, SR, 12.0)                                        # a spiky file can't trip the master limiter
        fade = np.ones(len(a)); fl = min(len(a), int(0.12 * SR)); fade[-fl:] = np.linspace(1, 0, fl)
        fx[i0:i0 + len(a)] += (a * fade)[: n - i0]
    bed = np.zeros(n, np.float32)
    for bb in amb:                                                            # ambience beds per scene, 0.6 s fades, level-matched to BED
        f = sfx_file(bb["name"])
        if not f.exists(): missing.append(bb["name"]); continue
        i0, i1 = int(bb["t0"] * SR), min(n, int(bb["t1"] * SR)); L = i1 - i0
        if L <= 0: continue
        src = load_audio(f); a = loop(src, L) * 10 ** ((BED + BED_NUDGE.get(bb["name"], 0) - level(bb["name"], src)) / 20)
        g = np.ones(L); fl = min(L // 2, int(0.6 * SR)); g[:fl] = np.linspace(0, 1, fl); g[-fl:] = np.linspace(1, 0, fl); bed[i0:i1] += a * g
    hero = np.zeros(n, np.float32)     # designed moments: one layered stack each, at the voice's level
    for m in mom:
        if not m.get("layers"): continue
        st, c = sd.render_moment(m, lambda nm: load_audio(sfx_file(nm)), SR); LAST_MOM.append(m); st = st * 10 ** ((VOICE_DB + m.get("db", sd.TIER_DB[m.get("tier", "hero")]) + 20) / 20)
        i0 = int(m["t"] * SR) - c; a0 = max(0, i0); hero[a0:i0 + len(st)] += st[a0 - i0: n - i0]
    cc = sd.contrast_curve(n, SR, mom); fx = fx * cc; bed = bed * cc   # everything else steps back before each moment
    hop = SR // 20; frames = range(0, n - hop, hop)
    def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    talk = np.zeros(n, np.float32)                                            # 4: speech gate (30 ms attack, 0.3 s hold, 0.4 s release)
    for i in frames:
        if db(vo[i:i + hop]) > -45: talk[i:i + hop + int(0.3 * SR)] = 1
    k = np.ones(int(0.2 * SR)) / int(0.2 * SR); talk = np.clip(np.convolve(talk, k, mode="same"), 0, 1)
    fx = fx * 10 ** (-6 * talk / 20); bed = bed * 10 ** (-8 * talk / 20)
    hero = sd.hero_cap(hero, vo, SR, mom)                                    # the crack may top the voice for 60 ms; the rest sits under it
    bg = fx + bed
    cap = np.ones(n, np.float32)                                              # a word is never covered: under speech the background stays 4 dB+ below it
    for i in frames:
        dv, dbk = db(vo[i:i + hop]), db(bg[i:i + hop])
        if dv > -35 and dbk > dv - 4: cap[i:i + hop] = 10 ** ((dv - 4 - dbk) / 20)
    cap = np.convolve(cap, np.ones(int(0.04 * SR)) / int(0.04 * SR), mode="same"); bg = bg * cap + hero; fx = fx * cap + hero
    speech = [i for i in frames if db(vo[i:i + hop]) > -45]
    margin = [db(vo[i:i + hop]) - db(bg[i:i + hop]) for i in speech]
    louder = sum(1 for m in margin if m < 0) / max(1, len(margin))
    buried = []                                                               # an effect is buried if it stays 15 dB+ under the voice at its moment
    for i0, i1, pr, a, e in placed:
        if pr < 2: continue                                                   # steps and taps may sit low under words; hits and moves may not
        j0 = max(0, int((e["t"] - 0.05) * SR)); j1 = min(n, j0 + int(0.3 * SR))   # around the moment it should be heard
        if j1 > j0 and db(vo[j0:j1]) > -45 and db(vo[j0:j1]) - db(fx[j0:j1]) > 15: buried.append(f"{e['t']:.2f} {e['name']}")
    placed_rows = [{"t": round(e["t"], 3), "frame": int(round(e["t"] * FPS)), "sound": e["name"], "kind": sclass(e["name"])[0]} for _, _, _, _, e in sorted(placed, key=lambda p: p[4]["t"])]
    (BUILD / "mix_report.json").write_text(json.dumps({"events_in": len(ev), "placed": len(placed), "dropped": dropped, "buried": buried, "spotting": placed_rows,
        "levels": {k: round(float(v), 1) for k, v in sorted(_LV.items())}, "moments_premaster": sd.check_moments(vo + bg, vo, SR, mom)}, indent=1))
    sf.write(BUILD / "mix_raw.wav", vo + bg, SR, subtype="FLOAT")                # float: peaks over full scale survive until the master limiter
    np.savez_compressed(BUILD / "stems.npz", vo=vo.astype(np.float16), hero=hero.astype(np.float16), rest=(bg - hero).astype(np.float16))   # for moment checks
    return float(np.median(margin)), louder, sorted(set(missing))

LAST_MOM = []
MASTER = {}
def master_check():                                                           # the moments, measured on the FINAL master (after gain + limiter)
    fin = load_audio(BUILD / "mix.wav"); raw = load_audio(BUILD / "mix_raw.wav"); vo = np.load(BUILD / "stems.npz")["vo"].astype(np.float32)
    mix_f, vo_f = sd.master_stems(fin, raw, vo, SR, MASTER["gain"])
    rep = json.loads((BUILD / "mix_report.json").read_text())
    rows = sd.check_moments(mix_f, vo_f, SR, LAST_MOM, onsets={r["id"]: r["onset_ms"] for r in rep["moments_premaster"]}); rep["moments"] = rows; rep["master"] = MASTER; (BUILD / "mix_report.json").write_text(json.dumps(rep, indent=1))
    return rows

LUFS = -14.0                                                                  # final loudness target (house standard for long form)
def loudnorm(src, dst):                                                       # -14 LUFS by fixed gain + short peak limiter (sound-design skill)
    I, tp, g = sd.master(src, dst, SR, target=LUFS, tp=-1.5); MASTER.update(lufs=I, true_peak=tp, gain=g); return I, tp, g

def measure(f):
    e = subprocess.run(["ffmpeg", "-v", "info", "-i", str(f), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]; TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1]
    sil = subprocess.run(["ffmpeg", "-v", "info", "-i", str(f), "-af", "silencedetect=n=-45dB:d=2", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(I), float(TP), len(re.findall(r"silence_start", sil))

async def render():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, errs = await page(p); end = await pg.evaluate("window.END"); ev = await pg.evaluate("window.EVENTS"); amb = await pg.evaluate("window.AMB")
        (BUILD / "sfx.json").write_text(json.dumps(ev, indent=1))
        med, louder, missing = mix(end, ev, amb); loudnorm(BUILD / "mix_raw.wav", BUILD / "mix.wav"); master_check()
        nf = int(round(end * FPS)); out = OUT / "oath_to_ares_sketch.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-vcodec", "mjpeg", "-r", str(FPS), "-i", "-", "-i", str(BUILD / "mix.wav"),
                               "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "17", "-threads", "4", "-c:a", "aac", "-b:a", "192k", "-shortest",
                               "-movflags", "+faststart", str(out)], stdin=subprocess.PIPE)
        for fi in range(nf):
            ff.stdin.write(base64.b64decode(await pg.evaluate(f"grab({fi / FPS:.5f}, 4, {0.5 / FPS:.5f}, 0.95)")))
            if fi % 600 == 0: print(f"frame {fi}/{nf}", flush=True)
        ff.stdin.close(); ff.wait(); und = await pg.evaluate("[...window.UNDRAWN]"); await b.close()
        I, TP, sil = measure(out)
        rep = {"file": str(out.relative_to(VID)), "frames": nf, "seconds": end, "fps": FPS, "size": "1920x1080", "page_errors": sorted(set(errs)), "views_not_drawn": und,
               "sound_events": len(ev), "ambience_beds": len(amb), "missing_sounds": missing, "voice_over_background_median_db": round(med, 1),
               "background_louder_than_voice_pct": round(100 * louder, 2), "mp4_integrated_lufs": I, "mp4_true_peak_dbfs": TP, "silences_over_2s": sil}
        (OUT / "render_report.json").write_text(json.dumps(rep, indent=1)); print(json.dumps(rep, indent=1))

if __name__ == "__main__":
    a = sys.argv[1:]; timing()
    if "--check" in a: sys.exit(0 if asyncio.run(check()) else 1)
    elif "--sheet" in a: asyncio.run(sheet(step=2.0))
    elif "--scene" in a: asyncio.run(sheet(a[a.index("--scene") + 1], float(a[a.index("--step") + 1]) if "--step" in a else 0.5))
    elif "--stills" in a: asyncio.run(stills([float(x) for x in a[a.index("--stills") + 1].split(",")]))
    else: asyncio.run(render())
