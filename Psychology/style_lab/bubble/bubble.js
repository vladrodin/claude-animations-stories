// Bubble Heads (style lab, style 3, 7 Dec 2026): a cel-shaded toon 3D bedroom with screen-space ink outlines,
// a big-headed toon sleeper, and flat 2D cues (glow, alarm buzz marks, thought bubble + brain + tally) drawn on top.
// Frames A and B are two camera keys of one calm push + orbit (A: establishing, B: the head and the tally).
import * as THREE from 'three';

const W = 1920, H = 1080, SS = 2;                 // render the 3D at 2x and draw it down (clean outlines)
const PAL = {
  ink: '#211a44', wall: '#4f53ad', wallDot: '#5a5fb8', floor: '#6a4f93', plank: '#5d4486', base: '#3c2f6e',
  wood: '#ef9a52', woodDk: '#c9743a', mattress: '#e9e4ff', blanket: '#35c9a8', fold: '#f3f0ff', pillow: '#f6f2ff',
  skin: '#ffc9a3', skinDk: '#e59f86', hair: '#5a3472', stand: '#f2b45e', clock: '#ff7d5a', glow: '#ffe066',
  curtain: '#8a72e0', rug: '#ff8fb1', slipper: '#ffd166', frame: '#f6f2ff', brain: '#ff8fb5', brainDk: '#e8679a',
  minus: '#f0475a', result: '#ffd23f', bubble: '#fffaf0',
};

// ---------- materials ----------
const gradTex = new THREE.DataTexture(new Uint8Array([140, 140, 140, 255, 255, 255, 255, 255]), 2, 1);
gradTex.minFilter = gradTex.magFilter = THREE.NearestFilter; gradTex.needsUpdate = true;
const toon = (c, o = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: gradTex, ...o });
const flat = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });

// ink outline: back faces pushed out along the projected normal by a fixed number of screen pixels (the same width at any distance)
const hullUniforms = { res: { value: new THREE.Vector2(W * SS, H * SS) } };
function hullMat(px) {
  return new THREE.ShaderMaterial({
    uniforms: { ...hullUniforms, w: { value: px * SS }, col: { value: new THREE.Color(PAL.ink) } }, side: THREE.BackSide,
    vertexShader: `uniform float w; uniform vec2 res;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 nv = normalize(normalMatrix * normal);
        vec4 c = projectionMatrix * mv; vec4 c2 = projectionMatrix * (mv + vec4(nv * 0.01, 0.0));
        vec2 d = c2.xy / c2.w - c.xy / c.w; float L = length(d * res); vec2 dir = L > 1e-6 ? d * res / L : vec2(0.0);
        c.xy += dir / res * 2.0 * w * c.w; gl_Position = c; }`,
    fragmentShader: `uniform vec3 col; void main(){ gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }`,
  });
}
// the same outline, but writing focus distance (for the depth-of-field pass)
const FOCUS = { f: { value: 2 }, r0: { value: 0.22 }, r1: { value: 1.2 } };
const cocBody = `uniform float f; uniform float r0; uniform float r1; varying float vz;
  void main(){ float c = smoothstep(r0, r1, abs(vz - f)); gl_FragColor = vec4(c, c, c, 1.0); }`;
const cocMat = new THREE.ShaderMaterial({ uniforms: FOCUS,
  vertexShader: `varying float vz; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vz = -mv.z; gl_Position = projectionMatrix * mv; }`,
  fragmentShader: cocBody });
function cocHull(px) {
  return new THREE.ShaderMaterial({ uniforms: { ...hullUniforms, ...FOCUS, w: { value: px * SS } }, side: THREE.BackSide,
    vertexShader: `uniform float w; uniform vec2 res; varying float vz;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vz = -mv.z; vec3 nv = normalize(normalMatrix * normal);
        vec4 c = projectionMatrix * mv; vec4 c2 = projectionMatrix * (mv + vec4(nv * 0.01, 0.0));
        vec2 d = c2.xy / c2.w - c.xy / c.w; float L = length(d * res); vec2 dir = L > 1e-6 ? d * res / L : vec2(0.0);
        c.xy += dir / res * 2.0 * w * c.w; gl_Position = c; }`,
    fragmentShader: cocBody });
}

// ---------- geometry ----------
// rounded box from a sphere: smooth, continuous normals everywhere, so the outline hull never splits at corners
function rbox(w, h, d, r, ws = 41, hs = 31) {
  const g = new THREE.SphereGeometry(1, ws, hs), p = g.attributes.position, n = g.attributes.normal;
  const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r;
  const sg = v => Math.abs(v) < 1e-6 ? 0 : Math.sign(v);   // exact zeros (seam, poles) stay on the face centre line, no spikes
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    p.setXYZ(i, sg(x) * hx + x * r, sg(y) * hy + y * r, sg(z) * hz + z * r); n.setXYZ(i, x, y, z);
  }
  g.computeBoundingSphere(); return g;
}
const sph = (r = 1, a = 48, b = 32) => new THREE.SphereGeometry(r, a, b);

