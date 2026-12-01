// c6_thunder (deep_cells), script v2.1: "Zeus had his brothers and sisters back. But not all of his family was free. His uncles, the
// Cyclopes, were still chained deep under the earth. Zeus broke their chains and set them free. They never forgot that kindness.
// Thunder, Lightning and Bright gave him the gifts their names had promised. Those gifts were the thunder and the lightning bolt, which
// Earth had kept hidden until then. Those weapons would make him the ruler of gods and humans."
// Round 2 (27 Nov), rebuilt on v2.1. Coordinator notes followed: the three freed here are the CYCLOPES (CYCLOPS(0..2), s 0.8 = 1.6x
// Zeus), never the Hundred-Handers; no forge (Hesiod Th. 501-506: a hidden gift): on "promised" Brontes's fist splits the crack in the
// cell floor beside Gaia's face and he lifts the bolt, already made, out of its glow. Zeus has NO bolt until "Those gifts were the
// thunder"; from then on BOLT in his RIGHT hand (hands[1]); light runs up his arm as he takes it.
// Views: ridge (dusk, banner, the six side by side facing far Othrys: watch-fires, armoured shapes pacing, crows; Zeus turns to the
// row on "brothers", Hera's hand on his arm on "sisters") | need (medium: Zeus's open hands close into fists, Hera glances, Hades points
// down at the cell, Poseidon sets his jaw, far thunder) | under (the earth sliced open like a map: the six small on top, the tunnel,
// the cell deep below; tilt down on "the Cyclopes"; they tug their chains on "still chained") | enter (Zeus walks out of the tunnel;
// heads lift, eyes catch his light; on "broke" his fist smashes the chain: links fly, a crack of light bursts the other two) | free (wide:
// they rise, 1.6x him, rub their wrists, grin at each other; Brontes's huge hand on his shoulder on "kindness"; all three bow) |
// names_again (their tags flash again as each acts his name: clap, lightning, blaze; + beat gift: Zeus steps back, Brontes kneels by
// the crack, splits it with his fist on "promised" and lifts the bolt out) | bolt (insert: Zeus's hand closes on the handle, light runs
// up his arm, crash zoom on "thunder", arcs on "lightning bolt") | earth (Gaia's face wakes and smiles, the empty crack closes, Zeus
// raises the bolt on "Those weapons", the giants cheer; pull out on "make") | rule (the storm over the world, lit from inside; lightning
// from his bolt on "ruler", from the clouds on "humans"; small humans shield their eyes, birds driven before it, grass flattened).
// Layout as the pilot (c4_first): 1 word times, 2 the worlds as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c6t_t = null;
function c6t_T() {
  if (c6t_t) return c6t_t;
  const sh = TL.shots.find(s => s.id === 'c6_thunder'), wd = (p, n = 1) => wordAt(p, n, sh.t0) + 0.08;   // + 0.08: the word itself, not the cut
  const T = { t0: sh.t0, t1: sh.t1, v: {} };
  for (const v of sh.views) { T.v[v.v] = v; for (const b of v.beats) T.v[b.v] = b; }
  Object.assign(T, { zeus1: wd('Zeus'), bro: wd('brothers'), sis: wd('sisters'), back: wd('back'),
    but: wd('But'), not: wd('not'), all: wd('all'), family: wd('family'), free1: wd('free'),
    uncles: wd('uncles'), theCyc: wd('the Cyclopes'), cyc: wd('Cyclopes'), still: wd('still'), chained: wd('chained'),
    deep: wd('deep'), under: wd('under'), earth1: wd('earth'), zeus2: wd('Zeus', 2), broke: wd('broke'), chains: wd('chains'),
    set: wd('set'), free2: wd('free', 2), they: wd('They'), forgot: wd('forgot'), kind: wd('kindness'),
    th1: wd('Thunder'), li1: wd('Lightning'), bright: wd('Bright'), gave: wd('gave'), gifts1: wd('gifts'), names: wd('names'), promised: wd('promised'),
    those1: wd('Those'), gifts2: wd('gifts', 2), were: wd('were', 2), th2: wd('thunder', 2), lbolt: wd('lightning', 2), bolt: wd('bolt'),
    which: wd('which'), earth2: wd('Earth', 2), kept: wd('kept'), hidden: wd('hidden'), until: wd('until'), then: wd('then'),
    those2: wd('Those', 2), weapons: wd('weapons'), make: wd('make'), ruler: wd('ruler'), gods: wd('gods'), humans: wd('humans') });
  // ridge: Zeus lifts his chin on "Zeus", turns to the row on "brothers", Hera's hand on his arm on "sisters", back to Othrys on "back"
  T.turnR = T.bro - 0.06; T.heraHand = T.sis - 0.1; T.turnL = T.back - 0.02;
  // need: open hands, a far flicker of thunder, Hades points down, Poseidon sets his jaw, the hands close on "free"
  T.hands = T.but + 0.02; T.heraGl = T.all - 0.02; T.flick = T.all + 0.12; T.point = T.family - 0.1; T.jaw = T.family + 0.3; T.fists = T.free1 - 0.06;
  // under: the tilt down on "the Cyclopes"; the chains tugged on "still chained"
  T.tilt0 = T.theCyc - 0.12; T.tilt1 = T.tilt0 + 0.72; T.tug = T.still + 0.04;
  // enter: Zeus walks out of the tunnel, heads lift, the wind-up on "Zeus", the strike on "broke": three bursts along the floor
  T.walk0 = T.deep - 0.02; T.walk1 = T.walk0 + 1.05; T.lift = [0.08, 0.22, 0.36].map(d => T.deep + d);
  T.wind = T.zeus2 - 0.12; T.hit = T.broke - 0.02; T.burst = [0.04, 0.18, 0.32].map(d => T.hit + d);
  T.zup = T.hit + 0.62; T.zback = [T.zup + 0.04, T.zup + 0.44];
  // free: they rise (1.6x him), rub their wrists on "free" (Brontes's deep "ahh"), grin at each other on "They never forgot",
  // Brontes's hand on Zeus's shoulder on "kindness", all three bow
  const vf = T.v.free.t; T.rise = [0.1, 0.25, 0.4].map(d => vf + d); T.rub0 = T.free2 - 0.1; T.rub1 = T.they - 0.06; T.ahh = T.free2 - 0.02;
  T.joy = T.they - 0.04; T.joy1 = T.forgot + 0.3; T.step0 = T.forgot + 0.1; T.step1 = T.step0 + 0.36; T.hand = T.kind - 0.1;
  T.bow0 = T.kind + 0.3; T.bow1 = T.bow0 + 0.62; T.handOff = T.v.names_again.t - 0.2;
  // names_again: each acts his name; at most two tags at once (C pops as A has shrunk)
  T.clap = T.th1 - 0.02; T.snap = T.li1 + 0.02; T.flare = T.bright + 0.02;
  T.tagA = T.v.names_again.t + 0.02; T.tagAEnd = T.tagA + 1.5; T.tagB = T.li1 - 0.06; T.tagBEnd = T.tagB + 1.5; T.tagC = T.tagAEnd + 0.25; T.tagCEnd = T.tagC + 1.5;
  // gift beat: Zeus steps back, Brontes kneels by the crack, raises his fist on "names", splits the crack on "promised", lifts the bolt out
  const vg = T.v.gift.t; T.zstep = [vg + 0.06, vg + 0.62]; T.bstep = [vg + 0.16, vg + 0.56]; T.crouch = T.bstep[1] + 0.04;
  T.wind2 = T.names - 0.12; T.strike = T.promised - 0.08; T.plunge = T.strike + 0.22; T.lift0 = T.strike + 0.34; T.lift1 = T.lift0 + 0.4;
  // bolt: his hand closes on the handle on "gifts", light runs up his arm, crash zoom on "thunder", arcs on "lightning bolt"
  T.reach = T.v.bolt.t + 0.04; T.grab = T.gifts2 - 0.08; T.release = T.grab + 0.24; T.armRun = [T.grab + 0.04, T.grab + 0.44];
  T.bback = [T.release + 0.08, T.release + 0.46];                                // Brontes stands and steps back to his place
  T.crash = [T.th2 - 0.12, T.th2 + 0.1]; T.arcs = T.lbolt - 0.04;
  // earth: Brontes stands, Gaia wakes on "Earth", smiles on "hidden", the crack closes on "until then", Zeus nods; raise + cheer on "Those weapons"
  T.wake = T.earth2 - 0.06; T.smile = T.hidden - 0.02; T.close = [T.until - 0.06, T.then + 0.28]; T.nod = T.then + 0.06;
  T.raise = T.those2 - 0.08; T.cheer = T.raise + 0.08; T.pull0 = T.make - 0.1;
  // rule: lightning from his bolt on "ruler", from the clouds on "humans"; the humans shield their eyes
  T.strike1 = T.ruler - 0.03; T.strike2 = T.humans - 0.03; T.shield = T.gods - 0.1;
  return (c6t_t = T);
}

