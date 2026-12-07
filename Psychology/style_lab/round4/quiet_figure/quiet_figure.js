// Style lab round 4 (7 Dec 2026), Variation C: quiet_figure. PRIVATE TEST, never published. Stills only.
// Our look grown up WITHOUT the identity: no curl, no yellow T-shirt, no brain mascot. An anonymous adult figure in a charcoal knit,
// bone / stone / warm grey / charcoal + ONE rust accent (#C4532D). Soft north light, long soft shadows, a lot of empty space.
// No ink line: flat tones and real cast shadows (three.js VSM soft shadows) do the drawing; characters are flat 2D standees
// (camera-facing, unlit, two flat tones each), and each casts its real shadow through an invisible light-facing copy of itself.
//   kitchen: an ordinary weekday, 3:10 pm; a slice of cake in reach, arms folded on the table, the phone lights up with a check-in.
//   hq:      the mind as an empty theatre: the rope is tied off to a cleat in the wings, it runs slack across the bare stage and lies
//            coiled in the only spotlight, on an actor's spike mark, with nobody standing on it. The figure waits in the wings.
//   result:  a magazine page: a book-figure chart (high vs low self-control), three rows, illustrative bars, a spot illustration.
//   punch:   a pale empty cove, the figure beside a coiled rope nobody holds, a long soft shadow, "never in it".
// Type: Editorial (EB Garamond + Inter), label() and its fit check copied from ../../three_modes/labels_pro/labels_pro.js.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;

const W = 1920, H = 1080, SS = 2, RW = W * SS, RH = H * SS, SERIF = 'EBG, Georgia, serif', SANS = 'InterV, Arial, sans-serif';
const PAL = {
  bone: '#ECE6DC', paper: '#F3EEE6', stone: '#C8BFB3', warm: '#9E958B', grey: '#6E6863', char: '#3A3734', deep: '#1E1C1B',
  ink: '#2A2725', rust: '#C4532D', terra: '#C4532D', muted: '#7A726B', hair: 'rgba(42,39,37,0.22)', low: '#C9C0B5',
  head: '#E6DED2', headSh: '#C4BAAD', knit: '#3E3B38', knitSh: '#2D2B29', trou: '#57524D', trouSh: '#45413D', shoe: '#232120', hemp: '#B5A994',
};
const SAFE = { x: 96, y: 54, w: 1728, h: 972 };
let PANEL = SAFE; const CHK = { n: 0, fail: 0 };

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

// =================================================================================================================================
// quiet_figure: the 3D stage, the flat figure, the four frames
// =================================================================================================================================
const PI = Math.PI;
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t; }
function mul(h, k) { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }

// ---------- renderer: one GL canvas at 2x, drawn down into #c ---------------------------------------------------------------------
const glc = mk(RW, RH);
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.VSMShadowMap;
const camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 80);
function setCam(pos, tg, fov) { camera.fov = fov; camera.position.copy(pos); camera.up.set(0, 1, 0); camera.lookAt(tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };

let S = null;
function newScene(bg) { S = { scene: new THREE.Scene(), bill: [], casters: [] }; S.scene.background = hex(bg); return S; }
function mat(color, o = {}) { if (o.basic) return new THREE.MeshBasicMaterial({ color: hex(color), map: o.map || null, side: o.side ?? THREE.FrontSide });
  const m = new THREE.MeshLambertMaterial({ color: hex(color), map: o.map || null, side: o.side ?? THREE.FrontSide }); if (o.emis) m.emissive = hex(o.emis); return m; }
function add(geo, material, pos, o = {}) { const m = new THREE.Mesh(geo, material); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot);
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true; (o.parent || S.scene).add(m); return m; }
const box = (w, h, d, color, pos, o = {}) => add(new THREE.BoxGeometry(w, h, d), o.m || mat(color, o), pos, o);
const cyl = (r0, r1, h, color, pos, o = {}) => add(new THREE.CylinderGeometry(r0, r1, h, o.seg ?? 32), o.m || mat(color, o), pos, o);
function tube(pts, r, color, o = {}) { const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  return add(new THREE.TubeGeometry(c, o.seg ?? pts.length * 6, r, 10, false), mat(color, o), [0, 0, 0], o); }
function hemi(sky, ground, k) { S.scene.add(new THREE.HemisphereLight(hex(sky), hex(ground), k * PI)); }
function sun(color, k, from, to, o = {}) { const L = new THREE.DirectionalLight(hex(color), k * PI); L.position.copy(from); L.target.position.copy(to); S.scene.add(L, L.target);
  if (o.shadow !== false) { L.castShadow = true; L.shadow.mapSize.set(4096, 4096); const e = o.ext ?? 6, sc = L.shadow.camera;
    sc.left = -e; sc.right = e; sc.top = e; sc.bottom = -e; sc.near = 0.1; sc.far = o.far ?? 30; sc.updateProjectionMatrix();
    L.shadow.radius = o.soft ?? 10; L.shadow.blurSamples = 25; L.shadow.bias = o.bias ?? -0.0004; }
  return L; }
function spot(color, k, from, to, angle, pen, o = {}) { const L = new THREE.SpotLight(hex(color), k * PI, 0, angle, pen, 0); L.position.copy(from); L.target.position.copy(to); S.scene.add(L, L.target);
  L.castShadow = true; L.shadow.mapSize.set(2048, 2048); L.shadow.camera.near = 0.5; L.shadow.camera.far = 30; L.shadow.radius = o.soft ?? 6; L.shadow.blurSamples = 20; L.shadow.bias = -0.0004; return L; }

