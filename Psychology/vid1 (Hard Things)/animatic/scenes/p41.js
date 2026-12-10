// p41 (paragraph 41, the figure-building study): "Effort that disappears starts to feel pointless. In one study, people built small toy
// figures, and each one paid a little less than the last. For some, every finished figure stayed on the desk. For others, each one was
// taken apart while they built the next. Same pay, same task. The ones whose work vanished gave up sooner."
// 3D sketch (8 Dec 2026), built on the p14 pilot's structure: word times from the engine, ONE world function of t (p41_world) shared by
// every view, the desk set from places_lab.js (PLACES.desk: two desks under one pendant lamp, a board on the back wall).
// Screen direction: desk 1 RIGHT keeps going (the row grows toward the right); desk 2 LEFT gives up and leaves screen-left.
// The figures, the coin stacks and the parts pile are this scene's own pools (places_lab's figure() is private and pops figures in
// without a drop; the take-apart needs the head and body as two pieces). The paying / taking hands are insert HANDs from off frame.
// Views: h5_wipe (close on the board: a chalk toy figure draws on, a cloth wipes it away mid-stroke) -> h5_desks (wide, crane down to
// the two builders; a figure set down on each desk on "figures") -> h5_coins (low insert on desk 1: three coin stacks pushed across,
// 5, 4, 3 coins, each after a figure) -> h5_row (medium truck along desk 1's growing row) -> h5_apart (medium on desk 2: a hand from
// the left lifts the new figure by the head, the body drops on the parts pile) -> h5_leaves (wide: desk 2's builder slumps, stands,
// walks off screen-left on "gave up"; desk 1 keeps adding figures).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p41_t = null;
function p41_T() {
  if (p41_t) return p41_t;
  const sh = TL.shots.find(s => s.id === 'p41'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, effort: w('Effort that'), disappears: w('disappears'), starts: w('starts to feel'), pointless: w('pointless'),
    study: w('one study'), people: w('people built'), small: w('small toy'), figures: w('figures and each'), paid: w('each one paid'),
    less: w('less than'), last: w('the last'), some: w('For some'), every: w('every finished'), finished: w('finished figure'),
    stayed: w('figure stayed'), desk: w('the desk'), others: w('For others'), eachOne: w('each one was'), taken: w('taken apart'),
    apart: w('apart while'), built: w('built the next'), next: w('next Same'), same: w('Same pay'), task: w('same task'),
    ones: w('The ones whose'), vanished: w('vanished'), gave: w('gave up'), sooner: w('sooner') };
  // h5_wipe: the drawing writes on from the view start; the cloth sweeps the board left -> right from "disappears"
  T.w0 = T.disappears - 0.05; T.w1 = T.disappears + 1.3; T.stop = T.w0 + 0.5 * (T.w1 - T.w0);   // the right arm stops when the cloth reaches it
  T.again = T.pointless - 0.02;                                   // a new base stroke starts on "pointless" and gives up halfway
  // desk 1: a figure set down on the row (a sitReach, a small drop) at each of these; the coins come right after the coin-view figures
  T.P1 = [T.figures + 0.02, T.paid - 0.5, T.less - 0.3, T.last - 0.3, T.finished + 0.05, T.desk + 0.05, T.task + 0.35];
  T.C = [T.paid + 0.02, T.less + 0.02, T.last + 0.02];           // coin pushes: 5, 4, 3 coins
  // desk 2: a figure set down on "figures" (wide) and "others" (h5_apart); the hand lifts it on "each one", the body drops on "apart"
  T.P2 = [T.figures + 0.02, T.others + 0.08];
  T.reach = T.eachOne - 0.45; T.grip = T.eachOne + 0.12; T.lift = T.taken; T.drop = T.apart + 0.04; T.toss = T.apart + 0.42; T.gone = T.built + 0.1;
  // h5_leaves: builder 2 slumps on "ones", stands on "vanished", walks off screen-left on "gave up"
  T.stand = T.ones; T.walk = T.vanished;
  return (p41_t = T);
}

