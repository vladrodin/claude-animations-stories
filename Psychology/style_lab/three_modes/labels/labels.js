// Labels / on-screen text proposal: psychology channel style lab round 3 (7 Dec 2026). Pure 2D canvas, shoot.py contract.
// Owner: "labels go outside of their container and the colour is meh. Propose me different styles for different moments."
// THE CORE FIX (every label on every board goes through label()):
//   1. the container is sized FROM its text: measureText, then padding >= 0.45 x the biggest font size on every side;
//   2. text wraps to a max width (maxW) and lines are spaced from their real ink ascent / descent;
//   3. a built-in check: after drawing, every glyph box and every key-word mark box is grown by 0.45 x size (+ half the
//      outline) and its 8 edge points must sit inside the container's real drawn path (isPointInPath, so curves, notches,
//      torn edges and rotations are all honest). The container must also stay inside its panel. A failure is console.error.
//   4. key words: one idea per frame, shown by CONTRAST (cream on an accent block, ink on a highlighter swipe, an accent loop,
//      a stamp, neon), never by orange letters on cream.
const W = 1920, H = 1080, F = 'InkHand, "Comic Neue", sans-serif';
const PAL = { ink: '#22192B', cream: '#F6E9D0', paper: '#FFF6E6', teal: '#4F8188', mustard: '#E9A83A', terra: '#D4633F', num: '#C8402A',
  wood: '#C98B5A', sage: '#86A97A', indigo: '#3E4A8C', tee: '#FFCF3A', skin: '#F6C7A0', pink: '#F2A1AE', accent: '#FF5B2B',
  plum: '#5A2440',   // PROPOSED extra tone 1, "HQ plum" (already between Brain HQ's folds): the deep field for cream text
  rose: '#E68C9E',   // PROPOSED extra tone 2, "fold rose" (Brain HQ wall): pink fields that are not the mascot
  fold: '#B8566E' }; // (the brain's own fold line, STYLE.md mascot)
const SH = 'rgba(34,25,43,0.34)', MUTED = '#BFAFC0';
let PANEL = null; const CHK = { n: 0, fail: 0 };

// ---------- basics ----------------------------------------------------------------------------------------------------
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const font = (q, sz) => { q.font = `700 ${sz}px ${F}`; };
function polyPath(q, pts, close = true) { q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); if (close) q.closePath(); }
function inkPoly(q, pts, fill, lw = 6, stroke = PAL.ink, close = true) { q.save(); q.lineJoin = 'round'; q.lineCap = 'round'; polyPath(q, pts, close);
  if (fill) { q.fillStyle = fill; q.fill(); } if (lw) { q.lineWidth = lw; q.strokeStyle = stroke; q.stroke(); } q.restore(); }
function densify(pts, step = 14, close = true) { const out = []; const n = pts.length;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % n], k = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step));
    for (let j = 0; j < k; j++) out.push([ax + (bx - ax) * j / k, ay + (by - ay) * j / k]); }
  if (!close) out.push(pts[n - 1]); return out; }
// hand-inked wobble: a slow, smooth drift along the path (a marker line, not jitter)
function wobPts(pts, wob, seed) { const r = rnd(seed), p1 = r() * 6.28, p2 = r() * 6.28, f1 = 0.010 + r() * 0.008, f2 = 0.012 + r() * 0.008; let s = 0;
  return pts.map((p, i) => { if (i) s += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); return [p[0] + wob * Math.sin(s * f1 + p1), p[1] + wob * Math.sin(s * f2 + p2)]; }); }
function rrPts(x, y, w, h, r, step = 14) { r = Math.max(0, Math.min(r, w / 2, h / 2)); const pts = [];
  const edge = (ax, ay, bx, by) => { const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step)); for (let i = 0; i < n; i++) pts.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]); };
  const arc = (cx, cy, a0) => { if (r < 1) { pts.push([cx, cy]); return; } for (let i = 0; i < 10; i++) { const a = a0 + i / 10 * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x + r, y + r, Math.PI); edge(x + r, y, x + w - r, y); arc(x + w - r, y + r, 1.5 * Math.PI); edge(x + w, y + r, x + w, y + h - r);
  arc(x + w - r, y + h - r, 0); edge(x + w - r, y + h, x + r, y + h); arc(x + r, y + h - r, 0.5 * Math.PI); edge(x, y + h - r, x, y + r); return pts; }
