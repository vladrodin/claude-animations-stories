// CAST for "The Oath to Ares", all on the approved Hero Chibi · No Edge rig (styles/chibi2.js, V2[1]): every line a dark shade
// of its own fill, one cel tone, flat shapes. Characters move on twos (twos(t)); breathing, blinks and a small head motion are
// built in (2D base MOTION.md), so a character is never frozen.
//
// Every character: NAME({ t, x, y, s, flip, L, R, eyes, brow, mouth, open, look, headTilt, acc, sq, tilt, lift, tuck, talk, seed, ... })
//   x, y   = between the feet on the ground line (world px), s = scale (Kratos 1.0 = 430 px tall at camera zoom 1)
//   flip   = true to face screen-left
//   L, R   = arm targets [x, y, hand] in arm lengths from that shoulder (screen-left / screen-right arm), e.g. pose('point', 1),
//            or a pose name string ('rest', 'hips', 'point', 'up', 'cheer', 'hold', 'stop', 'shrug', 'present', 'down', 'chin', 'wave')
//   arm blends: use poseAt(t, side, [[t0, 'rest'], [t1, 'point']]) from kr.js (0.4 s on an arc)
//   eyes 'open'|'half'|'big'|'blank'|'swirl', brow 'angry'|'flat'|'up'|'none', mouth 'flat'|'talk'|'yell'|'O'|'smirk'|'wavy'
//   talk   = 'KRATOS' | 'WIFE': mouth opens from the voice's loudness (MOUTH)
//   acc    = gag accents: 'vein','steam','shake','bang','sweat3','drop','dots','stars','bump','smear','jumplines'
// Returns { head: [x, y], R, hands: [[x, y], [x, y]], feet } in WORLD px, for tags and props (use w2s() for screen px).
// Kratos extras: chains (bool: seared chain wraps, after the oath), blades ('hang'|'hold'|null), helmetUnder (bool), bloody (0..1).
// Spartans: SOLDIER({.., shield: 'side'|'front'|'up'|null, spear: true}). WIFE({.., daughter: true}). BARB({..}). KING({.., hammer: angle}).
// ARES({..}): a giant (use s 3..6), black armour, fire hair and beard, glowing eyes.

const SK = { ash: '#e9e3d9', spartan: '#d8a878', barb: '#a87a58', wife: '#efd2b4', girl: '#f2d6bc' };
const POSEN = n => typeof n === 'string' ? n : null;
function armT(a, side) { if (!a) return pose('down', side); return typeof a === 'string' ? pose(a, side) : a; }
// a style per character, from the approved one
function styleOf(c, p) { return { ...V2[1], c: { ...V2[1].c, ...c }, p: { ...BUILD.hero, ...(p || {}) } }; }
const ST_KR = styleOf({ skin: SK.ash, chain: null });
const ST_KR_CH = styleOf({ skin: SK.ash });                                     // after the oath: chains on the forearms
const ST_SOL = styleOf({ skin: SK.spartan, red: SK.spartan, kilt: '#8c2a22', beard: '#5a3a24', chain: null, bracer: '#7a5030' });
const ST_BARB = styleOf({ skin: SK.barb, red: SK.barb, kilt: '#4a3626', hem: null, beard: '#2a1a12', chain: null, bracer: '#3a2a1e', boot: '#2e2218', belt: '#2a1a12', gold: '#8a8070' });
const ST_ARES = styleOf({ skin: '#3a2e30', red: '#3a2e30', kilt: '#5e1712', hem: '#c8862a', beard: '#3a2e30', chain: null, bracer: '#221a1c', boot: '#221a1c', belt: '#1a1214', gold: '#c8862a', mouth: '#ff9a2a' });
ST_ARES.faceInk = '#ffb43a';                                                    // glowing slit eyes
const ST_WIFE = styleOf({ skin: SK.wife, red: SK.wife, beard: SK.wife, chain: null, bracer: SK.wife, kilt: '#3f5f8a', hem: '#e8d39a', boot: '#7a5236' },
  { headY: -236, hr: 54, shX: 40, shY: -172, uarm: 42, farm: 40, hipX: 14, hipY: -96, thigh: 46, shin: 44, footX: 16 });

