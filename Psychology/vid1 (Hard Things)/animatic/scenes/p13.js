// p13 (paragraph 13, the far rewards): "The right side holds the reward: the finished report, the stronger body, the passed exam. But
// look where those weights are. They hang at the end of a long string, far off in the dark. Out there, they pull much less on the
// scale. Your brain discounts anything that arrives later. A reward months away weighs far less tonight than it will on the day it arrives."
// 3D sketch (8 Dec 2026), built on the p14 pilot's structure: word times from the engine, one world function of t (p13_room) shared by
// every view, chalk through the room's write helpers. Room state from the CONTINUITY ledger: scale tipped to cost (tip -0.55, the
// value p14 starts from), left pan loaded (p12's load, same as p14's), right pan EMPTY with its default 'reward ✓' face, window lit,
// dial and rack off, the string off right with the three far weights (report, dumbbell, exam). New chalk: 'later' + a falling arrow on
// the back wall (wallR u .16 v .22, 0.13 m: the exact spot and size p14 carries as a smudge); it is wiped to that smudge when the
// narration moves on ("A reward months away"), the arrow goes with the wipe.
// Views: m_right_pan (push in on the empty right pan, green pulse on "reward") -> m_reward_items (tele glide across the three far weights,
// one per word) -> m_pan_empty (the empty pan, tilt to the string, then FOLLOW it right into the dark on "They hang") -> m_far (wide
// reveal: small and dim far off) -> m_slack (back at the scale: the string barely tugs on "pull", the beam stays on cost) -> m_later
// (front-on: 'later' writes, the arrow falls on "discounts") -> m_far_dim (pull back as the far weights dim) -> m_day_arrives (the report
// swings close, full size and bright, on "the day", then drifts back; zoom pulse).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p13_t = null;
function p13_T() {
  if (p13_t) return p13_t;
  const sh = TL.shots.find(s => s.id === 'p13'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, right: w('right side'), reward: w('reward'), report: w('report'), body: w('body'), exam: w('exam'),
    look: w('But look'), weights: w('weights are'), hang: w('They hang'), long: w('long string'), farOff: w('far off'), dark: w('dark'),
    out: w('Out there'), pull: w('pull much'), less: w('less on'), scale: w('scale'), brain: w('Your brain'), disc: w('discounts'),
    later: w('later'), months: w('A reward months'), weighs: w('weighs'), tonight: w('tonight'), day: w('day it'), arrives: w('it arrives') };
  T.laterIn = T.brain + 0.05;                 // 'later' writes as the line starts; the arrow falls on "discounts"
  T.wipe = T.months - 0.12;                   // the narration moves on: 'later' wiped to the smudge p14 carries
  T.swing0 = T.day - 1.0; T.swing1 = T.day + 0.05; T.back0 = T.arrives + 0.12;   // the report swings in, lands on "day", drifts back
  return (p13_t = T);
}

