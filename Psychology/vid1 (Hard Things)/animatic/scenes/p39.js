// p39 (paragraph 39): "Make your progress something you can see. Tally marks on a calendar. A page count on a sticky note. A jar you
// drop a pebble into after every session."   (place: wall = home; the three ways to see progress, all at the hero's desk)
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js and p35: word times from the engine, one world function (p39_home)
// shared by both views, chalk arriving on its words.
// Views:
//   h4_calendar (desk end wall, close, front-on): the camera slides in from the left and squares up on the calendar (focus racks onto it
//     on "see"); the old chalk stays (report smear, 'fri' + ring, 'weak' red strike + x); two days already tallied, then a day's
//     tally on "Tally", the next on "marks", and a full gate of five inside Friday's ring on "calendar" (zoom pulse).
//   h4_sticky (laptop insert from the hero's side) + beat h4_jar: tight on the sticky note on the bezel, 'page count' and tally strokes
//     chalk on; on "A jar" the camera glides right and down to a glass jar of pebbles by the lamp; his right hand comes in from the top
//     right with a pebble pinched, lets go on "pebble", it drops in with a clink (zoom pulse), the hand leaves, a slow push holds.
// No person standee: inserts. Light: the desk lamp at 0.75 (CONTINUITY: dim after p04) + a modest local pool on the calendar (L3).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p39_t = null;
function p39_T() {
  if (p39_t) return p39_t;
  const sh = TL.shots.find(s => s.id === 'p39'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, see: w('see'), tally: w('Tally'), marks: w('marks'), cal: w('calendar'),
    page: w('page count'), sticky: w('sticky'), jar: w('A jar'), drop: w('drop'), pebble: w('pebble'), into: w('into'), session: w('session') };
  T.rel = T.pebble - 0.04;                         // the hand lets go
  T.land = T.rel + Math.sqrt(2 * 0.15 / 9.8);      // the pebble lands on the pile (falls 0.15 m)
  return (p39_t = T);
}

