// c2_metal (deep), script v2.1: "Deep within herself, Gaia made a substance called adamant, the hardest thing there was. From it, she
// shaped a great sickle. Its edge was jagged, like a row of teeth. She had a weapon. But she needed a son willing to use it."
// Round 2 (27 Nov), rebuilt on the v2.1 block (pilot c4_first's approach: every story word gets a face change, every action a reaction
// from the children, each reaction sound on the frame of the face making it). The same hollow as c2_deep: Gaia's face in the back
// wall pushed out of the rock, her children where c2_deep left them (Titans' back row, Cyclopes front-left, Kronos in front, the
// Hundred-Handers at the sides), all awake. Her glare and the glowing cheek crack carry over from c2_deep's last view.
// Views: seam (Insert: a grey vein in the black rock under her chin pulses like a heartbeat on "Deep" and "herself"; on "Gaia made"
// the crust cracks off and the bare metal flares) | pull (Medium: on "a substance" two stone hands break out of the wall and grip it;
// on "called adamant" they pull it out like hot taffy, glowing, the children start and their eyes catch the glow; on "hardest" she
// bends it against itself, it springs back straight with a ring on "was", the children flinch; a stone shelf pushes out of the wall,
// she lays the metal on it on "From it", folds it double on "shaped" and her right hand reaches for a boulder in the wall) | hammer
// (wider Medium: the boulder comes down three times on "a great sickle", sparks burst across the hall, Gyes throws his open hands up
// over his heads, the Titans duck, Brontes watches wide-eyed; the bar bends into a crescent; + beat edge "Its edge was jagged": a crash
// zoom to an Insert: her stone finger runs along the inner edge and the teeth rise under it, glints run along them; on "like a row of
// teeth" the boulder comes down on the edge and bursts into dust, the blade unmarked) | lift (LowAngle Medium: her left fist lifts the
// sickle into a pale beam from a crack in the ceiling on "She had a weapon"; it rings and catches the light; the children gasp, Theia's
// hand flies to her mouth, Rhea gasps, Steropes shakes Arges by the shoulder; + beat sons "a son willing": Gaia's eyes lower to her sons, the camera pushes in on them:
// they blink up at the blade, Coeus turns away, Crius hides his eyes, Iapetus bows his head; Kronos, at the front, lifts his head and
// holds her gaze; she holds the blade out toward them; on "use it" his fist closes).
// Hundred-Handers' open hands: c2_hundred's c2hh_handAt when loaded (typeof-guarded), the same drawing here as a fallback.
// Layout: 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c2m_t = null;
function c2m_T() {
  if (c2m_t) return c2m_t;
  const sh = TL.shots.find(s => s.id === 'c2_metal'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, deep: w('Deep within'), herself: w('herself'), gaia: w('Gaia made'), substance: w('substance'), called: w('called adamant'),
    adamant: w('adamant'), hardest: w('hardest'), thing: w('thing there'), was: w('was'), from: w('From it'), she: w('she shaped'), shaped: w('shaped'),
    great: w('great sickle'), sickle: w('sickle'), its: w('Its edge'), edge: w('edge was'), jagged: w('jagged'), like: w('like a row'), row: w('row of'),
    teeth: w('teeth'), had: w('She had'), hadW: w('had a weapon'), weapon: w('weapon'), but: w('But she'), son: w('a son willing'), sonW: w('son willing'),
    willing: w('willing'), use: w('use it') };
  T.vPull = view('pull').t; T.vHammer = view('hammer').t; T.vLift = view('lift').t;
  T.bEdge = view('hammer').beats.find(b => b.v === 'edge').t; T.bSons = view('lift').beats.find(b => b.v === 'sons').t;
  // seam: the vein beats like a heart, then the crust cracks off it
  T.pulse = [T.deep + 0.04, T.deep + 0.24, T.herself + 0.02, T.herself + 0.22, T.gaia - 0.2];
  T.crack = T.gaia - 0.06; T.bare = T.gaia + 0.1;
  // pull: the hands break out, grip, pull like taffy, bend-test, spring back, lay it on the shelf, fold it
  T.outL = T.vPull + 0.03; T.outR = T.vPull + 0.1; T.grip = T.substance + 0.05;
  T.pull0 = T.called; T.pull1 = T.adamant + 0.42;
  T.bend0 = T.hardest - 0.04; T.bend1 = T.thing + 0.25; T.spring = T.was + 0.02;
  T.shelf = T.spring + 0.22; T.lay0 = T.from - 0.06; T.lay1 = T.from + 0.38;
  T.fold0 = T.lay1 + 0.02; T.fold1 = T.shaped + 0.08;
  T.reach1 = T.fold1 + 0.14; T.pry = T.reach1 + 0.03;
  // hammer: three blows on "a great sickle"; Gyes shields his heads
  T.hits = [T.great + 0.15, T.sickle + 0.25, T.sickle + 0.55];
  T.shield = T.hits[0] - 0.1;
  // edge insert: the fingertip runs along the inner edge, the boulder comes down on it and bursts
  T.trace0 = T.edge + 0.02; T.trace1 = T.jagged + 0.42; T.run = T.trace1 + 0.04; T.back = T.trace1 + 0.06;
  T.raise0 = T.like - 0.02; T.smash = T.row + 0.02; T.unmarked = T.teeth + 0.02;
  // lift: the beam opens, her left fist lifts the blade; Theia's hand to her mouth, Rhea gasps, Steropes shakes Arges; the children gasp
  T.beam0 = T.vLift + 0.04; T.up0 = T.had + 0.06; T.up1 = T.weapon + 0.08; T.catch = T.weapon + 0.1;
  T.sinkR0 = T.vLift + 0.2; T.sinkR1 = T.sinkR0 + 0.55; T.unshelf = T.but - 0.1;
  T.shake0 = T.vLift + 0.08; T.shake1 = T.weapon + 0.14; T.rheaWake = T.weapon + 0.1;
  T.nudge = T.hadW + 0.02; T.argesWake = T.nudge + 0.24;
  T.gasp = [T.catch + 0.02, T.catch + 0.1, T.catch + 0.19];
  // sons: her eyes lower, they blink up, some look away; Kronos lifts his head and holds her gaze
  T.down = T.bSons - 0.04; T.kHead = T.sonW + 0.02; T.away = T.willing + 0.04; T.kFist = T.use + 0.04;
  return (c2m_t = T);
}

// ---------- 2. the world ----------
const C2M_SC = '#5e5044', C2M_SCD = '#2e241c';                    // Gaia's stone arms and hands
const C2M_STONE = { fill: C2M_SC, line: C2M_SCD };
const C2M_LROOT = [560, 560], C2M_RROOT = [1290, 575];             // where her arms leave the back wall, either side of her face
const C2M_SEAM = [[800, 562], [880, 552], [960, 566], [1040, 554], [1120, 562]];   // the grey vein in the rock under her chin
const C2M_G = [860, 650], C2M_S = 1.2, C2M_SQ = 0.55;             // the sickle's grip lying on the shelf, its scale, the shelf's perspective squash
const C2M_ROCKW = [1440, 420];                                     // the boulder in the wall right of her face
const C2M_RAISE = { x: 640, y: 330, k: 1 };                        // her left fist raised high into the beam
const C2M_OFFER = { x: 740, y: 530 };                              // ... then held out low toward her sons
const C2M_BEAM = 520;                                              // the ceiling crack's x (the beam falls onto the raised blade)
const C2M_HITX = [1070, 1035, 1000];                               // where the three blows land on the bar

// the earth's small tremors and the camera's kicks
function c2m_events(t) { const T = c2m_T(); return [[T.outL, 0.3, 3], [T.outR, 0.2, 4], [T.spring, 0.18, 5], [T.shelf, 0.35, 2.5], [T.pry, 0.25, 4],
  [T.hits[0], 0.4, 4], [T.hits[1], 0.4, 4], [T.hits[2], 0.5, 3], [T.smash, 0.55, 3], [T.sinkR0, 0.15, 4], [T.unshelf, 0.2, 3]]; }
