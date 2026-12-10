// p42 (9:02.4-9:22.1): room + a classroom at night (the lab hall set). "Purpose works on the same side of the scale ... not months away."
// The reward pan (p37's tally on it, the reel under it) with an empty hook on a short arm beside it; peg five holds a blank block weight.
// 'purpose' chalks on the back wall on "Purpose". The class: students tapping tablets at night; one writes 'helping others' on an upright
// slate on her table (insert: her hand chalks it on the words); then the others drift off and she keeps going. Back in the room the peg-
// five weight gets 'a reason' on "A reason", flies to the hook beside the reward pan on "adds weight", a green check on "reward side";
// the near weight lit, the far string's weights dim in the dark on "months away". Sketch, 3D (8 Dec 2026). Pattern: scenes/p37.js.

// ---------- 1. word times ----------
let p42_t = null;
function p42_T() {
  if (p42_t) return p42_t;
  const sh = TL.shots.find(s => s.id === 'p42'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, purpose: w('Purpose'), same: w('same side'), scale: w('scale'), studies: w('In studies'), students: w('students'),
    some: w('some'), tied: w('tied'), reason1: w('reason'), beyond: w('beyond'), like: w('like'), helping: w('helping'), others: w('others'),
    those: w('Those'), kept: w('kept'), longer: w('longer'), deliberately: w('deliberately'), boring: w('boring'), task: w('task'),
    areason: w('A reason'), adds: w('adds'), weight: w('weight'), reward: w('reward side'), unlike: w('unlike'), finished: w('finished'),
    result: w('result'), right: w('right now'), now: w('now'), months: w('months'), away: w('away') };
  T.swap = T.areason + 0.06;                                 // h5_reason: p37's page weight on peg five turns into the blank block (a chalk pop)
  T.lift = T.adds - 0.02; T.land = T.weight + 0.08;          // off peg five, onto the hook beside the reward pan
  T.lower = T.land + 0.12; T.inpan = T.reward - 0.04;        // the hook swings it over and lowers it onto the pan floor (p43's spot)
  T.free = T.inpan + 0.22; T.gone = T.free + 0.32;           // the hook lets go, rises, and the arm folds back into the beam's end
  T.write0 = T.helping - 0.05; T.writeDur = Math.max(0.6, T.others + 0.38 - T.write0);   // h5_slate: 'helping others' on its words
  return (p42_t = T);
}
const p42_sm = u => u * u * (3 - 2 * u);

// ---------- 2. room state (the ledger: p37's end; peg five = the reason weight, blank until "A reason") ----------
const P42_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },
  { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: RED }];   // = P37_LEFT
const P42_FAR = [{ shape: 'report' }, { shape: 'dumbbell' }, { shape: 'exam' }];   // = P37_FAR (the report reeled in to u 0.2)
const P42_HANG = ['cup', 'earbud', 'bell', 'tally', 'page'];   // = P37_HANG: peg five keeps p37's page until the swap on "A reason"
const P42_CLOCK = 11 + 63 / 60;                              // p37's clock at its end (11:50 + 3 ticks + 10 pebbles)
const P42_RS = 0.6;                                          // the reason weight's scale (= P43_REASON.s; label size 20)

