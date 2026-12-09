// PLACES for Hard Things, in Chalk Noir (2D/Psychology/STYLE.md; CONTINUITY.md "Places"). One set function per place, reused in every
// view of it. Each set is a real space drawn through its own eye-level camera (one-point perspective, horizon ~y 360-420, never looking
// down more than a few degrees): graphite planes, ONE motivated light pool falling off to near-black, lit object faces, soft contact
// shadows, edge ink dark on dark, chalk marks in the world. World = 1920x1080 at zoom 1; cam(z, fx, fy) frames it (never past the plate).
//
// CALL: PLACES.<name>(t, { area, ...state, props, back, behind, cast, front })     hooks, in draw order:
//   props(t)  scene props drawn in the set's light (before the light cone and dust)
//   back(t)   chalk on the surfaces (chalkText / chalkMark / chalkTally at the place's .surf boxes), after the light
//   behind(t) people BEHIND the foreground furniture (the kitchen island, the desk, the lab tables, the gym desk)
//   cast(t)   people in front; front(t) anything over everything (foreground blur shapes, a hand in close-up)
// Every set lives by itself: dust in the light cone, a rare lamp buzz-flicker, the tap drip, the cursor blink, the string sway,
// screen glow, the clock's second hand. Each place exports .J (its camera: J.p(x, y, z) -> world px, J.hero(z) -> HERO s at depth z),
// .at (named spots: {x, y, s, cam: [z, fx, fy]} people stand at (x, y) with scale s; cam = a medium framing of it) and .surf (chalk
// surfaces {x0, y0, x1, y1} in world px: pass as chalkText's surface so the fit check runs).
//
// SCREEN DIRECTION: temptations / cost on the LEFT, the hard thing / reward on the RIGHT (the kitchen and couch left of the desk; in the
// room the window and the cost pan left, the reward pan and the string off right; in Result sets the working group right).
//
// home  areas: 'kitchen' | 'desk' (default) | 'hall' | 'doorway' (from the kitchen, through the doorway, across the hall to the desk) |
//       'screen' (the laptop screen face-on). HOME.at: sink, counter, island, fridge, clock, kettle, rack, cupboard, doorway (kitchen side),
//       kitchenMid, desk, seat, laptop, calendar, board, window, couch, lamp, phone, tag, hall, door, bag, tallies, ledge, farSeat, screen.
//       HOME.surf: fridge, cupboard, calendar, board, wall (hallway tally wall), tag, slate (an upright slate by the cup on the desk).
//       HOME.calCell(col 0..6, row 0..4) -> [x, y] of a calendar day (Friday = col 4).
//   state: light (kitchen ceiling light 0..1; default 1 in the kitchen), dishes (0..6 in the sink), tap ('drip' | 'run' | 'off'),
//     rack (plates on the rack, 0..6), clock (hours, e.g. 19.25; the second hand ticks), kettleCup (a cup by the kettle), towel,
//     lamp (desk lamp 0..1), lid (laptop lid 0 shut .. 1 open), screen (glow 0..1), phone (false | true | { glow: 0..1 }), tag (price tag
//     on the lid: false | { turn: 0..1 }), cup ('desk' | 'kettle'), bottle ('fridge' | 'desk'), earbuds, drafts (0..12 pages), timer,
//     slate (upright slate by the cup), chairEmpty (just the chair), couchGlow (0..1), farPoint (the far lit window 0..1),
//     gymBag, stub (chalk stub on the ledge), log (workout log on the hall wall), bulb (hall bulb 0..1), kitchenGlow (cold light
//     spilling from the kitchen, 0..1), lines (screen: grey text lines 0..1), cursor (screen: true), sticky (screen: tallies on a note).
// street  (the block of flats at night): lit ('one' | 'many'), inside(t) (draw inside the hero's window, clipped; default: the hero
//       writing at the desk, the lamp, dishes beyond), STREET.at.window {x, y, w, h, cam}.
// room  (inside the head) areas: 'main' (default) | 'far' (the string's far end in the dark) | 'window' (the left-wall window face-on).
//   state: lamp (0..1), tip (-1 = cost pan down .. 0 level .. 1 reward pan down; ±1 = 14 deg), left / right ([weights] on the pans,
//     bottom first: { label, shape, mark, markCol, s, glow, dark }), leftFace / rightFace (the pan faces: default 'cost' red ✗ /
//     'reward' green ✓; null = bare; or { text, mark, col, t0 }), leftGlow / rightGlow (0..1), dial (needle 0..1; false = no dial),
//     dialGlow, window (0 dark .. 1 lit: phone, couch, fridge), string (true), tug (0..1, the string tightens), rack (false | { used: n (pegs 1..n are empty, a small ✓ under each),
//     hang: [shape | null x5] }), clock (hours | false), far ([weights] in 'far'; default report, dumbbell, exam), farDim (0..1)
//   ROOM.at: scale, pivot, panL, panR (bottom-centre of each pan's load at tip 0), dial, window, string, rack, peg(i), clock, lamp;
//     ROOM.surf: wallL (back wall, left of the lamp: the main chalk area), wallR (back wall right, above the rack: the corner for the
//     tank / battery / gauge), panL / panR (the faces, at tip 0), dial; ROOM.pans(tip) -> { L: {x, y, face}, R: {...} } (live pan spots).
//   ROOM.weight(x, y, s, o): a weight at any spot (y = its bottom): o.shape 'block' | 'dark' | 'cup' | 'earbud' | 'bell' | 'tally' |
//     'page' | 'pebble' | 'report' | 'dumbbell' | 'exam' | 'bottle'; o.label (chalk word on the face), o.mark ('✓'|'✗'|'?'),
//     o.markCol, o.glow (0..1), o.hook (a hook loop on top). s = 1 is 100 px wide.
// lab   areas: 'hall' (default) | 'drawers' | 'doors' | 'rats'. state: strips (0..1), doors ([0..1, 0..1] open), ramp (the rat set:
//     'fork' (default: flat lane left, ramp right) | 'ramp'), bowls. LAB.at: seat(row 0..2, i 0..5), aisle, board, doorL, doorR, fork,
//     flatEnd, rampFoot, rampTop, drawer(c, r); LAB.surf: board, doorL, doorR, drawers, wallR (the hall's right wall, for chalk walls).
// gym   areas: 'floor' (default) | 'lockers'. state: door (0..1 swing), cabinet (0..1 open), open (locker index open), strips.
//     GYM.at: treadmill(i 0..2), desk, cabinet, door, machine, bench(x); GYM.locker(i 0..7) -> its door rect; GYM.surf: doorWall, locker(i).
// wall  = home's hall (the tally wall). desk = two desks under one lamp: DESKS.at.d1 (RIGHT, the one who keeps going), d2 (LEFT, gives up),
//     state: figures1 (finished figures lined up on desk 1), figures2, parts2, chair2Empty; DESKS.surf.board.
const GROUND = 880;                                  // kit compatibility (the Chalk Noir sets use their own floors via .J)
const PLACES = {};
PLACES.blank = function (t, o = {}) { CN.t = t; X.fillStyle = CN.void; X.fillRect(-4000, -4000, 12000, 12000); if (o.back) o.back(t); if (o.cast) o.cast(t); };

// ---------- the set kit: camera, lit boxes, the light pool, cone, dust ----------
function PJ(vx, vy, f, h) { const J = { vx, vy, f, h }; J.p = (x, y, z) => [vx + x * f / z, vy + (h - y) * f / z]; J.k = z => f / z;
  J.hero = z => 1.75 * f / z / 420; J.floorY = z => vy + h * f / z; J.spot = (x, z, camZ = 2.2, dy = -0.9) => { const [sx, sy] = J.p(x, 0, z); return { x: sx, y: sy, s: J.hero(z), cam: camAt(sx, sy + dy * 1.75 * f / z * 0.5, camZ) }; }; return J; }