function c2m_quake(t) { let q = 0.04; for (const [h, a, k] of c2m_events(t)) if (t > h) q = Math.max(q, a * Math.exp(-(t - h) * k) * clamp((t - h) / 0.06)); return clamp(q); }
function c2m_kick(t) { const T = c2m_T(); let sx = 0, sy = 0; for (const [h, A] of [[T.hits[0], 12], [T.hits[1], 12], [T.hits[2], 16], [T.shelf, 6], [T.outL, 5], [T.spring, 5], [T.smash, 20]]) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
const c2m_jolt = (t, list, k = 0.035) => list.reduce((a, h) => a + (t > h ? k * Math.exp(-(t - h) * 6) * Math.sin((t - h) * 22) : 0), 0);
const c2m_blip = (t, t0, d) => t > t0 && t < t0 + d;               // true for d seconds after t0

// ---------- Gaia's face (every story word a change) ----------
function c2m_gaia(t) {
  const T = c2m_T();
  let eyes = 'open', up = -0.9, look = 0, brow = -0.6, mouth = 'flat', lean = 0;
  if (t > T.grip && t < T.pull1 + 0.1) { mouth = 'frown'; brow = -1; }                                       // "a substance called adamant": she strains
  if (t > T.bend0 && t < T.spring) { eyes = 'half'; mouth = 'frown'; brow = -1.15; }                          // "the hardest": she bends it, eyes narrowed
  if (t > T.spring) { brow = -0.7; lean += 0.1 * Math.sin(Math.PI * clamp((t - T.spring) / 0.5)); }           // "was": it springs back; a slow nod
  if (t > T.from - 0.1) { look = 0.25; up = -1; }                                                              // "From it": down to the shelf
  if (t > T.fold1 - 0.1 && t < T.vHammer + 0.1) { look = 0.9; up = -0.1; brow = -1; mouth = 'frown'; }          // "shaped": to the boulder in the wall
  if (t > T.vHammer + 0.1) { look = 0.2; up = -1; brow = -1.1; mouth = 'frown'; }                              // the blows: grim
  for (const h of T.hits) if (c2m_blip(t, h - 0.03, 0.16)) eyes = 'half';                                       // squints at each flash
  for (const h of T.hits) lean += t > h ? 0.05 * Math.exp(-(t - h) * 7) : 0;
  if (t > T.trace0) { look = 0.1; mouth = 'flat'; brow = -0.9; eyes = 'half'; }                                // the edge (unseen): weighing it
  if (t > T.vLift) { const u = ease((t - T.vLift) / 0.4); look = lerp(0.1, -0.9, u); up = lerp(-1, 0.75, u); eyes = 'open'; brow = -1.1; mouth = 'flat'; }   // up at the blade
  if (t > T.catch && t < T.catch + 0.5) eyes = 'big';                                                          // "weapon": it catches the light
  if (t > T.down) { const u = ease((t - T.down) / 0.35); look = lerp(-0.9, -0.2, u); up = lerp(0.75, -0.85, u); brow = lerp(-1.1, -0.5, u); }   // "a son": down to her sons
  if (t > T.willing) brow = -0.3;                                                                              // "willing": asking
  if (t > T.use) { eyes = 'half'; brow = -0.8; }                                                               // "use it": weighing them
  return { eyes, up, look, brow, mouth, crack: 1, lean };
}

// c2_deep ends on her hard look (upper lids slanting down to the nose) and the cheek crack glowing orange (c2_deep's c2d_glare):
// the glare holds until she grips the metal ("substance"); the crack keeps a faint glow and flares at each blow
const C2M_GSTONE = shade(mixHex('#6a5a4a', '#1a2a2a', 0.25), 1.06);
function c2m_glare(t) {
  const T = c2m_T(), D = DEEP_GAIA, gl = 0.9 * (1 - ease((t - T.grip + 0.1) / 0.25));
  let cg = 0.35; for (const h of [...T.hits, T.smash]) if (t > h) cg += 0.5 * Math.exp(-(t - h) * 3); cg = clamp(cg);
  X.save(); X.translate(D.x, D.y); X.scale(D.s, D.s); X.lineJoin = 'round';
  if (gl > 0.01) for (const k of [-1, 1]) { const ex = k * 100, ey = -20, top = ey - 24, outer = ey - 22 + 10 * gl, inner = ey - 22 + 26 * gl;
    P([[ex - 52 * k, top - 8], [ex + 52 * k, top - 8], [ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]]); X.fillStyle = C2M_GSTONE; X.fill();
    X.strokeStyle = '#2a2018'; X.lineWidth = 7; P([[ex + 50 * k, outer], [ex, (outer + inner) / 2 - 2], [ex - 50 * k, inner]], false); X.stroke(); }
  X.shadowColor = `rgba(255,150,60,${cg})`; X.shadowBlur = 18; X.strokeStyle = `rgba(255,170,80,${cg})`; X.lineWidth = 4;
  X.beginPath(); X.moveTo(120, -10); X.lineTo(130, 40); X.lineTo(110, 80); X.lineTo(126, 130); X.stroke(); X.shadowBlur = 0;
  X.restore();
}

// ---------- the stone hands ----------
function c2m_arm(root, hand, k = 1) {                             // a tapering stone forearm from the torn rock to the wrist
  const [rx, ry] = root, [wx, wy] = hand, dx = wx - rx, dy = wy - ry, L = Math.hypot(dx, dy);
  if (L < 4) return; const nx = -dy / L, ny = dx / L, rw = Math.min(74, 36 + L * 0.25);
  X.save(); X.lineJoin = 'round';
  P([[rx + nx * rw, ry + ny * rw], [wx + nx * 40 * k, wy + ny * 40 * k], [wx - nx * 40 * k, wy - ny * 40 * k], [rx - nx * rw, ry - ny * rw]]); X.fillStyle = C2M_SC; X.fill(); X.lineWidth = 6; X.strokeStyle = C2M_SCD; X.stroke();
  X.strokeStyle = 'rgba(30,22,16,.6)'; X.lineWidth = 4; for (const f of [0.3, 0.55, 0.78]) { const cx = rx + dx * f, cy = ry + dy * f; X.beginPath(); X.moveTo(cx + nx * 30, cy + ny * 30); X.lineTo(cx + nx * 6 + dx * 0.03, cy + ny * 6 + dy * 0.03); X.lineTo(cx - nx * 20, cy - ny * 20); X.stroke(); }
  X.restore();
}
function c2m_hole(x, y, a = 1) { if (a <= 0) return; X.save(); X.globalAlpha = a; ell(x + 10, y + 6, 120 * (0.4 + 0.6 * a), 92 * (0.4 + 0.6 * a)); X.fillStyle = 'rgba(14,10,8,.6)'; X.fill(); X.restore(); }
function c2m_rubble(t, x, y, t0, n = 9) {                          // pebbles tumble from the wall as something breaks out
  const d = t - t0; if (d < 0 || d > 0.9) return;
  for (let k = 0; k < n; k++) { const vx = (rnd(k * 3.3 + x) - 0.5) * 220, vy = -60 - 120 * rnd(k * 1.7 + y), px = x + vx * d, py = y + vy * d + 700 * d * d;
    X.fillStyle = k % 2 ? '#3a2c20' : shade(C2M_SC, 0.8); ell(px, py, 7 + 5 * rnd(k), 6 + 4 * rnd(k * 2), d * 4); X.fill(); }
  X.fillStyle = `rgba(170,145,110,${0.35 * (1 - d / 0.9)})`; ell(x, y + 20 + d * 30, 50 + d * 90, 20 + d * 30); X.fill();
}
// a stone hand at (x, y) pointing along ang: o.grip 0..1 curls the fingers, o.point keeps the index straight; o.thumb ±1 = its side
function c2m_hand(x, y, ang, o = {}) {
  const g = o.grip || 0, th = o.thumb || 1, st = () => { X.fillStyle = C2M_STONE.fill; X.fill(); X.lineWidth = 4; X.strokeStyle = C2M_STONE.line; X.stroke(); };
  X.save(); X.translate(x, y); X.rotate(ang); X.lineJoin = 'round';
  X.save(); X.translate(4, th * 34); X.rotate(th * (0.9 - 0.7 * g)); rr(0, -10, 44, 20, 10); st(); X.restore();   // the thumb
  rr(-42, -40, 84, 80, 28); st();                                                                               // the palm
  line(-20, -18, 10, -26, 4, C2M_STONE.line, 0.7);
  for (let i = 0; i < 4; i++) { const fy = -27 + i * 18 * (1 - 0.15 * g);
    X.save(); X.translate(30, fy);
    if (o.point && i === 0) { rr(0, -9, 66, 18, 9); st(); X.restore(); continue; }
    const c = o.point ? 1 : g; rr(0, -9, 36, 18, 9); st();
    X.translate(32, 0); X.rotate(c * 2.1); rr(-4, -8, 32, 16, 8); st();
    X.restore(); }
  X.restore();
}
// a dark, speckled boulder (never reads as her stone fist)
function c2m_boulder(x, y, sc = 1) {
  X.save(); X.translate(x, y); X.scale(sc, sc); X.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, r = 62 + 18 * rnd(i * 7 + 5); X.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.82); } X.closePath();
  X.fillStyle = '#3a332e'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#120e0c'; X.stroke();
  for (let i = 0; i < 9; i++) { circ((rnd(i * 3.1) - 0.5) * 90, (rnd(i * 4.7) - 0.5) * 70, 3 + 3 * rnd(i)); X.fillStyle = '#6a6058'; X.fill(); }
  line(-30, -20, -6, 4, 4, '#120e0c'); line(-6, 4, 10, 30, 4, '#120e0c'); X.restore();
}
function c2m_shards(t, x, y, t0) {                                 // the boulder bursts into pieces and a cloud of dust
  const d = t - t0; if (d < 0 || d > 1.4) return;
  for (let k = 0; k < 14; k++) { const a = -Math.PI * (0.02 + 0.96 * rnd(k * 2.3)), v = 260 + 300 * rnd(k * 5.1), px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 900 * d * d, r = 6 + 11 * rnd(k);
    if (d > 1) continue; X.save(); X.translate(px, py); X.rotate(d * (rnd(k) - 0.5) * 12); P(Array.from({ length: 7 }, (_, j) => { const a = j / 7 * Math.PI * 2 + rnd(k * 5 + j) * 0.6, q = r * (0.5 + 0.55 * rnd(k * 9 + j)); return [Math.cos(a) * q, Math.sin(a) * q * 0.8]; })); X.fillStyle = '#3a332e'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#120e0c'; X.stroke(); X.restore(); }
  for (let k = 0; k < 7; k++) { const a = rnd(k * 9.1) * Math.PI * 2, r = (40 + 120 * easeOut(d / 1.2)) * (0.6 + 0.6 * rnd(k)); ell(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.45 - 20 - d * 110, 50 + 80 * d, 32 + 40 * d);
    X.fillStyle = `rgba(150,130,110,${0.36 * clamp(1 - d / 0.9)})`; X.fill(); }
}

// ---------- the metal and the sickle ----------
function c2m_spline(Pp, n = 28) {                                  // Catmull-Rom through the points
  const out = [];
  for (let i = 0; i < Pp.length - 1; i++) { const p0 = Pp[Math.max(0, i - 1)], p1 = Pp[i], p2 = Pp[i + 1], p3 = Pp[Math.min(Pp.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))); } }
  out.push(Pp[Pp.length - 1]); return out;
}
function c2m_glowLine(q, w, a) { if (a <= 0) return; X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (const [k, al] of [[4.2, 0.08], [3.2, 0.12], [2, 0.2]]) { X.strokeStyle = `rgba(200,225,255,${al * a})`; X.lineWidth = w * k; X.beginPath(); q.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke(); } X.restore(); }
// a band of grey metal through the points; thin 0..1 pinches it in the middle (stretched like taffy); glow 0..1
function c2m_band(pts, w0, thin = 0, glow = 0) {
  const q = c2m_spline(pts), N = q.length, Lp = [], Rp = [];
  c2m_glowLine(q, w0, glow);
  for (let i = 0; i < N; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(N - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, u = i / (N - 1);
    const w = w0 * 0.5 * (1 - thin * Math.sin(Math.PI * u)) * (0.75 + 0.25 * Math.sin(Math.PI * Math.min(1, u * 6)) ** 0.3);
    Lp.push([q[i][0] - dy / l * w, q[i][1] + dx / l * w]); Rp.push([q[i][0] + dy / l * w, q[i][1] - dx / l * w]); }
  P([...Lp, ...Rp.slice().reverse()]); X.fillStyle = mixHex('#9aa0a8', '#eef4fa', glow * 0.6); X.fill(); X.lineWidth = 4; X.strokeStyle = '#3a3e46'; X.lineJoin = 'round'; X.stroke();
  X.save(); X.globalAlpha = 0.8; X.strokeStyle = '#d8dee6'; X.lineWidth = 3; X.beginPath(); Rp.forEach(([x, y], i) => { const [cx, cy] = q[i]; const px = lerp(cx, x, 0.45), py = lerp(cy, y, 0.45); i ? X.lineTo(px, py) : X.moveTo(px, py); }); X.stroke(); X.restore();
}
// the cast's SICKLE geometry, drawn here so its teeth can rise one by one (teeth 1 = SICKLE exactly)
const C2M_SK = { cx: 120, cy: -34, Ro: 120, ix: 136, iy: -12, Ri: 98, a0: Math.PI * 0.98, a1: Math.PI * 2.12, n: 13 };
function c2m_sickleShape(teeth, glint) {
  const k = C2M_SK; X.lineJoin = 'round';
  if (teeth >= 1 && typeof SICKLE === 'function') { SICKLE(0, 0, 1, 0, {}); c2m_sickleGleam(glint); return; }   // (its glint = the cast's star, drawn by the gleam)   // the shared prop every later scene uses (same frame: grip at 0,0)
  rr(-14, -30, 28, 140, 10); X.fillStyle = '#4a3222'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#22160e'; X.stroke();
  X.beginPath(); X.arc(k.cx, k.cy, k.Ro, k.a0, k.a1, false);
  for (let i = 0; i <= k.n; i++) { const a = lerp(k.a1 + 0.02, k.a0 + 0.05, i / k.n), on = i % 2 && i / k.n >= 1 - teeth, r = on ? k.Ri + 9 * clamp((teeth - (1 - i / k.n)) * 8) : k.Ri; X.lineTo(k.ix + Math.cos(a) * r, k.iy + Math.sin(a) * r); }
  X.closePath(); X.fillStyle = '#9aa0a8'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#3a3e46'; X.stroke();
  c2m_sickleGleam(glint);
}
function c2m_sickleGleam(glint) {
  const k = C2M_SK; X.save(); X.globalAlpha = 0.5; X.strokeStyle = '#d8dee6'; X.lineWidth = 4; X.beginPath(); X.arc(k.cx, k.cy, k.Ro - 10, k.a0 + 0.15, k.a1 - 0.2); X.stroke(); X.restore();   // a polished line along the back
  if (glint > 0 && typeof SICKLE_GLINT === 'function') SICKLE_GLINT(glint);   // (fixA, 1 Dec) the cast's halo + four-point star on the blade's edge (was a 90 px blob that read as smoke)
}
// the fist's position: holding the grip on the shelf, then lifted high into the beam
function c2m_fistAt(t) {
  const T = c2m_T(), A = { x: C2M_G[0] - 40, y: C2M_G[1] + 14, k: 0.9 }, up = ease((t - T.up0) / (T.up1 - T.up0));
  const br = Math.sin(Math.max(0, t - T.up1) * 2.2) * 4;                                                    // the raised fist breathes a little
  const of = ease((t - T.bSons) / 0.7);                                                                    // on "a son willing" she holds it out toward her sons
  return { x: lerp(lerp(A.x, C2M_RAISE.x, up), C2M_OFFER.x, of), y: lerp(lerp(A.y, C2M_RAISE.y, up), C2M_OFFER.y, of) + br * up, k: lerp(A.k, C2M_RAISE.k, up), up };
}
// the sickle's transform: lying on the shelf (handle left, blade curling up and back) -> upright in the raised fist (blade curving left)
function c2m_skMat(t) {
  const T = c2m_T(), lying = [0, -C2M_SQ, -1, 0].map(v => v * C2M_S);
  if (t < T.up0) return [...lying, C2M_G[0], C2M_G[1]];
  const h = c2m_fistAt(t), s2 = 1.12 * h.k, upM = [-s2, 0, 0, s2], m = h.up;
  const M = lying.map((v, i) => lerp(v, upM[i], m));
  return [M[0], M[1], M[2], M[3], lerp(C2M_G[0], h.x, m), lerp(C2M_G[1], h.y - 18 * h.k, m)];
}
function c2m_apply(M, p) { return [M[4] + M[0] * p[0] + M[2] * p[1], M[5] + M[1] * p[0] + M[3] * p[1]]; }
function c2m_edgeAt(t, u) { const k = C2M_SK, a = lerp(k.a0 + 0.05, k.a1 + 0.02, u); return c2m_apply(c2m_skMat(t), [k.ix + Math.cos(a) * (k.Ri + 4), k.iy + Math.sin(a) * (k.Ri + 4)]); }
function c2m_teethPts(t) { const k = C2M_SK, M = c2m_skMat(t), out = []; for (let i = 1; i <= k.n; i += 2) { const a = lerp(k.a1 + 0.02, k.a0 + 0.05, i / k.n); out.push([c2m_apply(M, [k.ix + Math.cos(a) * (k.Ri + 9), k.iy + Math.sin(a) * (k.Ri + 9)]), i / k.n]); } return out; }
function c2m_star(x, y, r, a) { if (a <= 0 || r <= 0) return; X.save(); X.globalAlpha = clamp(a); X.fillStyle = '#ffffff'; X.translate(x, y);
  P([[0, -r], [r * 0.18, -r * 0.18], [r, 0], [r * 0.18, r * 0.18], [0, r], [-r * 0.18, r * 0.18], [-r, 0], [-r * 0.18, -r * 0.18]]); X.fill(); X.restore(); }
// the forging bar: straight along the shelf (bend 0) to the blade's crescent (bend 1), in the lying frame
function c2m_barPts(bend) {
  const k = C2M_SK, mx = 128, my = -23, R = 109, N = 9, M = [0, -C2M_SQ * C2M_S, -1 * C2M_S, 0, C2M_G[0], C2M_G[1]], out = [];
  for (let i = 0; i < N; i++) { const u = i / (N - 1), a = lerp(k.a0, k.a1, u), arc = [mx + Math.cos(a) * R, my + Math.sin(a) * R], st = [19, -16 - u * 300];
    out.push(c2m_apply(M, [lerp(st[0], arc[0], bend), lerp(st[1], arc[1], bend)])); }
  return out;
}
function c2m_bend(t) { const T = c2m_T(); return [0.38, 0.72, 1].reduce((b, v, i) => t > T.hits[i] ? lerp(b, v, easeOut((t - T.hits[i]) / 0.1)) : b, 0); }
function c2m_heat(t) { const T = c2m_T(); return t < T.hits[2] ? 1 : clamp(1 - (t - T.hits[2]) / 1.6, 0.12, 1); }
function c2m_glint(t) {
  const T = c2m_T(), pk = (t0, w) => t < t0 ? 0 : Math.max(0, 1 - Math.abs(t - t0 - 0.12) / w);
  return Math.max(pk(T.hits[2], 0.4), pk(T.unmarked, 0.45) * 1.1, pk(T.catch, 0.5) * 1.3, t > T.catch + 0.3 ? 0.4 + 0.12 * Math.sin(t * 3) : 0);
}
// the vein in the rock (pulsing, crusted) until her hands grip it
function c2m_pulse(t) { const T = c2m_T(); return T.pulse.reduce((m, h) => m + (t > h ? Math.exp(-(t - h) * 6) : 0), 0); }
function c2m_veinGlow(t) { const T = c2m_T(); let p = 0.04 + 0.5 * clamp((t - T.t0) / (T.gaia - T.t0)) + 0.05 * Math.sin(twos(t) * 4) + 0.6 * c2m_pulse(t); if (t > T.bare) p = Math.max(p, 0.95 - 0.25 * clamp((t - T.bare - 0.3) / 0.6)); return clamp(p); }
function c2m_crust(t) {                                            // the rock crust over the vein: flakes of the wall's own rock with the
  const T = c2m_T(), q = c2m_spline(C2M_SEAM, 12), tt = twos(t), cr = ease((t - T.crack) / 0.2), v = c2m_veinGlow(t);   // metal's light between them; they crack and fall
  for (let k = 0; k < 15; k++) {
    const u = (k + 0.5) / 15, [x0, y0] = q[Math.round(u * (q.length - 1))], d = t - T.bare - [3, 1, 5, 0, 7, 4, 2, 8, 6, 9, 1, 6, 3, 8, 5][k] * 0.035;
    if (d > 1.2) continue;
    const fall = d > 0 ? d : 0, pb = T.pulse.reduce((m, h) => m + (t > h ? Math.exp(-(t - h) * 9) : 0), 0) * (fall ? 0 : 1);   // each heartbeat lifts the flakes a little
    const x = x0 + (rnd(k * 3) - 0.5) * 40 * fall, y = y0 + (k % 2 ? -4 : 5) + 420 * fall * fall - pb * (7 + 9 * rnd(k * 5));
    const rot = (rnd(k * 7) - 0.5) * 0.9 + pb * (rnd(k * 9) - 0.5) * 0.6 + fall * (rnd(k) - 0.5) * 6 + (cr > 0 && d < 0 ? Math.sin(tt * 40 + k) * 0.06 * cr : 0), w = 13 + 9 * rnd(k * 1.3), h = 8 + 6 * rnd(k * 2.1);
    const chip = sc => P(Array.from({ length: 7 }, (_, j) => { const a = j / 7 * Math.PI * 2 + rnd(k * 11 + j) * 0.5, r = 0.55 + 0.5 * rnd(k * 13 + j * 3); return [Math.cos(a) * w * r * sc, Math.sin(a) * h * r * sc]; }));
    X.save(); X.translate(x, y); X.rotate(rot);
    if (fall === 0) { X.globalAlpha = 0.55 * v; X.fillStyle = '#dfe8ff'; chip(1.3); X.fill(); X.globalAlpha = 1; }   // light leaking round its edges
    chip(1); X.fillStyle = k % 3 ? '#4a3a2e' : '#54443a'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#1a120c'; X.stroke();
    ell(-w * 0.25, -h * 0.35, w * 0.35, h * 0.2); X.fillStyle = 'rgba(120,100,80,.5)'; X.fill();
    if (cr > 0 && fall === 0) { X.globalAlpha = cr; X.strokeStyle = '#eef4ff'; X.lineWidth = 2; X.beginPath(); X.moveTo(-w * 0.6, -h * 0.4); X.lineTo(-w * 0.1, h * 0.1); X.lineTo(w * 0.5, -h * 0.2); X.stroke(); }
    X.restore();
  }
  if (t < T.bare + 0.3) for (let k = 0; k < 8; k++) { const ph = (t * 0.9 + rnd(k * 4.3)) % 1, [gx, gy] = q[Math.floor(rnd(k * 2.9) * (q.length - 1))];   // grit trickles from the cracks
    circ(gx + (rnd(k) - 0.5) * 10, gy + 10 + ph * 70, 1.6); X.fillStyle = `rgba(150,130,110,${0.8 * (1 - ph)})`; X.fill(); }
}
// the metal at time t: in the vein, stretched between the hands, bent, laid and folded on the shelf, forged, the sickle
function c2m_metal(t, L, R) {
  const T = c2m_T(), heat = c2m_heat(t);
  if (t < T.grip) {
    const v = c2m_veinGlow(t), bulge = ease((t - T.bare) / 0.3) * 5;
    const pl = Math.min(1, c2m_pulse(t)), q = c2m_spline(C2M_SEAM.map(([x, y]) => [x, y - bulge]));
    if (pl > 0.02) c2m_glowLine(q, 20 * (1 + 1.6 * pl), 2.2 * pl);                                    // each heartbeat: the light swells out of the vein
    c2m_band(C2M_SEAM.map(([x, y]) => [x, y - bulge]), 20 * (1 + 0.15 * pl), 0, 0.1 + 0.9 * v); c2m_crust(t); return;
  }
  if (t < T.lay0) {                                                // held between the hands: pulled like taffy, bent against itself, sprung back
    const A = [L.p[0] + 34, L.p[1] + 4], B = [R.p[0] - 34, R.p[1] + 4], pu = ease((t - T.pull0) / (T.pull1 - T.pull0));
    const sag = 70 * pu * (1 - ease((t - T.pull1) / 0.5)), bow = -110 * ease((t - T.bend0) / (T.bend1 - T.bend0)) * (t < T.spring ? 1 : 0);
    const wob = t > T.spring ? -26 * Math.exp(-(t - T.spring) * 7) * Math.cos((t - T.spring) * 34) : 0;   // it springs back straight and shivers
    const mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sag + bow + wob];
    c2m_band([A, [lerp(A[0], mid[0], 0.5), lerp(A[1], mid[1], 0.8)], mid, [lerp(B[0], mid[0], 0.5), lerp(B[1], mid[1], 0.8)], B], 22, 0.55 * pu * (1 - ease((t - T.pull1) / 0.5)), heat); return;
  }
  if (t < T.hits[0]) {                                             // laid on the shelf, then the right end folded back over
    const A = [L.p[0] + 30, L.p[1] + 2], B0 = [R.p[0] - 30, R.p[1] + 2], lay = ease((t - T.lay0) / (T.lay1 - T.lay0));
    if (t < T.fold0) { c2m_band([A, [lerp(A[0], B0[0], 0.5), lerp(A[1], B0[1], 0.5) + 20 * (1 - lay)], B0], 24, 0, heat); return; }
    const FX = 1240, FY = 637, end = t < T.fold1 ? [R.p[0] - 20, R.p[1] + 6] : [1080, 627];
    c2m_band([[879, 637], [1060, 637], [FX, FY]], 28, 0, heat);
    c2m_band([[FX, FY], [lerp(FX, end[0], 0.5) + 10, Math.min(FY, end[1]) - 22], end], 24, 0, heat); return;
  }
  if (t < T.hits[2]) { c2m_band(c2m_barPts(c2m_bend(t)), 30, 0, heat); return; }
  const M = c2m_skMat(t), teeth = ease((t - T.hits[2]) / 0.12);                               // the third blow knocks the teeth into the inner edge
  if (heat > 0.13 && t < T.up0) { X.save(); X.globalAlpha = heat * 0.7; X.transform(...M); X.strokeStyle = 'rgba(210,230,255,.7)'; X.lineWidth = 26; X.beginPath(); X.arc(C2M_SK.cx, C2M_SK.cy, C2M_SK.Ro - 8, C2M_SK.a0, C2M_SK.a1); X.stroke(); X.restore(); }
  X.save(); X.transform(...M); c2m_sickleShape(teeth, c2m_glint(t)); X.restore();
}
function c2m_teethGlints(t) { const T = c2m_T(), tr = clamp((t - T.trace0) / (T.trace1 - T.trace0));
  for (const [[x, y], f] of c2m_teethPts(t)) { const d = t - T.run - (1 - f) * 0.35, u = t < T.trace1 + 0.05 ? Math.max(0, 1 - Math.abs((1 - f) - tr) / 0.09) : 0;
    c2m_star(x, y, Math.max(24 * Math.sin(Math.PI * clamp(d / 0.3)), 26 * u), 1); } }   // each tooth flashes as the fingertip passes, then a run of glints
