// a2_oath (79.34-93.31, field_night -> red light): "To Kratos, victory was worth any price, even his soul. He looked up and called on
// Ares, the god of war on Olympus." KRATOS: "Ares! Destroy my enemies, and my life is yours!" ... "And Ares heard it."   {serious}
// (layout copied from the pilot a1_fifty.js)
// Staging: Kratos kneels on his left knee at world (760, 1000), s 0.75 (a2_king's spot), his left hand flat in the mud, his right
// forearm on his raised right knee, a cut on his brow, empty hands; his snapped sword lies in the mud beside him. The barbarian king
// stands over him (x 990, facing left), the spiked hammer at the top of its swing right above Kratos's head; pairs of fighters clash
// all around, the torch crown burns on the hill. hammer_up: LowAngle wide, the hammer creeps up the last inch. kr_eyes (snap-in):
// his eyes, fire in them, a vein pops on "any price". kr_fist (whip down to his hand): the hand closes round a fistful of mud on
// "soul". shout ("He looked up"): pull back to a low medium; the WORLD FREEZES (fighters, the king, the hammer, rain hanging in the air,
// fires, a lightning bolt caught mid-strike, the colour drains) while Kratos rises, flings his fists out and roars up at the storm.
// red_sky: the storm above the frozen field, a faint red seam in the clouds; on "Ares!" a push to him shouting his line from below
// while the seam pulses on each word. shout_top: TopDown, the camera rising: tiny Kratos in a ring of frozen fighters, his shout
// rising as rings through the hanging rain on "and my life is yours". Beat "And Ares heard it": whip-tilt up to the storm clouds, a
// red glow growing behind them (field_night's ember light fades in) -> a3_sky pushes in to the torn red sky.
// The place field_night is shared: everything extra (the storm bank and its seam, the fighters, the king, the frozen rain, the top
// view) is drawn here.

// ---------- 1. constants and word times ----------
const A2O = { x: 760, y: 1000, s: 0.6, D: 82, D1: 54, kx: 1000, ky: 1012, ks: 0.6 };   // Kratos spot, scale, slumped / upright hip drop (a3_sky: 54); the king (a3_sky's start)
let a2o_t = null;
function a2o_T() {
  if (a2o_t) return a2o_t;
  const sh = TL.shots.find(s => s.id === 'a2_oath'), vw = n => sh.views.find(v => v.v === n), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const hu = vw('hammer_up'), bt = n => hu.beats.find(b => b.v === n).t, st = vw('shout_top');
  const T = { t0: sh.t0, t1: sh.t1, eyes: bt('kr_eyes'), fist: bt('kr_fist'), shout: bt('shout'), red: vw('red_sky').t, top: st.t, clouds: st.beats[0].t,
    victory: w('victory'), price: w('any price'), soul: w('soul'), called: w('called on'), olympus: w('Olympus'), ares: w('Ares', 2),
    destroy: w('Destroy'), enemies: w('enemies'), andMy: w('and my life'), life: w('life is'), yours: w('yours'), heard: w('heard it') };
  T.tF = T.shout + 0.02;                    // the world freezes on "He looked up"
  T.flash1 = T.t0 + 0.12; T.flash2 = T.price + 0.25;   // lightning before the freeze; a third bolt is caught mid-strike at tF
  T.vein = T.price + 0.02;                   // the vein pops on "any price"
  T.close = T.soul + 0.06;                   // the hand closes on "soul"
  T.reframe = T.ares - 0.28;                 // red_sky: push from the sky down to him before "Ares!"
  T.rings = [T.andMy + 0.02, T.life, T.yours];   // shout rings on the stressed words
  return (a2o_t = T);
}
const a2o_frz = t => Math.min(t, a2o_T().tF);                                                // frozen world time
const a2o_s = y => 0.75 * (y - 640) / 360;                                                   // figure scale by depth (Kratos 0.75 at y 1000)
POSES.a2o_hackA = [0.82, -0.3, 'fist']; POSES.a2o_hackB = [0.3, -0.85, 'fist'];             // barbarian axe swing (front arm)
POSES.a2o_thrust = [0.97, 0.02, 'fist']; POSES.a2o_shield = [-0.55, 0.28, 'fist'];          // Spartan spear thrust, shield across

// ---------- 2. Kratos kneeling (the rig has no kneel: the legs are re-jointed and the feet clipped under the mud) ----------
// a longer-armed copy of his style so the planted hand reaches the mud from a kneel (chibi arms are short)
const a2o_STK = styleOf({ skin: SK.ash, chain: null }, { uarm: 54, farm: 52 });
// his acting by time: the same in every view
function a2o_act(t) {
  const T = a2o_T(), tF = T.tF, sh = t >= tF, k = clamp((t - tF) / 0.3);
  const o = { t, x: A2O.x, y: A2O.y, s: A2O.s, seed: 11, bloody: 1, D: lerp(A2O.D, A2O.D1, ease(k)), handU: ease((t - T.close) / 0.28), shout: sh };
  // before the freeze: slumped, panting (sq), eyes down; eyes come up on "victory", the vein pops on "any price"
  o.eyes = t < T.victory - 0.1 ? 'half' : 'open'; o.brow = 'none'; o.mouth = 'flat';
  o.sq = 1 + (sh ? 0.03 * ease(k) : 0.016 * Math.sin(twos(t) * 6.2));
  o.headTilt = sh ? -0.05 * ease(k) : t < T.victory ? 0.07 : 0.02;
  if (t >= T.vein && t < tF + 0.4) o.veinK = Math.min(pop(t - T.vein), 1.25) * (1 + 0.06 * Math.sin(t * 19));   // the vein pops (drawn clear of the gash)
  // arms: left hand flat in the mud, right forearm on the raised knee; on the freeze both fists fling out and down to his sides
  const Lg = [-0.27, 0.97, t >= T.close + 0.14 ? 'fist' : 'open'], Rg = pose('a3sky_knee', 1);
  const Lo = [-0.52, 0.7, 'fist'], Ro = [0.52, 0.7, 'fist'];
  o.L = sh ? [lerp(Lg[0], Lo[0], ease(k)), lerp(Lg[1], Lo[1], ease(k)), 'fist'] : Lg;
  o.R = sh ? [lerp(Rg[0], Ro[0], ease(k)), lerp(Rg[1], Ro[1], ease(k)), 'fist'] : Rg;
  // a2_king ends on him staring at his empty hands held up before his face: they drop, one into the mud, one onto the knee
  const dn = ease((t - T.t0 - 0.05) / 0.45); if (dn < 1) { o.L = [lerp(-0.3, Lg[0], dn), lerp(-0.2, Lg[1], dn), 'open']; o.R = [lerp(0.3, Rg[0], dn), lerp(-0.2, Rg[1], dn), dn > 0.5 ? 'fist' : 'open']; }
  // the shout: a silent roar at the storm (narration), panting while the narrator names Ares, then his own line (his voice)
  if (sh) {
    if (t < tF + 1.3) o.mouth = 'yell';
    else if (t >= T.ares - 0.1 && t < T.yours + 0.45) { o.line = true; o.mouth = mouthOf('KRATOS', twos(t)) > 0.12 ? 'yell' : 'O'; }   // lip flap on his own voice
    else o.mouth = 'O';
    o.eyes = 'open';
    // after his line he settles into a3_sky's opening pose: fist back on the knee, the other hanging, head turned a little east
    const e = ease((t - T.yours - 0.5) / 0.5); if (e > 0) { o.R = [lerp(Ro[0], 0.02, e), lerp(Ro[1], 0.86, e), 'fist']; o.L = [lerp(Lo[0], -0.14, e), lerp(Lo[1], 0.9, e), 'fist']; o.look = 0.5 * e; o.headTilt = lerp(o.headTilt, -0.06, e); }
  }
  return o;
}
// where his left hand is (world px), before he is drawn: the camera of the insert follows it
function a2o_handW(t) { const o = a2o_act(t), S = baseS(o, 11), J = a3sky_kneelSkel(a3sky_lowered(a2o_STK, o.D, 'a2o').p, S), h = J.ha[0];
  return [o.x + h[0] * o.s / S.sq, o.y + h[1] * o.s * S.sq]; }
