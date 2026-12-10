// p14 (paragraph 14, the verdict): "Now compare the two sides. The cost is here and now, and it's certain. The payoff is distant and
// uncertain. That's why, when you sit down to the hard thing, the scale tips toward the cost. Not because you're weak. Because the scale
// gives the most weight to what it can feel right now."
// 3D PILOT (8 Dec 2026), ported from the approved 2D pilot (_2d/p14.js): same views, word times, chalk beats and taste calls; real
// 3D cameras (S3D). One world function of t per place (p14_room, p14_home) shared by every view of it; the room state from the
// CONTINUITY ledger (scale tipped to cost, left pan loaded, right pan empty, window lit, string off right with its dim far weights,
// dial and peg rack OFF); chalk through the places' write helpers (occluded, fit-checked), arriving on its words.
// Views: m_compare (wide, slow push) -> m_certain (truck right along the beam: 'certain' red ✗ -> the string + 'uncertain' amber ?)
// -> m_sit (home: crane down as the hero sits) -> m_tip (low crash zoom on the beam, SLAM + SHAKE 2 of 3) -> m_not_weak (home: rack
// focus hero -> calendar 'weak' red strike + ✗ -> hero) -> m_now (close push on the left pan: weights glow, 'cost ✗' aside, 'right now').

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p14_t = null;
function p14_T() {
  if (p14_t) return p14_t;
  const sh = TL.shots.find(s => s.id === 'p14'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, two: w('two sides'), cost: w('cost is here'), here: w('here and now'), certain: w('certain'), payoff: w('payoff'),
    uncertain: w('uncertain'), that: w("That's why"), when: w('when you sit'), sit: w('sit down'), hard: w('hard thing'), tips: w('tips toward'),
    not: w('Not because'), weak: w('weak'), because: w('Because the scale'), feel0: w('to what it can feel'), rightNow: w('right now') };
  T.slam = T.tips - 0.04;                        // the beam hits bottom on "tips"
  T.glide0 = T.payoff - 0.2; T.glide1 = T.uncertain - 0.3;   // m_certain: hold on 'certain', glide right, arrive before 'uncertain'
  T.strike = T.weak + 0.08;                      // 'weak' writes on "Not" (view start), the red strike lands on "weak"
  T.aside = T.rightNow - 0.32;                   // 'cost ✗' slides aside just before 'right now' writes
  return (p14_t = T);
}

