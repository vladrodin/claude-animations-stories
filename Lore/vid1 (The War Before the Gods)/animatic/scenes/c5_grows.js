// c5_grows (crete_cave, then othrys_hall), script v2.1: "Safe in his cave, Zeus grew quickly, and his strength grew with him. Years
// later, Gaia tricked Kronos with some clever advice. Hesiod never says what it was. Fooled by Gaia, and outdone by his son's cunning
// and strength, Kronos threw up every child he had swallowed. The stone came up first, because it was the last thing he had swallowed."
// Round 2 (27 Nov), rebuilt on v2.1 with the pilot's approach (c4_first): every story word changes a face, every action gets a
// reaction, the places keep moving (the sky racing in the cave mouth, torches, smoke, moths, dust turning in the sunbeam).
// Views:
//   grow (wide, a held time-lapse): in the cave mouth, on a bed of moss by the opening, the swaddled baby (c5_crete's) wakes and coos
//     at the racing sky; a warm glow, and on the same spot a small boy in a white tunic grows and stretches up on "grew"; a glow on
//     "quickly", and a tall young man (white robe, blue sash, short brown beard, no bolt yet) stands there and looks at the boulder.
//     Days, nights and seasons race through the mouth, the fire flickers fast; Gaia's face in the back wall (CAVE_FACE, as c5_stone
//     left her, eyes closed) opens her eyes and watches him grow.
//   strength (low medium): he steps to the great boulder by the mouth, crouches, heaves it up on "strength", holds it overhead on
//     "grew", turns and sets it down aside with a thud on "with him" (dust, a shake); birds burst from the trees outside; he dusts his
//     palms, turns to the opening, a hand on his hip, the other shading his eyes, and the seasons race faster on "Years later".
//   whisper (medium, the hall at night): Gaia's face rises in the floor (FLOOR_FACE); her eyes open on "tricked"; Kronos (forearms on
//     the armrests) narrows his eyes at her and leans down on "Kronos" (a suspicious hum); her lips move on "with some clever advice"
//     and a breath of green light curls up into his ear (bubble "Listen closely, Kronos..."); on "advice" his brows lift, a nod.
//   secret (insert): the stone tag HESIOD, THEOGONY / THE ADVICE: NEVER TOLD; his head close, the green light flowing into his ear,
//     the words only blurred wisps; on "Fooled by Gaia" his brow smooths, a slow double nod and a pleased half smile.
//   son (close-up, Crete at dusk): Zeus at the mouth looks across the sea to the dark peak of Othrys with its one lit window; his brows
//     set on "son's", a slow smile on "cunning", his fist closes on "strength"; Gaia's face in the rock at the mouth's lip smiles too.
//   heave (medium, the hall by day, the whole sickle in frame): only his shadow on the sunlit back wall, doubled over, an arm round his
//     belly; his real hand grips the throne's top edge; his head jerks on "Kronos", he lurches on "threw", "child", "swallowed"; dust
//     shakes off the throne, the far torch gutters.
//   stone_out (insert + crash zoom): the grey stone (c5_stone's) flies out from behind the throne and bounces on "stone", "came",
//     "first", rolls into the sunbeam; + beat five_out: a slow pull out as the five, grown, step out from behind the throne one by one,
//     squinting in the light; Poseidon turns back and takes Hestia's hand, Hera and Demeter embrace on "swallowed", Hades walks past
//     the stone, turns back and leans over it, staring; the shadow heaves with each of them, then slumps; his hand on the throne loosens.
// LORE: Hesiod never says what the advice was: no cup, no drink, no herb; the whisper is green light, its words hidden. The vomiting
// is only his shadow on the wall and his hand on the throne; nothing is ever seen coming out of his mouth. Order out: the stone, swallowed
// last, came up first (Theogony 497), so the five come out last-swallowed first (Poseidon ... Hestia, the first-born, last: the
// Homeric Hymn to Aphrodite calls her the eldest and the youngest). The script's five_out line says "Hestia, first out": the one line
// C5G_ORDER flips it if the owner wants that.
// Layout (as c4_first): 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c5g_t = null;
function c5g_T() {
  if (c5g_t) return c5g_t;
  const sh = TL.shots.find(s => s.id === 'c5_grows'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, safe: w('Safe in his'), cave: w('cave'), zeus: w('Zeus grew'), grew: w('grew quickly'), quickly: w('quickly'),
    strength: w('strength grew'), grew2: w('grew with'), withhim: w('with him'), years: w('Years later'), later: w('later'),
    gaia: w('Gaia tricked'), tricked: w('tricked'), kronos: w('Kronos with'), withsome: w('with some'), clever: w('clever advice'), advice: w('advice'),
    hesiod: w('Hesiod never'), never: w('never says'), itwas: w('it was'), fooled: w('Fooled by'), gaia2: w('Gaia', 2),
    outdone: w('outdone'), son: w("son's"), cunning: w('cunning'), strength2: w('strength', 2),
    kronos2: w('Kronos threw'), threw: w('threw up'), child: w('child he'), swallowed: w('swallowed'),
    stone: w('stone came'), came: w('came up first'), first: w('first because'), because: w('because'), last: w('the last thing'), thing: w('thing'), swallowed2: w('swallowed', 2) };
  for (const n of ['grow', 'strength', 'whisper', 'secret', 'son', 'heave', 'stone_out']) T['v_' + n] = view(n).t;
  T.b_five = view('stone_out').beats.find(b => b.v === 'five_out').t;
  // grow: the time-lapse at the cave mouth (one spot: the baby -> the boy -> the young man)
  T.wake = T.safe + 0.04; T.gEyes = T.safe + 0.16;                // he wakes; Gaia opens her eyes on him
  T.coo = T.safe + 0.3;                                           // the baby coos, a tiny hand up at the racing sky
  T.g1 = T.cave + 0.36;                                           // (end of "cave") a warm glow: a small boy stands there
  T.g2 = T.quickly + 0.06;                                        // a glow on "quickly": a tall young man
  T.ready = T.g2 + 0.18;                                          // he looks at the boulder, brows set (hands at his sides: fists on the white robe read as buttons)
  // strength: the boulder
  T.zw0 = T.v_strength + 0.03; T.zw1 = T.zw0 + 0.26;              // one step to the boulder
  T.grip = T.zw1 + 0.1;                                           // crouched, his hands on it
  T.lift0 = T.strength; T.chest = T.lift0 + 0.16; T.over = T.lift0 + 0.3;   // up on "strength": to his chest, then overhead
  T.swing0 = T.grew2 + 0.16; T.thud = T.withhim + 0.1;           // held up on "grew", then turned and set down aside on "with him"
  T.burst = T.thud + 0.04;                                        // the thud: birds burst from the trees
  T.rise2 = T.thud + 0.16; T.claps = [T.thud + 0.3, T.thud + 0.46];   // he stands and dusts his palms
  T.turnOut = T.years - 0.02;                                     // he turns to the opening, hands on hips: the years race by
  // whisper / secret (the hall at night)
  T.gfEyes = T.tricked + 0.1; T.sus = T.tricked + 0.15;           // her eyes open; his narrow at her
  T.listen = T.withsome - 0.1;                                    // he turns his head away and gives her his ear; her lips start
  T.hmm = T.kronos + 0.08;                                        // he leans down to her, a suspicious hum
  T.lips0 = T.withsome - 0.02; T.lips1 = T.advice + 0.62;        // her lips move on "with some clever advice"
  T.bub = T.withsome - 0.12; T.bubEnd = T.v_secret - 0.06;
  T.nodA = T.advice + 0.35;
  T.tag = T.v_secret + 0.08; T.tagEnd = T.fooled - 0.1;
  T.nods = [T.fooled + 0.3, T.fooled + 0.72];
  // son
  T.set = T.son; T.fist = T.strength2 - 0.04;
  // heave: one lurch per word ("threw", "child", "swallowed"), then the stone, then a long heave as the five come out
  T.jerk = T.kronos2 + 0.08; T.clench = T.kronos2 + 0.04; T.bend0 = T.threw - 0.06;
  T.sThrow = T.v_stone_out - 0.08;
  T.lurch = [T.threw + 0.04, T.child + 0.04, T.swallowed + 0.04, T.sThrow];
  T.gutter = T.child + 0.06;
  // stone_out: the stone flies out, bounces on "stone", "came", "first" (floor y under it), rolls into the beam; the crash zoom lands on "first"
  T.sk = [[T.v_stone_out - 0.04, 1190, 640], [T.stone, 1000, 918], [T.came, 870, 926], [T.first, 765, 931]];
  T.roll1 = T.first + 0.42; T.pull0 = T.first + 0.42;
  // the five: each comes out from behind the throne's left edge (x 1150) at its slot time, one by one, from just before "the last thing"
  T.app = [0, 1, 2, 3, 4].map(k => T.b_five - 0.3 + 0.17 * k);
  T.go5 = C5G_FIVE.map((G, i) => T.app[C5G_ORDER[i]] - (1245 - 1150) / G.v);
  T.heave1 = T.app[4] + 0.2; T.slump = T.app[4] + 0.4;
  T.joy = T.thing; T.clasp0 = Math.max(T.thing + 0.16, T.app[4] + 0.38); T.clasp1 = T.clasp0 + 0.24;
  T.hug0 = T.swallowed2 - 0.06; T.hug1 = T.hug0 + 0.24;
  return (c5g_t = T);
}

// ---------- 2. the world ----------
const C5G_Z = { x: 1430, y: 905, s: 0.62 };                        // grown Zeus at the cave mouth (the five's size)
const C5G_BED = { x: 1414, y: 906 };                               // the bed of moss by the opening (c5_crete's moss look)
const C5G_ROCK = { x: 1592, y: 905, r: 64 };                       // the great boulder by the mouth (its foot on the floor)
const C5G_SET = [1322, 841];                                       // where he sets it down (its centre)
const C5G_LIP = { x: 1166, y: 652, s: 0.2 };                       // Gaia's face in the rock at the mouth's left lip (son)
const C5G_K = { x: THRONE.x, y: GROUND - THRONE.step, s: 0.65 };   // Kronos seated on his throne
const C5G_KSKIN = '#c9a27e', C5G_KROBE = '#4a5060', C5G_GREEN = '158,226,138';
const C5G_GS = 0.62, C5G_STS = 0.7, C5G_DAIS = GROUND - THRONE.step;
// the five: walking speed px/s and where each stops (x, y = the floor depth; Hestia stays on the dais at the throne's foot)
const C5G_FIVE = [
  { id: 'poseidon', f: POSEIDON, x: 995, y: 912, v: 400 }, { id: 'hades', f: HADES, x: 600, y: 890, v: 620, robe: '#22202a' },
  { id: 'hera', f: HERA, x: 800, y: 906, v: 480 }, { id: 'demeter', f: DEMETER, x: 890, y: 898, v: 520 },
  { id: 'hestia', f: HESTIA, x: 1100, y: C5G_DAIS, v: 300 }];
// C5G_ORDER[i] = the slot (0 = first out) of C5G_FIVE[i]. Reverse of the swallowing (lore). The script's "Hestia first out" would be
// [4, 1, 2, 3, 0] (then she walks to Poseidon's spot and he to hers: swap their x/y too)
const C5G_ORDER = [0, 1, 2, 3, 4];
const C5G_CLASP = [1052, 724];                                     // where Poseidon's and Hestia's hands meet
const c5g_rotP = (p, cx, cy, a) => [cx + (p[0] - cx) * Math.cos(a) - (p[1] - cy) * Math.sin(a), cy + (p[0] - cx) * Math.sin(a) + (p[1] - cy) * Math.cos(a)];
const c5g_rot = (lx, ly, a) => [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a)];
const c5g_lp = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c5g_mix = (a, b, u) => { a = poseOf(a); b = poseOf(b); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
const C5G_DROP = { stand: 0, sit: 40, kneel: 62, crouch: 88 };
// the arm vector (arm lengths, as god() takes it) that puts the hand of a figure at (x, y, s, pose) on world point (tx, ty)
function c5g_arm(x, y, s, side, tx, ty, pose = 'stand') { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + C5G_DROP[pose] * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// brows: m > 0 a frown, m < 0 raised (cast.js: the sign reverses with flip)
const c5g_brow = (flip, m) => flip ? m : -m;
function c5g_pulse(t, t0, dur = 0.45) { const d = t - t0; return d < 0 || d > dur ? 0 : Math.sin(Math.PI * d / dur); }
function c5g_keys(t, K, f = ease) { if (t <= K[0][0]) return K[0].slice(1); for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1];
  if (t <= b[0]) { const u = f((t - a[0]) / (b[0] - a[0])); return a.slice(1).map((v, j) => lerp(v, b[j + 1], u)); } } return K[K.length - 1].slice(1); }
