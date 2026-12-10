// p30 (paragraph 30): "Researchers tried this at a university gym. ... It's a nudge, and nudges add up."   (tip two's evidence)
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js and p28.js: word times from the engine, one world function per
// place, chalk arriving on its words.
// Views: h2_gym (orbiting wide of the gym at night, three treadmills running) -> h2_cabinet (the desk's glass cabinet unlocks, a member
// takes headphones, puts them on and walks to the machines; the camera glides after him) -> h2_door (the gym door swings again and
// again, people come in, tally rows chalk onto the wall by the door; beat "That boost faded": push in, the later rows thin out) ->
// h2_windows (street: crane up a block of flats; on "much bigger" every window lights) -> h2_save (home hall: a hand sets an audiobook
// down beside the gym bag) -> h2_steady (gym: glide along a long wall calendar above the lockers, a thin unbroken tally line across the
// months, green check on "months") -> h2_nudge (the room: close on the reward pan, two small weights drop on, each nudges the beam a hair).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p30_t = null;
function p30_T() {
  if (p30_t) return p30_t;
  const sh = TL.shots.find(s => s.id === 'p30'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, tried: w('tried'), gym: w('university gym'), listen: w('listen'), gripping: w('gripping'), only: w('only'),
    worked: w('worked out'), and: w('and they showed'), showed: w('showed up'), more: w('more often'), often: w('often'), that: w('That boost'),
    faded: w('faded'), weeks: w('weeks'), later: w('later'), bigger: w('bigger'), test: w('test'), gave: w('gave'), encouraged: w('encouraged'),
    save: w('save'), workouts: w('workouts'), effect: w('effect'), smaller: w('smaller'), held: w('held'), months: w('months'),
    magic: w('magic'), nudge: w('nudge,'), add: w('add up') };
  return (p30_t = T);
}
const p30_sm = u => u * u * (3 - 2 * u);
const p30_ref = {};                                   // standees by key (their .head after the render: headphones go there)

// ---------- 2. small drawn things ----------
function p30_phones(x, y, r, a = 1) {                 // over-ear headphones on a head centred (x, y), head radius r (screen px): cups AT the ears, band over the crown
  X.save(); X.globalAlpha = a; X.lineCap = 'round';
  const cy = y + r * 0.12, top = cy - r * 0.3, band = () => { X.beginPath(); X.moveTo(x - r * 0.96, top); X.quadraticCurveTo(x, y - r * 2.25, x + r * 0.96, top); X.stroke(); };
  X.strokeStyle = '#1C1D21'; X.lineWidth = r * 0.16; band();
  X.strokeStyle = CN.chalk; X.lineWidth = Math.max(1, r * 0.045); band();
  for (const s of [-1, 1]) { X.fillStyle = '#26272C'; X.beginPath(); X.ellipse(x + s * r * 0.98, cy, r * 0.17, r * 0.3, 0, 0, Math.PI * 2); X.fill();
    X.strokeStyle = CN.chalk; X.lineWidth = Math.max(1, r * 0.045); X.stroke(); }
  X.restore();
}
function p30_phonesProp(x, y, U) {                    // the same headphones held by the band in one hand (U = palm length: about a head wide, as in the cabinet)
  X.save(); X.lineCap = 'round';
  const hw = 1.05 * U, cy = y + 1.25 * U, band = () => { X.beginPath(); X.moveTo(x - hw, cy - 0.35 * U); X.quadraticCurveTo(x, y - 1.0 * U, x + hw, cy - 0.35 * U); X.stroke(); };
  X.strokeStyle = '#1C1D21'; X.lineWidth = 0.24 * U; band();
  X.strokeStyle = CN.chalk; X.lineWidth = 0.08 * U; band();
  for (const s of [-1, 1]) { X.fillStyle = '#26272C'; X.beginPath(); X.ellipse(x + s * hw, cy, 0.3 * U, 0.46 * U, 0, 0, Math.PI * 2); X.fill(); X.stroke(); }
  X.restore();
}
function p30_dumbbell(x, y, U) {                      // a small dumbbell held across the fist
  X.save(); X.fillStyle = '#8A8780'; X.strokeStyle = '#141519'; X.lineWidth = 0.06 * U;
  X.fillRect(x - 0.9 * U, y - 0.08 * U, 1.8 * U, 0.16 * U);
  for (const s of [-1, 1]) { X.fillStyle = '#6A6B70'; X.beginPath(); X.rect(x + s * 0.85 * U - 0.2 * U, y - 0.5 * U, 0.4 * U, 1.0 * U); X.fill(); X.stroke(); }
  X.restore();
}
function p30_headphonesOn(key, a = 1) {
  const st = p30_ref[key]; if (!st || !st.head) return;
  const [sx, sy] = S3D.toScreen(st.head), r = S3D.ppm(st.head) * (st.headR || 0.1);
  p30_phones(sx, sy, r, a);
}

