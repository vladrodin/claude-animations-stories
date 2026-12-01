// c8_anvil (tartarus_fall), script v2.1: "How far is that? Hesiod measured it with an anvil. A bronze anvil dropped from the sky would
// fall nine days and nights, and hit the earth on the tenth. Dropped from the earth, it would fall nine more days, and reach Tartarus on
// the tenth." (Hesiod, Theogony 720-725: as far under the earth as heaven is above it; a bronze anvil falling from heaven nine nights
// and days would reach the earth on the tenth, and falling from earth nine nights and days would reach Tartarus on the tenth.)
// Round 2 (30 Nov), rebuilt on the v2.1 block. Views:
//   tag (medium: Hesiod, the shepherd-poet with his staff, on his starlit knoll among his sheep; he tips his head back to the sky on
//     "How far is that?" while a sheep looks up and bleats; stone tag HESIOD / THEOGONY on "Hesiod"; he looks down and taps his staff
//     twice on "measured it"; on "anvil" a bronze glint lights among the stars and he points up at it)
//   anvil_sky (wide, the column of tartarus_fall: the bronze anvil hangs among the stars by the moon, glints on "bronze", drops on
//     "dropped"; the camera falls with it through the clouds; behind it the sky wheels, sun and moon turning on one great wheel with
//     time-lapse star trails, night to day to night, 0.39 s a day; DAYS counts 1..9) + beat land ("hit the earth": the ground rises,
//     Hesiod small on his knoll looks up; a crash-in as it slams into the field below his knoll: shake, a ring of dust, the grass laid
//     flat round it, clods; a sheep jumps and bolts, another shies; DAYS 10)
//   falling2 (the world in section as c8_chains [deep]: c7_battle's strata, the same zigzag shaft, the same Tartarus pit; the field
//     cracks under the anvil on "Dropped", Hesiod small on his knoll leans to look; it drops down the shaft past roots, stones and
//     glowing veins, the camera falling with it; DAYS restarts 1..9; it vanishes into the black of the pit and the camera dives after
//     it) + beat floor ("reach Tartarus": high view of the black floor of Tartarus, the five chained Titans of c8_chains kneeling round
//     it at floor rings, one long chain ring to ring; they look up at the falling shadow, it slams down on "Tartarus" (DAYS 10), they
//     flinch, forearms up, chains jerking, then stare at it; on "on the tenth" Iapetus's hand closes on Coeus's arm and pulls him back;
//     Kronos never flinches: he only lifts his eyes up the shaft).
// Layout as the pilot c4_first: 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, 5 SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c8a_t = null;
function c8a_T() {
  if (c8a_t) return c8a_t;
  const sh = TL.shots.find(s => s.id === 'c8_anvil'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, how: w('How far'), that: w('is that'), hes: w('Hesiod measured'), meas: w('measured it'), anv: w('an anvil'),
    bronze: w('A bronze'), drop: w('dropped from the sky'), nine: w('nine days'), nights: w('nights'), hit: w('hit the earth'), earth: w('earth on the'),
    tenth: w('tenth'), drop2: w('dropped from the earth'), more: w('nine more'), reach: w('reach Tartarus'), tart: w('Tartarus on'), onTenth2: w('on the tenth', 2) };
  for (const n of ['tag', 'anvil_sky', 'falling2']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  T.v_land = view('anvil_sky').beats.find(b => b.v === 'land').t; T.v_floor = view('falling2').beats.find(b => b.v === 'floor').t;
  // [tag]
  T.up1 = T.how + 0.06; T.bleat = T.that + 0.1; T.card = T.hes + 0.04; T.cardEnd = T.e_tag - 0.26;
  T.down = T.meas + 0.02; T.taps = [T.meas + 0.24, T.meas + 0.54]; T.glint0 = T.anv + 0.12; T.up2 = T.anv + 0.1;
  // [anvil_sky]: hangs, glints on "bronze", drops on "dropped", lands on "earth"
  T.shine = T.bronze + 0.3; T.rel = T.drop + 0.08; T.land = T.earth + 0.1; T.cnt0 = T.rel + 0.04;
  T.crash0 = T.v_land; T.crash1 = T.land + 0.04;
  // [falling2]: the crack on "Dropped", the second fall, the dive into the pit, the floor
  T.crack = T.drop2 + 0.1; T.rel2 = T.crack + 0.32; T.pitIn = T.v_floor - 0.2; T.cnt2 = T.drop2 + 0.06; T.roll2 = T.v_floor - 0.06;
  T.land2 = T.tart + 0.1; T.flinch = T.land2 + 0.02; T.lower = T.land2 + 0.55; T.grab = T.onTenth2 + 0.02; T.kEyes = T.onTenth2 + 0.04;
  return (c8a_t = T);
}

// ---------- 2. the world ----------
const C8A_X = 960;                                                            // the anvil's column
const c8a_brow = (flip, v) => (flip ? v : -v);                                 // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c8a_mixP = (a, b, u) => { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.14]; };
const c8a_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
function c8a_armTo(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }

// --- the bronze anvil (cast ANVIL's silhouette in warm bronze, the same in every view; lit top, shaded waist, a glint) ---
function c8a_anvil(x, y, s, rot = 0, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if ((o.rim || 0) > 0) { const g = X.createRadialGradient(0, 0, 20, 0, 0, 190); g.addColorStop(0, `rgba(255,190,110,${0.35 * o.rim})`); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; circ(0, 0, 190); X.fill(); }
  const dk = o.dark || 0, c = h => (dk > 0 ? mixHex(h, '#050404', dk) : h);
  P([[-90, -40], [70, -40], [110, -60], [60, -10], [40, 0], [40, 40], [70, 60], [-60, 60], [-30, 40], [-30, 0], [-90, -10]]);
  X.fillStyle = c('#b0783a'); X.fill(); X.lineWidth = 6; X.lineJoin = 'round'; X.strokeStyle = c('#4a2c12'); X.stroke();
  P([[-86, -38], [70, -38], [100, -54], [62, -24], [-86, -24]]); X.fillStyle = c('#e0aa66'); X.fill();          // the lit top face
  P([[-26, 2], [36, 2], [36, 38], [-26, 38]]); X.fillStyle = c('#8a5a2c'); X.fill();                               // the shaded waist
  P([[-60, 60], [70, 60], [56, 48], [-48, 48]]); X.fillStyle = c('#8a5a2c'); X.fill();                            // the shaded foot
  line(-70, -31, 40, -31, 5, dk > 0.5 ? 'rgba(0,0,0,0)' : 'rgba(255,236,190,.85)');
  if ((o.glint || 0) > 0) { const a = o.glint; X.save(); X.translate(62, -42); X.rotate(Math.PI / 4); X.fillStyle = `rgba(255,250,225,${a})`;
    for (const r of [0, Math.PI / 2]) { X.save(); X.rotate(r); P([[0, -70 * a], [9, 0], [0, 70 * a], [-9, 0]]); X.fill(); X.restore(); } X.restore(); }
  X.restore();
}
const C8A_AH = 60;                                                            // the anvil's half height at s 1

// --- the sky wheel: night to day to night, nine and a half turns over the first fall (0.39 s a day; never a flash) ---
function c8a_phase(t) { const T = c8a_T(); return 9.5 * clamp((t - T.rel) / (T.land - T.rel)); }
function c8a_day(t) { return 0.8 * (1 - Math.cos(2 * Math.PI * c8a_phase(t))) / 2; }
function c8a_spin(t) { const T = c8a_T(); return t > T.rel && t < T.land ? 1 : 0; }
const C8A_WHEEL = { x: 960, y: 1300, r: 1040, a0: 0.29 };
function c8a_sky(t, S) {                                                       // drawn by tartarus_fall right after its stars (behind clouds)
  const T = c8a_T(), th = 2 * Math.PI * c8a_phase(t), day = c8a_day(t), W0 = C8A_WHEEL, sp = c8a_spin(t);
  // time-lapse star trails round the wheel's centre while the days race (they fade by day)
  if (sp > 0) { X.save(); X.lineCap = 'round';
    for (let i = 0; i < 70; i++) { const r = 260 + rnd(i * 2.1) * 1500, a = rnd(i * 3.7) * Math.PI * 2 + th * 0.5, L = 0.35 + 0.25 * rnd(i);
      X.beginPath(); X.arc(W0.x, W0.y, r, a, a + L); X.lineWidth = 1.6 + 1.6 * rnd(i * 5); X.strokeStyle = `rgba(235,240,255,${0.28 * (1 - day / 0.8)})`; X.stroke(); }
    X.restore(); }
  // the sun's track: a faint golden band where the sun runs, only while the wheel turns
  if (sp > 0) { X.beginPath(); X.arc(W0.x, W0.y, W0.r, Math.PI * 1.05, Math.PI * 1.95); X.lineWidth = 46; X.strokeStyle = `rgba(255,226,150,${0.1 + 0.12 * day})`; X.stroke(); }
  const pos = a => [W0.x + Math.sin(a) * W0.r, W0.y - Math.cos(a) * W0.r];
  const [mx, my] = pos(th + W0.a0), [sx, sy] = pos(th + W0.a0 + Math.PI);
  { const g = X.createRadialGradient(mx, my, 10, mx, my, 150); g.addColorStop(0, 'rgba(240,236,220,.35)'); g.addColorStop(1, 'rgba(240,236,220,0)'); X.fillStyle = g; circ(mx, my, 150); X.fill();
    circ(mx, my, 60); X.fillStyle = '#efe9d8'; X.fill(); X.fillStyle = 'rgba(190,184,170,.6)'; circ(mx - 20, my - 12, 12); X.fill(); circ(mx + 22, my + 18, 9); X.fill(); }   // the moon
  { const g = X.createRadialGradient(sx, sy, 10, sx, sy, 230); g.addColorStop(0, 'rgba(255,240,180,.85)'); g.addColorStop(1, 'rgba(255,240,180,0)'); X.fillStyle = g; circ(sx, sy, 230); X.fill();
    circ(sx, sy, 64); X.fillStyle = '#fff0b0'; X.fill(); }                                                                  // the sun
}

// --- Hesiod's hillside (the surface hook of tartarus_fall: his knoll on the left, the field the anvil lands in) ---
const C8A_POET = 330;
function c8a_hillY(x, sy) { return sy - 8 - 100 * Math.exp(-Math.pow((x - C8A_POET) / 360, 2)); }
function c8a_dayAt(t) { const T = c8a_T(); return t < T.rel ? 0 : t < T.v_falling2 ? c8a_day(t) : 0.8; }
function c8a_ground(t, sy, o = {}) {
  const day = c8a_dayAt(t), tt = twos(t), T = c8a_T();
  P([[-2000, sy + 1600], ...Array.from({ length: 61 }, (_, k) => { const x = -1000 + k * 70; return [x, c8a_hillY(x, sy)]; }), [4000, sy + 1600]]);
  const g = X.createLinearGradient(0, sy - 60, 0, sy + 400); g.addColorStop(0, mixHex('#28382a', '#6a8a4a', day)); g.addColorStop(1, mixHex('#141c16', '#4a6a34', day)); X.fillStyle = g; X.fill();
  X.lineWidth = 4; X.strokeStyle = mixHex('#121a14', '#3a5228', day); X.stroke();
  // the field's own life: grass along the knoll's crest bending in a wind wave, loose blades scattered over the field, a few pale flowers
  X.strokeStyle = mixHex('#1a2a1c', '#4e6e34', day); X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < 260; i++) { const x = -300 + i * 9 + rnd(i * 2.1) * 6, y = c8a_hillY(x, sy) + 2, h = 10 + 16 * rnd(i * 1.3), wv = Math.sin(x * 0.007 - tt * 2.4) * 0.5 + 0.5, sw = 3 + 10 * wv;
    if (o.flat && Math.abs(x - C8A_X) < 260 * o.flat) continue; X.moveTo(x, y); X.quadraticCurveTo(x + sw * 0.4, y - h * 0.6, x + sw, y - h); } X.stroke();
  X.strokeStyle = mixHex('#22342a', '#5a7e3c', day); X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < 150; i++) { const x = -300 + rnd(i * 4.3 + 7) * 2500, top = c8a_hillY(x, sy), y = top + 16 + rnd(i * 6.1) * 220, h = 12 + 10 * rnd(i), sw = Math.sin(tt * 2 + x * 0.01) * 4;
    const dx = x - C8A_X, dy = (y - (sy + 50)) * 2.4, d = Math.hypot(dx, dy), fl = o.flat ? clamp(1 - d / (300 * o.flat)) : 0;   // laid flat in a ring round the crater
    if (fl > 0) { const a = Math.atan2(dy, dx); X.moveTo(x, y); X.lineTo(x + Math.cos(a) * h, y + Math.sin(a) * h * 0.35); continue; }
    X.moveTo(x, y); X.lineTo(x + sw - 2, y - h); X.moveTo(x + 4, y); X.lineTo(x + 6 + sw, y - h * 0.8); } X.stroke();
  for (let i = 0; i < 16; i++) { const x = -200 + rnd(i * 9.7) * 2300, y = c8a_hillY(x, sy) + 30 + rnd(i * 3.3) * 160; circ(x + Math.sin(tt * 2 + i) * 2, y - 12, 4); X.fillStyle = mixHex('#8a8aa0', '#f4ecc8', day); X.fill(); line(x, y, x + Math.sin(tt * 2 + i) * 2, y - 10, 2, mixHex('#1a2a1c', '#4e6e34', day)); }
  if (o.back) o.back(sy);
}

