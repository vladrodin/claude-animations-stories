// Ink Stick v2: Risograph Print (style lab round 2, psychology channel, 7 Dec 2026)
// Built from stick/stick.js. The whole picture is made as a 3-ink riso print:
//   every surface, texture and overlay is drawn in INK DENSITIES (r = fluoro pink, g = teal, b = federal blue; 0 = bare paper),
//   then printPass() screens each ink (halftone dots at its own angle), shifts each drum a few px (misregistration),
//   adds ink speckle + uneven coverage, and multiplies the inks onto warm riso paper (overprint where they cross).
// 3D room: three.js, one scene, two camera keys; marker outlines from the id/normal/depth edge pass print in the blue drum.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;          // densities pass through untouched

const W = 1920, H = 1080, SS = 2, RW = W * SS, RH = H * SS;
const INK = { pink: [255, 72, 176], teal: [0, 131, 138], blue: [61, 85, 136] };   // riso Fluorescent Pink, Teal, Federal Blue
const PAPER = [246, 241, 228];
const dc = (p, t, b, a = 1) => `rgba(${Math.round(p * 255)},${Math.round(t * 255)},${Math.round(b * 255)},${a})`;   // density colour
const D = { paper: dc(0, 0, 0), pink: dc(1, 0, 0), teal: dc(0, 1, 0), blue: dc(0, 0, 1), purple: dc(1, 0, 1), navy: dc(0, 1, 1) };
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- scene -------------------------------------------------------------------------------------------------
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 60);
const GLOW = v3(0.96, 0.74, -2.12);               // the clock face: centre of the light pool
const WIN = { x0: -2.35, x1: -1.35, y0: 1.05, y1: 2.15, z: -2.5 };
const LDIR = v3(0.22, -0.62, 1).normalize();      // window light direction (into the room, down)
const HEAD = { c: v3(-0.25, 0.875, -1.99), rx: 0.172, ry: 0.25, rz: 0.165 };   // the bean: taller than wide
const faceN = v3(0, 1, 0.55).normalize();          // the face looks at the ceiling, tipped a little down the bed
const faceUp = v3(0, 0, -1).addScaledVector(faceN, faceN.z).normalize();   // top of head toward the wall
const faceRight = new THREE.Vector3().crossVectors(faceUp, faceN).normalize();

