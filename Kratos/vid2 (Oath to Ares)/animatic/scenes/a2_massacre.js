// a2_massacre (68.62-72.96, field_night): "Their young captain was looking at the end of his career, and of his life."  {serious}
// Staging (hard cut in from a2_horde's handheld medium on the clash): line_bend opens WIDE at eye level on the wall as it bends back
// under the horde: the far rows give most, Kratos's near row holds; Kratos runs the man in front of him through and that man falls.
// Beat "Their young captain": the camera cranes up into a HIGH-ANGLE WIDE while the Spartans are driven back to the left (more shields
// drop) and the horde flows round both sides of Kratos into a ring with the open mud inside; he spins and cuts at it (stab, spin,
// spin, slower each time) while the ring keeps closing; fires burn round it. kr_alone: CU Kratos, bloodied (a cut on his brow, from
// here on), breathing hard, turning to face every side (over his shoulder on "the end", the body swings round on "career", then to
// us). Beat "and of his life": a push into his eyes, panting, the brow cut bleeding; lightning on "life". No gags.
// The place field_night is shared (crown: true keeps a2_horde's torch crown); a2_horde's sprites, sword and shield helpers are reused.

// ---------- 1. constants and word times ----------
const A2M = { cy: 1040, q: 0.38, kS: 0.6 };   // ring centre y (Kratos's row), ring depth ratio, Kratos scale
let a2m_t = null;
function a2m_T() {
  if (a2m_t) return a2m_t;
  const sh = TL.shots.find(s => s.id === 'a2_massacre'), vw = n => sh.views.find(v => v.v === n), w = p => wordAt(p, 1, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, ring: vw('line_bend').beats[0].t, alone: vw('kr_alone').t, breath: vw('kr_alone').beats[0].t,
    their: w('Their young captain'), captain: w('captain'), looking: w('looking'), end: w('the end'), career: w('career'), life: w('life') };
  T.stab = T.t0 + 0.22;                        // Kratos runs the man in front of him through
  T.spinA = T.captain - 0.02; T.dA = 0.32;     // spin to face left (strikes the man arriving on the left)
  T.spinB = T.looking - 0.1; T.dB = 0.45;      // spin back to face right, slower (the ring flinches back)
  T.form = T.their - 0.02;                     // the horde starts to flow round him
  T.ret = T.t0 + 0.3;                          // the Spartans are driven back
  T.drops = [T.t0 + 0.28, T.t0 + 0.5, T.t0 + 0.72];   // more shields fall as they give way
  T.flash1 = T.t0 + 0.42; T.flash2 = T.life + 0.02;
  T.kx = a2h_kx(sh.t0) + a2h_give(sh.t0) * 0.6;       // where a2_horde left him (~978)
  return (a2m_t = T);
}
const a2m_rx = t => { const T = a2m_T(); return 300 - 70 * ease((t - T.form - 0.6) / 1.6) - 35 * ease((t - T.alone) / 2.3); };   // the ring closes
function a2m_inRing(x, y, t, m = 1.12) { const T = a2m_T(), rx = a2m_rx(t) * m, ny = (y - A2M.cy) / A2M.q; return (x - T.kx) ** 2 + ny * ny < rx * rx; }
function a2m_edgeX(x, y, t, m = 1.12) { const T = a2m_T(), rx = a2m_rx(t) * m, ny = (y - A2M.cy) / A2M.q; const hw = Math.sqrt(Math.max(0, rx * rx - ny * ny)); return T.kx + (x < T.kx ? -hw : hw); }
// the Spartans give: the far rows bend back most (the wall bends), then everyone is driven back to the left
function a2m_off(k, t) { const T = a2m_T(), b = ease((t - T.t0) / 0.9), r = ease((t - T.ret) / 1.2);
  return k === 4 ? -r * 380 : -b * (4 - k) * 48 - r * (330 + (4 - k) * 30); }
function a2m_give0(m) { const T = a2m_T(); return m.j < 3 ? a2h_give(T.t0) * (1 - m.j * 0.3) : 0; }

