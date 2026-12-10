// p05 (paragraph 5): "That calculation is real, and it can be changed. Here's how it works, why it fights you, and how to tip it toward
// the hard thing."  3D (8 Dec 2026), built on the 3D pilot p14.js's structure: word times asked of the engine, one world function per
// place (p05_room, p05_home) shared by its views, chalk through the places' write helpers, arriving on its words.
// Views: c_scale_dark (room: the lamp-lit scale, cost pan down, slow push; on "changed" a small plain weight drops onto the reward
//   pan, the beam twitches, zoom pulse) -> c_sits (home: back at the desk, the hero sits down to the blank page; crane down with him)
//   -> c_tip_tease (close, dutch back to level on "tip": his hand at the laptop taps; 'the hard thing' writes on the calendar beside
//   him and underlines itself on "hard thing"; rack focus hand -> calendar).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p05_t = null;
function p05_T() {
  if (p05_t) return p05_t;
  const sh = TL.shots.find(s => s.id === 'p05'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, calc: w('calculation'), real: w('real'), changed: w('changed'), here: w("Here's how"), works: w('works'),
    why: w('why it fights'), fights: w('fights'), how2: w('and how to tip'), tip: w('tip it'), toward: w('toward'), hard: w('hard thing') };
  T.land = T.changed + 0.1;                     // the small weight hits the reward pan on "changed"
  T.sit = T.here + 0.22;                        // he starts down just after the cut (seen standing first), seated on "works"
  T.close = T.changed - 0.14;                   // c_scale_dark cuts in close on the reward pan just before the weight lands
  T.cutT = T.tip + 0.24;                        // c_tip_tease: the finger-on-trackpad insert (POV), then the close with the calendar
  T.write = T.toward - 0.06;                    // 'the hard thing' writes on "toward"
  T.under = T.hard + 0.05;                      // and underlines itself on "hard thing"
  return (p05_t = T);
}

// ---------- 2. the room (one world function of t): first glimpse, the cost pan down, a small weight lands on the reward pan ----------
const P05_TIP0 = -1.0;                          // p04 leaves the cost (left) pan slammed down
const P05_LEFT = [{ shape: 'dark', s: 0.55, hook: false, key: 'p05 dark' }];
const P05_DROP = { shape: 'block', s: 0.55, key: 'p05 drop' };
function p05_tip(t) {
  const d = t - p05_T().land; if (d <= 0) return P05_TIP0;
  return P05_TIP0 + 0.07 * (1 - Math.exp(-4 * d)) + 0.25 * Math.sin(17 * d) * Math.exp(-4.5 * d);   // the twitch: a jolt toward level, settles a hair up
}
function p05_room(t, cam) {
  const T = p05_T(), tip = p05_tip(t), landed = t >= T.land;
  PLACES.room(t, { cam, lamp: 1, window: 0, string: false, dial: false, rack: false, tip, left: P05_LEFT, right: landed ? [P05_DROP] : [], leftFace: null, rightFace: null,
    props: () => { if (landed || t < T.land - 0.42) return;            // the weight falls in from above the frame, accelerating
      const R = ROOM.pans(tip).R, u = clamp((t - (T.land - 0.42)) / 0.42);
      ROOM.weight([R.p[0], R.p[1] + 1.6 * (1 - u * u), 0.02], P05_DROP.s, { ...P05_DROP }); },
    back: () => surfText(ROOM.S, 'wallL', 'anything but this', 0.5, 0.36, 0.3, { align: 'center', col: CN.chalkW, name: 'p05 anything' }),
    front: () => p05_dust(t, tip) });
}
// chalk dust puffs off the reward pan where the weight lands (screen space)
function p05_dust(t, tip) {
  const d = t - p05_T().land; if (d <= 0 || d > 0.7) return; const R = ROOM.pans(tip).R, [sx, sy] = S3D.toScreen(R.rim), k = S3D.ppm(R.rim);
  for (let i = 0; i < 12; i++) { const x = sx + ((rnd(i + 21) - 0.5) * 0.7 + (rnd(i + 27) - 0.5) * 0.4 * d) * k, y = sy + (0.05 * rnd(i + 23) - (0.05 + 0.22 * rnd(i + 25)) * d + 0.3 * d * d) * k;
    X.fillStyle = `rgba(200,196,188,${0.5 * (1 - d / 0.7)})`; X.fillRect(x, y, 3, 3); }
}