// ---------- 2. the worlds ----------
const c6t_f = (z, x, y) => [z, x / 1920, y / 1080];
const c6t_k3 = (t, f) => [t, ...f];
const c6t_gx = (from, to) => clamp((to - from) / 260, -1, 1);                     // a gaze direction (screen x) toward a point
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c6t_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// arm phases: [[t0, pose name | [x, y] | fn(t) -> [x, y], blend?], ...]; blends on an arc from the phase before (fns are evaluated now)
function c6t_ph(t, ph, blend = 0.3) {
  let k = 0; for (let i = 0; i < ph.length; i++) if (t >= ph[i][0]) k = i;
  const val = v => typeof v === 'function' ? v(t) : poseOf(v), cur = val(ph[k][1]);
  if (k === 0) return cur;
  const u = ease((t - ph[k][0]) / (ph[k][2] ?? blend)); if (u >= 1) return cur;
  const prev = val(ph[k - 1][1]), arc = Math.sin(u * Math.PI) * 0.12;
  return [lerp(prev[0], cur[0], u), lerp(prev[1], cur[1], u) - arc];
}
const c6t_pulse = (t, t0, d) => Math.sin(Math.PI * clamp((t - t0) / d));              // 0 -> 1 -> 0 over d seconds
// an open hand (palm up, four fingers and a thumb) or a closed fist drawn over the cast's hand dot
function c6t_hand(x, y, s, skin, open, dir = -1) {
  const ln = shade(skin, 0.55); X.fillStyle = skin; X.strokeStyle = ln; X.lineWidth = 3.4 * s;
  if (open) { for (let i = 0; i < 4; i++) { const a = -Math.PI / 2 + dir * (-0.55 + i * 0.36); ell(x + Math.cos(a) * 19 * s, y + Math.sin(a) * 19 * s, 5 * s, 10 * s, a + Math.PI / 2); X.fill(); X.stroke(); }
    ell(x + dir * 18 * s, y + 4 * s, 9 * s, 5 * s, dir * 0.5); X.fill(); X.stroke(); circ(x, y, 15 * s); X.fill(); X.stroke(); }
  else { circ(x, y, 17 * s); X.fill(); X.stroke(); for (let i = 0; i < 3; i++) line(x + dir * 4 * s, y - 9 * s + i * 7 * s, x + dir * 13 * s, y - 9 * s + i * 7 * s, 2.4 * s, ln); }
}
// a jagged arc of lightning between two points (re-jagged on twos)
function c6t_zig(t, x1, y1, x2, y2, a, w = 4, seed = 1, n = 7, amp = 18) {
  if (a <= 0) return; const tt = Math.floor(twos(t) * 12), pts = [[x1, y1]];
  for (let i = 1; i < n; i++) { const u = i / n, nx = -(y2 - y1), ny = x2 - x1, d = Math.hypot(nx, ny) || 1, k = (rnd(i * 7.3 + tt * 3.1 + seed) - 0.5) * 2 * amp;
    pts.push([lerp(x1, x2, u) + nx / d * k, lerp(y1, y2, u) + ny / d * k]); }
  pts.push([x2, y2]);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = `rgba(160,200,255,${0.45 * a})`; X.lineWidth = w * 3; P(pts, false); X.stroke();
  X.strokeStyle = `rgba(255,255,240,${a})`; X.lineWidth = w; P(pts, false); X.stroke(); X.restore();
}
function c6t_glow(x, y, r, col, a) { if (a <= 0) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
function c6t_fire(t, x, y, s, seed) {                                              // a watch-fire: a brazier with a flickering flame
  const tt = twos(t), fl = 1 + 0.2 * Math.sin(tt * 13 + seed) + 0.12 * Math.sin(tt * 7.3 + seed * 2);
  c6t_glow(x, y - 8 * s, 40 * s * fl, '255,160,70', 0.5);
  X.fillStyle = '#120c10'; P([[x - 7 * s, y], [x + 7 * s, y], [x + 4 * s, y + 8 * s], [x - 4 * s, y + 8 * s]]); X.fill();
  P([[x - 6 * s, y], [x - 2 * s, y - 16 * s * fl], [x + 1 * s, y - 8 * s], [x + 4 * s, y - 13 * s * fl], [x + 6 * s, y]]); X.fillStyle = '#ffb040'; X.fill();
  P([[x - 3 * s, y], [x, y - 9 * s * fl], [x + 3 * s, y]]); X.fillStyle = '#fff0a0'; X.fill();
}
function c6t_bird(x, y, sz, fl, col, lw = 3) { X.strokeStyle = col; X.lineWidth = lw; X.beginPath(); X.moveTo(x - sz, y - fl); X.quadraticCurveTo(x - sz * 0.4, y - sz * 0.4, x, y); X.quadraticCurveTo(x + sz * 0.4, y - sz * 0.4, x + sz, y - fl); X.stroke(); }

// ===== the ridge at dusk (ridge, need) =====
// the six side by side, left to right, all facing LEFT (far Othrys); no same-colour row: white, purple, black, sea green, wheat, orange
const C6T_SIBS = [{ f: ZEUS, x: 840, s: 0.5 }, { f: HERA, x: 940, s: 0.48 }, { f: HADES, x: 1040, s: 0.5 },
  { f: POSEIDON, x: 1140, s: 0.5 }, { f: DEMETER, x: 1240, s: 0.48 }, { f: HESTIA, x: 1340, s: 0.48 }];
const C6T_SIB_SKIN = ['#e8c09a', '#ecc8a4', '#c8b8a8', '#d8b090', '#e8c09a', '#e8c09a'];
function C6T_RG(x) { const b = 926 + 6 * Math.sin(x * 0.006 + 0.5); return x >= 660 ? b : 926 + 6 * Math.sin(660 * 0.006 + 0.5) + Math.pow((660 - x) / 100, 1.5) * 40; }   // the ridge top (falls away left of x 660)
const c6t_gust = t => 0.65 + 0.35 * Math.sin(twos(t) * 1.3) * Math.sin(twos(t) * 0.53 + 1);   // the wind's strength

function c6t_ridgeSky(t, flick) {
  const tt = twos(t), g = X.createLinearGradient(0, -100, 0, 760); g.addColorStop(0, '#2e2850'); g.addColorStop(0.45, '#7a4a76'); g.addColorStop(0.8, '#e08a5e'); g.addColorStop(1, '#f4b070');
  X.fillStyle = g; X.fillRect(-400, -300, 2800, 1700);
  layer(0.15, () => { c6t_glow(300, 600, 520, '255,190,120', 0.55);                          // the sun gone down behind Othrys
    for (let i = 0; i < 40; i++) { const x = rnd(i * 3.1) * 2300 - 200, y = -60 + rnd(i * 5.3) * 260, a = 0.3 + 0.5 * Math.abs(Math.sin(tt * 0.8 + i)); circ(x, y, 1.6 + rnd(i) * 1.4); X.fillStyle = `rgba(255,250,235,${a})`; X.fill(); } });   // first stars
  layer(0.25, () => { for (let i = 0; i < 9; i++) { const w = 260 + 200 * rnd(i * 2.2), x = ((rnd(i * 4.4) * 2600 - tt * (14 + 8 * rnd(i))) % 2600 + 2600) % 2600 - 400, y = 90 + rnd(i * 6.6) * 330;   // long clouds streaming left on the wind
    ell(x, y, w / 2, 14 + 10 * rnd(i)); X.fillStyle = `rgba(${i % 2 ? '250,176,160' : '170,120,170'},${0.42})`; X.fill(); } });
  if (flick > 0) { X.fillStyle = `rgba(220,220,255,${0.32 * flick})`; X.fillRect(-400, -300, 2800, 1300); }     // far thunder lights the sky
}
function c6t_othrys(t, flick) {                                                     // Kronos's mountain far off on the left (layer 0.55)
  const tt = twos(t);
  X.fillStyle = '#5a4870'; P([[-500, 900], [-200, 640], [20, 600], [140, 640], [700, 660], [1100, 610], [1500, 640], [1900, 600], [2400, 640], [2600, 900]]); X.fill();   // far violet range
  X.fillStyle = '#2a2236'; P([[-400, 940], [-60, 660], [120, 500], [250, 372], [330, 300], [400, 314], [470, 384], [600, 520], [760, 660], [980, 940]]); X.fill();
  X.strokeStyle = 'rgba(255,170,110,.5)'; X.lineWidth = 4; X.beginPath(); X.moveTo(110, 506); X.lineTo(250, 372); X.lineTo(330, 300); X.stroke();   // rim light from the sunk sun
  X.fillStyle = '#1a1424'; rr(296, 264, 110, 40, 3); X.fill(); P([[288, 266], [351, 236], [414, 266]]); X.fill();   // the hall on the summit
  X.fillStyle = '#0f0b16'; for (let k = 0; k < 5; k++) X.fillRect(304 + k * 22, 272, 6, 30);
  X.fillStyle = `rgba(255,190,100,${0.7 + 0.25 * Math.sin(tt * 5)})`; X.fillRect(346, 276, 10, 12);                // one lit window
  X.fillStyle = '#1e1828'; X.fillRect(206, 330, 290, 18); for (let k = 0; k < 15; k++) X.fillRect(206 + k * 20, 321, 10, 11);   // the rampart
  for (let i = 0; i < 3; i++) { const ph = (tt * 0.11 + i * 0.37) % 1, pp = ph < 0.5 ? ph * 2 : 2 - ph * 2, x = 236 + pp * 220, f = ph < 0.5 ? 1 : -1, y = 322 + Math.abs(Math.sin(tt * 6 + i * 2)) * 1.4;   // armoured shapes pacing (crest, spear)
    X.fillStyle = '#0c0812'; rr(x - 6, y - 22, 12, 20, 3); X.fill(); circ(x, y - 27, 6); X.fill(); P([[x - 5, y - 31], [x + 2 * f, y - 41], [x + 7 * f, y - 30]]); X.fillStyle = '#7a2420'; X.fill();
    line(x + 9 * f, y - 2, x + 9 * f, y - 50, 2.4, '#0c0812'); P([[x + 9 * f - 3.5, y - 50], [x + 9 * f, y - 59], [x + 9 * f + 3.5, y - 50]]); X.fillStyle = '#0c0812'; X.fill(); }
  for (const [fx, fy, k] of [[214, 318, 1], [490, 318, 2], [160, 454, 3], [540, 470, 4], [380, 560, 5]]) c6t_fire(t, fx, fy, 1.1, k);   // watch-fires
  for (let i = 0; i < 6; i++) { const an = tt * (0.55 + 0.13 * i) + i * 1.3, x = 350 + Math.cos(an) * (100 + 34 * (i % 3)), y = 196 + Math.sin(an) * 36 + i * 7;   // crows wheeling over the peak
    c6t_bird(x, y, 11, Math.sin(tt * 9 + i) * 6, '#16101c'); }
  if (flick > 0) c6t_zig(t, 470, 120, 430, 330, flick, 3, 5, 6, 14);                    // a far fork of lightning over Othrys
}
function c6t_ridgeLand(t) {
  const tt = twos(t), gu = c6t_gust(t);
  layer(0.7, () => { for (let k = 0; k < 3; k++) { const y = 690 + k * 34, x0 = ((tt * (10 + k * 6)) % 600);   // mist drifting in the valley
    for (let i = -2; i < 6; i++) { ell(i * 600 - x0 + k * 140, y, 360, 26); X.fillStyle = 'rgba(236,196,210,.16)'; X.fill(); } } });
  layer(0.82, () => { X.fillStyle = '#3c3048'; P([[-500, 1300], [-500, 820], [-100, 780], [260, 800], [520, 760], [800, 790], [1100, 760], [1500, 790], [1900, 770], [2400, 800], [2400, 1300]]); X.fill();   // the near hills below the ridge
    for (const [x, y, r] of [[60, 790, 26], [180, 800, 20], [420, 772, 24], [610, 770, 18]]) { line(x, y, x - 4, y - r * 1.6, 5, '#241c2c'); ell(x - 8 - gu * 4, y - r * 1.9, r, r * 0.8); X.fillStyle = '#2c2436'; X.fill(); } });
  // the ridge itself: dark turf with a warm rim of dusk light, a cleft (the way down) on its slope, rocks
  X.fillStyle = '#34402e'; X.beginPath(); X.moveTo(-300, 1400); for (let x = -300; x <= 2300; x += 20) X.lineTo(x, C6T_RG(x)); X.lineTo(2300, 1400); X.fill();
  X.strokeStyle = '#8a9a5a'; X.lineWidth = 5; X.beginPath(); for (let x = -300; x <= 2300; x += 20) X.lineTo(x, C6T_RG(x)); X.stroke();
  X.fillStyle = 'rgba(74,86,60,.45)'; for (let i = 0; i < 9; i++) { const x = rnd(i * 2.9) * 2300 - 200, y = C6T_RG(x) + 40 + rnd(i * 4.1) * 190; ell(x, y, 80 + 60 * rnd(i), 5 + 3 * rnd(i * 3)); X.fill(); }   // a few soft streaks of lighter turf
  { const x = 598, y = C6T_RG(598); X.fillStyle = '#120e12'; P([[x - 40, y + 30], [x - 20, y - 4], [x + 6, y - 10], [x + 30, y + 2], [x + 44, y + 40], [x + 10, y + 64], [x - 26, y + 60]]); X.fill(); X.strokeStyle = '#5a6040'; X.lineWidth = 4; X.stroke(); }   // the cleft
  for (const [x, w] of [[700, 34], [1500, 40], [1880, 30], [80, 50]]) { const y = C6T_RG(x); X.fillStyle = '#5a5a56'; P([[x - w, y + 8], [x - w * 0.6, y - w * 0.6], [x + w * 0.3, y - w * 0.8], [x + w, y + 8]]); X.fill(); X.strokeStyle = '#2a2a28'; X.lineWidth = 4; X.stroke(); }
  // a wind-bent tree on the right, its crown streaming left
  { const x = 1720, y = C6T_RG(1720), sw = Math.sin(tt * 2.2) * 6 * gu; X.strokeStyle = '#2a2018'; X.lineCap = 'round'; X.lineWidth = 26; X.beginPath(); X.moveTo(x, y + 6); X.quadraticCurveTo(x + 10, y - 150, x - 60 + sw, y - 290); X.stroke();
    X.lineWidth = 12; X.beginPath(); X.moveTo(x - 10, y - 170); X.quadraticCurveTo(x - 80, y - 210, x - 150 + sw * 1.4, y - 230); X.stroke();
    for (const [dx, dy, r, c] of [[-60, -300, 70, '#3a4a2a'], [-130, -270, 58, '#46562e'], [-10, -320, 52, '#3e4e2c'], [-180, -240, 44, '#4e5e34'], [-90, -340, 48, '#465a30']]) { ell(x + dx + sw * 1.6 - gu * 8, y + dy, r * 1.25, r * 0.8, -0.15); X.fillStyle = c; X.fill(); } }
}
function c6t_ridgeFront(t) {                                                       // grass along the ridge top bending left; seeds and leaves flying
  const tt = twos(t), gu = c6t_gust(t);
  X.lineCap = 'round';
  for (let i = 0; i < 260; i++) { const x = -200 + i * 9.2 + rnd(i * 1.7) * 7, y = C6T_RG(x) + 3 + rnd(i * 3.3) * 10, h = 16 + 16 * rnd(i * 5.1), lean = (0.55 + 0.35 * Math.sin(tt * 2.6 - x * 0.012)) * gu;
    X.strokeStyle = i % 3 === 0 ? '#9aa864' : i % 3 === 1 ? '#6e7e48' : '#56663a'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x - lean * h * 0.3, y - h * 0.6, x - lean * h * 0.9, y - h * (1 - lean * 0.3)); X.stroke(); }
  for (let i = 0; i < 22; i++) { const sp = 180 + 120 * rnd(i * 2.3), x = 2200 - ((rnd(i * 4.7) * 2600 + tt * sp) % 2600), y = 560 + rnd(i * 6.1) * 420 + Math.sin(tt * 3 + i) * 16;   // seeds and leaves on the wind
    ell(x, y, i % 3 ? 3 : 6, i % 3 ? 2 : 3, tt * 4 + i); X.fillStyle = i % 3 ? 'rgba(240,230,200,.7)' : '#7a6a2a'; X.fill(); }
}
// one of the six on the ridge at t: cast options + overlays ({ open, fist, point, heldBy })
function c6t_sib(t, k) {
  const T = c6t_T(), sb = C6T_SIBS[k], x = sb.x, y = C6T_RG(x), s = sb.s, A = (side, tx, ty) => c6t_arm(x, y, s, side, tx, ty);
  const o = { t, x, y, s, flip: true, L: 'rest', R: 'rest', brow: 0.5, mouth: 'flat', tilt: 0, lookUp: 0, look: 0 }, ov = {};
  const inNeed = t >= T.v.need.t;
  if (k === 0) {                                                                    // Zeus: determined; the row; then his empty hands
    o.flip = !(t >= T.turnR && t < T.turnL); o.tilt = -0.07 * ease((t - T.zeus1) / 0.3);
    if (!o.flip) { o.brow = 0; o.mouth = 'smile'; o.look = 0.4; }
    const handsL = () => A(-1, 790, 836), handsR = () => A(1, 812, 838);
    o.L = c6t_ph(t, [[0, 'rest'], [T.hands, handsL]], 0.35); o.R = c6t_ph(t, [[0, 'rest'], [T.hands + 0.04, handsR]], 0.35);
    if (inNeed) { const look = ease((t - T.hands) / 0.3) * (1 - ease((t - T.fists - 0.25) / 0.3));
      o.tilt = 0.3 * look + 0.04; o.lookUp = -0.9 * look; o.brow = t < T.fists ? -0.45 : 0.85; o.mouth = t < T.fists ? 'flat' : 'frown';
      if (t > T.hands + 0.2) { ov.open = t < T.fists; ov.fist = t >= T.fists; } }
  } else if (k === 1) {                                                             // Hera: worried; her hand on his arm on "sisters"; a glance
    o.brow = -0.5; o.mouth = 'flat';
    o.L = c6t_ph(t, [[0, 'rest'], [T.heraHand, () => A(-1, 878, 826)], [T.turnL + 0.45, 'rest']], 0.32);
    if (t > T.heraHand && t < T.turnL + 0.3) { o.mouth = 'smile'; o.brow = -0.2; }
    if (inNeed) { const gl = ease((t - T.heraGl) / 0.25); o.tilt = 0.12 * gl; o.look = -0.8 * gl; o.brow = -0.75; }
  } else if (k === 2) {                                                             // Hades: stern; a nod to Zeus; points down at the cell
    o.brow = 0.65; o.tilt = 0.14 * c6t_pulse(t, T.bro + 0.1, 0.5);
    o.L = c6t_ph(t, [[0, 'rest'], [T.point, () => A(-1, 990, 878)]], 0.28);
    if (t > T.point) { o.tilt = 0.22 * ease((t - T.point) / 0.3); o.lookUp = -0.7; ov.point = 1; }
  } else if (k === 3) {                                                             // Poseidon: his hand on Hades's shoulder; sets his jaw, a fist
    o.brow = 0.4; o.L = c6t_ph(t, [[0, () => A(-1, 1073, 790)], [T.jaw - 0.1, 'fist']], 0.3);
    if (t > T.turnR && t < T.turnL) o.mouth = 'smile';
    if (t > T.jaw) { o.brow = 1; o.mouth = 'frown'; o.tilt = 0.1 * ease((t - T.jaw) / 0.2); ov.fist = 1; }
  } else if (k === 4) {                                                             // Demeter: hand in hand with Hestia; a hand to her heart
    o.brow = -0.45; o.R = A(1, 1290, 862);
    if (t > T.turnR && t < T.turnL + 0.2) o.mouth = 'smile';
    o.L = c6t_ph(t, [[0, 'rest'], [T.jaw - 0.2, () => A(-1, 1236, 838)]], 0.3);
    if (inNeed) o.brow = -0.8;
  } else {                                                                          // Hestia: hand in hand with Demeter; looks at her
    o.brow = -0.4; o.L = A(-1, 1290, 862);
    if (t > T.turnR && t < T.turnL + 0.2) o.mouth = 'smile';
    if (inNeed) { o.look = -0.6; o.tilt = 0.08; o.brow = -0.75; }
  }
  return { o, ov };
}
function c6t_six(t) {
  const out = [];
  for (let k = 0; k < 6; k++) { const { o, ov } = c6t_sib(t, k), g = C6T_SIBS[k].f(o), sk = C6T_SIB_SKIN[k], s = o.s; out.push(g);
    if (ov.open || ov.fist) for (const h of g.hands) c6t_hand(h[0], h[1], s, sk, !!ov.open, o.flip ? -1 : 1);
    if (ov.point) { const [hx, hy] = g.hands[0]; line(hx - 4 * s, hy + 10 * s, hx - 12 * s, hy + 34 * s, 9 * s, shade(sk, 0.55)); line(hx - 4 * s, hy + 10 * s, hx - 12 * s, hy + 34 * s, 6 * s, sk); }   // the pointing finger
    if (k === 5) { const [hx, hy] = g.hands[0]; circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }   // the joined hands
  }
  return out;
}
function c6t_flick(t) { const T = c6t_T(), d = t - T.flick; return d < 0 || d > 0.5 ? 0 : (d < 0.06 ? d / 0.06 : 1 - (d - 0.06) / 0.44) * (0.7 + 0.3 * Math.sin(d * 60)); }
function c6t_ridgeWorld(t) {
  const fk = c6t_flick(t);
  c6t_ridgeSky(t, fk);
  layer(0.55, () => c6t_othrys(t, fk));
  c6t_ridgeLand(t);
  const gs = c6t_six(t);
  c6t_ridgeFront(t);
  return gs;
}

