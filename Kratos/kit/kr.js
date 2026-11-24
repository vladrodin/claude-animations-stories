// KRATOS CHANNEL KIT (24 Nov 2026) — the #10 Handmade Cutout look in code: charcoal ink, warm paper fills, cardboard drop
// shadows, a little hatching. 1920x1080 logical canvas; every frame is a pure function of t (draw(t) in the page).
// Characters are code-drawn (method a, 2D base ART.md) and move on twos; the camera and effects stay smooth.
// Motion formulas are the 2D base's (MOTION.md): pop, spring, kick, shake. Fixes the v4 review: legs and feet on the ground,
// two-bone IK arms attached at the shoulder with forearms and real hands, a shaped head (cranium + jaw), contrasty titles.
const C = document.getElementById('c'), X = C.getContext('2d'), W = 1920, H = 1080;
const INK = '#1c1714', PAPER = '#ebe2d3', PAPER2 = '#e2d6c2', BLOOD = '#b82c26', GOLD = '#d49c42', LEATHER = '#6b4126';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
const easeIn = x => Math.pow(clamp(x), 3);
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const twos = t => Math.floor(t * 12 + 1e-6) / 12;                 // characters update 12 times a second
// motion primitives (2D base MOTION.md), d = seconds since start
const pop = d => { const p = clamp(d / 0.3); return d <= 0 ? 0 : 1 + 2.9 * Math.pow(p - 1, 3) + 1.9 * Math.pow(p - 1, 2); };
const spring = d => d <= 0 ? 0 : 1 - Math.exp(-6.5 * d) * Math.cos(13 * d);
const kick = d => d <= 0 || d > 0.6 ? 1 : 1 + 0.1 * Math.exp(-10 * d) * Math.cos(22 * d);
const shake = (d, A) => d <= 0 || d > 0.6 ? [0, 0] : [A * Math.exp(-8 * d) * Math.sin(61 * d), A * Math.exp(-8 * d) * Math.cos(47 * d)];
const shrink = (t, tEnd) => 1 - easeIn((t - tEnd) / 0.25);         // exits shrink with ease-in over 0.25 s

