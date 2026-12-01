// c5_versions (crete_cave), script v2.1: "The later writer Apollodorus put the cave on Mount Dicte instead. In his version, two nymphs
// fed the baby on milk. But babies cry. To cover the noise, armed guards kept watch and beat their spears on their shields. Up on his
// throne, Kronos never heard a thing."
// Round 2 (27 Nov). Picks up c5_crete's end (Hesiod's cave on Aegaeum: Gaia bowed over the baby, his fist round her fingertip), seen
// now from inside the cave (Gaia kneels in the mouth, facing left). The baby is c5_crete's swaddled newborn (c5c_baby, typeof-guarded).
// Views: cave_in (medium, firelit: roots sway, sparks rise; on "later writer" the stone tag APOLLODORUS / THE LIBRARY lands; on
//   "writer" her fingertip slips out of his fist and he coos, reaching after her; on "Apollodorus" she sinks back into the earth, dust
//   rising, grass left where she knelt; he yawns and sleeps. + beat dicte ("put the cave"): the picture shrinks out through the cave
//   mouth to the night wide of Hesiod's round Mount Aegaeum; on "Mount Dicte" a page of stone turns over and Apollodorus's picture
//   lies under it: the tall rocky snow-capped Dicte, goats on its crags, guards at the mouth, two nymphs climbing the path with a jar;
//   card CRETE / MOUNT DICTE; on "In his version" a push toward the mouth.)
// | nymphs (close: the head-end nymph lifts the jar on "nymphs", tips it on "fed" and he drinks; the other strokes his hair on "on
//   milk" and they share a warm look; on "But" his face screws up, on "babies" he shoves the jar away (she gasps), on "cry" he wails,
//   tears flying, fist waving; a patient look between them) | guards (the three bronze guards in the mouth turn from the night to the
//   crib on "To cover", shields up on "noise" (the green nymph stares), two stamping steps in; on "armed guards" the first turns to face
//   the second, they nod on "kept watch", the third turns back to watch the mouth on "watch", spears drawn back on "and")
// | clash (crash zoom on the first blow: shields ring, the green nymph winces, hands over her ears, the other flinches; on "on their
//   shields" out to the three stamping, dust jumping; she laughs; on "Up on his throne" pull out wide: bats burst from the roots and out
//   of the mouth. + beat silent ("Kronos never heard"): the picture shrinks out through the mouth to the night wide, the din cut to wind:
//   the cave a tiny warm dot on Dicte, sparks of bronze in it, and far across the moonlit sea Othrys with one lit window).
// Layout (the pilot's): 1 word times, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, then the sound plan.

// ---------- 1. word times (never typed by hand) ----------
let c5v_t = null;
function c5v_T() {
  if (c5v_t) return c5v_t;
  const sh = TL.shots.find(s => s.id === 'c5_versions'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, later: w('later writer'), writer: w('writer Apollodorus'), apo: w('Apollodorus'), put: w('put the cave'),
    mount: w('Mount Dicte'), dicte: w('Dicte instead'), ver: w('In his version'), nymphs: w('nymphs fed'), fed: w('fed the baby'),
    baby: w('baby on milk'), on: w('on milk'), milk: w('milk'), but: w('But babies'), babies: w('babies cry'), cry: w('cry'), to: w('To cover'),
    noise: w('noise'), armed: w('armed guards'), kept: w('kept watch'), watch: w('watch and'), and: w('and beat'), beat: w('beat their'),
    spears: w('spears on'), on2: w('on their shields'), shields: w('shields'), up: w('Up on'), kronos: w('Kronos never') };
  T.v_cave = view('cave_in').t; T.b_dicte = view('cave_in').beats.find(b => b.v === 'dicte').t; T.v_nym = view('nymphs').t; T.v_gu = view('guards').t;
  T.v_cl = view('clash').t; T.b_silent = view('clash').beats.find(b => b.v === 'silent').t;
  // Hesiod's cave: Gaia's last moment with him, then she sinks back into the earth
  T.card0 = T.later + 0.02; T.card1 = T.b_dicte + 0.8;            // the stone tag APOLLODORUS / THE LIBRARY
  T.gBlink = T.later + 0.04;                                       // a slow fond blink, her head tilting
  T.gRel = T.writer + 0.04;                                        // her fingertip slips out of his fist; her hand goes back to her knee
  T.gSink0 = T.apo + 0.12; T.gSink1 = T.gSink0 + 0.62;             // she sinks into the floor, still bowed, eyes closed
  T.bCoo = T.gRel + 0.1; T.bYawn = T.gSink1 - 0.3; T.bSleep = T.gSink1 - 0.04;
  // outside: out through the mouth; the stone page turns on "Mount Dicte"; the nymphs climb; the push on "In his version"
  T.sA0 = T.b_dicte; T.sA1 = T.sA0 + 0.62; T.pg0 = T.mount; T.pg1 = T.pg0 + 0.6;
  T.cardB = T.dicte + 0.02; T.cardB1 = Math.max(T.cardB + 1.6, T.ver + 0.45);
  T.climb0 = T.pg1 - 0.1; T.climb1 = T.v_nym - 0.12;
  // the nymphs (Apollodorus)
  T.lift = T.nymphs + 0.04; T.pour0 = T.fed + 0.02; T.flow = T.pour0 + 0.22; T.drink = T.baby; T.stroke = T.on + 0.02; T.look = T.milk + 0.12;
  T.coo = T.milk + 0.18; T.squeeze = T.but + 0.02; T.push = T.babies + 0.04; T.wail = T.cry; T.patient = T.cry + 0.25;
  // the guards
  T.turn = [T.to + 0.02, T.to + 0.14, T.to + 0.26]; T.raise = T.noise + 0.02; T.march0 = T.noise + 0.3; T.march1 = T.march0 + 0.6;
  T.steps = [T.march0 + 0.08, T.march0 + 0.38]; T.face = T.armed + 0.2; T.nod = T.kept + 0.02; T.g2turn = T.watch + 0.02; T.wind = T.and;
  // the din: a blow on "beat", "spears", "on their", "shields", then every 0.4 s; a stamp between blows; it goes on unheard after the cut
  T.hits = [T.beat, T.spears, T.on2, T.shields].map(x => +(x + 0.11).toFixed(3));
  for (let h = T.hits[3] + 0.4; h < T.b_silent - 0.2; h += 0.4) T.hits.push(+h.toFixed(3));
  T.beats = T.hits.slice(); for (let h = T.hits[T.hits.length - 1] + 0.4; h < T.t1 + 1; h += 0.4) T.beats.push(+h.toFixed(3));
  T.stamps = T.beats.map(h => +(h + 0.2).toFixed(3));
  T.wince = T.hits[0] + 0.02; T.reframe = T.on2; T.amused = T.on2 + 0.18; T.pull = T.up; T.batsFly = T.up + 0.05;
  T.sB0 = T.b_silent; T.sB1 = T.sB0 + 0.72;
  return (c5v_t = T);
}

