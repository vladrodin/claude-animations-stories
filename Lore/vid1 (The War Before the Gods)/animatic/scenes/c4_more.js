// c4_more (othrys_hall, night), script v2.1: "Hera, Hades and Poseidon followed, and he swallowed each one the moment it was born.
// Five babies vanished down the same throat, one after another. Kronos watched every birth closely. Not one of them got past him.
// But Rhea's grief never ended. And she was pregnant again."
// Round 2 (27 Nov), answering the owner's notes: every baby is a clearly readable swaddled newborn (round face, tiny hand) BEFORE it
// is taken: Hera (purple ribbon), Hades (a tuft of black hair), Poseidon (sea-green eyes, his tiny hand catching a lock of her hair);
// the takes and the swallowing are only shadows on the torch-lit wall (lore). Night in the hall: moon and turning stars in the window
// (snow first, as c4_first ended in winter), the curtain stirring, moths at the torches, the torches burning lower to the end.
// Staging (CONTINUITY row): Rhea on the stone bench under the window (590, facing the throne), Kronos on the throne (1300).
// Views: hera (medium: Hera on her lap, she rocks her, a glance at the throne; on "Hades" a dissolve in the same framing: Hades, she
//   strokes his tuft; + beat poseidon: push to a close-up, a dissolve to Poseidon at her cheek, his fist catches her hair, her eyes shut;
//   one rolling name tag HERA -> HADES -> POSEIDON) | kronos_reach (two-shot: he rises and crosses, the torch flame leans; she turns her
//   shoulder and hunches over the baby; he ends one step nearer us than her bench, standing over her, his open hand out over her
//   shoulder toward the baby, his shadow falls on them; the whole sickle on the wall above the throne) | shadows (the wall: his shadow
//   takes the bundle and tips its head back, three times quick, each time the light gutters and the bundle is gone; her shadow reaches,
//   gasps, ends with empty arms) | watch (close: he leans in, the throne creaks, his eyes narrow, his fingers grip; + beat past: a whip
//   to over his crown and shoulder: across the hall she lowers her eyes and turns away) | grief (she slides off the bench to her knees,
//   face in her hands, sobbing, the throne a dark shape behind, slow pull-out; + beat one_more: close: her hand on her round belly, she
//   lifts her head, a tear, her jaw sets; the throne and Kronos a blur behind her; the torches gutter).
// Layout (as c4_first): 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c4m_t = null;
function c4m_T() {
  if (c4m_t) return c4m_t;
  const sh = TL.shots.find(s => s.id === 'c4_more'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, hera: w('Hera'), hades: w('Hades'), pos: w('Poseidon'), followed: w('followed'), he: w('and he swallowed'),
    each: w('each one'), born: w('was born'), five: w('Five babies'), babies: w('babies'), vanished: w('vanished'), down: w('down the same'),
    throat: w('throat'), one: w('one after'), after: w('after another'), watched: w('watched every'), every: w('every birth'),
    birth: w('birth closely'), not: w('Not one'), past: w('past him'), rheas: w("Rhea's grief"), grief: w('grief never'),
    pregnant: w('pregnant'), again: w('again') };
  for (const n of ['hera', 'kronos_reach', 'shadows', 'watch', 'grief']) T['v_' + n] = view(n).t;
  T.b_pos = view('hera').beats.find(b => b.v === 'poseidon').t; T.b_past = view('watch').beats.find(b => b.v === 'past').t;
  T.b_more = view('grief').beats.find(b => b.v === 'one_more').t;
  // hera: three babies in the same arms (two dissolves); one name tag that retypes on each new baby
  T.disD = 0.36; T.dis1 = T.hades - 0.1; T.dis2 = T.pos - 0.04;                    // Hera -> Hades on "Hades"; Hades -> Poseidon on "Poseidon"
  T.sw1 = T.dis1 + T.disD / 2; T.sw2 = T.dis2 + T.disD / 2;                       // the picture (and the tag's name) changes at mid-dissolve
  T.tagIn = T.v_hera + 0.04; T.tagA0 = T.tagIn + 0.2; T.tagA1 = T.hades + 0.08; T.tagA2 = T.pos + 0.12;   // the tag builds: HERA, then ", HADES", then ", POSEIDON" on their words
  T.tagEnd = T.tagA2 + ', POSEIDON'.length / 34 + 1.55;                                 // held until POSEIDON has been readable 1.5 s (into kronos_reach)
  T.cooH = T.hera + 0.1; T.glance = T.hera + 0.46; T.cooD = T.sw1 + 0.06; T.stroke = T.sw1 + 0.12;
  T.cooP = T.sw2 + 0.04; T.press = T.sw2 + 0.02; T.reachLock = T.sw2 + 0.06; T.catch = T.followed + 0.1;
  // kronos_reach: he rises and crosses; she turns her shoulder and hunches over Poseidon; his hand comes out over her
  T.rise = T.he + 0.12; T.walk0 = T.rise + 0.26; T.walk1 = T.five - 0.06; T.see = T.rise + 0.06; T.turn = T.rise + 0.4; T.cry = T.turn + 0.1;
  T.reach0 = T.five + 0.06; T.reach1 = T.vanished + 0.3; T.shut = T.babies + 0.02; T.sweep = T.vanished - 0.02;
  T.reachOut = T.born - 0.42;                                                         // mid-cross ("each one ... was born"): his near hand comes out toward the baby
  // shadows: three takes, his head back on "down", "throat", "after"; her gasp on "one"
  T.head = [T.down + 0.36, T.throat + 0.2, T.after + 0.1]; T.gasp = T.one + 0.1;
  // watch + past
  T.lean = T.watched + 0.02; T.narrow = T.every + 0.04; T.grip = T.birth + 0.04; T.whip = T.b_past - 0.02; T.whip1 = T.whip + 0.47;
  T.lower = T.not + 0.36; T.away = T.past + 0.02;
  // grief + one_more
  T.sink = T.rheas + 0.02; T.knees = T.sink + 0.36; T.sob = T.grief + 0.12;
  T.hand = T.b_more + 0.14; T.bump = T.pregnant - 0.04; T.lift = T.pregnant + 0.06; T.catchB = T.lift + 0.04; T.set = T.again + 0.2; T.gut = T.again + 0.46;
  return (c4m_t = T);
}
// one take on the wall: { tin (a new bundle in her arms, the light back), grab, lift0, lift1, H (head back), gone }
function c4m_take(k) { const T = c4m_T(), H = T.head[k], tin = k === 0 ? T.v_shadows - 0.2 : T.head[k - 1] + 0.16;
  return { tin, grab: H - (k === 2 ? 0.3 : 0.2), lift0: H - (k === 2 ? 0.2 : 0.17), lift1: H - 0.03, H, gone: H + 0.06 }; }
// foot plants of his walk across the hall (3.2 steps a second)
function c4m_steps() { const T = c4m_T(), out = []; for (let s2 = T.walk0 + 0.08; s2 < T.walk1 - 0.05; s2 += 1 / 3.2) out.push(s2); return out; }

// ---------- 2. the world ----------
const C4M_R = { x: 590, y: 880, s: 0.62 };                         // Rhea seated on the bench under the window (c4_first's end)
const C4M_KN = { x: 614, y: 930, s: 0.645 };                       // Rhea kneeling on the floor in front of the bench (grief)
const C4M_K = { s: 0.65, x: THRONE.x, seatY: GROUND - THRONE.step, standX: 720, nearX0: 1050, nearDy: 46, nearS: 0.8 };   // Kronos on the throne / standing over her
// (27 Nov fix 2: he ends his cross one step nearer the camera than her bench: from x nearX0 on he angles toward us, feet nearDy lower
// and scaled up to nearS at standX, so his head and shoulders rise over her and he is drawn in front of her)
const C4M_BS = 0.7, C4M_LAP = [648, 787];                          // a newborn on a Titan's knees (as c4_first's Hestia)
const C4M_AIM = [566, 782];                                         // the bundle in Rhea's arms while she hunches over it (kronos_reach): what his hand reaches for
const C4M_RSKIN = '#e0b48c', C4M_KSKIN = '#c9a27e', C4M_KROBE = '#4a5060', C4M_RROBE = '#9c3b32';
const C4M_SH = { y: 512, rs: 0.66, ks: 0.72, rx: 990, kx: 1172 };   // the wall shadows: baseline, sizes, x (staged as c4_first's: Rhea left facing him, Kronos right)
let C4M_BLUR = 0;                                                  // the whip's motion blur (px)
const c4m_rot = (lx, ly, a) => [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a)];
const c4m_rotP = (p, cx, cy, a) => [cx + (p[0] - cx) * Math.cos(a) - (p[1] - cy) * Math.sin(a), cy + (p[0] - cx) * Math.sin(a) + (p[1] - cy) * Math.cos(a)];
const c4m_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty); drop = the pose's drop (sit 40 s, kneel 62 s)
function c4m_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// bow the upper body forward about the hips (a lean, a fold of grief): draws the figure twice, legs still, torso rotated (from c4_king)
function c4m_bow(draw, x, y, s, ang, f, robe, kneel = false) {
  const px = x, py = y - (kneel ? 120 : 182) * s;
  X.save(); X.beginPath(); X.rect(x - 400 * s, py - 2, 800 * s, 1000); X.clip(); draw(); X.restore();
  if (ang > 0.02) { circ(px, py, 62 * s); X.fillStyle = robe; X.fill(); }
  X.save(); X.translate(px, py); X.rotate(ang * f); X.translate(-px, -py); X.beginPath(); X.rect(x - 500 * s, py - 1200, 1000 * s, 1200 + 2); X.clip(); const g = draw(); X.restore();
  const a = ang * f; return { ...g, head: c4m_rotP(g.head, px, py, a), hands: g.hands.map(h => c4m_rotP(h, px, py, a)), mouth: c4m_rotP(g.mouth, px, py, a), bowA: a };
}