function c2m_sparks(t, x, y, t0, n = 18, sp = 1, dur = 0.7) {     // a burst of sparks from (x, y) at t0
  const d = t - t0; if (d < 0 || d > dur) return;
  for (let k = 0; k < n; k++) { const a = -Math.PI * (0.05 + 0.9 * rnd(k * 2.7 + t0)), v = (220 + 260 * rnd(k * 1.3 + t0)) * sp, px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 300 * d * d;
    line(px, py, px - Math.cos(a) * 14, py - Math.sin(a) * 14 + 6, 4, k % 3 ? '#ffd890' : '#ffffff', 1 - d / dur); }
}
// embers thrown across the hall by each blow: they arc over the children, drift down, flicker and die on the floor
function c2m_embers(t) {
  const T = c2m_T();
  T.hits.forEach((h, i) => { const d0 = t - h; if (d0 < 0 || d0 > 2.4) return;
    for (let k = 0; k < 26; k++) { const life = 1.2 + 1.1 * rnd(k * 5.1 + i), d = Math.min(d0, life); if (d0 > life + 0.15) continue;
      const side = k % 2 ? 1 : -1, vx = side * (260 + 660 * rnd(k * 3.7 + i)), vy = -(320 + 380 * rnd(k * 1.9 + i)), drag = 1 - Math.exp(-d * 1.6);
      const px = C2M_HITX[i] + vx * drag / 1.6, py = 620 + vy * drag / 1.6 + 260 * d * d, fl = 0.55 + 0.45 * Math.sin(t * 31 + k * 2.3), a = (1 - d / life) * fl;
      if (py > 1030) continue;
      circ(px, py, 3 + 2 * rnd(k)); X.fillStyle = `rgba(255,${190 + Math.round(50 * rnd(k))},120,${a})`; X.fill();
      circ(px, py, 9); X.fillStyle = `rgba(255,170,80,${0.18 * a})`; X.fill(); } });
}
function c2m_flash(t, t0, a = 0.5, dur = 0.35) { const d = t - t0; if (d < 0 || d > dur) return; X.save(); screen(); X.fillStyle = `rgba(235,240,255,${a * (1 - d / dur)})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }

// ---------- the shelf, the boulder, the light, the floor ----------
function c2m_shelfU(t) { const T = c2m_T(); return easeOut((t - T.shelf) / 0.45) * (1 - ease((t - T.unshelf) / 0.6)); }
function c2m_shelf(t) {                                            // a stone shelf pushes out of the wall under her chin (her own anvil)
  const T = c2m_T(), u = c2m_shelfU(t); if (u <= 0) return;
  const by = 562, fy = by + 98 * u, fh = 50 * u;
  P([[740, by], [1270, by], [lerp(1270, 1310, u), fy], [lerp(740, 700, u), fy]]); X.fillStyle = shade(C2M_SC, 1.12); X.fill(); X.lineWidth = 5; X.strokeStyle = C2M_STONE.line; X.stroke();
  P([[lerp(740, 700, u), fy], [lerp(1270, 1310, u), fy], [lerp(1270, 1298, u), fy + fh], [lerp(740, 712, u), fy + fh]]); X.fillStyle = shade(C2M_SC, 0.72); X.fill(); X.stroke();
  line(780, by + 30 * u, 900, by + 46 * u, 3, C2M_STONE.line, 0.6); line(1110, by + 60 * u, 1200, by + 40 * u, 3, C2M_STONE.line, 0.6);
  for (const h of T.hits) { const d = t - h; if (d > 0 && d < 0.5) { X.save(); X.globalAlpha = 0.5 * (1 - d / 0.5); X.fillStyle = '#ffb060'; ell(C2M_HITX[T.hits.indexOf(h)], fy - 30, 120, 24); X.fill(); X.restore(); } }   // the shelf glows under each blow
  for (const d of [t - T.shelf, t - T.unshelf]) if (d > 0 && d < 1) { X.fillStyle = `rgba(170,145,110,${0.4 * (1 - d)})`; ell(990, fy + fh, 320 + d * 200, 30 + d * 30); X.fill(); }
}
function c2m_rockInWall(t) {                                       // the boulder set in the wall right of her face, until she pries it out
  const T = c2m_T(), [x, y] = C2M_ROCKW;
  if (t < T.pry) { ell(x, y + 4, 80, 68); X.fillStyle = '#1e140c'; X.fill(); c2m_boulder(x, y); }
  else { const a = 1 - ease((t - T.unshelf) / 0.6); if (a > 0) { X.save(); X.globalAlpha = a; ell(x, y + 4, 78 * (0.4 + 0.6 * a), 64 * (0.4 + 0.6 * a)); X.fillStyle = '#120c08'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#2a1e14'; X.stroke(); X.restore(); } }
}
function c2m_beamA(t) { const T = c2m_T(); return ease((t - T.beam0) / 0.45); }
function c2m_beam(t, a) {                                          // a pale beam from a crack in the ceiling onto the raised blade
  if (a <= 0) return; const tt = twos(t), x = C2M_BEAM;
  X.save(); X.globalAlpha = a;
  const g = X.createLinearGradient(x, -40, x, 720); g.addColorStop(0, 'rgba(225,235,255,.5)'); g.addColorStop(0.55, 'rgba(225,235,255,.22)'); g.addColorStop(1, 'rgba(225,235,255,0)');
  X.fillStyle = g; P([[x - 30, -60], [x + 40, -60], [x + 260, 720], [x - 150, 720]]); X.fill();
  for (let k = 0; k < 16; k++) { const ph = (tt * 0.1 + rnd(k * 3.1)) % 1, px = x + 5 + (rnd(k * 5) - 0.4) * (60 + 360 * ph), py = lerp(-20, 680, ph); circ(px, py, 2.6); X.fillStyle = `rgba(235,240,255,${0.7 * (1 - ph)})`; X.fill(); }   // motes in the beam
  line(x - 70, 4, x + 60, 14, 7, 'rgba(235,240,255,.85)'); line(x + 10, 8, x + 36, 28, 4, 'rgba(235,240,255,.7)'); X.restore();   // the crack itself
}
const C2M_PEBBLES = Array.from({ length: 22 }, (_, k) => [180 + rnd(k * 4.7) * 1600, k % 2 ? 905 + rnd(k) * 14 : 1010 + rnd(k * 2) * 30, 4 + 4 * rnd(k * 3)]);
function c2m_pebbles(t) {                                          // small stones on the floor hop at every blow
  const T = c2m_T(), hops = [T.hits[0], T.hits[1], T.hits[2], T.smash, T.shelf, T.spring];
  for (const [x, y, r] of C2M_PEBBLES) { let h = 0; for (const t0 of hops) { const d = t - t0 - x * 0.00006; if (d > 0 && d < 0.32) h = Math.max(h, Math.sin(Math.PI * d / 0.32) * (8 + 10 * rnd(x))); }
    ell(x, y - h, r * 1.3, r); X.fillStyle = '#2e241c'; X.fill(); ell(x - r * 0.3, y - h - r * 0.3, r * 0.5, r * 0.35); X.fillStyle = 'rgba(140,120,100,.5)'; X.fill(); }
}

// world positions of the two hands (and what they do) at time t
function c2m_L(t) {
  const T = c2m_T(), s = C2M_SEAM[0];
  const e = easeOut((t - T.outL) / 0.3);
  let p = [lerp(C2M_LROOT[0], s[0] - 10, e), lerp(C2M_LROOT[1], s[1] - 4, e)], ang = Math.atan2(s[1] - C2M_LROOT[1], s[0] - C2M_LROOT[0]), grip = clamp((t - T.grip + 0.1) / 0.15), point = false;
  const pu = ease((t - T.pull0) / (T.pull1 - T.pull0)); p = [lerp(p[0], 690, pu), lerp(p[1], 560, pu)]; ang = lerp(ang, 0.15, pu);
  const bu = ease((t - T.bend0) / (T.bend1 - T.bend0)) * (t < T.spring ? 1 : 0); p = [p[0] + 70 * bu, p[1] - 30 * bu]; ang += -0.35 * bu;   // pushes the ends together: the bar bows
  const lay = ease((t - T.lay0) / (T.lay1 - T.lay0)); p = [lerp(p[0], 820, lay), lerp(p[1], 634, lay)]; ang = lerp(ang, 0.25, lay);
  if (t > T.lay1) { const u = ease((t - T.lay1) / 0.3); p = [lerp(820, 812, u), lerp(634, 628, u)]; ang = lerp(0.25, 0.55, u); grip = lerp(1, 0.6, u); }   // presses the end on the shelf
  if (t > T.hits[2] + 0.15) { const u = ease((t - T.hits[2] - 0.15) / 0.3); p = [lerp(p[0], 790, u), lerp(p[1], 640, u)]; ang = lerp(ang, 0.15, u); grip = lerp(grip, 1, u); }   // takes the grip
  if (t > T.trace0 - 0.25 && t < T.back + 0.3) {                // the fingertip runs along the inner edge, grip to tip
    const tr = clamp((t - T.trace0) / (T.trace1 - T.trace0)), tip = c2m_edgeAt(t, tr), ctr = c2m_apply(c2m_skMat(t), [C2M_SK.ix, C2M_SK.iy]), dl = Math.hypot(tip[0] - ctr[0], tip[1] - ctr[1]) || 1, dir = [(tip[0] - ctr[0]) / dl, (tip[1] - ctr[1]) / dl], a = Math.atan2(dir[1], dir[0]);
    const hp = [tip[0] - dir[0] * 98, tip[1] - dir[1] * 98], inU = ease((t - T.trace0 + 0.25) / 0.25), outU = ease((t - T.back) / 0.3), u = inU * (1 - outU);
    p = [lerp(p[0], hp[0], u), lerp(p[1], hp[1], u)]; ang = lerp(ang, a, u); point = u > 0.45; grip = point ? 0 : grip * (1 - u);
  }
  if (t > T.back + 0.3) return { fist: c2m_fistAt(t), out: true };
  return { p, ang, grip, point, out: e > 0, thumb: 1 };
}
function c2m_R(t) {
  const T = c2m_T(), s = C2M_SEAM[C2M_SEAM.length - 1], h = T.hits;
  const e = easeOut((t - T.outR) / 0.3);
  let p = [lerp(C2M_RROOT[0], s[0] + 10, e), lerp(C2M_RROOT[1], s[1] - 4, e)], ang = Math.atan2(s[1] - C2M_RROOT[1], s[0] - C2M_RROOT[0]), grip = clamp((t - T.grip + 0.06) / 0.15);
  const pu = ease((t - T.pull0) / (T.pull1 - T.pull0)); p = [lerp(p[0], 1250, pu), lerp(p[1], 560, pu)]; ang = lerp(ang, Math.PI - 0.15, pu);
  const bu = ease((t - T.bend0) / (T.bend1 - T.bend0)) * (t < T.spring ? 1 : 0); p = [p[0] - 70 * bu, p[1] - 30 * bu]; ang += 0.35 * bu;
  const lay = ease((t - T.lay0) / (T.lay1 - T.lay0)); p = [lerp(p[0], 1290, lay), lerp(p[1], 634, lay)]; ang = lerp(ang, Math.PI - 0.1, lay);
  const fu = ease((t - T.fold0) / (T.fold1 - T.fold0)); p = [lerp(p[0], 1110, fu), lerp(p[1], 622, fu) - Math.sin(Math.PI * fu) * 110]; ang = lerp(ang, Math.PI + 0.25, fu);   // folds the end back over in an arc
  let rock = null;
  if (t > T.fold1) {                                               // lets go, reaches to the boulder in the wall, pries it out
    const u = ease((t - T.fold1) / (T.reach1 - T.fold1)); grip = Math.max(1 - clamp((t - T.fold1) / 0.06), clamp((t - T.reach1 + 0.04) / 0.08));
    p = [lerp(1110, C2M_ROCKW[0], u), lerp(622, C2M_ROCKW[1] - 72, u) - Math.sin(Math.PI * u) * 30]; ang = lerp(Math.PI + 0.25, Math.PI / 2, u);
  }
  if (t > T.pry) {                                                 // the boulder: up, down on the bar three times, held ready, then down on the edge
    const UP = [1170, 300], X0 = [C2M_ROCKW[0], C2M_ROCKW[1] - 72], dn = i => [C2M_HITX[i], 637 - 55 - 72], HOLD = [1230, 380];
    const sm = c2m_edgeAt(t, 0.5), SM = [sm[0] + 4, sm[1] - 58 - 72], TOP = [1110, 250];
    const keys = [[T.pry, ...X0], [T.pry + 0.07, X0[0] - 10, X0[1] - 30], [h[0] - 0.1, ...UP], [h[0], ...dn(0)], [h[0] + 0.07, ...dn(0)],
      [h[1] - 0.14, ...UP], [h[1], ...dn(1)], [h[1] + 0.07, ...dn(1)], [h[2] - 0.17, UP[0] + 10, UP[1] - 20], [h[2], ...dn(2)], [h[2] + 0.1, ...dn(2)],
      [h[2] + 0.55, ...HOLD], [T.raise0, ...HOLD], [T.raise0 + 0.38, ...TOP], [T.smash, ...SM]];
    const fast = new Set([h[0], h[1], h[2], T.smash]);
    const at = tt => { if (tt <= keys[0][0]) return keys[0].slice(1); for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (tt <= b[0]) { const u = (tt - a[0]) / Math.max(1e-3, b[0] - a[0]); const k = fast.has(b[0]) ? easeIn(u) : ease(u); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; } } return keys[keys.length - 1].slice(1); };
    p = at(t); ang = Math.PI / 2; grip = 1; rock = [p[0], p[1] + 72];
    if (t < T.smash) p = [p[0], p[1] + Math.sin((t - h[2]) * 2.4) * 4 * (t > h[2] + 0.55 ? 1 : 0)];
    if (t > T.smash) {                                             // the boulder bursts on the blade; the open hand lifts away and sinks back into the wall
      rock = null; const u = ease((t - T.smash - 0.06) / 0.4); grip = 1 - u * 0.8;
      p = [lerp(SM[0], 1180, u), lerp(SM[1], 470, u)]; ang = lerp(Math.PI / 2, Math.PI * 0.85, u);
      const sk = ease((t - T.sinkR0) / (T.sinkR1 - T.sinkR0)); p = [lerp(p[0], C2M_RROOT[0], sk), lerp(p[1], C2M_RROOT[1], sk)];
      return { p, ang, grip, rock, out: sk < 0.96, thumb: -1, hole: 1 - ease((t - T.sinkR1) / 0.4) };
    }
  }
  return { p, ang, grip, rock, out: e > 0, thumb: -1, hole: 1 };
}
// the raised fist round the grip (with the blade): the forearm from the left root, the palm, the blade, the fingers over the grip
function c2m_fistArm(t, h, glint) {
  const k = h.k, rx = C2M_LROOT[0], ry = C2M_LROOT[1], wx = h.x + 10 * k, wy = h.y + 70 * k, dx = wx - rx, dy = wy - ry, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const M = c2m_skMat(t), [bx, by] = c2m_apply(M, [C2M_SK.cx, C2M_SK.cy - 40]);
  { const g = X.createRadialGradient(bx, by, 10, bx, by, 300); g.addColorStop(0, `rgba(200,215,230,${0.12 + 0.18 * glint})`); g.addColorStop(1, 'rgba(200,215,230,0)'); X.fillStyle = g; X.fillRect(bx - 310, by - 310, 620, 620); }
  X.save(); X.lineJoin = 'round';
  c2m_hole(rx, ry);
  P([[rx + nx * 70, ry + ny * 70], [wx + nx * 46 * k, wy + ny * 46 * k], [wx - nx * 46 * k, wy - ny * 46 * k], [rx - nx * 70, ry - ny * 70]]); X.fillStyle = C2M_SC; X.fill(); X.lineWidth = 6; X.strokeStyle = C2M_SCD; X.stroke();
  X.strokeStyle = 'rgba(30,22,16,.6)'; X.lineWidth = 4; for (const f of [0.3, 0.55, 0.78]) { const cx = rx + dx * f, cy = ry + dy * f; X.beginPath(); X.moveTo(cx + nx * 30, cy + ny * 30); X.lineTo(cx + nx * 6 + dx * 0.03, cy + ny * 6 + dy * 0.03); X.lineTo(cx - nx * 20, cy - ny * 20); X.stroke(); }
  ell(h.x + 6 * k, h.y + 24 * k, 70 * k, 62 * k); X.fillStyle = C2M_SC; X.fill(); X.lineWidth = 6; X.strokeStyle = C2M_SCD; X.stroke();   // the palm behind the grip
  X.save(); X.transform(...M); c2m_sickleShape(1, clamp(glint)); X.restore();
  const vert = h.up;                                                // finger rolls lie across the grip: along it while lying, across it when raised
  for (let f = 0; f < 4; f++) { X.save(); X.translate(h.x, h.y); X.rotate(lerp(Math.PI / 2, 0, vert)); rr(-46 * k, -28 * k + f * 24 * k, 92 * k, 26 * k, 13 * k); X.fillStyle = shade(C2M_SC, 1.06 - f * 0.04); X.fill(); X.lineWidth = 4; X.strokeStyle = C2M_SCD; X.stroke(); X.restore(); }
  X.save(); X.translate(h.x + 40 * k, h.y - 26 * k); X.rotate(-0.5); rr(-16 * k, -12 * k, 64 * k, 28 * k, 14 * k); X.fillStyle = shade(C2M_SC, 1.12); X.fill(); X.lineWidth = 4; X.strokeStyle = C2M_SCD; X.stroke(); X.restore();
  X.restore();
}

// ---------- the children ----------
// Where c2_deep leaves them (its CONTINUITY "Ended", 27 Nov): the Titans' back row on the floor (feet 905, s 0.5), Kronos crouched at
// the front of the pile facing left (1030, 1032, s 0.6), the Cyclopes huddled front-left, Cottus on the left, Briareos and Gyes on the
// right with their arms wrapped round themselves; all awake, worried, looking up at her. Same places, same scales (c2_deep's constants).
const C2M_BY = 905, C2M_TS = 0.5;
const C2M_TI = { 3: { x: 712, flip: false, lean: 0.12 }, 0: { x: 778, flip: false, lean: 0 }, 4: { x: 844, flip: true, lean: -0.12 },
  1: { x: 930, flip: false, lean: 0.04 }, 2: { x: 1004, flip: true, lean: -0.04 }, 5: { x: 1094, flip: false, lean: 0.05 }, 10: { x: 1212, flip: true, lean: 0.12 },
  6: { x: 1292, flip: false, lean: 0.08 }, 7: { x: 1356, flip: true, lean: -0.06 }, 8: { x: 1420, flip: false, lean: 0.07 }, 9: { x: 1482, flip: true, lean: -0.1 } };
const C2M_ORDER = [3, 4, 0, 2, 1, 5, 10, 6, 7, 8, 9];
const C2M_CY = [{ x: 470, y: 1018, s: 0.86, flip: false }, { x: 562, y: 968, s: 0.8, flip: false }, { x: 650, y: 1022, s: 0.86, flip: true }];   // Brontes, Steropes, Arges
const C2M_HH = [{ x: 300, y: 1008, s: 1.22, flip: false }, { x: 1545, y: 938, s: 1.06, flip: true }, { x: 1620, y: 1012, s: 1.22, flip: true }];   // Cottus, Briareos, Gyes
const C2M_KR = { x: 1030, y: 1032, s: 0.6 };
const C2M_POOL = { x: 822, y: 1046, rx: 92 };
const C2M_DIM = 0.3;                                               // the dark of the deep on the figures
const c2m_brow = (kind, flip, a = 1) => (kind === 'frown' ? -a : kind === 'worry' ? a : 0) * (flip ? -1 : 1);   // god() reverses the brow on a flipped figure
const c2m_bump = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
function c2m_tilted(x, y, a, fn) { X.save(); X.translate(x, y); X.rotate(a); X.translate(-x, -y); const g = fn(); X.restore(); return g; }
function c2m_rot(x, y, a, p) { const dx = p[0] - x, dy = p[1] - y, c = Math.cos(a), s = Math.sin(a); return [x + dx * c - dy * s, y + dx * s + dy * c]; }
const c2m_armTo = (x, y, s, side, tx, ty, drop) => { const sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s, L = 150 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };
const c2m_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// the light the children see: the glowing metal (pull, hammer), the blade in the beam (lift, sons)
function c2m_light(t) { const T = c2m_T(); if (t < T.grip) return 0.15; if (t < T.hits[2] + 0.4) return 0.6 + 0.4 * c2m_heat(t); if (t < T.catch) return 0.35; return 0.85; }
function c2m_eyeGlint(g, s, flip, lookUp, a) {                     // the glow caught in two open eyes
  if (a <= 0) return; const f = flip ? -1 : 1, [hx, hy] = g.head;
  for (const k of [-1, 1]) { const ex = hx + f * 13 * s + k * 20 * s, ey = hy + 2 * s - lookUp * 5 * s; circ(ex + f * 1.5 * s, ey - 3 * s, 2.4 * s); X.fillStyle = `rgba(255,236,200,${a})`; X.fill(); }
}
function c2m_cycGlow(t, x, y, s, a) { if (a <= 0) return; const p = 0.85 + 0.15 * Math.sin(twos(t) * 3 + x); const g = X.createRadialGradient(x, y, 2, x, y, 80 * s);
  g.addColorStop(0, `rgba(255,190,90,${0.6 * p * a})`); g.addColorStop(0.4, `rgba(255,150,60,${0.22 * p * a})`); g.addColorStop(1, 'rgba(255,140,50,0)'); X.fillStyle = g; circ(x, y, 80 * s); X.fill(); }
// where the children look: at the metal in her hands (pull, hammer), up at the raised blade (lift), at her (sons)
function c2m_lookAt(t, x) { const T = c2m_T(); const tx = t < T.vLift ? 980 : 700; return clamp((tx - x) / 500, -1, 1) * 0.8; }

// a Titan in the back row
function c2m_titan(t, i) {
  const T = c2m_T(), P = C2M_TI[i], s = C2M_TS, x = P.x, y = C2M_BY + DEEP_SHAKE.y * 0.6, son = i <= 4;
  let flip = P.flip;
  const flinch = [T.outL, T.spring, T.shelf, ...T.hits, T.smash], jolt = c2m_jolt(t, flinch);
  let tilt = (i === 10 ? 0.12 : 0.4 * P.lean) + jolt + 0.012 * Math.sin(twos(t) * 0.9 + i * 1.7);
  let headTilt = -0.38, lookUp = 1, look = 0, eyes = 'open', mouth = 'frown', brow = c2m_brow('worry', flip), acc = null, L = 'cradle', R = 'cradle';
  if (t > T.outL - 0.05) { const u = ease((t - T.outL + 0.05) / 0.3); look = c2m_lookAt(t, x) * u; lookUp = lerp(1, 0.55, u); headTilt = lerp(-0.38, -0.22, u); mouth = 'flat'; }   // her hands break out: they watch the metal
  if (c2m_blip(t, T.outL, 0.5)) { eyes = 'big'; mouth = 'O'; }                                    // the stone hands burst from the wall: a start
  if (flinch.some(h => c2m_blip(t, h - 0.02, 0.2))) { eyes = 'closed'; headTilt += 0.12; }         // a flinch at each blow
  if (t > T.hits[0] - 0.1 && t < T.hits[2] + 0.5) { headTilt += 0.1; brow = c2m_brow('worry', flip, 1.2); }   // they duck under the sparks
  if (i === 3 || i === 1) R = poseAt(t, [[0, 'cradle'], [T.hits[0] - 0.12, 'block'], [T.hits[2] + 0.4, 'cradle']], 0.25);   // Hyperion and Coeus throw a forearm up
  if (t > T.vLift) { const u = ease((t - T.vLift) / 0.4); lookUp = lerp(lookUp, 1, u); headTilt = lerp(headTilt, -0.32, u); look = lerp(look, c2m_lookAt(t, x), u); }   // up at the raised blade
  if (T.gasp.some((g, k) => i % 3 === k && c2m_blip(t, g, 0.55))) { mouth = 'O'; eyes = 'big'; }   // the hushed gasp on "weapon"
  if (i === 0) { L = [0.5, 0.1]; R = [0.49, -0.12]; }                                              // Oceanus: an arm still round Iapetus (as c2_deep left him)
  if (i === 5) {                                                                                    // Theia: a hand at her chest; on "She had a weapon" it goes to her mouth
    const m = ease((t - T.shake0) / 0.2);
    R = c2m_mix(poseOf('fist'), [-0.32, -0.47], m); if (t < T.outL) { look = 0.8; lookUp = 0.4; }
    if (m > 0.5) { eyes = 'big'; mouth = 'flat'; }
  }
  if (i === 10) {                                                                                   // Rhea: her right palm flat on the rock (as c2_deep left her); she gasps at the blade
    R = c2m_armTo(x, y, s, 1, ...c2m_rot(x, y, -tilt, [x + 16, y + 2]), 88 * s);
    if (t > T.rheaWake && t < T.rheaWake + 0.55) { eyes = 'big'; mouth = 'O'; }
  }
  if (son && t > T.bSons) { if (c2m_blip(t, T.bSons + 0.15 + i * 0.09, 0.13)) eyes = 'closed'; brow = c2m_brow('worry', flip, 1.2); }   // the sons blink up at her
  const aw = k => ease((t - T.away - k * 0.08) / 0.3);
  if (i === 1 && t > T.away) { const u = aw(0); if (u > 0.5) flip = !flip; headTilt = lerp(headTilt, 0.4, u); lookUp = lerp(lookUp, -0.6, u); look = 0; if (u > 0.5) eyes = 'half'; }   // Coeus turns his face away
  if (i === 2 && t > T.away) { const u = aw(1); L = poseAt(t, [[0, 'cradle'], [T.away + 0.08, 'block']], 0.3); headTilt = lerp(headTilt, 0.3, u); if (u > 0.5) eyes = 'closed'; }   // Crius hides his eyes
  if (i === 4 && t > T.away) { const u = aw(2); headTilt = lerp(headTilt, 0.45, u); lookUp = lerp(lookUp, -0.8, u); look = 0; if (u > 0.5) eyes = 'half'; }   // Iapetus bows his head
  if (i === 0 && t > T.away) { const u = aw(1.5); lookUp = lerp(lookUp, 0, u); if (u > 0.5) eyes = 'half'; }   // Oceanus lowers his eyes
  if (i === 3 && t > T.use) acc = 'sweat';                                                              // Hyperion keeps staring, and sweats
  const g = c2m_tilted(x, y, tilt, () => TITAN(i, { t, x, y, s, flip, dim: C2M_DIM, pose: 'crouch', blink: false, eyes, mouth, brow, acc, look, lookUp, tilt: headTilt, L, R }));
  g.head = c2m_rot(x, y, tilt, g.head);
  if (eyes === 'open' || eyes === 'big') c2m_eyeGlint(g, s, flip, lookUp, 0.8 * c2m_light(t));
  return g;
}
// Kronos at the front of the pile, facing left: never blinks, never flinches
function c2m_kronos(t) {
  const T = c2m_T(), { x, s } = C2M_KR, y = C2M_KR.y + DEEP_SHAKE.y * 0.6, lean = 0.03 + 0.01 * Math.sin(twos(t) * 0.7);
  let tilt = -0.32, lookUp = 1, look = -0.2, eyes = 'half', bk = 1.3, mouth = 'frown', R = 'cradle';
  if (t > T.outL) { const u = ease((t - T.outL) / 0.4); eyes = 'open'; lookUp = lerp(1, 0.6, u); tilt = lerp(-0.32, -0.2, u); look = lerp(-0.2, -0.1, u); bk = 1.0; }   // he watches the metal, eyes open
  if (t > T.vLift) { const u = ease((t - T.vLift - 0.1) / 0.5); lookUp = lerp(lookUp, 1, u); tilt = lerp(tilt, -0.3, u); look = lerp(look, -0.5, u); }   // up at the blade
  if (t > T.kHead) { const u = ease((t - T.kHead) / 0.35); tilt = lerp(tilt, -0.42, u); bk = 1.5; look = lerp(look, -0.3, u); }   // "a son willing": he lifts his head and holds her gaze
  if (t > T.use) eyes = 'half';                                                                           // "use it": cold
  if (t > T.kFist) R = poseAt(t, [[0, 'cradle'], [T.kFist, 'fist']], 0.35);                              // and his fist closes
  const g = c2m_tilted(x, y, lean, () => KRONOS({ t, x, y, s, flip: true, dim: lerp(0.08, 0.0, c2m_light(t)), pose: 'crouch', eyes, blink: false, mouth, brow: c2m_brow('frown', true, bk), look, lookUp, tilt, L: 'cradle', R }));
  g.head = c2m_rot(x, y, lean, g.head);
  if (eyes === 'open') c2m_eyeGlint(g, s, true, lookUp, 0.85 * c2m_light(t));
  return g;
}
// a Cyclops in the huddle front-left
function c2m_cyclops(t, i) {
  const T = c2m_T(), P = C2M_CY[i], s = P.s, x = P.x, flip = P.flip, f = flip ? -1 : 1, y = P.y + DEEP_SHAKE.y * 0.6, tt = twos(t);
  let look = c2m_lookAt(t, x), lookY = -0.75, eyes = 'open', mouth = 'frown', headTilt = -0.18, L = 'cradle', R = 'cradle', jolt = c2m_jolt(t, [T.outL, T.spring, ...T.hits, T.smash], 0.025);
  const lean = f * 0.06 + 0.02 * Math.sin(tt * 1.1 + i);
  if (t > T.outL) lookY = -0.4;
  if (i === 0 && t > T.grip) { headTilt = -0.05; if (t > T.vHammer - 0.2 && t < T.vLift) { eyes = 'big'; mouth = 'O'; } }   // Brontes leans in: a smith, wide-eyed at the forging
  if (i === 2 && t > T.hits[0] - 0.12 && t < T.hits[2] + 0.4) L = 'block';                         // Arges throws a forearm over his eye at the sparks
  if (t > T.vLift) { lookY = -1; headTilt = -0.2; }
  if (i === 1) {                                                                                    // Steropes: a hand on Arges's shoulder (as c2_deep left him); on "had a weapon" he shakes it
    const tg = C2M_CY[2], jab = t > T.nudge - 0.05 && t < T.nudge + 0.5 ? Math.max(0, Math.sin((t - T.nudge) * 22)) * 14 : 0;
    R = c2m_armTo(x, y, s, 1, tg.x - 34 + jab, tg.y - 196, 88 * s); if (t > T.nudge - 0.1 && t < T.nudge + 0.6) look = 0.9;
  }
  if (i === 2) { if (t > T.nudge && t < T.nudge + 0.4) jolt += Math.sin((t - T.nudge) * 25) * 0.05 * Math.exp(-(t - T.nudge) * 6);
    if (c2m_blip(t, T.nudge + 0.06, 0.3)) { mouth = 'O'; look = -0.8; lookY = 0; } if (c2m_blip(t, T.argesWake, 0.45)) eyes = 'big'; }   // Arges jolts, grunts, looks round, then up
  const g = c2m_tilted(x, y, lean + jolt, () => CYCLOPS(i, { t, x, y, s, flip, dim: 0.2, pose: 'crouch', blink: false, eyes, mouth, look, lookY, tilt: headTilt, L, R, brow: c2m_brow('worry', flip) }));
  const [hx, hy] = c2m_rot(x, y, lean + jolt, g.head);
  c2m_cycGlow(t, hx + f * 8 * s, hy - 4 * s, s, 0.6 + 0.4 * c2m_light(t));
  return g;
}
// the Hundred-Handers as c2_deep draws them: arms wrapped round themselves in two thick bands ending in c2_hundred's open hands, a crowd
// of faces with hair caps; Gyes, nearest the sparks, throws his arms up over his heads (open hands) on "a great sickle"
function c2m_handAt(x, y, a, s, col, u, k) {
  if (typeof c2hh_handAt === 'function') return c2hh_handAt(x, y, a, s, col, u, k);
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;                // c2_hundred's open hand: palm, four spread fingers, the thumb out
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
const C2M_HSKIN = ['#b09470', '#9a7060', '#8a948a'];
const c2m_dk = (c, u) => mixHex(c, '#000000', u), c2m_lt = (c, u) => mixHex(c, '#ffffff', u);
function c2m_limb(sx, sy, ex, ey, hx, hy, s, col, ol, k, fa, open = 0.45) {
  X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 38 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  X.strokeStyle = col; X.lineWidth = 31 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke();
  X.lineWidth = 27 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke(); circ(ex, ey, 16 * s); X.fillStyle = col; X.fill();
  const nx = -(hy - ey), ny = hx - ex, nn = Math.hypot(nx, ny) || 1, o = 7 * s * (ny / nn < 0 ? 1 : -1);
  X.strokeStyle = c2m_lt(col, 0.16); X.lineWidth = 4.5 * s; X.beginPath(); X.moveTo(lerp(ex, hx, 0.2) + nx / nn * o, lerp(ey, hy, 0.2) + ny / nn * o); X.lineTo(lerp(ex, hx, 0.72) + nx / nn * o, lerp(ey, hy, 0.72) + ny / nn * o); X.stroke();
  c2m_handAt(hx, hy, fa, s * 1.3, c2m_lt(col, 0.06), open, k);
}
// the two bands (c2_deep's c2d_wrap): a knee hug and a self-hug; up 0..1 lifts the self-hug pair over his heads, hands open
function c2m_wrap(t, x, shY, s, sk, sq, i, up) {
  const tt = twos(t), ol = c2m_dk(sk, 0.58), b = k => Math.sin(tt * 1.6 + k + i) * 1.5 * s;
  for (const k of [-1, 1]) { const sx = x + k * 62 * s, sy = shY + 52 * s, ex = x + k * (104 - 6 * sq) * s, ey = shY + 122 * s + b(k), hx = x - k * (60 - 5 * sq) * s, hy = shY + 166 * s + b(k);
    c2m_limb(sx, sy, ex, ey, hx, hy, s, c2m_dk(sk, 0.04), ol, k, Math.atan2(hy - ey, hx - ex) + k * 0.55); }
  for (const k of [-1, 1]) { const u = ease(up), sx = x + k * 56 * s, sy = shY + 14 * s;
    const ex = lerp(x + k * (26 - 4 * sq + 6) * s, x + k * 128 * s, u), ey = lerp(shY + (104 - 4 * sq) * s + b(k + 2), shY - 70 * s, u);
    const hx = lerp(x - k * (52 - 4 * sq) * s, x + k * 70 * s, u), hy = lerp(shY + 14 * s + b(k + 2), shY - 190 * s, u);
    c2m_limb(sx, sy, ex, ey, hx, hy, s, c2m_lt(sk, 0.05), ol, k, lerp(-Math.PI / 2 - k * 0.5, -Math.PI / 2 - k * 0.35, u), lerp(0.45, 1, u)); }
}
// extra arms that rise from behind him for the shield (drawn behind the body, so they slide up out of it), open hands up
function c2m_shieldArms(t, x, shY, s, sk, u) {
  if (u <= 0.01) return; const tt = twos(t), ol = c2m_dk(sk, 0.58), col = c2m_dk(sk, 0.08);
  for (const [k, a0, L0] of [[-1, 0.62, 230], [1, 0.62, 230], [-1, 0.22, 250], [1, 0.22, 250]]) {
    const a = -Math.PI / 2 + k * (a0 + 0.04 * Math.sin(tt * 2.3 + a0 * 9)), L = L0 * s * ease(u), ax = x + k * 30 * s, ay = shY + 30 * s, hx = ax + Math.cos(a) * L, hy = ay + Math.sin(a) * L;
    X.lineCap = 'round'; X.strokeStyle = ol; X.lineWidth = 34 * s; X.beginPath(); X.moveTo(ax, ay); X.lineTo(hx, hy); X.stroke();
    X.strokeStyle = col; X.lineWidth = 27 * s; X.beginPath(); X.moveTo(ax, ay); X.lineTo(hx, hy); X.stroke();
    c2m_handAt(hx, hy, a, s * 1.3, c2m_lt(col, 0.06), 1, k); }
}
// the crowd of heads (c2_deep's c2d_crowd, awake): each a face with the hair cap, eyes, brows, a mouth; sq 0..1 screws them shut
function c2m_crowd(t, i, x, headX, headY, shY, s, sk, hair, tilt, sq, up) {
  const tt = twos(t), R = 58 * s, heads = [];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2);
    heads.push([headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), headY + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s, R * 0.62, h, k]); }
  heads.sort((a, b) => a[1] - b[1]);
  X.save(); X.translate(x, shY - 20 * s); X.rotate(tilt); X.translate(-x, -(shY - 20 * s));
  for (const [hx, hy, r, h, k] of heads) {
    const hs = c2m_lt(sk, 0.03 * ((h % 3) - 1) + 0.02), side = k * (0.3 + 0.5 * rnd(h * 7 + i)), lx = side * 0.3, ly = -up;
    const ox = lx * 7 * s, oy = ly * (ly < 0 ? 6 : 4) * s;
    circ(hx, hy, r); X.fillStyle = hs; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = c2m_dk(sk, 0.5); X.stroke();
    X.save(); circ(hx, hy, r); X.clip(); X.fillStyle = hair; X.fillRect(hx - r, hy - r, 2 * r, r * 0.62 + oy * 0.4); X.restore();
    const shut = sq > 0.4 || blinkAt(t, 300 + i * 13 + h * 7);
    for (const k2 of [-1, 1]) { const ex = hx + ox + k2 * 10 * s, ey = hy + 3 * s + oy;
      if (shut) line(ex - 4.5 * s, ey + 1 * s, ex + 4.5 * s, ey + 1 * s, 3 * s, DARK); else { ell(ex, ey, 3.8 * s, 5 * s); X.fillStyle = DARK; X.fill(); }
      const ix = ex - k2 * 5.5 * s, ox2 = ex + k2 * 5.5 * s; line(ix, ey - 9 * s - 2.7 * s, ox2, ey - 9 * s + 0.9 * s, 2.8 * s, c2m_dk(hair, 0.2)); }
    const my = hy + 17 * s + oy * 0.6;
    if ((sq > 0.4 && h % 2 === 0) || h % 3 === 0) { ell(hx + ox, my, 4 * s, 4.5 * s); X.fillStyle = '#3a1a18'; X.fill(); }
    else { X.beginPath(); X.moveTo(hx + ox - 6 * s, my + 2 * s); X.quadraticCurveTo(hx + ox, my - 3 * s, hx + ox + 6 * s, my + 2 * s); X.lineWidth = 3 * s; X.strokeStyle = DARK; X.stroke(); }
  }
  X.restore();
}
function c2m_hundred(t, i) {
  const T = c2m_T(), P = C2M_HH[i], s = P.s, y = P.y + DEEP_SHAKE.y * 0.6, f = P.flip, tt = twos(t);
  const dim = 0.25, sk = mixHex(C2M_HSKIN[i], '#0b0b14', dim), hair = mixHex('#4a4038', '#0b0b14', dim);
  const sh = i === 2 ? ease((t - T.shield) / 0.22) * (1 - ease((t - T.bEdge - 0.3) / 1.0)) : 0;
  const sq = Math.max(sh, ...[T.outL, T.spring, ...T.hits, T.smash].map(h => c2m_bump(t, h - 0.02, 0.35)));   // the heads screw their eyes shut at each blow
  const lean = (f ? -1 : 1) * 0.04 + 0.015 * Math.sin(tt * 0.8 + i) + c2m_jolt(t, [T.outL, ...T.hits, T.smash], 0.02);
  const tilt = -0.22 + 0.1 * sq, up = t > T.vLift ? 1 : t > T.outL ? 0.6 : 1;
  return c2m_tilted(P.x, y, lean, () => {
    const br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, shY = y - 202 * s + br * 0.5, headY = shY - 72 * s + br;
    c2m_shieldArms(t, P.x, shY, s, sk, sh);
    c2m_crowd(t, i, P.x, P.x, headY, shY, s, sk, hair, tilt * (f ? -1 : 1), sq, up);
    const g = HUNDRED(i, { t, x: P.x, y, s, flip: f, pose: 'crouch', arms: 0, heads: 0, eyes: sq > 0.4 ? 'closed' : 'open', blink: false, mouth: sq > 0.4 ? 'O' : 'frown',
      brow: c2m_brow('worry', f, 0.7), lookUp: 0.9 * up, tilt, L: [0, 0.55], R: [0, 0.55], dim });
    c2m_wrap(t, P.x, shY, s, sk, sq * 0.6, i, sh);
    return g; });
}

// the whole hollow at time t (every view draws the same world)
function c2m_place(t, o = {}) {
  const T = c2m_T(), out = {}, light = c2m_light(t), ba = c2m_beamA(t);
  let vein = 0.5 + 0.35 * c2m_veinGlow(t); for (const h of [...T.hits, T.smash]) if (t > h) vein += 0.6 * Math.exp(-(t - h) * 3);   // the walls' veins flare on each strike
  PLACES.deep(t, { gaia: c2m_gaia(t), gaiaA: 1, gaiaPush: 0.88, sides: 1, pool: C2M_POOL, quake: c2m_quake(t), light: 0, glowSeam: clamp(vein),
    back: () => {
      const Lh = c2m_L(t), Rh = c2m_R(t);
      c2m_glare(t);
      if (ba > 0) { X.save(); screen(); X.fillStyle = `rgba(6,4,3,${0.32 * ba})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }   // the hollow darkens round the one light
      X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.globalAlpha = 0.55; X.strokeStyle = '#24180e'; X.lineWidth = 12; X.beginPath(); c2m_spline(C2M_SEAM).forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke(); X.restore();   // the vein's groove
      if (t < T.grip + 0.3) { const r = 220 + 150 * Math.min(1, c2m_pulse(t)), g = X.createRadialGradient(960, 560, 20, 960, 560, r); g.addColorStop(0, `rgba(200,220,255,${0.4 * c2m_veinGlow(t)})`); g.addColorStop(1, 'rgba(200,220,255,0)'); X.fillStyle = g; X.fillRect(960 - r, 560 - r, 2 * r, 2 * r); }   // the vein lights the rock (and her chin) round it; each heartbeat swells the light
      c2m_rockInWall(t); c2m_shelf(t); c2m_pebbles(t);
      c2m_rubble(t, C2M_LROOT[0], C2M_LROOT[1], T.outL); c2m_rubble(t, C2M_RROOT[0], C2M_RROOT[1], T.outR); c2m_rubble(t, C2M_ROCKW[0], C2M_ROCKW[1], T.pry); c2m_rubble(t, C2M_RROOT[0], C2M_RROOT[1], T.sinkR1 - 0.1);
      if (!Lh.fist && Lh.out) c2m_hole(C2M_LROOT[0], C2M_LROOT[1]);
      if (Rh.out || (Rh.hole || 0) > 0) c2m_hole(C2M_RROOT[0], C2M_RROOT[1], Rh.out ? 1 : Rh.hole);
      if (Lh.out && !Lh.fist) c2m_arm(C2M_LROOT, Lh.p); if (Rh.out) c2m_arm(C2M_RROOT, Rh.p);
      c2m_beam(t, ba);
      if (!Lh.fist) c2m_metal(t, Lh, Rh);
      if (Lh.fist) c2m_fistArm(t, Lh.fist, c2m_glint(t) + 0.25 + 0.1 * Math.sin(twos(t) * 2.1));
      else if (Lh.out) c2m_hand(Lh.p[0], Lh.p[1], Lh.ang, { grip: Lh.grip, point: Lh.point, thumb: Lh.thumb });
      if (Rh.rock) c2m_boulder(Rh.rock[0], Rh.rock[1]);
      if (Rh.out) c2m_hand(Rh.p[0], Rh.p[1], Rh.ang, { grip: Rh.grip, thumb: Rh.thumb });
      const sm = c2m_edgeAt(Math.min(t, T.up0 - 0.01), 0.5); c2m_shards(t, sm[0], sm[1] - 30, T.smash);
      if (t > T.trace0 && t < T.run + 0.8) c2m_teethGlints(t);
      // (fixA, 1 Dec) the blade's glint is the cast's star, drawn with the blade (c2m_sickleGleam): no second star here
      T.hits.forEach((h, i) => { c2m_sparks(t, C2M_HITX[i], 627, h, 26, 1.3); c2m_sparks(t, C2M_HITX[i], 627, h + 0.04, 12, 0.7, 0.5); });
      out.L = Lh; out.R = Rh;
    },
    cast: () => {
      out.H = []; out.H[1] = c2m_hundred(t, 1);                                                    // c2_deep's drawing order: Briareos behind on the right,
      out.T = []; for (const i of C2M_ORDER) out.T[i] = c2m_titan(t, i);                              // the Titans' back row, the Cyclopes, Cottus and Gyes, Kronos in front
      out.C = []; for (const i of [1, 0, 2]) out.C[i] = c2m_cyclops(t, i);
      out.H[0] = c2m_hundred(t, 0); out.H[2] = c2m_hundred(t, 2);
      out.K = c2m_kronos(t);
      if (t > T.catch - 0.2) { const u = ease((t - T.catch + 0.2) / 0.5); X.save(); X.globalCompositeOperation = 'lighter';   // the blade's pale light on their faces
        const g = X.createRadialGradient(700, 760, 40, 700, 760, 700); g.addColorStop(0, `rgba(120,130,150,${0.2 * u})`); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(0, 300, 1600, 800); X.restore(); }
      c2m_embers(t);
      if (o.insertDark) { X.save(); screen(); const [sx, sy] = w2s(o.insertDark.x, o.insertDark.y), g = X.createRadialGradient(sx, sy, o.insertDark.r0, sx, sy, o.insertDark.r1); g.addColorStop(0, 'rgba(4,3,2,0)'); g.addColorStop(1, `rgba(4,3,2,${o.insertDark.a})`); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
    } });
  return out;
}

