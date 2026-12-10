// labels.js: the Gate 1 LABEL LAYER of Hard Things (8 Dec 2026). The owner OK'd the label plan (labels/plan.txt) and asked to see
// "just a few to get the feel": this file draws them over the finished frame, in screen space, before the look's grain, so every
// label is chalk with the same dry grain as the rest of the film. One file for all labels, so the rest of the plan is added here
// as rows, not as edits in 47 scene files (in-world chalk: WALL and PILE stay in the scenes, on their surfaces).
//
// A label row: { id, style, text, col, t0 (first stroke), w0/w1 (the hand-swipe rub-out), draw(t, L) }. Times are asked of the
// engine (wordAt on the narration), never typed in: the first stroke starts ~0.25 s before the stressed word, a THINK lands on the
// line itself. Every label lasts until its rub-out, a left-to-right swipe that takes the chalk off, chalk dust falling
// from it (no smudge: on a floating label it read as ruled lines). Checks: chalkText's title-safe fit check, plus LABEL OVER FACE (any label box over a person's head box).
//
// Styles in this sample: STAMP (amber time stamp, top left), TAG (chalk word + arrow to the thing), THINK (thought bubble from his
// head, the words written as he says them), RING (a chalk ring round the thing + a short word), BIG (one big word over the dimmed
// frame, clear of his face), CROSS (the myth written, then struck out with a red line and a cross).
// Sounds: LOOK.plan (engine hook, 8 Dec) adds each label's chalk sounds; they use the film's present chalk sounds until the SFX plan.

const LBL = { rows: null, boxes: {}, adds: [] };
const lblSh = id => TL.shots.find(s => s.id === id);
function lblVEnd(id, t) { const s = lblSh(id); for (const v of s.views) if (v.t <= t && t < v.t1) return v.t1; return s.t1; }
function lblT() {
  if (LBL.rows) return LBL.rows;
  const sh = lblSh, w = (id, p, n = 1) => wordAt(p, n, sh(id).t0), vEnd = lblVEnd;
  const R = [];
  // 1. STAMP over the dark street, on "Sunday night"
  { const t0 = sh('p01').t0 + 0.15, e = vEnd('p01', t0); R.push({ id: 'stamp sun', style: 'STAMP', t0, w0: e - 0.5, w1: e - 0.1,
    draw: (t, L) => lblStamp(t, L, 'sun · 9:14 pm') }); }
  // 2. TAG "the brief" on "read the first line of the brief", arrow down to the laptop he reads
  { const t0 = w('p01', 'read the first') - 0.2, e = vEnd('p01', t0); R.push({ id: 'tag brief', style: 'TAG', t0, w0: e - 0.42, w1: e - 0.06,
    draw: (t, L) => lblTag(t, L, 'the brief', CN.chalkW, [1352, 800], [[1395, 828], [1380, 900], [1318, 968]], 46) }); }
  // 3. THINK "just a glass of water first…": the bubble rises on "think", the words write as he says them
  { const t0 = w('p01', 'think') - 0.15, tx = w('p01', 'just a glass') - 0.1, tEnd = w('p01', 'first.', 2) + 0.25, e = sh('p01').t1;
    R.push({ id: 'think water', style: 'THINK', t0, w0: e - 0.42, w1: e - 0.06, draw: (t, L) => lblThink(t, L, 'just a glass of\nwater first…', tx, tEnd - tx) }); }
  // 4. RING "0 words" round the blinking cursor, on "a blank page"
  { const t0 = w('p02', 'blank') - 0.25, e = vEnd('p02', t0 + 0.25); R.push({ id: 'ring 0 words', style: 'RING', t0, w0: e - 0.5, w1: e - 0.1,
    draw: (t, L) => lblRing(t, L, '0 words', RED, [948, 566], 150, 236, [1060, 600]) }); }
  // 5. BIG "EFFORT = COST" over the dimmed frame, on "what effort costs you" (the chapter's first line), beside his face (left).
  //    The view is only 2.2 s, so the big word and its dim carry over the cut and are rubbed out ~0.7 s into the next view (2.5 s in all)
  { const t0 = w('p06', 'effort') - 0.25, e = vEnd('p06', t0 + 0.25); R.push({ id: 'big effort', style: 'BIG', t0, w0: e + 0.68, w1: e + 1.05,
    draw: (t, L) => lblBig(t, L, 'EFFORT = COST', RED, w('p06', 'costs') - 0.2) }); }
  // 6. CROSS "something's wrong with you": written on the words, struck out on "you" (the line says it isn't so); the cut takes it
  { const t0 = w('p08', "something's") - 0.25, ts = w('p08', 'with you') + 0.05, e = vEnd('p08', t0); R.push({ id: 'cross wrong', style: 'CROSS', t0, w0: e + 1, w1: e + 2, end: e, noWipe: true,
    draw: (t, L) => lblCross(t, L, "something's wrong with you", [150, 238], ts) }); }
  // the rest of the plan (Gate 1 round 1, 8 Dec): batch files animatic/labels_<k>.js register rows with lblAdd (one file per batch,
  // so a fault in one batch never stops the others: each runs in its own try)
  const H = { sh, w, vEnd, life: lblLife };
  for (const [name, fn] of LBL.adds) { try { fn(H).forEach(r => R.push(r)); } catch (e) { console.error(`LABEL BATCH FAIL ${name}: ${e.message}`); } }
  // a label never starts in the shot before its word (a ring 0.03 s early landed on his face in the previous shot, render check 8 Dec)
  R.forEach(L => { const v = viewAt(L.t0 + 0.25); if (L.t0 < v.t + 0.03) L.t0 = v.t + 0.03;
    if (![L.t0, L.w0, L.w1].every(Number.isFinite) || !(L.t0 < L.w0 && L.w0 < L.w1)) console.error(`LABEL TIME FAIL ${L.id}: t0 ${L.t0} w0 ${L.w0} w1 ${L.w1}`); });
  return (LBL.rows = R);
}
// a batch: lblAdd('name', H => [ rows ]); H = { sh(id), w(id, phrase, n), vEnd(id, t), life(id, t0) }
function lblAdd(name, fn) { LBL.adds.push([name, fn]); }
// the default life of a new label (plan: 1.5-3 s, then the rub-out): from t0 to the end of its view, at most ~3 s on screen;
// a view that ends sooner than 1.5 s after t0 keeps the label to the view's end (the cut takes it, no rub-out: o.end)
// ready = when it is fully written (default t0 + 0.8): it is held at least 1 s after that, else the cut takes it
function lblLife(id, t0, max = 3.0, ready = t0 + 0.8) { const e = lblVEnd(id, t0 + 0.25);
  if (e - t0 < 1.5 || e - 0.42 - ready < 1.0) return { w0: e + 1, w1: e + 2, end: e, noWipe: true };
  const w0 = Math.min(e - 0.42, t0 + max); return { w0, w1: w0 + 0.36 }; }