function baseS(o, seed) {
  const tq = twos(o.t), sd = rnd(seed) * 6, m = o.talk ? mouthOf(o.talk, tq) : 0;
  return { L: armT(o.L, -1), R: armT(o.R, 1), eyes: o.eyes || 'open', blink: o.eyes === 'big' || o.eyes === 'blank' ? false : blinking(o.t, seed), brow: o.brow || 'flat',
    look: o.look ?? 0, mouth: m > 0.06 ? (o.mouth === 'yell' ? 'yell' : 'talk') : (o.mouth || 'flat'), open: m * 1.1,
    headTilt: (o.headTilt || 0) + 0.025 * Math.sin(2.1 * tq + sd) + (m > 0.06 ? 0.025 * Math.sin(7 * tq) + 0.02 * Math.sin(11.3 * tq) : 0),
    acc: o.acc || [], sq: (o.sq || 1) * (1 + 0.009 * Math.sin(2.3 * tq + sd)), tilt: o.tilt || 0, lift: o.lift || 0, tuck: o.tuck, smearA: o.smearA, veinS: o.veinS };
}
// draw a figure with style st at (x, y), scale s; extras: behind(J), front(J) in the figure's local px; returns world joints
function drawFig(o, st, S, extra = {}) {
  ST = st; DRAWING = o.seed || 0; const s = o.s || 1, fl = o.flip ? -1 : 1, J = cskel(st.p, S);
  const toW = q => { const ly = q[1] - (S.lift || 0), x0 = q[0] * fl, y0 = ly; const c = Math.cos(S.tilt), sn = Math.sin(S.tilt);
    const xr = x0 * c - y0 * sn, yr = x0 * sn + y0 * c; return [o.x + xr * s / S.sq, o.y + yr * s * S.sq]; };
  if (!o.noShadow) flatShadow(o.x, o.y + 2, 120 * s, 0.32 * (o.shadowA ?? 1));
  X.save(); X.translate(o.x, o.y); X.rotate(S.tilt); X.scale(fl * s / S.sq, s * S.sq); X.translate(0, -(S.lift || 0));
  if (extra.behind) { PASS = 'main'; extra.behind(J, S); }
  if (extra.body) { PASS = 'main'; SEED = 0; accentsBehind(J, S); extra.body(J, S); headDraw(J, S); if (extra.arms) extra.arms(J, S); else armsHero(J, S); accentsFront(J, S); }
  else figure(S);
  if (extra.front) { PASS = 'main'; extra.front(J, S); }
  X.restore();
  return { head: toW(J.head), R: st.p.hr * s, hands: J.ha.map(toW), feet: J.ft.map(toW), J };
}
// helpers in the figure's local px (after its transform)
function atHead(J, S, fn) { X.save(); X.translate(...J.head); X.rotate(S.headTilt || 0); fn(ST.p.hr); X.restore(); }

// The brow gash and its run of blood, on the bare-skin side of the face (first drawn in a2_massacre; every later scene shares it).
function KR_BLOOD(J, S, g = 1) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, x = fx - r * 0.5;
    const C = [[0.02, -0.43], [-0.04, -0.3], [-0.1, -0.15], [-0.12, 0.0], [-0.1, 0.1 + 0.08 * g]], Wd = [0.03, 0.026, 0.024, 0.026, 0.034];
    const Lp = C.map(([cx, cy], i) => [x + (cx - Wd[i]) * r, cy * r]), Rp = C.map(([cx, cy], i) => [x + (cx + Wd[i]) * r, cy * r]).reverse();
    X.beginPath(); X.moveTo(...Lp[0]); for (const q of [...Lp.slice(1), ...Rp]) X.lineTo(...q); X.closePath(); X.fillStyle = '#8e1414'; X.fill();
    const e = C[4]; circ(x + e[0] * r, e[1] * r, Wd[4] * r * 1.15); X.fill();
    shape([[x - r * 0.15, -r * 0.37], [x - r * 0.02, -r * 0.47], [x + r * 0.14, -r * 0.53], [x + r * 0.03, -r * 0.43]], '#7a1010', { detail: true }); });
}

