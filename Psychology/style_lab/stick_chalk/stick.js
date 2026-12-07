// Neon Chalk at Night (Ink Stick round 2, v3 stick_chalk, 7 Dec 2026). Built from stick/stick.js.
// The same real 3D bedroom, inverted: deep navy surfaces with a faint chalk-dust fill, outlines drawn in glowing chalk
// (screen-space edge pass on id/normal/depth, line colour per object from a tint buffer), a bloom pass for the glow,
// a glowing white stick sleeper (lavender chalk head, bed-head tuft, big glowing eyes), and 2D neon overlays (alarm, brain, tally sign).
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;          // every colour below is the raw sRGB value that lands on the page

const W = 1920, H = 1080, SS = 2, RW = W * SS, RH = H * SS;
const PAL = {
  bg: '#060914', ink: '#04060E', chalk: '#EEF4FF', chalkDim: '#AEB9DA',
  cyan: '#3CEBFF', magenta: '#FF46D2', amber: '#FFB43C', accent: '#FFB43C',
  paper: '#EEF4FF',
  winLight: [0.04, 0.12, 0.22],               // pre-dawn cyan light through the window (added)
  glowCol: [0.62, 0.36, 0.08],                // the alarm's amber light (added)
  sky0: '#070C24', sky1: '#12215A', sky2: '#2A5A9A',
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
const faceN = v3(0.0, 0.78, 0.62).normalize();    // the face looks up, chin tucked a little toward the feet (and the room)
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
uniform float uHatch; uniform float uTones; uniform vec3 uGlowCol; uniform float uDust; uniform vec3 uChalk; uniform float uRim;
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
${noiseGLSL}
void main(){
  vec3 base = uBase; if (uHasMap > 0.5) base *= texture2D(uMap, vUv).rgb;
  if (uEmit > 0.5) { gl_FragColor = vec4(base, 1.0); return; }
  vec3 n = uFlat > 0.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN);
  if (dot(n, cameraPosition - vW) < 0.0 && uFlat < 0.5) n = -n;
  // three flat tones by facing (key from the window side), like a brush wash, not shading
  float k = dot(n, normalize(vec3(-0.45, 0.85, 0.35)));
  float tone = uTones > 1.5 ? mix(0.74, 1.0, smoothstep(0.1, 0.95, k)) : uTones < 0.5 ? 0.94 : (k > 0.62 ? 1.0 : (k > 0.18 ? 0.80 : 0.64));
  // the alarm's light pool: one soft ink-wash falloff, edge wobbling slightly like a brush
  float d = distance(vW, uGlow) + (vnoise(vW * 5.0) - 0.5) * 0.04;
  float g = 0.95 * pow(1.0 - smoothstep(0.0, uGlowR, d), 1.7);
  vec3 col = base * tone;
  col += uGlowCol * g * (0.45 + 0.55 * tone);                       // amber alarm light, added to the dark
  float inWin = 0.0;
  if (uShaft > 0.5) { float s = (vW.z - uWinZ) / uLdir.z; vec3 q = vW - s * uLdir;
    inWin = step(uWin.x, q.x) * step(q.x, uWin.y) * step(uWin.z, q.y) * step(q.y, uWin.w) * step(0.0, s);
    col = min(col + uWinLight * inWin, vec3(1.0)); }
  // chalk dust: patchy diagonal strokes + specks in screen space, stronger on faces turned to the light
  vec2 fc2 = gl_FragCoord.xy;
  float st = fract((fc2.x * 0.78 + fc2.y * 0.62 + vnoise(vec3(fc2 * 0.03, 1.0)) * 9.0) / 11.0);
  float stroke = smoothstep(0.0, 0.15, st) * (1.0 - smoothstep(0.22, 0.38, st));
  stroke *= smoothstep(0.55, 0.75, vnoise(vec3(fc2.x * 0.05 - fc2.y * 0.064, fc2.x * 0.011 + fc2.y * 0.014, 9.0)));   // break into short dashes along the stroke
  float patchy = smoothstep(0.40, 0.85, vnoise(vW * 2.6 + 4.0));
  float speck = step(0.955, hsh(vec3(floor(fc2 / 2.0), 3.0)));
  float dust = uDust * (stroke * patchy * 0.5 + speck * 0.45 + 0.18 * vnoise(vW * 11.0)) * (0.55 + 0.6 * smoothstep(0.7, 1.0, tone) + 1.2 * g + 1.5 * inWin);
  col = mix(col, uChalk, clamp(dust, 0.0, 1.0) * 0.20);
  if (uRim > 0.0) { float fr = 1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))); col += vec3(0.55, 0.85, 1.0) * pow(fr, 2.2) * uRim; }
  if (uHatch > 0.5 && g < 0.01 && tone < 0.7) { float h = fract((gl_FragCoord.x - gl_FragCoord.y) / 20.0); col *= mix(1.0, 0.72, step(0.84, h)); }
  if (uHasFace > 0.5) { vec3 r = vW - uHeadC; float f = dot(r, uFN);
    if (f > 0.0) { vec2 fuv = vec2(dot(r, uFR), dot(r, uFU)) / uHeadR * 0.5 + 0.5; vec4 fc = texture2D(uFace, fuv);
      col = mix(col, fc.rgb, fc.a); } }
  gl_FragColor = vec4(col, 1.0);
}`;

const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const meshes = [];
function wash(color, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uGlow: { value: GLOW }, uGlowR: { value: o.glowR ?? 1.05 }, uNight: { value: new THREE.Vector3(1, 1, 1) },
    uWinLight: { value: new THREE.Vector3(...PAL.winLight) }, uLdir: { value: LDIR }, uWin: { value: new THREE.Vector4(WIN.x0, WIN.x1, WIN.y0, WIN.y1) },
    uWinZ: { value: WIN.z }, uShaft: { value: o.shaft === false ? 0 : 1 }, uFace: { value: o.face || blank }, uHasFace: { value: o.face ? 1 : 0 },
    uHeadC: { value: o.dc ?? HEAD.c }, uHeadR: { value: o.dr ?? HEAD.r }, uFN: { value: o.dn ?? faceN }, uFU: { value: o.du ?? faceUp }, uFR: { value: o.du ? new THREE.Vector3().crossVectors(o.du, o.dn).normalize() : faceRight },
    uHatch: { value: o.hatch === false ? 0 : 1 }, uTones: { value: o.tones === false ? 0 : o.tones === 'soft' ? 2 : 1 },
    uGlowCol: { value: new THREE.Vector3(...PAL.glowCol) }, uDust: { value: o.dust ?? 1 }, uRim: { value: o.rim ?? 0 }, uChalk: { value: hex(PAL.chalk) } } });
}
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.ink = o.ink ?? true; m.userData.group = o.group; m.userData.tint = o.tint || [PAL.chalkDim, 0.1]; (o.parent || scene).add(m); meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(color, o), pos, o); }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// hand-inked line on a 2D context: slight wobble, round ends
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }

// ---------- textures ----------------------------------------------------------------------------------------------
// chalk line on a 2D context: wobble, round ends, grainy (drawn twice: a soft wide pass + a broken core)
function chalkLine(q, pts, lw, color = PAL.chalk, seed = 1, wob = 1.2, alpha = 1) { q.save(); q.globalAlpha = alpha * 0.35; inkLine(q, pts, lw * 1.6, color, seed, wob); q.globalAlpha = alpha; inkLine(q, pts, lw, color, seed, wob); q.restore(); }
function dustSpecks(q, w, h, n, color, seed, a = 0.25) { const r = rnd(seed); q.save(); q.fillStyle = color; for (let i = 0; i < n; i++) { q.globalAlpha = a * r(); q.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 2.5); } q.restore(); }
function floorTex() { const c = canvas(1024, 1024), q = c.getContext('2d'); q.fillStyle = '#1A2244'; q.fillRect(0, 0, 1024, 1024); const r = rnd(7);
  for (let i = 0; i <= 8; i++) { const x = i * 128; chalkLine(q, [[x, 0], [x, 1024]], 4, '#5A6AA8', 10 + i, 1.5, 0.75); }
  for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) { const y = r() * 1024, x = i * 128; chalkLine(q, [[x, y], [x + 128, y]], 3.5, '#5A6AA8', 50 + i * 3 + k, 1, 0.7);
    for (let g = 0; g < 2; g++) { const gy = r() * 1024, gx = x + 20 + r() * 80; inkLine(q, [[gx, gy], [gx + 26 + r() * 20, gy + (r() - 0.5) * 4]], 2, '#3D4A80', 90 + i * 7 + g + k * 3, 0.6); } }
  dustSpecks(q, 1024, 1024, 2600, '#AFC0F0', 8, 0.35);
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3.2, 3.2); return t; }
function wallTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = '#FFFFFF'; q.fillRect(0, 0, 512, 512); const r = rnd(3);
  q.globalAlpha = 0.10; for (let i = 0; i < 18; i++) { const x = r() * 512, y = r() * 512; inkLine(q, [[x, y], [x + 14 + r() * 18, y + 10 + r() * 14]], 2.5, '#8FA0D8', 200 + i, 0.6); } q.globalAlpha = 1;
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1.6); return t; }
function skyTex() { const c = canvas(512, 512), q = c.getContext('2d');
  const g = q.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, PAL.sky0); g.addColorStop(0.45, PAL.sky1); g.addColorStop(0.78, PAL.sky2); g.addColorStop(1, '#2F78A6');
  q.fillStyle = g; q.fillRect(0, 0, 512, 512);
  // chalk stars, a thin moon
  const r = rnd(11); q.fillStyle = PAL.chalk; for (let i = 0; i < 14; i++) { q.globalAlpha = 0.5 + r() * 0.5; q.beginPath(); q.arc(r() * 512, r() * 230 + 15, 2 + r() * 3, 0, 7); q.fill(); }
  q.globalAlpha = 1; q.save(); q.shadowColor = PAL.cyan; q.shadowBlur = 18; q.fillStyle = PAL.chalk; q.beginPath(); q.arc(380, 110, 34, 0, 7); q.fill();
  q.globalCompositeOperation = 'destination-out'; q.shadowBlur = 0; q.beginPath(); q.arc(396, 98, 32, 0, 7); q.fill(); q.restore();
  // rooftops: near-black with chalk edges
  const roofs = [[0, 400], [70, 400], [70, 360], [150, 360], [150, 330], [190, 300], [230, 330], [230, 385], [300, 385], [300, 420], [360, 420], [360, 350], [420, 350], [420, 395], [512, 395]];
  q.fillStyle = '#05070F'; q.beginPath(); q.moveTo(0, 512); roofs.forEach(([x, y]) => q.lineTo(x, Math.min(512, y + 55))); q.lineTo(512, 512); q.fill();
  chalkLine(q, roofs.map(([x, y]) => [x, Math.min(512, y + 55)]), 3, '#9FB4E8', 12, 1, 0.8);
  q.fillStyle = PAL.amber; [[90, 427], [112, 427], [380, 423], [262, 453]].forEach(([x, y]) => { q.globalAlpha = 0.85; q.fillRect(x, y, 12, 14); }); q.globalAlpha = 1;
  return tex(c); }
function blanketTex() { const c = canvas(1024, 1024), q = c.getContext('2d');
  q.fillStyle = '#5A6496'; q.fillRect(0, 0, 1024, 190); q.fillStyle = '#2E2C66'; q.fillRect(0, 190, 1024, 834);
  chalkLine(q, [[0, 190], [1024, 190]], 9, PAL.chalk, 5, 2);
  // loose chalk stripes across the duvet, one neon magenta among them
  for (let i = 0; i < 5; i++) { const y = 330 + i * 140; chalkLine(q, [[40, y], [984, y + 6]], 6, i === 1 ? PAL.magenta : '#8E96D0', 30 + i, 3, i === 1 ? 0.8 : 0.55); }
  dustSpecks(q, 1024, 1024, 3000, '#C8D2FF', 9, 0.3);
  const t = tex(c); t.flipY = false; return t; }
function faceTex() { const S = 512, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  // big glowing eyes: a cyan halo, a white chalk disc, a small dark pupil looking at the ceiling
  const eye = (cx, cy) => { q.save(); q.shadowColor = PAL.cyan; q.shadowBlur = 40; q.fillStyle = '#F6FBFF'; q.beginPath(); q.ellipse(cx, cy, 62, 80, 0, 0, 7); q.fill(); q.restore();
    q.strokeStyle = '#141A44'; q.lineWidth = 9; q.beginPath(); q.ellipse(cx, cy, 62, 80, 0, 0, 7); q.stroke();
    q.fillStyle = '#0A1030'; q.beginPath(); q.arc(cx, cy - 18, 23, 0, 7); q.fill(); q.fillStyle = '#FFFFFF'; q.beginPath(); q.arc(cx + 7, cy - 24, 6, 0, 7); q.fill(); };
  eye(190, 232); eye(322, 232);
  // worried brows (inner ends up) and a tight wavy mouth, in chalk
  q.save();
  inkLine(q, [[132, 136], [178, 124], [230, 100]], 17, '#141A44', 3, 0); inkLine(q, [[380, 136], [334, 124], [282, 100]], 17, '#141A44', 4, 0);
  inkLine(q, [[212, 382], [234, 372], [256, 384], [278, 372], [300, 382]], 13, '#141A44', 6, 0);
  q.globalAlpha = 0.35; q.fillStyle = PAL.magenta; for (const x of [124, 388]) { q.beginPath(); q.ellipse(x, 330, 34, 20, 0, 0, 7); q.fill(); } q.restore();
  return tex(c); }
function knuckleTex() { const S = 256, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  for (const x of [78, 128, 178]) { q.strokeStyle = '#1A2150'; q.lineWidth = 15; q.lineCap = 'round'; q.beginPath(); q.moveTo(x, 150); q.quadraticCurveTo(x + 4, 205, x, 232); q.stroke(); }
  return tex(c); }
function clockTex() { const c = canvas(512, 256), q = c.getContext('2d'); q.fillStyle = '#120A04'; q.fillRect(0, 0, 512, 256);
  q.font = '700 190px InkHand'; q.textAlign = 'center'; q.textBaseline = 'middle';
  q.shadowColor = PAL.amber; q.shadowBlur = 34; q.fillStyle = PAL.amber; q.fillText('6:00', 256, 140); q.fillText('6:00', 256, 140);
  q.shadowBlur = 0; q.fillStyle = '#FFF1D6'; q.fillText('6:00', 256, 140);
  q.lineWidth = 5; q.strokeStyle = PAL.amber; q.strokeText('6:00', 256, 140);
  return tex(c); }
function hatchTex() { const c = canvas(256, 256), q = c.getContext('2d'); q.clearRect(0, 0, 256, 256);
  const g = q.createRadialGradient(128, 128, 30, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.75, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  const m = canvas(256, 256), mq = m.getContext('2d'); mq.fillStyle = g; mq.fillRect(0, 0, 256, 256);
  q.fillStyle = 'rgba(2,3,8,0.55)'; q.fillRect(0, 0, 256, 256);
  q.strokeStyle = '#020309'; q.lineWidth = 6; q.lineCap = 'round'; for (let i = -256; i < 512; i += 15) { q.beginPath(); q.moveTo(i, 256); q.lineTo(i + 256, 0); q.stroke(); }
  q.globalCompositeOperation = 'destination-in'; q.drawImage(m, 0, 0); return tex(c); }
function posterTex() { const c = canvas(256, 320), q = c.getContext('2d'); q.fillStyle = '#10163A'; q.fillRect(0, 0, 256, 320);
  // a chalk constellation (a little figure among the stars) on a dark card
  const st = [[50, 250], [95, 170], [140, 205], [182, 120], [214, 60], [70, 90]];
  chalkLine(q, [st[0], st[1], st[2], st[3], st[4]], 4, '#9FB4E8', 22, 0.5, 0.9); chalkLine(q, [st[1], st[5]], 4, '#9FB4E8', 23, 0.5, 0.9);
  q.save(); q.shadowColor = PAL.cyan; q.shadowBlur = 12; q.fillStyle = PAL.chalk; st.forEach(([x, y]) => { q.beginPath(); q.arc(x, y, 9, 0, 7); q.fill(); }); q.restore();
  dustSpecks(q, 256, 320, 300, '#C8D2FF', 24, 0.5); return tex(c); }
function rugTex() { const c = canvas(512, 384), q = c.getContext('2d'); q.fillStyle = '#26204E'; q.fillRect(0, 0, 512, 384);
  chalkLine(q, [[24, 24], [488, 24], [488, 360], [24, 360], [24, 24]], 6, PAL.magenta, 31, 1.2, 0.75);
  chalkLine(q, [[52, 52], [460, 52], [460, 332], [52, 332], [52, 52]], 3, '#8E96D0', 32, 1.2, 0.6);
  for (let i = 0; i < 9; i++) for (const y of [24, 360]) chalkLine(q, [[44 + i * 53, y - 8], [52 + i * 53, y + 8]], 3, '#8E96D0', 40 + i, 0.5, 0.6);
  dustSpecks(q, 512, 384, 900, '#C8D2FF', 33, 0.35); return tex(c); }

// ---------- room --------------------------------------------------------------------------------------------------
const C = { wall: '#1E2752', trim: '#2B3570', wood: '#2E2A5E', mat: '#38407A', pillow: '#46508C', stand: '#283266', skin: '#5A66AE' };
const T_CYAN = ['#3A9FC2', 0.5], T_AMBER = [PAL.amber, 1.0], T_FIG = ['#FFFFFF', 0.9], T_MAG = [PAL.magenta, 0.4];
function buildRoom() {
  const FX0 = -2.7, FX1 = 3.2, FZ0 = -2.5, FZ1 = 3.4, WH = 2.75;
  add(new THREE.PlaneGeometry(FX1 - FX0, FZ1 - FZ0), wash('#FFFFFF', { map: floorTex() }), [(FX0 + FX1) / 2, 0, (FZ0 + FZ1) / 2], { rot: [-Math.PI / 2, 0, 0] });
  const wt = wallTex();
  box(FX1 - FX0 + 0.3, WH, 0.15, C.wall, [(FX0 + FX1) / 2, WH / 2, FZ0 - 0.075], { map: wt });                 // back wall
  box(0.15, WH, FZ1 - FZ0, C.wall, [FX0 - 0.075, WH / 2, (FZ0 + FZ1) / 2], { map: wt });                       // left wall
  box(FX1 - FX0, 0.1, 0.03, C.trim, [(FX0 + FX1) / 2, 0.05, FZ0 + 0.015]);                                       // skirting
  box(0.03, 0.1, FZ1 - FZ0, C.trim, [FX0 + 0.015, 0.05, (FZ0 + FZ1) / 2]);
  // window: sky plane, frame, sill, cross bars (cyan chalk lines)
  const wx = (WIN.x0 + WIN.x1) / 2, wy = (WIN.y0 + WIN.y1) / 2, ww = WIN.x1 - WIN.x0, wh = WIN.y1 - WIN.y0;
  add(new THREE.PlaneGeometry(ww, wh), wash('#FFFFFF', { map: skyTex(), emit: true }), [wx, wy, WIN.z + 0.004], { tint: T_CYAN });
  const fw = 0.07, fd = 0.06, fz = WIN.z + fd / 2, wo = { tint: T_CYAN };
  box(ww + 2 * fw, fw, fd, C.trim, [wx, WIN.y1 + fw / 2, fz], wo); box(ww + 2 * fw, fw, fd, C.trim, [wx, WIN.y0 - fw / 2, fz], wo);
  box(fw, wh, fd, C.trim, [WIN.x0 - fw / 2, wy, fz], wo); box(fw, wh, fd, C.trim, [WIN.x1 + fw / 2, wy, fz], wo);
  box(0.035, wh, 0.03, C.trim, [wx, wy, WIN.z + 0.02], wo); box(ww, 0.035, 0.03, C.trim, [wx, wy + 0.08, WIN.z + 0.02], wo);
  const sillY = WIN.y0 - fw - 0.025; box(ww + 0.3, 0.05, 0.16, C.trim, [wx, sillY, WIN.z + 0.08], wo);
  // a plant on the sill: pot + three leaf blobs
  add(new THREE.CylinderGeometry(0.075, 0.058, 0.13, 24), wash(C.stand, { smooth: true }), [wx + 0.28, sillY + 0.025 + 0.065, WIN.z + 0.08]);
  for (const [dx, dy, s, rz] of [[-0.05, 0.22, 0.07, 0.5], [0.05, 0.25, 0.07, -0.5], [0, 0.31, 0.06, 0]])
    add(new THREE.SphereGeometry(1, 24, 12), wash('#24504E', { smooth: true }), [wx + 0.28 + dx, sillY + dy, WIN.z + 0.08], { scale: [s * 0.55, s * 1.3, s * 0.55], rot: [0, 0, rz], tint: T_CYAN });
  // a chalk constellation card on the back wall above the nightstand
  box(0.42, 0.52, 0.03, C.trim, [1.45, 1.55, FZ0 + 0.015], { tint: T_MAG });
  add(new THREE.PlaneGeometry(0.34, 0.44), wash('#FFFFFF', { map: posterTex(), emit: true }), [1.45, 1.55, FZ0 + 0.032]);
  // a rug beside the bed
  add(new THREE.BoxGeometry(1.25, 0.012, 0.95), wash('#FFFFFF', { map: rugTex() }), [1.05, 0.006, -0.95]);
}

// ---------- bed, nightstand, clock, slippers, books ---------------------------------------------------------------
const BED = { cx: -0.25, x0: -1.00, x1: 0.50, z0: -2.42, z1: -0.30, top: 0.56 };
function buildBed() {
  const { cx, x0, x1, z0, z1 } = BED, bw = x1 - x0, bl = z1 - z0;
  box(bw + 0.14, 1.12, 0.08, C.wood, [cx, 0.56, -2.45]);                        // headboard
  box(bw + 0.22, 0.06, 0.12, C.wood, [cx, 1.14, -2.45]);                         // headboard cap
  box(bw + 0.10, 0.22, bl + 0.06, C.wood, [cx, 0.25, (z0 + z1) / 2 + 0.03]);    // frame
  for (const [x, z] of [[x0 + 0.03, z1 + 0.02], [x1 - 0.03, z1 + 0.02]]) box(0.08, 0.14, 0.08, C.wood, [x, 0.07, z]);  // legs
  box(bw, 0.20, bl, C.mat, [cx, 0.46, (z0 + z1) / 2]);                          // mattress
  const pg = new THREE.SphereGeometry(1, 64, 32), pp = pg.attributes.position;
  for (let i = 0; i < pp.count; i++) { const sq = v => Math.sign(v) * Math.abs(v) ** 0.38; pp.setX(i, sq(pp.getX(i))); pp.setZ(i, sq(pp.getZ(i))); pp.setY(i, pp.getY(i) * (0.55 + 0.45 * (1 - Math.max(Math.abs(pp.getX(i)), Math.abs(pp.getZ(i))) ** 6))); }
  pg.computeVertexNormals();
  add(pg, wash(C.pillow, { smooth: true, tones: false, hatch: false }), [cx, 0.615, -2.15], { scale: [0.46, 0.13, 0.22] });   // pillow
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
    const chin = 0.025 * G(z - zH, 0.06) * G(lx, 0.22);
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
  box(w, h, d, C.stand, [x, h / 2, z]);
  box(w + 0.05, 0.04, d + 0.04, C.stand, [x, h + 0.02, z]);
  box(w - 0.08, 0.20, 0.02, C.stand, [x, h - 0.17, z + d / 2 + 0.01]);           // drawer front
  add(new THREE.SphereGeometry(0.022, 16, 10), wash(C.stand, { smooth: true }), [x, h - 0.17, z + d / 2 + 0.03]);
  // the alarm clock: amber chalk outline, glowing face, turned toward the bed and the room
  const g = new THREE.Group(); g.position.set(x - 0.04, h + 0.052, z + 0.05); g.rotation.y = 0.32; scene.add(g);
  const cb = { parent: g, tint: T_AMBER, glowR: 0.001 };
  box(0.38, 0.18, 0.13, '#3A2C40', [0, 0.09, 0], cb);
  box(0.05, 0.012, 0.09, '#3A2C40', [-0.13, -0.006, 0], cb); box(0.05, 0.012, 0.09, '#3A2C40', [0.13, -0.006, 0], cb);
  add(new THREE.PlaneGeometry(0.33, 0.145), wash('#FFFFFF', { map: clockTex(), emit: true }), [0, 0.09, 0.0655], { parent: g, tint: T_AMBER });
  g.updateMatrixWorld(true); CLOCK.copy(new THREE.Vector3(0, 0.09, 0.07).applyMatrix4(g.matrixWorld));
  add(new THREE.CylinderGeometry(0.035, 0.03, 0.12, 24), wash('#2C4A70', { smooth: true }), [x + 0.19, h + 0.10, z - 0.09], { tint: T_CYAN });   // glass of water
}
const CLOCK = new THREE.Vector3();
function buildSlippers() {   // kicked off at odd angles, apart: a sole and a toe cap each, so the pair can't read as eyes
  for (const [x, z, ry, rz] of [[0.70, -1.20, 1.15, 0], [1.08, -0.93, -0.35, 0.0]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.set(0, ry, rz); scene.add(g);
    const sole = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), wash('#2A2458', { smooth: true, rim: 0.2 })); sole.scale.set(0.068, 0.016, 0.15); sole.position.set(0, 0.016, 0); g.add(sole);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), wash('#5A4C98', { smooth: true, rim: 0.2 })); cap.scale.set(0.066, 0.05, 0.085); cap.position.set(0, 0.026, 0.06); g.add(cap);
    for (const m of [sole, cap]) { m.userData.ink = true; m.userData.tint = [PAL.chalkDim, 0.1]; meshes.push(m); } }
}
function buildBooks() {   // a stack of books on the floor, right of the nightstand
  let y = 0; for (const [w, h, d, col, ry] of [[0.34, 0.06, 0.25, '#2C3A78', 0.1], [0.30, 0.05, 0.22, '#4A2E66', -0.12], [0.27, 0.07, 0.21, '#26485C', 0.25]]) {
    box(w, h, d, col, [1.62, y + h / 2, -2.18], { rot: [0, ry, 0] }); y += h; }
}
function buildSleeper() {
  const cx = HEAD.c.x;
  add(new THREE.SphereGeometry(HEAD.r, 64, 32), wash(C.skin, { smooth: true, face: faceTex(), hatch: false, dust: 1.3, rim: 0.55, tones: 'soft' }), HEAD.c.toArray(), { tint: T_FIG });
  const chalk = wash(PAL.chalk, { emit: true });
  const seg = (a, b, r) => { const dir = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 12), chalk);
    m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), dir.clone().normalize()); m.userData.ink = false; m.userData.tint = T_FIG; scene.add(m); meshes.push(m); return m; };
  seg(v3(cx, 0.60, -1.79), HEAD.c.clone().add(v3(0, -0.13, 0.08)), 0.017);   // stick neck, into the blanket
  // signature: a messy bed-head tuft: six short chalk strands fanned over the crown, tips flicking sideways
  const up = v3(0, 1, 0), d = v3(0.78, 0, -0.62).normalize();
  const hair = (cv, r0, r1) => { const g = new THREE.TubeGeometry(cv, 40, 1, 10, false), pa = g.attributes.position;   // tapered tube
    for (let i = 0; i <= 40; i++) { const c0 = cv.getPointAt(i / 40), rad = r0 + (r1 - r0) * (i / 40);
      for (let j = 0; j <= 10; j++) { const k = i * 11 + j, vx = new THREE.Vector3().fromBufferAttribute(pa, k).sub(c0).normalize().multiplyScalar(rad).add(c0); pa.setXYZ(k, vx.x, vx.y, vx.z); } }
    g.computeVertexNormals(); const m = new THREE.Mesh(g, chalk); m.userData.ink = false; m.userData.tint = T_FIG; scene.add(m); meshes.push(m); };
  // [angle over the crown (rad, + toward the face), sideways spread, length, flick]
  for (const [a, sd, L, fl] of [[-0.25, -0.55, 0.085, -0.6], [0.05, -0.30, 0.115, -0.4], [0.30, -0.05, 0.13, 0.15], [0.50, 0.22, 0.11, 0.5], [0.15, 0.45, 0.09, 0.7], [0.70, -0.20, 0.075, -0.3]]) {
    const nrm = faceUp.clone().multiplyScalar(Math.cos(a)).addScaledVector(faceN, Math.sin(a)).addScaledVector(faceRight, sd).normalize();
    const side = new THREE.Vector3().crossVectors(nrm, faceN).normalize(), b0 = HEAD.c.clone().addScaledVector(nrm, HEAD.r * 0.93);
    const tipDir = nrm.clone().addScaledVector(up, 0.6).normalize();
    hair(new THREE.CatmullRomCurve3([b0, b0.clone().addScaledVector(tipDir, L * 0.5).addScaledVector(side, L * fl * 0.15),
      b0.clone().addScaledVector(tipDir, L * 0.9).addScaledVector(side, L * fl * 0.55)]), 0.019, 0.006); }
  const P = (u, y) => HEAD.c.clone().addScaledVector(d, u).addScaledVector(up, y + HEAD.r);
  CURL.copy(P(0.07, 0.2));
  // two round mitt hands clutching the blanket's edge under the chin
  const kt = knuckleTex();
  for (const s of [-1, 1]) { const c = v3(cx + s * 0.12, 0.672, -1.785); add(new THREE.SphereGeometry(0.046, 24, 14),
    wash('#B4C2EE', { smooth: true, hatch: false, dust: 0.4, rim: 0.4, tones: 'soft', face: kt, dc: c, dr: 0.046, dn: v3(0, 0.75, 0.66).normalize(), du: v3(0, 0.66, -0.75).normalize() }), c.toArray(), { tint: T_FIG }); }
}
const CURL = new THREE.Vector3();
const SHADOWS = [];
function contactShadow(x, z, sx, sz, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: hatchTex(), transparent: true, depthWrite: false, opacity: 0.9 }));
  m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, 0.014, z); m.userData.ink = false; m.userData.noId = true; scene.add(m); SHADOWS.push(m); }

buildRoom(); buildBed(); buildNightstand(); buildSlippers(); buildBooks(); buildSleeper();
contactShadow(BED.cx, (BED.z0 + BED.z1) / 2 + 0.08, 1.80, 2.40); contactShadow(0.98, -2.15, 0.85, 0.75); contactShadow(1.62, -2.18, 0.5, 0.4);

// ---------- renderer + passes ---------------------------------------------------------------------------------------
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
const tintRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const finalRT = new THREE.WebGLRenderTarget(RW, RH);
// one id per mesh (group of ink lines); meshes with ink:false share id 0 with their surroundings? no: they get their own id but no lines drawn around black parts
meshes.forEach(m => { const [tc, pr] = m.userData.tint || [PAL.chalkDim, 0.1]; m.userData.tintMat = new THREE.MeshBasicMaterial({ color: hex(tc), transparent: false, side: m.material.side });
  m.userData.tintMat.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>\n gl_FragColor.a = ${pr.toFixed(3)};`); }; m.userData.tintMat.customProgramCacheKey = () => 'tint' + pr; });
