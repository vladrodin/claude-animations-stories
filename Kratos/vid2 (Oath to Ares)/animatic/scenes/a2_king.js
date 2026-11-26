// a2_king (72.96-79.34, field_night): "The barbarians' king, a giant in furs, knocked Kratos down. For the first time, he could
// not win."  {serious}: grim, no gags.  (layout copied from the pilot a1_fifty.js; a2_horde's sprites, sword and torch helpers reused)
// Staging: king_walk (LowAngle Medium): Kratos stands bloodied inside the ring of barbarians (left of frame, facing right / east),
// breathing hard; lightning on "The barbarians'" shows a giant shape in the smoke between the fires on the right; the barbarians'
// king steps out of the smoke on "king", twice Kratos's size, furs and beard, the hammer on his shoulder, the fire behind him; the
// ring backs off and parts to let him through; Kratos sets his guard on "giant"; the camera pushes in low on the king as he cocks
// the hammer back on "furs". king_hit (Medium, a new size and a whip left): the swing on "knocked" (smear arc, the sword snaps, a
// burst, Shake); Kratos flies left with his broken hilt, crashes on his back in the mud and slides; the blade tip spins up and
// stabs into the mud. Beat "For the first time" (Wide): Kratos heaves himself up and drops onto his knees in the mud; the king
// strides over and raises his huge spiked hammer above him; the ring roars. Beat "he could not win" (CloseUp): Kratos on his knees,
// staring down at his empty, shaking hands; the broken blade in the mud beside him; the hammer's shadow creeps over him.
// The place field_night is shared (crown: true keeps a2_horde's torch crown and crest crowd).

// ---------- 1. constants and word times ----------
// Kratos: start x (where a2_massacre's ring has him), depth line, scale; crash point and the kneel spot (kept until a3_blades)
const A2K = { kx0: 978, ky: 1040, kS: 0.6, crash: 800, kneel: 760, kyK: 1000,   // kneel spot (760, 1000) = a3_sky's
  // the king: start (in the smoke), the striking spot, the spot over the kneeling Kratos; feet y; scale (x1.9 inside KING = 2x Kratos)
  gx0: 1730, gxHit: 1497, gxEnd: 1000, gy0: 986, gy: 1012, gS: 0.6 };   // end (1000, 1012) = a3_sky's king
let a2k_t = null;
function a2k_T() {
  if (a2k_t) return a2k_t;
  const sh = TL.shots.find(s => s.id === 'a2_king'), vw = n => sh.views.find(v => v.v === n), w = p => wordAt(p, 1, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, hit0: vw('king_hit').t, mud: vw('king_hit').beats[0].t, close: vw('king_hit').beats[1].t,
    barb: w("The barbarians'"), king: w('king'), giant: w('giant'), furs: w('furs'), knocked: w('knocked'), down: w('down'),
    first: w('first time'), could: w('could not'), win: w('win') };
  T.flash1 = T.barb + 0.06;                   // lightning shows a giant shape in the smoke
  T.out = T.barb + 0.45;                      // ... he steps out of it (the smoke parts round him), clear by "king"
  T.stop = T.furs - 0.12;                     // he plants his feet at striking distance
  T.wind = T.furs - 0.02;                     // and cocks the hammer back
  T.hit = T.knocked + 0.12;                   // the blow lands on "knocked" (the word starts 0.08 s after this cut time)
  T.sw = T.hit - 0.13;                        // the swing
  T.crash = T.hit + 0.6;                      // Kratos hits the mud on his back
  T.walk = T.hit + 0.42;                      // the king lifts the hammer and strides after him
  T.arrive = T.first + 0.2;                   // ... arrives over him
  T.up = T.mud + 0.02;                        // Kratos heaves himself up (he starts lifting his head and shoulders before the reframe) ...
  T.knees = T.first + 0.06;                   // ... and drops onto his knees on "first"
  T.raise = T.first + 0.14;                   // the hammer goes up over him
  T.palms = T.close + 0.06;                   // he looks down at his empty hands
  T.flash2 = T.win + 0.04;                    // far lightning in the close-up
  return (a2k_t = T);
}
POSES.a2k_guard = [0.55, -0.2, 'fist'];     // Kratos: the sword up in front, on guard
POSES.a2k_block = [0.5, -0.55, 'fist'];     // ... raised high to block the blow
POSES.a2k_fling = [0.35, -0.85, 'fist'];    // flung up by the blow (still gripping the hilt)
POSES.a2k_limp = [0.14, 0.88, 'open'];      // arms hanging, open hands
POSES.a2k_push = [0.3, 0.95, 'open'];       // pushing up from the mud
POSES.a2k_palms = [-0.14, 0.02, 'open'];    // both open hands held up in front of his chest, apart (screen-right arm; the left mirrors)
POSES.a2k_carry = [0.42, 0.42, 'fist'];     // the king: the hammer carried on his shoulder
POSES.a2k_back = [-0.42, -0.78, 'fist'];    // ... cocked back over the shoulder
POSES.a2k_fwd = [0.8, 0.1, 'fist'];         // ... swung through in front
POSES.a2k_low = [0.7, 0.55, 'fist'];        // ... the follow-through, low in front
POSES.a2k_raise = [0.32, -0.92, 'fist'];    // ... raised over Kratos

