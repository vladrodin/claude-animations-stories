// p21 (paragraph 21, the study): "Researchers have tested it directly. They paid some people for trying hard, not for getting things
// right. Others got money too, but at random. Later, the payments stopped, and everyone knew it. The people paid for effort still chose
// harder tasks than the others. Their willpower hadn't grown. They had learned to value the effort itself."
// 3D sketch (8 Dec 2026), built on the p14 pilot's structure: word times from the engine (p21_T), one world function for the lab
// (p21_lab) shared by every view, chalk through the place's write helpers, arriving on its words.
// The study's two tables = row 1 of the lab hall (z -2), LEFT half = paid at random, RIGHT half = paid for effort (screen direction:
// the hard thing / reward on the RIGHT). rows: 2, so the far row is gone and the end wall (doors + board) reads behind them.
// Over each table a coin hopper hangs on a wire from the ceiling over a tray on the table edge by the aisle; coins drop on strain
// (right) or at odd moments (left). A rolling chalkboard at the right end of the effort table carries the chalk battery (3 of 4 bars,
// 'willpower' writes on its word in t_value; it pulses on "grown" and stays the same size: unchanged).
// Views: t_tables (eye-level glide over both tables) -> t_coin_effort (CU, right table: strain -> coin, eraser scrubs; slow push) ->
// t_coin_random (CU, left table: coins drop while he idles; truck + slight dutch) -> t_trays_gone (high wide: hoppers + trays lift away,
// zoom down the hall to the board: 'payments stopped') -> t_harder_door (front-on to the doors: they stand, walk; 'harder' over the right
// door; follow dolly) -> t_value (medium, slow push: one of them at a big puzzle, calm; battery unchanged; green ✓ by his hands).

// ---------- 1. word times (asked of the engine) ----------
let p21_t = null;
function p21_T() {
  if (p21_t) return p21_t;
  const sh = TL.shots.find(s => s.id === 'p21'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, researchers: w('Researchers'), tested: w('tested'), directly: w('directly'), paid: w('paid some'),
    trying: w('trying'), hard: w('hard'), not: w('not for'), getting: w('getting'), right: w('right'), others: w('Others got'), money: w('money'),
    but: w('but at'), random: w('random'), later: w('Later'), payments: w('payments'), stopped: w('stopped'), knew: w('knew'),
    people: w('The people paid'), harder: w('harder'), their: w('Their'), will: w('willpower'), grown: w('grown'), learned: w('learned'),
    effort2: w('effort itself') };
  T.lift = T.payments - 0.1;                       // hoppers + trays rise away
  T.zoom0 = T.stopped + 0.7; T.zoom1 = T.zoom0 + 0.6; // zoom down the hall to the board
  T.pstop = T.zoom0 + 0.25;                          // 'payments stopped' writes during the zoom
  // coin landings (the coin falls 0.3 s before): RIGHT = on each strain; LEFT = odd moments
  T.CE = [T.tested + 0.05, T.directly + 0.5, T.trying + 0.15, T.hard + 0.22, T.getting + 0.12, T.right + 0.2, T.later + 0.15];
  T.CR = [T.researchers + 0.15, T.paid - 0.25, T.money + 0.1, T.random - 0.2, T.random + 0.45];
  return (p21_t = T);
}

// ---------- 2. layout ----------
const P21_Z = LAB_ROWS[1], P21_SEATZ = LAB_ROWS[1] - 0.74;          // table centre z -2; people sit at z -2.74 facing us
const P21_R = [{ x: 0.8, hair: 'crop', top: '#3A3B41' }, { x: 1.55, hair: 'bun', top: '#44454B' }, { x: 2.2, hair: 'side', top: '#36373D' }];
const P21_L = [{ x: -0.8, hair: 'cap', top: '#3E3F45' }, { x: -1.55, hair: 'side', top: '#404147' }, { x: -2.2, hair: 'bun', top: '#34353B' }];
const P21_HOP = { R: 0.53, L: -0.53 }, P21_HZ = -1.92, P21_HY = 0.95, P21_TY = 0.79;  // coin machine x per side, z, hopper bottom, tray floor (below the faces)
const P21_BRD = { x: 2.85, y: 1.35, z: -3.45, w: 0.65, h: 0.8, ry: -0.44 };   // turned toward the hall's middle so every view sees it square-ish                   // the rolling chalkboard (battery)
// door targets for the walk (t_harder_door): RIGHT = 'harder'
const P21_GO = { R: [[1.4, -7.4], [1.7, -6.9], [2.0, -7.3]], L: [null, [-1.3, -7.1], [-1.65, -6.85]] };   // L0 stays seated ("most" of the left table go left)
const P21_SHEET0 = [0.68, 0.763, P21_Z - 0.28];   // seat 0's sheet: at the back edge under his hands (t_coin_effort)
let p21_st = null;                                                                  // the t_value standee (for the ✓ at his hand)

