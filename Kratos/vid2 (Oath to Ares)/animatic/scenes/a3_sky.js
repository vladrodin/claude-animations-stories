// a3_sky (93.31-114.46, field_sky): "The sky split open, and Ares stepped down. He saw a mortal who would give anything to win,
// and the makings of a god. He could make Kratos the perfect warrior, his servant on Earth. All it took was a simple pledge of
// loyalty." KRATOS: "My life is yours, Ares. From this day, I shall carry forth your will." "But a pledge to a god is never simple."
// Layout copies the pilot (a1_fifty.js): 1. word times  2. world state as pure functions of t  3. drawing  4. views  5. sound.
// Staging: the battle has stopped. Kratos kneels in the mud at x 760 (the a2_king spot), the barbarian king stands over him with
// the hammer raised, the horde behind on the right. The red-lit clouds split along a burning seam; Ares drops out of it and lands
// on the plain behind them (centre-right), crouching on the landing; the horde and the king scatter. He leans down to the mortal,
// considers him, and reaches his burning hand down over him, palm up. Kratos bows, puts his fist to his chest, swears; on
// "never simple" the giant hand closes into a fist above him. Mood: awed, ominous (no gag accents).

// ---------- 1. constants and word times ----------
const A3SKY = { kx: 760, ky: 1000, ks: 0.6, kD: 54,              // Kratos kneels here (local hip drop kD), faces RIGHT
  ax: 1240, ay: 945, as: 3.0,                                   // Ares: feet on the plain behind them (centre-right), faces LEFT
  kingX: 1000, kingY: 1012, kingX2: 1560, kingY2: 1036,         // the king over Kratos, and where he scrambles to
  hand: [806, 724] };                                           // where Ares's open hand waits (world), above Kratos's head
let a3sky_t = null;
function a3sky_T() {
  if (a3sky_t) return a3sky_t;
  const sh = TL.shots.find(s => s.id === 'a3_sky'), vw = n => sh.views.find(v => v.v === n), w = p => wordAt(p, 1, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, sky: w('The sky split'), split: w('split'), open: w('open and Ares'), step: vw('sky_tear').beats[0].t,
    stepped: w('stepped down'), look: vw('ares_look').t, saw: w('He saw a mortal'), anything: w('give anything'), win: w('to win'),
    close: vw('ares_close').t, makings: w('makings'), could: w('He could make'), perfect: w('perfect warrior'), hand: vw('ares_close').beats[0].t,
    servant: w('servant on Earth'), pledge: vw('pledge').t, simple: w('simple pledge'), loyalty: w('loyalty'), mylife: w('My life is yours'),
    ares: w('Ares From'), low: vw('pledge_low').t, will: w('your will'), but: w('But a pledge'), close2: vw('pledge_low').beats[0].t };
  T.fall = T.stepped - 0.46;                                    // Ares drops out of the seam ...
  T.land = T.stepped + 0.04;                                    // ... and his boots hit the plain on "stepped"
  T.tilt = T.land + 0.3;                                        // TiltUp from the boots to his face
  T.reach = T.hand - 0.3;                                       // the hand comes down ...
  T.openH = T.servant + 0.02;                                   // ... and opens on "servant"
  T.bow = T.loyalty - 0.3;                                      // Kratos bows his head on "pledge of loyalty"
  T.fist = T.mylife + 0.02;                                     // fist to the chest on "My life is yours"
  T.reframe = T.loyalty + 0.42;                                 // pledge: medium -> medium close in the pause before he speaks
  T.shade = T.but + 0.15;                                       // the light on his face dims: the hand above starts to close
  T.clench = T.close2 + 0.12;                                   // the fist closes on "never simple"
  return (a3sky_t = T);
}
POSES.a3sky_chest = [-0.42, 0.2, 'fist'];                         // fist on the chest, screen-right arm (Spartan salute, as a1_fifty)
POSES.a3sky_knee = [0.02, 0.86, 'fist'];                          // fist resting on the raised knee (kneeling)
POSES.a3sky_out = [0.62, -0.22, 'open'];                          // Ares falling: arms out for balance
POSES.a3sky_chin = [-0.2, -0.56, 'fist'];                          // Ares: fist under his chin, considering

