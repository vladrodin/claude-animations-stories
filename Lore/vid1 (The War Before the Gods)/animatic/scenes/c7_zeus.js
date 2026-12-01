// c7_zeus (field_fire), script v2.1: "Now Zeus unleashed his full strength. He came striding from the sky and from Olympus, hurling lightning
// as he went. Bolt after bolt flew from his hand, with thunder and a whirling flame. The great woods crackled with fire. The whole land
// seethed, and the sea boiled. The glare blinded the Titans, strong as they were. The heat reached even Chaos, the gap from the very
// beginning. It looked as if Earth and Sky were crashing into each other."
// (Hesiod, Theogony 687-712: Zeus held back his strength no longer; he came from heaven and Olympus hurling lightning; the bolts flew thick
// from his strong hand with thunder and lightning, whirling a holy flame; the earth crackled in flames, the great woods roared; the whole
// land seethed, and Ocean's streams and the barren sea; the flash blinded the Titans' eyes, strong as they were; astonishing heat seized
// Chaos; it seemed as if Earth and wide Heaven above were coming together. No blood, no one killed.)
// Round 2 (30 Nov), rebuilt on the v2.1 block. The plain is c6_ten's / c7_battle's (the standing stone at x 960, Othrys left, Olympus
// right, the red war sky): the Titans' iron shield wall LEFT facing right (c6_call's iron kit), Kronos behind it; the three Hundred-Handers
// at the front right of the stone, a boulder in every fist (c7_battle's drawing); the gods and Styx's children RIGHT behind them.
// Views: step (low-angle medium: Zeus strides out of the gods' line and plants his foot on "unleashed", the bolt flaring; Hera and Poseidon
//   stop and look at him; Cottus lowers his rocks to watch) | descend (low-angle wide under Olympus: a storm boils round the summit;
//   CrashZoom on "striding"; a fork out of the clouds on "sky", the summit flashes on "Olympus"; he raises the bolt on "hurling" and
//   lightning from the clouds AND the peak converges on it on "lightning"; he hurls it at the Titans on "as he went") | hurl (medium:
//   throw after throw on "Bolt", "bolt", "hand", a fresh bolt in his fist after each; sparks rain on Hera and Poseidon, who shield their
//   faces; the Titans flinch behind their shields) | flame (insert: he throws on "thunder"; the bolt spins slowly across the frame wrapped
//   in a whirling ring of flame, the air rippling; Hera and Poseidon step back from the heat on "whirling flame") | forest (wide: he hurls
//   a bolt over the armies into the far woods on "great", it lands on "woods", the fire runs from tree to tree on "crackled", crows burst
//   out and flee right) | seethe (wide: glowing cracks and bubbling mud between the armies on "seethed"; the camera turns to the sea far
//   off LEFT, which boils white with steam on "boiled") | blind (medium on the iron wall, PushIn: a white glare from Zeus's side on
//   "glare"; on "blinded" the four Titans throw their forearms over their eyes one after another, their spears drop to the ground and lie
//   there, they stagger back; Kronos points his men forward yelling on "strong as they were", then flings his arm over his eyes) | chaos
//   (cutaway: the world in section, c7_advice's strata: the burning plain on top, the heat pouring down glowing cracks to the old grey
//   gap far below, which flares red on "Chaos"; card CHAOS / THE GAP) | crash (wide, DutchTilt on "It looked as if": the sky turns white
//   from the top down and Ouranos's scarred far face comes down in it on "Sky", Gaia's hill face rises in the buckling ground on "Earth";
//   they meet on "crashing", a white flash, then the red sky comes back with the Titans still reeling).
// Kit: the iron Titans, Kronos at war and the small gods are c6_call's (c6c_*, or c6_ten's copies c6tnK_*), the open hand c2_hundred's
// (c2hh_handAt), Victory's wings c6_styx's (c6s_wings): called typeof-guarded, with copies at the end of this file (c7zK_*). The
// Hundred-Handers are drawn with c7_battle's drawing, copied into this file (c7z_giant) so they look the same across the cut.
// Layout as the pilot c4_first: 1 word times, 2 the worlds as pure functions of t, 3 views, 4 sound, 5 fallbacks.

// ---------- 1. word times (never typed by hand) ----------
let c7z_t = null;
function c7z_T() {
  if (c7z_t) return c7z_t;
  const sh = TL.shots.find(s => s.id === 'c7_zeus'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, now: w('Now Zeus'), zeus: w('Zeus unleashed'), unleashed: w('unleashed his'), full: w('full strength'), strength: w('strength He'),
    he: w('He came'), came: w('came striding'), striding: w('striding from'), sky: w('sky and from'), olympus: w('Olympus hurling'), hurling: w('hurling lightning'),
    lightning: w('lightning as'), as: w('as he went'), went: w('went Bolt'),
    bolt1: w('Bolt after'), after: w('after bolt'), bolt2: w('bolt flew'), flew: w('flew from'), hand: w('hand with'),
    thunder: w('thunder and'), whirling: w('whirling flame'), flame: w('flame The'),
    great: w('great woods'), woods: w('woods crackled'), crackled: w('crackled with'), fire: w('fire The whole'),
    whole: w('whole land'), land: w('land seethed'), seethed: w('seethed and'), sea: w('sea boiled'), boiled: w('boiled The'),
    glare: w('glare blinded'), blinded: w('blinded the'), titans: w('Titans strong'), strong: w('strong as'), were: w('were The heat'), heat: w('heat reached'), reached: w('reached even'),
    even: w('even Chaos'), chaos: w('Chaos the gap'), gap: w('gap from'), very: w('very beginning'), beginning: w('beginning It'),
    looked: w('It looked'), earth: w('Earth and Sky'), skyc: w('Sky were'), crashing: w('crashing into'), each: w('each other'), other: w('other') };
  for (const n of ['step', 'descend', 'hurl', 'flame', 'forest', 'seethe', 'blind', 'chaos', 'crash']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  // step: two strides out of the gods' line on "Now Zeus"; the foot planted on "unleashed"; the bolt blazes on "strength"
  T.walk0 = T.now - 0.1; T.plant = T.unleashed + 0.02; T.stride1 = T.now + 0.18; T.blaze = T.strength + 0.02; T.look = T.zeus + 0.06; T.lower = T.zeus + 0.1;
  // descend: the crash zoom on "striding"; a fork from the clouds on "sky"; the summit flashes on "Olympus"; the bolt goes up on "hurling",
  // the lightning converges on it on "lightning"; he hurls it at the Titans on "as he went"
  T.zoom = T.striding - 0.04; T.fork = T.sky + 0.04; T.peakZap = T.olympus + 0.04; T.raise = T.hurling + 0.02; T.conv = T.lightning + 0.02; T.dThrow = T.as + 0.3;
  // the bolts hurled on the plain: r = release; kind 'hurl' (at the Titans' wall, it lands in front of it), 'flame' (the insert), 'woods'
  T.th = [{ r: T.bolt1 + 0.02, kind: 'hurl', tx: 830, ty: 1000 }, { r: T.bolt2 + 0.02, kind: 'hurl', tx: 800, ty: 1060 }, { r: T.hand - 0.18, kind: 'hurl', tx: 860, ty: 960, big: 1 },   // the big one is thrown in the held beat before "hand" and lands on the word (owner 1 Dec: pause before the 4 big hits)
   
    { r: T.thunder + 0.02, kind: 'flame', tx: 860, ty: 900 }, { r: T.great + 0.02, kind: 'woods' }];
  T.th.forEach(h => { h.hit = h.r + (h.kind === 'woods' ? T.woods + 0.04 - h.r : h.kind === 'flame' ? 1.95 : 0.26); });
  T.newBolt = 0.16;                                                          // a fresh bolt crackles into his fist this long after a throw
  T.backStep = T.whirling + 0.04;                                            // Hera and Poseidon step back from the heat
  T.burn = T.crackled + 0.02;                                                // the fire starts running along the woods
  T.see = T.seethed - 0.1; T.boil = T.sea - 0.06;                            // the land seethes; the turn to the sea; it boils
  // blind: the glare on "glare"; arms over the eyes one after another from "blinded"; Kronos points on "strong", then his own arm on "were"
  T.flash = T.glare + 0.02; T.bl = [0, 1, 2, 3].map(k => T.blinded + 0.04 + k * 0.13); T.kPoint = T.strong + 0.02; T.kBlind = T.were + 0.12; T.wave = T.heat + 0.02;
  // chaos: the heat runs down the cracks from "even"; the gap flares on "Chaos"; the card from "the gap"
  T.down = T.v_chaos + 0.1; T.cflare = T.chaos + 0.04; T.card0 = T.gap - 0.04; T.card1 = T.e_chaos - 0.12;
  // crash: the tilt on "It looked as if"; Gaia's face rises on "Earth"; the white sky and Ouranos come down on "Sky"; they meet on "crashing"
  T.tilt = T.looked; T.rise = T.earth; T.lowerSky = T.skyc - 0.1; T.meet = T.crashing + 0.3; T.fade = T.other + 0.1;
  return (c7z_t = T);
}
const c7z_at = h => Math.ceil(h * 12 - 1e-6) / 12;                        // the first twos frame at or after h (a reaction sound sits on the drawn face)
const c7z_ez = (t, a, b) => ease((t - a) / (b - a));
const c7z_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c7z_k = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
function c7z_kick(t, hits, A = 12) { let sx = 0, sy = 0; for (const h of hits) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
// arm poses on per-key blends: keys = [[t, pose, blend], ...] (a release snaps in 0.08 s; a wind-up takes 0.2 s), on an arc
function c7z_pose(t, keys) {
  let from = poseOf(keys[0][1]), to = from, t0 = keys[0][0], bl = keys[0][2];
  for (let i = 1; i < keys.length; i++) { if (t < keys[i][0]) break; const u = ease((keys[i][0] - t0) / bl); from = [lerp(from[0], to[0], u), lerp(from[1], to[1], u)]; to = poseOf(keys[i][1]); t0 = keys[i][0]; bl = keys[i][2]; }
  const u = ease((t - t0) / bl), arc = Math.sin(u * Math.PI) * 0.12;
  return [lerp(from[0], to[0], u), lerp(from[1], to[1], u) - arc];
}

// ---------- 2. shared drawing helpers ----------
const c7z_sD = y => 0.42 + (y - 900) * 0.0013;                             // deeper (lower on screen) = nearer = bigger (as c6_ten / c7_battle)
const c7z_brow = (flip, v) => (flip ? v : -v);                              // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c7z_mixP = (a, b, u) => { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.12]; };
const c7z_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const c7z_sh = (hex, k) => mixHex(hex, k < 1 ? '#000000' : '#ffffff', k < 1 ? 1 - k : k - 1);
// god()'s arm for pose p: shoulder S, elbow E, hand H (breathing ignored, ~1 px); armTo: the pose that puts the hand on (tx, ty)
function c7z_armPts(x, y, s, side, p) {
  const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s, [px, py] = poseOf(p);
  let tx = sx + side * px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2;
  if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
  return { S: [sx, sy], E: [mx + side * nx * h * 0.9, my + side * ny * h * 0.9 + 4], H: [tx, ty] };
}
const c7z_armTo = (x, y, s, side, tx, ty) => { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };
// the kit (c6_call, else c6_ten's copies, else this file's copies), typeof-guarded
function c7z_K() {
  if (c7z_K.k) return c7z_K.k;
  const c6 = typeof c6c_ironTitan === 'function' && typeof c6c_geo === 'function' && typeof c6c_armour === 'function' && typeof c6c_helmet === 'function' && typeof c6c_shield === 'function'
    && typeof c6c_spear === 'function' && typeof c6c_SMALLGOD === 'function' && typeof c6c_warKronos === 'function' && typeof C6C_WAR !== 'undefined';
  const tn = !c6 && typeof c6tnK_ironTitan === 'function' && typeof c6tnK_geo === 'function' && typeof c6tnK_armour === 'function' && typeof c6tnK_helmet === 'function'
    && typeof c6tnK_shield === 'function' && typeof c6tnK_spear === 'function' && typeof c6tnK_SMALLGOD === 'function' && typeof c6tnK_warKronos === 'function' && typeof C6TNK_WAR !== 'undefined';
  const k = c6 ? { ironTitan: c6c_ironTitan, warKronos: c6c_warKronos, geo: c6c_geo, armour: c6c_armour, helmet: c6c_helmet, shield: c6c_shield, spear: c6c_spear, WAR: C6C_WAR, small: c6c_SMALLGOD }
    : tn ? { ironTitan: c6tnK_ironTitan, warKronos: c6tnK_warKronos, geo: c6tnK_geo, armour: c6tnK_armour, helmet: c6tnK_helmet, shield: c6tnK_shield, spear: c6tnK_spear, WAR: C6TNK_WAR, small: c6tnK_SMALLGOD }
    : { ironTitan: c7zK_ironTitan, warKronos: c7zK_warKronos, geo: c7zK_geo, armour: c7zK_armour, helmet: c7zK_helmet, shield: c7zK_shield, spear: c7zK_spear, WAR: C7ZK_WAR, small: c7zK_SMALLGOD };
  k.wings = typeof c6s_wings === 'function' ? c6s_wings : c7zK_wings;
  k.hand = typeof c2hh_handAt === 'function' ? c2hh_handAt : c7zK_handAt;
  return (c7z_K.k = k);
}
// a spear held at (hx, hy): blade point at angle a, tip px ahead of the hand, butt back px behind it (c7_battle's spear; bronze for the gods)
function c7z_spear(hx, hy, a, tip, back, s, dim, bronze) {
  const ux = Math.cos(a), uy = Math.sin(a), tx = hx + ux * tip, ty = hy + uy * tip, bx = hx - ux * back, by = hy - uy * back, nx = tx - ux * 40 * s, ny = ty - uy * 40 * s, mx = tx - ux * 26 * s, my = ty - uy * 26 * s;
  line(bx, by, nx, ny, 10 * s, c7z_tone('#2a1c12', dim)); line(bx, by, nx, ny, 6.5 * s, c7z_tone('#5a3e24', dim));
  P([[tx, ty], [mx - uy * 11 * s, my + ux * 11 * s], [nx, ny], [mx + uy * 11 * s, my - ux * 11 * s]]); X.fillStyle = c7z_tone(bronze ? '#c8a050' : '#8a8a9c', dim); X.fill();
  X.lineWidth = 3 * s; X.strokeStyle = c7z_tone(bronze ? '#5a4422' : '#16161e', dim); X.stroke();
  return [tx, ty];
}
function c7z_fist(hx, hy, s, skin, dim) { const sk = c7z_tone(skin, dim); circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(hx - 9 * s, hy - 4 * s, hx + 9 * s, hy - 4 * s, 2.5 * s, shade(sk, 0.55)); }
function c7z_gshield(x, y, s, dim, rot = 0) { SHIELD(x, y, s, rot); if (dim > 0) { circ(x, y, 63 * s); X.fillStyle = `rgba(11,11,20,${dim * 0.9})`; X.fill(); }
  X.save(); X.globalAlpha = 0.8; line(x - 30 * s, y - 22 * s, x - 12 * s, y - 8 * s, 4 * s, '#6a4a1a'); line(x + 18 * s, y + 14 * s, x + 32 * s, y + 26 * s, 4 * s, '#6a4a1a'); X.restore(); }   // dented by ten years
function c7z_glow(x, y, r, a, col = '255,250,214') { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${clamp(a)})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }
// lightning crackling off a point (on twos)
function c7z_crackle(t, x, y, a, s, n = 4) { if (a <= 0) return; const tt = twos(t); X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const an = rnd(Math.floor(tt * 12) * 3.1 + k) * Math.PI * 2, L = (40 + 50 * rnd(k * 7 + Math.floor(tt * 12))) * s * 1.4; X.beginPath(); X.moveTo(x, y);
    for (let q = 1; q <= 3; q++) X.lineTo(x + Math.cos(an) * L * q / 3 + (rnd(k + q * 5 + tt) - 0.5) * 18 * s, y + Math.sin(an) * L * q / 3 + (rnd(k * 3 + q + tt) - 0.5) * 18 * s);
    X.strokeStyle = `rgba(255,250,214,${clamp(a)})`; X.lineWidth = 4 * s; X.stroke(); X.strokeStyle = `rgba(255,255,255,${clamp(a)})`; X.lineWidth = 1.6 * s; X.stroke(); } X.restore(); }
// a lightning stroke (re-jagged on twos), gone in d1 s; w scales its thickness
function c7z_zap(t, x0, y0, x1, y1, t0, seed, w = 1, d1 = 0.32) {
  const d = t - t0; if (d < 0 || d > d1) return; const a = d < 0.06 ? 1 : 1 - (d - 0.06) / (d1 - 0.06), tt = Math.floor(twos(t) * 12), L = Math.hypot(x1 - x0, y1 - y0) || 1, n = Math.max(5, Math.round(L / 70));
  const nx = -(y1 - y0) / L, ny = (x1 - x0) / L, pts = [[x0, y0]];
  for (let k = 1; k < n; k++) { const u = k / n, j = (rnd(k * 7 + seed + tt) - 0.5) * Math.min(90, L * 0.12); pts.push([lerp(x0, x1, u) + nx * j, lerp(y0, y1, u) + ny * j]); } pts.push([x1, y1]);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (const [lw, c] of [[30 * w, `rgba(255,236,170,${0.3 * a})`], [11 * w, `rgba(255,250,215,${0.85 * a})`], [4 * w, `rgba(255,255,255,${a})`]]) { X.strokeStyle = c; X.lineWidth = lw; P(pts, false); X.stroke(); }
  if (d < 0.2) { const k = Math.floor(n * 0.5), [bx, by] = pts[k]; X.strokeStyle = `rgba(255,250,215,${0.7 * a})`; X.lineWidth = 4 * w; X.beginPath(); X.moveTo(bx, by); X.lineTo(bx + nx * 70 + (x1 - x0) / n * 0.6, by + ny * 70 + (y1 - y0) / n * 0.6); X.stroke(); }   // a fork
  X.restore();
}
// a strike landing on the ground: a white burst, clods thrown up, smoke (no one is hit: they land in front of the wall)
function c7z_burst(t, x, y, t0, big = 0) {
  const d = t - t0; if (d < 0 || d > 1.2) return; const K = 1 + big * 0.7;
  if (d < 0.2) c7z_glow(x, y - 30, (80 + 300 * d) * K, 0.6 * (1 - d / 0.2), '255,240,200');
  for (let j = 0; j < 14; j++) { const vx = (rnd(j * 5 + t0) - 0.5) * 300 * K, vy = -(200 + 260 * rnd(j * 9 + t0)) * K; if (d > 0.9) continue;
    circ(x + vx * d, y - 10 + vy * d + 640 * d * d, (4 + 4 * rnd(j)) * K); X.fillStyle = j % 3 ? '#4a2a1a' : '#ffb060'; X.fill(); }
  for (let k = 0; k < 4; k++) { const dd = clamp(d / 1.2); X.fillStyle = `rgba(90,70,60,${0.5 * (1 - dd)})`; ell(x + (k - 1.5) * 40 * K * (1 + dd), y - 20 - dd * 90 - k * 14, (40 + 70 * dd) * K, (16 + 24 * dd) * K); X.fill(); }
}
// sparks raining down over (x, y) from t0 for d s (the gods shield their faces under them)
function c7z_sparkRain(t, x, y, w, t0, d = 1.0, n = 26) { const e = t - t0; if (e < 0 || e > d + 0.6) return;
  X.save(); X.lineCap = 'round'; for (let k = 0; k < n; k++) { const st = t0 + rnd(k * 3.3 + x) * d, u = (t - st) / 0.6; if (u < 0 || u > 1) continue;
    const px = x + (rnd(k * 7.1 + x) - 0.5) * w + u * 30, py = y - 160 + u * 260 + 120 * u * u;
    line(px, py, px - 6, py - 16, 3, `rgba(255,${200 + 40 * rnd(k)},120,${1 - u})`); circ(px, py, 2.6); X.fillStyle = `rgba(255,250,210,${1 - u})`; X.fill(); } X.restore(); }