const scene = new THREE.Scene();
scene.background = new THREE.Color(PAL.base);
const hulls = [];
function add(geo, mat, pos, o = {}) {
  const m = new THREE.Mesh(geo, mat); m.position.set(...pos);
  if (o.rot) m.rotation.set(...o.rot); if (o.scale) m.scale.set(...o.scale);
  m.castShadow = o.cast ?? true; m.receiveShadow = o.recv ?? true;
  if (o.ink !== false) { const h = new THREE.Mesh(geo, hullMat(o.ink ?? 3.2)); h.userData.px = o.ink ?? 3.2; h.castShadow = false; h.receiveShadow = false; m.add(h); hulls.push(h); }
  (o.parent || scene).add(m); return m;
}
function canvasTex(w, h, draw, rep) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t;
}
// soft contact shadow under things that stand on the floor or the bed
const blobTex = canvasTex(256, 256, (q, w, h) => { const g = q.createRadialGradient(128, 128, 10, 128, 128, 128);
  g.addColorStop(0, 'rgba(20,12,50,1)'); g.addColorStop(0.55, 'rgba(20,12,50,0.55)'); g.addColorStop(1, 'rgba(20,12,50,0)'); q.fillStyle = g; q.fillRect(0, 0, w, h); });
function blob(x, y, z, sx, sz, op) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: op, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.scale.set(sx, sz, 1); m.renderOrder = 1; scene.add(m); return m;
}

// ---------- room ----------
const floorTex = canvasTex(1024, 1024, (q, w, h) => { q.fillStyle = PAL.floor; q.fillRect(0, 0, w, h); q.fillStyle = PAL.plank;
  for (let i = 0; i < 8; i++) { q.fillRect(0, i * 128, w, 7); const off = (i * 389) % 1024; q.fillRect(off, i * 128, 7, 128); q.fillRect((off + 512) % 1024, i * 128, 7, 128); } }, [6, 6]);
const floor = add(new THREE.PlaneGeometry(16, 16), toon('#ffffff', { map: floorTex }), [0, 0, 1.5], { rot: [-Math.PI / 2, 0, 0], ink: false, cast: false });
const wallTex = canvasTex(512, 512, (q, w, h) => { q.fillStyle = PAL.wall; q.fillRect(0, 0, w, h); q.fillStyle = PAL.wallDot;
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { q.beginPath(); q.arc(x * 128 + (y % 2) * 64 + 32, y * 128 + 64, 13, 0, 7); q.fill(); } }, [8, 2.5]);
add(new THREE.PlaneGeometry(16, 5), toon('#ffffff', { map: wallTex }), [1.5, 2.5, -2.6], { ink: false, cast: false });
const lwTex = wallTex.clone(); lwTex.repeat.set(8, 2.5); lwTex.needsUpdate = true;
add(new THREE.PlaneGeometry(16, 5), toon('#ffffff', { map: lwTex }), [-3.4, 2.5, 3], { rot: [0, Math.PI / 2, 0], ink: false, cast: false });
// baseboards (they draw the wall/floor join)
add(rbox(16, 0.14, 0.06, 0.02), toon(PAL.fold), [1.5, 0.07, -2.57], { ink: 2.4, cast: false });
add(rbox(0.06, 0.14, 16, 0.02), toon(PAL.fold), [-3.37, 0.07, 3], { ink: 2.4, cast: false });

// window on the back wall: pre-dawn sky, rooftops, stars
const skyTex = canvasTex(512, 600, (q, w, h) => {
  const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#141a5c'); g.addColorStop(0.55, '#2c4aa8'); g.addColorStop(0.85, '#5f8fe0'); g.addColorStop(1, '#9fb8f0');
  q.fillStyle = g; q.fillRect(0, 0, w, h); q.fillStyle = '#e8ecff';
  [[60, 60, 3], [180, 110, 2], [300, 50, 3], [420, 140, 2], [110, 220, 2], [380, 260, 3], [250, 190, 2]].forEach(([x, y, r]) => { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); });
  q.fillStyle = '#fff6d8'; q.beginPath(); q.arc(400, 120, 34, 0, 7); q.fill(); q.fillStyle = '#1e2a78'; q.beginPath(); q.arc(386, 110, 32, 0, 7); q.fill();   // crescent moon
  q.fillStyle = '#1a1f5a'; [[0, 470, 120], [110, 430, 90], [190, 500, 110], [290, 450, 100], [380, 490, 140]].forEach(([x, y, bw]) => { q.fillRect(x, y, bw, h - y); });
  q.fillStyle = '#ffd36e'; [[30, 500], [140, 470], [330, 480], [420, 520]].forEach(([x, y]) => q.fillRect(x, y, 14, 18));
});
const WX = -2.0, WY = 1.75, WW = 1.15, WH = 1.35;
add(new THREE.PlaneGeometry(WW, WH), flat('#ffffff', { map: skyTex }), [WX, WY, -2.585], { ink: false, cast: false, recv: false });
const fr = toon(PAL.frame);
add(rbox(WW + 0.16, 0.1, 0.1, 0.04), fr, [WX, WY + WH / 2 + 0.03, -2.56], { cast: false });
add(rbox(WW + 0.3, 0.1, 0.18, 0.04), fr, [WX, WY - WH / 2 - 0.03, -2.52], { cast: false });   // sill
add(rbox(0.1, WH + 0.12, 0.1, 0.04), fr, [WX - WW / 2 - 0.03, WY, -2.56], { cast: false });
add(rbox(0.1, WH + 0.12, 0.1, 0.04), fr, [WX + WW / 2 + 0.03, WY, -2.56], { cast: false });
add(rbox(0.06, WH, 0.06, 0.025), fr, [WX, WY, -2.57], { cast: false, ink: 2.4 });
add(rbox(WW, 0.06, 0.06, 0.025), fr, [WX, WY, -2.57], { cast: false, ink: 2.4 });
// curtains (soft wavy slabs) and their rail
add(rbox(WW + 1.0, 0.07, 0.07, 0.03), toon(PAL.woodDk), [WX, WY + WH / 2 + 0.2, -2.5], { cast: false });
for (const s of [-1, 1]) for (let k = 0; k < 3; k++)
  add(rbox(0.17, WH + 0.5, 0.1, 0.07), toon(PAL.curtain), [WX + s * (WW / 2 + 0.06 + k * 0.13), WY - 0.08, -2.45 + (k % 2) * 0.04], { cast: false, ink: 2.6 });
