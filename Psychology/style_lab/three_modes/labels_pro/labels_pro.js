// Labels, PRO: two grown-up on-screen text directions for the psychology channel (style lab round 3, 7 Dec 2026). Stills only.
// Owner on the previous proposal (../labels): "still a bit too colourful and kid like. We need to make it feel more professional and adult like."
//   Direction 1 "Editorial" (ed_*): EB Garamond titles + Inter labels, cream paper, plum-black ink, ONE rust accent, hairlines, no boxes.
//   Direction 2 "Quiet hand" (qh_*): Inter only, ink + one muted terracotta, cream / deep plum, a thin hand-drawn underline for the key word.
// Kept from ../labels/labels.js: label() (container sized from its text) and its fit check (every glyph box and key-mark box,
// grown by 0.45 x its size, must sit inside the container's real path; the container must sit inside its panel, here the
// 5% TITLE-SAFE area of the frame). Any failure is console.error, which shoot.py counts as an error.
const W = 1920, H = 1080, SERIF = 'EBG, Georgia, serif', SANS = 'InterV, Arial, sans-serif';
const PAL = {
  ink: '#22192B',          // STYLE ink, plum-black
  paper: '#F4EDE1',        // ed: off-white paper (a cooler, less yellow cream)
  cream: '#F6E9D0',        // STYLE cream (qh paper)
  plum: '#2A1F33',         // deep plum (punch / chapter fields, ed sign plates)
  rust: '#C4532D',         // ed accent: deeper, less saturated than STYLE #FF5B2B
  terra: '#D0663F',        // qh accent: a muted take on STYLE terracotta #D4633F
  muted: '#6F6474',        // ed secondary text on paper
  hair: 'rgba(34,25,43,0.22)',
  low: '#CBBFB4',          // ed chart: the comparison bars (warm grey)
  onDark: '#F4EDE1', onDarkMuted: 'rgba(244,237,225,0.66)', inkMuted: 'rgba(34,25,43,0.62)',
  scrim: '#1E1626', board: '#17121C',
  pink: '#F2A1AE', tee: '#FFCF3A' };   // mascot only
const SAFE = { x: 96, y: 54, w: 1728, h: 972 };
let PANEL = null; const CHK = { n: 0, fail: 0 };

// ---------- basics (from ../labels/labels.js) ----------------------------------------------------------------------------------
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
function polyPath(q, pts, close = true) { q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); if (close) q.closePath(); }
function inkPoly(q, pts, fill, lw = 6, stroke = PAL.ink, close = true) { q.save(); q.lineJoin = 'round'; q.lineCap = 'round'; polyPath(q, pts, close);
  if (fill) { q.fillStyle = fill; q.fill(); } if (lw) { q.lineWidth = lw; q.strokeStyle = stroke; q.stroke(); } q.restore(); }
function densify(pts, step = 14, close = true) { const out = []; const n = pts.length;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % n], k = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step));
    for (let j = 0; j < k; j++) out.push([ax + (bx - ax) * j / k, ay + (by - ay) * j / k]); }
  if (!close) out.push(pts[n - 1]); return out; }
function wobPts(pts, wob, seed) { if (!wob) return pts; const r = rnd(seed), p1 = r() * 6.28, p2 = r() * 6.28, f1 = 0.010 + r() * 0.008, f2 = 0.012 + r() * 0.008; let s = 0;
  return pts.map((p, i) => { if (i) s += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); return [p[0] + wob * Math.sin(s * f1 + p1), p[1] + wob * Math.sin(s * f2 + p2)]; }); }
function rrPts(x, y, w, h, r, step = 14) { r = Math.max(0, Math.min(r, w / 2, h / 2)); const pts = [];
  const edge = (ax, ay, bx, by) => { const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step)); for (let i = 0; i < n; i++) pts.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]); };
  const arc = (cx, cy, a0) => { if (r < 1) { pts.push([cx, cy]); return; } for (let i = 0; i < 10; i++) { const a = a0 + i / 10 * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x + r, y + r, Math.PI); edge(x + r, y, x + w - r, y); arc(x + w - r, y + r, 1.5 * Math.PI); edge(x + w, y + r, x + w, y + h - r);
  arc(x + w - r, y + h - r, 0); edge(x + w - r, y + h, x + r, y + h); arc(x + r, y + h - r, 0.5 * Math.PI); edge(x, y + h - r, x, y + r); return pts; }
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }
// a single-weight hand line through a few control points (qh): densified, then a slow marker drift
function handLine(q, ctrl, lw, col, seed, wob = 1.4) { inkPoly(q, wobPts(densify(ctrl, 10, false), wob, seed), null, lw, col, false); }
const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ---------- type: font per block (family, weight, tracking) ----------------------------------------------------------------------
// block b: { s, size, fam, wt, kw (key weight), ls (tracking, em), col, keyCol, key ('rule' | 'hand' | undefined), markCol, align, maxW, lh, gap }
function setF(q, b, size, key) { q.font = `${(key && b.kw) || b.wt || 400} ${size}px ${b.fam || SANS}`; q.letterSpacing = ((b.ls || 0) * size).toFixed(2) + 'px'; }
function parse(s) { const out = []; s.split(/(\*[^*]+\*)/).forEach(p => { if (!p) return; if (p.length > 2 && p[0] === '*' && p.endsWith('*')) out.push({ t: p.slice(1, -1), key: true });
  else p.split(/ +/).forEach(w => { if (w) out.push({ t: w, key: false }); }); }); return out; }