// the mud round his planted hand, drawn over the close-up haze so the insert has a real ground: a dent, a puddle with fire in it,
// rain rings (until the freeze)
function a2o_handMud(t) {
  if (CAM.z < 5) return; const T = a2o_T(), [hx, hy] = a2o_handW(Math.min(t, T.close - 0.01)), y = A2O.y;
  X.save(); X.beginPath(); X.rect(hx - 120, y - 3, 240, 60); X.clip();
  ell(hx - 4, y + 3, 34, 9); fl('#2a201c', 1.5, 0.6); ell(hx + 34, y + 14, 26, 6); fl('#1c1a2a', 1.2, 0.6);
  X.save(); X.globalAlpha = 0.7; ell(hx + 30, y + 13, 9, 2.2); X.fillStyle = '#ff9a4a'; X.fill(); X.restore();
  for (let i = 0; i < 18; i++) { const x = hx - 90 + rnd(i * 3.7) * 180, yy = y + 4 + rnd(i * 5.3) * 40; ell(x, yy, 3 + rnd(i) * 5, 1.4 + rnd(i * 2) * 1.6); fl('#5a4a40', 1, 0.6); }
  const tr = a2o_rainT(t); for (let i = 0; i < 10; i++) { const ph = (tr * 1.7 + rnd(i * 9.1)) % 1, x = hx - 80 + rnd(i * 4.3) * 160, yy = y + 6 + rnd(i * 2.2) * 36;
    if (t < T.tF) { X.save(); X.globalAlpha = 0.6 * (1 - ph); ell(x, yy, 2 + ph * 10, (2 + ph * 10) * 0.3); ink(1, 1, '#a8b4d8'); X.restore(); } }
  X.restore();
}
// the mud lip in front of the planted hand (until he rips the fist out on the freeze): the fingers sink into it
function a2o_mudLip(t, K) {
  const T = a2o_T(); if (t >= T.tF + 0.12) return; const [hx, hy] = K.hands[0], r = 14 * A2O.s, g = t < T.tF ? 1 : 1 - (t - T.tF) / 0.12;
  const yb = hy + 2.0 * r;                                                   // the fingertips sink into it
  X.save(); X.globalAlpha = g; X.beginPath(); X.moveTo(hx - 2.1 * r, yb + 0.5 * r); X.quadraticCurveTo(hx - 1.4 * r, yb - 0.45 * r, hx - 0.6 * r, yb - 0.2 * r);
  X.quadraticCurveTo(hx, yb - 0.6 * r, hx + 0.7 * r, yb - 0.25 * r); X.quadraticCurveTo(hx + 1.4 * r, yb - 0.5 * r, hx + 2.1 * r, yb + 0.5 * r);
  X.quadraticCurveTo(hx, yb + 1.0 * r, hx - 2.1 * r, yb + 0.5 * r); X.closePath(); fl('#3b2c24', 1.2, 0.55);
  for (let i = 0; i < 4; i++) { ell(hx - 1.2 * r + i * 0.8 * r, yb + 0.15 * r + rnd(i * 3) * 0.25 * r, 0.16 * r, 0.08 * r); fl('#4a382e', 0.8, 0.55); }
  X.restore();
}
// draw him; returns { head, R, hands } in world px
function a2o_kratos(t) {
  // the shared kneel (a3_sky's a3sky_kneelSkel: right knee up, left knee in the mud) on a longer-armed copy of his style, hips lowered by D
  const o = a2o_act(t), cu = CAM.z > 4 && !o.shout;                                 // in the eye close-up the face gets its own drawn eyes
  if (cu) o.eyes = 'blank';
  const S = baseS(o, 11), st = a3sky_lowered(a2o_STK, o.D, 'a2o');
  const arms = (J, S2) => { J.hk[0] = 'fist'; armsHero(J, S2); a2o_hand(J, o.handU); };
  const front = (J, S2) => { if (cu) a2o_eyesCU(J, S2, t); a2o_brow(J, S2); KR_BLOOD(J, S2, 1);   // the shared brow wound (cast.js)
    if (!o.shout && o.mouth === 'flat' && t >= a2o_T().victory - 0.1) a2o_jaw(J, S2); if (o.veinK) a2o_vein(J, S2, o.veinK); };
  let K; cskel = a3sky_kneelSkel; try { K = drawFig(o, st, S, { body: bodyHero, arms, front }); } finally { cskel = a3sky_cskel0; }
  K.o = o; return K;
}
// a heavy, set brow (the rig's 'angry' brow + slit eyes read as a squint-laugh in a close-up): copied from the pilot's a1f_brow
function a2o_brow(J, S) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, ink = ST.faceInk || ST.ink;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33;                         // a heavy wedge: thick at the temple, down to a point by the nose
      shape([[x + k * r * 0.25, -r * 0.31], [x + k * r * 0.22, -r * 0.2], [x - k * r * 0.13, -r * 0.1], [x - k * r * 0.17, -r * 0.15]], ink, { sharp: true, noLine: true, detail: true }); } });
}
// the close-up eyes: wide open almonds, the top lid cut down toward the nose, dark irises with the battlefield fire burning in them
function a2o_eyesCU(J, S, t) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, ink = ST.faceInk || ST.ink, f = 0.85 + 0.15 * Math.sin(t * 17) * Math.sin(t * 7.3);
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.03, w = r * 0.19;
      const eye = [[x - w, y + r * 0.01], [x - w * 0.5, y - r * 0.1], [x + w * 0.4, y - r * 0.11], [x + w, y - r * 0.02], [x + w * 0.5, y + r * 0.08], [x - w * 0.5, y + r * 0.08]].map(([a, b]) => [x + (a - x) * k, b]);
      shape(eye, '#f6f0e4', { lw: ST.lw * 0.9, col: ink, detail: true });
      X.save(); pSmooth(eye, true); X.clip();
      shape(ptsEll(x - k * r * 0.03, y - r * 0.005, r * 0.085, r * 0.085, 20), '#2a1610', { noLine: true, detail: true });           // iris
      glowAt(x - k * r * 0.03, y + r * 0.01, r * 0.12, 0.8 * f, '255,150,50');
      X.save(); X.translate(x - k * r * 0.03, y + r * 0.06); X.scale(r * 0.0055 * f, r * 0.0055 * f); flameRaw(0, 0, 10, t, k + 3); X.restore();   // the fire in it
      shape(ptsEll(x - k * r * 0.06, y - r * 0.045, r * 0.018, r * 0.018, 10), '#ffffff', { noLine: true, detail: true });        // catch-light
      shape([[x - k * w * 1.3, y - r * 0.22], [x + k * w * 1.3, y - r * 0.22], [x + k * w * 1.3, y - r * 0.115], [x - k * w * 1.3, y - r * 0.005]], ink, { sharp: true, noLine: true, detail: true });  // the angry lid cut
      X.restore();
      stroke([[x - w * 0.7, y + r * 0.12], [x + w * 0.6, y + r * 0.115]], { lw: ST.lw * 0.6, col: ink, a: 0.6, detail: true });   // tension under the eye
    } });
}
// the jaw set hard: clenched teeth showing between the lips
function a2o_jaw(J, S) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, my = r * 0.5, ink = ST.faceInk || ST.ink;
    shape(ptsRR(fx - r * 0.19, my - r * 0.06, r * 0.38, r * 0.12, r * 0.04), '#f4ecdc', { lw: ST.lw * 0.8, col: ink, detail: true });
    stroke([[fx - r * 0.18, my], [fx + r * 0.18, my]], { lw: ST.lw * 0.55, col: ink, detail: true });
    for (let i = -2; i <= 2; i++) stroke([[fx + i * r * 0.072, my - r * 0.055], [fx + i * r * 0.072, my + r * 0.055]], { lw: ST.lw * 0.45, col: ink, detail: true }); });
}
// the anger vein, high on the forehead past the tattoo (clear of the gash on the other side)
function a2o_vein(J, S, k) {
  atHead(J, S, r => { const cx = r * 0.66, cy = -r * 0.6, sz = r * 0.15 * k;
    for (let q = 0; q < 4; q++) { const th = Math.PI / 4 + q * Math.PI / 2, ox = cx + Math.cos(th) * sz * 1.25, oy = cy + Math.sin(th) * sz * 1.25, pts = [];
      for (let i = 0; i <= 8; i++) { const u = th + Math.PI - 0.75 + 1.5 * i / 8; pts.push([ox + Math.cos(u) * sz * 0.9, oy + Math.sin(u) * sz * 0.9]); }
      stroke(pts, { lw: Math.max(ST.lw * 1.3, r * 0.06), col: '#d8322a', smooth: true, detail: true }); } });
}
// his left hand in the rig's local px (hand radius 14): open, fingers spread flat in the mud; closing (u 0..1) into a fist full of mud
function a2o_hand(J, u) {
  const h = J.ha[0], e = J.el[0], a = Math.atan2(h[1] - e[1], h[0] - e[0]), C = ST.c, sk = C.skin, mud = '#3b2c24';
  X.save(); X.translate(h[0], h[1]); X.rotate(a);                 // +x runs from the wrist out along the hand
  // the fingers (index to little), from the knuckles; they curl back under the palm as u grows, dragging furrows in the mud
  const fing = [[-0.5, 17], [-0.16, 19], [0.18, 18], [0.5, 14]];
  if (u < 1) for (const [fa, L] of fing) { const kx = 12 + Math.cos(fa) * 4, ky = Math.sin(fa) * 11, l = L * (1 - 0.8 * u), ex = kx + Math.cos(fa * (1 - u)) * l, ey = ky + Math.sin(fa * (1 - u)) * l;
    if (u > 0.05) stroke([[ex + 4, ey], [kx + Math.cos(fa) * L + 2, ky + Math.sin(fa) * L]], { lw: 3.2, col: '#241a14', a: 0.6 * Math.min(1, u * 3), detail: true });   // furrow left behind
    shape(ptsCap([kx, ky], [ex, ey], 9.5, 8.5, 6), sk); shape(ptsEll(ex - 0.5, ey, 4.2, 4.2, 10), mud, { noLine: true, detail: true }); }
  const tA = -1.35 + 0.9 * u, tL = 13 - 4 * u; shape(ptsCap([2, -9], [2 + Math.cos(tA) * tL, -9 + Math.sin(tA) * tL], 9, 8, 6), sk);   // thumb
  shape(ptsEll(4, 0, 15, 14, 20), sk);                                                                                        // palm / back of the hand
  if (u >= 1) { for (let i = 0; i < 4; i++) shape(ptsEll(16, -10 + i * 6.8, 4.4, 4, 10), sk, { lw: ST.lw * 0.8 });                  // knuckles of the fist
    stroke([[8, -12], [10, 0], [8, 11]], { lw: ST.lw * 0.7, col: ST.ink, detail: true, smooth: true }); }
  if (u > 0.55) { const m = ease((u - 0.55) / 0.45);                                                                         // mud squeezes out between the fingers
    for (const [x, y, r] of [[19, -8, 3.6], [21, 2, 4.2], [18, 11, 3.4], [8, 15, 3.2], [14, -15, 2.8]]) shape(ptsEll(x, y, r * m, r * m * 0.85, 10), mud, { lw: 1.6, col: '#1e1510' }); }
  X.restore();
}

