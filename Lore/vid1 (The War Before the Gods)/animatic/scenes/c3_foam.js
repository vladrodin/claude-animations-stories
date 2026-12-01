// c3_foam (sea), script v2.1: "What Kronos cut away, he threw far out into the sea. The waves carried it a long time, and a goddess grew in
// the white foam around it. She drifted near the island of Cythera, then on to Cyprus. When she stepped ashore there, grass sprang up
// under her feet. Because she was born from the foam, called aphros in Greek, she was named Aphrodite. Among gods and humans, her domain
// was romance: the whispers and smiles of young girls, playful tricks, and sweet delight. Eros joined her at once, and Desire followed.
// The god of love finally had company."
// Round 2 (27 Nov), rebuilt on the v2.1 block after the owner's notes (plain -> fill the frame; more life, faces, sounds, interaction).
// Lore: what was cut is never drawn and nothing is seen in his hand or in the air: only his arm's follow-through and a small far splash.
// Views: throw (wide from behind Kronos on the dark headland: wind-up, the throw, a far splash, gulls lift; he turns his cold face away
// and walks off) | tide (wide time-lapse: he hurries off, the sun climbs and sinks, a night of stars, a new golden dawn; the foam is carried
// in and spreads into a shining ring) | rise (medium: the ring swells and glows, she rises out of it, hair streaming water, eyes open; tag)
// | drift (wide glide right on her foam: a dolphin arcs beside her twice, Cythera slides past (tag), Cyprus slides in (card)) | ashore
// (medium: the foam sets her down, she steps off, robe dripping, looks up the beach; + beat step: insert on her bare feet, grass and
// flowers spring in each print) | foam_born (medium: she turns back to the shining foam, lifts her hand, the foam's sparkle rises to it) |
// name (insert: waves breaking on the beach, stone tag; + beat walk: she walks up the beach, flowers open in a wave, butterflies lift)
// | share (medium: two girls whisper under the myrtle, see her, bow shyly; she smiles and nods) | smiles (close-up: one hides a smile,
// nudges the other, who covers her laugh) | eros (medium: the gold glow circles her and comes to her hand; the rose glow follows; tag)
// | company (pull out to the wide: she walks on with the two glows, stops, deadpan blink on "company", a small warm smile).
// Layout (as c4_first): 1 word times read once, 2 the world as pure functions of t shared by every view, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c3f_t = null;
function c3f_T() {
  if (c3f_t) return c3f_t;
  const sh = TL.shots.find(s => s.id === 'c3_foam'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, kronos: w('Kronos cut'), cutaway: w('cut away'), threw: w('threw'), far: w('far out'), sea: w('the sea'),
    waves: w('The waves'), carried: w('carried it'), along: w('a long time'), time: w('time and'), goddess: w('a goddess'), grew: w('grew'),
    white: w('white foam'), around: w('around it'), drifted: w('She drifted'), island: w('island of'), cythera: w('Cythera'), then: w('then on to'),
    cyprus: w('Cyprus'), when: w('When she stepped'), stepped: w('stepped'), ashore: w('ashore'), there: w('there'), grass: w('grass sprang'),
    sprang: w('sprang'), under: w('under her feet'), feet: w('feet'), because: w('Because'), born: w('born from'), foam2: w('the foam called'),
    aphros: w('aphros'), greek: w('Greek'), named: w('named'), aphrodite: w('Aphrodite'), among: w('Among gods'), humans: w('humans'),
    domain: w('her domain'), romance: w('romance'), whispers: w('whispers'), smiles: w('smiles'), young: w('young girls'), playful: w('playful'),
    tricks: w('tricks'), sweet: w('sweet delight'), delight: w('delight'), eros: w('Eros joined'), joined: w('joined'), once: w('at once'),
    desire: w('Desire'), followed: w('followed'), love: w('The god of love'), finally: w('finally'), company: w('company') };
  T.v = {}; for (const v of sh.views) T.v[v.v] = v.t;
  T.b_step = view('ashore').beats.find(b => b.v === 'step').t; T.b_walk = view('name').beats.find(b => b.v === 'walk').t;
  // Kronos: head up on "Kronos", wind-up on "cut away", the throw on "threw", the far splash on "far out", turns away on "the sea"
  T.lift = T.kronos + 0.1; T.wind0 = T.cutaway + 0.06; T.throw = T.threw + 0.02; T.splash = T.far + 0.12; T.gulls = T.splash + 0.2;
  T.lower = T.throw + 0.78; T.turn0 = T.sea + 0.1; T.kWalk = T.turn0 + 0.24;
  // the time-lapse ("The waves carried it a long time"), ending just before the rise view
  T.lapse0 = T.waves + 0.06; T.lapse1 = T.v.rise - 0.1;
  // she rises: the ring swells and glows, her head breaks the water on "goddess", eyes open on "grew"
  T.swell = T.v.rise + 0.03; T.rise0 = T.goddess + 0.12; T.rise1 = T.rise0 + 0.95; T.open = T.grew + 0.12; T.arms = T.grew + 0.34;
  T.tagA0 = T.grew + 0.44; T.tagA1 = T.v.drift - 0.08;
  // the drift: two dolphin arcs, Cythera passes (tag), Cyprus slides in (card)
  T.drift0 = T.v.drift + 0.04; T.drift1 = T.v.ashore + 0.02; T.dol1 = T.drifted + 0.3; T.dol2 = T.cythera + 0.5;
  T.tagC0 = T.cythera + 0.06; T.tagC1 = T.tagC0 + 1.5; T.shore0 = T.cythera - 0.4; T.shore1 = T.v.ashore - 0.2;
  T.cardY0 = T.cyprus + 0.14; T.cardY1 = T.cardY0 + 1.7;
  // ashore: the foam sets her down, two steps off it onto the wet sand on "stepped ashore"; she looks up the beach on "there"
  T.push0 = T.v.ashore; T.stepA = T.stepped + 0.1; T.up = T.there + 0.05;
  // foam_born: turns back to the sea on "Because", hand up on "born from", the sparkle reaches it on "aphros", hand to heart on "Greek"
  T.turnSea = T.because + 0.08; T.hand = T.born + 0.08; T.spark = T.foam2 + 0.1; T.heart = T.greek + 0.02; T.turnBack = T.named - 0.3;
  // name: the stone tag lands on "Aphrodite"
  T.card0 = T.aphrodite + 0.02; T.card1 = T.card0 + 2.05;
  T.walk0 = T.b_walk + 0.12;
  // share / smiles: whisper, they see her, she nods, they bow shyly; one hides a smile, the nudge on "tricks", the laugh
  T.see = T.smiles - 0.22; T.nod = T.smiles + 0.04; T.bow = T.smiles + 0.3; T.peek = T.young + 0.12;
  T.hide = T.v.smiles + 0.05; T.nudge = T.tricks + 0.06; T.laugh = T.nudge + 0.14; T.dream = T.sweet + 0.06;
  // eros: the gold glow arrives and circles her on "joined her", comes to her raised hand; the rose glow on "Desire"
  T.e0 = T.eros + 0.02; T.e1 = T.joined + 0.1; T.e2 = T.e1 + 0.72; T.turnE = T.joined + 0.16; T.palm = T.once + 0.06;
  T.d0 = T.desire + 0.02; T.d1 = T.followed + 0.38; T.tagD0 = T.desire + 0.1; T.tagD1 = T.tagD0 + 1.55; T.nodD = T.followed + 0.2;
  // company: they walk on; she stops and blinks, deadpan, on "company"; a small warm smile after
  T.go = T.v.company + 0.22; T.stop = T.finally + 0.3; T.dead = T.company - 0.05; T.blink = T.company + 0.1; T.warmSmile = T.blink + 0.32;
  return (c3f_t = T);
}

// ---------- 2. the world ----------
const C3F_SPL = { x: 990, y: 616 };                                 // the far splash (in the sea's own layer, 0.5)
const C3F_K = { x: 214, s: 0.42 };                                  // Kronos on the headland (0.9x a Titan, small, far)
const C3F_S0 = 0.46, C3F_S = 0.54, C3F_X0 = 1150, C3F_D = 34;      // Aphrodite far out / on the beach; her steps start at x 1150, 34 px each
const C3F_REACH = { x: 1105, y: 926 };                              // where the drift sets her down, ankle-deep in the surf
const C3F_GS = 0.19, C3F_GIRLS = [{ x: 1760, y: 862, robe: '#d8a85a', hair: '#3b2a20' }, { x: 1804, y: 860, robe: '#ecdfc2', hair: '#7a5a2a' }];
const C3F_SKIN = '#f2cfb4', C3F_HAIR = '#e8c060';
const C3F_LAPSE = 34;                                               // seconds of the world's time the time-lapse adds
const c3f_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// a value through keys [[t, v, blend?], ...] (eased, as poseAt); the last key at or before t for words ('open', 'smile')
function c3f_key(t, seq, bl = 0.3) { let a = seq[0][1], b = a, u = 1; for (let i = 0; i < seq.length; i++) if (t >= seq[i][0]) { a = i ? seq[i - 1][1] : seq[i][1]; b = seq[i][1]; u = ease((t - seq[i][0]) / (seq[i][2] ?? bl)); } return lerp(a, b, u); }
function c3f_pick(t, seq) { let v = seq[0][1]; for (const [k, x] of seq) if (t >= k) v = x; return v; }
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c3f_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }

// the time-lapse: the world's clock runs fast (waves, clouds, gulls, his walk) and the light goes round a day, a night and a new dawn
function c3f_lapseU(t) { const T = c3f_T(); return clamp((t - T.lapse0) / (T.lapse1 - T.lapse0)); }
function c3f_tau(t) { return t + C3F_LAPSE * ease(c3f_lapseU(t)); }
function c3f_light(t) {
  const u = c3f_lapseU(t), bump = (a, b) => Math.max(0, Math.sin(Math.PI * clamp((u - a) / (b - a))));
  if (u <= 0) return { sun: 0.15, sunX: 1500, dusk: 0.12, warm: 0, night: 0 };
  if (u >= 1) return { sun: 0.42, sunX: 1500, dusk: 0, warm: 1, night: 0 };
  const a = clamp(u / 0.44), b = clamp((u - 0.6) / 0.4);
  const sp = u < 0.53 ? { x: lerp(1500, 260, a), h: 0.15 + 0.8 * Math.sin(Math.PI * a) - 0.45 * a } : { x: 1500, h: lerp(-0.25, 0.42, easeOut(b)) };
  return { sun: sp.h, sunX: sp.x, night: bump(0.36, 0.72), dusk: 0.12 * (1 - u) + 0.7 * bump(0.26, 0.5) + 0.45 * bump(0.6, 0.86), warm: Math.max(0.6 * bump(0, 0.36), ease((u - 0.72) / 0.28)) };
}
// Cyprus slides in from the right through the drift; Cythera slides past
function c3f_shore(t) { const T = c3f_T(); return ease((t - T.shore0) / (T.shore1 - T.shore0)); }
function c3f_islandX(t) { const T = c3f_T(); return lerp(1760, 420, ease((t - T.drift0 + 0.2) / (T.drift1 - T.drift0 + 0.4))); }

