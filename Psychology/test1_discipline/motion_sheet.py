"""motion_sheet.py VIDEO OUT.jpg T1,T2,... [--cols 6] [--w 320]: frames of a rendered video at those times, labelled, in one grid
(motion checks: several frames through each camera move / acting beat in ONE picture; look at it with look.py rules)."""
import sys, cv2, numpy as np
v, out, ts = sys.argv[1], sys.argv[2], [float(x) for x in sys.argv[3].split(",")]
a = sys.argv[4:]; cols = int(a[a.index("--cols") + 1]) if "--cols" in a else 6; w = int(a[a.index("--w") + 1]) if "--w" in a else 320
cap = cv2.VideoCapture(v); fps = cap.get(cv2.CAP_PROP_FPS); tiles = []
for t in ts:
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(t * fps))); ok, im = cap.read()
    im = cv2.resize(im, (w, w * 9 // 16), interpolation=cv2.INTER_AREA)
    cv2.putText(im, f"{t:.2f}", (5, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 0, 0), 4); cv2.putText(im, f"{t:.2f}", (5, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 230, 255), 1)
    tiles.append(im)
while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
cv2.imwrite(out, np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)]), [cv2.IMWRITE_JPEG_QUALITY, 88]); print(out)