// ---------- 2. the props: a glass jar of pebbles by the lamp (3D base + pebbles; the glass walls chalk-drawn after the render) ----------
const P39_J = [5.80, 0.75, -1.92], P39_JR = 0.06, P39_JH = 0.15;      // jar: bottom centre (on the desk), radius, height
const P39_DROP0 = [5.80, P39_J[1] + 0.2, -1.915];                       // where the pinched pebble is let go (above the mouth)
const P39_PILE = P39_J[1] + 0.05;                                        // the top of the pebble pile
function p39_pebY(t) {                                                    // the dropped pebble's height (free fall, a tiny bounce)
  const T = p39_T(), dt = t - T.rel; if (dt <= 0) return P39_DROP0[1];
  const y = P39_DROP0[1] - 0.5 * 9.8 * dt * dt; if (y > P39_PILE) return y;
  const b = t - T.land; return P39_PILE + Math.max(0, 0.012 * Math.sin(Math.min(1, b / 0.12) * Math.PI));
}
function p39_props(t) {
  const S = HOME.S, T = p39_T();
  const g = S3D.pool(S, 'p39 jar', () => { const g = S3D.group([0, 0, 0]);
    S3D.cyl(P39_JR, P39_JR, 0.006, '#5E6268', [0, 0.003, 0], { parent: g, seg: 28, idg: 'p39jarB' });
    for (let i = 0; i < 16; i++) { const a = i * 2.4, r = (i < 7 ? 0.04 : 0.024) * (0.6 + 0.4 * rnd(i + 3)), y = 0.01 + (i < 7 ? 0 : i < 13 ? 0.014 : 0.026) + 0.004 * rnd(i);
      const m = S3D.sphere(0.012 + 0.005 * rnd(i + 9), ['#7A7771', '#8E8B85', '#6A6863', '#9D9990'][i % 4], [Math.cos(a) * r, y, Math.sin(a) * r], { parent: g, seg: 12, idg: 'p39peb' + i });
      m.scale.set(1.2, 0.58, 1.05); }
    S3D.contactShadow(0, 0.001, 0, 0.17, 0.17, 0.55);
    return g; });
  g.position.set(...P39_J);
  if (t >= T.rel) { const p = S3D.pool(S, 'p39 pebble', () => { const g = S3D.group([0, 0, 0]);
      const m = S3D.sphere(0.014, '#9D9990', [0, 0, 0], { parent: g, seg: 12, idg: 'p39drop' }); m.scale.set(1.2, 0.6, 1.0); return g; });
    p.position.set(P39_DROP0[0], p39_pebY(t), P39_DROP0[2]); p.rotation.z = Math.min(1, (t - T.rel) * 3) * 0.6; }
}
function p39_glass() {                                                    // the jar's glass: faint body, rim and base ellipses, a highlight
  const ring = (y, n = 28) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pts.push(S3D.toScreen([P39_J[0] + Math.cos(a) * P39_JR, y, P39_J[2] + Math.sin(a) * P39_JR])); } return pts; };
  const top = ring(P39_J[1] + P39_JH), bot = ring(P39_J[1] + 0.004);
  if (top.some(p => !p || p[2] <= 0.05)) return;
  const k = S3D.ppm(P39_J), lw = Math.max(1.5, 0.0028 * k);
  const ext = pts => { let l = pts[0], r = pts[0]; for (const p of pts) { if (p[0] < l[0]) l = p; if (p[0] > r[0]) r = p; } return [l, r]; };
  const [tl, tr] = ext(top), [bl, br] = ext(bot);
  X.save();
  X.beginPath(); X.moveTo(tl[0], tl[1]); X.lineTo(bl[0], bl[1]); X.lineTo(br[0], br[1]); X.lineTo(tr[0], tr[1]); X.closePath();
  X.fillStyle = 'rgba(190,200,206,0.07)'; X.fill();
  X.strokeStyle = 'rgba(214,218,220,0.5)'; X.lineWidth = lw; X.lineCap = 'round';
  X.beginPath(); X.moveTo(tl[0], tl[1]); X.lineTo(bl[0], bl[1]); X.moveTo(tr[0], tr[1]); X.lineTo(br[0], br[1]); X.stroke();
  X.beginPath(); top.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.closePath(); X.strokeStyle = 'rgba(222,225,226,0.62)'; X.lineWidth = lw * 1.3; X.stroke();
  X.beginPath(); bot.filter(p => p[1] >= (bl[1] + br[1]) / 2 - 1).sort((a, b) => a[0] - b[0]).forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.strokeStyle = 'rgba(214,218,220,0.4)'; X.lineWidth = lw; X.stroke();
  const hx = lerp(tl[0], tr[0], 0.25), hb = lerp(bl[0], br[0], 0.25);       // a soft vertical highlight on the glass
  X.strokeStyle = 'rgba(235,236,236,0.22)'; X.lineWidth = lw * 2.4; X.beginPath(); X.moveTo(hx, tl[1] + 0.02 * k); X.lineTo(hb, bl[1] - 0.025 * k); X.stroke();
  X.restore();
}

