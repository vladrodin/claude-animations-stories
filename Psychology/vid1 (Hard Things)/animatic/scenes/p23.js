// p23 (Hard Things, stage 6 sketch, 3D): "Here are five ways to do it."   329.19-331.29 s, place room, one view t_pegs.
// Setup five_pegs: on the BACK wall, right of the scale, the peg rack pops on to the wall on "Here", its five pegs get their chalk
// tally numbers (1..5 strokes) one after another on "five ways", then the camera pulls out from the rack to a medium that shows the
// rack beside the scale (the reward pan with p22's 'strain' + small reward weight, the faint green glow). Ends: five empty pegs.
// Structure copied from the 3D pilot scenes/p14.js (word times from the engine, one world function, chalk on its words).

let p23_t = null;
function p23_T() {
  if (p23_t) return p23_t;
  const sh = TL.shots.find(s => s.id === 'p23'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, here: w('Here'), five: w('five'), ways: w('ways'), doIt: w('do it') };
  T.pop = Math.min(T.here - 0.04, T.t0 + 0.08);   // the rack springs on at "Here", never later than 0.08 s in (no empty dark wall)
  T.tally0 = T.five - 0.02;              // peg numbers chalk on from "five", one peg every 0.1 s
  T.pull0 = T.ways + 0.05; T.pull1 = T.doIt + 0.3;   // the pull-out, arriving just after "do it"
  return (p23_t = T);
}

// ---------- the room = p22's end state (copied value for value from p22.js: P22_LEFT/RIGHT, P22_TIP1, p22_pair, p22_newMark,
// p22_link, p22_wall at its end: cost a little down, 'your side' + on top the small glowing reward ✓ and 'strain' ✓ joined by a chalk link) ----------
const P23_TIP = -0.2, P23_GLOW = 0.65;
const P23_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
const P23_RIGHT = [{ shape: 'block', label: 'your side', s: 0.8, key: 'p15ys', hook: false }];
let p23_pts = null;
function p23_pair() {                    // = p22_pair at its end: 'strain' right, the small reward (s 0.3, full glow) left, on top of 'your side'
  const pn = ROOM.pans(P23_TIP).R, y = pn.p[1] + ROOM.weightH('block', 0.8) + 0.008, x = pn.p[0];
  const st = ROOM.weight([x + 0.11, y, 0.02], 0.42, { label: 'strain', size: 28, mark: '✓', markCol: GREEN, hook: true, key: 'p22strain' });
  const nw = ROOM.weight([x - 0.12, y, 0.02], 0.3, { shape: 'block', hook: true, glow: 1.0, key: 'p22new' });
  p23_pts = { st, nw };
}
function p23_front() {                   // = p22_newMark + p22_link, fully drawn (copied from p22.js: chain of four links, sagging)
  const P = p23_pts; if (!P) return;
  const c = [P.nw.top[0], P.nw.top[1] - P.nw.h * 0.5, 0.075], q = S3D.toScreen(c), k0 = S3D.ppm(c);
  if (q[2] > 0.1) chalkMark('\u2713', q[0], q[1], 0.5 * P.nw.h * k0, GREEN, { check: false });
  const eye = W => [W.top[0], W.top[1] + 0.14 * W.h, 0.03], a = eye(P.nw), b = eye(P.st), z = a[2], sag = 0.045;
  const cur = u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - sag * Math.sin(Math.PI * clamp(u))];
  const k = S3D.ppm(a), lw = Math.max(2.5, 0.0055 * k), N = 4, ov = 0.07;
  const link = (i, hh, from = 0, to = 1) => {
    const u0 = i / N - ov - (i === 0 ? 0.06 : 0), u1 = (i + 1) / N + ov + (i === N - 1 ? 0.06 : 0), p0 = cur(u0), p1 = cur(u1);
    const c = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2], dx = p1[0] - p0[0], dy = p1[1] - p0[1], len = Math.hypot(dx, dy), d = [dx / len, dy / len], n = [-d[1], d[0]], pts = [];
    for (let j = 0; j <= 36; j++) { const ang = Math.PI + 2 * Math.PI * (from + (to - from) * j / 36), cs = Math.cos(ang) * len / 2, sn = Math.sin(ang) * hh;
      pts.push(S3D.toScreen([c[0] + d[0] * cs + n[0] * sn, c[1] + d[1] * cs + n[1] * sn, z]).slice(0, 2)); }
    return pts;
  };
  const L = (pts, seed) => chalkLine(pts, lw, CN.chalkW, { seed, check: false });
  for (let i = 0; i < N; i++) if (i % 2 === 0) L(link(i, 0.026), 21 + i);
  for (let i = 0; i < N; i++) if (i % 2 === 1) L(link(i, 0.007), 31 + i);
  for (let i = 0; i < N; i += 2) {
    if (i + 1 < N) L(link(i, 0.026, 0.5, 0.62), 41 + i);
    if (i > 0) L(link(i, 0.026, 0.88, 1.0), 51 + i); }
}
function p23_wall() {                    // = p22_wall at its end: 'change the math' underlined, 'harder' crossed out in red (wallL)
  const S = ROOM.S;
  surfText(S, 'wallL', 'change the math', 0.46, 0.3, 0.21, { col: CN.chalkW, name: 'p23 math', check: false,
    after: (b, sf) => chalkMark('underline', (b.x0 + b.x1) / 2, b.y1 + sf.size(0.06), sf.size(0.05), CN.chalkW, { w: b.x1 - b.x0, check: false }) });
  surfText(S, 'wallL', 'harder', 0.8, 0.8, 0.2, { col: CN.chalkW, name: 'p23 harder', check: false,
    after: b => chalkMark('✗', (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.y1 - b.y0) * 1.25, RED, { check: false }) });
}

