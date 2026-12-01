// c6_oath (olympus_hall, then Styx's house and the hall's doors), script v2.1: "Her icy water trickled down from a high cliff, far
// from Olympus. It was sacred. Swearing by it was dangerous. Anyone who swore falsely by her water lay without breath for a whole year.
// He got no nectar and no ambrosia, the food of the gods. After that, for nine more years, he was shut out of the gods' councils and feasts."
// Round 2 (30 Nov), rebuilt on the v2.1 block in the pilot's approach (c4_first: every story word gets a face change, every action a
// reaction, reaction sounds on the face's frame). Lore (Hesiod, Theogony 775-806): Styx's house is roofed with great rocks on silver
// pillars, her cold water falls from a high cliff; the false swearer lies breathless and voiceless on a couch for a whole year, no
// nectar, no ambrosia; then for nine more years he is kept from the gods' councils and feasts. The lying god is a nameless example
// (LIAR: grey robe, no crown), never one of the named gods.
// Views: [apart] the hall's open end as c6_styx leaves it: Styx bows to Zeus and walks home down the path beside her river (a ring of
//   light runs down it on "icy"); the camera follows her down into the cloud sea and the clouds part (beat house, a cloud wipe landing on
//   "trickled") on her house at dusk on its crag: boulders on silver pillars, the cold stream falling from the cliff behind; tilt up to the
//   lip on "high cliff", pull out on "far from Olympus" to far Olympus glinting on the horizon; card HESIOD, THEOGONY / THE HOUSE OF STYX.
// [sworn] medium at the foot of the stream: the golden jug fills, a silver shimmer runs up the water on "sacred", she turns toward far
//   Olympus; an iris through the jug's dark water opens (beat liar, "Swearing") on the same golden jug in the liar's hand in the hall:
//   oath hand up, bubble "I swear by the Styx!", the gods at the feast table stop mid-gesture and turn to him; Zeus frowns, his bolt
//   flares on "was dangerous"; push in as his eyes slide aside. [pour] his hand trembles, the jug tips on "swore", the water spills on
//   "falsely" and its glow turns cold blue, frost creeps over the marble; Hestia watches. [breathless] he clutches his throat, sways
//   and falls back on his couch, pale and still; outside the open end the year turns (snow, blossom). [no_food] close-up: the empty cup
//   and bowl on his low table, his weak hand reaching for them on "nectar"; Hestia's hand carries a full bowl past without stopping; the
//   year goes on outside and on the table (petals, summer light, a dry leaf in the bowl, snow on the cup). [nine] night outside the
//   hall: he sits hugging his knees on the outer steps, scratching nine marks on the riser while the stars wheel and the snow falls and
//   melts, twice; the doors open on a feast. [door] he climbs to the threshold, Hera glances at him and turns away, the bronze doors
//   swing shut in his face on "shut out"; a line of warm light under them; he bows his head (push in to a close-up).
// Layout: 1 word times, 2 the world (pure functions of t), 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c6o_t = null;
function c6o_T() {
  if (c6o_t) return c6o_t;
  const sh = TL.shots.find(s => s.id === 'c6_oath'), w = (p, n = 1) => wordAt(p, n, sh.t0), vw = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, her: w('Her icy'), icy: w('icy water'), trickled: w('trickled'), down: w('down from'), high: w('high cliff'), cliff: w('cliff'),
    far: w('far from'), olympus: w('Olympus'), it: w('It was'), sacred: w('sacred'), swearing: w('Swearing'), wasD: w('was dangerous'), dangerous: w('dangerous'),
    anyone: w('Anyone'), swore: w('swore falsely'), falsely: w('falsely'), herwater: w('her water'), lay: w('lay without'), without: w('without breath'),
    breath: w('breath for'), whole: w('whole year'), year: w('year'), nectar: w('nectar'), noamb: w('no ambrosia'), ambrosia: w('ambrosia'), food: w('the food'),
    gods: w('of the gods'), after: w('After that'), nine: w('nine more'), years: w('years'), shut: w('shut out'), out: w('out of'), councils: w('councils'), feasts: w('feasts') };
  for (const n of ['apart', 'sworn', 'pour', 'breathless', 'no_food', 'nine', 'door']) { T['v_' + n] = vw(n).t; T['e_' + n] = vw(n).t1; }
  T.b_house = vw('apart').beats.find(b => b.v === 'house').t; T.b_liar = vw('sworn').beats.find(b => b.v === 'liar').t;
  // [apart] the hall: Styx bows to Zeus, he nods, Victory waves; she turns and walks down the path; the cloud wipe lands on "trickled"
  T.sBow = T.t0 + 0.06; T.zNod = T.t0 + 0.22; T.vWave = T.t0 + 0.2; T.turnS = T.t0 + 0.4; T.walk0 = T.turnS + 0.06;
  T.wipe = T.trickled - 0.1;                                        // the white peak of the clouds rushing past
  // the house: she climbs the crag path to her floor and walks in between the pillars; the gleam runs along the pillars when she arrives
  T.h0 = T.wipe; T.hArrive = T.cliff + 0.05; T.hIn = T.olympus + 0.5; T.gleam = T.hArrive - 0.05; T.card = T.wipe + 0.34; T.cardEnd = T.v_sworn - 0.22;
  T.glint = T.olympus + 0.04;                                       // far Olympus flares on its name
  // [sworn] the jug fills under the fall, overflows on "sacred"; she lifts it, turns toward Olympus; the iris through the water
  T.over = T.sacred + 0.04; T.shimmer = T.sacred + 0.02; T.liftJ = T.sacred + 0.16; T.turnB = T.liftJ + 0.14;
  T.iris0 = T.b_liar - 0.34; T.iris1 = T.b_liar - 0.02; T.irisOut = T.b_liar + 0.32;
  // the liar: the gods stop and turn on "Swearing"; the bubble; Zeus frowns on "was dangerous"; the liar's eyes slide on "dangerous"
  T.freeze = T.swearing + 0.1; T.bub = T.swearing + 0.14; T.bubEnd = T.v_pour - 0.24; T.zFrown = T.wasD + 0.04; T.slide = T.dangerous + 0.14;
  T.push0 = T.slide - 0.12; T.push1 = T.slide + 0.4; T.hadesNarrow = T.dangerous + 0.3;
  // [pour] trembling from "Anyone", the tip on "swore", the spill on "falsely", the glow turns cold, frost creeps; hand to his chest on "her water"
  T.trem0 = T.anyone + 0.18; T.tip0 = T.swore; T.tip1 = T.falsely + 0.06; T.spill0 = T.falsely + 0.03; T.splash = T.spill0 + 0.16;
  T.cold0 = T.falsely + 0.3; T.cold1 = T.cold0 + 0.4; T.frost0 = T.cold0 + 0.1; T.chest = T.herwater + 0.08; T.hestiaLook = T.spill0 + 0.1;
  // [breathless] clutch, gasp, sway, the jug drops, the fall back onto the couch
  T.clutch = T.without - 0.04; T.gasp = T.without; T.jugDrop = T.clutch + 0.06; T.sway0 = T.breath - 0.12; T.fall0 = T.breath + 0.06; T.land = T.fall0 + 0.32;
  // the year in the open end (and on his table): snow, blossom, summer leaves, autumn, snow again
  T.winter1 = T.fall0 + 0.08; T.spring = T.year - 0.02; T.summer = T.nectar + 0.17; T.autumn = T.ambrosia + 0.35; T.winter2 = T.food + 0.45;
  // [no_food] his hand reaches for the bowl; Hestia's hand carries a full bowl past; his eyes follow it; the hand drops
  T.reach0 = T.nectar - 0.04; T.reach1 = T.reach0 + 0.5; T.pass0 = T.noamb - 0.22; T.pass1 = T.pass0 + 1.5; T.eyesOpen = T.nectar - 0.1; T.drop = T.food + 0.02; T.eyesShut = T.gods + 0.1;
  T.leaf = T.autumn + 0.42; T.tap = T.reach1 - 0.05;
  // [nine] the snow falls and melts twice; nine marks scratched; the doors open on a feast at the end; he lifts his head
  T.marks = []; for (let k = 0; k < 9; k++) T.marks.push(T.v_nine + 0.24 + k * 0.17);
  T.open0 = T.years + 0.14; T.open1 = T.open0 + 0.34; T.headUp = T.open0 + 0.08;
  // [door] up onto the threshold, Hera's glance, the doors shut on "shut out", he flinches, bows his head; eyes up on "councils"; shut on "feasts"
  T.step1 = T.v_door + 0.2; T.heraAway = T.shut + 0.08; T.close0 = T.shut + 0.02; T.slam = T.out + 0.06; T.reach = T.shut + 0.06;
  T.bow = T.slam + 0.4; T.palm = T.councils + 0.05; T.eyesUp = T.councils + 0.02; T.lastShut = T.feasts + 0.12;
  return (c6o_t = T);
}

// ---------- 2. the world ----------
// eased keys K = [[t, v], ...] ('l' as a third element makes the segment into that key linear)
function c6o_k(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t <= b[0]) { const u = clamp((t - a[0]) / Math.max(1e-6, b[0] - a[0])); return lerp(a[1], b[1], b[2] === 'l' ? u : ease(u)); } }
  return K[K.length - 1][1];
}
const c6o_bump = (t, t0, d = 0.45) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; };
const c6o_hold = (t, t0, t1, r = 0.3) => clamp((t - t0) / r) * (1 - clamp((t - t1) / r));
const c6o_frown = (v, flip) => (flip ? v : -v);                     // god(): brow's sign flips with the facing
function c6o_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
function c6o_gy(x, dz = 0) { let s = 0; for (let k = -3; k <= 3; k++) s += OLY_GROUND_Y(x + k * 8); return s / 7 + dz; }
const c6o_rotP = (p, c, a) => [c[0] + (p[0] - c[0]) * Math.cos(a) - (p[1] - c[1]) * Math.sin(a), c[1] + (p[0] - c[0]) * Math.sin(a) + (p[1] - c[1]) * Math.cos(a)];
function c6o_dot(x, y, r, skin) { circ(x, y, r); X.fillStyle = skin; X.fill(); X.lineWidth = Math.max(1, r * 0.24); X.strokeStyle = shade(skin, 0.55); X.stroke(); }
function c6o_bolt(t, g, s, rot, flare) { const [hx, hy] = g.hands[1]; BOLT(t, hx, hy + 2 * s, s * 1.15, rot, { flare }); c6o_dot(hx, hy, 17 * s, '#e8c09a'); }
// Victory's small feathered wings (c6_styx's design, copied so the file stands alone)
function c6o_wings(x, sy, s, spread, flap) {
  X.save(); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const L = (130 + 120 * spread) * s;
    X.save(); X.translate(x + k * 22 * s, sy + 18 * s); X.rotate(-k * (0.62 - 0.5 * spread + flap * 0.4)); X.scale(k, 1);
    P([[0, 0], [L * 0.35, -L * 0.42], [L * 0.75, -L * 0.62], [L, -L * 0.58], [L * 0.86, -L * 0.36], [L * 0.94, -L * 0.24], [L * 0.7, -L * 0.1], [L * 0.76, L * 0.02], [L * 0.45, L * 0.06], [L * 0.2, L * 0.16]]);
    X.fillStyle = '#f6e9b8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#b8963a'; X.stroke();
    for (const u of [0.45, 0.65, 0.82]) line(L * u * 0.6, -L * u * 0.2, L * u, -L * u * 0.48, 3 * s, '#d8bc6a');
    X.restore(); }
  X.restore();
}
const C6O_KIDHAIR = [['#6a2a18', null], ['#8a5a22', '#8a5a22'], ['#1a1a1a', null], ['#202024', '#202024']];

