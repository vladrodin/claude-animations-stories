// p20 (paragraph 20, learned industriousness): "How can a cost become a reward? One explanation: your brain learns from what follows.
// When strain is followed by something good, again and again, the strain itself starts to change. It feels less like a cost, and
// more like a reward. Psychologists call this learned industriousness."
// 3D sketch (8 Dec 2026), structure of the 3D pilot p14.js: word times from the engine, one world function per place shared by its
// views, chalk arriving on its words through the places' helpers.
// Views: t_box_question (lab: p19's finished box with its chalk handprint on row 1's table by the right wall; 'cost  ?  reward' chalks
// on the wall above it, slow push) -> t_follows (room: glide along the beam from the 'strain' weight (red ✗) on the cost pan to the
// reward pan, a pale light running along the beam) -> t_lift_cup (lab, the cross lane between rows 0 and 1: the hero lifts a heavy
// carton (strain), sits with a warm mug; again on "again and again", zoom pulses) -> t_crack (room: close on the 'strain' weight, its
// red ✗ cracks; beat t_lift: crane up as the weight lifts off the cost pan) -> t_turns (room medium: the weight arcs over and lands
// on the reward pan (ink ring), the beam tips to reward, ✗ wipes to a green ✓, 'learned industriousness' on the back wall).

// ---------- 1. word times (asked of the engine) ----------
let p20_t = null;
function p20_T() {
  if (p20_t) return p20_t;
  const sh = TL.shots.find(s => s.id === 'p20'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, how: w('How can'), cost: w('cost'), reward: w('reward'), one: w('One explanation'), brain: w('brain'),
    learns: w('learns'), follows: w('follows'), when: w('When strain'), strain: w('strain is'), good: w('something good'), again1: w('again and'),
    again2: w('again', 2), itself: w('strain itself'), starts: w('starts to'), change: w('change'), feels: w('It feels'), more: w('and more'),
    reward2: w('reward', 2), psych: w('Psychologists'), learned: w('learned'), indus: w('industriousness') };
  T.run0 = T.brain - 0.1; T.run1 = T.follows + 0.35;       // the pale light runs along the beam, left to right
  T.lift1a = T.strain - 0.12; T.sit1 = T.good - 0.28; T.lift2a = T.again1 - 0.1; T.sit2 = T.again2 - 0.12;
  // the lifts (8 Dec DRAW pass): crouch -> grip -> rise -> hold -> sit (sets it down), twice
  T.cr1 = T.when - 0.06; T.g1 = T.cr1 + 0.26; T.up1 = T.g1 + 0.08; T.s1 = T.sit1 - 0.15; T.rel1 = T.s1 + 0.1;   // he sits straight from the hold; the carton is set down as he goes low
  T.cr2 = T.lift2a; T.g2 = T.cr2 + 0.2; T.up2 = T.g2 + 0.05; T.s2 = T.sit2 - 0.12; T.rel2 = T.s2 + 0.1;
  T.sip2 = T.again2 + 0.37;   // DRAW pass 2 (8 Dec): seated he holds the mug low over his lap (steam over the dark shirt); the first seat is all warm mug, he sips after the second 'again,'
  T.crack0 = T.starts - 0.04; T.crack1 = T.change + 0.25;  // the ✗ cracks on "starts to change"
  T.lift0 = T.feels - 0.05; T.liftE = T.lift0 + 0.9;      // beat t_lift: the weight lifts off the cost pan
  T.fly0 = T.more - 0.08; T.land = T.reward2 - 0.03;      // it arcs over and lands on the reward pan on "reward"
  T.wipe = T.land + 0.12; T.check = T.land + 0.45;         // ✗ wipes, ✓ writes
  T.oldWipe = T.psych - 0.05;                               // p18's 'effort paradox' wiped before the new words
  return (p20_t = T);
}

