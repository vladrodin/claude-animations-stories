// Style lab round 4 (7 Dec 2026), PRIVATE TEST, variation A "ink_night": a simple black stick figure in a dark, lamp-lit 3D world.
// kitchen : evening kitchen, a slice of cake in reach, the phone glows on the table with the check-in (craving / resisting).
// hq      : inside his head, a dark hangar: the WILLPOWER crew holds a taut rope tied to a post; on the DESIRE side the rope
//           lies coiled on an empty floor under the only bright lamp. Nobody is pulling.
// result  : a charcoal card on a desk under the lamp, cream type, the HIGH self-control series in the one accent.
// punch   : low on the floor at the empty end of the rope, in its pool of light; "They were somehow never in it."
// Machinery copied (not imported) from ../../three_modes: story.js / hq.js (ink edge pass, DOF + haze, grain, sprite cut-out id pass,
// contact shadows), labels_pro.js (label() + fit check, Editorial type: EB Garamond + Inter). Light is three.js lights with real
// shadow maps (a spot in the pendant / the hangar lamp), so pools fall off and objects cast; characters stay flat, unlit sprites.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;

const W = 1920, H = 1080, SS = +(new URLSearchParams(location.search).get('ss') || 2), RW = W * SS, RH = H * SS;
const SERIF = 'EBG, Georgia, serif', SANS = 'InterV, Arial, sans-serif';
const PAL = {
  ink: '#0C0D15',          // the edge line and the figures' black (a blue-black, never pure #000)
  night: '#141625',        // deep indigo-slate base
  cream: '#EDE4D3',        // type, eyes, mouth line
  creamMuted: 'rgba(237,228,211,0.62)',
  amber: '#E3A043',        // THE accent: the phone, the desire lamp, the high series, "never in it"
  rust: '#6E4A30',         // the hero's open work overshirt: a muted rust-ochre (his colour, not the accent)
  rustLit: '#8A6040',
  tee: '#1D1F29', teeRib: '#2E3140',   // the dark tee under it
  coverall: '#2C303C', coverallLit: '#3A3F4D',
  rim: '#8E95C9',          // cool rim on the black heads (window / ambient)
  rimWarm: '#E7B577',
  low: '#6B6862',          // the comparison series on the dark card
  hair: 'rgba(237,228,211,0.22)',
  terra: '#C4532D',        // (label code default for 'hand' marks, unused)
  scrim: 'rgba(14,15,25,0.84)',
};

// ---------- label() + fit check: copied from ../../three_modes/labels_pro/labels_pro.js (lines 22-121, unchanged) ----------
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

// =====================================================================================================================================
// 3D: helpers
// =====================================================================================================================================
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const PI = Math.PI;
function tex(c, rep) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; }
// a mottled, painterly surface texture: base colour, soft blotches, optional extra drawing
function mottle(base, size, seed, amt = 0.10, extra) { const c = mk(size, size), q = c.getContext('2d'), r = rnd(seed); q.fillStyle = base; q.fillRect(0, 0, size, size);
  for (let i = 0; i < 140; i++) { const x = r() * size, y = r() * size, R = size * (0.04 + r() * 0.16), lt = r() < 0.5;
    const g = q.createRadialGradient(x, y, 0, x, y, R); const a = amt * (0.3 + r() * 0.7); g.addColorStop(0, lt ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    q.fillStyle = g; q.fillRect(x - R, y - R, 2 * R, 2 * R); }
  if (extra) extra(q, size, r); return c; }

// one stage = one scene + its lists (meshes for the id/normal passes, sprites, glow-only objects)
function stage(clear) { return { scene: new THREE.Scene(), meshes: [], shadows: [], fx: [], bill: [], clear }; }
let CUR = null;
function lam(color, o = {}) { return new THREE.MeshLambertMaterial({ color: hex(color), map: o.map || null, side: o.side ?? THREE.FrontSide, flatShading: !o.smooth }); }
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot);
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true; m.userData.idg = o.idg; (o.parent || CUR.scene).add(m); if (o.ink !== false) CUR.meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || lam(color, o), pos, o); }
function boxX(x0, x1, y0, y1, z0, z1, color, o = {}) { return box(x1 - x0, y1 - y0, z1 - z0, color, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], o); }
function cyl(r0, r1, h, color, pos, o = {}) { return add(new THREE.CylinderGeometry(r0, r1, h, o.seg ?? 36, 1, !!o.open, o.t0 ?? 0, o.tl ?? 2 * PI), o.mat || lam(color, { smooth: true, ...o }), pos, o); }
function emit(geo, color, pos, o = {}) { return add(geo, new THREE.MeshBasicMaterial({ color: hex(color), map: o.map || null, side: o.side ?? THREE.FrontSide, fog: o.fog ?? true, transparent: !!o.transparent }), pos, { cast: false, recv: false, ...o }); }
function shadowTex() { const c = mk(256, 256), q = c.getContext('2d');
  const g = q.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(6,6,12,0.75)'); g.addColorStop(0.55, 'rgba(6,6,12,0.55)'); g.addColorStop(1, 'rgba(6,6,12,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); }
let SHT = null;
function contactShadow(x, y, z, sx, sz, a = 1) { SHT ??= shadowTex(); const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: SHT, transparent: true, depthWrite: false, opacity: a }));
  m.rotation.set(-PI / 2, 0, 0); m.position.set(x, y + 0.004, z); CUR.scene.add(m); CUR.shadows.push(m); return m; }
function spot(col, I, pos, tgt, ang, pen, o = {}) { const L = new THREE.SpotLight(hex(col), I * PI, o.dist ?? 0, ang, pen, 2); L.position.set(...pos); L.target.position.set(...tgt);
  CUR.scene.add(L, L.target); if (o.shadow) { L.castShadow = true; L.shadow.mapSize.set(2048, 2048); L.shadow.bias = -0.0004; L.shadow.normalBias = 0.01; L.shadow.radius = 4; L.shadow.camera.near = 0.1; L.shadow.camera.far = 30; } return L; }

// ---------- the beam: a faint additive cone under a lamp (colour pass only) ----------
function beam(top, len, ang, col, a) { const c = mk(8, 256), q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0.0)'); q.fillStyle = g; q.fillRect(0, 0, 8, 256);
  const geo = new THREE.CylinderGeometry(0.04, len * Math.tan(ang), len, 64, 1, true); geo.translate(0, -len / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(c), color: hex(col), transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  m.position.set(...top); CUR.scene.add(m); CUR.fx.push(m); return m; }

// =====================================================================================================================================
// the figure: a black stick figure drawn in METRES (y up, feet at 0), deadpan
// =====================================================================================================================================
const LIMB = 0.036, SLEEVE = 0.078;
function stroke(q, pts, lw, col) { q.save(); q.strokeStyle = col; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round'; q.beginPath();
  pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.stroke(); q.restore(); }
