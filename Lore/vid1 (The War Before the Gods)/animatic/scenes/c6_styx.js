// c6_styx (olympus_hall, slope + rich), script v2.1: "The first to answer was Styx, the goddess of a great river. Her father Oceanus
// had advised her to come. She came with her four children: Zeal, Victory, Power and Force. Zeus now had Victory on his side, in person.
// In return, Zeus kept his word. He made her river the great oath of the gods, the one they all swore by. Her four children lived with
// him ever after, and went wherever he led."
// Round 2 (30 Nov), rebuilt on the v2.1 block in the approach of the pilot c4_first (every story word gets a face change, every action a
// reaction from the other side, reaction sounds on the face's frame). The hall (places.js olympus_hall, slope 1, rich 1): the open left
// end onto the mountain, the cloud sea, the far Ocean band with old Oceanus chest-deep in it, dark Othrys far off on the left, eagles
// circling below, Styx's river winding up the shoulder into the tall marble basin at the hall's edge (OLY_RIM), the throne on its dais.
// Staging: Styx walks up the path out of the mist with her four children trailing her; Zeus waits on the dais's left end (x 1290), his
// five brothers and sisters along the dais to his right. [first] wide following her; [father] over her shoulder to the far Ocean: Oceanus
// lifts a dripping hand and nods, she nods back; [four] she reaches the top and bows, Zeus opens a hand in welcome, the children step out
// from behind her robe (tags two at a time) and each plays its name; [nike] Victory dashes up the steps to Zeus's side and spreads her
// wings, he looks down at her; [deadpan] close-up, his slow blink, then hand on heart and a nod to Styx; [oath] he walks down to the basin
// and lays his palm on the water, light runs down the river to the horizon, Styx bows; [swear] the five on the dais raise their right
// hands to the glowing water; beat [kids]: pull out wide, the children run to their places by the throne; [follow] Zeus walks to the
// hall's edge and looks out at Othrys, the children fall in at his heels, Victory hovering at his shoulder; Styx watches, proud.
// Lore (Theogony 383-403): Styx came first, on her father's advice, with Zelos, Nike, Kratos and Bia; Zeus made her the great oath of
// the gods and her children live with him always. The glowing basin is our picture for the oath (noted for the owner). No Iris, no jug.
// Layout: 1 word times, 2 the world as pure functions of t (every view draws c6s_place), 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c6s_t = null;
function c6s_T() {
  if (c6s_t) return c6s_t;
  const sh = TL.shots.find(s => s.id === 'c6_styx'), w = (p, n = 1) => wordAt(p, n, sh.t0), vw = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, first: w('The first'), styx: w('Styx'), goddess: w('goddess'), great: w('great river'), river: w('river'),
    father: w('Her father'), ocean: w('Oceanus'), advised: w('advised'), come: w('to come'),
    came: w('She came'), came2: w('came'), four: w('four children'), children: w('children'), zeal: w('Zeal'), victory: w('Victory'), power: w('Power'), force: w('Force'),
    now: w('Zeus now'), vside: w('Victory on'), side: w('side'), person: w('in person'), ret: w('In return'), kept: w('kept his word'), word: w('word'),
    made: w('He made'), oath: w('great oath'), gods: w('of the gods'), one: w('the one they'), swore: w('swore by'), lived: w('lived'),
    ever: w('ever after'), went: w('went wherever'), wherever: w('wherever'), led: w('led') };
  for (const n of ['first', 'father', 'four', 'nike', 'deadpan', 'oath', 'swear', 'follow']) { T['v_' + n] = vw(n).t; T['e_' + n] = vw(n).t1; }
  T.b_kids = vw('swear').beats.find(b => b.v === 'kids').t;
  // Styx: walks up out of the mist (first), stops and looks back (father), the last steps and the bow (four), steps aside (kids)
  T.stop1 = T.v_father + 0.15; T.turnB = T.father + 0.16; T.lift = T.advised + 0.04; T.onod = T.advised + 0.5; T.snod = T.come + 0.04; T.turnF = T.come + 0.3;
  T.walk2a = T.turnF + 0.04; T.walk2b = T.came2 - 0.04; T.bow = T.came2 + 0.02; T.present = T.children - 0.05;
  T.fill = T.walk2b + 0.25;                                          // the river reaches the basin just after she does
  // the children step out from behind her robe: two on "children" (ZEAL, VICTORY), two just before "Power" (POWER, FORCE)
  T.so = [T.children + 0.12, T.children + 0.26, T.power - 0.36, T.power - 0.24];   // Zeal, Victory, Power, Force
  T.tagA = T.children + 0.3; T.tagA2 = T.tagA + 0.1; T.tagAEnd = T.power - 0.32; T.tagB = T.tagAEnd + 0.26; T.tagB2 = T.tagB + 0.1; T.tagBEnd = T.e_four - 0.04;
  T.tagS = T.styx + 0.02; T.tagSEnd = T.e_first - 0.12; T.tagO = T.ocean + 0.02; T.tagOEnd = T.e_father - 0.12;
  // Victory dashes up to Zeus; the deadpan; hand on heart
  T.dash0 = T.now + 0.1; T.dash1 = T.vside - 0.02; T.blink0 = T.person + 0.1; T.blink1 = T.blink0 + 0.5; T.lookS = T.ret + 0.06; T.heart = T.kept + 0.02; T.znod = T.word - 0.1;
  // the oath: down to the basin, palm on the water on "great oath", the light runs down to the horizon
  T.zw0 = T.word + 0.32; T.zw1 = T.oath - 0.2; T.palm = T.oath + 0.02; T.sib0 = T.made + 0.08; T.sib1 = T.sib0 + 0.9; T.sbow = T.oath + 0.08;
  T.raise = T.swore - 0.02;
  // the children's places (beat kids), then the edge (follow)
  T.kb = T.b_kids; T.lift2 = T.kb + 0.02; T.back0 = T.kb + 0.12; T.back1 = T.back0 + 0.7; T.zturn = T.kb + 0.05; T.znod2 = T.lived + 0.05;
  T.ze0 = T.ever + 0.18; T.ze1 = T.ze0 + 0.85; T.fall = T.wherever - 0.06; T.raiseB = T.led + 0.02;
  return (c6s_t = T);
}

