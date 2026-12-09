// p38 (paragraph 38, the trackers): "In studies where people kept track of how far they'd come, they reached their goals more often.
// It worked best when the record was written down, or shared. When workers kept diaries, the most common thing on their best days was
// progress, even a small step."
// 3D sketch (8 Dec 2026), built on the p14 / p21 structure: word times from the engine (p38_T), one world function for the lab (p38_lab)
// shared by every view, chalk through LAB.write / surfText, arriving on its words.
// The lab hall with only the near row of tables (rows: 1, behind the camera): three rolling chalkboards ("walls of their own chalk
// marks") stand in a row at z -5.2, each person standing at the LEFT of their board (so the right-hand reach writes on it). A chalk
// finish line crosses the hall floor at z -4.0, a small A-frame sign at its right end (screen direction: the goal on the RIGHT).
// Views: h4_trackers (eye-level glide, left to right: each adds a tally on "kept track", the step paths climb on "how far") ->
// h4_line (low medium, push: all three walk forward over the line; 'goals' + green ✓ on the sign on "goals") -> h4_shared (medium on
// two of them past the line, small orbit: one writes in a notebook on "written down", the other points back at his board on "shared",
// rack focus to the board) -> h4_diaries (night office = the lab rows with seated workers writing in diaries; glide + push toward the
// front worker, who looks up on "best days") -> h4_page (insert, front-on: his diary page lifted into frame by two hands; 'progress'
// with a green underline + ✓ on "progress", then 'a small step').

// ---------- 1. word times (asked of the engine) ----------
let p38_t = null;
function p38_T() {
  if (p38_t) return p38_t;
  const sh = TL.shots.find(s => s.id === 'p38'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, studies: w('studies'), people: w('people'), kept: w('kept track'), how: w('how far'), come: w('come'),
    reached: w('reached'), goals: w('goals'), often: w('often'), worked: w('worked'), best: w('best when'), record: w('record'),
    written: w('written'), shared: w('shared'), workers: w('workers'), diaries: w('diaries'), most: w('most'), best2: w('best days'),
    progress: w('progress'), even: w('even'), small: w('small'), step: w('step') };
  T.reach = [0, 1, 2].map(i => T.kept - 0.2 + 0.16 * i);      // each adds a tally (the stroke lands 0.3 s into the reach)
  T.walk = [0.06, 0, 0.12].map(d => T.reached - 0.32 + d);   // h4_line: they walk forward over the line
  return (p38_t = T);
}

// ---------- 2. layout ----------
const P38_BZ = -5.2, P38_SZ = -5.0, P38_LZ = -4.0;        // boards, where people stand, the floor line
const P38_B = [{ x: -1.55, n: 7, st: 2 }, { x: 0.55, n: 9, st: 3 }, { x: 2.6, n: 6, st: 2 }];   // board centre x, old tallies, old steps
const P38_P = [{ x: -2.17, hair: 'crop', top: '#3A3B41', to: [-1.25, -3.35] }, { x: -0.07, hair: 'bun', top: '#44454B', to: [0.5, -3.3] },
  { x: 1.98, hair: 'side', top: '#36373D', to: [1.45, -3.4] }];
const P38_BW = 1.0, P38_BH = 1.2, P38_BY = 1.25;            // board face size, centre height
const P38_SIGN = { x: 2.45, z: P38_LZ - 0.15, y: 0.8, w: 0.8, h: 0.5 };   // DRAW pass 8 Dec: bigger, left of the title-safe edge
const P38_DESK = { x: 0.8, z: LAB_ROWS[1] };                // the front worker (h4_diaries -> h4_page)
const P38_HAIR = ['crop', 'bun', 'cap', 'side'], P38_TOP = ['#3A3B41', '#44454B', '#36373D', '#3E3F45', '#404147', '#34353B'];
let p38_pgY = 1.2;                                          // the diary page's centre height this frame (h4_page)

// ---------- 3. props (before the render) ----------
function p38_slateTex() { return canvasTex('p38slate', 256, 300, (q, w, h) => { q.fillStyle = '#1B1C1F'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 3000, 0.06, 38); }); }
function p38_pageTex() { return canvasTex('p38page', 256, 330, (q, w, h) => { q.fillStyle = '#26272C'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 2500, 0.05, 39);
  q.strokeStyle = 'rgba(150,148,142,0.13)'; q.lineWidth = 1.5; for (let y = 40; y < h - 10; y += 22) { q.beginPath(); q.moveTo(20, y); q.lineTo(w - 12, y); q.stroke(); }
  q.fillStyle = 'rgba(120,118,112,0.5)'; for (let y = 14; y < h; y += 26) { q.beginPath(); q.arc(8, y, 3.2, 0, 7); q.fill(); } }); }
