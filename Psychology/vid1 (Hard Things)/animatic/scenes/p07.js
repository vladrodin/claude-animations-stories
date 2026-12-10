// p07 (paragraph 7, a Result scene in the lab hall): "Animals avoid effort too. Offer two paths to the same food, and they take the
// easier one. People do the same when they have to think. Given two tasks that lead to the same place, they drift toward the one that
// needs less thought. Many don't notice they're doing it. Some will even take less money to avoid the harder task."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function of t (p07_lab)
// shared by every view, chalk arriving on its words through the lab's write helpers (occluded).
// Screen direction (CONTINUITY): the easy thing LEFT, the hard thing RIGHT: the flat lane is left, the ramp right; the single-line
// door is LEFT, the scribbled door RIGHT; the thin folder left, the thick one right.
// Views: k_fork (low close on the rat at the fork, it turns its back on the ramp; crane back to both lanes, 'same food' on a slate)
// -> k_rat_flat (low track left with the rat down the flat lane, a chalk arrow follows; beat "People do the same": whip down the hall
// to the two doors, the scribble and the single line chalk on, two people walk up) -> k_handles (medium from behind: hands hover at
// the two handles) -> k_drift (wide glide: both drift to the left door; A pushes it open and goes through) -> k_unaware (reverse
// angle by the door: B walks past, eyes on a phone) -> k_coin_back (insert on a table: a hand slides a coin back, takes the thin folder;
// the slate reads 'less money').

// ---------- 1. word times (asked of the engine) ----------
let p07_t = null;
function p07_T() {
  if (p07_t) return p07_t;
  const sh = TL.shots.find(s => s.id === 'p07'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, animals: w('Animals avoid'), effort: w('effort too'), offer: w('Offer two'), paths: w('paths'), same: w('same food'),
    food: w('food'), take: w('take the easier'), easier: w('easier'), beat: w('People do'), doSame: w('same when'), think: w('think'),
    given: w('Given two'), tasks: w('tasks'), samePlace: w('same place'), drift: w('drift toward'), lessT: w('less thought'), many: w('Many'),
    notice: w('notice'), some: w('Some will'), takeLess: w('take less'), money: w('less money'), avoid: w('avoid the harder'), harder: w('harder task') };
  T.arrive = T.easier + 0.42;                       // the rat reaches the small bowl just after "easier one"
  T.doorOpen = T.lessT - 0.6;                        // A pushes the left door open before "less thought"
  T.push0 = T.takeLess - 0.05; T.push1 = T.money + 0.3;    // the coin slides back on "take less money"
  T.drag0 = T.avoid; T.drag1 = T.harder + 0.05;              // the thin folder comes home on "avoid the harder"
  return (p07_t = T);
}

// ---------- 2. the lab world (one function of t) ----------
const P07_B = 0.02, P07_RZ = 3.7, P07_ZB = -8.5;     // the rat set's base top, its z, the end wall
const P07_FOLD = { thin: [1.38, 0.76, 0.98], thick: [1.76, 0.76, 0.98], coin0: [1.57, 0.763, 1.28], coin1: [1.57, 0.763, 0.88], slate: [1.57, 0.76, 0.70] };
const p07_mix3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

