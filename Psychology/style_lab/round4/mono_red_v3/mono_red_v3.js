// v3 (7 Dec 2026): NO PRESENTATION TYPE. Every word is chalked by hand INTO the world (Kalam, a chalk grain, square to the camera, drawn after the DOF):
// a kitchen chalkboard, a hanging board and a standing slate in the head, a wall beside the hero. The result is three staged stills (result_two,
// result_walk, result_hq), no chart. Donuts get a glaze + sprinkles. punch_caveat = the punch in Caveat to compare the hands.
// Style lab round 4, variation D "mono_red" v2 (7 Dec 2026): v1 + MEANING COLOURS (COLOUR.md): red = wrong / the trap, blue-green = right / works,
// amber = ambiguous / it depends; lightness ladder amber > green > red; every meaning colour carries a drawn mark (check / cross / ?) or a word.
// v1 header: variation D "mono_red" (7 Dec 2026). PRIVATE TEST ONLY (PsychToons' "Psychology of Discipline", never published).
// Near-monochrome night: graphite / near-black world, off-white and grey characters, and the ONLY colour is one red on the thing
// the line is about (the phone check-in, the slack desire end, the HIGH self-control series, "never in it").
// Principle from Day One Films' "DISCIPLINE" (a near-black room, one red object = the story), not its design.
// Frames: kitchen (Story 3D), hq (Mechanism 3D, inside the head), result (Notebook 2D, chalk on graphite), punch (any: the void).
// Reused (copied): label() + fit check + Editorial type (../../three_modes/labels_pro/labels_pro.js), the id / normal / depth ink pass,
// DOF + haze, sprite() / card() standees and the wash idea (../../three_modes/hq/hq.js, story.js). New: the wash is lit by ONE motivated
// light (a pendant lamp / a stage spot) with falloff and one red glow; the hero is redrawn (off-white head, crown curl, graphite top).
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;
const W = 1920, H = 1080, SS = +(new URLSearchParams(location.search).get('ss') || 2), RW = W * SS, RH = H * SS;
let HANDF = 'KalamH, cursive';   // v3: the one hand (punch_caveat swaps in CaveatV)
const SANS = HANDF;
const PAL = {
  void: '#0A0A0C',      // the darkest field (punch, the void)
  black: '#111114',
  graphite: '#1C1D21',  // walls, cabinets
  graphite2: '#26272C',
  slate: '#3A3C42',     // counter top, lit planes
  grey: '#6A6B70',
  stone: '#9A968F',     // hero head outline, curl shade
  chalk: '#C8C4BC',     // chalk lines, hero body line
  off: '#ECE8DF',       // off-white: head, type
  top: '#2E2F35',       // the hero's graphite top
  legs: '#1A1B1F',
  red: '#C93B2C',       // WRONG / don't / the trap   (luma 110; deut 121, prot 91)
  green: '#45B898',     // RIGHT / do it / works       (luma 165; deut 160, prot 172)
  amber: '#E8BC5C',     // AMBIGUOUS / it depends      (luma 194; deut 198, prot 187)
  redHot: '#E8402A',    // full saturation: the punch_red key words only
  greenHot: '#1FB07C',  // v3: full saturation but DARKER (luma 155 vs v2's 188), so 'never in it.' stands apart from the white chalk (222) in greyscale
  chalkW: '#E2DED4',    // the white chalk hand (luma 222)
  chalkMute: 'rgba(226,222,212,0.62)',
  ink: '#070709',       // the 3D edge ink (dark on dark: quiet)
  face: '#26262A',      // face lines on the off-white head
  onDarkMuted: 'rgba(236,232,223,0.62)',
};
PAL.rust = PAL.red; PAL.terra = PAL.red;   // label() defaults
const SAFE = { x: 96, y: 54, w: 1728, h: 972 };
let PANEL = null; const CHK = { n: 0, fail: 0 };
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ---------- copied from ../../three_modes/labels_pro/labels_pro.js: drawing helpers, label() and its fit check (unchanged) ----------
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
KEY.strike = (q, d, s, b) => { const t = Math.max(3, s * 0.045), y = d.base - s * 0.27, x0 = d.x0 - s * 0.05, x1 = d.x1 + s * 0.05;
  handLine(q, [[x0, y + s * 0.02], [(x0 + x1) / 2, y], [x1, y - s * 0.025]], t, b.markCol || PAL.red, 77, s * 0.008);
  return { x0: x0 - t, x1: x1 + t, y0: y - s * 0.05, y1: y + s * 0.05 }; };
// the meaning marks, DRAWN (never font glyphs): a hand-drawn check / cross, centred on (x, y), s = its height
function mark(q, kind, x, y, s, col, lw = Math.max(4, s * 0.16), seed = 5) {
  if (kind === 'check') handLine(q, [[x - 0.46 * s, y + 0.02 * s], [x - 0.12 * s, y + 0.38 * s], [x + 0.5 * s, y - 0.46 * s]], lw, col, seed, s * 0.012);
  else { handLine(q, [[x - 0.42 * s, y - 0.44 * s], [x + 0.44 * s, y + 0.42 * s]], lw, col, seed, s * 0.015); handLine(q, [[x + 0.42 * s, y - 0.44 * s], [x - 0.42 * s, y + 0.44 * s]], lw, col, seed + 1, s * 0.015); } }
function drawLayout(q, L, x0, y0, W0, b) { const boxes = [];
  L.lines.forEach((l, li) => { const lx = x0 + (b.align === 'left' ? 0 : b.align === 'right' ? W0 - l.w : (W0 - l.w) / 2), by = y0 + l.base;
    l.toks.forEach(tk => { const tx = lx + tk.x + (tk.key ? L.kp : 0);
      if (tk.key && b.key) { setF(q, b, L.size, true); const desc = q.measureText(tk.t).actualBoundingBoxDescent;
        const mb = KEY[b.key](q, { x0: lx + tk.x, x1: lx + tk.x + tk.w, base: by, desc }, L.size, b, hash(tk.t) + li * 7); boxes.push({ ...mb, t: tk.t + ' (mark)', sz: L.size }); }
      setF(q, b, L.size, tk.key); q.textAlign = 'left'; q.textBaseline = 'alphabetic'; q.fillStyle = tk.key ? (b.keyCol || b.col || PAL.ink) : (b.col || PAL.ink); q.fillText(tk.t, tx, by);
      const m = q.measureText(tk.t); boxes.push({ x0: tx - m.actualBoundingBoxLeft, x1: tx + m.actualBoundingBoxRight, y0: by - m.actualBoundingBoxAscent, y1: by + m.actualBoundingBoxDescent, t: tk.t, sz: L.size }); }); });
  q.letterSpacing = '0px'; return boxes; }

// ---------- v3: THE HAND. Chalk lettering written INTO the world (replaces v2's label(); the fit-check idea is kept) ----------------
// Rules: Kalam (one adult hand, mostly lowercase sentences); chalk white on graphite; a chalk grain (specks + dry-brush drag lines rubbed out of
// the strokes); a tiny rotation per piece (< 1 deg) and a tiny per-word drift; drawn in the 2D overlay AFTER the 3D render + DOF, so it is never
// blurred and always square to the camera; placed only over camera-facing surfaces (a wall, a board, a slate). Meaning colours on the words:
// red = wrong, green = right, amber = open, each with a drawn mark (check / cross / ? / underline / strike / tally), never a font glyph.
// FIT CHECK (adapted from label()): every word and mark, grown by 0.35 x its size, must stay inside its SURFACE (the projected wall / board
// polygon), the bare ink inside title-safe, and off every AVOID box (a character's body). Failures are console errors.
function cstroke(g, pts, lw, col, seed, a = 1) { chalk(g, dens(pts, Math.max(3, lw * 0.55)), lw, col, seed, { a, passes: 3 }); }
function cmark(g, kind, x, y, s, col, seed, lw = Math.max(4, s * 0.12)) {   // a chalk check / cross / question mark centred on (x, y), s = its height
  if (kind === 'check') cstroke(g, [[x - 0.46 * s, y + 0.02 * s], [x - 0.12 * s, y + 0.38 * s], [x + 0.5 * s, y - 0.46 * s]], lw, col, seed);
  else if (kind === 'cross') { cstroke(g, [[x - 0.42 * s, y - 0.44 * s], [x + 0.44 * s, y + 0.42 * s]], lw, col, seed); cstroke(g, [[x + 0.42 * s, y - 0.44 * s], [x - 0.42 * s, y + 0.44 * s]], lw, col, seed + 1); }
  else if (kind === 'q') { const p = []; for (let i = 0; i <= 22; i++) { const a = Math.PI * 1.1 + i / 22 * Math.PI * 1.38; p.push([x + Math.cos(a) * 0.27 * s, y - 0.2 * s + Math.sin(a) * 0.25 * s]); }
    p.push([x + 0.01 * s, y + 0.1 * s], [x, y + 0.2 * s]); cstroke(g, p, lw, col, seed);
    g.save(); g.fillStyle = col; g.beginPath(); g.ellipse(x, y + 0.42 * s, lw * 0.75, lw * 0.7, 0.3, 0, 7); g.fill(); g.restore(); }
  return { x0: x - 0.5 * s - lw, x1: x + 0.52 * s + lw, y0: y - 0.5 * s - lw, y1: y + 0.5 * s + lw }; }
function tally(g, x, y, h, groups, col, seed, last = 5) {   // gates of five (four downs + one slash), left to right from x; y = their middle
  const r = rnd(seed), lw = Math.max(3.5, h * 0.075), sp = h * 0.2; let cx = x;
  for (let k = 0; k < groups; k++) { const n = k === groups - 1 ? last : 5;
    for (let i = 0; i < Math.min(4, n); i++) { const xx = cx + i * sp + (r() - 0.5) * h * 0.04; cstroke(g, [[xx, y - h / 2 + (r() - 0.5) * h * 0.08], [xx + (r() - 0.5) * h * 0.07, y + h / 2]], lw, col, seed + k * 10 + i); }
    if (n === 5) cstroke(g, [[cx - sp * 0.6, y + h * 0.28], [cx + sp * 3.6, y - h * 0.3]], lw, col, seed + k * 10 + 7);
    cx += sp * 4 + h * 0.42; }
  return { x0: x - sp * 0.6 - lw, x1: cx - h * 0.42 + lw, y0: y - h / 2 - lw, y1: y + h / 2 + lw }; }
KEY.under = (q, d, s, b, seed) => { const lw = Math.max(4, s * (b.ulw ?? 0.085)), y = d.base + Math.max(s * 0.17, d.desc + s * 0.09), x0 = d.x0 - s * 0.04, x1 = d.x1 + s * 0.07;
  cstroke(q, [[x0, y + s * 0.015], [(x0 + x1) / 2, y + s * 0.025], [x1, y - s * 0.03]], lw, b.markCol || b.keyCol, seed);
  return { x0: x0 - lw, x1: x1 + lw, y0: y - s * 0.03 - lw, y1: y + s * 0.025 + lw }; };
KEY.cstrike = (q, d, s, b, seed) => { const lw = Math.max(3.5, s * 0.065), y = d.base - s * 0.26, x0 = d.x0 - s * 0.06, x1 = d.x1 + s * 0.06;
  cstroke(q, [[x0, y + s * 0.035], [(x0 + x1) / 2, y], [x1, y - s * 0.035]], lw, b.markCol, seed);
  return { x0: x0 - lw, x1: x1 + lw, y0: y - s * 0.035 - lw, y1: y + s * 0.035 + lw }; };
function chalkGrain(c, w, h, seed) {   // rub the chalk: specks and short dry-brush drags taken OUT of the strokes (never a blur)
  const r = rnd(seed + 7); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.strokeStyle = '#000';
  for (let i = 0, n = Math.round(w * h / 34); i < n; i++) { c.globalAlpha = 0.25 + r() * 0.6; const s = 0.8 + r() * 1.8; c.fillRect(r() * w, r() * h, s, s * (0.6 + r() * 0.8)); }
  c.lineCap = 'round'; for (let i = 0, n = Math.round(w * h / 700); i < n; i++) { const x = r() * w, y = r() * h, L = 6 + r() * 28, a = -0.14 + r() * 0.2;
    c.globalAlpha = 0.16 + r() * 0.36; c.lineWidth = 0.8 + r() * 1.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); }
  c.restore(); }
