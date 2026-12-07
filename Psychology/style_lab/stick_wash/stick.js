// Ink & Watercolour (style lab round 2, v1 stick_wash, psychology channel, 7 Dec 2026). Built from round-1 Ink Stick.
// A real 3D bedroom: ink lines from a screen-space edge pass (id/normal/depth), and loose watercolour washes under them
// that bleed past the lines (the colour layer is displaced by low-frequency noise, pools darker at its own edges and
// lets the warm paper grain through). Palette: ink, warm paper, dusty blue night, ochre (alarm glow), one rose accent.
// Figure: round head with one big ink curl on top, thick brows, rose cheeks, rose-striped pyjamas.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;          // every colour below is the raw sRGB value that lands on the page

const W = 1920, H = 1080, SS = 2, RW = W * SS, RH = H * SS;
const PAL = {
  paper: '#F4EBDA', ink: '#241E2A', accent: '#E3A23A', rose: '#D35E68', roseDeep: '#B23A4A', blue: '#7487B3', sage: '#93A58C',
  night: [0.57, 0.62, 0.84],                  // the wash multiplier in the dark (dusty blue)
  winLight: [0.80, 0.85, 0.98],               // pre-dawn light through the window
  sky0: '#27335E', sky1: '#4A5E98', sky2: '#8D9CC6',
};
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- scene -------------------------------------------------------------------------------------------------
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 60);
const GLOW = v3(0.96, 0.74, -2.12);               // the clock face: centre of the light pool
const WIN = { x0: -2.35, x1: -1.35, y0: 1.05, y1: 2.15, z: -2.5 };
const LDIR = v3(0.22, -0.62, 1).normalize();      // window light direction (into the room, down)
const HEAD = { c: v3(-0.25, 0.885, -2.00), r: 0.205 };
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
const washFS = `
uniform vec3 uBase; uniform sampler2D uMap; uniform float uHasMap; uniform float uEmit; uniform float uFlat;
uniform vec3 uGlow; uniform float uGlowR; uniform vec3 uNight; uniform vec3 uWinLight; uniform vec3 uLdir;
uniform vec4 uWin; uniform float uWinZ; uniform float uShaft;
uniform sampler2D uFace; uniform float uHasFace; uniform vec3 uHeadC; uniform float uHeadR; uniform vec3 uFN; uniform vec3 uFU; uniform vec3 uFR;
uniform float uHatch; uniform float uTones;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
${noiseGLSL}
void main(){
  vec3 base = uBase; if (uHasMap > 0.5) base *= texture2D(uMap, vUv).rgb;
  if (uEmit > 0.5) { gl_FragColor = vec4(base, 1.0); return; }
  vec3 n = uFlat > 0.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN);
  if (dot(n, cameraPosition - vW) < 0.0 && uFlat < 0.5) n = -n;
  // three flat tones by facing (key from the window side), like a brush wash, not shading
  float k = dot(n, normalize(vec3(-0.45, 0.85, 0.35)));
  float tone = uTones > 1.5 ? mix(0.80, 1.0, smoothstep(0.1, 0.95, k)) : uTones < 0.5 ? 0.94 : (k > 0.62 ? 1.0 : (k > 0.18 ? 0.88 : 0.77));
  // the alarm's light pool: one soft ink-wash falloff, edge wobbling slightly like a brush
  float d = distance(vW, uGlow) + (vnoise(vW * 5.0) - 0.5) * 0.04;
  float g = 0.95 * pow(1.0 - smoothstep(0.0, uGlowR, d), 1.7);
  vec3 lit = mix(uNight, vec3(1.0), g);
  // the window shaft (no occluders: placed where nothing stands between)
  if (uShaft > 0.5) { float s = (vW.z - uWinZ) / uLdir.z; vec3 q = vW - s * uLdir;
    float inWin = step(uWin.x, q.x) * step(q.x, uWin.y) * step(uWin.z, q.y) * step(q.y, uWin.w) * step(0.0, s);
    lit = mix(lit, max(lit, uWinLight), inWin * 0.85); }
  vec3 col = base * tone * lit;
  // hatching in the darkest wash (vertical faces out of every light)
  if (uHatch > 0.5 && g < 0.01 && tone < 0.8) { col *= 0.90 + 0.06 * vnoise(vW * 9.0); }
  if (uHasFace > 0.5) { vec3 r = vW - uHeadC; float f = dot(r, uFN);
    if (f > 0.0) { vec2 fuv = vec2(dot(r, uFR), dot(r, uFU)) / uHeadR * 0.5 + 0.5; vec4 fc = texture2D(uFace, fuv);
      col = mix(col, fc.rgb * mix(vec3(1.0), lit, 0.35), fc.a); } }
  gl_FragColor = vec4(col, 1.0);
}`;

const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const meshes = [];
function wash(color, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uGlow: { value: GLOW }, uGlowR: { value: o.glowR ?? 1.05 }, uNight: { value: new THREE.Vector3(...PAL.night.map(v => v + (1 - v) * (o.night ?? 0))) },
    uWinLight: { value: new THREE.Vector3(...PAL.winLight) }, uLdir: { value: LDIR }, uWin: { value: new THREE.Vector4(WIN.x0, WIN.x1, WIN.y0, WIN.y1) },
    uWinZ: { value: WIN.z }, uShaft: { value: o.shaft === false ? 0 : 1 }, uFace: { value: o.face || blank }, uHasFace: { value: o.face ? 1 : 0 },
    uHeadC: { value: o.dc ?? HEAD.c }, uHeadR: { value: o.dr ?? HEAD.r }, uFN: { value: o.dn ?? faceN }, uFU: { value: o.du ?? faceUp }, uFR: { value: o.du ? new THREE.Vector3().crossVectors(o.du, o.dn).normalize() : faceRight },
    uHatch: { value: o.hatch === false ? 0 : 1 }, uTones: { value: o.tones === false ? 0 : o.tones === 'soft' ? 2 : 1 } } });
}
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.ink = o.ink ?? true; m.userData.group = o.group; (o.parent || scene).add(m); meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(color, o), pos, o); }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// hand-inked line on a 2D context: slight wobble, round ends
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }

// ---------- textures ----------------------------------------------------------------------------------------------
function floorTex() { const c = canvas(1024, 1024), q = c.getContext('2d'); q.fillStyle = '#E9D5B2'; q.fillRect(0, 0, 1024, 1024); const r = rnd(7);
  for (let i = 0; i < 8; i++) { q.fillStyle = ['#E2C99E', '#EDDBBB', '#E6CFA8'][i % 3]; q.fillRect(i * 128 + 6, 0, 116, 1024); }
  for (let i = 0; i <= 8; i++) { const x = i * 128; inkLine(q, [[x, 0], [x, 1024]], 5, '#4A3A34', 10 + i, 0); }
  for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) { const y = r() * 1024, x = i * 128; inkLine(q, [[x, y], [x + 128, y]], 4, '#4A3A34', 50 + i * 3 + k, 0);
    for (let g = 0; g < 2; g++) { const gy = r() * 1024, gx = x + 20 + r() * 80; inkLine(q, [[gx, gy], [gx + 26 + r() * 20, gy + (r() - 0.5) * 4]], 2.2, '#8A6E58', 90 + i * 7 + g + k * 3, 0.6); } }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3.2, 3.2); return t; }
function wallTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = '#F7EFE0'; q.fillRect(0, 0, 512, 512); const r = rnd(3);
  q.globalAlpha = 0.07; for (let i = 0; i < 14; i++) { const x = r() * 512, y = r() * 512; inkLine(q, [[x, y], [x + 10 + r() * 14, y + 10 + r() * 14]], 2, '#3A3F55', 200 + i, 0.6); } q.globalAlpha = 1;
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1.6); return t; }
function skyTex() { const c = canvas(512, 512), q = c.getContext('2d');
  const bands = [[0, PAL.sky0], [0.34, '#26356A'], [0.54, PAL.sky1], [0.70, PAL.sky2]];
  bands.forEach(([y, col], i) => { q.fillStyle = col; q.fillRect(0, y * 512, 512, 512); });
  q.fillStyle = PAL.paper; const r = rnd(11); for (let i = 0; i < 9; i++) { q.beginPath(); q.arc(r() * 512, r() * 200 + 20, 2.5 + r() * 2.5, 0, 7); q.fill(); }
  // rooftops in ink
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(0, 512); const roofs = [[0, 400], [70, 400], [70, 360], [150, 360], [150, 330], [190, 300], [230, 330], [230, 385], [300, 385], [300, 420], [360, 420], [360, 350], [420, 350], [420, 395], [512, 395], [512, 512]];
  roofs.forEach(([x, y]) => q.lineTo(x, Math.min(512, y + 55))); q.fill();
  q.fillStyle = PAL.sky2; [[90, 427], [112, 427], [380, 423], [262, 453]].forEach(([x, y]) => q.fillRect(x, y, 12, 14));
  return tex(c); }
function blanketTex() { const c = canvas(1024, 1024), q = c.getContext('2d'); q.fillStyle = '#FFFFFF'; q.fillRect(0, 0, 1024, 1024);
  // the folded-over sheet band at the chin (v near 1 = head end)
  q.fillStyle = '#FBF5EA'; q.fillRect(0, 0, 1024, 190); q.fillStyle = '#93A3CB'; q.fillRect(0, 190, 1024, 834);
  inkLine(q, [[0, 190], [1024, 190]], 11, PAL.ink, 5, 2);
  // quilt squares: loose ink seams, a rose stitch line between them
  for (let i = 0; i < 5; i++) { const y = 330 + i * 140; inkLine(q, [[40, y], [984, y + 6]], 5, '#3E4868', 30 + i, 3);
    q.save(); q.setLineDash([14, 12]); inkLine(q, [[60, y + 22], [964, y + 27]], 3.5, PAL.roseDeep, 60 + i, 1); q.restore(); }
  for (let i = 1; i < 4; i++) inkLine(q, [[i * 256, 200], [i * 256 + 4, 1024]], 4, '#3E4868', 120 + i, 3);
  const t = tex(c); t.flipY = false; return t; }
