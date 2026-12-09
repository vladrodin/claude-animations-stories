// p14 (paragraph 14, the verdict): "Now compare the two sides. The cost is here and now, and it's certain. The payoff is distant and
// uncertain. That's why, when you sit down to the hard thing, the scale tips toward the cost. Not because you're weak. Because the scale
// gives the most weight to what it can feel right now."
// PILOT for the room scenes (7 Dec 2026): one world function of t per place (p14_room, p14_home) shared by every view of it, the room
// state from the CONTINUITY ledger (scale tipped to cost, left pan loaded, right pan empty, window lit, string off right, dial and peg
// rack OFF), framings from ROOM.at.* / HOME.at.* (or ROOM.pans(tip) when the beam is tipped), chalk arriving on its words.
// Views: m_compare (wide, push) -> m_certain (medium, glide right: 'certain' red ✗ -> 'uncertain' amber ?) -> m_sit (home, the hero
// sits down) -> m_tip (crash zoom low on the beam, SLAM + SHAKE 2 of 3) -> m_not_weak (home, calendar 'weak' red strike) -> m_now (close
// on the left pan: weights glow, 'cost ✗' slides aside, 'right now' writes on).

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
  T.strike = T.weak + 0.08;                      // 'weak' writes on "Not" (view start), the red strike lands on "weak" (>= 0.8 s later)
  T.aside = T.rightNow - 0.32;                   // 'cost ✗' slides aside just before 'right now' writes
  return (p14_t = T);
}

// ---------- 2. the room (one world function of t) ----------
const P14_TIP0 = -0.55, P14_TIP1 = -1.0;          // negative tip = LEFT (cost) pan down; p13 leaves it at -0.55, the slam takes it to -1
const P14_LOAD = [{ shape: 'dark', label: 'everything else', s: 0.6, h: 70, size: 22, hook: false }, { label: 'strain', s: 0.33, hook: false }, { label: 'boredom', s: 0.33, hook: false }, { label: 'fail', s: 0.3 }];
const P14_NEUT = '236,232,223';
function p14_tip(t) {
  const T = p14_T(); let tip = P14_TIP0;
  const r = t - T.two; if (r > 0) tip += 0.05 * Math.sin(13 * r) * Math.exp(-4 * r);          // "compare the two sides": the beam rocks once
  const d = t - T.slam; if (d > 0) tip = lerp(P14_TIP0, P14_TIP1, spring(d * 1.4));          // the slam (overshoots, settles)
  else if (d > -0.12) tip = lerp(P14_TIP0, P14_TIP0 - 0.06, easeIn((d + 0.12) / 0.12));      // starts falling a hair before the word
  return tip;
}
function p14_glow(t) { const T = p14_T(); return t < T.feel0 ? 0 : 0.9 * easeOut(clamp((t - T.feel0) / 0.8)); }
function p14_left(t) { const g = p14_glow(t); return P14_LOAD.map(w => g > 0 ? { ...w, glow: g, glowCol: P14_NEUT } : w); }
// back-wall chalk: p13's 'later' as a faint smudge; 'certain' (red ✗) above the left pan; 'uncertain' (amber ?) at the right end
function p14_wall(t, o) {
  const T = p14_T(), L = ROOM.surf.wallL, R = ROOM.surf.wallR;
  chalkText(R, 'later', R.x0 + 50, R.y0 + 46, 30, { align: 'left', wipe: [0, 0.01], check: false, name: 'p14 later' });
  chalkText(L, 'certain', L.x1 - 170, L.y0 + 112, 40, { align: 'center', col: RED, mark: '✗', markCol: RED, t0: T.certain - 0.05, name: 'p14 certain', check: o.checkCertain ?? true });
  chalkText({ x0: 1560, x1: 1910, y0: 470, y1: 620 }, 'uncertain', 1745, 568, 26, { align: 'center', col: AMBER, mark: '?', markCol: AMBER, t0: T.uncertain - 0.05, name: 'p14 uncertain', check: o.checkUncertain ?? true });
}
// the far rewards: three small dim weights hanging off the string where it leaves into the dark (report, dumbbell, stamped exam)
function p14_far(t) {
  const pts = ROOM.at.stringPts; if (!pts) return;
  [[8, 'report'], [12, 'dumbbell'], [16, 'exam']].forEach(([i, shape], j) => { const q = pts[i], hang = 26 + j * 12, s = 0.24, sw = Math.sin(t * 0.8 + j) * 2;
    line(q[0], q[1], q[0] + sw, q[1] + hang, 1.2, 'rgba(200,196,188,0.45)');
    X.save(); X.globalAlpha = 0.5; ROOM.weight(q[0] + sw, q[1] + hang + (shape === 'dumbbell' ? 44 : 82) * s, s, { shape, hook: false }); X.restore(); });
}
// chalk dust knocked off the left pan by the slam
function p14_dust(t) {
  const T = p14_T(), d = t - T.slam; if (d <= 0 || d > 0.9) return; const L = ROOM.pans(p14_tip(t)).L;
  for (let i = 0; i < 16; i++) { const x = L.x + (rnd(i + 3) - 0.5) * L.w * 1.15 + (rnd(i + 9) - 0.5) * 60 * d, y = L.rimY + L.d * rnd(i + 5) - (20 + 70 * rnd(i + 7)) * d + 50 * d * d;
    X.fillStyle = `rgba(200,196,188,${0.55 * (1 - d / 0.9)})`; X.fillRect(x, y, 3, 3); }
}
// the left pan face in m_now: 'cost ✗' (as roomScale draws it) slides aside and shrinks, 'right now' writes on beside it
function p14_nowFace(t) {
  const T = p14_T(), F = ROOM.pans(p14_tip(t)).L.face, u = ease(clamp((t - T.aside) / 0.3)), cx = (F.x0 + F.x1) / 2, cy = (F.y0 + F.y1) / 2;
  const sz = lerp(24, 17, u), wc = chalkLayout('cost', sz, {}).W0, x = lerp(cx - 14 - wc / 2, F.x0 + 10, u);
  const b = chalkText(F, 'cost', x, cy + 0.26 * sz, sz, { align: 'left', col: RED, name: 'p14 face cost' });
  chalkMark('✗', b.x1 + 18 * sz / 24, (b.y0 + b.y1) / 2, 22 * sz / 24, RED, { check: false });
  chalkText(F, 'right now', F.x1 - 12, cy + 0.26 * 21, 21, { align: 'right', col: CN.chalkW, t0: T.rightNow - 0.05, name: 'p14 right now' });
}
function p14_room(t, o = {}) {
  PLACES.room(t, { window: 1, dial: false, tip: p14_tip(t), left: p14_left(t), right: [], leftGlow: o.leftGlow, leftFace: o.leftFace, rightFace: { text: 'reward', mark: '✓', col: GREEN, check: o.checkReward ?? true },
    back: () => p14_wall(t, o), front: () => { p14_far(t); p14_dust(t); if (o.front) o.front(); } });
}

