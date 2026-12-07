"""Builds build/script_check.txt (the tagged shot plan) from script.txt + build/shots.py for the story-kit checkers
(check_script / check_voice / check_repeats / check_thread / story_review). script.txt stays plain narration (owner's brief,
7 Dec 2026; owner again on the shot plan, 7 Dec: "Separate plan"). Spoken words are copied unchanged; the GUARD below refuses
to write the copy if script.txt is not the approved v2.1 or if any view is wrong. Rerun after every script or plan edit.
usage: python3 -I build/make_check_script.py   (from the video folder)"""
import hashlib, pathlib, re, sys
V = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(V / "build")); from shots import SHOTS
RAW = (V / "script.txt").read_bytes()
P = [re.sub(r"\s+", " ", p).strip() for p in RAW.decode().split("\n\n") if p.strip()]
APPROVED = "0bd10f62"   # git hash-object of script.txt v2.1, approved by the owner 7 Dec 2026: the spoken words are locked
MIN_W, MAX_W = 6, 13     # words per view: >= 1.85 s at the checker's 3 words/s, <= 5.5 s (S11) at a slow ~2.5 words/s

# chapter, first paragraph (1-based); v2 (7 Dec): mechanism-led, no numbers, no joke tags (owner: less humour)
CH = [("Cold open", 1), ("It's math", 6), ("The control room", 10), ("The twist", 18), ("Habit 1: reward the effort", 24),
      ("Habit 2: bundle it", 28), ("Habit 3: if-then plans", 31), ("Habit 4: make progress visible", 35),
      ("Habit 5: let it pile up", 40), ("Close", 44)]
WHY = {"home": "the viewer's own life: where the hard thing waits", "lab": "where the findings are staged as scenes",
       "room": "inside the head: the mechanism as a place (the control room)", "gym": "the temptation-bundling study took place at gyms",
       "wall": "a wall of chalk tallies: progress made visible", "desk": "the figure-building study's two desks"}
FACT = {6: ["F05"], 7: ["F01", "F02", "F03"], 8: ["F04"], 13: ["F06"], 15: ["F07", "F08"], 16: ["F09"], 18: ["F10"],
        19: ["F11"], 20: ["F12"], 21: ["F13"], 26: ["F14"], 30: ["F15", "F16"], 34: ["F17"], 38: ["F18", "F19"],
        41: ["F20"], 42: ["F21"]}
PAST = {16, 21, 30, 38, 41, 42}   # a study told as what happened
I_OK = {}
EXTRA = {4: ["{question: q1: why does your brain fight effort, and can it learn to want it?}"],
         9: ["{question: q2: what is doing the math, and can you change the numbers?}"], 11: ["{answer: q2}"],
         46: ["{answer: q1}"]}

# ---- GUARD: the narration is locked; every view must start on a real, unique phrase, in order, at a sane length ----
errs = []
h = hashlib.sha1(b"blob %d\0" % len(RAW) + RAW).hexdigest()[:8]
if h != APPROVED: errs.append(f"script.txt is {h}, not the approved v2.1 ({APPROVED}): the spoken words changed")
if sorted(SHOTS) != list(range(1, len(P) + 1)): errs.append(f"shots.py covers {sorted(SHOTS)[:3]}..., script has {len(P)} paragraphs")
ROWS = []   # (paragraph, view id, words) for the report
for i, p in enumerate(P, 1):
    if i not in SHOTS: continue
    plate, views, _ = SHOTS[i]
    if plate not in WHY: errs.append(f"p{i:02d}: unknown place '{plate}'")
    low, starts = p.lower(), [0]
    for ph, _d in views[1:]:
        k = low.count(ph.lower())
        if k != 1: errs.append(f'p{i:02d}: cut phrase "{ph}" found {k} times (must be exactly once)'); continue
        if '"' in ph: errs.append(f'p{i:02d}: cut phrase "{ph}" holds a quote mark')
        starts.append(low.index(ph.lower()))
    if starts != sorted(starts) or len(set(starts)) != len(starts): errs.append(f"p{i:02d}: cut phrases out of order")
    bounds = starts + [len(p)]
    for j, (a, b) in enumerate(zip(bounds, bounds[1:])):
        n = len(p[a:b].split()); vid = (views[j] if j == 0 else views[j][1]).split("]")[0] + "]"
        ROWS.append((i, vid, n))
        if len(views) > 1 and not MIN_W <= n <= MAX_W: errs.append(f"p{i:02d} {vid}: {n} words (keep {MIN_W}-{MAX_W})")
