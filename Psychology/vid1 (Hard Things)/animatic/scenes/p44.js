// p44 (paragraph 44): "Back to that kitchen."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function (p44_home).
// View: x_kitchen (home kitchen, the same Sunday night, calmer): the cold open's own wide (p02 P02_C.wide1, front on) mirrored:
// the dishes are back in the sink, the tap drips, fewer plates on the rack, the fridge door still carries p31-p33's plan, the clock
// a few minutes short of eight (p45 hits eight). The hero stands where he stood with hands on hips in p02 c_spotless, now hands in
// pockets: on "Back" he side-eyes the dishes (left, the temptation side); on "kitchen" a small zoom pulse and he turns his head right,
// toward the doorway and the desk (the hard thing). A slow push in through the whole view.

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p44_t = null;
function p44_T() {
  if (p44_t) return p44_t;
  const sh = TL.shots.find(s => s.id === 'p44'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  return (p44_t = { t0: sh.t0, t1: sh.t1, back: w('Back'), kitchen: w('kitchen') });
}

// ---------- 2. home (one world function of t): the kitchen as in the cold open, dishes back in the sink ----------
const P44_POOL = [-3.0, 1.6, -1.5];        // p33's modest warm pool in front of the fridge, above eye level (never in frame)
function p44_door() {                       // the fridge door, carried exactly from p31-p33 (positions and sizes from p33.js's code)
  const off = { check: false };
  HOME.tally('fridge', 0.5, 0.17, 0.15, 3, CN.chalkW, { name: 'p44 tally', ...off });
  HOME.text('fridge', 'decide the “when”', 0.5, 0.36, 0.08, { name: 'p44 h1', ...off });
  HOME.text('fridge', 'in advance', 0.5, 0.51, 0.08, { name: 'p44 h2', ...off });
  HOME.text('fridge', "if it's eight o'clock", 0.5, 0.62, 0.055, { name: 'p44 l1', ...off });
  HOME.text('fridge', 'and dinner is over', 0.5, 0.71, 0.055, { name: 'p44 l2', ...off });
  HOME.text('fridge', 'then open the document', 0.5, 0.80, 0.055, { name: 'p44 l3', ...off });
  HOME.text('fridge', 'implementation', 0.72, 0.875, 0.04, { name: 'p44 n1', ...off });
  HOME.text('fridge', 'intention', 0.72, 0.935, 0.04, { name: 'p44 n2', ...off });
}
// the dishes are back: a small pile standing up out of the sink (the place's flat dishes alone read as two pale ovals at the wide)
function p44_pile(S) {
  return S3D.pool(S, 'p44 pile', () => {
    const g = S3D.group([0, 0, 0]), P = { parent: g };
    for (let i = 0; i < 3; i++) S3D.cyl(0.125, 0.105, 0.018, i % 2 ? '#D2CEC5' : '#C2BEB5',          // a flat stack at the bottom
      [-6.98, 0.965 + i * 0.022, -1.14], { ...P, rot: [0, 0, 0.05 * (i - 1)], seg: 28, idg: 'p44 stack' });
    for (let i = 0; i < 4; i++) S3D.cyl(0.12, 0.12, 0.014, i % 2 ? '#D6D2C9' : '#C6C2B9',           // plates leaning up out of the sink, faces to the camera
      [-7.12 + i * 0.05, 1.07, -1.28 + i * 0.035], { ...P, rot: [1.15 - i * 0.08, 0, 0.12 * (i - 1.5)], seg: 28, idg: 'p44 lean' + i });
    S3D.cyl(0.085, 0.05, 0.055, '#BDB9B0', [-6.9, 1.06, -1.1], { ...P, rot: [0.25, 0, -0.18], seg: 24, idg: 'p44 bowl' });
    S3D.cyl(0.11, 0.105, 0.13, '#5C5D63', [-7.3, 1.015, -1.24], { ...P, seg: 28, idg: 'p44 pot' });
    S3D.box(0.2, 0.022, 0.028, '#45464B', [-7.44, 1.12, -1.24], { ...P, rot: [0, 0, -0.55], idg: 'p44 pot' });
    S3D.cyl(0.04, 0.038, 0.1, '#8E8A84', [-6.78, 1.0, -1.04], { ...P, seg: 20, idg: 'p44 mug' });
    S3D.torus(0.03, 0.008, '#8E8A84', [-6.735, 1.0, -1.04], { ...P, idg: 'p44 mug' });
    S3D.tube([[-7.16, 0.97, -1.3], [-7.2, 1.12, -1.28], [-7.25, 1.27, -1.26]], 0.011, '#6E6F75', { ...P, idg: 'p44 spoon' });
    return g;
  });
}
function p44_home(t, cam) {
  const T = p44_T();
  PLACES.home(t, { area: 'kitchen', cam, light: 0.72, dishes: 6, tap: 'drip', rack: 2, clock: 19.955 + (t - T.t0) / 3600,
    behind: () => {
      S3D.light(HOME.S, 'L3', { p: P44_POOL, c: RGB('#F6DDB4', 1.1 * buzz(t, 44)), r: 3.0 });
      p44_pile(HOME.S);
      S3D.light(HOME.S, 'G', { p: [-7.6, 1.9, 1.2], c: RGB('#C9D0E0', 0.55), r: 3.2 });   // a modest cool fill so the left of the island reads
      S3D.light(HOME.S, 'G2', { p: [-6.98, 1.45, -0.75], c: RGB('#E9DFCD', 0.85), r: 1.3 });   // a modest light on the pile
      const turn = ease(clamp((t - T.kitchen + 0.1) / 0.35));
      S3D.person('hero', HERO, [-5.95 + 0.07 * turn, 0, 0.15], { t, pose: 'pockets', lean: 0.03 * turn, brow: 'flat', lid: 0.5,
        look: t < T.back - 0.05 ? 0 : lerp(-0.5, 0.45, turn), lookY: lerp(0.25, 0, turn), mouth: turn * 0.08 });
    },
    front: () => p44_door() });
}

// ---------- 3. cameras (the cold open's wide; eye level, looking down ~4 deg) ----------
const P44_C = {
  w0: cam3([-5.5, 1.62, 4.4], [-5.6, 1.2, -1.8], 46, { range: 3.2 }),   // = p02 P02_C.wide1, the cold open's kitchen wide
  w1: cam3([-5.5, 1.58, 3.9], [-5.6, 1.18, -1.8], 44, { range: 3.0 }),  // a slow push in, still the whole kitchen
};

VIEW('x_kitchen', (t, V) => {   // the same kitchen, same framing; dishes back; he side-eyes them, then looks right on "kitchen"
  const T = p44_T();
  let c = S3D.keys(t, [[V.t, P44_C.w0], [V.t1, P44_C.w1, 'lin']]);
  c = S3D.pulse(c, t, T.kitchen, 0.04);
  p44_home(t, c);
});

SHOT('p44', {
  plan(S) {
    const T = p44_T();
    for (let s = Math.ceil(T.t0); s < T.t1; s++) sfx(s, 'wall-clock-tick', 0.2);   // the kitchen clock's second hand
  },
  amb: [{ name: 'suspense-ambience', gain: 0.05 }],
});