// ---------- 3. the gym (one world function of t) ----------
function p30_door(t) {                                // the door swings on each arrival
  const T = p30_T(), swings = [T.and - 0.25, T.showed + 0.05, T.more + 0.05];   // one swing per arrival (a 4th swing cut through the third walker)
  let d = 0; for (const s of swings) { const u = (t - s) / 0.75; if (u > 0 && u < 1) d = Math.max(d, 0.85 * Math.sin(Math.PI * u)); }
  return d;
}
const P30_ROWS = [9, 8, 7, 4, 2, 1];                  // tallies per week: the boost, then it fades
function p30_rowT(i) { const T = p30_T(); return [T.and - 0.05, T.more - 0.05, T.often + 0.25, T.that + 0.2, T.faded + 0.15, T.weeks + 0.05][i]; }
function p30_tallies(t) {                             // on the wall right of the door, one row a week
  const sf = GYM.surf.doorWall; if (!sf) return; const a = faceA(sf); if (a <= 0) return;
  X.save(); X.globalAlpha = a;
  P30_ROWS.forEach((n, i) => { const [x, y] = sf.at(0.14, 0.2 + i * 0.12), h = sf.size(0.075);
    X.globalAlpha = a * (i < 3 ? 1 : 1 - 0.14 * (i - 2));
    chalkTally(x, y, h, n, CN.chalkW, { t0: p30_rowT(i), per: i < 3 ? 0.07 : 0.16, surface: sf, name: 'p30 row' + i }); });
  X.restore();
}
function p30_walker(t, key, t0, dur, a, b, o = {}) {   // a gym member walks in from the door
  if (t < t0) return; const u = clamp((t - t0) / dur), p = [lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)];
  p30_ref[key] = S3D.person(key, OTHER, p, { s: 1, pose: u < 1 ? 'walk' : 'stand', walk: 2, flip: o.flip ?? true, hair: o.hair || 'crop', top: o.top });
}
function p30_runners(t, o = {}) {                      // treadmills face the camera: the hero (p29's seam) on treadmill 2, another runner on 0 ('runFront')
  p30_ref.run0 = S3D.person('p30 run0', OTHER, GYM.at.treadmill(0).p, { s: 1, pose: 'runFront', run: 2.6, hair: 'side', top: '#3A3B41' });
  if (o.hero !== false) p30_ref.hero = S3D.person('p30 hero', HERO, GYM.at.treadmill(2).p, { s: 1, pose: 'runFront', run: 2.4 });
}
function p30_gym(t, cam, o = {}) {
  PLACES.gym(t, { area: o.area, cam, belt: o.belt ?? 1, door: o.door ?? 0, cabinet: o.cabinet ?? 0,
    props: o.props, cast: o.cast, back: o.back, front: o.front });
}