let HC = null;
function handCheck(name, ink, M, o) { CHK.n++; const bad = []; HC ??= canvas(4, 4).getContext('2d');
  let surf = null; if (o.surface) { surf = new Path2D(); o.surface.forEach(([x, y], i) => i ? surf.lineTo(x, y) : surf.moveTo(x, y)); surf.closePath(); }
  const tp = (x, y) => M.transformPoint(new DOMPoint(x, y));
  for (const b of ink) { const need = b.sz * (o.margin ?? 0.35), xm = (b.x0 + b.x1) / 2, ym = (b.y0 + b.y1) / 2;
    const grown = [[b.x0 - need, b.y0 - need], [xm, b.y0 - need], [b.x1 + need, b.y0 - need], [b.x1 + need, ym], [b.x1 + need, b.y1 + need], [xm, b.y1 + need], [b.x0 - need, b.y1 + need], [b.x0 - need, ym]].map(([x, y]) => tp(x, y));
    const bare = [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]].map(([x, y]) => tp(x, y));
    if (surf && grown.some(p => !HC.isPointInPath(surf, p.x, p.y))) bad.push(`"${b.t}" leaves its surface`);
    if (bare.some(p => p.x < SAFE.x || p.y < SAFE.y || p.x > SAFE.x + SAFE.w || p.y > SAFE.y + SAFE.h)) bad.push(`"${b.t}" leaves title-safe`);
    const bx0 = Math.min(...bare.map(p => p.x)), bx1 = Math.max(...bare.map(p => p.x)), by0 = Math.min(...bare.map(p => p.y)), by1 = Math.max(...bare.map(p => p.y));
    (o.avoid || []).forEach(a => { if (bx0 < a[2] && bx1 > a[0] && by0 < a[3] && by1 > a[1]) bad.push(`"${b.t}" covers ${a[4] || 'a character'}`); }); }
  if (bad.length) { CHK.fail++; console.error(`HAND FIT FAIL ${name}: ${bad.join('; ')}`); } }
// place a chalk canvas g (with its ink boxes) so the ink box's anchor (o.at: 'tl' 'tc' 'tr' 'cl' 'c' 'cr' 'bl' 'bc' 'br') sits at (o.x, o.y), rotated a hair
function placeInk(q, name, g, ink, o) {
  const bb = ink.reduce((a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) }), { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
  const at = o.at || 'tl', ax = at[1] === 'l' ? bb.x0 : at[1] === 'r' ? bb.x1 : (bb.x0 + bb.x1) / 2, ay = at[0] === 't' ? bb.y0 : at[0] === 'b' ? bb.y1 : (bb.y0 + bb.y1) / 2;
  const deg = o.rot ?? ((hash(name) % 100) / 100 - 0.5) * 1.4;   // under a degree, either way
  const M = new DOMMatrix().translate(o.x, o.y).rotate(deg).translate(-ax, -ay);
  handCheck(name, ink, M, o);
  q.save(); q.setTransform(M); q.globalAlpha = o.a ?? 1; q.drawImage(g, 0, 0); q.restore();
  const cs = [[bb.x0, bb.y0], [bb.x1, bb.y0], [bb.x1, bb.y1], [bb.x0, bb.y1]].map(([x, y]) => M.transformPoint(new DOMPoint(x, y)));
  return { x0: Math.min(...cs.map(p => p.x)), x1: Math.max(...cs.map(p => p.x)), y0: Math.min(...cs.map(p => p.y)), y1: Math.max(...cs.map(p => p.y)), M }; }
// SCRAWL: blocks of hand-written lines. b: { s ('*key*' marks the key words), size, wt, col, keyCol, key ('under' | 'cstrike'), markCol, ulw,
//   mark: { kind ('check' | 'cross' | 'q'), col, s, side ('r' | 'l'), line, dy }, gap, lh, align }. o: { x, y, at, rot, surface, avoid, margin, a }
function scrawl(q, name, blocks, o = {}) {
  if (!Array.isArray(blocks)) blocks = [blocks];
  blocks.forEach(b => { b.fam ??= HANDF; b.wt ??= 400; b.col ??= PAL.chalkW; b.align ??= 'left'; b.kpy ??= 0.34; b.lh ??= 1.22; });
  const maxS = Math.max(...blocks.map(b => b.size)), Ls = blocks.map(b => ({ b, L: layout(q, b) }));
  let tw = 0, th = 0; Ls.forEach((e, i) => { tw = Math.max(tw, e.L.w + (e.b.indent || 0)); e.y = th; th += e.L.h + (i < Ls.length - 1 ? (e.b.gap ?? maxS * 0.3) : 0); });
  const P = Math.ceil(maxS * 2.4), g = canvas(Math.ceil(tw + 2 * P), Math.ceil(th + 2 * P)), c = g.getContext('2d'), ink = [], hs = hash(name), rows = [];
  Ls.forEach((e, bi) => { const b = e.b, L = e.L, r = rnd(hs + bi * 31);
    L.lines.forEach((l, li) => { const lx = P + (b.indent || 0) + (b.align === 'left' ? 0 : b.align === 'right' ? tw - l.w : (tw - l.w) / 2), by = P + e.y + l.base;
      rows.push({ b: bi, x0: lx, x1: lx + l.w, y: by });
      l.toks.forEach(tk => { const tx = lx + tk.x + (tk.key ? L.kp : 0), jy = (r() - 0.5) * L.size * 0.035, jr = (r() - 0.5) * 0.024;
        if (tk.key && b.key) { setF(c, b, L.size, true); const desc = c.measureText(tk.t).actualBoundingBoxDescent;
          ink.push({ ...KEY[b.key](c, { x0: lx + tk.x, x1: lx + tk.x + tk.w, base: by + jy, desc }, L.size, b, hash(tk.t) + li * 7 + bi), t: tk.t + ' (mark)', sz: L.size }); }
        setF(c, b, L.size, tk.key); c.fillStyle = tk.key ? (b.keyCol || b.col) : b.col; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
        c.save(); c.translate(tx, by + jy); c.rotate(jr); c.fillText(tk.t, 0, 0); c.restore();
        const m = c.measureText(tk.t), sl = L.size * 0.02; c.letterSpacing = '0px';
        ink.push({ x0: tx - m.actualBoundingBoxLeft - sl, x1: tx + m.actualBoundingBoxRight + sl, y0: by + jy - m.actualBoundingBoxAscent - sl, y1: by + jy + m.actualBoundingBoxDescent + sl, t: tk.t, sz: L.size }); });
      if (b.mark && (b.mark.line ?? L.lines.length - 1) === li) { const mk = b.mark, s = mk.s ?? L.size * 0.78, gap = mk.gap ?? L.size * 0.42;
        const mx = mk.side === 'l' ? lx - gap - s * 0.5 : lx + l.w + gap + s * 0.5, my = by - L.size * 0.3 + (mk.dy || 0) * L.size;
        ink.push({ ...cmark(c, mk.kind, mx, my, s, mk.col, hs + li + bi * 5, mk.lw), t: `${mk.kind} mark`, sz: L.size }); } }); });
  if (o.extra) o.extra(c, ink, rows);
  chalkGrain(c, g.width, g.height, hs);
  const out = placeInk(q, name, g, ink, o);
  out.rows = rows.map(rw => { const a = out.M.transformPoint(new DOMPoint(rw.x0, rw.y)), z = out.M.transformPoint(new DOMPoint(rw.x1, rw.y)); return { x0: a.x, y: (a.y + z.y) / 2, x1: z.x }; });
  return out; }
// a chalk drawing with no words (tallies, the old tug-of-war diagram): draw(c, ink) draws in a w x h canvas and pushes its own ink boxes
function chalkPanel(q, name, w, h, draw, o = {}) { const g = canvas(Math.ceil(w), Math.ceil(h)), c = g.getContext('2d'), ink = [];
  draw(c, ink); chalkGrain(c, w, h, hash(name)); return placeInk(q, name, g, ink, o); }
// screen helpers for the fit check: a world rect on a camera-facing plane -> its screen polygon; a standee's body -> an avoid box
const quadAt = (x0, y0, x1, y1, z) => [v3(x0, y0, z), v3(x1, y0, z), v3(x1, y1, z), v3(x0, y1, z)].map(toScreen);
const objQuad = (m, x0, y0, x1, y1) => [v3(x0, y0, 0), v3(x1, y0, 0), v3(x1, y1, 0), v3(x0, y1, 0)].map(p => toScreen(m.localToWorld(p)));
function bodyBox(sp, d = [140, 10, 430, 1050], tag = 'the hero') { const a = toScreen(sp.at(d[0], d[1])), b = toScreen(sp.at(d[2], d[3]));
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), tag]; }

// ======================= 3D: stages, the wash (one motivated light + one red glow), standees ===================================
const noiseGLSL = `
float hsh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const washVS = `varying vec3 vW; varying vec3 vN; varying vec2 vUv;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w; }`;
// three flat tones by facing the key light, times the key's falloff (an optional spot cone), plus one red glow; a faint wash noise
const washFS = `
uniform vec3 uBase; uniform sampler2D uMap; uniform float uHasMap, uEmit, uFlat; uniform vec2 uRep;
uniform vec3 uAmb, uLp, uLc, uSpotDir, uGp, uGc, uL2p, uL2c, uL3p, uL3c, uG2p, uG2c; uniform float uLr, uSpot, uGr, uG2r;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
${noiseGLSL}
float pool(vec3 Lp, vec3 n){ vec3 Ld = Lp - vW; float d = length(Ld); Ld /= d; float k = dot(n, Ld); float tone = k > 0.55 ? 1.0 : (k > 0.12 ? 0.70 : 0.46);
  float dn = (uSpot > 0.5 ? distance(vW.xz, Lp.xz) : d) + (vnoise(vW * 2.5) - 0.5) * 0.35; return tone * pow(1.0 - smoothstep(0.0, uLr, dn), 1.7); }