function layout(q, b) { const size = b.size; setF(q, b, size); const sp = q.measureText(' ').width, lsPx = (b.ls || 0) * size,
    kp = b.key ? (b.kpx ?? 0) * size : 0, ky = b.key ? (b.kpy ?? 0.24) * size : 0, lines = [];
  for (const para of String(b.s).split('\n')) { let cur = [], cw = 0;
    for (const t0 of parse(para)) { const tk = { ...t0 }; setF(q, b, size, tk.key); tk.w = q.measureText(tk.t).width - lsPx + (tk.key ? 2 * kp : 0);   // no trailing tracking
      if (b.maxW && cur.length && cw + sp + tk.w > b.maxW) { lines.push({ toks: cur, w: cw }); cur = []; cw = 0; }
      tk.x = cur.length ? cw + sp : 0; cw = tk.x + tk.w; cur.push(tk); }
    lines.push({ toks: cur, w: cw }); }
  setF(q, b, size); const capA = q.measureText('H').actualBoundingBoxAscent, lh = (b.lh ?? 1.2) * size;
  lines.forEach(l => { let up = l.toks.length ? 0 : capA, dn = 0;
    l.toks.forEach(tk => { setF(q, b, size, tk.key); const m = q.measureText(tk.t); up = Math.max(up, m.actualBoundingBoxAscent); dn = Math.max(dn, m.actualBoundingBoxDescent); if (tk.key && b.key) dn = Math.max(dn, ky, m.actualBoundingBoxDescent + size * 0.13); });   // the mark clears descenders
    l.up = up; l.dn = Math.max(dn, 0); });
  let y = lines[0].up; lines.forEach((l, i) => { if (i) y += Math.max(lh, lines[i - 1].dn + l.up + size * 0.14); l.base = y; });
  q.letterSpacing = '0px';
  return { lines, w: Math.max(...lines.map(l => l.w)), h: y + lines[lines.length - 1].dn, size, kp, ky, capA }; }
// key marks: thin, never a block or a glow. Each returns its own box for the fit check.
const KEY = {
  rule: (q, d, s, b) => { const t = Math.max(2.5, s * 0.035), y = d.base + Math.max(s * 0.13, d.desc + s * 0.06); q.save(); q.fillStyle = b.markCol || PAL.rust; q.fillRect(d.x0, y, d.x1 - d.x0, t); q.restore();
    return { x0: d.x0, x1: d.x1, y0: y, y1: y + t }; },
  hand: (q, d, s, b, seed) => { const lw = Math.max(3, s * 0.045), y = d.base + Math.max(s * 0.15, d.desc + s * 0.07), x0 = d.x0, x1 = d.x1, wob = s * 0.01;
    handLine(q, [[x0, y + s * 0.012], [(x0 + x1) / 2, y + s * 0.022], [x1, y - s * 0.028]], lw, b.markCol || PAL.terra, seed, wob);
    return { x0: x0 - lw / 2 - wob, x1: x1 + lw / 2 + wob, y0: y - s * 0.028 - lw / 2 - wob, y1: y + s * 0.022 + lw / 2 + wob }; },
};
function drawLayout(q, L, x0, y0, W0, b) { const boxes = [];
  L.lines.forEach((l, li) => { const lx = x0 + (b.align === 'left' ? 0 : b.align === 'right' ? W0 - l.w : (W0 - l.w) / 2), by = y0 + l.base;
    l.toks.forEach(tk => { const tx = lx + tk.x + (tk.key ? L.kp : 0);
      if (tk.key && b.key) { setF(q, b, L.size, true); const desc = q.measureText(tk.t).actualBoundingBoxDescent;
        const mb = KEY[b.key](q, { x0: lx + tk.x, x1: lx + tk.x + tk.w, base: by, desc }, L.size, b, hash(tk.t) + li * 7); boxes.push({ ...mb, t: tk.t + ' (mark)', sz: L.size }); }
      setF(q, b, L.size, tk.key); q.textAlign = 'left'; q.textBaseline = 'alphabetic'; q.fillStyle = tk.key ? (b.keyCol || b.col || PAL.ink) : (b.col || PAL.ink); q.fillText(tk.t, tx, by);
      const m = q.measureText(tk.t); boxes.push({ x0: tx - m.actualBoundingBoxLeft, x1: tx + m.actualBoundingBoxRight, y0: by - m.actualBoundingBoxAscent, y1: by + m.actualBoundingBoxDescent, t: tk.t, sz: L.size }); }); });
  q.letterSpacing = '0px'; return boxes; }