// ---------- 3. the king over him (frozen at tF): the hammer creeps to the top of its swing ----------
function a2o_king(t) {
  const T = a2o_T(), tw = a2o_frz(t), u = ease((tw - T.t0) / (T.tF - T.t0)), tremble = tw < T.tF ? 0.012 * Math.sin(tw * 23) : 0;
  const K = KING({ t: tw, x: A2O.kx, y: A2O.ky, s: A2O.ks, seed: 9, flip: true, look: 0, R: 'up', L: 'cheer', hammer: -0.3 - 0.1 * u + tremble,   // a3_sky's opening pose
    brow: 'angry', eyes: 'open', mouth: 'yell', sq: 1.0 + 0.02 * u });
  a2o_yell(K, tw, 9);
  return K;
}
// a roaring mouth through the beard (copied from a2_horde's a2h_yell)
function a2o_yell(B, t, seed) { const R = B.R, o = 0.75 + 0.25 * Math.abs(Math.sin(twos(t) * 9 + seed)), x = B.head[0] - 0.16 * R, y = B.head[1] + 0.6 * R;
  ell(x, y, 0.24 * R, 0.2 * R * o); fl('#4a0e0c', 2.5, 0.6); X.save(); ell(x, y, 0.24 * R, 0.2 * R * o); X.clip(); rr(x - 0.2 * R, y - 0.2 * R * o - 2, 0.4 * R, 0.09 * R, 2); X.fillStyle = '#f4ecdc'; X.fill();
  ell(x, y + 0.16 * R * o, 0.14 * R, 0.08 * R); X.fillStyle = '#b8443a'; X.fill(); X.restore(); }

// ---------- 4. the fighters around them: pairs clashing, frozen mid-blow at tF ----------
// [kind, x, feet y, facing right?, seed]; each pair: a Spartan (faces right) and a barbarian (faces left); td = their spot in the top view
const A2O_FIGHT = [
  ['sol', 560, 900, 1, 3], ['barb', 650, 900, 0, 4],
  ['sol', 1250, 918, 1, 7], ['barb', 1365, 918, 0, 8],
  ['sol', 300, 935, 1, 11], ['barb', 420, 935, 0, 12],
  ['sol', 1505, 962, 1, 15], ['barb', 1625, 962, 0, 16],
  ['sol', 110, 975, 1, 19], ['barb', 235, 975, 0, 20],
];
function a2o_fighter(t, f) {
  const [kind, x, y, right, seed] = f, tw = a2o_frz(t), s = a2o_s(y), ph = Math.floor(twos(tw) * 3 + seed * 0.37) % 2, lean = ph ? 0.07 : -0.03;
  if (kind === 'sol') SOLDIER({ t: tw, x: x + (ph ? 8 : 0), y, s, seed, flip: !right, look: 1, L: 'a2o_shield', R: ph ? 'a2o_thrust' : 'hold', shield: 'side', spear: true, mouth: 'yell', tilt: lean });
  else { const B = BARB({ t: tw, x: x - (ph ? 8 : 0), y, s, seed: 5 + (seed % 2) * 4, flip: right ? false : true, look: 1, L: 'hold', R: ph ? 'a2o_hackA' : 'a2o_hackB', mouth: 'yell', tilt: -lean, torch: seed % 8 === 4 }); a2o_yell(B, tw, seed); }
}
// the far fight along the foot of the hill: small dark sprites (made once with the real rig), frozen too
const a2o_SPR = {};
function a2o_sprite(key, fn) {
  if (a2o_SPR[key]) return a2o_SPR[key];
  const w = 460, h = 760, fx = 230, fy = 700, snap = document.createElement('canvas'); snap.width = W; snap.height = H; snap.getContext('2d').drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, w, h); fn(fx, fy); X.restore();
  const c = document.createElement('canvas'); c.width = w; c.height = h; const cx = c.getContext('2d'); cx.drawImage(C, 0, 0, w, h, 0, 0, w, h);
  cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = 'rgba(12,14,30,.72)'; cx.fillRect(0, 0, w, h);   // in the dark, lit only by the fires
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H); X.drawImage(snap, 0, 0); X.restore();
  c.fx = fx; c.fy = fy; return (a2o_SPR[key] = c);
}
function a2o_warmUp() {
  for (const ph of [0, 1]) {
    a2o_sprite('sol' + ph, (fx, fy) => SOLDIER({ t: 0.05, x: fx, y: fy, s: 1, seed: 7, noShadow: true, look: 1, L: 'a2o_shield', R: ph ? 'a2o_thrust' : 'hold', shield: 'side', spear: true, mouth: 'yell' }));
    a2o_sprite('barb' + ph, (fx, fy) => BARB({ t: 0.05, x: fx, y: fy, s: 1, seed: 5, noShadow: true, flip: true, look: 1, L: 'hold', R: ph ? 'a2o_hackA' : 'a2o_hackB', mouth: 'yell' }));
  }
}
function a2o_farFight(t) {
  const tw = a2o_frz(t);
  for (let i = 0; i < 46; i++) { const x = -60 + i * 46 + rnd(i * 3.1) * 20, y = 884 + rnd(i * 7.3) * 12, s = a2o_s(y) * 0.92, sol = (i + Math.floor(i / 2)) % 2 === 0;
    if (x > 520 && x < 1080) continue;                                    // the space around Kratos and the king stays clear
    const ph = Math.floor(twos(tw) * 3 + i * 0.37) % 2, img = a2o_SPR[(sol ? 'sol' : 'barb') + ph];
    flatShadow(x, y + 2, 120 * s, 0.25); X.save(); X.translate(x, y); X.scale(s, s); X.drawImage(img, -img.fx, -img.fy); X.restore(); }
}

