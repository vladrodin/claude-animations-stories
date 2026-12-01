// c4_first (othrys_hall), script v2.1: "Kronos had a plan to stop it. Their first baby was Hestia. As soon as she was born, he took
// her from her mother's lap and swallowed her whole. Demeter came next, and met the same fate. As long as they stayed inside him, no
// child could take his throne."
// Round 2 (27 Nov), answering the owner's "what did he swallow? I do not see anything": each baby is a clearly readable swaddled
// newborn (a round face, a tiny hand) BEFORE it is taken; the take and the swallow are only shadows on the wall (lore), the second
// take is his hands entering the frame. Staging (CONTINUITY row): Rhea on a stone bench under the great window (x 590, facing the
// throne on the right); Kronos on the throne (1300), then crossing the hall to stand by her (900), then back on the throne.
// Views: one_way (close: his fingers drum, stop on "a plan", his eyes slide left) | hestia (medium: morning light, the baby on her
// knees, she smiles down and rocks her, coo, tag) | rise (low: he rises and crosses, torch flames lean; + beat swallow on "he took":
// the camera lifts to the wall where his big shadow reaches toward hers) | knees (close: the fist round her finger, her hands curl,
// his shadow slides over; on "lap" a whip up to the wall: his shadow lifts the bundle, hers reaches after, head back on "swallowed",
// the torch gutters) | demeter (medium: winter, she clutches the second bundle, tag; his big hands come from the right and lift it out
// of frame, her hands reach, then sink) | same (the wall: his shadow head back, alone; hers bowed, sobbing; he walks off; + beat
// throne_again: he sits, his hand closes on the arm, the sickle glints; Rhea, empty-handed, looks at him).
// Layout: 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c4f_t = null;
function c4f_T() {
  if (c4f_t) return c4f_t;
  const sh = TL.shots.find(s => s.id === 'c4_first'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, plan: w('a plan'), stopit: w('stop it'), first: w('first baby'), hestia: w('Hestia'), soon: w('As soon'),
    born: w('born'), took: w('he took'), hmoth: w("her mother's"), lap: w("mother's lap"), lapw: w('lap'), swallowed: w('swallowed'), whole: w('whole'),
    demeter: w('Demeter'), next: w('came next'), met: w('met the'), fate: w('fate'), along: w('As long'), inside: w('inside him'),
    nochild: w('no child'), his: w('his throne'), throne: w('throne') };
  for (const n of ['one_way', 'hestia', 'knees', 'demeter', 'same']) T['v_' + n] = view(n).t;
  T.b_rise = view('hestia').beats.find(b => b.v === 'rise').t; T.b_sw = view('knees').beats.find(b => b.v === 'swallow').t; T.b_thr = view('same').beats.find(b => b.v === 'throne_again').t;
  // Kronos: drums, stops, looks; rises, crosses to stand by her (x 900); reaches on "he took"
  T.slide = T.stopit + 0.05;                                      // his eyes slide left toward Rhea
  T.rise = T.soon + 0.12; T.stand = T.rise + 0.2; T.walk0 = T.rise + 0.24; T.walk1 = T.walk0 + 1.76; T.reach = T.took + 0.05;
  T.steps = [T.walk0 + 0.1, T.walk0 + 0.5, T.walk0 + 0.9];        // three heavy steps on "As soon as she was born" (the third off the dais)
  // Rhea and Hestia
  T.coo = T.first + 0.06; T.tagH = T.first + 0.12; T.tagHEnd = T.b_rise - 0.1;
  T.pull = T.soon + 0.05;                                         // she looks up at him, stops rocking, gathers the baby in
  T.fist = T.hmoth + 0.08; T.curl = T.lap + 0.02;                 // the tiny fist closes round her finger; her hands curl round the bundle
  T.whip0 = T.b_sw - 0.4; T.whip1 = T.b_sw - 0.16;               // the camera whips up to the wall, landing just before "swallowed"
  T.lift0 = T.whip1 + 0.0; T.lift1 = T.lift0 + 0.22;              // his shadow lifts the bundle high
  T.head = T.swallowed + 0.04; T.gut = T.swallowed + 0.12; T.gone = T.gut + 0.1;   // head back; the torch gutters; the bundle's shadow is gone in the dark
  // Demeter
  T.whimper = T.demeter + 0.1; T.tagD = T.demeter + 0.08; T.tagDEnd = T.met - 0.02;
  T.turn = T.next + 0.02; T.shadowIn = T.met - 0.4; T.grab = T.met + 0.06; T.lift = T.grab + 0.24; T.out = T.lift + 0.45; T.sink = T.fate + 0.1;
  // the wall again, then the throne
  T.sob = T.along + 0.45; T.headUp = T.inside - 0.1; T.back0 = T.inside + 0.33; T.back1 = T.his - 0.08; T.sit = T.his + 0.02;
  T.grip = T.throne + 0.05; T.glint = T.throne + 0.16; T.lookUp = T.nochild + 0.1;
  T.steps2 = [T.back0 + 0.2, T.back0 + 0.62, T.back0 + 1.04, T.back0 + 1.46];
  return (c4f_t = T);
}

// ---------- 2. the world ----------
const C4F_R = { x: 590, y: 880, s: 0.62 };                         // Rhea seated on her bench under the window, facing right (the throne)
const C4F_K = { s: 0.65, seatX: THRONE.x, seatY: GROUND - THRONE.step, standX: 900 };   // Kronos: on the throne / standing by her
const C4F_BS = 0.7;                                                // a newborn on a Titan's knees (~84 px long, face r 13)
const C4F_KSKIN = '#c9a27e', C4F_RSKIN = '#e0b48c', C4F_KROBE = '#4a5060';
const C4F_SH = { y: 500, rs: 0.66, ks: 0.72, x0: 992 };            // the wall shadows: baseline, sizes, Rhea's shadow at x0 (in the light patch)
const C4F_LAP = [648, 787];                                        // Hestia's middle on Rhea's knees
let C4F_BLUR = 0;                                                  // the whip's motion blur (px), read by every filter in a frame
const c4f_shX = x => C4F_SH.x0 + (x - C4F_R.x) * 0.6;              // where a body at x throws its shadow on the back wall
const c4f_rot = (lx, ly, a) => [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a)];
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c4f_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const c4f_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// a swaddled newborn: cream cloth wrapped round, a hood framing a round face, a tiny hand out of the cloth (upright face and hand at any
// angle of the bundle). o: eyes 'sleep'|'open'|'squeeze', mouth 'calm'|'coo'|'cry', hand 'open'|'fist'|'wave', ribbon (Demeter's gold band), hair
function c4f_babyGeo(x, y, s, a) { const p = (lx, ly) => { const [rx, ry] = c4f_rot(lx * s, ly * s, a); return [x + rx, y + ry]; };
  return { head: p(44, -3), hand: p(10, -25), feet: p(-50, 0), mid: [x, y], R: 18 * s }; }