// the rat: sits at the fork facing the ramp, turns its back on it on "effort", sniffs; trots left down the flat lane on "take"
function p07_rat(t) {
  const T = p07_T();
  if (t < T.take) { const flip = t > T.effort ? (t > T.paths && t < T.same ? false : true) : false;
    return { pos: [0, P07_B, P07_RZ + 0.08], o: { pose: t < T.offer ? 'sit' : 'sniff', flip } }; }
  const u = clamp((t - T.take) / (T.arrive - T.take)), e = u * u * (3 - 2 * u);
  return { pos: [lerp(0, -0.84, e), P07_B, lerp(P07_RZ + 0.08, P07_RZ, e)], o: { pose: u < 1 ? 'walk' : 'sniff', flip: true, walk: 7 } };
}
// the two people (no curl): A (bun) LEFT, B (cap, a phone in the left hand) RIGHT
function p07_A(t) {
  const T = p07_T(), base = { hair: 'bun', top: '#46474D', back: true };
  if (t < T.beat) return null;
  const a1 = T.given - 0.2;
  // the left knob is at x -1.22, y 1.0 (places_lab: knob0); 'reachDown' flipped puts the open hand ~0.41 m left of A at ~0.95 m
  if (t < a1) { const u = clamp((t - T.beat) / (a1 - T.beat)), e = u * (2 - u);
    return { pos: [lerp(-0.12, -0.63, e), 0, lerp(-6.4, -8.12, e)], o: { ...base, pose: 'walk', walk: 2.2 } }; }
  const hov = [[a1, 'stand'], [T.given + 0.05, 'reachDown'], [T.samePlace - 0.45, 'stand'], [T.samePlace, 'reachDown']];   // reaches, pulls back, reaches again
  if (t < T.drift) return { pos: [-0.63, 0, -8.12], o: { ...base, pose: hov, flip: true, lean: 0.03 * Math.sin((t - a1) * 2.6) } };
  if (t < T.doorOpen + 0.3) { const u = clamp((t - T.drift) / (T.doorOpen - T.drift));       // drifts onto the left knob; the hand stays on it
    return { pos: p07_mix3([-0.63, 0, -8.12], [-0.69, 0, -8.05], u), o: { ...base, pose: 'reachDown', flip: true, lean: -0.04 * u } }; }
  const u = clamp((t - T.doorOpen - 0.3) / 1.0); if (u >= 1) return null;
  return { pos: u < 0.45 ? p07_mix3([-0.69, 0, -8.05], [-1.5, 0, -8.1], u / 0.45) : p07_mix3([-1.5, 0, -8.1], [-1.55, 0, -9.1], (u - 0.45) / 0.55), o: { ...base, pose: [[T.doorOpen + 0.3, 'walk']], blend: 0.25, flip: true, walk: 1.8 } };
}
function p07_Bp(t) {
  // the phone in the LEFT hand (o.prop: drawn in the hand); the right hand hovers at the right knob (x 1.22, y 1.0)
  const T = p07_T(), base = { hair: 'cap', top: '#3A3B41', prop: { L: { kind: 'phone', glow: 0.5 } } }, b0 = T.beat + 0.25, a1 = T.given - 0.02;
  if (t < b0) return null;
  if (t < a1) { const u = clamp((t - b0) / (a1 - b0)), e = u * (2 - u);
    return { pos: [lerp(0.14, 0.63, e), 0, lerp(-6.1, -8.1, e)], o: { ...base, back: true, pose: 'walk', walk: 2.2 } }; }
  const d0 = T.drift + 0.3, hov = [[a1, 'stand'], [T.tasks + 0.05, 'reachDown'], [T.samePlace - 0.3, 'stand'], [T.samePlace + 0.15, 'reachDown'], [d0 - 0.2, 'stand']];
  if (t < d0) return { pos: [0.63, 0, -8.1], o: { ...base, back: true, pose: hov, lean: -0.03 * Math.sin((t - a1) * 2.2 + 1) } };
  if (t < T.many - 0.08) { const u = clamp((t - d0) / (T.many - 0.08 - d0));
    return { pos: p07_mix3([0.63, 0, -8.1], [-0.7, 0, -7.35], u), o: { ...base, back: true, pose: 'walk', walk: 1.5, lookY: 0.8 } }; }
  const u = clamp((t - T.many + 0.08) / 1.95); if (u >= 1) return null;     // the reverse angle: front on, eyes on the phone, deadpan
  return { pos: p07_mix3([-0.7, 0, -7.35], [-1.2, 0, -7.85], u), o: { hair: 'cap', top: '#3A3B41', pose: 'phoneDown', lid: 0.84, brow: 'flat', mouth: 0,
    prop: { R: { kind: 'phone', glow: 0.6, scale: 1.3 } } } };      // 'phoneDown': head and eyes down to the phone at the chest
}
function p07_doorsOpen(t) { const T = p07_T(); return [0.9 * ease(clamp((t - T.doorOpen) / 0.5)), 0]; }