// ----- Kronos: seen from behind on the headland; the throw; then he turns his cold face away and walks off left -----
function c3f_kState(t) {
  const T = c3f_T(), rest = [0.14, 0.95], cock = [0.6, -0.8], rel = [0.2, -0.5], thru = [-0.6, 0.6];
  if (t < T.turn0 + 0.11) {
    let R = rest, behind = false, twist = 0;
    if (t >= T.wind0) { const u = ease((t - T.wind0) / 0.42); R = c3f_mix(rest, cock, u); R[1] -= Math.sin(u * Math.PI) * 0.2; twist = 0.8 * u; }
    if (t >= T.throw - 0.02) { const d = t - T.throw + 0.02; behind = d > 0.05;
      R = d < 0.09 ? c3f_mix(cock, rel, easeOut(d / 0.09)) : d < 0.34 ? c3f_mix(rel, thru, ease((d - 0.09) / 0.25)) : thru; twist = d < 0.09 ? lerp(0.8, -1, d / 0.09) : lerp(-1, -0.4, ease((d - 0.09) / 0.6)); }
    if (t >= T.lower) { const u = ease((t - T.lower) / 0.45); R = c3f_mix(thru, rest, u); twist = lerp(-0.4, 0, u); behind = u < 0.6; }
    const tense = t > T.wind0 + 0.42 && t < T.throw ? Math.sin(t * 60) * 0.012 : 0;                                    // the cocked arm trembles
    return { mode: 'back', x: C3F_K.x, R: [R[0] + tense, R[1] + tense], behind, twist, lift: ease((t - T.lift) / 0.35) - 0.4 * ease((t - T.lower) / 0.4), sq: 1 - ease((t - T.turn0) / 0.11) };
  }
  const tw = c3f_tau(t), x = C3F_K.x - 104 * Math.max(0, tw - T.kWalk);
  return { mode: x < -140 ? 'gone' : 'front', x, tw, walk: tw > T.kWalk ? 2.2 : 0, sq: ease((t - T.turn0 - 0.11) / 0.11) };
}
// the sickle in a lowered fist (grip at x, y): the handle's end near the ground, the blade arcing out (mirrored = curving to screen left)
function c3f_sickleHang(x, y, s, mir, dim = 0) {
  X.save(); X.translate(x, y); if (mir) X.scale(-1, 1); SICKLE(0, 0, s, 0.2, { glint: 0 }); X.restore();
  circ(x, y, 17 * s * 0.8); X.fillStyle = mixHex('#c9a27e', '#0b0b14', dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = shade(mixHex('#c9a27e', '#0b0b14', dim), 0.55); X.stroke();
}
// Kronos from behind: slate robe tugged by the sea wind, black hair (no face), ears; L hangs with the sickle, R throws
function c3f_kBack(t, x, y, s, k) {
  const tt = twos(t), robe = '#4a5060', ol = shade(robe, 0.5), skin = '#c9a27e', hair = '#16141a', tw = k.twist || 0;
  const br = Math.sin(tt * 2.4 + 11) * 3 * s, shY = y - 290 * s + br * 0.5, hipY = y - 150 * s, hw = 66 * s, R = 58 * s;
  const headX = x + tw * 5 * s, headY = shY - 72 * s + br - k.lift * 6 * s, flap = (Math.sin(tt * 7) * 0.5 + 0.8) * 9 * s;
  X.save(); X.translate(x, 0); X.scale(Math.max(0.02, k.sq), 1); X.translate(-x, 0); X.lineCap = 'round'; X.lineJoin = 'round';
  ell(x, y + 4, 80 * s, 12 * s); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill();
  const arm = (side, p) => { const L = 150 * s, sx = x + side * 58 * s + tw * 6 * s, sy = shY + 12 * s; let tx = sx + side * p[0] * L, ty = sy + p[1] * L;
    const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy); if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
    const m = Math.min(dd, L * 0.98) / 2, mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
    const ex = mx + side * nx * h * 0.9, ey = my + side * ny * h * 0.9 + 4;
    line(sx, sy, ex, ey, 30 * s, shade(robe, 0.9)); line(ex, ey, tx, ty, 26 * s, shade(robe, 0.9)); circ(tx, ty, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); return [tx, ty]; };
  const Lp = [0.2, 0.92], hl = [x - 58 * s + tw * 6 * s + 0.2 * 150 * s * -1, shY + 12 * s + 0.92 * 150 * s];
  if (k.behind) arm(1, k.R);                                                                                   // swung through in front of him: hidden by his back
  for (const kk of [-1, 1]) { ell(x + kk * 26 * s, y - 2 * s, 20 * s, 10 * s); X.fillStyle = '#2a2a30'; X.fill(); }   // heels under the hem
  P([[x - hw + tw * 6 * s, shY - 6 * s], [x + hw + tw * 6 * s, shY - 6 * s], [x + hw * 1.42 - flap * 0.4, y - 20 * s], [x - hw * 1.45 - flap, y - 20 * s]]); X.fillStyle = robe; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = ol; X.stroke();
  line(x + tw * 5 * s, shY + 18 * s, x - flap * 0.5, y - 30 * s, 4 * s, shade(robe, 0.78)); line(x - 34 * s, shY + 70 * s, x - 46 * s - flap * 0.8, y - 30 * s, 3 * s, shade(robe, 0.8));   // back seam and a fold
  rr(x - hw * 1.04, hipY - 64 * s, hw * 2.08, 16 * s, 6 * s); X.fillStyle = '#2a2e38'; X.fill();
  const hL = arm(-1, Lp);
  if (!k.behind) arm(1, k.R);
  rr(headX - 16 * s, shY - 30 * s, 32 * s, 30 * s, 8 * s); X.fillStyle = skin; X.fill();                    // neck
  for (const kk of [-1, 1]) { ell(headX + kk * R * 0.98, headY + 6 * s, 9 * s, 14 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }   // ears
  circ(headX, headY, R); X.fillStyle = hair; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = '#000'; X.stroke();   // the back of his head: all hair
  for (let i = 0; i < 3; i++) line(headX - R * 0.5 + i * R * 0.5, headY - R * 0.6, headX - R * 0.6 + i * R * 0.55 - flap * 0.2, headY + R * 0.7, 3 * s, '#2a2830');   // hair strands
  ell(headX, headY + R * 0.95, R * 0.7, R * 0.22); X.fillStyle = hair; X.fill();                            // the hair's edge over the nape
  c3f_sickleHang(hL[0], hL[1], 0.56, true);
  X.restore();
}
function c3f_kDraw(t) {
  const T = c3f_T(), k = c3f_kState(t); if (k.mode === 'gone') return;
  if (k.mode === 'back') { c3f_kBack(t, k.x, SEA_HEAD_Y(k.x), C3F_K.s, k); return; }
  const y = SEA_HEAD_Y(k.x);
  X.save(); X.translate(k.x, 0); X.scale(Math.max(0.02, k.sq), 1); X.translate(-k.x, 0);
  const g = KRONOS({ t: k.tw, x: k.x, y, s: C3F_K.s, flip: true, walk: k.walk, L: [0.3 + 0.25 * Math.sin(k.tw * 2.2 * Math.PI), 0.85], R: [0.18, 0.9], eyes: 'half', brow: 1.1, mouth: 'flat', look: -0.6, tilt: 0.03 });
  const hs = g.hands[0][0] < g.hands[1][0] ? g.hands[0] : g.hands[1]; c3f_sickleHang(hs[0], hs[1], 0.56, true);   // in his leading (screen-left) hand, the blade forward
  X.restore();
}

// ----- the far splash, the gulls on the water (both in the sea's layer, 0.5) -----
function c3f_splash(t) {
  const T = c3f_T(), d = t - T.splash; if (d < 0 || d > 3.4) return; const { x, y } = C3F_SPL;
  layer(0.5, () => {
    for (let k = 0; k < 3; k++) { const dd = d - k * 0.35; if (dd < 0) continue; const rx = 8 + dd * 44, a = clamp(1 - dd / 2.6) * 0.85;   // rings
      X.save(); X.globalAlpha = a; X.strokeStyle = '#f4f8fc'; X.lineWidth = 2; X.beginPath(); X.ellipse(x, y + 2, rx, rx * 0.16, 0, 0, Math.PI * 2); X.stroke(); X.restore(); }
    const hgt = 46 * Math.sin(Math.PI * clamp(d / 0.9)) * (d < 0.9 ? 1 : 0);                                   // the column rises and falls back
    if (hgt > 1) { P([[x - 7, y + 2], [x - 3, y - hgt], [x + 1, y - hgt * 1.08], [x + 4, y - hgt * 0.9], [x + 8, y + 2]]); X.fillStyle = 'rgba(248,251,255,.95)'; X.fill(); }
    for (let k = 0; k < 12; k++) { const a = -Math.PI / 2 + (rnd(k * 2.3) - 0.5) * 1.7, v = 40 + 50 * rnd(k * 4.1), px = x + Math.cos(a) * v * d, py = y + Math.sin(a) * v * d + 90 * d * d;   // drops
      if (py > y + 3 || d > 1.3) continue; circ(px, py, 2.2 - d); X.fillStyle = 'rgba(250,252,255,.95)'; X.fill(); }
    if (d < 0.8) { ell(x, y + 3, 14 + d * 16, 4); X.fillStyle = `rgba(255,255,255,${0.85 * (1 - d / 0.8)})`; X.fill(); } });
}
const C3F_GULLS = [[880, 628, 1], [930, 634, 1], [1040, 626, 1], [1090, 636, -1], [1150, 629, 1], [1190, 640, 1], [840, 642, -1]];
function c3f_gulls(t) {
  const T = c3f_T(), tw = c3f_tau(t), tt = twos(tw); if (t > T.v.rise) return;
  layer(0.5, () => C3F_GULLS.forEach(([gx, gy, dir], i) => {
    const d = tw - (T.gulls + i * 0.06);
    if (d < 0) { const y = gy + Math.sin(tt * 2.2 + i) * 1.4;                                                    // bobbing on the water
      ell(gx, y, 9, 4.2); X.fillStyle = '#f6f6f2'; X.fill(); ell(gx - dir * 2, y - 1.5, 6.5, 2.6); X.fillStyle = '#9aa0a8'; X.fill();
      circ(gx + dir * 7, y - 4, 3.2); X.fillStyle = '#f6f6f2'; X.fill(); line(gx + dir * 9.5, y - 4, gx + dir * 12.5, y - 3.6, 1.6, '#e8b040'); return; }
    if (d > 4) return;
    const x = gx + dir * 30 * d + 50 * d * d * (i % 2 ? 1 : 0.6), y = gy - 4 - 70 * d + 6 * Math.sin(d * 9), f = Math.sin(tt * 15 + i) * 7, sc = 1 - 0.15 * d;   // lifting off, flapping
    X.strokeStyle = '#f2f2ee'; X.lineWidth = 2.6 * sc; X.beginPath(); X.moveTo(x - 11 * sc, y - f); X.quadraticCurveTo(x - 5 * sc, y - 4, x, y); X.quadraticCurveTo(x + 5 * sc, y - 4, x + 11 * sc, y - f); X.stroke();
    ell(x, y + 1, 4 * sc, 2.4 * sc); X.fillStyle = '#f6f6f2'; X.fill();
    if (d < 0.25) for (let j = 0; j < 4; j++) { circ(gx + (j - 1.5) * 4, gy - d * 30 - j * 2, 1.4); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); } }));   // water shaken off
}