function p42_tip(t) {                                 // p37 leaves about -0.63; the reason weight lifts the cost side a little
  const T = p42_T(); let tip = -0.63;
  if (t >= T.land) { const u = t - T.land; tip += 0.18 * (1 - Math.exp(-u * 4)) + 0.05 * Math.exp(-u * 3.5) * Math.sin(u * 15); }   // ends ~-0.45 (p43's start)
  return tip;
}
function p42_sway(t) {                                // the hook's sideways sway (m): a hair always, a nudge on "same side", a swing on landing
  const T = p42_T(); let s = 0.006 * Math.sin(t * 1.7);
  if (t >= T.same) s += 0.03 * Math.exp(-(t - T.same) * 2.5) * Math.sin((t - T.same) * 9);
  if (t >= T.land) s += 0.04 * Math.exp(-(t - T.land) * 3) * Math.sin((t - T.land) * 11);
  return s;
}
function p42_spot(t) {                                // p43's spot for 'a reason' on the reward pan floor (P43 loads: x0 - 0.22, z 0.06)
  const R = ROOM.pans(p42_tip(t)).R; return [R.p[0] - 0.22, R.p[1], 0.06];
}
function p42_hook(t) {                                // a short arm off the reward end of the beam, a drop rod and an open hook (beside the pan);
  const T = p42_T(), S = ROOM.S, e = ROOM.pans(p42_tip(t)).R.end;   // it carries the reason weight over the pan, lowers it in, lets go, folds away
  const k = 1 - p42_sm(clamp((t - T.gone) / 0.34)), a = [e[0] + 0.62 * k, e[1], 0], rest = [a[0] + p42_sway(t) * k, a[1] - 0.22 * k, 0];
  const sp = p42_spot(t), tgt = [sp[0], sp[1] + ROOM.weightH('block', P42_RS) + 0.05, sp[2]];
  let hp = rest;
  if (t >= T.lower && t < T.inpan) { const u = p42_sm(clamp((t - T.lower) / (T.inpan - T.lower)));
    hp = [lerp(rest[0], tgt[0], u), lerp(rest[1], tgt[1], u) + 0.14 * Math.sin(Math.PI * u), lerp(rest[2], tgt[2], u)]; }
  else if (t >= T.inpan && t < T.free) hp = tgt;
  else if (t >= T.free) { const u = p42_sm(clamp((t - T.free) / 0.3)); hp = [lerp(tgt[0], rest[0], u), lerp(tgt[1] + 0.02, rest[1], u), lerp(tgt[2], rest[2], u)]; }
  const show = k > 0.02;
  const arm = S3D.pool(S, 'p42 arm', () => rod(null, [0, 0, 0], [0, 1, 0], 0.014, '#6E6C67')), drop = S3D.pool(S, 'p42 drop', () => rod(null, [0, 0, 0], [0, 1, 0], 0.006, '#8A8780'));
  const r = S3D.pool(S, 'p42 hookR', () => S3D.torus(0.035, 0.007, '#A19D95', [0, 0, 0], { arc: Math.PI * 1.4, seg: 16, rot: [0, 0, Math.PI * 0.8] }));
  arm.visible = drop.visible = r.visible = show;
  if (show) { rodAt(arm, e, a); rodAt(drop, a, [hp[0], hp[1] + 0.035, hp[2]]); r.position.set(...hp); }
  return hp;
}
function p42_reason(t, hp, glow) {                    // the reason weight: p37's page on peg five pops into a blank block on "A reason", chalked
  const T = p42_T(); if (t < T.swap) return;          // 'a reason', flies to the hook on "adds", and the hook sets it on the pan floor on "reward"
  const k = clamp((t - T.swap) / 0.2), s = P42_RS * (t < T.swap + 0.2 ? Math.max(0.05, k + 0.22 * Math.sin(Math.PI * k)) : 1), h = ROOM.weightH('block', s);
  const a = [RS.pegX(4), RS.pegY - 0.08 - h, RS.zb + 0.2], b = [hp[0], hp[1] - 0.05 - h, hp[2]];
  let p;
  if (t < T.lift) p = a;
  else if (t >= T.inpan) p = p42_spot(t);
  else if (t >= T.land) p = b;
  else { const u = p42_sm(clamp((t - T.lift) / (T.land - T.lift))); p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 0.45 * Math.sin(Math.PI * u), lerp(a[2], b[2], u)]; }
  ROOM.weight(p, s, { label: 'a reason', size: 20, t0: T.swap + 0.12, dur: 0.24, key: t < T.inpan ? 'p42 reason' : 'p42 reason pan', hook: t < T.inpan,
    glow: t >= T.land ? glow * clamp((t - T.land) / 0.3) : 0 });
  if (t < T.swap + 0.3) {                             // the chalk pop of the swap: a white ring of dust that grows and fades
    const R = S3D.pool(ROOM.S, 'p42 pop', () => S3D.torus(0.12, 0.006, '#E8E4DA', [0, 0, 0], { seg: 24 }));
    const u = clamp((t - T.swap) / 0.3); R.visible = true; R.position.set(a[0], a[1] + h / 2, a[2] + 0.06); R.scale.setScalar(0.6 + 1.2 * u);
    if (R.material) { R.material.transparent = true; R.material.opacity = 1 - u; }
  } else { const R = S3D.pool(ROOM.S, 'p42 pop', () => S3D.torus(0.12, 0.006, '#E8E4DA', [0, 0, 0], { seg: 24 })); R.visible = false; }
}
function p42_strAt(u) {                               // = p37_strAt: a point on the string at u (0..1)
  const pts = ROOM.at.stringPts, f = clamp(u) * 48, i = Math.min(47, Math.floor(f)), k = f - i, a = pts[i], b = pts[i + 1];
  return [a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k];
}
function p42_far(t) {                                 // = p37_far at its end: the report near the scale, dumbbell and exam far out in the dark
  P42_FAR.forEach((w, i) => {
    const u = i === 0 ? 0.2 : 0.58 + i * 0.12, q = i === 0 ? p42_strAt(u) : (p => [p.x, p.y, p.z])(ROOM.at.stringPts[Math.round(u * 48)]);
    const s = 1.25, h = ROOM.weightH(w.shape, s), hang = clamp(0.22 + (i % 2) * 0.12, 0.08, q[1] - h - 0.12);
    const top = [q[0] + Math.sin(t * 0.8 + i) * 0.008, q[1] - hang, q[2]];
    ROOM.weight([top[0], top[1] - h, top[2]], s, { ...w, hook: false, shadow: false, key: 'p42far' + i + w.shape });
    rodAt(S3D.pool(ROOM.S, 'p42farline' + i, () => rod(null, [0, 0, 0], [0, 1, 0], 0.007, '#8A8780')), q, top);
  });
}
function p42_reel(t) {                                // = p37_reel: p36's reel under the reward pan, stopped
  const S = ROOM.S, A = ROOM.pans(p42_tip(t)).R.bottom;
  const g = S3D.pool(S, 'p42 reel', () => { const g = S3D.group([0, 0, 0]), P = { parent: g, idg: 'p42reel' }, col = '#BDB9B0';
    S3D.cyl(0.05, 0.05, 0.17, '#8E8B85', [0, 0, 0], { ...P, rot: [Math.PI / 2, 0, 0], seg: 20 });
    S3D.cyl(0.13, 0.13, 0.014, col, [0, 0, 0.085], { ...P, rot: [Math.PI / 2, 0, 0], seg: 28, idg: 'p42flF' });
    S3D.cyl(0.13, 0.13, 0.014, col, [0, 0, -0.085], { ...P, rot: [Math.PI / 2, 0, 0], seg: 28, idg: 'p42flB' });
    const sp = S3D.group([0, 0, 0.094], { parent: g });
    for (let k = 0; k < 3; k++) S3D.box(0.2, 0.018, 0.006, '#4A4B50', [0, 0, 0], { parent: sp, rot: [0, 0, k * Math.PI / 3], idg: 'p42sp' });
    S3D.box(0.016, 0.16, 0.016, '#6E6C67', [0, 0.1, 0], { parent: g, idg: 'p42br' });
    sp.rotation.z = -11.5; return g; });
  g.position.set(A[0], A[1] - 0.06, A[2]);
}
function p42_pebbles(t) {                             // p37's ten pebbles, at rest on top of the cost pan's stack
  const L = ROOM.pans(p42_tip(t)).L, top = L.p[1] + P42_LEFT.reduce((a, w) => a + ROOM.weightH(w.shape || 'block', w.s), 0);
  const OX = [0, -0.06, 0.06, -0.03, 0.035, -0.075, 0.075, 0.0, -0.045, 0.05], OZ = [0, 0.04, -0.03, -0.05, 0.05, 0, 0.01, 0.06, -0.02, -0.06];
  for (let k = 0; k < 10; k++) ROOM.weight([L.p[0] + OX[k], top + (k >= 6 ? 0.05 : 0), L.p[2] + OZ[k]], 0.22, { shape: 'pebble', hook: false, key: 'p42 pebble ' + k });
}
function p42_tally(t) {                               // p37's tally on the reward pan (centred, glow, green check), nudged back right on the lowering (= P43_TALLY's spot)
  const T = p42_T(), P = ROOM.pans(p42_tip(t)).R.p, u = p42_sm(clamp((t - (T.lower - 0.05)) / 0.4));
  const pos = [P[0] + 0.36 * u, P[1], lerp(P[2], -0.2, u)];
  ROOM.weight(pos, 0.48, { shape: 'tally', hook: false, key: 'p42 tally', glow: 0.4 * (1 - u), mark: u < 0.6 ? '✓' : undefined, markCol: GREEN });
}
function p42_wall(t) {                                // 'purpose' on the back wall (right, over the rack) on "Purpose"
  const T = p42_T();
  surfText(ROOM.S, 'wallR', 'purpose', 0.5, 0.4, 0.16, { t0: T.purpose, dur: 0.45, name: 'p42 purpose' });
}
function p42_room(t, cam, o = {}) {
  const T = p42_T(), off = t >= T.lift;
  PLACES.room(t, { cam, window: 1, dial: false, tip: p42_tip(t), left: P42_LEFT, right: [], tug: 0.45, far: [],
    leftGlow: 0, rightGlow: 0.35 + (t >= T.reward ? 0.15 * clamp((t - T.reward) / 0.4) : 0), clock: P42_CLOCK,
    rack: { used: off ? 5 : 4, hang: t < T.swap ? P42_HANG : [...P42_HANG.slice(0, 4), null] },
    props: () => {
      p42_far(t); p42_reel(t); p42_pebbles(t); p42_tally(t); p42_reason(t, p42_hook(t), o.glow ?? 0.45);
      S3D.light(ROOM.S, 'G', { p: [2.6, 2.0, 1.4], c: RGB('#E8E4DA', o.nearLit ?? 0.55), r: 3.6 });   // a modest local light on the reward side
      if (o.farLit) S3D.light(ROOM.S, 'G2', { p: [5.4, 1.7, 0.7], c: RGB('#E8E4DA', o.farLit), r: 3.4 });
      if (o.rackLit && t < T.land) S3D.light(ROOM.S, 'L3', { p: [RS.pegX(4) - 0.1, RS.pegY - 0.3, RS.zb + 0.7], c: [1.4, 1.37, 1.3], r: 1.3 });   // a small local light on peg five: the new block and its label read
      if (o.rackLit) S3D.light(ROOM.S, 'L2', { p: [3.2, 2.3, RS.zb + 1.0], c: [1.15, 1.13, 1.1], r: 3.0 });   // the rack's own modest light (as p23 / p37)
    },
    back: () => { if (o.wall) p42_wall(t); } });
}