const noiseGLSL = `
float hsh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;

const washVS = `varying vec3 vW; varying vec3 vN; varying vec2 vUv;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * w; }`;
// output = ink densities (pink, teal, blue)
const washFS = `
uniform vec3 uBase; uniform sampler2D uMap; uniform float uHasMap; uniform float uEmit; uniform float uFlat;
uniform vec3 uGlow; uniform float uGlowR; uniform vec3 uNight; uniform float uNightK; uniform vec3 uLdir;
uniform vec4 uWin; uniform float uWinZ; uniform float uShaft;
uniform sampler2D uFace; uniform float uHasFace; uniform vec3 uHeadC; uniform vec3 uHeadR; uniform vec3 uFN; uniform vec3 uFU; uniform vec3 uFR;
uniform float uHatch; uniform float uTones; uniform float uGlowP;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
${noiseGLSL}
void main(){
  vec3 d = uHasMap > 0.5 ? texture2D(uMap, vUv).rgb : uBase;
  if (uEmit > 0.5) { gl_FragColor = vec4(d, 1.0); return; }
  vec3 n = uFlat > 0.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN);
  if (dot(n, cameraPosition - vW) < 0.0 && uFlat < 0.5) n = -n;
  // three flat tones by facing (key from the window side): shade prints in the blue drum
  float k = dot(n, normalize(vec3(-0.45, 0.85, 0.35)));
  float shade = uTones > 1.5 ? 0.22 * (1.0 - smoothstep(0.1, 0.95, k)) : uTones < 0.5 ? 0.04 : (k > 0.62 ? 0.0 : (k > 0.18 ? 0.13 : 0.26));
  // the alarm's light: one soft pool, brush-wobbled edge
  float dist = distance(vW, uGlow) + (vnoise(vW * 5.0) - 0.5) * 0.04;
  float g = pow(1.0 - smoothstep(0.0, uGlowR, dist), 1.6);
  // the window shaft (placed where nothing stands between)
  float win = 0.0;
  if (uShaft > 0.5) { float s = (vW.z - uWinZ) / uLdir.z; vec3 q = vW - s * uLdir;
    win = step(uWin.x, q.x) * step(q.x, uWin.y) * step(uWin.z, q.y) * step(q.y, uWin.w) * step(0.0, s); }
  float dark = 1.0 - max(g * 0.92, win * 0.45);
  d += uNight * uNightK * dark;
  d.b += shade * (0.55 + 0.45 * dark);
  d.r += g * uGlowP;
  d.g += win * 0.06;
  // print hatching in the darkest faces (out of every light): diagonal blue rules
  if (uHatch > 0.5 && g < 0.02 && win < 0.5 && shade > 0.2) { float h = fract((gl_FragCoord.x + gl_FragCoord.y) / 20.0); d.b = max(d.b, step(0.80, h) * 0.95); }
  if (uHasFace > 0.5) { vec3 r = vW - uHeadC; float f = dot(r, uFN);
    if (f > 0.0) { vec2 fuv = vec2(dot(r, uFR) / uHeadR.x, dot(r, uFU) / uHeadR.y) * 0.5 + 0.5; vec4 fc = texture2D(uFace, fuv);
      d = mix(d, fc.rgb, fc.a); } }
  gl_FragColor = vec4(clamp(d, 0.0, 1.0), 1.0);
}`;

const NIGHT = new THREE.Vector3(0.0, 0.47, 0.60);
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const meshes = [];
function wash(d, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: new THREE.Vector3(...d) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uGlow: { value: GLOW }, uGlowR: { value: o.glowR ?? 1.05 }, uNight: { value: NIGHT }, uNightK: { value: o.nk ?? 1 },
    uLdir: { value: LDIR }, uWin: { value: new THREE.Vector4(WIN.x0, WIN.x1, WIN.y0, WIN.y1) }, uGlowP: { value: o.glowP ?? 0.62 },
    uWinZ: { value: WIN.z }, uShaft: { value: o.shaft === false ? 0 : 1 }, uFace: { value: o.face || blank }, uHasFace: { value: o.face ? 1 : 0 },
    uHeadC: { value: o.dc ?? HEAD.c }, uHeadR: { value: o.dr ? v3(o.dr, o.dr, o.dr) : v3(HEAD.rx, HEAD.ry, HEAD.rz) }, uFN: { value: o.dn ?? faceN }, uFU: { value: o.du ?? faceUp },
    uFR: { value: o.du ? new THREE.Vector3().crossVectors(o.du, o.dn).normalize() : faceRight },
    uHatch: { value: o.hatch === false ? 0 : 1 }, uTones: { value: o.tones === false ? 0 : o.tones === 'soft' ? 2 : 1 } } });
}
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.ink = o.ink ?? true; (o.parent || scene).add(m); meshes.push(m); return m; }
function box(w, h, d, dens, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(dens, o), pos, o); }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// hand-inked line on a 2D context: slight wobble, round ends
function inkLine(q, pts, lw, color = D.blue, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }

// ---------- textures (all in ink densities) ---------------------------------------------------------------------
function floorTex() { const c = canvas(1024, 1024), q = c.getContext('2d'); q.fillStyle = dc(0, 0.16, 0.04); q.fillRect(0, 0, 1024, 1024); const r = rnd(7);
  for (let i = 0; i <= 8; i++) { const x = i * 128; inkLine(q, [[x, 0], [x, 1024]], 6, D.blue, 10 + i, 0); }
  for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) { const y = r() * 1024, x = i * 128; inkLine(q, [[x, y], [x + 128, y]], 5, D.blue, 50 + i * 3 + k, 0);
    for (let g = 0; g < 2; g++) { const gy = r() * 1024, gx = x + 20 + r() * 80; inkLine(q, [[gx, gy], [gx + 26 + r() * 20, gy + (r() - 0.5) * 4]], 3, dc(0, 0.2, 0.75), 90 + i * 7 + g + k * 3, 0.6); } }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3.2, 3.2); return t; }
function wallTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = dc(0, 0.04, 0); q.fillRect(0, 0, 512, 512);
  // printed wallpaper: little teal crosses in a half-drop grid
  q.strokeStyle = dc(0, 0.55, 0.1); q.lineWidth = 5; q.lineCap = 'round';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = i * 128 + (j % 2) * 64 + 32, y = j * 128 + 64; q.beginPath(); q.moveTo(x - 11, y); q.lineTo(x + 11, y); q.moveTo(x, y - 11); q.lineTo(x, y + 11); q.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2.2); return t; }
function skyTex() { const c = canvas(512, 512), q = c.getContext('2d');
  const g = q.createLinearGradient(0, 0, 0, 512);           // deep navy overprint at the top, a pink pre-dawn band low down
  g.addColorStop(0, dc(0.05, 0.85, 1)); g.addColorStop(0.45, dc(0.18, 0.55, 0.95)); g.addColorStop(0.75, dc(0.55, 0.25, 0.7)); g.addColorStop(1, dc(0.8, 0.1, 0.45));
  q.fillStyle = g; q.fillRect(0, 0, 512, 512);
  q.fillStyle = D.paper; const r = rnd(11); for (let i = 0; i < 10; i++) { q.beginPath(); q.arc(r() * 512, r() * 220 + 20, 3 + r() * 3, 0, 7); q.fill(); }
  q.fillStyle = dc(0, 0.1, 0.25); q.beginPath(); q.arc(400, 110, 34, 0, 7); q.fill(); q.fillStyle = dc(0.05, 0.85, 1); q.beginPath(); q.arc(386, 100, 30, 0, 7); q.fill();   // a thin moon
  q.fillStyle = D.navy; q.beginPath(); q.moveTo(0, 512);    // rooftops: solid teal + blue overprint
  const roofs = [[0, 400], [70, 400], [70, 360], [150, 360], [150, 330], [190, 300], [230, 330], [230, 385], [300, 385], [300, 420], [360, 420], [360, 350], [420, 350], [420, 395], [512, 395], [512, 512]];
  roofs.forEach(([x, y]) => q.lineTo(x, Math.min(512, y + 55))); q.fill();
  q.fillStyle = D.pink; [[90, 427], [112, 427], [380, 423], [262, 453]].forEach(([x, y]) => q.fillRect(x, y, 12, 14));
  return tex(c); }
function blanketTex() { const c = canvas(1024, 1024), q = c.getContext('2d');
  q.fillStyle = D.paper; q.fillRect(0, 0, 1024, 170);           // folded-over sheet band at the chest (v near 0 = head end)
  q.fillStyle = dc(0, 0.62, 0.05); q.fillRect(0, 170, 1024, 854);   // teal duvet
  for (let i = 0; i < 6; i++) { const y = 260 + i * 130; q.fillStyle = dc(0, 0.62, 0.55); q.fillRect(0, y, 1024, 44); }   // wide overprint stripes
  for (let i = 0; i < 6; i++) { const y = 316 + i * 130; q.fillStyle = dc(0.75, 0.62, 0.05); q.fillRect(0, y, 1024, 10); }  // thin pink pinstripe
  q.fillStyle = D.pink; q.fillRect(0, 120, 1024, 16);           // a pink piping on the sheet fold
  inkLine(q, [[0, 170], [1024, 170]], 10, D.blue, 5, 2);
  const t = tex(c); t.flipY = false; return t; }
function faceTex() { const S = 512, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  // canvas top = top of the bean (under the beanie): the face sits in the lower two thirds
  const eye = (cx, cy) => { q.fillStyle = D.paper; q.strokeStyle = D.blue; q.lineWidth = 14; q.beginPath(); q.ellipse(cx, cy, 60, 72, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = D.blue; q.beginPath(); q.arc(cx + 2, cy - 14, 19, 0, 7); q.fill(); q.fillStyle = D.paper; q.beginPath(); q.arc(cx + 8, cy - 20, 6, 0, 7); q.fill(); };
  eye(182, 322); eye(330, 322);
  // pink blush, printed as a pink tint (screened by the print pass)
  q.fillStyle = dc(0.45, 0, 0); for (const x of [120, 392]) { q.beginPath(); q.ellipse(x, 414, 42, 26, 0, 0, 7); q.fill(); }
  // worried brows: inner ends up
  inkLine(q, [[116, 236], [162, 226], [214, 204]], 16, D.blue, 3, 0); inkLine(q, [[396, 236], [350, 226], [298, 204]], 16, D.blue, 4, 0);
  // small tight wavy mouth
  inkLine(q, [[212, 458], [234, 448], [256, 460], [278, 448], [300, 458]], 13, D.blue, 6, 0);
  return tex(c); }
function knuckleTex() { const S = 256, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  for (const x of [78, 128, 178]) { q.strokeStyle = D.blue; q.lineWidth = 16; q.lineCap = 'round'; q.beginPath(); q.moveTo(x, 150); q.quadraticCurveTo(x + 4, 205, x, 232); q.stroke(); }
  return tex(c); }
function ribTex(base, rib) { const c = canvas(256, 256), q = c.getContext('2d'); q.fillStyle = base; q.fillRect(0, 0, 256, 256);   // knit ribs (vertical rules)
  q.fillStyle = rib; for (let i = 0; i < 16; i++) q.fillRect(i * 16 + 5, 0, 5, 256); const t = tex(c); return t; }
function clockTex() { const c = canvas(512, 256), q = c.getContext('2d'); q.fillStyle = D.pink; q.fillRect(0, 0, 512, 256);
  q.font = '700 196px InkHand'; q.textAlign = 'center'; q.textBaseline = 'middle';
  q.fillStyle = D.paper; q.fillText('6:00', 256, 140);            // paper-white digits knocked out of solid fluoro pink
  return tex(c); }
function posterTex() { const c = canvas(320, 420), q = c.getContext('2d'); q.fillStyle = D.paper; q.fillRect(0, 0, 320, 420);
  q.fillStyle = dc(0, 0.5, 0); q.fillRect(22, 22, 276, 300);
  q.fillStyle = D.pink; q.beginPath(); q.arc(196, 130, 62, 0, 7); q.fill();                       // the sun
  q.fillStyle = D.blue; q.beginPath(); q.moveTo(22, 322); q.lineTo(120, 150); q.lineTo(190, 250); q.lineTo(236, 190); q.lineTo(298, 322); q.closePath(); q.fill();  // mountains (overprint on the sun)
  q.fillStyle = D.blue; q.font = '700 52px InkHand'; q.textAlign = 'center'; q.fillText('GO!', 160, 384);
  return tex(c); }
function rugTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = D.paper; q.fillRect(0, 0, 512, 512);
  const rings = [[250, dc(0, 0.85, 0.15)], [214, D.paper], [196, dc(0.9, 0, 0)], [178, D.paper], [160, dc(0, 0.55, 0.6)], [110, dc(0, 0.25, 0)], [60, dc(0.9, 0, 0.0)]];
  rings.forEach(([r, col]) => { q.fillStyle = col; q.beginPath(); q.arc(256, 256, r, 0, 7); q.fill(); });
  q.strokeStyle = D.blue; q.lineWidth = 4; for (let a = 0; a < 48; a++) { const t = a / 48 * Math.PI * 2; q.beginPath(); q.moveTo(256 + Math.cos(t) * 222, 256 + Math.sin(t) * 222); q.lineTo(256 + Math.cos(t) * 248, 256 + Math.sin(t) * 248); q.stroke(); }
  return tex(c); }
function hatchTex() { const c = canvas(256, 256), q = c.getContext('2d'); q.clearRect(0, 0, 256, 256);
  const g = q.createRadialGradient(128, 128, 30, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.75, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  const m = canvas(256, 256), mq = m.getContext('2d'); mq.fillStyle = g; mq.fillRect(0, 0, 256, 256);
  q.strokeStyle = dc(0, 0.6, 1); q.lineWidth = 6; q.lineCap = 'round'; for (let i = -256; i < 512; i += 17) { q.beginPath(); q.moveTo(i, 256); q.lineTo(i + 256, 0); q.stroke(); }
  q.globalCompositeOperation = 'destination-in'; q.drawImage(m, 0, 0); return tex(c); }

// ---------- room --------------------------------------------------------------------------------------------------
function buildRoom() {
  const FX0 = -2.7, FX1 = 3.2, FZ0 = -2.5, FZ1 = 3.4, WH = 2.75;
  add(new THREE.PlaneGeometry(FX1 - FX0, FZ1 - FZ0), wash([0, 0, 0], { map: floorTex(), nk: 0.72 }), [(FX0 + FX1) / 2, 0, (FZ0 + FZ1) / 2], { rot: [-Math.PI / 2, 0, 0] });
  const wt = wallTex();
  box(FX1 - FX0 + 0.3, WH, 0.15, 0, [(FX0 + FX1) / 2, WH / 2, FZ0 - 0.075], { mat: wash([0, 0, 0], { map: wt }) });   // back wall
  box(0.15, WH, FZ1 - FZ0, 0, [FX0 - 0.075, WH / 2, (FZ0 + FZ1) / 2], { mat: wash([0, 0, 0], { map: wt }) });        // left wall
  box(FX1 - FX0, 0.1, 0.03, [0.0, 0.0, 0.55], [(FX0 + FX1) / 2, 0.05, FZ0 + 0.015]);                                // skirting (blue)
  box(0.03, 0.1, FZ1 - FZ0, [0.0, 0.0, 0.55], [FX0 + 0.015, 0.05, (FZ0 + FZ1) / 2]);
  // window: sky plane, frame, sill, cross bars
  const wx = (WIN.x0 + WIN.x1) / 2, wy = (WIN.y0 + WIN.y1) / 2, ww = WIN.x1 - WIN.x0, wh = WIN.y1 - WIN.y0;
  add(new THREE.PlaneGeometry(ww, wh), wash([0, 0, 0], { map: skyTex(), emit: true }), [wx, wy, WIN.z + 0.004]);
  const fw = 0.07, fd = 0.06, fz = WIN.z + fd / 2, fr = [0, 0, 0];
  box(ww + 2 * fw, fw, fd, fr, [wx, WIN.y1 + fw / 2, fz]); box(ww + 2 * fw, fw, fd, fr, [wx, WIN.y0 - fw / 2, fz]);
  box(fw, wh, fd, fr, [WIN.x0 - fw / 2, wy, fz]); box(fw, wh, fd, fr, [WIN.x1 + fw / 2, wy, fz]);
  box(0.035, wh, 0.03, fr, [wx, wy, WIN.z + 0.02]); box(ww, 0.035, 0.03, fr, [wx, wy + 0.08, WIN.z + 0.02]);
  box(ww + 0.3, 0.05, 0.16, fr, [wx, WIN.y0 - fw - 0.025, WIN.z + 0.08]);
  // a little plant on the sill: blue pot, teal leaves
  const sy = WIN.y0 - fw;
  add(new THREE.CylinderGeometry(0.075, 0.058, 0.13, 24), wash([0, 0, 0.75], { smooth: true }), [wx + 0.28, sy + 0.065, WIN.z + 0.09]);
  for (const [dx, dy, rz, s] of [[-0.06, 0.2, 0.55, 1], [0.06, 0.21, -0.5, 1], [0, 0.26, 0.05, 1.15], [-0.1, 0.15, 1.0, 0.8], [0.1, 0.16, -1.0, 0.8]])
    add(new THREE.SphereGeometry(1, 20, 12), wash([0, 0.85, 0.05], { smooth: true, nk: 0.5 }), [wx + 0.28 + dx, sy + dy, WIN.z + 0.09], { rot: [0, 0, rz], scale: [0.028 * s, 0.085 * s, 0.022] });
  // a riso poster on the back wall above the nightstand (sun + mountains = the plan)
  box(0.48, 0.60, 0.025, [0, 0, 0.7], [1.55, 1.58, FZ0 + 0.013]);
  add(new THREE.PlaneGeometry(0.42, 0.54), wash([0, 0, 0], { map: posterTex(), nk: 0.55, hatch: false }), [1.55, 1.58, FZ0 + 0.027]);
  // a round rug by the bed
  add(new THREE.CylinderGeometry(1, 1, 0.012, 64), wash([0, 0, 0], { map: rugTex(), nk: 0.8 }), [1.2, 0.006, -1.15], { scale: [0.55, 1, 0.42] });
}

// ---------- bed, nightstand, clock, slippers ------------------------------------------------------------------------
const BED = { cx: -0.25, x0: -1.00, x1: 0.50, z0: -2.42, z1: -0.30, top: 0.56 };
const FRAME = [0, 0.1, 0.62];
function buildBed() {
  const { cx, x0, x1, z0, z1 } = BED, bw = x1 - x0, bl = z1 - z0;
  box(bw + 0.14, 1.12, 0.08, FRAME, [cx, 0.56, -2.45]);                        // headboard
  box(bw + 0.22, 0.06, 0.12, FRAME, [cx, 1.14, -2.45]);                         // headboard cap
  box(bw + 0.10, 0.22, bl + 0.06, FRAME, [cx, 0.25, (z0 + z1) / 2 + 0.03]);    // frame
  for (const [x, z] of [[x0 + 0.03, z1 + 0.02], [x1 - 0.03, z1 + 0.02]]) box(0.08, 0.14, 0.08, FRAME, [x, 0.07, z]);  // legs
  box(bw, 0.20, bl, [0, 0, 0], [cx, 0.46, (z0 + z1) / 2]);                          // mattress
  const pg = new THREE.SphereGeometry(1, 64, 32), pp = pg.attributes.position;      // pillow: a squircle in plan, soft in section
  for (let i = 0; i < pp.count; i++) { const sq = v => Math.sign(v) * Math.abs(v) ** 0.38; pp.setX(i, sq(pp.getX(i))); pp.setZ(i, sq(pp.getZ(i))); pp.setY(i, pp.getY(i) * (0.55 + 0.45 * (1 - Math.max(Math.abs(pp.getX(i)), Math.abs(pp.getZ(i))) ** 6))); }
  pg.computeVertexNormals();
  add(pg, wash([0, 0.05, 0], { smooth: true, nk: 0.45, tones: false, hatch: false }), [cx, 0.615, -2.17], { scale: [0.46, 0.13, 0.22] });   // pillow
  buildBlanket();
}
const ZH = -1.56;   // blanket's head edge (the torso shows above it)
function buildBlanket() {
  const { cx, x0, x1 } = BED, top = 0.585, half = (x1 - x0) / 2 + 0.05, drop = 0.30, zH = ZH, zF = BED.z1 + 0.04;
  const L = zF - zH, NU = 120, NV = 120, Su = half + drop, Sv = L + drop;
  const G = (v, w) => Math.exp(-(v * v) / (2 * w * w));
  const bump = (x, z) => { const lx = x - cx;
    const torso = 0.085 * G(lx, 0.18) * G(z + 1.45, 0.24);
    const legs = 0.040 * (G(lx - 0.09, 0.07) + G(lx + 0.09, 0.07)) * G(z + 0.95, 0.30);
    const feet = 0.050 * (G(lx - 0.11, 0.06) + G(lx + 0.11, 0.06)) * G(z + 0.56, 0.06);
    return torso + legs + feet; };
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
    const s = -Su + 2 * Su * i / NU, t = Sv * j / NV;
    const ex = Math.max(0, Math.abs(s) - half), ez = Math.max(0, t - L);
    const xs = cx + Math.sign(s) * Math.min(Math.abs(s), half), zs = zH + Math.min(t, L);
    const r = 0.06, e = Math.hypot(ex, ez);
    let x = xs, z = zs, y;
    if (e === 0) { y = top + bump(xs, zs) * Math.min(1, (half - Math.abs(s)) / 0.12) * Math.min(1, (L - t) / 0.1); }
    else { const a = Math.min(e, r * Math.PI / 2) / r, out = e < r * Math.PI / 2 ? r * Math.sin(a) : r + 0.012 * (e - r * Math.PI / 2), down = e < r * Math.PI / 2 ? r * (1 - Math.cos(a)) : r + (e - r * Math.PI / 2);
      const k = out / e; x = xs + Math.sign(s) * ex * k; z = zs + ez * k; y = top - down; }
    pos.push(x, y, z); uv.push(i / NU, j / NV); }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c2 = a + NU + 1, d = c2 + 1; idx.push(a, c2, b, b, c2, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  add(g, wash([0, 0, 0], { map: blanketTex(), smooth: true, tones: 'soft', side: THREE.DoubleSide, nk: 0.45 }), [0, 0, 0]);
}
function buildNightstand() {
  const x = 0.98, z = -2.22, w = 0.56, d = 0.46, h = 0.58, col = [0, 0.0, 0.0];
  box(w, h, d, col, [x, h / 2, z]);
  box(w + 0.05, 0.04, d + 0.04, [0, 0, 0.45], [x, h + 0.02, z]);
  box(w - 0.08, 0.20, 0.02, [0, 0.35, 0], [x, h - 0.17, z + d / 2 + 0.01]);           // drawer front (teal)
  add(new THREE.SphereGeometry(0.022, 16, 10), wash([0.9, 0, 0], { smooth: true }), [x, h - 0.17, z + d / 2 + 0.03]);
  // the alarm clock: body + glowing face, turned toward the bed and the room
  const g = new THREE.Group(); g.position.set(x - 0.04, h + 0.052, z + 0.05); g.rotation.y = 0.32; g.scale.setScalar(1.15); scene.add(g); CLOCKG = g;
  box(0.38, 0.18, 0.13, [0, 0, 0.2], [0, 0.09, 0], { parent: g });
  box(0.05, 0.012, 0.09, [0, 0, 1], [-0.13, -0.006, 0], { parent: g }); box(0.05, 0.012, 0.09, [0, 0, 1], [0.13, -0.006, 0], { parent: g });
  for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.04, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), wash([0.9, 0, 0.2], { smooth: true }), [s * 0.12, 0.18, -0.01], { parent: g });   // twin bells
  add(new THREE.PlaneGeometry(0.33, 0.145), wash([0, 0, 0], { map: clockTex(), emit: true }), [0, 0.09, 0.0655], { parent: g, ink: true });
  g.updateMatrixWorld(true); CLOCK.copy(new THREE.Vector3(0, 0.09, 0.07).applyMatrix4(g.matrixWorld));
  add(new THREE.CylinderGeometry(0.035, 0.03, 0.12, 24), wash([0, 0.12, 0], { smooth: true }), [x + 0.19, h + 0.10, z - 0.09]);   // a glass of water
}
const CLOCK = new THREE.Vector3(); let CLOCKG = null;
function buildSlippers() {
  for (const [x, z, ry] of [[0.98, -1.22, 0.25], [1.18, -1.10, 0.05]]) {   // blue slippers with a paper opening at the heel
    add(new THREE.SphereGeometry(1, 32, 16), wash([0, 0.25, 0.8], { smooth: true, nk: 0.3, glowP: 0 }), [x, 0.045, z], { scale: [0.075, 0.045, 0.15], rot: [0, ry, 0] });
    add(new THREE.SphereGeometry(1, 24, 12), wash([0, 0.05, 0], { smooth: true, nk: 0.3, glowP: 0, tones: false, hatch: false }), [x + Math.sin(ry) * 0.05, 0.074, z + Math.cos(ry) * 0.05], { scale: [0.048, 0.02, 0.07], rot: [0, ry, 0] }); }
}
// the lead: bean head + fluoro-pink beanie with a pom-pom, teal torso, blue noodle arms, paper mitts
const PINK = [1, 0, 0];
function buildSleeper() {
  const cx = HEAD.c.x;
  const head = new THREE.Group(); head.position.copy(HEAD.c); head.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(faceRight, faceUp, faceN)); scene.add(head);
  add(new THREE.SphereGeometry(1, 64, 40), wash([0, 0, 0], { smooth: true, face: faceTex(), nk: 0.22, hatch: false, glowP: 0.2 }), [0, 0, 0], { parent: head, scale: [HEAD.rx, HEAD.ry, HEAD.rz] });
  // beanie: a slouchy cap over the top of the bean, a ribbed cuff, a pom-pom resting on the pillow
  const cap = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, 1.22), cp = cap.attributes.position;
  for (let i = 0; i < cp.count; i++) { const y = cp.getY(i); cp.setY(i, y * (1 + 0.32 * Math.max(0, y) ** 4)); }
  cap.computeVertexNormals();
  add(cap, wash(PINK, { smooth: true, nk: 0.1, hatch: false, glowP: 0 }), [0, 0, 0], { parent: head, scale: [HEAD.rx * 1.1, HEAD.ry * 1.06, HEAD.rz * 1.12] });
  const yc = HEAD.ry * 1.06 * Math.cos(1.22), cuff = new THREE.TorusGeometry(1, 0.16, 16, 64); cuff.rotateX(Math.PI / 2);
  const kc = Math.sqrt(1 - (yc / HEAD.ry) ** 2);
  add(cuff, wash([0, 0, 0], { map: ribTex(dc(1, 0, 0), dc(1, 0, 0.55)), smooth: true, nk: 0.25, hatch: false, glowP: 0 }), [0, yc - 0.004, 0], { parent: head, scale: [HEAD.rx * kc * 1.13, 0.17, HEAD.rz * kc * 1.13] });
  add(new THREE.IcosahedronGeometry(0.058, 2), wash(PINK, { nk: 0.1, hatch: false, glowP: 0 }), [0, HEAD.ry * 1.06 * 1.32 + 0.035, 0], { parent: head });
  // torso: a filled teal shape, its chest showing above the blanket's fold
  add(new THREE.SphereGeometry(1, 48, 24), wash([0, 1, 0], { smooth: true, nk: 0.2, hatch: false, tones: 'soft' }), [cx, 0.59, -1.70], { scale: [0.20, 0.085, 0.17] });
  const ink = wash([0, 0, 1], { emit: true });
  const seg = (a, b, r) => { const dir = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 12), ink);
    m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), dir.clone().normalize()); m.userData.ink = false; scene.add(m); meshes.push(m); return m; };
  seg(v3(cx, 0.64, -1.76), HEAD.c.clone().addScaledVector(faceUp, -HEAD.ry * 0.8), 0.018);   // stick neck
  // noodle arms: out from the shoulders, elbows resting on the duvet, mitts gripping the fold under the chin
  const kt = knuckleTex();
  for (const s of [-1, 1]) {
    const pts = [v3(cx + s * 0.175, 0.635, -1.75), v3(cx + s * 0.255, 0.645, -1.67), v3(cx + s * 0.265, 0.655, -1.57), v3(cx + s * 0.20, 0.672, -1.525), v3(cx + s * 0.15, 0.68, -1.535)];
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.016, 10), ink); m.userData.ink = false; scene.add(m); meshes.push(m);
    const c = v3(cx + s * 0.12, 0.682, -1.55);
    add(new THREE.SphereGeometry(0.05, 24, 14), wash([0, 0, 0], { smooth: true, nk: 0.22, hatch: false, face: kt, dc: c, dr: 0.05, dn: v3(0, 0.75, 0.66).normalize(), du: v3(0, 0.66, -0.75).normalize() }), c.toArray());
  }
}
const SHADOWS = [];
function contactShadow(x, z, sx, sz, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: hatchTex(), transparent: true, depthWrite: false, opacity: 0.9 }));
  m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, 0.014, z); m.userData.ink = false; scene.add(m); SHADOWS.push(m); }

buildRoom(); buildBed(); buildNightstand(); buildSleeper();   // (slippers left out: on the rug they read as a face)
contactShadow(BED.cx, (BED.z0 + BED.z1) / 2 + 0.08, 1.80, 2.40); contactShadow(0.98, -2.15, 0.85, 0.75);

// ---------- renderer + passes ---------------------------------------------------------------------------------------
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
meshes.forEach((m, i) => { const k = i + 1; m.userData.idMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side: m.material.side }); m.userData.mat = m.material; });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
// edge pass: the key line prints in the blue drum, OVER the other inks (overprint, not knock-out)
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 4.0 * SS }, uNear: { value: 0.1 }, uFar: { value: 60 } },
  fragmentShader: `uniform sampler2D tC, tId, tN, tD; uniform vec2 uRes; uniform float uR, uNear, uFar; varying vec2 vUv;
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
    vec3 c = texture2D(tC, vUv).rgb; c.b = max(c.b, line); gl_FragColor = vec4(c, 1.0); }` });
const dofMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: inkRT.texture }, tD: { value: nrmRT.depthTexture }, uRes: { value: new THREE.Vector2(RW, RH) },
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uHaze: { value: new THREE.Vector3(0.0, 0.32, 0.30) }, uHazeK: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tD; uniform vec2 uRes; uniform float uFocus, uRange, uMaxR, uNear, uFar, uHazeK; uniform vec3 uHaze; varying vec2 vUv;
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  float coc(vec2 uv){ return clamp((abs(lin(uv) - uFocus) - 0.08) / uRange, 0.0, 1.0); }
  void main(){ float c0 = coc(vUv); vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, c0 * uHazeK); gl_FragColor = vec4(col, 1.0); }` });

