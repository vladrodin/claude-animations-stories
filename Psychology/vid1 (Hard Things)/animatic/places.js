// PLACES for Hard Things, 3D (8 Dec 2026; the 2D version is in _2d/places.js). Chalk Noir (2D/Psychology/STYLE.md) with real 3D sets and a
// real moving camera, built on the story kit's stage3d.js (S3D: read the API at the top of _shared/story-kit/js/stage3d.js first).
// Every set is graphite planes and props in metres (y up; a front view looks down -z), ONE motivated light pool falling off to near-black,
// soft contact shadows, dark-on-dark edge ink, depth of field. People and the rat are the flat 2D cast (cast.js) as standees in the set.
// Every word and mark is 2D chalk drawn AFTER the render, square to the camera, over a camera-facing surface (S3D.surf), so the fit check,
// the CHALK FACING and CHALK OVER PERSON checks run. Chalk on a surface that something stands in front of is cut out where it is hidden.
//
// CALL: PLACES.<name>(t, { area, cam, ...state, props, behind, cast, back, front })   in this order, every frame:
//   S3D.begin -> the state -> props(t) / behind(t) / cast(t) (BEFORE the render: S3D.person standees, ROOM.weight props, S3D.pool props)
//   -> S3D.draw3D (camera: o.cam, else S3D.view(cam) set before the call, else the area's own framing) -> the set's own chalk
//   -> back(t): chalk on the BACK WALL (wallL / wallR / rack / clock): drawn through S3D.write, so the scale, weights and people in
//      front of the wall hide it -> front(t): anything over everything (words on other surfaces: wrap them in ROOM.write(name, fn)).
//   After the render X is in screen space (1920 x 1080; the engine's OFFX push honoured). Hooks get t only.
// SHARED HELPERS (for every set; copy the ROOM block as the pattern for a new set):
//   cam3(pos, at, fov, o) a camera; at3(p, cam) an anchor { p: [x, y, z], cam }; buzz(t, seed) a rare lamp flicker (0.8..1);
//   RGB(hex, k) -> [r, g, b] 0..1 x k; canvasTex(key, w, h, draw(q, w, h)) a cached canvas texture; shell3(S, o) floor / walls / ceiling;
//   rod(parent, a, b, r, col, o) a static thin rod between two points; rodAt(mesh, a, b) moves one; halo(S, key, pos, r, rgb, a) a dim
//   additive glow (never bright; it counts in the LIGHT check); faceA(sf) chalk opacity by how square a surface is to the camera
//   (1 when within ~26 deg, 0 past 37: the set's own words fade out in an orbit instead of failing CHALK FACING);
//   surfText(S, name, text, u, v, m, o) chalk words at (u, v) of a surface (0..1 across / down), m = letter size in metres;
//   surfMark(S, name, kind, u, v, m, col, o) a chalk mark there.
// SCREEN DIRECTION: temptations / cost on the LEFT, the hard thing / reward on the RIGHT (in the room: the window and the cost pan left,
//   the reward pan and the string off right).
//
// room (inside the head) areas: 'main' (default: the wide) | 'far' (the string's far end in the dark) | 'window' (the left-wall window square on)
//   state: lamp (0..1), tip (-1 = cost pan down .. 0 level .. 1 reward pan down; +-1 = 14 deg), left / right ([weights] on the pans, bottom
//     first: { label, shape, mark, markCol, s, glow, dark, key }), leftFace / rightFace (pan faces: default 'cost' red x / 'reward' green
//     check; null = bare; or { text, mark, col, t0, size (m) }), leftGlow / rightGlow (0..1: a red / green light at the pan), dial (a
//     number = the needle 0..1 and the dial shows; anything else = no dial: hidden until p15), dialGlow, window (0 dark .. 1 lit: phone,
//     couch, fridge; lit also spills a dim light into the room), string (default true), tug (0..1, the string tightens), rack (false |
//     { used: n (pegs 1..n empty, a small green check under each), hang: [shape | null x5] }: hidden until p23), clock (hours | false),
//     far ([weights] hanging off the far string; default report, dumbbell, exam), farDim (0..1)
//   ROOM.at (anchors { p: [x, y, z], cam }): wide, scale, beam (low, looking up at the beam), pivot, panL, panR, dial, window, string,
//     far, rack, peg(i) (i 0..4), clock, lamp, wallL, wallR, spotL / spotR / front (where people stand: p is on the floor)
//   ROOM.surf(name) the projected surface (after the render): wallL (back wall, left of the lamp: the main chalk area), wallR (back wall
//     right, over the rack), rack (the wall strip of the peg rack), clock, panL / panR (the flat front plates of the pans, live with the
//     tip), dial. ROOM.write(name, fn) draws fn's chalk on that surface with occlusion. ROOM.pans(tip) -> { pivot, th, L: { end, rim, p
//     (the load floor: weights stand here), bottom, face }, R } (world metres, no GL needed).
//   ROOM.weight(pos, s, o) a weight (pos = its bottom centre, world m; s = 1 is 0.46 m wide): o.shape 'block' | 'dark' | 'cup' |
//     'earbud' | 'bell' | 'tally' | 'page' | 'pebble' | 'report' | 'dumbbell' | 'exam' | 'bottle'; o.label (chalk on its face), o.mark,
//     o.markCol, o.glow (0..1, a dim halo), o.hook (default true for block / dark), o.dark, o.key (needed when two weights share shape and
//     label). Call it before the render (props hook); its chalk is drawn after. Returns { top: [x, y, z], h (m) }.
//   ROOM.weightH(shape, s) its height in metres.
// home / street / wall / lab / gym / desk: stubs until their 3D sets are built (they warn once and draw nothing).
const GROUND = 880;                                  // kit compatibility (the sets use metres)
const PLACES = {};
PLACES.blank = function (t, o = {}) { CN.t = t; X.fillStyle = CN.void; X.fillRect(-4000, -4000, 12000, 12000); if (o.back) o.back(t); if (o.cast) o.cast(t); };

