// PLACES for "The Oath to Ares": one set function per place, reused in every view of it (2D base STAGING: one look per place),
// code-drawn sketch plates in the approved look (Olive Noon by day, Aegean Dusk at home, Night Fire on the battlefield). Paid
// plates replace the backdrops after Gate 1; ambient life (fire, wind, rain, birds, embers) stays code.
// World: 1920x1080 at zoom 1, the ground line at GROUND = 880 (characters stand at y = GROUND .. 1000 for depth). Parallax via layer(p).
// Call after cam(...):  PLACES.sparta_day(t, { ... })  — options per place are listed above each function.
const GROUND = 880;
// look helpers (from look-test-2/scene.js): flat fill with a line that is a dark shade of the fill, one cel tone, flat shadow
function fl(fill, lw = 4, k = 0.45) { X.fillStyle = fill; X.fill(); if (lw) { X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = lw; X.strokeStyle = shade(fill, k); X.stroke(); } }
function cel(path, fill, d = 10, k = 0.78, lw = 4) { X.save(); path(); X.clip(); X.fillStyle = shade(fill, k); X.fillRect(-4000, -4000, 8000, 8000); X.translate(-d, -d * 0.8); path(); X.fillStyle = fill; X.fill(); X.restore();
  if (lw) { path(); X.lineJoin = 'round'; X.lineWidth = lw; X.strokeStyle = shade(fill, 0.45); X.stroke(); } }