// a flat standee: drawn in 2D (design px, 420 px per metre, origin between the feet), turned to the camera about the vertical.
// Its shadow: an invisible copy turned to face the key light, so the cast shadow has the figure's real silhouette.
const PPM = 420, RES = 2.5;
function standee(cw, ch, ox, draw, pos, light) {
  const c = mk(Math.round(cw * RES), Math.round(ch * RES)), q = c.getContext('2d'); q.scale(RES, RES); q.translate(ox, ch); q.lineJoin = 'round'; q.lineCap = 'round'; draw(q);
  const t = tex(c), w = cw / PPM, h = ch / PPM, g = new THREE.PlaneGeometry(w, h); g.translate((0.5 - ox / cw) * w, h / 2, 0);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide })); m.position.set(...pos); S.scene.add(m); S.bill.push(m);
  if (light) { const s = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, colorWrite: false, depthWrite: false }));
    s.position.set(...pos); s.castShadow = true; s.userData.face = light; S.scene.add(s); S.casters.push(s); }
  return m; }
function render3D() {
  S.bill.forEach(m => { m.rotation.y = Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z); });
  S.casters.forEach(m => { const L = m.userData.face; m.rotation.y = Math.atan2(L.x - m.position.x, L.z - m.position.z); });
  R.setRenderTarget(null); R.render(S.scene, camera);
  const q = document.getElementById('c').getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high';
  q.clearRect(0, 0, W, H); q.drawImage(glc, 0, 0, W, H); return q; }

// ---------- the figure: anonymous adult, pale head, no hair, charcoal knit, two flat tones per part, no outline ------------------
// o: { pose: 'stand' | 'sit', f: 1 right / -1 left (facing), lx: light side in the frame (-1 left, 1 right), k: brightness,
//      rim: a lit-edge colour (only for a figure standing in the dark), look: 'side' | 'down', tilt (head, rad) }
function figure(q, o = {}) {
  const f = o.f ?? 1, lx = (o.lx ?? -1) * f, k = o.k ?? 1, T = c => mul(c, k), sit = o.pose === 'sit', dy = sit ? 172 : 0;
  q.save(); q.scale(f, 1);
  const part = (path, base, sh, d = 7) => { q.save(); path(q); q.clip();
    path(q); q.fillStyle = o.rim || T(sh); q.fill();
    q.translate(o.rim ? -lx * 4.5 : lx * d, o.rim ? 1 : -d * 0.3); path(q); q.fillStyle = o.rim ? T(sh) : T(base); q.fill(); q.restore(); };
  const sleeve = (pts, w, base, sh, rimSide) => { q.save(); q.lineCap = 'round'; q.lineJoin = 'round'; q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y + dy) : q.moveTo(x, y + dy));
    q.strokeStyle = o.rim ? mul(PAL.knitSh, k * 0.8) : T(sh); q.lineWidth = w + 5; q.stroke(); q.strokeStyle = T(base); q.lineWidth = w - 1; q.stroke(); q.restore(); };
  const hand = (x, y, rx, ry) => part(p => { p.beginPath(); p.ellipse(x, y + dy, rx, ry, 0.3, 0, 2 * PI); }, PAL.head, PAL.headSh, 3);
  if (!sit) {
    const leg = (xa, xb, xc, xd) => p => { p.beginPath(); p.moveTo(xa, -396); p.lineTo(xb, -396); p.lineTo(xc, -30); p.lineTo(xd, -30); p.closePath(); };
    part(leg(-60, -2, -12, -46), PAL.trouSh, PAL.trouSh, 0);                       // far leg, all in shade
    part(leg(-8, 58, 46, 8), PAL.trou, PAL.trouSh, 9);
    const shoe = x => p => { p.beginPath(); p.moveTo(x - 22, -34); p.lineTo(x + 16, -34); p.quadraticCurveTo(x + 48, -27, x + 50, -6); p.lineTo(x + 50, 0); p.lineTo(x - 24, 0); p.closePath(); };
    part(shoe(-30), PAL.shoe, PAL.shoe, 0); part(shoe(26), PAL.shoe, PAL.shoe, 0);
    sleeve([[-60, -578], [-80, -482], [-50, -404]], 32, PAL.knitSh, PAL.knitSh, false);   // far arm, behind the body
  }
  // seated: the knees and lower legs are a separate standee further forward (seatedLegs), so here only the lap is drawn
  // torso (crew-neck knit), its ribbed hem, the collar
  const torso = p => { p.beginPath(); p.moveTo(-18, -612 + dy); p.quadraticCurveTo(-66, -606 + dy, -76, -580 + dy); p.quadraticCurveTo(-74, -470 + dy, -66, -372 + dy);
    p.lineTo(64, -372 + dy); p.quadraticCurveTo(72, -470 + dy, 76, -580 + dy); p.quadraticCurveTo(66, -606 + dy, 18, -612 + dy); p.closePath(); };
  part(torso, PAL.knit, PAL.knitSh, 14);
  q.save(); torso(q); q.clip(); q.fillStyle = T(PAL.knitSh); q.fillRect(-90, -394 + dy, 180, 24); q.restore();
  if (sit) { q.fillStyle = T(PAL.trouSh); q.fillRect(-64, -372 + dy, 128, 60); }      // the lap (hidden by the table in the kitchen)
  // neck + head (turned 3/4 toward the facing side; a small nose on the silhouette, an ear on the far side)
  q.save(); q.translate(0, dy); if (o.tilt) { q.translate(0, -612); q.rotate(o.tilt); q.translate(0, 612); }
  q.fillStyle = T(PAL.headSh); q.fillRect(-13, -642, 26, 36);
  q.fillStyle = mul(PAL.knitSh, k * 0.9); q.beginPath(); q.ellipse(0, -611, 24, 8, 0, 0, 2 * PI); q.fill();
  const head = p => { p.beginPath(); p.ellipse(6, -676, 40, 50, 0, 0, 2 * PI); p.moveTo(40, -694); p.quadraticCurveTo(52, -672, 50, -664); p.lineTo(40, -660); p.closePath(); };
  part(head, PAL.head, PAL.headSh, 11);
  q.fillStyle = T(PAL.headSh); q.beginPath(); q.ellipse(-26, -670, 7, 12, 0, 0, 2 * PI); q.fill();
  q.fillStyle = mul(PAL.ink, Math.max(k, 0.6)); q.strokeStyle = q.fillStyle;
  if (o.look === 'down') { q.lineWidth = 3.2; q.lineCap = 'round'; for (const [x0, x1] of [[16, 25], [34, 41]]) { q.beginPath(); q.moveTo(x0, -672); q.lineTo(x1, -671); q.stroke(); } }
  else { for (const x of [21, 38]) { q.beginPath(); q.arc(x, -680, 3.4, 0, 2 * PI); q.fill(); } }
  if (o.mouth) { q.globalAlpha = 0.6; q.lineWidth = 2.4; q.beginPath(); q.moveTo(27, -646); q.lineTo(37, -645); q.stroke(); q.globalAlpha = 1; }
  q.restore();
  // the near arm
  if (sit) {   // arms folded on the table: upper arms down to the elbows, forearms crossed at the table top
    sleeve([[-64, -580], [-90, -496]], 32, PAL.knitSh, PAL.knitSh, false);
    sleeve([[64, -580], [90, -496]], 32, PAL.knit, PAL.knitSh, true);
    hand(36, -504, 14, 10);
    sleeve([[-90, -496], [30, -504]], 30, PAL.knitSh, PAL.knitSh, false);
    hand(-36, -498, 14, 10);
    sleeve([[90, -492], [-28, -498]], 30, PAL.knit, PAL.knitSh, true);
  } else {     // hands in the pockets
    sleeve([[62, -578], [80, -482], [48, -404]], 32, PAL.knit, PAL.knitSh, true);
  }
  q.restore();
}