// the slate behind the rat set ('same food') and the insert's table props (folders, coin, slate 'less money')
function p07_ratSlate(S) {
  S3D.pool(S, 'p07food', S => { const g = S3D.group([0, 0, 0]);
    S3D.box(1.06, 0.3, 0.03, '#4A4B51', [0.05, 0.5, 3.0], { parent: g, idg: 'p07sfr' });
    S3D.box(1.0, 0.25, 0.02, '#1B1C1F', [0.05, 0.5, 3.012], { parent: g, idg: 'p07sl' });
    for (const x of [-0.38, 0.48]) S3D.box(0.03, 0.36, 0.03, '#1E1F23', [x, 0.18, 2.99], { parent: g, idg: 'p07sleg' });
    S3D.contactShadow(0.05, 0, 3.0, 1.15, 0.25, 0.5, { parent: g });
    S3D.surface(S, 'p07food', { c: [0.05, 0.5, 3.024], n: [0, 0, 1], w: 0.94, h: 0.21 }); return g; });
}
function p07_desk(S, t) {
  const T = p07_T();
  S3D.pool(S, 'p07desk', S => { const g = S3D.group([0, 0, 0]), [tx, ty, tz] = P07_FOLD.thick, [sx, sy, sz] = P07_FOLD.slate;
    S3D.box(0.23, 0.01, 0.31, '#6A675F', [tx, ty + 0.005, tz], { parent: g, idg: 'p07thkA' });                 // the thick folder: covers and a fat stack
    S3D.box(0.215, 0.075, 0.295, '#A29E95', [tx, ty + 0.048, tz], { parent: g, idg: 'p07thkP' });
    S3D.box(0.23, 0.01, 0.31, '#6A675F', [tx, ty + 0.09, tz], { parent: g, idg: 'p07thkB' });
    const lb = 0.42, nY = Math.sin(lb), nZ = Math.cos(lb), C = [sx, sy + 0.118, sz];                                // a small school slate on an A-frame, leaning back
    S3D.box(0.3, 0.22, 0.02, '#8A7458', C, { parent: g, rot: [-lb, 0, 0], idg: 'p07sfr2' });                       // the wooden frame
    S3D.box(0.25, 0.17, 0.008, '#1B1C1F', [sx, C[1] + nY * 0.012, sz + nZ * 0.012], { parent: g, rot: [-lb, 0, 0], idg: 'p07sl2' });
    for (const dx of [-0.12, 0.12]) S3D.box(0.016, 0.24, 0.016, '#5E5040', [sx + dx, sy + 0.11, sz - 0.07], { parent: g, rot: [0.38, 0, 0], idg: 'p07sleg2' });   // the back legs
    S3D.contactShadow(tx, ty + 0.002, tz, 0.32, 0.4, 0.5, { parent: g }); S3D.contactShadow(sx, sy + 0.002, sz - 0.03, 0.34, 0.16, 0.45, { parent: g });
    S3D.surface(S, 'p07slate', { c: [sx, C[1] + nY * 0.0175, sz + nZ * 0.0175], n: [0, nY, nZ], w: 0.23, h: 0.14 }); return g; });
  const thin = S3D.pool(S, 'p07thin', S => { const g = S3D.group([0, 0, 0]);
    S3D.box(0.23, 0.012, 0.31, '#6A675F', [0, 0.006, 0], { parent: g, idg: 'p07thin' });
    S3D.box(0.06, 0.004, 0.03, '#6A675F', [-0.06, 0.003, -0.165], { parent: g, idg: 'p07tab' }); return g; });
  const coin = S3D.pool(S, 'p07coin', S => { const g = S3D.group([0, 0, 0]);
    S3D.cyl(0.04, 0.04, 0.006, '#5E5644', [0, 0, 0], { parent: g, idg: 'p07coinR' });                              // the dark rim
    S3D.cyl(0.033, 0.033, 0.003, '#C2B48C', [0, 0.004, 0], { parent: g, idg: 'p07coinF' }); return g; });          // the brass face
  const dz = 0.2 * ease(clamp((t - T.drag0) / (T.drag1 - T.drag0))), tp = P07_FOLD.thin, lift = p07_lift(t);   // the near edge lifts in the fingers
  thin.position.set(tp[0], tp[1] + 0.155 * Math.sin(lift), tp[2] + dz); thin.rotation.x = -lift;
  const c = p07_coinAt(t); coin.position.set(c[0], c[1] + 0.003, c[2]);
}
function p07_lift(t) { const T = p07_T(); return 0 * ease(clamp((t - T.drag0 + 0.15) / 0.3)); }
function p07_coinAt(t) { const T = p07_T(); return p07_mix3(P07_FOLD.coin0, P07_FOLD.coin1, ease(clamp((t - T.push0) / (T.push1 - T.push0)))); }
// the hand: the cast's HAND() in screen space, a right hand from the bottom-right (sleeve off the frame), palm down, thumb on its left.
// Pushing: 'rest' (fingers together, never a lone raised finger), the fingertips on the coin's near edge (behind it, never over it). Taking the folder: 'grip' on the folder's near edge.
const P07_HANG = -2.05;
function p07_hand(t) {
  const T = p07_T(), c = p07_coinAt(t), dz = 0.2 * ease(clamp((t - T.drag0) / (T.drag1 - T.drag0)));
  const probe = (sh, k, U) => { X.save(); X.globalAlpha = 0; const r = HAND({ x: 0, y: 0, ang: P07_HANG, size: U, thumb: -1, shape: sh, t }); X.restore(); return r[k]; };   // where the anchor sits from the wrist
  const wristFor = (p, sh, k, U) => { const [x, y] = S3D.toScreen(p), o = probe(sh, k, U); return [x - o[0], y - o[1]]; };
  const coinTip = [c[0] + 0.012, c[1] + 0.006, c[2] + 0.05], fz = P07_FOLD.thin[2] + 0.155 + dz, fold = [P07_FOLD.thin[0] + 0.03, 0.772, fz];   // the folder's near edge
  const U = 0.068 * S3D.ppm(coinTip), wP = wristFor(coinTip, 'rest', 'tip', U), wF = wristFor(fold, 'grip', 'grip', U);
  const inU = ease(clamp((t - T.some + 0.05) / 0.35)), enter = [wP[0] + 0.5 * U * 4, wP[1] + 0.86 * U * 4];
  let w, shape = 'rest';
  if (t < T.push1 + 0.08) w = [lerp(enter[0], wP[0], inU), lerp(enter[1], wP[1], inU)];
  else { const m = ease(clamp((t - T.push1 - 0.08) / (T.drag0 - T.push1 - 0.12))); w = [lerp(wP[0], wF[0], m), lerp(wP[1], wF[1], m) - Math.sin(m * Math.PI) * U * 0.5]; if (m > 0.5) shape = 'grip'; }
  const under = shape !== 'grip' ? null : () => {   // the folder's near edge redrawn between the palm and the curled fingers: the fingers hook OVER its edge, the palm under it
    const x0 = P07_FOLD.thin[0] - 0.115, x1 = P07_FOLD.thin[0] + 0.115, yT = 0.772, yB = 0.76, q = (pts, f) => { X.beginPath(); pts.map(S3D.toScreen).forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.fillStyle = f; X.fill(); X.strokeStyle = '#2E2D2A'; X.lineWidth = Math.max(1.5, U * 0.035); X.stroke(); };
    q([[x0, yT, fz], [x1, yT, fz], [x1, yB, fz], [x0, yB, fz]], '#4B4A45'); };                    // the edge
  HAND({ x: w[0], y: w[1], ang: P07_HANG, size: U, thumb: -1, shape, under, sleeve: 'fit', sleeveLen: 6, fill: '#BDB9B0', line: '#7E7A74', t, seed: 7 });   // dimmed to the table light
}

