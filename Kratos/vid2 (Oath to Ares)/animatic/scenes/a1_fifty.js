// a1_fifty (21.11-32.95, sparta_day): "Kratos was also the boldest captain Sparta had. At first, he led only fifty soldiers.
// Then hundreds. Then thousands, and every win only made him want more."
// PILOT SCENE: the other scene files copy this layout:
//   1. scene constants + word times (a1f_T, read once from the voice, never typed in by hand)
//   2. world state as pure functions of t (where Kratos is, which rows of soldiers have arrived), shared by every view, so a
//      character who did not move keeps their spot across views of the same place
//   3. crowd drawing with a level of detail: real SOLDIER() when it is big on screen, a cached sprite of the same SOLDIER when
//      it is small, nothing when it is off screen
//   4. one VIEW per kept view (camera first, then place + cast, then cues), then the SHOT sound plan
// Staging: Kratos marches right (east) at the head of a 10 x 5 square, halts on "fifty"; on "Then hundreds" two more blocks march
// in from the left behind it (50 -> 100 -> 200); on "Then thousands" the camera cranes up while rows pour in until the field
// is a wedge of shields behind him; the army cheers; on "every win" the camera pushes to his face as he looks east.

// ---------- 1. constants and word times ----------
const A1F = { y: 1000, s: 0.6, xH: 1250, v: 110 };          // Kratos: depth line, scale, halt x, march speed (px/s)
let a1f_t = null;
function a1f_T() {
  if (a1f_t) return a1f_t;
  const sh = TL.shots.find(s => s.id === 'a1_fifty'), vw = n => sh.views.find(v => v.v === n), w = p => wordAt(p, 1, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, boldest: w('boldest'), sparta: w('Sparta had'), atFirst: w('At first'), fifty: vw('fifty').t,
    hundreds: vw('fifty').beats[0].t, thousands: vw('thousands').t, hungry: vw('thousands').beats[0].t, made: w('made him'), more: w('want more') };
  T.halt = T.fifty - 0.02;                                    // the whole square stamps to a halt on "fifty"
  T.stamp = T.fifty + 0.55;                                   // ... and answers with one stamp together
  T.card = sh.t0 + CHAPTER_HOLD + 0.12;                       // SPARTA types in as the chapter banner shrinks away
  T.cardEnd = T.card + 1.65;                                  // ... and leaves before the camera eases onto the ranks
  T.cheer = T.thousands + 1.0;                                // the ranks start cheering
  T.cOut = T.hungry - 0.05;                                   // the counter leaves before the push to his face
  return (a1f_t = T);
}
// march: everyone steps on the same beat (2 steps a second, on twos); a step lands when the bob is 0
const a1f_bob = t => Math.abs(Math.sin(twos(t) * Math.PI * 2));
function a1f_kx(t) { const T = a1f_T(); return t < T.halt ? A1F.xH - A1F.v * (T.halt - t) : A1F.xH; }
const a1f_s = y => 0.52 * (y - 640) / 370;                  // soldier scale by depth (feet y)
const a1f_xb = y => A1F.xH - 150;                          // right edge of the army: all of it behind (left of) Kratos; the east stays open
POSES.a1f_chest = [-0.42, 0.2, 'fist'];                     // fist on the chest (Spartan salute), for the screen-right arm