// ---------- 3. his right hand (the cast's HAND in screen space): in from the top right, a pebble pinched; lets go; leaves ----------
const P39_HANG = 1.95;      // wrist -> fingertips: down and a little left (the hero sits behind the camera, his right hand comes from screen-right)
const P39_PEB = [1.56, 0.42];   // the pebble's centre in hand units (x along the fingers, y toward the thumb)
// DRAW pass (8 Dec): the cast's 'pinch' laid thumb over finger and read as a pointing finger; this pinch opens a gap between the
// index tip and the thumb tip with the pebble held in it (cast.js helpers, the same palm / curled fingers / fitted sleeve as HAND).
function p39_pinchHand(o) {
  const U = o.size, ca = Math.cos(o.ang), sa = Math.sin(o.ang), sd = 39 + Math.floor(o.t * 12) % 3, wob = U * 0.012;
  const L = ([x, y]) => [o.x + (x * ca - y * sa) * U, o.y + (x * sa + y * ca) * U];
  const lw = Math.max(1.6, U * 0.07), M = (pts, i) => wobPts(pts.map(L), wob, sd + i), piece = (pts, i) => castPoly(M(pts, i), o.fill, lw, o.line);
  const ln = (pts, i, w = 0.75) => { X.save(); X.lineCap = 'round'; X.strokeStyle = o.line; X.lineWidth = lw * w; P(M(pts, i), false); X.stroke(); X.restore(); };
  X.save();
  const sl = 7, w = 0.4, w0 = w * 1.12;                                                       // the fitted cuff (as HAND sleeve: 'fit')
  castPoly(M(densify([[-sl, -w0], [0.12, -w], [0.12, w], [-sl, w0]], 8), 1), CN.top, lw * 1.1, CAST_LINE);
  ln([[-0.32, -w * 1.02], [-0.32, w * 1.02]], 9, 0.7);
  piece(rrPts(-0.06, -0.42, 1.02, 0.84, 0.3), 2);                                             // the back of the hand
  piece(rrPts(0.68, -0.48, 0.46, 0.6, 0.2), 3);                                               // middle, ring, little finger curled under
  [-0.32, -0.12].forEach((y, i) => ln([[0.74, y], [1.12, y]], 20 + i, 0.6));
  piece(handCap(0.84, 0.1, 1.26, 0.06, 0.112), 4); piece(handCap(1.24, 0.06, 1.46, 0.17, 0.104), 6);   // the index finger, bent in at the tip
  ln([[1.2, -0.02], [1.27, 0.12]], 24, 0.55);                                                 // its knuckle crease
  const c = L(P39_PEB), r = 0.014 * o.ppm;                                                    // the pebble, held between the two tips
  X.save(); X.fillStyle = '#9D9990'; X.strokeStyle = '#3A3936'; X.lineWidth = Math.max(1.5, r * 0.12);
  X.beginPath(); X.ellipse(c[0], c[1], r * 1.2, r * 0.75, o.ang + Math.PI / 2, 0, Math.PI * 2); X.fill(); X.stroke(); X.restore();
  piece(handCap(0.28, 0.44, 1.0, 0.74, 0.14), 5); piece(handCap(0.98, 0.74, 1.44, 0.68, 0.122), 7);    // the thumb, its tip on the pebble's far side
  ln([[1.3, 0.6], [1.4, 0.58]], 25, 0.5);                                                     // the thumbnail
  X.restore();
  return { tip: L(P39_PEB) };
}
function p39_hand(t) {
  const T = p39_T(), ppm = S3D.ppm(P39_DROP0), U = 0.07 * ppm, shape = t < T.rel ? 'pinch' : 'open';
  const P = S3D.toScreen(P39_DROP0); if (!P) return;
  const ca = Math.cos(P39_HANG), sa = Math.sin(P39_HANG);
  const o = [(P39_PEB[0] * ca - P39_PEB[1] * sa) * U, (P39_PEB[0] * sa + P39_PEB[1] * ca) * U], wHold = [P[0] - o[0], P[1] - o[1]];
  const out = [wHold[0] + Math.cos(P39_HANG) * -U * 5, wHold[1] + Math.sin(P39_HANG) * -U * 5];    // back along the arm, off the frame
  const inU = ease(clamp((t - (T.jar + 0.1)) / 0.5)), outU = ease(clamp((t - (T.rel + 0.35)) / 0.6));
  const u = inU * (1 - outU); if (u <= 0.001) return;
  const lift = t >= T.rel ? 0.25 * U * ease(clamp((t - T.rel) / 0.2)) : 0;                             // the fingers spring open, the hand lifts a hair
  const wx = lerp(out[0], wHold[0], u), wy = lerp(out[1], wHold[1], u) - lift;
  if (t < T.rel) p39_pinchHand({ x: wx, y: wy, ang: P39_HANG, size: U, ppm, fill: '#CFCAC0', line: '#7E7A74', t });   // pebble pinched (2D until let go)
  else HAND({ x: wx, y: wy, ang: P39_HANG, size: U, thumb: 1, shape, sleeve: 'fit', sleeveLen: 7, fill: '#CFCAC0', line: '#7E7A74', t, seed: 39 });
}

// ---------- 4. the home desk (one world function of t) and its chalk ----------
const P39_CALPOOL = [6.75, 1.95, -2.25];          // a modest local light on the calendar, above and in front of it (never in frame)
function p39_calTally(t) {                         // tallies in the day squares of Friday's row: two old days, then one per phrase
  const T = p39_T();
  return sf => { const a = faceA(sf); if (a <= 0) return;
    for (const [c, n, t0] of [[0, 2, null], [1, 3, null], [2, 4, T.tally], [3, 3, T.marks], [4, 5, T.cal]]) {
      if (t0 !== null && t < t0) continue;
      const [x, y] = sf.at((c + 0.5) / 7, 2.55 / 5);
      X.save(); X.globalAlpha = a; chalkTally(x, y, sf.size(0.06), n, CN.chalkW, { surface: sf, t0: t0 ?? undefined, per: 0.09, name: 'p39 cal' + c }); X.restore(); } };
}
function p39_home(t, cam, o = {}) {
  PLACES.home(t, { area: 'desk', cam, lamp: 0.75, lid: 1, lines: 0.6, screen: o.screen ?? 0.8, sticky: true,
    props: () => { if (o.jar) p39_props(t); },
    behind: () => S3D.light(HOME.S, 'L3', o.pool || { p: P39_CALPOOL, c: RGB('#E9DFCB', 0.55 * buzz(t, 39)), r: 1.9 }),
    front: () => { if (o.front) o.front(); } });
}

