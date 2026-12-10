// p45 (paragraph 45): "Same Sunday night. Same report. But this time, there's an if-then plan on the fridge. ... The dishes stay in the sink."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function per place.
// Views: x_window (street: p01's own crane up into the one lit window, mirrored; pulse on "report") -> x_fridge (front-on medium of the
// fridge door, p31-p33's plan carried exactly from p44, push in) -> x_clock (insert: the clock hits eight on "eight"; pull out on "dinner":
// he sets a plate in the sink on "over", looks right toward the desk) -> x_write (front-on from his seat: a hand lifts the lid on "open",
// grey lines fill a paragraph from "write") -> x_earbuds (insert: earbuds and their case beside the laptop, rack focus from the screen on
// "podcast", slow arc) -> x_tally (close, front-on: p37's tally row carried, glide right to the empty spot and the chalk stub on the ledge;
// pulse on "next") -> x_reward (the cup waiting by the kettle; a small slate behind it chalks 'for the / effort' + green check on its words;
// beat x_dishes: whip round to the sink, dishes still in it, the doorway framing the lit desk lamp and him writing beyond; slow pull out).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p45_t = null;
function p45_T() {
  if (p45_t) return p45_t;
  const sh = TL.shots.find(s => s.id === 'p45'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  return (p45_t = { t0: sh.t0, t1: sh.t1, same: w('Same'), report: w('report'), but: w('But'), ifthen: w('if-then'), plan: w('plan'),
    fridge: w('fridge'), eight: w('eight'), dinner: w('dinner'), over: w('over'), open: w('open'), write: w('write'), paragraph: w('paragraph'),
    podcast: w('podcast'), dull: w('dull'), tally: w('tally'), waiting: w('waiting'), next: w('next'), mark: w('mark'),
    reward: w('reward'), aside: w('aside'), forE: w('for the effort'), effort: w('effort'), result: w('result'), dishes: w('dishes'), sink: w('sink') });
}
const p45_sm = u => u * u * (3 - 2 * u);
function p45_clock(t) {                       // p44 ended ~7:57; the minute hand reaches twelve on "eight" (as p34's h3_eight)
  const T = p45_T();
  return t < T.eight ? 20 - 0.014 * clamp((T.eight - t) / 0.45) : 20 + (t - T.eight) / 3600;
}

// ---------- 2. the street: p01's own block of flats and lit window, the hero at his desk inside (mirror of the cold open) ----------
function p45_street(t, cam) {
  const P = STREET.at.window.p;
  PLACES.street(t, { cam, lit: 'one', dishes: 4, lamp: 0.75,
    behind: () => S3D.light(STREET.S, 'G2', { p: [0, 2.5, 9], c: [0.5, 0.5, 0.55], r: 24 }),   // a faint pool so the block reads
    inside: () => S3D.person('hero', HERO, [P[0], P[1], P[2] + 0.05], { t, pose: 'sit', look: -0.15, lookY: 0.35, light: -1 }) });
}

// ---------- 3. home kitchen (one world function): p44's kitchen, the fridge plan, the cup by the kettle, a small slate ----------
const P45_POOL = [-3.0, 1.6, -1.5];           // = p44's modest warm pool in front of the fridge (never in frame)
const P45_CUPL = [-5.2, 1.75, -2.2];          // a modest local lift for the kettle counter (as p26's h1_pick)
const P45_SL = { x0: -5.88, x1: -5.56, y0: 0.965, y1: 1.155, z: -2.871 };   // the slate's chalk face (world m), left of the cup
function p45_door(chk) {                      // the fridge door, carried exactly from p31-p33 (= p44_door's spots and sizes)
  const off = chk ? {} : { check: false };
  HOME.tally('fridge', 0.5, 0.17, 0.15, 3, CN.chalkW, { name: 'p45 tally', ...off });
  HOME.text('fridge', 'decide the “when”', 0.5, 0.36, 0.08, { name: 'p45 h1', ...off });
  HOME.text('fridge', 'in advance', 0.5, 0.51, 0.08, { name: 'p45 h2', ...off });
  HOME.text('fridge', "if it's eight o'clock", 0.5, 0.62, 0.055, { name: 'p45 l1', ...off });
  HOME.text('fridge', 'and dinner is over', 0.5, 0.71, 0.055, { name: 'p45 l2', ...off });
  HOME.text('fridge', 'then open the document', 0.5, 0.80, 0.055, { name: 'p45 l3', ...off });
  HOME.text('fridge', 'implementation', 0.72, 0.875, 0.04, { name: 'p45 n1', ...off });
  HOME.text('fridge', 'intention', 0.72, 0.935, 0.04, { name: 'p45 n2', ...off });
}
function p45_slate() {                        // a small school slate propped on the counter behind-left of the cup (scene-built prop)
  S3D.pool(HOME.S, 'p45 slate', () => { const g = S3D.group([0, 0, 0]), W = '#8A7C68', cx = (P45_SL.x0 + P45_SL.x1) / 2, cy = (P45_SL.y0 + P45_SL.y1) / 2;
    S3D.box(0.34, 0.21, 0.014, '#1E1F22', [cx, cy, P45_SL.z - 0.008], { parent: g, idg: 'p45slate' });
    S3D.box(0.37, 0.022, 0.024, W, [cx, P45_SL.y1 + 0.011, P45_SL.z - 0.008], { parent: g, idg: 'p45frame' });
    S3D.box(0.37, 0.022, 0.024, W, [cx, P45_SL.y0 - 0.011, P45_SL.z - 0.008], { parent: g, idg: 'p45frame' });
    for (const x of [P45_SL.x0 - 0.007, P45_SL.x1 + 0.007]) S3D.box(0.022, 0.234, 0.024, W, [x, cy, P45_SL.z - 0.008], { parent: g, idg: 'p45frame' });
    S3D.box(0.06, 0.012, 0.012, '#E4E0D6', [cx + 0.09, 0.931, P45_SL.z + 0.04], { parent: g, idg: 'p45chalk' });   // a chalk stick at its foot
    S3D.contactShadow(cx, 0.927, P45_SL.z + 0.01, 0.42, 0.08, 0.6);
    return g; });
}
function p45_slateChalk(t, chk) {             // 'for the / effort' + green check, written on "for the effort"
  const T = p45_T(), q = [[P45_SL.x0, P45_SL.y1, P45_SL.z], [P45_SL.x1, P45_SL.y1, P45_SL.z], [P45_SL.x1, P45_SL.y0, P45_SL.z], [P45_SL.x0, P45_SL.y0, P45_SL.z]];
  const sf = S3D.quadSurf(q, [0, 0, 1], 'p45 slate'); if (!sf) return;
  const A = faceA(sf); if (A <= 0) return;
  X.save(); X.globalAlpha = A;
  const cx = (sf.x0 + sf.x1) / 2, H = sf.y1 - sf.y0, size = sf.size(0.05), o = chk ? {} : { check: false };
  chalkText(sf, 'for the', cx, sf.y0 + H * 0.4, size, { align: 'center', t0: T.forE - 0.05, dur: 0.3, name: 'p45 for', ...o });
  chalkText(sf, 'effort', cx - size * 0.35, sf.y0 + H * 0.8, size * 1.1, { align: 'center', key: 'effort', mark: '✓', markCol: GREEN,
    t0: T.effort - 0.04, dur: 0.42, name: 'p45 effort', ...o });
  X.restore();
}
function p45_plate(x, y, U) {                 // a dinner plate held level (seen almost edge-on) = p34_plate
  X.save(); X.fillStyle = '#D9D5CC'; X.strokeStyle = '#8E8A82'; X.lineWidth = Math.max(1, 2.6 * U);
  X.beginPath(); X.ellipse(x - 12 * U, y - 2 * U, 33 * U, 7.5 * U, 0, 0, Math.PI * 2); X.fill(); X.stroke();
  X.strokeStyle = '#B5B1A8'; X.lineWidth = Math.max(0.8, 1.8 * U); X.beginPath(); X.ellipse(x - 12 * U, y - 3 * U, 20 * U, 4 * U, 0, 0, Math.PI * 2); X.stroke(); X.restore();
}
function p45_heroK(t) {                       // at the sink: plate held, set down on "over", then a look right toward the desk
  const T = p45_T(), a = HOME.at.sink.p, set = T.over + 0.05;
  const pose = [[T.t0, 'hold'], [T.dinner - 0.05, 'reachDown'], [set + 0.15, 'stand']];
  const prop = t < set ? { R: { kind: 'custom', draw: (x, y, U) => p45_plate(x, y, U / 44) } } : undefined;
  S3D.person('hero', HERO, [a[0], 0, a[2]], { t, pose, blend: 0.3, prop, look: t < set + 0.1 ? 0 : 0.45,
    lookY: t < set + 0.1 ? 0.7 : 0.05, lid: t < set + 0.1 ? 0.65 : 0.5, brow: 'flat', mouth: t > set + 0.2 ? 0.06 : 0 });
}
function p45_heroDesk(t) {                    // seen far off through the doorway: at the desk, typing, facing back down the flat
  S3D.person('hero', HERO, HOME.at.seat.p, { t, pose: 'typing', tap: 4, lookY: 0.3, brow: 0.4, lid: 0.5 });
}
function p45_kitchen(t, cam, o = {}) {
  const T = p45_T();
  PLACES.home(t, { area: 'kitchen', cam, light: o.light ?? 0.62, doorSpill: o.doorSpill, bulb: o.bulb, dishes: t >= T.over + 0.05 ? 5 : 4, tap: 'drip', rack: 2, clock: p45_clock(t),
    kettleCup: true, lamp: 0.75, lid: 1, lines: 0.45, screen: 0.8,
    props: () => p45_slate(),
    behind: () => {
      S3D.light(HOME.S, 'L3', { p: o.pool || P45_POOL, c: RGB('#F6DDB4', (o.poolK ?? 1.1) * buzz(t, 45)), r: 3.0 });
      if (o.hero) p45_heroK(t);
      if (o.desk) p45_heroDesk(t);
    },
    front: () => { p45_door(!!o.fridgeChk); p45_slateChalk(t, o.slateChk !== false); } });
}

// ---------- 4. home desk (one world function): p40's desk (jar, drafts, sticky), the lid, the lines, the earbuds ----------
const P45_DESKL = [6.35, 1.45, -0.85];        // a modest local lift on the laptop and the earbuds (never in frame)
const P45_BUDS = [5.86, 0.75, -1.12];         // = HOME's earbuds spot beside the laptop (HOME's two spheres hidden; ours below)
function p45_buds() {                         // an open earbud case (a white pill-box, lid tipped back) and two earbuds in front of it,
  const g = S3D.pool(HOME.S, 'p45 buds', () => {   // stems parallel; the whole group turned square to budA/budB (scene-built: HOME's are two dots)
    const g = S3D.group([0, 0, 0], { rot: [0, 0.85, 0] }), C = '#E4E0D6', E = '#D4CFC5', W = 0.058, H = 0.036, D = 0.026, Hl = 0.012, k = 0.02;
    const oval = (par, h, y, col, o = {}) => S3D.cyl(k, k, h, col, [0, y + h / 2, 0], { parent: par, seg: 28, smooth: true, scale: [W / (2 * k), 1, D / (2 * k)], ...o });   // a pill-box section
    const cs = S3D.group([0, 0, -0.032], { parent: g });
    oval(cs, H, 0, C, { idg: 'p45case' });                                                               // the body: one smooth pill-box
    oval(cs, 0.0015, H, '#2A2B2F', { scale: [(W - 0.008) / (2 * k), 1, (D - 0.007) / (2 * k)], noInk: true });   // the open mouth
    for (const sx of [-1, 1]) S3D.cyl(0.0042, 0.0042, 0.002, '#5A5B61', [sx * 0.012, H + 0.0018, 0], { parent: cs, seg: 12, noInk: true });   // the two stem slots
    const lid = S3D.group([0, H, -D / 2 + 0.001], { parent: cs, rot: [-2.15, 0, 0] });              // hinged at the back, tipped open and leaning back
    S3D.box(0.014, 0.005, 0.005, '#9A968E', [0, H - 0.001, -D / 2 + 0.0015], { parent: cs, idg: 'p45case' });   // the hinge
    const lc = S3D.group([0, 0, D / 2], { parent: lid });
    oval(lc, Hl, 0, E, { idg: 'p45lid' });
    S3D.sphere(k, E, [0, Hl, 0], { parent: lc, seg: 20, scale: [W / (2 * k), 0.006 / k, D / (2 * k)], idg: 'p45lid' });   // its domed top
    S3D.contactShadow(0, 0.001, -0.032, 0.09, 0.06, 0.55);
    for (const [bx, bz] of [[-0.022, 0.022], [-0.016, 0.048]]) {                                    // two buds lying flat, heads left, stems right
      const b = S3D.group([bx, 0, bz], { parent: g });
      S3D.sphere(0.0095, C, [0, 0.0085, 0], { parent: b, seg: 16, scale: [1.05, 0.9, 1.2], rot: [0, 0.35, 0], idg: 'p45bud' + bz });   // the rounded bud
      S3D.cyl(0.0032, 0.0032, 0.031, C, [0.0225, 0.0034, 0.002], { parent: b, rot: [0, 0, -Math.PI / 2], seg: 12, idg: 'p45bud' + bz });   // the straight stem
      S3D.cyl(0.0033, 0.0033, 0.002, '#8E8B84', [0.0385, 0.0034, 0.002], { parent: b, rot: [0, 0, -Math.PI / 2], seg: 12, noInk: true });  // its metal tip
      S3D.sphere(0.0034, '#3A3B40', [-0.003, 0.0145, 0.004], { parent: b, seg: 8, noInk: true });      // the speaker mesh
      S3D.contactShadow(bx + 0.012, 0.001, bz, 0.05, 0.022, 0.5); }
    return g; });
  g.position.set(...P45_BUDS);
}
function p45_lidU(t) { const T = p45_T(); return p45_sm(clamp((t - (T.open - 0.1)) / 0.6)); }
function p45_lines(t) { const T = p45_T(); return t < T.write - 0.05 ? 0 : Math.min(0.43, 0.43 * (t - T.write + 0.05) / 1.2); }
function p45_lidHand(t) {                     // his right hand from below frame, the back of it to us: fingers together, their tips hooked over
  const T = p45_T(), R = HOME.S.R; R.lid.updateMatrixWorld(true);   // the lid's top edge (right of centre; clipped there, so they go behind it), lifts
  const W = (y, z) => { const v = R.lid.localToWorld(new THREE.Vector3(-0.006, y, z)); return [v.x, v.y, v.z]; };   // it with the lid, slides down before "write"
  const e = W(0.235, -0.06), g = S3D.toScreen(e), a0 = S3D.toScreen(W(0.235, 0.2)), a1 = S3D.toScreen(W(0.235, -0.2)); if (!g || !a0 || !a1 || g[2] <= 0.05) return;
  const size = 0.07 * S3D.ppm(e);
  const inU = p45_sm(clamp((t - (T.open - 0.36)) / 0.24)), outU = p45_sm(clamp((t - (T.open + 0.56)) / 0.4));
  if (outU >= 1) return;
  const ang = -Math.PI / 2 - 0.22, off = (1 - inU) * 640 + outU * 820, dx = Math.cos(ang), dy = Math.sin(ang);
  const wx = g[0] - dx * size * 1.3, wy = g[1] - dy * size * 1.3 + off;
  X.save();                                     // clip away what lies beyond the edge line (the fingertips over the edge, behind the lid)
  const ex = a1[0] - a0[0], ey = a1[1] - a0[1], L = Math.hypot(ex, ey) || 1, ux = ex / L * 4000, uy = ey / L * 4000, nx = -uy, ny = ux;
  const sgn = ((wx - a0[0]) * nx + (wy - a0[1]) * ny) > 0 ? 1 : -1;   // the side the wrist is on
  X.beginPath(); X.moveTo(a0[0] - ux, a0[1] - uy); X.lineTo(a0[0] + ux, a0[1] + uy); X.lineTo(a0[0] + ux + sgn * nx, a0[1] + uy + sgn * ny); X.lineTo(a0[0] - ux + sgn * nx, a0[1] - uy + sgn * ny); X.closePath(); X.clip();
  HAND({ x: wx, y: wy, ang, size, thumb: -1, shape: 'rest', sleeve: 'fit', sleeveLen: 6, t });
  X.restore();
}
function p45_desk(t, cam, o = {}) {
  const u = o.lid ?? 1;
  PLACES.home(t, { area: 'desk', cam, lamp: 0.75, lid: u, screen: 0.75 * clamp((u - 0.4) / 0.6), lines: o.lines ?? 0.45, cursor: true,
    sticky: true, earbuds: false, gymBag: true, drafts: typeof P40_D1 !== 'undefined' ? P40_D1 : 8,
    props: () => { p45_buds(); if (typeof p40_jar === 'function') p40_jar(); },
    behind: () => S3D.light(HOME.S, 'L2', o.l2 ? { p: o.l2.p, c: RGB('#E9DFCB', o.l2.k * buzz(t, 46)), r: o.l2.r }
      : { p: P45_DESKL, c: RGB('#E9DFCB', 0.45 * buzz(t, 46)), r: 1.6 }),
    front: () => {
      HOME.text('sticky', 'page count', 0.5, 0.24, 0.0075, { name: 'p45 page', check: false });          // p39's sticky note, carried
      HOME.tally('sticky', 0.2, 0.66, 0.012, 8, CN.chalkW, { name: 'p45 sticky', check: false });
      if (typeof p40_glass === 'function') p40_glass();
      if (o.front) o.front(); } });
}

// ---------- 5. home hall (one world function): p37's tally wall, carried exactly; the chalk stub on the ledge ----------
const P45_HPOOL = [-1.1, 1.7, -1.6];          // = P37_POOL: the wall's modest local light (never in frame)
const P45_U0 = 0.36, P45_V0 = 0.74, P45_HM = 0.26;   // = p37's progress row (right of p35's four at u 0.12)
const P45_DU = 0.2 * P45_HM / 2.2, P45_G2 = P45_U0 + (4 * 0.2 * P45_HM + 0.42 * P45_HM) / 2.2;
function p45_wall() {                         // p37's end state: four + a gate of five + three, each progress stroke glowing faint green, tiny checks
  const C = CN.chalkW, off = { check: false };   // a deliberate glide past: strokes slide across the frame edge
  HOME.tally('wall', 0.12, 0.74, 0.26, 4, C, { name: 'p45 four', ...off });
  HOME.text('wall', 'make progress visible', 0.5, 0.32, 0.18, { key: 'progress', under: true, name: 'p45 title', ...off });
  const S = [{ u: P45_U0, up: true }]; for (let i = 1; i < 5; i++) S.push({ u: i < 4 ? P45_U0 + i * P45_DU : P45_U0 + 1.5 * P45_DU, up: i < 4 });
  for (let i = 0; i < 3; i++) S.push({ u: P45_G2 + i * P45_DU, up: true });
  HOME.write('wall', () => { const sf = HOME.surf.wall; if (!sf) return; const r = sf.size(0.13);
    S.forEach(s => { const c = sf.at(s.u, P45_V0), g = X.createRadialGradient(c[0], c[1], 0, c[0], c[1], r);
      g.addColorStop(0, 'rgba(69,184,152,0.2)'); g.addColorStop(1, 'rgba(69,184,152,0)'); X.fillStyle = g; X.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); }); });
  HOME.tally('wall', P45_U0, P45_V0, P45_HM, 1, C, { name: 'p45 first', ...off });
  HOME.tally('wall', P45_U0, P45_V0, P45_HM, 5, C, { name: 'p45 gate1', ...off });
  HOME.tally('wall', P45_G2, P45_V0, P45_HM, 3, C, { name: 'p45 gate2', seed: 37, ...off });
  S.forEach((s, i) => { if (s.up) HOME.mark('wall', '✓', s.u, P45_V0 - P45_HM / 2.4 - 0.05, 0.05, GREEN, { name: 'p45 chk' + i, ...off }); });
}
function p45_hall(t, cam) {
  PLACES.home(t, { area: 'hall', cam, bulb: 0.9, gymBag: true, stub: true,
    behind: () => S3D.light(HOME.S, 'L2', { p: P45_HPOOL, c: RGB('#E9DFCB', 0.7 * buzz(t, 11)), r: 2.6 }),
    front: () => p45_wall() });
}

