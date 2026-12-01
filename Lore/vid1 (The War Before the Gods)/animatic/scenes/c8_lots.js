// c8_lots (olympus_peak, bright day after the war), script v2.1: "With the old gods locked away, the world had to be shared out. In
// Homer's version, the three brothers drew lots for it. Zeus drew the sky, and Poseidon the sea. Hades got the dark below. Hades did
// not ask for a second draw. The earth and Olympus stayed shared by all three. In Hesiod's version, Gaia urged the gods to make Zeus
// their king, and they did. Zeus kept his promise, and gave honours to every god who had fought for him."
// Round 2 (30 Nov), rebuilt on v2.1. Set: PLACES.olympus_peak's near SUMMIT set (view 'summit', people at s 0.55) for every view but
// [urge], which is the war-landscape PLANE (Olympus whole, the gods tiny on its top, Gaia's face in its slope).
// Summit layout (left to right): the path from the valleys tops out at OLYS.edge (520); Styx and her four children stand in the front
// row (x 410-650); the new white-and-gold throne on a low snowy crag (step 700-752, platform 752-905, Zeus sits at 845 facing LEFT,
// the bolt in his right hand behind him); Hestia 950, Demeter 1010, Hera 1070 near the throne; the boulder with the upturned BRONZE
// helmet at 1450: Hades left of it (1330, facing right), Poseidon behind it (1450), Zeus right of it (1560, facing left).
// Views: peak (wide: they gather; Styx's family climbs the path; Zeus sets the helmet upside down on the rock on "shared out"; far
// Othrys smoking) | lots (medium, settle; stone tag HOMER · THE ILIAD; three hands in at once on "drew lots", rattle; fists out) |
// tokens (insert: Zeus's palm opens on the bolt token and he holds it up, the sky flickers; pan: Poseidon's opens on the wave, he
// turns it in his fingers; Hades watches deadpan) | hades (close-up push in: his palm opens on a black stone, deadpan, one slow
// blink; on "second draw" he tucks it into his belt; Poseidon turns his head to him: "hmm") | shared (wide: the clouds part on the
// green earth below, the brothers turn to look; up at the peak on "Olympus"; a nod between the three) | urge (the plane: snow slides
// off Olympus's slope and Gaia's face wakes there, nods; the gods look down at her, then turn up to Zeus walking to the throne; stone
// tag HESIOD · THEOGONY) | throne (low angle, crane up: Zeus, wreathed, sits on "king", bolt up, the gods bow round him) | honours
// (wide: Styx steps up first and takes her gold token from his hand; he tosses one to each child; Victory flies up holding hers high;
// + beat honours2: small gods climb the last of the path, catch theirs; Zeus leans down to the smallest; soft cheers).
// Layout: 1 word times, 2 the world (props, people as pure functions of t), 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c8l_t = null;
function c8l_T() {
  if (c8l_t) return c8l_t;
  const sh = TL.shots.find(s => s.id === 'c8_lots'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, locked: w('locked away'), world: w('the world had'), shared: w('shared out'), homer: w("In Homer's"), brothers: w('three brothers'),
    drew: w('drew lots'), lots: w('lots for'), it: w('for it'), zeus: w('Zeus drew the sky'), drew2: w('drew the sky'), sky: w('the sky'), pos: w('Poseidon the sea'),
    sea: w('the sea'), hades: w('Hades got'), dark: w('dark below'), did: w('did not ask'), second: w('second draw'), earth: w('The earth and'), olympus: w('Olympus stayed'),
    shared2: w('shared by'), all3: w('all three'), hesiod: w("In Hesiod's"), gaia: w('Gaia urged'), gods: w('the gods to'), their: w('their king'), king: w('king'),
    did2: w('and they did'), kept: w('Zeus kept'), promise: w('his promise'), honours: w('honours'), every: w('every god'), god: w('god who'), fought: w('fought for him') };
  T.sky += 0.08; T.sea += 0.08;                                         // "the sky" / "the sea": land on the noun, not "the"
  for (const n of ['peak', 'lots', 'tokens', 'hades', 'shared', 'urge', 'throne', 'honours']) { const v = view(n); T['v_' + n] = v.t; T['e_' + n] = v.t1; }
  T.b_h2 = view('honours').beats.find(b => b.v === 'honours2').t;
  // peak: Zeus carries the helmet in and sets it upside down on the rock on "shared out"
  T.zArrive = T.t0 + 2.55; T.lift = T.shared - 0.55; T.set = T.shared + 0.08; T.setOff = T.set + 0.3;
  // lots
  T.card0 = T.homer + 0.04; T.card1 = T.e_lots - 0.3; T.reach = T.drew - 0.1; T.fist = T.it + 0.02; T.back0 = T.it + 0.08; T.back1 = T.back0 + 0.45;
  // tokens
  T.zUp = T.zeus - 0.04; T.zOpen = T.drew2 + 0.02; T.zHigh = T.sky - 0.05; T.zLow = T.pos + 0.05;
  T.pUp = T.pos - 0.05; T.pOpen = T.sea - 0.12; T.pTurn = T.sea + 0.12; T.zNod = T.sea + 0.12; T.zStep0 = T.sea + 0.3; T.zStep1 = T.zStep0 + 0.55;
  // hades
  T.hUp = T.hades + 0.02; T.hOpen = T.dark + 0.02; T.hBlink = T.did + 0.1; T.tuck0 = T.second - 0.04; T.tuck1 = T.tuck0 + 0.3; T.tucked = T.tuck1 + 0.12; T.glance = T.second + 0.02;
  // shared
  T.turn = T.earth + 0.05; T.gap0 = T.earth - 0.05; T.gap1 = T.earth + 0.75; T.zBack0 = T.earth + 0.08; T.zBack1 = T.zBack0 + 0.75; T.up = T.olympus + 0.05; T.nod = T.all3 + 0.05;
  // urge (the plane)
  T.reveal = T.hesiod + 0.05; T.card2 = T.hesiod + 0.04; T.card2e = T.e_urge - 0.3; T.urged = w('urged'); T.gOpen = T.urged + 0.02; T.gNod = T.urged + 0.15; T.look2 = T.gods + 0.02;
  T.zWalk0 = T.hesiod + 0.25; T.zWalk1 = T.e_urge - 0.12;
  // throne
  T.bow = T.their - 0.02; T.sit0 = T.king - 0.18; T.sit1 = T.king + 0.06; T.boltUp = T.king; T.rise = T.did2 + 0.18; T.zNod2 = T.did2 + 0.06;
  // honours: Styx's token from his hand on "his promise"; one tossed to each child; Victory flies up holding hers high on "honours"
  T.sUp0 = T.v_honours + 0.05; T.sUp1 = T.kept + 0.25; T.give = T.promise - 0.02; T.sBow = T.give + 0.12; T.sDown0 = T.give + 0.55; T.sDown1 = T.sDown0 + 0.55;
  T.toss = [T.give + 0.32, T.give + 0.56, T.give + 0.8, T.give + 1.04];     // Zeal, Victory, Power, Force (flight 0.36 s)
  T.fly0 = T.honours - 0.02; T.fly1 = T.fly0 + 0.95;
  // honours2: two small gods catch theirs on the last of the slope; Zeus leans down to the smallest on "fought for him"; soft cheers
  T.vtoss = [T.b_h2 + 0.3, T.b_h2 + 0.62]; T.lean0 = T.fought - 0.3; T.hand = T.fought + 0.05; T.cheer = T.fought + 0.02;
  return (c8l_t = T);
}

// ---------- 2. the world ----------
const C8L = { s: 0.55, ps: 0.29, Z: 1560, P: 1450, H: 1330, Hb: 1290, Pthr: 1235, Hthr: 1305, seatX: 845, standX: 828, plat: 845, stepY: 862 };
const C8L_ROCK = { x: 1450, top: 815 }, C8L_HELM = { x: 1450, y: 782 };   // the boulder and the upturned helmet's centre on it
const C8L_SIS = [{ f: 'HESTIA', x: 950, x2: 995, seed: 101 }, { f: 'DEMETER', x: 1010, x2: 1060, seed: 102 }, { f: 'HERA', x: 1070, x2: 1125, seed: 103 }];
const C8L_STYX = { x: 650, s: 0.51, x0: 236 };
const C8L_KIDS = [   // c6_styx's children (scaled with Styx): [cast index, front-row x, s, hair, hairLong, start x on the path]
  { id: 'zeal', i: 0, x: 520, s: 0.29, hair: '#6a2a18', x0: 128 }, { id: 'victory', i: 1, x: 578, s: 0.27, hair: '#8a5a22', hairLong: '#8a5a22', x0: 178 },
  { id: 'power', i: 2, x: 464, s: 0.32, hair: '#1a1a1a', x0: 70 }, { id: 'force', i: 3, x: 408, s: 0.31, hair: '#202024', hairLong: '#202024', x0: 12 }];
// the small gods from the far valleys (c6_call's C6C_SG: 5 meadow nymph = the smallest, 0 river god, 1 oak nymph, 4 old god with a staff)
// walk keys [seconds after the [throne] view starts, x] (were typed as 901.27..907.9 s; the 1 Dec held beats moved the words)
const C8L_VG = [{ i: 5, s: 0.34, rel: [[0, 70], [5.68, 726]] }, { i: 0, s: 0.5, rel: [[0.23, -40], [6.43, 498]] },
  { i: 1, s: 0.47, rel: [[0.53, -110], [6.63, 410]] }, { i: 4, s: 0.48, rel: [[0.73, -230], [6.33, 345]] }];
C8L_VG.forEach(V => Object.defineProperty(V, 'keys', { get() { const t = c8l_T().v_throne; return V.rel.map(([d, x]) => [t + d, x]); } }));
const C8L_GOLD = '#e8c048';
const c8l_gy = x => OLYS_Y(x);
const c8l_front = x => OLYS_Y(x) + 62;
// keyframes [[t, v], ...] eased between; constant outside
function c8l_k(t, keys) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], ease((t - a[0]) / Math.max(1e-3, b[0] - a[0]))); }
  return keys[keys.length - 1][1]; }
function c8l_lin(t, keys) { if (t <= keys[0][0]) return keys[0][1];   // linear (a steady walk)
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], clamp((t - a[0]) / Math.max(1e-3, b[0] - a[0]))); }
  return keys[keys.length - 1][1]; }