// the seated figure's legs, seen from the front: thighs come toward the camera, so only their foreshortened tops and the knees show,
// then the shins drop to shoes that point at the camera. Stood ~0.3 m in front of the body standee, so the feet land forward of the seat.
function seatedLegs(q, k = 1) {
  const T = c => mul(c, k), fill = (c, f, kk = 1) => { q.fillStyle = mul(c, k * kk); q.beginPath(); f(); q.fill(); };
  for (const [s, base, sh] of [[-1, PAL.trouSh, PAL.trouSh], [1, PAL.trou, PAL.trouSh]]) {
    const x = s * 33;
    fill(sh, () => { q.moveTo(x - 25, -200); q.lineTo(x + 25, -200); q.lineTo(x + 20 - s * 4, -36); q.lineTo(x - 20 - s * 4, -36); q.closePath(); });   // shin, in shade
    fill(base, () => { q.moveTo(x - 25 + (s < 0 ? 8 : 0), -196); q.lineTo(x + 14, -196); q.lineTo(x + 10 - s * 4, -40); q.lineTo(x - 18 - s * 4 + (s < 0 ? 8 : 0), -40); q.closePath(); });
    fill(sh, () => { q.moveTo(x - 25, -272); q.lineTo(x + 25, -272); q.lineTo(x + 31, -214); q.ellipse(x, -214, 31, 22, 0, 0, PI); q.closePath(); });   // thigh + knee front
    fill(PAL.trou, () => { q.moveTo(x - 25, -272); q.lineTo(x + 25, -272); q.lineTo(x + 30, -232); q.quadraticCurveTo(x, -222, x - 30, -232); q.closePath(); }, 1.3);   // the thigh's lit top, foreshortened, widening toward us
    fill(base, () => { q.ellipse(x - 4, -214, 20, 12, 0, 0, 2 * PI); });                                                                 // the kneecap
    fill(PAL.trouSh, () => { q.ellipse(x, -194, 24, 6, 0, 0, 2 * PI); });                                                                  // the crease under the knee
    fill(PAL.shoe, () => { q.moveTo(x - 27 - s * 4, -40); q.lineTo(x + 23 - s * 4, -40); q.quadraticCurveTo(x + 34 - s * 4, -2, x - 2 - s * 4, 0); q.quadraticCurveTo(x - 38 - s * 4, -2, x - 27 - s * 4, -40); });
  }
}

// ---------- shared 3D props --------------------------------------------------------------------------------------------------------
function coil(c, r0, r1, loops, a0, dir = 1) {   // a loose rope coil lying on the floor: outer loop first, rising a little as it overlaps
  const pts = [], N = Math.round(loops * 26);
  for (let i = 0; i <= N; i++) { const t = i / N, a = a0 + dir * t * loops * 2 * PI, r = r1 + (r0 - r1) * t + 0.012 * Math.sin(a * 3.0);
    pts.push(v3(c.x + Math.cos(a) * r, 0.02 + 0.035 * Math.sin(t * PI) + t * 0.012, c.z + Math.sin(a) * r * 0.92)); }
  return pts; }
