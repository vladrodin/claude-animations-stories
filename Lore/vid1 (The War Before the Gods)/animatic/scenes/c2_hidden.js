// c2_hidden (earth_night), script v2.1: "But Ouranos hated his children from their very first day. As each one was born, he pushed it
// back down into the dark inside Gaia. He never let them see the light, and he enjoyed his own cruelty."
// Round 2 (27 Nov), rebuilt on the v2.1 block. Starts where c2_hundred ended: the three Hundred-Handers (Briareos 1335 facing right,
// Cottus 1560 and Gyes 1785 facing left, s 1.3) in their ring of torn earth, heads tipped up; the Cyclopes backed off, facing right
// (Brontes 755 with his arm across Arges's chest, Arges 885 with his hammer in the grass, Steropes 1015 fist at his chest); the Titans
// in c1's row on the ridge, the near seven leaning back, Kronos unmoved; Gaia proud; Ouranos frowning; the lump still glowing.
// Views: frown (LowAngle Wide from the ground: the giants' shoulders below, his face of stars filling the sky, clouds sliding over his
// beard, the stars wheeling; on "hated" his eyes narrow, the sky growls, the giants' crowns of arms flinch in, the Cyclopes shrink,
// Gaia's smile goes; on "children" his eyes sweep over them, Arges hides behind Brontes; on "very first day" the brothers look at one
// another and his face leans closer) | push (HighAngle Wide: his hand of stars comes down; on "born" it presses the Cyclopes into the
// turf, Brontes's arm over Arges's head; then the Hundred-Handers, their hundred arms reaching up against the palm; on "he pushed it"
// the Titans huddle, Rhea pulls Kronos close, Theia holds Rhea, Kronos glares up; on "back down" the hand takes them; Gaia shuts her
// eyes on "pushed") | cutaway (TiltDown into the ground cut open like a map: the Cyclopes left, the Hundred-Handers centre, the Titans
// in a long chamber right, curled, clinging, shining, looking up at thin beams of light; Gaia winces on "inside Gaia", a crack opens
// down her cheek, she groans; on "never let them" the beams pinch shut one by one; Briareos's one arm still reaches up a shaft) |
// shut (Insert: his last hand through the turf, fingers stretching; on "light" the soil pours in and closes over it, dust settles;
// + beat smile on "enjoyed": up to the close two-shot: Ouranos's face low over the emptied hills, his frown easing into a slow
// satisfied smile, Gaia below with her eyes shut and a tear; a cold grey dawn creeps over the empty land).
// Reuses c2_hundred's and c2_cyclopes's helpers when loaded (typeof-guarded): the fan of arms with open hands (c2hh_fan/c2hh_handAt),
// the forge (c2hh_forge), the torn ring (c2hh_ring); copies of the same drawings here as fallbacks. Played grave: Ouranos frowns and
// smiles, never afraid; no gag faces. The swallowing rule does not apply here (Ouranos buries, he does not swallow).
// Layout (as the pilot c4_first): 1 word times read once, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c2hd_t = null;
function c2hd_T() {
  if (c2hd_t) return c2hd_t;
  const sh = TL.shots.find(s => s.id === 'c2_hidden'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, ouranos: w('Ouranos hated'), hated: w('hated'), children: w('children'), from: w('from their'), very: w('very first'),
    day: w('first day'), each: w('As each'), born: w('born'), he: w('he pushed'), pushed: w('pushed it'), back: w('back down'), into: w('into the dark'),
    dark: w('dark inside'), inside: w('inside Gaia'), never: w('never let'), let: w('let them'), see: w('see the light'), light: w('light'),
    enjoyed: w('enjoyed'), cruelty: w('cruelty') };
  for (const n of ['frown', 'push', 'cutaway', 'shut']) T['v_' + n] = view(n).t;
  T.b_smile = view('shut').beats.find(b => b.v === 'smile').t;
  // frown
  T.narrow = T.hated + 0.04;                                      // his eyes narrow on "hated", the sky growls
  T.flinch = T.hated + 0.12;                                      // the giants' crowns of arms flinch in, the Cyclopes shrink back
  T.sweep0 = T.children + 0.02; T.sweep1 = T.children + 0.95;     // his eyes sweep from the giants (right) over the Cyclopes (below)
  T.duck = T.children + 0.5;                                      // as his look reaches them Arges ducks behind Brontes
  T.glance = T.from + 0.06;                                       // "from their very first day": the brothers look at one another
  T.lean = T.day - 0.05;                                          // his face leans closer, looming
  // push: the hand of stars
  T.p1 = T.born - 0.04;                                           // it lands on the Cyclopes on "born"
  T.shield = T.each + 0.05;                                       // Brontes's arm goes up over Arges's head
  T.reach = T.each + 0.25;                                        // the Hundred-Handers' arms fold up and reach
  T.p2 = T.he - 0.12;                                             // then on the Hundred-Handers' reaching hands
  T.huddle = T.he - 0.16;                                         // the Titans cling together as it comes for them
  T.p3 = T.back;                                                  // and takes the Titans on "back down"
  T.gaiaShut = T.pushed + 0.02;                                   // Gaia shuts her eyes on "pushed"
  T.sinkC = 0.5; T.sinkH = 0.62; T.sinkT = 0.42;                  // how long each group takes to go under
  // cutaway
  T.tilt0 = T.into; T.tilt1 = T.into + 0.85;                      // the camera tilts down into the cut earth
  T.lift = T.into + 0.12;                                         // the hand lifts away
  T.wince = T.inside + 0.02;                                      // Gaia winces, the crack opens down her cheek, she groans
  T.shutC = T.never + 0.05; T.shutT = T.let + 0.05;               // the beams pinch shut: the Cyclopes', then the Titans'
  // shut + smile
  T.close = T.light + 0.02; T.closed = T.close + 0.4;             // the soil pours in and closes over the last hand
  T.smile = T.enjoyed + 0.06;                                     // the frown eases into a slow smile
  T.dawn = T.b_smile - 0.2;                                       // the grey dawn creeps in over the empty hills
  return (c2hd_t = T);
}

// ---------- 2. the world ----------
// c2_hundred's end state (its constants when loaded; the same values here)
const C2HD_HX = [1560, 1335, 1785], C2HD_HY = 950, C2HD_HS = 1.3, C2HD_FLIP = [true, false, true];   // by HUNDRED id: Cottus, Briareos, Gyes
const C2HD_SKIN = ['#b09470', '#9a7060', '#8a948a'], C2HD_TUNIC = ['#7a6442', '#6a4232', '#4c5a52'], C2HD_DIM = 0.12, C2HD_RINGS = 9;
const C2HD_CX = [755, 1015, 885], C2HD_CY = 925, C2HD_CS = 1.1, C2HD_CSKIN = ['#c49a7a', '#b88e6e', '#cfa584'];   // by CYCLOPS id: Brontes, Steropes, Arges
const C2HD_HAND_S = 2.3;                                            // Ouranos's hand of stars
const c2hd_mixV = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c2hd_armTo = (x, y, s, side, tx, ty, drop = 0) => { const sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s, L = 150 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };
const c2hd_worry = (flip, k = 0.7) => flip ? -k : k;               // god(): brow + is worry on a figure facing right, - on one facing left
const c2hd_row = () => [typeof C1K_ROW !== 'undefined' ? C1K_ROW : [[9, false], [8, false], [7, false], [6, false], [5, false], [10, false], [0, true], [1, true], [2, true], [3, true], [4, true], [11, true]],
  typeof C1K_X0 !== 'undefined' ? C1K_X0 : 935, typeof C1K_DX !== 'undefined' ? C1K_DX : 71, typeof C1K_S !== 'undefined' ? C1K_S : 0.46];
const C2HD_STAR0 = () => { const sh = TL.shots.find(s => s.id === 'c2_cyclopes'); return sh ? sh.t0 : c2hd_T().t0; };   // the stars keep wheeling as in c2_cyclopes/c2_hundred
const c2hd_sink = (t, t0, d) => { const u = clamp((t - t0) / d); return u <= 0 ? 0 : 0.4 * easeIn(u) + 0.6 * ease(u); };   // 0 standing .. 1 gone under

