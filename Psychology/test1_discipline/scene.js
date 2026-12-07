// Psychology motion test 1 (7 Dec 2026): the locked "Full-Colour Flat" style (STYLE.md) in motion, PRIVATE TEST ONLY.
// Word for word over PsychToons' "Psychology of Discipline" opening (never published). Built from style_lab/stick_flat/stick.js:
// same palette, edge pass, wobble, 2x render, DOF and tally; adds a rig (face states, blinks, reaching arm, curl spring), real
// T-shirt sleeves (STYLE §4 fix 1), wide shots that keep the whole window (fix 2), a timed camera and calm cue timing.
// Was: Ink Stick v4: Full-Colour Flat (style lab round 2, psychology channel, 7 Dec 2026)
// Built from round 1's stick/stick.js: the same screen-space marker edge pass, ink wobble, 2x render and tally tape,
// now over rich flat editorial colour (8-colour palette), a detailed 3D bedroom, and an ownable stick-figure lead:
// an oversized round head with a dark mop and one springy crown curl, a yellow T-shirt, thin ink stick limbs.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;          // every colour below is the raw sRGB value that lands on the page

const W = 1920, H = 1080, SS = +(new URLSearchParams(location.search).get('ss') || 2),   // ?ss=1: the preview (half the drawing)
  RW = W * SS, RH = H * SS;
