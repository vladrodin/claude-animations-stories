// clay.js: style 4 "Soft Toy" (psychology channel style lab, 7 Dec 2026).
// Character and room are real 3D, built from rounded shapes (rounded boxes, squashed spheres, capsules) in a matte clay /
// soft-vinyl material, with soft (PCSS) shadows and glossy eyes. 2D comes in through the cues: the hand-lettered adding-machine
// tape, the alarm's ring marks and glow. Frames A and B are two camera keys on one scene (push + orbit).
import * as THREE from 'three';

const W = 1920, H = 1080, SS = 2;                 // supersampled 2x, then drawn down into #c
const ACCENT = '#ff7a2f', INK = '#262a52';
const FONT_HAND = '"Chalkboard SE", "Comic Neue", sans-serif', FONT_CLOCK = '"Arial Rounded MT Bold", "Helvetica Neue", sans-serif';

// ---------- soft shadows (PCSS, adapted from kit_b/popup3d.mjs enableSoftShadows) ----------
function enableSoftShadows(light, { softness = 0.045, maxPenumbra = 0.16, minPenumbra = 0.004, blockerSamples = 24, filterSamples = 40 } = {}) {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment; if (chunk.includes('clayPCSS')) return;
  const cam = light.shadow.camera, width = cam.right - cam.left, range = cam.far - cam.near, f = v => v.toFixed(6);
  const fn = `
#define CL_SEARCH_UV ${f(maxPenumbra / width)}
#define CL_PENUMBRA ${f((range * softness) / width)}
#define CL_MIN_UV ${f(minPenumbra / width)}
float clIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec2 clVogel( int i, int n, float phi ) { float r = sqrt( ( float( i ) + 0.5 ) / float( n ) ); float t = float( i ) * 2.39996323 + phi; return vec2( cos( t ), sin( t ) ) * r; }
float clayPCSS( sampler2D sm, vec2 uv, float zr ) {
  float phi = clIGN( gl_FragCoord.xy ) * 6.2831853; float blk = 0.0; float n = 0.0;
  for ( int i = 0; i < ${blockerSamples}; i ++ ) { float d = textureLod( sm, uv + clVogel( i, ${blockerSamples}, phi ) * CL_SEARCH_UV, 0.0 ).r; if ( d < zr ) { blk += d; n += 1.0; } }
  if ( n < 0.5 ) return 1.0;
  blk /= n; float rad = clamp( ( zr - blk ) * CL_PENUMBRA, CL_MIN_UV, CL_SEARCH_UV ); float s = 0.0;
  for ( int i = 0; i < ${filterSamples}; i ++ ) { float d = textureLod( sm, uv + clVogel( i, ${filterSamples}, phi + 1.7 ) * rad, 0.0 ).r; s += step( zr, d ); }
  return s / float( ${filterSamples} );
}
`;
  const basic = chunk.lastIndexOf('float getShadow( sampler2D shadowMap'), read = 'float depth = texture2D( shadowMap, shadowCoord.xy ).r;', at = basic < 0 ? -1 : chunk.indexOf(read, basic);
  if (at < 0) { console.warn('clay: shadow chunk changed; soft shadows off'); return; }
  const patched = chunk.slice(0, at) + 'return mix( 1.0, clayPCSS( shadowMap, shadowCoord.xy, shadowCoord.z ), shadowIntensity );\n' + chunk.slice(at);
  THREE.ShaderChunk.shadowmap_pars_fragment = patched.replace('#ifdef USE_SHADOWMAP', '#ifdef USE_SHADOWMAP\n' + fn);
}

// ---------- textures ----------
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; }
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
// clay surface: soft thumb-press noise (bump only, tileable)
const CLAY_BUMP = (() => {
  const N = 512, c = canvas(N, N), g = c.getContext('2d'), r = rng(7); g.fillStyle = '#808080'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 900; i++) {
    const x = r() * N, y = r() * N, rad = 6 + r() * 26, v = r() < 0.5 ? 0 : 255, a = 0.05 + r() * 0.06;
    for (const [dx, dy] of [[0, 0], [N, 0], [-N, 0], [0, N], [0, -N]]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad); gr.addColorStop(0, `rgba(${v},${v},${v},${a})`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = gr; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  const t = tex(c, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t;
})();

// ---------- materials ----------
function clay(color, { rough = 0.68, sheen = 0.45, bump = 0.9, emissive, emissiveIntensity = 0 } = {}) {
  const c = new THREE.Color(color), sc = c.clone().lerp(new THREE.Color('#ffffff'), 0.35);
  return new THREE.MeshPhysicalMaterial({ color: c, roughness: rough, metalness: 0, sheen, sheenRoughness: 0.55, sheenColor: sc,
    bumpMap: CLAY_BUMP, bumpScale: bump, emissive: emissive ? new THREE.Color(emissive) : new THREE.Color(0), emissiveIntensity, envMapIntensity: 0.6 });
}
const gloss = color => new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.6 });