// ===== the cell deep under the earth (enter .. earth; also drawn small inside the cutaway) =====
const C6T_GS = 0.8, C6T_GY = 930, C6T_GX = [880, 1130, 1380], C6T_SKIN = ['#c49a7a', '#b88e6e', '#cfa584'];
const C6T_STAPLE = C6T_GX.map(x => [x - 118, 948]);                                // iron rings set into the floor slab in front of each giant
const C6T_ZS = 0.5, C6T_ZY = 940, C6T_DOOR = { x: 460, y: 880 }, C6T_GAIA = { x: 960, y: 320, s: 0.8 };
const C6T_POOL = { x: 1700, y: 1004, rx: 120 }, C6T_BS = C6T_ZS * 1.15;             // the bolt's size in a hand (as c6_call)
const C6T_SEAM = [[700, 500], [713, 556], [695, 618], [711, 690], [697, 760], [709, 828], [702, 884]];   // the hidden crack up the wall beside Gaia
const C6T_GASH = [[642, 897], [668, 893], [690, 899], [712, 894], [738, 900], [766, 896]];               // ... and across the floor
const C6T_HANDLE0 = [690, 800];                                                    // where Brontes holds the bolt out (its handle)

function c6t_zx(t) { const T = c6t_T(); let x = lerp(C6T_DOOR.x + 8, 745, ease((t - T.walk0) / (T.walk1 - T.walk0)));
  x = lerp(x, 720, ease((t - T.zback[0]) / (T.zback[1] - T.zback[0]))); return lerp(x, 610, ease((t - T.zstep[0]) / (T.zstep[1] - T.zstep[0]))); }