// moonlight patch on the floor
const patch = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-0.6, 0), new THREE.Vector2(0.6, 0), new THREE.Vector2(0.95, 1.3), new THREE.Vector2(-0.25, 1.3)])),
  new THREE.MeshBasicMaterial({ color: '#9fc0ff', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }));
patch.rotation.x = Math.PI / 2; patch.position.set(WX + 0.05, 0.004, -2.45); patch.renderOrder = 1; scene.add(patch);
for (let k = 0; k < 2; k++) {   // two soft pane lines inside the patch
  const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 1.3), new THREE.MeshBasicMaterial({ color: PAL.base, transparent: true, opacity: 0.35, depthWrite: false }));
  ln.rotation.x = -Math.PI / 2; ln.position.set(WX + 0.22, 0.006, -1.8); ln.rotation.z = -0.27; ln.renderOrder = 2; if (k) { ln.rotation.z = Math.PI / 2; ln.scale.y = 0.85; ln.position.set(WX + 0.22, 0.006, -1.8); } scene.add(ln);
}
// a picture on the back wall, above the nightstand
const picTex = canvasTex(400, 300, (q, w, h) => { q.fillStyle = '#ffd9a8'; q.fillRect(0, 0, w, h); q.fillStyle = '#ff9a6b'; q.beginPath(); q.arc(270, 120, 55, 0, 7); q.fill();
  q.fillStyle = '#4fb39a'; q.beginPath(); q.moveTo(0, 300); q.lineTo(120, 140); q.lineTo(230, 300); q.fill(); q.fillStyle = '#3a9a83'; q.beginPath(); q.moveTo(150, 300); q.lineTo(290, 170); q.lineTo(400, 300); q.fill(); });
add(rbox(0.72, 0.56, 0.05, 0.03), fr, [1.05, 1.85, -2.57], { cast: false });
add(new THREE.PlaneGeometry(0.58, 0.42), toon('#ffffff', { map: picTex }), [1.05, 1.85, -2.54], { ink: false, cast: false });

// ---------- bed ----------
const BX = -0.3, wood = toon(PAL.wood), woodDk = toon(PAL.woodDk);
add(rbox(1.46, 0.4, 2.0, 0.08), wood, [BX, 0.2, -1.5]);                                   // base, standing on the floor
add(rbox(1.56, 1.38, 0.14, 0.12), wood, [BX, 0.69, -2.48], { cast: false });                                // headboard
add(rbox(1.0, 0.07, 0.03, 0.03), woodDk, [BX, 1.02, -2.405], { ink: false, cast: false });  // headboard groove
add(rbox(1.56, 0.72, 0.12, 0.1), wood, [BX, 0.36, -0.46]);                                 // footboard
add(rbox(1.38, 0.2, 1.88, 0.08), toon(PAL.mattress), [BX, 0.5, -1.47]);                    // mattress 0.40..0.60
blob(BX, 0.003, -1.45, 2.3, 2.9, 0.75);
// pillow, head, blanket
add(rbox(0.98, 0.2, 0.5, 0.09), toon(PAL.pillow), [BX, 0.69, -2.12], { ink: 3.4 });
add(rbox(1.52, 0.34, 1.38, 0.09), toon(PAL.blanket), [BX, 0.55, -1.22], { ink: 3.4 });     // y 0.38..0.72, z -1.91..-0.53: pulled up to the chin
add(sph(1), toon(PAL.blanket), [BX + 0.02, 0.7, -1.36], { scale: [0.4, 0.17, 0.42], ink: 3.4 });      // the tiny body
add(sph(1), toon(PAL.blanket), [BX + 0.02, 0.69, -0.8], { scale: [0.3, 0.075, 0.17], ink: 3.0 });     // one soft lump of feet at the foot end
add(rbox(1.54, 0.12, 0.22, 0.055), toon(PAL.fold), [BX, 0.73, -1.84], { ink: 3.4 });       // turned-down sheet, y 0.67..0.79