// ---------- 3. home (one world function of t): the desk, the calendar with its old chalk, the hero sitting down ----------
function p14_calendar(t) {
  const T = p14_T(), C = HOME.surf.calendar, w = C.x1 - C.x0, h = C.y1 - C.y0, fr = HOME.calCell(4, 1);
  chalkText(C, 'report', C.x0 + 0.5 * w, fr[1] - 0.04 * h, 0.13 * w, { align: 'center', wipe: [0, 0.01], check: false, name: 'p14 report' });   // wiped at p03
  chalkMark('ring', fr[0], fr[1], h / 5, CN.chalk, { w: w / 7 * 1.25, h: h / 5 * 1.1, check: false });                                      // the Friday ring
  const sz = 0.17 * w, b = chalkText(C, 'weak', C.x0 + 0.4 * w, C.y0 + 0.86 * h, sz, { align: 'center', t0: T.not - 0.05, name: 'p14 weak' });
  if (t >= T.strike) { chalkMark('strike', (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2 + 2, sz * 0.5, RED, { w: b.x1 - b.x0 + 10, t0: T.strike, dur: 0.18 });
    chalkMark('✗', b.x1 + 0.12 * w, (b.y0 + b.y1) / 2, sz * 0.8, RED, { t0: T.strike + 0.12, dur: 0.2 }); }
}
function p14_hero(t) {
  const T = p14_T(), a = HOME.at.seat, sitting = t >= T.not;
  const look = sitting ? (t > T.weak - 0.05 && t < T.because - 0.1 ? -0.7 : 0) : (t < T.when ? -0.4 : 0);   // side-eye left at the pull; then at 'weak'
  const lookY = sitting ? 0 : (t > T.hard ? 0.45 : 0);
  return HERO({ t, x: a.x, y: a.y, s: a.s, pose: sitting ? 'sit' : [[T.t0, 'stand'], [T.sit - 0.12, 'sit']], blend: 0.45, look, lookY,
    brow: sitting ? 'flat' : (t > T.hard ? 0.4 : 'flat'), lid: sitting ? 0.42 : 0.5, light: -1 });
}
function p14_home(t) { PLACES.home(t, { area: 'desk', props: () => p14_calendar(t), behind: () => p14_hero(t) }); }

// ---------- 4. framings ----------
function p14_panCam(z, dy = 0) { const L = ROOM.pans(P14_TIP1).L; return camAt(L.x, L.rimY + dy, z); }
const P14_F = {
  compare: () => { const c = ROOM.at.scale.cam; return [[c[0] * 0.96, c[1], c[2] + 0.01], [c[0] * 1.03, c[1] - 0.012, c[2]]]; },
  // level glide at beam height: the reward pan passes whole through mid-frame and leaves left; ends on the far string (pan out of frame)
  certain: () => [camAt(600, 400, 2.0), camAt(1625, 605, 3.2), camAt(1632, 608, 3.3)],
  sit: () => { const c = HOME.at.seat.cam; return [[c[0] * 0.95, c[1], c[2] - 0.012], [c[0] * 1.02, c[1], c[2] + 0.012], [c[0] * 1.04, c[1], c[2] + 0.012]]; },
  tip: () => [camAt(820, 410, 1.6), camAt(800, 410, 1.8), camAt(760, 402, 2.65), camAt(760, 406, 2.75)],
  notWeak: () => { const cx = (HOME.at.calendar.x + HOME.at.seat.x) / 2, cy = HOME.at.calendar.y + 30; return [camAt(cx + 40, cy, 1.9), camAt(cx - 30, cy, 1.95)]; },
  now: () => [p14_panCam(3.0, -20), p14_panCam(3.25, -24)],
};

// ---------- 5. views ----------
VIEW('m_compare', (t, V) => {       // the whole scale; the beam rocks on "two sides", the cost pan pulses on "cost ... here and now"
  const T = p14_T(), F = P14_F.compare(); camPath(t, [[V.t, ...F[0]], [V.t1, ...F[1]]]);
  const pg = t < T.cost ? 0 : 0.7 * Math.exp(-2.2 * (t - T.cost)) * (t < T.here ? 1 : 1 + 0.6 * Math.exp(-6 * (t - T.here)));
  p14_room(t, { leftGlow: pg, checkCertain: false, checkUncertain: false });
});
VIEW('m_certain', (t, V) => {       // hold on the heavy left pan ('certain' writes, red ✗), glide right to the far string ('uncertain', amber ?)
  const T = p14_T(), F = P14_F.certain();
  if (t < T.glide1) {   // one eased sweep: level at beam height while the reward pan crosses whole mid-frame, dropping to the string only after it
    const u = ease(clamp((t - T.glide0) / (T.glide1 - T.glide0))), A = F[0], B = F[1];
    cam(lerp(A[0], B[0], u), lerp(A[1], B[1], u), A[2] + (B[2] - A[2]) * Math.pow(u, 2.5));
  } else camPath(t, [[T.glide1, ...F[1]], [V.t1, ...F[2]]]);
  p14_room(t, { checkCertain: t < T.glide0, checkUncertain: t > T.glide1, checkReward: false });
});
VIEW('m_sit', (t, V) => {           // home: the hero at the desk, side-eye left, then sits down to the laptop (blank page)
  const T = p14_T(), F = P14_F.sit(); camPath(t, [[V.t, ...F[0]], [T.sit + 0.4, ...F[1]], [V.t1, ...F[2]]]);
  p14_home(t);
});
VIEW('m_tip', (t, V) => {           // crash zoom low on the beam; the beam slams down to cost on "tips"; SHAKE 2 of 3
  const T = p14_T(), F = P14_F.tip(), [sx, sy] = shake(t - T.slam, 26);
  camPath(t, [[V.t, ...F[0]], [T.slam - 0.16, ...F[1]], [T.slam + 0.04, ...F[2]], [V.t1, ...F[3]]], sx, sy);
  p14_room(t, { checkCertain: true, checkUncertain: false, checkReward: false });   // a crash zoom past the reward pan
});
VIEW('m_not_weak', (t, V) => {      // home: upright and calm; 'weak' writes on the calendar, red strike + ✗ on "weak"; he glances at it
  const F = P14_F.notWeak(); camPath(t, [[V.t, ...F[0]], [V.t1, ...F[1]]]);
  p14_home(t);
});
VIEW('m_now', (t, V) => {           // close on the left pan: its weights glow faintly; 'cost ✗' moves aside, 'right now' writes on
  const F = P14_F.now(); camPath(t, [[V.t, ...F[0]], [V.t1, ...F[1]]]);
  p14_room(t, { leftFace: null, checkCertain: false, checkUncertain: false, front: () => p14_nowFace(t) });
});

SHOT('p14', {
  plan(S) {
    const T = p14_T();
    sfx(T.two + 0.02, 'metal-tap-pin', 0.18);               // the beam rocks
    sfx(T.certain - 0.05, 'pen-writing', 0.22);             // 'certain' chalked
    sfx(T.glide0 + 0.1, 'short-wind-swoosh', 0.18);         // the glide right
    sfx(T.uncertain - 0.05, 'pen-writing', 0.22);           // 'uncertain' chalked
    sfx(T.sit - 0.05, 'wood-hard-hit', 0.18);               // he drops onto the chair
    sfx(T.slam - 0.18, 'quick-swoosh-accent', 0.4);         // the crash zoom
    sfx(T.slam, 'impact-big', 0.7); sfx(T.slam + 0.02, 'metal-plate-drop', 0.35);   // the beam slams to cost
    sfx(T.not - 0.05, 'pen-writing', 0.2);                  // 'weak' chalked
    sfx(T.strike, 'pen-signing', 0.3);                      // the red strike
    sfx(T.rightNow - 0.05, 'pen-writing', 0.22);            // 'right now' chalked
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
