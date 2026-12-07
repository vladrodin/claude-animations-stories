// Paper Theatre kit (psychology style lab, style 2, 7 Dec 2026).
// The matte paper material and PCSS soft shadows are copied from Billion Counter kit_b/popup3d.mjs (ported there from
// xikhar/papercraft, MIT) and adapted: a night leak colour, an emissive lift for cue cards. Added here: procedural paper
// textures, cut-out layer canvases, folded-strip geometry and a depth-of-field pass (rack focus).
import * as THREE from 'three';
export { THREE };
const PAPER_LIGHT = {
  wrap: { value: 0.3 }, leak: { value: new THREE.Color('#9c6a3c') }, trans: { value: 0.22 }, transTint: { value: new THREE.Color('#ffc890') } };

const LAMBERT_PAPER = /* glsl */`
varying vec3 vViewPosition;
uniform float uPaperWrap; uniform vec3 uPaperLeak; uniform float uPaperTrans; uniform vec3 uPaperTransTint;
#define PAPER_NL
float gPaperShadow = 1.0; float gPaperShadowT = 1.0; float gPaperNL = 1.0;
struct LambertMaterial { vec3 diffuseColor; float specularStrength; };
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  float nl = dot( geometryNormal, directLight.direction );
  float front = saturate( ( nl + uPaperWrap ) / ( 1.0 + uPaperWrap ) );
  vec3 irradiance = front * directLight.color * mix( uPaperLeak, vec3( 1.0 ), gPaperShadow );
  float back = saturate( ( - nl + 0.1 ) / 1.1 );
  irradiance += back * uPaperTrans * uPaperTransTint * directLight.color * gPaperShadowT;
  reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
  gPaperShadow = 1.0; gPaperShadowT = 1.0;
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
  reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct RE_Direct_Lambert
#define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
`;
let lightsPatched = null;
function paperLightsChunk() { if (lightsPatched !== null) return lightsPatched; const src = THREE.ShaderChunk.lights_fragment_begin;
  const key = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]', at = src.indexOf(key);
  if (at < 0) { console.warn('popup3d: lights chunk changed; paper shadows fall back to plain multiply'); return (lightsPatched = src); }
  const end = src.indexOf(';', at) + 1, call = src.slice(at + 'directLight.color *= '.length, end);
  return (lightsPatched = src.slice(0, at) + 'gPaperNL = dot( geometryNormal, directLight.direction );\ngPaperShadow = ' + call + '\n#ifdef PAPERCRAFT_PCSS\ngPaperShadowT = orLitT;\n#else\ngPaperShadowT = gPaperShadow;\n#endif\n' + src.slice(end)); }