function render3D(focus) {
  SHADOWS.forEach(s => s.visible = true);
  R.setRenderTarget(colorRT); R.setClearColor(0x000000); R.clear(); R.render(scene, camera);
  SHADOWS.forEach(s => s.visible = false);
  meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(scene, camera);
  meshes.forEach(m => m.material = m.userData.mat);
  scene.overrideMaterial = new THREE.MeshNormalMaterial(); R.setRenderTarget(nrmRT); R.clear(); R.render(scene, camera); scene.overrideMaterial = null;
  SHADOWS.forEach(s => s.visible = true);
  fsQuad.material = inkMat; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = focus?.d ?? 2; u.uRange.value = focus?.range ?? 1; u.uMaxR.value = (focus?.maxR ?? 0) * SS; u.uHazeK.value = focus?.haze ?? 0;
  fsQuad.material = dofMat; R.setRenderTarget(null); R.render(fsScene, fsCam);
}

// ---------- the print: screen, misregister, overprint ---------------------------------------------------------------
// each drum: [offset x, offset y] (misregistration), screen angle, screen period (px)
const DRUMS = [{ ink: INK.pink, off: [4, -3], ang: 75, per: 7.0 }, { ink: INK.teal, off: [-3, 2], ang: 15, per: 7.0 }, { ink: INK.blue, off: [0, 0], ang: 45, per: 6.5 }];
let NOISE = null;
function noiseFields() { if (NOISE) return NOISE; const r = rnd(1234), N = W * H, speck = new Float32Array(N); for (let i = 0; i < N; i++) speck[i] = r();
  // low-frequency ink starvation per drum + paper fibre
  const lf = DRUMS.map((_, k) => { const s = canvas(96, 54), q = s.getContext('2d'), im = q.createImageData(96, 54), rr = rnd(77 + k);
    for (let i = 0; i < 96 * 54; i++) { const v = 200 + rr() * 55; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0);
    const b = canvas(W, H), bq = b.getContext('2d'); bq.imageSmoothingEnabled = true; bq.imageSmoothingQuality = 'high'; bq.drawImage(s, 0, 0, W, H); const d = bq.getImageData(0, 0, W, H).data;
    const f = new Float32Array(N); for (let i = 0; i < N; i++) f[i] = d[i * 4] / 255; return f; });
  return (NOISE = { speck, lf }); }