// a swaddled newborn (c4_first's design): cream cloth, a hood round a tiny round face, a tiny hand out of the cloth; the face stays
// upright at any angle of the bundle. o: eyes 'sleep'|'open'|'squeeze', mouth 'calm'|'coo'|'cry', hand 'open'|'fist'|'wave',
// handTo [x, y] (the tiny arm reaches out to that point), ribbon colour (Hera: a purple band with a bow), tuft colour (Hades: black hair
// standing up), sea 1 (Poseidon's sea-green eyes), hair colour (a soft cap), dim 0..1
function c4m_babyGeo(x, y, s, a) { const p = (lx, ly) => { const [rx, ry] = c4m_rot(lx * s, ly * s, a); return [x + rx, y + ry]; };
  return { head: p(44, -3), hand: p(10, -25), feet: p(-50, 0), mid: [x, y], R: 18 * s }; }
function c4m_babyAtHead(hx, hy, s, a) { const [rx, ry] = c4m_rot(44 * s, -3 * s, a); return [hx - rx, hy - ry]; }
function c4m_baby(t, x, y, s, a, o = {}) {
  const tt = twos(t), g = c4m_babyGeo(x, y, s, a), dim = o.dim || 0, tone = c => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c), ol = tone('#8a7a60');
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  ell(-6, 0, 52, 27); X.fillStyle = tone('#f3ead8'); X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = dim > 0 ? tone('#8a7a60') : 'rgba(138,122,96,.8)';                   // the wrap's folds
  for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  if (o.ribbon) { const rb = tone(o.ribbon), rd = tone(c4m_shadeHex(o.ribbon, 0.6));                        // Hera: a band round the cloth and a bow on top
    rr(-16, -27, 13, 54, 5); X.fillStyle = rb; X.fill(); X.lineWidth = 3; X.strokeStyle = rd; X.stroke();
    ell(-19, -35, 10, 6, -0.5); X.fill(); X.stroke(); ell(-1, -35, 10, 6, 0.5); X.fill(); X.stroke(); circ(-10, -30, 5.5); X.fill(); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = tone('#efe4cc'); X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();   // the hood
  X.restore();
  const [hx, hy] = g.head, R = g.R, sk = tone('#f2c9a6'), skl = tone('#b08866');
  circ(hx, hy, R); X.fillStyle = sk; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = skl; X.stroke();
  if (o.hair) { X.save(); circ(hx, hy, R); X.clip(); X.fillStyle = tone(o.hair); ell(hx - 2 * s, hy - R * 0.95, R * 0.7, R * 0.32); X.fill(); X.restore(); }
  if (o.tuft) { const sw = Math.sin(tt * 3) * 1.2 * s;                                                    // Hades: a tuft of black hair standing up out of the hood
    P([[hx - 8 * s, hy - R * 0.62], [hx - 7 * s + sw, hy - R * 1.42], [hx - 2.5 * s, hy - R * 0.92], [hx + 1 * s + sw, hy - R * 1.62], [hx + 4 * s, hy - R * 0.92], [hx + 9 * s + sw, hy - R * 1.36], [hx + 9 * s, hy - R * 0.6], [hx, hy - R * 0.78]]);
    X.fillStyle = tone(o.tuft); X.fill(); }
  for (const k of [-1, 1]) { circ(hx + k * 10 * s, hy + 6 * s, 4.2 * s); X.fillStyle = `rgba(236,128,120,${0.45 * (1 - dim)})`; X.fill(); }   // pink cheeks
  const ey = hy - 1 * s, sleep = o.eyes === 'sleep' || (o.eyes === 'open' && blinkAt(t, 7));
  for (const k of [-1, 1]) { const ex = hx + k * 6.5 * s;
    if (o.eyes === 'squeeze') { line(ex - 3.5 * s, ey - 1.5 * s, ex + 3.5 * s, ey + 1 * s * k, 2.6 * s, DARK); }
    else if (sleep) { X.beginPath(); X.arc(ex, ey - 1.2 * s, 3.4 * s, 0.25, Math.PI - 0.25); X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.stroke(); }
    else if (o.sea) { circ(ex, ey, 3.3 * s); X.fillStyle = tone('#2aa890'); X.fill(); circ(ex, ey, 1.6 * s); X.fillStyle = DARK; X.fill(); circ(ex + 1 * s, ey - 1.1 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill(); }
    else { circ(ex, ey, 2.6 * s); X.fillStyle = DARK; X.fill(); circ(ex + 0.9 * s, ey - 0.9 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill(); } }
  const my = hy + 8 * s;
  if (o.mouth === 'coo') { ell(hx, my, 2.6 * s, 3 * s); X.fillStyle = '#9a3a3a'; X.fill(); }
  else if (o.mouth === 'cry') { ell(hx, my + 0.5 * s, 4 * s, 3.4 * s + Math.abs(Math.sin(tt * 14)) * 1.2 * s); X.fillStyle = '#7a2a2a'; X.fill(); }
  else { X.beginPath(); X.arc(hx, my - 2 * s, 3 * s, 0.4, Math.PI - 0.4); X.lineWidth = 2.2 * s; X.strokeStyle = '#8a4a3a'; X.stroke(); }
  // the tiny hand out of the cloth: open (fingers spread), waving, a fist; with handTo the little arm reaches out to a point
  let [px, py] = g.hand; if (o.hand === 'wave' && !o.handTo) { px += Math.sin(tt * 7) * 3 * s; py += Math.cos(tt * 5) * 2 * s; }
  if (o.handTo) { line(g.hand[0], g.hand[1], o.handTo[0], o.handTo[1], 9.5 * s, skl); line(g.hand[0], g.hand[1], o.handTo[0], o.handTo[1], 6.5 * s, sk); [px, py] = o.handTo; }
  if (o.hand === 'none') return { ...g, hand: [px, py] };
  c4m_tinyHand(px, py, s, o.hand, sk, skl);
  return { ...g, hand: [px, py] };
}
function c4m_tinyHand(px, py, s, mode, sk, skl) {
  const hr = 6.5 * s; X.fillStyle = sk; X.strokeStyle = skl; X.lineWidth = 2.4 * s;
  if (mode !== 'fist') for (let i = 0; i < 4; i++) { const an = -2.3 + i * 0.5; ell(px + Math.cos(an) * hr * 1.15, py + Math.sin(an) * hr * 1.15, 2.4 * s, 3.6 * s, an + Math.PI / 2); X.fill(); X.stroke(); }
  circ(px, py, hr); X.fill(); X.stroke();
  if (mode === 'fist') for (let i = 0; i < 3; i++) { ell(px - 4 * s + i * 4 * s, py - 5 * s, 2.6 * s, 3.6 * s); X.fill(); X.stroke(); }   // the curled fingers
}
function c4m_shadeHex(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.round(clamp(v * k, 0, 255)).toString(16).padStart(2, '0'); return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); }
// her hand drawn again on top of the bundle (holding it)
function c4m_handDot(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }

// the window at night: first a snowy winter night (as c4_first ended), after the first dissolve a clear night: a moon low over the
// clouds and bright stars turning slowly round a point; win 1 = winter
function c4m_sky(t, win) {
  const tt = twos(t), T = c4m_T();
  if (win < 1) { X.save(); X.globalAlpha = 1 - win; const a0 = 0.03 * (t - T.t0);
    for (let i = 0; i < 18; i++) { const r = 80 + 240 * rnd(i * 4.1), a = a0 + i * 2.4 + rnd(i) * 2, x = 420 + Math.cos(a) * r, y = 420 + Math.sin(a) * r * 0.9;
      circ(x, y, 2.2 + 1.8 * rnd(i * 7)); X.fillStyle = `rgba(255,250,232,${0.55 + 0.45 * Math.abs(Math.sin(tt * 1.3 + i))})`; X.fill(); }
    const g = X.createRadialGradient(560, 540, 20, 560, 540, 120); g.addColorStop(0, 'rgba(240,236,210,.5)'); g.addColorStop(1, 'rgba(240,236,210,0)'); X.fillStyle = g; X.fillRect(430, 410, 260, 260);
    circ(560, 540, 30); X.fillStyle = '#f2ecd2'; X.fill(); circ(550, 532, 7); X.fillStyle = 'rgba(196,192,168,.55)'; X.fill(); circ(569, 550, 5); X.fill(); circ(562, 528, 3.5); X.fill();
    X.restore(); }
  if (win > 0) { X.fillStyle = `rgba(66,76,100,${0.78 * win})`; X.fillRect(200, 120, 500, 600);            // low snow cloud over the stars
    X.fillStyle = `rgba(242,246,252,${0.9 * win})`;
    for (let i = 0; i < 44; i++) { const x = 220 + ((rnd(i) * 460 + Math.sin(tt * 0.9 + i) * 14 + tt * 8) % 460), y = 140 + ((rnd(i * 3) * 560 + tt * (34 + 22 * rnd(i * 7))) % 560); circ(x, y, 2 + 2.4 * rnd(i * 5)); X.fill(); } }
}
// a long red curtain at the window's right side, stirring in the night wind (as c4_rhea's)
function c4m_curtain(t, dk) {
  const tt = twos(t), sw = Math.sin(tt * 1.6) * 8 + (0.35 + 0.25 * Math.sin(tt * 0.7 + 1)) * 40, lift = 6 + 6 * Math.sin(tt * 1.1);
  const col = mixC('#8a3a34', '#1e1016', dk), dkc = mixC('#5a2420', '#100a0e', dk);
  line(600, 132, 712, 132, 8, mixC('#3a3036', '#0e0c12', dk));
  P([[620, 136], [700, 136], [702 + sw * 0.35, 380], [700 + sw * 0.8, 560], [690 + sw, 690 - lift], [652 + sw * 0.9, 698 - lift], [628 + sw * 0.5, 600], [622 + sw * 0.2, 380]]);
  X.fillStyle = col; X.fill(); X.lineWidth = 4; X.strokeStyle = dkc; X.stroke();
  X.strokeStyle = dkc; X.lineWidth = 3; for (const k of [0.3, 0.6]) { X.beginPath(); X.moveTo(620 + 80 * k, 140); X.quadraticCurveTo(622 + 80 * k + sw * 0.4, 420, 630 + 60 * k + sw * 0.9, 690 - lift); X.stroke(); }
}
// moths circling a torch flame (x, y = the torch's top)
function c4m_moths(t, x, y, n, seed, dk) {                       // small pale moths: a tiny dark body, two lit wings beating, darting round the flame
  const tt = twos(t), a0 = 0.85 * (1 - 0.35 * dk);
  for (let i = 0; i < n; i++) { const a = tt * (2.1 + 0.8 * rnd(seed + i)) + i * 2.3, r = 26 + 22 * rnd(seed * 3 + i), mx = x + Math.cos(a) * r, my = y - 44 + Math.sin(a * 1.3) * r * 0.6, fl = Math.abs(Math.sin(tt * 31 + i * 2)), d = Math.cos(a) > 0 ? 1 : -1;
    X.fillStyle = `rgba(246,226,180,${a0})`;
    P([[mx, my], [mx - d * 3, my - 3.5 - 3 * fl], [mx - d * 7, my - 1]]); X.fill(); P([[mx, my], [mx - d * 3, my + 3.5 + 3 * fl], [mx - d * 7, my + 1]]); X.fill();
    line(mx - d * 5, my, mx + d * 2, my, 1.8, '#5a4a32'); }
}
// a torch's state: lean (- left: Kronos passing), gut 0..1 (burning low: smoke swallows the flame, the glow dims)
function c4m_torchState(t, k, x) {
  const T = c4m_T(), lean = (k.moving || 0) * Math.exp(-Math.abs(k.x - x) / 300);
  let gut = 0.18;                                                                                    // night: the torches already burning low
  if (t >= T.v_shadows && t < T.v_watch && x === 900) gut = Math.max(gut, 1 - c4m_light(t));        // the light gutters with each take
  if (t >= T.v_grief) gut = lerp(0.3, 0.55, ease((t - T.v_grief) / 2.2)) + 0.45 * ease((t - T.gut) / 0.22);
  return { lean, gut: clamp(gut) };
}
function c4m_torchFx(t, x, y, st) {                                                                  // (from c4_first)
  const tt = twos(t), fl = 1 + 0.15 * Math.sin(tt * 13 + 1) + 0.1 * Math.sin(tt * 7.3 + 1);
  if (Math.abs(st.lean) > 0.04) { const l = st.lean;
    P([[x - 16, y], [x - 8 + l * 26, y - 36 * fl], [x + l * 54, y - 60 * fl], [x + 12 + l * 26, y - 32 * fl], [x + 16, y]]); X.fillStyle = '#ffb84a'; X.fill();
    P([[x - 7, y], [x + l * 26, y - 32 * fl], [x + 7, y]]); X.fillStyle = '#fff0b0'; X.fill(); }
  if (st.gut > 0) {
    const g = X.createRadialGradient(x, y - 20, 10, x, y - 20, 240); g.addColorStop(0, `rgba(16,14,20,${0.55 * st.gut})`); g.addColorStop(1, 'rgba(16,14,20,0)'); X.fillStyle = g; X.fillRect(x - 250, y - 270, 500, 500);
    const cov = clamp((st.gut - 0.45) / 0.4); if (cov > 0) { ell(x, y - 28, 26, 40); X.fillStyle = `rgba(48,44,52,${0.95 * cov})`; X.fill(); }   // only a real gutter hides the flame
    for (let i = 0; i < 3; i++) { const u = (tt * 0.5 + i / 3) % 1; ell(x + Math.sin(u * 6 + i) * 10, y - 60 - u * 120, 14 + u * 22, 10 + u * 12); X.fillStyle = `rgba(70,66,74,${0.5 * st.gut * (1 - u)})`; X.fill(); }
    if (cov > 0) { const f2 = lerp(1, 0.35, st.gut) * (0.75 + 0.25 * Math.abs(Math.sin(tt * 9))); P([[x - 9 * f2 - 3, y], [x + (st.lean || 0) * 20, y - 46 * f2], [x + 9 * f2 + 3, y]]); X.fillStyle = '#ff9a3a'; X.fill();
      P([[x - 4, y], [x, y - 22 * f2], [x + 4, y]]); X.fillStyle = '#ffe6a0'; X.fill(); }
  }
}
// a warm flicker of torchlight on a face (close-ups); col = the light's rgb
function c4m_flicker(t, x, y, r, a, col = '255,190,110') { const tt = twos(t), f = a * (0.75 + 0.25 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1));
  const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${f})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// ---------- the people as functions of t ----------
