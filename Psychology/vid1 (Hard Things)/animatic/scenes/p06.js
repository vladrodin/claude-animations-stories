// p06 (paragraph 6, what effort costs): "Start with what effort costs you. In one leading theory, the systems that steer your focus can
// only juggle a few demanding things at once. Every hard task takes up room that something else could use. In this view, the strain you
// feel is a price tag. It's your brain weighing the best thing it could be doing instead."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function of t per place
// (p06_home for the desk views, p06_shelf for the glimpse inside the head), chalk arriving on its words through the write helpers.
// Inside the head the lamp is OFF and the room is not shown yet (CONTINUITY ledger p06): a set of this scene's own, 'p06_shelf' (a narrow
// chalk shelf with three slots on a dark wall, one pool of light), built here with S3D calls.
// Views: k_frown (front-on close-up, frown deepening) -> k_shelf (the pool clicks on, slow push, slot outlines chalk on) -> k_juggle
// (three weights juggled in the air land in the three slots; 'a few' on the shelf face) -> k_slot (the left weight lifts, turns into
// the heavy 'hard task', slams back in and shoves the glowing phone out of the light) -> k_tag (insert: the price tag swinging on its
// string, 'price tag' chalks on, zoom pulse) -> k_instead (medium push: his eyes drift left past the tag to the phone's glow, the couch).

// ---------- 1. word times (asked of the engine) ----------
let p06_t = null;
function p06_T() {
  if (p06_t) return p06_t;
  const sh = TL.shots.find(s => s.id === 'p06'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, start: w('Start'), effort: w('effort'), costs: w('costs'), in1: w('In one'), systems: w('systems'), steer: w('steer'),
    focus: w('focus'), can: w('can only'), juggle: w('juggle'), few: w('few'), demanding: w('demanding'), things: w('things'), once: w('once'),
    every: w('Every'), hard: w('hard task'), task: w('task'), takes: w('takes'), room: w('room'), something: w('something'), use: w('use'),
    in2: w('In this'), strain: w('strain'), feel: w('feel'), price: w('price'), its: w("It's your"), weighing: w('weighing'), best: w('best'),
    doing: w('doing'), instead: w('instead') };
  T.on = T.in1 - 0.06;                                   // the pool clicks on
  T.j0 = T.can - 0.05;                                   // the weights rise into the juggle
  T.land = [T.few, T.demanding + 0.1, T.things + 0.04];   // right, middle, left slot
  T.lift = T.every - 0.02;                               // the left weight slides out and up
  T.grow = T.hard;                                       // it turns into the heavy 'hard task'
  T.slam = T.takes;                                      // it slams back into the slot
  return (p06_t = T);
}