const c8l_bump = (t, t0, d) => Math.sin(Math.PI * clamp((t - t0) / d));
const c8l_hold = (t, a, b, e = 0.25) => clamp((t - a) / e) * (1 - clamp((t - b) / e));
const c8l_frown = (v, flip) => (flip ? v : -v);                          // god(): brow sign flips with the facing (CAST note)
const c8l_speed = (fx, t) => Math.abs(fx(t + 0.04) - fx(t - 0.04)) / 0.08;
const c8l_walkRate = (sp, s) => (sp > 10 ? clamp(sp / (85 * s), 1.4, 3.6) : 0);
// [px, py] arm pose (arm lengths) that puts the hand of god(x, y, s) at world (tx, ty); side -1 = the screen-left hand (L)
function c8l_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
function c8l_mix(a, b, u) { const A = poseOf(a), B = poseOf(b); return [lerp(A[0], B[0], u), lerp(A[1], B[1], u)]; }
// a body bow / lean: the figure drawn twice, below the pivot upright and above it rotated about it (c6_styx's c6s_bow, pivot given)
const c8l_rotP = (p, cx, cy, a) => [cx + (p[0] - cx) * Math.cos(a) - (p[1] - cy) * Math.sin(a), cy + (p[0] - cx) * Math.sin(a) + (p[1] - cy) * Math.cos(a)];
function c8l_bow(draw, x, py, s, ang, f, robe) {
  if (Math.abs(ang) < 0.01) return draw();
  X.save(); X.beginPath(); X.rect(x - 400 * s, py - 2, 800 * s, 1000); X.clip(); draw(); X.restore();
  circ(x, py, 62 * s); X.fillStyle = robe; X.fill();
  X.save(); X.translate(x, py); X.rotate(ang * f); X.translate(-x, -py); X.beginPath(); X.rect(x - 500 * s, py - 1200, 1000 * s, 1202); X.clip(); const g = draw(); X.restore();
  const a = ang * f; return { ...g, head: c8l_rotP(g.head, x, py, a), hands: g.hands.map(h => c8l_rotP(h, x, py, a)), mouth: c8l_rotP(g.mouth, x, py, a), top: c8l_rotP([g.head[0], g.top], x, py, a)[1] };
}
function c8l_dot(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
function c8l_sparkle(x, y, r, d, col = '#fff2b0') {                    // a small star burst (d = seconds since it started)
  if (d < 0 || d > 0.55) return; const a = 1 - d / 0.55, k = 0.6 + d * 2;
  for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4 + 0.3; line(x + Math.cos(an) * r * 0.6 * k, y + Math.sin(an) * r * 0.6 * k, x + Math.cos(an) * r * 1.35 * k, y + Math.sin(an) * r * 1.35 * k, r * 0.2, col, a); }
}

// --- props ---
// the bronze helmet (a Corinthian helmet seen from the front: round crown, the T-shaped slit between the cheek guards, the eye holes,
// the nose guard, a red horsehair crest). rot 0 = upright (carried); C8L_HUP = tipped upside down on the rock: the neck hole opens
// upward (a dark oval) and the crest spills down the rock's side. (x, y) its centre, k scale
const C8L_HK = 0.72, C8L_HUP = Math.PI - 0.22;
function c8l_helmet(x, y, k, rot) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(k, k); X.lineJoin = 'round'; X.lineCap = 'round';
  const br = '#c8923e', ink = '#5a3816', hair = '#b0302a', dk = '#2a1c10';
  X.beginPath(); X.moveTo(-8, -44); X.bezierCurveTo(-4, -70, 40, -76, 62, -52); X.bezierCurveTo(74, -36, 70, -14, 62, 0); X.bezierCurveTo(58, -22, 48, -40, 8, -42); X.closePath();   // the crest
  X.fillStyle = hair; X.fill(); X.lineWidth = 3.5; X.strokeStyle = '#5a1410'; X.stroke();
  for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(2 + i * 6, -50 - i * 3); X.quadraticCurveTo(40, -66 + i * 4, 58 + i * 2, -40 + i * 8); X.lineWidth = 2; X.strokeStyle = '#7a1c16'; X.stroke(); }
  X.beginPath(); X.moveTo(-36, 34); X.lineTo(-38, -6); X.bezierCurveTo(-38, -36, -20, -46, 0, -46); X.bezierCurveTo(20, -46, 38, -36, 38, -6); X.lineTo(36, 34); X.lineTo(16, 46); X.lineTo(6, 46); X.lineTo(6, 8);
  X.lineTo(-6, 8); X.lineTo(-6, 46); X.lineTo(-16, 46); X.closePath(); X.fillStyle = br; X.fill(); X.lineWidth = 4; X.strokeStyle = ink; X.stroke();
  P([[-30, 2], [-8, -2], [-6, 10], [-26, 12]]); X.fillStyle = dk; X.fill(); P([[30, 2], [8, -2], [6, 10], [26, 12]]); X.fill();   // the eye holes
  rr(-4, -6, 8, 24, 3); X.fillStyle = br; X.fill(); X.lineWidth = 2.5; X.strokeStyle = ink; X.stroke();                     // the nose guard
  if (Math.abs(rot) > 1.5) { ell(0, 44, 26, 6); X.fillStyle = dk; X.fill(); }                                                 // the neck hole, open to the sky
  X.beginPath(); X.moveTo(-28, -30); X.quadraticCurveTo(0, -44, 26, -32); X.lineWidth = 4; X.strokeStyle = '#f2cf8a'; X.stroke();   // sun on the crown
  X.restore();
}
// the low boulder the helmet sits on
function c8l_rock() {
  const { x, top } = C8L_ROCK, y = c8l_gy(x) + 2;
  P([[x - 78, y], [x - 70, top + 20], [x - 46, top + 2], [x - 10, top - 4], [x + 30, top], [x + 62, top + 14], [x + 80, y]]); X.fillStyle = '#7a8092'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#4a4e5c'; X.stroke();
  P([[x - 70, top + 20], [x - 46, top + 2], [x - 10, top - 4], [x + 30, top], [x + 62, top + 14], [x + 40, top + 12], [x + 8, top + 8], [x - 30, top + 12]]); X.fillStyle = '#f2f6fb'; X.fill();   // snow on its top
  line(x - 40, y - 26, x - 12, y - 40, 3, '#5a6070'); line(x + 24, y - 20, x + 46, y - 34, 3, '#5a6070');
}
// the lots inside the upturned helmet: clay discs at its opening
function c8l_lotsIn(t, n) { const { x, y } = C8L_HELM; for (let i = 0; i < n; i++) { const lx = x - 8 + i * 8 + Math.sin(twos(t) * 3 + i) * 0.6, ly = y - 42 * C8L_HK - (i % 2) * 2; ell(lx, ly, 5, 2.2); X.fillStyle = '#d9c39a'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#6a5232'; X.stroke(); } }
// a lot: clay disc with a sign (bolt | wave), or a gold honour token; spin 0..1 turns it in the fingers (edge-on at 0.5)
function c8l_token(x, y, r, sym, spin = 0) {
  const wx = Math.max(0.14, Math.abs(Math.cos(spin * Math.PI)));
  X.save(); X.translate(x, y); X.scale(wx, 1); X.lineJoin = 'round';
  if (sym === 'stone') {                                                                                           // Hades's lot: a black stone
    P([[-r * 1.1, 0], [-r * 0.7, -r * 0.9], [r * 0.3, -r * 1.05], [r * 1.1, -r * 0.3], [r * 0.9, r * 0.7], [-r * 0.2, r * 0.95], [-r * 0.95, r * 0.6]]); X.fillStyle = '#141218'; X.fill(); X.lineWidth = r * 0.2; X.strokeStyle = '#9a92a8'; X.stroke();
    ell(-r * 0.35, -r * 0.45, r * 0.32, r * 0.15, -0.5); X.fillStyle = 'rgba(170,170,200,.6)'; X.fill(); X.restore(); return; }
  circ(0, 0, r); X.fillStyle = sym === 'gold' ? C8L_GOLD : '#dcc69c'; X.fill(); X.lineWidth = r * 0.14; X.strokeStyle = sym === 'gold' ? '#8a6a18' : '#6a5232'; X.stroke();
  const face = wx > 0.35 && Math.cos(spin * Math.PI) > 0;
  if (sym === 'gold') { circ(0, 0, r * 0.62); X.lineWidth = r * 0.1; X.strokeStyle = '#b08a28'; X.stroke(); line(-r * 0.4, -r * 0.42, r * 0.05, -r * 0.62, r * 0.14, '#fff4c0'); }
  else if (face && sym === 'bolt') { P([[r * 0.12, -r * 0.82], [-r * 0.42, r * 0.06], [0, r * 0.06], [-r * 0.16, r * 0.82], [r * 0.46, -r * 0.16], [r * 0.06, -r * 0.16]]); X.fillStyle = '#f2c020'; X.fill(); X.lineWidth = r * 0.09; X.strokeStyle = '#7a5a08'; X.stroke(); }
  else if (face && sym === 'wave') { X.lineCap = 'round'; X.beginPath(); X.moveTo(-r * 0.72, r * 0.28); X.quadraticCurveTo(-r * 0.4, -r * 0.42, 0, r * 0.04); X.quadraticCurveTo(r * 0.36, r * 0.46, r * 0.7, -r * 0.22); X.lineWidth = r * 0.2; X.strokeStyle = '#2a6aa8'; X.stroke();
    X.beginPath(); X.moveTo(-r * 0.58, r * 0.62); X.quadraticCurveTo(-r * 0.24, r * 0.22, r * 0.12, r * 0.52); X.lineWidth = r * 0.13; X.stroke(); }
  else if (!face && sym !== 'gold') { line(-r * 0.4, 0, r * 0.4, 0, r * 0.1, '#a8916a'); }                          // its blank back
  X.restore();
}
// an open hand (palm up, fingers spread toward the facing side f) or a fist (open 0), over god()'s round hand at (x, y)
function c8l_hand(x, y, s, open, f, skin) {
  const ol = shade(skin, 0.55), R = 17 * s; X.save(); X.lineCap = 'round';
  if (open > 0.05) for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + f * (0.25 + i * 0.34) * (0.4 + 0.6 * open), L = R * (0.55 + 0.75 * open) * (i === 0 || i === 3 ? 0.85 : 1);
    const bx = x + Math.cos(a) * R * 0.6, by = y + Math.sin(a) * R * 0.6; line(bx, by, bx + Math.cos(a) * L, by + Math.sin(a) * L, 9.5 * s, ol); line(bx, by, bx + Math.cos(a) * L, by + Math.sin(a) * L, 6.5 * s, skin); }
  { const a = Math.PI / 2 + f * (1.0 - 0.6 * open), bx = x + Math.cos(a) * R * 0.5, by = y + Math.sin(a) * R * 0.5, L = R * 0.7; line(bx, by, bx + Math.cos(a) * L, by + Math.sin(a) * L, 10 * s, ol); line(bx, by, bx + Math.cos(a) * L, by + Math.sin(a) * L, 7 * s, skin); }   // thumb
  ell(x, y, R * (1 + 0.12 * open), R * (1 - 0.18 * open)); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ol; X.stroke();
  if (open < 0.3) for (let i = 0; i < 3; i++) { const kx = x + f * R * 0.55, ky = y - R * 0.45 + i * R * 0.45; circ(kx, ky, R * 0.26); X.fillStyle = skin; X.fill(); X.lineWidth = 2.5 * s; X.stroke(); }   // knuckles of a fist
  X.restore();
}
// the new throne on its low snowy crag (white marble, gold trim; its back on the RIGHT: the king sits facing left)
function c8l_crag(t) {
  const x0 = 690, x1 = 918, top = C8L.plat, g = c8l_gy(800) + 2, st = C8L.stepY;
  P([[x0, g + 4], [x0 + 6, st + 4], [752, st + 2], [752, top + 2], [x1 - 6, top + 2], [x1 + 6, g + 4]]); X.fillStyle = '#7a8092'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#4a4e5c'; X.stroke();   // the rock
  line(760, g - 8, 790, top + 16, 3, '#5a6070'); line(860, g - 4, 884, top + 20, 3, '#5a6070');
  rr(700, st - 4, 56, 9, 3); X.fillStyle = '#f4f2ea'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#9a9484'; X.stroke();           // the marble step
  rr(748, top - 5, 166, 10, 3); X.fill(); X.stroke(); line(752, top + 3, 910, top + 3, 2.5, C8L_GOLD);                          // the marble platform, gold edge
  const bx = 866, sy = 800, bw = 48, btop = 628;
  X.beginPath(); X.moveTo(bx, top - 2); X.lineTo(bx, btop + 20); X.quadraticCurveTo(bx, btop, bx + bw / 2, btop - 6); X.quadraticCurveTo(bx + bw, btop, bx + bw, btop + 20); X.lineTo(bx + bw, top - 2); X.closePath();
  X.fillStyle = '#f6f4ec'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#8a8474'; X.stroke();                                              // the tall rounded back
  X.beginPath(); X.moveTo(bx + 7, sy - 8); X.lineTo(bx + 7, btop + 22); X.quadraticCurveTo(bx + 7, btop + 6, bx + bw / 2, btop + 2); X.quadraticCurveTo(bx + bw - 7, btop + 6, bx + bw - 7, btop + 22); X.lineTo(bx + bw - 7, sy - 8); X.lineWidth = 3.5; X.strokeStyle = C8L_GOLD; X.stroke();
  circ(bx + bw / 2, btop + 34, 12); X.fillStyle = C8L_GOLD; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#8a6a18'; X.stroke();          // a gold sun disc
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(bx + bw / 2 + Math.cos(a) * 14, btop + 34 + Math.sin(a) * 14, bx + bw / 2 + Math.cos(a) * 19, btop + 34 + Math.sin(a) * 19, 3, C8L_GOLD); }
  circ(bx + bw / 2, btop - 10, 6); X.fillStyle = C8L_GOLD; X.fill();                                                                      // the finial
  rr(800, 764, 18, top - 766, 4); X.fillStyle = '#f2efe6'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#8a8474'; X.stroke();               // the armrest at the front
  circ(809, 764, 10); X.fillStyle = C8L_GOLD; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#8a6a18'; X.stroke();
  rr(818, sy, 66, top - sy - 2, 4); X.fillStyle = '#efece2'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#8a8474'; X.stroke();                // the seat block
  rr(814, sy - 7, 72, 10, 4); X.fillStyle = '#3f6fb0'; X.fill(); line(818, sy + 6, 882, sy + 6, 2.5, C8L_GOLD);                              // a blue cushion, gold band
  for (const lx of [822, 870]) { rr(lx - 4, top - 18, 8, 16, 2); X.fillStyle = C8L_GOLD; X.fill(); }                                         // gold feet
  const gl = Math.max(0, Math.sin(twos(t) * 1.3)); if (gl > 0.85) { X.save(); X.globalAlpha = (gl - 0.85) * 5; c8l_sparkle(bx + bw / 2, btop - 10, 6, 0.2); X.restore(); }   // the finial catches the sun
}