// Kronos: { x, y, pose, walk, moving, L, R, fore (forearms on the armrests), fingers, bow (lean), look, lookUp, tilt, brow, mouth, eyes, narrow, eyeShift }
function c4m_k(t) {
  const T = c4m_T(), K = C4M_K, sit = K.seatY, s = K.s, yAt = x => lerp(GROUND, sit, ease((x - 1050) / 40));
  const restHand = side => c4m_arm(K.x, sit, s, side, OTH_ARM_REST(side)[0] - side * 6, OTH_ARM_REST(side)[1] + 14, 40 * s);   // a free arm with its hand on the armrest
  const base = { x: K.x, y: sit, pose: 'sit', walk: 0, moving: 0, fore: true, fingers: 'still', bow: 0, look: -0.6, lookUp: -0.2, tilt: 0.04, brow: 1.05, mouth: 'flat', eyes: 'half', narrow: 0, eyeShift: 0 };
  if (t < T.rise) return base;                                                                        // on the throne, watching her
  if (t < T.walk0) { const u = ease((t - T.rise) / 0.24);                                              // he pushes up off the armrests
    return { ...base, y: sit - 6 * Math.sin(u * Math.PI), pose: u < 0.5 ? 'sit' : 'stand', fore: false, L: c4m_mix(restHand(-1), POSE.rest, u), R: c4m_mix(restHand(1), POSE.rest, u), tilt: 0, brow: 1.1 }; }
  if (t < T.v_watch) {                                                                                 // across the hall and one step nearer us than her bench, to stand over her
    const u = clamp((t - T.walk0) / (T.walk1 - T.walk0)), x = lerp(K.x, K.standX, ease(u) * 0.15 + u * 0.85);
    const d = clamp((K.nearX0 - x) / (K.nearX0 - K.standX)), sN = lerp(s, K.nearS, d), yN = yAt(x) + K.nearDy * d;   // angling toward the camera: lower, bigger
    const sh = [x - 58 * sN, yN - 278 * sN], aim = C4M_AIM;                                           // his near (left) shoulder; the bundle in her arms
    // the reach: mid-cross the near arm comes out, straight toward the baby, open hand (never at her face); on arrival he leans in and
    // the hand comes down over her shoulder to hover just above the bundle's end, then creeps nearer
    const out = ease((t - T.reachOut) / 0.45), down = ease((t - T.reach0) / 0.42), creep = ease((t - T.reach0 - 0.42) / (T.reach1 - T.reach0 - 0.42));
    const over0 = [606, 746], dv = [aim[0] - sh[0], aim[1] - sh[1]], dl = Math.hypot(...dv), reachL = Math.min(0.93 * 150 * sN, Math.hypot(over0[0] - sh[0], over0[1] - sh[1]));   // (never past the hover point)
    const fwd = [sh[0] + dv[0] / dl * reachL, sh[1] + dv[1] / dl * reachL];
    const bow = 0.1 * down, piv = [x, yN - 182 * sN], over = c4m_mix(over0, [597, 756], creep), tgt = c4m_rotP(c4m_mix(fwd, over, down), piv[0], piv[1], bow);   // (undo the lean: the hand lands where aimed)
    const L = c4m_mix(POSE.rest, c4m_arm(x, yN, sN, -1, tgt[0], tgt[1]), out);
    return { ...base, x, y: yN, s: sN, near: d, pose: 'stand', fore: false, walk: u < 1 ? 3.2 : 0, moving: u < 1 ? -1 : 0, L, R: 'rest', palm: out, aim, bow,
      look: -0.8, lookUp: lerp(-0.2, -0.6, Math.max(out * 0.5, down)), tilt: 0.06 + 0.1 * down, brow: 1.2 }; }
  // back on the throne (a later birth): drumming, then leaning in on "watched", eyes narrowing, fingers gripping
  if (t < T.v_grief) { const lean = ease((t - T.lean) / 0.42), nar = ease((t - T.narrow) / 0.3);
    return { ...base, fingers: t < T.lean ? 'drum' : t < T.grip ? 'still' : 'grip', bow: 0.17 * lean, look: -0.7, lookUp: -0.15, tilt: 0.04 + 0.06 * lean,
      brow: lerp(1.1, 1.45, nar), narrow: 0.35 + 0.65 * nar, eyeShift: 1 }; }
  // her grief: his eyes follow her down, then he sits back, chin up, and drums his fingers (cold); as she lifts her head and her hand
  // goes to her belly he leans in again, eyes narrowing (a dark blurred shape behind her)
  const follow = ease((t - T.sink - 0.1) / 0.5), back = ease((t - T.sob - 0.1) / 0.5), again = ease((t - T.lift - 0.05) / 0.45);
  return { ...base, fingers: again > 0.5 ? 'grip' : back > 0.5 ? 'drum' : 'grip', bow: lerp(lerp(0.17, 0.02, back), 0.15, again), look: -0.7,
    lookUp: lerp(lerp(-0.15, -0.55, follow), -0.35, again), tilt: lerp(lerp(0.1, -0.06, back), 0.08, again), brow: 1.4, narrow: lerp(lerp(0.9, 0.45, back), 1, again), eyeShift: 1 };
}
// Rhea at t (ph: 0 Hera, 1 Hades, 2 Poseidon, for the dissolves of the first view): pose, arms, face, and her baby
function c4m_r(t, ph) {
  const T = c4m_T(), R0 = C4M_R, tt = twos(t), drop = 40 * R0.s, arm = (side, tx, ty) => c4m_arm(R0.x, R0.y, R0.s, side, tx, ty, drop);
  const base = { x: R0.x, y: R0.y, s: R0.s, flip: false, pose: 'sit', look: 0.4, lookUp: -0.8, tilt: 0.1, eyes: 'open', brow: 0.8, mouth: 'flat', blink: undefined, acc: undefined, belly: 0, bow: 0, dx: 0, dots: [] };
  if (ph == null) ph = t < T.sw1 ? 0 : t < T.sw2 ? 1 : 2;
  if (t < T.v_kronos_reach && ph < 2) {                                                               // Hera / Hades on her knees, rocked
    const rock = ph === 0 ? 0.7 + 1.1 * clamp(1 - Math.abs(t - T.hera - 0.3) / 0.6) : 0.8, bob = Math.sin(tt * 3.4) * 2.4 * rock, ba = Math.sin(tt * 3.4) * 0.035 * rock;
    const bx = C4M_LAP[0], by = C4M_LAP[1] + bob, g = c4m_babyGeo(bx, by, C4M_BS, ba);
    const under = [g.feet[0] + 14, g.feet[1] + 14], byHand = [g.hand[0] - 6, g.hand[1] - 17], onHead = [g.head[0] - 22 + Math.sin(tt * 6) * 4, g.head[1] - 15];
    const strokeU = ph === 0 ? ease((t - T.hera + 0.1) / 0.3) * (1 - ease((t - T.glance) / 0.2)) : ease((t - T.stroke) / 0.3);
    const gl = ph === 0 ? ease((t - T.glance) / 0.2) * (1 - ease((t - T.glance - 0.42) / 0.22)) : 0;  // a glance up at the throne
    const coo = ph === 0 ? T.cooH : T.cooD;
    return { ...base, L: arm(-1, ...under), R: c4m_mix(arm(1, ...byHand), arm(1, ...onHead), strokeU), look: lerp(0.35, 1, gl), lookUp: lerp(-0.85, 0.3, gl),
      tilt: lerp(0.16 + 0.03 * Math.sin(tt * 3.4) * rock, -0.04, gl), brow: lerp(0.75, 1.1, gl), mouth: gl > 0.4 ? 'frown' : 'flat', dots: strokeU > 0.5 ? [1] : [],
      baby: { id: ph, x: bx, y: by, a: ba, eyes: t > coo - 0.15 ? 'open' : 'sleep', mouth: t > coo && t < coo + 0.55 ? 'coo' : 'calm', hand: t > coo ? 'wave' : 'open',
        ribbon: ph === 0 ? '#8a4ab8' : null, tuft: ph === 1 ? '#141218' : null, hair: ph === 0 ? '#2a1a1a' : null } };
  }
  if (t < T.turn) {                                                                                    // Poseidon held up at her cheek; his fist catches a lock of her hair
    const press = ease((t - T.press) / 0.3) * (1 - ease((t - T.see) / 0.16)), see = ease((t - T.see) / 0.16);
    const a = -1.35, [mx, my] = c4m_babyAtHead(638, 694, C4M_BS, a);
    const reach = ease((t - T.reachLock) / 0.3), caught = t > T.catch, tug = caught ? Math.max(0, Math.sin((t - T.catch) * 9)) * 2 * Math.exp(-(t - T.catch) * 2) : 0;
    return { ...base, L: arm(-1, 612, 770), R: arm(1, 645, 756), look: 0.5, lookUp: lerp(-0.35, 0.25, see), tilt: 0.1 + 0.2 * press - 0.1 * see, eyes: see > 0.5 ? 'big' : press > 0.5 ? 'closed' : 'half',
      brow: lerp(0.95, 1.2, see), mouth: see > 0.5 ? 'frown' : 'flat', blink: false, dots: [1],
      baby: { id: 2, x: mx, y: my, a, eyes: 'open', sea: 1, mouth: t > T.cooP && t < T.cooP + 0.6 ? 'coo' : 'calm', hand: caught ? 'fist' : 'open', reach, tug, lock: 1, hair: '#1a2a2a' } };
  }
  if (t < T.v_watch) {                                                                                 // she turns her shoulder to him and hunches over the baby
    const cl = ease((t - T.born) / 0.2), shut = ease((t - T.shut) / 0.12);                            // on "born" she clutches him tighter and starts to tremble
    const tr = t > T.born ? (Math.floor(t * 12) % 2 ? 1 : -1) * lerp(0.7, 1.5, ease((t - T.reach0) / 0.3)) : 0, mid = [560, 781 - 7 * cl], a = Math.PI + 0.12 - 0.08 * cl;
    const crying = t > T.cry && t < T.cry + 1.0, sw = ease((t - T.sweep) / 0.4);
    const hunch = ease((t - T.turn) / 0.45) * 0.36 + 0.08 * cl + 0.08 * shut;                         // her back rounds over him, away from Kronos
    return { ...base, flip: true, dx: tr, L: arm(-1, 534, 796 - 7 * cl), R: arm(1, 574, 772 - 7 * cl), bow: hunch, look: 0.3, lookUp: -0.55, tilt: 0.3 + 0.07 * cl + 0.05 * shut, eyes: shut > 0.5 ? 'closed' : 'big',
      brow: -1.15, mouth: 'frown', blink: false, dots: [1],
      baby: { id: 2, x: mid[0] + tr * 0.5, y: mid[1], a, eyes: crying ? 'squeeze' : 'open', sea: 1, mouth: crying ? 'cry' : sw > 0.5 ? 'cry' : 'calm', hand: crying ? 'fist' : 'wave', hair: '#1a2a2a' } };
  }
  const lapR = [arm(-1, 606, 808), arm(1, 640, 806)], lapL = [arm(-1, 540, 806), arm(1, 574, 808)];
  if (t < T.v_grief) {                                                                                 // a later birth: empty hands in her lap; under his stare she lowers her eyes and turns away
    const low = ease((t - T.lower) / 0.3), away = t > T.away;
    return { ...base, flip: away, L: away ? lapL[0] : lapR[0], R: away ? lapL[1] : lapR[1], look: away ? 0.2 : 0.8, lookUp: away ? -0.7 : lerp(0.12, -0.85, low),
      tilt: away ? 0.22 : lerp(0.02, 0.14, low), eyes: low > 0.5 ? 'half' : 'open', brow: away ? -0.9 : lerp(0.7, 1.05, low), mouth: 'frown', blink: low > 0.5 ? false : undefined };
  }
  // grief: off the bench onto her knees, doubled over, her head bowed into her hands, sobbing; then (one_more) her hands go to her
  // round belly, her head comes up, a tear, her jaw sets
  const sk = ease((t - T.sink) / 0.42), K2 = C4M_KN, x = lerp(R0.x, K2.x, sk), y = lerp(R0.y, K2.y, sk) + (sk > 0 && sk < 1 ? -10 * Math.sin(sk * Math.PI) : 0), s = lerp(R0.s, K2.s, sk);
  const pose = sk < 0.5 ? 'sit' : 'kneel', dr = pose === 'kneel' ? 62 * s : 40 * s, armK = (side, tx, ty) => c4m_arm(x, y, s, side, tx, ty, dr);
  const face = ease((t - T.sink - 0.08) / 0.4), sob = t > T.sob && t < T.hand + 0.1 ? (Math.floor(t * 12) % 2 ? 1 : -1) * 1.8 : 0;
  const hand = ease((t - T.hand) / 0.36), hand2 = ease((t - T.hand - 0.16) / 0.36), bump = ease((t - T.bump) / 0.5), lift = ease((t - T.lift) / 0.45), set = ease((t - T.set) / 0.3);
  const tilt = lerp(lerp(0.22, 0.95, face), 0.04, lift), fh = c4m_faceHands(x, y, s, tilt, dr);
  let L = c4m_mix(lapL[0], armK(-1, ...fh), face), R = c4m_mix(lapL[1], armK(1, x - 36, y - 104), face);   // one hand over her face, the other arm round her waist
  if (hand > 0) L = c4m_mix(L, armK(-1, x - 54, y - 80), hand);                                          // one hand on the front of her belly
  if (hand2 > 0) R = c4m_mix(R, armK(1, x - 30, y - 94), hand2);                                        // the other on its top
  const heave = t > T.sob && t < T.hand ? 0.07 * Math.abs(Math.sin((t - T.sob) * Math.PI * 2.3)) : 0;          // each sob heaves her shoulders
  return { ...base, flip: true, pose, x, y, s, dx: sob, L, R, bow: (lerp(0.08, 0.3, face) + heave) * (1 - 0.9 * lift), drops: t > T.sob && t < T.hand, look: 0.2, lookUp: lerp(-0.8, 0.05, lift),
    tilt, eyes: lift > 0.5 ? 'half' : 'closed', brow: lerp(-0.95, 0.6, set), mouth: t > T.catchB && t < T.catchB + 0.2 ? 'O' : set > 0.5 ? 'flat' : 'frown',
    blink: false, tear: lift > 0.6, belly: bump, dots: hand2 > 0 ? [0, 1] : face > 0.5 || hand > 0 ? [0] : [] };
}
// where her hand goes to cover her face when her head is bowed by `tilt` (in her own frame, before the bow; she faces left):
// the head swings forward about the neck, the hands meet it from below, elbows down
function c4m_faceHands(x, y, s, tilt, drop) {
  const f = -1, shY = y - 290 * s + drop, npy = shY - 20 * s, tl = tilt * f, c = Math.cos(tl), sn = Math.sin(tl), rot = (vx, vy) => [vx * c - vy * sn, vx * sn + vy * c];
  const hc = rot(0, -54.5 * s), at = (lx, ly) => { const v = rot(lx * s, ly * s); return [x + hc[0] + v[0], npy + hc[1] + v[1]]; };
  return at(f * 10, 12);
}
// how dark the hall is
function c4m_dark(t) { const T = c4m_T();
  if (t < T.v_kronos_reach) return 0.42;
  if (t < T.v_shadows) return 0.46 + 0.1 * ease((t - T.reach0) / 0.8);
  if (t < T.v_watch) return 0.62;
  if (t < T.v_grief) return 0.5;
  return lerp(0.55, 0.64, ease((t - T.v_grief) / 2.2)) + 0.1 * ease((t - T.gut) / 0.25); }
