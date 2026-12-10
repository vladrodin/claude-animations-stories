// p25 (Hard Things, 3D sketch, 8 Dec 2026): "Most people celebrate only at the end ... the work can feel like pure cost."
// home (kitchen: the wrapped bottle on the fridge, its 'done' tag; desk: the calendar, the hero's strain) + room (the far bottle, pure cost).
// Structure as the 3D pilot p14.js: word times from the engine, one world function per place, chalk arriving on its words.

// ---------- 1. word times ----------
let p25_t = null;
function p25_T() {
  if (p25_t) return p25_t;
  const sh = TL.shots.find(s => s.id === 'p25'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, celebrate: w('celebrate'), end: w('end'), when: w('when the thing'), done1: w('done'), done2: w('done', 2),
    but: w('But the end'), end2: w('end', 2), might: w('might'), weeks: w('weeks'), away: w('away'),
    brain: w('brain'), celebration: w('celebration'), late: w('late'), change: w('change how'), tonight: w("tonight's"), strain: w('strain'),
    until: w('Until'), arrives: w('arrives'), work: w('work'), pure: w('pure'), cost: w('cost') };
  return (p25_t = T);
}

// ---------- 2. home: the kitchen (p24's door chalk kept exactly; the wrapped bottle + tag on the fridge top) ----------
const P25_BOT = [-3.75, 1.9, -2.4];            // HOME bottle 'fridge' spot (on the fridge top)
const P25_TAG = { c: [-3.72, 2.05, -2.3], w: 0.11, h: 0.075, hole: [-0.03, 0.028], tilt: -0.1 };   // a dark slate tag square to +z, hung tilted from a punched hole
function p25_tp(dx, dy, dz = 0) {              // a point on the tag (offsets from its centre, unrotated) -> world, the tag turned about its hole
  const T = P25_TAG, [hx, hy] = T.hole, u = dx - hx, v = dy - hy, cs = Math.cos(T.tilt), sn = Math.sin(T.tilt);
  return [T.c[0] + hx + u * cs - v * sn, T.c[1] + hy + u * sn + v * cs, T.c[2] + dz];
}
function p25_wrap(t) {                         // crinkled paper wrap (folds, a paper crown at the top), ribbon + bow at the neck, the tag tied on a string
  const g = S3D.pool(HOME.S, 'p25-wrap', () => {
    const g = S3D.group(P25_BOT), L = p => [p[0] - P25_BOT[0], p[1] - P25_BOT[1], p[2] - P25_BOT[2]], PAPER = '#8C8880', RIB = '#B3AEA4';
    S3D.lathe([[0.001, 0], [0.058, 0], [0.064, 0.03], [0.058, 0.19], [0.028, 0.245], [0.024, 0.26], [0.045, 0.31], [0.03, 0.325], [0.001, 0.32]],
      PAPER, [0, 0, 0], { parent: g, idg: 'p25wrap' });
    [-1.35, -0.8, -0.3, 0.25, 0.75, 1.3].forEach((a, i) =>   // folds down the body: thin ridges, each its own inked crease
      S3D.box(0.006, 0.15 - (i % 2) * 0.03, 0.012, PAPER, [0.058 * Math.sin(a), 0.105 + (i % 2) * 0.01, 0.058 * Math.cos(a)], { parent: g, rot: [0, a, 0], idg: 'p25fold' + i }));
    for (let i = 0; i < 7; i++) { const a = i * 2 * Math.PI / 7 + 0.2;   // the crinkled paper crown above the bow
      S3D.box(0.028, 0.045, 0.002, PAPER, [0.034 * Math.sin(a), 0.335, 0.034 * Math.cos(a)], { parent: g, rot: [0, a, i % 2 ? 0.3 : -0.3], idg: 'p25crown' + i }); }
    S3D.torus(0.03, 0.006, RIB, [0, 0.25, 0], { parent: g, rot: [Math.PI / 2, 0, 0], idg: 'p25ribbon' });
    [-1, 1].forEach(s => {                       // the bow: two loops, two tails
      S3D.sphere(0.02, RIB, [s * 0.025, 0.256, 0.036], { parent: g, rot: [0, 0, s * 0.35], scale: [1.3, 0.62, 0.45], idg: 'p25bow' + s });   // a solid bow lobe
      S3D.box(0.009, 0.04, 0.002, RIB, [s * 0.012, 0.226, 0.038], { parent: g, rot: [0, 0, s * 0.35], idg: 'p25tail' }); });
    S3D.sphere(0.008, RIB, [0, 0.252, 0.04], { parent: g, idg: 'p25knot' });
    const T = P25_TAG, tz = T.c[2] - P25_BOT[2], hole = p25_tp(T.hole[0], T.hole[1], 0.001);
    S3D.tube([[0, 0.248, 0.047], [0.002, 0.222, 0.062], [0.0, 0.2, 0.086], L(hole), L([hole[0] - 0.006, hole[1] + 0.007, hole[2] + 0.003])], 0.0022, '#D6D0C2',
      { parent: g, idg: 'p25string' });           // the string: from the knot down through the tag's hole, a small loop
    const ctr = L(p25_tp(0, 0));
    S3D.box(T.w + 0.006, T.h + 0.006, 0.002, '#A39E94', [ctr[0], ctr[1], tz - 0.004], { parent: g, rot: [0, 0, T.tilt], idg: 'p25tagedge' });
    S3D.box(T.w, T.h, 0.003, '#3A3B40', [ctr[0], ctr[1], tz - 0.002], { parent: g, rot: [0, 0, T.tilt], idg: 'p25tag' });
    S3D.torus(0.004, 0.0012, '#A39E94', L(hole), { parent: g, idg: 'p25hole' });
    return g; });
  g.rotation.z = 0.01 * Math.sin(t * 1.3);    // the tag barely sways
}
function p25_tagChalk(t, o = {}) {             // 'done' on the tag, then underlined twice (green: the reward at the end)
  const T = p25_T(), hw = P25_TAG.w / 2 - 0.006, hh = P25_TAG.h / 2 - 0.005;
  const sf = S3D.quadSurf([p25_tp(-hw, hh, 0.001), p25_tp(hw, hh, 0.001), p25_tp(hw, -hh, 0.001), p25_tp(-hw, -hh, 0.001)], [0, 0, 1], 'p25 tag');
  if (!sf) return;
  const H = sf.y1 - sf.y0, cx = (sf.x0 + sf.x1) / 2, size = H * 0.36;
  const b = chalkText(sf, 'done', cx, sf.y0 + H * 0.5, size, { align: 'center', t0: T.end - 0.05, dur: 0.4, name: 'p25 done' });
  if (!b || o.under === false) return;
  const W = (b.x1 - b.x0) * 1.08;
  chalkMark('underline', cx, sf.y0 + H * 0.64, size * 0.3, GREEN, { w: W, lw: Math.max(5, size * 0.06), t0: T.done1 + 0.02, dur: 0.22, surface: sf, name: 'p25 u1' });
  chalkMark('underline', cx, sf.y0 + H * 0.78, size * 0.3, GREEN, { w: W * 0.92, lw: Math.max(5, size * 0.06), t0: T.done2 + 0.02, dur: 0.22, surface: sf, name: 'p25 u2' });
}
function p25_door(t, chk) {                    // p24's door chalk, same text / spot / size as p24_door (written), check off while the crane slides it out
  const T = p24_T(), ck = chk ? {} : { check: false };
  HOME.tally('fridge', 0.5, 0.25, 0.16, 1, CN.chalkW, { t0: T.one, per: 0.22, name: 'p24 tally', ...ck });
  HOME.text('fridge', 'reward the effort,', 0.5, 0.45, 0.084, { t0: T.reward - 0.04, dur: Math.max(0.5, T.not - T.reward - 0.08), key: 'effort', under: true, name: 'p24 line1', ...ck });
  HOME.text('fridge', 'not just the result', 0.5, 0.62, 0.084, { t0: T.not - 0.02, dur: Math.max(0.6, T.result + 0.45 - T.not), name: 'p24 line2', ...ck });
}
function p25_kitchen(t, cam, o = {}) {
  PLACES.home(t, { area: 'kitchen', cam, light: 0.55, dishes: 0, tap: 'off', bottle: 'fridge',
    behind: () => { S3D.light(HOME.S, 'L3', { p: P24_POOL, c: RGB('#F2E4CC', 1.15 * buzz(t, 7)), r: 2.6 }); p25_wrap(t); },
    front: () => { p25_door(t, o.doorCheck !== false); p25_tagChalk(t); } });
}