// ---------- 2. the world ----------
const C6S_S = { styx: 0.56, zeus: 0.6, god: 0.6 };
const C6S_ZDAIS = 1290, C6S_ZBASIN = 1132, C6S_ZEDGE = 966;                                   // Zeus: on the dais, at the basin, at the hall's edge
const C6S_SX = [140, 800, 900, 866];                                                     // Styx: from the mist, the look back, the top of the path, aside
// the four children: walk offset behind her (off, dz), huddle behind her robe, slot after stepping out, place by the throne, place at his heels
const C6S_KIDS = [
  { id: 'zeal', i: 0, s: 0.32, hair: '#6a2a18', off: -50, dz: 14, hud: -22, hdz: -6, slot: 845, sdz: 14, place: 1198, pdz: 0, heel: 1086, edz: 26 },
  { id: 'victory', i: 1, s: 0.30, hair: '#8a5a22', hairLong: '#8a5a22', off: -88, dz: 22, hud: -8, hdz: -8, slot: 966, sdz: 18, place: 1485, pdz: 0, heel: 1030, edz: 10 },
  { id: 'power', i: 2, s: 0.35, hair: '#1a1a1a', off: -128, dz: 6, hud: -34, hdz: -10, slot: 805, sdz: 8, place: 1172, pdz: 22, heel: 1040, edz: 18 },
  { id: 'force', i: 3, s: 0.34, hair: '#202024', hairLong: '#202024', off: -170, dz: 18, hud: -46, hdz: -12, slot: 767, sdz: 20, place: 1238, pdz: 0, heel: 1132, edz: 12 }];
const C6S_VIC_STEP = 1250;                                                                // Victory at Zeus's side on the tread below him
// the five on the dais (start x, then a step forward on "He made"), all facing left
const C6S_SIBS = [
  { f: HESTIA, x0: 1405, x1: 1370, seed: 101 }, { f: HERA, x0: 1640, x1: 1630, seed: 103 }, { f: DEMETER, x0: 1560, x1: 1545, seed: 102 },   // left to right Hestia, Demeter, Hera, Poseidon, Hades (c6_call's order)
  { f: POSEIDON, x0: 1795, x1: 1785, seed: 105 }, { f: HADES, x0: 1885, x1: 1875, seed: 104 }];   // Hestia left of the throne, Hera + Demeter right of it, the brothers on the floor by the right column
function c6s_sy(x, i) { return OLY_GROUND_Y(x) - 2 + i % 2 * 3; }                          // the five stand on narrow treads: exact ground, no smoothing
const C6S_OC = { x: 690, y: 780, s: 0.8 };                                                // Oceanus in the Ocean band (layer 0.25 coordinates), chest-deep at y 640

// eased keys: K = [[t, v], ...]; a third element 'l' makes the segment into that key linear (a steady walk)
function c6s_k(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t <= b[0]) { const u = clamp((t - a[0]) / Math.max(1e-6, b[0] - a[0])); return lerp(a[1], b[1], b[2] === 'l' ? u : ease(u)); } }
  return K[K.length - 1][1];
}
const c6s_bump = (t, t0, d = 0.45) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; };
const c6s_hold = (t, t0, t1, r = 0.3) => clamp((t - t0) / r) * (1 - clamp((t - t1) / r));       // 0 -> 1 from t0, back to 0 from t1
function c6s_gy(x, dz = 0) { let s = 0; for (let k = -3; k <= 3; k++) s += OLY_GROUND_Y(x + k * 8); return s / 7 + dz; }   // treads smoothed
// the arm vector (arm lengths, as god() takes it) that puts the hand of a figure at (x, y, s) on world point (tx, ty)
function c6s_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// brows: a frown of v (0..1) for a figure facing left (flip) or right (the cast's sign flips with the facing)
const c6s_frown = (v, flip) => (flip ? v : -v);
// a walker's speed (px/s) at t from its x(t)
function c6s_speed(fx, t) { return Math.abs(fx(t + 0.04) - fx(t - 0.04)) / 0.08; }
// a body bow: the figure drawn twice, below the waist upright and above it rotated about the waist (c5_grows's method)
const c6s_rotP = (p, cx, cy, a) => [cx + (p[0] - cx) * Math.cos(a) - (p[1] - cy) * Math.sin(a), cy + (p[0] - cx) * Math.sin(a) + (p[1] - cy) * Math.cos(a)];
function c6s_bow(draw, x, y, s, ang, f, robe) {
  if (ang < 0.01) return draw();
  const px = x, py = y - 182 * s;
  X.save(); X.beginPath(); X.rect(x - 400 * s, py - 2, 800 * s, 1000); X.clip(); draw(); X.restore();
  circ(px, py, 62 * s); X.fillStyle = robe; X.fill();
  X.save(); X.translate(px, py); X.rotate(ang * f); X.translate(-px, -py); X.beginPath(); X.rect(x - 500 * s, py - 1200, 1000 * s, 1202); X.clip(); const g = draw(); X.restore();
  const a = ang * f; return { ...g, head: c6s_rotP(g.head, px, py, a), hands: g.hands.map(h => c6s_rotP(h, px, py, a)), mouth: c6s_rotP(g.mouth, px, py, a) };
}
function c6s_handDot(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }

// --- Styx ---
function c6s_styxX(t) { const T = c6s_T(), S = C6S_SX; return c6s_k(t, [[T.t0, S[0]], [T.stop1, S[1], 'l'], [T.walk2a, S[1]], [T.walk2b, S[2]], [T.back0, S[2]], [T.back1, S[3]]]); }
function c6s_styx(t) {
  const T = c6s_T(), s = C6S_S.styx, x = c6s_styxX(t), y = c6s_gy(x, 4), sp = c6s_speed(c6s_styxX, t);
  const back = t > T.turnB && t < T.turnF, flip = back || (t > T.back0 && t < T.back1 - 0.1);      // she looks back at her father; steps back down the path
  const bow = 0.24 * c6s_hold(t, T.bow, T.bow + 0.55, 0.3) + 0.26 * c6s_hold(t, T.sbow, T.sbow + 0.6, 0.3);
  let look = 0.4, lookUp = 0.35, mouth = 'flat', brow = c6s_frown(0.45, flip), eyes = 'open', tilt = 0;
  if (t < T.stop1) { lookUp = t > T.river && t < T.river + 0.7 ? -0.7 : 0.45; mouth = t > T.great ? 'smile' : 'flat'; tilt = -0.08 * c6s_hold(t, T.styx, T.styx + 0.8); }   // up at the hall; down at her river on "river"
  else if (back) { lookUp = 0.5; look = 0.6; brow = 0; mouth = t > T.lift ? 'smile' : 'flat'; tilt = 0.22 * c6s_bump(t, T.snod, 0.5); }                                    // to her father, then a nod
  else if (t < T.v_nike) { lookUp = 0.5; brow = c6s_frown(0.2, false); mouth = t > T.bow + 0.4 ? 'smile' : 'flat'; eyes = c6s_hold(t, T.bow + 0.05, T.bow + 0.5, 0.1) > 0.5 ? 'half' : 'open';
    if (t > T.present && t < T.e_four) look = [T.zeal, T.victory, T.power, T.force].some(a => t > a && t < a + 0.35) ? -0.6 : 0.3; }
  else if (t < T.v_oath) { lookUp = 0.75; brow = 0; mouth = 'smile'; }                                                          // watching Victory run up to him
  else if (t < T.kb) { lookUp = t < T.palm ? 0.3 : 0.1; brow = 0; mouth = t > T.sbow + 0.7 ? 'smile' : 'flat'; eyes = c6s_hold(t, T.sbow, T.sbow + 0.6, 0.1) > 0.5 ? 'closed' : 'open'; tilt = -0.1 * clamp((t - T.sbow - 0.8) / 0.4); }   // bows as the river lights, then chin up, proud
  else { lookUp = 0.25; brow = 0; mouth = 'smile'; tilt = 0.2 * c6s_bump(t, T.went, 0.55); look = flip ? 0.4 : 0.5; }
  // hands: at her sides walking; folded at her waist; on "children" her near arm sweeps back to present them; a hand on her chest after the oath
  const wx = x + (flip ? -8 : 8) * s, wy = y - 150 * s;
  const fold = c6s_arm(x, y, s, -1, wx - 8, wy - 6), foldR = c6s_arm(x, y, s, 1, wx + 8, wy - 2), chest = c6s_arm(x, y, s, 1, x + 14 * s, y - 250 * s);
  const L = poseAt(t, [[0, 'rest'], [T.walk2b + 0.02, fold], [T.present, 'present'], [T.present + 1.15, fold]], 0.35);
  const R = poseAt(t, [[0, 'rest'], [T.walk2b + 0.02, foldR], [T.sbow + 0.75, chest], [T.kb + 0.2, foldR]], 0.35);
  const walk = sp > 15 ? Math.min(2.6, sp / (95 * s)) : 0;
  const draw = () => STYX({ t, x, y, s, flip, L, R, look, lookUp, mouth, brow, eyes, tilt: tilt + bow * 0.6, walk, seed: 111 });
  const g = c6s_bow(draw, x, y, s, bow, flip ? -1 : 1, '#2a3a5a'); g.x = x; g.y = y; return g;
}