function ropeEnd(pts, len, ang) { const l = pts[pts.length - 1]; for (let i = 1; i <= 3; i++) pts.push(v3(l.x + Math.cos(ang) * len * i / 3, 0.02, l.z + Math.sin(ang) * len * i / 3)); return pts; }
function grainC() { if (grainC.c) return grainC.c; const c = mk(), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 34; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (grainC.c = c); }
function finish(q, vig = 0.22, gr = 0.07) {
  const g = q.createRadialGradient(W / 2, H / 2, 520, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(30,28,27,0)'); g.addColorStop(1, `rgba(30,28,27,${vig})`);
  q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.fillStyle = g; q.fillRect(0, 0, W, H); q.globalCompositeOperation = 'overlay'; q.globalAlpha = gr; q.drawImage(grainC(), 0, 0); q.restore(); }
function hairline(q, pts, col, lw = 2) { q.save(); q.strokeStyle = col; q.lineWidth = lw; q.lineCap = 'round'; q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.stroke(); q.restore(); }
function ringDot(q, x, y, col) { q.save(); q.fillStyle = col; q.beginPath(); q.arc(x, y, 5, 0, 2 * PI); q.fill(); q.strokeStyle = col; q.lineWidth = 1.6; q.beginPath(); q.arc(x, y, 12, 0, 2 * PI); q.stroke(); q.restore(); }

// ---------- KITCHEN: Story 3D ------------------------------------------------------------------------------------------------------
function phoneScreen() { const c = mk(130, 280), q = c.getContext('2d'); q.fillStyle = '#EFE8DC'; q.fillRect(0, 0, 130, 280);
  q.fillStyle = PAL.rust; q.fillRect(10, 30, 110, 56); q.fillStyle = '#F6EFE4'; q.fillRect(20, 44, 50, 8); q.fillRect(20, 60, 80, 8);
  q.fillStyle = '#CFC6B8'; for (let i = 0; i < 4; i++) q.fillRect(12, 110 + i * 26, 106 - (i % 2) * 30, 12); return tex(c); }
function kitchen() {
  newScene('#E0DBD3');
  const WALL = '#E7E1D7', z0 = -1.5;
  // back wall with a tall window (north light), built round the opening so the light only comes in through it
  const wb = (x0, x1, y0, y1) => box(x1 - x0, y1 - y0, 0.12, WALL, [(x0 + x1) / 2, (y0 + y1) / 2, z0 - 0.06]);
  wb(-4, -1.9, 0, 3); wb(-0.7, 4.5, 0, 3); wb(-1.9, -0.7, 0, 0.95); wb(-1.9, -0.7, 2.3, 3);
  const FR = '#EEE9E1';
  box(0.05, 1.35, 0.07, FR, [-1.3, 1.625, z0 - 0.02]); box(1.2, 0.04, 0.07, FR, [-1.3, 1.78, z0 - 0.02]);
  box(1.34, 0.04, 0.2, FR, [-1.3, 0.95, z0 + 0.03]);
  add(new THREE.PlaneGeometry(14, 8), mat('#E3E0DA', { basic: true }), [-1, 2, -4.2], { cast: false, recv: false });            // overcast sky
  box(5, 1.55, 0.2, '#C2BDB5', [-1.4, 0.78, -3.4], { basic: true, cast: false, recv: false });                                   // the building over the road
  box(5, 0.05, 0.2, '#B3ADA4', [-1.4, 1.57, -3.38], { basic: true, cast: false, recv: false });
  box(9, 3, 0.1, WALL, [0, 1.5, 3.6], { cast: false });                                                                         // a wall behind the camera (fill bounce)
  box(0.1, 3, 6, WALL, [-4, 1.5, 0.5]); box(0.1, 3, 6, WALL, [4.5, 1.5, 0.5]);
  add(new THREE.PlaneGeometry(10, 8), mat('#A59D93'), [0, 0, 0.5], { rot: [-PI / 2, 0, 0], cast: false });                      // floor
  // the counter on the right, an open shelf, a kettle, three jars; a clock at 3:10 (ticks only)
  box(2.1, 0.88, 0.6, '#6A645E', [2.05, 0.44, -1.2]); box(2.14, 0.04, 0.64, '#D6CFC4', [2.05, 0.9, -1.18]);
  box(1.5, 0.03, 0.24, '#D6CFC4', [2.25, 1.72, -1.38]);
  [[1.75, 0.07, 0.16], [1.95, 0.06, 0.12], [2.12, 0.075, 0.2]].forEach(([x, r, h]) => cyl(r, r, h, '#BDB5AA', [x, 1.735 + h / 2, -1.38]));
  cyl(0.085, 0.1, 0.2, '#4A4643', [1.45, 1.02, -1.25]); box(0.03, 0.03, 0.12, '#4A4643', [1.45, 1.14, -1.25]);
  const CK = new THREE.Group(); CK.position.set(0.62, 2.12, z0 + 0.02); S.scene.add(CK);
  add(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 48), mat('#EFEAE2'), [0, 0, 0], { rot: [PI / 2, 0, 0], parent: CK });
  add(new THREE.TorusGeometry(0.15, 0.012, 8, 48), mat('#5A5550'), [0, 0, 0.012], { parent: CK });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI; add(new THREE.BoxGeometry(0.008, 0.022, 0.004), mat('#5A5550', { basic: true }), [Math.sin(a) * 0.12, Math.cos(a) * 0.12, 0.018], { rot: [0, 0, -a], parent: CK, cast: false }); }
  const handA = (len, a, w) => add(new THREE.BoxGeometry(w, len, 0.004), mat('#2E2B29', { basic: true }), [Math.sin(a) * len / 2, Math.cos(a) * len / 2, 0.022], { rot: [0, 0, -a], parent: CK, cast: false });
  handA(0.075, (3 + 10 / 60) / 12 * 2 * PI, 0.012); handA(0.11, 10 / 60 * 2 * PI, 0.008);
  // table, chair
  const TB = '#A3968A'; box(1.7, 0.04, 0.85, TB, [0.05, 0.73, -0.15]);
  for (const [x, z] of [[-0.74, -0.52], [0.84, -0.52], [-0.74, 0.22], [0.84, 0.22]]) box(0.05, 0.71, 0.05, '#8C8075', [x, 0.355, z]);
  const CH = '#7A6F66'; box(0.5, 0.04, 0.44, CH, [0, 0.46, -0.82]);
  for (const x of [-0.27, 0.27]) box(0.04, 1.06, 0.04, CH, [x, 0.53, -1.02]);
  box(0.66, 0.1, 0.035, CH, [0, 1.02, -1.02]); box(0.58, 0.035, 0.03, CH, [0, 0.86, -1.02]);
  // on the table: the cake slice in reach (fork laid down, untouched), the phone lighting up, a glass of water
  cyl(0.115, 0.095, 0.014, '#F1EDE6', [-0.3, 0.757, -0.14]);
  const sl = new THREE.Shape(); sl.moveTo(0, 0); sl.lineTo(0.13, -0.045); sl.absarc(0, 0, 0.1375, -0.335, 0.335, false); sl.lineTo(0, 0);
  const cake = (d, y, col, s = 1) => { const g = new THREE.ExtrudeGeometry(sl, { depth: d, bevelEnabled: false }); g.rotateX(-PI / 2); g.scale(s, 1, s); g.translate(-0.07, 0, 0);
    return add(g, mat(col), [-0.3, y, -0.14], { rot: [0, 2.3, 0] }); };
  cake(0.028, 0.764, '#4E3D35'); cake(0.008, 0.792, '#E4DACB', 1.005); cake(0.03, 0.8, '#4E3D35'); cake(0.006, 0.83, '#3E302A', 1.01);
  box(0.17, 0.005, 0.016, '#9A948D', [-0.08, 0.755, -0.04], { rot: [0, 0.35, 0] });
  const PH = new THREE.Group(); PH.position.set(0.42, 0.752, -0.08); PH.rotation.y = -0.18; PH.scale.setScalar(1.45); S.scene.add(PH);
  add(new THREE.BoxGeometry(0.078, 0.009, 0.158), mat('#1F1D1C'), [0, 0, 0], { parent: PH });
  add(new THREE.PlaneGeometry(0.068, 0.146), new THREE.MeshBasicMaterial({ map: phoneScreen() }), [0, 0.0052, 0], { rot: [-PI / 2, 0, 0], parent: PH, cast: false });
  cyl(0.034, 0.03, 0.11, '#CFD2CE', [0.68, 0.805, -0.36]);
  // the figure, seated behind the table (its lower half hidden by the table top), looking down at the phone
  const KEY = v3(-3.0, 4.2, -5.2);
  standee(300, 600, 150, q => figure(q, { pose: 'sit', f: 1, lx: -1, look: 'down', tilt: 0.2, mouth: false }), [0.0, 0, -0.5], KEY);
  standee(160, 290, 80, q => seatedLegs(q), [0.0, 0, -0.14], KEY);
  // light: soft overcast north light through the window (long soft shadows), a cool sky fill, a faint bounce from the room
  sun('#F4F1EC', 1.05, KEY, v3(0.3, 0, 0.6), { ext: 5, far: 20, soft: 14 });
  hemi('#EEEBE6', '#B5ACA1', 0.63);
  sun('#E9E4DC', 0.22, v3(2, 2.5, 6), v3(0, 1, -1), { shadow: false });
  setCam(v3(0.62, 1.62, 2.85), v3(0.2, 1.0, -0.62), 33);
  const q = render3D();
  // the phone's glow (small, warm white), then the check-in card square to the camera, a hairline leader to the phone
  const ps = toScreen(v3(0.42, 0.76, -0.08));
  q.save(); q.globalCompositeOperation = 'screen'; q.translate(ps[0], ps[1]); q.scale(1, 0.42);
  const hg = q.createRadialGradient(0, 0, 0, 0, 0, 190); hg.addColorStop(0, 'rgba(214,118,78,0.42)'); hg.addColorStop(0.45, 'rgba(196,83,45,0.16)'); hg.addColorStop(1, 'rgba(196,83,45,0)');
  q.fillStyle = hg; q.beginPath(); q.arc(0, 0, 190, 0, 2 * PI); q.fill(); q.restore();
  const pe = toScreen(v3(0.42, 0.762, -0.08 - 0.1));   // the phone's far edge
  const card = label(q, 'kitchen card', [
    { s: 'CHECK-IN', size: 24, fam: SANS, wt: 600, ls: 0.26, col: PAL.rust, align: 'left' },
    { s: 'What are you *craving?*', size: 58, fam: SERIF, wt: 500, kw: 600, keyCol: PAL.rust, align: 'left', gap: 8 },
    { s: 'What are you *resisting?*', size: 58, fam: SERIF, wt: 500, kw: 600, keyCol: PAL.rust, align: 'left' },
  ], { x: 1150, y: 214, at: 'tl', fill: '#F4F0E9', r: 3, shadow: true, pad: 0.6 });
  hairline(q, [[card.x0 + 70, card.y1], [card.x0 + 70, pe[1] - 60], [pe[0], pe[1] - 60], [pe[0], pe[1] - 12]], 'rgba(42,39,37,0.6)', 2);
  ringDot(q, pe[0], pe[1], PAL.rust);
  finish(q, 0.2);
}