function c5g_glowAt(x, y, r, a, col = '255,214,140') { if (a <= 0) return; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
function c5g_handDot(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
// bow the upper body about the hips (a lean): the figure drawn twice, legs still, torso rotated (c4_more's, from c4_king)
function c5g_bow(draw, x, y, s, ang, f, robe) {
  const px = x, py = y - 182 * s;
  X.save(); X.beginPath(); X.rect(x - 400 * s, py - 2, 800 * s, 1000); X.clip(); draw(); X.restore();
  if (ang > 0.02) { circ(px, py, 62 * s); X.fillStyle = robe; X.fill(); }
  X.save(); X.translate(px, py); X.rotate(ang * f); X.translate(-px, -py); X.beginPath(); X.rect(x - 500 * s, py - 1200, 1000 * s, 1200 + 2); X.clip(); const g = draw(); X.restore();
  const a = ang * f; return { ...g, head: c5g_rotP(g.head, px, py, a), hands: g.hands.map(h => c5g_rotP(h, px, py, a)), mouth: c5g_rotP(g.mouth, px, py, a), bowA: a };
}

// --- Zeus as a baby: c5_crete's newborn (c5c_baby), with a copy here in case that file is not loaded ---
function c5g_babyGeo(x, y, s, a) { const p = (lx, ly) => { const [rx, ry] = c5g_rot(lx * s, ly * s, a); return [x + rx, y + ry]; };
  return { head: p(44, -3), hand: p(10, -25), feet: p(-50, 0), chest: p(14, -8), mid: [x, y], R: 18 * s }; }
function c5g_tinyHand(t, g, s, o) {
  const tt = twos(t); let [px, py] = g.hand; if (o.hand === 'wave') { px += Math.sin(tt * 7) * 3 * s; py += Math.cos(tt * 5) * 2 * s; }
  if (o.reachTo && (o.reach || 0) > 0) { const dx = o.reachTo[0] - px, dy = o.reachTo[1] - py, d = Math.hypot(dx, dy) || 1, L = Math.min(d * o.reach, 26 * s), qx = px + dx / d * L, qy = py + dy / d * L; line(px, py, qx, qy, 11 * s, '#b8a888'); line(px, py, qx, qy, 8 * s, '#f3ead8'); px = qx; py = qy; }
  const hr = 6.5 * s; X.fillStyle = '#f2c9a6'; X.strokeStyle = '#b08866'; X.lineWidth = 2.4 * s;
  if (o.hand !== 'fist') for (let i = 0; i < 4; i++) { const an = -2.3 + i * 0.5; ell(px + Math.cos(an) * hr * 1.15, py + Math.sin(an) * hr * 1.15, 2.4 * s, 3.6 * s, an + Math.PI / 2); X.fill(); X.stroke(); }
  circ(px, py, hr); X.fill(); X.stroke();
  return [px, py];
}
function c5g_babyCopy(t, x, y, s, a, o = {}) {
  const tt = twos(t), g = c5g_babyGeo(x, y, s, a), ol = '#8a7a60';
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  ell(-6, 0, 52, 27); X.fillStyle = '#f3ead8'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = 'rgba(138,122,96,.8)'; for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = '#efe4cc'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke(); X.restore();
  const [hx, hy] = g.head, R = g.R;
  circ(hx, hy, R); X.fillStyle = '#f2c9a6'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#b08866'; X.stroke();
  X.save(); circ(hx, hy, R); X.clip(); X.fillStyle = '#7a4a22'; ell(hx - 2 * s, hy - R * 0.95, R * 0.7, R * 0.32); X.fill(); X.restore();
  for (const k of [-1, 1]) { circ(hx + k * 10 * s, hy + 6 * s, 4.2 * s); X.fillStyle = 'rgba(236,128,120,.45)'; X.fill(); }
  const ey = hy - 1 * s, sleep = o.eyes === 'sleep' || (o.eyes === 'open' && blinkAt(t, 7));
  for (const k of [-1, 1]) { const ex = hx + k * 6.5 * s;
    if (sleep) { X.beginPath(); X.arc(ex, ey - 1.2 * s, 3.4 * s, 0.25, Math.PI - 0.25); X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.stroke(); }
    else { circ(ex, ey, 2.6 * s); X.fillStyle = DARK; X.fill(); circ(ex + 0.9 * s, ey - 0.9 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill(); } }
  const my = hy + 8 * s;
  if (o.mouth === 'coo') { ell(hx, my, 2.6 * s, 3 * s); X.fillStyle = '#9a3a3a'; X.fill(); }
  else { X.beginPath(); X.arc(hx, my - 2 * s, 3 * s, 0.4, Math.PI - 0.4); X.lineWidth = 2.2 * s; X.strokeStyle = '#8a4a3a'; X.stroke(); }
  const handAt = o.hand === 'none' ? g.hand : c5g_tinyHand(t, g, s, o);
  return { ...g, handAt };
}
const c5g_baby = (...a) => (typeof c5c_baby === 'function' ? c5c_baby : c5g_babyCopy)(...a);

// --- the time-lapse: a clock of story-time racing in the cave mouth (rate 1, faster from "Years later", stopped by the whisper) ---
function c5g_L(t) { const T = c5g_T(); return Math.max(0, Math.min(t, T.years) - T.t0) + 1.9 * clamp(Math.min(t, T.v_whisper) - T.years, 0, 9); }
// seasons: 0 winter, 1 spring, 2 summer, 3 autumn; each holds, then turns quickly into the next. Returns weights [w0..w3]
function c5g_seasons(L) { const q = (L / 2.3 * 4 + 0.35) % 4, i = Math.floor(q), g = ease((q - i - 0.62) / 0.38), w = [0, 0, 0, 0]; w[i] += 1 - g; w[(i + 1) % 4] += g; return w; }
const c5g_sMix = (w, cols) => { let c = cols[0], acc = w[0]; for (let i = 1; i < 4; i++) { if (w[i] <= 0) continue; c = acc <= 0 ? cols[i] : mixHex(c, cols[i], w[i] / (acc + w[i])); acc += w[i]; } return c; };
// day and night: p 0..0.5 the sun crosses, 0.5..1 the moon; light 0..1
function c5g_day(L) { const p = (L / 0.95 + 0.12) % 1; return { p, sun: p < 0.5, u: (p % 0.5) * 2, light: Math.max(0, Math.sin(p * 2 * Math.PI)) }; }
// the world outside the cave mouth (drawn in the place's mouth hook, clipped to the opening): sky, sun or moon, the sea, the slope
// with its trees, the season falling through the air, birds. o: L (lapse clock), hz (the sea's horizon: lower = a low angle), son (dusk)
function c5g_outside(t, o) {
  const T = c5g_T(), tt = twos(t), hz = o.hz, w = o.son ? [0, 0, 1, 0] : c5g_seasons(o.L), d = o.son ? { p: 0.62, sun: false, u: 0.24, light: 0 } : c5g_day(o.L);
  const lt = o.son ? 0.16 : d.light, win = w[0];
  // the sky (winter greys it), stars at night
  const top = mixHex(mixHex('#0b1230', '#5a8ad0', lt), '#8a96a8', 0.35 * win * lt), mid = mixHex(mixHex('#1a2448', '#a8c8ec', lt), '#b8c0cc', 0.35 * win * lt);
  const hor = o.son ? '#b8683e' : mixHex(mixHex('#2c3a5a', '#f0dcb0', lt), '#dcdcdc', 0.3 * win * lt);
  const g = X.createLinearGradient(0, 190, 0, hz + 20); g.addColorStop(0, top); g.addColorStop(0.65, mid); g.addColorStop(1, hor); X.fillStyle = g; X.fillRect(1180, 180, 640, 740);
  const night = 1 - clamp(lt * 1.6);
  for (let i = 0; i < 44; i++) { const x = 1210 + rnd(i * 3.3 + 2) * 580, y = 206 + rnd(i * 5.7 + 1) * (hz - 236); circ(x, y, 1.6 + 1.6 * rnd(i * 7)); X.fillStyle = `rgba(255,250,232,${night * (0.45 + 0.55 * Math.abs(Math.sin(tt * 1.3 + i)))})`; X.fill(); }
  // the sun or the moon racing over on an arc (at dusk a thin young moon)
  { const ax = 1222 + 556 * d.u, ay = hz - 330 * Math.sin(Math.PI * d.u);
    if (o.son) { circ(1262, 300, 22); X.fillStyle = '#f2ecd2'; X.fill(); circ(1272, 293, 19); X.fillStyle = top; X.fill(); }
    else if (d.sun) { c5g_glowAt(ax, ay, 110, 0.45, '255,236,170'); circ(ax, ay, 30); X.fillStyle = '#fff2c0'; X.fill(); }
    else { c5g_glowAt(ax, ay, 80, 0.3, '230,236,255'); circ(ax, ay, 24); X.fillStyle = '#eef0e2'; X.fill(); circ(ax + 9, ay - 6, 20); X.fillStyle = mixHex(top, mid, 0.5); X.fill(); } }
  // clouds racing in the daytime
  if (!o.son) for (let i = 0; i < 3; i++) { const cx = 1140 + ((o.L * 300 + i * 260) % 760), cy = 300 + i * 70; X.fillStyle = `rgba(255,255,255,${0.75 * lt})`; ell(cx, cy, 70, 18); X.fill(); ell(cx + 30, cy - 10, 40, 16); X.fill(); }
  // the sea; a far headland (at dusk: the dark peak of Othrys far across the water, its one lit window)
  X.fillStyle = o.son ? '#2a3550' : mixHex('#14203a', '#3a78a8', lt); X.fillRect(1180, hz, 640, 400);
  X.strokeStyle = o.son ? 'rgba(240,190,140,.45)' : `rgba(255,255,255,${0.15 + 0.35 * lt})`; X.lineWidth = 2;
  for (let i = 0; i < 10; i++) { const y = hz + 8 + i * 9, x = 1230 + ((rnd(i * 2.1) * 540 + tt * (o.son ? 14 : 90) * (i % 2 ? 1 : -1)) % 540 + 540) % 540; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 26 + 20 * rnd(i), y); X.stroke(); }
  if (o.son) { X.fillStyle = '#141826'; P([[1458, hz + 2], [1486, hz - 60], [1504, hz - 86], [1521, hz - 72], [1546, hz + 2]]); X.fill();
    const fl = 0.75 + 0.25 * Math.sin(tt * 5.3); c5g_glowAt(1502, hz - 74, 20, 0.6 * fl, '255,200,120'); rr(1498, hz - 79, 7, 8, 3); X.fillStyle = `rgba(255,214,140,${fl})`; X.fill(); }
  else { X.fillStyle = mixHex('#1a2430', '#5a7a8a', lt); P([[1180, hz + 2], [1180, hz - 34], [1260, hz - 46], [1330, hz - 22], [1400, hz + 2]]); X.fill(); }
  // the near slope falling away below the mouth, its colour by season; trees on it (bare and snowy, blossom, green, gold)
  const slope = o.son ? '#1e2a22' : c5g_sMix(w, ['#dfe6ee', '#6a9a4a', '#4f803a', '#8a7a3a']);
  X.fillStyle = mixHex(slope, '#0e1410', o.son ? 0 : 0.55 * (1 - lt)); P([[1180, GROUND + 4], [1180, hz + 44], [1340, hz + 78], [1540, hz + 122], [1820, hz + 160], [1820, GROUND + 4]]); X.fill();
  const can = o.son ? '#1a2a1e' : mixHex(c5g_sMix(w, ['#e6ecf2', '#f2a8c4', '#4f8a3c', '#d8782a']), '#101810', 0.5 * (1 - lt));
  const trees = [[1262, hz + 70, 1], [1478, hz + 110, 1.15], [1700, hz + 148, 1.3]];
  for (const [x, y, k] of trees) { const sw = Math.sin(tt * 2.2 + x) * 4 * k;
    line(x, y + 4, x + sw * 0.3, y - 60 * k, 10 * k, '#3a2a1e');
    for (const [dx, dy, r] of [[0, -84, 40], [-30, -64, 30], [30, -62, 32], [0, -48, 30]]) { circ(x + dx * k + sw, y + dy * k, r * k); X.fillStyle = can; X.fill(); }
    if (!o.son && win > 0.05) { X.save(); X.globalAlpha = win; X.strokeStyle = '#4a3a2a'; X.lineWidth = 4 * k; for (const a of [-0.9, 0.9, -0.4, 0.5]) { X.beginPath(); X.moveTo(x, y - 40 * k); X.lineTo(x + Math.sin(a) * 46 * k, y - 40 * k - Math.cos(a) * 46 * k); X.stroke(); } X.restore(); } }
  // the season through the air: snow, blossom petals, falling leaves
  if (!o.son) for (let i = 0; i < 30; i++) { const ph = (tt * (0.5 + rnd(i) * 0.5) * 1.6 + rnd(i * 3)) % 1, x = 1220 + rnd(i * 5.1) * 560 + Math.sin(ph * 7 + i) * 24, y = 220 + ph * 640;
    if (w[0] > 0.05) { circ(x, y, 3 + 2.5 * rnd(i * 2)); X.fillStyle = `rgba(250,252,255,${w[0] * 0.9})`; X.fill(); }
    if (w[1] > 0.05) { ell(x, y, 5, 3, ph * 9 + i); X.fillStyle = `rgba(248,180,206,${w[1] * 0.9})`; X.fill(); }
    if (w[3] > 0.05) { ell(x, y, 8, 4, ph * 9 + i); X.fillStyle = `rgba(${210 + 30 * rnd(i)},${110 + 60 * rnd(i * 7)},40,${w[3] * 0.95})`; X.fill(); } }
  // birds: a few crossing by day; the flock bursting up from the trees at the boulder's thud; fireflies at dusk
  if (!o.son) { X.strokeStyle = `rgba(40,40,52,${0.5 + 0.5 * lt})`; X.lineWidth = 3;
    for (let i = 0; i < 3; i++) { const x = 1200 + ((tt * (110 + 30 * i) + i * 210) % 640), y = 330 + i * 60 + Math.sin(tt * 3 + i) * 10, f = Math.sin(tt * 14 + i) * 6; X.beginPath(); X.moveTo(x - 10, y - f); X.quadraticCurveTo(x - 4, y - 5, x, y); X.quadraticCurveTo(x + 4, y - 5, x + 10, y - f); X.stroke(); } }
  const bd = t - T.burst; if (!o.son && bd > 0 && bd < 1.6) { X.strokeStyle = '#2a2a32'; X.lineWidth = 3.4;
    for (let i = 0; i < 11; i++) { const tr = trees[i % 3], d0 = bd - rnd(i) * 0.12; if (d0 <= 0) continue; const vx = (rnd(i * 3) - 0.35) * 260, vy = -(260 + 160 * rnd(i * 5));
      const x = tr[0] + (rnd(i * 7) - 0.5) * 70 + vx * d0, y = tr[1] - 70 * tr[2] + vy * d0 + 60 * d0 * d0, f = Math.sin(tt * 26 + i * 2) * 8;
      X.beginPath(); X.moveTo(x - 12, y - f); X.quadraticCurveTo(x - 5, y - 6, x, y); X.quadraticCurveTo(x + 5, y - 6, x + 12, y - f); X.stroke(); }
    for (let i = 0; i < 10; i++) { const d0 = bd * 0.9, tr = trees[i % 3], x = tr[0] + (rnd(i * 9) - 0.5) * 90 + Math.sin(d0 * 6 + i) * 20, y = tr[1] - 80 * tr[2] + d0 * 120;   // leaves shaken off
      ell(x, y, 6, 3, d0 * 8 + i); X.fillStyle = `rgba(150,170,90,${0.8 * (1 - bd / 1.6)})`; X.fill(); } }
  if (o.son) for (let i = 0; i < 8; i++) { const x = 1240 + ((rnd(i) * 520 + tt * 12) % 520), y = hz + 60 + Math.sin(tt * 1.4 + i * 2) * 30 + rnd(i * 5) * 100, a = 0.5 + 0.5 * Math.sin(tt * 3 + i * 1.7); circ(x, y, 3); X.fillStyle = `rgba(230,240,140,${a})`; X.fill(); }
}
// the bed of moss and straw by the opening (c5_crete's moss bed)
function c5g_moss() { const B = C5G_BED; ell(B.x, B.y, 104, 18); X.fillStyle = '#3e4a26'; X.fill(); ell(B.x, B.y - 4, 92, 13); X.fillStyle = '#5c6a32'; X.fill();
  X.strokeStyle = '#a89058'; X.lineWidth = 3; for (let i = 0; i < 14; i++) { const x = B.x - 84 + i * 13 + rnd(i) * 6; X.beginPath(); X.moveTo(x, B.y + 2); X.lineTo(x + 10 * (rnd(i * 3) - 0.5) + 6, B.y - 10 - 6 * rnd(i * 5)); X.stroke(); } }
// the boulder: a big rounded rock (cx, cy = its centre), moss at its foot
function c5g_boulder(cx, cy, rot) { const r = C5G_ROCK.r;
  if (cy > 820) { ell(cx, cy + r * 0.98, r * 1.05, 10); X.fillStyle = 'rgba(10,6,4,.35)'; X.fill(); }
  X.save(); X.translate(cx, cy); X.rotate(rot); P([[-r, 6], [-r * 0.86, -r * 0.6], [-r * 0.4, -r * 0.98], [r * 0.3, -r], [r * 0.86, -r * 0.62], [r, 0], [r * 0.9, r * 0.66], [r * 0.4, r], [-r * 0.5, r * 0.98], [-r * 0.92, r * 0.62]]);
  X.fillStyle = '#6e6256'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#2e261e'; X.lineJoin = 'round'; X.stroke();
  ell(-r * 0.3, -r * 0.45, r * 0.42, r * 0.2, -0.3); X.fillStyle = 'rgba(255,230,200,.16)'; X.fill();
  X.lineWidth = 4; X.strokeStyle = '#3e342a'; X.beginPath(); X.moveTo(-r * 0.2, -r * 0.7); X.lineTo(0, -r * 0.2); X.lineTo(-r * 0.12, r * 0.3); X.moveTo(r * 0.5, r * 0.1); X.lineTo(r * 0.7, r * 0.5); X.stroke();
  X.fillStyle = '#4a7a32'; for (const [mx, my, mr] of [[-r * 0.5, r * 0.7, 14], [-r * 0.15, r * 0.88, 10], [r * 0.55, r * 0.72, 12]]) { ell(mx, my, mr, mr * 0.5); X.fill(); }
  X.restore(); }
// a quick warm glow where he grows (the time-lapse change), sparks rising
function c5g_growFx(t, t0, x, y) { const d = t - t0; if (d < -0.12 || d > 0.4) return; const a = d < 0 ? 1 + d / 0.12 : 1 - d / 0.4;
  c5g_glowAt(x, y, 190, 0.6 * a, '255,232,170'); for (let i = 0; i < 9; i++) { const u = clamp(d + 0.12) * (0.8 + 0.6 * rnd(i)); circ(x + (rnd(i * 3) - 0.5) * 120, y + 60 - u * 220, 3 + 2 * rnd(i)); X.fillStyle = `rgba(255,240,190,${a})`; X.fill(); } }
function c5g_puff(t, x, y, t0, k = 1) { const d = t - t0; if (d < 0 || d > 0.6) return; for (let i = 0; i < 7; i++) { const a = Math.PI * (0.08 + 0.84 * i / 6), r = (18 + 64 * easeOut(d / 0.6)) * k;
  circ(x + Math.cos(a) * r * 0.9 * (i < 3 ? -1 : 1), y - Math.abs(Math.sin(a)) * r * 0.32, (9 + 14 * d) * k); X.fillStyle = `rgba(196,184,170,${0.5 * (1 - d / 0.6)})`; X.fill(); } }

// --- Zeus in the cave as a function of t ---
function c5g_rockAt(t) {
  const T = c5g_T(), R = C5G_ROCK, base = [R.x, R.y - R.r];
  if (t < T.lift0) return [...base, 0];
  if (t < T.over) return [...c5g_keys(t, [[T.lift0, ...base], [T.chest, 1546, 770], [T.over, 1500, 582]]), 0];
  if (t < T.swing0) { const tr = Math.sin(t * 70) * 2; return [1500 + tr, 582 + Math.abs(tr), 0]; }               // held up, trembling
  if (t < T.thud) { const u = (t - T.swing0) / (T.thud - T.swing0), p = c5g_keys(t, [[T.swing0, 1500, 582], [T.swing0 + (T.thud - T.swing0) * 0.4, 1430, 630], [T.thud, ...C5G_SET]], x => x); return [...p, -0.7 * ease(u)]; }
  const d = t - T.thud, b = d < 0.25 ? Math.abs(Math.sin(d * 26)) * 6 * (1 - d / 0.25) : 0; return [C5G_SET[0], C5G_SET[1] - b, -0.7];
}
// the young man: { x, y, flip, pose, walk, L, R, look, lookUp, tilt, brow, eyes, mouth, hold (his hands are on the rock) }
function c5g_man(t) {
  const T = c5g_T(), s = C5G_Z.s, [rx, ry] = c5g_rockAt(t);
  const st = { x: C5G_Z.x, y: C5G_Z.y, flip: false, pose: 'stand', walk: 0, L: 'rest', R: 'rest', look: 0.6, lookUp: -0.5, tilt: 0, brow: c5g_brow(false, 0.4), eyes: 'open', mouth: 'flat', hold: false };
  const tgt = (side, ox, oy) => c5g_arm(st.x, st.y, s, side, rx + ox, ry + oy, st.pose);
  if (t < T.zw0) { const f = ease((t - T.ready) / 0.25); st.brow = c5g_brow(false, lerp(0.25, 0.75, f)); st.lookUp = lerp(-0.2, -0.6, f); return st; }
  if (t < T.zw1) { st.x = lerp(C5G_Z.x, 1500, ease((t - T.zw0) / (T.zw1 - T.zw0))); st.walk = 2.6; st.brow = c5g_brow(false, 0.75); return st; }
  if (t < T.lift0) { st.x = 1500; st.pose = 'crouch'; st.hold = t > T.grip - 0.04; const u = ease((t - T.zw1) / 0.12);
    st.L = c5g_mix('rest', tgt(-1, -60, 8), u); st.R = c5g_mix('rest', tgt(1, -8, -60), u); st.brow = c5g_brow(false, 0.95); st.mouth = 'frown'; st.lookUp = -0.8; return st; }
  if (t < T.swing0) { st.x = 1500; st.hold = true; st.pose = t < T.lift0 + 1 / 12 ? 'crouch' : 'stand';
    const u = clamp((t - T.lift0) / (T.over - T.lift0)), first = u < 0.5, k = first ? ease(u * 2) : ease((u - 0.5) * 2);
    const A = first ? [[-60, 8], [-8, -60]] : [[-62, 14], [60, 10]], B = first ? [[-62, 14], [60, 10]] : [[-44, 56], [44, 56]];
    st.L = tgt(-1, lerp(A[0][0], B[0][0], k), lerp(A[0][1], B[0][1], k)); st.R = tgt(1, lerp(A[1][0], B[1][0], k), lerp(A[1][1], B[1][1], k));
    st.mouth = t < T.over + 0.08 ? 'yell' : 'frown'; st.eyes = t < T.over + 0.08 ? 'half' : 'open'; st.brow = c5g_brow(false, 1); st.lookUp = lerp(-0.6, 0.9, ease(u)); st.look = 0.1; return st; }
  if (t < T.rise2) { const u = ease((t - T.swing0) / (T.thud - T.swing0)); st.flip = t > T.swing0 + 0.05; st.x = lerp(1500, 1412, u); st.walk = t < T.thud ? 3 : 0; st.hold = t < T.rise2 - 0.04;
    st.pose = t > T.thud - 0.1 ? 'crouch' : 'stand'; const a = c5g_lp([-44, 56], [-22, -60], u), b = c5g_lp([44, 56], [62, 0], u);
    st.L = tgt(-1, a[0], a[1]); st.R = tgt(1, b[0], b[1]); st.mouth = t > T.thud - 0.04 ? 'O' : 'frown'; st.brow = c5g_brow(st.flip, 0.9); st.look = -0.4; st.lookUp = -0.6; return st; }
  // after the thud: he stands, dusts his palms, turns to the opening, hands on hips
  st.x = 1412; const stand = ease((t - T.rise2) / 0.16), out = t > T.turnOut; st.flip = !out;
  const clap = Math.max(...T.claps.map(c => c5g_pulse(t, c - 0.08, 0.2))), mid = [out ? 1418 : 1406, 792];
  if (!out) { st.L = c5g_mix(tgt(-1, -22, -60), c5g_arm(1412, 905, s, -1, mid[0] - 12 + 12 * clap, mid[1], 'stand'), stand); st.R = c5g_mix(tgt(1, 62, 0), c5g_arm(1412, 905, s, 1, mid[0] + 12 - 12 * clap, mid[1] - 3, 'stand'), stand);
    st.mouth = t < T.rise2 + 0.3 ? 'O' : 'flat'; st.look = -0.3; st.lookUp = -0.5; st.brow = c5g_brow(true, 0.3); return st; }
  const h = ease((t - T.turnOut) / 0.3), brow = [1412 + 22, 905 - 290 * s - 72 * s - 22];   // a hand on his hip, the other shading his eyes: the years race past
  st.L = c5g_mix(c5g_arm(1412, 905, s, -1, mid[0] - 12, mid[1], 'stand'), 'hips', h); st.R = c5g_mix(c5g_arm(1412, 905, s, 1, mid[0] + 12, mid[1], 'stand'), c5g_arm(1412, 905, s, 1, brow[0], brow[1], 'stand'), h);
  st.look = 0.8; st.lookUp = 0.3 + 0.15 * Math.sin(t * 2.2); st.brow = c5g_brow(false, 0.45); st.mouth = 'flat';
  if (t >= T.v_son - 0.01) {                                      // Crete at dusk: he looks across the sea to Othrys; brows set, a slow smile, his fist closes
    const se = ease((t - T.set) / 0.3), sm = ease((t - T.cunning) / 0.5), fs = ease((t - T.fist) / 0.3);
    st.look = 1; st.lookUp = 0.2; st.mouth = sm > 0.45 ? 'smile' : 'flat'; st.eyes = sm > 0.6 ? 'half' : 'open'; st.blink = sm > 0.6 ? false : undefined;
    st.brow = c5g_brow(false, lerp(0.3, 0.75, se) - 0.55 * sm); st.tilt = -0.06 * se;
    st.L = 'rest'; st.fs = fs;                                      // (the fist itself: c5g_fistOver, a bent arm the cast's straight arm can't make;
    st.R = fs > 0.02 ? c5g_arm(st.x, st.y, s, 1, st.x + 58 * s + 4, st.y - 290 * s + 12 * s + 50, 'stand') : 'rest'; }   //  the cast's own arm stops at the elbow, under the sleeve)
  return st;
}
// son close-up: his right forearm swings up from the elbow and the fist closes in front of his chest (the white sleeve outlined so it
// reads on the white robe; knuckles and a folded thumb so it is a fist, never a button)
function c5g_fistOver(t, st, dim) {
  const fs = st.fs || 0; if (fs < 0.02) return;
  const s = C5G_Z.s, tone = c => mixHex(c, '#0b0b14', dim), sh = [st.x + 58 * s - 4, st.y - 290 * s + 12 * s + 4], el = [sh[0] + 8, sh[1] + 46];
  const a = lerp(1.66, 3.9, ease(fs)), fx = el[0] + Math.cos(a) * 44, fy = el[1] + Math.sin(a) * 44, ol = tone('#a8a090');
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(...sh); X.lineTo(...el); X.lineTo(fx, fy); X.lineWidth = 27 * s + 4; X.strokeStyle = ol; X.stroke(); X.lineWidth = 27 * s; X.strokeStyle = tone('#efe9dc'); X.stroke();
  const sk = tone('#e8c09a'), so = shade('#e8c09a', 0.5), w = 36 * s, h = 27 * s, cl = ease((fs - 0.55) / 0.45), sq = 1 + 0.04 * Math.sin(twos(t) * 18) * cl;   // the fist trembles a little, clenched
  X.translate(fx, fy); X.rotate(-0.25); X.scale(sq, sq); X.fillStyle = sk; X.strokeStyle = so; X.lineWidth = 3 * s;
  rr(-w / 2, -h / 2, w, h, 9 * s); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) { circ(-w / 2 + 5 * s + i * 8.7 * s, -h / 2 + 1.5 * s - 2 * s * cl, 5 * s); X.fill(); X.stroke(); }                     // four knuckles on top
  for (let i = 1; i < 4; i++) line(-w / 2 + i * 8.7 * s + 0.5 * s, -h / 2 + 4 * s, -w / 2 + i * 8.7 * s + 0.5 * s, h / 2 - 9 * s, 2.2 * s, so);   // finger creases
  rr(-w / 2 + 2 * s, h / 2 - 11 * s, w * 0.66, 10 * s, 5 * s); X.fill(); X.stroke();                                                                   // the thumb folded across
  X.restore();
}
function c5g_zeusDraw(t, st, dim = 0.08) { return ZEUS({ t, x: st.x, y: st.y, s: C5G_Z.s, flip: st.flip, pose: st.pose, walk: st.walk, L: st.L, R: st.R, look: st.look, lookUp: st.lookUp, tilt: st.tilt, brow: st.brow, eyes: st.eyes, mouth: st.mouth, blink: st.blink, dim }); }
// every stage of Zeus at the cave mouth for the current t (the glows swap them: the same spot, the size stepping up)
function c5g_zeusCave(t, dim) {
  const T = c5g_T(), out = {}, B = C5G_BED, fade = (t0, w = 0.07) => clamp((t - t0 + w) / (2 * w));
  const baby = a => { if (a <= 0) return; X.save(); X.globalAlpha = a; const br = Math.sin(twos(t) * 2.4) * 1.2;
    out.baby = c5g_baby(t, B.x - 6, B.y - 27 + br * 0.4, 0.75, -0.06, { eyes: t > T.wake ? 'open' : 'sleep', mouth: t > T.coo && t < T.coo + 0.55 ? 'coo' : 'calm', hand: 'wave',
      reachTo: [B.x + 70, B.y - 140], reach: ease((t - T.coo + 0.1) / 0.3) }); X.restore(); };
  const boy = a => { if (a <= 0) return; X.save(); X.globalAlpha = a; const gu = ease((t - T.g1) / (T.g2 - T.g1)), up = ease((t - T.grew + 0.04) / 0.22);
    out.boy = ZEUS({ t, young: true, x: B.x + 2, y: C5G_Z.y, s: lerp(0.46, 0.62, gu) * (1 + 0.03 * c5g_pulse(t, T.grew, 0.3)), flip: false, L: c5g_mix('wave', 'up', up), R: c5g_mix('rest', 'up', up),
      look: 0.5, lookUp: lerp(0.3, 0.9, up), mouth: t > T.grew - 0.06 && t < T.grew + 0.25 ? 'O' : 'smile', brow: c5g_brow(false, -0.4), dim }); X.restore(); };
  const man = a => { if (a <= 0) return; X.save(); X.globalAlpha = a; const st = c5g_man(t); out.st = st; out.man = c5g_zeusDraw(t, st, dim); c5g_fistOver(t, st, dim); X.restore(); };
  if (t < T.g1 + 0.07) { const f = fade(T.g1); baby(1 - f); boy(f); }
  else if (t < T.g2 + 0.07) { const f = fade(T.g2); boy(1 - f); man(f); }
  else man(1);
  return out;
}
// the cave, every view in Crete (the lived-in cave as c5_versions left it): o.lapse (the place's own life races), o.hz, o.son, o.gaia
// (her face at CAVE_FACE, drawn here with the real clock so her blinks do not race), o.lip (her face at the mouth's lip, son)
function c5g_cave(t, o = {}) {
  const T = c5g_T(), L = c5g_L(t), tp = o.lapse ? T.t0 + L * 3.2 : t, res = {}, dl = o.son ? 0 : c5g_day(L).light;
  PLACES.crete_cave(tp, { bed: 1, roots: 1, furnish: 1, fire: o.son ? 0.75 : 1,
    mouth: () => c5g_outside(t, { L, hz: o.hz, son: o.son }),
    under: () => { if (o.gaia) { const ga = o.gaia; X.save(); X.globalAlpha = 0.85 * (ga.a ?? 0.8); GAIA_FACE(t, CAVE_FACE.x, CAVE_FACE.y, CAVE_FACE.s, { kind: 'rock', dark: 0.45, ...ga }); X.restore(); } },
    back: () => {
      c5g_glowAt(1500, 760, 560, 0.2 * dl, '255,240,200');                                    // daylight spilling in and out of the mouth
      if (o.lip) { const lp = o.lip; X.save(); X.globalAlpha = lp.a; res.lip = GAIA_FACE(t, C5G_LIP.x, C5G_LIP.y, C5G_LIP.s, { kind: 'rock', dark: 0.45, ...lp }); X.restore(); }
      c5g_moss();
    },
    cast: () => {
      const [rx, ry, rot] = c5g_rockAt(t), hold = t > T.g2 && c5g_man(t).hold;
      if (!hold) c5g_boulder(rx, ry, rot);                            // the rock first (he stands in front of it), unless he is holding it
      const z = c5g_zeusCave(t, o.son ? 0.14 : 0.08 - 0.06 * dl); Object.assign(res, z);
      if (z.st && z.st.hold && z.man) { c5g_boulder(rx, ry, rot); for (const h of z.man.hands) c5g_handDot(h[0], h[1], C5G_Z.s, '#e8c09a'); }   // his hands over the rock: gripping it
      c5g_growFx(t, T.g1, C5G_BED.x, C5G_Z.y - 90); c5g_growFx(t, T.g2, C5G_BED.x + 8, C5G_Z.y - 130);
      c5g_puff(t, C5G_SET[0], C5G_SET[1] + 60, T.thud, 1.2);
      if (t > T.thud && t < T.thud + 1.1) for (let i = 0; i < 6; i++) { const d = t - T.thud - rnd(i) * 0.25; if (d <= 0) continue;   // grit shaken down from the roof
        circ(1250 + rnd(i * 5) * 420, 420 + d * d * 900 + d * 120, 3 + 2 * rnd(i)); X.fillStyle = '#6a5a48'; X.fill(); }
    } });
  return res;
}

// --- the hall (othrys_hall): night (the whisper) and day (the heave, the stone, the five) ---
function c5g_curtain(t, dk) {                                          // the long red curtain by the window (c4_more / c5_stone's)
  const tt = twos(t), sw = Math.sin(tt * 1.6) * 8 + (0.35 + 0.25 * Math.sin(tt * 0.7 + 1)) * 40, lift = 6 + 6 * Math.sin(tt * 1.1);
  const col = mixC('#8a3a34', '#1e1016', dk), dkc = mixC('#5a2420', '#100a0e', dk);
  line(600, 132, 712, 132, 8, mixC('#3a3036', '#0e0c12', dk));
  P([[620, 136], [700, 136], [702 + sw * 0.35, 380], [700 + sw * 0.8, 560], [690 + sw, 690 - lift], [652 + sw * 0.9, 698 - lift], [628 + sw * 0.5, 600], [622 + sw * 0.2, 380]]);
  X.fillStyle = col; X.fill(); X.lineWidth = 4; X.strokeStyle = dkc; X.stroke();
  X.strokeStyle = dkc; X.lineWidth = 3; for (const k of [0.3, 0.6]) { X.beginPath(); X.moveTo(620 + 80 * k, 140); X.quadraticCurveTo(622 + 80 * k + sw * 0.4, 420, 630 + 60 * k + sw * 0.9, 690 - lift); X.stroke(); }
}
function c5g_moths(t, x, y, n, seed, dk) {                             // pale moths darting round a flame (x, y = the torch's top)
  const tt = twos(t), a0 = 0.85 * (1 - 0.35 * dk);
  for (let i = 0; i < n; i++) { const a = tt * (2.1 + 0.8 * rnd(seed + i)) + i * 2.3, r = 26 + 22 * rnd(seed * 3 + i), mx = x + Math.cos(a) * r, my = y - 44 + Math.sin(a * 1.3) * r * 0.6, fl = Math.abs(Math.sin(tt * 31 + i * 2)), d = Math.cos(a) > 0 ? 1 : -1;
    X.fillStyle = `rgba(246,226,180,${a0})`; P([[mx, my], [mx - d * 3, my - 3.5 - 3 * fl], [mx - d * 7, my - 1]]); X.fill(); P([[mx, my], [mx - d * 3, my + 3.5 + 3 * fl], [mx - d * 7, my + 1]]); X.fill();
    line(mx - d * 5, my, mx + d * 2, my, 1.8, '#5a4a32'); }
}
function c5g_torchFx(t, x, y, st) {                                    // (c4_first's) the flame leans; guttering: smoke swallows it, the glow dims
  const tt = twos(t), fl = 1 + 0.15 * Math.sin(tt * 13 + 1) + 0.1 * Math.sin(tt * 7.3 + 1);
  if (Math.abs(st.lean) > 0.04) { const l = st.lean;
    P([[x - 16, y], [x - 8 + l * 26, y - 36 * fl], [x + l * 54, y - 60 * fl], [x + 12 + l * 26, y - 32 * fl], [x + 16, y]]); X.fillStyle = '#ffb84a'; X.fill();
    P([[x - 7, y], [x + l * 26, y - 32 * fl], [x + 7, y]]); X.fillStyle = '#fff0b0'; X.fill(); }
  if (st.gut > 0) {
    const g = X.createRadialGradient(x, y - 20, 10, x, y - 20, 240); g.addColorStop(0, `rgba(16,14,20,${0.45 * st.gut})`); g.addColorStop(1, 'rgba(16,14,20,0)'); X.fillStyle = g; X.fillRect(x - 250, y - 270, 500, 500);
    const cov = clamp((st.gut - 0.45) / 0.4); if (cov > 0) { ell(x, y - 28, 26, 40); X.fillStyle = `rgba(48,44,52,${0.95 * cov})`; X.fill(); }
    for (let i = 0; i < 3; i++) { const u = (tt * 0.5 + i / 3) % 1; ell(x + Math.sin(u * 6 + i) * 10 + (st.lean || 0) * 30 * u, y - 60 - u * 120, 14 + u * 22, 10 + u * 12); X.fillStyle = `rgba(70,66,74,${0.5 * st.gut * (1 - u)})`; X.fill(); }
    if (cov > 0) { const f2 = lerp(1, 0.35, st.gut) * (0.75 + 0.25 * Math.abs(Math.sin(tt * 9))); P([[x - 9 * f2 - 3, y], [x + (st.lean || 0) * 20, y - 46 * f2], [x + 9 * f2 + 3, y]]); X.fillStyle = '#ff9a3a'; X.fill(); }
  }
}
function c5g_sky(t) {                                                  // the window at night: stars wheeling, the moon (c5_stone's)
  const tt = twos(t), a0 = 0.03 * (t - 470);
  for (let i = 0; i < 18; i++) { const r = 80 + 240 * rnd(i * 4.1), a = a0 + i * 2.4 + rnd(i) * 2, x = 420 + Math.cos(a) * r, y = 420 + Math.sin(a) * r * 0.9;
    circ(x, y, 2.2 + 1.8 * rnd(i * 7)); X.fillStyle = `rgba(255,250,232,${0.55 + 0.45 * Math.abs(Math.sin(tt * 1.3 + i))})`; X.fill(); }
  c5g_glowAt(560, 540, 120, 0.5, '240,236,210'); circ(560, 540, 30); X.fillStyle = '#f2ecd2'; X.fill(); circ(550, 532, 7); X.fillStyle = 'rgba(196,192,168,.55)'; X.fill(); circ(569, 550, 5); X.fill();
}
function c5g_dayBirds(t) { const tt = twos(t); X.strokeStyle = 'rgba(60,60,72,.9)'; X.lineWidth = 3;   // swallows crossing the window
  for (let i = 0; i < 3; i++) { const x = 230 + ((tt * (36 + 9 * i) + i * 170) % 520), y = 300 + i * 60 + Math.sin(tt * 2 + i) * 8, f = Math.sin(tt * 10 + i) * 6;
    X.beginPath(); X.moveTo(x - 11, y - f); X.quadraticCurveTo(x - 5, y - 5, x, y); X.quadraticCurveTo(x + 5, y - 5, x + 11, y - f); X.stroke(); } }

// Kronos at night: { bow, tilt, look, lookUp, narrow, eyeShift, brow, mouth, fingers }
function c5g_kn(t) {
  // face -1: looking down at her (suspicious); face 1 from "with some": he turns his head away and gives her his ear, still leaning to her,
  // his eyes sliding sideways to her; on "Fooled" his brow smooths, a pleased half smile and two nods
  const T = c5g_T(), sus = ease((t - T.sus) / 0.3), lean = ease((t - T.kronos) / 0.4), intr = ease((t - T.advice) / 0.4), fool = ease((t - T.fooled) / 0.45);
  const think = c5g_pulse(t, T.itwas - 0.05, 0.7), nod = c5g_pulse(t, T.nodA, 0.36) + c5g_pulse(t, T.nods[0], 0.36) + c5g_pulse(t, T.nods[1], 0.36);
  const deep = ease((t - T.v_secret) / 2), ear = t >= T.listen;      // in the insert he leans in a little closer to the light
  return { face: ear ? 1 : -1, bow: 0.03 + 0.27 * lean + 0.04 * deep - 0.06 * fool, tilt: ear ? -0.07 + 0.16 * nod : 0.05 * lean,
    look: ear ? 0.25 - 0.2 * think : lerp(-0.3, -0.9, sus), lookUp: ear ? -0.35 + 0.3 * fool : lerp(0, -0.75, sus),
    narrow: clamp(0.3 + 0.62 * sus - 0.3 * intr + 0.25 * think - 0.55 * fool), eyeShift: ear ? (0.9 - 0.5 * think) * (1 - 0.7 * fool) : lerp(0.2, 1, sus),
    brow: lerp(0.3, 1.05, sus) - 0.45 * intr + 0.3 * think - 0.8 * fool,
    mouth: fool > 0.6 ? 'smile' : 'flat', fingers: t < T.tricked ? 'drum' : t < T.advice ? 'grip' : 'still' };
}
// his narrow eyes (c4_more's), drawn over the cast's in the head's own frame; a blink now and then when they are open
function c5g_kEyes(t, g, k, s, dim, rot) {
  const f = k.face, [hx, hy] = g.head, sk = mixHex(C5G_KSKIN, '#0b0b14', dim), n = k.narrow, shut = n < 0.55 && blinkAt(t, 11);
  X.save(); X.translate(hx, hy); X.rotate(rot);
  for (const k2 of [-1, 1]) { const ex = f * 13 * s + k2 * 20 * s, ey = 2 * s - (k.lookUp || 0) * 2 * s, h = lerp(4.6, 2.2, n) * s;
    ell(ex, 2 * s, 9.5 * s, 10 * s); X.fillStyle = sk; X.fill();
    if (shut) { line(ex - 8 * s, ey, ex + 8 * s, ey, 3.4 * s, DARK); continue; }
    ell(ex - (k.eyeShift || 0) * 3 * s, ey + 0.5 * s, 5.5 * s, h); X.fillStyle = DARK; X.fill();
    line(ex - 9 * s, ey - h - 1 * s + k2 * 1.2 * s, ex + 9 * s, ey - h - 1 * s - k2 * 1.2 * s, 3.4 * s, shade(C5G_KSKIN, 0.42)); }
  X.restore();
}
// his ears (the cast draws none): skin ovals with a curl at the sides of the head; returns [left ear, right ear] in world px
function c5g_ears(g, rot, s, dim, face) {   // (the cast draws none) his ear at the back of his head, away from the way he faces; returns it in world px
  const sk = mixHex(C5G_KSKIN, '#0b0b14', dim), ol = shade(sk, 0.55), R = 58 * s, k = -face;
  X.save(); X.translate(g.head[0], g.head[1]); X.rotate(rot);
  ell(k * R * 0.97, 8 * s, 9 * s, 15 * s, k * 0.18); X.fillStyle = sk; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = ol; X.stroke();
  X.beginPath(); X.arc(k * R * 0.97 + k * 1.5 * s, 8 * s, 5 * s, k > 0 ? -1.3 : Math.PI - 1.9, k > 0 ? 1.9 : Math.PI + 1.3); X.lineWidth = 2.4 * s; X.stroke();
  X.restore(); const [ex, ey] = c5g_rot(k * R * 1.04, 10 * s, rot); return [g.head[0] + ex, g.head[1] + ey];
}
function c5g_drawK(t, k, dk) {
  const s = C5G_K.s, dim = 0.3 * dk, fb = -1, flip = k.face < 0;           // he always leans to her (left); his head faces her or turns away to give her his ear
  const draw = () => KRONOS({ t, x: C5G_K.x, y: C5G_K.y, s, flip, pose: 'sit', crown: 'dark', L: OTH_TUCK, R: OTH_TUCK, look: k.look, lookUp: k.lookUp, tilt: k.tilt,
    brow: flip ? k.brow : -k.brow, mouth: k.mouth, eyes: 'half', blink: false, dim });
  const g = k.bow > 0.005 ? c5g_bow(draw, C5G_K.x, C5G_K.y, s, k.bow, fb, mixHex(C5G_KROBE, '#0b0b14', dim)) : draw();
  const gs = side => k.bow > 0.005 ? { head: [g.hands[side < 0 ? 0 : 1][0] - side * 56 * s, g.hands[side < 0 ? 0 : 1][1] - 84 * s] } : g;   // leaning: the sleeve starts at his (tilted) shoulder
  OTH_FOREARM(gs(-1), -1, { t, s, dim, fingers: k.fingers }); OTH_FOREARM(gs(1), 1, { t, s, dim, fingers: k.fingers === 'drum' ? 'still' : k.fingers });
  const rot = (k.tilt || 0) * k.face + (k.bow || 0) * fb;
  const ear = c5g_ears(g, rot, s, dim, k.face); c5g_kEyes(t, g, k, s, dim, rot);
  return { ...g, ear };
}
// Gaia's face rising in the hall floor at FLOOR_FACE (the place's floorFace look), eyes on him, lips moving while she whispers
function c5g_gaiaFloor(t) {
  const T = c5g_T(), a = ease((t - T.v_whisper) / 0.5); if (a <= 0) return null;
  const sw = 0.93 + 0.07 * easeOut((t - T.v_whisper) / 0.6), talk = t > T.lips0 && t < T.lips1, k = Math.floor(twos(t) * 6);
  const mouth = talk ? (rnd(k * 1.37 + 2) > 0.42 ? 'O' : 'flat') : t > T.lips1 + 0.1 ? 'smile' : 'flat';
  X.save(); X.globalAlpha = a;
  const g = GAIA_FACE(t, FLOOR_FACE.x, FLOOR_FACE.y, FLOOR_FACE.s * sw, { kind: 'floor', dark: 0.3, eyes: t < T.gfEyes ? 'closed' : 'open', look: 0.9, up: 0.75, brow: 0, mouth });
  X.restore();
  const d = t - T.v_whisper; if (d < 0.9) for (let i = 0; i < 12; i++) { const ang = i / 12 * Math.PI * 2, r = 250 + 30 * rnd(i), u = clamp(d / 0.9);   // grit lifting and settling at her rim as she rises
    circ(FLOOR_FACE.x + Math.cos(ang) * r, FLOOR_FACE.y + Math.sin(ang) * r * 0.5 - Math.sin(u * Math.PI) * (14 + 12 * rnd(i * 3)), 3 + 2 * rnd(i)); X.fillStyle = `rgba(120,110,100,${0.8 * (1 - u)})`; X.fill(); }
  return g;
}
function c5g_whisperA(t) { const T = c5g_T(); return ease((t - T.lips0 + 0.08) / 0.35) * (1 - ease((t - T.gaia2 - 0.1) / 0.45)); }
// the whisper: a breath of green light from her lips curling up into his ear; the words are only blurred wisps travelling in it
function c5g_stream(t, from, to, a) {
  if (a <= 0 || !from || !to) return; const tt = twos(t), N = 36;
  const c1 = [from[0] + 300, from[1] - 50], c2 = [to[0] - 160, to[1] + 170];
  const bz = u => { const v = 1 - u; return [v * v * v * from[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * to[0], v * v * v * from[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * to[1]]; };
  const pts = [], nrm = []; for (let i = 0; i <= N; i++) pts.push(bz(i / N));
  for (let i = 0; i <= N; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(N, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], d = Math.hypot(dx, dy) || 1; nrm.push([-dy / d, dx / d]); }
  const ribbon = w0 => { X.beginPath(); for (let i = 0; i <= N; i++) { const u = i / N, w = w0 * lerp(1, 0.22, u) * (1 + 0.12 * Math.sin(tt * 7 + i * 0.9)), p = pts[i]; i ? X.lineTo(p[0] + nrm[i][0] * w, p[1] + nrm[i][1] * w) : X.moveTo(p[0] + nrm[i][0] * w, p[1] + nrm[i][1] * w); }
    for (let i = N; i >= 0; i--) { const u = i / N, w = w0 * lerp(1, 0.22, u) * (1 + 0.12 * Math.sin(tt * 7 + i * 0.9)), p = pts[i]; X.lineTo(p[0] - nrm[i][0] * w, p[1] - nrm[i][1] * w); } X.closePath(); };
  X.save(); X.globalCompositeOperation = 'lighter';
  for (const [w0, al, bl] of [[30, 0.14, 14], [15, 0.2, 6], [6, 0.3, 2]]) { X.filter = `blur(${bl}px)`; ribbon(w0); X.fillStyle = `rgba(${C5G_GREEN},${al * a})`; X.fill(); }   // a soft breath of light, thinning into his ear
  X.filter = 'blur(4px)';
  for (let k = 0; k < 6; k++) { const u = (tt * 0.6 + k / 6) % 1, [x, y] = bz(u); circ(x, y, 12 * (1 - 0.6 * u)); X.fillStyle = `rgba(200,255,180,${0.35 * a * Math.sin(u * Math.PI)})`; X.fill(); }   // brighter pulses flowing up it
  X.filter = 'blur(2.5px)'; X.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const u = (tt * 0.45 + k / 7 + 0.07) % 1, [x, y] = bz(u), f = Math.sin(u * Math.PI), sc = 1 - 0.55 * u;   // the words: only blurred squiggles, never readable
    X.strokeStyle = `rgba(226,255,210,${0.55 * a * f})`; X.lineWidth = 3; X.beginPath(); for (let j = 0; j < 4; j++) { const dx = (j - 1.5) * 8 * sc, dy = (j % 2 ? -4 : 4) * sc; j ? X.lineTo(x + dx, y + dy) : X.moveTo(x + dx, y + dy); } X.stroke(); }
  X.filter = 'none'; X.restore();
  c5g_glowAt(to[0], to[1], 16, 0.4 * a, '170,240,150');                                     // his ear lit green where it goes in
}
function c5g_hallNight(t) {
  const dk = 0.5, k = c5g_kn(t), out = { k };
  PLACES.othrys_hall(t, { window: 'night', dark: dk, bench: 1, windowSky: tt => c5g_sky(tt),
    back: () => {
      c5g_curtain(t, dk);
      const mg = X.createRadialGradient(470, 700, 40, 470, 700, 430); mg.addColorStop(0, 'rgba(150,176,232,.1)'); mg.addColorStop(1, 'rgba(150,176,232,0)'); X.fillStyle = mg; X.fillRect(40, 270, 860, 860);   // moonlight
      dust(t, 16, 'rgba(200,214,245,.22)', 300, 420, 420, 460, 6, 41);
      out.gf = c5g_gaiaFloor(t);
      for (const [x, sd] of [[900, 3], [1720, 7]]) { c5g_torchFx(t, x, 420, { lean: 0.14 * Math.sin(twos(t) * 1.3 + sd), gut: 0.18 }); c5g_moths(t, x, 420, x === 900 ? 3 : 2, sd, dk); }
    },
    cast: () => { out.kg = c5g_drawK(t, k, dk); },
    front: () => { if (out.gf && out.kg) c5g_stream(t, out.gf.mouth, out.kg.ear, c5g_whisperA(t)); } });
  return out;
}

// --- the hall by day ---
function c5g_lurch(t) { const T = c5g_T(); let a = 0; for (const l of T.lurch) a = Math.max(a, c5g_pulse(t, l, 0.5)); return a; }
// how far his shadow is doubled over (radians from upright): hunched, a jolt up on "Kronos", doubled from "threw", one lurch per word,
// a long heave while the five come out, then slumped
function c5g_bend(t) { const T = c5g_T(), lu = c5g_lurch(t), jk = c5g_pulse(t, T.jerk, 0.35);
  let b = 0.34 - 0.12 * jk + 0.5 * ease((t - T.bend0) / 0.25) + 0.26 * lu;
  if (t > T.app[0] - 0.1 && t < T.heave1) b += 0.12 + 0.05 * Math.sin(t * 40);
  return b - 0.22 * ease((t - T.slump) / 0.5); }
function c5g_patch(g = 0) { X.beginPath(); X.roundRect(1484 - g, 252 - g, 340 + 2 * g, 620 + 2 * g, [168 + g, 168 + g, 8, 8]); }
function c5g_daisCut() { X.rect(THRONE.x - 232, GROUND - THRONE.step - 2, 464, THRONE.step + 10); }
// the sunlight on the back wall right of the throne, and Kronos's shadow in it (a hand-drawn profile: the cast's front-facing figure
// turns to a slab when tipped): doubled over, one arm round his belly, the other reaching to the throne
function c5g_wall(t) {
  const T = c5g_T(), lu = c5g_lurch(t), b = c5g_bend(t), jk = c5g_pulse(t, T.jerk, 0.35), sl = ease((t - T.slump) / 0.5), col = '#3e3640';
  X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 9000); c5g_daisCut(); X.clip('evenodd');
  X.save(); X.filter = 'blur(10px)'; X.globalAlpha = 0.55; c5g_patch(0); X.fillStyle = '#f6dcaa'; X.fill(); X.globalAlpha = 0.18; c5g_patch(22); X.fill(); X.restore();
  c5g_patch(0); X.clip(); X.filter = 'blur(2px)'; X.fillStyle = col; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round';
  // a profile facing left (toward the throne), bent at the hips by b; the hips push back on each heave
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k], feet = 866;
  const hip = [1756 + 10 * lu, 646 + 6 * lu + 12 * sl], dir = [-Math.sin(b), -Math.cos(b)], back = [Math.cos(b), -Math.sin(b)];
  P([[hip[0] - 44, hip[1] - 8], [hip[0] + 42, hip[1] - 12], [hip[0] + 54, feet], [hip[0] - 76, feet], [hip[0] - 60, hip[1] + 108]]); X.fill();   // the robe over his legs, knees bent
  ell(hip[0] - 66, feet, 32, 9); X.fill();                                                                                         // his front foot
  const sh = add(hip, dir, 150);                                                                                                   // the torso, tapering to the shoulders, a hump at the top
  P([add(hip, back, 44), add(sh, back, 50), add(sh, back, -38), add(hip, back, -42)]); X.fill(); circ(sh[0], sh[1], 48); X.fill();
  const hb = b + 0.35 + 0.25 * lu - 0.5 * jk, up = [-Math.sin(hb), -Math.cos(hb)], fr = [-Math.cos(hb), Math.sin(hb)], R = 34;   // the head hanging forward of the shoulders
  const hd = add(sh, up, 50); line(sh[0], sh[1], hd[0], hd[1], 40, col); circ(hd[0], hd[1], R); X.fill();
  X.save(); X.translate(hd[0], hd[1]); X.rotate(-hb);                                                                              // his crown on top of his head
  P([[-R * 0.8, -R * 0.55], [-R * 0.78, -R * 1.3], [-R * 0.4, -R * 0.98], [0, -R * 1.45], [R * 0.4, -R * 0.98], [R * 0.78, -R * 1.3], [R * 0.8, -R * 0.55]]); X.fill(); X.restore();
  const chin = add(add(hd, fr, R * 0.7), up, -R * 0.5);                                                                           // the beard hanging straight down from his chin
  P([[chin[0] - 16, chin[1] - 6], [chin[0] + 16, chin[1] - 8], [chin[0] + 8, chin[1] + 40], [chin[0] - 6, chin[1] + 44]]); X.fill();
  const mid = add(hip, dir, 85), elb = add(mid, back, -96), hand = add(add(hip, dir, 40), back, -50 - 4 * lu);                    // one arm clutching his belly (under the bent torso)
  line(...add(sh, back, -20), elb[0], elb[1], 28, col); line(elb[0], elb[1], hand[0], hand[1], 25, col); circ(hand[0], hand[1], 15); X.fill();
  const reach = [1470, 528 + 14 * lu], el2 = [lerp(sh[0], reach[0], 0.48), lerp(sh[1], reach[1], 0.5) + 34];                      // the other reaching out of the light to the throne
  line(...add(sh, back, -6), el2[0], el2[1], 26, col); line(el2[0], el2[1], reach[0], reach[1], 23, col);
  X.restore();
}
// his real hand on the throne's top edge: the back of the hand on top, four fingers over the front edge, the thumb at the side;
// clenching (pale knuckles) and shaking with each lurch; loosening when he slumps
function c5g_kHand(t, dk) {
  const T = c5g_T(), lu = c5g_lurch(t), tt = twos(t), clench = ease((t - T.clench) / 0.15) * (1 - 0.7 * ease((t - T.slump) / 0.5));
  const tr = lu > 0.05 ? (rnd(Math.floor(tt * 12) + 3) - 0.5) * 6 * lu : 0, ax = THRONE.x + 70 + tr, top = THRONE.y - 430;
  const sk = mixHex(C5G_KSKIN, '#0b0b14', 0.3 * dk), ol = shade(C5G_KSKIN, 0.5);
  X.save(); X.lineWidth = 3; X.strokeStyle = ol;
  rr(ax - 18, top - 26, 30, 22, 8); X.fillStyle = mixHex(C5G_KROBE, '#0b0b14', 0.3 * dk); X.fill(); X.stroke(); X.fillStyle = sk;   // his sleeve's cuff behind the top
  ell(ax + 2, top - 7 + 2 * lu, 27, 12); X.fill(); X.stroke();
  for (let i = 0; i < 4; i++) { const len = 24 - Math.abs(i - 1.5) * 3 - 7 * clench; rr(ax - 23 + i * 12, top - 6, 11, len + 8, 5); X.fill(); X.stroke(); }
  ell(ax + 28, top + 1, 8, 13, -0.5); X.fill(); X.stroke();
  if (clench > 0.3) for (let i = 0; i < 4; i++) { circ(ax - 17.5 + i * 12, top - 3, 3); X.fillStyle = `rgba(255,240,220,${0.7 * clench})`; X.fill(); }
  X.restore();
}
// the throne drawn again over whoever stands behind it (the place's shapes: back, seat slab, the base down to the dais, armrests)
function c5g_throne(dk) {
  const T = THRONE; X.fillStyle = mixC('#3a3640', '#121016', dk); rr(T.x - 130, T.y - 430, 260, 330, 30); X.fill(); rr(T.x - 160, T.y - T.seat - 20, 320, 40, 10); X.fill(); rr(T.x - 140, T.y - T.seat, 280, T.seat - T.step - 2, 8); X.fill();
  for (const k of [-1, 1]) { const ax = T.x + k * OTH_ARM.dx, a = OTH_ARM;
    rr(ax - a.w / 2, a.top, a.w, T.y - T.seat - 16 - a.top, 8); X.fillStyle = mixC('#2a2830', '#0c0a10', dk); X.fill(); X.lineWidth = 3; X.strokeStyle = mixC('#1c1a22', '#060508', dk); X.stroke();
    rr(ax - a.w / 2 - 5, a.top - 7, a.w + 10, 16, 8); X.fillStyle = mixC('#46424e', '#16141a', dk); X.fill(); X.stroke();
    circ(ax, a.top + 26, 7); X.fillStyle = mixC('#3a3640', '#121016', dk); X.fill(); }
}
// dust shaken off the throne's top with each lurch
function c5g_throneDust(t) { const T = c5g_T(); for (const [j, l] of T.lurch.entries()) { const d = t - l; if (d < 0 || d > 0.9) continue;
  for (let i = 0; i < 9; i++) { const dd = d - rnd(i + j * 7) * 0.15; if (dd <= 0) continue; circ(1190 + rnd(i * 3 + j) * 220, 452 + dd * dd * 700, 2.4 + 1.6 * rnd(i)); X.fillStyle = `rgba(200,190,176,${0.85 * (1 - d / 0.9)})`; X.fill(); } } }
