// a3_king (139.24-142.75, field_smoke): "With those blades, Kratos took the barbarian king's head."  (the channel's dark-comic beat)
// Staging, one view (face_off) with two beats inside it:
//   face_off  WIDE at eye level on the grey morning plain: the king (twice Kratos's size) stands on the mound of shields at the right,
//             facing LEFT, hammer over his shoulder; Kratos, standing below at the left where he knelt, draws himself up on "With those
//             blades" and raises the Blades (they flare) on "blades"; the king roars and lifts the hammer high. Slow push.
//   beat spin ("Kratos took"): the camera snaps in to a MEDIUM on Kratos: he whirls both Blades on their chains overhead (a lasso
//             orbit with smear arcs), his body turning with them.
//   beat head ("the barbarian king's head"): the camera snaps back out to the WIDE as he flings both Blades out on their chains;
//             they scissor through the king's neck: a cartoon POP and a puff, no blood. The head (wide-eyed, mouth O) spins up and
//             out of the frame (top right); the horned helmet pops off, tumbles and lands in the mud with a clank; the chains whip
//             back to Kratos's hands. The headless body stands a beat, the hammer sags to the ground, then the body SITS DOWN on
//             the pile (the gag) on "head.". Shake on the pop, a small one on the sit.
// The place field_smoke is owned here (pile = the mound of shields, fsmkPile in places.js); end_count reuses it from the end state.

// ---------- 1. constants and times ----------
const A3K = { kx: 978, ky: 1040, ks: 0.6, px: 1540, py: 880, gs: 0.6 };
A3K.G = A3K.gs * 1.9;                                  // the king's real scale (KING multiplies s by 1.9)
A3K.headY = A3K.py - A3K.G * 262;                      // the king's head centre (world)
A3K.neckY = A3K.py - A3K.G * 212;                      // where the Blades cut
let a3k_t = null;
function a3k_T() {
  if (a3k_t) return a3k_t;
  const sh = TL.shots.find(s => s.id === 'a3_king'), v = sh.views[0], w = p => wordAt(p, 1, sh.t0), b = n => v.beats.find(x => x.v === n).t;
  const T = { t0: sh.t0, t1: sh.t1, with: w('With'), blades: w('blades'), spin: b('spin'), head: b('head'), barb: w('barbarian'), kings: w("king's"), headW: w('head') };
  T.rise0 = T.with - 0.1; T.rise1 = T.with + 0.3;     // Kratos (standing, blades held, as a3_blades left him) draws himself up on "With those blades"
  T.up = T.blades - 0.04;                              // ... and raises the Blades on "blades" (they flare)
  T.ready = T.blades + 0.42;                           // back to a guard, blades low
  T.roar = T.blades + 0.2;                             // the king roars and lifts the hammer high
  T.crouch = T.spin - 0.22;                            // Kratos sinks (anticipation)
  T.fling = T.head + 0.01; T.cut = T.fling + 0.13; T.pop = T.cut + 0.01;   // the Blades fly out and cut through the neck
  T.back0 = T.pop + 0.05; T.back1 = T.back0 + 0.26;   // the chains whip back to his hands
  T.limp = T.pop + 0.42; T.hamLand = T.limp + 0.3;    // the body's arms go limp, the hammer head drops onto the pile
  T.sit1 = T.headW + 0.02; T.sit0 = T.sit1 - 0.16;    // the body sits down on "head."
  T.helmLand = T.headW + 0.15;                         // the horned helmet lands in the mud
  return (a3k_t = T);
}

// ---------- 2. the camera: WIDE, snap to MEDIUM on "Kratos took", snap back WIDE on "the barbarian king's head" ----------
function a3k_cam(t) {
  const T = a3k_T(), K = (tt, z, x, y) => [tt, z, x / 1920, y / 1080];
  const keys = [K(T.t0, 1.36, 1280, 690), K(T.spin, 1.42, 1272, 700), K(T.spin + 0.17, 2.5, 1040, 868), K(T.head - 0.04, 2.56, 1046, 864),
    K(T.head + 0.13, 1.36, 1290, 690), K(T.t1, 1.44, 1310, 700)];
  const [a, b] = shake(t - T.pop, 16), [c, d] = shake(t - T.sit1, 7), [e, f] = shake(t - T.up, 4), [hx, hy] = handheld(t, 1.6, 4);
  camPath(t, keys, a + c + e + hx, b + d + f + hy);
}

