// LOOK TEST 3 (25 Nov 2026): shared helpers for the treatments. Every treatment is a function TREAT[k]() run once after the
// animatic's own scripts have loaded and before plan()/draw(). It only re-points globals at runtime (shape, stroke, fl, face,
// finish, palettes ...); the animatic's files are never edited. What a film-wide switch would touch is listed in each treatment.
//
// The four hooks every treatment can use:
//   1. COLOUR MAP: setColourMap(fn) runs EVERY colour string the film sets (fillStyle, strokeStyle, gradient stops, in the main
//      canvas and in every cached canvas) through fn(rgba) -> rgba. One function = the treatment's whole palette.
//   2. DEPTH: layer(p, fn) now records the parallax depth in DEPTH while fn draws (far sky ~0.12, hills ~0.3, set 1, foreground 1.2).
//   3. GEOMETRY: P/ell/circ/rr record the last path's points in LASTPTS, so fl() can redraw that outline its own way (brush ribbon).
//   4. TNOW: the frame time (draw(t) records it), so line boil can change on twos.
const TREAT = {};
let RAW = false, DEPTH = 1, LASTPTS = null, LASTCLOSED = true, LASTSMOOTH = false, TNOW = 0;

// ---------- colours ----------
const _pc = document.createElement('canvas').getContext('2d'), _cache = new Map();
function parseCol(s) {                                   // any CSS colour -> [r, g, b, a] (0..255, a 0..1)
  let m;
  if ((m = /^#([0-9a-f]{3,8})$/i.exec(s))) { let h = m[1]; if (h.length <= 4) h = [...h].map(c => c + c).join('');
    const n = parseInt(h.slice(0, 6), 16); return [n >> 16, (n >> 8) & 255, n & 255, h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]; }
  if ((m = /^rgba?\(([^)]+)\)$/i.exec(s))) { const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  _pc.fillStyle = '#000'; _pc.fillStyle = s; const v = _pc.fillStyle; return v[0] === '#' ? parseCol(v) : v.startsWith('rgb') ? parseCol(v) : [0, 0, 0, 1];
}
const toCss = ([r, g, b, a]) => a >= 1 ? '#' + [r, g, b].map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('') : `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${+a.toFixed(3)})`;
const toHex = c => '#' + c.slice(0, 3).map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
function rgb2hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s, l]; }
function hsl2rgb(h, s, l) { h = ((h % 360) + 360) % 360 / 360; const f = (p, q, t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  if (s === 0) return [l * 255, l * 255, l * 255]; const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255]; }
const luma = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
const mixC = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u), a[3]];

let MAPFN = null;
function mapCol(v) {
  if (RAW || !MAPFN || typeof v !== 'string') return v;
  let o = _cache.get(v); if (o === undefined) { o = toCss(MAPFN(parseCol(v))); if (_cache.size < 20000) _cache.set(v, o); } return o;
}
function setColourMap(fn) {
  MAPFN = fn;
  for (const prop of ['fillStyle', 'strokeStyle', 'shadowColor']) {
    const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, prop);
    Object.defineProperty(CanvasRenderingContext2D.prototype, prop, { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, mapCol(v)); } });
  }
  const acs = CanvasGradient.prototype.addColorStop; CanvasGradient.prototype.addColorStop = function (o, c) { return acs.call(this, o, mapCol(c)); };
}
function raw(fn) { const r = RAW; RAW = true; try { return fn(); } finally { RAW = r; } }

// ---------- depth, geometry, time ----------
const _layer = layer; layer = function (p, fn) { const d = DEPTH; _layer(p, () => { DEPTH = p; try { fn(); } finally { DEPTH = d; } }); };
const _bp = CanvasRenderingContext2D.prototype.beginPath;
X.beginPath = function () { LASTPTS = null; return _bp.call(X); };            // any hand-built path forgets the last recorded shape
const _P = P; P = function (pts, close = true) { _P(pts, close); LASTPTS = pts; LASTCLOSED = close; LASTSMOOTH = false; };
const _ell = ell; ell = function (x, y, a, b, r = 0) { _ell(x, y, a, b, r); LASTPTS = ptsEll(x, y, Math.max(0.1, a), Math.max(0.1, b), 40).map(q => r ? rot(q, [x, y], r) : q); LASTCLOSED = true; LASTSMOOTH = false; };
const _circ = circ; circ = function (x, y, r) { _circ(x, y, r); LASTPTS = ptsEll(x, y, Math.max(0.1, r), Math.max(0.1, r), 36); LASTCLOSED = true; LASTSMOOTH = false; };
const _rr = rr; rr = function (x, y, w, h, r) { _rr(x, y, w, h, r); LASTPTS = ptsRR(x, y, w, h, Math.max(0.01, Math.min(r || 0.01, w / 2, h / 2))); LASTCLOSED = true; LASTSMOOTH = false; };
const _pSmooth = pSmooth; pSmooth = function (pts, closed) { _pSmooth(pts, closed); LASTPTS = pts; LASTCLOSED = closed; LASTSMOOTH = true; };
const _pSharp = pSharp; pSharp = function (pts, closed) { _pSharp(pts, closed); LASTPTS = pts; LASTCLOSED = closed; LASTSMOOTH = false; };
const _draw = draw; draw = function (t) { TNOW = t; LASTPTS = null; return _draw(t); };
const frameIx = () => Math.floor(TNOW * 12 + 1e-6);      // on twos

