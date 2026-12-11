// Warm Room in 3D (style lab round 5, 11 Dec 2026). See warm3d.html for the owner's ask.
// Room = simple boxes in the Warm Room palette (../lab.html LOOKS.B), flat-lit (front faces keep the exact colour), outlined by a marker ink pass
// (id / normal / depth edges, copied from ../../round4/mono_red_v3/mono_red_v3.js) that boils 8x a second like the drawn lines.
// Brown thin lines on the room, black lines on the hard thing (laptop, cloth). Everything with a face or life is a flat cut-out drawn each frame
// with lab.html's kit (hero + face system, cat, plant, steam, window view, clock, storm cloud, sparkles), turned to the camera about the vertical.
import * as THREE from 'three';
THREE.ColorManagement.enabled = false;
const OW = 1920, OH = 1080, SSK = 2, RW = OW * SSK, RH = OH * SSK;

// ---- load the 2D kit from ../lab.html (one source of truth for the drawing, faces and life) ----
{ const src = await (await fetch('../lab.html')).text();
  const code = src.slice(src.indexOf('<script>') + 8, src.lastIndexOf('</script>'));
  const el = document.createElement('script'); el.textContent = code; document.body.appendChild(el); }
await Promise.all([document.fonts.load('60px PopB'), document.fonts.load('30px Kalam')]);
P = LOOKS.B; INK = '#161616';
const LOOK = LOOKS.B, BROWN = '#4a3b2e', BLACK = '#161616';

