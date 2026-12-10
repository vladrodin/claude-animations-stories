// p33 (paragraph 33): "Take the decision away before it arrives. Make an if-then plan. If it's eight o'clock and dinner is over,
// then you open the document. Psychologists call this an implementation intention."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function (p33_home),
// chalk arriving on its words.
// Views (home kitchen): h3_clock (insert: the wall clock, the minute hand sweeping toward eight; dutch pushes level on "arrives"),
// h3_if (medium, the fridge door front-on: his hand slides in with a chalk stub and writes 'if it's eight o'clock'),
// h3_then (close: 'and dinner is over' / 'then open the document' grow under it; pulse on "then"),
// h3_name (insert: glide down to the door's bottom-right corner, 'implementation / intention' in smaller chalk; the hand leaves).
// The door's top block ('decide the "when"' / 'in advance' + three tallies) is the state carried from p31-p32 (P33_HEAD).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p33_t = null;
function p33_T() {
  if (p33_t) return p33_t;
  const sh = TL.shots.find(s => s.id === 'p33'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, take: w('Take'), arrives: w('arrives'), make: w('Make'), plan: w('plan'), eight: w('eight'),
    and: w('and dinner'), over: w('over'), then: w('then you'), doc: w('document'), psy: w('Psychologists'),
    impl: w('implementation'), intn: w('intention') };
  // the chalk lines and when the hand writes them (each line finishes on its last spoken word)
  T.L = [
    { name: 'p33 l1', text: "if it's eight o'clock", v: 0.62, t0: T.plan + 0.1, t1: T.and - 0.06 },
    { name: 'p33 l2', text: 'and dinner is over', v: 0.71, t0: T.and + 0.06, t1: T.over + 0.36 },
    { name: 'p33 l3', text: 'then open the document', v: 0.80, t0: T.then - 0.02, t1: T.doc + 0.55 },
    { name: 'p33 n1', text: 'implementation', v: 0.875, u: 0.72, m: 0.04, t0: T.impl - 0.02, t1: T.intn - 0.04 },
    { name: 'p33 n2', text: 'intention', v: 0.935, u: 0.72, m: 0.04, t0: T.intn, t1: T.intn + 0.55 },
  ];
  return (p33_t = T);
}