function c6t_light(t) { const T = c6t_T(); return 0.12 * ease((t - T.hit) / 0.4) + 0.3 * ease((t - T.set) / 0.6) + 0.12 * ease((t - T.strike) / 0.3) + 0.12 * ease((t - T.grab) / 0.4) + 0.42 * ease((t - T.raise) / 0.3); }
function c6t_crackSt(t) {                                                          // { open, glow, close (top-down), boltIn }
  const T = c6t_T(), op = t < T.strike ? 0 : Math.min(1.08, spring(t - T.strike));
  const close = ease((t - T.close[0]) / (T.close[1] - T.close[0]));
  return { open: op * (1 - close), glow: t < T.strike ? 0.07 + 0.05 * Math.sin(twos(t) * 3) : (t < T.lift1 ? 1 : lerp(1, 0.55, ease((t - T.lift1) / 0.8))) * (1 - close), close, boltIn: t >= T.strike && t < T.lift0 };
}
// Zeus in the cell: out of the tunnel, the strike, proud, the step back, the bolt, the raise
function c6t_zst(t) {
  const T = c6t_T(), x = c6t_zx(t), s = C6T_ZS, crouch = t > T.hit - 0.08 && t < T.zup, drop = crouch ? 88 * s : 0;
  const walk = (t > T.walk0 + 0.04 && t < T.walk1 - 0.08) || (t > T.zback[0] && t < T.zback[1] - 0.06) || (t > T.zstep[0] + 0.04 && t < T.zstep[1] - 0.08) ? 3 : 0;
  const A = (tx, ty) => c6t_arm(x, C6T_ZY, s, 1, tx, ty, drop);
  const R = c6t_ph(t, [[0, 'rest'], [T.wind, [0.32, -1]], [T.hit - 0.1, () => A(791, 921)], [T.zup, 'rest'],
    [T.reach, () => A(C6T_HANDLE0[0], C6T_HANDLE0[1])], [T.grab + 0.28, () => A(664, 806)], [T.raise, [0.24, -1]]], 0.22);
  const L = c6t_ph(t, [[0, 'rest'], [T.hit - 0.1, [0.45, 0.25]], [T.zup, 'rest'], [T.set, 'hips'], [T.hand - 0.1, 'rest'], [T.flare - 0.04, 'block'], [T.flare + 0.6, 'rest'],
    [T.zstep[0], [0.35, 0.6]], [T.zstep[1] + 0.1, 'rest'], [T.raise, 'fist']], 0.26);
  const st = { x, body: crouch ? 'crouch' : 'stand', walk, L, R, brow: -0.5, mouth: 'flat', eyes: 'open', lookUp: 0.3, tilt: 0, acc: null, dim: 0,
    glow: t > T.grab ? 'rgba(255,244,170,.42)' : 'rgba(255,236,190,.26)' };
  if (t < T.walk0) st.dim = 0.45;                                                   // still in the tunnel's dark mouth
  if (t > T.hit - 0.1 && t < T.hit + 0.35) { st.brow = -1; st.mouth = 'yell'; st.lookUp = 0; }
  if (t >= T.zup) { st.lookUp = 0.75; st.tilt = -0.12; st.brow = -0.3; }
  if (t >= T.set) { st.mouth = 'smile'; st.brow = 0; st.tilt = -0.14; }               // proud on "set them free"
  st.tilt += 0.16 * c6t_pulse(t, T.bow0 + 0.05, 0.6);                               // his nod back as they bow
  if (t > T.clap && t < T.clap + 0.35) st.eyes = 'big';
  if (t > T.snap && t < T.snap + 0.35) st.eyes = 'big';
  if (t > T.flare && t < T.flare + 0.55) st.eyes = 'closed';
  if (t >= T.v.gift.t) { st.lookUp = 0.2; st.tilt = 0; st.brow = 0.2; st.mouth = 'flat'; }
  if (t > T.strike && t < T.strike + 0.6) { st.eyes = 'big'; st.acc = '!'; st.brow = 0.8; }
  if (t > T.lift0) { st.eyes = 'big'; st.mouth = 'O'; st.brow = 0.6; st.lookUp = 0.3; }
  if (t > T.grab + 0.3) { st.eyes = t < T.crash[1] + 0.3 ? 'big' : 'open'; st.mouth = 'smile'; st.brow = t < T.crash[1] + 0.3 ? 0.4 : -0.6; st.lookUp = 0.4; }
  if (t > T.wake) { st.lookUp = 0.95; st.tilt = -0.24; st.mouth = t < T.smile ? 'O' : 'smile'; st.brow = 0.35; st.eyes = 'open'; }
  st.tilt += 0.2 * c6t_pulse(t, T.nod, 0.5);
  if (t > T.raise) { st.brow = -0.75; st.mouth = 'smile'; st.lookUp = 0.9; st.tilt = -0.2; }
  return st;
}
// one Cyclops at t: { x, y, body, flip, L, R, tilt, lid, gx, gy, brow, mouth, dy, es, shine, walk, chained, dim }
function c6t_gs(t, i) {
  const T = c6t_T(), s = C6T_GS, x0 = C6T_GX[i];
  let x = x0; if (i === 0) x = lerp(lerp(lerp(x0, 835, ease((t - T.step0) / (T.step1 - T.step0))), 790, ease((t - T.bstep[0]) / (T.bstep[1] - T.bstep[0]))), x0 + 35, ease((t - T.bback[0]) / (T.bback[1] - T.bback[0])));
  const st = { i, x, y: C6T_GY, flip: true, body: 'kneel', tilt: 0.42, lid: 0.55, gx: -0.3, gy: 0.7, brow: 0.25, mouth: 'frown', dy: 0, es: 1, shine: 0, chained: t < T.burst[i],
    walk: i === 0 && ((t > T.step0 && t < T.step1) || (t > T.bstep[0] && t < T.bstep[1]) || (t > T.bback[0] && t < T.bback[1])) ? 2.6 : 0, dim: lerp(0.16, 0, clamp(c6t_light(t))) };
  st.lean = 0.55 - 0.12 * c6t_pulse(t, T.tug, 0.85) - 0.25 * ease((t - T.lift[i]) / 0.35) - 0.16 * ease((t - T.burst[i]) / 0.25);   // kneeling: bent over the knees; up a little as heads lift; upright once free
  if (t >= T.rise[i]) st.body = 'stand';
  if (i === 0 && t >= T.crouch && t < T.bback[0]) { st.body = 'crouch'; st.lean = lerp(0.42, 0.12, ease((t - T.lift0) / 0.4)); }   // down on his knees at the crack (drawn by c6t_kneel too)
  const drop = st.body === 'kneel' ? 62 * s : st.body === 'crouch' ? 88 * s : 0, A = (side, tx, ty) => () => c6t_arm(st.x, st.y, s, side, tx, ty, drop);
  const zx = c6t_zx(t);
  // arms
  const chL = A(-1, x - 58, 884), chR = A(1, x - 26, 888), tgL = A(-1, x - 48, 856), tgR = A(1, x - 14, 860);   // chained wrists hang in front of the knees
  const rubL = A(-1, x - 64, 770), rubR = () => c6t_arm(st.x, st.y, s, 1, st.x - 44 + 9 * Math.cos(t * 9 + i), 778 + 6 * Math.sin(t * 9 + i), drop);
  const Lp = [[0, chL], [T.tug, tgL], [T.tug + 0.22, chL], [T.tug + 0.46, tgL], [T.tug + 0.68, chL], [T.burst[i], A(-1, x - 86, 842)], [T.burst[i] + 0.42, A(-1, x - 54, 834)],
    [T.rise[i], 'rest'], [T.rub0 + i * 0.06, rubL], [T.rub1, 'rest']];
  const Rp = [[0, chR], [T.tug, tgR], [T.tug + 0.22, chR], [T.tug + 0.46, tgR], [T.tug + 0.68, chR], [T.burst[i], A(1, x + 34, 836)], [T.burst[i] + 0.42, A(1, x - 18, 840)],
    [T.rise[i], 'rest'], [T.rub0 + i * 0.06 + 0.04, rubR], [T.rub1, 'rest']];
  if (i === 0) {
    Lp.push([T.hand - 0.22, () => c6t_arm(st.x, st.y, s, -1, zx + 30, 789, drop)], [T.handOff, 'rest'], [T.clap - 0.26, A(-1, x - 104, 734)], [T.clap - 0.04, A(-1, x - 60, 748)], [T.clap + 0.34, 'rest'],
      [T.wind2, A(-1, 800, 650), 0.3], [T.strike - 0.1, A(-1, 714, 890), 0.1], [T.plunge, A(-1, 707, 900), 0.12], [T.lift0, A(-1, C6T_HANDLE0[0], C6T_HANDLE0[1] - 32), 0.4],
      [T.release + 0.04, 'rest', 0.35], [T.cheer, 'cheer', 0.25]);
    Rp.push([T.clap - 0.26, A(1, x + 12, 740)], [T.clap - 0.04, A(1, x - 50, 750)], [T.clap + 0.34, 'rest'], [T.crouch, A(1, 752, 846)], [T.bback[0], 'rest'], [T.cheer + 0.06, 'cheer']);
  } else if (i === 1) {
    Lp.push([T.snap - 0.26, A(-1, x - 92, 640)], [T.snap + 0.62, 'rest'], [T.lift0 + 0.1, 'fist'], [T.v.bolt.t + 0.6, 'rest'], [T.cheer + 0.05, 'cheer']);
    Rp.push([T.joy, 'hips'], [T.joy1 + 0.2, 'rest'], [T.cheer + 0.1, 'cheer']);
  } else {
    Lp.push([T.lift0 + 0.16, [0.9, -0.15]], [T.v.bolt.t + 0.5, 'rest'], [T.cheer + 0.1, 'cheer']);
    Rp.push([T.joy, 'hips'], [T.joy1 + 0.2, 'rest'], [T.flare - 0.1, 'shrug'], [T.flare + 0.6, 'rest'], [T.cheer + 0.04, 'cheer']);
  }
  st.L = c6t_ph(t, Lp, 0.3); st.R = c6t_ph(t, Rp, 0.3);
  // faces (c6t_eye: lid 0 open .. 1 shut; brow > 0 raised, < 0 a frown V; gx/gy the gaze in screen directions)
  if (t > T.tug && t < T.tug + 0.85) { st.brow = -0.7; st.lid = 0.3; st.tilt = 0.3; }
  if (t >= T.lift[i]) { const u = ease((t - T.lift[i]) / 0.35); st.tilt = lerp(0.42, 0.04, u); st.lid = lerp(0.55, 0.08, u); st.gx = c6t_gx(x, zx); st.gy = 0.3; st.brow = 0.6; st.mouth = 'flat'; st.shine = u; }
  if (t >= T.burst[i]) { st.lid = 0; st.brow = 1; st.mouth = 'O'; st.dy = -10 * Math.exp(-(t - T.burst[i]) * 7) * Math.cos((t - T.burst[i]) * 16); }
  if (t >= T.burst[i] + 0.42) { st.gy = 0.95; st.gx = -0.3; st.lid = 0.12; st.brow = 0.85; st.tilt = 0.2; }
  if (t >= T.v.free.t) { st.gx = c6t_gx(x, zx); st.gy = 0.55; st.tilt = 0.1; st.lid = 0; st.brow = 1; st.mouth = 'O'; }     // surprised: "and set them free"
  if (t >= T.rise[i]) { const d = t - T.rise[i]; st.dy = d < 0.5 ? -12 * Math.exp(-d * 6) * Math.cos(d * 14) : 0; }
  if (t >= T.rub0) { st.gy = 0.85; st.gx = -0.4; st.lid = 0.2; st.brow = 0.6; st.mouth = 'smile'; st.tilt = 0.16; }
  if (i === 0 && t > T.ahh && t < T.ahh + 0.62) { st.lid = 1; st.mouth = 'O'; st.tilt = -0.16; st.brow = 0.7; }
  if (t >= T.joy) { st.mouth = 'smile'; st.lid = 0.35; st.brow = 0.75; st.tilt = 0;
    if (i === 0) { st.flip = t >= T.joy1; st.gx = t < T.joy1 ? 1 : c6t_gx(x, zx); } else st.gx = -1; st.gy = t < T.joy1 ? 0 : 0.6; }
  if (t >= T.joy1) { st.gx = c6t_gx(st.x, zx); st.gy = 0.65; st.lid = 0.15; }
  if (t > T.bow0 && t < T.bow1 + 0.25) { const u = c6t_pulse(t, T.bow0, T.bow1 + 0.25 - T.bow0); st.tilt = 0.4 * Math.min(1, u * 1.6); st.lid = u > 0.3 ? 1 : 0.2; }
  if (t >= T.v.names_again.t) { st.mouth = 'smile'; st.lid = 0.22; st.brow = 0.65; st.gy = 0.15;
    const look = t < T.snap - 0.1 ? C6T_GX[0] - 80 : t < T.flare - 0.08 ? C6T_GX[1] - 92 : C6T_GX[2];   // eyes on whoever acts his name
    st.gx = i === 0 && t < T.snap - 0.1 ? 0.2 : c6t_gx(st.x, look); }
  if (t > T.clap && t < T.clap + 0.4 && i > 0) st.dy = -9 * c6t_pulse(t, T.clap, 0.3);  // the boom makes the others hop
  if (t > T.flare && t < T.flare + 0.7) { if (i === 2) { st.lid = 0; st.es = 1.25; st.brow = 1; } else st.lid = 0.62; }
  if (t >= T.v.gift.t) { st.gx = c6t_gx(st.x, 705); st.gy = 0.7; st.mouth = 'flat'; st.lid = 0.1; st.brow = 0.4; if (i === 0) st.tilt = 0.12; }
  if (t > T.strike) { st.lid = 0; st.brow = 1; st.mouth = 'O'; }
  if (t > T.lift1) { st.mouth = 'smile'; st.lid = 0.1; st.gx = c6t_gx(st.x, 660); st.gy = 0.3; }
  if (t > T.crash[0] && t < T.crash[1] + 0.6) st.lid = 0.55;
  if (t > T.wake) { st.gx = c6t_gx(st.x, 960); st.gy = -1; st.mouth = t < T.smile ? 'O' : 'smile'; st.lid = 0; st.brow = 0.9; st.tilt = -0.12; }
  if (t > T.raise) { st.gx = c6t_gx(st.x, 660); st.gy = -0.7; st.mouth = 'yell'; st.lid = 0.3; st.brow = 0.8; st.tilt = -0.1; }
  return st;
}
// the one round eye, redrawn over the cast's: lids, a gaze, one heavy red-brown brow (from c2_cyclopes's c2c_eye); shine = his light caught in it
function c6t_eye(t, g, st) {
  const s = C6T_GS, f = st.flip ? -1 : 1, tl = (st.tilt || 0) * f, sk = st.dim > 0 ? mixHex(C6T_SKIN[st.i], '#0b0b14', st.dim) : C6T_SKIN[st.i], c = Math.cos(tl), sn = Math.sin(tl);
  const ox = f * 8 * s, oy = -4 * s, ex = g.head[0] + ox * c - oy * sn, ey = g.head[1] + ox * sn + oy * c;
  let lid = st.lid; if (lid < 0.9 && blinkAt(t, 60 + st.i)) lid = 1;
  if (st.es > 1.05) c6t_glow(ex, ey, 150, '255,226,140', 0.75 * (st.es - 1) * 4);       // Arges's eye blazes on "Bright"
  X.save(); X.translate(ex, ey); X.rotate(tl); X.scale(st.es, st.es);
  const a = 24 * s, b = 20 * s;
  ell(0, 0, a + 3 * s, b + 3 * s); X.fillStyle = sk; X.fill();
  if (lid >= 0.96) { X.beginPath(); X.moveTo(-a, 0); X.quadraticCurveTo(0, 8 * s, a, 0); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke(); }
  else {
    ell(0, 0, a, b); X.fillStyle = st.es > 1.05 ? '#fffbe0' : '#fbf6e8'; X.fill();
    const px = clamp(st.gx, -1, 1) * 13 * s, py = clamp(st.gy, -1, 1) * 9 * s;
    circ(px, py, 9 * s); X.fillStyle = DARK; X.fill(); circ(px - 3 * s, py - 3.2 * s, 2.6 * s * (1 + st.shine * 0.5)); X.fillStyle = '#fff'; X.fill();
    if (st.shine > 0) { circ(px + 3.4 * s, py + 2.6 * s, 1.6 * s * st.shine); X.fillStyle = '#ffe8b0'; X.fill(); }
    if (lid > 0.02) { X.save(); ell(0, 0, a, b); X.clip(); const ly = -b + 2 * b * lid; X.fillStyle = sk; X.fillRect(-a - 2, -b - 2, 2 * a + 4, ly + b + 2);
      X.beginPath(); X.moveTo(-a, ly + 3 * s); X.quadraticCurveTo(0, ly - 2 * s, a, ly + 3 * s); X.lineWidth = 4 * s; X.strokeStyle = shade(C6T_SKIN[st.i], 0.55); X.stroke(); X.restore(); }
    ell(0, 0, a, b); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke();
  }
  const br = st.brow || 0, by = -b - 9 * s - Math.max(0, br) * 7 * s;
  X.beginPath(); X.moveTo(-a - 4 * s, by + 6 * s); X.quadraticCurveTo(0, by - 8 * s * Math.max(0, br) + (br < 0 ? -br * 14 * s : -4 * s), a + 4 * s, by + 6 * s);
  X.lineWidth = 7 * s; X.strokeStyle = '#5a2416'; X.stroke();
  X.restore();
  return [ex, ey];
}
// a chain that reads as a chain: face-on rings with a hole, side-on bars, alternating
function c6t_chain(x1, y1, x2, y2, s = 1, sag = 0) {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (24 * s))), a = Math.atan2(y2 - y1, x2 - x1);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag;
    X.save(); X.translate(cx, cy); X.rotate(a);
    if (i % 2 === 0) { ell(0, 0, 15 * s, 9 * s); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = '#8e8c98'; X.stroke(); }
    else { rr(-15 * s, -3.6 * s, 30 * s, 7.2 * s, 3.6 * s); X.fillStyle = '#74727e'; X.fill(); X.lineWidth = 2.6 * s; X.strokeStyle = '#18161c'; X.stroke(); }
    X.restore(); }
}
function c6t_cuff(h, sh, s) {                                                      // an iron cuff round the wrist (just above the hand, toward the shoulder)
  const a = Math.atan2(h[1] - sh[1], h[0] - sh[0]), cx = h[0] - Math.cos(a) * 15 * s, cy = h[1] - Math.sin(a) * 15 * s;
  X.save(); X.translate(cx, cy); X.rotate(a); rr(-9 * s, -17 * s, 18 * s, 34 * s, 5 * s); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#18161c'; X.stroke();
  circ(0, -10 * s, 2.6 * s); circ(0, 10 * s, 2.6 * s); X.fillStyle = '#9a98a4'; X.fill(); X.restore();
  return [cx, cy];
}
function c6t_staple(x, y) {                                                        // an iron ring stapled into a floor slab
  ell(x, y + 6, 40, 11); X.fillStyle = '#2a2224'; X.fill(); rr(x - 22, y - 2, 44, 12, 4); X.fillStyle = '#3e3a44'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#141216'; X.stroke();
  X.beginPath(); X.arc(x, y - 2, 13, Math.PI, 0); X.lineWidth = 9; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5; X.strokeStyle = '#8e8c98'; X.stroke();
}
// a giant drawn at t with his eye, cuffs and chains (or the broken stubs swinging from the cuffs)
// a Cyclops KNEELING on the floor, drawn here (review 30 Nov: the cast's kneel keeps the full tunic standing up behind the legs like a
// chair back). Side-on: knees on the floor in front, shins and soles behind on the floor, the torso leaning forward over the knees by
// st.lean, the tunic following the bent body (a short skirt over the thighs), the apron down its front, the head bowed (below a
// standing man's shoulders) and the hands where st.L / st.R put them (the same targets as the cast's kneel). Returns god()'s shape + sh.
function c6t_kneel(t, i, st) {
  const s = C6T_GS, f = st.flip ? -1 : 1, x = st.x, G = st.y + st.dy, lean = st.lean, dim = st.dim, br = Math.sin(twos(t) * 2.4 + 60 + i) * 2.4 * s;
  const tone = c => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c), sk = tone(C6T_SKIN[i]), tu = tone('#6a4a32'), ap = tone('#3a2a1e'), lg = tone('#3a3a48');
  const sa = Math.sin(lean), ca = Math.cos(lean), d = [f * sa, -ca], nf = [f * ca, sa];               // d: hip -> shoulder; nf: the front (belly) side
  const H = [x - f * 22 * s, G - 84 * s], K = [x + f * 50 * s, G - 13 * s], Ft = [x - f * 92 * s, G - 9 * s];
  const S = [H[0] + d[0] * 138 * s, H[1] + d[1] * 138 * s + br], hw = 54 * s;
  const at = (q, k, n) => [q[0] + d[0] * k + nf[0] * n, q[1] + d[1] * k + nf[1] * n];
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  ell(x, G + 4, 96 * s, 12 * s); X.fillStyle = `rgba(0,0,0,${0.22 * (1 - dim * 0.5)})`; X.fill();       // floor shadow
  for (const k of [1, 0]) { const o = k ? -f * 9 * s : 0, c = k ? shade(lg, 0.8) : lg;                 // legs: thigh down to the knee on the floor, shin back along it, sole up
    line(H[0] + o, H[1], K[0] + o, K[1], 34 * s, c); line(K[0] + o, K[1], Ft[0] + o, Ft[1], 31 * s, c);
    ell(Ft[0] + o - f * 12 * s, Ft[1] + 1 * s, 24 * s, 11 * s); X.fillStyle = tone(k ? '#222228' : '#2a2a30'); X.fill(); }
  // the tunic: one bent shape, hunched back -> shoulders -> chest -> belly, then its short skirt over the thighs to the knee
  const hb = at(H, -6 * s, -hw - 6 * s), sb = at(S, 0, -hw), sf = at(S, 0, hw * 0.92), hf = at(H, 14 * s, hw + 4 * s);
  X.beginPath(); X.moveTo(hb[0], hb[1]);
  const cb = at([(H[0] + S[0]) / 2, (H[1] + S[1]) / 2], 0, -hw - 22 * s); X.quadraticCurveTo(cb[0], cb[1], sb[0], sb[1]);   // the hunched back
  const ct = at(S, 34 * s, 0); X.quadraticCurveTo(ct[0], ct[1], sf[0], sf[1]);                        // round over the shoulders
  X.lineTo(hf[0], hf[1]);
  X.lineTo(x + f * 16 * s, G - 54 * s); X.quadraticCurveTo(x - f * 16 * s, G - 36 * s, x - f * 52 * s, G - 40 * s);   // the skirt's hem at mid-thigh (knees and shins show)
  X.quadraticCurveTo(x - f * 84 * s, G - 48 * s, hb[0], hb[1]); X.closePath();
  X.fillStyle = tu; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(tu, 0.5); X.stroke();
  const a1 = at(S, -34 * s, 12 * s), a2 = at(S, -34 * s, hw * 0.92 - 2 * s), a3 = at(H, 10 * s, hw + 2 * s);  // the apron down the chest and over the lap
  P([a1, a2, a3, [x + f * 16 * s, G - 55 * s], [x - f * 8 * s, G - 48 * s], at(H, 0, 8 * s)]); X.fillStyle = ap; X.fill();
  // arms: bare, from the shoulders to the targets the phases give (the cast kneel's shoulder frame), elbows bent back and down
  const L = 150 * s, csy = G - 290 * s + (st.body === 'crouch' ? 88 : 62) * s + 12 * s, hands = [], sh = [];   // the phases' targets were set in the cast pose's shoulder frame
  for (const [side, pv] of [[1, st.R], [-1, st.L]]) {
    const [px, py] = poseOf(pv), sx = S[0] + side * 12 * s, sy = S[1] + 14 * s;
    let tx = x + side * 58 * s + side * px * L, ty = csy + py * L;
    const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy) || 1; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
    const m = Math.min(dd, L * 0.98) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), mx = (sx + tx) / 2, my = (sy + ty) / 2, nx = -dy / dd, ny = dx / dd;
    const e1 = [mx + nx * h * 0.9, my + ny * h * 0.9], e2 = [mx - nx * h * 0.9, my - ny * h * 0.9];
    const sc = e => -(e[0] - mx) * f + (e[1] - my) * 0.6, [ex, ey] = sc(e1) >= sc(e2) ? e1 : e2;
    const c = side === 1 ? shade(sk, 0.86) : sk;
    line(sx, sy, ex, ey, 30 * s, side === 1 ? shade(tu, 0.8) : shade(tu, 0.9)); line(ex, ey, tx, ty, 26 * s, c);
    circ(tx, ty, 17 * s); X.fillStyle = c; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
    hands[side === 1 ? 1 : 0] = [tx, ty]; sh[side === 1 ? 1 : 0] = [sx, sy];
  }
  // neck and head, bowed about the neck by the lean + st.tilt (c6t_eye is given the same angle)
  const N = at(S, 10 * s, 0), th = f * (st.tilt + lean * 0.8), R = 58 * s, hx = N[0], hy = N[1] - 54 * s;
  X.save(); X.translate(N[0], N[1]); X.rotate(th); X.translate(-N[0], -N[1]);
  rr(hx - 16 * s, N[1] - 22 * s, 32 * s, 30 * s, 8 * s); X.fillStyle = sk; X.fill();
  circ(hx, hy, R); X.fillStyle = sk; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
  const mx = hx + f * 12 * s, my = hy + 28 * s, top = hy + R * 0.62, inn = my + 7 * s, sx2 = R * 0.86;   // the beard below the mouth (cast beardLow), short
  P([[hx - sx2, top], [hx - R * 0.7, hy + R * 1.4], [hx, hy + R * 1.75], [hx + R * 0.7, hy + R * 1.4], [hx + sx2, top], [mx + R * 0.36, inn], [mx - R * 0.36, inn]]); X.fillStyle = tone('#a8442a'); X.fill();
  const kind = st.mouth || 'flat';
  if (kind === 'O' || kind === 'yell') { const a = kind === 'yell' ? 1 : 0.6; ell(mx, my + 3 * s, (9 + 6 * a) * s, (3 + 12 * a) * s); X.fillStyle = '#5a1e1e'; X.fill(); }
  else { const c = kind === 'smile' ? 8 : kind === 'frown' ? -8 : 0; X.beginPath(); X.moveTo(mx - 14 * s, my); X.quadraticCurveTo(mx, my + c * s, mx + 14 * s, my); X.lineWidth = 3.2 * s; X.strokeStyle = tone(mixHex(C6T_SKIN[i], '#5a3028', 0.35)); X.stroke(); }
  X.restore(); X.restore();
  const rot = (px, py) => [N[0] + (px - N[0]) * Math.cos(th) - (py - N[1]) * Math.sin(th), N[1] + (px - N[0]) * Math.sin(th) + (py - N[1]) * Math.cos(th)];
  const [rhx, rhy] = rot(hx, hy), [rmx, rmy] = rot(mx, my);
  return { head: [rhx, rhy], R, hands, mouth: [rmx, rmy], top: rhy - R, sh };
}
function c6t_giant(t, i) {
  const T = c6t_T(), st = c6t_gs(t, i), s = C6T_GS;
  const kn = st.body === 'kneel' || st.body === 'crouch', g = kn ? c6t_kneel(t, i, st) : CYCLOPS(i, { t, x: st.x, y: st.y + st.dy, s, flip: st.flip, pose: st.body, L: st.L, R: st.R, tilt: st.tilt, mouth: st.mouth, eyes: 'open', blink: false, look: 0, walk: st.walk, dim: st.dim });
  g.eye = c6t_eye(t, g, kn ? { ...st, tilt: st.tilt + st.lean * 0.8 } : st); g.st = st;
  const drop = st.body === 'kneel' ? 62 * s : st.body === 'crouch' ? 88 * s : 0, shY = st.y + st.dy - 290 * s + drop + 12 * s;
  const [sx, sy] = C6T_STAPLE[i], tg = t > T.tug && t < T.tug + 0.8 ? 1 : 0;
  g.hands.forEach((h, j) => {
    const cf = c6t_cuff(h, g.sh ? g.sh[j] : [st.x + (j ? 1 : -1) * 58 * s, shY], s);
    if (st.chained) c6t_chain(sx + (j ? 6 : -6), sy - 8, cf[0], cf[1] + 6, 1, tg ? 0 : 10);
    else { const sw = Math.sin(twos(t) * 3 + i * 2 + j) * 10 * Math.exp(-Math.max(0, t - T.burst[i]) * 0.6) + Math.sin(twos(t) * 1.7 + j) * 3;   // the broken links still on the cuff
      c6t_chain(cf[0], cf[1] + 8, cf[0] + sw, cf[1] + 50, 1); }
  });
  return g;
}
function c6t_staples(t) {                                                          // the floor rings, with their stubs once the chains have burst
  const T = c6t_T();
  C6T_STAPLE.forEach(([x, y], i) => { c6t_staple(x, y); if (t >= T.burst[i]) { c6t_chain(x - 6, y - 6, x + 26, y - 30, 1); c6t_chain(x + 6, y - 6, x + 44, y - 18, 1); } });
}
// the strike: a flash where the fist meets the chain, links flying, a crack of light running right along the floor to burst the others
function c6t_burst(t) {
  const T = c6t_T();
  const d0 = t - T.hit; if (d0 >= 0 && d0 < 0.9) { const xr = lerp(C6T_STAPLE[0][0], C6T_STAPLE[2][0] + 30, clamp(d0 / 0.34)), a = 1 - clamp((d0 - 0.4) / 0.5);
    X.save(); X.lineCap = 'round'; X.strokeStyle = `rgba(255,236,180,${a})`; X.lineWidth = 6; X.beginPath(); X.moveTo(C6T_STAPLE[0][0], 958);
    for (let x = C6T_STAPLE[0][0]; x < xr; x += 26) X.lineTo(x, 958 + (rnd(Math.floor(x / 26)) - 0.5) * 16); X.stroke(); X.restore(); }
  C6T_STAPLE.forEach(([sx, sy], i) => { const d = t - T.burst[i]; if (d < 0 || d > 0.9) return; const bx = sx + 34, by = sy - 34;
    c6t_glow(bx, by, 110, '255,240,200', 0.95 * (1 - d / 0.9));
    for (let n = 0; n < 10; n++) { const an = -Math.PI * (0.06 + 0.88 * rnd(n * 3 + i)), v = 300 + 260 * rnd(n + i * 7), px = bx + Math.cos(an) * v * d, py = by + Math.sin(an) * v * d + 700 * d * d;
      X.save(); X.translate(px, py); X.rotate(d * 11 + n); ell(0, 0, 13, 8); X.lineWidth = 7; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 4; X.strokeStyle = n % 3 ? '#9a98a4' : '#ffd890'; X.stroke(); X.restore(); }
    for (let n = 0; n < 12; n++) { const an = -Math.PI * rnd(n * 5.1 + i * 3), v = 200 + 300 * rnd(n * 2.2 + i), px = bx + Math.cos(an) * v * d, py = by + Math.sin(an) * v * d + 500 * d * d;
      circ(px, py, 3 * (1 - d)); X.fillStyle = '#ffe080'; X.fill(); } });
}
// the hidden crack beside Gaia: a thin seam up the wall and a split in the floor; on "promised" it opens glowing; later it closes top-down
function c6t_crack(t) {
  const st = c6t_crackSt(t), tt = twos(t), cy = lerp(480, 905, st.close), gl = st.glow;
  if (gl > 0.05) c6t_glow(705, 860, 120 + 220 * gl, '255,214,120', 0.55 * gl);
  const w = 2.5 + 6 * st.open;
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  const seam = st.close > 0 ? [[704, cy], ...C6T_SEAM.filter(([, y]) => y > cy)] : C6T_SEAM;
  if (seam.length > 1) { X.strokeStyle = '#140c08'; X.lineWidth = w + 4; P(seam, false); X.stroke();
    if (gl > 0.05) { X.strokeStyle = `rgba(150,96,52,${0.6 * gl})`; X.lineWidth = 1.5; P(seam, false); X.stroke(); } }   // a faint warm edge only: the bolt stays the one bright zigzag
  X.restore();
  if (st.close >= 0.999) { X.strokeStyle = 'rgba(30,20,14,.7)'; X.lineWidth = 2.5; P(C6T_SEAM, false); X.stroke(); }   // a healed scar
  const h = 2 + 11 * st.open;                                                       // the floor split
  X.fillStyle = '#140c08'; P([...C6T_GASH.map(([x, y]) => [x, y - h]), ...C6T_GASH.slice().reverse().map(([x, y]) => [x, y + h * 0.7])]); X.fill();
  if (gl > 0.05) { X.fillStyle = `rgba(255,${Math.round(214 + 30 * Math.sin(tt * 5))},120,${gl})`; P([...C6T_GASH.map(([x, y]) => [x + 2, y - h * 0.55]), ...C6T_GASH.slice().reverse().map(([x, y]) => [x - 2, y + h * 0.35])]); X.fill(); }
  if (st.boltIn) { X.save(); X.beginPath(); X.rect(630, 880, 150, 16); X.clip(); BOLT(t, 700, 908, C6T_BS, -1.45, { flare: 1 }); X.restore(); }   // the bolt lying in the glow
  if (st.open > 0.2) for (let k = 0; k < 10; k++) { const ph = (tt * (0.6 + rnd(k) * 0.5) + rnd(k * 5)) % 1; circ(650 + rnd(k * 3) * 110 + Math.sin(ph * 6 + k) * 10, 896 - ph * 260, 3.4 * (1 - ph) + 0.6); X.fillStyle = `rgba(255,220,120,${gl * (1 - ph)})`; X.fill(); }
  if (st.close > 0 && st.close < 1) for (let k = 0; k < 8; k++) { const y = cy + (rnd(k * 2.7) - 0.3) * 30, ph = (tt * 2 + rnd(k)) % 1; circ(700 + (rnd(k * 4.1) - 0.5) * 40 + ph * 20 * (k % 2 ? 1 : -1), y + ph * 40, 4 * (1 - ph)); X.fillStyle = `rgba(150,124,96,${0.8 * (1 - ph)})`; X.fill(); }   // dust where it grinds shut
}
// the bolt at t: { x, y (handle), rot, holder, flare }
function c6t_boltSt(t, z, b) {
  const T = c6t_T(); if (t < T.lift0) return null;
  const fl = 0.35 + 0.65 * Math.exp(-Math.max(0, t - T.lift0) * 2) + 0.7 * Math.exp(-Math.max(0, t - T.grab) * 2.5) * (t > T.grab) + 0.8 * Math.exp(-Math.max(0, t - T.th2) * 2.2) * (t > T.th2)
    + 0.5 * Math.exp(-Math.max(0, t - T.arcs) * 2.5) * (t > T.arcs) + 0.6 * Math.exp(-Math.max(0, t - T.raise) * 1.5) * (t > T.raise);
  if (t < T.grab && b) return { x: b.hands[0][0], y: b.hands[0][1] + 32, rot: 0, holder: 'b', flare: Math.min(1, fl) };
  if (!z) return null;
  const [hx, hy] = z.hands[1], rot = t > T.raise - 0.05 ? 0.1 : lerp(0, 0.24, ease((t - T.grab) / 0.45));
  return { x: hx, y: hy + 2 * C6T_ZS, rot, holder: 'z', flare: Math.min(1, fl) };
}
// light running up his arm as he takes it (hand -> shoulder), then a pulse on his body
function c6t_armRun(t, z) {
  const T = c6t_T(), u = clamp((t - T.armRun[0]) / (T.armRun[1] - T.armRun[0])); if (!z || t < T.armRun[0] || t > T.armRun[1] + 0.6) return;
  const [hx, hy] = z.hands[1], sx = z.zx + 29, sy = C6T_ZY - 145 + 6;
  if (u < 1) { const px = lerp(hx, sx, u), py = lerp(hy, sy, u); X.save(); X.lineCap = 'round'; X.strokeStyle = 'rgba(255,250,200,.85)'; X.lineWidth = 8; X.beginPath(); X.moveTo(hx, hy); X.lineTo(px, py); X.stroke(); X.restore(); c6t_glow(px, py, 46, '255,250,200', 0.95); }
  else c6t_glow(z.zx, C6T_ZY - 130, 160, '255,244,180', 0.6 * (1 - (t - T.armRun[1]) / 0.6));
}
// Brontes's huge hand laid on Zeus's shoulder: a broad palm and three thick fingers over the front of the shoulder
function c6t_bigHand(t, g) {
  const T = c6t_T(); if (t < T.hand || t > T.handOff + 0.05) return;
  const [hx, hy] = g.hands[0], sk = g.st.dim > 0 ? mixHex(C6T_SKIN[0], '#0b0b14', g.st.dim) : C6T_SKIN[0], ln = shade(C6T_SKIN[0], 0.55);
  X.save(); X.translate(hx, hy); X.rotate(-1.35); X.lineWidth = 3;   // palm on top of his shoulder, fingers hanging down its outside, thumb in front
  X.strokeStyle = ln; X.fillStyle = sk;
  ell(2, -2, 19, 15); X.fill(); X.stroke();
  for (let k = 0; k < 3; k++) { rr(-30, -8 + k * 9, 30, 9, 4.5); X.fill(); X.stroke(); }
  rr(-6, -20, 22, 9, 4.5); X.fill(); X.stroke();
  X.restore();
}
// the names: Brontes's clap booms (a ring of air), Steropes's fingers crackle, Arges's eye blazes
function c6t_nameFx(t, gs) {
  const T = c6t_T(), dc = t - T.clap;
  if (dc > 0 && dc < 0.6 && gs[0]) { const [cx, cy] = gs[0].hands[0], r = 30 + 170 * easeOut(dc / 0.6);
    X.strokeStyle = `rgba(255,236,200,${0.85 * (1 - dc / 0.6)})`; X.lineWidth = 10 * (1 - dc / 0.6) + 2; ell(cx, cy, r, r * 0.7); X.stroke(); c6t_glow(cx, cy, 90, '255,240,200', 0.7 * (1 - dc / 0.3)); }
  const ds = t - T.snap;
  if (ds > 0 && ds < 0.62 && gs[1]) { const [hx, hy] = gs[1].hands[0], a = 1 - ds / 0.62;
    for (let k = 0; k < 4; k++) c6t_zig(t, hx, hy - 10, hx - 40 + k * 26 + (rnd(k * 3) - 0.5) * 30, hy - 110 - 40 * rnd(k * 7), a, 3, k * 9 + 2, 5, 12);
    c6t_glow(hx, hy - 20, 110, '200,220,255', 0.7 * a); }
}
// sparks lifting off the rock as they come to life ("set them free") and when the crack opens
function c6t_sparks(t) {
  const T = c6t_T(), tt = twos(t), a = 0.25 + 0.75 * c6t_pulse(t, T.set - 0.05, 1.6) + 0.5 * ease((t - T.raise) / 0.3);
  for (let i = 0; i < 26; i++) { const ph = (tt * (0.3 + 0.25 * rnd(i)) + rnd(i * 3.3)) % 1, x = 120 + rnd(i * 7.7) * 1700 + Math.sin(ph * 7 + i) * 18, y = 880 - ph * 760;
    circ(x, y, 2.6 * (1 - ph) + 0.8); X.fillStyle = `rgba(255,${180 + Math.round(60 * rnd(i))},90,${a * (1 - ph)})`; X.fill(); }
}
function c6t_gaiaSt(t) { const T = c6t_T(), w = t >= T.wake;
  return { eyes: w ? 'open' : 'closed', mouth: t >= T.smile ? 'smile' : 'flat', look: w ? -0.75 : 0, up: w ? -0.8 : 0, dark: lerp(0.3, 0.05, ease((t - T.wake) / 0.4)) }; }