// ---------- 2. the world ----------
const C5V_BS = 0.6;                                                 // the baby (c5_crete's size at the cave: C5C_HBS)
const C5V_B = { x: 950, y: 850, a: -0.1 };                         // his middle on the straw bed, head to the right (toward the mouth)
const C5V_G = { x: 858, y: GROUND, s: 1.4 };                       // Gaia (Hesiod) kneeling behind the bed rock left of him, facing right, bowed over him
const C5V_NS = 0.52, C5V_N1 = { x: 1040, y: 905 }, C5V_N2 = { x: 915, y: 890 };   // nymph 1 (lilac, the jar) at the head end facing left; nymph 2 (green) behind the bed facing right
const C5V_NSKIN = '#ecc8a4', C5V_JS = 0.36;
const C5V_GS = 0.56, C5V_GX0 = [1330, 1480, 1630], C5V_GX1 = [1170, 1340, 1490], C5V_GY = [906, 918, 904];   // guards: watch spots in the mouth -> the dance round the crib
const C5V_CREST = ['#a83a2c', '#26242a', '#e8e0c8'];
const c5v_rot = (lx, ly, a) => [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a)];
const c5v_lp = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
function c5v_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
function c5v_glowAt(x, y, r, a, col = '255,214,140') { if (a <= 0) return; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
function c5v_handDot(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }

// --- baby Zeus and Gaia's figure: c5_crete's own helpers when loaded (so he looks the same in every Crete scene), else these copies ---
const C5V_HAIR = '#7a4a22', C5V_GSKIN = '#8a6a4a', C5V_GROBE = '#5a6a34', C5V_DROP = { stand: 0, sit: 40, kneel: 62, crouch: 88 };
function c5v_babyGeoC(x, y, s, a) { const p = (lx, ly) => { const [rx, ry] = c5v_rot(lx * s, ly * s, a); return [x + rx, y + ry]; };
  return { head: p(44, -3), hand: p(10, -25), feet: p(-50, 0), chest: p(14, -8), mid: [x, y], R: 18 * s }; }
function c5v_tinyHandC(t, g, s, o) {
  const tt = twos(t); let [px, py] = g.hand; if (o.hand === 'wave') { px += Math.sin(tt * 7) * 3 * s; py += Math.cos(tt * 5) * 2 * s; }
  if (o.reachTo && (o.reach || 0) > 0) { const dx = o.reachTo[0] - px, dy = o.reachTo[1] - py, d = Math.hypot(dx, dy) || 1, L = Math.min(d * o.reach, 26 * s), qx = px + dx / d * L, qy = py + dy / d * L; line(px, py, qx, qy, 11 * s, '#b8a888'); line(px, py, qx, qy, 8 * s, '#f3ead8'); px = qx; py = qy; }
  const hr = 6.5 * s; X.fillStyle = '#f2c9a6'; X.strokeStyle = '#b08866'; X.lineWidth = 2.4 * s;
  if (o.hand !== 'fist') for (let i = 0; i < 4; i++) { const an = -2.3 + i * 0.5; ell(px + Math.cos(an) * hr * 1.15, py + Math.sin(an) * hr * 1.15, 2.4 * s, 3.6 * s, an + Math.PI / 2); X.fill(); X.stroke(); }
  circ(px, py, hr); X.fill(); X.stroke();
  if (o.hand === 'fist') for (let i = 0; i < 3; i++) line(px - hr * 0.5 + i * hr * 0.5, py - hr * 0.3, px - hr * 0.5 + i * hr * 0.5, py + hr * 0.4, 1.6 * s, '#b08866');
  return [px, py];
}
function c5v_babyC(t, x, y, s, a, o = {}) {
  const tt = twos(t), g = c5v_babyGeoC(x, y, s, a), ol = '#8a7a60';
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  ell(-6, 0, 52, 27); X.fillStyle = '#f3ead8'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = 'rgba(138,122,96,.8)';
  for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = '#efe4cc'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.restore();
  const [hx, hy] = g.head, R = g.R;
  circ(hx, hy, R); X.fillStyle = '#f2c9a6'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#b08866'; X.stroke();
  X.save(); circ(hx, hy, R); X.clip(); X.fillStyle = C5V_HAIR; ell(hx - 2 * s, hy - R * 0.95, R * 0.7, R * 0.32); X.fill(); X.restore();
  for (const k of [-1, 1]) { circ(hx + k * 10 * s, hy + 6 * s, 4.2 * s); X.fillStyle = 'rgba(236,128,120,.45)'; X.fill(); }
  const ey = hy - 1 * s, sleep = o.eyes === 'sleep' || (o.eyes === 'open' && blinkAt(t, 7));
  for (const k of [-1, 1]) { const ex = hx + k * 6.5 * s;
    if (o.eyes === 'squeeze') line(ex - 3.5 * s, ey - 1.5 * s, ex + 3.5 * s, ey + 1 * s * k, 2.6 * s, DARK);
    else if (sleep) { X.beginPath(); X.arc(ex, ey - 1.2 * s, 3.4 * s, 0.25, Math.PI - 0.25); X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.stroke(); }
    else { circ(ex, ey, 2.6 * s); X.fillStyle = DARK; X.fill(); circ(ex + 0.9 * s, ey - 0.9 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill(); } }
  const my = hy + 8 * s;
  if (o.mouth === 'coo') { ell(hx, my, 2.6 * s, 3 * s); X.fillStyle = '#9a3a3a'; X.fill(); }
  else if (o.mouth === 'cry') { ell(hx, my + 0.5 * s, 4 * s, 3.4 * s + Math.abs(Math.sin(tt * 14)) * 1.2 * s); X.fillStyle = '#7a2a2a'; X.fill(); }
  else { X.beginPath(); X.arc(hx, my - 2 * s, 3 * s, 0.4, Math.PI - 0.4); X.lineWidth = 2.2 * s; X.strokeStyle = '#8a4a3a'; X.stroke(); }
  const handAt = o.hand === 'none' ? g.hand : c5v_tinyHandC(t, g, s, o);
  return { ...g, handAt };
}
function c5v_fingerC(x0, y0, x1, y1, s, skin) {
  const ol = shade(skin, 0.55), a = Math.atan2(y1 - y0, x1 - x0), r = 17 * s, bx = x0 + Math.cos(a) * r * 0.5, by = y0 + Math.sin(a) * r * 0.5;
  line(bx, by, x1, y1, 11 * s, ol); line(bx, by, x1, y1, 7.6 * s, skin);
  for (let j = 0; j < 3; j++) { const an = a + 0.75 + j * 0.42; ell(x0 + Math.cos(an) * r * 0.86, y0 + Math.sin(an) * r * 0.86, 6.4 * s, 4.4 * s, an); X.fillStyle = skin; X.fill(); X.lineWidth = 2.4 * s; X.strokeStyle = ol; X.stroke(); }
  ell(x0 + Math.cos(a - 1.0) * r * 0.9, y0 + Math.sin(a - 1.0) * r * 0.9, 7.6 * s, 4.2 * s, a - 0.5); X.fillStyle = skin; X.fill(); X.lineWidth = 2.4 * s; X.strokeStyle = ol; X.stroke();
}
function c5v_gDecoC(t, o, g, f) {
  const tt = twos(t), s = o.s, [hx, hy] = g.head, R = g.R, tl = (o.tilt || 0) * f, dim = o.dim || 0, tone = c => mixHex(c, '#0b0b14', dim);
  X.save(); X.strokeStyle = tone('#6a9a3a'); X.lineWidth = 3.2 * s; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < 17; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 16) + tl, r0 = R * 0.94, bx = hx + Math.cos(a) * r0, by = hy + Math.sin(a) * r0, len = R * (0.26 + 0.22 * rnd(i * 3 + 1)), sw = Math.sin(tt * 2.2 + i * 0.9) * 0.22;
    X.moveTo(bx, by); X.quadraticCurveTo(bx + Math.cos(a) * len * 0.55, by + Math.sin(a) * len * 0.55, bx + Math.cos(a + sw) * len, by + Math.sin(a + sw) * len); }
  X.stroke(); X.restore();
  const fl = [['#f4efe0', -1.02, 0.35], ['#f2d25a', -1.06, 0.85], ['#e8a0b4', 1.02, 0.45], ['#f4efe0', 1.05, 0.95], ['#f2d25a', -0.6, -0.72], ['#e8a0b4', 0.55, -0.78]];
  for (const [c, kx, ky] of fl) { const px = hx + kx * R, py = hy + ky * R, sw = Math.sin(tt * 1.6 + kx * 3) * 1.5 * s;
    for (let p = 0; p < 5; p++) { const an = p * 1.2566; circ(px + sw + Math.cos(an) * 4.5 * s, py + Math.sin(an) * 4.5 * s, 3.4 * s); X.fillStyle = tone(c); X.fill(); }
    circ(px + sw, py, 2.6 * s); X.fillStyle = tone('#d8a030'); X.fill(); }
  const drop = C5V_DROP[o.pose || 'stand'] * s, sh = o.y - 290 * s + drop;
  for (let i = 0; i < 7; i++) { const mx = o.x + (rnd(i * 4.7 + 2) - 0.5) * 90 * s, my = sh + 40 * s + rnd(i * 3.3) * 100 * s; ell(mx, my, (9 + 7 * rnd(i)) * s, (5 + 3 * rnd(i * 2)) * s, rnd(i) * 3); X.fillStyle = tone(i % 2 ? '#4a5a28' : '#6a7a3c'); X.fill(); }
}
function c5v_gaiaFigC(o) {
  const s = o.s, f = o.flip ? -1 : 1, drop = C5V_DROP[o.pose || 'stand'] * s, hipY = o.y - 150 * s + drop, piv = [o.x, hipY - 10 * s], b = (o.bow || 0) * f;
  const toLocal = p => { const [rx, ry] = c5v_rot(p[0] - piv[0], p[1] - piv[1], -b); return [piv[0] + rx, piv[1] + ry]; };
  const toWorld = p => { const [rx, ry] = c5v_rot(p[0] - piv[0], p[1] - piv[1], b); return [piv[0] + rx, piv[1] + ry]; };
  const armOf = (side, tgt, pose) => { if (!tgt) return pose || 'rest'; const q = toLocal(tgt); return c5v_arm(o.x, o.y, s, side, q[0], q[1], drop); };
  const base = { ...o, L: armOf(-1, o.Lt, o.L), R: armOf(1, o.Rt, o.R) };
  if (Math.abs(b) < 1e-3) { const g = GAIA_BODY(base); c5v_gDecoC(o.t, base, g, f); return g; }
  X.save(); X.beginPath(); X.rect(-4000, piv[1], 12000, 6000); X.clip(); GAIA_BODY({ ...base, L: [0, -1], R: [0, -1] }); X.restore();
  ell(piv[0], piv[1], 66 * s * 1.25, 30 * s); X.fillStyle = mixHex(C5V_GROBE, '#0b0b14', o.dim || 0); X.fill();
  X.save(); X.translate(piv[0], piv[1]); X.rotate(b); X.translate(-piv[0], -piv[1]); X.beginPath(); X.rect(-4000, -6000, 12000, 6000 + piv[1] + 6 * s); X.clip();
  const g = GAIA_BODY(base); c5v_gDecoC(o.t, base, g, f); X.restore();
  return { ...g, head: toWorld(g.head), hands: g.hands.map(toWorld), mouth: toWorld(g.mouth) };
}
const c5v_babyGeo = (...a) => (typeof c5c_babyGeo === 'function' ? c5c_babyGeo : c5v_babyGeoC)(...a);
const c5v_baby = (...a) => (typeof c5c_baby === 'function' ? c5c_baby : c5v_babyC)(...a);
const c5v_tinyHand = (...a) => (typeof c5c_tinyHand === 'function' ? c5c_tinyHand : c5v_tinyHandC)(...a);
const c5v_finger = (...a) => (typeof c5c_finger === 'function' ? c5c_finger : c5v_fingerC)(...a);
const c5v_gaiaFig = o => (typeof c5c_gaiaFig === 'function' ? c5c_gaiaFig : c5v_gaiaFigC)(o);