// ---------- THE LABEL (kept): container sized from its text, drawn, then checked ------------------------------------------------
// o: { x, y, at ('c' centre of the box | 'tl' 'tr' 'bl' 'br' 'tc' 'bc': that corner of the TEXT block sits at x,y),
//      cover [x0,y0,x1,y1] (the container grows to cover this rect and centres on it), pad, kx, ky, minW, minH,
//      fill (no fill = an invisible container, still checked), r, lw, wob, strokeCol, shadow }
// returns frame coords: container x0..y1 and text tx0..ty1
function label(q, name, blocks, o = {}) {
  if (!Array.isArray(blocks)) blocks = [blocks];
  blocks.forEach(b => { if (b.key === 'hand' && b.kpx == null) b.kpx = 0.06; });
  const maxS = Math.max(...blocks.map(b => b.size)), Ls = blocks.map(b => ({ b, L: layout(q, b) }));
  const lw = o.fill ? (o.lw ?? 0) : 0, rr = o.r ?? 0;
  const pf = Math.max(o.pad ?? 0.55, 0.45 + (lw / 2 + 5 + 0.3 * rr) / maxS), px = maxS * pf * (o.kx ?? 1), py = maxS * pf * (o.ky ?? 1);   // never under 0.45 x size + the outline
  let tw = 0, th = 0; Ls.forEach((e, i) => { tw = Math.max(tw, e.L.w); e.y = th; th += e.L.h + (i < Ls.length - 1 ? (e.b.gap ?? maxS * 0.3) : 0); });
  let iw = Math.max(tw, o.minW || 0), ih = Math.max(th, o.minH || 0);
  let cx = o.x || 0, cy = o.y || 0;
  if (o.cover) { const c = o.cover; iw = Math.max(iw, c[2] - c[0] - 2 * px); ih = Math.max(ih, c[3] - c[1] - 2 * py); cx = (c[0] + c[2]) / 2; cy = (c[1] + c[3]) / 2; }
  const at = o.at || 'c';
  if (at[1] === 'l') cx = o.x + iw / 2; if (at[1] === 'r') cx = o.x - iw / 2;
  if (at[0] === 't') cy = o.y + th / 2; if (at[0] === 'b') cy = o.y - th / 2;
  const box = { x: -iw / 2 - px, y: -ih / 2 - py, w: iw + 2 * px, h: ih + 2 * py };
  const pts = wobPts(rrPts(box.x, box.y, box.w, box.h, rr), o.wob ?? 0, hash(name));
  q.save(); q.translate(cx, cy);
  if (o.fill) {
    if (o.shadow) { q.save(); q.translate(0, maxS * 0.08); polyPath(q, pts); q.fillStyle = 'rgba(34,25,43,0.16)'; q.fill(); q.restore(); }
    polyPath(q, pts); q.fillStyle = o.fill; q.fill(); }
  if (lw) inkPoly(q, pts, null, lw, o.strokeCol || PAL.ink);
  const ink = [], y = -th / 2;
  Ls.forEach(e => ink.push(...drawLayout(q, e.L, -iw / 2, y + e.y, iw, e.b)));
  fitCheck(q, name, pts, ink, maxS, lw);
  q.restore();
  return { x0: cx + box.x, y0: cy + box.y, x1: cx + box.x + box.w, y1: cy + box.y + box.h, tx0: cx - iw / 2, tx1: cx + iw / 2, ty0: cy - th / 2, ty1: cy + th / 2,
    lines: Ls.map(e => e.L.lines.map(l => cy - th / 2 + e.y + l.base)) }; }
