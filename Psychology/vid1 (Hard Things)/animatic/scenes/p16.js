// p16 (paragraph 16, the battery myth): "And here's what's missing from this room: a fuel tank. For years, the popular idea was that
// willpower worked like a battery, and every act of self-control drained it. Then dozens of labs ran large, careful repeats, and the
// effect shrank to almost nothing. Your willpower probably isn't running dry. A leading explanation for why you give up is the scale in
// front of you."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function per place.
// Room state from the CONTINUITY ledger (p16-p17): scale tipped to cost (p14's load on the left pan, p15's 'your side' weight on the
// reward pan), window lit, string off right, dial under the pivot (from p15). The EMPTY CORNER = the back wall's right end (wallR over
// the hidden rack strip): a dashed chalk tank outline + 'fuel tank' amber ? (wallR), the chalk battery 'willpower' below it (rack strip).
// Views: m_no_tank (glide right along the back wall to the empty corner; tank outline draws on "a fuel tank") -> m_battery (crane down
// to the battery: it draws on "popular idea", 'willpower' on its word, bars pop on "battery") -> m_drain (insert: bars wipe one per
// phrase, chalk dust falls) -> r_benches (lab hall dolly: people at every table on the same small test; the test blocks hop in a ripple
// on "repeats"; tallies run along the end board from "dozens") -> m_shrink (crash zoom; the battery shrinks to a dot, red ✗ on
// "nothing") -> r_hero_steady (home desk: the hero typing, steady; sits up on "isn't running dry") -> m_scale_front (wide push on the
// scale; the beam dips on "give up") -> m_beam (low close on the beam, tipped to cost; it rocks on "scale").

// ---------- 1. word times (asked of the engine) ----------
let p16_t = null;
function p16_T() {
  if (p16_t) return p16_t;
  const sh = TL.shots.find(s => s.id === 'p16'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, missing: w('missing'), fuel: w('fuel tank'), tank: w('tank'), years: w('For years'), idea: w('popular idea'),
    will: w('willpower'), battery: w('battery'), every: w('every act'), act: w('act of'), self: w('self-control'), drained: w('drained'),
    dozens: w('dozens'), labs: w('labs'), large: w('large'), careful: w('careful'), repeats: w('repeats'), effect: w('effect'), shrank: w('shrank'),
    nothing: w('nothing'), your: w('Your willpower'), isnt: w("isn't running"), dry: w('dry'), leading: w('leading'), give: w('give up'),
    scale: w('scale in'), front: w('front of you') };
  T.wipes = [T.every, T.act, T.self, T.drained];        // bars wipe right to left, one per phrase
  return (p16_t = T);
}

