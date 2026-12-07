// Paper Theatre (psychology style lab, style 2, 7 Dec 2026): a cut-paper bedroom diorama before dawn.
// Frame A: the establishing key (high three-quarter, from the right). Frame B: the end key of one push + orbit to the
// sleeper's head, where a little paper brain at an adding machine runs the numbers on a paper tape.
import { THREE, paperMat, enableSoftShadows, PAPER, rng, cv, grain, paperTile, piece, tex, cutCard, bandShape, smooth, makeDOF } from './kit.js';

const W = 1920, H = 1080, SS = 2;
const C = { wall: '#424c99', wallDot: '#5561b3', wainscot: '#2c3479', rail: '#4f5bab', skirt: '#20275e', plank: ['#4d4f8c', '#474984', '#535593'], slab: '#141738',
  frame: '#262d6a', head: '#323b86', headIn: '#40499c', sheet: '#a8b5df', pillow: '#c3cdf0', pillowIn: '#d3dbf6', blanket: '#3d5bb0', blanketDk: '#2f4994', turn: '#b6c3ea',
  stand: '#343c84', standTop: '#444d9c', drawer: '#3c4592', skin: '#efc29c', skinDk: '#c98f72', hair: '#1c1a3c', hairLt: '#2f2c5e', curtain: '#5a6ab6', curtainDk: '#4a59a2',
  amber: '#ffb44a', ink: '#191a46', tape: '#eef0fb', brain: '#f0a6c2', brainDk: '#c97898', machine: '#2e3f8c', machineLt: '#4256a8', key: '#c9d0f3',
  rug: '#2e3672', rugEdge: '#6f80c8', slipper: '#8f9bd8', cloud: '#aab4e6', cloudLt: '#c9d1f4', lamp: '#8d98d2' };

// ---------------------------------------------------------------------------------------------------------------------------
const R3 = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, alpha: false });
R3.setPixelRatio(1); R3.setSize(W * SS, H * SS, false); R3.outputColorSpace = THREE.SRGBColorSpace; R3.toneMapping = THREE.NoToneMapping;
R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.BasicShadowMap;
const dof = makeDOF(R3, W * SS, H * SS);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, W / H, 0.3, 60);
PAPER.leak.value.set('#20235a'); PAPER.transTint.value.set('#a9bcff'); PAPER.trans.value = 0.0;

// sky behind everything (only seen past the diorama's cut edges): deep indigo, darker at the corners
{ const c = cv(64, 512), q = c.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#0a0c26'); g.addColorStop(1, '#13163a'); q.fillStyle = g; q.fillRect(0, 0, 64, 512); scene.background = tex(c); }

// lights: the moon comes in through the window (its shadows draw the window on the floor), a dim cool stage fill from the
// front gives every paper layer its small contact shadow, and the phone is the one warm light
function shadowed(L, target, dir, span = 7.5) { const D = 30; L.position.copy(target).addScaledVector(dir.normalize(), D); L.target.position.copy(target); L.castShadow = true;
  const s = L.shadow; s.mapSize.set(4096, 4096); Object.assign(s.camera, { left: -span, right: span, top: span, bottom: -span, near: D - 14, far: D + 14 }); s.camera.updateProjectionMatrix();
  s.bias = -0.00015; s.normalBias = 0.012; scene.add(L, L.target); return L; }
const moon = shadowed(new THREE.DirectionalLight('#a6b8ff', 8.5), new THREE.Vector3(-1.0, 0, -0.8), new THREE.Vector3(-0.42, 0.78, -1));
const fill = shadowed(new THREE.DirectionalLight('#8f98e6', 1.9), new THREE.Vector3(0.6, 0.8, -1.2), new THREE.Vector3(0.5, 0.9, 0.8));
enableSoftShadows(moon, { softness: 0.035, maxPenumbra: 0.14, minPenumbra: 0.006, sheet: 0.05 });
scene.add(new THREE.HemisphereLight('#5a68c0', '#262a5a', 1.12));
const phoneLight = new THREE.PointLight('#ffad55', 3.2, 6.5, 1.5); scene.add(phoneLight);

// helpers
const tiles = {}; const tile = (col, seed = 3) => (tiles[col + seed] ??= paperTile(col, { seed }));
const mat = (col, rep = [1, 1], seed = 3) => paperMat({ map: tex(tile(col, seed), { rep }) });
function box(w, h, d, col, x, y, z, { rep, seed } = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(col, rep || [Math.max(w, d) / 2, h / 2], seed));
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m; }
function extr(shape, depth, col, { rep = [0.5, 0.5], seed = 3, side = null, segs = 24 } = {}) { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: segs });
  const m = new THREE.Mesh(g, side ? [mat(col, rep, seed), mat(side, rep, seed)] : mat(col, rep, seed)); m.castShadow = m.receiveShadow = true; return m; }
function roundRect(w, h, r, x0 = -w / 2, y0 = 0) { const s = new THREE.Shape(); s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
  s.lineTo(x0 + w, y0 + h - r); s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); s.lineTo(x0 + r, y0 + h); s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); s.lineTo(x0, y0 + r);
  s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; }
const ellipseShape = (rx, ry) => { const s = new THREE.Shape(); s.absellipse(0, 0, rx, ry, 0, Math.PI * 2, false); return s; };

// ---- the room: floor slab, planks, two walls with a window ------------------------------------------------------------------
box(10.6, 0.34, 7.4, C.slab, 1.6, -0.17, 0.45, { rep: [3, 0.2] });
{ const n = 21, pw = 0.5; for (let i = 0; i < n; i++) { const x = -3.6 + i * pw + pw / 2; box(pw - 0.014, 0.03, 7.2, C.plank[i % 3], x, 0.015, 0.4, { rep: [0.25, 3.6], seed: 20 + i }); } }
const WIN = { x0: -2.75, x1: -0.65, y0: 1.55, y1: 3.65 };
{ const s = new THREE.Shape(); s.moveTo(-3.82, 0); s.lineTo(6.8, 0); s.lineTo(6.8, 4.8); s.lineTo(-3.82, 4.8); s.closePath();
  const h = new THREE.Path(); h.moveTo(WIN.x0, WIN.y0); h.lineTo(WIN.x0, WIN.y1); h.lineTo(WIN.x1, WIN.y1); h.lineTo(WIN.x1, WIN.y0); h.closePath(); s.holes.push(h);
  const wallTex = (() => { const c = cv(512, 512), q = c.getContext('2d'); q.fillStyle = C.wall; q.fillRect(0, 0, 512, 512);   // printed wallpaper: small cut diamonds
    q.fillStyle = C.wallDot; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = i * 128 + (j % 2 ? 64 : 0) + 32, y = j * 128 + 64; q.beginPath(); q.moveTo(x, y - 13); q.lineTo(x + 8, y); q.lineTo(x, y + 13); q.lineTo(x - 8, y); q.closePath(); q.fill(); }
    grain(q, 512, 512, { seed: 5 }); return c; })();
  const wm = paperMat({ map: tex(wallTex, { rep: [0.5, 0.5] }) }), g = new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false });
  const m = new THREE.Mesh(g, [wm, mat('#1d2358', [0.5, 0.5])]); m.position.z = -3.22; m.castShadow = m.receiveShadow = true; scene.add(m);
  const lw = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.8, 7.42), [wm, wm, mat('#1d2358'), mat('#1d2358'), wm, wm]); lw.position.set(-3.93, 2.4, 0.49); lw.castShadow = lw.receiveShadow = true;
  lw.material = lw.material.slice(); lw.material[1] = paperMat({ map: tex(wallTex, { rep: [3.7, 2.4] }) }); scene.add(lw); }
