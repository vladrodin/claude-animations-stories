// p46 (paragraph 46): "In your head, the scale still tips toward the easy thing. At first, it will every time. But every habit adds
// weight to the other side. Reward the effort, bundle it, plan it, track it, let it pile up. Do that long enough, and the strain may stop
// meaning only cost. It can start to mean that something is being built."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js and p43.js: word times from the engine, ONE world function for the
// room shared by every view, the action on its word.
// Payoff five_pegs (setup p23): the rack is full again (cup, earbud, bell, tally, page on pegs 1-5); one per phrase each weight flies
// off its peg onto the reward pan (arrivals >= 0.8 s apart), the beam climbs from tipped-to-cost toward level, the 'strain' weight's red
// x fades to plain chalk, and the five weights settle into a small neat tower on "built". Ends near level (-0.04).
// Views: x_tip (wide, the beam tips to the window on "tips") -> x_tip_close (the cost pan, knocks down on "every" / "time") ->
// x_rack (the full rack, glide toward the reward pan on "the other side") -> x_five (medium -> close on the reward pan, the five drops)
// -> x_strain (close on 'strain', its x turns white chalk) -> x_built (crane up on the tower; it squares up on "built").

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p46_t = null;
function p46_T() {
  if (p46_t) return p46_t;
  const sh = TL.shots.find(s => s.id === 'p46'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, tips: w('tips'), easy: w('easy'), every: w('every'), time: w('time'), habit: w('habit'), adds: w('adds'),
    other: w('other'), reward: w('Reward'), bundle: w('bundle'), plan: w('plan'), track: w('track'), pile: w('pile'), doo: w('Do'),
    strain: w('strain'), stop: w('stop'), cost: w('cost'), start: w('start'), something: w('something'), built: w('built') };
  // one landing per phrase, at least 0.8 s apart (the script asks it): cup, earbud, bell, tally, page
  // the cup leaves its peg only once x_five is on screen (x_five starts just before "Reward"; the flight is P46_FLY)
  const want = [T.reward + 0.5, T.bundle, T.plan, T.track, T.pile]; T.land = [];
  want.forEach((x, i) => T.land.push(i ? Math.max(x, T.land[i - 1] + 0.8) : x));
  return (p46_t = T);
}

