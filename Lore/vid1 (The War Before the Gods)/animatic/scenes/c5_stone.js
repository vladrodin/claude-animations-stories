// c5_stone (othrys_hall, night), script v2.1: "Kronos was still waiting for a newborn. Instead, he was handed a great stone, wrapped in
// baby clothes. He grabbed it and swallowed it, just as he had the others. He never knew that the stone had taken his son's place, and
// that the boy was safe and sound. And that son would soon drive him from his throne. The king of the gods had eaten a rock."
// Round 2 (27 Nov), rebuilt on v2.1 with the pilot's approach (c4_first): every story word changes a face, every action gets a
// reaction, the hall is alive (torches guttering, smoke, moths, stars wheeling in the window, the curtain, the sickle glinting).
// Staging (CONTINUITY + coordinator notes): Rhea back from Crete, belly flat, empty-handed, standing before the dais (960, facing
// the throne), hands folded; Kronos on the throne (1300, s 0.65, dark crown), forearms on the armrests. Views:
//   waiting (wide): he drums his fingers, three taps on "still waiting"; his eyes go to her flat belly on "newborn"; on "Instead," his
//     head turns left (a draft leans the torch flame); she holds his eye, one small nod; Gaia's face faint in the floor, eyes on him.
//   handed (medium on him, Rhea out of frame left): two shadowed hands come in from the left frame edge (no face: LORE) holding out a
//     swaddled bundle that looks exactly like the c4 babies (cloth, folds, little hood) but with no face; he rises, steps onto the
//     dais's front and leans to reach; the bundle sags in the hands on "great". + beat inside (insert): his big hand takes it from
//     under, the hands slip away left, the cloth turns see-through and shows a grey stone the size of a baby, it closes again; he
//     weighs it in his palm (it dips: heavy); on "He grabbed it" his fingers clench and he lifts it to his chest.
//   gulp (the back wall): only shadows in an arched patch of torchlight (LORE): his, the bundle raised to his mouth, head back on
//     "swallowed", the light gutters and it is gone, one gulp down his throat; on "just as he had" his head comes down to her shadow
//     (suspicious); a thud inside him on "others"; he turns and walks out of the light, she never moves. + beat rhea_face: down to her
//     face, a slow push; she does not blink, her eyes follow him, her folded fingers tighten on "He never knew", her brow sets.
//   cave_cut (Crete): Zeus asleep on the straw (c5c_baby), the fire low, a moth at the mouth, Gaia's face in the rock above him; his
//     tiny fist stretches on "the boy" (a coo), her eyes close on "safe and sound".
//   throne_shadow (medium): the empty throne in torchlight (he stands by the far torch, off frame right); a tall young man's shadow
//     slides across it and is gone; Kronos walks back in from the right on "drive him", her chin lifts and her eyes follow him.
//   belly (close): he sits back down on "king", chin up; pats his stomach on "eaten" and "rock" (a hollow knock); one deadpan blink.
// Layout (as c4_first): 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c5s_t = null;
function c5s_T() {
  if (c5s_t) return c5s_t;
  const sh = TL.shots.find(s => s.id === 'c5_stone'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, kronos: w('Kronos was still'), still: w('still waiting'), waiting: w('waiting for'), newborn: w('newborn'), instead: w('Instead'),
    handed: w('handed'), great: w('great stone'), wrapped: w('wrapped'), baby: w('baby clothes'), clothes: w('clothes'), grabbed: w('grabbed'), sw: w('swallowed'),
    just: w('just as'), others: w('others'), never: w('He never knew'), knew: w('knew'), stone2: w('stone had'), boy: w('boy'), safe: w('safe and'),
    soon: w('soon'), drive: w('drive him'), king: w('king'), gods: w('gods had'), eaten: w('eaten'), rock: w('rock') };
  for (const n of ['waiting', 'handed', 'gulp', 'cave_cut', 'throne_shadow', 'belly']) T['v_' + n] = view(n).t;
  T.b_inside = view('handed').beats.find(b => b.v === 'inside').t; T.b_rface = view('gulp').beats.find(b => b.v === 'rhea_face').t;
  // waiting: the sickle glints; his eyes narrow on "Kronos"; three taps on "still waiting"; her nod; his eyes on her belly; "Instead,"
  T.glint = T.t0 + 0.5; T.narrow = T.kronos + 0.16; T.tap = [T.still + 0.08, T.still + 0.4, T.still + 0.72];   // (0.32 s apart: the mixer keeps one copy of a sound per 0.3 s) T.nod = T.waiting + 0.5;
  T.belly0 = T.newborn + 0.12; T.look = T.instead + 0.12; T.draft = T.instead + 0.06;
  // handed: the hands come in, he rises, one step, leans and reaches; the bundle sags on "great"
  T.hIn0 = T.v_handed + 0.06; T.hIn1 = T.hIn0 + 0.45; T.rise = T.handed + 0.14; T.step0 = T.rise + 0.3; T.step1 = T.step0 + 0.34;
  T.sag = T.great + 0.1; T.reach0 = T.step0 + 0.1; T.reach1 = T.wrapped + 0.12;
  // inside: his hand takes it, the bearer's hands slip away, the stone shows through the cloth, the weigh, out to him, the grab and lift
  T.take = T.wrapped + 0.14; T.hOut0 = T.take + 0.06; T.hOut1 = T.hOut0 + 0.3;   // the bearer's hands are gone before the stone shows
  T.see0 = T.take + 0.2; T.see1 = T.see0 + 0.22; T.see2 = T.clothes + 0.3; T.see3 = T.see2 + 0.22; T.weigh = T.baby + 0.1;
  T.grab = T.grabbed + 0.1; T.lift0 = T.grab + 0.08; T.lift1 = T.v_gulp + 0.02;
  // gulp (the wall): head back, the light gutters, gone, one gulp, the glance at her, the thud inside, he walks off right
  T.head = T.sw + 0.16; T.gut = T.head + 0.12; T.gone = T.gut + 0.06; T.gul0 = T.head + 0.36; T.gul1 = T.gul0 + 0.28;
  T.glance = T.just + 0.1; T.thud = T.others + 0.14; T.off0 = T.others + 0.4;
  // rhea_face: her fingers tighten on "knew", her brow sets on "stone"
  T.fing = T.knew + 0.1; T.steel = T.stone2 + 0.1;
  // cave_cut: the place tag; the fist on "boy"; Gaia's eyes close on "safe and sound"
  T.card0 = T.v_cave_cut + 0.2; T.card1 = T.card0 + 2.3; T.fist = T.boy + 0.1; T.gEyes = T.safe + 0.12;
  // throne_shadow: the young man's shadow across the empty throne; Kronos walks back in on "drive him"; her chin lifts
  T.ys0 = T.v_throne_shadow + 0.14; T.ys1 = T.soon + 0.12; T.chin = T.drive + 0.1;
  // belly: he sits on "king", chin up on "gods", pats on "eaten" and "rock", one deadpan blink
  T.sit0 = T.king + 0.06; T.sit1 = T.sit0 + 0.3; T.back = T.gods + 0.1; T.pat1 = T.eaten + 0.12; T.pat2 = T.rock + 0.12; T.patIn = T.pat1 - 0.34;
  T.blink = T.rock + 0.34;
  // he walks back from the far torch at a king's pace (280 px/s) and reaches the throne just as he sits: in frame from about "him"
  T.kIn1 = T.sit0 - 0.02; T.kIn0 = T.kIn1 - (C5S_K.sideX - C5S_K.seatX) / 280;
  return (c5s_t = T);
}