meshes.forEach((m, i) => { const k = i + 1; m.userData.idMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side: m.material.side }); m.userData.mat = m.material; });
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tT: { value: tintRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 3.6 * SS / 2 * 2 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uInk: { value: hex(PAL.ink) } },
  fragmentShader: `uniform sampler2D tC, tT, tId, tN, tD; uniform vec2 uRes; uniform float uR, uNear, uFar; uniform vec3 uInk; varying vec2 vUv;
  ${noiseGLSL}
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  void main(){
    vec2 px = 1.0 / uRes; vec2 wob = (vec2(vnoise(vec3(vUv * 90.0, 1.0)), vnoise(vec3(vUv * 90.0, 7.0))) - 0.5) * 2.4 * px;
    vec2 uv = vUv + wob; vec3 id0 = texture2D(tId, uv).rgb; vec3 n0 = texture2D(tN, uv).rgb * 2.0 - 1.0; float d0 = lin(uv);
    float line = 0.0; float rr = uR * (0.85 + 0.3 * vnoise(vec3(vUv * 40.0, 3.0)));
    vec4 tint = texture2D(tT, uv);
    for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; vec2 o = vec2(cos(a), sin(a));
      for (int k = 1; k <= 2; k++) { vec2 so = o * rr * float(k) * 0.5 * px;
        vec3 id1 = texture2D(tId, uv + so).rgb; if (distance(id1, id0) > 0.01) { line = 1.0; vec4 t1 = texture2D(tT, uv + so); if (t1.a > tint.a + 0.01) tint = t1; }
        if (k == 1) { vec3 n1 = texture2D(tN, uv + so).rgb * 2.0 - 1.0; if (dot(n0, n1) < 0.55) line = max(line, 0.9); }
        if (i < 6) { float da = lin(uv + so), db = lin(uv - so); if (abs(da + db - 2.0 * d0) / d0 > 0.035) line = 1.0; } } }
    // chalk: the line breaks up in a fine grain and drags a little (two noise scales)
    float grainN = vnoise(vec3(gl_FragCoord.xy * 0.55, 2.0)) * 0.6 + vnoise(vec3(gl_FragCoord.xy * 0.09, 5.0)) * 0.4;
    float chalk = smoothstep(0.18, 0.62, grainN) * 0.55 + 0.45;
    vec3 c = texture2D(tC, vUv).rgb; gl_FragColor = vec4(mix(c, tint.rgb, line * chalk), 1.0); }` });
const copyMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: finalRT.texture } }, fragmentShader: `uniform sampler2D tC; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tC, vUv).rgb, 1.0); }` });
const brightMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: finalRT.texture }, uK: { value: 0.58 } },
  fragmentShader: `uniform sampler2D tC; uniform float uK; varying vec2 vUv; void main(){ vec3 c = texture2D(tC, vUv).rgb; float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(uK, 1.0, l) * 1.4, 1.0); }` });
const dofMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: inkRT.texture }, tD: { value: nrmRT.depthTexture }, uRes: { value: new THREE.Vector2(RW, RH) },
  uFocus: { value: 2 }, uRange: { value: 1 }, uMaxR: { value: 0 }, uNear: { value: 0.1 }, uFar: { value: 60 }, uHaze: { value: hex('#0B1130') }, uHazeK: { value: 0 } },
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
  R.setRenderTarget(colorRT); R.setClearColor(hex(PAL.bg)); R.clear(); R.render(scene, camera);
  // ids (contact shadows hidden: no lines round them)
  SHADOWS.forEach(s => s.visible = false);
  meshes.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(scene, camera);
  meshes.forEach(m => m.material = m.userData.tintMat); R.setRenderTarget(tintRT); R.setClearColor(hex(PAL.chalkDim), 0.1); R.clear(); R.render(scene, camera); R.setClearColor(0x000000, 1);
  meshes.forEach(m => m.material = m.userData.mat);
  scene.overrideMaterial = new THREE.MeshNormalMaterial(); R.setRenderTarget(nrmRT); R.clear(); R.render(scene, camera); scene.overrideMaterial = null;
  SHADOWS.forEach(s => s.visible = true);
  fsQuad.material = inkMat; R.setRenderTarget(inkRT); R.render(fsScene, fsCam);
  const u = dofMat.uniforms; u.uFocus.value = focus?.d ?? 2; u.uRange.value = focus?.range ?? 1; u.uMaxR.value = (focus?.maxR ?? 0) * SS; u.uHazeK.value = focus?.haze ?? 0;
  fsQuad.material = dofMat; R.setRenderTarget(finalRT); R.render(fsScene, fsCam);
  fsQuad.material = copyMat; R.setRenderTarget(null); R.render(fsScene, fsCam);
}
function renderBright() { fsQuad.material = brightMat; R.setRenderTarget(null); R.render(fsScene, fsCam); }