// ---------- 2. home (one world function of t): the kitchen, the fridge door's chalk, his writing hand ----------
const P33_POOL = [-3.0, 1.6, -1.5];        // p24's modest warm pool in front of the fridge, above eye level (never in frame)
const p33_sm = x => x * x * (3 - 2 * x);
const P33_M = 0.055;                       // the plan's letter size (m): three lines fit the 0.78 m door
function p33_head(ck) {                    // carried from p31-p32: three tallies, 'decide the "when"' / 'in advance' at the door's top
  HOME.tally('fridge', 0.5, 0.17, 0.15, 3, CN.chalkW, { name: 'p33 tally', ...ck });
  HOME.text('fridge', 'decide the “when”', 0.5, 0.36, 0.08, { name: 'p33 h1', ...ck });
  HOME.text('fridge', 'in advance', 0.5, 0.51, 0.08, { name: 'p33 h2', ...ck });
}
function p33_door(t, live) {               // live = the line names this view frames whole (fit-checked); the rest are carried words
  const T = p33_T(), off = { check: false };
  p33_head(off);
  for (const L of T.L) HOME.text('fridge', L.text, L.u ?? 0.5, L.v, L.m ?? P33_M,
    { t0: L.t0, dur: Math.max(0.4, L.t1 - L.t0), name: L.name, ...(live.includes(L.name) ? {} : off) });
}
// the chalk tip (screen px) of a line at t: across its box as it writes on
function p33_tipOf(L, t, end) {
  const b = chalkBox(L.name); if (!b) return null;
  const u = end ? 1 : clamp((t - L.t0) / Math.max(0.4, L.t1 - L.t0)), h = b.y1 - b.y0;
  return [lerp(b.x0 + h * 0.1, b.x1, u), b.y0 + h * 0.7];
}
// his right hand with a chalk stub (cast HAND, pinch), placed so the stub's end is on the writing point; the sleeve runs off frame
function p33_hand(t, o) {
  const T = p33_T(), sf = HOME.surf.fridge; if (!sf || !sf.ppm) return;
  const Ls = T.L.filter(L => o.lines.includes(L.name)); if (!Ls.length) return;
  let pt = null, writing = false;
  if (t < Ls[0].t0) pt = p33_tipOf(Ls[0], Ls[0].t0, false);
  for (let i = 0; i < Ls.length; i++) {
    const L = Ls[i], N = Ls[i + 1];
    if (t >= L.t0 && t <= L.t1) { pt = p33_tipOf(L, t, false); writing = true; }
    else if (t > L.t1 && (!N || t < N.t0)) {
      const a = p33_tipOf(L, t, true);
      if (!N) pt = a;
      else { const b = p33_tipOf(N, N.t0, false), u = p33_sm(clamp((t - L.t1) / Math.max(0.15, N.t0 - L.t1)));
        pt = a && b ? [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 30] : a; }
    }
  }
  if (!pt) return;
  // DRAW pass 8 Dec: a short, thick chalk stub in a writing grip. It leaves the fist through the curled fingers' front,
  // tilted dA off the hand's axis toward the little-finger side, so its worn end points left-and-down onto the door:
  // never upright, never along the knuckles' line (the old long bar along the axis read as a raised finger).
  const U = clamp(0.085 * sf.ppm, 40, 230), ang = -2.6, ca = Math.cos(ang), sa = Math.sin(ang), stub = 0.92, dA = -0.78;
  const cw = 0.21;                                                     // half-thickness: fatter than a finger (finger ~0.11)
  // in from the lower right (o.inT), out to the lower right (o.outT)
  const inU = o.inT != null ? easeOut(clamp((t - o.inT) / 0.5)) : 1, outU = o.outT != null ? easeIn(clamp((t - o.outT) / 0.4)) : 0;
  const away = (1 - inU) + outU; if (away >= 1) return;
  const scr = writing ? Math.sin(t * 34) * U * 0.035 : Math.sin(t * 3) * U * 0.03;           // the small scrub of chalk on the door
  const px = pt[0] + away * 900, py = pt[1] + scr + away * 700;
  const tx = 0.96 + stub * Math.cos(dA), ty = stub * Math.sin(dA);  // hand coords of the chalk's end: grip point + the tilted stub
  HAND({ x: px - (tx * ca - ty * sa) * U, y: py - (tx * sa + ty * ca) * U, ang, size: U, thumb: 1, shape: 'grip', sleeve: 'fit',
    sleeveW: 1.2, sleeveLen: 14, t, under: g => {      // drawn under the curled fingers and thumb, so they close round its base
      const s = stub * U, w = cw * U, ex = 0.07 * U;
      X.save(); X.translate(g[0], g[1]); X.rotate(ang + dA); X.lineJoin = 'round'; X.lineCap = 'round';
      X.strokeStyle = '#5E5C58'; X.lineWidth = Math.max(1.4, U * 0.045);
      X.fillStyle = '#FBFBF8';                                                          // the stick: a squared cylinder, chalk white
      X.beginPath(); X.moveTo(-0.3 * U, -w); X.lineTo(s - ex, -w); X.lineTo(s - ex, w); X.lineTo(-0.3 * U, w); X.closePath(); X.fill(); X.stroke();
      X.fillStyle = 'rgba(150,154,160,0.45)'; X.fillRect(-0.3 * U, w * 0.35, s - ex + 0.3 * U, w * 0.6);   // its shaded underside
      X.fillStyle = '#DAD9D4';                                                          // the worn flat end, seen as an ellipse
      X.beginPath(); X.ellipse(s - ex, 0, ex, w, 0, 0, Math.PI * 2); X.fill(); X.stroke();
      X.fillStyle = 'rgba(246,246,242,0.55)';                                          // a little chalk dust at the end
      for (const [dx, dy, r] of [[0.16, -0.22, 0.05], [0.24, 0.05, 0.04], [0.13, 0.3, 0.035], [0.3, -0.08, 0.03]]) {
        X.beginPath(); X.arc(s + dx * U, dy * U, r * U, 0, Math.PI * 2); X.fill(); }
      X.restore(); } });
}
function p33_home(t, cam, o = {}) {
  const T = p33_T();
  PLACES.home(t, { area: 'kitchen', cam, light: 0.55, dishes: 0, tap: 'off', clock: o.clock ?? 19.97,
    behind: () => S3D.light(HOME.S, 'L3', { p: P33_POOL, c: RGB('#F6DDB4', 1.3 * buzz(t, 7)), r: 3.2 }),
    front: () => { if (o.door) { p33_door(t, o.live || []); if (o.hand) p33_hand(t, o.hand); } } });
}

