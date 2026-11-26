// a2_horde (60.55-68.62, field_night): "On the eastern plain, thousands of barbarians fell on the Spartans, and all their
// training barely slowed the horde."  (layout copied from the pilot a1_fifty.js)
// Staging: under the chapter banner the Spartan column marches right (east) under a storm, the last of the dusk dying in the west
// (screen left); on "On the eastern plain" lightning shows a black hill, then thousands of torches ignite along its crown in a wave and
// the column halts (Kratos raises his fist), shields come up into a wall; on "thousands of barbarians" a punch-in on the front rank at
// the hill foot, lit by their torches: horned helmets, beards, shouting, weapons up on "thousands"; they break into a run. charge: the
// horde pours down the hill and in from the right and slams into the shield wall on "Spartans" (Glide right), Kratos stabs; on "barely
// slowed the horde" a push to the clash: Spartan shields drop one by one while the horde leans in. Kratos holds (no damage yet).
// The place field_night is shared: everything extra (the torch crown, the crest horde, the runners on the slope, the dusk glow, the
// lightning bolts) is drawn here.

// ---------- 1. constants and word times ----------
const A2H = { rows: [905, 937, 969, 1003, 1040], xF: 1000, v: 110, kS: 0.6, n: 16 };   // Spartan rows (feet y), wall front x, march speed, Kratos scale
let a2h_t = null;
function a2h_T() {
  if (a2h_t) return a2h_t;
  const sh = TL.shots.find(s => s.id === 'a2_horde'), vw = n => sh.views.find(v => v.v === n), w = p => wordAt(p, 1, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, on: vw('march_east').beats[0].t, thou: vw('march_east').beats[1].t, fell: vw('charge').t, barely: vw('charge').beats[0].t,
    plain: w('plain'), thouW: w('thousands'), barb: w('barbarians'), spartans: w('Spartans'), training: w('training'), slowed: w('slowed'), horde: w('the horde') };
  T.flash1 = T.on - 0.06;                   // lightning shows the black hill just before the torches
  T.ign = T.on + 0.1;                        // the torch wave runs left to right over 1.1 s
  T.halt = T.plain + 0.06;                   // the column stamps to a halt
  T.wall = T.halt + 0.35;                    // ... and shields come up into a wall (ripple over 0.5 s)
  T.raise = T.thouW + 0.04;                  // barbarians raise their weapons on "thousands"
  T.run = T.barb + 0.42;                     // ... and break into a run
  T.hit = T.spartans + 0.06;                 // the horde hits the wall on "Spartans"
  T.stab2 = T.training;                      // Kratos stabs again on "training"
  T.drop = [0.08, 0.3, 0.52, 0.74, 0.96, 1.12].map(d => T.barely + d);   // the last one lands before the cut   // shields fall one by one
  T.flash2 = T.fell + 0.02; T.flash3 = T.training - 0.3;
  return (a2h_t = T);
}
const a2h_s = y => 0.52 * (y - 640) / 370;                 // figure scale by depth (same as the pilot)
const a2h_bob = t => Math.abs(Math.sin(twos(t) * Math.PI * 2));
function a2h_kx(t) { const T = a2h_T(); return t < T.halt ? A2H.xF - A2H.v * (T.halt - t) : A2H.xF; }
// the wall bends back a little under the hit and then under the push
function a2h_give(t) { const T = a2h_T(); return -10 * spring(t - T.hit) * (t > T.hit ? 1 : 0) - 26 * ease((t - T.barely) / 1.4); }
const a2h_rowF = k => k === 4 ? A2H.xF - 80 : A2H.xF - 12 - (k % 2) * 12;            // front soldier of each row (Kratos leads the near row)
// the black hill of field_night (layer 0.5): its top edge
const A2H_HILL = [[1100, 900], [1300, 640], [1600, 590], [1900, 600], [2300, 700], [2500, 900]];
function a2h_hillY(x) { for (let i = 0; i < A2H_HILL.length - 1; i++) { const [x0, y0] = A2H_HILL[i], [x1, y1] = A2H_HILL[i + 1]; if (x <= x1) return lerp(y0, y1, clamp((x - x0) / (x1 - x0))); } return 900; }

