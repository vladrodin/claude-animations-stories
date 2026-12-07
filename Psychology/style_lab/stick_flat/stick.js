// Ink Stick v4: Full-Colour Flat (style lab round 2, psychology channel, 7 Dec 2026)
// Built from round 1's stick/stick.js: the same screen-space marker edge pass, ink wobble, 2x render and tally tape,
// now over rich flat editorial colour (8-colour palette), a detailed 3D bedroom, and an ownable stick-figure lead:
// an oversized round head with a dark mop and one springy crown curl, a yellow T-shirt, thin ink stick limbs.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;          // every colour below is the raw sRGB value that lands on the page

const W = 1920, H = 1080, SS = 2, RW = W * SS, RH = H * SS;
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
uniform vec3 uGlow; uniform float uGlowR; uniform vec3 uGlowCol; uniform vec3 uNight; uniform vec3 uWinLight; uniform vec3 uLdir;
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
  vec3 lit = mix(uNight, uGlowCol, g);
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
function wash(color, o = {}) {
  return new THREE.ShaderMaterial({ vertexShader: washVS, fragmentShader: washFS, side: o.side ?? THREE.FrontSide, uniforms: {
    uBase: { value: hex(color) }, uMap: { value: o.map || blank }, uHasMap: { value: o.map ? 1 : 0 }, uEmit: { value: o.emit ? 1 : 0 },
    uFlat: { value: o.smooth ? 0 : 1 }, uGlow: { value: GLOW }, uGlowR: { value: o.glowR ?? 1.35 }, uGlowCol: { value: new THREE.Vector3(...PAL.glow) },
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
function faceTex() { const S = 512, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  // canvas top = top of head. Fringe sits at canvas y ~120, so the brows sit just under it.
  // cheeks: soft pink ovals
  q.fillStyle = 'rgba(240,120,128,0.55)'; for (const x of [116, 396]) { q.beginPath(); q.ellipse(x, 336, 46, 30, 0, 0, 7); q.fill(); }
  const eye = (cx, cy, s) => {
    q.save(); q.beginPath(); q.ellipse(cx, cy, 54, 66, 0, 0, 7); q.fillStyle = '#FFFFFF'; q.fill(); q.clip();
    q.fillStyle = '#5A3A2E'; q.beginPath(); q.arc(cx + s * 2, cy + 6, 25, 0, 7); q.fill();       // iris, staring straight up
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(cx + s * 2, cy + 6, 13, 0, 7); q.fill();
    q.fillStyle = '#FFFFFF'; q.beginPath(); q.arc(cx + s * 2 - 8, cy - 3, 6, 0, 7); q.fill();
    q.fillStyle = PAL.skin; q.fillRect(cx - 70, cy - 90, 140, 36);                                // heavy upper lid: tired, but open
    q.restore();
    q.strokeStyle = PAL.ink; q.lineWidth = 11; q.beginPath(); q.ellipse(cx, cy, 54, 66, 0, 0, 7); q.stroke();
    inkLine(q, [[cx - 54, cy - 50], [cx - 20, cy - 55], [cx + 22, cy - 55], [cx + 54, cy - 49]], 6, PAL.ink, 20 + s, 0);   // lid line
    inkLine(q, [[cx - 34, cy + 86], [cx, cy + 92], [cx + 34, cy + 86]], 6, '#B9727A', 30 + s, 0);   // tired bags
  };
  eye(178, 252, -1); eye(334, 252, 1);
  // worried brows (hair colour): inner ends up, thick, tapered
  for (const s of [-1, 1]) { const x0 = 256 + s * 30, x1 = 256 + s * 120; q.fillStyle = PAL.hair; q.beginPath();
    q.moveTo(x0, 136); q.quadraticCurveTo((x0 + x1) / 2, 140, x1, 184); q.quadraticCurveTo((x0 + x1) / 2, 160, x0, 162); q.closePath(); q.fill();
    q.strokeStyle = PAL.ink; q.lineWidth = 3; q.stroke(); }
  // nose: a little hook
  inkLine(q, [[262, 306], [276, 318], [262, 328]], 8, PAL.ink, 7, 0);
  // mouth: small, tight, wavering, slightly down
  inkLine(q, [[214, 384], [233, 375], [251, 383], [269, 375], [288, 381], [300, 389]], 10, PAL.ink, 6, 0);
  return tex(c); }
function knuckleTex() { const S = 256, c = canvas(S, S), q = c.getContext('2d'); q.clearRect(0, 0, S, S);
  for (const x of [84, 128, 172]) { q.strokeStyle = PAL.ink; q.lineWidth = 14; q.lineCap = 'round'; q.beginPath(); q.moveTo(x, 150); q.quadraticCurveTo(x + 4, 200, x, 226); q.stroke(); }
  return tex(c); }
function clockTex() { const c = canvas(512, 256), q = c.getContext('2d'); q.fillStyle = '#1A1424'; q.fillRect(0, 0, 512, 256);
  q.font = '700 190px InkHand'; q.textAlign = 'center'; q.textBaseline = 'middle';
  q.shadowColor = PAL.accent; q.shadowBlur = 34; q.fillStyle = PAL.accent; q.fillText('6:00', 256, 140);
  q.shadowBlur = 0; q.fillStyle = '#FFF0C8'; q.fillText('6:00', 256, 140);
  q.lineWidth = 6; q.strokeStyle = '#FF8A3D'; q.strokeText('6:00', 256, 140);
  return c; }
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
  return c; }
function shadowTex() { const c = canvas(256, 256), q = c.getContext('2d');
  const g = q.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(34,22,48,0.62)'); g.addColorStop(0.62, 'rgba(34,22,48,0.55)'); g.addColorStop(1, 'rgba(34,22,48,0)');
  q.fillStyle = g; q.fillRect(0, 0, 256, 256); return tex(c); }

// ---------- room --------------------------------------------------------------------------------------------------
function buildRoom() {
  const FX0 = -2.7, FX1 = 3.2, FZ0 = -2.5, FZ1 = 3.4, WH = 2.75;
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
  add(new THREE.PlaneGeometry(0.62, 0.465), wash('#FFFFFF', { map: textTex(pinboardTex) }), [1.45, 1.58, FZ0 + 0.037]);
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
  const g = new THREE.Group(); g.position.set(x - 0.10, T, z + 0.04); g.rotation.y = 0.32; scene.add(g);
  box(0.30, 0.15, 0.11, PAL.cream, [0, 0.075 + 0.012, 0], { parent: g });
  box(0.04, 0.012, 0.08, PAL.terra, [-0.10, 0.006, 0], { parent: g }); box(0.04, 0.012, 0.08, PAL.terra, [0.10, 0.006, 0], { parent: g });
  add(new THREE.PlaneGeometry(0.26, 0.115), wash('#FFFFFF', { map: textTex(clockTex), emit: true }), [0, 0.087, 0.0555], { parent: g });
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
function buildSleeper() {
  const cx = HEAD.c.x;
  add(new THREE.SphereGeometry(HEAD.r, 96, 48), wash(PAL.skin, { smooth: true, face: faceTex(), hair: true, night: 0.9 }), HEAD.c.toArray());
  // the signature: one springy curl at the crown, curling over toward the clock side
  const root = HEAD.c.clone().addScaledVector(faceUp.clone().multiplyScalar(0.8).addScaledVector(faceN, 0.6).normalize(), HEAD.r * 0.92);
  const pts = [[0, -0.03, 0.01], [0.0, 0.05, 0.0], [0.03, 0.12, -0.01], [0.08, 0.16, -0.01], [0.13, 0.14, -0.005], [0.14, 0.09, 0.0], [0.10, 0.065, 0.0], [0.075, 0.09, 0.0]].map(([a, b, c]) => root.clone().add(v3(a, b, c)));
  const curve = new THREE.CatmullRomCurve3(pts), TS = 80, RS = 12, tg = new THREE.TubeGeometry(curve, TS, 0.03, RS), tp = tg.attributes.position;
  for (let j = 0; j <= TS; j++) { const c = curve.getPointAt(j / TS), s = 1 - 0.72 * (j / TS); for (let k = 0; k <= RS; k++) { const i = j * (RS + 1) + k;
    tp.setXYZ(i, c.x + (tp.getX(i) - c.x) * s, c.y + (tp.getY(i) - c.y) * s, c.z + (tp.getZ(i) - c.z) * s); } }
  tg.computeVertexNormals();
  add(tg, wash(PAL.hair, { smooth: true, night: 0.5 }), [0, 0, 0]);
  // yellow T-shirt torso under the blanket (shoulders show above the fold), short sleeves
  add(new THREE.CapsuleGeometry(0.165, 0.32, 8, 24), wash(PAL.tee, { smooth: true, night: 0.55, tones: 'soft' }), [cx, 0.585, -1.53], { rot: [-Math.PI / 2, 0, 0], scale: [1, 1, 0.58], idg: 'tee' });
  const ink = wash(PAL.ink, { emit: true });
  const seg = (a, b, r, mat = ink, o = {}) => { const dir = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(o.r1 ?? r, r, dir.length(), 24), mat);
    m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(v3(0, 1, 0), dir.clone().normalize()); m.userData.ink = !!o.inked; m.userData.idg = o.idg; scene.add(m); meshes.push(m); return m; };
  seg(v3(cx, 0.66, -1.80), HEAD.c.clone().add(v3(0, -0.17, 0.13)), 0.018);      // stick neck
  const by = (x, z) => BLANKET_Y(x, z);
  for (const s of [-1, 1]) {
    const sh = v3(cx + s * 0.11, 0.625, -1.74), se = v3(cx + s * 0.215, 0.645, -1.665);
    seg(sh, se, 0.06, wash(PAL.tee, { smooth: true, night: 0.55, tones: 'soft' }), { r1: 0.052, inked: true, idg: 'tee' });   // short sleeve, flaring at the hem
    const hd = v3(cx + s * 0.11, by(cx + s * 0.11, -1.565) + 0.03, -1.585), arm0 = se.clone().add(v3(-s * 0.01, 0, 0.01));
    seg(arm0, hd, 0.015);
    add(new THREE.SphereGeometry(0.048, 24, 14), wash(PAL.skin, { smooth: true, night: 0.78, face: knuckleTex(), dc: hd, dr: 0.048, dn: v3(0, 0.75, 0.66).normalize(), du: v3(0, 0.66, -0.75).normalize() }), hd.toArray());
  }
}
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

function alarmGlow(q, [x, y], s = 1) {   // soft warm halo + vibration marks
  q.save(); q.globalCompositeOperation = 'screen';
  q.translate(x, y); q.scale(1.25, 1); { const R = 170 * s, g = q.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, 'rgba(255,130,55,0.80)'); g.addColorStop(0.25, 'rgba(255,115,45,0.42)'); g.addColorStop(0.7, 'rgba(255,100,40,0.08)'); g.addColorStop(1, 'rgba(255,100,40,0)');
    q.fillStyle = g; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); }
  q.restore();
  q.save(); q.lineCap = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = 6 * s;
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { const rr = (62 + k * 20) * s; q.beginPath();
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
  const tx = 250, ty = 250, tw = 560, th = 520, tilt = -0.035;
  const bx = 540, by = 200;
  // thought dots from the head up to the brain
  const to = [bx + 175, by - 20], dl = Math.hypot(to[0] - head[0], to[1] - head[1]), ux = (to[0] - head[0]) / dl, uy = (to[1] - head[1]) / dl;
  const dots = [[0.42, 12], [0.56, 17], [0.70, 23]].map(([t, r]) => [head[0] + ux * dl * t, head[1] + uy * dl * t, r]);
  q.save(); q.fillStyle = PAL.cream; q.strokeStyle = PAL.ink; q.lineWidth = 6; dots.forEach(([x, y, r]) => { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); q.stroke(); }); q.restore();
  // tape
  q.save(); q.translate(tx + tw / 2, ty); q.rotate(tilt); q.translate(-tw / 2, 0);
  const torn = []; for (let i = 0; i <= 14; i++) torn.push([i / 14 * tw, th + (i % 2 ? 14 : -4)]);
  q.beginPath(); q.moveTo(0, 0); q.lineTo(tw, 0); torn.slice().reverse().forEach(([x, y]) => q.lineTo(x, y)); q.closePath();
  q.fillStyle = 'rgba(30,18,44,0.40)'; q.save(); q.translate(16, 18); q.fill(); q.restore();
  q.fillStyle = '#FDF5E4'; q.fill(); q.lineWidth = 7; q.strokeStyle = PAL.ink; q.lineJoin = 'round'; q.stroke();
  // faint ledger lines, mustard
  q.save(); q.strokeStyle = 'rgba(233,168,58,0.55)'; q.lineWidth = 3; for (let i = 0; i < 3; i++) { q.beginPath(); q.moveTo(26, 138 + i * 92); q.lineTo(tw - 26, 138 + i * 92); q.stroke(); } q.restore();
  q.fillStyle = PAL.ink; q.textBaseline = 'alphabetic'; const rows = [['COLD FLOOR', '3'], ['LONG DAY', '5'], ['THAT THING', '8']];
  q.font = `700 62px ${F}`;
  rows.forEach(([a, b], i) => { const y = 118 + i * 92; q.fillStyle = PAL.ink; q.textAlign = 'left'; q.fillText(a, 40, y);
    q.fillStyle = '#C8402A'; q.textAlign = 'right'; q.fillText(b, tw - 40, y);
    const dw = q.measureText(b).width; q.save(); q.lineCap = 'round'; q.strokeStyle = '#C8402A'; q.lineWidth = 9; q.beginPath(); q.moveTo(tw - 40 - dw - 50, y - 22); q.lineTo(tw - 40 - dw - 12, y - 22); q.stroke(); q.restore(); });
  inkLine(q, [[34, 334], [tw - 34, 338]], 8, PAL.ink, 41, 1.5); inkLine(q, [[34, 350], [tw - 34, 352]], 5, PAL.ink, 42, 1.5);
  // result: a filled accent stamp, cream letters
  q.save(); q.translate(tw / 2, 432); q.rotate(-0.03); q.font = `700 84px ${F}`; q.textAlign = 'center'; q.textBaseline = 'middle';
  const rw = q.measureText('STAY IN BED').width + 56; q.fillStyle = PAL.accent; q.beginPath(); q.roundRect(-rw / 2, -58, rw, 116, 18); q.fill();
  q.strokeStyle = PAL.ink; q.lineWidth = 7; q.lineJoin = 'round'; q.stroke(); q.fillStyle = '#FFF6E6'; q.fillText('STAY IN BED', 0, 6); q.restore();
  q.restore();
  // the brain clerk: pink, with a sage eyeshade, gripping the top of the tape
  q.save(); brainPath(q, bx, by - 40, 150, 104); q.fillStyle = PAL.pink; q.fill(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.lineJoin = 'round'; q.stroke();
  const curl = (x, y, r, a0, a1, w = 7) => { q.lineWidth = w; q.lineCap = 'round'; q.beginPath(); q.arc(x, y, r, a0, a1); q.stroke(); };
  q.strokeStyle = '#B8566E'; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 62); q.stroke();
  curl(bx - 84, by - 100, 24, 3.6, 5.9); curl(bx - 112, by - 50, 18, 4.3, 6.6); curl(bx + 84, by - 100, 24, 3.5, 5.8); curl(bx + 112, by - 50, 18, 2.9, 5.1);
  // a pencil tucked behind him: the bookkeeper
  q.save(); q.translate(bx + 150, by - 120); q.rotate(0.75); q.lineJoin = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = 6;
  q.fillStyle = PAL.tee; q.beginPath(); q.rect(-14, -70, 28, 120); q.fill(); q.stroke();
  q.fillStyle = PAL.pink; q.beginPath(); q.rect(-14, -96, 28, 26); q.fill(); q.stroke();
  q.fillStyle = '#F3D2A8'; q.beginPath(); q.moveTo(-14, 50); q.lineTo(14, 50); q.lineTo(0, 86); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(-5, 74); q.lineTo(5, 74); q.lineTo(0, 86); q.closePath(); q.fill(); q.restore();
  brainPath(q, bx, by - 40, 150, 104); q.fillStyle = PAL.pink; q.fill(); q.lineWidth = 9; q.strokeStyle = PAL.ink; q.stroke();
  q.strokeStyle = '#B8566E'; q.lineWidth = 7; q.beginPath(); q.moveTo(bx, by - 140); q.bezierCurveTo(bx - 16, by - 110, bx + 16, by - 80, bx, by - 62); q.stroke();
  curl(bx - 84, by - 100, 24, 3.6, 5.9); curl(bx - 112, by - 50, 18, 4.3, 6.6); curl(bx + 84, by - 100, 24, 3.5, 5.8); curl(bx + 112, by - 50, 18, 2.9, 5.1);
  curl(bx - 52, by - 46, 16, 3.4, 5.6); curl(bx + 52, by - 46, 16, 3.8, 6.0);
  for (const s of [-1, 1]) inkLine(q, [[bx + s * 60, by - 2], [bx + s * 16, by - 2]], 8, PAL.ink, 70 + s, 0);   // level brows: concentrating
  // eyes: focused, looking down at the sums
  q.strokeStyle = PAL.ink; for (const s of [-1, 1]) { q.fillStyle = '#FFFFFF'; q.lineWidth = 6; q.beginPath(); q.ellipse(bx + s * 36, by + 24, 20, 22, 0, 0, 7); q.fill(); q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(bx + s * 36 + 2, by + 32, 9, 0, 7); q.fill(); }
  // stick arms down to the tape corners, little round hands on the paper
  const tapeTop = (u) => [tx + tw / 2 + (u - 0.5) * tw * Math.cos(tilt), ty + (u - 0.5) * tw * Math.sin(tilt)];
  for (const [u, s] of [[0.12, -1], [0.88, 1]]) { const [hx, hy] = tapeTop(u); inkLine(q, [[bx + s * 118, by + 30], [bx + s * 170, by + 58], [hx, hy + 18]], 8, PAL.ink, 80 + s, 0);
    q.fillStyle = PAL.pink; q.lineWidth = 6; q.strokeStyle = PAL.ink; q.beginPath(); q.arc(hx, hy + 18, 17, 0, 7); q.fill(); q.stroke(); }
  q.restore();
}

// ---------- frames ------------------------------------------------------------------------------------------------
const KEYS = {
  A: { pos: [2.35, 2.95, 1.75], tg: [-0.45, 0.74, -1.45], fov: 40 },
  B: { pos: [0.2, 2.3, -0.92], tg: [-0.52, 0.80, -1.93], fov: 38, focus: { d: 0, range: 0.9, maxR: 9, haze: 0.28 } },
};
window.FRAMES = ['A', 'B'];
window.renderFrame = async (name) => {
  if (!KEYS[name]) return true;   // shoot.py's wait_for_function calls this with no name: just say ready
  await document.fonts.load('700 60px InkHand'); await document.fonts.ready;
  if (!window.__texFixed) { window.__texFixed = 1;
    scene.traverse(m => { const u = m.material?.uniforms; if (u?.uMap?.value?.isCanvasTexture) u.uMap.value.needsUpdate = true; if (u?.uFace?.value?.isCanvasTexture) u.uFace.value.needsUpdate = true; });
    TEXT_TEX.forEach(([t, fn]) => { t.image = fn(); t.needsUpdate = true; }); }
  const K = KEYS[name]; camera.fov = K.fov; camera.position.set(...K.pos); camera.lookAt(...K.tg); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  const focus = K.focus ? { ...K.focus, d: HEAD.c.distanceTo(camera.position) } : null;
  render3D(focus);
  const c = document.getElementById('c'), q = c.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.clearRect(0, 0, W, H);
  q.drawImage(glc, 0, 0, W, H);
  const clk = toScreen(CLOCK), head = toScreen(HEAD.c);
  alarmGlow(q, clk, name === 'A' ? 1 : 1.35);
  if (name === 'B') tally(q, head);
  q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = 0.12; q.drawImage(grain(), 0, 0); q.restore();
  window.__last = { clk, head };
};