const p21_bump = (t, t0, d) => { const g = t - t0; return g > 0 && g < d ? Math.sin(Math.PI * g / d) : 0; };
// the lift (8 Dec look pass): each machine + tray rises a hand, slides in over the empty aisle, then goes straight up there, so it never
// crosses a face in the high wide. Returns [x factor, rise m].
function p21_lift(t) { const T = p21_T(), u = clamp((t - T.lift) / 0.9);
  return [1 - 0.78 * ease(clamp(u / 0.4)), 0.12 * ease(clamp(u / 0.3)) + 2.6 * easeIn(clamp((u - 0.38) / 0.62))]; }
function p21_strain(t, list, sh = 0) { let s = 0; for (const tc of list) s = Math.max(s, p21_bump(t, tc + sh - 0.38, 0.5)); return s; }

// ---------- 3. props (before the render) ----------
function p21_paperTex() { return canvasTex('p21paper', 128, 96, (q, w, h) => { q.fillStyle = '#8F8B83'; q.fillRect(0, 0, w, h);
  q.strokeStyle = 'rgba(40,40,44,0.7)'; q.lineWidth = 1.5; for (let i = 0; i <= 4; i++) { q.beginPath(); q.moveTo(14 + i * 16, 12); q.lineTo(14 + i * 16, 76); q.stroke();
    q.beginPath(); q.moveTo(14, 12 + i * 16); q.lineTo(78, 12 + i * 16); q.stroke(); }
  q.lineWidth = 2; q.beginPath(); for (let i = 0; i < 7; i++) q.lineTo(90 + i * 4, 30 + (i % 2 ? 6 : -6)); q.stroke();
  q.fillStyle = 'rgba(60,60,64,0.35)'; q.fillRect(88, 52, 30, 16); }); }