// ---------- 2D overlays -------------------------------------------------------------------------------------------
const toScreen = p => { const v = p.clone().project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
let GRAIN = null;
function grain() { if (GRAIN) return GRAIN; const c = canvas(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), r = rnd(99);
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 34; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }

// neon stroke: wide soft colour glow, a tighter glow, then a near-white core
function neon(q, draw, col, w, core = '#FFFFFF') { q.save(); q.lineCap = 'round'; q.lineJoin = 'round';
  q.shadowColor = col; q.strokeStyle = col; q.shadowBlur = w * 5; q.lineWidth = w * 1.5; q.globalAlpha = 0.55; draw(); q.stroke();
  q.globalAlpha = 1; q.shadowBlur = w * 2; q.lineWidth = w; draw(); q.stroke();
  q.shadowBlur = 0; q.strokeStyle = core; q.lineWidth = Math.max(1.5, w * 0.38); draw(); q.stroke(); q.restore(); }
function neonText(q, txt, x, y, col, core = '#FFFFFF') { q.save(); q.shadowColor = col; q.fillStyle = col;
  q.shadowBlur = 34; q.globalAlpha = 0.8; q.fillText(txt, x, y); q.globalAlpha = 1; q.shadowBlur = 12; q.fillText(txt, x, y);
  q.shadowBlur = 0; q.lineWidth = 3; q.strokeStyle = col; q.strokeText(txt, x, y); q.fillStyle = core; q.fillText(txt, x, y); q.restore(); }

function alarmGlow(q, [x, y], s = 1) {   // soft amber halo + neon vibration arcs
  q.save(); q.globalCompositeOperation = 'screen';
  q.translate(x, y); q.scale(1.25, 1); { const R = 190 * s, g = q.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, 'rgba(255,180,60,0.55)'); g.addColorStop(0.3, 'rgba(255,150,40,0.28)'); g.addColorStop(0.7, 'rgba(255,120,30,0.08)'); g.addColorStop(1, 'rgba(255,120,30,0)');
    q.fillStyle = g; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); }
  q.restore();
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { const rr = (72 + k * 22) * s;
    const a0 = side < 0 ? Math.PI - 0.36 : -0.36, a1 = side < 0 ? Math.PI + 0.36 : 0.36;
    neon(q, () => { q.beginPath(); q.arc(x, y - 6 * s, rr, a0, a1); }, PAL.amber, 5 * s, '#FFF1D6'); }
}

