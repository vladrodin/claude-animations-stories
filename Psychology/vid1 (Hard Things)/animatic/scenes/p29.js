// p29 (paragraph 29): "Take one guilty pleasure, like a show, a podcast or an audiobook, and save it for the hard thing only. This works
// on both sides of the scale at once. The reward side gets a weight that's right here, in your ears, not far off in the dark. And every
// session pairs the strain with something you look forward to."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js and tip two's p28.js: word times from the engine, one world function
// per place (p29_gym, p29_room), chalk arriving on its words.
// Views: h2_pleasures (glide along the lockers' bench: a phone with a show paused, an earbud case, a book with headphones; each lights
//   on its word) -> h2_locker (front-on medium: a hand puts the earbud case into locker 2, the door shuts, 'hard thing only' chalks on;
//   locker 3 keeps p28's chalk) -> h2_both (the room wide: both pans glow briefly; the earbud weight still on peg two) -> h2_near (crane
//   down on the reward pan: the earbud weight drops on and lands on "here", green check) -> h2_vs_far (glide past the near weight along the
//   string to the tiny far bottle in the dark, focus racks out on "far") -> h2_treadmill (profile medium: the hero runs on treadmill 2,
//   earbuds in, steady).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p29_t = null;
function p29_T() {
  if (p29_t) return p29_t;
  const sh = TL.shots.find(s => s.id === 'p29'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, take: w('Take'), show: w('show'), podcast: w('podcast'), audiobook: w('audiobook'), save: w('save'),
    for: w('for the hard'), hard: w('hard thing'), only: w('only'), both: w('both'), sides: w('sides'), once: w('at once'),
    reward: w('reward side'), weight: w('weight'), right: w('right here'), here: w('here'), ears: w('ears'), far: w('far'), dark: w('dark'),
    every: w('every session'), pairs: w('pairs'), strain: w('strain'), look: w('look forward') };
  return (p29_t = T);
}