function resample(pts, N) { const c = [0]; for (let i = 1; i <= pts.length; i++) { const a = pts[i - 1], b = pts[i % pts.length]; c.push(c[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const L = c[c.length - 1], out = []; let j = 0; for (let i = 0; i < N; i++) { const d = i / N * L; while (c[j + 1] < d) j++; const t = (d - c[j]) / (c[j + 1] - c[j] || 1), a = pts[j], b = pts[(j + 1) % pts.length];
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } return out; }
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }
function hand(q, x0, y0, x1, y1, lw, col = PAL.ink, seed = 1, wob = 3) { inkPoly(q, wobPts(densify([[x0, y0], [x1, y1]], 16, false), wob, seed), null, lw, col, false); }
function circle(q, x, y, r, fill, lw = 5, stroke = PAL.ink) { q.save(); q.beginPath(); q.arc(x, y, r, 0, 7); if (fill) { q.fillStyle = fill; q.fill(); } if (lw) { q.lineWidth = lw; q.strokeStyle = stroke; q.stroke(); } q.restore(); }

// ---------- text layout (sized from the words) -------------------------------------------------------------------------------
// '*KEY*' marks a key phrase (kept on one line). b: { s, size, maxW, lh, align, col, keyCol, key (KEY style), kpx, kpy, fx }
function parse(s) { const out = []; s.split(/(\*[^*]+\*)/).forEach(p => { if (!p) return; if (p.length > 2 && p[0] === '*' && p.endsWith('*')) out.push({ t: p.slice(1, -1), key: true });
  else p.split(/ +/).forEach(w => { if (w) out.push({ t: w, key: false }); }); }); return out; }
function layout(q, b) { const size = b.size; font(q, size); const sp = q.measureText(' ').width, kp = b.key ? (b.kpx ?? 0.24) * size : 0, ky = b.key ? (b.kpy ?? 0.2) * size : 0, lines = [];
  for (const para of String(b.s).split('\n')) { let cur = [], cw = 0;
    for (const t0 of parse(para)) { const tk = { ...t0 }; tk.w = q.measureText(tk.t).width + (tk.key ? 2 * kp : 0);
      if (b.maxW && cur.length && cw + sp + tk.w > b.maxW) { lines.push({ toks: cur, w: cw }); cur = []; cw = 0; }   // wrap
      tk.x = cur.length ? cw + sp : 0; cw = tk.x + tk.w; cur.push(tk); }
    lines.push({ toks: cur, w: cw }); }
  const capA = q.measureText('H').actualBoundingBoxAscent, lh = (b.lh ?? 1.2) * size;
  lines.forEach(l => { const m = q.measureText(l.toks.map(t => t.t).join(' ') || 'H'), k = l.toks.some(t => t.key);
    l.up = Math.max(m.actualBoundingBoxAscent, k ? capA + ky : 0); l.dn = Math.max(m.actualBoundingBoxDescent, k ? ky : 0, 0); });
  let y = lines[0].up; lines.forEach((l, i) => { if (i) y += Math.max(lh, lines[i - 1].dn + l.up + size * 0.14); l.base = y; });
  return { lines, w: Math.max(...lines.map(l => l.w)), h: y + lines[lines.length - 1].dn, size, kp, ky, capA }; }
// draws a laid-out block; returns every glyph box and key-mark box (for the fit check)
function drawLayout(q, L, x0, y0, W0, b) { const boxes = [];
  L.lines.forEach((l, li) => { const lx = x0 + (b.align === 'left' ? 0 : b.align === 'right' ? W0 - l.w : (W0 - l.w) / 2), by = y0 + l.base;
    l.toks.forEach(tk => { const tx = lx + tk.x + (tk.key ? L.kp : 0);
      if (tk.key && b.key) { const d = { x0: lx + tk.x, x1: lx + tk.x + tk.w, y0: by - L.capA - L.ky, y1: by + L.ky }; KEY[b.key](q, d, L.size, hash(tk.t) + li * 7); boxes.push({ ...d, t: tk.t + ' (mark)', sz: L.size }); }
      font(q, L.size); q.textAlign = 'left'; q.textBaseline = 'alphabetic'; q.fillStyle = tk.key ? (b.keyCol || b.col || PAL.ink) : (b.col || PAL.ink);
      if (b.fx) b.fx(q, tk.t, tx, by, L.size); else q.fillText(tk.t, tx, by);
      font(q, L.size); const m = q.measureText(tk.t); boxes.push({ x0: tx - m.actualBoundingBoxLeft, x1: tx + m.actualBoundingBoxRight, y0: by - m.actualBoundingBoxAscent, y1: by + m.actualBoundingBoxDescent, t: tk.t, sz: L.size }); }); });
  return boxes; }

// key-word marks: each fills its box d = the key phrase + kpx / kpy around it
const KEY = {
  block: (q, d, s, seed) => inkPoly(q, wobPts(rrPts(d.x0, d.y0, d.x1 - d.x0, d.y1 - d.y0, s * 0.14), 1.4, seed), PAL.accent, Math.max(3, s * 0.065)),
  pill: (q, d, s, seed) => inkPoly(q, wobPts(rrPts(d.x0, d.y0, d.x1 - d.x0, d.y1 - d.y0, (d.y1 - d.y0) / 2), 1, seed), PAL.accent, Math.max(3, s * 0.06)),
  plum: (q, d, s, seed) => inkPoly(q, wobPts(rrPts(d.x0, d.y0, d.x1 - d.x0, d.y1 - d.y0, s * 0.1), 2, seed), PAL.plum, 0),
  ink: (q, d, s, seed) => inkPoly(q, wobPts(rrPts(d.x0, d.y0, d.x1 - d.x0, d.y1 - d.y0, s * 0.1), 2, seed), PAL.ink, 0),
  swipe: (q, d, s, seed) => { const r = rnd(seed), sl = s * 0.16, y0 = d.y0 + (d.y1 - d.y0) * 0.1;   // a chisel-marker highlighter: slanted ends, slightly uneven
    const p = wobPts(densify([[d.x0 + sl, y0 + r() * 4], [d.x1, y0], [d.x1 - sl, d.y1], [d.x0, d.y1 - r() * 4]], 12), 2.2, seed);
    q.save(); q.globalCompositeOperation = 'multiply'; polyPath(q, p); q.fillStyle = 'rgba(233,168,58,0.92)'; q.fill(); q.restore(); },
  loop: (q, d, s, seed) => { const lw = Math.max(3, s * 0.08), m = lw * 1.6, pts = rrPts(d.x0 + m, d.y0 + m, d.x1 - d.x0 - 2 * m, d.y1 - d.y0 - 2 * m, (d.y1 - d.y0) / 2 - m, 8);
    const n = pts.length, st = Math.floor(n * 0.62), seq = []; for (let i = 0; i <= n * 1.14; i++) { const p = pts[(st + i) % n], g = i > n ? (i - n) / (n * 0.14) * lw * 0.9 : 0;
      const cx = (d.x0 + d.x1) / 2, cy = (d.y0 + d.y1) / 2, dl = Math.hypot(p[0] - cx, p[1] - cy) || 1; seq.push([p[0] + (p[0] - cx) / dl * g, p[1] - (p[1] - cy) / dl * g]); }
    inkPoly(q, wobPts(seq, s * 0.04, seed), null, lw, PAL.accent, false); },
  stamp: (q, d, s, seed) => { const r = rnd(seed), p = wobPts(rrPts(d.x0, d.y0, d.x1 - d.x0, d.y1 - d.y0, s * 0.06), 1.2, seed); q.save(); polyPath(q, p); q.fillStyle = PAL.accent; q.fill(); q.clip();
    const ins = s * 0.09; q.strokeStyle = 'rgba(255,246,230,0.95)'; q.lineWidth = Math.max(2, s * 0.045); q.strokeRect(d.x0 + ins, d.y0 + ins, d.x1 - d.x0 - 2 * ins, d.y1 - d.y0 - 2 * ins);
    q.fillStyle = 'rgba(255,246,230,0.55)'; const n = (d.x1 - d.x0) * (d.y1 - d.y0) / 260; for (let i = 0; i < n; i++) { q.beginPath(); q.arc(d.x0 + r() * (d.x1 - d.x0), d.y0 + r() * (d.y1 - d.y0), 0.6 + r() * 1.8, 0, 7); q.fill(); }
    q.restore(); },
};
function neonFx(q, t, x, y, s) { q.save(); q.lineJoin = 'round'; q.lineCap = 'round';
  q.shadowColor = 'rgba(255,91,43,0.95)'; q.shadowBlur = s * 0.6; q.strokeStyle = PAL.accent; q.lineWidth = s * 0.1; q.strokeText(t, x, y);
  q.shadowBlur = s * 0.22; q.strokeText(t, x, y); q.shadowBlur = 0; q.strokeStyle = '#FF9A70'; q.lineWidth = s * 0.06; q.strokeText(t, x, y);
  q.strokeStyle = '#FFF0E6'; q.lineWidth = s * 0.022; q.strokeText(t, x, y); q.restore(); }

// ---------- THE LABEL: container sized from its text, drawn, then checked -----------------------------------------------------
// blocks: one block or a stack; o: { x, y, rot, scale, pad (x size, >= 0.45), kx, ky (pad multipliers), pb (extra bottom px), square,
//   fill (null = invisible container), r, wob, lw, strokeCol, shadow, shape(box) -> pts, back/under/over(q, box, Ls, pts) hooks, dry }
function label(q, name, blocks, o = {}) {
  if (!Array.isArray(blocks)) blocks = [blocks];
  const maxS = Math.max(...blocks.map(b => b.size)), Ls = blocks.map(b => ({ b, L: layout(q, b) }));
  const lw = o.fill === null ? 0 : (o.lw ?? Math.max(4, Math.min(9, maxS * 0.12)));
  const rr = o.r ?? maxS * 0.3, pf = Math.max(o.pad ?? 0.55, 0.45 + (lw / 2 + 5 + (o.shape ? 0 : 0.3 * rr)) / maxS), px = maxS * pf * (o.kx ?? 1), py = maxS * pf * (o.ky ?? 1);   // never under 0.45 x size + the outline
  let tw = 0, th = 0; Ls.forEach((e, i) => { tw = Math.max(tw, e.L.w); e.y = th; th += e.L.h + (i < Ls.length - 1 ? (e.b.gap ?? maxS * 0.3) : 0); });
  let iw = Math.max(tw, o.minW || 0), ih = Math.max(th, o.minH || 0); if (o.square) iw = ih = Math.max(iw, ih);
  const pt = o.pt || 0, pb = o.pb || 0;
  const box = { x: -iw / 2 - px, y: -ih / 2 - py - pt, w: iw + 2 * px, h: ih + 2 * py + pt + pb, px, py, tw, th, iw, ih, size: maxS };
  if (o.dry) return box;
  const pts = o.shape ? o.shape(box) : wobPts(rrPts(box.x, box.y, box.w, box.h, rr), o.wob ?? 1.8, hash(name));
  q.save(); q.translate(o.x || 0, o.y || 0); if (o.rot) q.rotate(o.rot); if (o.scale) q.scale(o.scale, o.scale);
  o.back?.(q, box, Ls, pts);
  if (o.fill !== null) {
    if (o.shadow !== false) { q.save(); q.translate(o.sx ?? maxS * 0.1, o.sy ?? maxS * 0.14); polyPath(q, pts); q.fillStyle = o.shadowCol || SH; q.fill(); q.restore(); }
    polyPath(q, pts); q.fillStyle = o.fill || PAL.paper; q.fill(); }
  o.under?.(q, box, Ls, pts);
  if (lw) inkPoly(q, pts, null, lw, o.strokeCol || PAL.ink);
  const ink = []; let y = -ih / 2 + (ih - th) / 2 - (pt - pb) / 2 * 0;
  Ls.forEach(e => ink.push(...drawLayout(q, e.L, -iw / 2, y + e.y, iw, e.b)));
  const extra = o.over?.(q, box, Ls, pts) || [];
  fitCheck(q, name, pts, ink.concat(extra), maxS, lw);
  q.restore(); return box; }
function fitCheck(q, name, pts, boxes, size, lw) { CHK.n++; const m = q.getTransform(), bad = [];
  polyPath(q, pts);
  for (const b of boxes) { const need = (b.sz || size) * 0.45 + lw / 2, x0 = b.x0 - need, y0 = b.y0 - need, x1 = b.x1 + need, y1 = b.y1 + need, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
    for (const [x, y] of [[x0, y0], [xm, y0], [x1, y0], [x1, ym], [x1, y1], [xm, y1], [x0, y1], [x0, ym]]) { const p = m.transformPoint(new DOMPoint(x, y)); if (!q.isPointInPath(p.x, p.y)) { bad.push(b.t); break; } } }
  if (bad.length) { CHK.fail++; console.error(`LABEL FIT FAIL ${name}: "${bad.join('", "')}" is closer than 0.45 x size (+ half the outline) to its container`); }
  if (PANEL) for (const [x, y] of pts) { const p = m.transformPoint(new DOMPoint(x, y));
    if (p.x < PANEL.x - 1 || p.y < PANEL.y - 1 || p.x > PANEL.x + PANEL.w + 1 || p.y > PANEL.y + PANEL.h + 1) { CHK.fail++; console.error(`LABEL PANEL FAIL ${name}: its container leaves its panel`); break; } } }

// ---------- board chrome --------------------------------------------------------------------------------------------------------
function fitText(q, s, x, y, size, col, align = 'left', maxW = 0) { let sz = size; font(q, sz); while (maxW && q.measureText(s).width > maxW && sz > 12) font(q, --sz);
  q.fillStyle = col; q.textAlign = align; q.textBaseline = 'alphabetic'; q.fillText(s, x, y); return q.measureText(s).width; }
function board(q, title, sub) { q.fillStyle = PAL.ink; q.fillRect(0, 0, W, H); const w = fitText(q, title, 40, 74, 50, PAL.cream); fitText(q, sub, 40 + w + 28, 74, 30, MUTED, 'left', W - 120 - w); }
function caption(q, x, y, w, letter, name, use) { circle(q, x + 24, y + 24, 24, PAL.mustard, 0); font(q, 32); q.fillStyle = PAL.ink; q.textAlign = 'center'; q.fillText(letter, x + 24, y + 36);
  fitText(q, name, x + 62, y + 37, 36, PAL.cream, 'left', w - 66); fitText(q, use, x, y + 82, 25, MUTED, 'left', w); }
function panel(q, x, y, w, h, bg, content) { PANEL = { x, y, w, h }; q.save(); q.beginPath(); q.roundRect(x, y, w, h, 18); q.clip(); q.translate(x, y); bg(q, w, h); content(q, w, h); q.restore();
  q.save(); q.beginPath(); q.roundRect(x, y, w, h, 18); q.lineWidth = 4; q.strokeStyle = '#3A2E42'; q.stroke(); q.restore(); PANEL = null; }
function mini(q, x, y, w, draw) { panel(q, x, y, w, w * 9 / 16, () => {}, (q) => { q.scale(w / W, w / W); draw(q); }); }
const COLS3 = [0, 1, 2].map(i => 40 + i * (593 + 30));
function threeUp(q, title, sub, caps, bg, contents) { board(q, title, sub);
  caps.forEach((c, i) => caption(q, COLS3[i], 112, 593, 'ABC'[i], c[0], c[1]));
  contents.forEach((fn, i) => panel(q, COLS3[i], 220, 593, 830, bg, fn)); }

// ---------- backgrounds ---------------------------------------------------------------------------------------------------------
function kitchenBg(q, w, h) { q.fillStyle = PAL.teal; q.fillRect(0, 0, w, h);
  q.fillStyle = 'rgba(255,255,255,0.045)'; for (let x = 20; x < w; x += 74) q.fillRect(x, 0, 30, h);                 // flat wallpaper stripes
  inkPoly(q, wobPts(rrPts(-40, 120, 330, h - 250, 26), 1.5, 3), '#9DBB8F', 7);                                       // the fridge (light sage)
  inkPoly(q, wobPts(densify([[-40, 330], [290, 330]], 16, false), 1.2, 4), null, 6, PAL.ink, false);
  inkPoly(q, wobPts(rrPts(14, 200, 22, 100, 10), 1, 5), PAL.cream, 5); inkPoly(q, wobPts(rrPts(14, 370, 22, 130, 10), 1, 6), PAL.cream, 5);
  inkPoly(q, wobPts(rrPts(-20, h - 150, w + 40, 190, 0), 1.5, 7), PAL.wood, 7); q.fillStyle = '#B07A4E'; q.fillRect(0, h - 112, w, 112);
  hand(q, 0, h - 112, w, h - 112, 5, PAL.ink, 8, 2); }
function phone(q, x, y, k = 1) { q.save(); q.translate(x, y); q.rotate(-0.12); q.scale(k, k); inkPoly(q, wobPts(rrPts(-46, -26, 92, 52, 12), 0.8, 9), PAL.ink, 0);
  inkPoly(q, rrPts(-38, -19, 76, 38, 7), '#7FB3B9', 0); q.restore();
  for (const s of [-1, 1]) { hand(q, x + s * 62, y - 26, x + s * 74, y - 40, 5, PAL.ink, 30 + s, 1); hand(q, x + s * 66, y - 4, x + s * 82, y - 6, 5, PAL.ink, 33 + s, 1); } }
function hqBg(q, w, h) { q.fillStyle = PAL.plum; q.fillRect(0, 0, w, h); const r = rnd(41);
  for (let row = -1; row < 12; row++) { const y0 = row * 66 + 20, pts = []; for (let x = -40; x <= w + 40; x += 18) pts.push([x, y0 + Math.sin(x * 0.021 + row * 1.7) * 18 + Math.sin(x * 0.047 + row) * 7]);
    inkPoly(q, pts, null, 46, PAL.ink, false); inkPoly(q, pts, null, 34, PAL.rose, false); inkPoly(q, pts.map(([x, y]) => [x, y - 8]), null, 8, PAL.pink, false); }
  q.fillStyle = 'rgba(90,36,64,0.42)'; q.fillRect(0, 0, w, h);                                                                 // haze: the wall sits back
  const fy = h - 190; q.fillStyle = PAL.mustard; q.fillRect(0, fy, w, h - fy); hand(q, -10, fy, w + 10, fy, 7, PAL.ink, 42, 2);
  for (let i = -6; i <= 6; i++) hand(q, w / 2 + i * 70, fy, w / 2 + i * 190, h + 10, 4, 'rgba(34,25,43,0.55)', 50 + i, 2);
  for (const yy of [fy + 50, fy + 120]) hand(q, 0, yy, w, yy, 4, 'rgba(34,25,43,0.55)', yy, 2); }
function pageBg(q, w, h) { q.fillStyle = PAL.teal; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(74,46,24,0.28)'; q.fillRect(40, 40, w - 50, h - 50);
  inkPoly(q, wobPts(rrPts(26, 24, w - 52, h - 48, 10), 1.2, 61), PAL.cream, 6);
  q.save(); q.beginPath(); q.rect(30, 28, w - 60, h - 56); q.clip(); q.strokeStyle = 'rgba(233,168,58,0.55)'; q.lineWidth = 3;
  for (let y = 110; y < h - 30; y += 56) { q.beginPath(); q.moveTo(30, y); q.lineTo(w - 30, y); q.stroke(); }
  q.strokeStyle = 'rgba(212,99,63,0.6)'; q.lineWidth = 3; q.beginPath(); q.moveTo(92, 28); q.lineTo(92, h - 28); q.stroke(); q.restore();
  for (let y = 90; y < h - 40; y += 120) circle(q, 56, y, 13, PAL.teal, 4); }

// ---------- STORY: text that lives in the hero's world ---------------------------------------------------------------------------
const CHECKIN = 'What are you *CRAVING?*\nWhat are you *RESISTING?*';
// A: phone-app card (soft, rounded, a plum app bar; the key word is a cream-on-accent pill)
function phoneCard(q, name, x, y, s, rot = 0) {
  return label(q, name, [
    { s: 'CHECK-IN', size: s * 0.46, col: PAL.paper, align: 'left', gap: s * 0.72 },
    { s: 'What are you', size: s * 0.56, align: 'left', gap: s * 0.12 },
    { s: '*CRAVING?*', size: s, key: 'pill', kpx: 0.4, kpy: 0.2, keyCol: PAL.paper, align: 'left', gap: s * 0.4 },
    { s: 'What are you', size: s * 0.56, align: 'left', gap: s * 0.12 },
    { s: '*RESISTING?*', size: s, key: 'pill', kpx: 0.4, kpy: 0.2, keyCol: PAL.paper, align: 'left' }],
  { x, y, rot, fill: PAL.paper, r: s * 0.4, pad: 0.62, lw: 7,
    under: (q, b, Ls, pts) => { const hb = b.py + Ls[0].L.h + s * 0.36 + (b.ih - b.th) / 2; q.save(); polyPath(q, pts); q.clip(); q.fillStyle = PAL.plum; q.fillRect(b.x - 20, b.y - 20, b.w + 40, hb + 20);
      q.fillStyle = PAL.ink; q.fillRect(b.x - 20, b.y + hb, b.w + 40, 5); q.restore();
      circle(q, b.x + b.w - b.py - s * 0.14, b.y + hb / 2, s * 0.15, PAL.accent, 0); } }); }
function magnetNote(q, name, x, y, s, rot = -0.05) {
  return label(q, name, { s: 'NO SNACKS!', size: s, col: PAL.plum }, { x, y, rot, fill: PAL.mustard, r: s * 0.32, lw: 6,
    over: (q, b) => { circle(q, 0, b.y + 4, s * 0.2, PAL.accent, 5); circle(q, -s * 0.06, b.y - 1, s * 0.06, 'rgba(255,246,230,0.8)', 0); return []; } }); }
// B: torn paper scrap with tape, handwritten; the key word sits on a mustard highlighter swipe
function tornShape(seed, edge = 'bottom') { return b => { const r = rnd(seed), pts = densify([[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h]], 18, false);
  const n = Math.round(b.w / 22); for (let i = 1; i <= n; i++) pts.push([b.x + b.w - i * b.w / n, b.y + b.h + (i % 2 ? 4 + r() * 10 : -1 + r() * 4)]);
  pts.push(...densify([[b.x, b.y + b.h], [b.x, b.y]], 18, false)); return wobPts(pts, 1.4, seed); }; }
function tape(q, x, y, w, rot, col = 'rgba(134,169,122,0.82)') { q.save(); q.translate(x, y); q.rotate(rot); const hh = 22;
  const pts = [[-w / 2, -hh]]; for (let i = 0; i <= 6; i++) pts.push([-w / 2 + i * w / 6, -hh + (i % 2 ? 0 : -3)]); pts.push([w / 2, -hh], [w / 2 - 4, 0], [w / 2, hh]);
  for (let i = 6; i >= 0; i--) pts.push([-w / 2 + i * w / 6, hh + (i % 2 ? 0 : 3)]); pts.push([-w / 2 + 4, 0]);
  inkPoly(q, pts, col, 3, 'rgba(34,25,43,0.7)'); q.restore(); }
function paperScrap(q, name, x, y, s, rot = -0.025, maxW = 420) {
  return label(q, name, { s: CHECKIN, size: s, key: 'swipe', kpx: 0.16, kpy: 0.16, lh: 1.3, maxW, align: 'left' },
    { x, y, rot, fill: PAL.paper, pad: 0.62, lw: 6, shape: tornShape(hash(name)), sx: 8, sy: 12,
      under: (q, b, Ls, pts) => { q.save(); polyPath(q, pts); q.clip(); q.strokeStyle = 'rgba(79,129,136,0.25)'; q.lineWidth = 2; for (let yy = b.y + b.py * 0.55; yy < b.y + b.h; yy += s * 0.62) { q.beginPath(); q.moveTo(b.x, yy); q.lineTo(b.x + b.w, yy); q.stroke(); } q.restore(); },
      over: (q, b) => { tape(q, 0, b.y, s * 2.6, 0.04); return []; } }); }
function stickyNote(q, name, x, y, s, rot = 0.05) {
  return label(q, name, { s: 'NO\nSNACKS!', size: s, lh: 1.25 }, { x, y, rot, fill: PAL.tee, pad: 0.58, square: true, lw: 6,
    shape: b => { const c = b.py * 1.1; return wobPts(densify([[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h - c], [b.x + b.w - c, b.y + b.h], [b.x, b.y + b.h]], 16), 1.4, 11); },
    over: (q, b, Ls) => { const c = b.py * 1.1; inkPoly(q, [[b.x + b.w, b.y + b.h - c], [b.x + b.w - c * 0.9, b.y + b.h - c * 0.75], [b.x + b.w - c, b.y + b.h]], PAL.mustard, 5);
      const L = Ls[0].L, l0 = L.lines[0], yb = -b.ih / 2 + (b.ih - b.th) / 2 + l0.base + s * 0.16;
      hand(q, -l0.w / 2 - 6, yb, l0.w / 2 + 10, yb - 2, 6, PAL.accent, 71, 2); hand(q, -l0.w / 2, yb + 11, l0.w / 2 + 4, yb + 10, 5, PAL.accent, 72, 2);
      tape(q, 0, b.y + 2, s * 1.8, -0.06, 'rgba(255,246,230,0.75)'); return [{ x0: -l0.w / 2 - 8, x1: l0.w / 2 + 12, y0: yb - 6, y1: yb + 16, t: 'underline' }]; } }); }
// C: comic bubble that speaks from its object; key word is cream on a tilted accent block
function bubbleShape(seed, tip, base) { return b => { const pts = rrPts(b.x, b.y, b.w, b.h, Math.min(b.px, b.py) * 0.95, 14), out = [], yB = b.y + b.h;
  let done = false; for (const p of pts) { const onB = Math.abs(p[1] - yB) < 0.5 && p[0] > b.x + 2 && p[0] < b.x + b.w - 2;
    if (onB && p[0] < base + 26 && p[0] > base - 26) { if (!done) { out.push([base + 26, yB], tip, [base - 26, yB]); done = true; } continue; } out.push(p); }
  return wobPts(densify(out, 14), 1.6, seed); }; }
function speechBubble(q, name, x, y, s, tipLocal, baseX = 60, maxW = 430, text = CHECKIN) {
  return label(q, name, { s: text, size: s, key: 'block', kpx: 0.2, kpy: 0.18, keyCol: PAL.paper, lh: 1.32, maxW },
    { x, y, fill: PAL.paper, pad: 0.82, lw: 7, shape: bubbleShape(hash(name), tipLocal, baseX) }); }
function burstShape(seed, n = 26, len = 0.32) { return b => { const r = rnd(seed), m0 = Math.min(b.w, b.h) * 0.06, base = resample(rrPts(b.x - m0, b.y - m0, b.w + 2 * m0, b.h + 2 * m0, m0, 6), n * 2), L = Math.min(b.w, b.h) * len;
  return base.map(([x, y], i) => { if (i % 2 === 0) return [x, y]; const d = Math.hypot(x, y) || 1, k = L * (0.65 + r() * 0.7); return [x + x / d * k, y + y / d * k]; }); }; }
function shoutBurst(q, name, x, y, s, rot = -0.07) {
  return label(q, name, { s: 'NO\nSNACKS!', size: s, col: PAL.paper, lh: 1.12 }, { x, y, rot, fill: PAL.accent, pad: 0.5, lw: 6, shape: burstShape(hash(name), 13, 0.42) }); }

// ---------- MECHANISM: signage inside Brain HQ -----------------------------------------------------------------------------------
function rivet(q, x, y, r) { circle(q, x, y, r, '#E8D6B8', Math.max(2.5, r * 0.4)); circle(q, x - r * 0.3, y - r * 0.3, r * 0.3, '#FFF8EC', 0); }
function plaque(q, name, text, x, y, s, fill, col, rot = 0) {
  return label(q, name, { s: text, size: s, col }, { x, y, rot, fill, r: s * 0.2, pad: 0.62, kx: 1.3, lw: 7, wob: 1,
    under: (q, b) => { const i = s * 0.17; inkPoly(q, rrPts(b.x + i, b.y + i, b.w - 2 * i, b.h - 2 * i, s * 0.12), null, 3, col === PAL.ink ? 'rgba(34,25,43,0.5)' : 'rgba(255,246,230,0.6)'); },
    over: (q, b) => { const i = s * 0.3; for (const [xx, yy] of [[b.x + i, b.y + i], [b.x + b.w - i, b.y + i], [b.x + i, b.y + b.h - i], [b.x + b.w - i, b.y + b.h - i]]) rivet(q, xx, yy, s * 0.085); return []; } }); }
function hangTag(q, name, text, x, y, s, fill = PAL.paper, rot = 0.08, hookY = -90) {
  return label(q, name, { s: text, size: s, maxW: s * 5.2, lh: 1.15 }, { x, y, rot, fill, pad: 0.55, kx: 1.1, pt: s * 0.45, lw: 5,
    shape: b => { const c = s * 0.45; return wobPts(densify([[b.x + c, b.y], [b.x + b.w - c, b.y], [b.x + b.w, b.y + c], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h], [b.x, b.y + c]], 14), 1.2, hash(name)); },
    back: (q, b) => { hand(q, -b.w * 0.22, b.y + s * 0.4, 0, b.y + hookY, 3.5, PAL.ink, 81, 1); hand(q, b.w * 0.22, b.y + s * 0.4, 0, b.y + hookY, 3.5, PAL.ink, 82, 1); circle(q, 0, b.y + hookY, 7, PAL.mustard, 4); },
    over: (q, b) => { circle(q, -b.w * 0.22, b.y + s * 0.4, s * 0.1, PAL.plum, 3); circle(q, b.w * 0.22, b.y + s * 0.4, s * 0.1, PAL.plum, 3); return []; } }); }
function banner(q, name, text, x, y, s, fill, col, ropeTop) {
  const pb = s * 0.55;
  return label(q, name, { s: text, size: s, col }, { x, y, fill, pad: 0.6, kx: 1.25, pb, pt: s * 0.3, lw: 7, sy: s * 0.18,
    shape: b => { const yb = b.y + b.h, n = 3, pts = [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, yb]]; for (let i = 1; i < 2 * n; i++) pts.push([b.x + b.w - i * b.w / (2 * n), yb - (i % 2 ? pb * 0.95 : 0)]);
      pts.push([b.x, yb]); return wobPts(densify(pts, 14), 1.4, hash(name)); },
    back: (q, b) => { const ry = b.y + 2; hand(q, b.x - s * 0.2, ry, 0, b.y - ropeTop, 4, PAL.ink, 91, 1); hand(q, b.x + b.w + s * 0.2, ry, 0, b.y - ropeTop, 4, PAL.ink, 92, 1); circle(q, 0, b.y - ropeTop, 8, PAL.mustard, 4); },
    under: (q, b, Ls, pts) => { q.save(); polyPath(q, pts); q.clip(); q.fillStyle = 'rgba(34,25,43,0.12)'; for (let i = 1; i < 6; i += 2) q.fillRect(b.x + i * b.w / 6 - 6, b.y, 12, b.h); q.restore(); },
    over: (q, b) => { inkPoly(q, wobPts(rrPts(b.x - s * 0.3, b.y - s * 0.1, b.w + s * 0.6, s * 0.24, s * 0.12), 0.8, 93), PAL.wood, 5); return []; } }); }