// ---------- 2. sprites: one pose of the real rig drawn once (as in the pilot), feet at (fx, fy) of a w x h canvas ----------
const a2h_SPR = {};
function a2h_sprite(key, w, h, fx, fy, fn) {
  if (a2h_SPR[key]) return a2h_SPR[key];
  const snap = document.createElement('canvas'); snap.width = W; snap.height = H; snap.getContext('2d').drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, w, h); const R = fn(fx, fy); X.restore();
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(C, 0, 0, w, h, 0, 0, w, h);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H); X.drawImage(snap, 0, 0); X.restore();
  c.fx = fx; c.fy = fy; c.hand = R && R.hands ? R.hands.map(p => [p[0] - fx, p[1] - fy]) : null;
  return (a2h_SPR[key] = c);
}
// the same sprite in the dark (a silhouette in the night blue), for barbarians before the torches light them
function a2h_dark(img, key) {
  if (a2h_SPR[key]) return a2h_SPR[key];
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d');
  x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(10,12,26,.92)'; x.fillRect(0, 0, c.width, c.height);
  c.fx = img.fx; c.fy = img.fy; c.hand = img.hand; return (a2h_SPR[key] = c);
}
POSES.a2h_shield = [-0.55, 0.28, 'fist'];        // the shield arm across the body, toward the enemy (screen-right) - for the LEFT arm (mirrored)
POSES.a2h_axeup = [0.3, -0.85, 'fist'];
POSES.a2h_hack = [0.82, -0.3, 'fist'];
POSES.a2h_swingA = [0.55, 0.3, 'fist'];
POSES.a2h_swingB = [0.2, -0.75, 'fist'];
const a2h_SOLP = {   // Spartan poses: march (column), wall (shields up toward the east)
  march: { L: 'hold', R: 'rest', shield: 'side', look: 0.7 },
  wall: { L: 'a2h_shield', R: 'rest', shield: 'side', look: 1, brow: 'angry' },
};
function a2h_solSpr(kind, blink) {
  return a2h_sprite('sol_' + kind + (blink ? '_b' : ''), 360, 600, 180, 570, (fx, fy) => { let tb = 0.05; while (blinking(tb, 7) !== !!blink) tb += 0.01;
    const p = a2h_SOLP[kind]; return SOLDIER({ t: tb, x: fx, y: fy, s: 1, seed: 7, noShadow: true, L: p.L, R: p.R, shield: p.shield, spear: true, look: p.look, brow: p.brow }); });
}
const a2h_BARP = {   // barbarian poses (flipped: they face screen-left; R = the front arm with the axe, L = the back arm with a torch)
  stand: { L: 'hold', R: 'rest', mouth: 'flat' },
  up: { L: 'cheer', R: 'a2h_axeup', mouth: 'yell', eyes: 'big' },
  runA: { L: 'a2h_swingB', R: 'a2h_swingA', mouth: 'yell', tilt: -0.12 },
  runB: { L: 'a2h_swingA', R: 'a2h_swingB', mouth: 'yell', tilt: -0.12 },
  hack: { L: 'hold', R: 'a2h_hack', mouth: 'yell', tilt: -0.1 },
};
function a2h_barSpr(kind, seed) {
  const v = seed % 2;   // two faces / builds
  return a2h_sprite('bar_' + kind + v, 460, 760, 230, 700, (fx, fy) => { const p = a2h_BARP[kind];
    return BARB({ t: 0.05, x: fx, y: fy, s: 1, seed: 5 + v * 4, noShadow: true, flip: true, look: 1, L: p.L, R: p.R, mouth: p.mouth, eyes: p.eyes, tilt: p.tilt || 0, sq: v ? 1.04 : 1 }); });
}