// ---------- 2. the Spartans: falling back, shields in the mud ----------
const A2M_DROP = [[4, 0], [2, 1], [1, 1]];   // shields that fall in this scene (a2_horde's six already lie in the mud)
function a2m_dropAt(m) { const i = A2M_DROP.findIndex(([k, j]) => k === m.k && j === m.j); return i < 0 ? null : a2m_T().drops[i]; }
function a2m_wasDropped(m) { return A2H_DROP.some(([k, j]) => k === m.k && j === m.j); }
function a2m_solX(t, m) { return m.x + a2m_give0(m) + a2m_off(m.k, t); }
function a2m_sol(t, m) {
  const T = a2m_T(), x = a2m_solX(t, m), y = m.y, s = m.s, td = a2m_dropAt(m), old = a2m_wasDropped(m), dropped = old || (td != null && t >= td);
  const sx = (x - CAM.cx) * CAM.z + 960; if (sx < -160 * s * CAM.z || sx > 1920 + 160 * s * CAM.z) return;
  const back = ease((t - T.ret) / 1.2) - ease((t - T.ret - 0.6) / 1.2), stepL = Math.abs(Math.sin(twos(t) * 7 + m.seed)) * 7 * back;
  if (m.j < 2 || dropped) {
    SOLDIER({ t, x, y, s, seed: m.seed, spear: true, look: 1, lift: stepL, shield: dropped ? null : 'side',
      L: dropped ? (old ? 'stop' : poseAt(t, -1, [[0, 'a2h_shield'], [td, 'stop']], 0.3)) : 'a2h_shield', R: 'rest',
      tilt: -0.05 - 0.05 * back, brow: 'up', eyes: dropped ? 'big' : 'open', mouth: dropped ? 'O' : 'yell' });
    return;
  }
  flatShadow(x, y + 2, 120 * s, 0.3);
  const img = a2h_solSpr('wall', blinking(t, m.seed));
  X.drawImage(img, x - img.fx * s, y - (img.fy + stepL) * s, img.width * s, img.height * s);
}
// the six shields a2_horde dropped lie where they fell; the new ones fall from the men still giving way (they land and stay)
function a2m_shields(t) {
  const T = a2m_T(), H = a2h_T(), sol = a2h_soldiers();
  A2H_DROP.forEach(([k, j], i) => { const m = sol.find(o => o.k === k && o.j === j), x = m.x + a2h_give(H.drop[i]) * (j < 3 ? 1 - j * 0.3 : 0);
    shieldProp(x + (70 + rnd(m.seed) * 30) * m.s, m.y + 14 * m.s, 70 * m.s, (rnd(m.seed) - 0.5) * 0.3); });
  A2M_DROP.forEach(([k, j], i) => { const m = sol.find(o => o.k === k && o.j === j); if (t >= T.drops[i]) a2h_fallShield(t, T.drops[i], a2m_solX(T.drops[i], m), m.y, m.s, m.seed); });
}

