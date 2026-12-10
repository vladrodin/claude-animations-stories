// p03 (paragraph 3): "Maybe for you it isn't a report. It's the gym bag by the door. The exam you need to study for. The email you've
// been dreading all week. The hard thing changes, but the pattern doesn't: the moment it gets close, everything else suddenly looks better."
// 3D sketch (8 Dec 2026), on the pattern of the 3D pilot scenes/p14.js: word times asked of the engine, one world function of t per
// place shared by its views, chalk through HOME's write helpers arriving on its words, real S3D cameras (never down more than 35 deg).
// Views: c_report_smudge (calendar front-on, a thumb smudges 'report' away on "report") -> c_gymbag (wide hall: the bag slumped by the
// door, the hero on the couch beyond; beat "The exam you": the camera swoops down onto a closed textbook + capped highlighter under a
// dark lamp on the side table) -> c_email (insert: the phone face-up, chalk envelope on "email", a thumb hovers, slides away on
// "dreading") -> c_three (split screen of three live 3D panels: laptop, gym bag, textbook; they pop in on "hard thing changes" and dim
// together on "pattern doesn't") -> c_glow_edges (from the dark kitchen, low, a long push through the doorway toward the laptop; the
// fridge, the phone and the couch glow warmer one after another; his eyes slide to each).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p03_t = null;
function p03_T() {
  if (p03_t) return p03_t;
  const sh = TL.shots.find(s => s.id === 'p03'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, maybe: w('Maybe'), isnt: w("isn't"), report: w('report'), its: w("It's the gym"), bag: w('gym bag'),
    door: w('by the door'), exam: w('The exam you'), study: w('study'), email: w('The email'), dreading: w('dreading'), week: w('all week'),
    hard: w('The hard thing'), changes: w('changes'), pattern: w('pattern'), doesnt: w("doesn't"), moment: w('the moment'),
    close: w('gets close'), every: w('everything else'), suddenly: w('suddenly'), better: w('better') };
  T.swipe0 = T.report + 0.02; T.swipe1 = T.report + 0.42;    // the thumb drags across 'report' on the word
  return (p03_t = T);
}