// ---------- 2. the room (one world function of t) ----------
const P14_TIP0 = -0.55, P14_TIP1 = -1.0;          // negative tip = LEFT (cost) pan down; p13 leaves it at -0.55, the slam takes it to -1
const P14_LOAD = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'strain', s: 0.42, size: 28, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
function p14_tip(t) {
  const T = p14_T(); let tip = P14_TIP0;
  const r = t - T.two; if (r > 0) tip += 0.05 * Math.sin(13 * r) * Math.exp(-4 * r);          // "compare the two sides": the beam rocks once
  const d = t - T.slam; if (d > 0) tip = lerp(P14_TIP0, P14_TIP1, spring(d * 1.4));          // the slam (overshoots, settles)
  else if (d > -0.12) tip = lerp(P14_TIP0, P14_TIP0 - 0.06, easeIn((d + 0.12) / 0.12));      // starts falling a hair before the word
  return tip;
}
function p14_glow(t) { const T = p14_T(); return t < T.feel0 ? 0 : 0.9 * easeOut(clamp((t - T.feel0) / 0.8)); }
function p14_left(t) { const g = p14_glow(t); return P14_LOAD.map(w => g > 0 ? { ...w, glow: g, glowCol: '#ECE8DF' } : w); }
// back-wall chalk: p13's 'later' as a faint smudge (wallR); 'certain' (red ✗) on the board above the left pan; 'uncertain' (amber ?) at
// the back wall's right end, by the corner where the string leaves the room into the dark
function p14_wall(t, o) {
  const T = p14_T(), S = ROOM.S;
  surfText(S, 'wallR', 'later', 0.16, 0.22, 0.13, { wipe: [0, 0.01], check: false, name: 'p14 later' });
  if (!o.noCertain) surfText(S, 'wallL', 'certain', 0.8, 0.3, 0.2, { col: CN.chalkW, t0: T.certain - 0.05, name: 'p14 certain', check: o.checkCertain ?? true,
    after: (b, sf) => chalkMark('✗', b.x1 + sf.size(0.14), (b.y0 + b.y1) / 2, sf.size(0.18), RED, { t0: T.certain + 0.45, dur: 0.2, check: false }) });
}
// 'uncertain ?' chalked in the air above the far string (no wall there): screen space, at a world point over the middle far weight
function p14_unc(t) {
  const T = p14_T(), P = [8.9, 1.5, -1.1], c = S3D.toScreen(P), k = S3D.ppm(P); if (!(c[2] > 0.1)) return;
  const b = chalkText(null, 'uncertain', c[0], c[1], 0.2 * k, { align: 'center', col: AMBER, t0: T.uncertain - 0.05, name: 'p14 uncertain', check: false });
  if (b) chalkMark('?', b.x1 + 0.12 * k, (b.y0 + b.y1) / 2, 0.2 * k, AMBER, { t0: T.uncertain + 0.55, dur: 0.2, check: false });
}
// chalk dust knocked off the left pan by the slam (screen space, at the pan's projected rim)
function p14_dust(t) {
  const T = p14_T(), d = t - T.slam; if (d <= 0 || d > 0.9) return; const L = ROOM.pans(p14_tip(t)).L, [sx, sy] = S3D.toScreen(L.rim), k = S3D.ppm(L.rim);
  for (let i = 0; i < 18; i++) { const x = sx + ((rnd(i + 3) - 0.5) * 1.2 + (rnd(i + 9) - 0.5) * 0.25 * d) * k, y = sy + (0.1 * rnd(i + 5) - (0.08 + 0.3 * rnd(i + 7)) * d + 0.25 * d * d) * k;
    X.fillStyle = `rgba(200,196,188,${0.55 * (1 - d / 0.9)})`; X.fillRect(x, y, 3, 3); }
}
// the left pan face in m_now: 'cost ✗' slides aside and shrinks, 'right now' writes on beside it
function p14_nowFace(t) {
  const T = p14_T(), S = ROOM.S, u = ease(clamp((t - T.aside) / 0.3));
  ROOM.write('panL', () => {
    surfText(S, 'panL', 'cost', lerp(0.42, 0.13, u), 0.5, lerp(0.1, 0.07, u), { col: RED, name: 'p14 face cost',
      after: (b, sf) => chalkMark('✗', b.x1 + sf.size(lerp(0.07, 0.05, u)), (b.y0 + b.y1) / 2, sf.size(lerp(0.085, 0.06, u)), RED, { check: false }) });
    surfText(S, 'panL', 'right now', 0.95, 0.5, 0.085, { align: 'right', col: CN.chalkW, t0: T.rightNow - 0.05, name: 'p14 right now' });
  });
}
function p14_room(t, cam, o = {}) {
  PLACES.room(t, { cam, window: 1, dial: false, rack: false, tip: p14_tip(t), left: p14_left(t), right: [], leftGlow: o.leftGlow, leftFace: o.leftFace,
    back: () => p14_wall(t, o), props: () => { if (o.farLit) { const q = (ROOM.at.stringPts || [])[34]; if (q) S3D.light(ROOM.S, 'G2', { p: [q.x, q.y - 0.1, q.z + 0.9], c: RGB('#E8E4DA', o.farLit), r: 2.2 }); } }, front: () => { p14_dust(t); if (o.unc) p14_unc(t); if (o.front) o.front(); } });
}

// ---------- 3. home (one world function of t): the desk, the calendar with its old chalk, the hero sitting down ----------
function p14_calendar(t) {   // shared HOME.calChalk (p03's smear, 'fri', the Friday ring) + 'weak' on "Not", red strike + ✗ on "weak"
  const T = p14_T();
  HOME.calChalk(t, { weak: { t0: T.not - 0.05, strike: T.strike, check: true } });
}
function p14_hero(t) {
  const T = p14_T(), sitting = t >= T.not;
  const look = sitting ? (t > T.weak - 0.05 && t < T.because - 0.1 ? -0.7 : 0) : (t < T.when ? -0.4 : 0);   // side-eye left at the pull; then at 'weak'
  const lookY = sitting ? 0 : (t > T.hard ? 0.45 : 0);
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose: sitting ? 'sit' : [[T.t0, 'stand'], [T.sit - 0.12, 'sit']], blend: 0.45, look, lookY,
    brow: sitting ? 'flat' : (t > T.hard ? 0.4 : 'flat'), lid: sitting ? 0.42 : 0.5 });
}
function p14_home(t, cam) { PLACES.home(t, { area: 'desk', cam, behind: () => p14_hero(t), back: () => p14_calendar(t) }); }

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P14_C = {
  compare: cam3([0.25, 1.75, 5.6], [0, 1.5, 0], 40, { range: 3.0 }),
  certainA: cam3([-1.2, 1.65, 3.1], [-1.6, 1.72, -1.0], 40, { range: 2.0 }),          // the loaded cost pan + 'certain ✗' on the board
  certainB: cam3([6.4, 1.45, 2.7], [9.3, 1.0, -1.1], 38, { range: 4.0, haze: 0.1 }),  // the string leaving past the room's end, its far weights, 'uncertain ?'
  sitA: cam3([4.0, 1.62, -1.0], [6.4, 1.3, -1.5], 38, { range: 1.5 }),
  sitB: cam3([4.35, 1.28, -1.3], [6.4, 1.0, -1.5], 36, { range: 1.5 }),
  sitC: cam3([4.5, 1.25, -1.32], [6.4, 0.98, -1.5], 35, { range: 1.5 }),
  tipA: cam3([-0.25, 1.15, 3.4], [-0.6, 1.3, 0], 44, { range: 1.8 }),                 // low, looking up a little at the beam
  tipB: cam3([-0.35, 1.12, 3.0], [-0.7, 1.3, 0], 44, { range: 1.8 }),
  notWeak: cam3([4.4, 1.35, -1.75], [7.3, 1.25, -2.1], 34, { range: 0.8, dof: 3 }),   // the seated hero right, the calendar left
  nowA: cam3([-1.0, 1.12, 2.1], [-1.21, 1.12, 0.25], 34, { range: 1.0 }),
  nowB: cam3([-1.05, 1.1, 1.8], [-1.21, 1.12, 0.25], 32, { range: 1.0 }),
};