function faceTex() { const S = 512, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  // texture y up = top of head (we flip on upload with flipY=true default: canvas top = uv v=1 = top of head)
  const eye = (cx, cy) => { q.fillStyle = '#FFFDF8'; q.strokeStyle = PAL.ink; q.lineWidth = 13; q.beginPath(); q.ellipse(cx, cy, 58, 74, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(cx, cy - 10, 17, 0, 7); q.fill(); };
  eye(186, 215); eye(326, 215);
  // rose watercolour cheeks (soft, uneven)
  for (const cx of [112, 400]) { const g = q.createRadialGradient(cx, 318, 4, cx, 318, 56); g.addColorStop(0, 'rgba(211,94,104,0.62)'); g.addColorStop(0.7, 'rgba(211,94,104,0.30)'); g.addColorStop(1, 'rgba(211,94,104,0)');
    q.fillStyle = g; q.beginPath(); q.ellipse(cx, 318, 62, 40, 0, 0, 7); q.fill(); }
  // THICK worried brows (signature): fat tapered ink bars, inner ends up
  const brow = (pts) => { q.fillStyle = PAL.ink; q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.fill(); };
  brow([[100, 124], [158, 102], [224, 62], [238, 106], [170, 142], [106, 160]]); brow([[412, 124], [354, 102], [288, 62], [274, 106], [342, 142], [406, 160]]);
  // small tight wavy mouth
  inkLine(q, [[214, 370], [236, 362], [256, 372], [276, 362], [298, 370]], 12, PAL.ink, 6, 0);
  return tex(c); }
function knuckleTex() { const S = 256, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  // three curled fingers over the blanket's edge: short ink arcs on the lower half of the mitt
  for (const x of [78, 128, 178]) { q.strokeStyle = PAL.ink; q.lineWidth = 16; q.lineCap = 'round'; q.beginPath(); q.moveTo(x, 150); q.quadraticCurveTo(x + 4, 205, x, 232); q.stroke(); }
  return tex(c); }
function clockTex() { const c = canvas(512, 256), q = c.getContext('2d'); q.fillStyle = '#1E1A22'; q.fillRect(0, 0, 512, 256);
  q.font = '700 190px InkHand'; q.textAlign = 'center'; q.textBaseline = 'middle';
  q.shadowColor = PAL.accent; q.shadowBlur = 30; q.fillStyle = PAL.accent; q.fillText('6:00', 256, 140);
  q.shadowBlur = 0; q.fillStyle = '#FFF1CF'; q.fillText('6:00', 256, 140);
  q.lineWidth = 6; q.strokeStyle = PAL.accent; q.strokeText('6:00', 256, 140);
  return tex(c); }
function hatchTex() { const c = canvas(256, 256), q = c.getContext('2d'); q.clearRect(0, 0, 256, 256);
  const g = q.createRadialGradient(128, 128, 30, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.75, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  const m = canvas(256, 256), mq = m.getContext('2d'); mq.fillStyle = g; mq.fillRect(0, 0, 256, 256);
  const r = rnd(55); q.fillStyle = '#2E3456'; q.globalAlpha = 0.22; for (let i = 0; i < 14; i++) { q.beginPath(); q.ellipse(128 + (r() - 0.5) * 60, 128 + (r() - 0.5) * 60, 70 + r() * 50, 60 + r() * 50, r() * 3, 0, 7); q.fill(); } q.globalAlpha = 1;
  q.globalCompositeOperation = 'destination-in'; q.drawImage(m, 0, 0); return tex(c); }

// ---------- room --------------------------------------------------------------------------------------------------
function buildRoom() {
  const FX0 = -2.7, FX1 = 3.2, FZ0 = -2.5, FZ1 = 3.4, WH = 2.75;
  const floor = add(new THREE.PlaneGeometry(FX1 - FX0, FZ1 - FZ0), wash('#FFFFFF', { map: floorTex() }), [(FX0 + FX1) / 2, 0, (FZ0 + FZ1) / 2], { rot: [-Math.PI / 2, 0, 0] });
  const wt = wallTex();
  box(FX1 - FX0 + 0.3, WH, 0.15, '#FFFFFF', [(FX0 + FX1) / 2, WH / 2, FZ0 - 0.075], { map: wt });                 // back wall
  box(0.15, WH, FZ1 - FZ0, '#FFFFFF', [FX0 - 0.075, WH / 2, (FZ0 + FZ1) / 2], { map: wt });                       // left wall
  // skirting boards
  box(FX1 - FX0, 0.1, 0.03, '#FFFFFF', [(FX0 + FX1) / 2, 0.05, FZ0 + 0.015]);
  box(0.03, 0.1, FZ1 - FZ0, '#FFFFFF', [FX0 + 0.015, 0.05, (FZ0 + FZ1) / 2]);
  // window: sky plane, frame, sill, cross bars
  const wx = (WIN.x0 + WIN.x1) / 2, wy = (WIN.y0 + WIN.y1) / 2, ww = WIN.x1 - WIN.x0, wh = WIN.y1 - WIN.y0;
  add(new THREE.PlaneGeometry(ww, wh), wash('#FFFFFF', { map: skyTex(), emit: true }), [wx, wy, WIN.z + 0.004]);
  const fw = 0.07, fd = 0.06, fz = WIN.z + fd / 2;
  box(ww + 2 * fw, fw, fd, '#FFFFFF', [wx, WIN.y1 + fw / 2, fz]); box(ww + 2 * fw, fw, fd, '#FFFFFF', [wx, WIN.y0 - fw / 2, fz]);
  box(fw, wh, fd, '#FFFFFF', [WIN.x0 - fw / 2, wy, fz]); box(fw, wh, fd, '#FFFFFF', [WIN.x1 + fw / 2, wy, fz]);
  box(0.035, wh, 0.03, '#FFFFFF', [wx, wy, WIN.z + 0.02]); box(ww, 0.035, 0.03, '#FFFFFF', [wx, wy + 0.08, WIN.z + 0.02]);
  box(ww + 0.3, 0.05, 0.16, '#FFFFFF', [wx, WIN.y0 - fw - 0.025, WIN.z + 0.08]);
  // a taped-up watercolour poster above the nightstand: a rose sun over blue hills ("the plan")
  add(new THREE.PlaneGeometry(0.56, 0.74), wash('#FFFFFF', { map: (POSTER = tex(posterTex())) }), [1.42, 1.60, FZ0 + 0.006], { rot: [0, 0, 0.035] });
  // a small wall shelf with books on the left wall, above the chair
  box(0.20, 0.035, 0.80, '#D9B07A', [FX0 + 0.10, 1.30, -0.95]);
  books([[FX0 + 0.10, 1.3175, -1.28]], 'z');
}
let POSTER = null;   // redrawn in renderFrame once the web font has loaded
// watercolour blob on a 2D context: a few jittered low-alpha fills + a darker rim, like a wet wash drying
function wcFill(q, path, color, a = 0.55, seed = 1, j = 4) { const r = rnd(seed); q.save(); q.fillStyle = color;
  for (let k = 0; k < 4; k++) { q.save(); q.translate((r() - 0.5) * j, (r() - 0.5) * j); q.globalAlpha = a * 0.42; path(q); q.fill(); q.restore(); }
  q.globalAlpha = a * 0.5; q.strokeStyle = color; q.lineWidth = j * 0.8; path(q); q.stroke(); q.restore(); }
function posterTex() { const c = canvas(448, 592), q = c.getContext('2d'); q.fillStyle = '#FBF4E6'; q.fillRect(0, 0, 448, 592);
  wcFill(q, q => { q.beginPath(); q.arc(300, 190, 78, 0, 7); }, PAL.rose, 0.9, 3, 8);
  wcFill(q, q => { q.beginPath(); q.moveTo(20, 470); q.quadraticCurveTo(140, 250, 250, 420); q.quadraticCurveTo(330, 300, 430, 460); q.lineTo(430, 540); q.lineTo(20, 540); q.closePath(); }, PAL.blue, 0.9, 5, 8);
  wcFill(q, q => { q.beginPath(); q.moveTo(20, 500); q.quadraticCurveTo(220, 400, 430, 505); q.lineTo(430, 540); q.lineTo(20, 540); q.closePath(); }, '#5E6E98', 0.8, 9, 6);
  inkLine(q, [[20, 470], [80, 370], [140, 330], [200, 380], [250, 420], [330, 320], [430, 455]], 7, PAL.ink, 22, 2);
  q.lineWidth = 7; q.strokeStyle = PAL.ink; q.beginPath(); q.arc(296, 186, 76, 0, 7); q.stroke();
  q.fillStyle = PAL.ink; q.font = '700 54px InkHand'; q.textAlign = 'center'; q.fillText('SOMEDAY', 224, 98);
  q.strokeStyle = PAL.ink; q.lineWidth = 8; q.strokeRect(4, 4, 440, 584);
  q.fillStyle = 'rgba(236,214,160,0.85)'; for (const [x, y, a] of [[24, 18, -0.6], [424, 18, 0.6]]) { q.save(); q.translate(x, y); q.rotate(a); q.fillRect(-34, -13, 68, 26); q.restore(); }
  return c; }
function rugTex() { const c = canvas(512, 768), q = c.getContext('2d'); q.fillStyle = '#EFC879'; q.fillRect(0, 0, 512, 768);
  const r = rnd(31); q.globalAlpha = 0.25; for (let i = 0; i < 40; i++) { q.fillStyle = r() > 0.5 ? '#E3A23A' : '#F6DCA0'; q.beginPath(); q.arc(r() * 512, r() * 768, 30 + r() * 60, 0, 7); q.fill(); } q.globalAlpha = 1;
  for (const [y, col, h] of [[90, PAL.rose, 46], [170, PAL.blue, 22], [576, PAL.blue, 22], [632, PAL.rose, 46]]) wcFill(q, q => { q.beginPath(); q.rect(30, y, 452, h); }, col, 0.95, y, 5);
  for (let i = 0; i < 5; i++) wcFill(q, q => { const cy = 270 + i * 58; q.beginPath(); q.moveTo(256, cy - 24); q.lineTo(296, cy); q.lineTo(256, cy + 24); q.lineTo(216, cy); q.closePath(); }, i % 2 ? PAL.blue : PAL.rose, 0.9, 40 + i, 4);
  q.strokeStyle = PAL.ink; q.lineWidth = 6; q.strokeRect(14, 14, 484, 740);
  return c; }
function booksTex(cols) { const c = canvas(64, 64), q = c.getContext('2d'); q.fillStyle = cols; q.fillRect(0, 0, 64, 64); return c; }
// a few books lying flat (stack) or standing in a row; axis = the row direction for standing books
function books(spots, axis) {
  const cols = [PAL.rose, PAL.blue, '#E3B45E', '#F2E6CF', PAL.sage, '#C98A5A'];
  for (const [x, y, z] of spots) {
    if (axis === 'stack') { let yy = y; [[0.24, 0.035, 0.17, 0.10], [0.21, 0.03, 0.15, -0.12], [0.23, 0.04, 0.16, 0.05]].forEach(([w, h, d, ry], i) => {
      box(w, h, d, cols[(i * 2) % cols.length], [x, yy + h / 2, z], { rot: [0, ry, 0], hatch: false }); yy += h; }); continue; }
    let zz = z; [[0.035, 0.20, 0.14], [0.05, 0.23, 0.15], [0.03, 0.18, 0.13], [0.045, 0.22, 0.15], [0.04, 0.19, 0.14], [0.05, 0.24, 0.16], [0.035, 0.20, 0.14]].forEach(([t, h, d], i) => {
      box(d, h, t, cols[i % cols.length], [x, y + h / 2, zz + t / 2], { hatch: false }); zz += t + 0.004; });
    box(0.15, 0.17, 0.04, cols[3], [x, y + 0.086, zz + 0.058], { rot: [-0.42, 0, 0], hatch: false });   // one leaning back on the row
  }
}
function buildDetails() {
  // rug at the foot of the bed
  add(new THREE.PlaneGeometry(1.25, 1.85), wash('#FFFFFF', { map: tex(rugTex()) }), [-0.30, 0.006, 0.55], { rot: [-Math.PI / 2, 0, Math.PI / 2 + 0.06] });
  // plant under the window: a pot and long leaves
  const px = -2.30, pz = -2.12;
  add(new THREE.CylinderGeometry(0.15, 0.11, 0.30, 28), wash('#D9876A', { smooth: true }), [px, 0.15, pz]);
  add(new THREE.CylinderGeometry(0.165, 0.165, 0.05, 28), wash('#D9876A', { smooth: true }), [px, 0.305, pz]);
  const lr = rnd(17); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + lr() * 0.4, tilt = 0.45 + lr() * 0.45, len = 0.34 + lr() * 0.18;
    const leaf = add(new THREE.SphereGeometry(1, 20, 12), wash(i % 3 ? PAL.sage : '#7E9478', { smooth: true, hatch: false }), [0, 0, 0], { scale: [0.055, len / 2, 0.018] });
    const dir = v3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt));
    leaf.quaternion.setFromUnitVectors(v3(0, 1, 0), dir); leaf.rotateY(lr() * 3); leaf.position.set(px, 0.31, pz).addScaledVector(dir, len / 2 - 0.02); }
  // chair under the window shelf, a striped jumper over its back, books on the seat
  const cx = -1.90, cz = -0.92, sw = 0.46, sh = 0.46, wood = '#C99662';
  box(sw, 0.045, sw, wood, [cx, sh, cz]);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(0.04, sh, 0.04, wood, [cx + dx * (sw / 2 - 0.03), sh / 2, cz + dz * (sw / 2 - 0.03)]);
  const bx = cx - sw / 2 + 0.03;
  for (const dz of [-1, 1]) box(0.04, 0.48, 0.04, wood, [bx, sh + 0.24, cz + dz * (sw / 2 - 0.03)]);
  box(0.05, 0.10, sw, wood, [bx, sh + 0.45, cz]);
  jumper(bx, sh + 0.50, cz, sw * 0.82);
  books([[cx + 0.06, sh + 0.0225, cz + 0.04]], 'stack');
  contactShadow(cx, cz, 0.75, 0.75); contactShadow(px, pz, 0.45, 0.45);
}
function jumperTex() { const c = canvas(256, 512), q = c.getContext('2d'); q.fillStyle = '#EDE2CE'; q.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 9; i++) wcFill(q, q => { q.beginPath(); q.rect(0, 20 + i * 56, 256, 24); }, PAL.blue, 0.95, 70 + i, 4);
  return c; }