// --- the setting's life (summit set) ---
// far Othrys still smoking: grey plumes rising from its summit, leaning right in the wind (inside olySummit's far layer coordinates)
function c8l_smoke(t, farX, hz) {
  const k = 0.9, sx = farX, sy = hz + 10 - 296 * k;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) { const u = ((t * 0.07 + i / 12 + j * 0.31) % 1), px = sx - 30 + j * 30 + u * u * 230 + Math.sin(t * 0.8 + i + j) * 8, py = sy - u * 330, r = (12 + u * 46) * k;
    X.fillStyle = `rgba(${52 + j * 8},${48 + j * 6},${58 + j * 6},${0.5 * (1 - u) * Math.min(1, u * 6)})`; circ(px, py, r); X.fill(); }
}
// a hole in the cloud sea at the left: the green earth far below (layer 0.45); u 0..1 how far it has opened
function c8l_earthGap(t, u) {
  if (u <= 0.02) return; const cx = 170, cy = 806, rx = 470 * u, ry = 84 * u, tt = twos(t);
  X.save(); ell(cx, cy, rx, ry); X.clip();
  { const g = X.createLinearGradient(0, cy - ry, 0, cy + ry); g.addColorStop(0, '#8ab06a'); g.addColorStop(1, '#5e8a46'); X.fillStyle = g; X.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry); }
  for (let i = 0; i < 9; i++) { const fx = cx - 360 + i * 88, fy = cy - 40 + (i % 3) * 26; P([[fx, fy], [fx + 70, fy - 8], [fx + 84, fy + 18], [fx + 10, fy + 24]]); X.fillStyle = ['#a8b85a', '#7ea24e', '#c8b860'][i % 3]; X.fill(); }   // fields
  X.strokeStyle = '#9cc8e8'; X.lineWidth = 6; X.beginPath(); X.moveTo(cx - 420, cy + 30); X.bezierCurveTo(cx - 200, cy - 10, cx - 60, cy + 50, cx + 120, cy + 6); X.bezierCurveTo(cx + 260, cy - 30, cx + 320, cy + 20, cx + 420, cy - 6); X.stroke();   // a river
  X.save(); X.setLineDash([6, 18]); X.lineDashOffset = -tt * 20; X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 2; X.stroke(); X.restore();
  for (let i = 0; i < 16; i++) { const x = cx - 380 + rnd(i * 3 + 9) * 760, y = cy - 50 + rnd(i * 5 + 9) * 100, r = 5 + 3 * rnd(i); circ(x + Math.sin(tt * 1.4 + i), y, r); X.fillStyle = i % 3 ? '#3e6a2e' : '#4e7a36'; X.fill(); }   // trees
  X.restore();
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, px = cx + Math.cos(a) * rx * 1.02, py = cy + Math.sin(a) * ry * 1.05;   // the cloud rim round the hole
    olyPuff(px + Math.sin(t * 0.3 + i) * 6, py, 52 + 20 * rnd(i), 18 + 6 * rnd(i * 3), 'rgba(250,252,255,.95)', null); }
}
// wisps of cloud blowing across the summit (banners of cloud in the wind), low on the snow, never across faces
function c8l_wisps(t) { for (let i = 0; i < 5; i++) { const x = ((rnd(i * 7) * 2600 - t * (60 + 30 * rnd(i))) % 2600 + 2600) % 2600 - 400, y = 930 + rnd(i * 3) * 110, w = 220 + 140 * rnd(i * 5);
  X.save(); X.translate(x, y); X.scale(1, 0.18); const g = X.createRadialGradient(0, 0, 4, 0, 0, w); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = g; X.fillRect(-w, -w, 2 * w, 2 * w); X.restore(); } }