// ---------- 4. the long calendar over the lockers (built in this scene: the gym set has none) ----------
const P30_CAL = { c: [4.15, 2.42, 3.6], w: 4.2, h: 0.62 };
function p30_calendar() {
  const S = GYM.S;
  S3D.pool(S, 'p30 calendar', () => {
    const g = S3D.group([0, 0, 0]);
    S3D.box(0.025, P30_CAL.h + 0.06, P30_CAL.w + 0.06, '#2A2B30', [P30_CAL.c[0] + 0.02, P30_CAL.c[1], P30_CAL.c[2]], { parent: g });
    S3D.plane(P30_CAL.w, P30_CAL.h, '#ffffff', [P30_CAL.c[0], P30_CAL.c[1], P30_CAL.c[2]], { parent: g, rot: [0, -Math.PI / 2, 0], idg: 'p30cal',
      map: canvasTex('p30-cal', 2048, 304, (q, W, H) => { q.fillStyle = '#3C3D42'; q.fillRect(0, 0, W, H);
        q.strokeStyle = 'rgba(18,18,22,0.55)'; q.lineWidth = 2;
        for (let m = 0; m < 6; m++) { const x0 = 16 + m * (W - 32) / 6, x1 = x0 + (W - 32) / 6 - 18;   // six month blocks, a day grid each
          q.fillStyle = 'rgba(30,30,36,0.55)'; q.fillRect(x0, 14, x1 - x0, 30);
          for (let c = 0; c <= 7; c++) { const x = lerp(x0, x1, c / 7); q.beginPath(); q.moveTo(x, 52); q.lineTo(x, H - 16); q.stroke(); }
          for (let r = 0; r <= 5; r++) { const y = lerp(52, H - 16, r / 5); q.beginPath(); q.moveTo(x0, y); q.lineTo(x1, y); q.stroke(); } } }) });
    return g; });
  for (let m = 0; m < 6; m++) S3D.surface(S, 'p30cal' + m, { c: [P30_CAL.c[0] - 0.005, P30_CAL.c[1], P30_CAL.c[2] - P30_CAL.w / 2 + (m + 0.5) * P30_CAL.w / 6], n: [-1, 0, 0], w: P30_CAL.w / 6 - 0.03, h: P30_CAL.h });
}
function p30_calChalk(t) {                            // one tally a week, unbroken, written on as the camera glides; green check on "months"
  const T = p30_T(), t0 = T.effect - 0.05, t1 = T.months + 0.1, M = 6, W = 4;     // six months, four weeks each, one surface a month
  for (let m = 0; m < M; m++) S3D.write(GYM.S, 'p30cal' + m, () => {
    const sf = S3D.surf(GYM.S, 'p30cal' + m); if (!sf) return; const a = faceA(sf); if (a <= 0) return;
    const h = sf.size(0.11), ma = lerp(t0, t1, m / M), mb = lerp(t0, t1, (m + 1) / M);
    X.save(); X.globalAlpha = a;
    const [lx0, ly] = sf.at(m ? -0.04 : 0.0, 0.66), [lx1] = sf.at(m < M - 1 ? 1.04 : 1.0, 0.66);   // overlaps the gaps: one unbroken line
    chalkLine([[lx0, ly + h * 0.62], [lx1, ly + h * 0.62]], Math.max(1.5, h * 0.06), CN.chalk, { t0: ma, dur: mb - ma, check: false });
    for (let k = 0; k < W; k++) { const [x, y] = sf.at(0.14 + 0.24 * k, 0.66), tk = lerp(ma, mb, k / W);
      chalkLine([[x, y - h / 2], [x + h * 0.06, y + h / 2]], Math.max(1.5, h * 0.09), CN.chalkW, { t0: tk, dur: 0.07, check: false }); }
    if (m === M - 1) { const [cx, cy] = sf.at(0.6, 0.3); chalkMark('✓', cx, cy, sf.size(0.14), GREEN, { t0: T.months + 0.05, dur: 0.3 }); }
    X.restore(); });
}

// ---------- 5. the room: close on the reward pan; two small weights drop on ----------
function p30_tip(t) {                                 // cost still down (p29 left it at -0.76); each landing lifts it a hair, small bounce
  const T = p30_T(); let v = -0.76;
  for (const L of [T.nudge, T.add]) if (t >= L) { const u = t - L; v += 0.05 * (1 - Math.exp(-u * 5)) + 0.025 * Math.exp(-u * 3.5) * Math.sin(u * 16); }
  return v;
}
const P30_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },   // = p29's P29_LEFT
  { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: RED }];