// ---- the Hundred-Handers' open hand and fan of arms (copies of c2_hundred's c2hh_handAt / c2hh_fan, used when it is not loaded) ----
// a colour as #rrggbb (callers pass shade() results, which are rgb() strings; shade() itself only reads hex)
const c2hd_hex = c => c[0] === '#' ? c : '#' + c.match(/[\d.]+/g).slice(0, 3).map(v => Math.round(+v).toString(16).padStart(2, '0')).join('');
function c2hd_handAtCopy(x, y, a, s, col, u, k) {
  const ol = shade(c2hd_hex(col), 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
const c2hd_handAt = (...a) => (typeof c2hh_handAt === 'function' ? c2hh_handAt : c2hd_handAtCopy)(...a);
function c2hd_fanCopy(t, i, G, o = {}) {
  const { s, tt, x, shY, sk } = G, N = C2HD_RINGS;
  for (let j = N - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const u = o.open ? o.open(j) : 0, af = 0.07 + 0.024 * j, ao = 0.36 + (j / (N - 1)) * 0.7;
    const a = lerp(af, ao, u) + (rnd(j * 5 + i * 3 + k) - 0.5) * 0.12 * u + (0.035 + 0.055 * u) * Math.sin(tt * 2.3 - j * 0.45 + i * 1.3 + (k > 0 ? 0.6 : 0));
    const ang = -Math.PI / 2 + k * a, L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s;
    const bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L;
    const mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    const col = shade(sk, 0.84 - 0.012 * j), ol = shade(sk, 0.48);
    X.lineCap = 'round'; X.lineJoin = 'round';
    X.strokeStyle = ol; X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = col; X.lineWidth = 18 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    c2hd_handAt(ex, ey, Math.atan2(ey - my, ex - mx), s, shade(sk, 0.94), u, k);
  }
}
const c2hd_fan = (...a) => (typeof c2hh_fan === 'function' ? c2hh_fan : c2hd_fanCopy)(...a);
// the crowd of heads (as c2_hundred's, with this scene's looks): o.look [lx, ly] where they all look, o.fear 0..1 (worried brows, small open mouths)
function c2hd_crowd(t, i, G, headX, headY, tl, o = {}) {
  const { s, tt, sk } = G, R = 58 * s, heads = [], fear = o.fear || 0, lk0 = o.look || [0, -1];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2);
    heads.push([headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), headY + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s, R * 0.62, h]); }
  heads.sort((a, b) => a[1] - b[1]);
  const npx = G.x, npy = G.shY - 20 * s; if (tl) { X.save(); X.translate(npx, npy); X.rotate(tl); X.translate(-npx, -npy); }
  for (const [hx, hy, r, h] of heads) {
    const sd = 31 + i * 17 + h * 5, jit = [(rnd(sd * 3.1 + Math.floor((t + rnd(sd)) / 1.3)) - 0.5) * 0.5, (rnd(sd * 5.3 + Math.floor((t + rnd(sd)) / 1.3)) - 0.5) * 0.3];
    const lx = clamp(lk0[0] + jit[0] * (1 - fear * 0.6)), ly = clamp(lk0[1] + jit[1] * (1 - fear * 0.6), -1, 1), ox = lx * 10 * s, oy = ly * (ly < 0 ? 8.5 : 6) * s;
    const shut = (o.shut || 0) > rnd(sd * 7) || blinkAt(t, 200 + i * 13 + h * 7);
    circ(hx, hy, r); X.fillStyle = shade(sk, 0.92); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.5); X.stroke();
    X.save(); circ(hx, hy, r); X.clip(); X.fillStyle = mixHex('#4a4038', '#0b0b14', C2HD_DIM); X.fillRect(hx - r, hy - r, 2 * r, r * 0.55 + oy * 0.5); X.restore();
    for (const k2 of [-1, 1]) { const ex = hx + ox + k2 * 10.5 * s, ey = hy + 3 * s + oy;
      if (shut) line(ex - 4.5 * s, ey, ex + 4.5 * s, ey, 3 * s, DARK); else { ell(ex, ey, 3.8 * s, (5.2 + 1.6 * fear) * s); X.fillStyle = DARK; X.fill(); }
      if (fear > 0.3) line(ex - 5 * s, ey - 9 * s + k2 * 2.2 * s * fear, ex + 5 * s, ey - 9 * s - k2 * 2.2 * s * fear, 2.6 * s, DARK); }   // brows tented up: worry
    if (fear > 0.5) { ell(hx + ox * 1.2, hy + 17 * s + oy, 3.6 * s, 4.6 * s * fear); X.fillStyle = '#3a1a18'; X.fill(); }
    else line(hx + ox * 1.2 - 6 * s, hy + 17 * s + oy, hx + ox * 1.2 + 6 * s, hy + 17 * s + oy, 3 * s, DARK);
  }
  if (tl) X.restore();
}
// one Hundred-Hander. o = { x, y (ground), s, dim, flip, pose, drop, open(j), crowd {look, fear, shut}, face {eyes, mouth, brow}, look, lookUp, tilt, L, R };
// part 'fan' draws only the arms behind, 'body' the heads and the body, 'all' both (c2_hundred draws all the fans before all the bodies)
function c2hd_hh(t, i, o, part = 'all') {
  const s = o.s ?? C2HD_HS, tt = twos(t), x = o.x, y = o.y, dim = o.dim ?? C2HD_DIM, br = Math.sin(tt * 2.4 + 70 + i) * 3 * s;
  const shY = y - 290 * s + (o.drop || 0) + br * 0.5, sk = mixHex(C2HD_SKIN[i], '#0b0b14', dim), G = { s, tt, x, y, rise: 1, br, shY, sk };
  if (part !== 'body') c2hd_fan(t, i, G, { open: o.open });
  if (part === 'fan') return null;
  const flip = o.flip ?? C2HD_FLIP[i], f = flip ? -1 : 1, tilt = o.tilt || 0;
  const headX = x + (o.look || 0) * 6 * s, headY = shY - 72 * s + br;
  c2hd_crowd(t, i, G, headX, headY, tilt * f, o.crowd || {});
  const fc = o.face || {};
  const g = HUNDRED(i, { skin: C2HD_SKIN[i], tunic: C2HD_TUNIC[i], t, x, y, s, flip, dim, arms: 0, heads: 0, pose: o.pose, mouth: fc.mouth || 'flat', eyes: fc.eyes || 'open', brow: fc.brow,
    L: o.L || [-0.05, 0.97], R: o.R || [-0.05, 0.97], look: o.look || 0, lookUp: o.lookUp ?? 1.8, tilt });
  { const hipY = y - 150 * s + (o.drop || 0);                                                          // the rope belt and the earth still on his tunic (as c2_hundred)
    rr(x - 50 * s, hipY - 46 * s, 100 * s, 13 * s, 6 * s); X.fillStyle = mixHex('#6a5a40', '#0b0b14', dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#2a2418'; X.stroke();
    for (let k = 0; k < 3; k++) { ell(x + (rnd(k * 3 + i) - 0.5) * 90 * s, shY + (30 + rnd(k * 7 + i) * 150) * s, (9 + 7 * rnd(k)) * s, (5 + 3 * rnd(k * 2)) * s); X.fillStyle = 'rgba(40,32,24,.3)'; X.fill(); } }
  return g;
}

// ---- the Cyclopes: CYCLOPS() + the one big round eye of c2_cyclopes/c2_hundred (copied here with a size) + their hammers ----
function c2hd_eye(t, g, st, i, s) {
  const f = st.flip ? -1 : 1, sk = mixHex(C2HD_CSKIN[i], '#0b0b14', st.dim ?? C2HD_DIM), ex = g.head[0] + f * 8 * s, ey = g.head[1] - 4 * s;
  const lid = st.lid >= 1 || blinkAt(t, 60 + i) ? 1 : st.lid || 0, a = 24 * s, b = 20 * s;
  X.save(); X.translate(ex, ey);
  ell(0, 0, a + 3 * s, b + 3 * s); X.fillStyle = sk; X.fill();
  if (lid >= 0.96) { X.beginPath(); X.moveTo(-a, 0); X.quadraticCurveTo(0, 8 * s, a, 0); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke(); }
  else {
    ell(0, 0, a, b); X.fillStyle = '#fbf6e8'; X.fill();
    const px = clamp(st.look, -1, 1) * 13 * s, py = clamp(st.lookY, -1, 1) * 9 * s;
    circ(px, py, 9 * s); X.fillStyle = DARK; X.fill(); circ(px - 3 * s, py - 3.2 * s, 2.6 * s); X.fillStyle = '#fff'; X.fill();
    if (lid > 0.02) { X.save(); ell(0, 0, a, b); X.clip(); const ly = -b + 2 * b * lid; X.fillStyle = sk; X.fillRect(-a - 2, -b - 2, 2 * a + 4, ly + b + 2); X.restore(); }
    ell(0, 0, a, b); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke();
  }
  const bc = '#5a2416', by = -b - 9 * s; X.lineWidth = 7 * s; X.strokeStyle = bc; X.lineCap = 'round'; X.beginPath();
  if (st.brow === 'worry') { X.moveTo(-a - 4 * s, by + 9 * s); X.quadraticCurveTo(-a * 0.4, by + 2 * s, 0, by - 9 * s); X.quadraticCurveTo(a * 0.4, by + 2 * s, a + 4 * s, by + 9 * s); }
  else { const brr = st.brow === 'up' ? 0.85 : 0, yb = by - brr * 7 * s; X.moveTo(-a - 4 * s, yb + 6 * s); X.quadraticCurveTo(0, yb - 8 * s * brr - 4 * s, a + 4 * s, yb + 6 * s); }
  X.stroke(); X.restore();
}
function c2hd_cyc(t, i, st) {
  const s = st.s ?? C2HD_CS;
  const g = CYCLOPS(i, { t, x: st.x, y: st.y, s, flip: st.flip, pose: st.pose || 'stand', L: st.L, R: st.R, eyes: 'open', blink: false, look: st.look, lookY: st.lookY,
    mouth: st.mouth, acc: st.acc, dim: st.dim ?? C2HD_DIM, tilt: st.tilt, shine: st.shine });
  if (st.hammer >= 0) { const drop = st.pose === 'crouch' ? 88 * s : 0, side = st.hammer === 0 ? -1 : 1, hd = g.hands[st.hammer];
    const sh = [st.x + side * 58 * s, st.y - 290 * s + drop + 12 * s]; HAMMER(hd[0], hd[1], Math.atan2(hd[1] - sh[1], hd[0] - sh[0]), s, mixHex(C2HD_CSKIN[i], '#0b0b14', st.dim ?? C2HD_DIM)); }
  c2hd_eye(t, g, st, i, s);
  return g;
}
// one Cyclops on the land at t (frown and push): { x, y, flip, L, R, look, lookY, mouth, acc, brow, hammer, tilt, lid }
function c2hd_cycState(t, i) {
  const T = c2hd_T(), s = C2HD_CS;
  let x = C2HD_CX[i]; const y = C2HD_CY + EARTH_SHAKE.ground;
  let L = 'rest', R = 'rest', look = 1, lookY = -0.85, mouth = 'frown', acc, brow = 'worry', hammer = i === 0 ? 0 : i === 1 ? 1 : -1, tilt = 0, lid = 0;
  const fl = ease((t - T.flinch) / 0.22) * (1 - 0.5 * ease((t - T.flinch - 0.6) / 0.6));          // the flinch on "hated"
  if (t > T.narrow) { lookY = -1; look = i === 0 ? 0.35 : i === 2 ? 0.1 : -0.35; }                 // up at the face in the sky
  if (t > T.flinch && t < T.flinch + 0.5) mouth = 'O';
  if (i === 0) {                                                                                     // Brontes: his near arm across Arges's chest, then over his head
    const ax = c2hd_ax(t), chest = c2hd_armTo(x, C2HD_CY, s, 1, ax + 26, C2HD_CY - 236 * s), over = c2hd_armTo(x, C2HD_CY, s, 1, ax - 14, C2HD_CY - 400 * s);
    R = c2hd_mixV(chest, over, ease((t - T.shield) / 0.3));
    if (t > T.shield) { look = 0.6; lookY = -1; }
  }
  if (i === 2) {                                                                                     // Arges: sweat; ducks behind Brontes as the look reaches him
    acc = 'sweat'; x = c2hd_ax(t); tilt = 0.22 * ease((t - T.duck) / 0.3); if (t > T.duck) { lookY = -0.6; look = 0.5; }
    if (t > T.shield) { lid = 1; tilt = 0.32; mouth = 'frown'; }                                     // eyes squeezed shut under Brontes's arm
    R = 'rest'; L = t > T.duck ? c2hd_armTo(x, C2HD_CY, s, -1, x - 46, C2HD_CY - 250 * s) : 'rest'; // a hand on Brontes's back
  }
  if (i === 1) {                                                                                     // Steropes: fist at his chest, trembling; a forearm up as the hand comes
    acc = 'sweat'; L = poseAt(t, [[0, 'fist'], [T.v_push + 0.12, 'block']], 0.25);
    if (t > T.p1 - 0.3) R = poseAt(t, [[T.p1 - 0.3, 'rest'], [T.p1 - 0.1, 'up']], 0.2);
  }
  if (t > T.v_push + 0.05 && t < T.p1 - 0.22 && i !== 2) { lookY = -1; look = 0.2; brow = 'up'; }    // the hand of stars coming down
  if (t > T.p1 - 0.22 && i !== 2) { mouth = 'O'; brow = 'up'; lookY = -1; }                          // the gasp as it lands
  const lean = (-0.07 * fl) + (t > T.v_push ? -0.05 * ease((t - T.v_push) / 0.4) : 0);             // they lean back from it
  return { x, y, flip: false, L, R, look, lookY, mouth, acc, brow, hammer, tilt, lid, lean };
}
function c2hd_ax(t) { const T = c2hd_T(); return lerp(C2HD_CX[2], 845, ease((t - T.duck) / 0.35)); }   // Arges tucks in behind Brontes's shoulder
// the dropped hammer in the grass at Arges's feet (where c2_hundred left it)
function c2hd_dropped() {
  if (typeof c2hh_dropped === 'function' && typeof c2hh_T === 'function') { c2hh_dropped(c2hh_T().t1); return; }
  const s = C2HD_CS, x = 945, y = 958; X.save(); X.translate(x, y); X.rotate(0.18); const L = 110 * s;
  line(-L * 0.55, 0, L * 0.45, 0, 13 * s, '#4a3220'); rr(L * 0.45 - 20 * s, -36 * s, 40 * s, 72 * s, 7 * s); X.fillStyle = '#4c5058'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#1c1e24'; X.stroke(); X.restore();
}
// the forge as c2_hundred left it; cold 0..1: the lump cools to dark iron as the hills empty (no glow left on the land).
// c2_cyclopes's rock and stones (c2c_rock / c2c_stones) and c2_hundred's forge (c2hh_forge, which draws c2c_lump) when loaded
// (typeof-guarded); the same drawings copied here as fallbacks (the rock, Steropes's struck stone; Arges's was torn away by Briareos).
const C2HD_ROCK = typeof C2C_ROCK !== 'undefined' ? C2C_ROCK : { x: 660, top: 846, base: 962 };
const C2HD_STONE = typeof C2C_STONES !== 'undefined' ? C2C_STONES[0] : { x: 985, top: 905, base: 986, w: 56 };
function c2hd_rockCopy() {
  const r = C2HD_ROCK; P([[r.x - 120, r.base], [r.x - 128, r.top + 30], [r.x - 96, r.top + 4], [r.x - 20, r.top], [r.x + 70, r.top + 2], [r.x + 112, r.top + 22], [r.x + 124, r.base]]);
  X.fillStyle = '#4e4c52'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#1e1c22'; X.stroke();
  line(r.x - 90, r.top + 10, r.x + 80, r.top + 12, 4, '#6e6c74');
}
function c2hd_stonesCopy() {
  const st = C2HD_STONE, w = st.w;
  P([[st.x - w - 6, st.base], [st.x - w, st.top + 22], [st.x - w * 0.5, st.top + 2], [st.x + w * 0.3, st.top], [st.x + w * 0.9, st.top + 14], [st.x + w + 6, st.base]]);
  X.fillStyle = '#55525a'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1c22'; X.stroke();
  line(st.x - w * 0.6, st.top + 9, st.x + w * 0.5, st.top + 8, 3, '#76727a');
  ell(st.x + 6, st.top + 8, 22, 6); X.fillStyle = 'rgba(220,235,255,.5)'; X.fill();                    // the struck spot stays bright
}
const c2hd_rock = () => { if (typeof c2c_rock === 'function') c2c_rock(); else c2hd_rockCopy(); };
function c2hd_stones(t) { X.save(); X.beginPath(); X.rect(-3000, -3000, 4150, 9000); X.clip();
  if (typeof c2c_stones === 'function' && typeof c2c_T === 'function') c2c_stones(t); else c2hd_stonesCopy(); X.restore(); }
function c2hd_forge(t, cold = 0) {
  if (cold <= 0 && typeof c2hh_forge === 'function' && typeof c2c_rock === 'function') { c2hh_forge(t); return; }
  c2hd_coldForge(t, Math.max(0, cold));
}
function c2hd_coldForge(t, cold) {
  const r = C2HD_ROCK, tt = twos(t), lx = r.x + 22, ly = r.top - 20, h = 1 - cold;
  c2hd_rock(); c2hd_stones(t);
  if (h > 0) { const g = X.createRadialGradient(lx, ly, 4, lx, ly, 90); g.addColorStop(0, `rgba(255,150,60,${0.55 * h})`); g.addColorStop(1, 'rgba(255,120,40,0)'); X.fillStyle = g; circ(lx, ly, 90); X.fill(); }
  X.save(); X.translate(lx, ly + 2); X.scale(1.39, 0.72);
  P([[-30, -2], [-18, -22], [12, -21], [30, -6], [26, 16], [-4, 20], [-26, 14]]); X.fillStyle = mixHex('#3a3436', '#ff8a2a', 0.8 * h); X.fill(); X.lineWidth = 3; X.strokeStyle = '#1a1416'; X.stroke();
  P([[-12, -6], [2, -12], [14, -2], [2, 6]]); X.fillStyle = mixHex('#5a2a1a', '#ffe8a0', h); X.fill(); X.restore();
  for (let i = 0; i < 2; i++) { const u = (tt * 0.3 + i / 2) % 1; ell(lx + Math.sin(u * 5 + i) * 10 + u * 16, ly - 20 - u * 110, 8 + u * 18, 6 + u * 9); X.fillStyle = `rgba(120,116,126,${0.28 * (1 - u)})`; X.fill(); }   // a thin wisp
}
const c2hd_ring = t => { if (typeof c2hh_ring === 'function') c2hh_ring(t); };

// ---- the Hundred-Handers on the land (frown and push) ----
function c2hd_hhOpen(t, i, j) {
  const T = c2hd_T(), base = (i ? 0.8 : 1) * 0.65, dl = j * 0.03;                                    // settled as c2_hundred left them
  let u = base * (1 - 0.42 * ease((t - T.flinch - dl) / 0.25) + 0.2 * ease((t - T.glance - dl) / 0.6));  // they pull their arms in on "hated", ease a little after
  return lerp(u, 0.03, ease((t - T.reach - dl) / 0.45));                                             // and fold them up to reach against the hand
}
function c2hd_hhState(t, i) {
  const T = c2hd_T(), f = C2HD_FLIP[i] ? -1 : 1, scared = t > T.flinch;
  let tilt = -0.32, lookUp = 1.8, look = 0, eyes = 'open', mouth = 'flat', brow, L = [-0.05, 0.97], R = [-0.05, 0.97], crowd = { look: [0, -1], fear: 0 };
  if (scared) { brow = c2hd_worry(f < 0); eyes = t < T.flinch + 0.7 ? 'big' : 'open'; mouth = t < T.flinch + 0.45 ? 'O' : 'frown'; crowd.fear = 0.8;
    L = poseAt(t, [[0, [-0.05, 0.97]], [T.flinch, i === 1 ? 'fist' : [-0.05, 0.97]]], 0.3); }
  if (t > T.glance && t < T.lean) {                                                                  // the brothers look at one another
    const u = ease((t - T.glance) / 0.3) * (1 - ease((t - T.lean + 0.25) / 0.25));
    tilt = lerp(-0.32, 0.02, u); lookUp = lerp(1.8, 0, u); look = (i === 1 ? 1 : -1) * u;
    crowd.look = c2hd_mixV([0, -1], [i === 1 ? 0.9 : -0.9, 0.1], u);
  }
  if (t > T.v_push - 0.1) { tilt = -0.42; lookUp = 1.8; eyes = 'big'; crowd.look = [0, -1]; crowd.fear = 1;   // up at the hand of stars
    L = poseAt(t, [[0, L], [T.reach, 'up']], 0.35); R = poseAt(t, [[0, R], [T.reach + 0.06, 'up']], 0.35); }
  if (t > T.p2 - 0.16) { mouth = 'O'; crowd.shut = 0.5; }                                              // the gasp as it lands on them
  return { tilt, lookUp, look, face: { eyes, mouth, brow }, L, R, crowd };
}
function c2hd_hhAll(t) {
  const T = c2hd_T(), out = [];
  for (const [part, order] of [['fan', [1, 2, 0]], ['body', [0, 1, 2]]]) for (const i of order) {    // all the fans behind all the bodies (as c2_hundred)
    const dy = c2hd_sink(t, T.p2 + (i === 0 ? 0 : i === 1 ? 0.04 : 0.08), T.sinkH) * 820; if (dy >= 819) continue;
    const st = c2hd_hhState(t, i), y = C2HD_HY + EARTH_SHAKE.ground;
    X.save(); if (dy > 0) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + C2HD_HY + 4); X.clip(); }
    const g = c2hd_hh(t, i, { x: C2HD_HX[i], y: y + dy, open: j => c2hd_hhOpen(t, i, j), ...st }, part); if (g) out[i] = g;
    X.restore();
  }
  return out;
}
function c2hd_cycAll(t) {
  const T = c2hd_T(), out = [], dy = c2hd_sink(t, T.p1 + 0.03, T.sinkC) * 560; if (dy >= 559) return out;
  X.save(); if (dy > 0) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + 976); X.clip(); } X.translate(0, dy); c2hd_dropped(); X.restore();   // Arges's hammer goes under with him
  X.save(); if (dy > 0) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + C2HD_CY + 6); X.clip(); }
  for (const i of [1, 2, 0]) { const st = c2hd_cycState(t, i), yy = st.y + dy;
    X.save(); X.translate(st.x, yy); X.rotate(st.lean); X.translate(-st.x, -yy);
    out[i] = c2hd_cyc(t, i, { ...st, y: yy }); X.restore(); }
  X.restore();
  return out;
}

