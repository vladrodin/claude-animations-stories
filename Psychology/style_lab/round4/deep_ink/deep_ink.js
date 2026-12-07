// Style lab round 4 (7 Dec 2026), Variation B "deep_ink": our own look grown up, WITH the identity (crown curl + ochre T-shirt + the brain mascot).
// PRIVATE TEST on "Psychology of Discipline" (never published). Frames: kitchen (Story 3D), hq + hq_nobrain (Mechanism 3D), result (Notebook 2D), punch.
// Machinery copied (not imported) from ../../three_modes/story/story.js (wash material, ink edge pass, DOF + haze, grain), ../../three_modes/hq/hq.js
// (sprite(): flat unlit 2D characters standing in the 3D world, with discard id/normal passes) and ../../three_modes/labels_pro/labels_pro.js
// (label() + the fit check, Editorial type). New here: a window-plane sun with ONE occluder (the hero sprite casts a real long shadow in the sun patch).
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;

const W = 1920, H = 1080, SS = +(new URLSearchParams(location.search).get('ss') || 2), RW = W * SS, RH = H * SS;
const SERIF = 'EBG, Georgia, serif', SANS = 'InterV, Arial, sans-serif';
const PAL = {
  ink: '#22192B',                       // the plum ink line (kept, thinner and steadier)
  navy: '#1B2230', navy2: '#263043',    // deep ink navy
  slate: '#4C5869', slateD: '#3A4352', slateL: '#6B7585',
  stone: '#8F877B', stoneL: '#B5ADA0', bone: '#ECE4D4', paper: '#EAE2D2',
  ochre: '#D9A93A', ochreS: '#B0862C', ochreR: '#F0CC78',   // THE saturated colour: the hero's tee + the key
  rose: '#C39096', roseS: '#A87C84', roseD: '#8A6470',      // the mascot, dusty
  skin: '#DDB497', skinS: '#BE967C', skinR: '#F3D3B2', hair: '#2C2430', walnut: '#5E4636',
  cool: '#A9C2CF',                                          // the one cool accent: the phone's glow
  muted: '#6B6560', hair2: 'rgba(34,25,43,0.20)', onDark: '#ECE4D4', onDarkMuted: 'rgba(236,228,212,0.62)',
  rust: '#D9A93A', terra: '#D9A93A' };  // (label() key-mark defaults point at the ochre)
const SAFE = { x: 96, y: 54, w: 1728, h: 972 };
let PANEL = null; const CHK = { n: 0, fail: 0 };

// ---------- label() + fit check, copied from ../../three_modes/labels_pro/labels_pro.js (lines 26-123) ----------------------------------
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

// ---------- basics -------------------------------------------------------------------------------------------------------------------
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; }

// ---------- the wash material: story.js's, with a general window-plane sun and one sprite occluder (a real cast shadow) ----------------
const noiseGLSL = `
float hsh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const washVS = `varying vec3 vW; varying vec3 vN; varying vec2 vUv;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w; }`;
const washFS = `
uniform vec3 uBase; uniform sampler2D uMap; uniform float uHasMap, uEmit, uFlat, uTones, uShaft, uHasOcc;
uniform vec3 uGlow; uniform float uGlowR, uGlowK; uniform vec3 uGlowCol, uAmb, uSun, uLdir;
uniform vec3 uWinP, uWinN, uWinU; uniform vec2 uWinHS; uniform float uBarY;
uniform sampler2D uOcc; uniform mat4 uOccInv; uniform vec4 uOccR;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
${noiseGLSL}
void main(){
  vec3 base = uBase; if (uHasMap > 0.5) base *= texture2D(uMap, vUv).rgb;
  if (uEmit > 0.5) { gl_FragColor = vec4(base, 1.0); return; }
  vec3 n = uFlat > 0.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN);
  if (dot(n, cameraPosition - vW) < 0.0 && uFlat < 0.5) n = -n;
  float k = dot(n, normalize(vec3(-0.45, 0.85, 0.35)));
  float tone = uTones > 1.5 ? mix(0.84, 1.0, smoothstep(0.1, 0.95, k)) : uTones < 0.5 ? 0.96 : (k > 0.62 ? 1.0 : (k > 0.18 ? 0.90 : 0.80));
  float d = distance(vW, uGlow) + (vnoise(vW * 5.0) - 0.5) * 0.04;
  float g = pow(1.0 - smoothstep(0.0, uGlowR, d), 1.6);
  vec3 lit = mix(uAmb, uGlowCol, g * uGlowK);
  if (uShaft > 0.5) {
    float s = dot(vW - uWinP, uWinN) / dot(uLdir, uWinN);       // vW = (a point on the window) + s * ldir
    vec3 r = vW - s * uLdir - uWinP; float u = dot(r, uWinU), v = r.y; float e = 0.03;
    float inW = smoothstep(-uWinHS.x - e, -uWinHS.x + e, u) * (1.0 - smoothstep(uWinHS.x - e, uWinHS.x + e, u))
              * smoothstep(-uWinHS.y - e, -uWinHS.y + e, v) * (1.0 - smoothstep(uWinHS.y - e, uWinHS.y + e, v));
    inW *= smoothstep(0.025, 0.055, abs(u)) * smoothstep(0.025, 0.055, abs(v - uBarY));   // the mullions' shadow
    inW *= step(0.0, s) * smoothstep(-0.05, 0.2, dot(n, -uLdir));
    if (uHasOcc > 0.5 && inW > 0.0) { vec3 pl = (uOccInv * vec4(vW, 1.0)).xyz, dl = (uOccInv * vec4(-uLdir, 0.0)).xyz;
      if (abs(dl.z) > 1e-4) { float t = -pl.z / dl.z; if (t > 0.0) { vec3 h = pl + t * dl; vec2 o = vec2((h.x - uOccR.x) / uOccR.y, h.y / uOccR.z);
        if (o.x > 0.0 && o.x < 1.0 && o.y > 0.0 && o.y < 1.0) inW *= 1.0 - 0.92 * texture2D(uOcc, o).a; } } }
    lit += uSun * inW * (0.9 + 0.2 * vnoise(vW * 3.0)); }
  gl_FragColor = vec4(min(base * tone * lit, vec3(1.0)), 1.0);
}`;
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const clear0 = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); clear0.needsUpdate = true;

function stage(o) { return { scene: new THREE.Scene(), meshes: [], hide: [], ...o, glowK: { value: o.glowK },
  occ: { map: { value: clear0 }, on: { value: 0 }, inv: { value: new THREE.Matrix4() }, r: { value: new THREE.Vector4() } } }; }
let CUR = null;
function wash(color, o = {}) { const S = CUR;
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uTones: { value: o.tones === false ? 0 : o.tones === 'soft' ? 2 : 1 },
    uGlow: { value: S.glowP }, uGlowR: { value: o.glowR ?? S.glowR }, uGlowK: S.glowK, uGlowCol: { value: new THREE.Vector3(...S.glowCol) }, uAmb: { value: new THREE.Vector3(...S.amb) },
    uShaft: { value: S.win && o.shaft !== false ? 1 : 0 }, uSun: { value: new THREE.Vector3(...(S.sun || [0, 0, 0])) }, uLdir: { value: S.ldir || v3(0, -1, 0) },
    uWinP: { value: S.win?.p || v3(0, 0, 0) }, uWinN: { value: S.win?.n || v3(0, 0, 1) }, uWinU: { value: S.win?.u || v3(1, 0, 0) },
    uWinHS: { value: new THREE.Vector2(...(S.win?.hs || [0, 0])) }, uBarY: { value: S.win?.barY ?? 0 },
    uOcc: S.occ.map, uHasOcc: S.occ.on, uOccInv: S.occ.inv, uOccR: S.occ.r } }); }
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.idg = o.idg; (o.parent || CUR.scene).add(m); CUR.meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(color, o), pos, o); }
function cyl(r0, r1, h, color, pos, o = {}) { return add(new THREE.CylinderGeometry(r0, r1, h, o.seg ?? 36), o.mat || wash(color, { smooth: true, ...o }), pos, o); }
function sphere(r, color, pos, o = {}) { return add(new THREE.SphereGeometry(r, 36, 24), wash(color, { smooth: true, ...o }), pos, o); }
function shadowTex() { const c = canvas(256, 256), q = c.getContext('2d');
  const g = q.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(16,14,26,0.62)'); g.addColorStop(0.55, 'rgba(16,14,26,0.45)'); g.addColorStop(1, 'rgba(16,14,26,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); }
const SHT = shadowTex();
// a soft shadow lying on a floor/table; (dx, dz) = the direction it stretches, len along it, wid across, the near end at (x, z)
function longShadow(x, y, z, len, wid, dx, dz, a = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(wid, len), new THREE.MeshBasicMaterial({ map: SHT, transparent: true, depthWrite: false, opacity: a }));
  const L = Math.hypot(dx, dz); dx /= L; dz /= L; m.rotation.set(-Math.PI / 2, 0, Math.atan2(-dx, -dz)); m.position.set(x + dx * len * 0.4, y + 0.003, z + dz * len * 0.4); CUR.scene.add(m); return m; }

// ---------- 2D characters as flat sprites in 3D (hq.js's sprite(), with a tint so they sit in the light) -----------------------------
const cutVS = `varying vec2 vUv; varying vec3 vNv; void main(){ vUv = uv; vNv = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const PPM = 560, RES = 2.4;
function sprite(cw, ch, ox, draw) {
  const c = canvas(Math.round(cw * RES), Math.round(ch * RES)), t = tex(c), w = cw / PPM, h = ch / PPM;
  const g = new THREE.PlaneGeometry(w, h); g.translate((0.5 - ox / cw) * w, h / 2, 0);
  const tint = { value: new THREE.Vector3(1, 1, 1) };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: cutVS, transparent: true, side: THREE.DoubleSide, uniforms: { map: { value: t }, tint },
    fragmentShader: `uniform sampler2D map; uniform vec3 tint; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.04) discard; gl_FragColor = vec4(c.rgb * tint, c.a); }` }));
  m.userData.sprite = t; CUR.scene.add(m); CUR.meshes.push(m);
  return { m, t, tint, w, h, x0: -ox / cw * w, redraw(...a) { const q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height);
    q.setTransform(RES, 0, 0, RES, 0, 0); q.lineJoin = 'round'; q.lineCap = 'round'; draw(q, ...a); t.needsUpdate = true; } }; }