// the window's beam by day: brighter on the floor, dust turning in it (the place draws a faint beam already)
function c5g_beam(t) {
  X.save(); P([[300, 260], [640, 260], [1240, GROUND + 120], [520, GROUND + 120]]); X.clip();
  X.globalAlpha = 0.12; X.fillStyle = '#fff2c8'; X.fillRect(200, 200, 1200, 1000); X.globalAlpha = 1;
  const g = X.createRadialGradient(860, 945, 20, 860, 945, 380); g.addColorStop(0, 'rgba(255,242,200,.3)'); g.addColorStop(1, 'rgba(255,242,200,0)'); X.fillStyle = g; X.fillRect(400, 700, 900, 400);
  const tt = twos(t); for (let i = 0; i < 40; i++) { const u = (rnd(i) + tt * (0.03 + 0.03 * rnd(i * 3))) % 1, y = 270 + u * 700, x = lerp(300, 520, u) + rnd(i * 7) * lerp(340, 720, u) + Math.sin(tt * 1.3 + i) * 14;
    circ(x, y, 1.8 + 1.8 * rnd(i * 5)); X.fillStyle = `rgba(255,246,214,${0.5 + 0.4 * Math.sin(tt * 2 + i)})`; X.fill(); }
  X.restore();
}
function c5g_torch2(t) { const T = c5g_T(), tt = twos(t), lu = c5g_lurch(t);   // the far torch guttering in the draught
  return { lean: -(0.35 * Math.sin(tt * 2.1) + 0.25 * Math.sin(tt * 3.7) + 0.2) * (1 + lu), gut: clamp(0.28 + 0.22 * Math.max(0, Math.sin(tt * 1.7)) + 0.6 * c5g_pulse(t, T.gutter, 0.8)) }; }