// ---------- paths and paper ----------
function P(pts, close = true) { X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); if (close) X.closePath(); }
function circ(x, y, r) { X.beginPath(); X.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2); }
function ell(x, y, a, b, r = 0) { X.beginPath(); X.ellipse(x, y, Math.max(0.1, a), Math.max(0.1, b), r, 0, Math.PI * 2); }
function rr(x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }
let SHADOW_K = 1;                                                  // set per frame from the camera zoom
// fill the current path as a paper piece: cardboard drop shadow, then the ink line, then a faint second "pencil" pass
function paper(fill, lw = 5, sh = 1, sketch = true) {
  X.save();
  if (sh) { X.shadowColor = `rgba(10,6,4,${0.5 * sh})`; X.shadowOffsetX = 4 * SHADOW_K; X.shadowOffsetY = 7 * SHADOW_K; X.shadowBlur = 6 * SHADOW_K; }
  if (fill) { X.fillStyle = fill; X.fill(); }
  X.restore();
  if (lw) { X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = lw; X.strokeStyle = INK; X.stroke();
    if (sketch) { X.save(); X.translate(1.3, -0.9); X.globalAlpha = 0.33; X.lineWidth = lw * 0.45; X.stroke(); X.restore(); } }
}
function ink(lw = 4, a = 1, col = INK) { X.save(); X.globalAlpha = a; X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = lw; X.strokeStyle = col; X.stroke(); X.restore(); }
function line(x1, y1, x2, y2, lw = 4, col = INK, a = 1) { X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); ink(lw, a, col); }
// pen hatching inside the current path (call right after paper() while the path is still current)
function hatch(x0, y0, x1, y1, gap = 14, ang = 0.9, a = 0.35, lw = 2) {
  X.save(); X.clip(); X.beginPath();
  const dx = Math.cos(ang), dy = Math.sin(ang), L = Math.hypot(x1 - x0, y1 - y0) + 40;
  for (let k = -L; k < L; k += gap) { const cx = (x0 + x1) / 2 + k * -dy, cy = (y0 + y1) / 2 + k * dx; X.moveTo(cx - dx * L, cy - dy * L); X.lineTo(cx + dx * L, cy + dy * L); }
  X.globalAlpha = a; X.lineWidth = lw; X.strokeStyle = INK; X.stroke(); X.restore();
}
// paper grain pattern (made once): fibres and specks, multiplied over large plate pieces
let GRAIN = null;
function grain() {
  if (GRAIN) return GRAIN;
  const g = document.createElement('canvas'); g.width = g.height = 512; const x = g.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const a = rnd(i * 3.1), b = rnd(i * 7.7), c = rnd(i * 1.9); x.fillStyle = `rgba(90,70,50,${0.05 + 0.08 * c})`; x.fillRect(a * 512, b * 512, 1 + c * 2, 1 + c * 2); }
  for (let i = 0; i < 160; i++) { const a = rnd(i * 5.3) * 512, b = rnd(i * 2.9) * 512, ang = rnd(i * 4.1) * 6.28, l = 6 + rnd(i) * 18;
    x.strokeStyle = `rgba(80,60,40,${0.06 + 0.06 * rnd(i * 9.1)})`; x.lineWidth = 1; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(ang) * l, b + Math.sin(ang) * l); x.stroke(); }
  GRAIN = X.createPattern(g, 'repeat'); return GRAIN;
}
function grainOver(a = 1) { X.save(); X.clip(); X.globalCompositeOperation = 'multiply'; X.globalAlpha = a; X.fillStyle = grain(); X.fillRect(-3000, -3000, 9000, 9000); X.restore(); }
// a jagged torn-paper edge along a rectangle
function tornRect(x, y, w, h, seed, j = 5) {
  const pts = [], n = Math.max(6, Math.round(w / 26)), m = Math.max(3, Math.round(h / 26));
  for (let i = 0; i <= n; i++) pts.push([x + w * i / n, y + (rnd(seed + i) - 0.5) * j]);
  for (let i = 1; i <= m; i++) pts.push([x + w + (rnd(seed + 50 + i) - 0.5) * j, y + h * i / m]);
  for (let i = n - 1; i >= 0; i--) pts.push([x + w * i / n, y + h + (rnd(seed + 100 + i) - 0.5) * j]);
  for (let i = m - 1; i >= 1; i--) pts.push([x + (rnd(seed + 150 + i) - 0.5) * j, y + h * i / m]);
  P(pts);
}

// ---------- camera (2D base camP: never shows past the plate) ----------
const CAM = { z: 1, cx: 960, cy: 540, MX: 150, MY: 84 };
function camera(z, fx, fy, sx = 0, sy = 0) {
  const vw = W / z, vh = H / z; let cx = fx * W, cy = fy * H;
  cx = clamp(cx, vw / 2 - CAM.MX, W + CAM.MX - vw / 2); cy = clamp(cy, vh / 2 - CAM.MY, H + CAM.MY - vh / 2);
  Object.assign(CAM, { z, cx, cy }); SHADOW_K = z;
  X.setTransform(z, 0, 0, z, W / 2 - z * cx + sx, H / 2 - z * cy + sy);
}
// parallax layer: depth p < 1 moves less than the ground (p = 1)
function layer(p, fn) { X.save(); X.translate((CAM.cx - 960) * (1 - p), (CAM.cy - 540) * (1 - p) * 0.6); fn(); X.restore(); }
function camKeys(t, keys) {          // keys = [[t, z, fx, fy], ...] eased between
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1];
    if (t <= b[0]) { const u = ease((t - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; } }
  return keys[keys.length - 1].slice(1);
}

