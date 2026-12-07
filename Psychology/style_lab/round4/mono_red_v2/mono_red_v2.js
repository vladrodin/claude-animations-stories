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
const SERIF = 'EBG, Georgia, serif', SANS = 'InterV, Arial, sans-serif';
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
  greenHot: '#2CD49C',  // full saturation: the punch key words only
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
uniform vec3 uAmb, uLp, uLc, uSpotDir, uGp, uGc; uniform float uLr, uSpot, uGr;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
${noiseGLSL}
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
  vec3 lit = uAmb * (0.8 + 0.2 * tone) + uLc * fall * tone + uGc * g * (0.45 + 0.55 * max(dot(n, normalize(uGp - vW)), 0.0));
  float w = 0.93 + 0.14 * vnoise(vW * 7.0);
  gl_FragColor = vec4(min(base * w * lit, vec3(1.0)), 1.0);
}`;
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function stage(o) { const U = { uAmb: { value: v3(...o.amb) }, uLp: { value: o.Lp }, uLc: { value: v3(...o.Lc) }, uLr: { value: o.Lr }, uSpot: { value: o.spot ? 1 : 0 },
    uSpotDir: { value: o.spotDir || v3(0, -1, 0) }, uGp: { value: o.Gp }, uGc: { value: v3(...o.Gc) }, uGr: { value: o.Gr } };
  return { scene: new THREE.Scene(), meshes: [], shadows: [], bill: [], clear: o.clear, U, haze: o.haze || o.clear }; }
let CUR = null;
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
  // legs + shoes (hidden behind the counter in the kitchen)
  if (pose !== 'kitchen') {
    limb(q, [[236, 600], [230, 820], [226, 1006]], 50, PAL.legs, 11); limb(q, [[324, 600], [332, 820], [338, 1006]], 50, PAL.legs, 12);
    inkPoly(q, wobPts(rrPts(186, 996, 82, 38, 18), 1, 13), '#BDB9B1', 5, PAL.chalk); inkPoly(q, wobPts(rrPts(304, 996, 82, 38, 18), 1, 14), '#BDB9B1', 5, PAL.chalk); }
  // arms behind the torso (hands in pockets: elbows out)
  const armL = pose === 'kitchen' ? [[196, 312], [168, 470], [176, 600]] : [[196, 312], [178, 460], [182, 590]];
  const armR = pose === 'kitchen' ? [[364, 312], [418, 420], [452, 476]] : [[364, 312], [384, 460], [386, 582]];
  if (pose !== 'calm') { limb(q, armL, 46, PAL.top, 21); limb(q, armR, 46, PAL.top, 22); }
  // torso
  const T = [[200, 282], [360, 282], [384, 320], [372, 470], [366, 612], [194, 612], [188, 470], [176, 320]];
  inkPoly(q, wobPts(densify(T, 10), 1.3, 31), PAL.top, LW, LINE);
  if (pose === 'calm') {   // hands in the jacket's side pockets: shoulders soft, elbows bent out and a little back, forearms run in to the pocket slits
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
  // THE CROWN CURL (identity): rises from the crown and turns over once
  const ctop = hy - hr + 4, cxc = hx + 8 + yaw * 10;
  const cp = [[cxc, ctop + 10], [cxc - 2, ctop - 8], [cxc - 3, ctop - 22]];   // a smooth stem, then one spiral turn over the top
  for (let i = 0; i <= 44; i++) { const t = i / 44, a = Math.PI + t * 1.72 * Math.PI, rr = 21 - 13 * t; cp.push([cxc + 18 + Math.cos(a) * rr, ctop - 26 + Math.sin(a) * rr * 1.05]); }
  q.save(); q.lineCap = 'round'; q.lineJoin = 'round'; q.strokeStyle = PAL.stone; q.lineWidth = 15; polyPath(q, cp, false); q.stroke(); q.strokeStyle = PAL.off; q.lineWidth = 7; polyPath(q, cp, false); q.stroke(); q.restore();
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
  q.restore();
}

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
  q.fillStyle = '#3B2A0E'; q.font = '700 150px InterV, Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.translate(74, 150); q.rotate(Math.PI / 2); q.fillText('?', 0, 6); return tex(c); }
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
  add(new THREE.PlaneGeometry(1.5, 1.05), wash('#FFFFFF', { emit: true, map: nightTex() }), [1.15, 1.7, -1.89]);
  box(1.6, 0.06, 0.08, '#303137', [1.15, 2.25, -1.87]); box(1.6, 0.06, 0.12, '#303137', [1.15, 1.15, -1.85]); box(0.06, 1.1, 0.08, '#303137', [0.38, 1.7, -1.87]); box(0.06, 1.1, 0.08, '#303137', [1.92, 1.7, -1.87]); box(0.04, 1.05, 0.05, '#303137', [1.15, 1.7, -1.87]);
  // wall clock at 9:41 (no numerals)
  add(new THREE.CircleGeometry(0.17, 48), wash('#FFFFFF', { map: clockTex() }), [2.45, 2.15, -1.89]);
  // the pendant lamp over the island
  cyl(0.006, 0.006, 1.6, '#111114', [LAMP.x, LAMP.y + 0.95, LAMP.z]);
  cyl(0.06, 0.26, 0.22, '#1B1B1E', [LAMP.x, LAMP.y + 0.04, LAMP.z], { open: true, side: THREE.DoubleSide });
  add(new THREE.CircleGeometry(0.25, 40), wash('#F2EEE4', { emit: true }), [LAMP.x, LAMP.y - 0.065, LAMP.z], { rot: [Math.PI / 2, 0, 0] });
  // the island (front of shot): body + top slab
  box(ISL.x1 - ISL.x0, ISL.top - 0.04, ISL.z1 - ISL.z0, '#1F2024', [(ISL.x0 + ISL.x1) / 2, (ISL.top - 0.04) / 2, (ISL.z0 + ISL.z1) / 2]);
  box(ISL.x1 - ISL.x0 + 0.06, 0.04, ISL.z1 - ISL.z0 + 0.06, '#4A4B51', [(ISL.x0 + ISL.x1) / 2, ISL.top - 0.02, (ISL.z0 + ISL.z1) / 2]);
  // THE TEMPTATION: an open pastry box, three glazed rings, in reach
  const bx = 0.6, bz = -0.26, T = ISL.top;
  box(0.44, 0.07, 0.32, '#8F8B83', [bx, T + 0.035, bz], { idg: 'pbox' });
  add(new THREE.PlaneGeometry(0.44, 0.32), wash('#7E7A73', { side: THREE.DoubleSide }), [bx, T + 0.07 + 0.15, bz - 0.2], { rot: [-0.35, 0, 0] });
  const dTh = -Math.PI / 2 + 0.5, dN = v3(0, -Math.sin(dTh), Math.cos(dTh));   // the rings' tilt and their up-normal
  [[-0.12, 0.0], [0.02, 0.04], [0.14, -0.02]].forEach(([dx, dz], i) => { const c = v3(bx + dx, T + 0.085 + i * 0.004, bz + dz), at = k => c.clone().addScaledVector(dN, k).toArray();
    add(new THREE.TorusGeometry(0.052, 0.026, 16, 32), wash('#7C7870', { smooth: true }), c.toArray(), { rot: [dTh, 0, 0] });   // the dough, a darker underside
    add(new THREE.CircleGeometry(0.03, 24), wash('#141417'), at(0.004), { rot: [dTh, 0, 0] });   // the hole
    add(new THREE.TorusGeometry(0.051, 0.019, 16, 32), wash('#9E3127', { smooth: true }), at(0.014), { rot: [dTh, 0, 0] });   // v2: the glaze is RED (the temptation = the trap)
    add(new THREE.TorusGeometry(0.052, 0.0045, 6, 20, 1.5), wash('#F4F0E7', { emit: true }), at(0.0345), { rot: [dTh, 0, 1.75], noInk: true }); });   // a glaze highlight
  contactShadow(bx, T, bz + 0.02, 0.62, 0.46, 0.8);
  // THE CHECK-IN: the phone face up, its screen AMBER with a '?' (v2)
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

function qBadge(q, x, y, r) {   // an amber ring with a '?': the open question (a word-mark, so a glyph is fine here)
  q.save(); q.fillStyle = PAL.void; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.strokeStyle = PAL.amber; q.lineWidth = 3.5; q.stroke();
  q.fillStyle = PAL.amber; q.font = `700 ${Math.round(r * 1.25)}px ${SANS}`; q.textAlign = 'center'; q.textBaseline = 'alphabetic';
  const m = q.measureText('?'); q.fillText('?', x, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); q.restore(); }
// the OLD model, remembered: two chalk pullers straining on a taut rope (red chalk, faded), WILLPOWER vs DESIRE, crossed out in red
function ghostFight(q, cx, gy) {
  const C = 'rgba(201,59,44,0.62)', lw = 6;
  const fig = (sx, seed) => { const X = x => cx + sx * x;   // sx = -1: the left puller (faces right, leans left); +1 mirrored
    const hip = [X(232), gy - 92], sh = [X(286), gy - 170], hd = [X(298), gy - 200];   // both feet out in front of the hip: the whole body leans back on the rope
    chalk(q, dens([[X(128), gy], [X(170), gy - 52], hip], 5), lw, C, seed, { a: 0.9, passes: 3 });   // the braced front leg, knee bent
    chalk(q, dens([[X(186), gy], [X(206), gy - 44], hip], 5), lw, C, seed + 1, { a: 0.9, passes: 3 });   // the back leg
    chalk(q, dens([hip, sh], 5), lw + 1, C, seed + 2, { a: 0.9, passes: 3 });   // the spine, leaning back
    chalk(q, dens([sh, [X(215), gy - 146], [X(150), gy - 136]], 5), lw, C, seed + 3, { a: 0.9, passes: 3 });   // the arms, out to the rope
    chalk(q, dens(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * 6.283; return [hd[0] + Math.cos(a) * 24, hd[1] + Math.sin(a) * 24]; }), 4), lw, C, seed + 4, { a: 0.9, passes: 3 });
    [[0, 0], [16, 26], [32, 52]].forEach(([dx, dy], i) => chalk(q, dens([[X(328 + dx * 0.3), gy - 160 + dy], [X(352 + dx * 0.3), gy - 166 + dy]], 4), 3.5, C, seed + 10 + i, { a: 0.7, passes: 2 })); };   // strain ticks behind the back
  fig(-1, 300); fig(1, 400);
  chalk(q, dens([[cx - 165, gy - 137], [cx, gy - 140], [cx + 165, gy - 137]], 6), 5, C, 501, { a: 0.9, passes: 3 });   // the taut rope
  chalk(q, dens([[cx, gy - 140], [cx, gy - 108]], 4), 5, C, 502, { a: 0.9, passes: 2 });   // the centre flag, pulled tight
  chalk(q, dens([[cx - 340, gy + 4], [cx + 340, gy + 2]], 8), 3, C, 503, { a: 0.5, passes: 2 });   // the ground line
  const t = label(q, 'hq old model', { s: 'WILLPOWER  vs  DESIRE', size: 24, wt: 600, ls: 0.24, col: 'rgba(214,90,74,0.85)', align: 'left' }, { at: 'tc', x: cx, y: gy + 30 });
  mark(q, 'cross', cx, gy - 120, 230, PAL.red, 13, 7); }   // the cross over the whole idea: WRONG
function punchF(q, red) {   // v2: 'never in it.' GREEN (the answer); the fight struck through in dim red. punch_red: the v1 feel, red key words
  VR.hero.m.position.copy(VD.hero); VR.heroSh.position.set(VD.hero.x, 0.004, VD.hero.z + 0.05);
  VR.hero.redraw({ pose: 'calm', yaw: 0.0, look: [0.2, 0.5], lid: 0.68, brow: 0.0, mouth: 0.1, mw: 26, shade: -1 });
  V.U.uGc.value.set(0, 0, 0); V.U.uLp.value.set(VD.hero.x + 0.3, 5.0, VD.hero.z + 0.2); V.U.uLr.value = 1.9;
  setCam(v3(-0.9, 1.15, 5.0), v3(-0.95, 0.95, 0), 30); billboard(V);
  ropeCoil();
  render3D(V, { d: 5.0, range: 4, maxR: 3, haze: 0.6 }); q.drawImage(glc, 0, 0, W, H);
  label(q, 'punch', [
    { s: 'They weren’t *winning the fight.*', size: 54, fam: SERIF, wt: 400, kw: 400, col: PAL.onDarkMuted, keyCol: PAL.onDarkMuted, key: 'strike', markCol: 'rgba(201,59,44,0.8)', align: 'left', gap: 40 },
    { s: 'They were somehow\n*never in it.*', size: 98, fam: SERIF, wt: 500, kw: 500, col: PAL.off, keyCol: red ? PAL.redHot : PAL.greenHot, key: 'rule', markCol: red ? PAL.redHot : PAL.greenHot, align: 'left', lh: 1.06 }], { at: 'tl', x: 930, y: 350 });
  finish(q, 0.6); }

// ======================= THE FRAMES ================================================================================================
const RESULT = [['*Weaker* desires', 0.56], ['*Less* inner conflict', 0.42], ['*Less* resistance', 0.50]];   // HIGH as a share of LOW: ILLUSTRATIVE direction only
const SOURCE = 'Hofmann et al., 2012.  Bars show the direction of the effect, not measured values.';
const FR = {
  async kitchen(q) {
    KR.hero.redraw({ pose: 'kitchen', yaw: 0.35, look: [1, 0.7], lid: 0.55, brow: 0.6, mouth: 0.4, mw: 30, mx: 8, shade: -1 });
    setCam(v3(0.42, 1.6, 2.55), v3(0.32, 1.27, -0.6), 28); billboard(K);
    render3D(K, { d: 3.3, range: 2.6, maxR: 5, haze: 0.35 }); q.drawImage(glc, 0, 0, W, H);
    const [px, py] = toScreen(PHONE);
    scrim(q, 1460, 260, 520, 260, 0.55);
    const r = label(q, 'kitchen check-in', [
      { s: 'CHECK-IN  ·  9:41 PM', size: 26, wt: 600, ls: 0.22, col: PAL.amber, align: 'left', gap: 30 },
      { s: 'What are you *craving?*', size: 66, fam: SERIF, wt: 400, kw: 600, col: PAL.off, keyCol: PAL.red, align: 'left', gap: 12 },   // red word = the red donuts
      { s: 'What are you *resisting?*', size: 66, fam: SERIF, wt: 400, kw: 600, col: PAL.off, align: 'left' }], { at: 'tl', x: 1160, y: 140 });
    const by = r.ty1 + 74; qBadge(q, px, by, 26);   // the open question: an amber '?' badge hangs over the phone
    leader(q, px, by + 30, py - 26, PAL.amber);
    finish(q, 0.55); },
  async hq(q) {
    VR.hero.m.visible = true; VR.hero.m.position.copy(VD.hero); VR.heroSh.position.set(VD.hero.x, 0.004, VD.hero.z + 0.05);
    VR.hero.redraw({ pose: 'hold', yaw: 0.45, look: [1, 0.2], lid: 0.62, brow: 0.2, mouth: 0, mw: 26, mx: 10, shade: -1 });
    V.U.uGc.value.set(0.62, 2.1, 1.5);   // v2: the empty end glows GREEN (the insight) V.U.uGp.value.copy(HQE).add(v3(0.3, 0.3, 0.05)); V.U.uGr.value = 1.75; V.U.uLp.value.set(-1.2, 6.0, 0.4); V.U.uLr.value = 3.2;
    setCam(v3(2.5, 1.8, 4.25), v3(1.2, 0.5, 0.3), 42); billboard(V);   // low and to the right: the desire end is the foreground, ~17 deg down
    ropeHQ(VR.hero.at(386, 600));
    render3D(V, { d: 5.0, range: 5, maxR: 3, haze: 0.5 }); q.drawImage(glc, 0, 0, W, H);
    const [hx, hy] = toScreen(VD.hero), [ex, ey] = toScreen(HQE.clone().add(v3(0.1, 0, 0.5)));
    label(q, 'hq willpower', { s: 'WILLPOWER', size: 28, wt: 600, ls: 0.24, col: PAL.onDarkMuted }, { at: 'tc', x: hx, y: hy + 46 });
    const d = label(q, 'hq desire', [{ s: 'DESIRE', size: 26, wt: 600, ls: 0.24, col: PAL.onDarkMuted, align: 'left', gap: 14 },
      { s: 'never in it', size: 44, fam: SERIF, wt: 500, col: PAL.green, align: 'left' }], { at: 'tl', x: ex - 40, y: ey + 4 });
    mark(q, 'check', d.tx0 - 46, (d.lines[1][0] - 15), 46, PAL.green, 8, 3);   // the insight: the empty end, a drawn check
    ghostFight(q, 1440, 330);   // the OLD model, remembered up in the dark: the strained pull, crossed out in red
    finish(q, 0.5); },
  async punch(q) { return punchF(q, false); },
  async punch_red(q) { return punchF(q, true); },
  async result(q) {
    // a graphite page under a desk lamp, on a near-black desk; white chalk; v2: LOW self-control = red + cross, HIGH = green + check
    q.fillStyle = PAL.void; q.fillRect(0, 0, W, H);
    const PG = { x: 150, y: 70, w: 1620, h: 940 };
    q.save(); q.shadowColor = 'rgba(0,0,0,0.8)'; q.shadowBlur = 40; q.shadowOffsetY = 18; q.fillStyle = '#25262B'; q.fillRect(PG.x, PG.y, PG.w, PG.h); q.restore();
    const pc = canvas(W, H), p = pc.getContext('2d'), r0 = rnd(23);
    p.fillStyle = '#26272C'; p.fillRect(PG.x, PG.y, PG.w, PG.h);
    for (let i = 0; i < 60; i++) { p.fillStyle = `rgba(200,196,188,${0.006 + r0() * 0.012})`; p.beginPath(); p.ellipse(PG.x + r0() * PG.w, PG.y + r0() * PG.h, 30 + r0() * 100, 9 + r0() * 22, r0() * 0.4 - 0.2, 0, 7); p.fill(); }   // old erasures
    q.drawImage(pc, 0, 0);
    const L = q.createRadialGradient(560, 120, 80, 700, 380, 1500); L.addColorStop(0, 'rgba(255,250,240,0.07)'); L.addColorStop(0.5, 'rgba(0,0,0,0)'); L.addColorStop(1, 'rgba(0,0,0,0.42)');
    q.fillStyle = L; q.fillRect(PG.x, PG.y, PG.w, PG.h);
    const X0 = 270, X1 = 1650;
    const t = label(q, 'result title', [
      { s: 'THE RESULT  ·  EVERYDAY TEMPTATIONS', size: 26, wt: 600, ls: 0.22, col: PAL.onDarkMuted, align: 'left', gap: 28 },
      { s: 'The highest in self-control reported', size: 74, fam: SERIF, wt: 500, col: PAL.off, align: 'left' }], { at: 'tl', x: X0, y: 150 });
    const hy = t.ty1 + 44; chalk(q, dens([[X0, hy], [X1, hy + 2]], 10), 3, PAL.chalk, 5, { a: 0.55, passes: 2 });
    // legend (right)
    const lg = (name, s, col, kind, xr, seed) => { const r = label(q, name, { s, size: 26, wt: 500, col: PAL.onDarkMuted, align: 'left' }, { at: 'tr', x: xr, y: hy + 40 });
      chalkBar(q, r.tx0 - 40, r.ty0 + 1, 24, 22, col, seed, 1, kind === 'cross'); mark(q, kind, r.tx0 - 64, r.ty0 + 12, 22, col, 4.5, seed); return r; };
    const l2 = lg('legend high', 'High self-control', PAL.green, 'check', X1, 61); lg('legend low', 'Low self-control', PAL.red, 'cross', l2.tx0 - 110, 62);
    const BX = 830, BL = X1 - BX; let y = hy + 150;
    RESULT.forEach(([s, k], i) => { label(q, 'row ' + i, { s, size: 44, fam: SERIF, wt: 400, kw: 700, col: PAL.off, align: 'left' }, { at: 'tl', x: X0, y: y + 14 });
      chalkBar(q, BX, y, BL - 50, 32, PAL.red, 70 + i, 1, true); mark(q, 'cross', BX + BL - 22, y + 16, 26, PAL.red, 5, 90 + i);
      chalkBar(q, BX, y + 44, (BL - 50) * k, 32, PAL.green, 80 + i, 1); mark(q, 'check', BX + (BL - 50) * k + 28, y + 60, 28, PAL.green, 5.5, 95 + i); y += 158; });
    chalk(q, dens([[X0, y - 26], [X1, y - 24]], 10), 3, PAL.chalk, 6, { a: 0.45, passes: 2 });
    label(q, 'source', { s: SOURCE, size: 22, wt: 400, col: PAL.onDarkMuted, align: 'left' }, { at: 'tl', x: X0, y: y + 6 });
    // the chalk stick and its dust on the page's lower edge (no words)
    q.save(); q.translate(1560, 1000); q.rotate(-0.18); q.fillStyle = '#DCD8CF'; q.beginPath(); q.roundRect(-70, -11, 140, 22, 9); q.fill(); q.fillStyle = 'rgba(0,0,0,0.25)'; q.fillRect(-70, 3, 140, 8); q.restore();
    q.save(); q.fillStyle = 'rgba(220,216,207,0.25)'; const rd = rnd(4); for (let i = 0; i < 160; i++) q.fillRect(1440 + rd() * 120, 1000 + rd() * 14, 2, 2); q.restore();
    finish(q, 0.45); },
};
function chalkBar(q, x, y, w, h, col, seed, a = 1, hatch = false) {   // a bar filled with chalk strokes, a rough edge, dust. v2: hatch = the LOW (red, wrong) bars:
  const c = canvas(Math.ceil(w) + 20, Math.ceil(h) + 20), b = c.getContext('2d'), r = rnd(seed);   // a chalk outline + diagonal hatching, so they differ from the solid green bars by texture too
  if (hatch) { b.strokeStyle = col; b.lineCap = 'round'; b.lineWidth = 3; b.strokeRect(11, 11, w - 2, h - 2); b.lineWidth = 4.5;
    b.save(); b.beginPath(); b.rect(10, 10, w, h); b.clip(); const st = h < 30 ? 7 : 11;
    for (let xx = 10 - h; xx < 10 + w; xx += st) { b.beginPath(); b.moveTo(xx, 10 + h); b.lineTo(xx + h, 10); b.stroke(); } b.restore();
    dust(b, 0, 0, c.width, c.height, Math.round(w * h / 14), seed + 1); q.save(); q.globalAlpha = a; q.drawImage(c, x - 10, y - 10); q.restore(); return; }
  b.fillStyle = col; b.globalAlpha = 1; b.beginPath(); b.moveTo(10 + r() * 2, 10 + r() * 2); b.lineTo(10 + w - r() * 3, 10 + r() * 2); b.lineTo(10 + w - r() * 3, 10 + h - r() * 2); b.lineTo(10 + r() * 2, 10 + h - r() * 2); b.closePath(); b.fill();
  b.globalAlpha = 1; b.strokeStyle = col; b.lineWidth = 2; for (let i = 0; i < w / 6; i++) { const xx = 10 + r() * w; b.globalAlpha = 0.25; b.beginPath(); b.moveTo(xx, 10); b.lineTo(xx + 6, 10 + h); b.stroke(); }
  dust(b, 0, 0, c.width, c.height, Math.round(w * h / 9), seed + 1);
  q.save(); q.globalAlpha = a; q.drawImage(c, x - 10, y - 10); q.restore(); }

buildKitchen(); buildVoid();
window.FRAMES = ['kitchen', 'hq', 'result', 'punch', 'punch_red'];
window.renderFrame = async name => {
  await document.fonts.load('500 80px EBG'); await document.fonts.load('600 30px InterV'); await document.fonts.ready;
  const c = document.getElementById('c'), q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, W, H);
  CHK.n = 0; CHK.fail = 0; PANEL = SAFE;
  await FR[name](q); PANEL = null;
  console.log(`${name}: ${CHK.n} labels checked, ${CHK.fail} failed`); };