// ---------- 2. the king: where he is, his hammer, his walk ----------
// path: in the smoke -> striking spot (slow, 92 px/s), then after the blow -> over the kneeling Kratos (long strides)
function a2k_gx(t) { const T = a2k_T();
  if (t < T.walk) return lerp(A2K.gx0, A2K.gxHit, clamp((t - T.t0) / (T.stop - T.t0)));
  return lerp(A2K.gxHit, A2K.gxEnd, ease((t - T.walk) / (T.arrive - T.walk))); }
function a2k_gy(t) { const T = a2k_T(); return lerp(A2K.gy0, A2K.gy, ease((t - T.t0) / (T.stop - T.t0))); }
// steps: [start, end, period]: a heavy step lands on every period (lift 0); used for the bob and for the footstep sounds
function a2k_steps() { const T = a2k_T(); return [[T.t0, T.stop, 0.62], [T.walk + 0.05, T.arrive, 0.36]]; }
function a2k_glift(t) { for (const [a, b, p] of a2k_steps()) if (t >= a && t < b) return Math.abs(Math.sin(Math.PI * (twos(t) - a) / p)) * 12; return 0; }
// the arm (screen-right arm of the rig = his front arm as he faces left) and the hammer angle (0 = head up, + = toward his front).
// Overhead blow: carried on the shoulder -> raised high with the head hanging down his back ("furs") -> over the top and down into
// Kratos ("knocked") -> into the mud -> back on the shoulder for the walk -> raised over the kneeling Kratos ("first time").
function a2k_garm(t) { const T = a2k_T();
  return poseAt(t, 1, [[0, 'a2k_carry'], [T.wind, 'a2k_raise'], [T.sw, 'a2k_fwd'], [T.hit + 0.04, 'a2k_low'], [T.walk, 'a2k_carry'], [T.raise, 'a2k_raise']], 0.3); }
function a2k_gang(t) { const T = a2k_T();
  const K = [[T.t0, -0.85], [T.wind, -0.85], [T.wind + 0.42, -2.05], [T.sw, -2.05], [T.hit, 1.83], [T.hit + 0.16, 2.12], [T.walk, 2.12], [T.walk + 0.4, -0.85], [T.raise, -0.85], [T.raise + 0.36, 0.8]];
  for (let i = 0; i < K.length - 1; i++) { const [ta, a] = K[i], [tb, b] = K[i + 1]; if (t < tb) return lerp(a, b, i === 3 ? 0.25 * easeIn((t - ta) / (tb - ta)) + 0.75 * clamp((t - ta) / (tb - ta)) : ease((t - ta) / Math.max(0.01, tb - ta))); }
  return 0.8 + 0.03 * Math.sin(t * 2.2);   // held up: the weight sways a little
}
function a2k_gopts(t) {
  const T = a2k_T(), swing = t >= T.sw - 0.05 && t < T.hit + 0.3, raised = t >= T.raise;
  return { t, x: a2k_gx(t), y: a2k_gy(t), s: A2K.gS, flip: true, seed: 9, look: 1, R: a2k_garm(t), L: poseAt(t, -1, [[0, 'hold'], [T.sw, 'stop'], [T.walk, 'hold'], [T.raise, 'cheer']], 0.3),
    lift: a2k_glift(t), eyes: raised ? 'half' : 'open', mouth: swing ? 'yell' : 'smirk', brow: 'angry', sq: 1.03, headTilt: raised ? 0.1 : 0,
    tilt: swing ? (t < T.hit ? -0.06 : 0.08) : t >= T.wind && t < T.sw ? -0.05 : raised ? 0.04 : -0.02 * Math.sin(twos(t) * 5) };
}
// the king's figure transform, the same as cast.js drawFig does it (so the hammer can be drawn behind him with the hand exact)
function a2k_gfig(o) { const S = baseS({ ...o, brow: o.brow || 'angry' }, 9), J = cskel(ST_BARB.p, S), s = o.s * 1.9;
  const toW = q => { const x0 = -q[0], y0 = q[1] - (S.lift || 0), c = Math.cos(S.tilt), sn = Math.sin(S.tilt); return [o.x + (x0 * c - y0 * sn) * s / S.sq, o.y + (x0 * sn + y0 * c) * s * S.sq]; };
  return { S, J, s, toW }; }
function a2k_ghead(t) { const o = a2k_gopts(t), F = a2k_gfig(o), h = F.J.ha[1], a = a2k_gang(t), L = 285 * 0.9;
  return F.toW([h[0] + Math.sin(a) * L, h[1] - Math.cos(a) * L]); }
function a2k_hammerAt(o, ang) { const F = a2k_gfig(o), h = F.J.ha[1];
  X.save(); X.translate(o.x, o.y); X.rotate(F.S.tilt); X.scale(-F.s / F.S.sq, F.s * F.S.sq); X.translate(0, -(F.S.lift || 0)); ST = ST_BARB; hammer(h[0], h[1], ang, 0.9); X.restore(); }
