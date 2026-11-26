// a1_wife (40.50-60.55, home_dusk): "All of Sparta feared him, except his wife. She asked him how much would ever be enough. He said:
// when the glory of Sparta was known throughout the world." WIFE: "The glory of Sparta? You did this for yourself." "She was the only
// one who dared. And she was right. Her question stayed with him, even on a battlefield far to the east."
// Layout copies the pilot (a1_fifty): 1. constants + word times, 2. world state as pure functions of t, 3. drawing, 4. views, 5. sound.
// Staging (east = screen right): Kratos walks home from the left, helmet under his arm; his wife waits in the lit doorway and on
// "except his wife" steps out into his path, their daughter on her arm (tag HIS WIFE). Over his shoulder she looks up at him. On
// "He said" he lifts his eyes to the dark east and strides past her, his back to her, and stops east of the house. Her voice reaches
// him in his close-up (his eyes flick back, then return east); in her close-up the girl hides in her shoulder as she says "You did this
// for yourself". Pull back: the two apart, the lit doorway between them. Close on her watching him go quiet; then the wide: he marches
// east at the head of his men, who file out from behind the house, while she stands at the lit door. One storm mass builds all scene.

// ---------- 1. constants and word times ----------
const A1W = { kx: 415, ky: 965, ks: 0.56, kx2: 900, wx: 555, wy: 945, ws: 0.5, dx: 640, dy: 888, vIn: 150, vGo: 160, vOut: 150 };
POSES.a1w_helm = [0.22, 0.8, 'fist'];        // the screen-left arm at his side, cradling the helmet
POSES.a1w_hug = [-0.8, 0.3, 'open'];         // her free arm across, steadying the girl
POSES.a1w_hug2 = [-0.92, 0.18, 'open'];      // ... holding her closer
let a1w_t = null;
function a1w_T() {
  if (a1w_t) return a1w_t;
  const sh = TL.shots.find(s => s.id === 'a1_wife'), vw = n => sh.views.find(v => v.v === n), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, wifeIn: vw('home_door').beats[0].t, asked: w('She asked'), close: vw('wife_close').t, ever: w('ever be enough'),
    heSaid: vw('wife_close').beats[0].t, east: vw('kr_east').t, world: w('the world'), her: w('the glory of Sparta', 2), you: w('You did this'),
    self: w('yourself'), dared: vw('wife_close2').beats[0].t, right: vw('wife_right').t, rightW: w('was right'), question: w('Her question'), even: w('even on'),
    storm: vw('east_storm').t, far: w('far to the east'), eastW: w('the east'), close2: vw('wife_close2').t };
  T.step = T.wifeIn + 0.05;                   // she steps out of the doorway on "except"
  T.halt = T.wifeIn + 0.25;                   // ... and he stops short
  T.tag = T.wifeIn + 0.3; T.tagOut = T.close - 0.3;
  T.away = T.heSaid + 0.08;                   // he lifts his eyes to the east on "He said"
  T.go = T.heSaid + 0.35;                     // ... and strides past her
  T.arrive = T.go + (A1W.kx2 - A1W.kx) / A1W.vGo;
  T.turnW = T.go + (A1W.wx - A1W.kx) / A1W.vGo + 0.08;   // she turns to follow him as he passes
  T.out = T.storm - 0.12;                     // he marches out (east) with his men
  T.flash = [T.away + 0.5, T.world + 0.3, T.self + 0.45, T.question + 0.6, T.eastW + 0.08];
  return (a1w_t = T);
}
const a1w_storm = t => clamp(lerp(0.3, 1, (t - a1w_T().t0) / (a1w_T().t1 - a1w_T().t0)));