// ---------- the rub-out: the chalk left of the swipe edge is gone; chalk dust falls from the edge ----------
function lblWiped(L, t, box, fn) {
  const u = clamp((t - L.w0) / (L.w1 - L.w0)), pad = 14, x0 = box.x0 - pad, wd = box.x1 - box.x0 + 2 * pad, edge = x0 + wd * ease(u);
  X.save(); if (u > 0) { X.beginPath(); X.rect(edge, -50, 2100, 1200); X.clip(); } fn(); X.restore();
  if (u <= 0) return; const k = t < L.w1 ? 1 : 1 - clamp((t - L.w1) / 0.3); if (k <= 0) return; const r = rng(hashS(L.id)), hh = box.y1 - box.y0;
  X.save(); X.fillStyle = CN.chalk;   // the dust (no smudge: on a floating label a smudge read as ruled grey lines, crop 8 Dec)                                                                                         // the dust
  for (let i = 0; i < 40; i++) { const fx = x0 + r() * wd, tp = L.w0 + (fx - x0) / wd * (L.w1 - L.w0), d = t - tp; if (d < 0 || d > 1.2) continue;
    X.globalAlpha = 0.65 * (1 - d / 1.2); X.fillRect(fx + Math.sin(d * 3 + i) * 3, box.y0 + r() * hh + 240 * d * d + 26 * d, 1.8, 1.8); }
  X.restore();
}
const lblOn = (t, t0, dur) => clamp((t - t0) / dur);
function lblArrowHead(a, b, s, col, t0, t) {     // two short strokes at b, pointing from a to b
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), h = (d) => [b[0] - s * Math.cos(ang + d), b[1] - s * Math.sin(ang + d)];
  chalkLine([h(0.5), b, h(-0.5)], 4, col, { t, t0, dur: 0.14 });
}

