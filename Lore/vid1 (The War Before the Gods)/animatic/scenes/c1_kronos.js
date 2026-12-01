// c1_kronos (earth_night), script v2.1: "The last was Kronos, the youngest Titan. He was a crooked schemer, and the most terrible of
// all Gaia's children. He hated his father, and soon he would have a reason to act on it."
// Round 2 (27 Nov), rebuilt on v2.1 after the owner's Gate 1 notes (fill the frame, faces and bodies that feel, characters who
// interact, sounds on what is seen). Staging: the same night and the same row as c1_titans (eleven newborn Titans on the ridge, the
// empty place at the right end). Row order and slots are c1_titans' (C1K_ROW below); c1_titans ends with all eleven facing LEFT
// (to their mother): the crack turns the daughters back RIGHT to look (Rhea first), the sons keep facing left. Iapetus (k 10) is the brother beside the empty place, so he is "the nearest of them" who leans away (the nearest daughter, Rhea,
// stands six places off).
// Views: kronos_first (medium on the row's end: on "The last" the turf behind Iapetus cracks open, the brothers jump; two hands grip
// the lip, a smaller slate-robed Titan hauls himself out, steps onto his place on "Kronos" and shakes the dust off over Iapetus's
// back; tag KRONOS) | kronos_eyes (close two-shot pushing in on his eyes: he straightens on "the youngest Titan" while Iapetus turns
// round, hand on hip, and looks down at him, suspicious; on "crooked schemer" his narrow eyes slide along the row and a thin half
// smile comes; Iapetus pulls his chin back) | kronos_look (low-angle close-up of Kronos alone against the night sky, drawn in screen space: the smile goes; on "the most
// terrible" cold starlight falls on him from above (a pale-blue wash on his skin, a thin rim on his hair's edge and one shoulder, soft shade under the brows, a cold glint in each eye); Iapetus at the left edge, a step behind, leans away with a hand half raised; Kronos blinks slowly; Iapetus's
// eyes drop; a shooting star) | hate (over his shoulder, low and wide: his dark back and hanging hands in the foreground, Ouranos's huge face of stars
// frowning down at him, Gaia in her hill on the left, the daughters on the ridge; on "hated" his head tips back and Gaia's smile
// falls, on "hated his father" his fists close, a growl, far thunder, the row glances up; on "soon" the sky's eyes narrow; on "act on
// it" the fists squeeze again).
// Layout copied from the pilot c4_first: 1 word times read once, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c1k_t = null;
function c1k_T() {
  if (c1k_t) return c1k_t;
  const sh = TL.shots.find(s => s.id === 'c1_kronos'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, the: w('The last was'), last: w('last'), kronos: w('Kronos'), youngest: w('youngest'), titan: w('Titan'),
    he: w('He was a'), crooked: w('crooked'), schemer: w('schemer'), and: w('and the most'), most: w('the most terrible'), terrible: w('terrible'),
    ofall: w('of all'), gaias: w("Gaia's"), children: w('children'), hated: w('He hated'), hatedw: w('hated'), father: w('father'),
    soon: w('soon'), reason: w('reason'), act: w('act on it') };
  for (const n of ['kronos_first', 'kronos_eyes', 'kronos_look', 'hate']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  // kronos_first: the crack, the jump, the climb, the step, the dust
  T.crack = T.the + 0.04;                                         // the turf splits on "The last"
  T.startle = T.crack + 0.05;                                     // the brothers jump (Iapetus "!")
  T.hands = T.crack + 0.13;                                       // two hands grip the lip (with the top of his head)
  T.rise0 = T.hands; T.rise1 = T.kronos - 0.04;                   // he hauls himself up
  T.step0 = T.kronos + 0.0; T.step1 = T.step0 + 0.34;             // one heavy step forward onto his place, on "Kronos"
  T.shake0 = T.step1 + 0.04; T.shake1 = T.shake0 + 0.42;          // he shakes the dust off
  T.dustHit = T.shake0 + 0.12;                                    // the dust blows over Iapetus's back: he hunches
  T.lookDown = T.shake1;                                          // then eyes on the ground
  T.tagK = T.kronos + 0.04; T.tagKEnd = Math.max(T.tagK + 1.55, T.youngest + 0.45);
  // kronos_eyes
  T.straighten = T.youngest; T.turn = T.youngest + 0.06;          // he straightens; Iapetus turns round to look down at him
  T.gust1 = T.he - 0.2;                                           // a gust through the grass
  T.side = T.crooked + 0.04; T.smirk = T.schemer + 0.02;          // the sideways glance, the thin half smile
  T.suspect = T.side + 0.3;                                       // Iapetus pulls his chin back, frowns harder
  // kronos_look
  T.unsmile = T.v_kronos_look + 0.12; T.cold = T.most;            // the smile goes; the cold starlight falls on him
  T.lean = T.most + 0.1;                                          // Iapetus leans away
  T.front = T.terrible + 0.05;                                    // his eyes come back to the front, cold
  T.blink = T.gaias + 0.05; T.dart = T.gaias + 0.25;              // a slow blink; Iapetus's eyes drop
  T.star = T.children - 0.25;                                     // a shooting star behind them
  // hate
  T.headBack = T.hatedw; T.gaiaFall = T.hatedw + 0.04;            // his head tips back; Gaia's smile falls
  T.growl = T.hatedw + 0.14;                                      // a low growl in his throat (shoulders hunch)
  T.fist = T.hatedw + 0.3; T.creak = T.fist + 0.12;               // the fists close
  T.thunder = T.father + 0.06; T.squeeze = T.father + 0.1;        // far thunder; the knuckles whiten
  T.glance = T.thunder + 0.15;                                    // the row glances up at the sky
  T.narrow = T.soon + 0.05;                                       // the sky's eyes narrow
  T.gust2 = T.reason - 0.25;                                      // a cold gust over the hill
  T.squeeze2 = T.act + 0.05;                                      // the fists squeeze again
  return (c1k_t = T);
}

// ---------- 2. the world ----------
// the row exactly as c1_titans left it (read from its constants when that file is loaded, the same numbers otherwise).
// c2_cyclopes and c2_hundred read C1K_ROW, C1K_X0, C1K_DX, C1K_S (keep these names and their meaning).
const C1K_ROW = typeof C1T_ROW !== 'undefined' ? C1T_ROW : [[9, false], [8, false], [7, false], [6, false], [5, false], [10, false], [0, true], [1, true], [2, true], [3, true], [4, true], [11, true]];
const C1K_X0 = typeof C1T_X0 !== 'undefined' ? C1T_X0 : 935, C1K_DX = typeof C1T_DX !== 'undefined' ? C1T_DX : 71, C1K_S = typeof C1T_S !== 'undefined' ? C1T_S : 0.46;
const C1K_ME = 11, C1K_IAP = 10, C1K_HYP = 9, C1K_CRI = 8, C1K_KS = C1K_S * 0.9;   // Kronos fills the last place, 0.9x his brothers
const C1K_HOLE = 40;                                              // the hole opens this far behind (right of) his place; he steps forward out of it
const C1K_SKIN = '#c9a27e', C1K_ROBE = '#4a5060', C1K_HAIR = '#16141a';
const c1k_x = k => C1K_X0 + k * C1K_DX;
const c1k_gy = k => RIDGE_Y(c1k_x(k)) + 6;                       // feet on the ridge (layer 0.6)
const c1k_fx = xr => (xr - 384) / 0.6, c1k_fy = yr => (yr - 129.6) / 0.76;   // world focus that centres a ridge-layer point
const c1k_r = (z, xr, yr) => [z, c1k_fx(xr) / 1920, c1k_fy(yr) / 1080];
function c1k_cam(fn) { const mx = CAM.MX; CAM.MX = 640; const r = fn(); CAM.MX = mx; return r; }   // the row's right end needs the wider margin (as c1_titans; the place is drawn far past it)
const c1k_rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const c1k_bump = (d, len) => d <= 0 || d >= len ? 0 : Math.sin(d / len * Math.PI);
const c1k_mix = (a, b, u) => { a = poseOf(a); b = poseOf(b); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
// the arm vector (arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c1k_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// the wind: a light breeze always, two gusts (one in kronos_eyes, one in hate)
function c1k_gust(t) { const T = c1k_T(); return 0.25 + 0.75 * (c1k_bump(t - T.gust1, 1.3) + c1k_bump(t - T.gust2, 1.4)); }

// Kronos at t (null before his hands appear): where he is, how far sunk in the hole, arms and face
function c1k_k(t) {
  const T = c1k_T(), s = C1K_KS, x0 = c1k_x(C1K_ME), gy = c1k_gy(C1K_ME), tt = twos(t);
  if (t < T.hands - 0.04) return null;
  const u = ease((t - T.rise0) / (T.rise1 - T.rise0)), sink = lerp(425 * s, 0, u);
  const stepU = ease((t - T.step0) / (T.step1 - T.step0)), x = x0 + C1K_HOLE * (1 - stepU);
  const o = { x, y: gy + sink, sink, inHole: t < T.step1 - 0.06, walk: t > T.step0 && t < T.step1 ? 2.6 : 0, jit: 0, L: 'rest', R: 'rest',
    tilt: 0.1, look: 0, lookUp: -0.5, eyes: 'half', brow: 0.6, mouth: 'flat', eyeShift: 0, smirk: 0, shine: 0.25 };
  // hauling up: both hands on the lip, let go once the arms can no longer reach it
  const lipY = gy - 9 * s, grip = 1 - ease((u - 0.55) / 0.25), hold = 1;
  const lipL = c1k_arm(x, o.y, s, -1, x - 54 * s, lipY), lipR = c1k_arm(x, o.y, s, 1, x + 54 * s, lipY);
  o.L = c1k_mix('rest', c1k_mix([0.1, -0.9], lipL, hold), grip); o.R = c1k_mix('rest', c1k_mix([0.1, -0.9], lipR, hold), grip);
  if (t > T.step1) { const d = t - T.step1; o.y -= -4 * s * Math.exp(-10 * d) * Math.sin(16 * d); }   // the weight lands on the step
  // shaking the dust off: the body jitters, the arms flick out
  const sh = c1k_bump(t - T.shake0, T.shake1 - T.shake0);
  if (sh > 0) { o.jit = Math.sin(tt * 2 * Math.PI * 6) * 3.2 * s * sh; o.L = c1k_mix(o.L, [0.34, 0.74], sh); o.R = c1k_mix(o.R, [0.3, 0.78], sh * (0.6 + 0.4 * Math.sin(tt * 30))); o.tilt = 0.1 + 0.06 * Math.sin(tt * 37) * sh; }
  // then eyes on the ground (@look: the ground), then he straightens on "the youngest Titan"
  const dn = ease((t - T.lookDown) / 0.35), up = ease((t - T.straighten) / 0.35);
  o.tilt = lerp(lerp(o.tilt, 0.16, dn), -0.03, up); o.lookUp = lerp(lerp(-0.5, -0.75, dn), 0, up);
  o.brow = lerp(0.6, 0.3, dn);
  // the sideways glance and the thin half smile on "crooked schemer"; cold from "and the most terrible"
  const side = ease((t - T.side) / 0.45), front = ease((t - T.front) / 0.5);
  o.eyeShift = side * (1 - 0.7 * front);
  o.brow = lerp(o.brow, 0.7, side); o.brow = lerp(o.brow, 1.05, ease((t - T.cold) / 0.4));
  o.smirk = ease((t - T.smirk) / 0.3) * (1 - ease((t - T.unsmile) / 0.25));
  o.blink = t > T.blink && t < T.blink + 0.34;
  return o;
}
// Iapetus (k 10) at t: startled by the crack, hunched under the dust, turns round to look down at him, suspicious, then leans away
function c1k_iap(t) {
  const T = c1k_T(), s = C1K_S;
  const o = { flip: true, jump: 0, lean: 0, look: 0.6, tilt: 0, lookUp: 0, eyes: 'open', brow: 0, mouth: 'flat', acc: undefined, L: 'rest', R: 'rest' };
  const d = t - T.startle;
  if (d > 0 && d < 0.75) { o.jump = 14 * s * c1k_bump(d, 0.32); o.eyes = 'big'; o.mouth = d < 0.5 ? 'O' : 'flat'; o.acc = d < 0.62 ? '!' : undefined; o.R = c1k_mix('rest', [0.3, 0.45], c1k_bump(d, 0.7)); }
  const dh = c1k_bump(t - T.dustHit, 0.6);
  if (dh > 0) { o.tilt = 0.14 * dh; o.eyes = dh > 0.3 ? 'closed' : o.eyes; o.mouth = 'frown'; o.L = c1k_mix('rest', [0.2, 0.62], dh); }
  if (t >= T.turn) {
    const u = ease((t - T.turn) / 0.3), hip = ease((t - T.turn - 0.1) / 0.4), sus = ease((t - T.suspect) / 0.3);
    o.flip = false; o.look = 0; o.eyes = 'half'; o.mouth = sus > 0.5 ? 'frown' : 'flat';
    o.tilt = lerp(0.24 * u, 0.09, sus); o.brow = lerp(-0.8 * u, -1.15, sus); o.L = c1k_mix('rest', C1K_IAP_HIP(), hip);
    if (t > T.suspect + 0.05 && t < T.suspect + 0.17) o.eyes = 'closed';   // a hard blink at the glance
    if (t > T.lean) {                                                  // he leans away, a hand half raised between them
      const l = ease((t - T.lean) / 0.4), back = ease((t - T.v_hate - 0.2) / 1.2);
      o.lean = -0.13 * l * (1 - 0.6 * back); o.eyes = t < T.lean + 0.65 ? 'big' : 'open'; o.brow = lerp(o.brow, 0.75, l); o.mouth = 'frown';
      o.L = c1k_mix(C1K_IAP_HIP(), 'rest', l); o.R = c1k_mix('rest', C1K_IAP_GUARD(), l * (1 - back)); o.tilt = lerp(o.tilt, -0.04, l);
      if (t > T.dart) { const dd = ease((t - T.dart) / 0.25); o.lookUp = -0.75 * dd * (1 - back); o.tilt = lerp(o.tilt, 0.06, dd * (1 - back)); }
    }
  }
  return o;
}
// his far hand on his hip; his near hand half raised before his own chest (a guard, never touching Kronos)
const C1K_IAP_HIP = () => { const x = c1k_x(C1K_IAP), y = c1k_gy(C1K_IAP), s = C1K_S; return c1k_arm(x, y, s, -1, x - 58 * s, y - 168 * s); };
const C1K_IAP_GUARD = () => { const x = c1k_x(C1K_IAP), y = c1k_gy(C1K_IAP), s = C1K_S; return c1k_arm(x, y, s, 1, x + 62 * s, y - 262 * s); };
// the other brothers and the daughters: settled newborns (the daughters turn right to the crack); Hyperion and Crius jump at the crack, Hyperion edges away on "the most
// terrible"; everyone glances up at the sky on the thunder
function c1k_other(t, k) {
  const T = c1k_T(), [i, flip] = C1K_ROW[k], seed = i;
  const o = { flip, jump: 0, lean: 0, look: (rnd(seed) - 0.5) * 0.6 + 0.6, tilt: 0, lookUp: 0, eyes: 'open', brow: 0, mouth: 'flat', L: 'rest', R: 'rest' };
  // the daughters and Rhea ended c1_titans turned LEFT to their mother; the crack turns them back RIGHT to see (Rhea, nearest, first),
  // so they face him when c2_cyclopes opens (it turns them left again)
  if (k <= 5) { const d = t - T.crack - 0.3 - 0.08 * (5 - k); o.flip = d < 0; if (d > 0 && d < 0.8) { o.eyes = 'big'; o.mouth = 'O'; } }
  if (k === C1K_HYP || k === C1K_CRI) { const d = t - T.startle - (k === C1K_HYP ? 0.06 : 0.11);
    if (d > 0 && d < 0.6) { o.jump = (k === C1K_HYP ? 9 : 6) * C1K_S * c1k_bump(d, 0.3); o.eyes = 'big'; o.mouth = d < 0.4 ? 'O' : 'flat'; } }
  if (k === C1K_HYP && t > T.lean + 0.15) { const l = ease((t - T.lean - 0.15) / 0.4) * (1 - ease((t - T.v_hate - 0.2) / 1.2)); if (t < T.lean + 0.9) o.eyes = 'big'; o.brow = -0.7 * l; o.mouth = 'frown'; o.tilt = 0.06 * l; }
  const g = c1k_bump(t - T.glance - 0.03 * Math.abs(k - 5), 1.3);
  if (g > 0) { o.lookUp = 0.75 * Math.min(1, g * 1.6); o.tilt = -0.08 * g; if (g > 0.4) o.eyes = 'big'; }
  return o;
}
// one Titan in the row (inside the ridge layer), leaning about the feet
function c1k_one(t, k, o) {
  const [i] = C1K_ROW[k], x = c1k_x(k), gy = c1k_gy(k);
  X.save(); X.translate(x, gy); X.rotate(o.lean || 0); X.translate(-x, -gy);
  const g = TITAN(i, { t, x, y: gy - (o.jump || 0), s: C1K_S, flip: o.flip, L: o.L, R: o.R, look: o.look, tilt: o.tilt, lookUp: o.lookUp, eyes: o.eyes, brow: o.brow,
    mouth: o.mouth, acc: o.acc, dim: 0.12, shine: 0.68 });
  c1k_flap(t, x, gy - (o.jump || 0), C1K_S, mixHex(i === 10 ? '#9c3b32' : TITANS[i].robe, '#0b0b14', 0.12), i);
  if (i === 0) c1k_water(t, g, gy);
  X.restore();
  return g;
}
// the wind tugging at a robe's hem: a flap of cloth trailing left at the hem's back corner (on twos)
function c1k_flap(t, x, y, s, col, seed) {
  const tt = twos(t), gu = c1k_gust(t), hem = y - 22 * s, hx = x - 66 * s * 1.45 + 2 * s;
  const a = (5 + 9 * gu) * s * (0.75 + 0.25 * Math.sin(tt * 9 + seed)), b = (3 + 3 * gu) * s * Math.sin(tt * 13 + seed * 2);
  P([[hx + 8 * s, hem - 36 * s], [hx - a, hem - 16 * s + b], [hx - a * 0.6, hem - 2 * s], [hx + 2 * s, hem]]); X.fillStyle = col; X.fill();
}
// Oceanus: water running off his long white beard and dripping to the turf (as c1_titans draws it)
function c1k_water(t, g, foot) {
  const s = C1K_S, [hx, hy] = g.head, bot = hy + g.R * 2.4, tt = twos(t);
  X.save(); X.strokeStyle = 'rgba(150,200,240,.75)'; X.lineWidth = 3; X.lineCap = 'round';
  for (let j = 0; j < 3; j++) { const x = hx + (j - 1) * g.R * 0.45, ph = (tt * 1.5 + j * 0.37) % 1; X.beginPath(); X.moveTo(x, hy + g.R * 0.7); X.lineTo(x + Math.sin(tt * 3 + j) * 2, hy + g.R * (0.9 + 1.4 * ph)); X.stroke(); }
  X.restore();
  for (let j = 0; j < 5; j++) { const ph = (t * 1.3 + j * 0.21 + rnd(j) * 0.3) % 1, x = hx + (rnd(j * 3.1) - 0.5) * g.R * 1.2, y = bot + (foot - 2 - bot) * ph * ph;
    ell(x, y, 3.2, 5.5); X.fillStyle = `rgba(160,210,245,${0.9 - 0.4 * ph})`; X.fill(); }
}

// the place where he comes up: a glimmer before; then the crack, a dark hole behind his place, a dim cold light from inside
function c1k_crackU(t) { return ease((t - c1k_T().crack) / 0.22); }
function c1k_crack(t) {
  const T = c1k_T(), x = c1k_x(C1K_ME) + C1K_HOLE, sy = RIDGE_Y(x) + 2, o = c1k_crackU(t), tt = twos(t);
  if (o <= 0) {                                                       // the empty place still glimmers (as c1_titans leaves it)
    const p = 0.5 + 0.5 * Math.sin(t * 2.2), g = X.createRadialGradient(x - C1K_HOLE, sy, 2, x - C1K_HOLE, sy, 60); g.addColorStop(0, `rgba(255,236,190,${0.3 + 0.16 * p})`); g.addColorStop(1, 'rgba(255,236,190,0)');
    X.fillStyle = g; ell(x - C1K_HOLE, sy, 60, 16); X.fill(); return;
  }
  // the cold light from inside while he climbs (the newborn shine, dim on him)
  const lit = 1 - ease((t - T.step1) / 0.8);
  if (lit > 0) { const h = 170 * o, g = X.createLinearGradient(0, sy - h, 0, sy); g.addColorStop(0, 'rgba(180,196,232,0)'); g.addColorStop(1, `rgba(180,196,232,${0.12 * lit})`); X.fillStyle = g;
    for (const w of [40, 28, 16]) { X.beginPath(); X.ellipse(x, sy - h * 0.5, w, h * 0.5, 0, 0, Math.PI * 2); X.fill(); }   // soft-edged: three nested columns
    const r = X.createRadialGradient(x, sy, 2, x, sy, 74); r.addColorStop(0, `rgba(190,205,240,${0.45 * lit})`); r.addColorStop(1, 'rgba(190,205,240,0)'); X.fillStyle = r; ell(x, sy, 74, 20); X.fill(); }
  // cracks running out through the turf
  X.strokeStyle = '#06070a'; X.lineWidth = 3; X.lineCap = 'round';
  for (let j = 0; j < 6; j++) { const dir = j % 2 ? 1 : -1, len = (34 + 46 * rnd(j * 3.7)) * o; let px = x + dir * 30 * o, py = sy + 2 + (rnd(j) - 0.5) * 6;
    X.beginPath(); X.moveTo(px, py); for (let q = 1; q <= 4; q++) { px += dir * len / 4; py += (rnd(j * 7 + q) - 0.5) * 8 + 1; X.lineTo(px, py); } X.stroke(); }
  // the hole
  ell(x, sy + 4, 46 * o, 10 * o); X.fillStyle = '#05060a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#1a1612'; X.stroke();
  if (lit > 0) { ell(x, sy + 5, 30 * o, 5 * o); X.fillStyle = `rgba(150,170,215,${0.35 * lit})`; X.fill(); }
}
// the torn lip of turf in front of the hole (over his body while he climbs; behind his feet once he has stepped out)
function c1k_lip(t) {
  const T = c1k_T(), x = c1k_x(C1K_ME) + C1K_HOLE, sy = RIDGE_Y(x) + 2, o = c1k_crackU(t); if (o <= 0) return;
  const w = 46 * o, h = 10 * o, dc = '#211a14', tc = '#18261e';
  X.fillStyle = dc; X.beginPath(); for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12; X.lineTo(x - Math.cos(a) * w * 1.04, sy + 4 + Math.sin(a) * h * 0.55 - 1 + (k % 2) * 3); }
  for (let k = 12; k >= 0; k--) { const a = Math.PI * k / 12; X.lineTo(x - Math.cos(a) * w * 1.18, sy + 4 + Math.sin(a) * (h + 9)); } X.fill();
  X.fillStyle = tc; for (let k = 0; k < 4; k++) { const a = Math.PI * (k + 0.5) / 4, cx = x - Math.cos(a) * w * 1.04, cy = sy + 4 + Math.sin(a) * h * 0.6 + 3; P([[cx - 11, cy], [cx - 4, cy - 6 - 3 * rnd(k)], [cx + 9, cy - 3], [cx + 11, cy + 3], [cx - 9, cy + 4]]); X.fill(); }
  const d = t - T.crack;                                               // clods fly out as it splits
  if (d > 0 && d < 0.5) { const u = d / 0.5; for (let k = 0; k < 9; k++) { const a = -Math.PI * (0.1 + 0.8 * rnd(k * 2.1)), sp = 70 + 80 * rnd(k * 3), r = 2 + 2.2 * rnd(k), cx = x + Math.cos(a) * sp * u, cy = sy + Math.sin(a) * sp * u * 1.1 + 260 * u * u, rot = u * 9 + k;
    P([0, 1, 2, 3, 4].map(q => { const b = rot + q * 1.26, rq = r * (0.7 + 0.5 * rnd(k * 5 + q)); return [cx + Math.cos(b) * rq, cy + Math.sin(b) * rq]; })); X.fillStyle = k % 3 ? dc : tc; X.fill(); } }   // clods: small tumbling chunks
}
// dust: a burst when the turf splits, puffs while he climbs, a cloud shaken off his robe (blown left over Iapetus by the breeze),
// and a thin drift of motes rising from the hole for the rest of the scene
function c1k_dust(t) {
  const T = c1k_T(), hx = c1k_x(C1K_ME) + C1K_HOLE, sy = RIDGE_Y(hx) + 2, kx = c1k_x(C1K_ME), ky = c1k_gy(C1K_ME), s = C1K_KS, tt = twos(t);
  const puff = (x, y, r, a) => { if (a <= 0.01) return; const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(132,128,126,${a})`); g.addColorStop(0.6, `rgba(132,128,126,${a * 0.6})`); g.addColorStop(1, 'rgba(132,128,126,0)'); X.fillStyle = g; circ(x, y, r); X.fill(); };
  const d = t - T.crack;
  if (d > 0 && d < 1.3) for (let j = 0; j < 7; j++) { const u = d / 1.3, dir = (rnd(j * 4.3) - 0.5) * 2; puff(hx + dir * (20 + 60 * u), sy - 6 - u * (30 + 40 * rnd(j)), 10 + 22 * u, 0.42 * (1 - u)); }
  if (t > T.rise0 && t < T.step1 + 0.4) for (let j = 0; j < 6; j++) { const ph = (tt * 1.1 + j / 6) % 1; puff(hx + (rnd(j * 5.1) - 0.5) * 70 + ph * 10, sy - ph * 70, 6 + 12 * ph, 0.3 * (1 - ph)); }
  const ds = t - T.shake0;                                             // shaken off his robe, drifting left on the breeze
  if (ds > 0 && ds < 1.6) for (let j = 0; j < 10; j++) { const u = ds / 1.6, side = j % 2 ? 1 : -1, oy = -(60 + 220 * rnd(j * 3.3)) * s;
    puff(kx + side * (30 * s + 50 * s * u) - u * u * 90, ky + oy - u * 22, (9 + 16 * u) * s / 0.414, 0.38 * (1 - u)); }
}
// a thin drift of dust motes rising from the hole for the rest of the scene (behind the people)
function c1k_motes(t) {
  const T = c1k_T(), hx = c1k_x(C1K_ME) + C1K_HOLE, sy = RIDGE_Y(hx) + 2, tt = twos(t); if (t < T.step1) return;
  for (let j = 0; j < 7; j++) { const ph = (tt * 0.32 + j / 7) % 1; circ(hx + (rnd(j * 9.7) - 0.5) * 60 - ph * 40, sy - 4 - ph * 160, 1.3 + 1.2 * ph); X.fillStyle = `rgba(150,146,142,${0.5 * Math.sin(ph * Math.PI)})`; X.fill(); }
}
// the ridge's own life near the row's end: grass tufts bending in the wind (layer 0.6) and fireflies drifting over the ridge
function c1k_tufts(t) {
  const tt = twos(t), gu = c1k_gust(t); X.strokeStyle = '#22322c'; X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < 90; i++) { const x = 1240 + i * 10 + rnd(i * 2.1) * 6, y = RIDGE_Y(x) + 3, h = 9 + 9 * rnd(i * 4.4), lean = (-3 - 9 * gu) * (0.7 + 0.3 * Math.sin(tt * 3 + i * 0.7));
    X.moveTo(x, y); X.quadraticCurveTo(x + lean * 0.3, y - h * 0.6, x + lean, y - h); }
  X.stroke();
}
function c1k_flies(t) {
  const tt = twos(t);
  for (let i = 0; i < 9; i++) { const x = 1380 + rnd(i * 3.7) * 700 + Math.sin(tt * 0.6 + i * 2) * 26, y = 560 + rnd(i * 5.9) * 170 + Math.sin(tt * 0.9 + i) * 14;
    const a = 0.25 + 0.65 * Math.abs(Math.sin(tt * 1.7 + i * 1.3)), g = X.createRadialGradient(x, y, 0, x, y, 7); g.addColorStop(0, `rgba(225,255,160,${a})`); g.addColorStop(1, 'rgba(225,255,160,0)');
    X.fillStyle = g; circ(x, y, 7); X.fill(); }
}
// a fine star field in screen space for the close-ups (the place's stars blow up at close zoom): turning slowly round a pole above,
// only above the far sea's horizon, so it never sits on the land
function c1k_stars(t, yMax, shoot) {
  const T = c1k_T(), tt = twos(t); X.save(); screen(); X.beginPath(); X.rect(-10, -10, W + 20, yMax + 10); X.clip();
  const turn = 0.012 * (t - T.t0);
  for (let i = 0; i < 170; i++) { const r = 620 + rnd(i * 1.7) * 1000, a0 = Math.PI / 2 + (rnd(i * 2.9) - 0.5) * 2.2 + turn, x = 960 + Math.cos(a0) * r, y = -620 + Math.sin(a0) * r;
    if (y < -10 || y > yMax) continue; circ(x, y, 1.1 + 1.6 * rnd(i * 5)); X.fillStyle = `rgba(255,250,232,${0.3 + 0.6 * Math.abs(Math.sin(tt * (0.6 + rnd(i)) + i))})`; X.fill(); }
  if (shoot) { const d = t - T.star; if (d > 0 && d < 0.75) { const u = easeOut(d / 0.75), x0 = 1250, y0 = 60, x = x0 + 520 * u, y = y0 + 150 * u, a = 0.9 * (1 - d / 0.75);
    const g = X.createLinearGradient(x - 170, y - 49, x, y); g.addColorStop(0, 'rgba(255,250,230,0)'); g.addColorStop(1, `rgba(255,250,230,${a})`); X.strokeStyle = g; X.lineWidth = 3; X.lineCap = 'round';
    X.beginPath(); X.moveTo(x - 170, y - 49); X.lineTo(x, y); X.stroke(); } }
  X.restore();
}

// Kronos drawn on the ridge; o.close: his own narrow eyes and the half smile; o.cold 0..1: cold starlight from above
function c1k_kDraw(t, k, o = {}) {
  const s = C1K_KS, gy = c1k_gy(C1K_ME);
  if (o.cold > 0) { const hy = k.y - 362 * s, g = X.createRadialGradient(k.x, hy - 30 * s, 10 * s, k.x, hy - 30 * s, 200 * s);   // a cold halo above and behind his head
    g.addColorStop(0, `rgba(160,185,250,${0.32 * o.cold})`); g.addColorStop(1, 'rgba(160,185,250,0)'); X.fillStyle = g; circ(k.x, hy - 30 * s, 200 * s); X.fill(); }
  X.save(); if (k.sink > 0.5) { X.beginPath(); X.rect(k.x - 220, -3000, 440, 3000 + gy - 1); X.clip(); }
  const g = KRONOS({ t, x: k.x + k.jit, y: k.y, s, flip: true, L: k.L, R: k.R, look: k.look, tilt: k.tilt, lookUp: k.lookUp, eyes: k.eyes, brow: k.brow,
    mouth: 'flat', walk: k.walk, dim: 0.22, shine: k.shine, blink: o.close ? false : undefined });
  X.restore();
  if (k.sink <= 0.5) c1k_flap(t, k.x + k.jit, k.y, s, mixHex(C1K_ROBE, '#0b0b14', 0.22), 11);
  if (o.close) { c1k_eyes(t, g, k); c1k_smirk(g, k); }
  if (o.cold > 0) c1k_coldFace(g, o.cold, k);
  return g;
}
// his eyes in the close-ups: narrow almonds under heavy lids whose dark pupils slide sideways (toward the row) on "crooked schemer"
function c1k_eyes(t, g, k) {
  const s = k.s || C1K_KS, f = -1, tl = k.tilt * f, sk = mixHex(C1K_SKIN, '#0b0b14', 0.22);
  for (const kk of [-1, 1]) {
    const [ox, oy] = c1k_rot(f * 13 * s + kk * 20 * s, 2 * s - (k.lookUp || 0) * 5 * s, tl), ex = g.head[0] + ox, ey = g.head[1] + oy;
    X.save(); X.translate(ex, ey); X.rotate(tl);
    ell(0, 0, 10 * s, 8.5 * s); X.fillStyle = sk; X.fill();                                        // cover the cast's eye
    if (k.blink) { line(-8 * s, 0.5 * s, 8 * s, 0.5 * s, 3.4 * s, DARK); X.restore(); continue; }
    ell(0, 0, 8 * s, 3.6 * s); X.fillStyle = '#e4dccf'; X.fill();                                   // the white, narrow
    X.save(); ell(0, 0, 8 * s, 3.6 * s); X.clip(); circ(-k.eyeShift * 4.2 * s + 0.5 * s, 0.3 * s, 3.5 * s); X.fillStyle = DARK; X.fill();
    circ(-k.eyeShift * 4.2 * s - 0.6 * s, -1 * s, 0.9 * s); X.fillStyle = 'rgba(235,240,255,.9)'; X.fill(); X.restore();   // a cold glint
    line(-9 * s, -3.2 * s, 9 * s, -3.9 * s, 3 * s, DARK);                                           // the heavy upper lid
    X.restore();
  }
}
// the thin half smile: the front (left) corner of the mouth drawn up, over the cast's flat lip line in the beard
function c1k_smirk(g, k) {
  if (k.smirk <= 0.01) return; const s = k.s || C1K_KS, f = -1, tl = k.tilt * f, lip = mixHex(mixHex(C1K_SKIN, '#5a3028', 0.35), '#0b0b14', 0.22), bd = mixHex(C1K_HAIR, '#0b0b14', 0.22);
  X.save(); X.translate(g.mouth[0], g.mouth[1]); X.rotate(tl); X.lineCap = 'round';
  X.beginPath(); X.moveTo(-14 * s, 0); X.lineTo(14 * s, 0); X.lineWidth = 4.6 * s; X.strokeStyle = bd; X.stroke();
  X.beginPath(); X.moveTo(13 * s, 0.5 * s); X.quadraticCurveTo(-4 * s, 1.5 * s, -15 * s, -6 * s * k.smirk); X.lineWidth = 3.2 * s; X.strokeStyle = lip; X.stroke();
  X.restore();
}
// cold starlight from above on his face: his black hair stays as it is; the skin of his forehead and cheeks gets a light pale-blue
// wash (lighter, never darker); a thin bright rim runs only along the outer (top-back) edge of his hair; a soft shadow sits under
// each brow only, so the eyes still show, each with a cold glint
function c1k_coldFace(g, a, k) {
  if (a <= 0.01) return;
  const [hx, hy] = g.head, R = g.R, s = k.s || C1K_KS, tl = (k.tilt || 0) * -1, at = (dx, dy) => { const [ox, oy] = c1k_rot(dx, dy, tl); return [hx + ox, hy + oy]; };
  X.save(); X.translate(hx, hy); X.rotate(tl); X.beginPath(); X.arc(0, 0, R - 2.5 * s, 0, Math.PI * 2);   // the skin only: the head less the beard
  const bl = 1.2 + 0.4 * 0.5, bt = 1.45 + 0.6 * 0.5;
  [[-R * 0.92, 4 * s], [-R * 0.7, R * bl], [0, R * bt], [R * 0.7, R * bl], [R * 0.92, 4 * s], [R * 0.5, R * 0.42], [-R * 0.5, R * 0.42]].forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y));
  X.closePath(); X.restore(); X.clip('evenodd');
  const [wx, wy] = at(0, -0.28 * R), [vx, vy] = at(0, 0.5 * R), wg = X.createLinearGradient(wx, wy, vx, vy);   // the wash on the skin, below the hairline
  wg.addColorStop(0, `rgba(205,222,255,${0.24 * a})`); wg.addColorStop(0.7, `rgba(205,222,255,${0.12 * a})`); wg.addColorStop(1, 'rgba(205,222,255,0)');
  X.save(); X.translate(hx, hy); X.rotate(tl); X.fillStyle = wg; X.fillRect(-R, -0.28 * R + 1, 2 * R, 0.78 * R); X.restore();
  for (const kk of [-1, 1]) {                                                                                 // soft shadow under each brow only
    const [bx, by] = at(-13 * s + kk * 20 * s, -9 * s), bg = X.createRadialGradient(bx, by, 1, bx, by, 14 * s);
    bg.addColorStop(0, `rgba(20,24,50,${0.26 * a})`); bg.addColorStop(1, 'rgba(20,24,50,0)');
    X.save(); X.translate(bx, by); X.scale(1, 0.45); X.translate(-bx, -by); X.fillStyle = bg; circ(bx, by, 14 * s); X.fill(); X.restore(); }
  X.restore();
  const top = -Math.PI / 2 - 0.55, edge = Math.asin(-0.28) - 0.06;                                            // the rim: the hair's outer edge only (top to back)
  X.save(); X.translate(hx, hy); X.rotate(tl); X.beginPath(); X.arc(0, 0, R - 3.2 * s, top, edge); X.lineCap = 'round'; X.lineWidth = 1.5 * s;
  X.strokeStyle = `rgba(205,224,255,${0.9 * a})`; X.stroke(); X.restore();
  for (const kk of [-1, 1]) {                                                                                 // a cold glint in each eye
    const [ex, ey] = at(-13 * s + kk * 20 * s - (k.eyeShift || 0) * 4.2 * s - 0.6 * s, 1 * s - (k.lookUp || 0) * 5 * s);
    if (!k.blink) { circ(ex, ey, 1.1 * s); X.fillStyle = `rgba(225,236,255,${0.95 * a})`; X.fill(); } }
}

// Gaia (her hill, far left: seen in the wide): smiling at her children until "hated", then worried, watching her youngest
function c1k_gaia(t) { const T = c1k_T(), f = ease((t - T.gaiaFall) / 0.35);
  return { eyes: 'open', mouth: t < T.gaiaFall ? 'smile' : t < T.father ? 'flat' : 'frown', look: 1, up: lerp(-0.2, 0.05, f), brow: 0.9 * f }; }
// Ouranos (the wide over Kronos's shoulder): his huge face of stars frowning down at him, a stare that never gives way; his eyes
// narrow on "soon"
const C1K_FACE = { x: 860, y: 321, s: 1.3, far: 0.1 };
function c1k_sky(t) { const T = c1k_T(), f = ease((t - T.father) / 0.4), n = t > T.narrow;
  return { x: C1K_FACE.x, y: C1K_FACE.y, s: C1K_FACE.s, far: C1K_FACE.far, eyes: n ? 'half' : 'open', mouth: 'frown', brow: lerp(-0.55, -1, f), look: 0.7, lookDown: 1 }; }

// the place with the row at time t (every view draws this same world). o: close (Kronos's close-up eyes), cold, noMe (he is the
// foreground figure of the wide), sky (Ouranos's face shows), stars false (close-ups draw their own fine stars), shoot
function c1k_place(t, o = {}) {
  const T = c1k_T(), G = {}, k = c1k_k(t);
  PLACES.earth_night(t, { gaia: c1k_gaia(t), skyFace: o.sky ? c1k_sky(t) : false, stars: o.stars === false ? 0 : 1, starTurn: 0.0012 * (t - T.t0), land: o.land ?? 1,
    back: () => {
      if (o.stars === false) c1k_stars(t, o.starsMax ? o.starsMax() : 700, o.shoot);
      onRidge(() => {
        c1k_tufts(t); c1k_crack(t); c1k_motes(t);
        if (!(k && k.inHole)) c1k_lip(t);
        for (let j = 0; j < 11; j++) G[j] = c1k_one(t, j, j === C1K_IAP ? c1k_iap(t) : c1k_other(t, j));
        if (k && !o.noMe) G.me = c1k_kDraw(t, k, o);
        if (k && k.inHole) c1k_lip(t);
        c1k_dust(t); c1k_flies(t);
      });
    } });
  return G;
}

// Kronos from behind in the foreground of the wide (screen space): the back of his dark head and his slate robe against the sky, his
// hands hanging at his sides; on "hated" the head tips back, on "hated his father" the hands close into fists (knuckles whiten on
// "father", tremble), again on "act on it"
function c1k_back(t) {
  const T = c1k_T(), tt = twos(t), S = 3.0 * Math.pow(CAM.z / 1.08, 1.6), cx = 1540 + (CAM.z - 1.08) * 500, dim = 0.5;   // nearer than the world: it grows faster in the settle
  const br = Math.sin(tt * 2.4 + 11) * 4, hunch = 9 * c1k_bump(t - T.growl + 0.05, 0.7) + 3 * ease((t - T.fist) / 0.3);
  const shY = 612 + br - hunch * S / 2.15 + (CAM.z - 1.08) * 300, back = ease((t - T.headBack) / 0.35), fist = ease((t - T.fist) / 0.22);
  const sq = Math.max(ease((t - T.squeeze) / 0.18) * (1 - 0.5 * ease((t - T.squeeze - 0.9) / 0.6)), ease((t - T.squeeze2) / 0.16) * (1 - 0.4 * ease((t - T.squeeze2 - 0.7) / 0.5)));
  const robe = mixHex(C1K_ROBE, '#0b0b14', dim), edge = shade(robe, 0.55), skin = mixHex(C1K_SKIN, '#0b0b14', 0.55), hair = '#0e0c12', rim = 'rgba(190,210,255,.75)';
  const gu = c1k_gust(t), fl = Math.sin(tt * 11) * (3 + 7 * gu) * S / 2.15;
  X.save(); screen(); X.lineJoin = 'round'; X.lineCap = 'round';
  // the robe's back, cut by the frame's bottom (an over-the-shoulder framing, on purpose)
  P([[cx - 60 * S, shY - 6 * S], [cx + 60 * S, shY - 6 * S], [cx + 82 * S, 1180], [cx - 82 * S + fl * 0.5, 1180]]); X.fillStyle = robe; X.fill(); X.lineWidth = 5; X.strokeStyle = edge; X.stroke();
  line(cx + 4 * S, shY + 30 * S, cx + 10 * S, 1180, 4, shade(robe, 0.7));                             // a fold down the back
  rr(cx - 66 * S, shY + 118 * S, 132 * S, 14 * S, 6 * S); X.fillStyle = mixHex('#2a2e38', '#0b0b14', dim); X.fill();   // the belt
  // the arms hanging outside the body, sleeves outlined so they read against the robe; the hands move out a little as they tense
  const hands = [], sleeve = shade(robe, 1.18);
  for (const side of [-1, 1]) { const sx = cx + side * 58 * S, sy = shY + 6 * S, hx = cx + side * (96 + 5 * fist) * S + (side < 0 ? fl * 0.4 : 0), hy = shY + (104 - 3 * fist) * S;   // forearms a little forward (foreshortened), the hands beside his hips
    const ex = cx + side * 92 * S, ey = shY + 58 * S;
    for (const [w, c] of [[36 * S, edge], [29 * S, sleeve]]) { line(sx, sy, ex, ey, w, c); line(ex, ey, hx, hy - 10 * S, w * 0.92, c); }
    X.beginPath(); X.moveTo(sx + side * 16 * S, sy - 2 * S); X.lineTo(ex + side * 15 * S, ey); X.lineTo(hx + side * 13 * S, hy - 12 * S); X.lineWidth = 3; X.strokeStyle = rim; X.stroke();   // starlight along the outer edge
    hands.push([hx, hy, side]); }
  // the neck and the back of the head (black hair), tipping back: the head drops toward the shoulders, the jaw and beard show at the left
  const hx = cx - 8 * S * back, hy = shY - (74 - 16 * back) * S, R = 56 * S;
  rr(cx - 15 * S, shY - 30 * S, 30 * S, 30 * S, 8 * S); X.fillStyle = skin; X.fill();
  ell(hx - R * 0.92, hy + R * (0.1 + 0.12 * back), R * 0.16, R * 0.26); X.fillStyle = skin; X.fill();   // ears
  ell(hx + R * 0.92, hy + R * (0.1 + 0.12 * back), R * 0.16, R * 0.26); X.fill();
  circ(hx, hy, R); X.fillStyle = hair; X.fill(); X.lineWidth = 4; X.strokeStyle = '#05040a'; X.stroke();
  X.beginPath(); X.arc(hx, hy, R * 1.0, -2.7, -0.55); X.lineWidth = 4; X.strokeStyle = rim; X.stroke();   // the cold rim of starlight on the crown
  X.strokeStyle = 'rgba(52,54,70,.55)'; X.lineWidth = 3;                                                   // the hair's whorl on the back of the head
  for (let j = 0; j < 5; j++) { const a0 = j / 5 * Math.PI * 2 + 0.3, ox = hx + 0.08 * R, oy = hy - 0.3 * R - 0.2 * R * back;
    X.beginPath(); X.moveTo(ox + Math.cos(a0) * R * 0.12, oy + Math.sin(a0) * R * 0.12); X.quadraticCurveTo(ox + Math.cos(a0 + 0.6) * R * 0.5, oy + Math.sin(a0 + 0.6) * R * 0.5, ox + Math.cos(a0 + 1.0) * R * 0.78, oy + Math.sin(a0 + 1.0) * R * 0.78); X.stroke(); }
  X.fillStyle = hair;                                                                                     // tufts of hair lifted by the wind at the crown's edge
  for (let j = 0; j < 4; j++) { const a = -2.5 + j * 0.36, px = hx + Math.cos(a) * R * 0.9, py = hy + Math.sin(a) * R * 0.9, w = (5 + 7 * gu) * S / 2.15, wv = Math.sin(tt * 12 + j * 1.7) * w * 0.5;
    P([[px + 9 * S / 2.15, py + 4], [px - w * 2.2, py - w * 0.9 + wv], [px - w * 0.5, py + 10 * S / 2.15]]); X.fill(); }
  line(cx - 70 * S, shY - 4 * S, cx - 20 * S, shY - 10 * S, 3, rim); line(cx + 20 * S, shY - 10 * S, cx + 70 * S, shY - 4 * S, 3, rim);   // the shoulders' edge
  for (const [x, y, side] of hands) { const tr = sq > 0 ? Math.sin(tt * 70 + side) * 1.2 * S * sq : 0; c1k_hand(x + tr, y, S * 0.8, fist, sq, side, dim); }
  X.restore();
}
// one hand seen from behind: fingers hanging open, then curling into a fist; the knuckles whiten as he squeezes
function c1k_hand(x, y, s, c, sq, side, dim) {
  const sk = mixHex(C1K_SKIN, '#0b0b14', dim * 0.9), ln = shade(sk, 0.5);
  X.save(); X.translate(x, y); X.scale(1 - 0.07 * sq, 1 - 0.07 * sq); X.lineWidth = 2.6 * s; X.strokeStyle = ln; X.fillStyle = sk;
  for (let k = 0; k < 4; k++) { const a = side * (k - 1.2) * 0.14 * (1 - c), len = (24 * (1 - c) + 6) * s, fx = (k - 1.5) * 7.5 * s;
    X.save(); X.translate(fx, 8 * s); X.rotate(a); rr(-4 * s, -4 * s, 8 * s, len + 4 * s, 4 * s); X.fill(); X.stroke(); X.restore(); }
  X.save(); X.translate(-side * 15 * s, 0); X.rotate(-side * lerp(0.5, 1.2, c)); rr(-4.2 * s, -2 * s, 8.4 * s, lerp(22, 16, c) * s, 4.2 * s); X.fill(); X.stroke(); X.restore();   // the thumb, on the body's side
  rr(-17 * s, -15 * s, 34 * s, lerp(26, 32, c) * s, lerp(14, 9, c) * s); X.fill(); X.stroke();                                        // back of the hand -> fist
  if (c > 0.3) { X.save(); X.globalAlpha = clamp((c - 0.3) / 0.4);
    for (let k = 1; k < 4; k++) line((k * 8.5 - 17) * s, -6 * s, (k * 8.5 - 17) * s, 2 * s, 2.4 * s, ln);                                // the finger creases
    for (let k = 0; k < 4; k++) { circ((k * 8.5 - 12.75) * s, 11 * s, 2.8 * s); X.fillStyle = mixHex(sk, '#f0e4d4', 0.15 + 0.65 * sq); X.fill(); }   // knuckles (whiten on the squeeze)
    X.restore(); }
  X.restore();
}

// ---------- 3. framings [zoom, focus x, focus y] (0..1 of the world; c1k_r frames a ridge-layer point) ----------
const C1K_F = {
  first: [c1k_r(3.28, 1694, 632), c1k_r(3.36, 1690, 630)],        // medium on the row's end: Coeus (left edge passes between him and Oceanus) .. the hole, room for the tag
  eyes: [c1k_r(5.0, 1666, 590), c1k_r(6.6, 1690.5, 585)],         // close: Crius, Hyperion, Iapetus, Kronos, pushing in on Kronos's eyes (edges pass between faces)
  hate: [[1.08, 896 / 1920, 474 / 1080], [1.12, 900 / 1920, 470 / 1080], [1.16, 910 / 1920, 463 / 1080]],   // the wide over his shoulder (world framing)
};
// a name tag whose box sits at a fixed screen spot (it holds across the cut into the close-up) with its line stopping at the head
function c1k_tag(t, g, t0, t1, text, bx, by) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1], 0.6), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  cueIn(t, t0, t1, bx + bw / 2, by + bh, () => {
    const px = clamp(hx, bx, bx + bw), py = by + bh, a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.1, ey = hy - Math.sin(a) * R * 1.1;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}
const C1K_TAGBOX = [1150, 150];

// the low angle's perspective: the finished frame drawn back strip by strip, each widened more toward the bottom, so verticals
// converge upward as when looking up at someone (no tilt; the top row keeps its width, so no edge ever shows)
let C1K_OFF = null;
function c1k_keystone(k) {
  if (!C1K_OFF) { C1K_OFF = document.createElement('canvas'); C1K_OFF.width = W; C1K_OFF.height = H; }
  const o = C1K_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  for (let y = 0; y < H; y += 3) { const w = W * (1 + k * y / H); X.drawImage(C1K_OFF, 0, y, W, 3, (W - w) / 2, y, w, 3); }
  X.restore();
}

// the low-angle close-up (kronos_look), drawn in screen space: the camera low, looking up at Kronos alone against the night sky,
// his head and shoulders about half the frame high on the right; Iapetus a step behind at the left edge (smaller, darker), his
// lean away, half-raised hand and dropped eyes read there, his face always whole in frame. The sky turns cold on "the most terrible".
const C1K_LOOK = { s: 3.7, x: 1190, sh: 662, is: 2.3, ix: 360, ish: 760 };
function c1k_lookShot(t, V) {
  const T = c1k_T(), L = C1K_LOOK, k = c1k_k(t), cold = ease((t - T.cold) / 0.5), u = clamp((t - V.t) / (V.t1 - V.t), 0, 1), z = 1 + 0.045 * ease(u), hh = handheld(t, 1.3, 7);
  screen(); const sg = X.createLinearGradient(0, 0, 0, H); sg.addColorStop(0, '#05071a'); sg.addColorStop(0.75, '#121838'); sg.addColorStop(1, '#1e2548'); X.fillStyle = sg; X.fillRect(-OFFX, 0, W + 2 * OFFX, H);
  c1k_stars(t, H, true); screen();
  const gl = X.createRadialGradient(1320, -80, 40, 1320, -80, 1000); gl.addColorStop(0, `rgba(150,180,255,${0.08 + 0.2 * cold})`); gl.addColorStop(1, 'rgba(150,180,255,0)');
  X.fillStyle = gl; X.fillRect(0, 0, W, H);                                                                   // the cold light from the sky above him
  X.translate(960 + hh[0], 540 + hh[1]); X.scale(z, z); X.translate(-960, -540);                              // a slow push in
  P([[-200, 1000], [300, 978], [800, 990], [1300, 972], [2120, 986], [2120, 1300], [-200, 1300]]); X.fillStyle = '#0c1020'; X.fill();   // the far hills, low
  const o = c1k_iap(t), ys = L.ish + 290 * L.is;                                                              // Iapetus, a step behind at the left edge
  X.save(); X.translate(L.ix, ys); X.rotate(0.5 * (o.lean || 0)); X.translate(-L.ix, -ys);
  TITAN(4, { t, x: L.ix, y: ys, s: L.is, flip: o.flip, L: o.L, R: o.R, look: o.look, tilt: o.tilt, lookUp: o.lookUp, eyes: o.eyes, brow: o.brow, mouth: o.mouth, dim: 0.42, shine: 0.25 });
  X.restore();
  for (let i = 0; i < 9; i++) { const ph = (t * 0.05 + rnd(i * 3.1)) % 1, mx = 900 + rnd(i * 7.3) * 700 + Math.sin(t * 0.7 + i) * 20, my = 900 - ph * 800;   // dust still drifting up from the climb
    circ(mx, my, (2 + 2 * rnd(i)) * 1.4); X.fillStyle = `rgba(${cold > 0.5 ? '200,215,255' : '230,220,200'},${0.25 * Math.sin(ph * Math.PI)})`; X.fill(); }
  const hy = L.sh - 72 * L.s, hg = X.createRadialGradient(L.x + 60, hy - 120, 20, L.x + 60, hy - 120, 420);   // a cold halo behind his head
  hg.addColorStop(0, `rgba(160,185,250,${0.22 * cold})`); hg.addColorStop(1, 'rgba(160,185,250,0)'); X.fillStyle = hg; circ(L.x + 60, hy - 120, 420); X.fill();
  const kk = { ...k, s: L.s }, g = KRONOS({ t, x: L.x, y: L.sh + 290 * L.s, s: L.s, flip: true, L: 'rest', R: 'rest', look: k.look, tilt: k.tilt, lookUp: k.lookUp, eyes: k.eyes, brow: k.brow,
    mouth: 'flat', dim: 0.22, shine: 0.12, blink: false });
  c1k_eyes(t, g, kk); c1k_smirk(g, kk);
  if (cold > 0.01) { const q = L.s, br = Math.sin(twos(t) * 2.4 + 11) * 3 * q, sY = L.sh + br * 0.5;              // a thin rim over his back (right) shoulder
    X.beginPath(); X.moveTo(L.x + 46 * q, sY - 5 * q); X.arc(L.x + 58 * q, sY + 12 * q, 16 * q, -Math.PI / 2, -0.2); X.lineWidth = 1.4 * q; X.lineCap = 'round';
    X.strokeStyle = `rgba(205,224,255,${0.8 * cold})`; X.stroke(); }
  c1k_coldFace(g, cold, kk);
  c1k_keystone(0.17);                                                                                        // verticals converge upward: looking up at him
}

// ---------- 4. views ----------
VIEW('kronos_first', (t, V) => {                                   // medium: the turf cracks, he climbs out last, steps onto his place
  const T = c1k_T(), F = C1K_F.first, hh = handheld(t, 2.2 * c1k_bump(t - T.crack, 0.5), 5);
  c1k_cam(() => camPath(t, [[V.t, ...F[0]], [V.t1, ...F[1]]], hh[0], hh[1]));
  const G = c1k_place(t);
  c1k_tag(t, G.me, T.tagK, T.tagKEnd, 'KRONOS', ...C1K_TAGBOX);
});
VIEW('kronos_eyes', (t, V) => {                                    // close two-shot pushing in on his eyes
  const T = c1k_T(), F = C1K_F.eyes;
  c1k_cam(() => camPath(t, [[V.t, ...F[0]], [V.t1, ...F[1]]]));
  const G = c1k_place(t, { close: true, stars: false, starsMax: () => w2s(0, EARTH_SEA.hz, 0.45)[1] });
  c1k_tag(t, G.me, T.tagK, T.tagKEnd, 'KRONOS', ...C1K_TAGBOX);
});
VIEW('kronos_look', (t, V) => c1k_lookShot(t, V));           // low-angle close-up of Kronos alone (screen space): see c1k_lookShot
VIEW('hate', (t, V) => {                                           // over his shoulder, low and wide: the stare
  const T = c1k_T(), F = C1K_F.hate, [sx, sy] = shake(t - T.thunder, 5);
  camPath(t, [[V.t, ...F[0]], [T.father, ...F[1]], [V.t1, ...F[2]]], sx, sy);
  c1k_place(t, { noMe: true, sky: true });
  c1k_back(t);
});

SHOT('c1_kronos', {
  plan(S) {
    const T = c1k_T(), long = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, len });
    sfx(T.crack, 'rock-crack', 0.9);                                // the turf splits behind Iapetus
    sfx(T.crack + 0.12, 'debris-fall', 0.25);                       // clods fly out
    sfx(T.startle + 0.03, 'gasp-male', 0.7);                        // Iapetus jumps ("!", O mouth)
    sfx(T.rise0 + 0.05, 'robes-rustle', 1.3);                       // he hauls himself up out of the hole
    sfx(T.step1 - 0.02, 'step-warrior', 0.45);                      // one heavy step onto his place, on "Kronos"
    sfx(T.shake0 + 0.02, 'robes-rustle', 1.1);                      // he shakes the dust off
    sfx(T.tagK + 0.02, 'pop-explainer', 0.3); typeTicks('KRONOS', T.tagK + 0.2, 34, 0.22);
    sfx(T.turn, 'robes-rustle', 1.0);                               // Iapetus turns round to him
    sfx(T.gust1, 'short-wind-swoosh', 0.22);                        // the gust bends the grass
    sfx(T.lean + 0.04, 'gasp-male', 0.4);                           // Iapetus's breath catches as he leans away (eyes big)
    sfx(T.growl, 'vox-grumble', 0.5);                               // a low growl in his throat (his shoulders hunch)
    sfx(T.creak, 'hilt-grip', 1.0);                                 // the knuckles tighten, a dry creak
    long(T.thunder, 'thunder-far', 0.7, 3.2);                       // far thunder rolls from the sky
    sfx(T.gust2, 'short-wind-swoosh', 0.22);                        // a cold gust over the hill
    sfx(T.squeeze2, 'hilt-grip', 0.8);                              // the fists squeeze again on "act on it"
  },
  get amb() { const T = c1k_T();
    return [{ name: 'bed-night-crickets', gain: 0.3 }, { name: 'wind-blowing', gain: 0.1 },
      { name: 'bed-void-drone', gain: 0.5, t0: T.most - 0.05, t1: T.e_kronos_look + 0.5 }]; },   // the low cold drone under "the most terrible"
});