void main(){
  vec3 base = uBase; if (uHasMap > 0.5) base *= texture2D(uMap, vUv * uRep).rgb;
  if (uEmit > 0.5) { gl_FragColor = vec4(base, 1.0); return; }
  vec3 n = uFlat > 0.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN);
  if (dot(n, cameraPosition - vW) < 0.0) n = -n;
  vec3 Ld = uLp - vW; float d = length(Ld); Ld /= d;
  float k = dot(n, Ld);
  float tone = k > 0.55 ? 1.0 : (k > 0.12 ? 0.70 : 0.46);
  float dn = (uSpot > 0.5 ? distance(vW.xz, uLp.xz) : d) + (vnoise(vW * 2.5) - 0.5) * 0.35;
  float fall = pow(1.0 - smoothstep(0.0, uLr, dn), 1.7);
  float gd = distance(vW, uGp) + (vnoise(vW * 4.0) - 0.5) * 0.12;
  float g = pow(1.0 - smoothstep(0.0, uGr, gd), 2.2);
  float g2 = pow(1.0 - smoothstep(0.0, uG2r, distance(vW, uG2p) + (vnoise(vW * 4.0) - 0.5) * 0.12), 2.2);
  vec3 lit = uAmb * (0.8 + 0.2 * tone) + uLc * fall * tone + uL2c * pool(uL2p, n) + uL3c * pool(uL3p, n) + uGc * g * (0.45 + 0.55 * max(dot(n, normalize(uGp - vW)), 0.0))
    + uG2c * g2 * (0.45 + 0.55 * max(dot(n, normalize(uG2p - vW)), 0.0));
  float w = 0.93 + 0.14 * vnoise(vW * 7.0);
  gl_FragColor = vec4(min(base * w * lit, vec3(1.0)), 1.0);
}`;
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function stage(o) { const U = { uAmb: { value: v3(...o.amb) }, uLp: { value: o.Lp }, uLc: { value: v3(...o.Lc) }, uLr: { value: o.Lr }, uSpot: { value: o.spot ? 1 : 0 },
    uSpotDir: { value: o.spotDir || v3(0, -1, 0) }, uGp: { value: o.Gp }, uGc: { value: v3(...o.Gc) }, uGr: { value: o.Gr },
    uL2p: { value: o.L2p || v3(0, 0, 0) }, uL2c: { value: v3(...(o.L2c || [0, 0, 0])) }, uL3p: { value: o.L3p || v3(0, 0, 0) }, uL3c: { value: v3(...(o.L3c || [0, 0, 0])) },
    uG2p: { value: o.G2p || v3(0, 0, 0) }, uG2c: { value: v3(...(o.G2c || [0, 0, 0])) }, uG2r: { value: o.G2r || 1 } };
  for (const k in U) U[k].v0 = U[k].value.clone ? U[k].value.clone() : U[k].value;   // v3: every frame starts from the stage's own light
  return { scene: new THREE.Scene(), meshes: [], shadows: [], bill: [], clear: o.clear, U, haze: o.haze || o.clear }; }
let CUR = null;
function resetU(S) { for (const k in S.U) S.U[k].value = S.U[k].v0.clone ? S.U[k].v0.clone() : S.U[k].v0; }
function wash(color, o = {}) { const U = CUR.U;
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: { ...U,
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uRep: { value: new THREE.Vector2(...(o.rep || [1, 1])) } } }); }
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.idg = o.idg; m.userData.noInk = o.noInk; (o.parent || CUR.scene).add(m); CUR.meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(color, o), pos, o); }
function cyl(r0, r1, h, color, pos, o = {}) { return add(new THREE.CylinderGeometry(r0, r1, h, o.seg ?? 40, 1, o.open || false), o.mat || wash(color, { smooth: true, ...o }), pos, o); }
function shadowTex() { const c = canvas(256, 256), q = c.getContext('2d');
  const g = q.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(4,4,6,0.75)'); g.addColorStop(0.6, 'rgba(4,4,6,0.6)'); g.addColorStop(1, 'rgba(4,4,6,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); }
let SHT = null;
function contactShadow(x, y, z, sx, sz, a = 1) { SHT ??= shadowTex(); const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: SHT, transparent: true, depthWrite: false, opacity: a }));
  m.rotation.set(-Math.PI / 2, 0, 0); m.position.set(x, y + 0.004, z); CUR.scene.add(m); CUR.shadows.push(m); return m; }
function card(w, h, draw, pos, o = {}) {   // a camera-facing card (unlit, so lettering or chalk stays exact); transparent if asked
  const cw = o.cw || 1400, ch = Math.round(cw * h / w), c = canvas(cw, ch), q = c.getContext('2d'); draw(q, cw, ch);
  const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(c), side: THREE.DoubleSide, transparent: !!o.transparent, depthWrite: !o.transparent }), pos, o);
  if (o.bill !== false) CUR.bill.push(m); return m; }
const PPM = 560, RES = 2.4;   // sprite design px per metre, texture supersampling
function sprite(cw, ch, ox, draw, k = 1) {   // a flat, unlit standee; its origin is at the feet, on the floor; turned to the camera about the vertical
  const c = canvas(Math.round(cw * RES), Math.round(ch * RES)), t = tex(c), w = cw / PPM * k, h = ch / PPM * k;
  const g = new THREE.PlaneGeometry(w, h); g.translate((0.5 - ox / cw) * w, h / 2, 0);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide })); m.userData.sprite = t; CUR.scene.add(m); CUR.meshes.push(m); CUR.bill.push(m);
  return { m, cw, ch, ox, k, redraw(...a) { const q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height); q.setTransform(RES, 0, 0, RES, 0, 0); q.lineJoin = 'round'; q.lineCap = 'round'; draw(q, ...a); t.needsUpdate = true; },
    at(dx, dy) { return m.localToWorld(v3((dx - ox) / PPM * k, (ch - dy) / PPM * k, 0)); } }; }

// chalk: several thin jittered passes + dust, the hand of the mind's line drawing (floor marks, the result chart)
function chalk(q, pts, lw, col, seed, o = {}) { const r = rnd(seed), passes = o.passes ?? 4; q.save(); q.lineCap = 'round'; q.lineJoin = 'round'; q.strokeStyle = col;
  for (let p = 0; p < passes; p++) { q.globalAlpha = (o.a ?? 0.9) * (p ? 0.45 : 0.8); q.lineWidth = lw * (p ? 0.55 + r() * 0.35 : 1); q.beginPath();
    const jj = lw * 0.28; pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * jj, jy = (r() - 0.5) * jj; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); }
  q.restore(); }
function dust(q, x0, y0, x1, y1, n, seed) { const r = rnd(seed); q.save(); q.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < n; i++) { q.globalAlpha = 0.3 + r() * 0.6; const s = 0.6 + r() * 2.2; q.fillRect(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), s, s); } q.restore(); }
const dens = (pts, step) => densify(pts, step, false);

// ======================= THE HERO: off-white head, the crown curl, graphite top, adult proportions ===============================
// design canvas 560 x 1060, feet at (280, 1040); head 1/5 of the height. o: { pose, yaw (-1..1), look [x, y] (-1..1), lid (0..1), brow, mouth, shade (light side: -1 left / 1 right) }
const HERO = { cw: 560, ch: 1060, ox: 280 };
const LINE = PAL.chalk, LW = 6;
function limb(q, pts, w, fill, seed) { const p = wobPts(dens(pts, 8), 1.2, seed); q.save(); q.lineCap = 'round'; q.lineJoin = 'round';
  q.strokeStyle = LINE; q.lineWidth = w + 2 * LW; polyPath(q, p, false); q.stroke(); q.strokeStyle = fill; q.lineWidth = w; polyPath(q, p, false); q.stroke(); q.restore(); }
function handBlob(q, x, y, r, seed, rot = 0) { const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; pts.push([x + Math.cos(a) * r * 1.05, y + Math.sin(a) * r * 0.9]); }
  inkPoly(q, wobPts(pts, 1.2, seed), PAL.off, 5, PAL.stone); }
function drawHero(q, o) {
  const pose = o.pose, cx = 280, hy = 150, hr = 102, yaw = o.yaw || 0, sh = o.shade ?? 1;
  // legs + shoes (hidden behind the counter in the kitchen). v3: 'strain' = feet braced out toward the pull (left), the body leans back (right);
  // 'walk' = a stride to the right, hands in pockets
  const shoe = (x, y, w, rot, seed) => { q.save(); q.translate(x, y); q.rotate(rot); inkPoly(q, wobPts(rrPts(-w / 2, -19, w, 38, 18), 1, seed), '#BDB9B1', 5, PAL.chalk); q.restore(); };
  if (pose === 'strain') { limb(q, [[250, 600], [184, 790], [128, 1004]], 50, PAL.legs, 11); limb(q, [[318, 600], [300, 800], [252, 1006]], 50, PAL.legs, 12);
    shoe(112, 1014, 84, 0.05, 13); shoe(246, 1016, 82, 0, 14);
    q.save(); q.translate(280, 600); q.rotate(o.lean ?? 0.27); q.translate(-280, -600); }
  else if (pose === 'walk') { limb(q, [[300, 600], [352, 806], [396, 1000]], 50, PAL.legs, 11); limb(q, [[248, 600], [226, 800], [176, 984]], 50, PAL.legs, 12);
    shoe(420, 1012, 86, 0.06, 13); shoe(160, 994, 80, -0.32, 14); }
  else if (pose !== 'kitchen') {
    limb(q, [[236, 600], [230, 820], [226, 1006]], 50, PAL.legs, 11); limb(q, [[324, 600], [332, 820], [338, 1006]], 50, PAL.legs, 12);
    inkPoly(q, wobPts(rrPts(186, 996, 82, 38, 18), 1, 13), '#BDB9B1', 5, PAL.chalk); inkPoly(q, wobPts(rrPts(304, 996, 82, 38, 18), 1, 14), '#BDB9B1', 5, PAL.chalk); }
  // arms behind the torso (hands in pockets: elbows out)
  const armL = pose === 'kitchen' ? [[196, 312], [168, 470], [176, 600]] : [[196, 312], [178, 460], [182, 590]];
  const armR = pose === 'kitchen' ? [[364, 312], [418, 420], [452, 476]] : [[364, 312], [384, 460], [386, 582]];
  const calm = pose === 'calm' || pose === 'walk';
  if (!calm && pose !== 'strain') { limb(q, armL, 46, PAL.top, 21); limb(q, armR, 46, PAL.top, 22); }
  // torso
  const T = [[200, 282], [360, 282], [384, 320], [372, 470], [366, 612], [194, 612], [188, 470], [176, 320]];
  inkPoly(q, wobPts(densify(T, 10), 1.3, 31), PAL.top, LW, LINE);
  if (pose === 'strain') {   // both arms out in front, low, fists on the ropes (they run off to the left)
    limb(q, STRAIN.armR, 46, PAL.top, 22); limb(q, STRAIN.armL, 46, PAL.top, 21); handBlob(q, ...STRAIN.hR, 26, 43); handBlob(q, ...STRAIN.hL, 26, 42); }
  if (calm) {   // hands in the jacket's side pockets: shoulders soft, elbows bent out and a little back, forearms run in to the pocket slits
    const mir = a => a.map(([x, y]) => [560 - x, y]);
    const aL = [[204, 300], [184, 360], [162, 428], [160, 470], [184, 506], [234, 540]];
    limb(q, aL, 44, PAL.top, 21); limb(q, mir(aL), 44, PAL.top, 22);
    for (const s of [1, -1]) { const X = x => s > 0 ? x : 560 - x;   // the pocket swallows the wrist: a patch of top colour, then the slit
      polyPath(q, [[X(208), 492], [X(218), 590], [X(268), 590], [X(268), 492]]); q.fillStyle = PAL.top; q.fill();
      handLine(q, [[X(208), 494], [X(213), 540], [X(218), 588]], 5, 'rgba(200,196,188,0.8)', 70 + s, 0.8); } }
  // hands
  if (pose === 'kitchen') handBlob(q, 456, 484, 26, 41);
  if (pose === 'hold') { handBlob(q, 182, 600, 25, 42); handBlob(q, 386, 594, 26, 43); }
  // neck (shaded) + head
  inkPoly(q, wobPts(rrPts(258, 238, 44, 52, 8), 0.8, 51), '#B6B2AA', 4, PAL.stone);
  const hx = cx + yaw * 6;
  const head = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; head.push([hx + Math.cos(a) * hr, hy + Math.sin(a) * hr * 1.02]); }
  const hp = wobPts(head, 1.5, 61);
  q.save(); polyPath(q, hp); q.fillStyle = PAL.off; q.fill(); q.clip();
  q.fillStyle = 'rgba(120,117,110,0.30)'; q.beginPath(); q.ellipse(hx - sh * 66, hy + 8, hr * 1.04, hr * 1.18, 0, 0, 7); q.rect(hx - 300, hy - 300, 600, 600); q.fill('evenodd');   // the shade on the side away from the light
  q.restore(); inkPoly(q, hp, null, LW, PAL.stone);
  if (o.hair === 'mess') {   // v3: the OTHER person (no curl): a flat grey crop with a few loose strands, an ordinary adult
    q.save(); polyPath(q, hp); q.clip(); const hr2 = rnd(77), fr = [];
    for (let i = 0; i <= 24; i++) { const x = hx - hr - 4 + i / 24 * (2 * hr + 8); fr.push([x, hy - hr * 0.42 + Math.abs(x - hx) * 0.22 + (hr2() - 0.5) * 16]); }
    polyPath(q, [[hx - hr - 10, hy - hr - 20], [hx + hr + 10, hy - hr - 20], ...fr.reverse()]); q.fillStyle = '#5B5C62'; q.fill(); q.restore();
    inkPoly(q, hp, null, LW, PAL.stone);
    [[-40, -6, -64, -34], [-6, -2, -10, -40], [30, -6, 52, -36]].forEach(([a, b, c2, d], i) => handLine(q, [[hx + a, hy - hr + 8 + b], [hx + (a + c2) / 2, hy - hr + (b + d) / 2], [hx + c2, hy - hr + d]], 8, '#5B5C62', 90 + i, 1)); }
  // THE CROWN CURL (identity): rises from the crown and turns over once
  if (o.curl !== false) {
  const ctop = hy - hr + 4, cxc = hx + 8 + yaw * 10;
  const cp = [[cxc, ctop + 10], [cxc - 2, ctop - 8], [cxc - 3, ctop - 22]];   // a smooth stem, then one spiral turn over the top
  for (let i = 0; i <= 44; i++) { const t = i / 44, a = Math.PI + t * 1.72 * Math.PI, rr = 21 - 13 * t; cp.push([cxc + 18 + Math.cos(a) * rr, ctop - 26 + Math.sin(a) * rr * 1.05]); }
  q.save(); q.lineCap = 'round'; q.lineJoin = 'round'; q.strokeStyle = PAL.stone; q.lineWidth = 15; polyPath(q, cp, false); q.stroke(); q.strokeStyle = PAL.off; q.lineWidth = 7; polyPath(q, cp, false); q.stroke(); q.restore(); }
  // face: dot eyes, half lids, brows, a mouth line; deadpan
  const fx = hx + yaw * 34, ey = hy + 6, ex = 36, lx = (o.look?.[0] || 0) * 7, ly = (o.look?.[1] || 0) * 5, lid = o.lid ?? 0.5;
  q.save(); q.strokeStyle = PAL.face; q.fillStyle = PAL.face; q.lineCap = 'round';
  for (const s of [-1, 1]) { const x = fx + s * ex * (1 - s * yaw * 0.18), y = ey;
    q.beginPath(); q.arc(x + lx, y + ly, 8.5, 0, 7); q.fill();
    q.lineWidth = 5; q.beginPath(); q.moveTo(x - 15, y - 11 + lid * 9); q.quadraticCurveTo(x, y - 15 + lid * 9, x + 15, y - 11 + lid * 9); q.stroke();   // the lid
    const b = o.brow ?? 0, inner = s < 0 ? x + 14 : x - 14, outer = s < 0 ? x - 16 : x + 16;
    q.lineWidth = 6; q.beginPath(); q.moveTo(outer, y - 34); q.lineTo(inner, y - 34 + b * 6); q.stroke(); }   // brows: b > 0 lowers the inner end (set, unimpressed)
  const mw = o.mw ?? 30, mx = fx + (o.mx || 0), my = hy + 56, md = o.mouth ?? 0;
  q.lineWidth = 5.5; q.beginPath(); q.moveTo(mx - mw / 2, my + md * 3); q.quadraticCurveTo(mx, my - md * 2, mx + mw / 2, my - md * 1); q.stroke();
  if (o.teeth) { q.lineWidth = 3; q.beginPath(); q.moveTo(mx - mw * 0.32, my - 4); q.lineTo(mx - mw * 0.32, my + 5); q.moveTo(mx + mw * 0.05, my - 5); q.lineTo(mx + mw * 0.05, my + 4); q.stroke(); }   // gritted
  q.restore();
  if (pose === 'strain') q.restore();
}
// the strain pose's arms in the leaning frame, and where its fists are in the sprite (for the ropes)
const STRAIN = { armR: [[360, 318], [300, 430], [176, 492]], armL: [[200, 318], [150, 420], [96, 470]], hR: [170, 496], hL: [92, 472] };
const leanPt = ([x, y], a = 0.27) => [280 + (x - 280) * Math.cos(a) - (y - 600) * Math.sin(a), 600 + (x - 280) * Math.sin(a) + (y - 600) * Math.cos(a)];
// a standee drawn at an x offset (for poses wider than the 560 design canvas)
const drawP = (q, o) => { q.translate(o.dx || 0, 0); drawHero(q, o); };

// ======================= RENDER PIPELINE (copied from hq.js; per stage; materials prepared lazily) ===============================
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
const cutVS = `varying vec2 vUv; varying vec3 vNv; void main(){ vUv = uv; vNv = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const nrmMats = {};
function prep(S) { const IDG = S.IDG ??= {}; S.meshes.forEach((m, i) => { if (m.userData.idMat) return;
  const k = m.userData.idg ? (IDG[m.userData.idg] ??= i + 1) : i + 1, col = new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side = m.material.side;
  m.userData.mat = m.material;
  if (m.userData.sprite) { const map = { value: m.userData.sprite };
    m.userData.idMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map, col: { value: col } }, fragmentShader: `uniform sampler2D map; uniform vec3 col; varying vec2 vUv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(col, 1.0); }` });
    m.userData.nMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map }, fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vNv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(normalize(vNv) * 0.5 + 0.5, 1.0); }` }); }
  else { m.userData.idMat = new THREE.MeshBasicMaterial({ color: col, side }); m.userData.nMat = (nrmMats[side] ??= new THREE.MeshNormalMaterial({ side })); } }); }
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 3.0 * SS }, uNear: { value: 0.1 }, uFar: { value: 60 }, uInk: { value: hex(PAL.ink) } },
  fragmentShader: `uniform sampler2D tC, tId, tN, tD; uniform vec2 uRes; uniform float uR, uNear, uFar; uniform vec3 uInk; varying vec2 vUv;
  ${noiseGLSL}
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  void main(){
    vec2 px = 1.0 / uRes; vec2 wob = (vec2(vnoise(vec3(vUv * 90.0, 1.0)), vnoise(vec3(vUv * 90.0, 7.0))) - 0.5) * 2.4 * px;
    vec2 uv = vUv + wob; vec3 id0 = texture2D(tId, uv).rgb; vec3 n0 = texture2D(tN, uv).rgb * 2.0 - 1.0; float d0 = lin(uv);
    float line = 0.0; float rr = uR * (0.85 + 0.3 * vnoise(vec3(vUv * 40.0, 3.0)));
    for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; vec2 o = vec2(cos(a), sin(a));
      for (int k = 1; k <= 2; k++) { vec2 so = o * rr * float(k) * 0.5 * px;
        vec3 id1 = texture2D(tId, uv + so).rgb; if (distance(id1, id0) > 0.01) line = 1.0;
        if (k == 1) { vec3 n1 = texture2D(tN, uv + so).rgb * 2.0 - 1.0; if (dot(n0, n1) < 0.55) line = max(line, 0.9); }
        if (i < 6) { float da = lin(uv + so), db = lin(uv - so); if (abs(da + db - 2.0 * d0) / d0 > 0.035) line = 1.0; } } }
    vec3 c = texture2D(tC, vUv).rgb; gl_FragColor = vec4(mix(c, uInk, line * 0.85), 1.0); }` });
const dofMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: inkRT.texture }, tD: { value: nrmRT.depthTexture }, uRes: { value: new THREE.Vector2(RW, RH) },
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uHaze: { value: hex(PAL.void) }, uHazeK: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tD; uniform vec2 uRes; uniform float uFocus, uRange, uMaxR, uNear, uFar, uHazeK; uniform vec3 uHaze; varying vec2 vUv;
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  float coc(vec2 uv){ return clamp((abs(lin(uv) - uFocus) - 0.08) / uRange, 0.0, 1.0); }
  float hz(vec2 uv){ return clamp((lin(uv) - uFocus) / uRange, 0.0, 1.0); }
  void main(){ float c0 = coc(vUv); vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, hz(vUv) * uHazeK); gl_FragColor = vec4(col, 1.0); }` });
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 60);
function setCam(pos, tg, fov) { camera.fov = fov; camera.position.copy(pos); camera.up.set(0, 1, 0); camera.lookAt(tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
function billboard(S) { for (const m of S.bill) { const p = new THREE.Vector3(); m.getWorldPosition(p); m.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); } S.scene.updateMatrixWorld(true); }
function render3D(S, focus) { prep(S); const vis = m => m.visible;
  const noInk = S.meshes.filter(m => m.userData.noInk && m.visible);
  S.shadows.forEach(s => s.visible = true);
  R.setRenderTarget(colorRT); R.setClearColor(hex(S.clear)); R.clear(); R.render(S.scene, camera);
  S.shadows.forEach(s => s.visible = false); noInk.forEach(m => m.visible = false);
  S.meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(S.scene, camera);
  S.meshes.forEach(m => m.material = m.userData.nMat); R.setRenderTarget(nrmRT); R.clear(); R.render(S.scene, camera);
  S.meshes.forEach(m => m.material = m.userData.mat); noInk.forEach(m => m.visible = true);
  S.shadows.forEach(s => s.visible = true);
  fsQuad.material = inkMat; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = focus.d; u.uRange.value = focus.range; u.uMaxR.value = focus.maxR * SS; u.uHazeK.value = focus.haze; u.uHaze.value = hex(S.haze);
  fsQuad.material = dofMat; R.setRenderTarget(null); R.render(fsScene, fsCam); }
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };

// ======================= THE KITCHEN (Story 3D): a weeknight, one pendant lamp, a red check-in =====================================
const ISL = { x0: -1.5, x1: 1.7, z0: -0.5, z1: 0.25, top: 0.92 };
const PHONE = v3(1.02, ISL.top + 0.012, -0.02);
const LAMP = v3(-0.15, 2.2, -0.35);
const KB = { x0: 0.42, x1: 1.95, y0: 1.04, y1: 2.0, z: -1.885 };   // v3: the kitchen chalkboard on the back wall
const K = stage({ clear: PAL.void, amb: [0.30, 0.30, 0.32], Lp: LAMP.clone().add(v3(0, -0.12, 0)), Lc: [1.3, 1.24, 1.12], Lr: 3.0,
  Gp: PHONE.clone().add(v3(0, 0.06, 0)), Gc: [1.95, 1.35, 0.60], Gr: 0.72 });   // v2: the check-in glows AMBER (the question is open)
const KR = {};
function nightTex() { const c = canvas(512, 512), q = c.getContext('2d'), r = rnd(5);
  const g = q.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#16181D'); g.addColorStop(1, '#22252C'); q.fillStyle = g; q.fillRect(0, 0, 512, 512);
  q.fillStyle = '#0D0E11'; [[0, 300, 120], [110, 250, 90], [190, 330, 140], [320, 210, 110], [420, 290, 100]].forEach(([x, y, w]) => q.fillRect(x, y, w, 512 - y));
  for (let i = 0; i < 26; i++) { const x = r() * 500, y = 230 + r() * 260; q.fillStyle = r() < 0.5 ? '#5C5952' : '#3D3C39'; q.fillRect(x, y, 7, 9); }
  return tex(c); }
function clockTex() { const c = canvas(256, 256), q = c.getContext('2d'); q.fillStyle = '#8A8780'; q.fillRect(0, 0, 256, 256);
  q.strokeStyle = '#26262A'; q.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; q.lineWidth = i % 3 ? 5 : 9; q.beginPath(); q.moveTo(128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); q.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); q.stroke(); }
  const hand = (a, l, w) => { q.lineWidth = w; q.beginPath(); q.moveTo(128, 128); q.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); q.stroke(); };
  hand((9 + 41 / 60) / 12 * 6.283, 58, 11); hand(41 / 60 * 6.283, 88, 7); return tex(c); }
function badgeTex() { const c = canvas(256, 384), q = c.getContext('2d'); q.fillStyle = '#B9B5AD'; q.fillRect(0, 0, 256, 384); q.fillStyle = '#3A3B40'; q.fillRect(0, 0, 256, 70);
  q.fillStyle = '#6E6C68'; q.fillRect(60, 110, 136, 150); q.fillStyle = '#8E8B85'; q.fillRect(40, 290, 176, 16); q.fillRect(70, 322, 116, 12); return tex(c); }
function screenTex() { const c = canvas(148, 300), q = c.getContext('2d'); q.fillStyle = PAL.amber; q.fillRect(0, 0, 148, 300);
  q.fillStyle = 'rgba(59,42,14,0.55)'; q.beginPath(); q.roundRect(14, 40, 120, 54, 12); q.fill(); q.beginPath(); q.roundRect(14, 104, 120, 30, 10); q.fill(); return tex(c); }
function slateTex(w, h, seed, base = '#202322') {   // a chalkboard face: slate + old erased chalk (smudges, a few ghost strokes)
  const c = canvas(w, h), q = c.getContext('2d'), r = rnd(seed); q.fillStyle = base; q.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { q.fillStyle = `rgba(200,196,188,${0.025 + r() * 0.035})`; q.beginPath(); q.ellipse(r() * w, r() * h, 60 + r() * 160, 18 + r() * 40, r() * 0.5 - 0.25, 0, 7); q.fill(); }
  for (let i = 0; i < 9; i++) { const x = r() * w, y = r() * h; chalk(q, dens([[x, y], [x + 40 + r() * 120, y + (r() - 0.5) * 30]], 6), 3, 'rgba(200,196,188,0.08)', seed + i, { passes: 2 }); }
  return tex(c); }
