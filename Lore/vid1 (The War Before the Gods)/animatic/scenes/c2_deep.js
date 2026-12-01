// c2_deep (deep), script v2.1: "Inside the earth, the Titans and their brothers lay packed in the dark. As Hesiod tells it, every
// child was down there, even Kronos. All that weight was Gaia's to carry. She groaned in pain, crushed from within by her own
// children. The pain made her cunning. She came up with a clever, cruel plan."
// Round 2 (27 Nov), answering the owner's Gate 1 notes (plain, missing details, more life and feeling, characters interact):
// a dark hollow inside the earth, rock buttresses and stalactites, roots, glowing veins that beat like a slow heart, dust threads,
// a black pool a root drips into; every child on its floor, packed: Cottus (left) with every arm folded tight round himself in open
// hands, the three Cyclopes huddled together (single eyes glowing, worried), the eleven Titans in the back row (Oceanus curled round
// Hyperion and Iapetus, Coeus and Crius knee to knee, Rhea's head on Theia's shoulder), Briareos and Gyes right, Kronos small at the
// front, awake. Views: deep_wide (the whole hollow; the Cyclopes' eyes open one by one, Oceanus draws his brothers in, the
// Cyclopes glance at each other) | packed (medium; all press tighter, Coeus's knee jabs Crius, who wakes and shoves it back with a
// grunt; HESIOD card; a pan right to Theia stroking Rhea's hair) | kronos_awake (close: he lifts his head and stares up, dust sifts
// onto his face, he never blinks; on "All that weight" the camera pulls back as the pile sinks under a creak; on "Gaia's to carry"
// the floor's veins beat twice and light his face) | groan (wide: her face pushes out of the wall, groaning, rock cracking round it;
// everyone wakes and looks up; they flinch on "pain", a crack runs down her cheek on "crushed"; on "her own children" Rhea lays a
// hand on the floor and gasps, Theia's hand on her back) | crush (big close-up: eyes squeezed shut, the strain fades and goes still,
// the brow sets into thought on "cunning"; + beat eyes_open: her eyes snap open, then narrow, hard, the veins flare on "plan").
// Played grave: no gag faces. Layout as the pilot c4_first: 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c2d_t = null;
function c2d_T() {
  if (c2d_t) return c2d_t;
  const sh = TL.shots.find(s => s.id === 'c2_deep'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, inside: w('Inside the earth'), titans: w('the Titans'), brothers: w('brothers'), packed: w('packed in the dark'),
    hes: w('Hesiod'), every: w('every child'), down: w('down there'), kr: w('even Kronos'), all: w('All that weight'), weight: w('weight'),
    gaias: w("Gaia's to carry"), carry: w('carry'), groan: w('She groaned'), crushed: w('crushed from within'), own: w('her own children'),
    cunning: w('The pain made her cunning'), came: w('came up with a clever') };
  T.dark = w('dark', T.packed); T.pain = w('pain', T.groan); T.painW = w('pain', T.cunning); T.cunW = w('cunning', T.cunning);
  T.clever = w('clever', T.came); T.cruel = w('cruel', T.clever); T.plan = w('plan', T.cruel);
  for (const n of ['packed', 'kronos_awake', 'groan', 'crush']) T['v_' + n] = view(n).t;
  T.b_open = view('crush').beats.find(b => b.v === 'eyes_open').t;
  // the wide: the Cyclopes' eyes open one by one; Oceanus draws his brothers in; the Cyclopes glance at each other
  T.eye = [T.inside + 0.3, T.inside + 0.62, T.inside + 0.94];         // Brontes, Steropes, Arges
  T.hug = T.titans + 0.06; T.glance = T.brothers + 0.06;
  // packed: all press tighter; Coeus's knee jabs Crius, who wakes and shoves it back; Theia strokes Rhea's hair
  T.press = T.packed + 0.05; T.jab = T.packed + 0.3; T.wake = T.jab + 0.1; T.shove = T.dark + 0.06; T.settle = T.shove + 1.0;
  T.card = T.hes + 0.04; T.cardEnd = T.v_kronos_awake - 0.3; T.pan0 = T.hes - 0.15; T.pan1 = T.every + 0.6; T.stroke = T.every + 0.05;
  // Kronos: lifts his head, dust sifts onto him; the pile sinks under the weight; the veins beat twice on "Gaia's to carry"
  T.lift = T.kr + 0.08; T.dust = T.kr + 0.18; T.sink = T.weight - 0.02; T.beat = [T.gaias + 0.04, T.gaias + 0.44]; T.set = T.carry + 0.04;
  // the groan: her face pushes out; everyone wakes; flinch on "pain"; the crack on "crushed"; Rhea's hand on the floor
  T.push = T.groan + 0.03; T.flinch = T.pain + 0.05; T.crack = T.crushed + 0.08; T.hand = T.own + 0.08;
  // the plan: the strain goes still; the brow sets on "cunning"; eyes snap open; narrow on "clever"; hard on "cruel"; veins flare on "plan"
  T.calc = T.cunW + 0.05; T.open = T.came + 0.1; T.narrow = T.clever + 0.06; T.hard = T.cruel + 0.05; T.flare = T.plan + 0.04;
  return (c2d_t = T);
}