function p21_props(t, o) {
  const S = LAB.S, T = p21_T(), mode = o.mode;
  if (o.lightAt) S3D.light(S, 'G2', { p: o.lightAt, c: [0.22, 0.23, 0.25], r: 2.0 });     // a modest local lift on the subject
  S3D.pool(S, 'p21desk', () => { const g = S3D.group([0, 0, 0]);                          // a puzzle sheet + a few cubes at every seat
    [...P21_R, ...P21_L].forEach((p, n) => { S3D.plane(0.3, 0.22, '#ffffff', n === 0 ? P21_SHEET0 : [p.x - 0.05, 0.763, P21_Z - 0.15], { rot: [-Math.PI / 2, 0, 0.12 * (n % 3 - 1)], map: p21_paperTex(), parent: g, idg: 'p21pp' + n });
      for (let k = 0; k < 3; k++) S3D.box(0.06, 0.06, 0.06, k % 2 ? '#86837C' : '#99958D', [p.x + 0.17 + (k === 2 ? 0.03 : k * 0.065), 0.79 + (k === 2 ? 0.06 : 0), P21_Z - 0.2], { parent: g, idg: 'p21cb' + n + k, rot: [0, 0.3 * k, 0] }); });
    return g; });
  S3D.pool(S, 'p21board', () => { const b = P21_BRD, g = S3D.group([b.x, 0, b.z], { rot: [0, b.ry, 0] }), nx = Math.sin(b.ry), nz = Math.cos(b.ry);   // the rolling chalkboard by the right table's end
    S3D.box(b.w + 0.06, b.h + 0.06, 0.04, '#4A4B51', [0, b.y, 0], { parent: g, idg: 'p21bf' });
    S3D.box(b.w, b.h, 0.02, '#ffffff', [0, b.y, 0.015], { parent: g, idg: 'p21bs', map: canvasTex('p21slate', 256, 320, (q, w, h) => { q.fillStyle = '#1B1C1F'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 3000, 0.06, 31); }) });
    for (const sx of [-1, 1]) { S3D.box(0.035, b.y - b.h / 2, 0.035, '#1E1F23', [sx * (b.w / 2 - 0.04), (b.y - b.h / 2) / 2, 0], { parent: g, idg: 'p21bl' });
      S3D.box(0.05, 0.03, 0.4, '#1E1F23', [sx * (b.w / 2 - 0.04), 0.015, 0], { parent: g, idg: 'p21bft' }); }
    S3D.contactShadow(0, 0, 0, b.w + 0.3, 0.6, 0.6, { parent: g });
    S3D.surface(S, 'p21batt', { c: [b.x + nx * 0.027, b.y, b.z + nz * 0.027], n: [nx, 0, nz], w: b.w - 0.07, h: b.h - 0.08 }); return g; });
  S3D.pool(S, 'p21sign', () => { const g = S3D.group([0, 0, 0]);                          // the wall over the right door takes 'harder'
    S3D.surface(S, 'p21sign', { c: [1.55, 2.55, -8.475], n: [0, 0, 1], w: 1.0, h: 0.4 }); return g; });
  if (mode === 'work' && t >= T.not) { const e = S3D.pool(S, 'p21erase', () => { const g = S3D.group(P21_SHEET0, { rot: [-Math.PI / 2, 0, -0.12] });
      S3D.plane(0.075, 0.042, '#8F8B83', [0.089, 0.041, 0.0015], { parent: g, idg: 'p21er', noInk: true }); return g; });
    e.children[0].scale.set(Math.max(0.02, clamp((t - T.not) / (T.later - T.not - 0.2))), 1, 1); }
  if (mode === 'value') S3D.pool(S, 'p21hard', () => { const g = S3D.group([P21_R[1].x + 0.2, 0.76, P21_Z - 0.18]);   // the hard task: a big cube puzzle
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) if (!(i === 2 && j === 2 && k === 1))
      S3D.box(0.058, 0.058, 0.058, (i + j + k) % 2 ? '#86837C' : '#ABA79F', [(i - 1) * 0.062, 0.031 + j * 0.062, (k - 0.5) * 0.062], { parent: g, idg: 'p21h' + i + j + k });
    return g; });
  // hoppers, trays, coins: until they are lifted away
  const [lx, dy] = p21_lift(t); if (dy >= 2.6 || mode === 'walk' || mode === 'value') return;
  for (const side of ['R', 'L']) { const x = P21_HOP[side] * lx, list = side === 'R' ? T.CE : T.CR;
    const hop = S3D.pool(S, 'p21hop' + side, () => { const g = S3D.group([0, 0, 0]);
      S3D.box(0.13, 0.08, 0.11, '#3A3B40', [0, 0.06, 0], { parent: g, idg: 'p21hb' + side });               // the hopper
      S3D.cyl(0.026, 0.016, 0.02, '#2A2B2F', [0, 0.01, 0], { parent: g, idg: 'p21hc' + side, seg: 12 });     // its spout
      const sx = side === 'R' ? -1 : 1; S3D.box(0.025, 0.2, 0.025, '#2A2B2F', [sx * 0.12, -0.06, -0.03], { parent: g, idg: 'p21hp' + side });   // the post
      S3D.box(0.11, 0.02, 0.02, '#2A2B2F', [sx * 0.075, 0.07, -0.03], { parent: g, idg: 'p21ha' + side }); return g; });
    hop.position.set(x, P21_HY + dy, P21_HZ);
    const tdy = dy, tray = S3D.pool(S, 'p21tray' + side, () => { const g = S3D.group([0, 0, 0]);
      S3D.box(0.22, 0.012, 0.16, '#6E6C68', [0, 0.006, 0], { parent: g, idg: 'p21tb' + side });
      for (const [w, d, px, pz] of [[0.22, 0.012, 0, -0.074], [0.22, 0.012, 0, 0.074], [0.012, 0.16, -0.104, 0], [0.012, 0.16, 0.104, 0]])
        S3D.box(w, 0.03, d, '#7C7A75', [px, 0.015, pz], { parent: g, idg: 'p21tr' + side });
      S3D.contactShadow(0, 0, 0, 0.32, 0.24, 0.5, { parent: g }); return g; });
    tray.position.set(x, 0.76 + tdy, P21_HZ);
    list.forEach((tc, k) => { if (t < tc - 0.18) return; const c = S3D.pool(S, 'p21coin' + side + k, () => S3D.cyl(0.022, 0.022, 0.006, '#8E8A82', [0, 0, 0], { seg: 16, idg: 'p21co' + side + k }));
      const ox = ((k % 3) - 1) * 0.055, oz = ((Math.floor(k / 3) % 2) - 0.5) * 0.06, oy = Math.floor(k / 6) * 0.007;
      if (t < tc) { const u = easeIn((t - tc + 0.18) / 0.18); c.position.set(x + ox * u, lerp(P21_HY - 0.01, P21_TY + oy, u), P21_HZ + oz * u); c.rotation.set(6 * u, 0, 3 * u); }
      else { const b = 0.012 * p21_bump(t, tc, 0.12); c.position.set(x + ox, P21_TY + oy + b + tdy, P21_HZ + oz); c.rotation.set(0, 0.7 * k, 0); } }); }
}