function jumper(x, y, z, w) {   // a cloth sheet folded over the chair's top rail: down the front, round the top, down the back, ends uneven
  const r = 0.045, NU = 24, NV = 60, pos = [], uv = [], idx = [];
  const prof = t => {   // t in 0..1 along the cloth: front drop 0.32 m, half-turn over the rail, back drop 0.24 m
    const a = 0.30, b = Math.PI * r, c2 = 0.22, L = a + b + c2, s = t * L;
    if (s < a) return [x + r, y - (a - s), 0]; if (s < a + b) { const th = (s - a) / r; return [x + r * Math.cos(th), y + r * Math.sin(th), 0]; }
    return [x - r, y - (s - a - b), 0]; };
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const u = i / NU, t = j / NV, [px, py] = prof(t);
    const zz = z + (u - 0.5) * w, end = Math.max(0, 0.06 - Math.min(t, 1 - t) * 0.4);
    const sag = 0.015 * Math.sin(u * Math.PI * 3 + t * 6) * (1 - Math.abs(py - y) < 0 ? 0 : 1);
    pos.push(px + (px > x ? 1 : -1) * (sag + 0.004), py + end * Math.sin(u * 9) * 0.5, zz); uv.push(u, t); }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c2 = a + NU + 1, d = c2 + 1; idx.push(a, c2, b, b, c2, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  add(g, wash('#FFFFFF', { map: tex(jumperTex()), smooth: true, tones: 'soft', side: THREE.DoubleSide, hatch: false }), [0, 0, 0]);
}