// ---------- 3. the horde: the mass pushing the Spartans back, and the ring that closes round Kratos ----------
// ring members: the men of rows 3 and 4 right of Kratos; each runs round him (along the ellipse) to his spot in the ring
const A2M_ANG = [22, 6, -10, -28, -46, -64, -82, -98, -116, -134, -152, -170, 174, 158].map(a => a * Math.PI / 180);   // round the sides and back; the front (camera side) stays open so we see in
let a2m_ringL = null;
function a2m_ring() {
  if (a2m_ringL) return a2m_ringL;
  const T = a2m_T(), bar = a2h_barbs(), L = [];
  const pick = [...bar.filter(m => m.k === 4 && m.j >= 1 && m.j <= 7), ...bar.filter(m => m.k === 3 && m.j <= 6)];
  // the far targets go to the men who start nearest the back/front they must reach, ordered by start x
  pick.sort((a, b) => a.slot - b.slot);
  const order = [11, 12, 10, 13, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];   // nearest men take the far side (they run first)
  // the far side is reached round the BACK (never across his front)
  pick.forEach((m, i) => { const th0 = A2M_ANG[order[i]], th = th0 > Math.PI / 2 ? th0 - 2 * Math.PI : th0; L.push({ m, th, ts: T.form + 0.05 * i + rnd(i * 3.1) * 0.08, dur: 0.5 + Math.min(1.15, Math.abs(th) / Math.PI) * 0.5, torch: i % 3 === 0, seed: m.seed }); });
  return (a2m_ringL = L);
}
const a2m_inPick = m => (m.k === 4 && m.j <= 7) || (m.k === 3 && m.j <= 6);
function a2m_barX(t, m) {   // where a horde man stands (not the ring): the clash front follows the Spartans left
  const H = a2h_T(), T = a2m_T(), run = t >= m.tRun, xr = run ? m.x0 - m.v * (t - m.tRun) : m.x0;
  const push0 = m.k === 4 ? 0.6 * a2h_give(T.t0) : -(m.j < 4 ? a2h_push(T.t0) : a2h_push(T.t0) * 0.6);
  const base = m.slot + push0 + (m.k === 4 ? 40 * ease((t - T.form) / 1) : a2m_off(m.k, t) * 0.95);
  return { x: Math.max(base, xr), moving: run && xr > base - 1 };
}
function a2m_barKind(t, seed, moving, near) {
  const ph = Math.floor(twos(t) * 6 + seed) % 2;
  if (moving) return ph ? 'runA' : 'runB';
  return Math.floor(twos(t) * 3 + seed) % 3 === 0 && !near ? 'hack' : 'up';
}
function a2m_barDraw(t, x, y, s, seed, kind, flip, torch, extra = {}) {
  const kz = s * CAM.z, sx = (x - CAM.cx) * CAM.z + 960, sy = (y - CAM.cy) * CAM.z + 540;
  if (sx < -200 * kz || sx > 1920 + 200 * kz || sy < -20 || sy - 700 * kz > 1080) return;
  const lift = kind === 'runA' || kind === 'runB' ? a2h_bob(t * 1.5 + seed) * 14 : 0;
  if (kz > 0.62 || extra.full) {
    const p = a2h_BARP[kind];
    const B = BARB({ t, x, y, s, seed: 5 + (seed % 2) * 4, flip, look: 1, L: p.L, R: p.R, mouth: p.mouth, eyes: extra.eyes || p.eyes, tilt: extra.tilt ?? (p.tilt || 0) * 0.8, lift, sq: seed % 2 ? 1.04 : 1, brow: 'angry' });
    if (p.mouth === 'yell' && !extra.quiet) a2h_yell(B, t, seed);
    if (torch) a2h_torch(t, B.hands[0], s, seed, 1);
    return B;
  }
  flatShadow(x, y + 2, 120 * s, 0.3);
  const img = a2h_barSpr(kind, seed), dx = x - img.fx * s, dy = y - (img.fy + lift) * s, w = img.width * s, h = img.height * s;
  if (flip) X.drawImage(img, dx, dy, w, h);
  else { X.save(); X.translate(x, 0); X.scale(-1, 1); X.drawImage(img, -img.fx * s, dy, w, h); X.restore(); }
  if (torch && img.hand) a2h_torch(t, [x + (flip ? 1 : -1) * img.hand[0][0] * s, y + (img.hand[0][1] - lift) * s], s, seed, 1);
}
// the ring man's place: run round Kratos from where he stood to his angle on the ring (polar, on the flattened ellipse)
function a2m_ringPos(t, r) {
  const T = a2m_T(), m = r.m, st = a2m_barX(Math.min(t, r.ts), m), x0 = st.x, y0 = m.y;
  if (t < r.ts) return { x: x0, y: y0, moving: st.moving };
  const n0 = [x0 - T.kx, (y0 - A2M.cy) / A2M.q], a0 = Math.atan2(n0[1], n0[0]), r0 = Math.hypot(...n0), u = ease((t - r.ts) / r.dur);
  let hit = 0;   // struck men are knocked back a step
  if (Math.abs(r.th) > 2.9) hit = 34 * Math.sin(Math.PI * clamp((t - T.spinA - T.dA * 0.8) / 0.5));
  if (Math.abs(r.th) < 0.42) hit = 24 * Math.sin(Math.PI * clamp((t - T.spinB - T.dB * 0.8) / 0.55));
  const a = lerp(a0, r.th, u), rr = lerp(r0, a2m_rx(t), u) + hit;
  return { x: T.kx + Math.cos(a) * rr, y: A2M.cy + Math.sin(a) * rr * A2M.q, moving: u < 1, hit };
}
// the man Kratos runs through (row 4, file 0: the one he held at sword's length): he falls back into the mud
function a2m_victim(t) {
  const T = a2m_T(), m = a2h_barbs().find(o => o.k === 4 && o.j === 0), x = a2m_barX(t, m).x, d = t - T.stab - 0.08, f = easeIn(clamp(d / 0.4));
  if (d < 0) return a2m_barDraw(t, x, m.y, m.s, m.seed, 'up', true, false, { full: true });
  BARB({ t: T.stab, x: x + 26 * f, y: m.y + 4 * f, s: m.s, seed: 5 + (m.seed % 2) * 4, flip: true, look: 1, L: 'up', R: 'down', mouth: 'O', eyes: f > 0.5 ? 'blank' : 'big', brow: 'up', tilt: 1.42 * f, sq: m.seed % 2 ? 1.04 : 1, noShadow: f > 0.5 });
  if (f > 0.5) flatShadow(x + 26 + 150 * m.s, m.y + 6, 300 * m.s, 0.3 * f);
}