function cardSign(q, name, text, x, y, s, rot = -0.07) {
  return label(q, name, { s: text, size: s, maxW: s * 4.4, lh: 1.1 }, { x, y, rot, fill: '#D9A574', pad: 0.55, lw: 5, shape: tornShape(hash(name)),
    back: (q, b) => { hand(q, b.x + b.w * 0.15, b.y + 10, 0, b.y - 70, 3.5, PAL.ink, 95, 1); hand(q, b.x + b.w * 0.85, b.y + 10, 0, b.y - 70, 3.5, PAL.ink, 96, 1); circle(q, 0, b.y - 70, 7, PAL.ink, 0); } }); }
function neonSign(q, name, text, x, y, s) {
  return label(q, name, { s: text, size: s, fx: neonFx }, { x, y, fill: '#2B1A31', r: s * 0.22, pad: 0.6, kx: 1.15, lw: 7, wob: 0.8,
    back: (q, b) => { q.save(); q.globalCompositeOperation = 'screen'; const g = q.createRadialGradient(0, 0, 0, 0, 0, b.w * 0.9); g.addColorStop(0, 'rgba(255,91,43,0.55)'); g.addColorStop(1, 'rgba(255,91,43,0)');
      q.fillStyle = g; q.fillRect(-b.w * 1.2, -b.w, b.w * 2.4, b.w * 2); q.restore(); },
    under: (q, b) => { inkPoly(q, rrPts(b.x + 8, b.y + 8, b.w - 16, b.h - 16, s * 0.15), null, 2.5, 'rgba(230,140,158,0.55)'); },
    over: (q, b) => { for (const xx of [b.x + 18, b.x + b.w - 18]) for (const yy of [b.y + 18, b.y + b.h - 18]) circle(q, xx, yy, 5, '#7A6A80', 2); return []; } }); }