// ---------- 2. props: figures, coins, the parts pile (this scene's own pools) ----------
const P41_DONE = '#B8B4AC', P41_OLD = '#7A7872', P41_COIN = '#8E8A80';
const P41_ROW = i => [1.64 + i * 0.085, 0.76, 0.06];               // desk 1's row: left -> right from the builder's right side
const P41_F2 = [-1.8, 0.76, 0.02];                                 // desk 2: where the finished figure is set down (screen-left of him)
const P41_PILE = i => [-2.12 + 0.075 * (i % 4), 0.80, -0.1 + 0.09 * (i % 2) + 0.02 * Math.floor(i / 4)];
const P41_COINS1 = i => [1.12 + 0.12 * i, 0.76, -0.02], P41_COINS2 = i => [-1.22 + 0.1 * i, 0.76, -0.02];
function p41_body(S, key, col) {
  return S3D.pool(S, 'p41b_' + key, () => { const g = S3D.group([0, 0, 0]), id = 'p41fig' + key;
    S3D.cyl(0.032, 0.036, 0.012, '#3A3B40', [0, 0.006, 0], { parent: g, seg: 16, idg: id + 'b' });
    S3D.lathe([[0.001, 0.012], [0.026, 0.012], [0.022, 0.07], [0.014, 0.09], [0.001, 0.092]], col, [0, 0, 0], { parent: g, seg: 16, idg: id });
    for (const sx of [-1, 1]) rod(g, [sx * 0.018, 0.078, 0], [sx * 0.034, 0.045, 0.006], 0.005, col, { idg: id });
    S3D.contactShadow(0, 0, 0, 0.09, 0.07, 0.7, { parent: g }); return g; });
}
function p41_head(S, key, col) { return S3D.pool(S, 'p41h_' + key, () => S3D.sphere(0.017, col, [0, 0, 0], { seg: 12, seg2: 8, idg: 'p41head' + key })); }
// a whole figure standing at p (pop: 0..1 drop-in after it is set down)
function p41_fig(S, key, p, col = P41_DONE, pop = 1) {
  const dy = 0.035 * (1 - easeOut(clamp(pop))), b = p41_body(S, key, col), h = p41_head(S, key, col);
  b.position.set(p[0], p[1] + dy, p[2]); b.rotation.set(0, 0, 0); h.position.set(p[0], p[1] + dy + 0.108, p[2]);
}
// a broken figure lying on the pile (body on its side, head beside it)
function p41_broken(S, key, i, col = P41_OLD) {
  const p = P41_PILE(i), b = p41_body(S, key, col), h = p41_head(S, key, col);
  b.position.set(p[0], p[1] + 0.03, p[2]); b.rotation.set(0, 0.6 + 1.7 * rnd(i + 3), Math.PI / 2); h.position.set(p[0] + 0.05, p[1] + 0.017, p[2] + 0.04);
}
// a coin stack of n coins whose bottom centre is at p
function p41_stack(S, key, n, p) {
  const g = S3D.pool(S, 'p41c_' + key, () => { const g = S3D.group([0, 0, 0]);
    for (let i = 0; i < n; i++) S3D.cyl(0.02, 0.02, 0.0055, P41_COIN, [0.0015 * Math.sin(i * 2.3), 0.003 + i * 0.006, 0.0015 * Math.cos(i * 1.7)], { parent: g, seg: 20, idg: 'p41coin' + key + i });
    S3D.contactShadow(0, 0, 0, 0.06, 0.06, 0.6, { parent: g }); return g; });
  g.position.set(...p); return g;
}
// coin stack i: slides from the desk's front edge (z 0.3) to its spot on its push; hidden before the hand brings it
const P41_SLIDE = 0.42;   // m: each stack is pushed in from the left, across the desk
function p41_coinPos(t, i, spot) { const T = p41_T(), u = clamp((t - T.C[i] + 0.05) / 0.36); return [spot[0] - P41_SLIDE * (1 - easeOut(u)), spot[1], spot[2]]; }
const P41_N = [5, 4, 3];
// a pinch only around each set-down (else the pose's own hands)
// (12th chat: on the arc back up the hand is 'rest' to tp + 0.65: an open palm there read as a wave, a pinch as a raised finger)
const p41_pinch = (times, t) => times.some(tp => t > tp - 0.45 && t < tp + 0.12) ? { R: 'pinch' } : times.some(tp => t > tp && t < tp + 0.65) ? { R: 'rest' } : undefined;
// the figure carried in a builder's pinch while he reaches to set it down (cast prop 'custom'; design px, U = palm length)
function p41_carry(times, t, upN = 0) {   // upN: the first upN set-downs are front-on (sitSetDown): the figure is held UPRIGHT in the fist (a hanging body would hide behind the desk)
  const k = times.findIndex(tp => t > tp - 0.4 && t < tp); if (k < 0) return undefined;
  const up = k < upN;
  return { R: { kind: 'custom', draw: (x, y, U) => { X.save(); X.fillStyle = P41_DONE; X.strokeStyle = '#3A3B40'; X.lineWidth = Math.max(1.5, 0.06 * U);
    if (up) {   // upright, as big as the row figures (the hand's U is small)
      const f = 1.7; x += 1.2 * U; y += 0.3 * U; X.lineWidth = Math.max(2.5, 0.09 * U * f);
      X.beginPath(); X.moveTo(x - 0.3 * U * f, y + 0.2 * U); X.lineTo(x + 0.3 * U * f, y + 0.2 * U); X.lineTo(x + 0.18 * U * f, y - 0.8 * U * f); X.lineTo(x - 0.18 * U * f, y - 0.8 * U * f); X.closePath(); X.fill(); X.stroke();
      X.beginPath(); X.arc(x, y - 1.0 * U * f, 0.21 * U * f, 0, 6.283); X.fill(); X.stroke(); X.restore(); return;
    }
    X.beginPath(); X.moveTo(x - 0.16 * U, y + 0.35 * U); X.lineTo(x + 0.16 * U, y + 0.35 * U); X.lineTo(x + 0.26 * U, y + 1.05 * U); X.lineTo(x - 0.26 * U, y + 1.05 * U); X.closePath(); X.fill(); X.stroke();
    X.beginPath(); X.arc(x, y + 0.18 * U, 0.17 * U, 0, 6.283); X.fill(); X.stroke(); X.restore(); } } };
}