const P30_RIGHT = [{ shape: 'cup', s: 0.45, mark: '✓', markCol: GREEN, glow: 0.3 }];   // = p29's P29_RIGHT
function p30_drop(t, land, base, key) {               // a pebble falls in from above the frame onto base (world m), squash on landing
  const s = 0.38, fall = 0.42; if (t < land - fall) return null;
  const u = clamp((t - (land - fall)) / fall), y = base[1] + 1.6 * (1 - u * u);
  const sq = t >= land ? 1 + 0.1 * Math.exp(-(t - land) * 6) * Math.sin((t - land) * 24) : 1;
  return ROOM.weight([base[0], y, base[2]], s * sq, { shape: 'pebble', hook: false, key, mark: '✓', markCol: GREEN, glow: t >= land ? 0.35 : 0 });
}
function p30_room(t, cam) {
  const T = p30_T();
  PLACES.room(t, { cam, window: 1, dial: false, tip: p30_tip(t), left: P30_LEFT, right: P30_RIGHT, rightGlow: 0.3, rightFace: { text: 'reward', mark: '✓', col: GREEN, check: false },   // = p29's P29_FACE (oblique view: the plate is seen at an angle)
    rack: { used: 2, hang: [null, 'earbud', null, null, null] }, far: [{ shape: 'bottle', s: 0.55 }], farDim: 0.2,   // = p29's end
    props: () => {
      const p = ROOM.pans(p30_tip(t)).R.p;
      ROOM.weight([p[0] + 0.2, p[1], 0.06], 0.45, { shape: 'earbud', mark: '✓', markCol: GREEN, glow: 0.25, key: 'p30 bud' });   // p29's earbud weight, same spot
      const b1 = [p[0] - 0.3, p[1], p[2] + 0.12], w1 = p30_drop(t, T.nudge, b1, 'p30 pebble1');
      if (w1) p30_drop(t, T.add, [b1[0] + 0.01, w1.top[1], b1[2]], 'p30 pebble2'); } });
}

// ---------- 6. cameras (metres; never looking down more than 35 deg) ----------
const P30_C = {
  gymA: cam3([2.75, 1.6, 2.9], [-1.4, 1.05, -0.9], 46, { range: 4, haze: 0.12 }),     // from the front-right corner: treadmills side-on, rows of machines
  gymB: cam3([1.7, 1.55, 4.6], [-1.2, 1.05, -0.9], 46, { range: 4, haze: 0.12 }),       // orbiting round to the front
  cabA: cam3([0.4, 2.6, 5.8], [-2.3, 1.0, 1.4], 40, { range: 1.6 }),               // the desk + the glass cabinet, the member at it
  cabB: cam3([0.25, 2.95, 5.4], [-2.25, 0.9, 1.45], 38, { range: 1.4 }),   // raised: as he walks past the treadmill-0 runner his head passes below the runner's
  cabC: cam3([1.1, 2.95, 5.0], [-1.2, 1.0, -0.3], 42, { range: 2.6 }),                   // glide right: he walks to the treadmills
  doorA: cam3([2.75, 1.5, 1.6], [3.15, 1.3, -3.4], 46, { range: 2.5 }),               // the door and the wall beside it
  doorB: cam3([2.85, 1.5, 1.1], [3.2, 1.2, -3.4], 44, { range: 2.5 }),
  thinA: cam3([2.85, 1.68, -0.75], [3.0, 1.68, -3.4], 46, { range: 1.0 }),              // beat: close on the tally rows, the two members who stayed at the left
  thinB: cam3([2.87, 1.68, -0.95], [3.0, 1.68, -3.4], 46, { range: 1.0 }),
  winA: cam3([1.0, 1.3, 23], [0, 5.0, 0], 44, { focus: 23, range: 8, haze: 0.2 }),     // street: low, looking up the block
  winB: cam3([1.6, 5.6, 24], [0, 9.6, 0], 42, { focus: 24, range: 8, haze: 0.2 }),     // crane up: every window lit
  saveA: cam3([-0.05, 0.9, -0.75], [0.25, 0.3, -2.55], 38, { range: 0.9 }),           // close on the gym bag by the door
  saveB: cam3([0.02, 0.82, -1.0], [0.27, 0.28, -2.55], 36, { range: 0.8 }),
  calA: cam3([2.15, 2.22, 1.7], [4.2, 2.4, 2.4], 36, { range: 1.6 }),                 // the long calendar over the lockers, from its start
  calB: cam3([2.15, 2.22, 4.3], [4.2, 2.4, 4.6], 36, { range: 1.6 }),                 // glide right along the months
  nudgeA: cam3([1.8, 1.85, 2.3], [0.5, 1.45, 0], 38, { range: 1.6 }),   // above the pan rim (11 deg down): the pebbles show                // close on the reward pan and the right half of the beam
};