// --- the children ---
function c6s_kidX(t, K) {
  const T = c6s_T(), sx = c6s_styxX(t);
  if (t < T.stop1) return sx + K.off;
  if (t < T.walk2a) return C6S_SX[1] + K.off;
  if (t < T.so[K.i]) return lerp(C6S_SX[1] + K.off, C6S_SX[2] + K.hud, ease((t - T.walk2a) / (T.walk2b + 0.06 - T.walk2a)));
  let x = lerp(C6S_SX[2] + K.hud, K.slot, ease((t - T.so[K.i]) / 0.34));
  if (K.id === 'victory') { x = c6s_k(t, [[T.so[1], x], [T.dash0, K.slot], [T.dash1, C6S_VIC_STEP], [T.lift2 + 0.1, C6S_VIC_STEP], [T.lift2 + 0.85, K.place], [T.fall, K.place], [T.fall + 0.7, c6s_zeusX(t) + 100]]);
    return t > T.fall + 0.7 ? c6s_zeusX(t) + 100 : x; }
  const kb = T.kb + [0.06, 0, 0, 0.14][K.i], k1 = kb + [1.15, 0, 1.0, 1.3][K.i];
  return c6s_k(t, [[kb, x], [k1, K.place], [T.fall + K.i * 0.05, K.place], [T.fall + K.i * 0.05 + 0.72, K.heel]]);
}
function c6s_kidDz(t, K) {
  const T = c6s_T();
  if (t < T.walk2a) return K.dz;
  if (t < T.so[K.i]) return lerp(K.dz, K.hdz, ease((t - T.walk2a) / 0.5));
  if (K.id === 'victory') return t < T.dash0 ? lerp(K.hdz, K.sdz, ease((t - T.so[1]) / 0.34)) : t < T.fall ? lerp(K.sdz, 0, ease((t - T.dash0) / 0.5)) : lerp(0, K.edz, ease((t - T.fall) / 0.6));
  const d = lerp(K.hdz, K.sdz, ease((t - T.so[K.i]) / 0.34)), kb = T.kb + 0.1;
  if (t < kb) return d;
  if (t < T.fall) return K.id === 'power' ? lerp(K.sdz, K.pdz, ease((t - kb) / 0.6)) : lerp(K.sdz, 26, c6s_hold(t, kb, kb + 0.75, 0.3)) * (1 - clamp((t - kb - 0.9) / 0.3)) + K.pdz * clamp((t - kb - 0.9) / 0.3);   // they run in front of everyone
  return lerp(K.pdz, K.edz, ease((t - T.fall) / 0.5));
}
// Victory's wings: two small feathered wings behind her shoulders (spread 0 folded .. 1 wide; flap beats them)
function c6s_wings(x, sy, s, spread, flap, flip) {
  const f = flip ? -1 : 1; X.save(); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const L = (130 + 120 * spread) * s;
    X.save(); X.translate(x + k * 22 * s, sy + 18 * s); X.rotate(-k * (0.62 - 0.5 * spread + flap * 0.4)); X.scale(k, 1);
    P([[0, 0], [L * 0.35, -L * 0.42], [L * 0.75, -L * 0.62], [L, -L * 0.58], [L * 0.86, -L * 0.36], [L * 0.94, -L * 0.24], [L * 0.7, -L * 0.1], [L * 0.76, L * 0.02], [L * 0.45, L * 0.06], [L * 0.2, L * 0.16]]);
    X.fillStyle = '#f6e9b8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#b8963a'; X.stroke();
    for (const u of [0.45, 0.65, 0.82]) line(L * u * 0.6, -L * u * 0.2, L * u, -L * u * 0.48, 3 * s, '#d8bc6a');
    X.restore(); }
  X.restore();
}
function c6s_kid(t, K) {
  const T = c6s_T(), s = K.s, fx = tt => c6s_kidX(tt, K), x = fx(t), sp = c6s_speed(fx, t), dir = Math.sign(fx(t + 0.05) - fx(t - 0.05));
  let lift = 0, flap = 0, spread = 0.15;
  const ground = c6s_gy(x, c6s_kidDz(t, K));
  // facing: by the way they move; looking back at their grandfather in [father]; after Zeus at the end
  let flip = dir < 0 && sp > 15 ? true : dir > 0 && sp > 15 ? false : null;
  if (flip === null) { if (t > T.turnB + 0.1 + K.i * 0.12 && t < T.turnF + K.i * 0.06) flip = true;
    else if (t > T.kb + 0.2 && t < T.fall) flip = K.id !== 'victory' ? true : true;
    else if (t >= T.fall) flip = true;
    else flip = false; }
  if (K.id === 'victory') {
    if (t > T.dash0 && t < T.dash1 + 0.05) { const u = clamp((t - T.dash0) / (T.dash1 - T.dash0)); lift = Math.abs(Math.sin(u * Math.PI * 2)) * 34; flap = Math.max(0, Math.sin(twos(t) * 30)); spread = 0.6; }
    if (t > T.lift2 + 0.1 && t < T.lift2 + 0.9) { const u = clamp((t - T.lift2 - 0.1) / 0.75); lift = Math.sin(u * Math.PI) * 110; flap = Math.max(0, Math.sin(twos(t) * 28)); spread = 0.8; }
    if (t > T.fall && t < T.fall + 0.7) { const u = clamp((t - T.fall) / 0.7); lift = lerp(0, 108, easeOut(u)) + Math.sin(u * Math.PI) * 40; flap = Math.max(0, Math.sin(twos(t) * 28)); spread = 0.8; }
    if (t >= T.fall + 0.7) { lift = 108 + Math.sin(t * 3.2) * 6; flap = Math.max(0, Math.sin(twos(t) * 16)) * 0.7; spread = 0.85; }      // hovering at his shoulder
    if (t > T.victory - 0.02 && t < T.dash0) spread = Math.max(spread, c6s_hold(t, T.victory, T.victory + 1.0, 0.2));                  // wings flick open on her name
    if (t > T.dash1 - 0.02 && t < T.fall) spread = Math.max(spread, 0.25 + 0.75 * c6s_hold(t, T.vside, T.ret + 0.4, 0.15));             // spread wide at his side
    if (t > T.kb + 0.95 && t < T.fall) spread = Math.max(spread, 0.55);
    if (flip === null || (t > T.dash1 && t < T.kb)) flip = false;                                                                   // at his side she faces him
  }
  // faces and arms: each plays its name; then they watch the oath; then they follow
  let L = 'rest', R = 'rest', mouth = 'flat', eyes = 'open', brow = 0, look = 0.3, lookUp = 0.3, tilt = 0, stamp = 0;
  const A = [T.zeal, T.victory, T.power, T.force][K.i];
  if (K.id === 'zeal') { brow = c6s_frown(0.6, flip); mouth = t > A && t < A + 0.9 ? 'smile' : 'flat';
    R = poseAt(t, [[0, 'rest'], [A - 0.05, [0.3, -0.95]], [A + 0.8, 'rest'], [T.palm + 0.4, [0.95, 0.1]], [T.palm + 1.3, 'rest']], 0.25); L = poseAt(t, [[0, 'rest'], [A - 0.05, 'fist'], [A + 0.8, 'rest']], 0.25);
    lift += 10 * c6s_bump(t, A, 0.32); }
  if (K.id === 'victory') { mouth = 'smile'; tilt = t > A && t < A + 0.9 ? -0.12 : 0;
    if (t > T.dash1 - 0.05 && t < T.kb) { L = 'hips'; R = 'hips'; tilt = -0.14; lookUp = 0.8; look = 0.5;
      if (t > T.blink0 && t < T.blink0 + 0.55) eyes = 'closed'; if (t > T.blink0 + 0.55 && t < T.lookS) { tilt = 0.12; mouth = 'O'; } }   // she blinks back, a little puzzled
    else if (t < T.dash0) { R = poseAt(t, [[0, 'rest'], [T.advised - 0.05, 'wave'], [T.come + 0.3, 'rest'], [A - 0.05, 'cheer'], [A + 0.8, 'rest']], 0.25); L = poseAt(t, [[0, 'rest'], [A - 0.05, 'cheer'], [A + 0.8, 'rest']], 0.25); } }
  if (K.id === 'power') { mouth = t > A ? 'smile' : 'flat'; eyes = t > A && t < A + 1.2 ? 'half' : 'open';
    L = poseAt(t, [[0, 'rest'], [A - 0.08, 'hips'], [A + 1.1, 'rest']], 0.3); R = L; tilt = -0.1 * c6s_hold(t, A, A + 1.0); }
  if (K.id === 'force') { brow = c6s_frown(0.85, flip); mouth = 'frown';
    L = poseAt(t, [[0, 'rest'], [A - 0.12, 'fist'], [A + 1.0, 'rest']], 0.22); R = L; stamp = 9 * c6s_bump(t, A - 0.16, 0.24); }
  if (t > T.v_father && t < T.turnF + 0.2) { lookUp = 0.6; look = 0.5; }                                                         // up at their grandfather far off
  if (t > T.v_oath && t < T.kb) { lookUp = t > T.palm ? -0.2 : 0.5; mouth = t > T.palm ? 'O' : mouth; eyes = t > T.palm && t < T.palm + 1.5 ? 'big' : eyes; brow = 0; }   // the light!
  if (t > T.kb && K.id !== 'victory') { mouth = 'smile'; brow = K.id === 'force' ? c6s_frown(0.4, flip) : 0; lookUp = 0.5; }
  if (t > T.fall) { lookUp = 0.2; look = 0.4; brow = c6s_frown(K.id === 'force' ? 0.6 : 0.35, flip); mouth = K.id === 'zeal' ? 'smile' : 'flat'; }
  const y = ground - lift, walk = lift < 2 && sp > 15 ? Math.min(3.6, sp / (90 * s)) : 0;
  if (K.id === 'victory' && (lift > 2 || spread > 0.2)) c6s_wings(x, y - 290 * s + 10 * s, s, spread, flap, flip);
  const g = STYXCHILD(K.i, { t, x, y: y - stamp, s, flip, L, R, walk, look, lookUp, mouth, eyes, brow, tilt, hair: K.hair, hairLong: K.hairLong, seed: 112 + K.i });
  if (lift > 2) { ell(x, ground + 4, 26 * s / 0.3 * (1 - clamp(lift / 220) * 0.5), 4); X.fillStyle = 'rgba(0,0,0,.14)'; X.fill(); }   // her shadow while she flies
  if (K.id === 'force') { const d = t - A + 0.04; if (d > 0 && d < 0.6) for (let j = 0; j < 7; j++) { const a = Math.PI * (1.02 + j * 0.16); circ(x + Math.cos(a) * (14 + 60 * d), ground - 2 + Math.sin(a) * 30 * d, 5 * (1 - d / 0.6)); X.fillStyle = 'rgba(200,190,170,.85)'; X.fill(); } }   // the stamp's dust
  if (K.id === 'zeal') { const d = t - A; if (d > 0 && d < 0.5) for (let j = 0; j < 3; j++) { const a = -Math.PI / 2 + (j - 1) * 0.6; line(g.hands[1][0] + Math.cos(a) * 14, g.hands[1][1] + Math.sin(a) * 14, g.hands[1][0] + Math.cos(a) * (24 + 20 * d), g.hands[1][1] + Math.sin(a) * (24 + 20 * d), 3, '#c8372b', 1 - d / 0.5); } }   // the fist's punch lines
  g.x = x; g.y = ground; return g;
}