// ---------- 2. the army: rows of soldiers (back to front), each segment marches in from the left at tIn ----------
let a1f_rows = null;
function a1f_army() {
  if (a1f_rows) return a1f_rows;
  const T = a1f_T(), ys = [];
  for (let y = 1060; y > 745; y -= 60 * a1f_s(y)) ys.push(y);
  const R = [];
  ys.forEach((y, k) => {
    const s = a1f_s(y), dx = 118 * s, odd = (k % 2) * dx / 2;
    let xb, n, tIn, follow = false;
    if (k < 5) { xb = A1F.xH - 110 - odd; n = 10; tIn = -1; follow = true; }                       // A: the fifty
    else if (k < 9) { xb = a1f_xb(y) - odd; n = 13; tIn = T.hundreds + 0.04 * (k - 5); }        // B: doubles (50 more)
    else if (k < 14) { xb = a1f_xb(y) - odd; n = 20; tIn = T.hundreds + 0.52 + 0.04 * (k - 9); } // C: doubles again (100 more)
    else { xb = a1f_xb(y) - odd; n = 0; }
    if (n) R.push({ y, s, dx, xb, xa: xb - (n - 1) * dx, tIn, follow, k });
    // thousands: every rank fills out to the left edge, rows behind fill completely (they pour in over ~1.1 s)
    const xa2 = (n ? xb - n * dx : xb), m = Math.floor((xa2 + 300) / dx) + 1;
    if (m > 0) R.push({ y, s, dx, xb: xa2, xa: xa2 - (m - 1) * dx, tIn: T.thousands + 0.05 + 0.9 * rnd(k * 3.7), k });
  });
  for (const y of [1098, 1140]) { const s = a1f_s(y), dx = 118 * s, xb = A1F.xH - 470 - (y > 1100 ? 120 : 0), m = Math.floor((xb + 300) / dx) + 1;  // two near rows, left of him
    R.push({ y, s, dx, xb, xa: xb - (m - 1) * dx, tIn: T.thousands + 0.3 + (y > 1100 ? 0.25 : 0), k: y }); }
  R.forEach(r => r.dur = 0.85);
  return (a1f_rows = R.sort((a, b) => a.y - b.y));
}
// one soldier of the army: march sprite while moving, cheer from his own start time, real SOLDIER() when big on screen
function a1f_man(t, x, y, s, seed, moving, hop = 0) {
  const T = a1f_T(), sx = (x - CAM.cx) * CAM.z + 960, sy = (y - CAM.cy) * CAM.z + 540, k = s * CAM.z;
  if (sx < -140 * k || sx > 1920 + 140 * k || sy < -20 || sy - 560 * k > 1080) return;       // off screen: skip
  const cheer = t >= T.cheer + 0.35 * rnd(seed * 1.7), lift = moving ? a1f_bob(t) * 9 : cheer ? Math.abs(Math.sin(twos(t) * 6.5 + seed)) * 10 : hop;
  if (k > 1.0) { SOLDIER({ t, x, y, s, seed, L: 'hold', shield: 'side', spear: true, R: cheer ? 'cheer' : 'rest', mouth: cheer ? 'yell' : 'flat', eyes: cheer ? 'big' : 'open', lift }); return; }
  flatShadow(x, y + 2, 120 * s, 0.3);
  const img = a1f_sprite(cheer ? 'cheer' : blinking(t, seed) ? 'blink' : 'march'), b = cheer || moving ? 0 : 0.008 * Math.sin(twos(t) * 2.3 + seed);
  X.drawImage(img, x - 180 * s, y - (570 + lift) * s - 600 * s * b, 360 * s, 600 * s * (1 + b));
}
function a1f_draw(t, yMin, yMax) {
  const T = a1f_T(), dk = a1f_kx(t) - A1F.xH;
  for (const r of a1f_army()) {
    if (r.y < yMin || r.y >= yMax || t < r.tIn) continue;
    const u = r.follow ? 1 : (t - r.tIn) / r.dur, moving = r.follow ? t < T.halt : u < 1, sh = r.follow ? dk : -(1 - easeOut(u)) * 1150;
    const hop = r.follow ? a1f_stamp(t) : 0;
    for (let x = r.xa; x <= r.xb + 0.5; x += r.dx) a1f_man(t, x + sh, r.y, r.s, Math.round(x * 7 + r.y), moving, hop);
  }
}
// the fifty answer their captain: one stamp together (a hop up, a thud down) just after the halt
function a1f_stamp(t) { const u = (twos(t) - a1f_T().stamp) / 0.34; return u > 0 && u < 1 ? 14 * Math.sin(Math.PI * u) : 0; }
// a push-in that keeps the target point P sliding straight to its final screen spot while the zoom grows evenly (no drift)
function a1f_push(t, ta, tb, A, B, P) {
  const u = ease((t - ta) / (tb - ta)), z = A[0] * Math.pow(B[0] / A[0], u);
  const s0 = [(P[0] - A[1]) * A[0], (P[1] - A[2]) * A[0]], s1 = [(P[0] - B[1]) * B[0], (P[1] - B[2]) * B[0]];
  cam(z, (P[0] - lerp(s0[0], s1[0], u) / z) / 1920, (P[1] - lerp(s0[1], s1[1], u) / z) / 1080);
}
// sprites of one SOLDIER pose, drawn once with the real rig at scale 1 (feet at 180, 570 of a 360 x 600 canvas). The rig draws
// on the page canvas, so: keep a copy of the page, draw, copy the sprite out, put the page back (safe during a push transition).
const a1f_SPR = {};
function a1f_sprite(kind) {
  if (a1f_SPR[kind]) return a1f_SPR[kind];
  const snap = document.createElement('canvas'); snap.width = W; snap.height = H; snap.getContext('2d').drawImage(C, 0, 0);
  let tb = 0.05; while (blinking(tb, 7) === (kind !== 'blink')) tb += 0.01;               // a moment with (or without) a blink
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, 360, 600);
  SOLDIER({ t: tb, x: 180, y: 570, s: 1, seed: 7, noShadow: true, L: 'hold', shield: 'side', spear: true, R: kind === 'cheer' ? 'cheer' : 'rest',
    mouth: kind === 'cheer' ? 'yell' : 'flat', eyes: kind === 'cheer' ? 'big' : 'open' });
  X.restore();
  const c = document.createElement('canvas'); c.width = 360; c.height = 600; c.getContext('2d').drawImage(C, 0, 0, 360, 600, 0, 0, 360, 600);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H); X.drawImage(snap, 0, 0); X.restore();
  return (a1f_SPR[kind] = c);
}

