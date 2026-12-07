// scene.js: style 5 "Night Painting" (psychology style lab, 7 Dec 2026).
// A lit three.js bedroom before dawn (PBR materials, moonlight through the window with PCSS soft shadows, a light shaft,
// a glowing phone at 6:00), a painted 2D sleeper on cards in the bed, and a post pass written here
// (depth of field from the depth buffer, bloom, ACES, grain, vignette). The tally is 2D typography drawn last.
import * as THREE from 'three';
import { paintHead, paintGrip } from './paint.js';

const W = 1920, H = 1080;
const R = (() => { let s = 99; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); })();
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c, rep) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };

// ---------------- soft shadows (PCSS, adapted from kit_b/popup3d.mjs enableSoftShadows) ----------------
function enablePCSS(light, { softness = 0.5, maxPenumbra = 0.25, minPenumbra = 0.006 } = {}) {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment; if (chunk.includes('nightPCSS')) return;
  const cam = light.shadow.camera, width = cam.right - cam.left, range = cam.far - cam.near, f = v => v.toFixed(6);
  const fn = `
#define NP_SEARCH ${f(maxPenumbra / width)}
#define NP_PEN ${f((range * softness) / width)}
#define NP_MIN ${f(minPenumbra / width)}
float npIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec2 npVogel( int i, int n, float phi ) { float r = sqrt( ( float( i ) + 0.5 ) / float( n ) ); float t = float( i ) * 2.39996323 + phi; return vec2( cos( t ), sin( t ) ) * r; }
float nightPCSS( sampler2D sm, vec2 uv, float zr ) {
  float phi = npIGN( gl_FragCoord.xy ) * 6.2831853; float blk = 0.0; float n = 0.0;
  for ( int i = 0; i < 20; i ++ ) { float d = textureLod( sm, uv + npVogel( i, 20, phi ) * NP_SEARCH, 0.0 ).r; if ( d < zr ) { blk += d; n += 1.0; } }
  if ( n < 0.5 ) return 1.0;
  blk /= n; float rad = clamp( ( zr - blk ) * NP_PEN, NP_MIN, NP_SEARCH ); float s = 0.0;
  for ( int i = 0; i < 32; i ++ ) { float d = textureLod( sm, uv + npVogel( i, 32, phi + 1.7 ) * rad, 0.0 ).r; s += step( zr, d ); }
  return s / 32.0;
}
`;
  const basic = chunk.lastIndexOf('float getShadow( sampler2D shadowMap'), read = 'float depth = texture2D( shadowMap, shadowCoord.xy ).r;', at = basic < 0 ? -1 : chunk.indexOf(read, basic);
  if (at < 0) { console.warn('real: shadow chunk changed; soft shadows off'); return; }
  THREE.ShaderChunk.shadowmap_pars_fragment = (chunk.slice(0, at) + 'return mix( 1.0, nightPCSS( shadowMap, shadowCoord.xy, shadowCoord.z ), shadowIntensity );\n' + chunk.slice(at))
    .replace('#ifdef USE_SHADOWMAP', '#ifdef USE_SHADOWMAP\n' + fn);
}