const PAL = {
  ink: '#22192B',                                // warm plum-black line
  cream: '#F6E9D0', teal: '#4F8188', mustard: '#E9A83A', terra: '#D4633F', wood: '#C98B5A', sage: '#86A97A',
  indigo: '#3E4A8C', tee: '#FFCF3A', skin: '#F6C7A0', hair: '#3A2633', pink: '#F2A1AE',
  accent: '#FF5B2B',                             // the alarm and the result only
  night: [0.80, 0.75, 0.93],                     // the night multiplier: lavender, light enough that the colour still sings
  glow: [1.10, 0.93, 0.76],                      // the alarm's warm pool
  winLight: [0.84, 0.86, 1.02],                  // pre-dawn light through the window
};
const hex = h => new THREE.Color(h);
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- scene -------------------------------------------------------------------------------------------------
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 60);
const GLOWK = { value: 0.3 };                     // the alarm's light pool strength, shared by every material (animated)
const GLOW = v3(0.88, 0.73, -2.18);               // the clock face: centre of the light pool (set from the clock below)
const WIN = { x0: -2.35, x1: -1.35, y0: 1.05, y1: 2.15, z: -2.5 };
const LDIR = v3(0.22, -0.62, 1).normalize();      // window light direction (into the room, down)
const HEAD = { c: v3(-0.25, 0.93, -2.04), r: 0.255 };
const faceN = v3(0.12, 1, 0.85).normalize();       // propped on the pillow: looking up, chin a little toward the chest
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
uniform vec3 uGlow; uniform float uGlowR; uniform float uGlowK; uniform vec3 uGlowCol; uniform vec3 uNight; uniform vec3 uWinLight; uniform vec3 uLdir;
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
  // three flat tones by facing (key from the window side): flat editorial planes, not shading
  float k = dot(n, normalize(vec3(-0.45, 0.85, 0.35)));
  float tone = uTones > 1.5 ? mix(0.84, 1.0, smoothstep(0.1, 0.95, k)) : uTones < 0.5 ? 0.96 : (k > 0.62 ? 1.0 : (k > 0.18 ? 0.90 : 0.80));
  // the alarm's warm light pool: one soft falloff, edge wobbling slightly like a brush
  float d = distance(vW, uGlow) + (vnoise(vW * 5.0) - 0.5) * 0.04;
  float g = pow(1.0 - smoothstep(0.0, uGlowR, d), 1.6);
  vec3 lit = mix(uNight, uGlowCol, g * uGlowK);
  // the window patch (no occluders: placed where nothing stands between)
  if (uShaft > 0.5) { float s = (vW.z - uWinZ) / uLdir.z; vec3 q = vW - s * uLdir;
    float inWin = step(uWin.x, q.x) * step(q.x, uWin.y) * step(uWin.z, q.y) * step(q.y, uWin.w) * step(0.0, s);
    lit = mix(lit, max(lit, uWinLight), inWin * 0.75); }
  vec3 col = base * tone * lit;
  if (uHasFace > 0.5) { vec3 r = vW - uHeadC; float f = dot(r, uFN);
    float hairF = -1.0;
    if (uHair > 0.5) { vec3 dd = normalize(r); float x = dot(dd, uFR), y = dot(dd, uFU), z = dot(dd, uFN);
      // the mop: covers the back and top, a fringe of pointed locks over the forehead
      hairF = y - (0.60 - 0.62 * (1.0 - z) - 0.38 * x * x + 0.085 * abs(sin(atan(x, z) * 5.0 + 0.4)));
      if (hairF > 0.0) col = uHairCol * tone * mix(vec3(1.0), lit, 0.6); }
    if (f > 0.0 && hairF < 0.0) { vec2 fuv = vec2(dot(r, uFR), dot(r, uFU)) / uHeadR * 0.5 + 0.5; vec4 fc = texture2D(uFace, fuv);
      col = mix(col, fc.rgb * mix(vec3(1.0), lit, 0.30), fc.a); }
    if (uHair > 0.5) { float e = abs(hairF) / max(fwidth(hairF), 1e-5); col = mix(col, uInkC, 1.0 - smoothstep(2.6, 3.6, e)); } }
  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
}`;

const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const meshes = [];
const RIG = {};
function wash(color, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uGlow: { value: GLOW }, uGlowK: GLOWK, uGlowR: { value: o.glowR ?? 1.35 }, uGlowCol: { value: new THREE.Vector3(...PAL.glow) },
    uNight: { value: new THREE.Vector3(...PAL.night.map(v => v + (1 - v) * (o.night ?? 0))) },
    uWinLight: { value: new THREE.Vector3(...PAL.winLight) }, uLdir: { value: LDIR }, uWin: { value: new THREE.Vector4(WIN.x0, WIN.x1, WIN.y0, WIN.y1) },
    uWinZ: { value: WIN.z }, uShaft: { value: o.shaft === false ? 0 : 1 }, uFace: { value: o.face || blank }, uHasFace: { value: o.face ? 1 : 0 },
    uHeadC: { value: o.dc ?? HEAD.c }, uHeadR: { value: o.dr ?? HEAD.r }, uFN: { value: o.dn ?? faceN }, uFU: { value: o.du ?? faceUp }, uFR: { value: o.du ? new THREE.Vector3().crossVectors(o.du, o.dn).normalize() : faceRight },
    uHair: { value: o.hair ? 1 : 0 }, uHairCol: { value: hex(PAL.hair) }, uInkC: { value: hex(PAL.ink) },
    uTones: { value: o.tones === false ? 0 : o.tones === 'soft' ? 2 : 1 } } });
}
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.userData.ink = o.ink ?? true; m.userData.idg = o.idg; (o.parent || scene).add(m); meshes.push(m); return m; }
function box(w, h, d, color, pos, o = {}) { return add(new THREE.BoxGeometry(w, h, d), o.mat || wash(color, o), pos, o); }
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const TEXT_TEX = [];                               // canvas textures with lettering: redrawn once the web font is loaded
function textTex(fn) { const t = tex(fn()); TEXT_TEX.push([t, fn]); return t; }

// hand-inked line on a 2D context: slight wobble, round ends
function inkLine(q, pts, lw, color = PAL.ink, seed = 1, wob = 1.2) { const r = rnd(seed); q.save(); q.strokeStyle = color; q.lineWidth = lw; q.lineCap = 'round'; q.lineJoin = 'round';
  q.beginPath(); pts.forEach(([x, y], i) => { const jx = (r() - 0.5) * wob, jy = (r() - 0.5) * wob; i ? q.lineTo(x + jx, y + jy) : q.moveTo(x + jx, y + jy); }); q.stroke(); q.restore(); }

// ---------- textures ----------------------------------------------------------------------------------------------
function floorTex() { const c = canvas(1024, 1024), q = c.getContext('2d'); const r = rnd(7), tones = ['#C98B5A', '#BE7F50', '#D29663'];
  for (let i = 0; i < 8; i++) { let y = -r() * 300; while (y < 1024) { const len = 260 + r() * 340; q.fillStyle = tones[Math.floor(r() * 3)]; q.fillRect(i * 128, y, 128, len);
      inkLine(q, [[i * 128, y], [i * 128 + 128, y]], 4, PAL.ink, 50 + i * 13 + Math.floor(y), 0);
      for (let g = 0; g < 2; g++) { const gy = y + 30 + r() * (len - 60), gx = i * 128 + 18 + r() * 70; inkLine(q, [[gx, gy], [gx + 22 + r() * 22, gy + (r() - 0.5) * 3]], 2.4, '#8E5A3A', 90 + i * 7 + g + Math.floor(y), 0.6); }
      y += len; } }
  for (let i = 0; i <= 8; i++) inkLine(q, [[i * 128, 0], [i * 128, 1024]], 5, PAL.ink, 10 + i, 0);
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3.2, 3.2); return t; }
function wallTex() { const c = canvas(512, 512), q = c.getContext('2d'); q.fillStyle = PAL.teal; q.fillRect(0, 0, 512, 512);
  // wallpaper: a quiet diamond grid of little cream sprigs
  q.fillStyle = 'rgba(214,236,226,0.30)'; q.strokeStyle = 'rgba(214,236,226,0.30)'; q.lineWidth = 3; q.lineCap = 'round';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x = i * 128 + (j % 2) * 64 + 32, y = j * 128 + 40;
    q.beginPath(); q.moveTo(x, y + 18); q.lineTo(x, y - 14); q.stroke(); q.beginPath(); q.ellipse(x - 7, y - 2, 7, 4, -0.6, 0, 7); q.fill(); q.beginPath(); q.ellipse(x + 7, y - 9, 7, 4, 0.6, 0, 7); q.fill(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4.5, 2.2); return t; }
function skyTex() { const c = canvas(512, 512), q = c.getContext('2d');
  const g = q.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#1C2558'); g.addColorStop(0.55, '#33479A'); g.addColorStop(0.85, '#6E7FC8'); g.addColorStop(1, '#9A8FC8');
  q.fillStyle = g; q.fillRect(0, 0, 512, 512);
  q.fillStyle = '#FFF3D6'; const r = rnd(11); for (let i = 0; i < 12; i++) { q.beginPath(); q.arc(r() * 512, r() * 230 + 16, 2 + r() * 2.5, 0, 7); q.fill(); }
  q.fillStyle = '#D9D2BE'; q.beginPath(); q.arc(400, 90, 26, 0, 7); q.fill(); q.fillStyle = '#1F2A60'; q.beginPath(); q.arc(389, 82, 25, 0, 7); q.fill();   // a thin moon
  // rooftops in deep indigo with a few warm lit windows (someone else is up early)
  q.fillStyle = '#1A1838'; q.beginPath(); q.moveTo(0, 512); const roofs = [[0, 400], [70, 400], [70, 360], [150, 360], [150, 330], [190, 300], [230, 330], [230, 385], [300, 385], [300, 420], [360, 420], [360, 350], [420, 350], [420, 395], [512, 395], [512, 512]];
  roofs.forEach(([x, y]) => q.lineTo(x, Math.min(512, y + 55))); q.fill();
  q.fillStyle = '#FFC45A'; [[90, 427], [112, 427], [380, 423], [262, 453]].forEach(([x, y]) => q.fillRect(x, y, 13, 15));
  q.fillStyle = '#5A5F9A'; [[180, 400], [440, 470]].forEach(([x, y]) => q.fillRect(x, y, 13, 15));
  return tex(c); }
function blanketTex() { const c = canvas(1024, 1024), q = c.getContext('2d');
  // duvet: indigo with rows of cream mid-century diamonds and mustard stitches; folded-over sage sheet at the chin (v near 0)
  q.fillStyle = PAL.indigo; q.fillRect(0, 0, 1024, 1024);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 13; i++) { const x = i * 88 + (j % 2) * 44, y = 230 + j * 64;
    if (j % 2) { q.fillStyle = PAL.mustard; q.beginPath(); q.arc(x, y, 6, 0, 7); q.fill(); }
    else { q.fillStyle = '#EADBC0'; q.beginPath(); q.moveTo(x, y - 16); q.lineTo(x + 14, y); q.lineTo(x, y + 16); q.lineTo(x - 14, y); q.closePath(); q.fill(); } }
  q.fillStyle = '#CFE0C2'; q.fillRect(0, 0, 1024, 200);
  q.fillStyle = PAL.terra; for (const y of [140, 168]) q.fillRect(0, y, 1024, 10);
  inkLine(q, [[0, 200], [1024, 200]], 11, PAL.ink, 5, 2);
  const t = tex(c); t.flipY = false; return t; }
function rugTex() { const c = canvas(512, 640), q = c.getContext('2d');
  q.fillStyle = PAL.terra; q.fillRect(0, 0, 512, 640);
  q.strokeStyle = PAL.mustard; q.lineWidth = 26; q.strokeRect(34, 34, 444, 572);
  q.strokeStyle = PAL.cream; q.lineWidth = 6; q.strokeRect(66, 66, 380, 508);
  // a column of nested diamonds down the middle, cream dots in the field
  for (let k = 0; k < 3; k++) { const cy = 170 + k * 150; for (const [s, col] of [[80, PAL.mustard], [56, PAL.cream], [30, PAL.teal]]) {
    q.fillStyle = col; q.beginPath(); q.moveTo(256, cy - s); q.lineTo(256 + s * 1.3, cy); q.lineTo(256, cy + s); q.lineTo(256 - s * 1.3, cy); q.closePath(); q.fill(); } }
  q.fillStyle = PAL.cream; for (let j = 0; j < 9; j++) for (const x of [104, 408]) { q.beginPath(); q.arc(x, 110 + j * 52, 7, 0, 7); q.fill(); }
  return tex(c); }
function curtainTex() { const c = canvas(256, 512), q = c.getContext('2d'); q.fillStyle = PAL.mustard; q.fillRect(0, 0, 256, 512);
  q.fillStyle = '#C98A26'; for (let i = 0; i < 4; i++) q.fillRect(20 + i * 64, 0, 18, 512);
  q.fillStyle = PAL.cream; for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { q.beginPath(); q.arc(50 + i * 64, 30 + j * 64 + (i % 2) * 32, 5, 0, 7); q.fill(); }
  return tex(c); }
// the face, drawn from a state: open 0..1 (0 = asleep), worry 0..1, look [dx, dy] canvas px, mouth 'wavy' | 'soft' | 'smile', bags 0..1
const FACE = { c: canvas(512, 512), key: '' }; FACE.t = tex(FACE.c);
function drawFace(st) {
  const key = JSON.stringify(st, (k, v) => typeof v === 'number' ? Math.round(v * 40) / 40 : v); if (key === FACE.key) return; FACE.key = key;
  const S = 512, q = FACE.c.getContext('2d'); q.clearRect(0, 0, S, S);
  const L = (a, b, k) => a + (b - a) * k, op = st.open, [lx, ly] = st.look || [0, 0];
  q.fillStyle = 'rgba(240,120,128,0.55)'; for (const x of [116, 396]) { q.beginPath(); q.ellipse(x, 336, 46, 30, 0, 0, 7); q.fill(); }
  const eye = (cx, cy, s) => {
    if (op <= 0.06) {                                                                     // asleep: a soft closed lid curve + two lashes
      inkLine(q, [[cx - 50, cy + 4], [cx - 25, cy + 22], [cx, cy + 27], [cx + 25, cy + 22], [cx + 50, cy + 4]], 10, PAL.ink, 20 + s, 0);
      inkLine(q, [[cx + s * 44, cy + 12], [cx + s * 58, cy + 26]], 7, PAL.ink, 22 + s, 0); return; }
    const lidY = cy - 54 + (1 - op) * 118, half = y => 54 * Math.sqrt(Math.max(0, 1 - ((y - cy) / 66) ** 2));
    q.save(); q.beginPath(); q.ellipse(cx, cy, 54, 66, 0, 0, 7); q.fillStyle = '#FFFFFF'; q.fill(); q.clip();
    q.fillStyle = '#5A3A2E'; q.beginPath(); q.arc(cx + s * 2 + lx, cy + 6 + ly, 25, 0, 7); q.fill();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(cx + s * 2 + lx, cy + 6 + ly, 13, 0, 7); q.fill();
    q.fillStyle = '#FFFFFF'; q.beginPath(); q.arc(cx + s * 2 + lx - 8, cy - 3 + ly, 6, 0, 7); q.fill();
    q.fillStyle = PAL.skin; q.fillRect(cx - 70, cy - 90, 140, lidY - (cy - 90));          // the upper lid, down to lidY
    q.restore();
    q.strokeStyle = PAL.ink; q.lineWidth = 11; q.beginPath(); q.ellipse(cx, cy, 54, 66, 0, 0, 7); q.stroke();
    const hw = half(lidY + 2); inkLine(q, [[cx - hw, lidY + 4], [cx - hw * 0.4, lidY - 1], [cx + hw * 0.4, lidY - 1], [cx + hw, lidY + 5]], 6, PAL.ink, 20 + s, 0);
    if (st.bags) { q.globalAlpha = st.bags; inkLine(q, [[cx - 34, cy + 86], [cx, cy + 92], [cx + 34, cy + 86]], 6, '#B9727A', 30 + s, 0); q.globalAlpha = 1; } };
  eye(178, 252, -1); eye(334, 252, 1);
  const w = st.worry;                                                                     // brows: worried (inner ends up) .. calm (level)
  for (const s of [-1, 1]) { const x0 = 256 + s * 30, x1 = 256 + s * 120; q.fillStyle = PAL.hair; q.beginPath();
    const yi = L(158, 136, w), yo = L(160, 184, w);
    q.moveTo(x0, yi); q.quadraticCurveTo((x0 + x1) / 2, L(146, 140, w), x1, yo); q.quadraticCurveTo((x0 + x1) / 2, L(168, 160, w), x0, yi + 26); q.closePath(); q.fill();
    q.strokeStyle = PAL.ink; q.lineWidth = 3; q.stroke(); }
  inkLine(q, [[262, 306], [276, 318], [262, 328]], 8, PAL.ink, 7, 0);
  if (st.mouth === 'wavy') inkLine(q, [[214, 384], [233, 375], [251, 383], [269, 375], [288, 381], [300, 389]], 10, PAL.ink, 6, 0);
  else if (st.mouth === 'smile') inkLine(q, [[220, 374], [240, 388], [262, 393], [284, 387], [300, 372]], 10, PAL.ink, 6, 0);
  else inkLine(q, [[228, 384], [248, 389], [268, 389], [286, 384]], 9, PAL.ink, 6, 0);
  FACE.t.needsUpdate = true; }
drawFace({ open: 0, worry: 0, mouth: 'soft', bags: 0 });
function knuckleTex() { const S = 256, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  for (const x of [84, 128, 172]) { q.strokeStyle = PAL.ink; q.lineWidth = 14; q.lineCap = 'round'; q.beginPath(); q.moveTo(x, 150); q.quadraticCurveTo(x + 4, 200, x, 226); q.stroke(); }
  return tex(c); }
const CLK = { txt: '5:59', ring: false, key: '' };
function clockTex() { const c = canvas(512, 256), q = c.getContext('2d'); q.fillStyle = '#1A1424'; q.fillRect(0, 0, 512, 256);
  q.font = '700 190px InkHand'; q.textAlign = 'center'; q.textBaseline = 'middle';
  if (CLK.ring) { q.shadowColor = PAL.accent; q.shadowBlur = 34; q.fillStyle = PAL.accent; q.fillText(CLK.txt, 256, 140);
    q.shadowBlur = 0; q.fillStyle = '#FFF0C8'; q.fillText(CLK.txt, 256, 140); q.lineWidth = 6; q.strokeStyle = '#FF8A3D'; q.strokeText(CLK.txt, 256, 140); }
  else { q.fillStyle = '#E58A5E'; q.fillText(CLK.txt, 256, 140); }                         // quiet: lit digits, no accent glow
  return c; }
function setClock(txt, ring) { const k = txt + ring; if (k === CLK.key) return; CLK.key = k; CLK.txt = txt; CLK.ring = ring; CLK.tex.image = clockTex(); CLK.tex.needsUpdate = true; }
function phoneTex() { const c = canvas(256, 128), q = c.getContext('2d'); q.fillStyle = '#1E1A33'; q.fillRect(0, 0, 256, 128);
  // dark screen, a small charging battery with a bolt
  q.strokeStyle = '#7FD08A'; q.lineWidth = 6; q.strokeRect(96, 44, 56, 40); q.fillStyle = '#7FD08A'; q.fillRect(152, 56, 8, 16);
  q.beginPath(); q.moveTo(128, 48); q.lineTo(114, 66); q.lineTo(126, 66); q.lineTo(120, 80); q.lineTo(138, 60); q.lineTo(126, 60); q.closePath(); q.fill();
  return tex(c); }
function pinboardTex() { const c = canvas(512, 384), q = c.getContext('2d'); q.fillStyle = '#C9955E'; q.fillRect(0, 0, 512, 384);
  const r = rnd(5); q.fillStyle = 'rgba(120,70,40,0.35)'; for (let i = 0; i < 260; i++) { q.fillRect(r() * 512, r() * 384, 3, 3); }
  const note = (x, y, w, h, col, rot, text, tcol, fs) => { q.save(); q.translate(x, y); q.rotate(rot);
    q.fillStyle = 'rgba(40,20,30,0.25)'; q.fillRect(-w / 2 + 6, -h / 2 + 7, w, h); q.fillStyle = col; q.fillRect(-w / 2, -h / 2, w, h);
    q.strokeStyle = PAL.ink; q.lineWidth = 4; q.strokeRect(-w / 2, -h / 2, w, h);
    if (text) { q.fillStyle = tcol; q.font = `700 ${fs}px InkHand`; q.textAlign = 'center'; q.textBaseline = 'middle'; text.split('|').forEach((t, i, a) => q.fillText(t, 0, (i - (a.length - 1) / 2) * fs * 1.05)); }
    q.fillStyle = PAL.accent; q.beginPath(); q.arc(0, -h / 2 + 12, 8, 0, 7); q.fill(); q.restore(); };
  note(110, 110, 150, 140, PAL.mustard, -0.08, 'DAY 1|!!', PAL.ink, 44);
  note(300, 96, 130, 120, PAL.pink, 0.06, 'GYM?', PAL.ink, 40);
  note(430, 200, 120, 150, '#F7F0E0', -0.05, null);
  q.save(); q.translate(430, 196); q.rotate(-0.05); q.fillStyle = '#7DA9C9'; q.fillRect(-46, -54, 92, 80); q.fillStyle = PAL.sage; q.beginPath(); q.moveTo(-46, 26); q.lineTo(-10, -20); q.lineTo(20, 10); q.lineTo(46, -8); q.lineTo(46, 26); q.fill(); q.restore();
  note(200, 280, 170, 120, PAL.sage, 0.04, 'START|MONDAY', PAL.ink, 36);
  note(370, 318, 110, 90, PAL.cream, -0.1, null);
  inkLine(q, [[340, 300], [400, 302]], 5, PAL.ink, 3, 1); inkLine(q, [[340, 322], [390, 324]], 5, PAL.ink, 4, 1);
  if (PIN.p > 0) { q.save(); q.translate(230, 175); q.rotate(-0.09); q.scale(PIN.p, PIN.p); q.translate(-230, -175); note(230, 175, 250, 165, PAL.cream, 0, 'LATER', '#C8402A', 78); q.restore(); }
  return c; }
const PIN = { p: 0, key: -1 };
function setPin(p) { const k = Math.round(p * 60); if (k === PIN.key) return; PIN.key = k; PIN.p = p; PIN.tex.image = pinboardTex(); PIN.tex.needsUpdate = true; }
function shadowTex() { const c = canvas(256, 256), q = c.getContext('2d');
  const g = q.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(34,22,48,0.62)'); g.addColorStop(0.62, 'rgba(34,22,48,0.55)'); g.addColorStop(1, 'rgba(34,22,48,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); }

// ---------- room --------------------------------------------------------------------------------------------------
function buildRoom() {
  const FX0 = -2.7, FX1 = 3.2, FZ0 = -2.5, FZ1 = 3.4, WH = 3.4;   // test 1: taller walls so the wide shots never show the wall's top edge
  add(new THREE.PlaneGeometry(FX1 - FX0, FZ1 - FZ0), wash('#FFFFFF', { map: floorTex() }), [(FX0 + FX1) / 2, 0, (FZ0 + FZ1) / 2], { rot: [-Math.PI / 2, 0, 0] });
  const wt = wallTex();
  box(FX1 - FX0 + 0.3, WH, 0.15, '#FFFFFF', [(FX0 + FX1) / 2, WH / 2, FZ0 - 0.075], { map: wt });                 // back wall
  box(0.15, WH, FZ1 - FZ0, '#FFFFFF', [FX0 - 0.075, WH / 2, (FZ0 + FZ1) / 2], { map: wt });                       // left wall
  box(FX1 - FX0, 0.12, 0.03, PAL.cream, [(FX0 + FX1) / 2, 0.06, FZ0 + 0.015]);                                    // skirting
  box(0.03, 0.12, FZ1 - FZ0, PAL.cream, [FX0 + 0.015, 0.06, (FZ0 + FZ1) / 2]);
  // window: sky, cream frame, sill, cross bars, mustard curtains on a rod
  const wx = (WIN.x0 + WIN.x1) / 2, wy = (WIN.y0 + WIN.y1) / 2, ww = WIN.x1 - WIN.x0, wh = WIN.y1 - WIN.y0;
  add(new THREE.PlaneGeometry(ww, wh), wash('#FFFFFF', { map: skyTex(), emit: true }), [wx, wy, WIN.z + 0.004]);
  const fw = 0.07, fd = 0.06, fz = WIN.z + fd / 2;
  box(ww + 2 * fw, fw, fd, PAL.cream, [wx, WIN.y1 + fw / 2, fz]); box(ww + 2 * fw, fw, fd, PAL.cream, [wx, WIN.y0 - fw / 2, fz]);
  box(fw, wh, fd, PAL.cream, [WIN.x0 - fw / 2, wy, fz]); box(fw, wh, fd, PAL.cream, [WIN.x1 + fw / 2, wy, fz]);
  box(0.035, wh, 0.03, PAL.cream, [wx, wy, WIN.z + 0.02]); box(ww, 0.035, 0.03, PAL.cream, [wx, wy + 0.08, WIN.z + 0.02]);
  box(ww + 0.3, 0.05, 0.16, PAL.cream, [wx, WIN.y0 - fw - 0.025, WIN.z + 0.08]);
  const rod = add(new THREE.CylinderGeometry(0.018, 0.018, ww + 0.75, 12), wash(PAL.wood), [wx, WIN.y1 + 0.17, WIN.z + 0.12], { rot: [0, 0, Math.PI / 2] });
  const ct = curtainTex();
  for (const x of [WIN.x0 - 0.17, WIN.x1 + 0.17]) box(0.3, 1.45, 0.05, '#FFFFFF', [x, WIN.y1 + 0.15 - 0.725, WIN.z + 0.12], { map: ct });
  // pin board above the nightstand: cork in a wood frame, notes about the thing he keeps meaning to start
  box(0.70, 0.54, 0.035, PAL.wood, [1.45, 1.58, FZ0 + 0.018]);
  add(new THREE.PlaneGeometry(0.62, 0.465), wash('#FFFFFF', { map: (PIN.tex = textTex(pinboardTex)) }), [1.45, 1.58, FZ0 + 0.037]);
  // bookshelf against the left wall
  const bx = FX0 + 0.17, bz0 = -1.05, bz1 = -0.15, bh = 1.10, bd = 0.32, bzc = (bz0 + bz1) / 2;
  box(bd, 0.04, bz1 - bz0, PAL.wood, [bx, bh, bzc]); box(bd, 0.06, bz1 - bz0, PAL.wood, [bx, 0.03, bzc]);
  box(bd, 0.03, bz1 - bz0 - 0.06, PAL.wood, [bx, 0.38, bzc]); box(bd, 0.03, bz1 - bz0 - 0.06, PAL.wood, [bx, 0.74, bzc]);
  for (const z of [bz0 + 0.015, bz1 - 0.015]) box(bd, bh, 0.03, PAL.wood, [bx, bh / 2, z]);
  const bookCols = [PAL.terra, PAL.mustard, PAL.sage, PAL.cream, PAL.indigo, PAL.pink, PAL.teal], r = rnd(31);
  for (const sy of [0.06, 0.395, 0.755]) { let z = bz0 + 0.04; while (z < bz1 - 0.12) { const t = 0.04 + r() * 0.04, h = 0.20 + r() * 0.1;
      box(0.22, h, t - 0.004, bookCols[Math.floor(r() * bookCols.length)], [bx + 0.03, sy + h / 2, z + t / 2]); z += t; if (r() < 0.12) z += 0.08; } }
  // on top: a mug and a little stack
  add(new THREE.CylinderGeometry(0.045, 0.04, 0.10, 20), wash(PAL.terra, { smooth: true }), [bx + 0.02, bh + 0.07, bz1 - 0.18]);
  box(0.2, 0.04, 0.26, PAL.sage, [bx, bh + 0.04, bz0 + 0.22]); box(0.18, 0.035, 0.22, PAL.mustard, [bx, bh + 0.0775, bz0 + 0.22], { rot: [0, 0.15, 0] });
  // snake plant in a terracotta pot, in the corner by the window
  const px = -2.35, pz = -1.45;
  add(new THREE.CylinderGeometry(0.15, 0.115, 0.30, 24), wash(PAL.terra, { smooth: true }), [px, 0.15, pz]);
  add(new THREE.CylinderGeometry(0.135, 0.135, 0.01, 24), wash('#5A3A2E'), [px, 0.295, pz]);
  const lr = rnd(9);
  // a fan of flat blades, broad side to the room (edge-on blades turn into pure ink)
  for (let i = 0; i < 9; i++) { const t = i / 8 * 2 - 1, h = 0.62 - 0.26 * t * t + (lr() - 0.5) * 0.08, lean = t * 0.55, dz = (lr() - 0.5) * 0.08;
    const sh = new THREE.Shape(), w = 0.07; sh.moveTo(-w * 0.6, 0); sh.bezierCurveTo(-w * 1.3, h * 0.45, -w * 0.5, h * 0.8, 0, h); sh.bezierCurveTo(w * 0.5, h * 0.8, w * 1.3, h * 0.45, w * 0.6, 0); sh.closePath();
    const leaf = add(new THREE.ShapeGeometry(sh, 16), wash(i % 3 === 0 ? '#A3CF84' : i % 3 === 1 ? '#76AD63' : '#5A9A5C', { side: THREE.DoubleSide, tones: false }), [0, 0, 0]);
    leaf.position.set(px + 0.82 * t * 0.07 - 0.57 * dz, 0.29, pz - 0.57 * t * 0.07 + 0.82 * dz - (i % 2) * 0.03);
    leaf.quaternion.setFromUnitVectors(v3(0, 1, 0), v3(0.82 * lean, 1, -0.57 * lean).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), 0.608)); }
  // rug beside the bed, slippers on it
  box(1.25, 0.014, 1.55, '#FFFFFF', [1.25, 0.007, -0.75], { map: rugTex() });
  // slippers: a cream sole with a sage toe cap (the opening shows the insole)
  for (const [x, z, ry] of [[0.95, -1.0, Math.PI + 0.35], [1.17, -0.92, Math.PI + 0.12]]) { const g = new THREE.Group(); g.position.set(x, 0.014, z); g.rotation.y = ry; scene.add(g);
    add(new THREE.CapsuleGeometry(0.058, 0.16, 6, 20), wash('#F2B8A6', { smooth: true }), [0, 0.006, 0], { parent: g, rot: [Math.PI / 2, 0, 0], scale: [1, 1, 0.2] });
    add(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), wash(PAL.sage, { smooth: true }), [0, 0.008, 0.045], { parent: g, scale: [0.062, 0.042, 0.10] }); }
}

// ---------- bed, nightstand, clock, phone, lamp ---------------------------------------------------------------------
const BED = { cx: -0.25, x0: -1.00, x1: 0.50, z0: -2.42, z1: -0.30, top: 0.56 };
function buildBed() {
  const { cx, x0, x1, z0, z1 } = BED, bw = x1 - x0, bl = z1 - z0;
  box(bw + 0.14, 1.12, 0.08, PAL.wood, [cx, 0.56, -2.45]);                          // headboard
  box(bw - 0.2, 0.36, 0.02, PAL.mustard, [cx, 0.86, -2.40]);                         // upholstered panel
  box(bw + 0.22, 0.06, 0.12, '#A86E45', [cx, 1.14, -2.45]);                          // cap
  box(bw + 0.10, 0.22, bl + 0.06, PAL.wood, [cx, 0.25, (z0 + z1) / 2 + 0.03]);       // frame
  for (const [x, z] of [[x0 + 0.03, z1 + 0.02], [x1 - 0.03, z1 + 0.02]]) box(0.08, 0.14, 0.08, '#A86E45', [x, 0.07, z]);
  box(bw, 0.20, bl, PAL.cream, [cx, 0.46, (z0 + z1) / 2]);                           // mattress
  const pg = new THREE.SphereGeometry(1, 64, 32), pp = pg.attributes.position;       // pillow: squircle in plan, soft in section
  for (let i = 0; i < pp.count; i++) { const sq = v => Math.sign(v) * Math.abs(v) ** 0.38; pp.setX(i, sq(pp.getX(i))); pp.setZ(i, sq(pp.getZ(i))); pp.setY(i, pp.getY(i) * (0.55 + 0.45 * (1 - Math.max(Math.abs(pp.getX(i)), Math.abs(pp.getZ(i))) ** 6))); }
  pg.computeVertexNormals();
  add(pg, wash('#CFE0C2', { smooth: true, night: 0.35, tones: 'soft' }), [cx, 0.615, -2.17], { scale: [0.48, 0.13, 0.22] });
  buildBlanket();
}
function buildBlanket() {
  const { cx, x0, x1 } = BED, top = 0.585, half = (x1 - x0) / 2 + 0.05, drop = 0.30, zH = -1.56, zF = BED.z1 + 0.04;
  const L = zF - zH, NU = 120, NV = 120, Su = half + drop, Sv = L + drop;
  const G = (v, w) => Math.exp(-(v * v) / (2 * w * w));
  const bump = (x, z) => { const lx = x - cx;          // soft gaussians: no creases for the edge pass to ink
    const torso = 0.115 * G(lx, 0.19) * G(z + 1.42, 0.24);
    const legs = 0.045 * (G(lx - 0.09, 0.07) + G(lx + 0.09, 0.07)) * G(z + 0.85, 0.30);
    const feet = 0.055 * (G(lx - 0.11, 0.06) + G(lx + 0.11, 0.06)) * G(z + 0.50, 0.06);
    const chin = 0.02 * G(z - zH, 0.06) * G(lx, 0.22);
    return torso + legs + feet + chin; };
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
  add(g, wash('#FFFFFF', { map: blanketTex(), smooth: true, tones: 'soft', side: THREE.DoubleSide }), [0, 0, 0]);
  BLANKET_Y = (x, z) => top + bump(x, z);
}
let BLANKET_Y = null;
const CLOCK = new THREE.Vector3();
function buildNightstand() {
  const x = 0.98, z = -2.22, w = 0.56, d = 0.46, h = 0.58, T = h + 0.04;
  box(w, h, d, PAL.sage, [x, h / 2, z]);
  box(w + 0.05, 0.04, d + 0.04, PAL.wood, [x, h + 0.02, z]);
  box(w - 0.08, 0.20, 0.02, '#9DBC90', [x, h - 0.17, z + d / 2 + 0.01]);
  add(new THREE.SphereGeometry(0.024, 16, 10), wash(PAL.mustard, { smooth: true }), [x, h - 0.17, z + d / 2 + 0.035]);
  // the alarm clock: cream body + glowing face, turned toward the bed and the room
  const g = new THREE.Group(); g.position.set(x - 0.10, T, z + 0.04); g.rotation.y = 0.32; scene.add(g); RIG.clockG = g;
  box(0.30, 0.15, 0.11, PAL.cream, [0, 0.075 + 0.012, 0], { parent: g });
  box(0.04, 0.012, 0.08, PAL.terra, [-0.10, 0.006, 0], { parent: g }); box(0.04, 0.012, 0.08, PAL.terra, [0.10, 0.006, 0], { parent: g });
  add(new THREE.PlaneGeometry(0.26, 0.115), wash('#FFFFFF', { map: (CLK.tex = textTex(clockTex)), emit: true }), [0, 0.087, 0.0555], { parent: g });
  g.updateMatrixWorld(true); CLOCK.copy(v3(0, 0.087, 0.06).applyMatrix4(g.matrixWorld)); GLOW.copy(CLOCK);
  // the phone, face up, charging: cable runs off the back edge
  const ph = add(new THREE.BoxGeometry(0.16, 0.012, 0.08), wash('#2A2342'), [x + 0.15, T + 0.006, z + 0.12], { rot: [0, -0.18, 0] });
  add(new THREE.PlaneGeometry(0.14, 0.065), wash('#FFFFFF', { map: phoneTex(), emit: true }), [x + 0.15, T + 0.0125, z + 0.12], { rot: [-Math.PI / 2, 0, -0.18] });
  const cab = new THREE.CatmullRomCurve3([v3(x + 0.235, T + 0.006, z + 0.11), v3(x + 0.27, T + 0.006, z + 0.085), v3(x + 0.296, T - 0.012, z + 0.06), v3(x + 0.30, T - 0.12, z + 0.04), v3(x + 0.30, 0.30, z), v3(x + 0.30, 0.10, z - 0.10), v3(x + 0.30, 0.008, z - 0.18), v3(x + 0.30, 0.008, z - 0.215)]);
  add(new THREE.TubeGeometry(cab, 60, 0.006, 8), wash(PAL.cream, { smooth: true }), [0, 0, 0]);
  // table lamp (off) at the back
  add(new THREE.CylinderGeometry(0.065, 0.075, 0.03, 24), wash(PAL.wood, { smooth: true }), [x + 0.15, T + 0.015, z - 0.11]);
  add(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 12), wash(PAL.cream, { smooth: true }), [x + 0.15, T + 0.15, z - 0.11]);
  add(new THREE.CylinderGeometry(0.085, 0.13, 0.17, 32, 1), wash(PAL.terra, { smooth: true }), [x + 0.15, T + 0.32, z - 0.11]);
}

// ---------- the sleeper ---------------------------------------------------------------------------------------------
function segMesh(r, mat, o = {}) { const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r1 ?? r, r, 1, 28), mat); m.userData.ink = !!o.inked; m.userData.idg = o.idg; scene.add(m); meshes.push(m); return m; }
function place(m, a, b) { const d = new THREE.Vector3().subVectors(b, a), L = Math.max(1e-4, d.length()); m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(v3(0, 1, 0), d.divideScalar(L)); m.scale.set(1, L, 1); }
// a sleeve is a flattened tapered tube: its flat side faces up (the body lies on its back), so it reads as cloth, not a pipe
function placeFlat(m, a, b, flat) { const d = b.clone().sub(a), L = Math.max(1e-4, d.length()); d.divideScalar(L);
  let z = v3(0, 1, 0).addScaledVector(d, -d.y); if (z.lengthSq() < 1e-6) z = v3(0, 0, 1); z.normalize();
  m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(d, z), d, z)); m.scale.set(1, L, flat); }
const CLOCK_TOP = v3(0.865, 0.835, -2.19);          // where the reaching hand lands (top of the clock body)
function buildSleeper() {
  const cx = HEAD.c.x;
  add(new THREE.SphereGeometry(HEAD.r, 96, 48), wash(PAL.skin, { smooth: true, face: FACE.t, hair: true, night: 0.9 }), HEAD.c.toArray());
  // the signature curl, built around its root so it can spring (rotates about faceRight)
  const root = HEAD.c.clone().addScaledVector(faceUp.clone().multiplyScalar(0.8).addScaledVector(faceN, 0.6).normalize(), HEAD.r * 0.92);
  const curve = new THREE.CatmullRomCurve3([[0, -0.03, 0.01], [0.0, 0.05, 0.0], [0.03, 0.12, -0.01], [0.08, 0.16, -0.01], [0.13, 0.14, -0.005], [0.14, 0.09, 0.0], [0.10, 0.065, 0.0], [0.075, 0.09, 0.0]].map(([a, b, c]) => v3(a, b, c)));
  const TS = 80, RS = 12, tg = new THREE.TubeGeometry(curve, TS, 0.03, RS), tp = tg.attributes.position;
  for (let j = 0; j <= TS; j++) { const c = curve.getPointAt(j / TS), sc = 1 - 0.72 * (j / TS); for (let k = 0; k <= RS; k++) { const i = j * (RS + 1) + k;
    tp.setXYZ(i, c.x + (tp.getX(i) - c.x) * sc, c.y + (tp.getY(i) - c.y) * sc, c.z + (tp.getZ(i) - c.z) * sc); } }
  tg.computeVertexNormals();
  RIG.curl = add(tg, wash(PAL.hair, { smooth: true, night: 0.5 }), root.toArray());
  // the T-shirt (STYLE §4 fix, 7 Dec): body + real short sleeves that hang from the shoulder along the body, a mustard crew neck and
  // mustard hem bands (the band's own id gives the hem its ink line); the stick arm comes out of the sleeve opening
  const teeO = { smooth: true, night: 0.55, tones: 'soft' };
  add(new THREE.CapsuleGeometry(0.165, 0.32, 8, 24), wash(PAL.tee, teeO), [cx, 0.585, -1.53], { rot: [-Math.PI / 2, 0, 0], scale: [1.08, 1, 0.58], idg: 'tee' });
  const ink = wash(PAL.ink, { emit: true });
  const n0 = v3(cx, 0.66, -1.80), n1 = HEAD.c.clone().add(v3(0, -0.17, 0.13)), nd = n1.clone().sub(n0).normalize();
  place(segMesh(0.018, ink), n0, n1);
  const collar = add(new THREE.TorusGeometry(0.048, 0.012, 12, 36), wash(PAL.mustard, teeO), n0.clone().addScaledVector(nd, 0.022).toArray(), { idg: 'collar' });
  collar.quaternion.setFromUnitVectors(v3(0, 0, 1), nd);
  RIG.arms = [-1, 1].map(s => {
    const rest = v3(cx + s * 0.11, BLANKET_Y(cx + s * 0.11, -1.565) + 0.03, -1.585), HP = rest.clone();
    const A = { s, rest, HP, SH: v3(cx + s * 0.10, 0.632, -1.78),
      sleeve: segMesh(0.088, wash(PAL.tee, teeO), { r1: 0.066, inked: true, idg: 'tee' }),
      hem: segMesh(0.069, wash(PAL.mustard, teeO), { r1: 0.071, inked: true, idg: 'hem' + s }),
      up: segMesh(0.015, ink), lo: segMesh(0.015, ink), elb: add(new THREE.SphereGeometry(0.015, 12, 8), ink, [0, 0, 0], { ink: false }) };
    A.hand = add(new THREE.SphereGeometry(0.048, 24, 14), wash(PAL.skin, { smooth: true, night: 0.78, face: knuckleTex(), dc: HP, dr: 0.048, dn: v3(0, 0.75, 0.66).normalize(), du: v3(0, 0.66, -0.75).normalize() }), HP.toArray());
    return A; });
  RIG.arms.forEach(A => poseArm(A, 0, 0));
}
// reach 0..1 (rest -> clock top, along an arc), press 0..1 (a small push down on the clock)
function poseArm(A, reach, press) {
  const { s, SH, rest } = A, T = CLOCK_TOP.clone().add(v3(0, -0.025 * press, 0));
  const ctrl = rest.clone().lerp(T, 0.5).add(v3(0, 0.38, 0.08)), u = reach;
  const hand = reach > 0 ? rest.clone().multiplyScalar((1 - u) ** 2).addScaledVector(ctrl, 2 * u * (1 - u)).addScaledVector(T, u * u) : rest.clone();
  const restDir = v3(s * 0.55, -0.16, 0.82).normalize(), toHand = hand.clone().sub(SH).normalize();
  const dir = restDir.clone().lerp(toHand.add(v3(0, 0.25, 0)).normalize(), Math.min(1, reach * 1.6)).normalize();
  const E = SH.clone().addScaledVector(dir, 0.14);
  placeFlat(A.sleeve, SH, E, 0.58); placeFlat(A.hem, E.clone().addScaledVector(dir, -0.024), E.clone().addScaledVector(dir, 0.004), 0.58);
  const a0 = E.clone().addScaledVector(dir, -0.02), bend = 0.04 + 0.16 * Math.sin(Math.PI * Math.min(1, reach));
  const elbow = a0.clone().lerp(hand, 0.5).add(v3(s * 0.03 * (1 - reach), bend, 0));
  place(A.up, a0, elbow); place(A.lo, elbow, hand); A.elb.position.copy(elbow); A.HP.copy(hand); A.hand.position.copy(hand); }
const SHADOWS = [];
function contactShadow(x, z, sx, sz, ry = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), new THREE.MeshBasicMaterial({ map: SHT, transparent: true, depthWrite: false }));
  m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(x, 0.016, z); m.userData.ink = false; scene.add(m); SHADOWS.push(m); }
const SHT = shadowTex();

buildRoom(); buildBed(); buildNightstand(); buildSleeper();
contactShadow(BED.cx, (BED.z0 + BED.z1) / 2 + 0.08, 1.85, 2.45); contactShadow(0.98, -2.15, 0.85, 0.72);
contactShadow(-2.45, -0.6, 0.55, 1.15); contactShadow(-2.35, -1.45, 0.45, 0.45);

// ---------- renderer + passes (round 1's, unchanged in idea) -----------------------------------------------------------
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const inkRT = new THREE.WebGLRenderTarget(RW, RH);
const IDG = {}; meshes.forEach((m, i) => { const k = m.userData.idg ? (IDG[m.userData.idg] ??= i + 1) : i + 1; m.userData.idMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, ((k * 53) % 239) / 255), side: m.material.side }); m.userData.mat = m.material; });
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
  void main(){ float c0 = coc(vUv); vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.0;
    if (uMaxR > 0.0) { for (int i = 1; i < 64; i++) { float fi = float(i); float r = sqrt(fi / 64.0) * uMaxR; float a = fi * 2.39996;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r / uRes; float cs = coc(uv) * uMaxR; float w = clamp(min(cs, c0 * uMaxR) - r + 1.0, 0.0, 1.0);
      acc += texture2D(tC, uv).rgb * w; wsum += w; } }
    vec3 col = acc / wsum; col = mix(col, uHaze, c0 * uHazeK); gl_FragColor = vec4(col, 1.0); }` });