// ---------- HQ: Mechanism 3D, the mind as an empty theatre ---------------------------------------------------------------------------
function curtainTex() { const c = mk(1024, 64), q = c.getContext('2d'), r = rnd(5);
  for (let x = 0; x < 1024; x++) { const v = 0.78 + 0.22 * Math.sin(x / 1024 * 2 * PI * 26 + Math.sin(x / 70) * 0.9) + (r() - 0.5) * 0.02; q.fillStyle = `rgb(${Math.round(255 * v)},${Math.round(255 * v)},${Math.round(255 * v)})`; q.fillRect(x, 0, 1, 64); }
  const t = tex(c); t.wrapS = THREE.RepeatWrapping; return t; }
function boardsTex() { const c = mk(1024, 1024), q = c.getContext('2d'), r = rnd(11); q.fillStyle = '#fff'; q.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 16; i++) { const v = 0.9 + r() * 0.1; q.fillStyle = `rgb(${Math.round(255 * v)},${Math.round(250 * v)},${Math.round(245 * v)})`; q.fillRect(0, i * 64, 1024, 62); q.fillStyle = 'rgba(0,0,0,0.25)'; q.fillRect(0, i * 64 + 62, 1024, 2);
    for (let k = 0; k < 3; k++) q.fillRect(Math.floor(r() * 1024), i * 64, 2, 62); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return t; }