// ---- small 3D helpers ----
const v3 = (x, y, z) => new THREE.Vector3(x, y, z), col3 = h => new THREE.Color(h);
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const ctex = c => { const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return t; };
const scene = new THREE.Scene(), MESHES = [], BILL = [];
const flatVS = `varying vec3 vN; varying vec2 vUv; varying vec3 vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const LAMPW = { value: new THREE.Vector3(-1.6, 2.0, -0.72) };   // the pendant bulb: a warm pool around it, the room a touch dimmer away from it (11 Dec, owner: "the room still feels bland")
const flatFS = `uniform vec3 uC; uniform sampler2D uMap; uniform float uHasMap; uniform vec3 uLamp; varying vec3 vN; varying vec2 vUv; varying vec3 vW;
void main(){ vec3 L = normalize(vec3(0.35, 0.8, 0.5)); float k = 0.9 + 0.2 * max(dot(normalize(vN), L), 0.0);
  vec4 m = texture2D(uMap, vUv); vec3 c = mix(uC, m.rgb, uHasMap * m.a); vec3 dl = vW - uLamp; float pool = exp(-dot(dl, dl) / (2.0 * 1.15 * 1.15));
  c *= vec3(0.92) + vec3(0.17, 0.12, 0.03) * pool; c *= 1.0 - 0.08 * smoothstep(1.9, 3.1, vW.y);
  gl_FragColor = vec4(min(c * k, vec3(1.0)), 1.0); }`;
const blank = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); blank.needsUpdate = true;
const flat = (hexc, map) => new THREE.ShaderMaterial({ vertexShader: flatVS, fragmentShader: flatFS, side: THREE.DoubleSide,
  uniforms: { uC: { value: col3(hexc) }, uMap: { value: map || blank }, uHasMap: { value: map ? 1 : 0 }, uLamp: LAMPW } });
function add(geo, mat, pos, o = {}) { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); if (o.rot) m.rotation.set(...o.rot);
  m.userData.strong = !!o.strong; m.userData.noInk = !!o.noInk; m.userData.idg = o.idg; (o.parent || scene).add(m); MESHES.push(m); return m; }
const box = (w, h, d, c, pos, o = {}) => add(new THREE.BoxGeometry(w, h, d), flat(c, o.map), pos, o);
const cyl = (r0, r1, h, c, pos, o = {}) => add(new THREE.CylinderGeometry(r0, r1, h, 40), flat(c), pos, o);
// a cut-out: design region (x0, y0, w, h) in lab.html pixels, anchored at design point (ax, ay) = the mesh origin; ppm design px per metre
function cut(x0, y0, w, h, ax, ay, ppm, o = {}) {
  const res = o.res || 2, c = cv(Math.round(w * res), Math.round(h * res)), t = ctex(c);
  const g = new THREE.PlaneGeometry(w / ppm, h / ppm); g.translate((x0 + w / 2 - ax) / ppm, (ay - (y0 + h / 2)) / ppm, 0);
  const mat = o.soft ? new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide })
                     : new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide });
  const m = new THREE.Mesh(g, mat); if (!o.soft) m.userData.sprite = t; m.userData.noInk = !!o.soft; m.userData.strong = !!o.strong;
  (o.parent || scene).add(m); MESHES.push(m); if (o.bill !== false) BILL.push(m);
  if (o.pos) m.position.set(...o.pos); if (o.rot) m.rotation.set(...o.rot);
  return { m, t, draw(fn) {   // draw with the kit into its region, then copy into this cut-out's canvas
    C.width = c.width; C.height = c.height; X.setTransform(res, 0, 0, res, -x0 * res, -y0 * res); X.lineJoin = X.lineCap = 'round'; fn();
    const q = c.getContext('2d'); q.clearRect(0, 0, c.width, c.height); q.drawImage(C, 0, 0); t.needsUpdate = true; } };
}

// ======================= THE ROOM (metres; back wall z = -2.2, floor y = 0) =======================
const WALL = LOOK.wall, SAGE = LOOK.counterFront, TOP = LOOK.counterTop, LIGHT = LOOK.fillLight, WOOD = LOOK.wood;
// floor planks + backsplash tiles: textures in the look's background line colour, low contrast
const floorC = cv(2048, 1366); { const q = floorC.getContext('2d'); q.fillStyle = LOOK.floor; q.fillRect(0, 0, 2048, 1366); q.strokeStyle = 'rgba(91,74,58,0.35)'; q.lineWidth = 3;
  for (let i = 0, y = 0; y < 1366; i++, y += 46) { q.beginPath(); q.moveTo(0, y); q.lineTo(2048, y); q.stroke(); for (let x = (i % 3) * 140; x < 2048; x += 420) { q.beginPath(); q.moveTo(x, y); q.lineTo(x, y + 46); q.stroke(); } } }
add(new THREE.PlaneGeometry(9, 6), flat(LOOK.floor, ctex(floorC)), [0, 0, 0.8], { rot: [-Math.PI / 2, 0, 0] });
add(new THREE.PlaneGeometry(9, 3.4), flat(WALL), [0, 1.7, -2.2]);
add(new THREE.PlaneGeometry(6, 3.4), flat(WALL), [-3.3, 1.7, 0.8], { rot: [0, Math.PI / 2, 0] });
box(9, 0.08, 0.02, LIGHT, [0, 0.04, -2.19]);   // skirting
// back counter along the wall (sage doors, cream top) + tiled backsplash
const tileC = cv(1600, 230); { const q = tileC.getContext('2d'); q.fillStyle = LOOK.splash; q.fillRect(0, 0, 1600, 230); q.strokeStyle = 'rgba(91,74,58,0.45)'; q.lineWidth = 3;
  for (let x = 0; x < 1600; x += 58) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, 230); q.stroke(); } for (const y of [76, 153]) { q.beginPath(); q.moveTo(0, y); q.lineTo(1600, y); q.stroke(); } }
box(4.0, 0.56, 0.012, LOOK.splash, [-1.25, 1.22, -2.19], { map: ctex(tileC) });
box(4.0, 0.86, 0.58, SAGE, [-1.25, 0.43, -1.9]);
box(4.04, 0.045, 0.62, TOP, [-1.25, 0.88, -1.89]);
for (let i = 0; i < 6; i++) { const x = -3.12 + i * 0.67 + 0.33; box(0.63, 0.7, 0.02, SAGE, [x, 0.43, -1.6]); box(0.16, 0.022, 0.02, LOOK.bgLine, [x, 0.72, -1.585]); }
// window over the back counter: animated night view, cream frame + cross, sill
const WIN = { x0: -2.25, x1: -1.0, y0: 1.56, y1: 2.56 };
const view = cut(205, 150, 395, 320, 205 + 395 / 2, 150 + 320 / 2, 395 / (WIN.x1 - WIN.x0), { bill: false, pos: [(WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, -2.195], res: 2.4 });
view.m.userData.sprite = null; view.m.material.alphaTest = 0;   // opaque glass
{ const fw = 0.07, fd = 0.07, cx = (WIN.x0 + WIN.x1) / 2, cy = (WIN.y0 + WIN.y1) / 2, ww = WIN.x1 - WIN.x0, hh = WIN.y1 - WIN.y0;
  box(ww + 2 * fw, fw, fd, LIGHT, [cx, WIN.y1 + fw / 2, -2.17]); box(fw, hh, fd, LIGHT, [WIN.x0 - fw / 2, cy, -2.17]); box(fw, hh, fd, LIGHT, [WIN.x1 + fw / 2, cy, -2.17]);
  box(0.05, hh, 0.05, LIGHT, [cx, cy, -2.18]); box(ww, 0.05, 0.05, LIGHT, [cx, cy + 0.05, -2.18]);
  box(ww + 0.3, 0.05, 0.24, LIGHT, [cx, WIN.y0 - 0.025, -2.09]); }
const SILL = WIN.y0;
// wall clock (ticks every second; red-brown second hand at half strength, like the flat look)
const clk = cut(1063, 143, 144, 144, 1135, 215, 144 / 0.34, { bill: false, pos: [0.35, 2.3, -2.185] });
// island in front of the hero: sage body, cream top, four doors with handle bars, sink, tap, kettle, dish rack + plates
const ISL = { x0: -2.3, x1: 0.8, z0: -1.05, z1: -0.4, top: 0.93 };
box(ISL.x1 - ISL.x0, 0.88, ISL.z1 - ISL.z0, SAGE, [(ISL.x0 + ISL.x1) / 2, 0.44, (ISL.z0 + ISL.z1) / 2]);
box(ISL.x1 - ISL.x0 + 0.06, 0.05, ISL.z1 - ISL.z0 + 0.06, TOP, [(ISL.x0 + ISL.x1) / 2, ISL.top - 0.025, (ISL.z0 + ISL.z1) / 2]);
for (let i = 0; i < 4; i++) { const dw = (ISL.x1 - ISL.x0 - 0.1) / 4, x = ISL.x0 + 0.05 + dw * (i + 0.5); box(dw - 0.05, 0.74, 0.02, SAGE, [x, 0.45, ISL.z1 + 0.01]); box(0.2, 0.024, 0.02, LOOK.bgLine, [x, 0.74, ISL.z1 + 0.025]); }
box(0.56, 0.004, 0.32, '#cfd5dc', [-1.15, ISL.top + 0.002, -0.76]);   // sink
const TAP = new THREE.CatmullRomCurve3([v3(-1.15, ISL.top, -0.95), v3(-1.15, 1.13, -0.95), v3(-1.15, 1.19, -0.88), v3(-1.15, 1.16, -0.8), v3(-1.15, 1.1, -0.78)]);
add(new THREE.TubeGeometry(TAP, 40, 0.018, 16), flat('#c9ced5'), [0, 0, 0]);
const TIP = v3(-1.15, 1.085, -0.78);
const dropM = add(new THREE.SphereGeometry(0.016, 20, 14), flat(BLUE), [TIP.x, TIP.y, TIP.z]);
const ripM = add(new THREE.RingGeometry(0.03, 0.04, 40), new THREE.MeshBasicMaterial({ color: col3(LOOK.bgLine), transparent: true, depthWrite: false }), [TIP.x, ISL.top + 0.006, TIP.z], { rot: [-Math.PI / 2, 0, 0], noInk: true });
// kettle (left end of the island)
const KET = v3(-1.95, ISL.top, -0.68);
add(new THREE.SphereGeometry(0.13, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), flat('#d0d4da'), [KET.x, KET.y + 0.05, KET.z]);
cyl(0.13 * Math.sin(Math.PI * 0.62), 0.13 * Math.sin(Math.PI * 0.62), 0.05, '#d0d4da', [KET.x, KET.y + 0.025, KET.z]);
cyl(0.025, 0.035, 0.03, '#d0d4da', [KET.x, KET.y + 0.19, KET.z]);
add(new THREE.CylinderGeometry(0.014, 0.022, 0.12, 16), flat('#d0d4da'), [KET.x + 0.15, KET.y + 0.1, KET.z], { rot: [0, 0, -0.9] });
add(new THREE.TorusGeometry(0.07, 0.012, 10, 24, Math.PI), flat(LOOK.bgLine), [KET.x - 0.02, KET.y + 0.14, KET.z], { rot: [0, Math.PI / 2, 0] });
const steamC = cut(140, 395, 110, 210, 190, 600, 440, { soft: true, pos: [KET.x + 0.02, KET.y + 0.2, KET.z] });
// dish rack with six clean plates (right end of the island)
box(0.5, 0.05, 0.22, LIGHT, [0.45, ISL.top + 0.025, -0.78]);
for (let i = 0; i < 6; i++) cyl(0.11, 0.11, 0.014, '#ffffff', [0.27 + i * 0.072, ISL.top + 0.15, -0.78], { rot: [0, 0, Math.PI / 2 - 0.08], idg: 'plate' + i });
// cloth under the wiping hand (black ink: the hero touches it)
const clothM = box(0.2, 0.006, 0.09, '#6fa8dc', [-1.0, ISL.top + 0.004, -0.95], { strong: true });
// table + the hard thing on the RIGHT: laptop with the blank report, DUE FRI note, red glow, storm cloud, shake marks
const TB = { x: 1.8, z: -0.9, top: 0.74 };
box(0.95, 0.04, 0.62, LOOK.table, [TB.x, TB.top - 0.02, TB.z]);
for (const [dx, dz] of [[-0.42, -0.26], [0.42, -0.26], [-0.42, 0.26], [0.42, 0.26]]) box(0.04, TB.top - 0.04, 0.04, WOOD, [TB.x + dx, (TB.top - 0.04) / 2, TB.z + dz]);
const glowC = cv(512, 512); { const q = glowC.getContext('2d'), g = q.createRadialGradient(256, 256, 30, 256, 256, 256); g.addColorStop(0, 'rgba(232,57,47,0.55)'); g.addColorStop(0.6, 'rgba(232,57,47,0.2)'); g.addColorStop(1, 'rgba(232,57,47,0)'); q.fillStyle = g; q.fillRect(0, 0, 512, 512); }
const glowM = add(new THREE.PlaneGeometry(2.0, 1.7), new THREE.MeshBasicMaterial({ map: ctex(glowC), transparent: true, depthWrite: false }), [TB.x, 0.98, TB.z - 0.3], { noInk: true }); BILL.push(glowM);
const LAP = new THREE.Group(); LAP.position.set(TB.x, TB.top, TB.z + 0.02); scene.add(LAP);
box(0.48, 0.022, 0.33, '#c7ccd3', [0, 0.011, 0], { parent: LAP, strong: true });
const LID = new THREE.Group(); LID.position.set(0, 0.022, -0.165); LID.rotation.x = -0.2; LAP.add(LID);
box(0.48, 0.31, 0.016, '#3b4048', [0, 0.155, 0], { parent: LID, strong: true });
const SCR = { w: 0.43, h: 0.255 }, scrC = cv(860, 510), scrT = ctex(scrC);
add(new THREE.PlaneGeometry(SCR.w, SCR.h), new THREE.MeshBasicMaterial({ map: scrT }), [0, 0.162, 0.0085], { parent: LID });
const note = cut(-60, -50, 120, 100, 0, 0, 120 / 0.115, { bill: false, parent: LID, pos: [0.205, 0.29, 0.02], rot: [0, 0, -0.16], strong: true });
const cloud = cut(0, 85, 400, 300, 200, 200, 870, { pos: [TB.x, 1.25, TB.z - 0.05] });
const marks = cut(-140, 50, 680, 300, 200, 200, 870, { soft: true, pos: [TB.x, 0.93, TB.z + 0.05] });
marks.m.scale.x = 1.18; marks.m.material.depthTest = false; marks.m.renderOrder = 5;   // the perspective makes the lid look wider: push the marks clear of it, never hidden behind it (11 Dec fix)
// sparkles on "spotless" (counter, plates, sink)
const SPK = [[-0.95, 1.0, -0.86, 26], [0.36, 1.18, -0.74, 22], [0.62, 1.12, -0.74, 16], [-1.45, 0.98, -0.66, 14]].map(([x, y, z, s]) => ({ s, c: cut(-40, -40, 80, 80, 0, 0, 440, { soft: true, pos: [x, y, z] }) }));
// the hero, the cat, the plant
const HERO = v3(-0.6, 0, -1.02);
const hero = cut(540, 228, 520, 852, 820, 1077, 440, { pos: [HERO.x, HERO.y, HERO.z] });
const catC = cut(220, 370, 240, 115, 320, 480, 440, { pos: [-1.95, SILL, -2.08] });
const plantC = cut(470, 340, 180, 142, 560, 478, 440, { pos: [-1.2, SILL, -2.08] });

// ======================= LIVED-IN DRESSING + MORE LIFE (11 Dec, owner: "What about life? The room still feels bland") =======================
// Rule kept: nothing new crosses the face or the laptop; life is slow, small and never a meaning colour (no red).
const MUST = '#e6b655', DUSTY = '#7d9cc0', DSAGE = '#6e9481', TERRA = '#d98c5f';
const gradC = (r, g, b, a) => { const c = cv(256, 256), q = c.getContext('2d'), gr = q.createRadialGradient(128, 128, 4, 128, 128, 128);
  gr.addColorStop(0, `rgba(${r},${g},${b},${a})`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`); q.fillStyle = gr; q.fillRect(0, 0, 256, 256); return ctex(c); };