// ---------- 2. shared drawing: his thumb (screen space, the cast's hand colours), the side table with the textbook ----------
// his hand by the cast's HAND(), placed by its TIP (screen px): shape 'thumb' (side-on thumb press, fingers curled: never a finger) or
// 'point'; ang = wrist -> fingertips (canvas rad), the sleeve runs back off the frame along the forearm
function p03_hand(tip, o) {
  const U = o.size, a = o.ang, ts = o.thumb ?? 1, ca = Math.cos(a), sa = Math.sin(a);
  const [tx, ty] = o.shape === 'thumb' ? [1.44, 0.44] : o.shape === 'point' ? [1.86, 0.3] : [1.22, 0];
  return HAND({ sleeve: 'fit', sleeveLen: 8, ...o, x: tip[0] - (tx * ca - ty * ts * sa) * U, y: tip[1] - (tx * sa + ty * ts * ca) * U });
}
// chalk dust shaken off the smudge as the thumb drags (born along the drag, falls and fades)
function p03_dust(t, path, t0, t1) {
  for (let i = 0; i < 14; i++) {
    const tb = t0 + (t1 - t0) * i / 13, age = t - tb; if (age < 0 || age > 0.7) continue;
    const p = path(tb), dx = (rnd(i * 7 + 3) - 0.5) * 40, al = 0.75 * (1 - age / 0.7);
    X.fillStyle = `rgba(232,228,220,${al})`; X.beginPath();
    X.arc(p[0] + dx * age * 2, p[1] + 8 + 260 * age * age + rnd(i * 5) * 10, 2 + rnd(i * 11) * 2.5, 0, Math.PI * 2); X.fill();
  }
}
const P03_TABLE = [2.42, 0, -2.58];                              // the side table at the couch's left end (the hall side)
function p03_table() {
  return S3D.pool(HOME.S, 'p03-table', S => {
    const g = S3D.group(P03_TABLE), top = 0.55;
    S3D.box(0.5, 0.035, 0.42, '#3B3C41', [0, top - 0.018, 0], { parent: g, idg: 'p03tab' });
    for (const [x, z] of [[-0.21, -0.17], [0.21, -0.17], [-0.21, 0.17], [0.21, 0.17]]) S3D.box(0.03, top - 0.035, 0.03, '#323338', [x, (top - 0.035) / 2, z], { parent: g, idg: 'p03tab' });
    // the dark lamp (off): base, stem, shade
    S3D.cyl(0.07, 0.08, 0.025, '#2B2C30', [-0.12, top + 0.012, -0.1], { parent: g, idg: 'p03lamp', seg: 20 });
    S3D.cyl(0.008, 0.008, 0.3, '#2B2C30', [-0.12, top + 0.17, -0.1], { parent: g, idg: 'p03lamp' });
    S3D.cyl(0.08, 0.13, 0.15, '#45464C', [-0.12, top + 0.37, -0.1], { parent: g, idg: 'p03shade', seg: 24 });
    // the closed textbook (cover, page block) and the capped highlighter lying on it
    S3D.box(0.25, 0.045, 0.19, '#55565C', [0.06, top + 0.023, 0.05], { parent: g, idg: 'p03book', rot: [0, -0.18, 0] });
    S3D.box(0.235, 0.035, 0.005, '#A8A49C', [0.068, top + 0.023, 0.147], { parent: g, idg: 'p03pages', rot: [0, -0.18, 0] });
    S3D.cyl(0.011, 0.011, 0.11, '#8E8B85', [0.05, top + 0.057, 0.05], { parent: g, idg: 'p03hl', rot: [0, 0, Math.PI / 2 - 0.35] });
    S3D.cyl(0.0125, 0.0125, 0.04, '#5E5F64', [0.11, top + 0.077, 0.05], { parent: g, idg: 'p03cap', rot: [0, 0, Math.PI / 2 - 0.35] });
    S3D.contactShadow(P03_TABLE[0], 0.002, P03_TABLE[2], 0.6, 0.5, 0.5);
    return g;
  });
}
// the calendar chalk (shared HOME.calChalk, p01's layout): 'report' rubs off behind the thumb on the word (c_report_smudge) into the
// soft smear, 'fri' + the Friday ring kept (8 Dec calendar pass)
function p03_calendar(t, smudge) {
  const T = p03_T();
  HOME.calChalk(t, { report: { wipe: [T.swipe0, T.swipe1], check: !!smudge } });
}
function p03_home(t, cam, o = {}) {
  PLACES.home(t, { cam, gymBag: true, phone: o.phone ?? true, ...o, props: () => { p03_table(); if (o.props) o.props(); },
    back: () => { p03_calendar(t, o.smudge); if (o.back) o.back(); } });
}

// ---------- 3. cameras (metres; never looking down more than 35 deg) ----------
const P03_C = {
  cal: cam3([5.45, 1.44, -2.42], [7.6, 1.42, -2.45], 30, { range: 1.0 }),
  hallA: cam3([-1.45, 1.4, 2.2], [2.0, 0.85, -2.35], 42, { range: 3.2 }),        // the bag by the door left, the couch + hero beyond right
  bookB: cam3([2.02, 1.12, -1.82], [2.42, 0.8, -2.6], 40, { range: 0.6, dof: 3 }),  // ~22 deg down: textbook + the dark lamp shade above it
  bookMid: cam3([1.0, 1.25, -1.2], [1.95, 0.75, -2.75], 38, { range: 1.5 }),          // the swoop's waypoint: keeps the hero off the right edge
  phone: cam3([5.2, 1.1, -0.64], [5.8, 0.77, -0.72], 19, { range: 0.45, dof: 3 }),
  pLap: cam3([4.55, 1.12, -1.3], [6.0, 1.0, -1.5], 40, { range: 1.2 }),
  pBag: cam3([-0.25, 0.92, -0.6], [0.05, 0.35, -2.6], 40, { range: 1.2 }),
  pBook: cam3([1.95, 1.05, -1.9], [2.47, 0.62, -2.55], 42, { range: 0.6 }),
  glowA: cam3([-6.6, 0.95, -1.55], [6.4, 1.08, -1.55], 32, { focus: 12, range: 4.5, haze: 0.25 }),
  glowM: cam3([-3.6, 0.95, -1.55], [6.4, 1.08, -1.55], 20, { focus: 10, range: 3.5, haze: 0.22 }),
  glowB: cam3([-1.7, 1.15, -1.55], [6.4, 1.2, -1.55], 12, { focus: 8.1, range: 2.5, haze: 0.2 }),
};