// ---------- 3. people ----------
function p41_seq(base, times, act, pre = 0.35, post = 0.22) {   // a pose list: base, then act around each time
  const s = [[0, base]]; for (const tp of times) s.push([tp - pre, act], [tp + post, base]); return s;
}
function p41_b1(t) {               // desk 1 (RIGHT): keeps going; looks down at his hands, reaches right to set each figure on the row
  const T = p41_T();
  return S3D.person('p41b1', OTHER, DESKS.at.d1.p, { t, hair: 'crop', top: '#3A3B41', blend: 0.3, pose: p41_seq('lookHands', T.P1, 'sitSetDown'), hand: p41_pinch(T.P1, t), prop: p41_carry(T.P1, t, 99),
    lookY: 0.65, lid: 0.66, brow: 'flat', mouth: 0 });
}
function p41_b2(t) {               // desk 2 (LEFT): mirrored so his reaching hand is screen-left; sees his figure taken; slumps, stands, walks off left
  const T = p41_T(), d = DESKS.at.d2.p;
  let pose = p41_seq('lookHands', [T.P2[0]], 'sitSetDown').concat(p41_seq('lookHands', [T.P2[1]], 'sitReach').slice(1)), p = d.slice();   // front-on wide set-down: sitSetDown; h5_apart (side-on read): sitReach
  // stands on "ones" and is already stepping left as he rises (so on "vanished" he is at the desk's left end); from "vanished" he walks
  // out past the end and a little toward the camera (front-left), so his legs show clear of the desk for the last ~0.7 s
  pose.push([T.stand, 'stand'], [T.stand + 0.28, 'walk']);
  const su = ease(clamp((t - T.stand) / 0.45)); p[2] = lerp(d[2], d[2] - 0.3, su);                     // steps back out from the desk
  const s0 = T.stand + 0.1, tau = Math.max(0, Math.min(t, T.walk) - s0), V0 = 1.4;                      // sidestep left: ramp 0.25 s, then 1.4 m/s
  p[0] = d[0] - V0 * (tau < 0.25 ? tau * tau / 0.5 : tau - 0.125);
  if (t > T.walk) { const wd = t - T.walk; p[0] -= 0.8 * V0 * wd; p[2] += 0.6 * V0 * wd; }               // out past the left end, toward front-left
  const saw = t > T.apart - 0.1 && t < T.built - 0.05, after = t > T.apart - 0.1, going = t > T.stand + 0.2;
  // he is mirrored (flip), so the look toward screen-left is +: verified on the h5_apart stills; walking, his head turns where he goes
  return S3D.person('p41b2', OTHER, p, { t, hair: 'bun', top: '#45464C', flip: true, blend: 0.35, pose, walk: 2.6, hand: t < T.stand ? p41_pinch(T.P2, t) : undefined, prop: p41_carry(T.P2, t, 1),
    look: saw ? 0.9 : (going ? 1 : 0), lookY: saw ? 0.1 : (t > T.stand ? 0.3 : 0.65), lid: saw ? 0.4 : 0.66,
    brow: after ? (saw ? 0.75 : 0.8) : 'flat', mouth: after ? -0.3 : 0 });
}