function disc(q, x, y, r, col) { q.fillStyle = col; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
// P: { head:[x,y], r, face (-1..1 turn), look:[gx,gy], lid (0..1 covered), lidTilt, mouth ('flat'|'down'|'press'), mouthW,
//      rim:[dx,dy] (toward the light), rimCol, glow {dir:[x,y], col, a}, cloth, clothLit, litSide (-1|1), coverall,
//      neck:[x,y] (torso top centre), hem y, wTop, wBot, armL:[sh, el, hand], armR, legL:[hip, knee, foot], legR, shoes }
// a sleeve: a tube from the shoulder, cut SQUARE at the elbow with a turned-back cuff band (never a round stump)
function sleeve(q, s, e, w, cloth, cuff) { const dx = e[0] - s[0], dy = e[1] - s[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, h = w / 2;
  const p = (t, o) => [e[0] - ux * t + nx * o, e[1] - uy * t + ny * o];
  q.fillStyle = cloth; polyPath(q, [[s[0] + nx * h, s[1] + ny * h], p(0, h * 0.94), p(0, -h * 0.94), [s[0] - nx * h, s[1] - ny * h]]); q.fill(); disc(q, s[0], s[1], h, cloth);
  if (!cuff) return; const c0 = 0.042, cw = h * 1.06;
  q.fillStyle = cuff; polyPath(q, [p(c0, cw), p(-0.004, cw), p(-0.004, -cw), p(c0, -cw)]); q.fill();
  q.strokeStyle = 'rgba(12,13,21,0.65)'; q.lineCap = 'butt'; q.lineWidth = 0.006; q.beginPath(); q.moveTo(...p(c0, cw)); q.lineTo(...p(c0, -cw)); q.stroke();
  q.lineWidth = 0.009; q.beginPath(); q.moveTo(...p(-0.004, cw)); q.lineTo(...p(-0.004, -cw)); q.stroke(); q.lineCap = 'round'; }
function figure(q, P) {
  const ink = PAL.ink, r = P.r ?? 0.15, [hx, hy] = P.head;
  // legs + shoes (behind the torso)
  for (const L of [P.legL, P.legR]) if (L) { stroke(q, L, LIMB * 1.15, ink);
    if (P.shoes !== false) { const [fx, fy] = L[L.length - 1], s = L === P.legL ? -1 : 1; q.save(); q.fillStyle = ink; q.beginPath(); q.ellipse(fx + s * 0.03, fy + 0.03, 0.075, 0.038, 0, 0, 7); q.fill();
      q.strokeStyle = 'rgba(142,149,201,0.45)'; q.lineWidth = 0.008; q.beginPath(); q.moveTo(fx + s * 0.03 - 0.07, fy + 0.006); q.lineTo(fx + s * 0.03 + 0.07, fy + 0.006); q.stroke(); q.restore(); } }
  // torso (the garment): a soft trapezoid, a lit side, collar and seams
  const [nx, ny] = P.neck, hem = P.hem, wt = P.wTop ?? 0.34, wb = P.wBot ?? 0.31, cloth = P.cloth, lit = P.clothLit;
  stroke(q, [[hx, hy - r * 0.8], [nx, ny]], LIMB * 1.1, ink);                                         // neck
  const torso = () => { q.beginPath(); q.moveTo(nx - wt / 2 + 0.03, ny); q.quadraticCurveTo(nx - wt / 2 - 0.01, ny + 0.0, nx - wt / 2 - 0.005, ny - 0.07);
    q.lineTo(nx - wb / 2, hem + 0.02); q.quadraticCurveTo(nx - wb / 2, hem, nx - wb / 2 + 0.03, hem); q.lineTo(nx + wb / 2 - 0.03, hem); q.quadraticCurveTo(nx + wb / 2, hem, nx + wb / 2, hem + 0.02);
    q.lineTo(nx + wt / 2 + 0.005, ny - 0.07); q.quadraticCurveTo(nx + wt / 2 + 0.01, ny, nx + wt / 2 - 0.03, ny); q.closePath(); };
  // sleeves first (upper arms in cloth), so the body overlaps their roots
  const arm = A => { if (!A) return; const [s, e] = A; sleeve(q, s, e, SLEEVE, cloth); };
  arm(P.armL); arm(P.armR);
  torso(); q.fillStyle = cloth; q.fill();
  q.save(); torso(); q.clip(); const ls = P.litSide ?? 1;                                              // the side toward the key light
  q.fillStyle = lit; q.beginPath(); q.rect(ls > 0 ? nx + wt * 0.12 : nx - wt, hem - 0.1, wt * 0.9, ny - hem + 0.2); q.fill();
  if (!P.open) {
    q.strokeStyle = 'rgba(12,13,21,0.55)'; q.lineWidth = 0.007; q.beginPath(); q.moveTo(nx + 0.006, ny - 0.06); q.lineTo(nx + 0.006, hem); q.stroke();               // the placket / zip
    if (P.pockets !== false) for (const s of [-1, 1]) { q.beginPath(); q.moveTo(nx + s * 0.05, ny - 0.13); q.lineTo(nx + s * 0.13, ny - 0.13); q.stroke(); }        // chest pocket flaps
  } else {
    // an OPEN overshirt: the two fronts hang apart over a dark tee; a crew-neck rib at the throat; a button placket on one front
    const op = [[nx - 0.082, ny + 0.02], [nx + 0.082, ny + 0.02], [nx + 0.046, ny - 0.10], [nx + 0.056, hem - 0.02], [nx - 0.05, hem - 0.02], [nx - 0.042, ny - 0.10]];
    q.fillStyle = P.tee ?? PAL.tee; polyPath(q, op); q.fill();
    q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(nx - 0.07, ny + 0.02); q.lineTo(nx - 0.058, ny - 0.006); q.quadraticCurveTo(nx, ny - 0.052, nx + 0.058, ny - 0.006); q.lineTo(nx + 0.07, ny + 0.02); q.closePath(); q.fill();   // the neck in the tee's crew neck
    q.strokeStyle = PAL.teeRib; q.lineWidth = 0.013; q.beginPath(); q.moveTo(nx - 0.062, ny - 0.002); q.quadraticCurveTo(nx, ny - 0.058, nx + 0.062, ny - 0.002); q.stroke();       // the rib
    const pk = s => [[nx + s * 0.046, ny - 0.10], [nx + s * 0.056, hem - 0.02]];
    q.strokeStyle = 'rgba(12,13,21,0.75)'; q.lineWidth = 0.008; for (const s of [-1, 1]) { const [a, b] = pk(s); q.beginPath(); q.moveTo(nx + s * 0.082, ny + 0.02); q.lineTo(...a); q.lineTo(...b); q.stroke(); }   // the front edges
    q.strokeStyle = 'rgba(12,13,21,0.45)'; q.lineWidth = 0.005; q.beginPath(); q.moveTo(nx + 0.072, ny - 0.10); q.lineTo(nx + 0.082, hem - 0.02); q.stroke();     // the placket's stitch line
    for (let y = ny - 0.135; y > hem + 0.04; y -= 0.105) disc(q, nx + 0.063 + (ny - y) * 0.016, y, 0.009, '#2A1C14');                                             // buttons, undone
    for (const s of [-1, 1]) { const x0 = nx + s * 0.085, x1 = nx + s * 0.165, y0 = ny - 0.12, y1 = ny - 0.215;                                                         // patch pockets with flaps
      q.strokeStyle = 'rgba(12,13,21,0.5)'; q.lineWidth = 0.005; q.strokeRect(Math.min(x0, x1), y1, 0.08, y0 - y1);
      q.fillStyle = 'rgba(12,13,21,0.28)'; q.fillRect(Math.min(x0, x1), y0 - 0.028, 0.08, 0.028); }
  }
  q.restore();
  if (!P.open) {
    q.fillStyle = 'rgba(12,13,21,0.55)'; q.beginPath(); q.moveTo(nx - 0.07, ny); q.lineTo(nx, ny - 0.075); q.lineTo(nx + 0.07, ny); q.closePath(); q.fill();       // the collar's open V
    stroke(q, [[nx - 0.085, ny + 0.004], [nx - 0.02, ny - 0.05]], 0.018, lit); stroke(q, [[nx + 0.085, ny + 0.004], [nx + 0.02, ny - 0.05]], 0.018, lit);          // collar points
  } else for (const s of [-1, 1]) {                                                                                                                               // a real shirt collar: two flat flaps over the shoulders
    const fl = [[nx + s * 0.064, ny + 0.026], [nx + s * 0.168, ny + 0.004], [nx + s * 0.118, ny - 0.052], [nx + s * 0.05, ny - 0.112], [nx + s * 0.06, ny - 0.02]];
    q.fillStyle = (s === (P.litSide ?? 1)) ? lit : cloth; polyPath(q, fl); q.fill();
    q.strokeStyle = 'rgba(12,13,21,0.8)'; q.lineWidth = 0.007; q.lineJoin = 'round'; polyPath(q, fl); q.stroke();
    q.strokeStyle = 'rgba(12,13,21,0.4)'; q.lineWidth = 0.004; q.beginPath(); q.moveTo(nx + s * 0.07, ny + 0.012); q.lineTo(nx + s * 0.152, ny - 0.002); q.stroke(); }  // the collar's fold
  // forearms + hands (black), over the body
  for (const A of [P.armL, P.armR]) if (A) { const [s, e, h] = A; stroke(q, [[e[0], e[1]], h], LIMB, ink); sleeve(q, s, e, SLEEVE, cloth, lit);   // squared cuff at the elbow
    if (P.hands !== false) disc(q, h[0], h[1], 0.042, ink); }
  // head: black disc, a thin rim crescent on the light side, optional warm glow from below (the phone)
  disc(q, hx, hy, r, ink);
  q.save(); q.beginPath(); q.arc(hx, hy, r, 0, 7); q.clip();
  const rd = P.rim ?? [-0.6, 0.6], rl = Math.hypot(...rd), rw = r * (P.rimW ?? 0.065);
  const cres = (dx, dy, col, a) => { q.globalAlpha = a; q.fillStyle = col; q.beginPath(); q.arc(hx, hy, r, 0, 7); q.arc(hx - dx, hy - dy, r, 0, 7); q.fill('evenodd'); q.globalAlpha = 1; };
  cres(rd[0] / rl * rw, rd[1] / rl * rw, P.rimCol ?? PAL.rim, 1);
  if (P.glow) { const [gx, gy] = P.glow.dir, gl = Math.hypot(gx, gy), w2 = r * 0.07; cres(gx / gl * w2, gy / gl * w2, P.glow.col, P.glow.a ?? 0.8); }
  // face: two cream almond eyes with half lids, small dark pupils, a thin cream mouth line
  const f = P.face ?? 0, ex = r * 0.40, ey = hy + r * 0.10, ew = r * 0.33, eh = r * 0.24, lid = P.lid ?? 0.45, [gx, gy] = P.look ?? [0, 0];
  for (const s of [-1, 1]) { const cx = hx + f * r * 0.42 + s * ex * (1 - 0.28 * Math.abs(f) * (s === Math.sign(f) ? 1 : -0.6)), w = ew * (1 - 0.25 * Math.abs(f) * (s === -Math.sign(f) ? 1 : 0));
    q.save(); q.beginPath(); q.moveTo(cx - w, ey); q.quadraticCurveTo(cx, ey + eh * 1.7, cx + w, ey); q.quadraticCurveTo(cx, ey - eh * 1.5, cx - w, ey); q.closePath();   // the almond
    q.fillStyle = PAL.cream; q.fill(); q.clip();
    disc(q, cx + gx * w * 0.42, ey + eh * 0.02 + gy * eh * 0.3, eh * 0.5, ink);                                               // pupil, no highlight
    const lt = (P.lidTilt ?? 0) * s, ly = ey + eh * 0.85 - lid * eh * 1.25;                                                     // the lid: a straight-ish edge across the top
    q.fillStyle = ink; q.beginPath(); q.moveTo(cx - w - 0.01, ly - lt * eh); q.lineTo(cx + w + 0.01, ly + lt * eh); q.lineTo(cx + w + 0.01, ey + eh * 2); q.lineTo(cx - w - 0.01, ey + eh * 2); q.closePath(); q.fill();
    q.restore(); }
  const mx = hx + f * r * 0.42, my = hy - r * 0.42, mw = P.mouthW ?? r * 0.24;
  q.save(); q.strokeStyle = PAL.cream; q.lineWidth = r * 0.055; q.lineCap = 'round'; q.beginPath();
  if (P.mouth === 'down') { q.moveTo(mx - mw, my - r * 0.03); q.quadraticCurveTo(mx, my + r * 0.03, mx + mw, my - r * 0.03); }
  else if (P.mouth === 'side') { q.moveTo(mx - mw, my); q.quadraticCurveTo(mx + mw * 0.2, my - r * 0.01, mx + mw, my + r * 0.04); }
  else { q.moveTo(mx - mw, my); q.lineTo(mx + mw, my); }
  q.stroke(); q.restore(); q.restore();
}

// sprite: a flat, unlit, camera-turned plane; size in metres, oxm = the feet's x from the left edge (m)
const PPM = 560, RES = 2.4;
function sprite(wm, hm, oxm, draw, pos) { const c = mk(Math.round(wm * PPM * RES), Math.round(hm * PPM * RES)), q = c.getContext('2d');
  q.setTransform(PPM * RES, 0, 0, -PPM * RES, oxm * PPM * RES, hm * PPM * RES); q.lineJoin = 'round'; q.lineCap = 'round'; draw(q);
  const t = tex(c), g = new THREE.PlaneGeometry(wm, hm); g.translate(wm / 2 - oxm, hm / 2, 0);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide })); m.position.set(...pos); m.userData.sprite = t;
  CUR.scene.add(m); CUR.meshes.push(m); CUR.bill.push(m); return m; }

