// c6_call (olympus_peak), script v2.1: "Weapons alone would not win a war. Zeus needed allies, and he called every god to Olympus, the
// mountain where he made his home." ZEUS: "Fight beside me against the Titans, and you will keep your honours. Anyone Kronos left with
// nothing, I will reward." "On the other side, the Titans gathered on Mount Othrys. Two mountains now faced each other."
// Round 2 (27 Nov), rebuilt on v2.1. Lore (Theogony 390-396): Zeus calls ALL the immortal gods to Olympus; whoever fights with him keeps
// his honours, whoever had none under Kronos gets honours. Nothing else is promised (no gold, no thrones), so nothing else is shown.
// Worlds (places.js olympus_peak, owned here): the war landscape as one plane (the wides: Othrys dark LEFT, Olympus bright RIGHT, the
// people tiny) and three NEAR sets at the normal people scale: 'summit' (Olympus's snowy top), 'valley' (the green valleys under the
// cloud band) and 'othrys' (the Titans' ledge). Zeus = ZEUS with BOLT in his RIGHT hand (hands[1]) in every shot he is in.
// Views: landscape (wide: both mountains, the storm cap flickers on "win a war"; on "Zeus needed allies" a push onto Olympus, he looks
// down to the valleys; MOUNT OLYMPUS) | call (low-angle medium: he raises the bolt on "every god", a crack of light; Hera flinches and
// looks up, Poseidon shields his eyes then lifts a fist; sun breaks down through the cloud sea on "Olympus") | valleys (wide under the
// clouds: a river god lifts his head out of the river on "mountain", an oak nymph steps out of her tree on "where", the light floods
// the meadow on "made" and the meadow gods set off up the slope on "home") | promise (close-up, the bolt by his shoulder, bubble; fist on
// "Fight", a hard look and a crackle toward far Othrys on "Titans", an open hand on "keep your honours"; Hera nods) | low_gods (medium on
// the foothill path: their "ooh", far above he spreads his free hand, on "nothing" they look at each other, then press on faster) |
// welcome (medium on the summit: the forearm clasp on "reward", the arrivals cheer, Demeter leads the oak nymph by the hand, Hestia
// beckons, Poseidon claps the river god's shoulder on "other"; Zeus turns his head toward Othrys) | othrys (whip pan to the Titans'
// ledge: the four in dark iron march in behind Kronos, spears up on "gathered", he points across at Olympus, braziers flare, the war
// shout on "Mount Othrys"; MOUNT OTHRYS) | two (wide, slow pull-out: the bolt flashes on Olympus on "mountains", Othrys's braziers flare
// back and a war horn sounds on "faced"; he lowers the bolt to his shoulder).
// Reusable for later war scenes (CONTINUITY "Titans at war"): C6C_IRON, C6C_WAR, c6c_ironTitan(key, o), c6c_warKronos(o), c6c_SMALLGOD(i, o).
// Layout as the pilot (c4_first): 1 word times, 2 the worlds as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c6c_t = null;
function c6c_T() {
  if (c6c_t) return c6c_t;
  const sh = TL.shots.find(s => s.id === 'c6_call'), wd = (p, n = 1) => wordAt(p, n, sh.t0) + 0.08;   // + 0.08: the word itself, not the cut
  const T = { t0: sh.t0, t1: sh.t1, v: {} };
  for (const v of sh.views) T.v[v.v] = v;
  Object.assign(T, { weapons: wd('Weapons'), win: wd('win'), war: wd('war'), zeus: wd('Zeus'), allies: wd('allies'), called: wd('called'), every: wd('every'),
    god: wd('god'), olympus: wd('Olympus'), mountain: wd('mountain'), where: wd('where'), made: wd('made'), home: wd('home'),
    fight: wd('Fight'), beside: wd('beside'), titans1: wd('Titans'), keep: wd('keep'), honours: wd('honours'), anyone: wd('Anyone'), kronos: wd('Kronos'),
    nothing: wd('nothing'), I: wd('I will reward'), reward: wd('reward'), on: wd('On the other'), other: wd('other'), titans2: wd('Titans', 2), gathered: wd('gathered'),
    mount: wd('Mount'), othrys: wd('Othrys'), two: wd('Two'), mountains: wd('mountains'), now: wd('now'), faced: wd('faced'), each: wd('each') });
  // landscape: the storm cap flickers on "win a war"; the push onto Olympus on "Zeus needed allies"; MOUNT OLYMPUS while the push lands
  T.storm = [T.win, T.war + 0.12]; T.push0 = T.zeus - 0.3; T.push1 = T.allies + 0.42; T.card0 = T.zeus - 0.22; T.card1 = T.v.call.t - 0.05;
  // call: the bolt goes up on "every", the crack of light near "god", the sun breaks through on "Olympus"
  T.raise = T.every; T.crack = T.every + 0.36; T.beam0 = T.olympus;
  // valleys: the river god rises on "mountain", the nymph steps out on "where", light floods on "made", they set off on "home"
  T.rise = T.mountain; T.oak = T.where; T.flood = T.made; T.go = T.home;
  // promise: the bubble, the fist, the hard look, the open hand
  T.bub0 = T.fight - 0.04; T.bub1 = T.v.promise.t1 - 0.12; T.fist = T.fight; T.hard = T.titans1 - 0.05; T.open = T.keep;
  // low_gods: "ooh" on their faces at the cut, his spread hand, the look at each other on "nothing", on faster after it
  T.ooh = T.v.low_gods.t + 0.04; T.spread = T.anyone + 0.05; T.look = T.nothing; T.on = T.nothing + 0.4;
  // welcome: the clasp on "reward", the clap on "other", his head turns to Othrys on "On the other side"
  T.reach = T.I + 0.02; T.clasp = T.reward; T.cheer = T.reward + 0.1; T.release = T.other - 0.1; T.clap = T.other; T.turn = T.on;
  // othrys: the whip, the march in, spears and the point on "gathered", the shout on "Mount Othrys"; MOUNT OTHRYS
  T.wh0 = T.v.othrys.t; T.whMid = T.wh0 + 0.17; T.whLand = T.wh0 + 0.4; T.march = T.titans2 - 0.3; T.spears = T.gathered; T.shout = T.mount;
  T.card2 = T.gathered + 0.12; T.card3 = T.v.othrys.t1 - 0.06;
  // two: the bolt flash on "mountains", the braziers answer on "faced", the bolt lowered on "faced"
  T.flash2 = T.mountains; T.answer = T.faced; T.lower = T.faced; T.gust = T.each;
  return (c6c_t = T);
}

// ---------- 2. the worlds ----------
const c6c_brow = (flip, v) => flip ? v : -v;                         // v > 0 hard / angry, v < 0 worried (god()'s brow sign flips with flip)
function c6c_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }   // the arm vector that puts a hand at (tx, ty)
function c6c_mix(a, b, u) { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.15]; }   // on an arc
const c6c_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const c6c_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c6c_decay = (t, t0, k = 3) => (t > t0 ? Math.exp(-(t - t0) * k) : 0);