// ---------- 2. the room (one world function of t) ----------
const P13_TIP = -0.55;                        // tipped to cost (p12's end, p14's start)
const P13_LOAD = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'strain', s: 0.42, size: 28, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
const P13_FAR = [{ shape: 'report' }, { shape: 'dumbbell' }, { shape: 'exam' }];
// a far weight's centre (world m), the same sums PLACES.room uses to hang it (call after the string is built: props hook)
function p13_farP(i) {
  const pts = ROOM.at.stringPts; if (!pts) return [8.5, 0.9, -1.0];
  const q = pts[Math.round((0.58 + i * 0.12) * 48)], h = ROOM.weightH(P13_FAR[i].shape, 1.25), hang = clamp(0.22 + (i % 2) * 0.12, 0.08, q.y - h - 0.12);
  return [q.x, q.y - hang - h / 2, q.z];
}
// back wall: 'later' + a falling arrow (wallR), written in m_later, wiped when the narration moves on
function p13_wall(t) {
  const T = p13_T(), S = ROOM.S; if (t < T.laterIn) return;
  surfText(S, 'wallR', 'later', 0.16, 0.22, 0.13, { t0: T.laterIn, wipe: [T.wipe, T.wipe + 0.45], name: 'p13 later', check: t < T.wipe,
    after: (b, sf) => { if (t >= T.wipe) return; const d = clamp((t - T.disc) / 0.5), drop = sf.size(0.05) * easeOut(d);
      chalkMark('arrowDown', b.x1 + sf.size(0.16), (b.y0 + b.y1) / 2 + sf.size(0.06) + drop, sf.size(0.26), CN.chalkW * 0.55, { t0: T.disc, dur: 0.35, surface: sf }); } });
}
// the pan faces: the room's defaults ('cost' red ✗ / 'reward' green ✓, same size and spot), read after the render; shown only when the
// plate is wholly in frame (as the default does); fit-checked when the plate faces the camera within ~20 deg (an oblique plate squeezes
// the inscribed box and failed CHALK FIT on unchanged carried chalk)
function p13_face(nm) {
  const sf = S3D.surf(ROOM.S, 'pan' + nm); if (sf.quad.some(([x, y]) => x < 96 || x > 1824 || y < 54 || y > 1026)) return null;
  return nm === 'L' ? { text: 'cost', mark: '✗', col: RED, check: sf.facing > 0.94 } : { text: 'reward', mark: '✓', col: GREEN, check: sf.facing > 0.94 };
}
function p13_room(t, cam, o = {}) {
  PLACES.room(t, { cam, window: 1, dial: false, rack: false, tip: o.tip ?? P13_TIP, left: P13_LOAD, right: [], rightGlow: o.rightGlow, tug: o.tug,
    farDim: o.farDim, far: o.far, get leftFace() { return p13_face('L'); }, get rightFace() { return p13_face('R'); },
    back: () => p13_wall(t),
    props: () => { if (o.cam3) o.cam3(cam); if (o.farLit) { const P = o.farAt ? o.farAt() : p13_farP(1); S3D.light(ROOM.S, 'G2', { p: [P[0], P[1] + 0.35, P[2] + 0.9], c: RGB('#E8E4DA', o.farLit), r: o.farR || 2.2 }); }
      if (o.props) o.props(); },
    front: () => { p13_exam(t, o.farDim ?? 0); if (o.front) o.front(); } });
}
// the far 'exam' weight reads as a marked paper: ruled answer lines (dark chalk) and a green circled ✓ stamp, drawn on its front face
// after the render (the place's exam shape is a plain tile). Same sums as PLACES.room's far weights (index 2, s 1.25, the same sway).
function p13_exam(t, dim) {
  const pts = ROOM.at.stringPts; if (!pts) return;
  const u = RS.WU, s = 1.25, i = 2, q = pts[Math.round((0.58 + i * 0.12) * 48)], h = ROOM.weightH('exam', s), hang = clamp(0.22 + (i % 2) * 0.12, 0.08, q.y - h - 0.12);
  const x0 = q.x + Math.sin(t * 0.8 + i) * 0.015, y0 = q.y - hang - h, z = q.z + 2.7 * u * s;
  const P = (a, b) => S3D.toScreen([x0 + a * u * s, y0 + b * u * s, z]);       // a -34..34 across, b 0..80 up (weight units)
  const c = P(0, 40); if (c[2] <= 0.1) return;
  const L = P(-34, 40), R = P(34, 40), w = Math.hypot(R[0] - L[0], R[1] - L[1]); if (w < 12) return;
  const al = 1 - 0.65 * clamp(dim), lw = Math.max(1, w * 0.022);
  chalkPath(dens([P(-26, 66), P(2, 66)], 5), lw * 1.2, '#2E2E33', 41, 0.85 * al);                 // the name line
  [54, 45, 36, 27, 18].forEach((b, k) => chalkPath(dens([P(-26, b), P(k === 4 ? 6 : 26, b)], 5), lw, '#3A3A40', 42 + k, 0.75 * al));
  const ring = []; for (let k = 0; k <= 22; k++) { const a = k / 22 * Math.PI * 2; ring.push(P(19 + 10 * Math.cos(a), 66 + 10 * Math.sin(a))); }
  chalkPath(ring, Math.max(1.2, w * 0.03), GREEN, 47, al);                                       // the stamp
  const sc = P(19, 66), sz = Math.max(6, w * 0.24);
  X.save(); X.globalAlpha = al; chalkMark('✓', sc[0], sc[1], Math.max(6, w * 0.2), GREEN, { check: false }); X.restore();      // passed
}