// the whole cell at t (every cell view draws this same world); returns { z, gs, bolt }
function c6t_cell(t, o = {}) {
  const T = c6t_T(), L = clamp(c6t_light(t)), out = { gs: [] };
  const grit = 0.22 + 0.7 * c6t_pulse(t, T.hit, 0.9) + 0.6 * c6t_pulse(t, T.rise[0], 1.2) + 0.6 * c6t_pulse(t, T.strike, 0.9) + 0.5 * c6t_pulse(t, T.close[0], 0.9);
  PLACES.deep_cells(t, { warm: 1, sides: 1, bars: 0, chains: 0, door: 1, doorAt: C6T_DOOR, doorLight: lerp(0.9, 0.3, ease((t - T.walk1) / 0.6)), pool: C6T_POOL, grit: clamp(grit),
    light: L, veinHide: [1200, 630, 1460, 790], veinA: clamp(0.15 + 0.55 * ease((t - T.set) / 0.6) + 0.3 * ease((t - T.raise) / 0.3)),
    gaia: c6t_gaiaSt(t), gaiaAt: C6T_GAIA, gaiaA: lerp(0.42, 1, ease((t - T.wake) / 0.4)),
    back: () => { c6t_crack(t); c6t_staples(t); },
    cast: () => {
      if (t >= T.v.enter.t - 0.01) { const zs = c6t_zst(t);
        out.z = ZEUS({ t, x: zs.x, y: C6T_ZY, s: C6T_ZS, flip: false, pose: zs.body, walk: zs.walk, L: zs.L, R: zs.R, brow: zs.brow, mouth: zs.mouth, eyes: zs.eyes, lookUp: zs.lookUp,
          tilt: zs.tilt, acc: zs.acc, glow: zs.glow, dim: zs.dim }); out.z.zx = zs.x; out.z.st = zs; }
      for (const i of [2, 1, 0]) out.gs[i] = c6t_giant(t, i);
      if (out.gs[0]) c6t_bigHand(t, out.gs[0]);
      const b = c6t_boltSt(t, out.z, out.gs[0]); out.bolt = b;
      if (b) { if (t < T.lift1) { X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + 906); X.clip(); }   // still coming up out of the split
        BOLT(t, b.x, b.y, C6T_BS, b.rot, { flare: b.flare }); if (t < T.lift1) X.restore();
        if (b.holder === 'b') { const [hx, hy] = out.gs[0].hands[0], sk = mixHex(C6T_SKIN[0], '#0b0b14', out.gs[0].st.dim); circ(hx, hy, 14); X.fillStyle = sk; X.fill(); X.lineWidth = 3.4; X.strokeStyle = shade(C6T_SKIN[0], 0.55); X.stroke(); }
        else { const [hx, hy] = out.z.hands[1]; circ(hx, hy, 17 * C6T_ZS); X.fillStyle = '#e8c09a'; X.fill(); X.lineWidth = 4 * C6T_ZS; X.strokeStyle = shade('#e8c09a', 0.55); X.stroke(); }
      }
      if (t >= T.reach && t < T.grab + 0.1 && out.z && b && b.holder === 'b') { const [hx, hy] = out.z.hands[1]; c6t_hand(hx, hy, C6T_ZS, '#e8c09a', true, 1); }   // his open hand coming to the handle
    },
    front: () => { c6t_burst(t); c6t_nameFx(t, out.gs); c6t_sparks(t); c6t_armRun(t, out.z);
      if (out.bolt && t > T.arcs && t < T.arcs + 0.9) for (let k = 0; k < 3; k++) c6t_zig(t, out.bolt.x, out.bolt.y - 40, out.bolt.x + (k - 1) * 120, out.bolt.y - 160 + k * 40, 1 - (t - T.arcs) / 0.9, 3, k * 5 + 1, 6, 16);
      if (L > 0.5) { X.fillStyle = `rgba(255,244,200,${0.18 * (L - 0.5) * 2})`; X.fillRect(-300, -200, 2600, 1500); } } });
  return out;
}