// ---------- geometry ----------
// rounded box: a subdivided box whose vertices are packed near the edges, then pushed onto a rounded shell (analytic normals)
function rbox(w, h, d, r, k = 7) {
  r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4); const n = 2 * k + 1, g = new THREE.BoxGeometry(w, h, d, n, n, n);
  const p = g.attributes.position, nm = g.attributes.normal, half = [w / 2, h / 2, d / 2], v = new THREE.Vector3(), inner = new THREE.Vector3();
  const remap = (s, hh) => { const i = Math.round(((s + hh) / (2 * hh)) * n); if (i <= k) return -hh + r * (i / k); if (i >= n - k) return hh - r * ((n - i) / k); return -hh + r + (2 * hh - 2 * r) * ((i - k) / (n - 2 * k)); };
  for (let i = 0; i < p.count; i++) {
    v.set(remap(p.getX(i), half[0]), remap(p.getY(i), half[1]), remap(p.getZ(i), half[2]));
    inner.set(THREE.MathUtils.clamp(v.x, -half[0] + r, half[0] - r), THREE.MathUtils.clamp(v.y, -half[1] + r, half[1] - r), THREE.MathUtils.clamp(v.z, -half[2] + r, half[2] - r));
    const dir = v.clone().sub(inner); if (dir.lengthSq() < 1e-12) dir.set(nm.getX(i), nm.getY(i), nm.getZ(i)); dir.normalize();
    v.copy(inner).addScaledVector(dir, r); p.setXYZ(i, v.x, v.y, v.z); nm.setXYZ(i, dir.x, dir.y, dir.z);
  }
  // UVs follow the packed vertices (so a texture spreads evenly over each face, not over one middle strip)
  const uv = g.attributes.uv, per = (n + 1) * (n + 1), axes = [[2, 1], [2, 1], [0, 2], [0, 2], [0, 1], [0, 1]], F = (t, hh) => (remap(-hh + t * 2 * hh, hh) + hh) / (2 * hh);
  for (let i = 0; i < uv.count; i++) { const [a, b] = axes[Math.floor(i / per)]; uv.setXY(i, F(uv.getX(i), half[a]), F(uv.getY(i), half[b])); }
  p.needsUpdate = nm.needsUpdate = uv.needsUpdate = true; return g;
}
const SPH = new THREE.SphereGeometry(1, 72, 48);
const scene = new THREE.Scene();
function add(geo, mat, pos = [0, 0, 0], { rot = [0, 0, 0], scale = [1, 1, 1], cast = true, receive = true, parent = scene } = {}) {
  const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...(Array.isArray(scale) ? scale : [scale, scale, scale]));
  m.castShadow = cast; m.receiveShadow = receive; parent.add(m); return m;
}
const ball = (mat, pos, s, o = {}) => add(SPH, mat, pos, { ...o, scale: Array.isArray(s) ? s : [s, s, s] });
// capsule between two points
function cap(mat, a, b, r, o = {}) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B), g = new THREE.CapsuleGeometry(r, len, 12, 32);
  const m = add(g, mat, [(A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2], o);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return m;
}
// soft contact shadow lying on a surface (a blurred ellipse), so nothing floats
const BLOB = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.65)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return tex(c, false); })();
function blob(x, y, z, w, d, op = 0.55, rotY = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: '#0a0820', alphaMap: BLOB, transparent: true, opacity: op, depthWrite: false }));
  m.rotation.set(-Math.PI / 2, 0, rotY); m.position.set(x, y, z); m.renderOrder = 1; scene.add(m); return m;
}

// ---------- palette (limited: night blues, warm skin, one warm accent) ----------
const P = {
  wall: '#4b5ea3', wall2: '#40528f', floor: '#5b4f7d', base: '#384679', wood: '#c4875a', woodDark: '#9a6440',
  sheet: '#eae3d6', blanket: '#3e9e9b', blanketDark: '#2f8784', pj: '#f2cf72', skin: '#f0b08a', blush: '#ee8579', hair: '#4a2b2a',
  curtain: '#8d73bf', rug: '#a8708f', slipper: '#e8a0b0', brain: '#f28aa6', brainDark: '#d7698a', machine: '#8fd1bf', key: '#f4eedd',
};

// ================= the room =================
// floor (a slab with soft plank grooves) and walls; the back wall has a real hole for the window, so the moonlight falls through it
{
  const c = canvas(1024, 1024), g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 1024); const r = rng(3);
  for (let i = 0; i < 16; i++) { const x = i * 64; g.fillStyle = `rgba(40,30,70,${0.05 + r() * 0.05})`; g.fillRect(x, 0, 64, 1024); g.fillStyle = 'rgba(30,20,60,0.35)'; g.fillRect(x, 0, 3, 1024);
    for (let j = 0; j < 2; j++) { const y = r() * 1024; g.fillRect(x, y, 64, 3); } }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 7);
  const fm = clay(P.floor, { rough: 0.8, bump: 0.5 }); fm.map = t;
  add(rbox(30, 0.2, 30, 0.05), fm, [0.8, -0.1, 1.5], { cast: false });
}
const wallM = clay(P.wall, { rough: 0.85, sheen: 0.2, bump: 0.35 }), wall2M = clay(P.wall2, { rough: 0.85, sheen: 0.2, bump: 0.35 });
const WZ = -2.2, WX = -2.6, WT = 0.14, WH = 3.4;           // back wall front face z = WZ, left wall face x = WX
const win = { z0: -1.5, z1: -0.25, y0: 1.0, y1: 2.25 };     // the window is in the LEFT wall (world z range), so its light crosses the room
add(rbox(10, WH, WT, 0.02), wallM, [2.35, WH / 2, WZ - WT / 2]);
const LW = (z0, z1, y0, y1) => add(rbox(WT, y1 - y0, z1 - z0, 0.02), wall2M, [WX - WT / 2, (y0 + y1) / 2, (z0 + z1) / 2]);
LW(WZ - WT, win.z0, 0, WH); LW(win.z1, 5.0, 0, WH); LW(win.z0 - 0.01, win.z1 + 0.01, 0, win.y0); LW(win.z0 - 0.01, win.z1 + 0.01, win.y1, WH);
// an unseen ceiling: it only blocks light, so the moonlight enters through the window and nowhere else
{ const cm = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); const c = add(new THREE.BoxGeometry(12.7, 0.2, 10), cm, [WX - WT + 6.35, WH + 0.1, 2.5], { receive: false }); c.renderOrder = -1; }   // it stops at the left wall's outer face, so it never shades the window
// baseboards
const baseM = clay(P.base, { rough: 0.7 });
add(rbox(10, 0.14, 0.05, 0.02), baseM, [2.35, 0.07, WZ + 0.025]); add(rbox(0.05, 0.14, 7.2, 0.02), baseM, [WX + 0.025, 0.07, 1.4]);