const SHADOW = gradC(74, 59, 46, 0.42), WARMG = gradC(255, 214, 140, 0.55);
const shadow = (x, z, w, d) => add(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: SHADOW, transparent: true, depthWrite: false }), [x, 0.004, z], { rot: [-Math.PI / 2, 0, 0], noInk: true });
// contact shadows so nothing floats
shadow((ISL.x0 + ISL.x1) / 2, (ISL.z0 + ISL.z1) / 2 + 0.05, ISL.x1 - ISL.x0 + 0.6, 1.2); shadow(TB.x, TB.z, 1.4, 1.0); shadow(-1.25, -1.75, 4.4, 0.8);
// fridge (pale aqua, retro) at the right end of the back counter: magnets + a child's drawing
const FR = { x: 1.18, z: -1.86 };
box(0.72, 1.78, 0.66, '#b9d3d8', [FR.x, 0.89, FR.z]); box(0.72, 0.012, 0.01, LOOK.bgLine, [FR.x, 1.22, FR.z + 0.335]);
box(0.03, 0.34, 0.04, '#e8eef0', [FR.x - 0.28, 1.46, FR.z + 0.35]); box(0.03, 0.5, 0.04, '#e8eef0', [FR.x - 0.28, 0.8, FR.z + 0.35]);
shadow(FR.x, FR.z + 0.1, 1.0, 0.9);
const drawC = cv(220, 270); { const q = drawC.getContext('2d'); q.fillStyle = '#fbf7ee'; q.fillRect(0, 0, 220, 270); q.lineCap = q.lineJoin = 'round';
  q.fillStyle = '#f6c445'; q.beginPath(); q.arc(165, 55, 26, 0, 7); q.fill(); q.strokeStyle = '#f6c445'; q.lineWidth = 6;
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; q.beginPath(); q.moveTo(165 + Math.cos(a) * 36, 55 + Math.sin(a) * 36); q.lineTo(165 + Math.cos(a) * 50, 55 + Math.sin(a) * 50); q.stroke(); }
  q.fillStyle = '#7d9cc0'; q.fillRect(40, 150, 110, 80); q.fillStyle = '#d98c5f'; q.beginPath(); q.moveTo(30, 152); q.lineTo(95, 95); q.lineTo(160, 152); q.fill();
  q.fillStyle = '#5b4a3a'; q.fillRect(82, 185, 26, 45); q.fillStyle = '#7db37e'; q.fillRect(0, 230, 220, 40); }