// ===== the cutaway: the earth below the ridge sliced open like a map =====
function C6T_SURF(x) { return 238 - 24 * Math.exp(-Math.pow((x - 925) / 280, 2)) + 4 * Math.sin(x * 0.013); }
const C6T_CUT_SIB = [808, 856, 904, 952, 1000, 1048];
const C6T_CAV = [[606, 1052], [572, 930], [598, 800], [680, 712], [820, 664], [960, 650], [1100, 662], [1236, 708], [1326, 800], [1354, 930], [1320, 1052], [960, 1072]];
const C6T_TUNNEL = [[548, 238], [592, 320], [528, 420], [582, 520], [530, 620], [574, 730], [560, 830], [592, 936]];
function c6t_cutWorld(t) {
  const T = c6t_T(), tt = twos(t);
  { const g = X.createLinearGradient(0, -100, 0, 250); g.addColorStop(0, '#3a3060'); g.addColorStop(0.6, '#a0587a'); g.addColorStop(1, '#f0a26a'); X.fillStyle = g; X.fillRect(-300, -200, 2600, 500); }   // the dusk sky band
  X.fillStyle = '#2a2236'; P([[-200, 240], [60, 120], [150, 78], [212, 92], [290, 160], [420, 240]]); X.fill();   // Othrys, small, far left
  for (const [fx, fy, k] of [[150, 90, 1], [100, 150, 2], [240, 140, 3]]) c6t_fire(t, fx, fy, 0.6, k);
  for (let i = 0; i < 4; i++) { const an = tt * (0.6 + 0.2 * i) + i * 1.6; c6t_bird(170 + Math.cos(an) * 60, 50 + Math.sin(an) * 20, 7, Math.sin(tt * 9 + i) * 4, '#16101c', 2.4); }
  const bands = [[0, '#5e4a32'], [70, '#7a5c3a'], [190, '#6a5c50'], [360, '#54464e'], [560, '#3e323a']];
  for (const [d, col] of bands) { X.fillStyle = col; X.beginPath(); X.moveTo(-300, 1400); for (let x = -300; x <= 2300; x += 40) X.lineTo(x, C6T_SURF(x) + d + (d ? 14 * Math.sin(x * 0.006 + d) + 6 * Math.sin(x * 0.017 + d * 0.3) : 0)); X.lineTo(2300, 1400); X.closePath(); X.fill(); }
  for (let i = 0; i < 60; i++) { const x = rnd(i * 3.7) * 2300 - 200, y = C6T_SURF(x) + 30 + rnd(i * 5.9) * 900; ell(x, y, 10 + 22 * rnd(i), 6 + 12 * rnd(i * 2), rnd(i * 4) * 3); X.fillStyle = `rgba(30,22,20,${0.2 + 0.2 * rnd(i * 6)})`; X.fill(); }   // stones in the strata
  X.strokeStyle = '#3a2a1a'; X.lineCap = 'round'; for (let i = 0; i < 16; i++) { const x = 300 + i * 95 + rnd(i) * 40, y = C6T_SURF(x) + 4, L = 60 + 110 * rnd(i * 2.3), sw = Math.sin(tt * 1.1 + i) * 7;   // roots twitching
    X.lineWidth = 5 - 2 * rnd(i); X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + sw, y + L * 0.5, x + sw * 2 + (rnd(i * 5) - 0.5) * 40, y + L); X.stroke(); }
  X.lineWidth = 5; for (let i = 0; i < 10; i++) { const x = rnd(i * 2.1) * 2000 - 40, y = 600 + rnd(i * 4.3) * 480, p = 0.35 + 0.65 * Math.abs(Math.sin(tt * 1.1 + i));   // glowing veins pulsing deep down
    X.strokeStyle = `rgba(255,160,70,${0.55 * p})`; X.beginPath(); X.moveTo(x, y); for (let k = 1; k < 5; k++) X.lineTo(x + k * 36, y + Math.sin(i + k * 2) * 26); X.stroke(); }
  X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = '#8a6a4a'; X.lineWidth = 86; P(C6T_TUNNEL, false); X.stroke();   // the tunnel down from the cleft: a rim of dug earth,
  X.strokeStyle = '#1a1214'; X.lineWidth = 70; P(C6T_TUNNEL, false); X.stroke();                                                     // the dark passage
  c6t_glow(592, 936, 90, '255,226,160', 0.35 + 0.1 * Math.sin(tt * 2));
  // the top of the slice: a strip of turf seen from just above, and its cut edge
  X.fillStyle = '#5a7a3a'; X.beginPath(); for (let x = -300; x <= 2300; x += 20) X.lineTo(x, C6T_SURF(x) - 14); for (let x = 2300; x >= -300; x -= 20) X.lineTo(x, C6T_SURF(x)); X.fill();
  X.strokeStyle = '#2a1e14'; X.lineWidth = 5; X.beginPath(); for (let x = -300; x <= 2300; x += 20) X.lineTo(x, C6T_SURF(x)); X.stroke();
  X.fillStyle = '#120e12'; P([[520, C6T_SURF(520) - 6], [548, C6T_SURF(548) - 16], [578, C6T_SURF(578) - 6], [566, C6T_SURF(566) + 6], [532, C6T_SURF(532) + 6]]); X.fill();   // the cleft on top
  for (let i = 0; i < 200; i++) { const x = -200 + i * 12, y = C6T_SURF(x) - 12 + rnd(i * 3) * 8, l = (0.5 + 0.3 * Math.sin(tt * 2.6 - x * 0.012)) * c6t_gust(t);   // grass blowing on top
    X.strokeStyle = i % 2 ? '#8aa05a' : '#5e7a3a'; X.lineWidth = 2.4; X.beginPath(); X.moveTo(x, y); X.lineTo(x - l * 9, y - 11); X.stroke(); }
  { const x = 1500, y = C6T_SURF(1500) - 8; line(x, y, x - 10, y - 90, 12, '#2a2018'); for (const [dx, dy, r] of [[-30, -110, 40], [-70, -90, 30], [0, -126, 30]]) { ell(x + dx, y + dy, r, r * 0.75); X.fillStyle = '#3e4e2c'; X.fill(); } }   // the wind-bent tree
  // the six, small on top (s 0.225), facing left; Hades points down at the cell; the others look down
  C6T_CUT_SIB.forEach((x, k) => { const sb = C6T_SIBS[k], s = sb.s * 0.45, y = C6T_SURF(x) - 10, sk = C6T_SIB_SKIN[k];
    const o = { t, x, y, s, flip: true, brow: k === 2 || k === 3 ? 0.8 : -0.6, tilt: 0.3, lookUp: -0.8, mouth: k === 3 ? 'frown' : 'flat', L: 'rest', R: 'rest' };
    if (k === 2) o.L = c6t_arm(x, y, s, -1, x - 24, y - 36);
    const g = sb.f(o);
    if (k === 2) { const [hx, hy] = g.hands[0]; line(hx - 2, hy + 4, hx - 6, hy + 16, 4.5, shade(sk, 0.55)); line(hx - 2, hy + 4, hx - 6, hy + 16, 3, sk); } });
  // the cell, deep below: the same world as the cell views, drawn small inside the cavity
  X.save(); P(C6T_CAV); X.clip();
  X.translate(960, 975); X.scale(0.45, 0.45); X.translate(-960, -880);
  c6t_cell(t, { mini: true });
  X.restore();
  X.strokeStyle = '#140e10'; X.lineWidth = 10; P(C6T_CAV); X.stroke();
  X.strokeStyle = 'rgba(255,170,90,.25)'; X.lineWidth = 3; P(C6T_CAV); X.stroke();
  for (let i = 0; i < 6; i++) { const ph = ((t + rnd(i * 4.1) * 3) % 3) / 3, x = 640 + i * 130 + rnd(i) * 40, y0 = 700 + 30 * rnd(i * 2);   // water dripping from the cavity's roof
    if (ph < 0.6) { const u = ph / 0.6; ell(x, y0 + 300 * u * u, 2.6, 5); X.fillStyle = 'rgba(170,190,210,.6)'; X.fill(); } }
}