// ---------- 2. world state ----------
// ARES: falls, lands in a crouch, leans down to look on "He saw a mortal", hand to his chin while he considers, then reaches down
function a3sky_ares(t) {
  const T = a3sky_T();
  const uf = clamp((t - T.fall) / (T.land - T.fall)), lift = t < T.land ? 1150 * (1 - uf * uf) : 0;          // falls, accelerating
  const dl = t - T.land, absorb = dl > 0 ? Math.exp(-5 * dl) * Math.sin(Math.min(dl, 0.3) / 0.3 * Math.PI / 2) : 0;
  const lean = ease((t - T.saw) / 0.8);
  const D = t < T.land ? 0 : 44 + 24 * absorb;                                                               // lands in a crouch (absorbs the drop)
  const tilt = t < T.land ? 0 : -(0.08 + 0.12 * lean) - 0.05 * absorb;                                     // leans toward Kratos (screen left)
  const consider = t >= T.makings && t < T.reach;
  const headTilt = t < T.land ? -0.05 : 0.12 + 0.1 * lean + (consider ? 0.07 * Math.sin((t - T.makings) * 1.3) : 0);
  let R = t < T.land ? 'a3sky_out' : poseAt(t, 1, [[0, 'a3sky_out'], [T.land, 'rest']], 0.3);
  if (t >= T.reach) { const g = a3sky_reachTarget(t), r = 'rest'; const u = ease((t - T.reach) / 0.5), p0 = pose(r, 1);
    R = [lerp(p0[0], g[0], u), lerp(p0[1], g[1], u) - 0.25 * Math.sin(Math.PI * u), 'open']; }
  const L = t < T.land ? pose('a3sky_out', -1) : poseAt(t, -1, [[0, 'rest'], [T.could + 0.05, 'a3sky_chin'], [T.reach - 0.1, 'rest']], 0.45);
  const smirk = t >= T.perfect - 0.05;
  return { x: A3SKY.ax, y: A3SKY.ay, s: A3SKY.as, lift: lift / A3SKY.as, D, tilt, headTilt, R, L, look: t >= T.makings && t < T.reach ? lerp(0.55, 0.15, ease((t - T.makings) / 0.6)) : 0.55, grin: t >= T.perfect ? easeOut((t - T.perfect) / 0.35) * (1 - ease((t - T.hand - 0.6) / 0.4)) : 0,
    eyes: consider && !smirk ? 'half' : 'open', brow: consider ? 'flat' : 'angry', mouth: smirk && t < T.reach + 2 ? 'smirk' : 'flat',
    open: a3sky_handOpen(t), flare: 1 + 0.35 * Math.exp(-3 * Math.max(0, t - T.perfect)) * (t > T.perfect ? 1 : 0) + 0.25 * absorb };
}
// hand: 0 = fist, 1 = open palm up. Opens on "servant", closes on "never simple"
function a3sky_handOpen(t) { const T = a3sky_T(); return t < T.openH ? 0 : t < T.clench ? easeOut((t - T.openH) / 0.35) : 1 - ease((t - T.clench) / 0.42); }
// arm target (arm lengths from the right shoulder, Ares's local px) that puts his hand on A3SKY.hand in the world
function a3sky_reachTarget(t) {
  const T = a3sky_T(), D = 44, tilt = -0.2, s = A3SKY.as, p = ST_ARES.p;
  const dx = A3SKY.hand[0] - A3SKY.ax, dy = A3SKY.hand[1] - A3SKY.ay, c = Math.cos(-tilt), sn = Math.sin(-tilt);
  const lx = -(dx * c - dy * sn) / s, ly = (dx * sn + dy * c) / s, Lm = p.uarm + p.farm;                    // flip: local x = -world x
  const bob = (t > T.openH ? 0.03 * Math.sin((t - T.openH) * 2.2) : 0) + 0.12 * ease((t - T.simple) / 0.7) * (1 - ease((t - T.fist) / 0.6));                                      // the open hand waits, breathing
  return [(lx - p.shX) / Lm, (ly - (p.shY + D)) / Lm + bob];
}
// KRATOS: kneels the whole scene (never moves); acting by word
function a3sky_kratos(t) {
  const T = a3sky_T();
  const awe = t >= T.split && t < T.land + 0.7;
  let look = t < T.split ? 0.5 : 0.25, headTilt = t < T.split ? -0.06 : -0.16, eyes = awe ? 'big' : 'open', brow = 'none', mouth = 'flat', front = a3sky_brow;
  if (t >= T.look && t < T.close) { look = 0; headTilt = -0.1; if (t >= T.anything) eyes = 'half'; }      // stares straight up at Ares
  if (t >= T.hand) { look = 0.35; headTilt = -0.2; eyes = 'open'; }                                       // up at the open hand
  let bowT = 0; if (t >= T.bow && t < T.fist + 0.4) { const u = ease((t - T.bow) / 0.45) * (1 - ease((t - T.fist) / 0.4)); bowT = u;
    if (t < T.fist) { look = lerp(0.35, 0.05, u); headTilt = lerp(-0.2, 0.22, u); eyes = u > 0.5 ? 'half' : 'open'; } }
  if (t >= T.fist) { const u = ease((t - T.fist) / 0.4); look = lerp(0.1, 0.45, u); headTilt = lerp(0.13, -0.18, u); eyes = 'open'; front = a3sky_fierce;   // fierce, devoted: eyes open and fixed up on Ares
    mouth = mouthOf('KRATOS', twos(t)) > 0.06 ? 'yell' : 'flat'; }                                         // jaw set: speaks through gritted teeth
  if (t >= T.will + 0.25) headTilt = -0.24;                                                               // eyes up to the hand above
  if (awe) { brow = 'up'; front = null; }
  let R = 'a3sky_knee'; if (t >= T.anything && t < T.close) R = [0.06 + 0.012 * Math.sin(t * 60), 0.84, 'fist'];  // the fist on his knee trembles, clenched
  if (t >= T.fist - 0.3) R = poseAt(t, 1, [[0, 'a3sky_knee'], [T.fist - 0.3, 'a3sky_chest']], 0.32);
  return { t, x: A3SKY.kx, y: A3SKY.ky, s: A3SKY.ks, seed: 11, look, headTilt, eyes, brow, mouth, front, R, L: [-0.14, 0.9, 'fist'], bloody: 1,
    tilt: 0.09 * bowT, talk: t >= T.mylife - 0.1 && t < T.will + 0.4 ? 'KRATOS' : null };
}
// THE KING: hammer raised over Kratos, frozen, staring at the sky; on the landing he jumps and scrambles right, then turns to stare
function a3sky_king(t) {
  const T = a3sky_T(), d = t - T.land, run = ease((d - 0.08) / 0.75), turned = d > 0.95;
  const x = lerp(A3SKY.kingX, A3SKY.kingX2, run), y = lerp(A3SKY.kingY, A3SKY.kingY2, run), running = d > 0.08 && d < 0.85;
  const hop = d > 0 && d < 0.3 ? Math.sin(d / 0.3 * Math.PI) * 26 : running ? Math.abs(Math.sin(twos(t) * 9)) * 8 : 0;
  const up = t >= T.split, shake = turned ? 1.6 * Math.sin(t * 55) : 0;
  return { t, x: x + shake, y, s: 0.6, seed: 9, flip: !running, lift: hop, R: d > 0 ? poseAt(t, 1, [[0, 'up'], [T.land + 0.05, 'down']], 0.3) : 'up',
    L: d > 0 ? 'hold' : 'cheer', hammer: d > 0 ? lerp(-0.4, 0.05, ease(d / 0.35)) : -0.4, eyes: up ? 'big' : 'open', brow: up ? 'up' : 'angry',
    mouth: up ? 'O' : 'yell', headTilt: up && !running ? -0.16 : 0, look: running ? 0.4 : 0 };
}
// THE HORDE behind the king (the east, screen right), facing left; on "split" they look up; the landing scatters them outward
let a3sky_crowd = null;
function a3sky_horde() {
  if (a3sky_crowd) return a3sky_crowd;
  const H = [];
  for (let i = 0; i < 46; i++) { const y = 896 + rnd(i * 4.3) * 150, x = 1250 + rnd(i * 2.9) * 800 - (y > 1000 ? 60 : 0);
    if (Math.abs(x - A3SKY.kingX2) < 90 && y > 1000) continue;               // leave the king's spot clear
    if (x > 1080 && x < 1480 && y > 930) continue;                            // and the gap in the battle where Ares lands
    H.push({ x, y, s: 0.34 + (y - 890) / 160 * 0.18, seed: 40 + i, torch: rnd(i * 7.7) < 0.3, k: i }); }
  for (let i = 0; i < 9; i++) { const y = 894 + rnd(i * 8.1) * 22; H.push({ x: 80 + rnd(i * 5.3) * 420, y, s: 0.33, seed: 90 + i, torch: i % 3 === 0, k: 100 + i, west: true }); }
  return (a3sky_crowd = H.sort((a, b) => a.y - b.y));
}
function a3sky_barbAt(h, t) {
  const T = a3sky_T(), d = t - T.land - 0.04 - rnd(h.k * 1.3) * 0.18, dist = Math.abs(h.x - A3SKY.ax);
  const away = h.west ? -1 : 1, far = Math.max(0, 640 - dist) * 0.55 + 40, u = easeOut(d / 0.8), running = d > 0 && d < 0.75;
  const x = h.x + away * far * clamp(u) + (d > 0.8 ? 1.2 * Math.sin(t * 50 + h.k) : 0);                    // fear: a fast shake after
  const up = t >= T.split + 0.1 * rnd(h.k);
  return { t, x, y: h.y, s: h.s, seed: h.seed, flip: running ? away < 0 : !h.west, torch: h.torch, lift: running ? Math.abs(Math.sin(twos(t) * 9 + h.k)) * 10 : 0,
    eyes: up ? 'big' : 'open', brow: up ? 'up' : 'angry', mouth: up ? 'O' : 'yell', headTilt: up && !running ? -0.15 : 0,
    R: running ? 'up' : 'rest', L: running ? 'wave' : 'down' };
}