// =====================================================================================================================================
// KITCHEN, evening
// =====================================================================================================================================
const K = stage(PAL.night), KT = { top: 0.77, z0: -0.75, z1: 0.25 };
const PHONE = v3(0.40, KT.top + 0.012, -0.2), PLATE = v3(-0.40, KT.top, -0.2);
function skyTex() { const c = mk(1024, 768), q = c.getContext('2d'), r = rnd(5), g = q.createLinearGradient(0, 0, 0, 768);
  g.addColorStop(0, '#1A1C36'); g.addColorStop(0.55, '#353456'); g.addColorStop(0.85, '#5B4A66'); g.addColorStop(1, '#6E5468'); q.fillStyle = g; q.fillRect(0, 0, 1024, 768);
  for (let i = 0; i < 14; i++) { const x = i * 78 - 20 + r() * 30, w = 60 + r() * 70, h = 160 + r() * 330, y = 768 - h;   // rooftops, a few lit windows
    q.fillStyle = i % 2 ? '#191A2C' : '#20213A'; q.fillRect(x, y, w, h);
    for (let wy = y + 18; wy < 760; wy += 26) for (let wx = x + 10; wx < x + w - 12; wx += 18) if (r() < 0.16) { q.fillStyle = r() < 0.7 ? 'rgba(227,170,96,0.85)' : 'rgba(200,205,230,0.6)'; q.fillRect(wx, wy, 8, 11); } }
  return c; }
function plankTex() { return mottle('#3B302B', 1024, 11, 0.12, (q, s, r) => { q.strokeStyle = 'rgba(8,8,14,0.5)'; q.lineWidth = 3;
  for (let x = 0; x <= s; x += s / 8) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, s); q.stroke(); for (let k = 0; k < 2; k++) { const y = r() * s; q.beginPath(); q.moveTo(x, y); q.lineTo(x + s / 8, y); q.stroke(); } } }); }
function tileTex() { return mottle('#555867', 512, 13, 0.08, (q, s) => { q.strokeStyle = 'rgba(20,20,30,0.55)'; q.lineWidth = 3;
  for (let y = 0; y <= s; y += s / 8) { q.beginPath(); q.moveTo(0, y); q.lineTo(s, y); q.stroke(); } for (let i = 0; i < 8; i++) for (let x = (i % 2) * s / 8; x <= s; x += s / 4) { q.beginPath(); q.moveTo(x, i * s / 8); q.lineTo(x, (i + 1) * s / 8); q.stroke(); } }); }