// ---------- 4. people (before the render) ----------
// The eraser (8 Dec, look pass): a block eraser held flat under the fingers (o.hold, drawn in design px), scrubbed side to side by two
// scene-local seated poses (copies of 'typing' with the right hand left / right; added under p21-only names, cast.js untouched).
HPOSE.p21scrubA = { ...HPOSE.typing, type: false, aR: [[364, 312], [404, 446], [292, 460]] };
HPOSE.p21scrubB = { ...HPOSE.typing, type: false, aR: [[364, 312], [418, 432], [350, 454]] };
HPOSE_HAND.set(HPOSE.p21scrubA, 'grip'); HPOSE_HAND.set(HPOSE.p21scrubB, 'grip');
function p21_eraser(x, y, k) {           // a pale block eraser held flat, its bottom on the sheet's back edge; a short dark sleeve band at one end
  const w = 86 * k, h = 30 * k; X.save(); X.translate(x - 8 * k, y + 4 * k); X.rotate(-0.05);
  X.fillStyle = '#C4C0B8'; X.strokeStyle = '#4A4B51'; X.lineWidth = 3 * k; X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 6 * k); X.fill(); X.stroke();
  X.fillStyle = '#5A5B61'; X.fillRect(w * 0.2, -h / 2 + 1.5 * k, w * 0.16, h - 3 * k);
  X.restore(); }
function p21_scrubPose(t0, t1) {         // typing until t0, then the hand swings left/right every 0.15 s (blend 0.14), typing again at t1
  const seq = [[0, 'typing']]; for (let t = t0, i = 0; t < t1; t += 0.15, i++) seq.push([t, i % 2 ? 'p21scrubB' : 'p21scrubA']); seq.push([t1, 'typing']); return seq; }
