// c3_ask (deep), script v2.1: "Gaia called her sons together and held out the sickle. / GAIA: My children, your father was the first
// to do wrong. Who will help me make him pay? / But they were all afraid of him. Not one of them said a word."
// Round 2 (27 Nov), answering the owner's Gate 1 notes (plain, missing details, more life and feeling, characters interact):
// the dark hollow inside the earth (buttresses, stalactites, roots, the black pool a root drips into, veins beating, dust), Gaia's
// stone face in the back wall, her stone arm out of the rock holding the jagged sickle, its pale glow flickering on the faces.
// Views: ask_wide (the chapter banner over the hall; the children sit on the floor as c2_metal left them (c2_deep's places), eyes
// on the blade; on "Gaia called" her eyes sweep them and she dips her face, beckoning; on "her sons" the sons get up one by one and
// on "together" they walk in round the blade (Hyperion, Iapetus, the Cyclopes and Cottus left; Oceanus, Coeus, Crius, Briareos and
// Gyes right; an empty gap under the blade); Kronos walks behind them to the back of the left group, eyes on the blade, never on his
// feet; the daughters get up and step aside to the near right corner, Theia's hand on Rhea's shoulder; on "held out" the arm thrusts
// the sickle toward them on an arc, the camera pushes in with it, and the sons lean back from it, Coeus gasps; Kronos does not flinch)
// | gaia_speaks (close: her stone face, the crack down her cheek, the blade's pale glow under her chin; she talks, her eyes move
// from son to son; her voice shakes dust from the ceiling; on "your father" her eyes go up to the sky above, on "first to do wrong"
// they come down hard, lids narrowing; on "wrong" the veins flare; her bubble on the bare rock at the right) | gaia_ask (over her
// stone shoulder, reverse angle: her cheek and the corner of one eye in the near dark at the left, her arm holding the sickle out
// over the gap; the sons beyond, lit by the blade, nobody moves toward it; her eye darts son to son and each son it lands on looks
// away (Oceanus half-steps back, Coeus gulps); on "make him pay" the fist pushes the blade at them and the front ones lean back; slow
// push on the sickle) | fear (medium on the left group: on "all" the sons step back, a fast shake; on "afraid" Hyperion shoves
// Iapetus forward, Iapetus stumbles, on "of him" shakes his head and steps back into Kronos, who does not budge; Cottus folds every
// arm tight; Arges lowers his single eye; + beat silence on "Not one of them": the pull back to the wide, every head bows in a wave,
// Gaia's eyes move along them, grim; one drip falls into the pool; on "said a word" she sighs, eyes closing; on "word" Kronos alone
// lifts his eyes to the blade and it glints). Played grave: no gag faces.
// Shared with other scenes (kept from v1.3 so c2_metal / c3_kronos join without a seam): c3a_arm(t), C3A_ROOT, C3A_HAND0/1,
// C3A_STONE(_D), C3A_SONS ([kind, i, x0, x1, y0, y1, s0, s1, flip0, flip1, dim0, dim1, out]: x1/y1 = gathered; at the end each son
// stands at x1 + out * 34, y1 + 22, Kronos at x1, y1), C3A_DAUGHTERS ([i, x0, x1, flip0, flip1, y0, y1]).
// Layout as the pilot c4_first: 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c3a_t = null;
function c3a_T() {
  if (c3a_t) return c3a_t;
  const sh = TL.shots.find(s => s.id === 'c3_ask'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, called: w('Gaia called'), sons: w('her sons'), together: w('together'), held: w('held out the sickle'),
    my: w('My children'), father: w('your father'), first: w('the first to do'), wrong: w('wrong'), who: w('Who will help me'), make: w('make him pay'),
    but: w('But they were'), all: w('all afraid'), afraid: w('afraid of him'), not: w('Not one of them'), said: w('said a word') };
  T.sickle = w('sickle', T.held); T.pay = w('pay', T.make); T.ofhim = w('of him', T.afraid); T.word = w('word', T.said);
  T.v_speaks = view('gaia_speaks').t; T.v_ask = view('gaia_ask').t; T.v_fear = view('fear').t; T.b_sil = view('fear').beats.find(b => b.v === 'silence').t;
  T.nod = T.called + 0.06;                                         // her face dips, beckoning; her eyes sweep them
  T.rise0 = T.sons + 0.04;                                         // the sons get up one by one
  T.walk0 = T.together - 0.12;                                     // and walk in round the blade
  T.out = T.held + 0.02;                                           // the arm thrusts the sickle out toward them on an arc (0.6 s)
  T.react = T.out + 0.3;                                           // the sons lean back from the blade; Coeus gasps
  T.glint = T.sickle + 0.06;
  T.quake = T.my + 0.04;                                           // her voice shakes dust from the ceiling
  T.up = T.father + 0.05; T.down = T.first + 0.02; T.flare = T.wrong + 0.05;
  T.bub = T.my + 0.15; T.bubEnd = T.pay + 0.45;                     // the bubble "Who will help me make him pay?"
  T.dart = [T.who + 0.1, T.who + 0.36, T.who + 0.62, T.make - 0.02];  // her eye darts from son to son
  T.jab = T.pay - 0.06;                                            // "make him pay": the fist pushes the blade at them
  T.back = T.all + 0.04;                                           // the sons step back (staggered)
  T.shove = T.afraid + 0.02; T.shake = T.ofhim - 0.04; T.stepBack = T.ofhim + 0.34; T.bump = T.stepBack + 0.3;
  T.fold = T.afraid + 0.08;                                        // Cottus folds every arm
  T.eyeDown = T.ofhim + 0.08;                                      // Arges lowers his single eye
  T.bow = T.not + 0.1;                                             // every head bows, a wave from left to right
  T.sigh = T.said + 0.04;                                          // Gaia's long low sigh
  T.kr = T.word;                                                   // Kronos alone lifts his eyes; the blade glints
  T.drip = Math.ceil((T.not + 0.3 - 1.265) / 2.3) * 2.3 + 1.265;   // the pool's next drip landing (places.js deepPool: period 2.3 s, rings from 0.55)
  return (c3a_t = T);
}