// the sleeper's head: local +z = face, local +y = top of the head
const R = 0.35, HEAD = new THREE.Vector3(BX - 0.02, 0.8, -2.12);   // sunk into the pillow: lying flat on his back
const head = new THREE.Group(); head.position.copy(HEAD); scene.add(head);
{ const f = new THREE.Vector3(0.0, 1, 0.28).normalize(), up0 = new THREE.Vector3(0, 0.25, -1);
  const y = up0.sub(f.clone().multiplyScalar(up0.dot(f))).normalize(), x = new THREE.Vector3().crossVectors(y, f);
  head.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, f)); }
const skin = toon(PAL.skin, { emissive: '#4a2418' }), inkM = flat(PAL.ink);
// the face's own clean light: the head ignores the room lights (they crossed the face with two cel steps and the headboard's
// shadow) and gets one fixed key from the camera's upper left, so in every shot the face is clean skin with a single crisp
// shade crescent on its far side.
const skinHead = new THREE.ShaderMaterial({
  uniforms: { lit: { value: new THREE.Color(PAL.skin) }, shade: { value: new THREE.Color('#e9a58e') }, L: { value: new THREE.Vector3(-0.55, 0.7, 0.55).normalize() } },
  vertexShader: `varying vec3 vN; void main() { vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform vec3 lit; uniform vec3 shade; uniform vec3 L; varying vec3 vN;
    void main() { gl_FragColor = vec4(dot(normalize(vN), L) > -0.12 ? lit : shade, 1.0);
    #include <colorspace_fragment>
    }`,
});
add(sph(R, 64, 48), skinHead, [0, 0, 0], { parent: head, ink: 3.8, recv: false });
for (const s of [-1, 1]) add(sph(1), skinHead, [s * R * 0.96, -0.02, -0.03], { parent: head, scale: [0.045, 0.085, 0.07], ink: 3.0, recv: false });   // ears
const hair = toon(PAL.hair);
const cap = add(new THREE.SphereGeometry(R * 1.05, 64, 32, 0, Math.PI * 2, 0, 1.2), hair, [0, 0, 0], { parent: head, rot: [-0.62, 0, 0], ink: 3.8, recv: false });
for (const [a, b, s] of [[-0.42, 0.62, 0.085], [-0.14, 0.7, 0.095], [0.16, 0.69, 0.09], [0.42, 0.6, 0.08]]) {   // fringe tufts
  const dir = new THREE.Vector3(a, b, 0.5).normalize(); add(sph(s, 32, 20), hair, dir.multiplyScalar(R * 0.98).toArray(), { parent: head, scale: [1.15, 0.8, 0.8], ink: 3.2, recv: false });
}
{ const curl = new THREE.TorusGeometry(0.07, 0.022, 12, 32, Math.PI * 1.4);                      // a cowlick
  add(curl, hair, [0.03, R * 1.06, -0.12], { parent: head, rot: [0, Math.PI / 2, 0.4], ink: 2.6 }); }
const onFace = (v, k = 1) => new THREE.Vector3(...v).normalize().multiplyScalar(R * k);
const Z = new THREE.Vector3(0, 0, 1);
function faceMesh(geo, mat, v, k, o = {}) {
  const p = onFace(v, k), m = add(geo, mat, p.toArray(), { parent: head, ink: o.ink ?? false, cast: false, scale: o.scale });
  m.quaternion.setFromUnitVectors(Z, p.clone().normalize()); if (o.spin) m.rotateZ(o.spin); return m;
}
for (const s of [-1, 1]) {
  faceMesh(sph(1, 40, 28), flat('#ffffff'), [s * 0.37, 0.12, 0.92], 0.97, { scale: [0.1, 0.125, 0.045], ink: 2.6 });   // eye whites, wide open
  faceMesh(sph(1, 32, 20), inkM, [s * 0.35, 0.13, 0.93], 1.075, { scale: [0.036, 0.042, 0.012] });                  // small pupils: dread
  faceMesh(sph(1, 16, 12), flat('#ffffff'), [s * 0.33, 0.16, 0.93], 1.095, { scale: [0.012, 0.012, 0.005] });       // catch light
  faceMesh(new THREE.CapsuleGeometry(0.016, 0.11, 6, 12), inkM, [s * 0.36, 0.5, 0.79], 1.02, { spin: Math.PI / 2 - s * 0.38 });   // worried brows
  const bag = new THREE.TorusGeometry(0.06, 0.007, 8, 24, Math.PI * 0.8);                                            // tired eye bags
  faceMesh(bag, flat('#d98f9a'), [s * 0.37, -0.12, 0.92], 1.005, { spin: Math.PI + Math.PI * 0.1 });
  faceMesh(sph(1, 24, 16), flat('#ffb0a0'), [s * 0.6, -0.25, 0.76], 0.985, { scale: [0.06, 0.035, 0.02] });         // faint cheeks
}
{ const pts = []; for (let i = 0; i <= 24; i++) { const t = i / 12 - 1; pts.push(onFace([t * 0.16, -0.42 + 0.028 * Math.sin(t * Math.PI * 2), 0.89], 1.012)); }   // wobbly uneasy mouth
  const mouth = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.012, 8), inkM); head.add(mouth); }
{ const drop = new THREE.Group(); const p = onFace([0.72, 0.42, 0.55], 1.03); drop.position.copy(p); head.add(drop);         // a sweat drop on the temple
  drop.quaternion.setFromUnitVectors(Z, p.clone().normalize()); drop.rotateZ(-0.5);
  add(sph(0.028, 24, 16), toon('#8fd8ff'), [0, -0.01, 0.0], { parent: drop, ink: 2.2, cast: false });
  add(new THREE.ConeGeometry(0.026, 0.05, 24), toon('#8fd8ff'), [0, 0.03, 0], { parent: drop, ink: 2.2, cast: false }); }
