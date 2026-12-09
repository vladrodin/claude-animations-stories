"""Places the eye sees per minute: one still in the middle of every cut, a background signature from the frame border
(top band + left/right strips + bottom band, 8x8 colour grid each, so characters and props in the middle barely count),
and a place change wherever the signature jumps. Prints the rate and the threshold sensitivity."""
import json, sys, pathlib, numpy as np, cv2
H = pathlib.Path(sys.argv[1]); d = json.loads((H / "cuts.json").read_text()); cuts = d["cuts"]
ends = [c["t"] for c in cuts[1:]] + [d["duration"]]
sig = []
for i, c in enumerate(cuts):
    im = cv2.imread(str(H / "stills" / f"cut_{i:03d}_{c['shot']}_{c['angle']}.jpg"))
    im = cv2.resize(im, (192, 108)).astype(np.float32)
    parts = [im[:18], im[-18:], im[:, :24], im[:, -24:]]
    sig.append(np.concatenate([cv2.resize(p, (8, 8)).ravel() for p in parts]))
dist = [float(np.mean(np.abs(a - b))) for a, b in zip(sig, sig[1:])]
blk = [c["desc"].lower().startswith("black") for c in cuts]
for th in (12, 18, 25):
    n = sum(1 for x in dist if x > th)
    print(f"threshold {th}: {n} background changes = {n / (d['duration'] / 60):.1f} a minute")
json.dump(dist, open(H.parent / "review" / "place_changes.json", "w"))