// window (built facing +z in a local frame, then turned into the left wall): sky card outside, rounded frame, bars, sill, rod, curtains
{
  const wg = new THREE.Group(), zc = (win.z0 + win.z1) / 2; wg.position.set(WX, 0, zc); wg.rotation.y = Math.PI / 2; scene.add(wg);
  const o = { parent: wg }, ww = win.z1 - win.z0, wh = win.y1 - win.y0, cy = (win.y0 + win.y1) / 2, X0 = -ww / 2, X1 = ww / 2;
  const c = canvas(512, 600), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 600);
  gr.addColorStop(0, '#0d1748'); gr.addColorStop(0.55, '#1f3c8c'); gr.addColorStop(1, '#5a86d0'); g.fillStyle = gr; g.fillRect(0, 0, 512, 600);
  const r = rng(11); for (let i = 0; i < 40; i++) { const x = r() * 512, y = r() * 330, s = 1 + r() * 2.5; g.fillStyle = `rgba(230,236,255,${0.4 + r() * 0.6})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  g.fillStyle = '#eef2ff'; g.beginPath(); g.arc(330, 150, 40, 0, 7); g.fill(); g.fillStyle = '#16245e'; g.beginPath(); g.arc(348, 138, 38, 0, 7); g.fill();
  g.fillStyle = '#1a2450'; g.beginPath(); g.moveTo(0, 600); for (let x = 0; x <= 512; x += 32) g.lineTo(x, 520 - Math.sin(x * 0.02) * 22 - (x % 64 ? 0 : 14)); g.lineTo(512, 600); g.fill();
  add(new THREE.PlaneGeometry(2.6, 2.4), new THREE.MeshBasicMaterial({ map: tex(c), toneMapped: false, color: new THREE.Color(1.15, 1.15, 1.25) }), [0, cy, -1.0], { ...o, cast: false, receive: false });
  const fr = clay('#e9e4f2', { rough: 0.6 }), z = -0.06;
  add(rbox(ww + 0.12, 0.08, 0.16, 0.035), fr, [0, win.y1 + 0.02, z], o); add(rbox(ww + 0.12, 0.08, 0.16, 0.035), fr, [0, win.y0 - 0.02, z], o);
  add(rbox(0.08, wh + 0.12, 0.16, 0.035), fr, [X0 - 0.02, cy, z], o); add(rbox(0.08, wh + 0.12, 0.16, 0.035), fr, [X1 + 0.02, cy, z], o);
  add(rbox(0.045, wh, 0.07, 0.02), fr, [0, cy, -0.08], o); add(rbox(ww, 0.045, 0.07, 0.02), fr, [0, cy + 0.05, -0.08], o);
  add(rbox(ww + 0.34, 0.07, 0.26, 0.03), fr, [0, win.y0 - 0.07, 0.02], o);
  const pot = clay('#d9785b'); add(new THREE.CylinderGeometry(0.075, 0.06, 0.12, 40), pot, [X1 - 0.2, win.y0 - 0.035 + 0.06, 0.05], o);
  ball(pot, [X1 - 0.2, win.y0 + 0.085, 0.05], [0.082, 0.025, 0.082], o);
  const leaf = clay('#5fae7a'); for (const [dx, dy, s] of [[-0.03, 0.15, 0.05], [0.035, 0.17, 0.045], [0, 0.22, 0.045], [-0.045, 0.24, 0.035], [0.04, 0.25, 0.035]]) ball(leaf, [X1 - 0.2 + dx, win.y0 + dy, 0.05], [s * 0.8, s * 1.35, s * 0.8], o);
  const rod = clay('#6b4a6e', { rough: 0.5 }); cap(rod, [X0 - 0.42, win.y1 + 0.2, 0.1], [X1 + 0.42, win.y1 + 0.2, 0.1], 0.022, o);
  ball(rod, [X0 - 0.45, win.y1 + 0.2, 0.1], 0.042, o); ball(rod, [X1 + 0.45, win.y1 + 0.2, 0.1], 0.042, o);
  const cm = clay(P.curtain, { rough: 0.75, sheen: 0.7 });
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    const x = side < 0 ? X0 - 0.36 + i * 0.075 : X1 + 0.36 - i * 0.075, zz = 0.1 + (i % 2) * 0.035;
    cap(cm, [x, win.y1 + 0.15, zz], [x + side * -0.01 * i, 0.62, zz + 0.01 * i], 0.05, o);
  }
  const tie = clay('#f2cf72'); for (const x of [X0 - 0.21, X1 + 0.21]) add(new THREE.TorusGeometry(0.17, 0.022, 16, 40), tie, [x, 1.2, 0.13], { ...o, rot: [Math.PI / 2, 0, 0], scale: [1.05, 0.55, 1] });
}
// framed picture on the back wall (a rounded frame, a soft moon-and-hills picture)
{
  const c = canvas(400, 300), g = c.getContext('2d'); g.fillStyle = '#f3d9a8'; g.fillRect(0, 0, 400, 300); g.fillStyle = '#e88f6a'; g.beginPath(); g.arc(270, 120, 50, 0, 7); g.fill();
  g.fillStyle = '#7bb58c'; g.beginPath(); g.moveTo(0, 300); g.quadraticCurveTo(120, 140, 240, 300); g.fill(); g.fillStyle = '#4f9a78'; g.beginPath(); g.moveTo(130, 300); g.quadraticCurveTo(280, 170, 400, 260); g.lineTo(400, 300); g.fill();
  add(rbox(0.74, 0.58, 0.05, 0.03), clay('#f4eedd', { rough: 0.6 }), [1.95, 1.75, WZ + 0.03]);
  add(new THREE.PlaneGeometry(0.6, 0.44), new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.9 }), [1.95, 1.75, WZ + 0.057], { cast: false });
}

// ---------- bed ----------
const woodM = clay(P.wood, { rough: 0.6 }), woodD = clay(P.woodDark, { rough: 0.6 });
add(rbox(1.64, 0.16, 2.16, 0.05), woodM, [0.2, 0.3, -1.06]);                                  // frame rail
for (const [x, z] of [[-0.54, -2.05], [0.94, -2.05], [-0.54, -0.04], [0.94, -0.04]]) add(new THREE.CylinderGeometry(0.05, 0.04, 0.24, 32), woodD, [x, 0.12, z]);
add(rbox(1.74, 0.83, 0.12, 0.06), woodM, [0.2, 0.615, -2.12]);                                // headboard
add(rbox(1.84, 0.12, 0.18, 0.06), woodD, [0.2, 1.05, -2.12]);                                 // its rounded top rail
for (const x of [-0.67, 1.07]) add(new THREE.CylinderGeometry(0.065, 0.065, 1.07, 32), woodD, [x, 0.535, -2.12]);  // posts
for (const x of [-0.67, 1.07]) ball(woodD, [x, 1.11, -2.12], 0.085);
add(rbox(1.74, 0.42, 0.1, 0.05), woodM, [0.2, 0.43, 0.06]);                                  // footboard
for (const x of [-0.67, 1.07]) { add(new THREE.CylinderGeometry(0.065, 0.065, 0.66, 32), woodD, [x, 0.33, 0.06]); ball(woodD, [x, 0.7, 0.06], 0.08); }
const sheetM = clay(P.sheet, { rough: 0.75, sheen: 0.6 });
add(rbox(1.5, 0.26, 2.04, 0.09), sheetM, [0.2, 0.5, -1.06]);                                  // mattress, top y = 0.63
// pillow (puffy), with a pressed hollow where the head lies
const pillowM = clay('#f6f1e6', { rough: 0.75, sheen: 0.7 });
add(rbox(1.22, 0.2, 0.46, 0.09), pillowM, [0.24, 0.71, -1.84], { rot: [-0.08, 0, 0] });
// blanket: one thick rounded slab draped over the mattress + clay lumps for the body under it (same clay, pressed together)
const blM = clay(P.blanket, { rough: 0.72, sheen: 0.65 });
add(rbox(1.62, 0.36, 1.5, 0.08), blM, [0.2, 0.52, -0.82]);                                    // z -1.57 .. -0.07, top 0.70
// the body under the blanket: ONE sculpted mound (a fine displaced sheet lying on the blanket top, same clay), the soft union of
// chest, hips, two legs with a shallow groove between them and the feet tenting the blanket up at the end
{
  const parts = [[0.28, -1.36, 0.34, 0.2, 0.09], [0.28, -1.06, 0.38, 0.32, 0.16], [0.17, -0.58, 0.16, 0.48, 0.1], [0.40, -0.58, 0.16, 0.48, 0.1],
                 [0.165, -0.25, 0.12, 0.14, 0.12], [0.415, -0.25, 0.12, 0.14, 0.12]];
  const k = 0.03, h = (x, z) => { let acc = 0; for (const [cx, cz, rx, rz, H] of parts) { const d = ((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2; if (d < 1) acc += Math.exp(H * (1 - d) ** 2 * (1 + 2 * d) / k) - 1; } return k * Math.log(1 + acc); };   // smoothstep domes: round tops, flat edges
  const X0 = -0.3, X1 = 0.86, Z0 = -1.55, Z1 = -0.1, nx = 180, nz = 220, pos = [], uv = [], idx = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = X0 + (X1 - X0) * i / nx, z = Z0 + (Z1 - Z0) * j / nz; pos.push(x, 0.7015 + h(x, z), z); uv.push((x - (0.2 - 0.81)) / 1.62, (-0.07 - z) / 1.5);
    if (i && j) { const a = (j - 1) * (nx + 1) + i - 1, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  }
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); mg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); mg.setIndex(idx); mg.computeVertexNormals();
  add(mg, blM);
}
// blanket stitch line around the border (a soft groove), and a folded sheet roll at the chest
const stitch = clay(P.blanketDark, { rough: 0.8 });
cap(stitch, [-0.5, 0.703, -0.2], [-0.5, 0.703, -1.42], 0.008, { cast: false }); cap(stitch, [0.9, 0.703, -0.2], [0.9, 0.703, -1.42], 0.008, { cast: false });
cap(sheetM, [-0.6, 0.7, -1.57], [1.0, 0.7, -1.57], 0.055);

// ---------- the sleeper ----------
const skinM = clay(P.skin, { rough: 0.6, sheen: 0.5, bump: 0.5 }), hairM = clay(P.hair, { rough: 0.55, sheen: 0.5 }), pjM = clay(P.pj, { rough: 0.7 });
const HEAD = new THREE.Vector3(0.28, 0.91, -1.82), HR = 0.16;
const head = new THREE.Group(); head.position.copy(HEAD); head.rotation.set(-Math.PI / 2 + 0.5, 0.0, 0.0); head.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), -0.22); scene.add(head);   // face up, tipped a little toward the feet
{
  const o = { parent: head };
  ball(skinM, [0, 0, 0], [HR, HR * 0.97, HR * 0.93], o);
  for (const s of [-1, 1]) ball(skinM, [s * HR * 0.97, -0.01, -0.01], [0.026, 0.042, 0.034], o);                         // ears
  ball(skinM, [0, -0.034, HR * 0.94], [0.022, 0.018, 0.019], o);                                                          // nose
  const blush = clay(P.blush, { rough: 0.7 });
  for (const s of [-1, 1]) ball(blush, [s * 0.088, -0.05, 0.118], [0.026, 0.017, 0.012], { ...o, rot: [0, s * 0.6, 0] });
  // eyes: glossy whites, dark glossy pupils looking straight up at the ceiling, worried lids and brows
  const white = gloss('#fbfbf7'); white.emissive.set('#ffffff'); white.emissiveIntensity = 0.1; const _w = white, pup = gloss('#1b1830'), lid = clay(P.skin, { rough: 0.6, bump: 0.3 });
  for (const s of [-1, 1]) {
    const e = new THREE.Vector3(s * 0.056, 0.018, 0.132);
    ball(white, e.toArray(), [0.036, 0.04, 0.03], o);
    ball(pup, [e.x + s * -0.002, e.y + 0.001, e.z + 0.022], [0.018, 0.021, 0.012], o);
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.041, 48, 24, 0, Math.PI * 2, 0, 1.05), lid); sh.position.copy(e); sh.scale.set(1, 1.02, 0.86);
    sh.rotation.set(0.25, 0, s * -0.22); sh.castShadow = true; head.add(sh);                                            // upper lid, sagging at the outer corner
    cap(hairM, [e.x - s * 0.026, e.y + 0.066, 0.136 - 0.006], [e.x + s * 0.028, e.y + 0.05, 0.132], 0.0085, o);       // brow: inner end raised
  }
  // mouth: a small wobbly downturned line
  const mc = new THREE.CatmullRomCurve3([[-0.032, -0.082, 0.118], [-0.012, -0.074, 0.126], [0.01, -0.077, 0.126], [0.032, -0.086, 0.117]].map(p => new THREE.Vector3(...p)));
  add(new THREE.TubeGeometry(mc, 24, 0.0055, 10), clay('#7a3236', { rough: 0.5 }), [0, 0, 0], o);
  // hair: a cap over the back and top of the head, with soft fringe lumps
  ball(hairM, [0, 0.032, -0.036], [HR * 0.99, HR * 0.97, HR * 0.97], o);                                                   // solid hair mass over the back and top: its edge on the head is the hairline
  for (const [x, y, z, s] of [[-0.09, 0.118, 0.07, 0.048], [-0.035, 0.132, 0.078, 0.05], [0.025, 0.134, 0.076, 0.048], [0.08, 0.122, 0.066, 0.046], [0.128, 0.075, 0.035, 0.042], [-0.132, 0.07, 0.03, 0.042]])
    ball(hairM, [x, y, z], [s, s * 0.8, s * 0.8], o);
}
// shoulders (pyjamas) peeking out above the sheet roll, and two hands clutching the roll
const handM = clay(P.skin, { rough: 0.6, bump: 0.4 });
for (const s of [-1, 1]) {
  const hx = 0.28 + s * 0.15, hz = -1.565, hy = 0.775;
  ball(handM, [hx, hy - 0.004, hz - 0.012], [0.042, 0.03, 0.036]);                                                    // a small fist on top of the roll
  for (let i = 0; i < 4; i++) { const fx = hx + (i - 1.5) * 0.0175, d = Math.abs(i - 1.5) * 0.004; cap(handM, [fx, hy + 0.006 - d, hz + 0.012], [fx, hy - 0.022 - d, hz + 0.03], 0.0095); }   // fingers curled over the edge
  ball(pjM, [hx, hy - 0.012, hz - 0.05], [0.04, 0.03, 0.03]);                                                           // pyjama cuff, sliding under the roll
  ball(handM, [hx + s * 0.04, hy - 0.004, hz - 0.004], [0.012, 0.011, 0.02], { rot: [0, s * 0.5, 0] });             // thumb
}

// ---------- nightstand, alarm clock, slippers, rug ----------
const NS = { x: -1.2, z: -1.86, top: 0.62 };
add(rbox(0.56, 0.5, 0.46, 0.06), woodM, [NS.x, 0.37, NS.z]);
add(rbox(0.62, 0.06, 0.5, 0.03), woodD, [NS.x, NS.top - 0.03, NS.z]);
for (const [dx, dz] of [[-0.22, -0.17], [0.22, -0.17], [-0.22, 0.17], [0.22, 0.17]]) add(new THREE.CylinderGeometry(0.035, 0.028, 0.14, 24), woodD, [NS.x + dx, 0.07, NS.z + dz]);
add(rbox(0.46, 0.18, 0.03, 0.03), clay('#d29a6c', { rough: 0.6 }), [NS.x, 0.46, NS.z + 0.235]);
ball(clay('#f2cf72', { rough: 0.35 }), [NS.x, 0.46, NS.z + 0.255], 0.024);
add(rbox(0.46, 0.14, 0.03, 0.03), clay('#d29a6c', { rough: 0.6 }), [NS.x, 0.25, NS.z + 0.235]);
ball(clay('#f2cf72', { rough: 0.35 }), [NS.x, 0.25, NS.z + 0.255], 0.024);
// a little book stack on the nightstand
add(rbox(0.2, 0.04, 0.26, 0.012), clay('#7fb0e0'), [NS.x - 0.14, NS.top + 0.02, NS.z - 0.06], { rot: [0, 0.3, 0] });
add(rbox(0.18, 0.035, 0.24, 0.012), clay('#e88f6a'), [NS.x - 0.14, NS.top + 0.058, NS.z - 0.06], { rot: [0, 0.15, 0] });
// clock: a chunky rounded body, a glowing screen "6:00", two bells, little feet
const clock = new THREE.Group(); clock.position.set(NS.x + 0.07, NS.top, NS.z + 0.06); clock.rotation.y = 0.8; clock.scale.setScalar(1.5); scene.add(clock);
let clockScreenWorld = new THREE.Vector3();
{
  const o = { parent: clock }, body = clay('#f4eedd', { rough: 0.5 });
  add(rbox(0.26, 0.17, 0.12, 0.05), body, [0, 0.105, 0], o);
  for (const s of [-1, 1]) { ball(clay('#c9c1d8', { rough: 0.4 }), [s * 0.08, 0.016, 0.03], [0.022, 0.016, 0.022], o); ball(clay('#c9c1d8', { rough: 0.4 }), [s * 0.08, 0.016, -0.03], [0.022, 0.016, 0.022], o); }
  const bell = clay('#ff9a5a', { rough: 0.35, sheen: 0.3 });
  for (const s of [-1, 1]) ball(bell, [s * 0.075, 0.205, 0], [0.05, 0.035, 0.045], { ...o, rot: [0, 0, s * -0.4] });
  ball(bell, [0, 0.215, 0], [0.016, 0.016, 0.016], o);
  const c = canvas(512, 256), g = c.getContext('2d'); g.fillStyle = '#120804'; g.fillRect(0, 0, 512, 256);
  g.fillStyle = '#ffb066'; g.font = `bold 200px ${FONT_CLOCK}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('6:00', 256, 136);
  const st = tex(c), scr = new THREE.Mesh(rbox(0.2, 0.1, 0.01, 0.004), new THREE.MeshStandardMaterial({ color: '#000', emissive: '#ffffff', emissiveMap: st, emissiveIntensity: 1.25, roughness: 0.3 }));
  // the rounded box maps the whole texture onto its front face via the box UVs
  scr.position.set(0, 0.105, 0.058); clock.add(scr);
  const pl = new THREE.PointLight('#ff9a4a', 0.9, 3.2, 2); pl.position.set(0, 0.11, 0.14); clock.add(pl);
  clock.updateMatrixWorld(true); clockScreenWorld = scr.getWorldPosition(new THREE.Vector3());
}
// rug and slippers (the cold floor)
{
  const rugM = clay(P.rug, { rough: 0.85, sheen: 0.9 }); add(new THREE.CylinderGeometry(0.6, 0.6, 0.03, 96), rugM, [1.4, 0.015, -0.75], { scale: [1.25, 1, 0.85], cast: false });
  add(new THREE.TorusGeometry(0.6, 0.016, 12, 96), rugM, [1.4, 0.016, -0.75], { rot: [Math.PI / 2, 0, 0], scale: [1.25, 0.85, 1], cast: false });

  const slm = clay(P.slipper, { rough: 0.8, sheen: 0.9 }), inM = clay('#a85b78', { rough: 0.9 });
  for (const [x, z, ry] of [[1.25, -0.72, 0.25], [1.46, -0.66, -0.05]]) {
    const gS = new THREE.Group(); gS.position.set(x, 0.048, z); gS.rotation.y = ry; scene.add(gS);
    ball(slm, [0, 0.016, 0], [0.07, 0.04, 0.135], { parent: gS }); ball(slm, [0, 0.04, 0.06], [0.064, 0.042, 0.07], { parent: gS });
    ball(inM, [0, 0.05, -0.04], [0.048, 0.01, 0.07], { parent: gS, cast: false });
    blob(x, 0.05, z, 0.22, 0.36, 0.5, ry);
  }
}
// contact shadows under the furniture
blob(0.2, 0.003, -1.06, 2.0, 2.6, 0.55); blob(NS.x, 0.003, NS.z, 0.8, 0.7, 0.55);
blob(HEAD.x, 0.813, HEAD.z + 0.01, 0.42, 0.36, 0.42); blob(clock.position.x, NS.top + 0.002, clock.position.z, 0.34, 0.22, 0.45);