// --- the golden jug: the hand holds the handle at (x, y); d = 1 spout to the right; tilt > 0 tips the spout down (for d = 1)
// o.fill 0..1 (water seen in the mouth), o.cold 0..1 (its glow turns ice blue). Returns { mouth, spout } in world px.
function c6o_jug(x, y, k, tilt, o = {}) {
  const d = o.dir ?? 1, P2 = (lx, ly) => { const c = Math.cos(tilt), s2 = Math.sin(tilt), X0 = lx * k * d, Y0 = ly * k; return [x + X0 * c - Y0 * s2, y + X0 * s2 + Y0 * c]; };
  X.save(); X.translate(x, y); X.rotate(tilt); X.scale(k * d, k); X.lineJoin = 'round';
  X.lineWidth = 6; X.strokeStyle = '#7a5a18'; X.beginPath(); X.moveTo(8, -16); X.quadraticCurveTo(-12, -4, 8, 14); X.stroke();       // the handle
  X.lineWidth = 3; ell(28, 4, 21, 24); X.fillStyle = '#d8a93a'; X.fill(); X.stroke();                                                // the body
  P([[20, -16], [36, -16], [33, -32], [23, -32]]); X.fill(); X.stroke();                                                               // the neck
  P([[31, -36], [48, -42], [36, -30]]); X.fillStyle = '#e8c060'; X.fill(); X.stroke();                                                 // the spout lip
  ell(28, -34, 8, 3.4); X.fillStyle = '#e8c060'; X.fill(); X.stroke();
  if ((o.fill || 0) > 0) { ell(28, -34, 6 * o.fill, 2.4 * o.fill); X.fillStyle = mixC('#3a5488', '#9ad8ff', o.cold || 0); X.fill(); }
  line(16, 2, 22, -12, 4, '#f4dc90', 0.8); X.restore();
  return { mouth: P2(28, -34), spout: P2(48, -42) };
}
// a golden cup (nectar) and a golden bowl (ambrosia), empty: a dry ring inside; o.snow 0..1 (snow on the rim), o.leaf 0..1 (a dry leaf in the bowl)
function c6o_cup(x, y, k, o = {}) {
  X.save(); X.translate(x, y); X.scale(k, k); X.lineWidth = 2.5; X.strokeStyle = '#7a5a18';
  ell(0, 0, 12, 3.5); X.fillStyle = '#b8862a'; X.fill(); X.stroke(); X.fillStyle = '#c89a3a'; X.fillRect(-2.5, -14, 5, 14);
  X.beginPath(); X.moveTo(-22, -30); X.quadraticCurveTo(-20, -12, 0, -12); X.quadraticCurveTo(20, -12, 22, -30); X.closePath(); X.fillStyle = '#d8a93a'; X.fill(); X.stroke();
  ell(0, -30, 22, 5.5); X.fillStyle = '#6a4a10'; X.fill(); X.stroke(); X.strokeStyle = '#4a3208'; X.lineWidth = 1.5; ell(0, -29.5, 15, 3.4); X.stroke();
  line(-16, -25, -10, -15, 2.5, '#f4dc90', 0.8);
  if ((o.snow || 0) > 0) { X.globalAlpha = o.snow; ell(0, -32, 23, 4); X.fillStyle = '#ffffff'; X.fill(); for (const dx of [-14, -2, 10]) { ell(dx, -34, 5, 3); X.fill(); } X.globalAlpha = 1; }
  X.restore();
}
function c6o_bowl(x, y, k, o = {}) {
  X.save(); X.translate(x, y); X.scale(k, k); X.lineWidth = 2.5; X.strokeStyle = '#7a5a18';
  X.beginPath(); X.moveTo(-28, -16); X.quadraticCurveTo(-24, 0, 0, 0); X.quadraticCurveTo(24, 0, 28, -16); X.closePath(); X.fillStyle = '#d8a93a'; X.fill(); X.stroke();
  ell(0, -16, 28, 6); X.fillStyle = '#6a4a10'; X.fill(); X.stroke(); line(-20, -11, -12, -3, 2.5, '#f4dc90', 0.8);
  if (o.full) { X.beginPath(); X.moveTo(-26, -16); X.quadraticCurveTo(-18, -38, 0, -40); X.quadraticCurveTo(18, -38, 26, -16); X.closePath(); X.fillStyle = '#f6e6a8'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#c8a050'; X.stroke();   // heaped ambrosia
    for (const [dx, dy] of [[-10, -26], [6, -32], [12, -22]]) { circ(dx, dy, 4); X.fillStyle = '#fff6cc'; X.fill(); }
    const tt = twos(o.t || 0); for (let j = 0; j < 3; j++) { const u = (tt * 0.8 + j / 3) % 1; X.globalAlpha = 0.6 * (1 - u); X.strokeStyle = '#ffffff'; X.lineWidth = 2.5; X.beginPath(); X.moveTo(-8 + j * 8, -44 - u * 30); X.quadraticCurveTo(-2 + j * 8 + Math.sin(u * 6) * 5, -52 - u * 30, -8 + j * 8, -60 - u * 30); X.stroke(); } X.globalAlpha = 1; }
  if ((o.leaf || 0) > 0) { X.save(); X.translate(4, -19 - 30 * (1 - o.leaf)); X.rotate(0.5 + (1 - o.leaf) * 2); ell(0, 0, 11, 5); X.fillStyle = '#c8682a'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#7a3a14'; X.stroke(); line(-10, 0, 10, 0, 1.5, '#7a3a14'); X.restore(); }
  if ((o.snow || 0) > 0) { X.globalAlpha = o.snow; ell(0, -18, 27, 5); X.fillStyle = '#ffffff'; X.fill(); X.globalAlpha = 1; }
  X.restore();
}

// ---------- 2a. the hall (as c6_styx leaves it: slope, rich, the far Ocean, Othrys, eagles, the river full, the basin glowing low) ----------
const C6O_GLOW = 0.38;
const C6O_STYX0 = 866, C6O_ZX = 966;                                // Styx at the top of the path, Zeus at the hall's edge (c6_styx's end)
const C6O_HEEL = [{ i: 0, x: 1086, dz: 26 }, { i: 1, x: 1066, dz: 10, lift: 108 }, { i: 2, x: 1040, dz: 18 }, { i: 3, x: 1132, dz: 12 }];   // the children at his heels
// the feast (liar views): his couch with a low table in front; the long table in front of the dais; Zeus at its head; the children by him
const C6O_COUCH = { x0: 1180, x1: 1432, top: 866, floor: 934 };
const C6O_LOW = { x: 1258, top: 906, floor: 982 };
const C6O_LIAR = { x: 1352, y: 952, s: 0.6 };
const C6O_FEAST = { x0: 1532, x1: 1850, top: 818, floor: 908 };
const C6O_GUESTS = [{ f: DEMETER, x: 1568, seed: 102 }, { f: HERA, x: 1634, seed: 103 }, { f: POSEIDON, x: 1766, seed: 105 }, { f: HADES, x: 1830, seed: 104 }];   // the hall's brazier (x 1700) stands in the gap
const C6O_HESTIA = { x: 1496, y: 924 }, C6O_ZEUS = { x: 1904, y: 912 }, C6O_KIDS = [{ i: 0, x: 1960 }, { i: 3, x: 2002 }, { i: 2, x: 2042 }];
const C6O_TREE = { x: 905, y: 834 };                                // a tree on the mountain's shoulder outside the open end: the year shows on it

// the seasons: weights of each at t (0 before the fall = summer green, the hall as it was)
function c6o_seasons(t) {
  const T = c6o_T(), r = 0.32, at = a => clamp((t - a) / r);
  const w1 = at(T.winter1) * (1 - at(T.spring)), sp = at(T.spring) * (1 - at(T.summer)), su = (1 - at(T.winter1)) + at(T.summer) * (1 - at(T.autumn)),
    au = at(T.autumn) * (1 - at(T.winter2)), w2 = at(T.winter2);
  return { snow: Math.max(w1, w2), spring: sp, summer: su, autumn: au };
}
function c6o_tree(t) {
  const S = c6o_seasons(t), tt = twos(t), { x, y } = C6O_TREE, sw = Math.sin(tt * 1.4) * 3;
  X.save(); X.lineCap = 'round';
  line(x, y, x - 4, y - 70, 15, '#5a4636'); line(x - 3, y - 52, x - 42 + sw, y - 108, 8, '#5a4636'); line(x - 2, y - 66, x + 40 + sw, y - 116, 8, '#5a4636'); line(x - 4, y - 70, x + 2 + sw, y - 140, 7, '#5a4636');
  for (const [bx, by] of [[x - 42, y - 108], [x + 40, y - 116], [x + 2, y - 140]]) { line(bx + sw, by, bx - 18 + sw, by - 26, 4, '#5a4636'); line(bx + sw, by, bx + 20 + sw, by - 22, 4, '#5a4636'); }
  const blobs = [[-46, -122, 42], [40, -128, 44], [0, -156, 46], [-20, -100, 34], [24, -100, 34], [-62, -96, 26], [62, -104, 26]];
  const leaf = (col, a) => { if (a <= 0) return; X.globalAlpha = a; for (const [dx, dy, r] of blobs) { ell(x + dx + sw * 1.2, y + dy, r, r * 0.82); X.fillStyle = col; X.fill(); } X.globalAlpha = 1; };
  leaf('#4e8a3a', S.summer); leaf('#5e9a44', S.spring * 0.55); leaf('#d07a2e', S.autumn); leaf('#b8522a', S.autumn * 0.4);
  if (S.spring > 0) for (let i = 0; i < 46; i++) { const [dx, dy, r] = blobs[i % blobs.length], a = rnd(i * 3.3) * 6.28, rr2 = rnd(i * 1.7) * r;
    circ(x + dx + Math.cos(a) * rr2 + sw, y + dy + Math.sin(a) * rr2 * 0.8, 5 * S.spring); X.fillStyle = i % 3 ? '#f6b8cc' : '#ffffff'; X.fill(); }
  if (S.snow > 0) { X.globalAlpha = S.snow; for (const [bx, by] of [[x - 42, y - 108], [x + 40, y - 116], [x + 2, y - 140], [x - 4, y - 70]]) { ell(bx + sw, by - 4, 20, 6); X.fillStyle = '#ffffff'; X.fill(); } X.globalAlpha = 1; }
  X.restore();
}
// the ground outside the open end through the seasons (snow / green with flowers / autumn brown), the river drawn again on top
function c6o_seasonLand(t) {
  const S = c6o_seasons(t), land = () => P([...OLY_RIDGE, [OLY_EDGE.x, GROUND], [OLY_EDGE.x, 2000], [-600, 2000], [-600, 638]]);
  const cover = (col, a) => { if (a <= 0) return; X.save(); X.globalAlpha = a; land(); X.fillStyle = col; X.fill(); X.restore(); };
  cover('#f4f7fc', 0.82 * S.snow); cover('#86b058', 0.62 * S.spring); cover('#b0703a', 0.5 * S.autumn);
  if (S.spring > 0) for (let i = 0; i < 70; i++) { const x = -300 + rnd(i * 3.1 + 5) * 1290; if (x > 985) continue; const top = olyPolyY(OLY_RIDGE, x), yy = lerp(top + 16, 1150, rnd(i * 1.7)), sc = S.spring * (0.7 + 0.3 * rnd(i));
    circ(x, yy, 6 * sc); X.fillStyle = ['#f0a0c0', '#f8e070', '#ffffff', '#c890e0'][i % 4]; X.fill(); circ(x, yy, 2.2 * sc); X.fillStyle = '#d88a20'; X.fill(); }
  if (S.snow > 0.05 || S.spring > 0.05 || S.autumn > 0.05) olyRiver(t, { river: 1, glow: C6O_GLOW, rich: 1 });
  if (S.snow > 0) { X.save(); X.globalAlpha = 0.7 * S.snow; X.fillStyle = '#ffffff'; X.fillRect(OLY_EDGE.x, GROUND - 3, 150, 9); X.restore(); }
  c6o_tree(t);
}
function c6o_fallers(t) {                                           // snow, petals or leaves blowing in through the open end
  const S = c6o_seasons(t), tt = twos(t);
  const drift = (a, n, draw, sp, seed) => { if (a <= 0) return; for (let i = 0; i < n; i++) { const w = 1300, h = 900, x = 260 + ((rnd(i + seed) * w + tt * sp * 0.8) % w), y = 360 + ((rnd(i * 7 + seed) * h + tt * sp + Math.sin(tt * 1.6 + i) * 20) % h);
    X.save(); X.globalAlpha = a * clamp((1400 - x) / 200); draw(x, y, i); X.restore(); } };
  drift(S.snow, 80, (x, y, i) => { circ(x, y, 2.4 + 2 * rnd(i * 5)); X.fillStyle = '#ffffff'; X.fill(); }, 70, 3);
  drift(S.spring, 22, (x, y, i) => { ell(x, y, 5, 2.6, tt * 3 + i); X.fillStyle = '#f6b0c8'; X.fill(); }, 50, 9);
  drift(S.autumn, 18, (x, y, i) => { ell(x, y, 7, 3.5, tt * 2 + i); X.fillStyle = i % 2 ? '#d07a2e' : '#b8522a'; X.fill(); }, 60, 13);
}
function c6o_seasonTint(t) {                                        // the light through the open end: cold in winter, warm in summer
  const S = c6o_seasons(t), T = c6o_T(); if (t < T.winter1) return;
  const col = S.snow > 0.5 ? `rgba(170,190,225,${0.16 * S.snow})` : S.autumn > 0.5 ? `rgba(230,160,90,${0.1 * S.autumn})` : `rgba(255,236,180,${0.08 * (S.summer + S.spring)})`;
  X.save(); X.globalCompositeOperation = 'multiply'; const g = X.createLinearGradient(0, 0, 1500, 0); g.addColorStop(0, col); g.addColorStop(0.62, col); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(-2000, -1200, 3500, 3600); X.restore();
}

// the couch (kline) and the low table (trapeza) in front of it, with his empty cup and bowl
function c6o_couch() {
  const B = C6O_COUCH;
  for (const x of [B.x0 + 20, B.x1 - 20]) { rr(x - 9, B.top + 28, 18, B.floor - B.top - 28, 6); X.fillStyle = '#b08a3a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a4e1a'; X.stroke(); }
  rr(B.x0, B.top + 20, B.x1 - B.x0, 16, 6); X.fillStyle = '#c89a40'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a4e1a'; X.stroke();
  P([[B.x0 - 6, B.top + 24], [B.x0 - 12, B.top - 44], [B.x0 + 8, B.top - 62], [B.x0 + 26, B.top - 48], [B.x0 + 22, B.top + 24]]); X.fillStyle = '#c89a40'; X.fill(); X.stroke();
  rr(B.x0 + 4, B.top - 4, B.x1 - B.x0 - 8, 28, 10); X.fillStyle = '#e8e0d0'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#a89e8a'; X.stroke();
  ell(B.x0 + 48, B.top - 8, 40, 14); X.fillStyle = '#c8d4e8'; X.fill(); X.strokeStyle = '#8a96aa'; X.stroke();
  const g = X.createLinearGradient(0, B.floor - 6, 0, B.floor + 14); g.addColorStop(0, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(B.x0 - 10, B.floor - 6, B.x1 - B.x0 + 20, 20);
}
function c6o_low(t, o = {}) {
  const L = C6O_LOW, T = c6o_T(), S = c6o_seasons(t);
  ell(L.x, L.floor, 56, 6); X.fillStyle = 'rgba(0,0,0,.16)'; X.fill();
  for (const dx of [-34, 34]) { rr(L.x + dx - 6, L.top + 8, 12, L.floor - L.top - 8, 4); X.fillStyle = '#c8c0b0'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#8a8270'; X.stroke(); }
  rr(L.x - 50, L.top, 100, 10, 4); X.fillStyle = '#ece6da'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#8a8270'; X.stroke();
  if (o.petals) for (let i = 0; i < 5; i++) { const a = S.spring > 0.3 || t > T.summer ? clamp((t - T.spring - 0.3 - i * 0.12) / 0.2) * (1 - clamp((t - T.autumn - 0.2) / 0.3)) : 0; if (a <= 0) continue;
    ell(L.x - 40 + i * 19, L.top - 1, 5, 2.4, i); X.fillStyle = `rgba(246,176,200,${a})`; X.fill(); }
  const snowA = clamp((t - T.winter2 - 0.35) / 0.5);
  c6o_cup(L.x - 24, L.top, 0.95, { snow: snowA });
  c6o_bowl(L.x + 24, L.top, 0.95, { leaf: clamp((t - T.leaf) / 0.35), snow: snowA });
}

// --- the liar standing (liar, pour, breathless up to the fall): faces right toward the feast; custom eyes so they can slide
function c6o_eyes(g, s, f, skin, o) {
  const [hx, hy] = g.head, ey = hy + 2 * s;
  for (const k of [-1, 1]) { const ex = hx + f * 13 * s + k * 20 * s;
    ell(ex, ey, 10 * s, 12 * s); X.fillStyle = skin; X.fill();
    if ((o.lid || 0) > 0.9) { X.beginPath(); X.arc(ex, ey - 2 * s, 7 * s, 0.25, Math.PI - 0.25); X.lineWidth = 3.4 * s; X.strokeStyle = DARK; X.stroke(); continue; }
    const big = o.big ? 1.18 : 1, eh = 8.5 * s * big * (1 - 0.55 * (o.lid || 0));
    ell(ex, ey, 7.5 * s * big, eh); X.fillStyle = '#fbf6ee'; X.fill(); X.lineWidth = 2 * s; X.strokeStyle = shade(skin, 0.5); X.stroke();
    X.save(); ell(ex, ey, 7.5 * s * big, eh); X.clip(); circ(ex + (o.dx || 0) * 3.6 * s, ey + (o.dy || 0) * 3.4 * s, 4.4 * s); X.fillStyle = DARK; X.fill(); X.restore();
    if ((o.lid || 0) > 0) line(ex - 8 * s, ey - eh + 0.5 * s, ex + 8 * s, ey - eh + 0.5 * s, 3 * s, DARK);
    if (o.brow != null) line(ex - 9 * s, ey - 15 * s - k * f * o.brow * 4 * s, ex + 9 * s, ey - 15 * s + k * f * o.brow * 4 * s, 3.6 * s, DARK);
  }
}
function c6o_liarState(t) {
  const T = c6o_T(), s = C6O_LIAR.s, x = C6O_LIAR.x, y = C6O_LIAR.y;
  const tr = t > T.trem0 ? (t > T.spill0 ? 1 : 0.45) * (t < T.land ? 1 : 0) : 0, jx = tr * 0.05 * Math.sin(t * 47), jy = tr * 0.04 * Math.cos(t * 39);
  const sy = y - 290 * s + 12 * s, throat = [x + 10 * s, sy - 16 * s];
  const jugHold = [-0.78 + jx, 0.1 + jy], chest = c6o_arm(x, y, s, 1, x + 16 * s, sy + 30 * s), thr0 = c6o_arm(x, y, s, -1, throat[0] - 6 * s, throat[1] + 4 * s), thr1 = c6o_arm(x, y, s, 1, throat[0] + 8 * s, throat[1] + 6 * s);
  const L = poseAt(t, [[0, jugHold], [T.clutch, thr0]], 0.22);
  const R = poseAt(t, [[0, 'rest'], [T.b_liar - 0.16, [0.48 + jx * 0.6, -0.78 + jy]], [T.chest, chest], [T.clutch + 0.03, thr1]], 0.3);
  let eyes = { dx: 0.7, dy: -0.1, lid: 0, brow: c6o_frown(-0.3, false) }, mouth = 'flat', acc;
  const talking = t > T.bub + 0.17 && t < T.bub + 0.95;
  if (t < T.slide) { mouth = talking ? (Math.floor(t * 9) % 2 ? 'O' : 'flat') : 'smile'; }                                           // swears with a straight face
  else if (t < T.v_pour) { eyes = { dx: -0.9, dy: 0.2, lid: 0.45, brow: c6o_frown(0.2, false) }; mouth = 'flat'; acc = 'sweat'; }       // the eyes slide aside
  else if (t < T.spill0) { eyes = { dx: 0.5, dy: 0.7, lid: 0.2, brow: c6o_frown(-0.4, false) }; mouth = 'flat'; acc = 'sweat'; }      // down at the jug, trembling
  else if (t < T.clutch) { eyes = { dx: 0.4, dy: 0.9, lid: 0, big: true, brow: c6o_frown(-0.8, false) }; mouth = 'O'; acc = 'sweat'; } // the spill: fear
  else if (t < T.sway0) { eyes = { dx: 0, dy: -0.4, lid: 0, big: true, brow: c6o_frown(-1, false) }; mouth = 'yell'; }                // no breath: a gasp that brings no air
  else { eyes = { dx: 0, dy: -0.6, lid: 1 }; mouth = 'O'; }                                                                             // eyes squeeze, he sways
  const tilt = t > T.sway0 ? -0.12 * clamp((t - T.sway0) / 0.2) : t > T.slide && t < T.v_pour ? 0.06 : t > T.v_pour && t < T.clutch ? 0.12 : 0;
  const pale = clamp((t - T.clutch) / 0.5) * 0.55;
  return { x, y, s, L, R, eyes, mouth, acc, tilt, pale, tr };
}
function c6o_liar(t) {
  const T = c6o_T(), st = c6o_liarState(t), { x, y, s } = st, skin = st.pale > 0 ? mixHex('#d8b090', '#d8dce4', st.pale) : '#d8b090';
  // sway, then the fall back onto the couch (rotation about the hip; head to the left)
  const sway = t > T.sway0 && t < T.fall0 ? 0.05 * Math.sin((t - T.sway0) * 22) : 0, fu = clamp((t - T.fall0) / (T.land - T.fall0)), rot = -1.5 * easeIn(fu) + sway;
  const piv = fu > 0 ? [x, y - 150 * s] : [x, y], lift = fu > 0 ? -lerp(0, 92, easeIn(fu)) : 0;
  X.save(); X.translate(piv[0], piv[1] + lift); X.rotate(rot); X.translate(-piv[0], -piv[1]);
  const g = LIAR({ t, x, y, s, flip: false, L: st.L, R: st.R, eyes: 'open', blink: false, mouth: st.mouth, acc: st.acc, tilt: st.tilt, skin, seed: 160 });
  c6o_eyes(g, s, 1, skin, st.eyes);
  // the jug in his left hand (forward), tipping on "swore"
  let jug = null;
  if (t < T.jugDrop) { const tl = 1.15 * ease((t - T.tip0) / (T.tip1 - T.tip0)), [hx, hy] = g.hands[0];
    jug = c6o_jug(hx - 4 * s, hy - 2 * s, s * 0.95, tl, { fill: t < T.spill0 ? 1 : 0, cold: clamp((t - T.cold0) / 0.4) });
    c6o_dot(hx, hy, 17 * s, skin); }
  X.restore();
  const tf = p => c6o_rotP([p[0], p[1]], piv, rot).map((v, i) => v + (i ? lift : 0));
  return { g, head: tf(g.head), mouth: tf(g.mouth), hands: g.hands.map(tf), R: g.R, jug };
}
// the spilled water: from the spout to the floor, a pool whose glow turns cold blue, frost creeping over the marble, mist rising
const C6O_POOL = { x: 1442, y: 968 };
function c6o_spill(t, jug) {
  const T = c6o_T(), tt = twos(t), cold = clamp((t - T.cold0) / (T.cold1 - T.cold0)), P0 = C6O_POOL;
  const stream = clamp((t - T.spill0) / 0.1) * (1 - clamp((t - T.spill0 - 0.75) / 0.3));
  if (jug && stream > 0) { const [sx, sy] = jug.spout, ex = P0.x - 6, ey = P0.y - 6;
    X.save(); X.globalAlpha = stream; X.lineCap = 'round'; X.strokeStyle = mixC('#2c3c68', '#9ad8ff', cold); X.lineWidth = 7; X.beginPath(); X.moveTo(sx, sy); X.quadraticCurveTo(sx + 14, sy + 40, ex, Math.min(ey, lerp(sy, ey, clamp((t - T.spill0) / 0.16)))); X.stroke();
    for (let k = 0; k < 4; k++) { const u = (tt * 2.4 + k / 4) % 1; circ(lerp(sx, ex, u) + 8 * Math.sin(u * 3), lerp(sy, ey, u * u), 2.4); X.fillStyle = '#e8f4ff'; X.fill(); } X.restore(); }
  const pu = clamp((t - T.splash) / 0.5); if (pu <= 0) return;
  const rx = 18 + 58 * easeOut(pu);
  { const g = X.createRadialGradient(P0.x, P0.y, 4, P0.x, P0.y, 160); g.addColorStop(0, `rgba(${cold > 0.5 ? '150,220,255' : '150,190,255'},${0.4 * pu})`); g.addColorStop(1, 'rgba(150,200,255,0)'); X.fillStyle = g; X.fillRect(P0.x - 160, P0.y - 160, 320, 320); }
  ell(P0.x, P0.y, rx, rx * 0.2); X.fillStyle = mixC('#2a3a64', '#7cc8f0', cold); X.fill(); X.lineWidth = 2; X.strokeStyle = cold > 0.5 ? '#e8f8ff' : '#6a8ac0'; X.stroke();
  const r2 = (tt * 0.9) % 1; X.save(); X.globalAlpha = 0.6 * (1 - r2); ell(P0.x, P0.y, rx * (0.3 + 0.6 * r2), rx * 0.2 * (0.3 + 0.6 * r2)); X.strokeStyle = '#ffffff'; X.lineWidth = 2; X.stroke(); X.restore();
  const d = t - T.splash; if (d > 0 && d < 0.5) for (let k = 0; k < 9; k++) { const a = -Math.PI * (0.1 + 0.8 * rnd(k)), v = 90 + 80 * rnd(k * 3); circ(P0.x + Math.cos(a) * v * d, P0.y + Math.sin(a) * v * d + 300 * d * d, 3 * (1 - d / 0.5)); X.fillStyle = '#d8ecff'; X.fill(); }
  const fr = clamp((t - T.frost0) / 0.9); if (fr > 0) { X.save(); X.strokeStyle = 'rgba(240,250,255,.9)'; X.lineWidth = 2.2; X.lineCap = 'round';       // frost crystals creeping out over the marble
    for (let k = 0; k < 14; k++) { const a = Math.PI * (k / 14) * 2, L = (rx + 20 + 70 * rnd(k)) * fr, cx = P0.x + Math.cos(a) * rx * 0.8, cy = P0.y + Math.sin(a) * rx * 0.16, ex = P0.x + Math.cos(a) * L, ey = P0.y + Math.sin(a) * L * 0.22;
      X.beginPath(); X.moveTo(cx, cy); X.lineTo(ex, ey); X.stroke(); const mx = lerp(cx, ex, 0.6), my = lerp(cy, ey, 0.6); X.beginPath(); X.moveTo(mx, my); X.lineTo(mx + Math.cos(a + 0.6) * 12 * fr, my + Math.sin(a + 0.6) * 3 * fr); X.moveTo(mx, my); X.lineTo(mx + Math.cos(a - 0.6) * 12 * fr, my + Math.sin(a - 0.6) * 3 * fr); X.stroke(); }
    X.restore(); }
  if (cold > 0) for (let k = 0; k < 5; k++) { const u = (tt * 0.5 + k / 5) % 1; X.save(); X.globalAlpha = 0.45 * cold * (1 - u); ell(P0.x - 30 + k * 15, P0.y - 10 - u * 70, 14 + u * 16, 6 + u * 6); X.fillStyle = '#eef8ff'; X.fill(); X.restore(); }   // cold mist rising
}
// the dropped jug lying in the pool (from the clutch on)
function c6o_droppedJug(t) {
  const T = c6o_T(), d = t - T.jugDrop; if (d < 0) return;
  const u = clamp(d / 0.24), x = lerp(C6O_LIAR.x + 50, C6O_POOL.x - 30, u), y = lerp(C6O_LIAR.y - 170, C6O_POOL.y - 8, u * u) - (u >= 1 ? 6 * c6o_bump(t, T.jugDrop + 0.24, 0.2) : 0);
  c6o_jug(x, y, 0.57, lerp(1.1, 1.9, u), { fill: 0 });
}
// the liar lying on the couch after the fall: drawn lying (not a rotated standing figure), head on the pillow turned toward us
function c6o_lying(t, o = {}) {
  const T = c6o_T(), B = C6O_COUCH, s = C6O_LIAR.s, M = B.top - 2, pale = 0.75, bounce = 4 * c6o_bump(t, T.land, 0.22);
  const skin = mixHex('#d8b090', '#dfe2ea', pale), robe = mixHex('#8a8a7a', '#b4b8c4', 0.35), hair = mixHex('#5a4a3a', '#7a7470', 0.3);
  const hx = B.x0 + 46, hy = M - 30 - bounce, R = 58 * s;
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  // legs and feet (under the robe, to the couch's end)
  rr(B.x0 + 170, M - 40 - bounce, 210, 36, 16); X.fillStyle = robe; X.fill(); X.lineWidth = 3; X.strokeStyle = shade(robe, 0.55); X.stroke();
  ell(B.x1 - 34, M - 34 - bounce, 11, 16, 0.2); X.fillStyle = '#2a2a30'; X.fill(); ell(B.x1 - 48, M - 30 - bounce, 10, 15, 0.1); X.fill();
  // the body
  rr(hx + 26, M - 56 - bounce, 170, 52, 22); X.fillStyle = robe; X.fill(); X.lineWidth = 3.5; X.strokeStyle = shade(robe, 0.55); X.stroke();
  rr(hx + 140, M - 54 - bounce, 12, 48, 4); X.fillStyle = shade(robe, 0.6); X.fill();                                  // the belt
  // the far arm along his side; the near arm on his chest or reaching for the bowl
  const limb = (a, b, w) => { line(a[0], a[1], b[0], b[1], w + 6, shade(robe, 0.5)); line(a[0], a[1], b[0], b[1], w, shade(robe, 1.08)); };
  const sh = [hx + 50, M - 44 - bounce], rest = [hx + 156, M - 18 - bounce], reach = o.hand || rest, down = reach[1] > sh[1] + 30;
  const el = down ? [lerp(sh[0], reach[0], 0.55), lerp(sh[1], reach[1], 0.35) - 8] : [hx + 104, M - 26 - bounce];
  limb(sh, el, 20); limb(el, reach, 17); c6o_dot(reach[0], reach[1], 11, skin);
  if (o.fingers) for (let i = 0; i < 3; i++) { const a = 1.2 + i * 0.35; line(reach[0], reach[1], reach[0] + Math.cos(a) * 15, reach[1] + Math.sin(a) * 15, 5, shade(skin, 0.6)); line(reach[0], reach[1], reach[0] + Math.cos(a) * 14, reach[1] + Math.sin(a) * 14, 3.4, skin); }
  // the head on the pillow, tipped back, turned toward us
  X.save(); X.translate(hx, hy); X.rotate(-0.42);
  rr(-14, 18, 28, 26, 8); X.fillStyle = skin; X.fill();
  circ(0, 0, R); X.fillStyle = skin; X.fill(); X.lineWidth = 3; X.strokeStyle = shade(skin, 0.55); X.stroke();
  X.save(); circ(0, 0, R); X.clip(); X.fillStyle = hair; X.fillRect(-R, -R, 2 * R, R * 0.62); X.restore();
  const eo = o.eyes || { lid: 1 };
  for (const k of [-1, 1]) { const ex = 6 + k * 13, ey = 4;
    if ((eo.lid || 0) > 0.9) { X.beginPath(); X.arc(ex, ey - 1, 6, 0.3, Math.PI - 0.3); X.lineWidth = 2.6; X.strokeStyle = DARK; X.stroke(); continue; }
    const eh = 6.5 * (1 - 0.5 * (eo.lid || 0)); ell(ex, ey, 6, eh); X.fillStyle = '#f4f2ee'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = shade(skin, 0.5); X.stroke();
    X.save(); ell(ex, ey, 6, eh); X.clip(); circ(ex + (eo.dx || 0) * 3, ey + (eo.dy || 0) * 2.5, 3.4); X.fillStyle = DARK; X.fill(); X.restore();
    line(ex - 6.5, ey - eh + 0.4, ex + 6.5, ey - eh + 0.4, 2.4, DARK); line(ex - 7, ey - 11 - k * 2, ex + 7, ey - 11 + k * 1, 2.6, DARK); }     // heavy lids, sad brows
  X.beginPath(); X.arc(6, 21, 5, Math.PI + 0.5, -0.5); X.lineWidth = 2.6; X.strokeStyle = '#6a4a40'; X.stroke();                     // a slack downturned mouth
  for (const k of [-1, 1]) { ell(6 + k * 15, 12, 6, 3); X.fillStyle = 'rgba(150,160,190,.35)'; X.fill(); }                           // grey under the eyes
  X.restore();
  X.restore();
  return { head: [hx, hy], R };
}

// --- the feast: the long table, the four seated guests, Hestia serving, Zeus at the head with the bolt, Styx's children by him
function c6o_feast(t, o = {}) {
  const T = c6o_T(), F = C6O_FEAST, sit = 0.55, drop = 40 * sit, gy = F.floor - 12, out = {};
  const turned = clamp((t - T.freeze) / 0.25);                      // they stop and turn to the liar
  const watch = t > T.freeze, door = t > T.v_breathless;            // (in the year views they feast on and never look at him)
  // Zeus's chair, then Zeus seated at the head, facing down the table toward the liar
  { const Z = C6O_ZEUS; rr(Z.x - 6, Z.y - 236, 56, 200, 14); X.fillStyle = '#e8be56'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#a8801e'; X.stroke();
    rr(Z.x - 46, Z.y - 74, 100, 18, 8); X.fillStyle = '#d8a93a'; X.fill(); X.stroke(); rr(Z.x + 30, Z.y - 60, 14, 60, 4); X.fill(); X.stroke(); }
  // the children standing by him (behind his chair, right)
  for (const K of C6O_KIDS) { const [hair, hl] = C6O_KIDHAIR[K.i], frown = K.i === 3 ? 0.7 : K.i === 0 ? 0.4 : 0.2;
    out['kid' + K.i] = STYXCHILD(K.i, { t, x: K.x, y: F.floor + 2, s: 0.3, flip: true, L: 'rest', R: K.i === 3 ? 'fist' : 'rest', look: -0.6, lookUp: 0.1, mouth: watch && !door ? 'flat' : 'smile',
      brow: watch && !door ? c6o_frown(frown, true) : 0, hair, hairLong: hl || undefined, seed: 112 + K.i }); }
  const Z = C6O_ZEUS, zF = clamp((t - T.zFrown) / 0.25), zs = 0.6;
  const zL = c6o_arm(Z.x, Z.y, zs, -1, Z.x - 40 * zs, Z.y - 110 * zs, 40 * zs);                        // his other hand rests on his knee
  const zg = ZEUS({ t, x: Z.x, y: Z.y, s: zs, flip: true, pose: 'sit', L: zL, R: [0.24, 0.5], look: -0.8, lookUp: 0.05, mouth: watch ? 'flat' : 'smile',
    brow: c6o_frown(watch && !door ? 0.25 + 0.75 * zF : 0.1, true), tilt: watch && !door ? 0.05 * zF : 0, seed: 21 });
  c6o_bolt(t, zg, zs, 0.3, 0.3 + 0.7 * c6o_bump(t, T.zFrown + 0.02, 0.7)); out.zeus = zg;
  // Victory hovering at his shoulder
  { const lift = 150 + Math.sin(t * 3.1) * 6, x = Z.x + 34, y = F.floor - lift, flap = Math.max(0, Math.sin(twos(t) * 16)) * 0.7;
    c6o_wings(x, y - 290 * 0.29 + 10 * 0.29, 0.29, watch && !door ? lerp(0.85, 0.35, turned) : 0.85, watch && !door ? 0 : flap);
    out.kid1 = STYXCHILD(1, { t, x, y, s: 0.29, flip: true, L: 'rest', R: 'rest', look: -0.6, lookUp: 0.1, mouth: watch && !door ? 'O' : 'smile', hair: '#8a5a22', hairLong: '#8a5a22', seed: 113 }); }
  // the guests seated behind the table: hands resting on its top; Poseidon passing a bowl to Hera; Demeter's cup on the way to her lips
  C6O_GUESTS.forEach((G, i) => {
    const x = G.x, flipT = true, stop = watch && !door;
    let L = c6o_arm(x, gy, sit, -1, x - 30, F.top - 2, drop), R = c6o_arm(x, gy, sit, 1, x + 16, F.top - 2, drop), mouth = 'smile', brow = 0, lookUp = 0, tilt = 0, eyes = 'open';
    if (i === 0) R = poseAt(t, [[0, c6o_arm(x, gy, sit, 1, x + 4, gy - 250 * sit, drop)], [T.freeze + 0.05, c6o_arm(x, gy, sit, 1, x + 12, gy - 205 * sit, drop)], [T.v_breathless, c6o_arm(x, gy, sit, 1, x + 4, gy - 250 * sit, drop)]], 0.3);   // Demeter's cup stops below her lips
    if (i === 2) L = c6o_arm(x, gy, sit, -1, x - 46, F.top - 22, drop);                                                                  // Poseidon holds the bowl out
    if (i === 1) L = poseAt(t, [[0, c6o_arm(x, gy, sit, -1, x + 34, F.top - 20, drop)], [T.freeze + 0.05, c6o_arm(x, gy, sit, -1, x + 10, F.top - 6, drop)], [T.v_breathless, c6o_arm(x, gy, sit, -1, x + 34, F.top - 20, drop)]], 0.3);   // Hera's hand reaching for it, then pulled back
    if (stop) { mouth = 'flat'; brow = c6o_frown(0.35 + (i === 3 ? 0.5 * clamp((t - T.hadesNarrow) / 0.3) : 0), flipT); eyes = i === 3 && t > T.hadesNarrow ? 'half' : 'open'; lookUp = 0.05; }
    else if (!door) { mouth = Math.floor(t * 5 + i * 2) % 3 === 0 ? 'O' : 'smile'; }
    else { mouth = Math.floor(t * 4 + i * 2) % 4 === 0 ? 'O' : 'smile'; tilt = 0.06 * Math.sin(t * 2 + i); }
    const g = G.f({ t, x, y: gy, s: sit, flip: flipT, pose: 'sit', L, R, mouth, brow, eyes, lookUp, tilt, look: -0.6, seed: G.seed });
    if (i === 0) { const [hx, hy] = g.hands[1]; X.save(); X.translate(hx, hy - 4); X.scale(0.8, 0.8); c6o_cup(0, 0, 1); X.restore(); c6o_dot(hx, hy, 17 * sit, '#e8c09a'); }
    if (i === 2) { const [hx, hy] = g.hands[0]; c6o_bowl(hx - 6, hy + 2, 0.7, { full: true, t }); c6o_dot(hx, hy, 17 * sit, '#d8b090'); }
    out['g' + i] = g;
  });
  // the table over their laps: gold dishes, fruit, goblets, a cloth runner
  rr(F.x0, F.top, F.x1 - F.x0, 14, 6); X.fillStyle = '#c8a060'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a5030'; X.stroke();
  X.fillStyle = '#9a7442'; X.fillRect(F.x0 + 8, F.top + 14, F.x1 - F.x0 - 16, 46); X.strokeRect(F.x0 + 8, F.top + 14, F.x1 - F.x0 - 16, 46);
  X.fillStyle = '#3f6fb0'; X.fillRect(F.x0 + 8, F.top + 14, F.x1 - F.x0 - 16, 10);
  for (const x of [F.x0 + 22, F.x1 - 22]) { X.fillStyle = '#8a6a3a'; X.fillRect(x - 8, F.top + 60, 16, F.floor - F.top - 60); }
  for (let i = 0; i < 5; i++) { const x = F.x0 + 32 + i * 64; ell(x, F.top - 1, 20, 5); X.fillStyle = '#d8a93a'; X.fill(); circ(x - 5 + (i % 2) * 9, F.top - 8, 7.5); X.fillStyle = ['#c8372b', '#e8c060', '#8a4a8a', '#7aa040', '#e88a3a'][i]; X.fill(); }
  // Hestia standing at the table's left end with a big bowl (she serves); she stops and looks at him
  { const H = C6O_HESTIA, hs = 0.58, look = watch && !door, bowlAt = [H.x + 40, H.y - 150];   // the big bowl held at her waist (never at her face: she watches, she isn't drinking)
    const L = c6o_arm(H.x, H.y, hs, -1, bowlAt[0] - 18, bowlAt[1] + 6), R = c6o_arm(H.x, H.y, hs, 1, bowlAt[0] + 20, bowlAt[1] + 6);
    const hg = HESTIA({ t, x: H.x, y: H.y, s: hs, flip: !look ? false : t > T.hestiaLook || t < T.v_pour ? true : true, L, R, look: look ? -0.8 : 0.6, lookUp: look && t > T.spill0 ? -0.6 : 0,
      mouth: look ? (t > T.spill0 && t < T.v_breathless ? 'O' : 'flat') : 'smile', brow: look ? c6o_frown(0.5, true) : 0, seed: 101 });
    c6o_bowl(bowlAt[0], bowlAt[1] + 14, 0.85, { full: true, t }); c6o_dot(hg.hands[0][0], hg.hands[0][1], 17 * hs, '#e8c09a'); c6o_dot(hg.hands[1][0], hg.hands[1][1], 17 * hs, '#e8c09a'); out.hestia = hg; }
  return out;
}

// the hall at t with the feast, the couch, the liar (standing, falling or lying), the spill; o.lie: draw him lying; o.year: the seasons
function c6o_hallFeast(t, o = {}) {
  const T = c6o_T(), out = {};
  PLACES.olympus_hall(t, { slope: 1, rich: 1, ocean: 1, othrys: 1, eagles: 1, river: 1, glow: C6O_GLOW, mist: 0.45,
    back: () => { c6o_seasonLand(t); },
    cast: () => {
      out.feast = c6o_feast(t);
      c6o_couch();
      if (t >= T.land) out.lie = c6o_lying(t, o.lieO ? o.lieO(t) : {});
      c6o_low(t, { petals: true });
      if (t > T.splash) c6o_spill(t, null);
      if (t < T.land) { out.liar = c6o_liar(t); if (t < T.jugDrop) c6o_spill(t, out.liar.jug); }
      c6o_droppedJug(t);
    },
    front: () => { c6o_fallers(t); } });
  c6o_seasonTint(t);
  return out;
}

// ---------- 2b. the open end with Styx and Zeus ([apart], before the clouds) ----------
function c6o_styxHall(t) {
  const T = c6o_T(), s = 0.56, x = c6o_k(t, [[T.walk0, C6O_STYX0], [T.walk0 + 1.3, C6O_STYX0 - 150, 'l']]), y = c6o_gy(x, 4), flip = t > T.turnS;
  const walking = t > T.walk0 + 0.04, bow = 0.2 * c6o_bump(t, T.sBow, 0.5);
  return STYX({ t, x, y, s, flip, L: walking ? 'rest' : [0.3, 0.6], R: walking ? 'rest' : [0.3, 0.6], walk: walking ? 2.0 : 0, look: flip ? 0.3 : 0.5, lookUp: flip ? -0.25 : 0.3,
    mouth: flip ? 'flat' : 'smile', brow: c6o_frown(flip ? 0.15 : 0, flip), eyes: bow > 0.1 ? 'half' : 'open', tilt: bow + (flip ? 0.08 : 0), seed: 111 });
}
function c6o_zeusEdge(t) {
  const T = c6o_T(), s = 0.6, x = C6O_ZX, y = c6o_gy(x, 10);
  const g = ZEUS({ t, x, y, s, flip: true, L: 'rest', R: poseAt(t, [[0, [0.35, -0.45]], [T.t0 + 0.5, [0.22, 0.55]]], 0.4), look: -0.6, lookUp: -0.35, mouth: t > T.zNod && t < T.turnS + 0.3 ? 'smile' : 'flat',
    brow: c6o_frown(t < T.zNod ? 0.4 : t > T.turnS + 0.3 ? 0.2 : 0, true), tilt: 0.2 * c6o_bump(t, T.zNod, 0.5), seed: 21 });
  c6o_bolt(t, g, s, lerp(0.1, 0.3, clamp((t - T.t0 - 0.5) / 0.4)), 0.3);
  return g;
}
function c6o_kidsEdge(t) {
  const T = c6o_T();
  for (const K of C6O_HEEL) { const [hair, hl] = C6O_KIDHAIR[K.i], s = [0.32, 0.3, 0.35, 0.34][K.i], gy = c6o_gy(K.x, K.dz);
    if (K.i === 1) { const lift = K.lift + Math.sin(t * 3.2) * 6, flap = Math.max(0, Math.sin(twos(t) * 16)) * 0.7, y = gy - lift;
      c6o_wings(K.x, y - 290 * s + 10 * s, s, 0.85, flap);
      STYXCHILD(1, { t, x: K.x, y, s, flip: true, L: 'rest', R: poseAt(t, [[0, 'rest'], [T.vWave, 'wave'], [T.vWave + 0.9, 'rest']], 0.25), look: -0.5, lookUp: -0.3, mouth: 'smile', hair, hairLong: hl, seed: 113 });
      ell(K.x, gy + 4, 22, 4); X.fillStyle = 'rgba(0,0,0,.12)'; X.fill(); continue; }
    STYXCHILD(K.i, { t, x: K.x, y: gy, s, flip: true, L: 'rest', R: 'rest', look: -0.5, lookUp: 0.2, mouth: K.i === 0 ? 'smile' : 'flat', brow: c6o_frown(K.i === 3 ? 0.5 : 0.2, true), hair, hairLong: hl || undefined, seed: 112 + K.i }); }
}
function c6o_hallEdge(t) {
  const T = c6o_T();
  PLACES.olympus_hall(t, { slope: 1, rich: 1, ocean: 1, othrys: 1, eagles: 1, river: 1, glow: C6O_GLOW, mist: 0.45, pulses: [T.icy + 0.02],
    cast: () => { const list = [[c6o_gy(C6O_ZX, 10), () => c6o_zeusEdge(t)], [c6o_gy(c6o_k(t, [[T.walk0, C6O_STYX0], [T.walk0 + 1.3, C6O_STYX0 - 150, 'l']]), 4), () => c6o_styxHall(t)], [900, () => c6o_kidsEdge(t)]];
      list.sort((a, b) => a[0] - b[0]); for (const [, f] of list) f(); } });
}
// the cloud wipe: white clouds rising past the camera as it sinks into the cloud sea
function c6o_wipe(t, tc) {
  const a = ease((t - (tc - 0.4)) / 0.34) * (1 - ease((t - (tc + 0.06)) / 0.4)); if (a <= 0) return;
  screen(); X.save(); X.globalAlpha = a * 0.9; X.fillStyle = '#eef2f8'; X.fillRect(-10, -10, W + 20, H + 20); X.restore();
  for (let i = 0; i < 14; i++) { const y = ((i * 170 - (t - tc) * 2400) % 2700 + 2700) % 2700 - 520, x = 40 + rnd(i * 3) * 1840, r = 240 + 170 * rnd(i);
    X.save(); X.globalAlpha = Math.min(1, a * 1.3); X.fillStyle = i % 2 ? '#ffffff' : '#dde4ee'; ell(x, y, r, r * 0.42); X.fill(); ell(x - r * 0.45, y + 20, r * 0.6, r * 0.32); X.fill(); X.restore(); }
}

// ---------- 2c. Styx's house: a crag above the cloud sea at dusk, far from Olympus ----------
const C6O_PIL = [650, 728, 806, 874, 952, 1030], C6O_FALL = { x: 1172, top: 80, bot: 660 }, C6O_POOLH = { x: 1172, y: 666 };
const C6O_ROCKS = [[800, 272, 50, 30], [896, 276, 46, 28], [745, 322, 58, 34], [850, 314, 66, 38], [946, 330, 52, 30], [690, 375, 58, 34], [790, 368, 64, 38],
  [895, 370, 62, 36], [990, 380, 52, 32], [650, 424, 55, 30], [740, 418, 62, 34], [840, 420, 66, 32], [940, 418, 62, 34], [1030, 424, 52, 30]];
const C6O_SPATH = [[548, 804], [574, 756], [608, 708], [640, 670], [672, 646], [820, 646]];      // the path up the crag onto her floor, then inside
function c6o_pathAt(u) { const P0 = C6O_SPATH, L = [0]; for (let i = 1; i < P0.length; i++) L.push(L[i - 1] + Math.hypot(P0[i][0] - P0[i - 1][0], P0[i][1] - P0[i - 1][1]));
  const d = clamp(u) * L[L.length - 1]; for (let i = 1; i < P0.length; i++) if (d <= L[i]) { const f = (d - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(P0[i - 1][0], P0[i][0], f), lerp(P0[i - 1][1], P0[i][1], f)]; } return P0[P0.length - 1]; }
function c6o_boulder(x, y, rx, ry, seed, col) {
  X.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = 0.84 + 0.2 * rnd(seed * 7 + i); X.lineTo(x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r); } X.closePath();
  X.fillStyle = col; X.fill(); X.lineWidth = 4; X.strokeStyle = '#2a2e38'; X.stroke();
  line(x - rx * 0.5, y - ry * 0.45, x + rx * 0.2, y - ry * 0.6, 3, shade(col, 1.25), 0.7);
}
function c6o_fall(t, shimmer) {                                    // the cold stream falling from the cliff's lip into a rock pool
  const F = C6O_FALL, tt = twos(t), H = F.bot - F.top;
  P([[F.x - 8, F.top], [F.x + 8, F.top], [F.x + 18, F.bot], [F.x - 18, F.bot]]); X.fillStyle = '#a4bcd2'; X.fill();
  for (let k = 0; k < 16; k++) { const y = F.top + ((rnd(k * 3) * H + tt * 420 * (0.8 + 0.4 * rnd(k))) % H), w = 8 + 10 * (y - F.top) / H, x = F.x + (rnd(k * 5) - 0.5) * w * 1.4; line(x, y, x, y + 26, 3, '#f2f8ff', 0.9); }
  for (let k = 0; k < 8; k++) { if (Math.sin(tt * 7 + k * 2.1) < 0.55) continue; const y = F.top + rnd(k * 9 + Math.floor(tt * 2)) * H, x = F.x + (rnd(k * 4) - 0.5) * 24;   // glitter
    X.save(); X.translate(x, y); X.fillStyle = '#ffffff'; P([[0, -7], [1.6, -1.6], [7, 0], [1.6, 1.6], [0, 7], [-1.6, 1.6], [-7, 0], [-1.6, -1.6]]); X.fill(); X.restore(); }
  if (shimmer > 0) { const y = F.bot - shimmer * H; X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(F.x, y, 2, F.x, y, 70); g.addColorStop(0, 'rgba(220,240,255,.95)'); g.addColorStop(1, 'rgba(220,240,255,0)'); X.fillStyle = g; X.fillRect(F.x - 70, y - 70, 140, 140); X.restore(); }
  ell(C6O_POOLH.x, C6O_POOLH.y, 46, 10); X.fillStyle = '#2c3c60'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#5a6a88'; X.stroke();      // the rock pool
  for (let k = 0; k < 6; k++) { const r = (tt * 0.9 + k / 6) % 1; X.save(); X.globalAlpha = 0.55 * (1 - r); ell(F.x + (rnd(k) - 0.5) * 30, F.bot - r * 46, 16 + r * 26, 8 + r * 10); X.fillStyle = '#eef4fa'; X.fill(); X.restore(); }   // spray
}
function c6o_stream(t) {                                            // the pool's overflow runs off the crag as her dark river
  const pts = [[1206, 668], [1252, 690], [1300, 736], [1350, 812], [1385, 890], [1405, 980]], tt = twos(t);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = '#7a8496'; X.lineWidth = 16; P(pts, false); X.stroke(); X.strokeStyle = '#2c3858'; X.lineWidth = 10; P(pts, false); X.stroke(); X.restore();
  for (let k = 0; k < 8; k++) { const u = (tt * 0.45 + k / 8) % 1, i = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1))), f = u * (pts.length - 1) - i; line(lerp(pts[i][0], pts[i + 1][0], f) - 5, lerp(pts[i][1], pts[i + 1][1], f), lerp(pts[i][0], pts[i + 1][0], f) + 5, lerp(pts[i][1], pts[i + 1][1], f) + 1, 2, '#8a9ac0', 0.9); }
}
function c6o_house(t, o = {}) {
  const T = c6o_T(), tt = twos(t), dusk = clamp((t - T.h0) / 3);
  skyGrad('#141a32', '#3a4066', '#b88a8c', -300, 760);
  starsField(t, 90, 0.15 + 0.6 * dusk, 77, -400, 2800, -300, 640);                                                                 // the first stars come out
  layer(0.3, () => {                                                                                                               // far Olympus, small and bright on the horizon
    P([[40, 730], [120, 662], [170, 620], [192, 608], [214, 614], [250, 650], [340, 730]]); X.fillStyle = '#a8b0c8'; X.fill();
    P([[170, 620], [192, 608], [214, 614], [232, 632], [210, 628], [192, 638], [178, 632]]); X.fillStyle = '#eef0f6'; X.fill();
    const fl = 1 + 3.2 * c6o_bump(t, T.glint, 1.0), tw = (0.6 + 0.4 * Math.sin(tt * 3)) * Math.min(1, fl), g = X.createRadialGradient(192, 602, 1, 192, 602, 24 * fl); g.addColorStop(0, `rgba(255,226,140,${tw})`); g.addColorStop(1, 'rgba(255,226,140,0)'); X.fillStyle = g; X.fillRect(192 - 26 * fl, 602 - 26 * fl, 52 * fl, 52 * fl);
    circ(192, 603, 3.4); X.fillStyle = '#ffe08a'; X.fill(); });
  layer(0.5, () => { for (let i = 0; i < 9; i++) { const cx = ((i * 330 + t * 10) % 3000) - 600, cy = 712 + rnd(i + 3) * 30; X.fillStyle = '#b4bccc'; ell(cx, cy, 230, 34); X.fill(); X.fillStyle = 'rgba(236,190,180,.55)'; ell(cx + 20, cy - 18, 150, 10); X.fill(); }
    X.fillStyle = '#b4bccc'; X.fillRect(-1000, 726, 5000, 800); });                                                                 // the far cloud sea, its tops pink with dusk
  P([[860, 1300], [880, 700], [905, 380], [940, 190], [975, 128], [1000, 114], [1060, 108], [1140, 86], [1250, 66], [1360, 118], [1470, 250], [1550, 470], [1600, 700], [1640, 1300]]); X.fillStyle = '#2c3240'; X.fill();   // the high cliff
  X.lineWidth = 4; X.strokeStyle = '#1c202a'; X.stroke();
  for (let i = 0; i < 9; i++) { const x = 1080 + rnd(i * 3) * 420, y = 200 + rnd(i * 5) * 440; if (Math.abs(x - C6O_FALL.x) < 30) continue; line(x, y, x + 20 + rnd(i) * 40, y + 40 + rnd(i * 2) * 60, 3, '#3a404e'); }
  for (let k = 0; k < 5; k++) { ell(C6O_FALL.x + (k - 2) * 12, C6O_FALL.top + 2, 7, 3); X.fillStyle = '#eef6ff'; X.fill(); }     // ice on the lip
  P([[470, 1300], [500, 900], [540, 760], [600, 690], [680, 662], [1000, 654], [1172, 664], [1270, 700], [1340, 780], [1390, 900], [1420, 1300]]); X.fillStyle = '#3c4250'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#262a34'; X.stroke();   // the crag
  for (let i = 0; i < 10; i++) { const x = 560 + rnd(i * 7) * 720, y = 720 + rnd(i * 3) * 160; line(x, y, x + 30 + rnd(i) * 40, y + 10 + rnd(i * 4) * 20, 3, '#30353f'); }
  line(548, 804, 574, 756, 9, '#545a68'); line(574, 756, 608, 708, 9, '#545a68'); line(608, 708, 640, 670, 9, '#545a68'); line(640, 670, 672, 652, 9, '#545a68');   // her worn path up the crag
  c6o_fall(t, o.shimmer || 0); c6o_stream(t);
  X.fillStyle = '#141822'; X.fillRect(630, 470, 430, 172);                                                                         // the dark room inside
  { const lamp = clamp((t - T.hIn + 0.2) / 0.5), gi = X.createRadialGradient(840, 600, 4, 840, 600, 220); gi.addColorStop(0, `rgba(${lerp(90, 170, lamp)},${lerp(120, 210, lamp)},${lerp(170, 255, lamp)},${0.35 + 0.4 * lamp})`); gi.addColorStop(1, 'rgba(90,120,170,0)'); X.fillStyle = gi; X.fillRect(630, 470, 430, 172); }
  rr(606, 640, 468, 16, 4); X.fillStyle = '#8a8e9a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#5a5e6a'; X.stroke(); rr(592, 654, 496, 12, 4); X.fillStyle = '#767a86'; X.fill(); X.stroke();
  if (o.cast) o.cast(t);                                                                                                           // Styx, behind the pillars' front
  for (const x of C6O_PIL) { rr(x - 15, 470, 30, 170, 4); X.fillStyle = '#c4ccd8'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6e7688'; X.stroke();
    X.fillStyle = '#eef3fa'; X.fillRect(x - 9, 474, 6, 162); line(x + 8, 474, x + 8, 636, 2, '#8e96a8');
    rr(x - 21, 460, 42, 12, 3); X.fillStyle = '#d4dae4'; X.fill(); X.stroke(); rr(x - 21, 632, 42, 10, 3); X.fill(); X.stroke();
    const d = (t - T.gleam) / 0.6 - (x - 640) / 420; if (d > -0.15 && d < 0.15) { const a = 1 - Math.abs(d) / 0.15; X.save(); X.globalAlpha = a * 0.9; X.fillStyle = '#ffffff'; X.fillRect(x - 15, 470, 30, 170); X.restore(); } }
  rr(612, 446, 456, 26, 4); X.fillStyle = '#8a909e'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#4e5260'; X.stroke();
  C6O_ROCKS.forEach(([x, y, rx, ry], i) => c6o_boulder(x, y, rx, ry, i + 3, ['#5c606c', '#666a76', '#545864', '#707480'][i % 4]));
  if (o.front) o.front(t);
  for (let i = 0; i < 8; i++) { const cx = ((i * 300 - t * 26) % 2600 + 2600) % 2600 - 500, cy = 830 + rnd(i * 3) * 50, a = 0.3 + 0.2 * rnd(i);   // mist round the crag's foot
    X.save(); X.translate(cx, cy); X.scale(1, 0.32); const g = X.createRadialGradient(0, 0, 10, 0, 0, 300); g.addColorStop(0, `rgba(230,236,246,${a})`); g.addColorStop(1, 'rgba(230,236,246,0)'); X.fillStyle = g; X.fillRect(-300, -300, 600, 600); X.restore(); }
  layer(1.12, () => { X.fillStyle = '#ccd4e2'; for (let i = 0; i < 10; i++) { const cx = ((i * 300 + t * 34) % 3000) - 600; ell(cx, 900 + rnd(i + 1) * 50, 280, 64); X.fill(); } X.fillRect(-1000, 930, 5000, 600); });
  dust(t, 16, 'rgba(220,232,250,.45)', 300, 200, 1400, 800, 8, 91);
}
function c6o_styxHome(t) {                                          // she climbs the crag path from the clouds and walks in between the pillars
  const T = c6o_T(), u = c6o_k(t, [[T.h0, 0], [T.hArrive, 0.62, 'l'], [T.hIn, 1, 'l']]), [x, y] = c6o_pathAt(u), walking = t < T.hIn - 0.05;
  { const g = X.createRadialGradient(x, y - 50, 4, x, y - 50, 90); g.addColorStop(0, 'rgba(200,222,255,.5)'); g.addColorStop(1, 'rgba(200,222,255,0)'); X.fillStyle = g; X.fillRect(x - 90, y - 140, 180, 180); }   // her own cold glow: she reads on the dark rock
  return STYX({ t, x, y: y + 2, s: 0.27, flip: false, L: 'rest', R: 'rest', walk: walking ? 2.2 : 0, look: 0.3, lookUp: 0.1, mouth: 'flat', brow: 0, dim: 0.25 + 0.3 * clamp((x - 680) / 140), seed: 111 });
}
// Styx at the pool: the jug under the fall, overflowing on "sacred"; she lifts it to her chest and turns toward far Olympus
const C6O_SP = { x: 1118, y: 664, s: 0.28 };
function c6o_styxPool(t) {
  const T = c6o_T(), S = C6O_SP, s = S.s, turned = t > T.turnB, sy = S.y - 290 * s + 12 * s;
  const under = [C6O_FALL.x - 14, 606], held = turned ? [S.x - 14, sy + 34] : [S.x + 22, sy + 34];
  const jt = ease((t - T.liftJ) / 0.22), jp = [lerp(under[0], held[0], turned ? 1 : jt), lerp(under[1], held[1], turned ? 1 : jt)];
  const R = c6o_arm(S.x, S.y, s, 1, jp[0] + 6, jp[1] + 2), Lr = c6o_arm(S.x, S.y, s, -1, jp[0] - 4, jp[1] + 10);
  const g = STYX({ t, x: S.x, y: S.y, s, flip: turned, L: turned ? c6o_arm(S.x, S.y, s, -1, jp[0] - 6, jp[1] + 2) : 'rest', R: turned ? c6o_arm(S.x, S.y, s, 1, jp[0] + 8, jp[1] + 8) : R,
    look: turned ? 0.6 : 0.4, lookUp: turned ? 0.35 : -0.3, mouth: t > T.over && !turned ? 'smile' : 'flat', brow: c6o_frown(turned ? 0.15 : 0, turned), eyes: t > T.over && t < T.over + 0.35 ? 'half' : 'open', tilt: turned ? -0.06 : 0.08, seed: 111 });
  const fill = clamp(0.75 + (t - T.v_sworn) / 0.4 * 0.25);
  const j = c6o_jug(jp[0], jp[1], 0.36, 0, { dir: turned ? -1 : 1, fill });
  if (!turned && t < T.liftJ + 0.05) { const tt = twos(t); for (let k = 0; k < 6; k++) { const a = -Math.PI * (0.15 + 0.7 * rnd(k + Math.floor(tt * 6))), v = 10 + 14 * rnd(k * 3); circ(j.mouth[0] + Math.cos(a) * v, j.mouth[1] + Math.sin(a) * v * 0.6, 1.4); X.fillStyle = '#eef6ff'; X.fill(); } }   // splashing off the jug's mouth
  if (t > T.over && t < T.liftJ + 0.3) { const d = t - T.over; for (let k = 0; k < 4; k++) { const yy = j.mouth[1] + 4 + ((d * 60 + k * 9) % 30); line(j.mouth[0] + 8 + k * 2, yy, j.mouth[0] + 8 + k * 2, yy + 5, 1.6, '#dceeff', 0.8); } }   // overflowing down the side
  if (t > T.shimmer && t < T.shimmer + 1.2) { const d = t - T.shimmer; X.save(); X.globalCompositeOperation = 'screen'; const gg = X.createRadialGradient(j.mouth[0], j.mouth[1], 1, j.mouth[0], j.mouth[1], 40); gg.addColorStop(0, `rgba(210,235,255,${0.9 * (1 - d / 1.2)})`); gg.addColorStop(1, 'rgba(210,235,255,0)'); X.fillStyle = gg; X.fillRect(j.mouth[0] - 40, j.mouth[1] - 40, 80, 80); X.restore();
    for (let k = 0; k < 6; k++) { const a = k * 1.05 + d * 2, r = 8 + d * 26; X.save(); X.globalAlpha = 1 - d / 1.2; X.translate(j.mouth[0] + Math.cos(a) * r, j.mouth[1] + Math.sin(a) * r * 0.7 - d * 10); X.fillStyle = '#ffffff'; P([[0, -3.5], [0.8, -0.8], [3.5, 0], [0.8, 0.8], [0, 3.5], [-0.8, 0.8], [-3.5, 0], [-0.8, -0.8]]); X.fill(); X.restore(); } }
  c6o_dot(g.hands[1][0], g.hands[1][1], 17 * s, '#c8d0d8'); if (turned) c6o_dot(g.hands[0][0], g.hands[0][1], 17 * s, '#c8d0d8');
  return { g, jug: j };
}
// the iris through the jug's water: a disc of dark water with silver rings grows from (x, y) to cover the screen (u 0..1)
function c6o_iris(x, y, u) {
  if (u <= 0) return; screen(); const r = 2200 * easeIn(u) + 6, tt = twos(performance.now ? 0 : 0);
  X.save(); circ(x, y, r); X.fillStyle = '#1c2a4c'; X.fill();
  for (let k = 1; k <= 4; k++) { X.globalAlpha = 0.5 / k; X.strokeStyle = '#cfe4ff'; X.lineWidth = 6; circ(x, y, r * (0.22 * k)); X.stroke(); }
  X.globalAlpha = 0.8; X.lineWidth = 8; X.strokeStyle = '#e8f2ff'; circ(x, y, r); X.stroke(); X.restore();
}
// the bubble for the liar: the box sits above and to the right of his head (over the raised hand, clear of every face), its tail
// stops just outside his cheek by the mouth
function c6o_bubble(t, t0, tEnd, hx, hy, R, text) {
  screen(); const w = Math.min(txtW(text, PL.hand, 54) + 128, 1200), h = 120, bx = clamp(hx + R * 0.35, SAFE_X, 1920 - SAFE_X - w), by = clamp(hy - R * 1.45 - h - 26, SAFE_Y, 1080 - SAFE_Y - h);
  const tx = hx + R * 1.3, ty = hy + R * 0.5;
  cueIn(t, t0, tEnd, tx, ty, () => {
    const b0 = clamp(tx - 10, bx + 40, bx + w - 80);
    P([[b0, by + h - 4], [tx, ty], [b0 + 46, by + h - 4]]); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 5; X.strokeStyle = PL.edge; X.stroke();
    rr(bx, by, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[b0 + 4, by + h - 6], [b0 + 42, by + h - 6]], false); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke();
    TYPE = { t, t0: t0 + 0.17, cps: 28 }; txt(text, bx + w / 2, by + 79, PL.hand, 54, PL.ink, 'center'); TYPE = null; });
}

