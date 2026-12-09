// p47 (paragraph 47, the last scene): "Your brain will always do the math. You just get to choose what goes on the scale."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function per place.
// Views: x_final_room (wide, front-on, slow pull out: the room, the lamp, the scale as p46 left it; the beam settles level on "math")
// -> x_final (from the street: start close through the lit window on him at the desk, writing, the kitchen doorway and the dishes in the
// sink beyond; pull out and crane down through the window frame to the block; a pulse on "scale"; iris-out to black on the window).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p47_t = null;
function p47_T() {
  if (p47_t) return p47_t;
  const sh = TL.shots.find(s => s.id === 'p47'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  return (p47_t = { t0: sh.t0, t1: sh.t1, brain: w('brain'), always: w('always'), math: w('math'), you: w('You'), choose: w('choose'),
    goes: w('goes'), scale: w('scale') });
}
const p47_sm = u => u * u * (3 - 2 * u);

// ---------- 2. the room (one world function): exactly as p46 ended (its packs/p46.notes.md "Ended") ----------
const P47_SHAPES = ['cup', 'earbud', 'bell', 'tally', 'page'];   // = P46_SHAPES
const P47_S = 0.48;                                               // = P46_S
// = p46's FINAL slots (p46_slots after "built": squared up, both hops landed), in U = RS.WU x 0.48: [x, y, lying]
// bottom up: cup at the pan centre, the tally lying across its rim, the page on the tally, the bell on the page, the earbud on the bell's crown
const P47_SLOT = [[0, 0, 0], [0, 150, 0], [0, 86, 0], [38, 66, 1], [0, 74, 0]];
function p47_tip(t) {                         // p46 ends at -0.04; on "math" the beam settles to level with a small damped rock
  const T = p47_T(), d = t - T.math;
  return d <= 0 ? -0.04 : -0.04 * Math.exp(-d * 4) + 0.025 * Math.exp(-d * 3.5) * Math.sin(d * 11);
}
function p47_left() {                         // = p43 / p46's cost pan; 'strain' x now plain white chalk
  return [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },
    { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: CN.chalk }];
}
function p47_tower(t) {                       // the five weights on the reward pan: p46's tower exactly (p46_put: same pose, same lying tally)
  const R = ROOM.pans(p47_tip(t)).R.p, U = RS.WU * P47_S;
  P47_SLOT.forEach(([x, y, lie], i) => {
    ROOM.weight([R[0] + x * U, R[1] + y * U, 0.02], P47_S, { shape: P47_SHAPES[i], hook: false, key: 'p47w' + i, rotY: 0, shadow: !lie });
    if (lie) S3D.pool(ROOM.S || S3D.cur, 'wt:p47w' + i, () => null).rotation.set(0, 0, Math.PI / 2);
  });
}
function p47_room(t, cam) {
  const T = p47_T(), dimU = p47_sm(clamp((t - T.t0) / 2.1));
  PLACES.room(t, { cam, window: 0.55 - 0.15 * dimU, dial: false, tip: p47_tip(t), left: p47_left(), right: [],
    leftGlow: 0.03, rightGlow: 0.42, farDim: 1, rack: { used: 5 },
    props: () => { p47_tower(t);
      S3D.light(ROOM.S, 'L2', { p: [3.2, 2.2, RS.zb + 1.0], c: [0.98, 0.96, 0.92], r: 3.0 }); } });   // = p46's modest rack light (0.7)
}