box(0.2, 0.25, 0.004, '#ffffff', [FR.x + 0.06, 1.48, FR.z + 0.333], { map: ctex(drawC), rot: [0, 0, 0.05] });
for (const [dx, dy, c] of [[0.06, 1.62, DSAGE], [-0.1, 1.05, MUST], [0.16, 0.98, DUSTY], [0.02, 0.86, TERRA]]) cyl(0.022, 0.022, 0.02, c, [FR.x + dx, dy, FR.z + 0.345], { rot: [Math.PI / 2, 0, 0] });
// open wood shelf over the back counter (right of the hero's head): jars, mugs, books
box(0.74, 0.04, 0.22, WOOD, [0.36, 1.78, -2.09]); for (const x of [0.08, 0.64]) box(0.03, 0.1, 0.14, WOOD, [x, 1.71, -2.12]);
cyl(0.05, 0.05, 0.15, '#dfe8e4', [0.08, 1.875, -2.09]); cyl(0.052, 0.052, 0.03, MUST, [0.08, 1.965, -2.09]);
cyl(0.045, 0.045, 0.12, '#e9d9b8', [0.2, 1.86, -2.09]); cyl(0.047, 0.047, 0.03, DSAGE, [0.2, 1.935, -2.09]);
for (const [x, c] of [[0.32, MUST], [0.43, DUSTY]]) { cyl(0.042, 0.042, 0.09, c, [x, 1.845, -2.06]); add(new THREE.TorusGeometry(0.026, 0.008, 8, 16), flat(c), [x + 0.05, 1.845, -2.06]); }
[[0.53, 0.22, DSAGE], [0.575, 0.19, TERRA], [0.62, 0.21, DUSTY]].forEach(([x, h, c]) => box(0.038, h, 0.15, c, [x, 1.8 + h / 2, -2.1]));
// fruit bowl on the far left of the back counter (by the hero's hand it was clutter), soap by the sink
add(new THREE.SphereGeometry(0.13, 28, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), flat(DUSTY), [-2.95, 1.0, -1.9]);
for (const [dx, dz] of [[-0.05, 0.02], [0.05, -0.01], [0.0, -0.05]]) add(new THREE.SphereGeometry(0.05, 20, 14), flat('#f0a04b'), [-2.95 + dx, 0.95, -1.9 + dz]);
cyl(0.034, 0.034, 0.15, '#7db37e', [-1.55, ISL.top + 0.075, -0.95]); cyl(0.008, 0.008, 0.05, '#f3ead9', [-1.55, ISL.top + 0.17, -0.95]);
// rug under the table, a chair at its right side
{ const rc = cv(512, 512), q = rc.getContext('2d'); q.fillStyle = '#f3ead9'; q.beginPath(); q.arc(256, 256, 256, 0, 7); q.fill(); q.fillStyle = '#9db4c8'; q.beginPath(); q.arc(256, 256, 228, 0, 7); q.fill();
  q.strokeStyle = '#f3ead9'; q.lineWidth = 10; for (const r of [150, 80]) { q.beginPath(); q.arc(256, 256, r, 0, 7); q.stroke(); }
  add(new THREE.CircleGeometry(0.5, 64), new THREE.MeshBasicMaterial({ map: ctex(rc), transparent: true }), [TB.x, 0.006, TB.z + 0.05], { rot: [-Math.PI / 2, 0, 0] }).scale.set(1.9, 1.35, 1); }
{ const cx = TB.x + 0.66, cz = TB.z; box(0.42, 0.04, 0.42, WOOD, [cx, 0.45, cz]); for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) box(0.035, 0.43, 0.035, WOOD, [cx + dx, 0.215, cz + dz]);
  box(0.035, 0.45, 0.4, WOOD, [cx + 0.19, 0.7, cz]); box(0.04, 0.1, 0.42, LOOK.table, [cx + 0.19, 0.88, cz]); shadow(cx, cz, 0.7, 0.7); }