// ---------- 4. Kratos: stab, then spins, slower each time; bloodied from kr_alone ----------
POSES.a2m_up = [0.3, -0.92, 'fist'];
// the close-up face: cornered and shocked, not amused. The rig's slit eyes with any angry brow read as a squint-laugh ("> <") here,
// so: eyes 'big' (white, a small shrunken pupil, no blink), and this brow, heavy, drawn together and UP in the middle (worried and
// angry) with a crease between; the panting mouth is a tall gasp with the top teeth showing. A catch-light in each pupil (bright
// on the lightning flash).
function a2m_face(J, S, t, br) {
  const T = a2m_T();
  atHead(J, S, r => { const fx = (S.look || 0) * r * 0.26, lw = ST.lw * (ST.faceW || 1) * (ST.browW || 1.2) * 1.4, ink = ST.faceInk || ST.ink;
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33;
      stroke([[x + k * r * 0.2, -r * 0.24], [x - k * r * 0.02, -r * 0.29], [x - k * r * 0.17, -r * 0.37]], { lw, col: ink, detail: true, smooth: true });
      const fl = clamp(1 - (t - T.flash2) / 0.35) * (t >= T.flash2 ? 1 : 0); circ(x + r * 0.018, r * 0.005, r * (0.014 + 0.012 * fl)); X.fillStyle = '#ffffff'; X.fill(); }
    for (const k of [-1, 1]) stroke([[fx + k * r * 0.05, -r * 0.31], [fx + k * r * 0.025, -r * 0.24]], { lw: lw * 0.35, col: ink, detail: true });   // a small furrow
    if (CAM.z > 20) return;   // the extreme close-up frames the eyes only
    const h = r * (0.1 + 0.035 * br), w = r * 0.075, my = r * 0.47;
    shape(ptsEll(fx, my, w, h, 16), '#3a0e0c', { lw: lw * 0.55, col: ink, detail: true });
    X.save(); X.beginPath(); X.ellipse(fx, my, w, h, 0, 0, Math.PI * 2); X.clip(); X.fillStyle = '#f2eadc'; X.fillRect(fx - w, my - h, w * 2, h * 0.32); X.restore(); });
}
function a2m_kstate(t) {   // facing and arm/sword state for the wide
  const T = a2m_T(), inA = t >= T.spinA && t < T.spinA + T.dA, inB = t >= T.spinB && t < T.spinB + T.dB;
  let flip = t >= T.spinA + T.dA / 2 && t < T.spinB + T.dB / 2, R = 'aim', ang = Math.PI / 2, sq = 1, tilt = 0.06, mouth = 'flat', swing = null;
  const st = t - T.stab;
  if (st > -0.2 && st < 0.45) { R = poseAt(t, 1, [[0, 'hold'], [T.stab - 0.12, 'a2h_swingB'], [T.stab, 'aim'], [T.stab + 0.3, 'aim']], 0.12); ang = st < 0 ? 0.2 : Math.PI / 2; tilt = st > 0 ? 0.12 : -0.04; mouth = 'yell'; }
  for (const [a, d, ok] of [[T.spinA, T.dA, inA], [T.spinB, T.dB, inB]]) if (ok) { const u = (t - a) / d;
    R = u < 0.5 ? 'a2m_up' : 'aim'; ang = u < 0.5 ? -0.3 + 0.6 * u : Math.PI / 2 - (1 - u) * 1.2; sq = 1 - 0.06 * Math.sin(Math.PI * u); tilt = u < 0.5 ? -0.08 : 0.12; mouth = 'yell'; swing = { u, a, d }; }
  for (const a of [T.spinA, T.spinB]) if (t >= a && t < a + 0.8) mouth = 'yell';
  return { flip, R, ang, sq, tilt, mouth, swing };
}
function a2m_kratos(t, cu) {
  const T = a2m_T(), x = T.kx, y = A2M.cy, s = A2M.kS;
  if (!cu) {
    const k = a2m_kstate(t), pant = t > T.spinB + T.dB ? 1 : 0;
    const K = KRATOS({ t, x, y, s, seed: 11, flip: k.flip, R: k.R, L: k.R === 'aim' ? 'hold' : 'a2h_shield', look: 1, brow: 'angry', eyes: 'open', mouth: pant ? 'O' : k.mouth,
      sq: k.sq * (1 + 0.02 * pant * Math.sin(twos(t) * 11)), tilt: k.tilt, headTilt: 0.05 });
    if (k.swing) { const u = k.swing.u, fl = k.flip ? -1 : 1, cx = x, cyy = y - 160 * s, rr = 175 * s, a0 = -2.6, a1 = lerp(a0, 0.4, easeOut(u * 1.4));
      X.save(); X.globalAlpha = 0.55 * Math.sin(Math.PI * u); X.translate(cx, cyy); X.scale(fl, 1); X.beginPath(); X.arc(0, 0, rr, a0, a1); X.lineWidth = 7; X.strokeStyle = '#efe6d4'; X.lineCap = 'round'; X.stroke(); X.restore(); }
    a2h_sword(K.hands[1], k.flip ? -k.ang : k.ang, s);
    return K;
  }
  // close-up: turning to face every side, breathing hard, bloodied
  const look = t < T.end + 0.05 ? 1 : t < T.career ? -0.85 : t < T.breath - 0.12 ? 1 : 0, flip = t >= T.career && t < T.breath - 0.12;
  const br = Math.sin(twos(t) * Math.PI * 2 * 1.9), eyesCU = t >= T.breath;
  const K = KRATOS({ t, x, y, s, seed: 11, flip, R: 'hold', L: 'hold', look, brow: 'none', front: (J, S) => a2m_face(J, S, t, br),
    eyes: 'big', mouth: 'flat', bloody: 1, bloodRun: ease((t - T.alone) / 2.2), sq: 1 + 0.028 * br, lift: eyesCU ? 0.4 + 0.4 * br : 2.5 + 2.5 * br, headTilt: (look === 0 ? -0.02 : 0.05) });
  a2h_sword(K.hands[1], flip ? -0.55 : 0.55, s);
  return K;
}