// wainscot, rail and skirting (raised paper layers on both walls), interrupted where the bed and nightstand stand doesn't matter: they sit in front
box(10.62, 1.2, 0.025, C.wainscot, 1.49, 0.6, -2.985, { rep: [5, 0.6] }); box(10.62, 0.07, 0.06, C.rail, 1.49, 1.235, -2.97); box(10.62, 0.16, 0.05, C.skirt, 1.49, 0.08, -2.975);
box(0.025, 1.2, 7.0, C.wainscot, -3.807, 0.6, 0.45, { rep: [3.5, 0.6] }); box(0.06, 0.07, 7.0, C.rail, -3.79, 1.235, 0.45); box(0.05, 0.16, 7.0, C.skirt, -3.795, 0.08, 0.45);
// window: trim, sill, mullions, the night outside (backlit paper layers), pleated paper curtains
{ const t = 0.1, d = 0.05, z = -2.975, cx = (WIN.x0 + WIN.x1) / 2, cy = (WIN.y0 + WIN.y1) / 2, ww = WIN.x1 - WIN.x0, wh = WIN.y1 - WIN.y0;
  box(ww + 2 * t, t, d, C.rail, cx, WIN.y1 + t / 2, z); box(t, wh, d, C.rail, WIN.x0 - t / 2, cy, z); box(t, wh, d, C.rail, WIN.x1 + t / 2, cy, z);
  box(ww + 0.42, 0.07, 0.3, C.rail, cx, WIN.y0 - 0.035, -2.9);
  box(0.06, wh, 0.06, C.rail, cx, cy, -3.11); box(ww, 0.06, 0.06, C.rail, cx, cy, -3.11);
  const sky = cv(1024, 1024), q = sky.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 1024);
  g.addColorStop(0, '#0c1238'); g.addColorStop(0.45, '#1b2a68'); g.addColorStop(0.75, '#34508f'); g.addColorStop(1, '#4a6aa6'); q.fillStyle = g; q.fillRect(0, 0, 1024, 1024);
  const Rs = rng(9); for (let i = 0; i < 90; i++) { const x = Rs() * 1024, y = Rs() * 560, r = 0.8 + Rs() * 2.2; q.fillStyle = `rgba(220,228,255,${0.35 + Rs() * 0.5})`; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
  q.fillStyle = '#dfe6ff'; q.beginPath(); q.arc(300, 250, 46, 0, 7); q.fill(); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(322, 236, 42, 0, 7); q.fill(); q.globalCompositeOperation = 'source-over';
  grain(q, 1024, 1024, { seed: 31, fib: 0.05 });
  const skyM = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.6), new THREE.MeshBasicMaterial({ map: tex(sky) })); skyM.position.set(cx, 2.0, -4.3); scene.add(skyM);
  const hills = (col, rim, seed, base, amp, n) => { const c = cv(1024, 512), p = c.getContext('2d'), Rr = rng(seed), path = new Path2D(); path.moveTo(0, 512); let x = 0;
    while (x < 1024) { const w = 60 + Rr() * 120, h = base - Rr() * amp; path.lineTo(x, h); if (n && Rr() < 0.6) { path.lineTo(x + w * 0.5, h - 40 - Rr() * 30); } path.lineTo(x + w, h); x += w; }
    path.lineTo(1024, 512); path.closePath(); p.fillStyle = col; p.fill(path); p.save(); p.clip(path); p.strokeStyle = rim; p.lineWidth = 6; p.stroke(path); p.restore(); grain(p, 1024, 512, { seed }); return c; };
  const l1 = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.6), new THREE.MeshBasicMaterial({ map: tex(hills('#22306c', '#3e5598', 41, 250, 90, true)), alphaTest: 0.5 })); l1.position.set(cx, 0.9, -4.0); scene.add(l1);
  const l2 = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.6), new THREE.MeshBasicMaterial({ map: tex(hills('#141b48', '#2b3a7a', 43, 330, 70, false)), alphaTest: 0.5 })); l2.position.set(cx, 0.5, -3.65); scene.add(l2);
  // curtains: a pleated strip of thin paper each side (the moon shows through them)
  const pleat = (x0, x1, flip) => { const pts = [], n = 9; for (let i = 0; i <= n; i++) pts.push([x0 + (x1 - x0) * i / n, (i % 2 ? 0.09 : 0)]);
    const m = extr(bandShape(pts, 0.012), 2.55, C.curtain, { rep: [1, 1], seed: 51 }); m.rotation.x = -Math.PI / 2; m.position.set(0, 1.25, -2.86); m.material = paperMat({ map: tex(tile(C.curtain, 51), { rep: [1, 1] }), side: THREE.DoubleSide, trans: 0.28 }); scene.add(m); };
  pleat(WIN.x0 - 0.42, WIN.x0 + 0.12); pleat(WIN.x1 - 0.12, WIN.x1 + 0.42);
  box(ww + 1.1, 0.06, 0.06, C.skirt, cx, WIN.y1 + 0.2, -2.85); }