// ---------- 2. inside the head: the shelf (this scene's own set) ----------
const P06_SX = [-0.5625, 0, 0.5625], P06_Y0 = 1.14, P06_Z = -0.5;      // slot centres, slot floor, slot depth centre
const P06_LIGHT = [1.1, 1.06, 1.0];
const P06_FE = Math.sqrt(P06_Y0 / 4.9), P06_LAND = [-0.82 - 0.55 * P06_FE, 0, -0.22 + 0.6 * P06_FE];   // fall time, where the phone lands
S3D.set('p06_shelf', {
  clear: '#050506', haze: '#070709', amb: [0.045, 0.045, 0.05],
  key: { p: [0, 2.5, -0.35], c: P06_LIGHT, r: 1.5, spot: true },
  L2: { p: [0, 1, 0], c: [0, 0, 0], r: 1 }, L3: { p: [0, 1, 0], c: [0, 0, 0], r: 1 },
  G: { p: [-0.75, 1.2, -0.4], c: [0, 0, 0], r: 0.5 }, G2: { p: [0, 1, 0], c: [0, 0, 0], r: 1 },
  cam: cam3([0.2, 1.5, 3.6], [0, 1.3, -0.5], 40, { range: 2.5 }),
  build(S) { const W = '#34353A', D = '#2A2B30', PI2 = Math.PI / 2;
    S3D.plane(10, 6, '#1C1D21', [0, 2.2, -0.7]);                                  // the dark wall
    S3D.plane(10, 8, '#0E0E10', [0, -0.012, 2.5], { rot: [-PI2, 0, 0] });          // the floor, far below (dark gaps between the boards)
    const PL = ['#3A3733', '#35322E', '#3F3B36', '#383530'];                     // floorboards under the left slot, where the phone lands
    for (let k = 0; k < 14; k++) { const x = -1.84 + 0.12 * k, j = -0.45 + ((k * 0.37) % 1) * 1.1;
      [[-0.7, j], [j, 1.0]].forEach(([z0, z1], q) => S3D.box(0.114, 0.012, z1 - z0 - 0.004, PL[(k + q) % 4], [x, -0.006, (z0 + z1) / 2], { idg: 'p06 board' + k + q })); }
    S3D.contactShadow(P06_LAND[0], 0.001, P06_LAND[2], 0.13, 0.15, 0.55);          // under the dropped phone
    S3D.box(1.74, 0.48, 0.02, D, [0, 1.34, -0.67], { idg: 'p06 shelf' });          // back panel
    S3D.box(1.74, 0.04, 0.36, W, [0, 1.12, -0.5], { idg: 'p06 shelf' });           // bottom board
    S3D.box(1.74, 0.04, 0.36, W, [0, 1.56, -0.5], { idg: 'p06 shelf' });           // top board
    [-0.855, -0.28125, 0.28125, 0.855].forEach(x => S3D.box(0.03, 0.4, 0.36, W, [x, 1.34, -0.5], { idg: 'p06 shelf' }));   // dividers
    S3D.box(1.74, 0.24, 0.03, '#303136', [0, 0.98, -0.335], { idg: 'p06 face' });  // the face rail under the slots (takes chalk)
    [-0.7, 0.7].forEach(x => S3D.box(0.04, 0.22, 0.3, D, [x, 0.86, -0.55]));       // brackets
    S3D.contactShadow(0, 1.142, -0.5, 1.6, 0.3, 0.25);
    S3D.surface(S, 'p06 face', { c: [0, 0.98, -0.319], n: [0, 0, 1], w: 1.62, h: 0.23 });
    P06_SX.forEach((x, k) => S3D.surface(S, 'p06 back' + k, { c: [x, 1.34, -0.658], n: [0, 0, 1], w: 0.5, h: 0.38 }));
  },
});
function p06_mkWeight(S, i) {
  const g = S3D.group([0, 0, 0]);
  S3D.box(0.24, 0.22, 0.2, '#C9C5BD', [0, 0.11, 0], { parent: g, idg: 'p06 w' + i });
  S3D.torus(0.045, 0.011, '#B4B0A8', [0, 0.25, 0], { parent: g, idg: 'p06 w' + i });
  const f = S3D.group([0, 0.11, 0.1015], { parent: g });
  S3D.surface(S, 'p06 w' + i, { obj: f, w: 0.22, h: 0.18 });
  return g;
}
function p06_mkPhone(S) {
  const g = S3D.group([0, 0, 0]);
  S3D.box(0.074, 0.14, 0.011, '#5A5D64', [0, 0.07, 0], { parent: g, idg: 'p06 phone' });                 // the case (a lighter metal edge)
  S3D.plane(0.07, 0.136, '#0B0C0E', [0, 0.07, 0.0062], { parent: g, noInk: true });                        // the black glass front (dark rim)
  S3D.plane(0.06, 0.116, '#7C8C98', [0, 0.068, 0.0072], { parent: g, emit: true, noInk: true });           // the lit screen
  S3D.plane(0.016, 0.005, '#0B0C0E', [0, 0.131, 0.0074], { parent: g, noInk: true });                      // the notch
  S3D.plane(0.026, 0.009, '#B4C0C8', [0, 0.106, 0.0082], { parent: g, emit: true, noInk: true });          // the clock
  S3D.plane(0.046, 0.013, '#A2B0BA', [0, 0.078, 0.0082], { parent: g, emit: true, noInk: true });          // a notification

  return g;
}
const p06_bez = (a, c, b, u) => a.map((v, k) => (1 - u) * (1 - u) * v + 2 * (1 - u) * u * c[k] + u * u * b[k]);
// where each weight is at t: { p (bottom centre), rz, sx, sy, sz } or null (not yet in)
function p06_weight(t, i) {
  const T = p06_T(); if (t < T.j0) return null;
  const om = 2 * Math.PI * 1.35, circ = tt => { const th = om * (tt - T.j0) + 2 * Math.PI * i / 3; return [0.4 * Math.cos(th), 1.78 + 0.26 * Math.sin(th), -0.12]; };
  const slotP = i === 2 ? [-0.45, P06_Y0, P06_Z] : [P06_SX[2 - i], P06_Y0, P06_Z];
  const L = T.land[i], a0 = L - 0.38;
  let p, rz = 0, sx = 1, sy = 1, sz = 1;
  if (t < a0) { const e = easeOut(clamp((t - T.j0) / 0.4)), c = circ(t); p = e < 1 ? c.map((v, k) => lerp([slotP[0], 0.4, 0.3][k], v, e)) : c; rz = 2.2 * Math.sin(3 * (t - T.j0) + i); }
  else if (t < L) { const u = easeIn((t - a0) / 0.38); p = p06_bez(circ(a0), [slotP[0], P06_Y0 + 0.08, -0.12], slotP, u); rz = 2.2 * Math.sin(3 * (a0 - T.j0) + i) * (1 - u); }
  else { p = slotP; const d = t - L; sy = 1 - 0.14 * Math.sin(18 * d) * Math.exp(-7 * d); sx = 2 - sy; }
  if (i === 2 && t >= T.lift) {                         // k_slot: out and up, grows heavy, slams back in
    const HV = [-0.5625, 1.22, 0.02], IN = [-0.5625, P06_Y0, P06_Z];
    if (t < T.lift + 0.3) p = p06_bez(slotP, [-0.47, 1.2, 0.0], HV, ease((t - T.lift) / 0.3));
    else if (t < T.slam - 0.17) p = [HV[0], HV[1] + 0.015 * Math.sin(6 * (t - T.lift)), HV[2]];
    else if (t < T.slam) p = p06_bez(HV, [IN[0], P06_Y0 + 0.04, -0.1], IN, easeIn((t - T.slam + 0.17) / 0.17));
    else p = IN;
    const g = t < T.grow ? 0 : spring(clamp((t - T.grow) / 0.3));
    sx = lerp(1, 1.9, g); sy = lerp(1, 1.55, g); sz = lerp(1, 1.3, g); rz = 0;
    if (t >= T.slam) { const d = t - T.slam; sy *= 1 - 0.1 * Math.sin(20 * d) * Math.exp(-9 * d); sx *= 1 + 0.05 * Math.sin(20 * d) * Math.exp(-9 * d); }
  }
  return { p, rz, sx, sy, sz };
}
// the small glowing phone: leaning in the left slot; shoved out on the slam, it drops into the dark on the floor
function p06_phone(t) {
  const T = p06_T(), A = [-0.75, P06_Y0, -0.42], d = t - T.slam;
  if (d <= 0) return { p: A, rx: 0, rz: 0.12, glow: 0.8 };
  if (d < 0.2) { const u = easeOut(d / 0.2); return { p: [lerp(A[0], -0.82, u), A[1], lerp(A[2], -0.22, u)], rx: -0.4 * u, rz: 0.12, glow: 0.8 }; }
  const f = d - 0.2, fall = 4.9 * f * f;
  if (P06_Y0 - fall > 0) return { p: [-0.82 - 0.55 * f, P06_Y0 - fall, -0.22 + 0.6 * f], rx: -0.4 - 7 * f, rz: 0.12 + 3 * f, glow: 0.8 };
  const fe = Math.sqrt(P06_Y0 / 4.9), bounce = Math.max(0, 0.05 * Math.sin(14 * (f - fe)) * Math.exp(-6 * (f - fe)));
  const g = 0.75 - 0.3 * clamp((t - T.something) / (T.use + 0.5 - T.something));
  return { p: [P06_LAND[0], bounce + 0.0055, P06_LAND[2]], rx: -Math.PI / 2, rz: 0.7, glow: g, land: true };
}
function p06_shelf(t, cam, o = {}) {
  const T = p06_T(); CN.t = t;
  const S = S3D.begin('p06_shelf', t), lamp = t < T.on ? 0 : easeOut(clamp((t - T.on) / 0.12)) * buzz(t, 6);
  S3D.light(S, 'key', { c: P06_LIGHT.map(v => v * lamp) });
  for (let i = 0; i < 3; i++) { const w = p06_weight(t, i); if (!w) continue; const g = S3D.pool(S, 'p06 w' + i, s => p06_mkWeight(s, i));
    g.position.set(...w.p); g.rotation.set(0, 0, w.rz); g.scale.set(w.sx, w.sy, w.sz); }
  const ph = p06_phone(t), pg = S3D.pool(S, 'p06 phone', p06_mkPhone), pulse = 1 + 0.35 * Math.exp(-5 * Math.max(0, t - T.focus)) * (t > T.focus ? 1 : 0);
  pg.position.set(...ph.p); pg.rotation.set(ph.rx, 0, ph.rz);
  const gl = ph.glow * lamp * pulse, hp = ph.land ? [ph.p[0], ph.p[1] + 0.02, ph.p[2]] : [ph.p[0], ph.p[1] + 0.07, ph.p[2] + 0.03];
  S3D.light(S, 'G', { p: [hp[0], hp[1], hp[2] + 0.15], c: [0.2, 0.25, 0.3].map(v => v * gl), r: 0.45 });
  if (ph.land) S3D.light(S, 'G2', { p: [hp[0], 0.1, hp[2] + 0.04], c: [0.75, 0.85, 0.95].map(v => v * gl), r: 0.55 });   // its glow pool on the boards
  halo(S, 'p06 phone', hp, ph.land ? 0.06 : 0.11, [0.55, 0.65, 0.75], (ph.land ? 0.2 : 0.35) * gl);
  S3D.draw3D(S, cam, t);
  // chalk: the empty slots outlined (dashed), 'a few' on the face rail + its underline, 'hard task' on the heavy weight
  P06_SX.forEach((x, k) => { const t0 = [T.systems, T.steer, T.focus - 0.1][k]; if (t < t0) return;
    S3D.write(S, 'p06 back' + k, () => { const sf = S3D.surf(S, 'p06 back' + k); if (!sf || faceA(sf) <= 0) return;
      chalkLine([[0.07, 0.1], [0.93, 0.1], [0.93, 0.9], [0.07, 0.9], [0.07, 0.1]].map(([u, v]) => sf.at(u, v)), 2.2, CN.chalk, { t0, dur: 0.45, dash: [12, 9], check: false }); }); });
  if (t >= T.few - 0.03) S3D.write(S, 'p06 face', () => {
    surfText(S, 'p06 face', 'a few', 0.5, 0.5, 0.075, { t0: T.few - 0.03, dur: 0.4, name: 'p06 a few', check: !o.close });
    if (t >= T.once) surfMark(S, 'p06 face', 'underline', 0.5, 0.72, 0.015, CN.chalkW, { w: 0.26, t0: T.once, dur: 0.25, check: false }); });
  if (t >= T.grow + 0.1) S3D.write(S, 'p06 w2', () => surfText(S, 'p06 w2', 'hard task', 0.5, 0.45, 0.042, { t0: T.grow + 0.1, dur: 0.45, name: 'p06 hard task', check: t > T.grow + 0.35 }));
  if (o.front) o.front();
}

