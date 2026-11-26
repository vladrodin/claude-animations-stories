"""TIMELINE for the sketch animatic: script.txt (@angle / @cut "phrase") + voice/words.json -> build/timeline.js + MERGES.md
usage (from Animation/):  python3 "2D/Kratos/vid2 (Oath to Ares)/animatic/build_timeline.py"

Every view in the script lands on its phrase's first word (minus 0.08 s). The 2D base sets the shortest view at ~1.85 s
(_shared/rules-2d/STAGING.md) and the owner's 25 Nov note bans flashes. Where two script cuts land closer than that, the later
one becomes a BEAT inside the view before it (the set of cuts kept is the one with the most views) (an action, a cue or a camera move on its word) instead of a hard cut. Nothing in
the script is dropped: every view's content still lands on its word. MERGES.md lists every merge for the owner.
Views are ordered by their time in the voice (the script listed one wife-scene cut out of spoken order)."""
import re, json, pathlib

HERE = pathlib.Path(__file__).resolve().parent
VID = HERE.parent
MIN = 1.85          # 2D base: no view shorter than ~1.85 s
TAIL = 3.4          # after the last word: the eye closes and the next-story card holds
CHAPTER_LEAD = 1.2  # a chapter shot starts this long before its first word (the 1.3 s chapter pause holds the banner)

norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower().replace("’", "'"))

def main():
    W = json.loads((VID / "voice" / "words.json").read_text()); job = json.loads((VID / "voice" / "job.json").read_text())
    ws = [norm(w["w"]) for w in W]
    def find(ph, after):
        q = [norm(x) for x in ph.split()]
        for i in range(len(ws)):
            if W[i]["t0"] >= after - 0.01 and ws[i:i + len(q)] == q: return round(W[i]["t0"] - 0.08, 3)
        raise SystemExit(f"phrase not found after {after:.2f}: {ph!r}")
    shots, cur, chap = [], None, None
    for l in (VID / "script.txt").read_text().splitlines():
        if l.startswith("# CHAPTER:"): chap = l[10:].strip()
        elif l.startswith("= "):
            p = [x.strip() for x in l[2:].split("|")]
            cur = {"id": p[0], "place": p[1], "size": p[2], "chapter": chap, "views": []}; shots.append(cur); chap = None
        elif l.startswith("@angle:"):
            m = re.match(r"@angle: \[(\w+)\] (.*)", l); cur["views"].append({"v": m[1], "phrase": None, "desc": m[2]})
        elif l.startswith("@cut"):
            m = re.match(r'@cut "([^"]+)": \[(\w+)\] (.*)', l); cur["views"].append({"v": m[2], "phrase": m[1], "desc": m[3]})
        elif l.startswith("[card"): cur["card"] = re.findall(r'"([^"]+)"', l)[0]
        elif l.startswith("@move:"): cur["move"] = l[6:].strip()
    first = {}
    for L in job["lines"]:
        lw = [w for w in W if w["line"] == L["id"]]; first.setdefault(L["shot"], lw[0]["t0"])
    for k, s in enumerate(shots):
        s["t0"] = 0.0 if k == 0 else round(first[s["id"]] - (CHAPTER_LEAD if s.get("card") else 0.25), 3)
        for v in s["views"]: v["t"] = s["t0"] if v["phrase"] is None else find(v["phrase"], s["t0"])
        s["views"].sort(key=lambda v: v["t"])
    end = round(W[-1]["t1"] + TAIL, 2)
    # merge: per shot, try every set of cuts (the first view always cuts) whose views are all >= MIN long; keep the set with the
    # most views, then the shortest longest view, then views closest to ~3 s (the 2D base: a new angle every 3-4 s)
    import itertools
    merges = []
    for k, s in enumerate(shots):
        nxt = shots[k + 1]["t0"] if k + 1 < len(shots) else end
        T = [v["t"] for v in s["views"]]; n = len(T); best = None
        for mask in itertools.product([0, 1], repeat=n - 1):
            idx = [0] + [i + 1 for i, b in enumerate(mask) if b]; edges = [T[i] for i in idx] + [nxt]
            d = [b - a for a, b in zip(edges, edges[1:])]
            if min(d) < MIN: continue
            score = (len(idx), -max(d), -sum((x - 3.0) ** 2 for x in d))
            if best is None or score > best[0]: best = (score, idx)
        keep = set(best[1]); kept = []
        for i, v in enumerate(s["views"]):
            v["beats"] = []
            if i in keep: kept.append(v)
            else: kept[-1]["beats"].append({"v": v["v"], "phrase": v["phrase"], "t": v["t"], "desc": v["desc"]}); merges.append((s["id"], kept[-1]["v"], v))
        s["kept"] = kept
        for i, v in enumerate(kept): v["t1"] = kept[i + 1]["t"] if i + 1 < len(kept) else nxt
        s["t1"] = nxt
    out = {"end": end, "shots": [{**{k: s[k] for k in ("id", "place", "size", "chapter", "t0", "t1") if k in s}, "card": s.get("card"), "move": s.get("move"),
            "views": [{"v": v["v"], "t": v["t"], "t1": round(v["t1"], 3), "phrase": v["phrase"], "desc": v["desc"], "beats": v["beats"]} for v in s["kept"]]} for s in shots]}
    (HERE / "build").mkdir(exist_ok=True)
    (HERE / "build" / "timeline.json").write_text(json.dumps(out, indent=1))
    (HERE / "build" / "timeline.js").write_text("window.TL=" + json.dumps(out) + ";\n")
    # report
    rows = ["# Sketch animatic: cuts that play as beats inside a view", "",
            "The voice runs about 180 words a minute, so some script cuts land under 1.85 s apart (the 2D base minimum, and the owner's",
            "25 Nov \"no flashes\" note). Those play as an action, a cue or a camera move inside the view before, landing on the same word.",
            "Nothing from the script is dropped. Built by `animatic/build_timeline.py`.", "", "| Scene | Plays inside | Beat | On the words |", "|---|---|---|---|"]
    for sid, into, v in merges: rows.append(f"| {sid} | {into} | {v['v']}: {v['desc']} | \"{v['phrase'] or '(start)'}\" |")
    nviews = sum(len(s["kept"]) for s in shots); durs = [v["t1"] - v["t"] for s in shots for v in s["kept"]]
    rows += ["", f"Views after merging: {nviews} (script: {sum(len(s['views']) for s in shots)}); shortest {min(durs):.2f} s, longest {max(durs):.2f} s, "
             f"mean {sum(durs) / len(durs):.2f} s; film {end:.2f} s."]
    (HERE / "MERGES.md").write_text("\n".join(rows) + "\n")
    for s in out["shots"]:
        print(f"{s['id']:12s} {s['t0']:7.2f}-{s['t1']:7.2f} {s['place']}")
        for v in s["views"]: print(f"    {v['t']:7.2f} {v['t1'] - v['t']:5.2f}{'  LONG' if v['t1'] - v['t'] > 4.5 else ''}  {v['v']:14s} beats: {', '.join(b['v'] for b in v['beats'])}")
    print(f"{nviews} views, {len(merges)} beats, end {end}")

if __name__ == "__main__":
    main()