// ---------- the cue: a little brain at an adding machine, tape rising with the tally (only in frame B) ----------
const cue = new THREE.Group(); scene.add(cue);
const CUE = { x: -0.13, y: 0.703, z: -1.48, ry: 0.3, s: 2.0, brain: [-0.31, 0.0, 0.06], bs: 1.5 };
let tapeTopWorld = new THREE.Vector3(), brainWorld = new THREE.Vector3(), brainHandWorld = new THREE.Vector3();
{
  cue.position.set(CUE.x, CUE.y, CUE.z); cue.rotation.y = CUE.ry;   // sits on the pillow beside the head, turned toward the camera of frame B
  const mach = new THREE.Group(); mach.scale.setScalar(CUE.s); cue.add(mach); const o = { parent: mach };   // machine + tape, scaled up so the tally leads frame B
  // machine
  const mm = clay(P.machine, { rough: 0.5 }), km = clay(P.key, { rough: 0.4 }), kr = clay(ACCENT, { rough: 0.4 });
  add(rbox(0.2, 0.08, 0.16, 0.03), mm, [0, 0.04, 0], { ...o, rot: [0.18, 0, 0] });
  add(rbox(0.22, 0.06, 0.06, 0.025), mm, [0, 0.085, -0.055], o);                       // the printer head at the back
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) ball(c === 3 && r === 2 ? kr : km, [-0.06 + c * 0.04, 0.088 - r * 0.012 + 0.0, 0.0 + r * 0.035], [0.014, 0.009, 0.013], o);
  cap(clay('#6b4a6e'), [0.1, 0.07, -0.02], [0.14, 0.13, -0.02], 0.008, o); ball(kr, [0.14, 0.135, -0.02], 0.016, o);  // crank
  // tape: a strip rising out of the printer head and curling back at the top
  const tw = 0.25, flat = 0.4, R = 0.032, curl = 1.55 * Math.PI, steps = 160, total = flat + R * curl, pos = [], uv = [], idx = [];
  for (let i = 0; i <= steps; i++) {
    const l = (i / steps) * total; let y, z;
    if (l <= flat) { y = l; z = 0; } else { const a = (l - flat) / R, rr = R * (1 - 0.18 * a / curl); y = flat + Math.sin(a) * rr; z = -(1 - Math.cos(a)) * rr; }
    pos.push(-tw / 2, y, z, tw / 2, y, z); uv.push(0, l / total, 1, l / total); if (i) { const b = (i - 1) * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
  }
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); tg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); tg.setIndex(idx); tg.computeVertexNormals();
  // hand-lettered tally: newest line at the machine (bottom), oldest at the top
  const PX = 7400, c = canvas(Math.round(PX * tw), Math.round(PX * total)), g = c.getContext('2d'), cw = c.width, ch = c.height, M = 46;
  g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, cw, ch);
  const yOf = l => ch * (1 - l / total);                                                 // tape length (m from the machine) -> canvas y
  g.strokeStyle = 'rgba(38,42,82,0.07)'; g.lineWidth = 4; for (let l = 0.02; l < flat; l += 0.03) { g.beginPath(); g.moveTo(24, yOf(l)); g.lineTo(cw - 24, yOf(l)); g.stroke(); }
  const fit = (txt, size, maxW) => { g.font = `bold ${size}px ${FONT_HAND}`; const w = g.measureText(txt).width; return w > maxW ? Math.floor(size * maxW / w) : size; };
  const rows = [[0.345, 'COLD FLOOR', '−3'], [0.277, 'LONG DAY', '−5'], [0.209, 'THAT THING', '−8']];
  let fs = 300; for (const [, a, b] of rows) fs = Math.min(fs, fit(a + '  ' + b, 300, cw - 2 * M));
  g.textBaseline = 'alphabetic';
  for (const [l, a, b] of rows) { g.font = `bold ${fs}px ${FONT_HAND}`; g.fillStyle = INK; g.textAlign = 'left'; g.fillText(a, M, yOf(l)); g.textAlign = 'right'; g.fillText(b, cw - M, yOf(l)); }
  g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(M, yOf(0.173)); g.bezierCurveTo(cw * 0.35, yOf(0.1745), cw * 0.65, yOf(0.1715), cw - M, yOf(0.1735)); g.stroke();
  const rs = fit('STAY IN BED', 330, cw - 2 * M - 60); g.font = `bold ${rs}px ${FONT_HAND}`; g.textAlign = 'center'; g.fillStyle = ACCENT; g.fillText('STAY IN BED', cw / 2, yOf(0.107));
  g.strokeStyle = ACCENT; g.lineWidth = 10; g.beginPath(); g.moveTo(M + 30, yOf(0.088)); g.quadraticCurveTo(cw / 2, yOf(0.082), cw - M - 30, yOf(0.09)); g.stroke();
  const tt = tex(c);
  const tape = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ map: tt, roughness: 0.85, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tt, emissiveIntensity: 0.55 }));
  tape.position.set(0, 0.1, -0.06); tape.rotation.x = -0.06; tape.castShadow = true; tape.receiveShadow = true; mach.add(tape);
  { const b = blob(0, 0, 0, 0.5, 0.32, 0.45); b.removeFromParent(); b.position.set(-0.06, 0.004, 0.0); mach.add(b); }
  // brain: pink lobes pressed together, a centre groove, glossy eyes on the tape, tiny arms on the crank and the keys
  const bm = clay(P.brain, { rough: 0.55, sheen: 0.6, bump: 1.2 }), bd = clay(P.brainDark, { rough: 0.6 });
  const brain = new THREE.Group(); brain.position.set(...CUE.brain); brain.rotation.y = 0.25; brain.scale.setScalar(CUE.bs); cue.add(brain); const ob = { parent: brain };
  ball(bm, [0, 0.07, 0], [0.085, 0.068, 0.075], ob);
  for (const [x, y, z, s] of [[-0.05, 0.1, 0.02, 0.04], [0.05, 0.1, 0.02, 0.04], [-0.06, 0.07, -0.035, 0.042], [0.06, 0.07, -0.035, 0.042], [-0.025, 0.125, -0.02, 0.038], [0.025, 0.125, -0.02, 0.038], [-0.07, 0.05, 0.02, 0.035], [0.07, 0.05, 0.02, 0.035]])
    ball(bm, [x, y, z], [s, s * 0.85, s], ob);
  cap(bd, [0, 0.142, 0.045], [0, 0.135, -0.07], 0.006, ob);
  for (const s of [-1, 1]) cap(bd, [s * 0.02, 0.118, 0.03], [s * 0.06, 0.12, -0.01], 0.005, ob);
  for (const s of [-1, 1]) {
    ball(gloss('#fbfbf7'), [s * 0.026, 0.07, 0.07], [0.019, 0.022, 0.012], ob);
    ball(gloss('#1b1830'), [s * 0.026 + 0.006, 0.074, 0.08], [0.01, 0.012, 0.006], ob);
    cap(bd, [s * 0.04, 0.1, 0.066], [s * 0.012, 0.094, 0.074], 0.004, ob);              // focused brows
  }
  cap(bd, [-0.012, 0.042, 0.077], [0.012, 0.044, 0.077], 0.004, ob);                     // pressed mouth
  cap(bm, [0.07, 0.06, 0.03], [0.125, 0.078, 0.065], 0.011, ob); ball(bm, [0.125, 0.078, 0.065], 0.016, ob);   // arm to the keys
  cap(bm, [-0.07, 0.05, 0.03], [-0.1, 0.02, 0.06], 0.011, ob); ball(bm, [-0.1, 0.02, 0.06], 0.016, ob);
  for (const s of [-1, 1]) ball(bm, [s * 0.035, 0.008, 0.035], [0.022, 0.012, 0.03], ob);    // feet
  cue.updateMatrixWorld(true); tapeTopWorld = tape.localToWorld(new THREE.Vector3(0, 0.27, 0)); brainWorld = brain.localToWorld(new THREE.Vector3(0, 0.07, 0)); brainHandWorld = brain.localToWorld(new THREE.Vector3(0.125, 0.078, 0.065));
}