function woodSign(q, name, text, x, y, s, rot = 0.025) {
  return label(q, name, { s: text, size: s }, { x, y, rot, fill: PAL.wood, r: s * 0.08, pad: 0.55, kx: 1.15, lw: 7,
    under: (q, b, Ls, pts) => { q.save(); polyPath(q, pts); q.clip(); for (let i = 0; i < 5; i++) hand(q, b.x + 10 + i * 37, b.y + b.h * (0.2 + i * 0.15), b.x + b.w * (0.3 + i * 0.1), b.y + b.h * (0.22 + i * 0.15), 2.5, 'rgba(120,70,40,0.5)', 120 + i, 2); q.restore(); },
    over: (q, b) => { for (const xx of [b.x + s * 0.26, b.x + b.w - s * 0.26]) { circle(q, xx, 0, s * 0.07, '#8E5A3A', 2.5); } return []; } }); }

// ---------- NOTEBOOK: the study page ---------------------------------------------------------------------------------------------
const RESULT = '*WEAKER* desires\n*LESS* inner conflict\n*LESS* resistance';
function resultCard(q, name, x, y, s, key, o = {}) {
  const kp = { swipe: [0.14, 0.16], loop: [0.36, 0.34], stamp: [0.3, 0.22] }[key];
  return label(q, name, { s: RESULT, size: s, key, kpx: kp[0], kpy: kp[1], keyCol: key === 'stamp' ? PAL.paper : PAL.ink, lh: key === 'loop' ? 1.62 : 1.45, align: 'left', maxW: 470 },
    { x, y, fill: PAL.paper, r: 6, pad: 0.6, lw: 6, sx: 8, sy: 11, shadowCol: 'rgba(74,46,24,0.3)', ...o }); }