function p38_props(t, o) {
  const S = LAB.S, mode = o.mode;
  if (mode === 'track') {
    S3D.light(S, 'key', { p: [0.4, 2.85, -4.6], c: [1.25, 1.32, 1.39], r: 4.2 });            // the strip over the boards (row 1 is hidden)
    S3D.light(S, 'L3', { p: [1.5, 2.4, -3.3], c: [0.6, 0.63, 0.66], r: 3.4 });                // a faint spill on the floor line and the sign
    S3D.light(S, 'L2', { p: [-2.0, 2.3, -4.3], c: [0.42, 0.44, 0.47], r: 2.6 });              // a modest lift on the left board and P0
    S3D.pool(S, 'p38strip', () => { const g = S3D.group([0, 0, 0]);                          // its fixture, hung from the ceiling
      S3D.box(3.2, 0.07, 0.24, '#26272B', [0.5, 2.95, -4.6], { parent: g, idg: 'p38sh' });
      S3D.plane(3.1, 0.18, '#6E7276', [0.5, 2.913, -4.6], { rot: [Math.PI / 2, 0, 0], emit: true, noInk: true, parent: g });
      for (const sx of [-1, 1]) S3D.cyl(0.006, 0.006, 0.2, '#141518', [0.5 + sx * 1.2, 3.08, -4.6], { seg: 6, parent: g }); return g; });
    S3D.pool(S, 'p38boards', () => { const g = S3D.group([0, 0, 0]);                         // three rolling chalkboards
      P38_B.forEach((b, i) => { const y0 = P38_BY - P38_BH / 2;
        S3D.box(P38_BW + 0.06, P38_BH + 0.06, 0.04, '#4A4B51', [b.x, P38_BY, P38_BZ], { parent: g, idg: 'p38bf' + i });
        S3D.box(P38_BW, P38_BH, 0.02, '#ffffff', [b.x, P38_BY, P38_BZ + 0.015], { parent: g, idg: 'p38bs' + i, map: p38_slateTex() });
        for (const sx of [-1, 1]) { S3D.box(0.035, y0, 0.035, '#1E1F23', [b.x + sx * (P38_BW / 2 - 0.04), y0 / 2, P38_BZ], { parent: g, idg: 'p38bl' + i });
          S3D.box(0.05, 0.03, 0.42, '#1E1F23', [b.x + sx * (P38_BW / 2 - 0.04), 0.015, P38_BZ], { parent: g, idg: 'p38bft' + i }); }
        S3D.contactShadow(b.x, 0, P38_BZ, P38_BW + 0.3, 0.6, 0.6, { parent: g });
        S3D.surface(S, 'p38b' + i, { c: [b.x, P38_BY, P38_BZ + 0.027], n: [0, 0, 1], w: P38_BW - 0.07, h: P38_BH - 0.08 }); });
      return g; });
    S3D.pool(S, 'p38line', () => { const g = S3D.group([0, 0, 0]);                            // the chalk finish line on the floor + the sign
      S3D.plane(5.4, 0.05, '#9E9A92', [0.2, 0.004, P38_LZ], { rot: [-Math.PI / 2, 0, 0], noInk: true, parent: g });
      const s = P38_SIGN, ang = 0.22;
      S3D.box(s.w, s.h, 0.025, '#3A3B40', [s.x, s.y, s.z], { parent: g, idg: 'p38sg', rot: [-ang, 0, 0] });
      S3D.box(s.w - 0.05, s.h - 0.05, 0.01, '#ffffff', [s.x, s.y, s.z + 0.014], { parent: g, idg: 'p38sgs', rot: [-ang, 0, 0], map: p38_slateTex() });
      for (const sx of [-1, 1]) { S3D.box(0.025, s.y + s.h / 2, 0.025, '#1E1F23', [s.x + sx * (s.w / 2 - 0.03), (s.y + s.h / 2) / 2, s.z + 0.08], { parent: g, idg: 'p38sl', rot: [-ang, 0, 0] });
        S3D.box(0.025, s.y + s.h / 2, 0.025, '#1E1F23', [s.x + sx * (s.w / 2 - 0.03), (s.y + s.h / 2) / 2, s.z - 0.2], { parent: g, idg: 'p38sl2', rot: [ang, 0, 0] }); }
      S3D.contactShadow(s.x, 0, s.z - 0.05, s.w + 0.25, 0.55, 0.6, { parent: g });
      S3D.surface(S, 'p38sign', { c: [s.x, s.y, s.z + 0.021], n: [0, Math.sin(ang), Math.cos(ang)], w: s.w - 0.1, h: s.h - 0.09 }); return g; });
    return;
  }
  // office at night (h4_diaries, h4_page): a diary under every worker's hands; a modest lift on the front worker
  S3D.light(S, 'G2', { p: [P38_DESK.x, 1.85, P38_DESK.z + 0.35], c: [0.2, 0.21, 0.22], r: 1.8 });
  S3D.pool(S, 'p38diaries', () => { const g = S3D.group([0, 0, 0]);
    p38_workers().forEach((p, n) => { if (mode === 'page' && p.front) return;
      S3D.box(0.27, 0.014, 0.19, '#7E7B75', [p.x - 0.03, 0.767, p.tz - 0.12], { parent: g, idg: 'p38d' + n, rot: [0, 0.1 * ((n % 3) - 1), 0] });
      S3D.box(0.006, 0.016, 0.19, '#3A3B40', [p.x - 0.03, 0.775, p.tz - 0.12], { parent: g, idg: 'p38ds' + n, rot: [0, 0.1 * ((n % 3) - 1), 0] }); });
    return g; });
  if (mode === 'page') { const pg = S3D.pool(S, 'p38page', () => { const g = S3D.group([0, 0, 0]);
      S3D.plane(0.34, 0.44, '#ffffff', [0, 0, 0], { parent: g, map: p38_pageTex(), idg: 'p38pg' });
      S3D.box(0.35, 0.45, 0.012, '#3A3B40', [0, 0, -0.008], { parent: g, idg: 'p38pgb' });          // the diary's back cover
      S3D.surface(S, 'p38page', { obj: g, w: 0.28, h: 0.38, off: [0.012, 0, 0.003] }); return g; });
    pg.position.set(P38_DESK.x, p38_pgY, P38_DESK.z - 0.25);
    S3D.light(S, 'G2', { p: [P38_DESK.x - 0.2, p38_pgY + 0.45, P38_DESK.z + 0.45], c: [0.3, 0.31, 0.33], r: 1.5 }); }
}