// ---- the bed ----------------------------------------------------------------------------------------------------------------
const BED = { x0: 0.3, x1: 2.3, cx: 1.3 };
box(2.1, 0.37, 3.1, C.frame, BED.cx, 0.365, -1.35, { rep: [1.5, 0.3] });
for (const [x, z] of [[0.33, -2.85], [2.27, -2.85], [0.33, 0.15], [2.27, 0.15]]) box(0.1, 0.18, 0.1, C.frame, x, 0.09, z);
box(2.0, 0.31, 3.03, C.sheet, BED.cx, 0.705, -1.38, { rep: [1.5, 0.3], seed: 61 });
{ const s = new THREE.Shape(); s.moveTo(-1.15, 0); s.lineTo(1.15, 0); s.lineTo(1.15, 1.55); s.quadraticCurveTo(1.15, 1.98, 0, 1.98); s.quadraticCurveTo(-1.15, 1.98, -1.15, 1.55); s.closePath();
  const hb = extr(s, 0.1, C.head, { side: '#1a2056' }); hb.position.set(BED.cx, 0, -3.0); scene.add(hb);
  const s2 = new THREE.Shape(); s2.moveTo(-0.92, 0.95); s2.lineTo(0.92, 0.95); s2.lineTo(0.92, 1.5); s2.quadraticCurveTo(0.92, 1.78, 0, 1.78); s2.quadraticCurveTo(-0.92, 1.78, -0.92, 1.5); s2.closePath();
  const inl = extr(s2, 0.02, C.headIn, { side: '#1a2056' }); inl.position.set(BED.cx, 0, -2.9); scene.add(inl);
  const f = new THREE.Shape(); f.moveTo(-1.12, 0); f.lineTo(1.12, 0); f.lineTo(1.12, 0.85); f.quadraticCurveTo(1.12, 1.05, 0.9, 1.05); f.lineTo(-0.9, 1.05); f.quadraticCurveTo(-1.12, 1.05, -1.12, 0.85); f.closePath();
  const fb = extr(f, 0.09, C.head, { side: '#1a2056' }); fb.position.set(BED.cx, 0, 0.17); scene.add(fb); }
// pillow + the sleeper's head ride one incline (the pillow propped against the headboard): local y up the slope, local z its normal
const INC = new THREE.Group(); INC.position.set(BED.cx, 0.9, -1.86); INC.rotation.x = -(90 - 44) * Math.PI / 180; scene.add(INC);
{ const p = extr(roundRect(1.55, 1.12, 0.22), 0.24, C.pillow, { side: '#9aa6d6', seed: 71 }); p.position.z = -0.27; INC.add(p);
  const p2 = extr(roundRect(1.38, 0.98, 0.18, -0.69, 0.07), 0.02, C.pillowIn, { side: '#9aa6d6', seed: 72 }); p2.position.z = -0.03; INC.add(p2); }

// the sleeper: four cut layers (hair behind, face, fringe, features), 1000 px to a unit
function headLayers() {
  const Wc = 800, Hc = 1000, mk = () => { const c = cv(Wc, Hc); return [c, c.getContext('2d')]; };
  const E = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); return p; };
  const U = (...ps) => { const p = new Path2D(); ps.forEach(a => p.addPath(a)); return p; };
  const [c0, q0] = mk();   // hair spread on the pillow
  const hb = new Path2D(); hb.moveTo(120, 720); hb.bezierCurveTo(40, 520, 80, 190, 400, 120); hb.bezierCurveTo(720, 190, 760, 520, 680, 720); hb.bezierCurveTo(640, 760, 600, 700, 580, 640);
  hb.lineTo(220, 640); hb.bezierCurveTo(200, 700, 160, 760, 120, 720); hb.closePath(); piece(q0, hb, C.hair, { seed: 81, edge: 'rgba(0,0,0,0.5)' });
  q0.save(); q0.clip(hb); q0.strokeStyle = C.hairLt; q0.lineWidth = 7; q0.lineCap = 'round';
  for (const [a, b, c, d, e, f] of [[170, 640, 110, 420, 250, 230], [630, 640, 690, 420, 550, 230], [210, 700, 150, 560, 160, 480], [590, 700, 650, 560, 640, 480]])
    { q0.beginPath(); q0.moveTo(a, b); q0.quadraticCurveTo(c, d, e, f); q0.stroke(); } q0.restore();
  const [c1, q1] = mk();   // face, ears, neck
  const face = U(E(400, 560, 212, 262), E(190, 590, 42, 60), E(610, 590, 42, 60)), neck = new Path2D(); neck.rect(325, 700, 150, 300);
  piece(q1, neck, '#e3b08c', { seed: 82 }); piece(q1, face, C.skin, { seed: 83, edge: 'rgba(120,60,50,0.45)' });
  q1.save(); q1.clip(face);
  for (const [x, y] of [[268, 690], [532, 690]]) { const g = q1.createRadialGradient(x, y, 0, x, y, 70); g.addColorStop(0, 'rgba(225,105,110,0.32)'); g.addColorStop(1, 'rgba(225,105,110,0)'); q1.fillStyle = g; q1.fillRect(x - 80, y - 80, 160, 160); }
  q1.fillStyle = 'rgba(150,80,70,0.35)'; q1.fill(E(190, 592, 18, 30)); q1.fill(E(610, 592, 18, 30)); q1.restore();
  const [c2, q2] = mk();   // fringe: cut locks across the forehead
  const fr = new Path2D(); fr.moveTo(178, 560); fr.bezierCurveTo(150, 330, 250, 230, 400, 226); fr.bezierCurveTo(560, 230, 650, 330, 622, 560);
  fr.lineTo(600, 470); fr.lineTo(560, 420); fr.lineTo(520, 445); fr.lineTo(470, 395); fr.lineTo(420, 430); fr.lineTo(360, 385); fr.lineTo(320, 440); fr.lineTo(268, 405); fr.lineTo(232, 470); fr.lineTo(200, 455); fr.closePath();
  piece(q2, fr, C.hair, { seed: 84, edge: 'rgba(0,0,0,0.5)', shadow: { x: 0, y: 6, b: 10, c: 'rgba(40,20,40,0.35)' } });
  q2.save(); q2.clip(fr); q2.strokeStyle = C.hairLt; q2.lineWidth = 6; q2.lineCap = 'round';
  for (const [x0, y0, x1, y1] of [[300, 260, 330, 400], [400, 240, 410, 400], [500, 260, 480, 400], [230, 330, 250, 440], [570, 330, 560, 430]]) { q2.beginPath(); q2.moveTo(x0, y0); q2.quadraticCurveTo((x0 + x1) / 2 + 12, (y0 + y1) / 2, x1, y1); q2.stroke(); }
  q2.restore();
  const [c3, q3] = mk();   // features: wide-open eyes staring up, worried brows, tight mouth
  for (const s of [-1, 1]) { const ex = 400 + s * 84, ey = 585;
    piece(q3, E(ex, ey, 60, 47), '#f6f6ff', { seed: 85 + s, edge: 'rgba(60,50,110,0.5)', ew: 4, shadow: { x: 0, y: 3, b: 4, c: 'rgba(80,30,40,0.35)' } });
    piece(q3, E(ex - s * 2, ey + 1, 25, 25), C.ink, { seed: 87 + s, edge: null });
    q3.fillStyle = '#ffffff'; q3.beginPath(); q3.arc(ex - s * 2 - 8, ey - 9, 7, 0, 7); q3.fill();
    q3.strokeStyle = C.ink; q3.lineWidth = 9; q3.lineCap = 'round'; q3.beginPath(); q3.ellipse(ex, ey + 2, 62, 50, 0, Math.PI * 1.08, Math.PI * 1.92); q3.stroke();
    q3.strokeStyle = 'rgba(140,80,110,0.55)'; q3.lineWidth = 5; q3.beginPath(); q3.ellipse(ex, ey + 6, 54, 50, 0, Math.PI * 0.22, Math.PI * 0.78); q3.stroke();
    const br = new Path2D(), ox = ex - s * 6;   // brow: inner end raised (worry)
    br.moveTo(ox + s * 62, 512); br.quadraticCurveTo(ox + s * 10, 500, ox - s * 52, 470); br.lineTo(ox - s * 56, 492); br.quadraticCurveTo(ox + s * 10, 522, ox + s * 60, 534); br.closePath();
    piece(q3, br, C.hair, { seed: 89 + s, edge: null, shadow: { x: 0, y: 3, b: 4, c: 'rgba(80,30,40,0.35)' } }); }
  q3.strokeStyle = C.skinDk; q3.lineWidth = 7; q3.lineCap = 'round'; q3.beginPath(); q3.moveTo(392, 640); q3.quadraticCurveTo(380, 676, 404, 680); q3.stroke();
  q3.strokeStyle = C.ink; q3.lineWidth = 8; q3.beginPath(); q3.moveTo(362, 748); q3.quadraticCurveTo(381, 738, 400, 747); q3.quadraticCurveTo(419, 756, 438, 745); q3.stroke();
  return [c0, c1, c2, c3];
}
const HEAD = new THREE.Group(); HEAD.position.y = 0.1; INC.add(HEAD);
headLayers().forEach((c, i) => { const m = cutCard(c, 0.8, 1.0, { glow: 0.12 }); m.position.set(0, 0.0, 0.012 + i * 0.014); HEAD.add(m); });