// ---------- 2. the world ----------
const C3A_ROOT = { x: 560, y: 560 };                               // where her left stone arm leaves the wall (c2_metal's C2M_LROOT)
const C3A_HAND0 = { x: 740, y: 530, k: 1 }, C3A_HAND1 = { x: 1062, y: 722, k: 1.04 };   // the fist as c2_metal leaves it (C2M_OFFER) / after "held out" (over the gap)
const C3A_STONE = '#5e5044', C3A_STONE_D = '#2e241c';
const C3A_POOL = { x: 822, y: 1046, rx: 92 };                      // c2_deep's black pool
const C3A_BLADE_X = 935;                                           // the blade's middle (world x), what everyone looks at
const C3A_HSKIN = ['#b09470', '#9a7060', '#8a948a'], C3A_HTUNIC = ['#7a6442', '#6a4232', '#4c5a52'];   // cast.js HUNDRED tints (c2_hundred, 27 Nov)
// everyone: [key, kind, i, x0, y0, s0, flip0 (c2_deep / c2_metal's floor), x1, y1, s1, flip1 (gathered), out (-1 / +1 the way he steps back, 0 stays)]
const C3A_PEOPLE = [
  ['cottus', 'H', 0, 300, 1008, 1.22, false, 338, 994, 1.2, false, -1],
  ['brontes', 'C', 0, 470, 1018, 0.86, false, 472, 1004, 0.84, false, -1],
  ['steropes', 'C', 1, 562, 968, 0.8, false, 566, 940, 0.8, false, -1],
  ['arges', 'C', 2, 650, 1022, 0.86, true, 646, 1002, 0.84, false, -1],
  ['hyperion', 'T', 3, 712, 905, 0.5, false, 748, 952, 0.5, false, -1],
  ['iapetus', 'T', 4, 844, 905, 0.5, true, 828, 938, 0.5, false, -1],
  ['kronos', 'K', 0, 1030, 1032, 0.6, true, 778, 1014, 0.56, false, 0],
  ['oceanus', 'T', 0, 778, 905, 0.5, false, 1082, 948, 0.5, true, 1],
  ['coeus', 'T', 1, 930, 905, 0.5, false, 1152, 962, 0.5, true, 1],
  ['crius', 'T', 2, 1004, 905, 0.5, true, 1224, 944, 0.5, true, 1],
  ['briareos', 'H', 1, 1545, 938, 1.06, true, 1562, 930, 1.06, true, 1],
  ['gyes', 'H', 2, 1620, 1012, 1.22, true, 1632, 996, 1.2, true, 1],
  ['theia', 'D', 5, 1094, 905, 0.5, false, 1532, 1036, 0.55, true, 0],
  ['rhea', 'D', 10, 1212, 905, 0.5, true, 1572, 1048, 0.55, true, 0],
  ['tethys', 'D', 6, 1292, 905, 0.5, false, 1612, 1032, 0.55, true, 0],
  ['themis', 'D', 7, 1356, 905, 0.5, true, 1652, 1046, 0.55, true, 0],
  ['mnemosyne', 'D', 8, 1420, 905, 0.5, false, 1692, 1034, 0.55, true, 0],
  ['phoebe', 'D', 9, 1482, 905, 0.5, true, 1732, 1048, 0.55, true, 0],
];
const C3A_N = {}; C3A_PEOPLE.forEach((p, n) => { C3A_N[p[0]] = n; });
// the tables other scenes read (v1.3 formats)
const C3A_SONS = C3A_PEOPLE.filter(p => p[1] !== 'D').map(p => [p[1], p[2], p[3], p[7], p[4], p[8], p[5], p[9], p[6], p[10], 0.2, 0.2, p[11]]);
const C3A_DAUGHTERS = C3A_PEOPLE.filter(p => p[1] === 'D').map(p => [p[2], p[3], p[7], p[6], p[10], p[4], p[8]]);
const c3a_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c3a_bump = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c3a_brow = (kind, a, flip) => (kind === 'frown' ? -a : a) * (flip ? -1 : 1);      // cast.js: with flip the brow's sign reverses
// the arm vector (god()'s [x, y] in arm lengths) that puts a standing figure's hand at world (tx, ty)
function c3a_armTo(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }

// Gaia's fist: lowered over her children as c2_metal leaves it (HAND0); on "held out" it thrusts the blade toward them on an arc
// (HAND1, bigger = nearer); on "make him pay" a short push at them
function c3a_hand(t) {
  const T = c3a_T(), d = (t - T.out) / 0.6, u = easeOut(d), arc = Math.sin(Math.PI * clamp(d)) * 38, [sx, sy] = shake(t - T.out - 0.55, 5);
  const jab = c3a_bump(t, T.jab, 0.5), br = Math.sin(twos(t) * 1.7) * 2.2;
  return { x: lerp(C3A_HAND0.x, C3A_HAND1.x, u) - 16 * jab + sx, y: lerp(C3A_HAND0.y, C3A_HAND1.y, u) - arc + 8 * jab + sy + br, k: lerp(C3A_HAND0.k, C3A_HAND1.k, u) + 0.05 * jab };
}
// how bright the blade is: a slow flicker, a flash on "sickle", on "pay" and when Kronos lifts his eyes
function c3a_glint(t) { const T = c3a_T(), tt = twos(t), f = (t0, a) => a * clamp((t - t0) / 0.1) * (1 - ease((t - t0 - 0.15) / 0.7));
  return clamp(0.25 + 0.1 * Math.sin(tt * 2.1) + 0.06 * Math.sin(tt * 7.3) + f(T.glint, 0.8) + f(T.jab + 0.1, 0.4) + f(T.kr, 0.85)); }
// the stone arm out of the wall and the fist round the sickle's grip (the blade curves to the left, over the gap between the sons)
function c3a_arm(t) {
  const h = c3a_hand(t), k = h.k, s = 1.12 * k, gl = c3a_glint(t);
  const gx = h.x, gy = h.y - 18 * k, bx = gx - 120 * s, by = gy - 34 * s;                       // grip; the blade's centre (mirrored: it curves left)
  { const g = X.createRadialGradient(bx, by, 10, bx, by, 340 * s); g.addColorStop(0, `rgba(200,215,230,${0.2 + 0.14 * gl})`); g.addColorStop(1, 'rgba(200,215,230,0)'); X.fillStyle = g; X.fillRect(bx - 350 * s, by - 350 * s, 700 * s, 700 * s); }   // the only pale light in the dark
  const rx = C3A_ROOT.x, ry = C3A_ROOT.y, wx = h.x + 10 * k, wy = h.y + 70 * k, dx = wx - rx, dy = wy - ry, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  X.save(); X.lineJoin = 'round';
  ell(rx + 10, ry + 6, 120, 92); X.fillStyle = 'rgba(14,10,8,.6)'; X.fill();                     // the rock torn open where the arm comes out (c2_metal's hole)
  P([[rx + nx * 70, ry + ny * 70], [wx + nx * 46 * k, wy + ny * 46 * k], [wx - nx * 46 * k, wy - ny * 46 * k], [rx - nx * 70, ry - ny * 70]]); X.fillStyle = C3A_STONE; X.fill(); X.lineWidth = 6; X.strokeStyle = C3A_STONE_D; X.stroke();
  X.strokeStyle = 'rgba(30,22,16,.6)'; X.lineWidth = 4; for (const f of [0.3, 0.55, 0.78]) { const cx = rx + dx * f, cy = ry + dy * f; X.beginPath(); X.moveTo(cx + nx * 30, cy + ny * 30); X.lineTo(cx + nx * 6 + dx * 0.03, cy + ny * 6 + dy * 0.03); X.lineTo(cx - nx * 20, cy - ny * 20); X.stroke(); }   // cracks in the stone
  ell(h.x + 6 * k, h.y + 24 * k, 70 * k, 62 * k); X.fillStyle = C3A_STONE; X.fill(); X.lineWidth = 6; X.strokeStyle = C3A_STONE_D; X.stroke();   // the palm behind the grip
  X.save(); X.translate(gx, gy); X.scale(-1, 1); SICKLE(0, 0, s, 0, { glint: gl }); X.restore();
  for (let f = 0; f < 4; f++) { rr(h.x - 46 * k, h.y - 28 * k + f * 24 * k, 92 * k, 26 * k, 13 * k); X.fillStyle = shade(C3A_STONE, 1.06 - f * 0.04); X.fill(); X.lineWidth = 4; X.strokeStyle = C3A_STONE_D; X.stroke(); }   // finger rolls across the grip
  X.save(); X.translate(h.x + 40 * k, h.y - 26 * k); X.rotate(-0.5); rr(-16 * k, -12 * k, 64 * k, 28 * k, 14 * k); X.fillStyle = shade(C3A_STONE, 1.12); X.fill(); X.lineWidth = 4; X.strokeStyle = C3A_STONE_D; X.stroke(); X.restore();   // the thumb over them
  X.restore();
  return { blade: [bx, by], R: 120 * s, grip: [gx, gy] };
}
// c2_metal's pale beam from the crack in the ceiling (x 520) and the dark round it, kept all scene
const C3A_BEAM = 520;
function c3a_beam(t) {
  const tt = twos(t), x = C3A_BEAM;
  X.save(); screen(); X.fillStyle = 'rgba(6,4,3,.32)'; X.fillRect(-10, -10, W + 20, H + 20); X.restore();   // the hollow darkened round the one light
  X.save();
  const g = X.createLinearGradient(x, -40, x, 720); g.addColorStop(0, 'rgba(225,235,255,.5)'); g.addColorStop(0.55, 'rgba(225,235,255,.22)'); g.addColorStop(1, 'rgba(225,235,255,0)');
  X.fillStyle = g; P([[x - 30, -60], [x + 40, -60], [x + 260, 720], [x - 150, 720]]); X.fill();
  for (let k = 0; k < 16; k++) { const ph = (tt * 0.1 + rnd(k * 3.1)) % 1, px = x + 5 + (rnd(k * 5) - 0.4) * (60 + 360 * ph), py = lerp(-20, 680, ph); circ(px, py, 2.6); X.fillStyle = `rgba(235,240,255,${0.7 * (1 - ph)})`; X.fill(); }   // motes in the beam
  line(x - 70, 4, x + 60, 14, 7, 'rgba(235,240,255,.85)'); line(x + 10, 8, x + 36, 28, 4, 'rgba(235,240,255,.7)'); X.restore();   // the crack itself
}
// the blade's pale light on the faces round it: a soft flickering wash (screen blend) over the people
function c3a_light(t, x, y, r, a) {
  const tt = twos(t), f = a * (0.8 + 0.12 * Math.sin(tt * 9.1) + 0.08 * Math.sin(tt * 3.7 + 1) + 0.6 * (c3a_glint(t) - 0.25));
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, `rgba(190,205,225,${f})`); g.addColorStop(1, 'rgba(190,205,225,0)');
  X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore();
}