function camAt(x, y, z) { return [+z.toFixed(2), +(x / 1920).toFixed(4), +(y / 1080).toFixed(4)]; }
function rectOf(J, x0, x1, y0, y1, z) { const a = J.p(x0, y1, z), b = J.p(x1, y0, z); return { x0: a[0], y0: a[1], x1: b[0], y1: b[1] }; }
function buzz(t, seed = 0) { const ph = (t + seed * 3.7) % 12.7; return ph < 0.16 ? 0.8 + 0.2 * Math.abs(Math.sin(ph * 90)) : 1; }       // a rare lamp buzz-flicker
function mkSet(J, lights, amb = 0.1) {
  const S = { J, lights, amb };
  S.k = (x, y, z) => { let v = amb; for (const L of lights) { const on = L.on ?? 1; if (on <= 0) continue; const d = Math.hypot(x - L.x, (y - L.y) * 0.75, z - L.z); v += on * (L.i ?? 1) * Math.pow(clamp(1 - d / L.r), 1.6); } return Math.min(1.2, v); };
  S.quad = (pts3, col, kk, edge = 1.4) => { const pts = pts3.map(p => J.p(...p)); P(pts); X.fillStyle = shade(col, kk); X.fill(); if (edge) { X.lineWidth = edge; X.strokeStyle = CN.ink; X.lineJoin = 'round'; X.stroke(); } return pts; };
  S.box = (x0, x1, y0, y1, z0, z1, col, o = {}) => {   // a lit box: top / sides / front faces that face the camera
    const kc = S.k((x0 + x1) / 2, y1 + 0.2, z0), e = o.edge ?? 1.4, top = o.top || col, side = o.side || col;
    if (y1 < J.h && !o.noTop) S.quad([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], top, kc * (o.topK ?? 1.2), e);
    if (y0 > J.h) S.quad([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], side, kc * 0.5, e);
    if (x0 > 0) S.quad([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], side, S.k(x0, (y0 + y1) / 2, (z0 + z1) / 2) * 0.62, e);
    if (x1 < 0) S.quad([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], side, S.k(x1, (y0 + y1) / 2, (z0 + z1) / 2) * 0.62, e);
    if (!o.noFront) S.quad([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], o.front || col, S.k((x0 + x1) / 2, (y0 + y1) / 2, z0 - 0.3) * (o.frontK ?? 0.9), e);
  };
  S.shadow = (x, z, w, a = 0.55) => { const [sx, sy] = J.p(x, 0, z); contactShadow(sx, sy, w * J.k(z), a); };
  return S;
}
// the room shell: back wall, floor, ceiling, side walls (graphite), then the darkness with one hole per light (cached mask)
function shell(S, hw, ceil, zb, cols = {}) {
  const J = S.J, zn = 0.35, p = J.p, k = S.k;
  const fl = cols.floor || '#2A2B30', wl = cols.wall || CN.wall, cl = cols.ceil || CN.graphite;
  X.fillStyle = CN.void; X.fillRect(-300, -200, 2520, 1480);
  const quad = (pts, col, kk) => { P(pts.map(q => p(...q))); X.fillStyle = shade(col, kk); X.fill(); };
  quad([[-hw, 0, zb], [hw, 0, zb], [hw, 0, zn], [-hw, 0, zn]], fl, 1);
  quad([[-hw, ceil, zb], [hw, ceil, zb], [hw, ceil, zn], [-hw, ceil, zn]], cl, 0.8);
  quad([[-hw, 0, zb], [-hw, ceil, zb], [-hw, ceil, zn], [-hw, 0, zn]], wl, 0.85);
  quad([[hw, 0, zb], [hw, ceil, zb], [hw, ceil, zn], [hw, 0, zn]], wl, 0.85);
  quad([[-hw, 0, zb], [hw, 0, zb], [hw, ceil, zb], [-hw, ceil, zb]], wl, 1);
  X.save(); X.lineWidth = 1.5; X.strokeStyle = CN.ink; for (const q of [[-hw, 0], [hw, 0], [-hw, ceil], [hw, ceil]]) { P([p(q[0], q[1], zb), p(q[0], q[1], zn)], false); X.stroke(); }
  P([p(-hw, 0, zb), p(hw, 0, zb), p(hw, ceil, zb), p(-hw, ceil, zb)]); X.stroke(); X.restore();
  if (cols.boards) { X.save(); X.globalAlpha = 0.22; X.strokeStyle = '#101013'; X.lineWidth = 1.5;            // floor boards / tiles receding to the vanishing point
    for (let x = -hw; x <= hw + 1e-6; x += cols.boards) { P([p(x, 0, zb), p(x, 0, zn)], false); X.stroke(); }
    if (cols.tiles) for (let z = zb; z > 1; z -= cols.tiles) { P([p(-hw, 0, z), p(hw, 0, z)], false); X.stroke(); } X.restore(); }
}
const DMC = new Map();
function darkness(key, holes, a = 0.94) {   // near-black everywhere except soft elliptical holes around each light (world px)
  let c = DMC.get(key); if (!c) { c = document.createElement('canvas'); c.width = 1110; c.height = 640; const q = c.getContext('2d'); q.scale(0.5, 0.5); q.translate(150, 100);
    q.fillStyle = `rgba(6,6,8,${a})`; q.fillRect(-150, -100, 2220, 1280); q.globalCompositeOperation = 'destination-out';
    for (const h of holes) { q.save(); q.translate(h.x, h.y); q.scale(1, h.ry / h.rx); const g = q.createRadialGradient(0, 0, 0, 0, 0, h.rx);
      g.addColorStop(0, `rgba(0,0,0,${h.s ?? 1})`); g.addColorStop(0.45, `rgba(0,0,0,${0.6 * (h.s ?? 1)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(-h.rx, -h.rx, 2 * h.rx, 2 * h.rx); q.restore(); }
    if (DMC.size > 60) DMC.delete(DMC.keys().next().value); DMC.set(key, c); }
  X.drawImage(c, -150, -100, 2220, 1280);
}
function glow(x, y, r, rgb, a, sy = 1) { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; X.translate(x, y); X.scale(1, sy); const g = X.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.5, `rgba(${rgb},${a * 0.35})`); g.addColorStop(1, `rgba(${rgb},0)`); X.fillStyle = g; X.fillRect(-r, -r, 2 * r, 2 * r); X.restore(); }
function cone(ax, ay, w0, bx, by, rx, rgb, a, t, nDust = 36, seed = 1) {   // a soft light cone from the lamp (ax, ay) to the floor ellipse, with dust drifting in it
  if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) { const sp = 1 - i * 0.16; P([[ax - w0 * sp, ay], [ax + w0 * sp, ay], [bx + rx * sp, by], [bx - rx * sp, by]]);
    const g = X.createLinearGradient(0, ay, 0, by); g.addColorStop(0, `rgba(${rgb},${a * 0.05})`); g.addColorStop(1, `rgba(${rgb},${a * 0.02})`); X.fillStyle = g; X.fill(); }
  for (let i = 0; i < nDust; i++) { const u = (rnd(i * 7 + seed) + t * (0.012 + 0.02 * rnd(i + seed)) ) % 1, v = Math.sin(t * (0.2 + rnd(i * 3) * 0.3) + i) * 0.85;
    const y = lerp(ay, by, u), half = lerp(w0, rx, u), x = lerp(ax, bx, u) + v * half * 0.9, tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.7);
    X.fillStyle = `rgba(${rgb},${a * (0.18 + 0.3 * tw) * Math.sin(u * Math.PI)})`; const s = 1.3 + rnd(i * 11) * 2.2; X.fillRect(x, y, s, s); }
  X.restore(); }
function hook(o, name, t) { if (o[name]) { X.save(); o[name](t); X.restore(); } }
const W2L = '255,238,210', COLD = '222,232,240', NEUT = '236,236,234';

// =====================================================================================================================================
// HOME
// =====================================================================================================================================
const HOME = { at: {}, surf: {}, J: {} };
HOME.J.kitchen = PJ(960, 390, 1000, 1.6); HOME.J.desk = PJ(960, 400, 1000, 1.3); HOME.J.hall = PJ(960, 400, 1000, 1.5); HOME.J.doorway = PJ(960, 420, 1000, 1.55);
(() => { const K = HOME.J.kitchen, D = HOME.J.desk, Hh = HOME.J.hall, a = HOME.at, s = HOME.surf;
  const tag = (o, area) => Object.assign(o, { area });
  a.sink = tag(K.spot(-1.05, 4.15, 2.3), 'kitchen'); a.island = tag(K.spot(-0.55, 4.15, 1.6), 'kitchen'); a.counter = tag(K.spot(-2.3, 4.15, 2.2), 'kitchen');
  a.kitchenMid = tag(K.spot(0.1, 2.7, 1.0, -0.3), 'kitchen');
  const fr = rectOf(K, 1.72, 2.68, 0.06, 1.36, 4.3); s.fridge = { x0: fr.x0 + 6, y0: fr.y0 + 6, x1: fr.x1 - 6, y1: fr.y1 - 6 };
  a.fridge = tag({ x: (fr.x0 + fr.x1) / 2, y: K.floorY(4.0), s: K.hero(4.0), cam: camAt((fr.x0 + fr.x1) / 2, (fr.y0 + fr.y1) / 2 - 20, 2.4) }, 'kitchen');
  const cl = K.p(0.95, 2.0, 5.2); a.clock = tag({ x: cl[0], y: cl[1], r: 0.17 * K.k(5.2), cam: camAt(cl[0], cl[1], 6) }, 'kitchen');
  const ke = K.p(0.95, 0.92, 4.85); a.kettle = tag({ x: ke[0], y: ke[1], cam: camAt(ke[0], ke[1] - 30, 4) }, 'kitchen');
  const rk = K.p(0, 1.55, 5.15); a.rack = tag({ x: rk[0], y: rk[1], cam: camAt(rk[0], rk[1], 5) }, 'kitchen');
  const cb = rectOf(K, 0.02, 0.76, 0.1, 0.86, 3.0); s.cupboard = { x0: cb.x0 + 8, y0: cb.y0 + 8, x1: cb.x1 - 8, y1: cb.y1 - 8 }; a.cupboard = tag({ x: (cb.x0 + cb.x1) / 2, y: (cb.y0 + cb.y1) / 2, cam: camAt((cb.x0 + cb.x1) / 2, (cb.y0 + cb.y1) / 2, 2.8) }, 'kitchen');
  const dw = K.p(3.6, 1.0, 3.8); a.doorway = tag({ x: dw[0], y: dw[1], cam: camAt(dw[0] - 120, dw[1], 1.8) }, 'kitchen');
  a.desk = tag(D.spot(0, 4.55, 1.7, -0.2), 'desk'); a.seat = tag(D.spot(0, 4.55, 2.6, -1.05), 'desk');
  const lp = D.p(0, 0.9, 3.6); a.laptop = tag({ x: lp[0], y: lp[1], cam: camAt(lp[0], lp[1] - 60, 2.8) }, 'desk');
  const ca = rectOf(D, -2.45, -1.55, 1.0, 1.95, 5.2); s.calendar = { x0: ca.x0 + 4, y0: ca.y0 + 26, x1: ca.x1 - 4, y1: ca.y1 - 4 }; a.calendar = tag({ x: (ca.x0 + ca.x1) / 2, y: (ca.y0 + ca.y1) / 2, cam: camAt((ca.x0 + ca.x1) / 2, (ca.y0 + ca.y1) / 2, 4.6) }, 'desk');
  HOME.calCell = (c, r) => { const R = s.calendar, w = (R.x1 - R.x0) / 7, h = (R.y1 - R.y0) / 5; return [R.x0 + (c + 0.5) * w, R.y0 + (r + 0.5) * h]; };
  const bo = rectOf(D, -1.35, 0.05, 1.5, 2.3, 5.2); s.board = { x0: bo.x0 + 10, y0: bo.y0 + 10, x1: bo.x1 - 10, y1: bo.y1 - 10 }; a.board = tag({ x: (bo.x0 + bo.x1) / 2, y: (bo.y0 + bo.y1) / 2, cam: camAt((bo.x0 + bo.x1) / 2, (bo.y0 + bo.y1) / 2, 3.6) }, 'desk');
  const wi = rectOf(D, 0.25, 1.95, 0.95, 2.15, 5.2); a.window = tag({ x: (wi.x0 + wi.x1) / 2, y: (wi.y0 + wi.y1) / 2, cam: camAt((wi.x0 + wi.x1) / 2, (wi.y0 + wi.y1) / 2, 3.2) }, 'desk');
  a.couch = tag(D.spot(-2.45, 4.4, 2.6, -0.3), 'desk'); const lm = D.p(-1.05, 1.0, 3.72); a.lamp = tag({ x: lm[0], y: lm[1], cam: camAt(lm[0], lm[1], 3.5) }, 'desk');
  const ph = D.p(0.66, 0.745, 3.6); a.phone = tag({ x: ph[0], y: ph[1], cam: camAt(ph[0], ph[1], 5) }, 'desk');
  const tg = D.p(0.13, 0.84, 3.5); a.tag = tag({ x: tg[0], y: tg[1], cam: camAt(tg[0], tg[1], 5) }, 'desk'); s.tag = { x0: tg[0] - 26, y0: tg[1] - 4, x1: tg[0] + 26, y1: tg[1] + 30 };
  const sl = rectOf(D, 0.86, 1.22, 0.76, 1.0, 3.45); s.slate = { x0: sl.x0 + 3, y0: sl.y0 + 3, x1: sl.x1 - 3, y1: sl.y1 - 3 };
  a.hall = tag(Hh.spot(-0.6, 3.4, 1.4, -0.5), 'hall'); a.door = tag(Hh.spot(1.85, 3.7, 2.2, -0.9), 'hall'); a.bag = tag(Hh.spot(1.0, 3.9, 3.2, -0.2), 'hall');
  const wr = rectOf(Hh, -2.6, 1.15, 1.1, 2.35, 4.2); s.wall = { x0: wr.x0, y0: wr.y0, x1: wr.x1, y1: wr.y1 };
  const ta = Hh.p(-2.25, 1.38, 4.2); a.tallies = tag({ x: ta[0], y: ta[1], h: 0.24 * Hh.k(4.2), cam: camAt(ta[0] + 260, ta[1] - 40, 2.6) }, 'hall');
  const le = Hh.p(0.55, 1.06, 4.12); a.ledge = tag({ x: le[0], y: le[1], cam: camAt(le[0], le[1] - 40, 4) }, 'hall');
  a.farSeat = tag(HOME.J.doorway.spot(0, 6.7, 3.2, -1.2), 'doorway'); a.screen = tag({ x: 960, y: 540, cam: [1, 0.5, 0.5] }, 'screen');
})();
PLACES.home = function (t, o = {}) { CN.t = t; const area = o.area || 'desk';
  ({ kitchen: homeKitchen, desk: homeDesk, hall: homeHall, doorway: homeDoorway, screen: homeScreen }[area] || homeDesk)(t, o); };
PLACES.wall = function (t, o = {}) { PLACES.home(t, { ...o, area: 'hall' }); };

function homeKitchen(t, o) {
  const J = HOME.J.kitchen, on = (o.light ?? 1) * buzz(t, 1), L = { x: -0.4, y: 2.3, z: 3.5, r: 4.6, on, i: 1.0 }, S = mkSet(J, [L], 0.12), p = J.p, zb = 5.2;
  shell(S, 3.6, 2.6, zb, { floor: '#2C2D31', boards: 0.6, tiles: 0.6 });
  const pool = p(L.x, 0, L.z), pw = p(L.x, 1.4, zb); darkness('k' + Math.round(on * 10), [{ x: pool[0], y: pool[1] - 60, rx: 820 * on + 10, ry: 380, s: on }, { x: pw[0], y: pw[1], rx: 700 * on + 10, ry: 420, s: 0.8 * on }]);
  // the doorway in the right wall (to the hall): dark, the desk lamp's warm glow far beyond
  S.quad([[3.6, 0, 3.3], [3.6, 2.1, 3.3], [3.6, 2.1, 4.3], [3.6, 0, 4.3]], CN.void, 1);
  const dg = p(3.6, 0.9, 3.8); glow(dg[0] - 10, dg[1], 90, W2L, 0.10 * (o.deskLamp ?? 1));
  S.quad([[3.6, 2.1, 3.3], [3.6, 2.2, 3.3], [3.6, 2.2, 4.3], [3.6, 2.1, 4.3]], CN.slate, S.k(3.6, 2.1, 3.8));
  // upper cabinets, plate rack, wall clock
  for (let i = 0; i < 3; i++) { const x0 = -3.4 + i * 0.84; S.box(x0, x0 + 0.8, 1.55, 2.3, 4.85, 5.2, '#303136', { noTop: true }); const hk = p(x0 + 0.72, 1.62, 4.85); line(hk[0], hk[1], hk[0], hk[1] - 14, 3, shade(CN.grey, S.k(x0, 1.6, 4.85)));}
  const rkL = S.k(0, 1.5, 5.1); S.quad([[-0.62, 1.33, 5.12], [0.62, 1.33, 5.12], [0.62, 1.36, 5.0], [-0.62, 1.36, 5.0]], CN.grey, rkL);
  for (let i = 0; i < (o.rack ?? 5); i++) { const c = p(-0.5 + i * 0.22, 1.55, 5.08); X.save(); X.translate(c[0], c[1]); ell(0, 0, 9, 34); X.fillStyle = shade('#B9B5AD', rkL); X.fill(); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.stroke(); ell(0, 0, 5, 22); X.strokeStyle = shade('#8E8B85', rkL); X.stroke(); X.restore(); }
  for (let i = 0; i < 7; i++) { const a = p(-0.62 + i * 0.207, 1.33, 5.06), b = p(-0.62 + i * 0.207, 1.78, 5.1); line(a[0], a[1], b[0], b[1], 1.5, shade(CN.grey, rkL)); }
  { const c = HOME.at.clock, r = c.r, kk = S.k(0.95, 2.0, 5.1), hrs = o.clock ?? 19.0, ss = Math.floor(t) % 60;
    circ(c.x, c.y, r + 3); X.fillStyle = shade(CN.slate, kk); X.fill(); circ(c.x, c.y, r); X.fillStyle = shade('#8A8780', kk); X.fill(); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; line(c.x + Math.cos(a) * r * 0.78, c.y + Math.sin(a) * r * 0.78, c.x + Math.cos(a) * r * 0.9, c.y + Math.sin(a) * r * 0.9, 1.5, '#26262A'); }
    const hand = (a, l, w) => line(c.x, c.y, c.x + Math.sin(a) * r * l, c.y - Math.cos(a) * r * l, w, '#26262A');
    hand((hrs % 12) / 12 * 6.283, 0.5, 3); hand((hrs % 1) * 6.283, 0.78, 2); hand(ss / 60 * 6.283 + (o.clockSec ?? 0), 0.82, 1); }
  // back counter, kettle, cup, fridge
  S.box(-3.6, 1.62, 0, 0.92, 4.55, 5.2, '#2E2F34', { top: CN.counter });
  for (let i = 0; i < 7; i++) { const x0 = -3.55 + i * 0.74, a = p(x0, 0.82, 4.55), b = p(x0 + 0.7, 0.1, 4.55); X.lineWidth = 1.2; X.strokeStyle = CN.ink; X.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  { const kk = S.k(0.95, 1, 4.85), c = p(0.95, 0.92, 4.85), sc = J.k(4.85); X.save(); X.translate(c[0], c[1]); X.scale(sc / 200, sc / 200);
    P([[-24, 0], [24, 0], [20, -46], [-20, -46]]); X.fillStyle = shade('#55565C', kk); X.fill(); X.lineWidth = 3; X.strokeStyle = CN.ink; X.stroke(); rr(-12, -52, 24, 8, 3); X.fill();
    P([[20, -38], [36, -46], [24, -26]]); X.fill(); X.beginPath(); X.arc(-22, -24, 12, Math.PI * 0.5, Math.PI * 1.5); X.stroke(); X.restore();
    if (o.kettleCup || o.cup === 'kettle') homeCup(S, J, 0.55, 0.92, 4.75); }
  S.box(1.72, 2.68, 0, 1.95, 4.3, 5.2, '#55565C');
  { const kk = S.k(2.2, 1, 4.3), a = p(1.72, 1.39, 4.29), b = p(2.68, 1.39, 4.29); line(a[0], a[1], b[0], b[1], 2, CN.ink); const h1 = p(1.8, 1.3, 4.28), h2 = p(1.8, 0.95, 4.28), h3 = p(1.8, 1.82, 4.28), h4 = p(1.8, 1.5, 4.28);
    line(h1[0], h1[1], h2[0], h2[1], 5, shade('#8A8780', kk)); line(h3[0], h3[1], h4[0], h4[1], 5, shade('#8A8780', kk)); }
  if (o.bottle === 'fridge') homeBottle(S, J, 2.2, 1.95, 4.75);
  hook(o, 'props', t);
  // the island with the sink (people at the sink stand behind it: behind())
  cone(...p(L.x, 2.28, L.z), 40, ...p(L.x, 0, L.z), 420, COLD, 0.9 * on, t, 30, 3);
  { const sh = p(L.x, 2.32, L.z); X.save(); X.translate(sh[0], sh[1]); P([[-38, 0], [38, 0], [22, -34], [-22, -34]]); X.fillStyle = '#3A3B40'; X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke(); line(0, -34, 0, -300, 2, '#202125');
    ell(0, 2, 30, 6); X.fillStyle = `rgba(240,244,246,${0.9 * on})`; X.fill(); X.restore(); glow(sh[0], sh[1] + 4, 90, COLD, 0.35 * on); }
  hook(o, 'back', t);
  hook(o, 'behind', t);
  S.box(-1.9, 0.8, 0, 0.95, 3.0, 3.75, '#34353A', { top: '#4E4F55' });
  for (let i = 0; i < 3; i++) { const x0 = [-1.85, -0.9, 0.02][i], x1 = [-0.95, -0.05, 0.76][i], a = p(x0, 0.86, 3.0), b = p(x1, 0.1, 3.0); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const hk = p(x1 - 0.06, 0.78, 3.0); line(hk[0], hk[1], hk[0], hk[1] + 22, 4, shade(CN.grey, S.k(x1, 0.8, 3))); }
  { const kk = S.k(-1.05, 0.95, 3.4); S.quad([[-1.45, 0.951, 3.15], [-0.65, 0.951, 3.15], [-0.65, 0.951, 3.6], [-1.45, 0.951, 3.6]], '#1E1F23', 1.0);
    const n = o.dishes ?? 0; for (let i = 0; i < n; i++) { const c = p(-1.25 + (i % 3) * 0.2, 0.96 + Math.floor(i / 3) * 0.05, 3.42 - (i % 2) * 0.1); X.save(); X.translate(c[0], c[1] - 6);
      ell(0, 0, 44 - (i % 3) * 6, 11); X.fillStyle = shade(i % 2 ? '#B9B5AD' : '#A8A49C', kk); X.fill(); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.stroke(); ell(0, -2, 26, 6); X.strokeStyle = shade('#77746E', kk); X.stroke(); X.restore(); }
    const b = p(-1.05, 0.95, 3.68), top = p(-1.05, 1.32, 3.68), sp = p(-1.05, 1.24, 3.48), kc = shade('#8A8780', kk);
    X.save(); X.lineCap = 'round'; X.strokeStyle = kc; X.lineWidth = 7; X.beginPath(); X.moveTo(b[0], b[1]); X.lineTo(top[0], top[1]); X.quadraticCurveTo(sp[0], top[1] - 10, sp[0], sp[1]); X.stroke(); X.restore();
    const tap = o.tap ?? 'drip', fy = p(-1.05, 0.96, 3.48)[1];
    if (tap === 'run') { X.save(); X.globalAlpha = 0.6; for (let i = 0; i < 3; i++) line(sp[0] + (i - 1) * 2 + Math.sin(t * 30 + i) * 1.5, sp[1] + 2, sp[0] + (i - 1) * 2, fy, 2, '#C9D0D4'); X.restore(); }
    else if (tap === 'drip') { const ph = (t % 1.7) / 1.7; if (ph < 0.25) { circ(sp[0], sp[1] + 3, 3 * (ph / 0.25)); X.fillStyle = '#C9D0D4'; X.fill(); }
      else if (ph < 0.45) { const u = (ph - 0.25) / 0.2; ell(sp[0], lerp(sp[1] + 4, fy, u * u), 2.4, 4); X.fillStyle = '#C9D0D4'; X.fill(); }
      else if (ph < 0.55) { X.save(); X.globalAlpha = 1 - (ph - 0.45) / 0.1; ell(sp[0], fy, 10 * (ph - 0.43) / 0.12, 2); X.strokeStyle = '#C9D0D4'; X.lineWidth = 1.2; X.stroke(); X.restore(); } } }
  hook(o, 'cast', t); hook(o, 'front', t);
}
function homeCup(S, J, x, y, z, steam = true) { const c = J.p(x, y, z), sc = J.k(z) / 200, kk = S.k(x, y + 0.2, z); X.save(); X.translate(c[0], c[1]); X.scale(sc, sc);
  P([[-14, 0], [14, 0], [17, -30], [-17, -30]]); X.fillStyle = shade('#B9B5AD', kk); X.fill(); X.lineWidth = 2.5; X.strokeStyle = CN.ink; X.stroke(); X.beginPath(); X.arc(19, -16, 8, -1.4, 1.4); X.stroke();
  if (steam) { X.globalAlpha = 0.35; for (let i = 0; i < 2; i++) { X.beginPath(); for (let j = 0; j <= 10; j++) X.lineTo(-5 + i * 10 + Math.sin(CN.t * 2 + j * 0.7 + i) * 4, -34 - j * 5); X.strokeStyle = CN.chalk; X.lineWidth = 2; X.stroke(); } }
  X.restore(); }
function homeBottle(S, J, x, y, z) { const c = J.p(x, y, z), sc = J.k(z) / 200, kk = S.k(x, y + 0.3, z); X.save(); X.translate(c[0], c[1]); X.scale(sc, sc);
  P([[-12, 0], [12, 0], [12, -44], [5, -54], [5, -70], [-5, -70], [-5, -54], [-12, -44]]); X.fillStyle = shade('#6E6F75', kk); X.fill(); X.lineWidth = 2.5; X.strokeStyle = CN.ink; X.stroke();
  P([[-13, -10], [13, -10], [13, -36], [-13, -36]]); X.fillStyle = shade('#8E8B85', kk); X.fill(); line(0, -36, 6, -48, 2, shade('#B9B5AD', kk)); X.restore(); }

function homeDesk(t, o) {
  const J = HOME.J.desk, on = (o.lamp ?? 1) * buzz(t, 2), scr = o.screen ?? (o.lid ?? 1) > 0.5 ? (o.screen ?? 0.8) : 0;
  const L = { x: -1.0, y: 1.1, z: 3.72, r: 3.2, on, i: 1.1 }, LS = { x: 0, y: 1.0, z: 3.9, r: 1.6, on: scr * 0.6, i: 1 }, S = mkSet(J, [L, LS], 0.07), p = J.p, zb = 5.2, hw = 3.2;
  shell(S, hw, 2.6, zb, { floor: '#2B2C30', boards: 0.35 });
  const pl = p(L.x + 0.2, 0.74, L.z), pwl = p(L.x, 1.4, zb); darkness('d' + Math.round(on * 10) + Math.round(scr * 4), [{ x: pl[0] + 40, y: pl[1], rx: 780 * on + 10, ry: 420, s: on }, { x: pwl[0], y: pwl[1], rx: 520 * on + 10, ry: 380, s: 0.8 * on }, { x: 960, y: 520, rx: 300 * scr + 10, ry: 260, s: 0.4 * scr }]);
  // the window: night, far blocks of flats, one tiny far lit point
  { const a = p(0.25, 2.15, zb), b = p(1.95, 0.95, zb), w = b[0] - a[0], h = b[1] - a[1]; const g = X.createLinearGradient(0, a[1], 0, b[1]); g.addColorStop(0, '#0C0D10'); g.addColorStop(1, '#17181C'); X.fillStyle = g; X.fillRect(a[0], a[1], w, h);
    X.save(); X.beginPath(); X.rect(a[0], a[1], w, h); X.clip(); X.fillStyle = '#08080A';
    for (const [x0, x1, y0] of [[0.02, 0.3, 0.42], [0.34, 0.55, 0.3], [0.6, 0.95, 0.5]]) X.fillRect(a[0] + x0 * w, a[1] + y0 * h, (x1 - x0) * w, h);
    for (let i = 0; i < 9; i++) { const x = a[0] + (0.06 + rnd(i) * 0.86) * w, y = a[1] + (0.55 + rnd(i * 3) * 0.4) * h; X.fillStyle = `rgba(200,190,170,${0.08 + 0.1 * rnd(i * 5)})`; X.fillRect(x, y, 4, 5); }
    const fp = [a[0] + 0.78 * w, a[1] + 0.62 * h]; X.fillStyle = `rgba(236,226,200,${0.75 * (o.farPoint ?? 0.6)})`; X.fillRect(fp[0], fp[1], 5, 6); glow(fp[0] + 2, fp[1] + 3, 16, W2L, 0.25 * (o.farPoint ?? 0.6));
    X.restore(); const fr = shade('#55565C', S.k(1.1, 1.5, zb)); X.lineWidth = 7; X.strokeStyle = fr; X.strokeRect(a[0], a[1], w, h); line(a[0] + w / 2, a[1], a[0] + w / 2, b[1], 5, fr); line(a[0], a[1] + h * 0.45, b[0], a[1] + h * 0.45, 5, fr);
    S.quad([[0.18, 0.9, zb], [2.02, 0.9, zb], [2.02, 0.95, zb - 0.12], [0.18, 0.95, zb - 0.12]], CN.slate, S.k(1, 0.9, zb) * 1.2); }
  // the slate calendar, the board over the desk
  { const R = rectOf(J, -2.45, -1.55, 1.0, 1.95, zb), kk = S.k(-2.0, 1.5, zb); X.fillStyle = shade('#55565C', kk); X.fillRect(R.x0 - 4, R.y0 - 4, R.x1 - R.x0 + 8, R.y1 - R.y0 + 8); X.fillStyle = '#1B1C1F'; X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0);
    X.fillStyle = shade('#3A3B40', kk); X.fillRect(R.x0, R.y0, R.x1 - R.x0, 22); const C = HOME.surf.calendar;
    X.save(); X.globalAlpha = 0.28; for (let i = 1; i < 7; i++) line(C.x0 + i * (C.x1 - C.x0) / 7, C.y0, C.x0 + i * (C.x1 - C.x0) / 7, C.y1, 1, CN.chalk); for (let j = 1; j < 5; j++) line(C.x0, C.y0 + j * (C.y1 - C.y0) / 5, C.x1, C.y0 + j * (C.y1 - C.y0) / 5, 1, CN.chalk); X.restore();
    const hk = p(-2.0, 2.0, zb); line(hk[0], R.y0 - 4, hk[0], hk[1], 1.5, '#55565C'); }
  { const R = rectOf(J, -1.35, 0.05, 1.5, 2.3, zb), kk = S.k(-0.65, 1.8, zb); X.fillStyle = shade('#4A4B51', kk); X.fillRect(R.x0 - 7, R.y0 - 7, R.x1 - R.x0 + 14, R.y1 - R.y0 + 14); X.fillStyle = '#1D1E21'; X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0);
    X.save(); X.globalAlpha = 0.07; for (let i = 0; i < 5; i++) { X.fillStyle = CN.chalk; ell(R.x0 + (0.2 + rnd(i + 40) * 0.6) * (R.x1 - R.x0), R.y0 + (0.2 + rnd(i + 50) * 0.6) * (R.y1 - R.y0), 40, 9); X.fill(); } X.restore(); }
  // the couch (screen-left, the pull): side-on against the left wall, its glow
  { const kk = 0.55; S.box(-2.95, -2.05, 0, 0.45, 3.9, 5.0, '#3A3B41', { top: '#45464C' }); S.box(-2.95, -2.75, 0.45, 0.88, 3.9, 5.0, '#3A3B41'); S.box(-2.95, -2.05, 0.45, 0.62, 3.75, 3.9, '#3A3B41');
    glow(...p(-2.45, 0.6, 4.4), 160, '232,188,92', 0.12 * (o.couchGlow ?? 0)); }
  // the chair behind the desk
  S.box(-0.32, 0.32, 0.44, 0.5, 4.4, 4.8, '#232428'); S.box(-0.3, 0.3, 0.5, 1.02, 4.8, 4.86, '#2A2B2F');
  hook(o, 'props', t); cone(...p(L.x + 0.05, 1.08, L.z), 18, ...p(L.x + 0.2, 0.745, L.z - 0.05), 250, W2L, 1.2 * on, t, 22, 5);
  hook(o, 'back', t); hook(o, 'behind', t);
  if (scr > 0 && !o.chairEmpty) glow(...p(0, 1.18, 4.5), 130, COLD, 0.16 * scr);
  // the desk, the lamp, the laptop (its back to us: the hero sits behind it facing the camera), the desk things
  S.box(-1.5, 1.5, 0.7, 0.75, 3.35, 4.05, '#3A3B40', { top: '#56575D', topK: 1.0 }); S.box(-1.45, 1.45, 0.28, 0.7, 3.37, 3.4, '#26272B');
  for (const x of [-1.45, 1.4]) S.box(x, x + 0.05, 0, 0.7, 3.37, 3.42, '#26272B');
  { const b = p(-1.15, 0.75, 3.8), a1 = p(-1.12, 1.12, 3.78), h = p(-1.0, 1.12, 3.72), kk = S.k(-1.1, 1, 3.7); X.save(); ell(b[0], b[1], 24, 6); X.fillStyle = '#3A3B40'; X.fill();
    X.lineCap = 'round'; X.strokeStyle = '#4A4B51'; X.lineWidth = 6; X.beginPath(); X.moveTo(b[0], b[1]); X.lineTo(a1[0], a1[1]); X.lineTo(h[0], h[1]); X.stroke();
    X.translate(h[0], h[1]); X.rotate(0.35); P([[-22, -6], [22, -6], [34, 26], [-34, 26]]); X.fillStyle = shade('#55565C', kk); X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke();
    ell(0, 26, 34, 6); X.fillStyle = `rgba(255,240,215,${on})`; X.fill(); X.restore(); glow(h[0] + 10, h[1] + 30, 80, W2L, 0.4 * on); }
  { const lid = o.lid ?? 1, kk = S.k(0, 0.8, 3.6); S.quad([[-0.2, 0.752, 3.6], [0.2, 0.752, 3.6], [0.2, 0.752, 3.86], [-0.2, 0.752, 3.86]], '#4E4F55', kk * 1.1);
    const tz = lerp(3.86, 3.56, lid), ty = lerp(0.765, 0.97, lid), q = S.quad([[-0.2, 0.752, 3.6], [0.2, 0.752, 3.6], [0.2, ty, tz], [-0.2, ty, tz]], '#3E3F45', kk);
    if (scr > 0 && lid > 0.3) { X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = `rgba(${COLD},${0.35 * scr})`; X.lineWidth = 3; P(q); X.stroke(); X.restore(); }
    if (o.tag) { const top = p(0.15, ty, tz), tg = HOME.at.tag, tu = o.tag.turn ?? 0, sw = Math.sin(t * 1.3) * 2 * (1 - tu); line(top[0], top[1], tg.x + sw, tg.y, 1.2, CN.chalk);
      X.save(); X.translate(tg.x + sw, tg.y); X.scale(Math.cos(tu * Math.PI) * 0.9 + 0.1 * Math.sign(Math.cos(tu * Math.PI) || 1), 1); P([[-22, 4], [0, -2], [22, 4], [22, 30], [-22, 30]]); X.fillStyle = shade('#B9B5AD', S.k(0.2, 0.9, 3.5)); X.fill(); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.stroke(); circ(0, 5, 2.5); X.fillStyle = '#1D1E21'; X.fill(); X.restore(); } }
  if (o.phone) { const g = o.phone.glow ?? 0.8, c = p(0.66, 0.752, 3.6), kk = S.k(0.66, 0.8, 3.6); S.quad([[0.58, 0.753, 3.5], [0.74, 0.753, 3.5], [0.74, 0.753, 3.72], [0.58, 0.753, 3.72]], '#26272B', kk);
    if (g > 0) { S.quad([[0.595, 0.754, 3.51], [0.725, 0.754, 3.51], [0.725, 0.754, 3.71], [0.595, 0.754, 3.71]], '#E8BC5C', 0.55 + 0.35 * g, 0); glow(c[0], c[1] - 6, 70, '232,188,92', 0.2 * g); } }
  if (o.cup === 'desk') homeCup(S, J, 0.55, 0.75, 3.5); if (o.bottle === 'desk') homeBottle(S, J, -0.62, 0.75, 3.55);
  if (o.earbuds) { const c = p(0.42, 0.752, 3.75); X.save(); X.translate(c[0], c[1]); for (const dx of [-7, 7]) { ell(dx, -3, 5, 4); X.fillStyle = '#ECE8DF'; X.fill(); X.lineWidth = 1; X.strokeStyle = CN.stone; X.stroke(); } X.restore(); }
  if (o.drafts) { const kk = S.k(1.1, 0.8, 3.6); for (let i = 0; i < o.drafts; i++) S.quad([[0.92 + rnd(i) * 0.03, 0.752 + i * 0.012, 3.5], [1.3 + rnd(i + 1) * 0.03, 0.752 + i * 0.012, 3.5], [1.32, 0.752 + i * 0.012, 3.8], [0.94, 0.752 + i * 0.012, 3.8]], '#B9B5AD', kk * (0.85 + 0.15 * (i % 2)), 1); }
  if (o.timer) { const c = p(-0.62, 0.75, 3.5), sc = J.k(3.5) / 200, a = t * 0.5; X.save(); X.translate(c[0], c[1] - 18 * sc); circ(0, 0, 18 * sc); X.fillStyle = shade('#8A8780', S.k(-0.6, 0.8, 3.5)); X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke(); line(0, 0, Math.sin(a) * 13 * sc, -Math.cos(a) * 13 * sc, 2, '#26262A'); X.restore(); }
  if (o.slate) { const R = rectOf(J, 0.86, 1.22, 0.76, 1.0, 3.45); X.fillStyle = shade('#4A4B51', S.k(1, 0.9, 3.4)); X.fillRect(R.x0 - 4, R.y0 - 4, R.x1 - R.x0 + 8, R.y1 - R.y0 + 8); X.fillStyle = '#1D1E21'; X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0); }
  hook(o, 'cast', t); hook(o, 'front', t);
}
function homeHall(t, o) {
  const J = HOME.J.hall, on = (o.bulb ?? 1) * buzz(t, 3), L = { x: -0.4, y: 2.3, z: 3.5, r: 3.6, on, i: 1.05 }, S = mkSet(J, [L], 0.09), p = J.p, zb = 4.2;
  shell(S, 3.0, 2.55, zb, { floor: '#2B2C30', boards: 0.3 });
  const pf = p(L.x, 0, L.z), pw = p(L.x, 1.5, zb); darkness('h' + Math.round(on * 10), [{ x: pf[0], y: pf[1] - 40, rx: 760 * on + 10, ry: 300, s: on }, { x: pw[0], y: pw[1], rx: 800 * on + 10, ry: 480, s: 0.9 * on }]);
  // the front door (right), its mat, the workout log; the ledge under the tally wall, the chalk stub
  S.box(1.38, 2.37, 0, 2.08, 4.18, 4.2, '#4A4B51'); S.box(1.45, 2.3, 0, 2.02, 4.16, 4.18, '#3E3F45');
  { const kk = S.k(1.9, 1, 4.1); for (const [y0, y1] of [[1.15, 1.9], [0.12, 0.95]]) { const a = p(1.55, y1, 4.15), b = p(2.2, y0, 4.15); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    const hd = p(1.56, 1.0, 4.14); circ(hd[0], hd[1], 6); X.fillStyle = shade('#8A8780', kk); X.fill(); const ph = p(1.875, 1.6, 4.14); circ(ph[0], ph[1], 3); X.fillStyle = '#111114'; X.fill(); }
  S.quad([[1.45, 0.005, 3.75], [2.3, 0.005, 3.75], [2.3, 0.005, 4.15], [1.45, 0.005, 4.15]], '#232428', S.k(1.9, 0, 4));
  if (o.log) { const R = rectOf(J, 2.5, 2.84, 1.15, 1.62, 4.19); X.fillStyle = shade('#B9B5AD', S.k(2.6, 1.4, 4.1)); X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0); for (let i = 0; i < 6; i++) line(R.x0 + 5, R.y0 + 10 + i * 9, R.x1 - 6 - rnd(i) * 10, R.y0 + 10 + i * 9, 1.2, '#55565C'); }
  S.box(-2.3, 0.9, 1.02, 1.06, 4.1, 4.2, '#4A4B51', { topK: 1.3 });
  if (o.stub) { const c = p(0.55, 1.06, 4.15); X.save(); X.translate(c[0], c[1]); rr(-12, -6, 24, 6, 3); X.fillStyle = CN.chalkW; X.fill(); X.lineWidth = 1; X.strokeStyle = CN.stone; X.stroke(); X.restore(); }
  if (o.gymBag) { const c = p(1.0, 0, 3.9), sc = J.k(3.9) / 200, kk = S.k(1, 0.3, 3.9); S.shadow(1.0, 3.9, 0.9, 0.6); X.save(); X.translate(c[0], c[1]); X.scale(sc, sc);
    P([[-62, 0], [62, 0], [70, -18], [58, -44], [20, -56], [-30, -52], [-64, -34]]); X.fillStyle = shade('#3A3B41', kk); X.fill(); X.lineWidth = 3; X.strokeStyle = CN.ink; X.stroke();
    X.beginPath(); X.moveTo(-30, -50); X.bezierCurveTo(-26, -100, 30, -100, 34, -52); X.strokeStyle = shade('#55565C', kk); X.lineWidth = 6; X.stroke(); line(-50, -30, 52, -32, 2, shade('#6A6B70', kk)); X.restore(); }
  hook(o, 'props', t);
  { const b = p(L.x, 2.3, L.z); line(b[0], b[1] - 8, b[0], -200, 2, '#202125'); rr(b[0] - 6, b[1] - 12, 12, 8, 2); X.fillStyle = '#3A3B40'; X.fill(); circ(b[0], b[1] + 6, 11); X.fillStyle = `rgba(246,240,226,${0.3 + 0.7 * on})`; X.fill(); glow(b[0], b[1] + 6, 120, NEUT, 0.4 * on);
    cone(b[0], b[1] + 10, 12, ...p(L.x, 0, L.z), 380, NEUT, 0.7 * on, t, 26, 7); }
  glow(...p(-3.0, 1.0, 3.2), 260, COLD, 0.05 * (o.kitchenGlow ?? 0));
  hook(o, 'back', t); hook(o, 'behind', t); hook(o, 'cast', t); hook(o, 'front', t);
}
function homeDoorway(t, o) {     // from the dark kitchen, through its doorway, across the hall: the desk, the lamp, the laptop glow
  const J = HOME.J.doorway, on = (o.lamp ?? 1) * buzz(t, 2), scr = o.screen ?? 0.8, L = { x: -0.35, y: 1.1, z: 6.6, r: 2.6, on, i: 1.1 }, S = mkSet(J, [L], 0.06), p = J.p, zb = 7.2;
  shell(S, 1.4, 2.6, zb, { floor: '#2B2C30', boards: 0.35 });
  const pl = p(-0.1, 0.74, 6.6); darkness('o' + Math.round(on * 10) + Math.round(scr * 4), [{ x: pl[0], y: pl[1], rx: 320 * on + 10, ry: 200, s: on }, { x: 960, y: pl[1] - 20, rx: 140 * scr + 10, ry: 120, s: 0.5 * scr }]);
  { const a = p(-0.35, 2.05, zb), b = p(0.55, 1.15, zb); X.fillStyle = '#0C0D10'; X.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); X.lineWidth = 3; X.strokeStyle = shade('#55565C', S.k(0, 1.6, zb)); X.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); line((a[0] + b[0]) / 2, a[1], (a[0] + b[0]) / 2, b[1], 2, shade('#55565C', S.k(0, 1.6, zb)));
    X.fillStyle = `rgba(236,226,200,${0.6 * (o.farPoint ?? 0.5)})`; X.fillRect(a[0] + (b[0] - a[0]) * 0.75, a[1] + (b[1] - a[1]) * 0.6, 2, 3); }
  S.box(-0.24, 0.24, 0.44, 0.5, 6.95, 7.1, '#232428'); S.box(-0.22, 0.22, 0.5, 1.0, 7.1, 7.14, '#2A2B2F');
  hook(o, 'props', t); hook(o, 'back', t); hook(o, 'behind', t);
  if (scr > 0) glow(...p(0, 1.15, 6.8), 60, COLD, 0.16 * scr);
  S.box(-0.9, 0.9, 0.7, 0.75, 6.2, 6.7, '#3A3B40', { top: '#56575D', topK: 1 }); S.box(-0.86, 0.86, 0.3, 0.7, 6.22, 6.24, '#26272B');
  { const kk = S.k(0, 0.9, 6.4), q = S.quad([[-0.22, 0.752, 6.38], [0.22, 0.752, 6.38], [0.22, 1.02, 6.3], [-0.22, 1.02, 6.3]], '#3E3F45', kk, 1); if (scr > 0) { X.save(); X.globalCompositeOperation = 'lighter'; X.strokeStyle = `rgba(${COLD},${0.4 * scr})`; X.lineWidth = 2; P(q); X.stroke(); X.restore(); } }
  { const h = p(-0.6, 1.1, 6.55), b = p(-0.7, 0.75, 6.6); line(b[0], b[1], h[0], h[1], 3, '#4A4B51'); X.save(); X.translate(h[0], h[1]); X.rotate(0.35); P([[-9, -3], [9, -3], [14, 10], [-14, 10]]); X.fillStyle = '#55565C'; X.fill(); X.restore(); glow(h[0] + 4, h[1] + 12, 40, W2L, 0.4 * on);
    cone(h[0] + 3, h[1] + 12, 8, ...p(-0.45, 0.75, 6.5), 90, W2L, 1.1 * on, t, 10, 9); }
  // the doorway frame: the kitchen wall in the foreground, near-black, a cold edge of kitchen light
  const op = [p(-0.45, 2.05, 1.6), p(0.45, 0, 1.6)], kl = o.kitchenLight ?? 0.3;
  X.save(); X.beginPath(); X.rect(-300, -200, 2520, 1480); X.rect(op[0][0], op[0][1], op[1][0] - op[0][0], op[1][1] - op[0][1]); X.fillStyle = '#121215'; X.fill('evenodd');
  const g = X.createLinearGradient(0, 0, 1920, 0); g.addColorStop(0, `rgba(${COLD},${0.05 * kl})`); g.addColorStop(0.5, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fill('evenodd'); X.restore();
  for (const [x0, x1] of [[op[0][0] - 46, op[0][0]], [op[1][0], op[1][0] + 46]]) { X.fillStyle = '#1C1D21'; X.fillRect(x0, op[0][1] - 46, x1 - x0, 1400); }
  X.fillStyle = '#1C1D21'; X.fillRect(op[0][0] - 46, op[0][1] - 46, op[1][0] - op[0][0] + 92, 46); line(op[0][0], op[0][1], op[0][0], 1200, 2, `rgba(${COLD},${0.25 * kl})`);
  hook(o, 'cast', t); hook(o, 'front', t);
}
function homeScreen(t, o) {      // the laptop screen face-on (inserts): a blank page, the cursor, grey lines, a sticky note on the bezel
  X.fillStyle = CN.void; X.fillRect(-300, -200, 2520, 1480); rr(150, 40, 1620, 1000, 26); X.fillStyle = '#1A1B1F'; X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke();
  X.fillStyle = '#C9CCCF'; X.fillRect(250, 110, 1420, 860); X.fillStyle = '#B4B8BC'; X.fillRect(250, 110, 1420, 44); X.fillStyle = '#D6D8DA'; X.fillRect(520, 180, 880, 790);
  const n = Math.floor((o.lines ?? 0) * 14), lh = 46; let cx = 600, cy = 260;
  for (let i = 0; i < n; i++) { const w = i % 5 === 4 ? 360 + rnd(i) * 200 : 680 + rnd(i) * 40; rr(600, 250 + i * lh, w, 14, 5); X.fillStyle = '#9DA1A5'; X.fill(); cx = 600 + w + 10; cy = 250 + i * lh; }
  if (o.lines) { const frac = (o.lines * 14) % 1, w = frac * 700; if (w > 4) { rr(600, 250 + n * lh, w, 14, 5); X.fillStyle = '#9DA1A5'; X.fill(); } cx = 600 + w + 8; cy = 250 + n * lh; }
  if (o.cursor !== false && Math.floor(t * 1.9) % 2 === 0) { X.fillStyle = '#26262A'; X.fillRect(cx, cy - 12, 4, 38); }
  glow(960, 540, 900, COLD, 0.08);
  if (o.sticky !== undefined && o.sticky !== false) { X.save(); X.translate(1600, 80); X.rotate(0.05); X.fillStyle = '#B9B5AD'; X.fillRect(-90, -30, 180, 150); X.fillStyle = '#A8A49C'; X.fillRect(-90, -30, 180, 22); X.restore(); }
  hook(o, 'props', t); hook(o, 'back', t); hook(o, 'cast', t); hook(o, 'front', t);
}

// ---------- the street: the block of flats at night, one lit window = the hero's ----------
const STREET = { at: {} };
(() => { const c = 2, r = 2, x0 = 420, w = 180, top = 170, h = 150; STREET.win = (col, row) => ({ x: x0 + col * w + 30, y: top + row * h + 26, w: 120, h: 96 });
  const hw = STREET.win(c, r); STREET.at.window = { ...hw, cx: hw.x + hw.w / 2, cy: hw.y + hw.h / 2, cam: camAt(hw.x + hw.w / 2, hw.y + hw.h / 2, 4.2) }; STREET.hero = [c, r]; })();
PLACES.street = function (t, o = {}) { CN.t = t;
  const sky = X.createLinearGradient(0, -100, 0, 900); sky.addColorStop(0, '#070708'); sky.addColorStop(1, '#141519'); X.fillStyle = sky; X.fillRect(-300, -200, 2520, 1480);
  for (let i = 0; i < 26; i++) { X.fillStyle = `rgba(226,222,212,${0.1 + 0.2 * rnd(i * 9)})`; X.fillRect(-150 + rnd(i) * 2220, -60 + rnd(i * 4) * 200, 2, 2); }
  layer(0.6, () => { X.fillStyle = '#0D0E10'; X.fillRect(1640, 300, 600, 700); X.fillRect(-300, 420, 600, 600); for (let i = 0; i < 14; i++) { if (rnd(i * 7) > 0.7) { X.fillStyle = 'rgba(200,190,170,0.18)'; X.fillRect(1680 + (i % 5) * 90, 340 + Math.floor(i / 5) * 110, 34, 40); } } });
  X.fillStyle = '#1F2024'; X.fillRect(360, 110, 1200, 900); X.fillStyle = '#26272C'; X.fillRect(360, 96, 1200, 20);
  for (let row = 0; row < 5; row++) line(360, 110 + row * 150 + 140, 1560, 110 + row * 150 + 140, 2, '#17181B');
  const many = o.lit === 'many', [hc, hr] = STREET.hero;
  for (let row = 0; row < 5; row++) for (let col = 0; col < 6; col++) { const w = STREET.win(col, row), hero = col === hc && row === hr, lit = hero || (many && rnd(col * 13 + row * 7) > 0.25);
    X.fillStyle = '#121316'; X.fillRect(w.x - 4, w.y - 4, w.w + 8, w.h + 8);
    if (lit) { X.save(); X.beginPath(); X.rect(w.x, w.y, w.w, w.h); X.clip(); const g = X.createRadialGradient(w.x + w.w * 0.4, w.y + w.h * 0.5, 4, w.x + w.w / 2, w.y + w.h / 2, w.w * 0.8);
        const a = hero ? 1 : 0.55; g.addColorStop(0, `rgba(214,204,182,${a})`); g.addColorStop(1, `rgba(90,86,78,${a})`); X.fillStyle = g; X.fillRect(w.x, w.y, w.w, w.h);
        if (hero) { if (o.inside) o.inside(t); else streetInside(t, w, o); } else if (many) { const sx = w.x + 30 + rnd(col + row * 6) * 50; X.fillStyle = '#2A2B30'; circ(sx, w.y + w.h - 46, 10); X.fill(); X.fillRect(sx - 12, w.y + w.h - 36, 24, 30); X.fillStyle = '#3A3B40'; X.fillRect(w.x, w.y + w.h - 18, w.w, 18);
          if (o.glowCol) glow(sx + 18, w.y + w.h - 30, 22, o.glowCol, 0.4); }
        X.restore(); if (hero) glow(w.x + w.w / 2, w.y + w.h / 2, 230, W2L, 0.22); else glow(w.x + w.w / 2, w.y + w.h / 2, 90, W2L, 0.05); }
    else { X.fillStyle = '#16171B'; X.fillRect(w.x, w.y, w.w, w.h); X.fillStyle = 'rgba(255,255,255,0.03)'; P([[w.x, w.y], [w.x + w.w * 0.4, w.y], [w.x, w.y + w.h * 0.5]]); X.fill(); }
    X.lineWidth = 3; X.strokeStyle = '#2E2F34'; X.strokeRect(w.x, w.y, w.w, w.h); line(w.x + w.w / 2, w.y, w.x + w.w / 2, w.y + w.h, 2.5, '#2E2F34'); X.fillStyle = '#34353A'; X.fillRect(w.x - 8, w.y + w.h + 4, w.w + 16, 6); }
  X.fillStyle = '#17181B'; X.fillRect(860, 860, 200, 150); X.fillStyle = '#2E2F34'; X.fillRect(850, 850, 220, 12);
  X.fillStyle = '#18191C'; X.fillRect(-300, 1000, 2520, 300); X.fillStyle = '#222327'; X.fillRect(-300, 1000, 2520, 8);
  hook(o, 'props', t); hook(o, 'back', t); hook(o, 'cast', t); hook(o, 'front', t);
};
function streetInside(t, w, o) {   // inside the hero's window (tiny): the far kitchen doorway with dishes beyond, the lamp, the hero writing
  X.fillStyle = 'rgba(40,40,44,0.6)'; X.fillRect(w.x + 4, w.y + 10, 26, w.h - 10); for (let i = 0; i < (o.dishes ?? 3); i++) { ell(w.x + 17, w.y + w.h - 34 - i * 4, 9, 2.5); X.fillStyle = '#8E8B85'; X.fill(); }
  X.fillStyle = '#3A3B40'; X.fillRect(w.x + 40, w.y + w.h - 24, 74, 6); X.fillRect(w.x + 46, w.y + w.h - 18, 4, 18); X.fillRect(w.x + 104, w.y + w.h - 18, 4, 18);
  HERO({ t, x: w.x + 77, y: w.y + w.h + 6, s: 0.2, pose: 'typing', light: -1, shadow: false });
  X.fillStyle = '#2A2B30'; X.fillRect(w.x + 64, w.y + w.h - 34, 26, 11);
  line(w.x + 50, w.y + w.h - 24, w.x + 54, w.y + w.h - 40, 2, '#4A4B51'); glow(w.x + 56, w.y + w.h - 38, 26, W2L, 0.5);
}

// =====================================================================================================================================
// ROOM (inside the head)
// =====================================================================================================================================
const ROOM = { at: {}, surf: {}, J: PJ(960, 390, 1000, 1.6) };
const RS = { x: 0, z: 4.6, pivotY: 2.05, half: 1.25, chain: 0.72, panW: 1.1, panD: 0.31 };
ROOM.pans = function (tip = 0) { const J = ROOM.J, k = J.k(RS.z), a = tip * 0.24, pv = J.p(RS.x, RS.pivotY, RS.z), out = {};
  for (const [nm, sd] of [['L', -1], ['R', 1]]) { const ex = pv[0] + sd * RS.half * k * Math.cos(a), ey = pv[1] + sd * RS.half * k * Math.sin(a), rimY = ey + RS.chain * k, w = RS.panW * k, d = RS.panD * k;
    out[nm] = { x: ex, y: rimY + d * 0.35, end: [ex, ey], rimY, w, d, face: { x0: ex - w / 2 + 14, x1: ex + w / 2 - 14, y0: rimY + 4, y1: rimY + d - 4 } }; }
  out.pivot = pv; out.k = k; return out; };
(() => { const J = ROOM.J, a = ROOM.at, s = ROOM.surf, pn = ROOM.pans(0), zb = 7;
  a.scale = { x: J.p(0, 0, RS.z)[0], y: J.floorY(RS.z), cam: camAt(960, 470, 1.25) }; a.pivot = { x: pn.pivot[0], y: pn.pivot[1], cam: camAt(pn.pivot[0], pn.pivot[1] + 60, 3) };
  a.panL = { x: pn.L.x, y: pn.L.rimY + 6, cam: camAt(pn.L.x, pn.L.rimY, 3.0) }; a.panR = { x: pn.R.x, y: pn.R.rimY + 6, cam: camAt(pn.R.x, pn.R.rimY, 3.0) };
  s.panL = pn.L.face; s.panR = pn.R.face; const d = J.p(0, 1.45, RS.z - 0.06); a.dial = { x: d[0], y: d[1], r: 0.17 * J.k(RS.z), cam: camAt(d[0], d[1], 6) };
  s.dial = { x0: d[0] - 120, x1: d[0] + 120, y0: d[1] - 60, y1: d[1] + 60 };
  const wl = rectOf(J, -4.3, -1.6, 1.5, 3.15, zb); s.wallL = wl; const wr = rectOf(J, 1.6, 4.3, 2.0, 3.15, zb); s.wallR = wr;
  a.wallL = { x: (wl.x0 + wl.x1) / 2, y: (wl.y0 + wl.y1) / 2, cam: camAt((wl.x0 + wl.x1) / 2, (wl.y0 + wl.y1) / 2, 3.2) }; a.wallR = { x: (wr.x0 + wr.x1) / 2, y: (wr.y0 + wr.y1) / 2, cam: camAt((wr.x0 + wr.x1) / 2, (wr.y0 + wr.y1) / 2 + 40, 3.0) };
  const wn = J.p(-4.5, 1.6, 5.8); a.window = { x: wn[0], y: wn[1], cam: camAt(wn[0] + 60, wn[1], 2.6) };
  a.string = { x: 1700, y: 600, cam: camAt(1560, 560, 2.0) };
  const rk = J.p(4.45, 1.55, 5.95); a.rack = { x: rk[0], y: rk[1], cam: camAt(rk[0] - 60, rk[1] + 30, 3.0) };   // on the RIGHT side wall, clear of the reward pan and the string
  ROOM.at.peg = i => { const z = 6.7 - i * 0.36, q = J.p(4.3, 1.48, z); return { x: q[0], y: q[1], z, k: J.k(z) / J.k(7) }; };
  const ck = J.p(1.05, 2.72, zb); a.clock = { x: ck[0], y: ck[1], r: 0.22 * J.k(zb), cam: camAt(ck[0], ck[1], 6) };
  a.lamp = { x: 960, y: J.p(0, 3.05, RS.z)[1], cam: camAt(960, 300, 2) }; })();
ROOM.weight = function (x, y, s, o = {}) {
  const shp = o.shape || 'block', dark = o.dark || shp === 'dark', fill = shp === 'dark' ? '#1C1D21' : dark ? '#2A2B30' : CN.chalkW, edge = dark ? CN.chalk : CN.stone, lw = Math.max(2.5, 1.6 / zoomNow());
  if (o.glow) glow(x, y - 30 * s, 110 * s, o.glowCol || '69,184,152', 0.35 * o.glow);
  X.save(); X.translate(x, y); X.scale(s, s); X.lineJoin = 'round'; const body = pts => { castPoly(wobPts(densify(pts, 8), 0.8, hashS(shp + (o.label || ''))), fill, lw / s * 1.2, edge); };
  let face = { x0: -40, x1: 40, y: -26 };
  switch (shp) {
    case 'dark': {   // THE dark heavy weight ('everything else'): a broad squat graphite slab, a lit bevel on top, chalk heft strokes, the heaviest
      const h = o.h ?? 84, hw = Math.max(70, o.label ? chalkLayout(o.label, o.size ?? 20, {}).W0 / 2 + 20 : 0), bv = 7;
      body([[-hw, 0], [hw, 0], [hw - 12, -h], [-hw + 12, -h]]);
      castPoly([[-hw + 12, -h], [hw - 12, -h], [hw - 20, -h - bv], [-hw + 20, -h - bv]], '#4A4B52', lw / s, CN.chalk);
      X.globalAlpha = 0.5; line(-hw + 8, -8, -hw + 17, -h + 8, 3 / s, CN.chalk); line(hw - 8, -8, hw - 17, -h + 8, 2 / s, CN.stone); line(-hw + 6, -5, hw - 6, -5, 2.5 / s, CN.stone); X.globalAlpha = 1;
      if (o.hook !== false) { X.beginPath(); X.arc(0, -h - bv - 9, 11, Math.PI, 0); X.lineWidth = 5; X.strokeStyle = edge; X.stroke(); } face = { x0: -hw + 14, x1: hw - 14, y: -h * 0.4 }; break; }
    case 'block': { const h = o.h ?? 64, hw = Math.max(50, o.label ? chalkLayout(o.label, o.size ?? 20, {}).W0 / 2 + 12 : 0); body([[-hw, 0], [hw, 0], [hw - 8, -h], [-hw + 8, -h]]); if (o.hook !== false) { X.beginPath(); X.arc(0, -h - 9, 11, Math.PI, 0); X.lineWidth = 5; X.strokeStyle = edge; X.stroke(); } face = { x0: -hw + 10, x1: hw - 10, y: -h * 0.36 }; break; }
    case 'pebble': body([[-22, 0], [20, 0], [26, -12], [6, -22], [-18, -18], [-28, -8]]); face = null; break;
    case 'cup': body([[-30, 0], [30, 0], [36, -58], [-36, -58]]); X.beginPath(); X.arc(42, -32, 14, -1.4, 1.4); X.lineWidth = 6; X.strokeStyle = edge; X.stroke(); face = { x0: -28, x1: 28, y: -24 }; break;
    case 'earbud': body([[-14, 0], [14, 0], [14, -40], [24, -56], [8, -70], [-14, -60]]); face = null; break;
    case 'bell': body([[-40, 0], [40, 0], [30, -20], [24, -52], [0, -66], [-24, -52], [-30, -20]]); circ(0, 6, 7); X.fillStyle = fill; X.fill(); X.beginPath(); X.arc(0, -72, 9, Math.PI, 0); X.lineWidth = 5; X.strokeStyle = edge; X.stroke(); face = { x0: -24, x1: 24, y: -24 }; break;
    case 'tally': body([[-8, 0], [8, 0], [10, -76], [-6, -76]]); face = null; break;
    case 'page': body([[-38, 0], [38, 0], [38, -12], [-38, -12]]); line(-30, -6, 26, -6, 1.5, CN.stone); face = null; break;
    case 'report': body([[-34, 0], [34, 0], [34, -84], [-34, -84]]); line(-26, -84, -26, 0, 3, CN.stone); for (let i = 0; i < 4; i++) line(-16, -64 + i * 12, 24, -64 + i * 12, 2, CN.stone); face = null; break;
    case 'dumbbell': body([[-56, 0], [-36, 0], [-36, -14], [36, -14], [36, 0], [56, 0], [56, -44], [36, -44], [36, -30], [-36, -30], [-36, -44], [-56, -44]]); face = null; break;
    case 'exam': body([[-34, 0], [34, 0], [34, -80], [-34, -80]]); for (let i = 0; i < 3; i++) line(-24, -64 + i * 12, 10, -64 + i * 12, 2, CN.stone); X.beginPath(); X.ellipse(14, -22, 14, 10, -0.2, 0, 7); X.lineWidth = 3; X.strokeStyle = CN.stone; X.stroke(); face = null; break;
    case 'bottle': body([[-16, 0], [16, 0], [16, -50], [6, -62], [6, -80], [-6, -80], [-6, -62], [-16, -50]]); face = null; break;
  }
  X.restore();
  if (o.label && face) chalkText(null, o.label, x + (face.x0 + face.x1) / 2 * s, y + face.y * s + 7 * s, (o.size ?? 20) * s, { align: 'center', col: dark ? CN.chalkW : '#26262A', check: false, name: 'w ' + o.label, t0: o.t0, dur: o.dur });
  if (o.mark) chalkMark(o.mark, x + (face ? Math.max(62, face.x1 + 22) : 62) * s, y - 40 * s, 30 * s, o.markCol || (o.mark === '✓' ? GREEN : o.mark === '✗' ? RED : AMBER), { check: false, t0: o.markT0 });
  return { top: y - 70 * s, x, y };
};
PLACES.room = function (t, o = {}) { CN.t = t; const area = o.area || 'main'; if (area === 'far') return roomFar(t, o); if (area === 'window') return roomWindowFace(t, o);
  const J = ROOM.J, on = (o.lamp ?? 1) * buzz(t, 4), L = { x: 0, y: 3.0, z: RS.z, r: 4.4, on, i: 1.1 }, S = mkSet(J, [L], 0.05), p = J.p, zb = 7, hw = 4.5;
  shell(S, hw, 3.4, zb, { floor: '#2A2B2F' });
  const pf = p(0, 0, RS.z), pw = p(0, 1.7, zb); darkness('r' + Math.round(on * 12), [{ x: pf[0], y: pf[1] - 40, rx: 900 * on + 10, ry: 330, s: on }, { x: pw[0], y: pw[1], rx: 760 * on + 10, ry: 440, s: 0.85 * on }], 0.96);
  // floor chalk: a ring round the scale's foot, a dashed line toward us
  X.save(); X.globalAlpha = 0.35 * (0.3 + 0.7 * on); const fc = p(0, 0, RS.z); X.translate(fc[0], fc[1]); X.scale(1, 0.16); const ring = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * 6.4; ring.push([Math.cos(a) * 330, Math.sin(a) * 330]); } chalkPath(ring, 7, CN.chalk, 3); X.restore();
  X.save(); X.globalAlpha = 0.25 * (0.3 + 0.7 * on); for (let z = 3.9; z > 1.2; z -= 0.42) { const a = p(0, 0, z), b = p(0, 0, z - 0.22); chalkPath([a, b], 5 * 4.6 / z, CN.chalk, z * 10); } X.restore();
  // the left-wall window (dark glass, or lit: the home seen through it)
  { const wv = o.window ?? 0, q = [[-hw, 0.95, 5.0], [-hw, 2.25, 5.0], [-hw, 2.25, 6.5], [-hw, 0.95, 6.5]].map(v => p(...v));
    P(q); X.fillStyle = '#0E0F12'; X.fill(); if (wv > 0) { X.save(); P(q); X.clip(); X.fillStyle = `rgba(150,146,136,${0.35 * wv})`; X.fill();
      const c = p(-hw, 1.2, 5.9); X.fillStyle = `rgba(30,30,34,${wv})`; X.fillRect(c[0] - 30, c[1] - 10, 60, 40); const f = p(-hw, 1.4, 5.25); X.fillRect(f[0] - 16, f[1] - 40, 30, 120);
      glow(c[0] + 6, c[1] + 4, 40, '232,188,92', 0.6 * wv); X.restore(); glow(...p(-hw + 0.1, 1.5, 5.6), 240, '200,196,186', 0.12 * wv); }
    X.lineWidth = 5; X.strokeStyle = '#3A3B40'; P(q); X.stroke(); P([p(-hw, 1.6, 5.0), p(-hw, 1.6, 6.5)], false); X.stroke(); P([p(-hw, 0.95, 5.75), p(-hw, 2.25, 5.75)], false); X.stroke(); }
  // the peg rack (from p23), the clock on the wall
  if (o.rack) { const kk = S.k(4.2, 1.5, 6) + 0.45; S.quad([[4.49, 1.44, 5.0], [4.49, 1.62, 5.0], [4.49, 1.62, 6.95], [4.49, 1.44, 6.95]], '#6A6B70', kk);
    for (let i = 0; i < 5; i++) { const pg = ROOM.at.peg(i), base = p(4.49, 1.52, pg.z), sk = pg.k; line(base[0], base[1], pg.x, pg.y, 5 * sk, '#7A7B80');
      chalkTally(base[0] - 4 * sk, p(4.49, 1.73, pg.z)[1], 18 * sk, i + 1, CN.chalk, { name: 'peg' + i, check: false });
      const hg = i < (o.rack.used || 0) ? null : (o.rack.hang || [])[i];
      if (hg) { const wh = { block: 64, dark: 91, cup: 58, earbud: 70, bell: 80, tally: 76, page: 12, pebble: 22, report: 84, dumbbell: 44, exam: 80, bottle: 80 }[hg] ?? 64; line(pg.x, pg.y, pg.x, pg.y + 14 * sk, 1.5, CN.chalk); ROOM.weight(pg.x, pg.y + (14 + wh * 0.42) * sk, 0.42 * sk, { shape: hg, hook: false }); }
      else if (i < (o.rack.used || 0)) chalkMark('✓', pg.x, pg.y + 22 * sk, 16 * sk, GREEN, { check: false }); } }
  if (o.clock !== undefined && o.clock !== false) { const c = ROOM.at.clock, r = c.r; circ(c.x, c.y, r); X.fillStyle = '#1A1B1E'; X.fill(); chalkPath(dens(Array.from({ length: 33 }, (_, i) => [c.x + Math.cos(i / 32 * 6.283) * r, c.y + Math.sin(i / 32 * 6.283) * r]), 4), 3, CN.chalk, 5);
    const hh = (o.clock % 12) / 12 * 6.283, mm = (o.clock % 1) * 6.283; chalkPath([[c.x, c.y], [c.x + Math.sin(hh) * r * 0.5, c.y - Math.cos(hh) * r * 0.5]], 3, CN.chalk, 6); chalkPath([[c.x, c.y], [c.x + Math.sin(mm) * r * 0.8, c.y - Math.cos(mm) * r * 0.8]], 2.5, CN.chalk, 7); }
  hook(o, 'props', t);
  // the lamp and its cone
  const lp = p(0, 3.05, RS.z); line(lp[0], lp[1] - 30, lp[0], -200, 2, '#1A1B1E');
  { X.save(); X.translate(lp[0], lp[1]); P([[-34, -28], [34, -28], [64, 10], [-64, 10]]); X.fillStyle = '#2E2F34'; X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke(); ell(0, 10, 64, 9); X.fillStyle = `rgba(242,244,246,${0.08 + 0.9 * on})`; X.fill(); X.restore();
    glow(lp[0], lp[1] + 14, 150, NEUT, 0.4 * on); cone(lp[0], lp[1] + 12, 60, ...p(0, 0, RS.z), 520, NEUT, on, t, 44, 11); }
  hook(o, 'back', t);
  roomScale(t, o, S);
  hook(o, 'behind', t); hook(o, 'cast', t); hook(o, 'front', t);
};
function roomScale(t, o, S) {
  const J = ROOM.J, k = J.k(RS.z), tip = o.tip ?? 0, pn = ROOM.pans(tip), pv = pn.pivot, kk = S.k(0, 1.6, RS.z - 0.3), stone = shade('#8A8780', kk), dk = shade('#4A4B51', kk);
  const fl = J.p(0, 0, RS.z); S.shadow(0, RS.z, 1.4, 0.7);
  X.save(); X.translate(fl[0], fl[1]); ell(0, 0, 0.36 * k, 0.07 * k); X.fillStyle = dk; X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke(); X.restore();
  X.fillStyle = shade('#55565C', kk); X.fillRect(fl[0] - 9, pv[1], 18, fl[1] - pv[1]); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.strokeRect(fl[0] - 9, pv[1], 18, fl[1] - pv[1]);
  // the dial under the pivot
  if (o.dial !== false) { const d = ROOM.at.dial, r = d.r, g = o.dialGlow ?? 0, nv = o.dial ?? 0.15; if (g > 0) glow(d.x, d.y, r * 3, NEUT, 0.3 * g);
    circ(d.x, d.y, r + 5); X.fillStyle = dk; X.fill(); circ(d.x, d.y, r); X.fillStyle = '#18191C'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.stroke();
    for (let i = 0; i <= 8; i++) { const a = -Math.PI * 0.85 + i / 8 * Math.PI * 0.7 * 1.0 + Math.PI * 0.0; const aa = Math.PI + (i / 8) * Math.PI; line(d.x + Math.cos(aa) * r * 0.72, d.y + Math.sin(aa) * r * 0.72, d.x + Math.cos(aa) * r * 0.86, d.y + Math.sin(aa) * r * 0.86, 2, CN.chalk); }
    const na = Math.PI + clamp(nv) * Math.PI + Math.sin(t * 7) * 0.015; line(d.x, d.y, d.x + Math.cos(na) * r * 0.8, d.y + Math.sin(na) * r * 0.8, 3, CN.chalkW); circ(d.x, d.y, 4); X.fillStyle = CN.chalkW; X.fill(); }
  // the beam
  const a = tip * 0.24, L0 = pn.L.end, R0 = pn.R.end; X.save(); X.translate(pv[0], pv[1]); X.rotate(a); rr(-RS.half * k - 10, -8, 2 * RS.half * k + 20, 16, 7); X.fillStyle = shade('#B9B5AD', kk); X.fill(); X.lineWidth = 3; X.strokeStyle = CN.stone; X.stroke(); X.restore();
  circ(pv[0], pv[1], 14); X.fillStyle = shade('#8A8780', kk); X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke();
  P([[pv[0], pv[1] - 18], [pv[0] - 9, pv[1] - 38], [pv[0] + 9, pv[1] - 38]]); X.fillStyle = shade('#6A6B70', kk); X.fill();
  // the string from under the reward pan, off right into the dark (it sways; tug tightens it)
  if (o.string !== false) { const R = pn.R, sx = R.end[0], sy = R.rimY + R.d, tug = o.tug ?? 0, sw = Math.sin(t * 0.9) * 10 * (1 - tug), pts = [];
    for (let i = 0; i <= 30; i++) { const u = i / 30, x = lerp(sx, 2140, u), y = lerp(sy, 640, u) + Math.sin(u * Math.PI) * (90 * (1 - tug) + sw) * (1 - u * 0.3); pts.push([x, y]); }
    X.save(); X.globalAlpha = 0.85; chalkPath(pts, 3, CN.chalk, 12); X.restore(); ROOM.at.stringPts = pts; }
  for (const [nm, side] of [['L', -1], ['R', 1]]) {
    const pnn = pn[nm], loads = (nm === 'L' ? o.left : o.right) || [], faceO = nm === 'L' ? (o.leftFace === undefined ? { text: 'cost', mark: '✗', col: RED } : o.leftFace) : (o.rightFace === undefined ? { text: 'reward', mark: '✓', col: GREEN } : o.rightFace);
    const gl = nm === 'L' ? o.leftGlow : o.rightGlow; if (gl) glow(pnn.x, pnn.rimY, pnn.w * 0.9, nm === 'L' ? '201,59,44' : '69,184,152', 0.35 * gl, 0.6);
    for (const dx of [-0.46, 0, 0.46]) line(pnn.end[0], pnn.end[1], pnn.x + dx * pnn.w, pnn.rimY + (dx ? 0 : -6), 1.6, stone);
    // the load (behind the pan's front face), stacked bottom up
    let y = pnn.rimY - pnn.d * 0.2; loads.forEach((w, i) => { const s = w.s ?? 0.62, xo = (i % 2 ? 1 : -1) * (i ? 10 : 0); const r = ROOM.weight(pnn.x + xo, y, s, w); y -= (w.shape === 'pebble' ? 16 : w.shape === 'page' ? 10 : (w.h ?? 64) + 6) * s; });
    // the pan: a shallow bowl, its front face square to us (the chalk face)
    X.save(); X.translate(pnn.x, pnn.rimY); ell(0, 0, pnn.w / 2, 9); X.fillStyle = '#18191C'; X.fill();
    X.beginPath(); X.moveTo(-pnn.w / 2, 0); X.lineTo(pnn.w / 2, 0); X.quadraticCurveTo(pnn.w / 2, pnn.d, pnn.w * 0.36, pnn.d); X.lineTo(-pnn.w * 0.36, pnn.d); X.quadraticCurveTo(-pnn.w / 2, pnn.d, -pnn.w / 2, 0); X.closePath();
    X.fillStyle = shade('#2E2F34', kk + 0.1); X.fill(); X.lineWidth = 3; X.strokeStyle = CN.stone; X.stroke(); ell(0, 0, pnn.w / 2, 9); X.lineWidth = 2.5; X.stroke(); X.restore();
    if (faceO) { const F = pnn.face, b = chalkText(F, faceO.text, (F.x0 + F.x1) / 2 - (faceO.mark ? 14 : 0), (F.y0 + F.y1) / 2 + 0.26 * (faceO.size ?? 24), faceO.size ?? 24, { align: 'center', col: faceO.col, t0: faceO.t0, name: 'face ' + nm + faceO.text, check: faceO.check });
      if (faceO.mark) chalkMark(faceO.mark, b.x1 + 18, (b.y0 + b.y1) / 2, 22, faceO.col, { t0: faceO.t0 !== undefined ? faceO.t0 + 0.5 : undefined, check: false }); }
  }
}
function roomFar(t, o) {         // the string's far end: it arrives from the left out of the dark, the far rewards hang small and dim
  X.fillStyle = CN.void; X.fillRect(-300, -200, 2520, 1480); const J = PJ(960, 390, 1000, 1.6), dim = 1 - 0.6 * (o.farDim ?? 0);
  const g = X.createLinearGradient(0, 560, 0, 1180); g.addColorStop(0, '#0D0E10'); g.addColorStop(1, '#17181B'); X.fillStyle = g; X.fillRect(-300, 560, 2520, 700);
  hook(o, 'props', t);
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = lerp(-200, 2140, u), y = 420 + Math.sin(u * Math.PI) * 120 + Math.sin(t * 0.7 + u * 3) * 6; pts.push([x, y]); }
  X.save(); X.globalAlpha = 0.7 * dim; chalkPath(pts, 3, CN.chalk, 21); X.restore(); ROOM.at.farPts = pts;
  const far = o.far || [{ shape: 'report' }, { shape: 'dumbbell' }, { shape: 'exam' }];
  far.forEach((w, i) => { const u = (i + 1) / (far.length + 1), q = pts[Math.round(u * 40)], s = w.s ?? 0.55, hang = 60 + (i % 2) * 30;
    line(q[0], q[1], q[0], q[1] + hang, 1.5, `rgba(200,196,188,${0.6 * dim})`); X.save(); X.globalAlpha = 0.55 * dim; ROOM.weight(q[0], q[1] + hang + 80 * s + Math.sin(t * 0.8 + i) * 3, s, { ...w, hook: false }); X.restore();
    glow(q[0], q[1] + hang + 40 * s, 60, NEUT, 0.05 * dim); });
  for (let i = 0; i < 30; i++) { const x = (rnd(i) * 2200 - 140 + t * 6 * (0.5 + rnd(i * 2))) % 2220 - 150, y = 200 + rnd(i * 3) * 700; X.fillStyle = `rgba(200,196,188,${0.05 + 0.08 * rnd(i * 7)})`; X.fillRect(x, y, 2, 2); }
  hook(o, 'back', t); hook(o, 'cast', t); hook(o, 'front', t);
}
function roomWindowFace(t, o) {  // the room's window face-on (FrameInFrame): dark glass, or lit with the phone's glow, the couch, the fridge
  X.fillStyle = CN.void; X.fillRect(-300, -200, 2520, 1480); X.fillStyle = '#1C1D21'; X.fillRect(-300, -200, 2520, 1480);
  const wv = o.window ?? 0, x0 = 520, y0 = 190, w = 880, h = 640; X.fillStyle = '#0E0F12'; X.fillRect(x0, y0, w, h);
  if (wv > 0) { X.save(); X.beginPath(); X.rect(x0, y0, w, h); X.clip(); const g = X.createRadialGradient(x0 + w / 2, y0 + h * 0.6, 40, x0 + w / 2, y0 + h / 2, w * 0.7); g.addColorStop(0, `rgba(120,116,108,${0.7 * wv})`); g.addColorStop(1, `rgba(30,30,34,${0.8 * wv})`); X.fillStyle = g; X.fillRect(x0, y0, w, h);
    X.fillStyle = `rgba(36,36,40,${wv})`; rr(x0 + 90, y0 + 360, 430, 190, 30); X.fill(); rr(x0 + 70, y0 + 300, 70, 250, 20); X.fill(); rr(x0 + 470, y0 + 300, 70, 250, 20); X.fill();
    X.fillStyle = `rgba(46,46,52,${wv})`; X.fillRect(x0 + 640, y0 + 110, 170, 520); line(x0 + 655, y0 + 260, x0 + 655, y0 + 320, 5, `rgba(120,118,112,${wv})`); line(x0 + 640, y0 + 240, x0 + 810, y0 + 240, 3, `rgba(20,20,24,${wv})`);
    X.fillStyle = `rgba(232,188,92,${0.9 * wv})`; X.fillRect(x0 + 270, y0 + 380, 44, 22); glow(x0 + 292, y0 + 390, 160, '232,188,92', 0.45 * wv); X.restore(); }
  else { X.save(); X.globalAlpha = 0.06; X.fillStyle = '#fff'; P([[x0, y0], [x0 + w * 0.5, y0], [x0, y0 + h * 0.7]]); X.fill(); X.restore(); }
  X.lineWidth = 22; X.strokeStyle = '#3A3B40'; X.strokeRect(x0, y0, w, h); line(x0 + w / 2, y0, x0 + w / 2, y0 + h, 14, '#3A3B40'); line(x0, y0 + h * 0.45, x0 + w, y0 + h * 0.45, 14, '#3A3B40');
  X.fillStyle = '#2E2F34'; X.fillRect(x0 - 30, y0 + h + 10, w + 60, 22); darkness('rw', [{ x: 960, y: 520, rx: 760, ry: 520, s: 0.85 }], 0.9);
  hook(o, 'props', t); hook(o, 'back', t); hook(o, 'cast', t); hook(o, 'front', t);
}

// =====================================================================================================================================
// LAB (the lab hall)
// =====================================================================================================================================
const LAB = { at: {}, surf: {}, J: { hall: PJ(960, 360, 950, 1.7), doors: PJ(960, 380, 1000, 1.6), rats: PJ(960, 330, 1000, 0.55), drawers: PJ(960, 400, 1000, 1.5) } };
const LAB_ROWS = [5.0, 8.0, 11.0];
(() => { const J = LAB.J.hall, a = LAB.at, s = LAB.surf;
  a.seat = (row, i) => { const z = LAB_ROWS[row] + 1.15, x = [-2.4, -1.6, -0.8, 0.8, 1.6, 2.4][i]; return J.spot(x, z, 2.4, -0.7); };
  a.aisle = z => J.spot(0, z, 2.0); const bd = rectOf(J, -0.5, 0.5, 1.0, 1.8, 15); s.boardFar = bd;
  s.wallR = rectOf(J, 3.39, 3.39, 0, 0, 6);      // placeholder (the right wall is a perspective plane; chalk walls use the 'doors' or 'drawers' areas)
  const D = LAB.J.doors; s.board = rectOf(D, -0.85, 0.85, 1.0, 1.85, 4.4); s.doorL = rectOf(D, -2.0, -1.1, 0.15, 2.0, 4.39); s.doorR = rectOf(D, 1.1, 2.0, 0.15, 2.0, 4.39);
  a.board = { x: (s.board.x0 + s.board.x1) / 2, y: (s.board.y0 + s.board.y1) / 2, cam: camAt((s.board.x0 + s.board.x1) / 2, (s.board.y0 + s.board.y1) / 2, 3.2) };
  a.doorL = { ...D.spot(-1.55, 4.0, 1.6), area: 'doors' }; a.doorR = { ...D.spot(1.55, 4.0, 1.6), area: 'doors' };
  const R = LAB.J.rats; a.fork = { ...R.spot(0, 2.4, 2.4, -0.1), area: 'rats' }; a.flatEnd = { ...R.spot(-1.1, 2.6, 2.4, -0.1), area: 'rats' }; a.rampFoot = { ...R.spot(0.35, 2.4, 2.4, -0.1), area: 'rats' };
  const rt = R.p(1.05, 0.28, 2.6); a.rampTop = { x: rt[0], y: rt[1], s: R.hero(2.6), area: 'rats', cam: camAt(rt[0], rt[1] - 40, 2.4) };
  const Dr = LAB.J.drawers; s.drawers = rectOf(Dr, -3.2, 3.2, 0.1, 2.3, 3.0); a.drawer = (c, r) => { const x0 = -3.2 + c * 0.8, y1 = 2.3 - r * 0.44; return { ...rectOf(Dr, x0 + 0.04, x0 + 0.76, y1 - 0.4, y1 - 0.04, 3.0), area: 'drawers' }; }; })();
PLACES.lab = function (t, o = {}) { CN.t = t; const area = o.area || 'hall';
  if (area === 'doors') return labDoors(t, o); if (area === 'rats') return labRats(t, o); if (area === 'drawers') return labDrawers(t, o);
  const J = LAB.J.hall, on = (o.strips ?? 1), lights = LAB_ROWS.map((z, i) => ({ x: 0, y: 2.95, z: z + 0.4, r: 3.6, on: on * buzz(t, 5 + i), i: 0.95 })), S = mkSet(J, lights, 0.05), p = J.p, zb = 15, hw = 3.4;
  shell(S, hw, 3.2, zb, { floor: '#2A2B2F', boards: 0, tiles: 0 });
  darkness('l' + Math.round(on * 10), LAB_ROWS.map(z => { const q = p(0, 0.4, z + 0.4); return { x: q[0], y: q[1], rx: 1500 / z * 3.2 * on + 10, ry: 700 / z * 2.6, s: on }; }), 0.95);
  // the wall of file drawers (left wall), the two doors and the board at the end
  X.save(); X.globalAlpha = 0.9; for (let z = 3.5; z < 14; z += 0.62) for (let r = 0; r < 5; r++) { const y0 = 0.1 + r * 0.44, kk = S.k(-hw, y0, z + 0.3);
    S.quad([[-hw + 0.01, y0, z], [-hw + 0.01, y0 + 0.4, z], [-hw + 0.01, y0 + 0.4, z + 0.58], [-hw + 0.01, y0, z + 0.58]], '#3A3B41', kk + 0.08, 1.2); const hd = p(-hw + 0.02, y0 + 0.28, z + 0.29); X.fillStyle = shade('#8A8780', kk + 0.1); X.fillRect(hd[0] - 1, hd[1] - 1, 4 * 5 / z, 2.2 * 5 / z); } X.restore();
  for (const x0 of [-1.5, 0.6]) { S.box(x0, x0 + 0.9, 0, 2.1, zb - 0.02, zb, '#3E3F45'); const hd = p(x0 + (x0 < 0 ? 0.78 : 0.12), 1.0, zb - 0.03); X.fillStyle = '#8A8780'; X.fillRect(hd[0] - 2, hd[1] - 1, 4, 2); }
  { const R = LAB.surf.boardFar; X.fillStyle = '#4A4B51'; X.fillRect(R.x0 - 3, R.y0 - 3, R.x1 - R.x0 + 6, R.y1 - R.y0 + 6); X.fillStyle = '#1B1C1F'; X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0); }
  // chalk on the floor: a dashed centre line down the aisle
  X.save(); X.globalAlpha = 0.28; for (let z = 13.5; z > 2.2; z -= 0.8) chalkPath([p(0, 0, z), p(0, 0, z - 0.4)], 4.5 * 5 / z, CN.chalk, z * 7); X.restore();
  hook(o, 'props', t); hook(o, 'back', t);
  // rows of tables, far to near, each under its strip light; people sit behind them (behind(t, row) is called per row, far first)
  for (let ri = LAB_ROWS.length - 1; ri >= 0; ri--) { const z = LAB_ROWS[ri], L = lights[ri], st = p(-2.6, 3.0, z + 0.4), en = p(2.6, 3.0, z + 0.4);
    line(st[0], st[1], en[0], en[1], 7 * 5 / z, `rgba(230,238,244,${0.25 + 0.75 * L.on})`); glow((st[0] + en[0]) / 2, st[1] + 4, 300 * 5 / z, COLD, 0.25 * L.on, 0.25);
    const fl = p(0, 0, z + 0.4); cone((st[0] + en[0]) / 2, st[1] + 4, (en[0] - st[0]) / 2, fl[0], fl[1], (en[0] - st[0]) / 2 * 1.15, COLD, 0.55 * L.on, t, 14, 20 + ri);
    if (o.behind) { X.save(); o.behind(t, ri); X.restore(); }
    for (const [x0, x1] of [[-2.9, -0.35], [0.35, 2.9]]) { S.shadow((x0 + x1) / 2, z + 0.4, 2.4, 0.5); S.box(x0, x1, 0.72, 0.76, z, z + 0.8, '#3A3B40', { top: '#55565C', topK: 1.05 });
      for (const lx of [x0 + 0.05, x1 - 0.1]) S.box(lx, lx + 0.05, 0, 0.72, z + 0.02, z + 0.07, '#26272B'); }
    if (o.row) { X.save(); o.row(t, ri); X.restore(); } }
  hook(o, 'cast', t); hook(o, 'front', t);
};
function labDoors(t, o) {
  const J = LAB.J.doors, on = buzz(t, 6), L = { x: 0, y: 2.9, z: 3.6, r: 3.6, on, i: 1 }, S = mkSet(J, [L], 0.07), p = J.p, zb = 4.4;
  shell(S, 3.2, 3.0, zb, { floor: '#2A2B2F' }); const pf = p(0, 0.6, 3.6); darkness('ld', [{ x: pf[0], y: pf[1], rx: 900, ry: 520, s: 1 }], 0.92);
  const op = o.doors || [0, 0];
  [[-2.0, -1.1, 0], [1.1, 2.0, 1]].forEach(([x0, x1, i]) => { const a = p(x0, 2.05, zb), b = p(x1, 0, zb), u = op[i] || 0; X.fillStyle = '#0B0B0D'; X.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    const hingeL = i === 0, w = (b[0] - a[0]) * (1 - 0.82 * u); X.save(); X.fillStyle = shade('#45464C', S.k((x0 + x1) / 2, 1, zb - 0.2)); const dx = hingeL ? a[0] : b[0] - w; X.fillRect(dx, a[1], w, b[1] - a[1]);
    X.lineWidth = 2; X.strokeStyle = CN.ink; X.strokeRect(dx, a[1], w, b[1] - a[1]); X.fillStyle = '#8A8780'; X.fillRect(hingeL ? dx + w - 22 : dx + 12, (a[1] + b[1]) / 2, 10, 4); X.restore();
    X.lineWidth = 8; X.strokeStyle = shade('#55565C', S.k(0, 1, zb)); X.strokeRect(a[0] - 4, a[1] - 4, b[0] - a[0] + 8, b[1] - a[1] + 4); });
  { const R = LAB.surf.board; X.fillStyle = shade('#4A4B51', S.k(0, 1.4, zb) + 0.1); X.fillRect(R.x0 - 8, R.y0 - 8, R.x1 - R.x0 + 16, R.y1 - R.y0 + 16); X.fillStyle = '#1B1C1F'; X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0);
    X.fillStyle = shade('#55565C', S.k(0, 1, zb)); X.fillRect(R.x0, R.y1 + 8, R.x1 - R.x0, 6); }
  hook(o, 'props', t); const lp = p(0, 2.95, 3.6), le = p(-1.4, 2.95, 3.6), re = p(1.4, 2.95, 3.6); line(le[0], le[1], re[0], re[1], 8, `rgba(230,238,244,${on})`); glow(lp[0], lp[1], 400, COLD, 0.3 * on, 0.2);
  cone(lp[0], lp[1] + 4, 300, ...p(0, 0, 3.6), 520, COLD, 0.6 * on, t, 30, 31);
  hook(o, 'back', t); hook(o, 'behind', t); hook(o, 'cast', t); hook(o, 'front', t);
}
function labDrawers(t, o) {
  const J = LAB.J.drawers, on = buzz(t, 7), L = { x: 0, y: 2.6, z: 2.4, r: 3.8, on, i: 1 }, S = mkSet(J, [L], 0.06), p = J.p, zb = 3.0;
  shell(S, 3.6, 2.7, zb, { floor: '#2A2B2F' }); darkness('lw', [{ x: 960, y: 420, rx: 760, ry: 480, s: 1 }], 0.93);
  for (let c = 0; c < 8; c++) for (let r = 0; r < 5; r++) { const R = LAB.at.drawer(c, r), kk = S.k(-3.2 + c * 0.8 + 0.4, 2.1 - r * 0.44, zb - 0.4), dx = o.open && o.open.c === c && o.open.r === r ? (o.open.u ?? 1) : 0;
    X.fillStyle = shade('#3E3F45', kk + 0.1); X.fillRect(R.x0, R.y0 + dx * 10, R.x1 - R.x0, R.y1 - R.y0); X.lineWidth = 1.5; X.strokeStyle = CN.ink; X.strokeRect(R.x0, R.y0 + dx * 10, R.x1 - R.x0, R.y1 - R.y0);
    const cx = (R.x0 + R.x1) / 2; X.fillStyle = shade('#8A8780', kk + 0.1); X.fillRect(cx - 30, R.y1 - 34 + dx * 10, 60, 8); X.strokeStyle = shade('#6A6B70', kk); X.strokeRect(cx - 34, R.y0 + 14 + dx * 10, 68, 26); }
  hook(o, 'props', t); const lp = p(0, 2.6, 2.4); line(lp[0] - 500, lp[1], lp[0] + 500, lp[1], 8, `rgba(230,238,244,${on})`); glow(lp[0], lp[1], 500, COLD, 0.25 * on, 0.2);
  hook(o, 'back', t); hook(o, 'behind', t); hook(o, 'cast', t); hook(o, 'front', t);
}
function labRats(t, o) {        // the rat set on the lab floor, the camera low: a fork; the short flat lane LEFT to a small bowl, the ramp RIGHT up to a big one
  const J = LAB.J.rats, on = buzz(t, 8), L = { x: 0, y: 2.0, z: 2.6, r: 2.8, on, i: 1.1 }, S = mkSet(J, [L], 0.05), p = J.p;
  X.fillStyle = CN.void; X.fillRect(-300, -200, 2520, 1480); S.quad([[-6, 0, 12], [6, 0, 12], [6, 0, 0.8], [-6, 0, 0.8]], '#2A2B2F', 1, 0);
  const pf = p(0, 0, 2.6); darkness('lr', [{ x: pf[0], y: pf[1], rx: 1000, ry: 300, s: 1 }], 0.95);
  // lane chalk on the floor
  X.save(); X.globalAlpha = 0.6; for (const zz of [2.25, 2.95]) { chalkLine([p(-1.5, 0, zz), p(0, 0, zz)], 4, CN.chalk, { dash: [26, 16] }); } X.restore();
  const bowl = (x, z, w, full) => { const c = p(x, 0, z), k = J.k(z); S.shadow(x, z, w * 1.6, 0.6); X.save(); X.translate(c[0], c[1]); P([[-w / 2 * k, -0.06 * k], [w / 2 * k, -0.06 * k], [w * 0.36 * k, 0], [-w * 0.36 * k, 0]]); X.fillStyle = shade('#8A8780', S.k(x, 0.1, z)); X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke();
    ell(0, -0.06 * k, w / 2 * k, 0.025 * k); X.fillStyle = '#1D1E21'; X.fill(); if (full) for (let i = 0; i < 6; i++) { circ((rnd(i) - 0.5) * w * 0.6 * k, -0.07 * k, 3.5); X.fillStyle = CN.chalkW; X.fill(); } X.restore(); };
  const flat = o.ramp !== 'ramp'; if (flat) bowl(-1.15, 2.6, 0.16, false);
  // the ramp: rises to the right to a platform with the big bowl
  const rk = S.k(0.8, 0.2, 2.6); S.quad([[0.35, 0, 2.3], [0.95, 0.28, 2.3], [0.95, 0.28, 2.9], [0.35, 0, 2.9]], '#4A4B51', rk * 1.2); S.quad([[0.35, 0, 2.3], [0.95, 0.28, 2.3], [0.95, 0, 2.3]], '#3A3B40', rk);
  S.box(0.95, 1.55, 0, 0.28, 2.3, 2.9, '#3A3B40', { top: '#4E4F55' }); for (let i = 1; i < 6; i++) { const a = p(0.35 + i * 0.1, i * 0.0467, 2.3), b = p(0.35 + i * 0.1, i * 0.0467, 2.9); line(a[0], a[1], b[0], b[1], 1.5, CN.ink); }
  const bt = p(1.25, 0.28, 2.6), bk = J.k(2.6), w = 0.3; X.save(); X.translate(bt[0], bt[1]); P([[-w / 2 * bk, -0.08 * bk], [w / 2 * bk, -0.08 * bk], [w * 0.36 * bk, 0], [-w * 0.36 * bk, 0]]); X.fillStyle = shade('#8A8780', rk + 0.2); X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke();
  ell(0, -0.08 * bk, w / 2 * bk, 0.03 * bk); X.fillStyle = '#1D1E21'; X.fill(); for (let i = 0; i < 9; i++) { circ((rnd(i + 3) - 0.5) * w * 0.7 * bk, -0.09 * bk - (i % 3) * 3, 4); X.fillStyle = CN.chalkW; X.fill(); } X.restore();
  hook(o, 'props', t); const lp = p(0, 2.0, 2.6); cone(lp[0], -100, 30, ...p(0.1, 0, 2.6), 760, COLD, 0.9 * on, t, 24, 40);
  hook(o, 'back', t); hook(o, 'behind', t); hook(o, 'cast', t); hook(o, 'front', t);
}

// =====================================================================================================================================
// GYM (night: strip lights over the treadmills, empty machines, the front desk's locked cabinet, the door)
// =====================================================================================================================================
const GYM = { at: {}, surf: {}, J: { floor: PJ(960, 380, 1000, 1.6), lockers: PJ(960, 400, 1000, 1.5) } };
(() => { const J = GYM.J.floor, a = GYM.at, s = GYM.surf; a.treadmill = i => J.spot(-2.6 + i * 1.1, 6.0, 2.4, -0.6); a.desk = J.spot(-2.6, 4.9, 2.2, -0.4);
  const cb = J.p(-2.7, 1.32, 4.5); a.cabinet = { x: cb[0], y: cb[1], cam: camAt(cb[0], cb[1], 3) }; a.door = J.spot(2.5, 8.6, 2.0, -0.5); a.machine = J.spot(1.3, 6.4, 2.2, -0.5);
  s.doorWall = rectOf(J, 3.1, 4.05, 0.9, 2.4, 9); a.doorWall = { x: (s.doorWall.x0 + s.doorWall.x1) / 2, y: (s.doorWall.y0 + s.doorWall.y1) / 2, cam: camAt((s.doorWall.x0 + s.doorWall.x1) / 2 - 60, (s.doorWall.y0 + s.doorWall.y1) / 2, 3.2) };
  const L = GYM.J.lockers; GYM.locker = i => rectOf(L, -3.0 + i * 0.75 + 0.04, -3.0 + i * 0.75 + 0.71, 0.12, 1.86, 3.6); s.locker = GYM.locker;
  a.bench = x => { const q = L.p(x, 0.45, 2.75); return { x: q[0], y: q[1], area: 'lockers' }; }; a.lockers = { ...L.spot(0, 2.4, 1.0, -0.5), area: 'lockers' }; })();
PLACES.gym = function (t, o = {}) { CN.t = t; if ((o.area || 'floor') === 'lockers') return gymLockers(t, o);
  const J = GYM.J.floor, on = (o.strips ?? 1), L = { x: -1.5, y: 3.1, z: 6.4, r: 4.4, on: on * buzz(t, 9), i: 1.05 }, L2 = { x: 2.0, y: 3.1, z: 5.4, r: 2.6, on: 0.45 * on, i: 1 }, S = mkSet(J, [L, L2], 0.06), p = J.p, zb = 9, hw = 4.2;
  shell(S, hw, 3.3, zb, { floor: '#2A2B2F', boards: 0.7, tiles: 0 });
  const pf = p(-1.5, 0, 6.4), pf2 = p(2.0, 0, 5.4); darkness('g' + Math.round(on * 10), [{ x: pf[0], y: pf[1] - 60, rx: 760 * on + 10, ry: 300, s: on }, { x: pf2[0], y: pf2[1] - 40, rx: 420 * on + 10, ry: 220, s: 0.6 * on }, { x: p(-1.5, 1.8, zb)[0], y: p(0, 1.8, zb)[1], rx: 600, ry: 280, s: 0.6 * on }]);
  // the back wall: tall night windows, the door (right) and the wall beside it for tallies
  { const a = p(-3.9, 2.75, zb), b = p(1.3, 0.9, zb); X.fillStyle = '#0C0D10'; X.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); for (let i = 0; i < 12; i++) { X.fillStyle = `rgba(200,190,170,${0.1 + 0.12 * rnd(i * 4)})`; X.fillRect(a[0] + rnd(i) * (b[0] - a[0]), a[1] + (0.5 + rnd(i * 2) * 0.45) * (b[1] - a[1]), 3, 3); }
    for (let i = 0; i <= 5; i++) line(lerp(a[0], b[0], i / 5), a[1], lerp(a[0], b[0], i / 5), b[1], 4, '#2E2F34'); X.lineWidth = 4; X.strokeStyle = '#2E2F34'; X.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  { const a = p(2.0, 2.2, zb), b = p(3.0, 0, zb), u = o.door ?? 0, w = (b[0] - a[0]) * (1 - 0.8 * u); X.fillStyle = '#0B0B0D'; X.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); X.fillStyle = shade('#45464C', S.k(2.5, 1, zb)); X.fillRect(a[0], a[1], w, b[1] - a[1]);
    X.fillStyle = 'rgba(150,150,150,0.15)'; X.fillRect(a[0] + w * 0.2, a[1] + 14, w * 0.6, 40); X.lineWidth = 2; X.strokeStyle = CN.ink; X.strokeRect(a[0], a[1], w, b[1] - a[1]); X.fillStyle = '#8A8780'; X.fillRect(a[0] + w - 12, (a[1] + b[1]) / 2, 6, 4); }
  // treadmills (face us: the belt runs toward the camera), the weight-stack machine, a bench
  for (let i = 0; i < 3; i++) { const x = -2.6 + i * 1.1, z0 = 5.7, z1 = 7.3, kk = S.k(x, 0.3, 6.4); S.shadow(x, 6.4, 1.2, 0.5); S.box(x - 0.38, x + 0.38, 0, 0.18, z0, z1, '#26272B', { top: '#2E2F34' });
    const off = (t * 1.6 * (o.belt ?? 0)) % 0.3; for (let z = z0 + off; z < z1; z += 0.3) { const a = p(x - 0.32, 0.181, z), b = p(x + 0.32, 0.181, z); line(a[0], a[1], b[0], b[1], 1.2, '#1A1B1E'); }
    for (const sx of [-0.36, 0.36]) { const a = p(x + sx, 0.18, z1 - 0.1), b = p(x + sx, 1.3, z1 - 0.15), c = p(x + sx, 1.0, z0 + 0.6); line(a[0], a[1], b[0], b[1], 5, shade('#55565C', kk)); line(b[0], b[1] + 30, c[0], c[1], 4, shade('#55565C', kk)); }
    S.box(x - 0.36, x + 0.36, 1.2, 1.45, z1 - 0.2, z1 - 0.1, '#3A3B40'); const sc = p(x, 1.33, z1 - 0.21); X.fillStyle = `rgba(160,170,176,${0.4 * on})`; X.fillRect(sc[0] - 16, sc[1] - 5, 32, 10); }
  { const x = 1.3, z = 6.9, kk = S.k(x, 1, z); S.shadow(x, z, 1.2, 0.5); S.box(x - 0.5, x - 0.42, 0, 2.1, z, z + 0.08, '#3A3B40'); S.box(x + 0.42, x + 0.5, 0, 2.1, z, z + 0.08, '#3A3B40'); S.box(x - 0.5, x + 0.5, 2.02, 2.1, z, z + 0.08, '#3A3B40');
    for (let i = 0; i < 10; i++) S.box(x - 0.25, x + 0.25, 0.1 + i * 0.07, 0.16 + i * 0.07, z + 0.01, z + 0.06, '#55565C'); const a = p(x, 2.05, z), b = p(x, 0.82, z); line(a[0], a[1], b[0], b[1], 1.5, CN.chalk);
    S.box(2.1, 3.3, 0.38, 0.46, 4.9, 5.25, '#3A3B41', { top: '#45464C' }); for (const lx of [2.2, 3.15]) S.box(lx, lx + 0.06, 0, 0.38, 5.0, 5.1, '#26272B'); }
  hook(o, 'props', t);
  { for (const [Lx, Lz, w, Li] of [[-1.5, 6.4, 2.4, L], [2.0, 5.4, 1.2, L2]]) { const a = p(Lx - w / 2, 3.15, Lz), b = p(Lx + w / 2, 3.15, Lz); line(a[0], a[1], b[0], b[1], 7, `rgba(230,238,244,${0.2 + 0.8 * Li.on})`); glow((a[0] + b[0]) / 2, a[1], 260, COLD, 0.25 * Li.on, 0.25);
    cone((a[0] + b[0]) / 2, a[1] + 4, (b[0] - a[0]) / 2, ...p(Lx, 0, Lz), (b[0] - a[0]) * 0.7, COLD, 0.6 * Li.on, t, 20, 50 + Lz); } }
  hook(o, 'back', t); hook(o, 'behind', t);
  // the front desk (left, foreground) with the locked cabinet on it
  { S.shadow(-2.6, 4.5, 1.8, 0.6); S.box(-3.3, -1.9, 0, 1.05, 4.2, 4.8, '#34353A', { top: '#4E4F55' }); const ck = S.k(-2.7, 1.3, 4.5), u = o.cabinet ?? 0;
    S.box(-3.05, -2.35, 1.05, 1.6, 4.4, 4.7, '#2A2B30'); const a = p(-3.0, 1.55, 4.4), b = p(-2.4, 1.1, 4.4); X.fillStyle = '#121316'; X.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    for (let i = 0; i < 3; i++) { const hx = lerp(a[0], b[0], (i + 0.5) / 3), hy = a[1] + 18; X.beginPath(); X.arc(hx, hy + 14, 14, Math.PI, 0); X.lineWidth = 4; X.strokeStyle = shade('#8A8780', ck + 0.3); X.stroke(); X.fillStyle = shade('#8A8780', ck + 0.3); X.fillRect(hx - 17, hy + 12, 6, 12); X.fillRect(hx + 11, hy + 12, 6, 12); }
    const gw = (b[0] - a[0]) * (1 - 0.85 * u); X.fillStyle = 'rgba(180,190,196,0.10)'; X.fillRect(a[0], a[1], gw, b[1] - a[1]); X.lineWidth = 2; X.strokeStyle = shade('#6A6B70', ck); X.strokeRect(a[0], a[1], gw, b[1] - a[1]);
    if (u < 0.5) { const lk = [a[0] + gw - 10, (a[1] + b[1]) / 2]; rr(lk[0] - 5, lk[1], 10, 9, 2); X.fillStyle = '#8A8780'; X.fill(); X.beginPath(); X.arc(lk[0], lk[1], 4, Math.PI, 0); X.strokeStyle = '#8A8780'; X.lineWidth = 2; X.stroke(); } }
  hook(o, 'cast', t); hook(o, 'front', t);
};
function gymLockers(t, o) {
  const J = GYM.J.lockers, on = buzz(t, 10), L = { x: 0, y: 2.6, z: 2.8, r: 4.0, on, i: 1.05 }, S = mkSet(J, [L], 0.06), p = J.p, zb = 3.6;
  shell(S, 3.6, 2.7, zb, { floor: '#2A2B2F', boards: 0.4 }); const pf = p(0, 0.8, 2.8); darkness('gl', [{ x: pf[0], y: pf[1], rx: 1000, ry: 480, s: 1 }], 0.92);
  for (let i = 0; i < 8; i++) { const R = GYM.locker(i), kk = S.k(-3.0 + i * 0.75 + 0.37, 1, zb - 0.3), open = o.open === i;
    if (open) { X.fillStyle = '#0B0B0D'; X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0); const hk = [(R.x0 + R.x1) / 2, R.y0 + 60]; line(hk[0], hk[1] - 10, hk[0], hk[1] + 10, 3, '#6A6B70');
      X.save(); X.translate(R.x0, 0); X.scale(0.18, 1); X.fillStyle = shade('#55565C', kk); X.fillRect(-(R.x1 - R.x0) * 0.6, R.y0, (R.x1 - R.x0), R.y1 - R.y0); X.restore(); continue; }
    X.fillStyle = shade('#45464C', kk + 0.05); X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0); X.lineWidth = 2; X.strokeStyle = CN.ink; X.strokeRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0);
    for (let v = 0; v < 4; v++) line(R.x0 + 24, R.y0 + 22 + v * 10, R.x1 - 24, R.y0 + 22 + v * 10, 2, shade('#26272B', kk)); X.fillStyle = shade('#8A8780', kk + 0.1); X.fillRect(R.x1 - 26, (R.y0 + R.y1) / 2 - 16, 8, 32); }
  { const a = p(-3.05, 1.9, zb - 0.01); X.fillStyle = '#2E2F34'; X.fillRect(a[0], a[1] - 14, p(3.05, 0, zb)[0] - a[0], 14); }
  S.shadow(0, 2.75, 4.6, 0.55); S.box(-2.0, 2.0, 0.4, 0.46, 2.6, 2.92, '#4A4B51', { top: '#5A5B61', topK: 1.05 }); for (const lx of [-1.85, 1.75]) S.box(lx, lx + 0.08, 0, 0.4, 2.7, 2.82, '#26272B');
  hook(o, 'props', t); const lp = p(0, 2.62, 2.8); line(lp[0] - 380, lp[1], lp[0] + 380, lp[1], 8, `rgba(230,238,244,${on})`); glow(lp[0], lp[1], 420, COLD, 0.25 * on, 0.2); cone(lp[0], lp[1] + 4, 380, ...p(0, 0, 2.8), 640, COLD, 0.5 * on, t, 26, 60);
  hook(o, 'back', t); hook(o, 'behind', t); hook(o, 'cast', t); hook(o, 'front', t);
}

// =====================================================================================================================================
// DESKS (two desks under one lamp): desk 1 RIGHT (keeps going, the finished figures line up), desk 2 LEFT (gives up, chair empty at the end)
// =====================================================================================================================================
const DESKS = { at: {}, surf: {}, J: PJ(960, 380, 1000, 1.45) };
(() => { const J = DESKS.J; DESKS.at.d1 = J.spot(1.35, 4.95, 2.4, -1.0); DESKS.at.d2 = J.spot(-1.35, 4.95, 2.4, -1.0); DESKS.surf.board = rectOf(J, -1.15, 1.15, 1.45, 2.25, 6.5);
  DESKS.at.top1 = (u) => { const q = J.p(lerp(0.5, 2.2, u), 0.76, 3.85); return { x: q[0], y: q[1] }; }; DESKS.at.top2 = (u) => { const q = J.p(lerp(-2.2, -0.5, u), 0.76, 3.85); return { x: q[0], y: q[1] }; };
  DESKS.at.board = { x: 960, y: (DESKS.surf.board.y0 + DESKS.surf.board.y1) / 2, cam: camAt(960, (DESKS.surf.board.y0 + DESKS.surf.board.y1) / 2, 3.4) }; })();
function deskFigure(x, y, s, done = true) { X.save(); X.translate(x, y); X.scale(s, s); const c = done ? CN.chalkW : '#8E8B85';
  castPoly([[-9, 0], [9, 0], [7, -22], [-7, -22]], c, 2, CN.stone); circ(0, -30, 8); X.fillStyle = c; X.fill(); X.lineWidth = 2; X.strokeStyle = CN.stone; X.stroke(); line(-7, -18, -14, -8, 3, CN.stone); line(7, -18, 14, -8, 3, CN.stone); X.restore(); }
PLACES.desk = function (t, o = {}) { CN.t = t;
  const J = DESKS.J, on = buzz(t, 11), L = { x: 0, y: 2.25, z: 4.3, r: 3.6, on, i: 1.05 }, S = mkSet(J, [L], 0.06), p = J.p, zb = 6.5;
  shell(S, 3.6, 2.8, zb, { floor: '#2B2C30', boards: 0.4 }); const pf = p(0, 0.6, 4.3), pw = p(0, 1.6, zb); darkness('2d', [{ x: pf[0], y: pf[1], rx: 980, ry: 420, s: 1 }, { x: pw[0], y: pw[1], rx: 560, ry: 300, s: 0.7 }]);
  { const R = DESKS.surf.board; X.fillStyle = shade('#4A4B51', S.k(0, 1.8, zb) + 0.1); X.fillRect(R.x0 - 8, R.y0 - 8, R.x1 - R.x0 + 16, R.y1 - R.y0 + 16); X.fillStyle = '#1B1C1F'; X.fillRect(R.x0, R.y0, R.x1 - R.x0, R.y1 - R.y0); }
  for (const x of [-1.35, 1.35]) { if (!(x < 0 && o.chair2Empty === 'gone')) { S.box(x - 0.3, x + 0.3, 0.44, 0.5, 4.8, 5.2, '#232428'); S.box(x - 0.28, x + 0.28, 0.5, 1.0, 5.2, 5.25, '#2A2B2F'); } }
  hook(o, 'props', t); const lp = p(0, 2.25, 4.3); line(lp[0], lp[1] - 24, lp[0], -200, 2, '#1A1B1E');
  X.save(); X.translate(lp[0], lp[1]); P([[-30, -24], [30, -24], [56, 8], [-56, 8]]); X.fillStyle = '#2E2F34'; X.fill(); X.lineWidth = 2; X.strokeStyle = CN.ink; X.stroke(); ell(0, 8, 56, 8); X.fillStyle = `rgba(248,240,226,${0.2 + 0.8 * on})`; X.fill(); X.restore();
  glow(lp[0], lp[1] + 10, 140, W2L, 0.35 * on); cone(lp[0], lp[1] + 10, 50, ...p(0, 0.76, 4.1), 760, W2L, 0.9 * on, t, 34, 70);
  hook(o, 'back', t); hook(o, 'behind', t);
  for (const [x0, x1] of [[-2.3, -0.4], [0.4, 2.3]]) { S.shadow((x0 + x1) / 2, 4.05, 2.1, 0.5); S.box(x0, x1, 0.72, 0.76, 3.7, 4.4, '#3A3B40', { top: '#56575D', topK: 1 }); S.box(x0 + 0.04, x1 - 0.04, 0.3, 0.72, 3.72, 3.74, '#26272B'); }
  for (let i = 0; i < (o.figures1 ?? 0); i++) { const q = DESKS.at.top1(0.08 + i * 0.1); deskFigure(q.x, q.y, 1.1); }
  for (let i = 0; i < (o.figures2 ?? 0); i++) { const q = DESKS.at.top2(0.08 + i * 0.1); deskFigure(q.x, q.y, 1.1); }
  for (let i = 0; i < (o.parts2 ?? 0); i++) { const q = DESKS.at.top2(0.15 + rnd(i) * 0.7); X.save(); X.translate(q.x, q.y - 3); X.rotate(rnd(i * 3) * 3); X.fillStyle = '#8E8B85'; X.fillRect(-7, -3, 14, 6); X.restore(); }
  hook(o, 'cast', t); hook(o, 'front', t);
};