function screenTexCol(col) { const c = canvas(148, 300), q = c.getContext('2d'); q.fillStyle = col; q.fillRect(0, 0, 148, 300);
  q.fillStyle = 'rgba(20,8,6,0.45)'; q.beginPath(); q.roundRect(14, 40, 120, 54, 12); q.fill(); q.beginPath(); q.roundRect(14, 104, 120, 30, 10); q.fill(); return tex(c); }
// v3 DONUTS (fixes v2's 'red rubber rings'): a dough torus, a GLAZE that is a separate drippy-edged sheet following the top of the torus, white and grey sprinkles
function glazeGeo(seed) { const r = rnd(seed), N = 64, M = 6, Rin = 0.0285, pos = [], idx = [], ph = r() * 6.28, drips = [0, 1, 2, 3, 4, 5].map(() => [r() * 6.283, 0.005 + r() * 0.008]);
  const outer = a => 0.063 + 0.0025 * Math.sin(a * 7 + ph) + drips.reduce((s2, [c, h]) => s2 + h * Math.exp(-Math.pow(Math.atan2(Math.sin(a - c), Math.cos(a - c)) / 0.15, 2)), 0);
  for (let i = 0; i <= N; i++) { const a = i / N * 6.283, ro = outer(a);
    for (let j = 0; j <= M; j++) { const rr = Rin + (ro - Rin) * j / M, h = Math.sqrt(Math.max(0, 0.0284 * 0.0284 - (rr - 0.052) * (rr - 0.052))) + 0.0016; pos.push(Math.cos(a) * rr, Math.sin(a) * rr, h); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }   // wound so the glaze faces up (out of the dough)
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
function donutBox(bx, T, bz, o = {}) { const glz = o.glaze || '#9E3127', r = rnd(o.seed || 3);
  box(0.44, 0.07, 0.32, '#8F8B83', [bx, T + 0.035, bz], { idg: o.idg || 'pbox' });
  add(new THREE.PlaneGeometry(0.44, 0.32), wash('#7E7A73', { side: THREE.DoubleSide }), [bx, T + 0.07 + 0.15, bz - 0.2], { rot: [-0.35, 0, 0] });
  const dTh = -Math.PI / 2 + (o.tilt ?? 0.5);
  [[-0.12, 0.0], [0.02, 0.04], [0.14, -0.02]].forEach(([dx, dz], i) => { const G = new THREE.Group(); G.position.set(bx + dx, T + 0.085 + i * 0.004, bz + dz); G.rotation.set(dTh, 0, i * 1.3); CUR.scene.add(G);
    add(new THREE.TorusGeometry(0.052, 0.026, 16, 36), wash('#8A8377', { smooth: true }), [0, 0, 0], { parent: G });   // the dough (a warm grey)
    add(new THREE.CircleGeometry(0.03, 24), wash('#141417'), [0, 0, 0.004], { parent: G });   // the hole
    add(glazeGeo((o.seed || 3) * 10 + i), wash(glz, { smooth: true }), [0, 0, 0], { parent: G });   // the glaze, drips over the edge
    add(new THREE.TorusGeometry(0.05, 0.0035, 6, 20, 1.3), wash('#F4F0E7', { emit: true }), [0, 0, 0.03], { rot: [0, 0, 1.9], noInk: true, parent: G });   // a glaze highlight
    for (let k = 0; k < 13; k++) { const a = r() * 6.283, rr = 0.036 + r() * 0.022, h = Math.sqrt(Math.max(0, 0.0284 * 0.0284 - (rr - 0.052) ** 2)) + 0.0034;
      add(new THREE.BoxGeometry(0.012, 0.0032, 0.003), wash(k % 3 ? '#ECE8DF' : '#9A968F', { emit: true }), [Math.cos(a) * rr, Math.sin(a) * rr, h], { rot: [0, 0, r() * 3.14], noInk: true, parent: G }); } });
  contactShadow(bx, T, bz + 0.02, 0.62, 0.46, 0.8); }
function buildKitchen() { CUR = K;
  box(14, 0.02, 10, '#18181B', [0, -0.01, 0]);   // floor
  box(12, 4, 0.1, '#2A2B30', [0, 2, -1.95]);       // back wall
  // back run: base cabinets + worktop, upper cabinets (separate doors: the ink pass draws their seams)
  for (let i = 0; i < 6; i++) box(0.6, 0.86, 0.6, '#202125', [-1.55 + i * 0.6, 0.43, -1.6]);
  box(3.7, 0.05, 0.64, '#3A3B41', [-0.05, 0.885, -1.6]);
  for (let i = 0; i < 4; i++) { box(0.58, 0.74, 0.34, '#24252A', [-1.6 + i * 0.6, 2.05, -1.75]); box(0.02, 0.16, 0.03, '#55565C', [-1.6 + i * 0.6 + 0.22, 1.8, -1.57]); }
  // the fridge, dark, on the left
  box(0.9, 2.05, 0.7, '#2B2C31', [-2.4, 1.025, -1.55]); box(0.03, 0.5, 0.04, '#5A5B61', [-2.03, 1.3, -1.18]); box(0.86, 0.01, 0.01, '#141417', [-2.4, 1.45, -1.19]);
  // the window, night outside, on the right
  // v3: THE KITCHEN CHALKBOARD (a household message board, camera-facing): the check-in question is chalked on it
  box(KB.x1 - KB.x0, KB.y1 - KB.y0, 0.025, '#FFFFFF', [(KB.x0 + KB.x1) / 2, (KB.y0 + KB.y1) / 2, KB.z - 0.012], { idg: 'kboard', map: slateTex(1024, 640, 21, '#161817') });
  box(KB.x1 - KB.x0 + 0.08, 0.04, 0.05, '#9A948A', [(KB.x0 + KB.x1) / 2, KB.y1 + 0.02, KB.z]); box(KB.x1 - KB.x0 + 0.08, 0.04, 0.05, '#9A948A', [(KB.x0 + KB.x1) / 2, KB.y0 - 0.02, KB.z]);
  box(0.04, KB.y1 - KB.y0 + 0.08, 0.05, '#9A948A', [KB.x0 - 0.02, (KB.y0 + KB.y1) / 2, KB.z]); box(0.04, KB.y1 - KB.y0 + 0.08, 0.05, '#9A948A', [KB.x1 + 0.02, (KB.y0 + KB.y1) / 2, KB.z]);
  box(0.09, 0.018, 0.02, '#D8D4CB', [KB.x1 - 0.18, KB.y0 - 0.005, KB.z + 0.03]);   // a stub of chalk on the ledge
  // v3 fix: the narrow night window and the 9:41 clock were dropped (they sat past the right frame edge and told no part of the story)
  // the pendant lamp over the island
  cyl(0.006, 0.006, 1.6, '#111114', [LAMP.x, LAMP.y + 0.95, LAMP.z]);
  cyl(0.06, 0.26, 0.22, '#1B1B1E', [LAMP.x, LAMP.y + 0.04, LAMP.z], { open: true, side: THREE.DoubleSide });
  add(new THREE.CircleGeometry(0.25, 40), wash('#F2EEE4', { emit: true }), [LAMP.x, LAMP.y - 0.065, LAMP.z], { rot: [Math.PI / 2, 0, 0] });
  // the island (front of shot): body + top slab
  box(ISL.x1 - ISL.x0, ISL.top - 0.04, ISL.z1 - ISL.z0, '#1F2024', [(ISL.x0 + ISL.x1) / 2, (ISL.top - 0.04) / 2, (ISL.z0 + ISL.z1) / 2]);
  box(ISL.x1 - ISL.x0 + 0.06, 0.04, ISL.z1 - ISL.z0 + 0.06, '#4A4B51', [(ISL.x0 + ISL.x1) / 2, ISL.top - 0.02, (ISL.z0 + ISL.z1) / 2]);
  // THE TEMPTATION: an open pastry box, three glazed donuts, in reach (v3: glaze + sprinkles)
  const T = ISL.top; donutBox(0.6, T, -0.26, { seed: 3 });
  // THE CHECK-IN: the phone face up, its screen AMBER (v3: no '?' glyph on a flat screen; the '?' is chalked on the board)
  const ph = box(0.085, 0.01, 0.165, '#0F0F12', [PHONE.x, T + 0.005, PHONE.z], { rot: [0, 0.42, 0] });
  add(new THREE.PlaneGeometry(0.074, 0.15), wash('#FFFFFF', { emit: true, map: screenTex() }), [PHONE.x, T + 0.0105, PHONE.z], { rot: [-Math.PI / 2, 0, 0.42] });
  contactShadow(PHONE.x, T, PHONE.z, 0.16, 0.24, 0.7);
  // a weekday: the work badge dropped on the counter, a glass of water
  add(new THREE.PlaneGeometry(0.07, 0.105), wash('#FFFFFF', { map: badgeTex() }), [-0.95, T + 0.004, -0.02], { rot: [-Math.PI / 2, 0, -0.3] });
  add(new THREE.TorusGeometry(0.11, 0.005, 8, 48), wash('#3E3F45', { smooth: true }), [-0.83, T + 0.006, -0.1], { rot: [-Math.PI / 2, 0, 0], scale: [1.2, 0.8, 1] });
  cyl(0.034, 0.03, 0.12, '#5F6066', [-0.52, T + 0.06, 0.02], { open: false });
  contactShadow(-0.52, T, 0.02, 0.12, 0.1, 0.7);
  // the hero, behind the island
  KR.hero = sprite(HERO.cw, HERO.ch, HERO.ox, drawHero, 0.93); KR.hero.m.position.set(-0.08, 0, -0.78);
}

// ======================= THE VOID (Mechanism 3D, inside the head; also the punch) =================================================
const VD = { hero: v3(-1.75, 0, 0.25), end: v3(2.55, 0, 0.35) };
const V = stage({ clear: PAL.void, amb: [0.16, 0.16, 0.18], Lp: v3(-0.4, 6.0, 1.2), Lc: [1.15, 1.1, 1.04], Lr: 9.0, spot: true, spotDir: v3(0.04, -1, -0.18),
  Gp: VD.end.clone().add(v3(0.2, 0.25, 0)), Gc: [1.5, 0.14, 0.10], Gr: 1.35 });
const VR = {};
const FLOOR_PX = 2048 / 14;
const fpx = (x, z) => [(x + 7) * FLOOR_PX, (z + 7) * FLOOR_PX];
function floorTexV() { const c = canvas(4096, 4096), q = c.getContext('2d'), r = rnd(17); q.scale(2, 2); q.fillStyle = '#2C2D32'; q.fillRect(0, 0, 2048, 2048);
  for (let i = 0; i < 70; i++) { q.fillStyle = `rgba(200,196,188,${0.008 + r() * 0.014})`; q.beginPath(); q.ellipse(r() * 2048, r() * 2048, 30 + r() * 70, 10 + r() * 25, r() * 3, 0, 7); q.fill(); }   // old erased chalk
  // the centre line (dashed chalk across the floor)
  for (let z = -3.2; z < 3.0; z += 0.42) chalk(q, dens([fpx(0, z), fpx(0.02, z + 0.26)], 6), 7, PAL.chalk, 100 + z * 10);
  // the two end marks
  chalk(q, dens([fpx(-2.2, -0.35), fpx(-2.2, 0.9)], 6), 6, PAL.chalk, 3, { a: 0.6 });
  chalk(q, dens([fpx(2.2, -0.35), fpx(2.2, 0.9)], 6), 6, PAL.chalk, 4, { a: 0.6 });
  // where the other puller should stand: two chalk footprints, empty
  // a shoe print, 1.5x: a forefoot and a heel, toes toward the rope (the puller would face the hero)
  const ell = (x, z, rx, rz, s) => chalk(q, dens(Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 6.283; return fpx(x + Math.cos(a) * rx, z + Math.sin(a) * rz); }), 4), 8, PAL.chalk, s);
  const foot = (x, z, s) => { ell(x - 0.09, z, 0.13, 0.08, s); ell(x + 0.165, z, 0.058, 0.058, s + 50); };
  foot(3.12, 0.22, 7); foot(3.3, 0.72, 8);
  dust(q, 0, 0, 2048, 2048, 26000, 9); return tex(c); }