// mitten hands gripping the sheet
for (const s of [-1, 1]) {
  const hx = BX - 0.02 + s * 0.33;
  add(sph(1, 40, 28), skinHead, [hx, 0.83, -1.82], { scale: [0.085, 0.07, 0.09], rot: [0.3, 0, 0], ink: 3.2, recv: false });
  add(sph(1, 24, 16), skinHead, [hx - s * 0.075, 0.81, -1.77], { scale: [0.032, 0.028, 0.04], ink: 2.4, recv: false });   // thumb
}

// ---------- nightstand, alarm clock, rug, slippers ----------
const NX = 0.86;
add(rbox(0.62, 0.62, 0.5, 0.06), toon(PAL.stand), [NX, 0.31, -2.32]);
add(rbox(0.5, 0.2, 0.04, 0.04), toon(PAL.wood), [NX, 0.4, -2.06], { ink: 2.4, cast: false });
add(sph(0.035, 20, 14), toon(PAL.woodDk), [NX, 0.4, -2.03], { ink: 2.2, cast: false });
blob(NX, 0.004, -2.28, 0.95, 0.8, 0.7);
const clock = new THREE.Group(); clock.position.set(NX - 0.02, 0.62, -2.28); clock.rotation.y = 0.32; scene.add(clock);
add(rbox(0.46, 0.27, 0.2, 0.07), toon(PAL.clock), [0, 0.165, 0], { parent: clock, ink: 3.0 });
for (const s of [-1, 1]) add(rbox(0.06, 0.04, 0.12, 0.018), toon(PAL.woodDk), [s * 0.15, 0.02, 0], { parent: clock, ink: 2.2 });
function clockDraw(q, w, h) {
  q.fillStyle = '#fff3b0'; q.fillRect(0, 0, w, h); const g = q.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,214,90,0.6)');
  q.fillStyle = g; q.fillRect(0, 0, w, h); q.fillStyle = '#d9480f'; q.font = '210px Bub'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('6:00', w / 2, h / 2 + 14);
}
const clockFace = canvasTex(512, 256, clockDraw);
const scr = add(rbox(0.37, 0.18, 0.02, 0.03), flat('#fff3b0', { toneMapped: false }), [0, 0.17, 0.095], { parent: clock, ink: 2.4, cast: false });
const scrFace = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.16), flat('#ffffff', { map: clockFace, toneMapped: false })); scrFace.position.set(0, 0.17, 0.107); clock.add(scrFace);
add(rbox(0.12, 0.04, 0.06, 0.02), toon(PAL.glow), [0.1, 0.315, -0.02], { parent: clock, ink: 2.2 });   // snooze button
add(new THREE.CylinderGeometry(1, 1, 0.02, 64), toon(PAL.rug), [0.95, 0.01, -0.85], { scale: [0.9, 1, 0.6], ink: 3.0, cast: false });
for (const s of [0, 1]) {
  const sl = add(rbox(0.15, 0.08, 0.3, 0.06), toon(PAL.slipper), [0.82 + s * 0.22, 0.06, -0.72 + s * 0.05], { rot: [0, 0.25 + s * 0.12, 0], ink: 2.6 });
  add(rbox(0.11, 0.03, 0.13, 0.025), toon('#e0a83a'), [0, 0.035, -0.05], { parent: sl, ink: false, cast: false });
}
blob(0.93, 0.025, -0.7, 0.6, 0.5, 0.55);

// ---------- light ----------
scene.add(new THREE.HemisphereLight('#a8b6ff', '#3a2f78', 1.35));
const moon = new THREE.DirectionalLight('#b8ccff', 2.6); moon.position.set(-3.2, 6.5, -6.0); moon.target.position.set(0, 0, 0);
moon.castShadow = true; moon.shadow.mapSize.set(4096, 4096); Object.assign(moon.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.02; moon.shadow.radius = 3; scene.add(moon, moon.target);
const fill = new THREE.DirectionalLight('#c9b8ff', 0.45); fill.position.set(4, 5, 5); scene.add(fill);
const warm = new THREE.PointLight('#ffb347', 2.2, 2.6, 1.6); warm.position.set(NX - 0.15, 0.95, -1.95); scene.add(warm);

// ---------- render ----------
const gl = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: false });
gl.setPixelRatio(1); gl.setSize(W * SS, H * SS, false); gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
gl.outputColorSpace = THREE.SRGBColorSpace; gl.toneMapping = THREE.NoToneMapping;
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 60);
const KEYS = {   // one calm move: A (establishing, high three-quarter) -> B (pushed in ~3x and orbited ~45 degrees onto the head)
  A: { pos: [2.35, 3.35, 2.2], tg: [-0.3, 0.86, -1.6], fov: 37 },
  B: { pos: [-0.95, 2.57, -0.12], tg: [0.42, 0.86, -2.08], fov: 38 },
};
function look(K) { cam.position.set(...K.pos); cam.fov = K.fov; cam.updateProjectionMatrix(); cam.lookAt(...K.tg); cam.updateMatrixWorld(); }
const scr2 = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
function draw3D(into, filter) { const q = into.getContext('2d'); q.filter = filter || 'none'; q.imageSmoothingQuality = 'high'; q.drawImage(gl.domElement, 0, 0, W, H); q.filter = 'none'; }