function a2k_king(t) {
  const o = a2k_gopts(t), ang = a2k_gang(t), back = ang < -0.3;   // the hammer is behind him while its head hangs back over his shoulder
  if (back) a2k_hammerAt(o, ang);
  const G = KING({ ...o, hammer: back ? null : ang });
  if (o.mouth === 'yell') a2h_yell(G, t, 9);
  return G;
}
// the swing's smear: the hammer head's path over the last 0.16 s as a tapered pale crescent
function a2k_smear(t) {
  const T = a2k_T(); if (t < T.sw || t > T.hit + 0.22) return;
  const a = Math.max(T.sw, t - 0.16), b = Math.min(t, T.hit + 0.06), n = 16, pts = [];
  for (let i = 0; i <= n; i++) pts.push(a2k_ghead(lerp(a, b, i / n)));
  const fade = t > T.hit + 0.06 ? 1 - (t - T.hit - 0.06) / 0.16 : 1, up = [], dn = [];
  for (let i = 0; i <= n; i++) { const p = pts[i], q = pts[Math.min(n, i + 1)], r = pts[Math.max(0, i - 1)], dx = q[0] - r[0], dy = q[1] - r[1], l = Math.hypot(dx, dy) || 1, w = 3 + 58 * Math.pow(i / n, 1.4);
    up.push([p[0] - dy / l * w, p[1] + dx / l * w]); dn.push([p[0] + dy / l * w, p[1] - dx / l * w]); }
  X.save(); X.globalAlpha = 0.62 * fade; P([...up, ...dn.reverse()]); X.fillStyle = '#efe6d6'; X.fill(); X.restore();
}