function faceCam(s) { const p = new THREE.Vector3(); s.m.getWorldPosition(p); s.m.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); s.m.updateMatrixWorld(true); }

// a part of a 2D character: flat fill, a shade crescent (offset sx, sy), a light rim inside the outline (clipped to rimClip), a steady ink outline
function part(q, path, base, shade, o = {}) {
  q.save(); path(); q.fillStyle = base; q.fill();
  if (shade) { q.save(); path(); q.clip(); q.fillStyle = shade; q.fillRect(-2000, -2000, 4000, 4000); q.translate(o.sx ?? -12, o.sy ?? -4); path(); q.fillStyle = base; q.fill(); q.restore(); }
  if (o.rim) { q.save(); path(); q.clip(); q.beginPath(); q.rect(...o.rimClip); q.clip(); path(); q.lineWidth = o.rimW ?? 9; q.strokeStyle = o.rim; q.stroke(); q.restore(); }
  if (o.lw !== 0) { path(); q.lineWidth = o.lw ?? 4; q.strokeStyle = PAL.ink; q.stroke(); }
  q.restore(); }
function line(q, pts, lw, col = PAL.ink) { q.save(); q.strokeStyle = col; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round'; q.beginPath();
  pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.stroke(); q.restore(); }

// ---------- THE HERO, grown up: adult proportions (head ~1/4 of the seated figure we see), crown curl, slim ochre tee, a calm face -----
// design px, 560 px = 1 m; canvas 560 x 820, the feet-point (origin) at x 280 on the bottom edge. Seated: the table hides him below y ~640.
function drawHero(q, o = {}) {
  const cx = 280, look = o.look || [5, 3], RIM = [0, 0, cx - 10, 820], RIMT = [0, 0, 560, 200];
  const head = () => { q.beginPath(); q.moveTo(cx, 100); q.bezierCurveTo(cx + 68, 100, cx + 94, 150, cx + 92, 212); q.bezierCurveTo(cx + 90, 270, cx + 54, 324, cx, 330);
    q.bezierCurveTo(cx - 54, 324, cx - 90, 270, cx - 92, 212); q.bezierCurveTo(cx - 94, 150, cx - 68, 100, cx, 100); q.closePath(); };
  const ear = s => () => { q.beginPath(); q.ellipse(cx + s * 90, 228, 14, 23, s * 0.12, 0, 7); };
  const neck = () => { q.beginPath(); q.moveTo(cx - 25, 296); q.lineTo(cx - 28, 374); q.lineTo(cx + 28, 374); q.lineTo(cx + 25, 296); q.closePath(); };
  const tee = () => { q.beginPath(); q.moveTo(cx - 32, 356); q.bezierCurveTo(cx - 72, 360, cx - 110, 366, cx - 124, 392); q.bezierCurveTo(cx - 116, 430, cx - 112, 470, cx - 112, 520);
    q.lineTo(cx - 110, 820); q.lineTo(cx + 110, 820); q.lineTo(cx + 112, 520); q.bezierCurveTo(cx + 112, 470, cx + 116, 430, cx + 124, 392);
    q.bezierCurveTo(cx + 110, 366, cx + 72, 360, cx + 32, 356); q.bezierCurveTo(cx + 18, 380, cx - 18, 380, cx - 32, 356); q.closePath(); };
  const sleeve = s => () => { q.beginPath(); q.moveTo(cx + s * 112, 372); q.bezierCurveTo(cx + s * 140, 380, cx + s * 158, 420, cx + s * 164, 482); q.lineTo(cx + s * 114, 490); q.lineTo(cx + s * 108, 400); q.closePath(); };
  const upper = s => () => { q.beginPath(); q.moveTo(cx + s * 160, 470); q.bezierCurveTo(cx + s * 166, 520, cx + s * 168, 570, cx + s * 164, 612); q.lineTo(cx + s * 120, 612); q.lineTo(cx + s * 118, 480); q.closePath(); };
  const fore = (y, x0, x1, a) => () => { q.save(); q.translate((x0 + x1) / 2, y + 22); q.rotate(a); q.beginPath(); q.roundRect(-(x1 - x0) / 2, -21, x1 - x0, 42, 21); q.restore(); };
  const hair = () => { q.beginPath(); q.moveTo(cx - 94, 214); q.bezierCurveTo(cx - 100, 140, cx - 64, 90, cx, 90); q.bezierCurveTo(cx + 66, 90, cx + 102, 140, cx + 94, 214);
    q.bezierCurveTo(cx + 88, 192, cx + 82, 170, cx + 68, 156); q.bezierCurveTo(cx + 42, 168, cx + 8, 162, cx - 14, 150); q.bezierCurveTo(cx - 36, 168, cx - 64, 172, cx - 80, 168);
    q.bezierCurveTo(cx - 88, 182, cx - 92, 198, cx - 94, 214); q.closePath(); };
  // back to front
  part(q, ear(-1), PAL.skin, PAL.skinS, { sx: 6, rim: PAL.skinR, rimClip: RIM, rimW: 6 }); part(q, ear(1), PAL.skin, PAL.skinS, { sx: 8 });
  part(q, neck, PAL.skinS, null);
  part(q, upper(-1), PAL.skin, PAL.skinS, { sx: -10, rim: PAL.skinR, rimClip: RIM, rimW: 8 }); part(q, upper(1), PAL.skin, PAL.skinS, { sx: -14 });
  part(q, tee, PAL.ochre, PAL.ochreS, { sx: -26, sy: 0, rim: PAL.ochreR, rimClip: RIM, rimW: 12 });
  part(q, sleeve(-1), PAL.ochre, PAL.ochreS, { sx: -8, rim: PAL.ochreR, rimClip: RIM, rimW: 10 }); part(q, sleeve(1), PAL.ochre, PAL.ochreS, { sx: -14 });
  line(q, [[cx - 30, 360], [cx, 384], [cx + 30, 360]], 3, PAL.ink);                                          // the neckline's inner edge
  line(q, [[cx - 80, 584], [cx - 52, 556], [cx - 18, 546]], 3, 'rgba(34,25,43,0.45)');                          // a fold
  // forearms resting on the table, angled in from the elbows (tapered, not bars); the hands meet in front of him, fingers laced, thumbs resting on top
  const taper = (ax, ay, bx, by, r0, r1) => () => { const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L, tn = Math.atan2(ny, nx);
    q.beginPath(); q.moveTo(ax + nx * r0, ay + ny * r0); q.lineTo(bx + nx * r1, by + ny * r1); q.arc(bx, by, r1, tn, tn + Math.PI); q.lineTo(ax - nx * r0, ay - ny * r0); q.arc(ax, ay, r0, tn + Math.PI, tn + 2 * Math.PI); q.closePath(); };
  const hy = 605;
  part(q, taper(cx - 150, hy - 4, cx - 60, hy + 2, 24, 15), PAL.skin, PAL.skinS, { sx: 0, sy: -8, rim: PAL.skinR, rimClip: RIM, rimW: 8 });
  part(q, taper(cx + 150, hy - 4, cx + 60, hy + 2, 24, 15), PAL.skin, PAL.skinS, { sx: 0, sy: -8 });
  line(q, [[cx - 128, hy - 14], [cx - 100, hy - 16], [cx - 80, hy - 12]], 2.4, 'rgba(34,25,43,0.35)');        // a forearm muscle line each side
  line(q, [[cx + 128, hy - 14], [cx + 100, hy - 16], [cx + 80, hy - 12]], 2.4, 'rgba(34,25,43,0.35)');
  // the backs of the two hands (on their sides, little fingers down)
  const back = s => () => { q.beginPath(); q.moveTo(cx + s * 70, hy - 12); q.bezierCurveTo(cx + s * 52, hy - 18, cx + s * 34, hy - 18, cx + s * 22, hy - 14);
    q.bezierCurveTo(cx + s * 14, hy, cx + s * 14, hy + 14, cx + s * 20, hy + 22); q.bezierCurveTo(cx + s * 36, hy + 26, cx + s * 56, hy + 22, cx + s * 70, hy + 16);
    q.bezierCurveTo(cx + s * 76, hy + 6, cx + s * 76, hy - 4, cx + s * 70, hy - 12); q.closePath(); };
  part(q, back(1), PAL.skin, PAL.skinS, { sx: 0, sy: -6, lw: 3.4 });
  part(q, back(-1), PAL.skin, PAL.skinS, { sx: 0, sy: -6, rim: PAL.skinR, rimClip: RIM, rimW: 6, lw: 3.4 });
  for (const s of [-1, 1]) line(q, [[cx + s * 34, hy - 13], [cx + s * 31, hy + 2], [cx + s * 34, hy + 19]], 2.2, 'rgba(34,25,43,0.4)');   // the knuckle ridge
  // laced fingers: the rows alternate hands, each finger lying across the other hand's back
  const fing = (s, y, len) => taper(cx + s * 24, y, cx - s * len, y + 1, 5.6, 5.0);
  for (const [s, y, len] of [[1, hy - 11, 30], [1, hy + 7, 32]]) part(q, fing(s, y, len), PAL.skin, PAL.skinS, { sx: 0, sy: -4, lw: 2.8 });
  for (const [s, y, len] of [[-1, hy - 2, 34], [-1, hy + 16, 28]]) part(q, fing(s, y, len), PAL.skin, PAL.skinS, { sx: 0, sy: -4, lw: 2.8 });
  // thumbs resting on top, tips touching
  part(q, taper(cx + 44, hy - 14, cx + 9, hy - 26, 7.5, 6), PAL.skin, PAL.skinS, { sx: 0, sy: -4, lw: 3 });
  part(q, taper(cx - 44, hy - 14, cx - 7, hy - 27, 7.5, 6), PAL.skin, PAL.skinS, { sx: 0, sy: -4, rim: PAL.skinR, rimClip: RIM, rimW: 4, lw: 3 });
  for (const [x, y] of [[cx - 12, hy - 26], [cx + 13, hy - 25]]) { q.beginPath(); q.ellipse(x, y, 3.6, 2.6, 0.3, 0, 7); q.fillStyle = 'rgba(236,214,196,0.9)'; q.fill(); }   // thumbnails
  part(q, head, PAL.skin, PAL.skinS, { sx: -20, sy: -4, rim: PAL.skinR, rimClip: RIM, rimW: 12 });
  part(q, hair, PAL.hair, null, { rim: '#6A5560', rimClip: [0, 0, 560, 150], rimW: 8 });
  // the crown curl (identity mark): one spring, steady line
  const curl = () => { q.beginPath(); q.moveTo(cx - 8, 98); q.bezierCurveTo(cx - 14, 70, cx + 2, 46, cx + 20, 42); q.bezierCurveTo(cx + 40, 38, cx + 44, 62, cx + 30, 68); q.bezierCurveTo(cx + 18, 72, cx + 12, 60, cx + 20, 55); };
  curl(); q.lineWidth = 15; q.strokeStyle = PAL.ink; q.stroke(); curl(); q.lineWidth = 7.5; q.strokeStyle = PAL.hair; q.stroke();
  // face: small half-lidded eyes looking down-right (the phone), real brows, a nose, a level mouth. No cheeks.
  for (const s of [-1, 1]) { const ex = cx + s * 34 + 2, ey = 224;
    q.save(); q.beginPath(); q.ellipse(ex, ey, 14, 8, 0, 0, 7); q.fillStyle = '#ECE2D2'; q.fill(); q.clip();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(ex + look[0], ey + look[1], 7, 0, 7); q.fill();
    q.fillStyle = PAL.skinS; q.fillRect(ex - 20, ey - 14, 40, 12 - (o.lid ?? 0));                      // the upper lid covers the top half
    q.restore();
    line(q, [[ex - 16, ey - 1], [ex - 4, ey - 3.5], [ex + 10, ey - 3], [ex + 16, ey]], 3.6);                // lid line
    const bl = s < 0 ? [[ex - 18, 200], [ex - 2, 196], [ex + 15, 197]] : [[ex - 15, 196 - (o.brow ?? 3)], [ex + 2, 194 - (o.brow ?? 3)], [ex + 18, 198]];
    line(q, bl, 6.5, PAL.hair); }
  line(q, [[cx + 3, 230], [cx + 9, 257], [cx - 3, 263]], 3.4);
  line(q, [[cx - 17, 292], [cx + 2, 291], [cx + 15, 289]], 3.8);
}

