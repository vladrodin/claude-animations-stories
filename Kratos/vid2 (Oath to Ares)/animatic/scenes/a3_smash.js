// a3_smash (114.46-123.11, field_sky): "Ares held up his end of the deal. With a few blows of fire, the army about to slaughter
// Kratos and his men was gone. All except its king."
// Starts exactly where a3_sky ends (its CONTINUITY row): Kratos kneels at (760, 1000) fist on his chest; Ares crouches behind him
// (feet 1240, 945, facing left) with his burning fist over Kratos's head; the king trembles at (1560, 1036); the horde is scattered
// right of x 1480, nine more far back-left (x 80-500). Kratos and Ares are drawn with a3_sky's own a3sky_KRATOS / a3sky_ARES.
// Staging. sweep: on "Ares" the god turns his head east; on "held up" his fist over Kratos opens and backhands west: a low wave of
// fire rolls behind Kratos and flings the nine west barbarians off the left; the camera pulls back (the three Spartan survivors,
// foreground left, duck behind their shields). On "end of the deal" his other arm sweeps east: a wall of fire rolls through the
// horde and the camera whip-pans with it; bodies fly up and east; smoke swallows the king. fly: wide, tilted up at the sky over the
// east: barbarians tumble (stars, smears, steam, loose axes and torches); "blows" / "fire": two punches, two fireballs, the last two
// back clusters fly; the ones that land in view hit the dirt with dust and scramble off east. men_stare: medium on the Spartans
// and Kratos; they lower their shields on "Kratos and his men" (the middle one drops his), mouths open, staring up at Ares. Beat
// "All except its king": pull back wide; the smoke parts: the king still stands, alone, on a heap of shields. End on that.
// Everything extra (horde flight, fire waves, fireballs, smoke, shield heap, Spartans) is drawn here; places.js is not touched.

// ---------- 1. layout and word times ----------
const A3M = { WV: 2300, G: 1400, heapH: 60, kingX: 1560, kingY: 1036, westX: 700, eastX: 1420,
  sol: [{ x: 64, y: 1052, s: 0.6, seed: 61 }, { x: 168, y: 1074, s: 0.62, seed: 67 }, { x: 262, y: 1046, s: 0.58, seed: 71 }] };   // the three survivors
const A3M_C1 = [22, 45, 1, 4, 2], A3M_C2 = [9, 32, 40, 21, 23, 28, 39];   // a3sky_horde ids: back clusters that survive the wall (blows 1 and 2)
let a3m_t = null;
function a3m_T() {
  if (a3m_t) return a3m_t;
  const sh = TL.shots.find(s => s.id === 'a3_smash'), vw = n => sh.views.find(v => v.v === n), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, fly: vw('fly').t, stare: vw('men_stare').t, king: vw('men_stare').beats[0].t,
    ares: w('Ares'), held: w('held'), end: w('end of the deal'), blows: w('blows'), fire: w('fire'), men: w('men'), gone: w('gone'), kingW: w('king') };
  T.turn = T.ares + 0.04;                     // Ares turns his head east, the fist over Kratos lifts
  T.wvW = T.held + 0.06;                      // the fist opens and backhands west: a low wave of fire rolls west
  T.windL = T.held + 0.32;                    // the other arm cocks across his chest ...
  T.sw = T.end + 0.04;                        // ... and sweeps east on "end of the deal"
  T.wv = T.sw + 0.12;                         // the wall of fire leaves the hand and rolls east
  T.p1 = T.blows - 0.06; T.b1 = T.p1 + 0.24;  // two blows of fire: punch, fireball, burst
  T.p2 = T.fire - 0.06; T.b2 = T.p2 + 0.24;
  T.smokeK = T.wv + (A3M.kingX - A3M.eastX) / A3M.WV;   // the wall reaches the king ...
  T.heap = T.smokeK - 0.05;                   // ... and sweeps the fallen shields under his feet: he rides up on a heap of them
  T.lower = [0.1, 0.32, 0.55].map(d => T.stare + d);
  T.drop = T.men + 0.02;
  // the start state is a3_sky's last frame
  T.A0 = a3sky_ares(T.t0); T.K0 = a3sky_kratos(T.t0); T.KG0 = a3sky_king(T.t0);
  POSES.a3m_reach0 = T.A0.R.slice(); POSES.a3m_reach0[2] = 'fist';
  return (a3m_t = T);
}
const a3m_bob = t => Math.abs(Math.sin(twos(t) * Math.PI * 2));

// ---------- 2. sprites (one pose of the real rig drawn once, as in a2_horde) ----------
const a3m_SPR = {};
function a3m_sprite(key, w, h, fx, fy, fn) {
  if (a3m_SPR[key]) return a3m_SPR[key];
  const snap = document.createElement('canvas'); snap.width = W; snap.height = H; snap.getContext('2d').drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, w, h); const R = fn(fx, fy); X.restore();
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(C, 0, 0, w, h, 0, 0, w, h);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H); X.drawImage(snap, 0, 0); X.restore();
  c.fx = fx; c.fy = fy; return (a3m_SPR[key] = c);
}
// singed: the body blackened from the feet up by the fire
function a3m_singe(img, key) {
  if (a3m_SPR[key]) return a3m_SPR[key];
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d');
  x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(0, img.fy - 300, 0, img.fy);
  g.addColorStop(0, 'rgba(24,10,6,0)'); g.addColorStop(1, 'rgba(24,10,6,.6)'); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  c.fx = img.fx; c.fy = img.fy; return (a3m_SPR[key] = c);
}
POSES.a3m_flailA = [0.62, -0.72, 'open']; POSES.a3m_flailB = [0.85, -0.2, 'open'];
POSES.a3m_swA = [0.55, 0.3, 'fist']; POSES.a3m_swB = [0.2, -0.75, 'fist'];
const a3m_BARP = {
  flyA: { L: 'a3m_flailA', R: 'a3m_flailB', mouth: 'O', eyes: 'swirl', brow: 'none', flip: true, axe: true },
  flyB: { L: 'a3m_flailB', R: 'a3m_flailA', mouth: 'yell', eyes: 'big', brow: 'up', flip: true, axe: false },
  runA: { L: 'a3m_swB', R: 'a3m_swA', mouth: 'O', eyes: 'big', brow: 'up', flip: false, axe: false, tilt: 0.12 },
  runB: { L: 'a3m_swA', R: 'a3m_swB', mouth: 'O', eyes: 'big', brow: 'up', flip: false, axe: false, tilt: 0.12 },
};
function a3m_barSpr(kind, seed) {
  const v = seed % 2;
  return a3m_sprite('bar_' + kind + v, 460, 760, 230, 700, (fx, fy) => { const p = a3m_BARP[kind];
    return BARB({ t: 0.05, x: fx, y: fy, s: 1, seed: 5 + v * 4, noShadow: true, flip: p.flip, look: 1, L: p.L, R: p.R, mouth: p.mouth, eyes: p.eyes, brow: p.brow,
      axe: p.axe, tilt: p.tilt || 0, sq: v ? 1.04 : 1 }); });
}
let a3m_warm = false;
function a3m_warmUp() { if (a3m_warm) return; a3m_warm = true; for (const k of Object.keys(a3m_BARP)) for (const v of [0, 1]) a3m_singe(a3m_barSpr(k, v), 'sg_' + k + v); }

