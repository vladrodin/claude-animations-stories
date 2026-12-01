// c8_chains (field_day), script v2.1: "The winners now had to decide what to do with the losers. For all their courage, the Titans
// were beaten, bound in bitter chains, and sent below. Kronos went with them. They went down to Tartarus, the pit deep inside Gaia. It
// lay as far below the earth as the sky stands above it." (Hesiod, Theogony 717-725: they sent the Titans under the wide-pathed earth
// and bound them in bitter chains, having beaten them for all their great courage, as far beneath the earth as heaven is above it.)
// Round 2 (30 Nov), rebuilt on the v2.1 block. The next morning on c6_ten's plain (the standing stone at x 960, Othrys left, Olympus
// right), the burnt woods along the far edge still smoking, c7_rocks's hill of dark boulders where the Titans fell (its drawing called
// typeof-guarded, a copy here as fallback). The gods stand on the hill, Zeus on its top boulder (BOLT in his RIGHT hand, point down);
// the three Hundred-Handers stand behind the kneeling line, facing LEFT; the Titans, stripped of their iron (dented helmets and broken
// spears scattered round), kneel in a line in front of them facing the hill: Kronos (still crowned) at the left end, then Iapetus,
// Hyperion, Crius, Coeus. Views: after (wide under the banner, morning light, smoke, crows; Cottus digs in the rubble at the hill's
// right foot with one of his hundred arms and tosses rocks aside; on "decide" Zeus steps to the edge of his boulder and the camera
// pushes in; on "losers" a Titan's hand breaks out of the rubble and the gods look down) | pull (medium: Cottus's hand closes round
// Iapetus's arm and hauls him up out of the rocks; Iapetus pulls against him on "For all their courage", is dragged up groaning on
// "courage", and on "beaten" his shoulders drop and his head goes down; Hyperion looks round, then down; Zeus watches from above) |
// bind (insert: Gyes's huge grey-green hands snap iron cuffs on Crius's wrists on "bound"; on "bitter chains" the chain jerks taut and
// the camera pulls out down the chained line, heads sinking; on "sent below" it pans to the line's end, where Cottus drags Kronos, last,
// out of the rubble and drops him to his knees on "Kronos went with them"; the last cuffs snap; Kronos lifts his crowned head) | open
// (wide: Gyes and Briareos pound the plain with their fists on "They went down", a black crack runs along the front of the line;
// Kronos turns and glares up at Zeus, Zeus holds his eye, the camera pushes in on them; Hestia turns her face away on "Tartarus";
// Gyes's hand guides Coeus over the lip and on "deep inside Gaia" the chained Titans stumble down into it one after another, Kronos
// last, still glaring) | deep (cutaway: the world sliced open like a map, c7_battle's strata and Tartarus pit; the camera tilts down
// the shaft after the tiny chained line sinking toward the pit; on "as the sky stands above it" it pulls out to the whole section,
// two equal gold measures: earth to sky, earth to Tartarus). No blood: the falls go into black.
// Layout as the pilot c4_first: 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, 5 SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c8c_t = null;
function c8c_T() {
  if (c8c_t) return c8c_t;
  const sh = TL.shots.find(s => s.id === 'c8_chains'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, winners: w('The winners'), decide: w('decide'), losers: w('losers'), forAll: w('For all'), courage: w('courage'),
    beaten: w('beaten'), bound: w('bound in'), bitter: w('bitter chains'), chains: w('chains'), sent: w('sent below'), kronos: w('Kronos went'),
    went: w('They went'), down: w('went down'), tart: w('Tartarus'), pit: w('the pit'), deep: w('deep inside'), gaia: w('Gaia'),
    lay: w('It lay'), far: w('as far below'), belowE: w('below the earth'), earth: w('the earth as'), sky: w('the sky stands'), stands: w('stands'), above: w('above it') };
  for (const n of ['after', 'pull', 'bind', 'open', 'deep']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  T.ban = T.t0 + CHAPTER_HOLD + 0.25;                              // the chapter banner has gone (the engine's timing)
  // [after]: Cottus digs (three rocks tossed aside), Zeus steps to the edge, the hand in the rubble, the gods look down
  T.toss = [T.t0 + 0.55, T.t0 + 1.75, T.t0 + 2.95];
  T.winK = T.winners + 0.1;                                       // Zeus's face sets; Poseidon lifts his chin
  T.step = T.decide + 0.04; T.push0 = T.ban - 0.1; T.push1 = T.decide + 0.7;
  T.hand = T.losers + 0.04; T.lookDown = T.losers - 0.05; T.grab = T.losers + 0.32;
  // [pull]: Iapetus pulls against Cottus, is hauled up, sags
  T.resist = T.forAll + 0.04; T.haul = T.courage + 0.02; T.up = T.haul + 0.5; T.sag = T.beaten + 0.1; T.hypLook = T.courage + 0.1;
  // [bind]: the cuffs snap, the chain jerks, the pull-out; the pan to the line's end; Kronos dragged out last and dropped
  T.snap = T.bound + 0.14; T.jerk = T.chains + 0.02; T.out0 = T.bitter - 0.05; T.out1 = T.out0 + 0.6;
  T.pan0 = T.sent + 0.05; T.pan1 = T.kronos + 0.25; T.kUp = T.sent + 0.2; T.kLand = T.kronos + 0.16; T.kCuff = T.kLand + 0.42; T.kHead = T.kLand + 0.55;
  // [open]: the slam, the crack, the glare, the push-in, Hestia, the falls
  T.raise = T.v_open; T.slam = T.went + 0.1; T.run = 0.6; T.glare = T.down + 0.06; T.in0 = T.down + 0.2; T.in1 = T.tart + 0.75;
  T.hestia = T.tart + 0.08; T.guide = T.tart + 0.25; T.growl = T.tart + 0.12;
  T.fall = [T.deep + 0.0, T.deep + 0.24, T.deep + 0.48, T.deep + 0.72, T.gaia + 0.12];   // Coeus, Crius, Hyperion, Iapetus, Kronos (last)
  // [deep]: the tilt down the shaft, the pull-out, the two measures
  T.dn0 = T.v_deep + 0.15; T.dn1 = T.earth + 0.2; T.po0 = T.sky - 0.05; T.po1 = T.stands + 0.3;
  T.mBelow = T.belowE; T.mSky = T.sky + 0.05;
  return (c8c_t = T);
}

// ---------- 2. the world ----------
const c8c_k = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
const c8c_kv = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) { const u = ease((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0])); return [lerp(K[i][1][0], K[i + 1][1][0], u), lerp(K[i][1][1], K[i + 1][1][1], u)]; } return K[K.length - 1][1]; };
const c8c_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c8c_mixP = (a, b, u) => { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.12]; };   // on an arc
const c8c_brow = (flip, v) => (flip ? v : -v);                     // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c8c_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const c8c_sh = (hex, k) => mixHex(hex, k < 1 ? '#000000' : '#ffffff', k < 1 ? 1 - k : k - 1);   // shade() that stays a hex
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c8c_armTo(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const C8C_IRON = '#4a4a58';                                        // the Titans' war iron (CONTINUITY), also the cuffs
const C8C_MORNING = '255,236,196';

// --- the hill of stone: c7_rocks's drawing when it is loaded, this copy otherwise ---
// c7_rocks's hill (C7R_PILE: centre 560, half width 385, height 380; its body rises to 1034 - 0.95 h at the middle, foot ~1036)
const C8C_PILE = typeof C7R_PILE !== 'undefined' ? C7R_PILE : { x: 560, hw: 385, h: 380 };
const C8C_HILL = { x: C8C_PILE.x, w: C8C_PILE.hw, h: C8C_PILE.h * 0.95, base: 1036 };   // centre, half width, height, foot
function c8c_hillYCopy(x) { const u = (x - C8C_HILL.x) / (C8C_HILL.w * 0.95); return Math.abs(u) >= 1 ? C8C_HILL.base : C8C_HILL.base - C8C_HILL.h * (1 - u * u) + 5 * Math.sin(x * 0.05) * (1 - u * u); }
function c8c_hillY(x) { return typeof c7r_hillSurf === 'function' ? c7r_hillSurf(x) : c8c_hillYCopy(x); }   // c7_rocks's hill: the top of its stones at x
function c8c_standY(x) { return Math.min(c8c_hillY(x - 12), c8c_hillY(x), c8c_hillY(x + 18)) + 3; }   // a figure's feet on the highest stone under both feet (c7_rocks's hill)
const C8C_TOP = typeof c7r_hillSurf === 'function' ? { x: C7R_PILE.top.x, y: C7R_PILE.top.y } : { x: C8C_HILL.x, y: C8C_HILL.base - C8C_HILL.h - 18 };                                // the top boulder's flat top (Zeus stands on it)
let c8c_hrocks = null;
function c8c_hillRocks() {                                         // the boulders of the hill, placed once, back to front
  if (c8c_hrocks) return c8c_hrocks; const r = [];
  for (let i = 0; i < 64; i++) { const x = C8C_HILL.x - C8C_HILL.w * 0.96 + rnd(i * 3.7 + 1) * C8C_HILL.w * 1.92, top = c8c_hillY(x), y = top + 18 + Math.pow(rnd(i * 5.1 + 2), 1.3) * (C8C_HILL.base - top - 6);
    if (Math.abs(x - C8C_TOP.x) < 70 && y < C8C_TOP.y + 70) continue; r.push({ x, y, r: 26 + 30 * rnd(i * 7.3), seed: i + 3, rot: rnd(i * 2.2) * 3 }); }
  r.sort((a, b) => a.y - b.y); return (c8c_hrocks = r);
}
function c8c_boulder(x, y, r, seed, rot = 0, lit = 1) {              // a dark boulder, morning light on its upper right
  X.save(); X.translate(x, y); X.rotate(rot); const n = 9, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr2 = r * (0.82 + 0.26 * rnd(seed * 7 + i)); pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.86]); }
  P(pts); X.fillStyle = '#3c3630'; X.fill(); X.lineWidth = Math.max(1.5, r * 0.12); X.strokeStyle = '#17130f'; X.stroke();
  P([[pts[5][0] * 0.7, pts[5][1] * 0.7], [pts[6][0] * 0.8, pts[6][1] * 0.8], [pts[7][0] * 0.7, pts[7][1] * 0.7], [0, -r * 0.1]]); X.fillStyle = '#5a5046'; X.fill();
  X.rotate(-rot); X.beginPath(); X.arc(0, 0, r * 0.84, Math.PI * 1.55, Math.PI * 1.98); X.lineWidth = Math.max(1.5, r * 0.12); X.strokeStyle = `rgba(${C8C_MORNING},${0.55 * lit})`; X.stroke();
  X.restore();
}
function c8c_hillCopy(t) {
  const H = C8C_HILL;
  P([[H.x - H.w - 30, H.base + 8], ...Array.from({ length: 33 }, (_, k) => { const x = H.x - H.w + k * (H.w * 2 / 32); return [x, c8c_hillY(x) + 14 + 7 * Math.sin(k * 1.7)]; }), [H.x + H.w + 30, H.base + 8]]);
  X.fillStyle = '#2e2924'; X.fill();
  for (const r of c8c_hillRocks()) c8c_boulder(r.x, r.y, r.r, r.seed, r.rot);
  const z = C8C_TOP;                                                // the flat-topped boulder on the summit
  P([[z.x - 76, z.y + 80], [z.x - 64, z.y + 8], [z.x - 44, z.y], [z.x + 46, z.y - 2], [z.x + 66, z.y + 10], [z.x + 80, z.y + 80]]); X.fillStyle = '#48403a'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#17130f'; X.stroke();
  line(z.x - 40, z.y + 4, z.x + 40, z.y + 2, 4, `rgba(${C8C_MORNING},.6)`);
}
function c8c_hill(t) { if (typeof c7r_hill === 'function') c7r_hill(t, { light: 'morning', helmet: true }); else c8c_hillCopy(t); }   // c7_rocks's own hill, in the morning light, Iapetus's helmet at its left foot