// ---------- 3. the Spartan column / wall ----------
let a2h_solL = null;
function a2h_soldiers() {
  if (a2h_solL) return a2h_solL;
  const L = [];
  A2H.rows.forEach((y, k) => { const s = a2h_s(y), dx = 118 * s * 0.74;
    for (let j = 0; j < A2H.n; j++) L.push({ k, j, y, s, x: a2h_rowF(k) - j * dx - (k % 2) * dx * 0.4, seed: k * 31 + j * 7 + 1 }); });
  return (a2h_solL = L);
}
// the shields that fall: [row, file] in drop order (nearest first, then deeper rows); each soldier staggers back as his shield goes
const A2H_DROP = [[3, 0], [2, 0], [4, 1], [1, 0], [3, 1], [0, 0]];
function a2h_dropAt(m) { const T = a2h_T(), i = A2H_DROP.findIndex(([k, j]) => k === m.k && j === m.j); return i < 0 ? null : T.drop[i]; }
function a2h_sol(t, m) {
  const T = a2h_T(), dk = a2h_kx(t) - A2H.xF, marching = t < T.halt, wallOn = t >= T.wall + 0.5 * rnd(m.seed * 1.3);
  const give = m.j < 3 ? a2h_give(t) * (1 - m.j * 0.3) : 0, x = m.x + dk + give, y = m.y, s = m.s;
  const sx = (x - CAM.cx) * CAM.z + 960, sy = (y - CAM.cy) * CAM.z + 540, kz = s * CAM.z;
  if (sx < -160 * kz || sx > 1920 + 160 * kz || sy < -20 || sy - 600 * kz > 1080) return;
  const lift = marching ? a2h_bob(t + m.k * 0.04) * 9 : 0, td = a2h_dropAt(m), dropped = td != null && t >= td, hitJ = t > T.hit && t < T.hit + 0.5 && m.j < 2;
  if (kz > 0.95 || dropped) {
    const wall = !marching && wallOn, st = dropped ? clamp((t - td) / 0.25) : 0;
    const o = { t, x: x - 18 * easeOut(st), y, s, seed: m.seed, lift, spear: true, look: wall ? 1 : 0.7,
      L: dropped ? poseAt(t, -1, [[0, 'a2h_shield'], [td, 'stop']], 0.3) : wall ? 'a2h_shield' : 'hold', R: 'rest', shield: dropped ? null : 'side',
      tilt: dropped ? -0.09 * Math.sin(Math.PI * clamp((t - td) / 0.7)) - 0.03 : hitJ ? -0.05 * Math.sin(Math.PI * (t - T.hit) / 0.5) : 0,
      brow: dropped || (t > T.barely && m.j < 2) ? 'up' : 'angry', eyes: dropped ? 'big' : 'open', mouth: dropped ? 'O' : t > T.hit && m.j < 2 ? 'yell' : 'flat' };
    SOLDIER(o);
    if (td != null) a2h_fallShield(t, td, x, y, s, m.seed);
    return;
  }
  flatShadow(x, y + 2, 120 * s, 0.3);
  const img = a2h_solSpr(!marching && wallOn ? 'wall' : 'march', blinking(t, m.seed));
  X.drawImage(img, x - img.fx * s, y - (img.fy + lift) * s, img.width * s, img.height * s);
}
// a dropped shield: it slips from the arm, turns over and falls flat on the mud in front of its soldier, with a small bounce
function a2h_fallShield(t, td, x, y, s, seed) {
  const d = t - td; if (d < 0) return;
  const x0 = x + 38 * s, y0 = y - 190 * s, x1 = x + (70 + rnd(seed) * 30) * s, y1 = y + 14 * s, fall = 0.42, u = clamp(d / fall);
  if (d < 0.32) a2h_burst(x0 + 30 * s, y0 - 10 * s, Math.min(pop(d), 1.2) * (1 - easeIn((d - 0.16) / 0.16)) * s * 0.7, seed);   // the blow that knocks it loose
  if (d < fall) { const px = lerp(x0, x1, u), py = y0 + (y1 - y0) * u * u, sq = lerp(1, 0.45, u * u);
    X.save(); X.translate(px, py); X.rotate(0.6 * u * (seed % 2 ? 1 : -1)); X.scale(s, s * sq); ST = ST_SOL; shieldAt(0, 0, 70); X.restore(); }
  else { const b = d < fall + 0.25 ? Math.sin(Math.PI * (d - fall) / 0.25) * 8 * s : 0; shieldProp(x1, y1 - b, 70 * s, (rnd(seed) - 0.5) * 0.3); }
}

