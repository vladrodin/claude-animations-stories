"""Sound plan for the Loomis Fargo animatic (24 Nov 2026, 2D base SOUND.md).
Every effect is tied to something drawn: the page is played at 15 fps with the kit's drawing calls wrapped, and the frame where each
tag, stamp, bubble, red X, tick, counter, black card, gavel, paper flip, ringing phone, shake or walk first appears is logged.
Each logged event gets one sound; places get a quiet ambience bed (no music). Writes sfx.json (read by mix_animatic.py) and
spotting.md (the spotting map to read before the render).
usage: .venv/bin/python animatic/sfx_plan.py   [--from-raw: re-thin sfx_raw.json without the browser pass]"""
import json, sys, os, time, pathlib, asyncio, collections
H = pathlib.Path(__file__).resolve().parent
ROOT = next(p for p in H.parents if (p / "_shared" / "toolkit").is_dir())  # repo root, found from this file
sys.path.insert(0, str(ROOT / "_shared" / "toolkit"))
from tk import CHROME
from playwright.async_api import async_playwright

CUTS = json.loads((H / "cuts.json").read_text())
FPS = 15

HOOK = r"""
window._EV = []; const seen = new Set();
const log = (kind, key, extra) => { const c = window._CUR; if (!c) return; const k = c.start + '|' + kind + '|' + key;
  if (seen.has(k)) return; seen.add(k); window._EV.push(Object.assign({t: c.t, kind, key, cut: c.shot + ':' + c.angle}, extra || {})); };
const wrap = (name, test) => { const f = window[name]; if (typeof f !== 'function') return; window[name] = function(...a) { try { test(a); } catch (e) {} return f.apply(this, a); }; };
wrap('tag', a => { if (a[3] > 0) log('tag', a[2]); });
wrap('stamp', a => { if (a[3] >= 0.5) log('stamp', a[2]); });
wrap('bubble', a => { if (a[3] > 0) log('bubble', JSON.stringify(a[2]).slice(0, 30)); });
wrap('counter', a => { if (a[3] > 0.02) log('counter', String(a[2])); });
wrap('lf_cross', a => { if (a[2] > 0) log('cross', Math.round(a[0]) + ',' + Math.round(a[1])); });
wrap('lf_tick', a => { if (a[2] > 0) log('tick', Math.round(a[0]) + ',' + Math.round(a[1])); });
wrap('lf_blackCard', a => log('blackcard', a[1]));
wrap('lf_gavel', a => { if ((a[3] || 0) >= 0.98) log('gavel', ''); });
wrap('lf_flipCard', a => { if (a[4] >= 0.5) log('flip', Math.round(a[0]) + ',' + Math.round(a[1])); });
wrap('lf_news', a => log('news', a[4] || ''));
wrap('lf_ringWave', a => log('ring', Math.round(a[0]) + ',' + Math.round(a[1])));
wrap('lf_sfx', a => log('life', String(a[0])));   // 25 Nov: background life marks what you can hear (angles/life/*.js)
wrap('lf_shake', a => { const c = a[0]; if (c.t >= a[1] && c.t - a[1] < 0.2) log('shake', String(a[1]), {at: a[1]}); });
wrap('person', a => { const o = a[0] || {}; if (o.walk) { const c = window._CUR; if (!c) return;
  const k = c.start + '|' + (o.col || '') + (o.hair || ''); window._WALK = window._WALK || {}; const w = window._WALK[k] || (window._WALK[k] = {t0: c.t, t1: c.t, cut: c.shot + ':' + c.angle, extra: !!o.extra}); w.t1 = c.t; } });
const _draw = window.draw; window.draw = t => { const c = ctxFor(t); window._CUR = c; return _draw(t); };
"""