// ---------- words (voice-first timing) ----------
// WORDS = [{w, t0, t1, line}], from kit/voice.py. at('phrase', n) = start of the n-th occurrence of the phrase, minus 0.08 s.
function at(phrase, n = 1, fallback = null) {
  const q = phrase.toLowerCase().split(/\s+/).map(w => w.replace(/[^a-z0-9']/g, '')), ws = WORDS.map(w => w.w.toLowerCase().replace(/[^a-z0-9']/g, ''));
  let k = 0;
  for (let i = 0; i + q.length <= ws.length; i++) if (q.every((w, j) => ws[i + j] === w) && ++k === n) return WORDS[i].t0 - 0.08;
  if (fallback == null) console.error('missing phrase: ' + phrase); return fallback ?? 0;
}
const EV = [];                                  // sound events {t, name, gain}; filled once by the page's plan()
function sfx(t, name, gain = 1) { EV.push({ t: +t.toFixed(3), name, gain }); }

// ---------- type on (2D base: 28 letters/s, 34 for short tags; each letter 1.45x and 0.7 em right, settles in 0.18 s) ----------
function typeText(str, x, y, size, font, col, t, t0, cps = 28, align = 'left') {
  const fm = /^(\d+)\s+(.*)$/.exec(font); X.save(); X.font = fm ? `${fm[1]} ${size}px ${fm[2]}` : `${size}px ${font}`; X.fillStyle = col; X.textBaseline = 'alphabetic';
  const full = X.measureText(str).width; let cx = align === 'center' ? x - full / 2 : x;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i], cw = X.measureText(ch).width, d = t - (t0 + i / cps);
    if (d > 0) { const u = easeOut(d / 0.18), s = lerp(1.45, 1, u), ox = lerp(0.7 * size, 0, u);
      X.save(); X.translate(cx + cw / 2 + ox, y - size * 0.35); X.scale(s, s); X.globalAlpha = clamp(d / 0.06); X.fillText(ch, -cw / 2, size * 0.35); X.restore(); }
    cx += cw;
  }
  X.restore(); return full;
}
function typeTicks(str, t0, cps, gain = 0.5) { for (let i = 0; i < str.length; i++) if (str[i] !== ' ') sfx(t0 + i / cps, 'typewriter-click', gain); }