// ---------- 3. the horde: a3_sky's barbarians where they ended, then launched ----------
let a3m_barL = null;
function a3m_barbs() {
  if (a3m_barL) return a3m_barL;
  const T = a3m_T(), L = [];
  for (const h of a3sky_horde()) {
    const b = a3sky_barbAt(h, T.t0), x = b.x - 1.2 * Math.sin(T.t0 * 50 + h.k), sd = h.seed;
    const grp = A3M_C1.includes(h.k) ? 1 : A3M_C2.includes(h.k) ? 2 : 0, west = !!h.west;
    const tL = west ? T.wvW + 0.12 + (A3M.westX - x) / A3M.WV + rnd(sd) * 0.04 : grp === 1 ? T.b1 + 0.01 + rnd(sd) * 0.05 : grp === 2 ? T.b2 + 0.01 + rnd(sd) * 0.05
      : T.wv + (x - A3M.eastX) / A3M.WV + rnd(sd) * 0.04;
    const lander = !west && rnd(sd * 2.9) < 0.3;   // some drop back into view, hit the dirt and run
    const vx = (west ? -1 : 1) * (west ? 600 + rnd(sd * 2.3) * 500 : lander ? 40 + rnd(sd * 2.3) * 90 : 60 + rnd(sd * 2.3) * 300), vy = west ? 800 + rnd(sd * 3.1) * 300 : 1050 + rnd(sd * 3.1) * 420;
    L.push({ ...b, k: h.k, x, base: b, grp, west, tL, vx, vy, lander, spin: (rnd(sd * 4.1) < 0.5 ? -1 : 1) * (5 + rnd(sd * 5.3) * 6),
      kind: rnd(sd * 6.7) < 0.55 ? 'flyA' : 'flyB', steam: rnd(sd * 8.3) < 0.45, stars: rnd(sd * 9.7) < 0.7 });
  }
  return (a3m_barL = L);
}
// a launched barbarian: body centre (cx, cy) and rotation; landing (on his back, a bounce), then up and running away
function a3m_path(m, t) {
  const d = t - m.tL, s = m.s, hc = 215 * s; if (d < 0) return null;
  const tFl = 2 * m.vy / A3M.G, df = Math.min(d, tFl), cx = m.x + m.vx * df, cy = m.y - hc - (m.vy * df - 0.5 * A3M.G * df * df);
  if (d < tFl) return { ph: 'fly', cx, cy, a: m.spin * d, d };
  const dl = d - tFl, dir = m.vx < 0 ? -1 : 1;
  if (dl < 0.55) return { ph: 'land', cx, cy: m.y - 70 * s - (dl < 0.3 ? Math.sin(Math.PI * dl / 0.3) * 50 * s : 0), a: -Math.PI / 2 * dir, d: dl, lx: cx, dl };
  return { ph: 'run', cx: cx + dir * 560 * (dl - 0.55), cy: m.y, a: 0, d: dl - 0.55, lx: cx, dl, dir };
}
function a3m_onScreen(x, y, r) { const sx = (x - CAM.cx) * CAM.z + 960, sy = (y - CAM.cy) * CAM.z + 540, R = r * CAM.z; return sx > -R && sx < 1920 + R && sy > -R && sy < 1080 + R; }
// still standing: exactly a3_sky's figure (staring up, trembling); from the wind-up they look at the burning arm, a "!" pops on some
function a3m_stand(t, m) {
  const T = a3m_T(); if (t >= m.tL) return; if (!a3m_onScreen(m.x, m.y - 100 * m.s, 300 * m.s)) return;
  const sh = (t > T.turn ? 2.2 : 1.2) * Math.sin(t * 55 + m.k), o = { ...m.base, t, x: m.x + sh };
  if (t > m.tL - 0.35) Object.assign(o, { eyes: 'big', brow: 'up', mouth: 'O', R: 'stop', L: 'stop', headTilt: 0 });   // they see it coming
  const B = BARB(o);
  const dB = t - (T.turn + 0.1 + rnd(m.k * 2.1) * 0.3); if (rnd(m.k * 3.3) < 0.3 && dB > 0 && dB < 1.0) a3m_bang(B.head[0] + 0.9 * B.R, B.head[1] - 1.6 * B.R, m.s * Math.min(pop(dB), 1.15) * (1 - easeIn((dB - 0.75) / 0.25)));
}
function a3m_flyer(t, m) {
  const P0 = a3m_path(m, t); if (!P0) return;
  const s = m.s, run = P0.ph === 'run';
  if (run && (P0.cx > 2300 || P0.cx < -300)) return;
  if (!a3m_onScreen(P0.cx, P0.cy, 480 * s)) return;
  if (P0.ph === 'land' || run) a3m_dust(P0.lx, m.y, s, P0.dl, m.k);
  if (run) {
    const img = a3m_barSpr(Math.floor(twos(t) * 8 + m.k) % 2 ? 'runA' : 'runB', m.seed), lift = a3m_bob(t * 1.6 + m.k) * 14;
    flatShadow(P0.cx, m.y + 2, 120 * s, 0.3); X.save(); X.translate(P0.cx, m.y); X.scale(P0.dir, 1); X.drawImage(img, -img.fx * s, -(img.fy + lift) * s, img.width * s, img.height * s); X.restore();
    a3m_puffs(t, P0.cx - P0.dir * 30 * s, m.y - 330 * s, s, m.k);   // still smoking as he runs
    return;
  }
  const img = a3m_singe(a3m_barSpr(m.kind, m.seed), 'sg_' + m.kind + (m.seed % 2)), dir = m.vx < 0 ? -1 : 1;
  // smear lines behind him on the way up
  if (P0.ph === 'fly' && P0.d < 0.7) { const a = 1 - P0.d / 0.7, vx = m.vx, vy = -(m.vy - A3M.G * P0.d), n = Math.hypot(vx, vy), ux = vx / n, uy = vy / n;
    X.save(); X.globalAlpha = 0.7 * a; X.lineCap = 'round'; X.strokeStyle = '#fff0c8'; X.lineWidth = 8 * s;
    for (const o of [-70, 0, 70]) { const ox = -uy * o * s, oy = ux * o * s; X.beginPath(); X.moveTo(P0.cx + ox - ux * 130 * s, P0.cy + oy - uy * 130 * s); X.lineTo(P0.cx + ox - ux * (130 + 280 * a) * s, P0.cy + oy - uy * (130 + 280 * a) * s); X.stroke(); }
    X.restore(); }
  X.save(); X.translate(P0.cx, P0.cy); X.rotate(P0.a); X.scale(dir, 1); X.drawImage(img, -img.fx * s, -(img.fy - 215) * s, img.width * s, img.height * s); X.restore();
  const hx = P0.cx + Math.sin(P0.a) * 250 * s, hy = P0.cy - Math.cos(P0.a) * 250 * s;
  if (m.stars && m.kind === 'flyA') for (let i = 0; i < 3; i++) { const u = t * 7 + i * 2.1, r = 72 * s; a3m_star(hx + Math.cos(u) * r, hy - 30 * s + Math.sin(u) * r * 0.3, 16 * s, u); }
  if (m.steam || P0.ph === 'land') a3m_puffs(t, P0.cx, P0.cy - 40 * s, s, m.k);
  if (P0.ph === 'fly') { if (m.kind === 'flyB') a3m_looseAxe(t, m); if (m.torch) a3m_looseTorch(t, m); }
}
// a loose axe or torch: its own tumbling arc, beside its owner
function a3m_looseAxe(t, m) { const d = t - m.tL, s = m.s, dir = m.vx < 0 ? -1 : 1, x = m.x + (m.vx + dir * 150) * d, y = m.y - 330 * s - ((m.vy + 120) * d - 0.5 * A3M.G * d * d);
  X.save(); X.translate(x, y); X.rotate(-m.spin * 1.6 * d); X.scale(s * 1.1, s * 1.1); line(0, 70, 0, -95, 9, '#4a2c1c'); P([[0, -85], [46, -115], [52, -55], [0, -63]]); fl('#8a8478', 4); X.restore(); }