// ---------- 2d. outside the hall at night: the outer steps, the bronze doors ----------
const C6O_D = { x0: 1200, x1: 1400, top: 440, bot: 820, mid: 1300 }, C6O_STEP = [820, 865, 910, 955], C6O_SIT = { x: 862, y: 912, s: 0.5 };
function c6o_spin(t) { const T = c6o_T(), a = Math.max(0, t - T.v_nine - 0.05), b = Math.max(0, Math.min(t, T.e_nine) - T.v_nine - 0.05); return 1.25 * b + 0.02 * Math.max(0, t - T.e_nine) + 0.0 * a; }
function c6o_trail(t) { const T = c6o_T(); return t < T.e_nine ? Math.min(1.5, 1.25 * Math.max(0, t - T.v_nine - 0.05)) : 1.5 * (1 - clamp((t - T.e_nine) / 0.5)); }
// the snow on the steps in [nine]: it falls and builds, melts, falls again; in [door] it lies thin and keeps falling
function c6o_snowLevel(t) { const T = c6o_T(), v = T.v_nine, e = T.e_nine;
  if (t >= e) return 0.55;
  return c6o_k(t, [[v, 0.2], [v + 0.5, 1], [v + 0.6, 1], [v + 0.98, 0.12], [v + 1.08, 0.12], [v + 1.55, 1], [v + 1.65, 1], [e - 0.1, 0.35]]); }