function printPass(base, over, out) {
  const { speck, lf } = noiseFields(), B = base.data, O = over.data, o = out.data;
  const tr = DRUMS.map(d => { const a = d.ang * Math.PI / 180; return { c: Math.cos(a) * 2 * Math.PI / d.per, s: Math.sin(a) * 2 * Math.PI / d.per }; });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; let r = PAPER[0], g = PAPER[1], b = PAPER[2];
    const fib = 1 - 0.035 * speck[(i * 7) % (W * H)]; r *= fib; g *= fib; b *= fib;
    for (let k = 0; k < 3; k++) { const dr = DRUMS[k], sx = Math.min(W - 1, Math.max(0, x - dr.off[0])), sy = Math.min(H - 1, Math.max(0, y - dr.off[1])), j = (sy * W + sx) * 4;
      const dens = B[j + k] / 255; let cov = 0;
      if (dens > 0.93) cov = 1; else if (dens > 0.015) { const u = x * tr[k].c + y * tr[k].s, v = -x * tr[k].s + y * tr[k].c; const scr = 0.5 + 0.25 * (Math.cos(u) + Math.cos(v));
        cov = Math.min(1, Math.max(0, (dens - scr) / 0.16 + 0.5)); }
      const oa = O[j + 3] / 255; if (oa > 0) cov = cov * (1 - oa) + (O[j + k] / 255) * oa;
      if (cov <= 0) continue;
      cov *= lf[k][i] * (speck[(i + k * 7919) % (W * H)] < 0.03 ? 0.15 : 1);
      const ink = dr.ink; r *= 1 - cov * (1 - ink[0] / 255); g *= 1 - cov * (1 - ink[1] / 255); b *= 1 - cov * (1 - ink[2] / 255); }
    o[i * 4] = r; o[i * 4 + 1] = g; o[i * 4 + 2] = b; o[i * 4 + 3] = 255; }
}