function plumTab(q, name, text, x, y, s) { return label(q, name, { s: text, size: s, col: PAL.paper, maxW: 440 }, { x, y, fill: PAL.plum, r: s * 0.25, pad: 0.5, kx: 1.1, lw: 5 }); }
function sketchBox(q, name, blocks, x, y) { return label(q, name, blocks, { x, y, fill: 'rgba(255,246,230,0.0)', shadow: false, pad: 0.6, lw: 5,
  shape: b => wobPts(densify([[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]], 14), 2.4, hash(name)),
  over: (q, b) => { inkPoly(q, wobPts(densify([[b.x + 6, b.y - 5], [b.x + b.w + 5, b.y + 4], [b.x + b.w - 4, b.y + b.h + 5], [b.x - 5, b.y + b.h - 3]], 16), 3, hash(name) + 1), null, 2.5); return []; } }); }
function washi(q, name, text, x, y, s, rot = -0.03, col = 'rgba(134,169,122,0.85)') {
  return label(q, name, { s: text, size: s, maxW: 460 }, { x, y, rot, fill: col, pad: 0.5, kx: 1.3, lw: 0, shadow: false,
    shape: b => { const pts = [], z = s * 0.22; for (let i = 0; i <= 8; i++) pts.push([b.x + (i % 2 ? z : 0), b.y + i * b.h / 8]);
      const R = []; for (let i = 0; i <= 8; i++) R.push([b.x + b.w - (i % 2 ? z : 0), b.y + b.h - i * b.h / 8]); return densify(pts.concat(R), 14); },
    under: (q, b, Ls, pts) => { q.save(); polyPath(q, pts); q.clip(); q.strokeStyle = 'rgba(255,246,230,0.35)'; q.lineWidth = 6; for (let xx = b.x - b.h; xx < b.x + b.w; xx += 26) { q.beginPath(); q.moveTo(xx, b.y + b.h); q.lineTo(xx + b.h, b.y); q.stroke(); } q.restore(); } }); }
function bigStamp(q, name, text, x, y, s, rot = -0.14) {
  return label(q, name, { s: text, size: s, col: PAL.paper }, { x, y, rot, fill: PAL.accent, r: s * 0.08, pad: 0.55, kx: 1.1, lw: 0, shadow: false,
    under: (q, b) => { const i = s * 0.14; inkPoly(q, rrPts(b.x + i, b.y + i, b.w - 2 * i, b.h - 2 * i, s * 0.05), null, s * 0.06, 'rgba(255,246,230,0.95)'); },
    over: (q, b, Ls, pts) => { const r = rnd(5); q.save(); polyPath(q, pts); q.clip(); q.fillStyle = 'rgba(246,233,208,0.7)'; for (let i = 0; i < 260; i++) { q.beginPath(); q.arc(b.x + r() * b.w, b.y + r() * b.h, 0.8 + r() * 2.4, 0, 7); q.fill(); } q.restore(); return []; } }); }

// ---------- the brain mascot (copied from test1_discipline/scene.js) ---------------------------------------------------------------
function brainPath(q, cx, cy, w, h) { q.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a0 = Math.PI + i / N * Math.PI * 2; const x = cx + Math.cos(a0) * w, y = cy + Math.sin(a0) * h * (Math.sin(a0) > 0 ? 0.82 : 1);
    if (i === 0) q.moveTo(x, y); else { const am = Math.PI + (i - 0.5) / N * Math.PI * 2, bx = cx + Math.cos(am) * w * 1.16, by = cy + Math.sin(am) * h * 1.16 * (Math.sin(am) > 0 ? 0.82 : 1); q.quadraticCurveTo(bx, by, x, y); } }
  q.closePath(); }
