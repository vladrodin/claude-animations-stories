// p40 (paragraph 40): "Five. Let the work pile up, and give it a purpose."   (tip five of five; the board over the desk is its board)
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js and the tip-title pattern of p35: word times from the engine,
// one world function (p40_home), chalk arriving on its words.
// View: h5_title (home desk end, medium, front-on to the board over the desk; the hero types at the desk below it, the laptop's back to
// us, the calendar at the left edge, the window right): the camera glides in from the window side and squares up; on "Five." five
// tally strokes chalk onto the board (a gate of five, zoom pulse); "let the work pile up," writes on, and on "pile up" the drafts on
// the desk corner (screen-right) stack up page by page while he side-eyes them; "and give it a purpose" writes under it, 'purpose'
// green underlined (the reward), a small pulse on it; a slow push holds on the finished board.

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p40_t = null;
function p40_T() {
  if (p40_t) return p40_t;
  const sh = TL.shots.find(s => s.id === 'p40'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, five: w('Five'), let: w('Let'), pile: w('pile'), up: w('up'), and: w('and'), give: w('give'),
    purpose: w('purpose') };
  return (p40_t = T);
}

// ---------- 2. home desk end (one world function of t) ----------
const P40_POOL = [6.7, 2.2, -1.0];       // a modest local light on the board, above and in front of it (never in frame)
const P40_PILE = [5.9, 1.2, -0.5], P40_JL = [5.5, 1.1, -1.55];   // modest local pools: drafts corner, jar
const P40_D0 = 2, P40_D1 = 10;             // drafts on the desk corner: before / after "pile up"
function p40_drafts(t) {
  const T = p40_T(), per = Math.max(0.06, (T.and - 0.05 - T.pile) / (P40_D1 - P40_D0));
  return t < T.pile ? P40_D0 : Math.min(P40_D1, P40_D0 + 1 + Math.floor((t - T.pile) / per));
}
function p40_board(t) {                     // five tallies top, then the two lines on their words
  const T = p40_T();
  HOME.tally('board', 0.43, 0.24, 0.14, 5, CN.chalkW, { t0: T.five - 0.02, per: 0.09, name: 'p40 tally' });
  HOME.text('board', 'let the work pile up,', 0.5, 0.5, 0.11, { align: 'center', t0: T.let - 0.04,
    dur: Math.max(0.6, T.and - 0.1 - T.let), name: 'p40 line1' });
  HOME.text('board', 'and give it a purpose', 0.5, 0.76, 0.11, { align: 'center', t0: T.and - 0.02,
    dur: Math.max(0.6, T.purpose + 0.45 - T.and), key: 'purpose', under: true, name: 'p40 line2' });
}
function p40_hero(t) {                      // typing; side-eyes the pile as it grows, back to the screen on "give it a purpose"
  const T = p40_T(), look = t < T.pile ? 0 : t < T.give ? 0.6 : 0.1;
  return S3D.person('hero', HERO, HOME.at.seat.p, { t, pose: 'typing', tap: t > T.pile && t < T.give ? 0 : 4, look,
    lookY: t > T.pile && t < T.give ? 0.1 : 0.3, brow: 0.5, lid: 0.5 });
}
// p39's end state, copied exactly (packs/p39.notes.md "Ended"): the jar of 17 pebbles by the lamp, the calendar tallies in Friday's row
const P40_J = [5.80, 0.75, -1.92], P40_JR = 0.06, P40_JH = 0.15;      // = p39's P39_J / P39_JR / P39_JH
function p40_jar() {                                                    // p39's jar after its drop: 16 pebbles + the dropped one on the pile
  const S = HOME.S, g = S3D.pool(S, 'p40 jar', () => { const g = S3D.group([0, 0, 0]);
    S3D.cyl(P40_JR, P40_JR, 0.006, '#5E6268', [0, 0.003, 0], { parent: g, seg: 28, idg: 'p40jarB' });
    for (let i = 0; i < 16; i++) { const a = i * 2.4, r = (i < 7 ? 0.04 : 0.024) * (0.6 + 0.4 * rnd(i + 3)), y = 0.01 + (i < 7 ? 0 : i < 13 ? 0.014 : 0.026) + 0.004 * rnd(i);
      const m = S3D.sphere(0.012 + 0.005 * rnd(i + 9), ['#7A7771', '#8E8B85', '#6A6863', '#9D9990'][i % 4], [Math.cos(a) * r, y, Math.sin(a) * r], { parent: g, seg: 12, idg: 'p40peb' + i });
      m.scale.set(1.2, 0.58, 1.05); }
    const d = S3D.sphere(0.014, '#9D9990', [0, 0.05, 0.005], { parent: g, seg: 12, idg: 'p40drop' }); d.scale.set(1.2, 0.6, 1.0); d.rotation.z = 0.6;
    S3D.contactShadow(0, 0.001, 0, 0.17, 0.17, 0.55);
    return g; });
  g.position.set(...P40_J);
}
function p40_glass() {                                                  // the jar's glass, drawn as p39_glass draws it
  const J = P40_J, ring = (y, n = 28) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pts.push(S3D.toScreen([J[0] + Math.cos(a) * P40_JR, y, J[2] + Math.sin(a) * P40_JR])); } return pts; };
  const top = ring(J[1] + P40_JH), bot = ring(J[1] + 0.004);
  if (top.some(p => !p || p[2] <= 0.05)) return;
  const k = S3D.ppm(J), lw = Math.max(1.5, 0.0028 * k);
  const ext = pts => { let l = pts[0], r = pts[0]; for (const p of pts) { if (p[0] < l[0]) l = p; if (p[0] > r[0]) r = p; } return [l, r]; };
  const [tl, tr] = ext(top), [bl, br] = ext(bot);
  X.save();
  X.beginPath(); X.moveTo(tl[0], tl[1]); X.lineTo(bl[0], bl[1]); X.lineTo(br[0], br[1]); X.lineTo(tr[0], tr[1]); X.closePath();
  X.fillStyle = 'rgba(190,200,206,0.07)'; X.fill();
  X.strokeStyle = 'rgba(214,218,220,0.5)'; X.lineWidth = lw; X.lineCap = 'round';
  X.beginPath(); X.moveTo(tl[0], tl[1]); X.lineTo(bl[0], bl[1]); X.moveTo(tr[0], tr[1]); X.lineTo(br[0], br[1]); X.stroke();
  X.beginPath(); top.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.closePath(); X.strokeStyle = 'rgba(222,225,226,0.62)'; X.lineWidth = lw * 1.3; X.stroke();
  X.beginPath(); bot.filter(p => p[1] >= (bl[1] + br[1]) / 2 - 1).sort((a, b) => a[0] - b[0]).forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.strokeStyle = 'rgba(214,218,220,0.4)'; X.lineWidth = lw; X.stroke();
  X.restore();
}
function p40_calTally(sf) {                                             // p39's tallies, fully drawn: Mon 2, Tue 3, Wed 4, Thu 3, Fri 5 in the ring
  const a = faceA(sf); if (a <= 0) return;
  for (const [c, n] of [[0, 2], [1, 3], [2, 4], [3, 3], [4, 5]]) {
    const [x, y] = sf.at((c + 0.5) / 7, 2.55 / 5);
    X.save(); X.globalAlpha = a; chalkTally(x, y, sf.size(0.06), n, CN.chalkW, { surface: sf, per: 0.09, name: 'p40 cal' + c }); X.restore(); }
}
function p40_home(t, cam) {
  PLACES.home(t, { area: 'desk', cam, lamp: 0.75, lid: 1, lines: 0.6, screen: 0.8, sticky: true, drafts: p40_drafts(t), props: () => p40_jar(),
    behind: () => { S3D.light(HOME.S, 'L2', { p: P40_POOL, c: RGB('#E9DFCB', 0.6 * buzz(t, 17)), r: 2.2 }); S3D.light(HOME.S, 'L3', { p: P40_PILE, c: RGB('#F0E6D2', 0.95), r: 1.5 });
      S3D.light(HOME.S, 'G', { p: P40_JL, c: RGB('#F0E6D2', 0.8), r: 1.2 }); p40_hero(t); },
    front: () => { HOME.calChalk(t, { weak: true, more: p40_calTally }); p40_board(t); p40_glass(); } });
}