// a camera with a roll (Dutch tilt) that still never shows past the plate: zoomed by the cover factor, clamped like camera()
function c7z_tcam(z, fx, fy, sx = 0, sy = 0, rot = 0) {
  const r = Math.abs(rot), cover = Math.max(Math.cos(r) + (H / W) * Math.sin(r), Math.cos(r) + (W / H) * Math.sin(r)), vw = W / z, vh = H / z;
  const cx = clamp(fx * W, vw / 2 - CAM.MX, W + CAM.MX - vw / 2), cy = clamp(fy * H, vh / 2 - CAM.MY, H + CAM.MY - vh / 2), zz = z * cover;
  Object.assign(CAM, { z: zz, cx, cy }); SHADOW_K = zz;
  X.setTransform(1, 0, 0, 1, 960 + OFFX + sx, 540 + sy); if (rot) X.rotate(rot); X.scale(zz, zz); X.translate(-cx, -cy);
}
// a camera with no clamp, for the section (taller than the plate)
function c7z_ucam(z, cx, cy, sx = 0, sy = 0) { Object.assign(CAM, { z, cx, cy }); SHADOW_K = z; X.setTransform(z, 0, 0, z, 960 + OFFX - z * cx + sx, 540 - z * cy + sy); }
function c7z_flashScreen(t, times, a = 0.3, d = 0.1) { let f = 0; for (const t0 of times) { const e = t - t0; if (e >= 0 && e < d) f = Math.max(f, a * (1 - e / d)); } if (f <= 0) return; screen(); X.save(); X.fillStyle = `rgba(255,250,230,${f})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
// ---------- 2b. the Hundred-Handers and their boulders: c7_battle's drawing (copied, so they look the same across the cut) ----------
// a dark boulder (lit red by the fires on its upper rim), radius r
function c7z_boulder(x, y, r, seed, rot = 0, dim = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const n = 9, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr2 = r * (0.82 + 0.26 * rnd(seed * 7 + i)); pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.9]); }
  P(pts); X.fillStyle = c7z_tone('#3c322a', dim); X.fill(); X.lineWidth = Math.max(1.5, r * 0.16); X.strokeStyle = c7z_tone('#140f0b', dim); X.stroke();
  P([[pts[5][0] * 0.7, pts[5][1] * 0.7], [pts[6][0] * 0.8, pts[6][1] * 0.8], [pts[7][0] * 0.7, pts[7][1] * 0.7], [0, -r * 0.1]]); X.fillStyle = c7z_tone('#5a463a', dim); X.fill();   // a lit facet
  X.rotate(-rot); X.beginPath(); X.arc(0, 0, r * 0.86, Math.PI * 1.1, Math.PI * 1.75); X.lineWidth = Math.max(1.5, r * 0.14); X.strokeStyle = c7z_tone('#d0703a', dim); X.globalAlpha = 0.75; X.stroke();   // fire on its rim
  X.restore();
}
// a giant's fist round a boulder: the rock sits IN the hand, the palm against it, four fingers curled over its near face, the thumb round
// its far side. (x, y) = the wrist (the arm's end), a = the arm's direction, u 0 (still open) .. 1 (closed)
function c7z_rockFist(x, y, a, s, col, seed, k, dim = 0) {
  const ol = shade(col, 0.32), r = 19 * s, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, cx = x + ux * r * 0.95, cy = y + uy * r * 0.95;
  c7z_boulder(cx, cy, r, seed, seed * 0.7, dim);
  X.lineCap = 'round';
  const th = [x + ux * 4 * s - nx * k * 9 * s, y + uy * 4 * s - ny * k * 9 * s], te = [cx - nx * k * r * 0.72 + ux * r * 0.1, cy - ny * k * r * 0.72 + uy * r * 0.1];   // the thumb round the far side
  line(th[0], th[1], te[0], te[1], 8.5 * s, ol); line(th[0], th[1], te[0], te[1], 5.5 * s, col);
  ell(x + ux * 3 * s, y + uy * 3 * s, 10 * s, 9 * s, a); X.fillStyle = col; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = ol; X.stroke();   // the palm against the rock
  for (let f = 0; f < 4; f++) { const off = (f - 1.5) * 5.4 * s, p0 = [x + ux * 7 * s + nx * off, y + uy * 7 * s + ny * off], p1 = [cx + ux * r * 0.25 + nx * off * 1.15, cy + uy * r * 0.25 + ny * off * 1.15];   // four fingers over its face
    line(p0[0], p0[1], p1[0], p1[1], 7.6 * s, ol); line(p0[0], p0[1], p1[0], p1[1], 4.8 * s, col); }
}
// ---- the Hundred-Handers (cast HUNDRED tints; c2_hundred's crowd of heads and fan of open hands; real legs that plant step by step) ----
const C7Z_HSK = ['#b09470', '#9a7060', '#8a948a'], C7Z_HTU = ['#7a6442', '#6a4232', '#4c5a52'];   // Cottus ochre-tan, Briareos rust-brown, Gyes slate-green-grey
const C7Z_RINGS = 9;
// IK for one leg: hip H, foot F, two bones of length Lg; the knee bends toward the facing side f
function c7z_knee(H, F, Lg, f) { const dx = F[0] - H[0], dy = F[1] - H[1], d = Math.min(Math.hypot(dx, dy), Lg * 1.998), h = Math.sqrt(Math.max(0, Lg * Lg - d * d / 4)), n = [-dy / (Math.hypot(dx, dy) || 1), dx / (Math.hypot(dx, dy) || 1)];
  const sg = -f; return [(H[0] + F[0]) / 2 + n[0] * h * sg, (H[1] + F[1]) / 2 + n[1] * h * sg]; }
// o: { x (hip x), y (ground), s, flip, lift (hip rise), feet [[x, y], [x, y]] (0 near, 1 far; default standing), fan(j, k) -> {a (radians from
// straight up), rock (0 none .. 1 in the fist), open (0..1 how spread an open hand is)}, L, R (main arms), rockL, rockR (0/1), eyes, mouth, brow
// (angry 0..1), lookUp, look, roar (0..1 the crowd's mouths), dim, hands (an array: filled with every fan hand's place)}
function c7z_giant(t, i, o) {
  const s = o.s, f = o.flip ? -1 : 1, tt = twos(t), dim = o.dim || 0, tone = c => c7z_tone(c, dim), sk = tone(C7Z_HSK[i]), tu = tone(C7Z_HTU[i]), K = c7z_K();
  const yb = o.y - (o.lift || 0), x = o.x, br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, shY = yb - 290 * s + br * 0.5, hipY = yb - 150 * s;
  // 1 the fan of arms behind the body (c2_hundred's geometry): open hands, or fists closed round boulders
  X.lineCap = 'round'; X.lineJoin = 'round';
  for (let j = C7Z_RINGS - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const fo = o.fan(j, k), u = fo.open ?? 0.6, a = fo.a, ang = -Math.PI / 2 + k * a, L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s, bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L, mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    X.strokeStyle = shade(sk, 0.48); X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = shade(sk, 0.84 - 0.012 * j); X.lineWidth = 18 * s; X.stroke();
    const ha = Math.atan2(ey - my, ex - mx);
    if (fo.rock >= 1) c7z_rockFist(ex, ey, ha, s, c7z_sh(sk, 0.94), j * 13 + k * 5 + i * 31, k, dim);
    else K.hand(ex, ey, ha, s * 1.18, c7z_sh(sk, 0.94), u, k);
    if (o.hands) o.hands.push({ j, k, x: ex, y: ey, a: ha });
  }
  // 2 the legs, side-on: the far one darker, then the near one; feet flat on the ground (planted feet never slide)
  const Lg = 82 * s, feet = o.feet || [[x - f * 14 * s, o.y], [x + f * 14 * s, o.y]], lg = tone('#3a3a48'), rim = tone('#6a6a7c');
  for (const q of [1, 0]) { const H = [x + (q ? f * 16 : -f * 6) * s, hipY + 10 * s], F = feet[q], Kn = c7z_knee(H, F, Lg, f), c = q ? shade(lg, 0.78) : lg;
    line(H[0], H[1], Kn[0], Kn[1], 40 * s, rim); line(Kn[0], Kn[1], F[0], F[1] - 4 * s, 37 * s, rim);
    line(H[0], H[1], Kn[0], Kn[1], 34 * s, c); line(Kn[0], Kn[1], F[0], F[1] - 4 * s, 31 * s, c);
    ell(F[0] + f * 14 * s, F[1] - 2 * s, 30 * s, 13 * s); X.fillStyle = rim; X.fill(); ell(F[0] + f * 14 * s, F[1] - 2 * s, 26 * s, 10 * s); X.fillStyle = tone(q ? '#1e1e24' : '#2a2a30'); X.fill(); }
  // 3 the crowd of heads (c2_hundred's ring of eight round the main head, hair caps), angry: brows down at the middle, eyes on the foe
  const R = 58 * s, headX = x + (o.look || 0) * 6 * s, headY = shY - 72 * s + br, lu = o.lookUp || 0, ox0 = f * 0.8 * 10 * s, heads = [];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2); heads.push([headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), headY + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s, R * 0.62, h]); }
  heads.sort((a, b) => a[1] - b[1]);
  for (const [hx, hy, r, h] of heads) { const wob = Math.sin(tt * 1.3 + h * 2.1) * 0.25, ox = ox0 + f * wob * 3 * s, oy = -lu * 6 * s;
    circ(hx, hy, r); X.fillStyle = shade(sk, 0.92); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.5); X.stroke();
    X.save(); circ(hx, hy, r); X.clip(); X.fillStyle = tone('#4a4038'); X.fillRect(hx - r, hy - r, 2 * r, r * 0.55 + oy * 0.5); X.restore();
    const shut = blinkAt(t, 300 + i * 13 + h * 7);
    for (const k2 of [-1, 1]) { const ex = hx + ox + k2 * 10.5 * s, ey = hy + 3 * s + oy;
      if (shut) line(ex - 4.5 * s, ey, ex + 4.5 * s, ey, 3 * s, DARK); else { ell(ex, ey, 3.8 * s, 4.6 * s); X.fillStyle = DARK; X.fill(); }
      const ang = o.brow ?? 1; line(ex - k2 * 3 * s, ey - (6 + 3 * ang) * s, ex + k2 * 7 * s, ey - (10 - 2 * ang) * s, 3 * s, DARK); }   // brows down at the middle: angry
    const ry = (o.roar || 0) * (0.55 + 0.45 * Math.abs(Math.sin(tt * 9 + h)));
    if (ry > 0.1) { ell(hx + ox * 1.2, hy + 17 * s + oy, 5.5 * s, (2 + 7 * ry) * s); X.fillStyle = '#3a1a18'; X.fill(); }
    else { X.beginPath(); X.moveTo(hx + ox * 1.2 - 7 * s, hy + 19 * s + oy); X.quadraticCurveTo(hx + ox * 1.2, hy + 14 * s + oy, hx + ox * 1.2 + 7 * s, hy + 19 * s + oy); X.lineWidth = 3 * s; X.strokeStyle = DARK; X.stroke(); }   // a hard frown
  }
  // 4 the body: cast HUNDRED (tunic, the two main arms, the main head), its own legs hidden under ours
  X.save(); X.beginPath(); X.rect(x - 900 * s, yb - 2000 * s, 1800 * s, 2000 * s - 66 * s); X.clip();
  const g = HUNDRED(i, { skin: C7Z_HSK[i], tunic: C7Z_HTU[i], t, x, y: yb, s, flip: o.flip, dim, arms: 0, heads: 0, L: o.L || 'rest', R: o.R || 'rest',
    eyes: o.eyes || 'open', mouth: o.mouth || 'frown', brow: c7z_brow(o.flip, 1.2 * (o.brow ?? 1)), lookUp: lu, look: o.look || 0, tilt: o.tilt || 0 });
  X.restore();
  { rr(x - 50 * s, hipY - 46 * s, 100 * s, 13 * s, 6 * s); X.fillStyle = tone('#6a5a40'); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#2a2418'; X.stroke(); }   // the rope belt (c2_hundred)
  if (o.rockL) c7z_rockFist(g.hands[0][0], g.hands[0][1], -Math.PI / 2 - 0.3, s, c7z_sh(sk, 0.98), 401 + i, -1, dim);
  if (o.rockR) c7z_rockFist(g.hands[1][0], g.hands[1][1], -Math.PI / 2 + 0.3, s, c7z_sh(sk, 0.98), 409 + i, 1, dim);
  g.shY = shY; g.hipY = hipY;
  return g;
}
// dust jumping where a giant's foot lands, and pebbles kicked up
function c7z_puff(t, x, y, t0, s, n = 7) { const d = t - t0; if (d < 0 || d > 0.9) return; const e = d / 0.9;
  for (let k = 0; k < n; k++) { const side = k % 2 ? 1 : -1, dx = side * (20 + 90 * rnd(k * 3 + x) * easeOut(e)) * s, dy = -(10 + 40 * rnd(k * 5 + x)) * easeOut(e) * s;
    ell(x + dx, y + dy, (22 + 40 * e) * s * (0.6 + 0.6 * rnd(k)), (10 + 16 * e) * s); X.fillStyle = `rgba(110,74,58,${0.6 * (1 - e)})`; X.fill(); }
  for (let k = 0; k < 5; k++) { const u = clamp(d / 0.5), side = k % 2 ? 1 : -1, px = x + side * (30 + 60 * rnd(k * 9 + x)) * u * s, py = y - Math.sin(u * Math.PI) * (30 + 40 * rnd(k * 2 + x)) * s;
    if (u < 1) { circ(px, py, 4 * s); X.fillStyle = '#3a2a20'; X.fill(); } } }
// a flock of crows bursting up off the plain at t0 from (x, y)
function c7z_crows(t, x, y, t0, n = 7, seed = 1) { const d = t - t0; if (d < 0 || d > 2.2) return; const tt = twos(t);
  X.save(); X.strokeStyle = '#1a0e0c'; X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const dd = d - k * 0.05; if (dd < 0) continue; const dir = rnd(k * 3 + seed) > 0.5 ? 1 : -1, sp = 0.8 + 0.5 * rnd(k * 5 + seed);
    const cx = x + (rnd(k * 7 + seed) - 0.5) * 220 + dir * 160 * dd * sp, cy = y - 10 - 330 * dd * sp + 40 * dd * dd, fl = Math.sin(tt * 18 + k * 2) * 9, sz = 1 + 0.25 * rnd(k);
    X.lineWidth = 3.5 * sz; X.beginPath(); X.moveTo(cx - 15 * sz, cy - fl); X.quadraticCurveTo(cx - 6 * sz, cy - 5, cx, cy); X.quadraticCurveTo(cx + 6 * sz, cy - 5, cx + 15 * sz, cy - fl); X.stroke(); ell(cx, cy + 1, 4 * sz, 3 * sz); X.fillStyle = '#1a0e0c'; X.fill(); }
  X.restore(); }

// ---------- 2c. the plain: everyone where c7_battle left them (the iron wall left of the stone, the Hundred-Handers right of it, the gods behind) ----------
// the iron wall as c7_battle [titan_ranks] locks it: a diagonal from the front right (Hyperion) to the back left, spears level at the giants
const C7Z_TI = [{ id: 'hyperion', key: 'hyperion', x: 560, y: 1062, k: 1 }, { id: 'crius', key: 'crius', x: 600, y: 1032, k: 3 },
  { id: 'coeus', key: 'coeus', x: 640, y: 1002, k: 0 }, { id: 'iapetus', key: 'iapetus', x: 680, y: 972, k: 2 }];   // c7_battle's C7B_WALL 'to' marks (560 + 40k, 1062 - 30k)        // k: the order their arms go up
const C7Z_KR = { x: 330, y: 1030 };
const C7Z_TH = (() => { const a = [{ i: 2, x: 720, y: 942, k: 0, wall: 1 }, { i: 3, x: 760, y: 912, k: 1, wall: 1 }, { i: 4, x: 800, y: 882, k: 2, wall: 1 }];   // the wall's far end (c7_battle wh0-wh2), then the host behind (C7B_RH)
  for (let k = 0; k < 6; k++) a.push({ i: [1, 2, 3, 4][k % 4], x: 40 + k * 50 + 14 * rnd(k * 5), y: 872 + (k % 3) * 6, k: 3 + k, bare: k === 2 }); return a; })();   // (the bare head: c6_ten's lost helmet)
const C7Z_GI = [{ i: 1, x: 1150, y: 1040, s: 1.22 }, { i: 0, x: 1000, y: 1054, s: 1.3 }, { i: 2, x: 1300, y: 1068, s: 1.32 }];   // Briareos, Cottus, Gyes (c7_battle [front]'s end marks)
const C7Z_GODS = [
  { id: 'hades', f: o => HADES(o), skin: '#c8b8a8', x: 1060, y: 986, j: 6 }, { id: 'demeter', f: o => DEMETER(o), skin: '#e8c09a', x: 1260, y: 980, j: 7 },
  { id: 'hestia', f: o => HESTIA(o), skin: '#e8c09a', x: 1505, y: 986, j: 10 }, { id: 'styx', f: o => STYX(o), skin: '#c8d0d8', x: 1780, y: 990, j: 11 },
  // Hera and Poseidon came forward with Zeus (during c7_battle's [cry] cutaway) to his right, clear of Gyes's legs
  { id: 'hera', f: o => HERA(o), skin: '#ecc8a4', x: 1505, y: 1066, j: 9 }, { id: 'poseidon', f: o => POSEIDON(o), skin: '#d8b090', x: 1420, y: 1058, j: 8 }];
const C7Z_KIDS = [{ id: 'zeal', i: 0, hair: '#6a2a18', x: 1720, y: 1024, j: 13 }, { id: 'power', i: 2, hair: '#1a1a1a', x: 1850, y: 1018, j: 15 },
  { id: 'force', i: 3, hair: '#202024', hairLong: '#202024', x: 1905, y: 1026, j: 14 }, { id: 'victory', i: 1, hair: '#8a5a22', hairLong: '#8a5a22', x: 1555, y: 998, fly: 1, j: 16 }];   // c7_battle's end marks
const C7Z_SG = (() => { const a = []; for (let k = 0; k < 11; k++) a.push({ sg: [2, 3, 0, 5, 1, 4][k % 6], x: 940 + k * 95 + 30 * rnd(k * 3), y: 900 + (k % 3) * 7, k }); return a; })();   // the small gods' host
const C7Z_Z0 = { x: 1560, y: 1040 }, C7Z_S1 = { x: 1270, y: 1092 }, C7Z_Z = { x: 1200, y: 1100 };   // Zeus strides out of the gods' line ([step]); after [descend] he is a step further on
const C7Z_HITL = { x: 300, y: 555 };                                        // where the bolt lands in the woods on Othrys's flank (in the mountain's layer 0.25)
// that point in plain coordinates for the current camera (the mountain is a parallax layer: layer()'s offset, added)
function c7z_hitW() { return { x: C7Z_HITL.x + (CAM.cx - 960) * 0.75, y: C7Z_HITL.y + (CAM.cy - 540) * 0.75 * 0.6 }; }
const c7z_slopeG = (x, y) => y + (FIELD_SLOPE_Y(x) - FIELD_PLAIN);
// Zeus faces LEFT, the bolt in his RIGHT hand (god()'s R arm, screen right): + x = behind him, - x = toward the Titans
const C7Z_UP = [0.3, -0.95], C7Z_READY = [0.5, -0.66], C7Z_HIGH = [0.1, -1.1], C7Z_WIND = [0.6, -0.9], C7Z_FWD = [-0.3, -1.0], C7Z_LOB = [-0.2, -1.1], C7Z_FOLLOW = [-0.55, 0.28];
function c7z_zKeys() {
  const T = c7z_T(); if (T.zk) return T.zk;
  const K = [[0, C7Z_UP, 0.3], [T.plant - 0.06, C7Z_READY, 0.2], [T.blaze - 0.04, [0.34, -0.86], 0.18]];
  T.th.forEach((h, i) => { const nx = T.th[i + 1];
    K.push([h.r - 0.24, C7Z_WIND, 0.2], [h.r, h.kind === 'woods' ? C7Z_LOB : C7Z_FWD, 0.08], [h.r + 0.1, C7Z_FOLLOW, 0.16]);
    if (!nx || nx.r - 0.24 > h.r + 0.55) K.push([h.r + 0.42, C7Z_READY, 0.3]); });
  K.push([T.flash - 0.18, C7Z_HIGH, 0.18]);                                // the bolt high: the glare, and then the sky coming down
  K.sort((a, b) => a[0] - b[0]); return (T.zk = K);
}
function c7z_zPos(t) { const T = c7z_T(); if (t >= T.v_descend) return { x: C7Z_Z.x, y: C7Z_Z.y, moving: false }; const u = c7z_ez(t, T.walk0, T.plant); return { x: lerp(C7Z_Z0.x, C7Z_S1.x, u), y: lerp(C7Z_Z0.y, C7Z_S1.y, u), moving: t > T.walk0 && t < T.plant - 0.04 }; }
// the bolt in his fist: gone at each release (it is the one flying), a fresh one crackles in T.newBolt later; it flares at every throw
function c7z_handBolt(t) {
  const T = c7z_T(); let sc = 1, fl = 0.5 + 0.12 * Math.sin(twos(t) * 7), fresh = 0;
  if (t > T.plant) fl = Math.max(fl, 0.62 + 0.1 * Math.sin(twos(t) * 11));
  fl = Math.max(fl, c7z_pulse(t, T.blaze - 0.04, 0.7) * 1.1);
  for (const h of T.th) { const d = t - h.r; if (d >= 0 && d < T.newBolt) sc = 0; else if (d >= T.newBolt && d < T.newBolt + 0.3) { sc = Math.min(sc, Math.min(pop(d - T.newBolt), 1.12)); fresh = Math.max(fresh, 1 - (d - T.newBolt) / 0.3); }
    if (d >= -0.25 && d < 0) fl = Math.max(fl, 0.75 + 0.25 * (1 + d / 0.25)); }
  if (t > T.flash - 0.15) fl = 1.1;
  return { sc, fl, fresh };
}
function c7z_zFace(t) {
  const T = c7z_T(), f = { brow: 0.9, eyes: 'open', mouth: 'frown', look: -0.3, lookUp: 0, tilt: 0 };
  if (t > T.plant - 0.04) { f.brow = 1.1; f.eyes = 'half'; }
  if (c7z_pulse(t, T.blaze - 0.06, 0.6) > 0) { f.mouth = 'yell'; f.eyes = 'open'; f.tilt = -0.06; }
  if (t > T.bolt1 - 0.3) { f.brow = 1.35; f.eyes = 'open'; }                                       // angry from "Bolt after bolt"
  for (const h of T.th) if (t > h.r - 0.08 && t < h.r + 0.36) { f.mouth = 'yell'; f.tilt = h.kind === 'woods' ? -0.1 : 0.06; }
  if (t > T.great + 0.3 && t < T.seethed) { f.lookUp = 0.35; f.look = -0.6; }                     // he watches the woods burn
  if (t > T.flash - 0.1 && t < T.flash + 0.6) { f.mouth = 'yell'; f.tilt = -0.08; }
  if (t > T.tilt) { f.lookUp = 0.7; f.eyes = 'big'; f.mouth = t > T.meet - 0.1 && t < T.meet + 0.5 ? 'yell' : 'frown'; f.tilt = -0.1; }
  return f;
}
function c7z_zeus(t, o = {}) {
  const T = c7z_T(), p = c7z_zPos(t), s = c7z_sD(p.y), R = c7z_pose(t, c7z_zKeys()), f = c7z_zFace(t), hb = c7z_handBolt(t);
  const aim = T.th.some(h => t > h.r - 0.26 && t < h.r + 0.02), L = !p.moving && t > T.plant - 0.06 ? (aim ? [0.78, -0.3] : t > T.flash - 0.2 ? 'fist' : [0.55, -0.1]) : 'fist';
  const g = ZEUS({ t, x: p.x, y: p.y, s, flip: true, L, R, walk: p.moving ? 2.4 : 0, brow: f.brow, eyes: f.eyes, mouth: f.mouth, look: f.look, lookUp: f.lookUp, tilt: f.tilt,
    glow: hb.fl > 0.8 ? `rgba(255,244,170,${0.3 * hb.fl})` : undefined, seed: 21, blink: f.eyes !== 'half' });
  const [hx, hy] = g.hands[1], A = c7z_armPts(p.x, p.y, s, 1, R), rot = Math.atan2(hy - A.E[1], hx - A.E[0]) + Math.PI / 2;
  if (hb.sc > 0.02) BOLT(t, hx, hy + 2 * s, s * 1.15 * hb.sc, rot, { flare: Math.min(1, hb.fl) });
  c7z_fist(hx, hy, s, '#e8c09a', 0);
  g.tip = [hx + Math.sin(rot) * 150 * s * 1.15, hy - Math.cos(rot) * 150 * s * 1.15]; g.rot = rot; g.hb = hb; g.x = p.x; g.y = p.y; g.s = s;
  if (hb.fresh > 0) { c7z_crackle(t, hx + Math.sin(rot) * 70 * s, hy - Math.cos(rot) * 70 * s, hb.fresh, s, 5); c7z_glow(hx, hy - 60 * s, 120 * s * 1.6, 0.5 * hb.fresh); }
  if (hb.fl > 0.85) { c7z_crackle(t, g.tip[0], g.tip[1], (hb.fl - 0.7) * 2, s); c7z_glow(g.tip[0], g.tip[1], 150, 0.3 * hb.fl); }
  return g;
}
// where his right hand is at t (the thrown bolt starts there): the arm geometry from his pose, no drawing
function c7z_handAt(t) { const p = c7z_zPos(t), s = c7z_sD(p.y); return c7z_armPts(p.x, p.y, s, 1, c7z_pose(t, c7z_zKeys())).H; }
// a jolt back when a hurled bolt lands near (the Titans flinch behind their shields)
function c7z_recoil(t, x, y) {
  const T = c7z_T(); let r = 0;
  for (const h of T.th) { if (h.kind !== 'hurl') continue; const d = t - h.hit; if (d < 0 || d > 0.7 || Math.hypot(h.tx - x, (h.ty - y) * 2) > 300) continue; r -= 12 * Math.sin(Math.PI * Math.min(1, d / 0.35)) * Math.exp(-d * 3); }
  return r;
}
function c7z_cower(t) { const T = c7z_T(); let c = 0; for (const h of T.th) if (h.kind === 'hurl') c = Math.max(c, c7z_pulse(t, h.hit - 0.05, 0.55)); return c; }
// a forearm across the eyes, drawn over the helmet and face (god() draws its arms behind the head): sleeve, iron bracer, fist
function c7z_overArm(A, s, sleeve, skin, dim, iron) {
  const [sx, sy] = A.S, [ex, ey] = A.E, [hx, hy] = A.H, sl = c7z_tone(sleeve, dim);
  line(sx, sy, ex, ey, 33 * s, shade(sl, 0.6)); line(sx, sy, ex, ey, 28 * s, sl);
  if (iron) { line(ex, ey, hx, hy, 29 * s, c7z_tone('#16161e', dim)); line(ex, ey, hx, hy, 24 * s, c7z_tone('#4a4a58', dim)); line(lerp(ex, hx, 0.2), lerp(ey, hy, 0.2) - 4 * s, lerp(ex, hx, 0.85), lerp(ey, hy, 0.85) - 4 * s, 3.5 * s, c7z_tone('#7a7a8e', dim)); }
  else { line(ex, ey, hx, hy, 29 * s, shade(sl, 0.6)); line(ex, ey, hx, hy, 24 * s, sl); }
  c7z_fist(hx, hy, s, skin, dim);
}
// a spear knocked from the hand: it falls from the grip to the ground in 0.35 s and lies there (c6_call's spear, drawn lying flat)
function c7z_dropSpear(t, tb, grip, gx, gy, s, lean0, len, dim) {
  const K = c7z_K(), u = clamp((t - tb) / 0.35), g = u * u, b = u >= 1 ? Math.max(0, Math.sin(Math.min(1, (t - tb - 0.35) / 0.18) * Math.PI)) * 6 : 0;
  const x = lerp(grip[0], gx, g), y = lerp(grip[1], gy, g) - b, lean = lerp(lean0, Math.PI / 2 + 0.05, g);
  K.spear(x, y, s, dim, lean, len);
}
const C7Z_SH0 = [-0.8, -0.02], C7Z_SP0 = [0.55, -0.45], C7Z_LEAN = 1.38, C7Z_LEN = 0.56;   // c7_battle's wall, the spears a touch shorter and higher so no tip reaches Cottus's legs    // the wall: shield forward on the left arm, spear overhand pointing at the giants
function c7z_titan(t, m) {
  const T = c7z_T(), K = c7z_K(), tb = T.bl[m.k], b = c7z_ez(t, tb, tb + 0.2), tt = twos(t), s = c7z_sD(m.y), sE = s * K.WAR[m.key].k;
  const back = 30 * c7z_ez(t, tb + 0.08, tb + 0.6) + (b > 0 ? 6 * Math.sin(tt * 3 + m.k) : 0), cw = c7z_cower(t), sh = b > 0.5 && t < T.e_blind + 0.5 ? Math.sin(tt * 40 + m.k) * 2.5 : 0;
  const x = m.x - back + c7z_recoil(t, m.x, m.y) + sh, y = m.y;
  const head = [x, y - 362 * sE], face = c7z_armTo(x, y, sE, 1, head[0] - 26 * sE, head[1] - 4 * sE);
  const R = b > 0 ? c7z_mixP(C7Z_SP0, face, b) : [C7Z_SP0[0], C7Z_SP0[1] + 0.15 * cw], L = b > 0 ? c7z_mixP(C7Z_SH0, [-0.3, 0.55], b) : [C7Z_SH0[0], C7Z_SH0[1] - 0.25 * cw];
  const gasp = t > tb && t < tb + 0.45, jab = Math.sin(tt * 2.2 + m.k * 1.7) * 0.04;
  const o = { t, x, y, s, flip: false, L, R: b > 0 ? R : [R[0] + jab, R[1]], tilt: b > 0 ? -0.14 : -0.1 * cw, look: b > 0 ? -0.5 : 0.3, lookUp: b > 0 ? 0 : -0.2 * cw,
    brow: c7z_brow(false, b > 0 ? -0.9 : 1), eyes: b > 0.3 ? 'closed' : cw > 0.3 ? 'half' : 'open', mouth: gasp ? 'O' : b > 0 ? 'frown' : cw > 0.4 ? 'frown' : 'flat', blink: b > 0.3 ? false : undefined };
  const g = K.ironTitan(m.key, { ...o, spear: t < tb + 0.05 ? { lean: C7Z_LEAN - 0.1 * cw, len: C7Z_LEN } : false });
  if (t >= tb + 0.05) { const A0 = c7z_armPts(m.x, y, sE, 1, C7Z_SP0); c7z_dropSpear(t, tb + 0.05, A0.H, m.x - 20 * sE, y + 10, sE, C7Z_LEAN, C7Z_LEN, 0); }
  if (b > 0.45) c7z_overArm(c7z_armPts(x, y, sE, 1, R), sE, TITANS[K.WAR[m.key].i].robe, '#e0b48c', 0, true);
  g.x = x; g.y = y; g.s = s; return g;
}
function c7z_kronos(t) {
  const T = c7z_T(), K = c7z_K(), s = c7z_sD(C7Z_KR.y) * 0.9, tt = twos(t), pt = c7z_ez(t, T.kPoint, T.kPoint + 0.18), bl = c7z_ez(t, T.kBlind, T.kBlind + 0.16);
  const back = 24 * c7z_ez(t, T.kBlind + 0.05, T.kBlind + 0.55), x = C7Z_KR.x - back + (bl > 0.5 ? Math.sin(tt * 37) * 2 : 0), y = C7Z_KR.y;
  const head = [x, y - 362 * s], face = c7z_armTo(x, y, s, 1, head[0] - 26 * s, head[1] - 4 * s);
  const beat = (tt * 0.9) % 1, urge = t < T.bl[0] && beat < 0.4 ? c7z_mixP('fist', [0.85, -0.55], ease(beat / 0.15)) : 'fist';   // before the glare he urges them on with his fist
  let R = urge; if (t > T.bl[0]) R = 'fist'; if (pt > 0) R = c7z_mixP('fist', [1.0, -0.12], pt); if (bl > 0) R = c7z_mixP([1.0, -0.12], face, bl);
  const yell = (t > T.kPoint - 0.04 && t < T.kBlind - 0.05) || (t < T.bl[0] && beat < 0.3);
  const g = K.warKronos({ t, x, y, s, flip: false, L: bl > 0 ? [-0.35, 0.5] : 'fist', R, look: bl > 0 ? -0.5 : 0.6, tilt: bl > 0 ? -0.14 : pt > 0 ? 0.08 : 0,
    brow: c7z_brow(false, bl > 0 ? -0.8 : 1.3), eyes: bl > 0.3 ? 'closed' : t > T.flash ? 'half' : 'half', mouth: bl > 0 && t < T.kBlind + 0.45 ? 'O' : yell ? 'yell' : 'frown', blink: bl > 0.3 ? false : undefined, crown: 'dark' });
  if (bl > 0.45) c7z_overArm(c7z_armPts(x, y, s, 1, R), s, '#4a5060', '#c9a27e', 0, true);
  g.x = x; g.y = y; g.s = s; return g;
}
// the iron host behind the wall (dim): spears level; blinded too, a moment after the four, their spears dropped
function c7z_ironHost(t, m) {
  const T = c7z_T(), K = c7z_K(), s = m.wall ? c7z_sD(m.y) : 0.37 + (m.y - 896) * 0.0015, dim = m.wall ? 0 : 0.42, tb = T.bl[3] + 0.08 + 0.05 * m.k, b = c7z_ez(t, tb, tb + 0.2), x = m.x - 20 * c7z_ez(t, tb, tb + 0.5), y = c7z_slopeG(m.x, m.y);
  const o = { t, x, y, s, flip: false, L: b > 0 ? [-0.3, 0.55] : C7Z_SH0, R: b > 0 ? 'block' : m.wall ? C7Z_SP0 : [0.25, -0.6], tilt: b > 0 ? -0.12 : 0, brow: c7z_brow(false, b > 0 ? -0.8 : 1), eyes: b > 0.3 ? 'closed' : 'open', mouth: b > 0 ? 'O' : 'frown', dim, seed: 40 + m.i };
  const geo = K.geo(o, 40 + m.i), g = TITAN(m.i, { beardLow: 1, ...o, robe: undefined, tunic: TITANS[m.i].robe, belt: undefined });
  K.armour(geo, TITANS[m.i].robe, '#e0b48c', dim);
  if (!m.bare) K.helmet(t, g.head, g.R, s, { crest: 'none' }, false, o.tilt, dim);
  const lh = geo.arms[0].H, rh = geo.arms[1].H;
  K.shield(lh[0] - 6 * s, lh[1] - 10 * s, s, { sign: 'none', signCol: '#7a7a8e' }, dim, -0.12);
  if (b <= 0) { c7z_spear(rh[0], rh[1], m.wall ? -0.06 : -Math.PI / 2 + 0.5, (m.wall ? 300 : 260) * s, 120 * s, s, dim, false); c7z_fist(rh[0], rh[1], s, '#e0b48c', dim); }
  else K.spear(m.x - 10, y + 6, s, dim, Math.PI / 2 + 0.05, 0.8);
  return g;
}
// the giants: rocks in every fist, the fans raised (c7_battle [front]'s end); Cottus lowers his on "Zeus" to watch him come
function c7z_fanA(t, G, j, k) {
  const T = c7z_T(), tt = twos(t), up = 0.12 + 0.085 * j + 0.045 * Math.sin(tt * 2.1 - j * 0.5 + G.i * 1.3 + (k > 0 ? 0.7 : 0));
  const low = 0.78 + 0.055 * j + 0.04 * Math.sin(tt * 1.7 + j + k), crash = 0.5 + 0.06 * j + 0.05 * Math.sin(tt * 9 + j + k);
  let a = up; if (G.i === 0) a = lerp(up, low, c7z_ez(t, T.lower + 0.02 * j, T.lower + 0.45 + 0.02 * j));
  if (t > T.rise) a = lerp(a, crash, c7z_ez(t, T.rise, T.rise + 0.4));
  return a;
}
function c7z_giantAt(t, G) {
  const T = c7z_T(), tt = twos(t), cot = G.i === 0, w = c7z_ez(t, T.lower, T.lower + 0.4), cr = c7z_ez(t, T.rise, T.rise + 0.4), y = G.y;
  const roar = c7z_pulse(t, T.blaze, 0.8) + Math.max(...c7z_T().th.map(h => c7z_pulse(t, h.r + 0.1, 0.5))) * 0.7 + c7z_pulse(t, T.meet - 0.2, 1.0);
  const lookUp = t > T.tilt ? 0.9 : cot ? -0.4 * w * (t < T.bolt1 ? 1 : 0.4) : 0.1;
  return c7z_giant(t, G.i, { x: G.x, y, s: G.s, flip: true, dim: 0, look: cot && t < T.bolt1 ? lerp(-0.8, 0.6, w) : -0.8, brow: 1, eyes: cot ? 'half' : roar > 0.4 ? 'open' : 'half',
    mouth: roar > 0.4 ? 'yell' : 'frown', roar: clamp(roar), lookUp, L: c7z_mixP([0.42, -0.95], [0.6, -0.4], cot ? w : cr), R: c7z_mixP([0.42, -0.95], [0.6, -0.4], cot ? w : cr),
    rockL: 1, rockR: 1, tilt: cot ? 0.08 * w : -0.1 * cr, fan: (j, k) => ({ a: c7z_fanA(t, G, j, k), rock: 1, open: 1 }) });
}
// a god (spear high, bronze shield) and the gods' acting through the scene
function c7z_jab(t, j0) { const per = 0.95 + 0.4 * rnd(j0 * 1.3), x = ((twos(t) + rnd(j0 * 2.1) * per) / per) % 1; return x < 0.3 ? ease(x / 0.3) : x < 0.42 ? 1 : 1 - ease((x - 0.42) / 0.45); }
function c7z_godSt(t, m) {
  const T = c7z_T(), tt = twos(t), near = m.id === 'hera' || m.id === 'poseidon', j = c7z_jab(t, m.j);
  const st = { x: m.x, y: c7z_slopeG(m.x, m.y), R: c7z_mixP([-0.2, -0.85], [-0.5, -0.72], j), L: [0.8, -0.02], look: -0.4, lookUp: 0, tilt: 0, brow: 0.8, eyes: 'open', mouth: j > 0.8 && !near ? 'yell' : 'frown', spear: true, shield: true };
  // they turn to look at Zeus as he strides out on "Zeus" (Hera surprised)
  const lk = c7z_ez(t, T.look + (m.id === 'hera' ? 0 : 0.06), T.look + 0.3), zx = c7z_zPos(t).x;
  if (lk > 0 && t < T.bolt1 - 0.2) { st.look = zx < st.x ? -0.7 : 0.5; st.R = c7z_mixP(st.R, [-0.05, -0.6], lk); st.mouth = 'frown'; st.brow = 0.6;
    if (m.id === 'hera') { st.eyes = 'big'; st.mouth = t < T.plant + 0.5 ? 'O' : 'frown'; st.brow = -0.5; st.tilt = -0.08; st.L = c7z_mixP(st.L, [0.35, 0.3], lk); }
    if (m.id === 'poseidon') { st.eyes = 'big'; st.brow = 0.3; st.lookUp = 0.1; } }
  // sparks rain on them in [hurl]: shields up over the faces, ducking
  const rain = c7z_ez(t, T.bolt1 + 0.05, T.bolt1 + 0.3) * (1 - c7z_ez(t, T.thunder - 0.2, T.thunder + 0.1));
  if (near && rain > 0) { st.L = c7z_mixP(st.L, [0.3, -0.85], rain); st.tilt = 0.12 * rain; st.eyes = rain > 0.5 ? 'half' : st.eyes; st.mouth = 'frown'; st.brow = -0.6; st.look = -0.3; }
  // the whirling flame's heat: they step back, forearms (shields) up
  const hb = c7z_ez(t, T.backStep, T.backStep + 0.35);
  if (near && t > T.thunder - 0.2) { st.x += 46 * hb; st.L = c7z_mixP([0.8, -0.02], [0.3, -0.85], Math.max(hb, rain)); st.eyes = hb > 0.3 ? 'closed' : 'big'; st.mouth = t > T.backStep && t < T.backStep + 0.45 ? 'O' : 'frown'; st.brow = -0.7; st.tilt = -0.1 * hb; st.look = -0.4; }
  if (near && t > T.flame + 0.4) { st.L = c7z_mixP([0.3, -0.85], [0.8, -0.02], c7z_ez(t, T.flame + 0.4, T.flame + 0.8)); st.eyes = 'open'; st.mouth = 'frown'; st.brow = 0.5; st.tilt = 0; st.lookUp = 0.25; st.look = -0.6; }
  // the glare: squinting behind their shields; the sky coming down: looking up, eyes wide, shields up
  if (t > T.flash) { st.eyes = 'half'; st.brow = -0.4; st.look = -0.5; }
  if (t > T.tilt) { const u = c7z_ez(t, T.tilt + 0.05 * (m.j % 4), T.tilt + 0.4); st.lookUp = 0.85 * u; st.eyes = 'big'; st.mouth = 'O'; st.brow = -0.8; st.tilt = -0.12 * u; st.L = c7z_mixP(st.L, [0.35, -0.9], u); }
  return st;
}
function c7z_god(t, m) {
  const st = c7z_godSt(t, m), s = c7z_sD(m.y);
  const g = m.f({ t, x: st.x, y: st.y, s, flip: true, L: st.L, R: st.R, look: st.look, lookUp: st.lookUp, tilt: st.tilt, brow: st.brow, eyes: st.eyes, mouth: st.mouth, seed: 100 + m.j });
  const rh = g.hands[1], lh = g.hands[0];
  c7z_spear(rh[0], rh[1], -Math.PI / 2 - 0.35, 290 * s, 120 * s, s, 0, true); c7z_fist(rh[0], rh[1], s, m.skin, 0);
  c7z_gshield(lh[0], lh[1] - 8 * s, s, 0, -0.1);
  g.x = st.x; g.y = st.y; g.s = s; return g;
}
function c7z_kid(t, m) {
  const T = c7z_T(), tt = twos(t), s = c7z_sD(m.y) * 0.56, lift = m.fly ? 160 + 10 * Math.sin(tt * 3) : 0, yG = c7z_slopeG(m.x, m.y), up = t > T.tilt ? c7z_ez(t, T.tilt, T.tilt + 0.4) : 0, K = c7z_K();
  if (m.fly) K.wings(m.x, yG - lift - 290 * s + 10 * s, s, 0.85, Math.max(0, Math.sin(tt * 16)) * 0.7, true);
  const j = c7z_jab(t, m.j), look = t > T.plant ? -0.6 : -0.3;
  const L = m.id === 'power' ? [0.35, -1.0] : m.id === 'force' ? c7z_mixP('fist', [0.95, -0.25], j) : m.id === 'victory' ? 'point' : 'fist';
  const R = m.id === 'zeal' ? c7z_mixP([-0.2, -0.85], [-0.75, -0.7], j) : m.id === 'victory' ? 'cheer' : 'fist';
  const g = STYXCHILD(m.i, { t, x: m.x, y: yG - lift, s, flip: true, L: up > 0.5 ? [0.35, -0.9] : L, R, hair: m.hair, hairLong: m.hairLong, seed: 112 + m.i, look, lookUp: up * 0.8 + (m.fly ? -0.2 : 0),
    brow: c7z_brow(true, up > 0 ? -0.6 : 0.9), eyes: up > 0.3 ? 'big' : 'open', mouth: up > 0.3 ? 'O' : j > 0.7 ? 'yell' : 'frown' });
  if (m.id === 'zeal') { const rh = g.hands[1]; c7z_spear(rh[0], rh[1], Math.PI + 0.55 - 0.2 * j, 210 * s, 90 * s, s, 0, true); }
  if (m.id === 'power') { const lh = g.hands[0]; c7z_gshield(lh[0], lh[1] - 30 * s, s, 0); }
  return g;
}
function c7z_smallGod(t, m) {
  const T = c7z_T(), K = c7z_K(), s = 0.37 + (m.y - 896) * 0.0015, j = c7z_jab(t, 60 + m.k), up = t > T.tilt ? c7z_ez(t, T.tilt, T.tilt + 0.4) : 0, x = m.x, y = c7z_slopeG(m.x, m.y);
  const g = K.small(m.sg, { t, x, y, s, flip: true, dim: 0.4, L: up > 0.5 ? [0.35, -0.9] : 'fist', R: c7z_mixP([-0.2, -0.85], [-0.45, -0.75], j), staff: false, look: -0.4, lookUp: up * 0.8,
    brow: c7z_brow(true, up > 0 ? -0.6 : 0.8), eyes: up > 0.3 ? 'big' : 'open', mouth: up > 0.3 ? 'O' : j > 0.75 ? 'yell' : 'frown', seed: 170 + m.k });
  const rh = g.hands[1]; c7z_spear(rh[0], rh[1], -Math.PI / 2 - 0.3, 260 * s, 110 * s, s, 0.4, true);
  return g;
}
// broken spears and dented shields at the stone's foot, the knocked-off helmet lying in front (c6_ten's litter, as c7_battle keeps it)
function c7z_litter(t) {
  const K = c7z_K();
  for (let i = 0; i < 6; i++) { const x = 880 + i * 34 + rnd(i * 3) * 20, y = 872 + rnd(i * 5) * 14, a = (rnd(i * 7) - 0.5) * 1.6, L = 50 + 40 * rnd(i);
    line(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, 5, '#3a2416'); }
  for (const [x, y, r] of [[902, 884, 0.32], [1012, 880, 0.3], [1068, 1030, 0.36]]) { ell(x, y, 60 * r, 22 * r); X.fillStyle = '#6a4a22'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#2a1a0c'; X.stroke(); line(x - 14 * r, y - 4 * r, x + 6 * r, y + 4 * r, 3, '#2a1a0c'); }
  K.helmet(t, [918, 1052], 21, 0.37, { crest: 'none' }, false, 1.25, 0.1);
}
// the torn ground where the giants' rocks came out of it in c7_battle [front]: holes and their rims
function c7z_holes() { for (const G of C7Z_GI) for (let j = 0; j < C7Z_RINGS; j++) for (const k of [-1, 1]) {
  const x = G.x + k * (60 + 24 * j) * G.s * 0.55 + (rnd(j * 5 + k + G.i) - 0.5) * 50, y = G.y + 6 + (rnd(j * 3 + k * 7 + G.i) - 0.5) * 30, r = 16 * G.s;
  ell(x, y, r * 1.5, r * 0.42); X.fillStyle = '#1a0c08'; X.fill(); ell(x, y - r * 0.1, r * 1.7, r * 0.55); X.lineWidth = 5; X.strokeStyle = 'rgba(90,52,34,.9)'; X.stroke(); } }
// the woods on the two mountains' feet (Othrys's under the Titans' host, Olympus's behind the gods): dark, then burning
const C7Z_TREES = (() => { const a = []; let i = 0;
  // the woods on Othrys's right flank (field(): layer 0.25, the edge from 150,320 down to 520,900): a row on the skyline edge, a row just inside
  for (let k = 0; k < 13; k++) { const x = 168 + k * 18.5 + rnd(k * 3.3) * 6; a.push({ x, by: 320 + (x - 150) * 1.5676 + 4, sc: 0.46 + 0.08 * rnd(k * 5.1), h: 92 + 70 * rnd(i * 1.7), w: 26 + 16 * rnd(i * 2.9), k: i % 3, side: -1, i }); i++; }
  for (let k = 0; k < 10; k++) { const x = 150 + k * 22 + rnd(k * 7.7) * 8; a.push({ x, by: 320 + (x - 150) * 1.5676 + 26 + 10 * rnd(k), sc: 0.42 + 0.08 * rnd(k * 2.3), h: 92 + 70 * rnd(i * 1.7), w: 26 + 16 * rnd(i * 2.9), k: i % 3, side: -1, i }); i++; }
  for (let x = 1470; x <= 2420; x += 40) { const row = i % 2; a.push({ x: x + rnd(i * 3.3) * 22, d: row * 26 + rnd(i * 1.7) * 18, sc: 1, h: 92 + 70 * rnd(i * 1.7), w: 26 + 16 * rnd(i * 2.9), k: i % 3, side: 1, i }); i++; }
  return a; })();
function c7z_ign(tr) { const T = c7z_T(); return tr.side < 0 ? T.burn + Math.abs(tr.x - C7Z_HITL.x) / 260 + 0.1 * rnd(tr.i) : T.burn + 0.55 + (2420 - tr.x) / 700 + 0.1 * rnd(tr.i); }
// one tree at its base (0,0): cypress or oak, a red rim from the war's fires; burning: tongues of flame, smoke and sparks rising
function c7z_tree(tt, tr, burn) {
  const sw = Math.sin(tt * 1.3 + tr.i) * 2, h = tr.h, w = tr.w, cy = -h * 0.62, fw = 14 * w / 30;
  line(0, 0, sw * 0.5, -h * 0.55, 9, mixC('#2a1a12', '#140a08', burn));
  const col = mixC(tr.side < 0 ? '#2e3a1c' : '#34401e', '#1a0e0a', burn);
  if (tr.k === 0) { P([[-w * 0.6, -h * 0.3], [sw, -h], [w * 0.6, -h * 0.3]]); X.fillStyle = col; X.fill(); }       // cypress
  else { ell(sw, cy, w, h * 0.38); X.fillStyle = col; X.fill(); ell(-w * 0.5 + sw, cy + h * 0.12, w * 0.7, h * 0.24); X.fill(); }   // oak
  X.save(); X.globalAlpha = 0.5; X.strokeStyle = '#a8401c'; X.lineWidth = 3; X.beginPath(); X.arc(sw, cy, w * 0.9, -2.4, -1.0); X.stroke(); X.restore();
  if (burn <= 0) return;
  for (let j = 0; j < 4; j++) { const fx = (j - 1.5) * w * 0.5 + sw, fb = cy + h * 0.25, fh = h * (0.5 + 0.4 * rnd(j + tr.i * 7)) * burn * (1 + 0.25 * Math.sin(tt * 12 + j * 2 + tr.i));
    P([[fx - fw, fb], [fx - fw * 0.43, fb - fh * 0.6], [fx + 1, fb - fh], [fx + fw * 0.5, fb - fh * 0.5], [fx + fw, fb]]); X.fillStyle = '#ff7a24'; X.fill();
    P([[fx - fw * 0.43, fb], [fx, fb - fh * 0.55], [fx + fw * 0.43, fb]]); X.fillStyle = '#ffd468'; X.fill(); }
  for (let j = 0; j < 3; j++) { const ph = (tt * 0.5 + rnd(j * 7 + tr.i)) % 1; X.fillStyle = `rgba(60,44,40,${0.4 * burn * (1 - ph)})`; ell(ph * 30, -h - 20 - ph * 140, 26 + ph * 50, 16 + ph * 26); X.fill(); }
  for (let j = 0; j < 4; j++) { const ph = (tt * 0.9 + rnd(j * 5 + tr.i)) % 1; circ(Math.sin(ph * 6 + j) * 18, -h - ph * 160, 2.5); X.fillStyle = `rgba(255,200,90,${burn * (1 - ph)})`; X.fill(); }
}
function c7z_woods(t) {
  const tt = twos(t);
  layer(0.25, () => { for (const tr of C7Z_TREES) if (tr.side < 0) { X.save(); X.translate(tr.x, tr.by); X.scale(tr.sc, tr.sc); c7z_tree(tt, tr, clamp((t - c7z_ign(tr)) / 0.5)); X.restore(); } });
  for (const tr of C7Z_TREES) if (tr.side > 0) { X.save(); X.translate(tr.x, FIELD_SLOPE_Y(tr.x) + 8 + tr.d); c7z_tree(tt, tr, clamp((t - c7z_ign(tr)) / 0.5)); X.restore(); }
}
// a storm boiling round Olympus's summit (layer 0.25, the field's Olympus at x 1900): dark churning cloud lit from inside at every bolt
function c7z_storm(t, a = 1) {
  const T = c7z_T(), tt = twos(t); let lit = 0; for (const h of T.th) lit = Math.max(lit, c7z_pulse(t, h.r - 0.02, 0.22)); lit = Math.max(lit, c7z_pulse(t, T.flash, 0.4));
  layer(0.25, () => { for (let i = 0; i < 9; i++) { const an = tt * 0.25 * (i % 2 ? 1 : -1) + i * 0.7, x = 1900 + Math.cos(an) * (120 + 30 * i), y = 170 + Math.sin(an) * 40 - i * 6;
      X.fillStyle = `rgba(${26 + 120 * lit},${18 + 100 * lit},${22 + 80 * lit},${0.7 * a})`; ell(x, y, 180 + 20 * rnd(i), 60 + 10 * rnd(i * 3)); X.fill(); }
    if (lit > 0.2) c7z_zap(t, 1880, 120, 1840 + 60 * rnd(Math.floor(t * 12)), 300, Math.floor(t * 12) / 12 - 0.02, 77, 0.8, 0.12); });
}
// the land seething between the armies (from "seethed"; it keeps smoking after): glowing cracks, mud bubbles, smoke
const C7Z_CRACKS = Array.from({ length: 7 }, (_, k) => { const pts = []; let x = 120 + k * 280 + rnd(k) * 80, y = 880 + rnd(k * 3) * 26; for (let j = 0; j < 7; j++) { pts.push([x, y]); x += (rnd(k * 9 + j) - 0.4) * 70; y += 28 + rnd(k + j * 5) * 24; } return pts; });
function c7z_seethe(t) {
  const T = c7z_T(), tt = twos(t), b = c7z_ez(t, T.see - 0.15, T.see + 0.35); if (b <= 0) return;
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (const pts of C7Z_CRACKS) { P(pts, false); X.lineWidth = 46; X.strokeStyle = `rgba(255,110,40,${0.3 * b})`; X.stroke(); X.lineWidth = 16 * b; X.strokeStyle = '#1a0a06'; X.stroke();
    X.lineWidth = 7 * b; X.strokeStyle = mixC('#7a2a10', '#ffc060', 0.55 + 0.25 * Math.sin(tt * 6 + pts[0][0])); X.stroke(); }
  X.restore();
  for (const pts of C7Z_CRACKS) for (const j of [2, 5]) { const [px, py] = pts[j], w = 46 + 20 * rnd(px);                    // molten pools where the cracks widen
    ell(px, py, w * (0.8 + 0.2 * b), 13 * b); X.fillStyle = '#2a0e08'; X.fill(); ell(px, py, w * 0.8 * b, 9 * b); X.fillStyle = mixC('#d8501a', '#ffb050', 0.5 + 0.5 * Math.sin(tt * 7 + px)); X.fill(); }
  for (let i = 0; i < 56; i++) {                                           // mud bubbles swell and pop along the cracks
    const pts = C7Z_CRACKS[i % 7], [px, py] = pts[1 + (i * 3) % 6], per = 0.5 + 0.45 * rnd(i * 4.1), ph = ((t + rnd(i) * per) % per) / per, r = (10 + 18 * rnd(i * 2)) * b;
    const x = px + (rnd(i * 7) - 0.5) * 60, y = py + (rnd(i * 5) - 0.5) * 16;
    if (ph < 0.8) { const k = ph / 0.8; ell(x, y - r * 0.4 * k, r * k, r * 0.75 * k); X.fillStyle = '#ff9a3a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a2a10'; X.stroke(); ell(x - r * 0.3 * k, y - r * 0.7 * k, r * 0.25 * k, r * 0.18 * k); X.fillStyle = '#ffe0a0'; X.fill(); }
    else { const q = (ph - 0.8) / 0.2; X.strokeStyle = `rgba(255,200,120,${1 - q})`; X.lineWidth = 4; X.beginPath(); X.ellipse(x, y, r * (1 + q), r * 0.5 * (1 + q), 0, 0, Math.PI * 2); X.stroke();
      for (let k = 0; k < 4; k++) { circ(x + Math.cos(k * 1.6 + i) * r * (1 + 2 * q), y - r * q * 2 - 30 * q * (1 - q) * 4, 3); X.fillStyle = `rgba(255,170,80,${1 - q})`; X.fill(); } } }
  for (let i = 0; i < 18; i++) {                                           // smoke and steam rising off the land
    const pts = C7Z_CRACKS[i % 7], [px, py] = pts[(i * 2) % 7], ph = (tt * 0.45 + rnd(i * 3)) % 1; X.fillStyle = `rgba(120,104,98,${0.5 * b * (1 - ph)})`; ell(px + ph * 50, py - 20 - ph * 300, 40 + ph * 90, 20 + ph * 36); X.fill(); }
}
// the marks the hurled bolts leave in front of the wall (burning on)
function c7z_scorch(t) {
  const T = c7z_T(), tt = twos(t);
  for (const h of T.th) { if (h.kind !== 'hurl' || t < h.hit) continue; const k = h.big ? 1.4 : 1;
    ell(h.tx, h.ty, 62 * k, 14 * k); X.fillStyle = 'rgba(20,8,6,.75)'; X.fill(); ell(h.tx, h.ty, 30 * k, 6 * k); X.fillStyle = 'rgba(255,110,40,.6)'; X.fill();
    for (let j = 0; j < 2; j++) { const fx = h.tx + (j ? 26 : -22) * k, fh = (26 + 14 * Math.sin(tt * 11 + j + h.tx)) * k * clamp((t - h.hit) / 0.3);
      P([[fx - 10, h.ty], [fx - 3, h.ty - fh * 0.6], [fx, h.ty - fh], [fx + 5, h.ty - fh * 0.5], [fx + 10, h.ty]]); X.fillStyle = '#ff8a2a'; X.fill(); } }
}
// a hurled bolt flying from his fist, spinning, trailing light (no bolt stays by the hand: the fist is empty until the fresh one comes)
function c7z_proj(t, h) {
  const d = t - h.r, dur = h.hit - h.r; if (d < 0 || d > dur) return; const u = d / dur, [x0, y0] = h.from || (h.from = c7z_handAt(h.r));
  const hw = c7z_hitW(), arc = h.kind === 'woods' ? 420 : 110, X1 = h.kind === 'woods' ? hw.x : h.tx, Y1 = h.kind === 'woods' ? hw.y : h.ty, s = h.kind === 'woods' ? 0.5 : 0.6 * (h.big ? 1.25 : 1);
  const at = uu => [lerp(x0, X1, uu), lerp(y0, Y1, uu) - arc * Math.sin(Math.PI * uu)];
  for (let k = 1; k < 7; k++) { const [px, py] = at(Math.max(0, u - k * 0.04)); circ(px, py - 40 * s, (18 - k * 2) * s * 2); X.fillStyle = `rgba(255,240,170,${0.38 - k * 0.05})`; X.fill(); }
  const [x, y] = at(u); BOLT(t, x, y, s, u * 11, { flare: 1 }); c7z_crackle(t, x, y - 60 * s, 0.7, s * 0.8, 3);
}
// the burning plain with everyone as they are at t; o.crash: the ground buckles and the sky comes down
function c7z_plain(t, o = {}) {
  const T = c7z_T(), out = {};
  let q = 0; for (const h of T.th) if (t > h.hit && h.kind !== 'flame') q = Math.max(q, (h.big ? 8 : 5) * Math.exp(-(t - h.hit) * 7));
  if (o.crash) q += c7z_crashQ(t);
  PLACES.field_fire(t, { quake: q, dust: 0.4, ...(o.crash ? { smoke: 0.6 * (1 - Math.max(c7z_crashU(t).white, c7z_crashU(t).sky * (1 - c7z_crashU(t).gone))) } : {}), sky: () => { c7z_storm(t, o.crash ? 1 - Math.min(1, c7z_crashU(t).white * 1.4) : 1); if (o.crash) c7z_crashSky(t); },
    back: () => { c7z_woods(t); c7z_litter(t); c7z_holes(); c7z_scorch(t); c7z_seethe(t); if (o.crash) { c7z_crashBack(t); c7z_buckle(t); } },
    cast: () => {
      const all = [];
      for (const m of C7Z_TH) all.push([c7z_slopeG(m.x, m.y), () => c7z_ironHost(t, m)]);
      for (const m of C7Z_SG) all.push([c7z_slopeG(m.x, m.y), () => c7z_smallGod(t, m)]);
      for (const m of C7Z_TI) all.push([m.y, () => (out[m.id] = c7z_titan(t, m))]);
      all.push([C7Z_KR.y, () => (out.kronos = c7z_kronos(t))]);
      for (const G of C7Z_GI) all.push([G.y, () => (out['g' + G.i] = c7z_giantAt(t, G))]);
      for (const m of C7Z_GODS) all.push([c7z_slopeG(m.x, m.y), () => (out[m.id] = c7z_god(t, m))]);
      for (const m of C7Z_KIDS) all.push([c7z_slopeG(m.x, m.y), () => (out[m.id] = c7z_kid(t, m))]);
      all.push([c7z_zPos(t).y, () => (out.zeus = c7z_zeus(t))]);
      all.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
    },
    front: () => {
      for (const h of T.th) { if (h.kind === 'flame' && !o.flameHit) continue; c7z_proj(t, h); c7z_burst(t, h.kind === 'woods' ? c7z_hitW().x : h.tx, h.kind === 'woods' ? c7z_hitW().y : h.ty, h.hit, h.big || h.kind === 'woods' ? 1 : 0); }
      for (const id of ['hera', 'poseidon']) { const g = out[id]; if (g) c7z_sparkRain(t, g.x, g.y - 300 * g.s, 160, T.bolt1 + 0.05, T.thunder - T.bolt1 - 0.2, 30); }
      if (o.front) o.front(out);
    } });
  return out;
}

// ---------- 2d. Olympus near (descend): a storm round the summit; Zeus strides along its foot, the lightning comes down to his bolt ----------
const C7Z_PG = [{ f: o => HERA(o), id: 'hera', skin: '#ecc8a4', x: 1130, y: 992 }, { f: o => POSEIDON(o), id: 'poseidon', skin: '#d8b090', x: 1215, y: 1034 },
  { f: o => HADES(o), id: 'hades', skin: '#c8b8a8', x: 1300, y: 962 }, { f: o => DEMETER(o), id: 'demeter', skin: '#e8c09a', x: 1388, y: 990 },
  { f: o => HESTIA(o), id: 'hestia', skin: '#e8c09a', x: 1468, y: 968 }, { f: o => STYX(o), id: 'styx', skin: '#c8d0d8', x: 1550, y: 1000 }];
const C7Z_PGI = [{ i: 1, x: 2180, y: 912, s: 0.84 }, { i: 0, x: 2320, y: 930, s: 0.9 }, { i: 2, x: 2460, y: 918, s: 0.86 }];   // off the right edge in every frame of [descend] (never cut by it)
const C7Z_PTI = [{ key: 'iapetus', x: 250, y: 924 }, { key: 'coeus', x: 205, y: 948 }, { key: 'crius', x: 140, y: 972 }, { key: 'hyperion', x: 214, y: 996 }];
const C7Z_PSTRIKE = { x: 400, y: 958 };                                     // where the gathered lightning lands, in front of the Titans' wall
function c7z_pzPos(t) { const T = c7z_T(); return { x: lerp(1050, 760, c7z_ez(t, T.v_descend - 0.2, T.olympus - 0.1)), y: 1012, moving: t < T.olympus - 0.15 }; }
function c7z_pzKeys() {
  const T = c7z_T(); if (T.pk) return T.pk;
  return (T.pk = [[0, C7Z_UP, 0.3], [T.fork - 0.02, [0.2, -1.0], 0.15], [T.fork + 0.4, C7Z_UP, 0.3], [T.raise, C7Z_HIGH, 0.22],
    [T.dThrow - 0.26, C7Z_WIND, 0.22], [T.dThrow, C7Z_FWD, 0.08], [T.dThrow + 0.1, C7Z_FOLLOW, 0.16], [T.dThrow + 0.5, C7Z_READY, 0.3]]);
}
function c7z_peakZeus(t) {
  const T = c7z_T(), p = c7z_pzPos(t), s = c7z_sD(p.y), R = c7z_pose(t, c7z_pzKeys()), conv = c7z_ez(t, T.conv - 0.05, T.conv + 0.1) * (1 - c7z_ez(t, T.dThrow, T.dThrow + 0.3));
  const yell = (t > T.conv - 0.05 && t < T.conv + 0.5) || (t > T.dThrow - 0.06 && t < T.dThrow + 0.4) || (t > T.fork && t < T.fork + 0.3);
  const L = p.moving ? 'fist' : t > T.dThrow - 0.26 && t < T.dThrow + 0.05 ? [0.78, -0.3] : t > T.raise ? 'fist' : [0.55, -0.1];
  const g = ZEUS({ t, x: p.x, y: p.y, s, flip: true, L, R, walk: p.moving ? 2.2 : 0, brow: 1.15, eyes: yell ? 'open' : 'half', mouth: yell ? 'yell' : 'frown', look: -0.3, lookUp: t > T.raise && t < T.dThrow - 0.3 ? 0.4 : 0,
    tilt: t > T.raise && t < T.dThrow - 0.3 ? -0.08 : 0, glow: `rgba(255,244,170,${0.28 + 0.3 * conv})`, seed: 21, blink: !yell });
  const [hx, hy] = g.hands[1], A = c7z_armPts(p.x, p.y, s, 1, R), rot = Math.atan2(hy - A.E[1], hx - A.E[0]) + Math.PI / 2, fl = 0.6 + 0.4 * conv + 0.3 * c7z_pulse(t, T.dThrow - 0.05, 0.4) + 0.1 * Math.sin(twos(t) * 9);
  BOLT(t, hx, hy + 2 * s, s * 1.15, rot, { flare: Math.min(1, fl) }); c7z_fist(hx, hy, s, '#e8c09a', 0);
  g.tip = [hx + Math.sin(rot) * 150 * s * 1.15, hy - Math.cos(rot) * 150 * s * 1.15]; g.x = p.x; g.y = p.y; g.s = s; g.conv = conv;
  if (conv > 0) { c7z_crackle(t, g.tip[0], g.tip[1], conv, s * 1.4, 6); c7z_glow(g.tip[0], g.tip[1], 260, 0.55 * conv); }
  return g;
}
function c7z_peakCast(t) {
  const T = c7z_T(), K = c7z_K(), tt = twos(t), out = {}, up = c7z_ez(t, T.fork, T.fork + 0.3), hit = T.dThrow + 0.06, fl = c7z_pulse(t, hit, 0.6);
  const all = [];
  for (const m of C7Z_PTI) all.push([m.y, () => { const s = c7z_sD(m.y), x = m.x - 14 * fl;      // the far wall braces as the strike lands in front of it
    K.ironTitan(m.key, { t, x, y: m.y, s, flip: false, L: [C7Z_SH0[0], C7Z_SH0[1] - 0.3 * fl], R: C7Z_SP0, tilt: -0.1 * fl, look: 0.4, brow: c7z_brow(false, 1), eyes: fl > 0.3 ? 'half' : 'open', mouth: fl > 0.3 ? 'O' : 'frown', dim: 0.3, spear: { lean: C7Z_LEAN, len: C7Z_LEN } }); }]);
  for (const m of C7Z_PG) all.push([m.y, () => { const s = c7z_sD(m.y), lk = t > T.fork - 0.05 && t < T.peakZap + 0.6, conv = t > T.conv - 0.05 && t < T.dThrow + 0.5;
    const g = m.f({ t, x: m.x, y: m.y, s, flip: true, L: conv ? [0.3, -0.85] : [0.8, -0.02], R: [-0.2, -0.85], look: -0.5, lookUp: lk ? 0.8 : conv ? 0.2 : 0, tilt: lk ? -0.1 : 0,
      brow: lk || conv ? -0.5 : 0.8, eyes: lk || conv ? 'big' : 'open', mouth: lk && m.id === 'hera' ? 'O' : 'frown', seed: 300 + m.x });
    const rh = g.hands[1], lh = g.hands[0]; c7z_spear(rh[0], rh[1], -Math.PI / 2 - 0.35, 290 * s, 120 * s, s, 0, true); c7z_fist(rh[0], rh[1], s, m.skin, 0); c7z_gshield(lh[0], lh[1] - 8 * s, s, 0, -0.1); }]);
  for (const G of C7Z_PGI) all.push([G.y, () => c7z_giant(t, G.i, { x: G.x, y: G.y, s: G.s, flip: true, dim: 0.18, look: -0.8, brow: 1, eyes: 'half', mouth: fl > 0.3 ? 'yell' : 'frown', roar: fl, lookUp: up * 0.4,
    L: [0.42, -0.95], R: [0.42, -0.95], rockL: 1, rockR: 1, fan: (j, k) => ({ a: 0.14 + 0.085 * j + 0.05 * Math.sin(tt * 2.1 - j * 0.5 + G.i * 1.3 + (k > 0 ? 0.7 : 0)), rock: 1, open: 1 }) })]);
  all.push([1012, () => { out.zeus = c7z_peakZeus(t); }]);
  all.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  return out;
}
// the storm round the summit (FPEAK.top 1180, 170): churning dark cloud, lit from inside on every strike
function c7z_peakStorm(t) {
  const T = c7z_T(), tt = twos(t); let lit = 0; for (const t0 of [T.fork, T.peakZap, T.conv, T.dThrow]) lit = Math.max(lit, c7z_pulse(t, t0 - 0.02, 0.3));
  for (let i = 0; i < 14; i++) { const an = tt * 0.3 * (i % 2 ? 1 : -1) + i * 0.9, x = 1180 + Math.cos(an) * (140 + 40 * (i % 5)) + (i - 7) * 60, y = 120 + Math.sin(an) * 36 - (i % 3) * 30;
    X.fillStyle = mixC('#1e1418', '#6a5a6a', lit * (0.5 + 0.5 * rnd(i))); ell(x, y, 170 + 40 * rnd(i), 54 + 16 * rnd(i * 3)); X.fill(); }
  for (let i = 0; i < 5; i++) { const x = 900 + i * 140 + Math.sin(tt * 0.7 + i) * 30, y = 40 + (i % 2) * 40; X.fillStyle = 'rgba(14,8,10,.8)'; ell(x, y, 220, 60); X.fill(); }
  if (Math.floor(tt * 12) % 7 === 0) c7z_zap(t, 1000 + 300 * rnd(Math.floor(tt * 12)), 80, 1100 + 200 * rnd(Math.floor(tt * 12) + 3), 210, Math.floor(tt * 12) / 12 - 0.01, 91, 0.6, 0.1);   // flickers inside the cloud
}
function c7z_peakStrikes(t, g) {
  const T = c7z_T(), zx = c7z_pzPos(T.fork).x;
  c7z_zap(t, 980, 110, zx - 130, 1004, T.fork, 51, 1.5, 0.42); c7z_burst(t, zx - 130, 1004, T.fork + 0.04, 0.5);                // a fork out of the clouds beside him on "sky"
  c7z_zap(t, 1180, 168, 1150, -120, T.peakZap, 53, 1.6, 0.4); c7z_zap(t, 1180, 168, 1500, -60, T.peakZap + 0.06, 54, 1.1, 0.36);   // the summit blazes up on "Olympus"
  c7z_glow(1180, 170, 420, 0.8 * c7z_pulse(t, T.peakZap - 0.02, 0.6), '255,240,200');
  if (g && g.tip) { const [bx, by] = g.tip;                                                                                  // the converging lightning on "lightning"
    c7z_zap(t, 1000, 90, bx, by, T.conv, 55, 1.4, 0.5); c7z_zap(t, 1180, 170, bx, by, T.conv + 0.03, 56, 1.5, 0.5); c7z_zap(t, 560, 40, bx, by, T.conv + 0.06, 57, 1.2, 0.48);
    c7z_zap(t, bx, by, C7Z_PSTRIKE.x, C7Z_PSTRIKE.y, T.dThrow, 58, 2.0, 0.42); c7z_zap(t, bx, by, C7Z_PSTRIKE.x + 90, C7Z_PSTRIKE.y + 30, T.dThrow + 0.05, 59, 1.2, 0.36); }
  c7z_burst(t, C7Z_PSTRIKE.x, C7Z_PSTRIKE.y, T.dThrow + 0.06, 1);
}
function c7z_peak(t) {
  const T = c7z_T(); let g = null;
  PLACES.field_fire(t, { peak: 1, dust: 0.4 * c7z_pulse(t, T.dThrow, 1.0), sway: 0.004 * Math.sin(twos(t) * 9) * c7z_pulse(t, T.conv, 1.2),
    back: () => c7z_peakStorm(t), cast: () => { g = c7z_peakCast(t).zeus; }, front: () => c7z_peakStrikes(t, g) });
  return g;
}

// ---------- 2e. the flame (insert): the bolt thrown on "thunder" spins slowly across the frame wrapped in a whirling ring of flame ----------
function c7z_flameBolt(t) {
  const T = c7z_T(), h = T.th[3], d = t - h.r; if (d < 0) return null; const [x0, y0] = h.from || (h.from = c7z_handAt(h.r));
  return { x: x0 - 70 - 280 * (1 - Math.exp(-2.2 * d)), y: y0 + 20 + 85 * Math.min(d, 1.4), rot: -0.6 - d * 3.4, d };   // it leaves his hand fast (no halo round his head), then hangs spinning before the wall
}
function c7z_flameRing(t, b) {
  if (!b) return; const T = c7z_T(), tt = twos(t), wh = c7z_ez(t, T.whirling - 0.1, T.flame), a = clamp(b.d / 0.25), R = 70 + 60 * wh, sp = 4 + 6 * wh;
  c7z_glow(b.x, b.y - 60, 260 + 120 * wh, 0.35 + 0.35 * wh, '255,150,70');
  X.save(); X.lineCap = 'round';
  for (let k = 0; k < 9; k++) { const y = b.y - 220 + k * 50, A = 6 + 6 * wh; X.strokeStyle = `rgba(255,210,160,${0.16 * a})`; X.lineWidth = 3; X.beginPath();   // the air rippling round it
    for (let x = b.x - 360; x <= b.x + 360; x += 18) X.lineTo(x, y + Math.sin(x * 0.03 + tt * 12 + k) * A); X.stroke(); }
  X.restore();
  const back = [], front = [];
  for (let k = 0; k < 18; k++) { const an = t * sp + k * (Math.PI * 2 / 18), px = b.x + Math.cos(an) * R, py = b.y - 60 + Math.sin(an) * R * 0.55; (Math.sin(an) < 0 ? back : front).push([px, py, an, k]); }
  const tongue = ([px, py, an, k]) => { X.save(); X.translate(px, py); X.rotate(an + Math.PI / 2); X.globalAlpha = a; const L = 26 + 26 * wh + 14 * rnd(k + Math.floor(tt * 12));
    P([[-16, 0], [-6, -12], [L, -3], [-6, 12]]); X.fillStyle = k % 2 ? '#ff7a24' : '#ffb040'; X.fill(); P([[-8, 0], [0, -5], [L * 0.5, -1], [0, 5]]); X.fillStyle = '#ffe28a'; X.fill(); X.restore(); };
  back.forEach(tongue);
  BOLT(t, b.x, b.y, 0.95, b.rot, { flare: 1 }); c7z_crackle(t, b.x, b.y - 60, 0.6, 0.8, 3);
  front.forEach(tongue);
  for (let k = 0; k < 10; k++) { const ph = (tt * 1.6 + rnd(k * 3)) % 1; circ(b.x + 40 + ph * 260 + (rnd(k) - 0.5) * 80, b.y - 60 + (rnd(k * 5) - 0.5) * 120 - ph * 40, 3 + 2 * rnd(k)); X.fillStyle = `rgba(255,190,90,${a * (1 - ph)})`; X.fill(); }   // embers streaming off behind it
  const wv = t - (T.whirling - 0.04); if (wv > 0 && wv < 0.9) { const r = 60 + wv * 700; X.save(); X.globalAlpha = 0.55 * (1 - wv / 0.9); X.strokeStyle = '#ffb060'; X.lineWidth = 18 * (1 - wv / 0.9) + 2;   // the heat wave rolling out
    X.beginPath(); X.ellipse(b.x, b.y - 60, r, r * 0.6, 0, 0, Math.PI * 2); X.stroke(); X.restore(); }
}

// ---------- 2f. the seaward edge (seethe): the land seething between the two armies, the sea beyond boiling white (c7_battle's coast) ----------
const C7Z_CTI = [{ key: 'iapetus', x: 392, y: 912 }, { key: 'coeus', x: 330, y: 938 }, { key: 'crius', x: 268, y: 966 }, { key: 'hyperion', x: 348, y: 994 }];
const C7Z_CGI = [{ i: 1, x: 2040, y: 900, s: 0.9 }, { i: 0, x: 1900, y: 920, s: 0.95 }, { i: 2, x: 2180, y: 928, s: 0.98 }];   // off the right edge of [seethe] (never cut by it)
const C7Z_CG = [{ f: o => HERA(o), skin: '#ecc8a4', x: 1340, y: 1010 }, { f: o => POSEIDON(o), skin: '#d8b090', x: 1420, y: 1034 }, { f: o => HADES(o), skin: '#c8b8a8', x: 1495, y: 1004 }];
const C7Z_CCR = Array.from({ length: 6 }, (_, k) => { const pts = []; let x = 470 + k * 150 + rnd(k + 40) * 60, y = 830 + rnd(k * 3 + 40) * 20; for (let j = 0; j < 7; j++) { pts.push([x, y]); x += (rnd(k * 9 + j + 40) - 0.45) * 80; y += 32 + rnd(k + j * 5 + 40) * 22; } return pts; });
function c7z_coastLand(t) {
  const T = c7z_T(), tt = twos(t), b = 0.35 + 0.65 * c7z_ez(t, T.see - 0.15, T.see + 0.3);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (const pts of C7Z_CCR) { P(pts, false); X.lineWidth = 50; X.strokeStyle = `rgba(255,110,40,${0.3 * b})`; X.stroke(); X.lineWidth = 18; X.strokeStyle = '#1a0a06'; X.stroke();
    X.lineWidth = 8; X.strokeStyle = mixC('#7a2a10', '#ffc060', 0.55 * b + 0.25 * Math.sin(tt * 6 + pts[0][0])); X.stroke(); }
  X.restore();
  for (let i = 0; i < 64; i++) { const pts = C7Z_CCR[i % 6], [px, py] = pts[1 + (i * 3) % 6], per = 0.45 + 0.45 * rnd(i * 4.1), ph = ((t + rnd(i) * per) % per) / per, r = (12 + 20 * rnd(i * 2)) * b;   // mud bubbles
    const x = px + (rnd(i * 7) - 0.5) * 70, y = py + (rnd(i * 5) - 0.5) * 18;
    if (ph < 0.8) { const k = ph / 0.8; ell(x, y - r * 0.4 * k, r * k, r * 0.75 * k); X.fillStyle = '#ff9a3a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a2a10'; X.stroke(); ell(x - r * 0.3 * k, y - r * 0.7 * k, r * 0.25 * k, r * 0.18 * k); X.fillStyle = '#ffe0a0'; X.fill(); }
    else { const q = (ph - 0.8) / 0.2; X.strokeStyle = `rgba(255,200,120,${1 - q})`; X.lineWidth = 4; X.beginPath(); X.ellipse(x, y, r * (1 + q), r * 0.5 * (1 + q), 0, 0, Math.PI * 2); X.stroke();
      for (let k = 0; k < 4; k++) { circ(x + Math.cos(k * 1.6 + i) * r * (1 + 2 * q), y - r * q * 2 - 30 * q * (1 - q) * 4, 3); X.fillStyle = `rgba(255,170,80,${1 - q})`; X.fill(); } } }
  for (let i = 0; i < 16; i++) { const pts = C7Z_CCR[i % 6], [px, py] = pts[(i * 2) % 7], ph = (tt * 0.45 + rnd(i * 3 + 9)) % 1; X.fillStyle = `rgba(120,104,98,${0.5 * b * (1 - ph)})`; ell(px + ph * 50, py - 20 - ph * 320, 40 + ph * 90, 20 + ph * 36); X.fill(); }
}
// the sea boiling (layer 0.45 as the coast's sea, clipped above the beach): white bubbles, thickest to the LEFT, and steam pouring up
function c7z_boil(t) {
  const T = c7z_T(), b = c7z_ez(t, T.boil, T.boiled + 0.25), tt = twos(t), hz = FCOAST.horizon;
  layer(0.45, () => {
    X.save(); X.beginPath(); X.moveTo(-2000, hz); X.lineTo(4000, hz); X.lineTo(4000, FCOAST_SHORE_Y(4000) - 6); for (let x = 3000; x >= -1100; x -= 30) X.lineTo(x, FCOAST_SHORE_Y(x) - 6); X.lineTo(-2000, 700); X.closePath(); X.clip();
    const w0 = 0.25 + 0.75 * b;
    X.fillStyle = `rgba(255,110,60,${0.14 * b})`; X.fillRect(-2000, hz, 6000, 600);
    for (let i = 0; i < 160; i++) { const u = rnd(i * 1.9), y = hz + 8 + Math.pow(u, 1.3) * 290, x = -300 + Math.pow(rnd(i * 3.7), 1.5) * 2300, per = 0.4 + 0.45 * rnd(i * 5.3), ph = ((t + rnd(i) * per) % per) / per, r = (3 + 16 * u) * w0;
      if (i > 50 + 110 * b) continue;
      if (ph < 0.75) { ell(x, y, r * ph / 0.75, r * 0.6 * ph / 0.75); X.fillStyle = 'rgba(244,238,240,.88)'; X.fill(); }
      else { const q = (ph - 0.75) / 0.25; X.strokeStyle = `rgba(255,245,240,${0.9 * (1 - q)})`; X.lineWidth = 1.5 + 2 * u; X.beginPath(); X.ellipse(x, y, r * (1 + 1.5 * q), r * 0.4 * (1 + 1.5 * q), 0, 0, Math.PI * 2); X.stroke(); } }
    X.restore();
    // white foam churning over the whole water, thicker to the left (far off, where the sea boils hardest)
    X.save(); X.beginPath(); X.moveTo(-2000, hz); X.lineTo(4000, hz); X.lineTo(4000, FCOAST_SHORE_Y(4000) - 6); for (let x = 3000; x >= -1100; x -= 30) X.lineTo(x, FCOAST_SHORE_Y(x) - 6); X.lineTo(-2000, 700); X.closePath(); X.clip();
    const fg = X.createLinearGradient(-300, 0, 2000, 0); fg.addColorStop(0, `rgba(250,244,240,${0.42 * b})`); fg.addColorStop(1, `rgba(250,244,240,${0.12 * b})`); X.fillStyle = fg; X.fillRect(-2000, hz, 6000, 600);
    for (let i = 0; i < 26; i++) { const x = -300 + Math.pow(rnd(i * 4.1), 1.4) * 2300, y = hz + 14 + rnd(i * 6.3) * 250, w = 60 + 90 * rnd(i), ph = Math.sin(tt * 6 + i * 1.7);
      X.strokeStyle = `rgba(255,252,250,${(0.35 + 0.3 * ph) * b})`; X.lineWidth = 3; X.beginPath(); X.moveTo(x - w / 2, y); X.quadraticCurveTo(x, y - 8 - 6 * ph, x + w / 2, y); X.stroke(); }
    X.restore();
    // steam pouring up off the water: soft round puffs (radial gradients, no blur), each rising, swelling and thinning; denser to the left
    for (let i = 0; i < 30; i++) { const x = -250 + Math.pow(rnd(i * 2.7), 1.5) * 2100, y0 = hz + 30 + rnd(i * 7) * 220, per = 2.2 + 1.2 * rnd(i * 5);
      for (let k = 0; k < 2; k++) { const p2 = ((t / per + rnd(i * 9) + k * 0.5) % 1), r = 30 + 110 * p2, cx = x + p2 * 50 + Math.sin(p2 * 5 + i) * 14, cy = y0 - p2 * 360, al = (0.1 + 0.5 * b) * Math.sin(Math.PI * p2);
        if (al <= 0.01) continue; const g = X.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(246,240,238,${al})`); g.addColorStop(0.55, `rgba(240,232,230,${al * 0.55})`); g.addColorStop(1, 'rgba(236,228,226,0)');
        X.fillStyle = g; X.fillRect(cx - r, cy - r, 2 * r, 2 * r); } }
  });
}
function c7z_coast(t) {
  const T = c7z_T(), K = c7z_K(), tt = twos(t);
  PLACES.field_fire(t, { coast: 1, heave: 0.35 + 0.6 * c7z_ez(t, T.boil, T.boiled + 0.3), back: () => { c7z_boil(t); c7z_coastLand(t); }, cast: () => {
    const all = [];
    for (const m of C7Z_CTI) all.push([m.y, () => { const s = c7z_sD(m.y), cw = 0.5 + 0.5 * Math.sin(tt * 2 + m.x);   // the wall, leaning back from the heat under their feet
      K.ironTitan(m.key, { t, x: m.x, y: m.y, s, flip: false, L: C7Z_SH0, R: C7Z_SP0, tilt: -0.06 * cw, look: 0.3, lookUp: -0.4, brow: c7z_brow(false, 0.6), eyes: 'open', mouth: 'frown', dim: 0.15, spear: { lean: C7Z_LEAN, len: C7Z_LEN } }); }]);
    for (const G of C7Z_CGI) all.push([G.y, () => c7z_giant(t, G.i, { x: G.x, y: G.y, s: G.s, flip: true, dim: 0.15, look: -0.8, lookUp: -0.4, brow: 1, eyes: 'half', mouth: 'frown',
      L: [0.42, -0.95], R: [0.42, -0.95], rockL: 1, rockR: 1, fan: (j, k) => ({ a: 0.14 + 0.085 * j + 0.05 * Math.sin(tt * 2.1 - j * 0.5 + G.i * 1.3 + (k > 0 ? 0.7 : 0)), rock: 1, open: 1 }) })]);
    for (const m of C7Z_CG) all.push([m.y, () => { const s = c7z_sD(m.y), sea = c7z_ez(t, T.boil, T.boil + 0.3), g = m.f({ t, x: m.x, y: m.y, s, flip: true, L: [0.8, -0.02], R: [-0.2, -0.85],
      look: -0.5, lookUp: sea > 0 ? 0.3 * sea : -0.4, brow: -0.4, eyes: 'big', mouth: 'O', seed: 400 + m.x }); const rh = g.hands[1], lh = g.hands[0];
      c7z_spear(rh[0], rh[1], -Math.PI / 2 - 0.35, 290 * s, 120 * s, s, 0, true); c7z_fist(rh[0], rh[1], s, m.skin, 0); c7z_gshield(lh[0], lh[1] - 8 * s, s, 0, -0.1); }]);
    all.push([1004, () => { const s = c7z_sD(1004), x = 1250, y = 1004, R = [0.3, -0.95], g = ZEUS({ t, x, y, s, flip: true, L: 'fist', R, brow: 1.2, eyes: 'half', mouth: 'frown', look: -0.4, lookUp: -0.3, seed: 21 });
      const [hx, hy] = g.hands[1], A = c7z_armPts(x, y, s, 1, R), rot = Math.atan2(hy - A.E[1], hx - A.E[0]) + Math.PI / 2; BOLT(t, hx, hy + 2 * s, s * 1.15, rot, { flare: 0.7 + 0.1 * Math.sin(tt * 9) }); c7z_fist(hx, hy, s, '#e8c09a', 0); }]);
    all.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  } });
}