// ---------- one line of chalk with drawn symbols (8 Dec): Kalam has no arrows or ticks, so → ↑ ↓ ⇄ ✓ ✗ in a label's text are
// chalk strokes, written in turn with the words. lblLine(t, name, text, x, y, size, col, t0, dur, o) -> box; o.align 'left' | 'center',
// o.keepCase, o.wt. y = the baseline. A symbol takes ~0.9 em.
const LBL_SYM = /(→|↑|↓|⇄|✓|✗)/;
function lblLineLayout(text, size, o = {}) {
  const parts = text.split(LBL_SYM).filter(s => s.length).map(s => LBL_SYM.test(s) ? { sym: s, w: size * (s === '→' || s === '⇄' ? 1.05 : 0.8) }
    : { txt: s, w: s.trim() ? chalkLayout(s.trim(), size, o).W0 + (s.startsWith(' ') ? size * 0.25 : 0) + (s.endsWith(' ') ? size * 0.25 : 0) : size * 0.25 });
  return { parts, W: parts.reduce((a, p) => a + p.w, 0) };
}
function lblLine(t, name, text, x, y, size, col, t0, dur, o = {}) {
  const lay = lblLineLayout(text, size, o); let cx = o.align === 'center' ? x - lay.W / 2 : x, tt = t0; const per = dur / Math.max(1, lay.W), lw = Math.max(3.5, size * 0.085);
  const box = { x0: cx - size * 0.05, x1: cx + lay.W + size * 0.05, y0: y - size * 0.82, y1: y + size * 0.3 };
  lay.parts.forEach((p, i) => { const d = p.w * per, my = y - size * 0.3;
    if (p.txt !== undefined) { if (p.txt.trim()) chalkText(null, p.txt.trim(), cx + (p.txt.startsWith(' ') ? size * 0.25 : 0), y, size, { ...o, align: 'left', t, t0: tt, dur: d, col, name: name + ' ' + i }); }
    else if (p.sym === '→') { const a = [cx + size * 0.12, my], b = [cx + p.w - size * 0.14, my - size * 0.02]; chalkLine([a, b], lw, col, { t, t0: tt, dur: d * 0.7 }); if (t > tt + d * 0.7) lblArrowHead(a, b, size * 0.3, col, tt + d * 0.7, t); }
    else if (p.sym === '⇄') { const a = [cx + size * 0.12, my - size * 0.16], b = [cx + p.w - size * 0.14, my - size * 0.16], c = [cx + p.w - size * 0.14, my + size * 0.14], e = [cx + size * 0.12, my + size * 0.14];
      chalkLine([a, b], lw, col, { t, t0: tt, dur: d * 0.35 }); if (t > tt + d * 0.35) lblArrowHead(a, b, size * 0.22, col, tt + d * 0.35, t);
      chalkLine([c, e], lw, col, { t, t0: tt + d * 0.5, dur: d * 0.35 }); if (t > tt + d * 0.85) lblArrowHead(c, e, size * 0.22, col, tt + d * 0.85, t); }
    else chalkMark({ '↑': 'arrowUp', '↓': 'arrowDown', '✓': '✓', '✗': '✗' }[p.sym], cx + p.w / 2, my, size * 0.72, o.symCol && p.sym === '✓' ? GREEN : o.symCol && p.sym === '✗' ? RED : col, { t, t0: tt, dur: Math.max(0.14, d), lw, name: name + ' s' + i });
    cx += p.w; tt += d; });
  return box;
}
const lblWriteDur = text => Math.max(0.35, text.replace(/\s/g, '').length * 0.06);

