// p26 (paragraph 26): "Move the reward to the effort itself. ... and over time, the strain feels different."   (tip one of five)
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function per place
// (p26_kitchen, p26_desk, p26_lab, p26_room), chalk arriving on its words.
// Views: h1_move (kitchen: he lifts the wrapped bottle off the fridge on "reward", turns and carries it toward the doorway),
// h1_pick (close: his hand hovers over the kitchen counter, settles near the cup on "actually want"), h1_three (inserts: the steaming
// coffee on the desk, whip to his shoes by the front door, glide to the remote on the couch; each lifts in a small light on its word),
// h1_timer (desk medium: the kitchen timer ticks while he types; "whatever the result": he crumples a weak draft, then reaches for
// the coffee), h1_coins_cup (lab insert: a tray of coins, a coin drops on "money", glide to a coffee cup on "everyday"),
// h1_untested (the upright slate by the cup: 'hasn't been / tested' + amber ?; beat h1_peg: in the room, peg one with its cup weight),
// h1_weight (crane down: the cup weight lifts off peg one and drops onto the reward pan; wobble; green check), h1_eases (desk: he
// types, calmer, shoulders lower).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p26_t = null;
function p26_T() {
  if (p26_t) return p26_t;
  const sh = TL.shots.find(s => s.id === 'p26'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, move: w('Move'), reward: w('reward'), effort: w('effort'), itself: w('itself'),
    pick: w('Pick'), actually: w('actually'), want: w('want'), coffee: w('coffee'), walk: w('walk'), episode: w('episode'),
    take: w('Take'), block: w('block'), focused: w('focused'), whatever: w('whatever'), result: w('result'),
    lab: w('lab'), used: w('used'), money: w('money'), everyday: w('everyday'), adapted: w('adapted'),
    been: w('been'), tested: w('tested'), own: w('own'), peg: w('But the idea'), idea: w('idea'), same: w('same'),
    pair: w('Pair'), strain: w('strain'), good: w('something good'), often: w('often'), over: w('over time'), feels: w('feels') };
  T.grab = T.reward - 0.05;                       // the hand closes on the bottle on top of the fridge
  T.turn = T.effort + 0.02;                       // he turns right and walks toward the doorway with it
  T.lift = T.pair - 0.02; T.land = T.strain + 0.2; T.check = T.good - 0.05;   // the cup weight: off peg one, onto the reward pan, the check
  return (p26_t = T);
}
const p26_sm = u => u * u * (3 - 2 * u);