// --- Zeus ---
function c6s_zeusX(t) { const T = c6s_T(); return c6s_k(t, [[T.zw0, C6S_ZDAIS], [T.zw1, C6S_ZBASIN], [T.ze0, C6S_ZBASIN], [T.ze1, C6S_ZEDGE]]); }
function c6s_zeusDz(t) { const T = c6s_T(); return c6s_k(t, [[T.ze0, 0], [T.ze0 + 0.4, 24], [T.ze1, 10]]); }
function c6s_bolt(t, g, s, rot, flare) {
  const [hx, hy] = g.hands[1]; BOLT(t, hx, hy + 2 * s, s * 1.15, rot, { flare });
  c6s_handDot(hx, hy, s, '#e8c09a');
}
function c6s_zeus(t) {
  const T = c6s_T(), s = C6S_S.zeus, x = c6s_zeusX(t), y = c6s_gy(x, c6s_zeusDz(t)), sp = c6s_speed(c6s_zeusX, t);
  const flip = !(t > T.zturn + 0.1 && t < T.ze0 - 0.05);                                       // faces left, except while he watches the children take their places
  let look = -0.6, lookUp = -0.2, mouth = 'smile', brow = 0, eyes = 'open', blink = true, tilt = 0;
  if (t < T.v_four) { look = -1; lookUp = -0.3; mouth = t > T.first ? 'smile' : 'flat'; tilt = 0.06 * c6s_hold(t, T.first, T.first + 1.2); }   // he sees her come up the path
  else if (t < T.dash1 - 0.1) { look = -1; lookUp = -0.35; tilt = 0.18 * c6s_bump(t, T.bow + 0.05, 0.5); brow = [T.zeal, T.victory, T.power, T.force].some(a => t > a && t < a + 0.5) ? c6s_frown(-0.5, true) : 0; }   // brows up at each child
  else if (t < T.v_deadpan) { look = -0.3; lookUp = -0.9; mouth = 'smile'; brow = c6s_frown(-0.4, true); }                                                 // down at Victory by his side
  else if (t < T.lookS) { look = -0.2; lookUp = -0.9; mouth = 'flat'; blink = false; brow = 0;                                                             // the slow deadpan blink
    const u = t - T.blink0; eyes = u > 0.12 && u < 0.42 ? 'closed' : u > 0 && u < 0.54 ? 'half' : 'open'; }
  else if (t < T.v_oath) { look = -1; lookUp = -0.25; mouth = 'flat'; brow = c6s_frown(0.25, true); tilt = 0.22 * c6s_bump(t, T.znod, 0.5); }              // serious: to Styx, the nod
  else if (t < T.kb) { look = -0.8; lookUp = t > T.zw1 && t < T.palm + 0.5 ? -0.8 : -0.3; mouth = 'flat'; brow = c6s_frown(0.25, true); }              // the oath: on the water, then on Styx
  else if (t < T.ze0) { look = 0.6; lookUp = -0.3; mouth = 'smile'; tilt = 0.16 * c6s_bump(t, T.znod2, 0.5); }                                             // watching the children go to the throne
  else { look = -1; lookUp = 0.15; mouth = 'flat'; brow = c6s_frown(0.6, true); }                                                                          // out at Othrys
  // hands: the free (left on screen) hand opens in welcome on "came", lies on his heart on "kept his word", on the water on "great oath";
  // the bolt hand (right on screen) low at his side, up to the shoulder on "led"
  const heart = c6s_arm(x, y, s, -1, x - 6 * s, y - 238 * s), water = c6s_arm(x, y, s, -1, OLY_RIM.x + 22, OLY_RIM.y - 2);
  const L = poseAt(t, [[0, 'rest'], [T.came2 + 0.04, 'present'], [T.came2 + 1.4, 'rest'], [T.heart, heart], [T.zw0, 'rest'], [T.zw1 - 0.25, [0.55, 0.35]], [T.palm - 0.3, water], [T.lift2, 'rest']], 0.35);
  const R = poseAt(t, [[0, [0.22, 0.55]], [T.raise, [0.3, 0.2]], [T.raise + 1.1, [0.22, 0.55]], [T.raiseB, [0.35, -0.45]]], 0.35);
  const walk = sp > 15 ? Math.min(2.6, sp / (95 * s)) : 0;
  const g = ZEUS({ t, x, y, s, flip, L, R, look, lookUp, mouth, brow, eyes, blink, tilt, walk, seed: 21 });
  const fl = 0.3 + 0.7 * Math.max(c6s_bump(t, T.raise + 0.05, 0.9), c6s_bump(t, T.raiseB + 0.2, 0.8));
  c6s_bolt(t, g, s, t > T.raiseB ? lerp(0.3, 0.1, clamp((t - T.raiseB) / 0.4)) : 0.3, fl);
  if (t > T.palm - 0.02 && t < T.lift2 + 0.1) { const [hx, hy] = g.hands[0]; c6s_palm(t, hx, hy, s); }   // the open palm flat on the water
  g.x = x; g.y = y; return g;
}
function c6s_palm(t, x, y, s) {                                                               // fingers spread flat on the water, rings of light from it
  X.fillStyle = '#e8c09a'; X.strokeStyle = shade('#e8c09a', 0.55); X.lineWidth = 3 * s;
  for (let i = 0; i < 4; i++) { const a = Math.PI + 0.35 - i * 0.24; ell(x + Math.cos(a) * 22 * s, y + 2 + Math.sin(a) * 6 * s, 11 * s, 5 * s, a); X.fill(); X.stroke(); }
  ell(x, y + 1, 19 * s, 9 * s); X.fill(); X.stroke();
}