function hq() {
  newScene('#121110');
  add(new THREE.PlaneGeometry(30, 30), mat('#151413'), [0, -1.0, 8], { rot: [-PI / 2, 0, 0], cast: false });                     // the house floor, in the dark
  box(16, 1.0, 6.6, '#4B4642', [0, -0.5, -1.9], { m: mat('#4B4642', { map: boardsTex() }) });                                     // the stage (worn boards), apron edge at z 1.4
  add(new THREE.PlaneGeometry(16, 8), mat('#3A3634', { map: curtainTex() }), [0, 4, -4.6], { cast: false });                    // the back curtain
  for (const s of [-1, 1]) { box(2.4, 8, 0.5, '#1A1918', [s * 5.25, 3.5, 1.15]); box(1.1, 5, 0.06, '#252322', [s * 3.85, 2.5, -2.1]); }   // proscenium portals, black legs
  box(14, 2.4, 0.5, '#1A1918', [0, 5.0, 1.15]);                                                                                  // the header
  // the willpower side: a black pole in the wings with a cleat; the rope is tied off there
  const PX = -3.0, PZ = -1.0; box(0.12, 3.4, 0.12, '#2B2826', [PX, 1.7, PZ]);
  box(0.16, 0.07, 0.05, '#8F877E', [PX, 1.0, PZ + 0.08]); cyl(0.026, 0.02, 0.44, '#B3AA9F', [PX, 1.0, PZ + 0.12], { rot: [0, 0, PI / 2] });   // a big cleat (horizontal horns), pale metal on the black pole
  for (const a of [0.75, -0.75]) add(new THREE.TorusGeometry(0.075, 0.018, 8, 24), mat(PAL.hemp), [PX, 1.0, PZ + 0.13], { rot: [0, 0, a] });
  // the rope: off the cleat, slack across the bare stage, into the spotlight, where it lies in a loose coil by the spike mark
  const SPOT = v3(1.95, 0, -1.05);
  const run = [v3(PX + 0.06, 1.0, PZ + 0.09), v3(PX + 0.45, 0.82, PZ + 0.1), v3(PX + 0.95, 0.42, PZ + 0.14), v3(PX + 1.5, 0.08, PZ + 0.2), v3(-0.9, 0.022, -0.74),
    v3(0.3, 0.022, -0.8), v3(1.0, 0.022, -0.92)];
  const cp = coil(v3(SPOT.x - 0.28, 0, SPOT.z + 0.05), 0.12, 0.3, 2.6, PI * 1.02, -1);
  tube(ropeEnd([...run, ...cp], 0.28, 0.4), 0.024, PAL.hemp, { seg: 700 });
  // the spike mark: an X of rust tape where an actor should stand. Nobody does.
  for (const a of [0.62, -0.62]) box(0.42, 0.003, 0.05, PAL.rust, [SPOT.x + 0.2, 0.0018, SPOT.z - 0.12], { rot: [0, a, 0], cast: false });
  // the figure, waiting in the wings, almost in the dark; only the spot's spill finds its edge
  const KEYL = v3(SPOT.x, 7.5, SPOT.z + 0.6);
  standee(240, 740, 120, q => figure(q, { pose: 'stand', f: 1, lx: 1, k: 0.86, rim: '#A89A88', look: 'side' }), [-3.5, 0, -0.3], v3(-9, 3, 2));
  // light: one top special (soft-edged pool), a faint cool work light from the left wing, almost no ambient
  spot('#F2E8D6', 1.55, KEYL, SPOT, 0.165, 0.5, { soft: 5 });
  sun('#9DA3AA', 0.42, v3(-9, 3, 2), v3(-1, 0, -1), { ext: 8, far: 30, soft: 16 });
  hemi('#8C857C', '#3A3532', 0.78);                                                   // dim house light: the stage reads, still a dark theatre
  sun('#CDC3B5', 0.2, v3(0, 6, 12), v3(-0.5, 0, -1.5), { shadow: false });
  setCam(v3(-0.6, 2.35, 7.4), v3(-0.6, 0.66, -1.0), 27);
  const q = render3D();
  // the beam (haze in the air), drawn over the render, soft-edged
  const top = toScreen(KEYL), pl = toScreen(v3(SPOT.x - 1.25, 0, SPOT.z)), pr = toScreen(v3(SPOT.x + 1.25, 0, SPOT.z)), pc = toScreen(SPOT);
  q.save(); q.filter = 'blur(22px)'; q.globalCompositeOperation = 'screen';
  const bg = q.createLinearGradient(0, 0, 0, pc[1]); bg.addColorStop(0, 'rgba(242,232,214,0.05)'); bg.addColorStop(1, 'rgba(242,232,214,0.13)');
  q.fillStyle = bg; q.beginPath(); q.moveTo(top[0] - 26, -40); q.lineTo(top[0] + 26, -40); q.lineTo(pr[0] - 40, pc[1]); q.lineTo(pl[0] + 40, pc[1]); q.closePath(); q.fill(); q.restore();
  // the two words, typeset over the film (not on the set)
  const cl = toScreen(v3(PX, 1.0, PZ + 0.1)), ON = 'rgba(236,230,220,0.86)';
  const lw = label(q, 'hq willpower', { s: 'WILLPOWER', size: 34, fam: SANS, wt: 600, ls: 0.26, col: ON, align: 'left' }, { x: cl[0] + 22, y: cl[1] - 250, at: 'bl' });
  hairline(q, [[cl[0], lw.ty1 + 14], [cl[0], cl[1] - 13]], 'rgba(236,230,220,0.6)', 2);
  ringDot(q, cl[0], cl[1], ON);
  const dz = toScreen(v3(SPOT.x, 1.25, SPOT.z));
  label(q, 'hq desire', { s: 'DESIRE', size: 34, fam: SANS, wt: 600, ls: 0.26, col: ON, align: 'center' }, { x: pc[0], y: dz[1] - 40, at: 'bc' });
  finish(q, 0.34, 0.08);
}