// --- sheep (open_void's sheep shape, here in moonlit / sunlit wool) ---
function c8a_sheep(t, x, y, s, flip, seed, o = {}) {
  const tt = twos(t), f = flip ? -1 : 1, day = o.day || 0, headUp = o.headUp || 0, run = o.run || 0, ph = tt * 14 * run;
  const wool = mixHex('#a8a8b4', '#f0ece0', day), wsh = mixHex('#6a6a7a', '#c8c0b0', day), face = '#2a2420';
  const graze = headUp > 0.5 || run ? 0 : (Math.sin(tt * 1.3 + seed) > 0 ? 1 : 0.6), hop = run ? Math.abs(Math.sin(ph)) * 10 * s : 0, jy = o.jump || 0;
  X.save(); X.translate(0, -hop - jy);
  ell(x, y + 2 + hop + jy, 52 * s, 9 * s); X.fillStyle = 'rgba(0,0,0,.2)'; X.fill();
  for (const k of [-1, 1]) for (const j of [-1, 1]) { const sw = run ? Math.sin(ph + (k * j > 0 ? 0 : Math.PI)) * 12 * s : 0; line(x + k * 30 * s + j * 6 * s, y - 30 * s, x + k * 30 * s + j * 6 * s + sw, y, 8 * s, face); }
  ell(x, y - 48 * s, 56 * s, 30 * s); X.fillStyle = wsh; X.fill();
  X.fillStyle = wool; for (let i = 0; i < 6; i++) { circ(x - 44 * s + i * 18 * s, y - 66 * s + (i % 2) * 6 * s, 15 * s); X.fill(); } ell(x, y - 52 * s, 50 * s, 22 * s); X.fill();
  const hx = x + f * 58 * s, hy = y - 48 * s + lerp(-26, 14 * graze, 1 - headUp) * s; ell(hx, hy, 20 * s, 13 * s, f * (headUp > 0.5 ? -0.5 : 0.6)); X.fillStyle = face; X.fill();
  for (const k of [-1, 1]) { ell(hx - f * 8 * s, hy - 10 * s + k * 2 * s, 9 * s, 4 * s, f * 0.9 + k * 0.3); X.fill(); }   // ears
  circ(hx + f * 6 * s, hy - 3 * s, 2.6 * s); X.fillStyle = '#e8e0d0'; X.fill();                                               // the eye's glint
  if (o.mouth) { ell(hx + f * 16 * s, hy + 6 * s, 4 * s, 5 * s * o.mouth); X.fillStyle = '#5a1e1e'; X.fill(); }               // bleating
  if (o.bang) { X.font = `${70 * s}px Anton`; X.fillStyle = '#c8372b'; X.fillText('!', hx - 8 * s, hy - 40 * s); }
  X.restore(); return [hx, hy];
}