// ---------- 2. gym: the bench props, the locker, the runner ----------
const P29_LKZ = i => 1.2 + 0.62 * (i + 0.5);              // a locker's centre z (GS.lk: z0 1.2, w 0.62)
const P29_BZ = { phone: 2.0, buds: 2.75, book: 3.55 };    // along the bench (seat top y 0.46, x 3.1)
const P29_BY = 0.46;
function p29_lit(t, t0) { return t < t0 ? 0 : clamp((t - t0) / 0.18); }
function p29_bench(t) {                    // the three pleasures on the bench; each lights on its word
  const T = p29_T(), S = GYM.S, lp = p29_lit(t, T.show), lb = p29_lit(t, T.podcast), la = p29_lit(t, T.audiobook);
  S3D.pool(S, 'p29phone', () => { const g = S3D.group([3.12, P29_BY, P29_BZ.phone], { rot: [0, -Math.PI / 2, 0] });
    const k = S3D.group([0, 0.004, 0], { parent: g, rot: [-0.32, 0, 0] });
    S3D.box(0.085, 0.165, 0.011, '#202126', [0, 0.083, 0], { parent: k, idg: 'p29phone' });
    S3D.box(0.05, 0.1, 0.01, '#2A2B30', [0, 0.05, -0.04], { parent: g, rot: [0.5, 0, 0], idg: 'p29stand' });
    S3D.contactShadow(3.12, P29_BY + 0.002, P29_BZ.phone, 0.14, 0.12, 0.5); return g; });
  // the screen: dark until "show", then the paused show (a dim frame, pause bars, a progress bar)
  S3D.pool(S, lp > 0.5 ? 'p29scrOn' : 'p29scrOff', () => { const g = S3D.group([3.12, P29_BY, P29_BZ.phone], { rot: [0, -Math.PI / 2, 0] });
    const k = S3D.group([0, 0.004, 0], { parent: g, rot: [-0.32, 0, 0] });
    const on = lp > 0.5, map = canvasTex(on ? 'p29-scr-on' : 'p29-scr-off', 128, 240, (q, w, h) => { q.fillStyle = on ? '#1C2026' : '#0C0D0F'; q.fillRect(0, 0, w, h);
      if (!on) return; q.fillStyle = '#3B4048'; q.fillRect(8, 60, w - 16, 90); q.fillStyle = '#545A62'; q.beginPath(); q.arc(48, 100, 14, 0, 7); q.fill(); q.fillRect(30, 116, 36, 34);
      q.fillStyle = '#4A4F57'; q.beginPath(); q.arc(86, 104, 11, 0, 7); q.fill(); q.fillRect(72, 118, 28, 32);
      q.fillStyle = '#B4B1AA'; q.fillRect(50, 88, 9, 26); q.fillRect(68, 88, 9, 26);
      q.fillStyle = '#5A5E64'; q.fillRect(12, 172, w - 24, 4); q.fillStyle = '#A8A59E'; q.fillRect(12, 172, (w - 24) * 0.38, 4); q.beginPath(); q.arc(12 + (w - 24) * 0.38, 174, 5, 0, 7); q.fill(); });
    S3D.plane(0.075, 0.148, '#ffffff', [0, 0.083, 0.0062], { parent: k, emit: true, map, idg: 'p29scr' }); return g; });
  // the earbud case, lid open, the two buds in it; a tiny LED that comes on at "podcast"
  S3D.pool(S, 'p29case', () => { const g = S3D.group([3.12, P29_BY, P29_BZ.buds], { rot: [0, -Math.PI / 2, 0] });
    S3D.box(0.11, 0.05, 0.07, '#D2CEC6', [0, 0.025, 0], { parent: g, idg: 'p29case', smooth: true });
    S3D.box(0.11, 0.012, 0.07, '#C8C4BC', [0, 0.078, -0.03], { parent: g, rot: [-1.25, 0, 0], idg: 'p29lid' });
    for (const x of [-0.026, 0.026]) { S3D.sphere(0.016, '#E4E0D8', [x, 0.058, 0.008], { parent: g, idg: 'p29bud' + x });
      S3D.cyl(0.006, 0.006, 0.03, '#DAD6CE', [x, 0.05, 0.026], { parent: g, rot: [1.2, 0, 0], idg: 'p29stem' + x }); }
    S3D.contactShadow(3.12, P29_BY + 0.002, P29_BZ.buds, 0.16, 0.12, 0.5); return g; });
  if (lb > 0.5) S3D.pool(S, 'p29led', () => S3D.plane(0.012, 0.006, '#ffffff', [3.083, P29_BY + 0.02, P29_BZ.buds], { rot: [0, -Math.PI / 2, 0], emit: true,
    map: canvasTex('p29-led', 8, 8, q => { q.fillStyle = '#9FB2A8'; q.fillRect(0, 0, 8, 8); }), idg: 'p29led', noCheck: true }));
  // the book standing, headphones resting against it
  S3D.pool(S, 'p29book', () => { const g = S3D.group([3.2, P29_BY, P29_BZ.book], { rot: [0, -Math.PI / 2, 0] });
    const k = S3D.group([0, 0, 0], { parent: g, rot: [-0.16, 0, 0] });
    S3D.box(0.17, 0.235, 0.032, '#4E4F55', [0, 0.118, 0], { parent: k, idg: 'p29book' });
    S3D.box(0.162, 0.226, 0.026, '#B9B5AD', [0.005, 0.118, 0.001], { parent: k, idg: 'p29pages' });
    S3D.box(0.17, 0.235, 0.004, '#4E4F55', [0, 0.118, 0.017], { parent: k, idg: 'p29cover' });
    const arc = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; arc.push(new THREE.Vector3(-0.075 * Math.cos(a), 0.06 + 0.1 * Math.sin(a), 0.08)); }
    S3D.tube(arc, 0.008, '#2C2D32', { parent: g, idg: 'p29band' });
    for (const x of [-0.075, 0.075]) S3D.cyl(0.04, 0.04, 0.03, '#34353A', [x, 0.055, 0.08], { parent: g, rot: [Math.PI / 2, 0, 0], idg: 'p29cup' + x });
    S3D.contactShadow(3.15, P29_BY + 0.002, P29_BZ.book, 0.26, 0.2, 0.55); return g; });
  // one modest local pool on the item named now (borrows L2, the machine strip, which is out of frame here)
  const which = la > 0 ? ['book', la] : lb > 0 ? ['buds', lb] : lp > 0 ? ['phone', lp] : null;
  if (which) { const k = which[1] * buzz(t, 12); S3D.light(S, 'L2', { p: [2.75, 0.95, P29_BZ[which[0]]], c: [0.95 * k, 0.93 * k, 0.88 * k], r: 1.1 });
    halo(S, 'p29halo', [3.05, P29_BY + 0.1, P29_BZ[which[0]]], 0.14, [0.85, 0.86, 0.86], 0.12 * k); }
  else S3D.light(S, 'L2', { c: [0, 0, 0] });
}
function p29_bookChalk(t) {                // a small chalk headphones mark chalks onto the book's cover on "audiobook"
  const T = p29_T(); if (t < T.audiobook) return;
  const c = S3D.toScreen([3.19, P29_BY + 0.13, P29_BZ.book]), s = S3D.ppm([3.19, P29_BY + 0.13, P29_BZ.book]) * 0.045, pts = [];
  for (let i = 0; i <= 12; i++) { const a = Math.PI + Math.PI * i / 12; pts.push([c[0] + s * Math.cos(a), c[1] + s * 0.2 + s * Math.sin(a)]); }
  chalkLine(pts, Math.max(2, s * 0.14), CN.chalkW, { t0: T.audiobook, dur: 0.25, check: false, name: 'p29 phones arc' });
  for (const sx of [-1, 1]) chalkLine([[c[0] + sx * s, c[1] + s * 0.15], [c[0] + sx * s, c[1] + s * 0.6]], Math.max(3, s * 0.32), CN.chalkW, { t0: T.audiobook + 0.25, dur: 0.12, check: false, name: 'p29 phones cup' + sx });
}