// ---------- 2. world state ----------
function a1w_kx(t) {
  const T = a1w_T();
  if (t < T.halt) return A1W.kx - A1W.vIn * (T.halt - t) * (1 - 0.5 * clamp((t - T.halt + 0.25) / 0.25) ** 2);   // eases into the stop
  if (t < T.go) return A1W.kx;
  if (t < T.out) return Math.min(A1W.kx2, A1W.kx + A1W.vGo * (t - T.go));
  return A1W.kx2 + A1W.vOut * (t - T.out);
}
// as he strides past her he swings out in FRONT of her (toward the camera) with a clear depth gap, then back to his line
function a1w_kdip(t) { const T = a1w_T(); if (t < T.go || t >= T.out) return 0; return Math.sin(Math.PI * clamp((a1w_kx(t) - A1W.kx) / (A1W.kx2 - A1W.kx - 60))) ; }
function a1w_kwalk(t) { const T = a1w_T(); return t < T.halt || (t >= T.go && t < T.arrive) || t >= T.out; }
const a1w_bob = (t, cad = 2.5) => Math.abs(Math.sin(twos(t) * Math.PI * cad));
function a1w_wpos(t) {
  const T = a1w_T(), u = ease((t - T.step) / 0.7);
  return [lerp(A1W.dx, A1W.wx, u), lerp(A1W.dy, A1W.wy, u), u > 0 && u < 1 ? a1w_bob(t, 2.6) * 6 : 0];
}

