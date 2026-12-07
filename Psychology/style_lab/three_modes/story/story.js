// Style lab round 3 (7 Dec 2026), three modes, PRIVATE TEST: the Story 3D frame and the first two frames of the dive into his head.
// story_A: "...interrupted people throughout their normal day and asked what they were craving and what they were resisting."
//   Lunchtime kitchen table: donut halfway to his mouth, the salad untouched, NO SNACKS on the fridge, and the phone buzzes a survey.
// dive_1: tight push-in on the crown, the curl springs, a pink seam opens with Brain HQ's mustard light inside.
// dive_2: passing through: a pink-plum tunnel of brain folds, a bright mustard opening (Brain HQ's doorway) ahead.
// Machinery copied from test1_discipline/scene.js (locked look, STYLE.md): wash material, ink edge pass, DOF + haze, grain, drawFace, inkLine.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;

const W = 1920, H = 1080, SS = +(new URLSearchParams(location.search).get('ss') || 2), RW = W * SS, RH = H * SS;
const PAL = {
  ink: '#22192B', cream: '#F6E9D0', teal: '#4F8188', mustard: '#E9A83A', terra: '#D4633F', wood: '#C98B5A', sage: '#86A97A',
  indigo: '#3E4A8C', tee: '#FFCF3A', skin: '#F6C7A0', hair: '#3A2633', pink: '#F2A1AE', accent: '#FF5B2B',
  day: [1.0, 0.98, 0.95],          // lunchtime: warm daylight multiplier (no night lavender)
  sun: [1.10, 1.05, 0.90],         // the window patch
};
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const F = 'InkHand, "Comic Neue", sans-serif';
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const TEXT_TEX = [];
function textTex(fn) { const t = tex(fn()); TEXT_TEX.push([t, fn]); return t; }
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }
const ease = x => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };

// ---------- the wash material (scene.js's, with the light set per scene) ------------------------------------------------------
const noiseGLSL = `
float hsh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const washVS = `varying vec3 vW; varying vec3 vN; varying vec2 vUv;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w; }`;
const washFS = `
uniform vec3 uBase; uniform sampler2D uMap; uniform float uHasMap; uniform float uEmit; uniform float uFlat;
uniform vec3 uGlow; uniform float uGlowR; uniform float uGlowK; uniform vec3 uGlowCol; uniform vec3 uAmb; uniform vec3 uWinLight; uniform vec3 uLdir;
uniform vec4 uWin; uniform float uWinZ; uniform float uShaft;
uniform sampler2D uFace; uniform float uHasFace; uniform vec3 uHeadC; uniform float uHeadR; uniform vec3 uFN; uniform vec3 uFU; uniform vec3 uFR;
uniform float uHair; uniform vec3 uHairCol; uniform vec3 uInkC; uniform float uTones;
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
  if (uShaft > 0.5) { float s = (vW.z - uWinZ) / uLdir.z; vec3 q = vW - s * uLdir;
    float inWin = step(uWin.x, q.x) * step(q.x, uWin.y) * step(uWin.z, q.y) * step(q.y, uWin.w) * step(0.0, s);
    lit = mix(lit, max(lit, uWinLight), inWin * 0.75); }
  vec3 col = base * tone * lit;
  if (uHasFace > 0.5) { vec3 r = vW - uHeadC; float f = dot(r, uFN);
    float hairF = -1.0;
    if (uHair > 0.5) { vec3 dd = normalize(r); float x = dot(dd, uFR), y = dot(dd, uFU), z = dot(dd, uFN);
      hairF = y - (0.68 - 0.62 * (1.0 - z) - 0.38 * x * x + 0.085 * abs(sin(atan(x, z) * 5.0 + 0.4)));
      if (hairF > 0.0) col = uHairCol * tone * mix(vec3(1.0), lit, 0.6); }
    if (f > 0.0 && hairF < 0.0) { vec2 fuv = vec2(dot(r, uFR), dot(r, uFU)) / uHeadR * 0.5 + 0.5; vec4 fc = texture2D(uFace, fuv);
      col = mix(col, fc.rgb * mix(vec3(1.0), lit, 0.30), fc.a); }
    if (uHair > 0.5) { float e = abs(hairF) / max(fwidth(hairF), 1e-5); col = mix(col, uInkC, 1.0 - smoothstep(2.6, 3.6, e)); } }
  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
}`;
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;

// one stage = one THREE scene with its own light, meshes (for the id pass) and contact shadows
function stage(o) { return { scene: new THREE.Scene(), meshes: [], shadows: [], clear: o.clear, amb: o.amb, glow: { p: o.glowP, k: { value: o.glowK }, r: o.glowR, col: o.glowCol },
  win: o.win || { x0: 0, x1: 0, y0: 0, y1: 0, z: 0 }, ldir: o.ldir || v3(0, -1, 1).normalize(), shaft: !!o.win }; }
let CUR = null;
function wash(color, o = {}) {
  const S = CUR, du = o.du, dn = o.dn;
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uGlow: { value: S.glow.p }, uGlowK: S.glow.k, uGlowR: { value: o.glowR ?? S.glow.r }, uGlowCol: { value: new THREE.Vector3(...S.glow.col) },
    uAmb: { value: new THREE.Vector3(...S.amb) }, uWinLight: { value: new THREE.Vector3(...PAL.sun) }, uLdir: { value: S.ldir },
    uWin: { value: new THREE.Vector4(S.win.x0, S.win.x1, S.win.y0, S.win.y1) }, uWinZ: { value: S.win.z }, uShaft: { value: S.shaft && o.shaft !== false ? 1 : 0 },
    uFace: { value: o.face || blank }, uHasFace: { value: o.face ? 1 : 0 }, uHeadC: { value: o.dc ?? v3(0, 0, 0) }, uHeadR: { value: o.dr ?? 1 },
    uFN: { value: dn ?? v3(0, 0, 1) }, uFU: { value: du ?? v3(0, 1, 0) }, uFR: { value: du ? new THREE.Vector3().crossVectors(du, dn).normalize() : v3(1, 0, 0) },
    uHair: { value: o.hair ? 1 : 0 }, uHairCol: { value: hex(PAL.hair) }, uInkC: { value: hex(PAL.ink) },
    uTones: { value: o.tones === false ? 0 : o.tones === 'soft' ? 2 : 1 } } });
}
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.ink = o.ink ?? true; m.userData.idg = o.idg; (o.parent || CUR.scene).add(m); CUR.meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(color, o), pos, o); }
function cyl(r0, r1, h, color, pos, o = {}) { return add(new THREE.CylinderGeometry(r0, r1, h, o.seg ?? 32), o.mat || wash(color, { smooth: true, ...o }), pos, o); }
function segMesh(r, mat, o = {}) { const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r1 ?? r, r, 1, 28), mat); m.userData.idg = o.idg; CUR.scene.add(m); CUR.meshes.push(m); return m; }
function place(m, a, b) { const d = new THREE.Vector3().subVectors(b, a), L = Math.max(1e-4, d.length()); m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.divideScalar(L)); m.scale.set(1, L, 1); return m; }
function shadowTex() { const c = canvas(256, 256), q = c.getContext('2d');
  const g = q.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(34,22,48,0.62)'); g.addColorStop(0.62, 'rgba(34,22,48,0.55)'); g.addColorStop(1, 'rgba(34,22,48,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); }
const SHT = shadowTex();
function contactShadow(x, y, z, sx, sz, ry = 0, a = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: SHT, transparent: true, depthWrite: false, opacity: a }));
  m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, y + 0.003, z); CUR.scene.add(m); CUR.shadows.push(m); }

// ---------- textures -----------------------------------------------------------------------------------------------------------
function floorTex() { const c = canvas(1024, 1024), q = c.getContext('2d'); const r = rnd(7), tones = ['#C98B5A', '#BE7F50', '#D29663'];
  for (let i = 0; i < 8; i++) { let y = -r() * 300; while (y < 1024) { const len = 260 + r() * 340; q.fillStyle = tones[Math.floor(r() * 3)]; q.fillRect(i * 128, y, 128, len);
      inkLine(q, [[i * 128, y], [i * 128 + 128, y]], 4, PAL.ink, 50 + i * 13 + Math.floor(y), 0); y += len; } }
  for (let i = 0; i <= 8; i++) inkLine(q, [[i * 128, 0], [i * 128, 1024]], 5, PAL.ink, 10 + i, 0);
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); return t; }
function wallTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = PAL.teal; q.fillRect(0, 0, 512, 512);
  q.fillStyle = 'rgba(214,236,226,0.30)'; q.strokeStyle = 'rgba(214,236,226,0.30)'; q.lineWidth = 3; q.lineCap = 'round';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = i * 128 + (j % 2) * 64 + 32, y = j * 128 + 40;
    q.beginPath(); q.moveTo(x, y + 18); q.lineTo(x, y - 14); q.stroke(); q.beginPath(); q.ellipse(x - 7, y - 2, 7, 4, -0.6, 0, 7); q.fill(); q.beginPath(); q.ellipse(x + 7, y - 9, 7, 4, 0.6, 0, 7); q.fill(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4.5, 2.2); return t; }
function tileTex() { const c = canvas(512, 256), q = c.getContext('2d'); q.fillStyle = PAL.cream; q.fillRect(0, 0, 512, 256);   // cream backsplash tiles
  for (let x = 0; x <= 512; x += 64) inkLine(q, [[x, 0], [x, 256]], 4, '#B9A27E', x, 0); for (let y = 0; y <= 256; y += 64) inkLine(q, [[0, y], [512, y]], 4, '#B9A27E', y + 7, 0);
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1); return t; }
function skyTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = '#A9D6E0'; q.fillRect(0, 0, 512, 512);   // midday sky, flat, two clouds, a rooftop line
  q.fillStyle = '#F6F1E4'; for (const [x, y, s] of [[140, 150, 1], [380, 250, 0.8]]) { q.beginPath(); q.ellipse(x, y, 80 * s, 30 * s, 0, 0, 7); q.ellipse(x - 40 * s, y + 6, 46 * s, 24 * s, 0, 0, 7); q.ellipse(x + 30 * s, y - 16 * s, 50 * s, 32 * s, 0, 0, 7); q.fill(); }
  q.fillStyle = '#7FA7A8'; q.beginPath(); q.moveTo(0, 512); [[0, 400], [90, 400], [90, 360], [200, 360], [200, 420], [300, 420], [300, 340], [420, 340], [420, 390], [512, 390], [512, 512]].forEach(([x, y]) => q.lineTo(x, y)); q.fill();
  return tex(c); }
function clothTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = PAL.cream; q.fillRect(0, 0, 512, 512);   // sage gingham place mat
  q.fillStyle = 'rgba(134,169,122,0.55)'; for (let i = 0; i < 8; i++) { q.fillRect(i * 64, 0, 32, 512); q.fillRect(0, i * 64, 512, 32); }
  return tex(c); }
function noteTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.scale(2, 2); q.fillStyle = '#FFE070'; q.fillRect(0, 0, 256, 256);   // NO SNACKS! (square to the camera)
  q.fillStyle = PAL.ink; q.textAlign = 'center'; q.font = `700 84px ${F}`; q.fillText('NO', 128, 118); q.font = `700 62px ${F}`; q.fillText('SNACKS!', 128, 176);
  inkLine(q, [[40, 194], [128, 189], [216, 195]], 8, PAL.terra, 4, 2); inkLine(q, [[56, 207], [200, 203]], 8, PAL.terra, 5, 2);
  return c; }
function noteTexOld() { const c = canvas(256, 256), q = c.getContext('2d'); q.fillStyle = '#FFE070'; q.fillRect(0, 0, 256, 256);   // the original small note (kept for dive_1, which must not change)
  q.fillStyle = PAL.ink; q.textAlign = 'center'; q.font = `700 66px ${F}`; q.fillText('NO', 128, 86); q.font = `700 54px ${F}`; q.fillText('SNACKS!', 128, 150);
  inkLine(q, [[48, 188], [128, 178], [208, 190]], 8, PAL.terra, 4, 2); inkLine(q, [[56, 206], [200, 200]], 8, PAL.terra, 5, 2);
  return c; }
let NOTE_NEW = null, NOTE_OLD = null;
function clockTex() { const c = canvas(256, 256), q = c.getContext('2d'); q.fillStyle = PAL.cream; q.fillRect(0, 0, 256, 256);   // 12:30, ticks only
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r0 = i % 3 ? 100 : 88; inkLine(q, [[128 + Math.sin(a) * r0, 128 - Math.cos(a) * r0], [128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112]], i % 3 ? 6 : 10, PAL.ink, i, 0); }
  inkLine(q, [[128, 128], [128 + Math.sin(0.26) * 60, 128 - Math.cos(0.26) * 60]], 12, PAL.ink, 1, 0);   // hour hand just past 12
  inkLine(q, [[128, 128], [128, 214]], 8, PAL.ink, 2, 0); q.fillStyle = PAL.ink; q.beginPath(); q.arc(128, 128, 10, 0, 7); q.fill();
  return tex(c); }
function frostTex(col) { const c = canvas(256, 128), q = c.getContext('2d'); q.fillStyle = col; q.fillRect(0, 0, 256, 128); const r = rnd(col.length * 13);   // sprinkles
  const sc = [PAL.cream, PAL.mustard, PAL.sage, PAL.indigo]; for (let i = 0; i < 46; i++) { q.strokeStyle = sc[i % 4]; q.lineWidth = 5; q.lineCap = 'round'; const x = r() * 256, y = r() * 128, a = r() * 3; q.beginPath(); q.moveTo(x, y); q.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); q.stroke(); }
  return tex(c); }
function knuckleTex() { const S = 256, c = canvas(S, S), q = c.getContext('2d');
  for (const x of [84, 128, 172]) { q.strokeStyle = PAL.ink; q.lineWidth = 14; q.lineCap = 'round'; q.beginPath(); q.moveTo(x, 150); q.quadraticCurveTo(x + 4, 200, x, 226); q.stroke(); }
  return tex(c); }

// ---------- the face (scene.js drawFace + 'lift' for surprise and an 'o' mouth) -------------------------------------------------------
const FACE = { c: canvas(512, 512) }; FACE.t = tex(FACE.c);
function drawFace(st) {
  const S = 512, q = FACE.c.getContext('2d'); q.clearRect(0, 0, S, S);
  const L = (a, b, k) => a + (b - a) * k, op = st.open, [lx, ly] = st.look || [0, 0], lift = st.lift || 0;
  q.fillStyle = 'rgba(240,120,128,0.55)'; for (const x of [116, 396]) { q.beginPath(); q.ellipse(x, 336, 46, 30, 0, 0, 7); q.fill(); }
  const eye = (cx, cy, s) => {
    const lidY = cy - 54 + (1 - op) * 118;
    q.save(); q.beginPath(); q.ellipse(cx, cy, 54, 66, 0, 0, 7); q.fillStyle = '#FFFFFF'; q.fill(); q.clip();
    q.fillStyle = '#5A3A2E'; q.beginPath(); q.arc(cx + s * 2 + lx, cy + 6 + ly, 23, 0, 7); q.fill();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(cx + s * 2 + lx, cy + 6 + ly, 12, 0, 7); q.fill();
    q.fillStyle = '#FFFFFF'; q.beginPath(); q.arc(cx + s * 2 + lx - 8, cy - 3 + ly, 6, 0, 7); q.fill();
    if (op < 1) { q.fillStyle = PAL.skin; q.fillRect(cx - 70, cy - 90, 140, lidY - (cy - 90)); }
    q.restore();
    q.strokeStyle = PAL.ink; q.lineWidth = 11; q.beginPath(); q.ellipse(cx, cy, 54, 66, 0, 0, 7); q.stroke(); };
  eye(178, 252, -1); eye(334, 252, 1);
  const w = st.worry || 0;
  for (const s of [-1, 1]) { const x0 = 256 + s * 30, x1 = 256 + s * 120; q.fillStyle = PAL.hair; q.beginPath();
    const yi = L(158, 136, w) - lift * 44, yo = L(160, 184, w) - lift * 30, ya = L(146, 140, w) - lift * 62;
    q.moveTo(x0, yi); q.quadraticCurveTo((x0 + x1) / 2, ya, x1, yo); q.quadraticCurveTo((x0 + x1) / 2, ya + 22, x0, yi + 24); q.closePath(); q.fill();
    q.strokeStyle = PAL.ink; q.lineWidth = 3; q.stroke(); }
  inkLine(q, [[262, 306], [276, 318], [262, 328]], 8, PAL.ink, 7, 0);
  if (st.mouth === 'o') { q.fillStyle = '#6E2E3E'; q.strokeStyle = PAL.ink; q.lineWidth = 9; q.beginPath(); q.ellipse(258, 392, 22, 28, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = '#E8798A'; q.beginPath(); q.ellipse(258, 408, 12, 7, 0, 0, 7); q.fill(); }
  else if (st.mouth === 'wavy') inkLine(q, [[214, 384], [233, 375], [251, 383], [269, 375], [288, 381], [300, 389]], 10, PAL.ink, 6, 0);
  else inkLine(q, [[228, 384], [248, 389], [268, 389], [286, 384]], 9, PAL.ink, 6, 0);
  FACE.t.needsUpdate = true; }

// ---------- stage 1: the kitchen at lunchtime -------------------------------------------------------------------------------------
const TABLE = { x0: -1.0, x1: 1.15, z0: -0.55, z1: 0.45, top: 0.75 };
const PHONE = v3(0.66, TABLE.top + 0.012, -0.16);
const K = stage({ clear: PAL.teal, amb: PAL.day, glowP: PHONE.clone().add(v3(0, 0.03, 0)), glowK: 0.55, glowR: 0.42, glowCol: [1.22, 0.86, 0.66],
  win: { x0: 0.85, x1: 1.85, y0: 1.15, y1: 2.05, z: -1.6 }, ldir: v3(-0.35, -0.75, 1).normalize() });
const HEAD = { c: v3(0, 1.56, -0.78), r: 0.27 };
const faceN = v3(0.30, 0.02, 1).normalize();
const faceUp = v3(0, 1, 0).addScaledVector(faceN, -faceN.y).normalize();
const faceRight = new THREE.Vector3().crossVectors(faceUp, faceN).normalize();
const RIG = {};
function buildKitchen() {
  CUR = K; const WZ = -1.6, WH = 3.2;
  add(new THREE.PlaneGeometry(7, 5), wash('#FFFFFF', { map: floorTex() }), [0.2, 0, 0.9], { rot: [-Math.PI / 2, 0, 0] });
  box(7.2, WH, 0.15, '#FFFFFF', [0.2, WH / 2, WZ - 0.075], { map: wallTex() });
  box(7, 0.12, 0.03, PAL.cream, [0.2, 0.06, WZ + 0.015]);
  // the fridge (sage, retro) on the left, NO SNACKS on its door, a magnet; contact shadow under it
  const fx = -1.28, fz = WZ + 0.36;
  add(new THREE.BoxGeometry(0.78, 1.95, 0.68), wash(PAL.sage), [fx, 0.975, fz]);
  box(0.76, 0.02, 0.01, '#5E8256', [fx, 1.32, fz + 0.345]);                                     // freezer door split
  box(0.04, 0.34, 0.05, PAL.cream, [fx + 0.29, 1.55, fz + 0.36]); box(0.04, 0.5, 0.05, PAL.cream, [fx + 0.29, 0.98, fz + 0.36]);   // handles
  NOTE_NEW = add(new THREE.PlaneGeometry(0.56, 0.56), wash('#FFFFFF', { map: textTex(noteTex), tones: false, shaft: false }), [fx - 0.03, 1.08, fz + 0.346], { rot: [0, 0, 0.03] });
  NOTE_OLD = add(new THREE.PlaneGeometry(0.40, 0.40), wash('#FFFFFF', { map: textTex(noteTexOld), tones: false, shaft: false }), [fx - 0.05, 1.10, fz + 0.346], { rot: [0, 0, 0.05] });
  add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 20), wash(PAL.terra, { smooth: true }), [fx - 0.05, 1.28, fz + 0.355], { rot: [Math.PI / 2, 0, 0] });
  contactShadow(fx, 0, fz, 1.0, 0.9);
  // counter along the back wall on the right: wood cabinets, cream top, tile backsplash, a kettle and a plant
  const cx0 = -0.88, cx1 = 3.0, cz = WZ + 0.32;
  box(cx1 - cx0, 0.86, 0.6, PAL.wood, [(cx0 + cx1) / 2, 0.43, cz]);
  for (let x = cx0 + 0.5; x < cx1; x += 0.5) box(0.01, 0.7, 0.01, '#8E5A3A', [x, 0.45, cz + 0.302]);
  box(cx1 - cx0 + 0.04, 0.05, 0.64, PAL.cream, [(cx0 + cx1) / 2, 0.885, cz]);
  add(new THREE.PlaneGeometry(cx1 - cx0, 0.42), wash('#FFFFFF', { map: tileTex(), tones: false }), [(cx0 + cx1) / 2, 1.12, WZ + 0.005]);
  // window above the counter: sky, cream frame, sill
  const W0 = K.win, wx = (W0.x0 + W0.x1) / 2, wy = (W0.y0 + W0.y1) / 2, ww = W0.x1 - W0.x0, wh = W0.y1 - W0.y0, fw = 0.07;
  add(new THREE.PlaneGeometry(ww, wh), wash('#FFFFFF', { map: skyTex(), emit: true }), [wx, wy, WZ + 0.004]);
  box(ww + 2 * fw, fw, 0.06, PAL.cream, [wx, W0.y1 + fw / 2, WZ + 0.03]); box(ww + 2 * fw, fw, 0.06, PAL.cream, [wx, W0.y0 - fw / 2, WZ + 0.03]);
  box(fw, wh, 0.06, PAL.cream, [W0.x0 - fw / 2, wy, WZ + 0.03]); box(fw, wh, 0.06, PAL.cream, [W0.x1 + fw / 2, wy, WZ + 0.03]);
  box(0.035, wh, 0.03, PAL.cream, [wx, wy, WZ + 0.02]); box(ww + 0.25, 0.05, 0.14, PAL.cream, [wx, W0.y0 - fw - 0.025, WZ + 0.07]);
  // wall clock: 12:30, lunchtime
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 40), wash(PAL.mustard, { smooth: true }), [-0.52, 1.98, WZ + 0.03], { rot: [Math.PI / 2, 0, 0] });
  add(new THREE.CircleGeometry(0.165, 40), wash('#FFFFFF', { map: clockTex(), tones: false, shaft: false }), [-0.52, 1.98, WZ + 0.057]);
  // the table: wood top on four legs, a gingham place mat
  const T = TABLE, tx = (T.x0 + T.x1) / 2, tz = (T.z0 + T.z1) / 2;
  box(T.x1 - T.x0, 0.05, T.z1 - T.z0, PAL.wood, [tx, T.top - 0.025, tz]);
  for (const x of [T.x0 + 0.07, T.x1 - 0.07]) for (const z of [T.z0 + 0.07, T.z1 - 0.07]) box(0.06, T.top - 0.05, 0.06, '#B57A4C', [x, (T.top - 0.05) / 2, z]);
  contactShadow(tx, 0, tz, 2.6, 1.4);
  add(new THREE.PlaneGeometry(0.62, 0.42), wash('#FFFFFF', { map: clothTex(), tones: false }), [0.08, T.top + 0.002, -0.12], { rot: [-Math.PI / 2, 0, 0] });
  // the salad: cream bowl, heaped leaves, the fork standing in it, untouched
  const sx = 0.08, sz = -0.12;
  cyl(0.19, 0.12, 0.10, PAL.cream, [sx, T.top + 0.05, sz]); contactShadow(sx, T.top, sz, 0.48, 0.34);
  const lr = rnd(21), greens = ['#A3CF84', '#76AD63', '#86A97A', '#5A9A5C'];
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + lr(), rr = i < 7 ? 0.1 : 0.03;
    add(new THREE.SphereGeometry(0.075, 20, 12), wash(greens[i % 4], { smooth: true }), [sx + Math.cos(a) * rr, T.top + 0.11 + (i < 7 ? 0 : 0.04), sz + Math.sin(a) * rr * 0.8], { scale: [1, 0.55, 1], rot: [lr() * 0.6, lr() * 3, lr() * 0.6] }); }
  for (const [dx, dz, c] of [[0.05, 0.06, PAL.terra], [-0.07, 0.04, PAL.terra], [0.0, -0.06, PAL.tee]]) add(new THREE.SphereGeometry(0.03, 16, 10), wash(c, { smooth: true }), [sx + dx, T.top + 0.165, sz + dz]);
  const fork = new THREE.Group(); fork.position.set(sx + 0.07, T.top + 0.15, sz + 0.02); fork.rotation.set(0.15, 0, -0.35); K.scene.add(fork);
  add(new THREE.BoxGeometry(0.02, 0.24, 0.008), wash('#C9C2B8'), [0, 0.12, 0], { parent: fork });
  // the donut box: pink, lid open, one donut gone (it is in his hand)
  const bx = -0.52, bz = 0.02, BW = 0.46, BD = 0.34, BH = 0.07, g = new THREE.Group(); g.position.set(bx, T.top, bz); g.rotation.y = 0.22; K.scene.add(g);
  box(BW, 0.01, BD, PAL.pink, [0, 0.005, 0], { parent: g });
  box(BW, BH, 0.012, PAL.pink, [0, BH / 2, BD / 2], { parent: g }); box(0.012, BH, BD, PAL.pink, [-BW / 2, BH / 2, 0], { parent: g }); box(0.012, BH, BD, PAL.pink, [BW / 2, BH / 2, 0], { parent: g });
  const lid = new THREE.Group(); lid.position.set(0, BH, -BD / 2); lid.rotation.x = -1.95; g.add(lid);
  box(BW, 0.012, BD, '#F7B9C3', [0, 0, BD / 2], { parent: lid });
  const icings = ['#7A4A3A', PAL.pink, PAL.cream, '#7A4A3A'];
  [[-0.11, -0.075], [0.11, -0.075], [-0.11, 0.08], [0.11, 0.08]].forEach(([dx, dz], i) => { if (i === 2) return; donut([dx, 0.045, dz], icings[i], g, [-Math.PI / 2 + 0.25, 0, 0]); });
  contactShadow(bx, T.top, bz, 0.62, 0.48, 0.22);
  // the phone: lying on the table, buzzing; the screen is the frame's one accent
  const ph = new THREE.Group(); ph.position.copy(PHONE); ph.rotation.y = -0.35; K.scene.add(ph); RIG.phone = ph;
  box(0.11, 0.014, 0.2, '#2B2238', [0, 0, 0], { parent: ph });
  box(0.094, 0.002, 0.18, PAL.accent, [0, 0.008, 0], { parent: ph, emit: true, ink: true });
  contactShadow(PHONE.x, T.top, PHONE.z, 0.2, 0.28, -0.35);
  // a water glass for scale/life
  add(new THREE.CylinderGeometry(0.045, 0.04, 0.14, 24), wash('#CFE6E6', { smooth: true }), [0.86, T.top + 0.07, -0.40]); contactShadow(0.86, T.top, -0.40, 0.14, 0.14);
}
function donut(pos, icing, parent, rot) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.set(...rot); (parent || CUR.scene).add(g);
  add(new THREE.TorusGeometry(0.062, 0.034, 16, 36), wash('#D9944F', { smooth: true }), [0, 0, 0], { parent: g });
  add(new THREE.TorusGeometry(0.062, 0.03, 16, 36), wash('#FFFFFF', { smooth: true, map: frostTex(icing) }), [0, 0, 0.014], { parent: g, scale: [1.03, 1.03, 0.75] });
  return g; }
// the hero, sitting upright behind the table (scene.js's rig ideas: sphere head + face texture + hair in the shader, the crown curl,
// T-shirt body with real sleeves and mustard hem bands + crew neck, thin ink stick limbs, round hands)
function buildHero() {
  CUR = K; const c = HEAD.c;
  RIG.head = add(new THREE.SphereGeometry(HEAD.r, 96, 48), wash(PAL.skin, { smooth: true, face: FACE.t, hair: true, dc: c, dr: HEAD.r, dn: faceN, du: faceUp }), c.toArray());
  const root = c.clone().addScaledVector(faceUp.clone().multiplyScalar(0.92).addScaledVector(faceN, 0.38).normalize(), HEAD.r * 0.93);
  const curve = new THREE.CatmullRomCurve3([[0, -0.03, 0.01], [0.0, 0.05, 0.0], [0.03, 0.12, -0.01], [0.08, 0.16, -0.01], [0.13, 0.14, -0.005], [0.14, 0.09, 0.0], [0.10, 0.065, 0.0], [0.075, 0.09, 0.0]].map(([a, b, d]) => v3(a * 1.1, b * 1.1, d)));
  const TS = 80, RS = 12, tg = new THREE.TubeGeometry(curve, TS, 0.033, RS), tp = tg.attributes.position;
  for (let j = 0; j <= TS; j++) { const p = curve.getPointAt(j / TS), sc = 1 - 0.72 * (j / TS); for (let k = 0; k <= RS; k++) { const i = j * (RS + 1) + k;
    tp.setXYZ(i, p.x + (tp.getX(i) - p.x) * sc, p.y + (tp.getY(i) - p.y) * sc, p.z + (tp.getZ(i) - p.z) * sc); } }
  tg.computeVertexNormals();
  RIG.curl = add(tg, wash(PAL.hair, { smooth: true }), root.toArray()); RIG.curlRoot = root;
  const teeO = { smooth: true, tones: 'soft' }, TZ = c.z + 0.02;
  add(new THREE.CapsuleGeometry(0.17, 0.2, 8, 24), wash(PAL.tee, teeO), [0, 0.99, TZ], { scale: [1.12, 1, 0.72], idg: 'tee' });
  const ink = wash(PAL.ink, { emit: true }), n0 = v3(0, 1.22, TZ + 0.02), n1 = c.clone().add(v3(0.0, -HEAD.r * 0.85, 0.03));
  place(segMesh(0.02, ink), n0, n1);
  const collar = add(new THREE.TorusGeometry(0.06, 0.014, 12, 36), wash(PAL.mustard, teeO), [0, 1.225, TZ + 0.015], { idg: 'collar', rot: [Math.PI / 2 - 0.25, 0, 0] });
  // arms: s = -1 holds the donut halfway to his mouth (frozen), s = +1 flat on the table by the phone
  const arms = [{ s: -1, SH: v3(-0.17, 1.12, TZ + 0.02), EL: v3(-0.40, 0.95, -0.52), HD: v3(-0.40, 1.30, -0.36) },
                { s: 1, SH: v3(0.17, 1.12, TZ + 0.02), EL: v3(0.36, 0.90, -0.52), HD: v3(0.44, TABLE.top + 0.04, -0.05) }];
  for (const A of arms) {
    const dir = A.EL.clone().sub(A.SH).normalize(), E = A.SH.clone().addScaledVector(dir, 0.15);
    place(segMesh(0.085, wash(PAL.tee, teeO), { r1: 0.07, idg: 'tee' }), A.SH.clone().addScaledVector(dir, -0.03), E);                       // sleeve (cloth, flares at the hem)
    place(segMesh(0.088, wash(PAL.mustard, teeO), { idg: 'hem' + A.s }), E.clone().addScaledVector(dir, -0.028), E.clone().addScaledVector(dir, 0.004));  // hem band
    const a0 = E.clone().addScaledVector(dir, -0.02);
    place(segMesh(0.016, ink), a0, A.EL); place(segMesh(0.016, ink), A.EL, A.HD); add(new THREE.SphereGeometry(0.016, 12, 8), ink, A.EL.toArray(), { ink: false });
    const toCam = v3(0.4, 0.1, 1).normalize();
    add(new THREE.SphereGeometry(0.052, 24, 14), wash(PAL.skin, { smooth: true, face: knuckleTex(), dc: A.HD, dr: 0.052, dn: A.s < 0 ? toCam : v3(0, 0.75, 0.66).normalize(), du: A.s < 0 ? v3(0, 1, 0).addScaledVector(toCam, -toCam.y).normalize() : v3(0, 0.66, -0.75).normalize() }), A.HD.toArray(), { scale: A.s > 0 ? [1, 0.8, 1] : [1, 1, 1] });
  }
  RIG.donut = donut([-0.41, 1.385, -0.42], PAL.pink, null, [0.1, 0.35, 0.2]);
  RIG.arms = arms;
}

// ---------- stage 2: the tunnel through his head (brain folds, pink to plum, Brain HQ's mustard light ahead) -------------------------
const TUN = { n: 8, step: 0.72, r0: 1.35, end: null };
const D = stage({ clear: '#5C2E52', amb: [1, 1, 1], glowP: v3(0, 0, -8 * 0.72), glowK: 1.0, glowR: 3.2, glowCol: [1.22, 0.98, 0.86] });
// gyri: each ring is a string of rounded lumps (|sin| bulges, sharp creases between them, so the edge pass inks every crease);
// the texture darkens the same creases (sulci). u of a torus = its major angle, so the texture lines up with the lumps.
const lumpF = (a, n, ph) => Math.abs(Math.sin(a * n + 0.55 * Math.sin(a * 3 + ph)));
function foldTex(base, line, n, ph) { const c = canvas(2048, 64), q = c.getContext('2d');
  for (let x = 0; x < 2048; x++) { const s = lumpF((x + 0.5) / 2048 * Math.PI * 2, n, ph); q.fillStyle = s < 0.30 ? line : base; q.fillRect(x, 0, 1, 64); }
  const t = tex(c); t.wrapS = THREE.RepeatWrapping; return t; }
function buildTunnel() {
  CUR = D; const pinks = ['#F2A1AE', '#E88A9E', '#D9758F', '#C4628A', '#A95381', '#8E4A78'];
  for (let i = 0; i < TUN.n; i++) {
    const z = -i * TUN.step, R = TUN.r0 * (1 - 0.05 * i), tube = 0.34 * (1 - 0.05 * i), geo = new THREE.TorusGeometry(R, tube, 24, 240), p = geo.attributes.position, r = rnd(31 + i);
    const ph = r() * 6, ph2 = r() * 6, n = 6 + Math.floor(r() * 3);
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), zz = p.getZ(k), a = Math.atan2(y, x), cx = R * Math.cos(a), cy = R * Math.sin(a);
      const L = 0.72 + 0.42 * lumpF(a, n, ph), bump = 1 + 0.035 * Math.sin(a * 5 + ph2);
      p.setXYZ(k, (cx + (x - cx) * L) * bump, (cy + (y - cy) * L) * bump, zz * L); }
    geo.computeVertexNormals();
    const ci = Math.min(pinks.length - 1, Math.floor(i / 1.4)), col = pinks[ci], line = ['#C9607A', '#B9567A', '#A84C72', '#93416A', '#7C3962', '#68325A'][ci];
    add(geo, wash('#FFFFFF', { smooth: true, map: foldTex(col, line, n, ph) }), [0, 0, z], { rot: [0, 0, r() * 6] });
  }
  TUN.end = -(TUN.n - 1) * TUN.step - 0.25;
  add(new THREE.CylinderGeometry(TUN.r0 * 1.3, TUN.r0 * 0.4, Math.abs(TUN.end) + 2, 48, 1, true), wash('#6E3560', { side: THREE.BackSide, tones: false }), [0, 0, TUN.end / 2 + 0.5], { rot: [Math.PI / 2, 0, 0] });
  add(new THREE.CircleGeometry(TUN.r0 * 0.9, 48), wash(PAL.mustard, { emit: true }), [0, 0, TUN.end - 0.3]);   // the opening: Brain HQ's light
  D.glow.p.set(0, 0, TUN.end);
}

// ---------- dive_1's open head: the scalp (hair cap + curl) hinged open like a lid, brain folds inside, mustard light in the gap ----------
const OPEN = { h: 0.62, ang: 1.18, parts: [] };
const CLEAR = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); CLEAR.needsUpdate = true;
function brainTex() { const c = canvas(1024, 512), q = c.getContext('2d'), r = rnd(41); q.fillStyle = PAL.pink; q.fillRect(0, 0, 1024, 512);
  q.lineCap = 'round'; q.lineJoin = 'round'; const P = [];
  for (let i = 0; i < 60; i++) { let x = r() * 1024, y = 30 + r() * 452, a = r() * 6; const pts = [[x, y]];
    for (let k = 0; k < 6; k++) { a += (r() - 0.5) * 2.4; x += Math.cos(a) * 30; y += Math.sin(a) * 20; pts.push([x, y]); } P.push(pts); }
  P.push([[0, 256], [256, 250], [512, 262], [768, 250], [1024, 256]]);   // the fissure between the halves (the equator runs front, top, back)
  const path = pts => { q.beginPath(); q.moveTo(...pts[0]); for (let k = 1; k < pts.length - 1; k++) q.quadraticCurveTo(...pts[k], (pts[k][0] + pts[k + 1][0]) / 2, (pts[k][1] + pts[k + 1][1]) / 2); q.lineTo(...pts.at(-1)); };
  for (const pts of P) { path(pts); q.strokeStyle = '#D9758F'; q.lineWidth = 24; q.stroke(); }   // sulci: a deeper pink groove
  for (const pts of P) { path(pts); q.strokeStyle = PAL.ink; q.lineWidth = 7; q.stroke(); }        // with an ink core
  return tex(c); }
function buildOpenHead() {
  CUR = K; const c = HEAD.c, r = HEAD.r, U = faceUp, B = faceN, A = faceRight, h = OPEN.h, th = Math.acos(h), rc = r * Math.sqrt(1 - h * h);
  const qU = new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), U), hide = m => { m.visible = false; OPEN.parts.push(m); return m; };
  const cutC = c.clone().addScaledVector(U, h * r);
  OPEN.headGeo = new THREE.SphereGeometry(r, 96, 48, 0, Math.PI * 2, th, Math.PI - th).applyQuaternion(qU);   // the head, scalp cut away
  OPEN.cut = cutC; OPEN.rc = rc;
  const r2 = r * 0.985; hide(add(new THREE.SphereGeometry(r2, 64, 32, 0, Math.PI * 2, Math.acos(h * r / r2), Math.PI).applyQuaternion(qU), wash('#F7C45C', { emit: true, side: THREE.BackSide }), c.toArray()));   // mustard light inside
  hide(add(new THREE.SphereGeometry(r * 0.84, 96, 64).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), A)), wash('#FFFFFF', { smooth: true, map: brainTex(), tones: 'soft' }), c.clone().addScaledVector(U, 0.06 * r).toArray()));   // the brain
  const qZU = new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), U);
  hide(add(new THREE.RingGeometry(rc * 0.90, rc, 96).applyQuaternion(qZU), wash('#E6A88A', { tones: false }), cutC.toArray()));   // the cut edge of the scalp (its thickness)
  // the lid: a group hinged at the near-side edge of the cut (screen right), flipped up about the front-back axis, so we see the hair cap in profile
  const pivot = cutC.clone().addScaledVector(A, rc), G = new THREE.Group(); G.position.copy(pivot); K.scene.add(G);
  const Q = new THREE.Quaternion().setFromAxisAngle(B, -OPEN.ang); G.quaternion.copy(Q); G.updateMatrixWorld(true); OPEN.G = G; OPEN.Q = Q; OPEN.pivot = pivot;
  const lc = c.clone().sub(pivot), lidMat = wash(PAL.skin, { smooth: true, face: CLEAR, hair: true, dc: pivot.clone().add(lc.clone().applyQuaternion(Q)), dr: r, dn: B.clone().applyQuaternion(Q), du: U.clone().applyQuaternion(Q) });
  hide(add(new THREE.SphereGeometry(r, 96, 24, 0, Math.PI * 2, 0, th).applyQuaternion(qU), lidMat, lc.toArray(), { parent: G }));
  const under = cutC.clone().sub(pivot), qZd = new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), U.clone().negate());
  const TH = 0.022;   // the scalp's thickness: a peach band round the lid's rim
  hide(add(new THREE.CylinderGeometry(rc * 0.998, rc * 0.998, TH, 96, 1, true).applyQuaternion(qU), wash('#E6A88A', { tones: false, side: THREE.DoubleSide }), under.clone().addScaledVector(U, -TH / 2).toArray(), { parent: G }));
  hide(add(new THREE.CircleGeometry(rc * 0.998, 96).applyQuaternion(qZd), wash('#E6A88A', { tones: false }), under.clone().addScaledVector(U, -TH).toArray(), { parent: G }));   // the lid's rim
  hide(add(new THREE.CircleGeometry(rc * 0.90, 96).applyQuaternion(qZd), wash('#D98A86', { tones: false }), under.clone().addScaledVector(U, -TH + 0.004).toArray(), { parent: G }));   // its underside
  // the curl rides on the lid (its own copy; the head's curl is hidden while the lid is open)
  OPEN.curl = hide(add(RIG.curl.geometry, wash(PAL.hair, { smooth: true }), RIG.curlRoot.clone().sub(pivot).toArray(), { parent: G, scale: [0.8, 0.8, 0.8] }));
}
function openHead(on) { RIG.head.geometry = on ? OPEN.headGeo : OPEN.closedGeo; RIG.curl.visible = !on; OPEN.parts.forEach(m => m.visible = on); }

buildKitchen(); buildHero(); OPEN.closedGeo = RIG.head.geometry; buildOpenHead(); buildTunnel();

// ---------- renderer + passes (scene.js's) ----------------------------------------------------------------------------------------
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
for (const S of [K, D]) { const IDG = {}; S.meshes.forEach((m, i) => { const k = m.userData.idg ? (IDG[m.userData.idg] ??= i + 1) : i + 1;
  m.userData.idMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side: m.material.side }); m.userData.mat = m.material; }); }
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
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uKeep: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uHaze: { value: hex('#4B4F86') }, uHazeK: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tD; uniform vec2 uRes; uniform float uFocus, uRange, uMaxR, uNear, uFar, uHazeK, uKeep; uniform vec3 uHaze; varying vec2 vUv;
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  float coc(vec2 uv){ return clamp((abs(lin(uv) - uFocus) - 0.08) / uRange, 0.0, 1.0); }
  void main(){ float c0 = coc(vUv);
    if (uKeep > 0.0) { for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; c0 = min(c0, coc(vUv + vec2(cos(a), sin(a)) * uKeep / uRes)); } }   // ink next to a sharp edge stays sharp
    vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, c0 * uHazeK); gl_FragColor = vec4(col, 1.0); }` });
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 60);
function render3D(S, focus) {
  const sc = S.scene; S.shadows.forEach(s => s.visible = true);
  R.setRenderTarget(colorRT); R.setClearColor(hex(S.clear)); R.clear(); R.render(sc, camera);
  S.shadows.forEach(s => s.visible = false);
  S.meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(sc, camera);
  S.meshes.forEach(m => m.material = m.userData.mat);
  sc.overrideMaterial = new THREE.MeshNormalMaterial({ side: focus?.dbl ? THREE.DoubleSide : THREE.FrontSide }); R.setRenderTarget(nrmRT); R.clear(); R.render(sc, camera); sc.overrideMaterial = null;
  S.shadows.forEach(s => s.visible = true);
  fsQuad.material = inkMat; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = focus?.d ?? 2; u.uRange.value = focus?.range ?? 1; u.uMaxR.value = (focus?.maxR ?? 0) * SS; u.uHazeK.value = focus?.haze ?? 0; u.uKeep.value = (focus?.keep ?? 0) * SS;
  u.uHaze.value = hex(focus?.hazeCol ?? '#4B4F86');
  fsQuad.material = dofMat; R.setRenderTarget(null); R.render(fsScene, fsCam);
}
function setCam(pos, tg, fov, roll = 0) { camera.fov = fov; camera.position.copy(pos); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }

// ---------- 2D overlays -----------------------------------------------------------------------------------------------------------
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = canvas(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 30; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }
function halo(q, x, y, R, rgb, a0 = 0.8, sx = 1.25) { q.save(); q.globalCompositeOperation = 'screen'; q.translate(x, y); q.scale(sx, 1);
  const g = q.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(${rgb},${a0})`); g.addColorStop(0.28, `rgba(${rgb},${a0 * 0.5})`); g.addColorStop(0.7, `rgba(${rgb},${a0 * 0.1})`); g.addColorStop(1, `rgba(${rgb},0)`);
  q.fillStyle = g; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); q.restore(); }
function buzzArcs(q, x, y, s, n = 3) { q.save(); q.lineCap = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = 7 * s;
  for (const side of [-1, 1]) for (let k = 0; k < n; k++) { const rr = (84 + k * 22) * s; q.beginPath(); const a0 = side < 0 ? Math.PI - 0.42 : -0.42, a1 = side < 0 ? Math.PI + 0.42 : 0.42; q.arc(x, y, rr, a0, a1); q.stroke(); }
  q.restore(); }
function rrect(q, x, y, w, h, r) { q.beginPath(); q.roundRect(x, y, w, h, r); }
// the survey notification: a camera-facing card on a tail from the phone (the frame's cue: accent header, two questions, two buttons)
function surveyCard(q, x, y, tail) {
  const w = 740, h = 424; q.save(); q.lineJoin = 'round';
  // tail (drawn first, under the card)
  q.fillStyle = PAL.cream; q.strokeStyle = PAL.ink; q.lineWidth = 9;
  q.beginPath(); q.moveTo(x + 150, y + h - 4); q.quadraticCurveTo(x + 120, y + h + 60, tail[0], tail[1]); q.quadraticCurveTo(x + 210, y + h + 40, x + 250, y + h - 4); q.closePath();
  q.save(); q.fillStyle = 'rgba(30,18,44,0.35)'; q.translate(12, 14); q.fill(); q.restore(); q.fill(); q.stroke();
  rrect(q, x, y, w, h, 34); q.save(); q.fillStyle = 'rgba(30,18,44,0.35)'; q.translate(12, 14); q.fill(); q.restore(); q.fill();
  // header strip in the accent with a bell
  q.save(); rrect(q, x, y, w, h, 34); q.clip(); q.fillStyle = PAL.ink; q.fillRect(x, y, w, 100); q.restore();
    rrect(q, x, y, w, h, 34); q.lineWidth = 10; q.strokeStyle = PAL.ink; q.stroke();
  q.save(); q.translate(x + 62, y + 52); q.fillStyle = '#FFF6E6'; q.strokeStyle = PAL.ink; q.lineWidth = 5;    // bell
  q.beginPath(); q.moveTo(-22, 16); q.quadraticCurveTo(-20, -24, 0, -24); q.quadraticCurveTo(20, -24, 22, 16); q.closePath(); q.fill(); q.stroke();
  q.beginPath(); q.arc(0, 22, 7, 0, 7); q.fill(); q.stroke(); q.restore();
  q.textBaseline = 'middle'; q.font = `700 62px ${F}`; q.fillStyle = '#FFF6E6'; q.textAlign = 'left';
  q.fillText('QUICK CHECK-IN', x + 110, y + 54);
  // the two questions, the key words bigger
  const row = (yy, a, b) => { q.fillStyle = PAL.ink; q.font = `700 42px ${F}`; q.fillText(a, x + 40, yy + 6); const aw = q.measureText(a).width; q.font = `700 76px ${F}`; q.fillStyle = PAL.accent; q.fillText(b, x + 40 + aw + 14, yy - 4); };
  row(y + 168, 'What are you', 'CRAVING?'); row(y + 262, 'What are you', 'RESISTING?');
  // two answer buttons
  for (const [bx, label, fill] of [[x + 40, 'ANSWER', PAL.mustard], [x + 390, 'LATER', PAL.cream]]) { rrect(q, bx, y + 322, 310, 82, 12); q.fillStyle = fill; q.fill(); q.lineWidth = 8; q.strokeStyle = PAL.ink; q.stroke();
    q.fillStyle = PAL.ink; q.textAlign = 'center'; q.font = `700 54px ${F}`; q.fillText(label, bx + 155, y + 364); q.textAlign = 'left'; }
  q.restore(); }
function speedLines(q, x, y, r0, r1, n, seed, lw = 8, col = PAL.ink, a = 1) { const r = rnd(seed); q.save(); q.globalAlpha = a; q.strokeStyle = col; q.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2 + r() * 0.25, l0 = r0 * (0.9 + r() * 0.3), l1 = r1 * (0.85 + r() * 0.3); q.lineWidth = lw * (0.6 + r() * 0.8);
    q.beginPath(); q.moveTo(x + Math.cos(ang) * l0, y + Math.sin(ang) * l0); q.lineTo(x + Math.cos(ang) * l1, y + Math.sin(ang) * l1); q.stroke(); }
  q.restore(); }
function brainFolds(q, cx, cy, rx, ry, seed, col, lw) { const r = rnd(seed); q.save(); q.strokeStyle = col; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  for (let i = 0; i < 7; i++) { let x = cx + (r() - 0.5) * rx * 1.6, y = cy + (r() - 0.5) * ry * 1.4, a = r() * 6; q.beginPath(); q.moveTo(x, y);
    for (let k = 0; k < 5; k++) { a += (r() - 0.5) * 2.4; x += Math.cos(a) * rx * 0.16; y += Math.sin(a) * ry * 0.16; q.lineTo(x, y); } q.stroke(); }
  q.restore(); }

// ---------- frames -----------------------------------------------------------------------------------------------------------------
const FR = {
  story_A() {
    NOTE_NEW.visible = true; NOTE_OLD.visible = false;
    drawFace({ open: 1, worry: 0.15, lift: 0.75, look: [16, 14], mouth: 'o' });
    RIG.curl.quaternion.setFromAxisAngle(faceN, 0.18);
    K.glow.k.value = 0.6;
    setCam(v3(0.42, 1.72, 1.62), v3(0.18, 1.21, -0.4), 40);
    render3D(K, { d: camera.position.distanceTo(HEAD.c), range: 2.2, maxR: 2.5, haze: 0.10 });
    const q = blit(); const ph = toScreen(PHONE), head = toScreen(HEAD.c);
    halo(q, ph[0], ph[1], 190, '255,120,50', 0.75);
    buzzArcs(q, ph[0], ph[1] - 6, 1.0);
    surveyCard(q, 1130, 60, [ph[0] + 6, ph[1] - 70]);
    // a little "!" of surprise beside the head
    const hr = Math.hypot(...[0, 1].map(i => toScreen(HEAD.c.clone().addScaledVector(faceRight, HEAD.r))[i] - head[i]));
    q.save(); q.font = `700 120px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineWidth = 12; q.strokeStyle = PAL.ink; q.fillStyle = PAL.tee; q.translate(head[0] + hr * 1.3, head[1] - hr * 0.55); q.rotate(0.15);
    q.strokeText('!', 0, 0); q.fillText('!', 0, 0); q.restore();
    finish(q);
  },
  dive_1() {
    NOTE_NEW.visible = false; NOTE_OLD.visible = true;
    drawFace({ open: 1, worry: 0.3, lift: 0.75, look: [4, -30], mouth: 'o' });
    openHead(true);
    OPEN.curl.quaternion.copy(OPEN.Q.clone().invert().multiply(new THREE.Quaternion().setFromAxisAngle(faceN, -0.35)));   // the curl springs out from the open lid
    K.glow.k.value = 0.2;
    const U = faceUp, gap = OPEN.cut;
    setCam(HEAD.c.clone().add(v3(0.42, 0.60, 0.95)), HEAD.c.clone().addScaledVector(U, HEAD.r * 0.75).addScaledVector(faceRight, HEAD.r * 0.45), 46, -0.06);
    render3D(K, { d: camera.position.distanceTo(HEAD.c), range: 2.2, maxR: 3.5, haze: 0.35, keep: 6, dbl: true });
    openHead(false);
    const q = blit(), g = toScreen(gap), head = toScreen(HEAD.c);
    const hr = Math.hypot(...[0, 1].map(i => toScreen(HEAD.c.clone().addScaledVector(faceRight, HEAD.r))[i] - head[i]));
    // the lid's outline on screen (sampled points of the turned cap), so the zoom lines and light keep off it
    const lidPts = [], TC = Math.acos(OPEN.h); for (let t = 0; t < 36; t++) for (const ph of [0, 0.35, 0.7, 1]) { const a = t / 36 * Math.PI * 2, th = TC * ph;
      const p = HEAD.c.clone().addScaledVector(U, Math.cos(th) * HEAD.r).addScaledVector(faceRight, Math.sin(th) * Math.cos(a) * HEAD.r).addScaledVector(faceN, Math.sin(th) * Math.sin(a) * HEAD.r);
      lidPts.push(toScreen(p.sub(OPEN.pivot).applyQuaternion(OPEN.Q).add(OPEN.pivot))); }
    const hull = (P => { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = [];
      for (const p of P) { while (lo.length > 1 && cr(lo.at(-2), lo.at(-1), p) <= 0) lo.pop(); lo.push(p); } for (const p of P.reverse()) { while (up.length > 1 && cr(up.at(-2), up.at(-1), p) <= 0) up.pop(); up.push(p); }
      return lo.slice(0, -1).concat(up.slice(0, -1)); })(lidPts);
    const cutLid = (z, pad) => { z.save(); z.globalCompositeOperation = 'destination-out'; z.fillStyle = z.strokeStyle = '#000'; z.globalAlpha = 1; z.beginPath(); hull.forEach((p, i) => i ? z.lineTo(...p) : z.moveTo(...p)); z.closePath(); z.fill(); z.lineWidth = pad; z.lineJoin = 'round'; z.stroke(); z.restore(); };
    // mustard light spilling up out of the gap (soft shafts, screen blend)
    const gw = hr * 0.62;
    const rl = canvas(W, H), rq = rl.getContext('2d'); rq.fillStyle = 'rgba(255,214,120,0.34)';
    for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * 0.2 + 0.05, L1 = hr * 2.4, x0 = g[0] + i * gw * 0.2; rq.beginPath(); rq.moveTo(x0 - gw * 0.07, g[1]);
      rq.lineTo(x0 + Math.cos(a - 0.045) * L1, g[1] + Math.sin(a - 0.045) * L1); rq.lineTo(x0 + Math.cos(a + 0.045) * L1, g[1] + Math.sin(a + 0.045) * L1); rq.lineTo(x0 + gw * 0.07, g[1]); rq.fill(); }
    OPEN.G.updateMatrixWorld(true); const ct = toScreen(v3(0.09, 0.15, 0).applyMatrix4(OPEN.curl.matrixWorld)), cb = toScreen(v3(0.0, 0.02, 0).applyMatrix4(OPEN.curl.matrixWorld)), bt = toScreen(HEAD.c.clone().addScaledVector(U, 0.92 * HEAD.r));
    cutLid(rq, 34); rq.save(); rq.globalCompositeOperation = 'destination-out'; rq.fillStyle = '#000';
    rq.beginPath(); rq.ellipse((ct[0] + cb[0]) / 2, (ct[1] + cb[1]) / 2, Math.hypot(ct[0] - cb[0], ct[1] - cb[1]) * 0.75 + 40, Math.hypot(ct[0] - cb[0], ct[1] - cb[1]) * 0.75 + 40, 0, 0, 7); rq.fill();   // off the curl
    rq.beginPath(); rq.ellipse(g[0], (g[1] + bt[1]) / 2, gw * 1.05, (g[1] - bt[1]) / 2 + gw * 0.25, 0, 0, 7); rq.fill(); rq.restore();   // off the brain: the light comes up round it
    q.save(); q.globalCompositeOperation = 'screen'; q.drawImage(rl, 0, 0); q.restore();
    // zoom lines converging on the gap (the camera heading in), kept off the head and the lid
    const zl = canvas(W, H), z = zl.getContext('2d'); speedLines(z, g[0], g[1], hr * 1.2, 1700, 36, 12, 10, PAL.ink, 0.85);
    z.globalCompositeOperation = 'destination-out'; z.beginPath(); z.ellipse(head[0], head[1] + hr * 0.05, hr * 1.25, hr * 1.25, 0, 0, 7); z.fill();
    cutLid(z, 90);
    z.beginPath(); z.ellipse(g[0], g[1] - hr * 0.6, hr * 0.8, hr * 0.9, 0, 0, 7); z.fill();
    q.drawImage(zl, 0, 0);
    // the curl springing: 'boing' marks round its tip
    const sz = hr * 0.30;
    q.save(); q.strokeStyle = PAL.ink; q.lineCap = 'round'; for (let k = 0; k < 3; k++) { q.lineWidth = 8 - k * 1.5; q.beginPath(); q.arc(ct[0], ct[1], sz + k * 28, -0.6 - 0.32, -0.6 + 0.32); q.stroke(); q.beginPath(); q.arc(ct[0], ct[1], sz + k * 28, Math.PI + 0.6 - 0.32, Math.PI + 0.6 + 0.32); q.stroke(); } q.restore();
    finish(q);
  },
  dive_2() {
    D.glow.k.value = 1.0;
    setCam(v3(0.18, -0.12, 1.4), v3(-0.05, 0.03, TUN.end), 62, 0.12);
    render3D(D, { d: 5, range: 6, maxR: 0, haze: 0 });
    const q = blit(); const o = toScreen(v3(0, 0, TUN.end - 0.3));
    halo(q, o[0], o[1], 300, '255,214,130', 0.45, 1.1);   // the light round the opening (under the glimpse, so HQ keeps its colours)
    // Brain HQ glimpsed through the opening (as hq_wide has it): pink-plum fold walls, a mustard tiled floor, the BRAIN HQ card hanging
    q.save(); q.translate(o[0], o[1]); q.lineCap = 'round'; q.lineJoin = 'round';
    const RO = 170, rim = () => { q.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, am = (i - 0.5) / 14 * Math.PI * 2; const x = Math.cos(a) * RO, y = Math.sin(a) * RO * 0.92;
      if (!i) q.moveTo(x, y); else q.quadraticCurveTo(Math.cos(am) * RO * 1.12, Math.sin(am) * RO * 1.03, x, y); } q.closePath(); };
    rim(); q.fillStyle = '#5A2440'; q.fill(); q.save(); q.clip();
    const FY = 48;                                                                                           // the floor line
    { let sd = 7; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;   // the fold walls (gyri): round pink tubes meandering over the dark plum ground, one ink outline each (as hq.js)
      const tubes = []; for (let i = 0; i < 9; i++) { let x = -RO * 1.15 + rn() * RO * 0.5, y = FY - 8 - i * 27 + (rn() - 0.5) * 8, a = (rn() - 0.5) * 0.6; const pts = [[x, y]];
        for (let k = 0; k < 9; k++) { a += (rn() - 0.5) * 3.4; a *= 0.85; x += Math.cos(a) * 28 + 8; y += Math.sin(a) * 30; y = Math.min(FY - 6, Math.max(-RO * 1.1, y)); pts.push([x, y]); if (x > RO * 1.2) break; } tubes.push([i, pts]); }
      const path = pts => { q.beginPath(); pts.forEach((p, k) => { if (!k) q.moveTo(...p); else { const m = pts[k - 1]; q.quadraticCurveTo(m[0], m[1], (m[0] + p[0]) / 2, (m[1] + p[1]) / 2); } }); const l = pts[pts.length - 1]; q.lineTo(l[0], l[1]); };
      for (const [i, pts] of tubes) { path(pts); q.strokeStyle = PAL.ink; q.lineWidth = 23; q.stroke(); }
      for (const [i, pts] of tubes) { path(pts); q.strokeStyle = i % 3 === 1 ? '#E68C9E' : PAL.pink; q.lineWidth = 16; q.stroke(); } }
    q.fillStyle = '#E9A83A'; q.fillRect(-RO * 1.2, FY, RO * 2.4, RO);                                       // the mustard floor
    const VX = 0, VY = FY - 90; q.fillStyle = '#DD9B35';
    for (let k = -6; k <= 6; k++) { if (k % 2) continue; const x0 = k * 60, x1 = (k + 1) * 60; q.beginPath();
      q.moveTo(VX + (x0 - VX) * 0.3, FY); q.lineTo(VX + (x1 - VX) * 0.3, FY); q.lineTo(x1 * 1.6, FY + 140); q.lineTo(x0 * 1.6, FY + 140); q.closePath(); q.fill(); }   // two-tone tiles running away
    q.strokeStyle = '#A86B2C'; q.lineWidth = 4; for (let k = -7; k <= 7; k++) { q.beginPath(); q.moveTo(k * 18, FY); q.lineTo(k * 96, FY + 140); q.stroke(); }
    for (const y of [FY + 26, FY + 66]) { q.beginPath(); q.moveTo(-RO * 1.2, y); q.lineTo(RO * 1.2, y); q.stroke(); }
    inkLine(q, [[-RO * 1.2, FY], [RO * 1.2, FY]], 6, '#7A3456', 2, 0);
    q.save(); q.globalCompositeOperation = 'screen'; const lg = q.createRadialGradient(0, FY + 30, 10, 0, FY + 30, 160); lg.addColorStop(0, 'rgba(255,226,150,0.55)'); lg.addColorStop(1, 'rgba(255,226,150,0)');
    q.fillStyle = lg; q.fillRect(-RO * 1.2, FY, RO * 2.4, RO * 2.2); q.restore();                         // the lamp pool on the floor
    // the BRAIN HQ card, hanging on two strings
    const cw = 250, ch = 76, cy0 = -RO * 0.66; q.strokeStyle = PAL.ink; q.lineWidth = 3; for (const sx of [-cw * 0.3, cw * 0.3]) { q.beginPath(); q.moveTo(sx, -RO); q.lineTo(sx, cy0); q.stroke(); }
    q.fillStyle = PAL.cream; rrect(q, -cw / 2, cy0, cw, ch, 5); q.fill(); q.lineWidth = 5; q.stroke();
    q.save(); q.translate(-cw / 2 + 32, cy0 + ch / 2); q.fillStyle = PAL.pink; q.beginPath(); q.ellipse(0, 0, 17, 14, 0, 0, 7); q.fill(); q.lineWidth = 3; q.stroke(); q.restore();
    q.fillStyle = PAL.ink; q.font = `700 36px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('BRAIN HQ', 22, cy0 + ch / 2 + 1);
    q.restore();
    rim(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.stroke(); q.restore();
    // passing through: speed lines streaming out along the walls, pink streaks
    speedLines(q, o[0], o[1], 600, 1300, 28, 21, 9, PAL.ink, 0.75);
    speedLines(q, o[0], o[1], 600, 1250, 22, 22, 9, '#FFD6DD', 0.7);
    finish(q);
  },
};
function blit() { const c = document.getElementById('c'), q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H); q.drawImage(glc, 0, 0, W, H); return q; }
function finish(q) { q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.12; q.drawImage(grain(), 0, 0); q.restore(); }

window.FRAMES = ['story_A', 'dive_1', 'dive_2'];
let ready = (async () => { await document.fonts.load('700 60px InkHand'); await document.fonts.ready; TEXT_TEX.forEach(([t, fn]) => { t.image = fn(); t.needsUpdate = true; }); })();
window.renderFrame = async name => { await ready; FR[name](); };