// ---------- 4. the world (one function of t for every view) ----------
function p41_world(t, cam, o = {}) {
  const T = p41_T();
  PLACES.desk(t, { cam, lamp: 1, figures1: 0, figures2: 0, parts2: 0, chair2Empty: false,
    props: () => {
      const S = DESKS.S;
      if (o.fill) S3D.light(S, 'L3', { p: o.fill.p, c: RGB('#E8E0D0', o.fill.k), r: o.fill.r });
      // desk 2's chair pushed back askew as he stands (places_lab's chair2Empty spot, eased)
      const cu = ease(clamp((t - T.stand) / 0.4)), c2 = S.R.chair[1]; c2.position.set(lerp(-1.35, -1.12, cu), 0, lerp(-0.9, -1.3, cu)); c2.rotation.y = -0.45 * cu;   // back and right: clear of his path left
      // desk 1: the row
      T.P1.forEach((tp, i) => { if (t >= tp) p41_fig(S, 'r' + i, P41_ROW(i), P41_DONE, (t - tp) / 0.14); });
      // coins on both desks (same pay): stacks 5, 4, 3
      for (let i = 0; i < 3; i++) if (t >= T.C[i] - 0.05) { p41_stack(S, 'a' + i, P41_N[i], o.coinsLive ? p41_coinPos(t, i, P41_COINS1(i)) : P41_COINS1(i)); p41_stack(S, 'b' + i, P41_N[i], P41_COINS2(i)); }
      // desk 2: the parts pile (three figures taken apart while we watched desk 1), the new figure and its take-apart
      const pile = t < T.paid ? 0 : 3; for (let i = 0; i < pile; i++) p41_broken(S, 'p' + i, i);
      if (t >= T.P2[0] && t < T.paid) p41_fig(S, 'd2a', P41_F2, P41_DONE, (t - T.P2[0]) / 0.14);
      if (t >= T.P2[1]) p41_take(t, S);
    },
    cast: () => { p41_b1(t); p41_b2(t); },
    back: o.board ? () => p41_board(t) : null,
    front: () => { if (o.wipeHand) p41_cloth(t); if (o.coinHand) p41_coinHand(t); if (o.takeHand) p41_takeHand(t); } });
}
// the take-apart: stands where it was set; lifted by the head from "each one"; the body drops on the pile on "apart"; the head is tossed after
function p41_takePts(t) {
  const T = p41_T(), up = 0.1 * ease(clamp((t - T.grip) / (T.drop - T.grip)));
  const head = [P41_F2[0] - 0.02 * up / 0.1, P41_F2[1] + 0.108 + up, P41_F2[2]];
  return { up, head };
}
function p41_take(t, S) {
  const T = p41_T(), { up, head } = p41_takePts(t), B = P41_PILE(3), b = p41_body(S, 'd2b', P41_DONE), h = p41_head(S, 'd2b', P41_DONE);
  if (t < T.drop) { p41_fig(S, 'd2b', [P41_F2[0] - 0.02 * up / 0.1, P41_F2[1] + up, P41_F2[2]], P41_DONE, (t - T.P2[1]) / 0.14); return; }
  const f = ease(clamp((t - T.drop) / 0.26)), arc = 0.06 * Math.sin(Math.PI * f);          // the body falls and rolls onto the pile
  b.position.set(lerp(P41_F2[0] - 0.02, B[0], f), lerp(P41_F2[1] + 0.1, B[1] + 0.03, f * f) + arc, lerp(P41_F2[2], B[2], f));
  b.rotation.set(0, 1.4 * f, Math.PI / 2 * f);
  if (t < T.toss) { h.position.set(...head); return; }
  const g = clamp((t - T.toss) / 0.3), hx = lerp(head[0], B[0] + 0.05, g), hz = lerp(head[2], B[2] + 0.04, g);
  h.position.set(hx, lerp(head[1], B[1] + 0.017, g * g) + 0.05 * Math.sin(Math.PI * g), hz);
}