// ----- the foam: born where the splash was, carried in through the time-lapse to FOAM, spreading into a shining ring -----
function c3f_foamState(t) {
  const T = c3f_T(), u = ease(c3f_lapseU(t)), born = clamp((t - T.splash - 0.55) / 0.8);
  const x = lerp(C3F_SPL.x, FOAM.x, u), y = lerp(C3F_SPL.y + 2, FOAM.y + 6, u);
  let fa = lerp(0.1 * born, 0.6, u);
  fa += 0.12 * ease((t - T.swell) / 0.35) + 0.22 * ease((t - T.white) / 0.7) - 0.55 * ease((t - T.drift0 - 0.2) / 2.6);
  const glow = clamp((t - T.lapse0) / 2) * 0.35 + 0.65 * ease((t - T.swell) / 0.3) * (1 - 0.7 * ease((t - T.rise1) / 0.6)) - 0.3 * ease((t - T.drift0) / 1.5);
  return { x, y, fa: Math.max(0, fa), glow: Math.max(0, glow) };
}
function c3f_foamAt(t, cx, cy, fa, front = false, n = 40, seed = 0) {            // white bits on an ellipse; front = only its near half
  if (fa <= 0.005) return; const tt = twos(t);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + tt * 0.2, r = (80 + 160 * rnd(i + seed)) * fa, y = cy + Math.sin(a) * r * 0.35; if (front && Math.sin(a) < 0.15) continue;
    ell(cx + Math.cos(a) * r * 1.6, y, 30 * fa + 6, 10 * fa + 3); X.fillStyle = `rgba(255,255,255,${0.6 + 0.3 * Math.sin(tt * 3 + i)})`; X.fill(); }
}
function c3f_glints(t, cx, cy, w, h, n, a = 1, seed = 1) {                        // star glints that wink on twos (the foam shining)
  if (a <= 0.01) return; const tt = twos(t);
  for (let k = 0; k < n; k++) { const ph = (tt * (0.8 + rnd(k + seed)) + rnd(k * 3 + seed)) % 1, s = Math.sin(ph * Math.PI) * 12 * a; if (s < 1) continue;
    const x = cx + (rnd(k * 7 + seed) - 0.5) * w, y = cy + (rnd(k * 11 + seed) - 0.5) * h; X.save(); X.globalAlpha = 0.9; X.fillStyle = '#fffbe8';
    P([[x, y - s], [x + s * 0.25, y - s * 0.25], [x + s, y], [x + s * 0.25, y + s * 0.25], [x, y + s], [x - s * 0.25, y + s * 0.25], [x - s, y], [x - s * 0.25, y - s * 0.25]]); X.fill(); X.restore(); }
}
function c3f_soft(x, y, r, col, a) { if (a <= 0.01) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, col + a + ')'); g.addColorStop(1, col + '0)'); X.fillStyle = g; X.beginPath(); X.ellipse(x, y, r, r * 0.42, 0, 0, Math.PI * 2); X.fill(); }
function c3f_drawFoam(t, front) {
  const T = c3f_T(), f = c3f_foamState(t), tw = c3f_tau(t);
  const draw = () => { if (!front) c3f_soft(f.x, f.y, 330 * Math.max(f.fa, 0.2), 'rgba(255,246,226,', 0.55 * f.glow);
    c3f_foamAt(tw, f.x, f.y, f.fa, front, 40);
    if (!front) c3f_glints(t, f.x, f.y, 520 * f.fa, 90 * f.fa, 16, clamp(f.glow * 1.4) * clamp(f.fa * 4), 3); };
  if (t < T.v.rise) layer(0.5, draw); else draw();
}
// ripples running out from her as she rises (on "white foam")
function c3f_ripples(t) { const T = c3f_T(); for (let k = 0; k < 3; k++) { const d = t - T.rise0 - k * 0.42; if (d < 0 || d > 2.4) continue; const rx = 40 + d * 150;
  X.save(); X.globalAlpha = 0.7 * (1 - d / 2.4); X.strokeStyle = '#fbfdff'; X.lineWidth = 3; X.beginPath(); X.ellipse(FOAM.x, FOAM.y + 12, rx, rx * 0.17, 0, 0, Math.PI * 2); X.stroke(); X.restore(); } }