// ---------- 3. the Blades on their chains ----------
const A3K_ORB = { cx: A3K.kx + 8, cy: 792, rx: 150, ry: 42 };
function a3k_orb(t, k) {          // blade k on the overhead orbit: [x, y, depth sin, angle]
  const T = a3k_T(), d = Math.max(0, t - T.spin), ph = 2 * Math.PI * (2.7 * d - 0.6 * d * d) + k * Math.PI - Math.PI / 2, g = ease(d / 0.16);
  const x = A3K_ORB.cx + Math.cos(ph) * A3K_ORB.rx * g, y = A3K_ORB.cy + Math.sin(ph) * A3K_ORB.ry * g - (1 - g) * 30;
  return [x, y, Math.sin(ph), Math.atan2(Math.cos(ph) * A3K_ORB.rx, -Math.sin(ph) * A3K_ORB.ry)];
}
const a3k_bez = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
// where blade k is at time t (null = in his hand, drawn by KRATOS): orbit -> fling through the neck -> whip back
function a3k_bladeAt(t, k, hands) {
  const T = a3k_T();
  if (t < T.spin || t >= T.back1) return null;
  if (t < T.fling) return a3k_orb(t, k);
  const s0 = a3k_orb(T.fling, k), dl = k * 0.025, N = [A3K.px - 34, A3K.neckY + (k ? 14 : -10)], N2 = [A3K.px + 90, A3K.neckY - 30 + k * 18];
  if (t < T.cut + dl) { const u = easeIn(clamp((t - T.fling) / (T.cut + dl - T.fling)) * 0.7 + 0.3 * clamp((t - T.fling) / (T.cut + dl - T.fling))), p = a3k_bez(s0, [s0[0] + 300, s0[1] - 220], N, u);
    return [p[0], p[1], 1, Math.atan2(N[0] - s0[0], -(N[1] - s0[1])) + 0.6]; }
  if (t < T.back0 + dl) { const u = easeOut((t - T.cut - dl) / (T.back0 - T.cut)); return [lerp(N[0], N2[0], u), lerp(N[1], N2[1], u), 1, 1.9 + u * 1.2]; }
  const u = ease((t - T.back0 - dl) / (T.back1 - T.back0 - dl)), h = hands[k], p = a3k_bez(N2, [lerp(N2[0], h[0], 0.5), Math.min(N2[1], h[1]) - 200], h, u);
  return [p[0], p[1], 1, 3.1 + u * 6.0];
}
// a3_blades' own Blade of Chaos (a3b_blade: coal-red body, hot edge), so the blades match across the seam; the rig's are off
function a3k_blade(x, y, ang, glow, t) { a3b_blade(x, y, ang, A3K.ks, glow, t, 0); }
function a3k_chain(h, b, taut) {   // a chain from the hand to the blade's grip: dark line with links
  const mx = (h[0] + b[0]) / 2, my = (h[1] + b[1]) / 2 + (taut ? 0 : Math.min(60, Math.hypot(b[0] - h[0], b[1] - h[1]) * 0.12));
  X.beginPath(); X.moveTo(h[0], h[1]); X.quadraticCurveTo(mx, my, b[0], b[1]); ink(6.5, 1, '#3a3430');
  X.save(); X.setLineDash([7, 6]); X.beginPath(); X.moveTo(h[0], h[1]); X.quadraticCurveTo(mx, my, b[0], b[1]); ink(3.4, 1, '#a8a29a'); X.restore();
}
function a3k_smear(t, k, hands) {  // the smear arc: where the blade was over the last ~0.1 s
  const pts = []; for (let i = 0; i <= 10; i++) { const p = a3k_bladeAt(t - i * 0.011, k, hands); if (!p) break; pts.push(p); }
  if (pts.length < 3) return;
  for (const [lw, a, col] of [[30, 0.22, '#ffc070'], [14, 0.45, '#fff1d0']]) { X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); ink(lw, a, col); }
}