// ---------- 5. the world ----------
function a2m_haze(a) { if (a < 0.02) return; X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalAlpha = a; X.fillStyle = '#0c1024'; X.fillRect(0, 0, W, H); X.restore(); }
// in the close-ups the ring behind him sinks into the dark (silhouettes), with a few torches burning through, so his face reads
function a2m_cuLight(t) { a2m_haze(0.72); X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0);
  for (const [x, y, ph] of [[260, 300, 1], [1650, 240, 2], [1500, 620, 3], [120, 700, 4]]) { const f = 1 + 0.12 * Math.sin(t * 13 + ph); glowAt(x, y, 230 * f, 0.5); }
  X.restore(); }
function a2m_world(t) {
  const T = a2m_T(), cu = CAM.z > 3; a2h_warmUp();
  PLACES.field_night(t, { torches: 1, crown: true, rain: 0, fires: false, noShields: true, lightning: [T.flash1, T.flash2] });
  a2h_bolt(t, T.flash1, 1360, 13); a2h_bolt(t, T.flash2, 760, 17);
  // fires round the fight: the place's two, plus burning wreckage on the trampled ground
  layer(1, () => { fireAt(220, GROUND + 60, 1.1, t, 1); fireAt(1720, GROUND + 30, 0.9, t, 4); fireAt(520, 1128, 0.8, t, 6); fireAt(1450, 1122, 0.85, t, 8); fireAt(1330, 958, 0.55, t, 9); });
  a2m_shields(t);
  // the open mud inside the ring catches the firelight (the ring reads as a clearing round him)
  { const u = ease((t - T.form - 0.3) / 0.8); if (u > 0) { X.save(); X.translate(T.kx, A2M.cy); X.scale(1, A2M.q); glowAt(0, 0, a2m_rx(t) * 1.05, 0.32 * u, '255,150,70'); X.restore(); } }
  // everyone, sorted by depth
  const D = [], ringIds = new Set(), ring = a2m_ring();
  for (const m of a2h_soldiers()) D.push([m.y, () => a2m_sol(t, m)]);
  for (const m of a2h_barbs()) { if (a2m_inPick(m)) continue; if (m.x0 > 2600 && t < m.tRun) continue;
    D.push([m.y, () => { let { x, moving } = a2m_barX(t, m); if (a2m_inRing(x, m.y, t)) x = a2m_edgeX(x, m.y, t) + (x < T.kx ? -20 : 20);
      a2m_barDraw(t, x, m.y, m.s, m.seed, a2m_barKind(t, m.seed, moving, false), x > T.kx || moving, m.torch); }]); }
  for (const r of ring) { const p0 = a2m_ringPos(t, r); if (cu && p0.y > A2M.cy + 6) continue;   // in the close-up the camera stands in the open front
    D.push([p0.y, () => { const p = a2m_ringPos(t, r), s = a2h_s(p.y), flip = p.x > T.kx;
      a2m_barDraw(t, p.x, p.y, s, r.seed, p.hit > 4 ? 'stand' : a2m_barKind(t, r.seed, p.moving, true), flip, r.torch, { tilt: p.hit > 4 ? -0.18 : undefined, eyes: p.hit > 4 ? 'big' : undefined }); }]); }
  const vm = a2h_barbs().find(o => o.k === 4 && o.j === 0);
  D.push([vm.y + 0.5, () => a2m_victim(t)]);
  D.push([A2M.cy + 0.2, () => { if (cu) a2m_cuLight(t); a2m_kratos(t, cu); }]);
  D.sort((a, b) => a[0] - b[0]); for (const [, f] of D) f();
  layer(1, () => rain(t, cu ? 0.35 : 0.45));
}