// ---------- light: blue pre-dawn through the window (key, soft shadows), cool sky fill, warm clock glow ----------
const winLight = new THREE.DirectionalLight('#8fb0ff', 12);
winLight.position.set(-5.87, 6.4, -5.46); winLight.target.position.set(-1.2, 0.0, 0.2); winLight.castShadow = true;
{ const s = winLight.shadow; s.mapSize.set(4096, 4096); Object.assign(s.camera, { left: -7.5, right: 7.5, top: 7.5, bottom: -7.5, near: 1, far: 20 }); s.camera.updateProjectionMatrix(); s.bias = -0.0003; s.normalBias = 0.01; }
scene.add(winLight, winLight.target); enableSoftShadows(winLight, { softness: 0.03 });
const fill = new THREE.DirectionalLight('#b4b8ff', 1.05); fill.position.set(4, 5, 5); scene.add(fill);
scene.add(new THREE.HemisphereLight('#7280c8', '#2e2440', 1.15));
scene.background = new THREE.Color('#141a3a');
// environment for glossy eyes: a dim room with a cool window and a warm spot
{
  const env = new THREE.Scene(), box = new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), new THREE.MeshBasicMaterial({ color: '#283466', side: THREE.BackSide })); env.add(box);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(3, 2.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.6, 4.0) })); w.position.set(-2, 2, -4.9); env.add(w);
  const sk = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.2, 1.7) })); sk.position.set(0, 4.9, 0); sk.rotation.x = Math.PI / 2; env.add(sk);
  const wa = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.2, 1.0) })); wa.position.set(4.9, 0.5, -2); wa.rotation.y = -Math.PI / 2; env.add(wa);
  scene.userData.envScene = env;
}