// ---------- 4. the king: whole, then headless (standing, then sitting); the flying head; the helmet; the pop ----------
function a3k_brow(J, S) {   // Kratos's heavy angry brow (the rig's angry brow + slit eyes reads as a laugh; see CONTINUITY.md)
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, lw = ST.lw * (ST.faceW || 1) * (ST.browW || 1.2) * 1.35;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02; stroke([[x + k * r * 0.21, y - r * 0.27], [x - k * r * 0.12, y - r * 0.19]], { lw, col: ST.faceInk || ST.ink, detail: true }); } });
}
function a3k_stump(J) { const y = ST.p.shY - 22; shape(ptsEll(0, y, 26, 10, 22), SK.barb); shape(ptsEll(1, y + 1, 17, 6, 18), '#8a5a44', { noLine: true, detail: true }); }
// the seated legs: thighs forward along the pile top, shins down over its front edge (local px, forward = +x)
function a3k_seatLegs(J) {
  const C = ST.c;
  for (const k of [0, 1]) { const h = J.hip[k], kn = [h[0] + 50, h[1] - 6], ft = [kn[0] + 16, kn[1] + 44];
    shape(ptsCap(h, kn, 27, 25), C.skin); shape(ptsCap(kn, ft, 30, 28), C.boot);
    shape([[ft[0] - 13, ft[1] + 12], [ft[0] - 12, ft[1] - 4], [ft[0] + 10, ft[1] - 4], [ft[0] + 26, ft[1] + 6], [ft[0] + 24, ft[1] + 14], [ft[0] - 13, ft[1] + 14]], C.boot); }
}
function a3k_king(o, headless, seated) {
  if (!headless) return KING(o);
  const S = baseS({ ...o, brow: 'angry' }, 9), hd = headDraw;
  const body = (J, S2) => {
    if (!seated) { bodyHero(J, S2); return; }
    a3k_seatLegs(J); J.kn = J.hip.map(h => [h[0], h[1] + 18]); J.ft = J.hip.map(h => [h[0], h[1] + 30]);
    X.save(); X.beginPath(); X.rect(-500, -1000, 1000, 1000 + ST.p.hipY + 50); X.clip(); bodyHero(J, S2); X.restore();
  };
  const front = (J, S2) => { fur(J, S2, '#4e3a2a', 1.25); a3k_stump(J); if (o.hammer != null) { const h = J.ha[1]; hammer(h[0], h[1], o.hammer, 0.9); } };
  headDraw = () => {};
  try { return drawFig({ ...o, s: (o.s || 1) * 1.9 }, ST_BARB, S, { body, front }); } finally { headDraw = hd; }
}
function a3k_head(t, x, y, ang) {   // the king's head on its own (wide eyes, mouth O, his beard), no helmet
  ST = ST_BARB; PASS = 'main'; SEED = 0; DRAWING = 9;
  const S = baseS({ t, eyes: 'big', mouth: 'O', brow: 'up', look: 0.4 }, 9), J = { head: [0, 0] }; S.blink = false; S.headTilt = 0;
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(-A3K.G, A3K.G); headDraw(J, S); atHead(J, S, r => beardFull(r * 1.1, '#3a2418')); X.restore();
}
function a3k_helm(x, y, ang) { ST = ST_BARB; PASS = 'main'; SEED = 0; DRAWING = 9; X.save(); X.translate(x, y); X.rotate(ang); X.scale(-A3K.G, A3K.G); hornHelm(ST.p.hr, true); X.restore(); }
// the head's flight: up and out of the frame top-right, spinning
function a3k_headPos(t) { const T = a3k_T(), d = t - T.pop; return [A3K.px + 760 * d, A3K.headY - 980 * d + 700 * d * d, -d * 15]; }
// the helmet: pops up, tumbles, lands in the mud left of the pile (rim down, ~0.1 r above its origin), one small bounce
const A3K_HELM = { x: 1200, y: 1012 };
function a3k_helmPos(t) {
  const T = a3k_T(), D = T.helmLand - T.pop, d = t - T.pop, r = 57 * A3K.G, y0 = A3K.headY, y1 = A3K_HELM.y, vy = -720, g = 2 * (y1 - y0 - vy * D) / (D * D);
  if (d < D) { const u = d / D; return [lerp(A3K.px, A3K_HELM.x, u), y0 + vy * d + 0.5 * g * d * d, lerp(0, -2 * Math.PI - 0.3, easeOut(u))]; }
  const e = d - D, hop = e < 0.16 ? Math.sin(Math.PI * e / 0.16) * 16 : 0;
  return [A3K_HELM.x - Math.min(e, 0.16) * 60, A3K_HELM.y - hop, -0.3 + (e < 0.16 ? -0.15 * Math.sin(Math.PI * e / 0.16) : 0)];
}
function a3k_pop(t) {   // the cartoon pop at the neck: a ring of puffs that grows and shrinks, plus short pop lines
  const T = a3k_T(), d = t - T.pop; if (d < 0 || d > 0.55) return;
  const x = A3K.px - 4, y = A3K.neckY - 6, u = d / 0.55;
  const B = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + 0.3, rr0 = 10 + 44 * easeOut(u), r = 40 * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (0.75 + rnd(i) * 0.5);
    if (r > 0.5) B.push([x + Math.cos(a) * rr0, y + Math.sin(a) * rr0 * 0.7 - 30 * u, r]); }
  for (const [bx, by, r] of B) { circ(bx, by, r + 3); X.fillStyle = '#8a8278'; X.fill(); }   // one outline round the whole cloud
  for (const [bx, by, r] of B) { circ(bx, by, r); X.fillStyle = '#eee8dc'; X.fill(); }
  for (const [bx, by, r] of B) { circ(bx - r * 0.25, by - r * 0.3, r * 0.45); X.fillStyle = '#fbf8f2'; X.fill(); }
  if (d < 0.2) for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r0 = 40 + 70 * (d / 0.2), r1 = r0 + 34 * (1 - d / 0.2); X.beginPath(); X.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); X.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ink(6, 1, '#fff6e0'); }
}