// ---------- 5. chalk and hands (after the render, screen space) ----------
// the board: a chalk toy figure (the same build as the desk figures) draws on stroke by stroke; the cloth wipes it away mid-stroke
const P41_CU = 0.45, P41_CV = 0.5;
const P41_STROKES = [   // metres on the board from the figure's centre (y down); [start (s after the view start), dur, points]
  [0.0, 0.14, [[-0.11, 0.24], [0.11, 0.24]]],
  [0.14, 0.12, [[-0.03, -0.12], [-0.055, 0.21]]],
  [0.26, 0.12, [[0.03, -0.12], [0.055, 0.21]]],
  [0.38, 0.24, Array.from({ length: 25 }, (_, i) => [0.075 * Math.sin(i / 24 * 6.283), -0.2 - 0.075 * Math.cos(i / 24 * 6.283)])],
  [0.62, 0.12, [[-0.035, -0.06], [-0.11, 0.07]]],
  [0.74, 0.3, [[0.035, -0.06], [0.11, 0.07]]],                     // the right arm: still writing when the cloth reaches it
];
function p41_wipeX(t) {            // the cloth's trailing edge on screen (x), left of which the board is clean
  const T = p41_T();
  return t < T.w0 ? -1e4 : lerp(-180, 2100, ease(clamp((t - T.w0) / (T.w1 - T.w0))));
}
function p41_board(t) {
  const T = p41_T(), sf = DESKS.surf.board, W = 2.24, H = 0.74, k = sf.size(1);
  const P = ([x, y]) => sf.at(P41_CU + x / W, P41_CV + y / H), cut = p41_wipeX(t) + 0.02 * k;
  X.save(); X.beginPath(); X.rect(cut, -200, 1e5, 1600); X.clip();   // (was 4000 wide: hid the drawing before the wipe)
  for (const [s, d, pts] of P41_STROKES) { const t0 = T.t0 + s; if (t < t0) continue;
    chalkLine(pts.map(P), 0.014 * k, CN.chalkW, { t0, dur: d, t: Math.min(t, T.stop), check: false, seed: 11 + s * 10 }); }
  X.restore();
  // "pointless": a new figure is started (base, one leg) and abandoned halfway
  if (t >= T.again) { chalkLine([[-0.11, 0.24], [0.11, 0.24]].map(P), 0.014 * k, CN.chalkW, { t0: T.again, dur: 0.3, t, check: false, seed: 91 });
    chalkLine([[-0.03, 0.21], [-0.055, -0.12]].map(P), 0.014 * k, CN.chalkW, { t0: T.again + 0.32, dur: 0.6, t: Math.min(t, T.again + 0.6), check: false, seed: 93 }); }
}
function p41_cloth(t) {            // a hand with a cloth from below the frame, sweeping left -> right across the board; chalk dust falls behind it
  const T = p41_T(); if (t < T.w0 - 0.25 || t > T.w1 + 0.45) return;
  const inn = ease(clamp((t - T.w0 + 0.25) / 0.25)), out = ease(clamp((t - T.w1 - 0.05) / 0.4));
  const sf = DESKS.surf.board, k = sf.size(1), x = Math.max(p41_wipeX(t), -180) + 0.06 * k;
  const y = sf.at(0.5, 0.5)[1] + 0.05 * k * Math.sin(7 * (t - T.w0)) + (1 - inn + out) * 0.6 * k;
  for (let i = 0; i < 26; i++) { const age = ((i * 0.37) % 1) * 0.7, tx = p41_wipeX(t - age); if (tx < -1e3) continue;
    X.fillStyle = `rgba(200,196,188,${0.45 * (1 - age / 0.7)})`; X.fillRect(tx + (rnd(i) - 0.5) * 0.06 * k, y + (rnd(i + 5) - 0.6) * 0.3 * k + 0.4 * k * age * age, 3, 3); }
  // the rag: a soft crumpled cloth, chalk-dusty, bunched in the fist (drawn first, the fist closes over it)
  const ang = -Math.PI / 2 + 0.3, U = 0.085 * k, wx = x - 0.06 * k, wy = y + 0.12 * k, gx = wx + Math.cos(ang) * 0.95 * U, gy = wy + Math.sin(ang) * 0.95 * U;
  X.save(); X.translate(gx, gy); X.rotate(ang + Math.PI / 2 + 0.15 * Math.sin(5 * t)); X.beginPath();
  const R0 = [1.05, 0.8, 1.2, 0.9, 1.15, 0.75, 1.1, 0.85, 1.25, 0.8];
  R0.forEach((r, i) => { const a = i / R0.length * 6.283, rx = 0.95 * U * r, ry = 0.62 * U * r; X[i ? 'lineTo' : 'moveTo'](rx * Math.cos(a), -0.35 * U + ry * Math.sin(a)); });
  X.closePath(); X.fillStyle = '#9C988F'; X.fill(); X.lineWidth = Math.max(2, 0.045 * U); X.strokeStyle = '#5E5B55'; X.stroke();
  X.beginPath(); for (const f of [-0.45, 0, 0.4]) { X.moveTo(f * U, -0.85 * U); X.quadraticCurveTo((f + 0.12) * U, -0.5 * U, (f - 0.05) * U, -0.2 * U); } X.stroke();
  X.fillStyle = 'rgba(214,210,202,0.55)'; X.fillRect(-0.8 * U, -0.95 * U, 1.6 * U, 0.22 * U);          // the chalk-dusty wiping edge
  X.restore();
  HAND({ x: wx, y: wy, ang, size: U, shape: 'grip', sleeve: '#3A3B41', sleeveFit: true, sleeveLen: 6, t, seed: 41 });
}
function p41_coinHand(t) {         // the payer's hand from below the frame pushes each stack across, then withdraws
  const T = p41_T();
  // side-on: the hand comes in from the left edge with its fingertips on the stack's left side, pushes it across, then pulls back out
  for (let i = 0; i < 3; i++) { const d = t - T.C[i]; if (d < -0.05 || d > 0.75) continue;
    const p = p41_coinPos(t, i, P41_COINS1(i)), q = [p[0] - 0.021, p[1] + 0.012, p[2]], [sx, sy] = S3D.toScreen(q), ppm = S3D.ppm(q), U = ppm * 0.06;
    const back = ease(clamp((d - 0.4) / 0.32)) * 0.5 * ppm, ang = 0.08;
    HAND({ x: sx - 1.6 * U * Math.cos(ang) - back, y: sy - 1.6 * U * Math.sin(ang), ang, size: U, thumb: -1, shape: 'rest', sleeve: 'fit', sleeveW: 1.0, sleeveLen: 14, t, seed: 43 + i }); }
}
function p41_takeHand(t) {         // the hand that takes it apart, from the left edge: in, grips the head, lifts, the body drops, tosses the head, out
  const T = p41_T(); if (t < T.reach || t > T.gone + 0.3) return;
  const { head } = p41_takePts(t), U = S3D.ppm(head) * 0.08, [hx, hy] = S3D.toScreen(head), a = 0.12;
  const inn = ease(clamp((t - T.reach) / (T.grip - T.reach))), out = ease(clamp((t - T.toss - 0.12) / (T.gone - T.toss)));
  const gx = hx - Math.cos(a) * 0.96 * U, gy = hy - Math.sin(a) * 0.96 * U, off = (1 - inn + out) * (gx + 2.5 * U);
  const wx = gx - off, len = Math.max(2, (wx + 0.5 * U) / (Math.cos(a) * U));      // the sleeve runs just past the left edge: a forearm, not a pole
  HAND({ x: wx, y: gy + 30 * out, ang: a + 0.2 * out, size: U, shape: t < T.grip - 0.08 || t > T.toss ? 'open' : 'grip', sleeve: 'fit', sleeveW: 1.05, sleeveLen: len, t, seed: 47 });
}