// blanket: one thick folded sheet over the body (a ridge where the body is), a pale sheet turned down over its top edge
{ const prof = smooth([[0.19, 0.42], [0.2, 0.8], [0.25, 0.93], [0.45, 0.99], [0.85, 1.02], [1.08, 1.08], [1.3, 1.12], [1.52, 1.08], [1.75, 1.02], [2.15, 0.99], [2.35, 0.93], [2.4, 0.8], [2.41, 0.42]], 5);
  const z0 = -1.93, z1 = 0.1, bl = extr(bandShape(prof, 0.035), z1 - z0, C.blanket, { rep: [0.5, 0.5], seed: 91, side: C.blanketDk }); bl.position.z = z0; scene.add(bl);
  const capS = new THREE.Shape(); prof.forEach(([x, y], i) => (i ? capS.lineTo(x, y) : capS.moveTo(x, y))); capS.closePath();
  const cap = extr(capS, 0.035, C.blanketDk, { seed: 92 }); cap.position.z = z1 - 0.035; scene.add(cap);
  const out = prof.map(([x, y], i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [x - (dy / L) * 0.022, y + (dx / L) * 0.022]; })
    .filter(([, y]) => y > 0.6);
  const tm = extr(bandShape(out, 0.018), 0.36, C.turn, { rep: [0.5, 0.5], seed: 93, side: '#8e9bcc' }); tm.position.z = z0 - 0.02; scene.add(tm);
  // a stitched hem line printed along the turn-down
  const hem = cv(1024, 64), hq = hem.getContext('2d'); hq.strokeStyle = 'rgba(40,50,110,0.5)'; hq.lineWidth = 6; hq.setLineDash([22, 16]); hq.beginPath(); hq.moveTo(0, 32); hq.lineTo(1024, 32); hq.stroke(); }

// ---- nightstand, lamp (off), the phone (the one warm light) ---------------------------------------------------------------
box(0.9, 0.84, 0.66, C.stand, -0.35, 0.42, -2.63, { rep: [0.5, 0.5] });
box(0.98, 0.06, 0.72, C.standTop, -0.35, 0.87, -2.62);
box(0.74, 0.3, 0.02, C.drawer, -0.35, 0.62, -2.29); box(0.74, 0.26, 0.02, C.drawer, -0.35, 0.25, -2.29);
for (const y of [0.62, 0.25]) { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 16), mat(C.rail)); k.rotation.x = Math.PI / 2; k.position.set(-0.35, y, -2.26); k.castShadow = true; scene.add(k); }
{ const L = new THREE.Group(); L.position.set(-0.62, 0.9, -2.8); scene.add(L);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 28), mat(C.standTop)); b.position.y = 0.025; const st = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.4, 10), mat(C.rail)); st.position.y = 0.25;
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 0.3, 32, 1, true), paperMat({ map: tex(tile(C.lamp, 111)), side: THREE.DoubleSide, trans: 0.4 })); sh.position.y = 0.52;
  for (const m of [b, st, sh]) { m.castShadow = m.receiveShadow = true; L.add(m); } }
const PHONE = new THREE.Group(); PHONE.position.set(-0.17, 0.9, -2.5); PHONE.rotation.y = 0.42; scene.add(PHONE);
{ // a small paper easel the phone leans on
  const st = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.16), mat(C.rail)); st.position.set(0, 0.015, -0.02); st.castShadow = st.receiveShadow = true; PHONE.add(st);
  const tilt = new THREE.Group(); tilt.position.set(0, 0.03, 0.03); tilt.rotation.x = -0.36; PHONE.add(tilt);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.56, 0.03), mat('#14163a')); body.position.set(0, 0.28, -0.015); body.castShadow = true; tilt.add(body);
  const c = cv(540, 1000), q = c.getContext('2d'), g = q.createRadialGradient(270, 420, 40, 270, 500, 620);
  g.addColorStop(0, '#fff0c8'); g.addColorStop(0.5, '#ffc368'); g.addColorStop(1, '#ff9a3a'); q.fillStyle = g; q.fillRect(0, 0, 540, 1000);
  q.fillStyle = '#2a1640'; q.textAlign = 'center'; q.font = '236px Anton'; q.strokeStyle = '#2a1640'; q.lineWidth = 9; q.lineJoin = 'round'; q.strokeText('6:00', 270, 540); q.fillText('6:00', 270, 540);
  q.font = '84px Anton'; q.fillText('ALARM', 270, 680);
  q.fillStyle = 'rgba(58,35,80,0.85)'; q.beginPath(); q.roundRect(110, 820, 320, 80, 40); q.fill(); q.fillStyle = '#ffe2a6'; q.beginPath(); q.arc(150, 860, 28, 0, 7); q.fill();
  // bell
  q.fillStyle = '#3a2350'; q.beginPath(); q.moveTo(230, 200); q.quadraticCurveTo(230, 100, 270, 90); q.quadraticCurveTo(310, 100, 310, 200); q.lineTo(322, 220); q.lineTo(218, 220); q.closePath(); q.fill(); q.beginPath(); q.arc(270, 232, 14, 0, 7); q.fill();
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.5), new THREE.MeshBasicMaterial({ map: tex(c) })); scr.position.set(0, 0.28, 0.0015); tilt.add(scr);
  // buzz marks: little amber paper arcs either side
  for (const s of [-1, 1]) for (const k of [0, 1]) { const r = 0.09 + k * 0.07, a = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.022, 24, 1, s > 0 ? -0.55 : Math.PI - 0.55, 1.1), new THREE.MeshBasicMaterial({ color: '#ffbf5e', side: THREE.DoubleSide }));
    a.position.set(s * 0.165, 0.3, 0.004); tilt.add(a); (PHONE.userData.buzz ??= []).push(a); }
  PHONE.userData.screen = scr; }