// dead-matte paper: Lambert, soft terminator, shadows that leak the world's colour, a little light through thin card. No specular.
export function paperMat({ color = '#ffffff', map = null, side = THREE.FrontSide, trans = null } = {}) {
  const m = new THREE.MeshLambertMaterial({ color, map, side });
  m.onBeforeCompile = sh => { sh.uniforms.uPaperWrap = PAPER_LIGHT.wrap; sh.uniforms.uPaperLeak = PAPER_LIGHT.leak; sh.uniforms.uPaperTrans = trans === null ? PAPER_LIGHT.trans : { value: trans }; sh.uniforms.uPaperTransTint = PAPER_LIGHT.transTint;
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_lambert_pars_fragment>', LAMBERT_PAPER).replace('#include <lights_fragment_begin>', paperLightsChunk()); };
  m.customProgramCacheKey = () => 'pt-paper'; return m; }

// PCSS: crisp where a card meets the page, wider with the gap (papercraft enableSoftShadows, unchanged in substance)
export function enableSoftShadows(light, { softness = 0.26, maxPenumbra = 1.2, minPenumbra = 0.02, sheet = 0.3, blockerSamples = 16, filterSamples = 24 } = {}) {
  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment; if (chunk.includes('papercraftPCSS')) return true;
  const cam = light.shadow.camera, width = cam.right - cam.left, range = cam.far - cam.near, f = v => v.toFixed(6);
  const fn = `
#define PAPERCRAFT_PCSS
#define OR_SEARCH_UV ${f(maxPenumbra / width)}
#define OR_PENUMBRA ${f((range * softness) / width)}
#define OR_MIN_UV ${f(minPenumbra / width)}
#define OR_THICK ${f(sheet / range)}
#define OR_EPS ${f(0.004 / range)}
#define OR_SLOPE ${f(width / range)}
float orLitT = 1.0;
float orIGN( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec2 orVogel( int i, int n, float phi ) { float r = sqrt( ( float( i ) + 0.5 ) / float( n ) ); float t = float( i ) * 2.39996323 + phi; return vec2( cos( t ), sin( t ) ) * r; }
float papercraftPCSS( sampler2D sm, vec2 uv, float zr ) {
  float phi = orIGN( gl_FragCoord.xy ) * 6.2831853; float blk = 0.0; float n = 0.0;
  float tn = 1.0;
  #ifdef PAPER_NL
  tn = clamp( sqrt( max( 0.0, 1.0 - gPaperNL * gPaperNL ) ) / max( gPaperNL, 0.08 ), 0.0, 10.0 );
  #endif
  for ( int i = 0; i < ${blockerSamples}; i ++ ) { vec2 o = orVogel( i, ${blockerSamples}, phi ) * OR_SEARCH_UV; float d = textureLod( sm, uv + o, 0.0 ).r; if ( d < zr - length( o ) * OR_SLOPE * tn - OR_EPS ) { blk += d; n += 1.0; } }
  if ( n < 0.5 ) { orLitT = 1.0; return 1.0; }
  blk /= n; float rad = clamp( ( zr - blk ) * OR_PENUMBRA, OR_MIN_UV, OR_SEARCH_UV ); float s = 0.0; float st = 0.0;
  for ( int i = 0; i < ${filterSamples}; i ++ ) { vec2 o = orVogel( i, ${filterSamples}, phi + 1.7 ) * rad; float zo = zr - length( o ) * OR_SLOPE * tn - OR_EPS; float d = textureLod( sm, uv + o, 0.0 ).r; s += step( zo, d ); st += step( zo - OR_THICK, d ); }
  orLitT = st / float( ${filterSamples} ); return s / float( ${filterSamples} );
}
`;
  const basic = chunk.lastIndexOf('float getShadow( sampler2D shadowMap'), read = 'float depth = texture2D( shadowMap, shadowCoord.xy ).r;', at = basic < 0 ? -1 : chunk.indexOf(read, basic);
  if (at < 0) { console.warn('popup3d: shadow chunk changed; soft shadows off'); return false; }
  const patched = chunk.slice(0, at) + 'return mix( 1.0, papercraftPCSS( shadowMap, shadowCoord.xy, shadowCoord.z ), shadowIntensity );\n' + chunk.slice(at);
  THREE.ShaderChunk.shadowmap_pars_fragment = patched.replace('#ifdef USE_SHADOWMAP', '#ifdef USE_SHADOWMAP\n' + fn); return true; }
export const PAPER = PAPER_LIGHT;

// ---- seeded random -------------------------------------------------------------------------------------------------------
export function rng(seed = 1) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// paper grain on whatever is already drawn (source-atop keeps cut shapes): soft mottling, fibres, flecks
export function grain(q, w, h, { seed = 7, mott = 0.05, fib = 0.07, n = 1 } = {}) { const R = rng(seed); q.save(); q.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 60 * n; i++) { const x = R() * w, y = R() * h, r = (0.05 + R() * 0.2) * Math.max(w, h), g = q.createRadialGradient(x, y, 0, x, y, r), l = R() < 0.5;
    g.addColorStop(0, l ? `rgba(255,255,255,${mott})` : `rgba(0,0,20,${mott})`); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(x - r, y - r, 2 * r, 2 * r); }
  q.lineCap = 'round';
  for (let i = 0; i < 1400 * n; i++) { const x = R() * w, y = R() * h, a = R() * Math.PI * 2, L = 3 + R() * 14, l = R() < 0.55;
    q.strokeStyle = l ? `rgba(255,255,255,${fib * (0.4 + R())})` : `rgba(10,8,40,${fib * (0.4 + R())})`; q.lineWidth = 0.6 + R() * 0.9;
    q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + Math.cos(a + 0.6) * L * 0.5, y + Math.sin(a + 0.6) * L * 0.5, x + Math.cos(a) * L, y + Math.sin(a) * L); q.stroke(); }
  for (let i = 0; i < 500 * n; i++) { q.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,30,0.12)'; q.fillRect(R() * w, R() * h, 1.2, 1.2); }
  q.restore(); }
// a tile of coloured paper (repeat-wrapped on big surfaces)
export function paperTile(color, { size = 512, seed = 3, mott = 0.05, fib = 0.07 } = {}) { const c = cv(size, size), q = c.getContext('2d'); q.fillStyle = color; q.fillRect(0, 0, size, size);
  grain(q, size, size, { seed, mott, fib }); return c; }