// ---------- 2. the world ----------
// the earth's tremble: a low ache, a creak on "packed" and "weight", the big groan, the crack, smaller on "her own children"; still after "cunning"
function c2d_quake(t) {
  const T = c2d_T(); let q = 0.04;
  for (const [h, a, k] of [[T.press, 0.22, 2.6], [T.down + 0.05, 0.2, 2.4], [T.sink, 0.34, 1.8], [T.groan, 1, 0.75], [T.crack, 0.75, 1.5], [T.own + 0.05, 0.35, 2.2]])
    if (t > h) q = Math.max(q, a * Math.exp(-(t - h) * k) * clamp((t - h) / 0.08));
  return clamp(q) * (1 - ease((t - T.cunning) / 1.4));
}
function c2d_kick(t) { const T = c2d_T(); let sx = 0, sy = 0;
  for (const [h, A] of [[T.sink, 4], [T.groan, 14], [T.crack, 9], [T.own + 0.05, 4]]) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
// Gaia's heartbeat in the veins (a slow lub-dub) plus the two hard beats on "Gaia's to carry", the groan's flare and the plan's flare
function c2d_heart(t) {
  const T = c2d_T(), p = ((t - T.t0) % 1.7) / 1.7, g = (c, w) => Math.exp(-(((p - c) / w) ** 2));
  let v = 0.22 * (g(0.05, 0.05) + 0.6 * g(0.22, 0.05));
  for (const b of T.beat) if (t > b) v += 0.85 * Math.exp(-(t - b) * 5);
  if (t > T.groan) v += 0.5 * Math.exp(-(t - T.groan) * 2);
  if (t > T.flare) v += 0.9 * Math.exp(-(t - T.flare) * 1.6);
  if (t > T.hard) v += 0.3 * ease((t - T.hard) / 0.3);
  return v;
}
// Gaia's face: faint in the wall; pushes out on "She groaned"; strain; the crack; the strain stills; the eyes open hard
function c2d_gaia(t) {
  const T = c2d_T(), out = easeOut((t - T.push) / 0.45), still = ease((t - T.cunning) / 1.3);
  const push = out * (1 - 0.12 * still) + (t < T.cunning ? 0.04 * Math.sin(twos(t) * 2.6) * out : 0);
  let brow = t < T.groan ? -0.3 : lerp(-0.7, -1.15, ease((t - T.pain) / 0.3));
  if (t > T.cunning) brow = lerp(-1.15, -0.95, still);
  if (t > T.calc) brow = lerp(brow, -0.7, ease((t - T.calc) / 0.4));                                 // the pain sets into thought
  if (t > T.open) brow = lerp(-0.7, -0.85, ease((t - T.open) / 0.2));
  if (t > T.narrow) brow = lerp(-0.85, -1.05, ease((t - T.narrow) / 0.25));
  if (t > T.hard) brow = lerp(-1.05, -1.3, ease((t - T.hard) / 0.3));
  const eyes = t < T.open ? 'closed' : t < T.open + 0.14 ? 'big' : 'open';
  const glare = 0.3 * ease((t - T.open - 0.12) / 0.2) + 0.3 * ease((t - T.narrow) / 0.25) + 0.3 * ease((t - T.hard) / 0.3), crackGlow = t > T.flare ? 0.35 + 0.65 * Math.exp(-(t - T.flare) * 1.8) : 0;
  const mouth = t > T.groan + 0.03 && t < T.pain + 0.6 ? 'O' : t < T.calc ? 'frown' : 'flat';
  const lean = t > T.push ? 0.08 * easeOut((t - T.push) / 0.4) * (1 - ease((t - T.cunning) / 1.0)) : 0;
  const strain = t < T.groan ? 0.35 : t < T.cunning ? lerp(0.35, 1, out) : t < T.open ? lerp(1, 0.25, still) : 0;
  return { face: { eyes, mouth, brow, look: 0, up: 0, lean, crack: easeOut((t - T.crack) / 0.6) }, gaiaA: lerp(0.32, 1, out), push, strain, glare, crackGlow };
}
// strain drawn on her stone face (face space: centre 0,0; her eyes at x +-100, y -20): furrows over the brows, creases at the shut
// eyes' corners, the knot between the brows, lines down the cheeks
function c2d_faceMarks(t, st, a) {
  if (a * st.strain <= 0.02) return; const G = DEEP_GAIA, k = st.strain, tt = twos(t), tr = t < c2d_T().cunning ? Math.sin(tt * 31) * 1.2 * k : 0;
  X.save(); X.translate(G.x + tr, G.y); X.scale(G.s, G.s); X.globalAlpha = a * clamp(k * 1.2); X.strokeStyle = '#2a2018'; X.lineCap = 'round';
  X.lineWidth = 5; for (const [y, w] of [[-128, 70], [-150, 52]]) { X.beginPath(); X.moveTo(-w, y + 6); X.quadraticCurveTo(0, y - 8 * k, w, y + 6); X.stroke(); }   // furrows
  X.lineWidth = 5; for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * 16, -86); X.lineTo(s * 10, -50); X.stroke(); }            // the knot between the brows
  if (st.squeeze !== false) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a2 = (i - 1) * 0.42; X.lineWidth = 4;     // squeezed eye corners
    X.beginPath(); X.moveTo(s * 152, -18 + i * 8); X.lineTo(s * (152 + 30 * Math.cos(a2)), -18 + i * 8 + 26 * Math.sin(a2)); X.stroke(); }
  X.lineWidth = 4; for (const s of [-1, 1]) { X.beginPath(); X.moveTo(s * 70, 40); X.quadraticCurveTo(s * 92, 70, s * 84, 104); X.stroke(); }   // strain down the cheeks
  X.restore();
}

// her hard look: the upper lids come down slanting to the nose over the open eyes (a glare); the cheek crack glows like a vein on "plan"
const C2D_STONE = shade(mixHex('#6a5a4a', '#1a2a2a', 0.25), 1.06);
function c2d_glare(t, G) {
  const D = DEEP_GAIA; if (G.glare <= 0 && G.crackGlow <= 0) return;
  X.save(); X.translate(D.x, D.y); X.scale(D.s, D.s); X.lineJoin = 'round';
  if (G.glare > 0) for (const k of [-1, 1]) { const ex = k * 100, ey = -20, top = ey - 24, outer = ey - 22 + 10 * G.glare, inner = ey - 22 + 26 * G.glare;   // inner corner lowest
    P([[ex - 52 * k, top - 8], [ex + 52 * k, top - 8], [ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]]); X.fillStyle = C2D_STONE; X.fill();
    X.strokeStyle = '#2a2018'; X.lineWidth = 7; P([[ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]], false); X.stroke(); }
  if (G.crackGlow > 0) { const c = 1; X.shadowColor = `rgba(255,150,60,${G.crackGlow})`; X.shadowBlur = 18; X.strokeStyle = `rgba(255,170,80,${G.crackGlow})`; X.lineWidth = 4;
    X.beginPath(); X.moveTo(120, -10); X.lineTo(130, 40 * c); X.lineTo(110, 80 * c); X.lineTo(126, 130 * c); X.stroke(); X.shadowBlur = 0; }
  X.restore();
}

// the pile: everybody's world place (feet), scale, facing, lean (radians about the feet, + tips the top right)
const C2D_BY = 905, C2D_TS = 0.5;                                    // the Titans' back row: feet line and scale
const C2D_TI = { 3: { x: 712, flip: false, lean: 0.12 }, 0: { x: 778, flip: false, lean: 0 }, 4: { x: 844, flip: true, lean: -0.12 },
  1: { x: 930, flip: false, lean: 0.04 }, 2: { x: 1004, flip: true, lean: -0.04 }, 5: { x: 1094, flip: false, lean: 0.05 }, 10: { x: 1212, flip: true, lean: -0.45 },
  6: { x: 1292, flip: false, lean: 0.08 }, 7: { x: 1356, flip: true, lean: -0.06 }, 8: { x: 1420, flip: false, lean: 0.07 }, 9: { x: 1482, flip: true, lean: -0.1 } };
