// Background life for the dark lot near Reynolds & Reynolds (lf_lot), 25 Nov rollout.
// The lot stays DESERTED (the script says so): no extra people, no passing cars. Only two things:
//  1. the sodium lamp now and then gives a real flicker: its head, its glow and its pool on the asphalt dim together;
//  2. a stray cat crosses at the very back of the lot (feet on y 500, well behind the cast at ~600 and the cars),
//     small, drawn inside the set so every car and person stands in front of it. One world path, on global time,
//     entering and leaving beyond the frame edges (x -140 / 1420) or behind a vehicle, never popping in or out.
// Everything is drawn from the one layout const below, so every angle that calls lf_lot shows the same thing.
const LF_LOT = {
  lamp: { x: 640, y: 430, h: 340 },                    // streetLamp(x, y): head at (x - 50, y - h) = (590, 90)
  pool: { x: 595, y: 472, r: 280, flat: 0.2 },         // its pool of light on the asphalt, under the lamp head
  flick: { every: 9, len: 0.75, low: 0.22 },           // one flicker window per 9 s, at a seeded moment, some skipped
  cat: {
    y: 500, s: 0.6, speed: 100, x0: -140, x1: 1420, col: '#8a6446', stripe: '#6a4a34',
    runs: [
      // late_lockup: walks right to left along the back while Ghantt heads to his car; no stop, no sound
      { t0: 133.6, dir: -1 },
      // lot_arrival: walks in from the left, stops in the lamp's pool between Chambers and the near helper,
      // turns its eyes to camera and meows in the pause after "trunks open" (397.5 -> "now" 398.6), then walks off right
      { t0: 389.9, dir: 1, stopX: 590, stop: 1.7, meow: 0.6 },
    ],
  },
  off: ['pitch_beach', 'closing_van'],                 // the kitchen sketch of the plan + the end callback: no cat (lamp still flickers)
};

// 0..1 lamp strength: 1 normally, a short stutter of dips inside one window every `every` seconds
function lf_lotFlicker(t) {
  const F = LF_LOT.flick, n = Math.floor(t / F.every);
  if (rnd(n * 3.7 + 11) < 0.25) return 1;                         // some windows have no flicker
  const lt = t - (n * F.every + rnd(n * 13 + 5) * (F.every - F.len - 0.2));
  if (lt < 0 || lt > F.len) return 1;
  const steps = [[0.07, 0], [0.14, 1], [0.27, 0], [0.33, 0.6], [0.5, 0], [0.75, 0.8]];   // [until, level]: off/on stutter
  for (const [u, lv] of steps) if (lt < u) return F.low + (1 - F.low) * lv;
  return 1;
}

// The lamp, its glow and its pool (called by lf_lot instead of the bare streetLamp line)
function lf_lotLamp(t) {
  const L = LF_LOT.lamp, P = LF_LOT.pool, k = lf_lotFlicker(t);
  streetLamp(L.x, L.y, t, `rgba(${Math.round(255 * k)},${Math.round(150 * k)},${Math.round(40 * k)},A)`, L.h);
  if (k < 0.99) { rr(L.x - 70, L.y - L.h - 18, 40, 16, 6); fs(`rgba(70,46,22,${(1 - k).toFixed(2)})`, 2.5); }   // the bulb head goes dark with it
  X.save(); X.beginPath(); X.rect(-600, 430, W + 1200, 800); X.clip();
  X.translate(P.x, P.y); X.scale(1, P.flat); glow(0, 0, P.r, 'rgba(255,176,80,A)', 0.2 * k);
  X.restore();
  return k;
}

// Where the cat is at time t (world coords), or null when it is off the lot
function lf_lotCatAt(t) {
  const C = LF_LOT.cat;
  for (const r of C.runs) {
    const dt = t - r.t0; if (dt < 0) continue;
    const xs = r.dir > 0 ? C.x0 : C.x1, d1 = r.stopX != null ? Math.abs(r.stopX - xs) : Infinity;
    let s = C.speed * dt, pt = -1;
    if (s > d1) { const after = dt - d1 / C.speed; if (after < r.stop) { s = d1; pt = after; } else s = C.speed * (dt - r.stop); }
    const x = xs + r.dir * s;
    if (x < C.x0 || x > C.x1) continue;
    return { x, y: C.y, dir: r.dir, walk: pt < 0, ph: s * 0.21, pt, run: r };
  }
  return null;
}

function lf_lotCat(t) {
  if (!lf_lifeOn(LF_LOT.off)) return;
  const c = lf_lotCatAt(t); if (!c) return;
  const C = LF_LOT.cat, r = c.run;
  const look = !c.walk && c.pt > 0.25 && c.pt < r.stop - 0.25;                     // head turned to camera while it stands
  const meow = !c.walk && r.meow != null && c.pt > r.meow && c.pt < r.meow + 0.45;
  if (meow) lf_sfx('cat');
  const sw = c.walk ? Math.sin(c.ph) : 0, bob = c.walk ? Math.abs(Math.cos(c.ph)) * 1.2 : 0;
  X.save(); X.translate(c.x, c.y); X.scale(c.dir * C.s, C.s);
  ell(0, 1, 26, 3.5); X.fillStyle = 'rgba(0,0,0,.28)'; X.fill();                    // contact shadow under the feet
  // tail (ink under-stroke, then fur), slow sway; curls up while it stands
  const ts = Math.sin(t * (c.walk ? 3 : 1.6)) * 4, up = c.walk ? 0 : 6;
  for (const [w, col] of [[7, INK], [3.5, C.col]]) { X.beginPath(); X.moveTo(-17, -17 - bob); X.quadraticCurveTo(-31, -22 - bob, -30 + ts, -36 - up - bob); X.lineCap = 'round'; X.lineWidth = w; X.strokeStyle = col; X.stroke(); }
  // legs: diagonal pairs swing together; feet stay on y = 0
  for (const [lx, p] of [[-12, 1], [-7, -1], [9, -1], [14, 1]]) { const fx = lx + p * sw * 4.5; line(lx, -12 - bob, fx, 0, 6, INK); line(lx, -12 - bob, fx, -0.5, 3, C.col); }
  // body + tabby stripes
  ell(0, -16 - bob, 19, 7.5); fs(C.col, 2);
  for (const sx of [-8, -2, 4]) line(sx, -22.5 - bob, sx - 2, -17 - bob, 2, C.stripe);
  // head, ears
  const hx = 20, hy = -24 - bob;
  poly([[hx - 6, hy - 4], [hx - 4, hy - 13], [hx + 0.5, hy - 6]]); fs(C.col, 1.8);
  poly([[hx + 1, hy - 6], [hx + 5, hy - 13], [hx + 6.5, hy - 3]]); fs(C.col, 1.8);
  circ(hx, hy, 7.5); fs(C.col, 2);
  if (look) {   // eyeshine to camera
    circ(hx - 2.8, hy - 1, 1.9); fs('#d9e27a', 0); circ(hx + 2.8, hy - 1, 1.9); fs('#d9e27a', 0);
    if (meow) { ell(hx, hy + 3.8, 1.8, 2.4); fs('#3a1818', 0); }
  } else { circ(hx + 4, hy - 1.5, 1.4); fs(INK, 0); }
  X.restore();
}