// the firelight on the wall in the shadows view: 1, dipping each time a bundle is gone (a time cut), back with the next birth
function c4m_light(t) { let l = 1;
  for (let k = 0; k < 3; k++) { const a = c4m_take(k), back = k < 2 ? c4m_take(k + 1).tin : a.gone + 0.4, depth = k < 2 ? 0.82 : 0.55;
    if (t >= a.gone && t < back + 0.1) l = Math.min(l, 1 - depth * (t < back ? easeOut((t - a.gone) / 0.05) : 1 - ease((t - back) / 0.1))); }
  return l; }

// ---------- drawing the people ----------
// Kronos's narrow eyes, redrawn over the cast's (close-ups): pupils slid left toward her, heavy lids; rotation = his head tilt + lean
function c4m_kEyes(t, g, k, dim) {
  const s = k.s || C4M_K.s, f = -1, [hx, hy] = g.head, rot = ((k.tilt || 0) + (k.bow || 0)) * f, sk = mixHex(C4M_KSKIN, '#0b0b14', dim), n = k.narrow;
  X.save(); X.translate(hx, hy); X.rotate(rot);
  for (const k2 of [-1, 1]) { const ex = f * 13 * s + k2 * 20 * s, ey = 2 * s - (k.lookUp || 0) * 2 * s, h = lerp(4.6, 2.2, n) * s;
    ell(ex, 2 * s, 9.5 * s, 10 * s); X.fillStyle = sk; X.fill();
    ell(ex - (k.eyeShift || 0) * 3 * s, ey + 0.5 * s, 5.5 * s, h); X.fillStyle = DARK; X.fill();
    line(ex - 9 * s, ey - h - 1 * s + k2 * 1.2 * s, ex + 9 * s, ey - h - 1 * s - k2 * 1.2 * s, 3.4 * s, shade(C4M_KSKIN, 0.42)); }   // heavy lids slanting to the nose
  X.restore();
}
// his open hand reaching (drawn over the cast's round hand): a broad palm, four spread fingers and a thumb, pointing on along the
// line from his shoulder (from) to the hand; k 0..1 opens the fingers
function c4m_palm(h, from, s, dim, k = 1) {
  const sk = mixHex(C4M_KSKIN, '#0b0b14', dim), ol = shade(sk, 0.55), a = Math.atan2(h[1] - from[1], h[0] - from[0]), up = Math.sin(a + 1.15) < Math.sin(a - 1.15) ? 1.15 : -1.15;
  const fing = [[-0.52, 0.84], [-0.18, 1], [0.16, 0.95], [0.48, 0.78]].map(([da, l]) => [a + da * k, l]).concat([[a + up * (0.4 + 0.6 * k), 0.72]]);
  const r0 = [h[0] + Math.cos(a) * 6 * s, h[1] + Math.sin(a) * 6 * s];
  for (const pass of [0, 1]) for (const [b, l] of fing) line(r0[0], r0[1], r0[0] + Math.cos(b) * 34 * s * l, r0[1] + Math.sin(b) * 34 * s * l, pass ? 7.5 * s : 12 * s, pass ? sk : ol);
  X.save(); X.translate(h[0], h[1]); X.rotate(a); ell(4 * s, 0, 21 * s, 18 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ol; X.stroke(); X.restore();
  for (const [b, l] of fing) line(r0[0] + Math.cos(b) * 14 * s, r0[1] + Math.sin(b) * 14 * s, r0[0] + Math.cos(b) * 33 * s * l, r0[1] + Math.sin(b) * 33 * s * l, 7.5 * s, sk);
}
function c4m_drawK(t, k, dk) {
  const s = k.s || C4M_K.s, dim = 0.3 * dk;
  const draw = () => KRONOS({ t, x: k.x, y: k.y, s, flip: true, pose: k.pose, crown: 'dark', walk: k.walk, L: k.fore ? OTH_TUCK : k.L, R: k.fore ? OTH_TUCK : k.R,
    look: k.look, lookUp: k.lookUp, tilt: k.tilt, brow: k.brow, mouth: k.mouth, eyes: k.eyes, blink: k.narrow > 0.3 ? false : undefined, dim });
  const g = k.bow > 0.005 ? c4m_bow(draw, k.x, k.y, s, k.bow, -1, mixHex(C4M_KROBE, '#0b0b14', dim)) : draw();
  if (k.fore) { const gs = side => k.bow > 0.005 ? { head: [g.hands[side < 0 ? 0 : 1][0] - side * 56 * s, g.hands[side < 0 ? 0 : 1][1] - 84 * s] } : g;   // leaning: the sleeve starts at his (tilted) shoulder
    OTH_FOREARM(gs(-1), -1, { t, s, dim, fingers: k.fingers }); OTH_FOREARM(gs(1), 1, { t, s, dim, fingers: k.fingers === 'drum' ? 'still' : k.fingers }); }
  if (k.narrow > 0) c4m_kEyes(t, g, k, dim);
  if (k.palm > 0.3) { const h = g.hands[0], a = k.aim || [h[0] - 1, h[1]]; c4m_palm(h, [2 * h[0] - a[0], 2 * h[1] - a[1]], s, dim, k.palm); }   // fingers spread toward the baby
  return g;
}
// wet shine in both eyes (the tear itself is the cast's acc 'tear', under the near eye); drawn in the head's own frame (tilt + bow)
function c4m_tear(t, g, r, dim) {
  const s = r.s, f = r.flip ? -1 : 1, ey = 2 * s, rot = (r.tilt || 0) * f + (g.bowA || 0);
  X.save(); X.translate(g.head[0], g.head[1]); X.rotate(rot);
  for (const k of [-1, 1]) { const ex = f * 10 * s + k * 20 * s + f * 3 * s; circ(ex + 1.8 * s, ey - (r.lookUp || 0) * 5 * s - 1.6 * s, 1.9 * s); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); }
  X.restore();
}
// a lock of her long hair (it hangs behind Poseidon's head, pressed to her cheek): its end comes out below his hood on the right and
// hangs against her shoulder; his tiny arm comes out of the cloth on that side and closes on it (the tag's line stays above it)
function c4m_lockPts(b) { const [hx, hy] = c4m_babyGeo(b.x, b.y, C4M_BS, b.a).head; return { root: [hx + 10, hy + 6], free: [hx + 27, hy + 46], grab: [hx + 30, hy + 20] }; }
function c4m_drawLock(t, from, to, s, dim, tail) {
  const col = mixHex('#4a2a1a', '#0b0b14', dim), mx = (from[0] + to[0]) / 2 + 5 * s, my = (from[1] + to[1]) / 2 - 4 * s;
  X.lineCap = 'round'; X.strokeStyle = shade(col, 0.6); X.lineWidth = 10 * s; X.beginPath(); X.moveTo(...from); X.quadraticCurveTo(mx, my, ...to); if (tail) X.quadraticCurveTo(to[0] + 8 * s, to[1] + 16 * s, to[0] + 3 * s, to[1] + 32 * s); X.stroke();
  X.strokeStyle = col; X.lineWidth = 6.5 * s; X.stroke();
}
function c4m_drawR(t, r, dk) {
  const dim = 0.25 * dk, x = r.x + (r.dx || 0);
  const draw = () => RHEA({ t, x, y: r.y, s: r.s, flip: r.flip, pose: r.pose, L: r.L, R: r.R, look: r.look, lookUp: r.lookUp, tilt: r.tilt, eyes: r.eyes, brow: r.brow,
    mouth: r.mouth, blink: r.blink, acc: r.tear ? 'tear' : r.acc, belly: r.belly, dim });
  const g = r.bow > 0.005 ? c4m_bow(draw, x, r.y, r.s, r.bow, r.flip ? -1 : 1, mixHex(C4M_RROBE, '#0b0b14', dim), r.pose === 'kneel') : draw();
  let bg = null;
  if (r.baby && g.bowA && !r.baby.lock) { const piv = [x, r.y - (r.pose === 'kneel' ? 120 : 182) * r.s], p2 = c4m_rotP([r.baby.x, r.baby.y], piv[0], piv[1], g.bowA);   // the bundle bows with her arms
    r = { ...r, baby: { ...r.baby, x: p2[0], y: p2[1], a: r.baby.a + g.bowA } }; }
  if (r.baby) { const b = r.baby, geo = c4m_babyGeo(b.x, b.y, C4M_BS, b.a); let handTo = null;
    if (b.lock) {                                                                                     // Poseidon: the lock under his hood, his own arm drawn after
      const L = c4m_lockPts(b), bs = C4M_BS, sh = [b.x + 19, b.y - 2], rest = [sh[0] + 5, sh[1] - 3], grab = L.grab;
      const fist = b.hand === 'fist', hp = fist ? [grab[0] + b.tug, grab[1] + b.tug * 0.5] : c4m_mix(rest, grab, b.reach);
      c4m_drawLock(t, L.root, fist ? hp : L.free, r.s, dim, fist);
      bg = c4m_baby(t, b.x, b.y, C4M_BS, b.a, { ...b, hand: 'none', dim: dim * 0.6 });
      const sk = mixHex('#f2c9a6', '#0b0b14', dim * 0.6), skl = mixHex('#b08866', '#0b0b14', dim * 0.6);
      line(sh[0], sh[1], hp[0], hp[1], 9.5 * bs, skl); line(sh[0], sh[1], hp[0], hp[1], 6.5 * bs, sk); c4m_tinyHand(hp[0], hp[1], bs, fist ? 'fist' : 'open', sk, skl);
      bg = { ...bg, hand: hp };
    } else bg = c4m_baby(t, b.x, b.y, C4M_BS, b.a, { ...b, handTo, dim: dim * 0.6 });
  }
  for (const i of r.dots || []) c4m_handDot(g.hands[i][0], g.hands[i][1], r.s, mixHex(C4M_RSKIN, '#0b0b14', dim));
  if (r.belly > 0.3 && r.pose === 'kneel') { const f = r.flip ? -1 : 1, bx = x + f * 40 * r.s, by = r.y - 150 * r.s + 62 * r.s - 30 * r.s, rx = 52 * r.s * r.belly, ry = 62 * r.s * r.belly;
    X.lineCap = 'round'; X.beginPath(); X.ellipse(bx, by, rx, ry, 0, f < 0 ? Math.PI * 0.45 : -Math.PI * 0.2, f < 0 ? Math.PI * 1.2 : Math.PI * 0.55); X.lineWidth = 5 * r.s; X.strokeStyle = shade(mixHex(C4M_RROBE, '#0b0b14', dim), 0.55); X.stroke();   // the round of her belly
    X.beginPath(); X.ellipse(bx, by, rx * 0.72, ry * 0.72, 0, f < 0 ? Math.PI * 1.12 : -Math.PI * 0.42, f < 0 ? Math.PI * 1.42 : -Math.PI * 0.12); X.lineWidth = 4 * r.s; X.strokeStyle = `rgba(255,214,190,${0.28 * r.belly})`; X.stroke(); }
  if (r.tear) c4m_tear(t, g, r, dim);
  if (r.drops) { const T = c4m_T(), h = g.hands[0];                                                   // tears dropping from under her hand to the floor
    for (let i = 0; i < 3; i++) { const u = ((t - T.sob) * 1.5 + i / 3) % 1; if (t - T.sob < i / 4.5) continue; const dy = u * u * (C4M_KN.y - 8 - h[1]);
      ell(h[0] - 6 + i * 4, h[1] + 14 + dy, 3.2, 4.6); X.fillStyle = `rgba(159,208,240,${0.9 * (1 - u * 0.5)})`; X.fill(); } }
  g.baby = bg; return g;
}

