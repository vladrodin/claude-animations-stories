// p24 (paragraph 24): "One. Reward the effort, not just the result."   (tip one of five; the fridge door is its board)
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function (p24_home),
// chalk arriving on its words.
// View: h1_title (home kitchen, medium, front-on to the fridge door): the camera arcs in from the right and squares up; on "One." one
// tally stroke chalks onto the top of the door (zoom pulse); "reward the effort," writes on, 'effort' underlined green; "not just the
// result" writes on under it; a slow push holds on the finished door. A small warm pool on the fridge ("a little warmer"); the rest
// of the kitchen stays dark. No bottle on top yet (p25 brings it in).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p24_t = null;
function p24_T() {
  if (p24_t) return p24_t;
  const sh = TL.shots.find(s => s.id === 'p24'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, one: w('One'), reward: w('Reward'), effort: w('effort'), not: w('not just'), result: w('result') };
  return (p24_t = T);
}

// ---------- 2. home (one world function of t): the kitchen, the fridge door's chalk ----------
const P24_POOL = [-3.0, 1.6, -1.5];      // a modest warm pool in front of the fridge, above eye level (never in frame)
function p24_door(t) {                       // the fridge door: one tally, then the two lines
  const T = p24_T();
  HOME.tally('fridge', 0.5, 0.25, 0.16, 1, CN.chalkW, { t0: T.one, per: 0.22, name: 'p24 tally' });
  HOME.text('fridge', 'reward the effort,', 0.5, 0.45, 0.084, { t0: T.reward - 0.04, dur: Math.max(0.5, T.not - T.reward - 0.08),
    key: 'effort', under: true, name: 'p24 line1' });
  HOME.text('fridge', 'not just the result', 0.5, 0.62, 0.084, { t0: T.not - 0.02, dur: Math.max(0.6, T.result + 0.45 - T.not), name: 'p24 line2' });
}
function p24_home(t, cam) {
  PLACES.home(t, { area: 'kitchen', cam, light: 0.55, dishes: 0, tap: 'off',
    behind: () => S3D.light(HOME.S, 'L3', { p: P24_POOL, c: RGB('#F6DDB4', 1.3 * buzz(t, 7)), r: 3.2 }),
    front: () => p24_door(t) });
}

// ---------- 3. cameras (metres; looking down well under 35 deg) ----------
const P24_C = {
  arcA: cam3([-3.05, 1.22, 0.95], [-3.9, 0.86, -2.1], 34, { range: 1.8 }),     // from the right, wider: the fridge and a strip of kitchen
  arcB: cam3([-3.6, 1.14, 0.45], [-3.88, 0.82, -2.1], 28, { range: 1.6 }),     // "One.": swung round almost square, closer
  holdC: cam3([-4.08, 1.08, 0.2], [-4.09, 0.84, -2.1], 24, { range: 1.4 }),       // front-on, the door filling the frame
};

// ---------- 4. the view ----------
VIEW('h1_title', (t, V) => {         // arc in and square up to the fridge door; tally on "One.", the two lines on their words
  const T = p24_T();
  let c = S3D.keys(t, [[V.t, P24_C.arcA], [T.one + 0.15, P24_C.arcB, 'out'], [T.not, P24_C.holdC], [V.t1, S3D.push(P24_C.holdC, 1, 0.05)]]);
  c = S3D.pulse(c, t, T.one, 0.05);
  p24_home(t, c);
});

SHOT('p24', {
  plan(S) {
    const T = p24_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.02, 'short-wind-swoosh', 0.1);              // the arc in
    sfx(T.one, 'chalk-tick', 0.16);                           // the tally stroke
    sfx(T.reward - 0.02, 'chalk-phrase', 0.2);                  // line one chalking on
    sfx(T.not, 'chalk-phrase', 0.18);                           // line two
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