function buildKitchen() { CUR = K; const sc = K.scene;
  const floor = add(new THREE.PlaneGeometry(10, 10), lam('#FFFFFF', { map: tex(plankTex(), [3, 3]) }), [0, 0, 0], { rot: [-PI / 2, 0, 0], cast: false });
  const wall = lam('#FFFFFF', { map: tex(mottle('#3A3F52', 512, 3, 0.09), [3, 2]) }), WZ0 = -1.75, WZ1 = -1.65, wx0 = -1.45, wx1 = -0.25, wy0 = 1.0, wy1 = 2.15;
  boxX(-3.5, wx0, 0, 2.9, WZ0, WZ1, 0, { mat: wall, idg: 'wall' }); boxX(wx1, 3.5, 0, 2.9, WZ0, WZ1, 0, { mat: wall, idg: 'wall' });
  boxX(wx0, wx1, 0, wy0, WZ0, WZ1, 0, { mat: wall, idg: 'wall' }); boxX(wx0, wx1, wy1, 2.9, WZ0, WZ1, 0, { mat: wall, idg: 'wall' });
  boxX(-3.5, 3.5, 2.9, 3.0, -1.75, 2, '#2A2D3A');                                                                    // ceiling
  boxX(-3.5, 3.5, 0, 0.1, WZ1, WZ1 + 0.02, '#2B2E3B');                                                               // skirting
  // window: frame, cross bar, sill; the dusk city behind
  const fr = '#2A2D38'; boxX(wx0, wx1, wy0 - 0.04, wy0, -1.78, -1.62, fr); boxX(wx0, wx1, wy1, wy1 + 0.04, -1.78, -1.62, fr);
  boxX(wx0, wx0 + 0.04, wy0, wy1, -1.78, -1.62, fr); boxX(wx1 - 0.04, wx1, wy0, wy1, -1.78, -1.62, fr); boxX((wx0 + wx1) / 2 - 0.02, (wx0 + wx1) / 2 + 0.02, wy0, wy1, -1.73, -1.69, fr);
  boxX(wx0 - 0.06, wx1 + 0.06, wy0 - 0.06, wy0 - 0.02, -1.80, -1.55, '#4A4D5A');
  emit(new THREE.PlaneGeometry(4.4, 3.2), '#FFFFFF', [-0.85, 1.55, -3.2], { map: tex(skyTex()), fog: false, ink: false });
  // counter on the left: base cabinets, worktop, tiles, upper cabinets, a kettle and a cutting board
  const cab = '#3F4454'; boxX(0.85, 3.2, 0.1, 0.88, -1.65, -1.07, cab, { idg: 'base' });
  for (let x = 0.85; x < 3.15; x += 0.58) boxX(x + 0.015, x + 0.565, 0.13, 0.85, -1.07, -1.05, '#454A5B');
  boxX(0.8, 3.25, 0.88, 0.92, -1.66, -1.02, '#6A6762');
  boxX(0.8, 3.25, 0.92, 1.5, -1.65, -1.645, 0, { mat: lam('#FFFFFF', { map: tex(tileTex(), [4, 1]) }) });
  boxX(0.95, 3.2, 1.5, 2.25, -1.65, -1.33, cab, { idg: 'up' }); for (let x = 0.95; x < 3.15; x += 0.56) boxX(x + 0.015, x + 0.545, 1.52, 2.23, -1.33, -1.31, '#454A5B');
  emit(new THREE.BoxGeometry(2.2, 0.015, 0.03), '#FFDDB0', [2.07, 1.493, -1.36], { ink: false });                                  // under-cabinet strip
  { const ul = new THREE.PointLight(hex('#FFC890'), 0.35 * PI, 2.2, 2); ul.intensity = 0.18 * PI; ul.position.set(1.5, 1.4, -1.35); sc.add(ul); }
  cyl(0.085, 0.10, 0.2, '#6E7079', [1.3, 1.02, -1.35]); cyl(0.02, 0.02, 0.05, '#2A2C33', [1.3, 1.145, -1.35]);
  box(0.36, 0.02, 0.25, '#5B4A3B', [1.8, 0.93, -1.35], { rot: [0, -0.12, 0] });
  // a shelf right of the window: jars, a plant
  boxX(-2.75, -1.95, 1.42, 1.45, -1.65, -1.42, '#3C3530');
  [[-2.62, 0.16, '#6E7480'], [-2.42, 0.12, '#5E5A55'], [-2.25, 0.2, '#7C7468']].forEach(([x, h, c]) => cyl(0.06, 0.06, h, c, [x, 1.45 + h / 2, -1.53]));
  cyl(0.07, 0.055, 0.12, '#5A4A40', [-2.05, 1.51, -1.53]); add(new THREE.IcosahedronGeometry(0.12, 0), lam('#3E4A40'), [-2.05, 1.66, -1.53]);
  // the table, its chair, the pendant
  const wood = '#55433A'; boxX(-0.95, 0.95, KT.top - 0.04, KT.top, KT.z0, KT.z1, wood, { idg: 'table' });
  for (const [x, z] of [[-0.88, KT.z0 + 0.07], [0.88, KT.z0 + 0.07], [-0.88, KT.z1 - 0.07], [0.88, KT.z1 - 0.07]]) boxX(x - 0.03, x + 0.03, 0, KT.top - 0.04, z - 0.03, z + 0.03, '#3F322B');
  const ch = '#2C2A2E'; for (const x of [-0.2, 0.2]) boxX(x - 0.022, x + 0.022, 0, 1.02, -1.02, -0.98, ch); boxX(-0.24, 0.24, 0.9, 1.02, -1.02, -0.98, ch); boxX(-0.24, 0.24, 0.44, 0.48, -1.0, -0.6, ch);
  cyl(0.006, 0.006, 1.24, '#15161C', [0, 2.29, -0.28], { cast: false });
  cyl(0.035, 0.22, 0.2, '#2B2D33', [0, 1.6, -0.28], { open: true, side: THREE.DoubleSide, cast: false });
  emit(new THREE.SphereGeometry(0.05, 16, 12), '#FFE9C4', [0, 1.53, -0.28], { ink: false });
  const sl = spot('#FFD9A6', 1.25, [0, 1.56, -0.28], [0, 0, -0.2], 0.95, 0.75, { shadow: true }); sl.shadow.camera.near = 0.05;
  beam([0, 1.56, -0.28], 0.8, 0.95, '#FFD9A6', 0.045);
  // on the table: the cake (the temptation, in reach), a fork laid down, the phone (the check-in), keys, a mug
  cyl(0.15, 0.14, 0.014, '#BDB6AA', [PLATE.x, KT.top + 0.007, PLATE.z]);
  const SL = { t0: 1.05, tl: 0.95, smooth: false, seg: 24 }, sx = PLATE.x - 0.03, sz = PLATE.z - 0.05;
  cyl(0.13, 0.13, 0.09, '#5E3A2C', [sx, KT.top + 0.06, sz], SL);                                                                   // the slice (a wedge), front face lit
  cyl(0.132, 0.132, 0.014, '#2E1B16', [sx, KT.top + 0.112, sz], { ...SL, idg: 'icing' });
  cyl(0.131, 0.131, 0.008, '#D8C7AE', [sx, KT.top + 0.06, sz], { ...SL, idg: 'cream' });
  box(0.012, 0.006, 0.17, '#9A9AA0', [PLATE.x + 0.21, KT.top + 0.004, PLATE.z + 0.02], { rot: [0, 0.25, 0] });
  const ph = new THREE.Group(); ph.position.copy(PHONE); ph.rotation.y = -0.35; sc.add(ph);
  box(0.075, 0.009, 0.155, '#121318', [0, 0, 0], { parent: ph });
  emit(new THREE.PlaneGeometry(0.066, 0.142), '#F4C77E', [0, 0.0052, 0], { rot: [-PI / 2, 0, 0], parent: ph, ink: false });
  const pl = new THREE.PointLight(hex(PAL.amber), 0.05 * PI, 1.2, 2); pl.position.copy(PHONE).add(v3(0, 0.06, 0)); sc.add(pl);
  add(new THREE.TorusGeometry(0.018, 0.004, 8, 20), lam('#8A8A90', { smooth: true }), [0.62, KT.top + 0.004, -0.02], { rot: [-PI / 2, 0, 0] });
  box(0.025, 0.006, 0.05, '#2A2C33', [0.66, KT.top + 0.004, 0.02], { rot: [0, 0.6, 0] });
  cyl(0.045, 0.042, 0.1, '#6F6D6A', [0.72, KT.top + 0.05, -0.52]);
  // light: dim indigo ambient, a cool fill from the window, the warm pendant, the amber phone
  sc.add(new THREE.AmbientLight(hex('#46507A'), 0.7 * PI));
  const dl = new THREE.DirectionalLight(hex('#7F8DC4'), 0.35 * PI); dl.position.set(-1.6, 2.2, -3.0); sc.add(dl);
  // the hero: seated behind the table, one hand at the plate, his head turned to the phone
  const hero = sprite(1.3, 1.5, 0.65, q => figure(q, {
    head: [0.04, 1.195], r: 0.15, face: 0.45, look: [0.75, -0.85], lid: 0.5, lidTilt: 0.12, mouth: 'flat', rim: [-0.25, 1], rimCol: PAL.rimWarm,
    glow: { dir: [0.55, -0.85], col: PAL.amber, a: 0.6 },
    cloth: PAL.rust, clothLit: PAL.rustLit, litSide: -1, open: true, neck: [0, 1.04], hem: 0.5, wTop: 0.36, wBot: 0.33,
    armL: [[-0.15, 1.0], [-0.30, 0.83], [-0.56, 0.795]], armR: [[0.15, 1.0], [0.26, 0.83], [0.40, 0.80]], shoes: false }), [0, 0, -0.5]);
  contactShadow(0, KT.top, -0.52, 0.9, 0.22, 0.55);
}

// =====================================================================================================================================
// HANGAR (inside the head): hq + punch
// =====================================================================================================================================
const G = stage('#0E0F1A'), LAMP = v3(2.6, 3.6, 0.25), COIL = v3(2.6, 0, 0.25), ROPE_Y = 0.98, RR = 0.035;
function concreteTex() { return mottle('#5C5E66', 1024, 21, 0.14, (q, s, r) => { q.strokeStyle = 'rgba(10,10,16,0.55)'; q.lineWidth = 3;
  for (let i = 0; i <= 2; i++) { q.beginPath(); q.moveTo(i * s / 2, 0); q.lineTo(i * s / 2, s); q.stroke(); q.beginPath(); q.moveTo(0, i * s / 2); q.lineTo(s, i * s / 2); q.stroke(); }
  q.lineWidth = 1.5; q.strokeStyle = 'rgba(10,10,16,0.35)'; for (let k = 0; k < 6; k++) { let x = r() * s, y = r() * s; q.beginPath(); q.moveTo(x, y); for (let j = 0; j < 7; j++) { x += (r() - 0.5) * 60; y += (r() - 0.3) * 50; q.lineTo(x, y); } q.stroke(); }
  for (let k = 0; k < 10; k++) { const x = r() * s, y = r() * s, R = 30 + r() * 90, g = q.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, 'rgba(10,10,18,0.18)'); g.addColorStop(1, 'rgba(10,10,18,0)'); q.fillStyle = g; q.fillRect(x - R, y - R, 2 * R, 2 * R); } }); }