function a3m_looseTorch(t, m) { const d = t - m.tL, s = m.s, dir = m.vx < 0 ? -1 : 1, x = m.x + (m.vx - dir * 130) * d, y = m.y - 300 * s - ((m.vy + 220) * d - 0.5 * A3M.G * d * d);
  X.save(); X.translate(x, y); X.rotate(m.spin * 1.2 * d); line(0, 50 * s, 0, -60 * s, 9 * s, '#3a2414'); glowAt(0, -70 * s, 90 * s, 0.4); X.save(); X.translate(0, -62 * s); X.scale(s, s); flameRaw(0, 0, 22, t, m.k); X.restore(); X.restore(); }
function a3m_star(x, y, r, a) { X.save(); X.translate(x, y); X.rotate(a * 0.4); const pts = []; for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.42 : r; pts.push([Math.cos(i * Math.PI / 4) * q, Math.sin(i * Math.PI / 4) * q]); } P(pts); fl('#ffe27a', 2.5, 0.55); X.restore(); }
function a3m_bang(x, y, k) { if (k <= 0) return; X.save(); X.translate(x, y); X.scale(k, k); X.rotate(0.12); P([[-12, -76], [12, -76], [6, -20], [-6, -20]]); fl('#fff2c8', 5, 0.35); circ(0, 2, 10); fl('#fff2c8', 5, 0.35); X.restore(); }
function a3m_puffs(t, x, y, s, seed) { for (let i = 0; i < 3; i++) { const ph = (t * 1.4 + i / 3 + rnd(seed + i)) % 1, r = (16 + 22 * Math.sin(Math.PI * ph)) * s * 1.6;
  X.save(); X.globalAlpha = 0.55 * (1 - ph); circ(x + Math.sin(ph * 5 + i) * 20 * s, y - ph * 160 * s, r); X.fillStyle = '#d8d0c6'; X.fill(); X.restore(); } }
function a3m_dust(x, y, s, d, seed) { if (d < 0 || d > 0.7) return; const k = Math.sin(Math.PI * clamp(d / 0.7));
  for (let i = 0; i < 6; i++) { const ox = (i - 2.5) * 48 * s * (0.6 + d), oy = -Math.abs(i - 2.5) * 6 * s - 20 * s * d; circ(x + ox, y + oy, (32 + 12 * rnd(seed + i)) * s * k); fl('#9a7a62', 3, 0.6); } }

