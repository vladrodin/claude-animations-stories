// CHALK NOIR: the Psychology channel's look for the story kit's 2D canvas engine (7 Dec 2026), ported from the locked 3D look
// (2D/Psychology/STYLE.md, reference code style_lab/round4/mono_red_v3/mono_red_v3.js). Loads after @kit/js/core.js, instead of
// look_plain.js. Every function is a pure function of t (chalk functions take o.t, else CN.t, which every place sets each frame).
//
// LOOK = { bg, dim, font, chapter(t, t0, num, title), finish(t), chapterSound }   (the engine's contract)
//   chapter: the chapter title chalk-written in Kalam over the dimmed first view (no plate); finish: frame grain + a soft vignette.
// Cues (same names and signatures as look_plain; drawn in chalk, screen space; Hard Things uses none): placeCue, tagCue, counterCue,
//   bubbleCue, titleCue, nextCue, emphCue. Also person(o) (a chalk figure, = OTHER's build) for kit compatibility.
//
// PALETTE: CN.{void black graphite graphite2 wall slate counter grey stone chalk chalkW off top legs ink face}
// MEANING COLOURS (never alone: always with a mark or the word): RED '#C93B2C' (cost, wrong), GREEN '#45B898' (reward, right),
//   GREEN_HOT '#1FB07C' (the one punch word), AMBER '#E8BC5C' (open, a question). RED_SCREEN '#D23A2F' (red on a screen).
//
// THE CHALK TOOLKIT (world px, call after cam(); everything drawn as jittered chalk strokes with a dry grain, never glyph marks):
//   chalkText(surface, text, x, y, size, o) -> box {x0, y0, x1, y1}
//       Kalam, lowercase (o.keepCase keeps case), under 1 deg rotation (o.rot in deg overrides), slight per-word drift.
//       surface = {x0, y0, x1, y1} (world px, the board / wall / door it is written on) or null; '\n' = new line.
//       o.col (chalk white), o.key: word or [words] (or *word* in the text) drawn in o.keyCol (GREEN); o.under / o.strike: chalk
//       underline / strike the key words in o.markCol (= keyCol); o.mark: '✓'|'✗'|'?' after the last line in o.markCol;
//       o.align 'left'|'center'|'right' (x is that edge / the centre; y = the first line's baseline); o.wt 300|400|700; o.lh (1.25);
//       o.t0 / o.dur: write-on left to right, letter by letter (a chalk stroke reveal with dust at the tip, never a fade;
//       default dur = 0.075 s a letter); o.a (opacity, for old faded chalk); o.wipe = [t0, t1] wipes it to a grey smudge.
//   chalkMark(kind, x, y, s, col, o) -> box. kind '✓'|'✗'|'?'|'underline'|'strike'|'arrowUp'|'arrowDown'|'ring'|'dash' (amber ~ line);
//       (x, y) = centre, s = height (underline / strike / dash: o.w = length; ring: o.w x o.h); o.t0 / o.dur write-on; o.lw.
//   chalkTally(x, y, h, n, col, o) -> box: n tallies in gates of five from x (y = their middle); o.t0 + o.per (0.22 s) a stroke.
//   chalkLine(pts, lw, col, o) -> box: a chalk line through world points; o.t0/o.dur write-on; o.dash = [on, off] px.
//   chalkWipe(box, t0, t1, o): wipe a chalked box to a faint grey smudge, chalk dust falling (o.bg = the surface colour; default:
//       read from the canvas just left of the box).
//   FIT CHECK (STYLE 7): every word and mark, grown by 0.35 x its size, must stay inside its surface (when one is given) and inside
//       the 5% title-safe area, else console.error('CHALK FIT FAIL ...') (a fault in render.py --check). Skipped while the engine's
//       push slides views (OFFX != 0), for ink wholly off screen, and with o.check === false (only for a deliberate glide past).
//   chalkBox(name): the last box drawn under o.name (for placing a mark after a word).
const CN = {
  void: '#0A0A0C', black: '#111114', graphite: '#1C1D21', graphite2: '#26272C', wall: '#2A2B30', slate: '#3A3C42', counter: '#4A4B51',
  grey: '#6A6B70', stone: '#9A968F', chalk: '#C8C4BC', chalkW: '#E2DED4', off: '#ECE8DF', top: '#2E2F35', legs: '#1A1B1F',
  ink: 'rgba(7,7,9,0.85)', face: '#26262A', shoe: '#BDB9B1', t: 0,
};
const RED = '#C93B2C', RED_SCREEN = '#D23A2F', GREEN = '#45B898', GREEN_HOT = '#1FB07C', AMBER = '#E8BC5C';
const SAFE_X = 96, SAFE_Y = 54;                          // the 5% title-safe margin (screen px)
const HANDF = { 300: 'KalamL', 400: 'Kalam', 700: 'KalamB' };