// ---------- 5. views ----------
VIEW('m_compare', (t, V) => {       // the whole scale, slow push; the beam rocks on "two sides", the cost pan pulses red on "cost ... here and now"
  const T = p14_T(); let c = S3D.push(P14_C.compare, V.u, 0.16); c = S3D.pulse(c, t, T.here, 0.05);
  const pg = t < T.cost ? 0 : 0.7 * Math.exp(-2.2 * (t - T.cost)) * (t < T.here ? 1 : 1 + 0.6 * Math.exp(-6 * (t - T.here)));
  p14_room(t, c, { leftGlow: pg, checkCertain: false, checkUncertain: false });
});
VIEW('m_certain', (t, V) => {       // hold on the heavy left pan ('certain' writes, red ✗), truck right along the beam to the far string ('uncertain', amber ?)
  const T = p14_T(), A = P14_C.certainA, B = P14_C.certainB;
  const c = S3D.keys(t, [[V.t, A], [T.glide0, S3D.push(A, 1, 0.06)], [T.glide1, B], [V.t1, S3D.push(B, 1, 0.07)]]);
  p14_room(t, c, { checkCertain: t < T.glide0, checkUncertain: false, unc: t > T.glide1 - 0.4, farLit: 0.85 * ease(clamp((t - T.glide0) / 0.6)) });
});
VIEW('m_sit', (t, V) => {           // home: the hero at the desk, side-eye left, then sits down to the laptop; the camera cranes down with him
  const T = p14_T(), c = S3D.keys(t, [[V.t, P14_C.sitA], [T.sit + 0.45, P14_C.sitB], [V.t1, P14_C.sitC]]);
  p14_home(t, c);
});
VIEW('m_tip', (t, V) => {           // low crash zoom on the beam; the beam slams down to cost on "tips"; SHAKE 2 of 3
  const T = p14_T(); let c = S3D.keys(t, [[V.t, P14_C.tipA], [V.t1, P14_C.tipB]]);
  c = S3D.crash(c, t, T.slam - 0.16, 1.75, 0.22); c = S3D.shake(c, t, T.slam, 0.07);
  p14_room(t, c, { checkCertain: false, checkUncertain: false, noCertain: true });   // close on the beam: the wall words are out of this frame
});
VIEW('m_not_weak', (t, V) => {      // home: upright and calm; 'weak' writes on the calendar, red strike + ✗ on "weak"; rack focus hero -> calendar -> hero
  const T = p14_T(), C = P14_C.notWeak, dH = 2.07, dC = 3.26;
  const f = t < T.because - 0.1 ? S3D.rack(t, T.not - 0.1, 0.35, dH, dC) : S3D.rack(t, T.because - 0.1, 0.35, dC, dH);
  p14_home(t, { ...S3D.push(C, V.u, 0.12), focus: f });
});
VIEW('m_now', (t, V) => {           // close on the left pan: its weights glow faintly; 'cost ✗' moves aside, 'right now' writes on
  const c = S3D.keys(t, [[V.t, P14_C.nowA], [V.t1, P14_C.nowB]]);
  p14_room(t, c, { leftFace: null, checkCertain: false, checkUncertain: false, front: () => p14_nowFace(t) });
});

SHOT('p14', {
  plan(S) {
    const T = p14_T();
    sfx(T.two + 0.02, 'metal-tap-pin', 0.18);               // the beam rocks
    sfx(T.certain - 0.05, 'chalk-word', 0.22);             // 'certain' chalked
    // swoosh cut 10 Dec: sfx(T.glide0 + 0.1, 'short-wind-swoosh', 0.18);         // the glide right
    sfx(T.uncertain - 0.05, 'chalk-word', 0.22);           // 'uncertain' chalked
    sfx(T.sit - 0.05, 'wood-hard-hit', 0.18);               // he drops onto the chair
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.slam - 0.18, 'quick-swoosh-accent', 0.4);         // the crash zoom
    sfx(T.slam, 'impact-big', 0.7); sfx(T.slam + 0.02, 'metal-plate-drop', 0.35);   // the beam slams to cost
    sfx(T.not - 0.05, 'chalk-word', 0.2);                  // 'weak' chalked
    sfx(T.strike, 'chalk-line', 0.3);                      // the red strike
    sfx(T.rightNow - 0.05, 'chalk-phrase', 0.22);            // 'right now' chalked
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