// ---------- 3. home: the desk (calendar with its kept chalk; a ring hops a week at a time to a far date; the hero's strain) ----------
const P25_HOPS = [[5, 3], [5, 4], [6, 4]];      // one week down, another, then the far corner: "weeks away"
function p25_ring(sf, col, row, t0, k, a) {     // the same ring size as calChalk's Friday ring
  const [rx, ry] = sf.at((col + 0.5) / 7, (row + 0.5) / 5);
  X.save(); X.globalAlpha = a;
  chalkMark('ring', rx, ry, sf.size(0.15), CN.chalk, { lw: 3, w: sf.size(0.78 / 7 * 1.02) * k, h: sf.size(0.79 / 5 * 0.98) * k, t0, dur: 0.18, surface: sf, check: false });
  X.restore();
}
function p25_calendar(t, o = {}) {
  const T = p25_T(), hops = [T.end2 - 0.02, T.might - 0.02, T.weeks - 0.02], land = T.away;
  HOME.calChalk(t, { weak: true, ...(o.noReport ? { report: false } : {}), more: sf => {
    const a = faceA(sf); if (a <= 0) return;
    hops.forEach((h0, i) => { if (t < h0) return;
      const next = i < hops.length - 1 ? hops[i + 1] : 1e9, out = clamp((t - next) / 0.1), k = 1 - easeOut(out);
      if (k > 0.55) p25_ring(sf, P25_HOPS[i][0], P25_HOPS[i][1], h0, i === hops.length - 1 ? 1 + 0.25 * Math.exp(-6 * Math.max(0, t - land)) * (t > land ? 1 : 0) : k, a); });
    if (t > land) p25_ring(sf, P25_HOPS[2][0], P25_HOPS[2][1], land, 0.86, a);   // a second loop on "away": the far date, ringed twice
  } });
}
function p25_hero(t) {
  const T = p25_T(), tense = t > T.strain - 0.08;
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose: 'typing', tap: tense ? 2 : 5, look: 0, lookY: 0.25, brow: tense ? 'frown' : 0.45,
    teeth: tense, lid: tense ? 0.38 : 0.5, mouth: -0.2 });
}
function p25_desk(t, cam, o = {}) {
  PLACES.home(t, { area: 'desk', cam, lamp: 0.75, behind: () => { if (o.hero) p25_hero(t); }, back: () => p25_calendar(t, o) });
}