// ---------- small helpers (seeded generators, hand-line points) ----------
function rng(seed) { let s = (seed >>> 0) || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function hashS(s) { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
function densify(pts, step = 14, close = true) { const out = [], n = pts.length;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % n], k = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step));
    for (let j = 0; j < k; j++) out.push([ax + (bx - ax) * j / k, ay + (by - ay) * j / k]); }
  if (!close) out.push(pts[n - 1]); return out; }
const dens = (pts, step) => densify(pts, step, false);
function wobPts(pts, wob, seed) { if (!wob) return pts; const r = rng(seed), p1 = r() * 6.28, p2 = r() * 6.28, f1 = 0.010 + r() * 0.008, f2 = 0.012 + r() * 0.008; let s = 0;
  return pts.map((p, i) => { if (i) s += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); return [p[0] + wob * Math.sin(s * f1 + p1), p[1] + wob * Math.sin(s * f2 + p2)]; }); }
function pathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
function cutPath(pts, u) {                                // the first u (0..1) of a polyline, by length
  if (u >= 1) return pts; if (u <= 0) return [pts[0]]; const L = pathLen(pts) * u, out = [pts[0]]; let s = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (s + d >= L) { const k = (L - s) / d; out.push([lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]); return out; } s += d; out.push(pts[i]); }
  return out; }
function zoomNow() { const m = X.getTransform(); return Math.hypot(m.a, m.b) || 1; }
function curT(o) { return o && o.t !== undefined ? o.t : CN.t; }
function progress(o, dur) { const t = curT(o); return o && o.t0 !== undefined ? clamp((t - o.t0) / Math.max(0.01, o.dur ?? dur)) : 1; }

// ---------- the chalk stroke: 3 jittered passes + dark specks along it (dry chalk on a dark surface) ----------
function chalkPath(pts, lw, col, seed, a = 1, q = X) {
  if (pts.length < 2) return; const r = rng(seed); q.save(); q.lineCap = 'round'; q.lineJoin = 'round'; q.strokeStyle = col;
  for (let p = 0; p < 3; p++) { q.globalAlpha = a * (p ? 0.42 : 0.82); q.lineWidth = lw * (p ? 0.55 + r() * 0.35 : 1); q.beginPath();
    const jj = lw * 0.26; pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * jj, jy = (r() - 0.5) * jj; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); }
  const L = pathLen(pts), n = Math.min(400, Math.round(L / Math.max(1.2, lw * 0.35)));          // the grain: specks of the surface showing through
  q.globalAlpha = a * 0.55; q.fillStyle = '#16171a';
  for (let i = 0; i < n; i++) { const pt = cutPath(pts, r()).pop(), sz = lw * (0.12 + r() * 0.22); q.fillRect(pt[0] + (r() - 0.5) * lw * 0.9, pt[1] + (r() - 0.5) * lw * 0.9, sz, sz * (0.6 + r() * 0.6)); }
  q.restore(); }