// ---------- 3. cameras (metres; looking down the flat at the end wall, level) ----------
const P40_C = {
  glideA: cam3([3.4, 1.62, 0.0], [7.6, 1.4, -1.1], 40, { range: 3.2 }),      // from the window side: board, hero, drafts corner
  squareB: cam3([3.6, 1.58, -0.9], [7.6, 1.24, -0.9], 40, { range: 3.0 }),     // "Five.": squared up: calendar, board, hero under it, drafts right
};

// ---------- 4. the view ----------
VIEW('h5_title', (t, V) => {         // glide in and square up to the board; five strokes on "Five.", the title on its words
  const T = p40_T();
  let c = S3D.keys(t, [[V.t, P40_C.glideA], [T.five + 0.4, P40_C.squareB], [V.t1, S3D.push(P40_C.squareB, 1, 0.06)]]);
  c = S3D.pulse(c, t, T.five, 0.05);
  c = S3D.pulse(c, t, T.purpose, 0.025);
  p40_home(t, c);
});

SHOT('p40', {
  plan(S) {
    const T = p40_T();
    // swoosh cut 10 Dec: sfx(T.t0 + 0.02, 'short-wind-swoosh', 0.1);              // the glide in
    sfx(T.five, 'chalk-tick', 0.16);                          // the five tally strokes
    sfx(T.let - 0.02, 'chalk-phrase', 0.2);                     // the first line chalking on
    sfx(T.pile, 'papers-moving', 0.22);                        // the drafts pile up
    sfx(T.and - 0.02, 'chalk-phrase', 0.18);                    // the second line
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