// ---- the Titans on the ridge (c1's row as c2_hundred left them), the huddle and the press ----
function c2hd_titX(t, k) {
  const T = c2hd_T(), [, x0, dx] = c2hd_row(), x = x0 + k * dx, xc = 1382;
  const tgt = k === 11 ? xc + 36 : k <= 5 ? xc + (k - 5) * 36 : xc + (k - 4) * 36;                  // Kronos pulled in next to Rhea (k 5), the rest close in
  return lerp(x, tgt, ease((t - T.huddle - (k === 11 ? 0.08 : rnd(k * 3) * 0.1)) / 0.42));
}
function c2hd_titans(t) {
  const T = c2hd_T(), [ROW, , , S0] = c2hd_row(), dy = c2hd_sink(t, T.p3 + 0.02, T.sinkT) * 240; if (dy >= 239) return;
  const order = [0, 1, 2, 3, 6, 7, 8, 9, 10, 11, 5, 4];                                              // Kronos before Rhea (her arm over him), Theia last (her hand on Rhea)
  onRidge(() => {
    c2hd_ridgeRim(t);
    const gy0 = k => RIDGE_Y(c2hd_titX(t, k)) + 6 + EARTH_SHAKE.ridge;
    if (dy > 0) for (let k = 0; k < 12; k++) { ell(c2hd_titX(t, k), gy0(k) - 1, 26, 6); X.fillStyle = '#05070a'; X.fill(); }   // the holes they go into
    for (const k of order) {
      const [i] = ROW[k], kr = i === 11, s = kr ? S0 * 0.9 : S0, x = c2hd_titX(t, k), gy = gy0(k), moving = t > T.huddle && t < T.huddle + 0.48;
      const huddled = t > T.huddle + 0.1, flip = huddled ? (kr || k >= 6) : (kr || k > 6), f = flip ? -1 : 1;
      let lean = kr ? 0 : -0.21 * (1 - 0.6 * ease((t - T.v_frown - 1.5) / 1.5)) - 0.08 * ease((t - T.flinch - k * 0.02) / 0.2) * (1 - ease((t - T.flinch - 0.8) / 0.6));
      let eyes = 'open', mouth = 'frown', lookUp = 0.5, look = 0, brow = c2hd_worry(flip, 0.6), L = 'rest', R = 'rest', acc;
      if (!kr && t > T.flinch && t < T.flinch + 0.45) { eyes = 'big'; mouth = 'O'; }
      if (t > T.v_push) { lookUp = 1; eyes = 'big'; if (!kr) R = k % 2 ? 'block' : R; }
      if (huddled) lean = 0;
      if (kr) { eyes = 'half'; brow = flip ? 1 : -1; lookUp = t > T.narrow ? 0.7 : -0.3; look = -0.2; mouth = 'flat';   // Kronos: unmoved, glaring up at his father
        if (!huddled) { L = c2hd_armTo(x, gy, s, -1, x + 22 * s, gy - 212 * s); R = c2hd_armTo(x, gy, s, 1, x - 20 * s, gy - 224 * s); } }
      if (i === 10 && huddled) { const kx = c2hd_titX(t, 11); R = c2hd_armTo(x, gy, s, 1, kx + 18, gy - 112); L = 'fist'; }   // Rhea pulls Kronos close
      if (i === 5 && huddled) { const rx = c2hd_titX(t, 5); R = c2hd_armTo(x, gy, s, 1, rx - 22, gy - 120); }                    // Theia holds Rhea's shoulder
      if (!kr && t > T.p3 - 0.18) { mouth = 'O'; eyes = 'big'; }
      if (!kr && huddled && !(i === 10 || i === 5)) L = k % 3 ? 'block' : 'fist';
      const back = kr ? 0 : -f * 9 * Math.max(0, -lean - 0.05) / 0.15;
      X.save(); if (dy > 0) { X.beginPath(); X.rect(x - 60, gy - 600, 120, 606); X.clip(); }
      X.translate(x + back, gy + dy); X.rotate(f * lean); X.translate(-x, -gy);
      TITAN(i, { t, x, y: gy, s, flip, L, R, eyes, mouth, lookUp, brow, look, shine: 0.22, dim: kr ? 0.24 : 0.14, seed: i, walk: moving ? 2.6 : 0, acc });
      X.restore();
    }
  });
}