// ---------- KRATOS ----------
function blade(x, y, ang, len, glow = 0) {     // a Blade of Chaos: a curved hooked blade on a short grip
  X.save(); X.translate(x, y); X.rotate(ang);
  if (glow > 0) { X.save(); X.globalAlpha = glow * 0.55; X.drawImage(cachedC('bladeglow', 200, 200, (x2) => { const g = x2.createRadialGradient(100, 100, 4, 100, 100, 100); g.addColorStop(0, 'rgba(255,150,60,.9)'); g.addColorStop(1, 'rgba(255,90,20,0)'); x2.fillStyle = g; x2.fillRect(0, 0, 200, 200); }), -len * 0.2, -len * 0.75, len * 1.5, len * 1.5); X.restore(); }
  shape([[-8, -6], [8, -6], [8, 22], [-8, 22]], '#4a2a1a', { sharp: true });
  shape([[-12, -6], [12, -6], [10, -14], [-10, -14]], '#8a7a6a', { sharp: true });
  shape([[-9, -14], [10, -14], [16, -len * 0.55], [6, -len], [-4, -len * 0.98], [2, -len * 0.62], [-14, -len * 0.42]], glow > 0.5 ? '#ffb070' : '#c9c2b6', { sharp: false });
  X.restore();
}
function KRATOS(o) {
  const S = baseS(o, o.seed ?? 11), st = o.chains ? ST_KR_CH : ST_KR;
  const front = (J, S2) => {
    if (o.blades) for (const k of [0, 1]) { const h = J.ha[k];
      if (o.blades === 'hold') blade(h[0], h[1] - 4, (k ? 0.25 : -0.25) + (o.bladeAng || 0) * (k ? 1 : -1), 92, o.bladeGlow || 0);
      else blade(h[0] + (k ? 6 : -6), h[1] + 78, Math.PI + (k ? -0.12 : 0.12), 84, o.bladeGlow || 0);
      if (o.blades === 'hang') stroke([[h[0], h[1] + 8], [h[0] + (k ? 4 : -4), h[1] + 40], [h[0] + (k ? 6 : -6), h[1] + 64]], { lw: ST.lw * 1.6, col: '#6e6862', smooth: true }); }
    if (o.chainUp) for (const k of [0, 1]) { const h = J.ha[k]; stroke([[h[0], h[1]], [h[0] + (k ? 60 : -60), h[1] - 400]], { lw: ST.lw * 2.2, col: '#6e6862' }); }
    if (o.bloody) { X.save(); X.globalAlpha = o.bloody; KR_BLOOD(J, S2, o.bloodRun == null ? 1 : o.bloodRun); X.restore(); }   // brow gash + run, on the bare-skin side (a2_massacre's look)
    if (o.front) o.front(J, S2);
  };
  return drawFig(o, st, S, { front, behind: o.behind });
}

// ---------- SPARTAN SOLDIER: bronze helmet with a red crest, round bronze shield with a lambda, spear ----------
function spartanHelmet(r, crest = true) {
  if (crest) { const c = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.05 + 0.9 * i / 10); c.push([Math.cos(a) * r * 1.25, -r * 0.55 + Math.sin(a) * r * 0.9]); } c.push([r * 0.9, -r * 0.6], [-r * 0.9, -r * 0.6]); shape(c, '#a8261e'); }
  // Corinthian helmet with a T opening: the dome over the brow line, a nose guard, cheek guards at the sides; the eyes and mouth show
  shape([[-r * 1.04, -r * 0.18], [-r * 1.05, -r * 0.6], [-r * 0.6, -r * 1.02], [r * 0.6, -r * 1.02], [r * 1.05, -r * 0.6], [r * 1.04, -r * 0.18], [r * 0.12, -r * 0.24], [r * 0.08, r * 0.12], [-r * 0.08, r * 0.12], [-r * 0.12, -r * 0.24]], '#b88a3a');
  for (const k of [-1, 1]) shape([[k * r * 1.04, -r * 0.2], [k * r * 0.62, -r * 0.2], [k * r * 0.56, r * 0.62], [k * r * 0.98, r * 0.5]], '#b88a3a');
}
function shieldAt(x, y, r, ang = 0) { X.save(); X.translate(x, y); X.rotate(ang); shape(ptsEll(0, 0, r, r, 30), '#c08a3a'); shape(ptsEll(0, 0, r * 0.7, r * 0.7, 26), '#c08a3a', { detail: true, noCel: true });
  stroke([[-r * 0.36, r * 0.42], [0, -r * 0.48], [r * 0.36, r * 0.42]], { lw: ST.lw * 2.4, col: '#7a2a14', detail: true }); X.restore(); }
