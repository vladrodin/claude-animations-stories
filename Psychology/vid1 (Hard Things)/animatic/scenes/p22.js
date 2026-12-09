// p22 (paragraph 22): "Back in the room, something changes. The strain starts adding a small weight to the reward side. That's where
// you can change the math. Not by pushing yourself harder, but by changing what hard work gets paired with."
// 3D sketch (8 Dec 2026), built on the 3D pilot p14.js's structure: word times from the engine, one world function of t (p22_room)
// shared by every view, chalk arriving on its words through the places' write helpers.
// Room state carried in (CONTINUITY ledger, p20 end): left pan 'everything else', 'boredom', 'fail'; right pan 'your side' with 'strain'
// (green ✓) moved onto it in p20; beam still tipped to cost but less; window lit; string + far weights; dial (p15 on); rack hidden (p23).
// Views: t_back_room (wide, push right toward the reward pan; a soft green glow wakes there on "something changes") -> t_small_weight
// (close on the reward pan: a small weight forms beside 'strain', green ✓, the beam eases toward level) -> t_math (front on the board:
// 'change the math' chalks on, underlined on "math"; beat t_push: glide down-right to the cost pan, it presses down harder on "pushing",
// 'harder' chalks beside it, a red ✗ over it) -> t_pair (insert: a chalk link hooks 'strain' to the glowing reward on "paired").

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p22_t = null;
function p22_T() {
  if (p22_t) return p22_t;
  const sh = TL.shots.find(s => s.id === 'p22'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, back: w('Back in'), changes: w('something changes'), strain: w('strain starts'), small: w('small weight'),
    reward: w('reward side'), thats: w("That's where"), change: w('change the math'), math: w('math'), not: w('Not by'), pushing: w('pushing'),
    harder: w('harder'), but: w('but by'), changing: w('changing what'), hard: w('hard work'), paired: w('paired'), with: w('with') };
  T.form = T.small - 0.1;                         // the small weight forms on "small weight"
  T.press = T.pushing - 0.04;                     // the cost pan presses down on "pushing"
  T.link = T.paired - 0.12;                       // the chalk link draws on "paired"
  return (p22_t = T);
}