// --- the five on the dais ---
function c6s_sibX(t, i) { const T = c6s_T(), G = C6S_SIBS[i], t0 = T.sib0 + i * 0.07; return c6s_k(t, [[t0, G.x0], [t0 + 0.8, G.x1]]); }
function c6s_sib(t, i) {
  const T = c6s_T(), G = C6S_SIBS[i], s = C6S_S.god, fx = tt => c6s_sibX(tt, i), x = fx(t), sp = c6s_speed(fx, t), y = c6s_sy(x, i);
  let flip = true, look = -0.8, lookUp = -0.35, mouth = 'flat', brow = 0, eyes = 'open', tilt = 0, R = 'rest', L = 'rest';
  // first: they turn to look; Hera leans to Demeter and they share a word (Demeter turns back to her); Hestia smiles down at the newcomer
  if (i === 0 && t > T.styx + 0.2) { if (t < T.goddess + 1.1) mouth = 'smile'; }
  if (i === 2 && t > T.styx + 0.3 && t < T.goddess + 1.1) { flip = false; look = 0.6; mouth = 'smile'; }
  if (i === 1 && t > T.styx + 0.2 && t < T.goddess + 1.2) { tilt = 0.18; look = -1; mouth = 'smile'; }
  if (t > T.v_four && t < T.v_oath) {                                                                    // each reacts to a child
    mouth = 'smile';
    if (i === 0 && t > T.zeal) { eyes = 'open'; mouth = 'smile'; tilt = 0.1 * c6s_hold(t, T.zeal, T.zeal + 0.8); }
    if (i === 2 && t > T.victory && t < T.victory + 1.3) { L = c6s_arm(x, y, s, -1, x - 26 * s, y - 250 * s); tilt = 0.12; }       // Demeter: a hand to her cheek
    if (i === 3) tilt = 0.18 * c6s_bump(t, T.power + 0.05, 0.5);                                         // Poseidon nods at Power
    if (i === 4) { mouth = 'flat'; brow = t > T.force && t < T.force + 1.2 ? c6s_frown(-0.6, true) : 0; }   // Hades: a brow up at Force
  }
  if (i === 0 && t > T.v_deadpan && t < T.v_oath) { look = -1; lookUp = -0.1; mouth = t > T.blink0 + 0.45 && t < T.blink0 + 1.5 ? 'smile' : 'flat';   // Hestia beside him: amused at his deadpan blink
    tilt = 0.12 * c6s_bump(t, T.blink0 + 0.55, 0.6); brow = t > T.heart && t < T.word + 0.3 ? c6s_frown(-0.4, true) : 0; }
  if (t > T.v_oath && t < T.kb + 0.6) {                                                                 // the oath: awe, then solemn right hands
    mouth = t > T.palm && t < T.palm + 0.6 ? 'O' : 'flat'; eyes = t > T.palm && t < T.palm + 0.9 ? 'big' : 'open'; lookUp = -0.7; look = -0.6; brow = 0;
    R = poseAt(t, [[0, 'rest'], [T.raise + i * 0.06, [0.25, -0.98]], [T.kb + 0.25 + i * 0.05, 'rest']], 0.35); }
  if (t > T.kb + 0.6) { mouth = 'smile'; lookUp = -0.2; }
  const walk = sp > 15 ? Math.min(2.4, sp / (95 * s)) : 0;
  const g = G.f({ t, x, y, s, flip, L, R, look, lookUp, mouth, brow, eyes, tilt, walk, seed: G.seed });
  g.x = x; g.y = y; return g;
}

// --- Oceanus, far off, chest-deep in the Ocean (drawn inside the place's layer 0.25, between the Ocean band's back and front) ---
function c6s_oceanus(t) {
  const T = c6s_T(), tt = twos(t), up = 1 - ease(clamp((t - T.e_first) / 0.55)), o = { ...C6S_OC, y: C6S_OC.y + 90 * up };   // he rises out of the Ocean as we look
  { const bk = X.createRadialGradient(o.x, C6S_OC.y - 330 * o.s, 30, o.x, C6S_OC.y - 330 * o.s, 330 * o.s); bk.addColorStop(0, 'rgba(96,122,152,.62)'); bk.addColorStop(0.6, 'rgba(110,136,166,.34)'); bk.addColorStop(1, 'rgba(120,146,176,0)'); X.fillStyle = bk; X.fillRect(o.x - 340 * o.s, C6S_OC.y - 680 * o.s, 680 * o.s, 360 * o.s + 60); }   // a grey sea-squall behind him, so his white hair and beard read
  const R = poseAt(t, [[0, 'rest'], [T.lift - 0.1, [0.55, -0.75]], [T.e_father + 0.4, 'rest']], 0.4);
  const g = TITAN(0, { t, x: o.x, y: o.y, s: o.s, R, L: 'rest', look: 0.6, lookUp: -0.35, mouth: t > T.lift ? 'smile' : 'flat', brow: 0,
    tilt: 0.24 * c6s_bump(t, T.onod, 0.5), seed: 40 });
  const [hx, hy] = g.head, Rr = g.R;
  for (let j = 0; j < 8; j++) { const ph = (tt * 0.9 + rnd(j * 5)) % 1, dx = (rnd(j * 3) - 0.5) * 1.4 * Rr, y0 = hy + Rr * (1.0 + 0.4 * rnd(j)), yy = y0 + ph * (642 - y0);   // water running off his beard
    ell(hx + dx, yy, 3, 5.5); X.fillStyle = `rgba(170,210,240,${0.9 * (1 - ph * 0.5)})`; X.fill(); }
  { const [ax, ay] = g.hands[1]; for (let j = 0; j < 4; j++) { const ph = (tt * 1.1 + j * 0.27) % 1; ell(ax + (j - 1.5) * 4, ay + 12 + ph * 60, 2.5, 4.5); X.fillStyle = `rgba(170,210,240,${0.9 * (1 - ph)})`; X.fill(); } }   // and off his lifted hand
  for (let j = 0; j < 3; j++) { const r = (tt * 0.5 + j / 3) % 1; X.save(); X.globalAlpha = 0.65 * (1 - r); X.strokeStyle = '#d8e8f4'; X.lineWidth = 2.5; ell(o.x, 643, 60 + r * 90, 5 + r * 6); X.stroke(); X.restore(); }   // rings where he stands
  for (let k = 0; k < 3; k++) { const a = t * (1.1 + 0.2 * k) + k * 2.1, gx = hx + Math.cos(a) * (95 + 22 * k), gy = hy - 40 + Math.sin(a) * 32, f = Math.sin(twos(t) * 9 + k) * 5;   // gulls wheeling round him
    X.strokeStyle = '#ffffff'; X.lineWidth = 3.4; X.beginPath(); X.moveTo(gx - 13, gy - f); X.quadraticCurveTo(gx - 6, gy - 7, gx, gy); X.quadraticCurveTo(gx + 6, gy - 7, gx + 13, gy - f); X.stroke();
    line(gx - 13, gy - f, gx - 9, gy - f + 1, 3.4, '#5a6070'); line(gx + 13, gy - f, gx + 9, gy - f + 1, 3.4, '#5a6070'); }
  { const hz = X.createRadialGradient(hx, hy + Rr, 20, hx, hy + Rr, Rr * 4); hz.addColorStop(0, 'rgba(226,234,246,.16)'); hz.addColorStop(1, 'rgba(226,234,246,0)'); X.fillStyle = hz; X.fillRect(hx - Rr * 4, hy - Rr * 3, Rr * 8, Rr * 8); }   // far off: a little air between
  return g;
}