PHONE.updateMatrixWorld(true); phoneLight.position.copy(PHONE.userData.screen.getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(0.12, 0.1, 0.25));

// a paper wall calendar on the left wall: one day circled and crossed out again (the thing you swore you'd start)
{ const c = cv(420, 560), q = c.getContext('2d'), p = new Path2D(); p.moveTo(12, 16); p.lineTo(408, 8); p.lineTo(412, 548); p.lineTo(8, 552); p.closePath();
  piece(q, p, '#c3cbef', { seed: 131, edge: 'rgba(30,40,100,0.5)', ew: 8 });
  const hd = new Path2D(); hd.rect(14, 60, 392, 92); piece(q, hd, '#6f7ec0', { seed: 132, edge: null });
  q.fillStyle = '#2a3270'; for (const x of [90, 210, 330]) { q.beginPath(); q.arc(x, 36, 12, 0, 7); q.fill(); }
  q.strokeStyle = 'rgba(40,48,110,0.55)'; q.lineWidth = 4; for (let i = 0; i <= 5; i++) { q.beginPath(); q.moveTo(40 + i * 68, 180); q.lineTo(40 + i * 68, 520); q.stroke(); }
  for (let j = 0; j <= 5; j++) { q.beginPath(); q.moveTo(40, 180 + j * 68); q.lineTo(380, 180 + j * 68); q.stroke(); }
  q.strokeStyle = '#d0587e'; q.lineWidth = 10; q.lineCap = 'round'; q.beginPath(); q.ellipse(176, 282, 44, 38, -0.2, 0, Math.PI * 2); q.stroke();
  q.lineWidth = 8; for (const k of [0, 1]) { const x = 40 + (3 + k) * 68; q.beginPath(); q.moveTo(x + 14, 248); q.lineTo(x + 54, 302); q.moveTo(x + 54, 248); q.lineTo(x + 14, 302); q.stroke(); }
  grain(q, 420, 560, { seed: 133 });
  const card = cutCard(c, 0.6, 0.8); card.rotation.y = Math.PI / 2; card.rotation.x = 0; card.position.set(-3.805, 1.75, -1.7); scene.add(card); }

// ---- floor things: rug, slippers (the cold floor), a picture on the wall --------------------------------------------------
{ // a long paper runner beside the bed (rectangular, so the slippers on it can't read as a face), cut border + stripes
  const rug = new THREE.Group(); rug.position.set(-0.85, 0.03, -0.45); rug.rotation.y = -0.05; scene.add(rug);
  const lay = (w, h, r, col, y, seed) => { const m = extr(roundRect(w, h, r, -w / 2, -h / 2), 0.012, col, { seed }); m.rotation.x = -Math.PI / 2; m.position.y = y; rug.add(m); return m; };
  lay(1.3, 2.3, 0.05, C.rug, 0, 121); lay(1.16, 2.16, 0.04, C.rugEdge, 0.014, 122); lay(1.08, 2.08, 0.035, C.rug, 0.028, 123);
  for (const z of [-0.78, 0.78]) { const st = extr(roundRect(1.08, 0.07, 0.02, -0.54, -0.035), 0.008, C.rugEdge, { seed: 128 }); st.rotation.x = -Math.PI / 2; st.position.set(0, 0.042, z); rug.add(st); }
  // slippers: a footprint sole, a dark lining at the heel, a puffy toe cap with a pale cuff (toes pointing out, ready to step into)
  const foot = () => { const s = new THREE.Shape(); s.moveTo(0, -0.15); s.bezierCurveTo(0.058, -0.15, 0.062, -0.08, 0.056, -0.02); s.bezierCurveTo(0.05, 0.05, 0.075, 0.1, 0.06, 0.135);
    s.bezierCurveTo(0.045, 0.165, -0.045, 0.165, -0.06, 0.135); s.bezierCurveTo(-0.075, 0.1, -0.05, 0.05, -0.056, -0.02); s.bezierCurveTo(-0.062, -0.08, -0.058, -0.15, 0, -0.15); return s; };
  const sl = (x, z, a) => { const G = new THREE.Group(); G.position.set(x, 0.04, z); G.rotation.y = a; G.scale.setScalar(1.75); rug.add(G);
    const flat = (shape, d, col, y, side, seed) => { const m = extr(shape, d, col, { seed, side }); m.rotation.x = -Math.PI / 2; m.position.y = y; G.add(m); return m; };
    flat(foot(), 0.026, '#cfd5f4', 0, '#7280c2', 124);                                                              // sole
    const lin = new THREE.Shape(); lin.absellipse(0, -0.055, 0.04, 0.075, 0, Math.PI * 2, false); flat(lin, 0.004, '#262b66', 0.026, null, 125);   // the opening
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat('#b7a6e6', [0.3, 0.3], 126));      // toe cap
    cap.scale.set(0.066, 0.055, 0.1); cap.position.set(0, 0.026, -0.055); cap.castShadow = cap.receiveShadow = true; G.add(cap);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.017, 8, 24, Math.PI), mat('#eef0fc', [0.2, 0.2], 127)); cuff.rotation.x = -0.95; cuff.scale.set(1.08, 0.95, 0.9);
    cuff.position.set(0, 0.026, 0.035); cuff.castShadow = true; G.add(cuff); };
  sl(0.12, 0.3, 2.25); sl(0.38, 0.56, 2.5); }
{
  { const nc = cv(400, 500), nq = nc.getContext('2d'), np = new Path2D(); np.moveTo(20, 30); np.lineTo(380, 14); np.lineTo(390, 480); np.lineTo(14, 490); np.closePath();
    piece(nq, np, '#6f7ec0', { seed: 127, edge: 'rgba(30,40,100,0.5)', ew: 8 }); nq.strokeStyle = 'rgba(30,35,90,0.55)'; nq.lineWidth = 9; nq.lineCap = 'round';
    nq.strokeRect(60, 110, 50, 50); for (const [y, w] of [[140, 230], [250, 280], [330, 240], [410, 200]]) { nq.beginPath(); nq.moveTo(y === 140 ? 140 : 60, y); nq.lineTo((y === 140 ? 140 : 60) + w * (y === 140 ? 0.8 : 1), y); nq.stroke(); }
    nq.fillStyle = '#d7defa'; nq.beginPath(); nq.arc(200, 40, 18, 0, 7); nq.fill();
    const note = cutCard(nc, 0.42, 0.52); note.position.set(-0.12, 2.3, -2.965); note.rotation.z = 0.05; scene.add(note); }
  const pf = box(0.92, 0.72, 0.05, C.rail, 3.45, 2.45, -2.96); const pc = cv(512, 400), pq = pc.getContext('2d'); pq.fillStyle = '#1c2459'; pq.fillRect(0, 0, 512, 400);
  pq.fillStyle = '#7f8fd0'; pq.beginPath(); pq.arc(360, 120, 46, 0, 7); pq.fill(); pq.fillStyle = '#34428a'; pq.beginPath(); pq.moveTo(0, 400); pq.lineTo(0, 260); pq.lineTo(150, 150); pq.lineTo(300, 290); pq.lineTo(400, 220); pq.lineTo(512, 300); pq.lineTo(512, 400); pq.fill();
  grain(pq, 512, 400, { seed: 126 }); const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.56), paperMat({ map: tex(pc) })); pic.position.set(3.45, 2.45, -2.932); pic.receiveShadow = true; scene.add(pic); }