// the king's face reads under the helmet and beard: heavy angry brows over the helmet rim; an open mouth on the beard when he
// roars ('yell') or gapes ('O'); 'set' = brows only. k = KING()'s return (head in world px, R = head radius)
function a3k_kingFace(t, mode, k) {
  const [hx, hy] = k.head, R = k.R, fx = hx - 0.2 * R;
  if (mode !== 'O') for (const s of [-1, 1]) { const x = fx + s * R * 0.33, y = hy + R * 0.02;
    X.beginPath(); X.moveTo(x + s * R * 0.24, y - R * 0.3); X.lineTo(x - s * R * 0.12, y - R * 0.16); ink(R * 0.12, 1, '#1e120c'); }
  if (mode === 'yell' || mode === 'O') { const o = mode === 'yell' ? 0.5 + 0.12 * Math.sin(twos(t) * 40) : 0.42, w = mode === 'yell' ? 0.3 : 0.17;
    ell(fx, hy + R * 0.55, R * w, R * 0.24 * o / 0.5); X.fillStyle = '#3a1010'; X.fill(); ink(3, 1, '#1e120c');
    if (mode === 'yell') { X.save(); ell(fx, hy + R * 0.55, R * w, R * 0.24 * o / 0.5); X.clip(); X.fillStyle = '#f2ead8'; X.fillRect(fx - R, hy + R * 0.55 - R * 0.24 * o / 0.5, 2 * R, R * 0.08); X.restore(); } }
  return k;
}
// the hammer slips from the limp hand and topples back onto the pile behind him (head down on the far slope)
let a3k_grip0 = null;
function a3k_hammer(t) {
  const T = a3k_T(); if (t < T.limp) return;
  if (!a3k_grip0) a3k_grip0 = a3k_dry(() => a3k_kingDraw(T.limp - 0.001)).hands[1];
  const u = clamp((t - T.limp) / (T.hamLand - T.limp)), f = easeIn(u), e = t - T.hamLand, bob = e > 0 && e < 0.2 ? -0.06 * Math.sin(Math.PI * e / 0.2) : 0;
  const R0 = [A3K.px + 66, A3K.py + 2], x = lerp(a3k_grip0[0], R0[0], ease(u)), y = lerp(a3k_grip0[1], R0[1], f), ang = lerp(0.85, 1.93, f) + bob;
  ST = ST_BARB; PASS = 'main'; SEED = 0; DRAWING = 9; X.save(); X.translate(x, y); X.scale(A3K.G, A3K.G); hammer(0, 0, ang, 0.9); X.restore();
}