// a moonlit rim and tufts along the ridge top, so the Titans read as standing on it (the night ridge is the colour of the hills behind)
function c2hd_ridgeRim(t) {
  const tt = twos(t), sh = EARTH_SHAKE.ridge;
  X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = 'rgba(150,175,205,.32)'; X.lineWidth = 4; X.beginPath();
  for (let x = 640; x <= 2240; x += 16) { const y = RIDGE_Y(x) + 7 + sh; x === 640 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke();
  X.strokeStyle = 'rgba(8,14,12,.55)'; X.lineWidth = 7; X.beginPath();
  for (let x = 640; x <= 2240; x += 16) { const y = RIDGE_Y(x) + 13 + sh; x === 640 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke();
  X.strokeStyle = 'rgba(120,150,170,.4)'; X.lineWidth = 2.5; X.beginPath();
  for (let k = 0; k < 70; k++) { const x = 650 + rnd(k * 4.3 + 9) * 1580, y = RIDGE_Y(x) + 7 + sh, h = 7 + 6 * rnd(k * 2.1), b = Math.sin(tt * 1.6 + x * 0.01) * 2.5;
    for (const j of [-1, 0, 1]) { X.moveTo(x + j * 3, y); X.lineTo(x + j * 3 + b + j * 2.5, y - h * (j ? 0.7 : 1)); } }
  X.stroke();
}
// a clear open hand for the insert: round palm, four long spread fingers, thumb out, one dark outline (local +x = where the fingers point)
function c2hd_openHand(x, y, a, s, col, ol, spread = 1, hol = null) {
  const parts = () => { ell(0, 0, 11 * s, 12.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { const fa = (f - 1.5) * 0.4 * spread, len = (f === 1 || f === 2 ? 22 : 18.5) * s;
      X.save(); X.rotate(fa); X.translate(7 * s, 0); rr(0, -2.6 * s, len, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(1.25 + 0.15 * spread); X.translate(6 * s, 0); rr(0, -3.2 * s, 13 * s, 6.4 * s, 3.2 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 4.5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  if (hol) { X.fillStyle = hol; ell(1.5 * s, 0, 6 * s, 7 * s); X.fill(); }                       // the palm's hollow
  X.restore();
}

// ---- Ouranos's hand of stars: one path through the three presses (near-layer coordinates; the ridge targets converted per frame) ----
const c2hd_ridgeTo = (x, y) => [x + (CAM.cx - 960) * 0.4, y + (CAM.cy - 540) * 0.4 * 0.6];
function c2hd_handPath(t) {
  const T = c2hd_T(), s = C2HD_HAND_S, cycTop = C2HD_CY - 520, hhTop = 268;
  const [tx, ty] = c2hd_ridgeTo(1400, RIDGE_Y(1400) + 6 - 196), [, rg] = c2hd_ridgeTo(1400, RIDGE_Y(1400) + 6);
  let x, tip, press = 0, gy = 950;
  if (t < T.p1) { const u = clamp((t - T.v_push) / (T.p1 - T.v_push)); x = lerp(860, 885, u); tip = lerp(300, cycTop, 0.5 * ease(u) + 0.5 * easeIn(u)); }   // fingers already in at the top, coming down
  else if (t < T.p1 + T.sinkC + 0.02) { x = 885; tip = Math.min(905, cycTop + c2hd_sink(t, T.p1 + 0.03, T.sinkC) * 560); press = ease((t - T.p1) / 0.12); }
  else if (t < T.p2) { const u = ease((t - T.p1 - T.sinkC - 0.02) / (T.p2 - T.p1 - T.sinkC - 0.02)); x = lerp(885, 1560, u); tip = lerp(905, hhTop, u) - Math.sin(u * Math.PI) * 260; }
  else if (t < T.p2 + 0.34) { x = 1560; tip = hhTop + c2hd_sink(t, T.p2, T.sinkH) * 820; press = ease((t - T.p2) / 0.12); }
  else if (t < T.p3) { const u = ease((t - T.p2 - 0.34) / (T.p3 - T.p2 - 0.34)), t0 = hhTop + c2hd_sink(T.p2 + 0.34, T.p2, T.sinkH) * 820; x = lerp(1560, tx, u); tip = lerp(t0, ty, u) - Math.sin(u * Math.PI) * 180; gy = lerp(950, rg, u); }
  else { x = tx; tip = Math.min(rg - 4, ty + c2hd_sink(t, T.p3 + 0.02, T.sinkT) * 240); press = ease((t - T.p3) / 0.12); gy = rg; }
  if (t > T.lift) { const u = easeIn((t - T.lift) / 0.7); tip -= 1100 * u; press *= 1 - u; }        // it lifts away into the sky
  return { x, tip, press, s, gy, y: tip - (90 - 40 * press) * s };
}
function c2hd_hand(t, a = 1) {
  const h = c2hd_handPath(t); if (h.tip < -200 || a <= 0) return;
  const { x, y, s, press } = h, tt = twos(t);
  X.save(); X.globalAlpha = a;
  X.fillStyle = 'rgba(80,100,180,.55)'; rr(x - 70 * s, y - 330 * s - 3000, 140 * s, 3000 + 60 * s, 60 * s); X.fill();   // the forearm reaching down out of the sky
  for (let i = 0; i < 40; i++) { circ(x + (rnd(i * 1.7) - 0.5) * 120 * s, y - 330 * s - rnd(i * 2.3) * 1500, (2 + 2 * rnd(i * 5)) * s); X.fillStyle = `rgba(255,250,225,${0.5 + 0.5 * Math.abs(Math.sin(tt * 1.6 + i))})`; X.fill(); }
  SKY_HAND(t, x, y, s, { press });
  X.restore();
}
function c2hd_handShadow(t) {                                                                        // its shadow on the grass grows as it comes down
  const T = c2hd_T(); if (t > T.lift + 0.3 || t < T.v_push) return; const h = c2hd_handPath(t), k = clamp(1 - (h.gy - h.tip) / 1300);
  if (k <= 0) return; X.save(); X.globalAlpha = 0.45 * k; ell(h.x, h.gy + 12, 300 * (0.5 + 0.5 * k), 34 * (0.5 + 0.5 * k)); X.fillStyle = '#04060c'; X.fill(); X.restore();
}
function c2hd_quake(t) { const T = c2hd_T(); let q = 0; for (const p of [T.p1, T.p2, T.p3]) if (t > p) q = Math.max(q, 0.7 * Math.exp(-(t - p) * 3.2)); return q; }
function c2hd_kick(t) { const T = c2hd_T(); let sx = 0, sy = 0; [[T.p1, 14], [T.p2, 18], [T.p3, 10]].forEach(([p, A]) => { const [a, b] = shake(t - p, A); sx += a; sy += b; }); return [sx, sy]; }
function c2hd_rifts(t) {
  const T = c2hd_T(), r = [], open = (p, d) => clamp((t - p + 0.03) / 0.18) * (1 - ease((t - p - d - 0.2) / 0.5));
  C2HD_CX.forEach((x, i) => r.push({ x: i === 2 ? c2hd_ax(t) : x, y: C2HD_CY - 4, w: 120, open: open(T.p1, T.sinkC) }));
  C2HD_HX.forEach(x => r.push({ x, y: C2HD_HY - 4, w: 175, open: open(T.p2, T.sinkH) }));
  return r;
}
// fireflies low over the grass: they scatter from where the hand comes down, then settle and dim
function c2hd_flies(t) {
  const T = c2hd_T(), tt = twos(t), hits = [[T.p1, 885, 900], [T.p2, 1560, 920], [T.p3, 1400, 760]], calm = 1 - 0.75 * ease((t - T.v_cutaway) / 2.5);
  for (let k = 0; k < 30; k++) {
    let x = -80 + rnd(k * 4.3 + 1) * 2300 + Math.sin(tt * 1.1 + k * 1.7) * 22 * calm, y = 740 + rnd(k * 6.1) * 230 + Math.cos(tt * 1.4 + k) * 14 * calm;
    for (const [p, hx, hy] of hits) { const d = t - p; if (d <= 0) continue; const dx = x - hx, dy = y - hy, dist = Math.hypot(dx, dy) || 1, k2 = Math.exp(-dist / 320) * (1 - Math.exp(-d * 3));
      x += dx / dist * 170 * k2; y += dy / dist * 90 * k2 - 60 * k2; }
    const a = (0.3 + 0.65 * Math.abs(Math.sin(tt * 2.1 + k * 1.3))) * (0.35 + 0.65 * calm);
    const g = X.createRadialGradient(x, y, 1, x, y, 14); g.addColorStop(0, `rgba(220,255,150,${0.5 * a})`); g.addColorStop(1, 'rgba(220,255,150,0)'); X.fillStyle = g; circ(x, y, 14); X.fill();
    circ(x, y, 3); X.fillStyle = `rgba(236,255,170,${a})`; X.fill(); }
}
// grass tufts combed by the night wind (as c2_hundred's), flattened by each press
function c2hd_grass(t, y0, y1, n, seed) {
  const T = c2hd_T(), tt = twos(t);
  X.lineCap = 'round'; X.lineWidth = 4; X.strokeStyle = '#122019'; X.beginPath();
  for (let k = 0; k < n; k++) { const x = -150 + rnd(k * 3.1 + seed) * 2400, y = y0 + rnd(k * 5.3 + seed) * (y1 - y0), h = 16 + 14 * rnd(k * 7 + seed);
    let bend = Math.sin(tt * 1.6 + x * 0.008) * 5 + Math.sin(tt * 3.1 + k) * 1.5;
    for (const [p, hx] of [[T.p1, 885], [T.p2, 1560]]) { const d = t - p; if (d < 0 || d > 1.2) continue; const R = 80 + d * 800, dx = x - hx; bend += Math.sign(dx) * 20 * Math.exp(-((Math.abs(dx) - R) ** 2) / 9000) * (1 - d / 1.2); }
    for (const j of [-1, 0, 1]) { X.moveTo(x + j * 5, y); X.lineTo(x + j * 5 + bend + j * 4, y - h * (j ? 0.75 : 1)); } }
  X.stroke();
}
// ---- the faces in the land and the sky ----
function c2hd_gaia(t) {
  const T = c2hd_T();
  if (t < T.narrow + 0.15) return { eyes: 'open', mouth: 'smile', look: 1, up: 0.4 };                // proud, as c2_hundred left her
  if (t < T.v_push) return { eyes: 'open', mouth: t > T.very ? 'frown' : 'flat', look: t > T.children ? 0.9 : 0.4, up: t > T.children ? 0.2 : 1, brow: 0.7 };   // her smile goes: worry
  if (t < T.gaiaShut) return { eyes: t > T.p1 && t < T.p1 + 0.3 ? 'closed' : 'big', mouth: 'O', look: t < T.p1 ? 0.6 : 1, up: 0.6, brow: 1 };
  const w = t > T.wince ? ease((t - T.wince) / 0.4) : 0;
  return { eyes: 'closed', mouth: t > T.wince && t < T.wince + 0.9 ? 'O' : 'frown', look: 0, brow: 0.8 + 0.4 * w, crack: 0.75 * w, lean: 0.12 * w };
}
function c2hd_sky(t) {                                                                               // Ouranos: frowning (never afraid), then the slow smile
  const T = c2hd_T();
  let brow = -1.3, eyes = 'open', mouth = 'frown', look = 0.7, lookDown = 1;
  if (t > T.narrow) { brow = lerp(-1.3, -1.6, ease((t - T.narrow) / 0.25)); eyes = 'half'; look = lerp(0.8, 0, ease((t - T.sweep0) / (T.sweep1 - T.sweep0))); }
  if (t > T.lean) eyes = 'open';
  if (t > T.b_smile) { look = -0.5; eyes = 'half'; brow = lerp(-1.5, 0.35, ease((t - T.smile) / 0.7)); mouth = t > T.smile + 0.18 ? 'smile' : 'flat'; }
  return { brow, eyes, mouth, look, lookDown };
}
// clouds sliding across his beard (drawn in front of the face, above the hills)
function c2hd_clouds(t) {
  X.save(); X.beginPath(); X.rect(-400, -600, 3000, 1080); X.clip();
  for (let i = 0; i < 4; i++) { const x = ((rnd(i * 3.7) * 1600 + t * (22 + 8 * rnd(i))) % 1900) - 100, y = 418 + i * 18 + rnd(i * 5.1) * 14;
    X.fillStyle = `rgba(22,28,52,${0.62 - i * 0.06})`; ell(x, y, 190, 22); X.fill(); ell(x + 80, y - 14, 110, 20); X.fill(); ell(x - 90, y - 6, 90, 15); X.fill();
    X.fillStyle = 'rgba(120,130,170,.18)'; ell(x + 40, y - 20, 120, 5); X.fill(); }
  X.restore();
}
// the land and the children at t (frown and push draw this same world)
function c2hd_place(t, o = {}) {
  const T = c2hd_T(), out = {};
  PLACES.earth_night(t, { gaia: c2hd_gaia(t), skyFace: o.skyFace ?? c2hd_sky(t), quake: c2hd_quake(t), rifts: c2hd_rifts(t), starTurn: 0.0016 * (t - C2HD_STAR0()),
    back: () => { if (o.clouds) c2hd_clouds(t); c2hd_flies(t); c2hd_titans(t); c2hd_grass(t, 902, 930, 120, 2); c2hd_handShadow(t); },
    cast: () => { c2hd_ring(t); c2hd_forge(t); out.cyc = c2hd_cycAll(t); out.hh = c2hd_hhAll(t); },
    front: () => { c2hd_grass(t, 990, 1080, 150, 5); if (o.hand) c2hd_hand(t); } });
  return out;
}

// ---------- the cutaway: the earth cut open like a map ----------
const C2HD_LIFT = 475;                                                                                // how far the land lifts as the camera tilts down
const C2HD_CH = { cyc: { x: 340, y: 1355, rx: 255, ry: 132 }, hh: { x: 960, y: 1342, rx: 340, ry: 152 }, tit: { x: 1590, y: 1175, rx: 300, ry: 108 } };
const C2HD_SHAFT = { x: 1335, bx: 1215, by: 1252, cx: 1300, cy: 1080, w: 26 };                       // Briareos's shaft: from the chamber up to the turf where he went under
function c2hd_shaftPath(tTop, from, endY) {                                                          // the shaft's centre line (and the arm that runs up it)
  const sh = C2HD_SHAFT; X.beginPath();
  if (from) { X.moveTo(from[0], from[1]); X.quadraticCurveTo(sh.bx - 30, sh.by + 10, sh.bx, sh.by); } else X.moveTo(sh.bx, sh.by);
  X.quadraticCurveTo(sh.bx + 50, (sh.by + sh.cy) / 2, sh.cx, sh.cy); X.quadraticCurveTo(sh.x - 6, (sh.cy + tTop) / 2 + 30, sh.x, endY ?? tTop + 4);
}
const c2hd_lift = t => { const T = c2hd_T(); return C2HD_LIFT * ease((t - T.tilt0) / (T.tilt1 - T.tilt0)); };
const c2hd_top = x => GROUND_Y(x) + 80;                                                              // the cut runs under the near grass
function c2hd_beam(t, x, top, bot, w, shut) {                                                        // a thin beam of light from a crack in the turf down into a chamber
  const k = 1 - ease(shut), tt = twos(t); if (k <= 0.01) return;
  const g = X.createLinearGradient(0, top, 0, bot); g.addColorStop(0, `rgba(210,225,255,${0.55 * k})`); g.addColorStop(1, 'rgba(210,225,255,0)'); X.fillStyle = g;
  P([[x - w * k, top], [x + w * k, top], [x + w * 3.2 * k, bot], [x - w * 3.2 * k, bot]]); X.fill();
  for (let i = 0; i < 6; i++) { const ph = (tt * 0.6 + rnd(i * 3 + x)) % 1; circ(x + (rnd(i + x) - 0.5) * w * 3 * k, top + ph * (bot - top), 2); X.fillStyle = `rgba(230,236,255,${0.6 * k * (1 - ph)})`; X.fill(); }   // dust motes in it
  if (shut > 0 && shut < 1) for (let i = 0; i < 7; i++) { const ph = (shut * 2 + rnd(i)) % 1; circ(x + (rnd(i * 5 + x) - 0.5) * 24, top + ph * 120, 3 + 2 * rnd(i)); X.fillStyle = '#4a3424'; X.fill(); }   // crumbs as it closes
}
function c2hd_chamberKids(t, fear) {
  const out = {}, T = c2hd_T(), tt = twos(t), shiver = k => Math.sin(tt * 30 + k) * 1.2 * fear, sh = { shine: 0.75, dim: 0 };
  // the Cyclopes (left): Brontes's arm round Arges, Steropes leaning in, all looking up at their beam
  { const c = C2HD_CH.cyc, fy = c.y + c.ry - 20, s = 0.56, up = t > T.shutC + 0.3 ? 0.1 : 1;
    const B = [c.x - 105, fy], A = [c.x + 5, fy], S = [c.x + 115, fy];
    const gA = c2hd_cyc(t, 2, { x: A[0] + shiver(1), y: A[1], s, flip: false, pose: 'crouch', L: 'cradle', R: 'cradle', look: 0.3, lookY: -0.9 * up, mouth: 'frown', brow: 'worry', hammer: -1, tilt: t > T.shutC ? 0.3 : 0.1, lid: t > T.shutC + 0.2 ? 1 : 0, ...sh });
    c2hd_cyc(t, 0, { x: B[0], y: B[1], s, flip: false, pose: 'crouch', L: 'cradle', R: c2hd_armTo(B[0], B[1], s, 1, A[0] + 22, A[1] - 205 * s, 88 * s), look: 0.4, lookY: -0.95 * up, mouth: 'frown', brow: 'worry', hammer: 0, ...sh });
    c2hd_cyc(t, 1, { x: S[0] + shiver(2), y: S[1], s, flip: true, pose: 'crouch', L: c2hd_armTo(S[0], S[1], s, -1, A[0] + 34, A[1] - 150 * s, 88 * s), R: 'cradle', look: -0.4, lookY: -0.95 * up, mouth: 'O', brow: 'worry', hammer: 1, ...sh });
    void gA; }
  // the Hundred-Handers (centre): curled, crowns of arms folded up tight, leaning together; Briareos's one arm up the shaft (drawn after)
  { const c = C2HD_CH.hh, fy = c.y + c.ry - 18, s = 0.6;
    [[2, c.x - 150, false], [0, c.x - 5, true], [1, c.x + 140, true]].forEach(([i, x, fl], n) => {
      const look = i === 1 ? 0.6 : n === 0 ? 0.5 : 0.3;
      c2hd_hh(t, i, { x: x + shiver(n + 4), y: fy, s, dim: 0, pose: 'crouch', drop: 88 * s, open: j => 0.12 + 0.02 * Math.sin(tt * 2 + j), flip: fl,
        crowd: { look: [look, -1], fear }, face: { eyes: 'open', mouth: fear > 0.9 ? 'O' : 'frown', brow: c2hd_worry(!fl) }, look: look * 0.6, lookUp: 1.8, tilt: -0.3,
        L: 'cradle', R: 'cradle' }); if (i === 1) out.bri = [x + 52 * s, fy - 290 * s + 88 * s + 24 * s]; }); }
  // the Titans (right, the long chamber): Rhea holds Kronos close, Theia holds Rhea; the sisters left, the brothers right, all looking up
  { const c = C2HD_CH.tit, fy = c.y + c.ry - 14, [ROW, , , S0] = c2hd_row(), s = 0.28, seq = [];
    for (let k = 0; k < 12; k++) { if (k === 11) continue; seq.push(k); if (k === 5) seq.push(11); }
    const xs = {}; seq.forEach((k, n) => { xs[k] = c.x - 255 + n * 46.5; });
    const order = [0, 1, 2, 3, 6, 7, 8, 9, 10, 11, 5, 4]; void S0;
    for (const k of order) { const [i] = ROW[k], kr = i === 11, x = xs[k] + (kr ? 0 : shiver(k + 9)), flip = kr || k >= 6, ss = kr ? s * 0.9 : s;
      let L = 'cradle', R = 'cradle', eyes = 'big', brow = c2hd_worry(flip, 0.7), mouth = 'frown', lookUp = t > T.shutT + 0.3 ? 0.2 : 1;
      if (kr) { eyes = 'half'; brow = 1; mouth = 'flat'; lookUp = 1; L = 'rest'; R = 'rest'; }
      if (i === 10) R = c2hd_armTo(x, fy, ss, 1, xs[11] + 14, fy - 200 * ss, 88 * ss);
      if (i === 5) R = c2hd_armTo(x, fy, ss, 1, xs[5] - 16, fy - 230 * ss, 88 * ss);
      TITAN(i, { t, x, y: fy, s: ss, flip, pose: 'crouch', L, R, eyes, brow, mouth, lookUp, shine: 0.6, seed: i }); } }
  return out;
}
function c2hd_section(t) {
  const T = c2hd_T(), tt = twos(t);
  X.beginPath(); X.moveTo(-400, 2300); for (let x = -400; x <= 2320; x += 20) X.lineTo(x, c2hd_top(x)); X.lineTo(2320, 2300); X.closePath();   // the cut face of the earth
  { const g = X.createLinearGradient(0, 880, 0, 1700); g.addColorStop(0, '#3e2c1e'); g.addColorStop(1, '#1a120c'); X.fillStyle = g; X.fill(); }
  X.lineWidth = 6; X.strokeStyle = '#2a4a26'; X.beginPath(); for (let x = -400; x <= 2320; x += 20) X.lineTo(x, c2hd_top(x) + 3); X.stroke();   // the turf's edge
  X.save(); X.setLineDash([18, 12]); X.lineWidth = 3; X.strokeStyle = 'rgba(214,180,130,.28)';           // map lines: strata contours
  for (let k = 0; k < 5; k++) { X.beginPath(); for (let x = -400; x <= 2320; x += 30) X.lineTo(x, 990 + k * 150 + Math.sin(x * 0.004 + k * 1.3) * 26 + Math.sin(x * 0.011 + k) * 8); X.stroke(); }
  X.restore();
  X.strokeStyle = '#2a1c12'; X.lineWidth = 4;                                                            // roots hanging down, stirring
  for (let i = 0; i < 18; i++) { const x = -200 + i * 135 + rnd(i) * 60; X.beginPath(); X.moveTo(x, c2hd_top(x)); X.quadraticCurveTo(x + 20, c2hd_top(x) + 60, x - 10 + Math.sin(tt * 0.8 + i) * 4, c2hd_top(x) + 90 + rnd(i * 3) * 70); X.stroke(); }
  for (let i = 0; i < 12; i++) { const x = rnd(i * 4.3) * 1900, y = 1000 + rnd(i * 7.1) * 620; if (Object.values(C2HD_CH).some(c => Math.hypot((x - c.x) / (c.rx + 60), (y - c.y) / (c.ry + 50)) < 1)) continue; ROCK(x, y, 0.2 + 0.1 * rnd(i), i); }
  { const g = X.createRadialGradient(960, 1700, 50, 960, 1700, 700); g.addColorStop(0, 'rgba(255,140,60,.12)'); g.addColorStop(1, 'rgba(255,140,60,0)'); X.fillStyle = g; X.fillRect(200, 1100, 1520, 700); }   // the warm deep below
  X.lineCap = 'round'; X.strokeStyle = '#0c0806'; X.lineWidth = 26;                                      // tunnels between the chambers (the map's paths)
  X.beginPath(); X.moveTo(C2HD_CH.cyc.x + 230, C2HD_CH.cyc.y + 40); X.quadraticCurveTo(700, 1500, C2HD_CH.hh.x - 300, C2HD_CH.hh.y + 50); X.stroke();
  X.beginPath(); X.moveTo(C2HD_CH.hh.x + 310, C2HD_CH.hh.y - 30); X.quadraticCurveTo(1290, 1330, C2HD_CH.tit.x - 310, C2HD_CH.tit.y + 30); X.stroke();
  const sh = C2HD_SHAFT, tTop = c2hd_top(sh.x);                                                          // Briareos's shaft up to the turf
  X.lineCap = 'butt'; X.strokeStyle = '#0c0806'; X.lineWidth = sh.w * 2; c2hd_shaftPath(tTop); X.stroke(); X.lineCap = 'round';
  for (const k of ['cyc', 'hh', 'tit']) { const c = C2HD_CH[k]; ell(c.x, c.y, c.rx, c.ry); X.fillStyle = '#0c0806'; X.fill();
    X.save(); X.setLineDash([14, 10]); X.lineWidth = 4; X.strokeStyle = 'rgba(214,180,130,.5)'; X.stroke(); X.restore();
    const gl = X.createRadialGradient(c.x, c.y + c.ry * 0.3, 10, c.x, c.y, c.rx); gl.addColorStop(0, `rgba(255,220,150,${0.26 + 0.05 * Math.sin(tt * 2 + c.x)})`); gl.addColorStop(1, 'rgba(255,220,150,0)'); X.fillStyle = gl; ell(c.x, c.y, c.rx, c.ry); X.fill();
    for (let i = 0; i < 4; i++) { const ph = (tt * 0.5 + rnd(i + c.x)) % 1; circ(c.x + (rnd(i * 3 + c.x) - 0.5) * c.rx, c.y - c.ry + 8 + ph * c.ry * 0.8, 2.4); X.fillStyle = `rgba(110,90,70,${0.8 * (1 - ph)})`; X.fill(); } }   // grit trickling from the roof
  c2hd_beam(t, C2HD_CH.cyc.x + 25, c2hd_top(C2HD_CH.cyc.x + 30) + 4, C2HD_CH.cyc.y - C2HD_CH.cyc.ry + 30, 7, clamp((t - T.shutC) / 0.3));
  c2hd_beam(t, C2HD_CH.tit.x - 30, c2hd_top(C2HD_CH.tit.x - 20) + 4, C2HD_CH.tit.y - C2HD_CH.tit.ry + 24, 7, clamp((t - T.shutT) / 0.3));
  c2hd_beam(t, sh.x, tTop + 4, tTop + 120, 6, 0);                                                         // light down the top of the shaft, onto the last hand
  const kids = c2hd_chamberKids(t, t > T.shutC ? 1 : 0.8), [bx0, by0] = kids.bri;
  // Briareos's long arm up the shaft, his open hand near the turf, feeling for the light
  const hx = sh.x, hy = tTop + 46 + Math.sin(tt * 3) * 2, sk = mixHex(C2HD_SKIN[1], '#0b0b14', 0), hs = 0.95;
  { const gl = X.createRadialGradient(hx, hy, 4, hx, hy, 70); gl.addColorStop(0, 'rgba(255,230,170,.6)'); gl.addColorStop(1, 'rgba(255,230,170,0)'); X.fillStyle = gl; circ(hx, hy, 70); X.fill(); }
  X.strokeStyle = shade(sk, 0.48); X.lineWidth = 19 * hs; c2hd_shaftPath(tTop, [bx0, by0], hy + 14); X.stroke();   // one of his hundred arms, from his shoulder up the shaft
  X.strokeStyle = shade(sk, 0.84); X.lineWidth = 14 * hs; c2hd_shaftPath(tTop, [bx0, by0], hy + 14); X.stroke();
  c2hd_openHand(hx, hy, -Math.PI / 2 + Math.sin(tt * 2.6) * 0.12, hs * 1.25, shade(sk, 0.94), shade(sk, 0.4), 0.85 + 0.15 * Math.sin(tt * 4));   // open, fingers spread to the light
}

// ---------- the insert: the last hand through the turf, and the smile ----------
const C2HD_LAST = { x: 1335, y: 952 };                                                                 // where Briareos went under
function c2hd_lastHand(t) {
  const T = c2hd_T(), tt = twos(t), { x, y } = C2HD_LAST, cl = ease((t - T.close) / (T.closed - T.close)), sk = mixHex(C2HD_SKIN[1], '#0b0b14', C2HD_DIM), hs = 2.4;
  const sinkY = 70 * ease((t - T.close - 0.05) / 0.35), wig = Math.sin(tt * 4.2) * 0.16 * (1 - cl), reach = 0.15 * ease((t - T.v_shut) / 0.4);   // fingers stretch toward the light, then are pulled under
  const gap = 34 * (1 - cl);
  if (cl < 1) { ell(x, y, 30 + gap, 6 + gap * 0.25); X.fillStyle = '#05060a'; X.fill(); }                                   // the crack in the turf
  { const a = 0.6 * (1 - cl), g = X.createRadialGradient(x, y - 60, 4, x, y - 60, 120); g.addColorStop(0, `rgba(255,230,170,${a})`); g.addColorStop(1, 'rgba(255,230,170,0)'); X.fillStyle = g; circ(x, y - 60, 120); X.fill(); }   // it shines
  if (cl < 0.98) {
    X.save(); X.beginPath(); X.rect(x - 300, y - 400, 600, 400 + 2); X.clip();
    const wx = x - 6, wy = y + 10 + sinkY, hx = x + 6 + Math.sin(tt * 1.7) * 3, hy = y - 92 + sinkY - reach * 30;
    X.strokeStyle = shade(sk, 0.48); X.lineWidth = 46; X.lineCap = 'round'; X.beginPath(); X.moveTo(wx, wy + 60); X.lineTo(hx, hy + 30); X.stroke();
    X.strokeStyle = shade(sk, 0.84); X.lineWidth = 36; X.beginPath(); X.moveTo(wx, wy + 60); X.lineTo(hx, hy + 30); X.stroke();
    c2hd_openHand(hx, hy + 6, -Math.PI / 2 + wig, hs, shade(sk, 0.94), shade(sk, 0.4), 0.85 + reach, shade(sk, 0.84));
    X.restore(); }
  { const tc = '#15221c', dc = '#1c1a18';                                                                // the turf lips closing over it, clods pouring in
    for (const k of [-1, 1]) { const w = 60 + (1 - cl) * 10; X.fillStyle = dc; ell(x + k * (gap + w * 0.5), y + 4, w * 0.6, 10); X.fill(); X.fillStyle = tc; ell(x + k * (gap + w * 0.5), y - 2, w * 0.55, 7); X.fill(); }
    if (t > T.close && t < T.closed + 0.2) for (let k = 0; k < 14; k++) { const ph = ((t - T.close) * 2.4 + rnd(k)) % 1, sd = (rnd(k * 3) - 0.5); circ(x + sd * 90 * (1 - ph), y - 40 * (1 - ph) + Math.abs(sd) * 20, 4 + 4 * rnd(k)); X.fillStyle = k % 3 ? '#3a2a1c' : '#1e160e'; X.fill(); } }
  if (t > T.close + 0.2) { const d = t - T.close - 0.2; for (let k = 0; k < 6; k++) { const u = clamp(d / 1.6); ell(x + (k - 2.5) * 26 * (0.6 + u), y - 8 - u * 44 * (0.5 + rnd(k)), 22 + u * 30, 8 + u * 9); X.fillStyle = `rgba(96,92,96,${0.5 * (1 - u)})`; X.fill(); } }   // dust puffs up and settles
}
function c2hd_dawn(t) {                                                                                 // a cold grey dawn creeping over the empty hills
  const T = c2hd_T(), dw = ease((t - T.dawn) / 1.4); if (dw <= 0) return;
  X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createLinearGradient(0, 380, 0, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.55, `rgba(110,100,110,${0.2 * dw})`); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(-400, 380, 2800, 520);
  X.restore();
}

// ---------- 3. framings [zoom, focus x, focus y] (0..1 of the world) ----------
const c2hd_f = (z, x, y) => [z, x / 1920, y / 1080];
const C2HD_F = {
  shut: [c2hd_f(3.0, 1340, 880), c2hd_f(3.1, 1338, 884)],                 // insert: the last hand in the turf
  smile: [c2hd_f(1.4, 740, 500), c2hd_f(1.45, 748, 494)],                 // close two-shot: his face low over the hills, Gaia below
};
const c2hd_k = (t, z, x, y) => [t, z, x / 1920, y / 1080];

// ---------- 4. views ----------
VIEW('c2_hidden.frown', (t, V) => {                                // LowAngle Wide: his face of stars over the giants
  const T = c2hd_T(), hh = handheld(t, t > T.hated ? 1.4 : 0.6, 5);
  camPath(t, [c2hd_k(V.t, 1.3, 1180, 392), c2hd_k(T.hated, 1.32, 1172, 388), c2hd_k(T.day, 1.35, 1160, 384), c2hd_k(V.t1, 1.36, 1155, 382)], hh[0], hh[1]);
  const lean = ease((t - T.lean) / 0.6);                                                               // his face leans closer on "first day"
  c2hd_place(t, { clouds: true, skyFace: { ...c2hd_sky(t), world: true, far: 0.35, x: 808 + 14 * lean, y: 268 + 16 * lean, s: 1.5 + 0.09 * lean } });
});
VIEW('c2_hidden.push', (t, V) => {                                 // HighAngle Wide: the hand of stars, three presses
  const T = c2hd_T(), [kx, ky] = c2hd_kick(t);
  camPath(t, [c2hd_k(V.t, 1.06, 1100, 645), c2hd_k(T.p2 + 0.1, 1.08, 1130, 646), c2hd_k(T.huddle + 0.06, 1.12, 1200, 650), c2hd_k(T.p3 - 0.06, 1.5, 1440, 660), c2hd_k(V.t1, 1.55, 1450, 662)], kx, ky);   // in on the Titans as it comes for them
  c2hd_place(t, { skyFace: false, hand: true });
});
VIEW('c2_hidden.cutaway', (t, V) => {                              // TiltDown: the land lifts and the earth is cut open below
  const T = c2hd_T();
  camPath(t, [c2hd_k(V.t, 1.55, 1450, 662), c2hd_k(T.tilt1, 1.0, 960, 540), c2hd_k(T.inside, 1.0, 960, 538), c2hd_k(V.t1, 1.015, 962, 532)]);
  const S = c2hd_lift(t);
  X.save(); X.translate(0, -S);
  PLACES.earth_night(t, { gaia: c2hd_gaia(t), skyFace: false, quake: c2hd_quake(t), starTurn: 0.0016 * (t - C2HD_STAR0()), empty: false,
    back: () => { c2hd_flies(t); c2hd_grass(t, 902, 930, 120, 2); }, cast: () => { c2hd_ring(t); c2hd_forge(t, ease((t - T.inside) / 1.8)); },   // the forge cools as they are buried
    front: () => { c2hd_hand(t, 1 - ease((t - T.lift - 0.45) / 0.3)); } });
  c2hd_section(t);
  X.restore();
});
VIEW('c2_hidden.shut', (t, V) => {                                 // Insert: the last hand covered; + beat smile ("enjoyed his own cruelty")
  const T = c2hd_T(); viewCam(t, V, C2HD_F, 0, 0, 0.6);
  const dw = ease((t - T.dawn) / 1.4);
  PLACES.earth_night(t, { night: 1 - 0.22 * dw, gaia: c2hd_gaia(t), skyFace: { ...c2hd_sky(t), world: true, far: 0.35, x: 830, y: 360, s: 1.3 }, starTurn: 0.0016 * (t - C2HD_STAR0()),
    back: () => { c2hd_dawn(t); c2hd_flies(t); c2hd_grass(t, 902, 930, 120, 2); },
    cast: () => { c2hd_ring(t); c2hd_forge(t, 1); c2hd_lastHand(t); },
    front: () => { c2hd_grass(t, 990, 1080, 150, 5); } });
  if (t > T.b_smile) { const g = c2hd_gaia(t), w = ease((t - T.b_smile - 0.3) / 0.4);                  // a tear on Gaia's cheek
    if (w > 0) layer(0.6, () => { const ph = ((t - T.b_smile) * 0.35) % 1, x = GAIA_HILL.x + 96 * GAIA_HILL.s, y = GAIA_HILL.y + (14 + ph * 70 + (g.lean || 0) * 30) * GAIA_HILL.s;
      ell(x, y, 6, 10); X.fillStyle = `rgba(170,210,240,${0.85 * w})`; X.fill(); }); }
});

SHOT('c2_hidden', {
  plan(S) {
    const T = c2hd_T(), ev = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, ...(len ? { len } : {}) });
    sfx(T.narrow - 0.45, 'lore-ouranos-appears-b', 0.4);                                                            // a deep cold rumble across the sky on "hated"
    sfx(T.flinch, 'whoosh-air', 0.22);                                                                 // the crowns of arms pull in
    sfx(T.flinch + 0.02, 'gasp-male', 0.45);                                                           // the giants' and Cyclopes' O mouths
    ev(T.glance + 0.1, 'bed-giants-murmur', 0.45, 1.3);                                                // the brothers' heads murmur, looking at one another
    ev(T.v_push + 0.02, 'impact-whoosh-deep', 0.5, 1.2);                                               // the hand of stars comes down
    ev(T.p1 - 0.18, 'gasp-male', 0.75, 0.9);                                                           // the Cyclopes gasp (O mouths) as it lands
    ev(T.p1 - 0.02, 'stone-holds', 1.0, 0.8); ev(T.p1, 'rock-crack', 0.65, 0.9);                        // the press: stone creaks, the turf cracks
    ev(T.p2 - 0.14, 'gasp-male', 0.6, 0.8);                                                            // the Hundred-Handers' gasp
    ev(T.p2 - 0.02, 'stone-holds', 1.0, 0.8); ev(T.p2 + 0.01, 'rock-crack', 0.75, 0.9);
    ev(T.huddle + 0.05, 'robes-rustle', 1.3, 0.6);                                                     // the Titans scramble together
    ev(T.p3 - 0.16, 'gasp-female-surprised', 0.6, 0.8);                                                // Rhea's gasp as the hand comes for them
    ev(T.p3 - 0.02, 'stone-holds', 0.85, 0.7); ev(T.p3 + 0.01, 'rock-crack', 0.55, 0.8);
    ev(T.tilt0 + 0.05, 'short-wind-swoosh', 0.2, 0.8);                                                 // the tilt down into the earth
    ev(T.wince, 'earth-groan', 1.0, 2.2);                                                              // Gaia's deep earthen groan as she winces
    ev(T.shutC, 'debris-fall', 0.35, 0.6); ev(T.shutT, 'debris-fall', 0.3, 0.6);                         // the beams pinch shut
    ev(T.close, 'debris-fall', 0.85, 1.4);                                                             // the soil pours shut over the last hand
                                                                // and settles
    ev(T.smile, 'giant-hum', 0.8, 1.6);                                                                // a low satisfied hum from the sky as he smiles
  },
  amb: [{ name: 'wind-hills', gain: 0.16 }, { name: 'bed-night-crickets', gain: 0.22, get t1() { return c2hd_T().close + 0.15; } }],
});