// ---------- 2D overlays (drawn in densities) ----------------------------------------------------------------------
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };

function alarmGlow(qb, qo, [x, y], s = 1) {
  // the glow: pink density added to the base, so the screen turns it into a halftone burst
  qb.save(); qb.globalCompositeOperation = 'lighter'; qb.translate(x, y); qb.scale(1.25, 1);
  { const R = 190 * s, g = qb.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, dc(0.7, 0, 0)); g.addColorStop(0.3, dc(0.42, 0, 0)); g.addColorStop(0.65, dc(0.14, 0, 0)); g.addColorStop(1, dc(0, 0, 0));
    qb.fillStyle = g; qb.beginPath(); qb.arc(0, 0, R, 0, 7); qb.fill(); }
  qb.restore();
  // vibration marks: solid pink rules on the overlay drum
  qo.save(); qo.lineCap = 'round'; qo.strokeStyle = D.pink; qo.lineWidth = 7 * s;
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { const rr = (72 + k * 23) * s; qo.beginPath();
    const a0 = side < 0 ? Math.PI - 0.38 : -0.38, a1 = side < 0 ? Math.PI + 0.38 : 0.38; qo.arc(x, y - 6 * s, rr, a0, a1); qo.stroke(); }
  qo.restore();
}

function clockFace(qo) {   // the clock face printed crisp on the overlay: solid pink, paper digits (projected from 3D)
  const P = (u, v) => toScreen(new THREE.Vector3((u / 512 - 0.5) * 0.33, 0.09 + (0.5 - v / 256) * 0.145, 0.0656).applyMatrix4(CLOCKG.matrixWorld));
  const [x0, y0] = P(0, 0), [x1, y1] = P(512, 0), [x2, y2] = P(0, 256);
  qo.save(); qo.setTransform((x1 - x0) / 512, (y1 - y0) / 512, (x2 - x0) / 256, (y2 - y0) / 256, x0, y0); qo.drawImage(clockTex().image, 0, 0); qo.restore(); }