// =====================================================================================================================================
// SHARED HELPERS
// =====================================================================================================================================
function buzz(t, seed = 0) { const ph = (t + seed * 3.7) % 12.7; return ph < 0.16 ? 0.8 + 0.2 * Math.abs(Math.sin(ph * 90)) : 1; }       // a rare lamp buzz-flicker
function hook(o, name, t) { if (o[name]) { X.save(); o[name](t); X.restore(); } }
const W2L = '255,238,210', COLD = '222,232,240', NEUT = '236,236,234';
const RGB = (hex, k = 1) => { const n = parseInt(hex.slice(1), 16); return [((n >> 16) & 255) / 255 * k, ((n >> 8) & 255) / 255 * k, (n & 255) / 255 * k]; };
const cam3 = (pos, at, fov = 40, o = {}) => ({ pos, at, fov, ...o });
const at3 = (p, cam) => ({ p, cam });
const TXS = new Map();
function canvasTex(key, w, h, draw) { let t = TXS.get(key); if (!t) { const c = S3D.canvas(w, h); draw(c.getContext('2d'), w, h); t = S3D.tex(c); TXS.set(key, t); if (TXS.size > 80) { const k0 = TXS.keys().next().value; TXS.get(k0).dispose(); TXS.delete(k0); } } return t; }
function grainTex(q, w, h, n, a, seed) { const r = rng(seed); for (let i = 0; i < n; i++) { q.fillStyle = r() > 0.5 ? `rgba(255,255,255,${r() * a})` : `rgba(0,0,0,${r() * a})`; q.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } }
// a room shell. o: hw (half width), ceil, zb (back wall z), zf (front end of the walls and ceiling), floorX / floorZ ([from, to]: the floor
// can run past the walls into the dark), floorTex / wallTex / sideTex (textures: the colour lives in the texture), ceilCol,
// left / right: wall pieces [[z0, z1, y0, y1], ...] (default one full piece; leave a hole for a window or a door), skirting (true)
function shell3(S, o) {
  const { hw, ceil, zb } = o, zf = o.zf ?? 4, fx = o.floorX || [-hw, hw], fz = o.floorZ || [zb, zf + 4], PI2 = Math.PI / 2;
  S3D.plane(fx[1] - fx[0], fz[1] - fz[0], o.floorTex ? '#ffffff' : (o.floorCol || '#2A2B2F'), [(fx[0] + fx[1]) / 2, 0, (fz[0] + fz[1]) / 2], { rot: [-PI2, 0, 0], map: o.floorTex, idg: 'floor' });
  S3D.plane(2 * hw, ceil, o.wallTex ? '#ffffff' : (o.wallCol || CN.wall), [0, ceil / 2, zb], { map: o.wallTex, idg: 'back' });
  // the ceiling is unlit (the lamp shade throws its light down): a flat near-black
  S3D.plane(2 * hw, zf - zb, o.ceilCol || '#0E0F11', [0, ceil, (zb + zf) / 2], { rot: [PI2, 0, 0], emit: true, idg: 'ceil' });
  for (const [side, pieces] of [[-1, o.left || [[zb, zf, 0, ceil]]], [1, o.right || [[zb, zf, 0, ceil]]]]) for (const [z0, z1, y0, y1] of pieces)
    S3D.plane(z1 - z0, y1 - y0, o.sideTex ? '#ffffff' : (o.wallCol || CN.wall), [side * hw, (y0 + y1) / 2, (z0 + z1) / 2], { rot: [0, -side * PI2, 0], map: o.sideTex, idg: side < 0 ? 'wallL' : 'wallR' });
  if (o.skirting !== false) { const k = '#18191C';
    S3D.box(2 * hw, 0.1, 0.03, k, [0, 0.05, zb + 0.015], { idg: 'skirt' });
    for (const [side, pieces] of [[-1, o.left || [[zb, zf, 0, ceil]]], [1, o.right || [[zb, zf, 0, ceil]]]]) for (const [z0, z1, y0] of pieces) if (y0 === 0) S3D.box(0.03, 0.1, z1 - z0, k, [side * (hw - 0.015), 0.05, (z0 + z1) / 2], { idg: 'skirt' }); }
}
const UPV = () => new THREE.Vector3(0, 1, 0);
function rodAt(m, a, b) { const A = S3D.v3(a), B = S3D.v3(b), d = B.clone().sub(A), L = d.length() || 1e-4; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UPV(), d.normalize()); m.scale.set(1, L, 1); return m; }
function rod(parent, a, b, r, col, o = {}) { const m = S3D.cyl(r, r, 1, col, [0, 0, 0], { seg: 8, parent, ...o }); return rodAt(m, a, b); }
function halo(S, key, pos, r, rgb, a) {            // a dim additive glow card (a weight's glow, a lit dial): stays modest
  const m = S3D.pool(S, 'halo:' + key, () => { const tx = canvasTex('halo', 256, 256, (q, w) => { const g = q.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = g; q.fillRect(0, 0, w, w); });
    const mm = S3D.add(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), [0, 0, 0], { noInk: true }); S.bill.push(mm); return mm; });
  m.position.set(...pos); m.scale.set(2 * r, 2 * r, 1); m.material.color.setRGB(...rgb.map(v => v * a)); return m; }