// ---------- graphics in the paper style ----------
// PLACE card: torn parchment top-left, red pin, grey label, the place typed on (Finn's card, in our paper look)
function placeCard(t, t0, label, text, tEnd = 99) {
  const d = t - t0; if (d <= 0 || t > tEnd + 0.25) return;
  const s = (t > tEnd ? shrink(t, tEnd) : 1) * pop(d * 0.3 / 0.32);
  X.save(); X.resetTransform(); X.translate(70, 70); X.scale(s, s);
  X.font = '800 50px Garamond'; const w = Math.max(360, X.measureText(text).width + 170);
  tornRect(0, 0, w, 122, 7, 7); paper(PAPER, 4.5, 1); grainOver(0.9);
  // map pin
  X.save(); X.translate(58, 62); circ(0, -10, 18); paper(BLOOD, 3.5, 0.6); circ(0, -10, 6.5); paper(PAPER, 2, 0); P([[-10, 0], [10, 0], [0, 26]]); paper(BLOOD, 3, 0); circ(0, -10, 18); ink(3.5); X.restore();
  X.font = '700 25px Garamond'; X.fillStyle = '#6e6458'; X.fillText(label, 100, 44);
  typeText(text, 100, 98, 50, '800 Garamond', INK, t, t0 + 0.32, 28);
  X.restore();
}
// TAG: an ink line with a dot at the thing, drawn in 0.2 s, then a paper pill pops on its end (2D base STAGING)
function tag(t, t0, ax, ay, bx, by, text, o = {}) {
  const d = t - t0; if (d <= 0) return; const tEnd = o.tEnd ?? 99; if (t > tEnd + 0.25) return;
  const out = t > tEnd ? shrink(t, tEnd) : 1, u = easeOut(d / 0.2);
  X.save(); X.globalAlpha = out;
  circ(ax, ay, 8 * Math.min(1, d / 0.08)); paper(o.col || BLOOD, 3, 0.5);
  X.beginPath(); X.moveTo(ax, ay); X.lineTo(lerp(ax, bx, u), lerp(ay, by, u)); ink(6, 1);
  X.restore();
  if (d > 0.2) {
    const s = pop(d - 0.2) * out; X.save(); X.translate(bx, by); X.scale(s, s); X.rotate(o.rot ?? -0.03);
    X.font = '40px Anton'; const w = X.measureText(text).width + 56, h = 66;
    rr(-w / 2, -h / 2, w, h, 33); paper(o.bg || PAPER, 5, 1); grainOver(0.8);
    typeText(text, 0, 15, 40, 'Anton', o.fg || INK, t, t0 + 0.2, 34, 'center');
    X.restore();
  }
}
// SPEECH bubble: paper, rounded, tail to the speaker's mouth; text typed in the hand font
function bubble(t, t0, x, y, tx, ty, text, tEnd = 99) {
  const d = t - t0; if (d <= 0 || t > tEnd + 0.25) return; const s = pop(d) * (t > tEnd ? shrink(t, tEnd) : 1);
  X.save(); X.translate(x, y); X.scale(s, s);
  X.font = '46px Hand'; const w = X.measureText(text).width + 70, h = 92;
  const bx = (tx - x) / s, by = (ty - y) / s, ang = Math.atan2(by, bx), nx = -Math.sin(ang) * 20, ny = Math.cos(ang) * 20;   // tail toward the speaker
  P([[nx, ny], [bx * 0.6, by * 0.6], [-nx, -ny]]); paper('#fbf6ea', 5, 1);
  X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 40); paper('#fbf6ea', 5, 1); grainOver(0.6);
  P([[nx * 0.8, ny * 0.8], [bx * 0.6 - Math.cos(ang) * 10, by * 0.6 - Math.sin(ang) * 10], [-nx * 0.8, -ny * 0.8]]); X.fillStyle = '#fbf6ea'; X.fill();   // hide the seam
  X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 40); X.save(); X.clip(); X.restore();
  typeText(text, 0, 16, 46, 'Hand', INK, t, t0 + 0.12, 28, 'center');
  X.restore();
}
// TITLE banner (fix for v4's low-contrast "GHOST OF SPARTA"): dark ink text on a torn parchment strip, red rule, never
// light text on a busy fire background. Contrast ink/paper is about 13:1.
function titleBanner(t, t0, text, sub, cx = 960, cy = 540) {
  const d = t - t0; if (d <= 0) return; const s = spring(d);
  X.save(); X.resetTransform(); X.translate(cx, cy); X.rotate(-0.02); X.scale(lerp(0.6, 1, s), lerp(0.6, 1, s));
  X.font = '800 120px Garamond'; const w = X.measureText(text).width + 160;
  tornRect(-w / 2, -110, w, 220, 31, 10); paper(PAPER, 6, 1.2); grainOver(1);
  line(-w / 2 + 60, 40, w / 2 - 60, 40, 5, BLOOD);
  typeText(text, 0, 14, 120, '800 Garamond', INK, t, t0 + 0.15, 22, 'center');
  if (sub) typeText(sub, 0, 88, 40, 'Anton', BLOOD, t, t0 + 0.15 + text.length / 22, 34, 'center');
  X.restore();
}

// ---------- the Kratos rig (code-drawn, method a) ----------
// kratos({x, y, s, t, look, L, R, mouth, brow, gaze, skin, seed, lean, talk})
//   x,y = between the feet on the ground line. look: -1..1 head turn (face features slide, the head shape stays).
//   L, R = hand targets for the screen-left / screen-right arm, relative to that shoulder, in units of the arm length
//          (2D base poses: use pose('down'|'rest'|'hips'|'point'|...) or poseAt(...)), plus an optional hand shape.
//   mouth 0..1 open, brow 'angry'|'calm'|'raised', skin = era (tan before the curse, ash after: lore, GoW Greek saga).
const K = { HIPY: -125, HIPX: 28, THIGH: 62, SHIN: 62, WAIST: -182, SHY: -296, SHX: 90, UARM: 72, FARM: 68, NECK: -322, HEADY: -396 };
const POSES = {   // hand target / arm length, for the screen-RIGHT arm; the left arm mirrors x (Finn's table)
  down: [0.06, 0.92, 'fist'], rest: [0.12, 0.88, 'fist'], hips: [-0.06, 0.78, 'fist'], point: [0.95, -0.12, 'point'], aim: [0.97, 0.06, 'point'],
  present: [0.75, 0.25, 'open'], shrug: [0.62, 0.12, 'open'], up: [0.32, -0.9, 'fist'], hold: [0.42, 0.45, 'fist'],
  wave: [0.5, -0.75, 'open'], stop: [0.55, -0.1, 'open'], cheer: [0.55, -0.75, 'fist'], chin: [-0.25, -0.15, 'fist'] };