// ---------- 6. cameras (metres; never looking down more than 35 deg) ----------
const P45_C = {
  winA: cam3([1.2, 1.7, 25], [0, 8.8, 0], 42, { focus: 25, range: 8, haze: 0.2 }),                 // = p01 winA: the street wide
  winB: cam3([-0.55, 6.6, 16], [-1.2, 9.9, -0.6], 31, { focus: 16.5, range: 5, haze: 0.15 }),     // = p01 winB: craned up
  winC: cam3([-0.8, 10.55, 12.4], [-1.25, 9.9, -1.0], 21, { focus: 13.4, range: 3 }),             // = p01 winC: the lit window
  frA: cam3([-3.86, 0.95, 0.75], [-3.86, 0.78, -2.1], 34, { range: 1.6 }),                       // medium, front-on: the fridge door
  frB: cam3([-3.86, 0.88, 0.15], [-3.86, 0.74, -2.1], 32, { range: 1.4 }),                       // pushed in: the plan fills the frame
  clock: cam3([-5.0, 1.85, -0.55], [-4.95, 2.02, -3.0], 30, { range: 1.0 }),                     // = p34's clock insert
  sinkM: cam3([-6.05, 1.55, 1.5], [-6.05, 1.3, -2.4], 40, { range: 2.2 }),                       // = p34's sink medium
  wrA: cam3([6.42, 1.06, -1.52], [5.8, 0.84, -1.55], 38, { range: 0.5, dof: 2 }),                 // from his seat: the shut laptop
  wrB: cam3([6.3, 1.0, -1.55], [5.70, 0.9, -1.55], 36, { range: 0.6, dof: 2 }),                  // front-on to the open screen
  budA: cam3([6.28, 0.97, -0.78], [5.86, 0.77, -1.15], 24, { range: 0.2, dof: 8 }),             // insert: the earbuds, the screen beyond
  budB: cam3([6.08, 0.95, -0.6], [5.86, 0.77, -1.15], 22, { range: 0.2, dof: 8 }),              // a slow arc round them
  tlA: cam3([-1.45, 1.35, -1.5], [-1.45, 1.35, -3.0], 30, { range: 1.2 }),                       // close, front-on: the tally row
  tlB: cam3([-0.62, 1.42, -1.6], [-0.62, 1.36, -3.0], 30, { range: 1.2 }),                         // glided right: the empty spot, the stub
  rwA: cam3([-5.1, 1.36, -0.95], [-5.45, 1.06, -2.8], 30, { range: 0.9 }),                       // medium: kettle, cup, slate
  rwB: cam3([-5.42, 1.3, -1.4], [-5.5, 1.05, -2.8], 28, { range: 0.8 }),                         // pushed in and arced a little left
  dsA: cam3([-6.2, 1.5, -1.3], [-1.5, 1.1, -1.6], 36, { focus: 1.6, range: 5 }),              // in the kitchen corner: dishes, doorway, lamp beyond
  dsB: cam3([-8.3, 1.7, -1.3], [-1.6, 0.95, -1.6], 46, { focus: 1.9, range: 5 }),               // pulled out
};