// ---------- 2. the world ----------
const C5S_R = { x: 960, y: GROUND, s: 0.62 };                                         // Rhea standing before the dais, facing the throne
const C5S_K = { s: 0.65, seatX: THRONE.x, seatY: GROUND - THRONE.step, standX: 1250, sideX: 1790 };   // Kronos: throne / the take spot / by the far torch
const C5S_BS = 0.7, C5S_B0 = [1160, 688];                                              // the bundle (a newborn's size, as c4's) and where it is handed over
const C5S_HAND0 = [C5S_B0[0] + 12, C5S_B0[1] + 20], C5S_HANDC = [1192, 690], C5S_HANDM = [1206, 642];   // his palm under it (at elbow height) / at his chest / at his mouth
const C5S_GF = { x: 680, y: 934, s: 0.62 };                                            // Gaia's face, faint in the floor
const C5S_SH = { y: 494, rx: 980, rs: 0.6, kx: 1135, ks: 0.74 };                      // the wall shadows (baseline, Rhea's x and size, his; hers clear of the torch)
const C5S_RSKIN = '#e0b48c', C5S_KSKIN = '#c9a27e', C5S_KROBE = '#4a5060', C5S_SLEEVE = '#2a2630', C5S_HAND = '#4e4246';
const C5S_ZB = { x: CAVE_BED.x + 20, y: CAVE_BED.top - 14, s: 0.62 }, C5S_ZHAIR = '#7a4a22';   // Zeus on the straw (head to the right, as c5_crete)
const c5s_rot = (lx, ly, a) => [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a)];
const c5s_rotP = (p, cx, cy, a) => [cx + (p[0] - cx) * Math.cos(a) - (p[1] - cy) * Math.sin(a), cy + (p[0] - cx) * Math.sin(a) + (p[1] - cy) * Math.cos(a)];
const c5s_mix = (a, b, u) => { a = poseOf(a); b = poseOf(b); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty); drop = the pose's drop (sit 40 s)
function c5s_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// bow the upper body forward about the hips: draws the figure twice, legs still, torso rotated (c4_more's)
function c5s_bow(draw, x, y, s, ang, f, robe) {
  const px = x, py = y - 182 * s;
  X.save(); X.beginPath(); X.rect(x - 400 * s, py - 2, 800 * s, 1000); X.clip(); draw(); X.restore();
  if (ang > 0.02) { circ(px, py, 62 * s); X.fillStyle = robe; X.fill(); }
  X.save(); X.translate(px, py); X.rotate(ang * f); X.translate(-px, -py); X.beginPath(); X.rect(x - 500 * s, py - 1200, 1000 * s, 1200 + 2); X.clip(); const g = draw(); X.restore();
  const a = ang * f; return { ...g, head: c5s_rotP(g.head, px, py, a), hands: g.hands.map(h => c5s_rotP(h, px, py, a)), mouth: c5s_rotP(g.mouth, px, py, a), bowA: a };
}

// the bundle: from outside exactly the c4 swaddled babies (c4m_baby / c4f_baby: cream cloth, outline, three folds, the little hood)
// but no face and no hand: the hood is turned so a fold of cloth curls over where the face would be. o.see 0..1: a cutaway, the cloth
// turns see-through and the grey stone inside shows (the size of a baby); o.dim darkens it
function c5s_stoneShape() { P([[-52, -4], [-47, -17], [-30, -24], [-6, -25], [14, -23], [30, -25], [46, -24], [58, -14], [63, 0], [57, 14], [42, 21], [22, 23], [0, 25], [-22, 23], [-41, 18], [-51, 9]]); }
function c5s_bundle(t, x, y, s, a, o = {}) {
  const see = o.see || 0, dim = o.dim || 0, tone = c => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c), ol = tone('#8a7a60');
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  if (see > 0) { X.save(); X.globalAlpha = see;                                                  // the stone inside, lit through the cloth
    const g = X.createRadialGradient(6, 0, 8, 6, 0, 96); g.addColorStop(0, 'rgba(255,232,180,.55)'); g.addColorStop(1, 'rgba(255,232,180,0)'); X.fillStyle = g; ell(6, 0, 96, 62); X.fill();
    c5s_stoneShape(); X.fillStyle = '#9c9a94'; X.fill(); X.lineWidth = 4.5; X.strokeStyle = '#3a3a38'; X.stroke();
    ell(-14, -10, 22, 7, -0.15); X.fillStyle = 'rgba(255,255,255,.28)'; X.fill();               // a dull shine on its top
    X.lineWidth = 3; X.strokeStyle = '#4a4a46'; X.beginPath(); X.moveTo(-20, -20); X.lineTo(-10, -6); X.lineTo(-16, 10); X.moveTo(26, -20); X.lineTo(34, -4); X.lineTo(30, 8); X.moveTo(46, 6); X.lineTo(54, 14); X.stroke();   // cracks
    for (const [px, py, r] of [[6, 10, 4], [-34, 4, 3.5], [40, -8, 3], [-4, -14, 2.5], [18, 16, 2.5]]) { circ(px, py, r); X.fillStyle = '#6a6a66'; X.fill(); }   // speckles
    X.restore(); }
  X.save(); X.globalAlpha = 1 - 0.84 * see;
  ell(-6, 0, 52, 27); X.fillStyle = tone('#f3ead8'); X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = dim > 0 ? ol : 'rgba(138,122,96,.8)';                       // the wrap's folds (as c4's)
  for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = tone('#efe4cc'); X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();   // the hood
  X.save(); circ(44, -3, 26); X.clip(); ell(66, -1, 12, 24); X.fillStyle = tone('#d9c8a6'); X.fill(); X.restore();   // the hood turned away: its opening's shadow at the far edge, no face
  X.lineWidth = 3; X.strokeStyle = dim > 0 ? ol : 'rgba(138,122,96,.85)';
  X.beginPath(); X.moveTo(32, -21); X.quadraticCurveTo(43, -4, 33, 16); X.stroke();                 // one fold down the back of the hood
  X.restore();
  if (see > 0) { X.save(); X.globalAlpha = 0.6 * see; X.lineWidth = 3; X.strokeStyle = '#fff6e0'; ell(-6, 0, 54, 29); X.stroke(); circ(44, -3, 28); X.stroke(); X.restore(); }   // the cloth's edge, a pale rim
  X.restore();
}
function c5s_see(t) { const T = c5s_T(); return ease((t - T.see0) / (T.see1 - T.see0)) * (1 - ease((t - T.see2) / (T.see3 - T.see2))); }

// Zeus on the straw (Crete): c5_crete's c5c_baby when it is loaded, else this copy of it (same drawing, prefixed)
function c5s_babyGeo(x, y, s, a) { const p = (lx, ly) => { const [rx, ry] = c5s_rot(lx * s, ly * s, a); return [x + rx, y + ry]; };
  return { head: p(44, -3), hand: p(10, -25), feet: p(-50, 0), chest: p(14, -8), mid: [x, y], R: 18 * s }; }
function c5s_tinyHand(t, g, s, o) {
  const tt = twos(t); let [px, py] = g.hand; if (o.hand === 'wave') { px += Math.sin(tt * 7) * 3 * s; py += Math.cos(tt * 5) * 2 * s; }
  if (o.reachTo && (o.reach || 0) > 0) { const dx = o.reachTo[0] - px, dy = o.reachTo[1] - py, d = Math.hypot(dx, dy) || 1, L = Math.min(d * o.reach, 26 * s), qx = px + dx / d * L, qy = py + dy / d * L; line(px, py, qx, qy, 11 * s, '#b8a888'); line(px, py, qx, qy, 8 * s, '#f3ead8'); px = qx; py = qy; }
  const hr = 6.5 * s; X.fillStyle = '#f2c9a6'; X.strokeStyle = '#b08866'; X.lineWidth = 2.4 * s;
  if (o.hand !== 'fist') for (let i = 0; i < 4; i++) { const an = -2.3 + i * 0.5; ell(px + Math.cos(an) * hr * 1.15, py + Math.sin(an) * hr * 1.15, 2.4 * s, 3.6 * s, an + Math.PI / 2); X.fill(); X.stroke(); }
  circ(px, py, hr); X.fill(); X.stroke();
  if (o.hand === 'fist') for (let i = 0; i < 3; i++) line(px - hr * 0.5 + i * hr * 0.5, py - hr * 0.3, px - hr * 0.5 + i * hr * 0.5, py + hr * 0.4, 1.6 * s, '#b08866');
  return [px, py];
}
function c5s_baby(t, x, y, s, a, o = {}) {
  const tt = twos(t), g = c5s_babyGeo(x, y, s, a), ol = '#8a7a60';
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  ell(-6, 0, 52, 27); X.fillStyle = '#f3ead8'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = 'rgba(138,122,96,.8)'; for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = '#efe4cc'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.restore();
  const [hx, hy] = g.head, R = g.R;
  circ(hx, hy, R); X.fillStyle = '#f2c9a6'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#b08866'; X.stroke();
  X.save(); circ(hx, hy, R); X.clip(); X.fillStyle = C5S_ZHAIR; ell(hx - 2 * s, hy - R * 0.95, R * 0.7, R * 0.32); X.fill(); X.restore();
  for (const k of [-1, 1]) { circ(hx + k * 10 * s, hy + 6 * s, 4.2 * s); X.fillStyle = 'rgba(236,128,120,.45)'; X.fill(); }
  const ey = hy - 1 * s;
  for (const k of [-1, 1]) { const ex = hx + k * 6.5 * s;
    if (o.eyes === 'squeeze') line(ex - 3.5 * s, ey - 1.5 * s, ex + 3.5 * s, ey + 1 * s * k, 2.6 * s, DARK);
    else if (o.eyes === 'sleep') { X.beginPath(); X.arc(ex, ey - 1.2 * s, 3.4 * s, 0.25, Math.PI - 0.25); X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.stroke(); }
    else { circ(ex, ey, 2.6 * s); X.fillStyle = DARK; X.fill(); } }
  const my = hy + 8 * s;
  if (o.mouth === 'coo') { ell(hx, my, 2.6 * s, 3 * s); X.fillStyle = '#9a3a3a'; X.fill(); }
  else { X.beginPath(); X.arc(hx, my - 2 * s, 3 * s, 0.4, Math.PI - 0.4); X.lineWidth = 2.2 * s; X.strokeStyle = '#8a4a3a'; X.stroke(); }
  const handAt = o.hand === 'none' ? g.hand : c5s_tinyHand(t, g, s, o);
  return { ...g, handAt };
}