// ===== the storm over the world (rule) =====
function c6t_stormFlash(t) { const T = c6t_T(); let a = 0; for (const s of [T.strike1, T.strike2]) { const d = t - s; if (d >= 0 && d < 0.5) a = Math.max(a, d < 0.05 ? d / 0.05 : 1 - (d - 0.05) / 0.45); } return a; }
function c6t_storm(t) {
  const T = c6t_T(), tt = twos(t), fl = c6t_stormFlash(t), gu = 1.2;
  { const g = X.createLinearGradient(0, -100, 0, 660); g.addColorStop(0, '#16182a'); g.addColorStop(1, '#4a4c62'); X.fillStyle = g; X.fillRect(-300, -200, 2600, 900); }
  layer(0.4, () => { X.fillStyle = '#3a3a50'; P([[-400, 700], [-100, 610], [200, 630], [500, 600], [900, 640], [1300, 612], [1700, 630], [2200, 610], [2400, 700]]); X.fill();
    X.fillStyle = '#22202e'; P([[-200, 660], [60, 520], [160, 468], [230, 480], [330, 560], [520, 660]]); X.fill();   // Othrys, far and small
    for (const [fx, fy, k] of [[160, 474, 1], [110, 540, 2], [250, 520, 3]]) c6t_fire(t, fx, fy, 0.6, k); });
  // the plain, grass flattened by the wind
  X.fillStyle = '#4a5e38'; P([[-300, 1400], [-300, 660], [600, 650], [1300, 668], [2300, 650], [2300, 1400]]); X.fill();
  X.fillStyle = '#2e3c26'; for (let i = 0; i < 18; i++) { const x = rnd(i * 3.3) * 2300 - 200, y = 700 + rnd(i * 5.5) * 420; ell(x, y, 60 + 80 * rnd(i), 10 + 8 * rnd(i * 2)); X.fill(); }
  X.lineCap = 'round'; for (let i = 0; i < 420; i++) { const x = -200 + rnd(i * 1.9) * 2400, y = 680 + rnd(i * 3.7) * 480, h = 10 + 12 * rnd(i * 5) + (y - 680) * 0.03, l = gu * (0.75 + 0.2 * Math.sin(tt * 4 - x * 0.02));
    X.strokeStyle = i % 3 ? '#5e7044' : '#7a8c54'; X.lineWidth = 2.6; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x - l * h * 0.5, y - h * 0.3, x - l * h, y - h * 0.25); X.stroke(); }
  // the crag on the right where he stands
  X.fillStyle = '#2c2a34'; P([[1240, 1400], [1330, 900], [1420, 660], [1500, 470], [1548, 372], [1590, 368], [1640, 470], [1760, 640], [1900, 820], [2200, 1000], [2300, 1400]]); X.fill();
  X.strokeStyle = '#4a4858'; X.lineWidth = 5; X.beginPath(); X.moveTo(1420, 660); X.lineTo(1500, 470); X.lineTo(1548, 372); X.lineTo(1590, 368); X.stroke();
  // clouds rolling in, lit from inside
  for (let i = 0; i < 24; i++) { const r = 90 + 80 * rnd(i * 2.1), x = ((rnd(i * 3.7) * 2700 - tt * (36 + 20 * rnd(i))) % 2700 + 2700) % 2700 - 400, y = -40 + rnd(i * 5.3) * 300 + Math.sin(tt * 0.7 + i) * 10;
    const inner = 0.7 * Math.max(0, Math.sin(tt * (1.9 + rnd(i) * 2) + i * 2.1)) ** 4 + fl * 0.8;
    ell(x, y, r * 1.5, r * 0.62); X.fillStyle = i % 3 ? '#2e3044' : '#3a3c52'; X.fill();
    if (inner > 0.02) c6t_glow(x, y + 10, r * 1.3, '230,230,255', Math.min(0.85, inner));
    ell(x, y + r * 0.35, r * 1.3, r * 0.18); X.fillStyle = 'rgba(150,150,190,.35)'; X.fill(); }        // a pale underside
  // rain slanting with the wind
  X.strokeStyle = 'rgba(200,210,230,.35)'; X.lineWidth = 2; X.beginPath(); for (let i = 0; i < 160; i++) { const x = ((rnd(i * 2.3) * 2600 - tt * 300) % 2600 + 2600) % 2600 - 300, y = ((rnd(i * 7.1) * 1300 + tt * 900) % 1300) - 100; X.moveTo(x, y); X.lineTo(x - 18, y + 46); } X.stroke();
  // birds driven before the storm
  for (let i = 0; i < 12; i++) { const x = 2100 - ((rnd(i * 4.4) * 2600 + tt * (300 + 80 * rnd(i))) % 2600), y = 380 + rnd(i * 6.6) * 200 + Math.sin(tt * 3 + i) * 12; c6t_bird(x, y, 17, Math.sin(tt * 12 + i) * 9, '#101016', 4); }
  // Zeus on the summit, the bolt raised in his right hand
  const zs = 0.17, zy = 372, zR = t > T.strike1 - 0.2 && t < T.strike1 + 0.3 ? [0.5, -0.85] : 'up';
  const z = ZEUS({ t, x: 1568, y: zy, s: zs, flip: true, R: zR, L: 'rest', brow: 0.7, mouth: 'flat', glow: 'rgba(255,244,170,.5)' });
  const [hx, hy] = z.hands[1], bfl = 0.5 + 0.5 * Math.max(0, 1 - Math.abs(t - T.strike1) / 0.4) + 0.3 * Math.sin(tt * 9);
  BOLT(t, hx, hy + 2 * zs, zs * 1.15, 0.1, { flare: Math.min(1, bfl) }); circ(hx, hy, 17 * zs); X.fillStyle = '#e8c09a'; X.fill();
  // the strikes: from his bolt on "ruler", from the clouds on "humans"
  const d1 = t - T.strike1; if (d1 >= 0 && d1 < 0.5) { c6t_zig(t, hx - 2, hy - 30, 820, 940, 1 - d1 / 0.5, 6, 3, 11, 40); c6t_glow(820, 940, 180, '230,235,255', 0.8 * (1 - d1 / 0.5)); }
  const d2 = t - T.strike2; if (d2 >= 0 && d2 < 0.5) { c6t_zig(t, 1060, 180, 980, 900, 1 - d2 / 0.5, 6, 7, 10, 40); c6t_glow(980, 900, 180, '230,235,255', 0.8 * (1 - d2 / 0.5)); }
  // small humans on the plain: they look up, then shield their eyes; one crouches
  const hum = [[300, 1046, 0, 0.21], [420, 1032, 1, 0.2], [560, 1052, 2, 0.21], [690, 1036, 3, 0.2], [990, 1048, 4, 0.21], [1110, 1034, 5, 0.2]];
  hum.forEach(([x, y, i, s], k) => { const sh = t > T.shield + k * 0.05, cr = k === 2 && t > T.strike2 - 0.05;
    const g = HUMAN(i, { t, x, y, s, flip: k > 3, R: sh ? 'block' : (k % 2 ? 'rest' : [0.2, 0.6]), L: sh && k % 2 ? 'block' : 'rest', lookUp: 1, tilt: sh ? 0.1 : -0.2, mouth: 'O', brow: k > 3 ? -0.8 : 0.8, pose: cr ? 'crouch' : 'stand',
      seed: 130 + i }); });
  if (fl > 0) { X.fillStyle = `rgba(230,236,255,${0.28 * fl})`; X.fillRect(-300, -200, 2600, 1500); }
}