// ---------- 5. cameras (metres; level or gently down, never past 35 degrees) ----------
const P39_C = {
  calIn: cam3([5.35, 1.37, -2.0], [7.6, 1.42, -2.4], 37, { range: 1.0 }),       // from the left, a little wider: the calendar comes square
  calSq: cam3([5.72, 1.42, -2.42], [7.6, 1.41, -2.42], 31, { range: 1.0 }),     // "Tally": square on the calendar
  calFri: cam3([5.72, 1.42, -2.38], [7.6, 1.40, -2.34], 31, { range: 1.0 }),    // drifting toward Friday's ring
  stA: cam3([6.1, 1.05, -1.66], [5.67, 0.986, -1.712], 36, { range: 0.35, dof: 2 }),   // the laptop corner, the sticky note on the bezel (aim centred on the note, 8 Dec FIX)
  stB: cam3([5.95, 1.04, -1.72], [5.67, 0.986, -1.712], 30, { range: 0.25, dof: 2 }), // tight on the note
  jar: cam3([6.22, 1.0, -1.74], [5.80, 0.9, -1.9], 33, { range: 0.45, dof: 2 }),     // "A jar": the jar of pebbles by the lamp
};

// ---------- 6. the views ----------
VIEW('h4_calendar', (t, V) => {      // slide in and square up on the calendar; tallies on "Tally" / "marks", Friday's gate on "calendar"
  const T = p39_T();
  let c = S3D.keys(t, [[V.t, P39_C.calIn], [T.tally + 0.1, P39_C.calSq], [V.t1, S3D.push(P39_C.calFri, 1, 0.1)]]);
  c = { ...c, focus: S3D.rack(t, T.see - 0.35, 0.5, 1.0, 1.95) };
  c = S3D.pulse(c, t, T.cal + 0.3, 0.05);
  p39_home(t, c, { front: () => HOME.calChalk(t, { weak: true, more: p39_calTally(t) }) });
});

VIEW('h4_sticky', (t, V) => {        // the sticky note gets its page count; beat "A jar": glide to the jar, a pebble drops in (clink)
  const T = p39_T();
  let c = S3D.keys(t, [[V.t, P39_C.stA], [T.sticky + 0.2, P39_C.stB], [T.jar - 0.05, S3D.push(P39_C.stB, 1, 0.03)],
    [T.jar + 0.45, P39_C.jar, 'out'], [V.t1, S3D.push(P39_C.jar, 1, 0.12)]]);
  c = S3D.pulse(c, t, T.land, 0.05);
  p39_home(t, c, { jar: true, screen: 0.45, pool: { p: [6.15, 1.2, -1.8], c: [0, 0, 0], r: 0.9 },
    front: () => {
      HOME.text('sticky', 'page count', 0.5, 0.24, 0.0075, { t0: T.page - 0.05, dur: 0.45, name: 'p39 page', check: t < T.jar - 0.1 });
      HOME.tally('sticky', 0.2, 0.66, 0.012, 8, CN.chalkW, { t0: T.page + 0.35, per: 0.09, name: 'p39 sticky', check: t < T.jar - 0.1 });
      if (t >= T.jar - 0.1) { p39_glass(); p39_hand(t); } } });
});

SHOT('p39', {
  plan(S) {
    const T = p39_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.02, 'short-wind-swoosh', 0.08);             // the slide in to the calendar
    sfx(T.tally, 'chalk-tick', 0.16);                        // a day's tally
    sfx(T.marks, 'chalk-word', 0.14);                        // the next day's
    sfx(T.cal, 'pen-signing', 0.16);                          // Friday's gate of five
    sfx(T.page - 0.05, 'pen-writing', 0.14);                  // 'page count' + strokes on the sticky
    // swoosh cut 10 Dec: sfx(T.jar, 'quick-swoosh-accent', 0.08);                  // the glide to the jar
    sfx(T.land, 'coins-clink', 0.28);                         // the pebble clinks into the jar
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