// ---------- 4. views ----------
VIEW('c_report_smudge', (t, V) => {   // the calendar square on; his thumb comes in and smudges 'report' away on "report"
  const T = p03_T(); let c = S3D.push(P03_C.cal, V.u, 0.1); c = S3D.pulse(c, t, T.isnt, 0.025);
  p03_home(t, c, { area: 'desk', smudge: true, front: () => {
    const b = chalkBox('p01 report'); if (!b) return;
    const h = b.y1 - b.y0, cy = (b.y0 + b.y1) / 2 + 4, a = t < T.swipe0 ? ease(clamp((t - (T.report - 0.55)) / 0.5)) : 1;
    const drag = tt => [lerp(b.x0 - 12, b.x1 + 8, ease(clamp((tt - T.swipe0) / (T.swipe1 - T.swipe0)))), cy + 3 * Math.sin((tt - T.swipe0) * 30)];
    let tip;
    if (t < T.swipe0) tip = [lerp(b.x1 + 520, b.x0 - 12, a), lerp(1250, cy, a)];   // lands at the word's start, drags left -> right with the wipe
    else if (t < T.swipe1) tip = drag(t);
    else { const r = ease(clamp((t - T.swipe1) / 0.45)); tip = [lerp(b.x1 + 8, b.x1 + 320, r), lerp(cy, 1300, r)]; }
    p03_dust(t, drag, T.swipe0, T.swipe1);
    if (t > T.report - 0.6) p03_hand(tip, { shape: 'thumb', ang: -Math.PI + 0.42, size: h * 1.6, t });
  } });
});
VIEW('c_gymbag', (t, V) => {          // wide hall: bag slumped by the door, him on the couch beyond; beat "The exam you": swoop onto the textbook
  const T = p03_T(), A = P03_C.hallA, B = P03_C.bookB;
  const c = S3D.keys(t, [[V.t, A], [T.exam - 0.12, S3D.push(A, 1, 0.1)], [T.exam + 0.18, P03_C.bookMid, 'out'], [T.exam + 0.55, B], [V.t1, S3D.push(B, 1, 0.12)]]);
  const look = t < T.bag ? 0.1 : t < T.door + 0.35 ? -0.75 : 0.35;      // his eyes go to the bag on "gym bag", then away
  const bk = t > T.exam - 0.12;   // the pool moves to the table as the swoop starts (no dark frames mid-swoop)
  p03_home(t, c, { area: 'hall', lamp: 0.9, phone: { glow: 0 }, couchGlow: 0.9, props: () => {
      // a modest pool: on the bag first, then on the textbook; a dark doorway jamb + lintel in the foreground (frame in frame)
      S3D.light(HOME.S, 'G', { p: bk ? [2.2, 0.95, -2.3] : [0.05, 0.62, -2.05], c: bk ? [0.95, 0.92, 0.85] : [1.65, 1.58, 1.45], r: bk ? 1.4 : 1.95 });
      S3D.light(HOME.S, 'G2', { p: [3.55, 1.35, -0.85], c: RGB('#E8BC5C', 2.3), r: 2.3 });
      S3D.light(HOME.S, 'key', { p: [3.5, 1.0, -0.95], c: RGB('#E8BC5C', bk ? 0.5 : 1.3), r: 2.2 });   // the couch's own warm spill (the hall's 'key' slot is unused here)   // a modest warm lamp-spill on the couch: the seat and back read around him
      if (t < T.exam + 0.3) S3D.pool(HOME.S, 'p03-jamb', S => { const g = S3D.group([0, 0, 0]);
        S3D.box(0.22, 3.4, 0.12, '#34353A', [-1.3, 1.5, 0.82], { parent: g, idg: 'p03jamb', rot: [0, -0.64, 0] });
        S3D.box(2.6, 0.3, 0.12, '#34353A', [-0.62, 1.86, 1.02], { parent: g, idg: 'p03jamb', rot: [0, -0.64, 0] }); return g; });
    }, behind: () => S3D.person('hero', HERO, HOME.at.couch.p, { pose: 'sitFront', look, lookY: t > T.door + 0.35 ? 0.45 : 0,
    lid: 0.55, brow: t > T.bag && t < T.door + 0.35 ? 0.3 : 'flat' }) });
});
VIEW('c_email', (t, V) => {           // the phone face-up: a chalk envelope (unopened) on "email"; a thumb hovers, slides away on "dreading"
  const T = p03_T(); let c = S3D.push(P03_C.phone, V.u, 0.14); c = S3D.pulse(c, t, T.dreading, 0.03);
  p03_home(t, c, { area: 'desk', phone: { glow: 0.75 }, front: () => {
    const y = 0.77, P = (x, z) => { const s = S3D.toScreen([x, y, z]); return [s[0], s[1]]; };
    const x0 = 5.785, x1 = 5.815, z0 = -0.75, z1 = -0.69;               // the envelope on the screen (long axis = z = across the frame)
    chalkLine([P(x0, z0), P(x0, z1), P(x1, z1), P(x1, z0), P(x0, z0)], 3, CN.chalkW, { t0: T.email + 0.05, dur: 0.35, check: false });
    chalkLine([P(x1, z0), P((x0 + x1) / 2, (z0 + z1) / 2), P(x1, z1)], 3, CN.chalkW, { t0: T.email + 0.4, dur: 0.2, check: false });
    const c0 = P(5.8, -0.72), U = S3D.ppm([5.8, y, -0.72]) * 0.07;
    const hov = t < T.dreading + 0.1 ? ease(clamp((t - (T.email + 0.35)) / 0.45)) : 1, away = ease(clamp((t - (T.dreading + 0.1)) / 0.5));
    const tip = [c0[0] + lerp(60, 10, hov) - away * 520 + 4 * Math.sin(t * 9), lerp(-120, c0[1] - 70, hov) - away * 380 + 3 * Math.sin(t * 13)];
    if (t > T.email + 0.3 && away < 1) p03_hand(tip, { shape: 'point', ang: Math.PI / 2 + 0.45, size: U * 0.78, t });   // a real hand hovers to tap, then pulls back
  } });
});
// one live 3D panel of the split screen: the home rendered with cam, shifted so its centre lands on the panel's centre, clipped to it
function p03_panel(t, i, cam, o, open) {
  if (open <= 0) return; const o0 = OFFX, cx = 320 + 640 * i, w = 640 * open;
  X.save(); X.setTransform(1, 0, 0, 1, o0, 0); X.beginPath(); X.rect(cx - w / 2, 0, w, 1080); X.clip();
  OFFX = o0 + cx - 960; try { p03_home(t, cam, o); } finally { OFFX = o0; X.restore(); }
}
VIEW('c_three', (t, V) => {           // three panels pop in on "The hard thing changes": laptop, gym bag, textbook; all dim on "pattern doesn't"
  const T = p03_T(), dim = ease(clamp((t - T.pattern) / 0.55)), lit = 1 - 0.55 * dim;
  X.setTransform(1, 0, 0, 1, OFFX, 0); X.fillStyle = CN.void; X.fillRect(-10, -10, 1940, 1100);
  const open = i => spring(clamp((t - (T.hard + 0.04 + 0.22 * i)) * 2.2));
  const mv = (C, i) => S3D.pulse(S3D.push(C, clamp((t - V.t) / (V.t1 - V.t)), 0.1 + 0.03 * i), t, T.changes, 0.03);
  p03_panel(t, 0, mv(P03_C.pLap, 0), { area: 'desk', lamp: lit, screen: 0.8 * lit, behind: () => S3D.person('hero', HERO, HOME.at.seat.p, { pose: 'sit', look: -0.6, lid: 0.55 }) }, open(0));
  p03_panel(t, 1, mv(P03_C.pBag, 1), { area: 'hall', bulb: lit, lamp: 0.6 * lit }, open(1));
  p03_panel(t, 2, mv(P03_C.pBook, 2), { area: 'desk', lamp: lit, bulb: 0.5 * lit }, open(2));
  X.setTransform(1, 0, 0, 1, OFFX, 0);
  if (dim > 0) { X.fillStyle = `rgba(0,0,0,${0.32 * dim})`; X.fillRect(-10, -10, 1940, 1100); }
  for (const i of [1, 2]) if (open(i) > 0.3) chalkLine([[640 * i, 70], [640 * i + 3, 1010]], 4, CN.chalk, { t0: T.hard + 0.1 + 0.22 * i, dur: 0.25, check: false });
});
VIEW('c_glow_edges', (t, V) => {      // from the dark kitchen, low, a long push through the doorway toward the laptop; fridge, phone, couch glow warmer
  const T = p03_T(), c = S3D.keys(t, [[V.t, P03_C.glowA], [T.every + 0.1, P03_C.glowM], [V.t1, P03_C.glowB]]);
  const gF = ease(clamp((t - T.moment) / 0.4)), gP = ease(clamp((t - T.close) / 0.4)), gC = ease(clamp((t - T.every) / 0.45));
  const look = t < T.moment + 0.1 ? 0 : t < T.close + 0.1 ? -0.55 : t < T.every + 0.1 ? 0.7 : -0.9;
  p03_home(t, c, { area: 'doorway', kitchenLight: 0, bulb: 0, phone: { glow: 0.25 + 0.6 * gP },
    props: () => {
      if (gF > 0) S3D.light(HOME.S, 'L3', { p: [-3.55, 1.05, -1.95], c: RGB('#E8BC5C', 1.7 * gF), r: 2.8 });                 // the fridge, at the left edge
      if (gC > 0) S3D.light(HOME.S, 'key', { p: [3.85, 0.95, -2.25], c: RGB('#E8BC5C', 1.8 * gC), r: 2.8 });
      if (gP > 0) S3D.light(HOME.S, 'G2', { p: [5.8, 0.84, -0.72], c: RGB('#E8BC5C', 2.2 * gP), r: 1.6 });                  // the couch
    },
    behind: () => S3D.person('hero', HERO, HOME.at.seat.p, { pose: 'sit', look, lookY: t < T.moment + 0.1 ? 0.35 : 0, lid: t > T.better ? 0.4 : 0.5,
      brow: t > T.every ? 0.25 : 'flat', mouth: t > T.better ? 0.12 : 0 }) });
});

SHOT('p03', {
  plan(S) {
    const T = p03_T();
    // swoosh cut 10 Dec: sfx(T.swipe0, 'whoosh-air', 0.12);                     // the thumb drags 'report' off the calendar
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.exam - 0.1, 'short-wind-swoosh', 0.16);          // the swoop down onto the textbook
    sfx(T.email + 0.05, 'chalk-line', 0.2);               // the chalk envelope
    for (let i = 0; i < 3; i++) sfx(T.hard + 0.04 + 0.22 * i, 'pop-explainer', 0.18);   // the three panels pop in
    sfx(T.pattern, 'suspense-bass', 0.2);                  // the panels dim together
    // swoosh cut 10 Dec: sfx(T.moment - 0.05, 'whoosh-air', 0.1);               // the push down the flat
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