// the window at night (c4_more's clear night: a low moon and bright stars turning slowly round a point), the red curtain, moths
function c5s_sky(t) {
  const tt = twos(t), a0 = 0.03 * (t - 470);
  for (let i = 0; i < 18; i++) { const r = 80 + 240 * rnd(i * 4.1), a = a0 + i * 2.4 + rnd(i) * 2, x = 420 + Math.cos(a) * r, y = 420 + Math.sin(a) * r * 0.9;
    circ(x, y, 2.2 + 1.8 * rnd(i * 7)); X.fillStyle = `rgba(255,250,232,${0.55 + 0.45 * Math.abs(Math.sin(tt * 1.3 + i))})`; X.fill(); }
  const g = X.createRadialGradient(560, 540, 20, 560, 540, 120); g.addColorStop(0, 'rgba(240,236,210,.5)'); g.addColorStop(1, 'rgba(240,236,210,0)'); X.fillStyle = g; X.fillRect(430, 410, 260, 260);
  circ(560, 540, 30); X.fillStyle = '#f2ecd2'; X.fill(); circ(550, 532, 7); X.fillStyle = 'rgba(196,192,168,.55)'; X.fill(); circ(569, 550, 5); X.fill(); circ(562, 528, 3.5); X.fill();
}
function c5s_curtain(t, dk) {
  const tt = twos(t), sw = Math.sin(tt * 1.6) * 8 + (0.35 + 0.25 * Math.sin(tt * 0.7 + 1)) * 40, lift = 6 + 6 * Math.sin(tt * 1.1);
  const col = mixC('#8a3a34', '#1e1016', dk), dkc = mixC('#5a2420', '#100a0e', dk);
  line(600, 132, 712, 132, 8, mixC('#3a3036', '#0e0c12', dk));
  P([[620, 136], [700, 136], [702 + sw * 0.35, 380], [700 + sw * 0.8, 560], [690 + sw, 690 - lift], [652 + sw * 0.9, 698 - lift], [628 + sw * 0.5, 600], [622 + sw * 0.2, 380]]);
  X.fillStyle = col; X.fill(); X.lineWidth = 4; X.strokeStyle = dkc; X.stroke();
  X.strokeStyle = dkc; X.lineWidth = 3; for (const k of [0.3, 0.6]) { X.beginPath(); X.moveTo(620 + 80 * k, 140); X.quadraticCurveTo(622 + 80 * k + sw * 0.4, 420, 630 + 60 * k + sw * 0.9, 690 - lift); X.stroke(); }
}
function c5s_moths(t, x, y, n, seed, dk) {                         // small pale moths darting round a flame (x, y = the torch's top)
  const tt = twos(t), a0 = 0.85 * (1 - 0.35 * dk);
  for (let i = 0; i < n; i++) { const a = tt * (2.1 + 0.8 * rnd(seed + i)) + i * 2.3, r = 26 + 22 * rnd(seed * 3 + i), mx = x + Math.cos(a) * r, my = y - 44 + Math.sin(a * 1.3) * r * 0.6, fl = Math.abs(Math.sin(tt * 31 + i * 2)), d = Math.cos(a) > 0 ? 1 : -1;
    X.fillStyle = `rgba(246,226,180,${a0})`;
    P([[mx, my], [mx - d * 3, my - 3.5 - 3 * fl], [mx - d * 7, my - 1]]); X.fill(); P([[mx, my], [mx - d * 3, my + 3.5 + 3 * fl], [mx - d * 7, my + 1]]); X.fill();
    line(mx - d * 5, my, mx + d * 2, my, 1.8, '#5a4a32'); }
}
// a torch's state: lean (+ right: the draft on "Instead"; Kronos walking past), gut 0..1 (burning low; the gutter on the swallow)
function c5s_torchState(t, k, x) {
  const T = c5s_T(); let lean = (k.moving || 0) * Math.exp(-Math.abs(k.x - x) / 300) * 0.8, gut = 0.2;
  if (x === 900) { lean += 0.75 * Math.sin(Math.PI * clamp((t - T.draft) / 0.8)); gut = Math.max(gut, 1 - c5s_light(t)); }
  return { lean, gut: clamp(gut) };
}
function c5s_torchFx(t, x, y, st) {                                // (c4_first's) the flame leans; guttering: smoke swallows it, the glow dims
  const tt = twos(t), fl = 1 + 0.15 * Math.sin(tt * 13 + 1) + 0.1 * Math.sin(tt * 7.3 + 1);
  if (Math.abs(st.lean) > 0.04) { const l = st.lean;
    P([[x - 16, y], [x - 8 + l * 26, y - 36 * fl], [x + l * 54, y - 60 * fl], [x + 12 + l * 26, y - 32 * fl], [x + 16, y]]); X.fillStyle = '#ffb84a'; X.fill();
    P([[x - 7, y], [x + l * 26, y - 32 * fl], [x + 7, y]]); X.fillStyle = '#fff0b0'; X.fill(); }
  if (st.gut > 0) {
    const g = X.createRadialGradient(x, y - 20, 10, x, y - 20, 240); g.addColorStop(0, `rgba(16,14,20,${0.55 * st.gut})`); g.addColorStop(1, 'rgba(16,14,20,0)'); X.fillStyle = g; X.fillRect(x - 250, y - 270, 500, 500);
    const cov = clamp((st.gut - 0.45) / 0.4); if (cov > 0) for (let i = 0; i < 3; i++) { ell(x + (i - 1) * 9 + Math.sin(tt * 5 + i * 2) * 3, y - 20 - i * 12, 15 + 4 * i, 16 + 3 * i); X.fillStyle = `rgba(56,52,60,${0.5 * cov})`; X.fill(); }
    for (let i = 0; i < 3; i++) { const u = (tt * 0.5 + i / 3) % 1; ell(x + Math.sin(u * 6 + i) * 10, y - 60 - u * 120, 14 + u * 22, 10 + u * 12); X.fillStyle = `rgba(70,66,74,${0.5 * st.gut * (1 - u)})`; X.fill(); }
    if (cov > 0) { const f2 = lerp(1, 0.35, st.gut) * (0.75 + 0.25 * Math.abs(Math.sin(tt * 9))); P([[x - 9 * f2 - 3, y], [x + (st.lean || 0) * 20, y - 46 * f2], [x + 9 * f2 + 3, y]]); X.fillStyle = '#ff9a3a'; X.fill();
      P([[x - 4, y], [x, y - 22 * f2], [x + 4, y]]); X.fillStyle = '#ffe6a0'; X.fill(); }
  }
}
function c5s_flicker(t, x, y, r, a, col = '255,190,110') { const tt = twos(t), f = a * (0.75 + 0.25 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1));
  const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${f})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// ---------- the people as functions of t ----------