// --- Hesiod: cast HESIOD (grey-bearded shepherd-poet, brown robe), standing, his staff in his right hand ---
function c8a_poet(t, x, y, s, o = {}) {
  const T = c8a_T(), tt = twos(t);
  let lift = 0; for (const tp of T.taps) { const d = t - (tp - 0.18); if (d > 0 && d < 0.3) lift = Math.max(lift, Math.sin(Math.PI * Math.min(1, d / 0.18)) * (d < 0.18 ? 1 : 0)); }
  const L = o.L || [0.3, 0.55], g = HESIOD({ t, x, y, s, flip: false, L, R: o.R || 'rest', tilt: o.tilt || 0, lookUp: o.lookUp || 0, eyes: o.eyes, brow: c8a_brow(false, o.brow ?? 0), mouth: o.mouth || 'flat', dim: o.dim || 0, blink: o.blink, acc: o.acc });
  const [hx, hy] = g.hands[0], top = hy - 150 * s - lift * 22 * s, foot = y + 2 - lift * 26 * s;
  STAFF(hx - 2, foot, hx + 6, top, s * 1.5); line(hx + 6, top, hx + 18, top - 16 * s, 12 * s * 1.5, '#6a4a2a');                  // the staff, its crook at the top
  const fy = hy - lift * 22 * s, sk = mixHex('#d9a77e', '#0b0b14', o.dim || 0);                                               // his fist round it, the thumb over the top
  ell(hx + 1, fy, 15 * s, 19 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade('#d9a77e', 0.55); X.stroke();
  line(hx - 8 * s, fy - 14 * s, hx + 9 * s, fy - 18 * s, 9 * s, shade('#d9a77e', 0.55)); line(hx - 8 * s, fy - 14 * s, hx + 9 * s, fy - 18 * s, 5.5 * s, sk);
  g.foot = [hx + 2, foot];
  return g;
}
function c8a_puff(t, x, y, t0, s = 1, n = 7, col = '150,140,120') { const d = t - t0; if (d < 0 || d > 1.0) return;
  for (let k = 0; k < n; k++) { const px = x + (rnd(k * 2.3 + t0) - 0.5) * 2 * 40 * s * (0.5 + d), py = y - 6 - d * 40 * s * rnd(k * 3.1 + t0), r = 34 * s * (0.35 + 0.5 * d) * (0.6 + 0.5 * rnd(k * 5.7));
    ell(px, py, r, r * 0.6); X.fillStyle = `rgba(${col},${0.55 * (1 - d)})`; X.fill(); } }

// the [tag] people: Hesiod on his knoll, three sheep (sy = the surface's world y)
function c8a_tagPeople(t, sy) {
  const T = c8a_T(), up1 = ease((t - T.up1) / 0.45), dn = ease((t - T.down) / 0.3), up2 = ease((t - T.up2) / 0.4), tt = twos(t);
  const day = c8a_dayAt(t), dim = 0.18 * (1 - day / 0.8);
  const bl = ease((t - T.bleat) / 0.2) * (1 - ease((t - T.bleat - 1.1) / 0.3)), gl = ease((t - T.glint0 - 0.2) / 0.3);
  c8a_sheep(t, 110, c8a_hillY(110, sy) + 8, 1.15, false, 1, { day, headUp: Math.max(bl * 0.0, gl * 0.9) });
  c8a_sheep(t, 880, c8a_hillY(880, sy) - 14, 1.0, true, 5, { day, headUp: gl });
  // his face and body, word by word: thoughtful (hand at his beard) -> head back to the sky on "How far is that?" -> a small knowing
  // smile on "Hesiod" -> eyes down to the ground, two taps of the staff on "measured it" -> eyes up again, pointing at the glint on "anvil"
  let tilt = 0.12, lookUp = -0.4, eyes = 'half', brow = -0.2, mouth = 'flat', R = 'chin';
  tilt = lerp(tilt, -0.42, up1); lookUp = lerp(lookUp, 1, up1); if (up1 > 0.3) { eyes = 'open'; brow = -0.5; }
  if (t > T.hes) mouth = 'smile';
  tilt = lerp(tilt, 0.26, dn); lookUp = lerp(lookUp, -1, dn); if (dn > 0.5) { eyes = 'half'; brow = 0.3; mouth = 'flat'; }
  tilt = lerp(tilt, -0.38, up2); lookUp = lerp(lookUp, 1, up2); if (up2 > 0.4) { eyes = 'open'; brow = -0.4; mouth = 'smile'; }
  R = up2 > 0 ? c8a_mixP('chin', [0.75, -0.8], up2) : 'chin';
  const y = c8a_hillY(C8A_POET, sy) + 8, g = c8a_poet(t, C8A_POET, y, 0.75, { R, tilt, lookUp, eyes, brow, mouth, dim, blink: up1 > 0.3 && dn < 0.5 ? false : undefined });
  for (const tp of T.taps) c8a_puff(t, g.foot[0], g.foot[1], tp, 0.8, 6, '110,120,100');
  // the near sheep in front of him, right: it lifts its head and bleats on "is that?"
  c8a_sheep(t, 610, c8a_hillY(610, sy) + 46, 1.25, true, 3, { day, headUp: Math.max(bl, gl), mouth: bl * (0.6 + 0.4 * Math.abs(Math.sin(tt * 9))) * (t < T.bleat + 0.9 ? 1 : 0) });
  return g;
}

// --- the first fall in the column ---
const C8A_S1 = 0.9, C8A_TOP = 330;                                            // the anvil's size in the column views; where it hangs
function c8a_rest1() { return TF.SURF + 50 - C8A_AH * C8A_S1 + 14; }          // its centre, sunk into the field (column y)
function c8a_fall1(t) {
  const T = c8a_T(), u = clamp((t - T.rel) / (T.land - T.rel)), A = C8A_TOP + (c8a_rest1() - C8A_TOP) * Math.pow(u, 1.6);
  const ys = lerp(C8A_TOP, 470, ease((t - T.rel) / 0.9)), S = clamp(A - ys, 0, TF.SURF - GROUND);
  return { A, S, u };
}
function c8a_days1(t) { const T = c8a_T(); return t >= T.land ? 10 : Math.min(9, 1 + Math.floor(c8a_phase(t))); }
function c8a_days2(t) { const T = c8a_T(); if (t >= T.land2) return 10; return Math.min(9, 1 + Math.floor(9 * clamp((t - T.cnt2) / (T.roll2 - T.cnt2)))); }
function c8a_dayTicks(f, t0, t1) { const out = []; let last = f(t0); for (let t = t0; t <= t1; t += 0.004) { const n = f(t); if (n !== last) { out.push([t, n]); last = n; } } return out; }
let c8a_tk = null;
function c8a_ticks() { if (c8a_tk) return c8a_tk; const T = c8a_T(); return (c8a_tk = { a: c8a_dayTicks(c8a_days1, T.cnt0, T.land + 0.05), b: c8a_dayTicks(c8a_days2, T.cnt2, T.land2 + 0.05) }); }
function c8a_counter(t) {
  const T = c8a_T(); if (t < T.cnt0) return;
  const two = t >= T.cnt2, v = two ? c8a_days2(t) : c8a_days1(t), tk = two ? c8a_ticks().b : c8a_ticks().a;
  let kAt = two ? T.cnt2 : T.cnt0; for (const [ts] of tk) if (t >= ts) kAt = ts;
  counterCue(t, T.cnt0, T.t1 + 1, 'DAYS', String(v), { kickAt: kAt });
}
function c8a_dust(t, x, y0, t0, k = 1) {                                      // dust rolling out along the ground + clods thrown
  const d = t - t0; if (d < 0 || d > 1.8) return;
  for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, sp = (220 + 380 * rnd(i * 2.3)) * k, px = x + s * (40 + sp * easeOut(d / 1.2)), py = y0 - 10 - 40 * rnd(i) * easeOut(d / 0.8) - 20 * d,
    r = (30 + 50 * rnd(i * 5)) * (0.5 + d) * k, a = 0.7 * (1 - d / 1.8);
    ell(px, py, r, r * 0.6); X.fillStyle = `rgba(176,160,128,${a})`; X.fill(); }
  for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, vx = s * (150 + 260 * rnd(i * 4.7)) * k, vy = -(380 + 420 * rnd(i * 1.9)) * k, px = x + vx * d, py = y0 - 20 + vy * d + 1100 * d * d;
    if (py > y0 + 10) continue; X.save(); X.translate(px, py); X.rotate(d * 8 + i); X.fillStyle = '#3a2a1a'; X.fillRect(-7 * k, -6 * k, 14 * k, 12 * k); X.fillStyle = '#4e6e34'; X.fillRect(-7 * k, -6 * k, 14 * k, 4 * k); X.restore(); }
}
function c8a_ringDust(t, x, y, t0, k = 1, col = '176,160,128') {              // a ring of dust running out over the ground
  const d = t - t0; if (d < 0 || d > 1.4) return;
  for (let j = 0; j < 3; j++) { const dd = d - j * 0.1; if (dd < 0) continue;
    X.save(); X.globalAlpha = 0.6 * (1 - dd / 1.4); X.strokeStyle = `rgb(${col})`; X.lineWidth = (26 - j * 7) * k; X.beginPath(); X.ellipse(x, y, (80 + dd * 520) * k, (16 + dd * 90) * k, 0, 0, Math.PI * 2); X.stroke(); X.restore(); }
}
function c8a_flash(t, t0, a = 0.35) { const d = t - t0; if (d < 0 || d > 0.3) return; screen(); X.fillStyle = `rgba(255,240,215,${a * (1 - d / 0.3)})`; X.fillRect(-10, -10, W + 20, H + 20); }
function c8a_kick(t) { const T = c8a_T(); let sx = 0, sy = 0; for (const [h, A] of [[T.land, 26], [T.land2, 22]]) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }

// the whole column at t ([anvil_sky] and its land beat)
function c8a_column(t) {
  const T = c8a_T(), f = c8a_fall1(t), landed = t >= T.land, day = c8a_dayAt(t);
  const spin = t > T.rel && !landed ? Math.sin((t - T.rel) * 2.2) * 0.12 : landed ? 0.06 : Math.sin(twos(t) * 1.2) * 0.04;
  const bob = t < T.rel ? Math.sin(twos(t) * 1.6) * 6 : 0;
  PLACES.tartarus_fall(t, { scroll: f.S, day, moon: false, trees: false, streak: t > T.rel && !landed ? clamp((t - T.rel) / 0.8) : 0, sky: c8a_sky,
    surface: (tt2, sy) => c8a_ground(t, sy, { flat: landed ? easeOut((t - T.land) / 0.25) : 0, back: sy2 => {
      if (landed) { ell(C8A_X, sy2 + 56, 150, 24); X.fillStyle = 'rgba(30,22,14,.85)'; X.fill(); ell(C8A_X, sy2 + 50, 120, 16); X.fillStyle = '#1e160e'; X.fill(); } } }),
    cast: () => {
      const sy = TF.SURF - f.S;
      if (sy < 1300) {                                                        // Hesiod and his sheep, small on the knoll as the ground comes up
        const look = ease((t - T.land + 0.7) / 0.4), fl = c8a_pulse(t, T.land, 0.9);
        c8a_poet(t, C8A_POET, c8a_hillY(C8A_POET, sy) + 8, 0.75, { R: c8a_mixP('chin', 'block', fl), tilt: lerp(-0.4, 0.1, look), lookUp: lerp(1, -0.2, look), eyes: fl > 0.2 ? 'big' : 'open', brow: -0.6, mouth: fl > 0.2 ? 'O' : 'flat', dim: 0.18 * (1 - day / 0.8), blink: false });
        c8a_sheep(t, 110, c8a_hillY(110, sy) + 8, 1.15, false, 1, { day, headUp: fl });
        const bolt = clamp((t - T.land) / 1.2), j = c8a_pulse(t, T.land + 0.02, 0.35) * 60;   // the sheep by the landing jumps and bolts right
        c8a_sheep(t, 1240 + 900 * easeIn(bolt) * 0.9, c8a_hillY(1240, sy) + 50, 1.15, false, 7, { day, headUp: t > T.land ? 1 : 0, run: t > T.land + 0.25 ? 1 : 0, jump: j, bang: t > T.land + 0.02 && t < T.land + 0.9, mouth: c8a_pulse(t, T.land + 0.1, 0.6) });
        const shy = c8a_pulse(t, T.land + 0.05, 1.0);                      // the one on the left shies back and turns away
        c8a_sheep(t, 640 - 60 * shy, c8a_hillY(640, sy) + 40, 1.1, shy > 0.2, 4, { day, headUp: shy });
      }
      const y = f.A - f.S + bob, gl = c8a_pulse(t, T.shine, 0.5);
      c8a_anvil(C8A_X, y, C8A_S1, spin, { glint: gl, rim: 0.4 * c8a_pulse(t, T.shine, 0.6) });
    },
    front: () => { const sy = TF.SURF - f.S; c8a_dust(t, C8A_X, sy + 60, T.land, 1); c8a_ringDust(t, C8A_X, sy + 60, T.land, 1); } });
}