// ---------- 5. the storm bank over the plain: a faint red seam that grows into a glow behind the clouds ----------
// drawn in the sky layer (p 0.14), clipped above field_night's first ridge so it never covers the hills
function a2o_ridgeClip() {
  const ox = (CAM.cx - 960) * 0.72, oy = (CAM.cy - 540) * 0.72 * 0.6, pts = [[-900, -900]];
  for (let x = -900; x <= 2900; x += 90) pts.push([x + ox, 600 - 170 * (0.4 + 0.6 * Math.abs(Math.sin(x * 0.0021 + 1.3))) - rnd(x + 1.3) * 30 + oy]);
  pts.push([2900 + ox, -900]); P(pts); X.clip();
}
const a2o_seamY = x => 360 + 22 * Math.sin(x * 0.004 + 0.6) + 9 * Math.sin(x * 0.013 + 2);   // the seam: a gentle wave across the sky (sky layer px)
function a2o_storm(t, o = {}) {
  const seam = o.seam || 0, glow = o.glow || 0;
  X.save(); a2o_ridgeClip();
  layer(0.14, () => {
    if (glow > 0) { X.save(); X.globalCompositeOperation = 'screen'; glowAt(960, 270, 420 + 640 * glow, 0.75 * glow, '255,60,24'); glowAt(960, 260, 200 + 320 * glow, 0.6 * glow, '255,140,60'); X.restore(); }
    // two bands of heavy lobes above and below the seam; the red light catches their rims (rim offset toward the seam)
    if (!o.onlyLight) for (let i = 0; i < 26; i++) { const top = i % 2 === 0, j = i >> 1, x = -220 + j * 190 + rnd(i * 2.3) * 60 + Math.sin(t * 0.32 + i) * 14;
      const sy = a2o_seamY(x), r = 110 + rnd(i * 5.7) * 70, y = top ? sy - 70 - r * 0.6 - rnd(i) * 30 : sy + 64 + r * 0.55 + rnd(i * 1.9) * 26;
      const rim = clamp(seam * 0.7 + glow) * (0.55 + 0.45 * Math.sin(t * 2.1 + i));
      if (rim > 0.02) { X.save(); X.globalAlpha = Math.min(1, rim); circ(x, y + (top ? 10 : -10), r); X.fillStyle = '#d2462a'; X.fill(); X.restore(); }
      circ(x, y, r); fl(top ? '#121830' : '#161c36', 3, 0.6); }
    // the seam itself: a thin crack of red light between the bands
    if (seam > 0) { const L = 300 + 520 * clamp(seam), n = 24, up = [], dn = [];          // a thin lens of red light, widest in the middle
      for (let i = 0; i <= n; i++) { const u = i / n, x = 960 - L + 2 * L * u, y = a2o_seamY(x) + (rnd(i * 3.3) - 0.5) * 6, th = (2.5 + 7 * seam) * Math.pow(Math.sin(Math.PI * u), 0.8); up.push([x, y - th]); dn.unshift([x, y + th]); }
      X.save(); X.globalCompositeOperation = 'screen'; glowAt(960, a2o_seamY(960), L * 0.9, 0.35 * clamp(seam), '255,80,30'); X.restore();
      X.save(); X.globalAlpha = clamp(0.4 + seam); pSmooth([...up, ...dn], true); X.fillStyle = '#ff6a34'; X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(255,90,40,.5)'; X.stroke();
      const core = up.map(([x, y], i) => [x, (y + dn[n - i][1]) / 2]); pSmooth(core, false); ink(1.5 + 2 * seam, 0.9, '#ffe0a0'); X.restore(); }
  });
  X.restore();
}
// a lightning bolt in the sky layer: pts made once per seed; a = brightness
function a2o_bolt(x0, seed, a) {
  if (a <= 0) return;
  layer(0.14, () => { const pts = [[x0, -60]]; let x = x0, y = -60; while (y < 520) { y += 50 + rnd(seed + y) * 40; x += (rnd(seed * 3 + y) - 0.5) * 110; pts.push([x, y]); }
    P(pts, false); ink(14, 0.35 * a, '#8a9cff'); P(pts, false); ink(5, a, '#eef0ff'); });
}

// ---------- 6. rain: falls until the freeze, then slows and hangs in the air as drops ----------
function a2o_rainT(t) { const T = a2o_T(); return t < T.tF ? t : T.tF + 0.06 * easeOut((t - T.tF) / 0.35); }
function a2o_rain(t, n = 170, a = 0.5) {
  const T = a2o_T(), tr = a2o_rainT(t), sp = t < T.tF ? 1 : 1 - easeOut((t - T.tF) / 0.35), L = 6 + 28 * sp;
  X.save(); X.globalAlpha = a; X.strokeStyle = '#a8b4d8'; X.lineWidth = sp > 0.2 ? 2 : 3; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < n; i++) { const x = (rnd(i * 2.1) * 2600 - 300 + tr * 120) % 2600 - 300, y = ((rnd(i * 4.7) * 1300 + tr * 1400) % 1300) - 150; X.moveTo(x, y); X.lineTo(x - 10 * L / 34, y + L); }
  X.stroke(); X.restore();
  if (sp < 0.3) { X.save(); X.globalAlpha = a * 0.9 * (1 - sp / 0.3); X.fillStyle = '#e8eeff';                      // frozen drops catch the light
    for (let i = 0; i < n; i += 3) { const x = (rnd(i * 2.1) * 2600 - 300 + tr * 120) % 2600 - 300, y = ((rnd(i * 4.7) * 1300 + tr * 1400) % 1300) - 150; circ(x - 1, y + 2, 2.2); X.fill(); } X.restore(); }
}

// ---------- 7. the world (every side view) ----------
// the colour drains out of the frozen world: a saturation pass over everything but Kratos and the effects
function a2o_drain(t) { const T = a2o_T(), k = ease((t - T.tF) / 0.3); if (k <= 0) return;
  X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalCompositeOperation = 'saturation'; X.globalAlpha = 0.62 * k; X.fillStyle = '#808080'; X.fillRect(0, 0, W, H);
  X.globalCompositeOperation = 'multiply'; X.globalAlpha = 0.22 * k; X.fillStyle = '#7f8fc0'; X.fillRect(0, 0, W, H); X.restore(); }