// ---------- 2. the room ----------
const P20_RIGHT = [{ shape: 'block', label: 'your side', s: 0.8, key: 'p15ys' }];   // = p18's right pan (same size and key)
const P20_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];   // = p22's P22_LEFT (12th chat: the cost pan keeps these; only 'strain' leaves)
const p20_LH = () => P20_LEFT.reduce((a, w) => a + ROOM.weightH(w.shape || 'block', w.s) + 0.008, 0);   // the stack's height: 'strain' stands on top
const P20_WS = 0.55, P20_WS1 = 0.42, P20_YS = () => ROOM.weightH('block', 0.8) + 0.008;
const p20_ws = t => { const T = p20_T(); return lerp(P20_WS, P20_WS1, ease(clamp((t - T.fly0) / (T.land - T.fly0)))); };   // it shrinks to p22's size on the way over
function p20_tip(t) {
  const T = p20_T(); let tip = -0.42;                                         // with 'strain' on top the cost pan is down further
  if (t > T.crack0 && t < T.lift0) tip += 0.012 * Math.sin(40 * (t - T.crack0));   // a tremble while it cracks
  tip = lerp(tip, -0.3, ease(clamp((t - T.lift0 - 0.1) / 1.0)));            // 'strain' leaves the cost pan: it rises to p22's -0.3 (still cost-down, never level)
  const d = t - T.land; if (d > 0) tip += 0.05 * Math.exp(-3 * d) * Math.sin(9 * d);   // it lands: a small dip toward reward, settling back to -0.3
  return tip;
}
// where the strain weight's bottom centre is at t
function p20_wpos(t) {
  const T = p20_T(), L0 = ROOM.pans(p20_tip(T.lift0)).L.p.slice(); L0[1] += p20_LH();
  if (t < T.lift0) { const p = ROOM.pans(p20_tip(t)).L.p.slice(); p[1] += p20_LH(); return p; }
  const hov = [L0[0], L0[1] + 0.45, L0[2]];
  if (t < T.fly0) { const u = easeOut(clamp((t - T.lift0) / (T.liftE - T.lift0))); return [L0[0], L0[1] + 0.45 * u + (t > T.liftE ? 0.02 * Math.sin(5 * (t - T.liftE)) : 0), L0[2]]; }
  const R = ROOM.pans(p20_tip(Math.min(t, T.land))).R.p, end = [R[0] + 0.11, R[1] + P20_YS(), 0.02];
  if (t < T.land) { const u = ease(clamp((t - T.fly0) / (T.land - T.fly0))), arc = Math.sin(Math.PI * u);
    return [lerp(hov[0], end[0], u), lerp(hov[1], end[1], u) + 0.55 * arc, 0.4 * arc]; }
  const Rn = ROOM.pans(p20_tip(t)).R.p; return [Rn[0] + 0.11, Rn[1] + P20_YS(), 0.02];   // = p22_pair's 'strain' spot
}
function p20_weight(t) {
  const T = p20_T(), mark = t < T.wipe ? '✗' : (t >= T.check ? '✓' : null);
  ROOM.weight(p20_wpos(t), p20_ws(t), { label: 'strain', size: 26, hook: t >= T.fly0, key: 'p20strain', mark, markCol: mark === '✓' ? GREEN : RED, markT0: mark === '✓' ? T.check : undefined,
    glow: t > T.land ? 0.6 * Math.exp(-1.2 * (t - T.land)) + 0.25 : 0 });
}
// the screen spot and size of the weight's mark (same formula as places.js roomWeightChalk)
function p20_markAt() {
  const L = (ROOM.labels || []).find(q => q.o.key === 'p20strain'); if (!L) return null;
  const f = L.W.face, u = RS.WU, s = L.s, p = L.pos, hx = f ? f.hw + 24 * u : 0.16;
  const m = S3D.toScreen([p[0] + hx * s, p[1] + 40 * u * s, p[2] + (f ? f.z * s : 0)]); if (!(m[2] > 0.1)) return null;
  return { x: m[0], y: m[1], k: 30 * u * s * S3D.ppm(p) };
}
// the red ✗ cracks: dark jagged splits grow out from its middle, chalk crumbs fall
function p20_crack(t) {
  const T = p20_T(); if (t < T.crack0 || t >= T.wipe) return; const m = p20_markAt(); if (!m) return;
  const g = ease(clamp((t - T.crack0) / (T.crack1 - T.crack0)));
  X.save(); X.strokeStyle = '#121214'; X.lineWidth = Math.max(3, m.k * 0.1); X.lineJoin = 'round';
  for (let i = 0; i < 5; i++) { const a0 = i * 1.257 + 0.4 + 0.3 * rnd(i + 11); let x = m.x, y = m.y; X.beginPath(); X.moveTo(x, y);
    for (let j = 1; j <= 4; j++) { const a = a0 + (rnd(i * 7 + j) - 0.5) * 0.9, l = m.k * 0.22 * g; x += Math.cos(a) * l; y += Math.sin(a) * l; X.lineTo(x, y); }
    X.stroke(); }
  X.restore();
  const d = t - T.change; if (d > 0 && d < 1.2) for (let i = 0; i < 10; i++) {          // crumbs
    const x = m.x + (rnd(i + 30) - 0.5) * m.k * 0.7, y = m.y + (rnd(i + 40) - 0.2) * m.k * 0.3 + 0.6 * m.k * d * d * (1 + rnd(i + 50));
    X.fillStyle = `rgba(201,59,44,${0.8 * (1 - d / 1.2)})`; X.fillRect(x, y, 3, 3); }
}
// the cracked ✗ wipes to dust, then the green ✓ writes (the weight draws the ✓)
function p20_wipeX(t) {
  const T = p20_T(); if (t < T.wipe || t > T.wipe + 0.4) return; const m = p20_markAt(); if (!m) return;
  const a = 1 - clamp((t - T.wipe) / 0.3); X.save(); X.globalAlpha = a; chalkMark('✗', m.x, m.y, m.k, RED, { check: false }); X.restore();
  const d = t - T.wipe; for (let i = 0; i < 12; i++) { const x = m.x + (rnd(i + 60) - 0.5) * m.k, y = m.y + (rnd(i + 70) - 0.5) * m.k * 0.6 + 0.9 * m.k * d * (0.5 + rnd(i + 80));
    X.fillStyle = `rgba(200,196,188,${0.6 * (1 - d / 0.4)})`; X.fillRect(x, y, 3, 3); }
}
// the pale light running along the beam: a dim halo travels L -> R with a fading chalk-pale trail
function p20_run(t, front) {
  const T = p20_T(), u = clamp((t - T.run0) / (T.run1 - T.run0)); if (u <= 0 || t > T.run1 + 0.6) return;
  const P = ROOM.pans(p20_tip(t)), at = k => [lerp(P.L.end[0], P.R.end[0], k), lerp(P.L.end[1], P.R.end[1], k) + 0.03, 0.09];
  const fade = 1 - clamp((t - T.run1) / 0.6), e = ease(u);
  if (!front) { halo(ROOM.S, 'p20run', at(e), 0.22, RGB('#E8E4DA'), 0.5 * fade); return; }
  const pts = []; for (let i = 0; i <= 24; i++) { const k = Math.max(0, e - 0.35) + i / 24 * Math.min(0.35, e), s = S3D.toScreen(at(k)); if (s[2] > 0.1) pts.push([s[0], s[1]]); }
  if (pts.length > 3) { X.save(); X.globalAlpha = 0.55 * fade; chalkLine(pts, 4, '#E8E4DA', { check: false }); X.restore(); }
}
// the ink ring: two chalk ripples spread round the reward pan's load floor when the weight lands
function p20_ring(t) {
  const T = p20_T(), c = ROOM.pans(p20_tip(t)).R.p;
  for (let k = 0; k < 2; k++) { const d = t - T.land - k * 0.25; if (d <= 0 || d > 1.2) continue;
    const u = easeOut(clamp(d / 1.2)), r = 0.3 + 0.8 * u, a = (1 - u) * (k ? 0.5 : 0.8), pts = [];
    for (let i = 0; i <= 64; i++) { const th = i / 64 * Math.PI * 2, s = S3D.toScreen([c[0] + Math.cos(th) * r, c[1], c[2] + Math.sin(th) * r * 0.6]); if (s[2] > 0.1) pts.push([s[0], s[1]]); }
    if (pts.length > 10) { X.save(); X.globalAlpha = a; chalkLine(pts, 4 - 1.5 * u, CN.chalkW, { check: false }); X.restore(); } }
}
// back wall: p18's 'effort / paradox ?' (same spot and size), wiped on "Psychologists"; 'learned industriousness' writes on its word
function p20_wall(t, o) {
  const T = p20_T(), S = ROOM.S;
  // p18's words fade out quickly (no wipe smudge on screen: 8 Dec)
  if (t < T.oldWipe + 0.25) surfText(S, 'wallL', 'effort\nparadox', 0.36, 0.42, 0.22, { mark: '?', markCol: AMBER, name: 'p20 paradox',
    a: 1 - clamp((t - T.oldWipe) / 0.25), check: o.checkWall ?? false });
  if (t > T.learned - 0.1) surfText(S, 'wallL', 'learned\nindustriousness', 0.4, 0.42, 0.19, { t0: T.learned - 0.05, dur: 1.4, name: 'p20 learned', check: o.checkWall ?? true });
}
function p20_room(t, cam, o = {}) {
  PLACES.room(t, { cam, window: 1, dial: 0.3, rack: false, tip: p20_tip(t), left: P20_LEFT, right: P20_RIGHT,
    props: () => { S3D.light(ROOM.S, 'G2', { p: [3.4, 2.35, -1.6], c: RGB('#E8E4DA', 0.75), r: 2.0 }); p20_weight(t); p20_run(t, false); },
    back: () => { if (o.noWall) return; if (typeof p18_corner === 'function') p18_corner(t); p20_wall(t, o); },
    front: () => { p20_run(t, true); p20_crack(t); p20_wipeX(t); p20_ring(t); } });
}