// ---------- 3. Kratos: guard, the blow, the flight, the mud, his knees ----------
function a2k_kstate(t) {
  const T = a2k_T();
  if (t < T.hit) return { mode: 'stand', x: A2K.kx0, y: A2K.ky };
  if (t < T.crash) { const u = (t - T.hit) / (T.crash - T.hit);
    return { mode: 'fly', u, x: lerp(A2K.kx0, A2K.crash, 1 - Math.pow(1 - u, 1.4)), y: lerp(A2K.ky, A2K.kyK, u) - 4 * 120 * u * (1 - u), tilt: -1.4 * ease(u * 1.1) }; }
  if (t < T.mud) { const u = clamp((t - T.crash) / 0.38);   // on his back, sliding through the mud; he tries to lift his head
    return { mode: 'lie', x: lerp(A2K.crash, A2K.kneel + 14, easeOut(u)), y: A2K.kyK - 16 - (t < T.crash + 0.1 ? 10 * Math.sin(Math.PI * (t - T.crash) / 0.1) : 0), tilt: -1.47 + 0.08 * ease((t - T.crash - 0.4) / 0.2) + 0.2 * ease((t - T.mud + 0.2) / 0.2) }; }
  const u = clamp((t - T.up) / (T.knees - T.up));   // he heaves himself up from his back onto his knees (pivot at the knees)
  return { mode: 'kneel', x: lerp(A2K.kneel + 14, A2K.kneel, ease(u)), y: A2K.kyK, tilt: u < 1 ? lerp(-1.25, 0.1, ease(u)) : 0.1 * (1 - spring(t - T.knees)) + 0.05 };
}
// the close-up face and hands (drawn over the rig, in its local px): eyes wide open with the pupils low, looking down at his hands;
// a worried brow (inner ends raised, heavy); both palms open toward us with the fingers spread
function a2k_cuFront(J, S) {
  const ink = ST.faceInk || ST.ink;
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, lw = ST.lw * (ST.faceW || 1) * 1.6;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02;
      X.save(); ell(x, y, r * 0.13, r * 0.09); X.clip(); shape(ptsEll(x + (S.look || 0) * r * 0.03, y + r * 0.045, r * 0.06, r * 0.06, 12), ink, { noLine: true, detail: true }); X.restore();
      stroke([[x + k * r * 0.2, y - r * 0.17], [x + k * r * 0.02, y - r * 0.22], [x - k * r * 0.11, y - r * 0.33]], { lw, col: ink, detail: true, smooth: true }); } });
  const skin = ST.c.skin;
  for (const k of [0, 1]) { const h = J.ha[k], sg = k ? 1 : -1;
    for (let f = 0; f < 4; f++) { const a = -Math.PI / 2 + sg * (-0.38 + f * 0.26); shape(ptsCap([h[0] + Math.cos(a) * 8, h[1] - 4 + Math.sin(a) * 8], [h[0] + Math.cos(a) * 30, h[1] - 4 + Math.sin(a) * 30], 9, 8, 6), skin); }
    shape(ptsCap([h[0] - sg * 8, h[1] + 2], [h[0] - sg * 26, h[1] - 10], 10, 9, 6), skin);   // thumb, toward the middle
    shape(ptsEll(h[0], h[1] + 2, 17, 15, 18), skin);                                       // palm
    stroke([[h[0] - sg * 8, h[1] + 6], [h[0] + sg * 7, h[1] - 2]], { lw: ST.lw * 0.6, col: ink, detail: true, smooth: true }); }   // palm crease
}
function a2k_kratos(t) {
  const T = a2k_T(), st = a2k_kstate(t), heave = 1 + 0.022 * Math.sin(t * 8.5);
  let o;
  if (st.mode === 'stand') {
    const guard = t >= T.giant, shock = t >= T.king && t < T.giant + 0.25;
    o = { R: poseAt(t, 1, [[0, 'hold'], [T.giant, 'a2k_guard'], [T.sw - 0.12, 'a2k_block']], 0.28), L: guard ? 'hold' : 'rest', look: 1,
      eyes: shock ? 'big' : 'open', brow: shock ? 'up' : 'angry', mouth: t >= T.furs + 0.1 ? 'yell' : shock ? 'O' : 'flat', headTilt: shock ? -0.08 : 0.03,
      tilt: guard ? 0.05 : 0, sq: heave };
  } else if (st.mode === 'fly') {
    o = { R: 'a2k_fling', L: [-0.62, -0.6, 'open'], look: 1, eyes: 'big', brow: 'up', mouth: 'O', tilt: st.tilt, tuck: true };
  } else if (st.mode === 'lie') {
    const raise = clamp((t - T.crash - 0.45) / 0.25);
    o = { R: [0.62, 0.3, 'open'], L: [-0.7, 0.1, 'open'], look: 0.4, eyes: t < T.crash + 0.3 ? 'half' : 'open', brow: 'up', mouth: 'O', tilt: st.tilt, headTilt: -0.2 * raise };
  } else {
    const rising = t < T.knees, closeup = t >= T.close;
    o = { R: closeup ? poseAt(t, 1, [[0, 'a2k_limp'], [T.palms, 'a2k_palms']], 0.45) : rising ? 'a2k_push' : 'a2k_limp',
      L: closeup ? poseAt(t, -1, [[0, 'a2k_limp'], [T.palms, 'a2k_palms']], 0.45) : rising ? 'a2k_push' : 'a2k_limp',
      look: closeup ? 0.15 : 0.9, headTilt: closeup ? 0.16 * ease((t - T.palms) / 0.5) : rising ? 0 : -0.14 * ease((t - T.raise) / 0.4),
      eyes: closeup ? 'blank' : t >= T.raise ? 'big' : 'open', brow: closeup ? 'none' : 'up', mouth: t >= T.raise ? 'O' : 'flat', front: closeup ? a2k_cuFront : null,
      tilt: st.tilt, sq: heave };
    // the hands shake a little in the close-up (shock), fast and small
    if (closeup && t >= T.palms + 0.3) for (const k of ['R', 'L']) { const a = o[k]; o[k] = [a[0] + 0.04 * Math.sin(t * 53 + (k === 'R' ? 0 : 2)), a[1] + 0.035 * Math.sin(t * 41 + (k === 'R' ? 1 : 0)), a[2]]; }
  }
  if (st.mode !== 'stand') flatShadow(st.x - (st.mode === 'lie' ? 70 : st.mode === 'fly' ? 40 * st.u : 10), lerp(A2K.ky, A2K.kyK, st.mode === 'fly' ? st.u : 1) + 2, (st.mode === 'lie' ? 260 : 150) * A2K.kS, 0.3 * (st.mode === 'fly' ? 1 - 0.5 * Math.sin(Math.PI * st.u) : 1));
  // kneeling: a3_sky's kneeling Kratos (one knee down, one up), so the pose carries straight on through a2_oath into a3_sky
  const K = (st.mode === 'kneel' ? a3sky_KRATOS : KRATOS)({ t, x: st.x, y: st.y, s: A2K.kS, seed: 11, bloody: 1, noShadow: st.mode !== 'stand', ...o });
  // the sword: whole until the blow; then the broken hilt in his fist until he hits the mud
  if (t < T.hit) a2h_sword(K.hands[1], st.mode === 'stand' && t >= T.giant ? (t >= T.sw - 0.12 ? -0.35 : 0.18) : 0.55, A2K.kS);
  else if (t < T.crash) a2k_stub(K.hands[1], 0.2 + st.tilt + 6 * (t - T.hit), A2K.kS);
  return K;
}
// the broken xiphos: grip, guard and a jagged stub of blade (same shapes as a2_horde's a2h_sword)
function a2k_stub(h, ang, s) {
  X.save(); X.translate(h[0], h[1]); X.rotate(ang); X.scale(s, s);
  P([[-5, 18], [5, 18], [5, -6], [-5, -6]]); fl('#4a2a1a', 3);
  P([[-16, -6], [16, -6], [14, -14], [-14, -14]]); fl('#b88a3a', 3);
  P([[-7, -14], [7, -14], [8.4, -34], [3, -29], [0, -40], [-4, -30], [-8.4, -36]]); fl('#cfc8bc', 3);
  X.restore();
}
// the broken-off blade: from the break to the point (local origin at its middle)
function a2k_tip(x, y, ang, s) {
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); X.translate(0, 78);
  P([[-8.4, -36], [-4, -30], [0, -40], [3, -29], [8.4, -34], [11, -70], [5, -110], [0, -122], [-5, -110], [-11, -70]]); fl('#cfc8bc', 3);
  X.beginPath(); X.moveTo(0, -44); X.lineTo(0, -108); ink(2, 0.5, '#7a746a'); X.restore();
}
// the blade tip: spins up off the blow and stabs point-first into the mud beside where Kratos will kneel
const A2K_TIP = { land: [690, 992], dur: 0.95, g: 1500 };
let a2k_tip0 = null;
function a2k_bladeTip(t) {
  const T = a2k_T(); if (t < T.hit) return;
  if (!a2k_tip0) { const h = a2k_ghead(T.hit); a2k_tip0 = [h[0] - 26, h[1] + 4]; }   // it breaks off where the hammer hits
  const [x0, y0] = a2k_tip0, [x1, y1] = A2K_TIP.land, D = A2K_TIP.dur, d = t - T.hit;
  const vx = (x1 - x0) / D, vy = (y1 - y0 - 0.5 * A2K_TIP.g * D * D) / D, aEnd = Math.PI + 0.22;
  if (d < D) { a2k_tip(x0 + vx * d, y0 + vy * d + 0.5 * A2K_TIP.g * d * d, lerp(-0.35, aEnd - 4 * Math.PI, d / D), A2K.kS); return; }
  // stuck: the point buried in the mud, a ring of mud round it, a small quiver as it lands
  const q = d - D < 0.3 ? 0.08 * Math.exp(-12 * (d - D)) * Math.sin(60 * (d - D)) : 0;
  X.save(); X.beginPath(); X.rect(x1 - 200, y1 - 300, 400, 300 + 4); X.clip();
  a2k_tip(x1 + Math.sin(aEnd) * 24, y1 - Math.cos(aEnd) * 24 - 30, aEnd + q, A2K.kS); X.restore();
  ell(x1, y1 + 2, 16, 4.5); X.fillStyle = '#21180f'; X.fill();
}
// the hilt he lets go of when he hits the mud: it lies flat beside him
function a2k_hilt(t) { const T = a2k_T(); if (t < T.crash + 0.06) return; const b = t < T.crash + 0.26 ? Math.sin(Math.PI * (t - T.crash - 0.06) / 0.2) * 8 : 0;
  a2k_stub([A2K.kneel + 92, A2K.kyK + 8 - b], -1.62, A2K.kS); }

