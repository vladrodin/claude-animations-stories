"""Review page for the sound map (16 Nov 2026, user: "give me a map of what and when you will trigger it before rendering").
Reads sfx_plan.json + cuts.json + mix.wav + the last render; writes sound_map/index.html (frames inline) and
sound_map/clips/*.mp3 (3 s of the real mix around each sound). usage: sound_map.py VIDEO [T_MAX]"""
import json, re, sys, subprocess, base64, html, pathlib
H = pathlib.Path(__file__).resolve().parent
# usage: sound_map.py VIDEO [TMAX] | sound_map.py VIDEO TMIN TMAX VIDEO_START OUTDIR TEMPLATE   (part pages, e.g. 5:00 to the end)
V = sys.argv[1]; A = sys.argv[2:]
TMIN, TMAX, VOFF = (float(A[0]), float(A[1]), float(A[2])) if len(A) >= 3 else (0, float(A[0]) if A else 300, 0)
OUT = H / (A[3] if len(A) > 3 else "sound_map"); TPL = H / (A[4] if len(A) > 4 else "sound_map_template.html"); (OUT / "clips").mkdir(parents=True, exist_ok=True)
D = json.load(open(H / "cuts.json")); CUTS, SHOTS, WORDS = D["cuts"], {s["id"]: s for s in D["shots"]}, D["words"]
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
def anchor(a):
    m = re.match(r"(cut|word|shot|end):([^#+\-]+(?::[^#+\-]+)?)(?:#(\d+))?([+-][\d.]+)?$", a)
    kind, key, nth, off = m.group(1), m.group(2), int(m.group(3) or 1), float(m.group(4) or 0)
    if kind == "cut": hits = [c["t"] for c in CUTS if f"{c['shot']}:{c['angle']}" == key]
    elif kind == "word":
        shot, w = key.split(":"); s = SHOTS[shot]; k = norm(w)
        hits = [t for x, t in WORDS if s["start"] - 0.01 <= t <= s["end"] and norm(x).startswith(k)]
    else: hits = [SHOTS[key]["start"] if kind == "shot" else SHOTS[key]["end"]]
    return hits[nth - 1] + off
def frame(t):
    r = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{max(0, t - VOFF):.2f}", "-i", V, "-frames:v", "1", "-vf", "scale=224:126", "-q:v", "6", "-f", "mjpeg", "-"], capture_output=True).stdout
    return "data:image/jpeg;base64," + base64.b64encode(r).decode()
def clip(t0, name):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{max(0, t0):.2f}", "-t", "3.2", "-i", str(H / "mix.wav"), "-ac", "1", "-b:a", "64k", str(OUT / "clips" / name)])
def mmss(t): return f"{int(t // 60)}:{t % 60:04.1f}"
def loud(g): return ("loud", "Loud") if g >= -4 else ("mid", "Medium") if g >= -9 else ("soft", "Soft")

rows, n = [], 0
for e in json.load(open(H / "sfx_plan.json")):
    if "section" in e: rows.append(("sec", e["section"])); continue
    if "bed" in e:
        t, t1 = anchor(e["from"]), anchor(e["to"])
        if t > TMAX or t < TMIN: continue
        n += 1; name = f"{n:03d}.mp3"; clip(t + 0.3, name)
        rows.append(("bed", dict(n=n, t=t, t1=t1, sfx=e["bed"], g=e["gain"], see=e["see"], img=frame(t + 0.8), clip=name)))
    else:
        t = anchor(e["at"])
        if t > TMAX or t < TMIN: continue
        n += 1; name = f"{n:03d}.mp3"; tape = e["sfx"] == "paper-flick"
        if not tape: clip(t - 1.0, name)
        rows.append(("fx", dict(n=n, t=t, sfx=e["sfx"], g=e["gain"], see=e["see"], tape=tape, img=None if tape else frame(t + 0.25), clip=None if tape else name)))

def row_html(kind, r):
    if kind == "sec": return f'<h2 class="sec">{html.escape(r)}</h2>'
    lk, lw = loud(r["g"])
    when = f'{mmss(r["t"])}<span class="to">to {mmss(r["t1"])}</span>' if kind == "bed" else mmss(r["t"])
    play = f'<button class="play" data-clip="clips/{r["clip"]}" aria-label="Play {mmss(r["t"])}">&#9654;</button>' if r.get("clip") else '<span class="play none"></span>'
    img = f'<img src="{r["img"]}" alt="" loading="lazy" width="224" height="126">' if r.get("img") else '<div class="noimg">label</div>'
    tag = '<span class="kind">background</span>' if kind == "bed" else ""
    cls = "row bed" if kind == "bed" else "row tape" if r.get("tape") else "row"
    return f'''<div class="{cls}" data-n="{r["n"]}" data-when="{mmss(r["t"])}" data-sfx="{r["sfx"]}">
 <div class="when">{when}</div>{play}<div class="pic">{img}</div>
 <div class="what"><div class="see">{html.escape(r["see"])}</div><div class="snd"><code>{r["sfx"]}</code>{tag}<span class="lv {lk}">{lw}</span></div></div>
 <textarea id="note{r["n"]}" class="note" rows="2" placeholder="Note"></textarea></div>'''

removed = [("0:17", "coins clinking", "no coins are falling on screen"), ("1:56", "kettle boiling", "there is no kettle in the guard room"),
           ("4:01", "camera shutter + reporters' flashes", "no cameras on screen"), ("4:42", "old phone ringing", "no phone in the arrest shot"),
           ("4:4x", "wooden knock on 'convicted'", "nothing is hit; the judge shot now gets the gavel"), ("0:20-0:36", "dings on spoken words", "replaced by sounds on the counter, the card drop and the typing")]
n_fx = sum(1 for k, r in rows if k == "fx"); n_bed = sum(1 for k, r in rows if k == "bed"); n_tape = sum(1 for k, r in rows if k == "fx" and r["tape"])
rows = [x for i, x in enumerate(rows) if x[0] != "sec" or (i + 1 < len(rows) and rows[i + 1][0] != "sec")]
body = "\n".join(row_html(k, r) for k, r in rows)
rem = "".join(f"<li><b>{a}</b> {html.escape(b)}: {html.escape(c)}</li>" for a, b, c in removed)
page = TPL.read_text().replace("{{ROWS}}", body).replace("{{REMOVED}}", rem) \
    .replace("{{NFX}}", str(n_fx - n_tape)).replace("{{NTAPE}}", str(n_tape)).replace("{{NBED}}", str(n_bed))
(OUT / "index.html").write_text(page)
print(f"{n_fx} effects ({n_tape} labels), {n_bed} backgrounds -> {OUT / 'index.html'}")
