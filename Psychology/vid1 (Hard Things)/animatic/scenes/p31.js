// p31 (paragraph 31): "Three. Decide the "when" in advance."   (tip three of five; the fridge door is its board again)
// 3D sketch (8 Dec 2026), structure from p24 (tip one, same fridge door) and the 3D pilot scenes/p14.js: word times from the
// engine, one world function (p31_home), chalk arriving on its words.
// View: h3_title (home kitchen, after dinner, the kitchen light on, the clock loud): the camera opens high on the wall clock
// (second hand ticking) with the fridge door at the right; on "Three." (zoom pulse) three tally strokes chalk onto the top of the
// door, then on "Decide" it cranes down and right onto the door; 'decide the “when”' and 'in advance' write on their words while the camera
// squares up front-on; a slow push holds on the finished door. The door was wiped between scenes (p24's lines are gone; no smudge
// framed close up). The lower half of the door stays clear for the if-then plan (p32-p33).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p31_t = null;
function p31_T() {
  if (p31_t) return p31_t;
  const sh = TL.shots.find(s => s.id === 'p31'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, three: w('Three'), decide: w('Decide'), in: w('in advance'), advance: w('advance') };
  return (p31_t = T);
}

// ---------- 2. home (one world function of t): the lit kitchen, the clock, the fridge door's chalk ----------
const P31_POOL = [-3.4, 1.6, -1.2];      // a modest warm pool in front of the fridge, above eye level (never in frame)
function p31_door(t) {                       // the fridge door: three tallies, then the two lines
  const T = p31_T();
  HOME.tally('fridge', 0.5, 0.17, 0.15, 3, CN.chalkW, { t0: T.three, per: 0.18, name: 'p31 tally' });
  HOME.text('fridge', 'decide the “when”', 0.5, 0.36, 0.08, { t0: T.decide - 0.04, dur: Math.max(0.5, T.in - T.decide - 0.08),
    name: 'p31 line1' });
  HOME.text('fridge', 'in advance', 0.5, 0.51, 0.08, { t0: T.in - 0.02, dur: Math.max(0.5, T.advance + 0.4 - T.in), name: 'p31 line2' });
}
function p31_home(t, cam) {
  PLACES.home(t, { area: 'kitchen', cam, light: 0.8, dishes: 0, tap: 'off', clock: 19.75, bottle: false,
    behind: () => S3D.light(HOME.S, 'L3', { p: P31_POOL, c: RGB('#F6DDB4', 1.1 * buzz(t, 31)), r: 3.0 }),
    front: () => p31_door(t) });
}

// ---------- 3. cameras (metres; looking up at the clock, then level; never down more than 35 deg) ----------
const P31_C = {
  clockA: cam3([-4.55, 1.55, 0.7], [-4.5, 1.6, -2.6], 36, { range: 2.0 }),    // high on the clock (left), the fridge top at the right
  doorB: cam3([-4.05, 1.12, 0.45], [-3.98, 0.88, -2.1], 29, { range: 1.6 }),   // "Decide": craned down onto the door's top
  holdC: cam3([-3.98, 1.02, 0.22], [-3.98, 0.86, -2.1], 25, { range: 1.4 }),   // front-on, the door filling the frame (the kettle
};                                                                               // side in, little of the dark wall right of it)

// ---------- 4. the view ----------
VIEW('h3_title', (t, V) => {         // crane from the clock to the fridge door; tallies on "Three.", the two lines on their words
  const T = p31_T();
  let c = S3D.keys(t, [[V.t, P31_C.clockA], [T.three + 0.1, S3D.push(P31_C.clockA, 1, 0.03)], [T.decide + 0.1, P31_C.doorB, 'out'], [T.in, P31_C.holdC], [V.t1, S3D.push(P31_C.holdC, 1, 0.05)]]);
  c = S3D.pulse(c, t, T.three + 0.05, 0.05);
  p31_home(t, c);
});

SHOT('p31', {
  plan(S) {
    const T = p31_T();
    for (let s = Math.ceil(T.t0); s < T.t1; s++) sfx(s, 'wall-clock-tick', 0.22);   // the loud clock, on the second hand's ticks
    // swoosh cut 10 Dec: sfx(T.t0 + 0.04, 'short-wind-swoosh', 0.1);              // the crane down
    sfx(T.three, 'chalk-tick', 0.16);                         // the tally strokes
    sfx(T.decide - 0.02, 'chalk-phrase', 0.2);                  // line one chalking on
    sfx(T.in, 'chalk-phrase', 0.18);                            // line two
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