function drawBrain(q, bx, by, hands, mood = 'focus') {
  const curl = (x, y, r, a0, a1, w = 7) => { q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, r, a0, a1); q.stroke(); };
  q.save(); q.lineJoin = 'round';
  q.save(); q.translate(bx + 150, by - 120); q.rotate(0.75); q.strokeStyle = PAL.ink; q.lineWidth = 6;
  q.fillStyle = PAL.tee; q.beginPath(); q.rect(-14, -70, 28, 120); q.fill(); q.stroke();
  q.fillStyle = PAL.pink; q.beginPath(); q.rect(-14, -96, 28, 26); q.fill(); q.stroke();
  q.fillStyle = '#F3D2A8'; q.beginPath(); q.moveTo(-14, 50); q.lineTo(14, 50); q.lineTo(0, 86); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(-5, 74); q.lineTo(5, 74); q.lineTo(0, 86); q.closePath(); q.fill(); q.restore();
  brainPath(q, bx, by - 40, 150, 104); q.fillStyle = PAL.pink; q.fill(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.stroke();
  q.strokeStyle = '#B8566E'; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 62); q.stroke();
  curl(bx - 84, by - 100, 24, 3.6, 5.9); curl(bx - 112, by - 50, 18, 4.3, 6.6); curl(bx + 84, by - 100, 24, 3.5, 5.8); curl(bx + 112, by - 50, 18, 2.9, 5.1);
  curl(bx - 52, by - 46, 16, 3.4, 5.6); curl(bx + 52, by - 46, 16, 3.8, 6.0);
  if (mood === 'smug') for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, by - 8], [bx + s * 16, by + 2]], 8, PAL.ink, 70 + s, 0);
  else for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, by - 2], [bx + s * 16, by - 2]], 8, PAL.ink, 70 + s, 0);
  q.strokeStyle = PAL.ink; for (const s of [-1, 1]) { q.fillStyle = '#FFFFFF'; q.lineWidth = 6; q.beginPath(); q.ellipse(bx + s * 36, by + 24, 20, 22, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(bx + s * 36 + 2, by + 32, 9, 0, 7); q.fill();
    if (mood === 'smug') { q.fillStyle = PAL.pink; q.fillRect(bx + s * 36 - 22, by, 44, 18); inkLine(q, [[bx + s * 36 - 20, by + 18], [bx + s * 36 + 20, by + 18]], 6, PAL.ink, 75 + s, 0); } }
  if (mood === 'smug') inkLine(q, [[bx - 22, by + 58], [bx, by + 66], [bx + 24, by + 56]], 7, PAL.ink, 77, 0);
  for (const [[hx, hy], s] of [[hands[0], -1], [hands[1], 1]]) { inkLine(q, [[bx + s * 118, by + 30], [bx + s * 170, by + 58], [hx, hy]], 8, PAL.ink, 80 + s, 0);
    q.fillStyle = PAL.pink; q.lineWidth = 6; q.strokeStyle = PAL.ink; q.beginPath(); q.arc(hx, hy, 17, 0, 7); q.fill(); q.stroke(); }
  q.restore(); }

// ---------- PUNCH: full-frame word moments (drawn at 1920x1080, scaled into the board) -------------------------------------------
const PUNCH = [{ s: 'THEY WERE', size: 118 }, { s: '*NEVER*', size: 270 }, { s: 'IN THE FIGHT.', size: 136 }];
function rays(q, cx, cy, col, n = 28) { q.save(); q.fillStyle = col; for (let i = 0; i < n; i += 2) { const a0 = i / n * 6.283, a1 = (i + 1) / n * 6.283;
  q.beginPath(); q.moveTo(cx, cy); q.lineTo(cx + Math.cos(a0) * 3000, cy + Math.sin(a0) * 3000); q.lineTo(cx + Math.cos(a1) * 3000, cy + Math.sin(a1) * 3000); q.fill(); } q.restore(); }
function punchA(q) { q.fillStyle = PAL.accent; q.fillRect(0, 0, W, H); rays(q, 760, 520, 'rgba(200,64,42,0.18)');
  label(q, 'punchA type', PUNCH.map((b, i) => ({ ...b, col: PAL.ink, keyCol: PAL.paper, key: i === 1 ? 'ink' : undefined, kpx: 0.12, kpy: 0.1, gap: 26 })), { x: 760, y: 520, fill: null, pad: 0.45 });
  q.save(); q.translate(1600, 905); q.scale(1.55, 1.55); q.rotate(-0.08); drawBrain(q, 0, 0, [[-150, 118], [150, 118]], 'smug'); q.restore();
  q.fillStyle = PAL.ink; q.fillRect(0, H - 22, W, 22); }
function punchB(q) { q.fillStyle = PAL.plum; q.fillRect(0, 0, W, H); const r = rnd(17);
  const skins = [[PAL.paper, PAL.ink], [PAL.mustard, PAL.ink], [PAL.teal, PAL.paper], [PAL.sage, PAL.ink], [PAL.cream, PAL.ink], [PAL.pink, PAL.ink], [PAL.tee, PAL.ink], [PAL.wood, PAL.ink]];
  const rows = [['THEY WERE', 98], ['NEVER', 160], ['IN THE', 108], ['FIGHT.', 116]], built = [];
  for (const [t, base] of rows) { const row = []; for (const ch of t) { if (ch === ' ') { row.push({ sp: base * 0.9 }); continue; }
      const key = t === 'NEVER', sz = Math.round(base * (key ? 0.95 + r() * 0.14 : 0.86 + r() * 0.26)), sk = key ? [PAL.accent, PAL.paper] : skins[Math.floor(r() * skins.length)];
      const o = { fill: sk[0], pad: 0.5, rot: (r() - 0.5) * 0.2, r: 3, wob: 2.4, lw: 5, sx: 8, sy: 10 }, blk = { s: ch, size: sz, col: sk[1] };
      row.push({ ch, blk, o, b: label(q, '', blk, { ...o, dry: true }) }); } built.push(row); }
  const rowW = row => row.reduce((a, e) => a + (e.sp ?? e.b.w + 12), 0), rowH = row => Math.max(...row.filter(e => e.b).map(e => e.b.h));
  let y = H / 2 - (built.reduce((a, rw) => a + rowH(rw), 0) + 3 * 14) / 2;
  built.forEach((row, ri) => { let x = W / 2 - rowW(row) / 2; const hh = rowH(row);
    row.forEach((e, ci) => { if (e.sp) { x += e.sp; return; } label(q, `ransom ${ri}.${ci} ${e.ch}`, e.blk, { ...e.o, x: x + e.b.w / 2, y: y + hh / 2 + (r() - 0.5) * 16 }); x += e.b.w + 12; });
    y += hh + 14; }); }
function punchC(q) { q.fillStyle = PAL.mustard; q.fillRect(0, 0, W, H); const r = rnd(23), cx = 960, cy = 540;
  for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283 + r() * 0.05, r0 = 560 + r() * 160; hand(q, cx + Math.cos(a) * r0 * 1.25, cy + Math.sin(a) * r0 * 0.78, cx + Math.cos(a) * 1500, cy + Math.sin(a) * 1000, 4 + r() * 8, PAL.ink, 300 + i, 1); }
  for (let i = 0; i < 26; i++) { const a = r() * 6.283, d = 600 + r() * 260; circle(q, cx + Math.cos(a) * d * 1.3, cy + Math.sin(a) * d * 0.75, 5 + r() * 16, PAL.ink, 0); }
  label(q, 'punchC burst', [{ s: 'THEY WERE', size: 98, col: PAL.paper, gap: 18 }, { s: '*NEVER*', size: 210, col: PAL.paper, key: 'block', keyCol: PAL.paper, kpx: 0.16, kpy: 0.12, gap: 18 }, { s: 'IN THE FIGHT.', size: 108, col: PAL.paper }],
    { x: cx, y: cy, rot: -0.04, fill: PAL.ink, pad: 0.45, lw: 0, shadowCol: 'rgba(34,25,43,0.35)', sx: 22, sy: 26, shape: burstShape(29, 22, 0.24) }); }