// the whole hall at time t (every view draws this same world)
function c6s_river(t) { const T = c6s_T(); return lerp(0.5, 1, clamp((t - T.t0) / (T.fill - T.t0))); }
function c6s_glow(t) { const T = c6s_T(); return clamp((t - T.palm) / 0.3) * lerp(1, 0.38, clamp((t - T.kb - 0.3) / 1.6)); }
function c6s_place(t, o = {}) {
  const T = c6s_T(), out = { kids: {}, sibs: [] };
  PLACES.olympus_hall(t, { slope: 1, rich: 1, ocean: 1, othrys: 1, eagles: 1, river: c6s_river(t), glow: c6s_glow(t), pulses: [T.palm + 0.05],
    mist: lerp(1, 0.45, clamp((t - T.t0 - 1.5) / 3)),
    far: () => { if (t > T.e_first - 0.02 && t < T.e_father + 0.02) out.oc = c6s_oceanus(t); },   // far off: shown only when we look out to him
    cast: () => {
      const list = [];
      list.push([c6s_gy(c6s_styxX(t), 4), () => { out.styx = c6s_styx(t); }]);
      list.push([c6s_gy(c6s_zeusX(t), c6s_zeusDz(t)) + 0.5, () => { out.zeus = c6s_zeus(t); }]);
      for (const K of C6S_KIDS) list.push([c6s_gy(c6s_kidX(t, K), c6s_kidDz(t, K)) + (K.id === 'victory' && t > T.dash1 ? (t < T.fall ? 2 : 3) : 0), () => { out.kids[K.id] = c6s_kid(t, K); }]);
      for (let i = 0; i < 5; i++) list.push([c6s_sy(c6s_sibX(t, i), i) - 0.3, () => { out.sibs[i] = c6s_sib(t, i); }]);
      list.sort((a, b) => a[0] - b[0]); for (const [, f] of list) f();
    },
    front: () => { c6s_lightFx(t); } });
  return out;
}
function c6s_lightFx(t) {                                                                      // the water's light on everyone near, sparks up from the palm
  const T = c6s_T(), gl = c6s_glow(t), R = OLY_RIM;
  if (gl > 0) { X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(R.x, R.y, 10, R.x, R.y, 560); g.addColorStop(0, `rgba(150,190,255,${0.26 * gl})`); g.addColorStop(1, 'rgba(150,190,255,0)'); X.fillStyle = g; X.fillRect(R.x - 560, R.y - 560, 1120, 1120); X.restore(); }
  const d = t - T.palm; if (d > 0 && d < 1.3) for (let k = 0; k < 12; k++) { const a = -Math.PI * (0.12 + 0.76 * rnd(k)), v = 80 + 120 * rnd(k * 3); circ(R.x + Math.cos(a) * v * d, R.y + Math.sin(a) * v * d + 50 * d * d, 3.6 * (1 - d / 1.3)); X.fillStyle = 'rgba(235,245,255,.95)'; X.fill(); }
}
function c6s_flash(t, t0, a) { const d = t - t0; if (d < 0 || d > 0.4) return; screen(); X.fillStyle = `rgba(225,238,255,${a * (1 - d / 0.4)})`; X.fillRect(-10, -10, W + 20, H + 20); }
// a name tag whose box sits at (dx, dy) from the head on screen; its line leaves the box's nearest edge and stops at the head (c4_first's)
function c6s_tag(t, g, t0, t1, text, dx, dy, p = 1) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1], p), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c6s_f = (z, x, y) => [z, x / 1920, y / 1080];
const C6S_F = {
  first: [c6s_f(0.96, 940, 600), c6s_f(1.0, 1000, 612)],          // wide: the open end, the path out of the mist, the hall waiting
  father: [c6s_f(1.8, 520, 690), c6s_f(1.86, 505, 684)],         // over her shoulder to the far Ocean
  four: [c6s_f(1.3, 1225, 640), c6s_f(1.34, 1225, 642)],          // the top of the path, the basin, Zeus on the dais
  nike: [c6s_f(1.8, 950, 660), c6s_f(1.85, 960, 656)],          // Victory up the steps to his side
  deadpan: [c6s_f(4.1, 1262, 574), c6s_f(4.25, 1262, 572)],       // close: Zeus, Victory at his hip
  oath: [c6s_f(1.05, 1100, 620), c6s_f(1.12, 1080, 640)],           // wide, pushing in on the basin as the water lights
  swear: [c6s_f(1.5, 1330, 670), c6s_f(1.53, 1326, 672)],         // the five on the dais, the basin, Zeus and Styx
  kids: [c6s_f(1.0, 1000, 600), c6s_f(1.03, 1000, 602)],          // wide: the children run to the throne
  follow: [c6s_f(1.5, 660, 690), c6s_f(1.52, 650, 688)],          // at the edge, out toward Othrys
};

// ---------- 4. views ----------
VIEW('c6_styx.first', (t, V) => {
  const T = c6s_T(); viewCam(t, V, C6S_F); const w = c6s_place(t);
  c6s_tag(t, w.styx, T.tagS, T.tagSEnd, 'STYX', -60, -230);
});
VIEW('c6_styx.father', (t, V) => {
  const T = c6s_T(); viewCam(t, V, C6S_F); const w = c6s_place(t);
  c6s_tag(t, w.oc, T.tagO, T.tagOEnd, 'OCEANUS', 330, -60, 0.25);
});
VIEW('c6_styx.four', (t, V) => {
  const T = c6s_T(); viewCam(t, V, C6S_F); const w = c6s_place(t), k = w.kids;
  c6s_tag(t, k.zeal, T.tagA, T.tagAEnd, 'ZEAL', -200, -150); c6s_tag(t, k.victory, T.tagA2, T.tagAEnd + 0.06, 'VICTORY', 200, -170);
  c6s_tag(t, k.power, T.tagB, T.tagBEnd, 'POWER', -60, -230); c6s_tag(t, k.force, T.tagB2, T.tagBEnd, 'FORCE', -230, -60);
});
VIEW('c6_styx.nike', (t, V) => { viewCam(t, V, C6S_F); c6s_place(t); });
VIEW('c6_styx.deadpan', (t, V) => { viewCam(t, V, C6S_F); c6s_place(t); });
VIEW('c6_styx.oath', (t, V) => {
  const T = c6s_T(), [sx, sy] = shake(t - T.palm, 6); viewCam(t, V, C6S_F, sx, sy); c6s_place(t);
  c6s_flash(t, T.palm, 0.26);
});
VIEW('c6_styx.swear', (t, V) => { viewCam(t, V, C6S_F); c6s_place(t); });   // + beat kids ("Her four children lived with him"): out to the wide
VIEW('c6_styx.follow', (t, V) => { viewCam(t, V, C6S_F); c6s_place(t); });