// ---------- 3. the lab hall: the finished box on row 1's table by the right wall; the cross lane where the hero lifts and rests ----------
const P20_BOX = { x: 2.3, z: -1.9, w: 0.46, h: 0.3, d: 0.34, th: 0.018, top: 0.76 };
const p20_r = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function p20_printTex() {   // copied from p19.js p19_printTex (8 Dec, seam fix): the lid's top with p19's chalk-dust handprint; canvas up = +x (fingers toward the wall)
  return canvasTex('p20-print', 200, 260, (q, w, h) => {
    q.fillStyle = '#7E7B74'; q.fillRect(0, 0, w, h); if (typeof grainTex === 'function') grainTex(q, w, h, 2500, 0.05, 61); q.translate(-28, 32);
    const shapes = [[142, 128, 30, 32, 0], [116, 72, 7, 25, -0.16], [132, 62, 7, 29, -0.05], [149, 64, 7, 28, 0.06], [164, 78, 6, 22, 0.2], [104, 128, 7, 21, -0.95]];
    for (let i = 0; i < 1600; i++) { const s = shapes[i % shapes.length], a = p20_r(i) * Math.PI * 2, rr = Math.sqrt(p20_r(i + 3000));
      const ex = Math.cos(a) * rr * s[2], ey = Math.sin(a) * rr * s[3], x = s[0] + ex * Math.cos(s[4]) - ey * Math.sin(s[4]), y = s[1] + ex * Math.sin(s[4]) + ey * Math.cos(s[4]);
      q.fillStyle = `rgba(232,228,220,${0.25 + 0.4 * p20_r(i + 7000)})`; const z = 1 + 2 * p20_r(i + 9000); q.fillRect(x, y, z, z); }
    for (let i = 0; i < 90; i++) { q.fillStyle = 'rgba(232,228,220,0.25)'; q.fillRect(80 + 110 * p20_r(i + 400), 40 + 130 * p20_r(i + 500), 1.5, 1.5); }   // loose dust
  });
}
const P20_HERO = [1.6, 0, -0.8], P20_DIR = [0.943, -0.335];                 // the hero in the cross lane; the lift camera's look (x, z)
function p20_labProps(t, o) {
  const S = LAB.S, B = P20_BOX;
  S3D.pool(S, 'p20box', () => { const g = S3D.group([0, 0, 0]);
    S3D.box(B.w, B.th + B.h, B.d, '#75726B', [B.x, B.top + (B.th + B.h) / 2, B.z], { parent: g, idg: 'p20box' });          // = p19's box (P19: base th + sides H)
    S3D.box(B.w + 0.02, B.th, B.d + 0.02, '#7E7B74', [B.x, B.top + B.th + B.h + B.th / 2, B.z], { parent: g, idg: 'p20lid' });
    S3D.plane(B.d + 0.01, B.w + 0.01, '#ffffff', [B.x, B.top + 2 * B.th + B.h + 0.0015, B.z], { parent: g, rot: [-Math.PI / 2, 0, -Math.PI / 2], map: p20_printTex(), idg: 'p20lid' });   // p19's print, same size and spot (seam)
    S3D.contactShadow(B.x, B.top + 0.002, B.z, B.w + 0.12, B.d + 0.12, 0.6, { parent: g }); return g; });
  if (o.lift) {
    const T = p20_T(), held = p20_held(t);
    const ch = S3D.pool(S, 'p20chair', () => { const g = S3D.group([0, 0, 0]);
      S3D.box(0.42, 0.04, 0.42, '#2A2B2F', [0, 0.45, 0], { parent: g, idg: 'p20ch' }); S3D.box(0.03, 0.44, 0.42, '#2A2B2F', [0.2, 0.69, 0], { parent: g, idg: 'p20chb' });
      for (const lx of [-0.18, 0.18]) for (const lz of [-0.18, 0.18]) S3D.box(0.03, 0.44, 0.03, '#1A1B1E', [lx, 0.22, lz], { parent: g, idg: 'p20chl' });
      S3D.contactShadow(0, 0, 0, 0.6, 0.6, 0.6, { parent: g }); return g; });
    ch.position.set(P20_HERO[0] + P20_DIR[0] * 0.27, 0, P20_HERO[2] + P20_DIR[1] * 0.27); ch.rotation.set(0, 0.34, 0);
    const ct = S3D.pool(S, 'p20carton', () => { const g = S3D.group([0, 0, 0]);
      S3D.box(0.36, 0.27, 0.27, '#7C786F', [0, 0.135, 0], { parent: g, idg: 'p20ct' }); S3D.box(0.05, 0.005, 0.275, '#9A968E', [0, 0.273, 0], { parent: g, idg: 'p20tape' });
      S3D.contactShadow(0, 0.002, 0, 0.5, 0.42, 0.7, { parent: g }); return g; });
    ct.visible = !held; ct.position.set(P20_CT[0], 0, P20_CT[2]); ct.rotation.set(0, -1.23, 0);   // on the floor at his screen-left, its long side to the camera
    const mg = S3D.pool(S, 'p20mug', () => { const g = S3D.group([0, 0, 0]); S3D.cyl(0.04, 0.036, 0.1, '#B6B2AA', [0, 0.05, 0], { parent: g, idg: 'p20mug', seg: 16 }); return g; });
    mg.visible = !(t >= T.rel1 && !(t >= T.cr2 && t < T.rel2)); mg.position.set(1.35, 0.76, -1.7);
    S3D.light(S, 'G2', { p: [1.2, 2.3, -0.5], c: RGB('#E8E4DA', 0.8 * buzz(t, 21)), r: 2.6 });   // a modest local pool on the lane
  } else S3D.light(S, 'G2', { p: [2.4, 2.35, -1.55], c: RGB('#E8E4DA', 1.3 * buzz(t, 22)), r: 2.9 });   // over the box and the wall above it
}
function p20_held(t) { const T = p20_T(); return (t >= T.g1 && t < T.rel1) || (t >= T.g2 && t < T.rel2); }
const P20_CT = [1.39, 0, -1.15];    // DRAW pass 2 (8 Dec): 0.4 m to his screen-left (+0.08 toward the camera) so the seated legs and feet read; the crouch reaches to it
// a front-on crouch for the pickup (scene-local pose: cast.js has none; same lap block as 'sitFront', hips lower; both hands reach down to his screen-left, to the carton)
if (typeof HPOSE === 'object' && !HPOSE.p20crouch) HPOSE.p20crouch = { aR: [[364, 312], [330, 450], [228, 604]], aL: [[196, 312], [100, 440], [-8, 604]],
  lR: [[340, 860], [380, 920], [372, 1006]], lL: [[220, 860], [180, 920], [188, 1006]], dy: 260, front: true, sit: true, lap: true, hd: [0, 26], lookY: 0.9, lid: 0.7 };