// ---------- 3. drawing ----------
// a kneeling skeleton: the rig only stands, so for a kneel the hips drop (the style's p is lowered by D) and the legs are set by hand:
// the screen-right leg's knee up with the foot planted forward, the other knee in the mud with the shin and foot behind
const a3sky_cskel0 = cskel;
function a3sky_kneelSkel(p, S) { const J = a3sky_cskel0(p, S);
  J.kn[1] = [74, p.hipY + 2]; J.ft[1] = [62, 0]; J.kn[0] = [-16, -12]; J.ft[0] = [-64, -4]; return J; }
const a3sky_STC = {};
function a3sky_lowered(st, D, key) { const k = key + Math.round(D); return a3sky_STC[k] || (a3sky_STC[k] = { ...st, p: { ...st.p, headY: st.p.headY + D, shY: st.p.shY + D, hipY: st.p.hipY + D } }); }
// Kratos on one knee (same look as KRATOS(): ash white, red tattoo, bloody brow, no chains, no blades)
function a3sky_KRATOS(o) {
  const S = baseS(o, o.seed ?? 11), st = a3sky_lowered(ST_KR, A3SKY.kD, 'k');
  const front = (J, S2) => {
    if (o.bloody) { X.save(); X.globalAlpha = o.bloody; KR_BLOOD(J, S2, 1); X.restore(); }               // the shared brow wound (cast.js)
    if (o.front) o.front(J, S2);
  };
  cskel = a3sky_kneelSkel; try { return drawFig(o, st, S, { front }); } finally { cskel = a3sky_cskel0; }
}
// his heavy, set brow (a1_fifty's a1f_brow: the rig's 'angry' brow reads as a squint-laugh in close-ups)
// fierce open eyes fixed up on Ares (the rig's slit eyes read as a wink/sleepy smirk in this close-up): a white almond with a dark
// pupil high and toward him, a heavy upper lid, then the set brow
function a3sky_fierce(J, S) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, ink = ST.faceInk || ST.ink, lw = ST.lw * (ST.faceW || 1);
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.03, eye = ptsEll(x, y, r * 0.14, r * 0.12, 22);
      shape(eye, '#fbf6ec', { lw: lw * 0.8, col: ink, detail: true });
      X.save(); pSmooth(eye, true); X.clip(); shape(ptsEll(x + r * 0.05, y - r * 0.055, r * 0.065, r * 0.072, 14), ink, { noLine: true, detail: true }); X.restore();   // pupils up, toward him
      stroke([[x + k * r * 0.16, y - r * 0.04], [x + k * r * 0.04, y - r * 0.12], [x - k * r * 0.14, y - r * 0.09]], { lw: lw * 1.2, col: ink, detail: true, smooth: true });   // upper lid
      stroke([[x + k * r * 0.25, y - r * 0.33], [x - k * r * 0.16, y - r * 0.17]], { lw: lw * 2.1, col: ink, detail: true }); }   // heavy brow, slanting down to the nose
  });
}
function a3sky_brow(J, S) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, lw = ST.lw * (ST.faceW || 1) * (ST.browW || 1.2) * 1.35;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02; stroke([[x + k * r * 0.21, y - r * 0.27], [x - k * r * 0.12, y - r * 0.19]], { lw, col: ST.faceInk || ST.ink, detail: true }); } });
}
// ARES: ARES()'s look (black armour, fire hair and beard, glowing slit eyes, pauldrons) on a crouching body, plus what this scene
// needs drawn bigger: armoured greaves and boots that burn at the ankle, and his burning hand (opens palm up, closes into a fist)
function a3sky_ARES(t, A) {
  const o = { t, x: A.x, y: A.y, s: A.s, flip: true, lift: A.lift, tilt: A.tilt, headTilt: A.headTilt, R: A.R, L: A.L, look: A.look,
    eyes: A.eyes, brow: A.brow, mouth: A.mouth, seed: 13, shadowA: A.lift > 20 ? 0 : 1 };
  const S = baseS(o, 13); S.blink = false; const st = a3sky_lowered(ST_ARES, A.D, 'a');
  const body = (J, S2) => { bodyHero(J, S2);
    for (const k of [0, 1]) { const ft = J.ft[k], kn = J.kn[k], sg = k ? 1 : -1;                         // greaves + sabatons
      shape(ptsCap(kn, [ft[0], -14], 44, 50), '#221a1c'); const g0 = between(kn, [ft[0], -14], 0.2), g1 = between(kn, [ft[0], -14], 0.27); stroke([g0, g1], { lw: 12, col: '#c8862a' });
      shape([[ft[0] - sg * 20, 0], [ft[0] - sg * 19, -26], [ft[0] + sg * 14, -28], [ft[0] + sg * 38, -12], [ft[0] + sg * 36, 0]], '#221a1c', { sharp: true });
      for (let i = 0; i < 3; i++) flame(ft[0] + sg * (i * 12 - 10), -22 - (i % 2) * 4, 7 * A.flare, t, k * 5 + i); } };
  const arms = (J, S2) => { armsHero(J, S2); if (t >= a3sky_T().reach) a3sky_hand(J.ha[1], A.open, t); };
  const front = (J, S2) => {
    const p = ST.p;
    shape([[-70, p.shY - 20], [-96, p.shY - 6], [-90, p.shY + 26], [-52, p.shY + 18]], '#221a1c'); shape([[70, p.shY - 20], [96, p.shY - 6], [90, p.shY + 26], [52, p.shY + 18]], '#221a1c');
    atHead(J, S2, r => { for (const k of [-1, 1]) glowAt((S2.look || 0) * r * 0.26 + k * r * 0.33, r * 0.02, r * 0.42, 0.55, '255,180,60');   // the eyes burn
      for (let i = 0; i < 9; i++) flame(lerp(-r * 1.0, r * 1.0, i / 8), -r * 0.7 - Math.sin(i / 8 * Math.PI) * r * 0.3, r * (i % 2 ? 0.24 : 0.3) * A.flare, t, i + 2);
      for (let i = 0; i < 5; i++) X.save(), X.translate(lerp(-r * 0.45, r * 0.45, i / 4), r * 0.55), X.rotate(Math.PI), flame(0, 0, r * 0.2, t, i + 9), X.restore();
      if (A.grin > 0) { const fx = (S2.look || 0) * r * 0.26, g = A.grin;                                   // an amused grin of fire, over the beard
        glowAt(fx, r * 0.42, r * 0.5 * g, 0.6, '255,170,60'); stroke([[fx - r * 0.36 * g, r * 0.3], [fx - r * 0.16, r * 0.44], [fx + r * 0.16, r * 0.44], [fx + r * 0.36 * g, r * 0.3]], { lw: ST.lw * 2.2, col: '#ffd070', smooth: true, detail: true }); } });
  };
  return drawFig(o, st, S, { body, arms, front });
}
// the burning hand, in Ares's local px at the wrist h (facing +x, toward Kratos): u 1 = open palm up, fingers out; 0 = fist
function a3sky_hand(h, u, t) {
  X.save(); X.translate(h[0], h[1]); X.scale(1.3, 1.3);
  glowAt(10, -16, 70 + 30 * u, 0.55, '255,140,50');
  shape(ptsRR(-16, -10, 34, 22, 9), '#2c2224');                                                              // palm
  for (let i = 0; i < 4; i++) { const by = -8 + i * 5.2, a = lerp(-2.7, -0.12 + i * 0.05, u), L = 22 - i * 1.6;  // fingers curl up and back
    const b = [16, by], e = [16 + Math.cos(a) * L, by + Math.sin(a) * L]; shape(ptsCap(b, e, 9, 8, 6), i % 2 ? '#2c2224' : '#332729');
    if (u > 0.6) shape(ptsEll(e[0] - 2, e[1] - 1, 2.2, 1.6, 8), '#ffb43a', { noLine: true, detail: true }); }  // fire in the cracks
  const ta = lerp(0.3, -1.1, u); shape(ptsCap([-2, -9], [-2 + Math.cos(ta) * 16, -9 + Math.sin(ta) * 16], 9, 8, 6), '#2c2224');   // thumb
  if (u > 0.05) { flame(4, -11, 15 * u, t, 31); flame(16, -9, 9 * u, t, 33); }                                                               // fire in the open palm
  const T = a3sky_T(), dc = t - T.clench;                                                                      // the closing fist squeezes it out
  if (dc > 0 && dc < 0.9) { const k = Math.sin(clamp(dc / 0.9) * Math.PI); for (let i = 0; i < 4; i++) flame(4 + i * 6, -14 - i * 1.5, 7 * k, t, 40 + i); }
  X.restore();
}
// the high-angle mud: Ares's view straight down at the mortal (a screen-space plate of the same plain, red sky in the puddles)
function a3sky_mud(t) {
  const pal = PAL2.ember; X.save();
  X.fillStyle = pal.ground; X.fillRect(-400, -300, 2720, 1700);
  X.fillStyle = X.createPattern(cachedC('pgr', 256, 256, (x, w, h) => grainOn(x, w, h, 5000, 0.07)), 'repeat'); X.fillRect(-400, -300, 2720, 1700);
  for (let i = 0; i < 14; i++) { const x = rnd(i * 3.7) * 2400 - 240, y = rnd(i * 5.9) * 1300 - 110, w = 60 + rnd(i) * 160;       // puddles of red sky
    X.beginPath(); for (let j = 0; j <= 16; j++) { const a = j / 16 * Math.PI * 2, rr2 = 1 + 0.22 * Math.sin(a * 3 + i) + 0.12 * Math.sin(a * 5 + i * 2); X.lineTo(x + Math.cos(a) * w * rr2, y + Math.sin(a) * w * 0.34 * rr2); } X.closePath();
    fl('#4a1a16', 3, 0.6); X.save(); X.globalAlpha = 0.45; ell(x - w * 0.25, y - w * 0.05, w * 0.4, w * 0.06); X.fillStyle = '#d0603a'; X.fill(); X.restore(); }
  for (let i = 0; i < 26; i++) { const x = rnd(i * 1.3) * 2400 - 240, y = rnd(i * 2.1) * 1300 - 110; X.beginPath(); X.moveTo(x - 60, y); X.quadraticCurveTo(x, y + 10, x + 70, y - 4); ink(3, 0.25, '#2a1610'); }  // ruts
  for (let i = 0; i < 40; i++) { const x = rnd(i * 4.1) * 2400 - 240, y = rnd(i * 6.3) * 1300 - 110; cel(() => ell(x, y, 7 + rnd(i) * 7, 4 + rnd(i) * 3), pal.pebble, 2.5, 0.75, 2); }
  for (let i = 0; i < 9; i++) shieldProp(rnd(i * 8.3) * 2200 - 140, rnd(i * 3.3) * 1200 - 60, 46, rnd(i) * 3, '#b07a36');
  fireAt(140, 980, 0.9, t, 2); fireAt(1780, 210, 0.7, t, 5);
  X.restore();
}