// --- the burnt woods along the far edge (c7_zeus's trees, the same places), still smoking in the morning ---
const C8C_TREES = Array.from({ length: 46 }, (_, i) => ({ x: -320 + i * 58 + rnd(i * 3.3) * 34, h: 70 + 80 * rnd(i * 1.7), w: 26 + 16 * rnd(i * 2.9), k: i % 3 }));
function c8c_woods(t) {
  const tt = twos(t), trees = typeof C7Z_TREES !== 'undefined' ? C7Z_TREES : C8C_TREES;
  X.save(); X.beginPath(); X.moveTo(-2000, -2000); X.lineTo(4000, -2000); X.lineTo(4000, FIELD_SLOPE_Y(4000) - 26);
  for (let x = 3000; x >= -1100; x -= 20) X.lineTo(x, Math.min(FIELD_PLAIN + 2, FIELD_SLOPE_Y(x) - 4)); X.lineTo(-2000, FIELD_PLAIN); X.closePath(); X.clip();
  layer(0.5, () => {
    for (const tr of trees) { const by = 846 + 8 * Math.sin(tr.x * 0.01), sw = Math.sin(tt * 1.3 + tr.x) * 1.5;
      line(tr.x, by, tr.x + sw * 0.5, by - tr.h * 0.7, 7, '#2a221e');                                        // a charred trunk
      for (const [k, d] of [[-1, 0.45], [1, 0.58], [-1, 0.74]]) line(tr.x, by - tr.h * d, tr.x + k * tr.w * 0.55 + sw, by - tr.h * (d + 0.16), 3.5, '#2a221e');   // bare burnt branches
      if (tr.k === 0) { ell(tr.x + sw, by - tr.h * 0.62, tr.w * 0.5, tr.h * 0.26); X.fillStyle = 'rgba(42,34,30,.85)'; X.fill(); }   // a scorched clump of leaves left
      const ember = 0.5 + 0.5 * Math.sin(tt * 3 + tr.x); circ(tr.x, by - 4, 3 + ember * 2); X.fillStyle = `rgba(255,140,60,${0.35 + 0.35 * ember})`; X.fill();   // embers at the foot
    }
    for (let i = 0; i < 16; i++) { const x0 = -200 + i * 150 + rnd(i * 9) * 60; for (let j = 0; j < 5; j++) {   // thin smoke rising and leaning left in the wind
      const ph = (t * 0.09 + j / 5 + rnd(i * 3.1)) % 1, x = x0 - ph * 120 + Math.sin(ph * 5 + i) * 14, y = 836 - ph * 300; ell(x, y, 16 + ph * 46, 10 + ph * 22); X.fillStyle = `rgba(150,140,134,${0.3 * (1 - ph) * (0.5 + 0.5 * rnd(i))})`; X.fill(); } }
  });
  X.restore();
}
// --- the morning: a low sun on the right (east), a warm haze, long shadows ---
function c8c_sky(t) {
  layer(0.1, () => { const sx = 1660, sy = 300, g = X.createRadialGradient(sx, sy, 10, sx, sy, 520); g.addColorStop(0, 'rgba(255,240,200,.75)'); g.addColorStop(0.25, 'rgba(255,226,170,.3)'); g.addColorStop(1, 'rgba(255,226,170,0)');
    X.fillStyle = g; X.fillRect(sx - 520, sy - 520, 1040, 1040); circ(sx, sy, 46); X.fillStyle = '#fff6dc'; X.fill(); });
  X.fillStyle = 'rgba(255,214,170,.14)'; X.fillRect(-2000, 300, 6000, 600);                                   // a warm low haze
}
// --- the plain after the battle: scorched patches, scattered iron (dented helmets, broken spears, a cracked shield) ---
const C8C_LITTER = [
  { k: 'helm', x: 316, y: 1050, s: 0.5, r: 0.1, c: 'crest', rest: 1 }, { k: 'spear', x: 130, y: 930, s: 1, r: -0.3, len: 150 }, { k: 'shield', x: 690, y: 916, s: 0.62, r: 0.2 },
  { k: 'helm', x: 1040, y: 1060, s: 0.58, r: 0.4, c: 'horns' }, { k: 'spear', x: 1180, y: 1066, s: 1, r: 0.12, len: 170 }, { k: 'helm', x: 1530, y: 1052, s: 0.55, r: 2.4, c: 'plume' },
  { k: 'spear', x: 1700, y: 960, s: 1, r: -0.18, len: 190 }, { k: 'helm', x: 1800, y: 1030, s: 0.5, r: -0.3, c: 'rays' }, { k: 'shield', x: 470, y: 1050, s: 0.7, r: -0.25 },
  { k: 'spear', x: 600, y: 1040, s: 1, r: 0.35, len: 140 }, { k: 'helm', x: 812, y: 894, s: 0.46, r: 0.9, c: 'crest' } ];
function c8c_helm(x, y, s, rot, crest) {                            // a dented iron helmet lying on its side
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  P([[-56, 26], [-58, -16], [-34, -54], [2, -50], [14, -40], [30, -60], [58, -18], [58, 26], [30, 26], [30, -6], [-30, -6], [-30, 26]]); X.fillStyle = C8C_IRON; X.fill(); X.lineWidth = 5; X.strokeStyle = '#1c1c24'; X.stroke();
  line(-40, -30, -18, -46, 5, 'rgba(255,255,255,.22)'); line(2, -50, 14, -40, 4, '#1c1c24');                   // a shine; the dent
  if (crest === 'crest') { P([[-10, -54], [10, -90], [46, -70], [24, -56]]); X.fillStyle = '#7a3028'; X.fill(); }
  if (crest === 'plume') { P([[-6, -54], [-2, -104], [14, -58]]); X.fillStyle = '#1a1a20'; X.fill(); }
  if (crest === 'horns') for (const k of [-1, 1]) { X.beginPath(); X.arc(k * 36, -44, 18, k > 0 ? -1.6 : 0.4 - Math.PI, k > 0 ? 0.6 : -1.6 + Math.PI * 0.1 - Math.PI); X.lineWidth = 9; X.strokeStyle = '#8a7a5a'; X.stroke(); }
  if (crest === 'rays') for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.35; line(Math.cos(a) * 44, Math.sin(a) * 44 - 10, Math.cos(a) * 70, Math.sin(a) * 70 - 10, 6, '#b8902a'); }
  X.restore();
}
function c8c_litter(t, front) {
  for (const L of C8C_LITTER) { if ((L.y > 1000) !== front || (L.rest && typeof c7r_hill === 'function')) continue;   // (c7_rocks's hill draws the resting helmet itself)
    if (L.k === 'helm') c8c_helm(L.x, L.y, L.s, L.r, L.c);
    else if (L.k === 'shield') { X.save(); X.translate(L.x, L.y); X.rotate(L.r); X.scale(L.s, L.s); ell(0, 0, 64, 26); X.fillStyle = C8C_IRON; X.fill(); X.lineWidth = 5; X.strokeStyle = '#1c1c24'; X.stroke(); line(-30, -8, 6, 14, 4, '#1c1c24'); line(6, 14, 22, 2, 4, '#1c1c24'); X.restore(); }
    else { const ux = Math.cos(L.r), uy = Math.sin(L.r); line(L.x, L.y, L.x + ux * L.len, L.y + uy * L.len, 8, '#3a2a1a'); line(L.x, L.y, L.x + ux * L.len, L.y + uy * L.len, 4.5, '#6a4a2a');   // a broken spear shaft, splintered
      P([[L.x + ux * L.len, L.y + uy * L.len], [L.x + ux * (L.len + 16) - uy * 6, L.y + uy * (L.len + 16) + ux * 6], [L.x + ux * (L.len + 10), L.y + uy * (L.len + 10)]]); X.fillStyle = '#8a6a42'; X.fill(); }
  }
}
function c8c_scorch(t) {
  for (let i = 0; i < 9; i++) { const x = 80 + rnd(i * 4.3) * 1800, y = 900 + rnd(i * 2.9) * 150; ell(x, y, 70 + 60 * rnd(i), 14 + 8 * rnd(i * 3)); X.fillStyle = 'rgba(60,44,30,.22)'; X.fill(); }
  for (let i = 0; i < 26; i++) { const x = -100 + rnd(i * 6.1) * 2100, y = 890 + rnd(i * 3.3) * 180, sw = Math.sin(twos(t) * 2.2 + i) * 4;   // scorched grass tufts stirring in the wind
    line(x, y, x - 6 + sw, y - 16, 3, '#5a4a2a'); line(x + 5, y, x + 2 + sw, y - 12, 3, '#6a5a32'); }
}
// dust blowing off the rocks (left, with the wind), and dust puffs where things land
function c8c_drift(t) { const tt = twos(t); for (let i = 0; i < 10; i++) { const ph = (tt * 0.16 + i / 10) % 1, x = 900 - ph * 760 + rnd(i) * 80, y = c8c_hillY(clamp(x, 160, 960)) - 30 - ph * 90 - rnd(i * 3) * 40;
  ell(x, y, 34 + ph * 60, 10 + ph * 16); X.fillStyle = `rgba(214,198,166,${0.26 * Math.sin(ph * Math.PI)})`; X.fill(); } }
function c8c_puff(t, x, y, t0, s = 1, n = 7) { const d = t - t0; if (d < 0 || d > 1.0) return;
  for (let k = 0; k < n; k++) { const px = x + (rnd(k * 2.3 + t0) - 0.5) * 2 * 40 * s * (0.5 + d), py = y - 6 - d * 40 * s * rnd(k * 3.1 + t0), r = 40 * s * (0.35 + 0.5 * d) * (0.6 + 0.5 * rnd(k * 5.7));
    ell(px, py, r, r * 0.6); X.fillStyle = `rgba(206,190,152,${0.55 * (1 - d)})`; X.fill(); } }