// --- [falling2]: the world in section, as c8_chains [deep] (c7_battle's strata, the zigzag shaft, the Tartarus pit) ---
const C8A_DH = typeof C8C_DH !== 'undefined' ? C8C_DH : 1250;
const C8A_DBANDS = typeof C8C_DBANDS !== 'undefined' ? C8C_DBANDS : [[0, '#6a5038'], [169, '#5c4430'], [416, '#4c3828'], [689, '#3c2c22'], [884, '#2a201a'], [1209, '#1e1814']];
const C8A_SHAFT = typeof C8C_SHAFT !== 'undefined' ? C8C_SHAFT : (() => { const a = [[960, 0]]; for (let y = 70, k = 1; y < C8A_DH + 40; y += 70, k++) a.push([960 + (rnd(k * 3.3) - 0.5) * 90 + Math.sin(k * 0.7) * 30, y]); return a; })();
function c8a_shaftX(y) { if (typeof c8c_shaftX === 'function') return c8c_shaftX(y); const a = C8A_SHAFT; for (let i = 1; i < a.length; i++) if (y <= a[i][1]) return lerp(a[i - 1][0], a[i][0], (y - a[i - 1][1]) / (a[i][1] - a[i - 1][1])); return a[a.length - 1][0]; }
function c8a_pitPath() { if (typeof c8c_pitPath === 'function') return c8c_pitPath(); const P0 = C8A_DH - 40; X.beginPath(); X.moveTo(180, P0 + 3000); for (let x = 180; x <= 1740; x += 60) X.lineTo(x, P0 + 40 + 90 * Math.pow(Math.abs(x - 960) / 780, 2) * 3 + (rnd(x) - 0.5) * 40); X.lineTo(1740, P0 + 3000); X.closePath(); }
function c8a_ucam(z, cx, cy, sx = 0, sy = 0) { Object.assign(CAM, { z, cx, cy }); SHADOW_K = z; X.setTransform(z, 0, 0, z, W / 2 - z * cx + sx + OFFX, H / 2 - z * cy + sy); }
const C8A_K = 0.39;                                                           // section scale: the land-beat world shrunk into the section
const C8A_S2 = C8A_S1 * C8A_K;                                                // the anvil in the section
function c8a_crackY(t) { const T = c8a_T(); return t < T.crack ? 0 : (C8A_DH + 40) * easeOut((t - T.crack) / 1.5); }
function c8a_fall2(t) {                                                       // the anvil's centre in the section (y), its x in the shaft, its turn
  const T = c8a_T(), y0 = 50 * C8A_K - C8A_AH * C8A_S2 + 6, u = clamp((t - T.rel2) / (T.pitIn - T.rel2)), y = y0 + (C8A_DH + 30 - y0) * Math.pow(u, 1.45) + Math.max(0, t - T.pitIn) * 900;
  const x = t < T.rel2 ? C8A_X : c8a_shaftX(clamp(y, 0, C8A_DH + 40)), rot = t > T.rel2 ? 0.06 + Math.sin((t - T.rel2) * 2.6) * 0.18 : 0.06;
  return { x, y, rot, u };
}
function c8a_section(t) {
  const T = c8a_T(), tt = twos(t), D = C8A_DH, K = C8A_K, a = c8a_fall2(t);
  // the sky over the field: the tenth day, bright near the land
  { const g = X.createLinearGradient(0, -900, 0, 0); g.addColorStop(0, '#2a4a8a'); g.addColorStop(0.7, '#8ab0dc'); g.addColorStop(1, '#e8dcc0'); X.fillStyle = g; X.fillRect(-4000, -3000, 10000, 3000); }
  X.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 7; i++) { const cx = ((i * 640 + t * 26) % 4200) - 1100, cy = -260 - rnd(i * 3) * 380; ell(cx, cy, 170, 38); X.fill(); ell(cx + 70, cy - 22, 96, 32); X.fill(); }
  X.fillStyle = '#7a8aa0'; X.beginPath(); X.moveTo(-3000, 0); for (let x = -3000; x <= 5000; x += 60) X.lineTo(x, -40 - 34 * Math.abs(Math.sin(x * 0.0021 + 1)) - 16 * Math.sin(x * 0.007)); X.lineTo(5000, 0); X.fill();   // far hills
  birds(t, 3, -420, '#3a4a6a', 31);
  // the slab of earth: c7_battle's bands down to the dark (as c8_chains [deep])
  X.save(); X.beginPath(); X.rect(-4000, 0, 10000, 6000); X.clip();
  C8A_DBANDS.forEach(([y, c], k) => { X.fillStyle = c; X.beginPath(); X.moveTo(-4000, y); for (let x = -4000; x <= 6000; x += 80) X.lineTo(x, y + Math.sin(x * 0.004 + k) * 18); X.lineTo(6000, 6000); X.lineTo(-4000, 6000); X.fill(); });
  for (let i = 0; i < 170; i++) { const x = -1800 + rnd(i * 2.9) * 5500, y = 80 + rnd(i * 3.7) * (D - 60); ell(x, y, 16 + 22 * rnd(i), 8 + 10 * rnd(i * 2)); X.fillStyle = 'rgba(20,14,10,.35)'; X.fill(); }   // stones
  X.strokeStyle = '#3a2a1a'; X.lineWidth = 5; for (let i = 0; i < 40; i++) { const x = -1600 + rnd(i * 5.1) * 5200; if (Math.abs(x - 960) < 90) continue; const sw = Math.sin(tt * 0.8 + i) * 4; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + 30 * Math.sin(i) + sw, 90, x - 20 + sw, 150 + 80 * rnd(i)); X.stroke(); }   // roots
  for (let i = 0; i < 22; i++) { const x = -1400 + rnd(i * 3.3) * 4800, y = 700 + rnd(i * 7.7) * 600, p = 0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i));   // glowing veins
    X.strokeStyle = `rgba(255,150,70,${0.35 * p})`; X.lineWidth = 5; X.beginPath(); X.moveTo(x, y); for (let k = 1; k < 5; k++) X.lineTo(x + k * 44, y + Math.sin(i + k * 2) * 30); X.stroke(); }
  // more glowing veins and roots near the shaft, so the fall passes them (the same colours)
  for (let i = 0; i < 12; i++) { const y = 520 + i * 62, s = i % 2 ? 1 : -1, x = c8a_shaftX(y) + s * (60 + 120 * rnd(i * 5.3)), p = 0.4 + 0.6 * Math.abs(Math.sin(tt * 1.1 + i));
    X.strokeStyle = `rgba(255,150,70,${0.45 * p})`; X.lineWidth = 5; X.beginPath(); X.moveTo(x, y); for (let k = 1; k < 4; k++) X.lineTo(x + s * k * 40, y + Math.sin(i + k * 2) * 24); X.stroke(); }
  X.strokeStyle = '#3a2a1a'; X.lineWidth = 6; for (let i = 0; i < 6; i++) { const y = 40 + i * 40, s = i % 2 ? 1 : -1, x0 = c8a_shaftX(y) + s * 44, sw = Math.sin(tt * 1.4 + i) * 6; X.beginPath(); X.moveTo(x0, y); X.quadraticCurveTo(x0 + s * 50, y + 30, x0 + s * 30 + sw, y + 80 + 30 * rnd(i)); X.stroke(); }
  // Tartarus: the black pit, murky coils, a dull red glow at the bottom (c8_chains / c7_battle)
  c8a_pitPath(); X.fillStyle = '#05040a'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#140e0c'; X.stroke();
  X.save(); c8a_pitPath(); X.clip();
  for (let i = 0; i < 12; i++) { const cx = 300 + rnd(i * 3.1) * 1320 + Math.sin(t * 0.6 + i) * 30, cy = D + 220 + rnd(i * 5.7) * 500; X.strokeStyle = `rgba(70,50,90,${0.35 + 0.15 * Math.sin(tt + i)})`; X.lineWidth = 6;
    X.beginPath(); X.ellipse(cx, cy, 90 + 60 * rnd(i), 26 + 12 * rnd(i * 2), Math.sin(t * 0.3 + i) * 0.3, 0, Math.PI * 1.6); X.stroke(); }
  { const p = 0.45 + 0.1 * Math.sin(tt * 2), g = X.createRadialGradient(960, D + 800, 20, 960, D + 800, 700); g.addColorStop(0, `rgba(150,40,30,${0.55 * p})`); g.addColorStop(1, 'rgba(150,40,30,0)'); X.fillStyle = g; X.fillRect(160, D - 40, 1600, 1600); }
  X.restore();
  // the shaft: the zigzag crack opening under the anvil and running down to the pit (wider than c8_chains' line so the anvil fits)
  const cy = c8a_crackY(t);
  if (cy > 0) { X.save(); X.beginPath(); X.rect(-4000, -10, 10000, cy + 10); X.clip(); X.lineCap = 'round'; X.lineJoin = 'round';
    const path = () => { X.beginPath(); C8A_SHAFT.forEach((p, i) => (i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]))); };
    const wd = 0.4 + 0.6 * ease((t - T.crack) / 0.5);
    path(); X.lineWidth = 120 * wd; X.strokeStyle = 'rgba(20,12,8,.5)'; X.stroke(); path(); X.lineWidth = 78 * wd; X.strokeStyle = '#0c0806'; X.stroke(); path(); X.lineWidth = 5; X.strokeStyle = 'rgba(255,190,120,.4)'; X.stroke();
    X.restore();
    if (cy < D) { const tx = c8a_shaftX(cy); X.save(); X.lineCap = 'round'; for (let k = -1; k <= 1; k++) line(tx, cy - 6, tx + k * 26, cy + 34 + 10 * Math.abs(k), 6, '#0c0806'); X.restore(); }   // the crack's running tip
  }
  X.restore();
  X.fillStyle = mixHex('#3e5a2a', '#a89a6a', 0.4); X.fillRect(-4000, -4, 10000, 14);                      // the turf line
  c8a_sectionTop(t);
  // the anvil, falling down the shaft; grit and pebbles falling with it, speed lines above it; swallowed by the black of the pit
  const dk = clamp((a.y - (D + 30)) / 160);
  if (t > T.rel2) { for (let i = 0; i < 10; i++) { const ph = (tt * 1.6 + i / 10) % 1, yy = a.y - 140 + ph * 260; circ(c8a_shaftX(clamp(yy, 0, D)) + (rnd(i) - 0.5) * 50, yy, 3 + 2 * rnd(i * 3)); X.fillStyle = `rgba(150,120,80,${(1 - ph) * (1 - dk)})`; X.fill(); }
    const sp = clamp((t - T.rel2) / 0.8) * (1 - dk); X.save(); X.lineCap = 'round'; for (let i = 0; i < 7; i++) { const x = a.x + (i - 3) * 12, L = 60 + 60 * rnd(i * 3.3), y0 = a.y - 50 - ((t * 900 + rnd(i) * 200) % 200); X.strokeStyle = `rgba(255,220,170,${0.35 * sp})`; X.lineWidth = 2.5; X.beginPath(); X.moveTo(x, y0); X.lineTo(x, y0 - L); X.stroke(); } X.restore(); }
  c8a_anvil(a.x, a.y, C8A_S2, a.rot, { rim: 0.5 * (1 - dk), dark: dk });
  return a;
}
// the field on top of the section: Hesiod's knoll on the left (at the section's scale), the crater, the cracks running out on "Dropped"
function c8a_sectionTop(t) {
  const T = c8a_T(), K = C8A_K, tt = twos(t), px = C8A_X - (C8A_X - C8A_POET) * K, hy = x => -60 * K * Math.exp(-Math.pow((x - px) / (360 * K), 2)) + 4;
  P([[px - 360, 6], ...Array.from({ length: 21 }, (_, k) => { const x = px - 300 + k * 30; return [x, hy(x)]; }), [px + 360, 6]]); X.fillStyle = '#6a8a4a'; X.fill();
  X.strokeStyle = '#4e6e34'; X.lineWidth = 2; X.beginPath(); for (let i = 0; i < 160; i++) { const x = -400 + i * 18 + rnd(i) * 8, y = (Math.abs(x - px) < 300 ? hy(x) : 4) + 1, sw = Math.sin(tt * 2.4 - x * 0.01) * 3; X.moveTo(x, y); X.lineTo(x + sw, y - 6 - 5 * rnd(i * 3)); } X.stroke();
  ell(C8A_X, 6, 60, 9); X.fillStyle = '#1e160e'; X.fill();                                                 // the crater
  const cr = ease((t - T.crack) / 0.3); if (cr > 0) { X.save(); X.strokeStyle = '#120c08'; X.lineWidth = 4; X.lineCap = 'round';
    for (let k = 0; k < 6; k++) { const s = k % 2 ? 1 : -1, L = (60 + 50 * rnd(k * 3.1)) * cr; let x = C8A_X + s * 40, y = 4; X.beginPath(); X.moveTo(x, y); for (let j = 1; j <= 3; j++) { x += s * L / 3; y += (rnd(k * 7 + j) - 0.3) * 6; X.lineTo(x, y); } X.stroke(); } X.restore(); }
  c8a_puff(t, C8A_X, 4, T.crack, 0.7, 8, '176,160,128');
  // Hesiod, small, leans to look at the crack; his sheep startles and runs off left
  const lean = ease((t - T.crack - 0.1) / 0.35), sx2 = px + 70, sj = c8a_pulse(t, T.crack + 0.05, 0.3) * 18, run = clamp((t - T.crack - 0.2) / 1.4);
  c8a_sheep(t, sx2 - 400 * easeIn(run), hy(sx2) + 6, 0.42, run > 0, 3, { day: 0.8, headUp: 1, run: run > 0 ? 1 : 0, jump: sj });
  X.save(); X.translate(px, hy(px) + 3); X.rotate(0.12 * lean); X.translate(-px, -hy(px) - 3);
  c8a_poet(t, px, hy(px) + 3, 0.75 * K, { R: c8a_mixP('chin', [0.5, 0.3], lean), tilt: lerp(-0.1, 0.4, lean), lookUp: lerp(0, -1, lean), eyes: lean > 0.3 ? 'big' : 'open', brow: -0.6, mouth: lean > 0.3 ? 'O' : 'flat', blink: false });
  X.restore();
}

