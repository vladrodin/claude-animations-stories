// p02 (paragraph 2, the cold open's chores): "In the kitchen, there are dishes in the sink, and they'll only take a minute. Then you notice
// the counter's sticky, and the fridge needs sorting. An hour later, the kitchen is spotless. The report is right where you left it: a blank
// page and a blinking cursor."
// 3D sketch (8 Dec 2026), built on the 3D pilot's structure (scenes/p14.js): word times from the engine, ONE world function of t for home
// (p02_home) shared by every view, real S3D cameras. The scene's own props (plate, spray bottle, cloth, the open fridge with its jars,
// gleams) are drawn here: the plate / bottle / mist / smudges / gleams in screen space at projected world points (crisp at any zoom), the
// cloth, the set-down bottle and the open fridge as S3D.pool props.
// Views: c_sink (medium at the sink, tap running; crash into the plate insert on "and they'll only": one stroke wipes it, a gleam runs
// across) -> c_counter (spray + wipe the sticky island top; glide right with him to the fridge, door swings open, jars line up) ->
// c_spotless (whip in, pull out: hands on hips in the clean kitchen, the clock's minute hand spins a whole hour, gleams pop) ->
// c_doorway (over his shoulder through the doorway, rack focus to the desk: laptop open, calendar 'report') -> c_cursor (the blank page,
// the cursor blinking, a slow push).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p02_t = null;
function p02_T() {
  if (p02_t) return p02_t;
  const sh = TL.shots.find(s => s.id === 'p02'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, dishes: w('dishes'), and1: w("and they'll"), take: w('take a minute'), minute: w('minute'),
    then: w('Then you notice'), counter: w("counter's"), sticky: w('sticky'), fridge: w('fridge needs'), sorting: w('sorting'),
    an: w('An hour'), hour: w('hour later'), spotless: w('spotless'), report: w('report'), right: w('right where'), blank: w('blank page'),
    blinking: w('blinking'), cursor: w('cursor') };
  T.lift = T.and1 - 0.4;                       // the plate comes up out of the sink
  T.wipe = T.and1 + 0.16;                      // one stroke wipes it clean ("they'll only")
  T.gleam = T.take;                            // the gleam runs across ("take a minute")
  T.sp1 = T.then + 0.1; T.sp2 = T.then + 0.34;  // two sprays on "Then you notice" (bottle raised in his right hand)
  T.wipe0 = T.counter - 0.05;                  // the cloth goes over the sticky spots
  T.walk0 = T.fridge - 0.62; T.walk1 = T.fridge - 0.05;   // he walks right to the fridge
  T.open = T.fridge - 0.12;                    // the fridge door swings open on "fridge"
  T.jar0 = T.sorting - 0.25;                   // jars line up one by one on "sorting"
  T.spin0 = T.hour - 0.15; T.spin1 = T.hour + 0.6;        // the clock's minute hand spins a whole hour
  T.spark = T.spotless - 0.2;                  // gleams pop round the kitchen
  return (p02_t = T);
}

// ---------- 2. home (one world function of t) ----------
const P02_HX = -7.35, P02_ISLE = { y: 0.951, zBack: -1.585 };     // the sink spot; the island top's back edge
let p02_hero = null;
function p02_clock(t) {
  const T = p02_T();
  return t < T.spin0 ? 19.08 + (t - T.t0) / 3600 * 40 : lerp(19.1, 20.12, ease(clamp((t - T.spin0) / (T.spin1 - T.spin0))));
}
// clip to the screen above the island's back edge at world x (props held behind the counter rise out of it)
function p02_clipIsle(x) { const e = S3D.toScreen([x, P02_ISLE.y, P02_ISLE.zBack]); X.beginPath(); X.rect(-4000, -100, 9000, e[1] + 100); X.clip(); }
function p02_ell(x, y, rx, ry, rot = 0) { X.beginPath(); X.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rot, 0, 2 * Math.PI); }