// ---------- 4. people (before the render) ----------
function p38_walk(t, i) {            // h4_line: from beside the board forward over the floor line (1.4 m/s), then stand
  const T = p38_T(), p = P38_P[i], [gx, gz] = p.to, dx = gx - p.x, dz = gz - P38_SZ, L = Math.hypot(dx, dz), ws = T.walk[i];
  const u = clamp((t - ws) * 1.4 / L);
  return { pos: [p.x + dx * u, 0, P38_SZ + dz * u], moving: t >= ws && u < 1, seq: [[0, 'stand'], [ws, 'walk'], [ws + L / 1.4, 'stand']] };
}
function p38_scrawl(x0, x1, y, k, col, lw) {   // one handwritten line: a small wobble, not a ruler line
  if (x1 <= x0 + k) return; X.strokeStyle = col; X.lineWidth = lw; X.lineCap = 'round'; X.beginPath();
  for (let x = x0; x <= x1; x += 2 * k) X[x === x0 ? 'moveTo' : 'lineTo'](x, y + Math.sin(x / (3.1 * k)) * 1.4 * k + Math.sin(x / (1.3 * k)) * 0.6 * k); X.stroke();
}
// 12th chat DRAW: two local poses (design px, like p09 / p20): the notebook comes up to the CHEST (frame centre, in the light), head
// bowed to it; after "shared" the book is shut and held up in front of the chest in both hands, cover to us.
if (typeof HPOSE === 'object' && !HPOSE.p38write) {
  HPOSE.p38write = { ...HPOSE.hold, aR: [[364, 312], [404, 452], [336, 418]], aL: [[196, 312], [158, 452], [214, 436]], hd: [0, 22], faceY: 16, lookY: 1, lid: 0.74, fore: 42 };
  HPOSE.p38show = { ...HPOSE.hold, aR: [[364, 312], [404, 456], [334, 432]], aL: [[196, 312], [156, 456], [226, 432]], fore: 42 };
}
function p38_notebook(x, y, k, t) {  // o.hold.R ('p38write' pose): an OPEN paper notebook across both hands at the chest, pages tipped to us, ruled,
  const T = p38_T(), w = 184 * k, h = 112 * k, cx = x - 50 * k, cy = y + 4 * k, ins = 9 * k, n = clamp((t - T.written + 0.1) / 0.9) * 3;   // design px
  const top = cy - h / 2, bot = cy + h / 2, xl = y0 => cx - w / 2 + ins * (bot - y0) / h, xr = y0 => cx + w / 2 - ins * (bot - y0) / h;
  X.save(); X.lineJoin = 'round';
  castPoly([[xl(top) - 3 * k, top - 3 * k], [xr(top) + 3 * k, top - 3 * k], [xr(bot) + 4 * k, bot + 4 * k], [xl(bot) - 4 * k, bot + 4 * k]], '#3A3B40', 2.4 * k, '#1A1B1F');   // the cover
  for (const sd of [-1, 1]) {                                                                   // two pages, dipping to the spine
    const ox = sd < 0 ? xl : xr;
    castPoly([[ox(top), top], [cx, top + 4 * k], [cx, bot - 2 * k], [ox(bot), bot]], '#D9D5CC', 1.4 * k, '#6E6B65');
    for (let j = 1; j <= 6; j++) { const yy = top + j * h / 7.2 + 2 * k, xa = sd < 0 ? xl(yy) + 7 * k : cx + 6 * k, xb = sd < 0 ? cx - 6 * k : xr(yy) - 7 * k;
      X.strokeStyle = 'rgba(112,110,104,0.6)'; X.lineWidth = 1 * k; X.beginPath(); X.moveTo(xa, yy); X.lineTo(xb, yy); X.stroke(); }
  }
  X.strokeStyle = '#55565C'; X.lineWidth = 2 * k; X.beginPath(); X.moveTo(cx, top + 4 * k); X.lineTo(cx, bot - 2 * k); X.stroke();   // the spine
  for (let j = 0; j < 5; j++) { const yy = top + (j + 1) * h / 7.2 + 2 * k - 2.5 * k;                     // the left page: written before
    p38_scrawl(xl(yy) + 9 * k, cx - (10 + 14 * ((j * 7) % 3)) * k, yy, k, '#4A4B51', 1.7 * k); }
  for (let j = 0; j < 3; j++) { const f = clamp(n - j); if (f <= 0) break; const yy = top + (j + 1) * h / 7.2 + 2 * k - 2.5 * k;   // the right page: today's lines, on "written down"
    p38_scrawl(cx + 8 * k, cx + 8 * k + f * (j === 2 ? 40 : 66) * k, yy, k, '#3A3B40', 1.9 * k); }
  X.fillStyle = 'rgba(40,41,46,0.35)'; X.beginPath(); X.ellipse(x - 24 * k, y + 12 * k, 26 * k, 16 * k, -0.3, 0, 7); X.fill();   // the writing hand's shadow on the page: the off-white hand + dark pen stand out
  X.restore();
}
function p38_closedBook(x, y, k) {   // after "shared": the notebook SHUT, held up in front of the chest in both hands, cover to us:
  // a portrait book (one page of the open notebook: 92 x 112 design px), page block showing on the top and the right, spine on the left,
  // an elastic band down the right side. Lit mid grey with a pale outline, so it reads as a book on the dark sweater, not a phone.
  const cx = x - 54 * k, cy = y - 6 * k, w = 92 * k, h = 112 * k, d = 7 * k, l = cx - w / 2, r = cx + w / 2, tp = cy - h / 2, bt = cy + h / 2;
  X.save(); X.lineJoin = 'round';
  castPoly([[l + d, tp - d], [r + d, tp - d], [r + d, bt - d], [r, bt], [r, tp], [l, tp]], '#DAD6CD', 1.4 * k, '#6E6B65');   // the page block
  X.strokeStyle = 'rgba(110,107,101,0.7)'; X.lineWidth = 0.8 * k;
  for (let j = 1; j < 4; j++) { X.beginPath(); X.moveTo(r + j * d / 4, tp - j * d / 4); X.lineTo(r + j * d / 4, bt - j * d / 4); X.stroke();
    X.beginPath(); X.moveTo(l + j * d / 4, tp - j * d / 4); X.lineTo(r + j * d / 4, tp - j * d / 4); X.stroke(); }
  castPoly([[l, tp], [r, tp], [r, bt], [l, bt]], '#6A6B71', 2.6 * k, '#D2CEC6');                                            // the cover
  X.fillStyle = '#55565C'; X.fillRect(l + 1.3 * k, tp + 1.3 * k, 11 * k, h - 2.6 * k);                                      // the spine
  X.strokeStyle = '#D2CEC6'; X.lineWidth = 1.2 * k; X.beginPath(); X.moveTo(l + 12 * k, tp + 2 * k); X.lineTo(l + 12 * k, bt - 2 * k); X.stroke();
  X.fillStyle = '#1C1D21'; X.fillRect(r - 16 * k, tp - 1.5 * k, 5 * k, h + 3 * k);                                         // the elastic band
  X.strokeStyle = 'rgba(210,206,198,0.5)'; X.lineWidth = 0.8 * k; X.strokeRect(r - 16 * k, tp - 1.5 * k, 5 * k, h + 3 * k);
  X.restore();
}
function p38_cast(t, o) {
  const T = p38_T(), mode = o.mode;
  if (mode === 'track') {
    P38_P.forEach((p, i) => {
      const base = { t, hair: p.hair, top: p.top, light: 1, lid: 0.55, mouth: 0, blend: 0.3 };
      if (o.view === 'trackers') {            // beside their boards: reach up and add a tally on "kept track", then look at the climbing path
        const r0 = T.reach[i], reaching = t >= r0 && t < r0 + 0.75, after = t >= T.how - 0.1;
        S3D.person('p38_P' + i, OTHER, [p.x, 0, P38_SZ], { ...base, pose: [[0, 'stand'], [r0, 'reach'], [r0 + 0.75, 'stand']], hand: reaching ? { R: 'pinch' } : undefined,
          prop: reaching ? { R: 'pen' } : undefined, look: reaching || after ? 0.55 : 0.2, lookY: reaching ? -0.6 : after ? -0.15 : 0, brow: after ? 0.35 : 0.2 });
        return; }
      const w = p38_walk(t, i);
      if (o.view === 'line') {                // walk forward over the line, a small lift of the brows on "goals"
        S3D.person('p38_P' + i, OTHER, w.pos, { ...base, pose: w.seq, walk: w.moving ? 2.3 : 0, look: 0, lookY: 0.1, brow: t >= T.goals ? 0.5 : 0.25, mouth: t >= T.goals ? 0.15 : 0 });
        return; }
      // h4_shared: P1 (centre) writes in a notebook on "written down"; P2 (right) points back at his board on "shared"; P1 looks over
      if (i === 1) { const wr = t >= T.written - 0.35 && t < T.shared + 0.05, dn = t >= T.shared + 0.05;   // open notebook across both hands, pen in the right
        S3D.person('p38_P1', OTHER, w.pos, { ...base, pose: [[0, 'stand'], [T.written - 0.35, 'p38write'], [T.shared + 0.05, 'p38show']],
          hold: wr ? { R: p38_notebook } : dn ? { R: p38_closedBook } : undefined, prop: wr ? { R: 'pen' } : undefined,
          hand: wr ? { R: 'pinch', L: 'grip' } : dn ? 'grip' : undefined,
          look: t >= T.shared + 0.05 ? 0.7 : wr ? 0 : 0.45, lookY: wr ? 1 : -0.05, lid: wr ? 0.72 : 0.5, brow: 0.3, mouth: t >= T.shared + 0.4 ? 0.12 : 0 });
        return; }
      if (i === 2) { const tp = T.shared - 0.5, pt = t >= tp, f = clamp((t - tp) / 0.45) * 0.6;   // 12th chat: earlier, so the point is sharp before the rack   // the arm stops part way up the reach arc:
        // level with the shoulder, the finger on his board (behind him, right of him in both cameras), not up at the ceiling
        S3D.person('p38_P2', OTHER, w.pos, { ...base, pose: pt ? [[0, 'stand'], [t - f, 'reach']] : 'stand', blend: 1, hand: pt && f > 0.25 ? { R: 'point' } : undefined,
          look: pt ? 0.6 : -0.5, lookY: pt ? -0.35 : 0.15, brow: pt ? 0.5 : 0.25, mouth: pt ? 0.12 : 0 });
        return; }
      S3D.person('p38_P0', OTHER, w.pos, { ...base, pose: 'stand', look: 0.4 });
    });
    return;
  }
  // the night office: workers seated behind the tables writing in their diaries; the front one looks up on "best days"
  p38_workers().forEach((p, n) => { if (mode === 'page' && p.z > -4) return;   // the insert: only the far row, soft behind the page
    const up = p.front && t >= T.best2 - 0.15;
    S3D.person('p38_W' + n, OTHER, [p.x, 0, p.z], { t, hair: P38_HAIR[n % 4], top: P38_TOP[n % 6], light: p.x < 0 ? 1 : -1, pose: 'typing', tap: up ? 0 : 1.6 + 0.3 * (n % 4),
      prop: { R: 'pen' }, lookY: up ? 0.05 : 0.75, look: up ? -0.15 : 0, lid: up ? 0.48 : 0.66, brow: up ? 0.4 : 0.3, mouth: up ? 0.18 : 0 }); });
}
function p38_workers() {             // row 1 (z -2) six seats, row 2 (z -5) four seats; seat 3 of row 1 (x 0.8) = the front worker
  const out = [], xs = [-2.4, -1.6, -0.8, 0.8, 1.6, 2.4];
  xs.forEach((x, i) => out.push({ x, z: LAB_ROWS[1] - 0.74, tz: LAB_ROWS[1], front: i === 3 }));
  [0, 2, 3, 5].forEach(i => out.push({ x: xs[i], z: LAB_ROWS[2] - 0.74, tz: LAB_ROWS[2], front: false }));
  return out;
}