// ---------- 3. the classroom at night (the lab hall: rows of tables, strips low) ----------
// LAB.at.seat(row, i): row 0 near; i 0..5 = x -2.4 .. 2.4. The writer sits at row 0 seat 4; her slate stands on the table to her left.
// DRAW pass (12th chat): the kids sit 0.28 m nearer their table and their tablets lie at its back edge, so typing hands show on the
// tablets; the drift-offs sit where the boring glide passes them, in word order left to right (kept, longer, deliberately in row 0
// seats 0-2; on boring the temple kid sinks; task = the cap kid beside the writer); row 0 seat 3 stays empty (the slate).
const P42_KIDS = [
  { row: 0, i: 4, hair: 'bun', top: '#3E3F45', act: 'writer' },
  { row: 0, i: 0, hair: 'crop', act: 'chin', w: 'kept' },
  { row: 0, i: 1, hair: 'side', top: '#45464C', act: 'temple', w: 'longer' },
  { row: 0, i: 2, hair: 'side', top: '#34353A', act: 'phone', w: 'deliberately' },
  { row: 1, i: 1, hair: 'crop', top: '#404147', act: 'still' },
  { row: 0, i: 5, hair: 'cap', act: 'deep', w: 'task' },
];
const P42_DZ = 0.28;                                          // the kids sit this much nearer the table than LAB.at.seat
const P42_SLATE = { x: 0.82, z: 0.95, w: 0.46, h: 0.32, tilt: -0.2 };   // on row 0's right table, left of the writer (x 1.6), leaning back on a strut
const P42_CHALK = [1.3, 0.772, 0.7];                          // her chalk stick on the table, right of the slate (she takes it on "tied")
function p42_slateAt(ly, lz) {                                // slate-local (up the slate, out of its face) -> world
  const q = P42_SLATE, c = Math.cos(q.tilt), s = Math.sin(q.tilt);
  return [q.x, 0.775 + ly * c - lz * s, q.z + ly * s + lz * c];
}
const P42_SN = [0, -Math.sin(P42_SLATE.tilt), Math.cos(P42_SLATE.tilt)];   // the slate's face normal (tilted up)
const P42_SC = p42_slateAt(0.03 + P42_SLATE.h / 2, 0.024);                  // the slate's face centre
function p42_labProps(t) {
  S3D.pool(LAB.S, 'p42 tablets', () => { const g = S3D.group([0, 0, 0]);
    P42_KIDS.forEach((k, n) => { const x = LAB.at.seat(k.row, k.i).p[0], z = LAB_ROWS[k.row] - 0.3;
      S3D.box(0.27, 0.012, 0.19, '#141518', [x, 0.766, z], { parent: g, idg: 'p42tab' + n });
      S3D.plane(0.23, 0.155, '#5C666B', [x, 0.773, z], { rot: [-Math.PI / 2, 0, 0], emit: true, noInk: true, parent: g }); });
    return g; });
  S3D.pool(LAB.S, 'p42 slate', S => { const q = P42_SLATE, g = S3D.group([q.x, 0.775, q.z]); g.rotation.x = q.tilt;   // a school slate: light wood frame,
    const yc = 0.03 + q.h / 2;                                                                                       // dark slate face, a chalk ledge
    S3D.box(q.w, q.h, 0.03, '#8E7D60', [0, yc, 0], { parent: g, idg: 'p42sfr' });
    S3D.box(q.w - 0.07, q.h - 0.07, 0.02, '#26292A', [0, yc, 0.01], { parent: g, idg: 'p42sl' });
    S3D.box(q.w + 0.02, 0.02, 0.06, '#7A6A50', [0, 0.02, 0.035], { parent: g, idg: 'p42ledge' });                   // the chalk ledge along the bottom
    S3D.box(0.05, 0.012, 0.012, '#E8E4DA', [-0.12, 0.036, 0.045], { parent: g, idg: 'p42ledgeCh' });                // a chalk end on the ledge
    S3D.box(0.03, q.h * 0.95, 0.02, '#6E604A', [0, q.h * 0.42, -0.12], { parent: g, rot: [-0.55, 0, 0], idg: 'p42strut' });   // the strut behind
    S3D.contactShadow(q.x, 0.761, q.z - 0.03, q.w + 0.1, 0.24, 0.5, { parent: S3D.group([0, 0, 0]) });
    S3D.surface(S, 'p42slate', { c: P42_SC, n: P42_SN, w: q.w - 0.1, h: q.h - 0.1 }); return g; });
  const ch = S3D.pool(LAB.S, 'p42 chalk', () => S3D.box(0.07, 0.014, 0.014, '#E8E4DA', P42_CHALK, { rot: [0, 0.5, 0], idg: 'p42chalk' }));
  ch.visible = t < p42_T().tied + 0.28;
}
function p42_kids(t, o = {}) {
  const T = p42_T();
  P42_KIDS.forEach((k, n) => {
    if (o.writer === false && (k.act === 'writer' || k.row > 0)) return;   // the slate insert: no writer, no row-1 head peeking over the slate
    const a = LAB.at.seat(k.row, k.i), at = [a.p[0], a.p[1] + 0.08, a.p[2] + P42_DZ];   // +0.08: the typing hands clear the table top (lab tables 0.76)
    const base = { t, hair: k.hair, top: k.top, lap: false, blend: 0.4, tap: 4 + n, light: a.p[0] < 0 ? 1 : -1 };
    let p;
    if (k.act === 'writer') { const hold = t >= T.tied + 0.28 && t < T.those - 0.3;   // she takes the chalk off the table and holds it up toward her slate
      p = { ...base, flip: true, pose: [[T.t0 - 5, 'typing'], [T.tied, 'sitReach'], [T.those - 0.3, 'typing']], hand: hold ? 'pinch' : undefined,
        prop: hold ? { R: 'chalk' } : undefined, look: t >= T.tied && t < T.those - 0.3 ? 0.5 : 0,
        lookY: t < T.those - 0.3 ? 0.35 : 0.75, brow: 0.3, lid: 0.6, lean: t >= T.those ? 0.05 : 0 }; }
    else {
      if (k.act === 'still') { S3D.person('p42k' + n, OTHER, at, { ...base, pose: 'typing', lookY: 0.75, lid: 0.6 }); return; }   // row 1: keeps typing (background)
      const ti = T[k.w], u = p42_sm(clamp((t - ti) / 0.4)), on = t >= ti, P = { ...base, brow: on ? 0.3 : 'flat', lid: on ? 0.72 : 0.55, lookY: 0.75 };
      if (k.act === 'chin') p = { ...P, pose: [[T.t0 - 5, 'typing'], [ti, 'sitChin']], look: -0.8 * u, lookY: 0.75 - 0.75 * u };       // chin on hand, eyes off to the side
      else if (k.act === 'temple') p = { ...P, pose: [[T.t0 - 5, 'typing'], [ti, 'sitTemple'], [T.boring, 'slumpDeep']], lap: t >= T.boring, lean: -0.06 * u };   // hand to the temple, then sinks on "boring"
      else if (k.act === 'phone') p = { ...P, pose: 'typing', tap: on ? 0 : 4 + n, prop: on ? { R: 'phone' } : undefined, lookY: 0.75 + 0.25 * u, lid: on ? 0.8 : 0.55 };   // phone out on the desk
      else if (k.act === 'deep') p = { ...P, pose: [[T.t0 - 5, 'typing'], [ti, 'slumpDeep']], lap: on, lean: 0.14 * u };   // sinks and tips sideways
      else p = { ...P, pose: [[T.t0 - 5, 'typing'], [ti, 'slumpDeep']], lap: on };
    }
    S3D.person('p42k' + n, OTHER, at, p);
  });
}
function p42_hand(t, b, v0) {                          // h5_slate: her right hand in from the bottom right, chalks the line left to right
  const T = p42_T(), sf = S3D.surf(LAB.S, 'p42slate'); if (!sf || !b) return;   // a writer's pinch: a white chalk stick slanted into the slate like a pen
  const y = (b.y0 + b.y1) / 2 + (b.y1 - b.y0) * 0.12, p = clamp((t - T.write0) / T.writeDur);
  let tip;
  if (t < T.write0) { const u = easeOut(clamp((t - v0 - 0.25) / 0.6)); tip = [b.x0 + (1 - u) * 820 + Math.sin(t * 3) * 6 * u, y + (1 - u) * 620 + Math.cos(t * 2.6) * 5 * u]; }
  else if (p < 1) tip = [lerp(b.x0, b.x1, p), y + Math.sin(p * 40) * 4];
  else { const u = p42_sm(clamp((t - T.write0 - T.writeDur) / 0.6)); tip = [b.x1 + 90 * u, y + 260 * u + Math.sin(t * 2.2) * 3]; }
  // DRAW pass: the back of her hand, fingers curled round a chalk stick that comes out past the thumb and slants left onto the line
  // (no finger stretched out: the old pinch read as a raised finger with a stub).
  const U = sf.size(0.08), a = -1.78, ts = -1, d = -2.8, ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(d), snd = Math.sin(d);
  const g = [tip[0] - 0.95 * U * cd, tip[1] - 0.95 * U * snd];   // the chalk runs through the fist: its writing end sits on the line
  const chalk = (x, y) => { X.save(); X.translate(x, y); X.rotate(d); X.lineJoin = 'round';
    X.fillStyle = '#F2F0EA'; X.strokeStyle = CN.stone; X.lineWidth = Math.max(1.6, U * 0.06);
    X.beginPath(); X.rect(-0.62 * U, -0.12 * U, 1.57 * U, 0.24 * U); X.fill(); X.stroke();
    X.fillStyle = '#FFFFFF'; X.fillRect(0.8 * U, -0.1 * U, 0.13 * U, 0.2 * U); X.restore(); };
  HAND({ x: g[0] - 0.96 * U * ca, y: g[1] - 0.96 * U * sa, ang: a, size: U, thumb: ts, shape: 'grip', prop: { kind: 'p42chalk', draw: chalk },
    sleeve: '#3E3F45', sleeveFit: true, sleeveLen: 5, t });
}
function p42_lab(t, cam, o = {}) {
  const T = p42_T();
  PLACES.lab(t, { area: 'hall', cam, strips: 0.6, boxes: !o.clear,   // o.clear: no grey file boxes on the tables (12th chat: the classroom views)
    props: () => { p42_labProps(t); if (o.slateLit) S3D.light(LAB.S, 'G2', { p: [P42_SLATE.x + 0.1, 1.45, P42_SLATE.z + 1.0], c: RGB('#E8E4DA', o.slateLit), r: 2.2 }); },
    cast: () => p42_kids(t, o),
    front: () => {
      if (!o.blank) { let box = null;
        surfText(LAB.S, 'p42slate', 'helping others', 0.5, 0.5, 0.047, { mid: true, name: 'p42 slate', t0: o.write ? T.write0 : undefined, dur: T.writeDur, after: b => { box = b; },
          check: o.glidePast ? false : undefined });   // h5_boring glides past the slate (it enters from the right edge)
        if (o.hand) p42_hand(t, box, o.v0); }
    } });
}

