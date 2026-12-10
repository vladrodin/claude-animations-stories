// p27 (paragraph 27): "One rule keeps it honest. The reward goes to the effort, never to the avoidance. Cleaning the kitchen doesn't count."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function per area
// (p27_desk, p27_kitchen), chalk arriving on its words.
// Views: h1_rule (desk from the flat side, low at lid height: the coffee cup in the right foreground, the open laptop, the hero behind
//   it at work, his hands hidden by the lid; glide in, zoom pulse on "rule"; cut on "reward" to an insert from his seat: the open
//   document on the screen, his two hands typing on the keys (HAND, sleeve fit), the coffee cup beside the laptop; rack to the keys on
//   "effort") -> h1_kitchen_x (the spotless kitchen front-on, the hero in front of the island, a cloth in his hand, hands on hips on
//   "Cleaning"; crash in on "doesn't": 'doesn't count' writes on the island's cupboard door, red ✗ on "count", he side-eyes it).
// State: cup and bottle beside the laptop (p26); fridge door keeps p24's 'reward the effort, / not just the result' + 1 tally (same
// size and spot as p24); kitchen spotless (no dishes, tap off).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p27_t = null;
function p27_T() {
  if (p27_t) return p27_t;
  const sh = TL.shots.find(s => s.id === 'p27'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, rule: w('rule'), honest: w('honest'), reward: w('reward'), effort: w('effort'), never: w('never'),
    avoid: w('avoidance'), cleaning: w('Cleaning'), kitchen: w('kitchen'), doesnt: w("doesn't"), count: w('count') };
  return (p27_t = T);
}