function p23_rackPop(t) {                // spring scale of the rack group about the plank's centre (the group sits at the origin)
  const T = p23_T(), R = ROOM.S.R, c = [3.2, RS.pegY, RS.zb];
  const k = t < T.pop ? 0 : spring(t - T.pop);
  const s = Math.max(0.001, k); R.rack.visible = t >= T.pop; R.rack.scale.set(s, s, s); R.rack.position.set(c[0] * (1 - s), c[1] * (1 - s), c[2] * (1 - s));
  // a modest local light on the rack so it reads (never a bright pool); the far string is out of frame here
  S3D.light(ROOM.S, 'L2', { p: [3.2, 2.2, RS.zb + 1.0], c: [1.4, 1.37, 1.32], r: 3.0 });
}
function p23_tallies(t) {                // the peg numbers at roomRack's exact values (v 0.3, 0.14 m, x step 0.035*(i+1)), written one peg at a time
  const T = p23_T(), S = ROOM.S; if (t < T.tally0) return;
  const sf = S3D.surf(S, 'rack'), a = faceA(sf); if (a <= 0) return; X.save(); X.globalAlpha = a;
  for (let i = 0; i < 5; i++) { const u = (RS.pegX(i) - 3.2) / 2.1 + 0.5, q = sf.at(u, 0.3);
    chalkTally(q[0] - sf.size(0.035 * (i + 1)), q[1], sf.size(0.14), i + 1, CN.chalk, { name: 'p23 peg' + i, check: false, t0: T.tally0 + i * 0.1, per: 0.035 }); }
  X.restore();
}
function p23_room(t, cam) {
  PLACES.room(t, { cam, window: 1, dial: 0.3, rack: false, tip: P23_TIP, left: P23_LEFT, right: P23_RIGHT, rightGlow: P23_GLOW,
    props: () => { p23_pair(); p23_rackPop(t); }, back: () => { p23_wall(); p23_tallies(t); }, front: () => p23_front() });
}

// ---------- cameras ----------
const P23_C = {
  rackA: cam3([3.2, 1.56, -0.5], [3.2, 1.5, RS.zb], 40, { range: 1.2 }),           // close, square on the rack
  rackB: cam3([3.15, 1.56, -0.62], [3.18, 1.5, RS.zb], 40, { range: 1.2 }),        // a hair of push while the numbers write
  med:   cam3([1.35, 1.65, 3.1], [1.6, 1.5, -1.0], 40, { range: 2.6 }),             // medium front-on: dial, reward pan and rack (panned left 0.55 m in pass 2 so the dial is whole)
};

// ---------- the view ----------
VIEW('t_pegs', (t, V) => {               // close on the bare back wall; the rack springs on, its pegs get tally numbers; pull out to the rack beside the scale
  const T = p23_T(), A = P23_C.rackA, B = S3D.push(P23_C.rackB, 1, 0.04), C = P23_C.med;
  let c = S3D.keys(t, [[V.t, A], [T.pull0, B], [T.pull1, C, 'out'], [V.t1, S3D.push(C, 1, -0.03)]]);
  c = S3D.pulse(c, t, T.five, 0.03);
  p23_room(t, c);
});

SHOT('p23', {
  plan(S) {
    const T = p23_T();
    sfx(T.pop, 'pop-explainer', 0.3);                     // the rack springs on
    sfx(T.pop + 0.08, 'wood-hard-hit', 0.14);             // and knocks against the wall
    sfx(T.tally0, 'chalk-tick', 0.2);                    // the tally numbers chalked
    // swoosh cut 10 Dec: sfx(T.pull0, 'short-wind-swoosh', 0.16);              // the pull-out
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