// ---------- 3. the street (one world function): p01 / p45's block of flats, the one lit window, him writing at the desk ----------
// the kitchen niche beyond his doorway (places_home street build: doorway x +0.25..+0.95 of the window centre, back wall z -3.7, niche
// back z -5.1, counter top RF + 0.9 at x +0.2..+1.4, z -5.1..-4.6): a backsplash, a sink with a tap, a wall cupboard with a cold
// under-cabinet strip (the L3 light sits just under it), and p45's five plates: three stacked in the sink, two leaning on the backsplash
// face-on (so "plates" reads at this distance). Built once in the street set (pool), group origin = [window centre x, his floor, 0].
function p47_sink() {
  S3D.pool(STREET.S, 'p47 sink', () => { const g = S3D.group([P47_W.x, P47_W.y, 0]), o = (idg, x = {}) => ({ parent: g, idg, ...x });
    S3D.plane(1.1, 0.68, '#5C6168', [0.8, 1.24, -5.08], o('p47spl'));                                        // the backsplash (pale, cold)
    S3D.box(0.58, 0.03, 0.4, '#70737A', [0.7, 0.915, -4.84], o('p47rim'));                                    // the sink's rim
    S3D.plane(0.48, 0.3, '#18191C', [0.7, 0.932, -4.84], o('p47bas', { rot: [-Math.PI / 2, 0, 0] }));        // the basin (dark)
    S3D.cyl(0.016, 0.02, 0.3, '#8A8D93', [0.43, 1.08, -5.01], o('p47tap', { seg: 12 }));                       // the tap (left end of the sink): post
    S3D.box(0.035, 0.03, 0.17, '#8A8D93', [0.43, 1.225, -4.94], o('p47tap'));                                 //          spout
    S3D.box(1.12, 0.5, 0.34, '#3A3B41', [0.8, 1.86, -4.93], o('p47cab'));                                     // the wall cupboard
    S3D.box(0.8, 0.02, 0.04, '#9AA2AC', [0.8, 1.6, -4.82], o('p47strip', { emit: true, noInk: true }));      // its cold strip light (grey, not white)
    // p45's five plates standing in the sink in one overlapping row, each leaning back, face-on: a row of plate rims reads as "dishes"
    // (a flat stack is edge-on and dark from the street; two lone discs either side of the tap read as ears)
    for (let i = 0; i < 5; i++) S3D.cyl(0.12, 0.12, 0.02, i % 2 ? '#9A968F' : '#A8A49C', [0.54 + 0.075 * i, 1.04, -4.98 + 0.05 * i],
      o('p47pl' + i, { seg: 28, rot: [Math.PI / 2 - 0.3, 0, 0.06 * (2 - i)] }));
    return g; });
}
function p47_street(t, cam, o = {}) {
  const T = p47_T(), P = STREET.at.window.p;
  PLACES.street(t, { cam, lit: 'one', dishes: 0, lamp: 0.75,          // the place's flat dish discs off: p47_sink draws p45's five plates readable
    props: () => p47_sink(),
    inside: () => S3D.person('hero', HERO, [P[0] + 0.1, P[1], P[2] + 0.05], { t, pose: 'typing', tap: 4, look: 0, lookY: 0.5, brow: 0.3, lid: 0.55 }),
    behind: () => S3D.light(STREET.S, 'L3', { p: [P47_W.x + 0.62, P47_W.y + 1.55, -4.45], c: RGB('#C9D2DB', 1.6 * buzz(t, 47)), r: 1.7 }),   // the kitchen beyond: its cold under-cabinet light on the sink
    front: () => { if (t > o.iris0) { const c = S3D.toScreen([P47_W.x, P47_W.y + 1.52, 0]); if (c) S3D.iris(t, o.iris0, o.irisD, [c[0], c[1]]); } } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P47_W = { get x() { return (STREET.room.x0 + STREET.room.x1) / 2; }, get y() { return STREET.room.y; } };   // the hero's window centre x, his floor
const P47_SC = () => ({                   // street cameras from the RIGHT of the window: the cross bar clears his face and the kitchen doorway (dishes) shows right of him (parallax)
  in: cam3([P47_W.x + 0.4, P47_W.y + 1.75, 3.6], [P47_W.x + 0.15, P47_W.y + 1.05, -1.6], 34, { range: 1.6 }),          // close: the window frames him, the doorway beyond
  mid: cam3([P47_W.x + 2.0, P47_W.y + 2.6, 10], [P47_W.x + 0.2, P47_W.y + 1.2, -1.0], 26, { focus: 11.2, range: 3 }),   // pulled out: the window in the wall
  out: cam3([P47_W.x + 1.5, P47_W.y - 1.5, 15], [P47_W.x + 0.2, P47_W.y + 0.9, -1.0], 21, { focus: 16, range: 5, haze: 0.15 }),   // the block, the one lit window (inside the facade)
});
const P47_C = {
  rmA: cam3([0, 1.68, 4.5], [0, 1.42, -0.6], 44, { range: 2.6 }),                                // front-on, close in on the scale
  rmB: cam3([0, 1.8, 6.4], [0, 1.45, -0.6], 44, { range: 3.2 }),                                 // = ROOM.at.wide: the room, the lamp, the scale: the room, the lamp, the scale
  winC: cam3([-0.8, 10.55, 12.4], [-1.25, 9.9, -1.0], 21, { focus: 13.4, range: 3 }),             // = p01 winC: the lit window framing him
  winB: cam3([-0.55, 6.6, 16], [-1.2, 9.9, -0.6], 31, { focus: 16.5, range: 5, haze: 0.15 }),     // = p01 winB: craned down, the block
};

// ---------- 5. views ----------
VIEW('x_final_room', (t, V) => {      // wide, front-on, slow pull out; the beam settles level on "math" (a small pulse)
  const T = p47_T();
  let c = S3D.keys(t, [[V.t, P47_C.rmA], [V.t1, P47_C.rmB, 'out']]);
  c = S3D.pulse(c, t, T.math, 0.02);
  p47_room(t, c);
});
VIEW('x_final', (t, V) => {           // through the window: him writing, the dishes beyond; pull out through the frame, iris-out on the window
  const T = p47_T(), C = P47_SC();
  let c = S3D.keys(t, [[V.t, C.in], [T.choose + 0.1, S3D.push(C.in, 1, -0.08), 'lin'], [T.scale + 0.6, C.mid], [V.t1 - 0.3, C.out]]);
  c = S3D.pulse(c, t, T.scale, 0.03);
  p47_street(t, c, { iris0: V.t1 - 0.75, irisD: 0.7 });
});

SHOT('p47', {
  plan(S) {
    const T = p47_T();
    sfx(T.math, 'creak-ship-hull', 0.08);                    // the beam settles level
    sfx(T.you + 0.05, 'keyboard-typing', 0.08);              // him writing, seen through the window
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