// chalk: a straight chalk arrow (screen points); the scribble / single line on the two doors; 'same food'; 'less money'
function p07_arrow(a, b, lw, o) { chalkLine([a, b], lw, CN.chalkW, o); const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = lw * 4.5, o2 = { ...o, t0: (o.t0 ?? 0) + (o.dur ?? 0.25), dur: 0.12 };
  for (const s of [-1, 1]) chalkLine([b, [b[0] - L * Math.cos(ang + s * 0.55), b[1] - L * Math.sin(ang + s * 0.55)]], lw, CN.chalkW, o2); }
function p07_doors(t) {
  const T = p07_T(), S = LAB.S;
  LAB.write('doorR', () => { const sf = S3D.surf(S, 'doorR'), a = faceA(sf); if (a <= 0 || t < T.beat) return; const pts = [];
    for (let r = 0; r < 5; r++) for (let i = 0; i <= 16; i++) { const u = 0.1 + 0.8 * (r % 2 ? 1 - i / 16 : i / 16), v = 0.12 + r * 0.105 + (i % 2 ? 0.055 : 0) + 0.02 * (rnd(r * 31 + i) - 0.5); pts.push(sf.at(u, v)); }
    chalkLine(pts, Math.max(2, sf.size(0.012)), CN.chalkW, { t0: T.beat + 0.05, dur: 0.75, a }); });
  LAB.write('doorL', () => { const sf = S3D.surf(S, 'doorL'), a = faceA(sf); if (a <= 0 || t < T.doSame) return;
    chalkLine([sf.at(0.2, 0.36), sf.at(0.8, 0.36)], Math.max(3, sf.size(0.024)), CN.chalkW, { t0: T.doSame, dur: 0.22, a }); });
}
function p07_food(t, chk) {
  const T = p07_T(), S = LAB.S;
  LAB.write('p07food', () => { const sf = S3D.surf(S, 'p07food');
    const b = surfText(S, 'p07food', 'same food', 0.5, 0.5, 0.09, { t0: T.same, name: 'p07 same food', check: !!chk }); if (!b || t < T.food + 0.2) return;
    const cy = (b.y0 + b.y1) / 2 + 2, lw = Math.max(2, sf.size(0.009)), o = { t0: T.food + 0.2, dur: 0.22 };
    p07_arrow([b.x0 - sf.size(0.03), cy], [sf.at(0.05, 0.5)[0], cy], lw, o); p07_arrow([b.x1 + sf.size(0.03), cy], [sf.at(0.95, 0.5)[0], cy], lw, o); });
}
// the chalk arrow that follows the rat down the flat lane (on the lane floor, screen space)
function p07_trail(t) {
  const T = p07_T(); if (t < T.take + 0.08) return; const r = p07_rat(t).pos, a = S3D.toScreen([0.02, P07_B + 0.004, P07_RZ]), b = S3D.toScreen([r[0] + 0.15, P07_B + 0.004, P07_RZ]);
  if (b[0] > a[0] - 20) return; const lw = Math.max(3, S3D.ppm([r[0], P07_B, P07_RZ]) * 0.01);
  chalkLine([[a[0], a[1]], [b[0], b[1]]], lw, CN.chalkW, { dash: [lw * 4, lw * 3] });
  const L = lw * 4.5; for (const s of [-1, 1]) chalkLine([[b[0], b[1]], [b[0] + L * Math.cos(s * 0.55), b[1] + L * Math.sin(s * 0.55)]], lw, CN.chalkW, {});
}
function p07_less(t) {
  const T = p07_T(), S = LAB.S;
  LAB.write('p07slate', () => surfText(S, 'p07slate', 'less money', 0.5, 0.5, 0.034, { t0: T.money, name: 'p07 less money' }));
}