// ---------- 2. the room ----------
const P16_TIP0 = -0.84, P16_TIP1 = -0.96;              // tipped to cost: p15 ends at -0.84 (its 'your side' weight eased the slam)
const P16_LOAD = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'strain', s: 0.42, size: 28, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
const P16_RIGHT = [{ shape: 'block', label: 'your side', s: 0.8, key: 'p15ys' }];   // p15's weight, same size and key
function p16_tip(t) {
  const T = p16_T(); let tip = P16_TIP0;
  const d = t - T.give; if (d > 0) tip = lerp(P16_TIP0, P16_TIP1, spring(d * 1.6));          // "give up": the beam dips further to cost
  const r = t - T.scale; if (r > 0) tip += 0.035 * Math.sin(14 * r) * Math.exp(-4 * r);      // "the scale": it rocks once
  return tip;
}
// the battery, in the rack strip's (u, v), scaled by k round its centre
const P16_B = { u0: 0.12, u1: 0.72, v0: 0.15, v1: 0.85, cu: 0.445, cv: 0.5 };
function p16_k(t) { const T = p16_T(), a = T.shrank - 0.05, b = T.nothing - 0.12; return t < a ? 1 : lerp(1, 0.035, ease(clamp((t - a) / (b - a)))); }
function p16_battery(t) {
  const T = p16_T(), S = ROOM.S, sf = S3D.surf(S, 'rack'), k = p16_k(t), B = P16_B;
  if (!sf || faceA(sf) <= 0 || t < T.years + 0.3) return;
  const P = (u, v) => sf.at(B.cu + (u - B.cu) * k, B.cv + (v - B.cv) * k), lw = Math.max(2.5, sf.size(0.028) * k);
  if (k > 0.08) {
    chalkLine([P(B.u0, B.v0), P(B.u1, B.v0), P(B.u1, B.v1), P(B.u0, B.v1), P(B.u0, B.v0)], lw, CN.chalk, { t0: T.years + 0.3, dur: 0.8, check: false });
    chalkLine([P(B.u1, 0.38), P(B.u1 + 0.05, 0.38), P(B.u1 + 0.05, 0.62), P(B.u1, 0.62)], lw, CN.chalk, { t0: T.idea + 0.62, dur: 0.15, check: false });
    if (k > 0.3 && t >= T.will - 0.05) { const [x, y] = P(B.cu, 0.33), size = sf.size(0.13) * k;
      chalkText(null, 'willpower', x, y + size * 0.3, size, { align: 'center', col: CN.chalk, t0: T.will - 0.05, name: 'p16 willpower', check: k > 0.99 }); }
    for (let i = 0; i < 4; i++) p16_bar(t, P, i, k, lw);
  } else {   // a dot, then the red ✗ on "nothing"
    const [x, y] = P(B.cu, B.cv); X.fillStyle = CN.chalk; X.beginPath(); X.arc(x, y, Math.max(4, sf.size(0.03)), 0, Math.PI * 2); X.fill();
  }
  if (t >= T.nothing) { const [x, y] = sf.at(B.cu + 0.09, B.cv); chalkMark('✗', x, y, sf.size(0.16), RED, { t0: T.nothing, dur: 0.22, check: false }); }
}
function p16_bar(t, P, i, k, lw) {
  const T = p16_T(), tp = T.battery + 0.1 * i, tw = T.wipes[3 - i]; if (t < tp) return;
  const bw = (0.52 - 3 * 0.03) / 4, u0 = 0.16 + i * (bw + 0.03), u1 = u0 + bw, v0 = 0.5, v1 = 0.78;
  const pop = Math.min(1.12, spring((t - tp) / 0.25)), keep = 1 - clamp((t - tw) / 0.28);
  const a = P(u0, v0), b = P(u1, v1), x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), yT = Math.min(a[1], b[1]), yB = Math.max(a[1], b[1]), h = yB - yT;
  if (keep < 1) { X.fillStyle = 'rgba(170,166,158,0.1)'; X.fillRect(x0, yT, x1 - x0, h); }   // the smudge left behind
  if (keep > 0) { const top = yB - h * pop * keep;
    X.save(); X.beginPath(); X.rect(x0 - lw, top - lw, x1 - x0 + 2 * lw, yB - top + 2 * lw); X.clip();
    for (let j = 0; j < 6; j++) { const x = lerp(x0 + lw, x1 - lw, j / 5); chalkLine([[x, yB - h * pop], [x, yB]], lw * 0.9, CN.chalk, { check: false }); }
    chalkLine([[x0, yB - h * pop], [x1, yB - h * pop], [x1, yB], [x0, yB], [x0, yB - h * pop]], lw * 0.8, CN.chalk, { check: false });
    X.restore(); }
  const d = t - tw; if (d > 0 && d < 1.1 && k > 0.5) {     // chalk dust falling from the wiped bar
    for (let n = 0; n < 16; n++) { const x = x0 + (x1 - x0) * rnd(i * 40 + n + 1) + (rnd(n + 7) - 0.5) * 6, y = yT + h * (0.2 + 0.8 * rnd(n + 13)) + d * (60 + 140 * rnd(n + 3)) + 160 * d * d;
      X.fillStyle = `rgba(200,196,188,${0.6 * (1 - d / 1.1)})`; X.fillRect(x, y, 3, 3); } }
}
// the tank outline (dashed, plain chalk) where a tank would hang, and 'fuel tank' amber ?, on wallR's right end
function p16_tank(t, ck) {
  const T = p16_T(), S = ROOM.S, sf = S3D.surf(S, 'wallR'); if (!sf || faceA(sf) <= 0) return;
  const u0 = 0.47, u1 = 0.93, v0 = 0.14, v1 = 0.6, r = (v1 - v0) / 2 * 1.15 / 2.7, pts = [];   // a stadium (rounded ends), r in u-units
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + Math.PI * i / 12; pts.push(sf.at(u1 - r + Math.cos(a) * r, (v0 + v1) / 2 + Math.sin(a) * (v1 - v0) / 2)); }
  for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 + Math.PI * i / 12; pts.push(sf.at(u0 + r + Math.cos(a) * r, (v0 + v1) / 2 + Math.sin(a) * (v1 - v0) / 2)); }
  pts.push(pts[0]); const lw = sf.size(0.026), t0 = T.fuel - 0.75;   // the outline starts on "this room:" so the glide never crosses bare wall
  chalkLine(pts, lw, CN.chalk, { t0, dur: 0.9, dash: [sf.size(0.07), sf.size(0.05)], check: false });
  for (const u of [u0 + 0.1, u1 - 0.1]) chalkLine([sf.at(u, v0), sf.at(u, 0.04)], lw * 0.8, CN.chalk, { t0: t0 + 0.85, dur: 0.15, dash: [sf.size(0.04), sf.size(0.04)], check: false });   // the empty hangers
  surfText(S, 'wallR', 'fuel tank', 0.66, 0.77, 0.13, { col: CN.chalkW, t0: T.fuel, name: 'p16 fuel tank', check: !!ck,
    after: (b, sf2) => chalkMark('?', b.x1 + sf2.size(0.1), (b.y0 + b.y1) / 2, sf2.size(0.17), AMBER, { t0: T.tank + 0.35, dur: 0.22, check: false }) });
}
function p16_wall(t, o = {}) {
  const S = ROOM.S;
  surfText(S, 'wallR', 'later', 0.16, 0.22, 0.13, { wipe: [0, 0.01], check: false, name: 'p16 later' });       // p13's word, wiped
  surfText(S, 'wallL', 'certain', 0.8, 0.3, 0.2, { wipe: [0, 0.01], check: false, name: 'p16 certain' });       // p14's word, wiped
  p16_tank(t, o.tankCheck); p16_battery(t);
}
function p16_room(t, cam, o = {}) {
  PLACES.room(t, { cam, window: 1, dial: 0.3, rack: false, tip: p16_tip(t), left: P16_LOAD, right: P16_RIGHT,
    props: () => { if (o.corner) S3D.light(ROOM.S, 'G2', { p: [3.1, 1.9, -1.3], c: RGB('#E8E4DA', o.corner), r: 2.4 });
      if (o.wall) S3D.light(ROOM.S, 'G', { p: [1.6, 1.9, -1.2], c: RGB('#E8E4DA', o.wall), r: 2.6 }); },   // a modest wash along the back wall   // a modest pool on the corner
    rightFace: o.rightFace ?? (o.corner !== undefined ? { text: 'reward', mark: '✓', col: GREEN, check: false } : undefined), back: () => p16_wall(t, o) });
}

