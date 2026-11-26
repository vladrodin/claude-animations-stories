// a3_blades (123.11-139.24): THE BLADES OF CHAOS. {serious}: no gag accents anywhere in this scene.
// Ares's burning hand drops two curved blades on long chains; they spin down out of the fire and stab into the mud on either
// side of the kneeling Kratos; they glow like coals (the underworld's fire in the metal); he grips them, rises and pulls them out
// ("a gift"), the chains snap taut up to the giant's fist ("a leash"), then coil round his forearms and sear in with smoke; he
// screams at the sky.
// Continuity with a3_sky (its "Ended" row): Kratos kneels at (760, 1000), s 0.6, facing right, drawn by a3sky_KRATOS (one knee
// up); Ares crouches with his feet at (1240, 945), s 3.0, facing left, drawn by a3sky_ARES, his burning fist just over Kratos.
// Kratos stands up as he pulls the blades out (plain KRATOS from there). The king stands on a pile of shields in the smoke, far right.

// ---------- layout ----------
const A3B = { kx: 760, ky: 1000, ks: 0.6, kD: 54, ax: 1240, ay: 945, as: 3.0, kingX: 1600, kingY: 1006,
  bx: [-58, 62], gy: 46 };             // the blades stab in at kx + bx[k] (world px); their grips stand gy px over the mud
POSES.a3b_gripL = [0.452, 0.63, 'fist'];     // kneeling: the screen-left fist down on the left hilt (pose() mirrors x)
POSES.a3b_gripR = [0.526, 0.63, 'fist'];     // ... the screen-right fist on the right hilt, beside the raised knee
POSES.a3b_reinsR = [0.62, -0.5, 'fist'];     // the chains yank his arms up toward Ares (upper right): screen-right arm
POSES.a3b_reinsL = [-0.3, -0.72, 'fist'];    // ... screen-left arm, pulled across to the right as well (mirrored, so x is negative)
POSES.a3b_bar = [0.6, 0.02, 'fist'];         // forearms raised in front of him at shoulder height (the searing)
POSES.a3b_out = [0.84, -0.26, 'fist'];       // arms flung out, blades up, screaming at the sky

let A3B_T = null;
function a3b_T() {
  if (A3B_T) return A3B_T;
  const s = TL.shots.find(x => x.id === 'a3_blades'), v = n => s.views.find(x => x.v === n), b = n => { for (const x of s.views) { const q = x.beats.find(y => y.v === n); if (q) return q.t; } return s.t0; };
  const w = p => wordAt(p, 1, s.t0);
  const T = { t0: s.t0, t1: s.t1, handed: w('handed'), two: w('two blades'), drop: w('long chains'), land: v('blades_mud').t + 0.07, boc: w('the Blades of Chaos'),
    glow: b('blades_glow'), foulest: w('foulest'), under: w('underworld'), gift: v('blades_lift').t, leash: b('leash'),
    chains: w('Their chains seared'), seared: w('seared'), perm: w('a permanent'), scream: b('scream') };
  T.grip = T.boc + 0.3;                 // the fists reach the hilts (0.4 s blend) on "Chaos"
  T.pull = T.gift + 0.06;               // he rises, pulling them out of the mud, on "They looked"
  T.risen = T.pull + 0.42;
  T.swing = T.pull + 0.3; T.swung = T.swing + 0.36;   // then swings them up, points up
  T.coil = T.chains + 0.06; T.coiled = T.seared;      // the chains wrap from wrist to elbow, then sear on "seared"
  return (A3B_T = T);
}

// ---------- camera: keys in WORLD px [t, z, x, y] ----------
function a3b_cam(t, keys, hand = 0, sh = [0, 0]) {
  const [z, x, y] = camKeys(t, keys), [hx, hy] = hand ? handheld(t, hand, 7) : [0, 0];
  cam(z, x / W, y / H, hx + sh[0], hy + sh[1]);
}

// ---------- props ----------
// a chain of links from a to b along a sagging curve (world px); k = link length; hot 0..1 = red-hot
function a3b_chain(a, b, sag, k, hot = 0, t = 0) {
  const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag], q = u => [(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]];
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.abs(sag) * 0.6, n = Math.max(2, Math.ceil(L / k));
  const dark = '#241e1c', iron = hot > 0 ? lerpCol('#8d8a86', '#ff9a40', hot) : '#8d8a86';
  X.save(); X.lineCap = 'round';
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, p = q(u), p2 = q(Math.min(1, u + 0.01)), p1 = q(Math.max(0, u - 0.01)), ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
    X.save(); X.translate(p[0], p[1]); X.rotate(ang);
    if (i % 2) { X.beginPath(); X.moveTo(-k * 0.55, 0); X.lineTo(k * 0.55, 0); X.lineWidth = k * 0.42; X.strokeStyle = dark; X.stroke(); X.lineWidth = k * 0.18; X.strokeStyle = iron; X.stroke(); }
    else { X.beginPath(); X.ellipse(0, 0, k * 0.6, k * 0.34, 0, 0, Math.PI * 2); X.lineWidth = k * 0.26; X.strokeStyle = dark; X.stroke(); X.lineWidth = k * 0.11; X.strokeStyle = iron; X.stroke(); }
    X.restore(); }
  X.restore();
}
function lerpCol(a, b, u) { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), f = s => Math.round(lerp((A >> s) & 255, (B >> s) & 255, clamp(u)));
  return `rgb(${f(16)},${f(8)},${f(0)})`; }