// ---------- 4. Kratos: at the head of the column, then the front of the wall; a sword in his right hand ----------
function a2h_sword(h, ang, s) {   // a leaf-bladed xiphos from the hand; ang 0 = straight up, clockwise
  X.save(); X.translate(h[0], h[1]); X.rotate(ang); X.scale(s, s);
  P([[-5, 18], [5, 18], [5, -6], [-5, -6]]); fl('#4a2a1a', 3);
  P([[-16, -6], [16, -6], [14, -14], [-14, -14]]); fl('#b88a3a', 3);
  P([[-7, -14], [7, -14], [11, -70], [5, -110], [0, -122], [-5, -110], [-11, -70]]); fl('#cfc8bc', 3);
  X.beginPath(); X.moveTo(0, -18); X.lineTo(0, -108); ink(2, 0.5, '#7a746a'); X.restore();
}
function a2h_kratos(t) {
  const T = a2h_T(), x = a2h_kx(t) + a2h_give(t) * 0.6, marching = t < T.halt, sw = Math.sin(twos(t) * Math.PI);
  let R = marching ? [0.14 + 0.1 * sw, 0.86, 'fist'] : 'hold', L = marching ? [-0.14 + 0.1 * sw, 0.86, 'fist'] : 'hold', ang = marching ? 2.3 : 0.55;
  if (t >= T.halt - 0.2) L = poseAt(t, -1, [[0, 'rest'], [T.halt - 0.2, 'up'], [T.halt + 0.75, 'hold']], 0.3);     // fist up: the column halts
  if (t >= T.halt) R = poseAt(t, 1, [[0, 'rest'], [T.halt, 'hold'], [T.thou, 'cheer'], [T.hit - 0.05, 'aim'], [T.hit + 0.55, 'hold'], [T.stab2 - 0.1, 'aim'], [T.stab2 + 0.5, 'hold'], [T.barely + 0.2, 'aim']], 0.22);
  const stab = (t >= T.hit - 0.05 && t < T.hit + 0.55) || (t >= T.stab2 - 0.1 && t < T.stab2 + 0.5) || t >= T.barely + 0.2;
  if (t >= T.halt) ang = t >= T.thou && !stab ? -0.25 : stab ? Math.PI / 2 : 0.55;
  const fight = t >= T.hit - 0.1, o = { t, x, y: A2H.rows[4], s: A2H.kS, seed: 11, R, L, look: 1, headTilt: fight ? 0.05 : 0,
    brow: t >= T.halt - 0.3 ? 'angry' : 'flat', eyes: 'open', mouth: fight && (stab || t > T.barely) ? 'yell' : 'flat',
    lift: marching ? a2h_bob(t) * 9 : 0, tilt: marching ? 0.025 * sw : stab ? 0.07 : fight ? 0.03 : 0 };
  const K = KRATOS(o);
  return { K, ang };   // the sword is drawn after the barbarians of his row (in front of them, where it strikes)
}

