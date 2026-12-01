// c8_gates (tartarus_gate), script v2.1: "There was no way out. A fence of bronze ran round it, and night wound round it three times,
// like a collar. Above it, out of reach, were the very roots of the land and the sea. Poseidon fitted it with bronze gates, and a wall
// closed it in on every side." (Hesiod, Theogony 726-733: round Tartarus runs a fence of bronze; night is poured round it in three rows
// like a collar round its neck; above it grow the roots of the earth and the barren sea; the Titans are hidden there under misty gloom;
// they cannot get out, for Poseidon set bronze gates on it, and a wall runs all round it on every side.)
// Round 2 (30 Nov), rebuilt on the v2.1 block. The five chained Titans of c8_chains / c8_anvil (Iapetus, Coeus, Crius, Hyperion and
// Kronos, crowned, no armour, cast robes, the same cuffs and long chains; c8_chains' drawing called typeof-guarded) are at the bottom
// of the pit. Views: climb (medium, the pit's inner wall in three-quarter: Iapetus claws up hand over hand, slaps a hand over the rim
// on "no way out", lifts his face to the bronze bars, sags on "out", and his fingers slip just before the cut) | fence (wide,
// tartarus_gate before night, gates and wall: Iapetus slides down the far inner wall into the black on "A fence of bronze", his arms
// go slack, dust puffs up from the dark; a light runs once round the bronze on "ran round it") | collar (high angle, own set: down into
// the pit to its floor, the bronze anvil and the five kneeling Titans; three starry bands of night coil round the fence one by one on
// "night", "round it", "three times"; the Titans look up; on "collar" the bands snap tight, the bars bend in, four Titans flinch,
// Kronos only glares) | roots (low angle, own set: Hyperion hangs at the pit's lip between the huge bars and stretches one hand up on
// "out of reach"; the camera tilts up to the roots of the land (brown) and the sea (teal, dripping) hanging far above; his hand falls;
// a drop lands by his hand and he blinks) | gates (medium, own gatehouse on tartarus_gate: Poseidon's shoulder against the right
// bronze door, pushing it shut toward the left door; through the narrowing gap Kronos glares up from below the sill, hands on it;
// Poseidon heaves on "bronze" and holds his eye; tag POSEIDON) | wall (wide: the doors boom shut, dust; the stone wall rises from the
// gatehouse both ways round and meets at the back on "side"; Poseidon straightens and gives one small nod; CraneUp).
// Layout as the pilot c4_first: 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, 5 SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c8g_t = null;
function c8g_T() {
  if (c8g_t) return c8g_t;
  const sh = TL.shots.find(s => s.id === 'c8_gates'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, there: w('There was'), noway: w('no way out'), out: w('way out'), fence: w('A fence'), bronze: w('bronze ran'),
    ran: w('ran round'), it1: w('round it and'), night: w('night wound'), wound: w('wound round'), round2: w('round it three'), three: w('three times'),
    like: w('like a collar'), collar: w('collar'), above: w('Above it'), reach: w('out of reach'), very: w('the very roots'), roots: w('roots of the land'),
    land: w('land and'), sea: w('sea'), pos: w('Poseidon fitted'), bronze2: w('bronze gates'), gates: w('gates and'), wall: w('a wall'),
    closed: w('closed it'), every: w('on every side'), side: w('side') };
  T.out += 0.2;                                                     // "out" itself (the phrase lands on "way")
  for (const n of ['climb', 'fence', 'collar', 'roots', 'gates', 'wall']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  // [climb]: hand over hand, the grab on "no way out", up to the bars, despair on "out", the slip just before the cut
  T.grab = T.noway + 0.04; T.lift = T.grab + 0.12; T.sag = T.out + 0.02; T.slip = T.fence - 0.2;
  // [fence]: the slide down into the black, the landing puff, the light running round the bronze
  T.thud = T.slip + 0.95; T.glint0 = T.bronze + 0.05; T.glint1 = T.it1 + 0.2;
  // [collar]: three bands coil (one on each phrase), the collar pulls tight; the Titans look up, four of them flinch
  T.band = [T.night + 0.02, T.round2 + 0.02, T.three + 0.02]; T.bandD = 0.62; T.tight = T.collar + 0.06; T.lookUp = T.night + 0.15;
  // [roots]: the reach, the tilt up, the hand falls, the drop
  T.stretch = T.reach + 0.04; T.tilt0 = T.very - 0.35; T.tilt1 = T.roots + 0.25; T.sway = T.land - 0.02; T.fall = T.land + 0.12;
  T.drop0 = T.sea + 0.02; T.splash = T.drop0 + 0.36;
  // [gates]: shoulder set, the push, the heave on "bronze", Kronos's growl on "gates", the tag
  T.set = T.pos + 0.1; T.heave = T.bronze2 + 0.04; T.growl = T.gates + 0.02; T.tag0 = T.pos + 0.12; T.tag1 = T.e_gates - 0.3;
  // [wall]: the slam, the wall rising both ways round to the back, the ends meeting on "side", the nod
  T.slam = T.wall + 0.02; T.wb0 = T.wall + 0.12; T.meet = T.side + 0.04; T.wb1 = T.wb0 + (T.meet - T.wb0) / 0.9; T.nod = T.side + 0.08;
  return (c8g_t = T);
}

// ---------- 2. the world ----------
const c8g_k = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
const c8g_lin = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], clamp((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
const c8g_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c8g_brow = (flip, v) => (flip ? v : -v);                     // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c8g_rot = (p, x, y, a) => { const c = Math.cos(a), s = Math.sin(a), dx = p[0] - x, dy = p[1] - y; return [x + dx * c - dy * s, y + dx * s + dy * c]; };
// the arm vector (in arm lengths, as god() takes it) that puts a hand at (tx, ty), in the figure's own frame
function c8g_armTo(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// the same for a figure leaning by angle a about its feet (x, y): the world target is turned into the figure's frame first
function c8g_armLean(x, y, s, side, a, tx, ty, drop = 0) { const [lx, ly] = c8g_rot([tx, ty], x, y, -a); return c8g_armTo(x, y, s, side, lx, ly, drop); }
// draw a figure leaning by a about its feet; returns god()'s result with head and hands in world px
function c8g_lean(x, y, a, fn) { X.save(); X.translate(x, y); X.rotate(a); X.translate(-x, -y); const g = fn(); X.restore();
  return { ...g, head: c8g_rot(g.head, x, y, a), hands: g.hands.map(h => c8g_rot(h, x, y, a)), mouth: c8g_rot(g.mouth, x, y, a) }; }
const C8G_BRONZE = '#8a6430', C8G_BRONZE_L = '#c09048', C8G_BRONZE_D = '#3a2810';

// --- c8_chains' cuffs and chains (the same iron), called typeof-guarded; copies as fallback ---
function c8g_cuffCopy(x, y, s, open = 0) {
  for (const k of [-1, 1]) { X.save(); X.translate(x, y); X.rotate(k * open * 0.9); X.beginPath(); X.ellipse(0, 0, 21 * s, 15 * s, 0, k < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, k < 0 ? Math.PI * 1.5 : Math.PI * 0.5);
    X.lineWidth = 12 * s; X.strokeStyle = '#1c1c24'; X.stroke(); X.lineWidth = 8 * s; X.strokeStyle = '#4a4a58'; X.stroke(); X.restore(); }
  X.save(); X.beginPath(); X.ellipse(x, y, 21 * s, 15 * s, 0, Math.PI * 1.1, Math.PI * 1.5); X.lineWidth = 3 * s; X.strokeStyle = 'rgba(230,230,240,.55)'; X.stroke(); X.restore();
}
function c8g_chainCopy(x1, y1, x2, y2, sag, s = 0.5, col = '#5c5c66') {
  const L = Math.hypot(x2 - x1, y2 - y1) + sag, n = Math.max(2, Math.round(L / (22 * s))); X.save();
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + 4 * sag * u * (1 - u), du = 0.01, nx = lerp(x1, x2, u + du) - cx, ny = lerp(y1, y2, u + du) + 4 * sag * (u + du) * (1 - u - du) - cy;
    ell(cx, cy, 13 * s, 7.5 * s, Math.atan2(ny, nx) + (i % 2 ? Math.PI / 2 : 0)); X.lineWidth = 9 * s; X.strokeStyle = '#1c1c24'; X.stroke(); X.lineWidth = 5.5 * s; X.strokeStyle = col; X.stroke(); }
  X.restore();
}
function c8g_cuff(x, y, s, open = 0) { (typeof c8c_cuff === 'function' ? c8c_cuff : c8g_cuffCopy)(x, y, s, open); }
function c8g_chain(x1, y1, x2, y2, sag, s = 0.5, col) { (typeof c8c_chain === 'function' ? c8c_chain : c8g_chainCopy)(x1, y1, x2, y2, sag, s, col); }
// both wrists cuffed, the short chain between them, and the long chain hanging from one wrist (k: 0 left, 1 right) down to (ex, ey)
function c8g_irons(g, s, o = {}) {
  const [a, b] = g.hands; c8g_chain(a[0], a[1] + 3 * s, b[0], b[1] + 3 * s, o.sag ?? 14, s);
  if (o.hang) for (const [k, ex, ey, sag] of o.hang) { const h = g.hands[k]; c8g_chain(h[0], h[1] + 4 * s, ex, ey, sag ?? 10, s); }
  c8g_cuff(a[0] + 4 * s, a[1] + 2 * s, s); c8g_cuff(b[0] - 4 * s, b[1] + 2 * s, s);
}
// a name tag in the shared style (c2_cyclopes' c2c_tag: the box where it is told, the line from the box's nearest edge to the head)
function c8g_tagCopy(t, g, t0, t1, text, cx, cy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(cx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(cy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}
function c8g_tag(t, g, t0, t1, text, cx, cy) { (typeof c2c_tag === 'function' ? c2c_tag : c8g_tagCopy)(t, g, t0, t1, text, cx, cy); }

// --- shared bits of the prison ---
// one bronze stake (base x, y, height h, width k), its point lit by g 0..1 (a running glint)
function c8g_stake(x, y, x2, y2, w, g = 0) {
  line(x, y, x2, y2, w * 1.6, C8G_BRONZE_D); line(x, y, x2, y2, w, mixHex(C8G_BRONZE, '#ffe2a0', g));
  const a = Math.atan2(y2 - y, x2 - x), nx = -Math.sin(a), ny = Math.cos(a), L = w * 2.6;
  P([[x2 + nx * w, y2 + ny * w], [x2 + Math.cos(a) * L, y2 + Math.sin(a) * L], [x2 - nx * w, y2 - ny * w]]); X.fillStyle = mixHex(C8G_BRONZE_L, '#fff2c8', g); X.fill(); X.lineWidth = Math.max(1.5, w * 0.22); X.strokeStyle = C8G_BRONZE_D; X.stroke();
  line(x + nx * w * 0.3, y + ny * w * 0.3, x2 + nx * w * 0.3, y2 + ny * w * 0.3, Math.max(1, w * 0.18), 'rgba(255,226,160,.35)');
}
// grit falling from far above (life): n specks between x0..x1, y0..y1
function c8g_grit(t, n, x0, x1, y0, y1, a = 0.5, seed = 5) {
  for (let i = 0; i < n; i++) { const P0 = 1.6 + rnd(i * 3 + seed) * 1.4, ph = ((t + rnd(i * 7 + seed) * P0) % P0) / P0, x = x0 + rnd(i * 5.3 + seed) * (x1 - x0) + Math.sin(ph * 6 + i) * 4, y = y0 + ph * ph * (y1 - y0);
    circ(x, y, 1.6 + 1.6 * rnd(i * 9 + seed)); X.fillStyle = `rgba(160,146,128,${a * Math.sin(ph * Math.PI)})`; X.fill(); }
}
// a shower of grit from a point (a hand scraping the rim): starts at t0, falls for d s
function c8g_shower(t, x, y, t0, n = 14, spread = 40, d = 1.1, s = 1) {
  const u = t - t0; if (u < 0 || u > d) return;
  for (let i = 0; i < n; i++) { const st = rnd(i * 3.1) * 0.35, v = u - st; if (v < 0) continue; const px = x + (rnd(i * 5.7) - 0.5) * spread * s + (rnd(i * 2.2) - 0.5) * 30 * v * s, py = y + (40 * v + 420 * v * v) * s;
    ell(px, py, (2 + 3 * rnd(i)) * s, (2 + 2 * rnd(i * 2)) * s, rnd(i) * 3); X.fillStyle = `rgba(150,130,104,${0.9 * (1 - v / (d - st))})`; X.fill(); }
}
// murk curling up out of the dark (life)
function c8g_murk(t, x0, x1, yb, h, a = 0.18, seed = 3, s = 1) {
  const tt = twos(t);
  for (let i = 0; i < 9; i++) { const ph = (tt * 0.07 + rnd(i * 3 + seed)) % 1, x = x0 + rnd(i * 5 + seed) * (x1 - x0) + Math.sin(ph * 4 + i) * 40 * s, y = yb - ph * h;
    X.save(); X.globalAlpha = a * Math.sin(ph * Math.PI); X.strokeStyle = '#8a8296'; X.lineWidth = 6 * s; X.beginPath(); X.ellipse(x, y, (70 + 60 * ph) * s, (16 + 10 * ph) * s, Math.sin(i + ph * 3) * 0.3, 0.3, Math.PI * 1.7); X.stroke();
    X.fillStyle = 'rgba(60,56,70,.5)'; ell(x, y + 4 * s, (60 + 50 * ph) * s, (12 + 8 * ph) * s); X.fill(); X.restore(); }
}
// one hanging root (as tartarus_gate's tgRoot): from (x0, y0), length L, thickness w; sea: teal, kelp leaves, swaying in the water; returns the tip
function c8g_root(tt, x0, y0, L, i, sea, w = 1, sway = 1) {
  const pts = [];
  for (let k = 0; k <= 10; k++) { const u = k / 10, sw = (sea ? Math.sin(u * 5 + tt * 1.3 + i) * 16 * u : Math.sin(tt * 0.7 + i * 1.3) * 7 * u * u) * sway * w;
    pts.push([x0 + Math.sin(u * 3 + i) * 18 * u * w + sw, y0 + L * u]); }
  const w0 = (sea ? 12 : 17) * w, col = sea ? '#2a6a62' : '#5a3e28', ink = sea ? '#123a36' : '#2a1c12';
  for (const [lw, c] of [[1.4, ink], [1, col]]) for (let k = 0; k < 10; k++) line(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], (w0 * (1 - k / 11) + 2 * w) * lw + (lw > 1 ? 3 * w : 0), c);
  if (!sea) for (const [k, s] of [[4, -1], [6, 1]]) { const [bx, by] = pts[k]; line(bx, by, bx + s * 34 * w * (0.6 + rnd(i * 3 + k)), by + (40 + 30 * rnd(i + k)) * w, 4 * w, col); }
  else for (const k of [3, 6]) { const [bx, by] = pts[k]; ell(bx + (k % 2 ? 12 : -12) * w, by + 6 * w, 14 * w, 6 * w, (k % 2 ? 0.5 : -0.5) + Math.sin(tt + i) * 0.2); X.fillStyle = '#3a8a78'; X.fill(); }
  return pts[10];
}
// a drop hanging at a root tip, then falling to yEnd (period P0): draws it; returns the landing time phase info
function c8g_drip(t, tx, ty, yEnd, i, P0 = 2.2, sc = 1) {
  const ph = ((t + rnd(i * 7) * P0) % P0) / P0;
  if (ph < 0.4) { const g = ph / 0.4; ell(tx, ty + 4 * sc, (3 + 5 * g) * sc, (4 + 7 * g) * sc); X.fillStyle = '#8ad0dc'; X.fill(); return; }
  const ft = (ph - 0.4) * P0, y = ty + 6 * sc + 900 * ft * ft * sc;
  if (y < yEnd) { ell(tx, y, 4 * sc, 9 * sc); X.fillStyle = 'rgba(138,208,220,.85)'; X.fill(); }
  else { const d = (y - yEnd) / (900 * sc); if (d < 0.12) { X.save(); X.globalAlpha = 1 - d / 0.12; X.strokeStyle = '#8ad0dc'; X.lineWidth = 2 * sc; ell(tx, yEnd, (6 + 60 * d) * sc, (2 + 14 * d) * sc); X.stroke(); X.restore(); } }
}

// ---------- 2a. [climb]: the pit's inner wall in three-quarter, the rim and its bronze stakes above ----------
const C8G_RIM = 392;                                                // the rim's top (the wall's edge) in the climb set
const c8g_wx = y => lerp(772, 888, ease((y - 430) / 260)) + 8 * Math.sin(y * 0.031);   // the wall face's right edge at y (it bulges out lower down)
const C8G_IAP = { x: 834, y: 648, s: 0.62 };                        // Iapetus on the ledge (feet), facing LEFT, at the grab
function c8g_climbSet(t) {
  const tt = twos(t);
  { const g = X.createLinearGradient(0, -200, 0, 1250); g.addColorStop(0, '#0c0b0d'); g.addColorStop(0.35, '#15120f'); g.addColorStop(1, '#030303'); X.fillStyle = g; X.fillRect(-600, -400, 3200, 1900); }
  // far above: the roots of the land and the sea, dim, swaying (out of reach)
  X.save(); X.globalAlpha = 0.45; for (let i = 0; i < 9; i++) c8g_root(tt, -80 + i * 150 + rnd(i) * 40, -260, 220 + 90 * rnd(i * 3), i + 40, i > 5, 0.8); X.restore();
  // across the pit (right): the far inner wall, dim, its rim and small stakes
  { const fy = 300; X.fillStyle = '#1b1814'; P([[1180, fy], [2400, fy - 30], [2400, 1400], [1180, 1400]]); X.fill();
    const g = X.createLinearGradient(0, fy, 0, 1100); g.addColorStop(0, 'rgba(70,62,52,.5)'); g.addColorStop(1, 'rgba(3,3,3,1)'); X.fillStyle = g; X.fillRect(1180, fy - 30, 1300, 1400);
    for (let i = 0; i < 9; i++) { const y = fy + 60 + i * 95; X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 4; X.beginPath(); for (let x = 1180; x <= 2400; x += 60) X.lineTo(x, y + Math.sin(x * 0.01 + i) * 10 - (x - 1180) * 0.025); X.stroke(); }
    for (let i = 0; i < 14; i++) { const x = 1200 + i * 66, y = fy - (x - 1180) * 0.025; c8g_stake(x, y, x, y - 92, 5); }
    for (const f of [0.3, 0.82]) { line(1180, fy - 92 * f, 2400, fy - 30 - 92 * f, 6, C8G_BRONZE_D); line(1180, fy - 92 * f, 2400, fy - 30 - 92 * f, 3, '#a87c3c'); } }
  c8g_murk(t, 900, 1900, 1200, 520, 0.2, 7);
  // the near wall face (left), lit from the hall above, darkening down into the pit
  const pts = [[-600, C8G_RIM + 6]]; for (let x = -600; x <= 772; x += 40) pts.push([x, C8G_RIM + 4 * Math.sin(x * 0.02)]);
  for (let y = C8G_RIM; y <= 1300; y += 20) pts.push([c8g_wx(y), y]); pts.push([-600, 1300]);
  P(pts); { const g = X.createLinearGradient(0, C8G_RIM, 0, 1250); g.addColorStop(0, '#4a4136'); g.addColorStop(0.35, '#2e2822'); g.addColorStop(1, '#0a0908'); X.fillStyle = g; X.fill(); }
  X.save(); P(pts); X.clip();
  for (let i = 0; i < 12; i++) { const y = C8G_RIM + 40 + i * 72; X.strokeStyle = `rgba(0,0,0,${0.3 + 0.15 * rnd(i)})`; X.lineWidth = 5; X.beginPath(); for (let x = -600; x <= 900; x += 50) X.lineTo(x, y + Math.sin(x * 0.012 + i) * 14); X.stroke(); }   // strata
  for (let i = 0; i < 10; i++) { let x = rnd(i * 4.3) * 860 - 100, y = C8G_RIM + 30 + rnd(i * 2.9) * 700; X.strokeStyle = 'rgba(10,8,6,.75)'; X.lineWidth = 4; X.beginPath(); X.moveTo(x, y);   // cracks
    for (let k = 0; k < 4; k++) { x += (rnd(i * 9 + k) - 0.5) * 70; y += 30 + 40 * rnd(i + k); X.lineTo(x, y); } X.stroke(); }
  for (let i = 0; i < 26; i++) { const x = rnd(i * 3.7) * 880 - 120, y = C8G_RIM + 50 + rnd(i * 5.9) * 760; ell(x, y, 14 + 18 * rnd(i), 7 + 6 * rnd(i * 2)); X.fillStyle = 'rgba(90,78,64,.4)'; X.fill(); line(x - 12, y + 6, x + 12, y + 6, 2, 'rgba(0,0,0,.4)'); }   // knobs of rock
  { const g = X.createLinearGradient(640, 0, 900, 0); g.addColorStop(0, 'rgba(255,230,190,0)'); g.addColorStop(1, 'rgba(255,230,190,.08)'); X.fillStyle = g; X.fillRect(600, C8G_RIM, 320, 900); }   // the edge catches a little light
  X.restore();
  P(pts.slice(-Math.round((1300 - C8G_RIM) / 20) - 2, -1), false); X.lineWidth = 5; X.strokeStyle = '#120f0c'; X.stroke();
  // the ledge Iapetus stands on
  P([[700, C8G_IAP.y - 6], [904, C8G_IAP.y - 10], [912, C8G_IAP.y + 8], [880, C8G_IAP.y + 26], [700, C8G_IAP.y + 22]]); X.fillStyle = '#3e362d'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#120f0c'; X.stroke();
  line(706, C8G_IAP.y - 5, 898, C8G_IAP.y - 9, 3, 'rgba(150,134,110,.5)');
  // the rim: a rounded lip along the top of the wall, and the bronze stakes standing on it (the fence goes up out of the light)
  X.lineCap = 'round'; line(-600, C8G_RIM + 2, 778, C8G_RIM + 2, 16, '#2a2520'); line(-600, C8G_RIM - 4, 778, C8G_RIM - 4, 5, '#6a5e50');
  for (const f of [0.3, 0.82]) { const y = C8G_RIM - 280 * f; line(-600, y + 8, 790, y, 12, C8G_BRONZE_D); line(-600, y + 8, 790, y, 6, '#a87c3c'); }
  for (let i = 0; i < 8; i++) { const x = 774 - i * 112; c8g_stake(x, C8G_RIM - 2, x - 6, C8G_RIM - 280, 10); }
  c8g_grit(t, 16, -100, 1500, -100, 1150, 0.5, 11);
  dust(t, 20, 'rgba(150,140,125,.3)', -200, 0, 2200, 1100, 10, 61);
}
// Iapetus at t ([climb] and the first moment of [fence]): his offset below the grab position, hand targets and face
function c8g_iap(t) {
  const T = c8g_T(), R = C8G_RIM;
  const up = [[T.v_climb, 150], [T.v_climb + 0.35, 108], [T.v_climb + 0.5, 108], [T.grab - 0.06, 18], [T.grab + 0.06, 0], [T.lift, 0], [T.sag - 0.04, -30], [T.sag + 0.3, -18]];
  let dy = c8g_k(t, up); const slip = easeIn((t - T.slip) / 0.34) * 1.0, fall = t > T.slip ? 70 * slip + 900 * Math.max(0, t - T.slip - 0.2) ** 2 : 0; dy += fall;
  const ph = (t - T.v_climb) / 0.28, alt = Math.floor(ph) % 2;                       // hand over hand while climbing
  const hi = [748, R + 22], lo = [758, R + 150], rim = [748, R + 2];
  let Lt, Rt;
  if (t < T.grab - 0.05) { Lt = alt ? [hi[0], hi[1] + dy * 0.2 + 40] : [lo[0], lo[1] + dy * 0.6]; Rt = alt ? [lo[0] + 6, lo[1] + dy * 0.6 + 10] : [hi[0] + 6, hi[1] + dy * 0.2 + 50]; }
  else { Lt = [rim[0], rim[1] + (t > T.slip ? 60 * slip : 0)]; Rt = [760, R + 132 + Math.max(0, dy) * 0.4]; }
  const sag = ease((t - T.sag) / 0.3), slipF = t > T.slip;
  const face = t < T.grab ? { eyes: 'open', brow: 1.0, mouth: 'frown', lookUp: 0.8, tilt: -0.28 }
    : t < T.grab + 0.24 ? { eyes: 'closed', brow: 1.1, mouth: 'yell', lookUp: 0.8, tilt: -0.3 }
    : t < T.sag ? { eyes: 'open', brow: 0.4, mouth: 'flat', lookUp: 1, tilt: -0.42 }
    : !slipF ? { eyes: 'half', brow: lerp(0.4, -0.9, sag), mouth: 'frown', lookUp: lerp(1, 0.6, sag), tilt: lerp(-0.42, -0.15, sag) }
    : { eyes: 'big', brow: -1, mouth: 'O', lookUp: 1, tilt: -0.3 };
  return { dy, Lt, Rt, face, slip, fall };
}
function c8g_drawIapClimb(t) {
  const st = c8g_iap(t), m = C8G_IAP, x = m.x + (st.fall > 0 ? 6 * st.slip : 0), y = m.y + st.dy, s = m.s;
  const L = c8g_armTo(x, y, s, -1, st.Lt[0], st.Lt[1]), R = c8g_armTo(x, y, s, 1, st.Rt[0], st.Rt[1]);
  const g = TITAN(4, { t, x, y, s, flip: true, L, R, eyes: st.face.eyes, brow: c8g_brow(true, st.face.brow), mouth: st.face.mouth, lookUp: st.face.lookUp, tilt: st.face.tilt, look: -0.4, blink: st.face.eyes === 'open' ? false : undefined, seed: 801 });
  c8g_irons(g, s * 0.8, { sag: 18, hang: [[0, 700, 1300, 30], [1, 860, 1300, 24]] });
  // fingers curled over the rim's edge while he holds it
  const T = c8g_T();
  if (t > T.grab - 0.02 && st.slip < 0.6) { const [hx, hy] = g.hands[0]; for (let i = 0; i < 3; i++) { ell(hx - 10 + i * 7, hy - 9 - st.slip * 10, 4.5, 7, -0.2); X.fillStyle = '#e0b48c'; X.fill(); X.lineWidth = 2; X.strokeStyle = shade('#e0b48c', 0.55); X.stroke(); } }
  c8g_shower(t, 748, C8G_RIM + 4, T.grab, 10, 30, 1.0);              // grit knocked off as his hand lands on the rim
  c8g_shower(t, 748, C8G_RIM + 8, T.slip, 18, 50, 1.3);              // and as his fingers scrape off it
  for (let i = 0; i < 3; i++) c8g_shower(t, 790 + i * 30, 470 + i * 80, T.v_climb + 0.1 + i * 0.4, 5, 20, 0.8, 0.8);   // pebbles kicked loose as he climbs
  return g;
}

// ---------- 2b. [fence]: Iapetus sliding down the far inner wall of the wide (inside the pit hook) ----------
function c8g_pitSlide(t) {
  const T = c8g_T(), d = t - T.v_fence; if (d > 1.6) return;
  const x = 900, rim = TG_FAR_Y(x), s = 0.3, fall = 10 + 900 * Math.max(0, t - T.slip - 0.05) ** 2 + 60 * clamp((t - T.slip) / 0.3);
  const y = rim + 14 + 290 * s + fall, tired = ease((t - T.v_fence - 0.3) / 0.3);
  const shY = y - 290 * s, armUp = lerp(-1.05, -0.5, tired);
  const g = TITAN(4, { t, x, y, s, flip: true, L: [0.12, armUp], R: [-0.05, armUp + 0.08], eyes: tired > 0.5 ? 'half' : 'big', mouth: tired > 0.5 ? 'frown' : 'O', brow: c8g_brow(true, -0.9), lookUp: 1, tilt: lerp(-0.3, 0.1, tired), dim: 0.25, blink: false, seed: 802 });
  for (const [k, ex] of [[0, 870], [1, 940]]) { const h = g.hands[k]; c8g_chain(h[0], h[1], ex, h[1] + 260, 10, 0.3); }
  c8g_shower(t, x - 10, rim + 6, T.slip - 0.05, 14, 40, 1.2, 0.6);
  for (let i = 0; i < 6; i++) { const ph = clamp((t - T.slip) / 0.9 - i * 0.08); if (ph <= 0 || ph >= 1) continue; ell(x + (rnd(i) - 0.5) * 50, rim + 20 + ph * 140, 4, 3); X.fillStyle = `rgba(140,120,96,${1 - ph})`; X.fill(); }   // grit streaming down after him
  void shY;
}
// the dust that puffs up out of the black where he lands
function c8g_landPuff(t) {
  const T = c8g_T(), d = t - T.thud; if (d < 0 || d > 1.2) return;
  for (let i = 0; i < 9; i++) { const x = 900 + (rnd(i * 3) - 0.5) * 220 * (0.5 + d), y = TG.pit.y - 10 - d * (60 + 60 * rnd(i)); ell(x, y, 40 + 60 * d, 12 + 14 * d); X.fillStyle = `rgba(120,110,96,${0.35 * (1 - d / 1.2)})`; X.fill(); }
}
// the light running once round the bronze on "ran round it" (tartarus_gate's glint option)
function c8g_glint(t) { const T = c8g_T(); return t < T.glint0 || t > T.glint1 ? null : Math.PI / 2 + Math.PI * 2 * ease((t - T.glint0) / (T.glint1 - T.glint0)); }

// ---------- 2c. [collar]: the pit seen from high above: its floor far below, the anvil, the five Titans, the three bands of night ----------
const C8G_HR = { x: 960, y: 520, rx: 640, ry: 318 };               // the rim (high angle)
const C8G_HF = { x: 960, y: 618, rx: 300, ry: 152 };               // the floor of Tartarus, far below
const C8G_POST = 82;                                               // the stakes' height in this view
// the five on the floor, kneeling round the anvil (c8_anvil's [floor]): who, x, y (knees), facing; back to front
const C8G_FLOOR = [{ id: 'crius', i: 2, x: 1102, y: 627, flip: true }, { id: 'coeus', i: 1, x: 827, y: 633, flip: false },
  { id: 'iapetus', i: 4, x: 762, y: 667, flip: false }, { id: 'hyperion', i: 3, x: 1184, y: 673, flip: true }, { id: 'kronos', i: 'K', x: 1057, y: 706, flip: true }];   // c8_anvil's C8A_TI round the anvil, scaled into this floor (x 0.5, y 0.33)
const C8G_LOOP = ['kronos', 'iapetus', 'coeus', 'crius', 'hyperion'];   // c8_anvil's long chain, ring to ring
function c8g_ringOf(m) { return [m.x + (m.flip ? -1 : 1) * 118 * 0.165, m.y + 4]; }
const C8G_ANVIL = { x: 962, y: 600 };
function c8g_bandProg(t, k) { const T = c8g_T(); return clamp((t - T.band[k]) / T.bandD); }
function c8g_tight(t) { const d = t - c8g_T().tight; return d <= 0 ? 0 : ease(d / 0.22) + 0.35 * Math.exp(-7 * d) * Math.sin(16 * d); }
function c8g_rimP(a, k = 1) { const r = C8G_HR; return [r.x + Math.cos(a) * r.rx * k, r.y + Math.sin(a) * r.ry * k]; }
function c8g_highPosts(t, side, tight) {
  const N = 64, list = [];
  for (let i = 0; i < N; i++) { const a = (i + 0.5) / N * Math.PI * 2; if ((Math.sin(a) > 0 ? 1 : -1) !== side) continue; const [x, y] = c8g_rimP(a); list.push([a, x, y]); }
  list.sort((m, n) => m[2] - n[2]);
  const k = h => lerp(0.82, 1, h);
  for (const f of [0.28, 0.8]) for (const [lw, c] of [[7, C8G_BRONZE_D], [3.5, '#a87c3c']]) { X.lineWidth = lw; X.strokeStyle = c; X.beginPath();
    for (let j = 0; j <= 60; j++) { const a = side > 0 ? j / 60 * Math.PI : Math.PI + j / 60 * Math.PI, [x, y] = c8g_rimP(a), kk = k((Math.sin(a) + 1) / 2), [ix, iy] = [C8G_HR.x - x, C8G_HR.y - y];
      const bx = x + ix * 0.03 * tight * f, by = y - C8G_POST * f * kk + iy * 0.03 * tight * f; j ? X.lineTo(bx, by) : X.moveTo(bx, by); } X.stroke(); }
  for (const [a, x, y] of list) { const kk = k((Math.sin(a) + 1) / 2), ix = C8G_HR.x - x, iy = C8G_HR.y - y; c8g_stake(x, y, x + ix * 0.03 * tight, y - C8G_POST * kk + iy * 0.03 * tight, 6.5 * kk); }
}
// night: three starry bands round the outside of the fence, each coiling once round (pr 0..1) and pulling tight together
function c8g_bands(t, side, tight) {
  for (let k = 0; k < 3; k++) { const pr = c8g_bandProg(t, k); if (pr <= 0) continue;
    const kk = 1.075 - 0.05 * tight, lift = 10 + k * 36, a0 = Math.PI / 2 + 0.5 + k * 0.9, a1 = a0 + Math.PI * 2 * pr, n = 150;
    const at = a => { const [x, y] = c8g_rimP(a, kk); return [x, y - lift * lerp(0.82, 1, (Math.sin(a) + 1) / 2) + Math.sin(a * 3 + t * 0.9 + k) * 3]; };
    for (const [ex, c] of [[7, '#05070f'], [0, '#1a2350']]) for (let j = 0; j < n; j++) { const a = lerp(a0, a1, j / n), b = lerp(a0, a1, (j + 1) / n);
      if ((Math.sin((a + b) / 2) > 0 ? 1 : -1) !== side) continue; const w = 21 * (pr < 1 ? Math.min(1, (a1 - b) / 0.4 + 0.35) : 1) + ex, [x1, y1] = at(a), [x2, y2] = at(b); line(x1, y1, x2, y2, w, c); }
    for (let j = 0; j < n; j += 2) { const a = lerp(a0, a1, j / n), b = lerp(a0, a1, (j + 2) / n); if ((Math.sin((a + b) / 2) > 0 ? 1 : -1) !== side) continue; const [x1, y1] = at(a), [x2, y2] = at(b); line(x1, y1 - 3.5, x2, y2 - 3.5, 2.5, '#34448a'); }
    for (let s2 = 0; s2 < 64; s2++) { const a = a0 + ((s2 / 64 + t * 0.025 * (k % 2 ? -1 : 1) + 3) % 1) * (a1 - a0); if ((Math.sin(a) > 0 ? 1 : -1) !== side) continue;   // the stars in the band turn slowly
      const [x, y] = at(a); circ(x + (rnd(s2 + k * 40) - 0.5) * 6, y + (rnd(s2 * 3 + k) - 0.5) * 9, 2.8); X.fillStyle = `rgba(225,232,255,${0.5 + 0.45 * Math.sin(t * 3 + s2 * 1.7)})`; X.fill(); }
    if (pr < 1 && (Math.sin(a1) > 0 ? 1 : -1) === side) { const [x, y] = at(a1); const g = X.createRadialGradient(x, y, 2, x, y, 34); g.addColorStop(0, 'rgba(200,214,255,.75)'); g.addColorStop(1, 'rgba(120,140,220,0)'); X.fillStyle = g; X.fillRect(x - 34, y - 34, 68, 68); }   // the band's coiling head
  }
}
// one Titan on the floor at t: { x, y, flip, look up, flinch }
function c8g_floorTitan(t, m, j) {
  const T = c8g_T(), kr = m.i === 'K', tired = m.id === 'iapetus';
  const up = ease((t - T.lookUp - j * 0.08 - (tired ? 0.35 : 0)) / 0.35), fl = kr ? 0 : c8g_pulse(t, T.tight + 0.02 + j * 0.03, 0.75), tt = twos(t);
  const s = 0.165, lap = [m.x + (m.flip ? -1 : 1) * 30 * s * 2, m.y - 132 * s];
  let L = c8g_armTo(m.x, m.y, s, -1, lap[0] - 4, lap[1], 62 * s), R = c8g_armTo(m.x, m.y, s, 1, lap[0] + 8, lap[1] + 2, 62 * s);
  if (fl > 0) { const bl = poseOf('block'); L = [lerp(L[0], bl[0], fl), lerp(L[1], bl[1], fl)]; R = [lerp(R[0], -bl[0], fl * 0.8), lerp(R[1], bl[1], fl * 0.8)]; }
  const o = { t, x: m.x + (fl > 0 ? Math.sin(tt * 40) * 1.5 : 0), y: m.y, s, flip: m.flip, pose: 'kneel', L, R, lookUp: lerp(-0.4, 1, up), tilt: lerp(tired ? 0.45 : 0.25, -0.35, up) + 0.3 * fl,
    eyes: fl > 0.3 ? 'closed' : kr ? 'open' : tired ? 'half' : up > 0.5 ? 'big' : 'half', mouth: fl > 0.3 ? 'O' : kr ? 'flat' : 'frown',
    brow: c8g_brow(m.flip, kr ? 1.2 : -0.6), blink: kr && up > 0.5 ? false : undefined, seed: 810 + j, dim: 0.12 };
  const g = kr ? KRONOS({ ...o, crown: 'dark' }) : TITAN(m.i, o);
  const ring = c8g_ringOf(m);                                          // the floor ring in front of his knees, his chain down to it
  ell(ring[0], ring[1], 9, 4); X.lineWidth = 3; X.strokeStyle = '#4e4e56'; X.stroke();
  const [a, b] = g.hands; c8g_chain((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2, ring[0], ring[1], fl > 0.2 ? 0 : 6, 0.18);
  c8g_cuff(a[0], a[1] + 1, s * 0.8); c8g_cuff(b[0], b[1] + 1, s * 0.8);
  return g;
}
function c8g_anvilDraw(x, y, s) { if (typeof c8a_anvil === 'function') return c8a_anvil(x, y, s); ANVIL(x, y, s, 0, '#b0783a', '#4a2c12'); line(x - 80 * s, y - 38 * s, x + 60 * s, y - 38 * s, 4 * s, 'rgba(255,230,170,.6)'); }
function c8g_highSet(t, o = {}) {
  const tt = twos(t), tight = c8g_tight(t), R = C8G_HR, F = C8G_HF;
  // the floor of the hall round the pit (seen from above), stones, murk drifting
  { const g = X.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#120f0d'); g.addColorStop(0.5, '#1e1a16'); g.addColorStop(1, '#2c2620'); X.fillStyle = g; X.fillRect(-600, -400, 3200, 1900); }
  for (let i = 0; i < 70; i++) { const x = -300 + rnd(i * 3.1) * 2500, y = -150 + rnd(i * 5.3) * 1350; if (((x - R.x) / (R.rx + 90)) ** 2 + ((y - R.y) / (R.ry + 70)) ** 2 < 1) continue;
    const s = 0.5 + 0.6 * clamp(y / 1100); ell(x, y, 20 * s, 10 * s); X.fillStyle = '#3e372f'; X.fill(); line(x - 18 * s, y + 6 * s, x + 18 * s, y + 6 * s, 2, 'rgba(0,0,0,.45)'); }
  for (let i = 0; i < 5; i++) { const x = ((rnd(i * 9) * 2600 + tt * (16 + 7 * i)) % 2900) - 500; ell(x, 80 + i * 230, 380, 46); X.fillStyle = 'rgba(110,104,96,.06)'; X.fill(); }
  c8g_bands(t, -1, tight); c8g_highPosts(t, -1, tight);
  // the pit: the far inner wall going down (strata), the floor far below
  ell(R.x, R.y, R.rx, R.ry); { const g = X.createRadialGradient(F.x, F.y, 40, R.x, R.y, R.rx); g.addColorStop(0, '#060505'); g.addColorStop(0.6, '#15120f'); g.addColorStop(1, '#2e2822'); X.fillStyle = g; X.fill(); }
  X.save(); ell(R.x, R.y, R.rx, R.ry); X.clip();
  for (let k = 1; k < 8; k++) { const u = k / 8, cx = lerp(R.x, F.x, u), cy = lerp(R.y, F.y, u), rx = lerp(R.rx, F.rx, u), ry = lerp(R.ry, F.ry, u);
    X.beginPath(); X.ellipse(cx, cy, rx, ry, 0, Math.PI * 1.02, Math.PI * 1.98); X.lineWidth = 4; X.strokeStyle = `rgba(0,0,0,${0.25 + 0.3 * u})`; X.stroke();
    X.beginPath(); X.ellipse(cx, cy - 6, rx, ry, 0, Math.PI * 1.1, Math.PI * 1.9); X.lineWidth = 2; X.strokeStyle = `rgba(110,96,80,${0.25 * (1 - u)})`; X.stroke(); }
  for (let i = 0; i < 16; i++) { const a = Math.PI * (1.05 + 0.9 * rnd(i * 3.3)), u = 0.15 + 0.6 * rnd(i * 7), x = lerp(R.x + Math.cos(a) * R.rx, F.x + Math.cos(a) * F.rx, u), y = lerp(R.y + Math.sin(a) * R.ry, F.y + Math.sin(a) * F.ry, u);   // ledges
    line(x - 16, y, x + 16, y + 2, 4, 'rgba(90,78,64,.5)'); }
  // the floor (c8_anvil's black floor: cracks, iron rings), lit faintly from far above; the anvil in its crater
  ell(F.x, F.y, F.rx, F.ry); X.fillStyle = '#0c0b0a'; X.fill(); X.save(); ell(F.x, F.y, F.rx, F.ry); X.clip();
  { const g = X.createRadialGradient(F.x, F.y - 10, 10, F.x, F.y, F.rx); g.addColorStop(0, 'rgba(76,68,60,.85)'); g.addColorStop(1, 'rgba(20,18,16,0)'); X.fillStyle = g; X.fillRect(F.x - F.rx, F.y - F.ry, F.rx * 2, F.ry * 2); }
  X.strokeStyle = 'rgba(0,0,0,.7)'; X.lineWidth = 3; for (let i = 0; i < 9; i++) { let x = F.x + (rnd(i * 3.7) - 0.5) * F.rx * 1.8, y = F.y + (rnd(i * 9.1) - 0.5) * F.ry * 1.6; X.beginPath(); X.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rnd(i * 13 + k) - 0.5) * 80; y += (rnd(i * 17 + k) - 0.5) * 40; X.lineTo(x, y); } X.stroke(); }
  ell(C8G_ANVIL.x, C8G_ANVIL.y + 8, 62, 18); X.fillStyle = 'rgba(0,0,0,.55)'; X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(110,96,80,.6)'; X.stroke();   // the crater
  { const p = 0.45 + 0.1 * Math.sin(tt * 2), g = X.createRadialGradient(F.x, F.y, 20, F.x, F.y, F.rx); g.addColorStop(0, `rgba(150,40,30,${0.4 * p})`); g.addColorStop(1, 'rgba(150,40,30,0)'); X.fillStyle = g; X.fillRect(F.x - F.rx, F.y - F.ry, F.rx * 2, F.ry * 2); }   // c8_anvil's dull red glow
  for (let i = 0; i < 5; i++) { const cx = F.x + (rnd(i * 3.1) - 0.5) * F.rx * 1.6 + Math.sin(t * 0.6 + i) * 10, cy = F.y + (rnd(i * 5.7) - 0.5) * F.ry * 1.2;   // and its purple murk coils
    X.strokeStyle = `rgba(70,50,90,${0.32 + 0.14 * Math.sin(tt + i)})`; X.lineWidth = 3; X.beginPath(); X.ellipse(cx, cy, 40 + 25 * rnd(i), 9 + 4 * rnd(i * 2), Math.sin(t * 0.3 + i) * 0.3, 0, Math.PI * 1.6); X.stroke(); }
  for (let k = 0; k < C8G_LOOP.length; k++) { const a = c8g_ringOf(C8G_FLOOR.find(m => m.id === C8G_LOOP[k])), b = c8g_ringOf(C8G_FLOOR.find(m => m.id === C8G_LOOP[(k + 1) % C8G_LOOP.length]));
    c8g_chain(a[0], a[1], b[0], b[1], 8, 0.18); }                                   // the long chain lying ring to ring round the anvil
  X.restore();
  c8g_anvilDraw(C8G_ANVIL.x, C8G_ANVIL.y, 0.3);
  const gs = C8G_FLOOR.map((m, j) => c8g_floorTitan(t, m, j));
  c8g_murk(t, 700, 1220, 760, 180, 0.12, 5, 0.6);
  // the near lip of the rim, then the near stakes and the near half of the bands (in front)
  X.lineWidth = 14; X.strokeStyle = '#2a2520'; X.beginPath(); X.ellipse(R.x, R.y, R.rx, R.ry, 0, 0.02, Math.PI - 0.02); X.stroke();
  X.lineWidth = 4; X.strokeStyle = '#5a5046'; X.beginPath(); X.ellipse(R.x, R.y + 7, R.rx, R.ry, 0, 0.08, Math.PI - 0.08); X.stroke();
  c8g_highPosts(t, 1, tight); c8g_bands(t, 1, tight);
  c8g_shower(t, R.x + 120, R.y + R.ry - 30, c8g_T().tight, 16, 400, 1.0, 0.7);        // grit shaken off the rim as the collar bites
  // near the camera: root tips hanging down at the top corners (land left, sea right, dripping into the pit)
  for (let i = 0; i < 4; i++) c8g_root(tt, -60 + i * 120, -260, 300 + 60 * rnd(i * 2), i + 60, false, 1.5, 0.6);
  for (let i = 0; i < 4; i++) { const tip = c8g_root(tt, 1580 + i * 120, -260, 280 + 70 * rnd(i * 3), i + 70, true, 1.5, 0.6);
    const P0 = 2.0 + rnd(i) * 0.8, ph = ((t + rnd(i * 5) * P0) % P0) / P0;
    if (ph < 0.4) { ell(tip[0], tip[1] + 6, 5 + 6 * ph / 0.4, 7 + 9 * ph / 0.4); X.fillStyle = '#8ad0dc'; X.fill(); }
    else { const u = (ph - 0.4) / 0.6, x = lerp(tip[0], R.x + 200, u * u), y = lerp(tip[1] + 10, R.y, u * u); if (u < 0.92) { ell(x, y, 6 * (1 - 0.6 * u), 11 * (1 - 0.6 * u)); X.fillStyle = 'rgba(138,208,220,.85)'; X.fill(); } } }
  c8g_grit(t, 22, -100, 2000, -100, 1150, 0.45, 23);
  dust(t, 26, 'rgba(150,140,125,.3)', -200, 0, 2300, 1100, 10, 67);
  return gs;
}

// ---------- 2d. [roots]: low angle from the near lip: huge bars in front, Hyperion hanging at the lip, the ceiling far above ----------
const C8G_LIP = 1000;                                               // the near lip's top edge
const C8G_HYP = { x: 900, s: 0.7 };
function c8g_ceilY(x) { return 120 + 20 * Math.sin(x * 0.006 + 1.2) + 9 * Math.sin(x * 0.017); }
function c8g_lowTips(t) { const tt = twos(t), sway = 1 + 1.6 * c8g_pulse(t, c8g_T().sway, 1.4), land = [], sea = [];   // the root tips (drawn and returned)
  for (let i = 0; i < 12; i++) { const x0 = -120 + i * 92 + rnd(i * 5) * 40; land.push(c8g_root(tt, x0, c8g_ceilY(x0) - 6, 150 + 150 * rnd(i * 3 + 1), i, false, 1.1, sway)); }
  for (let i = 0; i < 11; i++) { const x0 = 1010 + i * 92 + rnd(i * 7) * 30; sea.push(c8g_root(tt, x0, c8g_ceilY(x0) - 6, 140 + 140 * rnd(i * 4 + 2), i + 20, true, 1.1, 1)); }
  return { land, sea }; }
function c8g_lowSet(t, o = {}) {
  const tt = twos(t), T = c8g_T();
  { const g = X.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0e0d0e'); g.addColorStop(0.7, '#1a1612'); g.addColorStop(1, '#221c16'); X.fillStyle = g; X.fillRect(-600, -400, 3200, 1900); }
  // the ceiling: the land's underside (left, brown strata) and the sea's (right, water rippling), seen from below
  X.fillStyle = '#0f2a33'; X.beginPath(); X.moveTo(900, -600); for (let x = 900; x <= 2600; x += 40) X.lineTo(x, c8g_ceilY(x) - 6); X.lineTo(2600, -600); X.fill();
  for (let k = 0; k < 4; k++) { X.strokeStyle = `rgba(90,170,180,${0.38 - k * 0.07})`; X.lineWidth = 3; X.beginPath();
    for (let x = 900; x <= 2600; x += 30) { const y = c8g_ceilY(x) - 24 - k * 34 + 7 * Math.sin(x * 0.02 + tt * 1.6 + k); x === 900 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke(); }
  X.fillStyle = '#3a2a1e'; X.beginPath(); X.moveTo(-600, -600); for (let x = -600; x <= 960; x += 40) X.lineTo(x, c8g_ceilY(x)); X.lineTo(1010, 60); X.lineTo(985, -60); X.lineTo(1000, -600); X.fill();
  for (let k = 0; k < 4; k++) { X.strokeStyle = k % 2 ? '#4a3626' : '#2e2016'; X.lineWidth = 4; X.beginPath(); for (let x = -600; x <= 960; x += 40) { const y = c8g_ceilY(x) - 22 - k * 30 + 6 * Math.sin(x * 0.01 + k); x === -600 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke(); }
  // the dark hall between, murk and grit; the far rim of the pit and its small stakes across the opening
  c8g_murk(t, -100, 2000, 860, 420, 0.12, 9);
  { const fy = 842; X.fillStyle = '#1e1a15'; P([[-600, fy + 20], [-600, fy - 4], [2600, fy - 4], [2600, fy + 20]]); X.fill();
    for (let i = 0; i < 30; i++) { const x = -160 + i * 76; c8g_stake(x, fy, x, fy - 96, 5); }
    for (const f of [0.3, 0.82]) { line(-600, fy - 96 * f, 2600, fy - 96 * f, 6, C8G_BRONZE_D); line(-600, fy - 96 * f, 2600, fy - 96 * f, 3, '#a87c3c'); }
    X.fillStyle = '#040405'; P([[-600, fy + 14], [2600, fy + 14], [2600, C8G_LIP + 60], [-600, C8G_LIP + 60]]); X.fill(); }   // the black of the pit between the far rim and the near lip
  const tips = c8g_lowTips(t);
  c8g_grit(t, 22, -100, 2000, 120, 1000, 0.5, 31);
  // drips falling from the sea's roots down past the lip (one lands by Hyperion's hand on "sea")
  tips.sea.forEach((p, i) => { if (i === 0) return; c8g_drip(t, p[0], p[1], C8G_LIP - 6, i + 3, 1.9 + rnd(i) * 0.9, 1.2); });
  { const p = tips.sea[0], d = t - T.drop0, yEnd = C8G_LIP - 4;
    if (d < 0) { const g = clamp((t - T.drop0 + 1.2) / 1.2); ell(p[0], p[1] + 5, 3 + 6 * g, 4 + 9 * g); X.fillStyle = '#8ad0dc'; X.fill(); }
    else { const y = p[1] + 8 + 0.5 * 7600 * d * d; if (y < yEnd) { ell(p[0], y, 5, 12); X.fillStyle = 'rgba(150,215,228,.9)'; X.fill(); }
      else { const u = t - T.splash; if (u < 0.5) { X.save(); X.globalAlpha = 1 - u / 0.5; X.strokeStyle = '#9ad8e4'; X.lineWidth = 3; ell(p[0], yEnd, 8 + 70 * u, 3 + 12 * u); X.stroke();
        for (let k = 0; k < 6; k++) { const a = -Math.PI * (0.15 + 0.7 * k / 5), r = 10 + 90 * u; circ(p[0] + Math.cos(a) * r, yEnd + Math.sin(a) * r * 0.7 + 120 * u * u, 3); X.fillStyle = '#9ad8e4'; X.fill(); } X.restore(); } } } }
  // dirt crumbs shaken off the land's roots on "land"
  tips.land.forEach((p, i) => { if (i % 3) return; c8g_shower(t, p[0], p[1], T.sway + i * 0.03, 6, 20, 1.2, 0.9); });
  if (o.cast) o.cast(t);
  // the near lip of the pit (in front of his chest) and the two huge bronze stakes in the foreground, seen from below
  { const pts = [[-600, C8G_LIP + 6]]; for (let x = -600; x <= 2600; x += 40) pts.push([x, C8G_LIP + 10 * Math.sin(x * 0.006 + 0.7) + 6 * Math.sin(x * 0.02)]); pts.push([2600, 1500], [-600, 1500]);
    P(pts); const g = X.createLinearGradient(0, C8G_LIP, 0, 1200); g.addColorStop(0, '#4a4136'); g.addColorStop(1, '#1a1612'); X.fillStyle = g; X.fill();
    P(pts.slice(0, -2), false); X.lineWidth = 8; X.strokeStyle = '#6a5e50'; X.stroke();
    for (let i = 0; i < 18; i++) { const x = -200 + rnd(i * 3.3) * 2300, y = C8G_LIP + 40 + rnd(i * 5.1) * 120; ell(x, y, 26, 9); X.fillStyle = 'rgba(20,16,12,.45)'; X.fill(); } }
  for (const [x0, x1] of [[290, 430], [1600, 1480]]) { c8g_stake(x0, 1260, x1, 300, 46); for (const f of [0.3, 0.82]) { const y = lerp(1260, 300, f), x = lerp(x0, x1, f), dir = x0 < 900 ? -1 : 1; line(x, y, x + dir * 600, y + 40, 26, C8G_BRONZE_D); line(x, y, x + dir * 600, y + 40, 16, '#a87c3c'); } }
  dust(t, 24, 'rgba(150,140,125,.3)', -200, 0, 2300, 1100, 10, 71);
  return tips;
}
// Hyperion at the lip: { y (feet), L, R targets, face }
function c8g_hyp(t) {
  const T = c8g_T(), st = ease((t - T.stretch) / 0.4), fall = ease((t - T.fall) / 0.45), up = st * (1 - fall);
  const y = C8G_LIP + 156 - 35 * up + 16 * fall, s = C8G_HYP.s, x = C8G_HYP.x, shY = y - 290 * s;
  const grip = [x - 52, C8G_LIP + 4];
  const reach = [x + 60 + 10 * up, shY - 95 * up + (1 - up) * 20], hang = [x + 48, C8G_LIP + 2];
  const R = up > 0.01 || fall < 1 ? [lerp(hang[0], reach[0], up), lerp(hang[1], reach[1], up)] : hang;
  const flinch = c8g_pulse(t, T.splash, 0.45);
  const face = flinch > 0.2 ? { eyes: 'closed', brow: -0.8, mouth: 'frown', lookUp: -0.4, tilt: 0.1, look: 0.6 }
    : up > 0.3 && t < T.fall ? { eyes: t < T.stretch + 0.45 ? 'closed' : 'open', brow: 1.0, mouth: t < T.stretch + 0.45 ? 'yell' : 'frown', lookUp: 1, tilt: -0.4, look: 0.5 }
    : t > T.fall ? { eyes: 'half', brow: -0.8, mouth: t < T.fall + 0.5 ? 'O' : 'frown', lookUp: lerp(1, 0.2, fall), tilt: lerp(-0.4, 0.12, fall), look: 0.3 }
    : { eyes: 'open', brow: 0.4, mouth: 'flat', lookUp: 1, tilt: -0.35, look: 0.4 };
  return { x, y, s, grip, Rt: R, face, up };
}
function c8g_drawHyp(t) {
  const h = c8g_hyp(t), L = c8g_armTo(h.x, h.y, h.s, -1, h.grip[0], h.grip[1]), R = c8g_armTo(h.x, h.y, h.s, 1, h.Rt[0], h.Rt[1]);
  const g = TITAN(3, { t, x: h.x, y: h.y, s: h.s, flip: false, L, R, eyes: h.face.eyes, brow: c8g_brow(false, h.face.brow), mouth: h.face.mouth, lookUp: h.face.lookUp, tilt: h.face.tilt, look: h.face.look, blink: false, seed: 803, dim: 0.08 });
  c8g_irons(g, h.s * 0.8, { sag: 40, hang: [[0, h.x - 70, C8G_LIP + 200, 10]] });
  // his open hand at the top of the reach: four spread fingers and a thumb
  if (h.up > 0.3) { const [hx, hy] = g.hands[1], sk = '#d8ad86'; for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 - 0.55 + i * 0.36; line(hx + Math.cos(a) * 8, hy + Math.sin(a) * 8, hx + Math.cos(a) * 24, hy + Math.sin(a) * 24, 7.5, shade(sk, 0.55)); line(hx + Math.cos(a) * 8, hy + Math.sin(a) * 8, hx + Math.cos(a) * 24, hy + Math.sin(a) * 24, 5, sk); }
    line(hx - 6, hy + 2, hx - 18, hy - 6, 7.5, shade(sk, 0.55)); line(hx - 6, hy + 2, hx - 18, hy - 6, 5, sk); circ(hx, hy, 10); X.fillStyle = sk; X.fill(); X.lineWidth = 2.4; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  return g;
}
// his gripping hand drawn again over the lip (fingers over the stone)
function c8g_hypGrip(t, g) { const [hx, hy] = g.hands[0], sk = '#d8ad86'; for (let i = 0; i < 4; i++) { ell(hx - 9 + i * 6, hy + 8, 3.6, 7, 0.1); X.fillStyle = sk; X.fill(); X.lineWidth = 2; X.strokeStyle = shade(sk, 0.55); X.stroke(); } }

// ---------- 2e. [gates]: tartarus_gate with my own gatehouse: the left door shut, the right door swinging shut toward it ----------
function c8g_theta(t) { const T = c8g_T(), D = Math.PI / 180;
  return D * c8g_lin(t, [[T.v_gates, 62], [T.set, 60], [T.heave, 43], [T.heave + 0.55, 33], [T.e_gates, 18], [T.slam, 0]]); }
// the right door at angle th (swung out toward the camera about its hinge on the right tower): the free edge's x, top and foot
function c8g_door(th) { const G = TG.gate, c = Math.cos(th), sn = Math.sin(th), k = 1 + 0.45 * sn, hx = G.x + G.w, fx0 = hx - G.w * c;
  return { hx, k, fx: G.x + (fx0 - G.x) * k, ftop: 600 - (600 - G.top) * k, fbase: 600 + (G.base - 600) * k }; }
function c8g_doorFootY(D, x) { const u = clamp((D.hx - x) / Math.max(1, D.hx - D.fx), 0, 1.3); return TG.gate.base + (D.fbase - TG.gate.base) * u; }
function c8g_doorFace(q, dark, ringAt) {                            // a bronze door from its four corners q(u, v): bands, studs, ring
  P([q(0, 0), q(1, 0), q(1, 1), q(0, 1)]); X.fillStyle = mixHex('#94703a', '#5a4220', dark); X.fill(); X.lineWidth = 6; X.strokeStyle = '#4a3418'; X.stroke();
  for (const v of [0.18, 0.5, 0.82]) { const [a1, b1] = q(0.06, v), [a2, b2] = q(0.94, v); line(a1, b1, a2, b2, 5, '#6a4e26'); }
  for (const v of [0.08, 0.34, 0.66, 0.92]) for (const u of [0.2, 0.5, 0.8]) { const [rx, ry] = q(u, v); circ(rx, ry, 7); X.fillStyle = '#c8a050'; X.fill(); }
  const [rx, ry] = q(ringAt, 0.745); ell(rx, ry + 12, 14, 16); X.lineWidth = 6; X.strokeStyle = '#c8a050'; X.stroke(); circ(rx, ry, 6); X.fillStyle = '#8a6430'; X.fill();
}
function c8g_gatehouse(t, o = {}) {
  const G = TG.gate, tt = twos(t), th = c8g_theta(t), D = c8g_door(th);
  // the doorway: the black gulf beyond, murk curling in it, a faint cold light from the hall falling in
  X.fillStyle = '#020203'; X.fillRect(G.x - G.w, G.top, G.w * 2, G.base - G.top);
  X.save(); X.beginPath(); X.rect(G.x - G.w, G.top, G.w * 2, G.base - G.top); X.clip();
  for (let i = 0; i < 4; i++) { ell(G.x + 60 + Math.sin(tt * 0.5 + i * 2) * 90, G.top + 120 + i * 100, 180, 22); X.fillStyle = 'rgba(110,110,130,.08)'; X.fill(); }
  { const g = X.createRadialGradient(1010, 760, 10, 1010, 760, 200); g.addColorStop(0, 'rgba(120,128,160,.22)'); g.addColorStop(1, 'rgba(120,128,160,0)'); X.fillStyle = g; X.fillRect(810, 560, 400, 400); }
  if (o.kronos) o.kronos(t);
  X.restore();
  // the bronze sill across the doorway (Kronos's hands on it)
  rr(G.x - G.w - 6, G.base - 10, G.w * 2 + 12, 22, 4); X.fillStyle = '#7a5a2a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#3a2810'; X.stroke(); line(G.x - G.w, G.base - 8, G.x + G.w, G.base - 8, 3, '#c8a050');
  if (o.kronosHands) o.kronosHands(t);
  // the left door, shut
  const qL = (u, v) => [lerp(G.x - G.w, G.x, u), lerp(G.top, G.base, v)]; c8g_doorFace(qL, 0, 0.86);
  // the two towers and the lintel (as tartarus_gate draws them)
  for (const s of [-1, 1]) { const x = G.x + s * (G.w + G.tower / 2) - G.tower / 2;
    rr(x, G.ttop, G.tower, G.base - G.ttop + 8, 6); X.fillStyle = '#5a544c'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1b18'; X.stroke();
    for (let y = G.ttop + 70; y < G.base; y += 64) line(x + 4, y, x + G.tower - 4, y, 2, '#3a352e');
    rr(x - 8, G.ttop - 18, G.tower + 16, 24, 5); X.fillStyle = '#a87c3c'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#3a2810'; X.stroke(); }
  rr(G.x - G.w - 4, G.ttop + 8, G.w * 2 + 8, G.top - G.ttop - 8, 4); X.fillStyle = '#5a544c'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1b18'; X.stroke();
  line(G.x - G.w, G.ttop + 30, G.x + G.w, G.ttop + 30, 8, '#a87c3c');
  // the right door: its thickness along the free edge, then its face (hinge at u = 0, the free edge at u = 1)
  const q = (u, v) => [lerp(D.hx, D.fx, u), lerp(lerp(G.top, D.ftop, u), lerp(G.base, D.fbase, u), v)];
  const ed = 14 * D.k * Math.sin(th) + 2; P([[D.fx, D.ftop], [D.fx - ed, D.ftop + 4], [D.fx - ed, D.fbase - 4], [D.fx, D.fbase]]); X.fillStyle = '#4a3418'; X.fill();
  c8g_doorFace(q, 0.25 * Math.sin(th), 0.86);
  // grit trickling off the lintel while the door grinds
  if (t > c8g_T().set && t < c8g_T().e_gates) c8g_grit(t, 8, G.x - 40, G.x + G.w, G.ttop + 30, G.base, 0.7, 41);
  return D;
}
// Kronos below the sill behind the gap, hands on the sill, glaring up at Poseidon
const C8G_KR = { x: 984, y: 985, s: 0.54 };
function c8g_kr(t) {
  const T = c8g_T(), gl = ease((t - T.heave + 0.05) / 0.3), growl = t > T.growl && t < T.growl + 0.5;
  return { lookUp: lerp(0.7, 1, gl), tilt: lerp(-0.2, -0.38, gl), brow: lerp(1.0, 1.35, gl), mouth: growl ? 'yell' : 'flat', look: 0.6 };
}
function c8g_drawKronos(t) {
  const D0 = c8g_door(c8g_theta(t)), m = { ...C8G_KR, x: Math.min(C8G_KR.x, (TG.gate.x + D0.fx) / 2 - 6) };   // he follows the narrowing gap, so his eye stays in it
  const k = c8g_kr(t), hl = [m.x - 22, TG.gate.base - 12], hr = [m.x + 30, TG.gate.base - 14];
  const g = KRONOS({ t, x: m.x, y: m.y, s: m.s, flip: false, crown: 'dark', L: c8g_armTo(m.x, m.y, m.s, -1, ...hl), R: c8g_armTo(m.x, m.y, m.s, 1, ...hr),
    eyes: 'open', blink: false, lookUp: k.lookUp, tilt: k.tilt, brow: c8g_brow(false, k.brow), mouth: k.mouth, look: k.look, dim: 0.12 });
  c8g_state.kg = g; return g;
}
const c8g_state = { kg: null };
function c8g_kronosHands(t) {                                       // his fists over the sill with the cuffs and chain (inside the gap only)
  const g = c8g_state.kg; if (!g) return; const G = TG.gate, D = c8g_door(c8g_theta(t));
  X.save(); X.beginPath(); X.rect(G.x, G.top, Math.max(0, D.fx - G.x), G.base + 40 - G.top); X.clip();
  const sk = mixHex('#c9a27e', '#0b0b14', 0.12);
  for (const [hx, hy] of g.hands) { circ(hx, hy, 9.5); X.fillStyle = sk; X.fill(); X.lineWidth = 2.2; X.strokeStyle = shade(sk, 0.55); X.stroke(); for (let i = 0; i < 3; i++) { ell(hx - 5 + i * 5, hy + 8, 2.6, 4); X.fillStyle = sk; X.fill(); X.stroke(); } }
  c8g_irons(g, 0.42, { sag: 6 });
  X.restore();
}
// Poseidon at the gates: shoulder to the right door's free edge, pushing it shut, leaning into it; then (wall) straightening, the nod
function c8g_pos(t) {
  const T = c8g_T(), th = c8g_theta(t), D = c8g_door(th), s = 0.6 * lerp(1, D.k, 0.85);
  const heave = ease((t - T.heave) / 0.2) * (1 - ease((t - T.e_gates - 0.3) / 0.5)), set = c8g_pulse(t, T.set - 0.04, 0.25);
  let lean = -(0.2 + 0.12 * heave + 0.04 * set);
  const x = D.fx + 6 + 66 * s + Math.abs(lean) * 250 * s, y = D.fbase + 12;
  const speed = (c8g_door(c8g_theta(t + 0.05)).fx - D.fx) / 0.05, walk = speed < -25 ? 1.7 : 0;
  const sh = y - 290 * s + 12 * s, jit = heave > 0.2 && t < T.e_gates ? Math.sin(twos(t) * 50) * 1.2 : 0;
  const L = c8g_armLean(x, y, s, -1, lean, D.fx + 16, sh + 58), R = c8g_armLean(x, y, s, 1, lean, D.fx + 30, sh + 18);
  const strain = t > T.heave - 0.02 && t < T.heave + 0.42;
  const face = strain ? { eyes: 'closed', brow: 1.1, mouth: 'yell', look: -0.4, lookUp: 0 }
    : t > T.heave ? { eyes: 'open', brow: 0.95, mouth: 'flat', look: -1, lookUp: -0.75 }
    : { eyes: 'half', brow: 0.6, mouth: 'frown', look: -0.7, lookUp: -0.45 };
  return { x: x + jit, y, s, lean, L, R, walk, face, D };
}
function c8g_drawPos(t, st) {
  const g = c8g_lean(st.x, st.y, st.lean, () => POSEIDON({ t, x: st.x, y: st.y, s: st.s, flip: true, walk: st.walk, L: st.L, R: st.R, eyes: st.face.eyes, brow: c8g_brow(true, st.face.brow),
    mouth: st.face.mouth, look: st.face.look, lookUp: st.face.lookUp, tilt: st.face.tilt ?? 0.08, blink: st.face.eyes === 'open' ? false : undefined, seed: 105 }));
  // his palms flat on the bronze (fingers spread on the door)
  for (const [hx, hy] of g.hands) { const sk = '#d8b090'; for (let i = 0; i < 4; i++) { const a = Math.PI + 0.9 - i * 0.42; line(hx + Math.cos(a) * 9 * st.s / 0.6, hy + Math.sin(a) * 9 * st.s / 0.6, hx + Math.cos(a) * 20 * st.s / 0.6, hy + Math.sin(a) * 20 * st.s / 0.6, 6, shade(sk, 0.55)); line(hx + Math.cos(a) * 9 * st.s / 0.6, hy + Math.sin(a) * 9 * st.s / 0.6, hx + Math.cos(a) * 20 * st.s / 0.6, hy + Math.sin(a) * 20 * st.s / 0.6, 4, sk); } }
  return g;
}
// the press of his shoulder on the bronze: a little dust where it meets, on the set and on the heave
function c8g_pressFx(t, g) { const T = c8g_T(); for (const t0 of [T.set, T.heave]) { const d = t - t0; if (d < 0 || d > 0.7) continue; const [x, y] = [g.head[0] - 40, g.head[1] + 60];
  for (let i = 0; i < 6; i++) { ell(x + (rnd(i * 3 + t0) - 0.5) * 30 - d * 40 * rnd(i), y + (rnd(i) - 0.5) * 60 - d * 30, 8 + 22 * d, 5 + 10 * d); X.fillStyle = `rgba(150,138,120,${0.4 * (1 - d / 0.7)})`; X.fill(); } } }

// ---------- 2f. [wall]: the slam, the wall closing round, the ends meeting at the back ----------
function c8g_wallBuild(t) { const T = c8g_T(); return clamp((t - T.wb0) / (T.wb1 - T.wb0)); }
function c8g_slamFx(t) {                                            // dust bursts from the seam and the base; bronze rings out
  const T = c8g_T(), d = t - T.slam, G = TG.gate; if (d < 0 || d > 1.3) return;
  for (let k = 0; k < 16; k++) { const sd = rnd(k * 3.7), side = k % 2 ? 1 : -1, x = G.x + side * (30 + d * (160 + 260 * sd)), y = G.base - 10 - d * 40 * rnd(k) - (k > 11 ? (G.base - G.top) * rnd(k * 5) : 0);
    ell(x, y, 30 + 60 * d, 14 + 24 * d); X.fillStyle = `rgba(150,138,120,${0.45 * (1 - d / 1.3)})`; X.fill(); }
  if (d < 0.45) { const a = 1 - d / 0.45; line(G.x, G.top + 6, G.x, G.base - 6, 10 * a + 2, `rgba(255,224,160,${0.85 * a})`); line(G.x, G.top + 6, G.x, G.base - 6, 3, `rgba(255,250,230,${a})`); }   // the shut seam flashes
}
function c8g_meetFx(t) {                                            // where the two ends of the wall meet at the back: a puff and a flash of light
  const T = c8g_T(), d = t - T.meet, W2 = TG.wall; if (d < 0 || d > 1.1) return; const x = W2.x, y = W2.y - W2.ry - W2.h * 0.8;
  for (let i = 0; i < 10; i++) { ell(x + (rnd(i * 3) - 0.5) * 140 * (0.5 + d), y - d * 40 * rnd(i), 24 + 40 * d, 10 + 14 * d); X.fillStyle = `rgba(150,138,120,${0.45 * (1 - d / 1.1)})`; X.fill(); }
  if (d < 0.4) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y + 30, 4, x, y + 30, 120); g.addColorStop(0, `rgba(255,226,170,${0.6 * (1 - d / 0.4)})`); g.addColorStop(1, 'rgba(255,226,170,0)'); X.fillStyle = g; X.fillRect(x - 120, y - 90, 240, 240); X.restore(); }
}
// Poseidon in [wall]: leaning on the shut door, pushes off on the slam, straightens, watches the wall go round, one small nod
const C8G_PW = { x: 1034, y: 880, s: 0.6 };
function c8g_posWall(t) {
  const T = c8g_T(), off = ease((t - T.slam - 0.15) / 0.45), m = C8G_PW, nod = Math.exp(-Math.pow((t - T.nod - 0.18) / 0.16, 2));
  const lean = -0.16 * (1 - off), x = m.x + 26 * off, y = m.y, s = m.s, sh = y - 290 * s + 12 * s;
  const doorX = TG.gate.x + 4;
  const L0 = c8g_armLean(x, y, s, -1, lean, doorX + 8, sh + 30), R0 = c8g_armLean(x, y, s, 1, lean, doorX + 22, sh - 26);
  const L = [lerp(L0[0], 0.15, off), lerp(L0[1], 0.95, off)], R = [lerp(R0[0], 0.25, off), lerp(R0[1], 0.9, off)];
  const look = lerp(-1, -0.5, ease((t - T.wb0) / 0.5)), lookUp = c8g_k(t, [[T.slam, -0.6], [T.wb0 + 0.3, 0.35], [T.meet - 0.3, 0.6], [T.nod, 0.2]]);
  return { x, y, s, lean, L, R, walk: t > T.slam + 0.15 && t < T.slam + 0.55 ? 1.4 : 0, face: { eyes: t < T.slam + 0.12 ? 'closed' : 'open', brow: 0.8, mouth: 'flat', look, lookUp, tilt: 0.04 + 0.2 * nod } };
}
function c8g_place(t, o = {}) {
  const res = {};
  PLACES.tartarus_gate(t, { gateA: o.gateA ?? 0, gates: o.gates ?? 1, wall: o.wall ?? 0, collar: o.collar ?? 0, tight: o.tight, glint: o.glint ?? null, pit: o.pit,
    back: () => { if (o.back) o.back(t, res); }, cast: () => { if (o.cast) o.cast(t, res); }, front: () => { c8g_grit(t, 18, -100, 2000, 140, 1000, 0.45, 13); if (o.front) o.front(t, res); } });
  return res;
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c8g_f = (z, x, y) => [z, x / 1920, y / 1080];
const C8G_F = {
  climb: [c8g_f(1.3, 800, 560), c8g_f(1.34, 798, 548)],             // medium on Iapetus at the wall's edge (a near hold)
  fence: [c8g_f(1.1, 960, 520), c8g_f(1.16, 940, 540)],             // wide: the pit and its bronze fence
  collar: [c8g_f(1.0, 960, 540), c8g_f(1.07, 960, 560)],            // high angle on the pit
  roots_lo: c8g_f(1.6, 930, 830), roots_hi: c8g_f(1.12, 960, 590),  // low angle: Hyperion at the lip, then the roots above
  gates: [c8g_f(1.62, 1080, 660), c8g_f(2.08, 1012, 706)],          // medium, pushing in on the narrowing gap
  wall: [c8g_f(1.32, 1010, 690), c8g_f(1.0, 960, 520)],             // wide, craning up as the wall closes round
};
const c8g_k3 = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c8_gates.climb', (t, V) => {                                  // medium: he claws up, a hand over the rim on "no way out", slips
  const F = C8G_F.climb, hh = handheld(t, 1.6, 21), T = c8g_T(), [kx, ky] = shake(t - T.grab, 4);
  camPath(t, [c8g_k3(V.t, F[0]), c8g_k3(V.t1, F[1])], hh[0] + kx, hh[1] + ky);
  c8g_climbSet(t); c8g_drawIapClimb(t);
  c8g_murk(t, 600, 1500, 1250, 300, 0.16, 17);
});
VIEW('c8_gates.fence', (t, V) => {                                  // wide: he slides down into the black; the light runs round the bronze
  const F = C8G_F.fence; camPath(t, [c8g_k3(V.t, F[0]), c8g_k3(V.t1, F[1])]);
  c8g_place(t, { glint: c8g_glint(t), pit: tt => c8g_pitSlide(tt), front: tt => c8g_landPuff(tt) });
});
VIEW('c8_gates.collar', (t, V) => {                                 // high angle: three bands of night coil round and pull tight
  const T = c8g_T(), F = C8G_F.collar, hh = handheld(t, 1.2, 25), [kx, ky] = shake(t - T.tight, 7);
  camPath(t, [c8g_k3(V.t, F[0]), c8g_k3(V.t1, F[1])], hh[0] + kx, hh[1] + ky);
  c8g_highSet(t);
});
VIEW('c8_gates.roots', (t, V) => {                                  // low angle: the reach on "out of reach", tilt up to the roots
  const T = c8g_T(), F = C8G_F;
  camPath(t, [c8g_k3(V.t, F.roots_lo), c8g_k3(T.tilt0, [F.roots_lo[0] - 0.04, F.roots_lo[1], F.roots_lo[2] - 0.01]), c8g_k3(T.tilt1, F.roots_hi), c8g_k3(V.t1, [1.15, F.roots_hi[1], F.roots_hi[2] + 0.005])]);
  let hg = null; c8g_lowSet(t, { cast: tt => { hg = c8g_drawHyp(tt); } }); if (hg) c8g_hypGrip(t, hg);
});
VIEW('c8_gates.gates', (t, V) => {                                  // medium: Poseidon heaves the bronze door shut; Kronos glares through the gap
  const T = c8g_T(), F = C8G_F.gates, hh = handheld(t, t > T.heave ? 2 : 1, 29), [kx, ky] = shake(t - T.heave, 5);
  camPath(t, [c8g_k3(V.t, F[0]), c8g_k3(V.t1, F[1])], hh[0] + kx, hh[1] + ky);
  let pg = null;
  c8g_place(t, { gateA: 0, wall: 0, collar: 1, tight: 1,
    back: () => c8g_gatehouse(t, { kronos: tt => c8g_drawKronos(tt), kronosHands: tt => c8g_kronosHands(tt) }),
    cast: () => { pg = c8g_drawPos(t, c8g_pos(t)); }, front: () => { if (pg) c8g_pressFx(t, pg); } });
  if (pg) c8g_tag(t, pg, T.tag0, T.tag1, 'POSEIDON', 1480, 250);
});
VIEW('c8_gates.wall', (t, V) => {                                   // wide: the gates boom shut; the wall closes round; the nod
  const T = c8g_T(), F = C8G_F.wall, [kx, ky] = shake(t - T.slam, 16), [k2, k3] = shake(t - T.meet, 5);
  camPath(t, [c8g_k3(V.t, F[0]), c8g_k3(T.slam + 0.25, F[0]), c8g_k3(V.t1, F[1])], kx + k2, ky + k3);
  const gs = 1 - 0.035 * clamp(1 - (t - V.t) / Math.max(0.01, T.slam - V.t));
  c8g_place(t, { gateA: 1, gates: gs, wall: c8g_wallBuild(t), collar: 1, tight: 1,
    cast: () => { const st = c8g_posWall(t); c8g_drawPos(t, st); }, front: () => { c8g_slamFx(t); c8g_meetFx(t); } });
});

// ---------- 5. sound (the @sound line; reaction sounds on the frame of the face that makes them) ----------
SHOT('c8_gates', {
  plan(S) {
    const T = c8g_T();
    sfx(T.v_climb + 0.08, 'stone-holds', 0.55);                                                        // the rock takes his weight as he claws up
    sfx(T.grab + 0.02, 'vox-ugh', 0.6);                              // a hand slaps over the rim (his mouth open with the effort)
    sfx(T.sag + 0.05, 'vox-sigh', 0.45);                                                               // he sees the bars and sags on "out"
    sfx(T.slip, 'debris-fall', 0.5); sfx(T.fence - 0.04, 'chains', 0.85);                             // his fingers scrape off; the chains rattle as he slides ("A fence of bronze")
    sfx(T.thud, 'body-fall-heavy', 0.8);                                                               // he hits the bottom (the dust puffs up out of the black)
    sfx(T.glint0 + 0.1, 'sparkle-whoosh', 0.14);                                                       // the light running round the bronze
    sfx(T.band[0] - 0.6, 'lore-night-falls-b', 0.45);                                                                // night winds round ("night wound round it")
    T.band.forEach((b, k) => sfx(b + 0.02, 'whoosh-air', 0.22 + 0.04 * k));                            // each band coils round
    sfx(T.tight - 0.02, 'stone-holds', 0.6); sfx(T.tight, 'sweep-small', 0.3);                         // the collar pulls tight, the bars bend in
    sfx(T.tight + 0.05, 'chains', 0.45); sfx(T.tight + 0.08, 'gasp-male', 0.35);                       // four Titans flinch (mouths O), their chains jerk
    sfx(T.stretch + 0.02, 'vox-ugh', 0.5);                                                             // Hyperion strains up (eyes shut, mouth open)
    // dirt shaken off the land's roots
    sfx(T.fall + 0.05, 'vox-sigh', 0.5);                                                               // his hand falls (mouth O)
    sfx(T.splash, 'water-splash-small', 0.55);                                                         // the drop from the sea's roots lands by his hand
    sfx(T.v_gates + 0.03, 'heavy-sliding-door', 0.85);                                                // the bronze door starts to move
    sfx(T.set, 'stamp-thud', 0.35);                                                                    // Poseidon's shoulder meets the door
    sfx(T.tag0, 'pop-explainer', 0.28); typeTicks('POSEIDON', T.tag0 + 0.2, 34, 0.2);
    sfx(T.heave, 'vox-groan', 0.5); sfx(T.heave + 0.04, 'stone-holds', 0.5);                          // his strained grunt on "bronze gates" (eyes shut, mouth open)
    sfx(T.heave + 0.3, 'footstep-stone', 0.4); sfx(T.heave + 0.75, 'footstep-stone', 0.35);           // he drives forward
    sfx(T.growl, 'vox-grumble', 0.75);                                                                 // Kronos growls up through the gap (mouth open)
    sfx(T.slam, 'door-hard-shut', 0.9); sfx(T.slam + 0.02, 'boom-epic-afar', 0.7);                    // the gates boom shut ("a wall closed it in")
    sfx(T.wb0 + 0.05, 'earth-settle', 0.5);                                                            // the stone wall grinds up out of the floor
    sfx(T.meet, 'gear-metal-lock', 0.8); sfx(T.meet + 0.02, 'stamp-thud', 0.4);                       // its two ends meet at the back ("on every side")
  },
  amb: [{ name: 'bed-void-drone', gain: 0.3 }, { name: 'wind-blowing', gain: 0.07 }, { name: 'bed-cave-drips', gain: 0.55 }],
});