// locker 2: the earbud case goes in, the door shuts, 'hard thing only' chalks on
const P29_LK = 2, P29_SHELF = [3.70, 1.08, P29_LKZ(2)];   // just in front of the place's dark inside plane (x 3.756)
function p29_lockU(t) { const T = p29_T(), s0 = T.for + 0.02; return t < s0 ? 1 : 1 - easeIn(clamp((t - s0) / 0.22)); }
function p29_lockerProps(t) {
  const T = p29_T(), S = GYM.S;
  if (p29_lockU(t) > 0.02) S3D.pool(S, 'p29shelf', () => S3D.box(0.1, 0.02, 0.52, '#4A4B50', P29_SHELF, { idg: 'p29shelf' }));
  if (p29_lockU(t) > 0.02) S3D.light(S, 'L2', { p: [3.42, 1.34, P29_SHELF[2] + 0.04], c: [0.95, 0.93, 0.88], r: 0.8 });   // a modest light into the open locker
  if (p29_lockU(t) > 0.02 && t > T.save + 0.14) S3D.pool(S, 'p29incase', () => { const g = S3D.group([P29_SHELF[0] + 0.005, P29_SHELF[1] + 0.01, P29_SHELF[2] + 0.02]);
    S3D.box(0.15, 0.068, 0.095, '#D2CEC6', [0, 0.034, 0], { parent: g, idg: 'p29incase', rot: [0, -Math.PI / 2, 0], smooth: true }); return g; });
}
function p29_hand(t) {                     // the hand comes in from bottom left with the case, sets it on the shelf, leaves
  const T = p29_T(), inU = easeOut(clamp((t - (T.save - 0.3)) / 0.28)), outU = easeIn(clamp((t - (T.save + 0.2)) / 0.2));
  if (inU <= 0 || outU >= 1) return;
  const tgt = S3D.toScreen([P29_SHELF[0] + 0.005, P29_SHELF[1] + 0.045, P29_SHELF[2] + 0.02]), ppm = S3D.ppm(P29_SHELF), size = clamp(ppm * 0.085, 40, 90);
  const off = [-260, 1240], k = inU * (1 - outU), wx = lerp(off[0], tgt[0] - size * 0.88, k), wy = lerp(off[1], tgt[1] + size * 0.38, k);
  const held = t < T.save + 0.14;
  HAND({ x: wx, y: wy, ang: -0.4, size, thumb: -1, shape: held ? 'grip' : 'rest', sleeve: 'fit', sleeveLen: 4, t, seed: 29,
    prop: held ? { kind: 'custom', draw: (x, y, U) => { X.save(); X.fillStyle = '#D2CEC6'; X.strokeStyle = '#8F8B84'; X.lineWidth = 2.5 * U;
      X.lineWidth = Math.max(1.5, 0.05 * U); X.beginPath(); X.roundRect(x - 0.6 * U, y - 0.4 * U, 1.2 * U, 0.8 * U, 0.25 * U); X.fill(); X.stroke(); X.restore(); } } : undefined });
}
function p29_lockerChalk(t) {
  const T = p29_T();
  if (typeof p28_door === 'function') p28_door(t);                  // locker 3 keeps tip two's chalk, same size and spot
  if (p29_lockU(t) > 0.001) return;
  const m = 0.085, name = 'locker' + P29_LK;
  surfText(GYM.S, name, 'hard thing', 0.5, 0.26, m, { t0: T.hard - 0.04, dur: Math.max(0.3, T.only - T.hard - 0.02), name: 'p29 hard thing' });
  surfText(GYM.S, name, 'only', 0.5, 0.37, m, { t0: T.only - 0.02, dur: 0.32, under: true, key: 'only', keyCol: CN.chalkW, markCol: CN.chalkW, name: 'p29 only' });
}