SHOT('c6_styx', {
  plan(S) {
    const T = c6s_T(), sx = c6s_styxX;
    // Styx's soft steps up the path (a step every half stride), and the children's lighter ones
    const steps = (fx, t0, t1, per, name, gain) => { for (let s = t0; s < t1; s += per) if (c6s_speed(fx, s) > 20) sfx(s, name, gain); };
    steps(sx, T.t0 + 0.2, T.stop1, 0.5, 'footstep-stone', 0.32); steps(sx, T.walk2a + 0.05, T.walk2b, 0.27, 'footstep-stone', 0.4);
    steps(t => c6s_kidX(t, C6S_KIDS[0]), T.t0 + 0.35, T.stop1, 0.37, 'footstep-stone-b', 0.12);
    sfx(T.tagS + 0.02, 'pop-explainer', 0.28); typeTicks('STYX', T.tagS + 0.2, 34, 0.2);
    sfx(T.great + 0.1, 'water-splash-small', 0.3);                                         // her river surges up beside her on "great river"
    sfx(T.first + 0.8, 'eagle-cry-far', 0.35);                                              // the eagles circling below
    // [father]
    sfx(T.turnB, 'robes-rustle', 0.9);                                                      // she turns back
    sfx(T.tagO + 0.02, 'pop-explainer', 0.28); typeTicks('OCEANUS', T.tagO + 0.2, 34, 0.2);
    sfx(T.lift, 'water-splash-small', 0.32);                                                // his dripping hand comes up out of the sea
    // [four]
    sfx(T.bow, 'robes-rustle', 1.0);                                                        // her bow
    sfx(T.fill - 0.05, 'water-splash-small', 0.42);                                         // her water climbs into the basin
    sfx(T.tagA + 0.02, 'pop-explainer', 0.26); typeTicks('ZEAL', T.tagA + 0.2, 34, 0.18); sfx(T.tagA2 + 0.02, 'pop-explainer', 0.22); typeTicks('VICTORY', T.tagA2 + 0.2, 34, 0.18);
    sfx(T.tagB + 0.02, 'pop-explainer', 0.26); typeTicks('POWER', T.tagB + 0.2, 34, 0.18); sfx(T.tagB2 + 0.02, 'pop-explainer', 0.22); typeTicks('FORCE', T.tagB2 + 0.2, 34, 0.18);
    for (const i of [0, 1, 2, 3]) sfx(T.so[i] + 0.1, 'footstep-stone-b', 0.22);              // each steps out from behind her robe
    sfx(T.zeal - 0.03, 'quick-swoosh-accent', 0.3);                                         // Zeal's fist punches up
    sfx(T.victory, 'whoosh-air', 0.2);                                                      // Victory's wings flick open
    sfx(T.power - 0.06, 'cloth-knot-tug', 0.5);                                             // Power's hands to his hips
    sfx(T.force - 0.16 + 0.12, 'landing-stone', 0.9);                                       // Force stamps
    // [nike]
    for (const d of [0.12, 0.3, 0.48]) sfx(T.dash0 + d, 'footstep-stone-b', 0.3);           // Victory's quick steps up
    sfx(T.dash0 + 0.05, 'whoosh-air', 0.22);
    sfx(T.vside, 'wings-burst-out', 0.45);                                                  // her wings spread at his side
    // [deadpan]
    sfx(T.heart, 'robes-rustle', 0.8);                                                      // hand to his heart
    // [oath]
    for (const d of [0.05, 0.3, 0.55, 0.8]) sfx(T.zw0 + d * (T.zw1 - T.zw0) / 0.85, 'footstep-stone', 0.5);   // Zeus down the steps
    sfx(T.sib0 + 0.1, 'robes-rustle', 0.7);                                                 // the five step forward
    sfx(T.palm, 'water-splash-small', 0.5); sfx(T.palm + 0.02, 'lore-glow', 0.5); // palm on the water; the river lights
    sfx(T.sbow, 'robes-rustle', 0.8);                                                       // Styx bows
    // [swear]
    sfx(T.raise, 'robes-rustle', 0.9); sfx(T.raise + 0.04, 'oath-chorus', 0.7);            // right hands up; their voices swear
    // [kids]
    for (const K of C6S_KIDS) { if (K.id === 'victory') continue; const fx = t => c6s_kidX(t, K); steps(fx, T.kb, T.kb + 1.4, 0.2, 'footstep-stone-b', 0.13); }
    sfx(T.lift2 + 0.12, 'whoosh-air', 0.22);                                                // Victory flies to the throne
    steps(sx, T.back0, T.back1, 0.3, 'footstep-stone', 0.25);                                // Styx steps aside
    // [follow]
    steps(c6s_zeusX, T.ze0, T.ze1, 0.36, 'footstep-stone', 0.45);
    for (const K of C6S_KIDS) { if (K.id === 'victory') continue; const fx = t => c6s_kidX(t, K); steps(fx, T.fall, T.fall + 0.9, 0.18, 'footstep-stone-b', 0.17); }
    sfx(T.fall + 0.03, 'whoosh-air', 0.25);                                                 // Victory up to his shoulder
    sfx(T.raiseB + 0.2, 'sparkle-magic', 0.18);                                             // the bolt flares toward Othrys
  },
  amb: [{ name: 'wind-blowing', gain: 0.12 }, { name: 'fire-crackle', gain: 0.07 }],
});
// the dark river's murmur under her walk, the far sea round Oceanus (their own windows; plan() reads these after the shot's own)
(function () { const o = SHOTS.c6_styx, T = () => c6s_T(); o.amb.push({ name: 'bed-underworld-river', gain: 0.45, get t0() { return T().t0; }, get t1() { return T().fill + 0.6; } },
  { name: 'sea-waves-birds', gain: 0.3, get t0() { return T().v_father; }, get t1() { return T().e_father + 0.15; } }); })();