// ---------- the styles ----------
// SUM: a little chalk sum or arrow chain, written as he says it (default: centred in the upper third). o.at [x, y] baseline,
// o.align, o.size (52), o.dur (write time; or give o.tEnd = when the last word is said, so it writes along with the voice)
function lblSum(t, L, text, col, o = {}) {
  const size = o.size || 64, at = o.at || [960, SAFE_Y + 160], dur = o.tEnd ? Math.max(0.4, o.tEnd - L.t0) : (o.dur || lblWriteDur(text) * 1.2);
  const lay = lblLineLayout(text, size, o), x0 = o.align === 'left' ? at[0] : at[0] - lay.W / 2;
  const box = { x0: x0 - 8, x1: x0 + lay.W + 8, y0: at[1] - size * 0.85, y1: at[1] + size * 0.35 };
  lblWiped(L, t, box, () => lblLine(t, L.id, text, x0, at[1], size, col, L.t0, dur, { symCol: o.symCol, keepCase: o.keepCase }));
  return box;
}
// TAG (general): chalk words at `at` (baseline-left) + an optional arrow (a polyline, ending on the thing). Text may hold → ↑ ↓ ✓ ✗.
function lblTagX(t, L, text, col, at, arrow, size = 46, o = {}) {
  const lay = lblLineLayout(text, size, o), xs = arrow ? arrow.map(p => p[0]) : [], ys = arrow ? arrow.map(p => p[1]) : [];
  const box = { x0: Math.min(at[0], ...xs) - 10, x1: Math.max(at[0] + lay.W, ...xs) + 10, y0: Math.min(at[1] - size * 0.82, ...ys) - 10, y1: Math.max(at[1] + size * 0.3, ...ys) + 10 };
  const ta = L.t0 + (o.dur || lblWriteDur(text));
  lblWiped(L, t, box, () => { lblLine(t, L.id, text, at[0], at[1], size, col, L.t0, ta - L.t0, { symCol: o.symCol });
    if (arrow) { chalkLine(arrow, 4, col, { t, t0: ta, dur: 0.24 }); if (t > ta + 0.22) lblArrowHead(arrow[arrow.length - 2], arrow[arrow.length - 1], 20, col, ta + 0.22, t); } });
  return box;
}
// BIG (general): one big word or two lines over a strong dim, on the side away from his face (o.cx forces the centre x).
// lines: ['EFFORT', '= COST']; times: when each line starts (the first = L.t0)
function lblBigX(t, L, lines, col, times, o = {}) {
  const size = o.size || 156, hd = lblHead(), oo = { keepCase: true, wt: 700 }, W0 = Math.max(...lines.map(s => chalkLayout(s, size, oo).W0)), lh = size * 1.08;
  const cx = o.cx ?? (!hd ? 960 : (hd.x0 + hd.x1) / 2 > 960 ? Math.max(SAFE_X + W0 / 2 + 40, 560) : Math.min(1920 - SAFE_X - W0 / 2 - 40, 1360));
  const y = o.y ?? 540 - (lines.length - 1) * lh / 2 + size * 0.3, box = { x0: cx - W0 / 2, x1: cx + W0 / 2, y0: y - size * 0.82, y1: y + (lines.length - 1) * lh + size * 0.3 };
  const dimA = clamp((t - L.t0 + 0.1) / 0.2) * (t < L.w0 ? 1 : 1 - clamp((t - L.w0) / (L.w1 - L.w0 + 0.15)));
  X.save(); X.globalAlpha = dimA * (L.end !== undefined ? 1 - clamp((t - L.end + 0.15) / 0.15) : 1); X.fillStyle = 'rgba(8,8,10,0.72)'; X.fillRect(0, 0, 1920, 1080); X.restore();
  lblWiped(L, t, box, () => lines.forEach((s, i) => { const t0 = times[i] ?? L.t0, t1 = times[i + 1] ?? (t0 + 0.4 + s.length * 0.05);
    chalkText(null, s, cx, y + i * lh, size, { ...oo, t, t0, dur: Math.max(0.3, Math.min(t1 - t0 - 0.05, 0.25 + s.length * 0.07)), col, align: 'center', name: L.id + ' ' + i, rot: i % 2 ? -0.3 : -0.6 }); }));
  return box;
}
function lblStamp(t, L, text) {
  const x = SAFE_X + 30, y = SAFE_Y + 78, size = 46, wd = chalkLayout(text, size, {}).W0, box = { x0: x, x1: x + wd, y0: y - size * 0.82, y1: y + size * 0.4 };
  lblWiped(L, t, box, () => { chalkText(null, text, x, y, size, { t, t0: L.t0, dur: 0.75, col: AMBER, name: L.id });
    chalkLine([[x - 4, y + 16], [x + wd * 0.5, y + 19], [x + wd + 6, y + 14]], 3.5, AMBER, { t, t0: L.t0 + 0.8, dur: 0.2, a: 0.85 }); });
  return box;
}
function lblTag(t, L, text, col, at, arrow, size) {
  const wd = chalkLayout(text, size, {}).W0, box = { x0: Math.min(at[0], ...arrow.map(p => p[0])) - 10, x1: Math.max(at[0] + wd, ...arrow.map(p => p[0])) + 10, y0: at[1] - size * 0.82, y1: Math.max(...arrow.map(p => p[1])) + 10 };
  const ta = L.t0 + Math.max(0.35, text.replace(/\s/g, '').length * 0.06);
  lblWiped(L, t, box, () => { chalkText(null, text, at[0], at[1], size, { t, t0: L.t0, dur: ta - L.t0, col, name: L.id });
    chalkLine(arrow, 4, col, { t, t0: ta, dur: 0.24 }); if (t > ta + 0.22) lblArrowHead(arrow[arrow.length - 2], arrow[arrow.length - 1], 20, col, ta + 0.22, t); });
  return box;
}
function lblHead() { const p = (S3D.people || []).find(p => p.kind === 'person' && p.boxes); return p ? p.boxes[0] : null; }
function lblThink(t, L, text, tx, tdur) {
  const hd = lblHead(); if (!hd) return null; const size = 40, lay = chalkLayout(text, size, {}), bw = lay.W0 + 90, bh = lay.lines.length * lay.lh + 64;
  // the bubble sits up and to the left of his head (toward the kitchen), kept inside title-safe
  const hx = (hd.x0 + hd.x1) / 2, cx = clamp(hx - bw * 0.62, SAFE_X + bw / 2 + 8, 1920 - SAFE_X - bw / 2 - 8), cy = clamp(hd.y0 - bh * 0.85, SAFE_Y + bh / 2 + 8, 1080 - SAFE_Y - bh / 2);
  const box = { x0: cx - bw / 2, x1: cx + bw / 2, y0: cy - bh / 2, y1: cy + bh / 2 }, pts = [];
  for (let i = 0; i <= 64; i++) { const a = -Math.PI * 0.62 + i / 64 * Math.PI * 2.06, sc = 1 + 0.07 * Math.abs(Math.sin(a * 4.5));            // a cloud: scalloped edge
    pts.push([cx + Math.cos(a) * bw / 2 * sc, cy + Math.sin(a) * bh / 2 * sc]); }
  const tail = [[hx - 18, hd.y0 - 16, 10], [(hx + cx) / 2 + 10, (hd.y0 + box.y1) / 2 - 2, 16]];          // two small rings from his head up to the bubble
  lblWiped(L, t, { x0: Math.min(box.x0, hx - 40), x1: Math.max(box.x1, hx + 10), y0: box.y0, y1: hd.y0 }, () => {
    tail.forEach(([x, y, r], i) => chalkMark('ring', x, y, r, CN.chalkW, { t, t0: L.t0 + i * 0.1, dur: 0.12, w: r * 2, h: r * 1.6, lw: 3, check: false }));
    chalkLine(pts, 4, CN.chalkW, { t, t0: L.t0 + 0.18, dur: 0.32 });
    chalkText(null, text, cx, cy - (lay.lines.length - 1) * lay.lh / 2 + size * 0.32, size, { t, t0: tx, dur: tdur, align: 'center', col: CN.chalkW, name: L.id }); });
  return box;
}
function lblRing(t, L, text, col, c, rw, rh, at) {     // a ring round c (rw x rh) + the word at `at` (baseline-left; may hold ✓ ↑ ...)
  const size = 64, wd = lblLineLayout(text, size, {}).W, box = { x0: Math.min(c[0] - rw / 2, at[0]) - 6, x1: at[0] + wd + 6, y0: Math.min(c[1] - rh / 2, at[1] - size * 0.82) - 6, y1: Math.max(c[1] + rh / 2, at[1] + size * 0.3) + 6 };
  lblWiped(L, t, box, () => { chalkMark('ring', c[0], c[1], rh, col, { t, t0: L.t0, dur: 0.45, w: rw, h: rh, lw: 5, name: L.id + ' ring' });
    lblLine(t, L.id, text, at[0], at[1], size, col, L.t0 + 0.4, Math.max(0.45, lblWriteDur(text) * 0.8), {}); });
  return box;
}
function lblBig(t, L, text, col, t2) {     // a strong dim comes up under it; two lines: "EFFORT" then "= COST" on "costs"; left of centre
  const size = 156, cx = 590, y = 668, parts = text.split(' = '), a = parts[0], b = '= ' + parts[1], o = { keepCase: true, wt: 700 };
  const W0 = Math.max(chalkLayout(a, size, o).W0, chalkLayout(b, size, o).W0), lh = size * 1.08, box = { x0: cx - W0 / 2, x1: cx + W0 / 2, y0: y - size * 0.82, y1: y + lh + size * 0.3 };
  const dimA = clamp((t - L.t0 + 0.1) / 0.2) * (t < L.w0 ? 1 : 1 - clamp((t - L.w0) / (L.w1 - L.w0 + 0.15)));
  X.save(); X.globalAlpha = dimA; X.fillStyle = 'rgba(8,8,10,0.72)'; X.fillRect(0, 0, 1920, 1080); X.restore();
  lblWiped(L, t, box, () => { chalkText(null, a, cx, y, size, { ...o, t, t0: L.t0, dur: Math.max(0.3, t2 - L.t0 - 0.05), col, align: 'center', name: L.id + ' a', rot: -0.6 });
    chalkText(null, b, cx, y + lh, size, { ...o, t, t0: t2, dur: 0.4, col, align: 'center', name: L.id + ' b', rot: -0.3 }); });
  return box;
}
function lblCross(t, L, text, at, ts) {
  const size = 54, wd = chalkLayout(text, size, {}).W0, box = { x0: at[0] - 6, x1: at[0] + wd + size * 1.3, y0: at[1] - size * 0.82, y1: at[1] + size * 0.4 };
  lblWiped(L, t, box, () => { chalkText(null, text, at[0], at[1], size, { t, t0: L.t0, dur: Math.max(0.4, ts - L.t0 - 0.12), col: CN.chalkW, name: L.id });
    chalkLine([[at[0] - 10, at[1] - size * 0.22], [at[0] + wd * 0.5, at[1] - size * 0.3], [at[0] + wd + 12, at[1] - size * 0.36]], 6, RED, { t, t0: ts, dur: 0.26 });
    chalkMark('✗', at[0] + wd + size * 0.75, at[1] - size * 0.3, size * 0.8, RED, { t, t0: ts + 0.28, dur: 0.22, lw: 6, name: L.id + ' x' }); });
  return box;
}