# kind -> (sound file, dB relative to narration, max length s, offset s)
SOUNDS = {
    "tag": ("pop-explainer.mp3", -14, 0.5, 0.0), "bubble": ("pop-bubble.mp3", -13, 0.5, 0.0), "stamp": ("stamp-thud.mp3", -8, 0.8, 0.0),
    "counter": ("coins-handling.mp3", -16, 0.9, 0.0), "cross": ("impact-blow.mp3", -12, 0.5, 0.0), "tick": ("correct-ding.mp3", -15, 0.6, 0.0),
    "blackcard": ("typewriter-soft.mp3", -12, 0.45, 0.0), "gavel": ("gavel-wood.mp3", -6, 1.0, -0.02), "flip": ("paper-flick.mp3", -12, 0.5, 0.0),
    "news": ("paper-page-big.mp3", -12, 0.8, 0.0), "ring": ("phone-old-ring.mp3", -14, 1.6, 0.0), "shake": ("impact-of-a-blow.mp3", -9, 0.7, 0.0),
    "whip": ("whoosh-fast.mp3", -12, 0.5, -0.02),
}
# background life (25 Nov rollout): key passed to lf_sfx(key) -> (sound file, dB relative to narration, max length s, offset s).
# Kept low: life is never the focus, and the voice must stay 15 dB over everything else.
LIFE = {"typing": ("keyboard-typing.mp3", -25, 2.0, 0.0), "phone_ring": ("phone-old-ring.mp3", -23, 1.4, 0.0),
        "kettle": ("kettle-boiling.mp3", -25, 2.5, 0.0), "cat": ("cat-meow.mp3", -23, 1.0, 0.0), "car_pass": ("road-traffic.mp3", -25, 3.0, 0.0),
        "truck": ("truck-driving.mp3", -25, 3.0, 0.0), "clock": ("wall-clock-tick.mp3", -25, 2.0, 0.0), "pen": ("pen-writing.mp3", -23, 1.2, 0.0),
        "papers": ("papers-moving.mp3", -23, 1.0, 0.0), "radio": ("radio-static.mp3", -27, 1.5, 0.0), "keys": ("keys-moving.mp3", -23, 0.8, 0.0),
        "porch_step": ("wood-porch-step.mp3", -23, 0.6, 0.0)}
# words in an angle name that say what a shake is (a door, a trunk, a stack of cash): a better sound than a plain blow
SHAKE_BY_WORD = [("door", "door-slam.mp3"), ("trunk", "door-hard-shut.mp3"), ("van", "door-hard-shut.mp3"), ("gavel", "gavel-wood.mp3"),
                 ("stamp", "stamp-thud.mp3"), ("cash", "money-bag-drop.mp3"), ("stack", "money-bag-drop.mp3"), ("cube", "money-bag-drop.mp3"),
                 ("box", "wood-plank-pile.mp3"), ("calc", "typewriter-click.mp3"), ("tape", "tape-switch.mp3"), ("vhs", "tape-switch.mp3")]
# place (shot plate prefix) -> quiet bed under the whole shot (no music, SOUND.md)
BEDS = {"lot": ("city-night.mp3", -26), "road": ("wind-blowing.mp3", -28), "vault": ("office-ambience.mp3", -29), "bank": ("office-ambience.mp3", -28),
        "mexico": ("sea-waves-birds.mp3", -27), "fbi": ("office-ambience.mp3", -29), "court": ("office-ambience.mp3", -31),
        "trailer": ("wind-blowing.mp3", -30), "mansion": ("birds-morning.mp3", -28)}


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("crash", lambda *_: (print("PAGE CRASHED", flush=True), os._exit(3)))
        pg.set_default_timeout(120000)
        await pg.goto((H / "index.html").as_uri())
        await pg.evaluate(HOOK)
        n = int(CUTS["duration"] * FPS)
        t0 = time.time()
        for k in range(0, n, 150):   # 10 s of film per call, so progress shows and a crash is seen at once
            await pg.evaluate(f"(()=>{{for(let i={k};i<{min(n, k + 150)};i++)draw(i/{FPS})}})()")
            if k % 1500 == 0: print(f"{k / FPS / 60:5.1f} of {n / FPS / 60:.1f} min, {time.time() - t0:.0f} s, {len(errs)} errors", flush=True)
        ev = await pg.evaluate("window._EV"); walks = await pg.evaluate("Object.values(window._WALK||{})")
        if errs: print("PAGE ERRORS:", errs[:5])
        await b.close()
    whips = await whip_cuts()
    out = []
    for e in ev:
        if e["kind"] == "life":
            if e["key"] not in LIFE: print("unknown life sound key:", e["key"], e["cut"]); continue
            snd, g, ln, off = LIFE[e["key"]]
            out.append({"t": round(e["t"] + off, 3), "sfx": snd, "gain": g, "len": ln, "see": f"life {e['key']}", "cut": e["cut"]}); continue
        snd, g, ln, off = SOUNDS[e["kind"]]
        if e["kind"] == "shake":
            snd = next((s for w, s in SHAKE_BY_WORD if w in e["cut"].split(":")[1]), snd)
        out.append({"t": round(e["t"] + off, 3), "sfx": snd, "gain": g, "len": ln, "see": f"{e['kind']} {e['key'][:40]}".strip(), "cut": e["cut"]})
    for w in walks:
        if w["t1"] - w["t0"] >= 0.4:
            ex = w.get("extra")   # a background extra far back walks quieter than the cast
            out.append({"t": round(w["t0"], 3), "sfx": "footsteps-tunnel.mp3", "gain": -24 if ex else -17, "len": round(min(4.0, w["t1"] - w["t0"] + 0.1), 2), "see": "walk extra" if ex else "walk", "cut": w["cut"]})
    for t, cut in whips:
        s, g, ln, off = SOUNDS["whip"]; out.append({"t": round(t + off, 3), "sfx": s, "gain": g, "len": ln, "see": "whip pan", "cut": cut})
    out.sort(key=lambda e: e["t"])
    (H / "sfx_raw.json").write_text(json.dumps({"events": out}, indent=0))
    finish(out)