// ---------- 3. framings [zoom, focus x, focus y] (world px of each view's world) ----------
const C6T_F = {
  ridge: [c6t_f(1.08, 990, 620), c6t_f(1.13, 1010, 640)],                // wide: Othrys left, the six on the ridge right of centre
  need: [c6t_f(2.5, 1090, 805), c6t_f(2.75, 1060, 800)],                 // medium: all six whole, a slow push toward Zeus's hands
  under: [c6t_f(1.15, 960, 470), c6t_f(1.18, 960, 478), c6t_f(1.72, 960, 850), c6t_f(1.78, 955, 852)],   // the map, then down to the cell
  enter: [c6t_f(1.55, 880, 612), c6t_f(1.6, 862, 620)],                  // medium: the tunnel mouth left, the three kneeling
  free: [c6t_f(1.0, 960, 540), c6t_f(1.04, 975, 556), c6t_f(1.85, 795, 705), c6t_f(1.9, 790, 708)],   // wide: the whole cell; in to Zeus and Brontes
  names: [c6t_f(1.4, 1070, 600), c6t_f(1.46, 1030, 615), c6t_f(1.5, 1010, 625), c6t_f(1.56, 990, 640)],   // medium: the three; drift toward the crack (all three stay whole)
  bolt: [c6t_f(3.0, 700, 790), c6t_f(3.2, 690, 780), c6t_f(5.4, 630, 752), c6t_f(4.8, 636, 756)],   // insert on the hand-over; crash zoom on his face and the bolt
  earth: [c6t_f(1.42, 900, 590), c6t_f(1.46, 885, 595), c6t_f(1.22, 930, 572)],   // Gaia's face, the crack, Zeus and the giants; pull out on "make"
  rule: [c6t_f(1.3, 1330, 520), c6t_f(1.0, 960, 540), c6t_f(1.02, 960, 545)],   // pull out from him on the crag to the storm over the world, then a slow drift
};
// a name tag (c2_cyclopes's c2c_tag, the same look): the box centred at screen (cx, cy), its line from the box's nearest edge to the head
function c6t_tag(t, g, t0, t1, text, cx, cy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(cx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(cy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}
const C6T_TAGS = ['BRONTES · THUNDER', 'STEROPES · LIGHTNING', 'ARGES · BRIGHT'];

// ---------- 4. views ----------
VIEW('c6_thunder.ridge', (t, V) => {
  const F = C6T_F.ridge; camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(V.t1, F[1])]);
  c6t_ridgeWorld(t);
});
VIEW('c6_thunder.need', (t, V) => {
  const F = C6T_F.need, hh = handheld(t, 1.6, 3); camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(V.t1, F[1])], hh[0], hh[1]);
  c6t_ridgeWorld(t);
});
VIEW('c6_thunder.under', (t, V) => {
  const T = c6t_T(), F = C6T_F.under; camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(T.tilt0, F[1]), c6t_k3(T.tilt1, F[2]), c6t_k3(V.t1, F[3])]);
  c6t_cutWorld(t);
});
VIEW('c6_thunder.enter', (t, V) => {
  const T = c6t_T(), F = C6T_F.enter, [kx, ky] = shake(t - T.hit, 16); camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(V.t1, F[1])], kx, ky);
  c6t_cell(t);
});
VIEW('c6_thunder.free', (t, V) => {
  const T = c6t_T(), F = C6T_F.free; camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(T.joy1 - 0.05, F[1]), c6t_k3(T.hand + 0.1, F[2]), c6t_k3(V.t1, F[3])]);
  c6t_cell(t);
});
VIEW('c6_thunder.names_again', (t, V) => {                                 // + beat gift ("the gifts their names had promised")
  const T = c6t_T(), F = C6T_F.names, [kx, ky] = shake(t - T.strike, 10), [cx, cy] = shake(t - T.clap, 6);
  camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(T.v.gift.t, F[1]), c6t_k3(T.tagCEnd + 0.16, F[2]), c6t_k3(V.t1, F[3])], kx + cx, ky + cy);
  const w = c6t_cell(t);
  c6t_tag(t, w.gs[0], T.tagA, T.tagAEnd, C6T_TAGS[0], 330, 400);
  c6t_tag(t, w.gs[1], T.tagB, T.tagBEnd, C6T_TAGS[1], 1490, 230);
  c6t_tag(t, w.gs[2], T.tagC, T.tagCEnd, C6T_TAGS[2], 1560, 400);
});
VIEW('c6_thunder.bolt', (t, V) => {
  const T = c6t_T(), F = C6T_F.bolt, [kx, ky] = shake(t - T.th2, 14), hh = handheld(t, t > T.crash[1] ? 1.4 : 0.6, 5);
  camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(T.crash[0], F[1]), c6t_k3(T.crash[1], F[2]), c6t_k3(V.t1, F[3])], kx + hh[0], ky + hh[1]);
  c6t_cell(t);
});
VIEW('c6_thunder.earth', (t, V) => {
  const T = c6t_T(), F = C6T_F.earth, [kx, ky] = shake(t - T.raise, 9);
  camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(T.pull0, F[1]), c6t_k3(V.t1, F[2])], kx, ky);
  c6t_cell(t);
});
VIEW('c6_thunder.rule', (t, V) => {
  const T = c6t_T(), F = C6T_F.rule, [ax, ay] = shake(t - T.strike1, 10), [bx, by] = shake(t - T.strike2, 10);
  camPath(t, [c6t_k3(V.t, F[0]), c6t_k3(V.t + 0.6, F[1]), c6t_k3(V.t1, F[2])], ax + bx, ay + by);   // quick pull-out: the wide is whole before they shield their eyes
  c6t_storm(t);
});

SHOT('c6_thunder', {
  plan(S) {
    const T = c6t_T();
    sfx(T.zeus1 - 0.3, 'crow-caw', 0.3); sfx(T.sis + 0.1, 'crow-caw', 0.22);                            // crows over Othrys
    sfx(T.turnR, 'robes-rustle', 0.9); sfx(T.turnL, 'robes-rustle', 0.7);                               // Zeus turns to the row and back
    sfx(T.flick, 'thunder-far', 0.6);                                                                  // far thunder over Othrys on "not all"
    sfx(T.point, 'robes-rustle', 0.6);                                                                 // Hades points down
    // down through the earth
    sfx(T.tug, 'chains', 0.6);                                                                         // they tug their chains on "still chained"
    sfx(T.lift[0], 'chains', 0.35);                                                                    // heads lift, the chains shift
    for (const d of [0.12, 0.44, 0.76]) sfx(T.walk0 + d, 'footstep-stone', 0.55);                     // Zeus walks out of the tunnel
    sfx(T.wind, 'whoosh-fast', 0.4);                                                                   // the wind-up
    sfx(T.hit, 'impact-blow', 1.0); sfx(T.hit + 0.02, 'kirin-crack', 0.65);                             // the fist on the chain (designed moment chain_snap)
    sfx(T.burst[1], 'steel-clang', 0.7); sfx(T.burst[2] + 0.02, 'chains', 0.7); sfx(T.burst[2] + 0.2, 'debris-fall', 0.2);
    sfx(T.rise[0], 'step-warrior', 0.7); sfx(T.rise[1] + 0.05, 'lore-cyclops-a', 0.55); sfx(T.rise[2] + 0.06, 'step-warrior', 0.6);   // they rise
    sfx(T.ahh, 'vox-ahh', 0.9);                                                                        // Brontes's relieved "ahh" (eye shut, mouth open)
    sfx(T.joy + 0.06, 'giant-hum', 0.55);                                                              // a deep happy hum as they grin at each other
    sfx(T.step0 + 0.1, 'step-warrior', 0.55); sfx(T.hand, 'robes-rustle', 1.0);                        // Brontes steps up; his hand on Zeus's shoulder
    sfx(T.tagA, 'pop-explainer', 0.28); typeTicks(C6T_TAGS[0], T.tagA + 0.2, 34, 0.18);
    sfx(T.tagB, 'pop-explainer', 0.28); typeTicks(C6T_TAGS[1], T.tagB + 0.2, 34, 0.18);
    sfx(T.tagC, 'pop-explainer', 0.28); typeTicks(C6T_TAGS[2], T.tagC + 0.2, 34, 0.18);
    sfx(T.clap, 'air-cannon', 0.5);                               // Thunder: the clap booms (c2's callback)
    sfx(T.snap, 'stone-lightning-crack', 0.7);                                                         // Lightning: his fingers crackle
    sfx(T.flare, 'sparkle-magic', 0.6);                                                                // Bright: the eye blazes
    sfx(T.zstep[0] + 0.1, 'footstep-stone', 0.5); sfx(T.bstep[0] + 0.12, 'step-warrior', 0.5);         // Zeus steps back, Brontes to the crack
    sfx(T.strike, 'god-fist', 0.9); sfx(T.strike + 0.08, 'rock-crack', 0.6);   // the fist splits the crack on "promised"
    sfx(T.lift0, 'lightning-rising', 0.7);                                                             // the bolt comes up out of the glow
    sfx(T.grab, 'chidori-lightning', 0.7); // it crackles in his hand; light up his arm
    sfx(T.th2, 'kirin-crack', 0.6);                        // crash zoom on "thunder"
    sfx(T.arcs + 0.02, 'stone-lightning-crack', 0.55);                                                 // arcs on "lightning bolt"
    sfx(T.bback[0] + 0.1, 'step-warrior', 0.45);                                                       // Brontes stands and steps back
    sfx(T.wake, 'stone-whisper', 0.6);                                                                 // Gaia's eyes open
     // the empty crack grinds shut
    sfx(T.raise, 'glowing-boom', 0.7); sfx(T.cheer + 0.04, 'giants-cheer', 0.9);                        // the raise on "Those weapons"; the giants cheer
    sfx(T.strike1, 'thunder-rumble', 1.0);                                                             // his first bolt on "ruler" (designed moment first_bolt)
    sfx(T.strike1 + 0.45, 'crow-wings-whirl', 0.45);                                                   // birds driven before it
    sfx(T.shield + 0.15, 'gasp-male', 0.3);                                                            // the small humans shield their eyes
    sfx(T.strike2, 'kirin-thunder', 0.8);                                                              // lightning from the clouds on "humans"
  },
  get amb() { const T = c6t_T(), r = T.v.rule.t;                                                      // wind on the ridge, the cave under the earth, the storm
    return [{ name: 'wind-hills', gain: 0.16, t0: T.t0, t1: T.tilt1 }, { name: 'bed-cave-drips', gain: 0.9, t0: T.tilt0 + 0.2, t1: r }, { name: 'stone-hall', gain: 0.2, t0: T.v.enter.t, t1: r },
      { name: 'wind-hills', gain: 0.3, t0: r, t1: T.t1 }, { name: 'rain-light-loop', gain: 0.22, t0: r, t1: T.t1 }]; },
});