// ---- the cue (frame B): a paper cloud on threads, a little brain cranking an adding machine, the tape it prints ------------
const CUE = new THREE.Group(); scene.add(CUE);
function cutText(q, str, x, y, size, { align = 'left', color = C.ink, seed = 1 } = {}) { const R = rng(seed); q.font = `${size}px Anton`; let w = 0; const ws = [...str].map(ch => q.measureText(ch).width + size * 0.03);
  w = ws.reduce((a, b) => a + b, 0); let cx = align === 'right' ? x - w : align === 'center' ? x - w / 2 : x;
  [...str].forEach((ch, i) => { q.save(); q.translate(cx + ws[i] / 2, y + (R() - 0.5) * size * 0.04); q.rotate((R() - 0.5) * 0.06); q.shadowColor = 'rgba(15,15,50,0.4)'; q.shadowOffsetY = size * 0.025; q.shadowBlur = size * 0.03;
    q.fillStyle = color; q.textAlign = 'center'; q.fillText(ch, 0, 0); q.restore(); cx += ws[i]; }); return w; }
function minus(q, x, y, size, color = C.ink) { q.save(); q.shadowColor = 'rgba(15,15,50,0.4)'; q.shadowOffsetY = size * 0.025; q.shadowBlur = size * 0.03; q.fillStyle = color; q.fillRect(x, y - size * 0.36, size * 0.34, size * 0.1); q.restore(); }
function tapeCanvas() { const Wc = 1280, Hc = 2200, c = cv(Wc, Hc), q = c.getContext('2d'); q.fillStyle = C.tape; q.fillRect(0, 0, Wc, Hc); grain(q, Wc, Hc, { seed: 141, fib: 0.05, mott: 0.04 });
  q.fillStyle = 'rgba(60,70,140,0.10)'; for (let y = 380; y < Hc; y += 24) q.fillRect(0, y, Wc, 2);   // faint ruled feed lines
  const rows = [['COLD FLOOR', '3'], ['LONG DAY', '5'], ['THAT THING', '8']], size = 172;
  rows.forEach(([t, n], i) => { const y = 790 + i * 280; cutText(q, t, 90, y, size, { seed: 150 + i }); const nw = cutText(q, n, Wc - 90, y, size, { align: 'right', seed: 160 + i }); minus(q, Wc - 90 - nw - size * 0.42, y, size); });
  q.fillStyle = C.ink; q.fillRect(90, 1480, Wc - 180, 12); q.fillRect(90, 1510, Wc - 180, 12);
  q.save(); q.shadowColor = 'rgba(15,15,50,0.45)'; q.shadowOffsetY = 8; q.shadowBlur = 10; q.translate(Wc / 2, 1730); q.rotate(-0.025);
  const lab = cv(1140, 330), lq = lab.getContext('2d'), lp = new Path2D(); lp.roundRect(10, 10, 1120, 310, 26); piece(lq, lp, C.amber, { seed: 171, edge: 'rgba(160,70,0,0.55)', ew: 8 }); q.drawImage(lab, -570, -165); q.restore();
  q.save(); q.translate(Wc / 2, 1730); q.rotate(-0.025); cutText(q, 'STAY IN BED', 0, 74, 205, { align: 'center', seed: 181 }); q.restore();
  return c; }
function cloudCanvas(front) { const Wc = 1800, Hc = 700, c = cv(Wc, Hc), q = c.getContext('2d'), p = new Path2D();
  const bumps = front ? [[170, 560, 120], [330, 600, 110], [1470, 600, 110], [1630, 560, 120]]
    : [[200, 430, 150], [420, 300, 190], [740, 230, 220], [1080, 250, 215], [1380, 320, 190], [1600, 440, 150], [1400, 540, 150], [1100, 570, 140], [800, 575, 140], [500, 560, 150], [280, 520, 140]];
  for (const [x, y, r] of bumps) { p.moveTo(x + r, y); p.ellipse(x, y, r, r * 0.86, 0, 0, Math.PI * 2); }
  if (!front) { p.moveTo(250, 300); p.rect(250, 300, 1300, 300); }
  piece(q, p, front ? C.cloudLt : C.cloud, { seed: front ? 191 : 192, edge: 'rgba(40,50,120,0.55)', ew: 10 }); return c; }