// curtains on a rod over the window (sway in a breeze), fairy lights across the glass (twinkle)
cyl(0.015, 0.015, WIN.x1 - WIN.x0 + 0.7, WOOD, [(WIN.x0 + WIN.x1) / 2, 2.7, -2.12], { rot: [0, 0, Math.PI / 2] });
const CURT = [[WIN.x0 - 0.06, -1], [WIN.x1 + 0.06, 1]].map(([x, s]) => ({ s, c: cut(-20, 0, 170, 500, 65, 0, 440, { bill: false, pos: [x, 2.69, -2.115] }) }));
const FL = []; { const n = 9, xa = WIN.x0 - 0.02, xb = WIN.x1 + 0.02, pts = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push(v3(lerp(xa, xb, u), 2.6 - Math.sin(u * Math.PI) * 0.16, -2.105)); }
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.004, 6), flat(LOOK.bgLine), [0, 0, 0], { noInk: true });
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, p = [lerp(xa, xb, u), 2.6 - Math.sin(u * Math.PI) * 0.16 - 0.025, -2.1];
    const b = add(new THREE.SphereGeometry(0.02, 14, 10), new THREE.MeshBasicMaterial({ color: col3('#ffd98a') }), p);
    const g = add(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ map: WARMG, transparent: true, depthWrite: false }), [p[0], p[1], p[2] + 0.01], { noInk: true });
    FL.push({ b, g, ph: i * 2.39 }); } }
// pendant lamp over the island (left of the hero, clear of his head): sways slowly; warm glow; a moth circles it
const LAMP = new THREE.Group(); LAMP.position.set(-1.6, 3.4, -0.72); scene.add(LAMP);
cyl(0.006, 0.006, 1.2, LOOK.bgLine, [0, -0.6, 0], { parent: LAMP, noInk: true });
add(new THREE.CylinderGeometry(0.05, 0.19, 0.2, 40, 1, true), flat(TERRA), [0, -1.3, 0], { parent: LAMP });
const bulb = add(new THREE.SphereGeometry(0.05, 20, 14), new THREE.MeshBasicMaterial({ color: col3('#fff1c4') }), [0, -1.4, 0], { parent: LAMP });
const lampGlow = add(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: WARMG, transparent: true, depthWrite: false }), [0, 0, 0], { noInk: true }); BILL.push(lampGlow);
const mothC = cut(-120, -60, 240, 150, 0, 0, 440, { soft: true });
// big floor plant left of the island (sways)
cyl(0.16, 0.12, 0.34, TERRA, [-2.75, 0.17, -0.25]); shadow(-2.75, -0.25, 0.6, 0.5);
const bigPlant = cut(-320, -620, 640, 630, 0, 0, 440, { pos: [-2.75, 0.34, -0.25] });
function leaf(x, y, ang, L, W, fill) { const pts = [];
  for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([u * L, -Math.sin(u * Math.PI) * W * (1 - 0.35 * u)]); }
  for (let i = 9; i >= 1; i--) { const u = i / 10; pts.push([u * L, Math.sin(u * Math.PI) * W * (1 - 0.35 * u)]); }
  const c = Math.cos(ang), s = Math.sin(ang), R = ([a, b]) => [x + a * c - b * s, y + a * s + b * c];
  ink(pts.map(R), { closed: true, fill, bg: true, w: 6 }); ink([R([0, 0]), R([L * 0.82, 0])], { bg: true, w: 3.5 }); }
function drawBigPlant(t) { const gust = Math.max(0, Math.sin(t * 0.7 - 0.6)) * 0.035;
  [[-2.25, 210, 175, 56], [-1.95, 330, 195, 60], [-1.6, 400, 205, 62], [-1.28, 315, 190, 58], [-0.95, 215, 170, 52], [-1.75, 150, 150, 48]].forEach(([a, sl, L, W], i) => {
    const sw = Math.sin(t * 1.05 + i * 0.9) * 0.03 + gust, an = a + sw, ex = Math.cos(an) * sl, ey = Math.sin(an) * sl;
    S(1300 + i); ink([[0, 0], [ex * 0.5 + Math.cos(an + 1.57) * 10, ey * 0.5], [ex, ey]], { bg: true, w: 5, col: '#4f7a55' });
    leaf(ex, ey, an + (a < -1.6 ? -0.35 : 0.35) + sw, L, W, i % 2 ? '#7db37e' : '#68a06c'); }); }