// ---------- 7. the views ----------
VIEW('x_window', (t, V) => {          // from the street: p01's crane up into the one lit window; a pulse on "report"
  const T = p45_T();
  let c = S3D.keys(t, [[V.t, P45_C.winA], [T.but, P45_C.winB], [V.t1, P45_C.winC]]);
  c = S3D.pulse(c, t, T.report, 0.05);
  p45_street(t, c);
});
VIEW('x_fridge', (t, V) => {          // front-on medium: the fridge door's plan; push in, a pulse on "fridge"
  const T = p45_T();
  let c = S3D.keys(t, [[V.t, P45_C.frA], [V.t1, P45_C.frB]]);
  c = S3D.pulse(c, t, T.fridge, 0.035);
  p45_kitchen(t, c, { fridgeChk: true });
});
VIEW('x_clock', (t, V) => {           // the clock hits eight on "eight"; pull out on "dinner": the plate set in the sink on "over"
  const T = p45_T();
  let c = S3D.keys(t, [[V.t, P45_C.clock], [T.dinner - 0.12, S3D.push(P45_C.clock, 1, 0.05)], [T.over - 0.05, P45_C.sinkM, 'out'], [V.t1, S3D.push(P45_C.sinkM, 1, 0.03)]]);
  c = S3D.pulse(c, t, T.eight, 0.04);
  p45_kitchen(t, c, { hero: true });
});
VIEW('x_write', (t, V) => {           // from his seat: the lid lifts on "open"; grey lines fill the first paragraph from "write"
  const T = p45_T();
  let c = S3D.keys(t, [[V.t, P45_C.wrA], [T.open + 0.55, P45_C.wrB], [V.t1, S3D.push(P45_C.wrB, 1, 0.1)]]);
  c = S3D.pulse(c, t, T.paragraph, 0.03);
  p45_desk(t, c, { lid: p45_lidU(t), lines: p45_lines(t), front: () => p45_lidHand(t), l2: { p: [6.15, 1.25, -1.45], k: 0.6, r: 1.1 } });   // a modest lift on the laptop
});
VIEW('x_earbuds', (t, V) => {         // insert: the earbuds beside the laptop; focus racks from the screen to them on "podcast"; slow arc
  const T = p45_T();
  const c = { ...S3D.keys(t, [[V.t, P45_C.budA], [V.t1, P45_C.budB]]), focus: S3D.rack(t, T.podcast - 0.15, 0.4, 0.95, 0.6) };
  p45_desk(t, c, { lines: 0.43, l2: { p: [5.98, 1.05, -1.0], k: 1.2, r: 0.8 } });   // a modest local light right over the buds
});
VIEW('x_tally', (t, V) => {           // close, front-on: the tally row; glide right to the empty spot and the stub; a pulse on "next"
  const T = p45_T();
  let c = S3D.keys(t, [[V.t, P45_C.tlA], [T.next - 0.1, P45_C.tlB], [V.t1, S3D.push(P45_C.tlB, 1, 0.04)]]);
  c = S3D.pulse(c, t, T.next, 0.04);
  p45_hall(t, c);
});
VIEW('x_reward', (t, V) => {          // the cup by the kettle; 'for the / effort' + green check on its words; beat x_dishes: whip to the sink
  const T = p45_T(), bt = V.beat('x_dishes'), w0 = bt - 0.07, wd = 0.24;
  let c;
  if (t < w0) { c = S3D.keys(t, [[V.t, P45_C.rwA], [w0, P45_C.rwB]]); c = S3D.pulse(c, t, T.effort + 0.35, 0.035); }
  else if (t < w0 + wd) c = S3D.whip(P45_C.rwB, P45_C.dsA, t, w0, wd);
  else c = S3D.keys(t, [[w0 + wd, P45_C.dsA], [V.t1, P45_C.dsB, 'lin']]);
  p45_kitchen(t, c, { light: 0.3, pool: P45_CUPL, poolK: 0.6, desk: t >= w0, doorSpill: t >= w0 + wd ? 0.9 : undefined, bulb: t >= w0 + wd ? 0.6 : undefined, slateChk: t < w0 });
});