// ---------- Kratos ----------
// acting by word: marching arms swing; fist to the chest on "boldest" (smirk, glint); looks back at his men on "At first";
// halts on "fifty", looks back at the blocks marching in on "hundreds"; punches the sky on "thousands"; on "every win" he turns
// east (screen right), eyes narrowing on "made him", a hungry smirk on "more"
function a1f_kratos(t) {
  const T = a1f_T(), x = a1f_kx(t), marching = t < T.halt, sw = Math.sin(twos(t) * Math.PI);
  let R = marching ? [0.14 + 0.1 * sw, 0.86, 'fist'] : 'rest', L = marching ? [-0.14 + 0.1 * sw, 0.86, 'fist'] : 'hips';
  if (t >= T.boldest && t < T.atFirst + 0.1) R = poseAt(t, 1, [[T.boldest, 'rest'], [T.boldest, 'a1f_chest']], 0.3);
  if (t >= T.atFirst + 0.1 && t < T.halt) R = poseAt(t, 1, [[0, 'a1f_chest'], [T.atFirst + 0.1, 'rest']], 0.4);
  if (t >= T.halt) R = poseAt(t, 1, [[0, 'rest'], [T.thousands + 0.15, 'up'], [T.hungry, 'rest']], 0.35);
  if (t >= T.halt) L = poseAt(t, -1, [[0, 'rest'], [T.halt, 'hips']], 0.3);
  const back = (t >= T.atFirst && t < T.fifty) || (t >= T.fifty + 0.3 && t < T.thousands + 0.1);
  const east = t >= T.hungry + 0.15;
  const look = back ? -1 : east ? 1 : 0.5, proud = t >= T.boldest && t < T.atFirst;
  const o = { t, x, y: A1F.y, s: A1F.s, seed: 11, R, L, look, headTilt: back ? -0.06 : east ? 0.04 : 0,
    brow: east || (t >= T.thousands + 0.15 && t < T.hungry) ? 'none' : 'flat', front: east || (t >= T.thousands + 0.15 && t < T.hungry) ? a1f_brow : null,
    eyes: t >= T.more ? 'half' : 'open', mouth: proud || t >= T.more ? 'smirk' : t >= T.thousands + 0.15 && t < T.hungry ? 'yell' : 'flat',
    lift: marching ? a1f_bob(t) * 9 : 0, tilt: marching ? 0.025 * sw : 0 };
  const K = KRATOS(o);
  // glint "ting" on his chest as the fist lands (proud, bright: this channel's sparkle accent)
  const g = t - (T.boldest + 0.32); if (g > 0 && g < 0.55) { const h = K.hands[1], sc = Math.min(pop(g), 1.2) * (g > 0.3 ? 1 - easeIn((g - 0.3) / 0.25) : 1);
    X.save(); X.translate(h[0] + 14, h[1] - 18); X.scale(sc, sc); P([[0, -22], [5, -5], [22, 0], [5, 5], [0, 22], [-5, 5], [-22, 0], [-5, -5]]); fl('#fff6d0', 2.5, 0.6); X.restore(); }
  return K;
}