// ---------- RESULT: Notebook 2D, a magazine page --------------------------------------------------------------------------------------
function result() {
  const q = document.getElementById('c').getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, W, H);
  const bg = q.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#C9C1B6'); bg.addColorStop(1, '#9F978D'); q.fillStyle = bg; q.fillRect(0, 0, W, H);   // the desk, north light from the top left
  const P = { x: 150, y: 66, w: 1650, h: 948 };
  q.save(); q.shadowColor = 'rgba(38,33,30,0.38)'; q.shadowBlur = 46; q.shadowOffsetX = 16; q.shadowOffsetY = 22; q.fillStyle = PAL.paper; q.fillRect(P.x, P.y, P.w, P.h); q.restore();
  const pg = q.createLinearGradient(P.x, P.y, P.x + P.w, P.y + P.h); pg.addColorStop(0, 'rgba(255,255,255,0.18)'); pg.addColorStop(1, 'rgba(120,105,90,0.07)'); q.fillStyle = pg; q.fillRect(P.x, P.y, P.w, P.h);
  const gt = q.createLinearGradient(P.x, 0, P.x + 90, 0); gt.addColorStop(0, 'rgba(70,60,52,0.20)'); gt.addColorStop(1, 'rgba(70,60,52,0)'); q.fillStyle = gt; q.fillRect(P.x, P.y, 90, P.h);   // the spine
  const X0 = 270, XR = 1690;
  label(q, 'res eyebrow', { s: 'FIGURE 1  ·  EVERYDAY TEMPTATIONS', size: 22, fam: SANS, wt: 600, ls: 0.24, col: PAL.muted, align: 'left' }, { x: X0, y: 128, at: 'tl' });
  const hd = label(q, 'res head', { s: 'The people who scored highest in self-control reported', size: 60, fam: SERIF, wt: 500, col: PAL.ink, align: 'left', maxW: 1000, lh: 1.12 }, { x: X0, y: 176, at: 'tl' });
  const HL = hd.ty1 + 36; q.fillStyle = PAL.hair; q.fillRect(X0, HL, 1080, 1.6);
  // legend
  const LX = X0 + 600, LY = HL + 50;
  q.fillStyle = PAL.low; q.fillRect(LX, LY - 9, 34, 14); label(q, 'res leg low', { s: 'Low self-control', size: 30, fam: SANS, wt: 500, col: PAL.muted, align: 'left' }, { x: LX + 48, y: LY, at: 'cl' });
  q.fillStyle = PAL.rust; q.fillRect(LX + 320, LY - 9, 34, 14); label(q, 'res leg high', { s: 'High self-control', size: 30, fam: SANS, wt: 500, col: PAL.ink, align: 'left' }, { x: LX + 368, y: LY, at: 'cl' });
  // rows: the narration's three phrases; bars are illustrative (direction only, no values)
  const rows = [['*Weaker* desires', 0.56], ['*Less* inner conflict', 0.44], ['*Less* resistance overall', 0.5]], BX = X0 + 600, BW = 470, R0 = LY + 100, RS = 140;
  rows.forEach(([s, v], i) => { const y = R0 + i * RS;
    label(q, 'res row ' + i, { s, size: 52, fam: SERIF, wt: 500, kw: 650, col: PAL.ink, align: 'left' }, { x: X0, y: y + 8, at: 'cl' });
    q.fillStyle = PAL.low; q.fillRect(BX, y - 30, BW, 26); q.fillStyle = PAL.rust; q.fillRect(BX, y + 6, BW * v, 26);
    if (i < rows.length - 1) { q.fillStyle = 'rgba(42,39,37,0.10)'; q.fillRect(X0, y + RS / 2 + 2, 1080, 1.2); } });
  q.fillStyle = PAL.hair; q.fillRect(BX - 1, R0 - 50, 1.6, (rows.length - 1) * RS + 100);
  const FL = R0 + (rows.length - 1) * RS + 84; q.fillStyle = PAL.hair; q.fillRect(X0, FL, 1080, 1.6);
  label(q, 'res source', { s: 'Source: Hofmann, Baumeister, Förster & Vohs (2012), Journal of Personality and Social Psychology. Bars show the direction of each effect, not measured values.', size: 21, fam: SANS, wt: 400, col: PAL.muted, align: 'left', maxW: 1060, lh: 1.45 }, { x: X0, y: FL + 26, at: 'tl' });
  // the spot illustration in the right margin: the figure, standing, hands in pockets, a soft shadow
  const fx = 1555, fy = 790, s = 0.5;
  q.save(); q.filter = 'blur(10px)'; q.fillStyle = 'rgba(60,52,46,0.22)'; q.beginPath(); q.ellipse(fx + 60, fy - 2, 120, 14, 0, 0, 2 * PI); q.fill(); q.restore();
  q.save(); q.translate(fx, fy); q.scale(s, s); q.lineJoin = 'round'; q.lineCap = 'round'; figure(q, { pose: 'stand', f: -1, lx: -1, look: 'side' }); q.restore();
  finish(q, 0.14, 0.06);
}