function skullTex(q, w, h) { chalk(q, dens(Array.from({ length: 60 }, (_, i) => { const a = Math.PI * (1.04 + i / 59 * 0.92); return [w / 2 + Math.cos(a) * w * 0.46, h * 0.98 + Math.sin(a) * h * 0.9]; }), 12), 7, PAL.chalk, 5, { a: 0.5 });
  dust(q, 0, 0, w, h, 9000, 3); }
let ROPE = [];
function buildVoid() { CUR = V;
  add(new THREE.PlaneGeometry(14, 14), wash('#FFFFFF', { map: floorTexV() }), [0, 0, 0], { rot: [-Math.PI / 2, 0, 0] });
  card(16, 7, skullTex, [0, 2.6, -7], { transparent: true, noInk: true, cw: 2048, bill: false });   // the inside of the skull: one faint chalk dome far back
  VR.hero = sprite(HERO.cw, HERO.ch, HERO.ox, drawHero, 0.93); VR.hero.m.position.copy(VD.hero);
  VR.heroSh = contactShadow(VD.hero.x, 0, VD.hero.z + 0.05, 0.9, 0.36, 0.9);
}
function tube(pts, r, color, o = {}) { const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); const m = add(new THREE.TubeGeometry(curve, o.seg || 160, r, 10, false), wash(color, { smooth: true }), [0, 0, 0], { idg: o.idg }); ROPE.push(m); return m; }
function clearRope() { ROPE.forEach(m => { V.scene.remove(m); V.meshes.splice(V.meshes.indexOf(m), 1); }); ROPE = []; }
const HQE = v3(2.45, 0, 0.6);   // the desire end: the rope's slack coil, under the red light
function ropeHQ(hand) { CUR = V; clearRope(); const y = 0.024, C = HQE, r = rnd(31);
  const pts = [hand, v3(hand.x + 0.14, hand.y - 0.22, hand.z + 0.02), v3(hand.x + 0.45, 0.12, hand.z + 0.05), v3(hand.x + 0.8, y, hand.z + 0.1), v3(-0.4, y, 0.05), v3(0.3, y, 0.42), v3(1.0, y, 0.22),
    v3(1.55, y, 0.5), v3(1.95, y, 0.62)];
  // the slack: two loose loops dropped in a heap, the upper pass lying over the lower
  for (let i = 0; i <= 64; i++) { const t = i / 64, a = Math.PI + 0.15 - t * 6.283 * 1.7, rr = (0.36 - 0.13 * t) * (0.92 + r() * 0.16);
    pts.push(v3(C.x + Math.cos(a) * rr * 1.15, y + (t > 0.5 ? 0.04 * Math.min(1, (t - 0.5) * 6) : 0), C.z + Math.sin(a) * rr * 0.9)); }
  const tip = v3(C.x + 0.52, y, C.z - 0.12); pts.push(v3(C.x + 0.3, y, C.z - 0.2), tip);
  tube(pts, 0.022, '#B8B4AC', { idg: 'rope', seg: 420 });
  // the frayed end
  [[0.11, 0.06], [0.14, -0.01], [0.10, -0.07]].forEach(([dx, dz]) => tube([tip.clone().add(v3(-0.02, 0, 0)), v3(tip.x + dx * 0.6, y, tip.z + dz * 0.5), v3(tip.x + dx, y, tip.z + dz)], 0.008, '#B8B4AC', { seg: 12, idg: 'rope' }));
  // the centre flag, lying on the line: nobody has moved it
  ROPE.push(box(0.05, 0.012, 0.14, '#8E8B85', [0.0, 0.03, 0.2], { rot: [0, 0.3, 0] })); }
function ropeCoil() { CUR = V; clearRope(); const y = 0.024, c = v3(VD.hero.x + 0.62, 0, VD.hero.z + 0.18), pts = [];
  for (let i = 0; i <= 120; i++) { const t = i / 120, a = t * 6.283 * 3.2, r = 0.09 + 0.2 * t; pts.push(v3(c.x + Math.cos(a) * r * 1.25, y + 0.022 * (1 - t) * 2, c.z + Math.sin(a) * r * 0.85)); }
  pts.push(v3(c.x + 0.55, y, c.z + 0.12), v3(c.x + 0.75, y, c.z + 0.02));
  tube(pts, 0.02, '#A8A49C', { seg: 400, idg: 'rope' }); }

// v3: camera-facing writing surfaces in the head (hidden unless a frame shows them)
function slateG(w, h, legH, o = {}) {   // a chalk slate: graphite face + a dull frame; legs (an easel) or two wires (hanging). Origin: the floor (legs) or the face centre (wires)
  const G = new THREE.Group(); CUR.scene.add(G); const cy = legH ? legH + h / 2 : 0, fc = o.frame || '#4F4C45', id = o.idg || 'slate' + w;
  G.userData.face = add(new THREE.BoxGeometry(w, h, 0.035), wash('#FFFFFF', { map: slateTex(1024, Math.round(1024 * h / w), w * 10, o.face || '#222426') }), [0, cy, 0], { parent: G, idg: id + 'f' });
  [[0, cy + h / 2 + 0.025, w + 0.1, 0.05], [0, cy - h / 2 - 0.025, w + 0.1, 0.05]].forEach(([x, y, ww, hh]) => add(new THREE.BoxGeometry(ww, hh, 0.06), wash(fc), [x, y, 0.005], { parent: G, idg: id + 'r' }));
  [[-w / 2 - 0.025, cy], [w / 2 + 0.025, cy]].forEach(([x, y]) => add(new THREE.BoxGeometry(0.05, h + 0.1, 0.06), wash(fc), [x, y, 0.005], { parent: G, idg: id + 'r' }));
  if (legH) for (const s of [-1, 1]) { add(new THREE.BoxGeometry(0.05, legH + 0.06, 0.05), wash(fc), [s * (w / 2 - 0.08), legH / 2, 0], { parent: G });
    add(new THREE.BoxGeometry(0.04, legH + h * 0.8, 0.04), wash(fc), [s * (w / 2 - 0.12), (legH + h * 0.8) / 2, -0.32], { parent: G, rot: [-0.3, 0, 0] }); }
  else for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.008, 0.008, 9, 6), wash('#5A5852', { smooth: true }), [s * w * 0.36, h / 2 + 4.5, 0], { parent: G, noInk: true });
  G.userData.w = w; G.userData.h = h; return G; }
const faceQuad = G => { const f = G.userData.face, w = G.userData.w / 2, h = G.userData.h / 2; return objQuad(f, -w, -h, w, h).map(([x, y]) => [x, y]); };
const faceCentre = G => { const p = faceQuad(G); return [(p[0][0] + p[1][0] + p[2][0] + p[3][0]) / 4, (p[0][1] + p[1][1] + p[2][1] + p[3][1]) / 4]; };
const faceRot = (G, extra = 0) => { const p = faceQuad(G); return Math.atan2(p[0][1] - p[1][1], p[1][0] - p[0][0]) * -180 / Math.PI + extra; };   // the slate's own tilt on screen, so the writing sits square on it
function unprojectAt(sx, sy, d) { const v = v3(sx / W * 2 - 1, 1 - sy / H * 2, 0.5).unproject(camera).sub(camera.position).normalize(); return camera.position.clone().addScaledVector(v, d); }
function faceCam(G, pitch = true) { G.updateMatrixWorld(true); const t = camera.position.clone(); if (!pitch) t.y = G.position.y; G.lookAt(t); }
const PW = { x0: -0.62, x1: 4.6, y1: 3.4, z: -0.75 };   // the punch's wall (its front face at z = PW.z + 0.15)
function buildVoidProps() { CUR = V;
  VR.board = slateG(3.5, 1.75, 0, { idg: 'board', face: '#1D1E22' });   // hq: the OLD model, a blackboard hung up in the dark
  VR.slate = slateG(1.2, 0.56, 0.42, { idg: 'slate' });                 // hq: a small easel slate at the empty end
  VR.rslate = slateG(2.2, 1.28, 0.5, { idg: 'rslate' });                // result_hq: the notes at the scene
  VR.wall = box(PW.x1 - PW.x0, PW.y1, 0.3, '#26272C', [(PW.x0 + PW.x1) / 2, PW.y1 / 2, PW.z], { idg: 'pwall' });   // punch: a wall beside him
  showV(''); }
function showV(m) { VR.board.visible = m === 'hq'; VR.slate.visible = m === 'hq'; VR.rslate.visible = m === 'rhq'; VR.wall.visible = m === 'punch'; }

// ======================= RESULT_TWO: "two people, same night" (one split shot) ======================================================
const TWO = stage({ clear: PAL.void, amb: [0.2, 0.2, 0.22], Lp: v3(-1.7, 4.0, 0.7), Lc: [1.02, 0.98, 0.92], Lr: 3.6, spot: true, L2p: v3(1.7, 4.0, 0.7), L2c: [1.02, 0.98, 0.92],
  Gp: v3(-2.45, 0.6, 0.35), Gc: [1.25, 0.12, 0.08], Gr: 1.55, G2p: v3(2.05, 0.05, 0.85), G2c: [0.2, 0.7, 0.52], G2r: 0.95 });
const TR = {}, TWZ = -1.6;   // the back wall's front face
function couch(x, z, w, col = '#2F3036') { box(w, 0.42, 0.85, col, [x, 0.21, z]); box(w, 0.5, 0.2, col, [x, 0.67, z - 0.33]);
  box(0.18, 0.6, 0.85, col, [x - w / 2 + 0.09, 0.3, z]); box(0.18, 0.6, 0.85, col, [x + w / 2 - 0.09, 0.3, z]);
  box(w / 2 - 0.2, 0.1, 0.62, '#37383E', [x - w / 4 + 0.05, 0.47, z + 0.06]); box(w / 2 - 0.2, 0.1, 0.62, '#37383E', [x + w / 4 - 0.05, 0.47, z + 0.06]);
  contactShadow(x, 0, z + 0.05, w + 0.3, 1.1, 0.8); }
function phoneUp(x, y, z, col, ry = 0) {   // a phone standing on a little stand, screen to the camera (no text on it)
  const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; CUR.scene.add(G);
  add(new THREE.BoxGeometry(0.09, 0.17, 0.012), wash('#0F0F12'), [0, 0.095, 0], { parent: G, rot: [-0.18, 0, 0] });
  add(new THREE.PlaneGeometry(0.078, 0.152), wash('#FFFFFF', { emit: true, map: screenTexCol(col) }), [0, 0.096, 0.0072], { parent: G, rot: [-0.18, 0, 0] });
  add(new THREE.BoxGeometry(0.07, 0.02, 0.06), wash('#3A3B41'), [0, 0.01, 0.01], { parent: G }); return G; }
function stool(x, z, h = 0.62) { cyl(0.17, 0.17, 0.04, '#34353B', [x, h - 0.02, z]); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + 0.5; cyl(0.014, 0.014, h - 0.04, '#2A2B30', [x + Math.cos(a) * 0.11, (h - 0.04) / 2, z + Math.sin(a) * 0.11]); }
  contactShadow(x, 0, z, 0.5, 0.4, 0.7); }