// ---------- 2. the room (one world function of t) ----------
// cost pan exactly as p36-p43 left it (= P43_LEFT); the strain x fades red -> plain chalk on "stop meaning only cost"
const P46_SHAPES = ['cup', 'earbud', 'bell', 'tally', 'page'];   // = the rack's five pegs (p23 setup; p26 cup .. p42 page)
const P46_S = 0.48;                                               // the rack / pan weight size used since p26 (p29 cup 0.48)
const P46_FLY = 0.55;                                             // a weight's flight from its peg to the pan (s)
function p46_mix(a, b, u) {                                       // hex colour mix
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(u)).toString(16).padStart(2, '0')).join('');
}
const p46_eio = u => u * u * (3 - 2 * u);                     // smoothstep ease
function p46_left(t) {
  const T = p46_T(), u = easeOut(clamp((t - T.stop) / Math.max(0.6, T.cost + 0.3 - T.stop)));
  return [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },
    { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: p46_mix(RED, CN.chalk, u) }];
}
function p46_tip(t) {
  const T = p46_T(); let tip = -0.6;
  const step = (x, amt, k = 7) => { const d = t - x; return d > 0 ? amt * (1 - Math.exp(-d * k)) + 0.35 * amt * Math.exp(-d * 5) * Math.sin(d * 16) : 0; };
  tip += step(T.tips, -0.35, 5);                                  // "tips": the beam drops toward the window
  [T.every, T.time].forEach(x => { const d = t - x; if (d > 0) tip -= 0.07 * Math.exp(-d * 9) * Math.sin(Math.min(Math.PI, d * 14)); });   // two knocks
  T.land.forEach(x => { tip += step(x, 0.17); });                 // each landed weight lifts the cost side
  tip += step(T.doo, 0.06, 1.2);                                  // "do that long enough": it creeps on toward level
  return tip;
}
function p46_landed(t) { return p46_T().land.filter(x => t >= x).length; }
function p46_gone(t) { return p46_T().land.filter(x => t >= x - P46_FLY).length; }   // weights that have left their pegs
// the tower (DRAW pass 8 Dec): every piece rests ON what is under it, measured from buildWeight's own geometry (U = one weight px):
//   floor row on the pan: bell (left) | cup (centre, open rim at 58U, r 36U, handle out right to ~57U) | earbud (right, clear of the handle)
//   the tally lands LYING across the cup's rim (a beam: 76U long over the 72U rim, 16U thick: top at 74U), the page lies on the tally (lid).
//   Loose until "built" (floor pieces a little apart, beam and lid a little askew), then they square up. Order = the pegs (cup .. page).
const P46_U = RS.WU * P46_S;
//               [x (U), y (U), lying, loose dx (U), loose yaw]
const P46_SLOT = [[0, 0, 0, 0, 0], [74, 0, 0, 10, 0], [-73, 0, 0, -9, 0], [38, 66, 1, 4, 0.22], [0, 74, 0, -3, -0.25]];
// x_built, "something is being built": the pile squares up, then the bell hops up onto the page (lands on "something") and the
// earbud hops onto the bell's crown (lands on "built"): cup / tally / page / bell / earbud, one tower, each piece on the one below
const P46_HOP = 0.4, P46_TOP = { 2: 86, 1: 150 };                     // bell bottom on the page top (74 + 12 U); earbud on the bell's crown (86 + 64 U)
const p46_hops = T => ({ 2: T.something + 0.2, 1: T.built });         // landing times
function p46_slots(t) {
  const T = p46_T(), R = ROOM.pans(p46_tip(t)).R.p, sq = easeOut(clamp((t - (T.something - 0.5)) / 0.35)), U = P46_U, H = p46_hops(T);
  return P46_SLOT.map(([x, y, ly, dx, yaw], i) => { let px = x + dx * (1 - sq), py = y, up = 0;
    if (P46_TOP[i] !== undefined) { const d = clamp((t - (H[i] - P46_HOP)) / P46_HOP), u = d * d * (3 - 2 * d);
      px += (0 - px) * u; py += (P46_TOP[i] - py) * u; up = 0.12 * Math.sin(Math.PI * d); }
    return { p: [R[0] + px * U, R[1] + py * U + up, 0.02], lie: ly, yaw: yaw * (1 - sq), hop: up > 0 }; });
}
// a weight as ROOM.weight draws it, then laid on its side (the tally): the same pooled group, turned about its bottom centre
function p46_put(i, pos, o, lie, yaw) {
  ROOM.weight(pos, P46_S, { shape: P46_SHAPES[i], hook: false, key: 'p46w' + i, rotY: yaw, ...o });
  if (lie) S3D.pool(ROOM.S || S3D.cur, 'wt:p46w' + i, () => null).rotation.set(0, yaw, lie * Math.PI / 2);
}
function p46_stack(t) {
  const T = p46_T(), n = p46_landed(t), sl = p46_slots(t);
  for (let i = 0; i < n; i++) { const d = t - T.land[i], bob = d < 0.24 ? 0.012 * Math.sin(d * Math.PI / 0.24) : 0, s = sl[i];
    p46_put(i, [s.p[0], s.p[1] + bob, s.p[2]], { shadow: !s.lie && !s.hop }, s.lie, s.yaw); }
  // the one in flight: off its peg, up and over in an arc, down onto its spot (the tally turns to lie flat on the way)
  const k = p46_gone(t) - 1; if (k < n || k < 0) return;
  const d = clamp((t - (T.land[k] - P46_FLY)) / P46_FLY), hgt = ROOM.weightH(P46_SHAPES[k], P46_S), u = d * d * (3 - 2 * d);
  const A = [RS.pegX(k), RS.pegY - 0.08 - hgt, RS.zb + 0.2], B = sl[k].p;
  p46_put(k, [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u + 0.5 * Math.sin(Math.PI * d), A[2] + (B[2] - A[2]) * u],
    { shadow: false }, sl[k].lie * u, sl[k].yaw * u);
}
function p46_room(t, cam, o = {}) {
  const T = p46_T(), n = p46_landed(t);
  // the cost pan's red glow swells on "easy thing" (up over 0.35 s, held, then easing back by "every time")
  const eg = 0.12 + 0.6 * p46_eio(clamp((t - T.easy) / 0.35)) * Math.exp(-Math.max(0, t - T.easy - 0.9) * 0.9);
  // the pan faces: 'cost' / 'reward' explicit and a little smaller than the default, so they fit the plate in the close and
  // foreshortened views (the default 0.1 left the reward plate in x_five / x_built); undefined = the place's default (skipped off-frame)
  const lf = o.lf ? { text: 'cost', mark: '✗', col: RED, size: 0.085 } : undefined, rf = o.rf ? { text: 'reward', mark: '✓', col: GREEN, size: 0.072 } : undefined;
  PLACES.room(t, { cam, window: 1 - 0.45 * p46_eio(clamp((t - T.doo) / (T.t1 - T.doo))), dial: false, tip: p46_tip(t), leftFace: lf, rightFace: rf,
    left: p46_left(t), right: [], leftGlow: eg * (1 - 0.15 * n), rightGlow: Math.min(0.42, 0.06 + 0.07 * n) + (t > T.built ? 0.08 * Math.exp(-(t - T.built) * 2) : 0),
    farDim: 1, rack: { used: p46_gone(t), hang: P46_SHAPES },
    props: () => { p46_stack(t);
      // a modest local light on the rack so it reads (as p23); off when the rack is out of frame
      if (o.rackLight) S3D.light(ROOM.S, 'L2', { p: [3.2, 2.2, RS.zb + 1.0], c: [1.4 * o.rackLight, 1.37 * o.rackLight, 1.32 * o.rackLight], r: 3.0 }); } });
}