const C2D_ORDER = [3, 4, 0, 2, 1, 5, 10, 6, 7, 8, 9];                // drawing order (Oceanus over his brothers; Coeus's knee over Crius's)
const C2D_CY = [{ x: 470, y: 1018, s: 0.86, flip: false }, { x: 562, y: 968, s: 0.8, flip: false }, { x: 650, y: 1022, s: 0.86, flip: true }];   // Brontes, Steropes, Arges: huddled
const C2D_HH = [{ x: 300, y: 1008, s: 1.22, flip: false }, { x: 1545, y: 938, s: 1.06, flip: true }, { x: 1620, y: 1012, s: 1.22, flip: true }];   // Cottus, Briareos, Gyes
const C2D_HSKIN = ['#b09470', '#9a7060', '#8a948a'];                // cast.js HUNDRED tints (c2_hundred, 27 Nov)
const C2D_KR = { x: 1030, y: 1032, s: 0.6 };                        // Kronos crouched at the front of the pile, facing left: 0.9x a Titan at his depth (the floor scales ~1.27x from the back row's feet at 905 to 1032: Briareos 938 s1.06 / Gyes 1012 s1.22), so 1.2x the back row on screen
const C2D_POOL = { x: 822, y: 1046, rx: 92 };
// geometry helpers
const c2d_rot = (cx, cy, a, p) => { const dx = p[0] - cx, dy = p[1] - cy, c = Math.cos(a), s = Math.sin(a); return [cx + dx * c - dy * s, cy + dx * s + dy * c]; };
function c2d_tilted(x, y, a, fn) { X.save(); X.translate(x, y); X.rotate(a); X.translate(-x, -y); const g = fn(); X.restore(); return g; }
// the arm vector (god()'s [x, y] in arm lengths) that puts a crouching figure's hand at world (tx, ty)
function c2d_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 88 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// where a crouching figure's head centre is (for hands that reach it); tilt as god() (+ down toward the facing side)
function c2d_head(x, y, s, flip, tilt, lean) { const shY = y - 202 * s, hy = shY - 72 * s, tl = tilt * (flip ? -1 : 1);
  return c2d_rot(x, y, lean, c2d_rot(x, shY - 20 * s, tl, [x, hy])); }
// worry / frown brows (cast.js: with flip the sign of brow reverses)
const c2d_brow = (kind, a, flip) => (kind === 'frown' ? -a : a) * (flip ? -1 : 1);
const c2d_bump = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
// the whole pile sinks on "weight" and heaves once on "Gaia's to carry"
function c2d_dy(t) { const T = c2d_T(); return 4 * ease((t - T.sink) / 0.3) * (1 - ease((t - T.groan) / 0.6)) - 6 * c2d_bump(t, T.beat[0], 0.9) + DEEP_SHAKE.y * 0.6; }
// everybody wakes on the groan (staggered by place), flinches on "pain" and "crushed"
function c2d_wake(t, x) { const T = c2d_T(); return ease((t - T.groan - 0.18 - Math.abs(x - 960) * 0.00025) / 0.25); }
function c2d_flinch(t) { const T = c2d_T(); return Math.max(c2d_bump(t, T.flinch, 0.45), 1.3 * c2d_bump(t, T.crack, 0.5)); }