// a hungry, set brow: heavy, low, a slight drop toward the nose. (The rig's 'angry' brow with the slit eyes reads as a
// squeezed laugh "> <" in a close-up, so this scene draws its own over the face with brow: 'none'.)
function a1f_brow(J, S) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, lw = ST.lw * (ST.faceW || 1) * (ST.browW || 1.2) * 1.35;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02; stroke([[x + k * r * 0.21, y - r * 0.27], [x - k * r * 0.12, y - r * 0.19]], { lw, col: ST.faceInk || ST.ink, detail: true }); } });
}
// depth: in the close-ups everything behind him goes soft under a warm noon haze (grows with the zoom), so the ranks and their
// spears stay behind him and he reads crisp. (A canvas blur filter blanks the frame in the headless renderer: don't use it.)
function a1f_haze() { const a = clamp((CAM.z - 2.4) / 2) * 0.34; if (a < 0.02) return; X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalAlpha = a; X.fillStyle = '#f1e8d4'; X.fillRect(0, 0, W, H); X.restore(); }
// the place with everything in it (shared by every view, so the world is the same in all of them)
function a1f_world(t, field, dolly = 0) {
  const T = a1f_T();
  PLACES.sparta_day(t, { crow: [0, T.thousands + 0.25], field, dolly, drill: { cheer: T.cheer + 0.1 },
    back: t2 => a1f_draw(t2, 0, GROUND + 10),
    // in the close-ups (zoom > 3) every rank goes behind the haze, so no spear crosses his face; the front ranks only touch his elbow
    cast: t2 => { const cu = CAM.z > 3; a1f_draw(t2, GROUND + 10, cu ? 9999 : A1F.y); a1f_haze(); a1f_kratos(t2); if (!cu) a1f_draw(t2, A1F.y, 9999); } });
}
// SOLDIERS counter: 50 on "fifty"; 100, then 200 on "Then hundreds" (the square doubles, then doubles again); 3,000 on "Then thousands"
function a1f_counter(t) {
  const T = a1f_T(), st = [[T.hundreds + 0.05, 50, 100], [T.hundreds + 0.57, 100, 200], [T.thousands + 0.1, 200, 3000]];
  let val = 50, kickAt = T.fifty;
  for (const [t0, a, b] of st) if (t >= t0) { val = Math.round(lerp(a, b, ease((t - t0) / (b > 1000 ? 1.0 : 0.45)))); kickAt = t0 + (b > 1000 ? 1.0 : 0.45); }
  counterCue(t, T.fifty, T.cOut, 'SOLDIERS', val.toLocaleString('en-US'), { kickAt });
}