// --- the Hundred-Handers (c7_battle's giant: cast HUNDRED tints, a crowd of heads, a fan of open hands, real legs) ---
const C8C_HSK = ['#b09470', '#9a7060', '#8a948a'], C8C_HTU = ['#7a6442', '#6a4232', '#4c5a52'];   // Cottus ochre-tan, Briareos rust-brown, Gyes slate-green-grey
const C8C_HH = [{ x: 960, y: 925, s: 1.05 }, { x: 1620, y: 932, s: 1.04 }, { x: 1300, y: 915, s: 1.0 }];   // Cottus, Briareos, Gyes (all facing LEFT)
const C8C_RINGS = 9;
// an open hand (c2_hundred's c2hh_handAt when loaded; this copy otherwise): palm, four spread fingers, the thumb out, one dark outline
function c8c_handCopy(x, y, a, s, col, u, k) {
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
function c8c_hand(x, y, a, s, col, u, k) { (typeof c2hh_handAt === 'function' ? c2hh_handAt : c8c_handCopy)(x, y, a, s, col, u, k); }
// a hand closed round something (an arm, a chain): the palm on it, four fingers curled over its near side, the thumb round its far side
function c8c_grip(x, y, a, s, col, k, close = 1) {
  const ol = c8c_sh(col, 0.32), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux; X.lineCap = 'round';
  ell(x, y, 11 * s, 9.5 * s, a); X.fillStyle = col; X.fill(); X.lineWidth = 3.2 * s; X.strokeStyle = ol; X.stroke();
  const th = [x - nx * k * 8 * s, y - ny * k * 8 * s], te = [x + ux * 12 * s - nx * k * lerp(16, 9, close) * s, y + uy * 12 * s - ny * k * lerp(16, 9, close) * s];
  line(th[0], th[1], te[0], te[1], 7.6 * s, ol); line(th[0], th[1], te[0], te[1], 4.8 * s, col);
  for (let f = 0; f < 4; f++) { const off = (f - 1.5) * 4.6 * s, p0 = [x + ux * 6 * s + nx * off, y + uy * 6 * s + ny * off], L = lerp(15, 10, close) * s, p1 = [p0[0] + ux * L * 0.6 + nx * k * L * 0.8 * close, p0[1] + uy * L * 0.6 + ny * k * L * 0.8 * close];
    line(p0[0], p0[1], p1[0], p1[1], 6.6 * s, ol); line(p0[0], p0[1], p1[0], p1[1], 4.2 * s, col); }
}
function c8c_fist(x, y, s, col) { const ol = c8c_sh(col, 0.4); circ(x, y, 14 * s); X.fillStyle = col; X.fill(); X.lineWidth = 3.5 * s; X.strokeStyle = ol; X.stroke();
  for (let f = 0; f < 3; f++) line(x - 8 * s + f * 7 * s, y - 4 * s, x - 6 * s + f * 7 * s, y + 4 * s, 2.2 * s, ol); }
// one long extra arm (shoulder S -> elbow -> hand H, the elbow bowed to side b), ending in an open hand, a grip or a fist
function c8c_limb(S, H, s, sk, b, end = 'open', o = {}) {
  const dx = H[0] - S[0], dy = H[1] - S[1], d = Math.hypot(dx, dy) || 1, L = Math.max(d * 1.08, o.L || 0), h = Math.sqrt(Math.max(0, (L / 2) ** 2 - (d / 2) ** 2)), E = [(S[0] + H[0]) / 2 - dy / d * h * b, (S[1] + H[1]) / 2 + dx / d * h * b];
  const ol = c8c_sh(sk, 0.48), col = c8c_sh(sk, 0.86); X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 25 * s; X.beginPath(); X.moveTo(...S); X.lineTo(...E); X.lineTo(...H); X.stroke();
  X.strokeStyle = col; X.lineWidth = 19 * s; X.beginPath(); X.moveTo(...S); X.lineTo(...E); X.lineTo(...H); X.stroke();
  const a = Math.atan2(H[1] - E[1], H[0] - E[0]), hs = o.hs || s * 1.18, hc = c8c_sh(sk, 0.94);
  if (end === 'grip') c8c_grip(H[0], H[1], a, hs, hc, o.k || 1, o.close ?? 1);
  else if (end === 'fist') c8c_fist(H[0], H[1], hs, hc);
  else if (end === 'open') c8c_hand(H[0], H[1], a, hs, hc, o.u ?? 0.6, o.k || 1);
  return { E, a };
}
function c8c_knee(H, F, Lg, f) { const dx = F[0] - H[0], dy = F[1] - H[1], d = Math.min(Math.hypot(dx, dy), Lg * 1.998), h = Math.sqrt(Math.max(0, Lg * Lg - d * d / 4)), n = [-dy / (Math.hypot(dx, dy) || 1), dx / (Math.hypot(dx, dy) || 1)];
  return [(H[0] + F[0]) / 2 + n[0] * h * -f, (H[1] + F[1]) / 2 + n[1] * h * -f]; }
// the giant (c7_battle's c7b_giant, without the rocks): o { x, y, s, flip, lift, fan(j, k) -> {a, open}, L, R, eyes, mouth, brow, lookUp, look, tilt, roar, nod }
function c8c_giant(t, i, o) {
  const s = o.s, f = o.flip ? -1 : 1, tt = twos(t), sk = C8C_HSK[i], tu = C8C_HTU[i];
  const yb = o.y - (o.lift || 0), x = o.x, br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, shY = yb - 290 * s + br * 0.5, hipY = yb - 150 * s;
  X.lineCap = 'round'; X.lineJoin = 'round';
  for (let j = C8C_RINGS - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const fo = o.fan(j, k), u = fo.open ?? 0.6, a = fo.a, ang = -Math.PI / 2 + k * a, L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s, bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L, mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    X.strokeStyle = shade(sk, 0.48); X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = shade(sk, 0.84 - 0.012 * j); X.lineWidth = 18 * s; X.stroke();
    const ha = Math.atan2(ey - my, ex - mx);
    if (fo.fist) c8c_fist(ex, ey, s * 1.18, c8c_sh(sk, 0.94)); else c8c_hand(ex, ey, ha, s * 1.18, c8c_sh(sk, 0.94), u, k);
  }
  const Lg = 82 * s, feet = o.feet || [[x - f * 14 * s, o.y], [x + f * 14 * s, o.y]], lg = '#3a3a48', rim = '#6a6a7c';
  for (const q of [1, 0]) { const H = [x + (q ? f * 16 : -f * 6) * s, hipY + 10 * s], F = feet[q], Kn = c8c_knee(H, F, Lg, f), c = q ? shade(lg, 0.78) : lg;
    line(H[0], H[1], Kn[0], Kn[1], 40 * s, rim); line(Kn[0], Kn[1], F[0], F[1] - 4 * s, 37 * s, rim);
    line(H[0], H[1], Kn[0], Kn[1], 34 * s, c); line(Kn[0], Kn[1], F[0], F[1] - 4 * s, 31 * s, c);
    ell(F[0] + f * 14 * s, F[1] - 2 * s, 30 * s, 13 * s); X.fillStyle = rim; X.fill(); ell(F[0] + f * 14 * s, F[1] - 2 * s, 26 * s, 10 * s); X.fillStyle = q ? '#1e1e24' : '#2a2a30'; X.fill(); }
  const R = 58 * s, nod = (o.nod || 0) * 10 * s, headX = x + (o.look || 0) * 6 * s, headY = shY - 72 * s + br + nod, lu = o.lookUp || 0, ox0 = f * 0.8 * 10 * s, heads = [];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2); heads.push([headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), headY + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s - nod * 0.4, R * 0.62, h]); }
  heads.sort((a, b) => a[1] - b[1]);
  for (const [hx, hy, r, h] of heads) { const wob = Math.sin(tt * 1.3 + h * 2.1) * 0.25, ox = ox0 + f * wob * 3 * s, oy = -lu * 6 * s;
    circ(hx, hy, r); X.fillStyle = shade(sk, 0.92); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.5); X.stroke();
    X.save(); circ(hx, hy, r); X.clip(); X.fillStyle = '#4a4038'; X.fillRect(hx - r, hy - r, 2 * r, r * 0.55 + oy * 0.5); X.restore();
    const shut = blinkAt(t, 300 + i * 13 + h * 7);
    for (const k2 of [-1, 1]) { const ex = hx + ox + k2 * 10.5 * s, ey = hy + 3 * s + oy;
      if (shut) line(ex - 4.5 * s, ey, ex + 4.5 * s, ey, 3 * s, DARK); else { ell(ex, ey, 3.8 * s, 4.6 * s); X.fillStyle = DARK; X.fill(); }
      const ang = o.brow ?? 0.6; line(ex - k2 * 3 * s, ey - (6 + 3 * ang) * s, ex + k2 * 7 * s, ey - (10 - 2 * ang) * s, 3 * s, DARK); }
    const ry = (o.roar || 0) * (0.55 + 0.45 * Math.abs(Math.sin(tt * 9 + h)));
    if (ry > 0.1) { ell(hx + ox * 1.2, hy + 17 * s + oy, 5.5 * s, (2 + 7 * ry) * s); X.fillStyle = '#3a1a18'; X.fill(); }
    else { X.beginPath(); X.moveTo(hx + ox * 1.2 - 7 * s, hy + 19 * s + oy); X.quadraticCurveTo(hx + ox * 1.2, hy + 15 * s + oy, hx + ox * 1.2 + 7 * s, hy + 19 * s + oy); X.lineWidth = 3 * s; X.strokeStyle = DARK; X.stroke(); }
  }
  X.save(); X.beginPath(); X.rect(x - 900 * s, yb - 2000 * s, 1800 * s, 2000 * s - 66 * s); X.clip();
  const g = HUNDRED(i, { skin: sk, tunic: tu, t, x, y: yb, s, flip: o.flip, arms: 0, heads: 0, L: o.L || 'rest', R: o.R || 'rest',
    eyes: o.eyes || 'open', mouth: o.mouth || 'frown', brow: c8c_brow(o.flip, 1.1 * (o.brow ?? 0.6)), lookUp: lu, look: o.look || 0, tilt: (o.tilt || 0) + (o.nod || 0) * 0.25 });
  X.restore();
  { rr(x - 50 * s, hipY - 46 * s, 100 * s, 13 * s, 6 * s); X.fillStyle = '#6a5a40'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#2a2418'; X.stroke(); }   // the rope belt
  for (let k = 0; k < 3; k++) { ell(x + (rnd(k * 3 + i) - 0.5) * 90 * s, shY + (40 + rnd(k * 7 + i) * 140) * s, (9 + 7 * rnd(k)) * s, (5 + 3 * rnd(k * 2)) * s); X.fillStyle = 'rgba(60,48,34,.3)'; X.fill(); }   // dust of the war on the tunic
  g.shY = shY; g.hipY = hipY; g.sk = sk; g.x = x; g.s = s;
  return g;
}
// the fan of arms: at rest, half open, swaying; up 0..1 raises every arm high; down 0..1 swings them down; fist 1 closes the hands
function c8c_fanAt(t, i, open = 0.4, up = 0, down = 0, fist = 0) { const tt = twos(t);
  return (j, k) => { const af = 0.07 + 0.024 * j, ao = 0.36 + (j / (C8C_RINGS - 1)) * 0.7;
    let a = lerp(af, ao, open) + (rnd(j * 5 + i * 3 + k) - 0.5) * 0.1 * open + (0.035 + 0.05 * open) * Math.sin(tt * 2.3 - j * 0.45 + i * 1.3 + (k > 0 ? 0.6 : 0));
    a = lerp(a, 0.08 + 0.03 * j, up); a = lerp(a, 1.15 + 0.07 * j, down);
    return { a, open: lerp(open, 0.15, fist), fist: fist > 0.5 }; }; }
function c8c_shoulder(G, side) { return [G.x + side * 46 * G.s, G.shY + 30 * G.s]; }   // where an extra arm leaves the body (G: {x, s, shY})