// ---------- fit check (STYLE 7) ----------
const CHK = { seen: new Set(), boxes: {} };
function fitCheck(name, ink, size, surface, o = {}) {
  if (o.check === false) return; if (typeof OFFX !== 'undefined' && OFFX !== 0) return;
  const need = size * 0.35, g = { x0: ink.x0 - need, y0: ink.y0 - need, x1: ink.x1 + need, y1: ink.y1 + need }, bad = [];
  if (surface && (g.x0 < surface.x0 || g.y0 < surface.y0 || g.x1 > surface.x1 || g.y1 > surface.y1)) bad.push('leaves its surface');
  const m = X.getTransform(), sc = [[g.x0, g.y0], [g.x1, g.y0], [g.x1, g.y1], [g.x0, g.y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  const bare = [[ink.x0, ink.y0], [ink.x1, ink.y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  const off = Math.max(bare[0][0], bare[1][0]) < 0 || Math.min(bare[0][0], bare[1][0]) > 1920 || Math.max(bare[0][1], bare[1][1]) < 0 || Math.min(bare[0][1], bare[1][1]) > 1080;
  if (!off && sc.some(([x, y]) => x < SAFE_X || y < SAFE_Y || x > 1920 - SAFE_X || y > 1080 - SAFE_Y)) bad.push('leaves title-safe');
  if (bad.length) { const msg = `CHALK FIT FAIL "${name}": ${bad.join('; ')}`; if (!CHK.seen.has(msg)) { CHK.seen.add(msg); console.error(msg); } } }
function chalkBox(name) { return CHK.boxes[name]; }

// ---------- chalk lettering: laid out once, rendered once per zoom step to an offscreen canvas with a real dry grain ----------
const TXC = new Map(), MC = document.createElement('canvas').getContext('2d');
function txCache(k, v) { if (TXC.size > 500) TXC.delete(TXC.keys().next().value); TXC.set(k, v); return v; }
function chalkLayout(text, size, o) {
  const str = o.keepCase ? text : text.toLowerCase(), keys = new Set([].concat(o.key || []).map(k => String(k).toLowerCase()));
  const fam = HANDF[o.wt || 400] || 'Kalam', lh = size * (o.lh ?? 1.25), lines = [];
  str.split('\n').forEach((ln, li) => { const toks = []; let x = 0; MC.font = `${size}px ${fam}`; const sp = MC.measureText(' ').width;
    ln.split(/(\*[^*]+\*)|\s+/).filter(s => s).forEach(raw => { let w = raw, key = false; if (/^\*.+\*$/.test(raw)) { w = raw.slice(1, -1); key = true; }
      if (keys.has(w.replace(/[^a-z0-9'’]/gi, '').toLowerCase()) || keys.has(w.toLowerCase())) key = true;
      w.split(/\s+/).forEach((ww, j) => { const m = MC.measureText(ww); if (j) x += sp; toks.push({ t: ww, key, x, w: m.width }); x += m.width; }); x += sp; });
    lines.push({ toks, w: Math.max(0, x - sp), y: li * lh }); });
  const W0 = Math.max(...lines.map(l => l.w), 1); return { lines, W0, lh, fam, n: str.replace(/\s/g, '').length };
}
function chalkText(surface, text, x, y, size, o = {}) {
  const t = curT(o), L = chalkLayout(text, size, o), col = o.col || CN.chalkW, keyCol = o.keyCol || GREEN, markCol = o.markCol || keyCol;
  const align = o.align || 'left', bx = align === 'center' ? x - L.W0 / 2 : align === 'right' ? x - L.W0 : x, name = o.name || text;
  const h = hashS(name), deg = o.rot ?? ((h % 100) / 100 - 0.5) * 1.3, pad = size * 0.6;
  const H0 = L.lines.length * L.lh + size * 0.2, kq = clamp(Math.ceil(zoomNow() * 4) / 4, 0.5, 8);
  // ink box (world, unrotated) for the fit check and the caller
  const ink = { x0: bx - size * 0.04, x1: bx + L.W0 + size * 0.04, y0: y - size * 0.82, y1: y + (L.lines.length - 1) * L.lh + size * 0.3 };
  const key = [text, size, col, keyCol, markCol, o.wt, kq, align, o.under, o.strike, o.mark, o.lh, o.keepCase, [].concat(o.key || []).join('|')].join('§');
  const img = TXC.get(key) || txCache(key, (() => {
    const cw = Math.ceil((L.W0 + 2 * pad + (o.mark ? size * 1.4 : 0)) * kq), ch = Math.ceil((H0 + 2 * pad) * kq), c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const q = c.getContext('2d'), r = rng(h); q.scale(kq, kq); q.textBaseline = 'alphabetic';
    L.lines.forEach((ln, li) => ln.toks.forEach(tk => { const jy = (r() - 0.5) * size * 0.04, jr = (r() - 0.5) * 0.022, tx = pad + tk.x, ty = pad + size * 0.82 + ln.y + jy;
      q.save(); q.translate(tx, ty); q.rotate(jr); q.font = `${size}px ${L.fam}`; q.fillStyle = tk.key ? keyCol : col; q.fillText(tk.t, 0, 0); q.restore();
      if (tk.key && (o.under || o.strike)) { const yy = o.under ? ty + size * 0.17 : ty - size * 0.27, lw = Math.max(2, size * 0.075);
        chalkPath(dens([[tx - size * 0.04, yy + size * 0.015], [tx + tk.w / 2, yy + size * 0.025], [tx + tk.w + size * 0.07, yy - size * 0.03]], 3), lw, markCol, h + li, 1, q); } }));
    if (o.mark) { const ll = L.lines[L.lines.length - 1], ms = size * 0.78; drawMarkPts(q, o.mark, pad + ll.w + size * 0.62, pad + size * 0.82 + ll.y - size * 0.3, ms, markCol, Math.max(2.5, ms * 0.12), 1, h + 3); }
    // the dry grain: specks and short drags taken out of the strokes (never a blur)
    q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'destination-out'; const g = rng(h + 7), n = Math.round(cw * ch / 30 / kq);
    for (let i = 0; i < n; i++) { q.globalAlpha = 0.2 + g() * 0.55; const s = (0.8 + g() * 1.6) * Math.max(1, kq * 0.6); q.fillRect(g() * cw, g() * ch, s, s * (0.6 + g() * 0.8)); }
    q.lineCap = 'round'; q.strokeStyle = '#000'; for (let i = 0, m = Math.round(cw * ch / 900 / kq); i < m; i++) { const xx = g() * cw, yy = g() * ch, Ln = (5 + g() * 22) * kq * 0.5, a = -0.14 + g() * 0.2;
      q.globalAlpha = 0.14 + g() * 0.3; q.lineWidth = (0.7 + g() * 1.2) * Math.max(1, kq * 0.5); q.beginPath(); q.moveTo(xx, yy); q.lineTo(xx + Math.cos(a) * Ln, yy + Math.sin(a) * Ln); q.stroke(); }
    return c; })());
  if (o.mark) ink.x1 += size * 1.3;
  // write-on: letters revealed left to right, line by line, by a slanted chalk edge; dust at the tip
  const u = progress(o, Math.max(0.35, L.n * 0.075)); if (u <= 0) { CHK.boxes[name] = ink; return ink; }
  const total = L.lines.reduce((a, l) => a + l.w, 0) || 1; let left = u * total * (o.mark ? 1.08 : 1);
  X.save(); X.translate(bx, y); X.rotate(deg * Math.PI / 180); X.globalAlpha = o.a ?? 1;
  if (u < 1) { X.beginPath(); L.lines.forEach(ln => { const rv = Math.max(0, Math.min(ln.w + size * 0.2, left)), top = ln.y - size * 1.05, bot = ln.y + size * 0.42;
      if (rv > 0) { X.moveTo(-pad, top); X.lineTo(rv + size * 0.12, top); X.lineTo(rv - size * 0.12, bot); X.lineTo(-pad, bot); X.closePath(); }
      if (rv > 0 && rv < ln.w) { X.save(); X.fillStyle = col; const r = rng(Math.floor(curT(o) * 24));            // the chalk tip's dust
        for (let i = 0; i < 6; i++) X.fillRect(rv + (r() - 0.5) * size * 0.2, ln.y - size * 0.3 + r() * size * 0.7, 1.6, 1.6); X.restore(); }
      left -= ln.w; });
    if (o.mark && left > 0) { const ll = L.lines[L.lines.length - 1]; X.rect(ll.w, ll.y - size * 1.1, size * 1.6 * clamp(left / (total * 0.08)), size * 1.6); }
    X.clip(); }
  X.drawImage(img, -pad, -pad - size * 0.82, img.width / kq, img.height / kq); X.restore();
  if (o.wipe) chalkWipe(ink, o.wipe[0], o.wipe[1], { t, bg: o.bg });
  fitCheck(name, ink, size, surface, o); CHK.boxes[name] = ink; return ink;
}

// ---------- marks: ✓ ✗ ? underline strike arrows ring, drawn as chalk strokes with a write-on ----------
function markStrokes(kind, x, y, s, o = {}) {
  const w = o.w ?? s, hh = o.h ?? s * 0.6;
  switch (kind) {
    case '✓': case 'check': return [[[x - 0.46 * s, y + 0.02 * s], [x - 0.12 * s, y + 0.38 * s], [x + 0.5 * s, y - 0.46 * s]]];
    case '✗': case 'cross': return [[[x - 0.42 * s, y - 0.44 * s], [x + 0.44 * s, y + 0.42 * s]], [[x + 0.42 * s, y - 0.44 * s], [x - 0.42 * s, y + 0.44 * s]]];
    case '?': case 'q': { const p = []; for (let i = 0; i <= 22; i++) { const a = Math.PI * 1.1 + i / 22 * Math.PI * 1.38; p.push([x + Math.cos(a) * 0.27 * s, y - 0.2 * s + Math.sin(a) * 0.25 * s]); }
      p.push([x + 0.01 * s, y + 0.1 * s], [x, y + 0.2 * s]); return [p, [[x - 0.02 * s, y + 0.4 * s], [x + 0.02 * s, y + 0.44 * s]]]; }
    case 'underline': return [[[x - w / 2, y + s * 0.02], [x, y + s * 0.03], [x + w / 2, y - s * 0.04]]];
    case 'strike': return [[[x - w / 2, y + s * 0.04], [x, y], [x + w / 2, y - s * 0.04]]];
    case 'dash': { const out = [], n = Math.max(2, Math.round(w / (s * 0.5))); for (let i = 0; i < n; i++) { const a = x - w / 2 + i * w / n; out.push([[a, y], [a + w / n * 0.55, y - s * 0.01]]); } return out; }
    case 'arrowUp': return [[[x - 0.05 * s, y + 0.5 * s], [x, y - 0.45 * s]], [[x - 0.3 * s, y - 0.18 * s], [x, y - 0.48 * s], [x + 0.28 * s, y - 0.2 * s]]];
    case 'arrowDown': return [[[x + 0.05 * s, y - 0.5 * s], [x, y + 0.45 * s]], [[x - 0.28 * s, y + 0.2 * s], [x, y + 0.48 * s], [x + 0.3 * s, y + 0.18 * s]]];
    case 'ring': { const p = []; for (let i = 0; i <= 40; i++) { const a = -2.2 + i / 40 * 6.283 * 1.08; p.push([x + Math.cos(a) * w / 2 * (1 + 0.04 * Math.sin(i)), y + Math.sin(a) * hh / 2]); } return [p]; }
  }
  console.error('chalkMark: unknown kind ' + kind); return [];
}
function drawMarkPts(q, kind, x, y, s, col, lw, u, seed, o = {}) {
  const st = markStrokes(kind, x, y, s, o).map(p => dens(p, Math.max(3, lw * 0.5))), lens = st.map(pathLen), tot = lens.reduce((a, b) => a + b, 0) || 1; let left = u * tot;
  if (kind === '?' || kind === 'q') { const dot = st.pop(), dl = lens.pop(); st.forEach((p, i) => { const k = clamp(left / lens[i]); if (k > 0) chalkPath(cutPath(p, k), lw, col, seed + i, 1, q); left -= lens[i]; });
    if (u >= 0.97) { q.save(); q.fillStyle = col; q.beginPath(); q.ellipse(dot[0][0], dot[0][1] + s * 0.02, lw * 0.75, lw * 0.7, 0.3, 0, 7); q.fill(); q.restore(); } return; }
  st.forEach((p, i) => { const k = clamp(left / lens[i]); if (k > 0) chalkPath(cutPath(p, k), lw, col, seed + i, 1, q); left -= lens[i]; });
}
function chalkMark(kind, x, y, s, col, o = {}) {
  const lw = o.lw ?? Math.max(3, s * 0.12), u = progress(o, kind === 'ring' ? 0.45 : 0.3), w = o.w ?? s, hh = o.h ?? s * 0.6;
  const wide = ['underline', 'strike', 'dash', 'ring'].includes(kind);
  const box = wide ? { x0: x - w / 2 - lw, x1: x + w / 2 + lw, y0: y - (kind === 'ring' ? hh / 2 : s * 0.06) - lw, y1: y + (kind === 'ring' ? hh / 2 : s * 0.06) + lw }
    : { x0: x - 0.5 * s - lw, x1: x + 0.52 * s + lw, y0: y - 0.5 * s - lw, y1: y + 0.5 * s + lw };
  if (u > 0) { X.save(); X.globalAlpha = o.a ?? 1; drawMarkPts(X, kind, x, y, s, col || CN.chalkW, lw, u, o.seed ?? hashS(kind + x + y) % 997, o); X.restore(); }
  if (o.wipe) chalkWipe(box, o.wipe[0], o.wipe[1], { t: curT(o), bg: o.bg });
  fitCheck(o.name || 'mark ' + kind, box, wide ? Math.min(s, 40) : s, o.surface, o); if (o.name) CHK.boxes[o.name] = box; return box;
}
function chalkTally(x, y, h, n, col, o = {}) {
  const t = curT(o), r = rng(o.seed ?? 31), lw = Math.max(3, h * 0.075), sp = h * 0.2, per = o.per ?? 0.22; let cx = x, k = 0;
  for (let i = 0; i < n; i++) { const g = i % 5, d = o.t0 !== undefined ? (t - (o.t0 + i * per)) / (per * 0.8) : 1, jx = (r() - 0.5) * h * 0.04, a = (r() - 0.5) * h * 0.08, b = (r() - 0.5) * h * 0.07;
    if (g === 4) { if (d > 0) chalkPath(cutPath(dens([[cx - sp * 4.6, y + h * 0.28], [cx - sp * 0.4, y - h * 0.3]], 3), clamp(d)), lw, col, 900 + i, o.a ?? 1); cx += h * 0.42; }
    else { const xx = cx + jx; if (d > 0) chalkPath(cutPath(dens([[xx, y - h / 2 + a], [xx + b, y + h / 2]], 3), clamp(d)), lw, col, 700 + i, o.a ?? 1); cx += sp; }
    k++; }
  const box = { x0: x - sp * 0.6 - lw, x1: Math.max(x + sp, cx) + lw, y0: y - h / 2 - lw, y1: y + h / 2 + lw };
  fitCheck(o.name || 'tally', box, h, o.surface, o); return box;
}
function chalkLine(pts, lw, col, o = {}) {
  const P0 = dens(pts, Math.max(3, lw * 0.5)), u = progress(o, Math.max(0.25, pathLen(P0) / 900)), cut = cutPath(P0, u);
  if (o.dash) { const [on, off] = o.dash; let s = 0, seg = [];
    for (let i = 1; i < cut.length; i++) { const d = Math.hypot(cut[i][0] - cut[i - 1][0], cut[i][1] - cut[i - 1][1]); s += d; if ((s % (on + off)) < on) seg.push(cut[i]); else { if (seg.length > 1) chalkPath(seg, lw, col, i, o.a ?? 1); seg = []; } }
    if (seg.length > 1) chalkPath(seg, lw, col, 7, o.a ?? 1); }
  else chalkPath(cut, lw, col, o.seed ?? 11, o.a ?? 1);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), box = { x0: Math.min(...xs) - lw, x1: Math.max(...xs) + lw, y0: Math.min(...ys) - lw, y1: Math.max(...ys) + lw };
  if (o.check) fitCheck(o.name || 'line', box, lw * 4, o.surface, o); return box;
}
function chalkWipe(box, t0, t1, o = {}) {
  const t = curT(o), u = clamp((t - t0) / Math.max(0.01, t1 - t0)); if (u <= 0) return; const pad = 6, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  let bg = o.bg; if (!bg) { const m = X.getTransform(), sx = Math.round(m.a * (box.x0 - pad - 4) + m.c * ((box.y0 + box.y1) / 2) + m.e), sy = Math.round(m.b * (box.x0 - pad - 4) + m.d * ((box.y0 + box.y1) / 2) + m.f);
    try { const d = X.getImageData(clamp(sx, 0, 1919), clamp(sy, 0, 1079), 1, 1).data; bg = `rgb(${d[0]},${d[1]},${d[2]})`; } catch (e) { bg = CN.graphite; } }
  const sx = box.x0 - pad + w * u, r = rng(hashS('w' + box.x0 + box.y0));
  X.save(); X.filter = `blur(${Math.max(1.5, hh * 0.04)}px)`; X.fillStyle = bg; X.fillRect(box.x0 - pad, box.y0 - pad, w * u, hh);   // soft-edged: a rubbed patch, not a box
  X.filter = `blur(${Math.max(2, hh * 0.07)}px)`; X.globalAlpha = 0.11; X.strokeStyle = CN.chalk; X.lineCap = 'round';   // the grey smudge left behind
  for (let i = 0; i < 9; i++) { const yy = box.y0 + r() * (hh - 2 * pad); X.lineWidth = hh * (0.08 + r() * 0.12); X.beginPath(); X.moveTo(box.x0 - pad + r() * 10, yy); X.lineTo(Math.min(sx, box.x0 + w * (0.5 + r() * 0.5)), yy + (r() - 0.5) * 6); X.stroke(); }
  X.filter = 'none'; X.globalAlpha = 1; X.fillStyle = CN.chalk;                                  // dust falling from where the wipe passed
  for (let i = 0; i < 46; i++) { const fx = box.x0 + r() * w, tp = t0 + (fx - box.x0) / w * (t1 - t0), d = t - tp; if (d < 0 || d > 1.4) continue;
    X.globalAlpha = 0.7 * (1 - d / 1.4); X.fillRect(fx + Math.sin(d * 3 + i) * 3, box.y1 - r() * hh * 0.6 + 260 * d * d + 30 * d, 1.8, 1.8); }
  X.restore();
}

// ---------- the look (engine contract) ----------
const LOOK = {
  bg: CN.void, dim: 'rgba(8,8,10,.58)', font: 'Kalam', chapterSound: 'marker-line',
  chapter(t, t0, num, title) {           // chalk-written over the dimmed view, no plate (screen space)
    if (num) chalkText(null, num, 960, 440, 44, { t, t0, dur: 0.35, align: 'center', col: CN.chalk, check: false, name: 'ch#' + num });
    const b = chalkText(null, title, 960, 575, 112, { t, t0: t0 + 0.2, dur: Math.min(1.1, 0.25 + title.length * 0.05), align: 'center', name: 'ch ' + title });
    chalkMark('underline', 960, b.y1 + 10, 40, CN.chalk, { t, t0: t0 + 1.0, dur: 0.3, w: Math.min(b.x1 - b.x0, 700), lw: 6, check: false });
  },
  finish(t) {
    X.drawImage(cachedC('cn_vig', 1920, 1080, (x, w, h) => { const g = x.createRadialGradient(w / 2, h * 0.48, h * 0.42, w / 2, h / 2, h * 1.0); g.addColorStop(0, 'rgba(5,5,7,0)'); g.addColorStop(1, 'rgba(5,5,7,.45)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }), 0, 0);
    const gr = cachedC('cn_grain', 512, 512, (x, w, h) => { const r = rng(9); for (let i = 0; i < 26000; i++) { const v = r() > 0.5; x.fillStyle = v ? `rgba(236,232,223,${0.05 + r() * 0.07})` : `rgba(0,0,0,${0.08 + r() * 0.12})`; x.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.5); } });
    const f = Math.floor(t * 12), ox = rnd(f) * 512, oy = rnd(f + 99) * 512;                     // grain moves on twos
    X.save(); X.globalAlpha = 0.55; X.translate(-ox, -oy); X.fillStyle = X.createPattern(gr, 'repeat'); X.fillRect(ox, oy, 1920, 1080); X.restore();
  },
};

// ---------- cues (look_plain's names, in chalk; screen space; Hard Things uses none: every word is chalk in the world) ----------
function placeCue(t, t0, tEnd, label, text) { screen(); cueIn(t, t0, tEnd, SAFE_X + 20, SAFE_Y + 60, () => {
  chalkText(null, label, SAFE_X + 24, SAFE_Y + 52, 32, { t, t0, col: CN.chalk, name: 'pc ' + label }); chalkText(null, text, SAFE_X + 24, SAFE_Y + 120, 56, { t, t0: t0 + 0.2, name: 'pc ' + text }); }); }
function tagCue(t, t0, tEnd, hx, hy, R, text) { screen(); const side = hx > 960 ? -1 : 1, tx = hx + side * (R + 150), ty = clamp(hy - R - 30, SAFE_Y + 80, 1000);
  cueIn(t, t0, tEnd, tx, ty, () => { const a = Math.atan2(hy - ty, hx - tx), ex = hx - Math.cos(a) * (R + 8), ey = hy - Math.sin(a) * (R + 8);
    chalkLine([[tx - side * 10, ty + 12], [ex, ey]], 4, CN.chalk, { t, t0, dur: 0.2 }); chalkText(null, text, tx, ty, 52, { t, t0: t0 + 0.15, align: side > 0 ? 'left' : 'right', name: 'tag ' + text }); }); }
function counterCue(t, t0, tEnd, label, value, o = {}) { screen(); let v = value;
  if (o.roll) { const [a, b, r0, r1] = o.roll; v = Math.round(lerp(a, b, easeOut((t - r0) / (r1 - r0)))); } const s = o.kickAt ? kick(t - o.kickAt) : 1, x = 1920 - SAFE_X - 30;
  cueIn(t, t0, tEnd, x - 120, SAFE_Y + 80, () => { chalkText(null, label, x, SAFE_Y + 52, 32, { t, t0, align: 'right', col: CN.chalk, name: 'cc ' + label });
    X.save(); X.translate(x - 60, SAFE_Y + 130); X.scale(s, s); chalkText(null, o.fmt ? o.fmt(v) : String(v), 60, 0, 72, { t, align: 'right', name: 'cc v', check: false }); X.restore(); }); }
function bubbleCue(t, t0, tEnd, mx, my, text) { screen(); const L = chalkLayout(text, 52, {}), w = L.W0 + 80, h = 110, bx = clamp(mx - w / 2, SAFE_X, 1920 - SAFE_X - w), by = clamp(my - 260, SAFE_Y, 900);
  cueIn(t, t0, tEnd, mx, my, () => { rr(bx, by, w, h, 40); X.fillStyle = 'rgba(17,17,20,.92)'; X.fill();
    const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283; pts.push([bx + w / 2 + Math.cos(a) * w / 2, by + h / 2 + Math.sin(a) * h / 2]); }
    chalkPath(dens(pts, 6), 4, CN.chalk, 5); chalkPath(dens([[bx + w / 2 - 10, by + h - 2], [lerp(bx + w / 2, mx, 0.85), lerp(by + h, my, 0.85)]], 4), 4, CN.chalk, 6);
    chalkText(null, text, bx + w / 2, by + 72, 52, { t, t0, align: 'center', name: 'bub ' + text }); }); }
function titleCue(t, t0, tEnd, text, sub = null, cy = 540) { screen(); cueIn(t, t0, tEnd, 960, cy, () => {
  if (sub) chalkText(null, sub, 960, cy - 100, 40, { t, t0, align: 'center', col: CN.chalk, name: 'tc ' + sub }); chalkText(null, text, 960, cy + 30, 104, { t, t0: t0 + 0.15, align: 'center', name: 'tc ' + text }); }); }
function nextCue(t, t0, text) { titleCue(t, t0, 999, text, 'next', 860); }
function emphCue(t, t0, tEnd, word) { screen(); cueIn(t, t0, tEnd, 1300, 900, () => { const b = chalkText(null, word, 1300, 930, 92, { t, t0, align: 'center', name: 'em ' + word });
  chalkMark('underline', 1300, b.y1 + 8, 40, CN.chalkW, { t, t0: t0 + 0.4, w: b.x1 - b.x0, lw: 7, check: false }); }); }
// kit compatibility: person() = a plain chalk figure (cast.js's OTHER build). Defined in cast.js once it loads.
function person(o) { return typeof OTHER === 'function' ? OTHER(o) : null; }
