// p37 (7:55.9-8:17.0): room + home hall. "Most hard work gives no signal ... It's proof that the effort bought something."
// The reward pan sits bare and unlit (p36's reel and the reeled-in report beside it); split: the blank page | the bound report;
// a chalk clock on the room's back wall ticks, a pebble lands on the cost pan with each tick; in the hall his hand chalks the first
// progress tally (right of p35's four), more follow, each lit faint green with a tiny check; the tally weight drops off peg four onto
// the reward pan. Sketch, 3D (8 Dec 2026). Pattern: scenes/p14.js (word times, one world function per place), p26 (peg drop), p36 (reel).

// ---------- 1. word times ----------
let p37_t = null;
function p37_T() {
  if (p37_t) return p37_t;
  const sh = TL.shots.find(s => s.id === 'p37'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, most: w('Most'), signal: w('signal'), report: w('A report'), either: w('either'), finished: w('finished'),
    isnt: w("isn't"), on: w('On the scale'), silence: w('silence'), expensive: w('expensive'), cost: w('cost shows'), shows: w('shows'),
    every: w('every minute'), minute: w('minute'), reward: w('reward almost'), never: w('never'), tracking: w('Tracking'), breaks: w('breaks'),
    silence2: w('silence', 2), heres: w("Here's"), mark: w('every mark'), small: w('small payoff'), payoff: w('payoff'), today: w('today'),
    proof: w('proof'), bought: w('bought'), something: w('something') };
  T.clockTicks = [T.on + 0.06, T.silence, T.expensive];                          // the minute hand jumps on these (h4_clock)
  T.pebbles = []; for (let k = 0; k < 10; k++) T.pebbles.push(T.cost - 0.02 + k * 0.44);   // h4_ticks: a pebble lands with each tick
  T.stroke0 = T.breaks + 0.12;                    // the hand chalks the first tally on "breaks"
  T.g1 = T.mark - 0.3; T.g2 = T.payoff;           // h4_glow: gate one's strokes 2-5 from "every mark", gate two from "payoff"
  T.lift = T.proof - 0.28; T.land = T.proof + 0.22; T.check = T.bought;   // h4_sliver: off peg four, onto the reward pan, green check
  return (p37_t = T);
}
const p37_sm = u => u * u * (3 - 2 * u);
const p37_ox = () => (typeof OFFX !== 'undefined' ? OFFX : 0);

// ---------- 2. room state (the ledger: p36's end; reward pan bare; rack pegs 1-3 used, peg four holds the tally) ----------
const P37_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },
  { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: RED }];   // = P36_LEFT
const P37_FAR = [{ shape: 'report' }, { shape: 'dumbbell' }, { shape: 'exam' }];   // = P36_FAR; the report reeled in to u 0.2 (p36's end)
const P37_HANG = ['cup', 'earbud', 'bell', null, 'page'];   // peg four (the tally) is drawn by this scene (p37_tally), as p42 does peg five
const P37_TS = 0.48;                                  // the tally's size: = the rack's (places.js) and p43's P43_TALLY, so nothing jumps at lift
// The report and tally shapes (binder clip, title block; stone plank with a chalked gate) now live in places.js buildWeight (12th chat).
let p37_rep = null;                                  // the report's centre (world), for the split's right camera

function p37_landed(t, list) { let n = 0; for (const x of list) if (t >= x) n++; return n; }
function p37_tip(t) {                                 // p36 leaves -0.55; each pebble sinks the cost side a hair; the tally nudges it back up
  const T = p37_T(), n = p37_landed(t, T.pebbles), last = n ? T.pebbles[n - 1] : -9;
  let tip = -0.55 - 0.016 * n - (n ? 0.012 * Math.exp(-(t - last) * 6) : 0);
  if (t >= T.land) { const u = t - T.land; tip += 0.08 * (1 - Math.exp(-u * 4)) + 0.04 * Math.exp(-u * 3.5) * Math.sin(u * 15); }
  return tip;
}
function p37_hours(t) { const T = p37_T(); return 11 + 50 / 60 + (p37_landed(t, T.clockTicks) + p37_landed(t, T.pebbles)) / 60; }