// one Blade of Chaos at world (x, y) = its grip, angle ang, scale s; glow 0..1. Returns the pommel (where the chain is fixed).
// Same silhouette and size as cast.js blade() (so a3_king's rig blades match), drawn to read at every size: a dark outline,
// a red-orange body that glows like a coal, a hot yellow cutting edge. glow 0 = cold steel (the fall), 1 = coals.
function a3b_blade(x, y, ang, s, glow = 0, t = 0, ghost = 0) {
  const len = 92; X.save(); X.translate(x, y); X.scale(s, s);
  if (glow > 0) glowAt(Math.sin(ang) * len * 0.5, -Math.cos(ang) * len * 0.5, len * 0.95, 0.42 * glow, '255,110,40');
  X.rotate(ang);
  shape([[-8, -6], [8, -6], [8, 22], [-8, 22]], '#4a2a1a', { sharp: true });
  for (const yy of [2, 10]) stroke([[-8, yy], [8, yy + 3]], { lw: 2.2, col: '#2a160e', detail: true });
  shape([[-12, -6], [12, -6], [10, -14], [-10, -14]], '#8a7a6a', { sharp: true });
  const bp = [[-9, -14], [10, -14], [16, -len * 0.55], [6, -len], [-4, -len * 0.98], [2, -len * 0.62], [-14, -len * 0.42]];
  shape(bp, lerpCol('#bcb4a8', '#d4481e', glow), { sharp: false });
  stroke([[10, -16], [15, -len * 0.55], [6, -len * 0.97]], { lw: 3.2, col: lerpCol('#efe9de', '#ffd27a', glow), detail: true, smooth: true });
  X.rotate(-ang); if (ghost > 0) a3b_hellfire(ang, ghost, t);
  X.restore();
  return [x - Math.sin(ang) * 22 * s, y + Math.cos(ang) * 22 * s];
}
// the underworld's fire seen inside the metal: flames licking up the blade and pale wisps rising off it (the "ghostly glimpse")
function a3b_hellfire(ang, a, t) {
  const len = 92; X.save(); X.rotate(ang);
  X.beginPath(); [[-9, -14], [10, -14], [16, -len * 0.55], [6, -len], [-4, -len * 0.98], [2, -len * 0.62], [-14, -len * 0.42]].forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath();
  X.save(); X.clip(); X.globalAlpha = a * 0.85;
  for (let i = 0; i < 5; i++) { const ph = (t * 0.9 + i / 5) % 1; X.save(); X.translate(-6 + (i % 3) * 7, -14 - ph * len * 0.95); X.scale(0.34, 0.34 * (1 - ph * 0.4)); flameRaw(0, 0, 30, t, i * 3 + 1); X.restore(); }
  X.restore();
  // pale wisps leaving the metal and curling up (they shrink as they rise)
  for (let i = 0; i < 4; i++) { const ph = (t * 0.55 + i * 0.27) % 1, y = -len * 0.3 - ph * 70, x = 8 + Math.sin(t * 2.3 + i * 2) * 10 + ph * 14, r = 7 * (1 - ph) + 1;
    X.save(); X.globalAlpha = a * 0.55 * Math.sin(Math.PI * ph); X.beginPath(); X.moveTo(x - r, y + r * 2.4); X.quadraticCurveTo(x - r * 1.4, y - r * 0.5, x, y - r * 1.6); X.quadraticCurveTo(x + r * 1.4, y - r * 0.5, x + r, y + r * 2.4); X.closePath();
      X.fillStyle = '#ffe2c4'; X.fill(); X.restore(); }
  X.restore();
}
// mud clods thrown up by a stab at (x, y) from time t0 (ballistic, shrinking)
function a3b_splat(t, t0, x, y, s, seed) {
  const d = t - t0; if (d <= 0 || d > 0.7) return;
  for (let i = 0; i < 9; i++) { const vx = (rnd(seed + i) - 0.5) * 420, vy = 260 + rnd(seed + i * 3) * 320, px = x + vx * d * s, py = y - (vy * d - 900 * d * d) * s, r = (5 + rnd(i + seed) * 5) * s * (1 - d / 0.7);
    if (py > y + 4 * s) continue; circ(px, py, r); X.fillStyle = '#2a1c18'; X.fill(); }
}
function a3b_smoke(t, t0, x, y, s, n = 5, a = 0.5, seed = 0) {   // smoke puffs rising off the seared skin (grow, drift, shrink away)
  if (t < t0) return;
  for (let i = 0; i < n; i++) { const ph = ((t - t0) * 0.7 + i / n) % 1, life = clamp((t - t0) * 2.4 - i * 0.15); if (life <= 0) continue;
    const px = x + (Math.sin(t * 1.4 + i * 2 + seed) * 10 + ph * 18) * s, py = y - ph * 120 * s, r = (10 + ph * 22) * s * (ph > 0.75 ? 1 - (ph - 0.75) * 3 : 1);
    X.save(); X.globalAlpha = a * life * (1 - ph * 0.6); circ(px, py, r); X.fillStyle = '#9a8e86'; X.fill(); X.restore(); }
}