function p21_cast(t, o) {
  const T = p21_T(), mode = o.mode, base = { t, lid: 0.58, mouth: 0 };
  if (mode === 'value') {           // later: one of them at the big puzzle, calm; glances at the battery on "willpower"
    const p = P21_R[1], glance = t >= T.will && t < T.learned - 0.1;
    p21_st = S3D.person('p21_R1', OTHER, [p.x, 0, P21_SEATZ], { ...base, hair: p.hair, top: p.top, light: -1, pose: 'typing', tap: 2.2,
      look: glance ? 0.65 : 0, lookY: glance ? 0 : 0.6, lid: glance ? 0.45 : 0.6, brow: 0.1, mouth: 0.12, hand: { R: 'grip', L: 'rest' } });
    return;
  }
  const up = mode === 'work' ? clamp((t - T.lift - 0.05) / 0.3) * (1 - clamp((t - T.knew) / 0.4)) : 0;   // all look up as the hoppers lift
  const walk = (side, i, p, o2) => {            // t_harder_door: stand on "The people paid for effort", walk to a door (seen from behind)
    const ts = T.people + (side === 'R' ? 0.08 + 0.14 * i : 0.2 + 0.16 * i), ws = ts + 0.42, [gx, gz] = P21_GO[side][i];
    const dx = gx - p.x, dz = gz - P21_SEATZ, L = Math.hypot(dx, dz), u = clamp((t - ws) * 1.4 / L);
    const pos = [p.x + dx * u, 0, P21_SEATZ + dz * u], moving = t >= ws && u < 1;
    return { pos, o: { ...o2, pose: [[0, 'typing'], [ts, 'stand'], [ws, 'walk'], ...(u >= 1 ? [[ws + L / 1.4, 'stand']] : [])], walk: moving ? 2.3 : 0,
      back: t >= ws, lookY: t < ts ? 0.6 : 0, look: 0, teeth: false } };
  };
  P21_R.forEach((p, i) => {
    const s = i === 0 ? p21_strain(t, T.CE) : p21_strain(t, T.CE, 0.45 * i + 0.2), erase = i === 0 && t >= T.not - 0.1 && t < T.later;
    let oo = { ...base, hair: p.hair, top: p.top, light: -1, pose: i === 0 ? p21_scrubPose(T.not - 0.1, T.later) : 'typing', blend: i === 0 ? 0.14 : 0.4,
      tap: 3 + i, lookY: erase ? 0.9 : lerp(0.65, -0.55, up), look: -0.3 * up,
      brow: s > 0.3 ? 'frown' : 0.45, teeth: s > 0.35, lid: erase ? 0.7 : 0.62, lean: 0.07 * s, hold: erase ? { R: p21_eraser } : undefined }, pos = [p.x, 0, P21_SEATZ];
    if (mode === 'walk') { const w = walk('R', i, p, oo); pos = w.pos; oo = { ...oo, ...w.o, brow: 0.3, hold: undefined, blend: 0.4 }; }
    S3D.person('p21_R' + i, OTHER, pos, oo); });
  P21_L.forEach((p, i) => {
    let pose = i === 2 ? 'sitLookDown' : 'typing', look = 0.3 * up, lookY = lerp(0.6, -0.55, up), brow = 0.2;
    if (i === 0) { pose = [[0, 'typing'], [T.others - 0.45, 'sitChin'], [T.but, 'typing']];
      if (t >= T.others - 0.45 && t < T.but) { look = -0.45; lookY = 0; }
      if (t >= T.money + 0.05 && t < T.money + 0.75) { look = 0.75; lookY = 0.4; brow = 1.35; } }        // a coin lands while he idles: "huh"
    let oo = { ...base, hair: p.hair, top: p.top, light: 1, pose, tap: 2.5 + i * 0.7, look, lookY, brow, mouth: i === 0 && brow > 0.5 ? 0.1 : 0 }, pos = [p.x, 0, P21_SEATZ];
    if (mode === 'walk' && i === 0) oo = { ...oo, pose: 'sitChin', look: clamp((t - T.people - 0.3) / 0.4) * 0.6, lookY: 0.1, brow: 0.3 };   // stays, watches them go
    else if (mode === 'walk') { const w = walk('L', i, p, oo); pos = w.pos; oo = { ...oo, ...w.o, brow: 0.2 }; }
    S3D.person('p21_L' + i, OTHER, pos, oo); });
}