// ---------- 4. cameras (never looking down more than ~15 deg) ----------
const P42_C = {
  hookA: cam3([0.8, 1.8, 3.2], [1.8, 1.75, -0.5], 40, { range: 2.6 }),        // medium: the reward pan, the empty hook beside it, the rack beyond
  hookB: cam3([1.8, 1.8, 2.55], [2.95, 1.55, -1.4], 40, { range: 2.8 }),        // glide right: the hook, then peg five on the back wall
  classA: cam3([0.35, 1.6, 5.4], [0.1, 1.0, -3.4], 40, { range: 4, haze: 0.15 }),   // wide, eye level: the class at night
  classB: cam3([0.55, 1.5, 4.3], [0.5, 1.0, -2.6], 40, { range: 3.5, haze: 0.15 }),
  classW: cam3([1.05, 1.3, 2.55], [1.25, 0.98, 0.6], 36, { range: 2.0, haze: 0.15 }),   // closer: the writer, her chalk and the slate
  slateA: cam3(P42_SC.map((v, i) => v + P42_SN[i] * 0.86), P42_SC, 32, { range: 0.45 }),     // close, square to the slate's tilted face
  slateB: cam3(P42_SC.map((v, i) => v + P42_SN[i] * 0.75 + (i === 0 ? 0.05 : 0)), P42_SC.map((v, i) => v + (i === 0 ? 0.03 : 0)), 32, { range: 0.45 }),
  boringA: cam3([-2.55, 1.4, 3.1], [-2.05, 1.0, -0.2], 40, { range: 2.6 }),     // medium: glide left to right along row 0 (the drift-offs in word order)
  boringM: cam3([-1.25, 1.4, 3.1], [-0.8, 1.0, -0.2], 40, { range: 2.6 }),
  boringB: cam3([1.25, 1.38, 3.2], [1.45, 1.0, -0.2], 38, { range: 2.4 }),       // ... ending on the writer, still going
  rsnA: cam3([3.6, 1.62, 0.45], [4.0, 1.3, -2.2], 36, { range: 1.6 }),          // close-ish on peg five (the label chalks on)
  rsnB: null,                                                                    // (built in h5_reason from the pan: the hook and the pan floor)
  nfA: cam3([0.6, 1.8, 3.8], [1.9, 1.6, -0.5], 42, { range: 3.0 }),           // wide: the near weight lit, the string going off right
  nfFar: cam3([5.2, 1.4, 1.9], [7.7, 0.95, -0.8], 34, { range: 4.0, haze: 0.12 }),   // along the string: the far weights in the dark
  nfNear: null,                                                                  // (built in h5_near_far: close on the reason weight in the pan, right here)
  nfEnd: cam3([0.55, 1.82, 3.5], [2.1, 1.55, -0.5], 42, { range: 2.4 }),          // pull back: near weight lit, far weights dark
};