// ---------- the brow (rig brow 'none' + a heavy brow drawn here; see CONTINUITY: 'angry' + slit eyes reads as a laugh) ----------
// mode 'anger': heavy, low, dropping toward the nose; 'pain': inner ends pulled up (dread, hurt)
function a3b_brow(J, S, mode) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, lw = ST.lw * (ST.faceW || 1) * (ST.browW || 1.2) * 1.35;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02;
      if (mode === 'pain') stroke([[x + k * r * 0.23, y - r * 0.15], [x - k * r * 0.12, y - r * 0.35]], { lw, col: ST.faceInk || ST.ink, detail: true });
      else stroke([[x + k * r * 0.21, y - r * 0.27], [x - k * r * 0.12, y - r * 0.17]], { lw, col: ST.faceInk || ST.ink, detail: true }); } });
}
// gritted teeth (pain) or a wide-open scream, drawn over the rig's mouth
function a3b_mouth(J, S, kind, k = 1) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, my = r * 0.5, ink = ST.faceInk || ST.ink;
    if (kind === 'grit') {          // clenched teeth, corners pulled down
      shape([[fx - r * 0.25, my - r * 0.04], [fx + r * 0.25, my - r * 0.04], [fx + r * 0.27, my + r * 0.13], [fx - r * 0.27, my + r * 0.13]], '#f4eee4', { lw: ST.lw * 0.9, col: ink, detail: true });
      stroke([[fx - r * 0.25, my + r * 0.045], [fx + r * 0.25, my + r * 0.045]], { lw: ST.lw * 0.6, col: ink, detail: true });
      for (const dx of [-0.13, -0.045, 0.045, 0.13]) stroke([[fx + dx * r, my - r * 0.03], [fx + dx * r, my + r * 0.12]], { lw: ST.lw * 0.45, col: ink, detail: true }); }
    else if (kind === 'scream') {   // a roar: wider at the bottom than the top (a laugh is the other way round), both rows of teeth bared
      const o = k, h = r * (0.14 + 0.3 * o), top = my - r * 0.1;
      shape([[fx - r * 0.2, top], [fx + r * 0.2, top], [fx + r * 0.29, top + h], [fx - r * 0.29, top + h]], '#3a0e0c', { lw: ST.lw * 0.9, col: ink, detail: true });
      shape([[fx - r * 0.19, top + r * 0.01], [fx + r * 0.19, top + r * 0.01], [fx + r * 0.2, top + r * 0.075], [fx - r * 0.2, top + r * 0.075]], '#f4eee4', { sharp: true, noLine: true, detail: true });
      shape([[fx - r * 0.27, top + h - r * 0.07], [fx + r * 0.27, top + h - r * 0.07], [fx + r * 0.28, top + h - r * 0.01], [fx - r * 0.28, top + h - r * 0.01]], '#f4eee4', { sharp: true, noLine: true, detail: true });
      shape([[fx - r * 0.15, top + h + r * 0.04], [fx + r * 0.15, top + h + r * 0.04], [fx, top + h + r * 0.28]], ST.c.beard || ink, { sharp: true, noLine: true, detail: true }); } });
}
// a3_sky's open almond eyes (a3sky_fierce) without its brow, so the brow can show pain; up = pupils rolled up to the sky
function a3b_eyes(J, S, up = 0, lid = true) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, ink = ST.faceInk || ST.ink, lw = ST.lw * (ST.faceW || 1);
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02, eye = ptsEll(x, y, r * 0.15, r * (lid ? 0.095 : 0.125), 22);
      shape(eye, '#fbf6ec', { lw: lw * 0.8, col: ink, detail: true });
      X.save(); pSmooth(eye, true); X.clip(); shape(ptsEll(x + r * 0.03, y - r * (0.01 + 0.05 * up), r * (lid ? 0.062 : 0.05), r * (lid ? 0.07 : 0.056), 14), ink, { noLine: true, detail: true }); X.restore();
      if (lid) stroke([[x + k * r * 0.17, y - r * 0.05], [x, y - r * 0.1], [x - k * r * 0.16, y - r * 0.08]], { lw: lw * 1.3, col: ink, detail: true, smooth: true }); } });
}