// ---------- THE MASCOT, grown up: dusty rose, slim line, deadpan, reading glasses, a pointer + a clipboard (a dry lecturer) ----------------
function brainPath(q, cx, cy, w, h) { q.beginPath(); const N = 11;
  const P = a => [cx + Math.cos(a) * w / 2, cy + Math.sin(a) * h / 2 * (Math.sin(a) > 0 ? 0.86 : 1)];
  for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2 - Math.PI / 2, am = (i - 0.5) / N * Math.PI * 2 - Math.PI / 2, [x, y] = P(a), [mx, my] = P(am);
    if (!i) q.moveTo(x, y); else q.quadraticCurveTo(cx + (mx - cx) * 1.1, cy + (my - cy) * 1.1, x, y); } q.closePath(); }
function drawBrain(q, o = {}) {
  const cx = 300, cy = 400, bw = 300, bh = 236, RIMR = [cx + 20, 0, 900, 900];
  const limb = (pts, lw) => { line(q, pts, lw); line(q, pts.map(([x, y]) => [x + lw * 0.2, y - lw * 0.1]), lw * 0.3, 'rgba(236,198,176,0.85)'); };
  // legs + shoes
  limb([[cx - 34, cy + 90], [cx - 38, 714]], 12.5); limb([[cx + 34, cy + 90], [cx + 40, 714]], 12.5);
  for (const s of [-1, 1]) { q.beginPath(); q.ellipse(cx + s * 52, 720, 33, 13, 0, 0, 7); q.fillStyle = PAL.navy; q.fill(); q.lineWidth = 3.4; q.strokeStyle = PAL.ink; q.stroke(); }
  // left arm down to a clipboard held at the side
  limb([[cx - 136, cy + 30], [cx - 168, cy + 90], [cx - 172, cy + 142]], 11.5);
  q.save(); q.translate(cx - 205, cy + 130); q.rotate(-0.08);
  part(q, () => { q.beginPath(); q.roundRect(0, 0, 86, 116, 4); }, PAL.walnut, '#4A372B', { sx: 6, lw: 3 });
  q.fillStyle = PAL.bone; q.fillRect(8, 14, 70, 94); for (let i = 0; i < 5; i++) { q.fillStyle = 'rgba(34,25,43,0.35)'; q.fillRect(16, 32 + i * 14, i === 4 ? 30 : 52, 2.5); }
  q.fillStyle = '#7F776C'; q.fillRect(28, -6, 30, 14); q.restore();
  q.beginPath(); q.arc(cx - 172, cy + 144, 15, 0, 7); q.fillStyle = PAL.ink; q.fill();
  // right arm out, holding the pointer toward the slack end
  const aim = o.aim ?? 0.38, ax = Math.cos(aim), ay = Math.sin(aim), hx = cx + 236, hyy = cy + 66, PL = 262;   // the tip stops at the coil's near edge
  limb([[cx + 140, cy + 20], [cx + 196, cy + 46], [hx, hyy]], 11.5);
  const tip = [hx + ax * PL, hyy + ay * PL], st = [hx - ax * 14, hyy - ay * 14];
  line(q, [st, tip], 12, PAL.ink); line(q, [st, tip], 6.5, '#B39472'); line(q, [[tip[0] - ax * 18, tip[1] - ay * 18], tip], 8, PAL.bone);
  q.beginPath(); q.arc(hx, hyy, 15, 0, 7); q.fillStyle = PAL.ink; q.fill();
  // the brain
  part(q, () => brainPath(q, cx, cy, bw, bh), PAL.rose, PAL.roseS, { sx: 22, sy: -6, rim: '#E2B9B4', rimClip: RIMR, rimW: 12, lw: 4.2 });
  q.save(); brainPath(q, cx, cy, bw, bh); q.clip();
  const folds = [[[cx - 6, cy - 118], [cx - 2, cy - 70], [cx - 10, cy - 30]], [[cx - 120, cy - 40], [cx - 84, cy - 56], [cx - 60, cy - 30], [cx - 72, cy - 6]],
    [[cx - 110, cy - 84], [cx - 70, cy - 96], [cx - 40, cy - 80]], [[cx + 40, cy - 92], [cx + 76, cy - 90], [cx + 98, cy - 64]], [[cx + 60, cy - 40], [cx + 96, cy - 30], [cx + 124, cy - 46]],
    [[cx - 128, cy + 30], [cx - 104, cy + 12], [cx - 86, cy + 30]], [[cx + 96, cy + 22], [cx + 120, cy + 6], [cx + 136, cy + 24]], [[cx + 24, cy - 56], [cx + 30, cy - 28], [cx + 54, cy - 18]]];
  folds.forEach(f => { q.beginPath(); q.moveTo(...f[0]); for (let i = 1; i < f.length - 1; i++) q.quadraticCurveTo(...f[i], (f[i][0] + f[i + 1][0]) / 2, (f[i][1] + f[i + 1][1]) / 2); q.lineTo(...f[f.length - 1]);
    q.lineWidth = 3.4; q.strokeStyle = PAL.roseD; q.stroke(); });
  q.restore();
  // deadpan face: half lids, glasses, a flat mouth, level brows
  const look = o.look || [3, 1];
  for (const s of [-1, 1]) { const ex = cx + s * 38, ey = cy + 30;
    q.save(); q.beginPath(); q.ellipse(ex, ey, 13, 8, 0, 0, 7); q.fillStyle = '#EFE6D8'; q.fill(); q.clip(); q.fillStyle = PAL.ink; q.beginPath(); q.arc(ex + look[0], ey + look[1], 6.5, 0, 7); q.fill();
    q.fillStyle = PAL.roseS; q.fillRect(ex - 16, ey - 12, 32, 11); q.restore();
    line(q, [[ex - 14, ey - 1], [ex + 14, ey - 2]], 3.4);
    q.beginPath(); q.arc(ex, ey + 1, 25, 0, 7); q.lineWidth = 3.2; q.strokeStyle = PAL.ink; q.stroke();
    line(q, [[ex - 16, ey - 36], [ex + 14, ey - 37]], 5, PAL.roseD); }
  line(q, [[cx - 13, cy + 28], [cx, cy + 24], [cx + 13, cy + 28]], 3.2);
  line(q, [[cx - 12, cy + 74], [cx + 12, cy + 73]], 3.6);
}

