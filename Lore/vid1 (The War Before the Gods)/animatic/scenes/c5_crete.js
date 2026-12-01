// c5_crete (crete_night), script v2.1: "Earth and Sky sent her to Lyctus, a town on the island of Crete. There, she gave birth to her
// youngest child, a boy called Zeus. Gaia took the baby to bring up herself. She carried him through the night and hid him in a cave
// on Mount Aegaeum."
// Round 2 (27 Nov), the c4_first pilot's approach: every story word gets a face change, every action gets a reaction from the other
// character, the baby is a clearly readable swaddled newborn (hood, round face, tiny hand: the c4 babies' design) from his first frame.
// Views: island (wide: the island at night, waves washing the beach, the town's lamps; Rhea, heavy with child, walks the shore road
// toward the town gate, card THE ISLAND OF CRETE; on "Lyctus" she looks up at the town, tag LYCTUS; on "island of Crete" a pang stops
// her under the gate lamp, the owl on the pine turns its head to her) | birth (medium: she walks on to the wall's end and kneels on
// "gave birth"; a warm bloom swells round her and the newborn cries in her arms; she gasps, then smiles and lifts him on "child";
// + beat newborn on "a boy called Zeus": close-up, his tiny hand reaches for her cheek, she draws him to it, smiling through tears,
// tag ZEUS) | gaia_takes (wide: the ground swells behind Rhea and Gaia rises out of it, kneeling, huge, grass for hair; Rhea looks up,
// kisses his brow on "took", lifts him on "baby"; Gaia bends down and her earthen hands take him, their eyes meet, Gaia nods on "to
// bring up herself" and holds him at her chest on her palms;
// + beat carry on "carried": Gaia stands, turns and strides right up the rise toward the mountain (the camera pulls back as she stands,
// then glides with her; the earth closes behind her), the owl on the pine hoots and lifts off as she comes, Rhea left kneeling,
// reaching after her, a sob) | cave (another angle, up at the cave: Gaia, bowed into the warm mouth, lays him on a bed of moss on
// "hid him" and rests one finger on his chest; his tiny fist closes round it on "cave", the cave's light swells; far below on the
// coast road a tiny Rhea walks back left and looks back once on "Mount Aegaeum"; tag MOUNT AEGAEUM).
// Layout (the pilot's): 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c5c_t = null;
function c5c_T() {
  if (c5c_t) return c5c_t;
  const sh = TL.shots.find(s => s.id === 'c5_crete'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, lyc: w('Lyctus'), island: w('island'), crete: w('Crete'), there: w('There'), gave: w('gave birth'),
    birth: w('birth'), youngest: w('youngest'), child: w('child'), boy: w('a boy'), zeus: w('Zeus'), gaia: w('Gaia took'), took: w('took'),
    baby: w('the baby'), bring: w('to bring'), herself: w('herself'), carried: w('carried'), night: w('night'), hid: w('hid him'),
    cave: w('cave'), mount: w('Mount'), aeg: w('Aegaeum') };
  T.v_birth = view('birth').t; T.v_takes = view('gaia_takes').t; T.v_cave = view('cave').t;
  T.b_new = view('birth').beats.find(b => b.v === 'newborn').t; T.b_carry = view('gaia_takes').beats.find(b => b.v === 'carry').t;
  // island: the card, the tag, Rhea looks up at the town on "Lyctus", the pang on "island of Crete" (the owl turns to her)
  T.card = T.t0 + 0.2; T.cardEnd = T.v_birth - 0.38;
  T.tagL = T.lyc + 0.04; T.tagLEnd = T.island - 0.05; T.lookTown = T.lyc + 0.06;
  T.pang0 = T.island + 0.05; T.pang1 = T.pang0 + 0.6;
  // birth: she walks on to the wall's end, kneels on "gave birth"; the bloom on "birth"; the cry; she lifts him a little on "child"
  T.stop = T.gave; T.kneel = T.stop + 0.12; T.bloom = T.birth + 0.06; T.cry0 = T.bloom + 0.08; T.cry1 = T.youngest + 0.5;
  T.up0 = T.child; T.up1 = T.child + 0.4;
  // newborn: the tiny hand reaches on "a boy", the coo; she draws him to her cheek on "Zeus" and breathes out; tag ZEUS
  T.reach0 = T.boy + 0.12; T.reach1 = T.reach0 + 0.4; T.coo = T.boy + 0.22;
  T.cheek0 = T.zeus; T.cheek1 = T.zeus + 0.35; T.sigh = T.cheek0 + 0.1;
  T.tagZ = T.b_new - 0.15; T.tagZEnd = T.v_takes - 0.27;
  // gaia_takes: the ground swells, Gaia rises; Rhea looks up (gasp), kisses his brow on "took", lifts him on "baby"; Gaia's hands come
  // down and cup him; eyes meet; the nod on "to bring up herself"; Rhea lets go; Gaia brings him to her chest and looks down at him
  T.swell = T.gaia + 0.02; T.rise0 = T.gaia + 0.14; T.rise1 = T.rise0 + 0.62; T.rLook = T.gaia + 0.2;
  T.kiss0 = T.took; T.kiss1 = T.took + 0.3; T.lift0 = T.baby + 0.15; T.lift1 = T.lift0 + 0.42;
  T.reachG = T.lift0 + 0.05; T.cup = T.lift1 + 0.08; T.nod0 = T.bring + 0.3; T.nod1 = T.nod0 + 0.42;
  T.release = T.herself - 0.05; T.chest1 = T.herself + 0.55; T.gLook = T.chest1 - 0.2;
  // carry: she rises to her feet on "carried", turns right and strides up the rise; Rhea reaches after her, sobs; the owl hoots and
  // lifts off on "the night"; the earth closes behind her
  T.stand0 = T.carried - 0.06; T.stand1 = T.stand0 + 0.38; T.turn = T.stand0 + 0.12; T.walk0 = T.stand1 - 0.06;
  T.reachAfter = T.carried + 0.15; T.sob = T.carried + 0.25; T.hoot = T.night - 0.3; T.owlOff = T.night - 0.05;
  // cave: she lowers him onto the moss (already moving at the cut), done on "hid him"; one finger on his chest; his fist closes round it
  // on "cave" and the cave's light swells; tag MOUNT AEGAEUM; far below, Rhea looks back once on "Mount"
  T.lay0 = T.v_cave - 0.3; T.lay1 = T.hid + 0.05; T.finger = T.hid + 0.12; T.grab = T.cave; T.glow = T.cave;
  T.tagM = T.cave + 0.02; T.tagMEnd = T.t1 - 0.27; T.back0 = T.mount; T.back1 = T.mount + 0.62; T.ease = T.aeg;
  return (c5c_t = T);
}