function a3b_glowAt(t) {   // the blades' glow: none in the fall, coals from "They were forged", flaring on "underworld"
  const T = a3b_T(); if (t < T.glow) return 0;
  const up = ease((t - T.glow) / 0.45), flare = t > T.under ? 0.15 * Math.max(0, 1 - (t - T.under) / 0.8) : 0;
  return clamp(up * (0.82 + 0.08 * Math.sin(t * 9) + flare));
}
// the chains coil round both forearms (wrist to elbow), red-hot, then sear in; local px inside the figure
function a3b_coil(J, S, t) {
  const T = a3b_T(), n = 5, u0 = clamp((t - T.coil) / (T.coiled - T.coil)), heat = t < T.seared ? 1 : clamp(1 - (t - T.seared) / 2.2) * 0.85 + 0.15;
  for (const k of [0, 1]) { const el = J.el[k], ha = J.ha[k];
    glowAt(lerp(el[0], ha[0], 0.5), lerp(el[1], ha[1], 0.5), 70, 0.55 * heat, '255,110,40');
    for (let i = 0; i < n; i++) { const ui = 0.82 - i * 0.14, show = clamp(u0 * n - i); if (show <= 0) continue;     // wraps from the wrist up
      const c = between(el, ha, ui), ang = Math.atan2(ha[1] - el[1], ha[0] - el[0]), nx = -Math.sin(ang) * 17 * show, ny = Math.cos(ang) * 17 * show;
      stroke([[c[0] - nx, c[1] - ny], [c[0] + nx + Math.cos(ang) * 6, c[1] + ny + Math.sin(ang) * 6]], { lw: ST.lw * 2.4, col: '#241e1c', detail: true });
      stroke([[c[0] - nx * 0.9, c[1] - ny * 0.9], [c[0] + nx * 0.9 + Math.cos(ang) * 5, c[1] + ny * 0.9 + Math.sin(ang) * 5]], { lw: ST.lw * 1.2, col: lerpCol('#8d8a86', '#ffb050', heat), detail: true }); }
    // burn marks on the skin between the wraps once seared
    if (t >= T.seared) for (let i = 0; i < 4; i++) { const c = between(el, ha, 0.75 - i * 0.14); X.save(); X.globalAlpha = 0.5 * clamp((t - T.seared) / 0.3); ell(c[0], c[1], 8, 4); X.fillStyle = '#7a1c14'; X.fill(); X.restore(); }
  }
}

// ---------- KRATOS: a3_sky's kneel (a3sky_KRATOS), rising on "They looked like a gift", then the plain rig standing ----------
POSES.a3b_hang = [0.14, 0.9, 'fist'];        // a3_sky's end: the screen-left fist hanging at his side (mirrored)
let A3B_U = 1;                                // the rise: 0 = a3_sky's kneel (one knee up), 1 = standing
function a3b_riseSkel(p, S) { const J = a3sky_cskel0(p, S), u = A3B_U; if (u >= 1) return J;
  const kn = [[-16, -12], [74, p.hipY + 2]], ft = [[-64, -4], [62, 0]];
  for (let k = 0; k < 2; k++) { J.kn[k] = [lerp(kn[k][0], J.kn[k][0], u), lerp(kn[k][1], J.kn[k][1], u)]; J.ft[k] = [lerp(ft[k][0], J.ft[k][0], u), lerp(ft[k][1], J.ft[k][1], u)]; }
  return J; }