// ---------- PUNCH: a pale empty cove, the figure beside a rope nobody holds ------------------------------------------------------------
function coveGeo() { const prof = []; for (let z = 14; z > -2.6; z -= 0.5) prof.push([z, 0]);
  for (let i = 0; i <= 24; i++) { const t = i / 24 * PI / 2; prof.push([-2.6 - 2.6 * Math.sin(t), 2.6 - 2.6 * Math.cos(t)]); } prof.push([-5.2, 14]);
  const pos = [], idx = [], X = [-24, 24];
  prof.forEach(([z, y]) => X.forEach(x => pos.push(x, y, z)));
  for (let i = 0; i < prof.length - 1; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
function punch() {
  newScene('#DCD6CC');
  add(coveGeo(), mat('#E2DCD2', { side: THREE.DoubleSide }), [0, 0, 0], { cast: false });
  const FIG = v3(1.75, 0, -0.6), C = v3(0.75, 0, -0.1);
  tube(ropeEnd(coil(C, 0.12, 0.36, 2.8, 0.3, 1), 0.55, 2.75), 0.022, PAL.hemp, { seg: 520 });
  const KEY = v3(-7.5, 3.4, 5.5);
  standee(240, 740, 120, q => figure(q, { pose: 'stand', f: -1, lx: -1, look: 'down', tilt: -0.16 }), [FIG.x, 0, FIG.z], KEY);
  sun('#F5F1EA', 0.62, KEY, v3(1.2, 0, -1.2), { ext: 7, far: 30, soft: 22 });
  hemi('#F1EDE7', '#C6BEB3', 0.74);
  setCam(v3(-0.4, 1.55, 9.6), v3(-0.2, 1.28, -1.2), 30);
  const q = render3D();
  label(q, 'punch', [
    { s: 'They weren’t winning the fight.', size: 50, fam: SERIF, wt: 400, col: PAL.muted, align: 'left', gap: 30 },
    { s: 'They were somehow *never in it.*', size: 92, fam: SERIF, wt: 500, kw: 600, keyCol: PAL.rust, col: PAL.ink, align: 'left' },
  ], { x: 200, y: 250, at: 'tl' });
  finish(q, 0.12, 0.06);
}

// ---------- the page contract ------------------------------------------------------------------------------------------------------
const FR = { kitchen, hq, result, punch };
window.FRAMES = ['kitchen', 'hq', 'result', 'punch'];
const ready = (async () => { for (const f of ['400 60px EBG', '500 60px EBG', '600 60px EBG', '400 30px InterV', '500 30px InterV', '600 30px InterV']) await document.fonts.load(f); await document.fonts.ready; })();
window.renderFrame = async name => { await ready; CHK.n = 0; CHK.fail = 0; FR[name](); if (CHK.fail) console.error(`${name}: ${CHK.fail} label check failures`); };
