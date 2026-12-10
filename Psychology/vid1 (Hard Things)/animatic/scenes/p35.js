// p35 (paragraph 35): "Four. Make progress visible."   (tip four of five; the hallway's tally wall is its board)
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js and the tip-title pattern of p24: word times from the engine,
// one world function (p35_home), chalk arriving on its words.
// View: h4_title (home hall, medium, front-on to the bare tally wall under its one bulb): the camera glides in from the door side and
// squares up; on "Four." four tally strokes chalk onto the wall at chest height, the left end of the tally row (zoom pulse);
// "make progress visible" writes on above them, 'progress' underlined green; a slow push holds on the finished wall. A chalk stub
// lies on the ledge under the wall. No person (the script: the hallway, one bulb, the wall bare).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p35_t = null;
function p35_T() {
  if (p35_t) return p35_t;
  const sh = TL.shots.find(s => s.id === 'p35'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, four: w('Four'), make: w('Make'), progress: w('progress'), visible: w('visible') };
  return (p35_t = T);
}

// ---------- 2. home hall (one world function of t): the tally wall's chalk ----------
const P35_POOL = [-1.1, 1.7, -1.6];      // a modest local light on the wall, in front of it and above eye level (never in frame)
function p35_wall(t) {                       // four tally strokes at the row's left end, then the title above them
  const T = p35_T();
  HOME.tally('wall', 0.12, 0.74, 0.26, 4, CN.chalkW, { t0: T.four - 0.02, per: 0.11, name: 'p35 tally' });
  HOME.text('wall', 'make progress visible', 0.5, 0.32, 0.18, { t0: T.make - 0.04, dur: Math.max(0.8, T.visible + 0.4 - T.make),
    key: 'progress', under: true, name: 'p35 title' });
}
function p35_home(t, cam) {
  PLACES.home(t, { area: 'hall', cam, bulb: 0.9, gymBag: true, stub: true,
    behind: () => S3D.light(HOME.S, 'L2', { p: P35_POOL, c: RGB('#E9DFCB', 0.7 * buzz(t, 11)), r: 2.6 }),
    front: () => p35_wall(t) });
}

// ---------- 3. cameras (metres; level, never looking down) ----------
const P35_C = {
  glideA: cam3([0.55, 1.5, 1.6], [-0.55, 1.6, -3.0], 42, { range: 3.0 }),     // from the door side, wide: the bulb, the bare wall, the door, the bag
  squareB: cam3([-0.75, 1.52, 0.45], [-0.95, 1.72, -3.0], 40, { range: 2.4 }),  // "Four.": squared up on the wall, the door edge at the right
};

// ---------- 4. the view ----------
VIEW('h4_title', (t, V) => {         // glide in and square up to the tally wall; four strokes on "Four.", the title on its words
  const T = p35_T();
  let c = S3D.keys(t, [[V.t, P35_C.glideA], [T.four + 0.35, P35_C.squareB], [V.t1, S3D.push(P35_C.squareB, 1, 0.07)]]);
  c = S3D.pulse(c, t, T.four, 0.05);
  p35_home(t, c);
});

SHOT('p35', {
  plan(S) {
    const T = p35_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.02, 'short-wind-swoosh', 0.1);              // the glide in
    sfx(T.four, 'chalk-tick', 0.16);                          // the four tally strokes
    sfx(T.make - 0.02, 'chalk-word', 0.2);                    // the title chalking on
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
