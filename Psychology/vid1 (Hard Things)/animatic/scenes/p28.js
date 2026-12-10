// p28 (paragraph 28): "Two. Bundle it with something you love."   (tip two of five; a gym locker door is its board)
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js and the tip-one scene p24.js: word times from the engine, one
// world function (p28_gym), chalk arriving on its words.
// View: h2_title (gym at night, medium, front-on to one locker door on the lockers' wall): the camera glides in from down the row
// (angled) and squares up on "Two." (zoom pulse) as two tally strokes chalk onto the top of the door; 'bundle it / with / something /
// you love' writes on line by line on its words, 'love' in green with a green underline (the reward); a slow push holds on the door.
// The strip over the lockers' bench is the one pool; the rest of the gym stays dark.

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p28_t = null;
function p28_T() {
  if (p28_t) return p28_t;
  const sh = TL.shots.find(s => s.id === 'p28'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, two: w('Two'), bundle: w('Bundle'), with: w('with'), something: w('something'), you: w('you'), love: w('love') };
  return (p28_t = T);
}

// ---------- 2. gym (one world function of t): the locker door's chalk ----------
const P28_LK = 3;                                   // the locker that takes the chalk (mid-row, under the bench strip)
function p28_door(t) {
  const T = p28_T(), S = GYM.S, name = 'locker' + P28_LK, sf0 = S3D.surf(S, name), a = faceA(sf0);
  if (a > 0) inSurf(sf0, sf => { const [x, y] = sf.at(0.5, 0.1), h = sf.size(0.13);       // two tally strokes, top of the door
    X.save(); X.globalAlpha = a; chalkTally(x - sf.size(0.035), y, h, 2, CN.chalkW, { t0: T.two - 0.02, per: 0.18, surface: sf, name: 'p28 tally' }); X.restore(); });
  const m = 0.085, L = (txt, v, t0, t1, o = {}) => surfText(S, name, txt, 0.5, v, m, { t0, dur: Math.max(0.15, t1 - t0), ...o });
  L('bundle it', 0.26, T.bundle - 0.04, T.with - 0.04);
  L('with', 0.37, T.with - 0.02, T.something - 0.02);
  L('something', 0.48, T.something - 0.02, T.you - 0.02);
  L('you love', 0.59, T.you - 0.02, T.love + 0.32, { key: 'love', under: true });
}
function p28_gym(t, cam) {
  PLACES.gym(t, { area: 'lockers', cam, belt: 0, front: () => p28_door(t) });
}

// ---------- 3. cameras (metres; the lockers face -x, so these look +x; level, never down past 35 deg) ----------
const P28_Z = 1.2 + 0.62 * (P28_LK + 0.5);         // the locker's centre z (GS.lk: z0 1.2, w 0.62)
const P28_C = {
  glideA: cam3([0.75, 1.3, P28_Z - 2.0], [3.76, 1.08, P28_Z - 0.35], 46, { range: 2.6 }),   // from down the row, angled: the row of doors, the bench
  squareB: cam3([1.55, 1.12, P28_Z], [3.76, 1.1, P28_Z], 42, { range: 1.6 }),                // "Two.": square on and level, the whole door and its neighbours
};

// ---------- 4. the view ----------
VIEW('h2_title', (t, V) => {         // glide in and square up to the locker door; tallies on "Two.", the four lines on their words
  const T = p28_T();
  let c = S3D.keys(t, [[V.t, P28_C.glideA], [T.two + 0.05, P28_C.squareB, 'out'], [V.t1, S3D.push(P28_C.squareB, 1, 0.07)]]);
  c = S3D.pulse(c, t, T.two, 0.05);
  p28_gym(t, c);
});

SHOT('p28', {
  plan(S) {
    const T = p28_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.02, 'short-wind-swoosh', 0.1);              // the glide in
    sfx(T.two, 'chalk-tick', 0.16);                           // the two tally strokes
    sfx(T.bundle - 0.02, 'chalk-phrase', 0.2);                  // 'bundle it with'
    sfx(T.something, 'chalk-phrase', 0.18);                     // 'something you love'
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