// the plate held up in both hands (screen space at the hands' midpoint): a dirty smear wiped off in one stroke, then a gleam
function p02_plate(t) {
  const T = p02_T(), sd = p02_hero; if (!sd || !sd.hands || t < T.lift + 0.12) return;
  const R = sd.hands.R, L = sd.hands.L, P = [(R[0] + L[0]) / 2, (R[1] + L[1]) / 2 + 0.15, (R[2] + L[2]) / 2 + 0.04];
  const c = S3D.toScreen(P); if (!(c[2] > 0.1)) return; const r = 0.13 * S3D.ppm(P), ry = r * 0.93;
  X.save(); p02_clipIsle(P[0]);
  p02_ell(c[0], c[1], r, ry); X.fillStyle = '#A9A59D'; X.fill(); X.strokeStyle = '#4E4F55'; X.lineWidth = Math.max(2, r * 0.035); X.stroke();
  p02_ell(c[0], c[1], r * 0.66, ry * 0.66); X.strokeStyle = 'rgba(110,106,98,0.9)'; X.lineWidth = Math.max(1.5, r * 0.022); X.stroke();
  const wu = clamp((t - T.wipe) / 0.26), edge = c[0] - r * 1.15 + ease(wu) * r * 2.4;
  X.save(); p02_ell(c[0], c[1], r * 0.97, ry * 0.97); X.clip(); X.beginPath(); X.rect(edge, c[1] - r * 1.3, r * 3, r * 2.6); X.clip();
  for (let i = 0; i < 6; i++) { p02_ell(c[0] + (rnd(i + 11) - 0.5) * 1.1 * r, c[1] + (rnd(i + 17) - 0.5) * 1.0 * r, r * (0.14 + 0.2 * rnd(i + 3)), r * (0.08 + 0.12 * rnd(i + 5)), rnd(i) * 3);
    X.fillStyle = 'rgba(70,64,56,0.6)'; X.fill(); }
  X.restore();
  // the stroke: a soft swoosh at the wiping edge, gone 0.2 s after
  const sw = t - T.wipe; if (sw > 0 && sw < 0.46) { const a = sw < 0.26 ? 0.5 : 0.5 * (1 - (sw - 0.26) / 0.2);
    X.strokeStyle = `rgba(200,196,188,${a})`; X.lineWidth = r * 0.16; X.lineCap = 'round'; X.beginPath(); X.moveTo(edge - r * 0.1, c[1] - ry * 0.85); X.quadraticCurveTo(edge + r * 0.12, c[1], edge - r * 0.1, c[1] + ry * 0.85); X.stroke(); }
  // the gleam: a diagonal band of light running across the clean face
  const g = (t - T.gleam) / 0.5; if (g > 0 && g < 1) { X.save(); p02_ell(c[0], c[1], r * 0.97, ry * 0.97); X.clip();
    const bx = c[0] - r * 1.4 + 2.8 * r * ease(g), bw = r * 0.22; X.fillStyle = `rgba(236,232,223,${0.55 * Math.sin(Math.PI * g)})`;
    X.beginPath(); X.moveTo(bx - bw + r * 0.5, c[1] - r * 1.2); X.lineTo(bx + bw + r * 0.5, c[1] - r * 1.2); X.lineTo(bx + bw - r * 0.5, c[1] + r * 1.2); X.lineTo(bx - bw - r * 0.5, c[1] + r * 1.2); X.fill(); X.restore(); }
  // both hands on the rim, lower left and lower right (cast HAND 'grip'): each wrist sits on the standee's own hand (his bare forearm
  // leads into it), the hand turns up and the fingers curl over the rim onto the plate's face
  for (const H of [L, R]) { const h = S3D.toScreen(H), s = h[0] < c[0] ? 1 : -1, cx = clamp((h[0] - c[0]) / r, -0.85, 0.85);
    const gx = c[0] + cx * r * 0.92, gy = c[1] + Math.sqrt(1 - cx * cx) * ry * 0.92, a = Math.atan2(gy - h[1], gx - h[0]);
    const U = clamp(Math.hypot(gx - h[0], gy - h[1]) / 0.96, r * 0.3, r * 0.42);
    HAND({ x: gx - Math.cos(a) * 0.96 * U, y: gy - Math.sin(a) * 0.96 * U, ang: a, size: U, shape: 'grip', thumb: s, t, seed: s > 0 ? 51 : 57 }); }
  X.restore();
}
// the spray bottle IN his raised right hand: drawn by the cast's hold hook (design px, the hand ~44 drawn over it, so the fingers wrap
// the body), tipped so the nozzle points down-left at the sticky island top; two puffs of mist from the nozzle
const P02_DPX = 1.75 / 1060, P02_NOZ = [-66, -9];      // metres per design px (s 1); the nozzle from the hand, design px, after the tilt
function p02_bottleDraw(x, y, k) {
  X.save(); X.translate(x, y); X.rotate(-0.9); X.scale(k, k); X.lineJoin = 'round'; X.lineWidth = 3.2; X.strokeStyle = '#1A1B1F';
  X.fillStyle = '#7A7B81'; X.beginPath(); X.roundRect(-22, -30, 44, 92, 9); X.fill(); X.stroke();          // the body: the hand wraps its top
  X.fillStyle = 'rgba(200,196,188,0.3)'; X.fillRect(10, -4, 6, 56);                                         // a dull sheen
  X.fillStyle = '#3A3B41'; X.beginPath(); X.rect(-9, -46, 18, 16); X.fill(); X.stroke();                    // the neck
  X.beginPath(); X.moveTo(14, -46); X.lineTo(-34, -50); X.lineTo(-34, -64); X.lineTo(12, -70); X.closePath(); X.fill(); X.stroke();   // trigger head, nozzle left
  X.beginPath(); X.moveTo(-6, -46); X.quadraticCurveTo(-16, -36, -12, -24); X.stroke();                     // the trigger
  X.restore();
}
function p02_mist(t) {
  const T = p02_T(), sd = p02_hero; if (!sd || !sd.hands) return;
  const H = sd.hands.R, P = [H[0] + P02_NOZ[0] * P02_DPX, H[1] - P02_NOZ[1] * P02_DPX, H[2]], c = S3D.toScreen(P); if (!(c[2] > 0.1)) return; const k = S3D.ppm(P);
  for (const ts of [T.sp1, T.sp2]) { const d = t - ts; if (d < 0 || d > 0.34) continue;
    for (let i = 0; i < 30; i++) { const a = Math.PI - 0.9 + (rnd(i + 31) - 0.5) * 0.7, sp = (0.18 + 0.3 * rnd(i + 41)) * k * Math.min(d, 0.2) * 5;
      const x = c[0] + Math.cos(a) * sp, y = c[1] + Math.sin(a) * sp; X.fillStyle = `rgba(200,206,210,${0.65 * (1 - d / 0.34)})`; p02_ell(x, y, 1.6 + 0.004 * k, 1.6 + 0.004 * k); X.fill(); } }
}
// water flicking up out of the sink while he scrubs (his hands are below the island top from any eye-level camera)
function p02_splash(t) {
  const T = p02_T(); if (t > T.lift + 0.1) return;
  for (let i = 0; i < 8; i++) { const per = 0.46, tt = t + rnd(i + 71) * per, ph = (tt % per) / per, n = Math.floor(tt / per) * 17 + i;
    const P = [-7.42 + 0.26 * rnd(n + 3), 0.96, -1.36 + 0.12 * rnd(n + 5)], c = S3D.toScreen(P); if (!(c[2] > 0.1)) continue; const k = S3D.ppm(P);
    const vx = (rnd(n + 7) - 0.5) * 0.22, h = 0.05 + 0.07 * rnd(n + 9), x = c[0] + vx * ph * k, y = c[1] - 4 * h * ph * (1 - ph) * k;
    X.fillStyle = `rgba(205,210,214,${0.75 * (1 - ph * ph)})`; p02_ell(x, y, Math.max(1.5, 0.007 * k), Math.max(2, 0.011 * k)); X.fill(); }
}
// sticky spots on the island top: dull dark blotches that shrink away as the cloth passes
const P02_SPOTS = [[-6.62, -1.28], [-6.38, -1.08], [-6.12, -1.34], [-5.9, -1.12]];
function p02_spots(t) {
  const T = p02_T();
  P02_SPOTS.forEach(([x, z], i) => { const tc = T.wipe0 + 0.15 + i * 0.16, u = clamp((t - tc) / 0.14); if (u >= 1) return;
    const P = [x, P02_ISLE.y, z], c = S3D.toScreen(P), k = S3D.ppm(P), s = 1 - easeIn(u);
    p02_ell(c[0], c[1], 0.06 * k * s, 0.018 * k * s, 0.1 * (i - 1.5)); X.fillStyle = 'rgba(16,16,18,0.45)'; X.fill();
    p02_ell(c[0] - 0.015 * k * s, c[1] - 0.004 * k * s, 0.02 * k * s, 0.005 * k * s); X.fillStyle = 'rgba(150,146,138,0.35)'; X.fill(); });
}
// the cloth (in his right hand on the island top, then left there) and the spray bottle set down when he walks off
function p02_wipeX(t) { const T = p02_T(), d = t - T.wipe0; return d > 0 && t < T.walk0 ? 0.1 * Math.sin(2 * Math.PI * 2.1 * d) : 0; }
function p02_counterProps(t, hx) {
  const T = p02_T(), S = HOME.S;
  // a soft bunched cloth: a low rounded heap, a fold ridge and a corner flopping over the edge of the heap
  const cl = S3D.pool(S, 'p02 cloth', () => { const g = S3D.group([0, 0, 0]);
    for (const [x, y, z, r, sx, sy, sz] of [[0, 0.01, 0, 0.08, 1.3, 0.3, 0.9], [0.045, 0.028, -0.01, 0.05, 1.1, 0.5, 0.8], [-0.05, 0.024, 0.02, 0.042, 1.0, 0.5, 0.9],
        [0.0, 0.036, 0.01, 0.03, 1.3, 0.55, 0.7], [-0.095, 0.016, 0.035, 0.034, 0.9, 0.6, 1.1], [0.085, 0.012, 0.035, 0.03, 1.0, 0.5, 0.9]]) {      // a crumpled rag: a soft heap, folds, a loose corner
      const m = S3D.sphere(r, '#9A958C', [x, y, z], { parent: g, idg: 'p02cloth' }); m.scale.set(sx, sy, sz); }
    return g; });
  cl.position.set(t < T.walk0 ? hx + 0.1 + 0.65 * p02_wipeX(t) : -6.2, P02_ISLE.y, -1.42);
  cl.rotation.y = t < T.walk0 ? 0.25 * p02_wipeX(t) * 10 : 0.3;
  if (t >= T.wipe0 + 0.05) { const b = S3D.pool(S, 'p02 bottle', () => { const g = S3D.group([0, 0, 0]);
      S3D.cyl(0.036, 0.038, 0.17, '#7A7B81', [0, 0.085, 0], { parent: g, seg: 18, idg: 'p02bot' });
      S3D.cyl(0.012, 0.014, 0.03, '#3A3B41', [0, 0.185, 0], { parent: g, seg: 10, idg: 'p02botN' });
      S3D.box(0.1, 0.045, 0.045, '#3A3B41', [-0.025, 0.215, 0], { parent: g, idg: 'p02botH' }); return g; });
    b.position.set(-5.7, P02_ISLE.y, -1.45); }
}
// the open fridge: a hollow lined box (0.25 m deep, in front of the set's closed fridge face, so the opening has real side walls, a top,
// a floor), a cold-lit liner (emit, darker than the old flat panel) with a small lamp under the top, four shelves with lips, two crisper
// drawers, a few things on the lower shelves, and the full-height door on its right hinge (inner liner with bins and bottles) swinging
// open on "fridge". The jars stand on the top-but-one shelf (1.30 m) at the height of his reaching hand: the hand lands on the first
// jar and slides it along as he shuffles right on "sorting"; the others square up into the row one by one ahead of it.
const P02_FZ = -2.05, P02_FF = -1.8, P02_JY = 1.34;   // the set fridge's face; the opened liner's front; the jar shelf
const P02_JARS = [[-4.3, -1.9, 0], [-3.96, -1.99, 0.6], [-3.62, -1.97, -0.5], [-3.8, -1.91, 0.9]];   // start x, z, turn
function p02_cntX(t) { const T = p02_T(), w = clamp((t - T.walk0) / (T.walk1 - T.walk0));    // the hero's x in c_counter
  return lerp(-6.3, -4.78, ease(w)) + p02_wipeX(t) * 0.35 + 0.28 * ease(clamp((t - T.jar0) / 0.7)); }