// ---------- 3. drawing ----------
// a figure darkened toward one colour (the wife backlit in the lamp-lit doorway): draw it alone, tint it, put the page back
const a1w_cv = {};
function a1w_canvas(k) { if (!a1w_cv[k]) { a1w_cv[k] = document.createElement('canvas'); a1w_cv[k].width = W; a1w_cv[k].height = H; } return a1w_cv[k]; }
function a1w_tinted(col, a, fn) {
  if (a <= 0.01) return fn();
  const snap = a1w_canvas('snap'), lay = a1w_canvas('lay'), sx = snap.getContext('2d'), lx = lay.getContext('2d');
  sx.setTransform(1, 0, 0, 1, 0, 0); sx.clearRect(0, 0, W, H); sx.drawImage(C, 0, 0);
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H); X.restore();
  const r = fn();
  lx.setTransform(1, 0, 0, 1, 0, 0); lx.globalCompositeOperation = 'source-over'; lx.globalAlpha = 1; lx.clearRect(0, 0, W, H); lx.drawImage(C, 0, 0);
  lx.globalCompositeOperation = 'source-atop'; lx.globalAlpha = a; lx.fillStyle = col; lx.fillRect(0, 0, W, H); lx.globalCompositeOperation = 'source-over'; lx.globalAlpha = 1;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, W, H); X.drawImage(snap, 0, 0); X.drawImage(lay, 0, 0); X.restore();
  return r;
}
// Kratos: walks home with his helmet under his arm; stops short when she steps in; looks down at her, cold; on "He said" lifts his
// eyes east and strides past; in his close-up halts on "world", jaw set; her voice makes his eyes flick back, then east again
function a1w_kratos(t) {
  const T = a1w_T(), x = a1w_kx(t), walk = a1w_kwalk(t), sw = Math.sin(twos(t) * Math.PI * 1.25);
  const R = walk ? [0.14 + 0.12 * sw, 0.86, 'fist'] : 'rest';
  const down = t >= T.halt + 0.15 && t < T.away, flick = t >= T.her + 0.15 && t < T.her + 0.85;
  const look = flick ? -1 : t >= T.away ? 1 : down ? 0.6 : 0.4;
  const headTilt = flick ? -0.03 : t >= T.world + 0.05 && t < T.dared ? -0.07 : t >= T.away ? -0.05 : down ? 0.08 : 0;
  const settle = t >= T.arrive && t < T.arrive + 0.2 ? 0.97 + 0.03 * ((t - T.arrive) / 0.2) : 1;
  const dip = a1w_kdip(t);
  return KRATOS({ t, x, y: A1W.ky + 165 * dip, s: A1W.ks * (1 + 0.14 * dip), seed: 11, R, L: 'a1w_helm', look, headTilt,
    brow: t >= T.halt ? 'none' : 'flat', eyes: 'open', mouth: 'flat', sq: settle,
    lift: walk ? a1w_bob(t) * 8 : 0, tilt: walk ? 0.02 * sw : 0,
    front: (J, S2) => { const e = J.el[0], h = J.ha[0];   // the helmet tucked against his side, crest back; the forearm is drawn again over it
      X.save(); X.translate(lerp(e[0], h[0], 0.5) - 18, lerp(e[1], h[1], 0.5) + 4); X.rotate(-0.95); shape(ptsEll(0, 0, 33, 33, 24), '#3a2614', { noLine: true });
      spartanHelmet(34, true); X.restore(); armsHero(J, S2); if (t >= T.halt) a1w_brow(J, S2); } });
}
// a cold, set brow drawn by the scene (heavy, low, a slight drop toward the nose), copied from the pilot's a1f_brow: the rig's
// 'angry' brow with slit eyes reads as a squeeze-laugh "> <", so Kratos passes brow 'none' and open eyes
function a1w_brow(J, S) {
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, lw = ST.lw * (ST.faceW || 1) * (ST.browW || 1.2) * 1.35;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02; stroke([[x + k * r * 0.21, y - r * 0.27], [x - k * r * 0.12, y - r * 0.19]], { lw, col: ST.faceInk || ST.ink, detail: true }); } });
}
// the wife: in the doorway (backlit), steps out on "except his wife"; stern, looks up at him; hurt when he looks away; turns to follow
// him as he passes; says her line in her close-up (talk WIFE); sad and steady after "she was right", watching him go
function a1w_wife(t) {
  const T = a1w_T(), [x, y, b] = a1w_wpos(t), flip = t < T.turnW, tq = t - T.turnW;
  const closer = (t >= T.ever && t < T.heSaid + 0.5) || t >= T.rightW;
  let R = poseAt(t, 1, [[0, 'a1w_hug'], [T.ever, 'a1w_hug2'], [T.heSaid + 0.5, 'a1w_hug'], [T.rightW, 'a1w_hug2']], 0.4);
  const up = t >= T.step + 0.6 && t < T.away + 0.2;
  const sad = (t >= T.away + 0.2 && t < T.you - 0.1) || t >= T.rightW;
  const look = flip ? (up ? 0.5 : 0.3) : t >= T.rightW && t < T.question + 0.3 ? 0.1 : 0.7;
  const headTilt = (up ? -0.12 : 0) + (t >= T.self + 0.3 && t < T.dared ? -0.06 : 0) + (t >= T.rightW && t < T.question + 0.3 ? 0.08 : 0);
  // the girl: watches him; hides in her mother's shoulder on "You did this"; peeks out at him again on "Her question"
  const hide = clamp((t - T.you) / 0.35) * (1 - clamp((t - T.question) / 0.4));
  const W0 = WIFE({ t, x, y, s: A1W.ws, seed: 21, flip, daughter: true, R, look, headTilt,
    brow: sad ? 'up' : t >= T.you - 0.1 && t < T.rightW ? 'angry' : 'flat', eyes: t >= T.rightW + 0.1 && t < T.question + 0.3 ? 'half' : 'open',
    mouth: 'flat', talk: 'WIFE', lift: b, sq: tq > 0 && tq < 0.16 ? 0.95 : 1, girlLook: -0.6 + 1.2 * hide, girlTilt: 0.42 * hide });
  if (hide > 0.05) {                                  // her face turned into the shoulder: the back of her head shows
    const fs = flip ? -1 : 1, h = W0.hands[0], gx = h[0] + 18 * A1W.ws * fs, gy = h[1] - 82 * A1W.ws;
    X.save(); X.translate(gx + 3 * fs * A1W.ws, gy); X.rotate(0.42 * hide * fs); X.scale(clamp(hide * 1.3), 1); ell(0, 0, 26 * A1W.ws, 24 * A1W.ws); a1w_fill('#4a2a1a'); X.restore();
  }
  return W0;
}
function a1w_fill(col) { X.fillStyle = col; X.fill(); X.lineWidth = 2.2; X.strokeStyle = shade(col, 0.55); X.stroke(); }
// his men: two files march out from the street behind the house, after him (feet at y 882-888, drawn behind the house)
function a1w_men(t) {
  const T = a1w_T(), front = 860 + A1W.vOut * (t - T.out - 0.25);
  for (const [fy, off] of [[882, 0], [888, 36]]) for (let k = 0; k < 8; k++) {
    const x = front - off - k * 72; if (x < 790 || x > 2100) continue;
    const seed = 60 + k * 2 + off;
    SOLDIER({ t, x, y: fy, s: 0.34, seed, L: 'hold', shield: 'side', spear: true, R: 'rest', look: 0.5, lift: a1w_bob(t + k * 0.04, 2.5) * 6 });
  }
}
function a1w_world(t, o = {}) {
  const T = a1w_T();
  PLACES.home_dusk(t, { storm: a1w_storm(t), flash: T.flash, far: o.far, back: a1w_men,
    cast: () => { const wIn = t < T.step + 0.45, draw = () => a1w_wife(t);
      // depth order: she is behind him (y 945 < 965)
      a1w_figs.W = wIn ? a1w_tinted('#2a1610', 0.62 * (1 - clamp((t - T.step) / 0.45)), draw) : draw();
      a1w_figs.K = a1w_kratos(t); } });
  a1w_bubbles(t);
}
// ---------- speech bubbles (owner-approved lines, 25 Nov) ----------
// Each bubble follows its speaker's head in every view it spans: the tail stops on the head's edge, the box sits up-right of the head.
// cueBubble puts its box at a fixed offset from the tail point (x + 110, y - 260), so the tail point slides round the head's upper
// edge (starting at up-right, -45 deg) to the nearest angle where the whole box sits inside the 5% safe margin, the tail stays off the
// head and the box covers no face (the other adult's, the daughter's, or the speaker's own).
const a1w_figs = {};
function a1w_lines() {
  const T = a1w_T();
  return [
    // HIS WIFE, while the narrator says "She asked him how much would ever be enough" (home_door push -> over-the-shoulder)
    { who: 'W', t0: T.asked, tEnd: T.heSaid - 0.1, text: 'When is it enough?' },
    // KRATOS, on "when the glory of Sparta was known throughout the world". While he strides past her (wife_close, 46.6-48.4) the
    // ~985 px bubble has no clean spot: first her face and the daughter's sit up-right of his head, then (Medium, his head near frame
    // centre) the box runs past the right safe margin. So it opens on the cut to his close-up (kr_east, on "known throughout the
    // world"; kr_east is where it can start earliest) and holds through his whole close-up, her off-screen "The glory of Sparta?"
    // playing under it, fading out (0.25 s) just before the cut to her close-up.
    { who: 'K', t0: T.east + 0.03, tEnd: T.close2 - 0.27, text: 'When all the world knows Sparta.' },
    // HIS WIFE: "The glory of Sparta? / You did this for yourself." She is off screen in kr_east (his close-up) while "The glory of
    // Sparta?" plays, so her bubble opens on the cut to her close-up (wife_close2), on "You did this", and goes before the pull back.
    { who: 'W', t0: T.close2 + 0.03, tEnd: T.dared - 0.1, text: 'Not for Sparta. For you.' },
  ];
}
function a1w_headS(f) { const [x, y] = w2s(...f.head); return [x, y, f.R * CAM.z * 1.06]; }
function a1w_girlS() {   // the daughter's head on screen (same spot the wife's hide patch uses)
  const f = a1w_figs.W; if (!f) return null; const T = a1w_T(), fs = a1w_figs.t < T.turnW ? -1 : 1, h = f.hands[0];
  const [x, y] = w2s(h[0] + 18 * A1W.ws * fs, h[1] - 82 * A1W.ws); return [x, y, 34 * A1W.ws * CAM.z];
}
function a1w_spot(hx, hy, R, w, faces) {
  const h = 124, bx0 = SAFE_X, bx1 = 1920 - SAFE_X, by0 = SAFE_Y, by1 = 1080 - SAFE_Y;
  const hitC = (x, y, bw, bh, [cx, cy, r]) => Math.hypot(cx - clamp(cx, x, x + bw), cy - clamp(cy, y, y + bh)) < r;
  let best = null;
  for (let k = 0; k <= 160; k++) {   // -45 deg, then fan out both ways in 1 deg steps
    const deg = -45 + (k % 2 ? 1 : -1) * Math.ceil(k / 2), a = deg * Math.PI / 180;
    if (deg < -170 || deg > 10) continue;
    const mx = hx + R * Math.cos(a), my = hy + R * Math.sin(a), x = mx + 110, y = my - 260;
    let bad = Math.max(0, bx0 - x) + Math.max(0, x + w - bx1) + Math.max(0, by0 - y) + Math.max(0, y + h - by1);
    for (const f of faces) if (f && hitC(x - 6, y - 6, w + 12, h + 12, [f[0], f[1], f[2] * 0.9])) bad += 1000;   // a face: the head less its hair rim
    for (let i = 1; i < 6; i++) { const u = i / 6, px = lerp(x + w * 0.25, mx, u), py = lerp(y + h, my, u); if (Math.hypot(px - hx, py - hy) < R * 0.97) { bad += 500; break; } }
    if (bad === 0) return [mx, my];
    if (!best || bad < best[2]) best = [mx, my, bad];
  }
  return [best[0], best[1]];
}
function a1w_bubbles(t) {
  if (!a1w_figs.K || !a1w_figs.W) return;
  a1w_figs.t = t;
  for (const L of a1w_lines()) {
    if (t < L.t0 || t > L.tEnd + 0.3) continue;
    const sp = a1w_headS(a1w_figs[L.who]), other = a1w_headS(a1w_figs[L.who === 'W' ? 'K' : 'W']);
    X.save(); X.setTransform(1, 0, 0, 1, 0, 0); const w = txtW(L.text.toUpperCase(), 'Anton', 64) + 84; X.restore();
    const [mx, my] = a1w_spot(sp[0], sp[1], sp[2], w, [sp, other, a1w_girlS()]);
    bubbleCue(t, L.t0, L.tEnd, mx, my, L.text);
  }
}
// screen head of the wife (for the tag): head centre and on-screen radius
function a1w_wifeHead(t) {
  const [x, y, b] = a1w_wpos(t), hy = y - (b + 236) * A1W.ws, [sx, sy] = w2s(x, hy);
  return [sx, sy, 54 * A1W.ws * CAM.z];
}
// a smooth push between two framings where zoom grows evenly (from the pilot)
function a1w_zoom(u, z0, z1) { return z0 * Math.pow(z1 / z0, ease(u)); }