# which sound wins when two land together (lower = stronger claim)
PRIO = {"stamp": 0, "gavel": 0, "shake": 1, "cross": 2, "blackcard": 2, "ring": 2, "news": 3, "counter": 3, "flip": 3, "bubble": 4,
        "tag": 4, "tick": 5, "whip": 6, "walk": 7, "life": 8}


def thin(out):
    """one sound per thing seen, never stacked: same-frame repeats (3 ticks drawn at once) become one; a camera shake with no
    named object (door, trunk, cash...) only sounds when nothing else is heard within 0.35 s; within any 0.25 s only the strongest
    claim plays; walks start 0.2 s after a cut sound instead of on top of it; at most 3 sounds in any one second."""
    kind = lambda e: e["see"].split()[0]
    ev = [e for e in out if not (kind(e) == "shake" and e["sfx"] == SOUNDS["shake"][0]
                                and any(o is not e and kind(o) != "walk" and abs(o["t"] - e["t"]) < 0.35 for o in out))]
    for e in ev:
        if kind(e) == "shake" and e["sfx"] == SOUNDS["shake"][0]: e["gain"] = -12
    keep = []
    for e in sorted(ev, key=lambda e: (PRIO[kind(e)], e["t"])):
        if kind(e) == "walk":
            if any(abs(k["t"] - e["t"]) < 0.2 for k in keep): e["t"] = round(e["t"] + 0.2, 3)
            if any(kind(k) == "walk" and abs(k["t"] - e["t"]) < 1.0 for k in keep): continue
        elif any(kind(k) != "walk" and abs(k["t"] - e["t"]) < 0.25 for k in keep): continue
        if sum(1 for k in keep if abs(k["t"] - e["t"]) < 0.5) >= 3: continue
        keep.append(e)
    return sorted(keep, key=lambda e: e["t"])


def finish(raw):
    out = thin(raw)
    beds = []
    for s in CUTS["shots"]:
        key = s["plate"].split("_")[0]
        if key in BEDS:
            if beds and beds[-1]["sfx"] == BEDS[key][0] and abs(beds[-1]["to"] - s["start"]) < 0.05: beds[-1]["to"] = s["end"]
            else: beds.append({"bed": True, "sfx": BEDS[key][0], "gain": BEDS[key][1], "from": s["start"], "to": s["end"], "place": key})
    (H / "sfx.json").write_text(json.dumps({"events": out, "beds": beds}, indent=0))
    cnt = collections.Counter(e["see"].split()[0] for e in out)
    lines = ["# Loomis Fargo sound spotting map", "", f"{len(out)} effects and {len(beds)} ambience beds over {CUTS['duration'] / 60:.1f} min "
             f"(Brink's-Mat reference: 279 events in 16.2 min). By kind: " + ", ".join(f"{k} {v}" for k, v in cnt.most_common()), "",
             "| time | sound | what is seen | cut |", "|---|---|---|---|"]
    lines += [f"| {e['t'] // 60:.0f}:{e['t'] % 60:05.2f} | {e['sfx']} | {e['see']} | {e['cut']} |" for e in out]
    lines += ["", "## Beds", "", "| from | to | bed | place |", "|---|---|---|---|"]
    lines += [f"| {b_['from']:.1f} | {b_['to']:.1f} | {b_['sfx']} | {b_['place']} |" for b_ in beds]
    (H / "spotting.md").write_text("\n".join(lines) + "\n")
    print(f"sfx.json: {len(out)} events (from {len(raw)} drawn), {len(beds)} beds; " + ", ".join(f"{k} {v}" for k, v in cnt.most_common()))


async def whip_cuts():
    """cuts whose angle uses whipIn get a whoosh on the cut"""
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(); await pg.goto((H / "index.html").as_uri())
        r = await pg.evaluate("CUTS.cuts.filter(c=>{const a=A[c.shot+':'+c.angle]||A[c.angle];return a&&a.whipIn}).map(c=>[c.t,c.shot+':'+c.angle])")
        await b.close(); return r

if "--from-raw" in sys.argv:   # re-thin without playing the film again
    finish(json.loads((H / "sfx_raw.json").read_text())["events"])
else:
    asyncio.run(main())
