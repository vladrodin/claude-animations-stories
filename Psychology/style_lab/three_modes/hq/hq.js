// Brain HQ (Mechanism mode), style lab round 3 "three modes", 7 Dec 2026. PRIVATE TEST ONLY (PsychToons' "Psychology of Discipline").
// Stills: hq_wide, hq_close, dive_3. Line: "They weren't winning the fight. They were somehow never in it."
// The locked look (STYLE.md) copied from test1_discipline/scene.js: palette, flat-tone wash, the ink edge pass (id + normal + depth),
// 2x render, DOF + indigo haze, grain, inkLine, drawBrain. New here: a hall inside the head (folded pink-plum walls, mustard tiled
// floor, filing cabinets, ledger shelves, pipes, pendant lamps, a hanging BRAIN HQ card), the tug-of-war rig, and 2D sprites standing
// in the 3D space (Billion Counter's flat standee idea: unlit MeshBasicMaterial + alphaTest, turned to the camera about the vertical,
// depth-tested). Sprites also go through the id / normal passes with their alpha, so the ink pass outlines their silhouette and the
// lines of props behind them never show through.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;

const W = 1920, H = 1080, SS = +(new URLSearchParams(location.search).get('ss') || 2), RW = W * SS, RH = H * SS;
const PAL = {
  ink: '#22192B', cream: '#F6E9D0', teal: '#4F8188', mustard: '#E9A83A', terra: '#D4633F', wood: '#C98B5A', sage: '#86A97A',
  indigo: '#3E4A8C', tee: '#FFCF3A', skin: '#F6C7A0', hair: '#3A2633', pink: '#F2A1AE', accent: '#FF5B2B',
  fold: '#B8566E',          // the brain's own fold line colour (drawBrain), used as the hall's plum
  pinkDeep: '#E68C9E', plumDeep: '#7A3456', sulcus: '#5A2440',   // sulcus: the dark plum ground between the wall's folds
};
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const F = 'InkHand, "Comic Neue", sans-serif';
await document.fonts.load('700 60px InkHand'); await document.fonts.ready;   // every card and sprite is lettered at build time

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 60);
const POOL = { c: v3(0.3, 0, 0.2), r: 6.5 };       // the mustard light pool on the floor around the rig