// ---------- 2g. Chaos (cutaway): the world in section (c7_advice's strata), the heat running down to the old grey gap far below ----------
const C7Z_SEC = { SURF: 300, BOT: 1440, GAP: 1780 };
const C7Z_STRATA = [[330, '#6a5038'], [520, '#5c4430'], [760, '#4c3828'], [1020, '#3c2c22'], [1250, '#2a201a'], [1420, '#1e1814']];   // c7_advice's earth in section
const C7Z_VEINS = Array.from({ length: 7 }, (_, k) => { const pts = []; let x = 360 + k * 200 + rnd(k * 2 + 70) * 80, y = C7Z_SEC.SURF + 10; while (y < C7Z_SEC.BOT + 20) { pts.push([x, y]); x += (rnd(k * 13 + y) - 0.5) * 90; y += 60 + rnd(k + y) * 50; } pts.push([x, C7Z_SEC.BOT + 40]); return pts; });
function c7z_botY(x) { return C7Z_SEC.BOT + 30 * Math.sin(x * 0.011 + 1) + 18 * Math.sin(x * 0.037) + 40 * rnd(Math.floor(x / 60)); }
function c7z_section(t) {
  const T = c7z_T(), tt = twos(t), hot = c7z_ez(t, T.down, T.chaos + 0.1), fl = c7z_ez(t, T.cflare - 0.05, T.cflare + 0.3), S = C7Z_SEC, pulse = 0.08 * Math.sin(tt * 8);
  X.fillStyle = '#04040a'; X.fillRect(-2600, -1600, 7200, 5200);                                         // the black beyond
  for (let i = 0; i < 160; i++) { const x = -1400 + rnd(i * 1.7 + 4) * 4700, y = -900 + rnd(i * 3.1 + 4) * 3600; circ(x, y, 1.4 + 1.8 * rnd(i * 5)); X.fillStyle = `rgba(255,248,225,${0.25 + 0.5 * Math.abs(Math.sin(tt * (0.4 + rnd(i)) + i))})`; X.fill(); }
  // the gap far below: open_void's grey seam of light, mist coiling, now glowing red with the heat
  const tint = mixHex('#b4b4c0', '#ff5a2a', 0.25 * hot + 0.75 * fl), [r, g, b] = [1, 3, 5].map(i => parseInt(tint.slice(i, i + 2), 16)), rgba = a => `rgba(${r},${g},${b},${clamp(a)})`;
  { const Y = S.GAP, h = 70 + 120 * hot + 160 * fl + 40 * pulse * fl, gl = 0.4 + 0.3 * hot + 0.5 * fl;
    const gg = X.createLinearGradient(0, Y - h, 0, Y + h); gg.addColorStop(0, rgba(0)); gg.addColorStop(0.5, rgba(0.35 + 0.5 * gl)); gg.addColorStop(1, rgba(0));
    X.fillStyle = gg; X.beginPath(); for (let x = -1500; x <= 3500; x += 40) X.lineTo(x, Y - h * (0.6 + 0.4 * Math.sin(x * 0.004 + t * 0.3))); for (let x = 3500; x >= -1500; x -= 40) X.lineTo(x, Y + h * (0.6 + 0.4 * Math.sin(x * 0.005 + 1 - t * 0.25))); X.fill();
    dust(t, 80, `rgba(${Math.min(255, r + 30)},${Math.min(255, g + 30)},${Math.min(255, b + 30)},.55)`, -800, Y - h, 3600, 2 * h, 14, 3);
    if (typeof voidMist === 'function') { X.save(); X.translate(0, Y - 540); voidMist(t, 0.8 + 0.6 * fl, r, g, b); X.restore(); }
    if (fl > 0) { X.save(); X.lineCap = 'round'; for (let k = 0; k < 7; k++) { const y = Y - 180 + k * 60, a = 0.3 * fl * (1 - Math.abs(k - 3) / 4);   // heat shimmer over the gap
      X.strokeStyle = `rgba(255,200,140,${a})`; X.lineWidth = 3; X.beginPath(); for (let x = -900; x <= 2900; x += 30) X.lineTo(x, y + Math.sin(x * 0.012 + tt * 9 + k) * 8); X.stroke(); } X.restore();
      dust(t, 60, 'rgba(255,170,80,.9)', -600, Y - 420, 3200, 400, 70, 97); } }
  // the heat pouring down out of the earth's underside toward the gap
  if (hot > 0) for (let k = 0; k < 9; k++) { const x = 260 + k * 190 + Math.sin(tt * 0.8 + k) * 30, ph = (tt * 0.7 + rnd(k * 3)) % 1, y = lerp(S.BOT + 20, S.GAP - 60, ph);
    X.fillStyle = `rgba(255,120,50,${0.4 * hot * (1 - ph)})`; ell(x, y, 60 + 60 * ph, 22 + 20 * ph); X.fill(); }
  // the earth: the burning plain on top, then the strata, ragged underside
  X.beginPath(); X.moveTo(-1500, S.SURF); X.lineTo(3500, S.SURF); for (let x = 3500; x >= -1500; x -= 30) X.lineTo(x, c7z_botY(x)); X.closePath(); X.fillStyle = C7Z_STRATA[0][1]; X.fill();
  X.save(); X.beginPath(); X.moveTo(-1500, S.SURF); X.lineTo(3500, S.SURF); for (let x = 3500; x >= -1500; x -= 30) X.lineTo(x, c7z_botY(x)); X.closePath(); X.clip();
  for (const [y0, c] of C7Z_STRATA) { X.beginPath(); X.moveTo(-1500, 4000); for (let x = -1500; x <= 3500; x += 40) X.lineTo(x, y0 + 14 * Math.sin(x * 0.006 + y0) + 8 * Math.sin(x * 0.02 + y0 * 0.3)); X.lineTo(3500, 4000); X.fillStyle = c; X.fill(); }
  for (let i = 0; i < 40; i++) { const x = -600 + rnd(i * 4.3) * 3000, y = 420 + rnd(i * 2.9) * 1000, rr2 = 10 + 22 * rnd(i); ell(x, y, rr2 * 1.5, rr2); X.fillStyle = 'rgba(30,22,16,.45)'; X.fill(); }   // stones
  for (let i = 0; i < 26; i++) { const x = -500 + i * 130 + rnd(i) * 60; X.strokeStyle = 'rgba(40,28,18,.7)'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, S.SURF + 30); X.quadraticCurveTo(x + 20, S.SURF + 80, x - 10, S.SURF + 110 + 40 * rnd(i * 3)); X.stroke(); }   // roots
  if (hot > 0) { X.lineCap = 'round'; X.lineJoin = 'round';                                              // glowing cracks running down from the burning plain
    for (const pts of C7Z_VEINS) { const n = Math.max(2, Math.ceil(pts.length * clamp(hot * 1.15))), sub = pts.slice(0, n); P(sub, false); X.lineWidth = 34; X.strokeStyle = `rgba(255,110,40,${0.3 * hot})`; X.stroke();
      X.lineWidth = 9; X.strokeStyle = '#1a0806'; X.stroke(); X.lineWidth = 4; X.strokeStyle = mixC('#ff7a2a', '#ffe0a0', 0.5 + 0.5 * Math.sin(tt * 7 + pts[0][0])); X.stroke(); }
    const gU = X.createLinearGradient(0, S.BOT - 260, 0, S.BOT + 40); gU.addColorStop(0, 'rgba(255,90,30,0)'); gU.addColorStop(1, `rgba(255,90,30,${0.45 * hot})`); X.fillStyle = gU; X.fillRect(-1500, S.BOT - 260, 5000, 400); }
  X.restore();
  X.beginPath(); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, c7z_botY(x)); X.lineWidth = 4; X.strokeStyle = hot > 0 ? `rgba(255,120,50,${0.5 * hot + 0.2})` : '#14100c'; X.stroke();
  // the burning plain on top: scorched turf, flames, the two armies small, lightning still striking out of the red sky above
  const gs = X.createLinearGradient(0, -700, 0, S.SURF); gs.addColorStop(0, '#2a0e12'); gs.addColorStop(0.6, '#8a2a18'); gs.addColorStop(1, '#e87a34'); X.fillStyle = gs; X.fillRect(-1500, -1600, 5000, S.SURF + 1600);
  for (let i = 0; i < 8; i++) { const x = ((i * 470 + t * 26) % 3600) - 800, y = -200 + rnd(i * 3) * 300; X.fillStyle = 'rgba(34,20,22,.55)'; ell(x, y, 320, 80); X.fill(); }
  X.fillStyle = '#4a2214'; X.fillRect(-1500, S.SURF - 10, 5000, 40);
  fieldFlames(t, S.SURF - 14, 24, 61, -600, 3200, 30);
  for (let k = 0; k < 22; k++) { const side = k < 11 ? -1 : 1, x = side < 0 ? 520 + k * 22 : 1000 + (k - 11) * 26, y = S.SURF - 8, h = side < 0 ? 46 : k % 4 === 0 ? 92 : 46, arm = Math.sin(tt * 5 + k) * 4;   // tiny figures: the iron wall, the gods, the giants
    X.fillStyle = side < 0 ? '#2a2a34' : k % 4 === 0 ? '#5a4a3a' : '#3a2a30'; rr(x - h * 0.16, y - h, h * 0.32, h, h * 0.12); X.fill(); circ(x, y - h - h * 0.12, h * 0.14); X.fill();
    line(x, y - h * 0.7, x + side * -1 * (10 + arm), y - h * 0.95, 3, X.fillStyle); }
  for (const [i, t0] of [[0, T.v_chaos + 0.2], [1, T.chaos - 0.3], [2, T.gap + 0.1], [3, T.very + 0.2]]) c7z_zap(t, 600 + i * 260, -300, 700 + i * 220, S.SURF - 10, t0, 80 + i, 1.4, 0.3);
}