// ---------- 5. chalk (after the render) ----------
function p38_tally(P, u0, v0, n, tNew, lw, a, t, key) {     // n tallies in gates of five from u0; the last one writes at tNew
  const du = 0.042;
  for (let i = 0; i < n; i++) { const last = i === n - 1 && tNew != null; if (last && t < tNew) break;
    const g = Math.floor(i / 5), k = i % 5, x0 = u0, v = v0 + g * 0.17, o = { a, name: key + i, ...(last ? { t0: tNew, dur: 0.2 } : {}) };
    if (k < 4) chalkLine([P(x0 + k * du, v - 0.065), P(x0 + k * du + 0.004, v + 0.065)], lw, CN.chalk, o);
    else chalkLine([P(x0 - 0.025, v + 0.05), P(x0 + 3 * du + 0.025, v - 0.05)], lw, CN.chalk, o); }
}
function p38_path(P, st, tNew, lw, a, t, key) {            // a climbing step path: st old steps, one more + an arrowhead on "how far"
  const pts = [P(0.1, 0.9)]; let u = 0.1, v = 0.9;
  for (let k = 0; k < st; k++) { u += 0.15; pts.push(P(u, v)); v -= 0.11; pts.push(P(u, v)); }
  chalkLine(pts, lw, CN.chalk, { a, name: key + 'old' });
  if (t < tNew) return;
  const nu = u + 0.15, nv = v - 0.14;
  chalkLine([P(u, v), P(nu, v), P(nu, nv)], lw, CN.chalk, { a, name: key + 'new', t0: tNew, dur: 0.45 });
  chalkLine([P(nu - 0.035, nv + 0.05), P(nu, nv), P(nu + 0.035, nv + 0.05)], lw, CN.chalk, { a, name: key + 'head', t0: tNew + 0.45, dur: 0.15 });
}
function p38_front(t, o) {
  const T = p38_T(), S = LAB.S;
  if (o.mode === 'track') {
    P38_B.forEach((b, i) => LAB.write('p38b' + i, () => { const sf = S3D.surf(S, 'p38b' + i), a = faceA(sf); if (!sf || a <= 0) return;
      const P = (u, v) => sf.at(u, v), lw = Math.max(2, sf.size(0.013));
      p38_tally(P, 0.12, 0.17, b.n + 1, T.reach[i] + 0.3, lw, a, t, 'p38t' + i);
      p38_path(P, b.st, T.how + 0.12 * i, lw, a, t, 'p38p' + i); }));
    if (t >= T.goals - 0.1) LAB.write('p38sign', () => surfText(S, 'p38sign', 'goals', 0.42, 0.55, 0.11,
      { align: 'center', t0: T.goals - 0.05, dur: 0.35, mark: '✓', markCol: GREEN, name: 'p38 goals' }));
    return;
  }
  if (o.mode !== 'page') return;
  const sf = S3D.surf(S, 'p38page');
  if (sf && t >= T.progress - 0.05) surfText(S, 'p38page', 'progress', 0.42, 0.3, 0.042,
    { align: 'center', t0: T.progress, dur: 0.55, key: 'progress', keyCol: CN.chalk, under: true, mark: '✓', markCol: GREEN, name: 'p38 progress' });
  if (sf && t >= T.small - 0.25) surfText(S, 'p38page', 'a small step', 0.5, 0.66, 0.04, { align: 'center', t0: T.small - 0.2, dur: 0.6, name: 'p38 small step' });
  // two hands hold the page by its side edges, low: fingers BEHIND the page (clipped out where the page is), thumbs on the front
  const cx = P38_DESK.x, cy = p38_pgY, cz = P38_DESK.z - 0.25, U = 0.08 * S3D.ppm([cx, cy, cz]);
  const q = [[-0.175, 0.225], [0.175, 0.225], [0.175, -0.225], [-0.175, -0.225]].map(([dx, dy]) => S3D.toScreen([cx + dx, cy + dy, cz]));
  [-1, 1].forEach(sd => {
    const g = S3D.toScreen([cx + sd * 0.175, cy - 0.12, cz]), ang = -Math.PI / 2 - sd * 1.0, ts = -sd, ca = Math.cos(ang), sa = Math.sin(ang);
    const wx = g[0] - ca * 0.38 * U, wy = g[1] - sa * 0.38 * U, L = (x, y) => [wx + (x * ca - y * ts * sa) * U, wy + (x * sa + y * ts * ca) * U];
    X.save(); X.beginPath(); X.rect(-4000, -4000, 12000, 9000); X.moveTo(q[0][0], q[0][1]); q.slice(1).forEach(c => X.lineTo(c[0], c[1])); X.closePath(); X.clip('evenodd');
    HAND({ x: wx, y: wy, ang, size: U, thumb: ts, shape: 'rest', sleeve: 'fit', sleeveLen: 5, t, seed: sd > 0 ? 3 : 7 });
    X.restore();
    const A = L(0.3, 0.36), B = L(0.86, 0.5), lw = Math.max(1.6, U * 0.07), r = 0.125 * U;          // the thumb, lying on the page front
    X.save(); X.lineCap = 'round'; X.strokeStyle = CN.stone; X.lineWidth = 2 * r + 2 * lw; X.beginPath(); X.moveTo(A[0], A[1]); X.lineTo(B[0], B[1]); X.stroke();
    X.strokeStyle = CN.off; X.lineWidth = 2 * r; X.stroke();
    const n0 = L(0.76, 0.5), n1 = L(0.86, 0.57), n2 = L(0.87, 0.43); X.strokeStyle = CN.stone; X.lineWidth = lw * 0.6;   // the nail
    X.beginPath(); X.moveTo(n1[0], n1[1]); X.quadraticCurveTo(n0[0], n0[1], n2[0], n2[1]); X.stroke(); X.restore();
  });
}