// ---------- 4. Ares: a3_sky's figure, now sweeping and punching ----------
POSES.a3m_rUp = [-0.35, -0.62, 'fist'];      // R (his screen-left arm): the fist lifts off Kratos and cocks across his chest
POSES.a3m_rFling = [0.95, 0.3, 'open'];      // ... and backhands out west, open
POSES.a3m_rRest = [0.3, 0.3, 'fist'];
POSES.a3m_cock = [-0.6, -0.66, 'fist'];      // L (his screen-right arm, side -1): cocked across his chest
POSES.a3m_low = [0.15, 0.97, 'open']; POSES.a3m_out = [0.96, 0.28, 'open'];
POSES.a3m_pull = [0.3, 0.05, 'fist']; POSES.a3m_punch = [0.97, -0.22, 'fist']; POSES.a3m_punch2 = [0.98, -0.05, 'fist'];
function a3m_aresS(t) {
  const T = a3m_T(), A = { ...T.A0, grin: 0, flare: 1 };
  const sweeping = t >= T.sw && t < T.sw + 0.6, flinging = t >= T.wvW - 0.05 && t < T.wvW + 0.45, punching = (t > T.p1 - 0.1 && t < T.p1 + 0.4) || (t > T.p2 - 0.1 && t < T.p2 + 0.4);
  A.R = poseAt(t, 1, [[0, 'a3m_reach0'], [T.turn, 'a3m_rUp'], [T.wvW, 'a3m_rFling'], [T.wvW + 0.6, 'a3m_rRest']], 0.22);
  A.open = t < T.wvW - 0.05 ? 0 : t < T.wvW + 0.6 ? easeOut((t - T.wvW + 0.05) / 0.15) : 1 - ease((t - T.wvW - 0.6) / 0.3);
  A.L = poseAt(t, -1, [[0, 'rest'], [T.windL, 'a3m_cock'], [T.sw, 'a3m_low'], [T.sw + 0.16, 'a3m_out'], [T.p1 - 0.3, 'a3m_pull'], [T.p1, 'a3m_punch'],
    [T.p2 - 0.3, 'a3m_pull'], [T.p2, 'a3m_punch2'], [T.p2 + 0.7, 'rest']], 0.18);
  A.look = t < T.turn ? T.A0.look : t < T.p2 + 0.8 ? lerp(T.A0.look, -0.45, ease((t - T.turn) / 0.35)) : lerp(-0.45, 0.1, ease((t - T.p2 - 0.8) / 0.5));
  A.tilt = t < T.windL ? lerp(T.A0.tilt, -0.12, ease((t - T.turn) / 0.4)) : t < T.sw ? -0.12 - 0.04 * ease((t - T.windL) / 0.3) : sweeping ? lerp(-0.16, 0.05, ease((t - T.sw) / 0.3)) : punching ? 0.05 : 0.0;
  A.headTilt = t < T.turn ? T.A0.headTilt : lerp(T.A0.headTilt, 0.06, ease((t - T.turn) / 0.4));
  A.mouth = sweeping || flinging || punching ? 'yell' : 'flat'; A.brow = 'angry'; A.eyes = 'open';
  A.flare = 1 + (sweeping || flinging || punching ? 0.35 : 0);
  return A;
}
function a3m_ares(t) {
  const T = a3m_T(), A = a3m_aresS(t), F = a3sky_ARES(t, A);
  // the other hand burns too, and blazes on the sweep and the punches
  const h = F.hands[0], hot = (t >= T.sw && t < T.sw + 0.6) || (t > T.p1 - 0.1 && t < T.p1 + 0.4) || (t > T.p2 - 0.1 && t < T.p2 + 0.4) ? 1.5 : t > T.windL ? 1 : 0.6;
  glowAt(h[0], h[1], 140 * hot, 0.5); X.save(); X.translate(h[0], h[1] + 16); X.scale(1.4 * hot, 1.4 * hot); flameRaw(0, 0, 22, t, 3); X.restore();
  return F;
}
// a wave of fire along the ground: tall flames at the front, low burning ground behind it. dir +1 east, -1 west
function a3m_wave(t, t0, x0, x1, dir, y0, y1, tall) {
  if (t < t0) return; const fx = x0 + dir * A3M.WV * (t - t0);
  for (let x = x0; dir > 0 ? x < Math.min(fx, x1) : x > Math.max(fx, x1); x += dir * 36) {
    const behind = Math.abs(fx - x) / A3M.WV, hgt = (behind < 0.12 ? tall : behind < 0.5 ? lerp(tall, 0.8, (behind - 0.12) / 0.38) : Math.max(0.45, 0.8 - (behind - 0.5) * 0.25)) * (0.85 + 0.3 * rnd(x));
    const y = y0 + rnd(x * 0.37) * (y1 - y0); glowAt(x, y - 30 * hgt, 90 * hgt, 0.32); X.save(); X.translate(x, y); X.scale(hgt, hgt); flameRaw(0, 0, 26, t, x * 0.1); X.restore();
  }
}
// the fire ribbon from the sweeping hand down to the wave front (fades by shrinking)
function a3m_ribbon(t, t0, h, fx, gy, dir) {
  const d = t - t0; if (d < 0 || d > 0.7) return; const k = 1 - easeIn((d - 0.4) / 0.3), pts = [];
  for (let i = 0; i <= 10; i++) { const v = i / 10; pts.push([lerp(h[0], fx, v), lerp(h[1] - 20, gy - 140 * k, v * v) - Math.sin(Math.PI * v) * 50 * k]); }
  for (let i = 10; i >= 0; i--) { const v = i / 10; pts.push([lerp(h[0], fx, v) - dir * 40, lerp(h[1] + 40, gy + 30, v) + Math.sin(Math.PI * v) * 30 * k]); }
  X.save(); X.globalAlpha = 0.85 * k; P(pts); fl('#ff8a2a', 0); X.restore();
  for (let i = 2; i <= 10; i += 2) { const [x, y] = pts[i]; X.save(); X.translate(x, y + 6); X.scale(1.3 * k, 1.3 * k); flameRaw(0, 0, 24, t, i); X.restore(); }
  X.save(); X.globalAlpha = 0.9 * k; P(pts.slice(0, 11).concat(pts.slice(11).map(([x, y], i) => [x, lerp(y, pts[10 - i][1], 0.6)]))); fl('#ffd070', 0); X.restore();
}
// a blow of fire: a comet from the fist to the cluster, then a ragged burst
function a3m_blow(t, h, tp, tb, x, y, seed) {
  if (t < tp || t > tb + 0.9) return;
  if (t < tb) { const u = easeIn((t - tp) / (tb - tp)), cx = lerp(h[0] + 30, x, u), cy = lerp(h[1], y - 110, u), u0 = Math.max(0, u - 0.4);
    X.save(); X.globalAlpha = 0.6; X.lineCap = 'round'; X.strokeStyle = '#ffb04a'; X.lineWidth = 42; X.beginPath(); X.moveTo(lerp(h[0], x, u0), lerp(h[1], y - 110, u0)); X.lineTo(cx, cy); X.stroke(); X.restore();
    glowAt(cx, cy, 170, 0.7); circ(cx, cy, 46); fl('#ffd45c', 4, 0.6); return; }
  const d = t - tb, k = Math.min(pop(d), 1.2) * (1 - easeIn((d - 0.5) / 0.4));
  glowAt(x, y - 100, 380 * k, 0.6);
  for (let i = 0; i < 5; i++) { const h = 520 * Math.min(pop(d - i * 0.03), 1.1) * (1 - easeIn((d - 0.45) / 0.45)); if (h <= 0) continue;   // a pillar of fire shoots up out of the burst
    X.save(); X.translate(x + (i - 2) * 34, y - 40); X.scale(1.6, h / 70); flameRaw(0, 0, 26, d * 3 + i, seed * 7 + i); X.restore(); }
  X.save(); X.translate(x, y - 110); X.scale(k * 1.6, k * 1.6); X.rotate(seed);
  const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = i % 2 ? 50 : 105 + rnd(i + seed) * 40; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } P(pts); fl('#ffb347', 4, 0.6);
  P(pts.map(([a, b]) => [a * 0.55, b * 0.55])); fl('#fff2c8', 0); X.restore();
}
function a3m_cluster(ids) { const L = a3m_barbs().filter(m => ids.includes(m.k)); return [L.reduce((a, m) => a + m.x, 0) / L.length, L.reduce((a, m) => a + m.y, 0) / L.length]; }