// ---------- 5. the horde ----------
// the ground horde: five rows that match the Spartan rows (they meet row to row). Files 0-9 wait at the hill foot in the dark, lit by
// the torch wave; files 10+ pour in from off screen right after the charge starts. Each runs left until it reaches its place in the crush.
let a2h_barL = null;
function a2h_barbs() {
  if (a2h_barL) return a2h_barL;
  const T = a2h_T(), L = [];
  A2H.rows.forEach((y, k) => { const s = a2h_s(y), slot0 = (k === 4 ? A2H.xF + 300 * s : a2h_rowF(k) + 150 * s), dxs = 118 * s * 0.62;
    const x00 = 1500 + (k % 2) * 34 + (4 - k) * 18, tA = T.hit - (x00 - slot0) / 440 + 0.04 * rnd(k);
    for (let j = 0; j < 34; j++) {
      const wave = j >= 10, x0 = wave ? 2180 + (j - 10) * 70 + rnd(k * 9 + j) * 40 : x00 + j * 70 + rnd(k * 5 + j) * 24;
      L.push({ k, j, y: y + (rnd(k * 3 + j) - 0.5) * 8, s, x0, slot: slot0 + j * dxs, tRun: wave ? T.run + 0.3 + (j - 10) * 0.07 + rnd(j * 2 + k) * 0.1 : tA - j * 0.015,
        v: 440 + rnd(k + j * 3) * 50, seed: k * 41 + j * 13 + 3, torch: !wave && rnd(k * 7 + j * 3) < 0.4, tLit: T.ign + 0.55 * clamp((x0 - 1300) / 900) });
    } });
  return (a2h_barL = L);
}
function a2h_push(t) { const T = a2h_T(); return 38 * ease((t - T.barely) / 1.4) + 8 * spring(t - T.hit) * (t > T.hit ? 1 : 0); }
function a2h_barb(t, m) {   // (Kratos's row does not push: he holds them at sword's length)
  const T = a2h_T(); if (m.x0 > 2600 && t < m.tRun) return;
  const run = t >= m.tRun, xr = run ? m.x0 - m.v * (t - m.tRun) : m.x0, x = Math.max(m.slot - (m.k === 4 ? -0.6 * a2h_give(t) : m.j < 4 ? a2h_push(t) : a2h_push(t) * 0.6), xr), moving = run && xr > m.slot - 1, y = m.y, s = m.s;
  const sx = (x - CAM.cx) * CAM.z + 960, sy = (y - CAM.cy) * CAM.z + 540, kz = s * CAM.z;
  if (sx < -200 * kz || sx > 1920 + 200 * kz || sy < -20 || sy - 700 * kz > 1080) return;
  const lit = clamp((t - m.tLit) / 0.35), up = t >= T.raise + 0.12 * rnd(m.seed), ph = Math.floor(twos(t) * 6 + m.seed) % 2;
  const fight = run && !moving, hack = fight && Math.floor(twos(t) * 4 + m.seed) % 2 === 0;
  const kind = moving ? (ph ? 'runA' : 'runB') : fight ? (hack && !(m.k === 4 && m.j === 0) ? 'hack' : 'up') : up ? 'up' : 'stand';   // the man facing Kratos keeps his axe up, clear of his face
  const lift = moving ? a2h_bob(t * 1.5 + m.seed) * 14 : !run && up ? Math.abs(Math.sin(twos(t) * 7 + m.seed)) * 6 : 0;
  if (kz > 0.95) {
    const p = a2h_BARP[kind];
    const B = BARB({ t, x, y, s, seed: 5 + (m.seed % 2) * 4, flip: true, look: 1, L: p.L, R: p.R, mouth: p.mouth, eyes: p.eyes, tilt: (p.tilt || 0) * (moving ? 1 : 0.7), lift, sq: m.seed % 2 ? 1.04 : 1 });
    if (p.mouth === 'yell') a2h_yell(B, t, m.seed);
    if (m.torch) a2h_torch(t, B.hands[0], s, m.seed, lit);
    if (lit < 1) { X.save(); X.globalAlpha = 1 - lit; X.drawImage(a2h_dark(a2h_barSpr(kind, m.seed), 'dk_' + kind + (m.seed % 2)), x - 230 * s, y - (700 + lift) * s, 460 * s, 760 * s); X.restore(); }
    return;
  }
  flatShadow(x, y + 2, 120 * s, 0.3);
  const img = a2h_barSpr(kind, m.seed), dx = x - img.fx * s, dy = y - (img.fy + lift) * s, w = img.width * s, h = img.height * s;
  if (lit < 1) X.drawImage(a2h_dark(img, 'dk_' + kind + (m.seed % 2)), dx, dy, w, h);
  if (lit > 0) { X.save(); X.globalAlpha = lit; X.drawImage(img, dx, dy, w, h); X.restore(); }
  if (m.torch && img.hand) a2h_torch(t, [x + img.hand[0][0] * s, y + (img.hand[0][1] - lift) * s], s, m.seed, lit);
}
// a shouting mouth through the beard (the beard covers the rig's mouth): dark red, top teeth, it chatters on twos
function a2h_yell(B, t, seed) { const R = B.R, o = 0.75 + 0.25 * Math.abs(Math.sin(twos(t) * 9 + seed)), x = B.head[0] - 0.16 * R, y = B.head[1] + 0.6 * R;
  ell(x, y, 0.24 * R, 0.2 * R * o); fl('#4a0e0c', 2.5, 0.6); X.save(); ell(x, y, 0.24 * R, 0.2 * R * o); X.clip(); rr(x - 0.2 * R, y - 0.2 * R * o - 2, 0.4 * R, 0.09 * R, 2); X.fillStyle = '#f4ecdc'; X.fill();
  ell(x, y + 0.16 * R * o, 0.14 * R, 0.08 * R); X.fillStyle = '#b8443a'; X.fill(); X.restore(); }
// a torch in a barbarian's back hand: a stick, a flame and a warm glow (lit when the torch wave reaches him)
function a2h_torch(t, h, s, seed, lit) {
  line(h[0], h[1] + 26 * s, h[0] + 6 * s, h[1] - 90 * s, 9 * s, '#3a2414');
  if (lit <= 0) return; const f = 1 + 0.15 * Math.sin(Math.PI * clamp(lit));
  glowAt(h[0] + 6 * s, h[1] - 110 * s, 150 * s * lit, 0.42 * lit);
  X.save(); X.translate(h[0] + 6 * s, h[1] - 92 * s); X.scale(s * lit * f, s * lit * f); flameRaw(0, 0, 22, t, seed); X.restore();
}