// ---------- 5. chalk (after the render) ----------
function p21_back(t, o) {          // the end board: 'payments stopped' (written in t_trays_gone, stays)
  const T = p21_T(); if (t < T.pstop) return;
  surfText(LAB.S, 'board', 'payments\nstopped', 0.5, 0.36, 0.15, { align: 'center', t0: T.pstop, dur: 0.75, name: 'p21 payments', check: o.mode === 'value' ? false : undefined });
}
function p21_front(t, o) {
  const T = p21_T(), S = LAB.S;
  LAB.write('p21batt', () => { const sf = S3D.surf(S, 'p21batt'), a = faceA(sf); if (!sf || a <= 0) return;      // the battery: 3 of 4 bars, unchanged
    const k = 1 + 0.1 * p21_bump(t, T.grown, 0.55), P = (u, v) => sf.at(0.47 + (u - 0.47) * k, 0.36 + (v - 0.36) * k), lw = Math.max(2, sf.size(0.012));
    chalkLine([P(0.14, 0.2), P(0.8, 0.2), P(0.8, 0.52), P(0.14, 0.52), P(0.14, 0.2)], lw, CN.chalk, { a, name: 'p21 batt' });
    chalkLine([P(0.8, 0.29), P(0.86, 0.29), P(0.86, 0.43), P(0.8, 0.43)], lw, CN.chalk, { a, name: 'p21 nub' });
    for (const u of [0.24, 0.39, 0.54]) chalkLine([P(u, 0.26), P(u, 0.46)], Math.max(3, sf.size(0.06)), CN.chalk, { a: a * 0.9, name: 'p21 bar' + u });
    if (t >= T.will - 0.05) surfText(S, 'p21batt', 'willpower', 0.47, 0.78, 0.085, { align: 'center', t0: T.will, dur: 0.45, name: 'p21 willpower' }); });
  if (t >= T.harder - 0.1) LAB.write('p21sign', () => surfText(S, 'p21sign', 'harder', 0.5, 0.55, 0.17, { align: 'center', t0: T.harder, dur: 0.4, name: 'p21 harder' }));
  if (o.mode === 'value' && p21_st && p21_st.hands && t >= T.effort2 - 0.05) {          // small green ✓ by his hands on "the effort itself"
    const h = p21_st.hands.R, sp = S3D.toScreen(h), ppm = S3D.ppm(h);
    const s = 0.09 * ppm; chalkMark("✓", clamp(sp[0] + 0.62 * ppm, 110 + s, 1810 - s), clamp(sp[1] + 0.325 * ppm, 70 + s, 960 - s), s, GREEN, { t0: T.effort2, dur: 0.3, name: "p21 check" });
  }
}

// ---------- 6. the lab (one world function of t) ----------
function p21_lab(t, cam, o = {}) {
  const T = p21_T(), dr = o.mode === 'walk' ? [0.75 * easeOut(clamp((t - T.harder - 0.75) / 0.6)), 0.75 * easeOut(clamp((t - T.harder - 0.35) / 0.6))] : [0, 0];
  PLACES.lab(t, { area: o.area || 'hall', cam, rows: 2, doors: dr, props: () => p21_props(t, o), cast: () => p21_cast(t, o),
    back: () => p21_back(t, o), front: () => p21_front(t, o) });
}

// ---------- 7. cameras ----------
const P21_C = {
  tabA: cam3([2.75, 1.28, -0.15], [0.0, 1.0, -3.45], 46, { range: 4 }),      // eye level from the front right: both tables in depth
  tabB: cam3([2.55, 1.36, -0.4], [0.15, 1.0, -3.35], 46, { range: 4 }),
  eff: cam3([0.45, 1.1, -0.45], [0.45, 1.0, -2.5], 22, { range: 1.0 }),        // CU: the right table's aisle seat, the tray beside him
  randA: cam3([-1.0, 1.12, -0.5], [-0.62, 1.0, -2.5], 22, { range: 1.0, roll: -2 }),    // from his far side: the machine sits clear right of his chin-hand
  randB: cam3([-1.12, 1.1, -0.45], [-0.64, 1.0, -2.5], 21, { range: 1.0, roll: -3.5 }),
  trA: cam3([0, 2.05, -0.1], [0, 1.15, -6.0], 56, { range: 4 }),              // high wide down the aisle, then the zoom to the board
  trB: cam3([0, 2.2, -0.2], [0, 1.2, -6.5], 54, { range: 4 }),
  trC: cam3([0, 2.45, -0.25], [0, 1.43, -8.5], 15, { range: 3 }),      // high enough that the aisle heads leave the frame early in the zoom
  trD: cam3([0, 2.42, -0.3], [0, 1.43, -8.5], 14, { range: 3 }),
  drA: cam3([0.05, 2.2, 0.8], [0, 0.9, -8.5], 54, { range: 5 }),             // front-on to the doors over the empty near row (seated people whole), then a follow
  drB: cam3([0.1, 2.1, 0.1], [0, 1.0, -8.5], 50, { range: 4 }),
  drC: cam3([0.05, 2.05, -0.3], [0.05, 0.6, -8.5], 46, { range: 3 }),    // stops short of the cap man: he stays seated at his table, lower left, watching
  val: cam3([1.05, 1.28, -1.0], [2.0, 0.93, -3.0], 34, { range: 1.4 }),         // medium: him at the big puzzle, the battery board right
};