// ---------- 5. the king, his heap of shields, the smoke ----------
const a3m_heapK = t => { const T = a3m_T(); return ease((t - T.heap) / 0.5); };
function a3m_heap(t) { const T = a3m_T(); if (t < T.heap) return; const [px, py] = [A3M.kingX, A3M.kingY + 6];
  for (let i = 0; i < 11; i++) { const u = ease((t - T.heap - i * 0.035) / 0.32); if (u <= 0) continue;   // each shield skids in from the west and lands on the pile
    const tx = px - 105 + (i % 4) * 70 + (i > 3 ? 35 : 0) + (i > 7 ? 35 : 0), ty = py - Math.floor(i / 4) * 22, sx = A3M.eastX - 120 + rnd(i * 3.1) * 120;
    shieldProp(lerp(sx, tx, u), ty - Math.sin(Math.PI * u) * 70, 46, (rnd(i + 3) - 0.5) * 0.4 + (1 - u) * 3, i % 2 ? '#a87a3a' : '#b88a3a'); } }
function a3m_king(t) {
  const T = a3m_T(), o = { ...T.KG0, t, x: A3M.kingX + 1.6 * Math.sin(t * 55) };
  if (t >= T.smokeK - 0.08) Object.assign(o, { tilt: 0.06, L: 'stop', R: 'down', hammer: 0.05, eyes: 'big', brow: 'up', mouth: 'O' });   // braced against the wall
  if (t >= T.heap) Object.assign(o, { x: A3M.kingX + (t > T.king + 0.6 ? 0.8 * Math.sin(t * 40) : 0), y: A3M.kingY - A3M.heapH * a3m_heapK(t), tilt: t < T.heap + 0.5 ? 0.06 : 0, L: 'hold', R: 'down', headTilt: 0.04, look: 0,
    eyes: t > T.kingW + 0.15 ? 'open' : 'big', brow: 'up', mouth: 'wavy', acc: t > T.king + 0.4 ? ['sweat3'] : [] });   // singed, frozen stiff, then he blinks
  const KG = KING(o);
  if (t >= T.heap + 0.4) a3m_puffs(t, KG.head[0], KG.head[1] - KG.R * 1.4, 0.6, 7);   // his furs still smoke
  return KG;
}
// smoke from the burnt strip: a dense column swallows the king, a thinner haze over the field; it parts on "All except its king"
function a3m_smoke(t) {
  const T = a3m_T(), k = clamp((t - T.smokeK - 0.5) / 0.8); if (k <= 0) return;
  const part = ease((t - T.king - 0.05) / 0.7);
  for (let i = 0; i < 8; i++) { const ox = (rnd(i * 2.3) - 0.5) * 360, y = A3M.kingY - 120 - i * 52, side = ox < 0 ? -1 : 1, sway = Math.sin(t * 0.7 + i) * 18;
    const x = A3M.kingX + ox + sway + side * 320 * part;
    X.save(); X.globalAlpha = 0.5 * k * (1 - 0.6 * part); ell(x, y, 170 * (1 - 0.3 * part), 46); X.fillStyle = i % 2 ? '#7a6058' : '#957a6e'; X.fill(); X.restore(); }
}
function a3m_haze(t) {
  const T = a3m_T(), k = clamp((t - T.wv - 0.3) / 1.0); if (k <= 0) return;
  for (let i = 0; i < 12; i++) { const x = A3M.eastX + rnd(i * 2.9) * 700 + (t - T.wv) * (10 + 8 * rnd(i)), y = 820 + rnd(i * 4.4) * 150 - (t - T.wv) * 10;
    X.save(); X.globalAlpha = 0.28 * k; ell(x, y, 200 + 60 * rnd(i), 64 + 20 * rnd(i * 5)); X.fillStyle = '#8a6a5e'; X.fill(); X.restore(); }
  const kw = clamp((t - T.wvW - 0.4) / 1.0);
  for (let i = 0; i < 7; i++) { const x = 40 + rnd(i * 6.1) * 640 - (t - T.wvW) * 12, y = 840 + rnd(i * 3.7) * 80 - (t - T.wvW) * 9;
    X.save(); X.globalAlpha = 0.26 * kw; ell(x, y, 180, 56); X.fillStyle = '#8a6a5e'; X.fill(); X.restore(); }
}