function p37_strAt(u) {                               // = p36_strAt: a point on the string at u (0..1)
  const pts = ROOM.at.stringPts, f = clamp(u) * 48, i = Math.min(47, Math.floor(f)), k = f - i, a = pts[i], b = pts[i + 1];
  return [a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k];
}
function p37_far(t) {                                 // p36_far at its end: the report hangs near the scale, the other two far out
  P37_FAR.forEach((w, i) => {
    const u = i === 0 ? 0.2 : 0.58 + i * 0.12, q = i === 0 ? p37_strAt(u) : (p => [p.x, p.y, p.z])(ROOM.at.stringPts[Math.round(u * 48)]);
    const s = 1.25, h = ROOM.weightH(w.shape, s), hang = clamp(0.22 + (i % 2) * 0.12, 0.08, q[1] - h - 0.12);
    const top = [q[0] + Math.sin(t * 0.8 + i) * 0.008, q[1] - hang, q[2]];
    ROOM.weight([top[0], top[1] - h, top[2]], s, { ...w, hook: false, shadow: false, key: (i === 0 ? 'p37 ' : '') + 'far' + i + w.shape });
    rodAt(S3D.pool(ROOM.S, 'farline' + i, () => rod(null, [0, 0, 0], [0, 1, 0], 0.007, '#8A8780')), q, top);
    if (i === 0) p37_rep = [top[0], top[1] - h * 0.5, top[2]];
  });
}
function p37_reel(t) {                                // p36's reel under the reward pan, stopped where p36 left it
  const S = ROOM.S, A = ROOM.pans(p37_tip(t)).R.bottom;
  const g = S3D.pool(S, 'p37 reel', () => { const g = S3D.group([0, 0, 0]), P = { parent: g, idg: 'p37reel' }, col = '#BDB9B0';
    S3D.cyl(0.05, 0.05, 0.17, '#8E8B85', [0, 0, 0], { ...P, rot: [Math.PI / 2, 0, 0], seg: 20 });
    S3D.cyl(0.13, 0.13, 0.014, col, [0, 0, 0.085], { ...P, rot: [Math.PI / 2, 0, 0], seg: 28, idg: 'p37flF' });
    S3D.cyl(0.13, 0.13, 0.014, col, [0, 0, -0.085], { ...P, rot: [Math.PI / 2, 0, 0], seg: 28, idg: 'p37flB' });
    const sp = S3D.group([0, 0, 0.094], { parent: g });
    for (let k = 0; k < 3; k++) S3D.box(0.2, 0.018, 0.006, '#4A4B50', [0, 0, 0], { parent: sp, rot: [0, 0, k * Math.PI / 3], idg: 'p37sp' });
    S3D.box(0.016, 0.16, 0.016, '#6E6C67', [0, 0.1, 0], { parent: g, idg: 'p37br' });
    sp.rotation.z = -11.5; return g; });
  g.position.set(A[0], A[1] - 0.06, A[2]);
}
function p37_pebbles(t) {                             // pebbles drop onto the top of the cost pan's stack, one per tick
  const T = p37_T(), L = ROOM.pans(p37_tip(t)).L, top = L.p[1] + P37_LEFT.reduce((a, w) => a + ROOM.weightH(w.shape || 'block', w.s ?? 0.62) + 0.008, 0);
  const OX = [0, -0.06, 0.06, -0.03, 0.035, -0.075, 0.075, 0.0, -0.045, 0.05], OZ = [0, 0.04, -0.03, -0.05, 0.05, 0, 0.01, 0.06, -0.02, -0.06];
  T.pebbles.forEach((tk, k) => {
    if (t < tk - 0.32) return;
    const u = clamp((t - (tk - 0.32)) / 0.32), yl = top + (k >= 6 ? 0.05 : 0), b = t > tk ? 0.025 * Math.exp(-(t - tk) * 9) * Math.abs(Math.sin((t - tk) * 18)) : 0;
    ROOM.weight([L.p[0] + OX[k], yl + 1.0 * (1 - u * u) + b, 0.02 + OZ[k]], 0.35, { shape: 'pebble', hook: false, key: 'p37 pebble ' + k });
  });
}
function p37_tally(t) {                               // the tally sliver on peg four, then off it (as p26's cup off peg one), onto the reward pan
  const T = p37_T(), s = P37_TS, h = ROOM.weightH('tally', s), a = [RS.pegX(3), RS.pegY - 0.08 - h, RS.zb + 0.2], b = ROOM.pans(p37_tip(t)).R.p;
  let p;
  if (t < T.lift) {                                   // still hanging on peg four, with its peg line (= the rack's own)
    ROOM.weight(a, s, { shape: 'tally', hook: false, shadow: false, key: 'p37 tally' });
    rodAt(S3D.pool(ROOM.S, 'pegline3', () => rod(null, [0, 0, 0], [0, 1, 0], 0.004, '#B8B4AC')), [RS.pegX(3), RS.pegY - 0.015, RS.zb + 0.2], [RS.pegX(3), RS.pegY - 0.08, RS.zb + 0.2]);
    return;
  }
  if (t >= T.land) { const u = t - T.land; p = [b[0] + 0.025 * Math.exp(-u * 4) * Math.sin(u * 20), b[1], b[2]]; }
  else { const u = p37_sm(clamp((t - T.lift) / (T.land - T.lift))); p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 0.5 * Math.sin(Math.PI * u), lerp(a[2], b[2], u)]; }
  const sq = t >= T.land ? 1 + 0.08 * Math.exp(-(t - T.land) * 5) * Math.sin((t - T.land) * 22) : 1;
  ROOM.weight(p, s * sq, { shape: 'tally', hook: false, key: 'p37 tally', glow: t >= T.land ? 0.4 : 0, mark: t >= T.check ? '✓' : undefined, markCol: GREEN });
}
function p37_room(t, cam, o = {}) {
  const T = p37_T(), off = t >= T.lift;
  PLACES.room(t, { cam, window: 1, dial: false, tip: p37_tip(t), left: P37_LEFT, right: [], tug: 0.45, far: [],
    leftGlow: o.leftGlow || 0, rightGlow: t >= T.land ? 0.35 * clamp((t - T.land) / 0.4) : 0, clock: t >= T.on ? p37_hours(t) : false,
    rack: { used: off ? 4 : 3, hang: P37_HANG },
    props: () => {
      p37_far(t); p37_reel(t); p37_pebbles(t); p37_tally(t);
      S3D.light(ROOM.S, 'G', { p: [2.9, 1.75, 1.3], c: RGB('#E8E4DA', o.reelLit ?? 0.55), r: 3.6 });   // a modest local light on the reward side
      if (o.repLit && p37_rep) S3D.light(ROOM.S, 'G2', { p: [p37_rep[0] - 0.5, p37_rep[1] + 0.5, p37_rep[2] + 1.0], c: RGB('#E8E4DA', o.repLit), r: 2.6 });
      if (o.rackLit) S3D.light(ROOM.S, 'L2', { p: [3.2, 2.3, RS.zb + 1.0], c: [1.15, 1.13, 1.1], r: 3.0 });   // the rack's own modest light (as p23 / p26)
    } });
}