// ---------- 2. home: the desk (view 1) ----------
const P27_DESKPOOL = [5.2, 1.75, -0.9];     // a modest warm lift from the camera side onto the cup and the hero (never in frame)
function p27_hero(t) {
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose: 'typing', tap: 6, lookY: 0.35, lid: 0.55, brow: 'flat' });
}
// his two hands on the keys, seen from his seat (the insert): wrists on the palm rest, fingertips on the keys, taps on twos
function p27_hands(t) {
  [[-1.62, -1.73, -1, 0], [-1.48, -1.37, 1, 1]].forEach(([zt, zw, th, k]) => {
    const up = (Math.floor(t * 12) + k) % 2 ? 0.012 : 0;
    const w = S3D.toScreen([6.0, 0.80, zw]), tp = S3D.toScreen([5.77, 0.79 + up, zt]);
    const d = Math.hypot(tp[0] - w[0], tp[1] - w[1]);
    HAND({ x: w[0], y: w[1], ang: Math.atan2(tp[1] - w[1], tp[0] - w[0]), size: d / 1.75, thumb: th, shape: 'rest', fill: '#A9A59D',
      sleeve: true, sleeveW: 1.0, sleeveLen: 3, t, seed: 270 + k });
  });
}
// ---- p26's end props, copied: the wrapped bottle right of the laptop + 'done' tag, and the red kitchen timer ----
const P27_BOT = [-3.75, 1.9, -2.4], P27_BOTD = [5.62, 0.75, -1.34];   // desk: right of the laptop, before the cup (clear of the timer on the desk cameras' line)
const P27_TAG = { c: [-3.72, 2.05, -2.3], w: 0.11, h: 0.075, hole: [-0.03, 0.028], tilt: -0.1 };   // = P25_TAG
function p27_tp(dx, dy, dz = 0) {                  // = p25_tp: a point on the tag (offsets from its centre, unrotated) -> world (kitchen frame)
  const T = P27_TAG, [hx, hy] = T.hole, u = dx - hx, v = dy - hy, cs = Math.cos(T.tilt), sn = Math.sin(T.tilt);
  return [T.c[0] + hx + u * cs - v * sn, T.c[1] + hy + u * sn + v * cs, T.c[2] + dz];
}
function p27_at(p, desk) {                          // a kitchen-frame point -> where it is (on the desk: turned -90 deg about y, moved to P27_BOTD)
  if (!desk) return [p[0] + p27_kb[0] - P27_BOT[0], p[1] + p27_kb[1] - P27_BOT[1], p[2] + p27_kb[2] - P27_BOT[2]]; const d = [p[0] - P27_BOT[0], p[1] - P27_BOT[1], p[2] - P27_BOT[2]];
  return [P27_BOTD[0] - d[2], P27_BOTD[1] + d[1], P27_BOTD[2] + d[0]];
}
function p27_wrap(t, desk) {                        // = p26_wrap (crinkled wrap, folds, crown, ribbon + bow, the tag on its string)
  const base = desk ? P27_BOTD : P27_BOT;
  const g = S3D.pool(HOME.S, desk ? 'p27-wrapD' : 'p27-wrapK', () => {
    const g = S3D.group(base), L = p => [p[0] - P27_BOT[0], p[1] - P27_BOT[1], p[2] - P27_BOT[2]], PAPER = '#8C8880', RIB = '#B3AEA4';
    S3D.lathe([[0.001, 0], [0.058, 0], [0.064, 0.03], [0.058, 0.19], [0.028, 0.245], [0.024, 0.26], [0.045, 0.31], [0.03, 0.325], [0.001, 0.32]],
      PAPER, [0, 0, 0], { parent: g, idg: 'p27wrap' });
    [-1.35, -0.8, -0.3, 0.25, 0.75, 1.3].forEach((a, i) =>
      S3D.box(0.006, 0.15 - (i % 2) * 0.03, 0.012, PAPER, [0.058 * Math.sin(a), 0.105 + (i % 2) * 0.01, 0.058 * Math.cos(a)], { parent: g, rot: [0, a, 0], idg: 'p27fold' + i }));
    for (let i = 0; i < 7; i++) { const a = i * 2 * Math.PI / 7 + 0.2;
      S3D.box(0.028, 0.045, 0.002, PAPER, [0.034 * Math.sin(a), 0.335, 0.034 * Math.cos(a)], { parent: g, rot: [0, a, i % 2 ? 0.3 : -0.3], idg: 'p27crown' + i }); }
    S3D.torus(0.03, 0.006, RIB, [0, 0.25, 0], { parent: g, rot: [Math.PI / 2, 0, 0], idg: 'p27ribbon' });
    [-1, 1].forEach(s => {
      S3D.sphere(0.02, RIB, [s * 0.025, 0.256, 0.036], { parent: g, rot: [0, 0, s * 0.35], scale: [1.3, 0.62, 0.45], idg: 'p27bow' + s });
      S3D.box(0.009, 0.04, 0.002, RIB, [s * 0.012, 0.226, 0.038], { parent: g, rot: [0, 0, s * 0.35], idg: 'p27tail' }); });
    S3D.sphere(0.008, RIB, [0, 0.252, 0.04], { parent: g, idg: 'p27knot' });
    const T = P27_TAG, tz = T.c[2] - P27_BOT[2], hole = p27_tp(T.hole[0], T.hole[1], 0.001);
    S3D.tube([[0, 0.248, 0.047], [0.002, 0.222, 0.062], [0.0, 0.2, 0.086], L(hole), L([hole[0] - 0.006, hole[1] + 0.007, hole[2] + 0.003])], 0.0022, '#D6D0C2',
      { parent: g, idg: 'p27string' });
    const ctr = L(p27_tp(0, 0));
    S3D.box(T.w + 0.006, T.h + 0.006, 0.002, '#A39E94', [ctr[0], ctr[1], tz - 0.004], { parent: g, rot: [0, 0, T.tilt], idg: 'p27tagedge' });
    S3D.box(T.w, T.h, 0.003, '#3A3B40', [ctr[0], ctr[1], tz - 0.002], { parent: g, rot: [0, 0, T.tilt], idg: 'p27tag' });
    S3D.torus(0.004, 0.0012, '#A39E94', L(hole), { parent: g, idg: 'p27hole' });
    return g; });
  if (!desk) g.position.set(...p27_kb);              // the kitchen bottle: at the fridge's front edge, then riding his hand (p27_kbase)
  g.rotation.y = desk ? -Math.PI / 2 : 0;
  g.rotation.z = desk ? 0 : 0.01 * Math.sin(t * 1.3);   // the tag barely sways (on the fridge, as p25)
}
function p27_tagChalk(desk) {                   // = p25_tagChalk, fully written: 'done', underlined twice green
  const hw = P27_TAG.w / 2 - 0.006, hh = P27_TAG.h / 2 - 0.005, q = [[-hw, hh], [hw, hh], [hw, -hh], [-hw, -hh]].map(([a, b]) => p27_at(p27_tp(a, b, 0.001), desk));
  const sf = S3D.quadSurf(q, desk ? [-1, 0, 0] : [0, 0, 1], desk ? 'p27 tagD' : 'p27 tagK'); if (!sf) return;
  const A0 = faceA(sf); if (A0 <= 0) return; const A = desk ? 1 : A0;   // desk tag: full strength while it faces the camera at all         // fades out when the tag turns away (as the set's own words do)
  X.save(); X.globalAlpha = A;
  const H = sf.y1 - sf.y0, cx = (sf.x0 + sf.x1) / 2, size = H * 0.36;
  const b = chalkText(sf, 'done', cx, sf.y0 + H * 0.5, size, { align: 'center', name: 'p27 done' });
  if (b) { const W = (b.x1 - b.x0) * 1.08;
    chalkMark('underline', cx, sf.y0 + H * 0.64, size * 0.3, GREEN, { w: W, lw: desk ? Math.max(5, size * 0.06) : Math.max(2.2, size * 0.04), surface: sf, name: 'p27 u1' });
    chalkMark('underline', cx, sf.y0 + H * 0.73, size * 0.3, GREEN, { w: W * 0.92, lw: desk ? Math.max(5, size * 0.06) : Math.max(2.2, size * 0.04), surface: sf, name: 'p27 u2' }); }
  X.restore();
}
function p27_desk(t, cam, hero) {
  const T = p27_T();
  PLACES.home(t, { area: 'desk', cam, cup: 'desk', bottle: 'desk', lamp: 0.75, dishes: 0, tap: 'off', timer: true,
    props: () => { const R = HOME.S.R;   // = p26_desk: the wrapped bottle beside the laptop, the kitchen timer on the desk (place() resets them every frame)
      R.bottle.position.x = P27_BOTD[0]; R.bottle.position.z = P27_BOTD[2]; R.botSh.position.x = P27_BOTD[0]; R.botSh.position.z = P27_BOTD[2]; p27_wrap(t, true);
      { const TM = R.timer;
        if (!TM.p27dial) { TM.p27dial = true;
          S3D.cyl(0.05, 0.056, 0.06, '#9A3B34', [0, 0.03, 0], { parent: TM, seg: 24 });
          const F = S3D.group([0, 0.07, 0], { parent: TM, rot: [0, 0, 0.85] }); TM.p27F = F;
          S3D.cyl(0.046, 0.046, 0.008, '#E8E3D6', [0, 0.004, 0], { parent: F, seg: 24 });
          for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 0.036; const m = S3D.box(0.004, 0.002, i % 3 ? 0.007 : 0.013, '#202024', [Math.sin(a) * r, 0.0092, Math.cos(a) * r], { parent: F, noInk: true }); m.rotation.y = a; }
          const HG = S3D.group([0, 0, 0], { parent: F }); S3D.box(0.005, 0.002, 0.038, '#B02A24', [0, 0.0102, 0.012], { parent: HG, noInk: true }); TM.p27H = HG;
          S3D.cyl(0.008, 0.009, 0.008, '#202024', [0, 0.012, 0], { parent: F, seg: 12, noInk: true });
          S3D.cyl(0.011, 0.011, 0.014, '#C9C4B8', [-0.05, 0.0, 0.0], { parent: F, seg: 12, noInk: true }); }
        R.timerH.visible = false; TM.p27H.rotation.y = -t * 0.5; TM.scale.set(1.5, 1.5, 1.5); } },
    lines: 0.4 + 0.3 * clamp((t - T.t0) / (T.t1 - T.t0)), cursor: true,
    behind: () => { if (hero) { S3D.light(HOME.S, 'L3', { p: P27_DESKPOOL, c: RGB('#F2DDBC', 0.9 * buzz(t, 11)), r: 2.2 }); p27_hero(t); } },   // the insert: lamp + screen only
    front: () => { p27_tagChalk(true); if (!hero) p27_hands(t); } });
}