// ---------- 3. home (one world function of t): the hero at the desk, the price tag on the lid, the phone, the couch ----------
function p06_calendar(t) {         // the old chalk (shared HOME.calChalk: p03's smear, 'fri', the Friday ring; p05 'the hard thing' underlined)
  HOME.calChalk(t, { hard: true });
}
function p06_tagText(t) {           // 'price tag' chalks onto the paper tag on "price"
  const T = p06_T(); if (t < T.price - 0.05) return;
  HOME.text('tag', 'price tag', 0.5, 0.5, 0.011, { t0: T.price - 0.05, dur: 0.45, name: 'p06 price tag' });
}
function p06_hero(t, o = {}) {
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose: 'typing', tap: o.tap ?? 3, look: o.look ?? 0, lookY: o.lookY ?? 0.2, brow: o.brow ?? 0.5,
    lid: o.lid ?? 0.45, mouth: o.mouth ?? -0.2 });
}
function p06_swing(S, t, amp) {      // the tag swings wider than the place's own ~1 cm sway (z = screen-sideways in the desk views)
  const R = S.R; if (!R || !R.tag || !R.tag.visible || amp <= 0) return; R.lid.updateMatrixWorld(true);
  const top = R.lid.localToWorld(new THREE.Vector3(-0.008, 0.232, 0.1)), sw = amp * Math.sin(t * 3.2), L = 0.11;
  const hang = new THREE.Vector3(top.x - 0.035, top.y - L * Math.cos(sw / L), top.z + sw);
  R.tag.position.copy(hang); R.tagCard.rotation.z = 0;
  const g = R.tagStr.geometry; R.tagStr.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([top, top.clone().lerp(hang, 0.5), hang]), 12, 0.0012, 4, false); g.dispose();
}
function p06_home(t, cam, o = {}) {
  const T = p06_T(), cg = o.couch || 0;
  PLACES.home(t, { area: 'desk', cam, phone: false, tag: { turn: o.turn || 0 },
    props: () => { const S = HOME.S; p06_swing(S, t, o.swing || 0);
      if (cg > 0) S3D.light(S, 'L3', { p: [3.85, 0.85, -2.3], c: RGB(AMBER, 0.6 * cg), r: 1.4 });
      const pg = S3D.pool(S, 'p06 cphone', p06_mkPhone); pg.position.set(4.4, 0.43, -1.85); pg.rotation.set(-Math.PI / 2, 0, 0.35); pg.visible = (o.phone || 0) > 0;
      if (o.phone > 0) { S3D.light(S, 'G2', { p: [4.4, 0.7, -1.75], c: RGB(AMBER, 0.9 * o.phone), r: 1.1 }); halo(S, 'p06 cphone', [4.4, 0.5, -1.85], 0.2, [0.9, 0.7, 0.3], 0.8 * o.phone); } },
    behind: () => p06_hero(t, o.hero || {}), back: () => p06_calendar(t), front: () => p06_tagText(t) });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P06_C = {
  frown: cam3([4.9, 1.27, -1.6], [6.45, 1.17, -1.85], 30, { range: 0.6, dof: 3 }),     // front-on, through the laptop's back
  shelfA: cam3([0.2, 1.45, 1.9], [0, 1.3, -0.5], 40, { range: 2.5 }),
  jugA: cam3([-0.5, 1.6, 2.0], [0, 1.62, -0.5], 40, { range: 2.0 }),
  jugB: cam3([0.4, 1.55, 1.8], [0.02, 1.5, -0.5], 40, { range: 2.0 }),
  slotA: cam3([-0.72, 1.45, 1.3], [-0.56, 1.46, -0.5], 36, { range: 0.8 }),
  slotB: cam3([-0.7, 1.36, 1.2], [-0.58, 1.33, -0.5], 36, { range: 0.8 }),
  slotC: cam3([-1.0, 0.4, 0.85], [-1.08, 0.04, 0.07], 24, { range: 1.2 }),              // down to the phone lying in the dark
  tagA: cam3([5.0, 1.0, -1.42], [5.7, 0.9, -1.43], 19, { range: 0.4, dof: 3 }),         // on the string at the lid's top
  tagB: cam3([5.05, 0.93, -1.47], [5.7, 0.87, -1.43], 20, { range: 0.4, dof: 3 }),       // down the string to the tag
  insA: cam3([5.4, 1.35, 0.9], [5.6, 0.95, -1.9], 40, { range: 2.0 }),                    // the hero right, the tag centre, the couch left
};

// ---------- 5. views ----------
VIEW('k_frown', (t, V) => {         // front-on close-up: typing, the jaw set, the frown deepens on "effort costs you"
  const T = p06_T(), c = S3D.dutch(S3D.push(P06_C.frown, V.u, 0.1), 1.5 * ease(V.u));
  const b = lerp(0.35, 1.15, ease(clamp((t - T.effort) / (T.costs + 0.3 - T.effort))));
  p06_home(t, c, { hero: { brow: b, tap: t < T.costs ? 4 : 1.5, lookY: 0.3, mouth: -0.25, lid: lerp(0.45, 0.55, clamp((t - T.costs) / 0.4)) } });
});
VIEW('k_shelf', (t, V) => {         // the pool clicks on: the narrow shelf, three empty slots (outlined on "systems / steer / focus"), the phone in the left slot
  const T = p06_T(); let c = S3D.push(P06_C.shelfA, ease(V.u), 0.3); c = S3D.pulse(c, t, T.focus, 0.03);
  p06_shelf(t, c);
});
VIEW('k_juggle', (t, V) => {        // three weights juggled in the air land in the slots on "few / demanding / things"; 'a few' writes, underlined on "once"
  const T = p06_T(); let c = S3D.keys(t, [[V.t, P06_C.jugA], [V.t1, P06_C.jugB]]); c = S3D.pulse(c, t, T.once, 0.04);
  p06_shelf(t, c);
});
VIEW('k_slot', (t, V) => {          // close on the left slot: the weight lifts, becomes the heavy 'hard task', slams in, shoves the phone out into the dark
  const T = p06_T(); let c = S3D.keys(t, [[V.t, P06_C.slotA], [T.slam, P06_C.slotB], [T.something - 0.05, P06_C.slotB], [T.something + 0.55, P06_C.slotC], [V.t1, S3D.push(P06_C.slotC, 1, 0.05)]]);
  c = S3D.pulse(c, t, T.slam, 0.05);
  p06_shelf(t, c, { close: true });   // 'a few' sits at the frame's right edge here: its fit check is for k_juggle
});
VIEW('k_tag', (t, V) => {           // insert: down the string to the swinging price tag; 'price tag' chalks on with a zoom pulse
  const T = p06_T(); let c = S3D.keys(t, [[V.t, P06_C.tagA], [T.strain, P06_C.tagB], [V.t1, S3D.push(P06_C.tagB, 1, 0.08)]]);
  c = S3D.pulse(c, t, T.price, 0.07);
  p06_home(t, c, { swing: 0.06 * clamp((t - T.in2) / 0.4) * Math.exp(-0.35 * Math.max(0, t - T.in2 - 0.4)), hero: { brow: 1.0, tap: 1, lookY: 0.3 } });
});
VIEW('k_instead', (t, V) => {       // medium push: his eyes drift left past the tag; the phone lights, the couch glows; rack focus to the couch
  const T = p06_T(), dH = 2.66, dC = 3.3;
  const f = t < T.doing - 0.1 ? dH : S3D.rack(t, T.doing - 0.1, 0.4, dH, dC);
  const c = { ...S3D.push(P06_C.insA, ease(V.u), 0.14), focus: f };
  const look = t < T.weighing ? 0 : t < T.best ? lerp(0, -0.4, ease((t - T.weighing) / 0.35)) : lerp(-0.4, -1, ease((t - T.best) / 0.4));
  const phone = t < T.best - 0.05 ? 0 : 0.8 * easeOut(clamp((t - T.best + 0.05) / 0.25));
  const couch = t < T.doing ? 0 : easeOut(clamp((t - T.doing) / 0.5));
  p06_home(t, c, { turn: 0.12 * ease(clamp((t - T.best) / 0.8)), phone, couch, swing: 0.03,
    hero: { look, lookY: t < T.weighing ? 0.3 : 0, brow: lerp(1.0, 0.45, ease(clamp((t - T.best) / 0.6))), tap: t < T.weighing ? 2 : 0.6, mouth: -0.15 } });
});

SHOT('p06', {
  plan(S) {
    const T = p06_T();
    sfx(T.t0 + 0.05, 'keyboard-typing', 0.12);              // k_frown: he types
    sfx(T.on, 'light-switch', 0.3);                          // k_shelf: the pool clicks on
    sfx(T.systems - 0.02, 'chalk-line', 0.12);              // the slot outlines
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.j0 + 0.05, 'whoosh-air', 0.2);                     // the weights rise into the juggle
    sfx(T.j0 + 0.05, 'hook-lift', 0.2);  // replacement 10 Dec (owner OK)
    T.land.forEach((l, i) => sfx(l, 'wood-hard-hit', 0.22 + 0.04 * i));   // each lands in its slot
    sfx(T.few - 0.03, 'chalk-phrase', 0.2);                   // 'a few'
    sfx(T.once, 'chalk-line', 0.18);                        // its underline
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.lift, 'sweep-small', 0.25);                        // the left weight slides out
    sfx(T.lift, 'hook-lift', 0.25);  // replacement 10 Dec (owner OK)
    sfx(T.grow + 0.1, 'chalk-phrase', 0.2);                   // 'hard task'
    sfx(T.slam, 'body-fall-heavy', 0.5); sfx(T.slam + 0.01, 'wood-hard-hit', 0.35);   // it slams in
    sfx(T.slam + 0.05, 'paper-slide', 0.2);                  // the phone shoved
    sfx(T.slam + 0.2 + Math.sqrt(P06_Y0 / 4.9), 'metal-tool-drop', 0.18);   // the phone hits the floor in the dark
    sfx(T.in2 + 0.05, 'paper-flick', 0.12);                  // k_tag: the tag swinging
    sfx(T.price - 0.05, 'chalk-phrase', 0.22);                // 'price tag'
    sfx(T.best - 0.05, 'message-pop', 0.18);                 // the phone lights up
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