// ---------- 2h. Earth and Sky crashing together (crash): the white sky coming down with Ouranos's scarred far face, Gaia's hills rising ----------
const C7Z_OUR = { x: 620, y0: -560, y1: 250, s: 1.25 }, C7Z_GAIA = { x: 520, base: 900, H: 380, s: 0.8, dark: 0.45 };   // the sky-face comes down over the gap; her hill rises behind the Titans' wall
function c7z_crashU(t) { const T = c7z_T(); return { white: c7z_ez(t, T.lowerSky - 0.35, T.meet) * (1 - c7z_ez(t, T.meet + 0.15, T.fade + 0.15)), sky: c7z_ez(t, T.lowerSky - 0.2, T.meet), gaia: c7z_ez(t, T.rise, T.meet), gone: c7z_ez(t, T.meet + 0.04, T.meet + 0.45) }; }   // both faces gone under the flash (no dark disc left hanging in the red sky)
function c7z_crashQ(t) { const T = c7z_T(); return t < T.rise ? 0 : 2 + 6 * c7z_ez(t, T.rise, T.meet) + 10 * Math.exp(-Math.max(0, t - T.meet) * 3) * (t > T.meet ? 1 : 0); }
// the white sky's alpha at height y (the same gradient c7z_crashSky paints)
function c7z_whiteAt(t, y) { const u = c7z_crashU(t), w = Math.min(1, u.white * 1.4); if (w <= 0) return 0; const yb = lerp(-200, 900, u.white), f = (y + 500) / (yb + 500);
  return f >= 1 ? 0 : f <= 0.75 ? w * lerp(0.98, 0.85, f / 0.75) : w * 0.85 * (1 - (f - 0.75) / 0.25); }