// ----- Aphrodite -----
// her steps: segments [t0, t1, p0, p1] of the step count p (one step per unit; body x = C3F_X0 + p * C3F_D)
let c3f_stepsC = null;
function c3f_steps() {
  if (c3f_stepsC) return c3f_stepsC; const T = c3f_T(), S = [];
  S.push([T.stepA, T.stepA + 0.3, 0, 1], [T.stepA + 0.34, T.stepA + 0.64, 1, 2]);                          // off the foam onto the wet sand
  S.push([T.b_step + 0.02, T.b_step + 0.37, 2, 3], [T.under - 0.1, T.under + 0.25, 3, 4]);                 // the insert: one print, then the next
  for (let k = 0; k < 6; k++) { const a = T.walk0 + k * 0.47; S.push([a, a + 0.4, 4 + k, 5 + k]); }         // up the beach (beat walk)
  for (let k = 0; k < 3; k++) { const a = T.v.share + 0.04 + k * 0.72; S.push([a, a + 0.55, 10 + k, 11 + k]); }   // past the girls, slower
  for (let k = 0; k < 2; k++) { const a = T.go + k * 0.5; S.push([a, a + 0.42, 13 + k, 14 + k]); }          // on with the glows
  return (c3f_stepsC = S);
}
function c3f_p(t) { let p = 0; for (const [a, b, p0, p1] of c3f_steps()) { if (t >= b) { p = p1; continue; } if (t > a) p = lerp(p0, p1, ease((t - a) / (b - a))); break; } return p; }
const c3f_bodyX = p => C3F_X0 + p * C3F_D;
// where each foot is (relative to the body) at step count p, and how high it is lifted (0..1)
function c3f_gait(p) {
  const n = Math.floor(p + 1e-6), u = p - n, mv = ((n % 2) + 2) % 2, d = C3F_D, out = [];
  for (let k = 0; k < 2; k++) { let fx, lift = 0;
    if (u > 1e-6 && k === mv) { fx = lerp(n - 0.5, n + 1.5, ease(u)); lift = Math.sin(Math.PI * u); }
    else fx = k === (((n - 1) % 2) + 2) % 2 ? n + 0.5 : n - 0.5;
    out.push({ dx: fx * d - p * d, lift }); }
  return out;
}
// every footprint that lands on dry sand (step 3 on): grass and flowers spring up in it
let c3f_printsC = null;
function c3f_prints() { if (c3f_printsC) return c3f_printsC; const out = [];
  for (const [, b, , p1] of c3f_steps()) { if (p1 < 3) continue; const foot = ((p1 - 1) % 2 + 2) % 2;
    out.push({ t: b, x: C3F_X0 + (p1 + 0.5) * C3F_D + ((foot ? 9 : -9) + 6) * C3F_S, k: p1 }); }
  return (c3f_printsC = out);
}
function c3f_aph(t) {
  const T = c3f_T(), a = { s: C3F_S, p: c3f_p(t) };
  if (t < T.drift0) { a.x = FOAM.x; a.y = FOAM.y + 12; a.s = C3F_S0; }
  else if (t < T.push0) { const u = ease((t - T.drift0) / (T.drift1 - T.drift0)); a.x = lerp(FOAM.x, C3F_REACH.x, u); a.y = lerp(FOAM.y + 12, C3F_REACH.y, Math.pow(u, 1.25)); a.s = lerp(C3F_S0, C3F_S, u); }
  else if (t < T.stepA) { const u = ease((t - T.push0) / (T.stepA - T.push0)); a.x = lerp(C3F_REACH.x, C3F_X0, u); a.y = lerp(C3F_REACH.y, SEA_SHORE_Y(C3F_X0), u); }
  else { a.x = c3f_bodyX(a.p); a.y = SEA_SHORE_Y(a.x); }
  a.rise = clamp((t - T.rise0) / (T.rise1 - T.rise0)); a.riseE = easeOut(a.rise);
  a.onFoam = t < T.stepA + 0.15;
  a.stepping = a.p % 1 > 1e-6 ? 1 : 0;
  // facing: back to the sea in foam_born, to the glows in eros; a quick squash on each turn
  const turns = [[T.turnSea, true], [T.turnBack, false], [T.turnE, true], [T.go - 0.12, false], [T.dead, false]];
  a.flip = c3f_pick(t, [[0, false], ...turns]); let sq = 1; for (const [k] of turns) if (t > k && t < k + 0.14) sq = 0.8 + 0.2 * ease((t - k) / 0.14); a.sq = sq;
  // arms (L = screen left, R = screen right)
  const rest = [0.12, 0.95], chest = [-0.32, 0.2], open = [0.55, 0.42], low = [0.3, 0.8], swing = a.stepping ? Math.sin(a.p * Math.PI) * 0.12 : 0;
  a.L = poseAt(t, [[0, chest], [T.arms, open], [T.around + 0.25, low], [T.drift0 + 0.3, [0.42, 0.66]], [T.push0 + 0.1, [0.25, 0.85]], [T.stepA + 0.7, rest],
    [T.hand, [0.86, -0.12]], [T.heart, chest], [T.turnBack + 0.1, rest], [T.romance, chest], [T.v.share, rest], [T.palm, [0.72, -0.28]], [T.nodD + 0.25, [0.4, 0.5]], [T.go, rest]], 0.38);
  a.R = poseAt(t, [[0, chest], [T.arms, open], [T.around + 0.25, low], [T.drift0 + 0.3, [0.3, 0.78]], [T.stepA + 0.7, rest], [T.humans, [0.7, 0.35]], [T.romance, chest], [T.v.share, rest],
    [T.nod, [0.5, 0.55]], [T.nod + 0.7, rest], [T.go, rest]], 0.38);
  if (swing && t > T.stepA + 0.7) { a.L = [a.L[0], a.L[1] - swing * 0.5]; a.R = [a.R[0] + swing, a.R[1]]; }
  // face
  a.eyes = c3f_pick(t, [[0, 'closed'], [T.open, 'half'], [T.open + 0.14, 'open'], [T.dol1 + 0.15, 'big'], [T.dol1 + 0.85, 'open'], [T.hand + 0.4, 'half'], [T.heart, 'open'],
    [T.humans, 'big'], [T.humans + 0.7, 'open'], [T.e0 + 0.15, 'big'], [T.palm + 0.5, 'open'], [T.dead, 'half'], [T.blink, 'closed'], [T.blink + 0.22, 'half'], [T.warmSmile + 0.1, 'open']]);
  a.blinkOff = t < T.open + 0.5 || (t > T.dead - 0.4 && t < T.warmSmile + 0.3);
  a.mouth = c3f_pick(t, [[0, 'flat'], [T.arms - 0.1, 'smile'], [T.dead, 'flat'], [T.warmSmile, 'smile']]);
  a.tilt = c3f_key(t, [[0, 0.16], [T.open - 0.1, -0.1, 0.35], [T.open + 0.55, 0], [T.hand + 0.3, 0.08], [T.heart + 0.2, 0], [T.nod, 0.17, 0.16], [T.nod + 0.2, 0, 0.25], [T.nodD, 0.14, 0.16], [T.nodD + 0.2, 0, 0.25]]);
  a.look = c3f_key(t, [[0, 0], [T.around, 0.6], [T.dol1 + 0.1, -0.7, 0.2], [T.dol1 + 0.9, 0.7], [T.cythera, -0.5], [T.cythera + 0.8, 0.8], [T.up, 1], [T.turnSea, -0.8, 0.2], [T.heart, -0.4],
    [T.turnBack, 0.7], [T.v.share, 0.9], [T.e0, -0.6, 0.25], [T.d0 + 0.1, -1], [T.go, 0.8], [T.dead, 0, 0.2]]);
  a.lookUp = c3f_key(t, [[0, 0], [T.open - 0.05, 0.55, 0.25], [T.open + 0.6, 0.1], [T.dol1 + 0.1, -0.7, 0.2], [T.dol1 + 0.9, 0], [T.stepped, -0.6], [T.up, 0.45], [T.b_step, 0],
    [T.turnSea, -0.35], [T.hand + 0.4, -0.15], [T.humans - 0.2, -0.45], [T.humans + 0.3, 0.5], [T.romance, 0], [T.v.share, -0.4], [T.e0, 0.35], [T.palm, 0.1], [T.d0 + 0.1, 0.2], [T.go, 0], [T.dead, 0]]);
  a.wet = 1 - ease((t - T.turnSea) / 1.8);
  return a;
}
// her bare feet (and ankles) at the gait, drawn before the figure so the robe's hem overlaps them
function c3f_ankles(t, a, x, y, s) {
  const g = c3f_gait(a.p), sk = C3F_SKIN, ol = shade(sk, 0.62);
  ell(x, y + 4, 70 * s, 11 * s); X.fillStyle = 'rgba(0,0,0,.18)'; X.fill();
  g.forEach((f, k) => { const fx = x + f.dx + (k ? 9 : -9) * s, fy = y - f.lift * 12 * s - (k ? 0 : 2 * s);
    if (f.lift < 0.1) { ell(fx + 7 * s, y + 3 * s, 25 * s, 9 * s); X.fillStyle = 'rgba(112,92,58,.32)'; X.fill(); }           // her wet foot darkens the sand
    line(fx - 2 * s, y - 34 * s, fx, fy - 5 * s, 13 * s, ol); line(fx - 2 * s, y - 34 * s, fx, fy - 5 * s, 10 * s, sk); });   // the ankle, up under the hem
}
function c3f_footTops(t, a, x, y, s) {
  const g = c3f_gait(a.p), sk = C3F_SKIN, ol = shade(sk, 0.62);
  g.forEach((f, k) => { const fx = x + f.dx + (k ? 9 : -9) * s, fy = y - f.lift * 12 * s - (k ? 0 : 2 * s);
    X.lineWidth = 1.5 * s; X.strokeStyle = ol;
    for (let i = 0; i < 4; i++) { circ(fx + 21 * s + i * 1.4 * s, fy - 5 * s + i * 3.1 * s, (4.4 - i * 0.6) * s); X.fillStyle = sk; X.fill(); X.stroke(); }   // four toes peeking out in front
    ell(fx + 6 * s, fy, 19 * s, 8.5 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 2.2 * s; X.strokeStyle = ol; X.stroke();    // the bare foot, toes forward (right)
    line(fx + 1 * s, fy - 3 * s, fx + 10 * s, fy - 4 * s, 1.4 * s, shade(sk, 0.82));                                          // the instep
    if (a.wet > 0.05) { circ(fx + 22 * s, fy + 6 * s, 1.6 * s); X.fillStyle = `rgba(200,232,255,${0.9 * a.wet})`; X.fill(); } });   // a drop at the toes
}
// her robe's hem: a soft scalloped edge with a darker band and two folds, just above the ankles (god() leaves a flat bottom)
function c3f_hem(x, y, s, sway = 0) {
  const robe = '#f0c8cc', hy = y - 22 * s, w0 = 94 * s, w1 = 97 * s, top = hy - 16 * s;
  X.beginPath(); X.moveTo(x - w0, top); X.lineTo(x + w0, top); X.lineTo(x + w1, hy + 1 * s);
  for (let i = 0; i < 4; i++) { const xa = x + w1 - i * 48.5 * s, xb = xa - 48.5 * s; X.quadraticCurveTo((xa + xb) / 2 + sway, hy + 10 * s, xb, hy + (i === 3 ? 1 : 3) * s); }
  X.closePath(); X.fillStyle = shade(robe, 0.9); X.fill();
  X.lineWidth = 2.5 * s; X.strokeStyle = shade(robe, 0.78); X.beginPath(); X.moveTo(x - w0 + 2 * s, top); X.lineTo(x + w0 - 2 * s, top); X.stroke();   // the band's seam
  X.lineWidth = 5 * s; X.strokeStyle = shade(robe, 0.55); X.beginPath(); X.moveTo(x - w0 - 1 * s, top - 4 * s); X.lineTo(x - w1, hy + 1 * s);
  for (let i = 3; i >= 0; i--) { const xb = x + w1 - i * 48.5 * s, xa = xb - 48.5 * s; if (i === 3) X.moveTo(x - w1, hy + 1 * s); X.quadraticCurveTo((xa + xb) / 2 + sway, hy + 10 * s, xb, hy + (i === 0 ? 1 : 3) * s); }
  X.lineTo(x + w0 + 1 * s, top - 4 * s); X.stroke();
  for (const [fx, lx, ln] of [[-26, -32, 74], [22, 28, 62]]) { X.beginPath(); X.moveTo(x + fx * s, hy + 5 * s); X.quadraticCurveTo(x + (fx + lx) / 2 * s - 4 * s, hy - ln * 0.5 * s, x + lx * s, hy - ln * s); X.lineWidth = 3 * s; X.strokeStyle = shade(robe, 0.8); X.stroke(); }   // two folds
}
// her hair streaming back in the drift's wind, behind the figure
function c3f_hairWind(t, a, s, amt) {
  if (amt <= 0) return; const tt = twos(t), hx = a.x + (a.look || 0) * 6 * s, hy = a.y - 362 * s + Math.sin(tt * 2.4 + 81) * 3 * s, dir = a.flip ? 1 : -1;
  for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(hx + dir * 30 * s, hy - 20 * s + i * 22 * s);
    for (let j = 1; j <= 6; j++) X.lineTo(hx + dir * (30 + j * 22 * amt) * s, hy - 20 * s + i * 22 * s + j * 6 * s + Math.sin(tt * 8 + j * 1.1 + i) * 6 * s);
    X.lineWidth = 12 * s; X.strokeStyle = shade(C3F_HAIR, 0.92); X.stroke(); }
}
// water drops from her hair ends and hem while she is wet, and streaks on the hair
function c3f_drips(t, a, g, s) {
  if (a.wet <= 0.02) return; const tt = twos(t), R = g.R, [hx, hy] = g.head;
  X.save(); X.globalAlpha = a.wet;
  for (let i = 0; i < 4; i++) line(hx - R * 0.8 + i * R * 0.5, hy - R * 0.2, hx - R * 0.85 + i * R * 0.5, hy + R * 1.7, 2.4 * s, 'rgba(255,255,255,.55)');   // wet streaks
  for (let k = 0; k < 7; k++) { const per = 0.55 + 0.3 * rnd(k), ph = ((tt + rnd(k * 3) * per) % per) / per;
    const x0 = k < 3 ? hx + (k - 1) * R * 1.0 : a.x + (k - 5) * 34 * s, y0 = k < 3 ? hy + R * 1.9 : a.y - 22 * s, yy = y0 + ph * ph * (k < 3 ? 170 : 26) * s;
    ell(x0, yy, 3 * s, 5 * s); X.fillStyle = 'rgba(200,232,255,.95)'; X.fill(); }
  X.restore();
}
// draw her: o.clipY = the water's line while she rises; returns the figure (head, hands, R)
function c3f_drawAph(t, o = {}) {
  const T = c3f_T(), a = c3f_aph(t); if (a.rise <= 0) return null;
  const s = a.s, sink = (1 - a.riseE) * 430 * s, x = a.x, y = a.y + sink;
  X.save(); X.translate(x, 0); X.scale(a.sq, 1); X.translate(-x, 0);
  if (a.riseE < 1) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + FOAM.y + 14); X.clip(); }
  const wind = t > T.drift0 && t < T.push0 + 0.3 ? 1 : t > T.go ? 0.35 : 0.15;
  c3f_hairWind(t, { ...a, y }, s, wind);
  if (!a.onFoam) c3f_ankles(t, a, x, y, s);
  X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + y - 20 * s); X.clip();
  const g = APHRODITE({ t, x, y, s, flip: a.flip, L: a.L, R: a.R, eyes: a.eyes, blink: a.blinkOff ? false : undefined, look: a.look, lookUp: a.lookUp, tilt: a.tilt, mouth: a.mouth,
    glow: `rgba(255,236,222,${0.3 + 0.25 * (o.glow || 0)})` });
  X.restore();
  if (!a.onFoam) c3f_hem(x, y, s);
  c3f_drips(t, a, g, s);
  if (o.blush) for (const k of [-1, 1]) { const f = a.flip ? -1 : 1; ell(g.head[0] + f * 10 * s + k * 24 * s, g.head[1] + 16 * s, 8 * s, 4.5 * s); X.fillStyle = `rgba(240,120,130,${0.4 * o.blush})`; X.fill(); }
  X.restore();
  if (!a.onFoam) { if (o.mid) o.mid(); X.save(); X.translate(x, 0); X.scale(a.sq, 1); X.translate(-x, 0); c3f_footTops(t, a, x, y, s); X.restore(); }   // the grass of her prints, then her feet in front of it
  g.a = a; return g;
}