// ---------- the wall (shadows view) ----------
// the torchlight thrown on the back wall (from a brazier in front, off frame): an arched patch between the torch and the sickle, as
// c4_first's (the throne stands in front of its foot)
function c4m_patch() { rr(900, 100, 350, 440, 160); }
function c4m_throneCut() { const Th = THRONE; X.rect(Th.x - 130, Th.y - 430, 260, 330); X.rect(Th.x - 160, Th.y - Th.seat - 20, 320, Th.seat + 20); X.rect(Th.x - 175, Th.y - Th.seat - 120, 40, 110); X.rect(Th.x + 135, Th.y - Th.seat - 120, 40, 110); }
// the two shadows inside the patch, staged as c4_first's (the approved read): Rhea seated on the left facing him, the bundle held up
// in the gap between them so its outline (a swaddle, a round head, a tiny waving hand) stands clear in the light; Kronos standing on
// the right. Three takes: his hands come onto the bundle, lift it high, his head tips back, the light gutters and the bundle is gone;
// the light comes back on the next bundle in her arms. On the third she pulls it back to her and gasps, and reaches after it; then he
// turns and walks out of the light, and her shadow is left alone, arms empty, head bowed
function c4m_wall(t) {
  const T = c4m_T(), S = C4M_SH, tt = twos(t), lt = c4m_light(t);
  let k = 0; for (let i = 1; i < 3; i++) if (t >= c4m_take(i).tin) k = i; const a = c4m_take(k), last = k === 2 && t > a.gone;
  X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 9000); c4m_throneCut(); X.clip('evenodd');
  const fl = 0.06 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1);
  X.save(); X.filter = 'blur(10px)'; X.globalAlpha = (0.92 + fl) * lt; c4m_patch(); X.fillStyle = '#f2c890'; X.fill();
  X.globalAlpha = 0.32 * lt; rr(882, 84, 386, 472, 176); X.fill(); X.restore();
  c4m_patch(); X.clip();                                                                              // the shadows exist only in the light
  X.filter = `brightness(0) invert(${lerp(30, 16, lt)}%) sepia(30%) blur(1.6px)`;                     // one flat tone; it fades by lightening
  const rs = S.rs, ks = S.ks, rx = S.rx, kq = rs / C4M_R.s;
  // her shadow
  const rArm = (side, tx, ty) => c4m_arm(rx, S.y, rs, side, tx, ty, 40 * rs);
  const pull = k === 2 ? ease((t - a.tin - 0.05) / 0.2) * (1 - ease((t - a.grab) / 0.12)) : 0;       // the third: she pulls it back to her chest
  const bs = 0.9, A0 = -Math.PI / 2 + 0.12;                                                          // the bundle held up on end, head up: a swaddle, a round head, a tiny hand
  const lap = [rx + 74 - 22 * pull, S.y - 172 + 6 * pull];                                           // its middle, in the gap between them, clear in the light
  const flinch = t > a.grab && t < a.grab + 0.4 ? Math.sin((t - a.grab) / 0.4 * Math.PI) : 0;
  const reachAfter = ease((t - a.lift0 - 0.06) / 0.2) * (last ? 1 - ease((t - a.gone - 0.3) / 0.4) : 1), sinkU = last ? ease((t - a.gone - 0.32) / 0.42) : 0;
  let rL = c4m_mix(rArm(-1, lap[0] - 24, lap[1] + 14), [-0.45, -0.8], reachAfter), rR = c4m_mix(rArm(1, lap[0] - 4, lap[1] + 40), [0.92, -0.62], reachAfter);
  rL = c4m_mix(rL, [-0.32, 0.6], sinkU); rR = c4m_mix(rR, [0.42, 0.6], sinkU);
  const tr = k === 2 && t > T.gasp - 0.05 && t < a.gone ? (Math.floor(t * 12) % 2 ? 1.6 : -1.6) : 0;  // she shakes as he takes the third
  const rTilt = -0.12 * pull - 0.22 * flinch - 0.12 * reachAfter * (1 - sinkU) + 0.42 * sinkU;
  const rh = RHEA({ t, x: rx + tr, y: S.y, s: rs, pose: 'sit', sil: true, hairLong: null, L: rL, R: rR, tilt: rTilt, look: 0.5, blink: false });
  ell(rh.head[0] - rh.R * 0.75, rh.head[1] + rh.R * 0.9, rh.R * 0.42, rh.R * 1.25, 0.15); X.fillStyle = '#000'; X.fill();   // her long hair down her back
  // his shadow
  const exitU = last ? ease((t - a.gone - 0.32) / 0.6) : 0, kx = lerp(S.kx, S.kx + 200, exitU);
  const kArm = (side, tx, ty) => c4m_arm(kx, S.y, ks, side, tx, ty), lift = ease((t - a.lift0) / (a.lift1 - a.lift0));
  const app = ease((t - Math.max(a.tin, a.grab - 0.3)) / Math.max(0.08, a.grab - Math.max(a.tin, a.grab - 0.3)));
  const toLap = c4m_mix([0.95, -0.12], kArm(-1, lap[0] + 18, lap[1] + 6), app), toLapR = c4m_mix(POSE.rest, kArm(1, lap[0] + 16, lap[1] + 26), app);   // his hands on its side, the head left clear
  const high = kArm(-1, kx - 78, S.y - 392 * ks), highR = kArm(1, kx - 62, S.y - 362 * ks), chest = [0.3, 0.18];
  let kL = c4m_mix(toLap, high, lift), kR = c4m_mix(toLapR, highR, lift);
  if (t > a.gone) { const down = ease((t - a.gone) / 0.3); kL = c4m_mix(high, chest, down); kR = c4m_mix(highR, [0.06, 0.3], down); }
  if (last) { const rest = ease((t - a.gone - 0.25) / 0.3); kL = c4m_mix(kL, POSE.rest, rest); kR = c4m_mix(kR, POSE.rest, rest); }
  const headBack = easeOut((t - a.H + 0.04) / 0.14) * (last ? 1 - ease((t - a.gone - 0.2) / 0.25) : 1);
  const ksh = KRONOS({ t, x: kx, y: S.y, s: ks, flip: exitU <= 0.02, sil: true, crown: 'dark', walk: exitU > 0.02 && exitU < 1 ? 3.2 : 0, L: kL, R: kR,
    tilt: -0.62 * headBack, blink: false });
  // the bundle's shadow: in her arms, lifted in his hands, gone in the dip of the light (never seen going in); a plain swaddle with a
  // tiny waving hand (bows and tufts would read as ears in silhouette)
  if (!last) {
    if (t < a.lift0) c4m_baby(t, lap[0], lap[1], bs, A0, { eyes: 'sleep', hand: 'wave' });
    else if (t < a.gone) { const [l, r2] = ksh.hands, m = [(l[0] + r2[0]) / 2 - 16, (l[1] + r2[1]) / 2 - 8]; c4m_baby(t, lerp(lap[0], m[0], lift), lerp(lap[1], m[1], lift), bs, A0, { eyes: 'sleep', hand: 'wave' }); }
  }
  X.restore();
}