function SOLDIER(o) {
  const S = baseS({ ...o, brow: o.brow || 'angry' }, o.seed ?? 3);
  const front = (J, S2) => {
    atHead(J, S2, r => spartanHelmet(r, o.crest !== false));
    if (o.spear) { const h = J.ha[1]; stroke([[h[0], h[1] + 120], [h[0], h[1] - 230]], { lw: ST.lw * 2.6, col: '#5a3a22' }); shape([[h[0] - 9, h[1] - 226], [h[0], h[1] - 270], [h[0] + 9, h[1] - 226]], '#c9c2b6', { sharp: true }); }
    if (o.shield) { const h = J.ha[0], pos = o.shield === 'front' ? [0, -130] : o.shield === 'up' ? [h[0], h[1] - 10] : [h[0] - 6, h[1] - 6]; shieldAt(pos[0], pos[1], 70, o.shieldAng || 0); }
  };
  return drawFig(o, ST_SOL, S, { front });
}

// ---------- BARBARIAN: fur mantle, horned helmet, a full dark beard, axe ----------
function fur(J, S, col, k = 1) { const p = ST.p, pts = []; for (let i = 0; i <= 14; i++) { const x = lerp(-78 * k, 78 * k, i / 14); pts.push([x, p.shY - 26 + (i % 2 ? 14 : 0) + Math.abs(x) * 0.12]); }
  for (let i = 14; i >= 0; i--) { const x = lerp(-70 * k, 70 * k, i / 14); pts.push([x, p.shY + 40 + (i % 2 ? 12 : 0)]); } shape(pts, col, { sharp: true }); }