// ---------- 3. home hall (one world function of t): p35's wall chalk, carried, + the progress row ----------
const P37_POOL = [-1.1, 1.7, -1.6];                   // = P35_POOL: the wall's modest local light (never in frame)
const P37_U0 = 0.36, P37_V0 = 0.74, P37_HM = 0.26;      // the progress row: right of p35's four (u 0.12), same line and height
const P37_DU = 0.2 * P37_HM / 2.2, P37_G2 = P37_U0 + (4 * 0.2 * P37_HM + 0.42 * P37_HM) / 2.2;   // stroke spacing; gate two's start (u)
function p37_strokes() {                              // every progress stroke: u of its centre, the time it is done, upright or not
  const T = p37_T(), S = [{ u: P37_U0, done: T.stroke0 + 0.4, up: true }];
  for (let i = 1; i < 5; i++) S.push({ u: i < 4 ? P37_U0 + i * P37_DU : P37_U0 + 1.5 * P37_DU, done: T.g1 + i * 0.3 + 0.24, up: i < 4 });
  for (let i = 0; i < 3; i++) S.push({ u: P37_G2 + i * P37_DU, done: T.g2 + i * 0.5 + 0.4, up: true });
  return S;
}
function p37_wall(t, o = {}) {
  const T = p37_T(), C = CN.chalkW;
  HOME.tally('wall', 0.12, 0.74, 0.26, 4, C, { name: 'p37 four' });                       // p35's four, same spot and size
  if (o.title !== false) HOME.text('wall', 'make progress visible', 0.5, 0.32, 0.18, { key: 'progress', under: true, name: 'p37 title' });
  HOME.write('wall', () => {                                                              // the faint green glow under each landed tally
    const sf = HOME.surf.wall; if (!sf) return; const r = sf.size(0.13);
    p37_strokes().forEach(s => { if (t < s.done) return; const a = 0.2 * easeOut(clamp((t - s.done) / 0.4)), c = sf.at(s.u, P37_V0);
      const g = X.createRadialGradient(c[0], c[1], 0, c[0], c[1], r); g.addColorStop(0, `rgba(69,184,152,${a})`); g.addColorStop(1, 'rgba(69,184,152,0)');
      X.fillStyle = g; X.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r); });
  });
  HOME.tally('wall', P37_U0, P37_V0, P37_HM, 1, C, { t0: T.stroke0, per: 0.5, name: 'p37 first',   // h4_first: his hand is ON the stroke while
    check: o.writer ? false : undefined });   // writing (wanted); after, the check's body box (standee width) still clips it though the stills show it clear
  if (o.more) { HOME.tally('wall', P37_U0, P37_V0, P37_HM, 5, C, { t0: T.g1, per: 0.3, name: 'p37 gate1' });
    if (t >= T.g2) HOME.tally('wall', P37_G2, P37_V0, P37_HM, 3, C, { t0: T.g2, per: 0.5, name: 'p37 gate2', seed: 37 }); }
  p37_strokes().forEach((s, i) => { if (s.up && t >= s.done) HOME.mark('wall', '✓', s.u, P37_V0 - P37_HM / 2.4 - 0.05, 0.05, GREEN, { t0: s.done, dur: 0.2, name: 'p37 chk' + i }); });
}
function p37_hero(t) {                                // h4_glow: he stands by the wall's right end, the chalk in his hand (cast prop 'chalk')
  S3D.person('p37 hero', HERO, [0.2, 0, -2.35], { t, pose: 'stand', look: -0.8 + 0.15 * Math.sin(t * 1.3), lookY: 0.1, brow: 0.3, s: 1,
    prop: { R: { kind: 'chalk', scale: 1.4 } } });   // object form: the plain string drew an empty hand here
}
// h4_first (DRAW pass, 12th chat): seen from BEHIND at the wall (cast 'chalkBack'), the chalk in a pinch at the first stroke. Mirrored
// (flip) so his body stands to the RIGHT of the stroke over bare wall, never over p35's four; the arm comes up before "breaks", holds
// while the stroke draws, then drops back to his side so the lit stroke and its check show clear on "silence".
const P37_FIRST = { x: -1.06, z: -2.78 };   // the hand just right of the stroke, the chalk slanting up-left onto it
function p37_writer(t) {
  const T = p37_T(), d = p37_sm(clamp((t - T.stroke0) / 0.4)), back = p37_sm(clamp((t - T.stroke0 - 0.75) / 0.42));
  const dy = (0.06 - 0.22 * d) * (1 - back);          // the chalk tip starts at the stroke's top and rides down it (a knee dip; his feet are out of frame)
  S3D.person('p37 writer', HERO, [P37_FIRST.x, dy, P37_FIRST.z], { t, back: true, flip: true, s: 1, prop: { R: { kind: 'chalk', scale: 1.5, ang: -0.8 } },   // a bigger stick, slanted to the wall: never a raised finger
    pose: [[T.t0, 'stand'], [T.stroke0 - 0.5, 'chalkBack'], [T.stroke0 + 0.75, 'stand']], blend: 0.42 });
}
function p37_home(t, cam, o = {}) {
  PLACES.home(t, { area: 'hall', cam, bulb: 0.9, gymBag: true, stub: false,
    behind: () => { S3D.light(HOME.S, 'L2', { p: P37_POOL, c: RGB('#E9DFCB', 0.7 * buzz(t, 11)), r: 2.6 }); if (o.hero) p37_hero(t); if (o.writer) p37_writer(t); },
    front: () => { p37_wall(t, o); } });
}