// close-up haze: in a close-up everything behind him sinks into the night, so he reads crisp
function a2o_haze() { const a = clamp((CAM.z - 2.6) / 2.5) * 0.66; if (a < 0.02) return; X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalAlpha = a; X.fillStyle = '#0c1024'; X.fillRect(0, 0, W, H); X.restore(); }
// mud: the dent round his knee, the planted foot and the hand; his snapped sword (a2_king) in the mud beside him
function a2o_mud() {
  layer(1, () => {
    for (const [x, y, a, b] of [[750, 1003, 26, 6], [800, 1002, 20, 5], [708, 1001, 18, 5]]) { ell(x, y, a, b); fl('#2e2420', 0); }
    // a2_king's broken sword: the blade tip stabbed upright in the mud on his left, the hilt with its stub lying on his right
    X.save(); X.translate(682, 1006); X.rotate(Math.PI - 0.08); X.scale(0.6, 0.6); P([[-7, 0], [7, 0], [11, -56], [5, -96], [0, -108], [-5, -96], [-11, -56]]); fl('#cfc8bc', 3); X.restore();
    X.save(); X.translate(852, 1012); X.rotate(-1.62); X.scale(0.6, 0.6); P([[-5, 18], [5, 18], [5, -6], [-5, -6]]); fl('#4a2a1a', 3); P([[-16, -6], [16, -6], [14, -14], [-14, -14]]); fl('#b88a3a', 3);
    P([[-7, -14], [7, -14], [8.4, -34], [3, -29], [0, -40], [-4, -30], [-8.4, -36]]); fl('#cfc8bc', 3); X.restore();
  });
}
function a2o_world(t, o = {}) {
  const T = a2o_T(), tw = a2o_frz(t), fr = t >= T.tF; a2o_warmUp();
  PLACES.field_night(tw, { crown: true, torches: 1, rain: 0, lightning: [T.flash1, T.flash2] });
  a2o_storm(t, o);
  a2o_bolt(1480, 21, t >= T.tF - 0.03 ? 1 : 0);                                     // the bolt caught mid-strike, hanging in the sky
  a2o_bolt(520, 9, clamp(1 - Math.abs(t - T.flash2 - 0.05) / 0.12));
  layer(1, () => {
    a2o_farFight(t);
    for (const f of A2O_FIGHT) if (f[2] < 960) a2o_fighter(t, f);
    a2o_mud();
    o.K0 = a2o_king(t);
    for (const f of A2O_FIGHT) if (f[2] >= 960) a2o_fighter(t, f);
    a2o_rain(t, 170, 0.45);
  });
  a2o_drain(t);
  if (fr && o.seam) a2o_storm(t, { seam: o.seam, glow: o.glow, onlyLight: true });   // the red light stays vivid over the drained world
  a2o_haze();
  let K; layer(1, () => { a2o_handMud(t); K = a2o_kratos(t); a2o_mudLip(t, K); a2o_eyeFire(t, K); a2o_shoutFx(t, K); });
  return K;
}
// fire caught in his eyes (only worth drawing in a close-up): a flicker of orange in each slit
function a2o_eyeFire(t, K) {
  if (CAM.z < 3 || CAM.z > 4) return; const r = K.R, tilt = K.o.headTilt || 0, f = 0.8 + 0.2 * Math.sin(t * 17) * Math.sin(t * 7.3);
  for (const k of [-1, 1]) { const ex = k * r * 0.33 + k * r * 0.03, ey = r * 0.02 - r * 0.02, c = Math.cos(tilt), sn = Math.sin(tilt), x = K.head[0] + ex * c - ey * sn, y = K.head[1] + ex * sn + ey * c;
    glowAt(x, y, r * 0.42, 0.5 * f); X.save(); X.translate(x + k * r * 0.02, y + r * 0.03); X.scale(r * 0.0068 * f, r * 0.0068 * f); flameRaw(0, 0, 10, t, k + 3); X.restore(); }
}
// the shout (from the freeze): arcs of sound rising off his mouth into the storm
function a2o_shoutFx(t, K) {
  const T = a2o_T(); if (t < T.tF) return;
  const loud = t < T.tF + 1.3 ? 1 : K.o.line ? Math.max(0.25, mouthOf('KRATOS', t)) : 0, my = K.head[1] + K.R * 0.55;
  if (loud <= 0) return;
  for (let i = 0; i < 4; i++) { const ph = ((t - T.tF) * 1.6 + i / 4) % 1, rr2 = K.R * (0.7 + ph * 3.2), a = (1 - ph) * 0.7 * loud;
    X.save(); X.globalAlpha = a; X.beginPath(); X.arc(K.head[0], my - K.R * 0.3 - ph * K.R * 1.8, rr2, Math.PI * 1.18, Math.PI * 1.82); ink(K.R * 0.07, 1, '#f4ecdc'); X.restore(); }
}

// ---------- 8. the top view (shout_top): drawn flat from above, the camera rising ----------
// top-view coordinates: Kratos at (0, 0), north up (away from the side camera), east right; the king stands east of him. The fighters
// stand in a ring round them, frozen in pairs mid-blow (each Spartan on the west side of his barbarian, as in the side views)
const A2O_TD = (() => { const L = [];
  [40, 88, 132, 176, 218, 262, 306].forEach((deg, i) => { const a = deg * Math.PI / 180, R = 400 + (rnd(i * 4.3) - 0.5) * 90, cx = Math.cos(a) * R, cy = Math.sin(a) * R, ph = (rnd(i * 2.1) - 0.5) * 0.9;
    L.push({ kind: 'sol', x: cx - Math.cos(ph) * 62, y: cy - Math.sin(ph) * 62, a: ph, seed: i * 2 + 31 }, { kind: 'barb', x: cx + Math.cos(ph) * 62, y: cy + Math.sin(ph) * 62, a: ph + Math.PI, seed: i * 2 + 32 }); });
  return L; })();