// ---------- 2. home: the kitchen (fridge door chalk from p24, the bottle on top until he takes it) ----------
const P26_POOL = [-3.0, 1.6, -1.5];               // p24's modest warm pool in front of the fridge (never in frame)
function p26_fridge() {                            // p24's door, fully written, same text / size / spot (as p27_fridge)
  const sf = HOME.surf.fridge, whole = sf && sf.x0 >= 96 && sf.x1 <= 1824;
  const ck = whole ? { check: false } : {};       // carried words keep p24's size; the medium sees the door a little obliquely (p27's rule)
  HOME.tally('fridge', 0.5, 0.25, 0.16, 1, CN.chalkW, { name: 'p26 tally', ...ck });
  HOME.text('fridge', 'reward the effort,', 0.5, 0.45, 0.084, { key: 'effort', under: true, name: 'p26 line1', ...ck });
  HOME.text('fridge', 'not just the result', 0.5, 0.62, 0.084, { name: 'p26 line2', ...ck });
}
// 12th-chat DRAW pass: the fist must reach the bottle. The cast's reachUp hand tops out at ~1.79 m, under the fridge top (1.9 m), so
// a local reach shrugs the shoulder up, keeps the arm straight and rises higher on the toes: the grip reaches ~1.86 m (the standee
// canvas ends at 1.925 m, so not higher). The bottle sits at the fridge top's FRONT edge (P26_KB, slid forward from the set spot; the
// kitchen is not in p25's last view, so the seam holds). The 3D bottle stays the one on screen while it is overhead (a 2D held prop
// there is cut off by the standee canvas): from the grab it rides the camera ray through his grip, coming in from its depth on the
// fridge to just behind his hand, and is swapped for the 2D held twin (p26_heldBottle) once his hand is low enough to show it whole.
HPOSE.p26reach = { ...HPOSE.reachUp, tip: 110, aR: [[364, 282], [370, 143], [374, 4]] };
const P26_KB = [-3.70, 1.9, -2.17];               // the bottle's base on the fridge top, at the front edge (the set spot is P26_BOT)
let p26_kb = P26_KB, p26_cam = null, p26_scr = null;
function p26_heroP(t) {                            // the hero's feet in the kitchen
  const T = p26_T(); return [-3.36 + (t >= T.turn ? 0.3 * p26_sm(clamp((t - T.turn) / 1.2)) : 0), 0, -2.0];
}
function p26_heroO(t) {                            // his drawing options (no prop): reach up, close on the bottle, hold it, turn and walk
  const T = p26_T(), walking = t >= T.turn;
  const lean = 0.14 * p26_sm(clamp((t - (T.move - 0.3)) / 0.3)) * (1 - p26_sm(clamp((t - T.grab - 0.1) / 0.35)));   // leans in to the fridge top
  return { flip: !walking, lean, pose: [[T.t0, 'stand'], [T.move - 0.3, 'p26reach'], [T.grab + 0.22, 'hold'], [T.turn, 'walk']], blend: 0.32, walk: 1.8,
    hand: { R: t < T.grab - 0.16 || t >= T.grab ? 'grip' : 'open' },   // a fist while the arm rises (an open palm by the head reads as a wave); it opens on the bottle and closes on "reward"
    look: walking ? 0.3 : -0.3, lookY: t < T.grab + 0.2 ? -0.8 : 0.25, brow: 'flat', lid: 0.5 };
}
function p26_handW(t) {                            // the world point of his right grip as the standee draws it this frame (same cast call, twos)
  const pos = p26_heroP(t), C = (p26_cam && p26_cam.pos) || P26_C.reachC.pos, MPP = 1.75 / 420, ox = 180, oy = 462;
  if (!p26_scr) { p26_scr = document.createElement('canvas'); p26_scr.width = p26_scr.height = 8; }
  const r = withCtx(p26_scr.getContext('2d'), () => HERO({ ...p26_heroO(t), t: twos(t), x: ox, y: oy, s: 1, shadow: false, light: 1, dim: 0 }));
  const a = Math.atan2(C[0] - pos[0], C[2] - pos[2]), lx = (r.hands.R[0] - ox) * MPP, ly = (oy - r.hands.R[1]) * MPP;
  return [pos[0] + lx * Math.cos(a), pos[1] + ly, pos[2] - lx * Math.sin(a)];
}
function p26_held(t) {                             // the 2D held bottle shows once the lift has begun and his hand is low enough to show it whole
  const T = p26_T(); return t >= T.grab + 0.2 && p26_handW(t)[1] < 1.55;
}
function p26_kbase(t) {                            // the 3D bottle's base: on the fridge until "reward", then on the camera ray through his grip
  const T = p26_T(); if (t < T.grab) return P26_KB;
  const C = (p26_cam && p26_cam.pos) || P26_C.reachC.pos, h = p26_handW(t), hb = [h[0], h[1] - 0.035, h[2]];
  const u = p26_sm(clamp((t - T.grab) / 0.15)), v = p26_sm(clamp((t - T.grab) / 0.4));
  const k0 = (P26_KB[2] - C[2]) / (hb[2] - C[2]), k1 = (hb[2] - 0.08 - C[2]) / (hb[2] - C[2]), k = lerp(k0, k1, v);
  return [0, 1, 2].map(i => lerp(P26_KB[i], C[i] + (hb[i] - C[i]) * k, u));
}
function p26_heroK(t) {                            // reach up, take the bottle, turn, carry it right toward the doorway
  const held = p26_held(t);
  return S3D.person('hero', HERO, p26_heroP(t), { ...p26_heroO(t),
    prop: held ? { R: { kind: 'custom', draw: (x, y, U) => p26_heldBottle(x, y, U / 44) } } : undefined });
}
function p26_kitchen(t, cam, o = {}) {
  const T = p26_T(); p26_cam = cam;
  const gone = o.hero ? p26_held(t) : t >= T.grab;   // the 3D bottle: on the fridge, then riding his hand until the 2D twin takes over
  p26_kb = gone ? P26_KB : p26_kbase(t);
  PLACES.home(t, { area: 'kitchen', cam, light: o.light ?? 0.55, dishes: 0, tap: 'off', bottle: gone ? false : 'fridge', kettleCup: !!o.cup,
    props: () => { if (gone) return; const R = HOME.S.R, d = [0, 1, 2].map(i => p26_kb[i] - P26_BOT[i]);   // place() resets the set bottle every frame
      R.bottle.position.set(R.bottle.position.x + d[0], R.bottle.position.y + d[1], R.bottle.position.z + d[2]);
      R.botSh.position.set(R.botSh.position.x + d[0], R.botSh.position.y, R.botSh.position.z + d[2]); R.botSh.visible = t < T.grab; },
    behind: () => { S3D.light(HOME.S, 'L3', { p: o.pool || P26_POOL, c: RGB('#F6DDB4', (o.poolK ?? 1.2) * buzz(t, 7)), r: 3.2 }); if (o.hero) p26_heroK(t); if (!gone) p26_wrap(t, false);
      if (!gone && o.hero) { const C = (cam && cam.pos) || P26_C.reachC.pos, b = p26_kb, d = Math.hypot(C[0] - b[0], C[2] - b[2]), k = 0.55 + 0.6 * p26_sm(clamp((t - T.grab) / 0.35));   // a small lift on the bottle (as h1_three's G2): up on the dark fridge top it read near-black, and the 2D twin in his hand is lit like him
        S3D.light(HOME.S, 'G2', { p: [b[0] + (C[0] - b[0]) / d * 0.3, b[1] + 0.2, b[2] + (C[2] - b[2]) / d * 0.3], c: RGB('#F6DDB4', k), r: 0.55 }); } },
    front: () => { p26_fridge(); if (!gone) p26_tagChalk(false); if (o.front) o.front(); } });
}
function p26_hand(t) {                             // h1_pick: his hand slides in and hovers over the counter, settles by the cup on "actually want"
  const T = p26_T(), v0 = T.pick - 0.1, cup = S3D.toScreen([-5.35, 1.02, -2.7]);
  const inU = easeOut(clamp((t - v0) / 0.45)), settle = p26_sm(clamp((t - T.actually) / 0.55));
  const hx = cup[0] + lerp(300 + 90 * Math.sin((t - v0) * 2.4), 70, settle), hy = cup[1] - lerp(90, 55, settle) + (1 - inU) * 560 + 6 * Math.sin(t * 3.1);
  HAND({ x: hx + 176, y: hy + 136, ang: -2.85, size: 105, thumb: 1, shape: 'rest', sleeve: 'fit', sleeveLen: 16, sleeveW: 1.15, t });   // the sleeve runs off the frame edge (bottom-right). reaches in low and level: never a fingers-up wave
}