function drawCurtain(t, s) { const b = (Math.sin(t * 1.3 + (s > 0 ? 1.1 : 0)) * 0.6 + Math.sin(t * 0.53 + 2) * 0.4) * 16;
  S(1400 + s); const L = [], Rr = [];
  for (let i = 0; i <= 8; i++) { const u = i / 8, w = u * u * b; L.push([8 + w + Math.sin(u * 6 + t) * 3, u * 490]); Rr.push([122 + w - Math.sin(u * 5 + t * 1.2) * 3, u * 490]); }
  ink([[8, 0], [122, 0], ...Rr, ...L.reverse()], { closed: true, sharp: false, fill: MUST, bg: true, w: 7 });
  for (const fx of [45, 85]) ink([[fx, 12], [fx + b * 0.35, 260], [fx + b * 0.8, 470]], { bg: true, w: 4 }); }

// ---- drawing each frame with the kit ----
function drawHero(t) {
  const ph = wipePhase(t), bob = Math.sin(ph) * 3, hx = 820, ny = 520 + bob * 0.5;
  S(205); rect(hx - 64, 880, 128, 196, { fill: PANTS, w: 10 }); ink([[hx, 940], [hx, 1074]], { w: 7 });
  S(200); torso([hx, ny], [hx + 6, 900], 88, 74, SWEATER); ink([[hx - 32, ny + 12], [hx, ny + 26], [hx + 32, ny + 12]], { w: 7 });
  const wx = 650 + Math.cos(ph) * 52, wy = 650 + Math.sin(ph) * 7;   // hands rest on the island top (0.95 m)
  S(210); tube([[hx - 70, ny + 30], [hx - 120, 598], [wx + 12, wy - 6]], 32, SWEATER);
  S(211); tube([[hx + 70, ny + 30], [hx + 128, 596], [992, 644]], 32, SWEATER);
  hand(wx + 10, wy - 8, 22); hand(992, 640, 22);
  const e = faceAt(t); head(hx + e.turn * 10, 392 + bob, 114, e, { s: 260 });
  return { wx, ph, e };
}
function drawScreen(t, k) {   // the blank report (inner screen area of lab.html's laptop), cursor blinks once a second
  const q = scrC.getContext('2d'), w = scrC.width / 0.88, h = scrC.height;
  q.fillStyle = '#fff'; q.fillRect(0, 0, scrC.width, h); q.fillStyle = '#2b5fb4'; q.fillRect(0, 0, scrC.width, w * 0.05);
  q.fillStyle = '#eef1f5'; q.fillRect(0, w * 0.05, w * 0.1, h); q.fillRect(scrC.width - w * 0.1, w * 0.05, w * 0.1, h);
  q.fillStyle = '#c3c9d1'; q.fillRect(w * 0.15, w * 0.09, w * 0.34, w * 0.025);
  if ((t % 1.0) < 0.55) { q.fillStyle = INK; q.fillRect(w * 0.15, w * 0.14, w * 0.02 * k, w * 0.1 * k); }
  scrT.needsUpdate = true;
}
function drawCloud(bolt) {   // lab.html laptop()'s storm cloud + bolt, at cx 200, cy 200, w 400 (bolt tip ends on the bezel)
  const cx = 200, cy = 200, w = 400; S(311);
  for (const [dx, dy, r] of [[-0.3, 0.04, 0.17], [-0.1, -0.06, 0.21], [0.13, -0.03, 0.19], [0.32, 0.05, 0.15], [0, 0.08, 0.2]]) oval(cx + dx * w, cy + dy * w, r * w, r * w * 0.85, { fill: '#5b626e', w: 9, wob: 0.03 });
  X.fillStyle = '#5b626e'; X.fillRect(cx - w * 0.36, cy + w * 0.02, w * 0.7, w * 0.1);
  if (bolt) ink([[cx - w * 0.04, cy + w * 0.12], [cx - w * 0.14, cy + w * 0.273], [cx - w * 0.03, cy + w * 0.265], [cx - w * 0.12, cy + w * 0.41], [cx + w * 0.1, cy + w * 0.205], [cx - w * 0.01, cy + w * 0.214], [cx + w * 0.06, cy + w * 0.12]], { closed: true, sharp: true, fill: '#ffd23f', w: 7 });
}
function drawMarks() { const x = 200, my = 200, w = 400;
  for (const s of [-1, 1]) for (const q of [0, 1]) { const ex = x + s * (w * 0.62 + q * w * 0.08); ink(arc(ex - s * w * 0.3, my, w * 0.3 + q * w * 0.08, w * (0.16 + q * 0.05), s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5, 8), { w: 8, col: RED }); } }
function drawNote() { S(305); ink([[-48, -36], [48, -36], [48, 44], [-48, 44]], { closed: true, sharp: true, fill: '#ffe066', w: 7 });
  X.fillStyle = RED; X.font = '26px PopB'; X.textAlign = 'center'; X.fillText('DUE', 0, -2); X.fillText('FRI', 0, 29); X.textAlign = 'left'; }