// Kronos: { x, y, s, pose, flip, walk, moving, foreL/foreR (forearm on that armrest), fingersL/R, liftL (a tap), L, R, bow, face...,
//   hold (the bundle on his palm: a, see, close), palmOpen (his open hand reaching) }
function c5s_k(t) {
  const T = c5s_T(), K = C5S_K, s = K.s, sit = K.seatY;
  const restHand = side => c5s_arm(K.seatX, sit, s, side, OTH_ARM_REST(side)[0] - side * 6, OTH_ARM_REST(side)[1] + 14, 40 * s);   // a free arm, hand on the armrest
  const base = { x: K.seatX, y: sit, s, flip: true, pose: 'sit', walk: 0, moving: 0, foreL: true, foreR: true, fingersL: 'still', fingersR: 'still', liftL: 0, L: 'rest', R: 'rest',
    bow: 0, look: -0.6, lookUp: -0.25, tilt: 0.02, brow: 1.05, mouth: 'flat', eyes: 'half', blink: undefined, hold: null, palmOpen: 0 };
  if (t < T.rise) {                                                                     // waiting on the throne
    const nar = ease((t - T.narrow) / 0.3), drop = ease((t - T.belly0) / 0.18), turn = ease((t - T.look) / 0.22), tt = twos(t);
    let lift = 0; for (const tp of T.tap) { const d = tt - tp; if (d > -0.17 && d < 0) lift = Math.max(lift, d > -0.09 ? 1 : (d + 0.17) / 0.08); }   // the hand rises, then comes down on the tap
    return { ...base, fingersL: t > T.look ? 'grip' : t > T.tap[0] - 0.2 && t < T.tap[2] + 0.12 ? 'still' : 'drum', fingersR: t > T.look ? 'grip' : 'still', liftL: 0.75 * lift,
      look: lerp(-0.6, -1.2, turn), lookUp: lerp(lerp(-0.25, -0.95, drop), 0.05, turn), tilt: lerp(0.02 - 0.07 * nar + 0.1 * drop, -0.02, turn), bow: 0.06 * turn,
      brow: lerp(1.05, 1.35, nar) + 0.2 * drop * (1 - turn), eyes: turn > 0.5 ? 'open' : 'half' };
  }
  if (t < T.step0) { const u = ease((t - T.rise) / 0.28);                               // he pushes up off the armrests
    return { ...base, y: sit - 6 * Math.sin(u * Math.PI), pose: u < 0.5 ? 'sit' : 'stand', foreL: false, foreR: false, L: c5s_mix(restHand(-1), POSE.rest, u), R: c5s_mix(restHand(1), POSE.rest, u),
      look: -1.1, lookUp: -0.35, tilt: 0.06, brow: 1.2, eyes: 'open' }; }
  if (t < T.off0) {                                                                     // standing at the front of the dais
    const su = clamp((t - T.step0) / (T.step1 - T.step0)), x = lerp(K.seatX, K.standX, ease(su)), y = sit;
    const reach = ease((t - T.reach0) / (T.reach1 - T.reach0)), lift = ease((t - T.lift0) / (T.lift1 - T.lift0)), toM = ease((t - T.head + 0.12) / 0.2);
    const lean = ease((t - T.reach0) / 0.4) * (1 - ease((t - T.grab) / 0.35)), bow = 0.15 * lean;
    const dw = t - T.weigh, dip = dw < 0 ? 0 : dw < 0.1 ? easeOut(dw / 0.1) : 1 - ease((dw - 0.1) / 0.34);   // the weigh: it drops into his palm (heavy) and he lifts it back
    // his near arm is drawn by this scene (c5s_drawK) from the step to the swallow, so the forearm shows under the bundle: the hand goes
    // from hanging at his side to under the bundle, dips on the weigh, up to his chest on "grabbed", to his mouth on "swallowed"
    const rp = poseOf('rest'), L0 = 150 * s, restH = [x - 58 * s - rp[0] * L0, y - 278 * s + rp[1] * L0];
    let H = c5s_mix(c5s_mix(C5S_HAND0, C5S_HANDC, lift), C5S_HANDM, toM); H = c5s_mix(restH, [H[0], H[1] + 9 * dip], reach);
    const own = t >= T.step1 && t < T.gone;
    let L = own ? OTH_TUCK : 'rest';
    const down = ease((t - T.gone - 0.05) / 0.3), belly = ease((t - T.thud + 0.04) / 0.16);
    if (t >= T.gone) L = c5s_mix(c5s_arm(x, y, s, -1, ...C5S_HANDM), POSE.rest, down);
    if (t > T.thud - 0.04) L = c5s_mix(L, c5s_arm(x, y, s, -1, x - 30, y - 100), belly);   // his hand to his stomach at the thud
    const headBack = easeOut((t - T.head) / 0.16) * (1 - ease((t - T.gul1) / 0.25)), glance = ease((t - T.glance) / 0.25);
    const jolt = t > T.thud && t < T.thud + 0.26 ? Math.sin((t - T.thud) / 0.26 * Math.PI) * 4 : 0;
    const hold = t >= T.take && t < T.gone ? { a: lerp(0, -0.25, lift), see: c5s_see(t), close: ease((t - T.take) / 0.15) } : null;
    return { ...base, x, y: y + jolt, pose: 'stand', walk: su > 0 && su < 1 ? 3 : 0, moving: su > 0 && su < 1 ? -1 : 0, foreL: false, foreR: false, L, R: 'rest', bow,
      look: -0.9, lookUp: t < T.grab ? lerp(-0.4, -0.75, reach) : lerp(-0.75, -0.3, lift) + 0.3 * headBack - 0.3 * glance, tilt: 0.12 * reach * (1 - lift) - 0.62 * headBack + 0.15 * glance,
      brow: t < T.grab ? 1.25 : lerp(1.4, 1.55, glance), mouth: 'flat', eyes: 'half', blink: t > T.glance ? false : undefined, hold, palmOpen: t < T.take ? reach : 0, arm: own ? H : null };
  }
  if (t < T.kIn0) {                                                                     // he turns away and walks off right, to the far torch
    const d = t - T.off0, x = Math.min(K.sideX, K.standX + 200 * Math.max(0, d - 0.12)), walking = d > 0.12 && x < K.sideX - 0.5;
    const y = x < 1500 ? sit : x > 1560 ? GROUND : lerp(sit, GROUND, ease((x - 1500) / 60));
    return { ...base, x, y, pose: 'stand', flip: d < 0.1, walk: walking ? 3.2 : 0, moving: walking ? 1 : 0, foreL: false, foreR: false, L: 'rest', R: 'rest',
      look: 0.4, lookUp: 0, tilt: 0, brow: -1.0, eyes: 'half' };                            // (facing right: a negative brow is the frown)
  }
  if (t < T.sit0) {                                                                     // back from the right to his throne
    const u = clamp((t - T.kIn0) / (T.kIn1 - T.kIn0)), x = lerp(K.sideX, K.seatX, u), walking = u < 1;
    const y = x > 1560 ? GROUND : x < 1500 ? sit : lerp(sit, GROUND, ease((x - 1500) / 60));
    return { ...base, x, y, pose: 'stand', flip: true, walk: walking ? 3.2 : 0, moving: walking ? -1 : 0, foreL: false, foreR: false, L: 'rest', R: 'rest',
      look: -0.5, lookUp: 0.05, tilt: -0.05, brow: 0.9, eyes: 'half' };
  }
  // he sits back down, chin up; the near hand leaves the armrest to pat his stomach on "eaten" and on "rock", and rests there
  const su = ease((t - T.sit0) / 0.3), settle = t > T.sit1 ? 5 * Math.exp(-12 * (t - T.sit1)) * Math.sin(18 * (t - T.sit1)) : 0, back = ease((t - T.back) / 0.35);
  const face = { look: -0.4, lookUp: 0, tilt: -0.07 * back, brow: 0.6, eyes: t > T.blink && t < T.blink + 0.14 ? 'closed' : 'half', blink: false };
  if (t < T.sit1) return { ...base, ...face, y: sit - 5 * Math.sin(su * Math.PI), pose: su < 0.5 ? 'stand' : 'sit', foreL: false, foreR: false,
    L: c5s_mix('rest', restHand(-1), su), R: c5s_mix('rest', restHand(1), su) };
  if (t < T.patIn) return { ...base, ...face, y: sit + settle };
  const ON = [1292, 738], UP = [1280, 706], RST = [OTH_ARM_REST(-1)[0] + 6, OTH_ARM_REST(-1)[1] + 14];
  let H;
  if (t < T.pat1 - 0.12) H = c5s_mix(RST, UP, ease((t - T.patIn) / 0.2));
  else if (t < T.pat1) H = c5s_mix(UP, ON, easeIn((t - T.pat1 + 0.12) / 0.12));
  else if (t < T.pat2 - 0.12) H = c5s_mix(ON, UP, ease((t - T.pat1) / 0.14));
  else if (t < T.pat2) H = c5s_mix(UP, ON, easeIn((t - T.pat2 + 0.12) / 0.12));
  else H = ON;
  return { ...base, ...face, y: sit + settle, foreL: false, L: OTH_TUCK, arm: H, elbow: 'out', patting: true };   // (this scene draws the patting arm)
}
// Rhea: stands before the dais, facing him, hands folded at her waist; her eyes stay on him wherever he goes (never on the bundle)
function c5s_r(t) {
  const T = c5s_T(), R0 = C5S_R, s = R0.s, k = c5s_k(t);
  const sq = ease((t - T.fing) / 0.18) * (1 - ease((t - T.v_cave_cut - 2) / 1.2));     // her folded fingers squeeze (and later ease)
  const hL = [R0.x + 6 + 1.5 * sq, 766], hR = [R0.x + 18 - 1.5 * sq, 770];
  const nod = Math.sin(Math.PI * clamp((t - T.nod) / 0.5)), firm = ease((t - T.steel) / 0.4), chin = ease((t - T.chin) / 0.35), hold = ease((t - T.glance - 0.1) / 0.3);
  const belly = ease((t - T.belly0) / 0.2) * (1 - ease((t - T.look) / 0.3));            // he looks at her flat belly: her brow sets, eyes stay on his
  const look = clamp(0.45 + (k.x - 1250) / 900, 0.45, 1), lookUp = k.y < GROUND - 20 ? (k.x > 1400 ? 0.12 : 0.22) : 0.05;
  return { x: R0.x, y: R0.y, s, flip: false, pose: 'stand', L: c5s_arm(R0.x, R0.y, s, -1, ...hL), R: c5s_arm(R0.x, R0.y, s, 1, ...hR), look, lookUp,
    tilt: 0.13 * nod - 0.04 * hold - 0.06 * chin, eyes: 'open', brow: -0.35 - 0.2 * belly - 0.3 * firm, mouth: 'flat',
    blink: t > T.b_rface - 0.3 && t < T.v_cave_cut + 0.05 ? false : undefined, sq };
}
// how bright the torchlight on the wall is: it gutters as his head goes back, the bundle is gone in the dip, then it comes back
function c5s_light(t) { const T = c5s_T(), d = t - T.gut; if (d < 0) return 1; if (d < 0.07) return 1 - 0.8 * easeOut(d / 0.07); const bk = T.gone + 0.12; return t < bk ? 0.2 : 0.2 + 0.8 * ease((t - bk) / 0.35); }