function c4f_baby(t, x, y, s, a, o = {}) {
  const tt = twos(t), g = c4f_babyGeo(x, y, s, a), ol = '#8a7a60';
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  ell(-6, 0, 52, 27); X.fillStyle = '#f3ead8'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = 'rgba(138,122,96,.8)';                                     // the wrap's folds
  for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  if (o.ribbon) { rr(-16, -27, 13, 54, 5); X.fillStyle = '#d8a93a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#8a6418'; X.stroke(); circ(-10, -24, 7); X.fillStyle = '#e6bc52'; X.fill(); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = '#efe4cc'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();   // the hood
  X.restore();
  const [hx, hy] = g.head, R = g.R;                                                                   // the face, always upright
  circ(hx, hy, R); X.fillStyle = '#f2c9a6'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#b08866'; X.stroke();
  if (o.hair) { X.save(); circ(hx, hy, R); X.clip(); X.fillStyle = o.hair; ell(hx - 2 * s, hy - R * 0.95, R * 0.7, R * 0.32); X.fill(); X.restore(); }
  for (const k of [-1, 1]) { circ(hx + k * 10 * s, hy + 6 * s, 4.2 * s); X.fillStyle = 'rgba(236,128,120,.45)'; X.fill(); }   // pink cheeks
  const ey = hy - 1 * s, sleep = o.eyes === 'sleep' || (o.eyes === 'open' && blinkAt(t, 7));
  for (const k of [-1, 1]) { const ex = hx + k * 6.5 * s;
    if (o.eyes === 'squeeze') { line(ex - 3.5 * s, ey - 1.5 * s, ex + 3.5 * s, ey + 1 * s * k, 2.6 * s, DARK); }
    else if (sleep) { X.beginPath(); X.arc(ex, ey - 1.2 * s, 3.4 * s, 0.25, Math.PI - 0.25); X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.stroke(); }
    else { circ(ex, ey, 2.6 * s); X.fillStyle = DARK; X.fill(); circ(ex + 0.9 * s, ey - 0.9 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill(); } }
  const my = hy + 8 * s;
  if (o.mouth === 'coo') { ell(hx, my, 2.6 * s, 3 * s); X.fillStyle = '#9a3a3a'; X.fill(); }
  else if (o.mouth === 'cry') { ell(hx, my + 0.5 * s, 4 * s, 3.4 * s + Math.abs(Math.sin(tt * 14)) * 1.2 * s); X.fillStyle = '#7a2a2a'; X.fill(); }
  else { X.beginPath(); X.arc(hx, my - 2 * s, 3 * s, 0.4, Math.PI - 0.4); X.lineWidth = 2.2 * s; X.strokeStyle = '#8a4a3a'; X.stroke(); }
  // the tiny hand out of the cloth: open (fingers spread), waving, or a fist
  let [px, py] = g.hand; if (o.hand === 'wave') { px += Math.sin(tt * 7) * 3 * s; py += Math.cos(tt * 5) * 2 * s; }
  const hr = 6.5 * s; X.fillStyle = '#f2c9a6'; X.strokeStyle = '#b08866'; X.lineWidth = 2.4 * s;
  if (o.hand !== 'fist') for (let i = 0; i < 4; i++) { const an = -2.3 + i * 0.5; ell(px + Math.cos(an) * hr * 1.15, py + Math.sin(an) * hr * 1.15, 2.4 * s, 3.6 * s, an + Math.PI / 2); X.fill(); X.stroke(); }
  circ(px, py, hr); X.fill(); X.stroke();
  return g;
}
// a hand drawn again on top of the bundle (holding it), optionally with one finger out (Hestia's fist closes round it)
function c4f_handDot(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
function c4f_finger(x0, y0, x1, y1, s) { line(x0, y0, x1, y1, 9 * s, shade(C4F_RSKIN, 0.55)); line(x0, y0, x1, y1, 6.4 * s, C4F_RSKIN); }
// the closed tiny fist wrapped round her fingertip
function c4f_fist(x, y, s, u) { if (u <= 0) return; X.fillStyle = '#f2c9a6'; X.strokeStyle = '#b08866'; X.lineWidth = 2.4 * s;
  for (let i = 0; i < 3; i++) { ell(x - 4 * s + i * 4 * s, y - 5 * s * u, 2.6 * s, 3.6 * s); X.fill(); X.stroke(); } }

// the stone bench under the window and the window's sill (with its icicles in winter) are the place's own: othrys_hall bench 1, frost
// winter in the window: a grey sky wash and snow drifting past; frost creeping into the window's lower curve
function c4f_winterSky(t, u) {
  if (u <= 0) return; const tt = twos(t);
  X.fillStyle = `rgba(176,186,204,${0.55 * u})`; X.fillRect(200, 120, 500, 600);
  X.fillStyle = `rgba(255,255,255,${0.9 * u})`;
  for (let i = 0; i < 46; i++) { const x = 220 + ((rnd(i) * 460 + Math.sin(tt * 0.9 + i) * 14 + tt * 8) % 460), y = 140 + ((rnd(i * 3) * 560 + tt * (34 + 22 * rnd(i * 7))) % 560); circ(x, y, 2 + 2.4 * rnd(i * 5)); X.fill(); }
  const g = X.createRadialGradient(450, 700, 120, 450, 700, 300); g.addColorStop(0, 'rgba(240,248,255,0)'); g.addColorStop(0.75, `rgba(240,248,255,${0.0})`); g.addColorStop(1, `rgba(240,248,255,${0.75 * u})`); X.fillStyle = g; X.fillRect(200, 380, 500, 340);
}
function c4f_birds(t, u) { if (u <= 0) return; const tt = twos(t); X.strokeStyle = `rgba(60,60,72,${u})`; X.lineWidth = 3;   // morning: two birds crossing the window
  for (let i = 0; i < 3; i++) { const x = 230 + ((tt * (36 + 9 * i) + i * 170) % 520), y = 300 + i * 60 + Math.sin(tt * 2 + i) * 8, f = Math.sin(tt * 10 + i) * 6;
    X.beginPath(); X.moveTo(x - 11, y - f); X.quadraticCurveTo(x - 5, y - 5, x, y); X.quadraticCurveTo(x + 5, y - 5, x + 11, y - f); X.stroke(); } }

// ---------- the people as functions of t ----------
// Kronos at t: { x, y, pose, flip, walk, L, R, fore (forearms laid on the armrests, places.js OTH_FOREARM), look, tilt, brow, mouth,
//   fingers ('drum'|'still'|'grip': his right hand on its armrest; the left stays still), eyeShift }
function c4f_k(t) {
  const T = c4f_T(), K = C4F_K, sit = K.seatY;
  const onRest = side => { const [ax, ay] = OTH_ARM_REST(side); return c4f_arm(K.seatX, sit, K.s, side, ax - side * 6, ay + 14, 40 * K.s); };   // a free arm with its hand on the armrest (rising / sitting)
  const handL = onRest(-1), handR = onRest(1);
  const yAt = x => lerp(GROUND, sit, ease((x - 1050) / 40));                                           // the dais step at x ~1070
  if (t < T.rise) {                                                                                     // on the throne: drumming, then still; eyes slide left
    const sl = ease((t - T.slide) / 0.4);
    return { x: K.seatX, y: sit, pose: 'sit', flip: true, walk: 0, fore: true, L: handL, R: handR, look: lerp(-0.2, -1, sl), tilt: 0.04 * sl, brow: lerp(0.5, 0.95, ease((t - T.plan) / 0.3)),
      mouth: 'flat', fingers: t < T.plan ? 'drum' : 'still', eyeShift: sl };
  }
  if (t < T.walk0) { const u = ease((t - T.rise) / 0.22);                                                // he heaves up off the seat
    return { x: K.seatX, y: sit - 6 * Math.sin(u * Math.PI), pose: u < 0.5 ? 'sit' : 'stand', flip: true, walk: 0, L: c4f_mix(handL, POSE.rest, u), R: c4f_mix(handR, POSE.rest, u), look: -1, tilt: 0, brow: 1, mouth: 'flat' }; }
  if (t < T.back0) {                                                                                     // across the hall to her, then standing by her
    const u = clamp((t - T.walk0) / (T.walk1 - T.walk0)), x = lerp(K.seatX, K.standX, u);
    const reach = t < T.walk1 + 0.3 ? ease((t - T.reach) / 0.3) : 1 - ease((t - T.walk1 - 0.3) / 0.4);
    return { x, y: yAt(x), pose: 'stand', flip: true, walk: u < 1 ? 2.4 : 0, L: c4f_mix(POSE.rest, [0.92, -0.08], reach), R: 'rest', look: -0.8, tilt: 0.05, brow: 1, mouth: 'flat', moving: u < 1 ? -1 : 0 };
  }
  if (t < T.back1) { const u = clamp((t - T.back0) / (T.back1 - T.back0 - 0.08)), x = lerp(K.standX, K.seatX, u);   // back to the throne
    return { x, y: yAt(x), pose: 'stand', flip: u >= 1, walk: u < 1 ? 2.4 : 0, L: 'rest', R: 'rest', look: 0, tilt: 0, brow: 1, mouth: 'flat', moving: u < 1 ? 1 : 0 }; }
  const d = t - T.sit, settle = d > 0 ? 7 * Math.exp(-12 * d) * Math.cos(18 * d) : 0, u = ease(d / 0.3);
  const gl = ease((t - T.grip) / 0.25);
  return { x: K.seatX, y: sit + settle, pose: d > 0 ? 'sit' : 'stand', flip: true, walk: 0, fore: d > 0.3, L: c4f_mix(POSE.rest, handL, u), R: c4f_mix(POSE.rest, handR, u),
    look: lerp(-0.8, 0, ease((t - T.grip) / 0.3)), tilt: lerp(0, -0.07, gl), brow: 1.05, mouth: 'flat', fingers: t > T.grip ? 'grip' : 'still', eyeShift: lerp(0.8, 0, gl) };
}
// Rhea at t: arms, face, and her baby { id, x, y, a, eyes, mouth, hand } (null when none) + what is drawn on top of the bundle
function c4f_r(t) {
  const T = c4f_T(), R0 = C4F_R, dropR = 40 * R0.s, arm = (side, tx, ty) => c4f_arm(R0.x, R0.y, R0.s, side, tx, ty, dropR);
  const tt = twos(t);
  if (t < T.v_demeter) {                                                                               // Hestia on her knees
    const rock = t < T.pull ? (t > T.hestia - 0.1 ? 1.8 : 1) : 0.25, bob = Math.sin(tt * 3.4) * 2.4 * rock;
    const pull = ease((t - T.pull) / 0.45), bx = C4F_LAP[0] - 10 * pull, by = C4F_LAP[1] + bob - 5 * pull, ba = Math.sin(tt * 3.4) * 0.035 * rock;
    const g = c4f_babyGeo(bx, by, C4F_BS, ba);
    const under = [g.feet[0] + 14, g.feet[1] + 14], stroke = [g.head[0] - 4, g.head[1] - 14 + Math.sin(tt * 6) * 3], byHand = [g.hand[0] - 6, g.hand[1] - 17];
    const over = [g.mid[0] - 22, g.mid[1] - 16];
    const curl = ease((t - T.curl) / 0.3), strokeOn = t > T.hestia - 0.25 && t < T.pull ? ease((t - T.hestia + 0.25) / 0.3) : 0, finger = ease((t - (T.v_knees - 0.05)) / 0.3);
    let R = strokeOn > 0 ? c4f_mix(arm(1, ...byHand), arm(1, ...stroke), strokeOn) : arm(1, ...byHand);
    if (finger > 0) R = arm(1, byHand[0] + 2 * finger, byHand[1] - 2 * finger);
    const L = c4f_mix(arm(-1, ...under), arm(-1, ...over), curl);
    const scared = ease((t - T.pull) / 0.3);
    return { L, R, look: lerp(0.35, 0.95, scared), lookUp: lerp(-0.85, 0.35, scared), tilt: lerp(0.16 + 0.03 * Math.sin(tt * 3.4) * rock, -0.06, scared),
      eyes: scared > 0.5 ? 'big' : 'open', brow: lerp(0.2, 1.1, scared), mouth: t > T.rise + 0.05 && t < T.rise + 0.45 ? 'O' : scared > 0.4 ? 'frown' : 'smile', blink: scared > 0.5 ? false : undefined,
      baby: t < T.lift0 ? { id: 0, x: bx, y: by, a: ba, eyes: t > T.coo - 0.2 && t < T.coo + 1.1 ? 'open' : 'sleep', mouth: (t > T.coo && t < T.coo + 0.8) || (t > T.fist && t < T.fist + 0.45) ? 'coo' : 'calm',
        hand: t > T.fist ? 'fist' : t > T.coo && t < T.coo + 1.2 ? 'wave' : 'open' } : null,
      fingerOn: finger, fistU: ease((t - T.fist) / 0.15), curl, g };
  }
  // Demeter clutched to her chest on her far (left) side; his hands take her; then empty hands in her lap
  const ba = -2.15 + Math.sin(tt * 2.6) * 0.03, cx = 590, cy = 770;
  const grab = ease((t - T.grab) / 0.2), lift = ease((t - T.lift) / (T.out - T.lift)), tug = t > T.grab && t < T.lift ? Math.sin((t - T.grab) * 40) * 3 : 0;
  const bx = lerp(cx + tug, 800, lift), by = lerp(cy, 440, lift), g = c4f_babyGeo(bx, by, C4F_BS, lerp(ba, -2.6, lift));
  const turn = ease((t - T.turn) / 0.35), shIn = ease((t - T.shadowIn) / 0.3), reach = ease((t - T.lift - 0.06) / 0.32), sink = ease((t - T.sink) / 0.45);
  const behind = arm(-1, 557, 748), across = arm(1, 586, 790);
  const upR = [0.62, -0.82], upL = [-0.3, -0.9], lapL = arm(-1, 606, 808), lapR = arm(1, 640, 806);
  let L = behind, R = across;
  if (reach > 0) { L = c4f_mix(behind, upL, reach); R = c4f_mix(across, upR, reach); }
  if (sink > 0) { L = c4f_mix(L, lapL, sink); R = c4f_mix(R, lapR, sink); }
  const after = t > T.v_same, upAgain = ease((t - T.lookUp) / 0.5);
  if (after) { L = lapL; R = lapR; }
  const bowed = after ? lerp(0.3, 0.04, upAgain) : 0.3 * sink;
  const gasp = t > T.grab && t < T.sink + 0.2;
  return { L, R, look: after ? lerp(0.4, 1, upAgain) : lerp(0.4, 1, turn), lookUp: after ? lerp(-0.6, 0.35, upAgain) : lerp(0, 0.2, turn) - 0.6 * sink,
    tilt: bowed + (turn > 0 && !after ? -0.05 * (1 - sink) : 0), eyes: gasp ? 'big' : after ? 'half' : sink > 0.5 ? 'half' : shIn > 0.5 ? 'big' : 'open',
    brow: lerp(0.8, 1.15, turn), mouth: gasp ? 'O' : 'frown', blink: gasp ? false : undefined, acc: t > T.sink + 0.3 ? 'tear' : undefined,
    baby: t < T.out ? { id: 1, x: bx, y: by, a: lerp(ba, -2.6, lift), eyes: t > T.whimper - 0.05 && t < T.whimper + 0.9 ? 'squeeze' : 'sleep',
      mouth: t > T.whimper && t < T.whimper + 0.85 ? 'cry' : 'calm', hand: grab > 0 ? 'wave' : 'open' } : null,
    holdTop: reach < 0.2 && t < T.out, g, grab, lift };
}
// how dark the hall is
function c4f_dark(t) { const T = c4f_T();
  if (t < T.v_demeter) return lerp(0.06, 0.42, ease((t - T.rise) / 1.0)) + 0.08 * ease((t - T.gut - 0.3) / 0.4);
  if (t < T.v_same) return 0.28 + 0.12 * ease((t - T.shadowIn) / 0.4);
  return t < T.b_thr ? 0.5 : lerp(0.5, 0.4, ease((t - T.b_thr) / 0.6)); }
// the light gutters (a dark flash) on "swallowed"
function c4f_flash(t) { const T = c4f_T(), d = t - T.gut; if (d <= 0 || d > 0.7) return 0; return d < 0.12 ? 0.86 * easeOut(d / 0.12) : 0.86 * (1 - ease((d - 0.12) / 0.5)); }
// how strongly the wall shows the shadows
function c4f_shA(t) { const T = c4f_T(); if (t >= T.v_demeter && t < T.v_same) return 0; if (t < T.v_demeter) return ease((t - T.whip0) / (T.whip1 - T.whip0));
  return 1 - ease((t - T.b_thr - 0.1) / 0.6); }
// the torch at 900: { lean (- left), gut 0..1 } (it leans as Kronos passes; it gutters on "swallowed" and burns low on the wall after)
function c4f_torchState(t, k) { const T = c4f_T(); const lean = (k.moving || 0) * Math.exp(-Math.abs(k.x - 900) / 320);
  const gut = t < T.gut ? 0 : t < T.v_demeter ? 1 : t < T.v_same ? 0 : 0.55; return { lean, gut }; }
function c4f_torchFx(t, x, y, st) {
  const tt = twos(t), fl = 1 + 0.15 * Math.sin(tt * 13 + 1) + 0.1 * Math.sin(tt * 7.3 + 1);
  if (Math.abs(st.lean) > 0.04) { const l = st.lean;                                                     // the flame leans after him
    P([[x - 16, y], [x - 8 + l * 26, y - 36 * fl], [x + l * 54, y - 60 * fl], [x + 12 + l * 26, y - 32 * fl], [x + 16, y]]); X.fillStyle = '#ffb84a'; X.fill();
    P([[x - 7, y], [x + l * 26, y - 32 * fl], [x + 7, y]]); X.fillStyle = '#fff0b0'; X.fill(); }
  if (st.gut > 0) {                                                                                       // guttering: smoke swallows the flame, the glow dims
    const g = X.createRadialGradient(x, y - 20, 10, x, y - 20, 240); g.addColorStop(0, `rgba(16,14,20,${0.55 * st.gut})`); g.addColorStop(1, 'rgba(16,14,20,0)'); X.fillStyle = g; X.fillRect(x - 250, y - 270, 500, 500);
    ell(x, y - 28, 26, 40); X.fillStyle = `rgba(48,44,52,${0.95 * st.gut})`; X.fill();
    for (let i = 0; i < 3; i++) { const u = (tt * 0.5 + i / 3) % 1; ell(x + Math.sin(u * 6 + i) * 10, y - 60 - u * 120, 14 + u * 22, 10 + u * 12); X.fillStyle = `rgba(70,66,74,${0.5 * st.gut * (1 - u)})`; X.fill(); }
    const f2 = 0.35 + 0.25 * Math.abs(Math.sin(tt * 9)); P([[x - 6, y], [x, y - 22 * f2], [x + 6, y]]); X.fillStyle = '#ff9a3a'; X.fill();
  }
}
// the two shadows on the back wall (window light from the left), clipped out where the columns, throne and floor stand in front
// the window's light thrown on the back wall: an arched patch between the torch and the sickle (the throne stands in front of its foot)
function c4f_patch() { rr(944, 76, 300, 486, 150); }
// the throne's back, seat slab and armrests (places.js OTH_ARM_REST / OTH_ARM): each is cut out of the clip in turn, so overlaps never cancel
function c4f_throneCut() { const Th = THRONE, rs = [[Th.x - 130, Th.y - 430, 260, 330], [Th.x - 160, Th.y - Th.seat - 20, 320, Th.seat + 20]];
  for (const k of [-1, 1]) { const [ax, ay] = OTH_ARM_REST(k); rs.push([ax - OTH_ARM.w / 2 - 5, ay - 3, OTH_ARM.w + 10, Th.y - Th.seat - 16 - ay + 3]); }
  for (const r of rs) { X.beginPath(); X.rect(-3000, -3000, 9000, 9000); X.rect(...r); X.clip('evenodd'); } }
// the two shadows inside that patch (only where the light falls): Rhea seated with the bundle, Kronos standing; flat dark, soft-edged
function c4f_shadows(t, k, r) {
  const a = c4f_shA(t); if (a <= 0) return; const T = c4f_T(), S = C4F_SH, tt = twos(t), fl = c4f_flash(t);
  X.save(); c4f_throneCut();
  X.save(); X.filter = `blur(${10 + C4F_BLUR}px)`; X.globalAlpha = a * (1 - 0.6 * fl); c4f_patch(); X.fillStyle = '#f2d8a4'; X.fill();   // the light patch
  X.globalAlpha = a * 0.35; rr(924, 56, 340, 526, 170); X.fillStyle = '#f2d8a4'; X.fill(); X.restore();
  c4f_patch(); X.clip();                                                                              // the shadows exist only in the light
  X.filter = `brightness(0) invert(${lerp(30, 16, a)}%) sepia(30%) blur(${1.6 + C4F_BLUR}px)`;               // one flat tone; it fades by lightening, never by see-through
  const rs = S.rs, ks = S.ks, rx = S.x0, kx = c4f_shX(k.x);
  // her shadow: holding the bundle, flinching on "he took", reaching after it, then bowed (sobbing in "same")
  let rL, rR, rTilt = 0, rY = S.y, bun = null;
  const lap = [rx + (C4F_LAP[0] - C4F_R.x) * rs / C4F_R.s + 6, S.y + (C4F_LAP[1] - C4F_R.y) * rs / C4F_R.s - 36];   // held up in her arms, so its outline stands clear in the light
  const rArm = (side, tx, ty) => c4f_arm(rx, S.y, rs, side, tx, ty, 40 * rs);
  const flinch = t > T.lift0 && t < T.lift0 + 0.4 ? Math.sin((t - T.lift0) / 0.4 * Math.PI) : 0;
  const lift = ease((t - T.lift0) / (T.lift1 - T.lift0)), reachAfter = ease((t - T.lift0 - 0.08) / 0.32), sinkS = ease((t - T.gone - 0.45) / 0.5);
  if (t < T.v_demeter) {
    rL = c4f_mix(rArm(-1, lap[0] - 34, lap[1] + 10), [-0.45, -0.8], reachAfter); rR = c4f_mix(rArm(1, lap[0] + 10, lap[1] - 8), [0.92, -0.62], reachAfter);
    rL = c4f_mix(rL, [-0.32, 0.6], sinkS); rR = c4f_mix(rR, [0.42, 0.6], sinkS); rTilt = -0.22 * flinch - 0.12 * reachAfter * (1 - sinkS) + 0.34 * sinkS;
  } else { const sob = t > T.sob && t < T.sob + 1.2 ? Math.sin((t - T.sob) * 34) * 1.6 * Math.sin((t - T.sob) / 1.2 * Math.PI) : 0;
    const cover = ease((t - T.sob + 0.25) / 0.4) * (1 - ease((t - T.sob - 1.5) / 0.5));                // her hands go to her face while she sobs
    rL = c4f_mix([-0.32, 0.6], POSE.face, cover); rR = c4f_mix([0.42, 0.6], POSE.face, cover); rTilt = 0.5 + 0.03 * Math.sin(tt * 2); rY = S.y + sob; }
  const rh = RHEA({ t, x: rx, y: rY, s: rs, pose: 'sit', sil: true, hairLong: null, L: rL, R: rR, tilt: rTilt, look: 0.5, blink: false });
  ell(rh.head[0] - rh.R * 0.75, rh.head[1] + rh.R * 0.9, rh.R * 0.42, rh.R * 1.25, 0.15); X.fillStyle = '#000'; X.fill();   // her long hair falling down her back
  // his shadow: sliding in, reaching, lifting the bundle high; on "swallowed" the head tips back; after: head back, alone; then he walks off
  let kL = 'rest', kR = 'rest', kTilt = 0;
  const kArm = (side, tx, ty) => c4f_arm(kx, S.y, ks, side, tx, ty);
  if (t < T.v_demeter && t >= T.reach) {
    const near = ease((t - T.walk1 + 0.35) / 0.4);
    const toLap = c4f_mix([0.95, -0.12], kArm(-1, lap[0] - 18, lap[1] - 16), near), toLapR = c4f_mix(POSE.rest, kArm(1, lap[0] + 8, lap[1] - 20), near);   // hands on the cloth, the little head left clear
    const high = kArm(-1, kx - 92, S.y - 420 * ks), highR = kArm(1, kx - 52, S.y - 432 * ks), chest = [0.3, 0.18];
    kL = c4f_mix(toLap, high, lift); kR = c4f_mix(toLapR, highR, lift);
    const down = ease((t - T.gone) / 0.5); kL = c4f_mix(kL, chest, down); kR = c4f_mix(kR, [0.06, 0.3], down);
    kTilt = -0.62 * easeOut((t - T.head) / 0.32);
  } else if (t >= T.v_same) { const fw = ease((t - T.headUp) / 0.35); kTilt = lerp(-0.6, 0, fw); kL = c4f_mix([0.3, 0.18], POSE.rest, ease((t - T.v_same) / 0.7)); kR = c4f_mix([0.06, 0.3], POSE.rest, ease((t - T.v_same) / 0.7)); }
  const ksh = KRONOS({ t, x: kx, y: S.y, s: ks, flip: k.flip, sil: true, crown: 'dark', walk: k.walk, L: kL, R: kR, tilt: kTilt, blink: false });
  // the bundle's shadow: on her lap, then held high in his hands, gone in the dark flash (never seen going in)
  if (t < T.lift0) bun = [lap[0], lap[1], -0.3];
  else if (t < T.gone && t < T.v_demeter) { const [l, rh] = ksh.hands, m = [(l[0] + rh[0]) / 2, Math.min(l[1], rh[1]) - 14]; bun = [lerp(lap[0], m[0], lift), lerp(lap[1], m[1], lift), lerp(-0.3, -0.35, lift)]; }
  if (bun && t < T.v_demeter) c4f_baby(t, bun[0], bun[1], C4F_BS * rs / C4F_R.s, bun[2], { eyes: 'sleep' });
  X.restore();
}
// his eyes, redrawn in the close-ups so they can slide toward her (cover the cast's eyes with skin, draw narrow eyes shifted)
function c4f_kEyes(t, kg, shift) {
  const s = C4F_K.s, f = -1, [hx, hy] = kg.head, ey = hy + 2 * s, closed = blinkAt(t, 11);
  for (const k2 of [-1, 1]) { const ex = hx + f * 10 * s + k2 * 20 * s;
    ell(ex + f * 3 * s, ey, 9 * s, 8 * s); X.fillStyle = C4F_KSKIN; X.fill();
    if (closed) { line(ex - 8 * s, ey, ex + 8 * s, ey, 4 * s, DARK); continue; }
    ell(ex + f * 3 * s - shift * 4.5 * s, ey + 0.5 * s, 5.5 * s, 4.2 * s); X.fillStyle = DARK; X.fill();
    line(ex - 8 * s, ey - 4.5 * s, ex + 8 * s, ey - 4.5 * s, 3 * s, shade(C4F_KSKIN, 0.5)); }
}
// his big hands (foreground, close to the camera) entering from the right to take Demeter
function c4f_bigArms(t, r) {
  const T = c4f_T(); if (t < T.grab - 0.25 || !r.baby && t > T.out + 0.3) return;
  const enter = ease((t - (T.grab - 0.25)) / 0.25), g = c4f_babyGeo(r.baby ? r.baby.x : 800, r.baby ? r.baby.y : 440, C4F_BS, r.baby ? r.baby.a : -2.6);
  const tgtA = [g.mid[0] + 20, g.mid[1] + 4], tgtB = [g.feet[0] + 18, g.feet[1] + 2];
  const sh = [[960, 600], [1010, 700]], Lb = 240, s = 1.35, robe = mixHex(C4F_KROBE, '#0b0b14', 0.25), skin = mixHex(C4F_KSKIN, '#0b0b14', 0.12);
  [tgtA, tgtB].forEach((tg, i) => {
    const [sx, sy] = sh[i], hx = lerp(sx + 40, tg[0], enter), hy = lerp(sy + 30, tg[1], enter);
    const dx = hx - sx, dy = hy - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, Lb * 1.96) / 2, hgt = Math.sqrt(Math.max(0, Lb * Lb - m * m));
    const ex = (sx + hx) / 2 + (dy / (dd || 1)) * hgt * 0.5, ey = (sy + hy) / 2 + Math.abs(dx / (dd || 1)) * hgt * 0.5;
    line(sx, sy, ex, ey, 34 * s, shade(robe, 0.6)); line(sx, sy, ex, ey, 29 * s, robe); line(ex, ey, hx, hy, 30 * s, shade(robe, 0.6)); line(ex, ey, hx, hy, 25 * s, robe);
    circ(hx, hy, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke();
    for (let j = 0; j < 3; j++) { const an = Math.PI + 0.5 + j * 0.42; line(hx + Math.cos(an) * 14 * s, hy + Math.sin(an) * 14 * s, hx + Math.cos(an) * 25 * s, hy + Math.sin(an) * 25 * s, 9 * s, shade(skin, 0.55)); line(hx + Math.cos(an) * 14 * s, hy + Math.sin(an) * 14 * s, hx + Math.cos(an) * 25 * s, hy + Math.sin(an) * 25 * s, 6.5 * s, skin); }
  });
}
// a warm flicker of torchlight on a face (life in the close-ups)
function c4f_flicker(t, x, y, r, a) { const tt = twos(t), f = a * (0.75 + 0.25 * Math.sin(tt * 11) * Math.sin(tt * 4.3 + 1));
  const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(255,190,110,${f})`); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// the whole hall at time t (every view draws this same world); o.noK: Kronos is off frame (Demeter); o.wall: the shadows show
function c4f_place(t, o = {}) {
  const T = c4f_T(), k = c4f_k(t), r = c4f_r(t), dk = c4f_dark(t), ts = c4f_torchState(t, k), winter = t >= T.v_demeter ? 1 : 0;
  let kg = null, rg = null, bg = null;
  PLACES.othrys_hall(t, { dark: dk, bench: 1, frost: winter, glint: Math.max(0, 1 - Math.abs(t - T.glint) / 0.3),
    windowSky: tt => { c4f_birds(tt, 1 - winter); c4f_winterSky(tt, winter); },
    back: () => {
      c4f_shadows(t, k, r);
      c4f_torchFx(t, 900, 420, ts); c4f_torchFx(t, 1720, 420, { lean: (k.moving || 0) * Math.exp(-Math.abs(k.x - 1720) / 320) * 0.5, gut: 0 });
      if (dk < 0.5) { X.save(); X.globalAlpha = 0.22 * (1 - dk) * (1 - winter * 0.5); P([[300, 300], [660, 300], [760, GROUND + 40], [420, GROUND + 40]]); X.fillStyle = winter ? '#dfe8f4' : '#fff0c0'; X.fill(); X.restore(); }   // the window light falling on her
      dust(t, 22, `rgba(255,236,190,${0.55 * (1 - dk)})`, 330, 330, 420, 560, 7, 77);                    // dust turning in that light
    },
    cast: () => {
      if (!o.noK) {
        kg = KRONOS({ t, x: k.x, y: k.y, s: C4F_K.s, flip: k.flip, pose: k.pose, crown: 'dark', walk: k.walk, L: k.fore ? OTH_TUCK : k.L, R: k.fore ? OTH_TUCK : k.R, look: k.look, tilt: k.tilt, brow: k.brow,
          mouth: k.mouth, eyes: 'half', dim: 0.3 * dk });
        if (k.fore) { OTH_FOREARM(kg, -1, { t, s: C4F_K.s, dim: 0.3 * dk, robe: C4F_KROBE, skin: C4F_KSKIN, fingers: 'still' });   // forearms laid on the throne's armrests
          OTH_FOREARM(kg, 1, { t, s: C4F_K.s, dim: 0.3 * dk, robe: C4F_KROBE, skin: C4F_KSKIN, fingers: k.fingers }); }
      }
      rg = RHEA({ t, x: C4F_R.x, y: C4F_R.y, s: C4F_R.s, pose: 'sit', L: r.L, R: r.R, look: r.look, lookUp: r.lookUp, tilt: r.tilt, eyes: r.eyes, brow: r.brow, mouth: r.mouth,
        blink: r.blink, acc: r.acc, dim: 0.25 * dk });
      if (r.baby) {
        const b = r.baby; bg = c4f_baby(t, b.x, b.y, C4F_BS, b.a, { eyes: b.eyes, mouth: b.mouth, hand: b.hand, ribbon: b.id === 1, hair: b.id === 1 ? '#8a5a2a' : '#5a2a1a' });
        if (b.id === 0) {                                                                                 // her finger in Hestia's tiny fist; her hands curl over the cloth
          if (r.fingerOn > 0.3) { const h = rg.hands[1]; c4f_finger(h[0], h[1], bg.hand[0] + 2, bg.hand[1] - 1, C4F_R.s); c4f_handDot(h[0], h[1], C4F_R.s, C4F_RSKIN); c4f_fist(bg.hand[0], bg.hand[1], C4F_BS, r.fistU); }
          if (r.curl > 0.4) c4f_handDot(rg.hands[0][0], rg.hands[0][1], C4F_R.s, C4F_RSKIN);
        } else if (r.holdTop) c4f_handDot(rg.hands[1][0], rg.hands[1][1], C4F_R.s, C4F_RSKIN);
      }
    },
    front: () => { if (o.bigArms) c4f_bigArms(t, r); } });
  return { k, r, kg, rg, bg };
}
function c4f_dim(t) { const a = c4f_flash(t); if (a <= 0) return; screen(); X.fillStyle = `rgba(6,5,10,${a})`; X.fillRect(-10, -10, W + 20, H + 20); }
// his shadow sliding over her lap (knees close-up, then Demeter): a soft dark edge moving in from the right
function c4f_shadowSweep(t, t0, x1, a) { const u = ease((t - t0) / 0.5); if (u <= 0) return; const x = lerp(x1 + 420, x1, u);
  const g = X.createLinearGradient(x, 0, x + 140, 0); g.addColorStop(0, 'rgba(10,8,16,0)'); g.addColorStop(1, `rgba(10,8,16,${a})`); X.fillStyle = g; X.fillRect(x, -200, 3000, 2000); }
// a name tag whose box sits in empty space (dx, dy from the head on screen) and whose line leaves the box's nearest edge and stops at the head
function c4f_tag(t, g, t0, t1, text, dx, dy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c4f_f = (z, x, y) => [z, x / 1920, y / 1080];
const C4F_F = {
  one_way: [c4f_f(3.8, 1316, 684), c4f_f(4.05, 1306, 676)],           // close: his face, his forearms on the armrests, the right hand drumming
  hestia: [c4f_f(2.75, 630, 742), c4f_f(2.88, 636, 746)],              // medium: Rhea under the window, Hestia on her knees
  rise: [c4f_f(1.45, 935, 585), c4f_f(1.5, 920, 572)],                // low two-shot: Rhea whole on the left, he heaves up and crosses from the throne (the whole sickle in frame)
  knees: [c4f_f(7.0, 655, 796), c4f_f(7.35, 657, 795)],               // close: the bundle on her knees
  wall: [c4f_f(2.7, 1150, 322), c4f_f(2.76, 1146, 324)],              // the back wall only (people's heads stay below the frame)
  demeter: [c4f_f(3.25, 600, 748), c4f_f(3.4, 598, 742)],             // medium close: Rhea and the second bundle
  throne_again: [c4f_f(1.5, 950, 565), c4f_f(1.54, 950, 560)],       // medium: the throne right (the whole sickle above it), Rhea left
};
const c4f_k3 = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c4_first.one_way', (t, V) => {
  const T = c4f_T(), F = C4F_F.one_way; camPath(t, [c4f_k3(V.t, F[0]), c4f_k3(V.t1, F[1])]); const w = c4f_place(t);
  c4f_flicker(t, 1330, 610, 140, 0.16);
  if (w.kg) c4f_kEyes(t, w.kg, w.k.eyeShift || 0);
});
VIEW('c4_first.hestia', (t, V) => {                                       // + beat rise ("As soon as she was born"): out to the low two-shot
  const T = c4f_T(), F = C4F_F, hh = handheld(t, lerp(0, 2, ease((t - T.rise) / 0.6)), 4);
  camPath(t, [c4f_k3(V.t, F.hestia[0]), c4f_k3(T.b_rise - 0.02, F.hestia[1]), c4f_k3(T.b_rise + 0.5, F.rise[0]), c4f_k3(V.t1, F.rise[1])], hh[0], hh[1]);
  const w = c4f_place(t);
  c4f_tag(t, w.bg, T.tagH, T.tagHEnd, 'HESTIA', 250, -250);
});
VIEW('c4_first.knees', (t, V) => {
  const T = c4f_T(), F = C4F_F, wu = clamp((t - T.whip0) / (T.whip1 - T.whip0)), hh = t > T.whip1 ? handheld(t, 2.2, 6) : [0, 0];
  C4F_BLUR = wu > 0 && wu < 1 ? 16 * Math.sin(wu * Math.PI) : 0;
  camPath(t, [c4f_k3(V.t, F.knees[0]), c4f_k3(T.whip0, F.knees[1]), c4f_k3(T.whip0 + 0.1, c4f_f(6.2, 700, 500)), c4f_k3(T.whip1, F.wall[0]), c4f_k3(V.t1, F.wall[1])], hh[0], hh[1]);   // up her side first, so the whip never passes over his face
  if (C4F_BLUR > 0) X.filter = `blur(${C4F_BLUR}px)`;
  const w = c4f_place(t);
  if (t < T.whip1) c4f_shadowSweep(t, T.v_knees + 0.08, 560, 0.42);
  X.filter = 'none'; C4F_BLUR = 0; c4f_dim(t);
});
VIEW('c4_first.demeter', (t, V) => {
  const T = c4f_T(), F = C4F_F.demeter, hh = t > T.shadowIn ? handheld(t, 1.6, 8) : [0, 0];
  camPath(t, [c4f_k3(V.t, F[0]), c4f_k3(V.t1, F[1])], hh[0], hh[1]); const w = c4f_place(t, { noK: true, bigArms: true });
  c4f_shadowSweep(t, T.shadowIn, 520, 0.36);
  c4f_tag(t, w.bg, T.tagD, T.tagDEnd, 'DEMETER', -330, -110);
});
VIEW('c4_first.same', (t, V) => {                                         // + beat throne_again ("no child could take his throne")
  const T = c4f_T(), F = C4F_F, hh = t < T.b_thr ? handheld(t, 1.2, 9) : [0, 0];
  camPath(t, [c4f_k3(V.t, F.wall[0]), c4f_k3(T.b_thr - 0.02, F.wall[1]), c4f_k3(T.b_thr + 0.5, F.throne_again[0]), c4f_k3(V.t1, F.throne_again[1])], hh[0], hh[1]);
  c4f_place(t);
});

SHOT('c4_first', {
  plan(S) {
    const T = c4f_T();
    for (const d of [0.14, 0.46, 0.78]) sfx(T.t0 + d, 'poke-tap', 0.35);                                // his fingers drum the stone arm
    sfx(T.coo, 'newborn-coo', 1.0);                                                                    // Hestia coos on "first baby"
    sfx(T.tagH, 'pop-explainer', 0.28); typeTicks('HESTIA', T.tagH + 0.2, 34, 0.2);
    sfx(T.rise, 'robes-rustle', 1.0);                                                                  // he heaves up off the throne
    for (const s2 of T.steps) sfx(s2, 'footstep-stone', 0.7);                                          // three heavy steps
    sfx(T.rise + 0.06, 'gasp-female-astonished', 0.5);                                                 // Rhea sees him rise (her face, O mouth)
    sfx(T.lift0 + 0.04, 'breath-catch-hold', 0.9);                                                     // her shadow flinches and reaches as the bundle is lifted
    sfx(T.fist, 'newborn-coo', 0.8);                                                                   // the tiny fist closes round her finger
    sfx(T.gut - 0.04, 'drum-impact-subtle', 0.7); sfx(T.gut, 'lamp-gutter-out', 0.9);                  // head back on "swallowed": the torch gutters
    sfx(T.whimper, 'newborn-whimper', 1.2);                                                            // Demeter whimpers on "Demeter came next"
    sfx(T.tagD, 'pop-explainer', 0.28); typeTicks('DEMETER', T.tagD + 0.2, 34, 0.2);
    sfx(T.grab - 0.06, 'robes-rustle', 1.0);                                                           // his sleeves come in
    sfx(T.grab, 'breath-catch-hold', 1.0);                                                             // Rhea's breath breaks on "met the same fate"
    sfx(T.along + 0.06, 'drum-impact-subtle', 0.6);                                                    // the low drum again
    sfx(T.sob, 'woman-sob-quiet', 1.2);                                                                // her bowed shadow shakes
    for (const s2 of T.steps2) sfx(s2, 'footstep-stone', 0.55);                                        // back to the throne
    sfx(T.sit, 'stone-holds', 0.8);                                                                    // the stone throne takes his weight
    sfx(T.glint, 'sparkle-magic', 0.15);                                                               // the sickle glints on the wall
  },
  amb: [{ name: 'stone-hall', gain: 0.3 }, { name: 'fire-crackle', gain: 0.14 }, { name: 'wind-blowing', gain: 0.08 }],
});