// ---------- 3. framings [zoom, focus x, focus y] (0..1 of the world) ----------
const c2m_f = (z, x, y) => [z, x / 1920, y / 1080];
const C2M_F = {
  seam: [c2m_f(3.1, 960, 552), c2m_f(3.4, 960, 548)],             // insert: her stone mouth and chin at the top, the vein in the rock under them (slow push in)
  pull: [c2m_f(1.55, 990, 480), c2m_f(1.58, 985, 482)],            // medium: her whole face, both hands, the children's heads along the bottom (Kronos below the frame)
  hammer: [c2m_f(1.1, 960, 595), c2m_f(1.12, 962, 592)],           // wide: the forge over the whole pile; Gyes on the right nearest the sparks
  edge: [c2m_f(3.35, 925, 565), c2m_f(3.5, 930, 563)],             // insert (crash zoom): the blade on the shelf, its inner edge
  lift: [c2m_f(1.12, 960, 585), c2m_f(1.15, 945, 560)],            // low medium: the blade raised into the light over her children (tilts up with it)
  sons: [c2m_f(1.43, 880, 668), c2m_f(1.45, 876, 668)],           // medium: her lowered eyes, the blade held out, the sons, Kronos at the front
};

// ---------- 4. views ----------
VIEW('c2_metal.seam', (t, V) => {
  const hh = handheld(t, 1.4, 5), [kx, ky] = c2m_kick(t); viewCam(t, V, C2M_F, hh[0] + kx, hh[1] + ky);
  c2m_place(t, { insertDark: { x: 960, y: 520, r0: 420, r1: 1100, a: 0.6 } });
});
VIEW('c2_metal.pull', (t, V) => {
  const hh = handheld(t, 1.2, 9), [kx, ky] = c2m_kick(t); viewCam(t, V, C2M_F, hh[0] + kx, hh[1] + ky);
  c2m_place(t);
  const T = c2m_T(); c2m_flash(t, T.spring, 0.12, 0.25);
});
VIEW('c2_metal.hammer', (t, V) => {                               // + beat edge ("Its edge was jagged"): a crash zoom onto the blade
  const T = c2m_T(), [kx, ky] = c2m_kick(t); viewCam(t, V, C2M_F, kx, ky, 0.16);
  const ins = t > V.beat('edge') - 0.02;
  c2m_place(t, ins ? { insertDark: { x: 935, y: 566, r0: 140, r1: 470, a: 0.75 } } : {});
  c2m_flash(t, T.hits[0], 0.18); c2m_flash(t, T.hits[1], 0.18); c2m_flash(t, T.hits[2], 0.45); c2m_flash(t, T.smash, 0.3);
});
VIEW('c2_metal.lift', (t, V) => {                                 // + beat sons ("a son willing"): her eyes lower, the camera pushes in on them
  const T = c2m_T(), hh = handheld(t, 1.0, 2); viewCam(t, V, C2M_F, hh[0], hh[1], 0.55);
  c2m_place(t);
  c2m_flash(t, T.catch, 0.2);
});