function hornHelm(r, big = false) {
  for (const k of [-1, 1]) shape([[k * r * 0.7, -r * 0.5], [k * r * (big ? 1.7 : 1.35), -r * 0.8], [k * r * (big ? 1.85 : 1.45), -r * (big ? 1.65 : 1.3)], [k * r * 1.05, -r * 0.95]], '#d9cbb0');
  shape([[-r * 1.0, -r * 0.1], [-r * 0.95, -r * 0.7], [-r * 0.4, -r * 1.02], [r * 0.4, -r * 1.02], [r * 0.95, -r * 0.7], [r * 1.0, -r * 0.1]], '#5a5048');
}
function beardFull(r, col) { shape([[-r * 0.62, r * 0.25], [-r * 0.5, r * 0.95], [0, r * 1.25], [r * 0.5, r * 0.95], [r * 0.62, r * 0.25], [r * 0.25, r * 0.4], [-r * 0.25, r * 0.4]], col); }
function BARB(o) {
  const S = baseS({ ...o, brow: o.brow || 'angry' }, o.seed ?? 5);
  const front = (J, S2) => {
    fur(J, S2, '#6a5038');
    atHead(J, S2, r => { beardFull(r, '#2a1a12'); hornHelm(r); shape(ptsEll(-r * 0.33, 0, r * 0.08, r * 0.06, 10), '#ffb347', { noLine: true, detail: true }); shape(ptsEll(r * 0.33, 0, r * 0.08, r * 0.06, 10), '#ffb347', { noLine: true, detail: true }); });
    if (o.axe !== false) { const h = J.ha[1]; stroke([[h[0], h[1] + 40], [h[0], h[1] - 150]], { lw: ST.lw * 2.4, col: '#4a2c1c' }); shape([[h[0], h[1] - 140], [h[0] + 46, h[1] - 170], [h[0] + 52, h[1] - 110], [h[0], h[1] - 118]], '#8a8478', { sharp: true }); }
    if (o.torch) { const h = J.ha[0]; stroke([[h[0], h[1] + 30], [h[0], h[1] - 90]], { lw: ST.lw * 2.2, col: '#4a2c1c' }); flame(h[0], h[1] - 96, 26, o.t, o.seed || 1); }
  };
  return drawFig(o, ST_BARB, S, { front });
}
// ---------- THE BARBARIAN KING: twice Kratos's size, furs, a full beard, horned helm, a huge spiked hammer ----------
function hammer(x, y, ang, s = 1) {
  X.save(); X.translate(x, y); X.rotate(ang); stroke([[0, 60 * s], [0, -260 * s]], { lw: ST.lw * 3.2, col: '#4a2c1c' });
  shape(ptsRR(-70 * s, -330 * s, 140 * s, 90 * s, 12 * s), '#6a645c', { sharp: true });
  for (const [sx, sy] of [[-70, -285], [70, -285], [0, -330]]) shape([[sx * s - 12 * s * Math.sign(sx || 1), sy * s - 12 * s], [sx * s + (sx ? Math.sign(sx) * 30 * s : 0), sy * s - (sx ? 0 : 30 * s)], [sx * s - 12 * s * Math.sign(sx || 1), sy * s + 12 * s]], '#c9c2b6', { sharp: true });
  X.restore();
}
function KING(o) {
  const S = baseS({ ...o, brow: o.brow || 'angry' }, o.seed ?? 9);
  const front = (J, S2) => {
    fur(J, S2, '#4e3a2a', 1.25);
    atHead(J, S2, r => { beardFull(r * 1.1, '#3a2418'); hornHelm(r, true); });
    if (o.hammer != null) { const h = J.ha[1]; hammer(h[0], h[1], o.hammer, 0.9); }
  };
  return drawFig({ ...o, s: (o.s || 1) * 1.9 }, ST_BARB, S, { front });
}
// ---------- ARES: a giant of black armour and fire ----------
function flame(x, y, r, t, seed = 1) {
  const f = 1 + 0.14 * Math.sin(t * 17 + seed) + 0.08 * Math.sin(t * 29 + seed * 2);
  X.save(); X.translate(x, y); X.scale(1, f);
  shape([[-r, 0], [-r * 1.1, -r * 1.4], [-r * 0.3 + Math.sin(t * 11 + seed) * r * 0.2, -r * 2.8], [r * 0.2, -r * 1.6], [r * 0.6, -r * 2.1], [r * 1.1, -r * 1.0], [r, 0]], '#e8632a', { noLine: true });
  shape([[-r * 0.5, 0], [-r * 0.5, -r * 1.0], [Math.sin(t * 13 + seed) * r * 0.15, -r * 1.7], [r * 0.5, -r * 0.9], [r * 0.5, 0]], '#ffd45c', { noLine: true }); X.restore();
}
function ARES(o) {
  const S = baseS({ ...o, brow: o.brow || 'angry', eyes: o.eyes || 'open' }, o.seed ?? 13); S.blink = false;
  const front = (J, S2) => {
    const p = ST.p;
    shape([[-70, p.shY - 20], [-96, p.shY - 6], [-90, p.shY + 26], [-52, p.shY + 18]], '#221a1c'); shape([[70, p.shY - 20], [96, p.shY - 6], [90, p.shY + 26], [52, p.shY + 18]], '#221a1c');   // pauldrons
    atHead(J, S2, r => { for (let i = 0; i < 7; i++) flame(lerp(-r * 0.9, r * 0.9, i / 6), -r * 0.75 - Math.sin(i / 6 * Math.PI) * r * 0.25, r * 0.26, o.t, i + 2);       // fire hair
      for (let i = 0; i < 5; i++) X.save(), X.translate(lerp(-r * 0.45, r * 0.45, i / 4), r * 0.55), X.rotate(Math.PI), flame(0, 0, r * 0.2, o.t, i + 9), X.restore(); });  // fire beard
  };
  return drawFig(o, ST_ARES, S, { front });
}