// ---------- renderer, depth-of-field post pass ----------
const glc = canvas(W * SS, H * SS);
const R = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W * SS, H * SS, false); R.outputColorSpace = THREE.SRGBColorSpace;
R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.0; R.shadowMap.enabled = true; R.shadowMap.type = THREE.BasicShadowMap;
{ const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(scene.userData.envScene, 0.04).texture; scene.environmentIntensity = 0.45; }
const rt = new THREE.WebGLRenderTarget(W * SS, H * SS, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(W * SS, H * SS) });
const camera = new THREE.PerspectiveCamera(40, W / H, 0.1, 40);
const dofMat = new THREE.ShaderMaterial({
  uniforms: { tColor: { value: rt.texture }, tDepth: { value: rt.depthTexture }, res: { value: new THREE.Vector2(W * SS, H * SS) }, focus: { value: 3 }, K: { value: 0 }, maxR: { value: 1 }, near: { value: 0.1 }, far: { value: 40 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
#include <common>
#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth; uniform vec2 res; uniform float focus, K, maxR, near, far; varying vec2 vUv;
float dist( vec2 uv ) { return -perspectiveDepthToViewZ( texture2D( tDepth, uv ).r, near, far ); }
float coc( float z ) { return min( K * abs( 1.0 / focus - 1.0 / z ), maxR ); }
void main() {
  vec3 c0 = texture2D( tColor, vUv ).rgb; float z0 = dist( vUv ), r0 = coc( z0 );
  vec3 acc = c0; float wsum = 1.0;
  if ( maxR > 0.5 ) {
    float phi = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) * 6.2831853;
    const int N = 112;
    for ( int i = 0; i < N; i ++ ) {
      float r = sqrt( ( float( i ) + 0.5 ) / float( N ) ); float t = float( i ) * 2.39996323 + phi; vec2 o = vec2( cos( t ), sin( t ) ) * r * maxR;
      vec2 uv = vUv + o / res; float zs = dist( uv ), rs = coc( zs ); if ( zs > z0 ) rs = min( rs, r0 );
      float w = clamp( rs - length( o ) + 1.0, 0.0, 1.0 ); acc += texture2D( tColor, uv ).rgb * w; wsum += w;
    }
  }
  gl_FragColor = vec4( acc / wsum, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` , depthTest: false, depthWrite: false });
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), dofMat), postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); postScene.add(quad);

// ---------- the two camera keys (one calm push + orbit from A to B) ----------
const KEYS = {
  A: { pos: [3.35, 3.25, 2.2], look: [-0.35, 0.5, -1.15], fov: 40, focus: null, K: 10, maxR: 6, cue: false },
  B: { pos: [0.78, 1.98, 0.02], look: [0.02, 1.24, -1.66], fov: 42, focus: null, K: 20, maxR: 26, cue: true },
};
function project(v) { const p = v.clone().project(camera); return [(p.x * 0.5 + 0.5) * W, (1 - (p.y * 0.5 + 0.5)) * H, p.z]; }

// ---------- 2D overlays: the alarm's glow and ring marks, a soft vignette ----------
function wobblyArc(g, cx, cy, r, a0, a1, w, col) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); const n = 18;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n), rr = r * (1 + 0.025 * Math.sin(i * 1.7)); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
function overlay(g, name) {
  const [cx, cy] = project(clockScreenWorld), k = name === 'A' ? 1 : 1.4;
  const gl = g.createRadialGradient(cx, cy, 0, cx, cy, 170 * k); gl.addColorStop(0, 'rgba(255,170,90,0)'); gl.addColorStop(0.22, 'rgba(255,160,80,0.30)'); gl.addColorStop(0.45, 'rgba(255,140,60,0.13)'); gl.addColorStop(1, 'rgba(255,120,40,0)');
  g.globalCompositeOperation = 'lighter'; g.fillStyle = gl; g.fillRect(cx - 200 * k, cy - 200 * k, 400 * k, 400 * k); g.globalCompositeOperation = 'source-over';
  if (name === 'A') {   // ring marks: three hand-drawn arcs each side of the clock, in the accent, with a soft dark edge so they sit on any value
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
      const r = 50 + i * 22, a = s < 0 ? Math.PI : 0, span = 0.55 - i * 0.07;
      wobblyArc(g, cx, cy - 18, r, a - span, a + span, 9, 'rgba(20,16,50,0.35)'); wobblyArc(g, cx, cy - 18, r, a - span, a + span, 5.5, ACCENT);
    }
  }
  if (name === 'B') {   // key-clack marks at the brain's busy hand: the same hand-drawn stroke as the alarm's ring marks
    const [hx, hy] = project(brainHandWorld);
    for (const a of [-2.5, -2.0, -1.5]) { const x0 = hx + Math.cos(a) * 40, y0 = hy + Math.sin(a) * 40, x1 = hx + Math.cos(a) * 68, y1 = hy + Math.sin(a) * 68;
      g.lineCap = 'round'; g.strokeStyle = 'rgba(20,16,50,0.3)'; g.lineWidth = 8; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = ACCENT; g.lineWidth = 5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
  }
  const v = g.createRadialGradient(W / 2, H * 0.48, H * 0.35, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(8,8,30,0)'); v.addColorStop(1, 'rgba(8,8,30,0.42)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}

if (location.hash === '#nowall') scene.traverse(m => { if (m.isMesh && m.material === wall2M) m.visible = false; });
window.FRAMES = ['A', 'B'];
window.renderFrame = async name => {
  if (!KEYS[name]) return true;   // shoot.py waitForFunction calls this once with no name: just answer "ready"
  await document.fonts.load(`bold 40px ${FONT_HAND}`); await document.fonts.load(`bold 40px ${FONT_CLOCK}`);
  const k = KEYS[name]; camera.fov = k.fov; camera.position.set(...k.pos); camera.lookAt(...k.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  cue.visible = k.cue;
  const focus = k.cue ? camera.position.distanceTo(tapeTopWorld.clone().lerp(HEAD, 0.45)) : camera.position.distanceTo(HEAD);
  Object.assign(dofMat.uniforms, {}); dofMat.uniforms.focus.value = focus; dofMat.uniforms.K.value = k.K * SS; dofMat.uniforms.maxR.value = k.maxR * SS;
  R.setRenderTarget(rt); R.render(scene, camera); R.setRenderTarget(null); R.render(postScene, postCam);
  const out = document.getElementById('c'), g = out.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(glc, 0, 0, W, H);
  overlay(g, name); return true;
};