// --- baby Zeus at t: his face and hands through the scene ---
function c5v_bState(t) {
  const T = c5v_T();
  if (t < T.v_nym) return { eyes: t >= T.bSleep ? 'sleep' : 'open', mouth: (t > T.bCoo && t < T.bCoo + 0.45) || (t > T.bYawn && t < T.bSleep) ? 'coo' : 'calm', cry: 0 };
  if (t < T.squeeze) { const drinking = t > T.flow && t < T.drink + 0.5; return { eyes: t > T.drink ? 'sleep' : 'open', mouth: drinking || (t > T.coo && t < T.coo + 0.35) ? 'coo' : 'calm', cry: 0 }; }
  if (t < T.push) return { eyes: 'squeeze', mouth: 'coo', cry: 0.3 };
  return { eyes: 'squeeze', mouth: 'cry', cry: t < T.wail ? 0.7 : 1 };
}
// the wail on his face: upset brows, red cheeks, tears flying off both sides, lines round his head
function c5v_wail(t, g, s, k) {
  if (k <= 0) return; const tt = twos(t), [hx, hy] = g.head, R = g.R, ey = hy - 1 * s;
  for (const j of [-1, 1]) { circ(hx + j * 10 * s, hy + 6 * s, 4.6 * s); X.fillStyle = `rgba(230,96,96,${0.5 * k})`; X.fill();
    const ex = hx + j * 6.5 * s; line(ex - j * 4 * s, ey - 8 * s, ex + j * 4 * s, ey - 5.5 * s, 2 * s, DARK); }
  if (k < 0.9) return;
  for (const j of [-1, 1]) { const ph = (tt * 1.7 + (j > 0 ? 0.5 : 0)) % 1; ell(hx + j * (9 + ph * 22) * s, hy + (-1 - ph * 12 + ph * ph * 30) * s, 2.2 * s, 3.4 * s); X.fillStyle = '#9fd0f0'; X.fill(); }
  for (let j = 0; j < 3; j++) { const a = -2.2 + j * 0.5, r0 = R * 1.5 + ((tt * 30) % 6) * s; line(hx + Math.cos(a) * r0, hy + Math.sin(a) * r0, hx + Math.cos(a) * (r0 + 9 * s), hy + Math.sin(a) * (r0 + 9 * s), 2 * s, 'rgba(250,240,220,.9)'); }
}

// --- Gaia (Hesiod's version, cave_in only): as c5_crete left her (left of him, facing right, bowed, her right forefinger in his
//     fist, her left hand on her knee, smiling), now kneeling behind the bed rock so the stone hides her knees ---
function c5v_gaia(t) {
  const T = c5v_T(), G = C5V_G, s = G.s, drop = 62 * s, tt = twos(t), geo = c5v_babyGeo(C5V_B.x, C5V_B.y, C5V_BS, C5V_B.a);
  const hipY = G.y - 150 * s + drop, knee = [G.x + 92 * s, hipY - 50 * s], fingerHand = [geo.chest[0] - 30, geo.chest[1] - 26];
  const fingerOn = 1 - ease((t - T.gRel) / 0.25), back = ease((t - T.gRel - 0.12) / 0.4);
  const eyes = t > T.gSink0 ? 'closed' : t > T.gBlink && t < T.gBlink + 0.35 ? 'half' : 'open';
  return { s, geo, fingerOn, Rt: c5v_lp(fingerHand, [knee[0] + 8, knee[1] - 4], back), Lt: [knee[0] - 30, knee[1] + 6], bow: 0.5 + 0.012 * Math.sin(tt * 2.2),
    sink: easeIn((t - T.gSink0) / (T.gSink1 - T.gSink0)) * 620, eyes, tilt: t > T.gBlink && t < T.gSink0 ? 0.18 : 0.12 };
}
function c5v_gaiaDraw(t, k) {
  const G = C5V_G; if (k.sink > 600) return null;
  X.save(); X.beginPath(); X.rect(-4000, -4000, 12000, 4000 + GROUND + 6); X.clip(); X.translate(0, k.sink);
  c5v_glowAt(G.x - 40, G.y - 330, 360, 0.16, '255,170,90');                                                   // the fire's light on her back
  const fig = c5v_gaiaFig({ t, x: G.x, y: G.y, s: k.s, pose: 'kneel', flip: false, bow: k.bow, Lt: k.Lt, Rt: k.Rt, eyes: k.eyes, mouth: 'smile', lookUp: -0.5, look: 0.3, tilt: k.tilt, dim: 0.1 });
  X.restore();
  return { head: [fig.head[0], fig.head[1] + k.sink], hands: fig.hands.map(h => [h[0], h[1] + k.sink]) };
}
function c5v_sinkGrass(t) {                                         // grass and two flowers spring up behind the bed where she knelt (the bed hides their roots)
  const T = c5v_T(), g = Math.min(1.15, spring(t - T.gSink1 + 0.25)), tt = twos(t); if (g <= 0) return;
  X.save(); X.lineCap = 'round';
  for (let i = 0; i < 15; i++) { const x = 790 + i * 9 + rnd(i * 2.3) * 6, h = (30 + rnd(i * 5.7) * 26) * g, sw = Math.sin(tt * 2 + i) * 2; X.beginPath(); X.moveTo(x, GROUND); X.quadraticCurveTo(x + sw, GROUND - h * 0.6, x + sw * 2 + (rnd(i) - 0.5) * 8, GROUND - h); X.lineWidth = 3.4; X.strokeStyle = i % 2 ? '#5a8a32' : '#6a9a3a'; X.stroke(); }
  for (const [x, c, h] of [[812, "#f2d25a", 50], [880, "#e8a0b4", 56]]) { line(x, GROUND, x, GROUND - h * g, 2.4, '#4a7a2a'); for (let p = 0; p < 5; p++) { const an = p * 1.2566; circ(x + Math.cos(an) * 4 * g, GROUND - h * g + Math.sin(an) * 4 * g, 3 * g); X.fillStyle = c; X.fill(); } circ(x, GROUND - h * g, 2.2 * g); X.fillStyle = '#d8a030'; X.fill(); }
  X.restore();
}
function c5v_sinkDust(t) {                                           // dust and pebbles jumping up from behind the bed as she sinks
  const T = c5v_T(), d = t - T.gSink0; if (d <= 0 || d >= 1.4) return; const top = CAVE_BED.top;
  for (let i = 0; i < 9; i++) { const ph = clamp((d - i * 0.03) / 0.9); if (ph <= 0 || ph >= 1) continue; const x = 720 + i * 26 + rnd(i * 3.1) * 12;
    circ(x + Math.sin(i) * 12 * ph, top - 2 - ph * 46, 8 + ph * 24); X.fillStyle = `rgba(122,104,84,${0.5 * (1 - ph)})`; X.fill(); }
  for (let i = 0; i < 6; i++) { const ph = clamp((d - 0.04 - i * 0.07) / 0.34); if (ph <= 0 || ph >= 1) continue; circ(740 + i * 34 + ph * 12 * (i % 2 ? 1 : -1), top - Math.sin(ph * Math.PI) * 30, 3.6); X.fillStyle = '#6a5a48'; X.fill(); }
}