// ---------- 5. the people ----------
function a3k_kingDraw(t) {
  const T = a3k_T(), seated = t >= T.sit0 + 0.08, headless = t >= T.pop;
  const o = { t, x: A3K.px, y: A3K.py, s: A3K.gs, flip: true, look: 0.8, seed: 9 };
  if (!headless) {
    const big = t >= T.fling, roar = t > T.roar && t < T.roar + 0.65;
    return a3k_kingFace(t, big ? 'O' : roar ? 'yell' : 'set', a3k_king({ ...o, L: 'hips', R: poseAt(t, 1, [[0, 'hold'], [T.roar, 'up']], 0.3),
      hammer: lerp(0.35, -0.85, ease((t - T.roar) / 0.3)) + 0.06 * Math.sin(twos(t) * 9) * (t > T.roar + 0.3 ? 1 : 0),
      mouth: t > T.roar && t < T.roar + 0.65 ? 'yell' : (big ? 'O' : 'flat'), eyes: big ? 'big' : 'open', brow: big ? 'up' : 'angry',
      acc: roar ? ['shake'] : [], tilt: roar ? -0.03 : 0 }, false));
  }
  // headless: stiff a beat (a wobble), arms go limp and the hammer sags onto the pile, then it plops down sitting
  const wob = 0.025 * Math.sin((t - T.pop) * 18) * Math.exp(-(t - T.pop) * 4), lm = ease((t - T.limp) / 0.3);
  const R = seated ? [0.12, 0.9, 'fist'] : poseAt(t, 1, [[0, 'up'], [T.limp, 'down']], 0.3), L = seated ? [0.2, 0.86, 'fist'] : poseAt(t, -1, [[0, 'hips'], [T.limp, 'down']], 0.3);
  const ham = t < T.limp ? -0.85 : null;   // the hand lets go of the hammer when the arms go limp (a3k_hammer draws it falling)
  const drop = ease((t - T.sit0) / (T.sit1 - T.sit0)), sq = t >= T.sit1 ? 1 - 0.1 * Math.exp(-(t - T.sit1) * 9) * Math.cos((t - T.sit1) * 30) : 1;
  return a3k_king({ ...o, L, R, hammer: ham, tilt: wob, lift: seated ? -86 : -drop * 40, sq }, true, seated);
}
function a3k_kratos(t, front) {
  const T = a3k_T(), spinning = t >= T.spin && t < T.back1;
  const rise = ease((t - T.rise0) / (T.rise1 - T.rise0)), crouch = t < T.spin ? ease((t - T.crouch) / 0.2) : 1 - ease((t - T.spin) / 0.12);
  const tuck = false, sq = lerp(0.95, 1, rise) * (1 - 0.06 * crouch) * (t >= T.up && t < T.up + 0.5 ? kick(t - T.up) : 1);
  let L, R, flip = false, mouth = 'flat', look = 1, headTilt = -0.06, eyes = 'open', glow = 0.8, blades = 'hold';
  if (t < T.ready) { L = poseAt(t, -1, [[0, 'hold'], [T.up, 'cheer']], 0.28); R = poseAt(t, 1, [[0, 'hold'], [T.up, 'cheer']], 0.28);
    glow = t > T.up ? 0.8 + 0.2 * Math.exp(-(t - T.up) * 3) : 0.8; if (t > T.up) mouth = 'yell'; }
  else if (t < T.spin) { L = poseAt(t, -1, [[0, 'cheer'], [T.ready, 'hold']], 0.3); R = poseAt(t, 1, [[0, 'cheer'], [T.ready, 'hold']], 0.3); }
  else if (t < T.fling) { L = 'up'; R = 'up'; mouth = 'yell'; blades = null; const d = t - T.spin; flip = Math.floor(d / 0.12) % 2 === 1 && d < 0.36; }
  else if (t < T.back1) { R = 'aim'; L = [0.72, 0.04, 'fist']; mouth = 'yell'; blades = null; headTilt = -0.1; }
  else { const u = ease((t - T.back1) / 0.3), h = pose('hold', -1); L = [lerp(0.72, h[0], u), lerp(0.04, h[1], u), 'fist']; R = poseAt(t, 1, [[0, 'aim'], [T.back1, 'hold']], 0.3);
    headTilt = t < T.sit0 ? -0.16 : -0.04; eyes = t > T.sit1 ? 'half' : 'open'; }
  const kr = KRATOS({ t, x: A3K.kx, y: A3K.ky + (tuck ? 14 * A3K.ks : 0), s: A3K.ks, flip, L, R, chains: true, blades: null, bloody: 1,
    brow: 'none', front: a3k_brow, mouth, look: flip ? -1 : look, headTilt, eyes, tuck, sq, seed: 11, noShadow: false });
  kr.held = blades === 'hold'; kr.glow = glow; return kr;
}