// ---------- 3. the lab: people at every table, the same small test in front of each ----------
const P16_LAB = [[0, 2, 'bun'], [0, 3, 'crop'], [1, 0, 'side'], [1, 1, 'cap'], [1, 2, 'crop'], [1, 3, 'bun'], [1, 4, 'side'], [1, 5, 'cap'],
  [2, 0, 'crop'], [2, 1, 'bun'], [2, 2, 'side'], [2, 3, 'cap'], [2, 4, 'crop'], [2, 5, 'bun']];
const P16_TOPS = ['#3A3B41', '#44454B', '#34353B', '#3E3F45', '#36373D', '#404147'];
function p16_hop(t, n) { const T = p16_T(), th = T.repeats - 0.25 + 0.06 * n, d = t - th; return d > 0 && d < 0.3 ? Math.sin(d / 0.3 * Math.PI) : 0; }
function p16_labProps(t) {
  const S = LAB.S;
  S3D.pool(S, 'p16papers', () => { const g = S3D.group([0, 0, 0]);
    P16_LAB.forEach(([row, i], n) => { const x = LAB.at.seat(row, i).p[0], z = LAB_ROWS[row] - 0.16;
      S3D.plane(0.3, 0.22, '#8E8B84', [x - 0.08, 0.763, z], { rot: [-Math.PI / 2, 0, 0.1 * (n % 3 - 1)], parent: g, idg: 'p16pp' + n }); });
    return g; });
  P16_LAB.forEach(([row, i], n) => { const x = LAB.at.seat(row, i).p[0], z = LAB_ROWS[row] - 0.1;
    const c = S3D.pool(S, 'p16cube' + n, () => S3D.box(0.09, 0.09, 0.09, '#D8D4CC', [0, 0, 0], { idg: 'p16cube' + n }));
    c.position.set(x + 0.16, 0.805 + 0.09 * p16_hop(t, n), z); c.rotation.y = 0.4 + 0.6 * p16_hop(t, n); });
}
function p16_labPeople(t) {
  P16_LAB.forEach(([row, i, hair], n) => { const h = p16_hop(t, n);
    S3D.person('p16_lab' + n, OTHER, LAB.at.seat(row, i).p, { t, hair, top: P16_TOPS[n % 6], light: i < 3 ? 1 : -1, pose: 'typing', tap: 4 + (n % 4),
      lookY: 0.55 - 0.35 * h, lid: 0.55, brow: 0.2 }); });
}
function p16_labBoard(t) {   // tallies run along the end board from "dozens": the repeats, counted (marks, not numbers)
  const T = p16_T(); LAB.write('board', () => { const sf = LAB.surf.board; if (!sf || faceA(sf) <= 0) return;
    const [x, y] = sf.at(0.14, 0.42); chalkTally(x, y, sf.size(0.26), 20, CN.chalk, { t0: T.dozens, per: 0.1 }); });
}