function pose(name, side) { const p = POSES[name]; return [p[0] * side, p[1], p[2]]; }
// poseAt(t, side, [[t0,'rest'],[t1,'point'],...]) blends targets over 0.4 s ease-in-out (2D base: 0.3-0.5 s)
function poseAt(t, side, seq, blend = 0.4) {
  let cur = pose(seq[0][1], side);
  for (let i = 1; i < seq.length; i++) { const [ti, name] = seq[i]; if (t < ti) break; const nx = pose(name, side), u = ease((t - ti) / blend);
    // blend on an arc (angle + reach), so the hand swings around the shoulder instead of cutting through it
    const a0 = Math.atan2(cur[1], cur[0]), a1 = Math.atan2(nx[1], nx[0]); let da = a1 - a0; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
    const r0 = Math.hypot(cur[0], cur[1]), r1 = Math.hypot(nx[0], nx[1]), r = Math.max(lerp(r0, r1, u), 0.86 * Math.sin(Math.PI * u) + lerp(r0, r1, u) * (1 - Math.sin(Math.PI * u))), a = a0 + da * u;
    cur = [Math.cos(a) * r, Math.sin(a) * r, u > 0.5 ? nx[2] : cur[2]]; }
  return cur;
}
function ik2(ax, ay, bx, by, l1, l2, bend) {
  const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5), base = Math.atan2(dy, dx);
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * Math.max(d, 0.01)), -1, 1));
  return [ax + Math.cos(base + a * bend) * l1, ay + Math.sin(base + a * bend) * l1];
}
// a tapered limb segment as one closed paper shape (round ends), so joints overlap and never gap
function seg(ax, ay, bx, by, wa, wb, fill, lw = 4.5, sh = 0.8) {
  const ang = Math.atan2(by - ay, bx - ax), nx = -Math.sin(ang), ny = Math.cos(ang);
  X.beginPath();
  X.arc(ax, ay, wa / 2, ang + Math.PI / 2, ang - Math.PI / 2);
  X.lineTo(bx + nx * -wb / 2, by + ny * -wb / 2);
  X.arc(bx, by, wb / 2, ang - Math.PI / 2, ang + Math.PI / 2);
  X.closePath(); paper(fill, lw, sh);
}
function shade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.round(clamp(v * k, 0, 255)); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
function hand(x, y, ang, kind, skin) {
  X.save(); X.translate(x, y); X.rotate(ang);
  if (kind === 'point') { seg(6, -4, 40, -4, 13, 11, skin, 4, 0.5); }                  // index finger out along the forearm
  if (kind === 'open') { ell(10, 0, 22, 17); paper(skin, 4.5, 0.6); line(4, -9, 24, -12, 2.5, INK, 0.6); line(4, 0, 26, 0, 2.5, INK, 0.6); line(4, 9, 24, 12, 2.5, INK, 0.6); }
  else { circ(4, 0, 19); paper(skin, 4.5, 0.6); X.beginPath(); X.arc(6, 0, 11, -1.2, 1.2); ink(2.5, 0.6); }    // fist with a knuckle curve
  X.restore();
}
function arm(sx, sy, tgt, side, skin, t, kick0 = 1) {
  const L = K.UARM + K.FARM, hx = sx + tgt[0] * L * kick0, hy = sy + tgt[1] * L;
  const [ex, ey] = ik2(sx, sy, hx, hy, K.UARM, K.FARM, side > 0 ? -1 : 1);   // elbows bow outward/down
  const reach = Math.hypot(hx - sx, hy - sy), r = Math.min(1, (L - 0.5) / Math.max(reach, 1));
  const ux = ex + (hx - ex) * (reach > L ? r : 1), uy = ey + (hy - ey) * (reach > L ? r : 1);
  seg(sx, sy, ex, ey, 40, 34, skin);                                             // upper arm from the shoulder socket
  seg(ex, ey, ux, uy, 34, 30, skin);                                             // forearm
  // leather bracer with wraps over the forearm (35%..92%)
  const bx0 = lerp(ex, ux, 0.35), by0 = lerp(ey, uy, 0.35), bx1 = lerp(ex, ux, 0.9), by1 = lerp(ey, uy, 0.9);
  seg(bx0, by0, bx1, by1, 37, 34, LEATHER, 4, 0.4);
  for (let k = 1; k < 4; k++) { const u = k / 4, mx = lerp(bx0, bx1, u), my = lerp(by0, by1, u), a = Math.atan2(uy - ey, ux - ex) + Math.PI / 2;
    line(mx - Math.cos(a) * 16, my - Math.sin(a) * 16, mx + Math.cos(a) * 16 + Math.cos(a - 1.2) * 4, my + Math.sin(a) * 16, 2.5, INK, 0.55); }
  hand(ux, uy, Math.atan2(uy - ey, ux - ex), tgt[2], skin);
  return [ux, uy];
}
function leg(hx, hy, fx, fy, side, skin) {
  const [kx, ky] = ik2(hx, hy, fx, fy - 10, K.THIGH, K.SHIN, side > 0 ? -1 : 1);   // knees bow outward, never cross
  seg(hx, hy, kx, ky, 40, 34, skin);
  seg(kx, ky, fx, fy - 12, 34, 30, skin);
  // boot with leather wraps from mid-shin down, foot pointing a little outward, flat on the ground
  const bx = lerp(kx, fx, 0.45), by = lerp(ky, fy - 12, 0.45);
  seg(bx, by, fx, fy - 14, 36, 34, '#5a3520', 4, 0.4);
  for (let k = 1; k < 3; k++) { const my = lerp(by, fy - 14, k / 3); line(fx - 17, my + 4, fx + 17, my - 3, 2.5, INK, 0.5); }
  X.beginPath(); X.moveTo(fx - 20 + side * 2, fy - 22); X.quadraticCurveTo(fx + side * 40, fy - 26, fx + side * 38, fy - 4); X.lineTo(fx - 22, fy); X.closePath(); paper('#4a2a18', 4.5, 0.6);
}
function contactShadow(x, y, w, a = 0.32) { X.save(); ell(x, y, w / 2, w / 9); X.fillStyle = `rgba(20,10,6,${a})`; X.filter = 'blur(3px)'; X.fill(); X.restore(); }
const SKIN = { tan: '#c58d5c', ash: '#e6dccd' };
function blinking(t, seed) {                     // blink 0.14 s every 2.7-4.2 s, seeded per figure (2D base MOTION.md)
  let tt = 0.6 + rnd(seed) * 1.5, i = 0;
  while (tt < t + 1) { if (t >= tt && t < tt + 0.14) return true; tt += 2.7 + rnd(seed + ++i) * 1.5; }
  return false;
}
function kratos(o) {
  const t = twos(o.t), s = o.s || 1, skin = SKIN[o.skin || 'tan'], seed = o.seed || 7, sd = rnd(seed) * 6;
  const breathe = 1 + 0.009 * Math.sin(2.3 * t + sd), talking = (o.mouth || 0) > 0.05;
  const nod = 0.025 * Math.sin(2.1 * t + sd) + (o.talk ? 0.025 * Math.sin(7 * t) + 0.02 * Math.sin(11.3 * t) : 0);
  contactShadow(o.x, o.y + 2, 190 * s);
  X.save(); X.translate(o.x, o.y); X.scale(s, s); X.rotate(o.lean || 0);
  // legs (feet planted: never slide), then the kilt over the thighs
  for (const k of [-1, 1]) leg(k * K.HIPX, K.HIPY, k * 46, 0, k, skin);
  X.save(); X.scale(1, breathe);             // breathing lifts everything above the hips
  const top = K.WAIST;
  P([[-64, top - 4], [64, top - 4], [86, -96], [58, -104], [34, -92], [6, -102], [-24, -92], [-52, -104], [-86, -96]]); paper('#9c2420', 5, 1);
  hatch(-90, -180, 90, -90, 18, 1.4, 0.25, 2);
  for (const x of [-40, -12, 18, 46]) line(x * 0.8, top + 6, x * 1.2, -100, 2.5, INK, 0.45);
  // torso: broad shoulders tapering to the waist
  const torso = () => { X.beginPath(); X.moveTo(-64, top); X.lineTo(-84, -252); X.quadraticCurveTo(-110, -300, -66, -318); X.quadraticCurveTo(0, -334, 66, -318);
    X.quadraticCurveTo(110, -300, 84, -252); X.lineTo(64, top); X.closePath(); };
  torso(); paper(skin, 5, 1);
  X.save(); torso(); X.clip(); P([[-120, -340], [-40, -340], [-58, -170], [-120, -170]]); hatch(-120, -340, -40, -170, 12, 2.2, 0.2, 2); X.restore();   // shade side only
  // the red tattoo: his LEFT side (screen-right when he faces us), over the shoulder and down to the belt
  X.save(); torso(); X.clip();
  P([[24, -334], [66, -330], [112, -290], [84, -232], [48, -186], [14, -186], [38, -246], [42, -292]]); X.fillStyle = BLOOD; X.fill(); X.restore();
  torso(); ink(5);
  // pecs and abs, a few ink marks
  X.beginPath(); X.moveTo(-46, -276); X.quadraticCurveTo(-20, -262, -4, -276); ink(3, 0.5); X.beginPath(); X.moveTo(6, -276); X.quadraticCurveTo(24, -262, 46, -276); ink(3, 0.5);
  line(-24, -244, -22, -214, 2.5, INK, 0.35);
  // belt and buckle
  rr(-70, top - 14, 140, 24, 6); paper('#4a1e18', 4.5, 0.6); rr(-20, top - 18, 40, 32, 5); paper(GOLD, 4, 0.4);
  // arms: socket at the shoulder; the arm in front of the body is drawn last
  const shy = K.SHY, sh = [[-K.SHX, shy], [K.SHX, shy]], hands = [];
  const order = (o.R && o.R[1] < 0.1) ? [-1, 1] : [1, -1];
  // head (behind the raised arm, in front of the resting one)
  const drawHead = () => {
    X.save(); X.translate(0, K.NECK); X.rotate(nod + (o.tilt || 0)); X.translate(0, -K.NECK);
    seg(0, K.NECK + 4, 0, K.NECK - 14, 54, 58, skin, 4.5, 0.6);                        // neck
    const lk = o.look || 0, fx = lk * 15;
    // ear on the side we see
    if (Math.abs(lk) > 0.15) { ell(-lk * 62, K.HEADY + 6, 11, 17); paper(skin, 4, 0.4); }
    // head: rounder cranium, a squarer jaw (the v4 head was a blob)
    const headPath = () => { X.beginPath(); X.moveTo(0, -484); X.bezierCurveTo(48, -484, 72, -462, 72, -420); X.bezierCurveTo(72, -394, 70, -376, 62, -356);
      X.quadraticCurveTo(54, -328, 24, -318); X.lineTo(-24, -318); X.quadraticCurveTo(-54, -328, -62, -356); X.bezierCurveTo(-70, -376, -72, -394, -72, -420);
      X.bezierCurveTo(-72, -462, -48, -484, 0, -484); X.closePath(); };
    headPath(); paper(skin, 5.5, 1);
    X.save(); X.clip();
    // tattoo: from the crown over his left eye down the face (screen +x eye in front and 3/4 views)
    const ex = fx + 25;
    P([[ex - 20, -492], [ex + 18, -492], [ex + 21, -420], [ex + 16, -360], [ex + 6, -300], [ex - 16, -300], [ex - 16, -370], [ex - 22, -420]]); X.fillStyle = BLOOD; X.fill();
    P([[-80, -480], [-40, -480], [-52, -300], [-80, -300]]); hatch(-80, -480, -40, -300, 12, 2.0, 0.16, 2);
    X.restore();
    headPath(); ink(5.5);
    // eyes
    const blink = blinking(o.t, seed), ey = K.HEADY - 2, gz = (o.gaze ?? lk) * 5;
    for (const k of [-1, 1]) { const x = fx + k * 25;
      if (blink) { X.beginPath(); X.moveTo(x - 14, ey); X.quadraticCurveTo(x, ey + 7, x + 14, ey); ink(3.5); }
      else { ell(x, ey, 14, 9.5); paper('#fbf6ea', 3.5, 0); circ(x + gz, ey + 1.5, 5.5); X.fillStyle = INK; X.fill();
        X.beginPath(); X.moveTo(x - 15, ey - 2); X.quadraticCurveTo(x, ey - 13, x + 15, ey - 2); ink(5); }      // heavy upper lid: a scowl
      X.beginPath(); X.moveTo(x - 11, ey + 15); X.quadraticCurveTo(x, ey + 19, x + 11, ey + 15); ink(2.5, 0.55);      // under-eye line
      const br = o.brow || 'angry', inner = br === 'angry' ? 9 : br === 'raised' ? -8 : 0;
      X.beginPath(); X.moveTo(x + k * 21, ey - 22 - (br === 'raised' ? 6 : 0)); X.lineTo(x - k * 13, ey - 20 + inner); ink(9.5); }
    // nose
    X.beginPath(); X.moveTo(fx + 2, ey + 8); X.quadraticCurveTo(fx + 8 + lk * 4, ey + 26, fx - 2, ey + 30); ink(3, 0.7);
    // mouth + goatee
    const m = clamp(o.mouth || 0), my = -356;
    if (m > 0.05) { ell(fx, my + 4, 15, 4 + 11 * m); paper('#3a1410', 4, 0); X.save(); ell(fx, my + 4, 15, 4 + 11 * m); X.clip(); rr(fx - 15, my - 9 + 1, 30, 6, 2); X.fillStyle = '#f4ecdc'; X.fill(); X.restore(); ell(fx, my + 4, 15, 4 + 11 * m); ink(4); }
    else { X.beginPath(); X.moveTo(fx - 16, my + 2); X.quadraticCurveTo(fx, my - 4 - (o.smirk || 0) * 4, fx + 16, my + 2 - (o.smirk || 0) * 6); ink(4.5); }
    const gb = my + 10 + 11 * m;
    P([[fx - 22, gb - 4], [fx + 22, gb - 4], [fx + 16, -316], [fx + 6, -300], [fx - 6, -300], [fx - 16, -316]]); paper('#1c1714', 0, 0.4);
    P([[fx - 6, my - 12], [fx - 22, my - 2], [fx - 24, my + 12], [fx - 18, my + 2]]); X.fillStyle = INK; X.fill();
    P([[fx + 6, my - 12], [fx + 22, my - 2], [fx + 24, my + 12], [fx + 18, my + 2]]); X.fill();
    X.restore();
  };
  // shoulder pad? none in Sparta: plain shoulders. Arms behind/in front: the resting arm first, the head, then a raised arm.
  const drawArm = k => { const tgt = k < 0 ? o.L : o.R; if (!tgt) return; hands[k] = arm(sh[k < 0 ? 0 : 1][0], sh[k < 0 ? 0 : 1][1], tgt, k, skin, t, k > 0 ? (o.kickR || 1) : 1); };
  drawArm(order[0]); drawHead(); drawArm(order[1]);
  X.restore(); X.restore();
  return hands;
}