// ---------- 6. cameras (metres; never looking down more than 35 deg) ----------
const P41_C = {
  wipeA: cam3([-0.2, 1.88, -2.5], [-0.12, 1.9, -4.2], 34, { range: 0.8 }),
  wipeB: cam3([0.2, 1.88, -2.68], [0.14, 1.9, -4.2], 34, { range: 0.8 }),
  wipeC: cam3([0.05, 1.9, -2.78], [0.0, 1.9, -4.2], 34, { range: 0.8 }),
  desksA: cam3([0.3, 1.8, 4.6], [0.1, 1.0, -0.9], 42, { range: 3 }),
  desksB: cam3([0.15, 1.25, 3.3], [0.1, 0.95, -0.6], 40, { range: 2.5 }),
  coinsA: cam3([1.38, 1.0, 1.35], [1.5, 0.93, 0.0], 34, { range: 0.7, dof: 2 }),
  coinsB: cam3([1.44, 0.99, 1.2], [1.52, 0.93, 0.0], 34, { range: 0.7, dof: 2 }),
  rowA: cam3([1.45, 1.2, 1.7], [1.55, 0.98, -0.35], 36, { range: 1.2 }),
  rowB: cam3([2.0, 1.15, 1.45], [1.75, 0.98, -0.3], 36, { range: 1.2 }),
  apartA: cam3([-1.15, 1.2, 1.55], [-1.6, 0.98, -0.3], 36, { range: 1.0 }),
  apartB: cam3([-1.42, 1.15, 1.2], [-1.6, 0.98, -0.3], 34, { range: 1.0 }),
  leavesA: cam3([0.0, 1.4, 4.0], [-0.1, 0.95, -0.7], 40, { range: 3 }),
  leavesB: cam3([-0.2, 1.35, 3.75], [-0.3, 0.95, -0.7], 40, { range: 3 }),
  leavesC: cam3([-1.1, 1.4, 4.15], [-1.3, 0.95, -0.8], 40, { range: 3 }),   // pans left with the leaving builder (he ends near x -3.3, inside)
};