// the one world function: area by view; the rat set always there; the people, the doors and the table props by t
function p07_lab(t, cam, o = {}) {
  const S0 = { area: o.area || 'hall', cam, ratSet: true, bowls: 'same', doors: p07_doorsOpen(t) };
  PLACES.lab(t, { ...S0,
    props: () => { const S = LAB.S; p07_ratSlate(S); if (o.desk) p07_desk(S, t); },
    cast: () => { const r = p07_rat(t); S3D.person('p07rat', RAT, r.pos, r.o);
      const A = p07_A(t); if (A) S3D.person('p07A', OTHER, A.pos, A.o); const B = p07_Bp(t); if (B) S3D.person('p07B', OTHER, B.pos, B.o); },
    front: () => { p07_food(t, o.checkFood); if (!o.desk) p07_doors(t); if (o.trail) p07_trail(t); if (o.desk) { p07_less(t); p07_hand(t); } } });
}

// ---------- 3. cameras (metres; never looking down more than 35 deg) ----------
const P07_C = {
  forkA: cam3([0.05, 0.24, 4.85], [0.06, 0.1, 3.8], 34, { range: 0.5, dof: 3 }),                 // low close on the rat at the fork, the ramp foot right
  forkB: cam3([0.15, 0.6, 6.15], [0.12, 0.14, 3.6], 42, { range: 1.2, dof: 3 }),                 // both lanes, both bowls, the slate behind
  flatA: cam3([0.15, 0.34, 4.95], [-0.08, 0.1, 3.7], 40, { range: 0.6, dof: 3 }),
  flatB: cam3([-0.42, 0.32, 4.9], [-0.62, 0.1, 3.7], 46, { range: 0.6, dof: 3 }),
  doors: cam3([0.25, 1.6, -2.7], [0, 1.15, -8.5], 44, { range: 3 }),                               // = LAB.at.doors
  handsA: cam3([0.3, 1.25, -4.3], [0.02, 0.98, -8.5], 46, { range: 1.2 }),             // both knobs (x +-1.22, y 1.0) and both people, feet in
  handsB: cam3([-0.15, 1.25, -4.5], [-0.08, 0.98, -8.5], 45, { range: 1.2 }),
  driftA: cam3([1.0, 1.6, -2.6], [-0.3, 1.1, -8.5], 46, { range: 2.5 }),
  driftB: cam3([-0.2, 1.55, -3.0], [-0.9, 1.1, -8.5], 44, { range: 2.5 }),
  unA: cam3([-0.05, 1.3, -8.3], [-0.7, 1.25, -7.35], 52, { range: 0.6, dof: 3 }),                  // the reverse angle, by the open left door
  unB: cam3([-0.05, 1.3, -8.3], [-1.15, 1.2, -7.85], 52, { range: 0.6, dof: 3 }),
  coinA: cam3([1.46, 0.94, 1.9], [1.555, 0.83, 0.96], 36, { range: 0.4, dof: 3 }),                   // the insert on row 0's right table, square on: thin left, coin in the gap, thick right
};