// --- the Titans (no iron): cast TITAN / KRONOS, kneeling in a line facing the hill (LEFT) ---
const C8C_KY = 1012;                                               // the kneeling line's ground (the crack's far lip runs just in front)
const C8C_LINE = [{ id: 'kronos', x: 820, s: 0.46 }, { id: 'iapetus', i: 4, x: 960, s: 0.5 }, { id: 'hyperion', i: 3, x: 1100, s: 0.5 }, { id: 'crius', i: 2, x: 1240, s: 0.5 }, { id: 'coeus', i: 1, x: 1380, s: 0.5 }];
const C8C_HAUL = { x: 870, y0: 1090, y1: 968 };                    // Iapetus hauled out of the rubble at the hill's right foot (feet line)
const C8C_KDIG = { x: 744, y: 968 };                               // where Kronos is dragged out, last
// the hands together in the lap (bound): a point just in front of the knees
function c8c_lap(m, y = C8C_KY) { return [m.x - 30 * m.s * 2, y - 132 * m.s]; }
function c8c_dust(x, y, s, seed) { for (let k = 0; k < 4; k++) { ell(x + (rnd(seed + k * 3) - 0.5) * 80 * s, y + (rnd(seed * 2 + k) - 0.5) * 120 * s, (10 + 8 * rnd(k + seed)) * s, (6 + 4 * rnd(k * 2 + seed)) * s); X.fillStyle = 'rgba(150,130,100,.32)'; X.fill(); } }
function c8c_cuff(x, y, s, open = 0) {                              // an iron cuff round a wrist (open 0..1: the two halves apart)
  for (const k of [-1, 1]) { X.save(); X.translate(x, y); X.rotate(k * open * 0.9); X.beginPath(); X.ellipse(0, 0, 21 * s, 15 * s, 0, k < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, k < 0 ? Math.PI * 1.5 : Math.PI * 0.5);
    X.lineWidth = 12 * s; X.strokeStyle = '#1c1c24'; X.stroke(); X.lineWidth = 8 * s; X.strokeStyle = C8C_IRON; X.stroke(); X.restore(); }
  X.save(); X.beginPath(); X.ellipse(x, y, 21 * s, 15 * s, 0, Math.PI * 1.1, Math.PI * 1.5); X.lineWidth = 3 * s; X.strokeStyle = 'rgba(230,230,240,.55)'; X.stroke(); X.restore();
}
// a chain of iron links between two points, sagging
function c8c_chain(x1, y1, x2, y2, sag, s = 0.5, col = '#5c5c66') {
  const L = Math.hypot(x2 - x1, y2 - y1) + sag, n = Math.max(2, Math.round(L / (22 * s))); X.save();
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + 4 * sag * u * (1 - u), du = 0.01, nx = lerp(x1, x2, u + du) - cx, ny = lerp(y1, y2, u + du) + 4 * sag * (u + du) * (1 - u - du) - cy;
    ell(cx, cy, 13 * s, 7.5 * s, Math.atan2(ny, nx) + (i % 2 ? Math.PI / 2 : 0)); X.lineWidth = 9 * s; X.strokeStyle = '#1c1c24'; X.stroke(); X.lineWidth = 5.5 * s; X.strokeStyle = col; X.stroke(); }
  X.restore();
}

// ---------- 2b. who does what at time t ----------
function c8c_zeus(t) {
  const T = c8c_T(), st = ease((t - T.step) / 0.35), x = C8C_TOP.x - 18 + 30 * st, set = ease((t - T.winK) / 0.3);
  const down = ease((t - T.decide - 0.2) / 0.4), kr = ease((t - T.glare - 0.1) / 0.35);
  return { x, y: typeof c7r_hillSurf === 'function' ? c8c_standY(x) : C8C_TOP.y + 1, walk: t > T.step && t < T.step + 0.35 ? 2.6 : 0, lookUp: lerp(0, -0.75, down) + 0.2 * kr, tilt: lerp(0, 0.18, down) - 0.06 * kr,
    brow: lerp(0.3, 0.9, set) + 0.25 * kr, eyes: t > T.glare && t < T.e_open ? 'open' : undefined, blink: t > T.glare - 0.1 && t < T.e_open ? false : undefined, mouth: 'flat' };
}
function c8c_drawZeus(t) {
  const z = c8c_zeus(t), s = 0.44;
  const g = ZEUS({ t, x: z.x, y: z.y, s, flip: false, walk: z.walk, L: [0.12, 0.92], R: [0.4, 0.62], lookUp: z.lookUp, tilt: z.tilt, brow: c8c_brow(false, z.brow), eyes: z.eyes, blink: z.blink, mouth: z.mouth });
  const h = g.hands[1]; BOLT(t, h[0], h[1] + 4, s * 0.9, Math.PI + 0.12, { flare: 0.25 + 0.15 * Math.sin(twos(t) * 5) });   // the bolt in his RIGHT hand, point down
  circ(h[0], h[1], 17 * s); X.fillStyle = '#e8c09a'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade('#e8c09a', 0.55); X.stroke();     // his fist over the grip
  return g;
}
// the five gods on the hill behind him (as c5_grows; Hades and Poseidon cast beardLow): x, facing RIGHT toward the Titans
// (x2: their places on c7_rocks's hill when it is loaded: two on the left, three on the right of Zeus's top boulder)
const C8C_GODS = [{ f: HADES, x: 350, x2: 262, s: 0.4, seed: 1 }, { f: POSEIDON, x: 405, x2: 328, s: 0.41, seed: 2 }, { f: HESTIA, x: 462, x2: 560, s: 0.4, seed: 4 }, { f: DEMETER, x: 694, x2: 614, s: 0.4, seed: 3 }, { f: HERA, x: 750, x2: 668, s: 0.41, seed: 5 }];
function c8c_drawGods(t) {
  const T = c8c_T(), down = ease((t - T.lookDown) / 0.4), out = [];
  C8C_GODS.forEach((G, n) => {
    const c7 = typeof c7r_hillSurf === 'function', gx = c7 ? G.x2 : G.x, y = c7 ? c8c_standY(gx) : c8c_hillY(gx) + 6, sway = Math.sin(twos(t) * 1.1 + n) * 0.02;
    let o = { t, x: gx, y, s: G.s, flip: false, L: 'rest', R: 'rest', lookUp: lerp(-0.2, -0.8, down), tilt: lerp(0.04, 0.2, down) + sway, mouth: 'flat', brow: c8c_brow(false, 0.5) };
    if (G.f === POSEIDON) { const ch = c8c_pulse(t, T.winK, 0.9); o.tilt -= 0.14 * ch; o.L = [0.5, 0.42]; o.R = [0.5, 0.42]; o.brow = c8c_brow(false, 0.8); }   // arms folded, chin up on "winners"
    if (G.f === HADES) { o.brow = c8c_brow(false, 0.9); o.L = [0.2, 0.9]; }
    if (G.f === DEMETER) { o.brow = c8c_brow(false, -0.5); o.mouth = 'frown'; o.L = c8c_mixP('rest', 'chin', ease((t - T.went - 0.2) / 0.4)); }
    if (G.f === HERA) { o.brow = c8c_brow(false, 0.6); o.R = [0.55, 0.45]; o.L = [0.5, 0.45]; o.eyes = t > T.glare ? 'half' : undefined; }
    if (G.f === HESTIA) { const turn = ease((t - T.hestia) / 0.35); o.brow = c8c_brow(false, -0.7); o.mouth = 'frown';
      if (turn > 0.5) { o.flip = true; o.tilt = 0.32; o.lookUp = -1; o.eyes = 'closed'; o.L = 'face'; o.acc = 'tear'; } else { o.L = c8c_mixP('rest', [0.3, 0.2], turn * 2); } }
    out.push({ g: G.f(o), G });
  });
  return out;
}
// Iapetus hauled out ([after] end and [pull]): { y (feet), lean (radians, + = back away from Cottus), L, R, face }
function c8c_iap(t) {
  const T = c8c_T(), res = ease((t - T.resist) / 0.25), up = ease((t - T.haul) / (T.up - T.haul)), sag = ease((t - T.sag) / 0.35), tt = twos(t);
  const y = lerp(C8C_HAUL.y0, C8C_HAUL.y1, up) + 22 * sag, strain = res * (1 - sag) * (0.8 + 0.2 * Math.sin(tt * 14));
  const lean = -0.16 * strain - 0.05 * up * (1 - sag) + 0.1 * sag;
  const face = t < T.resist ? { eyes: 'closed', mouth: 'frown', brow: 0.6 } : sag > 0.4 ? { eyes: 'half', mouth: 'frown', brow: -0.6, lookUp: -1 } : t > T.haul && t < T.haul + 0.6 ? { eyes: 'closed', mouth: 'yell', brow: 1 } : { eyes: 'open', mouth: 'yell', brow: 1.1 };
  const tilt = lerp(-0.12 * res, 0.5, sag);
  const L = sag > 0 ? c8c_mixP([-0.2, 0.2], [0.05, 0.98], sag) : [-0.25, 0.18];                       // the free fist clenched at his chest, then hanging
  return { y, lean, strain, sag, up, face, tilt, L };
}
// the line: every Titan's state at t (in [bind] and [open]); before that, Hyperion/Crius/Coeus kneel unbound and Iapetus/Kronos are not in it
function c8c_line(t, j) {
  const T = c8c_T(), m = C8C_LINE[j], kr = j === 0, tt = twos(t);
  let x = m.x, y = C8C_KY, tilt = 0.32, lookUp = -0.6, eyes = 'half', mouth = 'frown', brow = -0.7, look = 0, drop = 0, lean = 0, shake2 = 0, body = 'kneel';
  const bound = t >= T.snap - 0.05, sink = ease((t - T.jerk) / 0.3) * 0.08 + ease((t - T.sent) / 0.4) * 0.05;
  tilt += sink + 0.03 * Math.sin(tt * 1.4 + j);
  if (j === 2 && t < T.v_bind) { const lk = c8c_pulse(t, T.hypLook, T.sag - T.hypLook + 0.3); tilt -= 0.36 * Math.min(1, lk * 1.6); lookUp = lerp(-0.6, 0.1, Math.min(1, lk * 1.6)); look = -0.5 * lk; eyes = lk > 0.3 ? 'open' : eyes; }   // Hyperion looks round at Iapetus, then down
  if (j === 3 && t > T.snap - 0.05 && t < T.snap + 0.35) { eyes = 'closed'; brow = -1; }                                    // Crius flinches as the cuff snaps
  if (j === 4 && t > T.sent && t < T.v_open) { lookUp = -1; tilt += 0.06; }                                                // Coeus looks down at the ground on "sent below"
  if (j === 1 && t > T.kLand && t < T.kLand + 0.9) { look = -0.8; tilt -= 0.12; eyes = 'open'; }                           // Iapetus glances at Kronos as he lands
  let kAir = null;
  if (kr) { tilt = -0.04; lookUp = 0.2; eyes = 'half'; mouth = 'flat'; brow = 1.0;                                         // Kronos: head up, jaw set, angry
    if (t < T.kLand) { const u = ease((t - T.kUp) / (T.kLand - T.kUp)); kAir = u; body = 'stand'; x = lerp(C8C_KDIG.x, m.x, u); y = lerp(C8C_KDIG.y + 40, C8C_KY, u) - Math.sin(u * Math.PI) * 120; tilt = 0.1; }
    if (t >= T.kLand && t < T.kHead) { tilt = 0.28; lookUp = -0.5; }                                                         // he lands, head jolted down
    if (t >= T.kHead) { tilt = lerp(0.28, -0.05, ease((t - T.kHead) / 0.3)); }
    if (t > T.glare) { tilt = lerp(-0.05, -0.34, ease((t - T.glare) / 0.3)); lookUp = 1; eyes = 'open'; brow = 1.2; look = 0; }   // turns and glares UP at Zeus (up-left)
    if (t > T.growl && t < T.growl + 0.5) mouth = 'yell';
  }
  // the crack: a lurch as it runs past, then the fall in turn (the chain drags them over the lip, from the right end)
  const ts = T.slam + T.run * (1520 - m.x) / (1520 - 640);
  if (t > ts) { const [, jy] = shake(t - ts, 8); y += jy; shake2 = 1; if (!kr) { eyes = 'big'; mouth = 'O'; lookUp = -1; } }
  const tf = T.fall[j === 0 ? 4 : 4 - j];
  if (t > tf - 0.25 && !kr) { const d = t - tf + 0.25; lean = 0.55 * easeIn(d / 0.3); x += 14 * easeIn(d / 0.3); const d2 = d - 0.25; if (d2 > 0) drop = 1100 * d2 * d2 + 90 * d2; }
  if (kr && t > tf - 0.35) { const d = t - tf + 0.35; x += 30 * ease(d / 0.35); lean = 0.2 * easeIn(d / 0.35); const d2 = d - 0.35; if (d2 > 0) drop = 700 * d2 * d2 + 60 * d2; }
  return { m, x, y, s: m.s, tilt, lookUp, eyes, mouth, brow, look, drop, lean, bound, body, kAir, shake2 };
}
const c8c_xf = (p, st) => { const c = Math.cos(st.lean), sn = Math.sin(st.lean), dx = p[0] - st.x, dy = p[1] - st.y; return [st.x + dx * c - dy * sn, st.y + dx * sn + dy * c + st.drop]; };
function c8c_drawTitan(t, st) {
  const m = st.m, kr = m.id === 'kronos', lap = c8c_lap({ x: st.x, s: st.s }, st.y), drop = st.body === 'kneel' ? 62 * st.s : 0;
  let L, R;
  if (st.body === 'kneel') { L = c8c_armTo(st.x, st.y, st.s, -1, lap[0] - 2, lap[1], drop); R = c8c_armTo(st.x, st.y, st.s, 1, lap[0] + 10, lap[1] + 2, drop); }
  else { L = [0.15, 0.85]; R = [0.4, -0.95]; }                                                                         // Kronos dangling from the giant's hand by his right arm
  const o = { t, x: st.x, y: st.y, s: st.s, flip: true, pose: st.body, L, R, tilt: st.tilt, lookUp: st.lookUp, eyes: st.eyes, mouth: st.mouth, brow: c8c_brow(true, st.brow), look: st.look, blink: st.eyes === 'open' && kr ? false : undefined };
  X.save(); X.translate(0, st.drop); X.translate(st.x, st.y); X.rotate(st.lean); X.translate(-st.x, -st.y);
  const g = kr ? KRONOS({ ...o, crown: 'dark' }) : TITAN(m.i, o);
  c8c_dust(st.x, st.y - 150 * st.s, st.s, m.x);
  if (st.bound && st.body === 'kneel') { const [a, b] = g.hands; c8c_chain(a[0], a[1] + 2, b[0], b[1] + 2, 6, st.s * 0.8); c8c_cuff(a[0] + 6 * st.s, a[1], st.s * 0.8); c8c_cuff(b[0] + 6 * st.s, b[1], st.s * 0.8); }
  X.restore();
  g.hw = g.hands.map(h => c8c_xf(h, st)); g.hd = c8c_xf(g.head, st); g.st = st;
  return g;
}