// ---------- 2b. the bottle's wrap and 'done' tag: p25_wrap / p25_tp / P25_TAG / p25_tagChalk copied exactly (8 Dec redraw: folds,
// paper crown, ribbon + bow, the dark slate tag tilted on its string), placed at a base; on the desk the group turns -90 deg about y
// so the tag faces the desk cameras (-x) ----------
const P26_BOT = [-3.75, 1.9, -2.4], P26_BOTD = [5.62, 0.75, -1.34];   // desk: right of the laptop, before the cup (clear of the timer on the desk cameras' line)
const P26_TAG = { c: [-3.72, 2.05, -2.3], w: 0.11, h: 0.075, hole: [-0.03, 0.028], tilt: -0.1 };   // = P25_TAG
function p26_tp(dx, dy, dz = 0) {                  // = p25_tp: a point on the tag (offsets from its centre, unrotated) -> world (kitchen frame)
  const T = P26_TAG, [hx, hy] = T.hole, u = dx - hx, v = dy - hy, cs = Math.cos(T.tilt), sn = Math.sin(T.tilt);
  return [T.c[0] + hx + u * cs - v * sn, T.c[1] + hy + u * sn + v * cs, T.c[2] + dz];
}
function p26_at(p, desk) {                          // a kitchen-frame point -> where it is (on the desk: turned -90 deg about y, moved to P26_BOTD)
  if (!desk) return [p[0] + p26_kb[0] - P26_BOT[0], p[1] + p26_kb[1] - P26_BOT[1], p[2] + p26_kb[2] - P26_BOT[2]]; const d = [p[0] - P26_BOT[0], p[1] - P26_BOT[1], p[2] - P26_BOT[2]];
  return [P26_BOTD[0] - d[2], P26_BOTD[1] + d[1], P26_BOTD[2] + d[0]];
}
function p26_wrap(t, desk) {                        // = p25_wrap (crinkled wrap, folds, crown, ribbon + bow, the tag on its string)
  const base = desk ? P26_BOTD : P26_BOT;
  const g = S3D.pool(HOME.S, desk ? 'p26-wrapD' : 'p26-wrapK', () => {
    const g = S3D.group(base), L = p => [p[0] - P26_BOT[0], p[1] - P26_BOT[1], p[2] - P26_BOT[2]], PAPER = '#8C8880', RIB = '#B3AEA4';
    S3D.lathe([[0.001, 0], [0.058, 0], [0.064, 0.03], [0.058, 0.19], [0.028, 0.245], [0.024, 0.26], [0.045, 0.31], [0.03, 0.325], [0.001, 0.32]],
      PAPER, [0, 0, 0], { parent: g, idg: 'p26wrap' });
    [-1.35, -0.8, -0.3, 0.25, 0.75, 1.3].forEach((a, i) =>
      S3D.box(0.006, 0.15 - (i % 2) * 0.03, 0.012, PAPER, [0.058 * Math.sin(a), 0.105 + (i % 2) * 0.01, 0.058 * Math.cos(a)], { parent: g, rot: [0, a, 0], idg: 'p26fold' + i }));
    for (let i = 0; i < 7; i++) { const a = i * 2 * Math.PI / 7 + 0.2;
      S3D.box(0.028, 0.045, 0.002, PAPER, [0.034 * Math.sin(a), 0.335, 0.034 * Math.cos(a)], { parent: g, rot: [0, a, i % 2 ? 0.3 : -0.3], idg: 'p26crown' + i }); }
    S3D.torus(0.03, 0.006, RIB, [0, 0.25, 0], { parent: g, rot: [Math.PI / 2, 0, 0], idg: 'p26ribbon' });
    [-1, 1].forEach(s => {
      S3D.sphere(0.02, RIB, [s * 0.025, 0.256, 0.036], { parent: g, rot: [0, 0, s * 0.35], scale: [1.3, 0.62, 0.45], idg: 'p26bow' + s });
      S3D.box(0.009, 0.04, 0.002, RIB, [s * 0.012, 0.226, 0.038], { parent: g, rot: [0, 0, s * 0.35], idg: 'p26tail' }); });
    S3D.sphere(0.008, RIB, [0, 0.252, 0.04], { parent: g, idg: 'p26knot' });
    const T = P26_TAG, tz = T.c[2] - P26_BOT[2], hole = p26_tp(T.hole[0], T.hole[1], 0.001);
    S3D.tube([[0, 0.248, 0.047], [0.002, 0.222, 0.062], [0.0, 0.2, 0.086], L(hole), L([hole[0] - 0.006, hole[1] + 0.007, hole[2] + 0.003])], 0.0022, '#D6D0C2',
      { parent: g, idg: 'p26string' });
    const ctr = L(p26_tp(0, 0));
    S3D.box(T.w + 0.006, T.h + 0.006, 0.002, '#A39E94', [ctr[0], ctr[1], tz - 0.004], { parent: g, rot: [0, 0, T.tilt], idg: 'p26tagedge' });
    S3D.box(T.w, T.h, 0.003, '#3A3B40', [ctr[0], ctr[1], tz - 0.002], { parent: g, rot: [0, 0, T.tilt], idg: 'p26tag' });
    S3D.torus(0.004, 0.0012, '#A39E94', L(hole), { parent: g, idg: 'p26hole' });
    return g; });
  if (!desk) g.position.set(...p26_kb);              // the kitchen bottle: at the fridge's front edge, then riding his hand (p26_kbase)
  g.rotation.y = desk ? -Math.PI / 2 : 0;
  g.rotation.z = desk ? 0 : 0.01 * Math.sin(t * 1.3);   // the tag barely sways (on the fridge, as p25)
}
function p26_tagChalk(desk) {                   // = p25_tagChalk, fully written: 'done', underlined twice green
  const hw = P26_TAG.w / 2 - 0.006, hh = P26_TAG.h / 2 - 0.005, q = [[-hw, hh], [hw, hh], [hw, -hh], [-hw, -hh]].map(([a, b]) => p26_at(p26_tp(a, b, 0.001), desk));
  const sf = S3D.quadSurf(q, desk ? [-1, 0, 0] : [0, 0, 1], desk ? 'p26 tagD' : 'p26 tagK'); if (!sf) return;
  const A = faceA(sf); if (A <= 0) return;         // fades out when the tag turns away (as the set's own words do)
  X.save(); X.globalAlpha = A;
  const H = sf.y1 - sf.y0, cx = (sf.x0 + sf.x1) / 2, size = H * 0.36;
  const b = chalkText(sf, 'done', cx, sf.y0 + H * 0.5, size, { align: 'center', name: 'p26 done' });
  if (b) { const W = (b.x1 - b.x0) * 1.08;
    chalkMark('underline', cx, sf.y0 + H * 0.64, size * 0.3, GREEN, { w: W, lw: desk ? Math.max(5, size * 0.06) : Math.max(2.2, size * 0.04), surface: sf, name: 'p26 u1' });
    chalkMark('underline', cx, sf.y0 + H * 0.73, size * 0.3, GREEN, { w: W * 0.92, lw: desk ? Math.max(5, size * 0.06) : Math.max(2.2, size * 0.04), surface: sf, name: 'p26 u2' }); }
  X.restore();
}
function p26_heldBottle(x, y, U) {               // the wrapped bottle IN his hand (2D twin of p26_wrap: folds, crown, ribbon + bow, the dark
  const cx = x, cy = y - 45 * U, PAPER = '#8C8880', RIB = '#B3AEA4';   // tag tilted on its string); gripped low on the body (x, y = the grip)
  X.save(); X.lineJoin = 'round'; X.lineCap = 'round';
  X.fillStyle = PAPER; X.strokeStyle = '#C8C4BC'; X.lineWidth = 2.2 * U; X.beginPath();     // the paper crown above the neck
  for (let i = 0; i <= 8; i++) X.lineTo(cx + (-20 + i * 5) * U, cy + (i % 2 ? -132 : -114) * U); X.lineTo(cx + 14 * U, cy - 104 * U); X.lineTo(cx - 14 * U, cy - 104 * U); X.closePath(); X.fill(); X.stroke();
  X.lineWidth = 2.5 * U; X.beginPath(); X.moveTo(cx - 36 * U, cy + 70 * U); X.lineTo(cx - 39 * U, cy - 40 * U); X.quadraticCurveTo(cx - 36 * U, cy - 75 * U, cx - 15 * U, cy - 88 * U);
  X.lineTo(cx - 14 * U, cy - 112 * U); X.lineTo(cx + 14 * U, cy - 112 * U); X.lineTo(cx + 15 * U, cy - 88 * U); X.quadraticCurveTo(cx + 36 * U, cy - 75 * U, cx + 39 * U, cy - 40 * U);
  X.lineTo(cx + 36 * U, cy + 70 * U); X.closePath(); X.fill(); X.stroke();
  X.strokeStyle = '#6F6B65'; X.lineWidth = 1.6 * U;                                           // folds down the body
  for (const dx of [-24, -9, 7, 23]) { X.beginPath(); X.moveTo(cx + dx * U, cy + 58 * U); X.lineTo(cx + dx * 1.08 * U, cy - 34 * U); X.stroke(); }
  X.strokeStyle = RIB; X.lineWidth = 6 * U; X.beginPath(); X.moveTo(cx - 16 * U, cy - 92 * U); X.lineTo(cx + 16 * U, cy - 92 * U); X.stroke();   // ribbon
  X.fillStyle = RIB; X.strokeStyle = '#6E6B66'; X.lineWidth = 1.3 * U;                        // the bow: two loops, two tails, the knot
  for (const s of [-1, 1]) { X.beginPath(); X.ellipse(cx + s * 12 * U, cy - 94 * U, 11 * U, 6 * U, s * 0.35, 0, Math.PI * 2); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(cx + s * 3 * U, cy - 90 * U); X.lineTo(cx + s * 9 * U, cy - 74 * U); X.lineWidth = 3 * U; X.strokeStyle = RIB; X.stroke(); X.lineWidth = 1.3 * U; X.strokeStyle = '#6E6B66'; }
  X.beginPath(); X.arc(cx, cy - 92 * U, 4 * U, 0, Math.PI * 2); X.fill(); X.stroke();
  X.strokeStyle = '#D6D0C2'; X.lineWidth = 1.4 * U; X.beginPath(); X.moveTo(cx, cy - 88 * U); X.quadraticCurveTo(cx + 6 * U, cy - 60 * U, cx + 1.7 * U, cy - 31.6 * U); X.stroke();   // the string
  X.translate(cx + 17 * U, cy - 14 * U); X.rotate(0.1);                                       // the tag (P26_TAG: 0.11 x 0.075 m, tilt -0.1)
  X.fillStyle = '#A39E94'; X.fillRect(-34 * U, -24 * U, 68 * U, 48 * U); X.fillStyle = '#3A3B40'; X.fillRect(-31 * U, -21 * U, 62 * U, 42 * U);
  X.strokeStyle = '#A39E94'; X.lineWidth = 1.2 * U; X.beginPath(); X.arc(-17 * U, -16 * U, 2.6 * U, 0, Math.PI * 2); X.stroke();
  X.fillStyle = CN.chalk; X.font = `${Math.round(15 * U)}px sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('done', 0, 0);
  X.strokeStyle = GREEN; X.lineWidth = 2.6 * U; X.beginPath(); X.moveTo(-17 * U, 9 * U); X.lineTo(17 * U, 9 * U); X.moveTo(-15 * U, 15 * U); X.lineTo(15 * U, 15 * U); X.stroke();
  X.restore();
}
function p26_calendar() {                         // shared calChalk + p25's far-corner double ring (col 6, row 4), fully drawn
  HOME.calChalk(0, { weak: true, more: sf => { const a = faceA(sf); if (a <= 0) return;
    for (const k of [1, 0.86]) { const [rx, ry] = sf.at(6.5 / 7, 4.5 / 5); X.save(); X.globalAlpha = a;
      chalkMark('ring', rx, ry, sf.size(0.15), CN.chalk, { lw: 3, w: sf.size(0.78 / 7 * 1.02) * k, h: sf.size(0.79 / 5 * 0.98) * k, surface: sf, check: false }); X.restore(); } } });
}

// ---------- 3. home: the desk (bottle beside the laptop, coffee, timer, slate, drafts; p14's calendar) ----------
function p26_ball(x, y, U) {                       // a crumpled draft in his hand
  const r = 16 * U; X.save(); X.beginPath();
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, rr = r * (0.8 + 0.2 * ((i * 37) % 7) / 6); X.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  X.closePath(); X.fillStyle = '#CFCBC3'; X.fill(); X.strokeStyle = '#8E8A82'; X.lineWidth = 2 * U; X.stroke();
  X.beginPath(); X.moveTo(x - r * 0.5, y - r * 0.2); X.lineTo(x + r * 0.1, y + r * 0.15); X.lineTo(x + r * 0.45, y - r * 0.35); X.moveTo(x - r * 0.2, y + r * 0.5); X.lineTo(x + r * 0.2, y + r * 0.1); X.stroke();
  X.restore();
}
function p26_mug(x, y, U) {                       // the desk coffee in his hand (2D twin of the set's cup)
  X.save(); X.lineJoin = 'round'; X.fillStyle = '#8E8A82'; X.strokeStyle = '#2A2826'; X.lineWidth = 2.5 * U;
  X.beginPath(); X.moveTo(x - 24 * U, y - 34 * U); X.lineTo(x + 24 * U, y - 34 * U); X.lineTo(x + 21 * U, y + 30 * U); X.lineTo(x - 21 * U, y + 30 * U); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = '#2A2420'; X.beginPath(); X.ellipse(x, y - 34 * U, 24 * U, 5 * U, 0, 0, Math.PI * 2); X.fill(); X.stroke(); X.restore();
}
function p26_heroD(t, mode) {
  const T = p26_T(); let pose = 'typing', prop, look = 0, lookY = 0.35, lid = 0.5, brow = 'flat', mouth = 0;
  if (mode === 'timer') {
    pose = [[T.t0, 'typing'], [T.whatever - 0.12, 'lookHands'], [T.result + 0.05, 'sitDrink']];
    const crumple = t >= T.whatever && t < T.result + 0.05;
    if (crumple) prop = { R: { kind: 'custom', draw: (x, y, U) => p26_ball(x, y, U / 30) } };
    if (t >= T.result + 0.05) prop = { R: { kind: 'custom', draw: (x, y, U) => p26_mug(x, y, U / 44) } };
    lookY = t > T.whatever - 0.1 && t < T.result + 0.2 ? 1 : (t >= T.result + 0.2 ? 0.1 : 0.35);
    look = t >= T.result + 0.2 ? 0.45 : 0; brow = crumple ? 0.6 : 'flat';
  }
  if (mode === 'eases') { lid = 0.6; mouth = 0.12; lookY = 0.4; }
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose, blend: 0.3, prop, look, lookY, lid, brow, mouth, tap: 5 });
}
function p26_things(t, o) {                         // h1_three: his shoes by the front door, the remote on the couch; a small light on each word
  const T = p26_T(), S = HOME.S;
  S3D.pool(S, 'p26 shoes', () => { const g = S3D.group([0.78, 0, -2.5]);
    for (const dx of [-0.075, 0.075]) { S3D.box(0.1, 0.07, 0.28, '#B9B5AD', [dx, 0.035, 0], { parent: g, idg: 'p26shoe' + dx }); S3D.box(0.09, 0.035, 0.12, '#B1ADA5', [dx, 0.085, -0.07], { parent: g, idg: 'p26shoe' + dx }); }
    return g; });
  S3D.pool(S, 'p26 remote', () => { const g = S3D.group([4.4, 0.475, -2.15], { rot: [0, 0.45, 0] }); S3D.box(0.085, 0.03, 0.26, '#6A6B72', [0, 0.013, 0], { parent: g, idg: 'p26remote' });
    S3D.cyl(0.016, 0.016, 0.006, '#DCD8CF', [0, 0.03, -0.09], { parent: g, seg: 16, idg: 'p26remoteP' });   // the power button
    for (let i = 0; i < 4; i++) for (const dx of [-0.018, 0.018]) S3D.box(0.016, 0.006, 0.014, '#C9C5BD', [dx, 0.029, -0.03 + i * 0.035], { parent: g, idg: 'p26remoteB' });
    return g; });
  const items = [[[5.82, 0.85, -1.0], T.coffee], [[0.78, 0.1, -2.5], T.walk], [[4.4, 0.5, -2.15], T.episode]];
  const it = t < T.walk - 0.2 ? items[0] : t < T.episode - 0.35 ? items[1] : items[2], p = it[0];
  const c0 = it === items[0], k = (c0 ? 0.1 : 0.75) + (c0 ? 0.45 : 1.0) * (t < it[1] ? 0 : Math.min(1.1, spring(t - it[1])));
  S3D.light(S, 'G2', { p: [p[0] - 0.2, p[1] + 0.42, p[2] + 0.45], c: RGB('#EDE6D8', k), r: 2.0 });
}
function p26_desk(t, cam, o = {}) {
  PLACES.home(t, { area: 'desk', cam, lamp: 0.75, cup: 'desk', bottle: 'desk', drafts: o.drafts ?? 2, timer: !!o.timer, slate: !!o.slate, gymBag: true,
    steam: !o.sip,                                // the steam goes with the cup into his hand
    props: () => { const R = HOME.S.R;            // the bottle beside the laptop, clear of the timer (place() resets it every frame)
      R.bottle.position.x = P26_BOTD[0]; R.bottle.position.z = P26_BOTD[2]; R.botSh.position.x = P26_BOTD[0]; R.botSh.position.z = P26_BOTD[2]; p26_wrap(t, true);
      if (o.timer) { const TM = R.timer;            // a kitchen timer: red body, a dial face tilted to the camera (white, ticks, a hand that turns), a knob (scene-local, on the set's timer)
        if (!TM.p26dial) { TM.p26dial = true;
          S3D.cyl(0.05, 0.056, 0.06, '#9A3B34', [0, 0.03, 0], { parent: TM, seg: 24 });
          const F = S3D.group([0, 0.07, 0], { parent: TM, rot: [0, 0, 0.85] }); TM.p26F = F;
          S3D.cyl(0.046, 0.046, 0.008, '#E8E3D6', [0, 0.004, 0], { parent: F, seg: 24 });
          for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 0.036; const m = S3D.box(0.004, 0.002, i % 3 ? 0.007 : 0.013, '#202024', [Math.sin(a) * r, 0.0092, Math.cos(a) * r], { parent: F, noInk: true }); m.rotation.y = a; }
          const HG = S3D.group([0, 0, 0], { parent: F }); S3D.box(0.005, 0.002, 0.038, '#B02A24', [0, 0.0102, 0.012], { parent: HG, noInk: true }); TM.p26H = HG;
          S3D.cyl(0.008, 0.009, 0.008, '#202024', [0, 0.012, 0], { parent: F, seg: 12, noInk: true });
          S3D.cyl(0.011, 0.011, 0.014, '#C9C4B8', [-0.05, 0.0, 0.0], { parent: F, seg: 12, noInk: true }); }
        R.timerH.visible = false; TM.p26H.rotation.y = -t * 0.5; TM.scale.set(1.5, 1.5, 1.5); }
      if (o.sip) R.cupD.visible = R.cupDsh.visible = false;   // the coffee is in his hand
      if (o.ball) p26_ball3d();
      if (o.slate) p26_slateFrame();
      if (o.things) p26_things(t, o); },
    behind: () => { if (o.hero) p26_heroD(t, o.hero); },
    back: () => p26_calendar(),
    front: () => { p26_tagChalk(true); if (o.front) o.front(); } });
}
function p26_ball3d() {                            // the crumpled draft on the desk: a cluster of tilted paper facets, not a smooth sphere
  S3D.pool(HOME.S, 'p26 ball', () => { const g = S3D.group([5.92, 0.785, -0.7]);
    [[0, 0, 0, 0.3, 0.5, 0.2], [0.012, 0.01, -0.01, 0.9, 0.2, 0.7], [-0.01, 0.012, 0.01, 0.5, 1.1, 0.4], [0.004, -0.01, 0.012, 1.3, 0.6, 1.0], [-0.008, 0.004, -0.012, 0.2, 1.4, 1.2]]
      .forEach(([x, y, z, a, b, c], i) => S3D.box(0.046, 0.042, 0.044, i % 2 ? '#C9C5BD' : '#B5B1A9', [x, y, z], { parent: g, rot: [a, b, c], idg: 'p26ball' }));
    return g; });
}
function p26_slateFrame() {                         // a light wooden frame, a chalk ledge with a chalk stick and an easel leg: a school slate, not a screen
  const slg = HOME.S.R.slate.children[0]; if (!slg) return;
  S3D.pool(HOME.S, 'p26 slateFrame', () => { const g = S3D.group([0, 0, 0], { parent: slg }), W = '#8A7C68';
    S3D.box(0.016, 0.032, 0.39, W, [-0.016, 0.236, 0], { parent: g, idg: 'p26frame' });
    S3D.box(0.016, 0.03, 0.39, W, [-0.016, 0.009, 0], { parent: g, idg: 'p26frame' });
    for (const z of [-0.18, 0.18]) S3D.box(0.016, 0.25, 0.03, W, [-0.016, 0.125, z], { parent: g, idg: 'p26frame' });
    S3D.box(0.045, 0.01, 0.3, W, [-0.035, 0.026, 0], { parent: g, idg: 'p26ledge' });
    S3D.box(0.01, 0.01, 0.055, '#E4E0D6', [-0.042, 0.036, 0.08], { parent: g, idg: 'p26chalk' });
    S3D.box(0.016, 0.27, 0.024, W, [0.07, 0.118, 0], { parent: g, rot: [0, 0, 0.42], idg: 'p26leg' });
    return g; });
}
function p26_slate(t) {                             // 'hasn't been / tested' + amber ? on the upright slate by the cup
  const T = p26_T();
  HOME.text('slate', "hasn't been", 0.5, 0.36, 0.036, { t0: T.been - 0.3, dur: 0.55, name: 'p26 slate1' });
  HOME.text('slate', 'tested', 0.45, 0.72, 0.036, { t0: T.tested - 0.02, dur: 0.32, mark: '?', markCol: AMBER, name: 'p26 slate2' });
}

// ---------- 4. the lab insert: a tray of coins beside a coffee cup (row 0, left block) ----------
function p26_tray(t) {
  const T = p26_T(), S = LAB.S;
  S3D.pool(S, 'p26 tray', () => { const g = S3D.group([-0.8, 0.76, 1.05]);
    S3D.box(0.34, 0.018, 0.22, '#6A6B70', [0, 0.009, 0], { parent: g, idg: 'p26tray' });
    for (const [dx, dz, n] of [[-0.1, -0.04, 5], [-0.03, 0.05, 3], [0.06, -0.03, 6], [0.11, 0.06, 2]])
      for (let i = 0; i < n; i++) S3D.cyl(0.022, 0.022, 0.005, '#8A867E', [dx, 0.021 + i * 0.006, dz], { parent: g, seg: 18, idg: 'p26coin' + dx });
    return g; });
  S3D.pool(S, 'p26 labcup', () => { const g = S3D.group([-0.5, 0.76, 1.05]);
    S3D.cyl(0.04, 0.034, 0.095, '#8E8A82', [0, 0.048, 0], { parent: g, seg: 24, idg: 'p26lcup' });
    S3D.cyl(0.036, 0.036, 0.004, '#2A2420', [0, 0.094, 0], { parent: g, seg: 24, idg: 'p26lcup' });
    S3D.torus(0.022, 0.006, '#8E8A82', [0.045, 0.05, 0], { parent: g, rot: [0, 0, Math.PI / 2], idg: 'p26lcup' }); return g; });
  if (t >= T.money - 0.25) {                    // the coin that drops on "money" (only shown from its fall on)
    const drop = S3D.pool(S, 'p26 coin', () => S3D.cyl(0.022, 0.022, 0.005, '#8A867E', [0, 0, 0], { seg: 18 }));
    const u = clamp((t - (T.money - 0.25)) / 0.25); drop.position.set(-0.8 + 0.06, 0.76 + 0.021 + 6 * 0.006 + 0.22 * (1 - u * u), 1.05 - 0.03); }
  S3D.light(S, 'G2', { p: [-0.6, 1.35, 1.6], c: RGB('#E8E4DA', 0.3), r: 1.0 });   // a modest local light so tray and cup read
}
function p26_lab(t, cam) {
  PLACES.lab(t, { area: 'hall', cam, strips: 0.15, props: () => p26_tray(t) });   // no chalk in the lab insert
}

// ---------- 5. the room: only the cost pan loaded; the cup weight on peg one drops onto the reward pan ----------
const P26_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },   // = p25's end (P25_LEFT)
  { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: RED }];
function p26_tip(t) {                              // cost down; the cup's landing nudges it a hair up with a small bounce
  const T = p26_T(); if (t < T.land) return -1; const u = t - T.land;
  return -1 + 0.12 * (1 - Math.exp(-u * 4)) + 0.05 * Math.exp(-u * 3.5) * Math.sin(u * 15);
}
function p26_cupPos(t) {                           // off peg one in an arc onto the reward pan's load floor, then a small wobble
  const T = p26_T(), s = 0.48, h = ROOM.weightH('cup', s), a = [RS.pegX(0), RS.pegY - 0.08 - h, RS.zb + 0.2], b = ROOM.pans(p26_tip(t)).R.p;
  if (t >= T.land) { const u = t - T.land; return [b[0] + 0.025 * Math.exp(-u * 4) * Math.sin(u * 20), b[1], b[2]]; }
  const u = p26_sm(clamp((t - T.lift) / (T.land - T.lift)));
  return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 0.5 * Math.sin(Math.PI * u), lerp(a[2], b[2], u)];
}
function p26_room(t, cam) {
  const T = p26_T(), off = t >= T.lift;
  PLACES.room(t, { cam, window: 1, dial: false, tip: p26_tip(t), left: P26_LEFT, right: [], rightGlow: t >= T.land ? 0.35 * clamp((t - T.land) / 0.4) : 0,
    rack: { used: off ? 1 : 0, hang: ['cup', null, null, null, null] }, far: [{ shape: 'bottle', s: 0.55 }], farDim: 0.2,
    props: () => {
      S3D.light(ROOM.S, 'L2', { p: [3.2, 2.3, RS.zb + 1.0], c: [1.15, 1.13, 1.1], r: 3.0 });   // the rack's own modest light (as p23)
      if (off) { const sq = t >= T.land ? 1 + 0.08 * Math.exp(-(t - T.land) * 5) * Math.sin((t - T.land) * 22) : 1;
        ROOM.weight(p26_cupPos(t), 0.48 * sq, { shape: 'cup', hook: false, key: 'p26 cup', rotY: Math.PI / 2 * p26_sm(clamp((t - T.lift) / (T.land - T.lift))), glow: t >= T.land ? 0.4 : 0,
          mark: t >= T.check ? '✓' : undefined, markCol: GREEN }); } } });
}

// ---------- 6. cameras (metres; never looking down more than 35 deg) ----------
const P26_C = {
  moveA: cam3([-2.85, 1.42, 1.5], [-3.55, 1.05, -2.0], 42, { range: 2.0 }),     // medium, eye level: fridge + the hero right of it
  reachC: cam3([-2.95, 1.0, 1.25], [-3.5, 1.17, -2.0], 42, { range: 1.6 }),   // low: the bottle (further back) sits down into his raised hand      // a small push in: full body (tiptoe feet in) and the hand on the bottle on the fridge top, both in frame
  moveB: cam3([-2.7, 1.4, 1.4], [-3.25, 1.0, -2.0], 42, { range: 2.0 }),        // pans right with him; the whole door stays in frame
  pickA: cam3([-5.0, 1.33, -1.5], [-5.15, 0.98, -2.75], 34, { range: 0.8 }),    // close over the back counter, kettle and cup
  pickB: cam3([-5.05, 1.3, -1.62], [-5.18, 0.98, -2.75], 32, { range: 0.8 }),
  cupA: cam3([5.08, 1.06, -0.62], [5.82, 0.88, -1.0], 30, { range: 0.6, dof: 3 }),   // insert: the steaming coffee on the desk
  shoesA: cam3([0.95, 0.62, -0.55], [0.75, 0.12, -2.5], 36, { range: 0.9 }),     // insert, low: the shoes by the front door
  remoteA: cam3([4.12, 0.86, -1.22], [4.4, 0.47, -2.15], 32, { range: 0.6 }),      // insert: the remote on the couch
  timerA: cam3([4.25, 1.12, -1.45], [6.3, 1.0, -1.55], 40, { range: 1.8 }),      // desk medium at lid height, on the line camera-laptop-hero: the lid hides his hands on the keys; timer, cup, bottle
  timerUp: cam3([4.3, 1.42, -1.45], [6.3, 0.90, -1.55], 40, { range: 1.8 }),      // cranes up over the lid for the crumple and the sip (his hands on the paper, then the cup)
  coinsA: cam3([-0.68, 1.25, 1.8], [-0.77, 0.8, 1.05], 30, { range: 0.6 }),       // tilted down: the ceiling strips stay out of frame       // lab insert: the tray of coins
  coinsB: cam3([-0.4, 1.24, 1.78], [-0.53, 0.82, 1.05], 30, { range: 0.6 }),     // glide right to the coffee cup beside it
  slateA: cam3([5.0, 0.92, -0.66], [5.72, 0.87, -0.42], 40, { range: 0.8, dof: 3 }), // close-up on the slate (HOME slate at [5.72, desk, -0.45]); the hero stays out of frame // the slate by the cup, square on; the hero soft behind
  pegA: cam3([2.2, 1.65, 2.4], [2.4, 1.35, -2.2], 36, { range: 2.0 }),           // room medium: the rack beside the reward pan
  pegB: cam3([2.35, 1.55, 0.7], [2.45, 1.3, -2.2], 34, { range: 1.6 }),          // pushed in on peg one
  weightA: cam3([2.6, 2.55, 2.6], [1.8, 1.45, -1.0], 40, { range: 2.5 }),         // high: peg one and the reward pan
  weightB: cam3([1.9, 1.75, 1.9], [1.3, 1.52, -0.3], 36, { range: 1.6 }),         // craned down to the pan as the cup lands
  easesA: cam3([4.4, 1.07, -1.4], [6.1, 1.06, -1.57], 32, { range: 1.3 }),        // at lid height on the laptop's line: the lid hides his hands on the keys
  easesB: cam3([4.4, 1.07, -1.4], [6.1, 1.06, -1.57], 29.5, { range: 1.3 }),      // a slow zoom from the same spot (no dolly: no parallax, the lid keeps his hands hidden as in p27's ruleA)        // p27's ruleA camera, zoomed in: the lid hides his typing hands      // at lid height (as p27's ruleA, closer): his typing hands sit behind the lid, never clasped over the belly
};

// ---------- 7. the views ----------
VIEW('h1_move', (t, V) => {          // he takes the bottle off the fridge on "reward", turns and carries it toward the doorway
  const T = p26_T();
  const c = S3D.keys(t, [[V.t, P26_C.moveA], [T.move - 0.45, P26_C.moveA], [T.move + 0.05, P26_C.reachC], [T.grab + 0.35, P26_C.reachC], [T.turn + 0.5, P26_C.moveB], [V.t1, S3D.push(P26_C.moveB, 1, 0.03)]]);
  p26_kitchen(t, c, { hero: true });
});
VIEW('h1_pick', (t, V) => {          // close: his hand hovers over the counter, settles by the cup on "actually want"
  const T = p26_T(), c = S3D.keys(t, [[V.t, P26_C.pickA], [V.t1, P26_C.pickB]]);
  p26_kitchen(t, c, { cup: true, pool: [-5.0, 1.75, -2.2], poolK: 0.6, light: 0.25,   // dim close-up: the dark stays dominant (LIGHT)
      front: () => p26_hand(t) });
});
VIEW('h1_three', (t, V) => {         // coffee (desk), whip to the shoes by the door, glide to the remote; each lifts on its word
  const T = p26_T(), w0 = T.walk - 0.22, wd = 0.24;
  let c;
  if (t < w0) c = S3D.push(P26_C.cupA, p26_sm(clamp((t - V.t) / (w0 - V.t))), 0.14);
  else if (t < w0 + wd) c = S3D.whip(S3D.push(P26_C.cupA, 1, 0.14), P26_C.shoesA, t, w0, wd);
  else c = S3D.keys(t, [[w0 + wd, P26_C.shoesA], [T.walk + 0.55, S3D.push(P26_C.shoesA, 1, 0.06)], [T.episode - 0.05, P26_C.remoteA, 'out'], [V.t1, S3D.push(P26_C.remoteA, 1, 0.08)]]);
  if (t < w0) c = S3D.pulse(c, t, T.coffee, 0.04); else if (t > T.episode - 0.2) c = S3D.pulse(c, t, T.episode, 0.04);
  p26_desk(t, c, { things: true });
});
VIEW('h1_timer', (t, V) => {         // the timer ticks while he types; "whatever the result": crumples a draft, reaches for the coffee
  const T = p26_T();
  let c = S3D.keys(t, [[V.t, P26_C.timerA], [T.whatever - 0.3, S3D.push(P26_C.timerA, 1, 0.05)], [T.whatever + 0.1, P26_C.timerUp], [V.t1, S3D.push(P26_C.timerUp, 1, 0.08), 'out']]);
  c = S3D.pulse(c, t, T.whatever, 0.03);
  p26_desk(t, c, { hero: 'timer', timer: true, drafts: t < T.whatever ? 3 : 2, ball: t >= T.result + 0.05, sip: t >= T.result + 0.05 });
});
VIEW('h1_coins_cup', (t, V) => {     // lab insert: the coin tray (a coin drops on "money"), then glide to the coffee cup on "everyday"
  const T = p26_T();
  let c = S3D.keys(t, [[V.t, S3D.push(P26_C.coinsA, 1, -0.05)], [T.money, P26_C.coinsA], [T.everyday - 0.1, P26_C.coinsA], [T.adapted + 0.1, P26_C.coinsB], [V.t1, S3D.push(P26_C.coinsB, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.money, 0.03);
  p26_lab(t, c);
});
VIEW('h1_untested', (t, V) => {      // the slate by the cup: 'hasn't been / tested' amber ?; beat h1_peg: the room, peg one with its cup weight
  const T = p26_T();
  if (t < T.peg) {
    let c = S3D.keys(t, [[V.t, P26_C.slateA], [T.tested - 0.1, S3D.push(P26_C.slateA, 1, 0.08)], [T.tested + 0.5, S3D.push(P26_C.slateA, 1, 0.2)], [T.peg, S3D.push(P26_C.slateA, 1, 0.22)]]);
    c = S3D.pulse(c, t, T.tested + 0.3, 0.04);
    p26_desk(t, c, { hero: 'type', slate: true, ball: true, timer: true, front: () => p26_slate(t) });
  } else {
    const c = S3D.keys(t, [[T.peg, P26_C.pegA], [V.t1, P26_C.pegB, 'out']]);
    p26_room(t, c);
  }
});
VIEW('h1_weight', (t, V) => {        // crane down: the cup weight drops from peg one onto the reward pan; wobble; green check
  const T = p26_T();
  let c = S3D.keys(t, [[V.t, P26_C.weightA], [T.land, P26_C.weightB, 'out'], [V.t1, S3D.push(P26_C.weightB, 1, 0.1)]]);
  c = S3D.pulse(c, t, T.land, 0.05); c = S3D.pulse(c, t, T.check, 0.03);
  p26_room(t, c);
});
VIEW('h1_eases', (t, V) => {         // he types on, calmer, shoulders lower
  const c = S3D.keys(t, [[V.t, P26_C.easesA], [V.t1, P26_C.easesB]]);
  p26_desk(t, c, { hero: 'eases', slate: true, ball: true, timer: true });
});

SHOT('p26', {
  plan(S) {
    const T = p26_T();
    sfx(T.grab, 'paper-slide', 0.16);                       // the wrapped bottle lifted off the fridge
    sfx(T.turn + 0.3, 'wood-porch-step', 0.08); sfx(T.turn + 0.85, 'wood-porch-step', 0.08);   // his steps
    // swoosh cut 10 Dec: sfx(T.pick - 0.05, 'short-wind-swoosh', 0.1);           // the hand slides in
    sfx(T.coffee, 'pop-bubble', 0.1);                       // each reward lifts in its light
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.walk - 0.22, 'quick-swoosh-accent', 0.16);        // the whip to the door
    sfx(T.walk, 'pop-bubble', 0.1);
    sfx(T.episode, 'pop-bubble', 0.1);
    sfx(T.take - 0.05, 'wall-clock-tick', 0.16);            // the kitchen timer on the desk
    sfx(T.take + 0.1, 'keyboard-typing', 0.14);
    sfx(T.whatever, 'papers-moving', 0.2);                  // the crumpled draft
    sfx(T.lab - 0.05, 'coins-handling', 0.1);               // the coin tray
    sfx(T.money - 0.02, 'coin-ding', 0.16);                 // a coin drops on the stack
    sfx(T.been - 0.3, 'chalk-word', 0.18);                 // the slate chalk
    sfx(T.tested + 0.3, 'chalk-line', 0.14);               // the amber ?
    // swoosh cut 10 Dec: sfx(T.peg, 'short-wind-swoosh', 0.12);                  // into the room
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.lift, 'whoosh-air', 0.14);                        // the cup weight off the peg
    sfx(T.lift, 'hook-lift', 0.14);  // replacement 10 Dec (owner OK)
    sfx(T.land, 'wood-hard-hit', 0.24);                     // lands on the reward pan
    sfx(T.check, 'chalk-tick', 0.14);                      // the green check
    sfx(T.over - 0.05, 'keyboard-typing', 0.12);            // he types on
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