// --- [floor]: the black floor of Tartarus seen from high above; the five chained Titans of c8_chains kneeling round the anvil ---
const C8A_LAND = { x: 960, y: 640 };
// who (TITAN i or 'K'), x, y (knees on the floor), s, faces left; in back-to-front draw order
const C8A_TI = [
  { id: 'coeus', i: 1, x: 690, y: 740, s: 0.52, flip: false }, { id: 'crius', i: 2, x: 1240, y: 722, s: 0.52, flip: true },
  { id: 'iapetus', i: 4, x: 560, y: 842, s: 0.58, flip: false }, { id: 'hyperion', i: 3, x: 1404, y: 860, s: 0.58, flip: true },
  { id: 'kronos', i: 'K', x: 1150, y: 962, s: 0.56, flip: true } ];
const C8A_RING = C8A_TI.map(m => [m.x + (m.flip ? -1 : 1) * 118 * m.s, m.y + 4]);   // each Titan's floor ring, just in front of his knees
const C8A_LOOP = ['kronos', 'iapetus', 'coeus', 'crius', 'hyperion'];          // the long chain, ring to ring, round the anvil
const C8A_IRON = '#4a4a58';
// c8_chains's cuff and chain (called when that scene is loaded; these copies otherwise)
function c8a_cuffCopy(x, y, s, open = 0) {
  for (const k of [-1, 1]) { X.save(); X.translate(x, y); X.rotate(k * open * 0.9); X.beginPath(); X.ellipse(0, 0, 21 * s, 15 * s, 0, k < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, k < 0 ? Math.PI * 1.5 : Math.PI * 0.5);
    X.lineWidth = 12 * s; X.strokeStyle = '#1c1c24'; X.stroke(); X.lineWidth = 8 * s; X.strokeStyle = C8A_IRON; X.stroke(); X.restore(); }
  X.save(); X.beginPath(); X.ellipse(x, y, 21 * s, 15 * s, 0, Math.PI * 1.1, Math.PI * 1.5); X.lineWidth = 3 * s; X.strokeStyle = 'rgba(230,230,240,.55)'; X.stroke(); X.restore();
}
function c8a_chainCopy(x1, y1, x2, y2, sag, s = 0.5, col = '#5c5c66') {
  const L = Math.hypot(x2 - x1, y2 - y1) + sag, n = Math.max(2, Math.round(L / (22 * s))); X.save();
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + 4 * sag * u * (1 - u), du = 0.01, nx = lerp(x1, x2, u + du) - cx, ny = lerp(y1, y2, u + du) + 4 * sag * (u + du) * (1 - u - du) - cy;
    ell(cx, cy, 13 * s, 7.5 * s, Math.atan2(ny, nx) + (i % 2 ? Math.PI / 2 : 0)); X.lineWidth = 9 * s; X.strokeStyle = '#1c1c24'; X.stroke(); X.lineWidth = 5.5 * s; X.strokeStyle = col; X.stroke(); }
  X.restore();
}
const c8a_cuff = (...a) => (typeof c8c_cuff === 'function' ? c8c_cuff : c8a_cuffCopy)(...a);
const c8a_chain = (...a) => (typeof c8c_chain === 'function' ? c8c_chain : c8a_chainCopy)(...a);
// a hand closed round an arm (c8_chains's grip, copied): the palm on it, four fingers curling over, the thumb round the far side
function c8a_grip(x, y, a, s, col, k, close = 1) {
  const ol = shade(col, 0.32), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux; X.lineCap = 'round';
  ell(x, y, 11 * s, 9.5 * s, a); X.fillStyle = col; X.fill(); X.lineWidth = 3.2 * s; X.strokeStyle = ol; X.stroke();
  const th = [x - nx * k * 8 * s, y - ny * k * 8 * s], te = [x + ux * 12 * s - nx * k * lerp(16, 9, close) * s, y + uy * 12 * s - ny * k * lerp(16, 9, close) * s];
  line(th[0], th[1], te[0], te[1], 7.6 * s, ol); line(th[0], th[1], te[0], te[1], 4.8 * s, col);
  for (let f = 0; f < 4; f++) { const off = (f - 1.5) * 4.6 * s, p0 = [x + ux * 6 * s + nx * off, y + uy * 6 * s + ny * off], L = lerp(15, 10, close) * s, p1 = [p0[0] + ux * L * 0.6 + nx * k * L * 0.8 * close, p0[1] + uy * L * 0.6 + ny * k * L * 0.8 * close];
    line(p0[0], p0[1], p1[0], p1[1], 6.6 * s, ol); line(p0[0], p0[1], p1[0], p1[1], 4.2 * s, col); }
}
// one Titan at t: before the landing they stare up at the coming shadow; it lands, they flinch (forearms up, eyes shut, gasp), then
// lower their arms and stare at it; Coeus leans in toward it and Iapetus pulls him back by the arm; Kronos never flinches
function c8a_titanState(t, m, k) {
  const T = c8a_T(), kr = m.i === 'K', tt = twos(t), d = t - T.flinch - 0.03 * k;
  const fl = !kr && d > 0 ? Math.min(1, d / 0.12) * (1 - ease((t - T.lower - 0.03 * k) / 0.4)) : 0;
  let o = { eyes: 'big', mouth: 'O', brow: -0.8, lookUp: 1, tilt: -0.3, look: 0, x: m.x, y: m.y, lean: 0, jolt: 0 };
  if (t >= T.land2) { o.lookUp = -0.2; o.tilt = 0.12; o.look = 0.6; o.mouth = 'frown'; o.eyes = 'big'; }
  if (fl > 0.3) { o.eyes = 'closed'; o.mouth = d < 0.5 ? 'O' : 'frown'; o.brow = -1; o.tilt = 0.25; }
  if (!kr && d > 0 && d < 0.3) o.jolt = Math.sin(d * 34) * 6 * (1 - d / 0.3);
  const lap = [m.x + (m.flip ? -1 : 1) * 60 * m.s, m.y - 132 * m.s], drop = 62 * m.s, side = m.flip ? -1 : 1;
  const Lr = c8a_armTo(m.x, m.y, m.s, -1, lap[0] - 2 * side, lap[1], drop), Rr = c8a_armTo(m.x, m.y, m.s, 1, lap[0] + 10 * side, lap[1] + 2, drop);
  o.L = c8a_mixP(Lr, [0.3, -0.95], fl); o.R = c8a_mixP(Rr, [0.12, -0.98], fl);                  // forearms thrown up over the head
  if (m.id === 'coeus') { const lean = ease((t - T.lower - 0.1) / 0.4), pull = ease((t - T.grab - 0.16) / 0.3);   // leans toward it, is pulled back
    o.lean = 0.14 * lean * (1 - pull) - 0.1 * pull; o.x -= 26 * pull; if (pull > 0.3) { o.look = -0.6; o.brow = -1; o.eyes = 'big'; } }
  if (m.id === 'iapetus') { o.brow = -0.5; if (t > T.grab - 0.1) { o.brow = 0.4; o.mouth = 'frown'; o.look = 0.3; } }
  if (kr) { o.eyes = 'half'; o.mouth = 'flat'; o.brow = 1.1; o.lookUp = t < T.land2 ? 0.6 : -0.1; o.tilt = t < T.land2 ? -0.18 : 0.05;   // grim, unmoved
    const up = ease((t - T.kEyes) / 0.4); o.tilt = lerp(o.tilt, -0.16, up); o.lookUp = lerp(o.lookUp, 1, up); if (up > 0.4) o.eyes = 'open'; }
  o.fl = fl; o.blink = kr ? false : undefined;
  return o;
}
function c8a_drawTitan(t, m, k, extra = {}) {
  const st = c8a_titanState(t, m, k), x = st.x + st.jolt, y = st.y, R = extra.R || st.R;
  X.save(); X.translate(x, y); X.rotate(st.lean * (m.flip ? -1 : 1)); X.translate(-x, -y);
  const o = { t, x, y, s: m.s, flip: m.flip, pose: 'kneel', L: st.L, R, tilt: st.tilt, lookUp: st.lookUp, eyes: st.eyes, mouth: st.mouth, brow: c8a_brow(m.flip, st.brow), look: st.look, blink: st.blink, dim: m.i === 'K' ? 0 : 0.1 };
  const g = m.i === 'K' ? KRONOS({ ...o, crown: 'dark' }) : TITAN(m.i, o);
  const c = Math.cos(st.lean * (m.flip ? -1 : 1)), sn = Math.sin(st.lean * (m.flip ? -1 : 1)), xf = p => [x + (p[0] - x) * c - (p[1] - y) * sn, y + (p[0] - x) * sn + (p[1] - y) * c];
  const [a, b] = g.hands;                                                                           // the cuffs and the short chain between them
  c8a_chain(a[0], a[1] + 2, b[0], b[1] + 2, 6, m.s * 0.8); c8a_cuff(a[0] + 4 * m.s, a[1], m.s * 0.8); c8a_cuff(b[0] + 4 * m.s, b[1], m.s * 0.8);
  X.restore();
  g.hw = g.hands.map(xf); g.st = st; g.m = m; g.xf = xf; g.sh = xf([x - 58 * m.s, y - 290 * m.s + 62 * m.s + 12 * m.s]);   // his screen-left shoulder
  return g;
}
function c8a_floorSet(t) {                                                     // the red glow and purple murk of the pit (c8_chains), the light from the shaft
  const tt = twos(t), T = c8a_T();
  { const p = 0.45 + 0.1 * Math.sin(tt * 2), g = X.createRadialGradient(960, 640, 60, 960, 640, 1000); g.addColorStop(0, `rgba(150,40,30,${0.3 * p})`); g.addColorStop(1, 'rgba(150,40,30,0)'); X.fillStyle = g; X.fillRect(-500, -500, 2900, 2100); }
  for (let i = 0; i < 9; i++) { const cx = 100 + rnd(i * 3.1) * 1720 + Math.sin(t * 0.6 + i) * 30, cy = 120 + rnd(i * 5.7) * 900; if (Math.hypot(cx - 960, (cy - 640) * 1.6) < 260) continue;
    X.strokeStyle = `rgba(70,50,90,${0.32 + 0.14 * Math.sin(tt + i)})`; X.lineWidth = 6; X.beginPath(); X.ellipse(cx, cy, 90 + 60 * rnd(i), 26 + 12 * rnd(i * 2), Math.sin(t * 0.3 + i) * 0.3, 0, Math.PI * 1.6); X.stroke(); }
  const fl = c8a_pulse(t, T.land2, 0.6);                                       // the light from the shaft far above, flaring on the hit
  const g = X.createRadialGradient(960, 620, 30, 960, 620, 420); g.addColorStop(0, `rgba(255,220,170,${0.16 + 0.2 * fl})`); g.addColorStop(1, 'rgba(255,220,170,0)'); X.fillStyle = g; X.fillRect(540, 200, 840, 840);
}
function c8a_floor(t) {
  const T = c8a_T(), u = clamp((t - T.v_floor) / (T.land2 - T.v_floor));
  PLACES.tartarus_fall(t, { top: 1, light: 0.8, rings: C8A_RING,
    back: () => {
      c8a_floorSet(t);
      ell(C8A_LAND.x, C8A_LAND.y + 40, lerp(60, 130, u), lerp(20, 36, u)); X.fillStyle = `rgba(0,0,0,${t < T.land2 ? 0.25 + 0.45 * u : 0.7})`; X.fill();   // its shadow grows as it comes down
      if (t >= T.land2) { const cr = easeOut((t - T.land2) / 0.25); X.save(); X.lineCap = 'round'; X.lineJoin = 'round';   // the floor cracks under it: thin jagged splits in the stone
        for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2 + 0.3 + rnd(k) * 0.3, L = (90 + 110 * rnd(k * 2.1)) * cr, pts = [];
          for (let j = 0; j <= 5; j++) { const r = 80 + L * j / 5, aa = a + (rnd(k * 9 + j) - 0.5) * 0.35; pts.push([C8A_LAND.x + Math.cos(aa) * r, C8A_LAND.y + 40 + Math.sin(aa) * r * 0.32]); }
          for (const [lw, c] of [[5, 'rgba(120,100,80,.35)'], [2.5, 'rgba(0,0,0,.85)']]) { X.beginPath(); pts.forEach((p, i) => (i ? X.lineTo(...p) : X.moveTo(...p))); X.lineWidth = lw; X.strokeStyle = c; X.stroke(); } } X.restore(); }
      // the long chain lying on the floor, ring to ring round the anvil; it jumps when they flinch
      const jerk = c8a_pulse(t, T.flinch, 0.4);
      for (let k = 0; k < C8A_LOOP.length; k++) { const a = C8A_RING[C8A_TI.findIndex(m => m.id === C8A_LOOP[k])], b = C8A_RING[C8A_TI.findIndex(m => m.id === C8A_LOOP[(k + 1) % C8A_LOOP.length])];
        c8a_chain(a[0], a[1], b[0], b[1], 30 - 24 * jerk, 0.5); }
    },
    cast: () => {
      const g = {};
      // Coeus and Crius (back), then the anvil, then Iapetus, Hyperion and Kronos (front)
      for (const k of [0, 1]) g[C8A_TI[k].id] = c8a_drawTitan(t, C8A_TI[k], k);
      if (t >= T.land2) c8a_anvil(C8A_LAND.x, C8A_LAND.y, 0.8, 0.04, { rim: 0.45 + 0.4 * c8a_pulse(t, T.land2, 0.5), glint: c8a_pulse(t, T.land2 + 0.6, 0.5) });
      // Iapetus: his right hand reaches to Coeus's arm on "on the tenth", closes on it and pulls him back
      const ia = C8A_TI[2], reach = ease((t - T.grab) / 0.18), co = g.coeus, gp = co ? [co.sh[0] + 6, co.sh[1] + 34 * co.m.s] : null;
      let R = null; if (gp && reach > 0) { const st = c8a_titanState(t, ia, 2), lap = st.R; const tgt = c8a_armTo(ia.x, ia.y, ia.s, 1, gp[0], gp[1], 62 * ia.s); R = [lerp(poseOf(lap)[0], tgt[0], reach), lerp(poseOf(lap)[1], tgt[1], reach) - Math.sin(reach * Math.PI) * 0.12]; }
      g.iapetus = c8a_drawTitan(t, ia, 2, { R });
      if (gp && reach > 0.6) { const h = g.iapetus.hw[1], close = ease((t - T.grab - 0.12) / 0.18); c8a_grip(h[0], h[1], -0.5, ia.s * 1.6, '#e0b48c', 1, close); }
      for (const k of [3, 4]) g[C8A_TI[k].id] = c8a_drawTitan(t, C8A_TI[k], k);
      // each Titan's wrists chained down to his floor ring (taut and jerking when the arms fly up)
      C8A_TI.forEach((m, k) => { const tg = g[m.id]; if (!tg) return; const [a, b] = tg.hw, mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 4], r = C8A_RING[k], fl = tg.st.fl;
        c8a_chain(mid[0], mid[1], r[0], r[1] - 6, Math.max(2, 26 * (1 - fl) - 6 * c8a_pulse(t, T.flinch + 0.03 * k, 0.3)), m.s * 0.8); });
      return g;
    },
    front: () => {
      if (t < T.land2) { const s = lerp(2.6, 0.8, u * u), y = lerp(260, C8A_LAND.y, u * u);       // falling at the camera's eye
        c8a_anvil(C8A_LAND.x, y, s, 0.04 + (1 - u) * 0.2, { rim: 0.6, dark: 0.15 * (1 - u) }); }
      c8a_ringDust(t, C8A_LAND.x, C8A_LAND.y + 40, T.land2, 1.1, '120,108,96');
      const d = t - T.land2; if (d > 0 && d < 1.2) for (let i = 0; i < 12; i++) { const a = rnd(i * 3.3) * Math.PI * 2, r = 80 + (300 + 300 * rnd(i)) * easeOut(d / 0.7); circ(C8A_LAND.x + Math.cos(a) * r, C8A_LAND.y + 30 + Math.sin(a) * r * 0.4 - 60 * Math.sin(Math.min(1, d / 0.7) * Math.PI), 6 + 4 * rnd(i)); X.fillStyle = `rgba(60,52,46,${1 - d / 1.2})`; X.fill(); }   // grit thrown out
    } });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c8a_f = (z, x, y) => [z, x / 1920, y / 1080];