// ---------- 6. Kratos (a3_sky's kneel) and the three survivors ----------
POSES.a3m_shield = [0.3, -0.62, 'open'];      // his screen-right forearm up across his face against the heat
function a3m_kratos(t) {
  const T = a3m_T(), o = { ...T.K0, t, talk: null };
  const flinch = t >= T.wvW - 0.05 && t < T.p2 + 0.5;
  o.R = poseAt(t, 1, [[0, 'a3sky_chest'], [T.wvW - 0.05, 'a3m_shield'], [T.p2 + 0.5, 'a3sky_knee']], 0.25);
  if (flinch) Object.assign(o, { eyes: 'half', headTilt: 0.02, look: 0.6, tilt: -0.03, front: a3sky_brow });
  if (t >= T.p2 + 0.5) Object.assign(o, { eyes: 'big', brow: 'flat', front: null, headTilt: -0.2, look: 0.5, mouth: 'flat' });   // stunned, staring up (serious)
  if (t >= T.kingW - 0.15) Object.assign(o, { eyes: 'open', front: a3sky_fierce, headTilt: lerp(-0.2, -0.04, ease((t - T.kingW + 0.15) / 0.35)), look: 0.7 });   // he finds the king
  return a3sky_KRATOS(o);
}
POSES.a3m_guard = [-0.55, 0.1, 'fist'];      // the shield arm across the body toward the east (left arm, mirrored)
function a3m_soldiers(t) {
  const T = a3m_T();
  A3M.sol.forEach((m, i) => {
    const tl = T.lower[i], dropper = i === 1, duck = t > T.wvW - 0.05 && t < T.stare, stare = t >= T.stare;
    const L = poseAt(t, -1, [[0, 'a3m_guard'], [tl, 'down']], 0.4), shield = dropper && t >= T.drop ? null : 'side';
    SOLDIER({ t, x: m.x - (duck ? 6 : 0), y: m.y, s: m.s, seed: m.seed, L, R: 'rest', spear: true, shield, look: 1, lift: duck ? -10 : 0, sq: duck ? 0.95 : 1,
      headTilt: stare ? -0.16 : 0.04, eyes: duck ? 'half' : 'big', brow: 'up', mouth: stare && t > tl + 0.1 ? 'O' : 'flat', tilt: duck ? -0.06 : 0 });
    if (dropper && t >= T.drop) a3m_dropShield(t, m);
  });
}
function a3m_dropShield(t, m) { const d = t - a3m_T().drop, s = m.s, x0 = m.x + 20 * s, y0 = m.y - 120 * s, x1 = m.x + 60 * s, y1 = m.y + 16 * s, fall = 0.36, u = clamp(d / fall);
  if (d < fall) { X.save(); X.translate(lerp(x0, x1, u), y0 + (y1 - y0) * u * u); X.rotate(0.5 * u); X.scale(s, s * lerp(1, 0.45, u * u)); ST = ST_SOL; shieldAt(0, 0, 70); X.restore(); }
  else { const b = d < fall + 0.25 ? Math.sin(Math.PI * (d - fall) / 0.25) * 8 * s : 0; shieldProp(x1, y1 - b, 70 * s, 0.1); } }

// ---------- 7. the world ----------
function a3m_world(t) {
  const T = a3m_T(); a3m_warmUp();
  PLACES.field_sky(t, { tear: 1 });
  const bar = a3m_barbs(), ay = a3sky_ares(T.t0).y;
  for (const m of bar) if (m.y < ay) a3m_stand(t, m);
  a3m_wave(t, T.wvW + 0.1, A3M.westX, -200, -1, 888, 925, 1.6);           // the west wave, behind Kratos
  const F = a3m_ares(t);
  a3m_heap(t);
  for (const m of bar) if (m.y >= ay) a3m_stand(t, m);
  a3m_wave(t, T.wv, A3M.eastX, 2250, 1, 935, 1060, 2.6);                   // the wall of fire through the horde
  const KG = a3m_king(t);
  a3m_smoke(t); a3m_haze(t);
  a3m_ribbon(t, T.wvW, F.hands[1], 520 - A3M.WV * clamp(t - T.wvW - 0.1, 0, 0.25), 905, -1);   // behind Kratos, out west
  const K = a3m_kratos(t);
  a3m_soldiers(t);
  for (const m of bar) a3m_flyer(t, m);
  a3m_ribbon(t, T.sw, F.hands[0], Math.min(2150, A3M.eastX + A3M.WV * Math.max(0, t - T.wv)), 1000, 1);
  a3m_blow(t, F.hands[0], T.p1, T.b1, ...a3m_cluster(A3M_C1), 1); a3m_blow(t, F.hands[0], T.p2, T.b2, ...a3m_cluster(A3M_C2), 2);
  for (const t0 of [T.wvW + 0.1, T.wv]) { const d = t - t0; if (d > 0 && d < 0.5) { X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalAlpha = 0.24 * (1 - d / 0.5); X.fillStyle = '#ffb060'; X.fillRect(0, 0, 1920, 1080); X.restore(); } }
  return { F, K, KG };
}