// ---------- 2c. the crack in the plain (runs right to left along the front of the line) ----------
const C8C_CRACK = { x0: 640, x1: 1520 };
function c8c_front(t) { const T = c8c_T(); return lerp(C8C_CRACK.x1, C8C_CRACK.x0, easeOut((t - T.slam - 0.12) / T.run)); }
function c8c_opened(t) { return ease((t - c8c_T().slam - 0.1) / 0.9); }
function c8c_far(x) { return 1022 + 4 * Math.sin(x * 0.045) + 3 * Math.sin(x * 0.13); }
function c8c_gap(t, x) { const T = c8c_T(), f = c8c_front(t); if (t < T.slam + 0.1 || x < f || x > C8C_CRACK.x1 + 10) return 0;
  return (6 + c8c_opened(t) * (40 + 8 * Math.sin(x * 0.021 + 1) + 14 * clamp((x - 1100) / 400))) * clamp((x - f) / 110) * clamp((C8C_CRACK.x1 + 25 - x) / 70); }
function c8c_near(t, x) { const g = c8c_gap(t, x); return g > 0 ? c8c_far(x) + g : 1200; }
function c8c_branch(t) { const T = c8c_T(), u = easeOut((t - T.slam) / 0.25); if (u <= 0) return null; return [[1462, 940], [1478, 962], [1470, 984], [1494, 1004], [1508, 1022]].slice(0, 1 + Math.round(u * 4)); }
function c8c_crack(t) {
  const T = c8c_T(); if (t < T.slam) return;
  const br = c8c_branch(t); if (br) { X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath(); br.forEach((p, i) => (i ? X.lineTo(...p) : X.moveTo(...p))); X.lineWidth = 14; X.strokeStyle = '#0c0a0c'; X.stroke(); X.lineWidth = 3; X.strokeStyle = '#5a4a30'; X.stroke(); X.restore(); }
  if (t < T.slam + 0.1) return;
  const xs = []; for (let x = C8C_CRACK.x0 - 10; x <= C8C_CRACK.x1 + 30; x += 9) xs.push(x);
  P([...xs.map(x => [x, c8c_far(x)]), ...xs.slice().reverse().map(x => [x, c8c_far(x) + c8c_gap(t, x)])]); X.fillStyle = '#0a080a'; X.fill();
  P([...xs.map(x => [x, c8c_far(x)]), ...xs.slice().reverse().map(x => [x, c8c_far(x) + Math.min(14, c8c_gap(t, x) * 0.35)])]); X.fillStyle = '#4a3a2a'; X.fill();   // the far wall's face
  X.beginPath(); xs.forEach((x, i) => { const y = c8c_far(x) + c8c_gap(t, x); i ? X.lineTo(x, y) : X.moveTo(x, y); }); X.lineWidth = 4; X.strokeStyle = '#5a4a30'; X.stroke();   // the near lip
  const f = c8c_front(t); if (f > C8C_CRACK.x0 + 5) { X.beginPath(); X.moveTo(f + 4, c8c_far(f) + 3); X.lineTo(f - 26, c8c_far(f) + 1); X.lineTo(f - 40, c8c_far(f) + 7); X.lineWidth = 3; X.strokeStyle = '#1a1410'; X.stroke(); }
  for (let i = 0; i < 8; i++) { const ph = (t * 1.6 + i / 8) % 1, x = C8C_CRACK.x0 + 60 + rnd(i * 3.7) * (C8C_CRACK.x1 - C8C_CRACK.x0 - 80); if (c8c_gap(t, x) < 12) continue;   // grit trickling in
    circ(x + 4 * Math.sin(i), c8c_far(x) + 4 + ph * c8c_gap(t, x), 2.6); X.fillStyle = `rgba(150,120,80,${1 - ph})`; X.fill(); }
}
function c8c_clip(t) { X.beginPath(); X.moveTo(-3000, -3000); X.lineTo(3000, -3000); X.lineTo(3000, 1300); for (let x = 2000; x >= -400; x -= 9) X.lineTo(x, Math.min(1300, c8c_near(t, x))); X.lineTo(-3000, 1300); X.closePath(); X.clip(); }

// ---------- 2d. the giants at time t ----------
// Cottus: [after] digging with one long arm (three rocks tossed), the grip on Iapetus's hand; [pull] the haul; [bind] binding Iapetus, then
// dragging Kronos out and dropping him, the last cuffs; [open] standing, grim
function c8c_tossRock(t, k) { const T = c8c_T(), d = t - T.toss[k]; if (d < 0 || d > 0.95) return null; const u = d / 0.95;
  return [lerp(C8C_HAUL.x + 10, [1180, 1500, 1140][k], u), lerp(930, [905, 912, 900][k], u) - Math.sin(u * Math.PI) * (300 + 60 * k), 22 + 4 * k, d * 6]; }
function c8c_cottusArm(t, iapG, kroG) {                            // { H (hand), end, k, o } or null
  const T = c8c_T(), dig = k => [C8C_HAUL.x + 24 * Math.sin(k * 2.1), 928 + 10 * Math.sin(k * 3.3)];
  if (t < T.losers) {                                              // digging: reach into the rubble, lift a rock, fling it, again
    let H = dig(0), end = 'open', u = 0.3;
    for (let k = 0; k < 3; k++) { const d = t - T.toss[k]; if (d > -0.5 && d < 0) { H = c8c_kv(d, [[-0.5, dig(k)], [-0.25, dig(k + 1)], [0, [C8C_HAUL.x + 60, 840]]]); end = 'grip'; }
      if (d >= 0 && d < 0.5) { H = c8c_kv(d, [[0, [C8C_HAUL.x + 60, 840]], [0.25, [C8C_HAUL.x + 140, 780]], [0.5, dig(k + 2)]]); u = 0.9; } }
    return { H, end, u };
  }
  if (t < T.v_bind) {                                              // the grip on Iapetus's raised hand / forearm, hauling
    if (!iapG) { const H = c8c_kv(t, [[T.losers, dig(3)], [T.grab, [C8C_HAUL.x + 6, 960]]]); return { H, end: t > T.grab - 0.1 ? 'grip' : 'open', u: 0.8 }; }
    const fh = iapG.hw[1], fe = iapG.wrist || fh; return { H: [lerp(fh[0], fe[0], 0.3) + 4, lerp(fh[1], fe[1], 0.3) + 6], end: 'grip', close: 1, k: -1 };
  }
  if (t < T.v_open) {
    if (kroG && t >= T.kUp - 0.35 && t < T.kLand + 0.12) { const h = kroG.hw[1]; return { H: [h[0] + 4, h[1] - 6], end: 'grip', k: -1 }; }   // holding Kronos by the wrist
    if (t < T.kUp - 0.35) { const H = c8c_kv(t, [[T.v_bind, [930, 932]], [T.out1, [930, 932]], [T.kUp - 0.6, [760, 860]], [T.kUp - 0.35, [C8C_KDIG.x + 20, C8C_KDIG.y - 30]]]); return { H, end: 'open', u: 0.7 }; }
    const lap = kroG ? kroG.hw[0] : [790, 940];
    const H = c8c_kv(t, [[T.kLand + 0.12, [lap[0] + 30, lap[1] - 40]], [T.kCuff - 0.15, [lap[0] + 22, lap[1] - 22]], [T.kCuff, [lap[0] + 18, lap[1] - 8]], [T.kCuff + 0.4, [lap[0] + 18, lap[1] - 8]], [T.kCuff + 0.9, [900, 760]]]);
    return { H, end: t > T.kCuff - 0.05 && t < T.kCuff + 0.45 ? 'grip' : 'open', u: 0.5, k: -1 };
  }
  return null;
}
function c8c_drawGiants(t, stLine, iapG, kroG, o = {}) {
  const T = c8c_T(), tt = twos(t), out = {};
  const raise = o.slam ? ease((t - T.raise) / 0.25) * (1 - ease((t - T.slam + 0.08) / 0.08)) : 0, hit = o.slam ? ease((t - T.slam + 0.08) / 0.08) * (1 - ease((t - T.slam - 0.45) / 0.5)) : 0;
  // Gyes (2): binding Crius and Coeus in [bind]; in [open] he pounds the plain, then his hand guides Coeus over the lip
  { const G = C8C_HH[2], lift = -60 * hit, lk = t > T.slam - 0.1 && t < T.v_deep ? 0.6 : 0;
    const g = c8c_giant(t, 2, { x: G.x, y: G.y, s: G.s, flip: true, lift, fan: c8c_fanAt(t, 2, 0.35, raise * 0.5, hit * 0.25, 0), L: [0.3, 0.75], R: [0.3, 0.75], brow: 0.7, lookUp: -0.4 - lk, mouth: hit > 0.3 ? 'yell' : 'frown', roar: hit * 0.6 });
    out.gyes = g; }
  // Briareos (1): stands guard at the right with the coil of chain over his shoulder; in [open] he pounds the plain
  { const G = C8C_HH[1], lift = -60 * hit;
    const g = c8c_giant(t, 1, { x: G.x, y: G.y, s: G.s, flip: true, lift, fan: c8c_fanAt(t, 1, 0.45, raise * 0.5, hit * 0.25, 0), L: 'rest', R: [0.25, 0.8], brow: 0.8, lookUp: -0.2, look: -0.3, mouth: hit > 0.3 ? 'yell' : 'frown', roar: hit * 0.6 });
    if (t < T.v_bind) { const c = [G.x - 6, g.shY + 60 * G.s]; for (let r = 0; r < 3; r++) { X.save(); X.translate(c[0], c[1] + r * 8); for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; ell(Math.cos(an) * (48 - r * 6) * G.s, Math.sin(an) * (26 - r * 3) * G.s, 10 * G.s, 6 * G.s, an + (a % 2 ? Math.PI / 2 : 0)); X.lineWidth = 6 * G.s; X.strokeStyle = '#5c5c66'; X.stroke(); } X.restore(); } }   // the coil of chain on his arm
    out.bri = g; }
  // Cottus (0)
  { const G = C8C_HH[0], haul = t > T.v_pull && t < T.v_bind ? ease((t - T.haul) / 0.35) * (1 - 0.8 * ease((t - T.sag) / 0.4)) : 0, nod = c8c_pulse(t, T.sag + 0.1, 0.7) * 0.6;
    const lean = t < T.v_bind ? -0.4 : 0;
    const g = c8c_giant(t, 0, { x: G.x, y: G.y, s: G.s, flip: true, lift: -14 * haul, fan: c8c_fanAt(t, 0, 0.3 + 0.2 * haul), L: [0.2, 0.85], R: [0.3, 0.75], brow: 0.75 + 0.3 * haul, look: lean, lookUp: t < T.v_bind ? -0.5 : -0.3, mouth: haul > 0.5 ? 'yell' : 'frown', roar: haul * 0.25, nod, tilt: 0.06 * haul });
    out.cottus = g; }
  return out;
}