// ---------- 6. the hill: a crown of thousands of torches and the dark crowd on the crest, then the runners pouring down ----------
let a2h_hillT = null;
function a2h_hillTorches() {
  if (a2h_hillT) return a2h_hillT;
  const L = [];
  for (let i = 0; i < 420; i++) { const x = 1150 + rnd(i * 1.37) * 1300, top = a2h_hillY(x), r = rnd(i * 2.91);
    const y = i < 260 ? top - 14 + r * 12 : top + 14 + Math.pow(r, 1.6) * Math.min(230, 850 - top - 10); L.push([x, y, i]); }
  return (a2h_hillT = L);
}
function a2h_hill(t) {
  const T = a2h_T();
  layer(0.5, () => {
    // the crowd standing along the crown: black heads, horns and raised axes against the glow
    const up = t >= T.raise;
    X.fillStyle = '#080a14'; X.strokeStyle = '#080a14'; X.lineWidth = 2.4; X.lineCap = 'round';
    for (let r = 0; r < 3; r++) for (let x = 1170 + r * 5; x < 2440; x += 9.5) {
      const top = a2h_hillY(x), y = top + r * 9 + 2, sz = 0.85 + r * 0.12, b = Math.abs(Math.sin(twos(t) * 6 + x)) * (up ? 2.4 : 0.6);
      X.beginPath(); X.rect(x - 3.4 * sz, y - 13 * sz - b, 6.8 * sz, 13 * sz); X.fill(); circ(x, y - 16 * sz - b, 3.6 * sz); X.fill();
      X.beginPath(); X.moveTo(x - 3 * sz, y - 18 * sz - b); X.lineTo(x - 6 * sz, y - 23 * sz - b); X.moveTo(x + 3 * sz, y - 18 * sz - b); X.lineTo(x + 6 * sz, y - 23 * sz - b);
      if (rnd(x * 0.3 + r) < 0.45) { const hx = x - 5 * sz, hy = y - 11 * sz - b; X.moveTo(hx, hy); X.lineTo(hx - (up ? 1 : 5) * sz, hy - (up ? 16 : 8) * sz); } X.stroke();
    }
    // the torch crown: each torch catches as the wave passes it (a flare, then a steady flicker)
    for (const [x, y, i] of a2h_hillTorches()) {
      const ti = T.ign + 1.1 * clamp((x - 1150) / 1300) + rnd(i) * 0.2, d = t - ti; if (d <= 0) continue;
      const fl2 = 1 + 0.25 * Math.sin(t * 13 + i) * Math.sin(t * 7.1 + i * 2), k = Math.min(pop(d), 1.25) * fl2, fall = up && i < 260 ? -4 : 0;
      if (i % 4 === 0) glowAt(x, y + fall, 18 * k, 0.3); circ(x, y + fall - 2 + Math.sin(t * 12 + i) * 1.2, 2.9 * k); X.fillStyle = i % 3 ? '#ffc060' : '#ffe08a'; X.fill();
    }
    // the hill glows red under the crown once it is lit
    const g = clamp((t - T.ign) / 1.4); if (g > 0) glowAt(1720, 640, 760, 0.28 * g, '255,120,50');
    // the runners pouring down the face of the hill (from "fell on the Spartans"), clipped to the hill so they sink behind the plain
    if (t > T.fell - 0.3) { X.save(); P([...A2H_HILL.slice(0, -1), [2500, 858], [1100, 858]]); X.clip();
      for (let i = 0; i < 190; i++) { const ts = T.fell - 0.3 + rnd(i * 3.3) * 2.6, d = t - ts; if (d <= 0) continue;
        const x0 = 1260 + rnd(i * 7.1) * 1150, x = x0 - 150 * d, y = a2h_hillY(x0) + 4 + 120 * d; if (y > 880) continue;
        const s = 0.11 + (y - 600) * 0.0003, img = a2h_barSpr(Math.floor(twos(t) * 6 + i) % 2 ? 'runA' : 'runB', i), lift = a2h_bob(t * 1.5 + i) * 14;
        const dx = x - img.fx * s, dy = y - (img.fy + lift) * s; X.drawImage(a2h_dark(img, 'dk_run' + (Math.floor(twos(t) * 6 + i) % 2 ? 'A' : 'B') + (i % 2)), dx, dy, img.width * s, img.height * s);
        X.save(); X.globalAlpha = 0.55; X.drawImage(img, dx, dy, img.width * s, img.height * s); X.restore();
        if (i % 2 === 0 && img.hand) { const hx = x + img.hand[0][0] * s, hy = y + (img.hand[0][1] - lift - 100) * s; line(hx, hy + 100 * s, hx, hy, 2, '#1a1008'); glowAt(hx, hy, 16, 0.35); circ(hx, hy - 1, 2.8); X.fillStyle = '#ffc060'; X.fill(); } }
      X.restore(); }
  });
}