// ---------- 3. cameras (metres; looking down well under 35 deg) ----------
const P33_C = {
  clkA: S3D.dutch(cam3([-4.62, 1.74, -0.35], [-4.95, 2.04, -2.98], 17, { range: 1.0 }), 6),   // low and right, tilted: the clock ticking
  clkB: cam3([-4.93, 1.92, -0.6], [-4.95, 2.05, -2.98], 11.5, { range: 0.9 }),               // square on, the clock filling the frame
  ifA: cam3([-3.35, 1.12, 0.55], [-3.86, 0.68, -2.1], 34, { range: 1.8 }),                   // from the right: the fridge and a strip of kitchen
  ifB: cam3([-3.86, 1.02, 0.35], [-3.86, 0.64, -2.1], 32, { range: 1.6 }),                   // front-on, the whole door
  thA: cam3([-3.80, 0.76, -0.85], [-3.84, 0.50, -2.1], 26, { range: 1.0 }),                  // close: the plan's three lines
  thB: cam3([-3.86, 0.75, -0.98], [-3.86, 0.49, -2.1], 25.5, { range: 0.9 }),                  // settles square as the note grows
  nmA: cam3([-3.86, 0.70, -0.9], [-3.86, 0.42, -2.1], 40, { range: 1.0 }),                   // the whole plan, then glide down-right...
  nmB: cam3([-3.54, 0.305, -1.2], [-3.56, 0.185, -2.1], 26, { range: 0.7 }),                 // ...to the corner insert: the door's edge and foot show;
                        // 0.01 m lower, 0.06 m right (DRAW pass 8 Dec): the plan line fully out at the top-left, 'implementation' still inside title-safe
};

// ---------- 4. the views ----------
VIEW('h3_clock', (t, V) => {         // insert: the kitchen clock, the minute hand sweeping toward eight; dutch levels and pushes on "arrives"
  const T = p33_T();
  let c = S3D.keys(t, [[V.t, P33_C.clkA], [T.arrives, P33_C.clkB, 'out'], [V.t1, S3D.push(P33_C.clkB, 1, 0.04)]]);
  c = S3D.pulse(c, t, T.arrives, 0.05);
  p33_home(t, c, { clock: 19.80 + 0.14 * p33_sm(clamp((t - V.t) / (V.t1 - V.t))) });
});
VIEW('h3_if', (t, V) => {            // medium, front-on: his hand slides in with a chalk stub on "Make", writes 'if it's eight o'clock'
  const T = p33_T();
  let c = S3D.keys(t, [[V.t, P33_C.ifA], [T.plan, P33_C.ifB, 'out'], [V.t1, S3D.push(P33_C.ifB, 1, 0.05)]]);
  c = S3D.pulse(c, t, T.eight, 0.04);
  p33_home(t, c, { door: true, live: ['p33 l1'], hand: { lines: ['p33 l1'], inT: T.make } });
});
VIEW('h3_then', (t, V) => {          // close: 'and dinner is over' / 'then open the document' grow under it; pulse on "then"
  const T = p33_T();
  let c = S3D.keys(t, [[V.t, P33_C.thA], [V.t1, P33_C.thB]]);
  c = S3D.pulse(c, t, T.then, 0.05);
  p33_home(t, c, { door: true, live: ['p33 l1', 'p33 l2', 'p33 l3'], hand: { lines: ['p33 l1', 'p33 l2', 'p33 l3'] } });
});
VIEW('h3_name', (t, V) => {          // insert: glide down to the door's corner; 'implementation / intention' in smaller chalk; the hand leaves
  const T = p33_T(), L = T.L;
  let c = S3D.keys(t, [[V.t, P33_C.nmA], [T.impl - 0.05, P33_C.nmB, 'out'], [V.t1, S3D.push(P33_C.nmB, 1, 0.04)]]);
  p33_home(t, c, { door: true, live: t > T.impl - 0.05 ? ['p33 n1', 'p33 n2'] : [],
    hand: { lines: ['p33 l3', 'p33 n1', 'p33 n2'], outT: L[4].t1 + 0.08 } });
});

SHOT('p33', {
  plan(S) {
    const T = p33_T(), L = T.L;
    for (let i = 0; i < 3; i++) sfx(T.t0 + 0.2 + i * 0.85, 'wall-clock-tick', 0.22);   // the clock ticking in the insert
    // swoosh cut 10 Dec: sfx(T.make, 'short-wind-swoosh', 0.08);                                             // the hand slides in
    for (let i = 0; i < 5; i++) sfx(L[i].t0, 'chalk-phrase', i < 3 ? 0.2 : 0.14);        // each chalk line
    // swoosh cut 10 Dec: sfx(T.psy, 'quick-swoosh-accent', 0.08);                                            // the glide down to the corner
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