// ---------- the world (every standing view of the plain uses this, so nobody jumps between views) ----------
function a3sky_world(t, o = {}) {
  const T = a3sky_T(), A = a3sky_ares(t);
  PLACES.field_sky(t, { tear: ease((t - T.split + 0.06) / 0.85) });
  if (t > T.sky && t < T.split + 0.1) layer(0.14, () => { const u = easeOut((t - T.sky) / 0.4), pts = [];   // a crack of light runs along the clouds first
    for (let i = -6; i <= 6; i++) pts.push([960 + i * 52 * u, 250 + Math.sin(i * 1.7) * 26 * u + (i % 2) * 10]); glowAt(960, 250, 420 * u, 0.6, '255,150,60');
    X.beginPath(); pts.forEach((q, i) => i ? X.lineTo(...q) : X.moveTo(...q)); ink(7, 1, '#ffe2a0'); });
  if (t < T.split) layer(0.16, () => glowAt(960, 250, 900, 0.35 + 0.15 * Math.sin(t * 6), '255,80,40'));      // the red glow behind the clouds (a2_oath's end)
  // the landing: a ring of dust and a shock line along the ground
  const dl = t - T.land;
  if (dl > 0 && dl < 1.6) layer(1, () => { const u = easeOut(dl / 1.2), a = 1 - clamp((dl - 0.4) / 1.2);
    X.save(); X.globalAlpha = 0.55 * a; for (let i = 0; i < 9; i++) { const ang = i / 9 * Math.PI * 2, rx = 120 + 520 * u; ell(A3SKY.ax + Math.cos(ang) * rx, A3SKY.ay - 10 + Math.sin(ang) * rx * 0.12 - 30 * u, 70 + 40 * u, 34 + 18 * u); X.fillStyle = '#8a6a58'; X.fill(); }
    X.globalAlpha = 0.7 * a; ell(A3SKY.ax, A3SKY.ay + 4, 140 + 700 * u, 18 + 60 * u); X.lineWidth = 6; X.strokeStyle = '#ffcf80'; X.stroke(); X.restore();
    for (let i = 0; i < 10; i++) { const ph = clamp(dl / 0.9), ang = -Math.PI * (0.15 + 0.7 * rnd(i * 3.1)), v = 300 + rnd(i) * 320;    // clods of mud fly
      const x = A3SKY.ax + Math.cos(ang) * v * ph, y = A3SKY.ay + Math.sin(ang) * v * ph + 900 * ph * ph; if (ph < 1) { cel(() => ell(x, y, 9, 7), '#5e4a40', 2, 0.75, 2); } } });
  if (t > T.fall && t < T.land) layer(1, () => flatShadow(A3SKY.ax, A3SKY.ay + 2, 120 + 520 * easeIn((t - T.fall) / (T.land - T.fall)), 0.45));   // his shadow grows as he drops
  const H = a3sky_horde();
  for (const h of H) if (h.y < A3SKY.ay) BARB(a3sky_barbAt(h, t));
  if (t >= T.fall) a3sky_ARES(t, A);
  for (const h of H) if (h.y >= A3SKY.ay) BARB(a3sky_barbAt(h, t));
  const kg = a3sky_king(t); if (kg.y < A3SKY.ky) KING(kg);
  if (o.light) o.light();
  const K = a3sky_KRATOS(a3sky_kratos(t));
  if (kg.y >= A3SKY.ky) KING(kg);
  return { A, K };
}
// warm fire light from the seam and the hand on Kratos in the close views (flat screen glow, no filters)
function a3sky_firelight(t, x, y, r, a) { glowAt(x, y, r, a * (0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3)), '255,130,50'); }