const faceA = sf => clamp(((sf ? sf.facing : 0) - 0.8) / 0.1);
// a surface rolled on screen (a dutch camera, a tipped pan): the chalk turns with it about the surface's centre; fn gets the surface
// in that turned frame (its box inscribed there, its at() mapped), so the fit check measures the words against the surface they sit on
function inSurf(sf, fn) { const r = (sf.rot || 0) * Math.PI / 180; if (Math.abs(r) < 0.003) return fn(sf);
  const [cx, cy] = sf.at(0.5, 0.5), c = Math.cos(-r), s = Math.sin(-r), un = ([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
  const P = sf.quad.map(un), xs0 = Math.max(P[0][0], P[3][0]), xs1 = Math.min(P[1][0], P[2][0]), ys0 = Math.max(P[0][1], P[1][1]), ys1 = Math.min(P[2][1], P[3][1]);
  const s2 = { ...sf, quad: P, x0: Math.min(xs0, xs1), x1: Math.max(xs0, xs1), y0: Math.min(ys0, ys1), y1: Math.max(ys0, ys1), rot: 0, at: (u, v) => un(sf.at(u, v)) };
  X.save(); X.translate(cx, cy); X.rotate(r); X.translate(-cx, -cy); try { return fn(s2); } finally { X.restore(); } }
function surfText(S, name, text, u, v, m, o = {}) { const sf0 = S3D.surf(S, name), a = faceA(sf0); if (a <= 0) return null;
  return inSurf(sf0, sf => { const [x, yq] = sf.at(u, v), size = sf.size(m), y = o.mid ? yq + (sf.y0 + sf.y1) / 2 - sf.at(u, 0.5)[1] : yq;   // o.mid: centred in the inscribed box (a plate seen in perspective is a trapezoid)
    const b = chalkText(sf, text, x, y + size * 0.3, size, { align: 'center', name: name + ' ' + text, ...o, a: a * (o.a ?? 1) }); if (b && o.after) o.after(b, sf); return b; }); }
function surfMark(S, name, kind, u, v, m, col, o = {}) { const sf0 = S3D.surf(S, name), a = faceA(sf0); if (a <= 0) return null;
  return inSurf(sf0, sf => { const [x, y] = sf.at(u, v);
    X.save(); X.globalAlpha = a; const b = chalkMark(kind, x, y, sf.size(m), col, { surface: sf, ...o, w: o.w && sf.size(o.w), h: o.h && sf.size(o.h) }); X.restore(); return b; }); }

// =====================================================================================================================================
// ROOM (inside the head): the pattern for every set. Numbers in metres. The scale stands at the origin; the camera looks down -z.
// =====================================================================================================================================
const KEYC = 1.5;                                    // the lamp's strength (x the lamp state)
const RS = { pivotY: 2.05, half: 1.25, chain: 0.72, panR: 0.55, panD: 0.24, plateW: 0.84, plateH: 0.23, zb: -2.4, hw: 4.5, ceil: 3.4, zf: 3.5,
  lampY: 3.05, win: { y0: 0.95, y1: 2.25, z0: -1.9, z1: -0.4 }, rightEnd: -0.25, dialY: 1.45, WU: 0.0046,   // WU: metres per 2D weight px (s = 1: 100 px = 0.46 m)
  strEnd: [12.5, 1.5, -1.5], pegX: i => 2.4 + i * 0.4, pegY: 1.45 };
const ROOM = { at: {}, S: null, labels: [] };
ROOM.pans = function (tip = 0) { const th = -tip * 0.24, c = Math.cos(th), s = Math.sin(th), out = { pivot: [0, RS.pivotY, 0], th };
  for (const [nm, sd] of [['L', -1], ['R', 1]]) { const end = [sd * RS.half * c, RS.pivotY + sd * RS.half * s, 0], rim = [end[0], end[1] - RS.chain, 0];
    out[nm] = { end, rim, p: [rim[0], rim[1] - 0.05, 0], bottom: [rim[0], rim[1] - RS.panD, 0], face: 'pan' + nm }; }
  return out; };
(() => { const a = ROOM.at, zb = RS.zb, pn = ROOM.pans(0);
  a.wide = at3([0, 0, 0], cam3([0, 1.8, 6.4], [0, 1.45, -0.6], 44));
  a.scale = at3([0, 0, 0], cam3([0.35, 1.65, 3.7], [0, 1.5, 0], 40));
  a.beam = at3([0, RS.pivotY, 0], cam3([-0.7, 0.95, 2.3], [0, 1.95, 0], 44, { range: 1.6 }));
  a.pivot = at3([0, RS.pivotY, 0], cam3([0.15, 1.9, 1.8], [0, 1.9, 0], 38));
  a.panL = at3(pn.L.rim, cam3([-1.05, 1.55, 2.0], [-1.2, 1.25, 0], 36, { range: 1.4 }));
  a.panR = at3(pn.R.rim, cam3([1.05, 1.55, 2.0], [1.2, 1.25, 0], 36, { range: 1.4 }));
  a.dial = at3([0, RS.dialY, 0.08], cam3([0.05, 1.5, 1.35], [0, 1.45, 0], 34, { range: 1.0 }));
  a.window = at3([-RS.hw, 1.6, -1.15], cam3([-1.75, 1.55, -1.15], [-RS.hw, 1.58, -1.15], 40, { range: 1.5 }));
  a.string = at3([3.2, 0.6, -0.4], cam3([2.4, 1.35, 2.9], [4.6, 0.75, -0.6], 40));
  a.far = at3([8.6, 0.7, -1.0], cam3([5.6, 1.4, 2.9], [8.7, 0.8, -1.0], 36, { range: 3.5, haze: 0.12 }));
  a.rack = at3([3.2, RS.pegY, zb], cam3([2.7, 1.55, 0.7], [3.2, 1.45, zb], 40, { range: 1.6 }));
  a.peg = i => at3([RS.pegX(i), RS.pegY, zb + 0.22], cam3([RS.pegX(i) - 0.2, 1.5, -0.6], [RS.pegX(i), 1.35, zb], 34, { range: 1.0 }));
  a.clock = at3([1.05, 2.72, zb], cam3([0.95, 2.35, 0.2], [1.05, 2.72, zb], 30, { range: 1.0 }));
  a.lamp = at3([0, RS.lampY, 0], cam3([0.6, 1.85, 2.6], [0, 2.75, 0], 40));
  a.wallL = at3([-2.95, 2.33, zb], cam3([-2.4, 1.95, 1.7], [-2.95, 2.3, zb], 40, { range: 2.0 }));
  a.wallR = at3([2.95, 2.58, zb], cam3([2.6, 2.05, 1.6], [2.95, 2.45, zb], 40, { range: 2.0 }));
  a.spotL = at3([-2.5, 0, 1.3], cam3([-1.6, 1.5, 4.6], [-2.4, 1.2, 1.1], 38));
  a.spotR = at3([2.5, 0, 1.3], cam3([1.6, 1.5, 4.6], [2.4, 1.2, 1.1], 38));
  a.front = at3([0.9, 0, 2.2], cam3([0.4, 1.55, 5.6], [0.6, 1.3, 1.6], 38)); })();
ROOM.weightH = (shape, s = 1) => ({ block: 64, dark: 91, cup: 58, earbud: 70, bell: 74, tally: 76, page: 12, pebble: 24, report: 84, dumbbell: 44, exam: 80, bottle: 80 }[shape] ?? 64) * RS.WU * s;

S3D.set('room', {
  clear: '#060608', haze: '#08080A', amb: [0.045, 0.045, 0.05],   // a low ambient: the lamp's pool and the lit planes carry the room
  key: { p: [0, RS.lampY - 0.1, 0], c: [KEYC, KEYC * 0.97, KEYC * 0.92], r: 5.0, spot: true },
  L2: { p: [8.7, 1.1, -0.9], c: [0.85, 0.85, 0.88], r: 3.0 },    // the far end's faint pool
  L3: { p: [-4.0, 1.5, -1.15], c: [0, 0, 0], r: 2.6 },            // the window's spill (state: window)
  G: { p: [-1.25, 1.2, 0.2], c: [0, 0, 0], r: 1.3 }, G2: { p: [1.25, 1.2, 0.2], c: [0, 0, 0], r: 1.3 },   // pan glows (leftGlow / rightGlow)
  cam: ROOM.at.wide.cam,
  build(S) { const R = S.R = {}, zb = RS.zb, hw = RS.hw, W = RS.win, PI2 = Math.PI / 2;
    // the floor: graphite, faint boards, the chalk ring round the scale's foot and a dashed line toward us (world marks, not words)
    const FX = [-hw, 14], FZ = [zb, 9], fw = FX[1] - FX[0], fd = FZ[1] - FZ[0];
    const floorTex = canvasTex('room-floor', 2048, 1024, (q, w, h) => { const px = x => (x - FX[0]) / fw * w, pz = z => (z - FZ[0]) / fd * h, ppm = w / fw;
      q.fillStyle = '#2A2B2F'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 26000, 0.05, 3);
      q.strokeStyle = 'rgba(12,12,15,0.35)'; q.lineWidth = 1.5; for (let x = -hw; x < 14; x += 0.32) { q.beginPath(); q.moveTo(px(x), 0); q.lineTo(px(x), h); q.stroke(); }
      q.save(); q.translate(px(0), pz(0)); q.scale(1, (h / fd) / ppm); chalkPath(dens(Array.from({ length: 61 }, (_, i) => [Math.cos(i / 60 * 6.36) * 0.95 * ppm, Math.sin(i / 60 * 6.36) * 0.95 * ppm]), 5), 0.035 * ppm, 'rgba(200,196,188,0.55)', 3, 1, q); q.restore();
      for (let z = 1.2; z < 7.5; z += 0.62) chalkPath([[px(0), pz(z)], [px(0) + 2, pz(z + 0.34)]], 0.05 * ppm, 'rgba(200,196,188,0.4)', z * 10, 1, q);
      // the far side: the floor fades into the void past the right wall's end
      const g = q.createLinearGradient(px(4.6), 0, px(13), 0); g.addColorStop(0, 'rgba(8,8,10,0)'); g.addColorStop(0.55, 'rgba(8,8,10,0.25)'); g.addColorStop(1, 'rgba(8,8,10,0.9)'); q.fillStyle = g; q.fillRect(px(4.6), 0, w, h); });
    const wallTex = canvasTex('room-wall', 2048, 768, (q, w, h) => { q.fillStyle = CN.wall; q.fillRect(0, 0, w, h); grainTex(q, w, h, 22000, 0.05, 5);
      const r = rng(17); for (let i = 0; i < 14; i++) { const x = r() * w, y = h * (0.15 + r() * 0.45); q.save(); q.translate(x, y); q.scale(1, 0.35); const g = q.createRadialGradient(0, 0, 0, 0, 0, 90 + r() * 120);
        g.addColorStop(0, 'rgba(150,146,138,0.07)'); g.addColorStop(1, 'rgba(150,146,138,0)'); q.fillStyle = g; q.fillRect(-260, -260, 520, 520); q.restore(); }      // old wiped chalk
      { const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(6,6,8,0.72)'); g.addColorStop(0.5, 'rgba(6,6,8,0.25)'); g.addColorStop(0.8, 'rgba(6,6,8,0)'); q.fillStyle = g; q.fillRect(0, 0, w, h); }
      q.strokeStyle = 'rgba(10,10,12,0.4)'; q.lineWidth = 2; for (let x = 0; x <= w; x += w / 6) { q.beginPath(); q.moveTo(x, 0); q.lineTo(x, h); q.stroke(); } });
    const sideTex = canvasTex('room-side', 1024, 1024, (q, w, h) => { q.fillStyle = CN.wall; q.fillRect(0, 0, w, h); grainTex(q, w, h, 12000, 0.05, 9);
      const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(6,6,8,0.72)'); g.addColorStop(0.5, 'rgba(6,6,8,0.25)'); g.addColorStop(0.8, 'rgba(6,6,8,0)'); q.fillStyle = g; q.fillRect(0, 0, w, h); });
    shell3(S, { hw, ceil: RS.ceil, zb, zf: RS.zf, floorX: FX, floorZ: FZ, floorTex, wallTex, sideTex,
      left: [[zb, W.z0, 0, RS.ceil], [W.z0, W.z1, 0, W.y0], [W.z0, W.z1, W.y1, RS.ceil], [W.z1, RS.zf, 0, RS.ceil]], right: [[zb, RS.rightEnd, 0, RS.ceil]] });
    S3D.box(0.12, RS.ceil, 0.12, '#222327', [hw - 0.02, RS.ceil / 2, RS.rightEnd], { idg: 'rwEnd' });           // the right wall's end post: the room stops, the dark goes on
    S3D.box(2 * hw, 0.08, 0.06, '#1A1B1F', [0, RS.ceil - 0.04, zb + 0.03], { idg: 'cornice' });
    // the window on the left wall: a recess, the glass (a canvas texture, unlit), frame and mullions
    { const zc = (W.z0 + W.z1) / 2, yc = (W.y0 + W.y1) / 2, ww = W.z1 - W.z0, wh = W.y1 - W.y0, fc = '#3A3B40';
      R.glass = S3D.plane(ww, wh, '#ffffff', [-hw - 0.12, yc, zc], { rot: [0, PI2, 0], emit: true, map: canvasTex('room-win-0', 8, 8, q => { q.fillStyle = '#0E0F12'; q.fillRect(0, 0, 8, 8); }), noCheck: false });
      for (const [y0] of [[W.y0], [W.y1]]) S3D.plane(0.12, ww, '#1C1D21', [-hw - 0.06, y0, zc], { rot: [y0 === W.y0 ? -PI2 : PI2, 0, 0], idg: 'reveal' + y0 });
      for (const z of [W.z0, W.z1]) S3D.plane(0.12, wh, '#1C1D21', [-hw - 0.06, yc, z], { rot: [0, z === W.z0 ? 0 : Math.PI, 0], idg: 'reveal' + z });
      S3D.box(0.07, 0.07, ww + 0.14, fc, [-hw + 0.02, W.y1 + 0.02, zc], { idg: 'wframe' }); S3D.box(0.16, 0.05, ww + 0.22, '#4A4B51', [-hw + 0.06, W.y0 - 0.02, zc], { idg: 'sill' });
      for (const z of [W.z0, W.z1]) S3D.box(0.07, wh + 0.1, 0.07, fc, [-hw + 0.02, yc, z], { idg: 'wframe' });
      S3D.box(0.05, wh, 0.05, fc, [-hw - 0.09, yc, zc], { idg: 'mull' }); S3D.box(0.05, 0.05, ww, fc, [-hw - 0.09, 1.6, zc], { idg: 'mull' }); }
    // the lamp over the scale: cord, a dark shade, a dim grey diffuser (never near-white), a faint cone and dust
    S3D.cyl(0.007, 0.007, RS.ceil - RS.lampY - 0.15, '#141518', [0, (RS.ceil + RS.lampY + 0.15) / 2, 0], { seg: 6 });
    S3D.lathe([[0.05, 0.2], [0.08, 0.18], [0.22, 0.02], [0.25, -0.07]], '#1C1D21', [0, RS.lampY, 0], { idg: 'shade' });
    S3D.lathe([[0.045, 0.19], [0.075, 0.17], [0.212, 0.02], [0.242, -0.066]], '#0F1012', [0, RS.lampY, 0], { idg: 'shadeIn', emit: true, noInk: true });   // the inside of the shade stays dark
    S3D.torus(0.25, 0.008, '#6A6B70', [0, RS.lampY - 0.07, 0], { rot: [Math.PI / 2, 0, 0], seg: 40, idg: 'shadeLip' });
    S3D.cyl(0.035, 0.035, 0.05, '#141518', [0, RS.lampY + 0.13, 0], { seg: 12 });                               // the socket
    R.diff = S3D.cyl(0.1, 0.1, 0.01, '#9C988F', [0, RS.lampY + 0.09, 0], { emit: true, seg: 32, noInk: true });   // a small diffuser deep in the shade
    R.cone = S3D.lightCone([0, RS.lampY - 0.07, 0], 0.24, 1.5, RS.lampY - 0.06, [1.0, 0.98, 0.94], 0.035);
    R.dust = S3D.dust([0, RS.lampY - 0.1, 0], 1.3, 2.9, 70, [0.95, 0.94, 0.9], 0.32);
    // the scale: base, pillar, pivot (fixed); the beam (turns); two pans that hang plumb from its ends
    S3D.contactShadow(0, 0, 0, 1.5, 1.2, 1); S3D.contactShadow(0, 0, 0, 0.9, 0.7, 0.9);
    S3D.lathe([[0.001, 0.1], [0.14, 0.09], [0.3, 0.035], [0.37, 0.0]], '#4A4B51', [0, 0, 0], { idg: 'base', side: THREE.FrontSide });
    S3D.cyl(0.045, 0.06, RS.pivotY, '#55565C', [0, RS.pivotY / 2, 0], { seg: 20 });
    S3D.cyl(0.075, 0.075, 0.16, '#7A776F', [0, RS.pivotY, 0], { rot: [PI2, 0, 0], seg: 24 });
    R.beam = S3D.group([0, RS.pivotY, 0]);
    S3D.box(2 * RS.half + 0.08, 0.075, 0.09, '#A29E96', [0, 0, 0], { parent: R.beam, idg: 'beam' });
    for (const sd of [-1, 1]) S3D.sphere(0.05, '#8A8780', [sd * RS.half, 0, 0], { parent: R.beam });
    S3D.cyl(0.0, 0.035, 0.16, '#6A6B70', [0, 0.12, 0], { parent: R.beam, seg: 4 });
    R.pan = {};
    for (const nm of ['L', 'R']) { const g = S3D.group([0, 0, 0]);
      S3D.lathe([[0.001, -RS.panD], [0.4, -RS.panD], [0.5, -0.14], [0.55, 0.0], [0.525, 0.0], [0.47, -0.05], [0.001, -0.05]], '#2E2F34', [0, 0, 0], { parent: g, idg: 'pan' + nm });
      S3D.torus(0.537, 0.014, '#8A8780', [0, 0, 0], { parent: g, rot: [PI2, 0, 0], seg: 48, idg: 'rim' + nm });
      const plate = S3D.box(RS.plateW, RS.plateH, 0.025, '#3A3C42', [0, -0.125, 0.51], { parent: g, idg: 'plate' + nm });
      for (const ang of [-2.4, -0.74, 0.74, 2.4]) rod(g, [Math.sin(ang) * 0.53, 0, Math.cos(ang) * 0.53], [0, RS.chain - 0.04, 0], 0.006, '#8A8780', { idg: 'chain' + nm });
      S3D.surface(S, 'pan' + nm, { obj: plate, w: RS.plateW - 0.06, h: RS.plateH - 0.02, off: [0, 0, 0.0126] });
      R.pan[nm] = g; }
    // the dial on the pillar (hidden until p15)
    R.dial = S3D.group([0, RS.dialY, 0.065]);
    S3D.cyl(0.19, 0.19, 0.03, '#4A4B51', [0, 0, 0], { parent: R.dial, rot: [PI2, 0, 0], seg: 40, idg: 'dialRim' });
    S3D.cyl(0.17, 0.17, 0.034, '#141518', [0, 0, 0.002], { parent: R.dial, rot: [PI2, 0, 0], seg: 40, idg: 'dialFace' });
    S3D.surface(S, 'dial', { c: [0, RS.dialY, 0.085], n: [0, 0, 1], w: 0.34, h: 0.34 });
    // the peg rack on the BACK wall, right of the scale (hidden until p23): CONTINUITY put it on the right wall, but chalk there is
    // ~60 deg off the wide camera (CHALK FACING fails), so it lives on the back wall's right side, under wallR
    R.rack = S3D.group([0, 0, 0]);
    S3D.box(1.95, 0.11, 0.05, '#55565C', [3.2, RS.pegY - 0.02, zb + 0.025], { parent: R.rack, idg: 'plank' });
    for (let i = 0; i < 5; i++) S3D.cyl(0.018, 0.022, 0.22, '#7A7B80', [RS.pegX(i), RS.pegY, zb + 0.11], { parent: R.rack, rot: [PI2, 0, 0], seg: 10, idg: 'peg' + i });
    S3D.surface(S, 'rack', { c: [3.2, 1.5, zb + 0.005], n: [0, 0, 1], w: 2.1, h: 0.9 });
    // the clock on the back wall (hidden unless o.clock)
    R.clock = S3D.group([1.05, 2.72, zb + 0.02]);
    S3D.cyl(0.23, 0.23, 0.035, '#1A1B1E', [0, 0, 0], { parent: R.clock, rot: [PI2, 0, 0], seg: 40, idg: 'clock' });
    S3D.surface(S, 'clock', { c: [1.05, 2.72, zb + 0.04], n: [0, 0, 1], w: 0.46, h: 0.46 });
    // the chalk areas on the back wall
    { const bw = 2.86, bh = 1.8, bc = [-2.95, 2.325], bz = zb + 0.012;
      const boardTex = canvasTex('room-board', 1024, 644, (q, w, h) => { q.fillStyle = '#16171A'; q.fillRect(0, 0, w, h); grainTex(q, w, h, 9000, 0.05, 21);
        const r = rng(23); for (let i = 0; i < 9; i++) { const x = w * (0.1 + r() * 0.8), y = h * (0.2 + r() * 0.6); q.save(); q.translate(x, y); q.scale(1, 0.4); const g = q.createRadialGradient(0, 0, 0, 0, 0, 80 + r() * 110);
          g.addColorStop(0, 'rgba(170,166,158,0.09)'); g.addColorStop(1, 'rgba(170,166,158,0)'); q.fillStyle = g; q.fillRect(-220, -220, 440, 440); q.restore(); } });   // wiped chalk
      S3D.box(bw, bh, 0.02, '#ffffff', [bc[0], bc[1], bz], { idg: 'board', map: boardTex });
      for (const [w, h, x, y] of [[bw + 0.12, 0.06, 0, bh / 2 + 0.03], [bw + 0.12, 0.06, 0, -bh / 2 - 0.03], [0.06, bh, -bw / 2 - 0.03, 0], [0.06, bh, bw / 2 + 0.03, 0]])
        S3D.box(w, h, 0.045, '#ABA79F', [bc[0] + x, bc[1] + y, zb + 0.0225], { idg: 'boardFrame' });
      S3D.box(bw * 0.9, 0.035, 0.07, '#4A4B51', [bc[0], bc[1] - bh / 2 - 0.06, zb + 0.035], { idg: 'boardLedge' });   // the chalk ledge
      S3D.surface(S, 'wallL', { c: [-2.95, 2.325, zb + 0.026], n: [0, 0, 1], w: 2.7, h: 1.65 }); }
    S3D.surface(S, 'wallR', { c: [2.95, 2.575, zb + 0.005], n: [0, 0, 1], w: 2.7, h: 1.15 });
    // the string: one tube, re-laid every frame
    R.string = S3D.add(new THREE.BufferGeometry(), S3D.wash('#B8B4AC', { smooth: true }), [0, 0, 0], { idg: 'string' });
  },
});

// ---------- weights ----------
function taperBox(w, h, d, k) { const g = new THREE.BoxGeometry(w, h, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.translate(0, h / 2, 0); g.computeVertexNormals(); return g; }
function buildWeight(S, shape, o) { const u = RS.WU, g = S3D.group([0, 0, 0]), id = 'w:' + (o.key || shape + (o.label || '')), dark = o.dark || shape === 'dark';
  const col = shape === 'dark' ? '#202126' : dark ? '#2C2D32' : '#A19D95', P = { parent: g, idg: id }, add = (geo, c = col, pos, oo = {}) => S3D.add(geo, S3D.wash(c, oo), pos, { ...P, ...oo });
  const lw = o.label ? chalkLayout(o.label, 20, {}).W0 / 2 : 0; let face = null;
  const hookOn = y => { if (o.hook !== false) S3D.torus(10 * u, 2.4 * u, '#8A8780', [0, y + 1 * u, 0], { ...P, arc: Math.PI, seg: 16 }); };
  switch (shape) {
    case 'dark': { const hw = Math.max(70, lw + 20) * u, h = 84 * u; add(taperBox(2 * hw, h, 1.0 * hw, (hw - 12 * u) / hw), col, [0, 0, 0]);
      add(taperBox(2 * hw - 24 * u, 7 * u, hw * 0.86, 0.9), '#4A4B52', [0, h, 0]); hookOn(h + 7 * u); face = { y: h * 0.42, z: hw * 0.5, hw, h, heft: true }; break; }
    case 'block': { const hw = Math.max(50, lw + 12) * u, h = 64 * u; add(taperBox(2 * hw, h, 1.15 * hw, (hw - 8 * u) / hw), col, [0, 0, 0]); hookOn(h); face = { y: h * 0.42, z: hw * 0.575, hw, h }; break; }
    case 'pebble': S3D.sphere(24 * u, col, [0, 12 * u, 0], { ...P, flat: true, seg: 7, seg2: 5, scale: [1, 0.5, 0.8] }); break;
    case 'cup': S3D.lathe([[0.001, 0], [30 * u, 0], [36 * u, 58 * u], [33 * u, 58 * u], [28 * u, 5 * u], [0.001, 5 * u]].map(([x, y]) => [x, y]), col, [0, 0, 0], P);
      S3D.torus(13 * u, 3.5 * u, col, [40 * u, 32 * u, 0], { ...P, arc: Math.PI, rot: [0, 0, -Math.PI / 2], seg: 14 }); face = { y: 30 * u, z: 33 * u, hw: 30 * u, h: 58 * u }; break;
    case 'earbud': S3D.sphere(15 * u, col, [0, 56 * u, 0], P); S3D.cyl(6 * u, 7 * u, 46 * u, col, [0, 23 * u, 0], { ...P, seg: 12 }); break;
    case 'bell': S3D.lathe([[0.001, 64 * u], [10 * u, 63 * u], [22 * u, 54 * u], [26 * u, 30 * u], [31 * u, 12 * u], [40 * u, 2 * u], [40 * u, 0], [0.001, 0]], col, [0, 0, 0], P);
      S3D.sphere(7 * u, '#8A8780', [0, 2 * u, 0], P); hookOn(64 * u); face = { y: 26 * u, z: 27 * u, hw: 24 * u, h: 64 * u }; break;
    case 'tally': { // a chalk tally sliver: a stone-grey plank, a darker top edge, a tally gate chalked on its face, two grain marks (from p37, 12th chat)
      const Z = 4.6 * u, C = '#ECE8DF';
      S3D.box(34 * u, 76 * u, 8 * u, '#6E6C67', [0, 38 * u, 0], P);
      S3D.box(36 * u, 4 * u, 9 * u, '#5A5B60', [0, 74 * u, 0], { ...P, idg: id + 'T' });
      [-10.5, -3.5, 3.5, 10.5].forEach(x => S3D.box(3.6 * u, 44 * u, 0.3 * u, C, [x * u, 38 * u, Z - 0.2 * u], P));   // four strokes (same ink id: flat chalk, not slots)
      S3D.box(3.6 * u, 38 * u, 0.3 * u, C, [0, 38 * u, Z], { ...P, rot: [0, 0, -1.05] });                            // the fifth, across (38: stays inside the plank)
      [[14, -12], [64, 8]].forEach(([y, x], i) => S3D.box(10 * u, 0.9 * u, 0.4 * u, '#8E8B85', [x * u, y * u, Z], { ...P, idg: id + 'G' + i }));
      break; }
    case 'page': S3D.box(76 * u, 12 * u, 56 * u, col, [0, 6 * u, 0], P); break;
    case 'report': { // a bound report: cover + spine, page edges, a title block, chalk lines, a black binder clip on top (from p37, 12th chat)
      const F = 11.6 * u;
      S3D.box(68 * u, 84 * u, 22 * u, col, [0, 42 * u, 0], P); S3D.box(7 * u, 84 * u, 23 * u, '#5A5B60', [-28 * u, 42 * u, 0], P);
      S3D.box(3 * u, 78 * u, 18 * u, '#DAD6CC', [35 * u, 42 * u, 0], { ...P, idg: id + 'Pg' });                // the page block's edge (right)
      S3D.box(60 * u, 2.4 * u, 18 * u, '#DAD6CC', [4 * u, 84.6 * u, 0], { ...P, idg: id + 'Pg' });              // the page block's edge (top)
      S3D.box(40 * u, 15 * u, 1 * u, '#E6E2D8', [6 * u, 64 * u, F], { ...P, idg: id + 'T' });                    // the title block
      S3D.box(26 * u, 2.6 * u, 0.6 * u, '#3A3B40', [6 * u, 66 * u, F + 0.7 * u], { ...P, idg: id + 'T' });        // its title line
      S3D.box(18 * u, 2 * u, 0.6 * u, '#6E6C67', [2 * u, 60.5 * u, F + 0.7 * u], { ...P, idg: id + 'T' });
      [[46, 38], [39, 38], [32, 30], [25, 36]].forEach(([y, w], i) => S3D.box(w * u, 2.2 * u, 0.8 * u, '#D2CEC5', [(4 - (38 - w) / 2) * u, y * u, F], { ...P, idg: id + 'L' + i }));
      S3D.box(26 * u, 10 * u, 27 * u, '#1C1D21', [6 * u, 84 * u, 0], { ...P, idg: id + 'clip' });                // the binder clip over the top edge
      S3D.torus(9 * u, 1.3 * u, '#9A968F', [6 * u, 89 * u, 6 * u], { ...P, idg: id + 'clipW', arc: Math.PI, rot: [-0.45, 0, 0], seg: 14 });   // its two wire handles
      S3D.torus(9 * u, 1.3 * u, '#9A968F', [6 * u, 89 * u, -6 * u], { ...P, idg: id + 'clipW', arc: Math.PI, rot: [0.45, 0, 0], seg: 14 });
      break; }
    case 'dumbbell': S3D.cyl(5 * u, 5 * u, 76 * u, '#6A6B70', [0, 22 * u, 0], { ...P, rot: [0, 0, Math.PI / 2], seg: 10 });
      for (const sd of [-1, 1]) S3D.cyl(22 * u, 22 * u, 18 * u, col, [sd * 46 * u, 22 * u, 0], { ...P, rot: [0, 0, Math.PI / 2], seg: 18 }); break;
    case 'exam': S3D.box(68 * u, 80 * u, 5 * u, col, [0, 40 * u, 0], P); break;
    case 'bottle': S3D.lathe([[0.001, 0], [16 * u, 0], [16 * u, 50 * u], [6 * u, 62 * u], [6 * u, 80 * u], [0.001, 80 * u]], col, [0, 0, 0], P); break;
  }
  const sh = S3D.contactShadow(0, 0, 0, (face ? face.hw * 2.6 : 0.3), (face ? face.hw * 1.4 : 0.18), 0.7, { parent: g });
  g.userData.W = { face, dark, sh }; return g; }
ROOM.weight = function (pos, s = 0.62, o = {}) { const S = ROOM.S || S3D.cur, shp = o.shape || 'block', key = 'wt:' + (o.key || shp + ':' + (o.label || ''));
  const g = S3D.pool(S, key, () => buildWeight(S, shp, o)), W = g.userData.W; g.position.set(...pos); g.scale.setScalar(s); g.rotation.set(0, o.rotY || 0, 0); W.sh.visible = o.shadow !== false;
  const h = ROOM.weightH(shp, s);
  if (o.glow) halo(S, key, [pos[0], pos[1] + h * 0.5, pos[2] + 0.05], 0.34 * s, RGB(o.glowCol || GREEN), 0.32 * o.glow);
  if (o.label || o.mark || (W.face && W.face.heft)) ROOM.labels.push({ W, pos, s, o, h });
  return { top: [pos[0], pos[1] + h, pos[2]], h }; };
// a weight's chalk (after the render): the label on its front face, square to the camera; the mark beside it; heft strokes on 'dark'
function roomWeightChalk(L) { const { W, pos, s, o } = L, f = W.face, u = RS.WU;
  if (f) { const c = S3D.toScreen([pos[0], pos[1] + f.y * s, pos[2] + f.z * s]), ppm = S3D.ppm([pos[0], pos[1], pos[2]]);
    if (c[2] > 0.1 && f.heft) { const l0 = S3D.toScreen([pos[0] - (f.hw - 9 * u) * s, pos[1] + 16 * u * s, pos[2] + f.z * s]), l1 = S3D.toScreen([pos[0] - (f.hw - 20 * u) * s, pos[1] + (f.h - 9 * u) * s, pos[2] + f.z * s * 0.9]);
      const r0 = S3D.toScreen([pos[0] + (f.hw - 9 * u) * s, pos[1] + 16 * u * s, pos[2] + f.z * s]); X.save();
      const fc = [[-f.hw, 0, f.z], [f.hw, 0, f.z], [f.hw - 12 * u, f.h, f.z * 0.9], [-(f.hw - 12 * u), f.h, f.z * 0.9]].map(q => S3D.toScreen([pos[0] + q[0] * s, pos[1] + q[1] * s, pos[2] + q[2] * s]));
      X.beginPath(); fc.forEach((q, i) => i ? X.lineTo(q[0], q[1]) : X.moveTo(q[0], q[1])); X.closePath(); X.clip();   // heft strokes stay on the slab face
      X.globalAlpha = 0.5; chalkPath(dens([l0, l1], 6), Math.max(1.5, 0.012 * ppm * s), CN.chalk, 31);
      chalkPath(dens([[l0[0] + 4, l0[1]], [r0[0] - 4, r0[1]]], 6), Math.max(1.5, 0.01 * ppm * s), CN.stone, 32); X.restore(); }
    if (c[2] > 0.1 && o.label) chalkText(null, o.label, c[0], c[1] + 0.3 * 20 * u * s * ppm, (o.size ?? 20) * u * s * ppm, { align: 'center', col: W.dark ? CN.chalkW : '#26262A', check: false, name: 'w ' + o.label, t0: o.t0, dur: o.dur }); }
  if (o.mark) { const hx = f ? f.hw + 24 * u : 0.16, m = S3D.toScreen([pos[0] + hx * s, pos[1] + 40 * u * s, pos[2] + (f ? f.z * s : 0)]);
    if (m[2] > 0.1) chalkMark(o.mark, m[0], m[1], 30 * u * s * S3D.ppm(pos), o.markCol || (o.mark === '✓' ? GREEN : o.mark === '✗' ? RED : AMBER), { check: false, t0: o.markT0 }); } }

// ---------- the room, every frame ----------
ROOM.surf = name => S3D.surf(ROOM.S, name);
ROOM.write = (name, fn) => S3D.write(ROOM.S, name, fn);
PLACES.room = function (t, o = {}) { CN.t = t; const area = o.area || 'main', S = S3D.begin('room', t), R = S.R; ROOM.S = S; ROOM.labels = [];
  // the lamp
  const on = clamp(o.lamp ?? 1) * buzz(t, 4); S3D.light(S, 'key', { c: [KEYC * on, KEYC * 0.97 * on, KEYC * 0.92 * on] });
  R.diff.material.uniforms.uBase.value.setRGB(...RGB('#9C988F', (0.22 + 0.78 * on) * 0.5));   // a dim grey diffuser: never a bright disc R.cone.material.uniforms.uA.value = R.cone.userData.a0 * on; R.dust.material.uniforms.uA.value = R.dust.userData.a0 * on;
  // the window: dark glass, or lit (the phone's amber glow, the couch, the fridge), and its dim spill
  const wv = clamp(o.window ?? 0), wq = Math.round(wv * 16) / 16;
  R.glass.material.uniforms.uMap.value = canvasTex('room-win-' + wq, 600, 520, (q, w, h) => roomWindowTex(q, w, h, wq)); R.glass.material.uniforms.uHasMap.value = 1;
  S3D.light(S, 'L3', { c: [0.3 * wv, 0.27 * wv, 0.21 * wv] });
  // the beam, the pans, the glows
  const tip = o.tip ?? 0, pn = ROOM.pans(tip); R.beam.rotation.z = pn.th; R.pan.L.position.set(...pn.L.rim); R.pan.R.position.set(...pn.R.rim);
  S3D.light(S, 'G', { p: [pn.L.rim[0], pn.L.rim[1] + 0.1, 0.35], c: RGB(RED, 0.55 * (o.leftGlow || 0)) }); S3D.light(S, 'G2', { p: [pn.R.rim[0], pn.R.rim[1] + 0.1, 0.35], c: RGB(GREEN, 0.5 * (o.rightGlow || 0)) });
  R.dial.visible = typeof o.dial === 'number'; R.rack.visible = !!o.rack; R.clock.visible = typeof o.clock === 'number';
  if (R.dial.visible && o.dialGlow) halo(S, 'dial', [0, RS.dialY, 0.12], 0.32, [0.92, 0.92, 0.9], 0.22 * o.dialGlow);
  // the loads, stacked bottom up on each pan's floor
  for (const nm of ['L', 'R']) { let y = pn[nm].p[1]; ((nm === 'L' ? o.left : o.right) || []).forEach((w, i) => { const s = w.s ?? 0.62, xo = (i % 2 ? 1 : -1) * (i ? 0.035 : 0);
    const r = ROOM.weight([pn[nm].p[0] + xo, y, 0.02], s, { ...w, key: w.key || nm + i + (w.shape || 'block') + (w.label || '') }); y += r.h + 0.008; }); }
  // the rack's hanging weights
  if (o.rack) for (let i = 0; i < 5; i++) { const hg = i < (o.rack.used || 0) ? null : (o.rack.hang || [])[i]; if (!hg) continue;
    const s = 0.48, h = ROOM.weightH(hg, s); ROOM.weight([RS.pegX(i), RS.pegY - 0.08 - h, RS.zb + 0.2], s, { shape: hg, hook: false, shadow: false, key: 'peg' + i + hg });
    rodAt(S3D.pool(S, 'pegline' + i, () => rod(null, [0, 0, 0], [0, 1, 0], 0.004, '#B8B4AC')), [RS.pegX(i), RS.pegY - 0.015, RS.zb + 0.2], [RS.pegX(i), RS.pegY - 0.08, RS.zb + 0.2]); }
  // the string from under the reward pan, off right into the dark (it sways; tug tightens it), the far weights hang off it
  if (o.string !== false) { const A = pn.R.bottom, B = RS.strEnd, tug = clamp(o.tug ?? 0), sw = Math.sin(t * 0.9) * 0.05 * (1 - tug), pts = [];
    for (let i = 0; i <= 48; i++) { const u = i / 48, sag = (0.62 * (1 - tug) + sw) * Math.sin(u * Math.PI) * (1 - 0.3 * u);
      pts.push(new THREE.Vector3(A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u - sag, A[2] + (B[2] - A[2]) * u + Math.sin(t * 0.7 + u * 3) * 0.04 * u)); }
    const fake = R.string.geometry; R.string.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.011, 6, false); fake.dispose(); R.string.visible = true; ROOM.at.stringPts = pts;
    const far = o.far || [{ shape: 'report' }, { shape: 'dumbbell' }, { shape: 'exam' }], dim = 1 - 0.65 * clamp(o.farDim ?? 0);
    S3D.light(S, 'L2', { c: [0.85 * dim, 0.85 * dim, 0.88 * dim] });
    far.forEach((w, i) => { const u = 0.58 + i * 0.12, q = pts[Math.round(u * 48)], s = w.s ?? 1.25, h = ROOM.weightH(w.shape || 'block', s), hang = clamp(0.22 + (i % 2) * 0.12, 0.08, q.y - h - 0.12), sway = Math.sin(t * 0.8 + i) * 0.015;
      const top = [q.x + sway, q.y - hang, q.z]; ROOM.weight([top[0], top[1] - h, top[2]], s, { ...w, hook: false, shadow: false, key: 'far' + i + (w.shape || '') });
      rodAt(S3D.pool(S, 'farline' + i, () => rod(null, [0, 0, 0], [0, 1, 0], 0.007, '#8A8780')), [q.x, q.y, q.z], top); }); }
  else R.string.visible = false;
  hook(o, 'props', t); hook(o, 'behind', t); hook(o, 'cast', t);
  S3D.draw3D(S, o.cam, t, (ROOM.at[area === 'main' ? 'wide' : area] || ROOM.at.wide).cam);
  // the room's own chalk: the clock, the rack, then the scene's back-wall chalk, all hidden where the scale / people stand in front
  if (R.clock.visible) S3D.write(S, 'clock', () => roomClock(S, o.clock));
  S3D.write(S, 'wallL', () => { if (o.rack) roomRack(S, o.rack); hook(o, 'back', t); roomPile(S, t); });
  // the pan faces, the dial, the weights' labels
  for (const nm of ['L', 'R']) { const def = nm === 'L' ? { text: 'cost', mark: '✗', col: RED } : { text: 'reward', mark: '✓', col: GREEN }, f = (nm === 'L' ? o.leftFace : o.rightFace);
    const F = f === undefined ? def : f; if (!F) continue;
    if (f === undefined && S3D.surf(S, 'pan' + nm).quad.some(([x, y]) => x < 96 || x > 1824 || y < 54 || y > 1026)) continue;   // the default faces only when the plate is wholly in frame (a scene's own face is checked)
    S3D.write(S, 'pan' + nm, () => surfText(S, 'pan' + nm, F.text, F.mark ? 0.44 : 0.5, 0.5, F.size ?? 0.1, { col: F.col || CN.chalkW, t0: F.t0, name: 'face ' + nm + F.text, check: F.check, mid: true,
      after: F.mark && ((b, sf) => { X.save(); X.globalAlpha = faceA(sf); chalkMark(F.mark, b.x1 + sf.size(0.07), (b.y0 + b.y1) / 2, sf.size(0.085), F.col || CN.chalkW, { t0: F.t0 !== undefined ? F.t0 + 0.5 : undefined, check: false }); X.restore(); }) })); }
  if (R.dial.visible) roomDial(S, t, o.dial);
  ROOM.labels.forEach(roomWeightChalk);
  hook(o, 'front', t);
};
// the window: the hero's home at night through the glass (u runs to screen right from inside the room). Lit (wv > 0): a dark living room,
// the couch (left) with the phone face up on its seat throwing a cool-amber glow up its back, the fridge (right) with its door edges and
// handles caught by the glow; every object has a faint lit edge so it reads. The mullion cross splits it at (300, 260).
function roomWindowTex(q, w, h, wv) { q.fillStyle = '#0B0C0E'; q.fillRect(0, 0, w, h);
  if (wv > 0) { const A = k => Math.min(1, k * wv), edge = (k = 0.5) => `rgba(150,146,138,${A(k)})`;
    q.fillStyle = `rgba(24,24,28,${A(1)})`; q.fillRect(0, 0, w, h);                                                         // the room's far wall
    q.fillStyle = `rgba(30,30,34,${A(1)})`; q.fillRect(0, 438, w, h - 438); q.strokeStyle = edge(0.25); q.lineWidth = 2; q.beginPath(); q.moveTo(0, 438); q.lineTo(w, 438); q.stroke();   // the floor
    const pg = q.createRadialGradient(170, 360, 4, 170, 340, 210); pg.addColorStop(0, `rgba(205,170,100,${A(0.42)})`); pg.addColorStop(0.45, `rgba(150,125,80,${A(0.16)})`); pg.addColorStop(1, 'rgba(150,125,80,0)');
    q.fillStyle = pg; q.fillRect(0, 130, 420, 330);                                                                            // the phone's glow on the wall behind the couch
    const sofa = (fill, k) => { q.fillStyle = fill; q.strokeStyle = edge(k); q.lineWidth = 3;
      for (const [x, y, ww, hh, r] of [[36, 300, 268, 70, 14], [28, 352, 284, 62, 10], [20, 318, 34, 104, 12], [286, 318, 34, 104, 12]]) { q.beginPath(); q.roundRect(x, y, ww, hh, r); q.fill(); q.stroke(); }
      q.fillRect(46, 414, 10, 22); q.fillRect(284, 414, 10, 22); };
    sofa(`rgba(52,52,58,${A(1)})`, 0.55);                                                                                       // the couch: back, seat, arms, feet
    q.strokeStyle = `rgba(14,14,17,${A(0.8)})`; q.lineWidth = 3; q.beginPath(); q.moveTo(170, 306); q.lineTo(170, 352); q.moveTo(170, 356); q.lineTo(170, 410); q.stroke();   // the cushion seams
    const cg = q.createLinearGradient(0, 300, 0, 360); cg.addColorStop(0, `rgba(210,175,105,${A(0.22)})`); cg.addColorStop(1, 'rgba(210,175,105,0)'); q.fillStyle = cg; q.fillRect(60, 300, 230, 60);   // the glow on the couch back
    q.fillStyle = `rgba(16,16,19,${A(1)})`; q.fillRect(196, 346, 34, 9);                                                       // the phone, face up on the seat
    q.fillStyle = `rgba(230,196,128,${A(0.95)})`; q.fillRect(199, 346, 28, 5);
    q.fillStyle = `rgba(56,57,62,${A(1)})`; q.strokeStyle = edge(0.6); q.lineWidth = 3; q.beginPath(); q.roundRect(410, 58, 150, 380, 10); q.fill(); q.stroke();   // the fridge
    q.strokeStyle = `rgba(14,14,17,${A(0.9)})`; q.beginPath(); q.moveTo(412, 172); q.lineTo(558, 172); q.stroke();            // freezer / door split
    q.fillStyle = `rgba(150,146,138,${A(0.7)})`; q.fillRect(424, 100, 6, 56); q.fillRect(424, 188, 6, 92);                    // the handles
    const fg = q.createLinearGradient(410, 0, 480, 0); fg.addColorStop(0, `rgba(205,170,100,${A(0.12)})`); fg.addColorStop(1, 'rgba(205,170,100,0)'); q.fillStyle = fg; q.fillRect(410, 58, 70, 380);
    q.fillStyle = `rgba(150,146,138,${A(0.35)})`; q.fillRect(440, 210, 46, 34); q.fillRect(470, 300, 34, 26);                 // notes on the fridge door
    q.fillStyle = `rgba(20,20,24,${A(0.9)})`; q.fillRect(410, 438, 150, 6); }
  else { q.save(); q.globalAlpha = 0.05; q.fillStyle = '#fff'; q.beginPath(); q.moveTo(0, 0); q.lineTo(w * 0.45, 0); q.lineTo(0, h * 0.7); q.fill(); q.restore(); }
  grainTex(q, w, h, 3000, 0.06, 13); }
function roomClock(S, hours) { const sf = S3D.surf(S, 'clock'), a = faceA(sf); if (a <= 0) return; const c = sf.at(0.5, 0.5), r = sf.size(0.2), lw = Math.max(1.5, sf.size(0.012));
  X.save(); X.globalAlpha = a; chalkPath(dens(Array.from({ length: 33 }, (_, i) => [c[0] + Math.cos(i / 32 * 6.283) * r, c[1] + Math.sin(i / 32 * 6.283) * r]), 4), lw, CN.chalk, 5);
  const hh = (hours % 12) / 12 * 6.283, mm = (hours % 1) * 6.283; chalkPath([c, [c[0] + Math.sin(hh) * r * 0.5, c[1] - Math.cos(hh) * r * 0.5]], lw * 1.1, CN.chalk, 6);
  chalkPath([c, [c[0] + Math.sin(mm) * r * 0.8, c[1] - Math.cos(mm) * r * 0.8]], lw * 0.85, CN.chalk, 7); X.restore(); }
// roomRack tallies: 0.14 m, v 0.3 just above the pegs (9th chat, 8 Dec, from p23: 0.09 m read too small and loose). Rack light: each scene lifts the rack with its own modest local light (as p23).
function roomRack(S, rk) { const sf = S3D.surf(S, 'rack'), a = faceA(sf); if (a <= 0) return; X.save(); X.globalAlpha = a;
  for (let i = 0; i < 5; i++) { const u = (RS.pegX(i) - 3.2) / 2.1 + 0.5, q = sf.at(u, 0.3); chalkTally(q[0] - sf.size(0.035 * (i + 1)), q[1], sf.size(0.14), i + 1, CN.chalk, { name: 'peg' + i, check: false });
    if (i < (rk.used || 0)) { const m = sf.at(u, 0.5 + 0.2 / 0.9); chalkMark('✓', m[0], m[1], sf.size(0.08), GREEN, { check: false }); } } X.restore(); }
// the PILE (label plan row "the effort itself", 8 Dec, label batch c): chalked on the board on "Back in the room" (p22's first view) and
// STAYING there in every later view of the wall: the one exception to CONTINUITY's "older words are wiped, never piled up". From the
// first view of the wall after the closing checklist (p46 "Reward the effort, bundle it, plan it, track it, let it pile up"; that is
// p47's wide) the five habits join it underneath, written on in turn. Lower left of the board, clear of p22 / p23's words.
let ROOM_PILE = null;
function roomPileT() { if (ROOM_PILE) return ROOM_PILE; if (typeof TL === 'undefined' || !TL.shots) return null;
  const a = TL.shots.find(s => s.id === 'p22'), b = TL.shots.find(s => s.id === 'p47'); if (!a || !b) return null;
  return (ROOM_PILE = { t0: a.t0 + 0.05, h0: b.t0 + 0.2 }); }
function roomPile(S, t) { const P = roomPileT(); if (!P || t < P.t0) return; const sf = S3D.surf(S, 'wallL');
  const full = !sf.quad.some(([x, y]) => x < 96 || x > 1824 || y < 54 || y > 1026);       // the fit check only when the whole board is in frame
  surfText(S, 'wallL', 'the effort itself', 0.31, 0.62, 0.14, { col: GREEN, t0: P.t0, dur: 0.9, name: 'pile effort', check: full });
  if (t < P.h0) return;
  surfText(S, 'wallL', 'reward · bundle · plan', 0.28, 0.78, 0.11, { col: GREEN, t0: P.h0, dur: 0.7, name: 'pile habits 1', check: full });
  surfText(S, 'wallL', 'track · pile up', 0.28, 0.91, 0.11, { col: GREEN, t0: P.h0 + 0.75, dur: 0.5, name: 'pile habits 2', check: full }); }
function roomDial(S, t, nv) { const sf = S3D.surf(S, 'dial'), a = faceA(sf); if (a <= 0) return; const c = sf.at(0.5, 0.56), r = sf.size(0.15), lw = Math.max(1.5, sf.size(0.009));
  X.save(); X.globalAlpha = a; for (let i = 0; i <= 8; i++) { const aa = Math.PI + (i / 8) * Math.PI; chalkPath([[c[0] + Math.cos(aa) * r * 0.72, c[1] + Math.sin(aa) * r * 0.72], [c[0] + Math.cos(aa) * r * 0.88, c[1] + Math.sin(aa) * r * 0.88]], lw, CN.chalk, 40 + i); }
  const na = Math.PI + clamp(nv) * Math.PI + Math.sin(t * 7) * 0.015; chalkPath(dens([c, [c[0] + Math.cos(na) * r * 0.8, c[1] + Math.sin(na) * r * 0.8]], 4), lw * 1.5, CN.chalkW, 50); X.fillStyle = CN.chalkW; circ(c[0], c[1], lw * 1.4); X.fill(); X.restore(); }

// =====================================================================================================================================
// HOME, STREET, WALL, LAB, GYM, DESK: 3D sets still to build (copy the ROOM pattern). Stubs: they warn once and draw nothing.
// =====================================================================================================================================
const HOME = { at: {}, surf: {} }, STREET = { at: {} }, LAB = { at: {}, surf: {} }, GYM = { at: {}, surf: {} }, DESKS = { at: {}, surf: {} };
const STUBSAID = new Set();
for (const nm of ['home', 'street', 'wall', 'lab', 'gym', 'desk']) PLACES[nm] = function (t, o = {}) { CN.t = t; if (!STUBSAID.has(nm)) { STUBSAID.add(nm); console.warn(`PLACES.${nm}: the 3D set is not built yet (places.js stub)`); }
  X.fillStyle = CN.void; X.fillRect(-4000, -4000, 12000, 12000); };