const noiseGLSL = `
float hsh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const washVS = `varying vec3 vW; varying vec3 vN; varying vec2 vUv;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w; }`;
// scene.js's wash, without the bedroom's window / face / hair terms: three flat tones by facing, times a warm hall light that is
// brightest in the mustard pool round the rig and falls to a plum-lavender at the walls (depth without gradients on objects)
const washFS = `
uniform vec3 uBase; uniform sampler2D uMap; uniform float uHasMap; uniform float uEmit; uniform float uFlat; uniform float uTones;
uniform vec3 uAmb; uniform vec3 uPoolC; uniform vec3 uPoolCol; uniform float uPoolR; uniform vec2 uRep;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
${noiseGLSL}
void main(){
  vec3 base = uBase; if (uHasMap > 0.5) base *= texture2D(uMap, vUv * uRep).rgb;
  if (uEmit > 0.5) { gl_FragColor = vec4(base, 1.0); return; }
  vec3 n = uFlat > 0.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN);
  if (dot(n, cameraPosition - vW) < 0.0 && uFlat < 0.5) n = -n;
  float k = dot(n, normalize(vec3(-0.45, 0.85, 0.35)));
  float tone = uTones > 1.5 ? mix(0.84, 1.0, smoothstep(0.1, 0.95, k)) : uTones < 0.5 ? 0.96 : (k > 0.62 ? 1.0 : (k > 0.18 ? 0.90 : 0.80));
  float d = distance(vW.xz, uPoolC.xz) + (vnoise(vW * 3.0) - 0.5) * 0.25;
  float g = pow(1.0 - smoothstep(0.0, uPoolR, d), 1.3) * (1.0 - 0.45 * smoothstep(0.3, 4.5, vW.y));
  vec3 lit = mix(uAmb, uPoolCol, g);
  gl_FragColor = vec4(min(base * tone * lit, vec3(1.0)), 1.0);
}`;
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const meshes = [];
function wash(color, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uTones: { value: o.tones === false ? 0 : o.tones === 'soft' ? 2 : 1 }, uRep: { value: new THREE.Vector2(...(o.rep || [1, 1])) },
    uAmb: { value: v3(0.90, 0.82, 0.88) }, uPoolC: { value: POOL.c }, uPoolCol: { value: v3(1.06, 1.0, 0.92) }, uPoolR: { value: o.poolR ?? POOL.r } } });
}
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.idg = o.idg; (o.parent || scene).add(m); meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(color, o), pos, o); }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rep = false) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }
function rrect(q, x, y, w, h, r) { q.beginPath(); q.roundRect(x, y, w, h, r); }

// ---------- textures ----------------------------------------------------------------------------------------------
function floorTex() {   // big mustard tiles, two tones, warm grout: an office-hall floor, not the bedroom's planks
  const c = canvas(1024, 1024), q = c.getContext('2d'), r = rnd(5), n = 4, s = 1024 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { q.fillStyle = (i + j) % 2 ? '#E9A83A' : '#DD9B35'; q.fillRect(i * s, j * s, s, s);
    q.fillStyle = 'rgba(255,240,200,0.10)'; for (let k = 0; k < 3; k++) { q.beginPath(); q.ellipse(i * s + r() * s, j * s + r() * s, 30 + r() * 60, 8 + r() * 14, r() * 3, 0, 7); q.fill(); } }
  q.strokeStyle = '#A86B2C'; q.lineWidth = 7; for (let i = 0; i <= n; i++) { q.beginPath(); q.moveTo(i * s, 0); q.lineTo(i * s, 1024); q.stroke(); q.beginPath(); q.moveTo(0, i * s); q.lineTo(1024, i * s); q.stroke(); }
  return tex(c, true); }
function ropeTex() { const c = canvas(256, 64), q = c.getContext('2d'); q.fillStyle = PAL.cream; q.fillRect(0, 0, 256, 64);
  q.strokeStyle = '#D8BF95'; q.lineWidth = 10; for (let x = -64; x < 320; x += 32) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x + 40, 64); q.stroke(); } return tex(c, true); }
function shadowTex() { const c = canvas(256, 256), q = c.getContext('2d');
  const g = q.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(34,22,48,0.62)'); g.addColorStop(0.62, 'rgba(34,22,48,0.55)'); g.addColorStop(1, 'rgba(34,22,48,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); }
const SHADOWS = [], SHT = shadowTex();
function contactShadow(x, z, sx, sz, ry = 0, a = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: SHT, transparent: true, depthWrite: false, opacity: a }));
  m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, 0.012, z); scene.add(m); SHADOWS.push(m); return m; }

// ---------- 2D cards and sprites placed in 3D ------------------------------------------------------------------------
const BILL = [];                                   // turned to the camera about the vertical each frame (feet stay on the floor)
function card(w, h, draw, pos, o = {}) {           // a camera-facing card with lettering: unlit, so the letters stay crisp and exact
  const cw = 1400, ch = Math.round(cw * h / w), c = canvas(cw, ch), q = c.getContext('2d'); draw(q, cw, ch);
  const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(c), side: THREE.DoubleSide }), pos, o); if (o.roll) m.userData.roll = o.roll; m.userData.cv = c;
  if (o.bill !== false) BILL.push(m); return m; }
const PPM = 560, RES = 2.6;                         // sprite design pixels per metre (same line weight on every sprite), texture supersampling
function sprite(cw, ch, ox, draw, k = 1) {                 // ox = the feet's x in design px; the plane's origin is there, on the floor
  const c = canvas(Math.round(cw * RES), Math.round(ch * RES)), t = tex(c), w = cw / PPM * k, h = ch / PPM * k;
  const g = new THREE.PlaneGeometry(w, h); g.translate((0.5 - ox / cw) * w, h / 2, 0);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide })); m.userData.sprite = t; scene.add(m); meshes.push(m); BILL.push(m);
  const s = { m, redraw(...a) { const q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.width, c.height); q.setTransform(RES, 0, 0, RES, 0, 0); q.lineJoin = 'round'; q.lineCap = 'round'; draw(q, ...a); t.needsUpdate = true; } };
  return s; }

// ---------- the hall ----------------------------------------------------------------------------------------------
const arcZ = x => -4.3 + 0.072 * x * x;            // the back wall bends forward at the sides: a cavern, an apse of folds
const faceY = x => -Math.atan(0.144 * x);          // turn a prop to face out of the curved wall
function mazePaths(nx, ny, r, wrap = false) {   // a random depth-first maze; each run of the walk becomes one path of cells
  const seen = new Uint8Array(nx * ny), paths = [], x0 = Math.floor(r() * nx), y0 = Math.floor(r() * ny), stack = [[x0, y0]]; seen[y0 * nx + x0] = 1; let cur = [[x0, y0]]; paths.push(cur);
  while (stack.length) { const [x, y] = stack[stack.length - 1];
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [wrap ? (x + dx + nx) % nx : x + dx, y + dy]).filter(([a, b]) => a >= 0 && a < nx && b >= 0 && b < ny && !seen[b * nx + a]);
    if (!nb.length) { stack.pop(); cur = null; continue; }
    const n = nb[Math.floor(r() * nb.length)]; seen[n[1] * nx + n[0]] = 1; if (!cur) { cur = [[x, y]]; paths.push(cur); } cur.push(n); stack.push(n); }
  return paths; }
function gyri(nx, ny, map, rad, r, colFn, o = {}) {   // round tube folds along the maze's passages, round ends, one ink outline each
  const jit = Array.from({ length: nx * ny }, () => [(r() - 0.5) * 0.26, (r() - 0.5) * 0.26]);
  mazePaths(nx, ny, r, o.wrap).forEach((path, k) => { if (path.length < 2) return;
    let pts = path.map(([i, j]) => { const [a, b] = jit[j * nx + i]; return map(i + a, j + b); });
    const col = colFn(k), idg = 'gy' + (o.tag || '') + k, mat = () => wash(col, { smooth: true, ...(o.mat || {}) }), rr = o.radFn ? o.radFn(path) : rad;
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), pts.length * 8, rr, 12, false), mat(), [0, 0, 0], { idg, parent: o.parent });
    for (const e of [pts[0], pts[pts.length - 1]]) add(new THREE.SphereGeometry(rr, 14, 10), mat(), [e.x, e.y, e.z], { idg, parent: o.parent }); }); }
function buildHall() {
  add(new THREE.PlaneGeometry(26, 20), wash('#FFFFFF', { map: floorTex(), rep: [26 / 4, 20 / 4] }), [0, 0, 1], { rot: [-Math.PI / 2, 0, 0] });
  // brain folds as architecture: a meander of round tube folds (gyri) laid over a dark plum ground (the sulci), like the mascot's
  // own folds scaled up. The layout is a random maze on a grid (every passage = one fold), smoothed, so folds turn back on themselves.
  const lean = y => Math.max(0, y - 3.6) * 0.55, wallP = (x, y, off = 0) => v3(x, y, arcZ(x) + lean(y) + off);
  const back = new THREE.PlaneGeometry(23, 8.4, 120, 44), bp = back.attributes.position;
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i) + 4.1; bp.setXYZ(i, x, y, arcZ(x) + lean(y) - 0.1); }
  back.computeVertexNormals(); add(back, wash(PAL.sulcus, { smooth: true }), [0, 0, 0]);
  gyri(38, 13, (u, v) => wallP(-11.1 + u * 0.6, 0.42 + v * 0.6), 0.25, rnd(17), k => k % 3 === 1 ? PAL.pinkDeep : PAL.pink);
  // skirting: a plum kerb where the folds meet the floor
  { const pts = []; for (let s = 0; s <= 60; s++) { const x = -11 + 22 * s / 60; pts.push(v3(x, 0.08, arcZ(x) + 0.32)); }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.1, 8, false), wash(PAL.fold, { smooth: true }), [0, 0, 0]); }
}
function pipe(pts, rad, color) {                   // straight runs with rounded elbows
  const path = new THREE.CurvePath(), P = pts.map(p => v3(...p)), R = 0.22;
  let cur = P[0];
  for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i];
    if (i < P.length - 1) { const c = P[i + 1], d1 = b.clone().sub(a).normalize(), d2 = c.clone().sub(b).normalize(), p1 = b.clone().addScaledVector(d1, -R), p2 = b.clone().addScaledVector(d2, R);
      path.add(new THREE.LineCurve3(cur, p1)); path.add(new THREE.QuadraticBezierCurve3(p1, b, p2)); cur = p2; }
    else path.add(new THREE.LineCurve3(cur, b)); }
  add(new THREE.TubeGeometry(path, 200, rad, 14, false), wash(color, { smooth: true }), [0, 0, 0]);
  for (const p of P.slice(1, -1)) add(new THREE.CylinderGeometry(rad * 1.35, rad * 1.35, 0.08, 16), wash(color), [p.x, p.y, p.z], { rot: [0, 0, 0] }); }
function filingCabinets() {
  const cols = [PAL.teal, PAL.sage, PAL.teal, PAL.indigo];
  [-6.0, -5.05, -4.1].forEach((x, i) => { const g = new THREE.Group(), z = arcZ(x) + 0.75; g.position.set(x, 0, z); g.rotation.y = faceY(x); scene.add(g);
    const hgt = i === 1 ? 1.75 : 1.45;
    box(0.86, hgt, 0.66, cols[i], [0, hgt / 2, 0], { parent: g });
    const n = i === 1 ? 4 : 3, dh = (hgt - 0.12) / n;
    for (let k = 0; k < n; k++) { const y = 0.08 + dh * (k + 0.5);
      box(0.76, dh - 0.07, 0.04, cols[i], [0, y, 0.345], { parent: g });
      box(0.26, 0.11, 0.02, PAL.cream, [0, y + dh * 0.22, 0.375], { parent: g });
      box(0.2, 0.04, 0.05, PAL.wood, [0, y - dh * 0.12, 0.39], { parent: g }); }
    contactShadow(x, z + 0.05, 1.15, 0.95, -faceY(x)); });
  // a drawer left open, stuffed with paper (somebody is always filing in here)
  const x = -4.1, g = new THREE.Group(); g.position.set(x, 0, arcZ(x) + 0.75); g.rotation.y = faceY(x); scene.add(g);
  box(0.74, 0.3, 0.5, PAL.teal, [0, 1.04, 0.52], { parent: g });
  for (let k = 0; k < 6; k++) box(0.6, 0.012, 0.42, PAL.cream, [0.02 * (k % 2), 1.2 + k * 0.012, 0.5], { parent: g, rot: [0, (k % 3 - 1) * 0.08, 0] });
  // a stack of ledgers on top of the tall one
  const x2 = -5.05, g2 = new THREE.Group(); g2.position.set(x2, 1.75, arcZ(x2) + 0.75); g2.rotation.y = faceY(x2); scene.add(g2);
  [[PAL.terra, 0], [PAL.cream, 0.1], [PAL.mustard, -0.06]].forEach(([c, ry], k) => box(0.5, 0.08, 0.36, c, [0, 0.04 + k * 0.08, 0], { parent: g2, rot: [0, ry, 0] }));
}
function ledgerShelves() {
  [4.3, 5.5].forEach((x, si) => { const g = new THREE.Group(), z = arcZ(x) + 0.7; g.position.set(x, 0, z); g.rotation.y = faceY(x); scene.add(g);
    const w = 1.1, h = 2.2, d = 0.42;
    for (const sx of [-w / 2, w / 2]) box(0.05, h, d, PAL.wood, [sx, h / 2, 0], { parent: g });
    box(w + 0.05, 0.05, d, PAL.wood, [0, h, 0], { parent: g });
    const cols = [PAL.terra, PAL.indigo, PAL.mustard, PAL.cream, PAL.sage, PAL.teal], r = rnd(40 + si);
    for (const sy of [0.06, 0.6, 1.14, 1.68]) { box(w, 0.04, d, PAL.wood, [0, sy, 0], { parent: g });
      let xx = -w / 2 + 0.05; while (xx < w / 2 - 0.12) { const t = 0.06 + r() * 0.05, bh = 0.34 + r() * 0.12;
        box(t - 0.006, bh, 0.32, cols[Math.floor(r() * cols.length)], [xx + t / 2, sy + 0.02 + bh / 2, 0.02], { parent: g, rot: [0, 0, r() < 0.1 ? 0.18 : 0] });
        box(t - 0.004, 0.03, 0.005, PAL.cream, [xx + t / 2, sy + 0.02 + bh * 0.7, 0.182], { parent: g }); xx += t; if (r() < 0.1) xx += 0.1; } }
    contactShadow(x, z + 0.05, 1.5, 0.8, -faceY(x)); });
}
function lamps() {
  for (const [x, y, z] of [[-2.4, 4.9, -1.2], [2.6, 5.0, -1.6], [0.1, 5.2, -3.0]]) {
    add(new THREE.CylinderGeometry(0.012, 0.012, 4, 6), wash(PAL.ink, { tones: false }), [x, y + 2.1, z]);
    add(new THREE.CylinderGeometry(0.1, 0.42, 0.34, 28, 1, true), wash(PAL.mustard, { side: THREE.DoubleSide, smooth: true }), [x, y, z]);
    add(new THREE.SphereGeometry(0.13, 20, 12), wash('#FFF4D6', { emit: true }), [x, y - 0.17, z]); }
}
function hqSign() {   // the hanging card, square to the camera
  const s = card(2.5, 0.86, (q, w, h) => { q.fillStyle = PAL.cream; q.fillRect(0, 0, w, h); q.strokeStyle = PAL.ink; q.lineWidth = 26; q.strokeRect(13, 13, w - 26, h - 26);
    q.strokeStyle = PAL.mustard; q.lineWidth = 12; q.strokeRect(46, 46, w - 92, h - 92);
    // a little pink brain badge on the left
    q.save(); brainPath(q, 230, h / 2, 120, 92); q.fillStyle = PAL.pink; q.fill(); q.lineWidth = 14; q.strokeStyle = PAL.ink; q.stroke();
    q.strokeStyle = PAL.fold; q.lineWidth = 11; q.beginPath(); q.moveTo(230, h / 2 - 95); q.bezierCurveTo(215, h / 2 - 40, 245, h / 2 + 10, 230, h / 2 + 70); q.stroke(); q.restore();
    q.fillStyle = PAL.ink; q.font = `700 ${Math.round(h * 0.42)}px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('BRAIN HQ', w * 0.625, h * 0.53); }, [SIGN_X, SIGN_Y, -2.4]);
  s.userData.hang = true; HQ.sign = s;
  for (const sx of [-1.05, 1.05]) HQ.lines.push(add(new THREE.CylinderGeometry(0.012, 0.012, 3.2, 6), wash(PAL.ink, { tones: false }), [SIGN_X + sx, SIGN_Y + 0.43 + 1.6, -2.4]));
}
const HQ = { lines: [] }, SIGN_Y = 2.0, SIGN_X = -0.3, SIGN_UP = { hq_wide: 1.2, hq_close: 0, dive_3: 0.4 };