const A2O_DROPS = (() => { const L = []; for (let i = 0; i < 340; i++) L.push([rnd(i * 1.3) * 3200 - 1600, rnd(i * 2.7) * 2200 - 1100, rnd(i * 4.1) * 380]); return L; })();
function a2o_tdCam(t) {                 // camera height: rising from 900 to 1400 over the view, a slow turn
  const T = a2o_T(), u = ease((t - T.top) / (T.clouds - T.top + 0.4)); return { Hc: lerp(1300, 1900, u), rot: lerp(-0.05, 0.05, u), cx: lerp(40, 70, u), cy: lerp(-20, -60, u) };
}
function a2o_td(t, V, dy = 0) {
  const T = a2o_T(), cm = a2o_tdCam(t), F = 1300;
  const proj = (x, y, h = 0) => { const f = F / (cm.Hc - h), dx = x - cm.cx, dy = y - cm.cy, c = Math.cos(cm.rot), s = Math.sin(cm.rot); return [960 + (dx * c - dy * s) * f, 540 + (dx * s + dy * c) * f, f]; };
  const at = (x, y, h, fn) => { const [sx, sy, f] = proj(x, y, h); X.save(); X.translate(sx, sy); X.rotate(cm.rot); X.scale(f, f); fn(); X.restore(); };
  X.setTransform(1, 0, 0, 1, OFFX, dy); ST = ST_KR;
  // the plain from above: mud, puddles with fire in them, fallen shields and spears, the torch-lit hill to the north-east
  at(0, 0, 0, () => { X.fillStyle = '#342c2c'; X.fillRect(-2600, -2000, 5200, 4000);
    X.save(); X.fillStyle = X.createPattern(cachedC('pgr', 256, 256, (x, w, h) => grainOn(x, w, h, 5000, 0.07)), 'repeat'); X.fillRect(-2600, -2000, 5200, 4000); X.restore();
    for (let i = 0; i < 26; i++) { const x = rnd(i * 3.3) * 3000 - 1500, y = rnd(i * 5.9) * 2000 - 1000; if (Math.hypot(x, y) < 160) continue; ell(x, y, 40 + rnd(i) * 90, 18 + rnd(i * 2) * 30, rnd(i * 7)); fl('#262236', 3, 0.7); }
    X.beginPath(); X.moveTo(300, -1100); X.quadraticCurveTo(900, -760, 1900, -820); X.lineTo(1900, -1600); X.lineTo(300, -1600); X.closePath(); fl('#10121e', 4);
    for (let i = 0; i < 160; i++) { const x = 360 + rnd(i * 1.7) * 1500, y = -880 - rnd(i * 3.1) * 420 + (x - 360) * 0.02; glowAt(x, y, 16, 0.4); circ(x, y, 3.6); X.fillStyle = '#ffc060'; X.fill(); }
    for (let i = 0; i < 12; i++) shieldTop(rnd(i * 6.1) * 2400 - 1200, rnd(i * 2.9) * 1500 - 700, 36, rnd(i) * 6, i);
    for (let i = 0; i < 9; i++) { const x = rnd(i * 8.1) * 2400 - 1200, y = rnd(i * 4.4) * 1500 - 750, a = rnd(i * 3) * 6; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(a) * 150, y + Math.sin(a) * 150); ink(5, 1, '#5a3a22'); }
    ell(-60, 20, 70, 26, 0); fl('#2e2420', 0);                                                              // the mud dent round his knees
    for (const [fx, fy, fs] of [[-640, -300, 1.1], [820, -420, 0.9], [-260, 640, 0.8]]) { glowAt(fx, fy, 280 * fs, 0.55); X.save(); X.translate(fx, fy); X.scale(fs, fs);   // fires from above, frozen
      const blob = (r, n, sd) => { const q = []; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, rr2 = r * (k % 2 ? 0.62 : 1) * (0.8 + 0.4 * rnd(k + sd)); q.push([Math.cos(a) * rr2, Math.sin(a) * rr2]); } return q; };
      P(blob(46, 14, fx)); fl('#e8632a', 0); P(blob(28, 10, fy)); fl('#ffb347', 0); circ(0, 0, 11); X.fillStyle = '#ffe9a0'; X.fill(); X.restore(); }
  });
  // the frozen fighters and the king, from above
  // men STANDING, seen from above: each part drawn at its own height (feet 0, shoulders ~135, head ~172), so the perspective pushes
  // heads out from the feet; short shadows all fall the same way (south-east, away from the fires behind)
  for (const m of A2O_TD) a2o_tdShadow(at, m.x, m.y, 1.25);
  a2o_tdShadow(at, 230, -40, 1.9); a2o_tdShadow(at, 0, 10, 1.1);
  for (const m of A2O_TD) a2o_tdMan(m, at);
  a2o_tdKing(at);                                                                    // the hammer head, high, nearer the camera
  a2o_drain(T.tF + 0.15);                                                                                      // the frozen world keeps its drained colour
  // Kratos: kneeling, head thrown back, looking straight up at us and roaring
  a2o_tdKratos(t, at);
  // the shout rings rising through the hanging rain, and the rain they push aside
  const rings = T.rings.map(t0 => t - t0).filter(d => d > 0);
  for (const [x, y, h] of A2O_DROPS) { let dx = 0, dy = 0; const r0 = Math.hypot(x, y) || 1;
    for (const d of rings) { const R = 60 + d * 520, hR = 60 + d * 300; const w = Math.exp(-Math.pow((r0 - R) / 70, 2)) * Math.exp(-Math.pow((h - hR) / 260, 2)); dx += x / r0 * 26 * w; dy += y / r0 * 26 * w; }
    const [sx, sy, f] = proj(x + dx, y + dy, h); if (sx < -20 || sx > 1940 || sy < -20 || sy > 1100 || cm.Hc - h < 120) continue;
    const ff = Math.min(f, 1.6); X.save(); X.globalAlpha = 0.75; ell(sx, sy, 2.4 * ff, 3.6 * ff, cm.rot + 0.3); X.fillStyle = '#b8c4e8'; X.fill(); circ(sx - 0.8 * ff, sy - 1.2 * ff, 0.9 * ff); X.fillStyle = '#ffffff'; X.fill(); X.restore(); }
  for (const d of rings) { const R = 60 + d * 520, hR = 60 + d * 300; if (cm.Hc - hR < 160) continue; const [sx, sy, f] = proj(0, 0, hR), a = clamp(1.2 - d / 1.6);
    X.save(); X.globalAlpha = a * 0.85; circ(sx, sy, R * f); ink(10 * f, 1, '#f4ecdc'); circ(sx, sy, R * f * 1.06); ink(3 * f, 0.6, '#f4ecdc'); circ(sx, sy, R * f * 0.92); ink(2 * f, 0.4, '#ffd8a8'); X.restore(); }
  // the red light of Ares starts to bleed into the mud just before the cut up to the sky
  const red = ease((t - (T.yours + 0.3)) / 1.2); if (red > 0) { X.save(); X.globalCompositeOperation = 'screen'; X.globalAlpha = 0.35 * red; X.fillStyle = '#c8301a'; X.fillRect(0, 0, W, H); X.restore(); }
}
function shieldTop(x, y, r, a, i) { X.save(); X.translate(x, y); X.rotate(a); circ(0, 0, r); fl(i % 3 ? '#a87a3a' : '#7a6a5a', 3); circ(0, 0, r * 0.66); ink(2, 0.5, '#5a3a14'); X.restore(); }
// one fighter seen from above (local px, facing +x when right): shoulders, arms, the weapon, the head
function a2o_tdShadow(at, x, y, k) { at(x + 26 * k, y + 18 * k, 0, () => { X.rotate(0.6); X.scale(k, k); ell(0, 0, 44, 22); X.fillStyle = 'rgba(8,6,14,.5)'; X.fill(); }); }
// one fighter from above (local px: +x = the way he faces): boots on the mud, the spear or axe, shoulders, the helmet on top
function a2o_tdMan(m, at) {
  const sol = m.kind === 'sol', s = 1.55, L = (h, fn) => at(m.x, m.y, h, () => { X.rotate(m.a); X.scale(s, s); fn(); });
  L(0, () => { for (const [x, y] of [[16, -12], [-16, 12]]) { ell(x, y, 12, 7); fl('#3a2a1e', 2.5); } });                     // boots in a fighting stance
  if (sol) {
    L(125, () => { X.beginPath(); X.moveTo(-46, -24); X.lineTo(118, -26); ink(5, 1, '#5a3a22'); P([[118, -32], [142, -26], [118, -20]]); fl('#c9c2b6', 2); });   // spear levelled in a thrust
    L(135, () => { ell(0, 0, 15, 30); fl('#8c2a22', 3); shape(ptsCap([2, -24], [34, -26], 13, 12), '#d8a878'); });           // red cloak over the shoulders, spear arm
    L(140, () => { ell(24, 14, 8, 32, 0.15); fl('#c08a3a', 3); ell(26, 14, 3, 22, 0.15); fl('#a8762e', 0); });                // the shield, held upright: a bronze edge from above
    L(172, () => { circ(0, 0, 15); fl('#b88a3a', 3); P([[-17, -4], [17, -4], [17, 4], [-17, 4]]); fl('#a8261e', 2); });     // helmet + crest running front to back
  } else {
    L(130, () => { const q = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr2 = (i % 2 ? 0.82 : 1); q.push([Math.cos(a) * 21 * rr2, Math.sin(a) * 33 * rr2]); } P(q); fl('#6a5038', 3);   // fur mantle
      shape(ptsCap([4, -22], [20, -30], 13, 12), '#a87a58'); });
    L(215, () => { X.beginPath(); X.moveTo(18, -30); X.lineTo(-4, -26); ink(6, 1, '#4a2c1c'); P([[-4, -40], [-18, -44], [-20, -14], [-6, -16]]); fl('#8a8478', 2.5); });   // axe raised over his head (nearer us)
    L(172, () => { circ(0, 0, 15); fl('#5a5048', 3); for (const k of [-1, 1]) { P([[0, k * 12], [-4, k * 26], [8, k * 34], [8, k * 18]]); fl('#d9cbb0', 2.5); } });   // helmet + horns
  }
}
// the king: twice a man's height, hammer held straight up over his head (a3_sky's pose)
function a2o_tdKing(at) {
  const L = (h, fn) => at(230, -40, h, () => { X.rotate(Math.PI); X.scale(2, 2); fn(); });
  L(0, () => { for (const [x, y] of [[10, -14], [-10, 14]]) { ell(x, y, 12, 7); fl('#2e2218', 2.5); } });
  L(250, () => { const q = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, rr2 = (i % 2 ? 0.84 : 1); q.push([Math.cos(a) * 24 * rr2, Math.sin(a) * 36 * rr2]); } P(q); fl('#4e3a2a', 3);
    shape(ptsCap([0, -24], [4, -10], 14, 12), '#a87a58'); shape(ptsCap([0, 24], [4, 10], 14, 12), '#a87a58'); });            // both arms up
  L(330, () => { circ(0, 0, 16); fl('#5a5048', 3); for (const k of [-1, 1]) { P([[0, k * 12], [-6, k * 30], [10, k * 40], [10, k * 20]]); fl('#d9cbb0', 2.5); } });
  L(385, () => { shape(ptsCap([4, 0], [40, 0], 5, 5), '#6a4a2e'); });                                                     // the haft, from his fists up to the head
  L(440, () => { X.translate(44, 0); X.scale(0.6, 0.6); P([[-16, -26], [16, -26], [16, 26], [-16, 26]]); fl('#6a645c', 3.5); for (const [x, y] of [[0, -26], [0, 26], [16, 0], [-16, 0]]) { circ(x, y, 5); fl('#c9c2b6', 1.5); } });   // the hammer head, held high
}
// Kratos from above: on his knees (left knee in the mud, the shin behind him; right knee up), arms flung out, head thrown back so his
// face looks straight up at us, roaring
function a2o_tdKratos(t, at) {
  const c = ST_KR.c, ar = a2o_act(t), m = ar.line ? mouthOf('KRATOS', twos(t)) : 0.5, L = (h, fn) => at(0, 0, h, fn);
  L(0, () => { ell(-6, 34, 96, 46); fl('#2a201c', 0);                                                                    // the dent his knees made in the mud
    ell(-62, -70, 14, 11); fl(c.boot, 2.5);                                                                               // left boot sticking out behind him
    shape(ptsCap([-20, 30], [-30, 70], 26, 24), c.skin); circ(-30, 72, 16); fl(c.skin, 3);                               // left thigh forward, the knee down in the mud
    ell(40, 96, 17, 11); fl(c.boot, 2.5); });                                                                             // right foot planted forward                                                                              // right foot planted forward
  L(45, () => { shape(ptsCap([20, 30], [34, 74], 28, 26), c.skin); circ(34, 76, 17); fl(c.skin, 3); });                  // the raised right knee
  L(55, () => { const q = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.1 + 0.8 * i / 10); q.push([Math.cos(a) * 54, 6 + Math.sin(a) * 48]); } q.push([-44, -10], [44, -10]); P(q); fl(c.kilt, 3); });   // kilt over the hips
  L(95, () => { ell(0, 0, 62, 26); fl(c.skin, 3.4); X.save(); ell(0, 0, 62, 26); X.clip(); P([[22, -30], [40, -30], [-8, 30], [-26, 30]]); fl(c.red, 0); X.restore();   // shoulders + tattoo
    for (const k of [-1, 1]) { shape(ptsCap([k * 54, 4], [k * 96, 22], 24, 22), c.skin); shape(ptsCap([k * 96, 22], [k * 128, 40], 28, 26), c.bracer); circ(k * 134, 44, 14); fl(c.skin, 3); } });   // arms flung out, fists
  L(125, () => { const r = 44; circ(0, -14, r); fl(c.skin, 3.4); X.save(); circ(0, -14, r); X.clip(); P([[10, -70], [23, -70], [21, 40], [8, 40]]); fl(c.red, 0); X.restore();   // the face, tipped back toward us
    X.translate(0, -14);
    for (const k of [-1, 1]) { P([[k * 15 - 8, -8], [k * 15 + 8, -8], [k * 15 + 6, -2], [k * 15 - 6, -2]]); fl('#24140f', 0); P([[k * 26, -24], [k * 24, -18], [k * 6, -14], [k * 7, -18]]); fl('#24140f', 0); }
    const mh = 4 + 13 * clamp(m); P([[-10, 12], [10, 12], [6, 12 + mh], [-6, 12 + mh]]); fl('#5a1a16', 2.2, 0.5); P([[-8, 13], [8, 13], [7, 16], [-7, 16]]); fl('#ffffff', 0);
    P([[-6, 16 + mh], [6, 16 + mh], [0, 27 + mh]]); fl('#3a2a22', 0);
    P([[-20, -28], [-15, -30], [-17, -14]]); fl('#8e1414', 0); });                                                              // the gash (as KR_BLOOD: on the bare side)
}