// --- the people (near summit coordinates) ---
// ZEUS: { x, y, sortY, flip, pose, L, R, ... } at t
function c8l_zX(t) { const T = c8l_T(); return c8l_k(t, [[T.t0, 1772], [T.zArrive, C8L.Z], [T.zStep0, C8L.Z], [T.zStep1, 1665], [T.zBack0, 1665], [T.zBack1, 1585], [T.zWalk0, 1585], [T.zWalk1, C8L.standX]]); }
function c8l_zeus(t) {
  const T = c8l_T(), s = C8L.s, x = t >= T.sit1 ? C8L.seatX : t >= T.sit0 ? lerp(C8L.standX, C8L.seatX, ease((t - T.sit0) / (T.sit1 - T.sit0))) : c8l_zX(t);
  const sp = c8l_speed(c8l_zX, t), dir = Math.sign(c8l_zX(t + 0.05) - c8l_zX(t - 0.05)), onCrag = x < 912 && x > 750;
  const seated = t >= T.sit0 + 0.1, y = onCrag ? C8L.plat : x <= 752 && x > 698 ? C8L.stepY : c8l_gy(x) + 2, drop = seated ? 40 * s : 0;
  const flip = sp > 10 ? dir < 0 : !(t > T.zStep1 - 0.2 && t < T.zBack0);          // faces left (toward his brothers, the throne, the gods); right while stepping back
  const A = (tx, ty) => c8l_arm(x, y, s, -1, tx, ty, drop), jig = (Math.sin(twos(t) * 26) * 3);
  let L = 'rest', R = [0.35, -0.42], eyes = 'open', mouth = 'flat', brow = c8l_frown(0.15, flip), look = 0, lookUp = 0, tilt = 0, lean = 0, open = 0, token = null, helm = null;
  if (t < T.v_lots) {                                                    // peak: he carries the helmet in and sets it upside down on the rock
    const hx0 = A(x - 30, 800), set = A(C8L_HELM.x + 6, 762);
    L = poseAt(t, [[0, [0.12, 0.92]], [T.lift, set], [T.setOff + 0.05, 'rest']], 0.35);
    lookUp = t > T.lift - 0.2 && t < T.setOff ? -0.7 : t > T.locked && t < T.locked + 1.1 ? 0.25 : 0; look = t > T.locked && t < T.locked + 1.1 ? 0.8 : 0;
    mouth = t > T.set ? 'smile' : 'flat'; brow = c8l_frown(t > T.locked && t < T.locked + 1.1 ? 0.6 : 0.15, flip);
    if (t < T.set) helm = { held: true };
  } else if (t < T.v_tokens) {                                           // lots: a look at Poseidon; the reach on "drew lots"; a fist
    L = poseAt(t, [[0, 'rest'], [T.reach, A(C8L_HELM.x + 14, 770)], [T.fist, 'fist']], 0.3);
    if (t > T.reach + 0.3 && t < T.fist) L = [L[0] + jig / (150 * s), L[1]];
    look = t > T.brothers && t < T.reach ? 0.8 : 0; lookUp = t > T.reach && t < T.fist + 0.3 ? -0.8 : 0; mouth = t > T.brothers - 0.1 && t < T.reach ? 'smile' : 'flat';
  } else if (t < T.v_hades) {                                            // tokens: his palm opens on the bolt; he holds it up by his face
    L = poseAt(t, [[0, 'fist'], [T.zUp, A(1518, 714)], [T.zHigh, A(1505, 676)], [T.zLow, A(1516, 712)], [T.zStep0 - 0.08, 'fist']], 0.3);
    open = clamp((t - T.zOpen) / 0.3) * (1 - clamp((t - T.zStep0 + 0.15) / 0.15)); token = { sym: 'bolt', spin: 0, open };
    lookUp = t > T.zUp && t < T.zHigh ? -0.6 : t >= T.zHigh && t < T.pos ? 0.05 : 0; look = t > T.pos && t < T.zStep0 ? 0.8 : 0;
    eyes = t > T.sky && t < T.sky + 0.6 ? 'big' : 'open'; mouth = t > T.sky - 0.05 ? 'smile' : 'flat'; brow = c8l_frown(t > T.sky ? -0.4 : 0.15, flip);
    tilt = 0.18 * c8l_bump(t, T.zNod, 0.35);
    if (t > T.zStep0 - 0.08) token = null;
  } else if (t < T.v_urge) {                                             // shared: he steps back in, sweeps a hand over the earth, looks up, nods
    L = poseAt(t, [[0, 'rest'], [T.turn + 0.25, [0.95, 0.02]], [T.up, [0.5, 0.55]], [T.nod, 'rest']], 0.4);
    lookUp = t > T.up && t < T.nod ? 0.75 : 0; tilt = t > T.up && t < T.nod ? -0.14 : 0.22 * c8l_bump(t, T.nod, 0.45); mouth = t > T.turn ? 'smile' : 'flat';
    brow = c8l_frown(-0.3, flip);
  } else if (t < T.v_throne) {                                           // urge: he looks down at Gaia, then walks to the throne
    lookUp = t > T.reveal && t < T.look2 ? -0.9 : 0.2; tilt = t > T.reveal && t < T.zWalk0 + 0.3 ? 0.25 : 0; mouth = 'flat'; brow = c8l_frown(0.3, flip);
  } else {                                                               // throne + honours (seated from "king")
    const sx = C8L.seatX, sy = C8L.plat, AS = (tx, ty) => c8l_arm(sx, sy, s, -1, tx, ty, 40 * s), rest = [0.32, 0.48];
    if (!seated) { L = 'rest'; R = [0.35, -0.42]; }
    else {
      const seq = [[0, rest], [T.kept - 0.05, AS(770, 724)], [T.give + 0.2, AS(786, 716)]];
      T.toss.forEach(tt => seq.push([tt - 0.22, AS(806, 694)], [tt - 0.02, AS(768, 712)]));
      seq.push([T.toss[3] + 0.3, rest]);
      T.vtoss.forEach(tt => seq.push([tt - 0.22, AS(806, 694)], [tt - 0.02, AS(768, 712)]));
      seq.push([T.lean0, AS(744, 742)], [T.cheer + 0.9, AS(748, 738)]);
      L = poseAt(t, seq, 0.22);
      R = poseAt(t, [[0, [0.3, -0.36]], [T.boltUp - 0.05, 'up'], [T.boltUp + 0.85, [0.3, -0.36]]], 0.3);
    }
    eyes = 'open'; mouth = t > T.king - 0.3 ? 'smile' : 'flat'; brow = c8l_frown(t > T.king ? -0.35 : 0.2, true);
    lookUp = t < T.king ? -0.3 : t > T.kept && t < T.sDown0 ? -0.35 : t > T.lean0 ? -0.55 : -0.1;
    tilt = 0.2 * c8l_bump(t, T.zNod2, 0.45) + (t > T.lean0 ? 0.2 * ease((t - T.lean0) / 0.3) : 0);
    lean = (t > T.kept - 0.1 && t < T.sDown0 ? 0.12 * c8l_hold(t, T.kept - 0.1, T.sDown0 - 0.1, 0.3) : 0) + (t > T.lean0 ? 0.26 * ease((t - T.lean0) / 0.35) : 0);
  }
  const pose = seated ? 'sit' : 'stand', walk = !seated && sp > 10 ? c8l_walkRate(sp, s) : 0;
  return { x, y, sortY: onCrag || x <= 752 ? 882 : y, s, flip, pose, L, R, eyes, mouth, brow, look, lookUp, tilt, lean, walk, open, token, helm, wreath: t >= T.v_throne, seated };
}
// POSEIDON: walks in from the right, stands behind the helmet facing Zeus; on "second draw" turns his head to Hades
function c8l_pX(t) { const T = c8l_T(); return c8l_k(t, [[T.t0 + 0.35, 1812], [T.world + 0.35, C8L.P], [T.zWalk0 + 0.6, C8L.P], [T.e_urge - 0.2, C8L.Pthr]]); }
function c8l_pos(t) {
  const T = c8l_T(), s = C8L.s, x = c8l_pX(t), sp = c8l_speed(c8l_pX, t), dir = Math.sign(c8l_pX(t + 0.05) - c8l_pX(t - 0.05));
  const y = c8l_gy(x) + 2 - 14 * clamp(1 - Math.abs(x - C8L.P) / 70) * (t < T.v_urge ? 1 : 0);
  let flip = sp > 10 ? dir < 0 : t < T.world + 0.5 ? true : t < T.glance ? false : t > T.nod - 0.05 && t < T.nod + 0.7 ? false : true;
  const A = (tx, ty) => c8l_arm(x, y, s, 1, tx, ty), jig = Math.sin(twos(t) * 23 + 1) * 3;
  let R = 'rest', L = 'rest', eyes = 'open', mouth = 'flat', brow = c8l_frown(0, flip), look = 0, lookUp = 0, tilt = 0, open = 0, token = null, spin = 0;
  if (t < T.v_tokens) {
    R = poseAt(t, [[0, 'rest'], [T.reach, A(C8L_HELM.x + 4, 768)], [T.fist, 'fist']], 0.3); if (t > T.reach + 0.3 && t < T.fist) R = [R[0] + jig / (150 * s), R[1]];
    mouth = t > T.brothers - 0.1 ? 'smile' : 'flat'; look = t > T.brothers && t < T.reach ? 0.8 : 0; lookUp = t > T.reach && t < T.fist + 0.3 ? -0.8 : 0;
    if (t < T.v_lots) { lookUp = t > T.lift - 0.2 && t < T.setOff ? -0.6 : 0; mouth = t > T.set ? 'smile' : 'flat'; }
  } else if (t < T.v_shared) {                                           // tokens + hades
    R = poseAt(t, [[0, 'fist'], [T.pUp, A(1488, 708)], [T.glance - 0.2, A(1492, 722)], [T.glance + 0.1, 'rest']], 0.3);
    open = clamp((t - T.pOpen) / 0.28) * (1 - clamp((t - T.glance + 0.35) / 0.2));
    spin = t > T.pTurn ? clamp((t - T.pTurn) / 0.9) * 2 : 0;                            // he turns the wave token in his fingers (twice over)
    if (t > T.pOpen - 0.05 && t < T.glance - 0.15) token = { sym: 'wave', spin, open };
    eyes = t > T.sky && t < T.sky + 0.5 ? 'big' : 'open'; mouth = t > T.sky && t < T.sky + 0.5 ? 'O' : 'smile';
    lookUp = t > T.pUp && t < T.glance ? -0.7 : 0; look = t < T.pos ? 0.6 : 0;
    if (t > T.glance) { eyes = 'half'; mouth = 'smile'; tilt = -0.08; brow = c8l_frown(-0.3, flip); }      // an amused look at his brother
  } else if (t < T.v_urge) {
    mouth = 'smile'; lookUp = t > T.up && t < T.nod ? 0.7 : 0; tilt = t > T.up && t < T.nod ? -0.12 : 0.2 * c8l_bump(t, T.nod + 0.05, 0.45);
    R = t > T.turn && t < T.up ? [0.4, 0.1] : 'rest';
  } else {
    lookUp = t > T.reveal && t < T.look2 ? -0.9 : 0.3; tilt = t > T.reveal && t < T.look2 ? 0.25 : 0; mouth = t > T.look2 ? 'smile' : 'flat';
  }
  const bow = t > T.v_throne ? 0.32 * c8l_hold(t, T.bow, T.rise, 0.3) : 0; if (bow > 0.15) eyes = 'closed';
  return { x, y, sortY: y, s, flip, L, R, eyes, mouth, brow, look, lookUp, tilt, walk: sp > 10 ? c8l_walkRate(sp, s) : 0, open, token, bow };
}
// HADES: walks in from the left; the black stone; tucks it into his belt; deadpan throughout (no random blinks)
function c8l_hX(t) { const T = c8l_T(); return c8l_k(t, [[T.t0 + 0.15, 1108], [T.t0 + 2.05, C8L.H], [T.back0, C8L.H], [T.back1, C8L.Hb], [T.zWalk0 + 0.8, C8L.Hb], [T.e_urge - 0.3, C8L.Hthr]]); }
function c8l_hades(t) {
  const T = c8l_T(), s = C8L.s, x = c8l_hX(t), sp = c8l_speed(c8l_hX, t), y = c8l_gy(x) + 2;
  const flip = t > T.turn + 0.06;                                        // faces right (the helmet) until he turns to look out over the earth
  const A = (tx, ty) => c8l_arm(x, y, s, 1, tx, ty), jig = Math.sin(twos(t) * 21 + 2) * 3;
  let R = 'rest', L = 'rest', eyes = 'half', mouth = 'flat', brow = 0, look = 0, lookUp = 0, tilt = 0, open = 0, stone = 0, belt = t > T.tucked;
  if (t < T.v_tokens) {
    R = poseAt(t, [[0, 'rest'], [T.reach, A(C8L_HELM.x - 12, 770)], [T.fist, 'fist']], 0.3); if (t > T.reach + 0.3 && t < T.fist) R = [R[0] + jig / (150 * s), R[1]];
    look = t > T.brothers && t < T.reach ? 0.8 : 0; lookUp = t > T.reach && t < T.fist + 0.3 ? -0.8 : 0;
    if (t < T.v_lots) lookUp = t > T.lift - 0.2 && t < T.setOff ? -0.6 : 0;
  } else if (t < T.v_shared) {                                           // tokens: fist at his chest, watching; hades: the stone, the tuck
    R = poseAt(t, [[0, 'fist'], [T.hUp, A(1352, 742)], [T.tuck0, A(x + 30, 768)], [T.tucked + 0.08, 'rest']], 0.3);
    open = clamp((t - T.hOpen) / 0.3) * (1 - clamp((t - T.tuck0) / 0.2)); stone = t > T.hOpen - 0.02 && t < T.tuck1 ? 1 - clamp((t - T.tuck1 + 0.12) / 0.12) : 0;
    lookUp = t > T.hUp && t < T.tuck1 + 0.1 ? -0.85 : 0; look = t < T.hades ? 0.4 : 0;
    if (t > T.hBlink && t < T.hBlink + 0.38) eyes = 'closed';                       // one slow deadpan blink on "did not ask"
    if (t > T.sky + 0.1 && t < T.sky + 0.3) eyes = 'closed';                        // a blink at Zeus's flicker
  } else if (t < T.v_urge) {
    lookUp = t > T.up && t < T.nod ? 0.4 : 0; tilt = 0.08 * c8l_bump(t, T.nod + 0.12, 0.4);   // the smallest nod
    if (t > T.turn + 1.4 && t < T.turn + 1.62) eyes = 'closed';
  } else {
    lookUp = t > T.reveal && t < T.look2 ? -0.9 : 0.25; tilt = t > T.reveal && t < T.look2 ? 0.22 : 0;
    if (t > T.v_honours + 1.6 && t < T.v_honours + 1.82) eyes = 'closed';
  }
  const bow = t > T.v_throne ? 0.16 * c8l_hold(t, T.bow + 0.12, T.rise, 0.3) : 0;
  return { x, y, sortY: y, s, flip, L, R, eyes, mouth, brow, look, lookUp, tilt, walk: sp > 10 ? c8l_walkRate(sp, s) : 0, open, stone, belt, bow };
}
// the sisters near the throne
function c8l_sis(t, i) {
  const T = c8l_T(), S = C8L_SIS[i], x = c8l_k(t, [[T.zWalk0 + 0.4 + i * 0.1, S.x], [T.zWalk1 - 0.2, S.x2]]), y = c8l_gy(x) - 6 + (i % 2) * 3;
  let flip = t < T.world ? t > T.locked - 0.1 : t > T.v_urge - 0.05 ? true : t > T.turn + 0.1 * i && t < T.up ? true : false;   // left to far Othrys, right to the draw, left to the earth and the throne
  const sxf = tt => c8l_k(tt, [[T.zWalk0 + 0.4 + i * 0.1, S.x], [T.zWalk1 - 0.2, S.x2]]), ssp = c8l_speed(sxf, t); if (ssp > 10) flip = false;
  let eyes = 'open', mouth = 'flat', brow = 0, lookUp = 0, look = 0, tilt = 0, L = 'rest', R = 'rest';
  if (t < T.world) { brow = c8l_frown(t > T.locked ? 0.6 : 0, flip); lookUp = t > T.locked ? 0.3 : 0; }
  else if (t < T.v_shared) { mouth = i === 0 ? 'smile' : 'flat'; lookUp = t > T.reach && t < T.fist ? -0.4 : 0; tilt = i === 1 ? 0.1 * c8l_hold(t, T.reach, T.fist + 0.4) : 0;
    if (i === 0) { L = poseAt(t, [[0, 'rest'], [T.reach - 0.1, 'fist'], [T.fist + 0.4, 'rest']]); R = L; } }
  else if (t < T.v_urge) { mouth = 'smile'; lookUp = t > T.up && t < T.nod ? 0.6 : 0;
    if (i === 1) { R = poseAt(t, [[0, 'rest'], [T.turn + 0.2, 'fist'], [T.nod + 0.3, 'rest']]); } }            // Demeter: a hand to her heart at the green earth
  else { lookUp = t > T.reveal && t < T.look2 ? -0.9 : t < T.v_throne ? 0.35 : 0; tilt = t > T.reveal && t < T.look2 ? 0.25 : 0;
    mouth = i === 2 ? 'flat' : t > T.v_honours ? 'smile' : 'flat'; brow = c8l_frown(i === 2 ? 0.35 : 0, flip); }
  const bow = t > T.v_throne ? (i === 2 ? 0.4 : 0.34) * c8l_hold(t, T.bow + 0.08 * i, T.rise + 0.05 * i, 0.3) : 0; if (bow > 0.15) eyes = 'closed';
  return { ...S, x, y, sortY: y, s: 0.53, walk: c8l_walkRate(ssp, 0.53), flip, L, R, eyes, mouth, brow, look, lookUp, tilt, bow };
}
// STYX: up the path to the front row; in [honours] up onto the throne's step for her token, a bow, back down
function c8l_sX(t) { const T = c8l_T(); return c8l_k(t, [[T.t0, C8L_STYX.x0], [T.t0 + 3.2, C8L_STYX.x], [T.sUp0, C8L_STYX.x], [T.sUp1, 726], [T.sDown0, 726], [T.sDown1, C8L_STYX.x]]); }
function c8l_pathY(x, xe, ye, dz = 4) { const yp = c8l_gy(x) + dz; return lerp(yp, ye, ease((x - (xe - 170)) / 170)); }   // along the path, then out to the front-row spot
function c8l_styx(t) {
  const T = c8l_T(), s = C8L_STYX.s, x = c8l_sX(t), sp = c8l_speed(c8l_sX, t), dir = Math.sign(c8l_sX(t + 0.05) - c8l_sX(t - 0.05));
  const onStep = t > T.sUp0 && t < T.sDown1, u = onStep ? (t < T.sDown0 ? ease((t - T.sUp0) / (T.sUp1 - T.sUp0)) : 1 - ease((t - T.sDown0) / (T.sDown1 - T.sDown0))) : 0;
  const y = onStep ? lerp(c8l_front(C8L_STYX.x) - 2, C8L.stepY, u) : t < T.t0 + 3.3 ? c8l_pathY(x, C8L_STYX.x, c8l_front(C8L_STYX.x) - 2) : c8l_front(C8L_STYX.x) - 2;
  let flip = sp > 10 ? dir < 0 : t > T.turn && t < T.up ? true : false;
  if (onStep && t > T.sDown0) flip = false;                                          // she backs down still facing him
  const A = (tx, ty) => c8l_arm(x, y, s, 1, tx, ty);
  let R = 'rest', L = 'rest', mouth = 'smile', eyes = 'open', lookUp = 0.2, tilt = 0, brow = 0, look = 0;
  if (t > T.v_honours) { R = poseAt(t, [[0, 'rest'], [T.give - 0.35, A(790, 718)], [T.give + 0.3, [0.35, 0.42]]], 0.3); lookUp = 0.75; }
  if (t > T.v_urge && t < T.v_throne) { lookUp = t > T.reveal && t < T.look2 ? -0.9 : 0.5; }
  const bow = (t > T.v_throne ? 0.3 * c8l_hold(t, T.bow + 0.05, T.rise, 0.3) : 0) + 0.34 * c8l_hold(t, T.sBow, T.sDown0 + 0.1, 0.25); if (bow > 0.15) eyes = 'closed';
  return { x, y, sortY: onStep ? 881.5 : y, s, flip, L, R, eyes, mouth, brow, look, lookUp, tilt, walk: sp > 10 ? c8l_walkRate(sp, s) : 0, bow, has: t > T.give + 0.05 };
}
function c8l_kX(t, K) { const T = c8l_T(); return c8l_k(t, [[T.t0, K.x0], [T.t0 + 3.0 + K.i * 0.12, K.x]]); }
function c8l_kid(t, k) {
  const T = c8l_T(), K = C8L_KIDS[k], s = K.s, x = c8l_kX(t, K), sp = c8l_speed(tt => c8l_kX(tt, K), t);
  let y = t < T.t0 + 3.6 ? c8l_pathY(x, K.x, c8l_front(K.x) + 4) : c8l_front(K.x) + 4;
  const ts = T.toss[k], catchT = ts + 0.36;
  let lift = 0, spread = 0.2, flap = 0, flip = t > T.turn && t < T.up && K.id !== 'victory' ? true : false;
  let R = 'rest', L = 'rest', mouth = 'flat', eyes = 'open', lookUp = 0.3, look = 0, tilt = 0, brow = 0;
  if (K.id === 'zeal') { brow = c8l_frown(0.5, flip); }
  if (K.id === 'force') { brow = c8l_frown(0.75, flip); mouth = 'frown'; }
  if (K.id === 'power' || K.id === 'victory') mouth = 'smile';
  if (t > T.turn && t < T.up && K.id === 'zeal') R = [0.95, -0.15];               // Zeal points at the green earth
  if (t > T.v_urge && t < T.v_throne) lookUp = t > T.reveal && t < T.look2 ? -0.9 : 0.5;
  if (t > T.v_honours) {                                                 // catch: hand up before, token in it after; a smile and a hop
    R = poseAt(t, [[0, 'rest'], [ts - 0.25, 'up'], [catchT + 0.4, [0.45, 0.25]]], 0.25); lookUp = t < catchT + 0.3 ? 0.8 : 0.2;
    if (t > catchT) { mouth = 'smile'; eyes = t < catchT + 0.5 ? 'big' : 'open'; brow = 0; }
    y -= 8 * c8l_bump(t, catchT + 0.05, 0.28);
    if (t > T.cheer && K.id !== 'force') { L = poseAt(t, [[T.cheer, 'rest'], [T.cheer + 0.05, 'cheer']], 0.3); }
    if (t > T.cheer && K.id === 'force') { L = poseAt(t, [[T.cheer, 'rest'], [T.cheer + 0.05, 'fist']], 0.3); mouth = 'smile'; }
  }
  if (K.id === 'victory') {                                              // small wings; she flies up holding her token high on "honours"
    if (t < T.t0 + 3.2) { lift = 10 + 6 * Math.sin(t * 6); spread = 0.55; flap = Math.max(0, Math.sin(twos(t) * 22)); }
    if (t > T.fly0 && t < T.fly1 + 0.6) { const u = clamp((t - T.fly0) / (T.fly1 - T.fly0)); lift = Math.sin(Math.min(1, u * 1.6) * Math.PI / 2) * 70 * (1 - ease((t - T.fly1) / 0.6)); spread = 0.85; flap = Math.max(0, Math.sin(twos(t) * 26)); R = 'up'; }
    if (t > T.v_throne && t < T.rise) spread = 0.1;
  }
  const bow = t > T.v_throne ? 0.28 * c8l_hold(t, T.bow + 0.1 + k * 0.04, T.rise, 0.3) : 0; if (bow > 0.15) eyes = 'closed';
  return { ...K, x, y: y - lift, ground: y, sortY: y, s, flip, L, R, eyes, mouth, brow, look, lookUp, tilt, walk: lift < 2 && sp > 10 ? c8l_walkRate(sp, s) : 0, lift, spread, flap, bow, has: t > catchT };
}
// the small gods from the far valleys: up the path (left) toward the throne
function c8l_vX(t, k) { return c8l_lin(t, C8L_VG[k].keys); }
function c8l_vg(t, k) {
  const T = c8l_T(), V = C8L_VG[k], s = V.s, x = c8l_vX(t, k), sp = c8l_speed(tt => c8l_vX(tt, k), t), last = V.keys[1][0];
  const onStep = k === 0 && x > 698, y = onStep ? lerp(c8l_gy(698) + 8, C8L.stepY, clamp((x - 698) / 24)) : x < OLYS.edge ? c8l_gy(x) + 4 : c8l_gy(x) + 8;
  const ct = k === 0 ? T.hand + 0.05 : k <= 2 ? T.vtoss[k - 1] + 0.36 : 99;
  let R = 'rest', L = 'rest', mouth = 'flat', eyes = 'open', lookUp = 0.4, tilt = 0;
  if (k === 0) R = poseAt(t, [[0, 'rest'], [T.lean0 - 0.1, 'up'], [ct + 0.6, [0.4, 0.3]]], 0.25);
  else if (k <= 2) R = poseAt(t, [[0, 'rest'], [ct - 0.55, k === 1 ? 'hold' : 'up'], [ct + 0.3, [0.3, 0.6]]], 0.25);
  if (t > ct) { mouth = 'smile'; eyes = t < ct + 0.5 ? 'big' : 'open'; }
  if (t > T.cheer && k !== 0 && k !== 1) { L = poseAt(t, [[T.cheer, 'rest'], [T.cheer + 0.05, k === 3 ? 'wave' : 'cheer']], 0.3); mouth = 'smile'; }
  if (k === 0 && t > T.cheer + 0.4) { mouth = 'smile'; tilt = -0.1; }
  const bounce = sp > 10 && k === 0 ? Math.abs(Math.sin(twos(t) * 9)) * 5 : 0;                // the smallest skips
  return { i: V.i, x, y: y - bounce, sortY: onStep ? 881.5 : y, s, flip: false, L, R, eyes, mouth, lookUp, tilt, walk: sp > 10 ? c8l_walkRate(sp, s) : 0, has: t > ct, ct, vis: t < last + 99 };
}
// small-god drawing: c6_call's c6c_SMALLGOD when loaded, else a copy of its data and details
const C8L_SG = [
  { robe: '#4a7896', belt: '#2e5068', skin: '#c8ac8c', hair: '#5a7a8a', beard: '#7a9aa8', beardLen: 1.3, beardLow: 1, seed: 171 },
  { robe: '#5e6e34', belt: '#6a4a2a', skin: '#dcbc94', hair: '#4a3a1e', hairLong: '#4a3a1e', seed: 172 },
  { tunic: '#c8b48c', skin: '#d4a47c', hair: '#3a2618', seed: 173 },
  { robe: '#a6977e', belt: '#7a6a52', skin: '#e2ba94', hair: '#2a1a12', hairLong: '#2a1a12', seed: 174 },
  { tunic: '#9a8a68', skin: '#c49a7a', hair: '#d8d2c8', beard: '#d8d2c8', beardLen: 0.8, beardLow: 1, seed: 175 },
  { robe: '#c8a0b8', belt: '#8a6a8a', skin: '#ecc6a2', hair: '#8a5226', hairLong: '#8a5226', seed: 176 } ];