// ---------- 4. the split's left half: the blank page on his laptop (home 'screen') ----------
function p37_shift(c, k) {                            // slide a camera sideways so its subject sits in the left (k 1) or right (k -1) half
  const f = [c.at[0] - c.pos[0], c.at[1] - c.pos[1], c.at[2] - c.pos[2]], d = Math.hypot(...f), hl = Math.hypot(f[0], f[2]) || 1;
  const r = [-f[2] / hl, 0, f[0] / hl], off = k * d * Math.tan((c.fov || 40) * Math.PI / 360) * 16 / 9 / 2;
  return { ...c, pos: [c.pos[0] + r[0] * off, c.pos[1], c.pos[2] + r[2] * off], at: [c.at[0] + r[0] * off, c.at[1], c.at[2] + r[2] * off] };
}
function p37_half(x0, fn) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.beginPath(); X.rect(x0 + p37_ox(), 0, 960, 1080); X.clip(); fn(); X.restore(); }

// ---------- 5. cameras (metres; never looking down more than 35 deg) ----------
const P37_C = {
  silA: cam3([2.3, 1.05, 2.2], [1.45, 1.15, -0.5], 36, { range: 2.2 }),          // medium, eye level: the bare reward pan, the reel, the report beyond
  silB: cam3([1.6, 1.25, 2.5], [1.6, 1.2, -0.5], 38, { range: 2.4 }),         // a slow arc round it (nothing moves on that side)
  clockA: cam3([-0.45, 1.72, 4.2], [0.3, 1.9, -1.0], 40, { range: 4.5 }),        // medium: the whole scale and the chalk clock on the back wall
  clockB: cam3([-0.55, 1.7, 3.4], [-0.1, 1.8, -1.2], 38, { range: 4.0 }),
  tickA: cam3([-0.9, 2.0, 1.6], [-1.2, 1.72, -0.3], 36, { range: 1.4 }),       // close: the cost pan's stack, pebbles landing
  tickB: cam3([1.0, 1.5, 2.45], [1.1, 1.3, -0.3], 44, { range: 2.4 }),           // glide right on "reward": the bare reward pan, the cost pan at left
  firstA: cam3([-1.5, 1.5, -0.75], [-1.5, 1.4, -3.0], 34, { range: 2.1 }),   // close, behind him: his back and raised chalk hand, p35's four left, the new stroke
  glowA: cam3([-0.75, 1.3, 1.1], [-0.78, 1.08, -3.0], 40, { range: 2.6 }),       // medium, front-on: the whole wall, the hero chalking, feet in frame
  glowB: cam3([-0.6, 1.28, 0.9], [-0.68, 1.1, -3.0], 40, { range: 2.4 }),
  slvA: cam3([2.6, 2.35, 3.7], [2.4, 1.45, -1.0], 42, { range: 3.0 }),            // high: peg four and the reward pan
  slvB: cam3([1.45, 1.65, 2.0], [1.28, 1.42, -0.3], 36, { range: 1.6 }),           // craned down to the pan as the tally lands
};