function corrTex() { return mottle('#3A3D4A', 512, 23, 0.10, (q, s) => { for (let x = 0; x < s; x += 16) { const g = q.createLinearGradient(x, 0, x + 16, 0); g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(0.5, 'rgba(255,255,255,0.06)'); g.addColorStop(1, 'rgba(0,0,0,0.25)'); q.fillStyle = g; q.fillRect(x, 0, 16, s); } }); }
function ropeTex() { const c = mk(128, 64), q = c.getContext('2d'); q.fillStyle = '#B9AE9A'; q.fillRect(0, 0, 128, 64); q.strokeStyle = 'rgba(40,32,26,0.55)'; q.lineWidth = 7;
  for (let x = -64; x < 192; x += 32) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x + 64, 64); q.stroke(); } return c; }
// the almond windows: from inside the head, the far wall has his two eyes (half-lidded), a dim warm view out
function eyeWinTex() { const c = mk(1024, 512), q = c.getContext('2d'), cx = 512, cy = 270, w = 470, h = 190;
  q.save(); q.beginPath(); q.moveTo(cx - w, cy); q.quadraticCurveTo(cx, cy + h * 1.7, cx + w, cy); q.quadraticCurveTo(cx, cy - h * 1.5, cx - w, cy); q.closePath(); q.clip();
  const g = q.createRadialGradient(cx, cy + 60, 10, cx, cy + 60, 520); g.addColorStop(0, '#6B5A4E'); g.addColorStop(0.6, '#3E3A48'); g.addColorStop(1, '#2A2B3B'); q.fillStyle = g; q.fillRect(0, 0, 1024, 512);
  q.fillStyle = '#121320'; q.beginPath(); q.moveTo(0, 0); q.lineTo(1024, 0); q.lineTo(1024, cy + 6); q.lineTo(0, cy - 6); q.closePath(); q.fill();   // the half lid
  q.restore(); return c; }