// ---------- TITLES: chapter cards + citation lower-thirds --------------------------------------------------------------------------
const CHAP = 'WHY *FORCING* FAILS', CITE = 'Hofmann et al., 2012';
function noteScene(q) { q.fillStyle = PAL.teal; q.fillRect(0, 0, W, H); q.save(); q.translate(1010, 470); q.rotate(-0.03);
  q.fillStyle = 'rgba(74,46,24,0.3)'; q.fillRect(-560, -390, 1160, 860); inkPoly(q, wobPts(rrPts(-580, -420, 1160, 860, 10), 1.5, 3), PAL.cream, 7);
  q.strokeStyle = 'rgba(233,168,58,0.55)'; q.lineWidth = 4; for (let y = -320; y < 420; y += 72) { q.beginPath(); q.moveTo(-575, y); q.lineTo(575, y); q.stroke(); }
  for (let i = 0; i < 6; i++) hand(q, -460, -260 + i * 108, -460 + 300 + (i * 173) % 600, -262 + i * 108, 14, 'rgba(34,25,43,0.75)', 400 + i, 3); q.restore();
  q.save(); q.translate(1500, 560); q.scale(1.1, 1.1); drawBrain(q, 0, 0, [[-150, 80], [150, 80]], 'focus'); q.restore(); }
function chapterA(q) { q.fillStyle = PAL.teal; q.fillRect(0, 0, W, H); q.fillStyle = 'rgba(255,255,255,0.04)'; for (let x = 0; x < W; x += 120) q.fillRect(x, 0, 50, H);
  const card = { s: CHAP, size: 150, key: 'swipe', kpx: 0.12, kpy: 0.14, maxW: 1300 }, co = { x: 960, y: 570, fill: PAL.paper, r: 10, pad: 0.6, kx: 1.2, lw: 8, sx: 18, sy: 22, shadowCol: 'rgba(34,25,43,0.38)' };
  const b = label(q, 'chapA dry', card, { ...co, dry: true }), tabO = { s: 'CHAPTER 2', size: 72, col: PAL.paper };
  const tb = label(q, 'chapA tab dry', tabO, { pad: 0.5, kx: 1.2, pb: 60, dry: true });
  label(q, 'chapA tab', tabO, { x: 960 + b.x + tb.w / 2 + 40, y: 570 + b.y - tb.h / 2 + 62, fill: PAL.plum, pad: 0.5, kx: 1.2, pb: 60, r: 14, lw: 7, shadow: false });
  label(q, 'chapA card', card, { ...co, under: (q, bb) => { q.strokeStyle = 'rgba(79,129,136,0.35)'; q.lineWidth = 3; for (let y = bb.y + bb.py * 0.7 + 60; y < bb.y + bb.h - 10; y += 70) { q.beginPath(); q.moveTo(bb.x + 10, y); q.lineTo(bb.x + bb.w - 10, y); q.stroke(); }
    q.strokeStyle = 'rgba(212,99,63,0.7)'; q.beginPath(); q.moveTo(bb.x + 10, bb.y + bb.py * 0.6); q.lineTo(bb.x + bb.w - 10, bb.y + bb.py * 0.6); q.stroke(); } }); }
function lowerA(q) { noteScene(q); const blk = [{ s: 'STUDY', size: 36, col: PAL.terra, align: 'left', gap: 12 }, { s: CITE, size: 68, align: 'left' }];
  const b = label(q, 'lowA dry', blk, { pad: 0.55, dry: true }); label(q, 'lowA tag', blk, { x: 110 + b.w / 2, y: 930 - b.h / 2, fill: PAL.paper, pad: 0.55, lw: 6, shape: tornShape(31),
    over: (q, bb) => { tape(q, bb.x + 30, bb.y + 10, 120, -0.5); return []; } }); }
function chapterB(q) { q.fillStyle = PAL.plum; q.fillRect(0, 0, W, H); rays(q, 960, 600, 'rgba(255,255,255,0.03)', 40);
  label(q, 'chapB pill', { s: 'CHAPTER 2', size: 66, col: PAL.plum }, { x: 960, y: 320, fill: PAL.mustard, r: 40, pad: 0.5, kx: 1.6, lw: 6 });
  label(q, 'chapB title', { s: CHAP, size: 150, col: PAL.paper, key: 'block', keyCol: PAL.paper, kpx: 0.16, kpy: 0.14, maxW: 1100, lh: 1.15 }, { x: 960, y: 640, fill: null, pad: 0.45 }); }
function lowerB(q) { noteScene(q); const blk = { s: 'Hofmann et al., *2012*', size: 68, col: PAL.paper, key: 'pill', keyCol: PAL.paper, kpx: 0.36, kpy: 0.16 };
  const o = { pad: 0.5, kx: 2.6, lw: 6, shape: bb => wobPts(rrPts(bb.x, bb.y, bb.w, bb.h, bb.h / 2), 1, 5) }, b = label(q, 'lowB dry', blk, { ...o, dry: true }); label(q, 'lowB bar', blk, { ...o, x: 100 + b.w / 2, y: 920, fill: PAL.plum }); }
function ribbonShape(seed, d) { return b => wobPts(densify([[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w - d, b.y + b.h / 2], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h], [b.x + d, b.y + b.h / 2]], 14), 1.5, seed); }
function ribbonTails(q, b, d, col = PAL.terra) { for (const s of [-1, 1]) { const x0 = s < 0 ? b.x : b.x + b.w;
  inkPoly(q, [[x0 - s * d * 0.6, b.y + b.h * 0.35], [x0 + s * d * 2.2, b.y + b.h * 0.35], [x0 + s * d * 1.4, b.y + b.h * 0.85], [x0 + s * d * 2.2, b.y + b.h * 1.35], [x0 - s * d * 0.6, b.y + b.h * 1.35]], col, 6); } }
function chapterC(q) { q.fillStyle = PAL.mustard; q.fillRect(0, 0, W, H); rays(q, 960, 560, 'rgba(255,207,58,0.55)', 36);
  label(q, 'chapC badge', { s: '2', size: 120, col: PAL.paper }, { x: 960, y: 290, fill: PAL.plum, pad: 0.6, lw: 7, shape: b => { const R = Math.hypot(b.w, b.h) / 2; return wobPts(resample(rrPts(-R, -R, 2 * R, 2 * R, R, 6), 90), 1.5, 7); } });
  const d = 56; label(q, 'chapC ribbon', { s: CHAP, size: 120, key: 'loop', kpx: 0.34, kpy: 0.36 }, { x: 960, y: 640, fill: PAL.paper, pad: 0.5, kx: 2.1, lw: 8, shape: ribbonShape(8, d), back: (q, b) => ribbonTails(q, b, d) }); }
function lowerC(q) { noteScene(q); const blk = { s: CITE, size: 68 }, d = 34, o = { pad: 0.5, kx: 2.0 };
  const b = label(q, 'lowC dry', blk, { ...o, dry: true }); label(q, 'lowC ribbon', blk, { ...o, x: 150 + b.w / 2, y: 920, fill: PAL.paper, lw: 6, shape: ribbonShape(9, d), back: (q, bb) => ribbonTails(q, bb, d, PAL.teal) }); }