function fitCheck(q, name, pts, boxes, size, lw) { CHK.n++; const m = q.getTransform(), bad = [];
  polyPath(q, pts);
  for (const b of boxes) { const need = (b.sz || size) * 0.45 + lw / 2, x0 = b.x0 - need, y0 = b.y0 - need, x1 = b.x1 + need, y1 = b.y1 + need, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
    for (const [x, y] of [[x0, y0], [xm, y0], [x1, y0], [x1, ym], [x1, y1], [xm, y1], [x0, y1], [x0, ym]]) { const p = m.transformPoint(new DOMPoint(x, y)); if (!q.isPointInPath(p.x, p.y)) { bad.push(b.t); break; } } }
  if (bad.length) { CHK.fail++; console.error(`LABEL FIT FAIL ${name}: "${bad.join('", "')}" is closer than 0.45 x size (+ half the outline) to its container`); }
  if (PANEL) for (const [x, y] of pts) { const p = m.transformPoint(new DOMPoint(x, y));
    if (p.x < PANEL.x - 1 || p.y < PANEL.y - 1 || p.x > PANEL.x + PANEL.w + 1 || p.y > PANEL.y + PANEL.h + 1) { CHK.fail++; console.error(`LABEL PANEL FAIL ${name}: its container leaves the title-safe area`); break; } } }