// --- the jar of milk (nymph 1's): where it is, its tip (radians), milk in it ---
function c5v_jarAt(t) {
  const T = c5v_T(), lap = [1014, 850], up = [1004, 818];
  const lift = ease((t - T.lift) / 0.35), tip = ease((t - T.pour0) / 0.3), push = ease((t - T.push) / 0.2), back = ease((t - T.patient) / 0.45);
  let c = c5v_lp(lap, up, lift), a = -0.25 * lift - 1.75 * tip;
  if (t > T.push) { const wob = Math.sin(clamp((t - T.push) / 0.5) * Math.PI * 3) * 0.12 * (1 - clamp((t - T.push) / 0.5)); c = [c[0] + 24 * push, c[1] - 8 * push]; a = lerp(a, -0.1, push) + wob; }
  if (t > T.patient) { c = c5v_lp(c, lap, back); a = lerp(a, 0, back); }
  return { c, a, pour: t > T.flow && t < T.push ? 1 : 0, spill: t > T.push && t < T.push + 0.5 ? (t - T.push) / 0.5 : -1 };
}
function c5v_jarDraw(j) {
  const [cx, cy] = j.c, js = C5V_JS;
  X.save(); X.translate(cx, cy); X.rotate(j.a); X.scale(js, js); X.lineJoin = 'round';
  for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * 26, -40); X.quadraticCurveTo(k * 58, -50, k * 46, -8); X.lineWidth = 9; X.strokeStyle = '#5a2e1a'; X.stroke(); X.lineWidth = 4.5; X.strokeStyle = '#b8643a'; X.stroke(); }   // two handles
  P([[-30, -50], [30, -50], [24, -36], [50, 0], [40, 50], [-40, 50], [-50, 0], [-24, -36]]); X.fillStyle = '#b8643a'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#5a2e1a'; X.stroke();
  line(-46, 6, 46, 6, 7, '#ecdcb4'); line(-42, 20, 42, 20, 4, '#5a2e1a');                                    // a painted band
  ell(0, -50, 30, 8); X.fillStyle = '#f4f0e4'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#5a2e1a'; X.stroke();   // milk at the mouth
  X.restore();
  return [cx + Math.sin(j.a) * 52 * js, cy - Math.cos(j.a) * 52 * js];
}
function c5v_milk(t, j, m, bg) {                                    // the stream into his mouth; drops flying when he shoves it
  const tt = twos(t);
  if (j.pour) { const mx = bg.head[0] + 1, my = bg.head[1] + 8 * C5V_BS; X.save(); X.lineCap = 'round'; X.beginPath(); X.moveTo(m[0], m[1]); X.quadraticCurveTo(m[0] - 4, (m[1] + my) / 2 - 2, mx, my);
    X.lineWidth = 4.4; X.strokeStyle = '#c8c0b0'; X.stroke(); X.lineWidth = 3; X.strokeStyle = '#fbf8f0'; X.stroke(); X.restore();
    for (let i = 0; i < 2; i++) { const ph = (tt * 2.4 + i * 0.5) % 1; circ(lerp(m[0], mx, ph) + 2, lerp(m[1], my, ph), 1.6); X.fillStyle = '#ffffff'; X.fill(); } }
  if (j.spill >= 0) for (let i = 0; i < 4; i++) { const u = clamp(j.spill * 1.4 - i * 0.08); if (u <= 0 || u >= 1) continue;
    circ(m[0] + (8 + i * 6) * u, m[1] - 18 * u + 46 * u * u, 2.4); X.fillStyle = `rgba(251,248,240,${1 - u * 0.5})`; X.fill(); }
}

// --- the nymphs: face, look and hands through the scene ---
function c5v_n1(t) {                                                // nymph 1 (lilac), at the head end facing left: the jar
  const T = c5v_T(), tt = twos(t), j = c5v_jarAt(t), [cx, cy] = j.c;
  const o = { eyes: 'open', mouth: 'smile', brow: 0, lookUp: -0.55, look: 0, tilt: 0.06, hop: 0, Lt: [cx - 2, cy + 18], Rt: [cx + 20, cy + 2] };
  if (t > T.lift) o.lookUp = -0.5;
  if (t > T.pour0) { o.eyes = 'half'; o.lookUp = -0.6; o.tilt = 0.14; }                                          // tender, watching him drink
  if (t > T.look) { o.eyes = 'open'; o.lookUp = 0.05; o.tilt = 0.1; }                                           // a warm look across at nymph 2
  if (t > T.squeeze) { o.eyes = 'open'; o.mouth = 'flat'; o.brow = -0.6; o.lookUp = -0.55; o.tilt = 0.04; }    // worried
  if (t > T.push) { o.eyes = 'big'; o.mouth = 'O'; o.brow = -0.9; o.tilt = -0.16; o.hop = Math.sin(clamp((t - T.push) / 0.25) * Math.PI) * 6; }   // startled as he shoves it
  if (t > T.patient) { o.eyes = 'half'; o.mouth = 'flat'; o.brow = -0.35; o.lookUp = 0.05; o.tilt = 0.08; o.hop = 0; }   // a patient look at nymph 2
  if (t > T.v_gu) { o.eyes = 'half'; o.mouth = 'smile'; o.brow = 0; o.lookUp = -0.6; o.tilt = 0.12; }           // soothing him
  if (t > T.patient + 0.3) o.Lt = [938, 838 + Math.abs(Math.sin(tt * 6)) * 5];                                  // patting his chest, the jar back in her lap
  if (t > T.armed && t < T.kept) { o.eyes = 'open'; o.lookUp = 0.05; o.tilt = 0.06; }                           // a glance at nymph 2: the guards?
  if (t > T.v_cl) { o.eyes = 'half'; o.mouth = 'smile'; o.lookUp = -0.55; o.tilt = 0.1; }
  if (t > T.hits[0] && t < T.hits[0] + 0.3) { o.eyes = 'closed'; o.mouth = 'frown'; o.brow = -0.8; o.hop = Math.sin((t - T.hits[0]) / 0.3 * Math.PI) * 7; }   // flinches at the first blow
  if (t > T.reframe) { o.eyes = 'open'; o.mouth = 'smile'; o.lookUp = 0.1; o.tilt = 0.06; }                     // smiles across at nymph 2 laughing
  if (t > T.pull) { o.eyes = 'closed'; o.mouth = 'smile'; o.tilt = 0.1 + 0.08 * Math.sin(tt * 7.85); }          // amused, rocking her head to the beat
  return o;
}
function c5v_n2(t) {                                                // nymph 2 (green), behind the bed facing right: strokes his hair
  const T = c5v_T(), tt = twos(t), bg = c5v_babyGeo(C5V_B.x, C5V_B.y, C5V_BS, C5V_B.a);
  const hair = [bg.head[0] - 3 + Math.sin(tt * 5.2) * 5, bg.head[1] - 16];
  const o = { eyes: 'open', mouth: 'smile', brow: 0, lookUp: -0.45, look: 0, tilt: 0.06, Lt: [897, 851], Rt: [951, 851], onBed: [true, true] };
  if (t > T.nymphs - 0.1) { o.eyes = 'half'; o.tilt = 0.16; }                                                    // a fond tilt on "nymphs"
  if (t > T.fed) { o.eyes = 'open'; o.lookUp = -0.5; o.tilt = 0.1; }                                             // watching him drink
  if (t > T.stroke) { o.eyes = 'half'; o.tilt = 0.14; o.Rt = hair; }                                            // strokes his hair on "on milk"
  if (t > T.look) { o.eyes = 'open'; o.lookUp = -0.15; o.tilt = 0.08; }                                         // the warm look across
  if (t > T.squeeze) { o.mouth = 'flat'; o.brow = 0.6; o.lookUp = -0.5; o.Rt = [hair[0], hair[1] - 4]; }        // worried, her hand still
  if (t > T.push) { o.eyes = 'big'; o.mouth = 'flat'; o.tilt = -0.08; }
  if (t > T.patient) { o.eyes = 'half'; o.mouth = 'smile'; o.brow = 0.3; o.lookUp = -0.15; o.tilt = 0.1; o.Rt = [906, 852]; }   // the patient look; her hand back on the straw while the other pats him
  if (t > T.to + 0.1) { o.eyes = 'open'; o.mouth = 'flat'; o.brow = 0.2; o.lookUp = 0.35; o.tilt = 0; }        // the guards turn
  if (t > T.raise) { o.eyes = 'big'; o.mouth = 'O'; o.brow = 0.6; }                                              // shields up: what are they doing?
  if (t > T.armed) { o.eyes = 'open'; o.mouth = 'flat'; o.brow = 0.4; o.lookUp = 0.3; }
  if (t > T.nod) { o.mouth = 'smile'; o.brow = 0; o.tilt = 0.06 + (t < T.nod + 0.4 ? Math.sin((t - T.nod) / 0.4 * Math.PI) * 0.14 : 0); }   // she understands: a small nod
  if (t > T.wind) { o.eyes = 'open'; o.mouth = 'flat'; o.brow = 0.5; o.lookUp = 0.3; }                          // uh-oh
  if (t > T.wince) { o.eyes = 'closed'; o.mouth = 'frown'; o.brow = 0.9; o.tilt = -0.1; o.Lt = 'face'; o.Rt = 'face'; o.onBed = [false, false]; }   // wince: hands over her ears
  if (t > T.amused) { o.eyes = 'closed'; o.mouth = 'flat'; o.laugh = 1; o.brow = 0; o.lookUp = 0.25; o.tilt = 0.06 + 0.1 * Math.abs(Math.sin(tt * 7.85)); o.Lt = [897, 851]; o.Rt = 'face'; o.onBed = [true, false]; }   // laughing, a hand at her mouth
  return o;
}
function c5v_hair(g, s, tl) {                                       // her hair rim painted as hair (the grey rim read as a cap), as c5_plea
  const R = g.R, hc = '#5a3a2a'; X.save(); X.translate(g.head[0], g.head[1]); X.rotate(tl); X.lineCap = 'butt';
  X.lineWidth = 7 * s; X.strokeStyle = hc; X.beginPath(); X.arc(0, 0, R, 2.39, 0.75 + Math.PI * 2); X.stroke();
  X.lineWidth = 2.6 * s; X.strokeStyle = shade(hc, 0.62); X.beginPath(); X.arc(0, 0, R + 3.6 * s, 2.39 + 0.12, 0.75 + Math.PI * 2 - 0.12); X.stroke(); X.restore();
}
function c5v_laugh(t, g, s, f) {                                    // a laugh: an open D mouth with a tongue, pink cheeks, 'ha' marks bobbing by her head
  const [mx, my] = g.mouth, tt = twos(t), op = 0.75 + 0.25 * Math.abs(Math.sin(tt * 15.7));
  X.save(); X.beginPath(); X.moveTo(mx - 13 * s, my - 1 * s); X.lineTo(mx + 13 * s, my - 1 * s); X.ellipse(mx, my - 1 * s, 13 * s, 13 * s * op, 0, 0, Math.PI); X.closePath();
  X.fillStyle = '#5a1e1e'; X.fill(); X.clip(); ell(mx, my + 11 * s * op, 8 * s, 5 * s); X.fillStyle = '#d86a6a'; X.fill(); X.restore();
  X.beginPath(); X.moveTo(mx - 13 * s, my - 1 * s); X.lineTo(mx + 13 * s, my - 1 * s); X.ellipse(mx, my - 1 * s, 13 * s, 13 * s * op, 0, 0, Math.PI); X.lineWidth = 3.4 * s; X.strokeStyle = DARK; X.stroke();
  for (const k of [-1, 1]) { circ(mx + k * 26 * s, my - 10 * s, 7 * s); X.fillStyle = 'rgba(236,128,120,.4)'; X.fill(); }
  const R = g.R, [hx, hy0] = g.head, hy = hy0 - Math.abs(Math.sin(tt * 7.85)) * 4 * s, base = f > 0 ? Math.PI + 0.45 : -0.45;   // little lines round the back of her head
  for (let j = 0; j < 3; j++) { const a = base + (j - 1) * 0.42 * f; line(hx + Math.cos(a) * R * 1.22, hy + Math.sin(a) * R * 1.22, hx + Math.cos(a) * R * 1.55, hy + Math.sin(a) * R * 1.55, 3.4 * s, 'rgba(255,244,220,.9)'); }
}
function c5v_nymph(t, i) {
  const o = i === 1 ? c5v_n1(t) : c5v_n2(t), P0 = i === 1 ? C5V_N1 : C5V_N2, s = C5V_NS, f = i === 1 ? -1 : 1, drop = 62 * s, y = P0.y - (o.hop || 0);
  const arm = (side, tg) => (Array.isArray(tg) ? c5v_arm(P0.x, y, s, side, tg[0], tg[1], drop) : tg);
  const g = NYMPH(i === 1 ? 1 : 0, { t, x: P0.x, y, s, flip: f < 0, pose: 'kneel', L: arm(-1, o.Lt), R: arm(1, o.Rt), look: o.look, lookUp: o.lookUp, tilt: o.tilt,
    eyes: o.eyes, mouth: o.mouth, brow: o.brow });
  c5v_hair(g, s, o.tilt * f);
  if (o.laugh) c5v_laugh(t, g, s, f);
  c5v_glowAt(g.head[0] - 24, g.head[1] + 6, 64, 0.13, '255,180,100');                                         // firelight on her face
  return { g, o };
}