// ---------- 9. the views ----------
// LowAngle Wide: the king's hammer hangs at the top of its swing over the kneeling Kratos, storm behind; pairs clash around them,
// lightning. Beat kr_eyes ("victory was worth"): snap in to his eyes, fire in them, the vein pops on "any price". Beat kr_fist
// ("even his soul"): whip down his arm to the hand in the mud; it closes round a fistful of mud on "soul". Beat shout ("He looked
// up"): pull back to a low medium; the world freezes, rain hangs in the air, he roars up into the storm.
VIEW('hammer_up', (t, V) => {
  const T = a2o_T(), be = V.beat('kr_eyes'), bf = V.beat('kr_fist'), bs = V.beat('shout'), hx = A2O.x, hy = A2O.y + (-262 + A2O.D) * A2O.s;
  const hand = a2o_handW(T.close - 0.01), [f0, f1] = shake(t - T.flash1, 4);
  if (t < be) { const [sx, sy] = handheld(t, 2, 3); camPath(t, [[V.t, 1.46, 872 / 1920, 702 / 1080], [be, 1.53, 860 / 1920, 708 / 1080]], sx + f0, sy + f1); }
  else if (t < bf) { const [sx, sy] = handheld(t, 1.5 * ease((t - be) / 0.3), 5), [v0, v1] = shake(t - T.vein, 7), u = ease((t - be) / 0.22);
    cam(lerp(1.53, 19, u) + 2.2 * ease((t - be - 0.22) / (bf - be)), lerp(860, hx + 1, u) / 1920, lerp(708, hy + 2.5, u) / 1080, sx + v0, sy + v1); }
  else if (t < bs) { const u = ease((t - bf) / 0.24), [sx, sy] = handheld(t, 1.5, 7), [c0, c1] = shake(t - T.close - 0.2, 5);
    cam(lerp(21.2, 15.5, u) + 1.0 * ease((t - bf - 0.24) / (bs - bf)), lerp(hx + 1, hand[0] + 3, u) / 1920, lerp(hy + 2.5, hand[1] - 3, u) / 1080, sx + c0, sy + c1); }
  else { const u = ease((t - bs) / 0.24), [k0, k1] = shake(t - T.tF, 9);
    cam(lerp(16.5, 2.0, u) + 0.1 * ease((t - bs - 0.24) / 0.5), lerp(hand[0] + 3, 830, u) / 1920, lerp(hand[1] - 3, 742, u) / 1080, k0, k1); }
  a2o_world(t);
});
// Wide: the storm above the frozen battlefield, a faint red seam in the clouds; a slow tilt up toward it while the narrator names
// Ares. Reframe on "Ares!": a push down to a low medium-wide of Kratos roaring his line, the sky above him; the seam pulses on
// "Ares!", "Destroy" and "enemies" and a red flicker runs through the clouds.
VIEW('red_sky', (t, V) => {
  const T = a2o_T(), rf = T.reframe;
  const faint = [T.called, wordAt('Ares', 1, T.t0), wordAt('war', 1, T.t0), T.olympus].reduce((a, w) => a + Math.max(0, 1 - Math.abs(t - w - 0.15) / 0.35), 0);   // the seam flickers as he calls
  const pulse = [T.ares, T.destroy, T.enemies].reduce((a, w) => a + Math.max(0, 1 - Math.abs(t - w - 0.12) / 0.3), 0) + 0.3 * faint;
  const seam = clamp(0.22 + 0.25 * ease((t - V.t) / 3) + (t > rf ? 0.2 : 0) + 0.45 * pulse), glow = 0.1 * ease((t - rf) / 1.5) + 0.15 * pulse;
  if (t < rf) camPath(t, [[V.t, 1.06, 930 / 1920, 500 / 1080], [rf, 1.2, 900 / 1920, 556 / 1080]], ...handheld(t, 1.2, 11));   // a slow push, the ground line held at the bottom
  else { const u = ease((t - rf) / 0.26), [sx, sy] = handheld(t, 1.6, 13), [p0, p1] = shake(t - T.ares, 6);
    cam(lerp(1.2, 1.6, u) + 0.07 * ease((t - rf - 0.26) / (V.t1 - rf)), lerp(900, 810, u) / 1920, lerp(556, 682, u) / 1080, sx + p0, sy + p1); }
  a2o_world(t, { seam, glow });
});
// TopDown Wide: the camera rises over tiny Kratos in a ring of frozen fighters, his shout rising as rings through the hanging rain on
// "and my life is yours". Beat "And Ares heard it": whip-tilt up to the storm clouds, a red glow growing behind them.
// His speech bubble (owner, 25 Nov) lives in this view only: here his face looks straight up at us, alone in the ring. In red_sky the
// bubble's up-right box would sit on the king's face, so it waits for this cut ("and my life", the cut word) and has shrunk away
// by the whip up to the clouds (the storm layer covers him from the first frame of the whip). Two lines, set out to the right
// (a3_sky's a3sky_bubble) so the box clears the frozen fighter pair north-east of him and the king's hammer.
VIEW('shout_top', (t, V) => {
  const T = a2o_T(), cl = V.beat('clouds'), wh = 0.24;
  const bubble = (dy = 0) => { const [hx, hy, r] = a2o_tdHead(t); a3sky_bubble(t, T.andMy, cl - 0.26, hx + r * 0.87, hy - r * 0.5 + dy, ['Ares! My life', 'for victory!'], 340, 70); };
  if (t < cl) { a2o_td(t, V); bubble(0); return; }
  const u = ease((t - cl) / wh);
  if (u < 1) a2o_td(t, V, H * u * 1.02);                                                     // the top view drops away as the camera tilts up ...
  a2o_clouds(t, V, -H * (1 - u) * 1.02);                                                     // ... and the storm comes down into frame
  if (u < 1) { X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); for (let i = 0; i < 22; i++) { const x = rnd(i * 3.7) * 1920; line(x, 0, x, 1080, 3 + rnd(i) * 5, '#c8d0ff', 0.25 * Math.sin(Math.PI * u)); } X.restore(); }   // speed streaks
});
// Kratos's head in the top view, screen px: [x, y, radius] (a2o_tdKratos draws it at height 125, local centre (0, -14), r 44)
function a2o_tdHead(t) {
  const cm = a2o_tdCam(t), f = 1300 / (cm.Hc - 125), dx = -cm.cx, dy = -cm.cy, c = Math.cos(cm.rot), s = Math.sin(cm.rot);
  return [960 + (dx * c - dy * s) * f + 14 * s * f, 540 + (dx * s + dy * c) * f - 14 * c * f, 44 * f];
}
function a2o_clouds(t, V, dy = 0) {
  const T = a2o_T(), cl = V.beat('clouds'), ek = ease((t - cl - 0.15) / (V.t1 - cl - 0.25)), [h0, h1] = shake(t - T.heard, 6);
  camPath(t, [[cl, 1.25, 0.5, 0.5], [V.t1, 1.5, 0.5, 0.3]], h0, h1 + dy);
  // field_night's red light (ember) fades in over the night: drawn once each way, the red copy laid over at the growing strength
  const tw = a2o_frz(t), opts = { crown: true, torches: 1, rain: 0 };
  if (ek > 0.001) { PLACES.field_night(tw, { ...opts, ember: true }); const off = a2o_off(); const ox = off.getContext('2d'); ox.setTransform(1, 0, 0, 1, 0, 0); ox.clearRect(0, 0, W, H); ox.drawImage(C, 0, 0); }
  PLACES.field_night(tw, opts);
  if (ek > 0.001) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = Math.min(1, ek); X.drawImage(a2o_off(), 0, 0); X.restore(); }
  a2o_storm(t, { seam: 0.45 + 0.4 * ek, glow: 0.25 + 0.75 * ek });
  a2o_bolt(1480, 21, 1 - ek);                                                                   // the frozen bolt fades as the red comes
  X.save(); layer(1, () => a2o_rain(t, 170, 0.35)); X.restore();
}
let a2o_offC = null;
function a2o_off() { if (!a2o_offC) { a2o_offC = document.createElement('canvas'); a2o_offC.width = W; a2o_offC.height = H; } return a2o_offC; }