function brainPath(q, cx, cy, w, h) {   // lumpy brain outline from bumps on an ellipse
  q.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a0 = Math.PI + i / N * Math.PI * 2; const x = cx + Math.cos(a0) * w, y = cy + Math.sin(a0) * h * (Math.sin(a0) > 0 ? 0.82 : 1);
    if (i === 0) q.moveTo(x, y); else { const am = Math.PI + (i - 0.5) / N * Math.PI * 2, bx = cx + Math.cos(am) * w * 1.16, by = cy + Math.sin(am) * h * 1.16 * (Math.sin(am) > 0 ? 0.82 : 1); q.quadraticCurveTo(bx, by, x, y); } }
  q.closePath(); }

function tally(q, head) {
  const F = 'InkHand, "Comic Neue", sans-serif';
  const tx = 250, ty = 250, tw = 560, th = 520, tilt = -0.035;
  const bx = 540, by = 200;
  // thought dots from the head up to the brain
  const to = [bx + 175, by - 20], dl = Math.hypot(to[0] - head[0], to[1] - head[1]), ux = (to[0] - head[0]) / dl, uy = (to[1] - head[1]) / dl;
  const dots = [[250, 12], [330, 17], [420, 23]].map(([t, r]) => [head[0] + ux * t, head[1] + uy * t, r]);
  q.save(); q.fillStyle = D.paper; q.strokeStyle = D.blue; q.lineWidth = 6; dots.forEach(([x, y, r]) => { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.stroke(); }); q.restore();
  // tape (paper knocked out of the print), with a flat teal offset block behind it (print-style shadow)
  q.save(); q.translate(tx + tw / 2, ty); q.rotate(tilt); q.translate(-tw / 2, 0);
  const torn = []; for (let i = 0; i <= 14; i++) torn.push([i / 14 * tw, th + (i % 2 ? 14 : -4)]);
  const tape = () => { q.beginPath(); q.moveTo(0, 0); q.lineTo(tw, 0); torn.slice().reverse().forEach(([x, y]) => q.lineTo(x, y)); q.closePath(); };
  tape(); q.fillStyle = dc(0, 1, 0.35); q.save(); q.translate(18, 18); q.fill(); q.restore();
  q.fillStyle = D.paper; q.fill(); q.lineWidth = 7; q.strokeStyle = D.blue; q.lineJoin = 'round'; q.stroke();
  // rows
  q.fillStyle = D.blue; q.textBaseline = 'alphabetic'; const rows = [['COLD FLOOR', '3'], ['LONG DAY', '5'], ['THAT THING', '8']];
  q.font = `700 64px ${F}`;
  rows.forEach(([a, b], i) => { const y = 118 + i * 92; q.textAlign = 'left'; q.fillText(a, 38, y); q.textAlign = 'right'; q.fillText(b, tw - 40, y);
    const dw = q.measureText(b).width; q.save(); q.lineCap = 'round'; q.strokeStyle = D.blue; q.lineWidth = 9; q.beginPath(); q.moveTo(tw - 40 - dw - 50, y - 22); q.lineTo(tw - 40 - dw - 12, y - 22); q.stroke(); q.restore(); });
  inkLine(q, [[34, 334], [tw - 34, 338]], 8, D.blue, 41, 1.5); inkLine(q, [[34, 350], [tw - 34, 352]], 5, D.blue, 42, 1.5);
  // result: solid fluoro-pink block, blue lettering overprinted on it
  q.save(); q.translate(tw / 2, 432); q.rotate(-0.03); q.font = `700 86px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle';
  const rw = q.measureText('STAY IN BED').width + 56; q.fillStyle = D.pink; q.beginPath(); q.roundRect(-rw / 2, -58, rw, 116, 18); q.fill();
  q.fillStyle = D.purple; q.fillText('STAY IN BED', 0, 6); q.restore();
  q.restore();
  // the brain: a fluoro-pink clerk gripping the top of the tape
  q.save(); brainPath(q, bx, by - 40, 150, 104); q.fillStyle = D.pink; q.fill(); q.lineWidth = 9; q.strokeStyle = D.purple; q.lineJoin = 'round'; q.stroke();
  const curl = (x, y, r, a0, a1, w = 7) => { q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, r, a0, a1); q.stroke(); };
  q.strokeStyle = D.purple; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 48); q.stroke();
  curl(bx - 80, by - 92, 26, 3.6, 5.9); curl(bx - 108, by - 40, 20, 4.3, 6.6); curl(bx - 44, by - 52, 18, 3.3, 5.4);
  curl(bx + 80, by - 92, 26, 3.5, 5.8); curl(bx + 108, by - 40, 20, 2.9, 5.1); curl(bx + 44, by - 52, 18, 4.0, 6.1);
  for (const s of [-1, 1]) { q.fillStyle = D.paper; q.strokeStyle = D.purple; q.lineWidth = 6; q.beginPath(); q.ellipse(bx + s * 36, by + 4, 20, 24, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = D.blue; q.beginPath(); q.arc(bx + s * 36 + 2, by + 14, 9, 0, 7); q.fill();
    inkLine(q, [[bx + s * 60, by - 30], [bx + s * 16, by - 20]], 7, D.purple, 70 + s, 0); }
  const tapeTop = (u) => [tx + tw / 2 + (u - 0.5) * tw * Math.cos(tilt), ty + (u - 0.5) * tw * Math.sin(tilt)];
  for (const [u, s] of [[0.12, -1], [0.88, 1]]) { const [hx, hy] = tapeTop(u); inkLine(q, [[bx + s * 118, by + 30], [bx + s * 170, by + 58], [hx, hy + 18]], 8, D.blue, 80 + s, 0);
    q.fillStyle = D.paper; q.strokeStyle = D.blue; q.lineWidth = 6; q.beginPath(); q.arc(hx, hy + 18, 17, 0, 7); q.fill(); q.stroke(); }
  q.restore();
}

// ---------- frames ------------------------------------------------------------------------------------------------
const KEYS = {
  A: { pos: [2.35, 2.95, 1.75], tg: [-0.45, 0.62, -1.45], fov: 40 },
  B: { pos: [0.15, 2.25, -1.05], tg: [-0.55, 0.85, -2.05], fov: 38, focus: { d: 0, range: 0.9, maxR: 9, haze: 0.30 } },
};
window.FRAMES = ['A', 'B'];
window.renderFrame = async (name) => {
  if (!KEYS[name]) return true;   // shoot.py's wait_for_function calls this with no name: just say ready
  await document.fonts.load('700 60px InkHand'); await document.fonts.ready;
  if (!window.__texFixed) { window.__texFixed = 1; scene.traverse(m => { const u = m.material?.uniforms; if (u?.uMap?.value?.isCanvasTexture) u.uMap.value.needsUpdate = true; }); }
  // texture lettering uses the web font: redraw now that it is loaded
  scene.traverse(m => { const u = m.material?.uniforms; const t = u?.uMap?.value; if (!t?.isCanvasTexture) return;
    if (t.image.width === 512 && t.image.height === 256) { t.image = clockTex().image; t.needsUpdate = true; }
    if (t.image.width === 320 && t.image.height === 420) { t.image = posterTex().image; t.needsUpdate = true; } });
  const K = KEYS[name]; camera.fov = K.fov; camera.position.set(...K.pos); camera.lookAt(...K.tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  const focus = K.focus ? { ...K.focus, d: HEAD.c.distanceTo(camera.position) } : null;
  render3D(focus);
  const base = canvas(W, H), qb = base.getContext('2d'); qb.imageSmoothingEnabled = true; qb.imageSmoothingQuality = 'high'; qb.drawImage(glc, 0, 0, W, H);
  const over = canvas(W, H), qo = over.getContext('2d');
  const clk = toScreen(CLOCK), head = toScreen(HEAD.c);
  alarmGlow(qb, qo, clk, name === 'A' ? 1 : 1.35); clockFace(qo);
  if (name === 'B') tally(qo, head);
  const c = document.getElementById('c'), q = c.getContext('2d'), out = q.createImageData(W, H);
  printPass(qb.getImageData(0, 0, W, H), qo.getImageData(0, 0, W, H), out);
  q.putImageData(out, 0, 0);
  window.__last = { clk, head };
};