// --- the guards (Apollodorus's armed Curetes): bronze helmets with crests, big round shields, spears ---
function c5v_beatPh(t, list, pre, post) { let ph = 0; for (const h of list) { const d = t - h; if (d > -pre && d <= 0) ph = Math.max(ph, easeIn((d + pre) / pre)); else if (d > 0 && d < post) ph = Math.max(ph, 1 - ease(d / post)); } return ph; }
function c5v_gState(t, i) {
  const T = c5v_T(), s = C5V_GS, mu = ease((t - T.march0 - i * 0.05) / (T.march1 - T.march0));
  let flip = t >= T.turn[i], tf = T.turn[i];                         // facing the night at first (right); turned to the crib (left)
  if (i === 0 && t >= T.face) { flip = false; tf = T.face; }          // the first turns round to face the second
  if (i === 2 && t >= T.g2turn) { flip = false; tf = T.g2turn; }      // the third turns back to watch the mouth
  const dt = t - tf, turnHop = dt >= 0 && dt < 0.16 ? Math.sin(dt / 0.16 * Math.PI) * 12 * s : 0;
  let stamp = 0; for (const st of T.stamps) { const d = t - st; if (d > -0.2 && d <= 0) stamp = Math.max(stamp, Math.sin((d + 0.2) / 0.2 * Math.PI)); }
  const nt = T.nod + i * 0.05, nod = t > nt && t < nt + 0.42 ? Math.sin((t - nt) / 0.42 * Math.PI) * 0.3 : 0;
  const eye = (i < 2 && t > T.face && t < T.nod + 0.5) ? 'open' : 'half';
  return { x: lerp(C5V_GX0[i], C5V_GX1[i], mu), y: C5V_GY[i], flip, walk: mu > 0.02 && mu < 0.98 ? 2.6 : 0, hop: turnHop + stamp * 22 * s,
    raise: ease((t - T.raise - i * 0.04) / 0.25), ready: ease((t - T.wind - i * 0.03) / 0.25), ph: t > T.wind ? c5v_beatPh(t, T.beats, 0.24, 0.3) : 0, nod, eyes: eye };
}
function c5v_shield(cx, cy, r, i) {
  const g = X.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r); g.addColorStop(0, '#e6c070'); g.addColorStop(1, '#9a7034');
  circ(cx, cy, r); X.fillStyle = g; X.fill(); X.lineWidth = Math.max(2, r * 0.13); X.strokeStyle = '#4a3418'; X.stroke();
  circ(cx, cy, r * 0.8); X.lineWidth = Math.max(1, r * 0.05); X.strokeStyle = '#7a5a2a'; X.stroke();
  X.save(); X.translate(cx, cy); X.fillStyle = '#4a3418'; X.strokeStyle = '#4a3418'; X.lineWidth = Math.max(1.2, r * 0.09); X.lineCap = 'round';
  if (i === 0) { X.beginPath(); for (let a = 0; a < 4 * Math.PI; a += 0.2) { const q = r * 0.05 + a * r * 0.042; X.lineTo(Math.cos(a) * q, Math.sin(a) * q); } X.stroke(); }   // a spiral
  else if (i === 1) { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; X.beginPath(); X.moveTo(Math.cos(a) * r * 0.18, Math.sin(a) * r * 0.18); X.lineTo(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56); X.stroke(); } circ(0, 0, r * 0.14); X.fill(); }   // a sun
  else { X.beginPath(); X.arc(0, r * 0.1, r * 0.44, Math.PI * 1.08, Math.PI * 1.92); X.stroke(); circ(0, r * 0.18, r * 0.17); X.fill(); }   // a bull's horns
  X.restore();
  X.beginPath(); X.arc(cx, cy, r * 0.8, Math.PI * 1.08, Math.PI * 1.42); X.lineWidth = Math.max(1.5, r * 0.08); X.strokeStyle = 'rgba(255,240,200,.75)'; X.stroke();   // a shine
}
function c5v_helmet(g, s, f, i, nod) {                              // a horsehair crest on a bronze holder, and a shine on the bowl
  const [hx, hy] = g.head, R = g.R, col = C5V_CREST[i];
  X.save(); X.translate(hx, hy); X.rotate(nod * f); X.scale(f, 1); X.lineJoin = 'round';
  P([[-R * 0.1, -R * 0.96], [R * 0.1, -R * 0.96], [R * 0.08, -R * 1.18], [-R * 0.08, -R * 1.18]]); X.fillStyle = '#8a6a32'; X.fill();
  X.beginPath(); X.moveTo(R * 0.6, -R * 1.02); X.quadraticCurveTo(R * 0.1, -R * 2.05, -R * 0.78, -R * 1.28); X.quadraticCurveTo(-R * 1.3, -R * 0.95, -R * 1.22, -R * 0.15);
  X.quadraticCurveTo(-R * 0.98, -R * 0.85, -R * 0.42, -R * 1.1); X.quadraticCurveTo(0, -R * 1.22, R * 0.6, -R * 1.02); X.closePath();
  X.fillStyle = col; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#1e1a18'; X.stroke();
  for (let k = 0; k < 5; k++) { const u = (k + 0.5) / 5; X.beginPath(); X.moveTo(R * (0.45 - u * 1.3), -R * (1.18 + Math.sin(u * Math.PI) * 0.3)); X.lineTo(R * (0.3 - u * 1.3), -R * (1.06 + Math.sin(u * Math.PI) * 0.16)); X.lineWidth = 1.8 * s; X.strokeStyle = shade(col === '#26242a' ? '#6a6670' : col, 0.75); X.stroke(); }
  X.beginPath(); X.arc(0, 0, R * 0.97, -Math.PI * 0.86, -Math.PI * 0.56); X.lineWidth = 4 * s; X.strokeStyle = 'rgba(255,236,180,.7)'; X.stroke();
  X.restore();
}
function c5v_guard(t, i) {
  const st = c5v_gState(t, i), s = C5V_GS, f = st.flip ? -1 : 1, x = st.x, y = st.y - st.hop, shY = y - 290 * s + 12 * s;
  const sh = c5v_lp([x + f * 38 * s, shY + 125 * s], [x + f * 58 * s, shY + 72 * s], st.raise);      // the shield hand: low at his side -> up before his chest
  const rest = [x - f * 62 * s, shY + 70 * s], wind = [x - f * 55 * s, shY - 55 * s], strike = [x + f * 12 * s, shY + 15 * s];
  const sp = c5v_lp(c5v_lp(rest, wind, st.ready), strike, st.ph), th = lerp(lerp(0, -0.45, st.ready), 2.15, st.ph) * f;
  const arm = (side, p) => [side * (p[0] - (x + side * 58 * s)) / (150 * s), (p[1] - shY) / (150 * s)];
  const front = arm(f, sh), back = arm(-f, sp);
  const g = GUARD(i, { t, x, y, s, flip: st.flip, walk: st.walk, L: f > 0 ? back : front, R: f > 0 ? front : back, mouth: 'flat', brow: -f * 0.8, eyes: st.eyes, tilt: st.nod });
  c5v_helmet(g, s, f, i, st.nod);
  const hs = g.hands[f > 0 ? 1 : 0], hp = g.hands[f > 0 ? 0 : 1], r = 95 * s;
  c5v_shield(hs[0] + f * 6 * s, hs[1], r, i);                                                                 // held by the grip behind it (the arm hidden)
  const dir = [Math.sin(th), -Math.cos(th)], bk = lerp(y - hp[1], 110 * s, st.ready), fw = lerp(480 * s - (y - hp[1]), 190 * s, st.ready);
  const b0 = [hp[0] - dir[0] * bk, hp[1] - dir[1] * bk], tip = [hp[0] + dir[0] * fw, hp[1] + dir[1] * fw];
  line(b0[0], b0[1], tip[0], tip[1], 10 * s, '#3a2814'); line(b0[0], b0[1], tip[0], tip[1], 6.5 * s, '#8a6438');   // the ash shaft
  X.save(); X.translate(tip[0], tip[1]); X.rotate(th); P([[-10 * s, 4 * s], [0, -44 * s], [10 * s, 4 * s], [0, 12 * s]]); X.fillStyle = '#d0a050'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#5a4422'; X.stroke(); X.restore();   // the bronze head
  c5v_handDot(hp[0], hp[1], s, '#c89a74');
  if (st.ph > 0.97) { const cx = hp[0] + dir[0] * 36 * s * 1.8, cy = hp[1] + dir[1] * 36 * s * 1.8; X.save(); X.lineCap = 'round';   // the ring of bronze: a white star where shaft meets shield
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2, r0 = (k % 2 ? 10 : 16) * s, r1 = (k % 2 ? 30 : 52) * s; line(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, 4.5 * s, '#fff6d8'); }
    circ(cx, cy, 9 * s); X.fillStyle = '#fffbe8'; X.fill(); X.restore(); }
  return { g, st, f };
}
function c5v_stampDust(t, gx, gy) {                                 // dust jumping off the floor at each stamp
  const T = c5v_T();
  for (const st of T.stamps) { const d = t - st; if (d < 0 || d > 0.5) continue; const u = d / 0.5;
    for (const k of [-1, 1]) for (let j = 0; j < 3; j++) { circ(gx + k * (16 + j * 10 + u * 22), gy - 4 - u * 18 - j * 4, 6 + u * 16); X.fillStyle = `rgba(150,128,100,${0.5 * (1 - u)})`; X.fill(); }
    for (let j = 0; j < 4; j++) { const v = clamp(d / 0.32); if (v >= 1) continue; circ(gx + (j - 1.5) * 18 + (j - 1.5) * 10 * v, gy - Math.sin(v * Math.PI) * (16 + j * 5), 2.6); X.fillStyle = '#7a6a54'; X.fill(); } }
}