function p02_fridge(t) {
  const T = p02_T(), S = HOME.S, zc = (P02_FZ + P02_FF) / 2, d = P02_FF - P02_FZ;
  const g = S3D.pool(S, 'p02 fridge', () => { const g = S3D.group([0, 0, 0]), P = { parent: g };
    S3D.box(0.04, 1.88, d, '#3A3B40', [-4.38, 0.95, zc], { ...P, idg: 'p02fsL' });                 // the shell round the opening
    S3D.box(0.04, 1.88, d, '#3A3B40', [-3.42, 0.95, zc], { ...P, idg: 'p02fsR' });
    S3D.box(1.0, 0.05, d, '#3A3B40', [-3.9, 1.875, zc], { ...P, idg: 'p02fsT' });
    S3D.box(1.0, 0.08, d, '#2A2B2F', [-3.9, 0.04, zc], { ...P, idg: 'p02fsB' });
    S3D.box(0.92, 1.77, 0.01, '#3C4246', [-3.9, 0.96, P02_FZ + 0.006], { ...P, emit: true, idg: 'p02fin' });   // the liner: back darkest
    S3D.box(0.006, 1.77, d - 0.01, '#4A5054', [-4.357, 0.96, zc], { ...P, emit: true, noInk: true });         // side walls a step lighter
    S3D.box(0.006, 1.77, d - 0.01, '#4A5054', [-3.443, 0.96, zc], { ...P, emit: true, noInk: true });
    S3D.box(0.92, 0.006, d - 0.01, '#535A5E', [-3.9, 1.847, zc], { ...P, emit: true, noInk: true });          // the lit top
    S3D.box(0.24, 0.022, 0.06, '#7C8286', [-3.9, 1.832, P02_FZ + 0.09], { ...P, emit: true, noInk: true });   // the inner lamp (dim)
    for (const y of [0.52, 0.92, P02_JY, 1.6]) {
      S3D.box(0.91, 0.012, d - 0.02, '#5E6468', [-3.9, y - 0.006, zc], { ...P, emit: true, idg: 'p02fsh' + y });
      S3D.box(0.91, 0.024, 0.012, '#2E3034', [-3.9, y - 0.01, P02_FF - 0.014], { ...P, idg: 'p02fsl' + y }); }   // shelf lip
    for (const x of [-4.13, -3.67]) S3D.box(0.42, 0.32, d - 0.05, '#41474B', [x, 0.25, zc - 0.01], { ...P, emit: true, idg: 'p02cr' + x });
    S3D.box(0.09, 0.22, 0.08, '#8A8780', [-4.22, 0.92 + 0.11, zc], { ...P, idg: 'p02carton' });               // milk carton
    S3D.cyl(0.035, 0.035, 0.22, '#55565C', [-3.58, 0.92 + 0.11, zc], { ...P, seg: 14, idg: 'p02fbot' });     // a bottle
    S3D.cyl(0.1, 0.065, 0.07, '#6E6F75', [-3.78, 0.52 + 0.035, zc], { ...P, seg: 20, idg: 'p02bowl' });       // a bowl
    S3D.box(0.13, 0.09, 0.1, '#7A7770', [-4.12, 0.52 + 0.045, zc], { ...P, idg: 'p02tub' });                  // a tub
    S3D.box(0.16, 0.1, 0.1, '#4E4F55', [-3.95, 1.6 + 0.05, zc - 0.02], { ...P, idg: 'p02box' });              // a box up top
    const door = S3D.group([-3.4, 0, P02_FF], { parent: g });
    S3D.box(1.0, 1.88, 0.06, '#3A3B40', [-0.5, 0.95, 0.03], { parent: door, idg: 'p02door' });
    S3D.box(0.9, 1.72, 0.006, '#4A4F53', [-0.5, 0.95, -0.004], { parent: door, noInk: true });                // inner liner
    S3D.box(0.025, 0.5, 0.03, '#6A6B70', [-0.93, 1.15, 0.075], { parent: door, idg: 'p02dh' });             // handle (outside)
    for (const y of [0.45, 0.95, 1.45]) S3D.box(0.84, 0.1, 0.08, '#55595D', [-0.5, y, -0.045], { parent: door, idg: 'p02bin' + y });
    for (const [x, h] of [[-0.75, 0.26], [-0.6, 0.2], [-0.3, 0.24]]) S3D.cyl(0.032, 0.032, h, '#66676D', [x, 0.42 + h / 2, -0.05], { parent: door, seg: 12, idg: 'p02db' + x });
    g.userData.door = door; g.userData.jars = [];
    for (let i = 0; i < 4; i++) { const j = S3D.group([0, 0, 0], { parent: g });
      S3D.cyl(0.045, 0.045, 0.12, i % 2 ? '#8E8B85' : '#76777D', [0, 0.06, 0], { parent: j, seg: 16, idg: 'p02jar' + i });
      S3D.cyl(0.047, 0.047, 0.025, '#3A3B41', [0, 0.132, 0], { parent: j, seg: 16, idg: 'p02lid' + i }); g.userData.jars.push(j); }
    return g; });
  // the door swings out toward the camera on its right hinge (overshoot and settle), its inside facing us
  g.userData.door.rotation.y = 1.75 * clamp(spring(clamp((t - T.open) / 0.5)), 0, 1.08);
  // jar 0 rides with his hand (once the reach is up), the rest square into the row ahead of it
  const x0 = Math.max(-4.31, p02_cntX(t) + 0.38);   // his reaching hand's x (standee hands are only known after the render)
  g.userData.jars.forEach((j, i) => { const [xs, zs, rs] = P02_JARS[i];
    if (i === 0) { j.position.set(x0, P02_JY, -1.9); j.rotation.y = 0; return; }
    const u = ease(clamp((t - (T.jar0 + 0.12 + (i - 1) * 0.2)) / 0.2)), xe = x0 + 0.15 * i;
    j.position.set(lerp(xs, xe, u), P02_JY, lerp(zs, -1.9, u)); j.rotation.y = (1 - u) * rs; });
}
// gleams: four-point chalk-white stars popping round the clean kitchen
const P02_GLEAMS = [[-7.05, 1.34, -1.4], [-6.9, 0.96, -0.85], [-5.6, 1.66, -2.85], [-4.33, 1.06, -2.06], [-4.95, 1.13, -2.72]];
function p02_gleams(t) {
  const T = p02_T();
  P02_GLEAMS.forEach((P, i) => { const d = t - (T.spark + i * 0.13); if (d < 0 || d > 0.75) return;
    const c = S3D.toScreen(P); if (!(c[2] > 0.1)) return; const sc = d < 0.12 ? 1.2 * easeOut(d / 0.12) : d < 0.5 ? 1.2 - 0.2 * ((d - 0.12) / 0.38) : 1 - easeIn((d - 0.5) / 0.25);
    const s = 0.13 * S3D.ppm(P) * sc; if (s < 1) return; X.strokeStyle = CN.chalk; X.lineCap = 'round';
    X.lineWidth = Math.max(1.5, s * 0.09); X.beginPath(); X.moveTo(c[0] - s, c[1]); X.lineTo(c[0] + s, c[1]); X.moveTo(c[0], c[1] - s); X.lineTo(c[0], c[1] + s); X.stroke();
    X.lineWidth = Math.max(1, s * 0.05); const q = s * 0.4; X.beginPath(); X.moveTo(c[0] - q, c[1] - q); X.lineTo(c[0] + q, c[1] + q); X.moveTo(c[0] + q, c[1] - q); X.lineTo(c[0] - q, c[1] + q); X.stroke(); });
}
// the clock: a plain chalk ring drawn round it as the hour spins past
function p02_clockRing(t) {
  const T = p02_T(), P = [-4.95, 2.05, -2.96], c = S3D.toScreen(P); if (!(c[2] > 0.1)) return; const r = 0.19 * S3D.ppm(P);
  if (t > T.hour - 0.05) chalkMark('ring', c[0], c[1], r * 2.6, CN.chalk, { w: r * 2.7, h: r * 2.6, t0: T.hour - 0.05, dur: 0.35, check: false });
}
// the calendar's chalk as p01 left it: 'report' and the ring round Friday (p03 smudges 'report' off)
function p02_calendar(t) {
  const S = HOME.S;
  HOME.write('calendar', () => {
    surfText(S, 'calendar', 'report', 0.5, 0.26, 0.1, { name: 'p02 report' });
    surfMark(S, 'calendar', 'ring', 4.5 / 7, 1.5 / 5, 0.16, CN.chalk, { w: 0.78 / 7 * 1.25, h: 0.79 / 5 * 1.1, check: false }); });
}
// the hero (one function of t across the kitchen views)
function p02_heroAt(t, v) {
  const T = p02_T(), base = { sleevesUp: true, brow: 'flat', lid: 0.5 };
  if (v === 'sink') { const scrub = t < T.lift ? 0.015 * Math.sin(2 * Math.PI * 2.6 * t) : 0;
    return S3D.person('hero', HERO, [P02_HX + scrub, 0, -1.95], { ...base, pose: [[T.t0, 'lookDown'], [T.lift, 'hold']], blend: 0.4,
      lookY: t < T.lift ? 0.7 : 0.35, look: t > T.minute ? -0.15 : 0 }); }
  if (v === 'counter') { const w = clamp((t - T.walk0) / (T.walk1 - T.walk0)), hx = p02_cntX(t);
    return S3D.person('hero', HERO, [hx, 0, lerp(-1.95, -1.72, ease(w))], { ...base, pose: [[T.t0, 'hold'], [T.then - 0.2, 'reach'], [T.wipe0 - 0.22, 'hold'], [T.walk0, 'walk'], [T.walk1, 'reach']], blend: 0.3,
      hold: t < T.wipe0 + 0.05 ? { R: p02_bottleDraw } : undefined,
      walk: 2.4, lookY: t < T.walk0 ? 0.6 : 0.1, look: t < T.walk0 ? 0 : 0.45, brow: t > T.fridge ? 0.3 : 'flat' }); }
  if (v === 'spotless') return S3D.person('hero', HERO, [-5.95, 0, 0.15], { ...base, pose: 'hipsHands', lookY: t < T.spotless ? 0 : -0.1,
    look: t > T.hour - 0.1 && t < T.spotless - 0.2 ? -0.35 : 0, mouth: t > T.spotless ? 0.18 : 0, lid: 0.45 });
  if (v === 'doorway') return S3D.person('hero', HERO, [-3.3, 0, -1.5], { ...base, pose: 'stand', back: true });
}
function p02_home(t, cam, v) {
  const T = p02_T(), kit = v !== 'doorway' && v !== 'cursor';
  PLACES.home(t, { area: kit ? 'kitchen' : v === 'doorway' ? 'doorway' : 'screen', cam,
    dishes: v === 'sink' ? (t < T.lift ? 6 : t < T.and1 ? 5 : 0) : 0,   // the insert (from the crash on): the lifted plate and his hands only
    tap: v === 'sink' ? 'run' : 'off', rack: v === 'sink' ? 2 : 6, clock: p02_clock(t),
    lines: 0, cursor: true, light: kit ? (v === 'sink' ? lerp(0.72, 0.56, ease(clamp((t - T.and1 + 0.1) / 0.3))) : 0.72) : undefined, screen: v === 'cursor' ? 0.62 : undefined,
    behind: () => { p02_hero = v === 'cursor' ? null : p02_heroAt(t, v); if (v === 'counter') p02_fridge(t); },   // the fridge after him: jar 0 follows his hand
    props: () => { if (v === 'counter') p02_counterProps(t, -6.3 + p02_wipeX(t) * 0.35); },
    back: () => { if (v === 'doorway') p02_calendar(t); },
    front: () => {
      if (v === 'sink') { p02_splash(t); p02_plate(t); }
      if (v === 'counter') { p02_spots(t); p02_mist(t); }
      if (v === 'spotless') { p02_clockRing(t); p02_gleams(t); }
    } });
}