// ---------- 2. the world ----------
const C5C_R = { x0: 335, x: 720, y: CRETE_ROAD_Y, s: 0.5 }, C5C_RV = 2.6;   // Rhea on the shore road (stops at x 720); her walk (steps a second)
const C5C_G = { x: 860, y: 1000, s: 1.7, ground: 900 }, C5C_GV = 3.0;     // Gaia rising behind Rhea (her knees stay in the earth); her stride
const C5C_HI = { x: 1250, y: 812, s: 1.55 };                               // Gaia kneeling on the ledge at the cave (cave angle)
const C5C_BS = 0.56, C5C_HBS = 0.6;                                        // the baby near / at the cave
const C5C_HAIR = '#7a4a22', C5C_RSKIN = '#e0b48c', C5C_GSKIN = '#8a6a4a', C5C_GROBE = '#5a6a34';
const C5C_DROP = { stand: 0, sit: 40, kneel: 62, crouch: 88 };
const c5c_rot = (lx, ly, a) => [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a)];
const c5c_lp = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c5c_mix = (a, b, u) => { a = poseOf(a); b = poseOf(b); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
// the arm vector (in arm lengths, as god() takes it) that puts a hand of the figure at (x, y, s) on world point (tx, ty)
function c5c_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
function c5c_glowAt(x, y, r, a, col = '255,214,140') { if (a <= 0) return; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// a swaddled newborn (the c4 babies' design, Zeus's brown hair): cream cloth, a hood round a round face, a tiny hand out of the cloth.
// o: eyes 'sleep'|'open'|'squeeze', mouth 'calm'|'coo'|'cry', hand 'open'|'fist'|'wave'|'none' (drawn apart), reachTo [x, y] + reach 0..1
function c5c_babyGeo(x, y, s, a) { const p = (lx, ly) => { const [rx, ry] = c5c_rot(lx * s, ly * s, a); return [x + rx, y + ry]; };
  return { head: p(44, -3), hand: p(10, -25), feet: p(-50, 0), chest: p(14, -8), mid: [x, y], R: 18 * s }; }
function c5c_midForHead(hx, hy, s, a) { const [rx, ry] = c5c_rot(44 * s, -3 * s, a); return [hx - rx, hy - ry]; }
// the tiny arm out of the cloth (from the hand's place toward a point) and the hand at its end: open or a fist
function c5c_tinyHand(t, g, s, o) {
  const tt = twos(t); let [px, py] = g.hand; if (o.hand === 'wave') { px += Math.sin(tt * 7) * 3 * s; py += Math.cos(tt * 5) * 2 * s; }
  if (o.reachTo && (o.reach || 0) > 0) { const dx = o.reachTo[0] - px, dy = o.reachTo[1] - py, d = Math.hypot(dx, dy) || 1, L = Math.min(d * o.reach, 26 * s), qx = px + dx / d * L, qy = py + dy / d * L; line(px, py, qx, qy, 11 * s, '#b8a888'); line(px, py, qx, qy, 8 * s, '#f3ead8'); px = qx; py = qy; }
  const hr = 6.5 * s; X.fillStyle = '#f2c9a6'; X.strokeStyle = '#b08866'; X.lineWidth = 2.4 * s;
  if (o.hand !== 'fist') for (let i = 0; i < 4; i++) { const an = -2.3 + i * 0.5; ell(px + Math.cos(an) * hr * 1.15, py + Math.sin(an) * hr * 1.15, 2.4 * s, 3.6 * s, an + Math.PI / 2); X.fill(); X.stroke(); }
  circ(px, py, hr); X.fill(); X.stroke();
  if (o.hand === 'fist') for (let i = 0; i < 3; i++) line(px - hr * 0.5 + i * hr * 0.5, py - hr * 0.3, px - hr * 0.5 + i * hr * 0.5, py + hr * 0.4, 1.6 * s, '#b08866');   // the little knuckles
  return [px, py];
}
function c5c_baby(t, x, y, s, a, o = {}) {
  const tt = twos(t), g = c5c_babyGeo(x, y, s, a), ol = '#8a7a60';
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  ell(-6, 0, 52, 27); X.fillStyle = '#f3ead8'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = 'rgba(138,122,96,.8)';                                              // the wrap's folds
  for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = '#efe4cc'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();   // the hood
  X.restore();
  const [hx, hy] = g.head, R = g.R;                                                                   // the face, always upright
  circ(hx, hy, R); X.fillStyle = '#f2c9a6'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#b08866'; X.stroke();
  X.save(); circ(hx, hy, R); X.clip(); X.fillStyle = C5C_HAIR; ell(hx - 2 * s, hy - R * 0.95, R * 0.7, R * 0.32); X.fill(); X.restore();
  for (const k of [-1, 1]) { circ(hx + k * 10 * s, hy + 6 * s, 4.2 * s); X.fillStyle = 'rgba(236,128,120,.45)'; X.fill(); }   // pink cheeks
  const ey = hy - 1 * s, sleep = o.eyes === 'sleep' || (o.eyes === 'open' && blinkAt(t, 7));
  for (const k of [-1, 1]) { const ex = hx + k * 6.5 * s;
    if (o.eyes === 'squeeze') line(ex - 3.5 * s, ey - 1.5 * s, ex + 3.5 * s, ey + 1 * s * k, 2.6 * s, DARK);
    else if (sleep) { X.beginPath(); X.arc(ex, ey - 1.2 * s, 3.4 * s, 0.25, Math.PI - 0.25); X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.stroke(); }
    else { circ(ex, ey, 2.6 * s); X.fillStyle = DARK; X.fill(); circ(ex + 0.9 * s, ey - 0.9 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill(); } }
  const my = hy + 8 * s;
  if (o.mouth === 'coo') { ell(hx, my, 2.6 * s, 3 * s); X.fillStyle = '#9a3a3a'; X.fill(); }
  else if (o.mouth === 'cry') { ell(hx, my + 0.5 * s, 4 * s, 3.4 * s + Math.abs(Math.sin(tt * 14)) * 1.2 * s); X.fillStyle = '#7a2a2a'; X.fill(); }
  else { X.beginPath(); X.arc(hx, my - 2 * s, 3 * s, 0.4, Math.PI - 0.4); X.lineWidth = 2.2 * s; X.strokeStyle = '#8a4a3a'; X.stroke(); }
  const handAt = o.hand === 'none' ? g.hand : c5c_tinyHand(t, g, s, o);
  return { ...g, handAt };
}
// a hand drawn again on top of the bundle (holding it)
function c5c_handDot(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
// a big earthen hand over the bundle: the palm and three fingers curling over toward (dx, dy)
function c5c_cup(x, y, s, skin, dx, dy) {
  const ol = shade(skin, 0.55), a0 = Math.atan2(dy, dx);
  circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ol; X.stroke();
  for (let j = 0; j < 3; j++) { const an = a0 + (j - 1) * 0.5, fx = x + Math.cos(an) * 19 * s, fy = y + Math.sin(an) * 19 * s;
    ell(fx, fy, 9 * s, 5.6 * s, an); X.fillStyle = skin; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = ol; X.stroke(); }
}
// just the fingertips of such a hand, drawn over the bundle's edge (the palm stays under him)
function c5c_tips(x, y, s, skin, dx, dy, r = 21, k = 1) {
  const ol = shade(skin, 0.55), a0 = Math.atan2(dy, dx);
  for (let j = 0; j < 3; j++) { const an = a0 + (j - 1) * 0.5, fx = x + Math.cos(an) * r * s, fy = y + Math.sin(an) * r * s;
    ell(fx, fy, 7 * s * k, 4.6 * s * k, an); X.fillStyle = skin; X.fill(); X.lineWidth = 2.6 * s * k; X.strokeStyle = ol; X.stroke(); }
}
// one finger laid from her hand (the figure's own hand at x0, y0, size s) onto the baby's chest: the other fingers curled, a thumb
function c5c_finger(x0, y0, x1, y1, s, skin) {
  const ol = shade(skin, 0.55), a = Math.atan2(y1 - y0, x1 - x0), r = 17 * s, bx = x0 + Math.cos(a) * r * 0.5, by = y0 + Math.sin(a) * r * 0.5;
  line(bx, by, x1, y1, 11 * s, ol); line(bx, by, x1, y1, 7.6 * s, skin);
  for (let j = 0; j < 3; j++) { const an = a + 0.75 + j * 0.42; ell(x0 + Math.cos(an) * r * 0.86, y0 + Math.sin(an) * r * 0.86, 6.4 * s, 4.4 * s, an); X.fillStyle = skin; X.fill(); X.lineWidth = 2.4 * s; X.strokeStyle = ol; X.stroke(); }
  ell(x0 + Math.cos(a - 1.0) * r * 0.9, y0 + Math.sin(a - 1.0) * r * 0.9, 7.6 * s, 4.2 * s, a - 0.5); X.fillStyle = skin; X.fill(); X.lineWidth = 2.4 * s; X.strokeStyle = ol; X.stroke();
}

// ---------- Rhea at t (near views): where she is, her pose, arms, face, and the baby in her arms ----------
function c5c_rx(t) { const T = c5c_T(), v = 68 * C5C_R.s * C5C_RV; return C5C_R.x0 + v * (clamp(t, T.t0, T.pang0) - T.t0 + clamp(t - T.pang1, 0, T.stop - T.pang1)); }
const c5c_rWalking = t => { const T = c5c_T(); return (t >= T.t0 && t < T.pang0) || (t > T.pang1 && t < T.stop); };
// the bundle (its middle and angle) from the birth on: in her arms, then lifted to Gaia, then at Gaia's chest; null before the birth
function c5c_bundle(t, gk) {
  const T = c5c_T(), s = C5C_BS, x = C5C_R.x, hipK = C5C_R.y - 150 * C5C_R.s + 62 * C5C_R.s;
  if (t < T.bloom) return null;
  const tt = twos(t), K = (hx, hy, a) => ({ h: [hx, hy], a });
  const k0 = K(x + 46, hipK - 40, -0.2), k1 = K(x + 44, hipK - 52, -0.35), k2 = K(752, 808, -0.85), k3 = K(x + 42, hipK - 54, -0.4),
    k4 = K(744, 810, -0.95), k5 = K(803, 785, -0.3);
  const seq = [[T.up0, T.up1, k1], [T.cheek0, T.cheek1, k2], [T.v_takes + 0.06, T.v_takes + 0.36, k3], [T.kiss0, T.kiss1, k4], [T.lift0, T.lift1, k5]];
  let h = k0.h.slice(), a = k0.a;
  for (const [a0, a1, k] of seq) { const u = ease((t - a0) / (a1 - a0)); h = c5c_lp(h, k.h, u); a = lerp(a, k.a, u); }
  if (t < T.cry1) { h[1] += Math.sin(tt * 6) * 1.6; a += Math.sin(tt * 6) * 0.03; }                         // she rocks him while he cries
  let m = c5c_midForHead(h[0], h[1], s, a);
  if (gk && t > T.release) {                                                                                  // in Gaia's hands: to her chest, then to her front as she turns
    const u = ease((t - T.release) / (T.chest1 - T.release)), tu = ease((t - T.turn + 0.1) / 0.3);
    const tgt = c5c_lp([gk.x - 48, gk.sh + 124], [gk.x + 92, gk.sh + 112], tu);
    m = c5c_lp(m, tgt, Math.max(u, tu)); a = lerp(a, lerp(-0.45, -0.35, tu), Math.max(u, tu));
  }
  return { x: m[0], y: m[1], a };
}
function c5c_r(t) {
  const T = c5c_T(), R0 = C5C_R, s = R0.s, y = R0.y, tt = twos(t), x = c5c_rx(t), walking = c5c_rWalking(t);
  let pose = 'stand', dy = 0;
  if (t >= T.kneel) pose = 'kneel'; else if (t >= T.stop + 0.05) pose = 'crouch';
  if (t >= T.kneel) { const d = t - T.kneel; dy = d < 0.5 ? 4 * Math.exp(-9 * d) * Math.sin(d * 30) : 0; }   // she settles onto her knees
  const drop = C5C_DROP[pose] * s, shY = y - 290 * s + drop, hipY = y - 150 * s + drop;
  const arm = (side, tx, ty) => c5c_arm(x, y, s, side, tx, ty, drop);
  const out = { x, y: y + dy, s, pose, walk: walking ? C5C_RV : 0, belly: t < T.bloom ? 1 : 0, look: 0.25, lookUp: 0.05, tilt: 0, eyes: 'open', brow: 0.8, mouth: 'flat', blink: undefined, acc: undefined, dim: 0.25 };
  if (t < T.bloom) {                                                                                         // walking, the pang, kneeling: a hand on the belly
    const onBelly = arm(1, x + 44, hipY - 28), low = arm(-1, x + 30, hipY - 8), ph = tt * C5C_RV * Math.PI, swing = [0.12 + 0.2 * Math.sin(ph), 0.96];
    const pang = t >= T.pang0 && t < T.pang1 + 0.25 ? ease((t - T.pang0) / 0.15) * (1 - ease((t - T.pang1) / 0.25)) : 0;
    const both = Math.max(pang, ease((t - T.stop + 0.1) / 0.2));
    out.R = onBelly; out.L = c5c_mix(walking ? swing : 'rest', low, both);
    const up = ease((t - T.lookTown) / 0.35) * (1 - ease((t - T.lookTown - 1.3) / 0.4));                   // she looks up at the town on "Lyctus"
    out.lookUp = 0.05 + 0.45 * up; out.look = lerp(0.25, -0.2, up);
    if (pang > 0) { out.tilt = 0.2 * pang; out.eyes = pang > 0.5 ? 'closed' : 'open'; out.brow = 0.8 + 0.5 * pang; out.mouth = pang > 0.4 ? 'frown' : 'flat'; out.y += 3 * pang; out.blink = false; }
    if (t >= T.pang1 + 0.25) { out.brow = 1.0; out.lookUp = 0.1; }
    if (t >= T.stop) { out.eyes = 'closed'; out.mouth = 'O'; out.tilt = 0.12; out.brow = 1.2; out.blink = false; }   // she kneels; the effort
    return out;
  }
  // with the baby: the bundle, her hands under it, her face
  const gk = c5c_gKey(t), b = c5c_bundle(t, gk), g = c5c_babyGeo(b.x, b.y, C5C_BS, b.a);
  let R = arm(1, g.mid[0] + 14, g.mid[1] + 16), L = arm(-1, g.feet[0] + 8, g.feet[1] + 12), holdL = true;   // R under his middle (elbow tucked in), L under his feet
  const rel = ease((t - T.release) / 0.5);
  if (rel > 0) { R = c5c_mix(R, arm(1, x + 26, shY + 32), rel); L = c5c_mix(L, arm(-1, x + 14, shY + 38), rel); holdL = rel < 0.15; }   // her empty hands to her chest
  const after = ease((t - T.reachAfter) / 0.35) * (1 - ease((t - T.reachAfter - 0.75) / 0.4));          // one hand reaches after Gaia as she goes
  if (after > 0) R = c5c_mix(R, arm(1, x + 72, shY + 6), after);
  out.L = L; out.R = R; out.holdL = holdL; out.baby = b;
  if (t < T.v_takes) {                                                                                       // her face, word by word
    out.lookUp = -0.8; out.look = 0.4; out.brow = 0.35; out.dim = 0.12;
    if (t < T.bloom + 0.15) { out.eyes = 'closed'; out.mouth = 'O'; out.blink = false; }
    else if (t < T.bloom + 0.5) { out.eyes = 'big'; out.mouth = 'O'; out.blink = false; }                 // she sees him
    else out.mouth = 'smile';
    if (t > T.cry1 - 0.2) out.acc = 'tear';
    if (t > T.up0) out.lookUp = -0.6;
    if (t > T.cheek0 + 0.1) { out.eyes = 'closed'; out.tilt = 0.12; out.blink = false; }                   // cheek to cheek, eyes shut, smiling
  } else {
    out.look = 0.5; out.lookUp = -0.5; out.brow = 0.6; out.mouth = 'smile'; out.acc = 'tear';
    if (t > T.rLook && t < T.rLook + 0.3) { out.eyes = 'big'; out.mouth = 'O'; out.lookUp = 0.75; out.blink = false; }   // the earth opens behind her
    else if (t >= T.rLook + 0.3 && t < T.kiss0) { out.lookUp = 0.75; out.mouth = 'smile'; }
    if (t >= T.kiss0 && t < T.lift0) { out.tilt = 0.22 * ease((t - T.kiss0) / 0.2); out.eyes = 'closed'; out.lookUp = -0.4; out.mouth = 'flat'; out.blink = false; }
    if (t >= T.lift0) { out.lookUp = 0.75; out.brow = 0.9; out.mouth = 'flat'; }
    if (t >= T.cup && t < T.release + 0.3) { out.mouth = 'smile'; out.lookUp = 0.8; }                         // eyes meet: a brave small smile
    if (t >= T.release + 0.3) { out.brow = 1.1; out.mouth = 'frown'; out.lookUp = 0.6; }
    if (t >= T.turn) { out.look = 1; out.lookUp = 0.45; out.brow = 1.25; out.mouth = 'frown'; }
    const d = t - T.sob; if (d > 0 && d < 0.8) out.y += Math.sin(d * 34) * 1.3 * Math.sin(d / 0.8 * Math.PI);   // the sob shakes her
  }
  return out;
}

// ---------- Gaia (near views): rising behind Rhea, taking him, standing and striding off right ----------
// her key numbers at t: x, shoulders y (sh), pose, base y, facing, walking
function c5c_gKey(t) {
  const T = c5c_T(), G = C5C_G, s = G.s;
  if (t < T.rise0) return null;
  const rise = easeOut((t - T.rise0) / (T.rise1 - T.rise0)), up = ease((t - T.stand0) / (T.stand1 - T.stand0)), walking = t > T.walk0;
  const x = G.x + (walking ? 68 * s * C5C_GV * (t - T.walk0) : 0);
  const shK = G.y - 290 * s + 62 * s, shS = CRETE_NEAR_Y(x) - 290 * s;
  const sh = up > 0 ? lerp(shK, shS, up) : shK + (1 - rise) * 660;
  const kneel = up < 1 && sh + 290 * s - 62 * s >= G.ground - 4;                                           // kneeling while her knees are in the earth
  const y = kneel ? sh + 290 * s - 62 * s : sh + 290 * s;
  return { x, sh, pose: kneel ? 'kneel' : 'stand', y, flip: t < T.turn, walking, rise, up, s };
}
// a woman of earth: grass growing from her crown, flowers in her hair, moss on her robe
function c5c_gDeco(t, o, g, f) {
  const tt = twos(t), s = o.s, [hx, hy] = g.head, R = g.R, tl = (o.tilt || 0) * f, dim = o.dim || 0, tone = c => mixHex(c, '#0b0b14', dim);
  X.save(); X.strokeStyle = tone('#6a9a3a'); X.lineWidth = 3.2 * s; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < 17; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 16) + tl, r0 = R * 0.94, bx = hx + Math.cos(a) * r0, by = hy + Math.sin(a) * r0, len = R * (0.26 + 0.22 * rnd(i * 3 + 1)), sw = Math.sin(tt * 2.2 + i * 0.9) * 0.22;
    X.moveTo(bx, by); X.quadraticCurveTo(bx + Math.cos(a) * len * 0.55, by + Math.sin(a) * len * 0.55, bx + Math.cos(a + sw) * len, by + Math.sin(a + sw) * len); }
  X.stroke(); X.restore();
  const fl = [['#f4efe0', -1.02, 0.35], ['#f2d25a', -1.06, 0.85], ['#e8a0b4', 1.02, 0.45], ['#f4efe0', 1.05, 0.95], ['#f2d25a', -0.6, -0.72], ['#e8a0b4', 0.55, -0.78]];
  for (const [c, kx, ky] of fl) { const px = hx + kx * R, py = hy + ky * R, sw = Math.sin(tt * 1.6 + kx * 3) * 1.5 * s;
    for (let p = 0; p < 5; p++) { const an = p * 1.2566; circ(px + sw + Math.cos(an) * 4.5 * s, py + Math.sin(an) * 4.5 * s, 3.4 * s); X.fillStyle = tone(c); X.fill(); }
    circ(px + sw, py, 2.6 * s); X.fillStyle = tone('#d8a030'); X.fill(); }
  const drop = C5C_DROP[o.pose || 'stand'] * s, sh = o.y - 290 * s + drop;
  for (let i = 0; i < 7; i++) { const mx = o.x + (rnd(i * 4.7 + 2) - 0.5) * 90 * s, my = sh + 40 * s + rnd(i * 3.3) * 100 * s; ell(mx, my, (9 + 7 * rnd(i)) * s, (5 + 3 * rnd(i * 2)) * s, rnd(i) * 3); X.fillStyle = tone(i % 2 ? '#4a5a28' : '#6a7a3c'); X.fill(); }
}
// Gaia's figure: GAIA_BODY with her hands on world targets (o.Lt / o.Rt) and, with o.bow (radians), her upper body bowed forward about
// her hips (two passes: the legs as they are, then the torso, arms and head turned about the hip). Returns head, hands, mouth in world px.
function c5c_gaiaFig(o) {
  const s = o.s, f = o.flip ? -1 : 1, drop = C5C_DROP[o.pose || 'stand'] * s, hipY = o.y - 150 * s + drop, piv = [o.x, hipY - 10 * s], b = (o.bow || 0) * f;
  const toLocal = p => { const [rx, ry] = c5c_rot(p[0] - piv[0], p[1] - piv[1], -b); return [piv[0] + rx, piv[1] + ry]; };
  const toWorld = p => { const [rx, ry] = c5c_rot(p[0] - piv[0], p[1] - piv[1], b); return [piv[0] + rx, piv[1] + ry]; };
  const armOf = (side, tgt, pose) => { if (!tgt) return pose || 'rest'; const q = toLocal(tgt); return c5c_arm(o.x, o.y, s, side, q[0], q[1], drop); };
  const base = { ...o, L: armOf(-1, o.Lt, o.L), R: armOf(1, o.Rt, o.R) };
  if (Math.abs(b) < 1e-3) { const g = GAIA_BODY(base); c5c_gDeco(o.t, base, g, f); return g; }
  X.save(); X.beginPath(); X.rect(-4000, piv[1], 12000, 6000); X.clip(); GAIA_BODY({ ...base, L: [0, -1], R: [0, -1] }); X.restore();
  ell(piv[0], piv[1], 66 * s * 1.25, 30 * s); X.fillStyle = mixHex(C5C_GROBE, '#0b0b14', o.dim || 0); X.fill();   // the hip, where she bends
  X.save(); X.translate(piv[0], piv[1]); X.rotate(b); X.translate(-piv[0], -piv[1]); X.beginPath(); X.rect(-4000, -6000, 12000, 6000 + piv[1] + 6 * s); X.clip();
  const g = GAIA_BODY(base); c5c_gDeco(o.t, base, g, f); X.restore();
  return { ...g, head: toWorld(g.head), hands: g.hands.map(toWorld), mouth: toWorld(g.mouth) };
}
// Gaia in the near views (drawn in the cast hook; clipped at the ground while her legs are still in the earth)
function c5c_gDraw(t, b) {
  const T = c5c_T(), k = c5c_gKey(t); if (!k) return null;
  const s = k.s, G = C5C_G, gg = b ? c5c_babyGeo(b.x, b.y, C5C_BS, b.a) : null;
  let Lt = null, Rt = null;                                                  // her hands: down at her sides, then onto the bundle's ends, then under it
  if (gg && t >= T.reachG) {
    const reach = ease((t - T.reachG) / 0.4), under = ease((t - T.release) / 0.3), sx = k.x, sy = k.sh + 150 * s;
    const lOn = c5c_lp([gg.feet[0] - 16, gg.feet[1] + 8], [gg.feet[0] + 4, gg.feet[1] + 18], under), rOn = c5c_lp([gg.head[0] + 18, gg.head[1] + 10], [gg.head[0] - 8, gg.head[1] + 20], under);
    Lt = c5c_lp([sx - 70 * s, sy], lOn, reach); Rt = c5c_lp([sx + 70 * s, sy], rOn, reach);
  }
  const eyesOpen = t > T.rise1 - 0.12, nod = t > T.nod0 && t < T.nod1 ? Math.sin((t - T.nod0) / (T.nod1 - T.nod0) * Math.PI) * 0.22 : 0;
  let lookUp = -0.6, mouth = eyesOpen ? 'smile' : 'flat', eyes = eyesOpen ? 'half' : 'closed', look = 0;
  if (t > T.gLook) lookUp = -0.95;                                                                             // down at the baby in her arms
  if (t > T.turn + 0.1) { lookUp = 0.05; mouth = 'flat'; eyes = 'open'; look = 0.5; }                         // off to the mountain
  c5c_glowAt(k.x, k.sh + 80 * s, 420, 0.2 * k.rise, '120,170,90');                                            // her soft green light
  X.save(); if (k.y > CRETE_NEAR_Y(k.x) + 1) { X.beginPath(); X.rect(-4000, -6000, 12000, 6000 + G.ground); X.clip(); }
  const lean = 0.16 * ease((t - T.reachG + 0.1) / 0.4) * (1 - ease((t - T.release) / 0.5));                 // she bends down to Rhea to take him
  const fig = c5c_gaiaFig({ t, x: k.x, y: k.y, s, pose: k.pose, flip: k.flip, walk: k.walking ? C5C_GV : 0, Lt, Rt, eyes, mouth, lookUp, look,
    tilt: 0.08 + nod, dim: 0.2, blink: eyesOpen ? undefined : false, bow: lean });
  X.restore();
  return { k, fig };
}
// the earth swelling and tearing open behind Rhea as Gaia rises: a dome first, then a torn hole with clods; it closes after she leaves.
// front false: the dome and the hole's far half (behind her); front true: the hole's near half, its torn rim, clods and dust (over her)
function c5c_hole(t, front) {
  const T = c5c_T(), G = C5C_G, d = t - T.swell; if (d < 0) return;
  const dome = ease(d / 0.16) * (1 - ease((t - T.rise0 - 0.02) / 0.1)), open = ease((t - T.rise0) / 0.2) * (1 - ease((t - T.walk0 - 0.15) / 0.5)), cy = G.ground;
  if (!front) {
    if (dome > 0) { ell(G.x, cy - 2, 150, 46 * dome); X.fillStyle = '#1c261e'; X.fill(); X.strokeStyle = '#2a3a2a'; X.lineWidth = 4; X.stroke();
      X.strokeStyle = '#0a0d0b'; X.lineWidth = 4; for (let i = 0; i < 5; i++) { const a = -Math.PI + i * 0.7 + 0.3; X.beginPath(); X.moveTo(G.x, cy - 30 * dome); X.lineTo(G.x + Math.cos(a) * 130, cy - 2 + Math.sin(a) * 40 * dome); X.stroke(); } }
    if (open > 0) { ell(G.x, cy, 175 * open, 30 * open); X.fillStyle = '#0a0c0a'; X.fill(); }
    if (t > T.walk0 + 0.4) { ell(G.x, cy, 120, 14); X.fillStyle = '#18201a'; X.fill(); }                    // the turned earth where she rose
    return;
  }
  if (open > 0) { X.save(); X.beginPath(); X.rect(G.x - 400, cy, 800, 200); X.clip(); ell(G.x, cy, 175 * open, 30 * open); X.fillStyle = '#0a0c0a'; X.fill(); X.restore();
    X.strokeStyle = '#2e3a2a'; X.lineWidth = 7; X.beginPath(); X.ellipse(G.x, cy, 175 * open, 30 * open, 0, 0.05, Math.PI - 0.05); X.stroke();
    X.fillStyle = '#26301e'; for (let i = 0; i < 9; i++) { const a = 0.2 + i * 0.33, px = G.x + Math.cos(a) * 178 * open, py = cy + Math.sin(a) * 31 * open; ell(px, py, 16 + 6 * rnd(i), 9, a); X.fill(); }   // torn turf on its rim
    X.strokeStyle = '#2a3a26'; X.lineWidth = 3; X.beginPath(); for (let i = 0; i < 24; i++) { const a = 0.15 + i * 0.12, px = G.x + Math.cos(a) * 182 * open, py = cy + Math.sin(a) * 33 * open; X.moveTo(px, py); X.lineTo(px + Math.sin(twos(t) * 2 + i) * 4, py - 12); } X.stroke(); }
  const dc = t - T.rise0; if (dc > 0 && dc < 1.1) for (let k = 0; k < 18; k++) {                                    // clods thrown up
    const x0 = G.x + (rnd(k * 3.3) - 0.5) * 300, vx = (rnd(k * 1.7) - 0.5) * 300, vy = -(260 + 300 * rnd(k * 2.9)), x = x0 + vx * dc, y = cy + vy * dc + 900 * dc * dc;
    if (y > cy + 10) continue; circ(x, y, 5 + 6 * rnd(k)); X.fillStyle = k % 3 ? '#3a2e22' : '#4a5a2a'; X.fill(); }
  if (dc > 0 && dc < 1.4) for (let k = 0; k < 6; k++) { const a = clamp(1 - dc / 1.4) * 0.3, x = G.x + (k - 2.5) * 70 + dc * (k - 2.5) * 40; ell(x, cy - 6 - dc * 40, 60 + dc * 60, 20 + dc * 20); X.fillStyle = `rgba(80,74,60,${a})`; X.fill(); }   // dust
}
// the birth light: a warm bloom that swells round her on "birth", then lingers; golden motes drift up
function c5c_bloom(t, x, y, front) {
  const T = c5c_T(), d = t - T.bloom; if (d < -0.25 || t > T.v_takes + 0.3) return;
  if (!front) { const a = d < 0 ? 0.5 * (1 + d / 0.25) : 0.5 * Math.max(0.35, 1 - d / 1.5); c5c_glowAt(x, y, 300, a, '255,210,140'); return; }
  const fa = d < 0 ? 0.95 * (1 + d / 0.25) : 0.95 * clamp(1 - d / 0.45); c5c_glowAt(x, y - 10, 240, fa, '255,238,196');   // the flash hides the change
  if (d > 0) for (let i = 0; i < 12; i++) { const u = (d * 0.35 + rnd(i)) % 1, px = x + (rnd(i * 3) - 0.5) * 160 + Math.sin(d * 2 + i) * 10, py = y + 40 - u * 220; circ(px, py, 2.4); X.fillStyle = `rgba(255,226,150,${0.8 * (1 - u) * clamp(1 - d / 3)})`; X.fill(); }
}
// the owl on its bough of the slim pine (swaying with it): it turns its head, blinks, turns to Rhea at the pang, hoots at Gaia, lifts off
function c5c_owl(t) {
  const T = c5c_T(), P0 = CRETE_OWL_PERCH, tt = twos(t), d = t - T.owlOff, sway = Math.sin(tt * 1.1 + 0.6) * 560 * 0.012 * 2;
  let x = P0.x + sway, y = P0.y, fly = 0;
  if (d > 0) { fly = 1; x += 520 * d + 200 * d * d; y += -700 * d + 120 * d * d; }
  const idle = Math.sin(tt * 0.55), toR = t > T.pang0 && t < T.pang0 + 1.4, toG = t > T.hoot - 0.5;
  const turn = fly ? 0.6 : toR || toG ? -0.7 : idle > 0.4 ? 0.7 : idle < -0.5 ? -0.5 : 0;
  X.save(); X.translate(x, y);
  if (fly) { const fl = Math.sin(tt * 18); X.fillStyle = '#2e2820';
    for (const k of [-1, 1]) { P([[0, -4], [k * 18, -10 - 26 * fl], [k * 46, -6 - 30 * fl], [k * 30, 4]]); X.fill(); } }
  ell(0, 0, 13, 18); X.fillStyle = '#3e352a'; X.fill(); ell(1, 5, 8, 11); X.fillStyle = '#6a5c48'; X.fill();     // body, pale breast
  const hx = turn * 3, hy = -20; circ(hx, hy, 12); X.fillStyle = '#463c30'; X.fill();
  P([[hx - 11, hy - 6], [hx - 8, hy - 18], [hx - 3, hy - 9]]); X.fill(); P([[hx + 11, hy - 6], [hx + 8, hy - 18], [hx + 3, hy - 9]]); X.fill();   // ear tufts
  const bl = blinkAt(t, 41) && !fly && !(t > T.hoot && t < T.hoot + 0.4);
  for (const k of [-1, 1]) { const ex = hx + k * 5 + turn * 2; if (bl) line(ex - 3, hy, ex + 3, hy, 2, '#1a1410'); else { circ(ex, hy, 3.6); X.fillStyle = '#f2d86a'; X.fill(); circ(ex + turn, hy, 1.7); X.fillStyle = '#0a0806'; X.fill(); } }
  P([[hx + turn * 2 - 2, hy + 3], [hx + turn * 2 + 2, hy + 3], [hx + turn * 2, hy + 8]]); X.fillStyle = '#c8a050'; X.fill();
  if (t > T.hoot && t < T.hoot + 0.4) { ell(hx + turn * 2, hy + 7, 2.6, 2.8); X.fillStyle = '#1a1410'; X.fill(); }   // the hoot: beak open
  if (!fly) { line(-6, 16, -6, 20, 2.4, '#c8a050'); line(5, 16, 5, 20, 2.4, '#c8a050'); }
  X.restore();
}
// tiny Rhea far below on the coast road (cave angle, drawn in layer CRETE_HI_FAR_P): walking back left, looking back once
function c5c_rFar(t) {
  const T = c5c_T(), back = t >= T.back0 && t < T.back1, walkT = clamp(t, T.v_cave, T.back0) - T.v_cave + Math.max(0, t - T.back1);
  const u = 0.3 + walkT * 0.0175, [x, y] = CRETE_HI_ROAD(u), s = 0.16;
  c5c_glowAt(x, y - 30, 70, 0.22, '190,205,240');                                                             // moonlight on the road round her
  return RHEA({ t, x, y, s, flip: !back, walk: back ? 0 : 2.2, belly: 0, dim: 0.25, L: back ? [-0.1, 0.9] : 'rest', R: back ? [0.3, 0.2] : 'rest',
    lookUp: back ? 0.7 : 0, mouth: 'frown', brow: back ? 1.2 : -1.0 });
}
// Gaia at the cave (cave angle): kneeling on the ledge, bowed into the mouth, she lays him on the moss, then one finger on his chest
function c5c_gHi(t) {
  const T = c5c_T(), H = C5C_HI, s = H.s, drop = 62 * s, tt = twos(t);
  const lay = ease((t - T.lay0) / (T.lay1 - T.lay0)), up = ease((t - T.back0) / 0.6), bow = 0.55 * lay - 0.19 * up + 0.015 * Math.sin(tt * 2.2);
  const shY = H.y - 290 * s + drop, hipY = H.y - 150 * s + drop, piv = [H.x, hipY - 10 * s];
  const toWorld = p => { const [rx, ry] = c5c_rot(p[0] - piv[0], p[1] - piv[1], bow); return [piv[0] + rx, piv[1] + ry]; };
  const chestW = toWorld([H.x + 62 * s, shY + 100 * s]), bedMid = c5c_midForHead(CRETE_HI_BED.x + 26, CRETE_HI_BED.y - 16, C5C_HBS, 0);
  const bm = c5c_lp(chestW, bedMid, lay), ba = lerp(-0.3, 0, lay), geo = c5c_babyGeo(bm[0], bm[1], C5C_HBS, ba);
  const fingerOn = ease((t - T.finger) / 0.25), knee = [H.x + 92 * s, hipY - 50 * s];
  const Rt = c5c_lp([geo.head[0] - 4, geo.head[1] + 16], [geo.chest[0] - 30, geo.chest[1] - 26], fingerOn);
  const Lt = c5c_lp([geo.feet[0] + 6, geo.feet[1] + 16], knee, ease((lay - 0.5) / 0.4));
  c5c_glowAt(H.x + 60, H.y - 300, 360, 0.16, '255,170,90');                                                  // the cave's light on her
  const fig = c5c_gaiaFig({ t, x: H.x, y: H.y, s, pose: 'kneel', flip: false, bow, Lt, Rt, eyes: up > 0.5 ? 'open' : 'half', mouth: 'smile', lookUp: lerp(-0.8, -0.5, up), look: 0.3, tilt: 0.12, dim: 0.14 });
  return { fig, geo, bm, ba, fingerOn, lay, holdL: lay < 0.6 };
}

// ---------- 3. the whole place at t (every near view draws this same world); o.cave: the cave angle ----------
function c5c_place(t, o = {}) {
  const T = c5c_T(), out = {};
  if (o.cave) {
    const gl = 0.6 + 0.4 * ease((t - T.glow) / 0.5);
    PLACES.crete_night(t, { view: 'cave', glow: gl, far: () => { out.rFar = c5c_rFar(t); },
      cast: () => {
        const h = c5c_gHi(t); out.g = h;
        const sk = mixHex(C5C_GSKIN, '#0b0b14', 0.14), [lh, rh] = h.fig.hands, grab = ease((t - T.grab) / 0.2);
        const tip = h.fingerOn > 0 ? [lerp(rh[0], h.geo.chest[0], h.fingerOn), lerp(rh[1], h.geo.chest[1], h.fingerOn)] : null;
        const hs = C5C_HI.s, [mx, my] = h.bm;
        if (!tip) c5c_cup(rh[0], rh[1], hs, sk, mx - rh[0], my - rh[1]);                                       // her hands under him while she lays him down
        if (h.holdL) c5c_cup(lh[0], lh[1], hs, sk, mx - lh[0], my - lh[1]);
        const bg = c5c_baby(t, mx, my, C5C_HBS, h.ba, { eyes: t > T.finger + 0.15 ? 'open' : 'sleep', mouth: t > T.grab && t < T.grab + 0.6 ? 'coo' : 'calm',
          hand: tip && grab > 0 ? 'none' : 'open' });
        out.bg = bg;
        if (!tip) c5c_tips(rh[0], rh[1], hs, sk, mx - rh[0], my - rh[1]);
        if (h.holdL) c5c_tips(lh[0], lh[1], hs, sk, mx - lh[0], my - lh[1]);
        if (tip) c5c_finger(rh[0], rh[1], tip[0], tip[1], hs, sk);
        if (tip && grab > 0) c5c_tinyHand(t, bg, C5C_HBS, { hand: grab > 0.6 ? 'fist' : 'open', reachTo: c5c_lp(rh, tip, 0.8), reach: grab });   // his fist closes round her finger
        c5c_glowAt(bg.head[0], bg.head[1], 60, 0.2 * gl, '255,200,130');                                       // the cave's warm light on his face
      } });
    return out;
  }
  const r = c5c_r(t);
  PLACES.crete_night(t, { owl: 0, glow: 0,
    cast: () => {
      c5c_hole(t, false);
      const gd = c5c_gDraw(t, r.baby); out.g = gd;
      c5c_hole(t, true);
      c5c_bloom(t, r.x + 22, r.y - 90, false);
      const rg = RHEA({ t, x: r.x, y: r.y, s: r.s, pose: r.pose, walk: r.walk, belly: r.belly, L: r.L, R: r.R, look: r.look, lookUp: r.lookUp, tilt: r.tilt,
        eyes: r.eyes, brow: r.brow, mouth: r.mouth, blink: r.blink, acc: r.acc, dim: r.dim });
      out.r = r; out.rg = rg;
      if (r.baby) {                                                                                               // the baby: in her arms, then in Gaia's
        const b = r.baby, crying = t > T.cry0 && t < T.cry1, reach = ease((t - T.reach0) / (T.reach1 - T.reach0)) * (1 - ease((t - T.v_takes - 0.2) / 0.3));
        const cheek = [rg.head[0] + 16, rg.head[1] + 12], gHold = gd && t > T.reachG + 0.25, gsk = mixHex(C5C_GSKIN, '#0b0b14', 0.2), gs = C5C_G.s;
        const held = ease((t - T.release) / 0.3);                                                           // once he is hers, he lies in her two cupped palms
        if (gHold && held > 0) { const [lh, rh] = gd.fig.hands; line(lh[0], lh[1] + 2, rh[0], rh[1] + 2, 34 * gs * held, shade(gsk, 0.55)); line(lh[0], lh[1], rh[0], rh[1], 28 * gs * held, gsk); }
        if (gHold) for (const h of gd.fig.hands) c5c_cup(h[0], h[1], gs, gsk, b.x - h[0], b.y - h[1]);           // Gaia's earthen hands, under him
        const bg = c5c_baby(t, b.x, b.y, C5C_BS, b.a, { eyes: crying ? 'squeeze' : (t > T.cheek1 && t < T.v_takes) || t > T.chest1 + 0.3 ? 'sleep' : 'open',
          mouth: crying ? 'cry' : (t > T.coo && t < T.coo + 0.6) || (t > T.cup && t < T.cup + 0.5) ? 'coo' : 'calm', hand: crying ? 'fist' : 'open',
          reachTo: cheek, reach: t < T.cheek0 ? 0.8 * reach : reach });
        out.bg = bg;
        if (r.holdL) c5c_handDot(rg.hands[0][0], rg.hands[0][1], r.s, mixHex(C5C_RSKIN, '#0b0b14', r.dim));
        if (gHold && held < 1) for (const h of gd.fig.hands) c5c_tips(h[0], h[1], gs, gsk, b.x - h[0], b.y - h[1]);   // her fingers round his ends as she takes him (then he lies on her palms, nothing over him)
      }
      c5c_bloom(t, r.x + 22, r.y - 90, true);
    },
    back: () => c5c_owl(t) });
  return out;
}
// a name tag whose box sits at a fixed screen spot (bx, by: its top-left) and whose line leaves the box's nearest edge and stops at the
// target's edge (hx, hy, R in screen px); it pops from the target
function c5c_tag(t, t0, t1, hx, hy, R, text, bx, by) {
  if (t < t0 || t > t1 + 0.3) return; screen();
  const bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  bx = clamp(bx, SAFE_X, 1920 - SAFE_X - bw); by = clamp(by, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3b. framings [zoom, focus x, focus y] (world px) ----------
const c5c_f = (z, x, y) => [z, x / 1920, y / 1080];
const c5c_k3 = (t, f) => [t, ...f];
const C5C_F = {
  island: [c5c_f(1.0, 960, 540), c5c_f(1.3, 720, 680)],              // wide: the island, the town left, the mountain right, Rhea on the road
  birth: [c5c_f(2.55, 712, 815), c5c_f(2.68, 728, 816)],                 // medium: Rhea whole at the wall's end
  newborn: [c5c_f(6.0, 742, 812), c5c_f(6.35, 744, 806)],               // close: her face and the baby
  takes: [c5c_f(1.3, 870, 610), c5c_f(1.34, 876, 606)],                 // wide two-shot: Rhea kneeling left, Gaia rising behind her
  stand: [c5c_f(1.12, 1000, 500)],                                      // back as she rises to her feet (her head stays in)
  carry: [c5c_f(1.1, 1180, 490)],                                       // glide right with Gaia up the rise (Rhea still in, far left)
  cave: [c5c_f(1.0, 980, 540), c5c_f(1.42, 1280, 600)],                // the cave angle: Gaia at the mouth, the coast far below
};

// ---------- 4. views ----------
VIEW('c5_crete.island', (t, V) => {
  const T = c5c_T(), F = C5C_F.island; camPath(t, [c5c_k3(V.t, F[0]), c5c_k3(V.t1, F[1])]);
  c5c_place(t);
  placeCue(t, T.card, T.cardEnd, 'THE ISLAND OF', 'CRETE');
  const [hx, hy] = w2s(CRETE_HOUSES[5][0], CRETE_HOUSES[5][1] - 30, CRETE_TOWN_P);
  c5c_tag(t, T.tagL, T.tagLEnd, hx, hy, 30 * CAM.z, 'LYCTUS', 480, 290);
});
VIEW('c5_crete.birth', (t, V) => {                                       // + beat newborn ("a boy called Zeus"): in to the close-up
  const T = c5c_T(), F = C5C_F, hh = handheld(t, 0.8, 3);
  camPath(t, [c5c_k3(V.t, F.birth[0]), c5c_k3(T.b_new - 0.02, F.birth[1]), c5c_k3(T.b_new + 0.45, F.newborn[0]), c5c_k3(V.t1, F.newborn[1])], hh[0], hh[1]);
  const w = c5c_place(t);
  if (w.bg) { const [hx, hy] = w2s(w.bg.head[0], w.bg.head[1]); c5c_tag(t, T.tagZ, T.tagZEnd, hx, hy, w.bg.R * CAM.z, 'ZEUS', 1300, 150); }
});
VIEW('c5_crete.gaia_takes', (t, V) => {                                  // + beat carry ("She carried him"): glide right with Gaia
  const T = c5c_T(), F = C5C_F, sk = shake(t - T.rise0, 7);
  camPath(t, [c5c_k3(V.t, F.takes[0]), c5c_k3(T.b_carry - 0.1, F.takes[1]), c5c_k3(T.b_carry + 0.35, F.stand[0]), c5c_k3(V.t1, F.carry[0])], sk[0], sk[1]);
  c5c_place(t);
});
VIEW('c5_crete.cave', (t, V) => {
  const T = c5c_T(), F = C5C_F.cave, hh = handheld(t, 1.0, 5);
  camPath(t, [c5c_k3(V.t, F[0]), c5c_k3(V.t1, F[1])], hh[0], hh[1]);
  c5c_place(t, { cave: true });
  const [hx, hy] = w2s(CRETE_HI_TAG.x, CRETE_HI_TAG.y);
  c5c_tag(t, T.tagM, T.tagMEnd, hx, hy, 10, 'MOUNT AEGAEUM', 1400, 64);   // (clamped to the safe margin, right of her hair)
});

SHOT('c5_crete', {
  plan(S) {
    const T = c5c_T(), fall = (walk, a, b, gain, name) => {                                              // footfalls on the walk's own frames
      for (let n = Math.ceil(a * walk - 0.5); ; n++) { const ft = Math.ceil(((n + 0.5) / walk) * 12 - 1e-6) / 12; if (ft >= b) break; if (ft >= a) sfx(ft, name, gain); } };
    fall(C5C_RV, T.t0, T.pang0, 0.45, 'grass-step'); fall(C5C_RV, T.pang1, T.stop, 0.45, 'grass-step');  // Rhea's steps on the shore road
    sfx(T.card, 'pop-explainer', 0.28); typeTicks('CRETE', T.card + 0.32, 28, 0.2);
    sfx(T.tagL, 'pop-explainer', 0.28); typeTicks('LYCTUS', T.tagL + 0.2, 34, 0.2);
    sfx(T.pang0 + 0.08, 'breath-catch-hold', 0.55);                                                    // the pang: her eyes shut, a caught breath
    sfx(T.kneel, 'grass-step', 0.5);                                                                    // she drops to her knees
    sfx(T.bloom - 0.25, 'swell-warm', 0.5);                                                             // the warm bloom of the birth
    sfx(T.cry0, 'newborn-cry', 1.0);                                                                    // his thin first cry (squeezed eyes, open mouth)
    sfx(T.coo, 'newborn-coo', 0.9);                                                                     // he coos and reaches on "a boy"
    sfx(T.tagZ, 'pop-explainer', 0.28); typeTicks('ZEUS', T.tagZ + 0.2, 34, 0.2);
    sfx(T.sigh, 'vox-sigh', 0.7);                                                                       // her relieved breath, cheek to cheek, eyes shut
    // the ground swells behind her
    sfx(T.rise0 + 0.02, 'stone-whisper', 0.6);                                                            // Gaia rises out of the earth
    // the clods fall back
    sfx(T.rLook, 'gasp-female-astonished', 0.45);                                                       // Rhea's face: big eyes, open mouth
    sfx(T.lift0, 'robes-rustle', 0.6);                                                                  // she lifts him up to Gaia
    sfx(T.cup, 'newborn-coo', 0.7);                                                                     // he coos in Gaia's hands
    sfx(T.release, 'robes-rustle', 0.5);                                                                // Rhea lets go
    sfx(T.stand0, 'robes-rustle', 0.9);                                                                 // Gaia rises to her feet
    fall(C5C_GV, T.walk0, T.v_cave, 0.35, 'step-warrior');                                              // her soft, heavy strides up the rise
    sfx(T.sob, 'woman-sob-quiet', 0.6);                                                                 // Rhea's sob (her body shakes)
    sfx(T.hoot, 'owl-hoot', 0.8);                                                                       // the owl hoots (beak open)
    sfx(T.owlOff, 'crow-takeoff', 0.5);                                                                 // and lifts off its bough
    sfx(T.v_cave + 0.05, 'robes-rustle', 0.5);                                                          // Gaia lowers him onto the moss
    sfx(T.grab, 'newborn-coo', 0.8);                                                                    // his fist closes round her finger
    sfx(T.glow, 'campfire-crackles', 0.35);                                                             // the cave's fire on "a cave"
    sfx(T.tagM, 'pop-explainer', 0.28); typeTicks('MOUNT AEGAEUM', T.tagM + 0.2, 34, 0.2);
  },
  amb: [{ name: 'wind-hills', gain: 0.12 }],
});