// ---------- the whole cave at t (every inside view draws this same world) ----------
function c5v_inside(t) {
  const T = c5v_T(), hes = t < T.v_nym, r = {}, bgeo = c5v_babyGeo(C5V_B.x, C5V_B.y, C5V_BS, C5V_B.a);
  PLACES.crete_cave(t, { bed: 1, roots: 1, furnish: 1, pines: 1, bats: { stir: hes ? 1e9 : T.hits[0], fly: hes ? 1e9 : T.batsFly },
    under: () => { if (hes) { r.gk = c5v_gaia(t); r.g = c5v_gaiaDraw(t, r.gk); c5v_sinkGrass(t); } else r.n2 = c5v_nymph(t, 0); },
    back: () => { if (hes) c5v_sinkDust(t); },
    cast: () => {
      const b = c5v_bState(t), B = C5V_B;
      if (hes) {                                                                                             // Hesiod: Gaia's fingertip in his fist, then she sinks
        const k = r.gk, gd = r.g;
        const sk = mixHex(C5V_GSKIN, '#0b0b14', 0.1), fh = gd ? gd.hands[1] : null, on = gd && k.fingerOn > 0, tip = on ? c5v_lp(fh, k.geo.chest, k.fingerOn) : null;
        const reach = !on && fh && t < T.bSleep - 0.2 ? 0.9 * (1 - ease((t - T.gRel - 0.4) / 0.5)) : 0;
        const bg = c5v_baby(t, B.x, B.y, C5V_BS, B.a, { eyes: b.eyes, mouth: b.mouth, hand: on ? 'none' : 'open', reachTo: fh || undefined, reach });
        if (on) { c5v_finger(fh[0], fh[1], tip[0], tip[1], C5V_G.s, sk); c5v_tinyHand(t, bg, C5V_BS, { hand: 'fist', reachTo: c5v_lp(fh, tip, 0.8), reach: 1 }); }
        c5v_glowAt(bg.head[0], bg.head[1], 46, 0.18, '255,200,130'); r.b = bg; return;
      }
      const j = c5v_jarAt(t), pushing = t > T.push - 0.06 && t < T.push + 0.3, wail = b.cry >= 1;
      const wave = [bgeo.hand[0] + Math.sin(twos(t) * 9) * 14, bgeo.hand[1] - 16];
      const reachJar = t > T.lift && t < T.drink ? [j.c[0] - 14, j.c[1] + 6] : null;
      const bg = c5v_baby(t, B.x, B.y, C5V_BS, B.a, { eyes: b.eyes, mouth: b.mouth, hand: pushing ? 'none' : wail ? 'fist' : 'open',
        reachTo: wail ? wave : reachJar || undefined, reach: wail ? 1 : reachJar ? 0.7 : 0 });
      c5v_wail(t, bg, C5V_BS, b.cry); c5v_glowAt(bg.head[0], bg.head[1], 46, 0.16, '255,200,130'); r.b = bg;
      if (r.n2) { const [lh, rh] = r.n2.g.hands; if (r.n2.o.onBed[0]) c5v_handDot(lh[0], lh[1], C5V_NS, C5V_NSKIN); if (r.n2.o.onBed[1]) c5v_handDot(rh[0], rh[1], C5V_NS, C5V_NSKIN); }   // her hands on the straw / his hair
      r.gu = [0, 1, 2].map(i => c5v_guard(t, i));
      for (const gq of r.gu) c5v_stampDust(t, gq.st.x, gq.st.y);
      r.n1 = c5v_nymph(t, 1);
      const m = c5v_jarDraw(j); c5v_handDot(r.n1.g.hands[1][0], r.n1.g.hands[1][1], C5V_NS, C5V_NSKIN);
      if (t < T.patient + 0.3) c5v_handDot(r.n1.g.hands[0][0], r.n1.g.hands[0][1], C5V_NS, C5V_NSKIN);
      c5v_milk(t, j, m, bg); r.jar = j;
      if (pushing) c5v_tinyHand(t, bg, C5V_BS, { hand: 'fist', reachTo: [j.c[0] - 16, j.c[1] + 4], reach: 1 });   // his fist shoves the jar away
    } });
  return r;
}