// ---------- 7. views ----------
VIEW('h5_wipe', (t, V) => {        // close on the board: the chalk figure draws on; on "disappears" a cloth wipes it away mid-stroke; drift back on "pointless"
  const T = p41_T(); let c = S3D.keys(t, [[V.t, P41_C.wipeA], [T.w1, P41_C.wipeB], [T.again, P41_C.wipeC], [V.t1, S3D.push(P41_C.wipeC, 1, 0.1), 'out']]);
  p41_world(t, c, { board: true, wipeHand: true, fill: { p: [0, 2.0, -3.0], k: 0.5, r: 2.2 } });
});
VIEW('h5_desks', (t, V) => {       // wide: crane down from high to the two builders at desk height; each sets down a figure on "figures"
  const T = p41_T(), c = S3D.keys(t, [[V.t, P41_C.desksA], [T.figures + 0.1, P41_C.desksB], [V.t1, S3D.push(P41_C.desksB, 1, 0.04)]]);
  p41_world(t, c, {});
});
VIEW('h5_coins', (t, V) => {       // low insert on desk 1: after each figure a stack is pushed across, 5, 4, 3 coins; zoom pulse on "less"
  const T = p41_T(); let c = S3D.keys(t, [[V.t, P41_C.coinsA], [V.t1, P41_C.coinsB]]); c = S3D.pulse(c, t, T.less, 0.04);
  p41_world(t, c, { coinsLive: true, coinHand: true });
});
VIEW('h5_row', (t, V) => {         // medium: truck right along desk 1's growing row; a figure lands on "finished" and on "desk"
  const T = p41_T(), c = S3D.keys(t, [[V.t, P41_C.rowA], [V.t1, P41_C.rowB]]);
  p41_world(t, c, { fill: { p: [1.7, 1.5, 0.6], k: 0.5, r: 1.8 } });
});
VIEW('h5_apart', (t, V) => {       // medium on desk 2: he sets a figure down; a hand from the left lifts it by the head, the body drops on the pile on "apart"
  const T = p41_T(), c = S3D.keys(t, [[V.t, P41_C.apartA], [V.t1, P41_C.apartB]]);
  p41_world(t, c, { takeHand: true, fill: { p: [-1.7, 1.5, 0.6], k: 0.5, r: 1.8 } });
});
VIEW('h5_leaves', (t, V) => {      // wide: same pay, same task; builder 2 slumps, stands on "vanished", walks off left on "gave up"; desk 1 keeps going
  const T = p41_T(); let c = S3D.keys(t, [[V.t, P41_C.leavesA], [T.stand, P41_C.leavesB], [T.walk, P41_C.leavesB], [V.t1, P41_C.leavesC, 'lin']]);
  c = S3D.pulse(c, t, T.same, 0.03); c = S3D.pulse(c, t, T.task, 0.03);
  p41_world(t, c, { fill: { p: [-2.7, 1.6, 0.3], k: 0.45, r: 2.0 } });   // a modest spill at desk 2's left end: he walks out of the lamp pool, still readable
});