// ---------- 7. the views ----------
VIEW('h2_gym', (t, V) => {           // the gym at night: orbit from the corner round to the front; the treadmills run, a lifter at the machine
  const c = S3D.keys(t, [[V.t, P30_C.gymA], [V.t1, P30_C.gymB]]);
  p30_gym(t, c, { cast: () => { p30_runners(t);
    S3D.person('p30 lifter', OTHER, GYM.at.machine.p, { s: 1, pose: 'hold', hair: 'cap', top: '#45464C', lookY: 0.4,
      prop: { R: { kind: 'custom', draw: p30_dumbbell }, L: { kind: 'custom', draw: p30_dumbbell } } }); } });
});

VIEW('h2_cabinet', (t, V) => {       // the glass cabinet unlocks on "listen"; he takes headphones, puts them on on "only", walks to the machines
  const T = p30_T(), wk = T.only + 0.1;
  let c = S3D.keys(t, [[V.t, P30_C.cabA], [T.listen + 0.3, P30_C.cabB, 'out'], [wk + 0.15, P30_C.cabB], [V.t1, P30_C.cabC]]);
  c = S3D.pulse(c, t, T.listen, 0.03);
  const cab = clamp((t - T.listen) / 0.45);
  p30_gym(t, c, { cabinet: cab, cast: () => {
    p30_runners(t, { hero: false });
    const holding = t >= T.gripping + 0.15 && t < T.only + 0.05;
    const u = clamp((t - wk) / (V.t1 - wk)), p = [lerp(-2.4, -0.3, Math.pow(u, 0.7)), 0, lerp(1.85, 0.95, u) + 0.55 * Math.sin(Math.PI * u)];   // bows toward the camera as he passes the runner: his head stays well below the runner's
    p30_ref.member = S3D.person('p30 member', OTHER, p, { s: 1, hair: 'crop', top: '#3E3F45', walk: 2, flip: t < wk,
      pose: [[V.t, 'stand'], [T.listen - 0.1, 'reach'], [T.gripping + 0.35, 'phoneDown'], [wk, 'walk']], look: t < wk ? -0.4 : 0.3,
      prop: holding ? { R: { kind: 'custom', draw: (x, y, U) => p30_phonesProp(x, y, U) } } : undefined }); },
    front: () => { if (t >= T.only + 0.05) p30_headphonesOn('member'); p30_headphonesOn('run0'); } });
});

VIEW('h2_door', (t, V) => {          // the door swings again and again, people come in, tallies multiply; beat "That boost faded": push in, rows thin
  const T = p30_T(), b = V.beat('h2_thin');
  let c = S3D.keys(t, [[V.t, P30_C.doorA], [b - 0.05, P30_C.doorB], [b + 0.45, P30_C.thinA, 'out'], [V.t1, P30_C.thinB]]);
  const from = [2.5, 0, -3.1];
  p30_gym(t, c, { door: p30_door(t), props: () => S3D.light(GYM.S, 'G2', { p: [3.0, 2.3, -2.3], c: [0.62, 0.6, 0.56], r: 2.8 }), cast: () => {
    p30_walker(t, 'p30 in1', T.and - 0.15, 2.1, from, [-0.2, 0, -1.7], { hair: 'bun', top: '#3A3B41' });   // walks on, out of frame left behind the machine before the push
    p30_walker(t, 'p30 in2', T.showed, 1.3, from, [2.1, 0, -2.9], { hair: 'cap', top: '#45464C' });   // stays back left of the door
    p30_walker(t, 'p30 in3', T.more, 0.8, from, [2.62, 0, -2.68], { hair: 'side', top: '#38393F' }); },   // a step in, right of in2: both whole in the thin close
    back: () => p30_tallies(t) });
});

