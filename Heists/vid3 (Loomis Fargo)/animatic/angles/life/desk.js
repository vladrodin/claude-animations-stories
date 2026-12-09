// Background life for the explainer desk (25 Nov rollout, owner-approved plan).
// The desk is the explainer surface, so no people. Two small things only:
//  - a coffee mug on the wood at the top-right corner (the banter inset owns the bottom-right), outside the green mat, with steam curling off it (same spot in every desk angle);
//  - the desk lamp flickers once in a while: a quick double dip of the whole lit scene (captions and banter stay steady).
const LF_DESK_LIFE = { mug: [1233, 118], flickPeriod: 43, flickPhase: 17 };

function lf_deskLife(t) {
  window._lfDeskAt = t;   // tells the after-scene hook that this frame is a desk frame
  const [mx, my] = LF_DESK_LIFE.mug;
  // top-down mug: saucer shadow, cup, handle, dark coffee with a light rim
  circ(mx + 4, my + 5, 33); X.fillStyle = 'rgba(0,0,0,.28)'; X.fill();
  rr(mx - 8, my - 46, 16, 22, 7); fs('#e9e2d2', 3);   // handle points up-left, away from the frame edge
  circ(mx, my, 30); fs('#e9e2d2', 3);
  circ(mx, my, 21); fs('#4a2c1a', 2);
  ell(mx - 6, my - 7, 7, 4); X.fillStyle = 'rgba(255,230,190,.35)'; X.fill();
  // steam: three soft wisps rising and drifting, each on its own loop
  X.save(); X.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const u = lf_loop(t, 3.2, k * 1.07), a = Math.sin(u * Math.PI) * 0.22;
    if (a <= 0.01) continue;
    X.beginPath();
    for (let i = 0; i <= 10; i++) {
      const s = i / 10, y = my + 4 - (u * 60 + s * 40), x = mx - 14 - u * 18 + k * 7 + Math.sin(s * 5 + t * 2.1 + k) * (6 + s * 8);
      i ? X.lineTo(x, y) : X.moveTo(x, y);
    }
    X.lineWidth = 7; X.strokeStyle = `rgba(245,240,230,${a.toFixed(3)})`; X.stroke();
  }
  X.restore();
}

// Lamp flicker: 0 normally; a quick double dip lasting about a quarter second, once every flickPeriod seconds.
function lf_deskFlicker(t) {
  const p = (t + LF_DESK_LIFE.flickPhase) % LF_DESK_LIFE.flickPeriod;
  if (p > 0.3) return 0;
  return (p < 0.07 || (p > 0.14 && p < 0.22)) ? 1 : 0;
}

// Called by index.html after the angle has drawn (before captions and banter): dims the scene on a flicker frame.
window._lfAfterScene = function (c) {
  if (window._lfDeskAt !== c.t) return;
  const f = lf_deskFlicker(c.t);
  if (!f) return;
  X.save(); X.setTransform(R, 0, 0, R, 0, 0); X.fillStyle = 'rgba(10,6,2,.22)'; X.fillRect(0, 0, W, H); X.restore();
};