// Zeus with the bolt in his right hand (hands[1]); o.boltRot, o.flare 0..1
function c6c_zeus(t, o) {
  const s = o.s, fl = o.flare ?? 0.3, g = ZEUS({ flip: true, ...o, glow: fl > 0.35 ? `rgba(255,244,170,${0.4 * fl})` : undefined });
  const [hx, hy] = g.hands[1], rot = o.boltRot ?? 0.1, sk = c6c_tone('#e8c09a', o.dim || 0);
  BOLT(t, hx, hy + 2 * s, s * 1.15, rot, { flare: fl });
  circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();   // the fist over the handle
  g.bolt = [hx + Math.sin(rot) * 150 * s * 1.15, hy - Math.cos(rot) * 150 * s * 1.15]; g.flare = fl;
  return g;
}
// the bolt's crack of light: white rays from (x, y), size r, a 0..1
function c6c_burst(t, x, y, r, a) {
  if (a <= 0) return; const tt = twos(t); X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(255,255,236,${a})`); g.addColorStop(0.3, `rgba(255,246,190,${0.5 * a})`); g.addColorStop(1, 'rgba(255,246,190,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r);
  X.strokeStyle = `rgba(255,252,220,${a})`; X.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const an = i * 0.9 + rnd(i + Math.floor(tt * 12)) * 0.4, l = r * (0.45 + 0.35 * rnd(i * 3 + Math.floor(tt * 12)));   // jagged arcs
    X.lineWidth = Math.max(2, r * 0.012); X.beginPath(); X.moveTo(x, y); let px = x, py = y; for (let k = 1; k <= 4; k++) { px = x + Math.cos(an) * l * k / 4 + (rnd(i * 7 + k) - 0.5) * l * 0.18; py = y + Math.sin(an) * l * k / 4 + (rnd(i * 9 + k) - 0.5) * l * 0.18; X.lineTo(px, py); } X.stroke(); }
  X.restore();
}

// ----- the small gods (no cast function yet; cast.js wish: SMALLGOD(i)). Plain wool, a river god, an oak nymph, a meadow nymph -----
const C6C_SG = [
  { robe: '#4a7896', belt: '#2e5068', skin: '#c8ac8c', hair: '#5a7a8a', beard: '#7a9aa8', beardLen: 1.3, beardLow: 1, seed: 171 },               // 0 a river god (reeds in his hair, water off his beard)
  { robe: '#5e6e34', belt: '#6a4a2a', skin: '#dcbc94', hair: '#4a3a1e', hairLong: '#4a3a1e', seed: 172 },                             // 1 an oak nymph (oak leaves in her hair)
  { tunic: '#c8b48c', skin: '#d4a47c', hair: '#3a2618', seed: 173 },                                                                 // 2 a plain young god (undyed wool)
  { robe: '#a6977e', belt: '#7a6a52', skin: '#e2ba94', hair: '#2a1a12', hairLong: '#2a1a12', seed: 174 },                             // 3 a plain goddess (grey-brown wool)
  { tunic: '#9a8a68', skin: '#c49a7a', hair: '#d8d2c8', beard: '#d8d2c8', beardLen: 0.8, beardLow: 1, seed: 175 },                                 // 4 a plain old god with a staff
  { robe: '#c8a0b8', belt: '#8a6a8a', skin: '#ecc6a2', hair: '#8a5226', hairLong: '#8a5226', seed: 176 } ];                           // 5 a meadow nymph (flowers in her hair)
function c6c_leaf(x, y, sz, rot, col) { X.save(); X.translate(x, y); X.rotate(rot); X.fillStyle = col; for (const k of [-1, 0, 1]) { ell(k * sz * 0.5, -Math.abs(k) * sz * 0.1, sz * 0.42, sz * 0.32); X.fill(); } ell(0, sz * 0.25, sz * 0.3, sz * 0.5); X.fill(); X.restore(); }
function c6c_SMALLGOD(i, o) {
  const d = C6C_SG[i], g = god({ ...d, ...o }), [hx, hy] = g.head, R = g.R, s = o.s, tt = twos(o.t), dim = o.dim || 0, tn = c => c6c_tone(c, dim);
  if (i === 0) { X.lineCap = 'round'; X.strokeStyle = tn('#4a8a3a'); X.lineWidth = 6 * s;                                           // reeds in his hair
    for (let k = -2; k <= 2; k++) { const bx = hx + k * R * 0.34, by = hy - R * 0.78 + Math.abs(k) * R * 0.14, sw = Math.sin(tt * 2 + k) * 3 * s; X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx + k * 6 * s, by - 34 * s, bx + k * 16 * s + sw, by - 58 * s); X.stroke(); }
    const wet = o.wet ?? 0.6; if (wet > 0) for (let k = 0; k < 6; k++) { const u = (tt * 1.3 + k * 0.17) % 1, dx = hx + (k - 2.5) * R * 0.28, dy = hy + R * (1.3 + 0.5 * (k % 2)) + u * 90 * s;   // water dripping off his beard
      ell(dx, dy, 4 * s, 7 * s); X.fillStyle = `rgba(150,200,236,${wet * (1 - u)})`; X.fill(); } }
  if (i === 1) for (const k of [-0.75, -0.28, 0.22, 0.7]) c6c_leaf(hx + k * R, hy - R * 0.84 + Math.abs(k) * R * 0.3, 16 * s, k * 0.9, tn(k > 0 ? '#3e6a26' : '#4e7a2e'));   // oak leaves in her hair
  if (i === 5) for (const [k, c] of [[-0.62, '#f4c8d8'], [0, '#ffffff'], [0.62, '#f4c8d8']]) { const fx = hx + k * R, fy = hy - R * 0.9 + Math.abs(k) * R * 0.25;   // flowers in her hair
    for (let p = 0; p < 5; p++) { circ(fx + Math.cos(p * 1.26) * 6 * s, fy + Math.sin(p * 1.26) * 6 * s, 5 * s); X.fillStyle = tn(c); X.fill(); } circ(fx, fy, 4 * s); X.fillStyle = tn('#f4d860'); X.fill(); }
  if (i === 4 && o.staff !== false) { const [px, py] = g.hands[1], sk = tn(d.skin); line(px + 2 * s, py - 46 * s, px + 8 * s, o.y + 2, 10 * s, tn('#6a4a2a'));   // his staff, planted on the ground
    circ(px, py, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  return g;
}

// ----- the Titans at war (CONTINUITY): Iapetus, Hyperion, Coeus, Crius in dark-crown iron; each his own crest, shield sign and build -----
const C6C_IRON = '#4a4a58', C6C_IRON_LT = '#7a7a8e', C6C_IRON_INK = '#16161e';
const C6C_WAR = {
  iapetus: { i: 4, crest: 'horse', col: '#8a2a22', sign: 'spiral', signCol: '#c84a3a', k: 1.0 },     // olive tunic, red horsehair crest, a red spiral
  hyperion: { i: 3, crest: 'sun', col: '#e2b444', sign: 'sun', signCol: '#e8b840', k: 1.04 },        // gold tunic, a crown of gold sun-rays, a gold sun (the Titan of light)
  coeus: { i: 1, crest: 'plume', col: '#141218', sign: 'star', signCol: '#d8dcf0', k: 0.95 },        // violet tunic, a tall black plume, a pale star; slim
  crius: { i: 2, crest: 'ram', col: '#d8c8a0', sign: 'ram', signCol: '#d8c8a0', k: 1.08 } };         // rust tunic, ram's horns on the helmet and the shield; broad
// god()'s standing body lines (it draws the arms and legs from these), so armour can be laid exactly over them
function c6c_geo(o, seed) {
  const tt = twos(o.t), s = o.s, br = Math.sin(tt * 2.4 + seed) * 3 * s, walk = o.walk || 0, ph = tt * walk * Math.PI;
  const bob = walk ? Math.abs(Math.sin(ph)) * 9 * s : 0, hipY = o.y - 150 * s, shY = o.y - 290 * s + br * 0.5, x = o.x, L = 150 * s;
  const arms = [[-1, o.L], [1, o.R]].map(([side, p]) => { const [px, py] = poseOf(p), sx = x + side * 58 * s, sy = shY + 12 * s; let tx = sx + side * px * L, ty = sy + py * L;
    const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
    const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
    return { side, S: [sx, sy - bob], E: [mx + side * nx * h * 0.9, my + side * ny * h * 0.9 + 4 - bob], H: [tx, ty - bob] }; });
  const legs = [-1, 1].map(k => { const lx = x + k * 24 * s, sw = walk ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * 34 * s : 0, lift = walk ? Math.max(0, Math.cos(ph + (k > 0 ? 0 : Math.PI))) * 14 * s : 0;
    const fx = x + k * 26 * s + sw, fy = o.y - lift; return { knee: [(lx + fx) / 2, (hipY + fy) / 2 - bob], foot: [fx, fy - bob] }; });
  return { x, s, shY: shY - bob, hipY: hipY - bob, bob, arms, legs };
}
function c6c_ironGrad(x0, x1, dim) { const g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c6c_tone('#2e2e3a', dim)); g.addColorStop(0.55, c6c_tone(C6C_IRON, dim)); g.addColorStop(1, c6c_tone(C6C_IRON_LT, dim)); return g; }
// the muscled iron cuirass, pteruges and pauldrons over a body (geo), then the arms again on top: sleeve, iron bracer, hand
function c6c_armour(geo, sleeve, skin, dim, o = {}) {
  const { x, s, shY } = geo, ink = c6c_tone(C6C_IRON_INK, dim);
  if (!o.robe) for (const lg of geo.legs) { const [kx, ky] = lg.knee, [fx, fy] = lg.foot, a = [lerp(kx, fx, 0.04), lerp(ky, fy, 0.04)], b = [lerp(kx, fx, 0.8), lerp(ky, fy, 0.8)];   // greaves
    line(a[0], a[1], b[0], b[1], 38 * s, ink); line(a[0], a[1], b[0], b[1], 31 * s, c6c_tone(C6C_IRON, dim)); line(a[0] + 7 * s, a[1] + 4 * s, b[0] + 7 * s, b[1] - 4 * s, 4 * s, c6c_tone(C6C_IRON_LT, dim)); }
  if (!o.robe) for (let q = 0; q < 7; q++) { const px = x - 56 * s + q * 16 * s; rr(px, shY + 112 * s, 14 * s, 66 * s, 4 * s); X.fillStyle = c6c_tone('#3a2e30', dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = ink; X.stroke();   // pteruges
    circ(px + 7 * s, shY + 168 * s, 3.4 * s); X.fillStyle = c6c_tone(C6C_IRON_LT, dim); X.fill(); }
  const path = () => P([[x - 62 * s, shY - 8 * s], [x - 22 * s, shY - 12 * s], [x, shY - 2 * s], [x + 22 * s, shY - 12 * s], [x + 62 * s, shY - 8 * s], [x + 58 * s, shY + 70 * s], [x + 50 * s, shY + 122 * s], [x, shY + 130 * s], [x - 50 * s, shY + 122 * s], [x - 58 * s, shY + 70 * s]]);
  path(); X.fillStyle = c6c_ironGrad(x - 62 * s, x + 62 * s, dim); X.fill(); X.lineWidth = 4.5 * s; X.strokeStyle = ink; X.stroke();
  X.save(); path(); X.clip(); X.lineWidth = 3.2 * s; X.strokeStyle = c6c_tone('#24242e', dim); X.beginPath();                    // chest and belly modelled in the iron
  X.moveTo(x - 50 * s, shY + 34 * s); X.quadraticCurveTo(x - 26 * s, shY + 64 * s, x - 3 * s, shY + 48 * s); X.moveTo(x + 50 * s, shY + 34 * s); X.quadraticCurveTo(x + 26 * s, shY + 64 * s, x + 3 * s, shY + 48 * s);
  X.moveTo(x, shY + 6 * s); X.lineTo(x, shY + 118 * s); X.moveTo(x - 30 * s, shY + 92 * s); X.quadraticCurveTo(x, shY + 102 * s, x + 30 * s, shY + 92 * s); X.stroke();
  X.fillStyle = c6c_tone('#9a9ab0', dim); X.globalAlpha = 0.45; P([[x + 28 * s, shY - 14 * s], [x + 40 * s, shY - 14 * s], [x + 34 * s, shY + 132 * s], [x + 22 * s, shY + 132 * s]]); X.fill(); X.restore();   // a light band
  line(x - 50 * s, shY + 122 * s, x + 50 * s, shY + 122 * s, 7 * s, c6c_tone('#5c5c6c', dim));
  for (const a of geo.arms) { const sl = c6c_tone(sleeve, dim);                                                                      // the arms over the cuirass
    line(a.S[0], a.S[1], a.E[0], a.E[1], 33 * s, shade(sl, 0.6)); line(a.S[0], a.S[1], a.E[0], a.E[1], 28 * s, sl);
    line(a.E[0], a.E[1], a.H[0], a.H[1], 29 * s, ink); line(a.E[0], a.E[1], a.H[0], a.H[1], 24 * s, c6c_tone(C6C_IRON, dim)); line(lerp(a.E[0], a.H[0], 0.2), lerp(a.E[1], a.H[1], 0.2) - 5 * s, lerp(a.E[0], a.H[0], 0.85), lerp(a.E[1], a.H[1], 0.85) - 5 * s, 3.5 * s, c6c_tone(C6C_IRON_LT, dim));
    const sk = c6c_tone(skin, dim); circ(a.H[0], a.H[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  for (const a of geo.arms) { const [sx, sy] = a.S; X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 26 * s, 0, Math.PI, Math.PI * 2); X.closePath(); X.fillStyle = c6c_ironGrad(sx - 33 * s, sx + 33 * s, dim); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // pauldrons
    X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 13 * s, 0, Math.PI, Math.PI * 2); X.lineWidth = 2.5 * s; X.stroke(); }
}
// an iron helmet over the head: dome, brow band, cheek guards (the face stays open), and the Titan's own crest
function c6c_helmet(t, head, R, s, d, flip, tilt, dim) {
  const [hx, hy] = head, f = flip ? -1 : 1, tt = twos(t), ink = c6c_tone(C6C_IRON_INK, dim), iron = c6c_ironGrad(hx - R, hx + R, dim);
  X.save(); X.translate(hx, hy); X.rotate((tilt || 0) * f); X.lineJoin = 'round';
  if (d.crest === 'plume') { const sw = Math.sin(tt * 2.2) * 0.08; X.save(); X.rotate(sw - f * 0.12); P([[-R * 0.22, -R * 1.0], [-R * 0.36, -R * 1.7], [-R * 0.1, -R * 2.35], [R * 0.16, -R * 2.2], [R * 0.3, -R * 1.6], [R * 0.2, -R * 1.0]]); X.fillStyle = c6c_tone(d.col, dim); X.fill();
    X.strokeStyle = c6c_tone('#3a3644', dim); X.lineWidth = 2.5 * s; for (const k of [-0.1, 0.05, 0.18]) { X.beginPath(); X.moveTo(k * R, -R * 1.05); X.quadraticCurveTo(k * R - R * 0.1, -R * 1.6, k * R, -R * 2.1); X.stroke(); } X.restore(); }
  if (d.crest === 'horse') { P([[f * R * 0.55, -R * 0.95], [f * R * 0.2, -R * 1.5], [-f * R * 0.4, -R * 1.62], [-f * R * 1.05, -R * 1.3], [-f * R * 1.3, -R * 0.6], [-f * R * 1.0, -R * 0.75], [-f * R * 0.5, -R * 1.05]]); X.fillStyle = c6c_tone(d.col, dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c6c_tone('#4a120e', dim); X.stroke();
    for (const k of [0, 0.3, 0.6]) { X.beginPath(); X.moveTo(f * R * (0.3 - k), -R * (1.42 - k * 0.1)); X.quadraticCurveTo(-f * R * (0.4 + k), -R * (1.4 - k * 0.4), -f * R * (0.9 + k * 0.3), -R * (0.85 - k * 0.2)); X.stroke(); } }
  if (d.crest === 'sun') for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * 0.3, b0 = [Math.cos(an) * R * 0.98, Math.sin(an) * R * 0.98], l = (i % 2 ? 0.45 : 0.7) * R;   // a crown of gold rays
    P([[b0[0] - Math.sin(an) * 7 * s, b0[1] + Math.cos(an) * 7 * s], [b0[0] + Math.cos(an) * l, b0[1] + Math.sin(an) * l], [b0[0] + Math.sin(an) * 7 * s, b0[1] - Math.cos(an) * 7 * s]]); X.fillStyle = c6c_tone(d.col, dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = c6c_tone('#7a5a10', dim); X.stroke(); }
  X.beginPath(); X.arc(0, 0, R * 1.08, Math.PI, Math.PI * 2); X.lineTo(R * 1.08, -R * 0.36); X.lineTo(-R * 1.08, -R * 0.36); X.closePath(); X.fillStyle = iron; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // dome
  for (const k of [-1, 1]) { P([[k * R * 1.08, -R * 0.42], [k * R * 1.12, R * 0.5], [k * R * 0.86, R * 0.78], [k * R * 0.7, R * 0.14], [k * R * 0.74, -R * 0.4]]); X.fillStyle = iron; X.fill(); X.stroke(); }   // cheek guards
  rr(-R * 1.12, -R * 0.56, R * 2.24, R * 0.22, R * 0.08); X.fillStyle = c6c_tone(C6C_IRON_LT, dim); X.fill(); X.lineWidth = 3 * s; X.stroke();   // brow band
  for (const k of [-0.7, -0.25, 0.25, 0.7]) { circ(k * R, -R * 0.45, 2.6 * s); X.fillStyle = ink; X.fill(); }   // rivets
  X.beginPath(); X.arc(0, 0, R * 0.86, -2.4, -1.7); X.lineWidth = R * 0.1; X.lineCap = 'round'; X.strokeStyle = c6c_tone('#a8a8bc', dim); X.stroke();   // a highlight on the dome
  if (d.crest === 'ram') for (const k of [-1, 1]) { X.lineCap = 'round'; X.strokeStyle = c6c_tone(d.col, dim); X.lineWidth = 15 * s; X.beginPath();   // ram's horns curling round the ears
    X.moveTo(k * R * 0.55, -R * 0.9); X.quadraticCurveTo(k * R * 1.5, -R * 1.25, k * R * 1.55, -R * 0.35); X.quadraticCurveTo(k * R * 1.5, R * 0.2, k * R * 1.08, R * 0.05); X.quadraticCurveTo(k * R * 0.9, -R * 0.2, k * R * 1.18, -R * 0.35); X.stroke();
    X.strokeStyle = c6c_tone('#8a7a58', dim); X.lineWidth = 2.5 * s; for (let q = 0; q < 4; q++) { const an = -1.2 + q * 0.6; X.beginPath(); X.moveTo(k * R * (1.15 + 0.3 * Math.cos(an)), -R * (0.55 - 0.45 * Math.sin(an))); X.lineTo(k * R * (1.3 + 0.32 * Math.cos(an)), -R * (0.6 - 0.48 * Math.sin(an))); X.stroke(); } }
  X.restore();
}
// a round iron shield on the arm at (x, y) with the Titan's sign; a spear held upright in a fist at (x, y) (tip up, raise lifts it)
function c6c_shield(x, y, s, d, dim, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const r = 62 * s, ink = c6c_tone(C6C_IRON_INK, dim);
  circ(0, 0, r); X.fillStyle = c6c_ironGrad(-r, r, dim); X.fill(); X.lineWidth = 5 * s; X.strokeStyle = ink; X.stroke(); circ(0, 0, r * 0.84); X.lineWidth = 3 * s; X.strokeStyle = c6c_tone(C6C_IRON_LT, dim); X.stroke();
  const c = c6c_tone(d.signCol, dim); X.fillStyle = c; X.strokeStyle = c; X.lineCap = 'round';
  if (d.sign === 'sun') { circ(0, 0, r * 0.26); X.fill(); X.lineWidth = 6 * s; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; line(Math.cos(an) * r * 0.36, Math.sin(an) * r * 0.36, Math.cos(an) * r * 0.62, Math.sin(an) * r * 0.62, 6 * s, c); } }
  if (d.sign === 'star') { P([...Array(10)].map((_, i) => { const an = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.26 : r * 0.62; return [Math.cos(an) * rr2, Math.sin(an) * rr2]; })); X.fill(); }
  if (d.sign === 'spiral') { X.lineWidth = 7 * s; X.beginPath(); for (let i = 0; i <= 60; i++) { const an = i * 0.22, rr2 = r * 0.06 + i * r * 0.0095; i ? X.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2) : X.moveTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } X.stroke(); }
  if (d.sign === 'ram') { X.lineWidth = 8 * s; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * r * 0.1, -r * 0.2); X.quadraticCurveTo(k * r * 0.6, -r * 0.55, k * r * 0.55, -r * 0.05); X.quadraticCurveTo(k * r * 0.45, r * 0.25, k * r * 0.25, r * 0.05); X.stroke(); } ell(0, r * 0.12, r * 0.12, r * 0.28); X.fill(); }
  circ(0, 0, 7 * s); X.fillStyle = ink; X.fill(); X.restore();
}
function c6c_spear(x, y, s, dim, lean = 0, len = 1) {
  const up = [Math.sin(lean), -Math.cos(lean)], L0 = 150 * s, L1 = 420 * s * len, bx = x - up[0] * L0, by = y - up[1] * L0, tx = x + up[0] * L1, ty = y + up[1] * L1;
  line(bx, by, tx, ty, 10 * s, c6c_tone('#2a1c12', dim)); line(bx, by, tx, ty, 6.5 * s, c6c_tone('#5a3e24', dim));
  X.save(); X.translate(tx, ty); X.rotate(lean); P([[0, -46 * s], [12 * s, -4 * s], [0, 14 * s], [-12 * s, -4 * s]]); X.fillStyle = c6c_tone('#8a8a9c', dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c6c_tone(C6C_IRON_INK, dim); X.stroke(); X.restore();
  return [tx, ty - 46 * s];
}
// an armoured Titan: o = god() options (t, x, y, s, flip, L, R, walk, look, tilt, lookUp, brow, mouth, eyes, dim) + spear {lean, len}, shield (true)
function c6c_ironTitan(key, o) {
  const d = C6C_WAR[key], s = o.s * d.k, seed = 40 + d.i, dim = o.dim || 0, tun = TITANS[d.i].robe, oo = { ...o, s, seed };
  const geo = c6c_geo(oo, seed);
  const g = TITAN(d.i, { beardLow: 1, ...oo, robe: undefined, tunic: tun, belt: undefined, spear: undefined, shield: undefined });
  c6c_armour(geo, tun, '#e0b48c', dim);
  c6c_helmet(o.t, g.head, g.R, s, d, o.flip, o.tilt, dim);
  const [lh, rh] = [geo.arms[0].H, geo.arms[1].H];
  if (o.spear !== false) { const sp = o.spear || {}; g.tip = c6c_spear(rh[0], rh[1], s, dim, sp.lean || 0, sp.len || 1); const sk = c6c_tone('#e0b48c', dim);
    circ(rh[0], rh[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(rh[0] - 9 * s, rh[1] - 4 * s, rh[0] + 9 * s, rh[1] - 4 * s, 2.5 * s, shade(sk, 0.55)); }   // the fist round the shaft
  if (o.shield !== false) c6c_shield(lh[0] - 6 * s, lh[1] - 10 * s, s, d, dim, o.flip ? 0.12 : -0.12);
  g.hands = [lh, rh]; g.key = key;
  return g;
}
// Kronos at war: KRONOS (slate robe, dark crown, no helmet) with an iron cuirass and pauldrons over the robe; o as god()
function c6c_warKronos(o) {
  const seed = 11, geo = c6c_geo({ ...o, seed }, seed), g = KRONOS({ crown: 'dark', beardLow: 1, ...o, seed });
  c6c_armour(geo, '#4a5060', '#c9a27e', o.dim || 0, { robe: true });
  return g;
}
// the four Titans and Kronos as one table: key, final x (on Othrys's ledge), depth row (0 back, 1 front), where they march in from
const C6C_OTH = [{ k: 'coeus', x: 400, row: 1, from: 150 }, { k: 'iapetus', x: 590, row: 0, from: 340 }, { k: 'crius', x: 790, row: 1, from: 540 },
  { k: 'hyperion', x: 990, row: 0, from: 740 }];
const C6C_KR = { x: 1240, row: 0.5 };
const C6C_OS = 0.8;                                                        // a Titan's scale on the ledge (front row x1.06, back row x0.94)

// ---------- the war landscape (plane): tiny people on both summits ----------
const C6C_WS = 0.16;                                                       // a god standing on a summit in the plane
const C6C_KIN_W = [{ f: HESTIA, x: 1420, flip: false }, { f: DEMETER, x: 1447, flip: false }, { f: HERA, x: 1532, flip: true }, { f: POSEIDON, x: 1560, flip: true }, { f: HADES, x: 1590, flip: true }];
const C6C_SG_W = [[0, 1362], [2, 1385], [3, 1612], [1, 1636], [4, 1342], [5, 1660]];   // the small gods who came, in the last wide: [i, x]
const C6C_TIT_W = [{ k: 'iapetus', x: 334 }, { k: 'hyperion', x: 380 }, { k: 'coeus', x: 480 }, { k: 'crius', x: 526 }];
function c6c_wide(t, o = {}) {
  const T = c6c_T(), late = t >= T.v.two.t, g = {};
  const storm = Math.max(...T.storm.map(s0 => c6c_pulse(t, s0, 0.32))), flash = late ? 0.85 * c6c_decay(t, T.flash2, 3.2) : 0;
  const fires = late ? 1 + 1.3 * c6c_decay(t, T.answer, 1.6) * (t > T.answer) : 1;
  PLACES.olympus_peak(t, { storm, flash, fires, beams: late ? 0.5 : 0,
    cast: () => {
      // the Titans on Othrys's ledge, in its shadow: pacing in the first wide, gathered with spears up in the last
      C6C_TIT_W.forEach((c, j) => { const ph = t * 0.8 + j * 1.7, pace = !late && j % 2 === 0, x = c.x + (pace ? 22 * Math.sin(ph) : 0), mv = pace && Math.abs(Math.cos(ph)) > 0.25;
        c6c_ironTitan(c.k, { t, x, y: OTH_Y(x) + 2, s: C6C_WS * 0.96, flip: pace ? Math.cos(ph) < 0 : false, walk: mv ? 2 : 0, dim: 0.38, brow: c6c_brow(false, 0.8), mouth: 'flat',
          R: late ? [0.4, -0.7] : [0.35, 0.55], spear: { lean: 0.05 } }); });
      c6c_warKronos({ t, x: 430, y: OTH_Y(430) + 2, s: C6C_WS * 0.9, flip: false, dim: 0.38, brow: c6c_brow(false, 1), mouth: 'frown', R: late ? 'point' : 'rest', L: 'rest' });
      // Olympus's summit: Zeus among his brothers and sisters (and, in the last wide, the small gods who came)
      if (late) for (const [i, x] of C6C_SG_W) c6c_SMALLGOD(i, { t, x, y: OLY_Y(x) + 1, s: C6C_WS * 0.88, flip: x > 1490, wet: 0, look: 0 });
      C6C_KIN_W.forEach((k, i) => k.f({ t, x: k.x, y: OLY_Y(k.x) + 1, s: C6C_WS, flip: k.flip, brow: c6c_brow(k.flip, 0.5), seed: 300 + i, look: k.flip ? -0.4 : 0.4 }));
      const down = ease((t - T.zeus) / 0.4) * (t < T.v.call.t ? 1 : 0), up = late && t > T.flash2 - 0.25 && t < T.lower ? 1 : 0, low = late ? ease((t - T.lower) / 0.4) : 0;
      g.zeus = c6c_zeus(t, { t, x: OLY_PEAK.x, y: OLY_PEAK.y + 1, s: C6C_WS, tilt: 0.18 * down, lookUp: -0.8 * down, brow: c6c_brow(true, 0.6), mouth: 'flat',
        R: up ? 'up' : late ? c6c_mix('up', [0.3, -0.45], low) : [0.25, 0.6], L: down > 0.5 ? c6c_mix('rest', [0.6, 0.1], down) : 'rest', boltRot: up ? 0.05 : 0.15,
        flare: late ? 0.4 + 0.6 * c6c_decay(t, T.flash2, 3) * (t > T.flash2) : 0.4 });
      if (late) c6c_burst(t, g.zeus.bolt[0], g.zeus.bolt[1] - 10, 150, 0.9 * c6c_decay(t, T.flash2, 4) * (t > T.flash2));
    },
    front: () => { c6c_gust(t); if (o.front) o.front(); } });
  return g;
}
function c6c_gust(t) {                                                     // on "each other" a gust of dust runs across the empty plain far below
  const d = t - c6c_T().gust; if (d < 0 || d > 2.4) return;
  for (let k = 0; k < 9; k++) { const x = 600 + d * 260 + k * 38 - 120, y = 985 + (k % 3) * 14 + Math.sin(d * 3 + k) * 4, a = Math.sin(Math.PI * clamp(d / 2.4)) * 0.5;
    ell(x, y, 34 + 10 * (k % 2), 9); X.fillStyle = `rgba(214,198,150,${a})`; X.fill(); }
}

// ---------- the summit (near): call, promise, welcome ----------
const C6C_SUM = { hera: 760, zeus: 1040, pos: 1320, s: 0.95 };           // the low-angle medium (call)
function c6c_callCast(t) {
  const T = c6c_T(), s = C6C_SUM.s, up = ease((t - T.raise) / 0.32), crack = c6c_decay(t, T.crack, 2.6) * (t > T.crack), fl = Math.min(1, 0.35 + 0.65 * up + crack);
  const flinch = c6c_pulse(t, T.crack, 0.35), look = ease((t - T.crack - 0.25) / 0.3), cheer = ease((t - T.olympus) / 0.3);
  // Hera: beside him, facing him; flinches at the crack (eyes shut), then looks up at the bolt, a proud smile
  const hy = OLYS_Y(C6C_SUM.hera) + 10;
  HERA({ t, x: C6C_SUM.hera, y: hy, s: s * 0.97, flip: false, brow: c6c_brow(false, lerp(0.4, -0.1, look)), mouth: look > 0.6 ? 'smile' : flinch > 0.2 ? 'O' : 'flat', eyes: flinch > 0.3 ? 'closed' : look > 0.3 ? 'big' : 'open',
    lookUp: lerp(0.2, 1, look), tilt: lerp(0.02, -0.16, look) - 0.12 * flinch, R: c6c_mix(POSE.rest, [-0.25, 0.05], flinch > 0 ? 1 : look > 0 ? 1 - ease((t - T.olympus) / 0.4) : 0), L: 'rest', blink: flinch > 0 ? false : undefined, seed: 303 });
  // Zeus: the bolt at his side, then raised on "every", the crack of light
  const zy = OLYS_Y(C6C_SUM.zeus) + 14, z = c6c_zeus(t, { t, x: C6C_SUM.zeus, y: zy, s, flip: true, R: c6c_mix([0.3, 0.72], 'up', up), L: c6c_mix('rest', [0.42, 0.22], up),
    tilt: lerp(0.14, -0.12, up), lookUp: lerp(-0.4, 0.7, up), brow: c6c_brow(true, 0.7), mouth: 'flat', eyes: crack > 0.5 ? 'half' : 'open', boltRot: lerp(0.18, 0.02, up), flare: fl });
  // Poseidon: facing him; shields his eyes at the crack, then lifts his fist as the sun breaks through
  const py = OLYS_Y(C6C_SUM.pos) + 18, block = t > T.crack - 0.02 ? 1 - ease((t - T.crack - 0.45) / 0.3) : 0;
  POSEIDON({ t, x: C6C_SUM.pos, y: py, s: s * 1.02, flip: true, brow: c6c_brow(true, lerp(0.3, 0.8, cheer)), mouth: cheer > 0.4 ? 'smile' : block > 0.5 ? 'frown' : 'flat', eyes: block > 0.5 ? 'half' : 'open',
    lookUp: lerp(0.3, 0.8, look), tilt: -0.08 * look, L: c6c_mix('rest', 'block', block), R: c6c_mix('rest', [0.2, -0.95], cheer), seed: 305 });
  if (crack > 0) c6c_burst(t, z.bolt[0], z.bolt[1] + 30 * s, 420, crack);
  return { z, crack };
}
// the promise close-up: Zeus big in front (feet below the frame), Hera behind on the summit, out of focus
const C6C_PRO = { x: 1180, y: 1300, s: 2.4, hera: 640 };
function c6c_promiseCast(t) {
  const T = c6c_T(), s = C6C_PRO.s, hard = ease((t - T.hard) / 0.3) * (1 - ease((t - T.open + 0.1) / 0.35)), open = ease((t - T.open) / 0.4);
  const nod = c6c_pulse(t, T.open + 0.15, 0.6);
  X.save(); X.filter = 'blur(5px)';
  HERA({ t, x: C6C_PRO.hera, y: OLYS_Y(C6C_PRO.hera) + 6, s: 0.95, flip: false, brow: c6c_brow(false, 0.2), mouth: open > 0.5 ? 'smile' : 'flat', lookUp: 0.4, tilt: 0.16 * nod, L: 'rest', R: c6c_mix('rest', [-0.25, 0.05], open), seed: 303 });
  X.restore();
  const fist = ease((t - T.fist) / 0.3), L = open > 0 ? c6c_mix('fist', 'present', open) : c6c_mix('rest', 'fist', fist);
  const z = c6c_zeus(t, { t, x: C6C_PRO.x, y: C6C_PRO.y, s, flip: true, R: [0.68, 0.32], L, talk: 'ZEUS', look: -0.5 * hard, tilt: 0.06 + 0.06 * fist - 0.04 * open, lookUp: -0.25 + 0.2 * open,
    brow: c6c_brow(true, 0.55 + 0.6 * hard - 0.45 * open), eyes: hard > 0.5 ? 'half' : 'open', mouth: open > 0.5 ? 'smile' : 'flat', boltRot: 0.06,
    flare: 0.45 + 0.55 * c6c_decay(t, T.hard, 2.2) * (t > T.hard) + 0.08 * Math.sin(t * 9) });
  return { z, hard };
}
// welcome (restaged 30 Nov, coordinator): ARRIVAL in three depths, not a line-up. Back: two small gods still climbing up over the far
// rim (drawn behind the snow via the summit's o.behind hook, so the rim hides their legs) and, standing on the rim, Hera, Hades and
// Hestia (smaller, higher), Hestia beckoning from behind; side: Demeter leads the oak nymph by the hand up the path on the left slope;
// mid: Poseidon claps the river god's shoulder on "other"; front, nearest the camera: Zeus steps down to meet the young god who has just
// come up, the forearm clasp on "reward". Faces never covered: every head has its own gap (x of each head checked against its neighbours).
const C6C_WEL = { front: 1050, mid: 968, rimK: 4, sF: 0.9, sM: 0.74, sB: 0.55,
  youth: 880, zeus: 1092, zeusFrom: [1140, 975, 0.78], river: 600, pos: 730, hestia: 985, hera: 1262, hades: 1384,
  dem: [340, 490], oak: [136, 290], climb: [{ i: 4, x: 1470 }, { i: 3, x: 1572 }] };
function c6c_walkX(t, t0, t1, x0, x1) { return lerp(x0, x1, clamp((t - t0) / (t1 - t0))); }
function c6c_slopeY(x) { return OLYS_Y(x) + 14; }                                   // on the path, just in front of the rim line
function c6c_welcomeBehind(t) {                                                    // the small gods still climbing up over the far rim
  const T = c6c_T(), V0 = T.v.welcome.t, cheer = c6c_pulse(t, T.cheer, 0.9);
  C6C_WEL.climb.forEach((c, j) => { const u = clamp((t - V0 + 0.3 - j * 0.25) / 2.6), ph = twos(t) * 5 + j * 1.7, k = Math.sin(ph);
    const y = OLYS_Y(c.x) + lerp(200, 64, easeOut(u)), s = 0.5;
    c6c_SMALLGOD(c.i, { t, x: c.x, y, s, flip: true, eyes: 'big', mouth: cheer > 0.2 ? 'O' : 'smile', lookUp: 0.2, look: -0.6, tilt: 0.1, brow: c6c_brow(true, -0.2), staff: false,
      L: u < 1 ? (k > 0 ? [0.45, -0.85] : [0.55, -0.35]) : [0.5, 0.1], R: u < 1 ? (k > 0 ? [0.55, -0.35] : [0.45, -0.85]) : [0.5, 0.1] }); });
}
function c6c_welcomeCast(t) {
  const T = c6c_T(), V0 = T.v.welcome.t, W = C6C_WEL, sF = W.sF, sM = W.sM, sB = W.sB, rimY = x => OLYS_Y(x) + W.rimK;
  const cheer = c6c_pulse(t, T.cheer, 0.9), turn = ease((t - T.turn) / 0.4), rel = ease((t - T.release) / 0.35);
  // back, on the rim: Hera and Hades (right), Hestia beckoning from behind (between the young god's head and Zeus's head)
  const hadNod = c6c_pulse(t, T.reward + 0.2, 0.55);
  HADES({ t, x: W.hades, y: rimY(W.hades), s: sB, flip: true, brow: c6c_brow(true, 0.5 + 0.4 * turn), mouth: 'flat', eyes: 'half', tilt: 0.14 * hadNod, look: lerp(-0.2, -1, turn), seed: 304 });
  HERA({ t, x: W.hera, y: rimY(W.hera), s: sB, flip: true, brow: c6c_brow(true, lerp(-0.1, 0.6, turn)), mouth: turn > 0.5 ? 'flat' : 'smile', look: lerp(-0.3, -1, turn),
    R: 'rest', L: c6c_mix('rest', [0.3, 0.3], cheer), seed: 303 });
  const bk = Math.sin(twos(t) * 7) * 0.14 * (1 - turn);
  HESTIA({ t, x: W.hestia, y: rimY(W.hestia), s: sB, flip: true, mouth: turn > 0.5 ? 'flat' : 'smile', brow: c6c_brow(true, lerp(0.1, 0.6, turn)), look: -0.6, tilt: -0.05,
    L: c6c_mix([0.35, -0.95 + bk], 'rest', turn), R: 'rest', seed: 301 });
  // side: Demeter leads the oak nymph up the path on the left slope, their hands joined
  const dx = c6c_walkX(t, V0 - 0.25, V0 + 1.15, W.dem[0], W.dem[1]), ox = c6c_walkX(t, V0 - 0.25, V0 + 1.15, W.oak[0], W.oak[1]), dWalk = t < V0 + 1.12 ? 2.4 : 0;
  const dy = c6c_slopeY(dx), oy = c6c_slopeY(ox), sd = 0.72, so = 0.68;
  const hand = [dx - 86 * sd / 0.72, dy - 128 * sd / 0.72];
  DEMETER({ t, x: dx, y: dy, s: sd, flip: false, walk: dWalk, mouth: 'smile', brow: c6c_brow(false, 0.3), look: -0.6, tilt: -0.04,
    L: c6c_arm(dx, dy, sd, -1, hand[0], hand[1]), R: 'rest', seed: 302 });
  // mid: the river god and Poseidon (the clap on "other")
  const clap = ease((t - T.clap + 0.18) / 0.18), land = t > T.clap ? 1 : 0, dip = c6c_pulse(t, T.clap, 0.25) * 6, rx = W.river, ry = W.mid;
  const rg = c6c_SMALLGOD(0, { t, x: rx, y: ry + dip, s: sM * 0.96, flip: false, wet: 0.4, mouth: land ? 'smile' : cheer > 0.2 ? 'O' : 'flat', eyes: land ? 'closed' : 'open',
    brow: c6c_brow(false, land ? 0.1 : -0.3), lookUp: 0.1, look: 0.4, tilt: land ? -0.06 : 0, seed: 171 });
  const shoulder = [rx + 52 * sM * 0.96, ry + dip - 290 * sM * 0.96 + 2 * sM], pAim = land ? shoulder : [shoulder[0] + 18 * sM, shoulder[1] - 70 * sM * clap];
  POSEIDON({ t, x: W.pos, y: ry, s: sM, flip: true, brow: c6c_brow(true, 0.2), mouth: 'smile', look: -0.3, tilt: 0.04,
    L: t > T.clap - 0.36 ? c6c_arm(W.pos, ry, sM, -1, pAim[0], pAim[1]) : 'rest', R: 'rest', seed: 305 });
  c6c_SMALLGOD(1, { t, x: ox, y: oy, s: so, flip: false, walk: dWalk, mouth: cheer > 0.2 ? 'O' : 'smile', eyes: 'big', lookUp: 0.35, brow: c6c_brow(false, -0.25), look: 0.4,
    R: c6c_arm(ox, oy, so, 1, hand[0], hand[1]) });
  { const sk = '#e8c09a'; circ(hand[0], hand[1], 17 * sd); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * sd; X.strokeStyle = shade(sk, 0.55); X.stroke(); }   // Demeter's hand over the nymph's
  // front: the young god has just come up; Zeus steps down to meet him; the forearm clasp on "reward", held, released on "other"
  const yx = c6c_walkX(t, V0 - 0.35, V0 + 0.36, 680, W.youth), yy = lerp(1072, W.front, clamp((t - V0 + 0.35) / 0.71)), yWalk = t < V0 + 0.34 ? 3 : 0, ys = sF * 0.95;
  const st = ease((t - V0 + 0.02) / 0.42), zx = lerp(W.zeusFrom[0], W.zeus, st), zy = lerp(W.zeusFrom[1], W.front, st), zs = lerp(W.zeusFrom[2], sF, st), zWalk = st > 0.02 && st < 0.98 ? 2.6 : 0;
  const reach = ease((t - T.reach) / 0.28) * (1 - rel), cx = (W.youth + W.zeus) / 2, cy = W.front - 236 * sF, d = 38 * sF;
  const yHand = [cx + d, cy + 2 * sF], zHand = [cx - d, cy - 2 * sF];
  const yR = c6c_mix('rest', c6c_arm(yx, yy, ys, 1, yHand[0], yHand[1]), reach), zL = c6c_mix('rest', c6c_arm(zx, zy, zs, -1, zHand[0], zHand[1]), reach);
  const yg = c6c_SMALLGOD(2, { t, x: yx, y: yy, s: ys, flip: false, walk: yWalk, R: yR, L: 'rest', mouth: reach > 0.6 ? 'smile' : 'flat', brow: c6c_brow(false, reach > 0.6 ? 0.45 : -0.2),
    lookUp: 0.15, tilt: -0.04, look: 0.4 });
  const z = c6c_zeus(t, { t, x: zx, y: zy, s: zs, flip: true, walk: zWalk, L: zL, R: [0.28, 0.62], mouth: turn > 0.5 ? 'flat' : 'smile', brow: c6c_brow(true, lerp(-0.1, 0.75, turn)), eyes: turn > 0.5 ? 'half' : 'open',
    tilt: lerp(0.04, -0.1, turn), look: lerp(-0.3, -1, turn), lookUp: lerp(-0.05, 0.3, turn), boltRot: 0.16, flare: 0.4 });
  if (reach > 0.85) { const sk = C6C_SG[2].skin; circ(yHand[0], yHand[1], 17 * ys); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * ys; X.strokeStyle = shade(sk, 0.55); X.stroke();   // his hand closed over Zeus's forearm, on top
    line(yHand[0] - 8 * ys, yHand[1] - 6 * ys, yHand[0] + 6 * ys, yHand[1] - 6 * ys, 2.5 * ys, shade(sk, 0.55)); }
  return { z, yg, rg };
}
function c6c_summit(t, mode) {
  const T = c6c_T(); let out = {};
  if (mode === 'call') { const cr = c6c_decay(t, T.crack, 4) * (t > T.crack);
    PLACES.olympus_peak(t, { view: 'summit', hz: 840, farX: 430, fore: 1, beams: ease((t - T.beam0) / 0.7) * 0.9, storm: 0, flash: 0.55 * cr, flashAt: [C6C_SUM.zeus + 60, 360], cast: () => { out = c6c_callCast(t); } });
  } else if (mode === 'promise') {
    PLACES.olympus_peak(t, { view: 'summit', hz: 720, farX: 360, storm: 0.7 * c6c_pulse(t, T.hard + 0.05, 0.3), beams: 0.4, cast: () => { out = c6c_promiseCast(t); } });
  } else {
    PLACES.olympus_peak(t, { view: 'summit', hz: 700, farX: 260, beams: 0.5, behind: () => c6c_welcomeBehind(t), cast: () => { out = c6c_welcomeCast(t); } });
  }
  return out;
}

// ---------- the valley (near): valleys, low_gods ----------
const C6C_VS = 0.46;                                                       // a small god in the valley wide
const C6C_MEAD = [{ i: 4, x: 800, pose: 'stand', go: 0.22 }, { i: 2, x: 905, pose: 'stand', go: 0 }, { i: 3, x: 1010, pose: 'kneel', go: 0.08 }];   // the meadow gods
function c6c_farZeus(t, spread) {                                          // tiny Zeus on the summit seen through the cloud gap (inside its 0.4 layer)
  const { x, y } = OLYV.peak, s = 0.18, g0 = X.createRadialGradient(x + 14, y - 40, 4, x + 14, y - 40, 70); g0.addColorStop(0, 'rgba(255,248,200,.8)'); g0.addColorStop(1, 'rgba(255,248,200,0)'); X.fillStyle = g0; X.fillRect(x - 60, y - 110, 150, 140);
  c6c_zeus(t, { t, x: x - 4, y: y + 3, s, flip: true, L: c6c_mix('rest', [0.95, -0.28], spread), R: [0.3, -0.5], brow: c6c_brow(true, 0.6), tilt: 0.15, flare: 0.8 });
}
function c6c_valley(t, mode) {
  const T = c6c_T(), out = {};
  if (mode === 'valleys') {
    const flood = ease((t - T.flood) / 0.5), rise = ease((t - T.rise) / 0.6), lift = ease((t - T.rise) / 0.22), oak = ease((t - T.oak) / 0.5);
    PLACES.olympus_peak(t, { view: 'valley', beams: lerp(0.45, 1, flood), oakGlow: c6c_pulse(t, T.oak - 0.1, 1.0), far: tt => c6c_farZeus(tt, 0),
      back: () => {                                                         // the oak nymph steps out of her tree (drawn behind its trunk)
        const x = lerp(OLYV.oak.x + 4, OLYV.oak.x + 110, oak) + 60 * clamp((t - T.go - 0.1) / 1.2), walk = (oak > 0.02 && oak < 0.98) || t > T.go + 0.1 ? 2.2 : 0;
        c6c_SMALLGOD(1, { t, x, y: OLYV_Y(x) + 2, s: C6C_VS * 0.95, flip: false, walk, eyes: 'big', mouth: oak > 0.6 ? 'smile' : 'O', lookUp: lerp(0, 1, flood), tilt: -0.22 * flood,
          brow: c6c_brow(false, -0.3), L: c6c_mix('rest', [0.4, 0.3], oak), R: c6c_mix('rest', [0.35, 0.25], oak) }); },
      cast: () => {
        // the river god: his head lifts out of the water on "mountain", he rises to the waist, water streaming off
        const rx = 560, wy = OLYV_RIVER_Y(rx), sink = lerp(178, 160, lift) - 90 * rise, sR = C6C_VS;
        for (let k = 0; k < 3; k++) { const d = (t - T.rise - k * 0.35); if (d > 0 && d < 1.6) { ell(rx, wy + 6, 40 + 120 * d, 9 + 20 * d); X.lineWidth = 3; X.strokeStyle = `rgba(235,248,255,${0.7 * (1 - d / 1.6)})`; X.stroke(); } }   // rings
        X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + wy + 4); X.clip();
        c6c_SMALLGOD(0, { t, x: rx, y: wy + sink, s: sR, flip: false, wet: 1, eyes: lift > 0.5 ? (flood > 0.4 ? 'big' : 'open') : 'closed', mouth: flood > 0.3 ? 'O' : 'flat', lookUp: lerp(0, 1, rise), tilt: lerp(0.2, -0.28, rise),
          brow: c6c_brow(false, -0.35), L: c6c_mix('down', [0.6, -0.1], rise), R: c6c_mix('down', [0.55, -0.15], rise), blink: false });
        X.restore();
        ell(rx, wy + 4, 64, 12); X.fillStyle = 'rgba(220,240,255,.35)'; X.fill();                                                       // the water round his waist
        // the meadow gods: they look up as the light floods on "made" and set off up the slope on "home"
        for (const m of C6C_MEAD) { const x = m.x + 150 * Math.max(0, t - T.go - m.go - 0.12), up = t > T.go + m.go + 0.12, stood = m.pose === 'stand' || up;
          c6c_SMALLGOD(m.i, { t, x, y: OLYV_Y(x) + 4, s: C6C_VS, flip: false, pose: stood ? 'stand' : m.pose, walk: up ? 2.4 : 0, lookUp: lerp(-0.4, 1, flood), tilt: lerp(0.2, -0.25, flood) * (up ? 0.6 : 1),
            eyes: flood > 0.3 ? 'big' : 'open', mouth: flood > 0.3 ? 'O' : 'flat', brow: c6c_brow(false, -0.4), L: m.i === 3 && !up ? [0.3, 0.6] : 'rest', R: m.i === 4 ? [0.2, 0.55] : flood > 0.3 && !up ? [0.4, -0.3] : 'rest' }); }
      } });
  } else {
    // low_gods: the foothill path; they have stopped, heads up ("ooh"); far above he spreads his free hand; on "nothing" they look at
    // each other; then they press on, faster
    const spread = ease((t - T.spread) / 0.4), lk = ease((t - T.look) / 0.22), on = clamp((t - T.on) / 0.9);
    const G = [{ i: 4, x: 1070, d: 0.12 }, { i: 3, x: 1190, d: 0.06 }, { i: 2, x: 1310, d: 0 }, { i: 5, x: 1440, d: 0.1 }];   // two pairs: old god + woman, young god + nymph
    PLACES.olympus_peak(t, { view: 'valley', beams: 0.85, climbers: 0.7, far: tt => c6c_farZeus(tt, spread),
      cast: () => G.forEach((p, j) => {
        const go = clamp((t - T.on - p.d) / 0.9), x = p.x + 150 * go * go * 0.5 + 0 * on, moving = t > T.on + p.d, s = 0.5;
        const faceL = lk > 0.5 && !moving && (p.i === 3 || p.i === 5), ooh = t < T.look - 0.1;
        const g = c6c_SMALLGOD(p.i, { t, x, y: OLYV_Y(x) + 3, s, flip: faceL, walk: moving ? 3.2 : 0, lookUp: ooh ? 1 : 0.1, tilt: ooh ? -0.3 : (lk > 0.5 && !moving ? 0.24 : 0.02),
          eyes: ooh ? 'big' : 'open', mouth: ooh ? 'O' : moving ? 'flat' : 'frown', brow: c6c_brow(faceL, ooh ? -0.2 : -0.6), look: ooh ? 0.3 : faceL ? -1.6 : 1.6,
          L: p.i === 4 && lk > 0.5 && !moving ? 'fist' : 'rest', R: p.i === 4 ? [0.2, 0.5] : p.i === 3 && lk > 0.5 && !moving ? [-0.05, 0.12] : 'rest', blink: ooh ? false : undefined });
        out['g' + p.i] = g; }) });
  }
  return out;
}

// ---------- Othrys's ledge (near): the Titans march in behind Kronos ----------
function c6c_othrys(t) {
  const T = c6c_T(), out = {}, flare = c6c_decay(t, T.spears, 1.4) * (t > T.spears), shout = c6c_pulse(t, T.shout, 0.9);
  PLACES.olympus_peak(t, { view: 'othrys', flare, storm: 0.6 * c6c_pulse(t, T.shout + 0.25, 0.28), glint: 0.5 + 0.3 * Math.sin(t * 2), olyX: 1720,
    cast: () => {
      const order = [...C6C_OTH].sort((a, b) => a.row - b.row);                                                                       // back row first
      for (const c of order) {
        const s = C6C_OS * (c.row ? 1.06 : 0.94), u = clamp((t - T.march) / (T.spears - T.march - 0.04)), x = lerp(c.from, c.x, easeOut(u)), walk = u > 0 && u < 0.97 ? 2.6 : 0;
        const y = OTHL_Y(x) + (c.row ? 22 : -8), up = ease((t - T.spears) / 0.25), pump = shout * 0.3;
        out[c.k] = c6c_ironTitan(c.k, { t, x, y, s, flip: false, walk, brow: c6c_brow(false, 0.9), mouth: shout > 0.3 ? 'yell' : 'flat', eyes: 'half', look: 0.4,
          lookUp: lerp(0, 0.35, up), tilt: -0.08 * up, R: c6c_mix([0.35, 0.55], [0.42, -0.75 - pump], up), L: c6c_mix([0.3, 0.45], [0.5, 0.05], up), spear: { lean: lerp(0.04, -0.06, up), len: 0.78 } });
      }
      const kx = C6C_KR.x, ky = OTHL_Y(kx) + 6, back = t < T.spears - 0.15, pt = ease((t - T.spears) / 0.3);                         // Kronos: watching them come, then the point
      out.kronos = c6c_warKronos({ t, x: kx, y: ky, s: C6C_OS * 1.04, flip: back, look: back ? -0.6 : 0.5, brow: c6c_brow(back, 1.2), mouth: shout > 0.3 ? 'yell' : 'frown', eyes: 'half',
        R: c6c_mix('rest', 'point', pt), L: c6c_mix('rest', 'fist', pt), tilt: back ? 0.04 : -0.06 });
    } });
  return out;
}

// ---------- 3. framings [zoom, focus x, focus y] (world px of each view's world) ----------
const c6c_f = (z, x, y) => [z, x / 1920, y / 1080];
const C6C_F = {
  landscape: [c6c_f(1.32, 560, 450), c6c_f(1.36, 548, 444), c6c_f(1.5, 1380, 470), c6c_f(1.54, 1384, 466)],   // Othrys under its storm; on "Zeus needed allies" the pan onto Olympus
  call: [c6c_f(1.2, 960, 612), c6c_f(1.23, 962, 600), c6c_f(1.27, 950, 586)],                                   // low-angle medium (summit, hz 840)
  valleys: [c6c_f(1.0, 960, 540), c6c_f(1.035, 1000, 548)],                                                     // the valley wide
  promise: [c6c_f(1.0, 1000, 540), c6c_f(1.1, 1100, 500), c6c_f(1.13, 1110, 494)],                              // close-up; push in on "Fight beside me"
  low_gods: [c6c_f(1.3, 1180, 532), c6c_f(1.34, 1186, 530)],   // near the gap's centre, so the 0.7 cloud band never covers the summit                                                    // medium on the foothill path, the summit gap above
  welcome: [c6c_f(1.2, 950, 672), c6c_f(1.24, 956, 668), c6c_f(1.26, 930, 664)],                                // the summit in depth; drift left on "On the other side"
  othrys: [c6c_f(1.06, 940, 560), c6c_f(1.1, 990, 556)],                                                       // the Titans' ledge
  two: [c6c_f(1.18, 960, 520), c6c_f(1.0, 960, 540)],                                                           // the two mountains: a slow pull out
};
const c6c_k = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c6_call.landscape', (t, V) => {
  const T = c6c_T(), F = C6C_F.landscape;
  camPath(t, [c6c_k(V.t, F[0]), c6c_k(T.push0, F[1]), c6c_k(T.push1, F[2]), c6c_k(V.t1, F[3])]);
  c6c_wide(t);
  placeCue(t, T.card0, T.card1, 'THE YOUNG GODS', 'MOUNT OLYMPUS');
});
VIEW('c6_call.call', (t, V) => {
  const T = c6c_T(), F = C6C_F.call, [sx, sy] = shake(t - T.crack, 14);
  camPath(t, [c6c_k(V.t, F[0]), c6c_k(T.raise, F[1]), c6c_k(V.t1, F[2])], sx, sy);
  c6c_summit(t, 'call');
});
VIEW('c6_call.valleys', (t, V) => {
  const F = C6C_F.valleys; camPath(t, [c6c_k(V.t, F[0]), c6c_k(V.t1, F[1])]);
  c6c_valley(t, 'valleys');
  olyFlecks(t, 16, 'rgba(255,244,200,.6)', 30, 1, 9, 0.6);                                                     // motes drifting in the light
});
VIEW('c6_call.promise', (t, V) => {
  const T = c6c_T(), F = C6C_F.promise, [kx, ky] = shake(t - T.hard, 5);
  camPath(t, [c6c_k(V.t, F[0]), c6c_k(T.fight, F[0]), c6c_k(T.fight + 0.9, F[1]), c6c_k(V.t1, F[2])], kx, ky);
  const w = c6c_summit(t, 'promise'), z = w.z;
  { const [bx, by] = z.bolt, g = X.createRadialGradient(z.head[0] + 60, z.head[1], 10, z.head[0] + 60, z.head[1], 260);              // the bolt's light on his face
    X.save(); X.globalCompositeOperation = 'lighter'; g.addColorStop(0, `rgba(255,236,170,${0.16 + 0.12 * z.flare})`); g.addColorStop(1, 'rgba(255,236,170,0)'); X.fillStyle = g; X.fillRect(z.head[0] - 220, z.head[1] - 260, 560, 520); X.restore(); }
  const [hx, hy] = w2s(z.head[0], z.head[1]), R = z.R * CAM.z, [, my] = w2s(z.mouth[0], z.mouth[1]);
  c6c_bubble(t, T.bub0, T.bub1, 110, 70, hx - R * 1.02, my + 4, 'Fight beside me, and keep your honours.');
});
VIEW('c6_call.low_gods', (t, V) => {
  const F = C6C_F.low_gods; camPath(t, [c6c_k(V.t, F[0]), c6c_k(V.t1, F[1])]);
  c6c_valley(t, 'low_gods');
});
VIEW('c6_call.welcome', (t, V) => {
  const T = c6c_T(), F = C6C_F.welcome;
  camPath(t, [c6c_k(V.t, F[0]), c6c_k(T.turn, F[1]), c6c_k(V.t1, F[2])]);
  c6c_summit(t, 'welcome');
});
VIEW('c6_call.othrys', (t, V) => {                                         // the whip pan from Olympus to Othrys, then the ledge
  const T = c6c_T(), F = C6C_F.othrys, u = clamp((t - T.wh0) / (T.whLand - T.wh0)), blur = Math.sin(Math.PI * u) * 22, [hx, hy] = t > T.whLand ? handheld(t, 1.6, 3) : [0, 0];
  if (blur > 0.5) X.filter = `blur(${blur}px)`;
  if (t < T.whMid) { const k = ease((t - T.wh0) / (T.whMid - T.wh0)); camPath(t, [[T.wh0, ...C6C_F.welcome[2]], [T.whMid, 1.3, 250 / 1920, 600 / 1080]], -k * 900, 0); c6c_summit(t, 'welcome'); }
  else { const k = 1 - ease((t - T.whMid) / (T.whLand - T.whMid)); camPath(t, [[T.whMid, ...F[0]], [V.t1, ...F[1]]], (k * 900) + hx, hy); c6c_othrys(t); }
  X.filter = 'none';
  screen(); if (u > 0 && u < 1) { const a = Math.sin(Math.PI * u);                                          // motion streaks while the camera whips
    for (let k = 0; k < 26; k++) { const y = 40 + rnd(k * 3) * 1000, x = rnd(k * 7 + Math.floor(t * 30)) * 1920, l = 300 + 500 * rnd(k); line(x, y, x + l, y, 3 + 5 * rnd(k * 5), k % 3 ? 'rgba(230,236,248,1)' : 'rgba(60,56,72,1)', 0.35 * a); } }
  placeCue(t, T.card2, T.card3, 'THE TITANS', 'MOUNT OTHRYS');
});
VIEW('c6_call.two', (t, V) => {
  const F = C6C_F.two; camPath(t, [c6c_k(V.t, F[0]), c6c_k(V.t1, F[1])]);
  c6c_wide(t);
});
// the look's speech bubble with its box at (bx, by) (screen px) and its tail stopping at (mx, my), just in front of the mouth
function c6c_bubble(t, t0, t1, bx, by, mx, my, text) {
  screen(); const w = txtW(text, PL.hand, 54) + 128, h = 120;
  cueIn(t, t0, t1, mx, my, () => {
    const tx = clamp(mx - 150, bx + 60, bx + w - 60);
    P([[tx - 26, by + h - 4], [mx, my], [tx + 22, by + h - 4]]); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 5; X.strokeStyle = PL.edge; X.stroke();
    rr(bx, by, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[tx - 22, by + h - 6], [tx + 18, by + h - 6]], false); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke();
    TYPE = { t, t0: t0 + 0.17, cps: 28 }; txt(text, bx + w / 2, by + 79, PL.hand, 54, PL.ink, 'center'); TYPE = null; });
}

SHOT('c6_call', {
  plan(S) {
    const T = c6c_T(), V = T.v;
    // landscape
    sfx(V.landscape.t + 0.55, 'eagle-cry-far', 0.35);                                                       // the eagles circling Olympus
    sfx(T.storm[0], 'thunder-far', 0.6);                                                                    // the storm cap over Othrys flickers on "win a war"
    sfx(T.card0 + 0.02, 'pop-explainer', 0.3); typeTicks('MOUNT OLYMPUS', T.card0 + 0.32, 28, 0.22);
    // call
    sfx(T.raise - 0.04, 'robes-rustle', 1.0);                                                               // the arm goes up
    sfx(T.crack, 'thunder-crack', 0.8);                                                                     // the crack of light
    sfx(T.crack + 0.04, 'gasp-female-surprised', 0.35);                                                     // Hera flinches (eyes shut, O mouth)
    // valleys
    sfx(T.rise + 0.04, 'water-splash-small', 0.8);                                                          // the river god lifts his head out of the water
    sfx(T.oak, 'leaves-rustle', 0.7);                                                                       // the nymph steps out of the oak
    sfx(T.flood - 0.05, 'lore-day-breaks-b', 0.5);                                                                // the light floods the meadow on "made his home"
    for (const m of C6C_MEAD) for (let k = 0; k < 2; k++) sfx(T.go + m.go + 0.2 + k * 0.42, 'grass-step', 0.3);   // they set off
    // promise
    sfx(T.bub0 + 0.02, 'pop-explainer', 0.3); typeTicks('Fight beside me, and keep your honours.', T.bub0 + 0.17, 28, 0.16);
    sfx(T.fist + 0.18, 'hilt-grip', 0.5);                                                                   // his fist closes at his chest on "Fight"
    sfx(T.hard, 'lightning-rising', 0.28);                          // the bolt crackles; far Othrys flickers on "Titans"
    // low_gods: their impressed "ooh" on their faces (the words "keep your honours" just ended), then on, faster
    sfx(T.ooh, 'vox-ooh', 0.6); sfx(T.ooh + 0.1, 'vox-ooh', 0.42); sfx(T.ooh + 0.21, 'vox-ooh', 0.34);
    for (let k = 0; k < 4; k++) sfx(T.on + 0.12 + k * 0.17, 'grass-step', 0.35);
    // welcome
    for (let k = 0; k < 3; k++) sfx(V.welcome.t + 0.05 + k * 0.17, 'footstep-stone', 0.3);                 // the young god's last strides onto the summit
    sfx(V.welcome.t + 0.2, 'footstep-stone', 0.4);                                                         // Zeus steps down to meet him
    sfx(T.reach, 'robes-rustle', 0.8); sfx(T.clasp, 'hilt-grip', 0.85);                                   // the forearm clasp on "reward"
    sfx(T.cheer, 'crowd-cheer-soft', 0.45);                                                                 // the arrivals cheer (open mouths)
    sfx(T.clap, 'poke-tap', 0.9);                                                                           // Poseidon claps the river god's shoulder
    // othrys
    sfx(T.wh0, 'whoosh-fast', 0.6);
    sfx(T.march, 'army-march', 0.8);                                                                        // the four march in
    sfx(T.spears - 0.04, 'shields-raise', 0.85); sfx(T.spears, 'fire-blast', 0.25);                          // spears up; the braziers flare
    sfx(T.card2 + 0.02, 'pop-explainer', 0.3); typeTicks('MOUNT OTHRYS', T.card2 + 0.32, 28, 0.22);
    sfx(T.shout, 'spartan-shout', 0.5);                                                                     // the war shout (yelling mouths)
    // two
    sfx(T.flash2, 'thunder-far', 0.5);                                                                      // the bolt flashes on Olympus
    sfx(T.answer, 'war-horn-mountain', 0.7); sfx(T.answer + 0.02, 'fire-blast', 0.2);                       // Othrys answers: a horn, the braziers flare
    sfx(T.gust, 'short-wind-swoosh', 0.2);
  },
  amb: [{ name: 'wind-hills', gain: 0.24 },
    // on the views' word times (were typed in seconds; the 1 Dec held beats moved them): the stream from [valleys] to [welcome], the fire over [othrys]
    { name: 'bed-stream-stones', gain: 0.55, get t0() { return c6c_vt('valleys'); }, get t1() { return c6c_vt('welcome'); } },
    { name: 'fire-crackle', gain: 0.3, get t0() { return c6c_vt('othrys'); }, get t1() { return c6c_vt('two'); } }],
});
function c6c_vt(n) { return TL.shots.find(s => s.id === 'c6_call').views.find(v => v.v === n).t; }