// seated, the mug held at chest height between sips (DRAW pass 2, 8 Dec): legs and left arm as 'sitDrink', the right hand low over the dark shirt
if (typeof HPOSE === 'object' && !HPOSE.p20cup) HPOSE.p20cup = { aR: [[364, 312], [420, 470], [352, 650]], aL: [[196, 312], [162, 450], [218, 586]],
  lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true, hd: [0, 4], lookY: 0.5, lid: 0.62 };
// a carry with the hands wide on the carton's two SIDES (DRAW pass 8 Dec: 'hold' puts both hands on its front face); elbows out
if (typeof HPOSE === 'object' && !HPOSE.p20carry) HPOSE.p20carry = { aR: [[364, 312], [428, 432], [398, 540]], aL: [[196, 312], [132, 432], [162, 540]],
  lR: [[324, 600], [338, 820], [342, 1006]], lL: [[236, 600], [222, 820], [218, 1006]], front: true };
// the hero: lifts the carton (strain), sits with a warm mug; again
function p20_mug(x, y, U, t, sa = 1) {
  const gl = X.createRadialGradient(x, y - 0.2 * U, 0, x, y - 0.2 * U, 2.6 * U);              // a modest warm glow round the mug (its own small light)
  gl.addColorStop(0, 'rgba(237,227,207,0.42)'); gl.addColorStop(1, 'rgba(237,227,207,0)'); X.fillStyle = gl; X.fillRect(x - 2.6 * U, y - 2.8 * U, 5.2 * U, 5.2 * U);
  X.fillStyle = '#5C5954'; X.strokeStyle = '#DCD8CE'; X.lineWidth = Math.max(2, U * 0.1);
  x -= 0.55 * U; y -= 0.3 * U;                                                              // the hand holds the handle side (hand point = the handle); rim at the mouth
  X.beginPath(); X.arc(x + 0.5 * U, y - 0.1 * U, 0.3 * U, -1.3, 1.3); X.stroke();
  X.beginPath(); X.rect(x - 0.48 * U, y - 0.75 * U, 0.96 * U, 1.35 * U); X.fill(); X.stroke();
  X.fillStyle = '#DCD8CE'; X.fillRect(x - 0.48 * U, y - 0.75 * U, 0.96 * U, 0.14 * U);
  if (sa <= 0) return; X.lineCap = 'round';                                                  // steam (only while the mug is held low): two short pale wisps over the dark shirt,
  for (let i = 0; i < 2; i++) for (let j = 0; j < 10; j++) { const v0 = j / 10, v1 = (j + 1) / 10, f = v => [x + (i - 0.5) * 0.3 * U + v * 1.0 * U + Math.sin(v * 6 + t * 3 + i * 2) * 0.08 * U, y - 0.8 * U - v * 0.5 * U];   // drifting up and to screen-right, away from his face
    const a = f(v0), b = f(v1), al = sa * (1 - 0.8 * v0) * (i ? 0.8 : 1), lw = Math.max(3, U * 0.12);
    X.lineWidth = lw; X.strokeStyle = `rgba(236,232,222,${0.95 * al})`; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke(); }
}
function p20_carton(x, y, k, u = 0) {
  // x, y = the right hand (p20carry: the left hand is 236 design px to its left); the carton sits between them, both hands on its side
  // edges a little below its middle, seen a little from above: lid face + front face, a tape strip down the lid and front
  let cx = x - 116 * k; const top0 = y - 86 * k;
  if (u > 0) {   // 12th chat: set down over ~0.4 s: it moves down and to his screen-left onto its floor spot (where the 3D carton then shows), so nothing pops
    cx -= 290 * k * u; y += 410 * k * u; k *= 1 + 0.2 * u; }   // (the hand layer is clipped at the feet line: the carton's bottom stops there)
  const w = 202 * k, h = 165 * k, top = y - 86 * k, dd = 30 * k, lw = Math.max(2, 5 * k);
  X.lineWidth = lw; X.strokeStyle = '#C8C4BC'; X.lineJoin = 'round';
  X.fillStyle = '#9A958B'; X.beginPath(); X.moveTo(cx - w / 2, top); X.lineTo(cx - w / 2 + dd, top - dd); X.lineTo(cx + w / 2 - dd * 0.2, top - dd); X.lineTo(cx + w / 2, top); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = '#7C786F'; X.beginPath(); X.rect(cx - w / 2, top, w, h); X.fill(); X.stroke();
  X.fillStyle = '#B2AEA4'; X.beginPath(); X.moveTo(cx - 14 * k + dd * 0.4, top - dd); X.lineTo(cx + 14 * k + dd * 0.4, top - dd); X.lineTo(cx + 14 * k, top); X.lineTo(cx - 14 * k, top); X.closePath(); X.fill();
  X.fillRect(cx - 14 * k, top, 28 * k, h * 0.3);
  X.strokeStyle = 'rgba(30,30,34,0.5)'; X.lineWidth = lw * 0.6; X.beginPath(); X.moveTo(cx - w / 2 + 30 * k, top + h * 0.72); X.lineTo(cx - w / 2 + 92 * k, top + h * 0.72); X.stroke();
}
function p20_setdown(t) { const T = p20_T(), r = t < T.cr2 ? T.rel1 : T.rel2; return ease(clamp((t - (r - 0.4)) / 0.4)); }
function p20_hero(t) {
  const T = p20_T(), held = p20_held(t), seated = t >= T.rel1 && !(t >= T.cr2 && t < T.rel2), crouch = (t >= T.cr1 && t < T.up1) || (t >= T.cr2 && t < T.up2);
  const pose = [[T.t0, 'stand'], [T.cr1, 'p20crouch'], [T.up1, 'p20carry'], [T.s1, 'p20cup'], [T.cr2, 'p20crouch'], [T.up2, 'p20carry'], [T.s2, 'p20cup'], [T.sip2, 'sitDrink']];
  const sipT = t < T.cr2 ? T.cr2 : T.sip2, sT = t < T.cr2 ? T.s1 : T.s2, cup = seated && t < sipT;
  const sa = clamp((t - sT - 0.05) / 0.2) * (1 - clamp((t - sipT + 0.35) / 0.15));   // steam only while the mug is low (the pose blend starts ~0.25 s before its key)
  const o = { pose, blend: 0.2, lap: seated || crouch ? true : undefined };
  if (held || crouch) Object.assign(o, { teeth: held, brow: 'frown', lid: held ? 0.45 : 0.7, lookY: crouch ? 0.9 : 0 });
  if (held) Object.assign(o, { hold: { R: (x, y, k) => p20_carton(x, y, k, p20_setdown(t)) }, hand: { R: 'grip', L: 'grip' } });
  else if (seated) Object.assign(o, { brow: 'flat', lid: 0.62, mouth: 0.25, lookY: cup ? 0.5 : undefined, hand: { R: 'grip' }, prop: { R: { kind: 'custom', scale: 2.0, draw: (x, y, U, t) => p20_mug(x, y, U * 2.0, t, sa) } } });
  else if (!crouch) Object.assign(o, { lookY: 0.8, lid: 0.72, brow: 0.4 });
  const h = S3D.person('p20hero', HERO, P20_HERO, o);   // the mug's warm glow is drawn with it (p20_mug)
  return h;
}
// the chalk handprint on the box lid: p19's texture on the lid plane (p20_printTex), no 2D overlay (8 Dec seam fix)
// the chalk on the right wall above the box: 'cost'  amber ?  'reward' (white words; the ? is the open question)
function p20_labWall(t, o = {}) {
  const T = p20_T(), S = LAB.S;
  S3D.pool(S, 'p20wallSurf', S => { S3D.surface(S, 'p20wall', { c: [3.39, 1.92, -1.85], n: [-1, 0, 0], w: 1.7, h: 0.75 }); return S3D.group([0, 0, 0]); });   // a small chalk area on the right wall above the box
  LAB.write('p20wall', () => {
    surfText(S, 'p20wall', 'cost', 0.2, 0.62, 0.17, { align: 'center', t0: o.instant ? 0 : T.cost - 0.05, name: 'p20 cost', check: o.check ?? true });
    surfText(S, 'p20wall', 'reward', 0.78, 0.62, 0.17, { align: 'center', t0: o.instant ? 0 : T.reward - 0.05, name: 'p20 reward', check: o.check ?? true });
    const sf = S3D.surf(S, 'p20wall'); if (sf && (o.instant || t > T.reward + 0.3)) {   // not before it is written (the seam pull-back frames the wall later)
    const c = sf.at(0.49, 0.55); chalkMark('?', c[0], c[1], sf.size(0.22), AMBER, { t0: o.instant ? 0 : T.reward + 0.4, dur: 0.25, check: o.check ?? true }); }
  });
}
function p20_lab(t, cam, o = {}) {
  PLACES.lab(t, { area: 'hall', cam, props: () => p20_labProps(t, o), cast: () => { if (o.lift) p20_hero(t); },
    front: () => { if (!o.lift) p20_labWall(t, o); } });   // t_lift_cup: the wall words would sit behind his head
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P20_C = {
  box: cam3([0.3, 1.55, -1.1], [3.0, 1.39, -1.85], 44, { range: 2.2 }),                 // across the lane to the box + the wall above it: box lower-centre, chalk upper-centre
  followA: cam3([-2.0, 1.55, 2.7], [-1.1, 1.45, 0], 40, { range: 2.0 }),                   // the cost pan and its 'strain' weight
  followB: cam3([1.6, 1.55, 2.7], [0.95, 1.45, 0], 40, { range: 2.0 }),                    // the reward pan
  lift: cam3([-1.5, 1.35, 0.3], [1.6, 0.9, -0.8], 38, { range: 1.8 }),                    // eye level, across the lane
  turns: cam3([0.3, 1.75, 4.6], [0.05, 1.62, -0.6], 42, { range: 3.0 }),
  named: cam3([-0.42, 1.85, 3.9], [-0.32, 1.8, -1.0], 46, { range: 3.0 }),            // the reframe on "Psychologists": closer, to the left, the new words big
};
function p20_close(t, up) {                                                                // close on the weight (follows it as the pan moves)
  const p = p20_wpos(t), cy = p[1] + 0.13, k = up || 0;
  return cam3([p[0] + 0.12, cy + 0.06 + 0.42 * k, 1.25 + 0.55 * k], [p[0], cy + 0.18 * k, 0], 30 + 6 * k, { range: 0.9 });
}

// ---------- 5. views ----------
VIEW('t_box_question', (t, V) => {    // p19's finished box with its handprint; 'cost' and 'reward' chalk on the wall above, amber ? between; slow push
  // seam (8 Dec): it opens on p19's last frame (p19 t_trace's traceB camera, copied: the same close top-down on the lid and its big
  // dotted print), then pulls back to the box + wall framing by "cost"
  const T = p20_T(), C19 = cam3([1.7, 1.48, -1.38], [2.3, 1.08, -1.9], 30, { range: 0.6 });
  p20_lab(t, S3D.keys(t, [[V.t, C19], [T.cost - 0.12, P20_C.box], [V.t1, S3D.push(P20_C.box, 1, 0.07)]]));
});
VIEW('t_follows', (t, V) => {         // glide along the beam: the 'strain' weight (red ✗) on the cost pan -> the reward pan, a pale light runs ahead
  const T = p20_T(), A = P20_C.followA, B = P20_C.followB;
  p20_room(t, S3D.keys(t, [[V.t, A], [T.run0, S3D.push(A, 1, 0.05)], [T.run1, B], [V.t1, S3D.push(B, 1, 0.04)]]), { noWall: true });   // the glide would cut the back-wall words at the frame edges
});
VIEW('t_lift_cup', (t, V) => {        // the hero lifts a heavy carton (strain), sits with a warm mug; again on "again and again" (zoom pulses)
  const T = p20_T(); let c = S3D.push(P20_C.lift, V.u, 0.04); c = S3D.pulse(c, t, T.again1, 0.04); c = S3D.pulse(c, t, T.again2, 0.04);
  p20_lab(t, c, { lift: true, instant: true });
});
VIEW('t_crack', (t, V) => {           // close on the weight: the red ✗ cracks on "starts to change"; beat t_lift: crane up as it lifts off
  const T = p20_T(), up = ease(clamp((t - T.lift0) / 1.0));
  p20_room(t, p20_close(t, up), { checkWall: false, noWall: true });   // close: the back-wall words are out of this frame
});
VIEW('t_turns', (t, V) => {           // the weight arcs over to the reward pan, lands (ink ring), the beam tips; ✗ -> green ✓; 'learned industriousness'
  const T = p20_T(); let c = S3D.keys(t, [[V.t, P20_C.turns], [T.psych - 0.25, S3D.push(P20_C.turns, 1, 0.07)], [T.learned - 0.1, P20_C.named], [V.t1, S3D.push(P20_C.named, 1, 0.025)]]);
  c = S3D.pulse(c, t, T.land, 0.05);
  p20_room(t, c, {});
});

SHOT('p20', {
  plan(S) {
    const T = p20_T();
    sfx(T.cost - 0.05, 'chalk-word', 0.2);                  // 'cost' chalked
    sfx(T.reward - 0.05, 'chalk-word', 0.2);                // 'reward' chalked
    sfx(T.reward + 0.4, 'chalk-line', 0.15);                // the amber ?
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.run0, 'sparkle-whoosh', 0.12);                     // the light runs along the beam
    sfx(T.run0, 'glass-tone', 0.12);  // replacement 10 Dec (owner OK)
    sfx(T.lift1a, 'wood-plank-pile', 0.12);                  // the carton comes up
    sfx(T.sit1 + 0.15, 'wood-hard-hit', 0.15);               // he sits
    sfx(T.lift2a, 'wood-plank-pile', 0.12);
    sfx(T.sit2 + 0.15, 'wood-hard-hit', 0.15);
    sfx(T.crack0, 'shovel-stab', 0.12);                      // the ✗ cracks
    sfx(T.change, 'debris-fall', 0.12);                      // red chalk crumbs
    // swoosh cut 10 Dec: sfx(T.lift0, 'whoosh-air', 0.12);                        // it lifts off the pan
    sfx(T.lift0, 'hook-lift', 0.12);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.fly0, 'short-wind-swoosh', 0.16);                  // the arc over
    sfx(T.land, 'metal-plate-drop', 0.3); // lands on the reward pan, the ink ring   // swoosh/sparkle cut 10 Dec (owner)
    sfx(T.land + 0.02, 'ink-drop', 0.16);  // replacement 10 Dec (owner OK)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.wipe, 'sweep-small', 0.18);                        // ✗ wiped
    sfx(T.wipe, 'chalk-eraser', 0.18);  // replacement 10 Dec (owner OK)
    sfx(T.check, 'chalk-tick', 0.25);                       // green ✓
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.oldWipe, 'sweep-small', 0.15);                     // p18's words wiped
    sfx(T.oldWipe, 'chalk-eraser', 0.15);  // replacement 10 Dec (owner OK)
    sfx(T.learned - 0.05, 'chalk-phrase', 0.22);              // 'learned industriousness'
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
