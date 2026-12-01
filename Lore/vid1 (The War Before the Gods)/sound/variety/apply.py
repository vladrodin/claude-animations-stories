"""Apply plan.py to the scene files. Run from the video folder: python3 sound/variety/apply.py [--dry]"""
import re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from plan import PLAN
D = pathlib.Path("animatic/scenes"); dry = "--dry" in sys.argv

def calls(line):
    out = []
    for m in re.finditer(r"\bsfx\(", line):
        i, depth = m.end(), 1
        while depth:
            depth += {"(": 1, ")": -1}.get(line[i], 0); i += 1
        args = line[m.end():i - 1]
        nm = re.search(r"'([a-z0-9-]+)'", args)
        out.append((m.start(), i, args, nm.group(1) if nm else None))
    return out

def split_args(a):
    parts, depth, cur = [], 0, ""
    for ch in a:
        if ch in "([{": depth += 1
        if ch in ")]}": depth -= 1
        if ch == "," and depth == 0: parts.append(cur); cur = ""
        else: cur += ch
    parts.append(cur); return [p.strip() for p in parts]

by = {}
for sc, ln, nm, act in PLAN: by.setdefault((sc, ln), []).append((nm, act))
errs, n = [], 0
for (sc, ln), acts in sorted(by.items()):
    f = D / f"{sc}.js"; L = f.read_text().split("\n"); line = L[ln - 1]
    cs = calls(line); edits = []
    for nm, act in acts:
        hits = [c for c in cs if c[3] == nm]
        if not hits: errs.append(f"{sc}:{ln} no {nm}"); continue
        if isinstance(act, tuple) and act[0] == "idx": hits = [hits[act[1]]]; act = act[2]
        if act == "keep": continue
        for c in hits: edits.append((c, act))
    for (s, e, args, nm), act in sorted(edits, key=lambda x: -x[0][0]):
        a = split_args(args)
        if act == "cut":
            pre, post = line[:s], line[e:]
            if re.search(r"(^\s*|;\s*|\{\s*)$", pre) and post.startswith(";"): line = pre.rstrip() + (" " if pre.strip() else pre[:len(pre)-len(pre.lstrip())]) + post[1:].lstrip() if pre.strip() else pre + post[1:].lstrip()
            else: line = pre + "0 /*cut " + nm + "*/" + post
        elif act[0] == "gain":
            a = a[:2] + [str(act[1])] + a[3:]; line = line[:s] + "sfx(" + ", ".join(a) + ")" + line[e:]
        elif act[0] == "swap":
            _, new, g, dt = act
            a[1] = f"'{new}'"
            if g is not None: a = a[:2] + [str(g)] + a[3:] if len(a) > 2 else a + [str(g)]
            if dt: a[0] = f"{a[0]} {'-' if dt < 0 else '+'} {abs(dt)}"
            line = line[:s] + "sfx(" + ", ".join(a) + ")" + line[e:]
        n += 1
    if dry: print(f"{sc}:{ln}\n  - {L[ln-1].strip()[:200]}\n  + {line.strip()[:200]}")
    L[ln - 1] = line
    if not dry: f.write_text("\n".join(L))
print("edits", n, "errors", errs)