// ======================= STAGE 1: THE KITCHEN, late afternoon, the sun raking in low through the back window ===========================
const TABLE = { x0: -1.1, x1: 1.1, z0: -0.86, z1: 0.36, top: 0.78 };
const PHONE = v3(0.78, TABLE.top + 0.012, 0.12), DOME = v3(-0.52, TABLE.top, -0.05), WZ = -1.8;
const WIN = { c: v3(-1.0, 1.72, WZ), hs: [0.78, 0.56], barY: 0.1 };
const K = stage({ clear: '#2A3242', amb: [0.50, 0.54, 0.68], glowP: PHONE.clone().add(v3(0, 0.04, 0)), glowK: 0.7, glowR: 0.42, glowCol: [0.78, 0.98, 1.18],
  sun: [1.0, 0.70, 0.34], ldir: v3(0.55, -0.38, 1).normalize(), win: { p: WIN.c, n: v3(0, 0, 1), u: v3(1, 0, 0), hs: WIN.hs, barY: WIN.barY } });
let HERO = null;
function plankTex(cols, line, n = 8) { const c = canvas(1024, 1024), q = c.getContext('2d'), r = rnd(7);
  for (let i = 0; i < n; i++) { q.fillStyle = cols[i % cols.length]; q.fillRect(0, i * 1024 / n, 1024, 1024 / n); q.fillStyle = line; q.fillRect(0, i * 1024 / n, 1024, 3);
    const cut = r() * 1024; q.fillRect(cut, i * 1024 / n, 3, 1024 / n); } return tex(c, [3, 3]); }
function skyTex() { const c = canvas(256, 256), q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#CDBB9E'); g.addColorStop(0.55, '#E6CFA2'); g.addColorStop(1, '#EAD6B0'); q.fillStyle = g; q.fillRect(0, 0, 256, 256);
  q.fillStyle = 'rgba(70,72,86,0.55)'; q.fillRect(0, 200, 256, 56); q.fillRect(30, 170, 60, 40); q.fillRect(150, 182, 70, 30); return tex(c); }   // a far roofline
function clockTex() { const c = canvas(256, 256), q = c.getContext('2d'); q.fillStyle = PAL.bone; q.fillRect(0, 0, 256, 256); q.translate(128, 128);
  q.strokeStyle = PAL.ink; q.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; q.lineWidth = i % 3 ? 4 : 8; q.beginPath(); q.moveTo(Math.sin(a) * 92, -Math.cos(a) * 92); q.lineTo(Math.sin(a) * 110, -Math.cos(a) * 110); q.stroke(); }
  const hand = (a, L, w) => { q.lineWidth = w; q.beginPath(); q.moveTo(0, 0); q.lineTo(Math.sin(a) * L, -Math.cos(a) * L); q.stroke(); };
  hand((4 + 52 / 60) / 12 * Math.PI * 2, 58, 10); hand(52 / 60 * Math.PI * 2, 86, 6); return tex(c); }   // 4:52, ticks only
function wallTex(col, dark) { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = col; q.fillRect(0, 0, 512, 512); const r = rnd(3);
  for (let i = 0; i < 900; i++) { q.fillStyle = `rgba(${dark},${0.03 + r() * 0.04})`; q.fillRect(r() * 512, r() * 512, 2 + r() * 6, 2 + r() * 6); } return tex(c, [3, 2]); }