// Gaia's face at t: { face (GAIA_FACE options), glare 0..1 (lids narrowing), seam (vein glow), quake }
function c3a_gaia(t) {
  const T = c3a_T(), tt = twos(t);
  let look = -0.2, up = -0.85, brow = -0.8, eyes = 'half', mouth = 'flat', glare = 0, lean = 0;   // as c2_metal leaves her: weighing her sons
  if (t > T.called) { eyes = 'open'; look = lerp(-0.2, -0.75, ease((t - T.called) / 0.45)); if (t > T.called + 0.45) look = lerp(-0.75, 0.75, ease((t - T.called - 0.45) / 1.1)); up = -0.55; brow = 0.15; }   // her eyes sweep her sons as she calls them
  lean = 0.1 * c3a_bump(t, T.nod, 0.7);                                                             // a slow dip of her face: come
  if (t > T.held - 0.1) { look = lerp(0.75, 0, ease((t - T.held + 0.1) / 0.4)); brow = lerp(0.15, -0.55, ease((t - T.held) / 0.3)); up = -0.6; glare = 0.25 * ease((t - T.held) / 0.3); }   // stern, on the crowd
  if (t > T.my - 0.05) {                                                                            // she speaks: her eyes go from son to son
    const L = [-0.7, -0.1, 0.55, 0.9], k = Math.min(3, Math.floor((t - T.my) / 0.42)); look = lerp(k ? L[k - 1] : 0, L[k], ease((t - T.my - k * 0.42) / 0.12)); up = -0.55; brow = -0.45; glare = 0.2;
  }
  if (t > T.up) { const u = ease((t - T.up) / 0.28) * (1 - ease((t - T.down) / 0.22)); up = lerp(up, 1, u); look = lerp(look, 0.1, u); brow = lerp(brow, -0.15, u); glare = lerp(glare, 0, u); }   // "your father": up to the sky above
  if (t > T.down) { const u = ease((t - T.down) / 0.25); up = lerp(1, -0.55, u); look = lerp(0.1, -0.2, u); brow = lerp(-0.15, -0.95, u); glare = lerp(0, 0.8, u); }   // "the first to do wrong": hard
  if (t > T.wrong) glare = lerp(0.8, 1, ease((t - T.wrong) / 0.2));
  if (t > T.who) { const k = T.dart.filter(d => t > d).length, L = [-0.8, 0.85, -0.3, 0.5]; look = k ? lerp(k > 1 ? L[k - 2] : -0.2, L[k - 1], ease((t - T.dart[k - 1]) / 0.08)) : -0.2; eyes = 'big'; glare = 0.35; brow = -0.6; up = -0.5; }   // searching, wide
  if (t > T.jab) { eyes = 'open'; glare = lerp(0.35, 0.85, ease((t - T.jab) / 0.2)); brow = -0.95; }   // "make him pay"
  if (t > T.all) { const u = ease((t - T.all) / 1.0); look = lerp(0.5, -0.3, u); eyes = 'open'; glare = lerp(0.85, 0.45, u); brow = -0.8; up = -0.6; }   // she watches them back away
  if (t > T.not) { look = lerp(-0.6, 0.7, ease((t - T.not - 0.1) / 0.75)); eyes = 'half'; glare = 0.25; brow = -0.75; mouth = 'frown'; up = -0.75; }   // grim: her eyes move along the bowed heads
  if (t > T.sigh) { const c = ease((t - T.sigh) / 0.3) * (1 - ease((t - T.sigh - 0.62) / 0.3)); eyes = c > 0.5 ? 'closed' : 'half'; mouth = t < T.sigh + 0.7 ? 'O' : 'frown'; lean = 0.07 * ease((t - T.sigh) / 0.5); look = lerp(0.7, -0.35, ease((t - T.sigh - 0.6) / 0.3)); }   // a long low sigh
  const talk = t > T.my - 0.1 && t < T.but ? 'GAIA' : undefined;
  const seam = 0.35 + 0.65 * (t > T.flare ? Math.exp(-(t - T.flare) * 2.2) : 0) + 0.12 * Math.sin(tt * 1.3);
  const quake = 0.26 * c3a_bump(t, T.quake, 0.9);
  return { face: { eyes, look, up, brow, mouth, crack: 1, lean, talk }, glare, seam, quake };
}
// her narrowing look: upper lids come down slanting to the nose over the open eyes (as c2_deep's glare), drawn on DEEP_GAIA
const C3A_FACE_STONE = shade(mixHex('#6a5a4a', '#1a2a2a', 0.25), 1.06);
function c3a_glare(G) {
  const D = DEEP_GAIA; if (G.glare <= 0.02 || G.face.eyes === 'closed') return; const a = G.glare * (G.face.eyes === 'big' ? 0.4 : 1);
  X.save(); X.translate(D.x, D.y); X.scale(D.s, D.s); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const ex = k * 100, ey = -20, top = ey - 26, outer = ey - 24 + 9 * a, inner = ey - 24 + 22 * a;
    P([[ex - 52 * k, top - 10], [ex + 52 * k, top - 10], [ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]]); X.fillStyle = C3A_FACE_STONE; X.fill();
    X.strokeStyle = '#2a2018'; X.lineWidth = 7; P([[ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]], false); X.stroke(); }
  X.restore();
}