function renderDOF(out, focusDist) {
  gl.render(scene, cam); const sharp = mk(); draw3D(sharp);
  const small = mk(), big = mk(); small.getContext('2d').filter = 'blur(5px)'; small.getContext('2d').drawImage(sharp, 0, 0); big.getContext('2d').filter = 'blur(13px)'; big.getContext('2d').drawImage(sharp, 0, 0);
  FOCUS.f.value = focusDist; const keep = new Map(), bg = scene.background; scene.background = new THREE.Color('#ffffff');
  scene.traverse(o => { if (!o.isMesh) return; keep.set(o, o.material); o.material = o.material.isShaderMaterial && o.material.side === THREE.BackSide ? cocHull(o.userData.px) : cocMat; });
  gl.render(scene, cam); const coc = mk(); draw3D(coc); scene.traverse(o => { if (keep.has(o)) o.material = keep.get(o); }); scene.background = bg;
  const q = out.getContext('2d'), A = sharp.getContext('2d').getImageData(0, 0, W, H), Bm = small.getContext('2d').getImageData(0, 0, W, H),
    Cb = big.getContext('2d').getImageData(0, 0, W, H), K = coc.getContext('2d').getImageData(0, 0, W, H), o = q.createImageData(W, H);
  for (let i = 0; i < o.data.length; i += 4) {
    const c = K.data[i] / 255;
    for (let k = 0; k < 3; k++) { const s = A.data[i + k], m = Bm.data[i + k], b = Cb.data[i + k];
      o.data[i + k] = c < 0.5 ? s + (m - s) * (c * 2) : m + (b - m) * ((c - 0.5) * 2); }
    o.data[i + 3] = 255;
  }
  q.putImageData(o, 0, 0);
}