// ---------- 3. cameras (metres; never looking down more than 35 deg) ----------
const P46_C = {
  // wide, front from the right: the window on the left wall, the whole scale, the WHOLE rack inside the right edge (fov 52)
  wideA: cam3([1.5, 1.8, 3.4], [0.62, 1.5, -1.12], 52, { range: 3.2 }),
  wideB: cam3([1.2, 1.74, 3.4], [0.3, 1.47, -1.2], 52, { range: 3.0 }),       // trucks left toward the window as the beam tips
  rackA: cam3([3.2, 1.42, 0.25], [3.2, 1.22, RS.zb], 42, { range: 1.4 }),     // the full rack, square on
  rackB: cam3([1.7, 1.6, 3.0], [1.9, 1.3, -1.0], 46, { range: 2.8 }),         // glides back-left: the reward pan whole beside the full rack
};
// x_five / x_built: close on the reward pan, following it as the beam climbs (R = the pan's load floor, live)
// low, just over the rim: the lit pan floor stays a thin band (LIGHT: dark dominant) and the tower stands against the dark room
const p46_fiveCam = (R, u) => S3D.mix(cam3([R[0] + 0.62, R[1] + 0.26, 1.35], [R[0] - 0.02, R[1] + 0.12, 0], 34, { range: 0.9 }),
                                      cam3([R[0] + 0.38, R[1] + 0.15, 1.1], [R[0], R[1] + 0.11, 0], 32, { range: 0.6 }), u);