// ---------- 6. the lab (one world function of t) ----------
function p38_lab(t, cam, o = {}) {
  const track = o.mode === 'track';
  PLACES.lab(t, { area: 'hall', cam, rows: track ? 1 : 3, strips: track ? 1 : 0.6, props: () => p38_props(t, o), cast: () => p38_cast(t, o), front: () => p38_front(t, o) });
}

// ---------- 7. cameras ----------
const P38_C = {
  trA: cam3([-0.7, 1.42, -0.2], [0.2, 1.12, -5.2], 46, { range: 3 }),        // eye level, the three boards in a row; glide right and rise
  trB: cam3([0.95, 1.62, -0.55], [0.5, 1.15, -5.2], 44, { range: 3 }),
  lnA: cam3([0.5, 0.98, -0.25], [0.4, 0.86, -4.2], 46, { range: 2.5 }),     // low medium: whole people walking at us over the line
  lnB: cam3([0.46, 0.96, -0.55], [0.41, 0.88, -4.0], 44, { range: 2.2 }),
  shA: cam3([1.5, 1.36, -1.15], [1.25, 1.2, -3.6], 36, { range: 1.2 }),       // medium on the pair past the line; small orbit left
  shB: cam3([0.85, 1.33, -1.3], [1.3, 1.22, -3.7], 36, { range: 1.2 }),
  dA: cam3([-1.3, 1.3, 0.3], [1.0, 1.0, -3.6], 46, { range: 4, haze: 0.15 }), // the night office from the LEFT (the file box at x 1.2 then sits right of him, clear); glide + push
  dB: cam3([-0.3, 1.24, -0.45], [0.85, 1.02, -2.9], 38, { range: 2 }),
  pgA: cam3([0.8, 1.19, -1.36], [0.8, 1.18, -2.25], 37, { range: 0.4, dof: 3 }), // insert, front on: the page
  pgB: cam3([0.8, 1.2, -1.46], [0.8, 1.2, -2.25], 37, { range: 0.4, dof: 3 }),
};