// --- the stone: the same grey stone as c5_stone's (its shape c5s_stoneShape when loaded, else a copy) ---
function c5g_stoneShape() { if (typeof c5s_stoneShape === 'function') return c5s_stoneShape();
  P([[-52, -4], [-47, -17], [-30, -24], [-6, -25], [14, -23], [30, -25], [46, -24], [58, -14], [63, 0], [57, 14], [42, 21], [22, 23], [0, 25], [-22, 23], [-41, 18], [-51, 9]]); }
function c5g_stone(st) {                                               // st = { x, cy (its middle), floor (y of the floor under it), rot }
  const s = C5G_STS, air = Math.max(0, st.floor - 17 - st.cy);
  if (st.x < 1075) { ell(st.x, st.floor + 1, 56 * s * (1 - 0.4 * clamp(air / 90)), 8 * s); X.fillStyle = `rgba(20,14,10,${0.35 * (1 - 0.6 * clamp(air / 90))})`; X.fill(); }
  X.save(); X.translate(st.x, st.cy); X.rotate(st.rot); X.scale(s, s); X.lineJoin = 'round';
  c5g_stoneShape(); X.fillStyle = '#9c9a94'; X.fill(); X.lineWidth = 4.5; X.strokeStyle = '#3a3a38'; X.stroke();
  ell(-14, -10, 22, 7, -0.15); X.fillStyle = 'rgba(255,255,255,.28)'; X.fill();
  X.lineWidth = 3; X.strokeStyle = '#4a4a46'; X.beginPath(); X.moveTo(-20, -20); X.lineTo(-10, -6); X.lineTo(-16, 10); X.moveTo(26, -20); X.lineTo(34, -4); X.lineTo(30, 8); X.moveTo(46, 6); X.lineTo(54, 14); X.stroke();
  for (const [px, py, r] of [[6, 10, 4], [-34, 4, 3.5], [40, -8, 3], [-4, -14, 2.5], [18, 16, 2.5]]) { circ(px, py, r); X.fillStyle = '#6a6a66'; X.fill(); }
  X.restore();
}
// where the stone is (null before it is thrown up): flight out past the throne, three bounces, a roll, a wobble to rest lying flat
function c5g_stoneAt(t) {
  const T = c5g_T(), K = T.sk, h = 17.5; if (t < K[0][0]) return null;
  const rots = [0.4, -2.2, -4.0, -5.4];
  if (t < K[1][0]) { const u = (t - K[0][0]) / (K[1][0] - K[0][0]), x = lerp(K[0][1], K[1][1], u);
    return { x, cy: lerp(K[0][2], K[1][2] - h, u * u) - 70 * u * (1 - u), floor: K[1][2], rot: lerp(rots[0], rots[1], u) }; }
  for (let i = 1; i < K.length - 1; i++) if (t < K[i + 1][0]) { const a = K[i], b = K[i + 1], u = (t - a[0]) / (b[0] - a[0]), fl = lerp(a[2], b[2], u);
    return { x: lerp(a[1], b[1], u), cy: fl - h - [0, 78, 40][i] * 4 * u * (1 - u), floor: fl, rot: lerp(rots[i], rots[i + 1], u) }; }
  const L = K[K.length - 1], u = easeOut((t - L[0]) / (T.roll1 - L[0])), d = t - T.roll1, wob = d > 0 ? 0.14 * Math.sin(d * 28) * Math.max(0, 1 - d / 0.35) : 0;
  return { x: lerp(L[1], 702, u), cy: lerp(L[2], 934, u) - h, floor: lerp(L[2], 934, u), rot: lerp(rots[3], -2 * Math.PI, u) + wob };
}
// one of the five as a function of t: out from behind the throne along the dais, down its step, into the beam (null before)
function c5g_god(t, i, peek = false) {
  const T = c5g_T(), G = C5G_FIVE[i], t0 = T.go5[i], x0 = 1245, s = C5G_GS; if (t < t0) return null;
  const dur = (x0 - G.x) / G.v, u = clamp((t - t0) / dur), x = lerp(x0, G.x, u), moving = u < 1, arr = t0 + dur;
  const y = x > 1078 || G.y === C5G_DAIS ? C5G_DAIS : lerp(C5G_DAIS, G.y, easeOut(clamp((1078 - x) / 28)));
  const lit = x < 1160, joy = ease((t - T.joy) / 0.3);
  const st = { i, id: G.id, x, y, arr, flip: true, walk: moving ? 3.4 : 0, L: 'rest', R: 'rest', eyes: 'open', mouth: 'flat', look: -0.3, lookUp: 0, tilt: 0, brow: 0, blink: undefined };
  if (peek) return st;                                              // (where a partner is, without her own partner: no loop)
  if (moving && lit) { st.eyes = rnd(Math.floor(twos(t) * 6) + i * 3) > 0.62 ? 'closed' : 'half'; st.blink = false; st.mouth = 'O'; st.brow = c5g_brow(true, -0.6); }   // blinking in the light, surprised
  if (G.id === 'poseidon') {                                        // a hand up against the light; then he turns back and holds out his hand for Hestia
    if (t < arr + 0.25) { st.R = moving && lit ? c5g_mix('rest', 'block', ease((t - t0 - 0.25) / 0.2)) : c5g_mix('block', 'rest', ease((t - arr) / 0.2)); if (!moving) { st.mouth = 'O'; st.eyes = 'big'; st.blink = false; st.brow = c5g_brow(true, -0.8); } }
    else { st.flip = false; const r = ease((t - arr - 0.3) / 0.3), cl = ease((t - T.clasp0) / (T.clasp1 - T.clasp0));
      st.R = c5g_mix('rest', c5g_arm(x, y, s, 1, lerp(C5G_CLASP[0] - 10, C5G_CLASP[0], cl), C5G_CLASP[1] + 6 - 6 * cl), r); st.look = 0.8; st.lookUp = 0.5; st.mouth = t > arr + 0.35 ? 'smile' : 'O'; st.eyes = 'open'; st.brow = c5g_brow(false, -0.5); }
  } else if (G.id === 'hades') {                                     // he walks past the stone, stops, turns back and stares down at it, a hand to his chin
    if (!moving) { const c = ease((t - arr - 0.04) / 0.35); st.flip = false; st.look = 1; st.lookUp = -0.9; st.brow = c5g_brow(false, 0.7); st.mouth = 'flat'; st.eyes = 'open'; st.blink = false;
      st.tilt = 0.3 * c; st.bow = 0.16 * c; st.R = c5g_mix('rest', c5g_arm(x, y, s, 1, x + 66, y - 116), c); }   // he leans over it, a wary hand half out
  } else if (G.id === 'hera' || G.id === 'demeter') {               // they find each other and embrace on "swallowed"
    if (!moving) { const hera = G.id === 'hera', other = c5g_god(t, C5G_FIVE.findIndex(H => H.id === (hera ? 'demeter' : 'hera')), true), hug = ease((t - T.hug0) / (T.hug1 - T.hug0));
      st.flip = !hera; st.mouth = t > arr + 0.08 ? 'smile' : 'O'; st.eyes = hug > 0.6 ? 'closed' : 'big'; st.blink = false; st.brow = c5g_brow(st.flip, -0.5); st.look = hera ? 0.7 : -0.7; st.tilt = 0.16 * hug;
      st.x = x + (hera ? 10 : -10) * hug;
      if (other && !other.walk && hug > 0) { const ox = other.x + (hera ? -10 : 10) * hug;
        if (hera) { st.R = c5g_mix('rest', c5g_arm(st.x, y, s, 1, ox + 22, 770), hug); st.L = c5g_mix('rest', c5g_arm(st.x, y, s, -1, st.x + 24, 808), hug); }
        else { st.L = c5g_mix('rest', c5g_arm(st.x, y, s, -1, ox - 24, 768), hug); st.R = c5g_mix('rest', c5g_arm(st.x, y, s, 1, st.x - 18, 802), hug); } } }
  } else if (G.id === 'hestia') {                                    // last out: her forearm over her eyes, a gasp; then she reaches out for Poseidon's hand
    const blk = ease((t - T.app[C5G_ORDER[i]] + 0.06) / 0.2) * (1 - ease((t - T.clasp0 + 0.06) / 0.2)), reach = ease((t - T.clasp0) / (T.clasp1 - T.clasp0));
    st.R = c5g_mix('rest', 'block', blk); st.L = c5g_mix('rest', c5g_arm(x, y, s, -1, C5G_CLASP[0], C5G_CLASP[1]), reach);
    if (t > T.app[C5G_ORDER[i]] && t < T.clasp0) { st.mouth = 'O'; st.eyes = 'half'; st.blink = false; st.brow = c5g_brow(true, -0.7); }
    if (t > T.clasp0) { st.mouth = 'smile'; st.look = -0.8; st.lookUp = -0.6; st.eyes = 'open'; st.brow = c5g_brow(true, -0.4); }
  }
  if (joy > 0.5 && G.id !== 'hades' && !moving && st.mouth === 'flat') st.mouth = 'smile';
  return st;
}
function c5g_drawGod(t, g) { const G = C5G_FIVE[g.i];
  const draw = () => G.f({ t, x: g.x, y: g.y, s: C5G_GS, flip: g.flip, walk: g.walk, L: g.L, R: g.R, eyes: g.eyes, mouth: g.mouth, look: g.look, lookUp: g.lookUp, tilt: g.tilt, brow: g.brow, blink: g.blink, dim: 0.04 });
  return g.bow > 0.005 ? c5g_bow(draw, g.x, g.y, C5G_GS, g.bow, g.flip ? -1 : 1, G.robe) : draw(); }