function c7z_crashSky(t) {
  const T = c7z_T(), u = c7z_crashU(t), tt = twos(t);
  // 1 the SKY turns white from the top down (the sky hook: behind the mountains, the land and everyone on it, who keep their full colour)
  if (u.white > 0) { const w = Math.min(1, u.white * 1.4), yb = lerp(-200, 900, u.white), g = X.createLinearGradient(0, -500, 0, yb);
    g.addColorStop(0, `rgba(255,253,246,${0.98 * w})`); g.addColorStop(0.75, `rgba(255,246,226,${0.85 * w})`); g.addColorStop(1, 'rgba(255,238,206,0)');
    X.fillStyle = g; X.fillRect(-1500, -800, 5000, yb + 800); }
  // 2 the night sky closes in from the top with Ouranos's starry face in it (c7_advice's near sky-face; the scar as c3_blood/c3_curse draw it)
  if (u.sky > 0 && u.gone < 1) { const yb = lerp(-500, 700, u.sky), fa = 1 - u.gone;
    X.save(); X.globalAlpha = fa;
    const g = X.createLinearGradient(0, yb - 700, 0, yb); g.addColorStop(0, 'rgba(14,20,48,1)'); g.addColorStop(0.7, 'rgba(24,34,80,.95)'); g.addColorStop(1, 'rgba(40,56,120,0)');
    X.fillStyle = g; X.fillRect(-1500, -1200, 5000, yb + 1200);
    for (let i = 0; i < 90; i++) { const x = -300 + rnd(i * 2.3) * 2500, y = yb - 40 - rnd(i * 4.1) * 900; circ(x, y, 1.5 + 2.5 * rnd(i)); X.fillStyle = `rgba(255,250,225,${0.4 + 0.5 * Math.abs(Math.sin(tt * 1.4 + i))})`; X.fill(); }
    X.restore();
  }
}
// his face itself (drawn in the back hook, over the place's clouds, so nothing crosses it)
function c7z_crashOur(t) {
  const T = c7z_T(), u = c7z_crashU(t), tt = twos(t); if (u.sky <= 0 || u.gone >= 0.6) return;
  const far = 0.35 + 1.0 * u.gone, y = lerp(C7Z_OUR.y0, C7Z_OUR.y1, u.sky) + Math.sin(tt * 30) * 3 * u.sky;   // (OURANOS_FACE sets its own alpha: he fades by going farther)
  OURANOS_FACE(t, C7Z_OUR.x, y, C7Z_OUR.s, { far, scar: 1, brow: -1.3, eyes: 'open', mouth: 'frown', look: -0.2, lookDown: 1 });   // c7_advice's acting: brows down, eyes open on the earth, a hard frown
}
// Gaia: the land itself rising: a hill mound (earth()'s Gaia hill colours, dark) swelling up out of the plain behind the Titans, her face in it
// (GAIA_FACE 'hill', as c7_advice [bind]); its lower edge stays in the ground, under the ridges
function c7z_crashBack(t) {
  { const u0 = c7z_crashU(t); if (u0.white > 0) layer(0.15, () => {   // field()'s dark fire clouds (layer 0.15) take the sky's white at their height (c7z_whiteAt), not a patch of their own
      for (let i = 0; i < 6; i++) { const cx = ((i * 500 + t * 30) % 3200) - 600, cy = 200 + rnd(i) * 200, a = c7z_whiteAt(t, cy) * (1 - Math.min(1, 2.5 * u0.sky) * (1 - u0.gone)); if (a <= 0.01) continue;
        X.fillStyle = `rgba(255,250,238,${a})`; ell(cx, cy, 306, 86); X.fill(); } }); }
  c7z_crashOur(t);
  const T = c7z_T(), u = c7z_crashU(t), tt = twos(t), G = C7Z_GAIA; if (u.gaia <= 0 || u.gone >= 1) return;
  const H = G.H * u.gaia + Math.sin(tt * 30) * 3 * u.gaia, top = G.base - H, half = 470, yT = x => G.base - H * Math.pow(Math.max(0, 1 - Math.pow((x - G.x) / half, 2)), 0.55);
  const rc = mixC('#6a8a4a', '#1e2c30', G.dark), mc = shade(mixHex('#6a8a4a', '#1a2a2a', G.dark * 0.8), 1.05);
  X.save(); X.globalAlpha = 1 - u.gone;
  const g = X.createLinearGradient(0, top, 0, G.base); g.addColorStop(0, mc); g.addColorStop(1, rc); X.fillStyle = g;
  X.beginPath(); X.moveTo(G.x - half, G.base + 40); for (let x = G.x - half; x <= G.x + half; x += 10) X.lineTo(x, yT(x)); X.lineTo(G.x + half, G.base + 40); X.closePath(); X.fill();
  X.beginPath(); for (let x = G.x - half + 40; x <= G.x + half - 40; x += 10) { x === G.x - half + 40 ? X.moveTo(x, yT(x)) : X.lineTo(x, yT(x)); } X.lineWidth = 5; X.strokeStyle = 'rgba(255,140,70,.55)'; X.stroke();   // the fires' red on her rim
  X.strokeStyle = mixC('#4e6e34', '#16221e', G.dark); X.lineWidth = 3; X.beginPath(); for (let i = 0; i < 22; i++) { const x = G.x - 440 + i * 42; if (Math.abs(x - G.x) < 200) continue; const y = yT(x) + 6, sw = Math.sin(tt * 1.8 + i) * 4; X.moveTo(x, y); X.lineTo(x + sw, y - 14); } X.stroke();   // grass on her shoulders
  for (let i = 0; i < 12; i++) { const ph = (tt * 1.1 + rnd(i * 3)) % 1, x = G.x - 380 + rnd(i * 5) * 760; circ(x, yT(x) + ph * 120, 3 + 3 * rnd(i)); X.fillStyle = `rgba(70,50,36,${(1 - ph) * u.gaia})`; X.fill(); }   // earth sliding off her as she rises
  X.beginPath(); X.moveTo(G.x - half, G.base + 40); for (let x = G.x - half; x <= G.x + half; x += 10) X.lineTo(x, yT(x)); X.lineTo(G.x + half, G.base + 40); X.closePath(); X.clip();   // her face only inside her hill
  GAIA_FACE(t, G.x, top + 165 * G.s, G.s, { kind: 'hill', dark: G.dark, eyes: t > T.meet - 0.2 ? 'closed' : 'big', mouth: t > T.meet - 0.2 ? 'O' : 'frown', brow: 1, up: 1, crack: c7z_ez(t, T.rise, T.meet) });
  X.restore();
}
function c7z_buckle(t) {
  const T = c7z_T(), u = c7z_crashU(t), b = c7z_ez(t, T.rise - 0.1, T.meet), tt = twos(t); if (b <= 0) return;
  for (let r = 0; r < 3; r++) { const y0 = 852 + r * 22, Hh = (60 + r * 34) * b, yy = x => y0 - Hh * Math.pow(Math.max(0, Math.sin(x * 0.0055 + r * 2.3 + 0.4)), 1.5) + Math.sin(tt * 30 + x * 0.1 + r) * 2.5 * b;
    X.beginPath(); X.moveTo(-600, y0 + 40); for (let x = -600; x <= 2600; x += 30) X.lineTo(x, yy(x)); X.lineTo(2600, y0 + 40); X.closePath(); X.fillStyle = ['#3a1a10', '#4a2214', '#5a2a18'][r]; X.fill();
    X.beginPath(); for (let x = -600; x <= 2600; x += 30) { x === -600 ? X.moveTo(x, yy(x)) : X.lineTo(x, yy(x)); } X.lineWidth = 5; X.strokeStyle = `rgba(255,150,70,${0.8 * b})`; X.stroke();
    for (let k = 0; k < 6; k++) { const cx = -100 + k * 420 + r * 130, top = yy(cx); if (top > y0 - 20) continue; X.save(); X.lineCap = 'round'; X.beginPath(); X.moveTo(cx, top + 4);
      X.lineTo(cx + 14, top + (y0 - top) * 0.45); X.lineTo(cx - 8, y0 + 10); X.lineWidth = 12; X.strokeStyle = 'rgba(255,120,40,.5)'; X.stroke(); X.lineWidth = 4; X.strokeStyle = '#ffd080'; X.stroke(); X.restore(); } }
  for (let j = 0; j < 20; j++) { const ph = (tt * 0.8 + rnd(j * 3)) % 1, x = -100 + rnd(j * 7) * 2100; circ(x, 860 - ph * 220 + 320 * ph * ph, 4 + 3 * rnd(j)); X.fillStyle = `rgba(90,50,30,${b * (1 - ph)})`; X.fill(); }   // clods jumping
}
function c7z_crashFlash(t) { const T = c7z_T(), d = t - T.meet; if (d < -0.2) return; const a = d < -0.06 ? 0 : d < 0 ? 0.9 * (1 + d / 0.06) : 0.9 * Math.exp(-d * 8);   // one white flash on "crashing"
  screen(); X.save(); X.fillStyle = `rgba(255,252,240,${clamp(a)})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
// the glare (blind): white light pouring in from Zeus's side (screen space, after everything): alpha layers and gradients only, no filter
function c7z_glare(t, a) {
  if (a <= 0) return; screen(); X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createRadialGradient(2050, 420, 40, 2050, 420, 1500); g.addColorStop(0, `rgba(255,252,230,${0.9 * a})`); g.addColorStop(0.5, `rgba(255,236,190,${0.35 * a})`); g.addColorStop(1, 'rgba(255,220,160,0)');
  X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20); X.restore();
}
function c7z_glareA(t) { const T = c7z_T(); if (t < T.flash - 0.1) return 0; const pk = t - T.flash; return 0.42 + 0.08 * Math.sin(twos(t) * 9) + (pk > 0 && pk < 0.6 ? 0.5 * (1 - pk / 0.6) : 0) + 0.25 * c7z_pulse(t, T.blinded, 0.5); }
function c7z_heatHaze(t, a) { if (a <= 0) return; const tt = twos(t); screen(); X.save(); X.lineCap = 'round';
  for (let k = 0; k < 12; k++) { const y = 120 + k * 80; X.strokeStyle = `rgba(255,200,150,${0.18 * a})`; X.lineWidth = 4; X.beginPath(); for (let x = -20; x <= W + 20; x += 24) X.lineTo(x, y + Math.sin(x * 0.02 + tt * 10 + k) * 9 * a); X.stroke(); }
  const g = X.createLinearGradient(W, 0, 0, 0); g.addColorStop(0, `rgba(255,140,60,${0.3 * a})`); g.addColorStop(1, 'rgba(255,140,60,0)'); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20);
  X.restore(); }

// crows bursting up out of the burning woods and fleeing RIGHT over the battle
function c7z_flee(t, x, y, t0, n = 12, seed = 1) { const d = t - t0; if (d < 0 || d > 3) return; const tt = twos(t);
  X.save(); X.strokeStyle = '#1a0e0c'; X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const dd = d - k * 0.04; if (dd < 0) continue; const sp = 0.8 + 0.5 * rnd(k * 5 + seed);
    const cx = x + (rnd(k * 7 + seed) - 0.5) * 200 + 420 * dd * sp, cy = y - 20 - 260 * Math.min(dd, 0.8) * sp + 60 * Math.max(0, dd - 0.8) * (rnd(k) - 0.5), fl = Math.sin(tt * 18 + k * 2) * 9, sz = 1.1 + 0.3 * rnd(k);
    X.lineWidth = 3.8 * sz; X.beginPath(); X.moveTo(cx - 15 * sz, cy - fl); X.quadraticCurveTo(cx - 6 * sz, cy - 5, cx, cy); X.quadraticCurveTo(cx + 6 * sz, cy - 5, cx + 15 * sz, cy - fl); X.stroke(); ell(cx, cy + 1, 4 * sz, 3 * sz); X.fillStyle = '#1a0e0c'; X.fill(); }
  X.restore(); }

// the look's speech bubble (bubbleCue's box, tail and type), its box beside the face to the right instead of above it: above Kronos
// are the faces of his host, beside him only their shields and bodies
function c7z_sideBubble(t, t0, tEnd, mx, my, text) {
  screen(); const w = Math.min(txtW(text, PL.hand, 54) + 128, 1200), h = 120, x = clamp(mx + 66, SAFE_X, 1920 - SAFE_X - w), y = clamp(my - h - 24, SAFE_Y, 1080 - SAFE_Y - h);
  cueIn(t, t0, tEnd, mx, my, () => {
    const by = clamp(my - 30, y + 34, y + h - 30);
    P([[x + 6, by - 20], [mx + 10, my - 4], [x + 6, by + 18]]); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 5; X.strokeStyle = PL.edge; X.stroke();
    rr(x, y, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[x + 8, by - 16], [x + 8, by + 14]], false); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke();
    TYPE = { t, t0: t0 + 0.17, cps: 28 }; txt(text, x + w / 2, y + 79, PL.hand, 54, PL.ink, 'center'); TYPE = null; });
}

// ---------- 3. views ----------
VIEW('c7_zeus.step', (t, V) => {                                           // LowAngle medium: Zeus strides out and plants his foot; Hera and Poseidon look; Cottus lowers his rocks
  const T = c7z_T(), [kx, ky] = c7z_kick(t, [T.stride1, T.plant + 0.02], 6);
  camPath(t, [[V.t, 1.4, 1240 / 1920, 745 / 1080], [T.plant, 1.42, 1200 / 1920, 748 / 1080], [V.t1, 1.44, 1180 / 1920, 750 / 1080]], kx, ky);   // the giants whole, heads and fists in frame
  c7z_plain(t, { front: () => { const p = c7z_zPos(T.plant); c7z_puff(t, p.x - 30, p.y + 4, T.plant, 0.9, 8); c7z_puff(t, c7z_zPos(T.stride1).x - 20, p.y + 2, T.stride1, 0.6, 5); } });
});
VIEW('c7_zeus.descend', (t, V) => {                                        // LowAngle wide under Olympus: crash zoom on "striding"; the lightning converges on his bolt
  const T = c7z_T(), [kx, ky] = c7z_kick(t, [T.fork + 0.04, T.conv + 0.04, T.dThrow + 0.06], 11), hh = handheld(t, 1.8, 4), px = tt => c7z_pzPos(tt).x;
  camPath(t, [[V.t, 1.0, 960 / 1920, 540 / 1080], [T.zoom, 1.01, 955 / 1920, 545 / 1080], [T.zoom + 0.22, 1.82, (px(T.zoom + 0.22) - 30) / 1920, 850 / 1080], [T.fork + 0.25, 1.86, (px(T.fork + 0.25) - 70) / 1920, 852 / 1080],
    [T.olympus - 0.1, 1.86, (px(T.olympus - 0.1) - 50) / 1920, 852 / 1080], [T.olympus + 0.36, 1.05, 1000 / 1920, 520 / 1080], [T.raise, 1.08, 980 / 1920, 540 / 1080],
    [T.conv + 0.2, 1.18, 880 / 1920, 620 / 1080], [T.dThrow - 0.05, 1.2, 840 / 1920, 640 / 1080], [V.t1, 1.22, 640 / 1920, 650 / 1080]], kx + hh[0], ky + hh[1]);
  c7z_peak(t);
  c7z_flashScreen(t, [T.fork, T.peakZap, T.conv, T.dThrow], 0.28);
});
VIEW('c7_zeus.hurl', (t, V) => {                                           // medium: bolt after bolt, a fresh one in his fist each time; sparks rain on the gods
  const T = c7z_T(), th = T.th.slice(0, 3), [kx, ky] = c7z_kick(t, [...th.map(h => h.r), ...th.map(h => h.hit)], 8);
  camPath(t, [[V.t, 1.4, 1040 / 1920, 745 / 1080], [V.t1, 1.43, 1030 / 1920, 748 / 1080]], kx, ky);   // the wall, the hits, Zeus and the giants whole in one frame
  c7z_plain(t);
  c7z_flashScreen(t, th.map(h => h.hit), 0.2);
});
VIEW('c7_zeus.flame', (t, V) => {                                          // insert: the bolt spins across the frame wrapped in a whirling flame, the air rippling
  const T = c7z_T(), [kx, ky] = c7z_kick(t, [T.th[3].r, T.whirling], 7), hh = handheld(t, 1.4, 6);
  camPath(t, [[V.t, 2.4, 1300 / 1920, 880 / 1080], [T.th[3].r + 0.1, 2.41, 1285 / 1920, 880 / 1080], [T.th[3].r + 1.2, 2.42, 1100 / 1920, 880 / 1080], [V.t1, 2.42, 1070 / 1920, 880 / 1080]], kx + hh[0], ky + hh[1]);
  c7z_plain(t, { front: () => c7z_flameRing(t, c7z_flameBolt(t)) });
  c7z_flashScreen(t, [T.th[3].r], 0.25);
});
VIEW('c7_zeus.forest', (t, V) => {                                         // wide: a bolt over the armies into Othrys's woods; the fire runs tree to tree; crows flee right
  const T = c7z_T(), h = T.th[4], [kx, ky] = c7z_kick(t, [h.hit], 9), hh = handheld(t, 1.4, 3);
  camPath(t, [[V.t, 1.06, 950 / 1920, 560 / 1080], [V.t1, 1.1, 1010 / 1920, 548 / 1080]], kx + hh[0], ky + hh[1]);
  c7z_plain(t, { front: () => c7z_flee(t, c7z_hitW().x + 40, c7z_hitW().y - 60, T.burn + 0.04, 14, 5) });
  c7z_flashScreen(t, [h.r, h.hit], 0.22);
});
VIEW('c7_zeus.seethe', (t, V) => {                                         // wide at the seaward edge: the land seethes between the armies; the camera turns to the sea, which boils
  const T = c7z_T(), hh = handheld(t, 2, 6);
  camPath(t, [[V.t, 1.36, 900 / 1920, 820 / 1080], [T.boil - 0.05, 1.4, 890 / 1920, 822 / 1080], [T.boil + 0.5, 1.14, 760 / 1920, 560 / 1080], [V.t1, 1.16, 740 / 1920, 552 / 1080]], hh[0], hh[1]);
  c7z_coast(t);
});
VIEW('c7_zeus.blind', (t, V) => {                                          // medium on the iron wall, PushIn: the glare; arms over the eyes, spears dropped; Kronos: "Hold the line!"
  const T = c7z_T(), [kx, ky] = c7z_kick(t, [T.flash, T.wave], 6), hh = handheld(t, 1.2 + 1.6 * c7z_ez(t, T.blinded, T.blinded + 0.3), 8);
  camPath(t, [[V.t, 2.2, 520 / 1920, 880 / 1080], [T.kPoint - 0.05, 2.3, 505 / 1920, 884 / 1080], [T.kPoint + 0.4, 2.42, 480 / 1920, 886 / 1080], [V.t1, 2.48, 475 / 1920, 888 / 1080]], kx + hh[0], ky + hh[1]);
  const out = c7z_plain(t);
  c7z_glare(t, c7z_glareA(t)); c7z_heatHaze(t, c7z_pulse(t, T.wave - 0.1, 1.1));
  const k = out.kronos; if (k && t < T.kBlind + 0.7) { const [mx, my] = w2s(k.mouth[0] + 8 * k.s, k.mouth[1]); c7z_sideBubble(t, T.kPoint, T.kBlind + 0.6, mx, my, 'Hold the line!'); }
});
VIEW('c7_zeus.chaos', (t, V) => {                                          // cutaway: the world in section; the old grey gap far below flares red on "Chaos"
  const T = c7z_T(), [kx, ky] = c7z_kick(t, [T.cflare], 12), hh = handheld(t, 0.8 + 2 * c7z_ez(t, T.cflare, T.cflare + 0.3), 11);
  const [z, cx, cy] = camKeys(t, [[V.t, 0.95, 960, 640], [T.cflare - 0.06, 0.6, 960, 1115], [T.cflare + 0.5, 0.62, 960, 1150], [V.t1, 0.72, 960, 1390]]);
  c7z_ucam(z, cx, cy, kx + hh[0], ky + hh[1]);
  c7z_section(t);
  const d = t - T.cflare; if (d > 0 && d < 0.5) { screen(); X.save(); X.fillStyle = `rgba(255,150,90,${0.4 * (1 - d / 0.5)})`; X.fillRect(-10, -10, W + 20, H + 20); X.restore(); }
  placeCue(t, T.card0, T.card1, 'CHAOS', 'THE GAP');
});
VIEW('c7_zeus.crash', (t, V) => {                                          // wide, DutchTilt: the white sky with Ouranos's face comes down, Gaia's hills rise; they meet on "crashing"
  const T = c7z_T(), rot = 0.075 * c7z_ez(t, T.tilt, T.tilt + 0.6), q = c7z_crashQ(t), hh = handheld(t, 1.5 + q * 0.4, 13), [kx, ky] = c7z_kick(t, [T.meet], 20);
  const [z, fx, fy] = camKeys(t, [[V.t, 1.0, 960 / 1920, 560 / 1080], [V.t1, 1.06, 940 / 1920, 560 / 1080]]);
  c7z_tcam(z, fx, fy, kx + hh[0], ky + hh[1], -rot);
  c7z_plain(t, { crash: 1 });
  c7z_crashFlash(t);
});

// ---------- 4. sound (SHOT plan): a sound for what is seen, on its frame ----------
SHOT('c7_zeus', {
  plan(S) {
    const T = c7z_T(), A = c7z_at;
    // step: his strides out of the line, the foot planted on "unleashed", the bolt blazing on "strength"
    sfx(A(T.stride1), 'step-warrior', 0.45); sfx(A(T.plant), 'step-warrior', 0.75); 
    sfx(A(T.blaze), 'lightning-rising', 0.45); 
    // descend: he comes striding; the crash zoom; the fork; the summit; the lightning converging on his bolt; hurled at the wall
    
    [0, 1, 2, 3].forEach(i => sfx(A(T.v_descend + 0.35 + i * 0.45), 'step-warrior', 0.22));
    sfx(A(T.fork), 'thunder-crack', 0.55); sfx(A(T.fork) + 0.05, 'impact-big', 0.3);
    
    sfx(A(T.raise), 'kirin-thunder', 0.75);
    sfx(A(T.dThrow), 'thunder-crack', 0.55); sfx(A(T.dThrow) + 0.06, 'impact-big', 0.45); 
    // hurl: bolt after bolt; each release, the thunder, the hit in front of the wall, the fresh bolt crackling into his fist
    T.th.slice(0, 3).forEach((h, i) => { sfx(A(h.r) - 0.02, 'karate-hit-whoosh', 0.3); sfx(A(h.r), 'thunder-crack', i === 2 ? 0.6 : 0.5); sfx(A(h.hit), 'impact-big', h.big ? 0.55 : 0.4);
      sfx(A(h.r + T.newBolt), 'sparkle-magic', 0.18); });
    // flame: "thunder" as he throws; the whirling flame and its heat wave; Hera and Poseidon step back
    sfx(A(T.th[3].r), 'kirin-crack', 0.7); sfx(A(T.th[3].r) + 0.15, 'fire-flame-burning', 0.35); sfx(A(T.whirling), 'fire-wave', 0.6); sfx(A(T.backStep) + 0.08, 'step-warrior', 0.2);
    // forest: the bolt over the armies, the woods hit, the fire running, the crows bursting out
    sfx(A(T.th[4].r) - 0.02, 'karate-hit-whoosh', 0.3); sfx(A(T.th[4].r), 'thunder-crack', 0.45); sfx(A(T.th[4].hit), 'impact-big', 0.45); sfx(A(T.th[4].hit) + 0.04, 'boom-epic-afar', 0.3);
    sfx(A(T.burn), 'crow-burst', 0.55); sfx(A(T.burn) + 0.05, 'fire-crackle', 0.45);
    // seethe: the land bubbling, the sea boiling and hissing
    sfx(A(T.see), 'kettle-boiling', 0.4); sfx(A(T.see) + 0.25, 'pop-bubble', 0.3); sfx(A(T.boiled), 'sea-steam-hiss', 0.65);
    // blind: the glare; the gasps on the faces that make them; the spears hitting the ground; Kronos's yell; the heat wave
    
    sfx(A(T.bl[0] + 0.02), 'gasp-male', 0.6); sfx(A(T.bl[1] + 0.02), 'gasp-male', 0.5);
    T.bl.forEach(tb => sfx(A(tb + 0.05 + 0.35), 'shield-drop', 0.28));
    sfx(A(T.kPoint), 'titan-roar-pain', 0.6); sfx(A(T.wave), 'air-blast', 0.35);
    // chaos: the heat running down, the gap flaring, the card
    sfx(A(T.cflare), 'boom-epic-afar', 0.75); sfx(A(T.cflare) + 0.05, 'fire-flame-burning', 0.35);
    sfx(T.card0 + 0.02, 'pop-explainer', 0.28); typeTicks('THE GAP', T.card0 + 0.32, 28, 0.2);
    // crash: the ground heaving, the sky coming down, Earth and Sky meeting
    sfx(A(T.crashing), 'sky-tear', 0.8); sfx(A(T.meet), 'impact-big', 0.65); sfx(A(T.meet) + 0.1, 'debris-fall', 0.25);
  },
  amb: [{ name: 'fire-flame-burning', gain: 0.16 }, { name: 'thunder-rumble', gain: 0.1 }, { name: 'fire-crackle', gain: 0.24, get t0() { return c7z_T().crackled; } }],
});
// ---------- 5. fallbacks: copies of c6_call's war kit, c6_styx's wings and c2_hundred's open hand (as c7_battle copies them); used only when those scenes are not loaded ----------
const c7zK_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const C7ZK_SG = [
  { robe: '#4a7896', belt: '#2e5068', skin: '#c8ac8c', hair: '#5a7a8a', beard: '#7a9aa8', beardLen: 1.3, beardLow: 1, seed: 171 },               // 0 a river god (reeds in his hair, water off his beard)
  { robe: '#5e6e34', belt: '#6a4a2a', skin: '#dcbc94', hair: '#4a3a1e', hairLong: '#4a3a1e', seed: 172 },                             // 1 an oak nymph (oak leaves in her hair)
  { tunic: '#c8b48c', skin: '#d4a47c', hair: '#3a2618', seed: 173 },                                                                 // 2 a plain young god (undyed wool)
  { robe: '#a6977e', belt: '#7a6a52', skin: '#e2ba94', hair: '#2a1a12', hairLong: '#2a1a12', seed: 174 },                             // 3 a plain goddess (grey-brown wool)
  { tunic: '#9a8a68', skin: '#c49a7a', hair: '#d8d2c8', beard: '#d8d2c8', beardLen: 0.8, beardLow: 1, seed: 175 },                                 // 4 a plain old god with a staff
  { robe: '#c8a0b8', belt: '#8a6a8a', skin: '#ecc6a2', hair: '#8a5226', hairLong: '#8a5226', seed: 176 } ];                           // 5 a meadow nymph (flowers in her hair)
function c7zK_leaf(x, y, sz, rot, col) { X.save(); X.translate(x, y); X.rotate(rot); X.fillStyle = col; for (const k of [-1, 0, 1]) { ell(k * sz * 0.5, -Math.abs(k) * sz * 0.1, sz * 0.42, sz * 0.32); X.fill(); } ell(0, sz * 0.25, sz * 0.3, sz * 0.5); X.fill(); X.restore(); }
function c7zK_SMALLGOD(i, o) {
  const d = C7ZK_SG[i], g = god({ ...d, ...o }), [hx, hy] = g.head, R = g.R, s = o.s, tt = twos(o.t), dim = o.dim || 0, tn = c => c7zK_tone(c, dim);
  if (i === 0) { X.lineCap = 'round'; X.strokeStyle = tn('#4a8a3a'); X.lineWidth = 6 * s;                                           // reeds in his hair
    for (let k = -2; k <= 2; k++) { const bx = hx + k * R * 0.34, by = hy - R * 0.78 + Math.abs(k) * R * 0.14, sw = Math.sin(tt * 2 + k) * 3 * s; X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx + k * 6 * s, by - 34 * s, bx + k * 16 * s + sw, by - 58 * s); X.stroke(); }
    const wet = o.wet ?? 0.6; if (wet > 0) for (let k = 0; k < 6; k++) { const u = (tt * 1.3 + k * 0.17) % 1, dx = hx + (k - 2.5) * R * 0.28, dy = hy + R * (1.3 + 0.5 * (k % 2)) + u * 90 * s;   // water dripping off his beard
      ell(dx, dy, 4 * s, 7 * s); X.fillStyle = `rgba(150,200,236,${wet * (1 - u)})`; X.fill(); } }
  if (i === 1) for (const k of [-0.75, -0.28, 0.22, 0.7]) c7zK_leaf(hx + k * R, hy - R * 0.84 + Math.abs(k) * R * 0.3, 16 * s, k * 0.9, tn(k > 0 ? '#3e6a26' : '#4e7a2e'));   // oak leaves in her hair
  if (i === 5) for (const [k, c] of [[-0.62, '#f4c8d8'], [0, '#ffffff'], [0.62, '#f4c8d8']]) { const fx = hx + k * R, fy = hy - R * 0.9 + Math.abs(k) * R * 0.25;   // flowers in her hair
    for (let p = 0; p < 5; p++) { circ(fx + Math.cos(p * 1.26) * 6 * s, fy + Math.sin(p * 1.26) * 6 * s, 5 * s); X.fillStyle = tn(c); X.fill(); } circ(fx, fy, 4 * s); X.fillStyle = tn('#f4d860'); X.fill(); }
  if (i === 4 && o.staff !== false) { const [px, py] = g.hands[1], sk = tn(d.skin); line(px + 2 * s, py - 46 * s, px + 8 * s, o.y + 2, 10 * s, tn('#6a4a2a'));   // his staff, planted on the ground
    circ(px, py, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  return g;
}

const C7ZK_IRON = '#4a4a58', C7ZK_IRON_LT = '#7a7a8e', C7ZK_IRON_INK = '#16161e';
const C7ZK_WAR = {
  iapetus: { i: 4, crest: 'horse', col: '#8a2a22', sign: 'spiral', signCol: '#c84a3a', k: 1.0 },     // olive tunic, red horsehair crest, a red spiral
  hyperion: { i: 3, crest: 'sun', col: '#e2b444', sign: 'sun', signCol: '#e8b840', k: 1.04 },        // gold tunic, a crown of gold sun-rays, a gold sun (the Titan of light)
  coeus: { i: 1, crest: 'plume', col: '#141218', sign: 'star', signCol: '#d8dcf0', k: 0.95 },        // violet tunic, a tall black plume, a pale star; slim
  crius: { i: 2, crest: 'ram', col: '#d8c8a0', sign: 'ram', signCol: '#d8c8a0', k: 1.08 } };         // rust tunic, ram's horns on the helmet and the shield; broad
// god()'s standing body lines (it draws the arms and legs from these), so armour can be laid exactly over them
function c7zK_geo(o, seed) {
  const tt = twos(o.t), s = o.s, br = Math.sin(tt * 2.4 + seed) * 3 * s, walk = o.walk || 0, ph = tt * walk * Math.PI;
  const bob = walk ? Math.abs(Math.sin(ph)) * 9 * s : 0, hipY = o.y - 150 * s, shY = o.y - 290 * s + br * 0.5, x = o.x, L = 150 * s;
  const arms = [[-1, o.L], [1, o.R]].map(([side, p]) => { const [px, py] = poseOf(p), sx = x + side * 58 * s, sy = shY + 12 * s; let tx = sx + side * px * L, ty = sy + py * L;
    const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
    const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
    return { side, S: [sx, sy - bob], E: [mx + side * nx * h * 0.9, my + side * ny * h * 0.9 + 4 - bob], H: [tx, ty - bob] }; });
  const legs = [-1, 1].map(k => { const lx = x + k * 24 * s, sw = walk ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * 34 * s : 0, lift = walk ? Math.max(0, Math.cos(ph + (k > 0 ? 0 : Math.PI))) * 14 * s : 0;
    const fx = x + k * 26 * s + sw, fy = o.y - lift; return { knee: [(lx + fx) / 2, (hipY + fy) / 2 - bob], foot: [fx, fy - bob] }; });
  return { x, s, shY: shY - bob, hipY: hipY - bob, bob, arms, legs };
}
function c7zK_ironGrad(x0, x1, dim) { const g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c7zK_tone('#2e2e3a', dim)); g.addColorStop(0.55, c7zK_tone(C7ZK_IRON, dim)); g.addColorStop(1, c7zK_tone(C7ZK_IRON_LT, dim)); return g; }
// the muscled iron cuirass, pteruges and pauldrons over a body (geo), then the arms again on top: sleeve, iron bracer, hand
function c7zK_armour(geo, sleeve, skin, dim, o = {}) {
  const { x, s, shY } = geo, ink = c7zK_tone(C7ZK_IRON_INK, dim);
  if (!o.robe) for (const lg of geo.legs) { const [kx, ky] = lg.knee, [fx, fy] = lg.foot, a = [lerp(kx, fx, 0.04), lerp(ky, fy, 0.04)], b = [lerp(kx, fx, 0.8), lerp(ky, fy, 0.8)];   // greaves
    line(a[0], a[1], b[0], b[1], 38 * s, ink); line(a[0], a[1], b[0], b[1], 31 * s, c7zK_tone(C7ZK_IRON, dim)); line(a[0] + 7 * s, a[1] + 4 * s, b[0] + 7 * s, b[1] - 4 * s, 4 * s, c7zK_tone(C7ZK_IRON_LT, dim)); }
  if (!o.robe) for (let q = 0; q < 7; q++) { const px = x - 56 * s + q * 16 * s; rr(px, shY + 112 * s, 14 * s, 66 * s, 4 * s); X.fillStyle = c7zK_tone('#3a2e30', dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = ink; X.stroke();   // pteruges
    circ(px + 7 * s, shY + 168 * s, 3.4 * s); X.fillStyle = c7zK_tone(C7ZK_IRON_LT, dim); X.fill(); }
  const path = () => P([[x - 62 * s, shY - 8 * s], [x - 22 * s, shY - 12 * s], [x, shY - 2 * s], [x + 22 * s, shY - 12 * s], [x + 62 * s, shY - 8 * s], [x + 58 * s, shY + 70 * s], [x + 50 * s, shY + 122 * s], [x, shY + 130 * s], [x - 50 * s, shY + 122 * s], [x - 58 * s, shY + 70 * s]]);
  path(); X.fillStyle = c7zK_ironGrad(x - 62 * s, x + 62 * s, dim); X.fill(); X.lineWidth = 4.5 * s; X.strokeStyle = ink; X.stroke();
  X.save(); path(); X.clip(); X.lineWidth = 3.2 * s; X.strokeStyle = c7zK_tone('#24242e', dim); X.beginPath();                    // chest and belly modelled in the iron
  X.moveTo(x - 50 * s, shY + 34 * s); X.quadraticCurveTo(x - 26 * s, shY + 64 * s, x - 3 * s, shY + 48 * s); X.moveTo(x + 50 * s, shY + 34 * s); X.quadraticCurveTo(x + 26 * s, shY + 64 * s, x + 3 * s, shY + 48 * s);
  X.moveTo(x, shY + 6 * s); X.lineTo(x, shY + 118 * s); X.moveTo(x - 30 * s, shY + 92 * s); X.quadraticCurveTo(x, shY + 102 * s, x + 30 * s, shY + 92 * s); X.stroke();
  X.fillStyle = c7zK_tone('#9a9ab0', dim); X.globalAlpha = 0.45; P([[x + 28 * s, shY - 14 * s], [x + 40 * s, shY - 14 * s], [x + 34 * s, shY + 132 * s], [x + 22 * s, shY + 132 * s]]); X.fill(); X.restore();   // a light band
  line(x - 50 * s, shY + 122 * s, x + 50 * s, shY + 122 * s, 7 * s, c7zK_tone('#5c5c6c', dim));
  for (const a of geo.arms) { const sl = c7zK_tone(sleeve, dim);                                                                      // the arms over the cuirass
    line(a.S[0], a.S[1], a.E[0], a.E[1], 33 * s, shade(sl, 0.6)); line(a.S[0], a.S[1], a.E[0], a.E[1], 28 * s, sl);
    line(a.E[0], a.E[1], a.H[0], a.H[1], 29 * s, ink); line(a.E[0], a.E[1], a.H[0], a.H[1], 24 * s, c7zK_tone(C7ZK_IRON, dim)); line(lerp(a.E[0], a.H[0], 0.2), lerp(a.E[1], a.H[1], 0.2) - 5 * s, lerp(a.E[0], a.H[0], 0.85), lerp(a.E[1], a.H[1], 0.85) - 5 * s, 3.5 * s, c7zK_tone(C7ZK_IRON_LT, dim));
    const sk = c7zK_tone(skin, dim); circ(a.H[0], a.H[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  for (const a of geo.arms) { const [sx, sy] = a.S; X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 26 * s, 0, Math.PI, Math.PI * 2); X.closePath(); X.fillStyle = c7zK_ironGrad(sx - 33 * s, sx + 33 * s, dim); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // pauldrons
    X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 13 * s, 0, Math.PI, Math.PI * 2); X.lineWidth = 2.5 * s; X.stroke(); }
}
// an iron helmet over the head: dome, brow band, cheek guards (the face stays open), and the Titan's own crest
function c7zK_helmet(t, head, R, s, d, flip, tilt, dim) {
  const [hx, hy] = head, f = flip ? -1 : 1, tt = twos(t), ink = c7zK_tone(C7ZK_IRON_INK, dim), iron = c7zK_ironGrad(hx - R, hx + R, dim);
  X.save(); X.translate(hx, hy); X.rotate((tilt || 0) * f); X.lineJoin = 'round';
  if (d.crest === 'plume') { const sw = Math.sin(tt * 2.2) * 0.08; X.save(); X.rotate(sw - f * 0.12); P([[-R * 0.22, -R * 1.0], [-R * 0.36, -R * 1.7], [-R * 0.1, -R * 2.35], [R * 0.16, -R * 2.2], [R * 0.3, -R * 1.6], [R * 0.2, -R * 1.0]]); X.fillStyle = c7zK_tone(d.col, dim); X.fill();
    X.strokeStyle = c7zK_tone('#3a3644', dim); X.lineWidth = 2.5 * s; for (const k of [-0.1, 0.05, 0.18]) { X.beginPath(); X.moveTo(k * R, -R * 1.05); X.quadraticCurveTo(k * R - R * 0.1, -R * 1.6, k * R, -R * 2.1); X.stroke(); } X.restore(); }
  if (d.crest === 'horse') { P([[f * R * 0.55, -R * 0.95], [f * R * 0.2, -R * 1.5], [-f * R * 0.4, -R * 1.62], [-f * R * 1.05, -R * 1.3], [-f * R * 1.3, -R * 0.6], [-f * R * 1.0, -R * 0.75], [-f * R * 0.5, -R * 1.05]]); X.fillStyle = c7zK_tone(d.col, dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c7zK_tone('#4a120e', dim); X.stroke();
    for (const k of [0, 0.3, 0.6]) { X.beginPath(); X.moveTo(f * R * (0.3 - k), -R * (1.42 - k * 0.1)); X.quadraticCurveTo(-f * R * (0.4 + k), -R * (1.4 - k * 0.4), -f * R * (0.9 + k * 0.3), -R * (0.85 - k * 0.2)); X.stroke(); } }
  if (d.crest === 'sun') for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * 0.3, b0 = [Math.cos(an) * R * 0.98, Math.sin(an) * R * 0.98], l = (i % 2 ? 0.45 : 0.7) * R;   // a crown of gold rays
    P([[b0[0] - Math.sin(an) * 7 * s, b0[1] + Math.cos(an) * 7 * s], [b0[0] + Math.cos(an) * l, b0[1] + Math.sin(an) * l], [b0[0] + Math.sin(an) * 7 * s, b0[1] - Math.cos(an) * 7 * s]]); X.fillStyle = c7zK_tone(d.col, dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = c7zK_tone('#7a5a10', dim); X.stroke(); }
  X.beginPath(); X.arc(0, 0, R * 1.08, Math.PI, Math.PI * 2); X.lineTo(R * 1.08, -R * 0.36); X.lineTo(-R * 1.08, -R * 0.36); X.closePath(); X.fillStyle = iron; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // dome
  for (const k of [-1, 1]) { P([[k * R * 1.08, -R * 0.42], [k * R * 1.12, R * 0.5], [k * R * 0.86, R * 0.78], [k * R * 0.7, R * 0.14], [k * R * 0.74, -R * 0.4]]); X.fillStyle = iron; X.fill(); X.stroke(); }   // cheek guards
  rr(-R * 1.12, -R * 0.56, R * 2.24, R * 0.22, R * 0.08); X.fillStyle = c7zK_tone(C7ZK_IRON_LT, dim); X.fill(); X.lineWidth = 3 * s; X.stroke();   // brow band
  for (const k of [-0.7, -0.25, 0.25, 0.7]) { circ(k * R, -R * 0.45, 2.6 * s); X.fillStyle = ink; X.fill(); }   // rivets
  X.beginPath(); X.arc(0, 0, R * 0.86, -2.4, -1.7); X.lineWidth = R * 0.1; X.lineCap = 'round'; X.strokeStyle = c7zK_tone('#a8a8bc', dim); X.stroke();   // a highlight on the dome
  if (d.crest === 'ram') for (const k of [-1, 1]) { X.lineCap = 'round'; X.strokeStyle = c7zK_tone(d.col, dim); X.lineWidth = 15 * s; X.beginPath();   // ram's horns curling round the ears
    X.moveTo(k * R * 0.55, -R * 0.9); X.quadraticCurveTo(k * R * 1.5, -R * 1.25, k * R * 1.55, -R * 0.35); X.quadraticCurveTo(k * R * 1.5, R * 0.2, k * R * 1.08, R * 0.05); X.quadraticCurveTo(k * R * 0.9, -R * 0.2, k * R * 1.18, -R * 0.35); X.stroke();
    X.strokeStyle = c7zK_tone('#8a7a58', dim); X.lineWidth = 2.5 * s; for (let q = 0; q < 4; q++) { const an = -1.2 + q * 0.6; X.beginPath(); X.moveTo(k * R * (1.15 + 0.3 * Math.cos(an)), -R * (0.55 - 0.45 * Math.sin(an))); X.lineTo(k * R * (1.3 + 0.32 * Math.cos(an)), -R * (0.6 - 0.48 * Math.sin(an))); X.stroke(); } }
  X.restore();
}
// a round iron shield on the arm at (x, y) with the Titan's sign; a spear held upright in a fist at (x, y) (tip up, raise lifts it)
function c7zK_shield(x, y, s, d, dim, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const r = 62 * s, ink = c7zK_tone(C7ZK_IRON_INK, dim);
  circ(0, 0, r); X.fillStyle = c7zK_ironGrad(-r, r, dim); X.fill(); X.lineWidth = 5 * s; X.strokeStyle = ink; X.stroke(); circ(0, 0, r * 0.84); X.lineWidth = 3 * s; X.strokeStyle = c7zK_tone(C7ZK_IRON_LT, dim); X.stroke();
  const c = c7zK_tone(d.signCol, dim); X.fillStyle = c; X.strokeStyle = c; X.lineCap = 'round';
  if (d.sign === 'sun') { circ(0, 0, r * 0.26); X.fill(); X.lineWidth = 6 * s; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; line(Math.cos(an) * r * 0.36, Math.sin(an) * r * 0.36, Math.cos(an) * r * 0.62, Math.sin(an) * r * 0.62, 6 * s, c); } }
  if (d.sign === 'star') { P([...Array(10)].map((_, i) => { const an = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.26 : r * 0.62; return [Math.cos(an) * rr2, Math.sin(an) * rr2]; })); X.fill(); }
  if (d.sign === 'spiral') { X.lineWidth = 7 * s; X.beginPath(); for (let i = 0; i <= 60; i++) { const an = i * 0.22, rr2 = r * 0.06 + i * r * 0.0095; i ? X.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2) : X.moveTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } X.stroke(); }
  if (d.sign === 'ram') { X.lineWidth = 8 * s; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * r * 0.1, -r * 0.2); X.quadraticCurveTo(k * r * 0.6, -r * 0.55, k * r * 0.55, -r * 0.05); X.quadraticCurveTo(k * r * 0.45, r * 0.25, k * r * 0.25, r * 0.05); X.stroke(); } ell(0, r * 0.12, r * 0.12, r * 0.28); X.fill(); }
  circ(0, 0, 7 * s); X.fillStyle = ink; X.fill(); X.restore();
}
function c7zK_spear(x, y, s, dim, lean = 0, len = 1) {
  const up = [Math.sin(lean), -Math.cos(lean)], L0 = 150 * s, L1 = 420 * s * len, bx = x - up[0] * L0, by = y - up[1] * L0, tx = x + up[0] * L1, ty = y + up[1] * L1;
  line(bx, by, tx, ty, 10 * s, c7zK_tone('#2a1c12', dim)); line(bx, by, tx, ty, 6.5 * s, c7zK_tone('#5a3e24', dim));
  X.save(); X.translate(tx, ty); X.rotate(lean); P([[0, -46 * s], [12 * s, -4 * s], [0, 14 * s], [-12 * s, -4 * s]]); X.fillStyle = c7zK_tone('#8a8a9c', dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c7zK_tone(C7ZK_IRON_INK, dim); X.stroke(); X.restore();
  return [tx, ty - 46 * s];
}
// an armoured Titan: o = god() options (t, x, y, s, flip, L, R, walk, look, tilt, lookUp, brow, mouth, eyes, dim) + spear {lean, len}, shield (true)
function c7zK_ironTitan(key, o) {
  const d = C7ZK_WAR[key], s = o.s * d.k, seed = 40 + d.i, dim = o.dim || 0, tun = TITANS[d.i].robe, oo = { ...o, s, seed };
  const geo = c7zK_geo(oo, seed);
  const g = TITAN(d.i, { beardLow: 1, ...oo, robe: undefined, tunic: tun, belt: undefined, spear: undefined, shield: undefined });
  c7zK_armour(geo, tun, '#e0b48c', dim);
  c7zK_helmet(o.t, g.head, g.R, s, d, o.flip, o.tilt, dim);
  const [lh, rh] = [geo.arms[0].H, geo.arms[1].H];
  if (o.spear !== false) { const sp = o.spear || {}; g.tip = c7zK_spear(rh[0], rh[1], s, dim, sp.lean || 0, sp.len || 1); const sk = c7zK_tone('#e0b48c', dim);
    circ(rh[0], rh[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(rh[0] - 9 * s, rh[1] - 4 * s, rh[0] + 9 * s, rh[1] - 4 * s, 2.5 * s, shade(sk, 0.55)); }   // the fist round the shaft
  if (o.shield !== false) c7zK_shield(lh[0] - 6 * s, lh[1] - 10 * s, s, d, dim, o.flip ? 0.12 : -0.12);
  g.hands = [lh, rh]; g.key = key;
  return g;
}
// Kronos at war: KRONOS (slate robe, dark crown, no helmet) with an iron cuirass and pauldrons over the robe; o as god()
function c7zK_warKronos(o) {
  const seed = 11, geo = c7zK_geo({ ...o, seed }, seed), g = KRONOS({ crown: 'dark', beardLow: 1, ...o, seed });
  c7zK_armour(geo, '#4a5060', '#c9a27e', o.dim || 0, { robe: true });
  return g;
}
function c7zK_wings(x, sy, s, spread, flap, flip) {
  const f = flip ? -1 : 1; X.save(); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const L = (130 + 120 * spread) * s;
    X.save(); X.translate(x + k * 22 * s, sy + 18 * s); X.rotate(-k * (0.62 - 0.5 * spread + flap * 0.4)); X.scale(k, 1);
    P([[0, 0], [L * 0.35, -L * 0.42], [L * 0.75, -L * 0.62], [L, -L * 0.58], [L * 0.86, -L * 0.36], [L * 0.94, -L * 0.24], [L * 0.7, -L * 0.1], [L * 0.76, L * 0.02], [L * 0.45, L * 0.06], [L * 0.2, L * 0.16]]);
    X.fillStyle = '#f6e9b8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#b8963a'; X.stroke();
    for (const u of [0.45, 0.65, 0.82]) line(L * u * 0.6, -L * u * 0.2, L * u, -L * u * 0.48, 3 * s, '#d8bc6a');
    X.restore(); }
  X.restore();
}
function c7zK_handAt(x, y, a, s, col, u, k) {                                                         // an open hand at an arm's end: palm, four spread fingers, the thumb out to the side
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();                               // one dark silhouette outline round the whole hand
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