// ----- the dolphin: a grey back and fin arcing out of the water beside her and back in -----
function c3f_dolphin(t, t0, a) {
  const d = t - t0, D = 0.9; if (d < -0.1 || d > D + 0.6) return; const s = a.s / 0.5, cx = a.x - 150 * s, wy = a.y + 10 * s, r = 66 * s;
  for (const [tt0, sx] of [[0, cx - r], [D, cx + r]]) { const dd = d - tt0; if (dd < 0 || dd > 0.6) continue;     // splashes where it breaks the water and dives
    for (let k = 0; k < 7; k++) { const an = -Math.PI / 2 + (k - 3) * 0.32, v = (60 + 40 * rnd(k + tt0)) * s; circ(sx + Math.cos(an) * v * dd, wy + Math.sin(an) * v * dd + 160 * s * dd * dd, 3.4 * s * (1 - dd / 0.6)); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); }
    ell(sx, wy + 2 * s, (14 + 40 * dd) * s, 4 * s); X.fillStyle = `rgba(255,255,255,${0.8 * (1 - dd / 0.6)})`; X.fill(); }
  if (d < 0 || d > D) return; const u = d / D, th = Math.PI * (1 - u);
  X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + wy); X.clip();
  const pt = q => [cx + Math.cos(q) * r, wy - Math.sin(q) * r * 0.9];
  X.beginPath(); for (let i = 0; i <= 10; i++) { const [px, py] = pt(th + 0.9 - i * 0.09); i ? X.lineTo(px, py) : X.moveTo(px, py); }
  X.lineCap = 'round'; X.lineWidth = 29 * s; X.strokeStyle = '#4e5c6c'; X.stroke(); X.lineWidth = 22 * s; X.strokeStyle = '#7a8a9c'; X.stroke();
  X.beginPath(); for (let i = 0; i <= 8; i++) { const [px, py] = pt(th + 0.8 - i * 0.09); i ? X.lineTo(px, py + 6 * s) : X.moveTo(px, py + 6 * s); } X.lineWidth = 7 * s; X.strokeStyle = '#c8d2dc'; X.stroke();   // pale belly
  const [fx, fy] = pt(th + 0.45), nrm = th + 0.45; X.save(); X.translate(fx, fy); X.rotate(-nrm + Math.PI / 2);   // the dorsal fin, leaning back
  P([[-13 * s, 0], [-20 * s, -31 * s], [9 * s, -3 * s]]); X.fillStyle = '#4e5c6c'; X.fill(); X.restore();
  const [hx, hy] = pt(th); circ(hx, hy, 11.5 * s); X.fillStyle = '#7a8a9c'; X.fill(); const bd = [Math.sin(th), Math.cos(th)]; line(hx, hy, hx + bd[0] * 13 * s, hy + bd[1] * 13 * s, 8 * s, '#7a8a9c'); circ(hx + 2 * s, hy - 3 * s, 2.4 * s); X.fillStyle = '#1e1a18'; X.fill();
  X.restore();
}

// ----- the girls under the myrtle -----
// what each girl does at t: o.L / o.R = a pose name or a hand target [x, y] (world); o.front = the sides (-1 L, 1 R) whose hand is drawn
// over the face (god() draws arms behind the head); A whispers, nudges and hides her smile; B listens, jolts and covers her laugh
function c3f_girl(t, i) {
  const T = c3f_T(), G = C3F_GIRLS[i], sh = seaShoreEdge(c3f_shore(t)) - 1250, s = C3F_GS, tt = twos(t);
  const o = { x: G.x + sh, y: G.y, flip: i === 1, L: 'rest', R: 'rest', front: [], eyes: 'open', mouth: 'smile', look: 0, lookUp: 0, tilt: 0, blush: 0, dx: 0, dy: 0, blink: undefined };
  const hy = o.y - 362 * s, hxOf = () => o.x + o.dx, f = () => (o.flip ? -1 : 1);
  const mouth = (dx = 0) => [hxOf() + f() * 12 * s + dx * s, hy + 29 * s], chest = side => [hxOf() + side * 6 * s, hy + 126 * s], low = side => [hxOf() + side * 6 * s, hy + 196 * s];
  const bump = (t0, d) => Math.sin(Math.PI * clamp((t - t0) / d));
  if (t < T.v.share) {                                                                              // chatting under the tree; then they see the flowers coming
    o.tilt = 0.06 * Math.sin(tt * 1.6 + i * 2); o.mouth = Math.sin(tt * 3 + i * 2) > 0.4 && i === (Math.floor(tt / 1.3) % 2) ? 'O' : 'smile';
    if (t > T.b_walk + 0.6) { o.flip = true; o.eyes = 'big'; o.mouth = i ? 'O' : 'smile'; o.lookUp = 0.2; }
    return o;
  }
  if (t < T.v.smiles) {                                                                             // share
    const wsp = t > T.whispers - 0.25 && t < T.see;
    if (wsp) { if (i === 0) { o.dx = 4 * ease((t - T.whispers + 0.25) / 0.2); o.R = [hxOf() + (58 + 8) * s, hy + 24 * s]; o.front = [1]; o.tilt = 0.14; o.eyes = 'half'; o.mouth = Math.sin(tt * 26) > 0 ? 'O' : 'smile'; o.blink = false; }
      else { o.dx = -3; o.tilt = 0.1; o.eyes = t > T.whispers + 0.25 ? 'big' : 'half'; o.mouth = t > T.whispers + 0.25 ? 'O' : 'smile'; o.blink = false; } return o; }
    if (t > T.see) { o.flip = true; o.blink = false;                                                // they see her, bow shyly, peek up
      if (t < T.bow) { o.eyes = 'big'; o.mouth = 'O'; o.lookUp = 0.6; o.dy = 3 * bump(T.see, 0.2); }
      else if (t < T.peek) { o.eyes = 'half'; o.lookUp = -0.8; o.mouth = 'smile'; o.tilt = 0.32 * ease((t - T.bow) / 0.25); o.L = low(-1); o.R = low(1); }
      else { o.eyes = 'open'; o.lookUp = 0.35; o.mouth = 'smile'; o.tilt = lerp(0.32, 0.1, ease((t - T.peek) / 0.3)); o.R = chest(1);
        if (i === 0) { o.L = mouth(-4); o.front = [-1]; o.eyes = 'half'; } else o.L = chest(-1); }
      o.blush = ease((t - T.bow) / 0.3); }
    return o;
  }
  if (t < T.v.eros) {                                                                               // smiles: hide a smile, the nudge, the laugh, sweet delight
    o.blush = 0.8; o.blink = false;
    if (i === 0) {
      o.eyes = 'closed'; o.mouth = 'smile'; o.L = mouth(-2); o.front = [-1]; o.tilt = 0.08; o.dy = -1.2 * ease((t - T.hide) / 0.2);   // hides her smile, shoulders up
      if (t > T.nudge - 0.1) { o.R = 'hips'; o.dx = 5 * bump(T.nudge - 0.1, 0.4); o.eyes = 'half'; }                                // her elbow nudges B
      if (t > T.laugh + 0.1) { o.L = 'rest'; o.front = []; o.R = 'rest'; o.eyes = 'closed'; o.dy = Math.abs(Math.sin(tt * 22)) * 0.5; }   // laughs with her
    } else {
      o.eyes = 'open'; o.mouth = 'smile'; o.look = -0.4;
      if (t > T.nudge) { o.dx = 3 * bump(T.nudge, 0.3); o.tilt = -0.14 * bump(T.nudge, 0.3); o.eyes = 'big'; o.mouth = 'O'; }       // jolts
      if (t > T.laugh) { o.L = mouth(-7); o.R = mouth(7); o.front = [-1, 1]; o.eyes = 'closed'; o.mouth = 'smile'; o.tilt = 0.1; o.dy = Math.abs(Math.sin(tt * 26)) * 0.9; }   // covers her laugh, shoulders shaking
    }
    if (t > T.dream) { o.front = []; o.eyes = 'half'; o.mouth = 'smile'; o.lookUp = 0.5; o.tilt = 0.1 * ease((t - T.dream) / 0.4); o.dx = 0; o.dy = 0; o.L = chest(-1); o.R = chest(1); o.blush = 1; o.look = 0; }
    return o;
  }
  // eros / company: they watch the glows come to her (A points, B clasps her hands); A waves shyly as she turns to go
  o.flip = true; o.blush = 0.7; o.eyes = 'big'; o.mouth = i ? 'O' : 'smile'; o.lookUp = 0.4;
  if (i === 0) { if (t > T.e1 && t < T.d1) o.L = 'point';
    if (t > T.love + 0.3) { o.L = poseAt(t, [[T.love + 0.3, 'wave'], [T.love + 0.6, [0.5, -0.55]], [T.love + 0.9, 'wave'], [T.love + 1.2, [0.5, -0.55]], [T.love + 1.5, 'rest']], 0.25); o.eyes = 'open'; o.mouth = 'smile'; } }
  else { o.L = chest(-1); o.R = chest(1); if (t > T.d1) { o.mouth = 'smile'; o.eyes = 'open'; } if (t > T.love + 0.6) o.tilt = 0.16; }
  return o;
}
// the elbow god() would bend for a hand at (tx, ty) (same arc as person()), so a forearm drawn over the face meets the real upper arm
function c3f_elbow(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s, dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2;
  const h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1); return [(sx + tx) / 2 + side * nx * h * 0.9, (sy + ty) / 2 + side * ny * h * 0.9 + 4]; }