function c8l_SMALLGOD(i, o) {
  if (typeof c6c_SMALLGOD === 'function') return c6c_SMALLGOD(i, o);
  const d = C8L_SG[i], g = god({ ...d, ...o }), [hx, hy] = g.head, R = g.R, s = o.s, tt = twos(o.t);
  if (i === 0) { X.lineCap = 'round'; X.strokeStyle = '#4a8a3a'; X.lineWidth = 6 * s; for (let k = -2; k <= 2; k++) { const bx = hx + k * R * 0.34, by = hy - R * 0.78 + Math.abs(k) * R * 0.14; X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx + k * 6 * s, by - 34 * s, bx + k * 16 * s + Math.sin(tt * 2 + k) * 3 * s, by - 58 * s); X.stroke(); } }
  if (i === 1) for (const k of [-0.75, -0.28, 0.22, 0.7]) { X.save(); X.translate(hx + k * R, hy - R * 0.84 + Math.abs(k) * R * 0.3); X.rotate(k * 0.9); X.fillStyle = k > 0 ? '#3e6a26' : '#4e7a2e'; for (const j of [-1, 0, 1]) { ell(j * 8 * s, -Math.abs(j) * 1.6 * s, 6.7 * s, 5.1 * s); X.fill(); } X.restore(); }
  if (i === 5) for (const [k, c] of [[-0.62, '#f4c8d8'], [0, '#ffffff'], [0.62, '#f4c8d8']]) { const fx = hx + k * R, fy = hy - R * 0.9 + Math.abs(k) * R * 0.25; for (let p = 0; p < 5; p++) { circ(fx + Math.cos(p * 1.26) * 6 * s, fy + Math.sin(p * 1.26) * 6 * s, 5 * s); X.fillStyle = c; X.fill(); } circ(fx, fy, 4 * s); X.fillStyle = '#f4d860'; X.fill(); }
  if (i === 4 && o.staff !== false) { const [px, py] = g.hands[1]; line(px + 2 * s, py - 46 * s, px + 8 * s, o.y + 2, 10 * s, '#6a4a2a'); c8l_dot(px, py, s, d.skin); }
  return g;
}
// Victory's small wings: c6_styx's c6s_wings when loaded, else a copy
function c8l_wings(x, sy, s, spread, flap, flip) {
  if (typeof c6s_wings === 'function') return c6s_wings(x, sy, s, spread, flap, flip);
  X.save(); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const L = (130 + 120 * spread) * s; X.save(); X.translate(x + k * 22 * s, sy + 18 * s); X.rotate(-k * (0.62 - 0.5 * spread + flap * 0.4)); X.scale(k, 1);
    P([[0, 0], [L * 0.35, -L * 0.42], [L * 0.75, -L * 0.62], [L, -L * 0.58], [L * 0.86, -L * 0.36], [L * 0.94, -L * 0.24], [L * 0.7, -L * 0.1], [L * 0.76, L * 0.02], [L * 0.45, L * 0.06], [L * 0.2, L * 0.16]]);
    X.fillStyle = '#f6e9b8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#b8963a'; X.stroke(); for (const u of [0.45, 0.65, 0.82]) line(L * u * 0.6, -L * u * 0.2, L * u, -L * u * 0.48, 3 * s, '#d8bc6a'); X.restore(); }
  X.restore();
}