// ---------- 4. home: the hero at the desk, steady ----------
function p16_calendar() {     // shared HOME.calChalk: p03's smear, 'fri', the Friday ring, p14's 'weak' red strike + ✗ (fully written)
  HOME.calChalk(0, { weak: true });
}
function p16_hero(t) {
  const T = p16_T(), up = ease(clamp((t - T.isnt) / 0.4));
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose: 'typing', tap: 6, lean: lerp(0.07, -0.02, up), look: 0, lookY: lerp(0.4, 0.15, up),
    brow: 'flat', lid: lerp(0.5, 0.4, up), mouth: 0.05 });
}
function p16_home(t, cam) { PLACES.home(t, { area: 'desk', cam, lamp: 1, behind: () => p16_hero(t), back: () => p16_calendar() }); }

// ---------- 5. cameras (metres; never looking down more than 35 deg) ----------
const P16_C = {
  tankA: cam3([0.3, 1.8, 2.6], [1.3, 1.95, -2.4], 44, { range: 3.0 }),         // the right pan and string, the back wall beyond
  tankB: cam3([2.0, 1.9, 2.0], [2.9, 2.3, -2.4], 44, { range: 3.0 }),           // the empty corner (wallR + the bare strip), the reward pan at frame left
  tankC: cam3([2.15, 1.9, 1.6], [2.95, 2.3, -2.4], 43, { range: 3.0 }),
  batA: cam3([3.3, 2.2, 0.2], [3.4, 2.45, -2.4], 40, { range: 2.5 }),          // the tank, then crane down to the battery
  batB: cam3([3.03, 1.6, -0.45], [3.03, 1.55, -2.4], 40, { range: 1.5 }),
  batC: cam3([3.03, 1.58, -0.65], [3.03, 1.55, -2.4], 40, { range: 1.5 }),
  drainA: cam3([3.0, 1.56, -0.85], [3.03, 1.54, -2.4], 40, { range: 1.2 }),
  drainB: cam3([3.06, 1.5, -1.0], [3.03, 1.52, -2.4], 40, { range: 1.2 }),
  labA: cam3([0.45, 1.75, 6.4], [0, 0.75, -4.5], 40, { range: 5, haze: 0.15 }),   // tilted down: the strip diffusers stay out of frame
  labB: cam3([0.3, 1.6, 4.6], [0, 0.85, -4.5], 38, { range: 5, haze: 0.15 }),
  shrinkA: cam3([3.03, 1.62, -0.2], [3.03, 1.55, -2.4], 42, { range: 1.6 }),
  shrinkB: cam3([3.03, 1.58, -0.4], [3.03, 1.55, -2.4], 42, { range: 1.6 }),
  heroA: cam3([4.3, 1.85, -1.2], [6.4, 1.0, -1.5], 36, { range: 1.5 }),
  heroB: cam3([4.6, 1.8, -1.25], [6.4, 1.0, -1.5], 34, { range: 1.5 }),
  shrinkC: cam3([2.4, 2.0, 0.9], [3.03, 2.2, -2.4], 48, { range: 3.0 }),   // pulled back: the tank outline above, the dot + red ✗ below
  front: cam3([0.25, 1.75, 6.2], [0, 1.5, 0], 42, { range: 3.0 }),
  beamA: cam3([-0.2, 1.15, 3.3], [-0.5, 1.35, 0], 42, { range: 1.8 }),
  beamB: cam3([0.2, 1.1, 2.8], [-0.4, 1.35, 0], 40, { range: 1.8 }),
};