// ---------- backdrops ---------------------------------------------------------------------------------------------------------------
const IMG = {};
function loadImg(k, src) { return IMG[k] ? Promise.resolve() : new Promise((res, rej) => { const i = new Image(); i.onload = () => { IMG[k] = i; res(); }; i.onerror = () => rej(new Error('image failed: ' + src)); i.src = src; }); }
// story_A with the old bubble TAIL painted out (each row of the tail is filled by blending the clean pixels just left and right of it;
// the walls, sill and table behind it are flat horizontal bands, so this is invisible). The old card itself is covered per direction.
let CLEAN = null;
function cleanStory() { if (CLEAN) return CLEAN; const c = mk(), q = c.getContext('2d'); q.drawImage(IMG.story, 0, 0, W, H);
  const Lp = [[470, 1262], [600, 1283], [720, 1300], [860, 1311], [886, 1313]], Rp = [[470, 1384], [600, 1356], [670, 1336], [860, 1319], [886, 1317]];
  const ip = (P, y) => { for (let i = 1; i < P.length; i++) if (y <= P[i][0]) { const t = (y - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return P[i - 1][1] + t * (P[i][1] - P[i - 1][1]); } return P[P.length - 1][1]; };
  const X0 = 1180, Y0 = 440, ww = 320, hh = 470, im = q.getImageData(X0, Y0, ww, hh), d = im.data;
  const lum = x => { const t = x * 4; return 0.3 * d[t] + 0.59 * d[t + 1] + 0.11 * d[t + 2]; };
  let pl = 0, pr = 0;
  for (let y = 470; y <= 886; y++) { const row = (y - Y0) * ww, w0 = Math.floor(ip(Lp, y)) - 26 - X0, w1 = Math.ceil(ip(Rp, y)) + 26 - X0;
    // the tail's ink outline in this row = the outermost ink pixels inside a window around its expected place; a row crossed by a
    // horizontal ink line (sill, table edge) is mostly ink, so it reuses the row above
    let lo = -1, hi = -1, n = 0; for (let x = w0; x <= w1; x++) if (lum(row + x) < 75) { n++; if (lo < 0) lo = x; hi = x; }
    let xl, xr; if (lo < 0 || n > 0.6 * (w1 - w0)) { xl = pl; xr = pr; } else { xl = lo - 3; xr = hi + 3; } pl = xl; pr = xr;
    if (!xl) continue; const sl = (row + xl) * 4, sr = (row + xr) * 4;
    for (let x = xl + 1; x < xr; x++) { const t = (row + x) * 4, k = (x - xl) / (xr - xl); for (let ch = 0; ch < 3; ch++) d[t + ch] = d[sl + ch] * (1 - k) + d[sr + ch] * k; } }
  q.putImageData(im, X0, Y0); return (CLEAN = c); }
// a soft-edged blurred + tinted patch of a backdrop (a scrim): rect may run off the frame so only the inner edges feather
function softPatch(q, src, rect, feather, blur, tint, alpha) { const o = mk(), oq = o.getContext('2d');
  if (blur) oq.filter = `blur(${blur}px)`; oq.drawImage(src, 0, 0, W, H); oq.filter = 'none';
  oq.globalAlpha = alpha; oq.fillStyle = tint; oq.fillRect(0, 0, W, H); oq.globalAlpha = 1;
  const m = mk(), mq = m.getContext('2d'); mq.filter = `blur(${feather}px)`; mq.fillStyle = '#000'; mq.fillRect(rect[0], rect[1], rect[2] - rect[0], rect[3] - rect[1]); mq.filter = 'none';
  oq.globalCompositeOperation = 'destination-in'; oq.drawImage(m, 0, 0); q.drawImage(o, 0, 0); }
const fill = (q, col) => { q.fillStyle = col; q.fillRect(0, 0, W, H); };
// Brain HQ's old signs (measured from hq_wide.png's cream sign faces) + room for their ink outline and shadow
const HQ_SIGNS = { hq: [574, 66, 948, 208], will: [182, 314, 586, 452], desire: [950, 270, 1352, 408], lunch: [766, 478, 980, 596] };
const OLD_CARD = [1098, 36, 1904, 524];   // story_A's old check-in card (outline rows 55..488, cols 1125..1874) + its shadow
const PHONE = [1305, 935];

// ---------- the mascot (copied from ../labels/labels.js, unchanged; optional, small) ---------------------------------------------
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

// ---------- shared copy ---------------------------------------------------------------------------------------------------------------
const Q1 = 'What are you craving?\nWhat are you *resisting?*';
const RESULT = [['Weaker desires', 0.56], ['Less inner conflict', 0.42], ['Less resistance', 0.50]];   // high-control bar as a share of the low-control bar: ILLUSTRATIVE direction only
const SOURCE = 'Source: Hofmann et al., 2012, Journal of Personality and Social Psychology.   Bars show the direction of the effect, not measured values.';

// ======================= DIRECTION 1: EDITORIAL ======================================================================================
const ED = {
  story(q) { const bg = cleanStory(); q.drawImage(bg, 0, 0);
    softPatch(q, bg, [1052, -300, 2300, 630], 46, 30, PAL.scrim, 0.88);   // the old card disappears under a blurred plum scrim
    const r = label(q, 'ed story', [
      { s: 'CHECK-IN  ·  2:47 PM', size: 26, wt: 600, ls: 0.2, col: PAL.onDarkMuted, align: 'left', gap: 34 },
      { s: Q1, size: 68, fam: SERIF, wt: 400, kw: 600, col: PAL.onDark, key: 'rule', markCol: PAL.rust, align: 'left', lh: 1.16 }], { at: 'tl', x: 1150, y: 150 });
    // a hairline leader from the question down to the phone, ending in a small ringed dot
    const lx = PHONE[0] - 6, y0 = r.ty1 + 46, y1 = 858;
    q.save(); q.strokeStyle = 'rgba(244,237,225,0.9)'; q.lineWidth = 2.5; q.beginPath(); q.moveTo(lx, y0); q.lineTo(lx, y1); q.stroke();
    q.fillStyle = PAL.onDark; q.beginPath(); q.arc(lx, y1, 7, 0, 7); q.fill(); q.strokeStyle = PAL.ink; q.lineWidth = 2; q.stroke(); q.restore(); },
  mechanism(q) { q.drawImage(IMG.hq, 0, 0, W, H);
    const plate = (name, s, cover, size, o = {}) => label(q, name, { s, size, wt: 600, ls: 0.18, col: PAL.onDark, ...o.b }, { cover, fill: o.fill || PAL.plum, r: 3, pad: 0.6 });
    plate('ed hq', 'BRAIN HQ', HQ_SIGNS.hq, 36);
    plate('ed will', 'WILLPOWER', HQ_SIGNS.will, 44);
    plate('ed desire', 'DESIRE', HQ_SIGNS.desire, 44);
    plate('ed lunch', '*OUT TO LUNCH*', HQ_SIGNS.lunch, 32, { fill: PAL.paper, b: { wt: 700, col: PAL.ink, key: 'rule', markCol: PAL.rust, ls: 0.14 } }); },
  notebook(q) { fill(q, PAL.paper); const X0 = 200, X1 = 1720;
    const t = label(q, 'ed fig title', [
      { s: 'FIGURE 1  ·  EVERYDAY TEMPTATIONS', size: 26, wt: 600, ls: 0.2, col: PAL.rust, align: 'left', gap: 30 },
      { s: 'The most self-controlled people struggled *less*', size: 80, fam: SERIF, wt: 500, kw: 600, col: PAL.ink, keyCol: PAL.rust, align: 'left' }], { at: 'tl', x: X0, y: 140 });
    const hy = t.ty1 + 46; q.fillStyle = PAL.hair; q.fillRect(X0, hy, X1 - X0, 2);
    // legend, right-aligned to the rule
    const lg = (name, s, col, xr) => { const r = label(q, name, { s, size: 26, wt: 500, col: PAL.muted, align: 'left' }, { at: 'tr', x: xr, y: hy + 40 }); q.fillStyle = col; q.fillRect(r.tx0 - 34, r.ty0 + 1, 20, 20); return r; };
    const l2 = lg('ed legend high', 'High self-control', PAL.rust, X1); lg('ed legend low', 'Low self-control', PAL.low, l2.tx0 - 70);
    const BX = 760, BL = X1 - BX; let y = hy + 150;
    RESULT.forEach(([s, k], i) => { label(q, 'ed row ' + i, { s, size: 38, wt: 500, col: PAL.ink, align: 'left' }, { at: 'tl', x: X0, y: y + 20 });
      q.fillStyle = PAL.low; q.fillRect(BX, y, BL, 30); q.fillStyle = PAL.rust; q.fillRect(BX, y + 40, BL * k, 30); y += 150; });
    q.fillStyle = PAL.hair; q.fillRect(X0, y - 20, X1 - X0, 2);
    label(q, 'ed source', { s: SOURCE, size: 22, wt: 400, col: PAL.muted, align: 'left' }, { at: 'tl', x: X0, y: y + 14 }); },
  punch(q) { fill(q, PAL.paper);
    const r = label(q, 'ed punch', { s: 'They were *never*\nin the fight.', size: 156, fam: SERIF, wt: 500, col: PAL.ink, keyCol: PAL.rust, lh: 1.08 }, { x: 960, y: 560 });
    q.fillStyle = PAL.ink; q.fillRect(960 - 40, r.ty0 - 90, 80, 3); },
  chapter(q) { fill(q, PAL.paper);
    const r = label(q, 'ed chapter', [
      { s: 'CHAPTER 2', size: 28, wt: 600, ls: 0.32, col: PAL.rust, gap: 70 },
      { s: 'Why *forcing* fails', size: 160, fam: SERIF, wt: 500, col: PAL.ink, keyCol: PAL.rust }], { x: 960, y: 530 });
    q.fillStyle = PAL.ink; q.fillRect(960 - 30, r.lines[0][0] + 34, 60, 2); },
  lower(q) { ED.mechanism(q); const bg = mk(); bg.getContext('2d').drawImage(q.canvas, 0, 0);   // the citation over the Brain HQ shot
    softPatch(q, bg, [-400, 660, 1180, 1500], 90, 0, PAL.scrim, 0.8);
    const r = label(q, 'ed lower', [
      { s: 'THE STUDY', size: 24, wt: 600, ls: 0.22, col: PAL.onDarkMuted, align: 'left', gap: 22 },
      { s: 'Hofmann et al., 2012', size: 62, fam: SERIF, wt: 500, col: PAL.onDark, align: 'left', gap: 18 },
      { s: 'Journal of Personality and Social Psychology', size: 26, wt: 400, col: PAL.onDarkMuted, align: 'left' }], { at: 'bl', x: 190, y: 950 });
    q.fillStyle = PAL.rust; q.fillRect(r.tx0, r.ty0 - 30, 56, 4); },
};

// ======================= DIRECTION 2: QUIET HAND =====================================================================================
const QH = {
  story(q) { const bg = cleanStory(); q.drawImage(bg, 0, 0);
    softPatch(q, bg, [1050, -300, 2300, 610], 40, 30, PAL.cream, 0.93);   // the old card fades into a soft window-light haze (it ran past title-safe)
    const r = label(q, 'qh story', [
      { s: 'CHECK-IN  ·  2:47 PM', size: 26, wt: 600, ls: 0.18, col: PAL.inkMuted, align: 'left', gap: 34 },
      { s: Q1, size: 52, wt: 500, kw: 700, col: PAL.ink, key: 'hand', markCol: PAL.terra, align: 'left', lh: 1.3 }], { at: 'tl', x: 1110, y: 150, fill: PAL.cream, lw: 3, wob: 1.1, r: 12, pad: 0.8, shadow: true });
    handLine(q, [[PHONE[0] + 14, r.y1 + 18], [PHONE[0] + 2, 700], [PHONE[0] - 6, 852]], 3, PAL.ink, 31, 1.6); },
  mechanism(q) { q.drawImage(IMG.hq, 0, 0, W, H);
    const plate = (name, s, cover, size, b = {}) => label(q, name, { s, size, wt: 600, ls: 0.14, col: PAL.ink, ...b }, { cover, fill: PAL.cream, lw: 3, wob: 1.1, r: 8, pad: 0.6 });
    plate('qh hq', 'BRAIN HQ', HQ_SIGNS.hq, 36);
    plate('qh will', 'WILLPOWER', HQ_SIGNS.will, 44);
    plate('qh desire', 'DESIRE', HQ_SIGNS.desire, 44);
    plate('qh lunch', '*OUT TO LUNCH*', HQ_SIGNS.lunch, 32, { wt: 700, key: 'hand', markCol: PAL.terra }); },
  notebook(q) { fill(q, PAL.cream); const X0 = 200, X1 = 1720;
    const t = label(q, 'qh fig title', [
      { s: 'FIGURE 1  ·  EVERYDAY TEMPTATIONS', size: 26, wt: 600, ls: 0.2, col: PAL.inkMuted, align: 'left', gap: 30 },
      { s: 'The most self-controlled people struggled *less*', size: 68, wt: 600, kw: 700, col: PAL.ink, key: 'hand', markCol: PAL.terra, align: 'left' }], { at: 'tl', x: X0, y: 140 });
    const hy = t.ty1 + 50;
    const lg = (name, s, xr, filled) => { const r = label(q, name, { s, size: 26, wt: 500, col: PAL.inkMuted, align: 'left' }, { at: 'tr', x: xr, y: hy + 40 });
      inkPoly(q, wobPts(rrPts(r.tx0 - 36, r.ty0, 22, 22, 3, 6), 0.6, hash(name)), filled ? PAL.terra : null, 2.5); return r; };
    const l2 = lg('qh legend high', 'High self-control', X1, true); lg('qh legend low', 'Low self-control', l2.tx0 - 72, false);
    const BX = 760, BL = X1 - BX; let y = hy + 150;
    RESULT.forEach(([s, k], i) => { label(q, 'qh row ' + i, { s, size: 38, wt: 500, col: PAL.ink, align: 'left' }, { at: 'tl', x: X0, y: y + 20 });
      inkPoly(q, wobPts(rrPts(BX, y, BL, 30, 4, 10), 1.0, 11 + i), null, 2.5);
      inkPoly(q, wobPts(rrPts(BX, y + 42, BL * k, 30, 4, 10), 1.0, 21 + i), PAL.terra, 2.5); y += 150; });
    handLine(q, [[X0, y - 20], [X1, y - 22]], 2, PAL.inkMuted, 41, 1.2);
    label(q, 'qh source', { s: SOURCE, size: 22, wt: 400, col: PAL.inkMuted, align: 'left' }, { at: 'tl', x: X0, y: y + 14 }); },
  punch(q) { fill(q, PAL.plum);
    label(q, 'qh punch', { s: 'They were *never*\nin the fight.', size: 132, wt: 700, col: PAL.onDark, key: 'hand', markCol: PAL.terra, lh: 1.14 }, { x: 960, y: 500 });
    q.save(); q.translate(1610, 1010); q.scale(0.8, 0.8); drawBrain(q, 0, 0, [[-190, 66], [190, 66]], 'smug'); q.restore(); },
  chapter(q) { fill(q, PAL.plum);
    label(q, 'qh chapter', [
      { s: 'CHAPTER 2', size: 28, wt: 600, ls: 0.32, col: PAL.onDarkMuted, gap: 60 },
      { s: 'Why *forcing* fails', size: 136, wt: 700, col: PAL.onDark, key: 'hand', markCol: PAL.terra }], { x: 960, y: 530 }); },
  lower(q) { QH.mechanism(q);   // the citation over the Brain HQ shot
    const r = label(q, 'qh lower', [
      { s: 'STUDY', size: 22, wt: 700, ls: 0.24, col: PAL.terra, align: 'left', gap: 18 },
      { s: 'Hofmann et al., 2012', size: 48, wt: 600, col: PAL.ink, align: 'left', gap: 16 },
      { s: 'Journal of Personality and Social Psychology', size: 24, wt: 400, col: PAL.inkMuted, align: 'left' }], { at: 'bl', x: 200, y: 940, fill: PAL.cream, lw: 2.5, wob: 1, r: 10, pad: 0.75, kx: 1.1 }); },
};

// ---------- boards ----------------------------------------------------------------------------------------------------------------------
function text(q, s, x, y, size, col, wt = 500, align = 'left', maxW = 0, fam = SANS) { let sz = size; q.font = `${wt} ${sz}px ${fam}`; while (maxW && q.measureText(s).width > maxW && sz > 12) q.font = `${wt} ${--sz}px ${fam}`;
  q.fillStyle = col; q.textAlign = align; q.textBaseline = 'alphabetic'; q.letterSpacing = '0px'; q.fillText(s, x, y); return q.measureText(s).width; }
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = mk(), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 34; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }
function renderTo(dir, m) { const c = mk(), q = c.getContext('2d'); PANEL = SAFE; (dir === 'ed' ? ED : QH)[m](q); PANEL = null;
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.08; q.drawImage(grain(), 0, 0); q.restore(); return c; }
function thumb(q, c, x, y, w) { const h = w * 9 / 16; q.save(); q.beginPath(); q.roundRect(x, y, w, h, 10); q.clip(); q.drawImage(c, x, y, w, h); q.restore(); }
const DIRS = [['ed', 'DIRECTION 1  ·  EDITORIAL', 'EB Garamond + Inter · paper, ink, one rust accent'], ['qh', 'DIRECTION 2  ·  QUIET HAND', 'Inter · cream / deep plum, ink + one terracotta hand line']];
function titlesBoard(q, dir) { fill(q, PAL.board); const d = DIRS.find(e => e[0] === dir);
  text(q, 'TITLES', 70, 120, 44, PAL.onDark, 700); text(q, d[1] + '   ·   chapter card + lower-third citation', 270, 120, 30, PAL.onDarkMuted, 500);
  [['chapter', 'Chapter card'], ['lower', 'Lower-third citation (full size: ' + dir + '_lower.png)']].forEach(([m, cap], i) => { const x = 70 + i * 905; thumb(q, renderTo(dir, m), x, 230, 875);
    text(q, cap, x, 230 + 492 + 56, 30, PAL.onDark, 500); }); }