// ---------- 3. home (one world function of t): the desk, the blank page, the calendar ----------
function p05_calendar(t, o = {}) {    // shared HOME.calChalk (p01's layout, p03's smear, 'fri', ring) + 'the hard thing' written + underlined
  const T = p05_T();
  if (o.noCal) { HOME.write('calendar', () => {}); return; }
  HOME.calChalk(t, { hard: { t0: T.write, under: T.under, check: true, name: 'p05 hard' } });
}
function p05_hero(t, o = {}) {
  const T = p05_T();
  const pose = o.typing ? 'typing' : [[T.t0, 'stand'], [T.sit, 'sit']];
  const look = o.typing ? 0 : (t < T.sit - 0.2 ? -0.35 : 0);                 // a last side-eye left (the kitchen) before he sits
  const lookY = t > T.sit ? 0.35 : 0.1;                                      // then down at the blank page
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose, blend: 0.45, look, lookY, towel: false, tap: 2,   // towel left on the island (p04's end)
    brow: o.typing ? (t > T.tip ? 0.45 : 0.25) : 'flat', lid: 0.45 });
}
// the trackpad (the base's front strip, behind the lid from every desk camera; seen in the POV insert)
const P05_PAD = [5.92, 0.7733, -1.55];
function p05_pad() { S3D.pool(HOME.S, 'p05 pad', () => S3D.box(0.07, 0.0016, 0.11, '#4A4B52', P05_PAD, { noInk: true })); }
// insert from his left, the screen edge-on: his right hand comes in from the right, the index finger taps the trackpad (a light tap, then the tap on "tip")
function p05_finger(t) {
  const T = p05_T(), P = [P05_PAD[0], P05_PAD[1], P05_PAD[2] - 0.015], [px, py] = S3D.toScreen(P), k = S3D.ppm(P), u = 0.01 * k;
  const tap = (t0, a) => a * Math.exp(-(((t - t0) / 0.06) ** 2));
  const lift = 0.022 * (1 - Math.max(tap(T.t0 + 0.32, 0.8), tap(T.tip, 1)));
  const lt = clamp(0.45 + 0.5 * S3D.lightAt(HOME.S, P), 0.45, 0.95), sh = h => { const n = parseInt(h.slice(1), 16); return `rgb(${(n >> 16) * lt | 0},${(n >> 8 & 255) * lt | 0},${(n & 255) * lt | 0})`; };
  const j = (rnd(Math.floor(t * 12) + 5) - 0.5) * 0.8, F = [px + j, py - lift * k];
  const d = [0.86, 0.5], q = [-d[1], d[0]], at = (p, a, b) => [p[0] + d[0] * a * u + q[0] * b * u, p[1] + d[1] * a * u + q[1] * b * u];
  X.save();
  X.fillStyle = `rgba(0,0,0,${0.35 * (1 - lift / 0.022) + 0.12})`; X.beginPath(); X.ellipse(px + 0.4 * u, py + 0.3 * u, 1.4 * u, 0.5 * u, 0, 0, 2 * Math.PI); X.fill();
  const K = at(F, 6.2, 0), H = at(K, 4.2, 1.4), W = at(H, 4.6, 0.4), E = at(W, 120, 6);
  // sleeve: graphite, chalk-white outline, off the bottom right edge
  X.lineJoin = 'round'; X.lineCap = 'round';
  const sl = [at(W, 0, -3.6), at(E, 0, -4.6), at(E, 0, 4.6), at(W, 0, 3.6)];
  X.beginPath(); sl.forEach((p, i) => i ? X.lineTo(...p) : X.moveTo(...p)); X.closePath();
  X.fillStyle = sh('#2E2F35'); X.fill(); X.strokeStyle = sh('#C8C4BC'); X.lineWidth = Math.max(2, 0.28 * u); X.stroke();
  // palm + curled fingers + thumb, then the index finger to the pad
  X.fillStyle = sh('#ECE8DF'); X.strokeStyle = sh('#9A968F'); X.lineWidth = Math.max(2, 0.22 * u);
  const ang = Math.atan2(d[1], d[0]);
  X.beginPath(); X.ellipse(...H, 4.6 * u, 3.6 * u, ang, 0, 2 * Math.PI); X.fill(); X.stroke();
  for (const b of [1.6, 3.0, 4.2]) { const c = at(K, 1.6, b); X.beginPath(); X.ellipse(...c, 1.5 * u, 0.85 * u, ang, 0, 2 * Math.PI); X.fill(); X.stroke(); }
  const th0 = at(H, -0.6, -2.6), th1 = at(H, -2.0, -3.3);
  X.lineWidth = 2.1 * u; X.strokeStyle = sh("#9A968F"); X.beginPath(); X.moveTo(...th0); X.lineTo(...th1); X.stroke();
  X.lineWidth = 2.1 * u - Math.max(2, 0.22 * u) * 2; X.strokeStyle = sh("#ECE8DF"); X.beginPath(); X.moveTo(...th0); X.lineTo(...th1); X.stroke();
  X.lineWidth = 1.75 * u; X.strokeStyle = sh('#9A968F'); X.beginPath(); X.moveTo(...F); X.lineTo(...K); X.stroke();
  X.lineWidth = 1.75 * u - Math.max(2, 0.22 * u) * 2; X.strokeStyle = sh('#ECE8DF'); X.beginPath(); X.moveTo(...F); X.lineTo(...K); X.stroke();
  X.restore();
}
function p05_home(t, cam, o = {}) {
  PLACES.home(t, { area: 'desk', cam, lid: 1, screen: 0.8, lines: 0, cursor: true,
    behind: () => { p05_pad(); if (!o.pov) p05_hero(t, o); }, back: () => p05_calendar(t, o), front: () => { if (o.pov) p05_finger(t); } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P05_C = {
  scale: cam3([0.25, 1.75, 5.6], [0, 1.5, 0], 40, { range: 2.6 }),                      // medium on the scale, eye level
  sitA: cam3([3.8, 1.72, -0.7], [6.4, 1.35, -1.5], 40, { range: 1.6 }),                  // standing height, a little wide
  sitB: cam3([4.2, 1.32, -1.05], [6.4, 1.0, -1.5], 37, { range: 1.5 }),                  // craned down with him as he sits
  tip: cam3([4.9, 1.26, -1.3], [6.4, 1.14, -1.85], 34, { range: 0.9, dof: 3 }),           // close: his hand at the laptop right, the calendar left
  pov: cam3([5.78, 1.08, -0.82], [6.1, 0.76, -1.5], 36, { range: 0.5, dof: 2 }),          // low over-shoulder from his left: the base and trackpad, the screen edge-on (~25 deg down)
};
let p05_cc = null;                              // close on the reward pan (the cost pan's tip, p04's end): the weight lands big
function p05_close() { if (p05_cc) return p05_cc; const R = ROOM.pans(P05_TIP0).R;
  return (p05_cc = cam3([R.p[0] - 0.35, R.p[1] + 0.45, 2.1], [R.p[0] - 0.05, R.p[1] + 0.1, 0], 34, { range: 1.0 })); }

// ---------- 5. views ----------
VIEW('c_scale_dark', (t, V) => {     // the lamp-lit scale, cost pan down; on "changed" a small weight lands on the reward pan, the beam twitches
  const T = p05_T();
  if (t >= T.close) {                 // cut in close on "be changed": the weight falls in and lands big on the reward pan (wall chalk out of frame)
    let c = S3D.push(p05_close(), clamp((t - T.close) / (V.t1 - T.close)), 0.08); c = S3D.pulse(c, t, T.land, 0.06);
    return p05_room(t, c);
  }
  let c = S3D.push(P05_C.scale, 1, 0.1); c = { ...c, pos: [c.pos[0] + 0.3 * V.u, c.pos[1], c.pos[2]] };   // slow drift sideways round the scale
  c = S3D.pulse(c, t, T.calc, 0.03); c = S3D.pulse(c, t, T.real, 0.04);
  p05_room(t, c);
});
VIEW('c_sits', (t, V) => {           // back at the desk: the hero sits down in front of the blank page; the camera cranes down with him
  const T = p05_T(), c = S3D.keys(t, [[V.t, P05_C.sitA], [T.sit + 0.5, P05_C.sitB], [V.t1, S3D.push(P05_C.sitB, 1, 0.06)]]);
  p05_home(t, c, { noCal: true });
});
VIEW('c_tip_tease', (t, V) => {      // POV insert, dutch back to level on "tip" as the finger taps the trackpad; cut to the close: 'the hard thing' writes and underlines itself
  const T = p05_T();
  if (t < T.cutT) {
    const B = P05_C.pov, c = S3D.keys(t, [[V.t, S3D.dutch(B, 8)], [T.tip, S3D.dutch(S3D.push(B, 1, 0.06), 0), 'out'], [T.cutT, S3D.push(B, 1, 0.09)]]);
    return p05_home(t, c, { typing: true, pov: true });
  }
  const A = P05_C.tip; let c = S3D.keys(t, [[T.cutT, A], [V.t1, S3D.push(A, 1, 0.1)]]);
  c = { ...c, focus: S3D.rack(t, T.write + 0.1, 0.35, 1.62, 2.75) };
  p05_home(t, c, { typing: true });
});

SHOT('p05', {
  plan(S) {
    const T = p05_T();
    sfx(T.land, 'metal-tap-pin', 0.3);                     // the small weight lands on the reward pan
    sfx(T.land + 0.03, 'lock-tap', 0.15);                  // the beam twitches
    sfx(T.sit + 0.38, 'wood-hard-hit', 0.18);              // he drops onto the chair
    sfx(T.t0 + 0.3, 'typewriter-click', 0.07);             // a light tap on the trackpad (POV insert)
    sfx(T.tip - 0.02, 'typewriter-click', 0.12);           // the tap on "tip"
    sfx(T.write, 'chalk-phrase', 0.22);                     // 'the hard thing' chalked
    sfx(T.under, 'chalk-line', 0.25);                     // the underline
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