// ---------- 4. the views ----------
// Wide: the red clouds over the frozen battle (the king's hammer over the kneeling Kratos, the horde staring up); on "split" the sky
// tears along a burning seam. Beat "Ares stepped down": LowAngle on the plain, Ares drops out of the sky and his boots slam down,
// the horde and the king scatter; then TiltUp from the boots to his face as he crouches.
VIEW('sky_tear', (t, V) => {
  const T = a3sky_T(), [hx, hy] = handheld(t, 2, 3), [s1x, s1y] = shake(t - T.split, 10), [s2x, s2y] = shake(t - T.land, 26);
  if (t < T.step) camPath(t, [[V.t, 1.0, 0.5, 0.44], [T.step, 1.06, 0.53, 0.4]], hx + s1x, hy + s1y);
  else camPath(t, [[T.step, 1.55, 0.665, 0.65], [T.tilt, 1.55, 0.665, 0.65], [V.t1, 1.5, 0.57, 0.3]], s2x * 0.6, s2y);
  a3sky_world(t);
});
// HighAngle Wide (Ares's view): straight down at the tiny Kratos kneeling in the red mud, staring back up; the scattered horde
// at the edges. Ares's burning beard hangs into the top of the frame and his breathing sways the view; slow push down onto Kratos.
VIEW('ares_look', (t, V) => {
  const T = a3sky_T(), [hx, hy] = handheld(t, 3, 7), kx = 900, ky = 640, k = 0.92;
  cam(lerp(1.0, 1.1, ease(V.u)), (kx + 10) / 1920, (ky - 60 + 20 * V.u) / 1080, hx, hy);
  a3sky_mud(t);
  glowAt(1250, 260, 1100, 0.75, '18,4,8');                                                                                     // his shadow
  const H = a3sky_horde(), map = (x, y) => [kx + (x - A3SKY.kx) * k * 0.85, ky + (y - A3SKY.ky) * k * 3.4];
  const kg = a3sky_king(t), rows = [];
  for (const h of H) { const b = a3sky_barbAt(h, t), [sx, sy] = map(b.x, h.y); rows.push([sy, () => BARB({ ...b, x: sx, y: sy, s: b.s * 0.9, headTilt: -0.12 })]); }
  const [kgx, kgy] = map(kg.x, kg.y); rows.push([kgy, () => KING({ ...kg, x: kgx, y: kgy, s: 0.5 })]);
  rows.push([ky, () => { a3sky_firelight(t, kx, ky - 130, 260, 0.5); a3sky_KRATOS({ ...a3sky_kratos(t), x: kx, y: ky, s: 0.52 }); }]);
  rows.sort((a, b) => a[0] - b[0]).forEach(r => r[1]());
  screen(); X.save(); X.translate(hx * 1.5, hy * 1.5);                                                                          // his beard in front of the lens
  for (let i = 0; i < 6; i++) { X.save(); X.translate(1280 + i * 120, -40 + (i % 2) * 30); X.rotate(Math.PI); X.scale(3.2, 3.2); flame(0, 0, 26, t, i + 9); X.restore(); }
  X.restore();
});
// LowAngle CloseUp: Ares's face of fire, considering the mortal ("the makings of a god"): eyes narrow, his head tilts, a fist to
// his chin, a smirk on "the perfect warrior" and his hair flares. Beat "his servant on Earth": Medium on Kratos, the burning hand
// comes down over him and opens palm up, waiting; Kratos looks up at it.
VIEW('ares_close', (t, V) => {
  const T = a3sky_T();
  if (t < T.hand) { const [hx, hy] = handheld(t, 1.5, 11); camPath(t, [[V.t, 1.85, 1110 / 1920, 300 / 1080], [T.hand, 2.0, 1104 / 1920, 300 / 1080]], hx, hy); }
  else camPath(t, [[T.hand, 1.9, 820 / 1920, 760 / 1080], [V.t1, 1.96, 812 / 1920, 764 / 1080]]);
  a3sky_world(t, { light: () => { if (t >= T.hand) a3sky_firelight(t, A3SKY.hand[0], A3SKY.hand[1] + 40, 300, 0.55); } });
});
// Medium: Kratos on one knee under the waiting hand; he looks up at it, bows his head on "a simple pledge of loyalty"; reframe to a
// medium close in the pause, then "My life is yours, Ares": fist to his chest, head up, saying it to the god.
// His speech bubble A (owner, 25 Nov): "My life is yours." from "My" until the cut, the engine's bubbleCue up-right of his head
// (the short box fits inside the safe margin in the original framing).
VIEW('pledge', (t, V) => {
  const T = a3sky_T(), u = ease((t - T.reframe) / 0.5);
  const z = lerp(lerp(1.96, 2.04, clamp((t - V.t) / (T.reframe - V.t))), 3.4, u), fx = lerp(812, 790, u), fy = lerp(764, 862, u);
  cam(z + 0.06 * clamp((t - T.reframe - 0.5) / 2.5), fx / 1920, fy / 1080);
  const { K } = a3sky_world(t, { light: () => a3sky_firelight(t, A3SKY.hand[0], A3SKY.hand[1] + 40, 300, 0.55) });
  const [hx, hy] = w2s(...K.head), r = K.R * CAM.z;
  bubbleCue(t, T.mylife, T.low, hx + r * 0.71, hy - r * 0.71, 'My life is yours.');
});
// a two-line speech bubble in the engine's Carved Stone look (cueBubble's shapes, colours, 64 px text, pop and 28 letters/s typing),
// with the box placed by the caller: box left = mx + dx, box bottom = my - dy. For views where the one-line box would leave the
// safe margin or cover someone (a2_oath shout_top, pledge_low). The tail tip stays on the head's edge (mx, my).
function a3sky_bubble(t, t0, tEnd, mx, my, lines, dx, dy) {
  screen(); const F = STONE(), size = 64, lh = 76, strs = lines.map(q => F.bupper ? q.toUpperCase() : q);
  const w = Math.max(...strs.map(q => txtW(q, F.bfont, size))) + 84, h = 48 + lh * strs.length, x = mx + dx, y = my - dy - h;
  cueIn(t, t0, tEnd, mx, my, () => {
    const tx0 = clamp(mx + 24, x + 40, x + w - 150), body = () => rr(x, y, w, h, 8), tail = () => P([[tx0, y + h - 6], [mx, my], [tx0 + 0.18 * Math.min(w, 600), y + h - 6]]);
    tail(); X.fillStyle = F.bubbleBox; X.fill(); X.lineWidth = F.lw + 1; X.lineJoin = 'round'; X.strokeStyle = F.bubbleEdge; X.stroke();
    body(); X.fillStyle = F.bubbleBox; X.fill(); X.stroke(); tail(); X.fillStyle = F.bubbleBox; X.fill();
    CURBOX = F.bubbleBox; let n = 0;
    strs.forEach((q, i) => { TYPE = { t, t0: t0 + 0.17 + n / 28, cps: 28 }; n += q.length + 1; txt(q, x + w / 2, y + 24 + lh * (i + 0.5) + size * 0.36, F.bfont, size, F.bubbleInk, 'center'); });
    TYPE = null; });
}
// LowAngle CloseUp: Kratos's face lit by the fire above, "From this day, I shall carry forth your will"; his eyes go up to the hand;
// on "But a pledge to a god" the light on him dims and shifts as the hand above starts to close. Beat "never simple": Wide, Ares
// above the kneeling Kratos, the burning hand closing into a fist.
VIEW('pledge_low', (t, V) => {
  const T = a3sky_T();
  if (t < T.close2) {
    const [hx, hy] = handheld(t, 1.6, 5);
    camPath(t, [[V.t, 7.6, 786 / 1920, 892 / 1080], [T.but, 7.9, 786 / 1920, 890 / 1080], [T.close2, 8.3, 786 / 1920, 888 / 1080]], hx, hy);
    a3sky_lowSky(t);
    const dim = ease((t - T.shade) / 0.9);
    const K = a3sky_KRATOS(a3sky_kratos(t));
    X.save(); X.globalCompositeOperation = 'screen'; a3sky_firelight(t, 840, 700, 260, 0.7 * (1 - 0.55 * dim)); X.restore();
    // speech bubble B (owner, 25 Nov): "Your will is mine." over "From this day, I shall carry forth your will", two short lines
    // in the free sky right of his head, tail on the head's edge; it closes before "But a pledge" dims the light
    { const [hx, hy] = w2s(...K.head), r = K.R * CAM.z; a3sky_bubble(t, wordAt('From this day', 1, T.t0), T.but - 0.1, hx + r * 0.996, hy - r * 0.087, ['Your will', 'is mine.'], 110, 30); }
    if (dim > 0) { screen(); const gy = 1080 * (0.3 + 0.7 * dim), g = X.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, 'rgba(26,6,10,0.55)'); g.addColorStop(1, 'rgba(26,6,10,0)'); X.save(); X.globalAlpha = dim; X.fillStyle = g; X.fillRect(0, 0, 1920, gy); X.restore(); }  // the hand's shadow slides down over him
  } else {
    const [sx, sy] = shake(t - T.clench - 0.3, 9);
    camPath(t, [[T.close2, 1.0, 0.5, 0.42], [V.t1, 1.04, 0.49, 0.42]], sx, sy);
    a3sky_world(t, { light: () => a3sky_firelight(t, A3SKY.hand[0], A3SKY.hand[1] + 40, 300, 0.5) });
  }
});
// the sky behind Kratos in his low-angle close-up (the camera is below him): ember clouds, the burning seam, the hand's glow above
function a3sky_lowSky(t) {
  screen(); const pal = PAL2.ember, g = X.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, pal.sky[1]); g.addColorStop(0.6, pal.sky[2]); g.addColorStop(1, pal.sky[3]);
  X.fillStyle = g; X.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 5; i++) { const x = ((rnd(i * 3) * 2600 + t * 30) % 2600) - 400, y = 380 + i * 120, w = 700 + rnd(i) * 400;
    X.beginPath(); X.moveTo(x, y); X.bezierCurveTo(x + w * 0.2, y - 60, x + w * 0.5, y - 70, x + w * 0.62, y - 28); X.bezierCurveTo(x + w * 0.8, y - 50, x + w, y - 16, x + w, y + 16); X.lineTo(x, y + 16); X.closePath(); fl(shade(pal.cloud, 0.9 + (i % 2) * 0.25), 4); }
  glowAt(1100, 120, 760, 0.6, '255,120,40'); P([[-100, 150], [600, 92], [1300, 70], [2100, 120], [1300, 150], [600, 170]]); fl('#ffd070', 4, 0.6);
  X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); embers(t, 30, 1); X.restore();
  const T = a3sky_T(); cam(CAM.z, CAM.cx / 1920, CAM.cy / 1080);
}