// a cut piece: fill a path in a colour, grain it, darken the cut edge a little (the card's thickness catching less light)
export function piece(q, path, color, { edge = 'rgba(8,6,40,0.45)', ew = 5, seed = 11, fib = 0.06, mott = 0.05, shadow = null } = {}) {
  const W = q.canvas.width, H = q.canvas.height, t = cv(W, H), p = t.getContext('2d');
  p.fillStyle = color; p.fill(path); grain(p, W, H, { seed, fib, mott, n: 0.5 });
  if (edge) { const m = cv(W, H), mq = m.getContext('2d'); mq.fillStyle = '#000'; mq.fillRect(0, 0, W, H); mq.globalCompositeOperation = 'destination-out'; mq.fill(path);
    p.save(); p.globalCompositeOperation = 'source-atop'; p.shadowColor = edge; p.shadowOffsetX = W * 3; p.shadowBlur = ew * 0.8;   // the cut edge: a dark band inside the outer outline only
    p.drawImage(m, -W * 3, 0); p.drawImage(m, -W * 3, 0); p.restore(); }
  if (shadow) { q.save(); q.shadowColor = shadow.c || 'rgba(5,4,30,0.5)'; q.shadowBlur = shadow.b ?? 8; q.shadowOffsetX = shadow.x ?? 3; q.shadowOffsetY = shadow.y ?? 5; q.drawImage(t, 0, 0); q.restore(); }
  else q.drawImage(t, 0, 0); }
export const tex = (c, { rep = null, aniso = 16 } = {}) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };

// a cut-out card: alpha-tested plane (its shadow is its own shape); origin = middle of the bottom edge, facing +z
export function cutCard(c, w, h, { glow = 0, lit = true } = {}) { const T = tex(c), geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2, 0);
  const m = lit ? paperMat({ map: T }) : new THREE.MeshBasicMaterial({ map: T }); m.alphaTest = 0.5;
  if (glow && lit) { m.emissive = new THREE.Color(glow, glow, glow); m.emissiveMap = T; }
  const me = new THREE.Mesh(geo, m); me.castShadow = true; me.receiveShadow = lit;
  me.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: T, alphaTest: 0.5 }); return me; }

// a thick band following a polyline (cross-section in x/y), extruded along z: folded paper (blanket, curtain pleats)
export function bandShape(pts, t) { const n = pts.length, inner = [];
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    inner.push([pts[i][0] + (dy / L) * t, pts[i][1] - (dx / L) * t]); }
  const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); for (let i = n - 1; i >= 0; i--) s.lineTo(inner[i][0], inner[i][1]); s.closePath(); return s; }
// smooth a polyline (Catmull-Rom) so folds read as soft paper, not facets, where wanted
export function smooth(pts, k = 6) { const out = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  for (let j = 0; j < k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(d => 0.5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3))); } }
  out.push(pts[pts.length - 1]); return out; }

// ---- depth of field (rack focus): gather blur by circle of confusion; far samples may not bleed onto a sharper pixel -------
export function makeDOF(renderer, W, H) {
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: true });
  rt.depthTexture = new THREE.DepthTexture(W, H); rt.depthTexture.type = THREE.UnsignedIntType;
  const mat = new THREE.ShaderMaterial({ uniforms: { tColor: { value: rt.texture }, tDepth: { value: rt.depthTexture }, near: { value: 0.1 }, far: { value: 100 },
    focus: { value: 5 }, aperture: { value: 0 }, maxR: { value: 24 }, texel: { value: new THREE.Vector2(1 / W, 1 / H) } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `#include <packing>
uniform sampler2D tColor; uniform sampler2D tDepth; uniform float near; uniform float far; uniform float focus; uniform float aperture; uniform float maxR; uniform vec2 texel; varying vec2 vUv;
float vz(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, near, far); }
float coc(float z){ return clamp(aperture * abs(z - focus) / z, 0.0, maxR); }
void main(){ float zc = vz(vUv); float cc = coc(zc); vec4 acc = texture2D(tColor, vUv); float ws = 1.0;
  float phi = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  for (int i = 0; i < 112; i++) { float r = sqrt((float(i) + 0.5) / 112.0); float t = float(i) * 2.39996323 + phi; vec2 o = vec2(cos(t), sin(t)) * r * maxR;
    vec2 uv = clamp(vUv + o * texel, vec2(0.0), vec2(1.0)); float z = vz(uv); float cs = coc(z); float c = z > zc ? min(cs, cc) : cs;
    float w = clamp(c - length(o) + 1.0, 0.0, 1.0); acc += texture2D(tColor, uv) * w; ws += w; }
  gl_FragColor = acc / ws;
  #include <colorspace_fragment>
}` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat), sc = new THREE.Scene(), oc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; sc.add(quad);
  return function render(scene, camera, { focus, aperture, maxR = 24 }) { const u = mat.uniforms; u.near.value = camera.near; u.far.value = camera.far; u.focus.value = focus; u.aperture.value = aperture; u.maxR.value = maxR;
    renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(sc, oc); }; }