// the runner on treadmill 2, facing us ('runFront'), earbuds in
const P29_TM = GYM.at.treadmill ? GYM.at.treadmill(2).p : [-0.4, 0.18, -0.55];   // on the belt, facing us (places_lab)
let p29_sd = null;
function p29_runner(t) {
  const T = p29_T();
  p29_sd = S3D.person('hero', HERO, P29_TM, { t, pose: 'runFront', run: 2.6, look: 0, lookY: 0, brow: 'flat', lid: 0.5,
    mouth: t > T.look ? 0.12 : 0, light: -1 });
}
function p29_buds(t) {                     // the earbud at his ear (screen px over the standee)
  if (!p29_sd || !p29_sd.head) return; const h = S3D.toScreen(p29_sd.head), R = S3D.ppm(p29_sd.head) * 0.17, r = R * 0.13;   // the head is front-on: one bud at each side
  X.save(); X.fillStyle = '#E4E0D8'; X.strokeStyle = '#5E5A55'; X.lineWidth = Math.max(1.5, r * 0.3);
  for (const sx of [-1, 1]) { const x = h[0] + sx * R * 0.97, y = h[1] + R * 0.12;
    X.beginPath(); X.moveTo(x + sx * r * 0.2, y + r * 0.6); X.lineTo(x + sx * r * 0.45, y + r * 2.6); X.lineWidth = r * 0.75; X.strokeStyle = '#5E5A55'; X.stroke();
    X.lineWidth = r * 0.45; X.strokeStyle = '#E4E0D8'; X.stroke();
    X.beginPath(); X.arc(x, y, r, 0, 7); X.lineWidth = Math.max(1.5, r * 0.3); X.strokeStyle = '#5E5A55'; X.fill(); X.stroke(); }
  X.restore();
}
function p29_gym(t, cam, o = {}) {
  PLACES.gym(t, { area: o.area || 'lockers', cam, belt: o.belt || 0, open: o.open,
    props: () => { if (o.bench) p29_bench(t); if (o.locker) p29_lockerProps(t); },
    cast: () => { if (o.runner) p29_runner(t); },
    front: () => { if (o.bench) p29_bookChalk(t); if (o.locker) p29_lockerChalk(t);   if (o.locker) p29_hand(t); if (o.runner) p29_buds(t); } });
}