// ---------- 4. views ----------
VIEW('k_fork', (t, V) => {          // the rat at the fork turns its back on the ramp ("effort"); crane back to both lanes on "two paths"; 'same food'
  const T = p07_T(), A = P07_C.forkA, B = P07_C.forkB;
  let c = S3D.keys(t, [[V.t, A], [T.offer - 0.1, S3D.push(A, 1, 0.08)], [T.paths + 0.35, B, 'out'], [V.t1, S3D.push(B, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.same, 0.035);
  p07_lab(t, c, { area: 'rats', checkFood: t > T.paths + 0.35 });
});
VIEW('k_rat_flat', (t, V) => {      // track left with the rat down the flat lane, the chalk arrow after it, the ramp empty; beat: whip to the doors
  const T = p07_T(), bt = V.beat('k_doors');
  const rc = S3D.keys(t, [[V.t, P07_C.flatA], [T.take, S3D.push(P07_C.flatA, 1, 0.04)], [T.arrive + 0.1, P07_C.flatB], [bt, S3D.push(P07_C.flatB, 1, 0.05)]]);
  const dc = S3D.push(P07_C.doors, clamp((t - bt) / (V.t1 - bt)), 0.12);
  const c = S3D.whip(rc, dc, t, bt - 0.14, 0.3);
  p07_lab(t, c, { area: t < bt + 0.01 ? 'rats' : 'doors', trail: t < bt + 0.01 });
});
VIEW('k_handles', (t, V) => {       // medium from behind: their hands hover at the two handles; slow glide left
  const T = p07_T(); let c = S3D.keys(t, [[V.t, P07_C.handsA], [V.t1, P07_C.handsB]]); c = S3D.pulse(c, t, T.samePlace, 0.03);
  p07_lab(t, c, { area: 'doors' });
});
VIEW('k_drift', (t, V) => {         // wide, slow glide: both drift to the single-line door; A pushes it open and goes through
  const c = S3D.keys(t, [[V.t, P07_C.driftA], [V.t1, P07_C.driftB]]);
  p07_lab(t, c, { area: 'doors' });
});
VIEW('k_unaware', (t, V) => {       // reverse angle by the open door: B walks past front on, eyes on the phone, deadpan
  const c = S3D.keys(t, [[V.t, P07_C.unA], [V.t1, P07_C.unB]]);
  p07_lab(t, c, { area: 'doors' });
});
VIEW('k_coin_back', (t, V) => {     // insert: the hand slides the coin back on "take less money", 'less money' chalks on, it takes the thin folder
  p07_lab(t, S3D.push(P07_C.coinA, V.u, 0.05), { area: 'hall', desk: true });
});

SHOT('p07', {
  plan(S) {
    const T = p07_T();
    // swoosh cut 10 Dec: sfx(T.offer + 0.05, 'short-wind-swoosh', 0.14);            // the crane back
    sfx(T.same - 0.03, 'chalk-phrase', 0.2);                    // 'same food'
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.beat - 0.16, 'whoosh-fast', 0.3);                    // the whip down the hall
    sfx(T.beat + 0.05, 'chalk-line', 0.2);                    // the scribble
    sfx(T.beat + 0.3, 'footsteps-tunnel', 0.14);               // the two walk up
    sfx(T.doSame, 'chalk-line', 0.22);                        // the single line
    sfx(T.doorOpen, 'creak-door-wind', 0.22);                  // the left door swings open
    sfx(T.many, 'footsteps-tunnel', 0.1);                      // B walks past
    sfx(T.push0, 'coin-slide', 0.32);                          // the coin slides back
    sfx(T.money - 0.02, 'chalk-phrase', 0.2);                   // 'less money'
    sfx(T.drag0, 'paper-slide', 0.28);                         // the thin folder
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