SHOT('p41', {
  plan(S) {
    const T = p41_T();
    sfx(T.t0 + 0.02, 'chalk-line', 0.2);                    // the chalk figure draws on
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.w0 + 0.05, 'sweep-small', 0.3);                    // the cloth wipes the board
    sfx(T.w0 + 0.05, 'chalk-eraser', 0.3);  // replacement 10 Dec (owner OK)
    sfx(T.P1[0] + 0.12, 'lock-tap', 0.14); sfx(T.P2[0] + 0.14, 'lock-tap', 0.12);   // a figure set down on each desk
    for (let i = 0; i < 3; i++) { sfx(T.P1[i + 1] + 0.12, 'lock-tap', 0.12); sfx(T.C[i] + 0.02, 'coin-slide', 0.3 - 0.05 * i); sfx(T.C[i] + 0.28, 'coins-clink', 0.22 - 0.04 * i); }
    sfx(T.P1[4] + 0.12, 'lock-tap', 0.14); sfx(T.P1[5] + 0.12, 'lock-tap', 0.14);   // the row grows
    sfx(T.P2[1] + 0.14, 'lock-tap', 0.12);                   // desk 2's new figure
    sfx(T.drop, 'pop-hard', 0.22); sfx(T.drop + 0.22, 'rattle-shaker', 0.16);         // pulled apart, the body clatters onto the pile
    sfx(T.toss + 0.3, 'metal-tap-pin', 0.12);                // the head lands
    sfx(T.P1[6] + 0.12, 'lock-tap', 0.12);                   // desk 1 keeps going
    sfx(T.stand + 0.05, 'wood-hard-hit', 0.14);              // the chair scrapes back
    sfx(T.walk + 0.15, 'footsteps-tunnel', 0.14);            // he walks off
  },
  amb: [{ name: 'office-ambience', gain: 0.05 }],
});