// ---------- the tug-of-war rig ------------------------------------------------------------------------------------
const BEAN_K = 1.3, ROPE_Y = (446 - 262) / 560 * BEAN_K;   // the beans' hands, at hip height
const RIG = new THREE.Group(), RIG_YAW = 0.55; scene.add(RIG);   // the whole rig turns a little: WILLPOWER end toward the lens
const FLAG = v3(0.05, ROPE_Y - 0.02, 0);
function buildRig() {
  // the line: a shallow plum trench across the floor, cream lips (the one place you could be pulled into)
  box(0.5, 0.02, 3.6, '#4A2440', [0, 0.004, 0], { tones: false });
  for (const s of [-1, 1]) box(0.09, 0.05, 3.7, PAL.cream, [s * 0.295, 0.025, 0]);
  // the rope: held at hand height by WILLPOWER, then just lying in slack loops on the DESIRE side
  const pts = [[-4.0, 0.05, 0.6], [-3.7, 0.06, 0.3], [-3.5, 0.35, 0.03], [-3.2, ROPE_Y, 0], [-2, ROPE_Y + 0.01, 0], [-0.8, ROPE_Y, 0], [0.05, ROPE_Y - 0.03, 0], [0.5, 0.4, 0.02],
    [0.78, 0.12, 0.08], [1.0, 0.06, 0.3], [1.25, 0.06, 0.1], [1.47, 0.06, -0.12], [1.68, 0.06, 0.12], [1.83, 0.06, 0.42], [2.15, 0.06, 0.6], [2.4, 0.06, 0.45]].map(p => v3(...p));
  const rt = ropeTex(); rt.repeat.set(60, 1);
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4), 400, 0.08, 12, false), wash('#FFFFFF', { map: rt, smooth: true, rep: [60, 1] }), [0, 0, 0]);
  // a little coil at the DESIRE end (nobody even picked it up)
  { const cp = []; for (let s = 0; s <= 60; s++) { const a = s / 60 * Math.PI * 4.2, rr = 0.34 - s / 60 * 0.1; cp.push(v3(2.4 + Math.cos(a) * rr - 0.34, 0.08 + s / 60 * 0.2, 0.45 + Math.sin(a) * rr)); }
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cp), 160, 0.078, 12, false), wash('#FFFFFF', { map: rt, smooth: true, rep: [20, 1] }), [0, 0, 0]); }
  // the centre flag: the one accent, hanging dead still right over the line
  const sh = new THREE.Shape(); sh.moveTo(-0.17, 0); sh.lineTo(0.17, 0); sh.lineTo(0, -0.46); sh.closePath();
  HQ.flag = add(new THREE.ShapeGeometry(sh), wash(PAL.mustard, { emit: true, side: THREE.DoubleSide }), [FLAG.x, FLAG.y - 0.03, FLAG.z]); BILL.push(HQ.flag);
  // anchor stake on the WILLPOWER end
  add(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 12), wash(PAL.wood), [-4.15, 0.2, 0.65]);
  // team poles with their labels
  for (const [x, z, txt, trim, roll] of [[-1.95, -0.95, 'WILLPOWER', PAL.sage, 0], [3.4, -0.75, 'DESIRE', PAL.terra, -0.09]]) {
    add(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 10), wash(PAL.wood), [x, 0.8, z]);
    add(new THREE.CylinderGeometry(0.22, 0.26, 0.12, 20), wash('#8C5A3A'), [x, 0.06, z]);
    contactShadow(x, z, 0.7, 0.5);
    const w = txt.length * 0.17 + 0.35;
    HQ[txt] = card(w, 0.5, (q, cw, ch) => { q.fillStyle = PAL.cream; q.fillRect(0, 0, cw, ch); q.fillStyle = trim; q.fillRect(0, ch - 70, cw, 70);
      q.strokeStyle = PAL.ink; q.lineWidth = 22; q.strokeRect(11, 11, cw - 22, ch - 22);
      q.fillStyle = PAL.ink; q.font = `700 ${Math.round(ch * 0.5)}px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(txt, cw / 2, ch * 0.44); }, [x, 1.6 + 0.25 - 0.08, z + 0.05], { roll }); }
  // the DESIRE team's bench: empty. A phone left on it, face down.
  { const x = 1.75, z = -1.75, g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = -0.25; scene.add(g);
    box(1.5, 0.07, 0.4, PAL.wood, [0, 0.46, 0], { parent: g }); for (const sx of [-0.65, 0.65]) box(0.07, 0.44, 0.34, PAL.wood, [sx, 0.22, 0], { parent: g });
    box(1.5, 0.3, 0.05, PAL.terra, [0, 0.72, -0.2], { parent: g });
    box(0.16, 0.02, 0.3, '#2E2840', [0.35, 0.505, 0.02], { parent: g, rot: [0, 0.4, 0] });
    contactShadow(x, z, 1.9, 0.7, 0.25); }
  // OUT TO LUNCH: an A-frame board on the DESIRE side of the line
  { const x = 1.0, z = -0.85, g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); HQ.aframe = g;
    box(0.72, 0.78, 0.03, PAL.wood, [0, 0.39, 0], { parent: g });
    const back = box(0.72, 0.8, 0.03, PAL.wood, [0, 0.39, -0.17], { parent: g, rot: [-0.42, 0, 0] });
    HQ.lunch = card(0.64, 0.56, (q, cw, ch) => { q.fillStyle = PAL.cream; q.fillRect(0, 0, cw, ch); q.strokeStyle = PAL.ink; q.lineWidth = 26; q.strokeRect(13, 13, cw - 26, ch - 26);
      q.fillStyle = PAL.ink; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `700 ${Math.round(ch * 0.27)}px ${F}`;
      q.fillText('OUT TO', cw / 2, ch * 0.3); q.fillText('LUNCH', cw / 2, ch * 0.6);
      inkLine(q, [[cw * 0.2, ch * 0.8], [cw * 0.5, ch * 0.83], [cw * 0.8, ch * 0.79]], 14, PAL.terra, 3, 4); }, [0, 0.44, 0.02], { parent: g, bill: false });
    contactShadow(x, z - 0.1, 0.95, 0.65); }
}

// ---------- characters (2D sprites) ----------------------------------------------------------------------------------
function brainPath(q, cx, cy, w, h) {   // scene.js: lumpy brain outline from bumps on an ellipse
  q.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a0 = Math.PI + i / N * Math.PI * 2; const x = cx + Math.cos(a0) * w, y = cy + Math.sin(a0) * h * (Math.sin(a0) > 0 ? 0.82 : 1);
    if (i === 0) q.moveTo(x, y); else { const am = Math.PI + (i - 0.5) / N * Math.PI * 2, bx = cx + Math.cos(am) * w * 1.16, by = cy + Math.sin(am) * h * 1.16 * (Math.sin(am) > 0 ? 0.82 : 1); q.quadraticCurveTo(bx, by, x, y); } }
  q.closePath(); }
// the brain bookkeeper: scene.js drawBrain (same body, pencil, folds, eyes, arms, round hands), plus stick legs and round feet so he
// stands on the HQ floor, a pointing finger, and three more faces for this stretch: 'knowing', 'shrug', 'happy'
function drawBrain(q, bx, by, o) {
  const { hands, mood = 'focus', point = -1, look = [2, 8], stance = 62 } = o;
  const curl = (x, y, r, a0, a1, w = 7) => { q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, r, a0, a1); q.stroke(); };
  q.save(); q.lineJoin = 'round'; q.strokeStyle = PAL.ink;
  for (const s of [-1, 1]) { const fx = bx + s * stance, fy = by + 262;                        // legs and feet (behind the body)
    inkLine(q, [[bx + s * 38, by + 40], [bx + s * (38 + stance) / 2, by + 150], [fx, fy - 16]], 8, PAL.ink, 90 + s, 0);
    q.fillStyle = PAL.pink; q.lineWidth = 6; q.beginPath(); q.ellipse(fx + s * 12, fy - 10, 34, 17, 0, 0, 7); q.fill(); q.stroke(); }
  q.save(); q.translate(bx + 150, by - 120); q.rotate(0.75); q.strokeStyle = PAL.ink; q.lineWidth = 6;                 // the pencil behind him
  q.fillStyle = PAL.tee; q.beginPath(); q.rect(-14, -70, 28, 120); q.fill(); q.stroke();
  q.fillStyle = PAL.pink; q.beginPath(); q.rect(-14, -96, 28, 26); q.fill(); q.stroke();
  q.fillStyle = '#F3D2A8'; q.beginPath(); q.moveTo(-14, 50); q.lineTo(14, 50); q.lineTo(0, 86); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(-5, 74); q.lineTo(5, 74); q.lineTo(0, 86); q.closePath(); q.fill(); q.restore();
  brainPath(q, bx, by - 40, 150, 104); q.fillStyle = PAL.pink; q.fill(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.stroke();
  q.strokeStyle = '#B8566E'; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 62); q.stroke();
  curl(bx - 84, by - 100, 24, 3.6, 5.9); curl(bx - 112, by - 50, 18, 4.3, 6.6); curl(bx + 84, by - 100, 24, 3.5, 5.8); curl(bx + 112, by - 50, 18, 2.9, 5.1);
  curl(bx - 56, by - 70, 15, 3.4, 5.6); curl(bx + 56, by - 70, 15, 3.8, 6.0);
  const fy = by - 26;   // the face sits 26 px higher than scene.js so the mouth stays inside the body at every size (readable face)
  // brows
  if (mood === 'smug') for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, fy - 8], [bx + s * 16, fy + 2]], 8, PAL.ink, 70 + s, 0);
  else if (mood === 'happy') for (const s of [-1, 1]) inkLine(q, [[bx + s * 62, fy - 6], [bx + s * 42, fy - 22], [bx + s * 16, fy - 14]], 8, PAL.ink, 70 + s, 0);
  else if (mood === 'shrug') for (const s of [-1, 1]) inkLine(q, [[bx + s * 62, fy - 8], [bx + s * 40, fy - 22], [bx + s * 16, fy - 18]], 8, PAL.ink, 70 + s, 0);
  else if (mood === 'knowing') { inkLine(q, [[bx - 62, fy - 8], [bx - 40, fy - 26], [bx - 16, fy - 18]], 8, PAL.ink, 71, 0); inkLine(q, [[bx + 62, fy + 2], [bx + 16, fy + 0]], 8, PAL.ink, 72, 0); }
  else for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, fy - 2], [bx + s * 16, fy - 2]], 8, PAL.ink, 70 + s, 0);
  // eyes
  q.strokeStyle = PAL.ink; for (const s of [-1, 1]) { q.fillStyle = '#FFFFFF'; q.lineWidth = 6; q.beginPath(); q.ellipse(bx + s * 36, fy + 24, 20, 22, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(bx + s * 36 + look[0], fy + 24 + look[1], 9, 0, 7); q.fill();
    if (mood === 'smug' || (mood === 'knowing' && s > 0)) { q.fillStyle = PAL.pink; q.fillRect(bx + s * 36 - 22, fy, 44, 16); inkLine(q, [[bx + s * 36 - 20, fy + 16], [bx + s * 36 + 20, fy + 16]], 6, PAL.ink, 75 + s, 0); } }
  // mouth
  if (mood === 'smug') inkLine(q, [[bx - 22, fy + 58], [bx, fy + 66], [bx + 24, fy + 56]], 7, PAL.ink, 77, 0);
  else if (mood === 'knowing') inkLine(q, [[bx - 20, fy + 60], [bx + 4, fy + 64], [bx + 26, fy + 52]], 7, PAL.ink, 77, 0);
  else if (mood === 'shrug') inkLine(q, [[bx - 24, fy + 55], [bx - 2, fy + 63], [bx + 22, fy + 52]], 7, PAL.ink, 78, 0);
  else if (mood === 'happy') { q.save(); q.beginPath(); q.moveTo(bx - 28, fy + 50); q.quadraticCurveTo(bx, fy + 52, bx + 28, fy + 50); q.quadraticCurveTo(bx + 24, fy + 72, bx, fy + 72); q.quadraticCurveTo(bx - 24, fy + 72, bx - 28, fy + 50); q.closePath();
    q.fillStyle = '#5A2236'; q.fill(); q.clip(); q.fillStyle = '#E8707F'; q.beginPath(); q.ellipse(bx + 2, fy + 74, 14, 9, 0, 0, 7); q.fill(); q.restore();
    q.beginPath(); q.moveTo(bx - 28, fy + 50); q.quadraticCurveTo(bx, fy + 52, bx + 28, fy + 50); q.quadraticCurveTo(bx + 24, fy + 72, bx, fy + 72); q.quadraticCurveTo(bx - 24, fy + 72, bx - 28, fy + 50); q.closePath();
    q.lineWidth = 6; q.strokeStyle = PAL.ink; q.stroke(); }
  // arms: stick from the shoulder through a bent elbow to a round hand; a finger on the pointing hand
  hands.forEach(([hx, hy], i) => { const s = i ? 1 : -1, sx = bx + s * 118, sy = by + 30, mx = (sx + hx) / 2 + s * 26, my = (sy + hy) / 2 + 24;
    inkLine(q, [[sx, sy], [mx, my], [hx, hy]], 8, PAL.ink, 80 + s, 0);
    if (i === point) { const [dx, dy] = o.pointDir || [hx - mx, hy - my], L = Math.hypot(dx, dy); /* pointDir aims the finger itself */ inkLine(q, [[hx, hy], [hx + dx / L * 40, hy + dy / L * 40]], 13, PAL.ink, 3, 0); inkLine(q, [[hx, hy], [hx + dx / L * 38, hy + dy / L * 38]], 5, PAL.pink, 3, 0); }
    q.fillStyle = PAL.pink; q.lineWidth = 6; q.strokeStyle = PAL.ink; q.beginPath(); q.arc(hx, hy, 17, 0, 7); q.fill(); q.stroke(); });
  q.restore(); }
// a WILLPOWER teammate: a sage bean with a terracotta sweatband, holding the rope at ease (nobody is pulling back)
function drawPuller(q, mood) {
  const cx = 150, R = 262;                       // R = the rope's height in the drawing: hip height, well clear of the eyes (feet at y 446)
  q.strokeStyle = PAL.ink;
  for (const s of [-1, 1]) { inkLine(q, [[cx + s * 26, 330], [cx + s * 34, 390], [cx + s * 40, 432]], 8, PAL.ink, 30 + s, 0);
    q.fillStyle = PAL.sage; q.lineWidth = 6; q.beginPath(); q.ellipse(cx + s * 50, 434, 26, 13, 0, 0, 7); q.fill(); q.stroke(); }
  rrect(q, cx - 72, 52, 144, 290, 70); q.fillStyle = PAL.sage; q.fill(); q.lineWidth = 9; q.stroke();
  q.save(); rrect(q, cx - 72, 52, 144, 290, 70); q.clip(); q.fillStyle = PAL.terra; q.fillRect(cx - 80, 82, 160, 34); q.lineWidth = 6; q.strokeRect(cx - 90, 82, 180, 34); q.restore();
  q.fillStyle = PAL.terra; q.lineWidth = 6; q.beginPath(); q.moveTo(cx + 66, 92); q.lineTo(cx + 108, 76); q.lineTo(cx + 100, 104); q.closePath(); q.fill(); q.stroke();   // band tails
  if (mood === 'yawn') { for (const s of [-1, 1]) inkLine(q, [[cx + s * 38, 150], [cx + s * 22, 156], [cx + s * 6, 150]], 7, PAL.ink, 40 + s, 0);
    q.fillStyle = '#5A2236'; q.beginPath(); q.ellipse(cx, 190, 16, 22, 0, 0, 7); q.fill(); q.lineWidth = 6; q.stroke(); }
  else { for (const s of [-1, 1]) { q.fillStyle = '#FFFFFF'; q.lineWidth = 5; q.beginPath(); q.ellipse(cx + s * 26, 150, 15, 17, 0, 0, 7); q.fill(); q.stroke();
      q.fillStyle = PAL.ink; q.beginPath(); q.arc(cx + s * 26 + (mood === 'look' ? 6 : mood === 'look2' ? -7 : 0), 154 + (mood === 'look' ? -2 : 4), 7, 0, 7); q.fill();
      q.fillStyle = PAL.sage; q.fillRect(cx + s * 26 - 17, 131, 34, 15); inkLine(q, [[cx + s * 26 - 15, 146], [cx + s * 26 + 15, 146]], 5, PAL.ink, 44 + s, 0); }
    inkLine(q, [[cx - 14, 196], [cx + 14, 196]], 6, PAL.ink, 47, 0);
    if (mood === 'look') { q.fillStyle = PAL.ink; q.font = `700 64px ${F}`; q.textAlign = 'center'; q.fillText('?', cx + 92, 50); } }
  for (const [s, hx] of [[-1, cx - 30], [1, cx + 34]]) { inkLine(q, [[cx + s * 66, 228], [cx + s * 80, 250], [hx, R]], 7, PAL.ink, 50 + s, 0);
    q.fillStyle = PAL.sage; q.lineWidth = 5; q.beginPath(); q.arc(hx, R, 15, 0, 7); q.fill(); q.stroke(); } }
// the DESIRE team, all of it: one small cookie gremlin asleep against the coil
function drawCookie(q) {
  const cx = 150, cy = 150, r = 84;
  q.strokeStyle = PAL.ink;
  for (const [x1, y1, fx] of [[200, 210, 330], [182, 222, 300]]) { inkLine(q, [[x1, y1], [(x1 + fx) / 2, y1 + 22], [fx, 236]], 7, PAL.ink, x1, 0);
    q.fillStyle = PAL.wood; q.lineWidth = 5; q.beginPath(); q.ellipse(fx + 12, 232, 20, 11, -0.3, 0, 7); q.fill(); q.stroke(); }
  q.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, rr = r + (i % 2 ? 3 : -2); q[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } q.closePath();
  q.fillStyle = PAL.wood; q.fill(); q.lineWidth = 8; q.stroke();
  q.fillStyle = '#E0A874'; q.beginPath(); q.ellipse(cx - 18, cy - 30, 40, 22, -0.4, 0, 7); q.fill();
  q.fillStyle = '#4A2E2A'; for (const [x, y, s] of [[-50, -10, 11], [42, -44, 9], [-18, 46, 10], [50, 30, 12], [8, -62, 7], [-58, 34, 7]]) { q.beginPath(); q.ellipse(cx + x, cy + y, s, s * 0.8, x * 0.1, 0, 7); q.fill(); }
  for (const s of [-1, 1]) inkLine(q, [[cx + s * 30 - 14, cy - 2], [cx + s * 30, cy + 8], [cx + s * 30 + 14, cy - 2]], 6, PAL.ink, 60 + s, 0);
  q.fillStyle = '#5A2236'; q.beginPath(); q.ellipse(cx + 4, cy + 34, 9, 7, 0, 0, 7); q.fill();
  inkLine(q, [[cx - 80, cy + 30], [cx - 112, cy + 70], [cx - 104, cy + 92]], 7, PAL.ink, 66, 0);
  q.fillStyle = PAL.wood; q.lineWidth = 5; q.beginPath(); q.arc(cx - 104, cy + 92, 14, 0, 7); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.textAlign = 'center'; q.font = `700 46px ${F}`; q.fillText('z', cx + 92, cy - 70); q.font = `700 64px ${F}`; q.fillText('Z', cx + 136, cy - 112); }

let BRAIN, PULLERS = [], COOKIE;
function buildCast() {
  BRAIN = sprite(820, 672, 410, (q, o) => drawBrain(q, 410, 400, o));
  HQ.brainShadow = contactShadow(0, 0, 0.8, 0.3);
  const before = new Set(scene.children);
  [[-0.9, 'look'], [-1.45, 'bored'], [-2.0, 'yawn'], [-2.55, 'bored'], [-3.1, 'look2']].forEach(([x, mood], i) => { const s = sprite(300, 446, 150, q => drawPuller(q, mood), BEAN_K); s.redraw(); s.m.position.set(x, 0, -0.07); PULLERS.push(s);
    contactShadow(x, -0.02, 0.62 * BEAN_K, 0.32 * BEAN_K); });
  COOKIE = sprite(380, 250, 150, q => drawCookie(q), 2.3); COOKIE.redraw(); COOKIE.m.position.set(0.98, 0, 1.0); HQ.cookieShadow = contactShadow(1.12, 1.02, 1.3, 0.52);
  for (const c of [...scene.children]) if (!before.has(c)) RIG.add(c);
  RIG.rotation.y = RIG_YAW;
}

// ---------- the dive-in mouth: rings of folds right in front of the lens (dive_3 only) --------------------------------------
const PORTAL = new THREE.Group(); scene.add(PORTAL);
function buildPortal() {
  const D = 0.62, R0 = 0.36, DR = 0.072, NA = 44, NR = 5;   // ring radii in units of the distance (x stretched 1.8 for the wide frame)
  const at = (u, v) => { const a = u / NA * Math.PI * 2, rr = (R0 + v * DR) * D; return v3(Math.cos(a) * rr * 1.8, Math.sin(a) * rr, -D - 0.012 * v); };
  const ring = new THREE.RingGeometry((R0 - 0.035) * D, (R0 + NR * DR + 0.2) * D, 96, 1); ring.scale(1.8, 1, 1);
  add(ring, wash(PAL.sulcus, { smooth: true, poolR: 0.001 }), [0, 0, -D - 0.03], { parent: PORTAL });
  gyri(NA, NR, at, 0.3 * DR * D, rnd(3), k => k % 3 === 1 ? PAL.pinkDeep : PAL.pink, { wrap: true, parent: PORTAL, tag: 'p', mat: { poolR: 0.001 } });
  PORTAL.visible = false;
}

buildHall(); filingCabinets(); ledgerShelves(); lamps(); hqSign();
pipe([[-8.5, 3.0, arcZ(-8.5) + 0.55], [-3.2, 3.0, arcZ(-3.2) + 0.55], [-3.2, 0.0, arcZ(-3.2) + 0.55]], 0.09, PAL.teal);
pipe([[-8.5, 3.35, arcZ(-8.5) + 0.5], [-1.0, 3.35, arcZ(-1.0) + 0.5], [-1.0, 2.2, arcZ(-1.0) + 0.5]], 0.065, PAL.terra);
pipe([[8.5, 2.75, arcZ(8.5) + 0.5], [3.35, 2.75, arcZ(3.35) + 0.5], [3.35, 0, arcZ(3.35) + 0.5]], 0.09, PAL.teal);
// a gauge on the teal pipe (needle resting, no numbers) and a valve wheel
{ const x = -3.2, z = arcZ(x) + 0.68; add(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 28), wash(PAL.cream), [x, 1.6, z], { rot: [Math.PI / 2, 0, 0] });
  add(new THREE.TorusGeometry(0.2, 0.03, 10, 28), wash(PAL.wood, { smooth: true }), [x, 1.6, z + 0.03]);
  box(0.02, 0.15, 0.02, PAL.ink, [x - 0.05, 1.58, z + 0.06], { rot: [0, 0, 0.6] });
  add(new THREE.TorusGeometry(0.17, 0.03, 10, 24), wash(PAL.terra, { smooth: true }), [3.35, 1.2, arcZ(3.35) + 0.66]); }
{ const before = new Set(scene.children); buildRig(); for (const c of [...scene.children]) if (!before.has(c)) RIG.add(c); }
buildCast(); buildPortal();

// ---------- renderer + passes (scene.js's, with sprites cut by their alpha in the id and normal passes) ------------------------------
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
const cutVS = `varying vec2 vUv; varying vec3 vNv; void main(){ vUv = uv; vNv = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const nrmMats = {};
const IDG = {}; meshes.forEach((m, i) => { const k = m.userData.idg ? (IDG[m.userData.idg] ??= i + 1) : i + 1, col = new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side = m.material.side;
  m.userData.mat = m.material;
  if (m.userData.sprite) { const map = { value: m.userData.sprite };
    m.userData.idMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map, col: { value: col } }, fragmentShader: `uniform sampler2D map; uniform vec3 col; varying vec2 vUv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(col, 1.0); }` });
    m.userData.nMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map }, fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vNv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(normalize(vNv) * 0.5 + 0.5, 1.0); }` }); }
  else { m.userData.idMat = new THREE.MeshBasicMaterial({ color: col, side }); m.userData.nMat = (nrmMats[side] ??= new THREE.MeshNormalMaterial({ side })); } });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 3.6 * SS }, uNear: { value: 0.1 }, uFar: { value: 60 }, uInk: { value: hex(PAL.ink) } },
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
    vec3 c = texture2D(tC, vUv).rgb; gl_FragColor = vec4(mix(c, uInk, line), 1.0); }` });
const dofMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: inkRT.texture }, tD: { value: nrmRT.depthTexture }, uRes: { value: new THREE.Vector2(RW, RH) },
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uHaze: { value: hex('#4B4F86') }, uHazeK: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tD; uniform vec2 uRes; uniform float uFocus, uRange, uMaxR, uNear, uFar, uHazeK; uniform vec3 uHaze; varying vec2 vUv;
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  float coc(vec2 uv){ return clamp((abs(lin(uv) - uFocus) - 0.08) / uRange, 0.0, 1.0); }
  float hz(vec2 uv){ return clamp((lin(uv) - uFocus) / uRange, 0.0, 1.0); }
  void main(){ float c0 = coc(vUv); vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, hz(vUv) * uHazeK); gl_FragColor = vec4(col, 1.0); }` });
// (haze only on what is BEHIND the focus: the near rings of dive_3 blur but do not turn indigo)

function render3D(focus) {
  SHADOWS.forEach(s => s.visible = true);
  R.setRenderTarget(colorRT); R.setClearColor(hex(PAL.plumDeep)); R.clear(); R.render(scene, camera);
  SHADOWS.forEach(s => s.visible = false);
  meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(scene, camera);
  meshes.forEach(m => m.material = m.userData.nMat); R.setRenderTarget(nrmRT); R.clear(); R.render(scene, camera);
  meshes.forEach(m => m.material = m.userData.mat);
  SHADOWS.forEach(s => s.visible = true);
  fsQuad.material = inkMat; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = focus.d; u.uRange.value = focus.range; u.uMaxR.value = focus.maxR * SS; u.uHazeK.value = focus.haze;
  fsQuad.material = dofMat; R.setRenderTarget(null); R.render(fsScene, fsCam);
}
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = canvas(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 30; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }

// ---------- the frames ------------------------------------------------------------------------------------------------
// brain: pos on the floor, pose (hands in his drawing's px: body centre x 410, eye line y 400), face
const SHOTS = {
  hq_wide: { cam: [0.3, 2.5, 7.1], at: [0.85, 0.95, 0.6], fov: 46, brain: { pos: [2.85, 3.0], k: 2.0, mood: 'knowing', look: [-9, 0], point: 0, pointDir: [-1, -0.25], hands: [[230, 425], [575, 520]] },
    focus: { range: 5, maxR: 3.2, haze: 0.3 } },
  hq_close: { cam: [1.5, 1.4, 4.8], at: [1.85, 0.5, 0.0], fov: 42, brain: { pos: [2.7, 2.4], mood: 'shrug', look: [-8, 3], point: -1, hands: [[205, 380], [615, 380]] },
    focus: { d: 3.3, range: 4, maxR: 6, haze: 0.3 } },
  dive_3: { cam: [-0.2, 1.05, 5.6], at: [-0.5, 0.9, 0], fov: 40, brain: { pos: [0.5, 2.0], mood: 'happy', look: [0, 4], point: -1, hands: [[190, 520], [700, 170]] },
    focus: { range: 2.4, maxR: 9, haze: 0.22 }, portal: true, noCookie: true },   // the cookie would stand behind the waving brain here
};

// ---------- labels as a 2D overlay (labels + accent, 7 Dec): sharp, never blurred by the DOF, square to the camera ----------------
const LABEL_SCHEME = { hq_wide: { DESIRE: 'accent' }, hq_close: { lunch: 'accent' }, dive_3: {} };
const TEAM_W = 2.2, TEAM_H = 0.7;
function labelCanvas(lines, wpx, hpx, fpx, letter, bg) {
  const c = canvas(wpx, hpx), q = c.getContext('2d'); q.fillStyle = bg; q.fillRect(0, 0, wpx, hpx);
  const bw = Math.round(hpx * 0.07); q.strokeStyle = PAL.ink; q.lineWidth = bw; q.lineJoin = 'round'; q.strokeRect(bw / 2, bw / 2, wpx - bw, hpx - bw);
  q.fillStyle = letter; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `700 ${fpx}px ${F}`;
  lines.forEach((t, i) => q.fillText(t, wpx / 2, hpx * (lines.length === 1 ? 0.53 : 0.31 + i * 0.4))); return c; }
function teamLabel(txt, scheme) {   // both cards use the SAME size and the SAME lettering size (fitted to WILLPOWER), so they read as a pair
  const wpx = 1400, hpx = Math.round(1400 * TEAM_H / TEAM_W), tmp = canvas(10, 10).getContext('2d'); tmp.font = `700 100px ${F}`;
  const fpx = Math.round(100 * (wpx * 0.86) / tmp.measureText('WILLPOWER').width);
  return labelCanvas([txt], wpx, hpx, fpx, scheme === 'accent' ? PAL.accent : PAL.ink, PAL.cream); }
function lunchLabel(scheme, one) { if (one) return labelCanvas(['LUNCH!'], 1100, 550, 235, PAL.ink, PAL.cream); const wpx = 1100, hpx = 880; return labelCanvas(['OUT TO', 'LUNCH'], wpx, hpx, 250, scheme === 'accent' ? PAL.accent : PAL.ink, PAL.cream); }
function post(q, mesh) {   // a sharp 2D post from the floor up into the card (drawn under it), so the card is clearly planted
  const p = new THREE.Vector3(); mesh.getWorldPosition(p); const top = toScreen(p), base = toScreen(new THREE.Vector3(p.x, 0.04, p.z));
  const r = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), w = Math.abs(toScreen(p.clone().addScaledVector(r, 0.05))[0] - top[0]) * 2 + 4;
  q.save(); q.fillStyle = PAL.wood; q.strokeStyle = PAL.ink; q.lineWidth = 6; q.beginPath(); q.rect(base[0] - w / 2, top[1], w, base[1] - top[1]); q.fill(); q.stroke();
  q.fillStyle = '#8C5A3A'; q.beginPath(); q.ellipse(base[0], base[1], w * 1.5, w * 0.5, 0, 0, 7); q.fill(); q.stroke(); q.restore(); }
function overlayCard(q, mesh, cv, wW, hW, dy = 0, forcePw = 0, dx = 0) {   // draw cv as a camera-facing card of wW x hW metres centred on mesh (+dy m)
  const p = new THREE.Vector3(); mesh.getWorldPosition(p); p.y += dy; const r = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const a = toScreen(p.clone().addScaledVector(r, -wW / 2)), b = toScreen(p.clone().addScaledVector(r, wW / 2)), c = toScreen(p);
  const pw = forcePw || (b[0] - a[0]), ph = pw * hW / wW; q.save(); q.shadowColor = 'rgba(74,46,24,0.3)'; q.shadowBlur = 14; q.shadowOffsetX = 6; q.shadowOffsetY = 8;
  q.drawImage(cv, c[0] + dx - pw / 2, c[1] - ph / 2, pw, ph); q.restore(); return pw; }
window.FRAMES = ['hq_wide', 'hq_close', 'dive_3'];
let READY = null;
window.renderFrame = async name => {
  await READY;
  const S = SHOTS[name];
  camera.fov = S.fov; camera.position.set(...S.cam); camera.lookAt(...S.at); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  BRAIN.redraw(S.brain); BRAIN.m.position.set(S.brain.pos[0], 0, S.brain.pos[1]); BRAIN.m.scale.setScalar(S.brain.k || 1); HQ.brainShadow.scale.setScalar(S.brain.k || 1); HQ.brainShadow.position.set(S.brain.pos[0], 0.014, S.brain.pos[1] + 0.02);
  for (const m of BILL) { const p = new THREE.Vector3(); m.getWorldPosition(p); m.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z) - (m.parent?.rotation?.y || 0); m.rotation.z = m.userData.roll || 0; }
  { const p = new THREE.Vector3(); HQ.aframe.getWorldPosition(p); HQ.aframe.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z) - RIG_YAW; } HQ.lunch.rotation.set(0, 0, 0);
  PORTAL.visible = !!S.portal; COOKIE.m.visible = !S.noCookie; HQ.cookieShadow.material.opacity = S.noCookie ? 0 : 1;
  if (S.portal) { PORTAL.position.copy(camera.position); PORTAL.quaternion.copy(camera.quaternion); }
  const fd = camera.position.distanceTo(v3(S.brain.pos[0], 0.65, S.brain.pos[1]));
  HQ.sign.position.y = SIGN_Y + SIGN_UP[name]; HQ.lines.forEach(l => l.position.y = SIGN_Y + SIGN_UP[name] + 0.43 + 1.6);
  [HQ.WILLPOWER, HQ.DESIRE, HQ.lunch, HQ.sign].forEach(m => m.visible = false);
  render3D({ d: fd, ...S.focus });   // a shot may set its own focus distance (d)
  const c = document.getElementById('c'), q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H);
  q.drawImage(glc, 0, 0, W, H);
  { const sc = LABEL_SCHEME[name] || {}, cards = [HQ.WILLPOWER, HQ.DESIRE, HQ.lunch, HQ.sign];
    cards.forEach(m => m.visible = true); camera.updateMatrixWorld(); scene.updateMatrixWorld(true);
    overlayCard(q, HQ.sign, HQ.sign.userData.cv, 2.5, 0.86);
    const T = { hq_wide: [2.0, 1, 0], hq_close: [1.9, 0, 0], dive_3: [1.55, 1, -60] }[name], th = T[0] * TEAM_H / TEAM_W;   // [world width, DESIRE drawn at WILLPOWER's screen size (a matched pair), DESIRE nudge px]
    post(q, HQ.WILLPOWER); post(q, HQ.DESIRE);
    const tpw = overlayCard(q, HQ.WILLPOWER, teamLabel('WILLPOWER', sc.WILLPOWER), T[0], th);
    overlayCard(q, HQ.DESIRE, teamLabel('DESIRE', sc.DESIRE), T[0], th, 0, T[1] ? tpw : 0, T[2]);
    if (name === 'hq_close') overlayCard(q, HQ.lunch, lunchLabel(sc.lunch), 1.15, 0.92, 0.1);
    else { const lw = name === 'dive_3' ? 0.8 : 1.3; overlayCard(q, HQ.lunch, lunchLabel(sc.lunch, true), lw, lw / 2, 0.12); } }
  if (S.portal) {   // the tunnel's mouth falls off into the dive_2 plum at the very corners
    const g = q.createRadialGradient(W / 2, H / 2, H * 0.55, W / 2, H / 2, W * 0.62); g.addColorStop(0, 'rgba(122,52,86,0)'); g.addColorStop(1, 'rgba(122,52,86,0.85)');
    q.fillStyle = g; q.fillRect(0, 0, W, H); }
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.12; q.drawImage(grain(), 0, 0); q.restore();
  window.__last = { name, flag: toScreen(FLAG), brain: toScreen(v3(S.brain.pos[0], 0.9, S.brain.pos[1])) };
};
READY = (async () => { await document.fonts.load(`700 60px InkHand`); await document.fonts.ready; })();