// ---------- 3. the views ----------
// Wide: Sparta at noon under the chapter banner; the square marches in from the left, recruits drill, the crow sits on the dummy.
// Slow pan right with the march, then the place card SPARTA types in as the banner leaves.
VIEW('sparta_wide', (t, V) => {
  const T = a1f_T();
  camPath(t, [[V.t, 1.0, 0.47, 0.5], [V.t1, 1.05, 0.53, 0.52]]);
  a1f_world(t, 0);
  placeCue(t, T.card, T.cardEnd, 'ANCIENT GREECE', 'SPARTA');
});
// Medium: tracking Kratos at the front of the square; fist to his chest on "boldest" with a smirk and a glint; on "At first"
// he looks back at his men and the camera eases left onto the first files behind him.
VIEW('kr_lead', (t, V) => {
  const T = a1f_T(), x = a1f_kx(t), back = ease((t - T.atFirst) / 0.9);
  cam(lerp(3.2, 3.45, V.u) - 0.25 * back, (x + 70 - 260 * back) / 1920, (862 - 10 * back) / 1080);
  a1f_world(t, 0);
  placeCue(t, T.card, T.cardEnd, 'ANCIENT GREECE', 'SPARTA');
});
// HighAngle Wide: the square of fifty halts (stamp) behind him; counter SOLDIERS 50. Beat "Then hundreds": the camera pulls back
// as a second block marches in behind (100), then a third (200).
VIEW('fifty', (t, V) => {
  const T = a1f_T(), [, h0] = shake(t - T.halt, 6);
  camPath(t, [[V.t, 1.36, 0.47, 0.72], [T.hundreds, 1.42, 0.49, 0.72], [T.hundreds + 0.8, 1.14, 0.43, 0.74], [V.t1, 1.12, 0.42, 0.74]], 0, h0);
  a1f_world(t, 1);
  a1f_counter(t);
});
// HighAngle Wide -> CraneUp on "Then thousands": rows pour in until the field is a sea of shields, Kratos punches the sky, the ranks
// cheer. Beat "every win only made him": push to a close-up of his face as he turns east (screen right), eyes narrowing, a hungry smirk.
VIEW('thousands', (t, V) => {
  const T = a1f_T(), hx = A1F.xH, hy = A1F.y - 262 * A1F.s;
  const wide = [1.02, 0.48 * 1920, 0.44 * 1080], cu = [6.3, hx + 38, hy + 19], tp = T.hungry + 0.65;
  if (t < T.hungry) camPath(t, [[V.t, 1.12, 0.42, 0.74], [T.thousands + 1.2, 1.0, 0.47, 0.44], [T.hungry, ...wide.slice(0, 1), wide[1] / 1920, wide[2] / 1080]]);
  else if (t < tp) a1f_push(t, T.hungry, tp, wide, cu, [hx, hy]);
  else camPath(t, [[tp, cu[0], cu[1] / 1920, cu[2] / 1080], [V.t1, 6.6, (cu[1] - 3) / 1920, (cu[2] - 2) / 1080]]);
  a1f_world(t, 1 - ease((t - T.hungry - 0.1) / 0.5), clamp((CAM.z - 1.2) / 2.5));         // the push comes down to his eye level: the far edge drops to the horizon
  a1f_counter(t);
});

// ---------- 4. sound ----------
SHOT('a1_fifty', {
  plan(S) {
    const T = a1f_T();
    for (let k = Math.ceil((T.t0 + 0.2) * 2); k / 2 < T.halt - 0.1; k++) sfx(k / 2, k % 2 ? 'heavy-grass-step' : 'grass-step', 0.22);   // the march, on every step
    typeTicks('SPARTA', T.card + 0.32, 28, 0.3);
    sfx(T.boldest + 0.3, 'drum-impact-subtle', 0.5);                     // fist on the chest
    sfx(T.boldest + 0.32, 'sparkle-arcade', 0.22);                       // the glint
    sfx(T.halt, 'stamp-thud', 0.55);                                     // the square halts
    sfx(T.fifty + 0.02, 'pop-explainer', 0.4);                           // counter pops in
    sfx(T.stamp + 0.3, 'stamp-thud', 0.45);                              // the fifty stamp together
    sfx(T.hundreds + 0.02, 'footsteps-forest-ground', 0.4);              // block B marches in
    sfx(T.hundreds + 0.05, 'dial-knob-spin', 0.25);
    sfx(T.hundreds + 0.52, 'footsteps-forest-ground', 0.4);              // block C marches in
    sfx(T.hundreds + 0.57, 'dial-knob-spin', 0.25);
    sfx(T.hundreds + 1.3, 'stamp-thud', 0.35);                           // block C halts
    sfx(T.thousands + 0.05, 'footsteps-tunnel', 0.45);                   // rows pour in
    sfx(T.thousands + 0.1, 'dial-knob-spin', 0.3);
    sfx(T.thousands + 0.15, 'quick-swoosh-accent', 0.3);                 // Kratos punches the sky
    sfx(T.thousands + 0.25, 'short-wind-swoosh', 0.2);                   // the crow flies off
    sfx(T.hungry, 'whoosh-air', 0.35);                                   // push to his face
  },
  amb: [{ name: 'wind-blowing', gain: 0.12 }, { name: 'birds-morning', gain: 0.1, t1: a1f_T().thousands }, { name: 'fair-crowd', gain: 0.24, t0: a1f_T().cheer - 0.1 }],
});