// ---------- 4. views ----------
VIEW('x_tip', (t, V) => {            // back in the room, wide; the beam tips toward the window on "tips", the cost pan glows on "easy"
  const T = p46_T(); let c = S3D.keys(t, [[V.t, P46_C.wideA], [V.t1, P46_C.wideB]]);
  c = S3D.pulse(c, t, T.tips, 0.03);
  p46_room(t, c, { rackLight: 0.7, rf: 1 });
});
VIEW('x_tip_close', (t, V) => {      // close on the cost pan, its 'cost' ✗ plate in frame; it knocks lower on "every" and "time"
  const T = p46_T(), L = ROOM.pans(p46_tip(t)).L.p;
  let c = cam3([L[0] + 0.55, L[1] + 0.45, 2.25], [L[0] + 0.02, L[1] + 0.12, 0], 36, { range: 1.4 });
  c = S3D.push(c, p46_eio(clamp((t - V.t) / (V.t1 - V.t))), 0.07);
  c = S3D.pulse(S3D.pulse(c, t, T.every, 0.025), t, T.time, 0.025);
  p46_room(t, c, { lf: 1 });
});
VIEW('x_rack', (t, V) => {           // the five-peg rack, a weight on every peg; on "the other side" the camera glides to the reward pan
  const T = p46_T(), g = T.other - 0.35;
  let c = S3D.keys(t, [[V.t, P46_C.rackA], [g, S3D.push(P46_C.rackA, 1, 0.1)], [V.t1, P46_C.rackB]]);
  c = S3D.pulse(c, t, T.adds, 0.025);
  p46_room(t, c, { rackLight: 1 });   // default reward face: the plate glides in from the left edge (an explicit face would leave title-safe)
});
VIEW('x_five', (t, V) => {           // close on the reward pan (following it up): each weight drops in from the rack (off right) onto it
  const T = p46_T(), R = ROOM.pans(p46_tip(t)).R.p;
  let c = p46_fiveCam(R, p46_eio(clamp((t - V.t) / (T.land[4] + 0.3 - V.t))));   // pushes in, close on the tower by the last landing
  T.land.forEach(x => { c = S3D.pulse(c, t, x, 0.012); });
  p46_room(t, c);                    // the plate is cut by the frame here: the place's default face (skipped when not wholly in)
});
VIEW('x_strain', (t, V) => {         // close on the 'strain' weight (cost pan top), a slow arc round it; its red x turns plain chalk
  const T = p46_T(), pn = ROOM.pans(p46_tip(t)), L = p46_left(t); let y = pn.L.p[1];
  L.slice(0, 3).forEach(w => { y += ROOM.weightH(w.shape || 'block', w.s) + 0.008; });
  const x = pn.L.p[0] + 0.035, cy = y + ROOM.weightH('block', 0.4) * 0.5, u = p46_eio(clamp((t - V.t) / (V.t1 - V.t)));
  // an arc from the right to a little left of front (stays within ~15 deg of square, so the chalk keeps facing), easing in
  let c = cam3([x + 0.36 - 0.5 * u, cy + 0.14 - 0.04 * u, 1.38 - 0.18 * u], [x, cy, 0.02], 30, { range: 0.8 });
  c = S3D.pulse(c, t, T.stop, 0.02);
  p46_room(t, c);
});
VIEW('x_built', (t, V) => {          // crane up from under the rim to above the tower; the pile squares up and stacks into one tower
  const T = p46_T(), R = ROOM.pans(p46_tip(t)).R.p, u = p46_eio(clamp((t - V.t) / (V.t1 - V.t)));
  // from just under the rim (the tower peeks over the 'reward' plate) up to ~28 deg down on it; the plate stays wholly in frame
  let c = S3D.mix(cam3([R[0] + 0.22, R[1] - 0.02, 1.85], [R[0], R[1] + 0.12, 0], 34, { range: 1.0 }),
                  cam3([R[0] - 0.08, R[1] + 0.7, 1.85], [R[0], R[1] + 0.04, 0], 34, { range: 1.0 }), u);
  c = S3D.pulse(c, t, T.built, 0.02);
  p46_room(t, c, { rf: 1 });
});

SHOT('p46', {
  plan(S) {
    const T = p46_T();
    sfx(T.tips, 'creak-ship-hull', 0.14);                        // the beam swings down toward the window
    sfx(T.tips + 0.35, 'wood-hard-hit', 0.22);                    // and bottoms out
    sfx(T.every, 'wood-porch-step', 0.2);                         // the two knocks
    sfx(T.time, 'wood-porch-step', 0.2);
    T.land.forEach((x, i) => { sfx(x - P46_FLY, 'hook-lift', 0.07); sfx(x, 'stamp-thud', 0.34 + 0.02 * (i % 2)); });   // off the peg, onto the pan   // swoosh cut 10 Dec (owner); hook-lift replacement 10 Dec (owner OK)
    sfx(T.something - 0.5, 'wood-plank-pile', 0.12);             // the pile squares up
    const H = p46_hops(T); sfx(H[2], 'wood-porch-step', 0.2); sfx(H[1], 'wood-porch-step', 0.16);   // bell onto the page, earbud onto the bell
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