// ---------- outside (Hesiod's Aegaeum pk 0 / Apollodorus's Dicte pk 1) ----------
function c5v_outCast(t, dic) {
  if (!dic) return;                                                  // Hesiod's mountain: nobody at the mouth
  const T = c5v_T(), c = CAVE_OUT, tt = twos(t);
  ell(c.x, c.y + 56, 165, 12); X.fillStyle = '#121a14'; X.fill();   // the ledge before the mouth
  if (t < T.v_gu) {                                                  // three guards at the mouth (spears up), the nymphs climbing with the jar
    for (const [k, gx, gy, fl] of [[0, 1334, 716, true], [1, 1420, 706, true], [2, 1506, 716, false]]) {
      const s = 0.12, f = fl ? -1 : 1, g = GUARD(k, { t, x: gx, y: gy, s, flip: fl, L: fl ? 'rest' : [0.25, 0.55], R: fl ? [0.25, 0.55] : 'rest', dim: 0.3, eyes: 'half' });
      const hp = g.hands[fl ? 1 : 0], hs = g.hands[fl ? 0 : 1]; line(hp[0], gy, hp[0], gy - 480 * s, 2.4, '#7a5a32'); P([[hp[0] - 2.2, gy - 476 * s], [hp[0], gy - 476 * s - 9], [hp[0] + 2.2, gy - 476 * s]]); X.fillStyle = '#d0a050'; X.fill();
      circ(hs[0] + f * 2, hs[1] - 4, 95 * s * 0.9); X.fillStyle = '#b8904a'; X.fill(); X.lineWidth = 1.6; X.strokeStyle = '#4a3418'; X.stroke(); }
    for (let i = 0; i < 2; i++) { const u = clamp((t - T.climb0 - i * 0.3) / (T.climb1 - T.climb0 - 0.3));   // they reach the mouth as the view cuts inside
      const [x, y, sc] = CAVE_PATH(0.55 + (0.45 - i * 0.06) * u); const g = NYMPH(1 - i, { t, x, y, s: sc * 0.92, flip: false, walk: u < 1 ? 2.4 : 0, L: 'rest', R: i === 0 ? [0.3, -0.55] : 'rest', dim: 0.2 });
      if (i === 0) { const h = g.hands[1]; X.save(); X.translate(h[0] + 2, h[1] - 2); X.scale(sc * 0.55, sc * 0.55); P([[-30, -50], [30, -50], [24, -36], [50, 0], [40, 50], [-40, 50], [-50, 0], [-24, -36]]); X.fillStyle = '#b8643a'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#5a2e1a'; X.stroke(); X.restore(); } }
    return;
  }
  for (let k = 0; k < 3; k++) { const x = 1396 + k * 24, hop = c5v_beatPh(t, T.stamps, 0.2, 0.05) * 3;   // inside, the dance goes on: tiny figures hopping in the light
    X.fillStyle = 'rgba(40,24,12,.85)'; circ(x, c.y + 4 - hop, 4.6); X.fill(); rr(x - 4, c.y + 8 - hop, 8, 16, 3); X.fill(); }
  for (const h of T.beats) { const d = t - h; if (d < 0 || d > 0.18) continue; const a = 1 - d / 0.18;                // sparks of bronze on every blow, unheard
    for (let k = 0; k < 3; k++) { const sx = c.x - 26 + k * 26 + rnd(h * 7 + k) * 8, sy = c.y + 4 + rnd(h * 3 + k) * 10, r = 7 * a + 2; X.save(); X.globalAlpha = a; line(sx - r, sy, sx + r, sy, 2, '#fff2c0'); line(sx, sy - r, sx, sy + r, 2, '#fff2c0'); X.restore(); } }
}
function c5v_outside(t, pk) { PLACES.crete_cave(t, { outside: 1, peak: pk, goats: pk > 0.5 ? 1 : 0, clouds: 1, othrys: 1, cast: () => c5v_outCast(t, pk > 0.5) }); }

// ---------- transitions inside the views (beats, not cuts) ----------
// out through the mouth: the inside picture shrinks into the cave mouth of the outside wide while the outside camera pulls back
function c5v_shrink(t, t0, t1, inF, inDraw, outKeys, outDraw) {
  const u = clamp((t - t0) / (t1 - t0)), e = ease(u);
  camPath(t, outKeys); outDraw(); const oc = { z: CAM.z, cx: CAM.cx, cy: CAM.cy };
  if (u >= 1) return;
  const z = CAM.z, [mx, my] = w2s(CAVE_OUT.x, CAVE_OUT.y), rx = lerp(1360, 74 * z, e), ry = lerp(766, 56 * z, e), cx = lerp(960 + OFFX, mx, e), cy = lerp(540, my, e), k = rx / 1360;
  X.save(); screen(); ell(cx, cy, rx, ry); X.clip();
  cam(...inF); X.setTransform(new DOMMatrix([k, 0, 0, k, cx - k * (960 + OFFX), cy - k * 540]).multiply(X.getTransform()));
  inDraw(); X.restore(); Object.assign(CAM, oc); SHADOW_K = oc.z;
  screen(); const fa = ease((u - 0.82) / 0.18);
  if (fa > 0) { X.save(); X.globalAlpha = fa; ell(cx, cy, rx, ry); X.fillStyle = '#c88a3a'; X.fill(); X.restore(); }   // hands over to the outside's own lit mouth
  ell(cx, cy, rx, ry); X.lineWidth = lerp(48, 6, e); X.strokeStyle = '#0a0e0c'; X.stroke();                                            // the rock lip
  ell(cx, cy, Math.max(1, rx - lerp(22, 3, e)), Math.max(1, ry - lerp(22, 3, e))); X.lineWidth = lerp(9, 1.5, e); X.strokeStyle = 'rgba(170,100,40,.75)'; X.stroke();
}
// a page of stone turns over (right to left): picture A under the lifting page, picture B revealed behind it
function c5v_page(t, t0, t1, keys, drawA, drawB) {
  const u = clamp((t - t0) / (t1 - t0)), e = ease(u), f = OFFX + 1920 * (1 - e), lb = OFFX + 1920 * (1 - 2 * e);
  camPath(t, keys); drawB();
  if (lb > OFFX) { X.save(); screen(); X.beginPath(); X.rect(OFFX - 10, -10, lb - OFFX + 10, 1100); X.clip(); camPath(t, keys); drawA(); X.restore(); }
  screen(); if (f <= OFFX + 1) return;
  { const g = X.createLinearGradient(f, 0, f + 90, 0); g.addColorStop(0, 'rgba(6,8,14,.5)'); g.addColorStop(1, 'rgba(6,8,14,0)'); X.fillStyle = g; X.fillRect(f, -10, 90, 1100); }   // its shadow on picture B
  const x0 = Math.max(OFFX - 10, lb), w = f - x0; if (w <= 0) return;
  const g = X.createLinearGradient(lb, 0, f, 0); g.addColorStop(0, '#4a433a'); g.addColorStop(0.75, '#6e6558'); g.addColorStop(1, '#9a9080'); X.fillStyle = g; X.fillRect(x0, -10, w, 1100);   // the page's stone back
  X.save(); X.beginPath(); X.rect(x0, -10, w, 1100); X.clip();
  for (let i = 0; i < 26; i++) { const px = f - rnd(i * 3.7) * 1920, py = rnd(i * 5.3) * 1080; ell(px, py, 30 + rnd(i) * 60, 10 + rnd(i * 2) * 20, rnd(i * 7)); X.fillStyle = `rgba(40,34,28,${0.18 + 0.12 * rnd(i * 9)})`; X.fill(); }
  X.lineWidth = 3; X.strokeStyle = 'rgba(30,26,22,.55)'; for (let i = 0; i < 8; i++) { let px = f - rnd(i * 2.9) * 1900, py = rnd(i * 6.1) * 1080; X.beginPath(); X.moveTo(px, py); for (let k = 0; k < 4; k++) { px -= 20 + rnd(i + k) * 40; py += (rnd(i * 3 + k) - 0.5) * 70; X.lineTo(px, py); } X.stroke(); }
  X.restore();
  line(f, -10, f, 1090, 6, 'rgba(230,220,200,.7)'); if (lb > OFFX) line(lb, -10, lb, 1090, 5, '#1e1a16');                   // the fold, catching light; the page's free edge
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c5v_f = (z, x, y) => [z, x / 1920, y / 1080];
const C5V_F = {
  in0: c5v_f(1.6, 930, 650), in0b: c5v_f(1.62, 932, 654), in1: c5v_f(2.1, 955, 760),            // cave_in: Gaia bowed over him by the fire, then in to the baby as she sinks
  out0: c5v_f(3.4, CAVE_OUT.x, CAVE_OUT.y), out1: c5v_f(1.08, 1100, 560), out2: c5v_f(1.12, 1112, 566), out3: c5v_f(2.0, 1372, 690),   // the night wide; the push to the mouth
  nym0: c5v_f(3.45, 978, 792), nym1: c5v_f(3.52, 976, 795), nym2: c5v_f(3.85, 970, 806), nym3: c5v_f(3.95, 968, 808),   // the bed close
  gu0: c5v_f(1.85, 1262, 738), gu1: c5v_f(1.88, 1250, 740), gu2: c5v_f(1.96, 1205, 744),              // the bed left, the guards in the mouth right
  cl0: c5v_f(2.9, 1115, 778), cl1: c5v_f(2.96, 1113, 779), cl2: c5v_f(2.35, 1215, 795), cl3: c5v_f(2.4, 1212, 794), cl4: c5v_f(1.55, 1170, 690), cl5: c5v_f(1.6, 1168, 692),
  si0: c5v_f(3.2, CAVE_OUT.x, CAVE_OUT.y), si1: c5v_f(1.02, 930, 560), si2: c5v_f(1.12, 800, 574),   // the silent wide: the cave right, Othrys far left; a drift toward Othrys
};
const c5v_k3 = (t, f) => [t, ...f];
function c5v_kick(t, a) { let sx = 0, sy = 0; for (const h of c5v_T().hits) { const [p, q] = shake(t - h, a); sx += p; sy += q; } return [sx, sy]; }

// the stone tag APOLLODORUS / THE LIBRARY with a small carved scroll (placeCue's card, as c3_homer's HOMER / THE ILIAD)
const C5V_CARD = { x: SAFE_X + 14, y: SAFE_Y + 12, h: 150, icon: 74 };
function c5v_cardW() { return Math.max(txtW('THE LIBRARY', PL.font, 60), txtW('APOLLODORUS', PL.font, 30)) + PAD.l + PAD.r + C5V_CARD.icon; }
function c5v_scroll(x, y, sc) {
  X.save(); X.translate(x, y); X.scale(sc, sc); X.lineJoin = 'round';
  rr(-21, -24, 42, 48, 3); X.fillStyle = '#efe2c0'; X.fill(); X.lineWidth = 3.5; X.strokeStyle = PL.ink; X.stroke();
  for (const k of [-1, 1]) { ell(0, k * 26, 27, 7); X.fillStyle = '#d8c08a'; X.fill(); X.stroke(); }
  for (let i = 0; i < 4; i++) line(-13, -12 + i * 8, 13 - (i % 2) * 8, -12 + i * 8, 2.4, PL.accText);
  X.restore();
}
function c5v_card(t) {
  const T = c5v_T(), C = C5V_CARD; if (t < T.card0 || t > T.card1 + 0.3) return; const w = c5v_cardW(); screen();
  cueIn(t, T.card0, T.card1, C.x, C.y, () => { box(C.x, C.y, w, C.h); txt('APOLLODORUS', C.x + PAD.l, C.y + 52, PL.font, 30, PL.accText, 'left', true);
    TYPE = { t, t0: T.card0 + 0.32, cps: 28 }; txt('THE LIBRARY', C.x + PAD.l, C.y + 122, PL.font, 60, PL.ink); TYPE = null;
    c5v_scroll(C.x + w - C.icon / 2 - 22, C.y + 75, 1.2); });
}

// ---------- 4. views ----------
VIEW('c5_versions.cave_in', (t, V) => {                            // + beat dicte ("put the cave on Mount Dicte")
  const T = c5v_T(), F = C5V_F, k3 = c5v_k3;
  const inKeys = [k3(V.t, F.in0), k3(T.gSink0, F.in0b), k3(T.sA0, F.in1)], outKeys = [k3(T.sA0, F.out0), k3(T.sA1, F.out1), k3(T.ver, F.out2), k3(T.v_nym, F.out3)];
  if (t < T.sA0) { camPath(t, inKeys); c5v_inside(t); }
  else if (t < T.sA1) c5v_shrink(t, T.sA0, T.sA1, F.in1, () => c5v_inside(t), outKeys, () => c5v_outside(t, 0));
  else if (t < T.pg0) { camPath(t, outKeys); c5v_outside(t, 0); }
  else if (t < T.pg1) c5v_page(t, T.pg0, T.pg1, outKeys, () => c5v_outside(t, 0), () => c5v_outside(t, 1));
  else { camPath(t, outKeys); c5v_outside(t, 1); }
  c5v_card(t);
  placeCue(t, T.cardB, T.cardB1, 'CRETE', 'MOUNT DICTE');
});
VIEW('c5_versions.nymphs', (t, V) => {
  const T = c5v_T(), F = C5V_F, k3 = c5v_k3;
  camPath(t, [k3(V.t, F.nym0), k3(T.squeeze, F.nym1), k3(T.wail + 0.25, F.nym2), k3(V.t1, F.nym3)]);
  c5v_inside(t);
});
VIEW('c5_versions.guards', (t, V) => {
  const T = c5v_T(), F = C5V_F, k3 = c5v_k3;
  camPath(t, [k3(V.t, F.gu0), k3(T.march0, F.gu1), k3(T.march1 + 0.25, F.gu2), k3(V.t1, F.gu2)]);
  c5v_inside(t);
});
VIEW('c5_versions.clash', (t, V) => {                              // + beat silent ("Kronos never heard")
  const T = c5v_T(), F = C5V_F, k3 = c5v_k3, [kx, ky] = c5v_kick(t, t < T.reframe ? 7 : 3.5);
  const keys = [k3(V.t, F.gu2), k3(T.hits[0], F.cl0), k3(T.reframe, F.cl1), k3(T.reframe + 0.45, F.cl2), k3(T.pull, F.cl3), k3(T.pull + 0.6, F.cl4), k3(T.sB0, F.cl5)];
  if (t < T.sB0) { camPath(t, keys, kx, ky); c5v_inside(t); }
  else c5v_shrink(t, T.sB0, T.sB1, F.cl5, () => c5v_inside(t), [k3(T.sB0, F.si0), k3(T.sB1, F.si1), k3(V.t1, F.si2)], () => c5v_outside(t, 1));
});

SHOT('c5_versions', {
  plan(S) {
    const T = c5v_T(), ev = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, ...(len ? { len } : {}) });
    ev(T.card0 + 0.06, 'landing-stone', 0.9); typeTicks('THE LIBRARY', T.card0 + 0.32, 28, 0.22);                  // the stone tag lands
    ev(T.bCoo, 'newborn-coo', 1.0, 1.2);                                                                           // he coos, reaching after her fingertip
    ev(T.gSink0, 'earth-settle', 0.6, 1.0);                                                                        // Gaia sinks back into the earth
    ev(T.pg0, 'stone-holds', 0.55, 0.7); ev(T.pg0 + 0.04, 'paper-page-big', 0.6, 0.8);                             // the page of stone turns
    sfx(T.cardB, 'pop-explainer', 0.3); typeTicks('MOUNT DICTE', T.cardB + 0.32, 28, 0.2);                          // CRETE / MOUNT DICTE
    ev(T.flow, 'liquid-pour', 0.5, 1.0);                                                                            // the milk
    ev(T.coo, 'newborn-coo', 0.9, 1.0);                                                                             // content, his hair stroked
    ev(T.push - 0.02, 'newborn-cry', 1.0, 1.6);                                                                     // he shoves the jar and wails
    ev(T.push + 0.06, 'gasp-female-surprised', 0.6, 0.7);                                                           // nymph 1 startled (her O mouth)
    ev(T.turn[0] + 0.08, 'step-warrior', 0.5, 0.3);                                                                // the guards turn to the crib
    ev(T.push + 1.6, 'newborn-cry', 1.0, 1.6); ev(T.push + 3.2, 'newborn-cry', 1.0, 1.6);                           // still wailing (his face in frame)
    ev(T.raise, 'shields-raise', 0.8, 1.0);                                                                         // shields up on "noise"
    for (const st of T.steps) ev(st, 'step-warrior', 0.6, 0.3);                                                    // two stamping steps in
    ev(T.face + 0.04, 'step-warrior', 0.45, 0.3); ev(T.g2turn + 0.04, 'step-warrior', 0.45, 0.3);                 // the first turns to the second; the third to the mouth
    ev(T.wind, 'sword-swing', 0.4, 0.4);                                                                            // spears drawn back on "and"
    ev(T.v_cl - 0.09, 'whoosh-fast', 0.5, 0.3);                                                                     // the crash zoom
    T.hits.forEach((h, k) => ev(h, 'shield-clash', k === 0 ? 1.0 : 0.8, +Math.min(0.45, T.sB0 - h).toFixed(2)));                                    // one ring of bronze per blow
    ev(T.wince + 0.06, 'breath-catch-hold', 0.7, 0.5);                                                              // nymph 2 winces, hands over her ears
    for (const st of T.stamps.filter(x => x > T.hits[1] && x < T.pull)) ev(st, 'step-warrior', 0.55, 0.3);          // the stamps
    ev(T.amused + 0.08, 'giggle', 0.7, 0.8);                                                                        // she laughs
    ev(T.batsFly, 'crow-wings-whirl', 0.4, 0.6);                                                                    // bats burst from the roots
    ev(T.pull + 0.32, 'newborn-cry', 0.9, +(T.sB0 - T.pull - 0.34).toFixed(2));                                                   // under the din he wails on; cut on "Kronos never heard"
  },
  get amb() { const T = c5v_T(); return [
    { name: 'campfire-crackles', gain: 0.16, t0: T.t0, t1: T.sA0 + 0.3 }, { name: 'bed-cave-drips', gain: 0.9, t0: T.t0, t1: T.sA0 + 0.3 },
    { name: 'wind-hills', gain: 0.12, t0: T.sA0, t1: T.v_nym + 0.1 },
    { name: 'campfire-crackles', gain: 0.16, t0: T.v_nym, t1: T.sB0 + 0.1 }, { name: 'bed-cave-drips', gain: 0.9, t0: T.v_nym, t1: T.sB0 + 0.1 },
    { name: 'wind-hills', gain: 0.12, t0: T.sB0 - 0.05, t1: T.t1 }]; },
});