function rope(pts, r, color, o = {}) { const curve = new THREE.CatmullRomCurve3(pts, false, o.tension ? 'catmullrom' : 'centripetal'); const m = add(new THREE.TubeGeometry(curve, o.seg || 120, r, 10, false), wash(color, { smooth: true, emit: o.emit }), [0, 0, 0], { idg: o.idg, noInk: o.noInk }); (o.list || []).push(m); return m; }
function buildTwo() { CUR = TWO;
  box(16, 0.02, 10, '#1A1A1D', [0, -0.01, 0]);
  box(14, 5, 0.1, '#2B2C31', [0, 2.5, TWZ - 0.05]);           // the back wall (the findings are chalked on it)
  box(0.34, 5, 0.36, '#212226', [0, 2.5, TWZ + 0.13]);         // a pillar: two flats, one shot
  box(14, 0.1, 0.03, '#1E1F23', [0, 0.05, TWZ + 0.015]);
  // LEFT: three temptations, each tied to him
  couch(-3.05, -1.05, 1.7);
  box(0.5, 0.62, 0.42, '#26272C', [-2.5, 0.31, 0.3]); donutBox(-2.5, 0.62, 0.3, { seed: 5, idg: 'pbox2' }); contactShadow(-2.5, 0, 0.3, 0.7, 0.6, 0.8);
  stool(-1.95, 1.2); phoneUp(-1.95, 0.62, 1.2, PAL.red, 0.25);
  TR.low = sprite(800, 1060, 400, drawP, 0.93); TR.low.m.position.set(-0.8, 0, 0.5); contactShadow(-0.85, 0, 0.55, 1.1, 0.4, 0.9);
  // RIGHT: the same box of donuts, one rope, slack
  TR.hero = sprite(HERO.cw, HERO.ch, HERO.ox, drawHero, 0.93); TR.hero.m.position.set(1.05, 0, 0.5); contactShadow(1.05, 0, 0.55, 0.9, 0.36, 0.9);
  box(0.5, 0.62, 0.42, '#26272C', [2.95, 0.31, 0.15]); donutBox(2.95, 0.62, 0.15, { seed: 6, idg: 'pbox3' }); contactShadow(2.95, 0, 0.15, 0.7, 0.6, 0.8); }
function ropesTwo() { CUR = TWO; (TR.ropes || []).forEach(m => { TWO.scene.remove(m); TWO.meshes.splice(TWO.meshes.indexOf(m), 1); }); TR.ropes = [];
  const L = TR.low, fist = (h) => { const [x, y] = leanPt(h); return L.at(x + 120, y); }, waist = L.at(...(([x, y]) => [x + 120, y])(leanPt([285, 600])));
  const red = '#B8392B', o = { list: TR.ropes, idg: 'redrope' }, taut = (a, b) => rope([a, a.clone().lerp(b, 0.5).add(v3(0, -0.015, 0)), b], 0.016, red, o);
  taut(fist(STRAIN.hL), v3(-2.36, 0.68, 0.32));     // to the donut box
  taut(fist(STRAIN.hR), v3(-1.95, 0.62, 1.16));     // to the phone
  taut(fist(STRAIN.hL), v3(-2.25, 0.56, -0.95));    // to the couch arm
  taut(waist, v3(-2.27, 0.42, -0.7));              // and from the waist, to the couch
  // the hero: one rope from the belt, dropped on the floor in loose loops, out to the same box of donuts: slack, green
  const h = TR.hero, b0 = h.at(300, 600), r = rnd(12), pts = [b0, v3(b0.x + 0.06, 0.55, b0.z + 0.08), v3(b0.x + 0.2, 0.025, b0.z + 0.25)];
  for (let i = 0; i <= 40; i++) { const t = i / 40, a = Math.PI * 0.9 - t * 6.283 * 1.25, rr = 0.24 - 0.06 * t; pts.push(v3(1.95 + Math.cos(a) * rr * 1.3 + t * 0.15, 0.022 + (t > 0.5 ? 0.02 : 0), 0.8 + Math.sin(a) * rr * 0.8 * (0.9 + r() * 0.2))); }
  pts.push(v3(2.55, 0.022, 0.55), v3(2.73, 0.03, 0.38), v3(2.78, 0.45, 0.34), v3(2.8, 0.66, 0.3));
  rope(pts, 0.018, '#45B898', { list: TR.ropes, idg: 'greenrope', seg: 360 }); }

// ======================= RESULT_WALK: "one walk, three beats" (a night corridor, three bays) =========================================
const WK = { xs: [-2.75, 0, 2.75], z: -1.0, piers: [-4.12, -1.375, 1.375, 4.12] };
const WALK = stage({ clear: PAL.void, amb: [0.21, 0.21, 0.23], Lp: v3(-2.75, 6.0, -0.3), Lc: [0.95, 0.91, 0.85], Lr: 2.1, spot: true, L2p: v3(0, 6.0, -0.3), L2c: [0.95, 0.91, 0.85],
  L3p: v3(2.75, 6.0, -0.3), L3c: [0.95, 0.91, 0.85], Gp: v3(0, 1.12, -0.75), Gc: [0.6, 0.06, 0.04], Gr: 0.6, G2p: v3(-2.75, 0.95, -0.7), G2c: [0.45, 0.04, 0.03], G2r: 0.55 });
const WR = {};
function buildWalk() { CUR = WALK; const Z = WK.z;
  box(16, 0.02, 10, '#19191C', [0, -0.01, 0]);
  box(14, 5, 0.1, '#2A2B30', [0, 2.5, Z - 0.05]);
  WK.piers.forEach(x => box(0.3, 5, 0.16, '#222327', [x, 2.5, Z + 0.08]));
  box(14, 0.1, 0.03, '#1E1F23', [0, 0.05, Z + 0.015]);
  WK.xs.forEach(x => { box(0.26, 0.05, 0.14, '#3A3B41', [x, 3.02, Z + 0.07]); add(new THREE.PlaneGeometry(0.22, 0.1), wash('#F2EEE4', { emit: true }), [x, 2.994, Z + 0.07], { rot: [Math.PI / 2, 0, 0], noInk: true }); });   // a downlight per bay
  // beat 1: a console table, the box of donuts
  box(0.95, 0.8, 0.36, '#26272C', [WK.xs[0], 0.4, Z + 0.2]); donutBox(WK.xs[0], 0.8, Z + 0.22, { seed: 7, idg: 'pbox4', tilt: 0.62 }); contactShadow(WK.xs[0], 0, Z + 0.25, 1.1, 0.5, 0.8);
  // beat 2: a wall shelf, the phone lit up (dim red)
  box(0.7, 0.04, 0.22, '#3A3B41', [WK.xs[1], 1.0, Z + 0.11]); phoneUp(WK.xs[1], 1.02, Z + 0.12, '#A8392B').scale.setScalar(1.4);
  // beat 3: the couch
  couch(WK.xs[2], Z + 0.48, 1.9);
  // the pull, faint: a thin dim-red thread from each, run out toward his path and dropped limp on the floor short of it
  const th = (pts) => rope(pts, 0.007, '#7E2E25', { idg: 'thread', seg: 90 });
  th([v3(WK.xs[0] + 0.2, 0.84, Z + 0.3), v3(WK.xs[0] + 0.4, 0.5, Z + 0.5), v3(WK.xs[0] + 0.55, 0.012, Z + 0.85), v3(WK.xs[0] + 0.85, 0.012, Z + 1.05), v3(WK.xs[0] + 1.0, 0.012, Z + 1.0)]);
  th([v3(WK.xs[1] + 0.02, 1.02, Z + 0.18), v3(WK.xs[1] + 0.1, 0.6, Z + 0.3), v3(WK.xs[1] + 0.2, 0.012, Z + 0.7), v3(WK.xs[1] + 0.45, 0.012, Z + 1.0), v3(WK.xs[1] + 0.62, 0.012, Z + 0.95)]);
  th([v3(WK.xs[2] - 0.8, 0.45, Z + 0.7), v3(WK.xs[2] - 0.95, 0.2, Z + 0.85), v3(WK.xs[2] - 1.05, 0.012, Z + 1.0), v3(WK.xs[2] - 1.12, 0.012, Z + 1.2)]);
  WR.hero = sprite(HERO.cw, HERO.ch, HERO.ox, drawHero, 0.93); WR.hero.m.position.set(1.05, 0, 0.6); contactShadow(1.08, 0, 0.65, 0.95, 0.36, 0.9); }

// ======================= 2D: overlay helpers, grain, vignette ======================================================================
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = canvas(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 34; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }
function finish(q, vig = 0.5) { const g = q.createRadialGradient(W / 2, H / 2, 420, W / 2, H / 2, 1200); g.addColorStop(0, 'rgba(6,6,8,0)'); g.addColorStop(1, `rgba(6,6,8,${vig})`);
  q.fillStyle = g; q.fillRect(0, 0, W, H); q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.10; q.drawImage(grain(), 0, 0); q.restore(); }
function scrim(q, x, y, rx, ry, a) { q.save(); q.translate(x, y); q.scale(rx / ry, 1); const g = q.createRadialGradient(0, 0, 0, 0, 0, ry); g.addColorStop(0, `rgba(8,8,10,${a})`); g.addColorStop(0.6, `rgba(8,8,10,${a * 0.75})`); g.addColorStop(1, 'rgba(8,8,10,0)');
  q.fillStyle = g; q.beginPath(); q.arc(0, 0, ry, 0, 7); q.fill(); q.restore(); }
function leader(q, x, y0, y1, col) { q.save(); q.strokeStyle = col; q.lineWidth = 2.5; q.beginPath(); q.moveTo(x, y0); q.lineTo(x, y1); q.stroke();
  q.fillStyle = col; q.beginPath(); q.arc(x, y1, 7, 0, 7); q.fill(); q.strokeStyle = PAL.void; q.lineWidth = 2; q.stroke(); q.restore(); }

// the OLD model, remembered: two chalk pullers straining on a taut rope (red chalk, faded), drawn into a chalk panel (local coords; cx, gy = its centre bottom)
function ghostFight(q, cx, gy, ink) {
  const C = 'rgba(201,59,44,0.66)', lw = 6;
  const fig = (sx, seed) => { const X = x => cx + sx * x;
    const hip = [X(232), gy - 92], sh = [X(286), gy - 170], hd = [X(298), gy - 200];
    chalk(q, dens([[X(128), gy], [X(170), gy - 52], hip], 5), lw, C, seed, { a: 0.9, passes: 3 });
    chalk(q, dens([[X(186), gy], [X(206), gy - 44], hip], 5), lw, C, seed + 1, { a: 0.9, passes: 3 });
    chalk(q, dens([hip, sh], 5), lw + 1, C, seed + 2, { a: 0.9, passes: 3 });
    chalk(q, dens([sh, [X(215), gy - 146], [X(150), gy - 136]], 5), lw, C, seed + 3, { a: 0.9, passes: 3 });
    chalk(q, dens(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * 6.283; return [hd[0] + Math.cos(a) * 24, hd[1] + Math.sin(a) * 24]; }), 4), lw, C, seed + 4, { a: 0.9, passes: 3 });
    [[0, 0], [16, 26], [32, 52]].forEach(([dx, dy], i) => chalk(q, dens([[X(328 + dx * 0.3), gy - 160 + dy], [X(352 + dx * 0.3), gy - 166 + dy]], 4), 3.5, C, seed + 10 + i, { a: 0.7, passes: 2 })); };
  fig(-1, 300); fig(1, 400);
  chalk(q, dens([[cx - 165, gy - 137], [cx, gy - 140], [cx + 165, gy - 137]], 6), 5, C, 501, { a: 0.9, passes: 3 });
  chalk(q, dens([[cx, gy - 140], [cx, gy - 108]], 4), 5, C, 502, { a: 0.9, passes: 2 });
  chalk(q, dens([[cx - 340, gy + 4], [cx + 340, gy + 2]], 8), 3, C, 503, { a: 0.5, passes: 2 });
  ink.push({ x0: cx - 360, x1: cx + 360, y0: gy - 236, y1: gy + 8, t: 'the old tug of war', sz: 24 });
  ink.push({ ...cmark(q, 'cross', cx, gy - 118, 230, PAL.red, 7, 14), t: 'the big cross', sz: 24 }); }   // the cross over the whole idea: WRONG