// ---------- 10. sound ----------
SHOT('a2_oath', {
  plan(S) {
    const T = a2o_T();
    sfx(T.t0 + 0.05, 'creak-ship-hull', 0.25);                           // the hammer haft strains at the top of the swing
    sfx(T.flash1, 'thunder-rumble', 0.45);
    sfx(T.t0 + 0.1, 'breathing-strong', 0.4);                            // Kratos panting on his knees
    sfx(T.eyes, 'whoosh-air', 0.3);                                      // snap in to his eyes
    sfx(T.vein, 'pop-hard', 0.3);                                        // the vein pops
    sfx(T.flash2, 'thunder-distant', 0.35);
    sfx(T.fist, 'quick-swoosh-accent', 0.25);                            // whip down to his hand
    sfx(T.close, 'shovel-stab', 0.35);                                   // fingers dig into the mud
    sfx(T.close + 0.18, 'splash-small', 0.3);                            // mud squeezes out of the fist
    sfx(T.shout - 0.02, 'whoosh-air', 0.3);                              // pull back
    sfx(T.tF, 'impact-whoosh-deep', 0.55);                               // the world freezes
    sfx(T.tF + 0.02, 'suspense-bass', 0.45);
    sfx(T.tF + 0.05, 'gasp-male', 0.35);                                 // his roar at the storm
    sfx(T.red + 0.3, 'thunder-distant', 0.3);                            // the faint seam rumbles
    sfx(T.reframe, 'whoosh-air', 0.3);                                   // push down to him
    sfx(T.ares + 0.1, 'suspense-bass', 0.35);                            // the seam answers "Ares!"
    sfx(T.destroy + 0.1, 'thunder-rumble', 0.4);
    sfx(T.enemies + 0.1, 'boom-epic-afar', 0.3);
    T.rings.forEach((r, i) => sfx(r, 'impact-whoosh-deep', 0.22 + 0.06 * i));   // each shout ring rising
    sfx(T.clouds, 'whoosh-fast', 0.4);                                   // whip-tilt up to the clouds
    sfx(T.heard, 'thunder-rumble', 0.5);                                 // the red glow swells behind the clouds
    sfx(T.heard + 0.15, 'boom-epic-afar', 0.4);
  },
  amb: [{ name: 'rain-light-loop', gain: 0.3, t1: a2o_T().tF + 0.2 }, { name: 'fire-crackle', gain: 0.15, t1: a2o_T().tF + 0.1 }, { name: 'tavern-crowd', gain: 0.16, t1: a2o_T().tF },
    { name: 'wind-blowing', gain: 0.12 }, { name: 'suspense-ambience', gain: 0.2, t0: a2o_T().tF }],
});