function brainPath(q, cx, cy, w, h) {   // lumpy brain outline from bumps on an ellipse
  q.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a0 = Math.PI + i / N * Math.PI * 2; const x = cx + Math.cos(a0) * w, y = cy + Math.sin(a0) * h * (Math.sin(a0) > 0 ? 0.82 : 1);
    if (i === 0) q.moveTo(x, y); else { const am = Math.PI + (i - 0.5) / N * Math.PI * 2, bx = cx + Math.cos(am) * w * 1.16, by = cy + Math.sin(am) * h * 1.16 * (Math.sin(am) > 0 ? 0.82 : 1); q.quadraticCurveTo(bx, by, x, y); } }
  q.closePath(); }

function tally(q, head) {
  const F = 'InkHand, "Comic Neue", sans-serif';
  // a neon sign board hanging under the brain, slightly tilted
  const tx = 230, ty = 250, tw = 600, th = 520, tilt = -0.035;
  const bx = 530, by = 200;
  // thought dots from the head up to the brain: small neon rings
  const to = [bx + 175, by - 20], dl = Math.hypot(to[0] - head[0], to[1] - head[1]), ux = (to[0] - head[0]) / dl, uy = (to[1] - head[1]) / dl;
  [[250, 11], [330, 16], [420, 22]].forEach(([t, r]) => { const x = head[0] + ux * t, y = head[1] + uy * t;
    q.save(); q.fillStyle = 'rgba(6,9,20,0.85)'; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.restore();
    neon(q, () => { q.beginPath(); q.arc(x, y, r, 0, 7); }, PAL.magenta, 5); });
  q.save(); q.translate(tx + tw / 2, ty); q.rotate(tilt); q.translate(-tw / 2, 0);
  // the board: a near-black panel (keeps the neon readable over the room), chalk-dust, a cyan neon frame
  q.save(); q.shadowColor = 'rgba(0,0,0,0.7)'; q.shadowBlur = 40; q.fillStyle = 'rgba(5,8,20,0.92)'; q.beginPath(); q.roundRect(0, 0, tw, th, 26); q.fill(); q.restore();
  q.save(); q.beginPath(); q.roundRect(0, 0, tw, th, 26); q.clip(); dustSpecks(q, tw, th, 700, '#C8D2FF', 61, 0.22); q.restore();
  neon(q, () => { q.beginPath(); q.roundRect(14, 14, tw - 28, th - 28, 18); }, PAL.cyan, 5);
  // rows: chalk-white neon words, amber numbers with drawn minus bars
  q.textBaseline = 'alphabetic'; q.font = `700 64px ${F}`;
  const rows = [['COLD FLOOR', '3'], ['LONG DAY', '5'], ['THAT THING', '8']];
  rows.forEach(([a, b], i) => { const y = 122 + i * 92; q.textAlign = 'left'; neonText(q, a, 48, y, PAL.cyan, '#F2FCFF');
    q.textAlign = 'right'; neonText(q, b, tw - 48, y, PAL.amber, '#FFF4DE');
    const dw = q.measureText(b).width; neon(q, () => { q.beginPath(); q.moveTo(tw - 48 - dw - 38, y - 23); q.lineTo(tw - 48 - dw - 16, y - 23); }, PAL.amber, 9, '#FFF4DE'); });
  // the sum line
  neon(q, () => { q.beginPath(); q.moveTo(44, 342); q.lineTo(tw - 44, 346); }, PAL.chalk, 6, '#FFFFFF');
  // result: magenta neon stamp
  q.save(); q.translate(tw / 2, 432); q.rotate(-0.03); q.font = `700 86px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle';
  const rw = q.measureText('STAY IN BED').width + 56;
  neon(q, () => { q.beginPath(); q.roundRect(-rw / 2, -56, rw, 112, 18); }, PAL.magenta, 7, '#FFD8F4');
  neonText(q, 'STAY IN BED', 0, 6, PAL.magenta, '#FFE6F8'); q.restore();
  q.restore();
  // the brain: magenta neon outline on a dark fill, cyan glowing eyes, gripping the sign
  q.save(); brainPath(q, bx, by - 40, 150, 104); q.fillStyle = '#120A26'; q.fill(); q.restore();
  neon(q, () => brainPath(q, bx, by - 40, 150, 104), PAL.magenta, 8, '#FFD8F4');
  const curl = (x, y, r, a0, a1) => neon(q, () => { q.beginPath(); q.arc(x, y, r, a0, a1); }, PAL.magenta, 5, '#FFD8F4');
  neon(q, () => { q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 48); }, PAL.magenta, 5, '#FFD8F4');
  curl(bx - 80, by - 92, 26, 3.6, 5.9); curl(bx - 108, by - 40, 20, 4.3, 6.6); curl(bx - 44, by - 52, 18, 3.3, 5.4);
  curl(bx + 80, by - 92, 26, 3.5, 5.8); curl(bx + 108, by - 40, 20, 2.9, 5.1); curl(bx + 44, by - 52, 18, 4.0, 6.1);
  for (const s of [-1, 1]) { q.save(); q.shadowColor = PAL.cyan; q.shadowBlur = 22; q.fillStyle = '#F4FBFF'; q.beginPath(); q.ellipse(bx + s * 36, by + 4, 20, 24, 0, 0, 7); q.fill(); q.restore();
    q.fillStyle = '#0A1030'; q.beginPath(); q.arc(bx + s * 36 + 2, by + 14, 9, 0, 7); q.fill();
    neon(q, () => { q.beginPath(); q.moveTo(bx + s * 60, by - 30); q.lineTo(bx + s * 16, by - 20); }, PAL.cyan, 6, '#F2FCFF'); }
  // stick arms down to the sign's top corners, little round hands
  const tapeTop = (u) => [tx + tw / 2 + (u - 0.5) * tw * Math.cos(tilt), ty + (u - 0.5) * tw * Math.sin(tilt)];
  for (const [u, s] of [[0.12, -1], [0.88, 1]]) { const [hx, hy] = tapeTop(u);
    neon(q, () => { q.beginPath(); q.moveTo(bx + s * 118, by + 30); q.quadraticCurveTo(bx + s * 170, by + 58, hx, hy + 14); }, PAL.magenta, 6, '#FFD8F4');
    q.save(); q.fillStyle = '#120A26'; q.beginPath(); q.arc(hx, hy + 14, 16, 0, 7); q.fill(); q.restore();
    neon(q, () => { q.beginPath(); q.arc(hx, hy + 14, 16, 0, 7); }, PAL.magenta, 5, '#FFD8F4'); }
}

function vignette(q) { const g = q.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,6,0.62)'); q.save(); q.fillStyle = g; q.fillRect(0, 0, W, H); q.restore(); }

// ---------- frames ------------------------------------------------------------------------------------------------
const KEYS = {
  A: { pos: [2.35, 2.95, 1.75], tg: [-0.45, 0.62, -1.45], fov: 40 },
  B: { pos: [-0.12, 2.2, -0.92], tg: [-0.72, 0.80, -2.06], fov: 38, focus: { d: 0, range: 0.9, maxR: 9, haze: 0.30 } },
};
window.FRAMES = ['A', 'B'];
window.renderFrame = async (name) => {
  if (!KEYS[name]) return true;   // shoot.py's wait_for_function calls this with no name: just say ready
  await document.fonts.load('700 60px InkHand'); await document.fonts.ready;
  if (!window.__texFixed) { window.__texFixed = 1; scene.traverse(m => { const u = m.material?.uniforms; if (u?.uMap?.value?.isCanvasTexture) u.uMap.value.needsUpdate = true; }); }
  // clock texture uses the web font: redraw it now the font is loaded
  scene.traverse(m => { const u = m.material?.uniforms; if (u?.uMap?.value?.isCanvasTexture && u.uEmit.value > 0.5) { const t = u.uMap.value; if (t.image.width === 512 && t.image.height === 256) { const c2 = clockTex(); t.image = c2.image; t.needsUpdate = true; } } });
  const K = KEYS[name]; camera.fov = K.fov; camera.position.set(...K.pos); camera.lookAt(...K.tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  const focus = K.focus ? { ...K.focus, d: HEAD.c.distanceTo(camera.position) } : null;
  render3D(focus);
  const c = document.getElementById('c'), q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H);
  q.drawImage(glc, 0, 0, W, H);
  // bloom: the bright parts (chalk lines, eyes, clock, sky) blurred and added back, twice
  renderBright();
  q.save(); q.globalCompositeOperation = 'lighter'; q.filter = 'blur(5px)'; q.globalAlpha = 0.65; q.drawImage(glc, 0, 0, W, H);
  q.filter = 'blur(18px)'; q.globalAlpha = 0.55; q.drawImage(glc, 0, 0, W, H); q.restore();
  const clk = toScreen(CLOCK), head = toScreen(HEAD.c);
  alarmGlow(q, clk, name === 'A' ? 1 : 1.35);
  vignette(q);
  if (name === 'B') tally(q, head);
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.14; q.drawImage(grain(), 0, 0); q.restore();
  window.__last = { clk, head };
};