function buildKitchen() {
  CUR = K;
  add(new THREE.PlaneGeometry(9, 7), wash('#FFFFFF', { map: plankTex(['#5C4C40', '#564739', '#615043'], '#3E3229') }), [0, 0, 0.8], { rot: [-Math.PI / 2, 0, 0] });
  // back wall with the window opening (four wall pieces round it), wainscot + rail
  const wx0 = WIN.c.x - WIN.hs[0], wx1 = WIN.c.x + WIN.hs[0], wy0 = WIN.c.y - WIN.hs[1], wy1 = WIN.c.y + WIN.hs[1], WL = -4, WR = 3.6, TOP = 3.2, wm = wallTex(PAL.slate, '20,22,34');
  box(wx0 - WL, TOP, 0.12, '#FFFFFF', [(WL + wx0) / 2, TOP / 2, WZ - 0.06], { map: wm }); box(WR - wx1, TOP, 0.12, '#FFFFFF', [(wx1 + WR) / 2, TOP / 2, WZ - 0.06], { map: wm });
  box(wx1 - wx0, wy0, 0.12, '#FFFFFF', [WIN.c.x, wy0 / 2, WZ - 0.06], { map: wm }); box(wx1 - wx0, TOP - wy1, 0.12, '#FFFFFF', [WIN.c.x, (wy1 + TOP) / 2, WZ - 0.06], { map: wm });
  box(WR - WL, 0.86, 0.03, PAL.slateD, [(WL + WR) / 2, 0.43, WZ + 0.015]); box(WR - WL, 0.04, 0.05, PAL.stone, [(WL + WR) / 2, 0.88, WZ + 0.025]);
  // the window: a low warm sky + roofline (emissive), a stone frame, a cross bar, a sill with a small plant (backlit)
  add(new THREE.PlaneGeometry(wx1 - wx0, wy1 - wy0), wash('#FFFFFF', { map: skyTex(), emit: true }), [WIN.c.x, WIN.c.y, WZ - 0.1]);
  const FR = '#7D766C';
  box(wx1 - wx0 + 0.1, 0.06, 0.16, FR, [WIN.c.x, wy1 + 0.03, WZ]); box(0.06, wy1 - wy0, 0.16, FR, [wx0 - 0.03, WIN.c.y, WZ]); box(0.06, wy1 - wy0, 0.16, FR, [wx1 + 0.03, WIN.c.y, WZ]);
  box(0.04, wy1 - wy0, 0.06, FR, [WIN.c.x, WIN.c.y, WZ - 0.02]); box(wx1 - wx0, 0.04, 0.06, FR, [WIN.c.x, WIN.c.y + WIN.barY, WZ - 0.02]);
  box(wx1 - wx0 + 0.24, 0.05, 0.26, PAL.stoneL, [WIN.c.x, wy0 - 0.02, WZ + 0.06]);
  cyl(0.07, 0.055, 0.13, '#7A6E62', [wx0 + 0.28, wy0 + 0.07, WZ + 0.05]); sphere(0.12, '#3F4A44', [wx0 + 0.28, wy0 + 0.23, WZ + 0.05], { scale: [1, 1.25, 1] });
  // the clock (4:52) on the wall, right of the window
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 48), wash(PAL.ink, { smooth: true }), [-2.3, 1.9, WZ + 0.02], { rot: [Math.PI / 2, 0, 0] });
  add(new THREE.CircleGeometry(0.175, 48), wash('#FFFFFF', { map: clockTex(), tones: false }), [-2.3, 1.9, WZ + 0.045]);
  // counter on the right: walnut cabinets, a stone top, a kettle, an open shelf with jars
  const cx0 = 0.95, cx1 = 3.6, cz = WZ + 0.32;
  box(cx1 - cx0, 0.88, 0.6, PAL.walnut, [(cx0 + cx1) / 2, 0.44, cz]); for (let x = cx0 + 0.55; x < cx1; x += 0.55) box(0.012, 0.74, 0.01, '#3E2E24', [x, 0.46, cz + 0.302]);
  box(cx1 - cx0 + 0.04, 0.05, 0.64, PAL.stoneL, [(cx0 + cx1) / 2, 0.905, cz]);
  cyl(0.09, 0.12, 0.17, PAL.slateL, [1.45, 1.015, cz]); cyl(0.03, 0.03, 0.03, PAL.ink, [1.45, 1.115, cz]); add(new THREE.CylinderGeometry(0.012, 0.022, 0.12, 12), wash(PAL.slateL, { smooth: true }), [1.56, 1.02, cz], { rot: [0, 0, -0.9] });
  box(1.6, 0.04, 0.26, PAL.walnut, [1.95, 1.62, WZ + 0.13]);
  [[1.4, 0.16, PAL.stoneL], [1.6, 0.22, PAL.bone], [1.82, 0.14, PAL.stone], [2.3, 0.2, PAL.slateL]].forEach(([x, h, c]) => cyl(0.06, 0.06, h, c, [x, 1.64 + h / 2, WZ + 0.13]));
  // the table (walnut top, slim legs), a chair back behind him
  const tw = TABLE.x1 - TABLE.x0, td = TABLE.z1 - TABLE.z0, tcx = (TABLE.x0 + TABLE.x1) / 2, tcz = (TABLE.z0 + TABLE.z1) / 2;
  box(tw, 0.05, td, '#6A503E', [tcx, TABLE.top - 0.025, tcz]); box(tw - 0.1, 0.08, td - 0.1, '#4C392D', [tcx, TABLE.top - 0.09, tcz]);
  for (const [x, z] of [[TABLE.x0 + 0.08, TABLE.z0 + 0.08], [TABLE.x1 - 0.08, TABLE.z0 + 0.08], [TABLE.x0 + 0.08, TABLE.z1 - 0.08], [TABLE.x1 - 0.08, TABLE.z1 - 0.08]]) box(0.06, TABLE.top - 0.1, 0.06, '#4C392D', [x, (TABLE.top - 0.1) / 2, z]);
  box(0.62, 0.05, 0.05, '#4C392D', [-0.42, 1.12, -1.38]); for (const x of [-0.7, -0.14]) box(0.05, 1.12, 0.05, '#4C392D', [x, 0.56, -1.38]);
  // ON THE TABLE: the pastry under a glass dome (the temptation, in the sun), a mug, the phone (face up, its screen glowing)
  cyl(0.15, 0.15, 0.016, PAL.bone, [DOME.x, TABLE.top + 0.008, DOME.z]);
  add(new THREE.SphereGeometry(0.1, 32, 16), wash('#B0804F', { smooth: true }), [DOME.x, TABLE.top + 0.05, DOME.z], { scale: [1.1, 0.55, 1] });
  add(new THREE.TorusGeometry(0.06, 0.026, 12, 32), wash('#D9BE92', { smooth: true }), [DOME.x, TABLE.top + 0.085, DOME.z], { rot: [Math.PI / 2, 0, 0] });
  const glass = new THREE.Group(); const gm = new THREE.MeshBasicMaterial({ color: hex('#DCE4E6'), transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide });
  const gc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 48, 1, true), gm); gc.position.set(DOME.x, TABLE.top + 0.076, DOME.z);
  const gt = new THREE.Mesh(new THREE.SphereGeometry(0.14, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), gm); gt.position.set(DOME.x, TABLE.top + 0.136, DOME.z);
  glass.add(gc, gt); K.scene.add(glass); K.hide.push(glass);
  sphere(0.022, PAL.stone, [DOME.x, TABLE.top + 0.29, DOME.z]);                                        // the dome's knob (a real object, inked)
  cyl(0.045, 0.042, 0.1, PAL.stoneL, [-0.98, TABLE.top + 0.05, -0.42]); add(new THREE.TorusGeometry(0.03, 0.009, 8, 20), wash(PAL.stoneL, { smooth: true }), [-1.03, TABLE.top + 0.055, -0.42], { rot: [0, Math.PI / 2, 0] });
  box(0.085, 0.009, 0.17, PAL.ink, [PHONE.x, PHONE.y - 0.004, PHONE.z], { rot: [0, 0.35, 0] });
  add(new THREE.PlaneGeometry(0.072, 0.155), wash(PAL.cool, { emit: true }), [PHONE.x, PHONE.y + 0.001, PHONE.z], { rot: [-Math.PI / 2, 0, 0.35] });
  // long soft shadows thrown toward the camera (the sun is low, behind-left)
  const sd = [0.55, 1];
  longShadow(DOME.x + 0.04, TABLE.top, DOME.z + 0.06, 0.42, 0.26, ...sd, 0.55); longShadow(-0.98, TABLE.top, -0.4, 0.45, 0.12, ...sd, 0.7);
  longShadow(PHONE.x, TABLE.top, PHONE.z + 0.05, 0.2, 0.12, ...sd, 0.5);
  // the hero (a flat sprite; also the sun's occluder, so his shadow lies across the table in the light patch)
  HERO = sprite(560, 820, 280, drawHero); HERO.m.position.set(-0.4, 0.4, -1.12);
}

// ======================= STAGE 2: BRAIN HQ as a dim archive, ONE warm pool on the slack end ===============================================
const POOL = v3(1.75, 0, -1.05), COL = v3(-1.72, 0, -0.4), CLEAT = v3(-1.72, 1.0, -0.07);   // the column sits forward (nearer the camera) so the cleat reads
const Q = stage({ clear: '#141A25', amb: [0.42, 0.46, 0.58], glowP: POOL.clone().add(v3(0, 0.15, 0)), glowK: 1.0, glowR: 1.9, glowCol: [1.75, 1.40, 1.0] });
let BRAIN = null; const HQ = {};
function ropeTex() { const c = canvas(64, 64), q = c.getContext('2d'); q.fillStyle = '#FFFFFF'; q.fillRect(0, 0, 64, 64); q.strokeStyle = 'rgba(90,70,50,0.45)'; q.lineWidth = 7;
  for (let i = -2; i < 4; i++) { q.beginPath(); q.moveTo(i * 24, 0); q.lineTo(i * 24 + 64, 64); q.stroke(); } return tex(c, [220, 1]); }
function shelfTex() { const c = canvas(1024, 1024), q = c.getContext('2d'), r = rnd(19); q.fillStyle = '#20242C'; q.fillRect(0, 0, 1024, 1024);
  const tones = ['#6E675D', '#5C5750', '#7D756A', '#4E5563', '#8A8274'];
  for (let row = 0; row < 5; row++) { const y0 = row * 205 + 22; let x = 10; while (x < 1000) { const w = 60 + r() * 90, h = 130 + r() * 40; q.fillStyle = tones[(r() * 5) | 0]; q.fillRect(x, y0 + 175 - h, w - 8, h);
      q.fillStyle = 'rgba(236,228,212,0.55)'; q.fillRect(x + w * 0.2, y0 + 175 - h + 22, w * 0.45, 16); x += w; }
    q.fillStyle = '#3A3128'; q.fillRect(0, y0 + 175, 1024, 14); } return tex(c); }