function render3D(focus) {
  SHADOWS.forEach(s => s.visible = true);
  R.setRenderTarget(colorRT); R.setClearColor(hex(PAL.teal)); R.clear(); R.render(scene, camera);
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
  for (let i = 0; i < W * H; i++) { const v = 128 + (r() - 0.5) * 30; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); return (GRAIN = c); }

function alarmGlow(q, [x, y], s = 1, arcs = true) {   // soft warm halo + vibration marks
  q.save(); q.globalCompositeOperation = 'screen';
  q.translate(x, y); q.scale(1.25, 1); { const R = 170 * s, g = q.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, 'rgba(255,130,55,0.80)'); g.addColorStop(0.25, 'rgba(255,115,45,0.42)'); g.addColorStop(0.7, 'rgba(255,100,40,0.08)'); g.addColorStop(1, 'rgba(255,100,40,0)');
    q.fillStyle = g; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); }
  q.restore();
  q.save(); q.lineCap = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = 6 * s;
  if (arcs) for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { const rr = (62 + k * 20) * s; q.beginPath();
    const a0 = side < 0 ? Math.PI - 0.38 : -0.38, a1 = side < 0 ? Math.PI + 0.38 : 0.38; q.arc(x, y - 6 * s, rr, a0, a1); q.stroke(); }
  q.restore();
}