function c5g_hallDay(t) {
  const T = c5g_T(), dk = 0.1, out = { g: [] };
  PLACES.othrys_hall(t, { window: 'day', dark: dk, bench: 1, windowSky: tt => c5g_dayBirds(tt),
    back: () => {
      c5g_curtain(t, dk); c5g_beam(t); c5g_wall(t);
      c5g_torchFx(t, 900, 420, { lean: 0.12 * Math.sin(twos(t) * 1.4), gut: 0 });
      torch(t, 1720, 420, 1, 2); c5g_torchFx(t, 1720, 420, c5g_torch2(t));   // the far torch in front of the lit wall, guttering
    },
    cast: () => {
      const gods = C5G_FIVE.map((G, i) => c5g_god(t, i)).filter(Boolean), st = c5g_stoneAt(t);
      X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + C5G_DAIS - 2); X.clip();        // behind the throne: their feet stay hidden behind its base
      gods.filter(g => g.x > 1100).sort((a, b) => a.y - b.y).forEach(g => { out.g[g.i] = { st: g, r: c5g_drawGod(t, g) }; });
      X.restore();
      if (st && st.x > 1128) c5g_stone(st);
      c5g_throne(dk); c5g_kHand(t, dk);
      const front = gods.filter(g => g.x <= 1100).map(g => ({ y: g.y, d: () => { out.g[g.i] = { st: g, r: c5g_drawGod(t, g) }; } }));
      if (st && st.x <= 1128) front.push({ y: st.floor + 1, d: () => c5g_stone(st) });
      front.sort((a, b) => a.y - b.y).forEach(e => e.d());
      const id = n => C5G_FIVE.findIndex(G => G.id === n), he = out.g[id('hera')], de = out.g[id('demeter')], hug = ease((t - T.hug0) / (T.hug1 - T.hug0));
      if (he && de && he.st.x <= 1100 && hug > 0.5) c5g_handDot(de.r.hands[0][0], de.r.hands[0][1], C5G_GS, '#e8c09a');    // Demeter's hand on Hera's back
      const po = out.g[id('poseidon')], hs = out.g[id('hestia')];
      if (po && hs && hs.st.x <= 1100 && t > T.clasp1 - 0.06) { const hp = po.r.hands[1], hh = hs.r.hands[0];               // their hands held: one clasp
        c5g_handDot(hh[0], hh[1], C5G_GS, '#e8c09a'); c5g_handDot(hp[0], hp[1], C5G_GS, '#d8b090'); }
      for (let k = 1; k < 4; k++) c5g_puff(t, T.sk[k][1], T.sk[k][2] + 2, T.sk[k][0], k === 3 ? 0.8 : 1);
    },
    front: () => c5g_throneDust(t) });
  return out;
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c5g_f = (z, x, y) => [z, x / 1920, y / 1080];
const c5g_k3 = (t, f) => [t, ...f];
const C5G_F = {
  grow: [c5g_f(1.38, 1235, 600), c5g_f(1.41, 1245, 604)],          // wide: the fire left, Gaia's face, the mouth with the sky racing right
  strength: [c5g_f(2.2, 1480, 704), c5g_f(2.3, 1492, 700)],         // low medium: him, the boulder, the opening (Gaia's face off left)
  whisper: [c5g_f(1.8, 985, 792), c5g_f(1.86, 998, 786)],           // two-shot: her face in the floor, him leaning from the throne
  secret: [c5g_f(4.9, 1222, 652), c5g_f(5.2, 1228, 648)],           // insert: his head and ear, the green light coming in from below left
  son: [c5g_f(4.2, 1325, 692), c5g_f(4.3, 1338, 689)],              // close-up: his face, the sea and Othrys right, Gaia's face left
  heave: [c5g_f(1.45, 1350, 545), c5g_f(1.5, 1356, 540)],           // the throne, the whole sickle, the lit wall with his shadow
};