// ---------- 5. views ----------
VIEW('h5_hook', (t, V) => {          // medium: the reward pan, an empty hook beside it; glide right to peg five; 'purpose' chalks on the back wall
  const T = p42_T(); let c = S3D.keys(t, [[V.t, P42_C.hookA], [T.same - 0.1, S3D.push(P42_C.hookA, 1, 0.03)], [V.t1, P42_C.hookB]]);
  c = S3D.pulse(c, t, T.same, 0.03);
  p42_room(t, c, { rackLit: true, wall: true });
});
VIEW('h5_class', (t, V) => {         // wide, eye level: the class at night, students tapping tablets; the writer reaches for her slate on "tied"
  const T = p42_T();   // the wide on "students", then a push in on the writer and her slate on "tied" (she takes the chalk)
  let c = S3D.keys(t, [[V.t, P42_C.classA], [T.tied - 0.15, P42_C.classB], [V.t1, P42_C.classW, 'out']]); c = S3D.pulse(c, t, T.students, 0.03);
  p42_lab(t, c, { blank: true, clear: true });
});
VIEW('h5_slate', (t, V) => {         // close, front-on: her hand comes in with chalk; 'helping others' writes on the words
  const T = p42_T(); let c = S3D.keys(t, [[V.t, P42_C.slateA], [V.t1, P42_C.slateB]]); c = S3D.pulse(c, t, T.others, 0.03);
  p42_lab(t, c, { writer: false, write: true, hand: true, v0: V.t, slateLit: 0.45 });
});
VIEW('h5_boring', (t, V) => {        // medium glide: they tap; one by one the others drift off on the words; the writer keeps going
  const T = p42_T();   // a slow glide past seats 0-2 (kept, longer, deliberately, boring), then a whip right to the writer and the cap kid on "task"
  let c = S3D.keys(t, [[V.t, P42_C.boringA], [T.boring + 0.12, P42_C.boringM], [T.task + 0.02, P42_C.boringB, 'out'], [V.t1, S3D.push(P42_C.boringB, 1, 0.03)]]);
  c = S3D.pulse(c, t, T.task + 0.02, 0.03);
  p42_lab(t, c, { slateLit: 0.3, glidePast: true, clear: true });
});
VIEW('h5_reason', (t, V) => {        // peg five: 'a reason' chalks on; it flies to the hook beside the reward pan (crane down with it); green check
  const T = p42_T(), R = ROOM.pans(-0.45).R, at = [R.p[0] + 0.22, R.p[1] + 0.02, 0];   // the hook beside the pan, the pan floor and its 'reward ✓' plate in one frame
  P42_C.rsnB = P42_C.rsnB || cam3([at[0] - 0.3, at[1] + 0.3, 2.3], at, 38, { range: 1.4 });
  let c = S3D.keys(t, [[V.t, P42_C.rsnA], [T.lift, S3D.push(P42_C.rsnA, 1, 0.04)], [T.land, P42_C.rsnB, 'out'], [V.t1, S3D.push(P42_C.rsnB, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.land, 0.05); c = S3D.pulse(c, t, T.reward, 0.03);
  p42_room(t, c, { rackLit: true });
});
VIEW('h5_near_far', (t, V) => {      // wide: the near weight lit; glide out along the string on "finished result"; whip back on "right now"; far dims
  const T = p42_T(), sp = p42_spot(T.t1), at = [sp[0] + 0.12, sp[1] - 0.04, sp[2]];   // the weight and the pan's 'reward ✓' plate
  P42_C.nfNear = P42_C.nfNear || cam3([at[0] - 0.3, at[1] + 0.25, at[2] + 1.75], at, 36, { range: 1.2 });
  let c = S3D.keys(t, [[V.t, P42_C.nfA], [T.finished - 0.05, S3D.push(P42_C.nfA, 1, 0.03)], [T.result + 0.35, P42_C.nfFar, 'out'],
    [T.right - 0.2, S3D.push(P42_C.nfFar, 1, 0.04)], [T.right + 0.12, P42_C.nfNear, 'out'], [T.months - 0.1, S3D.push(P42_C.nfNear, 1, 0.03)], [V.t1, P42_C.nfEnd]]);
  c = S3D.pulse(c, t, T.now, 0.04);
  const far = (0.42 + 0.5 * clamp((t - (T.finished - 0.1)) / 0.3) * (1 - clamp((t - (T.right - 0.1)) / 0.3))) * (1 - p42_sm(clamp((t - T.months) / 0.7)));   // brighter while the camera looks at them
  p42_room(t, c, { nearLit: 0.6, glow: 0.45, farLit: far, wall: t < T.finished || t > T.months + 0.6 });   // 'purpose' only in the wide framings
});

SHOT('p42', {
  plan(S) {
    const T = p42_T();
    sfx(T.purpose, 'chalk-word', 0.14);                     // 'purpose' on the back wall
    sfx(T.write0, 'chalk-phrase', 0.18);                      // 'helping others' on the slate
    sfx(T.areason + 0.05, 'chalk-phrase', 0.16);              // 'a reason' on the weight
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.lift, 'quick-swoosh-accent', 0.18);                // off peg five
    sfx(T.lift, 'hook-lift', 0.18);  // replacement 10 Dec (owner OK)
    sfx(T.land, 'metal-tap-pin', 0.22);                      // onto the hook
    sfx(T.reward, 'chalk-tick', 0.16);                      // the green check
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.right - 0.05, 'whoosh-fast', 0.12);                // the whip back to the near weight
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