// ---------- WIFE (and their daughter in her arms) ----------
function bodyDress(J, S) {
  const C = ST.c, p = ST.p;
  for (const k of [0, 1]) { const ft = J.ft[k], sg = k ? 1 : -1; shape([[ft[0] - sg * 9, -2], [ft[0] - sg * 8, -12], [ft[0] + sg * 14, -12], [ft[0] + sg * 18, -2]], C.boot); }
  const d = [[-30, p.shY - 16], [30, p.shY - 16], [44, p.shY + 20], [40, p.hipY], [62, -10], [-62, -10], [-40, p.hipY], [-44, p.shY + 20]];
  shape(d, C.kilt); shape([[-62, -26], [62, -26], [62, -12], [-62, -12]], C.hem, { sharp: true, detail: true });
  shape(ptsRR(-36, p.hipY - 14, 72, 12, 4), '#e8d39a', { lw: ST.lw * 0.8, detail: true });
}
function armsSlim(J, S) { const C = ST.c; for (const k of [0, 1]) { const a = Math.atan2(J.ha[k][1] - J.el[k][1], J.ha[k][0] - J.el[k][0]);
  shape(ptsCap(J.sh[k], J.el[k], 20, 18), C.skin); shape(ptsCap(J.el[k], J.ha[k], 18, 16), C.skin); hand(J.ha[k], J.hk[k], a, 11, C.skin); } }
function WIFE(o) {
  const S = baseS(o, o.seed ?? 21);
  if (o.daughter) { S.L = S.L || pose('hold', -1); }
  const behind = (J, S2) => atHead(J, S2, r => { shape(ptsEll(0, -r * 0.15, r * 1.08, r * 1.02, 30), '#3a2218'); shape(ptsEll(-r * 0.55, -r * 0.95, r * 0.42, r * 0.38, 20), '#3a2218'); });   // hair and bun
  const front = (J, S2) => {
    atHead(J, S2, r => { shape([[-r * 0.95, -r * 0.1], [-r * 0.8, -r * 0.82], [0, -r * 1.05], [r * 0.8, -r * 0.82], [r * 0.95, -r * 0.1], [r * 0.55, -r * 0.6], [-r * 0.55, -r * 0.6]], '#3a2218'); });   // fringe
    if (o.daughter) { const h = J.ha[0], gx = h[0] + 18, gy = h[1] - 58;                // the girl sits on her forearm, held against her chest
      shape(ptsRR(gx - 24, gy - 4, 48, 56, 18), '#d9c7a0'); X.save(); X.translate(gx + (o.girlLook || 0) * 4, gy - 24); X.rotate(o.girlTilt || 0);
      shape(ptsEll(0, -6, 28, 24, 24), '#4a2a1a'); shape(ptsEll(0, 3, 23, 20, 24), SK.girl); shape([[-24, -4], [-14, -16], [6, -18], [22, -10], [24, -2], [8, -8], [-10, -6]], '#4a2a1a', { detail: true });   // hair behind, the face, a fringe const bl = blinking(o.t, 33);
      const bl = blinking(o.t, 33);
      for (const k of [-1, 1]) shape(ptsEll(k * 9 + (o.girlLook || 0) * 5, 5, 3, bl ? 0.8 : 3.4, 10), '#24140f', { noLine: true, detail: true });
      shape(ptsEll((o.girlLook || 0) * 5, 15, 3, 1.6, 8), '#b0625a', { noLine: true, detail: true }); X.restore();
      const h2 = J.ha[1]; }
  };
  return drawFig(o, ST_WIFE, S, { behind, body: bodyDress, arms: armsSlim, front });
}
