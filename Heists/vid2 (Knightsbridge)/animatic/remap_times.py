"""Remap hard-coded absolute times in angles/*.js after the narration is re-voiced (16 Nov 2026, eleven_v4 re-take).
A time T is placed by the old timeline: inside a voice line -> same fraction of the new line; in a gap -> same offset from
the previous line's end (clamped to the gap). Cut starts are snapped to the new cut list when T was one of the old cut times.
usage: remap_times.py OLD_TIMELINE.json OLD_CUTS.json [--apply]"""
import sys, re, json, pathlib
H = pathlib.Path(__file__).resolve().parent; EP = H.parent
OLD = json.load(open(sys.argv[1])); OLDC = json.load(open(sys.argv[2])); NEW = json.load(open(EP / "build/timeline.json")); NEWC = json.load(open(H / "cuts.json"))
new_line = {l["id"]: l for l in NEW["lines"]}
def remap(T):
    # an old cut start: snap to the same cut (by index) in the new cut list
    for i, c in enumerate(OLDC["cuts"]):
        if abs(c["t"] - T) < 0.02 and i < len(NEWC["cuts"]) and NEWC["cuts"][i]["shot"] == c["shot"]: return NEWC["cuts"][i]["t"]
    L = OLD["lines"]
    for i, l in enumerate(L):
        if l["t"] <= T <= l["end"]:
            n = new_line[l["id"]]; f = (T - l["t"]) / max(1e-6, l["end"] - l["t"]); return n["t"] + f * (n["end"] - n["t"])
        if i + 1 < len(L) and l["end"] < T < L[i + 1]["t"]:
            n0, n1 = new_line[l["id"]], new_line[L[i + 1]["id"]]; return min(n0["end"] + (T - l["end"]), n1["t"] - 0.01)
    return T
PATS = [r"(\(t - )([0-9]{2,4}\.[0-9]+)", r"(\(c\.t - )([0-9]{2,4}\.[0-9]+)", r"(_drop\(t, )([0-9.]+)", r"(t: )([0-9]{2,4}\.[0-9]+)", r"(near\(c, )([0-9.]+)(\))", r"(c\.w\('[a-z0-9']+', )([0-9.]+)(\))", r"(c\.t [<>]=? )([0-9.]+)", r"(t >= )([0-9.]+)( && t < )([0-9.]+)", r"(c\.start [<>]=? )([0-9.]+)", r"(\bt [<>]=? )([0-9]{3,4}\.[0-9]+)", r"(drop: )([0-9]{3,4}\.[0-9]+)", r"((?:reader|handled|gold|vaults): )([0-9]{3,4}\.[0-9]+)"]
SFX_PATS = [r"(, )([0-9]{3,4}\.[0-9]+)( [+-] )", r"(, )([0-9]{3,4}\.[0-9]+)(\))", r"(\()([0-9]{3,4}\.[0-9]+)( \+ i)"]
apply = "--apply" in sys.argv; changes = []
for p in sorted((H / "angles").glob("*.js")) + [H / "sfx_plan.py"]:
    s = p.read_text(); s0 = s
    def rep(m):
        g = list(m.groups())
        for i, x in enumerate(g):
            if x and re.fullmatch(r"[0-9.]+", x) and float(x) >= 1.0:
                v = float(x); nv = round(remap(v), 2)
                if abs(nv - v) > 0.005: changes.append((p.name, v, nv)); g[i] = f"{nv:g}"
        return "".join(g)
    for pat in (SFX_PATS if p.suffix == ".py" else PATS): s = re.sub(pat, rep, s)
    if apply and s != s0: p.write_text(s)
for c in changes: print(f"{c[0]:<18} {c[1]:>8} -> {c[2]}")
print(len(changes), "times", "rewritten" if apply else "(dry run)")