function machineCanvas() { const Wc = 1000, Hc = 560, c = cv(Wc, Hc), q = c.getContext('2d');
  const body = new Path2D(); body.moveTo(70, 540); body.lineTo(120, 150); body.quadraticCurveTo(125, 120, 160, 120); body.lineTo(840, 120); body.quadraticCurveTo(875, 120, 880, 150); body.lineTo(930, 540); body.closePath();
  piece(q, body, C.machine, { seed: 201, edge: 'rgba(5,5,30,0.6)', ew: 8 });
  const top = new Path2D(); top.roundRect(145, 136, 710, 78, 18); piece(q, top, C.machineLt, { seed: 202, edge: null, shadow: { x: 0, y: 4, b: 6 } });
  q.fillStyle = '#0e1130'; q.beginPath(); q.roundRect(170, 160, 660, 24, 12); q.fill();   // the slot the tape feeds out of
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const k = new Path2D(); k.ellipse(225 + i * 110, 295 + j * 80, 38, 28, 0, 0, Math.PI * 2); piece(q, k, C.key, { seed: 210 + i + j * 6, edge: 'rgba(40,40,100,0.5)', ew: 5, shadow: { x: 0, y: 6, b: 4, c: 'rgba(0,0,20,0.55)' } }); }
  return c; }
function brainCanvas() { const Wc = 820, Hc = 660, c = cv(Wc, Hc), q = c.getContext('2d'); q.translate(60, 0);   // 60 px of room on the left for the crank's motion marks
  // arm to the crank (drawn first, behind the brain) and the crank itself on the machine's side
  // motion marks: two cut-paper swooshes riding round the crank's pivot over the hand, an arrowhead on the outer one
  for (const [r, w] of [[168, 16], [204, 12]]) { q.save(); q.shadowColor = 'rgba(0,0,30,0.45)'; q.shadowOffsetY = 4; q.shadowBlur = 5; q.strokeStyle = C.cloudLt; q.lineWidth = w; q.lineCap = 'round';
    q.beginPath(); q.arc(30, 340, r, -1.72, -0.98); q.stroke(); q.restore(); }
  { const a = -0.98, r = 204, x = 30 + r * Math.cos(a), y = 340 + r * Math.sin(a); q.save(); q.translate(x, y); q.rotate(a + Math.PI / 2); q.shadowColor = 'rgba(0,0,30,0.45)'; q.shadowOffsetY = 4; q.shadowBlur = 5;
    q.fillStyle = C.cloudLt; q.beginPath(); q.moveTo(22, 0); q.lineTo(-14, -20); q.lineTo(-14, 20); q.closePath(); q.fill(); q.restore(); }
  q.lineCap = 'round'; q.strokeStyle = '#1a1d50'; q.lineWidth = 30; q.beginPath(); q.moveTo(30, 340); q.lineTo(120, 250); q.stroke(); q.fillStyle = '#4256a8'; q.beginPath(); q.arc(30, 340, 32, 0, 7); q.fill(); q.fillStyle = '#1a1d50'; q.beginPath(); q.arc(30, 340, 13, 0, 7); q.fill();
  q.strokeStyle = C.brainDk; q.lineWidth = 42; q.beginPath(); q.moveTo(300, 420); q.quadraticCurveTo(190, 360, 130, 262); q.stroke();
  const b = new Path2D(); for (const [x, y, r] of [[330, 240, 150], [470, 210, 150], [590, 290, 125], [560, 410, 125], [380, 400, 150], [270, 340, 120]]) b.ellipse(x, y, r, r * 0.92, 0, 0, Math.PI * 2);
  piece(q, b, C.brain, { seed: 221, edge: 'rgba(140,50,90,0.55)', ew: 8, shadow: { x: 0, y: 6, b: 8 } });
  q.save(); q.clip(b); q.strokeStyle = C.brainDk; q.lineWidth = 14; q.lineCap = 'round';
  for (const s of [[[300, 150], [360, 210], [300, 260], [370, 300]], [[470, 90], [440, 160], [520, 200], [480, 250]], [[600, 190], [560, 250], [640, 300]], [[600, 380], [530, 420], [600, 470]], [[230, 300], [280, 380], [230, 430]], [[420, 150], [400, 120]]])
    { q.beginPath(); q.moveTo(...s[0]); for (let i = 1; i < s.length; i++) { const [x0, y0] = s[i - 1], [x1, y1] = s[i]; q.quadraticCurveTo(x0 + (x1 - x0) * 0.5 + 25, y0 + (y1 - y0) * 0.5, x1, y1); } q.stroke(); }
  q.restore();
  // a mitten hand on the crank knob, then the knob in its fist
  const hand = new Path2D(); hand.ellipse(128, 252, 52, 44, -0.5, 0, Math.PI * 2); hand.ellipse(96, 222, 18, 25, -0.9, 0, Math.PI * 2); piece(q, hand, C.brain, { seed: 222, edge: 'rgba(140,50,90,0.6)', ew: 6, shadow: { x: 0, y: 4, b: 5 } });
  q.strokeStyle = 'rgba(140,50,90,0.6)'; q.lineWidth = 5; q.beginPath(); q.moveTo(120, 238); q.lineTo(150, 262); q.moveTo(110, 252); q.lineTo(140, 276); q.stroke();
  // eyes: busy, looking at the tape (up and left); brows set; a small determined mouth
  for (const [x, y, r] of [[420, 300, 50], [530, 296, 46]]) { piece(q, (() => { const p = new Path2D(); p.ellipse(x, y, r, r * 1.08, 0, 0, Math.PI * 2); return p; })(), '#fbfbff', { seed: 223, edge: 'rgba(60,40,90,0.5)', ew: 4, shadow: { x: 0, y: 3, b: 4 } });
    q.fillStyle = C.ink; q.beginPath(); q.arc(x - 16, y - 14, r * 0.46, 0, 7); q.fill(); q.fillStyle = '#fff'; q.beginPath(); q.arc(x - 24, y - 24, 6, 0, 7); q.fill(); }
  q.strokeStyle = C.ink; q.lineWidth = 12; q.lineCap = 'round'; q.beginPath(); q.moveTo(372, 232); q.lineTo(452, 244); q.moveTo(498, 242); q.lineTo(572, 228); q.stroke();
  q.lineWidth = 9; q.beginPath(); q.moveTo(448, 388); q.quadraticCurveTo(475, 380, 500, 386); q.stroke();
  // little legs and feet standing in the cloud
  q.strokeStyle = C.brainDk; q.lineWidth = 20; q.beginPath(); q.moveTo(420, 520); q.lineTo(410, 610); q.moveTo(530, 515); q.lineTo(545, 610); q.stroke();
  return c; }