SHOT('p45', {
  plan(S) {
    const T = p45_T();
    // swoosh cut 10 Dec: sfx(T.report, 'short-wind-swoosh', 0.1);                 // the pulse at the window
    for (let s = Math.ceil(T.eight - 1.2); s < T.eight; s++) sfx(s, 'wall-clock-tick', 0.2);
    sfx(T.eight, 'wall-clock-tick', 0.36);                   // the minute hand reaches twelve
    sfx(T.over + 0.05, 'metal-plate-drop', 0.1);             // the plate set in the sink
    sfx(T.open - 0.05, 'lock-tap', 0.18);                    // the lid unlatches
    sfx(T.write, 'keyboard-typing', 0.14);                   // the lines fill
    // swoosh cut 10 Dec: sfx(T.next - 0.1, 'short-wind-swoosh', 0.08);            // the glide settles on the empty spot
    sfx(T.forE - 0.05, 'chalk-phrase', 0.2);                  // 'for the' chalked
    sfx(T.effort - 0.04, 'chalk-word', 0.18);               // 'effort'
    sfx(T.effort + 0.4, 'chalk-tick', 0.2);                 // the green check
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.dishes - 0.07, 'whoosh-fast', 0.14);               // the whip to the sink
    sfx(T.sink, 'pop-bubble', 0.1);                          // the tap drips
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