// ---------- 6. views ----------
VIEW('h4_silent', (t, V) => {        // the reward pan, bare and unlit; a slow arc round it; nothing moves on that side
  const T = p37_T(); let c = S3D.keys(t, [[V.t, P37_C.silA], [V.t1, P37_C.silB]]);
  c = S3D.pulse(c, t, T.signal, 0.03);
  p37_room(t, c, { reelLit: 0.5 });
});
VIEW('h4_states', (t, V) => {        // split: left the blank page (cursor blinking), right the bound report; pulses on "finished" / "isn't"
  const T = p37_T(), base = HOME.wide && HOME.wide.screen;
  p37_half(0, () => { let c = base ? p37_shift(S3D.push(base, V.u, 0.06), 1) : undefined; if (c) c = S3D.pulse(c, t, T.isnt, 0.05);
    PLACES.home(t, { area: 'screen', cam: c, lines: 0, cursor: true, sticky: true, lamp: 0.75, screen: 0.5 }); });   // lamp dim (ledger, after p04); screen glow modest for the LIGHT check
  p37_half(960, () => { const r = p37_rep || [3.45, 0.75, -0.95];
    let c = p37_shift(S3D.push(cam3([r[0] - 0.35, r[1] + 0.3, r[2] + 2.1], r, 30, { range: 1.2 }), V.u, 0.07), -1); c = S3D.pulse(c, t, T.finished, 0.05);
    p37_room(t, c, { repLit: 0.25 + 0.45 * easeOut(clamp((t - T.finished + 0.05) / 0.4)) }); });
  X.save(); X.setTransform(1, 0, 0, 1, p37_ox(), 0); X.fillStyle = CN.void || '#050506'; X.fillRect(955, 0, 10, 1080); X.restore();   // the split's dark seam
});
VIEW('h4_clock', (t, V) => {         // medium: the scale and the clock; the minute hand jumps on each tick; the cost pan glows red on "expensive"
  const T = p37_T(); let c = S3D.keys(t, [[V.t, P37_C.clockA], [V.t1, P37_C.clockB]]); c = S3D.pulse(c, t, T.expensive, 0.05);
  const g = t < T.expensive ? 0 : 1.7 * Math.exp(-0.8 * (t - T.expensive));
  p37_room(t, c, { leftGlow: g, reelLit: 0.4 });
});
VIEW('h4_ticks', (t, V) => {         // close on the cost pan: a pebble lands with each tick; glide right to the bare reward pan on "reward"
  const T = p37_T();
  let c = S3D.keys(t, [[V.t, P37_C.tickA], [T.reward - 0.3, S3D.push(P37_C.tickA, 1, 0.08)], [T.reward + 0.45, P37_C.tickB, 'out'], [V.t1, S3D.push(P37_C.tickB, 1, 0.05)]]);
  c = S3D.pulse(c, t, T.never, 0.04);
  p37_room(t, c, { reelLit: 0.5 });
});
VIEW('h4_first', (t, V) => {         // close, front-on: his hand chalks the first progress tally on "breaks"; it lights faint green, a tiny check
  const T = p37_T(); let c = S3D.push(P37_C.firstA, V.u, 0.07); c = S3D.pulse(c, t, T.silence2, 0.03);
  p37_home(t, c, { writer: true, title: false });
});
VIEW('h4_glow', (t, V) => {          // medium: he chalks more tallies along the row; each lights faint green with a tiny check
  const T = p37_T(); let c = S3D.keys(t, [[V.t, P37_C.glowA], [V.t1, P37_C.glowB]]); c = S3D.pulse(c, t, T.payoff, 0.04);
  p37_home(t, c, { hero: true, more: true });
});
VIEW('h4_sliver', (t, V) => {        // crane down: the tally weight drops off peg four onto the reward pan on "proof"; green check on "bought"
  const T = p37_T();
  let c = S3D.keys(t, [[V.t, P37_C.slvA], [T.lift + 0.08, S3D.push(P37_C.slvA, 1, 0.03)], [T.land, P37_C.slvB, 'out'], [V.t1, S3D.push(P37_C.slvB, 1, 0.08)]]);
  c = S3D.pulse(c, t, T.land, 0.05); c = S3D.pulse(c, t, T.check, 0.03);
  p37_room(t, c, { rackLit: true, reelLit: 0.45 });
});