function c3f_drawGirl(t, i) {
  const o = c3f_girl(t, i), G = C3F_GIRLS[i], s = C3F_GS, x = o.x + o.dx, y = o.y - o.dy, skin = ['#e8c09a', '#c49a7a'][i];
  const pose = (p, side) => (Array.isArray(p) && p.length === 2 && Math.abs(p[0]) > 5 ? c3f_arm(x, y, s, side, p[0], p[1] - o.dy) : p);
  const g = HUMAN(i, { t, x, y, s, flip: o.flip, robe: G.robe, hair: G.hair, hairLong: G.hair, L: pose(o.L, -1), R: pose(o.R, 1), eyes: o.eyes, mouth: o.mouth, look: o.look, lookUp: o.lookUp, tilt: o.tilt, blink: o.blink });
  if (o.blush > 0) for (const k of [-1, 1]) { const f = o.flip ? -1 : 1; ell(g.head[0] + f * 10 * s + k * 24 * s, g.head[1] + 16 * s, 8 * s, 4.5 * s); X.fillStyle = `rgba(236,110,120,${0.55 * o.blush})`; X.fill(); }
  for (const side of o.front) { const h = g.hands[side < 0 ? 0 : 1], e = c3f_elbow(x, y, s, side, h[0], h[1]);                 // the hand over the face, in front of the head
    line(e[0], e[1], h[0], h[1], 26 * s, shade(G.robe, 0.9)); circ(h[0], h[1], 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
  g.o = o; return g;
}

// ----- the meadow: grass and flowers spring up in her prints, and in a wave around her as she walks up the beach -----
let c3f_meadowC = null;
function c3f_meadow() {
  if (c3f_meadowC) return c3f_meadowC; const T = c3f_T(), out = [];
  for (const p of c3f_prints()) for (const [dx, dy, b, dt] of [[-6, -13, 0.8, 0.02], [14, -7, 0.62, 0.08]]) out.push({ x: p.x + dx, y: SEA_SHORE_Y(p.x + dx) + 3 + dy, t: p.t + dt, big: b, k: p.k * 2 + (dx > 0), print: true });   // behind the foot and beside its toes; the feet are drawn over them
  const xAt = t => c3f_aph(t).x, grid = []; for (let t = T.walk0; t < T.t1; t += 0.05) grid.push([t, xAt(t)]);
  for (let i = 0; i < 64; i++) { const x = 1320 + rnd(i * 5.1) * 420, y = SEA_SHORE_Y(x) - 26 + rnd(i * 2.7) * 110; const hit = grid.find(([, ax]) => ax >= x - 90);
    if (!hit) continue; out.push({ x, y, t: Math.max(T.walk0 + 0.1, hit[0]) + Math.abs(y - SEA_SHORE_Y(x)) * 0.006 + rnd(i * 9) * 0.12, big: 0.75 + 0.35 * rnd(i * 3), k: 100 + i }); }
  out.sort((a, b) => a.y - b.y); return (c3f_meadowC = out);
}
function c3f_tuft(t, m, lean = 0) {
  const d = t - m.t; if (d <= 0) return; const tt = twos(t), sp = Math.min(spring(d), 1.15) * m.big, sw = Math.sin(tt * 1.8 + m.k) * 2 + lean * 6;
  X.save(); X.translate(m.x, m.y); X.scale(sp, sp);
  ell(0, 2, 22, 6); X.fillStyle = 'rgba(110,150,70,.55)'; X.fill();                                                  // a patch of new green
  for (let b = -3; b <= 3; b++) line(b * 5, 0, b * 7 + sw, -18 - 8 * rnd(m.k * 5 + b), 3, b % 2 ? '#4a7a2a' : '#5e9a36');
  const open = clamp((d - 0.12) / 0.3);
  for (const [fx, fy, c] of m.print ? [[-10, -24, '#f4b8c4'], [10, -28, '#fbf2f4']] : [[rnd(m.k) * 10 - 5, -26, ['#f4b8c4', '#fbf2f4', '#f6d36a'][m.k % 3]]]) {
    const lx = fx + sw * 1.4 + lean * 5; line(fx * 0.5, -6, lx, fy, 2, '#4a7a2a');
    for (let q = 0; q < 5; q++) { const an = q / 5 * Math.PI * 2 + 0.3; ell(lx + Math.cos(an) * 4.2 * open, fy + Math.sin(an) * 4.2 * open, 3.6 * (0.4 + 0.6 * open), 2.4 * (0.4 + 0.6 * open), an); X.fillStyle = c; X.fill(); }
    circ(lx, fy, 2); X.fillStyle = '#e8c060'; X.fill(); }
  X.restore();
}
// damp footprints (heel, sole, four toes) where her wet feet landed on the way off the beach, fading
function c3f_wetPrints(t) { const s = C3F_S; for (const [, b, , p1] of c3f_steps().slice(0, 4)) { const d = t - b; if (d < 0 || d > 4) continue; const foot = ((p1 - 1) % 2 + 2) % 2, cx = C3F_X0 + (p1 + 0.5) * C3F_D + ((foot ? 9 : -9) + 6) * s, y = SEA_SHORE_Y(cx) + 1, al = 0.5 * (1 - d / 4);
  X.fillStyle = `rgba(118,96,60,${al})`; ell(cx - 2 * s, y, 15 * s, 6 * s); X.fill(); for (let i = 0; i < 4; i++) { circ(cx + 16 * s + i * 1.2 * s, y - 3 * s + i * 2.4 * s, (3 - i * 0.4) * s); X.fill(); } } }
// butterflies lift off the opened flowers and flutter round
function c3f_butterflies(t) {
  const m = c3f_meadow().filter(x => !x.print).filter((_, i) => i % 7 === 3), tt = twos(t), cols = ['#fff2b0', '#ffffff', '#f6b8d0', '#bcdcf8', '#f8d070'];
  m.forEach((it, i) => { const d = t - it.t - 0.35; if (d < 0) return; const dir = i % 2 ? 1 : -1;
    const x = it.x + dir * 26 * Math.sin(0.8 * d + i) + 9 * d * dir, y = it.y - 24 - 84 * (1 - Math.exp(-1.3 * d)) + 13 * Math.sin(2.1 * d + i), fl = 0.25 + 0.75 * Math.abs(Math.sin(tt * 9 + i * 1.7));
    X.save(); X.translate(x, y); X.fillStyle = cols[i % 5]; X.strokeStyle = 'rgba(60,50,40,.7)'; X.lineWidth = 1;
    for (const k of [-1, 1]) { ell(k * 5 * fl, -2, 5 * fl, 5.5, k * 0.3); X.fill(); X.stroke(); ell(k * 4 * fl, 4, 3.6 * fl, 3.6, -k * 0.3); X.fill(); X.stroke(); }
    line(0, -4, 0, 6, 1.6, '#3a3028'); X.restore(); });
}
// petals drifting down from the myrtle (more on "sweet delight")
function c3f_petals(t) {
  const T = c3f_T(), tt = twos(t), sh = seaShoreEdge(c3f_shore(t)) - 1250; if (c3f_shore(t) < 0.5) return;
  for (let k = 0; k < 22; k++) { const extra = k >= 10; if (extra && t < T.sweet) continue; const per = 3.2 + rnd(k) * 1.6, ph = ((extra ? t - T.sweet : tt) / per + rnd(k * 3)) % 1;
    if (extra && (t - T.sweet) > per) continue;
    const x = 1690 + sh + rnd(k * 5) * 280 + Math.sin(ph * 9 + k) * 16, y = 640 + ph * 230; ell(x, y, 4, 2.4, ph * 8 + k); X.fillStyle = k % 2 ? '#f4b8c4' : '#fbf2f4'; X.fill(); }
}
// Eros (gold) and Desire (rose)
function c3f_glowPos(t, who) {
  const T = c3f_T(), a = c3f_aph(t), bob = Math.sin(t * 2.3 + who * 1.7) * 7, hx = a.x, hy = a.y - 380 * a.s;
  if (who === 0) {
    const rest = [hx - 108 + (t > T.d1 ? 26 * Math.sin(t * 1.7) * 0.5 - 8 : 0), hy + 12 + bob], start = [1250, 520];
    if (t < T.e1) { const u = ease((t - T.e0) / (T.e1 - T.e0)); return [lerp(start[0], hx - 120, u), lerp(start[1], hy + 40, u) - Math.sin(u * Math.PI) * 50, Math.cos(Math.PI) ]; }
    if (t < T.e2) { const u = (t - T.e1) / (T.e2 - T.e1), an = Math.PI + u * Math.PI * 2; return [hx + Math.cos(an) * 112, hy + 130 + Math.sin(an) * 34 - 60 * Math.sin(u * Math.PI), Math.sin(an)]; }
    const L = a.flip && t < T.nodD + 0.4 ? c3f_handPos(t) : null, toHand = L ? ease((t - T.palm - 0.1) / 0.35) * (1 - ease((t - T.nodD) / 0.4)) : 0;
    const p = [lerp(rest[0], L ? L[0] : rest[0], toHand), lerp(rest[1], L ? L[1] - 36 : rest[1], toHand)];
    const settle = ease((t - T.e2) / 0.3); return [lerp(hx - 120, p[0], settle), lerp(hy + 130, p[1], settle), -1];
  }
  const u = ease((t - T.d0) / (T.d1 - T.d0)), rest = [hx - 168 + 6 * Math.sin(t * 1.3), hy + 46 + bob];
  return [lerp(1230, rest[0], u), lerp(780, rest[1], u) - Math.sin(u * Math.PI) * 30, -1];
}
// her left (screen-left) hand at t, worked out as god() places it (so the glow can sit in her palm without drawing her first)
function c3f_handPos(t) { const a = c3f_aph(t), s = a.s, L = 150 * s, br = Math.sin(twos(t) * 2.4 + 81) * 3 * s, sx = a.x - 58 * s, sy = a.y - 290 * s + br * 0.5 + 12 * s, [px, py] = poseOf(a.L);
  let tx = sx - px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy); if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; } return [tx, ty]; }