// ---------- drawing the people ----------
function c5s_drawK(t, k, dk) {
  const s = k.s, dim = 0.3 * dk;
  const draw = () => KRONOS({ t, x: k.x, y: k.y, s, flip: k.flip, pose: k.pose, crown: 'dark', walk: k.walk, L: k.foreL ? OTH_TUCK : k.L, R: k.foreR ? OTH_TUCK : k.R,
    look: k.look, lookUp: k.lookUp, tilt: k.tilt, brow: k.brow, mouth: k.mouth, eyes: k.eyes, blink: k.blink, dim });
  const g = k.bow > 0.005 ? c5s_bow(draw, k.x, k.y, s, k.bow, k.flip ? -1 : 1, mixHex(C5S_KROBE, '#0b0b14', dim)) : draw();
  const gs = side => k.bow > 0.005 ? { head: [g.hands[side < 0 ? 0 : 1][0] - side * 56 * s, g.hands[side < 0 ? 0 : 1][1] - 84 * s] } : g;   // leaning: the sleeve starts at his (tilted) shoulder
  if (k.foreL) OTH_FOREARM(gs(-1), -1, { t, s, dim, fingers: k.fingersL, lift: k.liftL });
  if (k.foreR) OTH_FOREARM(gs(1), 1, { t, s, dim, fingers: k.fingersR });
  if (k.arm) { g.armHand = k.arm; c5s_ownArm(g, k, dim); }
  return g;
}
// his near arm drawn here (the figure's own is tucked): the shoulder from the (leaning) head, a two-bone arm whose elbow stays low at
// his side (k.elbow 'out': out at his side, for the hand on his stomach), a sleeve as thick as the figure's own; the hand: a plain fist hanging, an open palm-up hand reaching, a broad palm holding
function c5s_ownArm(g, k, dim) {
  const s = k.s, H = k.arm, sh = [g.head[0] - 56 * s, g.head[1] + 84 * s], a = 78 * s, dx = H[0] - sh[0], dy = H[1] - sh[1], d = Math.min(Math.hypot(dx, dy), 2 * a * 0.999);
  const base = Math.atan2(dy, dx), th = Math.acos(clamp(d / (2 * a), -1, 1)), c1 = [sh[0] + Math.cos(base - th) * a, sh[1] + Math.sin(base - th) * a], c2 = [sh[0] + Math.cos(base + th) * a, sh[1] + Math.sin(base + th) * a];
  const el = k.elbow === 'out' ? (c1[0] <= c2[0] ? c1 : c2) : (c1[1] >= c2[1] ? c1 : c2), robe = mixHex(C5S_KROBE, '#0b0b14', dim), ol = shade(robe, 0.6), sk = mixHex(C5S_KSKIN, '#0b0b14', dim);
  line(sh[0], sh[1], el[0], el[1], 32 * s + 4, ol); line(sh[0], sh[1], el[0], el[1], 32 * s, robe);
  line(el[0], el[1], H[0], H[1], 28 * s + 4, ol); line(el[0], el[1], H[0], H[1], 28 * s, robe); circ(el[0], el[1], 14 * s); X.fillStyle = robe; X.fill();
  if (k.patting) c5s_palm(H, [H[0] - 34, H[1] - 3], s, dim, 1);                       // an open palm flat on his stomach, fingers across it
  else if (k.hold) c5s_bigPalm(H, s, dim);
  else if (k.palmOpen > 0.3) c5s_palm(H, el, s, dim, k.palmOpen);
  else { circ(H[0], H[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
}
// an open hand (c4_more's): a broad palm, four spread fingers and a thumb, pointing on along the line from `from` to the hand
function c5s_palm(h, from, s, dim, k = 1) {
  const sk = mixHex(C5S_KSKIN, '#0b0b14', dim), ol = shade(sk, 0.55), a = Math.atan2(h[1] - from[1], h[0] - from[0]), up = Math.sin(a + 1.15) < Math.sin(a - 1.15) ? 1.15 : -1.15;
  const fing = [[-0.52, 0.84], [-0.18, 1], [0.16, 0.95], [0.48, 0.78]].map(([da, l]) => [a + da * k, l]).concat([[a + up * (0.4 + 0.6 * k), 0.72]]);
  const r0 = [h[0] + Math.cos(a) * 6 * s, h[1] + Math.sin(a) * 6 * s];
  for (const pass of [0, 1]) for (const [b, l] of fing) line(r0[0], r0[1], r0[0] + Math.cos(b) * 34 * s * l, r0[1] + Math.sin(b) * 34 * s * l, pass ? 7.5 * s : 12 * s, pass ? sk : ol);
  X.save(); X.translate(h[0], h[1]); X.rotate(a); ell(4 * s, 0, 21 * s, 18 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ol; X.stroke(); X.restore();
  for (const [b, l] of fing) line(r0[0] + Math.cos(b) * 14 * s, r0[1] + Math.sin(b) * 14 * s, r0[0] + Math.cos(b) * 33 * s * l, r0[1] + Math.sin(b) * 33 * s * l, 7.5 * s, sk);
}
// his one big hand under the bundle: a broad palm (before the bundle) and four fingers + a thumb curled up over its cloth (after it)
function c5s_bigPalm(h, s, dim) { const sk = mixHex(C5S_KSKIN, '#0b0b14', dim); ell(h[0] - 3 * s, h[1] + 2 * s, 24 * s, 13 * s, -0.08); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
function c5s_cupFingers(h, s, dim, close) {
  const sk = mixHex(C5S_KSKIN, '#0b0b14', dim), ol = shade(sk, 0.55);
  for (let i = 0; i < 4; i++) { const x0 = h[0] - 22 * s + i * 9 * s, y0 = h[1] - 4 * s, x1 = x0 - (3 + 3 * close) * s, y1 = y0 - (14 + 7 * close) * s;
    line(x0, y0, x1, y1, 11 * s, ol); line(x0, y0, x1, y1, 7.6 * s, sk); }
  line(h[0] + 14 * s, h[1] - 6 * s, h[0] + 8 * s, h[1] - (20 + 6 * close) * s, 12 * s, ol); line(h[0] + 14 * s, h[1] - 6 * s, h[0] + 8 * s, h[1] - (20 + 6 * close) * s, 8.4 * s, sk);   // the thumb up its side
}
// Rhea, with her folded hands: the back hand's fingers laid over the front hand, squeezing tighter (pale knuckles) on "He never knew"
function c5s_drawR(t, r, dk) {
  const dim = 0.25 * dk;
  const g = RHEA({ t, x: r.x, y: r.y, s: r.s, flip: r.flip, pose: r.pose, L: r.L, R: r.R, look: r.look, lookUp: r.lookUp, tilt: r.tilt, eyes: r.eyes, brow: r.brow,
    mouth: r.mouth, blink: r.blink, belly: 0, dim });
  const s = r.s, q = r.sq || 0, sk = mixHex(C5S_RSKIN, '#0b0b14', dim), ol = shade(sk, 0.55), [a, b] = g.hands;
  for (let i = 0; i < 4; i++) { const x0 = a[0] + 2 * s, y0 = a[1] - 8 * s + i * 5 * s, x1 = b[0] + (9 - 4 * q) * s, y1 = b[1] - 7 * s + i * 4.6 * s + 3 * q * s;
    line(x0, y0, x1, y1, 7.6 * s, ol); line(x0, y0, x1, y1, 5.2 * s, sk);
    if (q > 0.2) { circ(x1 - 1 * s, y1 - 0.5 * s, 2 * s); X.fillStyle = `rgba(255,240,226,${0.75 * q})`; X.fill(); } }
  line(b[0] - 4 * s, b[1] - 9 * s, a[0] + 6 * s, a[1] - 13 * s - 2 * q * s, 7.6 * s, ol); line(b[0] - 4 * s, b[1] - 9 * s, a[0] + 6 * s, a[1] - 13 * s - 2 * q * s, 5.2 * s, sk);   // her thumb on top
  return g;
}

// ---------- the bundle changing hands (handed / inside) ----------
// the bearer: two shadowed sleeves come in from the frame's left edge holding the bundle out (no face, no body: LORE), sag under it on
// "great", and slip away left once his hand has it; the bundle's middle while they hold it
function c5s_bearer(t) {
  const T = c5s_T(); if (t < T.hIn0 || t > T.hOut1 + 0.05) return null;
  const inU = easeOut((t - T.hIn0) / (T.hIn1 - T.hIn0)), out = easeIn((t - T.hOut0) / (T.hOut1 - T.hOut0)), B = C5S_B0;
  const sag = 7 * Math.sin(Math.PI * clamp((t - T.sag) / 0.42)), edge = CAM.cx - 960 / CAM.z;
  return { x: lerp(B[0] - 170, B[0], inU) - 180 * out, y: B[1] + 24 * (1 - inU) + sag + 34 * out, edge, out };
}
function c5s_bearerHands(p) { return [[p.x - 4, p.y + 21], [p.x - 40, p.y + 14]]; }       // under its middle, under its foot end
function c5s_bearerArms(p) {                                       // held out level from just off the left edge, the elbows sagging under it
  X.save(); X.lineJoin = 'round';
  c5s_bearerHands(p).forEach((h, i) => {
    const sx = p.edge - 70, sy = h[1] - 24 + i * 8, wx = h[0] - 18, wy = h[1] + 6, ex = lerp(sx, wx, 0.5), ey = Math.max(sy, wy) + 16;
    line(sx, sy, ex, ey, 34, '#141218'); line(sx, sy, ex, ey, 29, C5S_SLEEVE); line(ex, ey, wx, wy, 30, '#141218'); line(ex, ey, wx, wy, 25, C5S_SLEEVE);
    rr(wx - 7, wy - 13, 14, 26, 6); X.fillStyle = '#3a3440'; X.fill();                    // a plain dark cuff
    line(h[0] + 8, h[1] - 2, h[0] + 15, h[1] - 13, 8.4, '#2a2226'); line(h[0] + 8, h[1] - 2, h[0] + 15, h[1] - 13, 5.6, C5S_HAND);   // the thumb up its far side
    ell(h[0], h[1], 16, 9.5, -0.1); X.fillStyle = C5S_HAND; X.fill(); X.lineWidth = 2.6; X.strokeStyle = '#2a2226'; X.stroke();   // the palm, up under it
  });
  X.restore();
}
function c5s_bearerFingers(p) {                                    // curled up over the bundle's near side; straight and open as they let go
  const open = clamp(p.out * 3);
  for (const h of c5s_bearerHands(p)) for (let k = 0; k < 3; k++) { const fx = h[0] - 10 + k * 6.5, fy = h[1] - 4, tx = fx - 2 + 11 * open, ty = fy - 12 + 9 * open - (k === 1 ? 2 : 0);
    line(fx, fy, tx, ty, 7.6, '#2a2226'); line(fx, fy, tx, ty, 5.2, C5S_HAND); }
}
function c5s_handOver(t, k, kg) {
  const T = c5s_T(), dim = 0.15, bear = c5s_bearer(t);
  if (bear) c5s_bearerArms(bear);
  let b = null; const h = kg && kg.armHand ? kg.armHand : null;
  if (k.hold && h) b = { x: h[0] - 12, y: h[1] - 20, a: k.hold.a, see: k.hold.see };
  else if (bear && t < T.take + 0.05) b = { x: bear.x, y: bear.y, a: 0, see: 0 };
  if (b) c5s_bundle(t, b.x, b.y, C5S_BS, b.a, { see: b.see });
  if (bear) c5s_bearerFingers(bear);
  if (k.hold && h) c5s_cupFingers(h, k.s, dim, k.hold.close);
  return b;
}

// ---------- the wall (gulp): an arched patch of torchlight and the two shadows in it ----------
function c5s_patch(g = 0) { X.beginPath(); X.roundRect(860 - g, 96 - g, 372 + 2 * g, 412 + 2 * g, [180 + g, 180 + g, 26, 26]); }
function c5s_throneCut() { const Th = THRONE; X.rect(Th.x - 130, Th.y - 430, 260, 330); X.rect(Th.x - 160, Th.y - Th.seat - 20, 320, Th.seat + 20); X.rect(Th.x - 175, Th.y - Th.seat - 120, 40, 110); X.rect(Th.x + 135, Th.y - Th.seat - 120, 40, 110); }
function c5s_wall(t, k, r) {
  const T = c5s_T(), S = C5S_SH, tt = twos(t), lt = c5s_light(t), ks = S.ks, q = ks / C5S_K.s;
  X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 9000); c5s_throneCut(); X.clip('evenodd');
  const fl = 0.06 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1);
  X.save(); X.filter = 'blur(10px)'; X.globalAlpha = (0.9 + fl) * lt; c5s_patch(); X.fillStyle = '#f2c890'; X.fill();
  X.globalAlpha = 0.3 * lt; c5s_patch(12); X.fill(); X.restore();
  torch(t, 900, 420, 1, 1);                                                              // the torch on the lit wall
  c5s_patch(); X.clip();                                                                  // the shadows exist only in the light
  X.filter = `brightness(0) invert(${lerp(30, 16, lt)}%) sepia(30%) blur(1.6px)`;          // one flat tone; it fades by lightening
  // her shadow: standing, hands folded, still; her chin up a hair as he stares at her
  const rh = RHEA({ t, x: S.rx, y: S.y, s: S.rs, sil: true, hairLong: null, L: r.L, R: r.R, tilt: r.tilt, look: 0.5, blink: false });
  ell(rh.head[0] - rh.R * 0.75, rh.head[1] + rh.R * 0.9, rh.R * 0.42, rh.R * 1.25, 0.15); X.fillStyle = '#000'; X.fill();   // her long hair down her back
  // his shadow: the bundle at his chest (as the last view left it), up to his mouth on "swallowed", head back; gone in the dip of the
  // light; one gulp; his head comes down toward her shadow; the thud; he turns and walks out of the light
  const off = Math.max(0, t - T.off0 - 0.12), kx = S.kx + 200 * q * off, sArm = (side, tx, ty) => c5s_arm(kx, S.y, ks, side, tx, ty);
  const toM = ease((t - T.head + 0.12) / 0.2), down = ease((t - T.gone - 0.05) / 0.3), belly = ease((t - T.thud + 0.04) / 0.16), jolt = (k.y - C5S_K.seatY) * q;
  let L = sArm(-1, ...c5s_mix([kx - 66, S.y - 196], [kx - 50, S.y - 262], toM));
  if (t > T.gone) L = c5s_mix(L, POSE.rest, down);
  if (t > T.thud - 0.04) L = c5s_mix(L, sArm(-1, kx - 24, S.y - 104), belly);
  if (t > T.off0) L = c5s_mix(L, POSE.rest, ease((t - T.off0) / 0.2));
  const gb = 0.17 * ease((t - T.glance) / 0.25) * (1 - ease((t - T.off0) / 0.2));       // "just as he had the others": he leans down toward her shadow
  const kdraw = () => KRONOS({ t, x: kx, y: S.y + jolt, s: ks, flip: k.flip, sil: true, crown: 'dark', walk: k.walk, L, R: 'rest', tilt: k.tilt, blink: false });
  const ksh = gb > 0.005 ? c5s_bow(kdraw, kx, S.y + jolt, ks, gb, k.flip ? -1 : 1, '#000') : kdraw();
  if (t < T.gone) { const h = ksh.hands[0]; c5s_bundle(t, h[0] - 16 * q, h[1] - 22 * q, C5S_BS * q, lerp(-0.25, -0.9, toM)); }   // its outline: a swaddle and a hood
  if (t > T.gul0 && t < T.gul1) { const u = ease((t - T.gul0) / (T.gul1 - T.gul0)), shY = S.y + jolt - 290 * ks;   // one gulp bulging down the front of his throat
    ell(kx - 15 * ks - 3, lerp(shY - 34 * ks, shY + 4 * ks, u), 7, 6); X.fillStyle = '#000'; X.fill(); }
  X.restore();
}
// a see-through shadow with no darker overlaps (its parts would double up at a plain globalAlpha): keep a copy of the canvas, draw
// the shadow solid, then lay the copy back over it at 1 - alpha
let c5s_offC = null;
function c5s_softShadow(alpha, draw) {
  if (alpha <= 0.01) return;
  if (!c5s_offC || c5s_offC.width !== C.width || c5s_offC.height !== C.height) { c5s_offC = document.createElement('canvas'); c5s_offC.width = C.width; c5s_offC.height = C.height; }
  const o = c5s_offC.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, C.width, C.height); o.drawImage(C, 0, 0);
  draw();
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'none'; X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1 - alpha; X.drawImage(c5s_offC, 0, 0); X.restore();
}
// the young man's shadow across the empty throne (throne_shadow): taller than Kronos, no crown; it grows in at the throne's left,
// slides across it and shrinks away at its right; only on the throne and the wall above the dais
function c5s_young(t) {
  const T = c5s_T(), tt = twos(t);
  { const f = 0.42 * (0.8 + 0.2 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1)), g = X.createRadialGradient(1300, 700, 20, 1300, 700, 220);   // the throne in torchlight
    g.addColorStop(0, `rgba(255,196,120,${f})`); g.addColorStop(1, 'rgba(255,196,120,0)'); X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + GROUND - THRONE.step); X.clip(); X.fillStyle = g; X.fillRect(1060, 460, 480, 400); X.restore(); }
  if (t < T.ys0 || t > T.ys1 + 0.42) return;
  const u = clamp((t - T.ys0) / (T.ys1 - T.ys0)), grow = easeOut(clamp((t - T.ys0) / 0.3)), out = 1 - ease((t - T.ys1) / 0.4), s = 0.76 * (0.9 + 0.1 * grow) * (0.92 + 0.08 * out);
  const x = lerp(1120, 1470, ease(u)) + 50 * clamp((t - T.ys1) / 0.4), y = 900;
  c5s_softShadow(0.58 * clamp(grow * 1.4) * out, () => {
    X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + 770); X.clip();          // only on the throne's back and the wall (not on the seat or the floor)
    X.filter = 'brightness(0) invert(7%) sepia(40%) blur(5px)';
    X.translate(x, y); X.scale(1, 1.18); X.translate(-x, -y);                             // thrown tall by the low torchlight
    ZEUS({ t, x, y, s, sil: true, walk: 2.4, blink: false });                          // (arms swinging with the stride)
    X.restore(); });
}

