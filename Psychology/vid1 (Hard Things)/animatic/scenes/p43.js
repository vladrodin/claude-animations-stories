// p43 (paragraph 43): "Keep your finished work where you can see it: the stack of drafts, the log of every workout. And before you
// start, name who it's for."
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function per place (p43_room,
// p43_home) shared by its views, chalk arriving on its words.
// Views: h5_tower (room, medium front-on on the reward pan: page-shaped weights drop onto the stack on "finished", "work", "see", "it";
// a slow crane up with the stack) -> h5_stack (home desk corner insert: the drafts pile grows a page on "stack" and on "drafts"; a whip
// pan on "the log" to the workout log on the hall wall, its last row of tallies chalks on "every workout", green check) -> h5_who (front-on
// close on the board over the desk, p40's lines as they were: 'who it's for' amber ? writes on "And before you start"; a name
// scribble writes itself on beneath on "name", no hand: DRAW pass 8 Dec).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p43_t = null;
function p43_T() {
  if (p43_t) return p43_t;
  const sh = TL.shots.find(s => s.id === 'p43'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, keep: w('Keep'), finished: w('finished'), work: w('work'), see: w('see'), it: w('it'),
    stack: w('stack'), drafts: w('drafts'), log: w('log'), every: w('every'), workout: w('workout'), and: w('And'), before: w('before'),
    start: w('start'), name: w('name'), who: w('who') };
  T.pages = [T.finished, T.work, T.see, Math.max(T.see + 0.2, T.it)];      // h5_tower: a page weight lands on each
  T.whip = T.log - 0.2;                                                        // h5_stack: the whip to the hall log
  return (p43_t = T);
}

// ---------- 2. the room (one world function of t): the ledger after p42 ----------
// cost pan as p36/p37 left it; reward pan: p37's tally sliver, p42's 'a reason' weight (lit), then the finished pages stack on it
const P43_LEFT = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false },
  { label: 'fail', s: 0.4, size: 32, hook: false }, { label: 'strain', s: 0.4, size: 28, mark: '✗', markCol: RED }];   // = P37_LEFT
// DRAW pass 8 Dec: the loads sit side by side on the pan floor (no sign-on-a-pole): 'a reason' (p42's light block, dark chalk inside its face,
// label size 20 = the size the slab is built to fit), p37's tally sliver standing back right, and the finished pages as tied bundles of
// paper that stack flush on each other in the pan (page edges on the faces, two dark straps), one landing on each word.
const P43_REASON = { label: 'a reason', s: 0.6, size: 20, glow: 0.45, hook: false, key: 'p43reason' };
const P43_TALLY = { shape: 'tally', s: 0.48, hook: false, key: 'p43tally' };
const P43_BW = 0.26, P43_BH = 0.055, P43_BD = 0.2, P43_BJ = [[0.004, 0.05], [-0.006, -0.04], [0.007, 0.06], [-0.003, -0.03]];
const P43_TIP0 = -0.45;                       // each bundle lifts the cost side a hair (still tipped to cost: p46 starts tipped)
function p43_landed(t) { return p43_T().pages.filter(x => t >= x).length; }
function p43_tip(t) {
  const T = p43_T(); let tip = P43_TIP0;
  T.pages.forEach(x => { const d = t - x; if (d > 0) tip += 0.035 * (1 - Math.exp(-d * 7)) + 0.018 * Math.exp(-d * 5) * Math.sin(d * 18); });
  return tip;
}
function p43_bundle(i) {                      // a tied bundle of finished pages (pooled; bottom centre at its position)
  const S = ROOM.S || S3D.cur, id = 'p43bundle' + i;
  return S3D.pool(S, id, () => { const g = S3D.group([0, 0, 0]), P = { parent: g, idg: id };
    S3D.box(P43_BW, P43_BH, P43_BD, '#B4B0A8', [0, P43_BH / 2, 0], P);
    for (let k = 1; k < 5; k++) { const y = P43_BH * k / 5;                                                   // page edges, front and both ends
      S3D.box(P43_BW * 0.94, 0.0025, 0.002, '#77746E', [0, y, P43_BD / 2 + 0.001], P);
      for (const sx of [-1, 1]) S3D.box(0.002, 0.0025, P43_BD * 0.94, '#77746E', [sx * (P43_BW / 2 + 0.001), y, 0], P); }
    for (const sx of [-1, 1]) S3D.box(0.03, P43_BH + 0.004, P43_BD + 0.006, '#5A5B60', [sx * P43_BW * 0.28, P43_BH / 2, 0], P);   // the straps
    return g; });
}
function p43_loads(t) {
  const T = p43_T(), [x0, y0] = ROOM.pans(p43_tip(t)).R.p, k = p43_landed(t);
  ROOM.weight([x0 - 0.22, y0, 0.06], P43_REASON.s, P43_REASON);
  ROOM.weight([x0 + 0.36, y0, -0.2], P43_TALLY.s, P43_TALLY);
  for (let i = 0; i < T.pages.length; i++) { const b = p43_bundle(i), j = P43_BJ[i]; let y = y0 + i * P43_BH;
    if (i > k) { b.position.set(0, -5, 0); continue; }
    if (i === k) { const d = (t - (T.pages[k] - 0.24)) / 0.24; if (d < 0) { b.position.set(0, -5, 0); continue; } y += 0.3 * (1 - easeIn(clamp(d))); }   // drops onto the top
    b.position.set(x0 + 0.1 + j[0], y, 0.02); b.rotation.set(0, j[1], 0); }
}
function p43_room(t, cam) {
  PLACES.room(t, { cam, window: 1, dial: false, tip: p43_tip(t), left: P43_LEFT, right: [], rightFace: { text: 'reward', mark: '✓', col: GREEN }, rightGlow: 0.3, farDim: 1,
    clock: 12 + 4 / 60, rack: { used: 5 }, props: () => p43_loads(t) });
}