// ---------- 3. home: the kitchen (view 2) ----------
const P27_KPOOL = [-5.6, 1.9, 0.4];          // a modest cold-neutral lift in front of the island (the cupboard door + the hero)
const P27_HERO = [-7.1, 0, -0.5];            // in front of the island, left of the cupboard door (whole body in both framings)
function p27_fridge() {                        // p24's fridge door, finished (same calls, sizes and spots as p24_door)
  const sf = HOME.surf.fridge; if (!sf || sf.x0 < 96 || sf.x1 > 1824) return;   // only while the whole door is in frame (gone in the crash)
  const ck = { check: false };   // carried words keep p24's exact size; the wide sees the door a little obliquely, so its inscribed box is smaller
  HOME.tally('fridge', 0.5, 0.25, 0.16, 1, CN.chalkW, { name: 'p27 tally', ...ck });
  HOME.text('fridge', 'reward the effort,', 0.5, 0.45, 0.084, { key: 'effort', under: true, name: 'p27 line1', ...ck });
  HOME.text('fridge', 'not just the result', 0.5, 0.62, 0.084, { name: 'p27 line2', ...ck });
}
function p27_cupboard(t) {                     // 'doesn't count' on "doesn't", the red ✗ on "count."
  const T = p27_T();
  HOME.text('cupboard', "doesn't\ncount", 0.33, 0.38, 0.12, { align: 'center', t0: T.doesnt - 0.05, dur: Math.max(0.45, T.count - T.doesnt + 0.1), name: 'p27 dc' });
  HOME.mark('cupboard', '✗', 0.67, 0.5, 0.15, RED, { t0: T.count + 0.12, dur: 0.3, name: 'p27 x' });
}
function p27_wiper(t) {                        // done cleaning: cloth in hand, hands on hips on "Cleaning"; side-eyes the ✗ on "doesn't count"
  const T = p27_T(), sour = t > T.doesnt + 0.15;
  return S3D.person('hero', HERO, P27_HERO, { pose: [[T.never - 0.5, 'stand'], [T.cleaning - 0.1, 'hipsHands'], [T.count + 0.1, 'stand']], blend: 0.35,
    prop: { R: 'cloth' }, look: sour ? 0.6 : (t > T.kitchen ? -0.3 : 0), lookY: sour ? 0.35 : 0, brow: sour ? 'frown' : 'flat',
    mouth: sour ? -0.35 : 0.1, lid: sour ? 0.55 : 0.45 });
}
function p27_kitchen(t, cam) {
  PLACES.home(t, { area: 'kitchen', cam, light: 0.6, dishes: 0, tap: 'off', rack: 5,
    behind: () => { S3D.light(HOME.S, 'L3', { p: P27_KPOOL, c: RGB('#DDE3E8', 0.9 * buzz(t, 5)), r: 3.0 }); p27_wiper(t); },
    front: () => { p27_fridge(); p27_cupboard(t); } });
}