// --- drawing the people (o.k = scale factor and o.map = position mapping for the plane; near: identity) ---
const C8L_ZSKIN = '#e8c09a', C8L_PSKIN = '#d8b090', C8L_HSKIN = '#c8b8a8';
function c8l_drawZeus(t, z, M) {
  const [x, y] = M(z.x, z.y), s = z.s * M.k, f = z.flip ? -1 : 1, drop = z.seated ? 40 * s : 0;
  const draw = () => ZEUS({ t, x, y, s, flip: z.flip, pose: z.pose, L: z.L, R: z.R, eyes: z.eyes, mouth: z.mouth, brow: z.brow, look: z.look, lookUp: z.lookUp, tilt: z.tilt, walk: z.walk, wreath: z.wreath ? '#d8a93a' : undefined });
  const hipY = y - 150 * s + drop, g = z.lean ? c8l_bow(draw, x, hipY - 10 * s, s, z.lean, f, '#efe9dc') : draw();
  // the bolt, always in his right hand (hands[1])
  const [bx, by] = g.hands[1], up = z.R === 'up' || (Array.isArray(z.R) && z.R[1] < -0.7);
  BOLT(t, bx, by + 2 * s, s * 1.15, up ? 0.08 : 0.22, { flare: z.flare ?? 0.3 }); c8l_dot(bx, by, s, C8L_ZSKIN);
  const [lx, ly] = g.hands[0];
  if (z.helm) c8l_helmet(lx, ly + 36 * M.k * C8L_HK, M.k * C8L_HK, 0.1);                        // the helmet hangs from his hand by its crown
  if (z.token) { const r = 8 * M.k; c8l_hand(lx, ly, s, z.token.open, f, C8L_ZSKIN); if (z.token.open > 0.35) c8l_token(lx + f * 1 * M.k, ly - 12 * M.k * z.token.open, r, 'bolt', z.token.spin); }
  return g;
}
function c8l_drawBro(t, b, who, M) {
  const [x, y] = M(b.x, b.y), s = b.s * M.k, f = b.flip ? -1 : 1, fn = who === 'P' ? POSEIDON : HADES, robe = who === 'P' ? '#2a7a72' : '#22202a';
  const draw = () => fn({ t, x, y, s, flip: b.flip, L: b.L, R: b.R, eyes: b.eyes, blink: who === 'P', mouth: b.mouth, brow: b.brow, look: b.look, lookUp: b.lookUp, tilt: b.tilt, walk: b.walk });
  const g = b.bow ? c8l_bow(draw, x, y - 182 * s, s, b.bow, f, robe) : draw(), sk = who === 'P' ? C8L_PSKIN : C8L_HSKIN, [hx, hy] = g.hands[1];
  if (who === 'P' && b.token) { c8l_hand(hx, hy, s, b.token.open, f, sk); if (b.token.open > 0.35) c8l_token(hx + f * 1 * M.k, hy - 12 * M.k * b.token.open, 8 * M.k, 'wave', b.token.spin); }
  if (who === 'H') {
    if (b.open > 0 || b.stone > 0) { c8l_hand(hx, hy, s, b.open, f, sk); if (b.stone > 0 && b.open > 0.3) { X.save(); X.translate(hx, hy - 11 * M.k * b.open); X.scale(b.stone, b.stone); c8l_token(0, 0, 8 * M.k, 'stone'); X.restore(); } }
    if (b.belt) { const bx = x + f * 22 * s, byy = y - 150 * s - 56 * s; c8l_token(bx, byy - 2 * M.k, 9 * M.k, 'stone'); rr(bx - 9 * M.k, byy + 1 * M.k, 18 * M.k, 6 * M.k, 2 * M.k); X.fillStyle = shade('#22202a', 0.6); X.fill(); }   // the stone in his belt
  }
  return g;
}

// the summit, the whole court at time t (every near view draws the same world); o = summit options
function c8l_near(t, o = {}) {
  const T = c8l_T(), gs = {}, M = (x, y) => [x, y]; M.k = 1;
  const gap = t < T.v_shared ? 0.32 : t < T.v_urge ? lerp(0.32, 1, ease((t - T.gap0) / (T.gap1 - T.gap0))) : 1;
  PLACES.olympus_peak(t, { view: 'summit', hz: o.hz ?? 700, farX: o.farX ?? 230, fires: 0.35, storm: 0, beams: o.beams ?? 0.75, fore: o.fore, flash: o.flash || 0, flashAt: o.flashAt,
    behind: () => {
      layer(0.25, () => c8l_smoke(t, o.farX ?? 230, o.hz ?? 700));
      layer(0.45, () => c8l_earthGap(t, gap));
      layer(0.6, () => olyEagles(t, 2, 1200, 230, 240, 36, 30));
    },
    back: () => { c8l_wisps(t); },
    cast: () => {
      const list = [];
      list.push({ y: 881, fn: () => c8l_crag(t) });
      list.push({ y: 879, fn: () => { c8l_rock(); if (t > T.set) { c8l_helmet(C8L_HELM.x, C8L_HELM.y, C8L_HK, C8L_HUP); c8l_lotsIn(t, t < T.reach ? 3 : t < T.fist ? 2 : 0); } } });
      const z = c8l_zeus(t); list.push({ y: z.sortY, fn: () => (gs.zeus = c8l_drawZeus(t, z, M), gs.z = z) });
      const p = c8l_pos(t); list.push({ y: p.sortY, fn: () => (gs.P = c8l_drawBro(t, p, 'P', M)) });
      const h = c8l_hades(t); list.push({ y: h.sortY, fn: () => (gs.H = c8l_drawBro(t, h, 'H', M)) });
      C8L_SIS.forEach((S, i) => { const q = c8l_sis(t, i); list.push({ y: q.sortY, fn: () => { const fn = window[q.f], draw = () => fn({ t, x: q.x, y: q.y, s: q.s, flip: q.flip, walk: q.walk, L: q.L, R: q.R, eyes: q.eyes, mouth: q.mouth, brow: q.brow, look: q.look, lookUp: q.lookUp, tilt: q.tilt, seed: q.seed });
        gs['sis' + i] = q.bow ? c8l_bow(draw, q.x, q.y - 182 * q.s, q.s, q.bow, q.flip ? -1 : 1, ['#d86a2a', '#d8b84a', '#6a3a8a'][i]) : draw(); } }); });
      const st = c8l_styx(t); list.push({ y: st.sortY, fn: () => { const draw = () => STYX({ t, x: st.x, y: st.y, s: st.s, flip: st.flip, L: st.L, R: st.R, eyes: st.eyes, mouth: st.mouth, brow: st.brow, lookUp: st.lookUp, tilt: st.tilt, walk: st.walk });
        const g = st.bow ? c8l_bow(draw, st.x, st.y - 182 * st.s, st.s, st.bow, st.flip ? -1 : 1, '#2a3a5a') : draw(); gs.styx = g;
        if (st.has) { const [hx, hy] = g.hands[1]; c8l_token(hx, hy - 8, 7, 'gold'); c8l_dot(hx, hy + 2, st.s, '#c8d0d8'); c8l_sparkle(hx, hy - 8, 9, t - T.give - 0.05); } } });
      gs.kids = [];
      C8L_KIDS.forEach((K, k) => { const q = c8l_kid(t, k); list.push({ y: q.sortY, fn: () => {
        const sy = q.y - 290 * q.s + 10 * q.s;
        if (q.id === 'victory' && (q.lift > 2 || q.spread > 0.15)) c8l_wings(q.x, sy, q.s, q.spread, q.flap, q.flip);
        const draw = () => STYXCHILD(q.i, { t, x: q.x, y: q.y, s: q.s, flip: q.flip, L: q.L, R: q.R, eyes: q.eyes, mouth: q.mouth, brow: q.brow, lookUp: q.lookUp, tilt: q.tilt, walk: q.walk, hair: q.hair, hairLong: q.hairLong, seed: 112 + q.i });
        const g = q.bow ? c8l_bow(draw, q.x, q.y - 182 * q.s, q.s, q.bow, q.flip ? -1 : 1, ['#c8372b', '#d8a93a', '#5a6a8a', '#4a4a4a'][q.i]) : draw(); gs.kids[k] = g;
        if (q.lift > 2) { ell(q.x, q.ground + 4, 70 * q.s * (1 - clamp(q.lift / 220) * 0.5), 4); X.fillStyle = 'rgba(0,0,0,.14)'; X.fill(); }
        if (q.has) { const [hx, hy] = g.hands[1]; c8l_token(hx, hy - 7, 6.5, 'gold'); c8l_dot(hx, hy + 1, q.s, '#d8b8a0'); c8l_sparkle(hx, hy - 7, 8, t - T.toss[k] - 0.36); } } }); });
      gs.vg = [];
      if (t > T.v_throne - 0.5) C8L_VG.forEach((V, k) => { const q = c8l_vg(t, k); list.push({ y: q.sortY, fn: () => {
        const g = c8l_SMALLGOD(q.i, { t, x: q.x, y: q.y, s: q.s, flip: q.flip, L: q.L, R: q.R, eyes: q.eyes, mouth: q.mouth, lookUp: q.lookUp, tilt: q.tilt, walk: q.walk, wet: 0, look: 0.3 }); gs.vg[k] = g;
        if (q.has && k < 3) { const [hx, hy] = g.hands[1]; c8l_token(hx, hy - 7, 6.5, 'gold'); c8l_dot(hx, hy + 1, q.s, C8L_SG[q.i].skin); c8l_sparkle(hx, hy - 7, 8, t - q.ct); } } }); });
      list.sort((a, b) => a.y - b.y);
      for (const it of list) it.fn();
      if (t > T.set && t < T.v_tokens) { X.save(); X.beginPath(); X.rect(C8L_HELM.x - 60, C8L_HELM.y - 34 * C8L_HK, 120, 90); X.clip();   // the helmet's near wall over the hands inside it
        c8l_helmet(C8L_HELM.x, C8L_HELM.y, C8L_HK, C8L_HUP); X.restore(); }
      if (gs.z) c8l_flights(t, gs);
      if (t > T.set - 0.02 && t < T.set + 0.4) { const d = t - T.set; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * 0.15); circ(C8L_ROCK.x + Math.cos(a) * (30 + 70 * d), C8L_ROCK.top + 2 + Math.sin(a) * 26 * d, 3.5 * (1 - d / 0.4)); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); } }   // snow puffs off the rock as it lands
    } });
  return gs;
}
// the gold tokens in flight (Zeus's hand -> each catcher's raised hand), and the hand-overs
function c8l_flights(t, gs) {
  const T = c8l_T(), zh = gs.zeus.hands[0];
  const one = (t0, to) => { const d = t - t0; if (d < 0 || d > 0.36 || !to) return; const u = d / 0.36, [bx, by] = to.hands[1];
    const x = lerp(zh[0], bx, u), y = lerp(zh[1] - 6, by - 7, u) - Math.max(26, Math.abs(bx - zh[0]) * 0.28) * Math.sin(Math.PI * u);
    X.save(); X.translate(x, y); X.rotate(u * 8); c8l_token(0, 0, 6.5, 'gold', u * 3); X.restore(); };
  T.toss.forEach((t0, k) => one(t0, gs.kids && gs.kids[k])); T.vtoss.forEach((t0, k) => one(t0, gs.vg && gs.vg[k + 1]));
  const hold = (a, b) => t > a && t < b;
  if (hold(T.kept - 0.05, T.give + 0.05) || T.toss.some(tt => hold(tt - 0.25, tt)) || T.vtoss.some(tt => hold(tt - 0.25, tt)) || hold(T.lean0, T.hand + 0.05)) { c8l_token(zh[0] - 4, zh[1] - 8, 7, 'gold'); c8l_dot(zh[0], zh[1] + 2, C8L.s, C8L_ZSKIN); }
  if (hold(T.hand - 0.02, T.hand + 0.5)) c8l_sparkle(zh[0] - 6, zh[1] - 10, 10, t - T.hand);
}