// ---- the people ----
// where person n stands at t (world), the pose, facing and walk; the fear's step back and Iapetus's shove included
function c3a_pos(t, n) {
  const T = c3a_T(), p = C3A_PEOPLE[n], [key, kind, , x0, y0, s0, f0, x1, y1, s1, f1, out] = p;
  const dn = kind === 'D' ? n - C3A_N.theia : 0, giant = kind === 'H';
  const rise = kind === 'D' ? T.sons + 0.36 + dn * 0.05 : kind === 'K' ? T.rise0 + 0.34 : T.rise0 + (n % 6) * 0.05 + (giant ? 0.1 : 0);
  const kneel = giant ? 0.3 : 0.17, dist = Math.hypot(x1 - x0, y1 - y0);
  const ws = kind === 'D' ? T.together + 0.18 + dn * 0.07 : kind === 'K' ? T.walk0 + 0.12 : Math.max(rise + kneel + 0.08, T.walk0 + (n % 5) * 0.04);
  const dur = giant ? 0.6 + dist / 300 : 0.45 + dist / 420, u = ease((t - ws) / dur), walking = dist > 30 && t > ws && t < ws + dur - 0.04;
  let x = lerp(x0, x1, u), y = lerp(y0, y1, u), s = lerp(s0, s1, u);
  const pose = t < rise ? 'crouch' : t < rise + kneel ? 'kneel' : 'stand';
  let flip = t < ws ? f0 : walking ? x1 < x0 : f1;
  // the blade comes out at them: the near ones lean back a little (away from the blade)
  const away = Math.sign(x - C3A_BLADE_X) || 1, rb = c3a_bump(t, T.react, 0.9) * (kind === 'K' || kind === 'D' ? 0 : 1) * Math.exp(-Math.abs(x - C3A_BLADE_X) / 500);
  x += away * 12 * rb;
  // the fear: everyone but Kronos and the daughters steps back (staggered from the middle out); the daughters huddle closer
  const ub = ease((t - T.back - Math.abs(x1 - C3A_BLADE_X) * 0.00022) / 0.35);
  if (out) { x += out * 34 * ub; y += 22 * ub; }
  if (kind === 'D') x += (1632 - x1) * 0.06 * ease((t - T.back - 0.1) / 0.5);
  let jolt = 0;
  if (key === 'iapetus') {                                                                          // shoved forward by Hyperion, stumbles, then steps back
    const fw = easeOut((t - T.shove - 0.08) / 0.2) * (1 - ease((t - T.stepBack) / 0.35));
    x += 46 * fw; y -= 12 * fw; jolt = t > T.shove + 0.08 && t < T.shove + 0.45 ? Math.sin((t - T.shove) * 48) * 4 * (1 - (t - T.shove - 0.08) / 0.37) : 0;
    y += 8 * c3a_bump(t, T.bump - 0.1, 0.3);
  }
  if (key === 'kronos') jolt = 3 * c3a_bump(t, T.bump, 0.18);                                       // Iapetus backs into him: he barely moves
  const stepping = out && t > T.back && ub < 0.97 || (key === 'iapetus' && ((t > T.shove + 0.08 && t < T.shove + 0.3) || (t > T.stepBack && t < T.stepBack + 0.33)));
  return { x: x + jolt, y, s, pose, flip, walk: walking ? (giant ? 1.4 : 2.1) : stepping ? 1.6 : 0, rise, ws, dur, ub };
}
// glances: now and then a son turns his head to a brother (between the walk-in and the fear)
function c3a_glance(t, n) { const T = c3a_T(); if (t < T.held + 0.9 || t > T.all) return false; const per = 1.7 + rnd(n * 3.3) * 0.9, ph = (t + rnd(n * 7.1) * per) % per; return ph < 0.42; }
// the eye-dart targets in the reverse view (one son per dart) and when each looks away
const C3A_DARTS = ['oceanus', 'hyperion', 'brontes', 'coeus'];
function c3a_avert(t, key) { const T = c3a_T(), k = C3A_DARTS.indexOf(key); if (k < 0) return 0; const a = T.dart[k] + 0.1; return ease((t - a) / 0.15) * (1 - ease((t - a - 0.75) / 0.4)); }
// face and arms of person n at t, from where he stands (pos)
function c3a_act(t, n, P) {
  const T = c3a_T(), p = C3A_PEOPLE[n], [key, kind] = p, f = P.flip, tt = twos(t);
  const toBlade = P.x < C3A_BLADE_X ? 1 : -1;
  let eyes = 'open', mouth = 'flat', brow = c3a_brow('worry', 0.7, f), lookUp = 0.6, look = 0, tilt = -0.18, L = 'rest', R = 'rest', acc, blink, lookY = -0.5, flip = f;
  if (P.pose !== 'stand') { L = 'cradle'; R = 'cradle'; lookUp = 0.8; tilt = -0.25; }                // on the floor, eyes on the blade (as c2_metal left them)
  if (P.walk && P.pose === 'stand' && P.ub < 0.05) { lookUp = 0.35; tilt = -0.05; }
  if (c3a_glance(t, n) && kind !== 'K' && kind !== 'H') flip = !f;                                  // a glance at a brother
  const rb = c3a_bump(t, T.react - 0.05, 0.8);                                                      // the blade comes at them
  if (rb > 0.2 && kind !== 'K') { eyes = 'big'; brow = c3a_brow('worry', 1.2, f); tilt = -0.28; if (key === 'coeus' || key === 'oceanus' || key === 'iapetus') mouth = 'O'; }
  if (t > T.who - 0.05 && t < T.all) { lookUp = 0.5; brow = c3a_brow('worry', 1, f); if (kind !== 'K') eyes = 'open'; }
  const av = c3a_avert(t, key);                                                                     // her eye lands on him: he looks away and down
  if (av > 0) { lookUp = lerp(0.5, -0.8, av); tilt = lerp(-0.18, 0.26, av); eyes = av > 0.5 ? 'half' : eyes; brow = c3a_brow('worry', 1.3, f); if (av > 0.5) flip = !f; lookY = lerp(-0.5, 0.8, av); }
  const jb = c3a_bump(t, T.jab + 0.05, 0.6);                                                         // "make him pay": they lean back
  if (jb > 0.2 && kind !== 'K' && kind !== 'D') { tilt -= 0.1 * jb; eyes = 'big'; }
  // the fear
  const fu = ease((t - T.back) / 0.2), fe = clamp((t - T.back) / 0.05) * (1 - ease((t - T.back - 0.55) / 0.3));
  if (t > T.back && kind !== 'K' && kind !== 'D') {
    eyes = t < T.back + 0.6 ? 'big' : 'open'; mouth = t < T.back + 0.45 ? 'O' : 'frown'; brow = c3a_brow('worry', 1.3, f); lookUp = 0.4; tilt = -0.12;
    if (kind === 'T') { L = poseAt(t, [[T.back, 'rest'], [T.back + 0.05, n % 2 ? 'fist' : 'present']], 0.3); R = poseAt(t, [[T.back, 'rest'], [T.back + 0.05, n % 2 ? 'present' : 'fist']], 0.3); }
    if (kind === 'C') { L = poseAt(t, [[T.back, 'rest'], [T.back + 0.05, 'block']], 0.3); lookY = -0.3; }
    if (kind === 'T' && n % 3 === 1 && t > T.back + 0.3) acc = 'sweat';
  }
  if (kind === 'D' && t > T.back) { brow = c3a_brow('worry', 1.3, f); eyes = t < T.back + 0.6 ? 'big' : 'open'; lookUp = 0.2; }
  let shakeX = fe > 0 && kind !== 'K' && kind !== 'D' ? Math.sin(tt * 61 + n) * 3.5 * fe : 0;     // fear = a fast shake
  if (key === 'hyperion' && t > T.shove - 0.12 && t < T.stepBack + 0.2) {                          // shoves Iapetus forward, then looks away
    const ip = c3a_pos(t, C3A_N.iapetus), s = P.s, ext = ease((t - T.shove + 0.12) / 0.14) * (1 - ease((t - T.shove - 0.3) / 0.25));
    R = c3a_mix(poseOf('fist'), c3a_armTo(P.x, P.y, s, 1, ip.x - 46 * ip.s, ip.y - 262 * ip.s), ext); L = poseOf('fist');
    brow = c3a_brow('frown', 0.8, f); mouth = 'frown'; eyes = 'open'; if (t > T.shove + 0.35) flip = !f;   // he won't look at him
  }
  if (key === 'iapetus' && t > T.shove + 0.08) {                                                   // stumbles, shakes his head, glares back at Hyperion, steps back into Kronos
    const st = t < T.shake ? 'stumble' : t < T.stepBack ? 'shake' : 'back';
    eyes = st === 'stumble' ? 'big' : 'open'; mouth = st === 'stumble' ? 'O' : 'frown'; brow = c3a_brow('worry', 1.3, f);
    if (st === 'stumble') { L = [-0.5, -0.2]; R = [0.7, -0.35]; tilt = 0.08; lookUp = 0.7; }        // arms out, caught off balance, eyes up at the blade
    if (st === 'shake') { tilt = 0.16 * Math.sin((t - T.shake) * 2 * Math.PI * 3.2) * (1 - ease((t - T.shake - 0.3) / 0.15)); L = 'present'; R = 'present'; lookUp = 0.3; flip = true; }   // "no": head shaking, palms out, facing Hyperion
    if (st === 'back') { flip = t < T.bump + 0.05; lookUp = flip ? -0.3 : 0.3; L = 'fist'; R = 'rest'; if (t > T.bump && t < T.bump + 0.6) { flip = true; lookUp = -0.5; eyes = 'big'; } }   // bumps into Kronos, looks back down at him
  }
  if (kind === 'C' && key === 'arges' && t > T.eyeDown) { lookY = lerp(-0.3, 0.95, ease((t - T.eyeDown) / 0.3)); tilt = lerp(-0.12, 0.3, ease((t - T.eyeDown) / 0.3)); eyes = 'open'; }   // lowers his single eye
  if (kind === 'D') {                                                                              // the daughters: worried, together; Theia's hand on Rhea's shoulder
    if (P.pose === 'stand' && P.walk === 0) { look = -0.3; lookUp = 0.45; tilt = -0.1; }
    if (key === 'theia' && P.pose === 'stand' && t > P.ws + P.dur - 0.1) { const rp = c3a_pos(t, C3A_N.rhea); R = c3a_armTo(P.x, P.y, P.s, 1, rp.x - 44 * rp.s, rp.y - 270 * rp.s + Math.max(0, Math.sin(tt * 5)) * 3); }
    if (key === 'rhea' && P.pose === 'stand' && P.walk === 0) { L = 'fist'; R = 'fist'; }
    if (key === 'tethys' && t > T.back + 0.1) { R = poseAt(t, [[T.back + 0.1, 'rest'], [T.back + 0.15, 'chin']], 0.35); }   // a hand to her mouth
  }
  // the silence: every head bows, a wave from left to right; Kronos too, then he alone lifts his eyes on "word"
  if (t > T.not) {
    const b = ease((t - T.bow - (P.x - 250) * 0.00032) / 0.4);
    if (kind !== 'D') { lookUp = lerp(lookUp, -1, b); tilt = lerp(tilt, kind === 'H' ? 0.24 : 0.34, b); if (b > 0.5) { eyes = 'half'; mouth = 'frown'; } lookY = lerp(lookY, 0.95, b); if (kind === 'T' || kind === 'C') { L = 'rest'; R = 'rest'; } acc = undefined; }
    else { lookUp = lerp(lookUp, -0.1, b); look = -0.4; }
  }
  if (kind === 'K') {                                                                               // thoughtful: half-lidded, eyes on the blade, unblinking; never looks at his feet
    eyes = 'half'; blink = false; mouth = t > T.all ? 'frown' : 'flat'; brow = c3a_brow('frown', 0.55 + 0.3 * ease((t - T.held) / 0.4), f);
    lookUp = P.pose === 'stand' ? 0.85 : 0.9; tilt = -0.2; flip = P.walk ? flip : false; L = P.pose === 'stand' ? 'rest' : 'cradle'; R = L;
    if (P.pose === 'crouch') { flip = true; tilt = -0.42; R = 'fist'; brow = c3a_brow('frown', 1.5, true); }   // as c2_metal leaves him: head tipped back, hard frown, fist closed, facing left
    if (P.walk) { lookUp = 0.7; flip = true; }
    if (t > T.not) { const b = ease((t - T.bow - 0.32) / 0.4), up = ease((t - T.kr) / 0.18); lookUp = lerp(lerp(0.85, -0.9, b), 0.95, up); tilt = lerp(lerp(-0.2, 0.3, b), -0.22, up); eyes = up > 0.4 ? 'open' : 'half'; look = 0.25 * up; }
    if (t > T.kr && t < T.kr + 0.9) acc = undefined;
  }
  return { eyes, mouth, brow, lookUp, look, tilt, L, R, acc, blink, lookY, flip, shakeX };
}