function a3b_kratos(t) {
  const T = a3b_T(), x0 = A3B.kx, y = A3B.ky, s = A3B.ks;
  // arms: a3_sky's end (fist on his chest), down to the hilts on "Chaos", up with the blades, yanked by the chains, raised, flung out
  const seqR = [[0, 'a3sky_knee']], seqL = [[0, 'a3b_hang']];
  if (t >= T.grip - 0.05) { seqR.push([T.grip, 'a3b_gripR']); seqL.push([T.grip + 0.05, 'a3b_gripL']); }
  if (t >= T.pull) { seqR.push([T.pull, 'hold']); seqL.push([T.pull + 0.04, 'hold']); }
  if (t >= T.leash) { seqR.push([T.leash + 0.04, 'a3b_reinsR']); seqL.push([T.leash + 0.04, 'a3b_reinsL']); }
  if (t >= T.chains) { seqR.push([T.chains + 0.05, 'a3b_bar']); seqL.push([T.chains + 0.05, 'a3b_bar']); }
  if (t >= T.scream) { seqR.push([T.scream, 'a3b_out']); seqL.push([T.scream + 0.03, 'a3b_out']); }
  const blendFor = t >= T.leash && t < T.chains ? 0.18 : t >= T.scream ? 0.28 : 0.4;
  const R = poseAt(t, 1, seqR, blendFor), L = poseAt(t, -1, seqL, blendFor);
  // body: eyes follow the blades down, flinch at the stab, rise on the pull, jerk on the leash, tremble while the chains burn,
  // throw the head back on the scream
  const fl = t - T.land, jerk = t - T.leash;
  let tilt = 0, lift = 0, headTilt = -0.24, look = 0.45, x = x0;
  if (t < T.handed + 0.5) { const u = ease((t - T.handed) / 0.5); headTilt = lerp(-0.04, -0.24, u); look = lerp(0.7, 0.45, u); }   // from the king up to the giant's hand
  else if (t < T.land) { const u = ease((t - T.drop) / (T.land - T.drop)); headTilt = lerp(-0.24, 0.06, u); look = lerp(0.45, 0.2, u); }
  else if (t < T.gift) { headTilt = 0.12; look = 0.3; if (fl < 0.35) tilt = -0.05 * Math.sin(Math.PI * fl / 0.35); }
  else if (t < T.leash) { headTilt = lerp(0.12, 0.04, ease((t - T.pull) / 0.5)); look = 0.35; }
  else if (t < T.chains) { headTilt = -0.08; look = 0.8; tilt = 0.06 * ease(jerk / 0.18); lift = 6 * ease(jerk / 0.18); }
  else if (t < T.scream) { headTilt = t < T.perm ? 0.04 : lerp(0.04, -0.06, ease((t - T.perm) / 0.5)); look = t < T.perm ? 0.15 : 0.3; if (t > T.seared) x += (rnd(twos(t) * 7.3) - 0.5) * 2.6; }
  else { const u = ease((t - T.scream) / 0.3); headTilt = lerp(-0.06, -0.18, u); look = 0; lift = 5 * u; x += (rnd(twos(t) * 5.1) - 0.5) * 1.8; }
  // face: fierce (a3_sky's end) until the blades fall; horror as they fall and stab; grim once he grips them; shock and pain at
  // the leash and the searing; rage building on "a permanent reminder"; the scream
  const mouth = t >= T.scream ? 'scream' : t >= T.leash ? 'grit' : null, rigMouth = mouth ? 'none' : t >= T.drop && t < T.grip ? 'O' : 'flat';
  const wide = t >= T.drop && t < T.grip, hurt = t >= T.leash && t < T.perm;
  const front = (J, S2) => {
    if (wide) a3b_brow(J, S2, 'pain');                                  // wide-eyed horror (rig 'big' eyes)
    else if (hurt) { a3b_eyes(J, S2, 0, false); a3b_brow(J, S2, 'pain'); }        // pain: eyes open, brow pulled up in the middle, teeth clenched
    else if (t >= T.scream) { a3b_eyes(J, S2, 0, false); a3b_brow(J, S2, 'anger'); }   // the roar: eyes wide open, brow crushed down
        else a3sky_fierce(J, S2);
    if (mouth) a3b_mouth(J, S2, mouth, clamp((t - T.scream) / 0.12));
    if (t >= T.chains) a3b_coil(J, S2, t); };
  const o = { t, x, y, s, seed: 11, L, R, look, headTilt, tilt, lift, brow: 'none', eyes: wide ? 'big' : 'open', mouth: rigMouth, bloody: 1, front };
  let K;
  if (t < T.pull) K = a3sky_KRATOS(o);
  else if (t < T.risen) {                       // rising: the hips come up and the legs straighten (a3_sky's kneel -> the rig's stance)
    const u = ease((t - T.pull) / (T.risen - T.pull)), S = baseS(o, 11), st = a3sky_lowered(ST_KR, A3B.kD * (1 - u), 'k');
    A3B_U = u; cskel = a3b_riseSkel;
    try { K = drawFig(o, st, S, { front: (J, S2) => { X.save(); KR_BLOOD(J, S2, 1); X.restore(); front(J, S2); } }); } finally { cskel = a3sky_cskel0; A3B_U = 1; }
  } else K = KRATOS({ ...o, chains: t >= T.chains, blades: t >= T.swung ? 'hold' : null, bladeGlow: 0 });
  K.tilt = tilt;
  return K;
}

// ---------- ARES: a3_sky's crouching giant (a3sky_ARES); his burning fist rises, opens on "handed", closes on the chain ends,
// and yanks them on "a leash" ----------
// arm target that puts his wrist on world point h (a3sky_reachTarget with our own point)
function a3b_reach(h) { const D = 44, tilt = -0.2, s = A3B.as, p = ST_ARES.p, dx = h[0] - A3B.ax, dy = h[1] - A3B.ay, c = Math.cos(-tilt), sn = Math.sin(-tilt);
  const lx = -(dx * c - dy * sn) / s, ly = (dx * sn + dy * c) / s, Lm = p.uarm + p.farm; return [(lx - p.shX) / Lm, (ly - (p.shY + D)) / Lm]; }