// ---------- 4. views ----------
VIEW('c5_grows.grow', (t, V) => {                                    // a held wide: only a breath of handheld
  const T = c5g_T(), hh = handheld(t, 1, 4); camPath(t, [c5g_k3(V.t, C5G_F.grow[0]), c5g_k3(V.t1, C5G_F.grow[1])], hh[0], hh[1]);
  const big = t > T.g2 && t < T.g2 + 0.45;
  c5g_cave(t, { lapse: true, hz: 660, gaia: { a: 0.85, eyes: t < T.gEyes ? 'closed' : big ? 'big' : 'open', mouth: 'smile', look: 1, up: t < T.g1 ? -0.4 : 0.1 } });
});
VIEW('c5_grows.strength', (t, V) => {
  const T = c5g_T(), [kx, ky] = shake(t - T.thud, 9); camPath(t, [c5g_k3(V.t, C5G_F.strength[0]), c5g_k3(V.t1, C5G_F.strength[1])], kx, ky);
  c5g_cave(t, { lapse: true, hz: 760 });
});
VIEW('c5_grows.whisper', (t, V) => {
  const T = c5g_T(); camPath(t, [c5g_k3(V.t, C5G_F.whisper[0]), c5g_k3(V.t1, C5G_F.whisper[1])]);
  c5g_hallNight(t);
  const [mx, my] = w2s(FLOOR_FACE.x - 0.92 * 180 * FLOOR_FACE.s, FLOOR_FACE.y - 4); bubbleCue(t, T.bub, T.bubEnd, mx, my + 14, 'Listen closely, Kronos...');   // the tail stops at her left cheek
});
VIEW('c5_grows.secret', (t, V) => {
  const T = c5g_T(), hh = handheld(t, 1.4, 6); camPath(t, [c5g_k3(V.t, C5G_F.secret[0]), c5g_k3(V.t1, C5G_F.secret[1])], hh[0], hh[1]);
  const w = c5g_hallNight(t);
  if (w.kg) c5g_glowAt(w.kg.head[0] - 30, w.kg.head[1] + 10, 120, 0.1 * (0.8 + 0.2 * Math.sin(twos(t) * 9)), '255,190,110');   // torchlight flickering on his face
  placeCue(t, T.tag, T.tagEnd, 'HESIOD, THEOGONY', 'THE ADVICE: NEVER TOLD');
});
VIEW('c5_grows.son', (t, V) => {
  const T = c5g_T(); camPath(t, [c5g_k3(V.t, C5G_F.son[0]), c5g_k3(V.t1, C5G_F.son[1])]);
  const sm = ease((t - T.cunning - 0.3) / 0.4);
  c5g_cave(t, { son: true, hz: 700, lip: { a: 0.6 + 0.2 * sm, eyes: 'open', mouth: sm > 0.5 ? 'smile' : 'flat', look: 1, up: 0.1, brow: 0 } });
  c5g_glowAt(1360, 700, 160, 0.14 * (0.75 + 0.25 * Math.sin(twos(t) * 11)), '255,170,90');   // firelight from deep in the cave on his back
});
VIEW('c5_grows.heave', (t, V) => {
  const lu = c5g_lurch(t), hh = handheld(t, 0.8 + 2.4 * lu, 7); camPath(t, [c5g_k3(V.t, C5G_F.heave[0]), c5g_k3(V.t1, C5G_F.heave[1])], hh[0], hh[1]);
  c5g_hallDay(t);
});
// the slow pull out in two moves: out and up, keeping the throne's left edge (where the five come out) at the right edge until the frame's
// top clears the sickle on the wall; then a pan right brings the throne and the whole sickle in from the side (never its handle alone at the top)
const C5G_PULL_A = 0.9;
VIEW('c5_grows.stone_out', (t, V) => {                               // + beat five_out ("the last thing he had swallowed"): the slow pull out
  const T = c5g_T(), [kx, ky] = shake(t - T.first, 10);
  if (t < T.pull0) camPath(t, [[V.t, 2.5, 1050 / 1920, 730 / 1080], [T.first - 0.2, 2.75, 900 / 1920, 820 / 1080], [T.first, 4.6, 772 / 1920, 902 / 1080], [T.pull0, 4.75, 722 / 1920, 908 / 1080]], kx, ky);
  else if (t < T.pull0 + C5G_PULL_A) { const p = clamp((t - T.pull0) / C5G_PULL_A), u = 1 - Math.pow(1 - p, 3), z = 4.75 * Math.pow(1.45 / 4.75, u);
    const right = 1232 - (1232 - 722 - 960 / 4.75) * Math.pow(1 - p, 6);                                // the frame's right edge runs out to the throne's left edge fast, then holds there
    cam(z, (right - 960 / z) / 1920, lerp(908, 586, u) / 1080); }
  else { const u = ease((t - T.pull0 - C5G_PULL_A) / (V.t1 - T.pull0 - C5G_PULL_A)), z = 1.45 * Math.pow(1.12 / 1.45, u); cam(z, lerp(570, 1050, u) / 1920, lerp(586, 560, u) / 1080); }
  c5g_hallDay(t);
});