// ---------- the whole hall at time t (every hall view draws this same world) ----------
// o: dark (how dark the hall is), wall (the shadows on the back wall), young (the young man's shadow on the throne)
function c5s_hall(t, o = {}) {
  const T = c5s_T(), k = c5s_k(t), r = c5s_r(t), dk = o.dark ?? 0.5, out = { k, r, dk };
  const glint = Math.max(0, 1 - Math.abs(t - T.glint) / 0.3, 1 - Math.abs(t - T.head - 0.1) / 0.3);
  PLACES.othrys_hall(t, { window: 'night', dark: dk, bench: 1, glint, windowSky: tt => c5s_sky(tt),
    back: () => {
      c5s_curtain(t, dk);
      const mg = X.createRadialGradient(470, 700, 40, 470, 700, 430); mg.addColorStop(0, `rgba(150,176,232,${0.13 * (1 - 0.4 * dk)})`); mg.addColorStop(1, 'rgba(150,176,232,0)'); X.fillStyle = mg; X.fillRect(40, 270, 860, 860);   // moonlight from the window
      dust(t, 16, `rgba(200,214,245,${0.4 * (1 - dk)})`, 300, 420, 420, 460, 6, 41);
      X.save(); X.globalAlpha = 0.4;                                                     // Gaia's face, faint in the floor, her eyes on him
      GAIA_FACE(t, C5S_GF.x, C5S_GF.y, C5S_GF.s, { kind: 'floor', dark: 0.3, eyes: t > T.look && t < T.v_gulp ? 'open' : 'half', look: 0.9, up: 0.5, brow: 0.2, mouth: 'flat' }); X.restore();
      if (o.wall) c5s_wall(t, k, r);
      if (o.young) c5s_young(t);
      for (const [x, sd] of [[900, 3], [1720, 7]]) { c5s_torchFx(t, x, 420, c5s_torchState(t, k, x)); c5s_moths(t, x, 420, x === 900 ? 3 : 2, sd, dk); }
    },
    cast: () => { out.kg = c5s_drawK(t, k, dk); out.rg = c5s_drawR(t, r, dk); out.b = c5s_handOver(t, k, out.kg); } });
  return out;
}
// Crete (cave_cut): the cave as c5_versions leaves it, the fire low, Zeus asleep on the straw, Gaia's face in the rock above him
function c5s_cave(t) {
  const T = c5s_T(), b = C5S_ZB, br = Math.sin(twos(t) * 2.4) * 1.2, fist = ease((t - T.fist) / 0.22) * (1 - ease((t - T.safe - 0.2) / 0.35)), shut = ease((t - T.gEyes) / 0.35);
  PLACES.crete_cave(t, { bed: 1, fire: 0.5, gaia: { eyes: shut > 0.5 ? 'closed' : 'half', mouth: t > T.safe ? 'smile' : 'flat', look: -0.1, up: -0.8, a: 0.8 },
    back: () => c5s_moths(t, 1300, 600, 1, 13, 0.3),                                     // a moth at the cave mouth
    cast: () => {
      const g = c5s_babyGeo(b.x, b.y, b.s, 0), o = { eyes: 'sleep', mouth: fist > 0.3 && t < T.fist + 0.6 ? 'coo' : 'calm', hand: fist > 0.3 ? 'fist' : 'open', reachTo: [g.hand[0] + 4, g.hand[1] - 26], reach: fist };
      (typeof c5c_baby === 'function' ? c5c_baby : c5s_baby)(t, b.x, b.y + br * 0.4, b.s, 0, o);
    } });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c5s_f = (z, x, y) => [z, x / 1920, y / 1080];
const C5S_F = {
  waiting: [c5s_f(1.15, 1080, 560), c5s_f(1.33, 1090, 600)],              // wide: the window, the whole sickle, the throne, Rhea before the dais, Gaia in the floor
  handed: [c5s_f(3.35, 1320, 698), c5s_f(3.45, 1316, 700)],             // medium: Kronos and the throne; Rhea just out of frame left (the hands come from there)
  inside: [c5s_f(4.6, 1268, 655), c5s_f(4.78, 1262, 652)],             // close: his face (crown to hand) and the bundle on his palm, held through the grab; Rhea out left
  gulp: [c5s_f(2.2, 1062, 300), c5s_f(2.26, 1062, 300)],                // the back wall (heads below the frame), the whole sickle at the right
  rhea_face: [c5s_f(4.6, 972, 712), c5s_f(4.95, 974, 706)],            // close: her face and folded hands
  cave_cut: [c5s_f(1.4, 930, 700), c5s_f(2.3, 935, 735)],               // the cave: the fire, the straw bed, Gaia's face above, a push in
  throne_shadow: [c5s_f(2.4, 1270, 720), c5s_f(2.46, 1262, 722)],      // medium: the empty throne, Rhea whole at the left (the sickle above, out)
  belly: [c5s_f(3.7, 1300, 680), c5s_f(3.95, 1300, 692), c5s_f(4.02, 1300, 694)],   // close: he arrives (crown in), sits; held on the pats
};
const c5s_k3 = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c5_stone.waiting', (t, V) => {
  const F = C5S_F.waiting; camPath(t, [c5s_k3(V.t, F[0]), c5s_k3(V.t1, F[1])]);
  c5s_hall(t);
});
VIEW('c5_stone.handed', (t, V) => {                                       // + beat inside ("wrapped in baby clothes"): in close on his face and the bundle in his hand
  const T = c5s_T(), F = C5S_F, hh = handheld(t, 1.0, 3);
  camPath(t, [c5s_k3(V.t, F.handed[0]), c5s_k3(T.b_inside - 0.02, F.handed[1]), c5s_k3(T.b_inside + 0.45, F.inside[0]), c5s_k3(V.t1, F.inside[1])], hh[0], hh[1]);
  const w = c5s_hall(t);
  if (w.kg) c5s_flicker(t, w.kg.head[0] - 6, w.kg.head[1] + 10, 120, 0.12);
});
VIEW('c5_stone.gulp', (t, V) => {                                         // + beat rhea_face ("He never knew"): down to her face, a slow push
  const T = c5s_T(), F = C5S_F, hh = handheld(t, t < T.b_rface + 0.1 ? 1.6 : 0.6, 5); let sx = hh[0], sy = hh[1];
  for (const [d, A] of [[t - T.head, 6], [t - T.thud, 4]]) { const [a, b] = shake(d, A); sx += a; sy += b; }
  camPath(t, [c5s_k3(V.t, F.gulp[0]), c5s_k3(T.b_rface - 0.02, F.gulp[1]), c5s_k3(T.b_rface + 0.5, F.rhea_face[0]), c5s_k3(V.t1, F.rhea_face[1])], sx, sy);
  const w = c5s_hall(t, { wall: true, dark: lerp(0.62, 0.55, ease((t - T.b_rface) / 0.5)) });
  if (t > T.b_rface && w.rg) c5s_flicker(t, w.rg.head[0] + 20, w.rg.head[1] + 8, 120, 0.13);
});
VIEW('c5_stone.cave_cut', (t, V) => {
  const T = c5s_T(), F = C5S_F.cave_cut; camPath(t, [c5s_k3(V.t, F[0]), c5s_k3(V.t1, F[1])]);
  c5s_cave(t);
  placeCue(t, T.card0, T.card1, 'THE ISLAND OF', 'CRETE');
});
VIEW('c5_stone.throne_shadow', (t, V) => {
  const T = c5s_T(), F = C5S_F.throne_shadow, hh = handheld(t, t < T.ys1 + 0.3 ? 1.4 : 0.7, 7);
  camPath(t, [c5s_k3(V.t, F[0]), c5s_k3(V.t1, F[1])], hh[0], hh[1]);
  c5s_hall(t, { young: true, dark: 0.55 });
});
VIEW('c5_stone.belly', (t, V) => {
  const T = c5s_T(), F = C5S_F.belly; camPath(t, [c5s_k3(V.t, F[0]), c5s_k3(T.sit1 + 0.05, F[1]), c5s_k3(V.t1, F[2])]);
  const w = c5s_hall(t);
  if (w.kg) c5s_flicker(t, w.kg.head[0] + 8, w.kg.head[1] + 10, 130, 0.14);
});