// ---------- 8. the views ----------
// Wide: Ares's fist over the kneeling Kratos (a3_sky's end, closer); on "Ares" he turns his head east; on "held up" the fist opens
// and backhands west (pull back: the west barbarians fly off left, the Spartans duck); on "end of the deal" the other arm sweeps
// east, the wall of fire rolls through the horde and the camera whip-pans with it; bodies fly up and east.
VIEW('sweep', (t, V) => {
  const T = a3m_T(), [a0, a1] = shake(t - T.wvW - 0.1, 7), [b0, b1] = shake(t - T.wv, 11), [hx, hy] = handheld(t, 1.6, 21);
  camPath(t, [[V.t, 1.55, 905 / 1920, 600 / 1080], [T.wvW - 0.2, 1.6, 890 / 1920, 600 / 1080], [T.wvW + 0.2, 1.15, 820 / 1920, 600 / 1080],
    [T.sw, 1.16, 840 / 1920, 600 / 1080], [T.sw + 0.4, 1.18, 1300 / 1920, 590 / 1080], [V.t1, 1.2, 1300 / 1920, 585 / 1080]], a0 + b0 + hx, a1 + b1 + hy);
  a3m_world(t);
  const d = t - T.sw; if (d > 0 && d < 0.45) { screen(); X.save(); X.globalAlpha = 0.35 * Math.sin(Math.PI * d / 0.45); X.strokeStyle = '#ffe0b0'; X.lineWidth = 3;   // whip-pan streaks
    for (let i = 0; i < 18; i++) { const y = rnd(i * 3.7) * 1080, x = rnd(i * 5.1) * 1920; X.beginPath(); X.moveTo(x, y); X.lineTo(x - 260 - rnd(i) * 200, y); X.stroke(); } X.restore(); }
});
// Wide, tilted up at the sky over the east: bodies tumble up and east (stars, smears, steam, loose axes and torches); on "blows" and
// "fire" Ares punches twice, a fireball each, the last two back clusters fly; the ones that land in view raise dust and run off east.
VIEW('fly', (t, V) => {
  const T = a3m_T(), [s0, s1] = shake(t - T.b1, 9), [s2, s3] = shake(t - T.b2, 11), [hx, hy] = handheld(t, 2.2, 5);
  camPath(t, [[V.t, 1.6, 1470 / 1920, 280 / 1080], [V.t1, 1.66, 1480 / 1920, 290 / 1080]], s0 + s2 + hx, s1 + s3 + hy);
  a3m_world(t);
  // steam and smoke boil up off the burnt field along the bottom of this upward view (the ground and the king are hidden in it)
  for (let i = 0; i < 14; i++) { const x = 1180 + i * 72 + Math.sin(t * 1.1 + i) * 16, y = 600 - (i % 3) * 26 - Math.sin(t * 0.9 + i * 2) * 10, r = 78 + (i % 4) * 14;
    circ(x, y, r); X.save(); X.globalAlpha = 0.93; fl(i % 2 ? '#6e5650' : '#7e645c', 3, 0.7); X.restore(); }
});
// Medium on the survivors and Kratos: they lower their shields on "Kratos and his men" (the middle one drops his), mouths open,
// staring up at Ares. Beat "All except its king": pull back wide and right; the smoke parts: the king, alone on a heap of shields.
VIEW('men_stare', (t, V) => {
  const T = a3m_T(), kb = V.beat('king_left'), TW = 0.22;
  if (t < kb + TW) {
    if (t < kb) camPath(t, [[V.t, 1.95, 400 / 1920, 868 / 1080], [kb, 2.02, 410 / 1920, 872 / 1080]]);
    else camPath(t, [[kb, 2.02, 410 / 1920, 872 / 1080], [kb + TW, 1.7, 700 / 1920, 560 / 1080]]);   // whip-tilt up and right ...
    a3m_world(t);
  } else a3m_kingLow(t, kb + TW);                                                                       // ... into the low angle on the king
  const d = t - kb; if (d > 0 && d < 0.5) { screen(); X.save(); X.globalAlpha = 0.4 * Math.sin(Math.PI * d / 0.5); X.strokeStyle = '#ffe0b0'; X.lineWidth = 3;
    for (let i = 0; i < 18; i++) { const y = rnd(i * 3.7) * 1080, x = rnd(i * 5.1) * 1920; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 140 + rnd(i) * 160, y - 220 - rnd(i) * 160); X.stroke(); } X.restore(); }
});
// LOW ANGLE on the king (same world positions, the camera down in the mud by Kratos): he stands on the shield heap against the open
// red sky and the burning seam, the smoke parting around him; Kratos kneels in the foreground (over his shoulder, bottom-left)
// looking at him; Ares shows only as his burning fist at the top-left edge.
function a3m_kingLow(t, t0) {
  const T = a3m_T(), u = ease((t - t0) / 0.35), d = t - t0, pal = PAL2.ember, [hx, hy] = handheld(t, 1.4, 8);
  cam(lerp(1.0, 1.05, ease(d / 1.4)), 0.5, 0.5, hx, hy + 70 * (1 - u));
  screen(); const g = X.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, pal.sky[1]); g.addColorStop(0.55, pal.sky[2]); g.addColorStop(1, pal.sky[3]);
  X.fillStyle = g; X.fillRect(-10, -10, 1940, 1100);
  cam(lerp(1.0, 1.05, ease(d / 1.4)), 0.5, 0.5, hx, hy + 70 * (1 - u));
  glowAt(1100, 90, 900, 0.6, '255,120,40'); P([[-200, 110], [500, 70], [1200, 52], [2200, 96], [1200, 122], [500, 136]]); fl('#ffd070', 4, 0.6);   // the burning seam
  clouds(t, pal.cloud, 6, 220, 1.0, true);
  P([[-300, 1300], [-300, 905], [300, 880], [800, 898], [1400, 872], [2200, 900], [2200, 1300]]); fl(pal.ridge[0], 4);   // the far plain, low (camera in the mud)
  for (let i = 0; i < 9; i++) { const x = rnd(i * 2.9) * 2100 - 90; fireAt(x, 930 + rnd(i) * 20, 0.6, t, i); }
  // the smoke bank, parting around him
  const part = ease((t - T.king) / 0.9);
  for (let i = 0; i < 10; i++) { const x0 = 700 + i * 120, side = x0 < 1240 ? -1 : 1, x = x0 + side * 260 * part * (1 - Math.min(1, Math.abs(x0 - 1240) / 700)) + Math.sin(t * 0.8 + i) * 12;
    X.save(); X.globalAlpha = 0.55 * (1 - 0.5 * part); ell(x, 840 - (i % 3) * 40, 170, 70); X.fillStyle = i % 2 ? '#7a6058' : '#957a6e'; X.fill(); X.restore(); }
  // the heap of Spartan shields and the king on it, big against the sky
  const hx0 = 1240, hy0 = 1000;
  for (let i = 0; i < 11; i++) shieldProp(hx0 - 210 + (i % 4) * 140 + (i > 3 ? 70 : 0) + (i > 7 ? 70 : 0), hy0 - Math.floor(i / 4) * 46, 92, (rnd(i + 3) - 0.5) * 0.4, i % 2 ? '#a87a3a' : '#b88a3a');
  const KG = KING({ ...T.KG0, t, x: hx0 + 0.8 * Math.sin(t * 40), y: hy0 - 120, s: 0.78, flip: true, lift: 0, tilt: 0, L: 'hold', R: 'down', hammer: 0.05, look: 0.2, headTilt: 0.06,
    eyes: t > T.kingW + 0.15 ? 'open' : 'big', brow: 'up', mouth: 'wavy', acc: ['sweat3'] });
  a3m_puffs(t, KG.head[0] + 20, KG.head[1] - KG.R * 1.5, 1.2, 7);
  // Kratos in the foreground, kneeling, looking at him
  a3sky_KRATOS({ ...T.K0, t, talk: null, x: 330, y: 1240, s: 1.35, R: 'a3sky_knee', eyes: 'open', front: a3sky_fierce, look: 0.7, headTilt: -0.12 });
  // Ares: only his burning fist at the top-left edge
  X.save(); X.translate(150, 120); X.rotate(0.5); glowAt(0, 0, 300, 0.55); ST = ST_ARES;
  shape(ptsCap([-260, -200], [-30, -10], 150, 130), '#221a1c'); shape(ptsRR(-90, -80, 190, 160, 50), '#2c2224');
  for (let i = 0; i < 4; i++) shape(ptsEll(80, -55 + i * 38, 34, 20, 14), '#332729');
  for (let i = 0; i < 5; i++) { X.save(); X.translate(-60 + i * 40, -80); X.scale(2.2, 2.2); flameRaw(0, 0, 22, t, 50 + i); X.restore(); }
  X.restore();
  X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); embers(t, 40, 1); X.restore();
}