// THE PLANE (urge): Olympus whole, the court tiny on its summit, Gaia's face waking in its slope below
const C8L_PM = x => 1388 + (x - 400) * 0.14;
// Gaia in Olympus's own rock (review 1 Dec: no separate dome). The mountain's lower earth band (under the snow line, above the cloud
// band) is earthy green-brown, clipped to OLY_TOP's outline; her face is a RELIEF in it (GAIA_FACE's feature layout: brow ridges,
// closed eyes that open on "urged", the nose's shadow, a mouth line), drawn out of the rock stroke by stroke from "Hesiod's"; the
// snow cap's ragged lower edge is redrawn over her brow like hair. Pupils up, to the gods on the peak. A slow double nod on "urged".
const C8L_SNOWCAP = [[1300, 470], [1362, 330], [1392, 290], [1440, 278], [1490, 272], [1540, 274], [1590, 284], [1624, 304], [1664, 362], [1736, 490], [1700, 470], [1660, 520], [1610, 470], [1560, 530], [1500, 470], [1450, 540], [1400, 480], [1350, 520]];   // = places.js olympus_peak's snow cap
const C8L_GF = { x: 1490, y: 592, s: 0.56 };
function c8l_draw(path, prog, w, col) {                               // a stroke drawn out from its start (prog 0..1)
  if (prog <= 0) return; X.save(); X.lineWidth = w; X.strokeStyle = col; X.lineCap = 'round'; X.setLineDash([2000 * prog, 4000]); X.beginPath(); path(); X.stroke(); X.restore(); }
function c8l_gaiaPlane(t) {
  const T = c8l_T(), tt = twos(t), G = C8L_GF, s = G.s;
  const pr = k => ease(clamp((t - T.reveal - k * 0.22) / 0.7));       // features drawn out one after another: brow, nose, eyes, mouth, cheeks
  const nod = 7 * (c8l_bump(t, T.gNod, 0.7) + c8l_bump(t, T.gNod + 0.75, 0.7));   // the slow nod: the features sink in the rock and rise
  const open = clamp((t - T.gOpen) / 0.35), lit = '#a4a46a', ink = '#3c3a22', sh = 'rgba(40,40,18,';
  X.save(); P(OLY_TOP); X.clip();
  { X.beginPath(); X.rect(1100, 468, 900, 242); X.clip();
    const g = X.createLinearGradient(0, 470, 0, 700); g.addColorStop(0, '#7e7650'); g.addColorStop(0.5, '#707046'); g.addColorStop(1, '#5e6a3e'); X.fillStyle = g; X.fillRect(1100, 468, 900, 242);   // the earth band
    X.fillStyle = 'rgba(30,30,20,.22)'; P([[1490, 272], [1420, 420], [1330, 700], [1100, 720], [1100, 300]]); X.fill();                // the shaded left flank, as above it
    for (let i = 0; i < 14; i++) { const x = 1240 + rnd(i * 7 + 3) * 540, y = 520 + rnd(i * 3 + 1) * 170; if (Math.abs(x - G.x) < 170 && y < 680) continue;   // tufts and stones in the earth, not on her face
      ell(x, y, 10 + 6 * rnd(i), 4); X.fillStyle = i % 2 ? '#5a6436' : '#8a845a'; X.fill(); }
    X.save(); X.translate(G.x, G.y + nod); X.scale(s, s);
    // the soft raised parts: forehead, cheeks, nose (light above, shadow below), fading in with the strokes
    const a = pr(0);
    X.fillStyle = `rgba(190,190,130,${0.28 * a})`; ell(-100, -64, 90, 22, -0.15); X.fill(); ell(100, -64, 90, 22, 0.15); X.fill();
    X.fillStyle = sh + (0.32 * pr(1)) + ')'; P([[0, -36], [18, 30], [8, 54], [-12, 54]]); X.fill();                                  // the nose's shadow
    X.fillStyle = sh + (0.2 * pr(3)) + ')'; ell(-150, 60, 50, 26, 0.3); X.fill(); ell(150, 60, 50, 26, -0.3); X.fill();             // under the cheeks
    X.fillStyle = sh + (0.25 * pr(2)) + ')'; ell(-100, -14, 58, 16); X.fill(); ell(100, -14, 58, 16); X.fill();                   // the eye sockets
    // the brow ridges: a lit edge over a dark crease
    for (const k of [-1, 1]) { c8l_draw(() => { X.moveTo(k * 205, -36); X.quadraticCurveTo(k * 105, -92, k * 22, -48); }, pr(0), 12, lit);
      c8l_draw(() => { X.moveTo(k * 205, -30); X.quadraticCurveTo(k * 105, -84, k * 22, -42); }, pr(0), 7, ink); }
    c8l_draw(() => { X.moveTo(-4, -34); X.quadraticCurveTo(-24, 36, 2, 52); X.lineTo(22, 50); }, pr(1), 7, ink);                    // the nose
    for (const k of [-1, 1]) { const ex = k * 100, ey = -20;
      if (open > 0.05) { const h = 22 * open; ell(ex, ey, 46, h); X.fillStyle = '#e4dcbc'; X.fill(); X.lineWidth = 7; X.strokeStyle = ink; X.stroke();
        X.save(); ell(ex, ey, 46, h); X.clip(); circ(ex + (t > T.look2 ? -6 : 0), ey - 10, 15); X.fillStyle = '#2a2618'; X.fill(); X.restore();   // pupils up, to the peak
        X.beginPath(); X.moveTo(ex - 50, ey - h * 0.2); X.quadraticCurveTo(ex, ey - h - 8, ex + 50, ey - h * 0.2); X.lineWidth = 5; X.strokeStyle = ink; X.stroke(); }   // the lid
      else c8l_draw(() => { X.moveTo(ex - 46, ey); X.quadraticCurveTo(ex, ey + 18, ex + 46, ey); }, pr(2), 7, ink);                 // closed: a carved curve
    }
    const sm = t > T.gNod + 1.2 ? clamp((t - T.gNod - 1.2) / 0.4) * 20 : 0;
    c8l_draw(() => { X.moveTo(-74, 98); X.quadraticCurveTo(0, 98 + sm, 74, 98); }, pr(3), 7, ink);                                  // the mouth
    for (const k of [-1, 1]) c8l_draw(() => { X.moveTo(k * 52, 46); X.quadraticCurveTo(k * 96, 80, k * 86, 124); }, pr(4), 5, 'rgba(60,58,34,.7)');   // the cheek folds
    X.restore();
    if (t > T.gNod && t < T.gNod + 1.6) for (let i = 0; i < 8; i++) { const d = (t - T.gNod - i * 0.12), u = clamp(d / 0.7); if (d < 0) continue;   // grit shaken loose by the nod
      circ(G.x - 150 + rnd(i * 5) * 300, G.y - 70 + u * u * 110, 3 + 2 * rnd(i)); X.fillStyle = `rgba(90,84,56,${1 - u})`; X.fill(); }
  }
  P(C8L_SNOWCAP); X.fillStyle = '#f4f6fa'; X.fill();                                                                                  // the snow line over her brow, like hair
  X.fillStyle = '#dde2ee'; P([[1300, 470], [1362, 330], [1392, 290], [1440, 278], [1490, 272], [1450, 330], [1420, 420], [1400, 480], [1350, 520]]); X.fill();
  X.restore();
  const d = t - T.reveal; if (d > -0.05 && d < 1.3) for (let i = 0; i < 14; i++) { const u = clamp(d / 1.3), sx = 1380 + rnd(i * 3) * 230, sy = 500 + rnd(i * 5) * 40 + u * u * (150 + 50 * rnd(i)), r = 4 + 6 * rnd(i * 7);   // a little snow sliding off her brow
    X.fillStyle = `rgba(250,252,255,${0.9 * (1 - u)})`; circ(sx + Math.sin(tt * 3 + i) * 2, sy, r); X.fill(); }
  for (let i = 0; i < 6; i++) { const cx = 1240 + i * 100 + Math.sin(t * 0.3 + i) * 10, cy = 716 + (i % 2) * 12; olyPuff(cx, cy, 96, 28, 'rgba(255,255,255,.96)', null); }   // the cloud band below her chin
}
function c8l_plane(t) {
  const T = c8l_T(), k = C8L.ps, M = (x, y) => { const px = C8L_PM(x); return [px, OLY_Y(px) + 2 + (y - c8l_gy(x)) * 0.12]; }; M.k = k;
  PLACES.olympus_peak(t, { othrys: 0, shadow: 0, fires: 0, beams: 0.5,
    back: () => { c8l_gaiaPlane(t);
      { X.save(); const [cx, cy] = M(800, 880); X.translate(cx, cy); X.scale(k, k); X.translate(-800, -880); c8l_crag(t); X.restore(); }
      { X.save(); const [cx, cy] = M(C8L_ROCK.x, 880); X.translate(cx, cy); X.scale(k, k); X.translate(-C8L_ROCK.x, -880); c8l_rock(); c8l_helmet(C8L_HELM.x, C8L_HELM.y, C8L_HK, C8L_HUP); X.restore(); } },
    cast: () => {
      const list = [];
      const z = c8l_zeus(t); list.push({ y: z.x, fn: () => c8l_drawZeus(t, z, M) });
      const p = c8l_pos(t); list.push({ y: p.x, fn: () => c8l_drawBro(t, p, 'P', M) });
      const h = c8l_hades(t); list.push({ y: h.x, fn: () => c8l_drawBro(t, h, 'H', M) });
      C8L_SIS.forEach((S, i) => { const q = c8l_sis(t, i), [x, y] = M(q.x, q.y); list.push({ y: q.x, fn: () => window[q.f]({ t, x, y, s: q.s * k, flip: q.flip, walk: q.walk, eyes: q.eyes, mouth: q.mouth, lookUp: q.lookUp, tilt: q.tilt, seed: q.seed }) }); });
      const st = c8l_styx(t); { const [x, y] = M(st.x, st.y); list.push({ y: st.x, fn: () => STYX({ t, x, y, s: st.s * k, flip: st.flip, lookUp: st.lookUp, mouth: st.mouth }) }); }
      C8L_KIDS.forEach((K, j) => { const q = c8l_kid(t, j), [x, y] = M(q.x, q.y); list.push({ y: q.x, fn: () => { if (q.id === 'victory') c8l_wings(x, y - 280 * q.s * k, q.s * k, 0.3, 0, q.flip);
        STYXCHILD(q.i, { t, x, y, s: q.s * k, flip: q.flip, lookUp: q.lookUp, mouth: q.mouth, hair: q.hair, hairLong: q.hairLong, seed: 112 + q.i }); } }); });
      list.sort((a, b) => a.y - b.y); for (const it of list) it.fn();
    } });
}