SHOT('c5_grows', {
  plan(S) {
    const T = c5g_T();
    // grow
    sfx(T.coo, 'newborn-coo', 1.1);                                                          // the baby coos at the racing sky (his face)
    // the two time-lapse glows
    sfx(T.grew + 0.02, 'robes-rustle', 0.7);                                                 // the boy stretches up
    // strength
    sfx(T.zw0 + 0.12, 'footstep-stone', 0.5);                                                // his step to the boulder
    sfx(T.grip, 'stone-holds', 1.0);                                                         // the rock strains and creaks in his grip
    EV.push({ t: +(T.lift0 - 0.04).toFixed(3), name: 'breathing-strong', gain: 0.7, len: 0.8 });   // his strain as it comes up (his face)
    sfx(T.thud, 'step-warrior', 1.2);                                                        // set down aside: a heavy thud
    sfx(T.burst, 'crow-takeoff', 1.0);                                                       // birds burst from the trees (on "with him")
    // grit from the roof
    sfx(T.years + 0.12, 'leaves-rustle', 0.6);            // the years race through the mouth
    // whisper
    sfx(T.v_whisper + 0.05, 'stone-whisper', 0.35);                                           // her face rises out of the floor stones
    sfx(T.hmm, 'vox-hmm', 0.9);                                                              // Kronos leans down, a suspicious hum (his face)
    sfx(T.bub + 0.02, 'pop-explainer', 0.26); typeTicks('Listen closely, Kronos...', T.bub + 0.19, 28, 0.16);
    EV.push({ t: +T.lips0.toFixed(3), name: 'stone-whisper', gain: 1.3, len: T.lips1 - T.lips0 + 0.3 });   // her lips move: a deep stone whisper
    // secret
    sfx(T.tag, 'pop-explainer', 0.28); typeTicks('THE ADVICE: NEVER TOLD', T.tag + 0.32, 28, 0.18);
    EV.push({ t: +(T.tag + 0.5).toFixed(3), name: 'stone-whisper', gain: 0.8, len: T.gaia2 - T.tag });   // the green light still flowing in
    sfx(T.fooled + 0.12, 'giant-hum', 0.8);                                                  // fooled: a pleased low hum (his face, the nods)
    // son
    sfx(T.fist - 0.02, 'robes-rustle', 0.7);                                                 // his fist closes
    // heave
    sfx(T.clench, 'stone-holds', 0.8);                                                       // his hand clenches the throne: the stone creaks
    EV.push({ t: +(T.threw - 0.02).toFixed(3), name: 'retch-heave', gain: 1.0, len: T.swallowed + 0.5 - T.threw });   // the muffled heave behind the throne
    // dust shaken off the throne
    sfx(T.gutter, 'lamp-gutter-out', 0.55);                                                  // the far torch gutters
    // stone_out
    sfx(T.v_stone_out + 0.02, 'whoosh-air', 0.25);                                           // the stone flies out from behind the throne
    sfx(T.sk[1][0], 'landing-stone', 1.0); sfx(T.sk[2][0], 'landing-stone', 0.85); sfx(T.sk[3][0], 'landing-stone', 0.75);   // three bounces
    sfx(T.first + 0.1, 'debris-fall', 0.16);                                                 // it rolls to a stop
    const step = n => { const i = C5G_FIVE.findIndex(G => G.id === n); return T.go5[i] + (1245 - 1064) / C5G_FIVE[i].v; };   // the step down off the dais
    sfx(step('poseidon'), 'footstep-stone', 0.5); sfx(step('hera'), 'footstep-stone-b', 0.5); sfx(step('demeter'), 'footstep-stone', 0.45);
    const arr = n => { const i = C5G_FIVE.findIndex(G => G.id === n); return T.go5[i] + (1245 - C5G_FIVE[i].x) / C5G_FIVE[i].v; };
    EV.push({ t: +(arr('poseidon') - 0.02).toFixed(3), name: 'gasp-breath', gain: 0.9, len: 1.0 });   // Poseidon's first breath of air (his face, O)
    sfx(T.app[C5G_ORDER[4]] + 0.08, 'gasp-female-surprised', 0.8);                         // Hestia gasps in the light (her face, O)
    sfx(T.hug0 + 0.06, 'robes-rustle', 0.9);                                                 // Hera and Demeter embrace
  },
  get amb() { const T = c5g_T(); return [
    { name: 'campfire-crackles', gain: 0.16, t0: T.t0, t1: T.v_whisper }, { name: 'wind-hills', gain: 0.22, t0: T.t0, t1: T.v_whisper }, { name: 'birds-singing', gain: 0.14, t0: T.t0, t1: T.v_whisper },
    { name: 'stone-hall', gain: 0.3, t0: T.v_whisper, t1: T.v_son }, { name: 'fire-crackle', gain: 0.12, t0: T.v_whisper, t1: T.v_son },
    { name: 'campfire-crackles', gain: 0.12, t0: T.v_son, t1: T.v_heave }, { name: 'wind-hills', gain: 0.12, t0: T.v_son, t1: T.v_heave },
    { name: 'stone-hall', gain: 0.3, t0: T.v_heave, t1: T.t1 }, { name: 'fire-crackle', gain: 0.1, t0: T.v_heave, t1: T.t1 }, { name: 'wind-blowing', gain: 0.08, t0: T.v_heave, t1: T.t1 }]; },
});