// ---------- 2. the room (one world function of t) ----------
const P22_TIP0 = -0.3, P22_TIP1 = -0.2, P22_PRESS = -0.85;   // negative = cost pan down; p20 left it eased toward level
const P22_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
const P22_RIGHT = [{ shape: 'block', label: 'your side', s: 0.8, key: 'p15ys', hook: false }];   // = p18's (same size and key); its hook hidden: two weights stand on its top
function p22_tip(t) {
  const T = p22_T(); let tip = P22_TIP0 + 0.006 * Math.sin(2.1 * (t - T.t0));
  const f = t - (T.form + 0.25); if (f > 0) tip = lerp(tip, P22_TIP1, spring(f * 1.2));                      // the small weight nudges it
  const p = t - T.press; if (p > -0.1) {                                                                        // pushing harder: the cost pan sinks
    const down = p < 0 ? easeIn((p + 0.1) / 0.1) * 0.08 : spring(p * 1.5);
    const back = t > T.but ? ease(clamp((t - T.but) / 0.7)) : 0;
    tip = lerp(tip, P22_PRESS, down * (1 - back)); }
  return clamp(tip, -1, 1);
}
function p22_sNew(t) { const d = t - p22_T().form; return d <= 0 ? 0 : 0.3 * clamp(spring(d * 1.6), 0, 1.2); }   // the small reward weight's scale
function p22_glowR(t) {                           // the soft new green glow at the reward pan (modest), brighter on "paired"
  const T = p22_T(); let g = t < T.changes - 0.1 ? 0 : 0.5 * ease(clamp((t - T.changes + 0.1) / 0.9));
  if (t > T.link) g += 0.15 * ease(clamp((t - T.link) / 0.5)); return g * (1 + 0.06 * Math.sin(3 * t));
}
// the two weights on top of 'your side': 'strain' (right, green ✓ from p20) and the new small reward (left, glowing); placed here so they
// stand side by side (the place's list stacks them)
function p22_pair(t) {
  const pn = ROOM.pans(p22_tip(t)).R, y = pn.p[1] + ROOM.weightH('block', 0.8) + 0.008, x = pn.p[0];
  const st = ROOM.weight([x + 0.11, y, 0.02], 0.42, { label: 'strain', size: 28, mark: '✓', markCol: GREEN, hook: true, key: 'p22strain' });
  const s = p22_sNew(t); let nw = null;
  if (s > 0.02) nw = ROOM.weight([x - 0.12, y, 0.02], s, { shape: 'block', hook: true, glow: 0.55 + 0.45 * clamp(p22_glowR(t) / 0.65), key: 'p22new' });
  p22_pairPts = { st, nw, s };
}
let p22_pairPts = null;
function p22_newMark(t) {                          // the new weight's green ✓, chalked on its own face (beside it, it crossed the pan's chain rods)
  const T = p22_T(), P = p22_pairPts; if (!P || !P.nw) return;
  const c = [P.nw.top[0], P.nw.top[1] - P.nw.h * 0.58, 0.075], q = S3D.toScreen(c), k = S3D.ppm(c); if (!(q[2] > 0.1)) return;   // on its face: clear of the chain rods
  chalkMark('✓', q[0], q[1], 0.5 * P.nw.h * k, GREEN, { t0: T.form + 0.45, dur: 0.25, check: false });
}
// the chalk link (8 Dec DRAW pass 2): a short chalk chain of four links hanging from the reward's hook eye to strain's hook eye, on
// "paired". The end links are seen flat (full ovals) and loop round the top of each hook eye (the eye's bar crosses inside the oval's
// end, so the chain reads as hung on it); the middle link is edge-on (a narrow oval), threaded through both, and the flat links' upper
// ends are redrawn over it (over-under), as a chain is drawn. The chain sags a little between the weights. Thin chalk, not a rope.
function p22_link(t) {
  const T = p22_T(), P = p22_pairPts; if (!P || !P.nw || t < T.link) return;
  const eye = W => [W.top[0], W.top[1] + 0.14 * W.h, 0.03], a = eye(P.nw), b = eye(P.st), z = a[2], sag = 0.045;
  const cur = u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - sag * Math.sin(Math.PI * clamp(u))];
  const k = S3D.ppm(a), lw = Math.max(2.5, 0.0055 * k), N = 4, ov = 0.07;
  const link = (i, hh, from = 0, to = 1) => {       // link i (0..N-1) along the curve, oval half-height hh (m); from..to = part of its outline
    const u0 = i / N - ov - (i === 0 ? 0.06 : 0), u1 = (i + 1) / N + ov + (i === N - 1 ? 0.06 : 0), p0 = cur(u0), p1 = cur(u1);
    const c = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2], dx = p1[0] - p0[0], dy = p1[1] - p0[1], len = Math.hypot(dx, dy), d = [dx / len, dy / len], n = [-d[1], d[0]], pts = [];
    for (let j = 0; j <= 36; j++) { const ang = Math.PI + 2 * Math.PI * (from + (to - from) * j / 36), cs = Math.cos(ang) * len / 2, sn = Math.sin(ang) * hh;
      pts.push(S3D.toScreen([c[0] + d[0] * cs + n[0] * sn, c[1] + d[1] * cs + n[1] * sn, z]).slice(0, 2)); }
    return pts;
  };
  const L = (pts, t0, dur, seed) => chalkLine(pts, lw, CN.chalkW, { t0, dur, seed, check: false });
  for (let i = 0; i < N; i++) if (i % 2 === 0) L(link(i, 0.022), T.link + 0.1 * i, 0.12, 21 + i);       // flat links (the first round the reward's hook eye)
  for (let i = 0; i < N; i++) if (i % 2 === 1) L(link(i, 0.007), T.link + 0.1 * i, 0.1, 31 + i);        // edge-on links threaded through them (the last round strain's eye)
  for (let i = 0; i < N; i += 2) {                                                                        // over-under: each flat link's upper ends over its neighbours
    if (i + 1 < N) L(link(i, 0.022, 0.5, 0.62), T.link + 0.42, 0.04, 41 + i);
    if (i > 0) L(link(i, 0.022, 0.88, 1.0), T.link + 0.42, 0.04, 51 + i); }
}
function p22_wall(t, o) {
  const T = p22_T(), S = ROOM.S;
  if (o.smudge) {                                  // older words, wiped (ledger rule); only in the wide, never close up
    surfText(S, 'wallR', 'later', 0.16, 0.22, 0.13, { wipe: [0, 0.01], check: false, name: 'p22 later' });
    surfText(S, 'wallL', 'certain', 0.8, 0.3, 0.2, { wipe: [0, 0.01], check: false, name: 'p22 certain' });
    surfText(S, 'wallL', 'effort\nparadox', 0.36, 0.42, 0.22, { wipe: [0, 0.01], check: false, name: 'p22 paradox' }); }
  if (o.math) surfText(S, 'wallL', 'change the math', 0.46, 0.3, 0.21, { col: CN.chalkW, t0: T.change - 0.12, dur: 0.62, name: 'p22 math', check: o.checkMath ?? true,
    after: (b, sf) => chalkMark('underline', (b.x0 + b.x1) / 2, b.y1 + sf.size(0.06), sf.size(0.05), CN.chalkW, { w: b.x1 - b.x0, t0: T.math + 0.22, dur: 0.32, check: false }) });
  if (o.harder && t > T.harder - 0.12) surfText(S, 'wallL', 'harder', 0.8, 0.8, 0.26, { col: CN.chalkW, t0: T.harder - 0.12, dur: 0.42, name: 'p22 harder', check: o.checkHarder ?? true,
    after: b => chalkMark('✗', (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.y1 - b.y0) * 1.25, RED, { t0: T.harder + 0.42, dur: 0.22, check: false }) });
}
function p22_room(t, cam, o = {}) {
  const T = p22_T(), lg = t < T.press ? 0 : 0.55 * Math.exp(-2.0 * (t - T.press));   // the cost pan pulses red as it presses down
  PLACES.room(t, { cam, window: 1, dial: 0.3, rack: false, tip: p22_tip(t), left: P22_LEFT, right: P22_RIGHT, leftGlow: lg, rightGlow: p22_glowR(t) * (o.glowK ?? 1),
    props: () => p22_pair(t), back: () => p22_wall(t, o), front: () => { p22_newMark(t); p22_link(t); } });
}