function punchF(q, caveat) {   // v3: the line chalked on a wall beside him; 'never in it.' GREEN (the answer), 'winning the fight.' struck in dim red
  resetU(V); showV('punch'); HANDF = caveat ? 'CaveatV, cursive' : 'KalamH, cursive';
  VR.hero.m.visible = true; VR.hero.m.position.copy(VD.hero); VR.heroSh.position.set(VD.hero.x, 0.004, VD.hero.z + 0.05);
  VR.hero.redraw({ pose: 'calm', yaw: 0.0, look: [0.2, 0.5], lid: 0.68, brow: 0.0, mouth: 0.1, mw: 26, shade: -1 });
  V.U.uGc.value.set(0, 0, 0); V.U.uLp.value.set(VD.hero.x + 0.3, 5.0, VD.hero.z + 0.2); V.U.uLr.value = 2.1;
  V.U.uL2p.value.set(0.7, 4.0, -0.3); V.U.uL2c.value.set(0.36, 0.35, 0.33);   // a low wash on the wall, so the writing has a surface
  setCam(v3(-0.9, 1.15, 5.0), v3(-0.95, 0.95, 0), 30); billboard(V);
  ropeCoil();
  render3D(V, { d: 5.0, range: 4, maxR: 3, haze: 0.6 }); q.drawImage(glc, 0, 0, W, H);
  const surf = quadAt(PW.x0 + 0.02, 0.2, PW.x1, PW.y1 - 0.05, PW.z + 0.15), k = caveat ? 1.2 : 1;
  scrawl(q, 'punch', [
    { s: 'they weren’t *winning the fight.*', size: 50 * k, wt: caveat ? 500 : 400, col: PAL.chalkMute, keyCol: PAL.chalkMute, key: 'cstrike', markCol: 'rgba(201,59,44,0.9)', gap: 50 },
    { s: 'they were somehow\n*never in it.*', size: 80 * k, wt: caveat ? 500 : 400, kw: 700, col: PAL.chalkW, keyCol: PAL.greenHot, key: 'under', markCol: PAL.greenHot, ulw: 0.1, lh: 1.14 }],
    { at: 'tl', x: 1135, y: 330, surface: surf, avoid: [bodyBox(VR.hero)] });
  HANDF = 'KalamH, cursive';
  finish(q, 0.6); }

// ======================= THE FRAMES ================================================================================================
const GREEN_ROW = (s, i, size, extra = {}) => ({ s, size, keyCol: PAL.green, key: 'under', markCol: PAL.green, mark: { kind: 'check', col: PAL.green }, gap: size * 0.42, ...extra });
const FR = {
  async kitchen(q) { resetU(K);
    KR.hero.redraw({ pose: 'kitchen', yaw: 0.35, look: [1, 0.7], lid: 0.55, brow: 0.6, mouth: 0.4, mw: 30, mx: 8, shade: -1 });
    setCam(v3(0.42, 1.6, 2.55), v3(0.32, 1.27, -0.6), 28); billboard(K);
    render3D(K, { d: 3.3, range: 2.6, maxR: 5, haze: 0.35 }); q.drawImage(glc, 0, 0, W, H);
    // the check-in, chalked on the kitchen board: 'craving?' red (the donuts) + a red underline; a big amber '?' (the open question) beside both lines
    const surf = quadAt(KB.x0, KB.y0, KB.x1, KB.y1, KB.z + 0.02), [cx, cy] = [(surf[0][0] + surf[1][0]) / 2, (surf[0][1] + surf[3][1]) / 2];
    scrawl(q, 'kitchen board', [
      { s: 'what are you *craving?*', size: 54, keyCol: PAL.red, key: 'under', markCol: PAL.red, gap: 30 },
      { s: 'what are you resisting?', size: 54 }],
      { at: 'c', x: cx, y: cy - 6, surface: surf, avoid: [bodyBox(KR.hero, [150, 10, 420, 700])],
        extra: (c, ink, rows) => { const x = Math.max(rows[0].x1, rows[1].x1) + 62, y = (rows[0].y + rows[1].y) / 2 - 22;
          ink.push({ ...cmark(c, 'q', x, y, 132, PAL.amber, 61, 10), t: 'amber ?', sz: 54 }); } });
    finish(q, 0.55); },
  async hq(q) { resetU(V); showV('hq');
    VR.hero.m.visible = true; VR.hero.m.position.copy(VD.hero); VR.heroSh.position.set(VD.hero.x, 0.004, VD.hero.z + 0.05);
    VR.hero.redraw({ pose: 'hold', yaw: 0.45, look: [1, 0.2], lid: 0.62, brow: 0.2, mouth: 0, mw: 26, mx: 10, shade: -1 });
    V.U.uGc.value.set(0.62, 2.1, 1.5);   // the empty end glows GREEN (the insight); v2's light, kept
    setCam(v3(2.5, 1.8, 4.25), v3(1.2, 0.5, 0.3), 42);
    VR.board.position.copy(unprojectAt(1395, 185, 9.6)); VR.board.quaternion.copy(camera.quaternion);
    VR.slate.position.set(3.05, 0, -0.75); VR.slate.quaternion.copy(camera.quaternion);
    billboard(V); ropeHQ(VR.hero.at(386, 600));
    render3D(V, { d: 5.0, range: 5, maxR: 3, haze: 0.5 }); q.drawImage(glc, 0, 0, W, H);
    // the OLD model on the hung board: the strained pull, a big red cross, 'willpower vs desire' in dim red chalk
    const bq = faceQuad(VR.board), [bx, by] = faceCentre(VR.board);
    const gk = 0.56, gp = chalkPanel(q, 'hq old model', 760 * gk, 300 * gk, (c, ink) => { c.scale(gk, gk); const n = []; ghostFight(c, 380, 270, n); n.forEach(b => ink.push({ ...b, x0: b.x0 * gk, x1: b.x1 * gk, y0: b.y0 * gk, y1: b.y1 * gk })); }, { at: 'c', x: bx, y: by - 26, rot: 0.3, surface: bq, margin: 0.2 });
    scrawl(q, 'hq willpower vs desire', { s: 'willpower vs desire', size: 40, col: 'rgba(214,96,80,0.92)' }, { at: 'tc', x: bx, y: gp.y1 + 10, rot: -0.5, surface: bq });
    // the empty end: 'never in it' + a green check, chalked on the little slate
    const sq = faceQuad(VR.slate), [sx, sy] = faceCentre(VR.slate);
    scrawl(q, 'hq never in it', { s: 'never in it', size: 44, col: PAL.green, mark: { kind: 'check', col: PAL.green, side: 'l', s: 42 } }, { at: 'c', x: sx, y: sy, rot: 0.5, surface: sq });
    finish(q, 0.5); },
  async punch(q) { return punchF(q, false); },
  async punch_caveat(q) { return punchF(q, true); },
  async result_two(q) { resetU(TWO);   // "two people, same night": left strains on four taut red ropes; right, the hero, one slack green rope; the findings on the wall
    TR.low.redraw({ pose: 'strain', dx: 120, hair: 'mess', curl: false, yaw: 0.5, look: [1, -0.2], lid: 0.3, brow: 1.1, mouth: -0.5, mw: 30, mx: 12, teeth: true, shade: -1 });
    TR.hero.redraw({ pose: 'calm', yaw: -0.15, look: [-0.3, 0.6], lid: 0.66, brow: 0, mouth: 0.05, mw: 24, shade: 1 });
    setCam(v3(0, 1.5, 6.6), v3(0, 1.28, 0), 36); billboard(TWO); ropesTwo();
    render3D(TWO, { d: 6.1, range: 4, maxR: 2.5, haze: 0.35 }); q.drawImage(glc, 0, 0, W, H);
    const av = [bodyBox(TR.low, [120, 10, 800, 1050], 'the other person'), bodyBox(TR.hero)];
    const right = scrawl(q, 'two findings', [GREEN_ROW('*weaker* desires', 0, 62), GREEN_ROW('*less* inner conflict', 1, 62), GREEN_ROW('*less* resistance', 2, 62, { gap: 0 })],
      { at: 'tl', x: 1075, y: 140, surface: quadAt(0.19, 1.2, 6, 4.6, TWZ), avoid: av });
    const ys = right.rows.map(r => r.y - 18);   // the other side: the same rows, kept as red tallies (the fight, counted)
    chalkPanel(q, 'two tallies', 640, ys[2] - ys[0] + 120, (c, ink) => { [4, 3, 4].forEach((n, i) => ink.push({ ...tally(c, 40, 60 + ys[i] - ys[0], 60, n, PAL.red, 40 + i * 9, i === 1 ? 3 : 5), t: 'tally ' + i, sz: 40 })); },
      { at: 'tr', x: 860, y: ys[0] - 30, surface: quadAt(-6, 1.2, -0.19, 4.6, TWZ), avoid: av });
    finish(q, 0.5); },
  async result_walk(q) { resetU(WALK);   // "one walk, three beats": he walks the corridor past all three; above each, the finding, chalked on the wall
    WR.hero.redraw({ pose: 'walk', yaw: 0.55, look: [1, 0.1], lid: 0.6, brow: 0, mouth: 0.05, mw: 24, mx: 10, shade: -1 });
    setCam(v3(0, 1.55, 7.2), v3(0, 1.35, 0), 34); billboard(WALK);
    render3D(WALK, { d: 6.6, range: 4, maxR: 2.5, haze: 0.35 }); q.drawImage(glc, 0, 0, W, H);
    const av = [bodyBox(WR.hero)], Z = WK.z;
    [['*weaker* desires', 0], ['*less* inner conflict', 1], ['*less* resistance', 2]].forEach(([s, i]) => {
      const x0 = WK.piers[i] + 0.17, x1 = WK.piers[i + 1] - 0.17, surf = quadAt(x0, 1.55, x1, 2.88, Z), cx = (surf[0][0] + surf[1][0]) / 2, ty = toScreen(v3(0, 2.55, Z))[1];
      scrawl(q, 'walk beat ' + i, GREEN_ROW(s, i, 48, { gap: 0 }), { at: 'tc', x: cx, y: ty, surface: surf, avoid: av }); });
    finish(q, 0.5); },
  async result_hq(q) { resetU(V); showV('rhq');   // "notes at the scene": the slack rope in the head, the three comparisons chalked on an easel slate beside it
    VR.hero.m.visible = true; VR.hero.m.position.copy(VD.hero); VR.heroSh.position.set(VD.hero.x, 0.004, VD.hero.z + 0.05);
    VR.hero.redraw({ pose: 'hold', yaw: 0.45, look: [1, 0.2], lid: 0.62, brow: 0.2, mouth: 0, mw: 26, mx: 10, shade: -1 });
    V.U.uGc.value.set(0.62, 2.1, 1.5); V.U.uL2p.value.set(2.9, 4.0, -1.0); V.U.uL2c.value.set(0.4, 0.39, 0.37);
    setCam(v3(2.5, 1.8, 4.25), v3(1.2, 0.5, 0.3), 42);
    VR.rslate.position.set(2.55, 0, -1.45); VR.rslate.quaternion.copy(camera.quaternion);
    billboard(V); ropeHQ(VR.hero.at(386, 600));
    render3D(V, { d: 5.0, range: 5, maxR: 3, haze: 0.5 }); q.drawImage(glc, 0, 0, W, H);
    const sq = faceQuad(VR.rslate), [sx, sy] = faceCentre(VR.rslate), ind = 120;
    scrawl(q, 'rhq notes', [{ s: 'highest in self-control', size: 30, col: PAL.chalkMute, gap: 20 },
      GREEN_ROW('*weaker* desires', 0, 40, { indent: ind }), GREEN_ROW('*less* inner conflict', 1, 40, { indent: ind }), GREEN_ROW('*less* resistance', 2, 40, { indent: ind, gap: 0 })],
      { at: 'c', x: sx, y: sy, rot: -0.4, surface: sq, extra: (c, ink, rows) => rows.slice(1).forEach((r, i) => ink.push({ ...tally(c, r.x0 - ind + 10, r.y - 15, 40, 2, PAL.red, 70 + i * 7, [4, 3, 4][i]), t: 'tally ' + i, sz: 34 })) });
    finish(q, 0.5); },
};

buildKitchen(); buildVoid(); buildVoidProps(); buildTwo(); buildWalk();
window.FRAMES = ['kitchen', 'hq', 'result_two', 'result_walk', 'result_hq', 'punch', 'punch_caveat'];
window.renderFrame = async name => {
  await document.fonts.load('400 60px KalamH'); await document.fonts.load('700 60px KalamH'); await document.fonts.load('300 60px KalamH');
  await document.fonts.load('400 60px CaveatV'); await document.fonts.load('500 60px CaveatV'); await document.fonts.load('700 60px CaveatV'); await document.fonts.ready;
  const c = document.getElementById('c'), q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, W, H);
  CHK.n = 0; CHK.fail = 0;
  await FR[name](q);
  console.log(`${name}: ${CHK.n} hand pieces checked, ${CHK.fail} failed`); };