function buildHQ() {
  CUR = Q;
  add(new THREE.PlaneGeometry(16, 16), wash('#FFFFFF', { map: plankTex(['#3D3630', '#38312C', '#423A33'], '#26201C', 10) }), [0, 0, -2], { rot: [-Math.PI / 2, 0, 0] });
  box(14, 6, 0.2, '#FFFFFF', [0, 3, -9.5], { map: wallTex('#232B3A', '10,12,20') });
  const st = shelfTex();
  for (const [x, z0, z1] of [[-3.6, -2.4, -9], [3.8, -2.2, -9]]) for (let z = z0; z > z1; z -= 2.1) box(0.5, 2.9, 2.0, '#FFFFFF', [x, 1.45, z - 1.0], { map: st });
  for (let z = -3.2; z > -9; z -= 2.1) { box(1.9, 2.9, 0.45, '#FFFFFF', [-1.6, 1.45, z - 2.2], { map: st }); box(1.9, 2.9, 0.45, '#FFFFFF', [1.8, 1.45, z - 2.6], { map: st }); }
  // the column with the cleat: the willpower end, tied off
  box(0.56, 4, 0.56, '#77726A', [COL.x, 2, COL.z]); box(0.68, 0.14, 0.68, '#5E5A53', [COL.x, 0.07, COL.z]); box(0.68, 0.1, 0.68, '#5E5A53', [COL.x, 2.3, COL.z]);
  // a horn cleat (base plate, two posts, a long brass bar with tapered horns) standing off the column; the rope's own end is wrapped round it (figure eight)
  const CZ = CLEAT.z + 0.07;
  box(0.4, 0.12, 0.02, '#2E2920', [CLEAT.x, CLEAT.y, CLEAT.z - 0.04]);
  for (const s of [-1, 1]) box(0.05, 0.05, 0.1, '#5C4E36', [CLEAT.x + s * 0.08, CLEAT.y, CLEAT.z + 0.02], { idg: 'cleat' });
  add(new THREE.CapsuleGeometry(0.038, 0.44, 8, 16), wash('#F2D48E', { smooth: true }), [CLEAT.x, CLEAT.y, CZ], { rot: [0, 0, Math.PI / 2], scale: [1, 1, 0.8] });
  // the rope: off the cleat, down, lying slack across the floor, into a loose coil in the pool, its free end lying out toward us
  const W8 = [[0.21, -0.2, 0.05], [0.17, -0.1, 0.05], [0.1, -0.05, 0.055], [0, 0, 0.08], [-0.1, 0.05, 0.045], [-0.125, 0.056, 0], [-0.13, 0, -0.056], [-0.125, -0.056, 0], [-0.1, -0.05, 0.042],
    [0, 0, 0.062], [0.1, 0.05, 0.042], [0.125, 0.056, 0], [0.13, 0, -0.056], [0.125, -0.056, 0], [0.1, -0.085, 0.05], [0.07, -0.25, 0.06]].map(([x, y, z]) => v3(CLEAT.x + x, CLEAT.y + y, CZ + z));
  const pts = [...W8, v3(CLEAT.x + 0.08, 0.6, CLEAT.z + 0.06), v3(CLEAT.x + 0.12, 0.22, CLEAT.z + 0.1), v3(CLEAT.x + 0.3, 0.03, CLEAT.z + 0.16), v3(-1.0, 0.025, -0.7), v3(-0.5, 0.025, -1.2), v3(-0.05, 0.025, -1.12),
    v3(0.5, 0.025, -1.24), v3(1.05, 0.025, -1.08)];
  const N = 70; for (let i = 0; i <= N; i++) { const f = i / N, a = Math.PI + f * Math.PI * 2 * 2.3, rr = 0.36 - 0.22 * f; pts.push(v3(POOL.x + Math.cos(a) * rr, 0.025 + 0.028 * Math.min(1, f * 1.6), POOL.z + Math.sin(a) * rr * 0.95)); }
  pts.push(v3(POOL.x + 0.2, 0.05, POOL.z + 0.12), v3(POOL.x + 0.42, 0.025, POOL.z + 0.42), v3(POOL.x + 0.5, 0.025, POOL.z + 0.7));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  HQ.rope = add(new THREE.TubeGeometry(curve, 900, 0.024, 10, false), wash('#D3C6AC', { smooth: true, map: ropeTex(), tones: 'soft' }), [0, 0, 0]);
  add(new THREE.SphereGeometry(0.03, 16, 12), wash('#D3C6AC', { smooth: true }), [POOL.x + 0.5, 0.025, POOL.z + 0.7]);   // the whipped end
  longShadow(POOL.x, 0, POOL.z, 0.6, 0.9, 0, 1, 0.35);
  // the mascot
  const BX = -0.1, BZ = 0.4, BS = 1.22; BRAIN = sprite(1000, 760, 300, drawBrain); BRAIN.m.position.set(BX, 0, BZ); BRAIN.m.scale.setScalar(BS);
  HQ.brainShadow = longShadow(BX, 0, BZ, 0.42 * BS, 0.34 * BS, -0.6, 0.35, 0.35);
}

// ---------- renderer + passes (story.js's; thinner, steadier line) --------------------------------------------------------------------
buildKitchen(); buildHQ();
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
const nrmMats = {};
for (const S of [K, Q]) { const IDG = {}; S.meshes.forEach((m, i) => { const k = m.userData.idg ? (IDG[m.userData.idg] ??= i + 1) : i + 1, col = new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side = m.material.side;
  m.userData.mat = m.material;
  if (m.userData.sprite) { const map = { value: m.userData.sprite };
    m.userData.idMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map, col: { value: col } }, fragmentShader: `uniform sampler2D map; uniform vec3 col; varying vec2 vUv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(col, 1.0); }` });
    m.userData.nMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map }, fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vNv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(normalize(vNv) * 0.5 + 0.5, 1.0); }` }); }
  else { m.userData.idMat = new THREE.MeshBasicMaterial({ color: col, side }); m.userData.nMat = (nrmMats[side] ??= new THREE.MeshNormalMaterial({ side })); } }); }
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 2.7 * SS }, uNear: { value: 0.1 }, uFar: { value: 60 }, uInk: { value: hex(PAL.ink) } },
  fragmentShader: `uniform sampler2D tC, tId, tN, tD; uniform vec2 uRes; uniform float uR, uNear, uFar; uniform vec3 uInk; varying vec2 vUv;
  ${noiseGLSL}
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  void main(){
    vec2 px = 1.0 / uRes; vec2 wob = (vec2(vnoise(vec3(vUv * 90.0, 1.0)), vnoise(vec3(vUv * 90.0, 7.0))) - 0.5) * 0.8 * px;
    vec2 uv = vUv + wob; vec3 id0 = texture2D(tId, uv).rgb; vec3 n0 = texture2D(tN, uv).rgb * 2.0 - 1.0; float d0 = lin(uv);
    float line = 0.0; float rr = uR * (0.94 + 0.12 * vnoise(vec3(vUv * 40.0, 3.0)));
    for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; vec2 o = vec2(cos(a), sin(a));
      for (int k = 1; k <= 2; k++) { vec2 so = o * rr * float(k) * 0.5 * px;
        vec3 id1 = texture2D(tId, uv + so).rgb; if (distance(id1, id0) > 0.01) line = 1.0;
        if (k == 1) { vec3 n1 = texture2D(tN, uv + so).rgb * 2.0 - 1.0; if (dot(n0, n1) < 0.55) line = max(line, 0.85); }
        if (i < 6) { float da = lin(uv + so), db = lin(uv - so); if (abs(da + db - 2.0 * d0) / d0 > 0.035) line = 1.0; } } }
    vec3 c = texture2D(tC, vUv).rgb; gl_FragColor = vec4(mix(c, uInk, line), 1.0); }` });
const dofMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: inkRT.texture }, tD: { value: nrmRT.depthTexture }, uRes: { value: new THREE.Vector2(RW, RH) },
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uHaze: { value: hex('#1B2230') }, uHazeK: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tD; uniform vec2 uRes; uniform float uFocus, uRange, uMaxR, uNear, uFar, uHazeK; uniform vec3 uHaze; varying vec2 vUv;
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  float coc(vec2 uv){ return clamp((abs(lin(uv) - uFocus) - 0.08) / uRange, 0.0, 1.0); }
  void main(){ float c0 = coc(vUv);
    vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, c0 * uHazeK); gl_FragColor = vec4(col, 1.0); }` });
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 60);
function render3D(S, f = {}) {
  const sc = S.scene;
  R.setRenderTarget(colorRT); R.setClearColor(hex(S.clear)); R.clear(); R.render(sc, camera);
  S.hide.forEach(m => { m.userData.v = m.visible; m.visible = false; });
  S.meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(sc, camera);
  S.meshes.forEach(m => m.material = m.userData.nMat); R.setRenderTarget(nrmRT); R.clear(); R.render(sc, camera);
  S.meshes.forEach(m => m.material = m.userData.mat); S.hide.forEach(m => m.visible = m.userData.v);
  fsQuad.material = inkMat; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = f.d ?? 2; u.uRange.value = f.range ?? 1; u.uMaxR.value = (f.maxR ?? 0) * SS; u.uHazeK.value = f.haze ?? 0; u.uHaze.value = hex(f.hazeCol ?? '#1B2230');
  fsQuad.material = dofMat; R.setRenderTarget(null); R.render(fsScene, fsCam); }