const C8A_F = {
  tag: [c8a_f(1.8, 470, 610), c8a_f(1.88, 520, 585)],                       // medium on Hesiod: a slow push and tilt up toward the glint
  anvil_sky: [c8a_f(1.0, 960, 540), c8a_f(1.04, 960, 560)],                 // wide: the column, following the anvil down
  land: [c8a_f(2.1, 960, 846), c8a_f(2.16, 960, 846)],                      // insert: the crash-in on the landing
  floor: [c8a_f(1.0, 960, 560), c8a_f(1.03, 960, 580)],                     // high wide on the floor of Tartarus (Hold)
  floor_in: c8a_f(1.12, 880, 640),                                           // a small push toward Iapetus and Coeus on "on the tenth" (Kronos still in frame)
};

// ---------- 4. views ----------
VIEW('c8_anvil.tag', (t, V) => {
  const T = c8a_T(); viewCam(t, V, C8A_F);
  let g = null; const sy = TF.SURF - (TF.SURF - GROUND);
  PLACES.tartarus_fall(t, { scroll: TF.SURF - GROUND, day: 0, moon: false, trees: false,
    sky: () => { const mx = 1500, my = 260; const gg = X.createRadialGradient(mx, my, 10, mx, my, 160); gg.addColorStop(0, 'rgba(240,236,220,.35)'); gg.addColorStop(1, 'rgba(240,236,220,0)'); X.fillStyle = gg; circ(mx, my, 160); X.fill(); circ(mx, my, 54); X.fillStyle = '#efe9d8'; X.fill();   // the moon
      for (let i = 0; i < 90; i++) { const x = -200 + rnd(i * 5.3) * 2300, y = 120 + rnd(i * 7.1) * 640, a = 0.4 + 0.6 * Math.abs(Math.sin(twos(t) * (0.8 + rnd(i)) + i)); circ(x + Math.sin(t * 0.05) * 10, y, 1.6 + 2 * rnd(i * 3)); X.fillStyle = `rgba(255,250,230,${a})`; X.fill(); } },   // stars turning slowly
    surface: (tt2, s2) => c8a_ground(t, s2),
    cast: () => {
      // the bronze glint among the stars on "anvil": the same anvil, tiny and far up, pointed at
      const gu = ease((t - T.glint0) / 0.25); if (gu > 0) { const tw = 0.6 + 0.4 * Math.abs(Math.sin(twos(t) * 3)); c8a_anvil(870, 470, 0.3 * Math.min(1.15, pop(t - T.glint0)), 0.05, { rim: 0.8, glint: tw }); }
      g = c8a_tagPeople(t, sy);
    } });
  screen(); placeCue(t, T.card, T.cardEnd, 'HESIOD', 'THEOGONY');
});
VIEW('c8_anvil.anvil_sky', (t, V) => {                                        // + beat land ("hit the earth"): a crash-in on the landing
  const T = c8a_T(), [kx, ky] = c8a_kick(t), F = C8A_F;
  const hh = t > T.rel && t < T.land ? handheld(t, 2.5, 5) : [0, 0];
  camPath(t, [[V.t, ...F.anvil_sky[0]], [T.crash0 - 0.02, ...F.anvil_sky[1]], [T.crash1, ...F.land[0]], [V.t1, ...F.land[1]]], kx + hh[0], ky + hh[1]);
  c8a_column(t); c8a_flash(t, T.land, 0.35); c8a_counter(t);
});
VIEW('c8_anvil.falling2', (t, V) => {                                         // + beat floor ("reach Tartarus"): the dive into the pit, the floor
  const T = c8a_T();
  if (t < T.v_floor) {
    const a = c8a_fall2(t), hh = handheld(t, 2, 9), D = C8A_DH;
    const fol = ease((t - T.rel2 + 0.1) / 0.6), cy = lerp(60, a.y + 70, fol), cx = lerp(960, a.x, fol);
    const dive = easeIn((t - T.pitIn + 0.25) / 0.45), z = lerp(lerp(1.3, 1.6, fol), 7, dive);
    c8a_ucam(z, cx, lerp(cy, a.y, dive), hh[0], hh[1]);
    c8a_section(t);
    if (dive > 0) { screen(); X.fillStyle = `rgba(3,2,4,${easeIn(dive)})`; X.fillRect(-10, -10, W + 20, H + 20); }   // swallowed by the dark
  } else {
    const [kx, ky] = c8a_kick(t), F = C8A_F.floor; camPath(t, [[T.v_floor, ...F[0]], [T.grab - 0.1, ...F[1]], [V.t1, ...C8A_F.floor_in]], kx, ky);
    c8a_floor(t); c8a_flash(t, T.land2, 0.3);
    const io = easeOut((t - T.v_floor) / 0.3); if (io < 1) { screen(); const g = X.createRadialGradient(960, 600, 40 + 1400 * io, 960, 600, 120 + 1500 * io); g.addColorStop(0, 'rgba(3,2,4,0)'); g.addColorStop(1, 'rgba(3,2,4,1)'); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20); }   // out of the dark onto the floor
  }
  c8a_counter(t);
});