const MOMENTS = [['story', '1  Story', 'the phone check-in, over the real still'], ['mechanism', '2  Mechanism', 'Brain HQ wayfinding plates'], ['notebook', '3  Notebook', 'the result as a minimal chart'],
  ['punch', '4  Punch', 'the full-frame beat'], ['chapter', '5a  Titles', 'chapter card'], ['lower', '5b  Titles', 'lower-third citation']];
const CMP = { tw: 880, top: 200, row: 590 }; const CMP_H = CMP.top + MOMENTS.length * CMP.row + 40;
function compareBoard(q) { q.fillStyle = PAL.board; q.fillRect(0, 0, W, CMP_H);
  text(q, 'On-screen text, grown up: two directions', 60, 92, 54, PAL.onDark, 600, 'left', 0, SERIF);
  DIRS.forEach(([, a, b], i) => { const x = 60 + i * 920; text(q, a, x, 168, 30, PAL.onDark, 700); text(q, b, x + 470, 168, 24, PAL.onDarkMuted, 400, 'left', 420); });
  MOMENTS.forEach(([m, a, b], j) => { const y = CMP.top + j * CMP.row;
    text(q, a, 60, y + 42, 32, PAL.onDark, 700); text(q, b, 60 + 210, y + 42, 28, PAL.onDarkMuted, 400);
    DIRS.forEach(([dir], i) => thumb(q, renderTo(dir, m), 60 + i * 920, y + 62, CMP.tw)); }); }