VIEW('h2_windows', (t, V) => {       // a much bigger test: crane up the block of flats; on "bigger" every window lights, a glow in each
  const T = p30_T(), c = S3D.keys(t, [[V.t, P30_C.winA], [V.t1, P30_C.winB]]);
  PLACES.street(t, { cam: c, lit: t < T.bigger ? 'one' : 'many', glowCol: '214,206,190', inside: () => {} });
});

VIEW('h2_save', (t, V) => {          // home hall: a hand brings an audiobook down and sets it beside the gym bag on "save", then lets go
  const T = p30_T(), land = T.save + 0.1, enter = V.t + 0.1, rel = land + 0.25;
  const c = S3D.keys(t, [[V.t, P30_C.saveA], [V.t1, P30_C.saveB]]);
  const u = p30_sm(clamp((t - enter) / (land - enter))), bp = [lerp(0.62, 0.44, u), lerp(0.62, 0, u), lerp(-2.25, -2.42, u)];
  PLACES.home(t, { area: 'hall', cam: c, gymBag: true,
    props: () => { S3D.light(HOME.S, 'G2', { p: [0.4, 0.85, -1.85], c: [0.7, 0.68, 0.64], r: 2.0 });   // a modest local light on the bag
       const g = S3D.pool(HOME.S, 'p30 book', () => { const g = S3D.group([0, 0, 0]);
        S3D.box(0.17, 0.24, 0.045, '#3A3B41', [0, 0.12, 0], { parent: g });
        S3D.plane(0.15, 0.22, '#ffffff', [0, 0.12, 0.024], { parent: g, map: canvasTex('p30-book', 150, 220, (q, W, H) => {
          q.fillStyle = '#3A3B41'; q.fillRect(0, 0, W, H); q.strokeStyle = '#9A968F'; q.lineWidth = 6; q.lineCap = 'round';
          q.beginPath(); q.arc(W / 2, H * 0.5, W * 0.26, Math.PI, 0); q.stroke();                       // a headphones mark: an audiobook
          q.fillStyle = '#9A968F'; q.fillRect(W * 0.2, H * 0.48, W * 0.12, H * 0.16); q.fillRect(W * 0.68, H * 0.48, W * 0.12, H * 0.16);
          q.fillRect(W * 0.2, H * 0.8, W * 0.6, 5); }) });
        return g; });
      g.position.set(bp[0], bp[1], bp[2]); g.rotation.set(0, -0.15, 0); },
    front: () => {                  // a small hand pinches the book's TOP edge (its face stays clear), a fitted graphite sleeve curving in from top right
      const top = S3D.toScreen([bp[0], bp[1] + 0.225, bp[2] + 0.025]), size = S3D.ppm([bp[0], bp[1] + 0.2, bp[2]]) * 0.065;
      const off = t < rel ? 0 : p30_sm(clamp((t - rel) / 0.6)); if (off >= 1) return;
      const ang = Math.PI * 0.6, dx = Math.cos(ang), dy = Math.sin(ang), gx = top[0] + off * size * 7, gy = top[1] - off * size * 8;
      X.save(); X.globalAlpha = 0; const m = HAND({ x: 0, y: 0, ang, size, thumb: 1, shape: 'grip', t }); X.restore();   // measure the grip point
      const gp = (m && m.grip) || [dx * size * 1.2, dy * size * 1.2], wx = gx - gp[0], wy = gy - gp[1];   // the wrist: the grip lands on the top edge
      const ex = wx - dx * size * 3.2 + size * 0.9, ey = wy - dy * size * 3.2 + size * 0.2;          // the elbow, bent out to the right
      const sx = ex + size * 5, sy = ey - size * 5;                                                  // on toward the shoulder, off frame
      X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
      const path = [[sx, sy], [ex + size * 0.5, ey - size * 0.5], [ex, ey], [(ex + wx) / 2 + size * 0.15, (ey + wy) / 2], [wx, wy]], wd = [1.9, 1.7, 1.5, 1.2, 0.95];
      const side = k => path.map(([x, y], i) => { const [ax, ay] = path[Math.max(0, i - 1)], [bx, by] = path[Math.min(4, i + 1)], l = Math.hypot(bx - ax, by - ay) || 1;
        return [x - (by - ay) / l * size * wd[i] / 2 * k, y + (bx - ax) / l * size * wd[i] / 2 * k]; });
      const L = side(1), Rr = side(-1).reverse();
      X.beginPath(); X.moveTo(L[0][0], L[0][1]); for (let i = 1; i < 5; i++) X.lineTo(L[i][0], L[i][1]); for (const [x, y] of Rr) X.lineTo(x, y); X.closePath();
      X.fillStyle = '#2E2F35'; X.fill(); X.strokeStyle = '#141519'; X.lineWidth = Math.max(1.5, size * 0.06); X.stroke();   // a fitted sleeve that bends at the elbow; dark edge, never pale
      X.strokeStyle = 'rgba(200,196,188,0.18)'; X.lineWidth = Math.max(1, size * 0.03); X.beginPath(); X.moveTo(ex - size * 0.2, ey + size * 0.15); X.lineTo(ex + size * 0.35, ey - size * 0.25); X.stroke();   // the elbow crease
      X.restore();
      HAND({ x: wx, y: wy, ang, size, thumb: 1, shape: t < rel ? 'grip' : 'open', sleeve: '#2E2F35', sleeveFit: true, sleeveLen: 0.5, t }); } });
});