// ---------- 4. the mud, splashes, the blow's burst ----------
function a2k_puddle(t) {   // the churned mud where he lands (part of the ground: there from the start)
  X.save(); ell(A2K.kneel + 10, A2K.kyK + 6, 150, 22); X.fillStyle = '#2a201b'; X.fill(); ell(A2K.kneel - 30, A2K.kyK + 2, 70, 9); X.fillStyle = '#3a2e28'; X.fill();
  for (let i = 0; i < 4; i++) { const ph = (t * 0.9 + rnd(i * 3.1)) % 1, x = A2K.kneel - 90 + rnd(i * 7.7) * 190, y = A2K.kyK - 4 + rnd(i * 2.3) * 18;   // rain rings
    X.globalAlpha = 0.5 * (1 - ph); ell(x, y, 4 + 16 * ph, 1.6 + 4 * ph); X.lineWidth = 1.6; X.strokeStyle = '#7a8aa8'; X.stroke(); }
  X.restore();
  const T = a2k_T(); if (t > T.crash + 0.05) { const u = clamp((t - T.crash) / 0.38);   // two furrows from the slide
    X.save(); X.globalAlpha = 0.85; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(A2K.crash + 30, A2K.kyK + 4 + k * 5); X.lineTo(lerp(A2K.crash + 30, A2K.kneel + 40, easeOut(u)), A2K.kyK + 4 + k * 5); X.lineWidth = 5; X.strokeStyle = '#1c140f'; X.lineCap = 'round'; X.stroke(); } X.restore(); }
}
function a2k_splash(t, t0, x, y, k, seed) {   // mud thrown up: brown drops on arcs, and a flat ring
  const d = t - t0; if (d < 0 || d > 0.7) return;
  X.save();
  for (let i = 0; i < 14; i++) { const a = -Math.PI * (0.1 + 0.8 * rnd(seed + i)), v = (180 + 260 * rnd(seed * 2 + i)) * k, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 900 * d * d;
    if (py > y + 6) continue; circ(px, py, (5 + 5 * rnd(seed + i * 3)) * k * (1 - d)); X.fillStyle = i % 3 ? '#3a2a20' : '#5a463a'; X.fill(); }
  X.globalAlpha = 1 - d / 0.7; ell(x, y + 2, (40 + 110 * easeOut(d / 0.4)) * k, (6 + 12 * easeOut(d / 0.4)) * k); X.lineWidth = 4 * k; X.strokeStyle = '#3a2a20'; X.stroke();
  X.restore();
}
function a2k_blow(t) {   // the burst where hammer meets sword, with sparks
  const T = a2k_T(), d = t - T.hit; if (d < 0 || d > 0.4) return;
  const [x, y] = a2k_ghead(T.hit), sc = Math.min(pop(d), 1.2) * (1 - easeIn((d - 0.2) / 0.2));
  a2h_burst(x + 30, y - 10, sc * 0.75, 3);
  X.save(); X.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = -Math.PI * (0.15 + 0.85 * rnd(i * 4.3)) + (i % 2 ? Math.PI * 0.9 : 0), r0 = 30 + 260 * d, r1 = r0 + 40 * (1 - d / 0.4);
    X.beginPath(); X.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); X.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); X.lineWidth = 4; X.strokeStyle = '#ffd890'; X.stroke(); }
  X.restore();
}