function c3f_glows(t, behind) {
  const T = c3f_T(), out = [];
  if (t > T.e0) { const [x, y, z] = c3f_glowPos(t, 0); if ((z < 0) === behind) out[0] = GLOW(t, x, y, 0.3 * Math.min(pop(t - T.e0), 1.1), EROS_COL); }
  if (t > T.d0) { const [x, y] = c3f_glowPos(t, 1); if (behind) out[1] = GLOW(t, x, y, 0.27 * Math.min(pop(t - T.d0), 1.1), DESIRE_COL); }
  return out;
}

// the whole world at t (every view draws the same one)
function c3f_place(t, o = {}) {
  const T = c3f_T(), out = {}, tw = c3f_tau(t), L = c3f_light(t), sh = c3f_shore(t);
  PLACES.sea(tw, { sun: L.sun, sunX: L.sunX, dusk: L.dusk, warm: L.warm, night: L.night, headland: 1, shore: sh, island: 1, islandX: c3f_islandX(t), foam: 0,
    back: () => {
      if (t > T.v.foam_born) c3f_surf(t);                                                        // the surf on the beach (under the cast: it never covers her feet)
      c3f_splash(t); c3f_gulls(t);
      c3f_drawFoam(t, false);
      if (t > T.v.rise && t < T.v.drift + 0.5) c3f_ripples(t);
      if (t > T.rise0 + 0.4) { const a = c3f_aph(t);                                               // her own foam under her feet, a trail behind it, the left-behind patch in the surf
        const fa = 0.17 * clamp((t - T.rise0 - 0.5) / 0.4) * (1 - ease((t - T.stepA) / 1.2));
        const px = t < T.stepA ? a.x : lerp(a.x, C3F_X0 - 34, 1) - 8, py = t < T.stepA ? a.y + 4 : SEA_SHORE_Y(C3F_X0) + 8;
        if (t > T.drift0 && t < T.push0 + 0.2) for (let k = 1; k <= 6; k++) { const tb = t - k * 0.16, b = c3f_aph(tb); ell(b.x - 20, b.y + 6, 26 - k * 3, 5); X.fillStyle = `rgba(255,255,255,${0.5 - k * 0.07})`; X.fill(); }
        c3f_foamAt(tw, px, py, fa, false, 22, 5);
        if (t > T.stepA) { const ps = { x: C3F_X0 - 40, y: SEA_SHORE_Y(C3F_X0) + 12 }, sf = 0.14 + 0.03 * Math.sin(t * 1.1), sh2 = clamp((t - T.turnSea) / 0.4) * (1 - ease((t - T.named) / 0.6));
          c3f_foamAt(tw, ps.x + Math.sin(t * 1.1) * 8, ps.y, sf, false, 26, 9); c3f_soft(ps.x, ps.y, 120, 'rgba(255,246,226,', 0.5 * sh2); c3f_glints(t, ps.x, ps.y, 160, 30, 8, 0.5 + 0.5 * sh2, 9); } }
      if (t > T.drift0 && t < T.push0) { const a = c3f_aph(t); c3f_dolphin(t, T.dol1, a); c3f_dolphin(t, T.dol2, a); }
    },
    cast: () => {
      c3f_kDraw(t);
      c3f_wetPrints(t);
      const ms = c3f_meadow(), aph = c3f_aph(t), lean = t > T.e0 ? -ease((t - T.e0) / 0.8) : 0;
      if (sh > 0.5) for (const m of ms) if (!m.print && m.y < aph.y) c3f_tuft(t, m, lean);         // behind her
      if (sh > 0.3) { out.girls = [c3f_drawGirl(t, 0), c3f_drawGirl(t, 1)]; }
      out.glowsB = c3f_glows(t, true);
      out.aph = c3f_drawAph(t, { ...o, mid: () => { if (sh > 0.5) for (const m of ms) if (m.print) c3f_tuft(t, m, lean); } });
      out.glowsF = c3f_glows(t, false);
      if (sh > 0.5) for (const m of ms) if (!m.print && m.y >= aph.y) c3f_tuft(t, m, lean);        // in front of her
    },
    front: () => {
      const a = c3f_aph(t);
      if (t > T.v.rise - 0.1 && t < T.drift0 + 0.3) c3f_drawFoam(t, true);                           // she rises out of the foam: its near half in front of her
      if (a.onFoam && t > T.rise0 + 0.4) c3f_foamAt(tw, a.x, a.y + 4, 0.17 * clamp((t - T.rise0 - 0.5) / 0.4), true, 22, 5);
      if (t > T.v.rise && t < T.v.drift) { const d = t - T.rise0; if (d > 0 && d < 0.7) for (let k = 0; k < 14; k++) {   // her head breaks the water: a burst of drops
        const an = -Math.PI / 2 + (rnd(k * 3.1) - 0.5) * 2.2, v = 120 + 90 * rnd(k); circ(FOAM.x + Math.cos(an) * v * d, FOAM.y + 4 + Math.sin(an) * v * d + 300 * d * d, 4 * (1 - d / 0.7)); X.fillStyle = 'rgba(255,255,255,.95)'; X.fill(); } }
      c3f_butterflies(t); c3f_petals(t);
      if (o.front) o.front(t, out);
    } });
  return out;
}
// the surf on Cyprus's beach (the name insert): a crest rolls in, breaks, its foam runs up the sand and slides back leaving lace
function c3f_surf(t) {
  const T = c3f_T(), tt = twos(t), surf = Math.sin(c3f_tau(t) * 1.1) * 26 - 6;                     // the place's own water edge this frame
  const E = (v, off) => [1250 - 300 * Math.pow(Math.max(v, 0), 1.2) + off * (1 - 0.6 * v), lerp(872, 1130, v)];   // the place's waterline (sea place, shore 1)
  const path = (off, v0 = 0.02, v1 = 1.25, n = 18) => { X.beginPath(); for (let i = 0; i <= n; i++) { const v = lerp(v0, v1, i / n), [x, y] = E(v, off(v)); i ? X.lineTo(x, y) : X.moveTo(x, y); } };
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < 2; k++) {
    const per = 1.9, ph = ((((t - T.v.name) + k * per / 2) % per) + per) % per / per;
    if (ph < 0.5) { const u = ph / 0.5, o = lerp(280, 0, easeIn(u)), w = 5 + 11 * u, off = v => surf - o + Math.sin(v * 9 + k * 2) * 10;   // the crest rolls in, rising
      path(v => off(v) - w); X.lineWidth = w * 2.4; X.strokeStyle = 'rgba(36,70,110,.28)'; X.stroke();                        // the wave's shadowed face
      path(off); X.lineWidth = w; X.strokeStyle = 'rgba(250,252,255,.95)'; X.stroke();
      for (let j = 0; j < 14; j++) { const v = 0.04 + j / 13 * 1.18, [x, y] = E(v, off(v) + w * 0.4); circ(x + Math.sin(tt * 5 + j) * 3, y + 3, (2.5 + 4 * rnd(j + k * 13)) * (0.4 + u)); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); }
      continue; }
    const u = (ph - 0.5) / 0.5, reach = 95 * Math.sin(Math.PI * Math.min(1, u / 0.75)) * (u < 0.75 ? 1 : 0);   // the swash runs up the sand and back
    if (reach > 1) { const fr = v => surf + reach + Math.sin(v * 38 + k) * 5;
      X.beginPath(); for (let i = 0; i <= 18; i++) { const [x, y] = E(lerp(0.02, 1.25, i / 18), surf - 6); i ? X.lineTo(x, y) : X.moveTo(x, y); }
      for (let i = 18; i >= 0; i--) { const v = lerp(0.02, 1.25, i / 18), [x, y] = E(v, fr(v)); X.lineTo(x, y); }
      X.closePath(); X.fillStyle = `rgba(250,252,255,${0.78 * (u < 0.45 ? 1 : 1 - (u - 0.45) / 0.3)})`; X.fill();
      path(fr); X.lineWidth = 4; X.strokeStyle = 'rgba(255,255,255,.95)'; X.stroke(); }
    if (u > 0.3) { const a = clamp(1 - (u - 0.3) / 0.7), lx = surf + 86 - (u - 0.3) * 30;                                   // lace left on the wet sand
      for (let j = 0; j < 26; j++) { const v = 0.04 + rnd(j * 2.2 + k) * 1.18, [x, y] = E(v, lx - rnd(j * 5 + k) * 40);
        circ(x, y, 1.5 + 3 * rnd(j * 7 + k)); X.strokeStyle = `rgba(255,255,255,${0.85 * a})`; X.lineWidth = 1.6; X.stroke(); } }
  }
  X.restore();
}
// a name tag whose box sits in empty space (dx, dy from the head on screen); its line leaves the box's nearest edge and stops at the head
function c3f_tag(t, g, t0, t1, text, dx, dy, rk = 1) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z * rk, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.05, ey = hy - Math.sin(a) * R * 1.05;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c3f_f = (z, x, y) => [z, x / 1920, y / 1080];
const C3F_F = {
  throw: [c3f_f(1.42, 500, 644), c3f_f(1.47, 520, 640)],             // wide from behind him: the headland left, the sea out to the splash
  tide: [c3f_f(1.0, 960, 540), c3f_f(1.035, 930, 566)],              // the whole sea: the time-lapse
  rise: [c3f_f(2.12, 820, 652), c3f_f(2.26, 828, 616)],              // medium: the ring, she rises (the frame lifts with her)
  drift: [c3f_f(1.17, 870, 650), c3f_f(1.22, 1215, 702)],            // wide: glide right with her
  ashore: [c3f_f(2.5, 1162, 802), c3f_f(2.56, 1196, 798)],           // medium: the shallows, she steps off
  step: [c3f_f(9.0, 1262, 931), c3f_f(9.0, 1296, 928)],              // insert: her feet in the sand
  foam_born: [c3f_f(1.74, 1182, 800), c3f_f(1.75, 1128, 806)],       // medium-wide: her right, the shining foam left; a slow pan toward the foam as she looks back
  name: [c3f_f(3.4, 930, 1062), c3f_f(3.5, 936, 1056)],              // insert: the surf breaking on the beach (she is off frame right)
  walk: [c3f_f(1.9, 1380, 790), c3f_f(1.95, 1440, 780)],             // medium: she walks up the beach, the meadow opening round her
  share: [c3f_f(2.8, 1680, 806), c3f_f(2.85, 1700, 806)],            // medium: the girls under the myrtle, she passes
  smiles: [c3f_f(9, 1782, 808), c3f_f(9.3, 1784, 806)],            // close-up: the two girls
  eros: [c3f_f(2.4, 1560, 770), c3f_f(2.46, 1572, 766)],             // medium: her, the glows, the girls behind
  company: [c3f_f(1.32, 1330, 716), c3f_f(1.42, 1440, 736)],         // wide: the beach, the sea, all of them; then a slow push toward her for the deadpan
};
const c3f_k3 = (t, f) => [t, ...f];