SHOT('c2_metal', {
  plan(S) {
    const T = c2m_T();
    sfx(T.t0 + 0.05, 'metal-glow-hum', 0.55);                      // the glowing vein hums
    T.pulse.slice(0, 4).forEach((p, i) => sfx(p, 'heartbeat-ambience', i % 2 ? 0.18 : 0.26));   // it pulses like a heartbeat
    sfx(T.crack, 'rock-crack', 0.35); // the crust cracks off, the bare metal flares
    sfx(T.outL, 'stone-holds', 0.7); sfx(T.outL, 'debris-fall', 0.45); // the stone hands break out of the wall
    sfx(T.grip, 'metal-tap-pin', 0.3);                             // stone fingers close on the metal
    sfx(T.pull0, 'metal-stretch-groan', 0.75);                     // pulled out like hot taffy, a low ringing groan
    sfx(T.bend0, 'stone-holds', 0.45);                             // she bends it against itself
    sfx(T.spring, 'steel-clang', 0.4); sfx(T.spring + 0.02, 'sword-draw', 0.18);   // it springs back straight with a ring
    sfx(T.shelf, 'heavy-sliding-door', 0.45); // the shelf pushes out of the wall
    sfx(T.lay1 - 0.04, 'metal-plate-drop', 0.35);                  // laid on the shelf
                  // folded double
    sfx(T.pry, 'rock-crack', 0.35); sfx(T.pry + 0.02, 'debris-fall', 0.4);   // the boulder pried out of the wall
    T.hits.forEach((h, i) => { sfx(h - 0.1, 'hammer-swing', 0.2); sfx(h, 'hammer-slam', [0.7, 0.7, 0.85][i]); sfx(h + 0.01, 'steel-clang', [0.5, 0.5, 0.6][i]); });
    sfx(T.hits[0] + 0.03, 'fire-crackle', 0.3);                    // sparks crackling across the hall
    sfx(T.shield + 0.12, 'vox-hmph', 0.35);                        // Gyes grunts as his arms go up (his heads squint)
    sfx(T.hits[2] + 0.1, 'metal-sizzle', 0.3);                     // the new blade hisses as it cools
    // the crash zoom
    sfx(T.trace0 + 0.05, 'blade-grind', 0.55);                     // the fingertip runs along the jagged edge
    sfx(T.run, 'sparkle-magic', 0.28);                             // glints run along the teeth
    // the boulder rises
    sfx(T.smash, 'stone-ceiling-burst', 0.8); sfx(T.smash + 0.02, 'debris-fall', 0.45); sfx(T.smash, 'steel-clang', 0.3);   // the boulder bursts on the edge
    sfx(T.unmarked, 'sparkle-arcade', 0.2);                        // the blade unmarked
    sfx(T.shake0, 'robes-rustle', 1.0);                            // Theia's hand flies to her mouth
    // the right arm sinks back into the rock
    sfx(T.up0, 'sword-draw', 0.6);                                 // a high clear ring as the blade is lifted
    sfx(T.catch, 'sparkle-magic', 0.2);                             // it catches the only light
    T.gasp.forEach((g, k) => sfx(g, 'gasp-male', [0.35, 0.28, 0.3][k]));   // the children's hushed gasps (their O mouths)
    sfx(T.rheaWake, 'gasp-female-surprised', 0.3);                 // Rhea gasps at the blade (her O mouth)
    sfx(T.nudge + 0.06, 'vox-hmph', 0.3);                          // Arges, shaken by the shoulder, grunts (his O mouth)
    sfx(T.unshelf, 'heavy-sliding-door', 0.25);                    // the shelf sinks back into the wall
    sfx(T.bSons + 0.08, 'sword-draw', 0.22);                       // she lowers the blade and holds it out to her sons
    sfx(T.kHead - 0.05, 'heartbeat-ambience', 0.6);                // a single low heartbeat on "a son willing"
    sfx(T.away, 'robes-rustle', 0.9);                              // the sons turn away
  },
  amb: [{ name: 'suspense-ambience', gain: 0.14 }, { name: 'bed-cave-drips', gain: 0.6 }],
});