// ---------- 3. the swing: the far report swings close on its long string, full size and bright, then drifts back ----------
function p13_swingU(t) {
  const T = p13_T(); if (t < T.swing0) return 0;
  if (t < T.back0) return easeOut(clamp((t - T.swing0) / (T.swing1 - T.swing0)));
  return 1 - 0.15 * easeIn(clamp((t - T.back0) / 0.5));
}
function p13_swing(t) {
  const u = p13_swingU(t); if (u <= 0.01) return;
  const P0 = p13_farP(0), P1 = [2.0, 1.2, 2.9], s = 1.25, h = ROOM.weightH('report', s), pts = ROOM.at.stringPts;
  const c = [lerp(P0[0], P1[0], u), lerp(P0[1], P1[1], u) + 0.35 * Math.sin(u * Math.PI), lerp(P0[2], P1[2], u)];
  ROOM.weight([c[0], c[1] - h / 2, c[2]], s, { shape: 'report', key: 'p13swing', hook: false, shadow: false, glow: 0.7 * u, glowCol: '#ECE8DF' });
  if (pts) { const q = pts[Math.round(0.58 * 48)];
    rodAt(S3D.pool(ROOM.S, 'p13tether', () => rod(null, [0, 0, 0], [0, 1, 0], 0.006, '#8A8780')), [q.x, q.y, q.z], [c[0], c[1] + h / 2, c[2]]); }
  S3D.light(ROOM.S, 'G2', { p: [c[0] - 0.3, c[1] + 0.5, c[2] + 0.8], c: RGB('#ECE8DF', 0.4 + 1.0 * u), r: 3 });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P13_C = {
  panA: cam3([0.7, 1.72, 2.6], [1.2, 1.38, 0], 38, { range: 1.5 }),          // the empty right pan from a little above (its bowl reads empty)
  panB: cam3([1.0, 1.66, 1.95], [1.24, 1.36, 0], 34, { range: 1.2 }),
  emptyA: cam3([1.0, 1.62, 2.3], [1.3, 1.2, 0], 38, { range: 1.3 }),       // the pan again, then tilt to where the string is tied
  emptyB: cam3([1.15, 1.5, 2.3], [1.5, 1.1, 0], 38, { range: 1.3 }),     // the whole plate stays in frame (its face shows)
  followB: cam3([2.4, 1.4, 2.4], [5.6, 0.95, -0.6], 40, { range: 2.5 }),       // follow the string right: the lit far weights already in frame
  followC: cam3([4.6, 1.35, 1.7], [7.2, 0.9, -0.9], 38, { range: 3.0, haze: 0.08 }),
  farA: cam3([2.6, 1.5, 3.8], [7.4, 0.95, -0.9], 30, { range: 4.0, haze: 0.05 }),  // wide: the right pan near, the weights small far off
  farB: cam3([4.6, 1.4, 3.3], [8.0, 0.95, -0.9], 30, { range: 4.0, haze: 0.05 }),
  slackA: cam3([2.5, 1.75, 3.5], [0.55, 1.6, 0], 40, { range: 2.0 }),        // back at the scale, gliding round to the front
  slackB: cam3([1.5, 1.7, 3.7], [0.45, 1.6, 0], 40, { range: 2.0 }),
  laterA: cam3([2.25, 2.45, 0.4], [2.25, 2.8, RS.zb], 32, { range: 1.2 }),    // front-on to the back wall's right half
  laterB: cam3([2.25, 2.55, -0.5], [2.25, 2.8, RS.zb], 32, { range: 1.0 }),
  dimA: cam3([5.6, 1.3, 3.2], [8.6, 0.95, -0.9], 28, { range: 3.5, haze: 0.05 }),  // the far weights, pulling back as they dim
  dimB: cam3([4.4, 1.6, 4.0], [8.2, 0.92, -1.0], 33, { range: 4.5, haze: 0.06 }),
  dayA: cam3([0.9, 1.55, 4.4], [2.6, 1.2, 0.6], 40, { range: 2.0 }),          // front-right of the scale: the string's near run, the swing lands here
  dayB: cam3([1.15, 1.5, 4.0], [2.75, 1.15, 1.0], 38, { range: 2.0 }),
};

// ---------- 5. views ----------
VIEW('m_right_pan', (t, V) => {     // push in on the empty right pan; its 'reward ✓' face pulses green on "reward"
  const T = p13_T(); let c = S3D.keys(t, [[V.t, P13_C.panA], [V.t1, P13_C.panB, 'out']]); c = S3D.pulse(c, t, T.reward, 0.04);
  const g = t < T.reward ? 0 : 0.9 * Math.exp(-1.6 * (t - T.reward));
  p13_room(t, c, { rightGlow: g });
});
VIEW('m_reward_items', (t, V) => {  // close tele glide across the three far weights, landing on each on its word (they read lit, place unknown)
  const T = p13_T(), k = t < T.body - 0.25 ? 0.15 * ease(clamp((t - V.t) / (T.body - 0.25 - V.t)))
    : t < T.exam - 0.25 ? lerp(0.15, 1, ease(clamp((t - T.body + 0.25) / 0.5))) : lerp(1, 2, ease(clamp((t - T.exam + 0.25) / 0.5))) + 0.12 * clamp((t - T.exam) / 1.0);
  const c = { fov: 30, range: 1.2, haze: 0.05, pos: [0, 0, 0], at: [0, 0, 0] };
  const tgt = () => { const i = Math.min(2, Math.floor(k)), f = k - i, a = p13_farP(i), b = p13_farP(Math.min(2, i + 1)); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)]; };
  p13_room(t, c, { farLit: 0.85, farAt: tgt, cam3: cc => { const P = tgt(); cc.at = [P[0], P[1] + 0.02, P[2]]; cc.pos = [P[0] - 0.35, P[1] + 0.3, P[2] + 2.3]; } });
});
VIEW('m_pan_empty', (t, V) => {     // the pan still empty; tilt to the string under it; on "They hang" FOLLOW it right into the dark
  const T = p13_T(), hang = V.beat('m_follow_string');
  const c = S3D.keys(t, [[V.t, P13_C.emptyA], [T.weights + 0.1, P13_C.emptyB], [hang, S3D.push(P13_C.emptyB, 1, 0.04)], [hang + 0.55, P13_C.followB], [V.t1, P13_C.followC, 'out']]);
  p13_room(t, c, { farDim: 0.2, farLit: 1.5, farR: 4.5, farAt: () => { const P = p13_farP(0); return [P[0] - 0.8, P[1], P[2] + 0.6]; } });
});
VIEW('m_far', (t, V) => {           // wide reveal: far off in the dark the three weights hang small and dim
  const c = S3D.keys(t, [[V.t, P13_C.farA], [V.t1, P13_C.farB]]);
  p13_room(t, c, { farDim: 0.1, farLit: 1.5, farR: 4.5, farAt: () => { const P = p13_farP(1); return [P[0] - 0.6, P[1], P[2] + 0.8]; } });
});
VIEW('m_slack', (t, V) => {         // back at the scale: the string barely tugs the right pan on "pull", the beam stays on cost
  const T = p13_T(), c = S3D.keys(t, [[V.t, P13_C.slackA], [V.t1, P13_C.slackB, 'out']]);
  const a = clamp((t - T.pull) / 0.25), r = clamp((t - T.less) / 0.5), tug = 0.35 * easeOut(a) * (1 - 0.7 * ease(r));
  const tip = P13_TIP + 0.05 * easeOut(a) * (1 - ease(r)) + (r > 0 ? 0.012 * Math.sin(12 * (t - T.less)) * Math.exp(-5 * (t - T.less)) : 0);
  p13_room(t, c, { tug, tip, farDim: 0.35 });
});
VIEW('m_later', (t, V) => {         // front-on: 'later' chalks on the back wall, the arrow falls on "discounts"; pulse on "later"
  const T = p13_T(); let c = S3D.keys(t, [[V.t, P13_C.laterA], [V.t1, P13_C.laterB, 'out']]); c = S3D.pulse(c, t, T.later, 0.04);
  p13_room(t, c, { farDim: 0.4, props: () => S3D.light(ROOM.S, 'G2', { p: [2.2, 2.75, RS.zb + 1.7], c: RGB('#E8E4DA', 2.0), r: 4.2 }) });
});
VIEW('m_far_dim', (t, V) => {       // the far weights, dimmer still: they dim on "weighs far less", the camera pulls back
  const T = p13_T(), c = S3D.keys(t, [[V.t, P13_C.dimA], [V.t1, P13_C.dimB]]);
  p13_room(t, c, { farDim: 0.2 + 0.5 * ease(clamp((t - T.months) / (T.weighs + 0.9 - T.months))), farLit: 1.5, farR: 4.5, farAt: () => { const P = p13_farP(1); return [P[0] - 0.6, P[1], P[2] + 0.8]; } });
});
VIEW('m_day_arrives', (t, V) => {   // the report swings close, full size and bright, lands on "the day", drifts back out; zoom pulse
  const T = p13_T(); let c = S3D.keys(t, [[V.t, P13_C.dayA], [V.t1, P13_C.dayB, 'out']]); c = S3D.pulse(c, t, T.day, 0.06);
  const u = p13_swingU(t);
  p13_room(t, c, { farDim: 0.9 * (1 - u), far: u > 0.01 ? [{ shape: 'report', s: 0.01 }, P13_FAR[1], P13_FAR[2]] : undefined, props: () => p13_swing(t) });
});

SHOT('p13', {
  plan(S) {
    const T = p13_T();
    sfx(T.reward + 0.02, 'metal-tap-pin', 0.12);            // the reward pan's face pulses
    // swoosh cut 10 Dec: sfx(T.body - 0.25, 'short-wind-swoosh', 0.12);          // the glide to the dumbbell
    // swoosh cut 10 Dec: sfx(T.exam - 0.25, 'short-wind-swoosh', 0.12);          // ... and the exam
    // swoosh cut 10 Dec: sfx(S.beat('m_follow_string') + 0.05, 'short-wind-swoosh', 0.18);   // follow the string into the dark
    sfx(T.pull, 'creak-ship-hull', 0.15);                   // the string barely tugs the pan
    sfx(T.laterIn, 'chalk-word', 0.22);                    // 'later' chalked
    sfx(T.disc, 'chalk-line', 0.2);                        // the falling arrow
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.swing0 + 0.1, 'whoosh-air', 0.25);                // the report swings close
    sfx(T.swing0 + 0.1, 'hook-lift', 0.25);  // replacement 10 Dec (owner OK)
    // swoosh cut 10 Dec: sfx(T.back0, 'whoosh-air', 0.12);                       // ... and drifts back
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