// ---------- 6. views ----------
VIEW('m_no_tank', (t, V) => {       // glide right along the back wall to the empty corner; the dashed tank outline + 'fuel tank' ? draw on "a fuel tank"
  const T = p16_T(), c = S3D.keys(t, [[V.t, P16_C.tankA], [T.fuel - 0.7, P16_C.tankB], [V.t1, P16_C.tankC]]);
  p16_room(t, c, { corner: 0.3 + 0.2 * ease(clamp((t - V.t) / 1.5)), wall: 0.4, tankCheck: t > T.fuel, rightFace: { text: 'reward', mark: '✓', col: GREEN, check: false } });
});
VIEW('m_battery', (t, V) => {       // crane down from the tank outline to the bare strip: the battery draws on "popular idea", 'willpower', bars pop on "battery"
  const T = p16_T(); let c = S3D.keys(t, [[V.t, P16_C.batA], [T.years + 0.45, P16_C.batB, 'out'], [V.t1, P16_C.batC]]);
  c = S3D.pulse(c, t, T.battery, 0.05);
  p16_room(t, c, { corner: 0.5, wall: 0.3 });
});
VIEW('m_drain', (t, V) => {         // insert: the bars wipe one by one (right to left), chalk dust falling
  const c = S3D.keys(t, [[V.t, P16_C.drainA], [V.t1, P16_C.drainB]]);
  p16_room(t, c, { corner: 0.5, wall: 0.3 });
});
VIEW('r_benches', (t, V) => {       // the lab hall: dolly down the aisle; everyone on the same small test; the blocks hop in a ripple on "repeats"
  const T = p16_T(); let c = S3D.keys(t, [[V.t, P16_C.labA], [V.t1, P16_C.labB]]); c = S3D.pulse(c, t, T.large, 0.04);
  PLACES.lab(t, { area: 'hall', cam: c, strips: 0.8, props: () => p16_labProps(t), cast: () => p16_labPeople(t), back: () => p16_labBoard(t) });
});
VIEW('m_shrink', (t, V) => { const T = p16_T();      // crash zoom on the drained battery; it shrinks to a dot on "shrank", red ✗ on "nothing"
  let c = S3D.keys(t, [[V.t, P16_C.shrinkA], [T.shrank + 0.35, P16_C.shrinkB], [V.t1 - 0.1, P16_C.shrinkC]]); c = S3D.crash(c, t, V.t + 0.04, 1.45, 0.22);
  p16_room(t, c, { corner: 0.55, wall: 0.3 });
});
VIEW('r_hero_steady', (t, V) => {   // home: the hero typing at the desk, steady; sits up a little on "isn't running dry"
  const c = S3D.keys(t, [[V.t, P16_C.heroA], [V.t1, P16_C.heroB]]);
  p16_home(t, c);
});
VIEW('m_scale_front', (t, V) => {   // the scale, front on, pushing in; the beam dips further to cost on "give up"
  const T = p16_T(); let c = S3D.push(P16_C.front, ease(V.u), 0.22); c = S3D.pulse(c, t, T.give, 0.03);
  p16_room(t, c, { tankCheck: true });
});
VIEW('m_beam', (t, V) => {          // low close on the beam, tipped toward cost; a small orbit right + push; it rocks on "the scale"
  const c = S3D.keys(t, [[V.t, P16_C.beamA], [V.t1, P16_C.beamB]]);
  p16_room(t, c);
});

SHOT('p16', {
  plan(S) {
    const T = p16_T();
    // swoosh cut 10 Dec: sfx(T.missing - 0.2, 'short-wind-swoosh', 0.12);        // the glide along the wall
    sfx(T.fuel - 0.7, 'chalk-line', 0.2);                 // the tank outline + 'fuel tank'
    sfx(T.years + 0.3, 'chalk-line', 0.2);                 // the battery draws
    sfx(T.will - 0.05, 'chalk-word', 0.16);                // 'willpower'
    for (let i = 0; i < 4; i++) sfx(T.battery + 0.1 * i, 'pop-bubble', 0.09);   // the bars pop in
    T.wipes.forEach(tw => sfx(tw, 'paper-slide', 0.12));    // each bar wiped
    sfx(T.labs - 0.2, 'papers-moving', 0.12);               // the lab at work
    sfx(T.dozens, 'chalk-tick', 0.14);                     // tallies on the board
    sfx(T.repeats - 0.25, 'key-single', 0.1);               // the test blocks hop
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.effect - 0.38, 'quick-swoosh-accent', 0.3);       // the crash zoom
    // swoosh cut 10 Dec: sfx(T.shrank, 'whoosh-air', 0.14);                      // the battery shrinks
    sfx(T.nothing, 'chalk-line', 0.28);                    // the red ✗
    sfx(T.your - 0.05, 'keyboard-typing', 0.14);            // the hero typing
    sfx(T.give, 'metal-tap-pin', 0.16);                     // the beam dips
    sfx(T.scale, 'metal-tap-pin', 0.12);                    // the beam rocks
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