// ---------------- procedural textures ----------------
function woodFloor() {
  const c = cvs(2048, 2048), g = c.getContext('2d'), pw = 2048 / 14;
  for (let i = 0; i < 14; i++) {
    let y = -R() * 1400;
    while (y < 2048) {
      const len = 900 + R() * 900, l = 30 + R() * 12, hgt = 24 + R() * 8;
      g.fillStyle = `hsl(${hgt},${34 + R() * 10}%,${l}%)`; g.fillRect(i * pw, y, pw, len);
      for (let k = 0; k < 40; k++) {                       // grain
        g.strokeStyle = `rgba(${R() < 0.5 ? '40,24,14' : '120,80,50'},${0.08 + R() * 0.12})`; g.lineWidth = 1 + R() * 2;
        const x = i * pw + R() * pw; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + (R() - 0.5) * 14, y + len * 0.3, x + (R() - 0.5) * 14, y + len * 0.7, x + (R() - 0.5) * 8, y + len); g.stroke();
      }
      g.fillStyle = 'rgba(20,12,8,0.75)'; g.fillRect(i * pw, y, pw, 3); y += len;
    }
    g.fillStyle = 'rgba(20,12,8,0.8)'; g.fillRect(i * pw, 0, 3, 2048);
  }
  return tex(c, [2.2, 2.2]);
}
function plaster(base) {
  const c = cvs(1024, 1024), g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,255,255'},${R() * 0.035})`; const r = 1 + R() * 6; g.fillRect(R() * 1024, R() * 1024, r, r); }
  return tex(c, [3, 3]);
}
function linen(base, rep) {
  const c = cvs(512, 512), g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 512; i += 2) { g.fillStyle = `rgba(0,0,0,${R() * 0.05})`; g.fillRect(0, i, 512, 1); g.fillRect(i, 0, 1, 512); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(255,255,255,${R() * 0.05})`; g.fillRect(R() * 512, R() * 512, 2, 1); }
  return tex(c, rep);
}
function walnut() {
  const c = cvs(512, 512), g = c.getContext('2d'); g.fillStyle = '#3d2618'; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 120; k++) { g.strokeStyle = `rgba(${R() < 0.5 ? '20,10,6' : '110,70,44'},${0.1 + R() * 0.15})`; g.lineWidth = 1 + R() * 3;
    const y = R() * 512; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y + (R() - 0.5) * 30, 340, y + (R() - 0.5) * 30, 512, y + (R() - 0.5) * 10); g.stroke(); }
  return tex(c, [1, 1]);
}
function rugTex() {
  const c = cvs(1024, 1536), g = c.getContext('2d'); g.fillStyle = '#5a5552'; g.fillRect(0, 0, 1024, 1536);
  g.strokeStyle = '#8a7e70'; g.lineWidth = 26; g.strokeRect(60, 60, 904, 1416); g.strokeStyle = '#3c3a40'; g.lineWidth = 10; g.strokeRect(110, 110, 804, 1316);
  for (let i = 0; i < 40000; i++) { g.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,255,255'},${R() * 0.07})`; g.fillRect(R() * 1024, R() * 1536, 2, 2); }
  return tex(c);
}
function skyTex() {
  const c = cvs(1024, 1024), g = c.getContext('2d');
  const sg = g.createLinearGradient(0, 0, 0, 1024);
  sg.addColorStop(0, '#0b1a3f'); sg.addColorStop(0.55, '#1d3d78'); sg.addColorStop(0.8, '#3a62a0'); sg.addColorStop(1, '#5d6f98');
  g.fillStyle = sg; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(220,230,255,${R() * 0.7})`; g.fillRect(R() * 1024, R() * 560, 2, 2); }
  g.fillStyle = '#0a1226';                              // rooftops and a tree, far away
  g.beginPath(); g.moveTo(0, 1024); g.lineTo(0, 820);
  for (let x = 0; x <= 1024; x += 64) g.lineTo(x, 800 + ((x * 7919) % 97) * 0.6 - (x > 300 && x < 520 ? 60 : 0));
  g.lineTo(1024, 1024); g.closePath(); g.fill();
  // a bare winter tree in silhouette: a trunk forking into tapering branches and fine twigs (own seed: other textures keep theirs)
  let ts = 5; const tr = () => ((ts = (ts * 1664525 + 1013904223) >>> 0) / 4294967296);
  g.strokeStyle = '#0a1226'; g.lineCap = 'round';
  const branch = (x, y, ang, len, w, d) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    g.lineWidth = w; g.beginPath(); g.moveTo(x, y);
    g.quadraticCurveTo((x + x2) / 2 + (tr() - 0.5) * len * 0.25, (y + y2) / 2 + (tr() - 0.5) * len * 0.25, x2, y2); g.stroke();
    if (d === 0) return;
    const n = d > 3 ? 2 : 2 + (tr() < 0.5 ? 1 : 0);
    for (let i = 0; i < n; i++) branch(x2, y2, ang + (i - (n - 1) / 2) * (0.5 + tr() * 0.3) + (tr() - 0.5) * 0.2, len * (0.68 + tr() * 0.12), w * 0.62, d - 1);
  };
  branch(740, 900, -Math.PI / 2 - 0.05, 85, 16, 7);
  return tex(c);
}
function phoneTex() {
  const c = cvs(360, 760), g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 760); bg.addColorStop(0, '#ffcf8a'); bg.addColorStop(1, '#f08a3c');
  g.fillStyle = bg; g.fillRect(0, 0, 360, 760);
  g.fillStyle = '#2a1408'; g.textAlign = 'center';
  g.font = '600 150px "Avenir Next", "Helvetica Neue", sans-serif'; g.fillText('6:00', 180, 300);
  g.font = '600 34px "Avenir Next", sans-serif'; g.fillText('ALARM', 180, 365);
  g.fillStyle = 'rgba(42,20,8,0.85)'; g.beginPath(); g.roundRect(60, 560, 240, 70, 35); g.fill();
  g.fillStyle = '#ffcf8a'; g.font = '600 30px "Avenir Next", sans-serif'; g.fillText('SNOOZE', 180, 606);
  return tex(c);
}

function clockTex() {
  // amber seven-segment digits on black glass
  const c = cvs(720, 264), g = c.getContext('2d'); g.fillStyle = '#060404'; g.fillRect(0, 0, 720, 264);
  const SEG = { a: [0, 0, 1, 0], b: [1, 0, 1, 1], c: [1, 1, 1, 2], d: [0, 2, 1, 2], e: [0, 1, 0, 2], f: [0, 0, 0, 1], g: [0, 1, 1, 1] };
  const DIG = { '6': 'acdefg', '0': 'abcdef' };
  const digit = (ch, x0, y0, w, h, t) => { for (const k of DIG[ch]) { const [x1, y1, x2, y2] = SEG[k];
    const ax = x0 + x1 * w, ay = y0 + y1 * h / 2, bx = x0 + x2 * w, by = y0 + y2 * h / 2; g.beginPath(); g.moveTo(ax + (bx > ax ? t * 0.7 : 0) - 3 * (y1), ay + (by > ay ? t * 0.7 : 0)); g.lineTo(bx - (bx > ax ? t * 0.7 : 0) - 3 * y2, by - (by > ay ? t * 0.7 : 0)); g.stroke(); } };
  g.lineCap = 'round'; g.lineWidth = 22; g.strokeStyle = 'rgba(255,140,40,0.08)';
  for (const [ch, x] of [['8', 90], ['8', 330], ['8', 520]]) {}  // (unlit segments omitted: clean read)
  g.strokeStyle = '#ffb060'; g.shadowColor = '#ff7a20'; g.shadowBlur = 18; const t = 22;
  digit('6', 110, 52, 110, 160, t); digit('0', 350, 52, 110, 160, t); digit('0', 530, 52, 110, 160, t);
  g.fillStyle = '#ffb060'; g.beginPath(); g.arc(282, 100, 12, 0, 7); g.arc(276, 168, 12, 0, 7); g.fill();
  return tex(c);
}

// ---------------- geometry helpers ----------------
function roundedBox(w, h, d, r, seg = 6) {
  const geo = new THREE.BoxGeometry(w, h, d, seg * 2, seg * 2, seg * 2), p = geo.attributes.position, v = new THREE.Vector3(), inner = new THREE.Vector3();
  const hw = w / 2 - r, hh = h / 2 - r, hd = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); inner.set(THREE.MathUtils.clamp(v.x, -hw, hw), THREE.MathUtils.clamp(v.y, -hh, hh), THREE.MathUtils.clamp(v.z, -hd, hd));
    v.sub(inner); if (v.lengthSq() > 0) v.setLength(r); v.add(inner); p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals(); return geo;
}
const std = (o) => new THREE.MeshStandardMaterial(o);
function add(scene, geo, mat, x, y, z, shadow = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; scene.add(m); return m;
}

// ---------------- the room ----------------
const ROOM = { x0: -2.4, x1: 3.4, z0: -2.6, z1: 3.6, h: 2.65 };
const BED = { cx: 0.3, w: 1.45, z0: -2.5, z1: -0.35, top: 0.58 };
const HEAD = new THREE.Vector3(0.63, 0.705, -2.075);   // centre of the head card (face up in the pillow)
const PHONE = new THREE.Vector3(1.38, 0.56, -2.13);
const MOON_DIR = new THREE.Vector3(1, -0.6, 0.3).normalize();       // direction the moonlight travels (into the room)
const WIN = { x: ROOM.x0, z0: -1.75, z1: -0.45, y0: 0.95, y1: 2.15 };

function buildRoom(scene) {
  const floorM = std({ map: woodFloor(), roughness: 0.42, metalness: 0 });
  const wallM = std({ map: plaster('#7c8288'), roughness: 0.92 });
  add(scene, new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.z1 - ROOM.z0).rotateX(-Math.PI / 2), floorM, (ROOM.x0 + ROOM.x1) / 2, 0, (ROOM.z0 + ROOM.z1) / 2, false);
  add(scene, new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.h), wallM, (ROOM.x0 + ROOM.x1) / 2, ROOM.h / 2, ROOM.z0);           // back wall
  add(scene, new THREE.PlaneGeometry(ROOM.z1 - ROOM.z0, ROOM.h).rotateY(-Math.PI / 2), wallM, ROOM.x1, ROOM.h / 2, (ROOM.z0 + ROOM.z1) / 2); // right wall
  add(scene, new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.h).rotateY(Math.PI), wallM, (ROOM.x0 + ROOM.x1) / 2, ROOM.h / 2, ROOM.z1);  // front wall
  add(scene, new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.z1 - ROOM.z0).rotateX(Math.PI / 2), std({ color: '#6b7078', roughness: 1 }), (ROOM.x0 + ROOM.x1) / 2, ROOM.h, (ROOM.z0 + ROOM.z1) / 2);
  // left wall with a window hole: four thick boxes (they cast the window's shadow shape)
  const t = 0.16, L = ROOM.x0 - t / 2, D = ROOM.z1 - ROOM.z0;
  const wb = (z0, z1, y0, y1) => add(scene, new THREE.BoxGeometry(t, y1 - y0, z1 - z0), wallM, L, (y0 + y1) / 2, (z0 + z1) / 2);
  wb(ROOM.z0, WIN.z0, 0, ROOM.h); wb(WIN.z1, ROOM.z1, 0, ROOM.h); wb(WIN.z0, WIN.z1, 0, WIN.y0); wb(WIN.z0, WIN.z1, WIN.y1, ROOM.h);
  // window frame, mullions, sill (painted white wood, catching the moon)
  const frameM = std({ color: '#c9ccd2', roughness: 0.6 });
  const fz = (WIN.z0 + WIN.z1) / 2, fy = (WIN.y0 + WIN.y1) / 2;
  add(scene, new THREE.BoxGeometry(0.05, WIN.y1 - WIN.y0, 0.04), frameM, L, fy, fz);
  add(scene, new THREE.BoxGeometry(0.05, 0.04, WIN.z1 - WIN.z0), frameM, L, fy + 0.1, fz);
  for (const z of [WIN.z0 + 0.03, WIN.z1 - 0.03]) add(scene, new THREE.BoxGeometry(t + 0.02, WIN.y1 - WIN.y0, 0.06), frameM, L, fy, z);
  for (const y of [WIN.y0 + 0.03, WIN.y1 - 0.03]) add(scene, new THREE.BoxGeometry(t + 0.02, 0.06, WIN.z1 - WIN.z0), frameM, L, y, fz);
  add(scene, new THREE.BoxGeometry(0.26, 0.04, WIN.z1 - WIN.z0 + 0.2), frameM, L + 0.08, WIN.y0 - 0.01, fz);   // sill
  // the sky outside (emissive, unlit)
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(6, 4).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ map: skyTex(), color: new THREE.Color(1.6, 1.6, 1.6) }));
  sky.position.set(ROOM.x0 - 1.4, 1.6, fz); scene.add(sky);
  // curtains: folded cloth either side of the window
  const curtM = std({ map: linen('#8c94a6', [3, 2]), roughness: 0.95, side: THREE.DoubleSide });
  for (const [z0, sgn] of [[WIN.z0 - 0.32, 1], [WIN.z1 + 0.04, -1]]) {
    const geo = new THREE.PlaneGeometry(0.34, 2.3, 40, 20), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i); p.setZ(i, 0.035 * Math.sin(u * 60) + 0.01 * Math.sin(u * 23 + p.getY(i) * 2)); }
    geo.computeVertexNormals(); geo.rotateY(Math.PI / 2);
    add(scene, geo, curtM, ROOM.x0 + 0.1, 2.3 / 2 + 0.25, z0 + 0.17);
  }
  add(scene, new THREE.CylinderGeometry(0.012, 0.012, WIN.z1 - WIN.z0 + 1.0).rotateX(Math.PI / 2), std({ color: '#222', metalness: 0.8, roughness: 0.4 }), ROOM.x0 + 0.1, 2.42, fz);
  // skirting board
  const skM = std({ color: '#b9bcc2', roughness: 0.6 });
  add(scene, new THREE.BoxGeometry(ROOM.x1 - ROOM.x0, 0.09, 0.02), skM, (ROOM.x0 + ROOM.x1) / 2, 0.045, ROOM.z0 + 0.01);
  add(scene, new THREE.BoxGeometry(0.02, 0.09, D), skM, ROOM.x0 + 0.01, 0.045, (ROOM.z0 + ROOM.z1) / 2);
  // a framed print above the bed (dark sea, thin oak frame)
  const pc = cvs(512, 384), pg = pc.getContext('2d'), gr = pg.createLinearGradient(0, 0, 0, 384);
  gr.addColorStop(0, '#2d3a52'); gr.addColorStop(0.55, '#6a7891'); gr.addColorStop(0.56, '#23304a'); gr.addColorStop(1, '#141c2e');
  pg.fillStyle = '#d8d6cf'; pg.fillRect(0, 0, 512, 384); pg.fillStyle = gr; pg.fillRect(56, 56, 400, 272);
  add(scene, new THREE.BoxGeometry(0.86, 0.66, 0.03), std({ color: '#5a4030', roughness: 0.5 }), BED.cx, 1.62, ROOM.z0 + 0.016);
  add(scene, new THREE.PlaneGeometry(0.8, 0.6), std({ map: tex(pc), roughness: 0.3 }), BED.cx, 1.62, ROOM.z0 + 0.033, false);
  // rug beside the bed, in the moonlight
  add(scene, new THREE.BoxGeometry(1.5, 0.012, 2.2), std({ map: rugTex(), roughness: 1 }), -1.15, 0.006, -0.9);
}

function duvetGeo() {
  // a cloth sheet over the mattress: flat top with the body's shape and folds, turning down over the sides and foot
  const hw = BED.w / 2 + 0.03, zTop = BED.z0 + 0.485, zFoot = BED.z1 + 0.03, drop = 0.3, top = BED.top + 0.03;
  const nu = 120, nv = 160, pos = [], uv = [], idx = [];
  const bodyH = (x, z) => {                          // the sleeper's shape under the duvet (on his back)
    const bx = x - (BED.cx + 0.33); let h = 0;
    const along = (z - zTop) / (zFoot - zTop);
    h += 0.13 * Math.exp(-((bx / 0.3) ** 2)) * Math.exp(-(((along - 0.15) / 0.2) ** 2));                   // chest and shoulders
    h += 0.035 * Math.exp(-(((z - zTop - 0.05) / 0.035) ** 2));                                              // turned-down band
    h += 0.13 * Math.exp(-((bx / 0.24) ** 2)) * Math.exp(-(((along - 0.42) / 0.16) ** 2));                 // hips
    for (const lx of [-0.11, 0.11]) h += 0.09 * Math.exp(-(((bx - lx * (1 + along * 0.4)) / 0.1) ** 2)) * Math.exp(-(((along - 0.7) / 0.22) ** 2)); // legs
    h += 0.11 * Math.exp(-(((bx - 0.02) / 0.15) ** 2)) * Math.exp(-(((along - 0.93) / 0.05) ** 2));        // feet
    return h;
  };
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const su = -hw - drop + (i / nu) * 2 * (hw + drop), sv = zTop - 0.1 + (j / nv) * (zFoot - zTop + drop + 0.1);
    let x = BED.cx + THREE.MathUtils.clamp(su, -hw, hw), z = THREE.MathUtils.clamp(sv, zTop, zFoot), y = top;
    const eTop = Math.max(0, zTop - sv);
    const ox = Math.max(0, Math.abs(su) - hw), oz = Math.max(0, sv - zFoot), o = Math.max(ox, oz);
    const fold = 0.012 * Math.sin(su * 13 + sv * 3) + 0.008 * Math.sin(sv * 21 - su * 5);
    if (o === 0) { y += bodyH(x, z) + fold * (1 - Math.abs(su) / hw * 0.5);
      if (eTop > 0) { const k = Math.min(1, eTop / 0.04); z -= 0.022 * Math.sin(k * Math.PI / 2); y = Math.max(top - 0.025, y - eTop * 0.9 + 0.012 * (1 - k)); } }
    else {                                           // hanging part: rounds over the edge, then falls with soft waves
      const k = Math.min(1, o / 0.06), out = 0.035 * Math.sin(k * Math.PI / 2);
      if (ox > 0) x += Math.sign(su) * out; if (oz > 0) z += out;
      y = top - o + 0.02 * (1 - k); x += Math.sign(su) * (ox > 0 ? 0.015 * Math.sin(sv * 18) * (o / drop) : 0); z += oz > 0 ? 0.015 * Math.sin(su * 18) * (o / drop) : 0;
    }
    pos.push(x, y, z); uv.push(i / nu * 3, j / nv * 4);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  // turned-down top edge: a soft roll across the chest
  return geo;
}

function buildBed(scene) {
  const wood = std({ map: walnut(), roughness: 0.55 });
  const L = BED.z1 - BED.z0, cz = (BED.z0 + BED.z1) / 2;
  add(scene, roundedBox(BED.w + 0.12, 0.26, L + 0.04, 0.03), wood, BED.cx, 0.22, cz);                     // bed frame
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(scene, new THREE.BoxGeometry(0.07, 0.1, 0.07), wood, BED.cx + x * (BED.w / 2), 0.05, cz + z * (L / 2 - 0.02));
  add(scene, roundedBox(BED.w + 0.16, 1.05, 0.08, 0.03), std({ map: linen('#3b4252', [2, 2]), roughness: 0.95 }), BED.cx, 0.62, BED.z0 + 0.02); // upholstered headboard
  const sheetM = std({ map: linen('#c8ccd4', [3, 3]), roughness: 0.9 });
  add(scene, roundedBox(BED.w, 0.24, L - 0.06, 0.06), sheetM, BED.cx, BED.top - 0.12, cz + 0.02);        // mattress + fitted sheet
  // pillows: soft rounded boxes, squashed thinner at the edges, a dent where the head lies
  const pillow = (x, z, w, dent) => {
    const geo = roundedBox(w, 0.16, 0.42, 0.075, 8), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) / (w / 2), v = p.getZ(i) / 0.21; let y = p.getY(i) * (1 - 0.55 * Math.max(u * u * u * u, v * v * v * v));
      if (dent !== null && y > 0) {                     // a head-shaped hollow, the pillow puffed up in a soft rim around it
        const r2 = ((u * w / 2 - dent) / 0.11) ** 2 + ((v * 0.21 - 0.03) / 0.16) ** 2;
        y += -0.085 * Math.exp(-r2) + 0.03 * Math.exp(-((Math.sqrt(r2) - 1.7) ** 2) / 0.5) * (1 - v * v * v * v);
      }
      p.setY(i, y);
    }
    geo.computeVertexNormals(); return add(scene, geo, sheetM, x, BED.top + 0.06, z);
  };
  pillow(BED.cx - 0.34, BED.z0 + 0.3, 0.62, null); pillow(BED.cx + 0.33, BED.z0 + 0.33, 0.62, 0.0);
  const duvet = add(scene, duvetGeo(), std({ map: linen('#b3bccb', [1, 1]), roughness: 0.95, side: THREE.DoubleSide }), 0, 0, 0);
  // the turned-down band of the duvet across the chest

}

function buildNightstand(scene) {
  const wood = std({ map: walnut(), roughness: 0.5 }), x = 1.45, z = -2.28;
  add(scene, roundedBox(0.5, 0.5, 0.42, 0.012), wood, x, 0.31, z);
  add(scene, new THREE.BoxGeometry(0.46, 0.005, 0.005), std({ color: '#120a06' }), x, 0.38, z + 0.212, false);    // drawer gap
  add(scene, new THREE.SphereGeometry(0.014, 16, 12), std({ color: '#b08a50', metalness: 0.9, roughness: 0.3 }), x, 0.46, z + 0.215);
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(scene, new THREE.CylinderGeometry(0.014, 0.01, 0.06, 10), wood, x + dx * 0.21, 0.03, z + dz * 0.17);
  // two books, a glass of water
  add(scene, roundedBox(0.17, 0.03, 0.24, 0.004, 2), std({ color: '#3d4a5c', roughness: 0.8 }), x + 0.11, 0.575, z - 0.06);
  add(scene, roundedBox(0.15, 0.025, 0.21, 0.004, 2), std({ color: '#7a6a58', roughness: 0.8 }), x + 0.115, 0.603, z - 0.07).rotation.y = 0.12;
  add(scene, new THREE.CylinderGeometry(0.032, 0.028, 0.11, 24), std({ color: '#9fb4c8', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.45 }), x + 0.13, 0.616 + 0.055, z - 0.08);
  // the alarm clock, facing the bed, glowing 6:00 (the brightest thing in the room)
  const ck = new THREE.Group(); ck.position.copy(PHONE); ck.rotation.y = 0.12; scene.add(ck);
  const body = new THREE.Mesh(roundedBox(0.21, 0.09, 0.075, 0.012, 3), std({ color: '#121216', roughness: 0.35, metalness: 0.2 })); body.position.y = 0.045; body.castShadow = true; body.receiveShadow = true; ck.add(body);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.066), new THREE.MeshBasicMaterial({ map: clockTex(), color: new THREE.Color(9, 9, 9) }));
  scr.position.set(0, 0.045, 0.0381); ck.add(scr);
}

function buildSleeper(scene) {
  // the painted head and shoulders: one card in the pillow, turned to face between the two camera keys
  const head = paintHead(), T = tex(head);
  const mat = new THREE.MeshBasicMaterial({ map: T, transparent: true, alphaTest: 0.04, color: new THREE.Color(1.1, 1.1, 1.1) });
  const card = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.64), mat);
  // he lies on his back: the card lies almost flat in the pillow's hollow (crown toward the headboard, chin at the duvet edge),
  // face turned up at the ceiling (chin tucked a touch by the pillow); the back of the skull is sunk in the hollow, the rim rises round the sides
  card.position.copy(HEAD); card.up.set(0, 0, -1);
  card.lookAt(HEAD.clone().add(new THREE.Vector3(0.03, 0.99, 0.08).normalize()));
  scene.add(card);
  // a soft contact shadow pressed into the pillow behind the head
  const sc = cvs(256, 256), sg = sc.getContext('2d'), gr = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
  gr.addColorStop(0, 'rgba(8,10,20,0.75)'); gr.addColorStop(1, 'rgba(8,10,20,0)'); sg.fillStyle = gr; sg.fillRect(0, 0, 256, 256);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: tex(sc), transparent: true, depthWrite: false }));
  sh.position.set(HEAD.x, 0.655, HEAD.z - 0.07); scene.add(sh);
  // his right hand holding the duvet edge up under his chin: painted fingers lying on the duvet just below its top edge
  const hm = new THREE.MeshBasicMaterial({ map: tex(paintGrip()), transparent: true, alphaTest: 0.04, color: new THREE.Color(0.82, 0.8, 0.84) });
  const hand = new THREE.Mesh(new THREE.PlaneGeometry(0.105, 0.075), hm);
  hand.position.set(HEAD.x + 0.085, 0.745, -1.975); hand.up.set(0, 0, -1);
  hand.lookAt(hand.position.clone().add(new THREE.Vector3(0.1, 1, 0.12).normalize())); scene.add(hand);
  return { card, hand };
}

function buildLights(scene) {
  scene.add(new THREE.HemisphereLight('#3a4a78', '#1a1612', 0.55));
  const moon = new THREE.DirectionalLight('#a9c0ff', 5.2);
  const tgt = new THREE.Vector3(-0.4, 0.4, -0.9); moon.position.copy(tgt).addScaledVector(MOON_DIR, -8); moon.target.position.copy(tgt);
  scene.add(moon, moon.target); moon.castShadow = true;
  const s = moon.shadow; s.mapSize.set(4096, 4096); Object.assign(s.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 2, far: 16 }); s.bias = -0.0003; s.normalBias = 0.01;
  s.camera.updateProjectionMatrix(); enablePCSS(moon, { softness: 0.015, maxPenumbra: 0.08 });   // tighter penumbra: the window's cross reads on the floor
  // soft cool spill from the window into the room, and the phone's warm alarm glow
  const spill = new THREE.PointLight('#5b78c4', 1.6, 6, 1.4); spill.position.set(ROOM.x0 + 0.7, 1.6, -1.1); scene.add(spill);
  const glow = new THREE.PointLight('#ff9a48', 0.55, 2.2, 2); glow.position.copy(PHONE).add(new THREE.Vector3(-0.02, 0.045, 0.06)); scene.add(glow);
  const glow2 = new THREE.PointLight('#ff9a48', 0.12, 1.0, 2); glow2.position.set(1.1, 0.8, -2.1); scene.add(glow2);  // bounce toward the face
}

// ---------------- post: depth of field + bloom + ACES + grain + vignette ----------------
const quadV = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
function makePost(renderer) {
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  rt.depthTexture = new THREE.DepthTexture(W, H); rt.depthTexture.type = THREE.FloatType;
  const half = () => new THREE.WebGLRenderTarget(W / 4, H / 4, { type: THREE.HalfFloatType });
  const b1 = half(), b2 = half(), dofRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
  const qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); q.frustumCulled = false; qs.add(q);
  const pass = (mat, target) => { q.material = mat; renderer.setRenderTarget(target); renderer.render(qs, qc); };
  // volumetric moonlight: march each pixel's view ray through the window's light prism (soft edges, the mullion cross, dust)
  const beamRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
  const beam = new THREE.ShaderMaterial({ uniforms: { tC: { value: null }, tD: { value: null }, invVP: { value: new THREE.Matrix4() }, camPos: { value: new THREE.Vector3() }, dens: { value: 1 } },
    vertexShader: quadV, fragmentShader: `uniform sampler2D tC, tD; uniform mat4 invVP; uniform vec3 camPos; uniform float dens; varying vec2 vUv;
    const vec3 LD = vec3(${MOON_DIR.x.toFixed(5)}, ${MOON_DIR.y.toFixed(5)}, ${MOON_DIR.z.toFixed(5)});
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    float inBeam(vec3 p){ float t = (p.x - (${ROOM.x0.toFixed(3)})) / LD.x; if (t < 0.0) return 0.0; vec3 q = p - LD * t;
      float u = (q.z - (${WIN.z0.toFixed(3)})) / ${(WIN.z1 - WIN.z0).toFixed(3)}, v = (q.y - (${WIN.y0.toFixed(3)})) / ${(WIN.y1 - WIN.y0).toFixed(3)};
      float e = 0.02 + t * 0.03;
      float m = smoothstep(-e, e, u) * smoothstep(1.0 + e, 1.0 - e, u) * smoothstep(-e, e, v) * smoothstep(1.0 + e, 1.0 - e, v);
      float vb = abs(v - ${((((WIN.y0 + WIN.y1) / 2 + 0.1) - WIN.y0) / (WIN.y1 - WIN.y0)).toFixed(3)}), ub = abs(u - 0.5);
      m *= 1.0 - 0.85 * (1.0 - smoothstep(0.012, 0.012 + e, vb)) ; m *= 1.0 - 0.85 * (1.0 - smoothstep(0.012, 0.012 + e, ub));
      float dust = 0.75 + 0.25 * sin(p.x * 7.0 + p.y * 11.0) * sin(p.z * 9.0 - p.y * 5.0);
      return m * exp(-t * 0.35) * dust; }
    void main(){ vec3 c = texture2D(tC, vUv).rgb; float d = texture2D(tD, vUv).r;
      vec4 w = invVP * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); w /= w.w; vec3 ro = camPos, rd = w.xyz - camPos; float L = length(rd); rd /= L;
      float j = h(gl_FragCoord.xy); float acc = 0.0; const int N = 64; float st = L / float(N);
      for (int i = 0; i < N; i++) { vec3 p = ro + rd * st * (float(i) + j); acc += inBeam(p); }
      c += vec3(0.42, 0.55, 0.95) * acc * st * dens * 0.32;
      gl_FragColor = vec4(c, 1.0); }` });
  const dof = new THREE.ShaderMaterial({ uniforms: { tC: { value: null }, tD: { value: null }, near: { value: 0.1 }, far: { value: 30 }, focus: { value: 2 }, aper: { value: 10 }, maxR: { value: 18 }, res: { value: new THREE.Vector2(W, H) } },
    vertexShader: quadV, fragmentShader: `uniform sampler2D tC, tD; uniform float near, far, focus, aper, maxR; uniform vec2 res; varying vec2 vUv;
    float lin(float d){ return near*far/(far - d*(far-near)); }
    float cocZ(float z){ return clamp(aper * abs(1.0/focus - 1.0/z) * 60.0, 0.0, maxR); }
    void main(){ float z0 = lin(texture2D(tD, vUv).r); float c0 = cocZ(z0); vec3 acc = vec3(0.0); float wsum = 0.0;
      for (int i = 0; i < 128; i++) { float r = sqrt((float(i)+0.5)/128.0); float t = float(i)*2.39996323; vec2 o = vec2(cos(t), sin(t))*r;
        float rr = r*maxR; vec2 uv2 = vUv + o*maxR/res; float zs = lin(texture2D(tD, uv2).r); float cs = cocZ(zs);
        if (zs > z0) cs = min(cs, c0);
        float w = (i == 0) ? 1.0 : smoothstep(rr - 1.0, rr + 1.0, cs);
        acc += texture2D(tC, uv2).rgb*w; wsum += w; }
      gl_FragColor = vec4(acc/wsum, 1.0); }` });
  const bright = new THREE.ShaderMaterial({ uniforms: { tC: { value: null } }, vertexShader: quadV,
    fragmentShader: 'uniform sampler2D tC; varying vec2 vUv; void main(){ vec3 c = texture2D(tC, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(0.9, 3.0, l), 1.0); }' });
  const blur = new THREE.ShaderMaterial({ uniforms: { tC: { value: null }, dir: { value: new THREE.Vector2() } }, vertexShader: quadV,
    fragmentShader: 'uniform sampler2D tC; uniform vec2 dir; varying vec2 vUv; void main(){ vec3 a = vec3(0.0); float ws = 0.0; for (int i = -24; i <= 24; i++){ float w = exp(-float(i*i)/180.0); a += texture2D(tC, vUv + dir*float(i)).rgb*w; ws += w; } gl_FragColor = vec4(a/ws, 1.0); }' });
  const fin = new THREE.ShaderMaterial({ uniforms: { tC: { value: null }, tB: { value: null }, expo: { value: 1 }, bloom: { value: 0.5 }, seed: { value: 1 } }, vertexShader: quadV,
    fragmentShader: `uniform sampler2D tC, tB; uniform float expo, bloom, seed; varying vec2 vUv;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed) * 43758.5453); }
    void main(){ vec3 c = texture2D(tC, vUv).rgb + texture2D(tB, vUv).rgb * bloom; c = aces(c * expo);
      c = pow(c, vec3(1.0/2.2));
      vec2 d = vUv - 0.5; c *= 1.0 - 0.55 * smoothstep(0.25, 0.85, length(d * vec2(1.25, 1.0)));
      float l = dot(c, vec3(0.299, 0.587, 0.114)); float n = (h(gl_FragCoord.xy) + h(gl_FragCoord.xy + 17.0) - 1.0);
      c += n * 0.045 * (1.0 - l * 0.6);
      gl_FragColor = vec4(c, 1.0); }` });
  return {
    run(scene, cam, { focus, aper, maxR, expo }) {
      renderer.setRenderTarget(rt); renderer.render(scene, cam);
      beam.uniforms.tC.value = rt.texture; beam.uniforms.tD.value = rt.depthTexture; beam.uniforms.camPos.value.copy(cam.position);
      beam.uniforms.invVP.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); pass(beam, beamRT);
      dof.uniforms.tC.value = beamRT.texture; dof.uniforms.tD.value = rt.depthTexture;
      dof.uniforms.near.value = cam.near; dof.uniforms.far.value = cam.far; dof.uniforms.focus.value = focus; dof.uniforms.aper.value = aper; dof.uniforms.maxR.value = maxR;
      pass(dof, dofRT);
      bright.uniforms.tC.value = dofRT.texture; pass(bright, b1);
      blur.uniforms.tC.value = b1.texture; blur.uniforms.dir.value.set(1 / (W / 4), 0); pass(blur, b2);
      blur.uniforms.tC.value = b2.texture; blur.uniforms.dir.value.set(0, 1 / (H / 4)); pass(blur, b1);
      fin.uniforms.tC.value = dofRT.texture; fin.uniforms.tB.value = b1.texture; fin.uniforms.expo.value = expo; pass(fin, null);
    },
  };
}

// ---------------- camera keys (one calm push + orbit from A to B) ----------------
const KEYS = {
  A: { pos: [2.45, 2.5, 1.2], look: [-0.3, 0.42, -1.45], fov: 40, focus: null, aper: 0.6, maxR: 6, expo: 1.15 },
  B: { pos: [1.27, 1.55, -1.55], look: [0.93, 0.58, -2.26], fov: 36, focus: null, aper: 0.8, maxR: 22, expo: 1.2 },
};

// ---------------- the cue: the brain's tally, in clean typography ----------------
function brainPath(g, x, y, s) {
  // a side-view brain in one fine line: cerebrum, a few folds, cerebellum, brain stem
  g.beginPath();
  g.moveTo(x - 46 * s, y + 10 * s);
  g.bezierCurveTo(x - 60 * s, y - 20 * s, x - 40 * s, y - 46 * s, x - 14 * s, y - 44 * s);
  g.bezierCurveTo(x + 2 * s, y - 58 * s, x + 34 * s, y - 56 * s, x + 44 * s, y - 36 * s);
  g.bezierCurveTo(x + 64 * s, y - 28 * s, x + 66 * s, y + 2 * s, x + 50 * s, y + 14 * s);
  g.bezierCurveTo(x + 46 * s, y + 26 * s, x + 30 * s, y + 30 * s, x + 18 * s, y + 24 * s);
  g.bezierCurveTo(x + 4 * s, y + 30 * s, x - 14 * s, y + 30 * s, x - 24 * s, y + 24 * s);
  g.bezierCurveTo(x - 38 * s, y + 26 * s, x - 48 * s, y + 20 * s, x - 46 * s, y + 10 * s);
  g.moveTo(x + 18 * s, y + 24 * s); g.bezierCurveTo(x + 22 * s, y + 34 * s, x + 40 * s, y + 36 * s, x + 46 * s, y + 22 * s);   // cerebellum
  g.moveTo(x + 12 * s, y + 27 * s); g.bezierCurveTo(x + 12 * s, y + 38 * s, x + 10 * s, y + 46 * s, x + 6 * s, y + 54 * s);  // stem
  for (const [a, b, c, d, e, f2] of [[-30, -10, -18, -30, 0, -26], [6, -40, 12, -20, 30, -24], [-36, 8, -16, 0, -4, 12], [10, 0, 26, -8, 44, 0], [-8, -14, 0, -2, 14, -8]]) {
    g.moveTo(x + a * s, y + b * s); g.bezierCurveTo(x + c * s, y + d * s, x + c * s, y + d * s, x + e * s, y + f2 * s);
  }
}
function drawTally(g, cam, headCard) {
  // anchor at the temple (projected), the tally reads to the right of the head in the soft background
  const temple = new THREE.Vector3(0.62 * 0.3, 0.06 * 0, 0).applyMatrix4(headCard.matrixWorld);
  const p = new THREE.Vector3().copy(headCard.localToWorld(new THREE.Vector3(0.11, 0.1, 0.01))).project(cam);
  const ax = (p.x + 1) / 2 * W, ay = (1 - p.y) / 2 * H;
  const bx = 1210, by = 250;                                   // brain icon
  const tx = 1130, ty = 400, tw = 560;                         // tally block
  g.save();
  // faint glow under the cue so it sits in the air, not on a panel
  const glow = g.createRadialGradient(tx + tw / 2, ty + 150, 20, tx + tw / 2, ty + 150, 460);
  glow.addColorStop(0, 'rgba(6,8,18,0.72)'); glow.addColorStop(1, 'rgba(6,10,24,0)'); g.fillStyle = glow; g.fillRect(tx - 400, ty - 400, tw + 800, 1000);
  // thread from the temple to the brain
  g.strokeStyle = 'rgba(236,238,245,0.55)'; g.lineWidth = 1.6; g.setLineDash([2, 7]); g.lineCap = 'round';
  g.beginPath(); g.moveTo(ax, ay); g.bezierCurveTo(ax + 120, ay - 60, bx - 160, by + 120, bx - 70, by + 22); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#eef0f6'; g.beginPath(); g.arc(ax, ay, 4.5, 0, 7); g.fill();
  g.strokeStyle = 'rgba(238,240,246,0.25)'; g.lineWidth = 1.5; g.beginPath(); g.arc(ax, ay, 12, 0, 7); g.stroke();
  // the brain: a fine luminous line drawing
  g.shadowColor = 'rgba(160,190,255,0.9)'; g.shadowBlur = 18; g.strokeStyle = '#eef2fb'; g.lineWidth = 2.6; g.lineJoin = 'round';
  brainPath(g, bx, by, 1.15); g.stroke(); g.shadowBlur = 0;
  g.fillStyle = 'rgba(238,240,246,0.7)'; g.font = '500 19px "Avenir Next", sans-serif'; g.letterSpacing = '6px';
  g.fillText('RUNNING THE NUMBERS', bx + 90, by + 8);
  // rows
  const rows = [['COLD FLOOR', '−3'], ['LONG DAY', '−5'], ['THAT THING', '−8']];
  g.letterSpacing = '5px';
  rows.forEach(([k, v], i) => {
    const y = ty + i * 78;
    g.font = '500 34px "Avenir Next", sans-serif'; g.fillStyle = '#e9ecf3'; g.textAlign = 'left'; g.fillText(k, tx, y);
    g.letterSpacing = '0px'; g.font = '400 44px "Avenir Next", sans-serif'; g.textAlign = 'right'; g.fillStyle = '#c8d2ea'; g.fillText(v, tx + tw, y + 2); g.letterSpacing = '5px';
    g.strokeStyle = 'rgba(233,236,243,0.16)'; g.lineWidth = 1; g.beginPath(); g.moveTo(tx, y + 24); g.lineTo(tx + tw, y + 24); g.stroke();
  });
  // the rule and the result
  const ry = ty + 3 * 78 - 22;
  g.strokeStyle = '#e9ecf3'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(tx, ry); g.lineTo(tx + tw, ry); g.stroke();
  g.textAlign = 'left'; g.letterSpacing = '7px'; g.font = '600 58px "Avenir Next", sans-serif';
  g.shadowColor = 'rgba(255,150,70,0.65)'; g.shadowBlur = 26; g.fillStyle = '#ffb46e'; g.fillText('STAY IN BED', tx, ry + 78); g.shadowBlur = 0;
  g.letterSpacing = '0px'; g.font = '400 44px "Avenir Next", sans-serif'; g.textAlign = 'right'; g.fillStyle = '#ffb46e'; g.fillText('−16', tx + tw, ry + 76);
  g.restore();
}

// ---------------- page entry ----------------
let ctx3;
function setup() {
  const c3 = cvs(W, H);
  const renderer = new THREE.WebGLRenderer({ canvas: c3, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#05070d');
  buildRoom(scene); buildBed(scene); buildNightstand(scene); buildLights(scene); const fig = buildSleeper(scene);
  const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 30);
  return { c3, renderer, scene, cam, fig, post: makePost(renderer) };
}

window.FRAMES = ['A', 'B'];
window.renderFrame = async (name) => {
  if (!KEYS[name]) return true;   // shoot.py's wait_for_function calls this once with no name
  ctx3 = ctx3 || setup();
  const { c3, renderer, scene, cam, fig, post } = ctx3, k = KEYS[name];
  cam.fov = k.fov; cam.position.set(...k.pos); cam.lookAt(...k.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const focus = k.focus || cam.position.distanceTo(fig.card.localToWorld(new THREE.Vector3(0, 0.04, 0)));
  post.run(scene, cam, { focus, aper: k.aper, maxR: k.maxR, expo: k.expo });
  const g = document.getElementById('c').getContext('2d');
  g.clearRect(0, 0, W, H); g.drawImage(c3, 0, 0);
  if (name === 'B') drawTally(g, cam, fig.card);
};