function a3b_ares(t) {
  const T = a3b_T(), P1 = [880, 610], P2 = [955, 488];
  const r = ease((t - T.handed) / 0.6), y = ease((t - T.leash) / 0.18);
  const h = t < T.leash ? P1 : [lerp(P1[0], P2[0], y), lerp(P1[1], P2[1], y)];
  const g1 = a3b_reach(h), g0 = POSES.a3m_rRest, bob = 0.02 * Math.sin(t * 2.2) * r;   // from a3_smash's end: the fist down at rest
  const g = [lerp(g0[0], g1[0], r), lerp(g0[1], g1[1], r) - 0.2 * Math.sin(Math.PI * r)];
  const open = t < T.handed + 0.25 ? 0 : t < T.drop ? easeOut((t - T.handed - 0.25) / 0.35) : 1 - ease((t - T.drop - 0.12) / 0.35);
  const grin = t >= T.leash ? easeOut((t - T.leash) / 0.35) : 0;
  const A = { x: A3B.ax, y: A3B.ay, s: A3B.as, lift: 0, D: 44, tilt: lerp(0, -0.2, r) + 0.04 * y, headTilt: lerp(0.06, 0.22, r) - 0.05 * y, R: [g[0], g[1] + bob, 'open'], L: 'rest', look: lerp(0.1, 0.55, r),
    grin, eyes: 'open', brow: 'angry', mouth: 'flat', open, flare: 1 + 0.5 * Math.max(0, 1 - Math.abs(t - T.handed - 0.4) / 0.6) };
  const D = a3sky_ARES(t, A), w = D.hands[1], h0 = D.hands[0];
  glowAt(h0[0], h0[1], 84, 0.5); X.save(); X.translate(h0[0], h0[1] + 16); X.scale(0.84, 0.84); flameRaw(0, 0, 22, t, 3); X.restore();   // his other fist burns too (a3_smash)
  D.palm = [w[0] - 40, w[1] - 34];                // the palm / fist centre, where the blades rest and the chain ends are held
  return D;
}
// THE KING, THE HEAP, THE SMOKE, THE BURNT STRIPS AND THE THREE SPARTANS: exactly as a3_smash ends (its own globals), except
// the king's sweat drops ({serious} here: no gag accents)
function a3b_king(t) {
  const M = a3m_T(), o = { ...M.KG0, t, x: A3M.kingX + 0.8 * Math.sin(t * 40), y: A3M.kingY - A3M.heapH, tilt: 0, L: 'hold', R: 'down', hammer: 0.05, headTilt: 0.04, look: 0,
    eyes: 'open', brow: 'up', mouth: 'wavy', acc: [] };
  const KG = KING(o); a3m_puffs(t, KG.head[0], KG.head[1] - KG.R * 1.4, 0.6, 7); return KG;
}
function a3b_after(t) {          // the ground still burning along the two strips the fire waves left
  const M = a3m_T(); a3m_wave(t, M.wvW + 0.1, A3M.westX, -200, -1, 888, 925, 1.6); a3m_wave(t, M.wv, A3M.eastX, 2250, 1, 935, 1060, 2.6);
}