SHOT('p37', {
  plan(S) {
    const T = p37_T();
    sfx(T.finished, 'metal-tap-pin', 0.12);                 // the report lifts in its light
    T.clockTicks.forEach(x => sfx(x, 'wall-clock-tick', 0.3));
    T.pebbles.forEach((x, k) => { sfx(x - 0.01, 'wall-clock-tick', 0.26); sfx(x + 0.01, 'lock-tap', 0.12 + 0.01 * (k % 3)); });   // tick + the pebble lands
    // swoosh cut 10 Dec: sfx(T.reward - 0.25, 'short-wind-swoosh', 0.1);         // the glide right to the bare pan
    sfx(T.stroke0, 'chalk-tick', 0.22);                     // the first tally
    for (let i = 1; i < 5; i++) sfx(T.g1 + i * 0.3, 'chalk-line', 0.16);
    for (let i = 0; i < 3; i++) sfx(T.g2 + i * 0.5, 'chalk-line', 0.16);
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.lift, 'quick-swoosh-accent', 0.18);                // off peg four
    sfx(T.lift, 'hook-lift', 0.18);  // replacement 10 Dec (owner OK)
    sfx(T.land, 'metal-plate-drop', 0.2);                    // onto the reward pan
    sfx(T.check, 'chalk-tick', 0.18);                       // the green check
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