function c8c_drawIap(t, res) {
  const T = c8c_T();
      // Iapetus in the rubble at the hill's right foot ([after] end, [pull])
      if (t >= T.losers && t < T.v_bind) {
        const ia = c8c_iap(t), s = 0.5, x = C8C_HAUL.x, y = ia.y;
        if (t < T.v_pull) {                                        // only his hand and forearm break out of the rubble on "losers"
          const u = ease((t - T.hand) / 0.3), hx = x + 34, hy = lerp(960, 912, u); line(x + 20, 960, hx, hy, 26 * s, shade(TITANS[4].robe, 0.9)); circ(hx, hy, 17 * s); X.fillStyle = '#e0b48c'; X.fill(); X.lineWidth = 2; X.strokeStyle = shade('#e0b48c', 0.55); X.stroke();
          res.iap = { hw: [[hx, hy], [hx, hy]], wrist: [x + 26, 950] };
          for (let k = 0; k < 3; k++) c8c_boulder(x - 30 + k * 36, 960 + (k % 2) * 6, 28 - k * 3, 70 + k, k);   // the rubble over him
          c8c_puff(t, hx, 940, T.hand, 0.6, 6);
        } else {
          X.save(); X.beginPath(); X.rect(x - 400, -2000, 800, 2000 + 996); X.clip();   // what is still under the rubble stays hidden
          X.translate(x, y); X.rotate(ia.lean); X.translate(-x, -y);
          const shX = x + 58 * s, shY = y - 290 * s + 12 * s;
          const grip = [x + 92 + 14 * ia.up, y - 300 * s - 40 + 26 * ia.sag];               // his right hand, held up in Cottus's grip
          const g = TITAN(4, { t, x, y, s, flip: false, L: ia.L, R: c8c_armTo(x, y, s, 1, grip[0], grip[1]), tilt: ia.tilt, eyes: ia.face.eyes, mouth: ia.face.mouth, brow: c8c_brow(false, ia.face.brow), lookUp: ia.face.lookUp ?? 0.4, blink: false });
          c8c_dust(x, y - 120 * s, s, 9);
          if (ia.sag < 0.3 && t > T.resist) { const f = g.hands[0]; line(f[0] - 7 * s, f[1] - 3 * s, f[0] + 7 * s, f[1] - 3 * s, 2.5 * s, shade('#e0b48c', 0.55)); }   // the free fist clenched
          X.restore();
          const c = Math.cos(ia.lean), sn = Math.sin(ia.lean), xf = p => [x + (p[0] - x) * c - (p[1] - y) * sn, y + (p[0] - x) * sn + (p[1] - y) * c];
          res.iap = { hw: g.hands.map(xf), wrist: xf([lerp(shX, g.hands[1][0], 0.72), lerp(shY, g.hands[1][1], 0.72)]), head: xf(g.head), R: g.R };
          // rocks tumble off him as he comes up, and the rubble round his legs in front
          for (let k = 0; k < 3; k++) { const d = t - T.haul - k * 0.08; if (d > 0 && d < 0.8) c8c_boulder(x - 40 + k * 40 + d * (k - 1) * 90, 1020 - 60 * Math.sin(Math.min(1, d / 0.5) * Math.PI) * (1 - k * 0.2) + d * 80, 18, 80 + k, d * 6); }
          for (let k = 0; k < 5; k++) c8c_boulder(x - 70 + k * 34, 982 + (k % 2) * 10 + Math.abs(k - 2) * 4, 30 - Math.abs(k - 2) * 3, 90 + k, k * 0.7);
          c8c_puff(t, x, 980, T.haul + 0.1, 0.9, 8);
        }
      }
}
// ---------- 2e. the whole plain at time t (every view but [deep] draws this same world) ----------
function c8c_place(t, o = {}) {
  const T = c8c_T(), res = {};
  PLACES.field_day(t, { sky: c8c_sky, quake: o.quake || 0,
    back: () => {
      c8c_woods(t); c8c_scorch(t);
      c8c_hill(t); c8c_drift(t);
      c8c_litter(t, false);
      res.gods = c8c_drawGods(t); res.zeus = c8c_drawZeus(t);
      if (o.crack) c8c_crack(t);
    },
    cast: () => {
      // the line (kneeling) first among the far things? No: the giants stand behind the line, so they are drawn first
      const sts = C8C_LINE.map((m, j) => c8c_line(t, j));
      res.sts = sts;
      // Kronos in the air is drawn after the giants (in front of Cottus); everything else in the line after the giants too
      res.giants = c8c_drawGiants(t, sts, res.iap, null, { slam: o.slam });
      c8c_drawIap(t, res);                                         // Iapetus (nearer than Cottus) in front of him
      // Cottus's working arm (in front of his body)
      const show = j => (j === 0 ? t >= T.kUp - 0.05 && t >= T.v_bind : j === 1 ? t >= T.v_bind : true);
      X.save(); if (o.crack) c8c_clip(t);
      res.titans = [];
      for (let j = 0; j < 5; j++) if (show(j)) res.titans[j] = c8c_drawTitan(t, sts[j]);
      X.restore();
      // the long chain running down the line, wrist to wrist (from [bind] on)
      if (t >= T.snap - 0.05) { X.save(); if (o.crack) c8c_clip(t); const tg = res.titans, jerk = c8c_pulse(t, T.jerk, 0.5);
        for (let j = 1; j < 4; j++) { const a = tg[j], b = tg[j + 1]; if (!a || !b) continue; const pa = a.hw[1], pb = b.hw[0], sg = Math.max(4, 40 - 30 * jerk - Math.max(0, (Math.max(a.st.drop, b.st.drop) > 0 ? 30 : 0)));
          c8c_chain(pa[0], pa[1] + 4, pb[0], pb[1] + 4, sg, 0.46); }
        if (tg[0] && tg[1] && t > T.kCuff) c8c_chain(tg[0].hw[1][0], tg[0].hw[1][1] + 4, tg[1].hw[0][0], tg[1].hw[0][1] + 4, 30, 0.46);
        X.restore(); }
      // Cottus's long working arm
      const cg = res.giants.cottus, ca = c8c_cottusArm(t, res.iap, res.titans && res.titans[0]);
      if (ca) c8c_limb(c8c_shoulder(cg, -1), ca.H, C8C_HH[0].s, C8C_HSK[0], 1, ca.end, { k: ca.k || 1, u: ca.u, close: ca.close });
      for (let k = 0; k < 3; k++) { const r = c8c_tossRock(t, k); if (r) c8c_boulder(r[0], r[1], r[2], 40 + k, r[3]); }
      // Gyes's binding arms ([bind]): two to Crius's wrists, two more to Coeus's; they withdraw after the snap; in [open] one guides Coeus
      const gg = res.giants.gyes, tg = res.titans;
      if (t >= T.v_bind && t < T.v_open && tg[3] && tg[4]) {
        const back = ease((t - T.out0 - 0.2) / 0.5);
        for (const [j, side] of [[3, -1], [3, 1], [4, 1]]) { const w = tg[j].hw[side < 0 ? 1 : 0], aim = [w[0] + side * 4, w[1] - 6], rest = [gg.x + side * 120, gg.shY + 120];
          const H = [lerp(aim[0], rest[0], back), lerp(aim[1], rest[1], back)], open = clamp((T.snap - t) / 0.2);
          c8c_limb(c8c_shoulder(gg, side), H, C8C_HH[2].s, C8C_HSK[2], side, back > 0.3 ? 'open' : 'grip', { k: side, u: 0.6, close: 1 - open * 0.6, hs: j === 3 ? 2.1 : 1.3 }); }
      }
      if (o.slam && tg[4]) { const st = tg[4].st, gU = ease((t - T.guide) / 0.3) * (1 - ease((t - T.fall[0] - 0.2) / 0.3)); if (gU > 0) {
        const H = [lerp(gg.x + 120, tg[4].hd[0] + 40, gU), lerp(gg.shY + 120, tg[4].hd[1] + 30, gU)]; c8c_limb(c8c_shoulder(gg, -1), H, C8C_HH[2].s, C8C_HSK[2], -1, 'open', { k: -1, u: 0.7 }); } }
      // the giants' fists pound the plain ([open]); dust at the hits
      if (o.slam) { const raise = ease((t - T.raise) / 0.25), hit = ease((t - T.slam + 0.08) / 0.08), back = ease((t - T.slam - 0.5) / 0.4);
        for (const [gi, gk] of [[2, 'gyes'], [1, 'bri']]) { const g = res.giants[gk], G = C8C_HH[gi];
          for (const side of [-1, 1]) { const up = [g.x + side * 70 * G.s, g.shY - 260 * G.s], dn = [G.x - 40 + side * 70, G.y - 8], H = [lerp(lerp(g.x + side * 90, up[0], raise), dn[0], hit), lerp(lerp(g.shY + 140, up[1], raise), dn[1], hit)];
            const Hb = [lerp(H[0], g.x + side * 110, back), lerp(H[1], g.shY + 160, back)];
            c8c_limb(c8c_shoulder(g, side), Hb, G.s, C8C_HSK[gi], side, 'fist', { hs: G.s * 1.5 }); }
          c8c_puff(t, G.x - 40, G.y, T.slam, 1.4, 9); } }
      if (t >= T.v_bind && t < T.v_open) c8c_puff(t, C8C_LINE[0].x, C8C_KY, T.kLand, 0.8, 7);
      c8c_litter(t, true);
    } });
  return res;
}