// ---------- bed, nightstand, clock, slippers ------------------------------------------------------------------------
const BED = { cx: -0.25, x0: -1.00, x1: 0.50, z0: -2.42, z1: -0.30, top: 0.56 };
function buildBed() {
  const { cx, x0, x1, z0, z1 } = BED, bw = x1 - x0, bl = z1 - z0;
  box(bw + 0.14, 1.12, 0.08, '#CFA06C', [cx, 0.56, -2.45]);                        // headboard
  box(bw + 0.22, 0.06, 0.12, '#CFA06C', [cx, 1.14, -2.45]);                         // headboard cap
  box(bw + 0.10, 0.22, bl + 0.06, '#CFA06C', [cx, 0.25, (z0 + z1) / 2 + 0.03]);    // frame
  for (const [x, z] of [[x0 + 0.03, z1 + 0.02], [x1 - 0.03, z1 + 0.02]]) box(0.08, 0.14, 0.08, '#CFA06C', [x, 0.07, z]);  // legs
  box(bw, 0.20, bl, '#FFFFFF', [cx, 0.46, (z0 + z1) / 2]);                          // mattress
  const pg = new THREE.SphereGeometry(1, 64, 32), pp = pg.attributes.position;      // pillow: a squircle in plan, soft in section
  for (let i = 0; i < pp.count; i++) { const sq = v => Math.sign(v) * Math.abs(v) ** 0.38; pp.setX(i, sq(pp.getX(i))); pp.setZ(i, sq(pp.getZ(i))); pp.setY(i, pp.getY(i) * (0.55 + 0.45 * (1 - Math.max(Math.abs(pp.getX(i)), Math.abs(pp.getZ(i))) ** 6))); }
  pg.computeVertexNormals();
  add(pg, wash('#FFFFFF', { smooth: true, night: 0.45, tones: false, hatch: false }), [cx, 0.615, -2.15], { scale: [0.46, 0.13, 0.22] });   // pillow
  buildBlanket();
}
function buildBlanket() {
  const { cx, x0, x1 } = BED, top = 0.585, half = (x1 - x0) / 2 + 0.05, drop = 0.30, zH = -1.80, zF = BED.z1 + 0.04;
  const L = zF - zH, NU = 120, NV = 120, Su = half + drop, Sv = L + drop;
  const G = (v, w) => Math.exp(-(v * v) / (2 * w * w));
  const bump = (x, z) => { const lx = x - cx;          // all soft gaussians: no creases for the edge pass to ink
    const torso = 0.075 * G(lx, 0.16) * G(z + 1.42, 0.22);
    const legs = 0.040 * (G(lx - 0.09, 0.07) + G(lx + 0.09, 0.07)) * G(z + 0.95, 0.30);
    const feet = 0.050 * (G(lx - 0.11, 0.06) + G(lx + 0.11, 0.06)) * G(z + 0.56, 0.06);
    const chin = 0.080 * G(z - zH, 0.07) * G(lx, 0.24);   // the sheet fold rides over the shoulders
    return torso + legs + feet + chin; };
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
    const s = -Su + 2 * Su * i / NU, t = Sv * j / NV;           // s across, t from head edge toward foot
    const ex = Math.max(0, Math.abs(s) - half), ez = Math.max(0, t - L);
    const xs = cx + Math.sign(s) * Math.min(Math.abs(s), half), zs = zH + Math.min(t, L);
    const r = 0.06, e = Math.hypot(ex, ez);                    // rounded fold over the mattress edge
    let x = xs, z = zs, y;
    if (e === 0) { y = top + bump(xs, zs) * Math.min(1, (half - Math.abs(s)) / 0.12) * Math.min(1, (L - t) / 0.1); }
    else { const a = Math.min(e, r * Math.PI / 2) / r, out = e < r * Math.PI / 2 ? r * Math.sin(a) : r + 0.012 * (e - r * Math.PI / 2), down = e < r * Math.PI / 2 ? r * (1 - Math.cos(a)) : r + (e - r * Math.PI / 2);
      const k = out / e; x = xs + Math.sign(s) * ex * k; z = zs + ez * k; y = top - down; }
    pos.push(x, y, z); uv.push(i / NU, j / NV); }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + 1, c2 = a + NU + 1, d = c2 + 1; idx.push(a, c2, b, b, c2, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const bt = blanketTex();
  add(g, wash('#FFFFFF', { map: bt, smooth: true, tones: 'soft', side: THREE.DoubleSide }), [0, 0, 0]);
}
function buildNightstand() {
  const x = 0.98, z = -2.22, w = 0.56, d = 0.46, h = 0.58;
  box(w, h, d, '#EAD9BA', [x, h / 2, z]);
  box(w + 0.05, 0.04, d + 0.04, '#D9B07A', [x, h + 0.02, z]);
  box(w - 0.08, 0.20, 0.02, '#F2E6CF', [x, h - 0.17, z + d / 2 + 0.01]);           // drawer front
  add(new THREE.SphereGeometry(0.022, 16, 10), wash('#FFFFFF', { smooth: true }), [x, h - 0.17, z + d / 2 + 0.03]);
  // the alarm clock: body + glowing face, turned toward the bed and the room
  const g = new THREE.Group(); g.position.set(x - 0.04, h + 0.052, z + 0.05); g.rotation.y = 0.32; scene.add(g);
  box(0.38, 0.18, 0.13, '#FFFFFF', [0, 0.09, 0], { parent: g });
  box(0.05, 0.012, 0.09, '#FFFFFF', [-0.13, -0.006, 0], { parent: g }); box(0.05, 0.012, 0.09, '#FFFFFF', [0.13, -0.006, 0], { parent: g });
  add(new THREE.PlaneGeometry(0.33, 0.145), wash('#FFFFFF', { map: clockTex(), emit: true }), [0, 0.09, 0.0655], { parent: g, ink: true });
  g.updateMatrixWorld(true); CLOCK.copy(new THREE.Vector3(0, 0.09, 0.07).applyMatrix4(g.matrixWorld));
  // a rose mug with a handle, and a stack of books
  const mx = x + 0.20, mz = z - 0.11, my = h + 0.04;
  add(new THREE.CylinderGeometry(0.045, 0.04, 0.11, 24), wash(PAL.rose, { smooth: true, hatch: false }), [mx, my + 0.055, mz]);
  add(new THREE.TorusGeometry(0.03, 0.009, 8, 20), wash(PAL.rose, { smooth: true, hatch: false }), [mx + 0.05, my + 0.06, mz], { rot: [0, 0.4, 0] });
  books([[x - 0.14, h + 0.04, z - 0.12]], 'stack');
}
const CLOCK = new THREE.Vector3();
function buildSlippers() {   // rose slippers waiting on the cold floor
  // each: a flat sole (paper) + a rose toe cap over the front half only, so the open heel reads
  for (const [x, z, ry] of [[0.80, -1.02, 0.30], [1.03, -0.93, 0.08]]) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
    add(new THREE.CylinderGeometry(1, 1, 1, 32), wash('#F2E6CF', { smooth: true, hatch: false }), [0, 0.012, 0], { scale: [0.072, 0.024, 0.165], parent: g });
    add(new THREE.SphereGeometry(1, 32, 16, -Math.PI / 2, Math.PI, 0, Math.PI / 2), wash(PAL.rose, { smooth: true, hatch: false, tones: 'soft', side: THREE.DoubleSide }), [0, 0.022, 0.025], { scale: [0.125, 0.065, 0.074], parent: g, rot: [0, Math.PI / 2, 0] }); }
  contactShadow(0.91, -0.97, 0.45, 0.45);
}
function buildSleeper() {
  const cx = HEAD.c.x;
  add(new THREE.SphereGeometry(HEAD.r, 64, 32), wash('#FFFBF2', { smooth: true, face: faceTex(), night: 0.80, hatch: false, tones: 'soft' }), HEAD.c.toArray());
  const ink = wash('#151515', { emit: true });
  const seg = (a, b, r) => { const dir = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 12), ink);
    m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), dir.clone().normalize()); m.userData.ink = false; scene.add(m); meshes.push(m); return m; };
  seg(v3(cx, 0.60, -1.79), HEAD.c.clone().add(v3(0, -0.13, 0.08)), 0.017);   // stick neck, into the blanket
  // SIGNATURE CURL: one fat ink curl springing off the crown, rolling back over itself (a spiral in the face's up/normal plane)
  const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60, ang = t * Math.PI * 1.75, rad = 0.095 * (1 - 0.62 * t);
    // rises off the crown, rolls over to the right and back in: a "@"-like curl seen face-on
    const ang2 = Math.PI * 2.1 * t, rr = 0.075 * (1 - 0.55 * t), ccx = 0.07, ccy = 0.085;
    const ux = t < 0.0 ? 0 : ccx - Math.cos(ang2) * rr, uy = ccy + Math.sin(ang2) * rr;
    const P = HEAD.c.clone().addScaledVector(faceUp, HEAD.r * 0.90 + uy).addScaledVector(faceRight, ux - 0.0).addScaledVector(faceN, 0.01 + 0.03 * Math.sin(t * Math.PI));
    pts.push(P); }
  pts.unshift(HEAD.c.clone().addScaledVector(faceUp, HEAD.r * 0.80).addScaledVector(faceRight, -0.01));
  // taper the tube: thick at the root, thin at the tip
  const curlG2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.021, 10, false);
  { const a = curlG2.attributes.position, c0 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.0001, 10, false).attributes.position;
    for (let i = 0; i < a.count; i++) { const ring = Math.floor(i / 11), k = 1 - 0.6 * ring / 80; a.setXYZ(i, c0.getX(i) + (a.getX(i) - c0.getX(i)) * k, c0.getY(i) + (a.getY(i) - c0.getY(i)) * k, c0.getZ(i) + (a.getZ(i) - c0.getZ(i)) * k); } }
  const curl = new THREE.Mesh(curlG2, ink); curl.userData.ink = false; scene.add(curl); meshes.push(curl);
  // rose-striped pyjama top: the shoulders showing above the folded sheet, stripes running down the body
  const pj = canvas(256, 256), pq = pj.getContext('2d'); pq.fillStyle = '#F7EEE0'; pq.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 7; i++) wcFill(pq, q => { q.beginPath(); q.rect(8 + i * 38, -10, 18, 280); }, PAL.rose, 1, 90 + i, 3);
  const pjT = tex(pj);
  const sg = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), sp = sg.attributes.position;   // squared-off shoulders, not a pill
  for (let i = 0; i < sp.count; i++) { const sq = v => Math.sign(v) * Math.abs(v) ** 0.45; sp.setX(i, sq(sp.getX(i))); sp.setZ(i, sq(sp.getZ(i))); } sg.computeVertexNormals();
  add(sg, wash('#FFFFFF', { smooth: true, night: 0.55, hatch: false, tones: 'soft',
    face: pjT, dc: v3(cx, 0.60, -1.84), dr: 0.30, dn: v3(0, 1, 0), du: v3(0, 0, -1) }), [cx, 0.565, -1.83], { scale: [0.26, 0.095, 0.10] });

  // two round stick-figure hands clutching the blanket's edge under the chin
  const kt = knuckleTex();
  for (const s of [-1, 1]) { const c = v3(cx + s * 0.12, 0.672, -1.785); add(new THREE.SphereGeometry(0.046, 24, 14),
    wash('#FFFFFF', { smooth: true, night: 0.80, hatch: false, face: kt, dc: c, dr: 0.046, dn: v3(0, 0.75, 0.66).normalize(), du: v3(0, 0.66, -0.75).normalize() }), c.toArray()); }
}
const SHADOWS = [];
function contactShadow(x, z, sx, sz, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: hatchTex(), transparent: true, depthWrite: false, opacity: 0.85 }));
  m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, 0.003, z); m.userData.ink = false; m.userData.noId = true; scene.add(m); SHADOWS.push(m); }