// ---------- 6. the views ----------
// Wide at eye level on the wall bending back under the horde (the far rows give most), Kratos runs his man through. Beat "Their young
// captain": crane up to a high-angle wide as the Spartans are driven back to the left and the horde flows round him into a ring; he
// spins and cuts (slower each time) while it closes; fires burn round it. Handheld throughout.
VIEW('line_bend', (t, V) => {
  const T = a2m_T(), rg = V.beat('ring'), [hx, hy] = handheld(t, 1.8, 5), [s0, s1] = shake(t - T.stab, 6);
  camPath(t, [[V.t, 1.28, 930 / 1920, 742 / 1080], [rg + 0.1, 1.29, 935 / 1920, 742 / 1080], [rg + 0.95, 1.92, 972 / 1920, 886 / 1080], [V.t1, 2.0, 976 / 1920, 886 / 1080]], hx + s0, hy + s1);
  a2m_world(t);
});
// CU Kratos, bloodied, breathing hard, turning to face every side (shoulder on "the end", body round on "career", then to us).
// Beat "and of his life": push into his eyes, panting, the cut on his brow bleeding; lightning on "life".
VIEW('kr_alone', (t, V) => {
  const T = a2m_T(), b = V.beat('kr_breath'), hx = T.kx, hy = A2M.cy - 262 * A2M.kS, [sx, sy] = handheld(t, t < b ? 3 : 1.6, 8);
  const cuX = hx + (t < T.end + 0.05 ? 30 : t < T.career ? -18 : t < b - 0.12 ? -30 : 0);
  if (t < b) camPath(t, [[V.t, 5.6, (hx + 30) / 1920, (hy + 22) / 1080], [b, 5.85, cuX / 1920, (hy + 20) / 1080]], sx, sy);
  else { const E = a2m_eyes(t);   // extreme close-up: the eye line across the middle, brow and gash above, no mouth
    camPath(t, [[b, 5.85, cuX / 1920, (hy + 20) / 1080], [b + 0.22, 31, E[0] / 1920, E[1] / 1080], [V.t1, 32.5, E[0] / 1920, E[1] / 1080]], sx, sy); }
  a2m_world(t);
});
// where his eye line sits in the extreme close-up (facing us, no lift): measured once from the rig (the sky covers this probe draw)
let a2m_eyeP = null;
function a2m_eyes(t) {
  if (a2m_eyeP) return a2m_eyeP;
  const T = a2m_T(), K = KRATOS({ t, x: T.kx, y: A2M.cy, s: A2M.kS, seed: 11, look: 0, eyes: 'big', brow: 'none', lift: 0, sq: 1, noShadow: true });
  return (a2m_eyeP = [K.head[0] - K.R * 0.08, K.head[1] - K.R * 0.13]);
}