// ---------- 2f. [deep]: the world sliced open like a map (c7_battle's strata and Tartarus pit) ----------
const C8C_DH = 1250;                                               // earth to sky = earth to Tartarus (world px)
const C8C_DBANDS = [[0, '#6a5038'], [169, '#5c4430'], [416, '#4c3828'], [689, '#3c2c22'], [884, '#2a201a'], [1209, '#1e1814']];   // c7_battle's bands, its 2000 px span scaled to 1250
function c8c_ucam(z, cx, cy, sx = 0, sy = 0) { Object.assign(CAM, { z, cx, cy }); SHADOW_K = z; X.setTransform(z, 0, 0, z, W / 2 - z * cx + sx + OFFX, H / 2 - z * cy + sy); }
function c8c_pitPath() { const P0 = C8C_DH - 40; X.beginPath(); X.moveTo(180, P0 + 3000); for (let x = 180; x <= 1740; x += 60) X.lineTo(x, P0 + 40 + 90 * Math.pow(Math.abs(x - 960) / 780, 2) * 3 + (rnd(x) - 0.5) * 40); X.lineTo(1740, P0 + 3000); X.closePath(); }
const C8C_SHAFT = (() => { const a = [[960, 0]]; for (let y = 70, k = 1; y < C8C_DH + 40; y += 70, k++) a.push([960 + (rnd(k * 3.3) - 0.5) * 90 + Math.sin(k * 0.7) * 30, y]); return a; })();
function c8c_shaftX(y) { const a = C8C_SHAFT; for (let i = 1; i < a.length; i++) if (y <= a[i][1]) return lerp(a[i - 1][0], a[i][0], (y - a[i - 1][1]) / (a[i][1] - a[i - 1][1])); return a[a.length - 1][0]; }
function c8c_lineY(t) { const T = c8c_T(); return lerp(40, C8C_DH - 140, easeOut(clamp((t - T.v_deep) / (T.sky + 0.3 - T.v_deep)))); }
function c8c_tinyTitan(x, y, h, robe, up, t, k, crown) {           // a tiny falling Titan: arms up, a pale rim so it reads on the dark rock
  const tt = twos(t), sw = Math.sin(tt * 7 + k) * 0.2;
  X.save(); X.lineCap = 'round';
  for (const pass of [0, 1]) { const c = pass ? robe : 'rgba(255,236,200,.55)', w = pass ? 1 : 1.7;
    line(x - h * 0.12, y, x, y - h * 0.4, h * 0.13 * w, c); line(x + h * 0.12, y, x, y - h * 0.4, h * 0.13 * w, c); line(x, y - h * 0.35, x, y - h * 0.72, h * 0.3 * w, c);
    for (const s of [-1, 1]) line(x, y - h * 0.7, x + s * h * (0.25 + sw * s * 0.1), y - h * (1.08 + up * 0.1), h * 0.1 * w, c);
    circ(x, y - h * 0.86, h * 0.16 * (pass ? 1 : 1.3)); X.fillStyle = pass ? '#e0b48c' : 'rgba(255,236,200,.55)'; X.fill(); }
  if (crown) { P([[x - h * 0.13, y - h * 0.96], [x - h * 0.12, y - h * 1.1], [x, y - h * 1.02], [x + h * 0.12, y - h * 1.1], [x + h * 0.13, y - h * 0.96]]); X.fillStyle = C8C_IRON; X.fill(); }
  X.restore();
}
function c8c_measure(x, y0, y1, u, a) {                            // a gold measure from the earth line (y0) toward y1, drawn out to u
  if (u <= 0) return; const y = lerp(y0, y1, u), d = Math.sign(y1 - y0); X.save(); X.globalAlpha = a; X.lineCap = 'round';
  line(x, y0, x, y, 26, '#5a3a10'); line(x, y0, x, y, 16, '#f0c860');
  line(x - 130, y0, x + 130, y0, 30, '#5a3a10'); line(x - 124, y0, x + 124, y0, 20, '#f0c860');   // the earth mark between the two halves
  if (u > 0.98) { const ym = (y0 + y1) / 2; for (const o of [-22, 22]) { line(x - 70, ym + o, x + 70, ym + o, 22, '#5a3a10'); line(x - 66, ym + o, x + 66, ym + o, 13, '#f0c860'); } }   // '=' ticks: the two halves are equal
  if (u > 0.98) { P([[x - 48, y1 - d * 70], [x, y1], [x + 48, y1 - d * 70]]); X.fillStyle = '#f0c860'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#5a3a10'; X.stroke(); line(x - 70, y1, x + 70, y1, 14, '#f0c860'); }
  X.restore();
}
function c8c_deepSet(t) {
  const T = c8c_T(), tt = twos(t), D = C8C_DH;
  // the sky above the earth, up to its vault: day-blue near the land, deep starry blue at the top
  { const g = X.createLinearGradient(0, -D - 200, 0, 0); g.addColorStop(0, '#0a1030'); g.addColorStop(0.45, '#2a4a8a'); g.addColorStop(0.85, '#8ab0dc'); g.addColorStop(1, '#e8dcc0'); X.fillStyle = g; X.fillRect(-4000, -D - 3000, 10000, D + 3000); }
  for (let i = 0; i < 120; i++) { const x = -1800 + rnd(i * 1.7) * 5500, y = -D - 400 + rnd(i * 2.3) * 900; circ(x, y, 3 + 4 * rnd(i * 3)); X.fillStyle = `rgba(255,250,225,${0.35 + 0.45 * Math.abs(Math.sin(tt * 1.3 + i))})`; X.fill(); }
  X.beginPath(); X.moveTo(-4000, -D + 300); X.quadraticCurveTo(960, -D - 300, 5900, -D + 300); X.lineWidth = 22; X.strokeStyle = 'rgba(200,210,255,.35)'; X.stroke();   // the sky's vault
  X.fillStyle = '#04040a'; X.beginPath(); X.moveTo(-4000, -D + 300); X.quadraticCurveTo(960, -D - 300, 5900, -D + 300); X.lineTo(5900, -D - 3000); X.lineTo(-4000, -D - 3000); X.fill();   // the black beyond it
  { const sx = 1700, sy = -260, g = X.createRadialGradient(sx, sy, 10, sx, sy, 380); g.addColorStop(0, 'rgba(255,240,200,.8)'); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g; X.fillRect(sx - 380, sy - 380, 760, 760); circ(sx, sy, 60); X.fillStyle = '#fff6dc'; X.fill(); }
  X.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 9; i++) { const cx = ((i * 640 + t * 22) % 5600) - 1600, cy = -300 - rnd(i * 3) * 700; ell(cx, cy, 200, 44); X.fill(); ell(cx + 80, cy - 26, 110, 36); X.fill(); }
  // the land: Othrys left, Olympus right, the plain, the hill of stone and the burnt woods small
  X.fillStyle = '#4a4450'; P([[-700, 0], [-160, -380], [150, -320], [520, 0]]); X.fill();
  X.fillStyle = '#d8dce8'; P([[1500, 0], [1900, -460], [2200, -400], [2700, 0]]); X.fill(); X.fillStyle = '#ffffff'; P([[1840, -360], [1900, -460], [1960, -380]]); X.fill();
  for (let i = 0; i < 30; i++) { const x = -800 + i * 160 + rnd(i) * 60; line(x, -2, x, -30 - 20 * rnd(i * 3), 6, '#2a221e'); const ph = (t * 0.1 + rnd(i * 5)) % 1; ell(x - ph * 40, -40 - ph * 160, 14 + ph * 30, 8 + ph * 14); X.fillStyle = `rgba(150,140,134,${0.3 * (1 - ph)})`; X.fill(); }
  P([[560, 0], [660, -70], [760, -96], [860, -64], [940, 0]]); X.fillStyle = '#3c3630'; X.fill();   // the hill of stone, small
  circ(760, -110, 9); X.fillStyle = '#efe9dc'; X.fill();                                             // Zeus on it, a white speck
  for (const [x, c] of [[1150, C8C_HSK[0]], [1260, C8C_HSK[2]], [1370, C8C_HSK[1]]]) { line(x, 0, x, -90, 26, c); circ(x, -104, 18); X.fillStyle = c; X.fill(); }   // the three giants, small
  // the slab of the earth: c7_battle's strata down to the dark
  X.save(); X.beginPath(); X.rect(-4000, 0, 10000, 6000); X.clip();
  C8C_DBANDS.forEach(([y, c], k) => { X.fillStyle = c; X.beginPath(); X.moveTo(-4000, y); for (let x = -4000; x <= 6000; x += 80) X.lineTo(x, y + Math.sin(x * 0.004 + k) * 18); X.lineTo(6000, 6000); X.lineTo(-4000, 6000); X.fill(); });
  for (let i = 0; i < 170; i++) { const x = -1800 + rnd(i * 2.9) * 5500, y = 80 + rnd(i * 3.7) * (D - 60); ell(x, y, 16 + 22 * rnd(i), 8 + 10 * rnd(i * 2)); X.fillStyle = 'rgba(20,14,10,.35)'; X.fill(); }   // stones
  X.strokeStyle = '#3a2a1a'; X.lineWidth = 5; for (let i = 0; i < 40; i++) { const x = -1600 + rnd(i * 5.1) * 5200; if (Math.abs(x - 960) < 90) continue; const sw = Math.sin(tt * 0.8 + i) * 4; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + 30 * Math.sin(i) + sw, 90, x - 20 + sw, 150 + 80 * rnd(i)); X.stroke(); }   // roots
  for (let i = 0; i < 22; i++) { const x = -1400 + rnd(i * 3.3) * 4800, y = 700 + rnd(i * 7.7) * 600, p = 0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i));   // glowing veins
    X.strokeStyle = `rgba(255,150,70,${0.35 * p})`; X.lineWidth = 5; X.beginPath(); X.moveTo(x, y); for (let k = 1; k < 5; k++) X.lineTo(x + k * 44, y + Math.sin(i + k * 2) * 30); X.stroke(); }
  // Tartarus: c7_battle's black pit under everything, murky coils, a dull red glow at the bottom
  c8c_pitPath(); X.fillStyle = '#05040a'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#140e0c'; X.stroke();
  X.save(); c8c_pitPath(); X.clip();
  for (let i = 0; i < 12; i++) { const cx = 300 + rnd(i * 3.1) * 1320 + Math.sin(t * 0.6 + i) * 30, cy = D + 220 + rnd(i * 5.7) * 500; X.strokeStyle = `rgba(70,50,90,${0.35 + 0.15 * Math.sin(tt + i)})`; X.lineWidth = 6;
    X.beginPath(); X.ellipse(cx, cy, 90 + 60 * rnd(i), 26 + 12 * rnd(i * 2), Math.sin(t * 0.3 + i) * 0.3, 0, Math.PI * 1.6); X.stroke(); }
  { const p = 0.45 + 0.1 * Math.sin(tt * 2), g = X.createRadialGradient(960, D + 800, 20, 960, D + 800, 700); g.addColorStop(0, `rgba(150,40,30,${0.55 * p})`); g.addColorStop(1, 'rgba(150,40,30,0)'); X.fillStyle = g; X.fillRect(160, D - 40, 1600, 1600); }
  X.restore();
  X.restore();
  X.fillStyle = mixHex('#3e5a2a', '#a89a6a', 0.4); X.fillRect(-4000, -4, 10000, 14);              // the turf line
  // the shaft: the crack in the plain running down to the pit, dark with a faint warm rim
  { X.lineCap = 'round'; X.lineJoin = 'round'; const path = () => { X.beginPath(); C8C_SHAFT.forEach((p, i) => (i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]))); };
    path(); X.lineWidth = 60; X.strokeStyle = 'rgba(20,12,8,.5)'; X.stroke(); path(); X.lineWidth = 34; X.strokeStyle = '#0c0806'; X.stroke(); path(); X.lineWidth = 4; X.strokeStyle = 'rgba(255,190,120,.35)'; X.stroke(); }
  // the tiny chained line sinking toward the pit (Kronos last, at the top, still crowned)
  { const y0 = c8c_lineY(t), robes = [TITANS[1].robe, TITANS[2].robe, TITANS[3].robe, TITANS[4].robe, '#4a5060'], pts = [];
    for (let k = 0; k < 5; k++) { const y = y0 + (4 - k) * 46, x = c8c_shaftX(y) + Math.sin(tt * 2 + k) * 6; pts.push([x, y]); }
    for (let k = 0; k < 4; k++) { const a = pts[k], b = pts[k + 1]; line(a[0], a[1] - 40, b[0], b[1] + 2, 5, 'rgba(255,236,200,.5)'); line(a[0], a[1] - 40, b[0], b[1] + 2, 3, '#7a7a84'); }
    pts.forEach(([x, y], k) => c8c_tinyTitan(x, y, 46, robes[k], 1, t, k, k === 4));
    for (let i = 0; i < 8; i++) { const ph = (tt * 1.4 + i / 8) % 1; circ(c8c_shaftX(y0 - 60 + ph * 300) + (rnd(i) - 0.5) * 20, y0 - 60 + ph * 300, 3); X.fillStyle = `rgba(150,120,80,${1 - ph})`; X.fill(); } }   // grit falling with them
  // the two equal measures: earth -> Tartarus on "below the earth", earth -> sky on "the sky stands above it"
  const mx = 2200, a = 1;
  c8c_measure(mx, 0, D, ease((t - T.mBelow) / 0.5), a);
  c8c_measure(mx, 0, -D, ease((t - T.mSky) / 0.5), a);
  const both = c8c_pulse(t, T.above, 0.6); if (both > 0) { X.save(); X.globalCompositeOperation = 'lighter'; for (const yy of [-D, D]) { const g = X.createRadialGradient(mx, yy, 4, mx, yy, 160); g.addColorStop(0, `rgba(255,220,140,${0.6 * both})`); g.addColorStop(1, 'rgba(255,220,140,0)'); X.fillStyle = g; X.fillRect(mx - 160, yy - 160, 320, 320); } X.restore(); }
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c8c_f = (z, x, y) => [z, x / 1920, y / 1080];
const C8C_F = {
  after: [c8c_f(1.0, 960, 560), c8c_f(1.015, 960, 560)],          // wide under the banner (a near hold)
  after_in: typeof c7r_hill === 'function' ? c8c_f(1.12, 860, 588) : c8c_f(1.12, 860, 610),                                 // the push toward Zeus, the hill and Cottus on "decide"
  pull: typeof c7r_hill === 'function' ? [c8c_f(1.4, 860, 688), c8c_f(1.36, 858, 690)] : [c8c_f(1.72, 860, 742), c8c_f(1.64, 858, 748)],   // medium: the haul, Zeus watching from the top-left (Settle); (c7_rocks's taller hill: a touch wider and higher, so Zeus stays in)
  bind: [c8c_f(3.3, 1226, 922), c8c_f(3.4, 1226, 924)],           // insert: Crius's wrists, the giant hands
  bind_out: typeof c7r_hill === 'function' ? c8c_f(1.46, 1134, 676) : c8c_f(1.46, 1120, 790),                                // the chained line
  bind_k: typeof c7r_hill === 'function' ? c8c_f(1.34, 900, 672) : c8c_f(1.52, 900, 792),                                   // the line's end: Kronos dropped in
  open: c8c_f(1.0, 960, 580),                                      // wide: the slam and the crack
  open_in: typeof c7r_hill === 'function' ? c8c_f(1.36, 690, 690) : c8c_f(1.42, 690, 712),                                  // Kronos glaring up at Zeus (PushIn)
};
const c8c_k3 = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c8_chains.after', (t, V) => {                                // wide under the banner; push in on "decide"; the hand in the rubble on "losers"
  const T = c8c_T(), F = C8C_F;
  camPath(t, [c8c_k3(V.t, F.after[0]), c8c_k3(T.push0, F.after[1]), c8c_k3(T.push1, F.after_in), c8c_k3(V.t1, [F.after_in[0] + 0.02, F.after_in[1], F.after_in[2]])]);
  c8c_place(t);
});
VIEW('c8_chains.pull', (t, V) => {                                 // medium: Cottus hauls Iapetus out of the rocks; he pulls back, then sags
  const T = c8c_T(), F = C8C_F.pull, d = t - V.t, st = d > 0 ? 0.012 * Math.exp(-5 * d) * Math.cos(9 * d) : 0, hh = handheld(t, t > T.resist && t < T.sag ? 2.2 : 0.8, 3);
  const [kx, ky] = shake(t - T.haul, 6);
  camPath(t, [c8c_k3(V.t, F[0]), c8c_k3(V.t + 0.7, [F[1][0] + st, F[1][1], F[1][2]]), c8c_k3(V.t1, [F[1][0] - 0.02, F[1][1], F[1][2]])], hh[0] + kx, hh[1] + ky);
  c8c_place(t);
});
VIEW('c8_chains.bind', (t, V) => {                                 // insert: the cuffs snap on "bound"; pull out down the chained line; pan to Kronos
  const T = c8c_T(), F = C8C_F, [kx, ky] = shake(t - T.snap, 10), [k2, k3] = shake(t - T.kLand, 7);
  camPath(t, [c8c_k3(V.t, F.bind[0]), c8c_k3(T.out0, F.bind[1]), c8c_k3(T.out1, F.bind_out), c8c_k3(T.pan0, F.bind_out), c8c_k3(T.pan1, F.bind_k), c8c_k3(V.t1, [F.bind_k[0] + 0.03, F.bind_k[1], F.bind_k[2]])], kx + k2, ky + k3);
  const w = c8c_place(t);
  // a spark where the iron bites shut
  const d = t - T.snap; if (d > 0 && d < 0.35 && w.titans[3]) { const [x, y] = w.titans[3].hw[0]; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 1, x, y, 40); g.addColorStop(0, `rgba(255,250,220,${0.9 * (1 - d / 0.35)})`); g.addColorStop(1, 'rgba(255,250,220,0)'); X.fillStyle = g; X.fillRect(x - 40, y - 40, 80, 80); X.restore();
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.6, L = 6 + 22 * (d / 0.35); line(x + Math.cos(a) * 4, y + Math.sin(a) * 4, x + Math.cos(a) * L, y + Math.sin(a) * L, 2, '#fff8d8', 1 - d / 0.35); } }
});
VIEW('c8_chains.open', (t, V) => {                                 // wide: the fists, the crack; PushIn on Kronos's glare and Zeus; they go down
  const T = c8c_T(), F = C8C_F, [kx, ky] = shake(t - T.slam, 14), hh = handheld(t, t > T.in1 ? 1.2 : 0.4, 11);
  camPath(t, [c8c_k3(V.t, F.open), c8c_k3(T.in0, F.open), c8c_k3(T.in1, F.open_in), c8c_k3(V.t1, [F.open_in[0] + 0.04, F.open_in[1], F.open_in[2]])], kx + hh[0], ky + hh[1]);
  c8c_place(t, { crack: true, slam: true, quake: t > T.slam && t < T.slam + 0.5 ? 3 * (1 - (t - T.slam) / 0.5) : 0 });
});
VIEW('c8_chains.deep', (t, V) => {                                 // cutaway: the world in section; TiltDown after the line; pull out on "sky"
  const T = c8c_T(), D = C8C_DH, hh = handheld(t, 0.8, 17);
  const k = camKeys(t, [[V.t, 0.86, 960, 160], [T.dn0, 0.86, 960, 170], [T.dn1, 0.86, 960, D - 260], [T.po0, 0.86, 960, D - 250], [T.po1, 0.38, 1300, 80], [V.t1, 0.375, 1300, 80]]);
  const [z, cx, cy] = k, [kx, ky] = shake(t - T.far - 0.1, 6);
  c8c_ucam(z, cx, cy, hh[0] + kx, hh[1] + ky);
  c8c_deepSet(t);
});