// ---------- 3. home (one world function of t): desk corner drafts, the hall's workout log, the board over the desk ----------
const P43_DESKPOOL = [5.6, 1.3, -0.55], P43_LOGPOOL = [0.3, 1.9, -2.2], P43_BOARDPOOL = [6.7, 2.2, -1.0];   // = P40_POOL
const P43_D0 = 10;                            // p40 ends with ten drafts; one more on "stack", one more on "drafts"
function p43_drafts(t) { const T = p43_T(); return P43_D0 + (t >= T.stack + 0.2 ? 1 : 0) + (t >= T.drafts + 0.2 ? 1 : 0); }
function p43_newPage(t) {                     // the next draft slides in from the hero's side and drops onto the pile (a real page, not a pop)
  const T = p43_T(), n = p43_drafts(t); if (n >= P43_D0 + 2) return; const t1 = n === P43_D0 ? T.stack + 0.2 : T.drafts + 0.2, d = (t - (t1 - 0.4)) / 0.4;
  const pg = S3D.pool(HOME.S, 'p43page', () => S3D.box(0.3, 0.007, 0.22, '#8E8B85', [0, 0, 0], { idg: 'p43page' }));
  if (d < 0) { pg.position.set(0, -5, 0); return; }
  const u = easeOut(clamp(d)), y = 0.75 + 0.004 + n * 0.008;
  pg.position.set(5.83 + 0.35 * (1 - u), y + 0.12 * Math.sin(Math.PI * Math.min(1, d * 0.9)) * (1 - u) + 0.002, -0.4 - 0.25 * (1 - u)); pg.rotation.set(0, 0.3 * (1 - u), 0);
  return pg;
}
// the top sheet of the pile carries grey typed lines (so the pile reads as written drafts); it rides on the falling page while it drops
function p43_sheetTex() { return canvasTex('p43-sheet', 256, 192, (q, w, h) => { q.fillStyle = '#B4B0A8'; q.fillRect(0, 0, w, h); q.fillStyle = '#6E6B66';
  q.fillRect(w * 0.12, h * 0.1, w * 0.45, h * 0.05); for (let i = 0; i < 9; i++) q.fillRect(w * 0.12, h * (0.24 + i * 0.075), w * (0.76 - (i % 3 === 2 ? 0.25 : 0.04 * (i % 2))), h * 0.03); }); }