// ---------- the whole hall at time t (every view draws this same world) ----------
// o: ph (which baby, for the dissolves), wall (the shadows on the wall), noK (Kronos hidden: the over-the-shoulder), shift (px: the
// background slides behind her in the last close-up, out of focus by o.blur; she and the bench stay sharp), sweep (his shadow on her)
function c4m_hall(t, o = {}) {
  const T = c4m_T(), k = c4m_k(t), r = c4m_r(t, o.ph), dk = c4m_dark(t), ph = o.ph ?? (t < T.sw1 ? 0 : t < T.sw2 ? 1 : 2), win = ph === 0 && t < T.v_kronos_reach ? 1 : 0;
  let kg = null, rg = null, swept = false; const split = !!o.shift;
  const glint = t >= T.v_shadows && t < T.v_watch ? Math.max(0, 1 - Math.abs(t - T.head[2]) / 0.25) : 0;
  X.save(); if (split) { X.translate(o.shift, o.shiftY || 0); if (o.blur > 0) X.filter = `blur(${o.blur.toFixed(1)}px)`; }
  PLACES.othrys_hall(t, { window: 'night', dark: clamp(dk + (o.bgDark || 0)), bench: split ? 0 : 1, frost: win, glint, windowSky: tt => c4m_sky(tt, win),
    back: () => {
      c4m_curtain(t, dk);
      const mg = X.createRadialGradient(470, 700, 40, 470, 700, 430); mg.addColorStop(0, `rgba(150,176,232,${0.13 * (1 - 0.4 * dk)})`); mg.addColorStop(1, 'rgba(150,176,232,0)'); X.fillStyle = mg; X.fillRect(40, 270, 860, 860);   // moonlight from the window
      dust(t, 16, `rgba(200,214,245,${0.4 * (1 - dk)})`, 300, 420, 420, 460, 6, 41);                     // dust turning in it
      if (o.wall) c4m_wall(t);
      for (const [x, sd] of [[900, 3], [1720, 7]]) { c4m_torchFx(t, x, 420, c4m_torchState(t, k, x)); c4m_moths(t, x, 420, x === 900 ? 3 : 2, sd, dk); }
    },
    cast: () => { const kd = () => { if (!o.noK) kg = c4m_drawK(t, k, clamp(dk + (o.bgDark || 0))); }, rd = () => { if (!split) rg = c4m_drawR(t, r, dk); };
      if ((k.near || 0) > 0.5 && !split) { rd(); if (o.sweep) { c4m_sweep(t, T.sweep, 520, 0.42); swept = true; } kd(); }   // he stands nearer us than her: drawn over her, his shadow under him
      else { kd(); rd(); } } });
  X.restore();
  if (split) { X.filter = 'none'; if (o.veil) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(10,8,16,${o.veil})`; X.fillRect(0, 0, W, H); X.restore(); }   // the hall behind her sinks into the dark
    X.filter = C4M_BLUR > 0 ? `blur(${C4M_BLUR}px)` : 'none'; if (typeof othBench === 'function') othBench(dk, OTH_BENCH.x); rg = c4m_drawR(t, r, dk); }
  if (o.sweep && !swept) c4m_sweep(t, T.sweep, 520, 0.42);
  return { k, r, kg, rg, bg: rg ? rg.baby : null, dk };
}
// his shadow sliding over her (a soft dark edge moving in from the right)
function c4m_sweep(t, t0, x1, a) { const u = ease((t - t0) / 0.45); if (u <= 0) return; const x = lerp(x1 + 420, x1, u);
  const g = X.createLinearGradient(x, 0, x + 160, 0); g.addColorStop(0, 'rgba(10,8,16,0)'); g.addColorStop(1, `rgba(10,8,16,${a})`); X.fillStyle = g; X.fillRect(x, -200, 3000, 2000); }
// the dissolve between two times in the same framing: B drawn, copied, A drawn, B laid over it at u
const C4M_OFF = document.createElement('canvas'); C4M_OFF.width = W; C4M_OFF.height = H;
function c4m_dissolve(drawA, drawB, u) {
  if (u <= 0) return drawA(); if (u >= 1) return drawB();
  const b = drawB(); X.filter = 'none'; const o = C4M_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.drawImage(C, 0, 0);
  const a = drawA(); X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'none'; X.globalAlpha = u; X.drawImage(C4M_OFF, 0, 0); X.restore();
  return u > 0.5 ? b : a;
}
// the name tag of the first three babies: one box in the empty wall at the top right that BUILDS: HERA types in on her name, then
// ", HADES", then ", POSEIDON" are added on their words (earlier names stay up); its line goes to the baby in her arms now; the full
// line holds until POSEIDON has been readable 1.5 s (into kronos_reach), then shrinks away
const C4M_TAG = ['HERA', ', HADES', ', POSEIDON'];
function c4m_tag(t, w) {
  const T = c4m_T(); if (t < T.tagIn || t > T.tagEnd + 0.3 || !w.bg) return;
  const at = [T.tagA0, T.tagA1, T.tagA2], n = Math.max(1, at.filter(a => t >= a).length), str = C4M_TAG.slice(0, n).join(''), pre = C4M_TAG.slice(0, n - 1).join(''), tA = at[n - 1];
  screen(); const [hx, hy] = w2s(w.bg.head[0], w.bg.head[1]), R = w.bg.R * CAM.z, bw = txtW(str, PL.font, 52) + PAD.l + PAD.r, bh = 98, bx = 1920 - SAFE_X - 60 - bw, by = 230;
  const kk = n > 1 ? kick(t - tA) : 1;
  cueIn(t, T.tagIn, T.tagEnd, bx + bw, by + bh, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    X.save(); X.translate(bx + bw, by + bh / 2); X.scale(kk, kk); X.translate(-bx - bw, -by - bh / 2);
    box(bx, by, bw, bh); TYPE = { t, t0: tA - pre.length / 34, cps: 34 }; txt(str, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; X.restore(); });
}
// over his shoulder (beat past): the back of his crowned head and his shoulder, close to the camera on the right, out of focus
function c4m_ots(t, u) {
  if (u <= 0) return; const T = c4m_T(), tt = twos(t), br = Math.sin(tt * 2.4 + 11) * 4, dx = (1 - easeOut(u)) * 600, turn = ease((t - T.away + 0.05) / 0.5) * 0.05;
  screen(); X.save(); X.filter = 'blur(6px)'; X.translate(dx, br);
  const robe = '#22252e', hair = '#0d0c11', crown = '#2c2c36', skin = '#3a2e26', rim = 'rgba(255,176,96,.42)';
  P([[1330, 1120], [1356, 900], [1430, 800], [1560, 732], [1700, 702], [1990, 690], [1990, 1120]]); X.fillStyle = robe; X.fill();
  X.lineWidth = 9; X.strokeStyle = rim; X.beginPath(); X.moveTo(1352, 1080); X.lineTo(1362, 900); X.quadraticCurveTo(1420, 790, 1560, 734); X.stroke();   // torchlight on the edge of his shoulder
  rr(1640, 560, 124, 200, 40); X.fillStyle = skin; X.fill();
  X.save(); X.translate(1716, 470); X.rotate(-turn);
  circ(0, 0, 200); X.fillStyle = hair; X.fill(); ell(-6, 150, 130, 60); X.fill();
  P([[-176, -96], [-182, -236], [-92, -164], [0, -272], [92, -164], [182, -236], [176, -96]]); X.fillStyle = crown; X.fill();
  X.lineWidth = 9; X.strokeStyle = rim; X.beginPath(); X.arc(0, 0, 196, Math.PI * 0.66, Math.PI * 1.3); X.stroke();
  X.beginPath(); X.moveTo(-178, -100); X.lineTo(-184, -232); X.stroke();
  X.restore(); X.restore();
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c4m_f = (z, x, y) => [z, x / 1920, y / 1080];
const C4M_F = {
  hera: [c4m_f(2.6, 638, 716), c4m_f(2.7, 640, 713)],                 // medium: Rhea on the bench, the baby on her knees, the night window behind
  poseidon: [c4m_f(5.0, 624, 702), c4m_f(5.25, 626, 702)],            // close: Poseidon at her cheek, his fist in her hair
  kronos_reach: [c4m_f(1.4, 1000, 578), c4m_f(1.4, 880, 578)],       // two-shot: the throne (and the whole sickle above it) right, the bench left; a slow pan with him
  shadows: [c4m_f(2.2, 1090, 320)],                                   // the wall: the firelit patch, the torch left, the sickle right
  watch: [c4m_f(4.0, 1290, 664), c4m_f(4.3, 1281, 668)],             // close: Kronos leaning in
  past: [c4m_f(2.0, 720, 700), c4m_f(2.05, 716, 702)],                // over his shoulder: Rhea across the hall on her bench
  grief: [c4m_f(2.85, 730, 770), c4m_f(2.6, 740, 760)],              // medium, slow pull-out: Rhea on her knees, the throne a dark shape behind (bg slid in)
  one_more: [c4m_f(3.4, 640, 785), c4m_f(3.5, 638, 786)],            // close: her face and her hands on her belly; the throne slid in behind, blurred
};
const c4m_k3 = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c4_more.hera', (t, V) => {                                       // + beat poseidon ("and Poseidon followed")
  const T = c4m_T(), F = C4M_F, cm = () => camPath(t, [c4m_k3(V.t, F.hera[0]), c4m_k3(T.b_pos - 0.02, F.hera[1]), c4m_k3(T.b_pos + 0.5, F.poseidon[0]), c4m_k3(V.t1, F.poseidon[1])]);
  const u1 = ease((t - T.dis1) / T.disD), u2 = ease((t - T.dis2) / T.disD);
  const at = ph => () => { cm(); const w = c4m_hall(t, { ph }); if (ph === 2) c4m_flicker(t, 640, 690, 150, 0.12); return w; };
  const w = u2 > 0 ? c4m_dissolve(at(1), at(2), u2) : c4m_dissolve(at(0), at(1), u1);
  c4m_tag(t, w);
});
VIEW('c4_more.kronos_reach', (t, V) => {
  const T = c4m_T(), F = C4M_F.kronos_reach, hh = t > T.reach0 ? handheld(t, lerp(0, 1.8, ease((t - T.reach0) / 0.5)), 3) : [0, 0];
  camPath(t, [c4m_k3(V.t, F[0]), c4m_k3(T.walk0, F[0]), c4m_k3(T.walk1 + 0.2, F[1]), c4m_k3(V.t1, [F[1][0] * 1.012, F[1][1], F[1][2]])], hh[0], hh[1]);
  const w = c4m_hall(t, { sweep: true });
  c4m_tag(t, w);                                                                                      // the names' tag finishing its 1.5 s hold
});
VIEW('c4_more.shadows', (t, V) => {
  const T = c4m_T(), F = C4M_F.shadows[0], hh = handheld(t, 1.8, 5);
  let sx = hh[0], sy = hh[1]; T.head.forEach((h, i) => { const [a, b] = shake(t - h, i === 2 ? 10 : 7); sx += a; sy += b; });
  camPath(t, [c4m_k3(V.t, F), c4m_k3(V.t1, [F[0] * 1.02, F[1], F[2]])], sx, sy);
  c4m_hall(t, { wall: true, noK: true });                                                            // (he stands by her bench, below this frame)
});
VIEW('c4_more.watch', (t, V) => {                                      // + beat past ("Not one of them got past him")
  const T = c4m_T(), F = C4M_F, wu = clamp((t - T.whip) / (T.whip1 - T.whip)), hh = t > T.whip1 ? handheld(t, 1.2, 9) : handheld(t, 0.8, 2);
  C4M_BLUR = wu > 0 && wu < 1 ? 16 * Math.sin(wu * Math.PI) : 0;
  camPath(t, [c4m_k3(V.t, F.watch[0]), c4m_k3(T.lean, F.watch[0]), c4m_k3(T.whip, F.watch[1]), c4m_k3(T.whip1, F.past[0]), c4m_k3(V.t1, F.past[1])], hh[0], hh[1]);
  if (C4M_BLUR > 0) X.filter = `blur(${C4M_BLUR.toFixed(1)}px)`;
  const w = c4m_hall(t, { noK: t > T.whip + 0.22 });
  X.filter = 'none'; C4M_BLUR = 0;
  if (t < T.whip + 0.1 && w.kg) c4m_flicker(t, w.kg.head[0] + 20, w.kg.head[1] + 8, 110, 0.16);
  c4m_ots(t, (t - T.whip - 0.12) / 0.35);
});
VIEW('c4_more.grief', (t, V) => {                                      // + beat one_more ("And she was pregnant again")
  const T = c4m_T(), F = C4M_F, mv = ease((t - T.b_more) / 0.5), d = t - T.b_more - 0.5, settle = d > 0 ? 0.03 * Math.exp(-5 * d) * Math.sin(11 * d) : 0;
  const [z, fx, fy] = camKeys(t, [c4m_k3(V.t, F.grief[0]), c4m_k3(T.b_more - 0.02, F.grief[1]), c4m_k3(T.b_more + 0.5, F.one_more[0]), c4m_k3(V.t1, F.one_more[1])]);
  cam(z * (1 + settle), fx, fy);
  const w = c4m_hall(t, { shift: lerp(-360, -490, mv), shiftY: 50 * mv, blur: lerp(2.5, 7, mv), bgDark: 0.1, veil: lerp(0.34, 0.22, mv) });   // the throne slid in behind her (a long-lens cheat)
  if (mv > 0.3 && w.rg) c4m_flicker(t, w.rg.head[0] + 30, w.rg.head[1] + 10, 120, 0.13 * (1 - 0.7 * ease((t - T.gut) / 0.25)));
});

SHOT('c4_more', {
  plan(S) {
    const T = c4m_T();
    sfx(T.tagIn, 'pop-explainer', 0.28); typeTicks(C4M_TAG[0], T.tagA0, 34, 0.2);                    // the name tag
    typeTicks(C4M_TAG[1], T.tagA1, 34, 0.18); typeTicks(C4M_TAG[2], T.tagA2, 34, 0.18);              // a name added on each new baby
    sfx(T.cooH - 0.15, 'newborn-coo', 0.85);                                                          // Hera coos on "Hera" (her mouth opens)
    sfx(T.cooD - 0.15, 'newborn-coo', 0.75);                                                          // Hades coos on "Hades"
    sfx(T.cooP - 0.15, 'newborn-coo', 0.95);                                                          // Poseidon coos on "Poseidon"
    sfx(T.rise - 0.08, 'stone-holds', 0.6); sfx(T.rise, 'robes-rustle', 1.0);                         // the throne creaks, he heaves up
    sfx(T.turn - 0.02, 'robes-rustle', 0.8);                                                          // she turns her shoulder to him
    sfx(T.cry - 0.2, 'newborn-whimper', 1.2);                                                         // Poseidon cries as she clutches him
    c4m_steps().forEach((s2, i) => sfx(s2, 'footstep-stone', i === 2 ? 0.75 : 0.6));                 // his steps across the hall
    T.head.forEach((h, i) => sfx(h - 0.7, 'drum-impact-subtle', [0.55, 0.62, 0.72][i]));              // three low drums, one for each head-back (the hit is 0.7 s in)
    sfx(T.gasp - 0.16, 'gasp-female-astonished', 0.45);                                               // her shadow's gasp on "one after another"
    for (const d of [0.08, 0.3, 0.52]) sfx(T.v_watch + d, 'poke-tap', 0.22);                           // his fingers drum the armrest
    sfx(T.lean - 0.06, 'stone-holds', 0.85);                                                          // the throne creaks as he leans in
    sfx(T.away, 'robes-rustle', 0.6);                                                                 // she turns away under his stare
    sfx(T.knees - 0.14, 'body-fall-sand', 0.32);                                                      // her knees on the stone floor
    sfx(T.sob - 1.0, 'woman-sob-quiet', 1.3);                                                         // her sob (it starts 1 s into the file), shoulders shaking
    sfx(T.catchB - 0.25, 'breath-catch-hold', 1.0);                                                   // her breath catches as she lifts her head, then held
    sfx(T.gut, 'lamp-gutter-out', 0.9);                                                               // the torches gutter low
  },
  amb: [{ name: 'stone-hall', gain: 0.3 }, { name: 'fire-crackle', gain: 0.14 }, { name: 'wind-blowing', gain: 0.1 }],
});