// ---------- 4. room: only the cost pan loaded ('strain' back on it, red ✗), the reward pan bare; a tiny bottle far down the string ----------
const P25_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.55, size: 36, hook: false },
  { label: 'fail', s: 0.52, size: 44, hook: false }, { label: 'strain', s: 0.52, size: 40, mark: '✗', markCol: RED }];
function p25_tip(t) {                          // held down on cost; on "pure" it sinks the last bit, a small settle
  const T = p25_T(), u = clamp((t - T.pure + 0.02) / 0.3);
  return -0.86 - 0.14 * easeOut(u) + (t > T.pure + 0.3 ? 0.025 * Math.exp(-5 * (t - T.pure - 0.3)) * Math.sin(14 * (t - T.pure - 0.3)) : 0);
}
function p25_room(t, cam, o = {}) {
  PLACES.room(t, { cam, window: 1, dial: false, tip: p25_tip(t), left: P25_LEFT, right: [], leftGlow: o.leftGlow || 0,
    rack: { used: 0, hang: ['cup', null, null, null, null] }, far: [{ shape: 'bottle', s: 0.55 }], farDim: o.farDim == null ? 0.2 : o.farDim,
    props: () => { if (o.farLit) { const q = (ROOM.at.stringPts || [])[34]; if (q) S3D.light(ROOM.S, 'G2', { p: [q.x, q.y + 0.25, q.z + 1.6], c: RGB('#E8E4DA', o.farLit), r: 5 }); } } });
}

// ---------- 5. cameras (metres; never looking down more than 35 deg) ----------
const P25_C = {
  door: S3D.push(P24_C.holdC, 1, 0.05),                                              // = p24's last frame (the seam)
  top: cam3([-3.78, 1.98, -0.55], [-3.75, 2.03, -2.4], 26, { range: 1.0 }),           // craned up: the wrapped bottle on the fridge top
  tagA: cam3([-3.73, 2.07, -1.72], [-3.72, 2.085, -2.3], 24, { range: 0.4, dof: 3 }),  // front-on close on the tag
  calA: cam3([5.45, 1.44, -2.5], [7.6, 1.46, -2.47], 32, { range: 1.0 }),
  calB: cam3([5.95, 1.4, -2.42], [7.6, 1.5, -2.34], 32, { range: 0.9 }),           // pushed in, drifting toward the far corner
  farA: cam3([-0.4, 1.5, 4.2], [4.2, 1.1, -1.0], 46, { range: 2.0, focus: 3.0, haze: 0.12 }),
  farB: cam3([6.7, 1.42, 2.3], [9.3, 1.0, -1.1], 34, { range: 2.0, focus: 3.0, haze: 0.12 }),
  faceA: cam3([4.85, 1.32, -1.45], [6.45, 1.22, -1.55], 26, { range: 0.6, dof: 3 }), // close on the seated hero, the laptop's back low in frame
  faceB: cam3([5.08, 1.3, -1.47], [6.45, 1.22, -1.55], 25, { range: 0.6, dof: 3 }),
  costA: cam3([-1.4, 1.65, 3.0], [-0.5, 1.4, 0], 42, { range: 2.2 }),               // medium from the left, the loaded pan near
  costB: cam3([-0.35, 1.65, 2.9], [-0.4, 1.46, 0], 44, { range: 2.2 }),                 // round to front-on: the bare reward pan up right
};