function c6o_open(t) { const T = c6o_T(); if (t < T.v_door) return ease((t - T.open0) / (T.open1 - T.open0)); return 1 - easeIn(clamp((t - T.close0) / (T.slam - T.close0))); }
function c6o_inside(t) {                                            // the feast seen through the doorway: warm light, the long table, Zeus at its head
  const T = c6o_T(), D = C6O_D, tt = twos(t);
  const g = X.createLinearGradient(0, D.top, 0, D.bot); g.addColorStop(0, '#f2dcae'); g.addColorStop(1, '#b88448'); X.fillStyle = g; X.fillRect(D.x0, D.top, D.x1 - D.x0, D.bot - D.top);
  for (const x of [1222, 1378]) { rr(x - 12, D.top, 24, 340, 4); X.fillStyle = '#fbf0da'; X.fill(); }
  { const fl = 1 + 0.15 * Math.sin(tt * 12), gb = X.createRadialGradient(1300, 600, 4, 1300, 600, 120); gb.addColorStop(0, `rgba(255,190,100,${0.5 * fl})`); gb.addColorStop(1, 'rgba(255,190,100,0)'); X.fillStyle = gb; X.fillRect(D.x0, 480, 200, 240); }
  X.fillStyle = '#d8b880'; X.fillRect(D.x0, 790, D.x1 - D.x0, 30);
  const sit = 0.3, gy = 792, top = 738, heraLook = t < T.heraAway;
  // Zeus at the head (right end), on a raised gold seat, the bolt glowing; the others along the table, talking and drinking
  rr(1352, 600, 44, 150, 8); X.fillStyle = '#e8be56'; X.fill();
  const z = ZEUS({ t, x: 1372, y: gy - 6, s: 0.33, flip: true, pose: 'sit', L: 'rest', R: [0.24, 0.5], look: -0.8, mouth: t > T.v_door ? 'flat' : 'smile', brow: c6o_frown(t > T.v_door ? 0.5 : 0, true), seed: 21 });
  c6o_bolt(t, z, 0.33, 0.3, 0.5);
  const guests = [[HERA, 1232, 103], [DEMETER, 1272, 102], [POSEIDON, 1312, 105]];
  guests.forEach(([f, x, seed], i) => { const flip = i === 0 ? heraLook : false, lift = i === 1 && Math.sin(t * 2.2) > 0.2;
    const g2 = f({ t, x, y: gy, s: sit, flip, pose: 'sit', L: c6o_arm(x, gy, sit, -1, x - 12, top - 2, 12), R: lift ? 'cheer' : c6o_arm(x, gy, sit, 1, x + 12, top - 2, 12),
      mouth: i === 0 ? (heraLook ? 'flat' : 'flat') : Math.floor(t * 6 + i * 3) % 3 === 0 ? 'O' : 'smile', brow: i === 0 && heraLook ? c6o_frown(0.6, flip) : 0, look: i === 0 && heraLook ? -0.8 : 0.6, seed });
    if (lift) { const [hx, hy] = g2.hands[1]; X.save(); X.translate(hx, hy - 3); X.scale(0.5, 0.5); c6o_cup(0, 0, 1); X.restore(); } });
  rr(D.x0 - 4, top, D.x1 - D.x0 + 8, 8, 3); X.fillStyle = '#c8a060'; X.fill(); X.fillStyle = '#9a7442'; X.fillRect(D.x0, top + 8, D.x1 - D.x0, 30); X.fillStyle = '#3f6fb0'; X.fillRect(D.x0, top + 8, D.x1 - D.x0, 6);
  for (let i = 0; i < 4; i++) { ell(1220 + i * 44, top - 1, 10, 3); X.fillStyle = '#d8a93a'; X.fill(); circ(1218 + i * 44, top - 5, 4); X.fillStyle = ['#c8372b', '#e8c060', '#8a4a8a', '#7aa040'][i]; X.fill(); }
  dust(t, 10, 'rgba(255,230,160,.7)', D.x0, D.top, 200, 360, 9, 41);
}
function c6o_outside(t, o = {}) {
  const T = c6o_T(), D = C6O_D, tt = twos(t), open = c6o_open(t), snow = c6o_snowLevel(t);
  skyGrad('#050918', '#141c3a', '#34406a', -300, 780);
  { const pole = [400, 150], sp = c6o_spin(t), tr = c6o_trail(t);                                                                 // the stars wheeling round the pole star
    circ(pole[0], pole[1], 3.2); X.fillStyle = '#fffbe8'; X.fill();
    for (let i = 0; i < 110; i++) { const r = 60 + rnd(i * 1.7) * 1300, a = rnd(i * 3.1) * Math.PI * 2 + sp * 0.55, x = pole[0] + Math.cos(a) * r, y = pole[1] + Math.sin(a) * r;
      if (y > 760 || x < -200 || x > 2200) continue; const b = 0.45 + 0.55 * rnd(i * 7);
      if (tr > 0.02) { X.save(); X.globalAlpha = 0.5 * b; X.strokeStyle = '#dce4ff'; X.lineWidth = 1.6; X.beginPath(); X.arc(pole[0], pole[1], r, a - tr * 0.55, a); X.stroke(); X.restore(); }
      circ(x, y, 1.2 + 1.6 * rnd(i * 5)); X.fillStyle = `rgba(255,250,230,${b * (0.6 + 0.4 * Math.sin(tt * 2 + i))})`; X.fill(); } }
  layer(0.4, () => { X.fillStyle = '#4a5478'; X.fillRect(-1200, 730, 5000, 600); for (let i = 0; i < 8; i++) { const cx = ((i * 400 + t * 12) % 3200) - 700; ell(cx, 732 + rnd(i) * 20, 260, 30); X.fillStyle = '#5a6488'; X.fill(); } });   // the cloud sea far below in moonlight
  P([[-300, 1300], [-300, 820], [200, 800], [420, 812], [600, 822], [700, 820], [700, 1300]]); X.fillStyle = '#3a4058'; X.fill();   // the mountain's snowy edge left of the steps
  X.save(); X.globalAlpha = 0.5 + 0.5 * snow; P([[-300, 820], [200, 800], [420, 812], [600, 822], [700, 820], [700, 836], [600, 838], [420, 828], [200, 818], [-300, 836]]); X.fillStyle = '#e8eef8'; X.fill(); X.restore();
  // the hall's front: marble wall, engaged columns, the pediment, the doorway
  X.fillStyle = '#8a92aa'; X.fillRect(930, 330, 1400, 490);
  for (let y = 360; y < 820; y += 46) line(930, y, 2330, y, 2, 'rgba(70,78,100,.35)');
  P([[880, 330], [1300, 150], [1720, 330]]); X.fillStyle = '#9aa2b8'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#5a6278'; X.stroke(); rr(860, 318, 880, 24, 4); X.fillStyle = '#aab2c6'; X.fill(); X.stroke();
  rr(1720, 318, 700, 24, 4); X.fill(); X.stroke();
  X.save(); X.globalAlpha = 0.7 * snow + 0.2; P([[880, 330], [1300, 150], [1720, 330], [1700, 322], [1300, 160], [900, 322]]); X.fillStyle = '#f4f8ff'; X.fill(); X.restore();   // snow on the pediment
  for (const x of [1000, 1110, 1490, 1600, 1880, 1990]) { rr(x - 30, 342, 60, 478, 6); X.fillStyle = '#b4bccf'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a7288'; X.stroke(); for (const k of [-14, 0, 14]) line(x + k, 350, x + k, 812, 2, '#8a92a8');
    rr(x - 38, 336, 76, 14, 3); X.fillStyle = '#c4ccdc'; X.fill(); X.stroke(); }
  rr(D.x0 - 26, D.top - 30, D.x1 - D.x0 + 52, D.bot - D.top + 30, 6); X.fillStyle = '#c0c8d8'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#6a7288'; X.stroke();   // the door frame
  X.fillStyle = '#10121c'; X.fillRect(D.x0, D.top, D.x1 - D.x0, D.bot - D.top);
  if (open > 0.02) { X.save(); X.beginPath(); X.rect(D.x0, D.top, D.x1 - D.x0, D.bot - D.top); X.clip(); c6o_inside(t); X.restore(); }
  const wl = lerp(100, 12, open);                                                                                                  // the two bronze leaves
  for (const [x0, k] of [[D.x0, 1], [D.x1 - wl, -1]]) {
    const gg = X.createLinearGradient(x0, 0, x0 + wl, 0); gg.addColorStop(0, open > 0.5 ? '#6a4e1e' : '#b8903e'); gg.addColorStop(1, open > 0.5 ? '#8a6a2a' : '#a07a30'); X.fillStyle = gg; X.fillRect(x0, D.top, wl, D.bot - D.top);
    X.strokeStyle = '#4a3410'; X.lineWidth = 4; X.strokeRect(x0, D.top, wl, D.bot - D.top);
    if (wl > 40) { for (const fy of [0.07, 0.53]) { X.strokeStyle = '#7a5a20'; X.lineWidth = 3; X.strokeRect(x0 + wl * 0.14, D.top + (D.bot - D.top) * fy, wl * 0.72, (D.bot - D.top) * 0.38); }
      for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) { circ(x0 + wl * (0.3 + 0.4 * c), D.top + 40 + r * 80, 4.5); X.fillStyle = '#e0bc5c'; X.fill(); }
      X.strokeStyle = '#e0bc5c'; X.lineWidth = 4; circ(k > 0 ? x0 + wl - 20 : x0 + 20, 650, 11); X.stroke(); } }
  // the steps down to the rock (treads light, risers darker; snow on the treads; wet and dark when it melts)
  for (let k = 0; k < 4; k++) { const y = C6O_STEP[k], x0 = 640 - k * 10, wet = 1 - snow;
    X.fillStyle = mixC('#7c849c', '#565e78', wet * 0.6); X.fillRect(x0, y, 2400, 46);
    X.fillStyle = mixC('#b4bccc', '#828aa2', wet * 0.7); X.fillRect(x0, y, 2400, 10);
    X.save(); X.globalAlpha = snow; X.fillStyle = '#f4f8ff'; X.fillRect(x0, y - 4, 2400, 12); for (let i = 0; i < 30; i++) { ell(x0 + 30 + i * 80 + rnd(i + k) * 30, y - 2, 30, 7); X.fill(); } X.restore(); }
  X.fillStyle = '#3c4258'; X.fillRect(560, 1000, 2400, 400); X.save(); X.globalAlpha = 0.4 + 0.6 * snow; X.fillStyle = '#e8eef8'; X.fillRect(560, 1000, 2400, 14); X.restore();
  // the nine marks scratched on the riser beside him
  { const n = T.marks.filter(m => t >= m).length; X.save(); X.strokeStyle = '#e8ecf6'; X.lineWidth = 3.4; X.lineCap = 'round';
    for (let k = 0; k < n; k++) { const grp = Math.floor(k / 5), j = k % 5, x = 742 + grp * 52 + j * 9;
      if (j === 4) { line(x - 38, 928, x + 2, 950, 3.4, '#e8ecf6'); continue; } line(x, 924, x, 952, 3.4, '#e8ecf6'); } X.restore(); }
  // the light: spilling down the steps when the doors are open; a thin warm line under them when shut
  if (open > 0.02) { X.save(); X.globalCompositeOperation = 'screen'; P([[D.x0, D.bot], [D.x1, D.bot], [D.x1 + 260, 1080], [D.x0 - 260, 1080]]); const gl = X.createLinearGradient(0, D.bot, 0, 1080); gl.addColorStop(0, `rgba(255,200,120,${0.5 * open})`); gl.addColorStop(1, 'rgba(255,200,120,0)'); X.fillStyle = gl; X.fill(); X.restore(); }
  else { const pulse = 0.75 + 0.25 * Math.sin(tt * 3.1) * Math.sin(tt * 1.7 + 1); X.fillStyle = `rgba(255,214,140,${pulse})`; X.fillRect(D.x0 + 4, D.bot - 6, D.x1 - D.x0 - 8, 6);
    for (let k = 0; k < 2; k++) { if (t < T.slam + 0.4) break; const x = D.x0 + 10 + ((tt * 120 + k * 110 + rnd(k) * 60) % (D.x1 - D.x0 - 40)); X.fillStyle = '#3a2a18'; X.fillRect(x, D.bot - 6, 22, 6); }   // feet passing inside
    const gl = X.createLinearGradient(0, D.bot, 0, D.bot + 40); gl.addColorStop(0, `rgba(255,210,140,${0.4 * pulse})`); gl.addColorStop(1, 'rgba(255,210,140,0)'); X.fillStyle = gl; X.fillRect(D.x0 - 30, D.bot, D.x1 - D.x0 + 60, 40); }
  if (o.cast) o.cast(t);
  const fl = (n, r, seed) => { for (let i = 0; i < n; i++) { const sp = 60 + 60 * rnd(i * 3 + seed), x = -200 + ((rnd(i + seed) * 2500 + Math.sin(tt * 1.3 + i) * 30 + tt * 16) % 2500), y = -100 + ((rnd(i * 7 + seed) * 1300 + tt * sp) % 1300);
    circ(x, y, r * (0.6 + 0.6 * rnd(i * 5))); X.fillStyle = 'rgba(255,255,255,.85)'; X.fill(); } };
  const fall = t < T.e_nine ? (snow > 0.3 && c6o_k(t, [[T.v_nine, 1], [T.v_nine + 0.6, 1], [T.v_nine + 0.7, 0.15], [T.v_nine + 1.05, 0.15], [T.v_nine + 1.15, 1]]) > 0.5 ? 1 : 0.25) : 0.6;
  if (fall > 0) { X.save(); X.globalAlpha = fall; fl(90, 3.2, 11); X.restore(); }
}
// the god sitting on the steps hugging his knees (seen from the front): o.snow, o.headUp 0..1, o.scratch (the near hand at the riser), o.look
function c6o_hug(t, o) {
  const { x: x0, y, s } = C6O_SIT, tt = twos(t), sh = (o.shiver || 0) * Math.sin(t * 50) * 1.6, x = x0 + sh, robe = '#6a6c74', skin = '#b8a088', hair = '#3a3028', snow = o.snow || 0;
  const hu = o.headUp || 0, hy = y - 182 * s - 20 * s * hu;
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  ell(x, y + 48, 70 * s, 8); X.fillStyle = 'rgba(0,0,0,.2)'; X.fill();
  for (const k of [-1, 1]) { line(x + k * 30 * s, y - 116 * s, x + k * 34 * s, y + 40, 30 * s, shade(robe, 0.85)); ell(x + k * 38 * s, y + 42, 20 * s, 9 * s); X.fillStyle = '#22242c'; X.fill(); }   // shins and feet on the step below
  rr(x - 64 * s, y - 236 * s, 128 * s, 240 * s, 36 * s); X.fillStyle = robe; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(robe, 0.55); X.stroke();   // the hunched body
  // the head, chin on the knees
  circ(x, hy, 58 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke();
  X.save(); circ(x, hy, 58 * s); X.clip(); X.fillStyle = hair; X.fillRect(x - 58 * s, hy - 58 * s, 116 * s, 40 * s); X.restore();
  for (const k of [-1, 1]) { const ex = x + k * 20 * s, ey = hy + 4 * s; ell(ex, ey, 7.5 * s, 8 * s); X.fillStyle = '#eceae6'; X.fill(); X.lineWidth = 2 * s; X.strokeStyle = shade(skin, 0.5); X.stroke();
    X.save(); ell(ex, ey, 7.5 * s, 8 * s); X.clip(); circ(ex + (o.look ?? 0.8) * 3.6 * s, ey + (hu > 0.5 ? -1 : 1.5) * 2 * s, 4.4 * s); X.fillStyle = DARK; X.fill(); X.restore();
    line(ex - 8 * s, ey - 4 * s, ex + 8 * s, ey - 4 * s, 3 * s, DARK); line(ex - 9 * s, ey - 15 * s + k * 4 * s, ex + 9 * s, ey - 15 * s - k * 1 * s, 3.4 * s, DARK); }   // heavy lids, brows up in the middle (sad)
  for (const k of [-1, 1]) { circ(x + k * 30 * s, y - 120 * s, 36 * s); X.fillStyle = robe; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(robe, 0.55); X.stroke(); }   // the knees, over his chin
  // arms: the far one round the knees; the near one round them too, or down at the riser scratching a mark
  const wrapHand = [x + 8 * s, y - 84 * s];
  line(x + 60 * s, y - 214 * s, x + 84 * s, y - 120 * s, 28 * s, shade(robe, 0.9)); line(x + 84 * s, y - 120 * s, wrapHand[0], wrapHand[1], 26 * s, shade(robe, 0.9));
  const nh = o.scratch ? [x - 104 * s + o.scratch[0], y + 22 + o.scratch[1]] : [x - 8 * s, y - 80 * s], ne = o.scratch ? [x - 96 * s, y - 100 * s] : [x - 84 * s, y - 120 * s];
  line(x - 60 * s, y - 214 * s, ne[0], ne[1], 28 * s, shade(robe, 0.9)); line(ne[0], ne[1], nh[0], nh[1], 26 * s, shade(robe, 0.9));
  c6o_dot(wrapHand[0], wrapHand[1], 17 * s, skin); c6o_dot(nh[0], nh[1], 17 * s, skin);
  if (o.scratch) { circ(nh[0] - 6 * s, nh[1] + 6 * s, 6 * s); X.fillStyle = '#9a9488'; X.fill(); }                                     // the pebble he scratches with
  if (snow > 0) { X.save(); X.globalAlpha = snow; X.fillStyle = '#ffffff'; ell(x, hy - 50 * s, 40 * s, 12 * s); X.fill(); for (const k of [-1, 1]) { ell(x + k * 30 * s, y - 152 * s, 26 * s, 8 * s); X.fill(); ell(x + k * 58 * s, y - 228 * s, 18 * s, 7 * s); X.fill(); } X.restore(); }
  { const u = (t * 0.8) % 1; X.save(); X.globalAlpha = 0.5 * (1 - u); ell(x + 30 * s + u * 30, hy + 40 * s - u * 26, 10 + u * 14, 6 + u * 8); X.fillStyle = '#eef4ff'; X.fill(); X.restore(); }   // his breath in the cold
  X.restore();
  return { head: [x, hy], R: 58 * s };
}
// the god at the doors ([door]): up onto the threshold, a hand toward the gap, the flinch at the slam, the head bowed, a palm on the bronze
function c6o_atDoor(t) {
  const T = c6o_T(), s = 0.56, u = ease((t - T.v_door) / (T.step1 - T.v_door)), flinch = c6o_bump(t, T.slam, 0.45);
  const x = lerp(1118, 1146, u) - 10 * flinch, y = lerp(C6O_STEP[1], C6O_STEP[0], u) + 2, walking = t < T.step1 - 0.02;
  const gap = [C6O_D.x0 + 30, 640], palm = [C6O_D.x0 + 22, 668];
  const R = poseAt(t, [[0, 'rest'], [T.reach, c6o_arm(x, y, s, 1, gap[0], gap[1])], [T.slam - 0.02, c6o_arm(x, y, s, 1, x + 40 * s, y - 230 * s)], [T.bow, 'rest'], [T.palm, c6o_arm(x, y, s, 1, palm[0], palm[1])], [T.lastShut, c6o_arm(x, y, s, 1, palm[0] - 6, palm[1] + 60)]], 0.3);
  const bowT = clamp((t - T.bow) / 0.4), tilt = -0.18 * flinch + 0.3 * bowT - 0.14 * c6o_hold(t, T.eyesUp, T.lastShut, 0.3) + 0.08 * clamp((t - T.lastShut) / 0.4);
  X.save();
  const g = LIAR({ t, x, y, s, flip: false, L: 'rest', R, walk: walking ? 2.2 : 0, eyes: 'open', blink: false, mouth: t > T.slam ? 'frown' : 'flat', tilt, seed: 160 });
  let eo = { dx: 0.9, dy: -0.2, lid: 0.1, brow: c6o_frown(-0.4, false) };
  if (t > T.slam && t < T.slam + 0.4) eo = { dx: 0.6, dy: -0.3, big: true, lid: 0, brow: c6o_frown(-0.9, false) };
  else if (t > T.bow && t < T.eyesUp) eo = { dx: 0.4, dy: 0.9, lid: 0.55, brow: c6o_frown(-0.6, false) };
  else if (t > T.eyesUp && t < T.lastShut) eo = { dx: 0.9, dy: -0.5, lid: 0.25, brow: c6o_frown(-0.8, false) };
  else if (t > T.lastShut) eo = { lid: 1 };
  c6o_eyes(g, s, 1, '#d8b090', eo);
  X.restore();
  if (t > T.lastShut + 0.2) { const d = (t - T.lastShut - 0.2) % 1.4; ell(g.head[0] + 22 * s, g.head[1] + 12 * s + d * 30, 3, 5); X.fillStyle = `rgba(160,210,240,${1 - d / 1.4})`; X.fill(); }   // a tear
  return g;
}
function c6o_slamDust(t) { const T = c6o_T(), D = C6O_D, d = t - T.slam; if (d < 0 || d > 1.0) return;
  for (let k = 0; k < 16; k++) { const x = D.x0 - 30 + rnd(k * 3) * (D.x1 - D.x0 + 60), y = D.top - 30 + d * d * 600 * (0.6 + rnd(k)) + d * 40; circ(x, y, 3 * (1 - d)); X.fillStyle = 'rgba(220,224,236,.9)'; X.fill(); }
  if (d < 0.25) { X.save(); X.globalAlpha = 0.6 * (1 - d / 0.25); X.strokeStyle = '#fff4d0'; X.lineWidth = 4; for (const k of [-1, 1]) line(D.mid + k * 10, D.top + 60, D.mid + k * 46, D.top + 40, 4, '#fff4d0'); X.restore(); } }

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c6o_f = (z, x, y) => [z, x / 1920, y / 1080];
const C6O_F = {
  edge0: c6o_f(2.3, 905, 760), edge1: c6o_f(2.3, 790, 830), edgeDive: c6o_f(2.5, 700, 980),     // the open end: Styx and Zeus, then down after her
  house: c6o_f(1.3, 880, 580), lip: c6o_f(1.42, 1120, 360), far: c6o_f(1.0, 820, 560), far1: c6o_f(1.02, 812, 556),
  pool0: c6o_f(4.6, 1130, 594), pool1: c6o_f(4.8, 1124, 596),
  jugIn: c6o_f(2.6, 1300, 790), liar: c6o_f(1.45, 1408, 690), liar1: c6o_f(1.5, 1420, 694), liarIn: c6o_f(1.8, 1537, 735), liarIn1: c6o_f(1.86, 1537, 738),
  pour0: c6o_f(2.9, 1380, 822), pour1: c6o_f(2.96, 1392, 836),
  breath0: c6o_f(2.1, 1170, 800), breath1: c6o_f(2.18, 1176, 806),
  food0: c6o_f(3.6, 1160, 850), food1: c6o_f(3.7, 1172, 852),
  nine0: c6o_f(1.45, 1040, 690), nine1: c6o_f(1.53, 1010, 700),
  door0: c6o_f(2.0, 1250, 640), door1: c6o_f(3.6, 1188, 648),
};
const c6o_kf = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c6_oath.apart', (t, V) => {                                   // + beat house ("Her icy water trickled down"): the cloud wipe lands on "trickled"
  const T = c6o_T(), F = C6O_F;
  if (t < T.wipe) {
    camPath(t, [c6o_kf(V.t, F.edge0), c6o_kf(T.walk0 + 0.1, F.edge0), c6o_kf(T.wipe - 0.45, F.edge1), c6o_kf(T.wipe, F.edgeDive)]);
    c6o_hallEdge(t);
  } else {
    const hh = handheld(t, 1.2, 3);
    camPath(t, [c6o_kf(T.wipe, c6o_f(1.18, 900, 640)), c6o_kf(T.wipe + 0.45, F.house), c6o_kf(T.high - 0.05, F.house), c6o_kf(T.cliff + 0.25, F.lip), c6o_kf(T.far + 0.05, F.lip), c6o_kf(T.olympus + 0.2, F.far), c6o_kf(V.t1, F.far1)], hh[0], hh[1]);
    c6o_house(t, { cast: () => c6o_styxHome(t) });
    placeCue(t, T.card, T.cardEnd, 'HESIOD, THEOGONY', 'THE HOUSE OF STYX');
  }
  c6o_wipe(t, T.wipe);
});
VIEW('c6_oath.sworn', (t, V) => {                                   // + beat liar ("Swearing by it was dangerous"): the iris through the jug's water
  const T = c6o_T(), F = C6O_F;
  if (t < T.b_liar) {
    camPath(t, [c6o_kf(V.t, F.pool0), c6o_kf(T.iris0, F.pool1)]);
    let sp = null; c6o_house(t, { shimmer: t > T.shimmer && t < T.shimmer + 0.6 ? (t - T.shimmer) / 0.6 : 0, front: () => { sp = c6o_styxPool(t); } });
    if (sp) { const [mx, my] = w2s(sp.jug.mouth[0], sp.jug.mouth[1]); c6o_iris(mx, my, clamp((t - T.iris0) / (T.iris1 - T.iris0))); }
    return;
  }
  const [sx, sy] = shake(t - T.zFrown - 0.02, 3);
  camPath(t, [c6o_kf(T.b_liar, F.jugIn), c6o_kf(T.irisOut + 0.12, F.liar), c6o_kf(T.push0, F.liar1), c6o_kf(T.push1, F.liarIn), c6o_kf(V.t1, F.liarIn1)], sx, sy);
  const w = c6o_hallFeast(t);
  if (w.liar && w.liar.jug) { screen(); const [mx, my] = w2s(w.liar.jug.mouth[0], w.liar.jug.mouth[1]); c6o_iris(mx, my, 1 - clamp((t - T.b_liar) / (T.irisOut - T.b_liar))); }
  if (w.liar) { screen(); const [hx, hy] = w2s(w.liar.head[0], w.liar.head[1]); c6o_bubble(t, T.bub, T.bubEnd, hx, hy, w.liar.R * CAM.z, 'I swear by the Styx!'); }
});
VIEW('c6_oath.pour', (t, V) => {
  const T = c6o_T(), F = C6O_F, hh = handheld(t, t > T.spill0 ? 2.4 : 1.2, 5), [kx, ky] = shake(t - T.splash, 4);
  camPath(t, [c6o_kf(V.t, F.pour0), c6o_kf(T.spill0, F.pour0), c6o_kf(T.spill0 + 0.5, F.pour1), c6o_kf(V.t1, F.pour1)], hh[0] + kx, hh[1] + ky);
  c6o_hallFeast(t);
});
VIEW('c6_oath.breathless', (t, V) => {
  const T = c6o_T(), F = C6O_F, [kx, ky] = shake(t - T.land, 7);
  camPath(t, [c6o_kf(V.t, F.breath0), c6o_kf(V.t1, F.breath1)], kx, ky);
  c6o_hallFeast(t);
});
VIEW('c6_oath.no_food', (t, V) => {
  const T = c6o_T(), F = C6O_F;
  camPath(t, [c6o_kf(V.t, F.food0), c6o_kf(T.pass0 + 0.3, F.food0), c6o_kf(T.pass1, F.food1), c6o_kf(V.t1, F.food1)]);
  PLACES.olympus_hall(t, { slope: 1, rich: 1, ocean: 1, othrys: 1, eagles: 1, river: 1, glow: C6O_GLOW, mist: 0.45, back: () => c6o_seasonLand(t), cast: () => { c6o_feast(t); } });
  c6o_seasonTint(t);
  X.save(); X.fillStyle = 'rgba(244,240,232,.42)'; X.fillRect(-2000, -1200, 6000, 3600); X.restore();      // the feast pushed back behind a soft haze (no canvas blur: it loses the context)
  const hx = lerp(860, 1520, clamp((t - T.pass0) / (T.pass1 - T.pass0)));
  if (t > T.pass0 - 0.05 && t < T.pass1 + 0.05) {                   // Hestia walks past behind the couch with a full bowl held up, not stopping, not looking at him
    const hs = 0.46, hy = 922, bowlAt = [hx + 56 * hs, hy - 262 * hs];
    const hg = HESTIA({ t, x: hx, y: hy, s: hs, flip: false, walk: 2.2, L: c6o_arm(hx, hy, hs, -1, bowlAt[0] - 20, bowlAt[1] + 8), R: c6o_arm(hx, hy, hs, 1, bowlAt[0] + 18, bowlAt[1] + 8), look: 0.7, lookUp: 0.1, mouth: 'flat', seed: 101 });
    c6o_bowl(bowlAt[0], bowlAt[1] + 12, 0.9, { full: true, t }); c6o_dot(hg.hands[0][0], hg.hands[0][1], 17 * hs, '#e8c09a'); c6o_dot(hg.hands[1][0], hg.hands[1][1], 17 * hs, '#e8c09a'); }
  c6o_couch();
  const reach = c6o_hold(t, T.reach0, T.drop, 0.4), wob = Math.sin(t * 19) * 1.5 * reach, B = C6O_COUCH, L = C6O_LOW;
  const restH = [B.x0 + 144, B.top - 52], toBowl = [L.x + 12 + wob, L.top - 22 + wob], follow = c6o_hold(t, T.pass0 + 0.3, T.drop, 0.3);
  const hand = [lerp(restH[0], lerp(toBowl[0], toBowl[0] + 30, follow), reach), lerp(restH[1], lerp(toBowl[1], toBowl[1] - 18, follow), reach)];
  const dx = t < T.pass0 + 0.2 ? -0.6 : t < T.pass1 ? clamp((hx - 1220) / 120, -1, 1) : 0.2;
  const eyesOn = t > T.eyesOpen && t < T.eyesShut, lid = eyesOn ? 0.55 : 1;
  c6o_lying(t, { hand, fingers: reach > 0.3, eyes: { lid, dx, dy: t > T.pass0 && t < T.pass1 ? -0.5 : 0.6 } });
  c6o_low(t, { petals: true });
  c6o_fallers(t);
});
VIEW('c6_oath.nine', (t, V) => {
  const T = c6o_T(), F = C6O_F;
  camPath(t, [c6o_kf(V.t, F.nine0), c6o_kf(V.t1, F.nine1)]);
  const k = T.marks.findIndex(m => t < m), m0 = k > 0 ? T.marks[k - 1] : k === 0 ? -9 : T.marks[8], d = t - m0;
  const scratch = t > T.marks[0] - 0.12 && t < T.marks[8] + 0.25 ? [Math.min(1, d / 0.12) * 0 + (k >= 0 ? (k % 5) * 9 + Math.floor(k / 5) * 52 : 80) - 6, -12 + 10 * Math.min(1, d / 0.1)] : null;
  c6o_outside(t, { cast: () => c6o_hug(t, { snow: c6o_snowLevel(t), scratch, shiver: c6o_snowLevel(t) > 0.6 ? 1 : 0.3, headUp: clamp((t - T.headUp) / 0.3), look: t > T.headUp ? 0.9 : 0.7 }) });
});
VIEW('c6_oath.door', (t, V) => {
  const T = c6o_T(), F = C6O_F, [kx, ky] = shake(t - T.slam, 12);
  camPath(t, [c6o_kf(V.t, F.door0), c6o_kf(T.slam, c6o_f(2.15, 1238, 642)), c6o_kf(V.t1, F.door1)], kx, ky);
  c6o_outside(t, { cast: () => { c6o_atDoor(t); c6o_slamDust(t); } });
});