const ROPE = { pts: [] };
function buildHangar() { CUR = G; const sc = G.scene; sc.fog = new THREE.Fog(hex('#0E0F1A'), 9, 26);
  add(new THREE.PlaneGeometry(40, 30), lam('#FFFFFF', { map: tex(concreteTex(), [5, 4]) }), [0, 0, -2], { rot: [-PI / 2, 0, 0], cast: false });
  const wallM = lam('#FFFFFF', { map: tex(corrTex(), [8, 3]) });
  add(new THREE.PlaneGeometry(40, 12), wallM, [0, 6, -9], { cast: false }); add(new THREE.PlaneGeometry(30, 12), wallM, [-11, 6, 2], { rot: [0, PI / 2, 0], cast: false });
  for (let x = -12; x <= 12; x += 4) boxX(x - 0.22, x + 0.22, 0, 11, -8.95, -8.5, '#24262F', { idg: 'col' + x });
  for (const y of [7.5, 9.5]) boxX(-14, 14, y, y + 0.35, -8.9, -8.55, '#24262F');
  for (const z of [-5, -1, 3]) boxX(-14, 14, 8.2, 8.6, z - 0.15, z + 0.15, '#1F2129');
  for (const x of [-2.6, 2.6]) add(new THREE.PlaneGeometry(4.0, 2.0), new THREE.MeshBasicMaterial({ map: tex(eyeWinTex()), transparent: true, alphaTest: 0.02, fog: false }), [x, 4.3, -8.45], { cast: false, recv: false, ink: false });
  // a few crates and a drum at the back, so the floor has scale
  boxX(-7.6, -6.4, 0, 1.0, -6.2, -5.2, '#4A4438'); boxX(-7.4, -6.6, 1.0, 1.7, -6.0, -5.3, '#504A3E'); cyl(0.32, 0.32, 0.9, '#3F4652', [6.2, 0.45, -5.6]); boxX(7.0, 8.2, 0, 0.8, -6.8, -5.8, '#4A4438');
  // the anchor: a mooring post on the WILLPOWER side, the rope tied round it
  const B = v3(-4.6, 0, 0); cyl(0.17, 0.2, 0.9, '#5A5D68', [B.x, 0.45, B.z]); cyl(0.24, 0.24, 0.06, '#4C4F5A', [B.x, 0.93, B.z]); cyl(0.24, 0.26, 0.06, '#4C4F5A', [B.x, 0.03, B.z]);
  for (const y of [0.72, 0.8]) add(new THREE.TorusGeometry(0.2, RR, 10, 40), lam('#FFFFFF', { map: tex(ropeTex(), [12, 1]), smooth: true }), [B.x, y, B.z], { rot: [PI / 2, 0, 0], idg: 'rope' });
  // the rope: taut from the post through the crew's hands, then a slack run across the floor into a coil under the lamp
  const P = [v3(-4.4, 0.8, 0.04), v3(-3.7, ROPE_Y - 0.03, 0.04), v3(-3.0, ROPE_Y, 0.04), v3(-2.3, ROPE_Y + 0.01, 0.04), v3(-1.85, ROPE_Y - 0.02, 0.04),
    v3(-1.35, 0.72, 0.06), v3(-0.95, 0.36, 0.1), v3(-0.55, 0.1, 0.16), v3(-0.1, RR, 0.24), v3(0.6, RR, 0.42), v3(1.4, RR, 0.5), v3(2.0, RR, 0.62)];
  // the coil: DROPPED by hand, not wound. Uneven, off-centre loops that overlap and ride over each other, then the tail runs out of the pile to a frayed end.
  const LP = [{ cx: 0.03, cz: 0.02, rx: 0.56, rz: 0.43 }, { cx: -0.10, cz: 0.07, rx: 0.47, rz: 0.37 }, { cx: 0.09, cz: -0.06, rx: 0.51, rz: 0.33 }, { cx: -0.04, cz: 0.10, rx: 0.40, rz: 0.34 }, { cx: 0.05, cz: 0.0, rx: 0.42, rz: 0.36 }];
  const a0 = Math.atan2(0.62 - COIL.z, 2.0 - COIL.x), uEnd = a0 - 0.75 + 3 * 2 * PI, XZ = [];
  for (let u = 0.12; u <= uEnd; u += 0.085) { const f = u / (2 * PI), i = Math.min(LP.length - 2, Math.floor(f)), t = f - i, e = t * t * (3 - 2 * t), A = LP[i], B = LP[i + 1], lp = k => A[k] + (B[k] - A[k]) * e;
    const a = a0 - u, wob = 1 + 0.09 * Math.sin(2 * a + 0.7 * f + 1.3) + 0.05 * Math.sin(3 * a - 1.1 * f), into = Math.min(1, u / 1.4), rx = lp('rx') * wob, rz = lp('rz') * wob;
    const ex = 2.0 + (COIL.x + lp('cx') + Math.cos(a) * rx - 2.0) * into + (1 - into) * (u / 1.4) * 0, ez = 0.62 + (COIL.z + lp('cz') + Math.sin(a) * rz - 0.62) * into; XZ.push([ex, ez]); }
  // the tail: out of the pile, over the loops, an S across the lit floor to the right (in view in hq and punch), ending loose
  const T0 = XZ[XZ.length - 1], TE = [3.4, 0.66], TC = [T0[0] + 0.28, T0[1] - 0.1];
  for (let i = 1; i <= 22; i++) { const t = i / 22, m = 1 - t; XZ.push([m * m * T0[0] + 2 * m * t * TC[0] + t * t * TE[0] + 0.05 * Math.sin(t * PI * 2) , m * m * T0[1] + 2 * m * t * TC[1] + t * t * TE[1]]); }
  // heights: the rope lies on the floor except where it crosses rope dropped before it; there it rides over and drapes back down
  const Y = XZ.map(() => RR), base = P.length;
  for (let i = 0; i < XZ.length; i++) for (let j = 0; j < i - 12; j++) { const d = Math.hypot(XZ[i][0] - XZ[j][0], XZ[i][1] - XZ[j][1]); if (d < 2.3 * RR) Y[i] = Math.max(Y[i], Y[j] + 1.85 * RR * Math.sqrt(1 - (d / (2.3 * RR)) ** 2) + 0.004); }
  const Y2 = Y.map((y, i) => { let m = y; for (let j = Math.max(0, i - 7); j <= Math.min(Y.length - 1, i + 7); j++) m = Math.max(m, Y[j] - Math.abs(i - j) * 0.011); return m; });
  XZ.forEach(([x, z], i) => P.push(v3(x, Y2[i], z)));
  ROPE.pts = P; const curve = new THREE.CatmullRomCurve3(P, false, 'centripetal'), L = curve.getLength();
  add(new THREE.TubeGeometry(curve, 2400, RR, 10, false), lam('#FFFFFF', { map: tex(ropeTex(), [L / 0.09, 1]), smooth: true }), [0, 0, 0], { idg: 'rope' });
  // the frayed end: the lay comes undone into three strands that splay and curl, with a few loose fibres
  const end = P[P.length - 1], pe = P[P.length - 2], dir = new THREE.Vector3().subVectors(end, pe).setY(0).normalize(), side = v3(-dir.z, 0, dir.x);
  add(new THREE.SphereGeometry(RR * 0.98, 12, 8), lam('#B9AE9A', { smooth: true }), [end.x, end.y, end.z], { idg: 'rope' });
  const rf = rnd(31), strandM = lam('#FFFFFF', { map: tex(ropeTex(), [3, 0.5]), smooth: true });
  [-0.95, 0.1, 1.0].forEach((sp, k) => { const len = 0.13 + rf() * 0.05, curl = (k - 1) * 0.5 + (rf() - 0.5) * 0.4, pts = [];
    for (let i = 0; i <= 6; i++) { const t = i / 6, ang = sp * t * 1.2 + curl * t * t, fw = Math.cos(ang), sw = Math.sin(ang);
      pts.push(v3(end.x + (dir.x * fw + side.x * sw) * len * t + side.x * sp * RR * 0.45, end.y + (RR * 0.42 - end.y) * Math.min(1, t * 1.6), end.z + (dir.z * fw + side.z * sw) * len * t + side.z * sp * RR * 0.45)); }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, RR * 0.42 * (1 - 0.0), 8, false), strandM, [0, 0, 0], { idg: 'rope' });
    for (let w = 0; w < 3; w++) { const t0 = 0.55 + rf() * 0.4, a = sp * 1.4 + (rf() - 0.5) * 1.6, l = 0.035 + rf() * 0.05, p0 = pts[Math.round(t0 * 6)];             // loose fibres
      const p1 = v3(p0.x + (dir.x * Math.cos(a) + side.x * Math.sin(a)) * l, 0.006, p0.z + (dir.z * Math.cos(a) + side.z * Math.sin(a)) * l);
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([p0, v3((p0.x + p1.x) / 2, 0.012, (p0.z + p1.z) / 2), p1]), 8, 0.0035, 5, false), lam('#B9AE9A', { smooth: true }), [0, 0, 0], { idg: 'rope', cast: false }); } });
  // the hanging lamp: the only bright light, over the empty end
  cyl(0.008, 0.008, 4.2, '#111218', [LAMP.x, LAMP.y + 2.2, LAMP.z], { cast: false });
  cyl(0.06, 0.5, 0.34, '#2A2C34', [LAMP.x, LAMP.y + 0.02, LAMP.z], { open: true, side: THREE.DoubleSide, cast: false });
  emit(new THREE.SphereGeometry(0.09, 16, 12), '#FFE7BE', [LAMP.x, LAMP.y - 0.09, LAMP.z], { ink: false });
  spot('#FFC985', 38, [LAMP.x, LAMP.y - 0.1, LAMP.z], [COIL.x, 0, COIL.z], 0.36, 0.55, { shadow: true });
  beam([LAMP.x, LAMP.y - 0.12, LAMP.z], LAMP.y - 0.1, 0.36, '#FFC985', 0.06);
  // the crew's side: dim, cool; a soft wash on the back wall so the figures read as silhouettes
  spot('#7D88BD', 16, [-3.0, 6.5, 2.0], [-3.0, 0, -0.2], 0.5, 0.85, { shadow: true });
  spot('#5E6898', 22, [-3.2, 7, -3], [-3.2, 2.5, -9], 0.5, 0.9);
  sc.add(new THREE.AmbientLight(hex('#2B3152'), 0.8 * PI));
  // the crew: three black stick figures in slate coveralls, holding calmly; nobody at the other end
  const hand = (x) => [x, ROPE_Y];
  const crew = [
    { x: -3.75, P: { face: -0.2, look: [-0.2, -0.3], lid: 0.55, mouth: 'flat', hands: [-0.16, 0.06], k: 0.96 } },
    { x: -3.05, P: { face: 0.15, look: [0.1, 0.1], lid: 0.6, mouth: 'flat', hands: [-0.12, 0.1], k: 1.05 } },
    { x: -2.35, P: { face: 0.55, look: [0.9, -0.1], lid: 0.45, lidTilt: 0.1, mouth: 'side', hands: [-0.08, 0.14] } }];
  G.crew = crew.map(({ x, P: p }) => { const [ha, hb] = p.hands;
    const k = p.k ?? 1, m = sprite(1.0, 2.0, 0.5, q => { q.scale(k, k); figure(q, { head: [0, 1.6], r: 0.15, face: p.face, look: p.look, lid: p.lid, lidTilt: p.lidTilt, mouth: p.mouth,
      rim: [-0.5, 0.8], rimCol: PAL.rim, cloth: PAL.coverall, clothLit: PAL.coverallLit, litSide: -1, neck: [0, 1.43], hem: 0.86, wTop: 0.36, wBot: 0.32, pockets: true,
      armL: [[-0.15, 1.38], [-0.12, 1.12], [ha, ROPE_Y / k]], armR: [[0.15, 1.38], [0.16, 1.1], [hb, ROPE_Y / k]],
      legL: [[-0.07, 0.88], [-0.10, 0.46], [-0.14, 0.03]], legR: [[0.07, 0.88], [0.11, 0.46], [0.15, 0.03]] }); }, [x + 0.04, 0, -0.06]);
    contactShadow(x, 0, -0.04, 0.8, 0.35, 0.8);
    // the fists, on a second flat sprite just IN FRONT of the rope, so the grip reads (the body stays behind the rope)
    sprite(1.0, 2.0, 0.5, q => { q.scale(k, k); for (const hx of [ha, hb]) { disc(q, hx, ROPE_Y / k, 0.047, PAL.ink); q.strokeStyle = 'rgba(142,149,201,0.55)'; q.lineWidth = 0.007;
      q.beginPath(); q.arc(hx, ROPE_Y / k, 0.047, 1.9, 3.3); q.stroke(); } }, [x + 0.04, 0, 0.1]);
    return m; });
}