// ---------- the blades and their chains ----------
// where blade k is at time t (hw = his hands, world px): { p (grip), ang, sc, clip (in the mud), pommel }
function a3b_bladeAt(t, k, hw, A) {
  const T = a3b_T(), s = A3B.ks, sg = k ? 1 : -1, stuck = [A3B.kx + A3B.bx[k], A3B.ky - A3B.gy], angS = sg * (Math.PI - 0.1);
  let p, ang, sc = s, clip = false;
  if (t < T.land) {                                         // resting in the fire of his palm, then spinning down, faster and faster
    const u = clamp((t - T.drop) / (T.land - T.drop)), e = u * u, from = [A.palm[0] + sg * 20, A.palm[1] - 6];
    p = [lerp(from[0], stuck[0], e) + Math.sin(Math.PI * u) * sg * 30, lerp(from[1], stuck[1], e)];
    ang = t < T.drop ? sg * 0.35 + 0.12 * Math.sin(t * 4 + k) : angS + sg * (1 - e) * 11; sc = s * Math.min(pop(t - T.two), 1.15);
  } else if (t < T.pull) { p = stuck; ang = angS; clip = true; }   // stuck in the mud; his fists close over the hilts
  else if (t < T.swung) {                                   // pulled out as he rises, then swung up
    p = hw[k]; ang = t < T.swing ? angS : lerp(angS, sg * 0.25, ease((t - T.swing) / (T.swung - T.swing))); clip = t < T.swing;
  } else { p = [hw[k][0], hw[k][1] - 4 * s]; ang = sg * 0.25; }
  return { p, ang, sc, clip, pommel: [p[0] - Math.sin(ang) * 22 * sc, p[1] + Math.cos(ang) * 22 * sc] };
}
function a3b_drawBlade(b, t, glow, ghost) {
  X.save(); if (b.clip) { X.beginPath(); X.rect(b.p[0] - 400, b.p[1] - 800, 800, A3B.ky + 5 - (b.p[1] - 800)); X.clip(); }
  a3b_blade(b.p[0], b.p[1], b.ang, b.sc, glow, t, ghost); X.restore();
}
// the chains from the pommels (or, once seared, from the forearm wraps) up to the giant's burning fist
function a3b_chains(t, from, A) {
  const T = a3b_T(), to = A.palm;
  const taut = t >= T.leash ? ease((t - T.leash) / 0.15) : 0, sag = lerp(t < T.land ? 30 : 150, 6, taut);
  for (const k of [0, 1]) a3b_chain(from[k], [to[0] + (k ? 8 : -8), to[1] + 4], sag * (k ? 1 : 1.25), 7.5, t >= T.chains ? clamp(1 - (t - T.seared) / 2.2) * 0.7 : 0, t);
}
function a3b_ghost(t) { const T = a3b_T(); return t >= T.glow ? ease((t - T.glow) / 0.5) * (0.7 + 0.3 * Math.max(0, 1 - Math.abs(t - T.under - 0.2) / 0.6)) : 0; }
// the scene's whole world, drawn the same way in every view
function a3b_world(t) {
  const T = a3b_T(), glow = a3b_glowAt(t), ghost = a3b_ghost(t);
  a3m_warmUp(); PLACES.field_sky(t, { tear: 1 });
  const A = a3b_ares(t);
  a3m_heap(t); a3b_after(t); a3b_king(t); a3m_smoke(t); a3m_haze(t);
  // the mud where the blades go in, and the clods they throw
  if (t >= T.land) for (const k of [0, 1]) { const x = A3B.kx + A3B.bx[k];
    if (t < T.pull + 0.3) { X.save(); ell(x, A3B.ky + 4, 17, 5); X.fillStyle = '#2a1c18'; X.fill(); X.restore(); }
    a3b_splat(t, T.land + k * 0.05, x, A3B.ky + 4, 1.2, k * 17); }
  // stuck in the mud: drawn before him, so his fists close over the hilts; the slack chains run behind him
  if (t >= T.land && t < T.pull) { const bs = [0, 1].map(k => a3b_bladeAt(t, k, null, A)); a3b_chains(t, bs.map(b => b.pommel), A); bs.forEach(b => a3b_drawBlade(b, t, glow, ghost)); }
  if (t >= T.pull) {                // the chains run BEHIND him (never across his face): an invisible pass finds his hands first
    X.save(); X.globalAlpha = 0; const K0 = a3b_kratos(t); X.restore();
    const b0 = [0, 1].map(k => a3b_bladeAt(t, k, K0.hands, A));
    a3b_chains(t, t >= T.chains ? K0.hands.map((h, k) => [h[0] + (k ? -16 : 16), h[1] + 2]) : b0.map(b => b.pommel), A); }
  const K = a3b_kratos(t);
  a3m_soldiers(t);
  const bs = [0, 1].map(k => a3b_bladeAt(t, k, K.hands, A));
  if (t >= T.two && t < T.land) { if (t >= T.handed) a3b_chains(t, bs.map(b => b.pommel), A); bs.forEach(b => a3b_drawBlade(b, t, 0.3, 0)); }   // in his palm, then falling
  if (t >= T.pull) {
    bs.forEach(b => { if (t >= T.swung) b.ang += K.tilt; a3b_drawBlade(b, t, glow, 0); });          // pulled, swung, held (over the rig's blades)
    if (glow > 0) glowAt(K.head[0], K.head[1] + 30 * A3B.ks, 150 * A3B.ks, 0.25 * glow, '255,140,60');   // firelight on his face
  }
  if (t >= T.seared - 0.05) for (const k of [0, 1]) { const h = K.hands[k]; a3b_smoke(t, T.seared - 0.05, h[0] + (k ? -22 : 22), h[1] - 6, 0.55, 6, 0.42, k * 5); }
  return { K, A };
}