// ---------- 3. cameras (metres; never looking down more than 35 deg) ----------
const P22_C = {
  wideA: cam3([0, 1.8, 6.4], [0, 1.45, -0.6], 44, { range: 3.0 }),                  // = ROOM.at.wide
  wideB: cam3([0.8, 1.7, 4.3], [0.7, 1.4, -0.4], 42, { range: 3.0 }),              // drifting right toward the reward pan (its glow reads)
  smallA: cam3([1.75, 1.62, 2.35], [1.2, 1.42, 0], 36, { range: 1.4 }),             // close on the reward pan, from the right
  smallB: cam3([1.2, 1.6, 2.05], [1.2, 1.38, 0], 33, { range: 1.2 }),               // squares up and pushes in on "small weight" (pan face kept in frame)
  mathA: cam3([-2.55, 2.0, 1.5], [-2.9, 2.3, -2.4], 40, { range: 2.0 }),            // front on the board
  mathB: cam3([-2.75, 2.1, 0.7], [-2.95, 2.35, -2.4], 38, { range: 2.0 }),
  pushA: cam3([-1.7, 1.62, 2.9], [-1.65, 1.56, -0.8], 40, { range: 2.5 }),            // down and right: the cost pan + the board's lower right ('harder')
  pairA: cam3([1.0, 1.72, 1.3], [1.2, 1.62, 0], 30, { range: 0.6, dof: 3 }),        // insert on the pair
  pairB: cam3([1.12, 1.7, 1.0], [1.2, 1.62, 0], 28, { range: 0.5, dof: 3 }),
};

// ---------- 4. views ----------
VIEW('t_back_room', (t, V) => {      // the wide: the room, the lamp; push right toward the reward pan; a soft green glow wakes there on "something changes"
  const T = p22_T(), c = S3D.keys(t, [[V.t, P22_C.wideA], [V.t1, P22_C.wideB]]);
  p22_room(t, S3D.pulse(c, t, T.changes + 0.1, 0.03), { glowK: 3 });   // the pan is small in the wide: its new glow is lifted so it reads
});
VIEW('t_small_weight', (t, V) => {   // close on the reward pan: a small weight forms beside 'strain' (green ✓), the beam eases toward level
  const T = p22_T(), c = S3D.keys(t, [[V.t, P22_C.smallA], [T.form + 0.1, S3D.mix(P22_C.smallA, P22_C.smallB, 0.45)], [T.form + 0.6, P22_C.smallB, 'out'], [V.t1, S3D.push(P22_C.smallB, 1, 0.04)]]);
  p22_room(t, c);
});
VIEW('t_math', (t, V) => {           // front on the board: 'change the math', underlined on "math"; beat t_push: glide to the cost pan pressing down, 'harder' + red ✗
  const T = p22_T(), g0 = V.beat ? (V.beat('t_push') ?? T.not) : T.not;
  let c = S3D.keys(t, [[V.t, P22_C.mathA], [T.math + 0.3, P22_C.mathB], [g0 - 0.05, S3D.push(P22_C.mathB, 1, 0.02)], [T.press + 0.05, P22_C.pushA, 'out'], [V.t1, S3D.push(P22_C.pushA, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.press + 0.02, 0.04);
  p22_room(t, c, { math: true, harder: true, checkMath: t < g0 - 0.1, checkHarder: t > T.press + 0.3 });   // 'change the math' leaves the frame in the glide; 'harder' is checked once the camera settles
});
VIEW('t_pair', (t, V) => {           // insert: the glowing reward and 'strain' side by side; a chalk link hooks them together on "paired"
  const c = S3D.keys(t, [[V.t, P22_C.pairA], [V.t1, P22_C.pairB]]);
  p22_room(t, c);
});

SHOT('p22', {
  plan(S) {
    const T = p22_T();
    sfx(T.form + 0.25, 'metal-tap-pin', 0.16);              // the small weight settles on the reward side
    sfx(T.change - 0.12, 'pen-writing', 0.22);              // 'change the math' chalked
    sfx(T.math + 0.22, 'pen-signing', 0.22);                // the underline
    sfx(T.press, 'metal-plate-drop', 0.3);                  // the cost pan presses down
    sfx(T.harder - 0.12, 'pen-writing', 0.2);               // 'harder' chalked
    sfx(T.harder + 0.42, 'pen-signing', 0.3);               // the red ✗
    sfx(T.link, 'pen-writing', 0.18);                       // the chalk link
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