// ---------- 3. cameras (metres; never looking down more than 35 deg) ----------
const P02_C = {
  sink: cam3([-6.95, 1.55, 0.9], [-7.25, 1.22, -1.7], 34, { range: 1.6 }),                    // medium: him behind the island, the tap running
  plate: cam3([-7.3, 1.3, 0.25], [-7.35, 1.0, -1.9], 15, { range: 0.6, dof: 3 }),         // the insert: the plate in his hands
  cnt0: cam3([-6.05, 1.52, 1.3], [-6.15, 1.1, -1.7], 34, { range: 1.6 }),                  // the island top, wiping
  cnt1: cam3([-4.2, 1.45, 1.1], [-4.1, 1.0, -2.1], 40, { range: 1.8 }),                     // the open fridge, jars lining up
  wide0: cam3([-5.5, 1.5, 3.7], [-5.6, 0.8, -1.8], 42, { range: 3.0 }),                    // the whole kitchen, front on
  wide1: cam3([-5.5, 1.62, 4.4], [-5.6, 1.2, -1.8], 46, { range: 3.2 }),
  cur0: cam3([6.02, 0.975, -1.46], [5.70, 0.958, -1.47], 12, { range: 0.3, dof: 2 }),   // ECU: the cursor low-right, the dark bezel corner and room top-left
  cur1: cam3([5.94, 0.968, -1.465], [5.70, 0.958, -1.47], 10, { range: 0.3, dof: 2 }),
  door: cam3([-5.75, 1.52, -1.62], [6.6, 1.05, -1.55], 19, { focus: 2.6, range: 2.5, haze: 0.25 }),   // over his shoulder through the doorway
};