buildRoom(); buildBed(); buildNightstand(); buildSleeper(); buildDetails(); buildSlippers();
contactShadow(BED.cx, (BED.z0 + BED.z1) / 2 + 0.08, 1.80, 2.40); contactShadow(0.98, -2.15, 0.85, 0.75);

// ---------- renderer + passes ---------------------------------------------------------------------------------------
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
// one id per mesh (group of ink lines); meshes with ink:false share id 0 with their surroundings? no: they get their own id but no lines drawn around black parts
meshes.forEach((m, i) => { const k = i + 1; m.userData.idMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side: m.material.side }); m.userData.mat = m.material; });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 3.6 * SS / 2 * 2 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uInk: { value: hex(PAL.ink) }, uPaper: { value: hex(PAL.paper) }, uBleed: { value: 1 } },
  fragmentShader: `uniform sampler2D tC, tId, tN, tD; uniform vec2 uRes; uniform float uR, uNear, uFar, uBleed; uniform vec3 uInk, uPaper; varying vec2 vUv;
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
    // WATERCOLOUR: the wash layer is shifted by slow noise so colour bleeds past (or stops short of) the ink line
    float f1 = vnoise(vec3(vUv * vec2(9.0, 5.0), 11.0)), f2 = vnoise(vec3(vUv * vec2(9.0, 5.0), 23.0));
    float f3 = vnoise(vec3(vUv * 38.0, 5.0)), f4 = vnoise(vec3(vUv * 38.0, 9.0));
    vec2 bl = (vec2(f1, f2) - 0.5) * 34.0 + (vec2(f3, f4) - 0.5) * 9.0; vec2 uvC = vUv + bl * px * uBleed;
    vec3 c = texture2D(tC, uvC).rgb;
    // pigment pools darker where a wash meets another (its own edge, offset from the ink)
    vec3 idC = texture2D(tId, uvC).rgb; float edge = 0.0;
    for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398; vec2 o = vec2(cos(a), sin(a)) * 7.0 * px;
      if (distance(texture2D(tId, uvC + o).rgb, idC) > 0.01) edge += 0.125; }
    c *= 1.0 - 0.17 * edge * uBleed;
    // uneven wash: blooms and granulation, and the warm paper showing through in the light passages
    float bloom = vnoise(vec3(vUv * vec2(14.0, 8.0), 31.0)) * 0.6 + vnoise(vec3(vUv * vec2(40.0, 22.0), 37.0)) * 0.4;
    float gran = vnoise(vec3(vUv * vec2(520.0, 290.0), 41.0));
    float rim = smoothstep(0.025, 0.0, abs(bloom - 0.52)) * 0.045;   // a dried backrun line inside big washes
    c *= mix(1.0, (0.86 + 0.24 * bloom) * (1.0 - rim), uBleed); c *= mix(1.0, 0.93 + 0.10 * gran, uBleed);
    float lum = dot(c, vec3(0.333)); c = mix(c, uPaper * (0.55 + 0.45 * lum), uBleed * 0.30 * smoothstep(0.58, 0.92, bloom));
    gl_FragColor = vec4(mix(c, uInk, line), 1.0); }` });
const dofMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: inkRT.texture }, tD: { value: nrmRT.depthTexture }, uRes: { value: new THREE.Vector2(RW, RH) },
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uHaze: { value: hex('#7C84A0') }, uHazeK: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tD; uniform vec2 uRes; uniform float uFocus, uRange, uMaxR, uNear, uFar, uHazeK; uniform vec3 uHaze; varying vec2 vUv;
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  float coc(vec2 uv){ return clamp((abs(lin(uv) - uFocus) - 0.08) / uRange, 0.0, 1.0); }
  void main(){ float c0 = coc(vUv); vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, c0 * uHazeK); gl_FragColor = vec4(col, 1.0); }` });

function render3D(focus) {
  // colour
  SHADOWS.forEach(s => s.visible = true);
  R.setRenderTarget(colorRT); R.setClearColor(hex(PAL.paper)); R.clear(); R.render(scene, camera);
  // ids (contact shadows hidden: no lines round them)
  SHADOWS.forEach(s => s.visible = false);
  meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(scene, camera);
  meshes.forEach(m => m.material = m.userData.mat);
  scene.overrideMaterial = new THREE.MeshNormalMaterial(); R.setRenderTarget(nrmRT); R.clear(); R.render(scene, camera); scene.overrideMaterial = null;
  SHADOWS.forEach(s => s.visible = true);
  fsQuad.material = inkMat; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = focus?.d ?? 2; u.uRange.value = focus?.range ?? 1; u.uMaxR.value = (focus?.maxR ?? 0) * SS; u.uHazeK.value = focus?.haze ?? 0;
  fsQuad.material = dofMat; R.setRenderTarget(null); R.render(fsScene, fsCam);
}

// ---------- 2D overlays -------------------------------------------------------------------------------------------
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = canvas(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 34; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }

let PAPER = null;
function paperTex() { if (PAPER) return PAPER; const c = canvas(W, H), q = c.getContext('2d'); q.fillStyle = '#FFFFFF'; q.fillRect(0, 0, W, H); const r = rnd(123);
  for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * H, R = 40 + r() * 160, g = q.createRadialGradient(x, y, 0, x, y, R);   // cold-press mottling
    g.addColorStop(0, `rgba(170,140,110,${0.035 + r() * 0.04})`); g.addColorStop(1, 'rgba(170,140,110,0)'); q.fillStyle = g; q.fillRect(x - R, y - R, 2 * R, 2 * R); }
  q.lineCap = 'round'; for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, a = r() * 6.3, l = 3 + r() * 9;   // fibres and tooth
    q.strokeStyle = `rgba(120,95,80,${0.06 + r() * 0.08})`; q.lineWidth = 0.8 + r() * 0.8; q.beginPath(); q.moveTo(x, y); q.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); q.stroke(); }
  return (PAPER = c); }
function alarmGlow(q, [x, y], s = 1) {   // soft accent halo + vibration marks
  q.save(); q.globalCompositeOperation = 'screen';
  q.translate(x, y); q.scale(1.25, 1); { const R = 175 * s, g = q.createRadialGradient(0, 0, 0, 0, 0, R);   // one soft wash, hottest at the clock
    g.addColorStop(0, 'rgba(235,165,58,0.55)'); g.addColorStop(0.35, 'rgba(235,165,58,0.30)'); g.addColorStop(0.7, 'rgba(235,165,58,0.09)'); g.addColorStop(1, 'rgba(235,165,58,0)');
    q.fillStyle = g; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); }
  q.restore();
  q.save(); q.lineCap = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = 6 * s;
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { const rr = (70 + k * 22) * s; q.beginPath();
    const a0 = side < 0 ? Math.PI - 0.38 : -0.38, a1 = side < 0 ? Math.PI + 0.38 : 0.38; q.arc(x, y - 6 * s, rr, a0, a1); q.stroke(); }
  q.restore();
}

function brainPath(q, cx, cy, w, h) {   // lumpy brain outline from bumps on an ellipse
  q.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a0 = Math.PI + i / N * Math.PI * 2; const x = cx + Math.cos(a0) * w, y = cy + Math.sin(a0) * h * (Math.sin(a0) > 0 ? 0.82 : 1);
    if (i === 0) q.moveTo(x, y); else { const am = Math.PI + (i - 0.5) / N * Math.PI * 2, bx = cx + Math.cos(am) * w * 1.16, by = cy + Math.sin(am) * h * 1.16 * (Math.sin(am) > 0 ? 0.82 : 1); q.quadraticCurveTo(bx, by, x, y); } }
  q.closePath(); }

function tally(q, head) {
  const F = 'InkHand, "Comic Neue", sans-serif';
  // paper tape hanging from the brain, slightly tilted
  const tx = 250, ty = 250, tw = 560, th = 520, tilt = -0.035;
  // thought dots from the head up to the brain
  const bx = 540, by = 200;
  const to = [bx + 175, by - 20], dl = Math.hypot(to[0] - head[0], to[1] - head[1]), ux = (to[0] - head[0]) / dl, uy = (to[1] - head[1]) / dl;
  const dots = [[250, 12], [330, 17], [420, 23]].map(([t, r]) => [head[0] + ux * t, head[1] + uy * t, r]);
  q.save(); q.fillStyle = '#FFFFFF'; q.strokeStyle = PAL.ink; q.lineWidth = 6; dots.forEach(([x, y, r]) => { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.stroke(); }); q.restore();
  // tape
  q.save(); q.translate(tx + tw / 2, ty); q.rotate(tilt); q.translate(-tw / 2, 0);
  const torn = []; for (let i = 0; i <= 14; i++) torn.push([i / 14 * tw, th + (i % 2 ? 14 : -4)]);
  const tapePath = () => { q.beginPath(); q.moveTo(0, 0); q.lineTo(tw, 0); torn.slice().reverse().forEach(([x, y]) => q.lineTo(x, y)); q.closePath(); }; tapePath();
  q.fillStyle = 'rgba(30,20,40,0.22)'; q.save(); q.translate(14, 16); q.fill(); q.restore();
  q.fillStyle = '#FBF5E9'; q.fill();
  q.save(); q.clip(); wcFill(q, q => { q.beginPath(); q.moveTo(-20, 300); q.bezierCurveTo(200, 280, 380, 330, tw + 20, 296); q.lineTo(tw + 20, th + 30); q.lineTo(-20, th + 30); q.closePath(); }, '#F2C2BD', 0.75, 12, 10);
  wcFill(q, q => { q.beginPath(); q.rect(-20, -20, tw + 40, 70); }, '#F3DDB0', 0.5, 13, 10); q.restore();
  tapePath(); q.lineWidth = 7; q.strokeStyle = PAL.ink; q.lineJoin = 'round'; q.stroke();
  // rows
  q.fillStyle = PAL.ink; q.textBaseline = 'alphabetic'; const rows = [['COLD FLOOR', '3'], ['LONG DAY', '5'], ['THAT THING', '8']];
  q.font = `700 62px ${F}`;
  rows.forEach(([a, b], i) => { const y = 118 + i * 92; q.textAlign = 'left'; q.fillText(a, 40, y); q.textAlign = 'right'; q.fillText(b, tw - 40, y);
    // drawn minus (the font's hyphen is too short): a round-capped bar at the digits' mid-height
    const dw = q.measureText(b).width; q.save(); q.lineCap = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = 9; q.beginPath(); q.moveTo(tw - 40 - dw - 50, y - 22); q.lineTo(tw - 40 - dw - 12, y - 22); q.stroke(); q.restore(); });
  inkLine(q, [[34, 334], [tw - 34, 338]], 8, PAL.ink, 41, 1.5); inkLine(q, [[34, 350], [tw - 34, 352]], 5, PAL.ink, 42, 1.5);
  // result: accent stamp
  q.save(); q.translate(tw / 2, 432); q.rotate(-0.03); q.font = `700 84px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle';
  const rw = q.measureText('STAY IN BED').width + 56; q.strokeStyle = PAL.roseDeep; q.lineWidth = 9; q.lineJoin = 'round';
  q.beginPath(); q.roundRect(-rw / 2, -58, rw, 116, 18); q.stroke(); q.fillStyle = PAL.roseDeep; q.fillText('STAY IN BED', 0, 6); q.restore();
  q.restore();
  // the brain, gripping the top of the tape like a clerk
  q.save(); brainPath(q, bx, by - 40, 150, 104); q.fillStyle = '#FBF2EA'; q.fill();
  wcFill(q, q => brainPath(q, bx + 9, by - 34, 146, 100), '#E58C95', 0.85, 77, 9);
  brainPath(q, bx, by - 40, 150, 104); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.lineJoin = 'round'; q.stroke();
  const curl = (x, y, r, a0, a1, w = 6) => { q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, r, a0, a1); q.stroke(); };
  q.strokeStyle = PAL.ink; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 48); q.stroke();
  curl(bx - 80, by - 92, 26, 3.6, 5.9); curl(bx - 108, by - 40, 20, 4.3, 6.6); curl(bx - 44, by - 52, 18, 3.3, 5.4);
  curl(bx + 80, by - 92, 26, 3.5, 5.8); curl(bx + 108, by - 40, 20, 2.9, 5.1); curl(bx + 44, by - 52, 18, 4.0, 6.1);
  // eyes: focused, looking down at the sums
  for (const s of [-1, 1]) { q.fillStyle = '#FFFFFF'; q.lineWidth = 6; q.beginPath(); q.ellipse(bx + s * 36, by + 4, 20, 24, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(bx + s * 36 + 2, by + 14, 9, 0, 7); q.fill();
    inkLine(q, [[bx + s * 60, by - 30], [bx + s * 16, by - 20]], 7, PAL.ink, 70 + s, 0); }
  // stick arms down to the tape corners, little round hands on the paper
  const tapeTop = (u) => [tx + tw / 2 + (u - 0.5) * tw * Math.cos(tilt), ty + (u - 0.5) * tw * Math.sin(tilt)];
  for (const [u, s] of [[0.12, -1], [0.88, 1]]) { const [hx, hy] = tapeTop(u); inkLine(q, [[bx + s * 118, by + 30], [bx + s * 170, by + 58], [hx, hy + 18]], 8, PAL.ink, 80 + s, 0);
    q.fillStyle = '#FFFFFF'; q.lineWidth = 6; q.beginPath(); q.arc(hx, hy + 18, 17, 0, 7); q.fill(); q.stroke(); }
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
  // clock texture uses the web font: redraw it now the font is loaded
  scene.traverse(m => { const u = m.material?.uniforms; if (u?.uMap?.value?.isCanvasTexture && u.uEmit.value > 0.5) { const t = u.uMap.value; if (t.image.width === 512 && t.image.height === 256) { const c2 = clockTex(); t.image = c2.image; t.needsUpdate = true; } } });
  if (POSTER && !window.__posterFixed) { window.__posterFixed = 1; POSTER.image = posterTex(); POSTER.needsUpdate = true; }
  const K = KEYS[name]; camera.fov = K.fov; camera.position.set(...K.pos); camera.lookAt(...K.tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  const focus = K.focus ? { ...K.focus, d: HEAD.c.distanceTo(camera.position) } : null;
  render3D(focus);
  const c = document.getElementById('c'), q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H);
  q.drawImage(glc, 0, 0, W, H);
  const clk = toScreen(CLOCK), head = toScreen(HEAD.c);
  alarmGlow(q, clk, name === 'A' ? 1 : 1.35);
  if (name === 'B') tally(q, head);
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.16; q.drawImage(grain(), 0, 0); q.restore();
  q.save(); q.globalCompositeOperation = 'multiply'; q.drawImage(paperTex(), 0, 0); q.restore();
  window.__last = { clk, head };
};