// ---------- 2D layer ----------
function glow(q, x, y, r, a) { q.save(); q.globalCompositeOperation = 'screen'; const g = q.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(255,224,120,${a})`); g.addColorStop(0.35, `rgba(255,190,90,${a * 0.45})`); g.addColorStop(1, 'rgba(255,170,80,0)'); q.fillStyle = g; q.fillRect(x - r, y - r, 2 * r, 2 * r); q.restore(); }
function vignette(q) { const g = q.createRadialGradient(W / 2, H * 0.48, H * 0.45, W / 2, H / 2, H * 1.05); g.addColorStop(0, 'rgba(18,12,48,0)'); g.addColorStop(1, 'rgba(18,12,48,0.5)'); q.fillStyle = g; q.fillRect(0, 0, W, H); }
function inkStroke(q, path, lw, col) { q.lineCap = 'round'; q.lineJoin = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = lw + 8; path(); q.stroke(); q.strokeStyle = col; q.lineWidth = lw; path(); q.stroke(); }
function buzz(q, x, y, s) {   // alarm "ringing" marks either side of the clock
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
    const a = (-0.55 + k * 0.55), r0 = 70 * s, r1 = 104 * s, c = Math.cos(a), sn = Math.sin(a);
    inkStroke(q, () => { q.beginPath(); q.moveTo(x + side * c * r0, y + sn * r0 - 6 * s); q.lineTo(x + side * c * r1, y + sn * r1 - 6 * s); }, 9 * s, PAL.glow);
  }
}
function blobPath(q, circles) { q.beginPath(); for (const [x, y, r] of circles) { q.moveTo(x + r, y); q.arc(x, y, r, 0, Math.PI * 2); } }
function outlinedUnion(q, circles, fill, lw, shade) {
  q.save(); q.lineJoin = 'round'; q.strokeStyle = PAL.ink; q.lineWidth = lw * 2; blobPath(q, circles); q.stroke(); q.fillStyle = fill; blobPath(q, circles); q.fill();
  if (shade) { q.save(); blobPath(q, circles); q.clip(); q.fillStyle = shade.col; q.fillRect(-1e4, -1e4, 2e4, 2e4); q.fillStyle = fill; blobPath(q, circles.map(([x, y, r]) => [x + shade.dx, y + shade.dy, r])); q.fill(); q.restore(); }   // cel shade: dark band where the lit shape (shifted) does not reach
  q.restore();
}
function thoughtBubble(q, cx, cy, rx, ry, trail) {
  const circles = [[cx, cy, 0]], n = 18; const core = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = (i % 2 ? 0.2 : 0.25) * ry; circles.push([cx + Math.cos(a) * (rx - r * 0.55), cy + Math.sin(a) * (ry - r * 0.55), r]); }
  q.save(); q.fillStyle = 'rgba(18,12,48,0.35)'; q.beginPath(); q.ellipse(cx + 14, cy + 18, rx, ry, 0, 0, 7); for (const [x, y, r] of circles.slice(1)) { q.moveTo(x + 14 + r, y + 18); q.arc(x + 14, y + 18, r, 0, 7); } q.fill(); q.restore();
  q.save(); q.lineWidth = 14; q.strokeStyle = PAL.ink; q.beginPath(); q.ellipse(cx, cy, rx, ry, 0, 0, 7); q.stroke(); for (const [x, y, r] of circles.slice(1)) { q.beginPath(); q.arc(x, y, r, 0, 7); q.stroke(); }
  q.fillStyle = PAL.bubble; q.beginPath(); q.ellipse(cx, cy, rx, ry, 0, 0, 7); q.fill(); for (const [x, y, r] of circles.slice(1)) { q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); } q.restore();
  for (const [x, y, r] of trail) outlinedUnion(q, [[x, y, r]], PAL.bubble, 6, { col: '#ece3f4', dx: -r * 0.25, dy: -r * 0.3 });
}
function minusNum(q, x, y, n, h) {   // a red chip "−n" (the minus is drawn, not a font glyph)
  const w = h * 1.55; q.save(); q.fillStyle = PAL.minus; q.strokeStyle = PAL.ink; q.lineWidth = 6; q.beginPath(); q.roundRect(x - w / 2, y - h / 2, w, h, h * 0.32); q.fill(); q.stroke();
  q.fillStyle = '#ffffff'; q.beginPath(); q.roundRect(x - w * 0.37, y - h * 0.055, w * 0.22, h * 0.11, h * 0.05); q.fill();
  q.font = `${Math.round(h * 0.8)}px Bub`; q.textAlign = 'left'; q.textBaseline = 'middle'; q.fillText(String(n), x - w * 0.09, y + h * 0.04); q.restore();
}
function brain(q, x, y, s) {   // the little accountant brain: lobes, a fissure, glasses, a pencil
  const L = [[-52, -10, 40], [-20, -38, 42], [22, -40, 42], [55, -14, 38], [48, 22, 36], [8, 30, 40], [-36, 26, 38], [0, -4, 50]].map(([a, b, r]) => [x + a * s, y + b * s, r * s]);
  outlinedUnion(q, L, PAL.brain, 6, { col: PAL.brainDk, dx: -6 * s, dy: -16 * s });
  q.save(); q.lineCap = 'round'; q.strokeStyle = '#c94b7e'; q.lineWidth = 5 * s;
  for (const p of [[[-60, 0], [-40, -14], [-30, 4]], [[-20, -55], [-12, -36], [-26, -24]], [[30, -58], [24, -40], [40, -28]], [[62, 4], [46, 10], [50, 30]], [[-44, 40], [-28, 30], [-18, 46]]]) {
    q.beginPath(); q.moveTo(x + p[0][0] * s, y + p[0][1] * s); q.quadraticCurveTo(x + p[1][0] * s, y + p[1][1] * s, x + p[2][0] * s, y + p[2][1] * s); q.stroke(); }
  q.strokeStyle = PAL.ink; q.lineWidth = 5 * s; q.beginPath(); q.moveTo(x + 2 * s, y - 70 * s); q.quadraticCurveTo(x - 8 * s, y - 50 * s, x + 4 * s, y - 34 * s); q.stroke();
  for (const ex of [-20, 22]) {   // eyes behind round glasses, looking down-right at the sum
    q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(x + ex * s, y + 2 * s, 15 * s, 17 * s, 0, 0, 7); q.fill(); q.lineWidth = 5 * s; q.stroke();
    q.fillStyle = PAL.ink; q.beginPath(); q.arc(x + (ex + 6) * s, y + 8 * s, 6.5 * s, 0, 7); q.fill();
    q.lineWidth = 4.5 * s; q.beginPath(); q.arc(x + ex * s, y + 2 * s, 24 * s, 0, 7); q.stroke();
  }
  q.lineWidth = 4.5 * s; q.beginPath(); q.moveTo(x - 1 * s, y); q.lineTo(x + 3 * s, y); q.stroke();
  q.lineWidth = 5 * s; q.beginPath(); q.moveTo(x - 34 * s, y - 32 * s); q.lineTo(x - 8 * s, y - 26 * s); q.moveTo(x + 10 * s, y - 26 * s); q.lineTo(x + 36 * s, y - 32 * s); q.stroke();   // focused brows
  q.beginPath(); q.moveTo(x - 4 * s, y + 38 * s); q.quadraticCurveTo(x + 4 * s, y + 34 * s, x + 12 * s, y + 38 * s); q.stroke();
  // arm + pencil
  q.lineWidth = 6 * s; q.beginPath(); q.moveTo(x + 60 * s, y + 30 * s); q.quadraticCurveTo(x + 92 * s, y + 52 * s, x + 104 * s, y + 40 * s); q.stroke();
  q.save(); q.translate(x + 112 * s, y + 36 * s); q.rotate(-0.95);
  q.fillStyle = PAL.result; q.strokeStyle = PAL.ink; q.lineWidth = 4 * s; q.beginPath(); q.roundRect(-10 * s, -50 * s, 20 * s, 64 * s, 4 * s); q.fill(); q.stroke();
  q.fillStyle = '#ff9fbf'; q.beginPath(); q.roundRect(-10 * s, -62 * s, 20 * s, 14 * s, 5 * s); q.fill(); q.stroke();
  q.fillStyle = '#ffe6c2'; q.beginPath(); q.moveTo(-10 * s, 14 * s); q.lineTo(10 * s, 14 * s); q.lineTo(0, 34 * s); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = PAL.ink; q.beginPath(); q.moveTo(-4 * s, 26 * s); q.lineTo(4 * s, 26 * s); q.lineTo(0, 34 * s); q.closePath(); q.fill(); q.restore();
  outlinedUnion(q, [[x + 104 * s, y + 40 * s, 11 * s]], PAL.brain, 4 * s);   // mitten hand on the pencil
  q.restore();
}
function tally(q, cx, cy) {
  const rows = [['COLD FLOOR', 3], ['LONG DAY', 5], ['THAT THING', 8]], x0 = cx - 150, x1 = cx + 385, fs = 52;
  q.save(); q.fillStyle = PAL.ink; q.font = `${fs}px Bub`; q.textBaseline = 'middle'; q.textAlign = 'left';
  rows.forEach(([t, n], i) => { const y = cy - 178 + i * 84; q.fillText(t, x0, y + 3);
    q.save(); q.strokeStyle = '#b9add6'; q.lineWidth = 5; q.setLineDash([2, 14]); q.lineCap = 'round'; q.beginPath(); q.moveTo(x0 + q.measureText(t).width + 18, y + 18); q.lineTo(x1 - 100, y + 18); q.stroke(); q.restore();
    minusNum(q, x1 - 44, y, n, 58); });
  q.strokeStyle = PAL.ink; q.lineWidth = 9; q.lineCap = 'round'; q.beginPath(); q.moveTo(x0 - 4, cy + 52); q.lineTo(x1, cy + 52); q.stroke();
  const pw = 480, ph = 98, px = (x0 + x1) / 2 - pw / 2, py = cy + 82;
  q.fillStyle = 'rgba(18,12,48,0.25)'; q.beginPath(); q.roundRect(px + 8, py + 10, pw, ph, ph / 2); q.fill();
  q.fillStyle = PAL.result; q.strokeStyle = PAL.ink; q.lineWidth = 8; q.beginPath(); q.roundRect(px, py, pw, ph, ph / 2); q.fill(); q.stroke();
  q.fillStyle = '#ffe88a'; q.beginPath(); q.roundRect(px + 22, py + 14, pw - 44, 22, 11); q.fill();   // toon highlight
  q.fillStyle = PAL.ink; q.font = '62px Bub'; q.textAlign = 'center'; q.fillText('STAY IN BED', px + pw / 2, py + ph / 2 + 5); q.restore();
}

const clockScreen = () => clock.localToWorld(new THREE.Vector3(0, 0.17, 0.11));
window.FRAMES = ['A', 'B'];
window.renderFrame = async function (name) {
  if (!KEYS[name]) return true;   // shoot.py's wait_for_function calls this once with no name (it calls a predicate that is a function)
  await document.fonts.load('60px Bub'); clockDraw(clockFace.image.getContext('2d'), 512, 256); clockFace.needsUpdate = true;
  const out = document.getElementById('c'), q = out.getContext('2d'); look(KEYS[name]);
  if (name === 'A') {
    gl.render(scene, cam); q.clearRect(0, 0, W, H); draw3D(out);
    const [gx, gy] = scr2(clockScreen()); glow(q, gx, gy, 240, 0.55); vignette(q); glow(q, gx, gy, 90, 0.35); buzz(q, gx, gy - 4, 1.0);
  } else {
    renderDOF(out, cam.position.distanceTo(HEAD));
    const [gx, gy] = scr2(clockScreen()); glow(q, gx, gy, 420, 0.5); vignette(q);
    const [hcx, hcy] = scr2(HEAD), right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), [rx_, ry_] = scr2(HEAD.clone().addScaledVector(right, R)), hr = Math.hypot(rx_ - hcx, ry_ - hcy);
    const hx = hcx + hr * 0.95, hy = hcy - hr * 0.95;   // just outside the head's upper-right silhouette
    const bx = 1370, by = 345, BRX = 500, BRY = 280, ex = bx - BRX * 0.86, ey = by + BRY * 0.52;   // the trail runs from the head to the bubble's lower-left rim
    const tr = [[0.0, 14], [0.36, 22], [0.74, 31]].map(([t, r]) => [hx + (ex - hx) * t, hy + (ey - hy) * t, r]);
    thoughtBubble(q, bx, by, BRX, BRY, tr);
    brain(q, bx - 318, by - 8, 1.22); tally(q, bx - 10, by);
  }
  return true;
};