function flatShadow(x, y, w, a = 0.3) { X.save(); X.fillStyle = `rgba(30,12,6,${a})`; ell(x, y, w / 2, w / 11); X.fill(); X.restore(); }
const PAL2 = {
  olive: { sky: ['#5f9fcc', '#8cc0dd', '#c7e2ec', '#eaf3ee'], sun: '#fff6d8', cloud: '#f4f8fa', ridge: ['#7d9a8a', '#5f7f69'], hill: '#7a8f5c', marble: '#f2eee4', marble2: '#fbf8f0', house: '#e8dcc2', roof: '#c0603e', ground: '#cfa76a', pebble: '#e0bf86', fg: '#4a5a3a', fire: 0.3 },
  dawn: { sky: ['#3c4f7a', '#8a7fa2', '#e6a88a', '#f6dcae'], sun: '#fff0c8', cloud: '#f3d6c4', ridge: ['#6a7690', '#58687e'], hill: '#7f8a60', ground: '#b49a6c', sea: ['#4e6f92', '#6f93ad'], fg: '#46523a', fire: 0 },
  aegean: { sky: ['#1f2c52', '#35617f', '#d9896a', '#f4c08a'], sun: '#ffe2a8', cloud: '#7a6a86', ridge: ['#2f3a5c', '#45557a'], hill: '#4f6150', marble: '#e9e3d6', house: '#e0d3b8', roof: '#b8573a', ground: '#b08d62', pebble: '#c4a27a', fg: '#22313a', fire: 0.8 },
  night: { sky: ['#0b1024', '#17224a', '#2a3a6a', '#3c4c7a'], cloud: '#1c2546', ridge: ['#151c38', '#1e2848'], hill: '#232a40', ground: '#4a3e3a', pebble: '#5a4c46', fg: '#0e1220', fire: 1 },
  ember: { sky: ['#1a0c14', '#4a1418', '#8a2a1a', '#c4552a'], cloud: '#3a1418', ridge: ['#2a1418', '#341a1c'], hill: '#2e1c1e', ground: '#4e3a32', pebble: '#5e4a40', fg: '#140a0c', fire: 1 },
  smoke: { sky: ['#5a5a5e', '#7a7874', '#9a948a', '#b4aa9a'], cloud: '#8a8680', ridge: ['#6a6a66', '#5e5c58'], hill: '#5a5850', ground: '#6e604e', pebble: '#7e705c', fg: '#2e2a26', fire: 0.6 },
};
function skyBox(pal, key, sunAt = null, stars = false) {
  layer(0.12, () => X.drawImage(cachedC('sky_' + key, 2600, 1200, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); pal.sky.forEach((c, i) => g.addColorStop([0, 0.42, 0.72, 1][i], c)); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (sunAt) { x.fillStyle = 'rgba(255,245,210,.3)'; x.beginPath(); x.arc(sunAt[0], sunAt[1], 230, 0, 7); x.fill(); x.fillStyle = pal.sun; x.beginPath(); x.arc(sunAt[0], sunAt[1], 92, 0, 7); x.fill(); }
    if (stars) for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(235,240,255,${0.3 + rnd(i * 5) * 0.6})`; x.beginPath(); x.arc(rnd(i * 3.1) * w, rnd(i * 7.7) * h * 0.55, 0.8 + rnd(i) * 1.6, 0, 7); x.fill(); }
    grainOn(x, w, h, 9000, 0.05); }), -340, -160));
}
function clouds(t, col, n = 6, y0 = 110, speed = 1, dark = false) {
  layer(0.16, () => { for (let i = 0; i < n; i++) { const y = y0 + i * 60 + (i % 2) * 18, w = 380 + rnd(i) * 340, x = ((rnd(i * 3) * 2600 + t * (5 + i * 2) * speed) % 2900) - 500;
    X.beginPath(); X.moveTo(x, y); X.bezierCurveTo(x + w * 0.2, y - 30, x + w * 0.5, y - 36, x + w * 0.62, y - 14); X.bezierCurveTo(x + w * 0.8, y - 26, x + w, y - 8, x + w, y + 8); X.lineTo(x, y + 8); X.closePath(); fl(dark ? shade(col, 0.8 + (i % 2) * 0.2) : col, 3); } });
}
function ridges(pal, y0 = 560) { layer(0.28, () => { const ridge = (yy, amp, seed, col) => { const pts = [[-900, 1000]]; for (let x = -900; x <= 2900; x += 90) pts.push([x, yy - amp * (0.4 + 0.6 * Math.abs(Math.sin(x * 0.0021 + seed))) - rnd(x + seed) * 30]); pts.push([2900, 1000]); P(pts); fl(col, 4); };
  ridge(y0, 170, 1.3, pal.ridge[0]); ridge(y0 + 80, 110, 4.1, pal.ridge[1]); }); }
function groundPlane(t, pal, y = GROUND, seed = 1) {
  layer(1, () => { X.beginPath(); X.moveTo(-900, y); for (let x = -900; x <= 2900; x += 80) X.lineTo(x, y - 10 + Math.sin(x * 0.01 + seed) * 8 + rnd(x + seed) * 6); X.lineTo(2900, 1700); X.lineTo(-900, 1700); X.closePath(); fl(pal.ground, 5);
    X.save(); X.fillStyle = X.createPattern(cachedC('pgr', 256, 256, (x, w, h) => grainOn(x, w, h, 5000, 0.07)), 'repeat'); X.fill(); X.restore();
    for (let i = 0; i < 9; i++) { const yy = y + 30 + i * 36; X.beginPath(); X.moveTo(-900, yy); X.quadraticCurveTo(900, yy + (i % 2 ? 14 : -10), 2900, yy + 4); ink(2, 0.14, '#3a2418'); }
    for (let i = 0; i < 46; i++) { const x = rnd(i * 1.7 + seed) * 3400 - 700, yy = y + 20 + rnd(i * 2.3 + seed) * 360, a = 5 + rnd(i) * 8, b = 3 + rnd(i) * 4; cel(() => ell(x, yy, a, b), pal.pebble || shade(pal.ground, 1.12), 2.5, 0.75, 2); } });
}
function glowAt(x, y, r, a, col = '255,170,80') { X.save(); X.globalAlpha = a; X.drawImage(cachedC('glow' + col, 360, 360, (x2) => { const g = x2.createRadialGradient(180, 180, 6, 180, 180, 180); g.addColorStop(0, `rgba(${col},.85)`); g.addColorStop(1, `rgba(${col},0)`); x2.fillStyle = g; x2.fillRect(0, 0, 360, 360); }), x - r, y - r, 2 * r, 2 * r); X.restore(); }
function fireAt(x, y, s, t, seed, glow = 1) { glowAt(x, y - 40 * s, 190 * s, 0.5 * glow); X.save(); X.translate(x, y); X.scale(s, s); flameRaw(0, 0, 30, t, seed); X.restore(); }
function flameRaw(x, y, r, t, seed) { const f = 1 + 0.14 * Math.sin(t * 17 + seed) + 0.08 * Math.sin(t * 29 + seed * 2);
  X.save(); X.translate(x, y); X.scale(1, f); P([[-r, 0], [-r * 1.1, -r * 1.4], [-r * 0.3 + Math.sin(t * 11 + seed) * r * 0.2, -r * 2.8], [r * 0.2, -r * 1.6], [r * 0.6, -r * 2.1], [r * 1.1, -r * 1.0], [r, 0]]); fl('#e8632a', 0);
  P([[-r * 0.5, 0], [-r * 0.5, -r * 1.0], [Math.sin(t * 13 + seed) * r * 0.15, -r * 1.7], [r * 0.5, -r * 0.9], [r * 0.5, 0]]); fl('#ffd45c', 0); X.restore(); }
function embers(t, n = 26, a = 1, col = '#ffb35c') { for (let i = 0; i < n; i++) { const ph = (t * (0.12 + rnd(i) * 0.1) + rnd(i * 9)) % 1, x = (rnd(i * 3.3) * 2400 - 240) + Math.sin(t * 1.3 + i) * 30, y = 1150 - ph * 1200;
  X.save(); X.globalAlpha = Math.sin(ph * Math.PI) * 0.8 * a; circ(x, y, 2 + rnd(i) * 2.5); X.fillStyle = col; X.fill(); X.restore(); } }
function rain(t, a = 0.5) { X.save(); X.globalAlpha = a; X.strokeStyle = '#a8b4d8'; X.lineWidth = 2; X.beginPath();
  for (let i = 0; i < 160; i++) { const x = (rnd(i * 2.1) * 2600 - 300 + t * 120) % 2600 - 300, y = ((rnd(i * 4.7) * 1300 + t * 1400) % 1300) - 150; X.moveTo(x, y); X.lineTo(x - 10, y + 34); } X.stroke(); X.restore(); }
function banner(x, y, h, t, ph, col = '#9c2420') { line(x, y, x, y - h, 6, '#3a2418'); const pts = []; for (let k = 0; k <= 8; k++) pts.push([x + k * 14, y - h + 10 + Math.sin(t * 4 + ph + k * 0.6) * (k * 1.6)]);
  for (let k = 8; k >= 0; k--) pts.push([x + k * 14, y - h + 90 + Math.sin(t * 4 + ph + k * 0.6 + 0.4) * (k * 1.6) - (k === 8 ? 16 : 0)]); P(pts); fl(col, 3.5); }
function bird(x, y, t, s = 1, seed = 0) { const f = Math.sin(t * 12 + seed); X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(-16, -6 * f); X.quadraticCurveTo(-6, -2, 0, 2); X.quadraticCurveTo(6, -2, 16, -6 * f); ink(3, 1, '#2a2226'); X.restore(); }
function shieldProp(x, y, r, ang, col = '#c08a3a') { X.save(); X.translate(x, y); X.rotate(ang); X.scale(1, 0.45); circ(0, 0, r); cel(() => circ(0, 0, r), col, 6, 0.78, 3.5); circ(0, 0, r * 0.66); ink(2.5, 0.45, '#5a3a14'); X.restore(); }

// sparta_march's hill: height above the ground line at world x (rises 950..1450, flat top to 2050, falls to 2450)
function MARCH_HILL(x) { return x < 1450 ? 130 * ease((x - 950) / 500) : x < 2050 ? 130 : 130 * ease((2450 - x) / 400); }
// home_dusk's storm: ONE opaque mass (the upper envelope of a row of round lobes over a solid base, filled as a single shape), lit
// on top by the sunset in the west, a darker underbelly, a rain curtain once it is big; lightning glows inside it and forks down
// behind the hills. Layer coords (p 0.2): its base hides behind the ridges at y ~640.
function duskStorm(t, st, fk, fi) {
  const yb = 650, xR = 2900, xL = lerp(1250, 700, st), H = lerp(190, 470, st), RISE = 360, N = 24;
  const L = []; for (let i = 0; i < N; i++) { const u = i / (N - 1), x = lerp(xL + 70, xR - 60, u) + Math.sin(t * 0.35 + i * 1.7) * 10, env = clamp((x - xL) / RISE);
    const r = (48 + 62 * rnd(i * 2.3 + 1)) * (0.7 + 0.45 * st) * (0.55 + 0.45 * env); L.push([x, yb - H * env * (0.55 + 0.3 * rnd(i * 5.1)) + r * 0.35 + Math.sin(t * 0.6 + i) * 5, r]); }
  const top = x => { let y = yb - H * clamp((x - xL) / RISE) * 0.45; for (const [cx, cy, r] of L) { const dx = x - cx; if (Math.abs(dx) < r) y = Math.min(y, cy - Math.sqrt(r * r - dx * dx)); } return y; };
  const path = () => { X.beginPath(); X.moveTo(xL - 40, yb + 60); for (let x = xL - 40; x <= xR; x += 10) X.lineTo(x, Math.min(yb + 60, top(x))); X.lineTo(xR, yb + 60); X.closePath(); };
  if (st > 0.55) { X.save(); X.globalAlpha = (st - 0.55) * 0.5; X.strokeStyle = '#3a3c58'; X.lineWidth = 5; X.beginPath();       // rain curtain under it
    for (let i = 0; i < 40; i++) { const x = lerp(xL + 260, xR, rnd(i * 3.7)) + ((t * 40) % 60); X.moveTo(x, yb - H * 0.1); X.lineTo(x - 50, yb + 120); } X.stroke(); X.restore(); }
  cel(path, '#3a3858', 14, 0.62, 4);
  X.save(); path(); X.clip();
  X.beginPath(); X.moveTo(xL - 60, yb + 80); for (let x = xL - 60; x <= xR; x += 40) X.lineTo(x, yb - H * 0.3 * clamp((x - xL) / 400) + Math.sin(x * 0.012 + t * 0.4) * 14); X.lineTo(xR, yb + 80); X.closePath(); X.fillStyle = '#23223a'; X.fill();
  for (const [cx, cy, r] of L) if (r > 55) { X.beginPath(); X.arc(cx - r * 0.15, cy - r * 0.1, r * 0.8, Math.PI * 1.05, Math.PI * 1.55); X.lineWidth = 3; X.strokeStyle = 'rgba(150,130,170,.45)'; X.stroke();   // lit billow tops
    X.beginPath(); X.arc(cx, cy, r * 0.97, Math.PI * 0.08, Math.PI * 0.62); X.lineWidth = 4; X.strokeStyle = 'rgba(24,22,40,.55)'; X.stroke(); }   // shadow creases under each billow
  if (fk > 0) { const fx = lerp(xL + 300, Math.min(xR, xL + 1300), rnd(fi * 7.3 + 2)); glowAt(fx, yb - H * 0.5, 380, 0.95 * fk, '200,210,255'); }
  X.restore();
  if (fk > 0.3) { const fx = lerp(xL + 300, Math.min(xR, xL + 1300), rnd(fi * 7.3 + 2)), pts = [[fx, yb - H * 0.25]]; let x = fx, y = yb - H * 0.25;
    for (let k = 0; k < 6; k++) { x += (rnd(fi * 11 + k) - 0.5) * 70; y += 34; pts.push([x, y]); }
    X.beginPath(); pts.forEach(([a, b], i) => i ? X.lineTo(a, b) : X.moveTo(a, b)); X.lineWidth = 9; X.strokeStyle = 'rgba(200,210,255,.4)'; X.stroke(); X.lineWidth = 3.5; X.strokeStyle = '#eef0ff'; X.stroke(); }
}
// ---------- GAIA (owned by open_gaia; end_count reuses it): the sleeping face of hills ----------
// Her face lies in parallax layer GAIA.p, the far plain at her foot in GAIA.plain, her storm on the far east horizon in GAIA.sp.
// gaiaCam(z, x, y, p, sx, sy) -> [z, fx, fy]: the camera that puts the world point (x, y) of layer p on screen at (sx, sy)
//   e.g. cam(...gaiaCam(3.4, ...GAIA.eye, GAIA.p, 960, 400)) frames her eye in a close-up.
const GAIA = { eye: [560, 520], p: 0.5, plain: 0.66, near: 985, storm: [1740, 610], sp: 0.9 };
function gaiaCam(z, x, y, p = GAIA.p, sx = 960, sy = 540) {
  return [z, (x - 960 * (1 - p) - (sx - 960) / z) / p / 1920, (y - 324 * (1 - p) - (sy - 540) / z) / (1 - 0.6 * (1 - p)) / 1080];
}
// a smooth line through pts (Catmull-Rom); a point [x, y, 1] is a sharp corner
function gaiaCurve(pts, move = true) {
  pts.forEach((p, i) => { if (i === 0) { if (move) X.moveTo(p[0], p[1]); else X.lineTo(p[0], p[1]); return; }
    const a = pts[i - 1], p0 = a[2] ? a : pts[Math.max(0, i - 2)], p3 = p[2] ? p : pts[Math.min(pts.length - 1, i + 1)];
    X.bezierCurveTo(a[0] + (p[0] - p0[0]) / 6, a[1] + (p[1] - p0[1]) / 6, p[0] - (p3[0] - a[0]) / 6, p[1] - (p3[1] - a[1]) / 6, p[0], p[1]); });
}
// her profile against the sky, left to right: hair flowing down to the sea, hairline, forehead, brow ridge, the dip at the bridge of
// the nose, a long Greek nose (tip 838, 292), nostril, upper lip, mouth corner, lower lip, chin, throat, collarbone, then her shoulder
// sloping down to the east
const GAIA_HAIRLINE = 11;
const GAIA_PROF = [[-420, 900], [-372, 852], [-330, 866], [-286, 812], [-240, 826], [-196, 768], [-150, 778], [-112, 716], [-60, 642], [10, 552], [90, 482],
  [190, 432, 1], [290, 404], [380, 392], [460, 386], [520, 380], [566, 386], [612, 402, 1],
  [670, 360], [735, 305], [790, 258], [818, 246], [846, 254], [858, 280], [852, 312], [838, 330, 1], [862, 350, 1],
  [892, 344], [922, 330], [944, 342], [956, 366, 1], [978, 354], [1006, 350], [1028, 366], [1050, 396, 1],
  [1084, 384], [1124, 380], [1158, 398], [1182, 440], [1212, 512], [1252, 600], [1302, 662], [1356, 690], [1420, 680],
  [1520, 690], [1620, 730], [1720, 790], [1840, 850], [2100, 884], [2900, 896]];
const GAIA_JAW = [[1182, 442], [1060, 540], [880, 640], [660, 720], [470, 768]];
const GAIA_HAIR = [[190, 432, 1], [214, 492], [262, 560], [330, 630], [352, 700], [350, 790], [374, 860], [400, 930], [400, 1300], [-600, 1300], [-600, 900]];
const GAIA_LIPS = [[862, 350, 1], [892, 344], [922, 330], [944, 342], [956, 366, 1], [978, 354], [1006, 350], [1028, 366], [1050, 396, 1], [1028, 414],
  [992, 406], [954, 396, 1], [920, 386], [884, 380], [868, 368]];
const gaiaJawY = x => 442 + (1182 - x) * 0.4;
const GAIA_TREES = (() => { const a = []; for (let i = 0; i < 30; i++) { const x = 690 + rnd(i * 1.37 + 0.2) * 250, y0 = 572, y1 = gaiaJawY(x) - 14;
  a.push({ x, y: y0 + rnd(i * 2.71 + 0.5) * Math.max(10, y1 - y0), s: 0.8 + rnd(i * 4.3) * 0.5, thr: i < 11 ? -1 : 0.08 + (i - 11) / 19 * 0.82 }); }
  for (let i = 0; i < 7; i++) a.push({ x: 1440 + i * 36 + rnd(i) * 14, y: 712 + rnd(i * 3) * 24 + i * 8, s: 0.7 + rnd(i * 5) * 0.3, thr: 0.3 + i * 0.08 });
  return a.sort((p, q) => p.y - q.y); })();
const GAIA_PUFFS = (() => { const a = [], [sx, sy] = GAIA.storm;                    // [x, y, r, row]; row 0 = the low base (front)
  for (let i = 0; i < 6; i++) a.push([sx - 260 + i * 104, sy - 176 + rnd(i + 30) * 16, 62 + rnd(i * 4) * 18, 3]);
  for (let i = 0; i < 5; i++) a.push([sx - 170 + i * 84, sy - 92 + rnd(i + 20) * 20, 86 + rnd(i * 3) * 20, 2]);
  for (let i = 0; i < 7; i++) a.push([sx - 250 + i * 82, sy + 8 + rnd(i + 9) * 20, 82 + rnd(i * 2) * 24, 1]);
  for (let i = 0; i < 9; i++) a.push([sx - 330 + i * 82, sy + 84 + (i % 2) * 10, 60 + rnd(i) * 20, 0]);
  return a; })();
// how big a storm puff is while the storm rolls in (from the east, base first)
function gaiaPuffK(p, k) { const [x, , , row] = p, ord = (GAIA.storm[0] + 340 - x) / 680 * 0.5 + row * 0.12; return easeOut((k - ord * 0.75) / 0.35); }
function gaiaPuffs(k, rows, col, lw = 3.5) { for (const p of GAIA_PUFFS) if (rows.includes(p[3])) { const s = gaiaPuffK(p, k); if (s > 0.01) { circ(p[0], p[1], p[2] * s); fl(col, lw); } } }
// the stone eye: a stone socket, an eyeball of pale stone, a mossy-green iris; a stone lid that closes down to a sleeping curve
// with grass lashes; a moss brow above it
function gaiaEye(t, o) {
  const [ex, ey] = GAIA.eye, A = 112, B = 48, e = clamp(o.eye ?? 0), lx = clamp(o.look || 0, -1, 1), ly = clamp(o.lookY || 0, -1, 1);
  const alm = (a, b) => { X.beginPath(); X.moveTo(ex - a, ey); X.quadraticCurveTo(ex, ey - 2 * b, ex + a, ey); X.quadraticCurveTo(ex, ey + 1.6 * b, ex - a, ey); X.closePath(); };
  const ap = lerp(ey + 0.8 * B, ey - B * 1.03, e), cy = 2 * ap - ey;                  // the lid edge's lowest point and its control point
  const lidQ = s => [lerp(lerp(ex - A, ex, s), lerp(ex, ex + A, s), s), lerp(lerp(ey, cy, s), lerp(cy, ey, s), s)];
  const lid = (dy = 0) => { X.beginPath(); X.moveTo(ex - A - 2, ey); X.quadraticCurveTo(ex, cy + dy, ex + A + 2, ey); X.lineTo(ex + A + 2, ey - 3 * B); X.lineTo(ex - A - 2, ey - 3 * B); X.closePath(); };
  cel(() => alm(A * 1.1, B * 1.22), '#8e8674', 6, 0.8, 4);
  X.save(); alm(A, B); X.clip();
  X.fillStyle = '#ece2c8'; X.fillRect(ex - A - 5, ey - 2 * B, 2 * A + 10, 4 * B);
  const ix = ex + lx * A * 0.46, iy = ey + 6 + ly * B * 0.34;
  circ(ix, iy, B * 0.7); fl('#c9a24a', 0); circ(ix, iy, B * 0.58); fl('#4c7a50', 0); circ(ix, iy, B * 0.58); ink(3, 0.5, '#2e4a32');
  circ(ix, iy, B * 0.28); fl('#1d1a16', 0); circ(ix - 11, iy - 13, 7.5); X.fillStyle = '#fff'; X.fill(); circ(ix + 12, iy + 10, 3.5); X.fill();
  lid(26); X.fillStyle = 'rgba(70,56,40,.24)'; X.fill();                                   // the lid's shadow on the eyeball
  lid(); X.fillStyle = '#a2997f'; X.fill();
  for (let i = 0; i < 3; i++) { X.beginPath(); X.moveTo(ex - A * 0.7 + i * 50, ap - 30 - i * 6); X.lineTo(ex - A * 0.6 + i * 50 + 18, ap - 40 - i * 6); ink(2.5, 0.35, '#5a5444'); }   // cracks in the lid
  X.restore();
  X.beginPath(); X.moveTo(ex - A, ey); X.quadraticCurveTo(ex, cy, ex + A, ey); ink(7, 1, '#3c382f');
  alm(A, B); ink(4, 0.75, '#4a463e');
  if (e > 0.3) { X.beginPath(); X.moveTo(ex - A * 0.82, ey - B * 0.95); X.quadraticCurveTo(ex, ey - B * 1.9, ex + A * 0.86, ey - B * 0.86); ink(3.5, (e - 0.3) / 0.7 * 0.55, '#4a463e'); }
  X.beginPath(); for (let i = 0; i < 9; i++) { const s = 0.1 + i * 0.1, [x, y] = lidQ(s), sw = Math.sin(t * 2.4 + i * 0.9) * 3, dir = lerp(1, -0.6, e), side = (s - 0.5) * 1.3;
    X.moveTo(x, y); X.quadraticCurveTo(x + side * 12 + sw, y + dir * 18, x + side * 26 + sw * 2 + 6, y + dir * 36); } ink(5, 1, '#3f5a2c');
  // stone dust falls off the lid while it moves
  if (o.crumble != null) { const d = t - o.crumble; if (d > 0 && d < 1.3) for (let i = 0; i < 12; i++) { const d2 = d - rnd(i * 3.1) * 0.35; if (d2 <= 0) continue;
    const [x, y] = lidQ(0.15 + rnd(i * 1.7) * 0.7), yy = y + 4 + 520 * d2 * d2; if (yy > ey + 150) continue; circ(x + (rnd(i) - 0.5) * 30 * d2, yy, 2.5 + rnd(i * 5) * 3); fl('#8a826e', 2); } }
  // the moss brow (o.brow tilts it: + raises the inner end, sad; - lowers it, a frown; o.browY lifts it)
  X.save(); X.translate(552, ey - 68 - (o.browY || 0)); X.rotate(-(o.brow || 0) * 0.13);
  const bp = [[-130, 24], [-92, -4], [-24, -20], [46, -18], [104, -4], [134, 14], [100, 10], [46, 3], [-22, 3], [-82, 15]];
  P(bp); fl('#5a7a34', 4);
  X.beginPath(); for (let i = 0; i < 12; i++) { const u = i / 11, x = lerp(-110, 118, u), y = -4 - 16 * Math.sin(Math.PI * u) + (u > 0.85 ? 10 : 0), sw = Math.sin(t * 2.1 + i * 0.7) * 4;
    X.moveTo(x, y + 4); X.quadraticCurveTo(x + 4 + sw, y - 8, x + 9 + sw * 2, y - 16); } ink(4, 1, '#6e9040');
  X.restore();
}
// tiny Sparta on the far plain at her feet (x 1150..1700); c 0..1: the buildings pop up one by one, from the temple outwards
const GAIA_CITY = (() => { const a = [];
  for (let i = 0; i < 15; i++) { const x = 1160 + i * 36 + rnd(i * 2.2) * 8; if (x > 1386 && x < 1486) continue; a.push([x, 906 + (i % 2) * 16 + rnd(i * 3) * 6, 32, 20 + rnd(i * 7) * 14, 'h']); }
  a.push([1436, 898, 92, 40, 't']); return a.sort((p, q) => Math.abs(p[0] - 1436) - Math.abs(q[0] - 1436)); })();
function gaiaCity(t, c) {
  const n = GAIA_CITY.length, list = GAIA_CITY.map((b, i) => [b, i]).sort((p, q) => p[0][1] - q[0][1]);
  if (c > 0.6) { rr(1140, 934, 590, 10, 4); fl('#cbbc96', 3); }                         // the low wall
  for (const [b, i] of list) { const k = c >= 1 ? 1 : Math.min(pop((c * (n + 3) - i) * 0.12), 1.2); if (k <= 0) continue;
    const [x, y, w, h, kind] = b; X.save(); X.translate(x, y); X.scale(1, k);
    if (kind === 't') { rr(-w / 2, -6, w, 8, 2); fl('#f2eee4', 3); for (let j = 0; j < 5; j++) { rr(-w / 2 + 8 + j * 17, -h + 4, 8, h - 10, 1); fl('#fbf8f0', 2); } rr(-w / 2 + 2, -h, w - 4, 7, 2); fl('#f2eee4', 3); P([[-w / 2 - 2, -h], [0, -h - 20], [w / 2 + 2, -h]]); fl('#f2eee4', 3); }
    else { rr(-w / 2, -h, w, h, 2); fl('#e8dcc2', 3); P([[-w / 2 - 4, -h], [0, -h - 13], [w / 2 + 4, -h]]); fl('#c0603e', 3); rr(-4, -12, 8, 12, 1); fl('#5a3a2c', 0); }
    X.restore(); }
  if (c >= 1) {
    line(1392, 902, 1392, 846, 3, '#3a2418'); P([[1392, 848], [1418, 851 + Math.sin(t * 4) * 2], [1416, 866 + Math.sin(t * 4 + 1) * 2], [1392, 864]]); fl('#9c2420', 2); }
}
// tiny mortals on the far plain: they walk in from the east edge (time-lapse fast) and settle where the city will stand
function gaiaWalkers(t, w) {
  for (let i = 0; i < 18; i++) { const ts = w.t0 + i * (w.t1 - w.t0 - 0.8) / 18, xt = 1170 + rnd(i * 5.1) * 520, y = 902 + rnd(i * 3.3) * 40;
    if (t < ts) continue; const run = 2080 - (t - ts) * 1250, x = Math.max(xt + Math.sin(t * 1.3 + i) * 8, run), moving = run > xt, b = moving ? Math.abs(Math.sin(t * 30 + i)) * 2 : 0;
    const col = ['#8c2a22', '#3f5f8a', '#c9a35c', '#e8dcc2', '#6b4126'][i % 5];
    X.save(); X.translate(x, y - b); line(-3, 0, -3 + (moving ? Math.sin(t * 30 + i) * 4 : 0), -8, 2.5, '#2a1a14'); line(3, 0, 3 - (moving ? Math.sin(t * 30 + i) * 4 : 0), -8, 2.5, '#2a1a14');
    rr(-5, -20, 10, 13, 3); fl(col, 2); circ(0, -25, 5); fl('#d8a878', 2); X.restore(); }
}
// the storm on the far east horizon: back = the dark mass, the rain and the far ridge (lit by the scene light); light = what glows (fire under
// it, its red-lit belly, the lightning), drawn after night falls so the dark never dims it
function gaiaStorm(t, o) {
  const k = clamp(o.storm), [sx, sy] = GAIA.storm;
  X.save(); X.globalAlpha = 0.5 * k; X.strokeStyle = '#5a5a78'; X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < 40; i++) { const x = sx - 300 + rnd(i * 2.3) * 620 - ((t * 60) % 30), y = sy + 120 + ((rnd(i * 4.1) * 90 + t * 260) % 90); X.moveTo(x, y); X.lineTo(x - 8, y + 26); } X.stroke(); X.restore();
  P([[1380, 900], [1380, 812], [1520, 798], [1640, 808], [1760, 796], [1900, 806], [2050, 794], [2300, 804], [2300, 900]]); fl('#3c3040', 3);
  gaiaPuffs(k, [3, 2, 1], '#2c2838'); gaiaPuffs(k, [0], '#262130');
}
function gaiaStormLight(t, o) {
  const k = clamp(o.storm), [sx, sy] = GAIA.storm, fl2 = clamp(o.flash || 0);
  for (let i = 0; i < 6; i++) { const x = sx - 70 + i * 62 + rnd(i) * 20, s = (0.5 + rnd(i * 3) * 0.35) * k; if (s < 0.05) continue; glowAt(x, 800, 130 * s, 0.55); X.save(); X.translate(x, 806); X.scale(s, s); flameRaw(0, 0, 22, t, i * 2.3); X.restore(); }
  if (o.stormMid) o.stormMid(t);
  // the belly of the cloud, lit red from the fire below (and white in a flash)
  X.save(); X.beginPath(); for (const p of GAIA_PUFFS) { const s = gaiaPuffK(p, k); if (s > 0.01 && p[3] <= 1) { X.moveTo(p[0] + p[2] * s, p[1]); X.arc(p[0], p[1], p[2] * s, 0, 7); } } X.clip();
  const g = X.createLinearGradient(0, sy - 40, 0, sy + 150); g.addColorStop(0, 'rgba(200,60,30,0)'); g.addColorStop(1, `rgba(214,74,36,${0.85 * k})`); X.fillStyle = g; X.fillRect(sx - 500, sy - 60, 1000, 260);
  if (fl2 > 0) { X.fillStyle = `rgba(220,215,255,${0.45 * fl2})`; X.fillRect(sx - 500, sy - 300, 1000, 500); }
  X.restore();
  if (fl2 > 0.2) { const bx = sx - 60 + rnd(Math.floor(t * 3)) * 160; P([[bx, sy + 60], [bx - 22, sy + 120], [bx + 6, sy + 126], [bx - 18, sy + 196], [bx + 26, sy + 112], [bx, sy + 108], [bx + 18, sy+ 60]]); X.fillStyle = `rgba(245,240,255,${fl2})`; X.fill(); }
}

// ---------- field_smoke props (the plain after the battle) ----------
// the mound of fallen shields: flat top (half-width 70) at y = py, slopes ~140 px down to the ground (left base px-300, right px+320)
const FSMK_H = 140;
function fsmkPileY(px, py, x) { const dx = x - px; if (Math.abs(dx) <= 70) return py; const u = dx < 0 ? clamp((-dx - 70) / 230) : clamp((dx - 70) / 250); return py + FSMK_H * (0.15 * u + 0.85 * ease(u)); }
function fsmkShieldEdge(x, y, r, ang, col, lam) {   // a round shield standing on its rim, leaning (the face seen at an angle)
  X.save(); X.translate(x, y); X.rotate(ang); X.translate(0, -r); ell(0, 0, r * 0.62, r); cel(() => ell(0, 0, r * 0.62, r), col, 5, 0.78, 3.5);
  ell(0, 0, r * 0.42, r * 0.68); ink(2.5, 0.45, '#3a2414'); if (lam) { P([[-r * 0.2, r * 0.32], [0, -r * 0.36], [r * 0.2, r * 0.32]], false); ink(5, 0.85, '#7a2a14'); } X.restore(); }
function fsmkSpear(x, y, ang, len) { X.save(); X.translate(x, y); X.rotate(ang); X.beginPath(); X.moveTo(0, 8); X.lineTo(0, -len); ink(6, 1, '#4a2c1c');
  P([[-6, -len + 2], [0, -len - 26], [6, -len + 2]]); fl('#a8a296', 2.5); X.restore(); }
function fsmkPile(px, py) {
  const base = py + FSMK_H + 6;
  X.save(); X.fillStyle = 'rgba(30,20,12,.32)'; ell(px + 12, base - 4, 350, 30); X.fill(); X.restore();
  const pts = []; for (let x = px - 300; x <= px + 320; x += 20) pts.push([x, Math.min(base, fsmkPileY(px, py, x) + 10 + Math.sin(x * 0.07) * 3)]);
  for (let x = px + 320; x >= px - 300; x -= 40) pts.push([x, base + 4 * Math.sin((x - px + 300) / 620 * Math.PI)]);
  P(pts); cel(() => P(pts), '#4e4436', 10, 0.8, 4);
  // the heap: shields piled over the whole face of the mound, back (high) to front (low), some on their rims; two spears stuck in it
  const L = []; let n = 0;
  for (let x = px - 280; x <= px + 300; x += 44) { const top = fsmkPileY(px, py, x) + 6; for (let y = top; y < base - 12; y += 30) { const i = n++; L.push({ x: x + (rnd(i * 3.7) - 0.5) * 30, y: y + rnd(i * 5.3) * 10, i, edge: i % 5 === 2 && y > top + 20 }); } }
  for (const k of [-1, 0, 1]) L.push({ x: px + k * 44, y: py + 6, i: 400 + k, top: true });   // the flat top someone can stand on
  L.sort((a, b) => a.y - b.y);
  const cols = ['#b08a4a', '#7a6a5a', '#6a5034', '#a87a3a', '#8a7a5a'];
  for (const s of L) { const col = cols[s.i % 5], r = s.top ? 50 : 38 + rnd(s.i) * 12, slope = (fsmkPileY(px, py, s.x + 10) - fsmkPileY(px, py, s.x - 10)) / 20;
    if (s.edge) fsmkShieldEdge(s.x, s.y + 12, r * 0.85, Math.atan(slope) * 0.5 + (rnd(s.i * 2) - 0.5) * 0.6, col, col === '#b08a4a');
    else shieldProp(s.x, s.y, r, s.top ? 0 : Math.atan(slope) * 0.7 + (rnd(s.i * 7) - 0.5) * 0.35, col); }
  fsmkSpear(px + 200, fsmkPileY(px, py, px + 200) + 14, 0.5, 150); fsmkSpear(px - 190, fsmkPileY(px, py, px - 190) + 16, -0.62, 120);
}
function fsmkColumn(x, y, t, k) {   // a thin smoke column rising from the far field, leaning with the wind
  X.save(); for (let i = 0; i < 9; i++) { const ph = ((t * 0.08 + i / 9 + k * 0.13) % 1), yy = y - ph * 520, xx = x + ph * ph * 160 + Math.sin(t * 0.7 + i + k) * 10, r = 16 + ph * 70;
    X.globalAlpha = 0.32 * Math.sin(Math.PI * Math.min(1, ph * 1.3)); circ(xx, yy, r); X.fillStyle = '#8e8a84'; X.fill(); } X.restore(); }
function fsmkLog(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); for (const a of [-0.25, 0.3]) { X.save(); X.rotate(a); rr(-60, -8, 120, 16, 8); fl('#2e2620', 3); X.restore(); } X.restore(); }

const PLACES = {
  blank(t) { X.fillStyle = '#d8cdb8'; X.fillRect(-2000, -2000, 6000, 6000); },

  // GAIA'S HILLS (open_gaia; end_count closes her eye at the very end): a giant woman's face of stone and grass lying along the horizon
  // in profile, looking up at the sky: hair of forest flowing down to the sea (left), forehead, a moss brow, ONE stone eye at GAIA.eye
  // (560, 520) in layer GAIA.p (0.5; frame it with gaiaCam), a long Greek nose (tip 838, 292), clay lips, chin, throat, then her
  // shoulder slopes down to the east (right). A far plain at her foot (layer 0.66, y 868..) holds tiny Sparta; the near plain (layer 1)
  // starts at y 985 (stand people at y 1000..1060). Dawn light; she is never a person, only the earth.
  // o: { eye 0 shut .. 1 open, look -1..1 (the pupil slides sideways), lookY -1 up .. 1 down, brow -1 frown .. 1 sad, browY (px lift),
  //      crumble: t (stone dust falls off the lid as it moves), birdsUp: t (the birds on her cheek lift off; omit = they stay perched),
  //      ages 0..1 (time-lapse: days flicker past, the cheek forest grows; omit = grown), tc: cloud time (pass a faster clock to race them),
  //      walk: {t0, t1} (tiny mortals walk in from the east and settle), city 0..1 (tiny Sparta pops up on the far plain, x 1140..1730),
  //      soldier 0..1 (one tiny soldier marches along the far plain), memories: [[t0, label, draw(t), x, y, tOut], ...] (framed memories
  //      float up from her brow like clouds, layer 1; draw(t) draws inside a 196 x 132 frame centred on 0, 0, its ground at y 44),
  //      far(t): draw on the far plain (layer 0.66), cast(t): draw the near cast (layer 1),
  //      storm 0..1 (a storm with fire under it on the far east horizon at GAIA.storm, layer 0.9, rolls in from the east), flash 0..1
  //      (lightning in it), stormMid(t): draw inside the storm (layer 0.9, glowing: after the dark), dark 0..1 (night: cool, red in the east) }
  gaia_hill(t, o = {}) {
    const pal = PAL2.dawn, E = GAIA.eye, ag = o.ages ?? 1, dk = clamp(o.dark || 0), tl = ag > 0 && ag < 1 ? Math.sin(Math.PI * ag) : 0;
    skyBox(pal, 'gaia2', [1670, 700]);
    layer(0.12, () => { X.save(); X.globalAlpha = 0.09 * (1 - dk); X.translate(1330, 540); X.rotate(t * 0.025); X.fillStyle = '#fff1cc';
      for (let i = 0; i < 10; i++) { X.rotate(Math.PI / 5); P([[0, 0], [1100, -70], [1100, 70]]); X.fill(); } X.restore(); });
    clouds(o.tc ?? t, pal.cloud, 5, 120, 0.6);
    for (let i = 0; i < 3; i++) { const ph = (t * 0.05 + i * 0.33) % 1; layer(0.2, () => bird(-200 + ph * 2400, 200 + i * 46 + Math.sin(t * 0.8 + i) * 10, t, 0.8, i + 7)); }
    const gaiaRoll = () => X.translate((1 - easeOut(clamp(o.storm))) * 700, 0);   // the storm front rolls in whole from the east
    if (o.storm > 0) layer(GAIA.sp, () => { gaiaRoll(); gaiaStorm(t, { ...o, storm: 1 }); });
    // the sea (left), glinting at dawn
    layer(0.3, () => { P([[-900, 1300], [-900, 640], [1000, 634], [1000, 1300]]); fl(pal.sea[0], 0);
      for (let i = 0; i < 16; i++) { const y = 652 + (i % 8) * 24 + rnd(i) * 8, x = -820 + rnd(i * 3.3) * 1400 + Math.sin(t * 0.7 + i) * 18, w = 40 + rnd(i * 5) * 70; line(x, y, x + w, y, 3, i % 3 ? pal.sea[1] : '#f6dcae', 0.8); } });
    layer(GAIA.p, () => {
      const face = () => { X.beginPath(); gaiaCurve(GAIA_PROF); X.lineTo(2900, 1300); X.lineTo(-600, 1300); X.closePath(); };
      cel(face, '#86925f', 18, 0.84, 5);
      // her neck in shadow under the jaw, the jaw line, rocks on her forehead
      X.save(); face(); X.clip(); X.beginPath(); gaiaCurve(GAIA_JAW); X.lineTo(330, 800); X.lineTo(330, 1300); X.lineTo(2900, 1300); X.lineTo(2900, 600); X.lineTo(1300, 590); X.closePath(); X.fillStyle = 'rgba(40,52,30,.17)'; X.fill(); X.restore();
      X.beginPath(); gaiaCurve(GAIA_JAW); ink(4.5, 0.55, '#4a5432');
      for (const [x, y, dx, dy] of [[300, 440, 40, 14], [420, 420, 30, -8], [1100, 430, 26, 16], [1040, 470, -30, 18]]) { X.beginPath(); X.moveTo(x, y); X.lineTo(x + dx * 0.5, y + dy * 0.3); X.lineTo(x + dx, y + dy); ink(3, 0.4, '#4a5432'); }
      // the hair: a dark forest flowing down to the sea, with strands
      const hair = () => { X.beginPath(); gaiaCurve(GAIA_PROF.slice(0, GAIA_HAIRLINE + 1)); gaiaCurve(GAIA_HAIR.slice(1), false); X.closePath(); };
      cel(hair, '#4b6447', 14, 0.82, 5);
      X.save(); hair(); X.clip();
      for (let i = 0; i < 9; i++) { const a = [196 + i * 18, 450 + i * 50], b = [-380 + i * 58, 880 + i * 4]; X.beginPath(); X.moveTo(...a); X.bezierCurveTo(a[0] - 120, a[1] + 40, b[0] + 260, b[1] - 120 + Math.sin(t * 0.6 + i) * 6, ...b); ink(i % 2 ? 4 : 6, 0.55, i % 2 ? '#6a8660' : '#33482f'); }
      X.restore();
      for (let i = 0; i < 9; i++) { const x = 40 + rnd(i * 6.1) * 280, y = 560 + rnd(i * 2.9) * 300; if (y < 760 - x) continue; for (let j = 0; j < 5; j++) { circ(x + Math.cos(j * 1.256) * 6, y + Math.sin(j * 1.256) * 6, 4.5); X.fillStyle = '#f4efe2'; X.fill(); } circ(x, y, 3.5); X.fillStyle = '#e8b84a'; X.fill(); }
      // the ear, a stone outcrop in her hair
      cel(() => ell(404, 742, 40, 60, -0.35), '#9d947f', 6, 0.8, 4); X.beginPath(); X.ellipse(410, 740, 20, 34, -0.35, -1.2, 2.4); ink(4, 0.6, '#5a5444');
      // the nose, the lips of red clay
      X.beginPath(); X.moveTo(838, 331); X.bezierCurveTo(800, 336, 786, 302, 812, 290); ink(5, 0.8, '#4a5432');                         // the wing of her nose
      X.beginPath(); X.moveTo(744, 300); X.quadraticCurveTo(790, 262, 824, 256); ink(5, 0.45, '#f8deb0');                              // light along the bridge
      cel(() => { X.beginPath(); gaiaCurve(GAIA_LIPS); X.closePath(); }, '#bd6f62', 6, 0.8, 4);
      X.beginPath(); X.moveTo(956, 367); X.quadraticCurveTo(946, 380, 952, 396); ink(4, 0.8, '#5a3328');
      // heather on her cheek, then the forest on her cheek (it grows while the ages pass)
      for (let i = 0; i < 30; i++) { const a = rnd(i * 1.9) * 6.28, r = Math.sqrt(rnd(i * 3.7)), x = 762 + Math.cos(a) * r * 52, y = 470 + Math.sin(a) * r * 24; circ(x, y, 3 + rnd(i) * 2.5); X.fillStyle = i % 3 ? '#b67d9c' : '#d29cb4'; X.fill(); }
      for (const tr of GAIA_TREES) { const g = tr.thr < 0 ? 1 : clamp((ag - tr.thr) / 0.12); if (g <= 0) continue; const s = tr.s * easeOut(g), sw = Math.sin(t * 1.6 + tr.x * 0.05) * 1.5;
        X.save(); X.translate(tr.x, tr.y); X.scale(s, s); rr(-2.5, -6, 5, 8, 1); fl('#5a3a26', 0); P([[-13, -4], [sw, -36], [13, -4]]); fl('#4e6a42', 2.5); P([[-9, -18], [sw * 1.4, -46], [9, -18]]); fl('#5d7d4c', 2.5); X.restore(); }
      // grass along her profile, in the wind; the dawn light on her rim
      X.beginPath(); for (let i = GAIA_HAIRLINE; i < GAIA_PROF.length - 4; i++) { const p = GAIA_PROF[i], q = GAIA_PROF[i + 1];
        for (let j = 0; j < 3; j++) { const f = j / 3, x = lerp(p[0], q[0], f), y = lerp(p[1], q[1], f) + 3, sw = Math.sin(t * 2.2 + x * 0.013) * 4, h = 10 + rnd(x) * 8;
          X.moveTo(x, y); X.quadraticCurveTo(x + sw * 0.5, y - h * 0.6, x + 3 + sw, y - h); } } ink(3.5, 1, '#6c7a46');
      X.save(); X.translate(0, 5); X.beginPath(); gaiaCurve(GAIA_PROF.slice(GAIA_HAIRLINE, GAIA_PROF.length - 6)); ink(4, 0.55 * (1 - dk), '#f8deb0'); X.restore();
      gaiaEye(t, o);
      // birds perched on her cheek; they lift off at o.birdsUp
      [[716, 552], [758, 540], [798, 556]].forEach(([bx, by], i) => {
        const d = o.birdsUp == null ? -1 : t - o.birdsUp - i * 0.07;
        if (d <= 0) { const hop = Math.max(0, Math.sin(twos(t) * 3.1 + i * 2)) * 4, peck = Math.sin(twos(t) * 2.3 + i) > 0.6 ? 6 : 0;
          X.save(); X.translate(bx, by - hop); ell(0, -8, 12, 7.5, -0.15); fl('#f2eee6', 2.5); P([[-4, -10], [-16, -4], [-6, -4]]); fl('#8a8a92', 2); circ(10, -15 + peck, 6); fl('#f2eee6', 2.5); P([[15, -16 + peck], [24, -13 + peck], [15, -12 + peck]]); fl('#d49c42', 1.5); X.restore(); }
        else if (d < 5) bird(bx + d * (150 + i * 40) + 30 * d * d, by - d * 150 - 40 * d * d, t, 1.1, i); });
    });
    // morning mist over her lower slopes
    layer(0.7, () => { for (let i = 0; i < 4; i++) { const x = ((t * 14 + i * 620) % 2600) - 500, y = 760 + i * 30; X.save(); X.globalAlpha = 0.16 * (1 - dk); ell(x, y, 320, 16); X.fillStyle = '#fff4e4'; X.fill(); X.restore(); } });
    // the far plain at her foot: the sea where her hair flows in, tiny Sparta, tiny mortals
    layer(GAIA.plain, () => {
      X.beginPath(); X.moveTo(-900, 868); for (let x = -900; x <= 2900; x += 100) X.lineTo(x, 868 + Math.sin(x * 0.004) * 4); X.lineTo(2900, 1400); X.lineTo(-900, 1400); X.closePath(); fl('#a6a872', 4);
      X.beginPath(); X.moveTo(-900, 866); X.lineTo(250, 866); X.bezierCurveTo(330, 880, 300, 930, 380, 1000); X.lineTo(380, 1400); X.lineTo(-900, 1400); X.closePath(); fl(pal.sea[1], 3);
      for (let i = 0; i < 7; i++) { const x = -120 + i * 60 + Math.sin(t * 1.2 + i) * 8, y = 884 + (i % 3) * 22; X.beginPath(); X.arc(x, y, 9, Math.PI, 0); ink(3, 0.8, '#eef2f0'); }
      for (let i = 0; i < 14; i++) { const x = 420 + rnd(i * 2.9) * 1500, y = 876 + rnd(i * 1.3) * 80, sw = Math.sin(t * 2 + i) * 3; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + sw, y - 8, x + 3 + sw, y - 14); ink(3, 0.8, '#7c8448'); }
      if (o.city) gaiaCity(t, clamp(o.city));
      if (o.walk) gaiaWalkers(t, o.walk);
      if (o.soldier != null) { const x = lerp(1000, 1600, o.soldier); SOLDIER({ t, x, y: 952, s: 0.09, R: 'rest', L: 'hold', shield: 'side', spear: true, lift: Math.abs(Math.sin(twos(t) * Math.PI * 2)) * 8 }); }
      if (o.far) o.far(t);
    });
    // the near plain
    groundPlane(t, { ...pal, ground: '#9ca26c', pebble: '#adb27c' }, GAIA.near, 3);
    layer(1, () => { for (let i = 0; i < 22; i++) { const x = rnd(i * 4.1) * 2600 - 300, y = GAIA.near + 24 + rnd(i * 3.3) * 160, sw = Math.sin(t * 2.2 + i) * 5; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + sw, y - 26, x + 6 + sw * 2, y - 44); ink(4, 1, '#6a7a3e'); } });
    // framed memories float up from her brow, like clouds
    layer(1, () => { for (const m of o.memories || []) { const [t0, , fn, mx, my, tOut] = m, d = t - t0; if (d <= 0) continue;
      const u = easeOut(d / 1.0), sc = Math.min(pop(d), 1.2) * lerp(0.35, 1, u) * (tOut != null && t > tOut ? 1 - easeIn((t - tOut) / 0.3) : 1); if (sc <= 0) continue;
      const x = lerp(E[0] - 10, mx, u) + Math.sin(t * 0.9 + mx) * 6, y = lerp(E[1] - 120, my, u) + Math.sin(t * 1.3 + mx * 0.3) * 5;
      X.save(); X.translate(x, y); X.scale(sc, sc); X.rotate(Math.sin(t * 0.7 + mx) * 0.03);
      for (const [px, py, r] of [[-106, 60, 36], [-62, 80, 40], [0, 88, 44], [62, 80, 40], [108, 58, 34], [-124, -18, 30], [126, -8, 32], [-40, -86, 30], [44, -84, 28]]) { circ(px, py, r); fl('#f6e8d8', 3.5); }
      rr(-112, -80, 224, 160, 18); fl('#e9dcc2', 5); rr(-98, -66, 196, 132, 10); X.save(); X.clip();
      const g = X.createLinearGradient(0, -66, 0, 66); g.addColorStop(0, '#f4dcb8'); g.addColorStop(1, '#ecc99a'); X.fillStyle = g; X.fillRect(-100, -70, 200, 140);
      rr(-100, 44, 200, 30, 0); X.fillStyle = '#c9a874'; X.fill(); if (fn) fn(t); X.restore(); rr(-98, -66, 196, 132, 10); ink(4, 1, '#6a5640'); X.restore(); } });
    if (o.cast) o.cast(t);
    // the days of the time-lapse flicker past; night falling (cool, the east red)
    if (tl > 0) { const night = 0.5 - 0.5 * Math.cos(Math.PI * 2 * 3 * ag); X.save(); X.setTransform(1, 0, 0, 1, typeof OFFX === 'number' ? OFFX : 0, 0); X.fillStyle = `rgba(18,22,58,${0.5 * night * tl})`; X.fillRect(0, 0, 1920, 1080); X.restore(); }
    if (dk > 0) { X.save(); X.setTransform(1, 0, 0, 1, typeof OFFX === 'number' ? OFFX : 0, 0); const g = X.createLinearGradient(0, 0, 1920, 0);
      g.addColorStop(0, `rgba(12,14,40,${0.72 * dk})`); g.addColorStop(0.55, `rgba(24,14,40,${0.66 * dk})`); g.addColorStop(1, `rgba(80,18,16,${0.58 * dk})`); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); X.restore(); }
    if (o.storm > 0) { X.save(); X.beginPath(); X.rect(-6000, -6000, 14000, 14000); layer(GAIA.p, () => { gaiaCurve(GAIA_PROF); X.lineTo(2900, 1300); X.lineTo(-600, 1300); X.closePath(); }); X.clip('evenodd');
      layer(GAIA.sp, () => { gaiaRoll(); gaiaStormLight(t, { ...o, storm: 1 }); }); X.restore();
      const f = clamp(o.flash || 0); if (f > 0) { X.save(); X.setTransform(1, 0, 0, 1, typeof OFFX === 'number' ? OFFX : 0, 0); X.fillStyle = `rgba(200,205,255,${0.14 * f})`; X.fillRect(0, 0, 1920, 1080); X.restore(); } }
  },

  // SPARTA, THE TRAINING GROUND AT NOON (Olive Noon): the temple on its hill (left), red-roofed houses, two banners, the straw
  // training dummy at x 1640 (feet y 890). o: {
  //   crow: [tIn, tOut]   a crow sits on the dummy's head, flies off up-right at tOut
  //   field: 0..1         high-angle views: the dirt field's far edge rises from GROUND (880) to y 745 (more ground seen from above)
  //   drill: { cheer }    two recruits drill by the dummy (one jabs his spear up and down, one blocks with his shield, facing him);
  //                       from time `cheer` both turn to the army and cheer, spears up
  //   back(t)             draw things standing BEHIND the dummy (feet y < 890), in world px
  //   cast(t)             draw the cast in front of the dummy and the recruits, behind the foreground rock and grass
  //   dolly: 0..1         close-ups: far layers zoom less than the camera (a dolly-in, not a zoom), so the sky and hills stay
  //                       in the frame behind a face instead of a wall of giant houses }
  sparta_day(t, o = {}) {
    const pal = PAL2.olive, far = (p, fn) => { const k = o.dolly || 0; if (!k) return fn(); const f = Math.pow(CAM.z, -k * (1 - p));
      X.save(); X.translate(CAM.cx, CAM.cy); X.scale(f, f); X.translate(-CAM.cx, -CAM.cy); fn(); X.restore(); };
    far(0.12, () => skyBox(pal, 'olive', [1460, 300])); far(0.16, () => clouds(t, pal.cloud)); far(0.28, () => ridges(pal));
    for (let i = 0; i < 3; i++) { const ph = (t * 0.07 + i * 0.33) % 1; far(0.2, () => layer(0.2, () => bird(-200 + ph * 2400, 220 + i * 40 + Math.sin(t + i) * 10, t, 1, i))); }
    far(0.55, () => layer(0.55, () => {
      P([[-700, 760], [-200, 600], [80, 560], [460, 570], [700, 640], [760, 760]]); fl(pal.hill, 4);
      X.save(); X.translate(250, 560); rr(-190, -16, 380, 22, 3); fl(pal.marble, 3.5); rr(-170, -150, 340, 18, 3); fl(pal.marble, 3.5);
      for (let i = 0; i < 6; i++) { rr(-150 + i * 58, -132, 26, 118, 2); fl(pal.marble2, 3); } P([[-186, -150], [0, -222], [186, -150]]); fl(pal.marble, 3.5); X.restore();
      for (let i = 0; i < 12; i++) { const x = 500 + i * 120 + (i % 2) * 20, h = 56 + (i % 3) * 18; rr(x, 720 - h, 102, h + 10, 2); fl(pal.house, 3.5); P([[x - 8, 720 - h], [x + 51, 720 - h - 28], [x + 110, 720 - h]]); fl(pal.roof, 3.5); rr(x + 40, 720 - h + 20, 20, 26, 2); fl('#3b2a24', 0); }
      banner(430, 760, 290, t, 0); banner(1700, 760, 290, t, 1.7);
    }));
    groundPlane(t, pal, lerp(GROUND, 745, clamp(o.field || 0)));
    if (o.back) o.back(t);
    layer(1, () => { const x = 1640, y = GROUND + 10; flatShadow(x, y, 150, 0.3); X.save(); X.translate(x, y); rr(-6, -230, 12, 230, 3); fl('#5a3a26', 3); rr(-80, -175, 160, 10, 3); fl('#5a3a26', 3);
      cel(() => ell(0, -128, 46, 62), '#c9a35c', 9, 0.78, 4); cel(() => circ(0, -232, 34), '#c9a35c', 7, 0.78, 4); X.restore();
      const c = o.crow; if (c && t >= c[0]) { const up = t > c[1] ? easeIn((t - c[1]) / 0.9) : 0, hop = t > c[1] ? 0 : Math.max(0, Math.sin(twos(t) * 2.3)) * 4;
        X.save(); X.translate(x + 4 + up * 500, y - 268 - up * 300 - hop); ell(0, -16, 24, 14, -0.2); fl('#2a2226', 3); circ(16, -30, 11); fl('#2a2226', 3); P([[24, -32], [40, -28], [24, -26]]); fl('#d49c42', 2);
        if (up > 0) { const f = Math.sin(t * 22); P([[-6, -20], [-30, -40 - 18 * f], [10, -24]]); fl('#2a2226', 2.5); } X.restore(); }
      if (o.drill) { const ch = o.drill.cheer ?? 1e9, jab = Math.sin(twos(t) * Math.PI * 1.6) > 0;
        if (t < ch) { SOLDIER({ t, x: 1575, y: 962, s: 0.45, seed: 41, L: 'hold', shield: 'side', spear: true, R: jab ? 'up' : 'rest', mouth: jab ? 'yell' : 'flat' });
          SOLDIER({ t, x: 1800, y: 940, s: 0.43, seed: 42, flip: true, L: jab ? 'stop' : 'hold', shield: jab ? 'front' : 'side', spear: true, R: 'rest', brow: 'angry' }); }
        else { const b = Math.abs(Math.sin(twos(t) * 7 + 1)) * 6; SOLDIER({ t, x: 1575, y: 962, s: 0.45, seed: 41, flip: true, L: 'hold', shield: 'side', spear: true, R: 'cheer', mouth: 'yell', eyes: 'big', lift: b });
          SOLDIER({ t, x: 1800, y: 940, s: 0.43, seed: 42, flip: true, L: 'hold', shield: 'side', spear: true, R: 'cheer', mouth: 'yell', eyes: 'big', lift: 6 - b }); } } });
    if (o.cast) o.cast(t);
    layer(1.22, () => { const r1 = () => P([[-300, 1100], [-260, 960], [-120, 930], [40, 980], [120, 1100]]); cel(r1, pal.fg, 18, 0.7, 5);
      for (let i = 0; i < 6; i++) { const x = 1880 + i * 26, sw = Math.sin(t * 2 + i) * 6; X.beginPath(); X.moveTo(x, 1100); X.quadraticCurveTo(x + sw, 1010, x + 14 + sw * 2, 960 - (i % 2) * 30); ink(6, 1, pal.fg); } });
  },

  // A BATTLEFIELD OUTSIDE SPARTA BY DAY (Olive Noon) and the city's marble gateway (place owned by a1_loyal).
  // o: { hill: true  (a grassy hill on the right: rises from x 950 to its flat top x 1450..2050, 130 px high; a foot at depth y
  //                   and x stands at y - MARCH_HILL(x)),
  //      gate: x      (a freestanding marble gateway (propylon) centred at x in open land: Sparta had no city wall; the town far off
  //                    on the hills, olive trees around; the passage is shaded),
  //      inGate(t)    (drawn clipped inside the gate's opening: men still in the passage),
  //      cast(t)      (drawn after the ground and before the near grass) }
  sparta_march(t, o = {}) {
    const pal = PAL2.olive, gnd = '#b9a064'; skyBox(pal, 'olive2', [400, 260]); clouds(t, pal.cloud, 5, 140); ridges(pal, 600);
    layer(0.55, () => { P([[900, 900], [1200, 640], [1500, 600], [1800, 640], [2200, 900]]); cel(() => P([[900, 900], [1200, 640], [1500, 600], [1800, 640], [2200, 900]]), '#8a9a5e', 14, 0.82, 4); });
    if (o.gate != null && o.gate !== false) { const gx = o.gate === true ? 1500 : o.gate, gy = GROUND + 4;
      // the town far off: scattered houses and a small temple along the low hills (no wall)
      layer(0.5, () => { P([[-900, 860], [-300, 790], [400, 770], [1100, 800], [1800, 770], [2900, 820], [2900, 900], [-900, 900]]); fl('#8f9e63', 4);
        for (const [hx, hy, k] of [[-260, 800, 1], [-120, 796, 0.8], [760, 784, 1], [900, 792, 0.9], [1240, 790, 1], [1420, 782, 0.85], [2250, 790, 1]]) {
          rr(hx, hy - 34 * k, 58 * k, 34 * k + 4, 2); fl('#e8dcc2', 2.5); P([[hx - 5 * k, hy - 34 * k], [hx + 29 * k, hy - 52 * k], [hx + 63 * k, hy - 34 * k]]); fl('#c0603e', 2.5); }
        X.save(); X.translate(1660, 786); rr(-64, -8, 128, 10, 2); fl('#f2eee4', 2.5); for (let i = 0; i < 5; i++) { rr(-56 + i * 26, -54, 10, 46, 1); fl('#fbf8f0', 2); }
        rr(-66, -64, 132, 10, 2); fl('#f2eee4', 2.5); P([[-70, -64], [0, -92], [70, -64]]); fl('#f2eee4', 2.5); X.restore(); });
      // olive trees in the open land around the road
      layer(0.85, () => { for (const [tx, k, ph] of [[-260, 1.1, 0], [930, 0.9, 1.3], [1640, 1.0, 2.1], [2240, 1.15, 0.7]]) { const sw = Math.sin(t * 1.4 + ph) * 4;
        X.save(); X.translate(tx, GROUND - 2); X.scale(k, k); P([[-10, 0], [-6, -90], [-24, -150], [-8, -150], [4, -110], [16, -160], [26, -150], [10, -88], [12, 0]]); fl('#6b5440', 3);
        for (const [cx, cy, r] of [[-40, -170, 52], [24, -196, 58], [64, -160, 44], [-6, -220, 46]]) { ell(cx + sw, cy, r, r * 0.7); fl('#8a9a6a', 3); }
        X.restore(); } });
      layer(1, () => { X.save(); X.translate(gx, gy);
        rr(-250, -40, 500, 44, 3); fl('#efe9dc', 3.5);
        rr(-95, -318, 190, 318, 2); fl('#4a3c32', 0); rr(-95, -318, 190, 40, 2); fl('#2e221c', 0);
        X.save(); rr(-95, -318, 190, 318, 2); X.clip(); X.fillStyle = 'rgba(255,220,170,.10)'; X.fillRect(-95, -60, 190, 60);
        if (o.inGate) { X.translate(-gx, -gy); o.inGate(t); } X.restore();
        for (const cx of [-215, -140, 140, 215]) { rr(cx - 22, -318, 44, 280, 3); fl('#fbf8f0', 3); rr(cx - 28, -330, 56, 14, 3); fl('#f2eee4', 3); rr(cx - 28, -50, 56, 12, 3); fl('#f2eee4', 3);
          for (const f of [-9, 0, 9]) line(cx + f, -312, cx + f, -56, 1.6, '#b8ae98', 0.5); }
        rr(-262, -372, 524, 44, 3); fl('#f2eee4', 3.5); for (let k = 0; k < 9; k++) { rr(-238 + k * 56, -362, 30, 22, 2); fl('#e4dccb', 2.5); }
        P([[-282, -372], [0, -470], [282, -372]]); fl('#f2eee4', 3.5); P([[-220, -384], [0, -446], [220, -384]]); fl('#e4dccb', 2.5);
        circ(0, -414, 16); fl('#b8573a', 2.5);
        X.restore(); }); }
    groundPlane(t, { ...pal, ground: gnd }, GROUND, 7);
    if (o.hill) layer(1, () => {
      const top = []; for (let x = 860; x <= 2700; x += 40) top.push([x, GROUND - MARCH_HILL(x) - 6 + Math.sin(x * 0.013) * 4 + rnd(x) * 4]);
      P([...top, [2700, 1700], [860, 1700]]); X.fillStyle = gnd; X.fill();
      X.save(); X.clip(); X.fillStyle = X.createPattern(cachedC('pgr', 256, 256, (x, w, h) => grainOn(x, w, h, 5000, 0.07)), 'repeat'); X.fillRect(860, 400, 1840, 1300);
      for (let i = -3; i < 9; i++) { const yy = GROUND + 30 + i * 36; X.beginPath(); for (let x = 860; x <= 2700; x += 40) { const y = yy - MARCH_HILL(x) + Math.sin(x * 0.004 + i) * 6; x === 860 ? X.moveTo(x, y) : X.lineTo(x, y); } ink(2, 0.16, '#3a2418'); }
      X.fillStyle = 'rgba(120,150,70,.16)'; X.fillRect(860, 400, 1840, 1300);
      for (let i = 0; i < 16; i++) { const x = 1000 + rnd(i * 2.9) * 1500, yy = GROUND + 20 + rnd(i * 5.3) * 200 - MARCH_HILL(x); cel(() => ell(x, yy, 6 + rnd(i) * 7, 3 + rnd(i) * 3), pal.pebble, 2.5, 0.75, 2); }
      X.restore();
      P(top, false); ink(5, 1, shade(gnd, 0.45)); });
    layer(1, () => { for (let i = 0; i < 22; i++) { const x = rnd(i * 4.1) * 2600 - 300, y = GROUND + 30 + rnd(i * 3.3) * 200 - (o.hill ? MARCH_HILL(x) : 0), sw = Math.sin(t * 2.2 + i) * 5;
      X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + sw, y - 26, x + 6 + sw * 2, y - 44); ink(4, 1, '#6a7a3e'); } });
    if (o.cast) o.cast(t);
    for (let i = 0; i < 3; i++) { const ph = (t * 0.06 + i * 0.33) % 1; layer(0.2, () => bird(-200 + ph * 2400, 200 + i * 50, t, 1, i)); }
  },

  // THEIR HOUSE AT DUSK (Aegean Dusk): ONE solid dark storm mass builds over the dark hills to the EAST (screen right).
  // o: { storm: 0..1 (the mass grows taller and reaches further west), flash: [times] (lightning inside the mass, a bolt down behind
  //   the hills and a soft flash on everything, 0.35 s each), far: [dx, dy] (close-ups only: shifts the far layers, sky, storm and hills, so a close-up can frame the storm behind a head;
  //   a long lens sees more of the far east than the layers alone would show),
  //   lamp: 1, back: fn(t) (drawn behind the house, e.g. soldiers in the street behind it), cast: fn(t) }
  // The house spans x 420..860 (eaves 400..880); the door at x 640 (570..710), the lamp lit inside; an olive tree at x 260; east hills from x 1200.
  home_dusk(t, o = {}) {
    const pal = PAL2.aegean, st = clamp(o.storm ?? 0.6), [fdx, fdy] = o.far || [0, 0];
    let fk = 0, fi = -1; (o.flash || []).forEach((ft, i) => { const d = t - ft; if (d >= 0 && d < 0.35) { const k = (1 - d / 0.35) * (d < 0.08 || d > 0.14 ? 1 : 0.35); if (k > fk) { fk = k; fi = i; } } });
    X.save(); X.translate(fdx, fdy);
    if (fdy) layer(0.12, () => { X.fillStyle = pal.sky[0]; X.fillRect(-3000, -3000, 9000, 2900); });
    skyBox(pal, 'aegean', [420, 760]);
    layer(0.12, () => { const g = X.createLinearGradient(2300, 0, 700, 0); g.addColorStop(0, `rgba(16,16,34,${0.55 * st})`); g.addColorStop(1, 'rgba(16,16,34,0)'); X.fillStyle = g; X.fillRect(-400, -200, 2800, 1300); });
    clouds(t, pal.cloud, 5, 120, 0.5);
    layer(0.2, () => duskStorm(t, st, fk, fi));
    ridges(pal, 600);
    layer(0.55, () => { P([[1200, 900], [1450, 660], [1700, 620], [2000, 660], [2600, 900]]); fl('#2e3a4a', 4); });
    X.restore();
    groundPlane(t, pal);
    if (o.back) layer(1, () => o.back(t));
    layer(1, () => { X.save(); X.translate(640, GROUND + 4);
      rr(-220, -330, 440, 330, 4); cel(() => rr(-220, -330, 440, 330, 4), pal.house, 12, 0.8, 4.5); P([[-250, -330], [0, -440], [250, -330]]); fl(pal.roof, 4.5);
      rr(-70, -220, 140, 220, 6); fl('#2a1c16', 4); const f = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7.3); X.save(); X.globalAlpha = f * (o.lamp ?? 1); rr(-62, -212, 124, 212, 4); X.fillStyle = '#f0b860'; X.fill(); X.restore();
      glowAt(0, -120, 260, 0.45 * f * (o.lamp ?? 1)); rr(120, -250, 70, 70, 4); fl('#2a1c16', 3); X.save(); X.globalAlpha = 0.7 * f; rr(126, -244, 58, 58, 3); X.fillStyle = '#e8a850'; X.fill(); X.restore(); X.restore();
      X.save(); X.translate(260, GROUND + 6); flatShadow(0, 0, 160, 0.3); P([[-12, 0], [-8, -150], [8, -150], [14, 0]]); fl('#5a4030', 3); for (let i = 0; i < 6; i++) { ell(-70 + i * 28 + Math.sin(t * 1.5 + i) * 4 * (1 + st), -170 - (i % 3) * 30, 50, 34); fl('#5a6a44', 3); } X.restore(); });
    if (o.cast) o.cast(t);
    layer(1.22, () => { for (let i = 0; i < 6; i++) { const x = 1840 + i * 26, sw = Math.sin(t * 2.6 + i) * 9; X.beginPath(); X.moveTo(x, 1100); X.quadraticCurveTo(x + sw, 1010, x + 14 + sw * 2, 960 - (i % 2) * 30); ink(6, 1, pal.fg); } });
    if (fk > 0) { X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalAlpha = 0.16 * fk; X.fillStyle = '#c8d0ff'; X.fillRect(0, 0, 1920, 1080); X.restore(); }
  },

  // THE EASTERN PLAIN AT NIGHT, a storm, fires (Night Fire). o: { torches: 0..1 (the black hill of torches at x 1300-2200 lights up), rain: 0..1,
  //   lightning: [times], fires: true, ember: 0..1 (the red light of Ares), crown: true (a2_horde's torch crown + crest crowd; use it in
//   every scene after a2_horde so the hill never goes dark), noShields: true (no fallen shields on the ground) }
  field_night(t, o = {}) {
    const pal = o.ember ? PAL2.ember : PAL2.night; skyBox(pal, o.ember ? 'ember' : 'night', null, !o.ember); clouds(t, pal.cloud, 7, 90, 1.6, true);
    for (const lt of o.lightning || []) { const d = t - lt; if (d > 0 && d < 0.3) { X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.globalAlpha = 0.45 * (1 - d / 0.3); X.fillStyle = '#c8d0ff'; X.fillRect(0, 0, 1920, 1080); X.restore(); } }
    ridges(pal, 600);
    layer(0.5, () => { const hp = [[1100, 900], [1300, 640], [1600, 590], [1900, 600], [2300, 700], [2500, 900]]; P(hp); fl('#0e1020', 4);
      const n = Math.round(60 * clamp(o.torches ?? 0)); for (let i = 0; i < n; i++) { const x = 1330 + rnd(i * 2.7) * 1000, y = 640 + rnd(i * 5.1) * 120 - (x > 1550 && x < 1950 ? 40 : 0);
        glowAt(x, y, 26, 0.6); circ(x, y - 4 + Math.sin(t * 12 + i) * 1.5, 4.5); X.fillStyle = '#ffc060'; X.fill(); } });
    if (o.crown && typeof a2h_hill === 'function') a2h_hill(t);   // the torch-lit crown and crest crowd from a2_horde, shared by every battle scene
    groundPlane(t, pal, GROUND, 11);
    if (o.fires !== false) layer(1, () => { fireAt(220, GROUND + 60, 1.1, t, 1); fireAt(1720, GROUND + 30, 0.9, t, 4); });
    if (!o.noShields) layer(1, () => { for (let i = 0; i < 7; i++) shieldProp(rnd(i * 6.1) * 2200 - 100, GROUND + 70 + rnd(i * 2.9) * 220, 38, rnd(i) - 0.5); });
    if (o.rain !== 0) layer(1, () => rain(t, 0.4 * (o.rain ?? 1)));
    X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); embers(t, 30, 0.9); X.restore();
  },

  // THE SAME PLAIN WHEN ARES COMES: the sky torn along a burning seam. o: { tear: 0..1 (the seam opens), glow: 0..1 }
  field_sky(t, o = {}) {
    const pal = PAL2.ember; skyBox(pal, 'ember2'); clouds(t, pal.cloud, 7, 90, 1.2, true);
    layer(0.14, () => { const u = clamp(o.tear ?? 1); if (u <= 0) return; glowAt(960, 260, 700 * u, 0.6 * u, '255,120,40');
      const pts = []; for (let i = 0; i <= 14; i++) { const x = lerp(200, 1720, i / 14), y = 250 + Math.sin(i * 1.7) * 40; pts.push([lerp(960, x, u), y - 34 * u * Math.sin(Math.PI * i / 14)]); }
      for (let i = 14; i >= 0; i--) { const x = lerp(200, 1720, i / 14), y = 250 + Math.sin(i * 1.7) * 40; pts.push([lerp(960, x, u), y + 34 * u * Math.sin(Math.PI * i / 14)]); } P(pts); fl('#ffd070', 4, 0.6); });
    ridges(pal, 600); groundPlane(t, pal, GROUND, 11);
    layer(1, () => { fireAt(160, GROUND + 60, 1.0, t, 2); fireAt(1800, GROUND + 40, 0.9, t, 5); for (let i = 0; i < 9; i++) shieldProp(rnd(i * 6.1) * 2200 - 100, GROUND + 70 + rnd(i * 2.9) * 220, 38, rnd(i) - 0.5); });
    X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); embers(t, 40, (o.glow ?? 1)); X.restore();
  },

  // THE PLAIN AFTER, GREY SMOKE AND EMBERS (the morning after the battle: a dawn-grey sky, smoke columns rising from the far
  // field, a few dying fires, fallen shields and spears in the mud). o: { pile: [x, y] (a mound of fallen shields; y = the flat top
  // where someone stands, ~140 px high, base half-width ~300; fsmkPileY(px, py, x) gives its surface at x), seam: 0..1 (the closing
  // tear in the clouds), shields: false (no scattered shields), smoke: 0..1 (the drifting smoke banks, default 1) }
  field_smoke(t, o = {}) {
    const pal = PAL2.smoke; skyBox(pal, 'smoke');
    layer(0.16, () => { for (let i = 0; i < 8; i++) { const x = ((rnd(i * 4.3) * 2800 + t * (6 + i * 1.5)) % 3000) - 600, y = 60 + i * 52 + rnd(i) * 30; X.save(); X.globalAlpha = 0.5 - i * 0.03;   // smoke-hazed sky: soft banks drifting
      X.drawImage(cachedC('fsmk_sky', 520, 160, (c, w, h) => { const g = c.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(110,106,102,.9)'); g.addColorStop(0.6, 'rgba(110,106,102,.4)'); g.addColorStop(1, 'rgba(110,106,102,0)'); c.save(); c.scale(1, h / w); c.fillStyle = g; c.fillRect(0, 0, w, w); c.restore(); }), x, y - 110, 1000, 260); X.restore(); } });
    if (o.seam) layer(0.14, () => { const u = clamp(o.seam); glowAt(960, 250, 300 * u, 0.5 * u, '255,120,40'); P([[960 - 600 * u, 250], [960, 250 - 14 * u], [960 + 600 * u, 250], [960, 250 + 14 * u]]); fl('#ffb060', 0); });
    ridges(pal, 600);
    layer(0.4, () => { for (const [x, y, k] of [[260, 720, 0], [1180, 690, 1], [1980, 705, 2]]) fsmkColumn(x, y, t, k); });   // smoke columns from the far field
    groundPlane(t, pal, GROUND, 13);
    layer(1, () => { for (const [x, y, s, k] of [[180, GROUND + 40, 0.42, 1], [1880, GROUND + 26, 0.36, 2], [640, GROUND + 14, 0.28, 3]]) { glowAt(x, y - 8, 90 * s / 0.4, 0.35); fsmkLog(x, y, s); fireAt(x, y, s, t, k, 0.5); } });
    if (o.shields !== false) layer(1, () => { for (let i = 0; i < 10; i++) shieldProp(rnd(i * 6.1) * 2200 - 100, GROUND + 70 + rnd(i * 2.9) * 220, 38, rnd(i) - 0.5, '#8a7a5a');
      for (const [x, y, a] of [[420, GROUND + 64, -0.35], [1720, GROUND + 50, 0.3], [860, GROUND + 26, 0.2]]) fsmkSpear(x, y, a, 130); });
    if (o.pile) layer(1, () => fsmkPile(o.pile[0], o.pile[1]));
    layer(1, () => { for (let i = 0; i < 6; i++) { const x = (rnd(i) * 2200 + t * 18 * (1 + i % 3)) % 2600 - 300, y = 700 + rnd(i * 3) * 300; X.save(); X.globalAlpha = 0.3 * (o.smoke ?? 1); X.drawImage(cachedC('fsmk_bank', 520, 160, (c, w, h) => { const g = c.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(206,198,186,.9)'); g.addColorStop(0.55, 'rgba(206,198,186,.45)'); g.addColorStop(1, 'rgba(206,198,186,0)'); c.save(); c.scale(1, h / w); c.fillStyle = g; c.fillRect(0, 0, w, w); c.restore(); }), x - 300, y - 90, 600, 180); X.restore(); } });
    X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); embers(t, 18, 0.6); X.restore();
  },
};