// =====================================================================================================================================
// renderer + passes (story.js / hq.js, with Lambert lights + shadow maps for the colour pass)
// =====================================================================================================================================
const noiseGLSL = `
float hsh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
const cutVS = `varying vec2 vUv; varying vec3 vNv; void main(){ vUv = uv; vNv = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
function prepIds(S) { const IDG = {}, nm = {};
  S.meshes.forEach((m, i) => { const k = m.userData.idg ? (IDG[m.userData.idg] ??= i + 1) : i + 1, col = new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side = m.material.side;
    m.userData.mat = m.material;
    if (m.userData.sprite) { const map = { value: m.userData.sprite };
      m.userData.idMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map, col: { value: col } }, fragmentShader: `uniform sampler2D map; uniform vec3 col; varying vec2 vUv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(col, 1.0); }` });
      m.userData.nMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map }, fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vNv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(normalize(vNv) * 0.5 + 0.5, 1.0); }` }); }
    else { m.userData.idMat = new THREE.MeshBasicMaterial({ color: col, side }); m.userData.nMat = (nm[side] ??= new THREE.MeshNormalMaterial({ side })); } }); }
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 3.0 * SS }, uNear: { value: 0.05 }, uFar: { value: 60 }, uInk: { value: hex(PAL.ink) }, uK: { value: 0.85 } },
  fragmentShader: `uniform sampler2D tC, tId, tN, tD; uniform vec2 uRes; uniform float uR, uNear, uFar, uK; uniform vec3 uInk; varying vec2 vUv;
  ${noiseGLSL}
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  void main(){
    vec2 px = 1.0 / uRes; vec2 wob = (vec2(vnoise(vec3(vUv * 90.0, 1.0)), vnoise(vec3(vUv * 90.0, 7.0))) - 0.5) * 2.0 * px;
    vec2 uv = vUv + wob; vec3 id0 = texture2D(tId, uv).rgb; vec3 n0 = texture2D(tN, uv).rgb * 2.0 - 1.0; float d0 = lin(uv);
    float line = 0.0; float rr = uR * (0.85 + 0.3 * vnoise(vec3(vUv * 40.0, 3.0)));
    for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; vec2 o = vec2(cos(a), sin(a));
      for (int k = 1; k <= 2; k++) { vec2 so = o * rr * float(k) * 0.5 * px;
        vec3 id1 = texture2D(tId, uv + so).rgb; if (distance(id1, id0) > 0.01) line = 1.0;
        if (k == 1) { vec3 n1 = texture2D(tN, uv + so).rgb * 2.0 - 1.0; if (dot(n0, n1) < 0.55) line = max(line, 0.8); }
        if (i < 6) { float da = lin(uv + so), db = lin(uv - so); if (abs(da + db - 2.0 * d0) / d0 > 0.035) line = 1.0; } } }
    vec3 c = texture2D(tC, vUv).rgb; gl_FragColor = vec4(mix(c, uInk, line * uK), 1.0); }` });
const dofMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: inkRT.texture }, tD: { value: nrmRT.depthTexture }, uRes: { value: new THREE.Vector2(RW, RH) },
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uKeep: { value: 0 }, uNear: { value: 0.05 }, uFar: { value: 60 }, uHaze: { value: hex('#141625') }, uHazeK: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tD; uniform vec2 uRes; uniform float uFocus, uRange, uMaxR, uNear, uFar, uHazeK, uKeep; uniform vec3 uHaze; varying vec2 vUv;
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  float coc(vec2 uv){ return clamp((abs(lin(uv) - uFocus) - 0.08) / uRange, 0.0, 1.0); }
  void main(){ float c0 = coc(vUv);
    vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, c0 * uHazeK); gl_FragColor = vec4(col, 1.0); }` });
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 60);
function setCam(pos, tg, fov) { camera.fov = fov; camera.near = 0.05; camera.position.set(...pos); camera.up.set(0, 1, 0); camera.lookAt(...tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
function render3D(S, focus) { const sc = S.scene;
  for (const m of S.bill) { const p = new THREE.Vector3(); m.getWorldPosition(p); m.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); }
  sc.updateMatrixWorld(true);
  S.shadows.forEach(s => s.visible = true); S.fx.forEach(s => s.visible = true);
  R.setRenderTarget(colorRT); R.setClearColor(hex(S.clear)); R.clear(); R.render(sc, camera);
  S.shadows.forEach(s => s.visible = false); S.fx.forEach(s => s.visible = false); const fog = sc.fog; sc.fog = null;
  S.meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(sc, camera);
  S.meshes.forEach(m => m.material = m.userData.nMat); R.setRenderTarget(nrmRT); R.clear(); R.render(sc, camera);
  S.meshes.forEach(m => m.material = m.userData.mat); sc.fog = fog;
  fsQuad.material = inkMat; inkMat.uniforms.uK.value = focus.ink ?? 0.85; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = focus.d; u.uRange.value = focus.range; u.uMaxR.value = focus.maxR * SS; u.uHazeK.value = focus.haze ?? 0; u.uHaze.value = hex(focus.hazeCol ?? '#141625');
  fsQuad.material = dofMat; R.setRenderTarget(null); R.render(fsScene, fsCam); }
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };

// =====================================================================================================================================
// 2D finishing: glows, vignette, grain
// =====================================================================================================================================
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = mk(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 34; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }
function halo(q, x, y, R0, rgb, a0 = 0.6, sx = 1) { q.save(); q.globalCompositeOperation = 'screen'; q.translate(x, y); q.scale(sx, 1);
  const g = q.createRadialGradient(0, 0, 0, 0, 0, R0); g.addColorStop(0, `rgba(${rgb},${a0})`); g.addColorStop(0.25, `rgba(${rgb},${a0 * 0.45})`); g.addColorStop(0.65, `rgba(${rgb},${a0 * 0.08})`); g.addColorStop(1, `rgba(${rgb},0)`);
  q.fillStyle = g; q.beginPath(); q.arc(0, 0, R0, 0, 7); q.fill(); q.restore(); }
function vignette(q, k = 0.55, cx = W / 2, cy = H / 2) { const g = q.createRadialGradient(cx, cy, H * 0.35, cx, cy, W * 0.75); g.addColorStop(0, 'rgba(8,8,16,0)'); g.addColorStop(1, `rgba(8,8,16,${k})`); q.fillStyle = g; q.fillRect(0, 0, W, H); }
function finish(q) { q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.10; q.drawImage(grain(), 0, 0); q.restore(); }
function blit(q) { q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H); q.drawImage(glc, 0, 0, W, H); }
// a sign plate: a dark plate on a thin steel post, square to the camera (2D, over the render)
function plate(q, name, s, at, o = {}) { const [x, y] = at;
  const r = label(q, name, { s, size: o.size ?? 30, wt: 600, kw: 600, ls: 0.2, col: PAL.cream, keyCol: PAL.cream, key: o.key ? 'rule' : undefined, markCol: PAL.amber, kpy: 0.36 },
    { x, y, fill: '#191A24', r: 3, pad: 0.62, kx: 1.35, ky: 0.9 });
  q.save(); q.strokeStyle = 'rgba(237,228,211,0.16)'; q.lineWidth = 1.5; q.strokeRect(r.x0 + 6, r.y0 + 6, r.x1 - r.x0 - 12, r.y1 - r.y0 - 12); q.restore();   // a hairline inset
  return r; }
function post(q, top, base, w) { q.save(); q.fillStyle = '#1C1D26'; q.fillRect(base[0] - w / 2, top, w, base[1] - top); q.fillStyle = 'rgba(142,149,201,0.25)'; q.fillRect(base[0] - w / 2, top, Math.max(1.5, w * 0.22), base[1] - top);
  q.fillStyle = '#15161E'; q.beginPath(); q.ellipse(base[0], base[1], w * 1.6, w * 0.45, 0, 0, 7); q.fill(); q.restore(); }