// ---------- 9. sound ----------
SHOT('a3_smash', {
  plan(S) {
    const T = a3m_T();
    sfx(T.turn, 'fire-crackle', 0.35);                                     // the fist lifts off Kratos, flaring
    sfx(T.wvW - 0.04, 'whoosh-fast', 0.45);                                // the backhand west
    sfx(T.wvW + 0.1, 'fire-flame-burning', 0.5);                           // the low wave behind Kratos
    sfx(T.wvW + 0.22, 'tavern-crowd', 0.22);                               // the west barbarians yell as they fly
    sfx(T.windL, 'impact-whoosh-deep', 0.4);                               // the other arm cocks
    sfx(T.sw, 'whoosh-transition', 0.45);                                  // the sweep + whip-pan
    sfx(T.wv, 'fire-flame-burning', 0.6);                                  // the wall of fire
    sfx(T.wv + 0.05, 'boom-explosion-hit', 0.55);                          // ... hits the horde
    sfx(T.wv + 0.12, 'tavern-crowd', 0.32);
    sfx(T.wv + 0.4, 'cartoon-falling-whistle', 0.22);
    sfx(T.p1 - 0.08, 'karate-hit-whoosh', 0.45); sfx(T.b1, 'impact-cinematic-big', 0.55);   // blow of fire 1
    sfx(T.p2 - 0.08, 'quick-swoosh-accent', 0.45); sfx(T.b2, 'boom-explosion-hit', 0.55);   // blow of fire 2
    const L = a3m_barbs().filter(m => m.lander).map(m => ({ m, tl: m.tL + 2 * m.vy / A3M.G, xl: m.x + m.vx * 2 * m.vy / A3M.G }))
      .filter(o => o.xl > 900 && o.xl < 2060 && o.tl > T.fly && o.tl < T.stare).sort((a, b) => a.tl - b.tl);
    let last = -1, n = 0; for (const o of L) if (o.tl - last > 0.22 && n < 5) { sfx(o.tl, n % 2 ? 'body-fall-sand' : 'body-fall-heavy', 0.4); if (n === 1) sfx(o.tl + 0.05, 'boing', 0.18); last = o.tl; n++; }
    if (L.length) sfx(L[0].tl + 0.6, 'running-forest', 0.3);              // they scramble off east
    T.lower.forEach(tl => sfx(tl + 0.15, 'metal-tap-pin', 0.22));         // shields come down
    sfx(T.drop + 0.36, 'metal-plate-drop', 0.45);                          // the dropped shield hits the dirt
    sfx(T.king - 0.02, 'whoosh-air', 0.35);                                // the pull-back
    sfx(T.king + 0.4, 'drum-impact-subtle', 0.5);                          // the king, still standing
  },
  amb: [{ name: 'fire-crackle', gain: 0.22 }, { name: 'wind-blowing', gain: 0.14 }],
});