// ---------- 7. sky: the last of the dusk dying in the west, lightning bolts ----------
function a2h_dusk(t) { const T = a2h_T(), a = 1 - ease((t - T.t0) / (T.on - T.t0 + 0.4)); if (a <= 0) return;
  layer(0.2, () => { X.save(); X.globalCompositeOperation = 'screen'; X.translate(-120, 640); X.scale(1.9, 0.55); glowAt(0, 0, 620, 0.55 * a, '230,120,70'); X.restore(); }); }
function a2h_bolt(t, lt, x0, seed) { const d = t - lt; if (d < 0 || d > 0.22) return;
  layer(0.14, () => { const pts = [[x0, -60]]; let x = x0, y = -60; while (y < 560) { y += 50 + rnd(seed + y) * 40; x += (rnd(seed * 3 + y) - 0.5) * 110; pts.push([x, y]); }
    X.save(); X.globalAlpha = 1 - d / 0.22; P(pts, false); ink(12, 0.35, '#8a9cff'); P(pts, false); ink(4.5, 1, '#eef0ff'); X.restore(); }); }

// the place with everything in it (shared by both views, so the world is the same in all of them)
// make every sprite before anything is drawn (a sprite made inside a layer clip would come out cut)
let a2h_warm = false;
function a2h_warmUp() { if (a2h_warm) return; a2h_warm = true;
  for (const k of Object.keys(a2h_SOLP)) for (const b of [0, 1]) a2h_solSpr(k, b);
  for (const k of Object.keys(a2h_BARP)) for (const v of [0, 1]) a2h_dark(a2h_barSpr(k, v), 'dk_' + k + v); }
function a2h_world(t) {
  const T = a2h_T(); a2h_warmUp();
  PLACES.field_night(t, { torches: clamp((t - T.ign) / 1.1), rain: 0, fires: false, noShields: true, lightning: [T.flash1, T.flash2, T.flash3] });
  layer(1, () => { fireAt(220, GROUND + 60, 1.1, t, 1); fireAt(1720, GROUND + 30, 0.9, t, 4); });   // the place's fires minus the one at (980, 1080): it burned under Kratos's feet in the clash
  a2h_bolt(t, T.flash1, 1480, 3); a2h_bolt(t, T.flash2, 620, 7); a2h_bolt(t, T.flash3, 1260, 11);
  a2h_dusk(t);
  a2h_hill(t);
  // the two armies, back rows first; each row: Spartans (left) then the barbarians meeting them
  const sol = a2h_soldiers(), bar = a2h_barbs();
  A2H.rows.forEach((y, k) => {
    for (let i = sol.length - 1; i >= 0; i--) if (sol[i].k === k) a2h_sol(t, sol[i]);
    const KR = k === 4 ? a2h_kratos(t) : null;
    for (let i = bar.length - 1; i >= 0; i--) if (bar[i].k === k) a2h_barb(t, bar[i]);
    if (KR) { a2h_sword(KR.K.hands[1], KR.ang, A2H.kS); a2h_clash(t); }
  });
  layer(1, () => rain(t, 0.45));
}
// the hit: a ragged white burst and dust at each meeting point, on "Spartans"
function a2h_clash(t) {
  const T = a2h_T(), d = t - T.hit; if (d < 0 || d > 0.5) return;
  A2H.rows.forEach((y, k) => { const s = a2h_s(y), x = (k === 4 ? A2H.xF : a2h_rowF(k)) + 90 * s, cy = y - 170 * s, sc = Math.min(pop(d), 1.2) * (1 - easeIn((d - 0.25) / 0.25)) * s;
    a2h_burst(x, cy, sc, k); });
}
function a2h_burst(x, y, sc, seed) { if (sc <= 0) return; X.save(); X.translate(x, y); X.scale(sc, sc); X.rotate(seed * 0.7);
  const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 40 : 95 + rnd(i + seed) * 30; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } P(pts); fl('#fff2c8', 4, 0.6); X.restore(); }