// ---------- 5. the ring of barbarians that parts, and the battle behind ----------
// each ring man: an angle on a flattened ellipse round Kratos's start spot (only the back half and the sides: nobody in front of
// the camera). The ring backs off and widens as the king steps out; the men on the king's side step aside out of his lane.
// dodge: how far (degrees) each man sidesteps when Kratos crashes into the mud near them (it leaves the mud behind his kneel spot open)
const A2K_RING = [[-28, 0, 0], [-52, 1, 8], [-78, 0, 18], [-104, 1, 30], [-128, 0, -26], [-152, 1, -14], [-172, 0, -4], [-4, 1, 0]].map(([a, v, dg], i) => ({ a: a * Math.PI / 180, dg: dg * Math.PI / 180, seed: 3 + i * 17 + v, torch: i % 3 !== 1 }));
function a2k_ringPos(t, m) {
  const T = a2k_T(), open = ease((t - T.out + 0.2) / 0.95), r = lerp(225, 430, open);
  let a = m.a; if (Math.abs(a) < 0.6) a += -0.5 * open * (a > -0.3 ? 1.6 : 0.8);   // the king's side swings out of the lane (back, away from it)
  a += m.dg * ease((t - T.crash + 0.25) / 0.55);
  const x = A2K.kx0 + Math.cos(a) * r, y = A2K.ky + Math.sin(a) * r * 0.36;
  return { x, y: Math.min(y, A2K.ky + 24), moving: (t > T.out - 0.2 && t < T.out + 0.8) || (m.dg !== 0 && t > T.crash - 0.25 && t < T.crash + 0.3) };
}
function a2k_barb(t, x, y, kind, seed, flip, torch, lift = 0) {
  const s = a2h_s(y), kz = s * CAM.z, sx = (x - CAM.cx) * CAM.z + 960;
  if (sx < -200 * kz || sx > 1920 + 200 * kz) return;
  if (kz > 0.95) { const p = a2h_BARP[kind];
    const B = BARB({ t, x, y, s, seed: 5 + (seed % 2) * 4, flip, look: 1, L: p.L, R: p.R, mouth: p.mouth, eyes: p.eyes, tilt: (p.tilt || 0) * 0.7, lift, sq: seed % 2 ? 1.04 : 1 });
    if (p.mouth === 'yell') a2h_yell(B, t, seed); if (torch) a2h_torch(t, B.hands[0], s, seed, 1); return; }
  flatShadow(x, y + 2, 120 * s, 0.3);
  const img = a2h_barSpr(kind, seed); X.save(); if (!flip) { X.translate(x, 0); X.scale(-1, 1); X.translate(-x, 0); }
  X.drawImage(img, x - img.fx * s, y - (img.fy + lift) * s, img.width * s, img.height * s);
  if (torch && img.hand) { X.restore(); const hx = flip ? x + img.hand[0][0] * s : x - img.hand[0][0] * s; a2h_torch(t, [hx, y + (img.hand[0][1] - lift) * s], s, seed, 1); }
  else X.restore();
}
function a2k_ring(t, yMin, yMax) {
  const T = a2k_T();
  for (const m of A2K_RING) {
    const p = a2k_ringPos(t, m); if (p.y < yMin || p.y >= yMax) continue;
    const cheer = (t >= T.hit + 0.15 + 0.2 * rnd(m.seed) && t < T.walk + 0.5) || t >= T.raise + 0.1 * rnd(m.seed);
    const kind = cheer ? 'up' : p.moving ? 'stand' : t < T.out ? 'up' : 'stand';
    const lift = p.moving ? Math.abs(Math.sin(twos(t) * 9 + m.seed)) * 8 : cheer ? Math.abs(Math.sin(twos(t) * 7 + m.seed)) * 6 : 0;
    a2k_barb(t, p.x, p.y, kind, m.seed, p.x > A2K.kx0 - 30, m.torch, lift);
  }
}
// the battle goes on behind them: small knots of Spartans and barbarians still fighting at the far edge of the mud
const A2K_FIGHTS = [[300, 902], [520, 914], [1290, 906], [1640, 912], [1880, 900], [80, 910]];
function a2k_fights(t) {
  A2K_FIGHTS.forEach(([x, y], i) => {
    const s = a2h_s(y), ph = Math.floor(twos(t) * 4 + i * 1.7) % 2, sol = a2h_solSpr('wall', blinking(t, i * 13)), bj = Math.sin(twos(t) * 6 + i) * 3;
    // the Spartans were driven off to the left (a2_massacre): only there do knots still fight; on the right two barbarians stand together
    if (x < 900) { flatShadow(x, y + 2, 120 * s, 0.25); X.drawImage(sol, x - sol.fx * s, y - sol.fy * s, sol.width * s, sol.height * s); }
    else a2k_barb(t, x, y, 'stand', i * 7 + 4, true, false, 0);
    a2k_barb(t, x + 78 * s / 0.4, y + 4, ph ? 'hack' : 'up', i * 7 + 1, true, i % 2 === 0, Math.abs(bj));
  });
}