// ---------- 5. sound (the @sound line; reaction sounds on the frame of the face that makes them) ----------
SHOT('c8_anvil', {
  plan(S) {
    const T = c8a_T(), tk = c8a_ticks();
    sfx(T.bleat + 0.05, 'sheep', 0.7);                                         // the near sheep lifts its head and bleats on "is that?"
    sfx(T.card + 0.02, 'pop-explainer', 0.28); typeTicks('THEOGONY', T.card + 0.32, 28, 0.2);   // the stone tag
    T.taps.forEach(tp => sfx(tp, 'heavy-grass-step', 0.7));                  // two taps of the staff on "measured it"
    sfx(T.glint0, 'sparkle-magic', 0.22);                                     // the bronze glint among the stars on "anvil"
    sfx(T.shine, 'sparkle-magic', 0.25);                                      // it glints on "bronze"
    sfx(T.rel, 'impact-whoosh-deep', 0.6);                                    // the long fall begins on "dropped"
    sfx(T.cnt0, 'pop-explainer', 0.25);                                       // DAYS 1
    sfx(T.nine, 'short-wind-swoosh', 0.5);                                    // through the clouds on "nine days and nights"
    tk.a.forEach(([ts, n]) => { if (n < 10) sfx(ts, 'wall-clock-tick', 0.22); });   // a tick on each new day
    sfx(T.land - 0.25, 'whoosh-fast', 0.25);                                   // the crash-in
    sfx(T.land, 'impact-cinematic-big', 0.75); sfx(T.land + 0.01, 'god-fist', 0.7); sfx(T.land + 0.03, 'debris-fall', 0.45);   // "hit the earth"
    sfx(T.land + 0.12, 'sheep', 0.6);                                         // the sheep by the landing bleats as it bolts
    sfx(T.land + 0.05, 'stamp-thud', 0.3);                                    // DAYS 10
    sfx(T.crack, 'rock-crack', 0.85);                                         // the field cracks open on "Dropped"
    sfx(T.cnt2, 'pop-explainer', 0.22);                                       // the counter restarts
    sfx(T.rel2, 'whoosh-fast', 0.35);                                         // it drops into the shaft
    sfx(T.more, 'debris-fall', 0.6);                                          // grit and stones falling with it on "nine more"
    tk.b.forEach(([ts, n]) => { if (n < 10) sfx(ts, 'wall-clock-tick', 0.2); });
    // the dive into the dark
    sfx(T.land2, 'hammer-slam', 0.9); sfx(T.land2 + 0.02, 'church-bell-hit', 0.22);   // bronze on the floor of Tartarus, "reach Tartarus"
    sfx(T.flinch + 0.03, 'chains', 0.8);                                      // their chains jerk as they flinch
    sfx(T.flinch + 0.06, 'gasp-male', 0.75);                                  // the Titans gasp (mouths open, eyes shut)
    sfx(T.land2 + 0.05, 'stamp-thud', 0.3);                                   // DAYS 10
    sfx(T.grab + 0.12, 'robes-rustle', 1.0);                                  // Iapetus's hand closes on Coeus's arm and pulls him back
  },
  amb: (() => { const T = c8a_T(); return [{ name: 'wind-hills', gain: 0.16, t0: T.t0, t1: T.v_falling2 + 0.5 }, { name: 'suspense-ambience', gain: 0.12, t0: T.v_falling2, t1: T.t1 }]; })(),
});