// tape geometry: flat where it reads, rolling back on itself at the top (paper memory)
function tapeGeo(w, h, curl = 0.34, R = 0.085) { const g = new THREE.PlaneGeometry(w, h, 1, 90); g.translate(0, h / 2, 0); const p = g.attributes.position, vc = h - curl;
  for (let i = 0; i < p.count; i++) { const v = p.getY(i); if (v <= vc) p.setXYZ(i, p.getX(i), v, 0.012 * Math.sin(v * 7)); else { const th = (v - vc) / R; p.setXYZ(i, p.getX(i), vc + R * Math.sin(th), 0.012 * Math.sin(vc * 7) + R * (1 - Math.cos(th))); } }
  g.computeVertexNormals(); return g; }
function buildCue() {
  const back = cutCard(cloudCanvas(false), 1.8, 0.7, { glow: 0.2 }); back.position.set(0, 0, -0.12); CUE.add(back);
  const T = tex(tapeCanvas()), tm = paperMat({ map: T }); tm.emissive = new THREE.Color(0.42, 0.42, 0.42); tm.emissiveMap = T;
  const g = tapeGeo(0.64, 1.1, 0.26), tf = new THREE.Mesh(g, tm), tb = new THREE.Mesh(g, paperMat({ color: '#c9cfee', side: THREE.BackSide }));
  for (const m of [tf, tb]) { m.position.set(-0.27, 0.684, 0.004); m.castShadow = true; m.receiveShadow = true; CUE.add(m); }
  const mc = cutCard(machineCanvas(), 1.0, 0.56, { glow: 0.22 }); mc.position.set(-0.27, 0.3, 0); CUE.add(mc);
  const br = cutCard(brainCanvas(), 0.82, 0.66, { glow: 0.25 }); br.position.set(0.44, 0.28, 0.02); CUE.add(br);
  // theatre threads holding the cloud up
  for (const x of [-0.72, 0.72]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 4, 6), new THREE.MeshBasicMaterial({ color: '#6f7bbd' })); t.position.set(x, 2.62, -0.13); CUE.add(t); }
  // thought dots from the sleeper's temple
  CUE.userData.dots = [0.022, 0.03, 0.04].map((r, i) => { const c = cv(128, 128), q = c.getContext('2d'), p = new Path2D(); p.arc(64, 64, 60, 0, 7); piece(q, p, C.cloudLt, { seed: 230 + i, edge: 'rgba(40,50,120,0.4)', ew: 6 });
    const m = cutCard(c, r * 2, r * 2, { glow: 0.2 }); scene.add(m); return m; });
}

// ---- cameras: two keys of one move (push in + orbit from the right side to the left, lower) -------------------------------
const KEYS = {
  A: { pos: [4.55, 4.7, 4.75], target: [0.3, 1.62, -1.6], fov: 35, aperture: 14, maxR: 10 },
  B: { pos: [0.78, 2.45, 0.5], target: [1.8, 1.9, -2.2], fov: 38, aperture: 95, maxR: 44 },
};
KEYS.M = { ...KEYS.A, debug: true, aperture: 0 };   // debug: moon only (not in FRAMES)
const CUE_AT = new THREE.Vector3(2.15, 1.2, -2.05); CUE.scale.setScalar(0.9);
function place(k) { camera.fov = k.fov; camera.position.set(...k.pos); camera.lookAt(...k.target); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }

// ---- 2D finish: phone bloom, paper grain over the whole frame, vignette -------------------------------------------------------
const out = document.getElementById('c'), oq = out.getContext('2d');
const grainLayer = (() => { const c = cv(W, H), q = c.getContext('2d'); q.fillStyle = '#808080'; q.fillRect(0, 0, W, H); grain(q, W, H, { seed: 301, fib: 0.09, mott: 0.05, n: 4 }); return c; })();
function finish(k) { oq.setTransform(1, 0, 0, 1, 0, 0); oq.imageSmoothingQuality = 'high'; oq.drawImage(R3.domElement, 0, 0, W, H);
  const s = PHONE.userData.screen.getWorldPosition(new THREE.Vector3()).project(camera), px = (s.x + 1) / 2 * W, py = (1 - s.y) / 2 * H;
  if (s.z < 1 && px > -300 && px < W + 300) { oq.globalCompositeOperation = 'lighter'; const r = k === 'A' ? 150 : 420, g = oq.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, `rgba(255,170,80,${k === 'A' ? 0.2 : 0.4})`); g.addColorStop(0.35, 'rgba(255,140,60,0.14)'); g.addColorStop(1, 'rgba(255,120,40,0)'); oq.fillStyle = g; oq.fillRect(px - r, py - r, 2 * r, 2 * r); }
  oq.globalCompositeOperation = 'soft-light'; oq.globalAlpha = 0.55; oq.drawImage(grainLayer, 0, 0); oq.globalAlpha = 1;
  oq.globalCompositeOperation = 'source-over'; const v = oq.createRadialGradient(W / 2, H * 0.48, H * 0.45, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(6,6,30,0)'); v.addColorStop(1, 'rgba(6,6,30,0.36)');
  oq.fillStyle = v; oq.fillRect(0, 0, W, H); }

let built = false;
window.FRAMES = ['A', 'B'];
window.renderFrame = name => (KEYS[name] ? draw(name) : true);   // shoot.py's wait_for_function calls it bare once
async function draw(name) {
  if (!built) { await document.fonts.load('190px Anton'); buildCue(); built = true; }
  const k = KEYS[name]; place(k);
  scene.traverse(o => { if (o.isLight && o !== moon) o.visible = !k.debug; });

  PHONE.userData.buzz.forEach(a => (a.visible = name === 'A'));   // the buzz marks belong to A's establishing read; in B they'd sit cut at the frame edge
  CUE.visible = name === 'B'; CUE.userData.dots.forEach(d => (d.visible = name === 'B'));
  if (name === 'B') { CUE.position.copy(CUE_AT); CUE.lookAt(camera.position.x, CUE_AT.y + 0.35, camera.position.z); CUE.updateMatrixWorld(true);
    const temple = HEAD.localToWorld(new THREE.Vector3(0.3, 0.7, 0.25)), cl = CUE.localToWorld(new THREE.Vector3(-0.78, 0.28, 0.1));
    CUE.userData.dots.forEach((d, i) => { d.position.lerpVectors(temple, cl, 0.12 + i * 0.33); d.position.y += 0.05 * Math.sin((0.12 + i * 0.33) * Math.PI); d.quaternion.copy(camera.quaternion); }); }
  const tgt = new THREE.Vector3(...(name === 'A' ? [0.75, 1.1, -2.3] : [1.9, 1.7, -2.15]));
  dof(scene, camera, { focus: camera.position.distanceTo(tgt), aperture: k.aperture * SS, maxR: k.maxR * SS });
  finish(name); return true; }