// ---------- 6. views ----------
VIEW('h1_bottle', (t, V) => {      // from p24's fridge door, crane up to the wrapped bottle on the fridge top; 'done' chalks on "end"
  const T = p25_T();
  const c = S3D.keys(t, [[V.t, P25_C.door], [V.t + 0.25, P25_C.door], [T.celebrate + 0.35, P25_C.top, 'out'], [V.t1, S3D.push(P25_C.top, 1, 0.08)]]);
  p25_kitchen(t, c, { doorCheck: t < V.t + 0.25 });
});
VIEW('h1_done', (t, V) => {        // front-on close on the tag; 'done' underlined on each "done"
  const T = p25_T();
  let c = S3D.push(P25_C.tagA, V.u, 0.1);
  c = S3D.pulse(c, t, T.done1, 0.04); c = S3D.pulse(c, t, T.done2, 0.05);
  p25_kitchen(t, c, { doorCheck: false });
});
VIEW('h1_calendar', (t, V) => {    // the calendar (its kept chalk); a ring hops a week down per word to the far corner, ringed twice on "away"
  const T = p25_T();
  let c = S3D.keys(t, [[V.t, P25_C.calA], [T.weeks + 0.1, P25_C.calB], [V.t1, S3D.push(P25_C.calB, 1, 0.015)]]);
  c = S3D.pulse(c, t, T.away, 0.04);
  p25_desk(t, c, { noReport: true });
});
VIEW('h1_far', (t, V) => {         // the string into the dark; focus racks out to the tiny bottle on "celebration"
  const T = p25_T();
  let c = { ...S3D.mix(P25_C.farA, P25_C.farB, ease(V.u)), focus: S3D.rack(t, T.celebration - 0.1, 0.6, 3.0, 4.6) };
  c = S3D.pulse(c, t, T.late, 0.04);              // a small zoom pulse on "too late"
  p25_room(t, c, { farLit: 1.3 });
});
VIEW('h1_strain', (t, V) => {      // close on the hero at the desk tonight; the jaw sets on "strain"
  const T = p25_T();
  let c = S3D.keys(t, [[V.t, P25_C.faceA], [V.t1, P25_C.faceB]]);
  c = S3D.pulse(c, t, T.strain, 0.05);
  p25_desk(t, c, { hero: true });
});
VIEW('h1_pure_cost', (t, V) => {   // round the scale: only the cost pan loaded; it sinks the last bit on "pure", pulses red on "cost"
  const T = p25_T();
  const c = S3D.keys(t, [[V.t, P25_C.costA], [T.pure, P25_C.costB], [V.t1, S3D.push(P25_C.costB, 1, 0.05)]]);
  const g = t < T.cost ? 0 : 0.6 * Math.exp(-2.5 * (t - T.cost));
  p25_room(t, c, { leftGlow: g });
});

SHOT('p25', {
  plan(S) {
    const T = p25_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.3, 'short-wind-swoosh', 0.1);               // the crane up
    sfx(T.end - 0.05, 'chalk-word', 0.18);                  // 'done' chalked on the tag
    sfx(T.done1 + 0.02, 'chalk-line', 0.2);                 // underline one
    sfx(T.done2 + 0.02, 'chalk-line', 0.22);                // underline two
    sfx(T.end2 - 0.02, 'chalk-circle', 0.12);                 // the ring hops
    sfx(T.might - 0.02, 'chalk-line', 0.12);
    sfx(T.weeks - 0.02, 'chalk-line', 0.14);
    sfx(T.away, 'chalk-circle', 0.16);                        // the far date ringed again
    sfx(T.pure + 0.25, 'metal-plate-drop', 0.25);            // the cost pan sinks the last bit
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