// ---------- 4. views ----------
VIEW('c3_foam.throw', (t, V) => {
  const T = c3f_T(), F = C3F_F.throw, [kx, ky] = shake(t - T.throw, 3.5);
  camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(V.t1, F[1])], kx, ky); c3f_place(t);
});
VIEW('c3_foam.tide', (t, V) => {
  const F = C3F_F.tide; camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(V.t1, F[1])]); c3f_place(t);
});
VIEW('c3_foam.rise', (t, V) => {
  const T = c3f_T(), F = C3F_F.rise; camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(T.rise0, F[0]), c3f_k3(T.rise1 + 0.2, c3f_f(2.2, 824, 620)), c3f_k3(V.t1, F[1])]);
  const w = c3f_place(t, { glow: 1 });
  c3f_tag(t, w.aph, T.tagA0, T.tagA1, 'APHRODITE', -330, -150);
});
VIEW('c3_foam.drift', (t, V) => {
  const T = c3f_T(), F = C3F_F.drift; camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(V.t1, F[1])]); const w = c3f_place(t);
  const ix = c3f_islandX(t), isl = { head: [ix - 10, 532], R: 14 / Math.max(CAM.z, 0.01) };                  // the island's peak (its 0.3 layer)
  if (t > T.tagC0 - 0.05 && t < T.tagC1 + 0.35) { screen(); const [sx, sy] = w2s(ix - 10, 532, 0.3); const bw = txtW('CYTHERA', PL.font, 52) + PAD.l + PAD.r;
    cueIn(t, T.tagC0, T.tagC1, sx, sy - 14, () => { const bx = clamp(sx - bw / 2 + 40, SAFE_X, 1920 - SAFE_X - bw), by = clamp(sy - 210, SAFE_Y, 1080 - SAFE_Y - 98);
      line(clamp(sx, bx, bx + bw), by + 98, sx, sy - 16, 5, PL.edge); circ(sx, sy - 16, 6); X.fillStyle = PL.acc; X.fill();
      box(bx, by, bw, 98); TYPE = { t, t0: T.tagC0 + 0.2, cps: 34 }; txt('CYTHERA', bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; }); }
  placeCue(t, T.cardY0, T.cardY1, 'THE ISLAND OF', 'CYPRUS');
});
VIEW('c3_foam.ashore', (t, V) => {                                          // + beat step ("grass sprang up under her feet"): the insert on her feet
  const T = c3f_T(); viewCam(t, V, C3F_F, 0, 0, 0.35); c3f_place(t);
  placeCue(t, T.cardY0, T.cardY1, 'THE ISLAND OF', 'CYPRUS');
});
VIEW('c3_foam.foam_born', (t, V) => {
  const T = c3f_T(), F = C3F_F.foam_born; camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(V.t1, F[1])]);
  c3f_place(t, { front: (tt, w) => {                                         // the foam's sparkle rises and drifts to her open hand
    const d = t - T.spark + 0.5; if (d < 0 || !w.aph) return; const h = w.aph.hands[0], src = { x: C3F_X0 - 40, y: SEA_SHORE_Y(C3F_X0) + 6 };
    for (let k = 0; k < 16; k++) { const dd = d - k * 0.09; if (dd < 0) continue; const u = clamp(dd / 1.1), x = lerp(src.x + (rnd(k) - 0.5) * 90, h[0], ease(u)) + Math.sin(dd * 5 + k) * 8 * (1 - u), y = lerp(src.y, h[1] - 6, ease(u)) - Math.sin(u * Math.PI) * 50;
      const r = u < 1 ? 3.2 : 2.4 + 1.2 * Math.sin(t * 9 + k); if (dd > 3.2) continue; circ(x + (u >= 1 ? Math.cos(t * 3 + k) * 14 : 0), y + (u >= 1 ? Math.sin(t * 3 + k) * 8 : 0), r); X.fillStyle = 'rgba(255,255,250,.95)'; X.fill(); }
    if (t > T.aphros - 0.05) { const p = clamp(1 - (t - T.aphros + 0.05) / 0.9); c3f_soft(h[0], h[1] - 4, 70, 'rgba(255,250,230,', 0.8 * p + 0.2); c3f_glints(t, h[0], h[1] - 10, 60, 50, 5, 0.7, 13); } } });
});
VIEW('c3_foam.name', (t, V) => {                                            // + beat walk ("Among gods and humans")
  const T = c3f_T(); viewCam(t, V, C3F_F, 0, 0, 0.5);
  c3f_place(t, { front: () => { if (t < T.b_walk + 0.6) c3f_glints(t, 900, 1000, 340, 200, 10, 0.75, 21); } });
  if (t < T.card1 + 0.3) placeCue(t, T.card0, T.card1, 'APHRODITE (GREEK APHROS, FOAM)', '"FOAM-BORN"');
});
VIEW('c3_foam.share', (t, V) => {
  const F = C3F_F.share; camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(V.t1, F[1])]); c3f_place(t, { blush: 0 });
});
VIEW('c3_foam.smiles', (t, V) => {
  const F = C3F_F.smiles, [hx, hy] = handheld(t, 1.4, 5); camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(V.t1, F[1])], hx, hy); c3f_place(t);
});
VIEW('c3_foam.eros', (t, V) => {
  const T = c3f_T(), F = C3F_F.eros; camPath(t, [c3f_k3(V.t, F[0]), c3f_k3(V.t1, F[1])]); const w = c3f_place(t);
  if (w.glowsB && w.glowsB[1]) c3f_tag(t, w.glowsB[1], T.tagD0, T.tagD1, 'DESIRE', -260, -170, 0.5);
});
VIEW('c3_foam.company', (t, V) => {
  const T = c3f_T(), F = C3F_F, e = F.eros[1]; camPath(t, [c3f_k3(V.t, e), c3f_k3(V.t + 0.62, F.company[0]), c3f_k3(T.finally, F.company[0]), c3f_k3(V.t1, F.company[1])]); const w = c3f_place(t);
  if (w.glowsB && w.glowsB[1]) c3f_tag(t, w.glowsB[1], T.tagD0, T.tagD1, 'DESIRE', -260, -170, 0.5);
});

SHOT('c3_foam', {
  plan(S) {
    const T = c3f_T();
    sfx(T.wind0, 'robes-rustle', 0.7);                                                               // his robe as he winds up
    sfx(T.throw, 'whoosh-air', 0.42);                                                                // the throw ("he threw")
    sfx(T.splash, 'splash-small', 0.22);                                                             // far out: small and quiet
    sfx(T.gulls, 'birds-flutter-up', 0.45);                                                          // the gulls lift off the water
    sfx(T.turn0, 'robes-rustle', 0.55);                                                              // he turns away
    for (const d of [0.12, 0.5, 0.86]) sfx(T.kWalk + d, 'footstep-stone', 0.25);                     // steps on the rock as he walks off
    // the sun races round the sky
    sfx(T.lapse1 - 0.45, 'lore-day-breaks-b', 0.3);                                                      // the ring of foam shines in the new dawn
    sfx(T.swell, 'lore-aphrodite-rises-a', 0.5);                                                             // the foam swells and glows
    sfx(T.rise0, 'water-splash-small', 0.55);                                                        // her head breaks the water
    sfx(T.goddess + 0.05, 'lore-aphrodite-rises-b', 0.45);                                                      // "a goddess grew"
    sfx(T.tagA0, 'pop-explainer', 0.28); typeTicks('APHRODITE', T.tagA0 + 0.2, 34, 0.2);
    for (const d0 of [T.dol1, T.dol2]) { sfx(d0, 'water-splash-small', 0.4); sfx(d0 + 0.9, 'water-splash-small', 0.3); }   // the dolphin breaks the water, dives
    sfx(T.tagC0, 'pop-explainer', 0.28); typeTicks('CYTHERA', T.tagC0 + 0.2, 34, 0.2);
    sfx(T.cardY0, 'pop-explainer', 0.28); typeTicks('CYPRUS', T.cardY0 + 0.32, 28, 0.2);
    sfx(T.push0 + 0.12, 'water-splash-small', 0.3);                                                  // the foam runs up onto the sand
    for (const [, b] of c3f_steps()) sfx(b - 0.02, 'grass-step', 0.3);                               // every step she takes
    sfx(c3f_prints()[0].t, 'lore-plants-grow-a', 0.3);                                                   // the first grass springs up
    sfx(c3f_prints()[1].t, 'sparkle-magic', 0.18);
    sfx(T.turnSea, 'robes-rustle', 0.45);                                                            // she turns back to the sea
    sfx(T.spark - 0.4, 'sparkle-magic', 0.3);                                                        // the foam's sparkle rises to her hand
    sfx(T.card0, 'landing-stone', 0.85); typeTicks('"FOAM-BORN"', T.card0 + 0.32, 28, 0.2);           // the stone tag lands on "Aphrodite"
    sfx(T.v.name + 0.15, 'water-splash-small', 0.25); sfx(T.v.name + 0.95, 'water-splash-small', 0.2);   // waves breaking in the insert
    sfx(T.walk0 + 0.2, 'lore-plants-grow-b', 0.3);                                                      // the flowers open in a wave round her
    sfx(T.whispers - 0.2, 'girls-whisper', 1.4);                                                     // the girls whisper (on the whispering face)
    sfx(T.see, 'gasp-female-surprised', 0.22);                                                       // they see her: big eyes, O mouths
    sfx(T.bow, 'robes-rustle', 0.55);                                                                // they bow
    sfx(T.nudge, 'robes-rustle', 0.4);                                                               // the elbow nudge
    sfx(T.laugh, 'giggle', 0.55);                                                                    // she covers her laugh
    sfx(T.dream, 'leaves-rustle', 0.35);                                                             // the myrtle sheds petals
    sfx(T.e0 - 1.1, 'lore-eros-appears-a', 0.5);                                                                   // Eros joins her
    sfx(T.d0 - 1.0, 'lore-eros-appears-b', 0.35);                                                                    // Desire follows: a lower, warmer chime
    sfx(T.tagD0, 'pop-explainer', 0.28); typeTicks('DESIRE', T.tagD0 + 0.2, 34, 0.2);
    sfx(T.blink, 'pop-bubble', 0.12);                                                                // the deadpan blink
  },
  amb: [{ name: 'sea-waves-birds', gain: 0.22 }],
});