// ---------- 4. the views ----------
// Wide: their house at dusk, the lamp lit in the door, the wife a dark shape in the doorway; Kratos walks home from the left, helmet
// under his arm; the storm sits over the east. Beat "except his wife": she steps into his path and the camera pushes to a Medium of
// the two; tag HIS WIFE.
VIEW('home_door', (t, V) => {
  const T = a1w_T();
  if (t < T.wifeIn) camPath(t, [[V.t, 1.38, 600 / 1920, 715 / 1080], [T.wifeIn, 1.43, 580 / 1920, 725 / 1080]]);
  else { const u = clamp((t - T.wifeIn) / 0.7), z = a1w_zoom(u, 1.43, 2.7), e = ease(u);
    if (u < 1) cam(z, lerp(580, 492, e) / 1920, lerp(725, 838, e) / 1080);
    else camPath(t, [[T.wifeIn + 0.7, 2.7, 492 / 1920, 838 / 1080], [V.t1, 2.8, 496 / 1920, 836 / 1080]]); }
  a1w_world(t);
  const [hx, hy, R] = a1w_wifeHead(t);
  tagCue(t, T.tag, T.tagOut, hx, hy, R, 'HIS WIFE');
});
// OverTheShoulder of Kratos: his head and shoulder big at frame left, she looks up at him, the girl watching him; she holds the girl
// closer on "ever be enough". Beat "He said": he lifts his eyes to the east and strides past her; the camera pulls back to a Medium
// and travels east with him while she turns to watch him go.
VIEW('wife_close', (t, V) => {
  const T = a1w_T(), [hx, hy] = handheld(t, 1.6, 2), tb = T.away + 0.18;
  if (t < tb) camPath(t, [[V.t, 7.0, 536 / 1920, 832 / 1080], [tb, 7.25, 538 / 1920, 831 / 1080]], hx, hy);
  else { const u = clamp((t - tb) / 1.0), z = a1w_zoom(u, 7.25, 2.6), e = ease(u), kx = a1w_kx(t);
    cam(z, lerp(538, Math.max(538, kx + 60), e) / 1920, lerp(831, 830 + 120 * a1w_kdip(t), e) / 1080, hx * (1 - e), hy * (1 - e)); }
  a1w_world(t);
});
// CloseUp: Kratos's profile against the darkening east (low angle, the storm behind him); he halts on "world", chin up, jaw set;
// lightning in the mass; her voice ("The glory of Sparta?") makes his eyes flick back toward her, then return east.
VIEW('kr_east', (t, V) => {
  const T = a1w_T(), kx = a1w_kx(t), [hx, hy] = handheld(t, t > T.arrive ? 1.4 : 0.6, 5), z = lerp(7.3, 7.6, V.u);
  // the view opens while he is still swinging back from in front of her to his line (a1w_kdip > 0): frame his head where it
  // actually is (same y and scale as a1w_kratos draws him), so he is in place from the first frame instead of rising in
  const dip = a1w_kdip(t), ks = 1 + 0.14 * dip;
  cam(z, (kx + 46 * ks) / 1920, (A1W.ky + 165 * dip - 162 * ks) / 1080, hx, hy);
  a1w_world(t, { far: [-820, 300] });
});
// CloseUp: her face, steady and stern, as she says "The glory of Sparta? You did this for yourself."; the girl hides in her shoulder.
// Beat "the only one who dared": the camera pulls back to a Wide: the two of them apart, the lit doorway between them.
VIEW('wife_close2', (t, V) => {
  const T = a1w_T(), [hx, hy] = handheld(t, 1.2, 7);
  if (t < T.dared) camPath(t, [[V.t, 8.0, 580 / 1920, 850 / 1080], [T.dared, 8.3, 581 / 1920, 849 / 1080]], hx, hy);
  else { const u = clamp((t - T.dared) / 0.8), z = a1w_zoom(u, 8.3, 1.62), e = ease(u);
    if (u < 1) cam(z, lerp(581, 735, e) / 1920, lerp(849, 760, e) / 1080, hx * (1 - e), hy * (1 - e));
    else camPath(t, [[T.dared + 0.8, 1.62, 735 / 1920, 760 / 1080], [V.t1, 1.68, 740 / 1920, 762 / 1080]]); }
  a1w_world(t);
});
// CloseUp: the wife holding their daughter, the lit door beside her; on "she was right" she holds the girl closer and lowers her eyes;
// on "Her question" the girl peeks out toward him and the wife lifts her eyes after him. Slow push.
VIEW('wife_right', (t, V) => {
  const T = a1w_T();
  camPath(t, [[V.t, 7.3, 588 / 1920, 852 / 1080], [V.t1, 7.7, 586 / 1920, 850 / 1080]]);
  a1w_world(t);
});
// Wide: Kratos marches east at the head of his men, who file out from behind the house; she stands at the lit door, watching; the
// storm over the eastern hills flashes on "the east". The camera pans east with the march.
VIEW('east_storm', (t, V) => {
  camPath(t, [[V.t, 1.6, 905 / 1920, 780 / 1080], [V.t1, 1.66, 975 / 1920, 784 / 1080]]);
  a1w_world(t);
});