// ---------- 7. sound ----------
SHOT('a2_massacre', {
  plan(S) {
    const T = a2m_T();
    sfx(T.t0 + 0.02, 'punches', 0.4);                                     // the wall bends under the push
    sfx(T.t0 + 0.06, 'tavern-crowd', 0.35);                               // the horde roars
    sfx(T.stab, 'knife-fast-hit', 0.45);                                  // Kratos runs his man through
    sfx(T.stab + 0.5, 'body-fall-heavy', 0.45);                           // ... who falls in the mud
    T.drops.forEach((d, i) => { sfx(d, 'dagger-woosh', 0.15); sfx(d + 0.42, i % 2 ? 'metal-tool-drop' : 'metal-plate-drop', 0.35); });   // more shields drop
    sfx(T.flash1, 'thunder-rumble', 0.45);
    sfx(T.ret + 0.1, 'footsteps-forest-ground', 0.35);                    // the Spartans driven back
    sfx(T.form + 0.05, 'running-forest', 0.45);                           // the horde runs round him
    sfx(T.spinA, 'whoosh-fast', 0.4);                                     // spin and cut (left)
    sfx(T.spinA + T.dA * 0.8, 'impact-blow', 0.4);
    sfx(T.spinB, 'whoosh-air', 0.35);                                     // spin back, slower (the ring flinches)
    sfx(T.spinB + T.dB * 0.8, 'wood-hard-hit', 0.25);
    sfx(T.alone + 0.02, 'breathing-strong', 0.5);                         // CU: breathing hard
    sfx(T.breath, 'impact-whoosh-deep', 0.3);                             // push into his eyes
    sfx(T.breath + 0.05, 'heartbeat-fast', 0.35);
    sfx(T.flash2, 'thunder-distant', 0.45);                               // lightning on "life"
  },
  amb: [{ name: 'rain-light-loop', gain: 0.3 }, { name: 'wind-blowing', gain: 0.14 }, { name: 'fire-crackle', gain: 0.18 }, { name: 'fair-crowd', gain: 0.22 }],
});