// ---------- 8. the views ----------
// Wide: the Spartan column marches right under the storm (chapter banner over the first 2.1 s), the dusk dying in the west. Beat
// "On the eastern plain": lightning shows the black hill, its crown of torches ignites left to right, the camera pans east onto it as
// the column halts and raises shields. Beat "thousands of barbarians": a punch-in to the front rank at the hill foot in torchlight,
// horned helmets, shouting, weapons up on "thousands"; they break into a run.
VIEW('march_east', (t, V) => {
  const T = a2h_T(), hc = V.beat('horde_close');
  if (t < hc) camPath(t, [[V.t, 1.05, 0.40, 0.55], [T.on, 1.07, 0.44, 0.545], [T.on + 1.25, 1.16, 0.62, 0.525], [hc, 1.18, 0.635, 0.53]]);
  else { const u = ease((t - hc) / 0.22), [sx, sy] = handheld(t, 2.5 * u, 4), [k0, k1] = shake(t - T.raise, 7);
    cam(lerp(1.18, 2.7, u) + 0.06 * ease((t - hc - 0.22) / 1.1), lerp(0.635, 1690 / 1920, u), lerp(0.53, 845 / 1080, u), sx + k0, sy + k1); }
  a2h_world(t);
});
// Wide: Glide right on "fell on the Spartans": the horde pours down the hill and in from the right and slams into the shield wall on
// "Spartans"; Kratos stabs (again on "training"). Beat "barely slowed the horde": push to a medium on the clash: the Spartan shields
// drop one by one under the weight of the horde while Kratos holds the line.
VIEW('charge', (t, V) => {
  const T = a2h_T(), bs = V.beat('shields_fall'), [h0, h1] = shake(t - T.hit, 9);
  if (t < bs) camPath(t, [[V.t, 1.12, 0.47, 0.56], [T.hit, 1.14, 0.55, 0.56], [bs, 1.16, 0.6, 0.56]], h0, h1);
  else { const [sx, sy] = handheld(t, 2.2, 9); camPath(t, [[bs, 1.16, 0.6, 0.56], [bs + 0.35, 2.25, 1060 / 1920, 840 / 1080], [V.t1, 2.4, 1045 / 1920, 845 / 1080]], sx, sy); }
  a2h_world(t);
});

// ---------- 9. sound ----------
SHOT('a2_horde', {
  plan(S) {
    const T = a2h_T();
    for (let k = Math.ceil((T.t0 + 0.25) * 2); k / 2 < T.halt - 0.1; k++) sfx(k / 2, k % 2 ? 'heavy-grass-step' : 'grass-step', 0.2);   // the column marching
    sfx(T.flash1, 'thunder-rumble', 0.55);                                // lightning shows the hill
    sfx(T.ign, 'fire-flame-burning', 0.45);                               // the torch crown catches, left to right
    sfx(T.ign + 0.4, 'boom-epic-afar', 0.35);
    sfx(T.halt, 'stamp-thud', 0.5);                                       // the column halts on Kratos's fist
    sfx(T.wall + 0.1, 'metal-tap-pin', 0.35);                             // shields come up into a wall
    sfx(T.wall + 0.35, 'gear-metal-lock', 0.25);
    sfx(T.thou + 0.02, 'whoosh-air', 0.35);                               // the punch-in
    sfx(T.raise, 'tavern-crowd', 0.5);                                    // the war cry, weapons up
    sfx(T.raise + 0.05, 'drum-impact-subtle', 0.45);
    sfx(T.run, 'running-forest', 0.5);                                    // the front rank breaks into a run
    sfx(T.flash2, 'thunder-distant', 0.4);
    sfx(T.fell + 0.05, 'horse-gallop-dirt', 0.4);                         // the horde pouring down the hill
    sfx(T.hit, 'impact-cinematic-big', 0.7);                              // the horde hits the wall
    sfx(T.hit + 0.03, 'punches', 0.45);
    sfx(T.hit + 0.08, 'knife-fast-hit', 0.35);                            // Kratos stabs
    sfx(T.flash3, 'thunder-rumble', 0.35);
    sfx(T.stab2, 'quick-ninja-strike', 0.35);                             // Kratos stabs again
    sfx(T.stab2 + 0.05, 'impact-blow', 0.35);
    sfx(T.barely, 'impact-whoosh-deep', 0.4);                             // the push to the clash
    T.drop.forEach((d, i) => { sfx(d, 'dagger-woosh', 0.18); sfx(d + 0.42, i % 2 ? 'metal-tool-drop' : 'metal-plate-drop', 0.4); });   // each shield hits the mud
  },
  amb: [{ name: 'rain-light-loop', gain: 0.3 }, { name: 'wind-blowing', gain: 0.14 }, { name: 'fire-crackle', gain: 0.16 }, { name: 'fair-crowd', gain: 0.2, t0: a2h_T().raise }],
});