function brainPath(q, cx, cy, w, h) {   // lumpy brain outline from bumps on an ellipse
  q.beginPath(); const N = 11;
  for (let i = 0; i <= N; i++) { const a0 = Math.PI + i / N * Math.PI * 2; const x = cx + Math.cos(a0) * w, y = cy + Math.sin(a0) * h * (Math.sin(a0) > 0 ? 0.82 : 1);
    if (i === 0) q.moveTo(x, y); else { const am = Math.PI + (i - 0.5) / N * Math.PI * 2, bx = cx + Math.cos(am) * w * 1.16, by = cy + Math.sin(am) * h * 1.16 * (Math.sin(am) > 0 ? 0.82 : 1); q.quadraticCurveTo(bx, by, x, y); } }
  q.closePath(); }

// ---------- calm timing (Billion Counter kit_b/calm.js, numbers copied: 0.55 s pops with a 7 % overshoot, 0.45 s fades) ------------
// v2: back-out pop, ~10 % overshoot (v1 was calm.js's 0.55 s / 7 %)
const calmPop = p => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.70158 * Math.pow(p - 1, 3) + 1.70158 * Math.pow(p - 1, 2);
const POP = 0.32, FADE = 0.25;   // v2: snappy (v1 0.55 / 0.45)
const clamp01 = x => Math.min(1, Math.max(0, x));
const lin = (t, a, b) => b <= a ? (t >= a ? 1 : 0) : clamp01((t - a) / (b - a));   // a == b: a hard cut
const ease = x => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };       // smootherstep: soft start and end
const pop = (t, t0, d = POP) => calmPop((t - t0) / d);
const fadeOut = (t, t1) => 1 - ease(lin(t, t1, t1 + FADE));
const norm = w => w.toLowerCase().replace(/[^a-z0-9']/g, '');
const at = (line, word, n = 0) => { const m = window.WORDS.filter(w => w.line === line && norm(w.w) === word); if (!m[n]) throw new Error(`no word ${line}:${word}`); return m[n].t0; };
const F = 'InkHand, "Comic Neue", sans-serif';

// ---------- the word times every visual hangs on (voice/words.json -> timing.js) -------------------------------------------------
const T = {
  forty1: at('L01', '40'), day: at('L01', 'day'), thought: at('L04', 'thought'), alarm: at('L02', 'alarm'), open: at('L03', 'open'), brain: at('L04', 'brain'), run: at('L04', 'run'),
  cold: at('L05', 'cold'), long: at('L05', 'long'), thing: at('L05', 'that'), decision: at('L06', 'decision'),
  reaches: at('L07', 'reaches'), quiet: at('L08', 'quiet'), tell: at('L09', 'tell'), later: at('L09', 'later'),
  forty2: at('L10', '40'), asleep: at('L10', 'asleep'), lost: at('L10', 'lost'), end: window.WORDS[window.WORDS.length - 1].t1,
};
T.press = T.quiet - 0.6;                      // the hand lands on the clock just before "quiet"; the glow is gone by the word
window.END = +(T.end + 0.9).toFixed(2);

// ---------- cues --------------------------------------------------------------------------------------------------------------------
// the brain bookkeeper at (bx, by) = his eye line; hands = two screen points his stick arms reach; mood 'focus' | 'smug'
function drawBrain(q, bx, by, hands, mood = 'focus') {
  const curl = (x, y, r, a0, a1, w = 7) => { q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, r, a0, a1); q.stroke(); };
  q.save(); q.lineJoin = 'round';
  q.save(); q.translate(bx + 150, by - 120); q.rotate(0.75); q.strokeStyle = PAL.ink; q.lineWidth = 6;                 // the pencil behind him
  q.fillStyle = PAL.tee; q.beginPath(); q.rect(-14, -70, 28, 120); q.fill(); q.stroke();
  q.fillStyle = PAL.pink; q.beginPath(); q.rect(-14, -96, 28, 26); q.fill(); q.stroke();
  q.fillStyle = '#F3D2A8'; q.beginPath(); q.moveTo(-14, 50); q.lineTo(14, 50); q.lineTo(0, 86); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(-5, 74); q.lineTo(5, 74); q.lineTo(0, 86); q.closePath(); q.fill(); q.restore();
  brainPath(q, bx, by - 40, 150, 104); q.fillStyle = PAL.pink; q.fill(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.stroke();
  q.strokeStyle = '#B8566E'; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 62); q.stroke();
  curl(bx - 84, by - 100, 24, 3.6, 5.9); curl(bx - 112, by - 50, 18, 4.3, 6.6); curl(bx + 84, by - 100, 24, 3.5, 5.8); curl(bx + 112, by - 50, 18, 2.9, 5.1);
  curl(bx - 52, by - 46, 16, 3.4, 5.6); curl(bx + 52, by - 46, 16, 3.8, 6.0);
  if (mood === 'smug') for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, by - 8], [bx + s * 16, by + 2]], 8, PAL.ink, 70 + s, 0);   // brows down to the middle: pleased with himself
  else for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, by - 2], [bx + s * 16, by - 2]], 8, PAL.ink, 70 + s, 0);
  q.strokeStyle = PAL.ink; for (const s of [-1, 1]) { q.fillStyle = '#FFFFFF'; q.lineWidth = 6; q.beginPath(); q.ellipse(bx + s * 36, by + 24, 20, 22, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(bx + s * 36 + 2, by + 32, 9, 0, 7); q.fill();
    if (mood === 'smug') { q.fillStyle = PAL.pink; q.fillRect(bx + s * 36 - 22, by, 44, 18); inkLine(q, [[bx + s * 36 - 20, by + 18], [bx + s * 36 + 20, by + 18]], 6, PAL.ink, 75 + s, 0); } }
  if (mood === 'smug') inkLine(q, [[bx - 22, by + 58], [bx, by + 66], [bx + 24, by + 56]], 7, PAL.ink, 77, 0);
  for (const [[hx, hy], s] of [[hands[0], -1], [hands[1], 1]]) { inkLine(q, [[bx + s * 118, by + 30], [bx + s * 170, by + 58], [hx, hy]], 8, PAL.ink, 80 + s, 0);
    q.fillStyle = PAL.pink; q.lineWidth = 6; q.strokeStyle = PAL.ink; q.beginPath(); q.arc(hx, hy, 17, 0, 7); q.fill(); q.stroke(); }
  q.restore(); }