// =====================================================================================================================================
// frames
// =====================================================================================================================================
const FR = {
  kitchen(q) {
    setCam([0.42, 1.33, 1.5], [0.24, 1.0, -0.5], 38);
    render3D(K, { d: camera.position.distanceTo(v3(0, 1.0, -0.5)), range: 1.6, maxR: 7, ink: 0.8 });
    blit(q);
    const ps = toScreen(PHONE.clone().add(v3(0, 0.01, 0))), bulb = toScreen(v3(0, 1.53, -0.28));
    halo(q, ps[0], ps[1], 170, '227,160,67', 0.38, 1.3); halo(q, bulb[0], bulb[1], 260, '255,214,160', 0.45);
    vignette(q, 0.5, ps[0] * 0.5 + W * 0.25, H * 0.55);
    // the check-in, typeset over the world, with a hairline leader to the phone
    const c = label(q, 'kitchen check-in', [
      { s: 'INTERRUPTED', size: 22, wt: 600, ls: 0.28, col: PAL.creamMuted, align: 'left', gap: 22 },
      { s: 'What are you *craving?*', size: 56, fam: SERIF, wt: 500, kw: 600, col: PAL.cream, keyCol: PAL.amber, align: 'left', gap: 10 },
      { s: 'What are you *resisting?*', size: 56, fam: SERIF, wt: 500, kw: 600, col: PAL.cream, keyCol: PAL.amber, align: 'left' }],
      { at: 'tr', x: 1735, y: 150, fill: PAL.scrim, r: 3, pad: 0.7 });
    q.save(); q.fillStyle = PAL.amber; q.fillRect(c.x0, c.y0, 4, c.y1 - c.y0); q.restore();   // a thin accent edge (a rule, not a block)
    const lx = c.x0 + 60; q.save(); q.strokeStyle = 'rgba(237,228,211,0.55)'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(lx, c.y1); q.lineTo(lx, c.y1 + 30); q.lineTo(ps[0] + 26, ps[1] - 34); q.stroke();
    q.strokeStyle = PAL.amber; q.lineWidth = 2; q.beginPath(); q.arc(ps[0] + 18, ps[1] - 24, 9, 0, 7); q.stroke(); disc(q, ps[0] + 18, ps[1] - 24, 3.5, PAL.amber); q.restore();
    finish(q); },
  hq(q) {
    setCam([0.5, 2.0, 7.4], [-0.45, 1.55, -0.6], 37);
    render3D(G, { d: camera.position.distanceTo(v3(-0.5, 1, 0)), range: 6, maxR: 5, haze: 0.25, hazeCol: '#0E0F1A', ink: 0.75 });
    blit(q);
    const b = toScreen(v3(LAMP.x, LAMP.y - 0.09, LAMP.z)), pool = toScreen(COIL); halo(q, b[0], b[1], 190, '255,214,150', 0.55); halo(q, pool[0], pool[1], 360, '227,160,67', 0.10, 1.8);
    vignette(q, 0.55);
    this.signs(q, 'hq', 34); finish(q); },
  signs(q, nm, size) {
    const dTop = toScreen(v3(1.15, 2.0, -0.7)), dBase = toScreen(v3(1.15, 0, -0.7));
    const pw = Math.max(5, Math.abs(toScreen(v3(1.2, 1, -0.7))[0] - toScreen(v3(1.1, 1, -0.7))[0]));
    post(q, dTop[1], dBase, pw);
    const hc = toScreen(v3(-3.05, 2.75, -0.3)); q.save(); q.strokeStyle = 'rgba(20,21,30,0.95)'; q.lineWidth = 2.5;
    for (const s of [-1, 1]) { q.beginPath(); q.moveTo(hc[0] + s * size * 2.6, hc[1]); q.lineTo(hc[0] + s * size * 2.6, 0); q.stroke(); } q.restore();
    plate(q, nm + ' WILLPOWER', 'WILLPOWER', hc, { size }); plate(q, nm + ' DESIRE', '*DESIRE*', dTop, { size, key: true }); },
  punch(q) {
    setCam([5.0, 0.78, 2.6], [0.5, 0.12, -0.6], 36);
    render3D(G, { d: camera.position.distanceTo(COIL), range: 1.6, maxR: 11, haze: 0.45, hazeCol: '#0E0F1A', ink: 0.75 });
    blit(q);
    const pool = toScreen(COIL); halo(q, pool[0], pool[1] - 40, 420, '227,160,67', 0.12, 1.6);
    vignette(q, 0.7, pool[0], pool[1]);
    const r = label(q, 'punch line', [
      { s: 'They weren’t winning the fight.', size: 54, fam: SERIF, wt: 400, col: PAL.creamMuted, align: 'left', gap: 26 },
      { s: 'They were somehow *never in it.*', size: 82, fam: SERIF, wt: 500, kw: 600, col: PAL.cream, keyCol: PAL.amber, align: 'left' }], { at: 'tl', x: 150, y: 150 });
    q.save(); q.fillStyle = PAL.cream; q.globalAlpha = 0.7; q.fillRect(150, r.ty0 - 34, 70, 2); q.restore();
    finish(q); },
  result(q) {
    // a desk at night under the lamp (top left), a charcoal card square to the camera; cream type, the high series in amber
    q.fillStyle = '#1B1715'; q.fillRect(0, 0, W, H); const r = rnd(31);
    for (let i = 0; i < 26; i++) { const y = i * 44 + r() * 10; q.fillStyle = `rgba(${i % 2 ? '60,46,38' : '40,31,27'},0.5)`; q.fillRect(0, y, W, 18 + r() * 20); }   // walnut grain bands
    const lg = q.createRadialGradient(380, 120, 40, 380, 120, 1500); lg.addColorStop(0, 'rgba(255,205,140,0.42)'); lg.addColorStop(0.35, 'rgba(255,190,120,0.14)'); lg.addColorStop(1, 'rgba(0,0,0,0)');
    q.save(); q.globalCompositeOperation = 'screen'; q.fillStyle = lg; q.fillRect(0, 0, W, H); q.restore();
    // props: a pencil, the phone face down (the check-in is over)
    q.save(); q.translate(1720, 860); q.rotate(-0.5); q.fillStyle = 'rgba(0,0,0,0.45)'; q.fillRect(-150, 10, 300, 22); q.fillStyle = '#121318'; q.beginPath(); q.roundRect(-150, -6, 300, 140, 18); q.fill();
    q.fillStyle = 'rgba(142,149,201,0.18)'; q.fillRect(-144, -2, 288, 4); q.restore();
    q.save(); q.translate(250, 900); q.rotate(0.35); q.fillStyle = 'rgba(0,0,0,0.45)'; q.fillRect(-10, 10, 360, 18); q.fillStyle = '#6E655A'; q.fillRect(0, 0, 340, 16); q.fillStyle = '#3A3530'; q.beginPath(); q.moveTo(340, 0); q.lineTo(380, 8); q.lineTo(340, 16); q.fill(); q.restore();
    const C = { x: 300, y: 90, w: 1320, h: 900 };
    q.save(); q.shadowColor = 'rgba(0,0,0,0.6)'; q.shadowBlur = 50; q.shadowOffsetX = 18; q.shadowOffsetY = 24; q.fillStyle = '#25262D'; q.fillRect(C.x, C.y, C.w, C.h); q.restore();
    const cg = q.createRadialGradient(C.x + 200, C.y, 50, C.x + 200, C.y, 1500); cg.addColorStop(0, 'rgba(255,214,160,0.10)'); cg.addColorStop(1, 'rgba(0,0,0,0.12)'); q.fillStyle = cg; q.fillRect(C.x, C.y, C.w, C.h);
    q.save(); q.globalAlpha = 0.5; q.globalCompositeOperation = 'overlay'; q.drawImage(grain(), C.x, C.y, C.w, C.h, C.x, C.y, C.w, C.h); q.restore();
    const X0 = C.x + 110, X1 = C.x + C.w - 110;
    const t = label(q, 'result title', [
      { s: 'HOFMANN & BAUMEISTER  ·  2012', size: 24, wt: 600, ls: 0.24, col: PAL.amber, align: 'left', gap: 26 },
      { s: 'The people who scored highest\nin self-control reported', size: 58, fam: SERIF, wt: 500, col: PAL.cream, align: 'left', maxW: X1 - X0 }], { at: 'tl', x: X0, y: C.y + 100 });
    const hy = t.ty1 + 42; q.fillStyle = PAL.hair; q.fillRect(X0, hy, X1 - X0, 2);
    const leg = (name, s, col, xr) => { const r2 = label(q, name, { s, size: 24, wt: 500, col: PAL.creamMuted, align: 'left' }, { at: 'tr', x: xr, y: hy + 36 }); q.fillStyle = col; q.fillRect(r2.tx0 - 32, r2.ty0 + 1, 18, 18); return r2; };
    const l2 = leg('legend high', 'High self-control', PAL.amber, X1); leg('legend low', 'Low self-control', PAL.low, l2.tx0 - 70);
    const BX = X0 + 560, BL = X1 - BX; let y = hy + 136;
    [['*weaker* desires', 0.56], ['*less* inner conflict', 0.48], ['*less* resistance', 0.52]].forEach(([s, k], i) => {
      label(q, 'row ' + i, { s, size: 46, fam: SERIF, wt: 400, kw: 600, col: PAL.creamMuted, keyCol: PAL.cream, align: 'left' }, { at: 'tl', x: X0, y: y + 8 });
      q.fillStyle = PAL.low; q.fillRect(BX, y, BL, 26); q.fillStyle = PAL.amber; q.fillRect(BX, y + 36, BL * k, 26); y += 132; });
    q.fillStyle = PAL.hair; q.fillRect(X0, y - 24, X1 - X0, 2);
    label(q, 'result source', { s: 'Source: Hofmann et al., 2012. Bars show the direction of the effect, not measured values.', size: 21, wt: 400, col: 'rgba(237,228,211,0.5)', align: 'left' }, { at: 'tl', x: X0, y: y + 6 });
    vignette(q, 0.45, 600, 300); finish(q); },
};

window.FRAMES = ['kitchen', 'hq', 'result', 'punch'];
const READY = (async () => {
  await Promise.all(['400 60px EBG', '500 60px EBG', '600 60px EBG', '400 30px InterV', '500 30px InterV', '600 30px InterV'].map(f => document.fonts.load(f)));
  await document.fonts.ready; if (!document.fonts.check('500 60px EBG') || !document.fonts.check('500 30px InterV')) console.error('FONT NOT LOADED');
  buildKitchen(); buildHangar(); prepIds(K); prepIds(G); })();
window.renderFrame = async name => { await READY; const c = document.getElementById('c'), q = c.getContext('2d');
  CHK.n = 0; CHK.fail = 0; PANEL = SAFE; FR[name](q); PANEL = null;
  console.log(`${name}: ${CHK.n} labels checked, ${CHK.fail} failures`); return 1; };