// ---------- 4. views ----------
VIEW('c_sink', (t, V) => {          // medium at the sink, tap running; crash into the plate on "and they'll only"; wiped in one stroke; a gleam
  const T = p02_T(), A = P02_C.sink, I = P02_C.plate;
  let c = S3D.keys(t, [[V.t, A], [T.and1 - 0.1, S3D.push(A, 1, 0.1)], [T.and1 + 0.12, I, 'out'], [V.t1, S3D.push(I, 1, 0.12)]]);
  c = S3D.pulse(c, t, T.gleam, 0.03);
  p02_home(t, c, 'sink');
});
VIEW('c_counter', (t, V) => {       // spray + wipe the sticky island; the glide follows him right to the fridge; door swings open; jars line up
  const T = p02_T(), A = P02_C.cnt0, B = P02_C.cnt1;
  const c = S3D.keys(t, [[V.t, A], [T.walk0 - 0.05, S3D.push(A, 1, 0.06)], [T.fridge + 0.25, B], [V.t1, S3D.push(B, 1, 0.07)]]);
  p02_home(t, c, 'counter');
});
VIEW('c_spotless', (t, V) => {      // whip in from the fridge, pull out: the clean kitchen, hands on hips; the hour spins past; gleams pop
  const T = p02_T(), W0 = P02_C.wide0, W1 = P02_C.wide1, E = { ...W0, at: [-3.0, 0.98, -1.8] };   // a true whip pan from the fridge side, same spot
  let c = t < V.t + 0.3 ? S3D.whip(E, W0, t, V.t, 0.3) : S3D.keys(t, [[V.t + 0.3, W0], [V.t1, W1]]);
  c = S3D.pulse(c, t, T.hour, 0.05);
  p02_home(t, c, 'spotless');
});
VIEW('c_doorway', (t, V) => {       // over his shoulder through the dark doorway; rack focus to the desk on "report"; a slow push
  const T = p02_T(), C = P02_C.door;
  p02_home(t, { ...S3D.push(C, V.u, 0.05), focus: S3D.rack(t, T.report - 0.12, 0.45, 2.6, 11.5) }, 'doorway');
});
VIEW('c_cursor', (t, V) => {        // the blank page and the blinking cursor; a slow push, a small pulse on "blinking"
  const T = p02_T(); let c = S3D.keys(t, [[V.t, P02_C.cur0], [V.t1, P02_C.cur1]]); c = S3D.pulse(c, t, T.blinking, 0.05);
  p02_home(t, c, 'cursor');
});