// ---------- 8. views ----------
VIEW('t_tables', (t, V) => {       // the study hall: two long tables, people bent over puzzles; slow rising glide left to right
  const c = S3D.keys(t, [[V.t, P21_C.tabA], [V.t1, P21_C.tabB]]);
  p21_lab(t, c, { mode: 'work' });
});
VIEW('t_coin_effort', (t, V) => {  // CU right table: he strains, a coin drops into the tray each time; eraser scrubs on "not for getting things right"
  const T = p21_T(); let c = S3D.push(P21_C.eff, ease(V.u), 0.14); c = S3D.pulse(c, t, T.hard + 0.22, 0.03);
  p21_lab(t, c, { mode: 'work' });
});
VIEW('t_coin_random', (t, V) => {  // CU left table: coins drop at odd moments, while he idles (chin on hand), then while he works
  const c = S3D.keys(t, [[V.t, P21_C.randA], [V.t1, P21_C.randB]]);
  p21_lab(t, c, { mode: 'work' });
});
VIEW('t_trays_gone', (t, V) => {   // hoppers + trays lift away on "payments"; zoom down the hall: 'payments stopped' on the end board
  const T = p21_T(); const c = S3D.keys(t, [[V.t, P21_C.trA], [T.zoom0, P21_C.trB], [T.zoom1, P21_C.trC, 'out'], [V.t1, P21_C.trD]]);
  p21_lab(t, c, { mode: 'work' });
});
VIEW('t_harder_door', (t, V) => {  // front on to the doors: they stand and walk; 'harder' over the right door; the effort table goes right
  const T = p21_T(); let c = S3D.keys(t, [[V.t, P21_C.drA], [T.people + 0.5, P21_C.drB], [V.t1, P21_C.drC]]); c = S3D.pulse(c, t, T.harder, 0.035);
  p21_lab(t, c, { mode: 'walk', area: 'doors' });
});
VIEW('t_value', (t, V) => {        // later: one of them at the big puzzle, calm; battery unchanged; green ✓ by his hands on "the effort itself"
  const c = S3D.push(P21_C.val, ease(V.u), 0.1);
  p21_lab(t, c, { mode: 'value' });
});

SHOT('p21', {
  plan(S) {
    const T = p21_T();
    T.CE.forEach(tc => { const cu = tc > T.paid && tc < T.others; sfx(tc, 'coin-ding', cu ? 0.16 : 0.05); });        // each coin, louder in its close-up
    T.CR.forEach(tc => { const cu = tc > T.others && tc < T.later; sfx(tc, 'coin-ding', cu ? 0.15 : 0.05); });
    sfx(T.not, 'paper-slide', 0.1);                       // the eraser scrubs
    sfx(T.lift + 0.05, 'coins-handling', 0.12);           // trays lifted away
    // swoosh/sparkle cut 10 Dec (owner): sfx(T.zoom0, 'whoosh-fast', 0.1);                     // the zoom down the hall
    sfx(T.pstop, 'chalk-phrase', 0.2);                     // 'payments stopped'
    sfx(T.people + 0.1, 'paper-slide', 0.1);              // chairs back, they stand
    for (let i = 0; i < 6; i++) sfx(T.people + 0.6 + 0.43 * i, 'wood-porch-step', 0.05);
    sfx(T.harder, 'chalk-word', 0.18);                   // 'harder'
    sfx(T.harder + 0.4, 'creak-door-wind', 0.08);         // the doors open
    sfx(T.will, 'chalk-word', 0.16);                     // 'willpower'
    sfx(T.effort2, 'chalk-tick', 0.16);                  // the green ✓
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