// ======================= RENDER PIPELINE (ink pass copied from round 4 mono_red_v3; + boil tick, + black lines on the hard thing) =======================
const glc = document.createElement('canvas'); glc.width = RW; glc.height = RH;
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(RW, RH, false); R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const colorRT = new THREE.WebGLRenderTarget(RW, RH, { samples: 4 });
const idRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const nrmRT = new THREE.WebGLRenderTarget(RW, RH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(RW, RH) });
const cutVS = `varying vec2 vUv; varying vec3 vNv; void main(){ vUv = uv; vNv = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const nrmMats = {}, IDG = {};
function prep() { MESHES.forEach((m, i) => { if (m.userData.idMat) return;
  const k = m.userData.idg ? (IDG[m.userData.idg] ??= i + 1) : i + 1;
  const col = new THREE.Color(((k * 37) % 251) / 255, ((k * 91) % 241) / 255, m.userData.strong ? 1.0 : ((k * 53) % 239) / 255 * 0.9), side = m.material.side;
  m.userData.mat = m.material;
  if (m.userData.sprite) { const map = { value: m.userData.sprite };
    m.userData.idMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map, col: { value: col } }, fragmentShader: `uniform sampler2D map; uniform vec3 col; varying vec2 vUv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(col, 1.0); }` });
    m.userData.nMat = new THREE.ShaderMaterial({ vertexShader: cutVS, side, uniforms: { map }, fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying vec3 vNv; void main(){ if (texture2D(map, vUv).a < 0.5) discard; gl_FragColor = vec4(normalize(vNv) * 0.5 + 0.5, 1.0); }` }); }
  else { m.userData.idMat = new THREE.MeshBasicMaterial({ color: col, side }); m.userData.nMat = (nrmMats[side] ??= new THREE.MeshNormalMaterial({ side })); } }); }
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const fsVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const noiseGLSL = `
float hsh(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const inkMat = new THREE.ShaderMaterial({ vertexShader: fsVS, uniforms: { tC: { value: colorRT.texture }, tId: { value: idRT.texture }, tN: { value: nrmRT.texture }, tD: { value: nrmRT.depthTexture },
  uRes: { value: new THREE.Vector2(RW, RH) }, uR: { value: 3.0 * SSK }, uNear: { value: 0.1 }, uFar: { value: 30 }, uInk: { value: col3(BROWN) }, uInk2: { value: col3(BLACK) }, uTick: { value: 0 } },
  fragmentShader: `uniform sampler2D tC, tId, tN, tD; uniform vec2 uRes; uniform float uR, uNear, uFar, uTick; uniform vec3 uInk, uInk2; varying vec2 vUv;
  ${noiseGLSL}
  float lin(vec2 uv){ float z = texture2D(tD, uv).x * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
  void main(){
    vec2 px = 1.0 / uRes; float tk = uTick * 3.7;
    vec2 wob = (vec2(vnoise(vec3(vUv * 90.0, 1.0 + tk)), vnoise(vec3(vUv * 90.0, 7.0 + tk))) - 0.5) * 2.4 * px;
    vec2 uv = vUv + wob; vec3 id0 = texture2D(tId, uv).rgb; vec3 n0 = texture2D(tN, uv).rgb * 2.0 - 1.0; float d0 = lin(uv);
    float line = 0.0, strong = id0.b > 0.97 ? 1.0 : 0.0; float rr = uR * (0.85 + 0.3 * vnoise(vec3(vUv * 40.0, 3.0 + tk)));
    for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; vec2 o = vec2(cos(a), sin(a));
      for (int k = 1; k <= 2; k++) { vec2 so = o * rr * float(k) * 0.5 * px;
        vec3 id1 = texture2D(tId, uv + so).rgb; if (distance(id1, id0) > 0.01) { line = 1.0; if (id1.b > 0.97) strong = 1.0; }
        if (k == 1) { vec3 n1 = texture2D(tN, uv + so).rgb * 2.0 - 1.0; if (dot(n0, n1) < 0.55) line = max(line, 0.9); }
        if (i < 6) { float da = lin(uv + so), db = lin(uv - so); if (abs(da + db - 2.0 * d0) / d0 > 0.035) line = 1.0; } } }
    vec3 c = texture2D(tC, vUv).rgb; c = mix(c, mix(uInk, uInk2, strong), line * mix(0.8, 0.95, strong));
    float vg = clamp(length((vUv - 0.5) * vec2(1.0, 0.75)) * 1.45, 0.0, 1.0); gl_FragColor = vec4(c * (1.0 - 0.16 * pow(vg, 2.4)), 1.0); }` });
const camera = new THREE.PerspectiveCamera(40, OW / OH, 0.1, 30);
function render3D() { prep();
  const noInk = MESHES.filter(m => m.userData.noInk && m.visible);
  R.setRenderTarget(colorRT); R.setClearColor(col3(WALL)); R.clear(); R.render(scene, camera);
  noInk.forEach(m => m.visible = false);
  MESHES.forEach(m => m.material = m.userData.idMat); R.setRenderTarget(idRT); R.setClearColor(0x000000); R.clear(); R.render(scene, camera);
  MESHES.forEach(m => m.material = m.userData.nMat); R.setRenderTarget(nrmRT); R.clear(); R.render(scene, camera);
  MESHES.forEach(m => m.material = m.userData.mat); noInk.forEach(m => m.visible = true);
  fsQuad.material = inkMat; R.setRenderTarget(null); R.render(fsScene, fsCam); }

// ======================= CAMERA: push in, swing right to the report on "The report", crash in on "a blank page", creep =======================
// local t: spotless 1.50, The report 2.40, left it 3.88, blank 4.50, blinking cursor 5.58
const CAM = [[0, [-0.95, 1.6, 2.9], [-0.6, 1.2, -1.2], 40], [2.3, [-0.8, 1.56, 2.55], [-0.6, 1.2, -1.2], 40],
  [3.15, [0.75, 1.5, 2.75], [0.45, 1.12, -1.1], 40], [4.45, [0.8, 1.49, 2.6], [0.47, 1.12, -1.1], 40],
  [4.75, [0.6, 1.38, 1.8], [0.6, 1.12, -1.0], 40], [7.2, [0.56, 1.36, 1.62], [0.54, 1.12, -1.0], 40]];
function camAt(t) { let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
  const [ta, pa, ga, fa] = CAM[i], [tb, pb, gb, fb] = CAM[i + 1], fast = tb - ta < 0.5, k = fast ? 1 - Math.pow(1 - clamp((t - ta) / (tb - ta)), 3) : ease((t - ta) / (tb - ta));
  const p = v3(...pa).lerp(v3(...pb), k), g = v3(...ga).lerp(v3(...gb), k);
  if (t > 4.5 && t < 4.9) { const a = (1 - (t - 4.5) / 0.4) * 0.012; p.x += Math.sin(t * 83) * a; p.y += Math.cos(t * 71) * a; }   // one small kick on "blank"
  camera.fov = lerp(fa, fb, k); camera.position.copy(p); camera.lookAt(g); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }

// ======================= one frame =======================
const out = document.getElementById('out').getContext('2d'); out.imageSmoothingQuality = 'high';
window.renderAt = t => {
  TICK = Math.floor(t * 8); inkMat.uniforms.uTick.value = TICK; P = LOOK; INK = '#161616';
  camAt(t);
  const h = (() => { let r; hero.draw(() => { r = drawHero(t); }); return r; })();
  clothM.position.x = HERO.x + (h.wx - 820) / 440 + 0.02; clothM.rotation.y = Math.sin(h.ph) * 0.12;
  view.draw(() => windowView(205, 150, 395, 320, t));
  clk.draw(() => clock(1135, 215, 62, t));
  catC.draw(() => cat(320, 446, t)); plantC.draw(() => plant(560, 478, t));
  steamC.draw(() => steam(190, 598, t));
  // drip: forms 0-0.6, falls 0.6-0.8, ripple 0.8-1 (lab.html drip timing)
  { const u = (t % 1.7) / 1.7; ripM.visible = u >= 0.8; dropM.visible = u < 0.8;
    if (u < 0.6) { const k = u / 0.6; dropM.scale.setScalar(0.3 + 0.7 * k); dropM.position.y = TIP.y - 0.012 * k; }
    else if (u < 0.8) { const k = (u - 0.6) / 0.2; dropM.scale.setScalar(1); dropM.position.y = lerp(TIP.y - 0.012, ISL.top + 0.01, k * k); }
    else { const k = (u - 0.8) / 0.2; ripM.scale.setScalar(1 + k * 2.2); ripM.material.opacity = 0.7 * (1 - k); } }
  // sparkles on "spotless"
  const sp = (t > 1.45 && t < 3.2) ? back((t - 1.45) / 0.3) * (1 - ease((t - 2.8) / 0.4)) : 0;
  SPK.forEach(({ s, c }) => { c.m.visible = sp > 0.02; if (sp > 0.02) c.draw(() => sparkle(0, 0, s * sp)); });
  // the hard thing
  const dread = ease((t - 4.45) / 0.3), shake = (t > 4.5 && t < 5.2) ? Math.sin(t * 70) * 0.012 * (1 - (t - 4.5) / 0.7) : 0;
  LAP.position.x = TB.x + shake;
  drawScreen(t, 1 + 0.6 * ease((t - 5.55) / 0.2) * (1 - ease((t - 6.6) / 0.3)));
  note.draw(drawNote);
  glowM.material.opacity = 0.35 + 0.65 * dread;
  const cl = back((t - 4.5) / 0.35); cloud.m.visible = cl > 0.02; cloud.m.scale.setScalar(Math.max(cl, 0.001));
  if (cl > 0.02) cloud.draw(() => drawCloud((t > 4.62 && t < 4.95) || (t > 5.62 && t < 5.85)));
  const sk = dread * (t < 6.2 ? 1 : 0.6); marks.m.visible = sk > 0.02; marks.m.material.opacity = clamp(sk); if (sk > 0.02) marks.draw(drawMarks);
  // new life: lamp sway (+ its warm pool and glow follow), moth, fairy-light twinkle, curtains in a breeze, big plant
  LAMP.rotation.z = Math.sin(t * 0.9) * 0.03 + Math.sin(t * 0.37 + 1) * 0.015; LAMP.rotation.x = Math.sin(t * 0.71) * 0.012; LAMP.updateMatrixWorld(true);
  bulb.getWorldPosition(LAMPW.value); lampGlow.position.copy(LAMPW.value).add(v3(0, 0, 0.06));
  mothC.m.position.copy(LAMPW.value).add(v3(0, -0.02, 0.1)); mothC.draw(() => moth(0, -40, t));
  for (const { b, g, ph } of FL) { const k = 0.55 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.7 + ph)) * (0.7 + 0.3 * Math.sin(t * 0.6 + ph * 1.7));
    b.material.color.set('#e9b85f').lerp(col3('#fff4cf'), k); g.material.opacity = 0.35 + 0.65 * k; }
  for (const { s, c } of CURT) c.draw(() => drawCurtain(t, s));
  bigPlant.draw(() => drawBigPlant(t));
  // cut-outs face the camera (about the vertical)
  for (const m of BILL) { const p = new THREE.Vector3(); m.getWorldPosition(p); m.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z); }
  scene.updateMatrixWorld(true);
  render3D();
  out.clearRect(0, 0, OW, OH); out.drawImage(glc, 0, 0, OW, OH);
  return { cam: camera.position.toArray().map(v => +v.toFixed(2)), face: { turn: +h.e.turn.toFixed(2) } };
};
window.READY3D = true;