// ---------- 3. room: p26's end (cost pan loaded, the cup on the reward pan), peg two's earbud weight comes down ----------
const P29_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },
  { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: RED }];
const P29_RIGHT = [];                                       // p26's real end: the cup is drawn as p26 draws it (p29_cup), not from the pan list
function p29_cup(t) { ROOM.weight(ROOM.pans(p29_tip(t)).R.p, 0.48, { shape: 'cup', hook: false, key: 'p29 cup', rotY: Math.PI / 2, glow: 0.4, mark: '✓', markCol: GREEN }); }
const P29_BUD_S = 0.45;
const P29_FACE = { text: 'reward', mark: '✓', col: GREEN, check: false };   // close / oblique views: the plate is cut by the frame edge
function p29_land() { const T = p29_T(); return T.here + 0.02; }
function p29_tip(t) {                      // held down on cost; the earbud landing nudges it a hair
  const tl = p29_land(), d = t - tl;
  return -0.88 + (d > 0 ? 0.04 * easeOut(clamp(d / 0.25)) + 0.02 * Math.exp(-5 * d) * Math.sin(16 * d) : 0);
}
function p29_bud(t) {                      // the earbud weight on its way down to the reward pan, then on it (from h2_near on)
  const T = p29_T(), tl = p29_land(), f0 = tl - 0.42, pn = ROOM.pans(p29_tip(t)), base = [pn.R.p[0] + 0.2, pn.R.p[1], 0.06];          // beside the cup on the pan floor
  if (t < f0) return; const u = clamp((t - f0) / (tl - f0)), y = base[1] + 1.6 * (1 - u * u);
  ROOM.weight([base[0], y, base[2]], P29_BUD_S, { shape: 'earbud', mark: '✓', markCol: GREEN, glow: t > tl ? 0.35 * Math.exp(-1.2 * (t - tl)) + 0.25 : 0.15, key: 'p29 bud' });
}
function p29_room(t, cam, o = {}) {
  const landed = !o.onPeg;
  PLACES.room(t, { cam, window: 1, dial: false, tip: p29_tip(t), left: P29_LEFT, right: P29_RIGHT,
    leftGlow: o.leftGlow || 0, rightGlow: Math.min(1, 0.35 + (o.rightGlow || 0)), rightFace: o.rightFace,
    rack: { used: landed ? 2 : 1, hang: [null, 'earbud', null, null, null] }, far: [{ shape: 'bottle', s: 0.55 }], farDim: o.farDim ?? 0.2,
    props: () => { p29_cup(t); if (landed) p29_bud(t);
      if (o.glow) { const pn = ROOM.pans(p29_tip(t)); halo(ROOM.S, 'p29gL', [pn.L.rim[0], pn.L.rim[1] + 0.05, 0.4], 0.7, RGB(RED, 1), 0.42 * o.glow);
        halo(ROOM.S, 'p29gR', [pn.R.rim[0], pn.R.rim[1] + 0.05, 0.4], 0.7, RGB(GREEN, 1), 0.42 * o.glow); }
      if (o.farLight) { const q = p29_strPt(0.4); S3D.light(ROOM.S, 'L3', { p: [q[0], q[1] + 0.5, q[2] + 0.9], c: [1.3, 1.3, 1.34], r: 4.4 }); }   // between the string's middle and the bottle
      if (o.rackLight) S3D.light(ROOM.S, 'L2', { p: [3.2, 2.3, RS.zb + 1.0], c: [0.95, 0.93, 0.9], r: 3.0 }); } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P29_PAN = () => ROOM.pans(-0.88).R.p;
function p29_strPt(u) { const P = ROOM.at.stringPts; if (!P) return [5.2 + 3 * (u - 0.5), 1.3, -0.4]; const q = P[Math.round(u * 48)]; return [q.x, q.y, q.z]; }
function p29_farCam(u, back, up, fov) { const q = p29_strPt(u), tg = [q[0], q[1] - 0.45, q[2]]; return cam3([tg[0] - back * 0.55, tg[1] + up, tg[2] + back], tg, fov, { range: 1.2, haze: 0.1 }); }          // the reward pan's load floor (world m) at the scene's tip
const P29_C = {
  // the bench glide: low, beside the bench, looking along it at the lockers
  benchA: cam3([2.05, 0.92, 1.35], [3.15, 0.55, 2.05], 34, { range: 0.6, dof: 3 }),
  benchB: cam3([2.1, 0.88, 2.0], [3.15, 0.55, 2.8], 32, { range: 0.6, dof: 3 }),
  benchC: cam3([2.15, 0.86, 2.9], [3.2, 0.57, 3.55], 30, { range: 0.6, dof: 3 }),
  // locker 2 front-on, medium: lockers 1-3, locker 3's chalk beside it
  lockA: cam3([1.55, 1.18, P29_LKZ(2) + 0.25], [3.76, 1.12, P29_LKZ(2) + 0.3], 40, { range: 1.6 }),
  // the room
  wideA: cam3([0.55, 1.75, 4.7], [0.7, 1.45, -0.6], 46, { range: 3.2 }),
  // h2_near: looking down ~25-30 deg over the pan's front plate into the pan (never level with the plate: it hides the load)
  nearA: cam3([P29_PAN()[0] + 0.85, P29_PAN()[1] + 1.05, 1.75], [P29_PAN()[0], P29_PAN()[1] + 0.1, 0], 34, { range: 0.9 }),
  nearB: cam3([P29_PAN()[0] + 0.75, P29_PAN()[1] + 0.78, 1.4], [P29_PAN()[0], P29_PAN()[1] + 0.12, 0], 32, { range: 0.8 }),
  farA: cam3([1.95, 1.7, 1.75], [P29_PAN()[0], P29_PAN()[1] + 0.1, 0], 34, { range: 0.9 }),
  // the treadmill, front 3/4: the treadmills face us, so the runner ('runFront') runs toward the camera over the console
  runA: cam3([P29_TM[0] + 1.0, 1.35, 2.55], [P29_TM[0], 1.02, P29_TM[2]], 40, { range: 1.6 }),
};

// ---------- 5. views ----------
VIEW('h2_pleasures', (t, V) => {       // glide along the bench; phone on "show", case on "podcast", book on "audiobook"
  const T = p29_T();
  let c = S3D.keys(t, [[V.t, P29_C.benchA], [T.show + 0.1, S3D.push(P29_C.benchA, 1, 0.08)], [T.podcast + 0.12, P29_C.benchB, 'out'],
    [T.audiobook + 0.12, P29_C.benchC, 'out'], [V.t1, S3D.push(P29_C.benchC, 1, 0.05)]]);
  c = S3D.pulse(c, t, T.show, 0.03);
  p29_gym(t, c, { bench: true });
});
VIEW('h2_locker', (t, V) => {          // the case goes into locker 2; it shuts on "for"; 'hard thing only' chalks on
  const T = p29_T();
  let c = S3D.push(P29_C.lockA, V.u, 0.05);
  c = S3D.pulse(c, t, T.only, 0.04);
  p29_gym(t, c, { locker: true, open: { i: P29_LK, u: p29_lockU(t) } });
});
VIEW('h2_both', (t, V) => {            // the scale wide; both pans glow briefly on "both sides", again on "at once"
  const T = p29_T(), g = Math.max(t < T.both ? 0 : Math.exp(-2.2 * (t - T.both)) * clamp((t - T.both) / 0.12), t < T.once ? 0 : 0.7 * Math.exp(-3 * (t - T.once)) * clamp((t - T.once) / 0.1));
  const c = S3D.push(P29_C.wideA, V.u, 0.04);
  p29_room(t, c, { onPeg: true, leftGlow: g, rightGlow: g, glow: g, rackLight: true });
});
VIEW('h2_near', (t, V) => {            // crane down on the reward pan; the earbud weight drops on and lands on "here"
  const T = p29_T();
  let c = S3D.keys(t, [[V.t, P29_C.nearA], [p29_land(), P29_C.nearB, 'out'], [V.t1, S3D.push(P29_C.nearB, 1, 0.04)]]);
  c = S3D.pulse(c, t, p29_land(), 0.05);
  const g = t < T.reward ? 0 : 0.45 * Math.exp(-2 * (t - T.reward));
  p29_room(t, c, { rightFace: P29_FACE, rightGlow: g + (t > p29_land() ? 0.35 * Math.exp(-2 * (t - p29_land())) : 0) });
});
VIEW('h2_vs_far', (t, V) => {          // glide past the near weight along the string; focus racks out to the far bottle on "far"
  const T = p29_T();
  const c0 = S3D.keys(t, [[V.t, P29_C.farA], [T.ears + 0.25, S3D.push(P29_C.farA, 1, 0.05)], [T.far + 0.1, p29_farCam(0.46, 1.9, 0.2, 32)], [V.t1, p29_farCam(0.58, 1.6, 0.25, 30), 'out']]);
  const c = { ...c0, focus: S3D.rack(t, T.far - 0.1, 0.5, 1.9, 2.9) };
  p29_room(t, c, { farDim: 0, farLight: true, rackLight: t < T.far - 0.15, rightFace: P29_FACE });   // the rack's own modest light only while the glide passes it
});
VIEW('h2_treadmill', (t, V) => {       // the hero runs on treadmill 2 toward us (front 3/4, 'runFront'), earbuds in, steady; a slow push
  const T = p29_T();
  let c = S3D.keys(t, [[V.t, P29_C.runA], [V.t1, S3D.push(P29_C.runA, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.strain, 0.025);
  p29_gym(t, c, { area: 'floor', belt: 1, runner: true });
});

SHOT('p29', {
  plan(S) {
    const T = p29_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.03, 'short-wind-swoosh', 0.1);              // the bench glide
    sfx(T.show, 'message-pop', 0.14);                          // the phone screen lights
    sfx(T.podcast, 'pop-bubble', 0.12);                        // the case's light
    sfx(T.audiobook, 'chalk-line', 0.14);                     // the headphones mark on the book
    sfx(T.for + 0.02 + 0.2, 'door-hard-shut', 0.3);            // the locker door shuts
    sfx(T.hard - 0.04, 'chalk-phrase', 0.2);                    // 'hard thing only'
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.both, 'sparkle-whoosh', 0.1);                        // both pans glow
    sfx(T.both, 'glass-tone', 0.1);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(p29_land() - 0.3, 'whoosh-air', 0.1);                  // the earbud weight drops
    sfx(p29_land() - 0.42, 'hook-lift', 0.1);  // replacement 10 Dec (owner OK): the weight leaves as its flight starts (f0)
    sfx(p29_land(), 'stamp-thud', 0.45);                       // and lands on the reward pan
    // swoosh cut 10 Dec: sfx(T.far - 0.05, 'short-wind-swoosh', 0.1);               // the glide out along the string
    sfx(T.every - 0.08, 'footsteps-tunnel', 0.12);             // the runner's steps on the belt
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