// ---------- 5. sound ----------
SHOT('a1_wife', {
  plan(S) {
    const T = a1w_T(), steps = (a, b, cad, g) => { for (let k = Math.ceil(a * cad); k / cad < b - 0.05; k++) sfx(k / cad, k % 2 ? 'heavy-grass-step' : 'grass-step', g); };
    steps(T.t0 + 0.2, T.halt, 2.5, 0.2);                                       // Kratos walks home
    sfx(T.halt, 'heavy-grass-step', 0.28);                                    // ... stops short
    sfx(T.step + 0.15, 'grass-step', 0.13); sfx(T.step + 0.5, 'grass-step', 0.13);   // she steps out of the doorway
    sfx(T.tag, 'pop-explainer', 0.35); typeTicks('HIS WIFE', T.tag + 0.2, 34, 0.25);
    for (const L of a1w_lines()) { sfx(L.t0, 'pop-explainer', 0.35); typeTicks(L.text.toUpperCase(), L.t0 + 0.17, 28, 0.25); }   // speech bubbles
    sfx(T.ever, 'sweep-small', 0.1);                                          // she holds the girl closer
    steps(T.go, T.arrive, 2.5, 0.22);                                         // he strides past her
    sfx(T.arrive, 'heavy-grass-step', 0.3);                                   // halts on "world"
    sfx(T.turnW, 'sweep-small', 0.12);                                        // she turns to follow him
    sfx(T.you + 0.05, 'sweep-small', 0.1);                                    // the girl hides
    sfx(T.dared, 'whoosh-air', 0.2);                                          // pull back to the wide
    T.flash.forEach((f, i) => sfx(f + 0.3, i === T.flash.length - 1 || i === 2 ? 'thunder-rumble' : 'thunder-distant', i === T.flash.length - 1 ? 0.5 : 0.32));
    steps(T.out, T.t1, 2.5, 0.22);                                            // he marches out
    sfx(T.out + 0.3, 'footsteps-forest-ground', 0.35);                        // his men file out behind him
  },
  amb: [{ name: 'wind-blowing', gain: 0.16 }],
});