// ---------- 5. sound ----------
SHOT('a3_sky', {
  plan(S) {
    const T = a3sky_T();
    sfx(T.sky, 'thunder-rumble', 0.5);                                   // the red clouds rumble, a crack of light
    sfx(T.split, 'boom-epic-afar', 0.6);                                 // the sky splits
    sfx(T.split + 0.1, 'fire-flame-burning', 0.4);                       // the seam burns open
    sfx(T.split + 0.15, 'gasp-male', 0.3);                               // the king and the horde look up
    sfx(T.fall, 'impact-whoosh-deep', 0.5);                              // Ares drops out of it
    sfx(T.land, 'impact-cinematic-big', 0.85);                           // his boots hit the plain
    sfx(T.land + 0.1, 'debris-fall', 0.4);                               // mud and shields fly
    sfx(T.land + 0.12, 'running-forest', 0.35);                          // the horde scatters
    sfx(T.land + 0.15, 'heavy-grass-step', 0.35);                        // the king jumps back
    sfx(T.tilt, 'suspense-bass', 0.45);                                  // TiltUp to his face
    sfx(T.look, 'breathing-strong', 0.2);                                // his view: the giant breathes
    sfx(T.anything + 0.05, 'drum-impact-subtle', 0.3);                   // Kratos's fist clenches on his knee
    sfx(T.close, 'fire-flame-burning', 0.35);                            // the face of fire
    sfx(T.could + 0.1, 'whoosh-air', 0.18);                              // fist to his chin
    sfx(T.perfect, 'fire-crackle', 0.4);                                 // his hair flares with the smirk
    sfx(T.reach, 'impact-whoosh-deep', 0.35);                            // the hand comes down
    sfx(T.openH, 'fire-flame-burning', 0.45);                            // ... and opens, fire in the palm
    sfx(T.fist + 0.3, 'drum-impact-subtle', 0.55);                       // fist on the chest
    sfx(T.shade, 'suspense-bass', 0.4);                                  // the light dims
    sfx(T.close2, 'thunder-rumble', 0.4);                                // wide: the god above him
    sfx(T.clench + 0.3, 'impact-big', 0.45);                             // the fist closes
    sfx(T.clench + 0.32, 'fire-flame-burning', 0.35);
  },
  amb: [{ name: 'fire-crackle', gain: 0.18 }, { name: 'wind-blowing', gain: 0.14 }, { name: 'suspense-ambience', gain: 0.16 }],
});