SHOT('p02', {
  plan(S) {
    const T = p02_T();
    sfx(T.t0 + 0.05, 'liquid-pour', 0.1);                  // the tap running
    sfx(T.lift, 'splash-small', 0.15);                     // the plate comes up out of the water
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.and1 - 0.12, 'quick-swoosh-accent', 0.22);       // the crash into the insert
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.wipe, 'sweep-small', 0.3);                       // one stroke
    sfx(T.wipe, 'cloth-wipe', 0.3);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.gleam, 'sparkle-magic', 0.14);                   // the gleam
    sfx(T.gleam, 'glass-tone', 0.14);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.sp1, 'whoosh-air', 0.14); sfx(T.sp2, 'whoosh-air', 0.14);   // two sprays
    sfx(T.sp1, 'spray-squirt', 0.14); sfx(T.sp2, 'spray-squirt', 0.14);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.wipe0 + 0.1, 'sweep-small', 0.2); sfx(T.wipe0 + 0.45, 'sweep-small', 0.18);   // wiping the island
    sfx(T.wipe0 + 0.1, 'cloth-wipe', 0.2); sfx(T.wipe0 + 0.45, 'cloth-wipe', 0.18);  // replacement 10 Dec (owner OK)
    sfx(T.walk0 + 0.12, 'wood-porch-step', 0.1); sfx(T.walk0 + 0.4, 'wood-porch-step', 0.1);
    sfx(T.open, 'creak-door-wind', 0.12);                  // the fridge door
    for (let i = 0; i < 4; i++) sfx(T.jar0 + i * 0.22 + 0.16, 'metal-tap-pin', 0.1);   // jars set in line
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.an - 0.1, 'whoosh-fast', 0.28);      // the whip into the wide (c_spotless start)
    sfx(T.spin0, 'dial-knob-spin', 0.2); sfx(T.spin1, 'wall-clock-tick', 0.22);   // the hour spins past
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.spark, 'sparkle-whoosh', 0.14);                  // gleams
    sfx(T.spark, 'glass-tone', 0.14);  // replacement 10 Dec (owner OK)
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