// ---------- 5. sound (the @sound line; reaction sounds on the frame of the face that makes them) ----------
SHOT('c8_chains', {
  plan(S) {
    const T = c8c_T();
    sfx(T.t0 + 0.4, 'crow-caw', 0.3);                                                                  // the crows circling over the hill
    T.toss.forEach((t0, k) => { sfx(t0 - 0.05, k ? 'stone-holds' : 'lore-hundred-handers-a', k ? 0.35 : 0.55); sfx(t0 + 0.92, 'landing-stone', 0.6); });   // Cottus lifts and flings rocks off the pile
    sfx(T.step + 0.02, 'footstep-stone', 0.45); sfx(T.step + 0.2, 'footstep-stone', 0.35);           // Zeus steps to the edge of his boulder
    sfx(T.hand, 'debris-fall', 0.45);                                                                  // a hand breaks out of the rubble on "losers"
    sfx(T.resist - 0.02, 'stone-holds', 0.9);                                                          // the rocks strain as he pulls back ("For all their courage")
    sfx(T.haul + 0.02, 'vox-groan', 0.75);                                                             // Iapetus's heavy groan as he is hauled up (his face: eyes shut, mouth open)
    sfx(T.haul + 0.1, 'debris-fall', 0.6);                                                             // the rocks tumble off him
    sfx(T.sag + 0.02, 'vox-sigh', 0.7);                                                                // his breath goes out as his shoulders drop on "beaten"
    sfx(T.snap - 0.02, 'gear-metal-lock', 0.9);                                                        // the cuffs bite shut on "bound"
    sfx(T.jerk - 0.04, 'chains', 0.85);                                                                // the chain jerks taut on "bitter chains"
    sfx(T.kUp - 0.05, 'debris-fall', 0.4);                                                             // Kronos dragged out of the rubble
    sfx(T.kLand, 'body-fall-heavy', 0.8);                                                              // dropped to his knees
    sfx(T.kCuff - 0.02, 'gear-metal-lock', 0.6);                                                       // the last cuffs
    sfx(T.slam - 0.02, 'god-fist', 0.85);                                                              // the giants' fists pound the plain
    sfx(T.slam + 0.08, 'rock-crack', 0.95);                                                            // the crack runs along the line ("They went down")
    sfx(T.growl, 'vox-grumble', 0.85);                                                                 // Kronos growls up at Zeus on "Tartarus"
    sfx(T.hestia, 'robes-rustle', 1.0);                                                                // Hestia turns away
    sfx(T.fall[0] - 0.1, 'chains', 0.6);                                                               // the chain drags them over the lip
    T.fall.forEach((tf, k) => sfx(tf + 0.05, 'body-fall-sand', 0.35 + 0.05 * k));                      // each goes over the edge
    // the dark swallows the last of them
                                                                // low thunder on "as far below the earth"
  },
  amb: [{ name: 'after-battle', gain: 0.32 }, { name: 'wind-hills', gain: 0.12 }],
});