// ---------- brush ribbon: a stroke as a filled polygon whose width swells and thins along its length ----------
// pts in current coords; smooth: follow chibi's midpoint-quadratic curve; w(u, i) -> width at arc fraction u
function samplePath(pts, closed, smooth, step = 4) {
  const out = [], n = pts.length; if (n < 2) return pts.slice();
  const push = q => out.push(q), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const quad = (a, c, b) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]) + Math.hypot(b[0] - c[0], b[1] - c[1]), k = Math.max(2, Math.ceil(L / step));
    for (let i = 1; i <= k; i++) { const u = i / k, v = 1 - u; push([v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]); } };
  const lin = (a, b) => { const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let i = 1; i <= k; i++) push([lerp(a[0], b[0], i / k), lerp(a[1], b[1], i / k)]); };
  if (smooth && closed) { let s = mid(pts[n - 1], pts[0]); push(s); for (let i = 0; i < n; i++) { const e = mid(pts[i], pts[(i + 1) % n]); quad(s, pts[i], e); s = e; } }
  else if (smooth) { push(pts[0]); let s = pts[0]; for (let i = 1; i < n - 1; i++) { const e = mid(pts[i], pts[i + 1]); quad(s, pts[i], e); s = e; } lin(s, pts[n - 1]); }
  else { push(pts[0]); for (let i = 1; i < n; i++) lin(pts[i - 1], pts[i]); if (closed) lin(pts[n - 1], pts[0]); }
  return out;
}
function ribbon(S, closed, wfn) {                        // S sampled points -> filled outline polygon
  const n = S.length; if (n < 2) return; let L = 0; const cum = [0]; for (let i = 1; i < n; i++) { L += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]); cum.push(L); }
  const A = [], B = [];
  for (let i = 0; i < n; i++) { const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, w = wfn(L ? cum[i] / L : 0, cum[i], L) / 2;
    A.push([S[i][0] - dy / d * w, S[i][1] + dx / d * w]); B.push([S[i][0] + dy / d * w, S[i][1] - dx / d * w]); }
  X.beginPath(); A.forEach((q, i) => i ? X.lineTo(...q) : X.moveTo(...q)); for (let i = n - 1; i >= 0; i--) X.lineTo(...B[i]); X.closePath(); X.fill();
  if (!closed) { for (const [q, i] of [[S[0], 0], [S[n - 1], n - 1]]) { const w = wfn(i ? 1 : 0, cum[i], L) / 2; if (w > 0.3) { X.beginPath(); X.arc(q[0], q[1], w, 0, 7); X.fill(); } } }
}
// a smooth 1D noise for brush pressure
const pn = (x, s) => 0.5 + 0.28 * Math.sin(x * 1.0 + s * 3.1) + 0.14 * Math.sin(x * 2.3 + s * 1.7) + 0.08 * Math.sin(x * 4.9 + s * 5.3);

// ---------- full-frame canvas helpers ----------
const LT3C = document.createElement('canvas'); LT3C.width = 1920; LT3C.height = 1080; const LT3X = LT3C.getContext('2d', { willReadFrequently: true });
function frameCanvas(key, fn) { return cachedC('lt3_' + key, 1920, 1080, (x, w, h) => raw(() => fn(x, w, h))); }

// a hand-inked brush line along a point list: width swells and thins with a smooth "pressure" noise; open lines taper at both ends.
// o: { lw, col, closed, smooth, seed, var (0..1 how much the width swings), taper (true for open strokes), jitter (px boil) }
function brushLine(pts, o) {
  if (!pts || pts.length < 2) return; const m = X.getTransform(), scale = Math.hypot(m.a, m.b) || 1;
  { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of pts) { const sx = m.a * q[0] + m.c * q[1] + m.e, sy = m.b * q[0] + m.d * q[1] + m.f; if (sx < x0) x0 = sx; if (sx > x1) x1 = sx; if (sy < y0) y0 = sy; if (sy > y1) y1 = sy; }
    const pad = (o.lw || 4) * scale * 2 + 8; if (x1 < -pad || y1 < -pad || x0 > 1920 + pad || y0 > 1080 + pad) return; }      // off screen: nothing to ink
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const S = samplePath(pts, o.closed, o.smooth, Math.max((o.step || 2.5) / scale, len / 700)), sd = o.seed || 0, v = o.var ?? 0.6, lw = o.lw;   // at most ~700 samples a line
  const per = Math.max(lw * 4.5, (o.period || 24) / scale);              // the pressure swings over ~4.5 line widths (same look at any zoom)
  if (o.jitter) { const j = o.jitter / scale, f = o.jseed || 0; for (let i = 0; i < S.length; i++) { S[i] = [S[i][0] + (Math.sin(i * 0.37 + f * 1.7 + sd) + 0.5 * Math.sin(i * 0.11 + f * 3.1)) * j, S[i][1] + (Math.cos(i * 0.29 + f * 2.3 + sd) + 0.5 * Math.cos(i * 0.13 + f * 1.3)) * j]; } }
  X.save(); X.fillStyle = o.col; X.globalAlpha *= o.a ?? 1;
  ribbon(S, o.closed, (u, s) => { const p = pn(s / per, sd); let w = lw * (1 - v + v * 2 * p); if (o.taper && !o.closed) w *= Math.pow(Math.sin(Math.PI * clamp(u * 0.92 + 0.04)), 0.45); return Math.max(0.4 / scale, w); });
  X.restore();
}