// ---------- 8. views ----------
VIEW('h4_trackers', (t, V) => {   // the lab hall: three people beside their chalkboards; a tally each on "kept track", the step paths climb on "how far"
  const c = S3D.keys(t, [[V.t, P38_C.trA], [V.t1, P38_C.trB]]);
  p38_lab(t, c, { mode: 'track', view: 'trackers' });
});
VIEW('h4_line', (t, V) => {       // they walk forward over the chalk line; 'goals' + green ✓ on the sign on "goals"
  const T = p38_T(); let c = S3D.keys(t, [[V.t, P38_C.lnA], [V.t1, P38_C.lnB]]); c = S3D.pulse(c, t, T.goals, 0.035);
  p38_lab(t, c, { mode: 'track', view: 'line' });
});
VIEW('h4_shared', (t, V) => {     // one writes in a notebook on "written down"; the other points back at his board on "shared" (rack focus to it)
  const T = p38_T(), c = S3D.keys(t, [[V.t, P38_C.shA], [V.t1, P38_C.shB]]);
  c.focus = S3D.rack(t, T.shared + 0.15, 0.4, 2.45, 4.3);   // 12th chat: the point lands sharp on "shared", then the board comes up
  p38_lab(t, c, { mode: 'track', view: 'shared' });
});
VIEW('h4_diaries', (t, V) => {    // the night office: workers write in diaries; glide + push to the front worker, he looks up on "best days"
  const c = S3D.keys(t, [[V.t, P38_C.dA], [V.t1, P38_C.dB]]);
  p38_lab(t, c, { mode: 'office' });
});
VIEW('h4_page', (t, V) => {       // insert: his diary page lifted into frame; 'progress' underlined + green ✓, then 'a small step'
  const T = p38_T(); p38_pgY = lerp(0.9, 1.2, easeOut(clamp((t - V.t) / 0.45)));
  let c = S3D.keys(t, [[V.t, P38_C.pgA], [V.t1, P38_C.pgB]]); c = S3D.pulse(c, t, T.progress + 0.3, 0.03);
  p38_lab(t, c, { mode: 'page' });
});

SHOT('p38', {
  plan(S) {
    const T = p38_T();
    T.reach.forEach((r, i) => sfx(r + 0.3, 'pen-writing', 0.1));          // a tally each
    sfx(T.how, 'pen-writing', 0.14);                                       // the step paths climb
    for (let i = 0; i < 4; i++) sfx(T.walk[1] + 0.2 + 0.36 * i, 'wood-porch-step', 0.05);
    sfx(T.goals, 'pen-signing', 0.16);                                     // 'goals' ✓
    sfx(T.written - 0.1, 'pen-writing', 0.12);                             // the notebook
    sfx(T.diaries, 'pen-writing', 0.06);                                   // the office pens
    sfx(T.t0 + (T.progress - T.t0) - 0.45, 'paper-page-big', 0.12);        // the page lifted into frame
    sfx(T.progress, 'pen-writing', 0.18);                                  // 'progress'
    sfx(T.progress + 0.5, 'pen-signing', 0.16);                            // green ✓
    sfx(T.small - 0.2, 'pen-writing', 0.12);                               // 'a small step'
  },
  amb: [{ name: 'suspense-ambience', gain: 0.06 }],
});