// the stone tags (placeCue's card, as c3_homer's HOMER · THE ILIAD: a small carved lyre on the right of Homer's)
function c8l_lyre(x, y, sc, shiver) {
  if (typeof c3h_lyre === 'function') return c3h_lyre(x, y, sc, shiver);
  X.save(); X.translate(x, y); X.scale(sc, sc); X.lineCap = 'round'; X.lineJoin = 'round';
  P([[-16, 18], [16, 18], [20, 30], [-20, 30]]); X.fillStyle = '#c8a06a'; X.fill(); X.lineWidth = 3.5; X.strokeStyle = PL.ink; X.stroke();
  for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * 14, 20); X.bezierCurveTo(k * 30, 4, k * 8, -12, k * 22, -30); X.lineWidth = 6; X.strokeStyle = PL.ink; X.stroke(); circ(k * 23, -32, 3.5); X.fillStyle = PL.ink; X.fill(); }
  line(-20, -22, 20, -22, 4.5, PL.ink);
  for (let i = 0; i < 4; i++) { const sx = -9 + i * 6, a = shiver * Math.sin(i * 1.9 + shiver * 40) * 2.2; X.beginPath(); X.moveTo(sx, -22); X.quadraticCurveTo(sx + a, -2, sx, 18); X.lineWidth = 1.6; X.strokeStyle = PL.accText; X.stroke(); }
  X.restore();
}
function c8l_card(t, t0, t1, label, text, lyre) {
  if (t < t0) return; screen(); const x = SAFE_X + 14, y = SAFE_Y + 12, h = 150, lw = lyre ? 70 : 0, w = Math.max(txtW(text, PL.font, 60), txtW(label, PL.font, 30)) + PAD.l + PAD.r + lw;
  cueIn(t, t0, t1, x, y, () => { box(x, y, w, h); txt(label, x + PAD.l, y + 52, PL.font, 30, PL.accText, 'left', true);
    TYPE = { t, t0: t0 + 0.32, cps: 28 }; txt(text, x + PAD.l, y + 122, PL.font, 60, PL.ink); TYPE = null;
    if (lyre) c8l_lyre(x + w - lw / 2 - 22, y + 75, 1.25, 0); });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c8l_c = (t, z, x, y) => [t, z, x / 1920, y / 1080];

// ---------- 4. views ----------
VIEW('c8_lots.peak', (t, V) => {                                         // wide: the court gathers on the summit
  camPath(t, [c8l_c(V.t, 1.0, 960, 556), c8l_c(V.t1, 1.045, 1000, 560)]);
  c8l_near(t);
});
VIEW('c8_lots.lots', (t, V) => {                                         // medium, settling in; HOMER · THE ILIAD
  const T = c8l_T(), hh = handheld(t, 0.8, 3);
  camPath(t, [c8l_c(V.t, 2.08, 1334, 748), c8l_c(V.t + 1.3, 1.96, 1322, 742), c8l_c(V.t1, 1.94, 1320, 741)], hh[0], hh[1]);
  c8l_near(t);
  c8l_card(t, T.card0, T.card1, 'HOMER', 'THE ILIAD', true);
});
VIEW('c8_lots.tokens', (t, V) => {                                       // insert: Zeus's palm, then a pan to Poseidon's
  const T = c8l_T(), [kx, ky] = shake(t - T.sky, 3);
  camPath(t, [c8l_c(V.t, 5.0, 1556, 694), c8l_c(T.pos - 0.06, 5.05, 1552, 692), c8l_c(T.pos + 0.42, 4.3, 1446, 702), c8l_c(V.t1, 4.36, 1444, 702)], kx, ky);
  const fl = t > T.sky ? 0.55 * Math.exp(-(t - T.sky) * 3.2) : 0;
  c8l_near(t, { flash: fl, flashAt: [1640, 520] });
});
VIEW('c8_lots.hades', (t, V) => {                                        // close-up, pushing in on the black stone
  const T = c8l_T();
  camPath(t, [c8l_c(V.t, 4.3, 1356, 712), c8l_c(T.dark + 0.55, 4.95, 1338, 722), c8l_c(V.t1, 5.08, 1336, 724)]);
  c8l_near(t);
  if (t > T.hOpen && t < T.hOpen + 0.7) { const d = t - T.hOpen, [sx, sy] = w2s(1352, 728); screen(); X.save(); X.globalAlpha = 0.45 * (1 - d / 0.7); circ(sx, sy, 40 + d * 160); X.lineWidth = 5; X.strokeStyle = '#2a2436'; X.stroke(); X.restore(); }   // a dark ring breathes out of the stone
});
VIEW('c8_lots.shared', (t, V) => {                                       // wide: the clouds part on the green earth; up at the peak
  const T = c8l_T(), sw = t > T.olympus ? clamp((t - T.olympus) / 1.0) : 0;
  camPath(t, [c8l_c(V.t, 1.06, 890, 582), c8l_c(V.t1, 1.1, 878, 574)]);
  c8l_near(t, { beams: lerp(0.75, 1, clamp((t - T.gap0) / 0.8)) });
  if (sw > 0 && sw < 1) { screen(); X.save(); X.globalCompositeOperation = 'lighter'; const x = lerp(-300, 2300, sw), g = X.createLinearGradient(x - 220, 0, x + 220, 0);   // sunlight sweeps across the summit on "Olympus"
    g.addColorStop(0, 'rgba(255,240,190,0)'); g.addColorStop(0.5, 'rgba(255,240,190,.22)'); g.addColorStop(1, 'rgba(255,240,190,0)'); X.fillStyle = g; X.fillRect(x - 220, 0, 440, 1080); X.restore(); }
});
VIEW('c8_lots.urge', (t, V) => {                                         // the plane: Gaia's face in Olympus's slope; HESIOD · THEOGONY
  const T = c8l_T();
  camPath(t, [c8l_c(V.t, 1.42, 1490, 432), c8l_c(V.t1, 1.5, 1490, 426)]);
  c8l_plane(t);
  c8l_card(t, T.card2, T.card2e, 'HESIOD', 'THEOGONY', false);
});
VIEW('c8_lots.throne', (t, V) => {                                       // low angle, craning up to the king on his new throne
  const T = c8l_T(), [kx, ky] = shake(t - T.king, 4);
  camPath(t, [c8l_c(V.t, 1.86, 836, 846), c8l_c(T.king + 0.15, 1.92, 852, 716), c8l_c(V.t1, 1.94, 852, 708)], kx, ky);
  const fl = t > T.king ? 0.4 * Math.exp(-(t - T.king) * 2.6) : 0;
  c8l_near(t, { hz: 840, farX: 120, flash: fl, flashAt: [880, 560] });
  if (t > T.king && t < T.king + 0.6) { const z = c8l_zeus(t); }                                        // (the wreath's glint is drawn with the people)
});
VIEW('c8_lots.honours', (t, V) => {                                      // wide: Styx first, then her children; + beat honours2 (the small gods)
  const T = c8l_T(), b = T.b_h2;
  camPath(t, [c8l_c(V.t, 1.24, 850, 640), c8l_c(b - 0.02, 1.28, 846, 640), c8l_c(b + 0.5, 2.05, 682, 738), c8l_c(V.t1, 2.12, 690, 740)]);
  c8l_near(t);
});

SHOT('c8_lots', {
  plan(S) {
    const T = c8l_T();
    // peak
    for (const d of [0.4, 0.95, 1.5, 2.05]) sfx(T.t0 + d, 'grass-step', 0.14);                                  // Zeus and Poseidon walk in over the snow
    sfx(T.shared, 'eagle-cry-far', 0.6);                                                                       // an eagle cries over the summit
    sfx(T.set, 'metal-tool-drop', 0.3);                                                                        // the bronze helmet set down upside down on the rock
    // lots
    sfx(T.card0 + 0.1, 'landing-stone', 1.0); typeTicks('THE ILIAD', T.card0 + 0.32, 28, 0.22);                // the stone tag lands
    sfx(T.drew + 0.04, 'lots-rattle-helmet', 0.85);                                                            // three hands in among the clay lots
    // tokens
    sfx(T.sky, 'thunder-far', 0.28);                                                                           // the sky flickers on the bolt
    sfx(T.sea + 0.02, 'splash-small', 0.45);                                                                   // a wave
    sfx(T.zStep0 + 0.15, 'grass-step', 0.14); sfx(T.zStep0 + 0.45, 'grass-step', 0.14);                        // Zeus steps back
    // hades
    sfx(T.hOpen + 0.02, 'landing-stone', 0.5);                                                                 // a small dull click: the black stone
    sfx(T.tuck0 + 0.1, 'robes-rustle', 1.0);                                                                   // into his belt, without a word
    sfx(T.glance + 0.1, 'vox-hmm', 0.55);                                                                      // Poseidon, amused, on the frame of his look
    // shared
    sfx(T.gap0 + 0.05, 'whoosh-air', 0.18); sfx(T.gap0 + 0.15, 'choral-breath', 0.3);                          // the clouds part on the green earth
    // urge
    sfx(T.card2 + 0.1, 'landing-stone', 0.9); typeTicks('THEOGONY', T.card2 + 0.32, 28, 0.22);
    sfx(T.reveal, 'whoosh-air', 0.22);                                                                         // the snow slides off her face
    sfx(T.gNod, 'stone-whisper', 0.6);                                                                         // the mountain's low rumble as she nods
    // throne
    sfx(T.bow, 'robes-rustle', 1.0);                                                                           // the gods bow
    sfx(T.bow + 0.05, 'choir-shine', 0.45);                                                                    // "their king"
    sfx(T.sit1, 'landing-stone', 0.4);                                                                         // he sits
    // honours
    sfx(T.give + 0.05, 'coins-clink', 0.35);                                                                    // Styx's gold token, from his hand
    T.toss.forEach(tt => sfx(tt + 0.36, 'coins-clink', 0.3));                                                  // one chime per token caught
    sfx(T.fly0 + 0.05, 'whoosh-air', 0.14);                                                                    // Victory's wings
    T.vtoss.forEach(tt => sfx(tt + 0.36, 'coins-clink', 0.3));
    sfx(T.hand + 0.05, 'coins-clink', 0.35);                                                                   // the smallest's, from his hand
    sfx(T.cheer, 'crowd-cheer-soft', 0.7);                                                                     // the gods cheer softly
  },
  amb: [{ name: 'wind-hills', gain: 0.22 }],
});