if errs:
    print("GUARD FAILED, build/script_check.txt not written:\n  " + "\n  ".join(errs)); sys.exit(1)

def size(desc):   # the shot header's framing, from the opening view
    m = re.search(r"·\s*(?:\w+\s)?(Wide|Medium|CloseUp|ExtremeCloseUp|BigCloseUp|Insert)", desc)
    return {"Wide": "WIDE", "Medium": "MEDIUM"}.get(m.group(1), "CLOSE") if m else "WIDE"
def as_list(v): return v if isinstance(v, list) else [v]

out = ["# Hard Things: TAGGED SHOT PLAN, generated from script.txt + build/shots.py by build/make_check_script.py. Do not edit;",
       "# edit build/shots.py (views) or script.txt (words, locked at v2.1).",
       "# VOICES: NARRATOR=fish_adrian_s3pro@1.12",   # Fish "Adrian" (bf322df2096a46f18c579d0baa36f41d), S3 Pro web take, sped up 1.12x afterwards with atempo (owner, 7 Dec); voice/vo.wav via story-kit voice_take.py
       "# NARRATOR: an unseen guide who talks to you about your own brain",
       "# PERSONA: calm, dark, deadpan, plain-spoken | lens: your brain is doing math, not failing | moves: the mechanism before the evidence, an honest caveat, a callback to the scale and the kitchen | never: greets, lectures, claims more than the study shows, says \"dopamine hit\"",
       "# CAST: none=no named people (v2)",
       "# NAMES: Sunday, Friday, IKEA, Lego, Wharton, Wharton School, Thanksgiving, Harvard, Clark, Robert, Teresa",
       "# CAMERA: No TopDown (no top views, owner 7 Dec)",
       "# TARGET: 540-900", ""]
ch_starts = {c[1]: c[0] for c in CH}; seen = set()
for i, p in enumerate(P, 1):
    plate, views, ex = SHOTS[i]
    if i in ch_starts: out.append(f"# CHAPTER: {ch_starts[i]}")
    out.append(f"= p{i:02d} | {plate} | {size(views[0])} | 3 | paragraph {i}")
    if plate not in seen: out.append(f"{{why: {WHY[plate]}}}"); seen.add(plate)
    if i in PAST: out.append("{past_ok: a study told as what happened}")
    if i in I_OK: out.append(f"{{i_ok: {I_OK[i]}}}")
    if ex.get("hold_ok"): out.append(f"{{hold_ok: {ex['hold_ok']}}}")
    for k in ("setup", "payoff"):
        for v in as_list(ex.get(k, [])): out.append(f"{{{k}: {v}}}")
    out += EXTRA.get(i, [])
    out.append(f"@angle: {views[0]}")
    for ph, d in views[1:]: out.append(f'@cut "{ph}": {d}')
    for k in ("mood", "state"):
        if ex.get(k): out.append(f"@{k}: {ex[k]}")
    for f in FACT.get(i, []): out.append(f"{{fact: {f}}}")
    out.append(f"NARRATOR (calm): {p}"); out.append("")
(V / "build" / "script_check.txt").write_text("\n".join(out))
# the copy's spoken lines must be script.txt's paragraphs, word for word
spoken = [l.split(": ", 1)[1] for l in out if l.startswith("NARRATOR (calm): ")]
assert spoken == P, "spoken lines differ from script.txt"
w = [n for _, _, n in ROWS]
print(f"build/script_check.txt: {len(P)} paragraphs, {sum(len(p.split()) for p in P)} words, {len(ROWS)} views "
      f"({min(w)}-{max(w)} words each, mean {sum(w)/len(w):.1f}); spoken words = script.txt {h}")