// ---------- the boards --------------------------------------------------------------------------------------------------------------
const FR = {
  story: q => threeUp(q, 'STORY', 'text that lives in the hero\'s world: the phone check-in + the fridge note', [
      ['Phone-app card', 'Soft rounded UI, plum app bar. Key word: cream on an accent pill.'],
      ['Torn paper + sticky note', 'Handwritten, taped. Key word: ink on a mustard highlighter swipe.'],
      ['Comic bubble from the object', 'The text speaks from its source. Key: cream on an accent block.']], kitchenBg, [
      (q, w, h) => { phone(q, w - 110, h - 70); phoneCard(q, 'storyA card', w / 2 + 34, 300, 60); magnetNote(q, 'storyA magnet', 175, 650, 46); },
      (q, w, h) => { phone(q, w - 110, h - 70); paperScrap(q, 'storyB scrap', w / 2 + 40, 280, 54, -0.025, 440); stickyNote(q, 'storyB sticky', 160, 650, 52); },
      (q, w, h) => { phone(q, w - 110, h - 70); speechBubble(q, 'storyC bubble', w / 2 + 30, 260, 52, [170, 420], 110, 440); shoutBurst(q, 'storyC burst', 190, 630, 40); }]),
  mechanism: q => threeUp(q, 'MECHANISM', 'signage inside Brain HQ: the team signs + OUT TO LUNCH', [
      ['Enamel plaques', 'Riveted, pinstriped, industrial. The key sign is the accent plaque.'],
      ['Hanging banners', 'Cloth on a rod, swallowtail cut, kraft card for the gag.'],
      ['Neon key word + plain sign', 'Only the key word glows. Everything else stays painted wood.']], hqBg, [
      (q, w) => { plaque(q, 'mechA will', 'WILLPOWER', w / 2 - 40, 150, 54, PAL.teal, PAL.paper, -0.02); plaque(q, 'mechA desire', 'DESIRE', w / 2 + 50, 370, 62, PAL.accent, PAL.paper, 0.015);
        hangTag(q, 'mechA lunch', 'OUT TO LUNCH', w / 2 + 70, 560, 34, PAL.paper, 0.07, -70); },
      (q, w) => { banner(q, 'mechB will', 'WILLPOWER', w / 2 - 20, 170, 54, PAL.mustard, PAL.plum, 110); banner(q, 'mechB desire', 'DESIRE', w / 2 + 40, 420, 62, PAL.accent, PAL.paper, 90);
        cardSign(q, 'mechB lunch', 'OUT TO\nLUNCH', w / 2 + 160, 640, 34); },
      (q, w) => { woodSign(q, 'mechC will', 'WILLPOWER', w / 2 - 30, 140, 54); neonSign(q, 'mechC desire', 'DESIRE', w / 2 + 20, 370, 82);
        hangTag(q, 'mechC lunch', 'OUT TO LUNCH', w / 2 + 40, 580, 32, PAL.paper, -0.05, -60); }]),
  notebook: q => threeUp(q, 'NOTEBOOK', 'the study page: the result + the citation', [
      ['Highlighter swipe', 'Ink on mustard marker. Citation on a plum tab.'],
      ['Accent loop', 'A hand-drawn accent ring around the key word. Citation in a sketched box.'],
      ['Rubber stamp + washi tape', 'Stamped key words and one big LESS! Citation on tape.']], pageBg, [
      (q, w) => { resultCard(q, 'noteA card', w / 2 + 20, 300, 46, 'swipe', { under: (q, b) => tape(q, b.x + b.w / 2, b.y, 130, 0.03) }); plumTab(q, 'noteA cite', '2012 · Hofmann & Baumeister', w / 2 + 20, 560, 28); },
      (q, w) => { resultCard(q, 'noteB card', w / 2 + 20, 320, 42, 'loop'); sketchBox(q, 'noteB cite', [{ s: '2012', size: 40, gap: 6 }, { s: 'Hofmann & Baumeister', size: 28 }], w / 2 + 20, 640); },
      (q, w) => { resultCard(q, 'noteC card', w / 2 + 20, 290, 42, 'stamp'); washi(q, 'noteC cite', '2012 · Hofmann & Baumeister', w / 2 + 20, 520, 28); bigStamp(q, 'noteC LESS', 'LESS!', w / 2 + 90, 680, 64); }]),
  punch: q => { board(q, 'PUNCH', 'the 2-3 biggest beats of a video: one full-frame word moment');
    const A = [40, 112, 1223], B = [1293, 112, 587], C = [1293, 566, 587];
    mini(q, A[0], A[1], A[2], punchA); mini(q, B[0], B[1], B[2], punchB); mini(q, C[0], C[1], C[2], punchC);
    caption(q, A[0], A[1] + A[2] * 9 / 16 + 14, A[2], 'A', 'Stacked type on an accent field + the brain peeking', 'Ink type, the key word cream on an ink block. The mascot owns the moment.');
    caption(q, B[0], B[1] + B[2] * 9 / 16 + 8, B[2], 'B', 'Cut-paper ransom letters', 'Every letter its own scrap; the key word in accent.');
    caption(q, C[0], C[1] + C[2] * 9 / 16 + 8, C[2], 'C', 'Ink-burst slam', 'Loud: cream type on an ink burst, speed lines.'); },
  titles: q => { board(q, 'TITLES', 'chapter cards + a lower-third for study citations');
    const rows = [['A', 'Index card + plum tab', 'Notebook family. Key word on a highlighter. Citation on a torn, taped tag.', chapterA, lowerA],
      ['B', 'Plum field, accent block', 'Bold and clean. Key word cream on accent. Citation as a plum pill, year in accent.', chapterB, lowerB],
      ['C', 'Ribbon banner', 'Celebratory. Key word in an accent loop. Citation on a small ribbon.', chapterC, lowerC]];
    rows.forEach(([l, n, u, ch, lo], i) => { const y = 108 + i * 324; caption(q, 40, y + 90, 620, l, n, ''); font(q, 26); q.fillStyle = MUTED;
      const words = u.split(' '); let line = '', ly = y + 172; for (const wd of words) { if (q.measureText(line + wd).width > 600) { q.fillText(line, 40, ly); line = ''; ly += 34; } line += wd + ' '; } q.fillText(line, 40, ly);
      mini(q, 700, y, 540, ch); mini(q, 1260, y, 540, lo); });
    fitText(q, 'chapter card', 700 + 270, 1070, 24, MUTED, 'center'); fitText(q, 'citation lower-third', 1260 + 270, 1070, 24, MUTED, 'center'); },
  system: q => systemBoard(q),
};


// ---------- SYSTEM: the recommended pick per moment, readable at 600 px --------------------------------------------------------
function wrapText(q, s, x, y, size, col, maxW, lh = 1.2) { font(q, size); q.fillStyle = col; q.textAlign = 'left'; q.textBaseline = 'alphabetic'; let line = '', yy = y;
  for (const wd of s.split(' ')) { if (line && q.measureText(line + wd).width > maxW) { q.fillText(line.trim(), x, yy); line = ''; yy += size * lh; } line += wd + ' '; } q.fillText(line.trim(), x, yy); return yy; }
function modeTag(q, x, y, mode, pick) { font(q, 40); const w = q.measureText(mode).width + 44; q.save(); inkPoly(q, wobPts(rrPts(x, y, w, 58, 29), 1, hash(mode)), PAL.mustard, 0);
  q.fillStyle = PAL.plum; q.textAlign = 'left'; q.fillText(mode, x + 22, y + 44); q.restore(); fitText(q, pick, x + w + 16, y + 42, 30, MUTED, 'left', 593 - w - 20); }
function systemBoard(q) { board(q, 'THE SYSTEM', 'one label language per moment');
  const top = [['STORY', 'pick C · bubble from its object', 'The words come out of their object: a bubble with a tail.', kitchenBg,
      (q, w, h) => { phone(q, w - 90, h - 58, 0.9); shoutBurst(q, 'sys burst', 126, 212, 22); speechBubble(q, 'sys story', w / 2 + 48, 84, 36, [130, 158], 110, 900, 'What are you *CRAVING?*'); }],
    ['MECHANISM', 'pick A + C · plaques, key in neon', 'Riveted plaques for every sign; the key one is neon.', hqBg,
      (q, w, h) => { plaque(q, 'sys plaque', 'WILLPOWER', 175, 90, 40, PAL.teal, PAL.paper, -0.02); neonSign(q, 'sys neon', 'DESIRE', 405, 205, 54); }],
    ['NOTEBOOK', 'pick A · highlighter swipe', 'Ink on the page; the key word gets a marker swipe.', pageBg,
      (q, w, h) => { resultCard(q, 'sys card', w / 2 + 20, 132, 34, 'swipe'); plumTab(q, 'sys cite', '2012 · Hofmann & Baumeister', w / 2 + 20, 262, 22); }]];
  top.forEach(([mode, pick, rule, bg, fn], i) => { const x = COLS3[i]; modeTag(q, x, 108, mode, pick); panel(q, x, 180, 593, 300, bg, fn); wrapText(q, rule, x, 528, 34, PAL.cream, 593); });
  const bx = [40, 40 + 905 + 30];
  modeTag(q, bx[0], 618, 'PUNCH', 'pick A · stacked type + brain'); mini(q, bx[0], 690, 520, punchA);
  wrapText(q, 'Max 3 a video. Ink type on a full accent field; the brain watches.', bx[0] + 545, 740, 34, PAL.cream, 360);
  modeTag(q, bx[1], 618, 'TITLES', 'pick B · plum field'); mini(q, bx[1], 690, 440, chapterB); mini(q, bx[1] + 460, 690, 440, lowerB);
  wrapText(q, 'Plum field, cream type, key word on an accent block. Citations: a plum pill, the year in accent.', bx[1], 990, 30, PAL.cream, 905);
  wrapText(q, 'Every box is sized from its words (padding ≥ 0.45 × size). The accent marks the one key word as a block, swipe or glow, never as orange letters.', bx[0], 1000, 26, MUTED, 880); }

// ---------- grain + render ----------------------------------------------------------------------------------------------------------
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 34; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }
window.FRAMES = ['story', 'mechanism', 'notebook', 'punch', 'titles', 'system'];
window.renderFrame = async name => { await document.fonts.load(`700 80px InkHand`); await document.fonts.ready;
  const c = document.getElementById('c'), q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, W, H); CHK.n = 0; CHK.fail = 0;
  FR[name](q); q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.1; q.drawImage(grain(), 0, 0); q.restore();
  console.log(`${name}: ${CHK.n} labels checked, ${CHK.fail} failures`); return 1; };