// one Titan of the back row at t
function c2d_titan(t, i) {
  const T = c2d_T(), P = C2D_TI[i], s = C2D_TS, y = C2D_BY + c2d_dy(t), wk = c2d_wake(t, P.x), fl = c2d_flinch(t), f = P.flip;
  const press = ease((t - T.press) / 0.3) * (1 - ease((t - T.groan) / 0.5));
  let x = P.x + (1000 - P.x) * 0.006 * press, lean = P.lean * (1 + 0.4 * press) * (1 - 0.6 * wk), tilt = lerp(0.3, -0.38, wk) + 0.12 * fl;
  let eyes = wk > 0.5 ? (t < T.groan + 0.7 ? 'big' : 'open') : 'closed', mouth = wk > 0.5 ? (t < T.groan + 0.65 ? 'O' : 'frown') : 'flat';
  let brow = wk > 0.5 ? c2d_brow('worry', 1, f) : c2d_brow('worry', 0.4, f), lookUp = wk, look = 0, L = 'cradle', R = 'cradle', blink = wk > 0.5 ? undefined : false;
  const sway = 0.03 * Math.sin(twos(t) * 0.9 + i * 1.7) * (1 - wk);                                    // tired: heads nod, bodies sway a little
  tilt += sway; lean += sway * 0.5;
  if (i === 0) {                                                                                      // Oceanus: arms round his two brothers, draws them in
    const hug = ease((t - T.hug) / 0.4), hl = C2D_TI[3], hr = C2D_TI[4];
    L = c2d_arm(x, y, s, -1, hl.x + 6 - 6 * hug, y - 104); R = c2d_arm(x, y, s, 1, hr.x - 6 + 6 * hug, y - 104);
    tilt = lerp(0.3 + 0.12 * hug, -0.2, wk) + 0.1 * fl;
    if (wk > 0) { L = [lerp(L[0], 0.5, wk), lerp(L[1], 0.1, wk)]; }
  }
  if (i === 6 && t > T.down + 0.1 && t < T.down + 1.1 && wk < 0.5) { eyes = 'open'; lookUp = 1; tilt = -0.15; brow = c2d_brow('worry', 1, f); blink = false; }   // grit trickles down: Tethys looks up at the rock
  if (i === 7 && t > T.down + 0.2) lean -= 0.06 * ease((t - T.down - 0.2) / 0.3) * (1 - wk);         // Themis huddles closer to her
  if (i === 3 || i === 4) lean += (i === 3 ? 1 : -1) * 0.06 * ease((t - T.hug) / 0.4) * (1 - wk);   // the brothers lean into him
  let knee = 0;
  if (i === 1) {                                                                                      // Coeus: his knee jabs Crius; pushed back; wakes grumpy
    knee = c2d_bump(t, T.jab, 0.4) - 0.6 * c2d_bump(t, T.shove + 0.05, 0.55);
    x += 10 * c2d_bump(t, T.jab, 0.4) - 7 * c2d_bump(t, T.shove + 0.05, 0.55); lean += 0.08 * c2d_bump(t, T.jab, 0.4) - 0.1 * c2d_bump(t, T.shove + 0.05, 0.55);
    if (t > T.shove && t < T.settle) { eyes = 'open'; mouth = 'frown'; brow = c2d_brow('frown', 1, f); blink = false; }
  }
  if (i === 2) {                                                                                      // Crius: jolted awake, frowns, shoves the knee away
    x += 5 * c2d_bump(t, T.jab + 0.05, 0.4); lean -= 0.1 * c2d_bump(t, T.jab + 0.05, 0.4);
    if (t > T.wake && t < T.settle + 0.2) { eyes = t < T.wake + 0.2 ? 'big' : 'open'; brow = c2d_brow('frown', 1.2, f); mouth = t > T.shove - 0.02 && t < T.shove + 0.3 ? 'O' : 'frown'; blink = false; tilt = 0.1; }
    const sh = ease((t - T.shove + 0.12) / 0.14) * (1 - ease((t - T.shove - 0.4) / 0.35));
    if (sh > 0) L = c2d_mix(poseOf('cradle'), c2d_arm(x, y, s, -1, C2D_TI[1].x + 46, y - 44), sh);
  }
  if (i === 5) {                                                                                      // Theia: her arm round Rhea, the hand on Rhea's far shoulder, patting; after the groan a hand to her own chest
    const st = ease((t - T.stroke) / 0.35), rh = c2d_rheaPose(t), sh = c2d_rot(rh.x, y, rh.lean, [rh.x + 26 * s, y - 202 * s + 4 * s]);
    const pat = Math.max(0, Math.sin(twos(t) * 6)) * 4 * st, tgt = [sh[0] + 4, sh[1] - pat];
    R = c2d_mix(c2d_arm(x, y, s, 1, ...c2d_rot(x, y, -lean, [sh[0] + 4, sh[1] + 2])), c2d_arm(x, y, s, 1, ...c2d_rot(x, y, -lean, tgt)), st);
    if (wk > 0) R = c2d_mix(R, poseOf('fist'), wk);
    if (wk > 0.5) look = 0.8;
  }
  if (i === 10) { const rh = c2d_rheaPose(t); x = rh.x; lean = rh.lean; tilt = rh.tilt; R = rh.R || R; L = rh.L || L;
    if (rh.mouth) mouth = rh.mouth; if (rh.brow != null) brow = rh.brow; }
  if (i === 10 && wk <= 0.5) mouth = 'flat';
  return { x, y, s, flip: f, lean, tilt, eyes, mouth, brow, lookUp, look, L, R, blink, dim: 0.3, knee };
}
const c2d_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// Rhea: her head on Theia's shoulder, nestling in; on the groan she lifts it and looks up; on "her own children" she lays her hand on the floor
function c2d_rheaPose(t) {
  const T = c2d_T(), P = C2D_TI[10], wk = c2d_wake(t, P.x), st = ease((t - T.stroke) / 0.4), hd = ease((t - T.hand) / 0.3), s = C2D_TS, y = C2D_BY;
  const lean = lerp(lerp(P.lean, P.lean - 0.05, st), 0.02, wk) + 0.1 * hd, tilt = lerp(0.55 + 0.1 * st, -0.22, wk) - 0.05 * hd;
  const out = { x: P.x, lean, tilt };
  if (hd > 0) { const tgt = c2d_rot(P.x, y, -lean, [P.x + 16, y + 2]); out.R = c2d_mix(poseOf('cradle'), c2d_arm(P.x, y, s, 1, ...tgt), hd); }
  if (t > T.hand - 0.02 && t < T.hand + 0.55) out.mouth = 'O'; else if (wk > 0.5) out.mouth = 'frown';
  if (wk > 0.5) out.brow = c2d_brow('worry', 1.2, true);
  return out;
}
// Coeus's knee under his robe, jutting toward Crius (it jabs him on "packed"); returns the cast's g from TITAN
function c2d_knee(t, i, st, o) {
  const dm = st.dim + (o.spot || 0) * 0.45, g = TITAN(i, { t, x: st.x, y: st.y, s: st.s, flip: st.flip, pose: 'crouch', eyes: st.eyes, mouth: st.mouth, brow: st.brow,
    lookUp: st.lookUp, look: st.look, tilt: st.tilt, L: st.L, R: st.R, blink: st.blink, dim: dm });
  if (i === 1) { const s = st.s, rc = mixHex(TITANS[1].robe, '#0b0b14', dm), kx = st.x + (76 + 30 * st.knee) * s, ky = st.y - 86 * s;
    rr(st.x + 20 * s, ky - 24 * s, kx - st.x - 20 * s, 48 * s, 22 * s); X.fillStyle = rc; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(rc, 0.55); X.stroke();
    ell(kx, ky, 28 * s, 26 * s); X.fill(); X.stroke(); g.knee = [kx, ky]; for (const h of g.hands) c2d_handDot(h[0], h[1], s, '#e0b48c', dm); }   // his hands round the knee
  return g;
}
function c2d_drawTitan(t, i, o) {
  const st = c2d_titan(t, i), g = c2d_tilted(st.x, st.y, st.lean, () => c2d_knee(t, i, st, o));
  g.handsW = g.hands.map(h => c2d_rot(st.x, st.y, st.lean, h)); g.headW = c2d_rot(st.x, st.y, st.lean, g.head); g.st = st;
  if (g.knee) g.kneeW = c2d_rot(st.x, st.y, st.lean, g.knee);
  return g;
}
// a hand drawn again on top (over someone else's hair or knee)
function c2d_handDot(x, y, s, skin, dim) { const sk = mixHex(skin, '#0b0b14', dim); circ(x, y, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
// Rhea's hand going down to the rock floor in front of her (the sleeve carried on from the cast's clamped arm), the palm laid flat
function c2d_rheaFloor(t, g, o) {
  const T = c2d_T(), hd = ease((t - T.hand) / 0.3); if (hd <= 0) return;
  const s = C2D_TS, dm = 0.3 + (o.spot || 0) * 0.45, [hx, hy] = g.handsW[1], fy = C2D_BY + 14 + c2d_dy(t), px = g.st.x + 22, py = lerp(hy, fy, hd);
  const sl = shade(mixHex('#9c3b32', '#0b0b14', dm), 0.9); line(hx, hy, lerp(hx, px, hd), py - 6 * s, 26 * s, sl);
  const lt = ease((t - T.hand - 0.2) / 0.3) * (0.7 + 0.3 * Math.sin(twos(t) * 5));
  c2d_warm(t, px + 6, py, 70, 0.35 * lt);                                                          // the rock warms under her palm
  c2d_palm(lerp(hx, px, hd), py, s * 1.35, dm);
}
// Rhea's palm laid flat on the rock floor
function c2d_palm(x, y, s, dim) { const sk = mixHex('#e0b48c', '#0b0b14', dim); ell(x, y - 4 * s, 22 * s, 9 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
  for (let k = 0; k < 4; k++) { ell(x + 14 * s + k * 1 * s, y - 10 * s + k * 5 * s, 10 * s, 3.4 * s, 0.15); X.fill(); X.stroke(); } }

// the Cyclopes, huddled: awake, single eyes glowing; worried; they glance at each other, Steropes's hand on Arges's shoulder; up at her on the groan
function c2d_eyeU(t, i) { const T = c2d_T(); return clamp((t - T.eye[i]) / 0.12); }
function c2d_glow(t, x, y, s, a) {
  if (a <= 0) return; const tt = twos(t), p = 0.85 + 0.15 * Math.sin(tt * 3 + x);
  const g = X.createRadialGradient(x, y, 2, x, y, 58 * s); g.addColorStop(0, `rgba(255,200,110,${0.55 * a * p})`); g.addColorStop(0.45, `rgba(255,150,60,${0.2 * a * p})`); g.addColorStop(1, 'rgba(255,140,50,0)');
  X.fillStyle = g; circ(x, y, 58 * s); X.fill();
}
function c2d_cyc(t, i, o) {
  const T = c2d_T(), P = C2D_CY[i], s = P.s, y = P.y + c2d_dy(t), wk = c2d_wake(t, P.x), fl = c2d_flinch(t), f = P.flip ? -1 : 1, tt = twos(t);
  const u = c2d_eyeU(t, i), gl = ease((t - T.glance - i * 0.12) / 0.25) * (1 - ease((t - T.glance - 1.6) / 0.4));
  let look = [0.6, 0.9, -0.6][i] * gl, lookY = lerp(0.35, -0.75, wk), tilt = lerp(0.12, -0.18, wk) + 0.1 * fl, lean = (P.flip ? -1 : 1) * 0.06 + 0.02 * Math.sin(tt * 1.1 + i);
  let L = 'cradle', R = 'cradle';
  if (i === 1) { const hn = ease((t - T.glance - 0.25) / 0.35); if (hn > 0) R = c2d_mix(poseOf('cradle'), c2d_arm(P.x, y, s, 1, C2D_CY[2].x - 34, C2D_CY[2].y - 196), hn); }   // a hand on Arges's shoulder
  if (i === 2 && fl > 0.2) { L = 'block'; }                                                           // Arges throws a forearm over his eye on the crack
  const g = c2d_tilted(P.x, y, lean, () => {
    const g = CYCLOPS(i, { t, x: P.x, y, s, flip: P.flip, pose: 'crouch', eyes: u > 0.5 ? 'open' : 'closed', blink: false, look, lookY, tilt, L, R,
      brow: c2d_brow('worry', 1, P.flip), mouth: wk > 0.5 && t < T.groan + 0.7 ? 'O' : 'frown', dim: 0.2 + (o.spot || 0) * 0.45 });
    g.eye = [g.head[0] + f * 8 * s, g.head[1] - 4 * s]; return g; });
  g.eyeW = c2d_rot(P.x, y, lean, g.eye);
  return g;
}

// the Hundred-Handers: grim, arms wrapped round himself in three thick bands ending in open hands, a crowd of faces; heads up on the groan
function c2d_handCopy(x, y, a, s, col, u, k) {                       // the open hand of c2_hundred.js (c2hh_handAt): palm, four spread fingers, thumb out
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
function c2d_handAt(x, y, a, s, col, u, k) { (typeof c2hh_handAt === 'function' ? c2hh_handAt : c2d_handCopy)(x, y, a, s, col, u, k); }
// his arms wrapped round himself in two thick bands: a self-hug (upper pair: elbows low in front, forearms crossed on the chest,
// open hands gripping the opposite shoulders) and a knee hug (lower pair, from under the first: elbows out at his sides, forearms
// crossed over the shins, open hands at the far knees). Each arm an outlined limb in his own tint with the c2hh open hand.
// All colours hex (shade() needs hex). sq 0..1 pulls them tighter; wk 0..1 (awake) the hug loosens a little as he looks up
const c2d_dk = (c, u) => mixHex(c, '#000000', u), c2d_lt = (c, u) => mixHex(c, '#ffffff', u);
function c2d_limb(sx, sy, ex, ey, hx, hy, s, col, ol, k, fa) {
  X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 38 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();      // one outline round the whole arm
  X.strokeStyle = col; X.lineWidth = 31 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke();
  X.lineWidth = 27 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke(); circ(ex, ey, 16 * s); X.fillStyle = col; X.fill();
  const nx = -(hy - ey), ny = hx - ex, nn = Math.hypot(nx, ny) || 1, o = 7 * s * (ny / nn < 0 ? 1 : -1);   // a light line along the upper edge of the forearm
  X.strokeStyle = c2d_lt(col, 0.16); X.lineWidth = 4.5 * s; X.beginPath(); X.moveTo(lerp(ex, hx, 0.2) + nx / nn * o, lerp(ey, hy, 0.2) + ny / nn * o); X.lineTo(lerp(ex, hx, 0.72) + nx / nn * o, lerp(ey, hy, 0.72) + ny / nn * o); X.stroke();
  c2d_handAt(hx, hy, fa, s * 1.3, c2d_lt(col, 0.06), 0.45, k);
}
function c2d_wrap(t, x, shY, s, sk, sq, wk, i) {
  const tt = twos(t), ol = c2d_dk(sk, 0.58), b = k => Math.sin(tt * 1.6 + k + i) * 1.5 * s;
  for (const k of [-1, 1]) {                                                                           // the knee hug (drawn first: the upper arms sit behind the self-hug's elbows)
    const sx = x + k * 62 * s, sy = shY + 52 * s, ex = x + k * (104 - 6 * sq) * s, ey = shY + 122 * s + b(k), hx = x - k * (60 - 5 * sq) * s, hy = shY + 166 * s + b(k);
    c2d_limb(sx, sy, ex, ey, hx, hy, s, c2d_dk(sk, 0.04), ol, k, Math.atan2(hy - ey, hx - ex) + k * 0.55);
  }
  for (const k of [-1, 1]) {                                                                           // the self-hug
    const sx = x + k * 56 * s, sy = shY + 14 * s, ex = x + k * (26 - 4 * sq + 6 * wk) * s, ey = shY + (104 - 4 * sq) * s + b(k + 2), hx = x - k * (52 - 4 * sq) * s, hy = shY + (8 + 6 * wk) * s + b(k + 2);
    c2d_limb(sx, sy, ex, ey, hx, hy, s, c2d_lt(sk, 0.05), ol, k, -Math.PI / 2 - k * 0.5);              // fingers up over the shoulder
  }
}
// his crowd of heads round the main one (as cast.js / c2_hundred place them): each a face with the hair cap, eyes, brows, a mouth;
// tired and half-shut before the groan; at the glance some look aside; awake: all look up, worried
function c2d_crowd(t, i, x, headX, headY, shY, s, sk, hair, tilt, wk, gl, sq) {
  const tt = twos(t), R = 58 * s, heads = [];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2);
    heads.push([headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), headY + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s, R * 0.62, h, k]); }
  heads.sort((a, b) => a[1] - b[1]);
  X.save(); X.translate(x, shY - 20 * s); X.rotate(tilt); X.translate(-x, -(shY - 20 * s));
  for (const [hx, hy, r, h, k] of heads) {
    const hs = c2d_lt(sk, 0.03 * ((h % 3) - 1) + 0.02), side = k * (0.3 + 0.5 * rnd(h * 7 + i));
    const lx = lerp(lerp(side * 0.5, side, gl), side * 0.3, wk), ly = lerp(0.35 - 0.2 * gl, -1, wk);          // down and tired / aside / up
    const ox = lx * 7 * s, oy = ly * (ly < 0 ? 6 : 4) * s;
    circ(hx, hy, r); X.fillStyle = hs; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = c2d_dk(sk, 0.5); X.stroke();
    X.save(); circ(hx, hy, r); X.clip(); X.fillStyle = hair; X.fillRect(hx - r, hy - r, 2 * r, r * 0.62 + oy * 0.4); X.restore();   // the cap of hair
    const shut = wk < 0.5 && (sq > 0.4 || rnd(h * 3 + i) < 0.4) || blinkAt(t, 300 + i * 13 + h * 7);
    for (const k2 of [-1, 1]) { const ex = hx + ox + k2 * 10 * s, ey = hy + 3 * s + oy;
      if (shut) line(ex - 4.5 * s, ey + 1 * s, ex + 4.5 * s, ey + 1 * s, 3 * s, DARK);
      else if (wk < 0.5) { ell(ex, ey + 1 * s, 3.8 * s, 2.8 * s); X.fillStyle = DARK; X.fill(); line(ex - 5 * s, ey - 1.5 * s, ex + 5 * s, ey - 1.5 * s, 2.6 * s, c2d_dk(sk, 0.45)); }   // heavy lids
      else { ell(ex, ey, 3.8 * s, 5 * s); X.fillStyle = DARK; X.fill(); }
      const bw = wk > 0.5 ? 0.9 : 0.3;                                                                 // brows: knotted, raised at the inside when awake (worried)
      const ix = ex - k2 * 5.5 * s, ox2 = ex + k2 * 5.5 * s; line(ix, ey - 9 * s - bw * 3 * s, ox2, ey - 9 * s + bw * 1 * s, 2.8 * s, c2d_dk(hair, 0.2)); }
    const my = hy + 17 * s + oy * 0.6;
    if (wk > 0.5 && h % 3 === 0) { ell(hx + ox, my, 4 * s, 4.5 * s); X.fillStyle = '#3a1a18'; X.fill(); }  // a few mouths open (a low murmur of fear)
    else { X.beginPath(); X.moveTo(hx + ox - 6 * s, my + 2 * s); X.quadraticCurveTo(hx + ox, my - 3 * s, hx + ox + 6 * s, my + 2 * s); X.lineWidth = 3 * s; X.strokeStyle = DARK; X.stroke(); }   // a frown
  }
  X.restore();
}
function c2d_hh(t, i, o) {
  const T = c2d_T(), P = C2D_HH[i], s = P.s, y = P.y + c2d_dy(t), wk = c2d_wake(t, P.x), fl = c2d_flinch(t), f = P.flip;
  const dim = 0.25 + (o.spot || 0) * 0.45, sk = mixHex(C2D_HSKIN[i], '#0b0b14', dim), hair = mixHex('#4a4038', '#0b0b14', dim);
  const sq = ease((t - T.press) / 0.35) * (1 - ease((t - T.groan) / 0.6)) + 0.6 * fl;
  const gl = ease((t - T.glance - 0.1) / 0.3) * (1 - ease((t - T.glance - 1.8) / 0.5));
  const lean = (f ? -1 : 1) * 0.04 + 0.015 * Math.sin(twos(t) * 0.8 + i);
  const tilt = lerp(0.16, -0.22, wk) + 0.1 * fl, look = 0.7 * gl;
  const g = c2d_tilted(P.x, y, lean, () => {
    const br = Math.sin(twos(t) * 2.4 + 70 + i) * 3 * s, shY = y - 202 * s + br * 0.5, headX = P.x + look * 6 * s, headY = shY - 72 * s + br;   // as god() places them
    c2d_crowd(t, i, P.x, headX, headY, shY, s, sk, hair, tilt * (f ? -1 : 1), wk, gl, sq);
    const g = HUNDRED(i, { t, x: P.x, y, s, flip: f, pose: 'crouch', arms: 0, heads: 0, eyes: wk > 0.5 ? 'open' : 'half', mouth: 'frown', brow: c2d_brow(wk > 0.5 ? 'worry' : 'frown', wk > 0.5 ? 0.7 : 1, f),
      look, lookUp: 0.9 * wk, tilt, L: [0, 0.55], R: [0, 0.55], dim });
    c2d_wrap(t, P.x, shY, s, sk, sq, wk, i);
    return g; });
  return g;
}

// Kronos: head down on his knees, awake; lifts it on "even Kronos" and stares up; never blinks; colder on "weight" and "carry"
function c2d_kronos(t, o) {
  const T = c2d_T(), { x, s } = C2D_KR, y = C2D_KR.y + c2d_dy(t), lift = ease((t - T.lift) / 0.6), cold = ease((t - T.sink) / 0.3), set = ease((t - T.set) / 0.25);
  const tilt = lerp(0.42, -0.32, lift), lean = lerp(-0.1, 0.03, lift) + 0.01 * Math.sin(twos(t) * 0.7);
  const g = c2d_tilted(x, y, lean, () => { const g = KRONOS({ t, x, y, s, flip: true, pose: 'crouch', eyes: 'half', blink: false, mouth: set > 0.5 ? 'frown' : 'flat',
    brow: c2d_brow('frown', 0.4 + 0.6 * cold + 0.3 * set, true), look: -0.2, lookUp: lerp(0.2, 1, lift), tilt, L: 'cradle', R: 'cradle', dim: 0.06 });
    if (o.kEyes) c2d_kEyes(t, x, y, s, tilt, lift, cold); return g; });
  g.headW = c2d_rot(x, y, lean, g.head);
  return g;
}
// his eyes redrawn for the close-up: narrow, unblinking, the pupils pressed to the top (staring up at the rock), drawn in his head's frame
function c2d_kEyes(t, x, y, s, tilt, lift, cold) {
  const f = -1, br = Math.sin(twos(t) * 2.4 + 11) * 3 * s, shY = y - 202 * s + br * 0.5, hx = x - 0.2 * 6 * s, hy = shY - 72 * s + br, sk = mixHex('#c9a27e', '#0b0b14', 0.06);
  X.save(); X.translate(x, shY - 20 * s); X.rotate(tilt * f); X.translate(-x, -(shY - 20 * s));
  for (const k of [-1, 1]) { const ex = hx + f * 10 * s + k * 20 * s + f * 3 * s, ey = hy + 2 * s, up = lerp(0.3, 1, lift);
    ell(ex, ey, 9.5 * s, 9 * s); X.fillStyle = sk; X.fill();                                        // cover the cast's eye
    ell(ex, ey, 8 * s, 6.2 * s); X.fillStyle = '#ece4d4'; X.fill();                                  // wide open, staring
    circ(ex + f * 1.2 * s, ey - 2.8 * s * up, 3.4 * s); X.fillStyle = DARK; X.fill(); circ(ex + f * 0.2 * s, ey - 2.8 * s * up - 1.2 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill();   // the pupil pressed to the top
    line(ex - 8.5 * s, ey - 6 * s, ex + 8.5 * s, ey - 6 * s - k * f * cold * 1.2 * s, 2.6 * s, DARK); }   // a hard upper lid line (colder on "weight")
  X.restore();
}
// dust sifting onto his head from far above (a thread of grains; they bounce off his brow and hair)
function c2d_dustOn(t, hx, hy, R, a) {
  if (a <= 0) return; const T = c2d_T(), tt = twos(t), heavy = 1 + 2 * ease((t - T.sink) / 0.3) * (1 - ease((t - T.sink - 1.4) / 0.6));
  { const g = X.createLinearGradient(0, hy - R - 340, 0, hy - R); g.addColorStop(0, 'rgba(200,176,140,0)'); g.addColorStop(1, `rgba(200,176,140,${0.1 * a * Math.min(heavy, 1.6)})`);   // the faint thread
    X.fillStyle = g; X.fillRect(hx - R * 0.45, hy - R - 340, R * 0.5, 340); }
  for (let i = 0; i < Math.round(22 * heavy); i++) { const ph = (t * (0.9 + 0.4 * rnd(i)) + rnd(i * 3.3)) % 1, x0 = hx - R * 0.2 + (rnd(i * 5.1) - 0.5) * R * 0.7, top = hy - R - 340;
    let x = x0 + Math.sin(tt * 3 + i) * 1.5, y = top + ph * (340 + R * 0.1);
    if (ph > 0.88) { const b = (ph - 0.88) / 0.12; x += (rnd(i * 9) - 0.5) * 30 * b; y -= Math.sin(b * Math.PI) * 10; }
    circ(x, y, 0.7 + 0.8 * rnd(i * 2)); X.fillStyle = `rgba(210,186,150,${a * 0.9})`; X.fill(); }
  for (let i = 0; i < Math.round(9 * heavy); i++) {                                                   // grains that miss his hair and fall past his face, in front, to his shoulders
    const ph = (t * (0.55 + 0.3 * rnd(i * 1.7)) + rnd(i * 4.9)) % 1, x = hx + (rnd(i * 6.3) - 0.45) * R * 1.5 + Math.sin(tt * 2.6 + i) * 1.2, y = hy - R * 1.6 + ph * R * 3.4;
    circ(x, y, 0.6 + 0.6 * rnd(i * 8)); X.fillStyle = `rgba(214,190,154,${a * 0.85 * Math.sin(Math.PI * ph)})`; X.fill(); }
  for (let i = 0; i < 7; i++) { circ(hx - R * 0.6 + rnd(i * 4.4) * R * 1.0, hy - R * 0.92 + rnd(i * 2.7) * 6, 0.9); X.fillStyle = `rgba(190,165,130,${a * 0.8 * clamp((t - T.dust) / 1.2)})`; X.fill(); }   // grit settled in his hair
}
// glowing veins in the floor between them (her heartbeat); warm light on Kronos's face on the two hard beats
function c2d_floorVeins(t, a) {
  X.lineWidth = 4; X.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const x = 120 + i * 270 + rnd(i * 3.1) * 90, y = 950 + rnd(i * 2.3) * 110;
    X.strokeStyle = `rgba(255,150,60,${clamp(0.18 + 0.55 * a)})`; X.beginPath(); X.moveTo(x, y);
    for (let k = 1; k < 5; k++) X.lineTo(x + k * 44, y + Math.sin(i * 1.7 + k * 2.1) * 14); X.stroke(); }
}
function c2d_warm(t, x, y, r, a) { if (a <= 0.02) return; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(255,160,80,${a})`); g.addColorStop(1, 'rgba(255,160,80,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// the place with the whole pile at t (every view draws this same world). o.spot 0..1 darkens all but Kronos (his close-up)
function c2d_place(t, o = {}) {
  const T = c2d_T(), G = c2d_gaia(t), heart = c2d_heart(t), out = {}, q = c2d_quake(t);
  PLACES.deep(t, { gaia: G.face, gaiaA: G.gaiaA, gaiaPush: G.push, quake: q, glowSeam: heart, sides: 1, pool: C2D_POOL, skitter: clamp((q - 0.25) * 1.6),
    back: () => {
      c2d_faceMarks(t, { strain: G.strain, squeeze: t < T.open }, G.gaiaA); c2d_glare(t, G);
      c2d_floorVeins(t, heart);
    },
    cast: () => {
      out.H = []; out.H[1] = c2d_hh(t, 1, o);                                                          // Briareos, behind on the right
      out.T = {}; for (const i of C2D_ORDER) { out.T[i] = c2d_drawTitan(t, i, o); if (i === 10) c2d_rheaFloor(t, out.T[10], o); }
      const cr = out.T[2], ce = out.T[1], th = out.T[5], rh = out.T[10];
      if (t > T.shove - 0.12 && t < T.shove + 0.7) c2d_handDot(cr.handsW[0][0], cr.handsW[0][1], C2D_TS, '#e0b48c', 0.3);   // Crius's hand on Coeus's knee
      if (c2d_wake(t, 1094) < 0.5) c2d_handDot(th.handsW[1][0], th.handsW[1][1], C2D_TS, '#e0b48c', 0.3 + (o.spot || 0) * 0.45);   // Theia's hand on Rhea's far shoulder
      out.C = []; for (const i of [1, 0, 2]) out.C[i] = c2d_cyc(t, i, o);
      out.H[0] = c2d_hh(t, 0, o); out.H[2] = c2d_hh(t, 2, o);
      if (o.spot) { const ks = C2D_KR.s / 0.47, [kx, ky] = [C2D_KR.x - 6, C2D_KR.y - 135 * ks], g = X.createRadialGradient(kx, ky, 30 * ks, kx, ky, 200 * ks); g.addColorStop(0, 'rgba(8,5,4,0)'); g.addColorStop(1, `rgba(8,5,4,${0.8 * o.spot})`);
        X.fillStyle = g; X.fillRect(-2000, -1200, 6000, 3400); }
      for (const i of [0, 1, 2]) { const e = out.C[i]; if (e) c2d_glow(t, e.eyeW[0], e.eyeW[1], C2D_CY[i].s, c2d_eyeU(t, i)); }   // the eyes glow even in the dark
      out.K = c2d_kronos(t, o);
      const [hx, hy] = out.K.headW;
      c2d_dustOn(t, hx, hy, out.K.R, o.dustK ? 0.45 + 0.55 * clamp((t - T.dust) / 0.3) : 0);                 // already sifting as the close-up opens; more on "even Kronos"
      c2d_warm(t, hx, hy + 40 * C2D_KR.s / 0.47, 120 * C2D_KR.s / 0.47, 0.3 * clamp(heart - 0.3));                                        // her heartbeat lights his face from below
    } });
  out.G = G;
  return out;
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c2d_f = (z, x, y) => [z, x / 1920, y / 1080];
const c2d_k = (t, f) => [t, ...f];
const C2D_F = {
  deep_wide: [c2d_f(1.02, 960, 590), c2d_f(1.12, 960, 640)],       // the whole hollow; a slow push down onto the pile
  packed_l: c2d_f(1.72, 620, 750), packed_l2: c2d_f(1.74, 650, 752), packed_r: c2d_f(1.78, 1060, 756), packed_r2: c2d_f(1.8, 1075, 756),   // medium, panning right along the pile
  kr_close: c2d_f(5.2, 1032, 878), kr_close2: c2d_f(5.45, 1032, 874), kr_back: c2d_f(2.05, 1010, 832), kr_back2: c2d_f(2.12, 1010, 836),   // Kronos's head and shoulders (half the frame); the pull back on "All that weight"
  groan: [c2d_f(1.1, 960, 605), c2d_f(1.2, 960, 590)],             // the back wall and her face over the waking pile (push in)
  crush: [c2d_f(2.9, 1040, 382), c2d_f(3.05, 1046, 386)],          // her stone cheek, the shut eyes and the crack
  eyes_open: [c2d_f(2.25, 960, 352), c2d_f(2.32, 960, 350)],       // her whole face as the eyes open
};

// ---------- 4. views ----------
VIEW('deep_wide', (t, V) => {
  const hh = handheld(t, 1.2, 7), [kx, ky] = c2d_kick(t); viewCam(t, V, C2D_F, hh[0] + kx, hh[1] + ky);
  c2d_place(t);
});
VIEW('packed', (t, V) => {
  const T = c2d_T(), F = C2D_F, [kx, ky] = c2d_kick(t);
  camPath(t, [c2d_k(V.t, F.packed_l), c2d_k(T.pan0, F.packed_l2), c2d_k(T.pan1, F.packed_r), c2d_k(V.t1, F.packed_r2)], kx, ky);
  c2d_place(t);
  placeCue(t, T.card, T.cardEnd, 'HESIOD, THEOGONY', 'EVERY CHILD BELOW');
});
VIEW('kronos_awake', (t, V) => {
  const T = c2d_T(), F = C2D_F, hh = handheld(t, 1.4, 3), [kx, ky] = c2d_kick(t);
  camPath(t, [c2d_k(V.t, F.kr_close), c2d_k(T.all - 0.02, F.kr_close2), c2d_k(T.all + 0.85, F.kr_back), c2d_k(V.t1, F.kr_back2)], hh[0] + kx, hh[1] + ky);
  c2d_place(t, { spot: lerp(1, 0.35, ease((t - T.all) / 0.8)), dustK: 1, kEyes: 1 });
});
VIEW('groan', (t, V) => {
  const hh = handheld(t, 1.6, 5), [kx, ky] = c2d_kick(t); viewCam(t, V, C2D_F, hh[0] + kx, hh[1] + ky);
  c2d_place(t);
});
VIEW('crush', (t, V) => {                                          // + beat eyes_open ("came up with a clever")
  const [kx, ky] = c2d_kick(t); viewCam(t, V, C2D_F, kx, ky, 0.55);
  c2d_place(t);
});

SHOT('c2_deep', {
  plan(S) {
    const T = c2d_T();
    T.eye.forEach((e, i) => sfx(e + 0.02, 'pop-bubble', 0.12 + 0.02 * i));                          // three single eyes open in the dark
    sfx(T.hug, 'robes-rustle', 0.9);                                                                 // Oceanus draws his brothers in
    sfx(T.press, 'stone-holds', 0.6);                                                                // packed: the stone creaks as they press tighter
    sfx(T.jab, 'robes-rustle', 0.8);                                                                 // the knee jab
    sfx(T.shove, 'vox-hmph', 0.35);                                                                  // Crius grunts as he shoves it back (his face, mouth open)
    sfx(T.card + 0.02, 'pop-explainer', 0.28); typeTicks('EVERY CHILD BELOW', T.card + 0.32, 28, 0.2);
    // dust trickles onto Kronos's face
    sfx(T.sink, 'stone-holds', 0.75); // the weight: the pile sinks, the rock creaks, dust pours
    sfx(T.beat[0], 'heartbeat-ambience', 0.45);                                                      // her veins beat twice under them (heard once: the file is a double beat)
    sfx(T.groan + 0.02, 'earth-groan', 1.0); // her deep earthen groan; dust pours
    sfx(T.crack, 'rock-crack', 0.75);                                                                // the crack runs down her cheek
    sfx(T.hand, 'gasp-female-surprised', 0.45);                                                      // Rhea's soft gasp (her face, O mouth)
    // the strain goes still
    sfx(T.open, 'heartbeat-ambience', 0.75);                                                         // her eyes snap open: one low heartbeat
       // suspense-bass under "clever, cruel plan"
  },
  amb: (() => { const sh = TL.shots.find(s => s.id === 'c2_deep'), stop = wordAt('The pain made her cunning', 1, sh.t0);
    return [{ name: 'suspense-ambience', gain: 0.16, t0: sh.t0, t1: stop }, { name: 'bed-cave-drips', gain: 0.9 }]; })(),
});