// ---------- 4. cameras (metres; looking down well under 35 deg) ----------
const P27_C = {
  ruleA: cam3([4.4, 0.92, -0.6], [6.1, 0.97, -1.3], 40, { range: 1.2 }),    // from the flat side at lid height: the cup right foreground, laptop, the hero (hands behind the lid)
  ruleB: cam3([4.75, 0.92, -0.75], [6.1, 0.99, -1.3], 37, { range: 1.0 }),    // glided in: the cup right, the hero at the laptop, curl well inside the top
  doc: cam3([6.5, 1.28, -1.5], [5.72, 0.88, -1.4], 42, { range: 0.15, dof: 2 }), // his own view (POV): the document on the screen, his hands on the keys, the cup beside (left)
  kWide: cam3([-5.6, 1.6, 4.0], [-5.75, 1.1, -1.6], 42, { range: 3.0 }),       // the spotless kitchen front-on, the fridge's chalk right
  kMid: cam3([-6.45, 1.22, 2.45], [-6.88, 0.95, -0.8], 37, { range: 1.6 }),      // crash in: the hero whole (left) beside the cupboard door (right)
};

// ---------- 5. views ----------
VIEW('h1_rule', (t, V) => {         // glide in on him at work; cut on "reward" to the document, his typing hands and the cup beside it
  const T = p27_T(), cut = T.reward - 0.06;
  if (t < cut) {
    let c = S3D.keys(t, [[V.t, P27_C.ruleA], [cut, P27_C.ruleB]]);
    c = S3D.pulse(c, t, T.rule, 0.04);
    p27_desk(t, c, true);
  } else {
    const D = P27_C.doc, c = S3D.keys(t, [[cut, D], [V.t1, S3D.push(D, 1, 0.05)]]);
    p27_desk(t, { ...c, focus: S3D.rack(t, T.effort - 0.1, 0.35, 0.9, 0.84) }, false);   // the cup on "reward", the keys on "effort"
  }
});
VIEW('h1_kitchen_x', (t, V) => {    // the spotless kitchen, he wipes the clean island; crash in on "doesn't"; 'doesn't count' + red ✗
  const T = p27_T(), A = P27_C.kWide, B = P27_C.kMid;
  let c = S3D.keys(t, [[V.t, A], [T.doesnt - 0.3, S3D.push(A, 1, 0.08)], [T.doesnt - 0.05, B, 'out'], [V.t1, S3D.push(B, 1, 0.05)]]);
  c = S3D.pulse(c, t, T.count + 0.12, 0.04);
  p27_kitchen(t, c);
});

SHOT('p27', {
  plan(S) {
    const T = p27_T();
    sfx(T.t0 + 0.05, 'keyboard-typing', 0.12);              // he types (seen)
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.doesnt - 0.32, 'quick-swoosh-accent', 0.3);       // the crash in
    sfx(T.doesnt - 0.03, 'chalk-word', 0.22);              // 'doesn't count' chalked
    sfx(T.count + 0.12, 'chalk-line', 0.3);                // the red ✗
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