// ---------- 6. smoke, fire, sky ----------
// smoke banks lit from below by the fires: the king stands inside one at the start; it parts round him as he steps out
function a2k_puff(warm) { return cachedC('a2k_puff' + (warm ? 'w' : ''), 256, 256, (x) => { const g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
  const c = warm ? '150,86,52' : '44,42,56'; g.addColorStop(0, `rgba(${c},1)`); g.addColorStop(0.55, `rgba(${c},.75)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }); }
function a2k_smoke(t, front) {
  const T = a2k_T(), part = ease((t - T.out + 0.45) / 1.25), dt = t - T.t0;
  X.save();
  for (let i = 0; i < (front ? 12 : 8); i++) {
    const sd = i * 5.3 + (front ? 0 : 50), side = rnd(sd * 7) < 0.5 ? -1 : 1;
    const bx = front ? A2K.gx0 + (rnd(sd) - 0.5) * 360 : 1480 + rnd(sd) * 560, by = front ? 560 + rnd(sd * 2) * 420 : 620 + rnd(sd * 3) * 280;
    const x = bx + (front ? side * 330 * part : 0) - dt * (12 + 10 * rnd(sd)), y = by - (front ? 60 * part : 0) - dt * 4, r = (front ? 150 : 170) + rnd(sd * 4) * 90;
    const a = front ? 0.74 * (1 - 0.85 * part) : 0.55; if (a < 0.02) continue;
    X.globalAlpha = a; X.drawImage(a2k_puff(false), x - r * 1.3, y - r * 0.85, r * 2.6, r * 1.7);
    X.globalAlpha = a * 0.5; X.drawImage(a2k_puff(true), x - r * 0.9, y - r * 0.05, r * 1.8, r * 0.8);   // fire light on its underside
  }
  X.restore();
}
// depth in the close-up: everything behind Kratos sinks into a dark night haze (grows with the zoom), so he reads crisp
function a2k_haze() { const a = clamp((CAM.z - 2.2) / 2) * 0.78; if (a < 0.02) return; X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalAlpha = a; X.fillStyle = '#0c1022'; X.fillRect(0, 0, W, H); X.restore(); }
function a2k_fireBehind(t) { fireAt(1850, 944, 1.25, t, 7); fireAt(1600, 922, 0.75, t, 8); glowAt(1760, 860, 420, 0.32, '255,120,50'); }

// ---------- 7. the world (shared by every view, so everything stays where it is across views) ----------
let a2k_warm = false;
function a2k_warmUp() { if (a2k_warm) return; a2k_warm = true; a2h_warmUp(); for (const k of Object.keys(a2h_BARP)) for (const v of [0, 1]) a2h_barSpr(k, v); }
function a2k_world(t, o = {}) {
  const T = a2k_T(); a2k_warmUp();
  PLACES.field_night(t, { torches: 1, crown: true, rain: 0, lightning: [T.flash1, T.flash2] });
  layer(1, () => { a2k_fights(t); a2k_smoke(t, false); a2k_fireBehind(t); });
  // depth-sorted: ring men behind, the king, the ring's sides, Kratos, the blade tip and the hilt
  // (in the close-up nobody overlaps him, so the whole ring and the king's legs at the edge of frame sink into the haze behind him)
  const cu = CAM.z > 3, kingFirst = a2k_gy(t) <= a2k_kstate(t).y;   // the king by depth: behind the standing Kratos, in front once he kneels deeper in
  a2k_ring(t, 0, cu ? 9999 : 1000);
  if (cu) a2k_king(t);
  a2k_haze();
  a2k_puddle(t);
  a2k_hilt(t);
  if (!cu) a2k_ring(t, 1000, A2K.ky);
  if (kingFirst && !cu) { a2k_king(t); a2k_smoke(t, true); }
  a2k_bladeTip(t);
  a2k_kratos(t);
  if (!kingFirst && !cu) a2k_king(t);
  if (!cu) a2k_ring(t, A2K.ky, 9999);
  a2k_smear(t); a2k_blow(t);
  { const hp = a2k_ghead(T.hit + 0.16); a2k_splash(t, T.hit + 0.17, hp[0], hp[1] + 40, 1.1, 5); }           // the hammer slams into the mud after the blow
  a2k_splash(t, T.crash, A2K.crash - 60, A2K.kyK + 4, 1.0, 11);                             // Kratos hits the mud on his back
  a2k_splash(t, T.knees, A2K.kneel, A2K.kyK + 4, 0.75, 17);                                 // ... and drops onto his knees
  if (o.shadow) o.shadow(t);
  layer(1, () => rain(t, 0.45));
}

// ---------- 8. the views ----------
// LowAngle Medium: the ground low in the frame, the king towering against the fires. Kratos stands bloodied in the ring (left);
// lightning on "The barbarians'" shows a giant shape in the smoke; he steps out of it on "king" and the ring backs off and parts;
// Kratos sets his guard on "giant"; slow push and pan with the king, then a push in low on him as he cocks the hammer on "furs".
VIEW('king_walk', (t, V) => {
  const T = a2k_T(), [hx, hy] = handheld(t, 2 + 1.5 * ease((t - T.wind) / 0.4), 5);
  camPath(t, [[V.t, 1.62, 1420 / 1920, 772 / 1080], [T.king, 1.68, 1400 / 1920, 770 / 1080], [T.stop, 1.76, 1450 / 1920, 766 / 1080], [V.t1, 2.02, 1565 / 1920, 760 / 1080]], hx, hy);
  a2k_world(t);
});
// Medium (a whip left from the king onto both of them): the swing on "knocked" with a smear arc, the sword snaps, a burst, Shake;
// Kratos flies left, crashes on his back and slides through the mud; the blade tip spins up and stabs into the mud.
// Beat "For the first time" (Wide): he heaves up onto his knees; the king strides over and raises the hammer above him.
// Beat "he could not win" (CloseUp): on his knees, looking down at his empty, shaking hands; the hammer's shadow creeps over him.
VIEW('king_hit', (t, V) => {
  const T = a2k_T(), mud = V.beat('mud'), close = V.beat('kneel_close'), [k0, k1] = shake(t - T.hit, 22), [c0, c1] = shake(t - T.knees, 7);
  if (t < mud) { const [hx, hy] = handheld(t, 2.4, 7);
    camPath(t, [[V.t, 1.52, 1262 / 1920, 690 / 1080], [T.hit + 0.05, 1.5, 1240 / 1920, 692 / 1080], [T.crash + 0.15, 1.5, 1020 / 1920, 706 / 1080], [mud, 1.53, 1005 / 1920, 708 / 1080]], hx + k0, hy + k1); }
  else if (t < close) { const [hx, hy] = handheld(t, 1.5, 9);
    camPath(t, [[mud, 1.08, 990 / 1920, 630 / 1080], [close, 1.11, 982 / 1920, 636 / 1080]], hx + c0, hy + c1); }
  else { const [hx, hy] = handheld(t, 1.2, 11), cx = A2K.kneel + 14, cy = A2K.kyK - 92;
    camPath(t, [[close, 4.55, cx / 1920, cy / 1080], [V.t1, 4.85, (cx - 6) / 1920, (cy - 4) / 1080]], hx, hy); }
  a2k_world(t, { shadow: t >= close ? a2k_hamShadow : null });
});
// the raised hammer's shadow (the fires are behind the king, on the right): it creeps over the kneeling Kratos in the close-up
function a2k_hamShadow(t) {
  const T = a2k_T(), u = ease((t - T.close) / (T.t1 - T.close)), x = lerp(A2K.kneel + 230, A2K.kneel + 90, u), y = A2K.kyK - 120;
  X.save(); X.globalAlpha = 0.55; X.globalCompositeOperation = 'multiply'; X.drawImage(cachedC('a2k_shade', 256, 256, (x2) => { const g = x2.createRadialGradient(128, 128, 8, 128, 128, 128);
    g.addColorStop(0, 'rgba(8,8,20,1)'); g.addColorStop(0.6, 'rgba(8,8,20,.6)'); g.addColorStop(1, 'rgba(8,8,20,0)'); x2.fillStyle = g; x2.fillRect(0, 0, 256, 256); }), x - 150, y - 140, 300, 280); X.restore();
}

// ---------- 9. sound ----------
SHOT('a2_king', {
  plan(S) {
    const T = a2k_T();
    sfx(T.flash1, 'thunder-rumble', 0.55);                                 // lightning shows the giant in the smoke
    for (const [a, b, p] of a2k_steps()) for (let k = 1; a + k * p < b + 0.01; k++) { const st = a + k * p;   // each heavy step lands
      sfx(st, 'heavy-grass-step', 0.4); sfx(st, 'drum-impact-subtle', 0.22); }
    sfx(T.out, 'short-wind-swoosh', 0.22);                                 // the smoke parts round him
    sfx(T.out + 0.25, 'footsteps-forest-ground', 0.25);                    // the ring backs off
    sfx(T.giant + 0.02, 'metal-tap-pin', 0.3);                             // Kratos raises his sword on guard
    sfx(T.wind + 0.05, 'whoosh-air', 0.32);                                // the hammer cocked back
    sfx(T.furs + 0.1, 'gasp-breath', 0.22);                                // Kratos's yell (his mouth open, seen)
    sfx(T.sw, 'impact-whoosh-deep', 0.5);                                  // the swing
    sfx(T.hit, 'impact-cinematic-big', 0.75);                              // hammer meets sword
    sfx(T.hit + 0.01, 'knife-fast-hit', 0.5);                              // the blade snaps
    sfx(T.hit + 0.03, 'metal-tap-pin', 0.45);
    sfx(T.hit + 0.05, 'whoosh-fast', 0.35);                                // Kratos flies
    sfx(T.hit + 0.17, 'body-fall-heavy', 0.45);                            // the hammer slams into the mud
    sfx(T.hit + 0.18, 'splash-small', 0.35);
    sfx(T.hit + 0.15, 'tavern-crowd', 0.35);                               // the ring roars
    sfx(T.crash, 'body-fall-heavy', 0.65);                                 // Kratos crashes into the mud
    sfx(T.crash + 0.02, 'splash-small', 0.45);
    sfx(T.crash + 0.1, 'metal-tool-drop', 0.25);                           // the hilt drops from his hand
    sfx(T.hit + A2K_TIP.dur, 'shovel-stab', 0.4);                          // the blade tip stabs into the mud
    sfx(T.mud + 0.05, 'gasp-male', 0.3);                                   // he heaves himself up
    sfx(T.knees, 'body-fall-sand', 0.5);                                   // onto his knees
    sfx(T.knees + 0.02, 'splash-small', 0.35);
    sfx(T.raise, 'whoosh-air', 0.35);                                      // the hammer goes up
    sfx(T.raise + 0.12, 'tavern-crowd', 0.4);                              // the ring roars again
    sfx(T.close + 0.05, 'breathing-strong', 0.4);                          // his chest heaving in the close-up
    sfx(T.flash2, 'thunder-distant', 0.35);                                // far lightning
  },
  amb: [{ name: 'rain-light-loop', gain: 0.3 }, { name: 'wind-blowing', gain: 0.14 }, { name: 'fire-crackle', gain: 0.2 }, { name: 'fair-crowd', gain: 0.14 }],
});