SHOT('c5_stone', {
  plan(S) {                                                                                           // (the mixer lines each sound's hit up with its time: times are the frames)
    const T = c5s_T();
    sfx(T.glint, 'sparkle-magic', 0.12);                                                              // the sickle glints on the wall
    T.tap.forEach(tp => sfx(tp, 'wood-hard-hit', 0.32));                                              // three taps of his hand on the armrest
    sfx(T.draft, 'short-wind-swoosh', 0.12);                                                          // a draft leans the torch flame
    sfx(T.rise, 'stone-holds', 0.55); sfx(T.rise, 'robes-rustle', 1.0);                               // the throne creaks, he heaves up
    sfx(T.step1, 'footstep-stone', 0.7);                                                              // his step to the front of the dais
    sfx(T.take + 0.08, 'cloth-knot-tug', 1.3);                                                        // his fingers close on the cloth ("wrapped")
    sfx(T.weigh + 0.1, 'stamp-thud', 0.3);                                                            // heavy: it drops into his palm
    sfx(T.grab, 'cloth-knot-tug', 1.1); sfx(T.lift0, 'robes-rustle', 0.8);                            // he clenches it and lifts it
    sfx(T.head, 'drum-impact-subtle', 0.6);                                                           // head back on "swallowed"
    sfx(T.gut, 'lamp-gutter-out', 0.9);                                                               // the torch gutters, the bundle is gone
    sfx(T.gul0, 'gulp-swallow', 0.6);                                                                 // one gulp down his throat
    sfx(T.thud, 'stamp-thud', 0.45);                                                                  // the stone thuds inside him ("others")
    for (const d of [0.18, 0.43]) sfx(T.off0 + d, 'footstep-stone', 0.5);                            // his shadow walks out of the light
    sfx(T.card0, 'pop-explainer', 0.28); typeTicks('CRETE', T.card0 + 0.32, 28, 0.2);                 // the place tag
    sfx(T.fist, 'newborn-coo', 0.55);                                                                 // the baby's soft coo as his fist stretches
    sfx(T.ys0 + 0.12, 'swell-ominous', 0.32);                                                         // the young man's shadow grows on the throne (no swish on the cut back)
    { const v = (C5S_K.sideX - C5S_K.seatX) / (T.kIn1 - T.kIn0);                                      // his steps once he is in frame, walking back
      for (let s2 = T.kIn0 + 0.15; s2 < T.kIn1 - 0.05; s2 += 1 / 3.2) if (C5S_K.sideX - v * (s2 - T.kIn0) < 1720) sfx(s2, 'footstep-stone', 0.6); }
    sfx(T.sit0 + 0.15, 'stone-holds', 0.7);                                                           // the throne takes his weight
    sfx(T.pat1, 'fruit-thump-grass', 0.85);                                                           // a dull pat on "eaten"
    sfx(T.pat2, 'fruit-thump-grass', 0.85); sfx(T.pat2, 'stone-knock-hollow', 0.5);                   // the pat on "rock" knocks hollow
  },
  amb: [
    { name: 'stone-hall', gain: 0.3, get t1() { return c5s_T().v_cave_cut; } }, { name: 'fire-crackle', gain: 0.14, get t1() { return c5s_T().v_cave_cut; } },
    { name: 'wind-blowing', gain: 0.08, get t1() { return c5s_T().v_cave_cut; } },
    { name: 'campfire-crackles', gain: 0.24, get t0() { return c5s_T().v_cave_cut; }, get t1() { return c5s_T().v_throne_shadow; } },
    { name: 'bed-cave-drips', gain: 0.6, get t0() { return c5s_T().v_cave_cut; }, get t1() { return c5s_T().v_throne_shadow; } },
    { name: 'stone-hall', gain: 0.3, get t0() { return c5s_T().v_throne_shadow; } }, { name: 'fire-crackle', gain: 0.14, get t0() { return c5s_T().v_throne_shadow; } },
    { name: 'wind-blowing', gain: 0.08, get t0() { return c5s_T().v_throne_shadow; } },
  ],
});