// a Hundred-Hander's arms with open hands, fanned (open 0..1) or folded tight round himself (fold 0..1, c2_deep's two bands)
function c3a_handCopy(x, y, a, s, col, u, k) {                       // the open hand of c2_hundred.js (c2hh_handAt): palm, four spread fingers, thumb out
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
function c3a_handAt(x, y, a, s, col, u, k) { (typeof c2hh_handAt === 'function' ? c2hh_handAt : c3a_handCopy)(x, y, a, s, col, u, k); }
function c3a_hhArms(t, i, x, shY, s, sk, open, fold) {                                             // the fan behind him (c2_hundred's); as he folds (fold 0..1) it draws back into his shoulders
  if (fold > 0.9) return;
  const tt = twos(t), N = 7, ol = shade(sk, 0.48), r = ease(fold / 0.9);
  for (let j = N - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const u = open, af = 0.07 + 0.03 * j, ao = 0.36 + (j / (N - 1)) * 0.7;
    const a = lerp(af, ao, u) + (rnd(j * 5 + i * 3 + k) - 0.5) * 0.12 * u + (0.035 + 0.05 * u) * Math.sin(tt * 2.3 - j * 0.45 + i * 1.3 + (k > 0 ? 0.6 : 0));   // swaying like branches
    const ang = -Math.PI / 2 + k * a, L = (226 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s;
    const bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), fex = ax + Math.cos(ea) * L, fey = ay + Math.sin(ea) * L;
    const fmx = ax + Math.cos(ang) * L * 0.5 + nx * bow, fmy = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    const ex = lerp(fex, ax, r), ey = lerp(fey, ay, r), mx = lerp(fmx, ax, r), my = lerp(fmy, ay, r);
    X.lineCap = 'round'; X.lineJoin = 'round';
    X.strokeStyle = ol; X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = shade(sk, 0.86 - 0.012 * j); X.lineWidth = 18 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    c3a_handAt(ex, ey, Math.atan2(ey - my, ex - mx), s * (1 - 0.6 * r), mixHex(sk, '#000000', 0.04), u, k);
  }
}
// fixC, 1 Dec: his arms folded as c2_deep draws them (no more rows stacked across his chest, which read as a mummy's wrappings):
// two thick bands in his own tint, each arm an outlined limb ending in the c2hh open hand. Upper band, a self-hug: elbows low in
// front, forearms crossed on the chest, open hands gripping the opposite shoulders. Lower band: elbows out at his sides, forearms
// crossed over his belly (his knees when crouching), open hands at the far hip. Behind him one more pair wraps round his back, the
// elbows standing out past his sides, so the many arms still read. f 0..1: the arms come out of the shoulders and wrap round him.
const c3a_dk = (c, u) => mixHex(c, '#000000', u), c3a_lt = (c, u) => mixHex(c, '#ffffff', u);
function c3a_limb(sx, sy, ex, ey, hx, hy, s, col, ol, k, fa, hand = true) {
  X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 38 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();      // one outline round the whole arm
  X.strokeStyle = col; X.lineWidth = 31 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke();
  X.lineWidth = 27 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke(); circ(ex, ey, 16 * s); X.fillStyle = col; X.fill();
  const nx = -(hy - ey), ny = hx - ex, nn = Math.hypot(nx, ny) || 1, o = 7 * s * (ny / nn < 0 ? 1 : -1);   // a light line along the upper edge of the forearm
  X.strokeStyle = c3a_lt(col, 0.16); X.lineWidth = 4.5 * s; X.beginPath(); X.moveTo(lerp(ex, hx, 0.2) + nx / nn * o, lerp(ey, hy, 0.2) + ny / nn * o); X.lineTo(lerp(ex, hx, 0.72) + nx / nn * o, lerp(ey, hy, 0.72) + ny / nn * o); X.stroke();
  if (hand) c3a_handAt(hx, hy, fa, s * 1.3, c3a_lt(col, 0.06), 0.45, k);
}
function c3a_hhWrap(t, i, x, shY, s, sk, f, layer) {
  if (f < 0.02) return;
  const tt = twos(t), ol = c3a_dk(sk, 0.58), b = k => Math.sin(tt * 1.6 + k + i) * 1.5 * s, g = ease(f), sq = ease((f - 0.6) / 0.4);
  const arm = (sx, sy, ex, ey, hx, hy, col, k, fa, hand) => c3a_limb(sx, sy, lerp(sx, ex, g), lerp(sy, ey, g), lerp(sx, hx, g), lerp(sy, hy, g), s, col, ol, k, fa, hand && g > 0.5);
  if (layer === 'back') {                                                                              // round his back: only the elbows show past his sides
    for (const k of [-1, 1]) arm(x + k * 50 * s, shY + 40 * s, x + k * 122 * s, shY + 92 * s + b(k + 4), x + k * 24 * s, shY + 128 * s, c3a_dk(sk, 0.16), k, 0, false);
    return;
  }
  for (const k of [-1, 1]) {                                                                           // the lower band (drawn first: its upper arms sit behind the self-hug's elbows)
    const sx = x + k * 62 * s, sy = shY + 52 * s, ex = x + k * (104 - 6 * sq) * s, ey = shY + 122 * s + b(k), hx = x - k * (60 - 5 * sq) * s, hy = shY + 166 * s + b(k);
    arm(sx, sy, ex, ey, hx, hy, c3a_dk(sk, 0.04), k, Math.atan2(hy - ey, hx - ex) + k * 0.55, true);
  }
  for (const k of [-1, 1]) {                                                                           // the self-hug
    const sx = x + k * 56 * s, sy = shY + 14 * s, ex = x + k * (26 - 4 * sq) * s, ey = shY + (104 - 4 * sq) * s + b(k + 2), hx = x - k * (52 - 4 * sq) * s, hy = shY + 8 * s + b(k + 2);
    arm(sx, sy, ex, ey, hx, hy, c3a_lt(sk, 0.05), k, -Math.PI / 2 - k * 0.5, true);                    // fingers up over the shoulder
  }
}
// how open / folded each Hundred-Hander's arms are: folded tight on the floor (c2_deep), opening as they stand, Cottus folds again in fear
function c3a_hhArmState(t, n, P) {
  const T = c3a_T(), key = C3A_PEOPLE[n][0], up = ease((t - P.rise - 0.1) / 0.7);
  let open = (key === 'cottus' ? 0.5 : 0.38) * up, fold = 1 - up;
  if (key === 'cottus') { const fu = ease((t - T.fold) / 0.6); fold = Math.max(fold, fu); open = lerp(open, 0.2, fu); }   // Cottus folds every arm tight
  else { const fu = 0.42 * ease((t - T.jab - 0.12) / 0.45) + 0.58 * ease((t - T.back - 0.1) / 0.7); fold = Math.max(fold, fu); open = lerp(open, 0.2, ease((t - T.back - 0.1) / 0.7)); }   // his brothers draw their arms in from the blade on "make him pay", then fold them tight like Cottus
  open += 0.05 * c3a_bump(t, T.react, 0.8);                                                         // a flinch of every arm as the blade comes out
  return { open, fold };
}
function c3a_hh(t, n, P, A, dim) {
  const i = C3A_PEOPLE[n][2], s = P.s, sk = mixHex(C3A_HSKIN[i], '#0b0b14', dim), tt = twos(t), br = Math.sin(tt * 2.4 + 70 + i) * 3 * s;
  const drop = P.pose === 'kneel' ? 62 * s : P.pose === 'crouch' ? 88 * s : 0, shY = P.y - 290 * s + drop + br * 0.5, bob = P.walk ? Math.abs(Math.sin(tt * P.walk * Math.PI)) * 9 * s : 0;
  const st = c3a_hhArmState(t, n, P);
  X.save(); X.translate(A.shakeX, -bob); c3a_hhArms(t, i, P.x, shY, s, sk, st.open, st.fold); c3a_hhWrap(t, i, P.x, shY, s, sk, st.fold, 'back'); X.restore();
  const g = HUNDRED(i, { t, x: P.x + A.shakeX, y: P.y, s, flip: A.flip, pose: P.pose, walk: P.walk, arms: 0, dim, eyes: A.eyes, mouth: A.mouth, brow: A.brow,
    look: A.look, lookUp: A.lookUp, tilt: A.tilt, L: st.fold > 0.5 ? [0, 0.55] : 'rest', R: st.fold > 0.5 ? [0, 0.55] : 'rest', blink: A.blink });   // his own two arms hang under the bands
  X.save(); X.translate(A.shakeX, -bob); c3a_hhWrap(t, i, P.x, shY, s, sk, st.fold, 'front'); X.restore();
  return g;
}
// one person at t; rev: the reverse angle (seen from Gaia's wall): x mirrored, depth turned round
function c3a_person(t, n, rev) {
  const p = C3A_PEOPLE[n], kind = p[1], i = p[2], P0 = c3a_pos(t, n), A = c3a_act(t, n, P0);
  const P = rev ? { ...P0, x: 1920 - P0.x, y: 1950 - P0.y } : P0, flip = rev ? !A.flip : A.flip;
  const dim = kind === 'D' ? 0.24 : kind === 'H' ? 0.22 : 0.14;
  const brow = rev ? -A.brow : A.brow, Ar = { ...A, flip, brow, shakeX: rev ? -A.shakeX : A.shakeX };
  const o = { t, x: P.x + Ar.shakeX, y: P.y, s: P.s, flip, pose: P.pose, walk: P.walk, dim, eyes: A.eyes, mouth: A.mouth, brow, look: A.look * (rev ? -1 : 1), lookUp: A.lookUp, tilt: A.tilt,
    L: rev ? A.R : A.L, R: rev ? A.L : A.R, acc: A.acc, blink: A.blink };   // mirrored: the arms swap sides (vectors are in side units)
  if (kind === 'T' || kind === 'D') return TITAN(i, o);
  if (kind === 'K') return KRONOS(o);
  if (kind === 'C') return CYCLOPS(i, { ...o, lookY: A.lookY });
  return c3a_hh(t, n, P, Ar, dim);
}
// the crowd drawn back to front by where each stands now; returns their g by key
function c3a_crowd(t, rev = false) {
  const list = C3A_PEOPLE.map((p, n) => { const P = c3a_pos(t, n); return [rev ? 1950 - P.y : P.y, n]; }).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const g = {}; for (const [, n] of list) g[C3A_PEOPLE[n][0]] = c3a_person(t, n, rev);
  return g;
}

// the whole hall at time t (the wide, the close-up and the fear medium all draw this same world)
function c3a_place(t, o = {}) {
  const T = c3a_T(), G = c3a_gaia(t), out = { G };
  PLACES.deep(t, { gaia: G.face, gaiaA: 1, gaiaPush: 0.88, light: 0, glowSeam: G.seam, quake: G.quake, sides: 1, pool: C3A_POOL,
    back: () => { c3a_glare(G); c3a_beam(t); out.arm = c3a_arm(t); },
    cast: () => { if (!o.noCrowd) out.g = c3a_crowd(t); const [bx, by] = out.arm.blade; c3a_light(t, bx, by + 220, 620, 0.16); } });   // the close-up isolates her face (no edge of a son cut by the frame)
  return out;
}

// ---- the reverse angle (over her stone shoulder): the far wall of the hollow, the crowd facing her, her cheek, eye and arm near ----
function c3a_revPlace(t) {
  const T = c3a_T(), G = c3a_gaia(t), out = { G };
  PLACES.deep(t, { light: 0, glowSeam: 0.3, sides: 1, pool: { x: 1098, y: 908, rx: 62 },
    cast: () => { out.g = c3a_crowd(t, true); c3a_light(t, 900, 640, 640, 0.2); } });
  return out;
}
// her near cheek and eye (left), the stone arm and the sickle (screen space; k = how far the push has gone, it grows the near things)
function c3a_fg(t, G, k) {
  const T = c3a_T(), tt = twos(t), jab = c3a_bump(t, T.jab, 0.5), gl = c3a_glint(t), ST = shade(C3A_STONE, 0.62), STL = shade(C3A_STONE, 0.8);
  screen(); X.save(); X.translate(240, 820); X.scale(k, k); X.translate(-240, -820); X.lineJoin = 'round';
  const fx = 1135, fy = 330 + 16 * jab + Math.sin(tt * 1.7) * 3, s = 1.3 * (1 + 0.05 * jab);      // the fist held out over her sons ("pay": a push at them); seen from her side the blade curves right
  { const g = X.createRadialGradient(fx + 200, fy - 60, 20, fx + 200, fy - 60, 560); g.addColorStop(0, `rgba(205,218,235,${0.16 + 0.16 * gl})`); g.addColorStop(1, 'rgba(205,218,235,0)'); X.fillStyle = g; X.fillRect(fx - 400, fy - 700, 1300, 1300); }
  // her left stone arm (screen right from behind her: c2_metal's left root) comes past the camera high on the right, above her sons' heads, to the fist
  P([[2060, -160], [2060, 90], [fx + 30, fy + 70], [fx + 40, fy - 40]]); X.fillStyle = ST; X.fill(); X.lineWidth = 7; X.strokeStyle = C3A_STONE_D; X.stroke();
  X.strokeStyle = `rgba(200,215,230,${0.3 + 0.25 * gl})`; X.lineWidth = 6; P([[fx + 30, fy + 70], [2060, 90]], false); X.stroke();   // rim light from the blade below it
  X.strokeStyle = 'rgba(24,18,12,.65)'; X.lineWidth = 5; for (const f of [0.3, 0.52, 0.74]) { const cx = lerp(fx + 40, 2060, f), cy = lerp(fy + 15, -35, f); X.beginPath(); X.moveTo(cx + 30, cy - 34); X.lineTo(cx - 4, cy - 4); X.lineTo(cx + 18, cy + 36); X.stroke(); }   // cracks
  ell(fx + 6, fy + 18, 90, 76); X.fillStyle = STL; X.fill(); X.lineWidth = 7; X.strokeStyle = C3A_STONE_D; X.stroke();   // the fist from behind
  SICKLE(fx - 30, fy - 10, s, -0.12, { glint: gl });
  for (let f = 0; f < 4; f++) { rr(fx - 102 - f * 6, fy - 40 + f * 30, 108, 32, 16); X.fillStyle = shade(C3A_STONE, 0.9 - f * 0.03); X.fill(); X.lineWidth = 5; X.strokeStyle = C3A_STONE_D; X.stroke(); }   // knuckles round the grip
  // her face from behind her cheek: the profile edge (forehead, brow ridge, eye socket, the side of her nose, lips, chin, jaw) lit along
  // its rim in her own stone colour, the near cheek falling into shadow at the left; her eye sits inside the face, clear of the corner
  const mo = G.face.talk ? mouthOf(G.face.talk, t) : G.face.mouth === 'O' ? 0.6 : 0, dj = 16 * mo;   // she talks: the lips part, the chin drops
  const F = [[400, -160], [430, 40], [468, 150], [505, 206], [512, 236], [488, 262], [478, 300], [492, 336], [520, 380], [540, 418], [524, 438], [500, 446], [496, 462], [508, 486], [498, 503],
    [508, 522 + dj], [494, 550 + dj], [484, 590 + dj], [440, 640 + dj], [380, 690 + dj * 0.6], [300, 740], [200, 790], [-140, 830]];
  P([[-140, 800], [300, 790], [350, 880], [364, 1200], [-140, 1200]]); X.fillStyle = '#2a221c'; X.fill();   // the rock of the wall under her jaw
  X.strokeStyle = '#3e3228'; X.lineWidth = 6; for (let i = 0; i < 4; i++) { const x = 20 + i * 70 + rnd(i) * 30, y = 880 + rnd(i * 3) * 200; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 40, y + 30); X.lineTo(x + 20, y + 70); X.stroke(); }   // broken rock
  { const g = X.createLinearGradient(0, 0, 540, 0); g.addColorStop(0, '#221c16'); g.addColorStop(0.55, '#4a4034'); g.addColorStop(1, '#7c6c58'); X.fillStyle = g; P([[-140, -160], ...F]); X.fill(); }   // her stone face, lit from the blade side
  { const g = X.createRadialGradient(470, 400, 10, 470, 400, 150); g.addColorStop(0, 'rgba(150,130,104,.35)'); g.addColorStop(1, 'rgba(150,130,104,0)'); X.fillStyle = g; X.fillRect(320, 250, 300, 300); }   // the cheekbone catching light
  X.fillStyle = 'rgba(20,14,10,.4)'; ell(438, 270, 64, 22); X.fill();                                                    // shadow under the brow ridge
  const rim = F.slice(2, 19);
  X.strokeStyle = '#1a140e'; X.lineWidth = 12; P(F, false); X.stroke();                                                    // her outline against the cave
  X.strokeStyle = shade('#6a5a4a', 1.75); X.lineWidth = 6; P(rim, false); X.stroke();                                      // the lit rim in her face colour (brow, nose, lips, chin)
  X.strokeStyle = `rgba(215,225,240,${0.25 + 0.3 * gl})`; X.lineWidth = 3; P(rim, false); X.stroke();                      // the blade's pale light on it
  X.strokeStyle = '#241c14'; X.lineWidth = 9; X.beginPath(); X.moveTo(326, 240); X.quadraticCurveTo(410, 216 - 16 * (G.face.brow || 0), 488, 230); X.stroke();   // her brow
  X.strokeStyle = 'rgba(36,28,20,.7)'; X.lineWidth = 5; X.beginPath(); X.moveTo(482, 326); X.quadraticCurveTo(500, 370, 512, 404); X.stroke();   // the side of her nose
  X.strokeStyle = '#241c14'; X.lineWidth = 6; X.beginPath(); X.moveTo(510, 404); X.quadraticCurveTo(478, 420, 492, 444); X.stroke();   // the wing of her nostril
  X.strokeStyle = '#1a120c'; X.lineWidth = 7; P([[430, 334], [446, 380], [424, 428], [442, 480]], false); X.stroke();      // the crack down her cheek
  if (mo > 0.08) { P([[504, 492], [462, 503 + dj * 0.4], [504, 512 + dj]]); X.fillStyle = '#2a1810'; X.fill(); }         // her mouth open as she speaks
  X.strokeStyle = '#241c14'; X.lineWidth = 6; X.beginPath(); X.moveTo(500, 503 + dj * 0.5); X.quadraticCurveTo(478, 508, 456, 500); X.stroke();   // the corner of her mouth
  const ex = 432, ey = 298, open = G.face.eyes === 'closed' ? 0 : G.face.eyes === 'big' ? 1.25 : G.face.eyes === 'half' ? 0.55 : 1;
  if (open > 0) { X.save(); P([[470, ey + 2], [430, ey - 19 * open], [394, ey], [430, ey + 17 * open]]); X.fillStyle = '#e8e0c8'; X.fill(); X.clip();
    const px = ex + 4 + c3a_dartX(t) * 18; circ(px, ey + 1, 13); X.fillStyle = DARK; X.fill(); X.restore();
    X.strokeStyle = '#241c14'; X.lineWidth = 6; P([[470, ey + 2], [430, ey - 19 * open], [394, ey]], false); X.stroke(); }
  else { X.strokeStyle = '#241c14'; X.lineWidth = 6; X.beginPath(); X.moveTo(394, ey); X.quadraticCurveTo(432, ey + 12, 470, ey + 2); X.stroke(); }
  for (let i = 0; i < 16; i++) { const x = (rnd(i * 3) * 1500 + 420 + tt * 14 * (0.5 + rnd(i))) % 1500 + 420, y = (rnd(i * 7) * 900 + 60 + tt * 22 * (0.4 + rnd(i * 2))) % 960; circ(x, y, 3 + 3 * rnd(i * 5)); X.fillStyle = `rgba(220,214,200,${0.22 + 0.2 * rnd(i)})`; X.fill(); }   // dust drifting through the blade's light
  X.restore();
  return { mouth: [240 + (506 - 240) * k, 820 + (504 - 820) * k] };   // her lips on screen (the bubble's tail ends there)
}
// where her eye looks in the reverse view: -1 (left) .. 1 (right), son to son on "Who will help me"
function c3a_dartX(t) {
  const T = c3a_T(), L = [-0.15, 0.55, 0.95, -0.35];   // Oceanus, Hyperion, Brontes, Coeus (reverse: Oceanus and Coeus left of the gap)
  if (t < T.dart[0]) return 0.2; const k = T.dart.filter(d => t > d).length;
  return lerp(k > 1 ? L[k - 2] : 0.2, L[k - 1], ease((t - T.dart[k - 1]) / 0.08));
}
// Gaia's speech bubble on the bare rock, its tail at her stone mouth. bx, by = the box's top-left on screen; mx, my = her mouth on screen
function c3a_bubble(t, t0, tEnd, bx, by, mx, my, lines, size = 54) {
  screen(); const lh = Math.round(size * 1.32), w = Math.max(...lines.map(s => txtW(s, PL.hand, size))) + 128, h = lines.length * lh + 64;
  cueIn(t, t0, tEnd, bx + 40, by + h, () => {
    const tx = clamp(mx, bx + 60, bx + w - 60), ty = by + h - 6;
    P([[tx - 30, ty], [mx, my], [tx + 34, ty - 2]]); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 5; X.strokeStyle = PL.edge; X.stroke();
    rr(bx, by, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[tx - 26, ty - 2], [tx + 30, ty - 3]], false); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke();
    let k = 0; lines.forEach((s, j) => { TYPE = { t, t0: t0 + 0.17 + k / 28, cps: 28 }; txt(s, bx + w / 2, by + 32 + lh * (j + 0.72), PL.hand, size, PL.ink, 'center'); TYPE = null; k += s.length + 1; });
  });
}
const C3A_LINES = ['Who will help me', 'make him pay?'];

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c3a_f = (z, x, y) => [z, x / 1920, y / 1080];
const C3A_F = {
  wide0: c3a_f(1.0, 960, 548), wide1: c3a_f(1.015, 960, 556),      // the whole hall: her face, the arm, the children on the floor
  held0: c3a_f(1.06, 980, 592), held1: c3a_f(1.075, 978, 598),     // pushed in with the blade as it comes out at them
  speaks0: c3a_f(2.0, 1120, 400), speaks1: c3a_f(2.08, 1112, 404),   // her face on the left, bare rock on the right for the bubble
  ask0: c3a_f(1.2, 1100, 650), ask1: c3a_f(1.26, 1095, 646),        // reverse: the crowd beyond the blade (her cheek and arm near)
  fear0: c3a_f(1.4, 704, 690), fear1: c3a_f(1.44, 712, 690),       // medium: Cottus, the Cyclopes, Hyperion, Iapetus, Kronos
  sil0: c3a_f(1.0, 960, 548), sil1: c3a_f(1.05, 960, 596),        // the wide again, then a slow push on the blade (and Kronos)
};
const c3a_k = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c3_ask.ask_wide', (t, V) => {
  const T = c3a_T(), F = C3A_F;
  camPath(t, [c3a_k(V.t, F.wide0), c3a_k(T.held - 0.05, F.wide1), c3a_k(T.held + 0.6, F.held0), c3a_k(V.t1, F.held1)]);
  c3a_place(t);
});
VIEW('c3_ask.gaia_speaks', (t, V) => {
  const T = c3a_T(), F = C3A_F; camPath(t, [c3a_k(V.t, F.speaks0), c3a_k(V.t1, F.speaks1)]);
  c3a_place(t, { noCrowd: true });
  const [mx, my] = w2s(DEEP_FACE.x + 62, DEEP_FACE.y + 100);       // her mouth's right corner
  c3a_bubble(t, T.bub, T.bubEnd, 1250, 560, mx, my, C3A_LINES);
});
VIEW('c3_ask.gaia_ask', (t, V) => {
  const T = c3a_T(), F = C3A_F, [z] = camPath(t, [c3a_k(V.t, F.ask0), c3a_k(V.t1, F.ask1)]);
  const w = c3a_revPlace(t);
  const fg = c3a_fg(t, w.G, Math.pow(z / F.ask0[0], 1.6));
  c3a_bubble(t, T.bub, T.bubEnd, 680, 58, fg.mouth[0], fg.mouth[1], C3A_LINES, 44);   // the same bubble (already typed), smaller here, between her face and the blade; its tail ends at her lips
});
VIEW('c3_ask.fear', (t, V) => {                                    // + beat silence ("Not one of them"): the pull back to the wide, then a slow push on the blade
  const T = c3a_T(), F = C3A_F, calm = ease((t - T.b_sil) / 0.5), hh = handheld(t, 2.2 * (1 - calm), 5), [kx, ky] = shake(t - T.back, 6), [sx, sy] = shake(t - T.shove - 0.08, 5);
  camPath(t, [c3a_k(V.t, F.fear0), c3a_k(T.b_sil - 0.02, F.fear1), c3a_k(T.b_sil + 0.5, F.sil0), c3a_k(V.t1, F.sil1)], hh[0] + kx + sx, hh[1] + ky + sy);
  c3a_place(t);
});