// ---------- VIEWS ----------
// 1. Wide (a3_sky's last framing): the giant's burning fist rises and opens on "handed"; two blades kindle in the fire of his palm
//    on "two blades", then spin down on their chains on "long chains"; Kratos's eyes go wide and follow them down
VIEW('blades_fall', (t, V) => {
  const T = a3b_T();
  a3b_cam(t, [[V.t, 1.04, 950, 470], [T.drop, 1.1, 920, 540], [V.t1, 1.32, 830, 720]], 1.6);
  a3b_world(t);
});
// 2. Insert, low at the mud: the blades stab in on either side of him (shake, clods); his fists close on the hilts on "Chaos";
//    tag BLADES OF CHAOS; beat "They were forged": push in on the glowing blade, the underworld's fire inside the metal; pan to the other
VIEW('blades_mud', (t, V) => {
  const T = a3b_T(), gR = [A3B.kx + A3B.bx[1], A3B.ky - 22], gL = [A3B.kx + A3B.bx[0], A3B.ky - 22];
  const sh = shake(t - T.land, 14), sh2 = shake(t - T.land - 0.05, 8);
  a3b_cam(t, [[V.t, 4.45, A3B.kx - 30, 936], [T.land + 0.6, 4.35, A3B.kx - 30, 934], [T.glow, 4.25, A3B.kx - 28, 932], [T.glow + 0.38, 8.4, gR[0] - 8, 968], [T.foulest + 0.45, 8.6, gR[0] - 6, 966],
    [T.foulest + 1.0, 8.6, gL[0] + 6, 966], [V.t1, 8.85, gL[0] + 6, 964]], t > T.glow ? 2 : 0, [sh[0] + sh2[0], sh[1] + sh2[1]]);
  a3b_world(t);
  const [bx, by] = w2s(gL[0] - 8, A3B.ky - 2), R = 7 * A3B.ks * CAM.z;          // the tag at the left blade, its line stops at the blade
  tagCue(t, T.boc + 0.08, T.glow + 0.32, bx, by, R, 'BLADES OF CHAOS');
});
// 3. Medium: on "They looked like a gift" he rises, pulling the blades out of the mud, and swings them up, firelight on his face;
//    beat "a leash": pull out wide, the chains snap taut from his hands up to the giant's burning fist and yank his arms up
VIEW('blades_lift', (t, V) => {
  const T = a3b_T(), sh = shake(t - T.leash, 9);
  a3b_cam(t, [[V.t, 2.3, A3B.kx + 20, 905], [T.leash, 2.4, A3B.kx + 24, 895], [T.leash + 0.3, 1.04, 950, 560], [V.t1, 1.07, 945, 568]], t >= T.leash ? 2.2 : 1.2, sh);
  a3b_world(t);
});
// 4. Insert on the forearms: the chains coil from wrist to elbow, red-hot, and sear in on "seared" (smoke, he trembles, grits his
//    teeth); tilt up to his face on "a permanent reminder"; beat "who owned him now": crash in on him screaming at the sky
VIEW('chains', (t, V) => {
  const T = a3b_T(), sh = shake(t - T.scream, 12), sh2 = shake(t - T.seared, 5);
  a3b_cam(t, [[V.t, 4.6, A3B.kx + 4, 884], [T.seared, 4.75, A3B.kx + 2, 882], [T.perm, 4.5, A3B.kx + 2, 872], [T.perm + 0.9, 4.2, A3B.kx, 862], [T.scream, 4.25, A3B.kx, 860],
    [T.scream + 0.22, 5.6, A3B.kx, 846], [T.scream + 0.75, 5.45, A3B.kx, 850], [V.t1, 5.4, A3B.kx, 850]], t > T.scream ? 3 : 2.2, [sh[0] + sh2[0], sh[1] + sh2[1]]);
  a3b_world(t);
});

SHOT('a3_blades', {
  plan(S) {
    const T = a3b_T();
    sfx(T.handed + 0.3, 'fire-flame-burning', 0.4);            // the fire flares in Ares's opening hand
    sfx(T.two, 'fire-crackle', 0.3);                            // the blades kindle in his palm
    sfx(T.drop + 0.05, 'whoosh-air', 0.45);                     // they spin down
    sfx(T.drop + 0.6, 'dagger-woosh', 0.4);                     // ... spinning past, faster
    sfx(T.land, 'shovel-stab', 0.75);                           // left blade into the mud
    sfx(T.land + 0.05, 'shovel-stab', 0.6);                     // right blade
    sfx(T.land + 0.02, 'impact-blow', 0.3);                     // the camera shake
    sfx(T.grip + 0.38, 'metal-tap-pin', 0.3);                   // his fists close on the hilts
    sfx(T.glow + 0.02, 'fire-crackle', 0.45);                   // the blades kindle like coals
    sfx(T.under + 0.05, 'impact-whoosh-deep', 0.3);             // the underworld's fire flares in the metal
    sfx(T.pull + 0.02, 'body-fall-sand', 0.4);                  // pulled out of the mud as he rises
    sfx(T.swing + 0.05, 'dagger-woosh', 0.35);                  // swung up
    sfx(T.leash + 0.02, 'gear-metal-lock', 0.55);               // the chains snap taut
    sfx(T.coil, 'keys-moving', 0.45);                           // the chains coil round his forearms
    sfx(T.seared, 'fire-flame-burning', 0.65);                  // the sear
    sfx(T.seared + 0.1, 'kettle-boiling', 0.3);                 // the hiss of the burn
  },
  amb: [{ name: 'fire-crackle', gain: 0.16 }, { name: 'wind-blowing', gain: 0.1 }],
});
