// c1_first (void_light), script v2.1: "After Chaos came Gaia, the wide Earth. She would become the mother of almost everything that
// followed. Deep inside her lay Tartarus, the darkest pit there was. One day, it would hold a whole generation of gods. Eros appeared as
// well, the god of love and the most beautiful of all the gods. He could make anyone weak at the knees, and overrule even the wisest mind."
// Round 2 (27 Nov), answering "it looks plain" and "more life": the land is clearly a sleeping woman (head, grass hair, shoulder, her arm
// folded in front with the hand under her chin, hip with two stone faces); something moves all the time (mist pouring off the rising
// land, clods, dust, grass waves, the pit's red glow, the glow's sparks, flowers springing up and turning after it).
// Views: chaos_wide (under the banner the dark ground heaves up out of the grey gap, mist pouring off its edge; her eyes half open on
// "wide Earth") | gaia_face (medium: her eyes open on "mother", a slow breath runs through her grass and her fingers stir, she looks up
// on "everything", smiles on "followed"; tag) | tartarus_far (cutaway: the land lifts, the cut earth shows, a crack runs down and the
// pit opens on "lay Tartarus" with a red glow; darkness pulses on "darkest", pebbles fall on "pit"; her face above turns grave; tag) |
// tartarus_fore (on her face: her eyes glance down on "One day"; the camera cranes down into the pit, where rows of faint helmeted
// figures in chains flicker on "a whole generation of gods" and fade) | eros (a golden glow pops out of the mist, brushes her cheek: she
// smiles and blushes; it dips to the ground on "god of love" and flowers spring up after it, turning to follow; tag) | eros_glow
// (close: it circles the cluster and the petals open on "the most beautiful", sparks trailing; + beat bud on "He could make anyone":
// closer, it brushes a single bud, which wobbles and bows) | mind (the stone faces on her hip glare as it rises past the little hip
// flowers, which droop on "knees"; it swirls over them, brows lift on "even", smiles on "wisest"; pull back: Gaia smiles too).
// Layout (copy of c4_first): 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, then the SHOT sound plan.

// ---------- 1. word times (never typed by hand) ----------
let c1f_t = null;
function c1f_T() {
  if (c1f_t) return c1f_t;
  const sh = TL.shots.find(s => s.id === 'c1_first'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, after: w('After Chaos'), came: w('came Gaia'), gaia: w('Gaia the wide'), wide: w('the wide Earth'), earth: w('Earth She'),
    mother: w('mother of almost'), almost: w('almost everything'), every: w('everything that'), followed: w('followed'), deep: w('Deep inside'),
    lay: w('lay Tartarus'), tart: w('Tartarus the'), darkest: w('darkest'), pitw: w('pit there'), oneday: w('One day'), hold: w('it would hold'),
    whole: w('whole generation'), gen: w('generation'), gods1: w('gods Eros'), eros: w('Eros appeared'), well: w('as well'), godof: w('god of love'),
    love: w('love and'), most: w('most beautiful'), beaut: w('beautiful'), he: w('He could'), make: w('make anyone'), anyone: w('anyone'),
    weak: w('weak at'), knees: w('knees'), over: w('overrule'), even: w('even the'), wisest: w('wisest'), mind: w('mind') };
  for (const n of ['gaia_face', 'tartarus_far', 'tartarus_fore', 'eros', 'eros_glow', 'mind']) T['v_' + n] = view(n).t;
  T.b_bud = view('eros_glow').beats.find(b => b.v === 'bud').t;
  T.banner = T.t0 + CHAPTER_HOLD + 0.25;                          // the chapter banner is gone
  T.heave = T.t0 + 0.1; T.rise0 = T.after + 0.05; T.rise1 = T.earth + 0.15;   // the ground heaves under the banner, rises on "After Chaos came Gaia", settles on "Earth"
  T.half = T.wide + 0.05;                                         // her eyes half open
  T.open = T.mother + 0.02; T.breath = T.mother + 0.08;           // eyes open, the slow breath
  T.tagG = T.mother + 0.1; T.tagGEnd = T.v_tartarus_far - 0.3;
  T.slice0 = T.deep + 0.02; T.slice1 = T.deep + 1.1;              // the land lifts and the cut opens
  T.tagT = T.tart + 0.05; T.tagTEnd = T.v_tartarus_fore - 0.3;
  T.glance = T.oneday + 0.04; T.crane0 = T.hold - 0.05; T.crane1 = T.hold + 0.5;
  T.ghost0 = T.whole - 0.05; T.ghost1 = T.gods1 + 0.15; T.ghostOut = T.gods1 + 0.55;   // the chained figures flicker in, then fade
  T.pop = T.eros + 0.02; T.brush = T.well - 0.1; T.blush = T.brush + 0.1;
  T.tagE = T.eros + 0.15; T.tagEEnd = T.v_eros_glow - 0.3;
  T.loop0 = T.most - 0.2; T.loop1 = T.b_bud - 0.1;              // the loop round the cluster
  T.budHit = T.make + 0.05; T.bow = T.anyone + 0.12;            // the glow brushes the bud, it wobbles and bows
  T.glare = T.v_mind + 0.1; T.droop = T.knees + 0.02;
  T.soft = T.even + 0.02; T.smile = T.wisest + 0.02; T.pull0 = T.wisest + 0.05; T.pull1 = T.mind + 0.3;
  return (c1f_t = T);
}