SHOT('c6_oath', {
  plan(S) {
    const T = c6o_T(), lp = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, len });
    // [apart] the hall: Styx's farewell, her steps down the path, the ring of light down her river on "icy"
    sfx(T.zNod, 'robes-rustle', 0.8);
    for (const d of [0.15, 0.6, 1.05]) sfx(T.walk0 + d, 'footstep-stone', 0.28);
    sfx(T.icy + 0.04, 'sparkle-magic', 0.18);
    // the house: the card, the gleam along the silver pillars, far Olympus's glint
    sfx(T.card + 0.02, 'pop-explainer', 0.28); typeTicks('THE HOUSE OF STYX', T.card + 0.32, 28, 0.2);
    sfx(T.gleam + 0.1, 'sparkle-magic', 0.12);
    // [sworn] the jug filling, the overflow, the sacred shimmer (a far soft choir)
    lp(T.v_sworn, 'liquid-pour', 0.3, 0.75); sfx(T.over, 'water-splash-small', 0.35); sfx(T.shimmer, 'choral-breath', 0.3);
    // the liar: the feast's talk cut off, a cup set down, his arm up, the bubble; Zeus's bolt flares as he frowns
    lp(T.b_liar - 0.02, 'crowd-talking', 0.12, 0.35); sfx(T.freeze + 0.06, 'goblets-clink', 0.22); sfx(T.b_liar + 0.02, 'robes-rustle', 0.8);
    sfx(T.bub + 0.02, 'pop-explainer', 0.26); typeTicks('I swear by the Styx!', T.bub + 0.19, 28, 0.18);
    
    // [pour] the spill, the splash, the glow turning cold
    lp(T.spill0, 'liquid-pour', 0.42, 0.8); sfx(T.splash, 'splash-small', 0.5); sfx(T.cold0, 'genjutsu-release', 0.5);
    // [breathless] the choked gasp on his face's frame, the jug on the floor, the fall onto the couch; the seasons' winds
    lp(T.gasp, 'gasp-male', 0.9, 1.0); sfx(T.jugDrop + 0.24, 'metal-tap-pin', 0.4); sfx(T.sway0 + 0.06, 'cough-soft', 0.45);
    sfx(T.fall0, 'robes-rustle', 0.9); sfx(T.land, 'body-fall-sand', 0.5);
    sfx(T.winter1 + 0.05, 'short-wind-swoosh', 0.16); sfx(T.autumn + 0.05, 'leaves-rustle', 0.35); sfx(T.winter2 + 0.05, 'short-wind-swoosh', 0.16);
    // [no_food] his fingers touch the empty bowl; Hestia's sleeve passes; the leaf drops in the bowl
    sfx(T.tap, 'metal-tap-pin', 0.22); sfx(T.pass0 + 0.25, 'robes-rustle', 0.8); sfx(T.leaf + 0.3, 'leaves-rustle', 0.18);
    // [nine] nine scratches; the doors open on a feast (laughter spills out)
    for (const m of T.marks) sfx(m, 'poke-tap', 0.2);
    lp(T.open0, 'creak-door-wind', 0.25, 0.6); lp(T.open0 + 0.2, 'crowd-talking', 0.14, 0.7);
    // [door] up onto the threshold, the swing, the slam, the dust; the sigh on his bowed face; muffled feast behind the doors
    sfx(T.step1 - 0.04, 'footstep-stone', 0.5); lp(T.v_door, 'crowd-talking', 0.12, 0.35);
    lp(T.close0, 'creak-door-wind', 0.3, 0.32); sfx(T.slam, 'door-hard-shut', 0.95); lp(T.slam + 0.05, 'debris-fall', 0.2, 0.8);
    sfx(T.bow + 0.02, 'vox-sigh', 0.8); lp(T.slam + 0.4, 'crowd-talking', 0.06, 1.6); sfx(T.feasts + 0.06, 'goblets-clink', 0.1);
  },
  amb: [],
});
(() => {                                                             // the beds, each only under its own place (set once the timeline is known)
  const o = SHOTS.c6_oath, sh = TL.shots.find(s => s.id === 'c6_oath'); if (!sh) return; const vw = n => sh.views.find(v => v.v === n), wipe = wordAt('trickled', 1, sh.t0) - 0.1, liar = vw('sworn').beats.find(b => b.v === 'liar').t;
  o.amb = [{ name: 'wind-blowing', gain: 0.08, t0: sh.t0, t1: wipe }, { name: 'fire-crackle', gain: 0.08, t0: sh.t0, t1: wipe }, { name: 'bed-waterfall-cold', gain: 0.22, t0: wipe - 0.1, t1: vw('sworn').t }, { name: 'bed-waterfall-cold', gain: 0.34, t0: vw('sworn').t, t1: liar },
    { name: 'fire-crackle', gain: 0.1, t0: liar, t1: vw('nine').t }, { name: 'stone-hall', gain: 0.14, t0: liar, t1: vw('nine').t }, { name: 'wind-hills', gain: 0.18, t0: vw('nine').t, t1: sh.t1 }];
})();