function p43_topSheet(t, pg) {
  const sh = S3D.pool(HOME.S, 'p43sheet', () => S3D.plane(0.28, 0.2, '#ffffff', [0, 0, 0], { rot: [-Math.PI / 2, 0, 0], map: p43_sheetTex(), noInk: true }));
  if (pg && pg.position.y > 0) { sh.position.set(pg.position.x, pg.position.y + 0.0045, pg.position.z); sh.rotation.set(-Math.PI / 2, 0, pg.rotation.y); return; }
  const n = p43_drafts(t); sh.position.set(5.83, 0.754 + (n - 1) * 0.008 + 0.004, -0.4); sh.rotation.set(-Math.PI / 2, 0, 0);
}
function p43_board() {                        // p40's board exactly (same calls, sizes and spots), fully written
  HOME.tally('board', 0.43, 0.24, 0.14, 5, CN.chalkW, { name: 'p40 tally' });
  HOME.text('board', 'let the work pile up,', 0.5, 0.5, 0.11, { align: 'center', name: 'p40 line1' });
  HOME.text('board', 'and give it a purpose', 0.5, 0.76, 0.11, { align: 'center', key: 'purpose', under: true, name: 'p40 line2' });
}
// 'who it's for' (amber ?) in the free top-right corner of the board, the name scribble beneath it
const P43_WHO = { u: 0.775, v: 0.16, m: 0.068 }, P43_SCR = { u0: 0.66, u1: 0.86, v: 0.295, amp: 0.028 };
function p43_scribblePts(sf) {                // a looping cursive scribble (no real name), screen px along the board
  const pts = []; for (let i = 0; i <= 60; i++) { const s = i / 60, u = P43_SCR.u0 + (P43_SCR.u1 - P43_SCR.u0) * s - 0.012 * Math.sin(s * Math.PI * 9),
    v = P43_SCR.v + (P43_SCR.amp / 0.68) * (Math.sin(s * Math.PI * 9) * (0.6 + 0.4 * Math.sin(s * 5)) - (s < 0.12 ? 0.9 * (0.12 - s) / 0.12 : 0));
    pts.push(sf.at(u, v)); }
  return pts;
}
function p43_who(t) {
  const T = p43_T();
  HOME.text('board', "who it's for", P43_WHO.u, P43_WHO.v, P43_WHO.m, { align: 'center', col: AMBER, mark: '?', markCol: AMBER, t0: T.and + 0.06,
    dur: Math.max(0.6, T.start + 0.3 - T.and), name: 'p43 who' });
  HOME.write('board', () => { const sf = HOME.surf.board; if (!sf) return; const pts = p43_scribblePts(sf), r = Math.max(2.5, sf.size(0.006));
    chalkLine(pts, r, CN.chalkW, { t0: T.name, dur: 0.5, name: 'p43 name' });
    // DRAW pass 8 Dec: no hand (the old pinch read as a raised finger); the name writes itself on, a bright chalk head and a little dust ride the stroke
    const d = (t - T.name) / 0.5; if (d <= 0 || d >= 1) return; const q = pts[Math.round(d * 60)];
    X.save(); X.fillStyle = CN.chalkW; X.globalAlpha = 0.9; X.beginPath(); X.arc(q[0], q[1], r * 0.9, 0, Math.PI * 2); X.fill();
    X.globalAlpha = 0.35; for (let i = 0; i < 4; i++) { const a = i * 1.7 + t * 9; X.fillRect(q[0] + Math.cos(a) * r * 3, q[1] + Math.sin(a) * r * 3 + i, r * 0.6, r * 0.6); }
    X.restore(); });
}
function p43_log(t) {                         // the workout log: a title, two full rows, the third row chalks on "every workout", green check
  const T = p43_T();
  HOME.text('log', 'workouts', 0.5, 0.15, 0.04, { align: 'center', name: 'p43 log title' });
  HOME.tally('log', 0.18, 0.36, 0.06, 5, CN.chalkW, { name: 'p43 log r1' });
  HOME.tally('log', 0.18, 0.54, 0.06, 5, CN.chalkW, { name: 'p43 log r2' });
  HOME.tally('log', 0.18, 0.72, 0.06, 4, CN.chalkW, { t0: T.every - 0.05, per: 0.12, name: 'p43 log r3' });
  HOME.mark('log', '✓', 0.7, 0.72, 0.06, GREEN, { t0: T.workout + 0.2, dur: 0.2, name: 'p43 log check' });
}
function p43_home(t, cam, o = {}) {
  const hall = o.area === 'hall';
  PLACES.home(t, { area: o.area || 'desk', cam, lamp: 0.75, screen: 0.8, sticky: true, drafts: p43_drafts(t), log: true,
    behind: () => { const P = hall ? P43_LOGPOOL : o.board ? P43_BOARDPOOL : P43_DESKPOOL;
      S3D.light(HOME.S, 'L2', { p: P, c: RGB('#E9DFCB', (hall ? 0.45 : o.board ? 0.6 : 0.8) * buzz(t, 17)), r: 2.2 }); if (o.page) p43_topSheet(t, p43_newPage(t)); },
    front: () => { if (o.board) { HOME.calChalk(t, { weak: true }); p43_board(); p43_who(t); } if (hall) p43_log(t); } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P43_PR = ROOM.pans(-0.4).R.p;           // the reward pan's load floor (world m)
const P43_C = {
  // DRAW pass 8 Dec: from front-right, looking a little left, so the back wall behind the stack is the plain wall behind the scale
  // (the peg rack's chalk, right of the scale, stays just off frame right)
  towerA: cam3([P43_PR[0] + 0.66, P43_PR[1] + 0.24, 2.15], [P43_PR[0] - 0.22, P43_PR[1] + 0.07, 0], 31, { range: 1.5 }),
  towerB: cam3([P43_PR[0] + 0.58, P43_PR[1] + 0.28, 2.04], [P43_PR[0] - 0.2, P43_PR[1] + 0.09, 0], 31, { range: 1.4 }),   // push in and rise a hair with the stack (plate stays whole)
  // the drafts pile in front, the laptop's lid and the lit desk lamp behind it: the hero's desk (FIX 8 Dec)
  deskA: cam3([4.85, 1.2, 0.35], [5.84, 0.86, -0.85], 34, { range: 1.2 }),
  deskB: cam3([5.0, 1.1, 0.18], [5.84, 0.84, -0.8], 32, { range: 1.1 }),     // glide down and in as it grows
  logA: cam3([0.27, 1.42, -1.8], [0.25, 1.39, -3.0], 25, { range: 1.0 }),     // the workout log on the hall wall, square on
  whoA: cam3([5.9, 1.92, -1.2], [7.57, 1.92, -1.2], 35, { range: 1.0 }),     // the board over the desk, front-on, whole board
  whoB: cam3([5.98, 1.93, -1.17], [7.57, 1.94, -1.17], 35, { range: 1.0 }),   // a slow push, a hair toward the top-right corner as the name goes on
};

// ---------- 5. views ----------
VIEW('h5_tower', (t, V) => {          // the reward pan; finished pages drop onto the stack on "finished", "work", "see", "it"; crane up with it
  const T = p43_T(); let c = S3D.keys(t, [[V.t, P43_C.towerA], [V.t1, P43_C.towerB]]);
  c = S3D.pulse(c, t, T.see, 0.03);
  p43_room(t, c);
});
VIEW('h5_stack', (t, V) => {          // the drafts pile grows on "stack" / "drafts"; whip pan to the hall's workout log on "the log", tallies on "every workout"
  const T = p43_T(), a = S3D.keys(t, [[V.t, P43_C.deskA], [T.whip, P43_C.deskB]]), b = S3D.push(P43_C.logA, clamp((t - T.whip) / (V.t1 - T.whip)), 0.08);
  const c = S3D.whip(a, b, t, T.whip, 0.3), hall = t >= T.whip + 0.15;
  p43_home(t, c, { area: hall ? 'hall' : 'desk', page: !hall });
});
VIEW('h5_who', (t, V) => {            // the board: 'who it's for' amber ? on "And before you start"; his hand scribbles a name beneath on "name"
  const T = p43_T(), c = S3D.keys(t, [[V.t, P43_C.whoA], [T.name - 0.1, S3D.push(P43_C.whoA, 1, 0.02)], [V.t1, P43_C.whoB]]);
  p43_home(t, c, { board: true });
});

SHOT('p43', {
  plan(S) {
    const T = p43_T();
    T.pages.forEach((x, i) => sfx(x, 'paper-flick', 0.14 + 0.02 * (i % 2)));   // each page weight lands on the stack
    sfx(T.stack + 0.15, 'paper-slide', 0.16);                 // a draft slides onto the pile
    sfx(T.drafts + 0.15, 'paper-slide', 0.14);
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.whip, 'quick-swoosh-accent', 0.16);                 // the whip pan to the hall
    sfx(T.every - 0.05, 'chalk-tick', 0.16);                 // the last row of tallies
    sfx(T.and + 0.06, 'chalk-phrase', 0.2);                    // 'who it's for' chalks on
    sfx(T.name, 'chalk-line', 0.2);                          // the name scribble
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