// ---------- 2. the world ----------
function c1f_cr(a, b, c, d, u) { const u2 = u * u, u3 = u2 * u; return 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3); }
function c1f_spline(t, K) {
  if (t <= K[0][0]) return [K[0][1], K[0][2]];
  for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) { const u = (t - K[i][0]) / (K[i + 1][0] - K[i][0]), a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)];
    return [c1f_cr(a[1], b[1], c[1], d[1], u), c1f_cr(a[2], b[2], c[2], d[2], u)]; }
  const L = K[K.length - 1]; return [L[1], L[2]];
}
// Eros's glow: one path through the scene (world px): out of the mist, past her cheek, down to the ground, a loop round the flowers,
// the bud, up her hip past the little hip flowers, over the stones, then up into the sky
const C1F_LOOP = { x: 1252, y: 868, rx: 108, ry: 44 };
let c1f_K = null;
function c1f_keys() {
  if (c1f_K) return c1f_K; const T = c1f_T();
  const A = [[T.pop, 850, 470], [T.pop + 0.4, 820, 560], [T.brush, 772, 708], [T.brush + 0.35, 820, 800], [T.godof - 0.15, 860, 860], [T.godof + 0.1, 905, 905],
    [T.love, 985, 852], [T.love + 0.35, 1065, 900], [T.loop0, C1F_LOOP.x - C1F_LOOP.rx, C1F_LOOP.y]];
  const ea = Math.PI * 3.4, ex = C1F_LOOP.x + Math.cos(ea) * C1F_LOOP.rx, ey = C1F_LOOP.y + Math.sin(ea) * C1F_LOOP.ry;   // where the loop ends
  const B = [[T.loop1, ex, ey], [T.loop1 + 0.2, 1400, 850], [T.budHit, 1478, 872], [T.bow, 1530, 840], [T.v_mind + 0.05, 1500, 800],
    [T.droop - 0.15, 1462, 712], [T.droop + 0.3, 1505, 620], [T.over, 1590, 488], [T.over + 0.45, 1680, 470], [T.even + 0.1, 1790, 520], [T.even + 0.6, 1715, 452],
    [T.wisest + 0.1, 1640, 470], [T.mind, 1560, 420], [T.t1 + 0.4, 1380, 300]];
  return (c1f_K = { A, B });
}
function c1f_eros(t) {
  const T = c1f_T(); if (t < T.pop) return null; const K = c1f_keys();
  let x, y;
  if (t < T.loop0) [x, y] = c1f_spline(t, K.A);
  else if (t < T.loop1) { const u = (t - T.loop0) / (T.loop1 - T.loop0), a = Math.PI + u * Math.PI * 2 * 1.2; x = C1F_LOOP.x + Math.cos(a) * C1F_LOOP.rx; y = C1F_LOOP.y + Math.sin(a) * C1F_LOOP.ry; }
  else [x, y] = c1f_spline(t, K.B);
  const near = Math.max(Math.exp(-Math.pow((t - T.brush) / 0.5, 2)), t > T.v_mind ? 0.6 : 0);   // smaller by her face and over the stones (never over a face)
  const s = (0.62 - 0.18 * near) * Math.min(pop(t - T.pop), 1.15);
  return { x, y, s };
}
function c1f_trail(t) {                                           // sparks trailing behind the glow
  const T = c1f_T(); if (t < T.pop + 0.1) return;
  for (let k = 1; k <= 10; k++) { const tk = t - k * 0.05, e = c1f_eros(tk); if (!e) break; const j = rnd(k * 3.7 + Math.floor(tk * 12));
    circ(e.x + (j - 0.5) * 18, e.y + (rnd(k * 1.3 + Math.floor(tk * 12)) - 0.5) * 18 + k * 2, (4.5 - k * 0.35) * e.s / 0.62); X.fillStyle = `rgba(255,214,120,${0.85 * (1 - k / 11)})`; X.fill(); }
}
// when the glow first passes low and within 70 px (in x) of a point: the flowers spring up after it
let c1f_pass = null;
function c1f_passAt(x) {
  if (!c1f_pass) c1f_pass = {}; if (c1f_pass[x] != null) return c1f_pass[x];
  const T = c1f_T(); let r = 1e9; for (let t = T.pop; t < T.t1 + 1; t += 0.02) { const e = c1f_eros(t); if (e && e.y > 780 && Math.abs(e.x - x) < 70) { r = t; break; } }
  return (c1f_pass[x] = r);
}
// a flower's growth: sprouts after the glow passes; the cluster round the loop stays a bud (0.55) until the glow circles it
function c1f_grow(t, x) {
  const T = c1f_T(), d = t - c1f_passAt(x) - 0.05; if (d <= 0) return 0;
  const sp = clamp(spring(d * 0.85), 0, 1.08);
  if (x < 1180 || x > 1340) return sp;
  const to = T.most + (x - 1180) / 160 * 0.7, o = clamp(spring((t - to) * 0.9), 0, 1.08);
  return Math.min(sp, 0.55) + 0.45 * o * (sp > 0.5 ? 1 : 0);
}
function c1f_ground(t) { const T = c1f_T(); return 0.34 * ease((t - T.heave) / 1.2) + 0.66 * ease((t - T.rise0) / (T.rise1 - T.rise0)); }
function c1f_dawn(t) { const T = c1f_T(); return 0.12 + 0.6 * ease((t - T.came) / 2.4) + 0.14 * ease((t - T.pop) / 1.2); }
function c1f_chill(t) { const T = c1f_T(); return 0.4 * ease((t - T.lay) / 0.8) * (1 - ease((t - T.v_eros) / 0.3)) + 0.15 * clamp(1 - Math.abs(t - T.darkest - 0.2) / 0.5); }
// Gaia's face: { eyes, mouth, look, up, brow, lean, blush }: asleep while the land rises; half open on "wide Earth"; open on "mother";
// looks up on "everything"; smiles on "followed"; grave over the pit, glances down on "One day"; follows the glow, smiles, blushes
function c1f_gaia(t) {
  const T = c1f_T(), e = c1f_eros(t), lean = 0.05 * Math.sin(t * 1.1);
  const follow = e ? { look: clamp((e.x - VL_FACE.x) / 450, -1, 1), up: clamp((VL_FACE.y - 20 - e.y) / 300, -1, 1) * 0.8 } : { look: 0.3, up: 0 };
  if (t < T.half) return { eyes: 'closed', mouth: 'flat', lean };
  if (t < T.open) return { eyes: 'half', mouth: 'flat', lean, up: 0.2 };
  if (t < T.deep) return { eyes: 'open', mouth: t > T.followed ? 'smile' : 'flat', look: t > T.every ? 0.2 : 0, up: 0.9 * ease((t - T.every) / 0.4) * (1 - ease((t - T.followed) / 0.4)),
    brow: 0.4 * ease((t - T.every) / 0.3) * (1 - ease((t - T.followed) / 0.5)), lean };
  if (t < T.oneday) { const sh = Math.max(0, 1 - Math.abs(t - T.darkest - 0.1) / 0.4); return { eyes: 'half', mouth: 'flat', look: 0.1, up: -0.6, brow: -0.25 - 0.35 * ease((t - T.darkest) / 0.3), lean: lean + sh * 0.08 * Math.sin(t * 60) }; }
  if (t < T.v_eros) return { eyes: t > T.glance + 0.12 ? 'half' : 'open', mouth: 'flat', look: 0.3 * ease((t - T.glance) / 0.3), up: -1 * ease((t - T.glance) / 0.25), brow: -0.5, lean };
  const amused = ease((t - T.brush - 0.1) / 0.3);
  return { eyes: 'open', mouth: amused > 0.5 ? 'smile' : 'flat', look: follow.look, up: follow.up, brow: lerp(0.35 * ease((t - T.pop) / 0.3), 0.15, amused) + 0.25 * ease((t - T.smile) / 0.3), lean,
    blush: 0.8 * ease((t - T.blush) / 0.4) * (1 - 0.6 * ease((t - T.godof) / 1.5)) + 0.6 * ease((t - T.smile) / 0.4) };
}
// GAIA_FACE has no clipped up/down look: redraw her open eyes with the pupils raised or lowered (same shapes and colours as cast.js)
function c1f_eyes(t, g, o, dw) {
  if (!g || o.eyes === 'closed' || blinkAt(t, 5) || !o.up) return;
  const s = VL_FACE.s, dk = clamp(1 - dw * 1.3), base = dk > 0 ? mixHex('#6a8a4a', '#1a2a2a', dk) : '#6a8a4a', h = (o.eyes === 'half' ? 12 : 22) * s;
  for (const [ex, ey] of g.eyes) { X.save(); ell(ex, ey, 46 * s, h); X.fillStyle = '#f0e8d0'; X.fill(); X.lineWidth = 6 * s; X.strokeStyle = shade(base, 0.55); X.stroke(); X.clip();
    circ(ex + (o.look || 0) * 14 * s, ey - o.up * (h * 0.7), Math.min(h, 16 * s)); X.fillStyle = DARK; X.fill(); X.restore(); }
}
function c1f_blush(g, a) { if (!g || a <= 0.02) return; for (const [ex, ey] of g.eyes) { ell(ex + (ex < VL_FACE.x ? -6 : 6), ey + 42 * VL_FACE.s * 1.6, 34 * VL_FACE.s, 16 * VL_FACE.s); X.fillStyle = `rgba(232,120,120,${0.45 * a})`; X.fill(); } }
// the single bud (bud beat): stem, two sepals, the closed pink head; it wobbles when brushed, then bows right over
function c1f_bud(t) {
  const T = c1f_T(), tt = twos(t), x = VL_BUD.x, h = 78, y0 = VL_NEAR_Y(x) + 18 + (VL_STATE.nr || 0), op = 0.25 + 0.4 * ease((t - T.budHit) / 0.4);
  const wob = 0.22 * Math.sin((t - T.budHit) * 16) * Math.exp(-Math.max(0, t - T.budHit) * 3) * (t > T.budHit ? 1 : 0);
  const bow = 1.2 * ease((t - T.bow) / 0.32) * (1 + 0.08 * Math.sin((t - T.bow) * 9) * Math.exp(-Math.max(0, t - T.bow - 0.32) * 3)), sw = Math.sin(tt * 1.5 + x) * 0.04;
  const a = bow + sw + wob, mx = x + Math.sin(a * 0.5) * h * 0.55, my = y0 - Math.cos(a * 0.5) * h * 0.55, hx = mx + Math.sin(a) * h * 0.45, hy = my - Math.cos(a) * h * 0.45;
  const gs = clamp(spring((t - T.love - 0.3) * 0.8), 0, 1.06); if (gs <= 0) return;   // it sprouts as the glow passes the first flowers
  X.save(); X.translate(x, y0); X.scale(gs, gs); X.translate(-x, -y0);
  X.lineCap = 'round'; X.strokeStyle = '#3e6a2e'; X.lineWidth = 6; X.beginPath(); X.moveTo(x, y0); X.quadraticCurveTo(mx, my, hx, hy); X.stroke();
  X.fillStyle = '#4e7a36'; ell(x - 10, y0 - h * 0.3, 12, 4.5, 0.5); X.fill(); ell(x + 9, y0 - h * 0.18, 11, 4, -0.5); X.fill();
  X.save(); X.translate(hx, hy); X.rotate(a); const r = 13;
  for (const k of [-1, 1]) { X.save(); X.rotate(k * op * 0.7); ell(k * 3, -r * 0.9, r * 0.55, r * 1.05); X.fillStyle = '#f2b8c8'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#b06a80'; X.stroke(); X.restore(); }
  ell(0, -r * 0.8, r * 0.45, r * (0.95 - 0.2 * op)); X.fillStyle = '#f6d0da'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#b06a80'; X.stroke();
  P([[-r * 0.5, -r * 0.1], [0, r * 0.25], [r * 0.5, -r * 0.1]]); X.fillStyle = '#4e7a36'; X.fill();
  X.restore(); X.restore();
}
// little flowers on her hip, left of the stones (mind): they spring up as the glow rises past them and droop on "knees"
const C1F_HIP = [1418, 1446, 1474, 1840, 1872].map((x, i) => ({ x, c: [1, 0, 2, 0, 1][i], h: 26 + 8 * rnd(i * 5), dy: VL_LAND_Y(x) + 12 - VL_NEAR_Y(x) }));
function c1f_hipFlowers(t, warm) {
  const T = c1f_T();
  C1F_HIP.forEach((f, i) => { const right = f.x > 1800, g = right ? clamp(spring((t - T.even - 0.2 - i * 0.08) * 0.9), 0, 1.08) : clamp(spring((t - T.droop + 0.55 - i * 0.07) * 0.9), 0, 1.08);
    const dr = right ? 0 : ease((t - T.droop - i * 0.05) / 0.3), d = warm ? warm.x - f.x : 999;
    vlFlower(t, f, g, dr * 1.15 + clamp(d / 400, -1, 1) * 0.3 * (1 - dr), warm ? Math.exp(-d * d / 40000) : 0); });
}
// clods and dust sliding off the rising land; mist pouring over its edge (the old gap's mist runs off her as she rises)
function c1f_clods(t) {
  const T = c1f_T(), v = Math.max(0.35 * clamp(Math.sin(Math.PI * clamp((t - T.heave) / 1.6))), clamp(Math.sin(Math.PI * clamp((t - T.rise0) / (T.rise1 - T.rise0 + 0.6))))), gr = c1f_ground(t); if (v <= 0.03) return;
  for (let i = 0; i < 30; i++) { const x = 60 + i * 64 + 30 * rnd(i), ph = ((t * (1.1 + 0.4 * rnd(i * 3)) + rnd(i * 7)) % 1), y = VL_LAND_Y(x) + (1 - gr) * 620 + ph * ph * 170;
    circ(x + ph * 10 * (rnd(i) - 0.5), y, 3 + 4 * rnd(i * 5)); X.fillStyle = `rgba(60,50,40,${v * (1 - ph)})`; X.fill(); }
}
function c1f_mist(t) {
  const T = c1f_T(), v = clamp(Math.sin(Math.PI * clamp((t - T.heave) / (T.rise1 + 0.6 - T.heave)))), gr = c1f_ground(t); if (v <= 0.03) return;
  for (let i = 0; i < 16; i++) { const x = -20 + i * 128 + 50 * rnd(i * 2), top = VL_LAND_Y(x) + (1 - gr) * 620;   // sheets of the gap's mist sliding down off her as she rises
    for (let k = 0; k < 3; k++) { const ph = ((t * (0.3 + 0.12 * rnd(i)) + k / 3 + rnd(i * 5)) % 1), y = top - 6 + ph * 150, r = 60 + 40 * rnd(i * 3) + ph * 50;
      const a = 0.38 * v * Math.sin(Math.PI * ph), g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(236,234,242,${a})`); g.addColorStop(1, 'rgba(236,234,242,0)');
      X.save(); X.translate(x, y); X.scale(1, 0.38); X.translate(-x, -y); X.fillStyle = g; circ(x, y, r); X.fill(); X.restore(); } }
}
function c1f_puffs(t, t0, pts, col = '230,220,200', n = 4, sp = 70) {
  const d = t - t0; if (d < 0 || d > 1.2) return;
  pts.forEach(([x, y], i) => { for (let k = 0; k < n; k++) { const dd = d - k * 0.05; if (dd < 0) continue; const a = -Math.PI / 2 + (rnd(i * 4 + k) - 0.5) * 2.2;
    circ(x + Math.cos(a) * sp * easeOut(dd), y + Math.sin(a) * sp * 0.7 * easeOut(dd) - 20 * dd, (6 + 6 * rnd(k + i)) * (1 - dd / 1.2)); X.fillStyle = `rgba(${col},${0.6 * (1 - dd / 1.2)})`; X.fill(); } });
}
function c1f_fall(t, t0, x0, y0, y1, n = 3, sp = 520) {          // pebbles and grit dropping
  for (let k = 0; k < n; k++) { const d = t - t0 - k * 0.2; if (d < 0) continue; const y = y0 + sp * d * d; if (y > y1) continue;
    circ(x0 + (k - 1) * 9 + Math.sin(d * 9 + k) * 3, y, 5 - k * 0.8); X.fillStyle = '#6a5a4e'; X.fill(); }
}
// dust always sifting down the cut earth into the pit (tartarus views)
function c1f_sift(t, pit) {
  if (pit <= 0) return; const tt = twos(t);
  for (let i = 0; i < 26; i++) { const ph = (tt * (0.22 + 0.12 * rnd(i)) + rnd(i * 3)) % 1, x = VL_PIT.x - 260 + rnd(i * 7) * 520 + Math.sin(ph * 6 + i) * 8, y = VL_PIT.y - 360 + ph * 330;
    circ(x, y, 2 + 2.5 * rnd(i * 5)); X.fillStyle = `rgba(150,120,90,${0.55 * Math.sin(Math.PI * ph) * pit})`; X.fill(); }
}
// the faint chained figures in the pit: two rows of Titans in iron helmets, heads bowed, wrists manacled and chained to each other
// (no one chaining them). Drawn with my own rgba shapes (core line() resets globalAlpha, so god() cannot fade)
function c1f_chainA(x1, y1, x2, y2, s, a) {
  const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / (24 * s))), an = Math.atan2(y2 - y1, x2 - x1);
  X.lineWidth = 6 * s; X.strokeStyle = `rgba(120,120,132,${a})`;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; ell(lerp(x1, x2, u), lerp(y1, y2, u) + Math.sin(u * Math.PI) * 22 * s, 13 * s, 7 * s, an + (i % 2 ? Math.PI / 2 : 0)); X.stroke(); }
}
function c1f_ghost(t, x, y, s, a, seed) {
  const tt = twos(t), sw = Math.sin(tt * 1.3 + seed) * 4, rgba = (c, k = 1) => `rgba(${c},${a * k})`;
  X.save(); X.translate(x + sw * s, y); X.scale(s, s); X.lineJoin = 'round'; X.lineCap = 'round';
  X.fillStyle = rgba('34,32,40'); rr(-36, -160, 28, 160, 10); X.fill(); rr(8, -160, 28, 160, 10); X.fill();              // legs
  P([[-64, -292], [64, -292], [84, -58], [-84, -58]]); X.fillStyle = rgba('86,86,100'); X.fill(); X.lineWidth = 6; X.strokeStyle = rgba('20,20,28'); X.stroke();   // tunic
  X.fillStyle = rgba('74,74,88'); rr(-66, -300, 132, 34, 12); X.fill();                                             // iron shoulder plate
  for (const k of [-1, 1]) { X.strokeStyle = rgba('201,162,126', 0.9); X.lineWidth = 26; X.beginPath(); X.moveTo(k * 58, -280); X.quadraticCurveTo(k * 70, -210, k * 14, -176); X.stroke();   // arms down to the wrists in front
    X.strokeStyle = rgba('60,60,70'); X.lineWidth = 9; ell(k * 14, -176, 17, 12); X.stroke(); }                       // manacles
  c1f_chainA(-14, -176, 14, -176, 0.8, a);                                                                            // the short chain between the wrists
  const hx = 10, hy = -342;                                                                                           // the bowed head
  circ(hx, hy, 52); X.fillStyle = rgba('201,162,126', 0.9); X.fill();
  X.beginPath(); X.arc(hx, hy - 4, 60, Math.PI * 1.02, Math.PI * 1.98); X.closePath(); X.fillStyle = rgba('74,74,88'); X.fill(); X.lineWidth = 6; X.strokeStyle = rgba('20,20,28'); X.stroke();   // the iron helmet
  rr(hx - 8, hy - 92, 16, 40, 6); X.fillStyle = rgba('58,58,70'); X.fill();                                         // its crest
  for (const k of [-1, 1]) { rr(hx + k * 44 - 9, hy - 8, 18, 48, 6); X.fillStyle = rgba('74,74,88'); X.fill(); }     // cheek guards
  X.strokeStyle = rgba('30,26,24'); X.lineWidth = 5; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(hx + k * 22 - 9, hy + 8); X.quadraticCurveTo(hx + k * 22, hy + 13, hx + k * 22 + 9, hy + 8); X.stroke(); }   // closed eyes
  X.strokeStyle = rgba('255,120,70', 0.7); X.lineWidth = 5; X.beginPath(); X.arc(hx, hy - 4, 60, Math.PI * 1.15, Math.PI * 1.6); X.stroke();   // the red glow catching the helmet
  X.restore();
}
function c1f_ghosts(t, a) {
  if (a <= 0.01) return; const cx = VL_PIT.x, cy = VL_PIT.y;
  X.save(); vlPitPath(1); X.clip();
  const al = clamp(a * (0.62 + 0.38 * rnd(Math.floor(t * 12) * 1.7)));
  { const g = X.createRadialGradient(cx, cy + 120, 10, cx, cy + 120, 330); g.addColorStop(0, `rgba(220,80,40,${0.45 * al})`); g.addColorStop(1, 'rgba(220,80,40,0)'); X.fillStyle = g; X.fillRect(cx - 360, cy - 200, 720, 420); }
  const rows = [{ y: cy + 58, s: 0.13, xs: [-215, -130, -45, 40, 125, 210], k: 0.55 }, { y: cy + 132, s: 0.16, xs: [-170, -58, 54, 166], k: 0.8 }];
  for (const r of rows) {
    r.xs.forEach((dx, i) => c1f_ghost(t, cx + dx, r.y, r.s, al * r.k, i * 3 + r.s * 50));
    for (let i = 0; i < r.xs.length - 1; i++) c1f_chainA(cx + r.xs[i] + 16 * r.s, r.y - 176 * r.s, cx + r.xs[i + 1] - 16 * r.s, r.y - 176 * r.s, r.s * 1.3, al * r.k);   // each to the next
  }
  X.restore();
}

// the place as it is at time t (every view draws the same world); o = small view changes
function c1f_place(t, o = {}) {
  const T = c1f_T(), dw = c1f_dawn(t), e = c1f_eros(t), ga = c1f_gaia(t);
  const sl = o.slice || 0, pit = o.pit || 0;
  const glow = e && t > T.v_mind - 0.5 ? e : null;
  const stones = t < T.v_mind - 0.001 ? undefined : { soft: -0.35 * ease((t - T.glare) / 0.25) * (1 - ease((t - T.soft) / 0.1)) + ease((t - T.soft) / 0.5), smile: ease((t - T.smile) / 0.45),
    look: glow ? [clamp((glow.x - 1570) / 140, -1, 1), clamp((glow.x - 1750) / 140, -1, 1)] : 0 };   // plain rocks before the mind view (no face cut by a frame edge)
  const breathU = clamp(Math.sin(Math.PI * clamp((t - T.breath) / 1.9)));
  const r = {};
  PLACES.void_light(t, { dawn: dw, ground: c1f_ground(t), slice: sl, pit, gaia: { ...ga, lean: ga.lean }, stones, lift: 7 * breathU, ripple: t - T.breath,
    curl: 0.35 * clamp(Math.sin(Math.PI * clamp((t - T.breath - 0.15) / 1.4))) + 0.25 * ease((t - T.blush) / 0.4) * (1 - ease((t - T.godof) / 0.8)),
    flowers: (i, f) => c1f_grow(t, f.x), warm: e ? { x: e.x, y: e.y + 60, a: Math.min(1, e.s * 2), r: 340 } : null,
    back: () => {
      if (o.back) o.back();
      c1f_sift(t, pit); if (o.ghosts) c1f_ghosts(t, o.ghosts);
    },
    cast: () => {
      c1f_eyes(t, VL_STATE.gaia, ga, dw); c1f_blush(VL_STATE.gaia, ga.blush || 0);
      c1f_bud(t); c1f_hipFlowers(t, e ? { x: e.x } : null);
      if (e) { c1f_trail(t); r.eros = GLOW(t, e.x, e.y, e.s, EROS_COL); }
    },
    front: () => { c1f_clods(t); c1f_mist(t); if (o.front) o.front(r); } });
  const ch = c1f_chill(t); if (ch > 0) { X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(30,40,80,${0.32 * ch})`; X.fillRect(0, 0, W, H); X.restore(); }   // the chill on "Tartarus"
  return r;
}

// a name tag whose box sits at a fixed screen spot (bx, by = its top-left) and whose line runs from the box's nearest edge to the
// anchor's edge (world x, y and radius R; the anchor may move)
function c1f_tag(t, t0, t1, wx, wy, wR, text, bx, by) {
  if (t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(wx, wy), R = wR * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  bx = clamp(bx, SAFE_X, 1920 - SAFE_X - bw); by = clamp(by, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, bx + bw / 2, by + bh / 2, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R, ey = hy - Math.sin(a) * R;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [t, zoom, focus x, focus y] (world px) ----------
function c1f_cam(t, keys, sx = 0, sy = 0) { return camPath(t, keys.map(([tk, z, x, y]) => [tk, z, x / 1920, y / 1080]), sx, sy); }

// ---------- 4. views ----------
VIEW('chaos_wide', (t, V) => {                                    // the ground heaves up out of the gap under the banner; CraneUp onto her as she rises
  const T = c1f_T(), q = Math.max(0.5 * clamp(Math.sin(Math.PI * clamp((t - T.heave) / 1.6))), clamp(Math.sin(Math.PI * clamp((t - T.rise0) / (T.rise1 - T.rise0)))));
  const hh = handheld(t * 3, 1 + 3 * q, 2);
  c1f_cam(t, [[V.t, 1.06, 960, 640], [T.rise0, 1.07, 950, 628], [T.rise1, 1.16, 860, 600], [V.t1, 1.24, 800, 610]], hh[0], hh[1]);
  c1f_place(t);
});
VIEW('gaia_face', (t, V) => {
  const T = c1f_T();
  c1f_cam(t, [[V.t, 1.78, 712, 650], [T.breath, 1.8, 712, 648], [T.every, 1.86, 700, 630], [V.t1, 1.9, 698, 624]]);
  c1f_place(t, { front: () => c1f_puffs(t, T.open, [[VL_FACE.x - 140, VL_FACE.y - 110], [VL_FACE.x + 140, VL_FACE.y - 110], [VL_FACE.x, VL_FACE.y - 160]]) });
  c1f_tag(t, T.tagG, T.tagGEnd, VL_FACE.x + 40, VL_FACE.y - 60, 120, 'GAIA · THE EARTH', 1080, 120);
});
VIEW('tartarus_far', (t, V) => {
  const T = c1f_T(), sl = lerp(0.12, 1, ease((t - T.slice0) / (T.slice1 - T.slice0))), pit = clamp(spring((t - T.lay) * 0.8), 0, 1.1);
  const [kx, ky] = shake(t - T.darkest, 7);
  c1f_cam(t, [[V.t, 1.0, 960, 545], [T.slice1, 1.0, 960, 545], [V.t1, 1.05, 960, 590]], kx, ky);
  c1f_place(t, { slice: sl, pit, front: () => {
    const nY = VL_NEAR_Y(VL_PIT.x) + 30;
    c1f_fall(t, T.pitw, VL_PIT.x + 4, nY + 40, VL_PIT.y + 60, 4);
    c1f_fall(t, T.darkest + 0.15, VL_PIT.x - 150, nY + 120, VL_PIT.y + 40, 3);
    const d = t - T.darkest; if (d > 0 && d < 1.1) for (let k = 0; k < 2; k++) { const dd = d - k * 0.18; if (dd < 0) continue;     // the darkness pulses out once
      X.save(); X.globalAlpha = 0.6 * (1 - dd / 1.1); X.strokeStyle = '#05050a'; X.lineWidth = 14 - 5 * k; ell(VL_PIT.x, VL_PIT.y + 20, VL_PIT.rx * (1 + 0.6 * easeOut(dd)), VL_PIT.ry * 1.2 * (1 + 0.9 * easeOut(dd))); X.stroke(); X.restore(); }
    c1f_puffs(t, T.slice0 + 0.1, [[420, nY - 10], [760, nY - 10], [1160, nY - 10], [1500, nY - 10]], '130,100,72'); } });
  c1f_tag(t, T.tagT, T.tagTEnd, VL_PIT.x + 200, VL_PIT.y - VL_STATE.shift - 40, 30, 'TARTARUS', 1330, 470);
});
VIEW('tartarus_fore', (t, V) => {                                 // on her face: she glances down; CraneDown into the pit, where the chained figures flicker
  const T = c1f_T(), fy = VL_FACE.y - VL_SLICE, a = ease((t - T.ghost0) / 0.35) * (1 - ease((t - T.ghost1) / (T.ghostOut - T.ghost1))) + 0.35 * clamp(1 - Math.abs(t - T.hold - 0.2) / 0.25);
  c1f_cam(t, [[V.t, 2.05, 640, fy + 70], [T.crane0, 2.1, 645, fy + 74], [T.crane1, 2.6, 960, VL_PIT.y - VL_SLICE + 20], [V.t1, 2.72, 960, VL_PIT.y - VL_SLICE + 26]]);
  const blur = clamp(Math.sin(Math.PI * clamp((t - T.crane0) / (T.crane1 - T.crane0)))) * 10; if (blur > 0.5) X.filter = `blur(${blur}px)`;
  c1f_place(t, { slice: 1, pit: 1, ghosts: a });
  X.filter = 'none';
});
VIEW('c1_first.eros', (t, V) => {                                 // Glide right after the glow
  const T = c1f_T();
  c1f_cam(t, [[V.t, 1.3, 1000, 700], [T.godof, 1.33, 1040, 715], [V.t1, 1.37, 1100, 730]]);
  const r = c1f_place(t);
  if (r.eros) c1f_tag(t, T.tagE, T.tagEEnd, r.eros.head[0], r.eros.head[1], r.eros.R * 0.45, 'EROS · LOVE', 1240, 150);
});
VIEW('eros_glow', (t, V) => {                                     // + beat bud ("He could make anyone"): closer on the single bud
  const T = c1f_T(), hh = handheld(t, 1.4, 5);
  c1f_cam(t, [[V.t, 3.0, 1250, 866], [T.b_bud - 0.02, 3.12, 1262, 864], [T.b_bud + 0.42, 4.3, 1484, 892], [V.t1, 4.45, 1490, 888]], hh[0], hh[1]);
  c1f_place(t);
});
VIEW('mind', (t, V) => {                                          // Hold on the stones; on "wisest" pull back: Gaia smiles too
  const T = c1f_T();
  c1f_cam(t, [[V.t, 2.2, 1640, 618], [T.pull0, 2.28, 1650, 606], [T.pull1, 1.25, 1150, 606], [V.t1, 1.26, 1150, 604]]);
  c1f_place(t, { front: () => { for (const st of VL_STONES) { const y = VL_LAND_Y(st.x) + 14 - st.h * 0.75; c1f_fall(t, T.soft + 0.05 + st.i * 0.08, st.x - 24, y, y + 110, 2, 400); } } });
});

SHOT('c1_first', {
  plan(S) {
    const T = c1f_T();
                             // the dark ground heaves under the banner
    // dust slides off it
    sfx(T.after, 'stone-whisper', 0.7);                             // "After Chaos came Gaia": a deep rising rumble with a shimmer
    // clods tumble off the rising land
                        // it settles on "Earth"
    sfx(T.half, 'whoosh-air', 0.14);                              // her eyes half open (dust lifts)
    sfx(T.breath - 0.04, 'stone-whisper', 1.0);                   // her vast slow breath on "the mother of almost everything" (her face)
    sfx(T.breath + 0.2, 'leaves-rustle', 0.35);                   // the wave runs through her grass
    sfx(T.tagG, 'pop-explainer', 0.28); typeTicks('GAIA · THE EARTH', T.tagG + 0.2, 34, 0.2);
    sfx(T.slice0, 'rock-crack', 0.35); // the earth cut open, dust off the cut
    sfx(T.deep + 0.05, 'swell-ominous', 0.75);                    // a deep hollow drone from the pit on "Deep inside her"
                                // the pit opens
    sfx(T.tagT, 'pop-explainer', 0.28); typeTicks('TARTARUS', T.tagT + 0.2, 34, 0.2);
    // the darkness pulses; Gaia's face shudders
    // pebbles drop into it
    // the crane down into the pit
    sfx(T.gen, 'chains', 0.22);                                   // faint far chains on "a whole generation of gods"
    // the figures fade into the dark
    // Eros: a soft magic sparkle
    sfx(T.brush - 1.1, 'lore-eros-appears-a', 0.6);                              // it brushes her cheek; she smiles (her face)
    sfx(T.godof + 0.05, 'whoosh-air', 0.16);                      // it dips to the ground
    sfx(c1f_passAt(VL_FLOWERS[0].x) + 0.1, 'lore-plants-grow-a', 0.3);   // the first flowers spring up
    sfx(T.tagE, 'pop-explainer', 0.28); typeTicks('EROS · LOVE', T.tagE + 0.2, 34, 0.2);
    // the light sparkle trail round the petals on "the most beautiful"
    sfx(T.budHit, 'sweep-small', 0.16);                           // the glow brushes the bud
    sfx(T.bow, 'hilt-grip', 0.5);                                 // the tiny stem creaks as it bows
    sfx(T.glare, 'vox-grumble', 0.32);                            // the stone faces glare at the coming glow (their faces)
    sfx(T.droop, 'hilt-grip', 0.3);                               // the hip flowers droop on "knees"
    // grit falls as the stone brows lift
    sfx(T.smile, 'giant-hum', 0.7);                               // a low contented stony hum on "the wisest mind" (their faces)
  },
  amb: [{ name: 'wind-hills', gain: 0.14 }],
});