VIEW('h2_steady', (t, V) => {        // gym: glide along the long calendar over the lockers; one tally a week, unbroken; green check on "months"
  const T = p30_T(), c = S3D.keys(t, [[V.t, P30_C.calA], [T.months + 0.1, P30_C.calB], [V.t1, S3D.push(P30_C.calB, 1, 0.04)]]);
  p30_gym(t, c, { area: 'lockers', belt: 0, props: () => p30_calendar(), front: () => p30_calChalk(t) });
});

VIEW('h2_nudge', (t, V) => {         // the room, close on the reward pan: a small weight drops on on "nudge", another on "add up"; the beam lifts a hair each
  const T = p30_T();
  let c = S3D.keys(t, [[V.t, P30_C.nudgeA], [V.t1, S3D.push(P30_C.nudgeA, 1, 0.1)]]);
  c = S3D.pulse(c, t, T.nudge, 0.035); c = S3D.pulse(c, t, T.add, 0.035);
  p30_room(t, c);
});

SHOT('p30', {
  plan(S) {
    const T = p30_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.05, 'short-wind-swoosh', 0.08);             // the orbit
    sfx(T.listen, 'keys-lock-door', 0.18);                    // the cabinet unlocks
    // swoosh cut 10 Dec: sfx(T.only + 0.1, 'whoosh-air', 0.08);                    // the glide to the machines
    sfx(T.and - 0.25, 'creak-door-wind', 0.12);               // the door swings
    sfx(T.more + 0.05, 'creak-door-wind', 0.1);
    sfx(T.showed + 0.05, 'creak-door-wind', 0.1);
    sfx(T.and, 'chalk-tick', 0.14);                          // the tally rows
    sfx(T.more, 'chalk-line', 0.12);
    sfx(T.faded + 0.15, 'chalk-line', 0.08);
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.later, 'whoosh-transition', 0.08);                  // the crane up the block
    sfx(T.save + 0.1, 'coin-bag-touch', 0.18);                // the audiobook set down
    sfx(T.effect, 'chalk-tick', 0.16);                       // the long tally line
    sfx(T.nudge, 'metal-tap-pin', 0.3);                       // the two small weights land
    sfx(T.add, 'metal-tap-pin', 0.3);
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
