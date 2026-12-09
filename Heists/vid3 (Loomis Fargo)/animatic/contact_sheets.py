"""Contact sheets for the owner (BUILD.md: one frame every 2 s, per act), labelled with the time and the cut.
usage: .venv/bin/python animatic/contact_sheets.py        (after render.py --stills has made stills/t*.jpg for every 2 s)
Writes review/sheets/<n>_<chapter>_<k>.jpg, 30 frames (one minute) per sheet."""
import json, pathlib, re
import cv2, numpy as np
H = pathlib.Path(__file__).resolve().parent; EP = H.parent
CUTS = json.loads((H / "cuts.json").read_text()); OUT = EP / "review" / "sheets"; OUT.mkdir(parents=True, exist_ok=True)
chap, cur = {}, None
for l in (EP / "script.txt").read_text().splitlines():
    if l.startswith("# CHAPTER:"): cur = l.split(":", 1)[1].strip()
    m = re.match(r"= (\w+) \|", l)
    if m: chap[m.group(1)] = cur
def cut_at(t):
    c = None
    for x in CUTS["cuts"]:
        if x["t"] <= t: c = x
    return c
groups = {}
for t in [i * 2.0 + 1.0 for i in range(int(CUTS["duration"] // 2))]:
    c = cut_at(t); groups.setdefault(chap[c["shot"]], []).append((t, c))
for n, (ch, items) in enumerate(groups.items()):
    for k in range(0, len(items), 30):
        tiles = []
        for t, c in items[k:k + 30]:
            im = cv2.resize(cv2.imread(str(H / "stills" / f"t{t:07.2f}.jpg")), (384, 216))
            bar = np.zeros((20, 384, 3), np.uint8)   # label ABOVE the frame, so nothing at the top of the picture is hidden
            cv2.putText(bar, f"{int(t // 60)}:{t % 60:04.1f}  {c['shot']}:{c['angle']}"[:52], (4, 14), 0, 0.42, (0, 255, 255), 1)
            tiles.append(np.vstack([bar, im, np.zeros((4, 384, 3), np.uint8)]))
        while len(tiles) % 5: tiles.append(np.zeros_like(tiles[0]))
        safe = re.sub(r"[^A-Za-z0-9]+", "_", ch).strip("_")
        cv2.imwrite(str(OUT / f"{n}_{safe}_{k // 30}.jpg"), np.vstack([np.hstack(tiles[i:i + 5]) for i in range(0, len(tiles), 5)]), [cv2.IMWRITE_JPEG_QUALITY, 82])
print("sheets in", OUT, sorted(p.name for p in OUT.glob("*.jpg")))