// ---------- draw (before the look's grain) and the checks ----------
function drawLabels(t) {
  const hd = lblHead();
  for (const L of lblT()) { if (t < L.t0 || t > L.w1 + 0.45 || (L.end !== undefined && t >= L.end)) continue;
    X.save(); const box = L.draw(t, L); X.restore(); if (!box) continue;
    if (hd && t < L.w0 && box.x0 < hd.x1 && box.x1 > hd.x0 && box.y0 < hd.y1 && box.y1 > hd.y0) console.error(`LABEL OVER FACE ${L.id} at ${t.toFixed(2)} s`); }
}
{ const fin = LOOK.finish; LOOK.finish = t => { CN.t = t; drawLabels(t); if (fin) fin(t); }; }
LOOK.plan = () => { for (const L of lblT()) {
  // chalk on the wall (round 1, 10 Dec: owner-approved PixelLab chalk sounds in sound/own/; the wipe is a chalk eraser, not a whoosh)
  const s = { STAMP: [['chalk-word', 0.2]], TAG: [['chalk-word', 0.2], ['chalk-line', 0.14, 0.5]], THINK: [['chalk-phrase', 0.18]], SUM: [['chalk-phrase', 0.2], ['chalk-line', 0.14, 0.6]],
    RING: [['chalk-circle', 0.22], ['chalk-word', 0.18, 0.4]], BIG: [['chalk-word', 0.3]], CROSS: [['chalk-word', 0.22], ['chalk-line', 0.28, 1.0]] }[L.style] || [];
  s.forEach(([n, g, d]) => sfx(L.t0 + (d || 0), n, g));
  if (!L.noWipe) sfx(L.w0, 'chalk-eraser', 0.06); } };