function setCam(pos, tg, fov) { camera.fov = fov; camera.position.copy(pos); camera.up.set(0, 1, 0); camera.lookAt(tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
function setOcc(S, sp) { sp.m.updateMatrixWorld(true); S.occ.map.value = sp.t; S.occ.on.value = 1; S.occ.inv.value.copy(sp.m.matrixWorld).invert(); S.occ.r.value.set(sp.x0, sp.w, sp.h, 0); }

// ---------- 2D overlay helpers ------------------------------------------------------------------------------------------------------------
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = canvas(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 30; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }
function blit() { const c = document.getElementById('c'), q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H); q.drawImage(glc, 0, 0, W, H); return q; }
function vignette(q, k = 0.5, cx = W / 2, cy = H / 2) { const g = q.createRadialGradient(cx, cy, H * 0.35, cx, cy, W * 0.72); g.addColorStop(0, 'rgba(12,14,22,0)'); g.addColorStop(1, `rgba(12,14,22,${k})`);
  q.save(); q.fillStyle = g; q.fillRect(0, 0, W, H); q.restore(); }
function finish(q, k = 0.12) { q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = k; q.drawImage(grain(), 0, 0); q.restore(); }
function hull(P) { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = [];
  for (const p of P) { while (lo.length > 1 && cr(lo.at(-2), lo.at(-1), p) <= 0) lo.pop(); lo.push(p); } for (const p of P.reverse()) { while (up.length > 1 && cr(up.at(-2), up.at(-1), p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
function glow(q, x, y, R, rgb, a0 = 0.6, sx = 1) { q.save(); q.globalCompositeOperation = 'screen'; q.translate(x, y); q.scale(sx, 1);
  const g = q.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(${rgb},${a0})`); g.addColorStop(0.35, `rgba(${rgb},${a0 * 0.4})`); g.addColorStop(1, `rgba(${rgb},0)`);
  q.fillStyle = g; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); q.restore(); }
// the glass dome, drawn in the overlay over the 3D (a thin steady ink silhouette + two window highlights): glass has no id, so the pastry inside keeps its own ink
function domeLines(q) { const P = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2;
    for (const y of [0.016, 0.136]) P.push(toScreen(v3(DOME.x + Math.cos(a) * 0.14, TABLE.top + y, DOME.z + Math.sin(a) * 0.14)));
    for (let k = 1; k <= 6; k++) { const th = k / 6 * Math.PI / 2; P.push(toScreen(v3(DOME.x + Math.cos(a) * 0.14 * Math.cos(th), TABLE.top + 0.136 + 0.14 * Math.sin(th), DOME.z + Math.sin(a) * 0.14 * Math.cos(th)))); } }
  const h = hull(P); q.save(); q.beginPath(); h.forEach((p, i) => i ? q.lineTo(...p) : q.moveTo(...p)); q.closePath(); q.lineWidth = 2.6; q.strokeStyle = 'rgba(34,25,43,0.85)'; q.lineJoin = 'round'; q.stroke();
  const L = toScreen(v3(DOME.x - 0.1, TABLE.top + 0.07, DOME.z + 0.1)), T = toScreen(v3(DOME.x - 0.06, TABLE.top + 0.24, DOME.z + 0.08)), hgt = Math.abs(toScreen(v3(DOME.x, TABLE.top + 0.12, DOME.z))[1] - toScreen(v3(DOME.x, TABLE.top, DOME.z))[1]);
  q.strokeStyle = 'rgba(255,244,222,0.85)'; q.lineCap = 'round'; q.lineWidth = 4; q.beginPath(); q.moveTo(L[0], L[1] + hgt * 0.3); q.lineTo(L[0], L[1] - hgt * 0.35); q.stroke();
  q.lineWidth = 3; q.beginPath(); q.arc(T[0] + hgt * 0.5, T[1] + hgt * 0.55, hgt * 0.55, Math.PI * 1.08, Math.PI * 1.42); q.stroke();
  // the rim line where the dome meets the plate (front half)
  q.strokeStyle = 'rgba(34,25,43,0.55)'; q.lineWidth = 2; q.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI, p = toScreen(v3(DOME.x + Math.cos(a) * 0.14, TABLE.top + 0.016, DOME.z + Math.sin(a) * 0.14)); i ? q.lineTo(...p) : q.moveTo(...p); } q.stroke();
  q.restore(); }
// an in-world plate (drawn: bone, a thin steady ink border, Inter caps) hanging on two wires from above the frame
function plate(q, name, s, at, size, o = {}) { const p = toScreen(at);
  const r = label(q, name, { s, size, wt: 600, ls: 0.18, col: PAL.ink, key: o.key ? 'rule' : undefined, markCol: PAL.ochre, kw: 700 }, { x: p[0], y: p[1], fill: o.fill || '#DCD3C2', lw: 2.5, r: 3, pad: 0.62 });
  q.save(); q.strokeStyle = 'rgba(20,22,30,0.9)'; q.lineWidth = 2; if (!o.noWires) for (const x of [r.x0 + (r.x1 - r.x0) * 0.18, r.x1 - (r.x1 - r.x0) * 0.18]) { q.beginPath(); q.moveTo(x, -10); q.lineTo(x, r.y0); q.stroke(); } q.restore(); return r; }

// ---------- frames ------------------------------------------------------------------------------------------------------------------------
const FR = {
  kitchen() {
    HERO.redraw({ look: [5, 3.5], brow: 4 });
    setCam(v3(0.62, 1.58, 2.55), v3(-0.12, 1.02, -0.55), 38);
    faceCam(HERO); HERO.tint.value.set(0.84, 0.83, 0.92); setOcc(K, HERO);
    render3D(K, { d: camera.position.distanceTo(v3(-0.4, 1.3, -1.12)), range: 2.4, maxR: 2.2, haze: 0.12, hazeCol: '#2A3242' });
    const q = blit(); domeLines(q);
    const ph = toScreen(PHONE); glow(q, ph[0], ph[1], 150, '150,190,215', 0.45, 1.3);
    vignette(q, 0.45);
    PANEL = SAFE;
    const r = label(q, 'kitchen check-in', [
      { s: 'CHECK-IN  ·  4:52 PM', size: 24, wt: 600, ls: 0.22, col: PAL.onDarkMuted, align: 'left', gap: 30 },
      { s: 'What are you *craving?*\nWhat are you *resisting?*', size: 60, fam: SERIF, wt: 400, kw: 600, col: PAL.onDark, keyCol: PAL.ochre, align: 'left', lh: 1.18 }],
      { at: 'tl', x: 1210, y: 150, fill: 'rgba(22,27,38,0.90)', lw: 1.5, strokeCol: 'rgba(236,228,212,0.28)', r: 4, pad: 0.75 });
    PANEL = null;
    q.save(); q.fillStyle = PAL.ochre; q.fillRect(r.tx0, r.y0 + 26, 44, 3); q.restore();
    const lx = Math.min(Math.max(ph[0], r.x0 + 40), r.x1 - 40); q.save(); q.strokeStyle = 'rgba(236,228,212,0.85)'; q.lineWidth = 2.2; q.beginPath(); q.moveTo(lx, r.y1); q.lineTo(lx, ph[1] - 26); q.stroke();
    q.fillStyle = PAL.onDark; q.beginPath(); q.arc(lx, ph[1] - 26, 6, 0, 7); q.fill(); q.restore();
    finish(q); },
  hq() { FR._hq(true); }, hq_nobrain() { FR._hq(false); },
  _hq(withBrain) {
    BRAIN.m.visible = withBrain; HQ.brainShadow.visible = withBrain;
    setCam(v3(-0.1, 1.5, 3.7), v3(0.0, 0.78, -1.2), 42);
    faceCam(BRAIN); BRAIN.tint.value.set(0.9, 0.86, 0.9);
    // aim the pointer at the slack coil: the hand's screen point -> the coil's screen point, drawn in the sprite (it faces the camera)
    const hs = toScreen(BRAIN.m.localToWorld(v3((536 - 300) / PPM, (760 - 466) / PPM, 0))), cs = toScreen(v3(POOL.x - 0.1, 0.05, POOL.z + 0.05));
    BRAIN.redraw({ look: [3, 1.5], aim: Math.atan2(cs[1] - hs[1], cs[0] - hs[0]) });
    render3D(Q, { d: camera.position.distanceTo(v3(0.6, 0.5, -0.8)), range: 3.0, maxR: 2.6, haze: 0.35, hazeCol: '#141A25' });
    const q = blit(); beam(q);
    vignette(q, 0.55, toScreen(POOL)[0], H * 0.55);
    PANEL = SAFE;
    plate(q, 'hq willpower', 'WILLPOWER', v3(COL.x, 1.62, COL.z + 0.29), 28, { noWires: true });
    plate(q, 'hq desire', '*DESIRE*', v3(POOL.x, 2.05, POOL.z), 30, { key: true, fill: '#E6DCC8' });
    PANEL = null;
    finish(q); },
  result() { const c = document.getElementById('c'), q = c.getContext('2d'); q.clearRect(0, 0, W, H);
    // a navy desk under a warm lamp (top left), a bone page square to the camera, a graphite pencil
    q.fillStyle = PAL.navy; q.fillRect(0, 0, W, H);
    const lg = q.createRadialGradient(260, 60, 50, 260, 60, 1700); lg.addColorStop(0, 'rgba(240,200,140,0.30)'); lg.addColorStop(0.5, 'rgba(240,200,140,0.08)'); lg.addColorStop(1, 'rgba(240,200,140,0)'); q.fillStyle = lg; q.fillRect(0, 0, W, H);
    const X0 = 250, Y0 = 70, X1 = 1670, Y1 = 1010;
    q.save(); q.filter = 'blur(18px)'; q.fillStyle = 'rgba(5,6,12,0.55)'; q.fillRect(X0 + 22, Y0 + 30, X1 - X0, Y1 - Y0); q.restore();
    q.fillStyle = PAL.paper; q.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    const pg = q.createLinearGradient(X0, Y0, X1, Y1); pg.addColorStop(0, 'rgba(255,240,215,0.22)'); pg.addColorStop(1, 'rgba(30,30,50,0.16)'); q.fillStyle = pg; q.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
    q.fillStyle = 'rgba(34,25,43,0.06)'; for (let y = Y0 + 120; y < Y1 - 30; y += 52) q.fillRect(X0 + 40, y, X1 - X0 - 80, 1.5);
    // pencil on the desk (right), clip on the page (top)
    q.save(); q.translate(1740, 640); q.rotate(-1.32); q.fillStyle = '#4A5260'; q.fillRect(0, -11, 300, 22); q.fillStyle = '#D8C7A8'; q.beginPath(); q.moveTo(300, -11); q.lineTo(346, 0); q.lineTo(300, 11); q.fill();
    q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(334, -3); q.lineTo(346, 0); q.lineTo(334, 3); q.fill(); q.fillStyle = '#8C8478'; q.fillRect(-26, -11, 26, 22); q.restore();
    q.save(); q.strokeStyle = '#8C8B88'; q.lineWidth = 5; q.beginPath(); q.roundRect(X1 - 250, Y0 - 34, 44, 120, 20); q.stroke(); q.beginPath(); q.roundRect(X1 - 242, Y0 - 20, 28, 86, 14); q.stroke(); q.restore();
    PANEL = SAFE; const L0 = X0 + 110, L1 = X1 - 110;
    const t = label(q, 'result title', [
      { s: 'THE RESULT  ·  HOFMANN ET AL., 2012', size: 24, wt: 600, ls: 0.22, col: PAL.muted, align: 'left', gap: 28 },
      { s: 'The highest in self-control reported', size: 66, fam: SERIF, wt: 500, col: PAL.ink, align: 'left' }], { at: 'tl', x: L0, y: Y0 + 96 });
    q.fillStyle = PAL.ochre; q.fillRect(L0, t.ty0 - 26, 44, 3);
    const hy = t.ty1 + 40; q.fillStyle = PAL.hair2; q.fillRect(L0, hy, L1 - L0, 2);
    const lgd = (name, s, col, xr) => { const r = label(q, name, { s, size: 24, wt: 500, col: PAL.muted, align: 'left' }, { at: 'tr', x: xr, y: hy + 34 }); q.fillStyle = col; q.fillRect(r.tx0 - 32, r.ty0, 20, 20); return r; };
    const l2 = lgd('legend high', 'High self-control', PAL.ochre, L1); lgd('legend low', 'Low self-control', '#A39B8F', l2.tx0 - 70);
    const ROWS = [['*Weaker* desires', 0.56], ['*Less* inner conflict', 0.42], ['*Less* resistance', 0.50]];   // high-control bar as a share of the low one: DIRECTION ONLY (see the source line)
    const BX = 900, BL = L1 - BX; let y = hy + 130;
    ROWS.forEach(([s, k], i) => { label(q, 'row ' + i, { s, size: 44, fam: SERIF, wt: 400, kw: 600, col: PAL.ink, key: 'rule', markCol: PAL.ochre, align: 'left' }, { at: 'tl', x: L0, y: y + 4 });
      q.fillStyle = '#A39B8F'; q.fillRect(BX, y, BL, 28); q.fillStyle = PAL.ochre; q.fillRect(BX, y + 38, BL * k, 28); y += 150; });
    q.fillStyle = PAL.hair2; q.fillRect(L0, y - 30, L1 - L0, 2);
    label(q, 'source', { s: 'Source: Hofmann, Baumeister et al., 2012, Journal of Personality and Social Psychology.  Bars show the direction of the finding, not measured values.', size: 20, wt: 400, col: PAL.muted, align: 'left', maxW: L1 - L0 }, { at: 'tl', x: L0, y: y });
    PANEL = null; finish(q, 0.07); },
  punch() {
    BRAIN.m.visible = false; HQ.brainShadow.visible = false;
    setCam(v3(0.5, 1.0, 1.25), v3(1.02, 0.14, -0.95), 40);
    render3D(Q, { d: camera.position.distanceTo(POOL), range: 1.6, maxR: 3.2, haze: 0.4, hazeCol: '#141A25' });
    const q = blit(); beam(q);
    const sg = q.createLinearGradient(0, 0, 1100, 0); sg.addColorStop(0, 'rgba(14,17,26,0.86)'); sg.addColorStop(0.6, 'rgba(14,17,26,0.55)'); sg.addColorStop(1, 'rgba(14,17,26,0)'); q.fillStyle = sg; q.fillRect(0, 0, W, H);
    vignette(q, 0.5, toScreen(POOL)[0], H * 0.6);
    PANEL = SAFE;
    const r = label(q, 'punch', [
      { s: 'They weren’t winning the fight.', size: 58, fam: SERIF, wt: 400, col: PAL.onDarkMuted, align: 'left', gap: 40 },
      { s: 'They were somehow\n*never in it.*', size: 96, fam: SERIF, wt: 500, kw: 600, col: PAL.onDark, keyCol: PAL.ochre, align: 'left', lh: 1.1 }], { at: 'tl', x: 170, y: 240 });
    PANEL = null; q.fillStyle = PAL.onDark; q.fillRect(r.tx0, r.ty0 - 60, 56, 2.5);
    finish(q); },
};
// the spotlight's beam, from above the frame down to the pool (screen-blended, soft)
function beam(q) { const P = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; P.push(toScreen(v3(POOL.x + Math.cos(a) * 1.0, 0, POOL.z + Math.sin(a) * 1.0))); }
  const top = toScreen(v3(POOL.x - 0.15, 4.2, POOL.z - 0.2)), h = hull(P), xs = h.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), yb = Math.max(...h.map(p => p[1])) - 0.35 * (Math.max(...h.map(p => p[1])) - Math.min(...h.map(p => p[1])));
  const L = canvas(W, H), z = L.getContext('2d'); z.filter = 'blur(22px)';
  const g = z.createLinearGradient(0, top[1], 0, yb); g.addColorStop(0, 'rgba(255,214,150,0.05)'); g.addColorStop(1, 'rgba(255,214,150,0.22)'); z.fillStyle = g;
  z.beginPath(); z.moveTo(top[0] - 50, Math.min(top[1], -20)); z.lineTo(top[0] + 50, Math.min(top[1], -20)); z.lineTo(x1, yb); z.lineTo(x0, yb); z.closePath(); z.fill();
  q.save(); q.globalCompositeOperation = 'screen'; q.drawImage(L, 0, 0); q.restore(); }

window.FRAMES = ['kitchen', 'hq', 'hq_nobrain', 'result', 'punch'];
const ready = (async () => { await Promise.all(['400 60px EBG', '500 60px EBG', '600 60px EBG', '400 30px InterV', '500 30px InterV', '600 30px InterV', '700 30px InterV'].map(f => document.fonts.load(f)));
  await document.fonts.ready; if (!document.fonts.check('500 60px EBG') || !document.fonts.check('500 30px InterV')) console.error('FONT NOT LOADED'); })();
window.renderFrame = async name => { await ready; CHK.n = 0; CHK.fail = 0; FR[name](); console.log(`${name}: ${CHK.n} labels checked, ${CHK.fail} failures`); return 1; };