// ---------- render (shoot.py contract) ------------------------------------------------------------------------------------------------
const ONE = ['story', 'mechanism', 'notebook', 'punch', 'chapter', 'lower'];
window.FRAMES = [...ONE.map(m => 'ed_' + m), 'ed_titles', ...ONE.map(m => 'qh_' + m), 'qh_titles', 'compare_dirs'];
window.renderFrame = async name => {
  await Promise.all(['400 60px EBG', '500 60px EBG', '600 60px EBG', '400 30px InterV', '500 30px InterV', '600 30px InterV', '700 30px InterV'].map(f => document.fonts.load(f)));
  await document.fonts.ready; await loadImg('story', '../story/out/story_A.png'); await loadImg('hq', '../hq/out/hq_wide.png');
  if (!document.fonts.check('500 60px EBG') || !document.fonts.check('500 30px InterV')) console.error('FONT NOT LOADED');
  const c = document.getElementById('c'); const big = name === 'compare_dirs'; c.width = W; c.height = big ? CMP_H : H; c.style.width = W + 'px'; c.style.height = c.height + 'px';
  const q = c.getContext('2d'); if (!('letterSpacing' in q)) console.error('canvas letterSpacing unsupported: eyebrow tracking would be lost');
  CHK.n = 0; CHK.fail = 0;
  if (big) compareBoard(q);
  else { const [dir, m] = name.split('_'); if (m === 'titles') titlesBoard(q, dir); else q.drawImage(renderTo(dir, m), 0, 0); }
  console.log(`${name}: ${CHK.n} labels checked, ${CHK.fail} failures`); return 1; };