// the tally: st = { k (brain + header pop scale), unroll 0..1, rows [k, k, k], stamp k, a (alpha) }
function tally(q, head, st) {
  const tx = 250, ty = 250, tw = 560, th = 520, tilt = -0.035 + (st.wob || 0), bx = 540, by = 200;
  if (st.k <= 0 || st.a <= 0) return;
  q.save(); q.globalAlpha = st.a;
  // thought dots, head -> brain (they arrive with him)
  const to = [bx + 175, by - 20], dl = Math.hypot(to[0] - head[0], to[1] - head[1]), ux = (to[0] - head[0]) / dl, uy = (to[1] - head[1]) / dl;
  [[0.42, 12], [0.56, 17], [0.70, 23]].forEach(([tt, r], i) => { const k = clamp01(st.k * 1.2 - i * 0.12); if (k <= 0) return;
    q.fillStyle = PAL.cream; q.strokeStyle = PAL.ink; q.lineWidth = 6; q.beginPath(); q.arc(head[0] + ux * dl * tt, head[1] + uy * dl * tt, r * k, 0, 7); q.fill(); q.stroke(); });
  q.translate(bx, by - 40); q.scale(st.k, st.k); q.translate(-bx, -(by - 40));                      // the pop grows from the brain
  q.save(); q.translate(tx + tw / 2, ty); q.rotate(tilt); q.translate(-tw / 2, 0);
  const shown = 60 + (th + 20 - 60) * ease(st.unroll);                                              // rolled: only the header strip
  q.save(); q.beginPath(); q.rect(-30, -30, tw + 70, shown + 30); q.clip();
  const torn = []; for (let i = 0; i <= 14; i++) torn.push([i / 14 * tw, th + (i % 2 ? 14 : -4)]);
  const edge = st.unroll < 1 ? [[tw, shown], [0, shown]] : torn.slice().reverse();
  q.beginPath(); q.moveTo(0, 0); q.lineTo(tw, 0); edge.forEach(([x, y]) => q.lineTo(x, y)); q.closePath();
  q.fillStyle = 'rgba(30,18,44,0.40)'; q.save(); q.translate(16, 18); q.fill(); q.restore();
  q.fillStyle = '#FDF5E4'; q.fill(); q.lineWidth = 7; q.strokeStyle = PAL.ink; q.lineJoin = 'round'; q.stroke();
  q.save(); q.strokeStyle = 'rgba(233,168,58,0.55)'; q.lineWidth = 3; for (let i = 0; i < 3; i++) { q.beginPath(); q.moveTo(26, 138 + i * 92); q.lineTo(tw - 26, 138 + i * 92); q.stroke(); } q.restore();
  q.textBaseline = 'alphabetic'; q.font = `700 62px ${F}`;
  [['COLD FLOOR', '3'], ['LONG DAY', '5'], ['THAT THING', '8']].forEach(([a, b], i) => { const k = st.rows[i]; if (k <= 0) return; const y = 118 + i * 92;
    q.save(); q.translate(40, y - 22); q.scale(k, k); q.translate(-40, -(y - 22));                   // each row pops from its left end
    q.fillStyle = PAL.ink; q.textAlign = 'left'; q.fillText(a, 40, y);
    q.fillStyle = '#C8402A'; q.textAlign = 'right'; q.fillText(b, tw - 40, y);
    const dw = q.measureText(b).width; q.lineCap = 'round'; q.strokeStyle = '#C8402A'; q.lineWidth = 9; q.beginPath(); q.moveTo(tw - 40 - dw - 50, y - 22); q.lineTo(tw - 40 - dw - 12, y - 22); q.stroke(); q.restore(); });
  if (st.rows[2] > 0) { q.save(); q.globalAlpha *= clamp01(st.rows[2]); inkLine(q, [[34, 334], [tw - 34, 338]], 8, PAL.ink, 41, 1.5); inkLine(q, [[34, 350], [tw - 34, 352]], 5, PAL.ink, 42, 1.5); q.restore(); }
  if (st.stamp > 0) { q.save(); q.translate(tw / 2, 432); q.rotate(-0.03); q.scale(st.stamp, st.stamp); q.font = `700 84px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle';
    const rw = q.measureText('STAY IN BED').width + 56; q.fillStyle = PAL.accent; q.beginPath(); q.roundRect(-rw / 2, -58, rw, 116, 18); q.fill();
    q.strokeStyle = PAL.ink; q.lineWidth = 7; q.lineJoin = 'round'; q.stroke(); q.fillStyle = '#FFF6E6'; q.fillText('STAY IN BED', 0, 6); q.restore(); }
  q.restore(); q.restore();
  const tapeTop = u => [tx + tw / 2 + (u - 0.5) * tw * Math.cos(tilt), ty + (u - 0.5) * tw * Math.sin(tilt) + 18];
  drawBrain(q, bx, by, [tapeTop(0.12), tapeTop(0.88)]);
  q.restore(); }

// the stopwatch: k = pop scale, sweep 0..1 = the hand's run over 40 of its 60 seconds
function stopwatch(q, x, y, k, sweep, a = 1) {
  if (k <= 0 || a <= 0) return; q.save(); q.globalAlpha = a; q.translate(x, y); q.scale(k, k); q.lineJoin = 'round'; q.strokeStyle = PAL.ink;
  q.fillStyle = 'rgba(30,18,44,0.35)'; q.beginPath(); q.arc(14, 18, 124, 0, 7); q.fill();
  q.lineWidth = 8; q.fillStyle = PAL.mustard; q.beginPath(); q.roundRect(-30, -166, 60, 32, 9); q.fill(); q.stroke();
  q.fillStyle = PAL.terra; q.beginPath(); q.roundRect(-14, -138, 28, 20, 4); q.fill(); q.stroke();
  q.save(); q.rotate(0.78); q.beginPath(); q.roundRect(-13, -150, 26, 26, 6); q.fill(); q.stroke(); q.restore();
  q.fillStyle = '#FDF5E4'; q.beginPath(); q.arc(0, 0, 124, 0, 7); q.fill(); q.lineWidth = 11; q.stroke();
  const ang = sweep * 2 * Math.PI * (40 / 60);
  q.fillStyle = 'rgba(212,99,63,0.30)'; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 100, -Math.PI / 2, -Math.PI / 2 + ang); q.closePath(); q.fill();
  for (let i = 0; i < 12; i++) { const b = i / 12 * 2 * Math.PI; q.lineWidth = i % 3 ? 4 : 8; q.lineCap = 'round'; q.beginPath(); q.moveTo(Math.sin(b) * 92, -Math.cos(b) * 92); q.lineTo(Math.sin(b) * 108, -Math.cos(b) * 108); q.stroke(); }
  q.lineWidth = 9; q.strokeStyle = '#C8402A'; q.beginPath(); q.moveTo(0, 0); q.lineTo(Math.sin(ang) * 86, -Math.cos(ang) * 86); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.arc(0, 0, 12, 0, 7); q.fill();
  q.font = `700 66px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle'; const lw = q.measureText('40 SEC').width + 48;
  q.save(); q.translate(0, 186); q.rotate(-0.04); q.fillStyle = PAL.cream; q.strokeStyle = PAL.ink; q.lineWidth = 7; q.beginPath(); q.roundRect(-lw / 2, -44, lw, 88, 14); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.fillText('40 SEC', 0, 4); q.restore();
  q.restore(); }

// Zzz: three letters rising from the head as one group (k = the group's pop progress in seconds since arrival)
function zzz(q, head, d, t, hr = 110) {
  if (d <= 0) return; const z = Math.min(1.6, Math.max(1, hr / 110)); q.save(); q.translate(head[0], head[1]); q.scale(z, z); q.translate(-head[0], -head[1]); q.font = `700 64px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round';
  [[0, 0.9], [1, 1.15], [2, 1.45]].forEach(([i, sz]) => { const k = calmPop((d - i * 0.09) / POP); if (k <= 0) return;
    const rise = (t - T.asleep) * 9, x = head[0] + 95 + i * 52 + Math.sin(t * 1.3 + i) * 5, y = head[1] - 70 - i * 62 - rise;
    q.save(); q.translate(x, y); q.rotate(-0.12 + i * 0.06); q.scale(k * sz, k * sz);
    q.lineWidth = 12; q.strokeStyle = PAL.ink; q.strokeText('Z', 0, 0); q.fillStyle = PAL.cream; q.fillText('Z', 0, 0); q.restore(); });
  q.restore(); }

// the scorecard: the brain holds up the result of the fight he won
function scorecard(q, x, y, k) {
  if (k <= 0) return; q.save(); q.translate(x, y); q.scale(k * 0.9, k * 0.9); q.translate(-540, -200);
  const tx = 300, ty = 250, tw = 480, th = 250;
  q.save(); q.translate(tx + tw / 2, ty); q.rotate(0.03); q.translate(-tw / 2, 0);
  q.fillStyle = 'rgba(30,18,44,0.40)'; q.beginPath(); q.roundRect(16, 18, tw, th, 16); q.fill();
  q.fillStyle = '#FDF5E4'; q.strokeStyle = PAL.ink; q.lineWidth = 8; q.beginPath(); q.roundRect(0, 0, tw, th, 16); q.fill(); q.stroke();
  q.font = `700 76px ${F}`; q.textBaseline = 'alphabetic';
  [['BRAIN', '1', PAL.ink], ['YOU', '0', PAL.accent]].forEach(([a, b, c], i) => { const yy = 105 + i * 100;
    q.fillStyle = PAL.ink; q.textAlign = 'left'; q.fillText(a, 44, yy); q.fillStyle = c; q.textAlign = 'right'; q.fillText(b, tw - 50, yy); });
  q.strokeStyle = 'rgba(233,168,58,0.75)'; q.lineWidth = 4; q.beginPath(); q.moveTo(30, 132); q.lineTo(tw - 30, 132); q.stroke();
  q.restore();
  drawBrain(q, 540, 200, [[tx + 70, ty + 20], [tx + tw - 50, ty + 34]], 'smug');
  q.restore(); }

// ---------- camera: keys (pos, target, fov, focus); moves = smootherstep, the camera offset interpolated in spherical coords
// (real orbits); holds are slow drifts between two close keys (never frozen) ------------------------------------------------------
const HEADP = HEAD.c, BOARD = v3(1.45, 1.58, -2.5);
const K = {
  wide:  { pos: [2.55, 2.50, 2.45], tg: [-0.40, 1.03, -1.45], fov: 44 },                           // whole window in frame (STYLE §4 fix 2)
  wide2: { pos: [1.95, 2.20, 1.45], tg: [-0.35, 0.98, -1.60], fov: 42 },
  sleep: { pos: [0.45, 1.75, -1.05], tg: [-0.25, 0.90, -2.00], fov: 34, focus: { p: 'head', maxR: 6, haze: 0.2 } },
  sleep2:{ pos: [0.38, 1.66, -1.20], tg: [-0.25, 0.90, -2.00], fov: 31, focus: { p: 'head', maxR: 6, haze: 0.2 } },
  clockE:{ pos: [1.36, 0.99, -1.52], tg: [0.86, 0.75, -2.18], fov: 34, focus: { p: 'clock', maxR: 9, haze: 0.22 } },
  clockE2:{ pos: [1.27, 0.96, -1.64], tg: [0.86, 0.75, -2.18], fov: 31, focus: { p: 'clock', maxR: 9, haze: 0.22 } },
  faceE: { pos: [-0.10, 1.64, -1.42], tg: [-0.25, 0.93, -2.04], fov: 31, focus: { p: 'head', maxR: 9, haze: 0.25 } },
  faceE2:{ pos: [-0.12, 1.56, -1.50], tg: [-0.25, 0.93, -2.04], fov: 29, focus: { p: 'head', maxR: 9, haze: 0.25 } },
  mid:   { pos: [1.85, 1.55, -0.35], tg: [0.30, 0.82, -2.05], fov: 40, focus: { p: 'head', maxR: 3, haze: 0.08 } },
  mid2:  { pos: [1.62, 1.50, -0.58], tg: [0.25, 0.84, -2.05], fov: 39, focus: { p: 'head', maxR: 3, haze: 0.08 } },
  B:     { pos: [0.20, 2.30, -0.92], tg: [-0.52, 0.80, -1.93], fov: 38, focus: { p: 'head', maxR: 9, haze: 0.28 } },
  B2:    { pos: [0.12, 2.20, -1.02], tg: [-0.52, 0.80, -1.95], fov: 37, focus: { p: 'head', maxR: 9, haze: 0.28 } },
  B3:    { pos: [-0.10, 2.12, -0.98], tg: [-0.46, 0.82, -1.96], fov: 35, focus: { p: 'head', maxR: 9, haze: 0.28 } },
  B3b:   { pos: [-0.12, 2.06, -1.04], tg: [-0.46, 0.82, -1.96], fov: 34, focus: { p: 'head', maxR: 9, haze: 0.28 } },
  reach: { pos: [1.10, 2.05, 0.35], tg: [0.30, 0.80, -1.95], fov: 40, focus: { p: 'clock', maxR: 3, haze: 0.06 } },
  reach2:{ pos: [0.95, 1.90, 0.05], tg: [0.34, 0.80, -1.98], fov: 37, focus: { p: 'clock', maxR: 3, haze: 0.06 } },
  board: { pos: [-1.00, 1.75, -0.25], tg: [0.55, 1.05, -2.30], fov: 36, focus: { p: 'head', maxR: 8, haze: 0.18 } },
  board2:{ pos: [-0.92, 1.72, -0.40], tg: [0.80, 1.22, -2.32], fov: 31, focus: { p: 'board', maxR: 8, haze: 0.18 } },
  end:   { pos: [2.70, 2.55, 2.60], tg: [-0.40, 1.03, -1.45], fov: 44 },
  end2:  { pos: [2.45, 2.45, 2.25], tg: [-0.40, 1.03, -1.45], fov: 43 },
};
// [time, key]: consecutive pairs are one move or drift; two entries at the same time = a hard cut. v2: a new view on almost every phrase
const SHOTS = [
  [0, 'wide'], [2.55, 'wide2'], [2.55, 'sleep'], [T.alarm - 0.06, 'sleep2'],
  [T.alarm - 0.06, 'clockE'], [T.open - 0.45, 'clockE2'], [T.open - 0.45, 'faceE'], [T.open + 1.25, 'faceE2'],
  [T.open + 1.25, 'mid'], [T.thought - 0.1, 'mid2'], [T.brain - 0.25, 'B'], [T.thing + 0.5, 'B2'], [T.decision - 0.35, 'B3'], [T.reaches - 0.55, 'B3b'],
  [T.reaches - 0.55, 'reach'], [T.quiet + 0.5, 'reach2'], [T.quiet + 0.5, 'board'], [T.later + 0.9, 'board2'],
  [T.later + 0.9, 'sleep'], [T.lost - 0.1, 'sleep2'], [T.lost - 0.1, 'end'], [window.END, 'end2'],
];
const FOCUSP = { head: HEADP, clock: CLOCK, board: BOARD };
const sph = (o) => { const r = o.length(); return [r, Math.atan2(o.x, o.z), Math.asin(o.y / r)]; };
function camAt(t) {
  let i = SHOTS.findIndex((s, j) => j + 1 < SHOTS.length && t < SHOTS[j + 1][0]); if (i < 0) i = SHOTS.length - 2;
  const [ta, ka] = SHOTS[i], [tb, kb] = SHOTS[i + 1], A = K[ka], B = K[kb], e = ease(lin(t, ta, tb));
  const tg = v3(...A.tg).lerp(v3(...B.tg), e);
  const [ra, aa, ea] = sph(v3(...A.pos).sub(v3(...A.tg))), [rb, ab, eb] = sph(v3(...B.pos).sub(v3(...B.tg)));
  let da = ab - aa; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
  const r = ra + (rb - ra) * e, az = aa + da * e, el = ea + (eb - ea) * e;
  const pos = tg.clone().add(v3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(r));
  const fa = A.focus || { p: 'head', maxR: 0, haze: 0 }, fb = B.focus || { p: 'head', maxR: 0, haze: 0 };
  const fp = FOCUSP[fa.p].clone().lerp(FOCUSP[fb.p], e);
  return { pos, tg, fov: A.fov + (B.fov - A.fov) * e, focus: { pt: fp, maxR: fa.maxR + (fb.maxR - fa.maxR) * e, haze: fa.haze + (fb.haze - fa.haze) * e, range: 0.9 } }; }

// ---------- acting --------------------------------------------------------------------------------------------------------------
const BLINKS = [T.open + 2.6, T.cold - 0.5, T.thing + 1.1, T.decision + 0.6, T.reaches - 0.5];
function faceAt(t) {
  let open = ease(lin(t, T.open, T.open + 0.12));   // v2: snap open
  for (const b of BLINKS) { const x = (t - b) / 0.2; if (x > 0 && x < 1) open *= 1 - Math.sin(Math.PI * x); }
  open *= 1 - 0.45 * ease(lin(t, T.tell, T.tell + 0.9));                  // heavy lids: giving in
  open *= 1 - ease(lin(t, T.asleep - 0.9, T.asleep + 0.2));               // asleep again
  const worry = ease(lin(t, T.open, T.open + 0.6)) * (1 - 0.85 * ease(lin(t, T.tell, T.tell + 0.9)));
  const lk = ease(lin(t, T.reaches - 0.8, T.reaches - 0.2)) * (1 - ease(lin(t, T.tell, T.tell + 0.6)));
  const mouth = t < T.open + 0.2 ? 'soft' : t < T.later ? 'wavy' : t < T.asleep ? 'smile' : 'soft';
  return { open, worry, look: [16 * lk, -10 * lk], mouth, bags: open > 0.06 ? 1 : 0 }; }
const ring = t => t >= T.alarm && t < T.press;
function glowK(t) { if (t < T.alarm) return 0.30; if (t < T.press) return 0.30 + 0.70 * ease(lin(t, T.alarm, T.alarm + 0.25)) + 0.06 * Math.sin((t - T.alarm) * 2 * Math.PI * 2.2);
  return 0.18 + 0.82 * (1 - ease(lin(t, T.press, T.quiet + 0.3))); }

// ---------- v2 hits: a frame kick (punch-in) + shake on the beats; the whole frame (picture and cues) moves together -------------
// v3 (owner: "too many screen shakes. Diversify the effects"): shake only on the alarm, the stamp and the K.O.; the other beats get
// a zoom pulse, a crash zoom (eyes), a tape wobble (rows), an ink ring (brain), a dutch tilt (pin board) and an iris out (end)
const HITS = [[T.forty1, 0.5, 0], [T.alarm, 0.7, 1.0], [T.decision, 1.0, 0.9], [T.press, 0.45, 0], [T.lost, 0.8, 0.55]];
function hit(t) { let kick = 0, sx = 0, sy = 0;
  for (const [t0, kk, sh] of HITS) { const d = t - t0; if (d < 0 || d > 1.2) continue; const e = Math.exp(-7 * d);
    kick += 0.045 * kk * e * Math.min(1, d / 0.04); sx += 16 * sh * e * Math.sin(d * 57); sy += 12 * sh * e * Math.sin(d * 43 + 1.3); }
  { const d = t - T.open; if (d > 0) kick += 0.11 * ease(d / 0.1) * (1 - ease(lin(d, 0.35, 1.1))); }          // crash zoom on the eyes
  if (ring(t) && t < T.open - 0.45) { sx += 3.5 * Math.sin(t * 71); sy += 3 * Math.sin(t * 59); }           // the alarm rattles the close-up
  const roll = t > T.quiet + 0.5 && t < T.later + 0.9 ? -0.055 * ease(lin(t, T.quiet + 0.6, T.later)) : 0;          // dutch tilt: the excuse
  return { kick, sx, sy, roll }; }

// a comic burst: jagged star, ink outline, big lettering (k = pop scale)
function burst(q, x, y, k, text, fill, tcol, size, rot = 0, R = null) {
  if (k <= 0) return; q.save(); q.translate(x, y); q.rotate(rot); q.scale(k, k); q.font = `700 ${size}px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle';
  const tw = q.measureText(text).width, rx = R ?? tw * 0.62 + size * 0.55, ry = size * 1.05, r = rnd(text.length * 7 + 3), N = 18;
  q.beginPath(); for (let i = 0; i <= 2 * N; i++) { const a = i / (2 * N) * Math.PI * 2, o = i % 2 ? 0.74 + r() * 0.06 : 1 + r() * 0.12; const px = Math.cos(a) * rx * o, py = Math.sin(a) * ry * o; i ? q.lineTo(px, py) : q.moveTo(px, py); }
  q.closePath(); q.fillStyle = 'rgba(30,18,44,0.40)'; q.save(); q.translate(12, 14); q.fill(); q.restore();
  q.fillStyle = fill; q.fill(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.lineJoin = 'round'; q.stroke();
  q.lineWidth = 12; q.strokeStyle = PAL.ink; q.strokeText(text, 0, 4); q.fillStyle = tcol; q.fillText(text, 0, 4); q.restore(); }
// ink speed lines radiating from a point (k 0..1 grows them, a fades them)
function speedLines(q, x, y, r0, r1, k, a, n = 14, seed = 5) {
  if (k <= 0 || a <= 0) return; const r = rnd(seed); q.save(); q.globalAlpha = a; q.strokeStyle = PAL.ink; q.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2 + r() * 0.2, l0 = r0 + r() * 20, l1 = l0 + (r1 - r0) * (0.6 + r() * 0.4) * k; q.lineWidth = 6 + r() * 5;
    q.beginPath(); q.moveTo(x + Math.cos(ang) * l0, y + Math.sin(ang) * l0); q.lineTo(x + Math.cos(ang) * l1, y + Math.sin(ang) * l1); q.stroke(); }
  q.restore(); }
const slam = (t, t0, d = 0.26) => t < t0 ? 0 : 1 + 0.28 * (1 - ease((t - t0) / d));       // arrives big and lands (stamps)

// ---------- one frame -----------------------------------------------------------------------------------------------------------
window.draw = (t) => {
  const C = camAt(t); camera.fov = C.fov; camera.position.copy(C.pos); camera.lookAt(C.tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  drawFace(faceAt(t));
  setClock(t < T.alarm ? '5:59' : '6:00', ring(t)); GLOWK.value = glowK(t);
  RIG.clockG.rotation.set(0, 0.32 + (ring(t) ? 0.03 * Math.sin(t * 2 * Math.PI * 11) : 0), ring(t) ? 0.025 * Math.sin(t * 2 * Math.PI * 13) : 0);
  const db = t - T.alarm, dc = Math.max(0, db) < 2.5 && db > 0 ? 0.42 * Math.exp(-2.6 * db) * Math.sin(db * 15) : 0;
  RIG.curl.quaternion.setFromAxisAngle(faceRight, dc + (t > T.open && t < T.open + 1.5 ? 0.3 * Math.exp(-3 * (t - T.open)) * Math.sin((t - T.open) * 18) : 0));
  const reach = ease(lin(t, T.reaches - 0.15, T.press)) * (1 - ease(lin(t, T.quiet + 0.35, T.quiet + 1.0)));
  const press = Math.sin(Math.PI * lin(t, T.press, T.press + 0.3));
  poseArm(RIG.arms[1], reach, press);
  setPin(calmPop((t - T.later) / POP));
  render3D({ d: camera.position.distanceTo(C.focus.pt), range: C.focus.range, maxR: C.focus.maxR, haze: C.focus.haze });
  const c = document.getElementById('c'), q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H);
  const hv = hit(t), sc = 1 + hv.kick + (Math.abs(hv.sx) + Math.abs(hv.sy)) / 700;
  q.save(); q.translate(W / 2 + hv.sx, H / 2 + hv.sy); q.rotate(hv.roll); q.scale(sc + Math.abs(hv.roll) * 0.6, sc + Math.abs(hv.roll) * 0.6); q.translate(-W / 2, -H / 2);
  q.drawImage(glc, 0, 0, W, H);
  const clk = toScreen(CLOCK), head = toScreen(HEAD.c), cs = Math.min(4, Math.max(0.7, 4.7 * Math.tan(20 * Math.PI / 360 * 2 / 2) / (camera.position.distanceTo(CLOCK) * Math.tan(camera.fov * Math.PI / 360))));   // the clock's size on screen
  const hr = Math.hypot(...[0, 1].map(i => toScreen(HEAD.c.clone().addScaledVector(faceRight, HEAD.r))[i] - head[i]));      // the head's radius on screen
  const env = t < T.alarm ? 0 : t < T.press ? ease(lin(t, T.alarm, T.alarm + 0.12)) : 1 - ease(lin(t, T.press, T.press + 0.25));
  if (env > 0) { q.save(); q.globalAlpha = env; alarmGlow(q, clk, cs * (1 + (ring(t) ? 0.08 * Math.sin(t * 2 * Math.PI * 6) : 0)), ring(t)); q.restore(); }
  // the stopwatch slams in big at centre on "40", then tucks into the corner
  { const k = pop(t, T.forty1), m = ease(lin(t, T.forty1 + 1.05, T.forty1 + 1.5));
    stopwatch(q, 960 + (1690 - 960) * m, 470 + (330 - 470) * m, k * (1.55 - 0.55 * m), ease(lin(t, T.forty1, T.alarm - 0.3)), fadeOut(t, T.alarm - 0.2)); }
  // BRRRING! on the alarm close-up
  if (t >= T.alarm && t < T.open - 0.45) burst(q, 700, 300, pop(t, T.alarm), 'BRRRING!', PAL.accent, '#FFF6E6', 118, -0.08 + 0.05 * Math.sin(t * 31));
  // eyes snap open: speed lines around the head and a '!'
  if (t >= T.open && t < T.open + 1.3) { const d = t - T.open; speedLines(q, head[0], head[1], hr * 1.08, hr * 1.55, ease(d / 0.18), 1 - ease(lin(t, T.open + 0.8, T.open + 1.25)), 18, 9);
    burst(q, Math.min(W - 150, head[0] + hr * 0.95), Math.max(150, head[1] - hr * 0.9), pop(t, T.open + 0.05) * fadeOut(t, T.open + 1.0), '!', PAL.mustard, PAL.ink, 150, 0.12, 120); }
  tally(q, head, { k: pop(t, T.brain), unroll: ease(lin(t, T.run, T.run + 0.5)), rows: [pop(t, T.cold), pop(t, T.long), pop(t, T.thing)], stamp: slam(t, T.decision), wob: [T.cold, T.long, T.thing].reduce((a, t0) => { const d = t - t0; return d > 0 ? a + 0.035 * Math.exp(-5 * d) * Math.sin(d * 19) : a; }, 0), a: fadeOut(t, T.reaches - 0.8) });
  // the brain arrives with an ink ring
  { const d = t - T.brain; if (d > 0 && d < 0.55) { q.save(); q.globalAlpha = 1 - d / 0.55; q.strokeStyle = PAL.ink; q.lineWidth = 10 * (1 - d / 0.55) + 2; q.beginPath(); q.ellipse(540, 165, 170 + 260 * ease(d / 0.55), 130 + 200 * ease(d / 0.55), 0, 0, 7); q.stroke(); q.restore(); } }
  // the snooze slap
  if (t >= T.press && t < T.quiet + 0.5) burst(q, clk[0] - 40, clk[1] - 260, pop(t, T.press) * fadeOut(t, T.quiet + 0.2), 'SNOOZE', PAL.mustard, PAL.ink, 96, -0.06);
  stopwatch(q, 1690, 330, pop(t, T.forty2), ease(lin(t, T.forty2, T.lost - 0.4)), fadeOut(t, T.lost - 0.35));
  zzz(q, head, t - T.asleep, t, hr);
  // K.O.: he lost a fight he was never awake for; the brain shows the score
  burst(q, 560, 330, pop(t, T.lost), 'K.O.', PAL.accent, '#FFF6E6', 150, -0.1);
  scorecard(q, 1560, 380, pop(t, T.lost + 0.05));
  q.restore();
  // iris out on the sleeping hero: the cartoon ending
  { const k = ease(lin(t, T.end + 0.1, window.END - 0.1)); if (k > 0) { const r = 1400 - 1120 * k; q.save(); q.fillStyle = PAL.ink; q.beginPath(); q.rect(0, 0, W, H); q.moveTo(head[0] + r, head[1] - 20); q.arc(head[0], head[1] - 20, r, 0, Math.PI * 2, true); q.closePath(); q.fill('evenodd');
    q.strokeStyle = PAL.mustard; q.lineWidth = 10; q.beginPath(); q.arc(head[0], head[1] - 20, r, 0, 7); q.stroke(); q.restore(); } }
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.12; q.drawImage(grain(), 0, 0); q.restore();
  window.__last = { clk, head };
};
window.ARRIVALS = [T.forty1, T.alarm, T.brain, T.run, T.cold, T.long, T.thing, T.decision, T.reaches, T.press, T.later, T.forty2, T.asleep, T.lost];
window.MOVES = SHOTS.slice(0, -1).map(([a, ka], i) => [ka, SHOTS[i + 1][1], +(SHOTS[i + 1][0] - a).toFixed(2)]);
(async () => {
  await document.fonts.load('700 60px InkHand'); await document.fonts.ready;
  scene.traverse(m => { const u = m.material?.uniforms; if (u?.uMap?.value?.isCanvasTexture) u.uMap.value.needsUpdate = true; if (u?.uFace?.value?.isCanvasTexture) u.uFace.value.needsUpdate = true; });
  TEXT_TEX.forEach(([t, fn]) => { t.image = fn(); t.needsUpdate = true; });
  window.draw(0); window.READY = true; })();