// ---------- 6. the view ----------
VIEW('face_off', (t, V) => {
  const T = a3k_T();
  a3k_cam(t);
  PLACES.field_smoke(t, { pile: [A3K.px, A3K.py] });
  // the helmet once it is in the mud (in front of the pile, behind Kratos)
  const hp = a3k_helmPos(t), landed = t >= T.helmLand;
  if (landed) layer(1, () => { flatShadow(hp[0], A3K_HELM.y + 6, 120, 0.3); a3k_helm(hp[0], hp[1], hp[2]); });
  layer(1, () => { a3k_hammer(t); a3k_kingDraw(t); });
  // Kratos's hands this frame (a dry pose for the chain ends): draw him, the blades behind him first
  layer(1, () => {
    const hands0 = a3k_handsGuess(t), bl = [0, 1].map(k => a3k_bladeAt(t, k, hands0));
    for (const k of [0, 1]) if (bl[k] && bl[k][2] < 0) { a3k_smear(t, k, hands0); a3k_chain(hands0[k], bl[k], true); a3k_blade(bl[k][0], bl[k][1], bl[k][3], 0.85, t); }
    const kr = a3k_kratos(t), hands = kr.hands;
    if (kr.held) for (const k of [0, 1]) a3k_blade(hands[k][0], hands[k][1] - 4 * A3K.ks, (k ? 1 : -1) * 0.25, kr.glow, t);   // held in his fists
    for (const k of [0, 1]) if (bl[k] && bl[k][2] >= 0) { a3k_smear(t, k, hands); a3k_chain(hands[k], bl[k], t < T.cut + 0.08); a3k_blade(bl[k][0], bl[k][1], bl[k][3], 0.85, t); }
  });
  a3k_pop(t);
  if (t >= T.pop) { const [x, y, a] = a3k_headPos(t); if (y > -400) layer(1, () => a3k_head(t, x, y, a)); }
  if (t >= T.pop && !landed) layer(1, () => a3k_helm(hp[0], hp[1], hp[2]));
  screen();
});
// the chain ends behind Kratos need his hands before he is drawn: use the arm targets of this frame through the same skeleton
function a3k_handsGuess(t) { return a3k_dry(() => a3k_kratos(t)).hands; }
// run a draw call for its return value only: everything is clipped away (the rig's strokes reset globalAlpha, so alpha 0 would leak)
function a3k_dry(fn) { X.save(); X.beginPath(); X.rect(0, 0, 0, 0); X.clip(); const r = fn(); X.restore(); return r; }

// ---------- 7. sound: what is seen, on its frame ----------
SHOT('a3_king', {
  plan(S) {
    const T = a3k_T();
    sfx(T.rise0 + 0.3, 'heavy-grass-step', 0.35);                    // he plants a foot as he rises
    sfx(T.up, 'dagger-woosh', 0.45); sfx(T.up + 0.02, 'fire-flame-burning', 0.18);   // the Blades come up and flare
    sfx(T.roar + 0.05, 'whoosh-air', 0.25);                          // the king heaves the hammer up
    sfx(T.spin, 'keys-moving', 0.32);                                // the chains rattle out
    sfx(T.spin + 0.04, 'whoosh-air', 0.35); sfx(T.spin + 0.22, 'whoosh-fast', 0.32); sfx(T.spin + 0.4, 'whoosh-air', 0.3);   // the whirl
    sfx(T.fling, 'quick-ninja-strike', 0.5);                         // the fling
    sfx(T.cut, 'knife-fast-hit', 0.35); sfx(T.pop, 'pop-hard', 0.75);   // the slice and the cartoon pop
    sfx(T.back0 + 0.04, 'quick-swoosh-accent', 0.35); sfx(T.back1, 'metal-tap-pin', 0.3);   // the chains whip back, caught
    sfx(T.hamLand, 'metal-tool-drop', 0.35);                         // the hammer head drops on the shields
    sfx(T.sit1, 'body-fall-heavy', 0.6);                             // the body sits down
    sfx(T.helmLand, 'metal-plate-drop', 0.5); sfx(T.helmLand + 0.16, 'metal-tap-pin', 0.22);   // the helmet lands in the mud, one bounce
  },
  amb: [{ name: 'wind-blowing', gain: 0.12 }, { name: 'fire-crackle', gain: 0.05 }],
});