SHOT('c3_ask', {
  plan(S) {
    const T = c3a_T();
    // her face dips in the wall: grit trickles
    sfx(T.rise0 + 0.02, 'robes-rustle', 1.0); sfx(T.rise0 + 0.3, 'robes-rustle', 0.8);            // the sons get up off the floor
    sfx(T.walk0 + 0.1, 'footsteps-tunnel', 0.42);                                                  // they gather, feet shuffling on stone
    for (const key of ['briareos', 'gyes']) { const n = C3A_N[key], p = c3a_pos(T.t1, n); sfx(p.ws + 0.15, 'giant-steps-soft', 0.55); }   // the giants' heavy steps
    { const p = c3a_pos(T.t1, C3A_N.kronos); for (let k = 0; k < 3; k++) sfx(p.ws + 0.2 + k * 0.3, 'footstep-stone', 0.32); }        // Kronos walks behind them
    sfx(T.sons + 0.5, 'robes-rustle', 0.7);                                                        // the daughters get up and step aside
    sfx(T.out, 'stone-whisper', 0.45); // the stone arm thrusts out of the wall
    sfx(T.glint, 'sword-draw', 0.32);                                                              // the blade's pale ring on "sickle"
    sfx(T.react + 0.02, 'gasp-male', 0.45);                                                        // Coeus gasps (his O face)
    // her voice in the rock: dust pours from the ceiling
    sfx(T.bub, 'pop-explainer', 0.28); typeTicks(C3A_LINES.join(' '), T.bub + 0.17, 28, 0.14);
    // "wrong": the veins flare
    sfx(T.dart[0] + 0.18, 'footstep-stone', 0.3);                                                   // Oceanus half-steps back from her eye
    sfx(T.dart[3] + 0.2, 'gulp-swallow', 0.7);                                                      // Coeus gulps
    sfx(T.jab, 'hilt-grip', 0.5); sfx(T.jab + 0.08, 'sword-swing', 0.12);                          // the fist pushes the blade at them
    for (let k = 0; k < 3; k++) sfx(T.back + 0.06 + k * 0.08, 'step-warrior', 0.5 - k * 0.08);    // heavy steps back
    sfx(T.shove + 0.08, 'vox-ugh', 0.55);                                                          // Iapetus, shoved (his O face)
    sfx(T.fold, 'sweep-small', 0.3); sfx(T.fold + 0.05, 'robes-rustle', 0.6);                      // Cottus folds every arm
    sfx(T.stepBack, 'footstep-stone', 0.4); sfx(T.bump, 'cloth-knot-tug', 0.25);                    // Iapetus steps back into Kronos
    sfx(T.drip, 'water-splash-small', 0.32);                                                       // one drip into the pool in the silence
    sfx(T.sigh, 'vox-sigh', 0.7);                                                                  // Gaia's long low sigh (her face, eyes closing)
    sfx(T.kr + 0.02, 'metal-tap-pin', 0.12);                                                       // the blade glints as Kronos lifts his eyes
  },
  amb: [{ name: 'suspense-ambience', gain: 0.12 }, { name: 'bed-cave-drips', gain: 0.9 }, { name: 'metal-glow-hum', gain: 0.06 }],
});
