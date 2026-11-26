// open_gaia (0.00-21.11, gaia_hill): "The earth saw every mortal who walked on it. It watched one more closely than the rest: Kratos,
// the youngest captain in Sparta's army. He didn't notice. Mortals never look down. He had never lost a battle. Then came the night
// he nearly did, and the one sentence he shouted to win anyway. He paid for that sentence for the rest of his life."
// Built like the pilot (a1_fifty.js): 1. word times read from the voice, 2. world state as pure functions of t shared by every view,
// 3. crowds in levels (real SOLDIER() near, tiny people on the far plain), 4. one VIEW per kept view, then the SHOT sound plan.
// Staging: the hills are a sleeping woman's face (Gaia, the narrator: only the earth, never a person). Her stone eye opens on "The earth
// saw" (birds lift off her cheek), the camera pulls out to the whole face while ages pass in a time-lapse (mortals walk in, tiny Sparta
// pops up at her feet). Memories of Kratos float up from her brow like clouds. Kratos leads the army along the plain below her eye;
// seen from high up he is one tiny soldier who never looks down, and her eye slides sideways, deadpan. BATTLES LOST: 0 pops in as he
// marches chin up; the camera swings east to a storm with fire under it, night falls; one glowing red word bubble rises into the storm;
// her eye slowly closes and THE OATH TO ARES drops.

// ---------- 1. constants and word times ----------
const A0O = { y: 1060, s: 0.5, v: 104, x0: 980, xc: 1040 };      // Kratos on the near plain: depth line, scale, march speed, x at sparta_far / counter0 start
const A0O_SQ = [80, 62, 72];   // counter0 close framing: closed-up ranks (first man, step, front-file extra): one whole man + the banner pole in frame, the rest only slivers at the edge
let a0o_t = null;
function a0o_T() {
  if (a0o_t) return a0o_t;
  const sh = TL.shots.find(s => s.id === 'open_gaia'), vw = n => sh.views.find(v => v.v === n), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, eyeB: vw('ages').beats.find(b => b.v === 'gaia_eye').t, faceB: vw('ages').beats.find(b => b.v === 'gaia_face').t,
    earth: w('earth'), saw: w('saw'), mortal: w('mortal'), walked: w('walked'), itEnd: w('on it'),
    mem: vw('gaia_memories').t, watched: w('watched'), closely: w('closely'), rest: w('the rest', 1), kratos: w('Kratos'),
    far: vw('sparta_far').t, captain: w('youngest captain'), army: w("Sparta's army"),
    feet: vw('gaia_feet').t, notice: w('notice'), mortals: w('Mortals never'), down: w('look down'),
    c0: vw('counter0').t, lost: w('never lost'), battle: w('battle'), storm: vw('counter0').beats[0].t, night: w('night'), nearly: w('nearly'),
    mouth: vw('mouth').t, sentence: w('one sentence'), shouted: w('shouted'), anyway: w('anyway'),
    close: vw('gaia_close').t, paid: w('paid'), forRest: w('for the rest'), life: w('life') };
  T.open0 = T.earth + 0.06; T.open1 = T.saw + 0.24;                    // the eye opens across "earth saw"
  T.lapse0 = T.faceB + 0.25; T.lapse1 = T.mem - 0.12;                  // the time-lapse of ages
  T.city0 = T.walked - 0.05; T.city1 = T.itEnd + 0.2;                  // tiny Sparta pops up on "walked on it"
  T.half = T.notice + 0.12;                                            // her lid drops to half: deadpan
  T.slide = T.mortals + 0.1;                                           // ... and her eye slides sideways
  T.dark0 = T.storm + 0.15; T.dark1 = T.nearly + 0.2;                  // night falls from "Then came the night"
  T.flash = [T.night + 0.02, T.anyway + 0.12, T.shouted + 0.05];       // lightning in the storm
  T.bubble = T.sentence + 0.1;                                         // the word bubble rises from the far fires
  T.swallow = T.anyway + 0.1;                                          // ... and the storm swallows it
  T.shut0 = T.paid; T.shut1 = T.life + 0.1;                            // her eye slowly closes
  T.title = T.forRest - 0.05;                                          // THE OATH TO ARES drops
  return (a0o_t = T);
}
const a0o_bob = t => Math.abs(Math.sin(twos(t) * Math.PI * 2));      // march: two steps a second, on twos
const a0o_dark = t => { const T = a0o_T(); return t < T.dark0 ? 0 : 0.45 * ease((t - T.dark0) / 0.6) + 0.42 * ease((t - T.night) / 0.9); };
const a0o_storm = t => { const T = a0o_T(); return t < T.storm + 0.3 ? 0 : clamp((t - T.storm - 0.3) / 0.8); };   // rolls in once the camera has swung east
const a0o_flash = t => { let f = 0; for (const t0 of a0o_T().flash) { const d = t - t0; if (d > 0 && d < 0.45) f = Math.max(f, (d < 0.06 ? 1 : 1 - (d - 0.06) / 0.39) * (Math.sin(d * 70) > -0.3 ? 1 : 0.4)); } return f; };

// ---------- 2. world state, shared by every view ----------
// her eye: open (0..1), where it looks (look, lookY), the brow
function a0o_eye(t) {
  const T = a0o_T();
  let eye = t < T.open0 ? 0.04 * Math.max(0, Math.sin((t - 0.05) * 9)) * (t > 0.1 ? 1 : 0) : easeOut((t - T.open0) / (T.open1 - T.open0));
  let look = 0, lookY = 0, brow = 0, browY = 0;
  if (t >= T.faceB) { const u = ease((t - T.faceB - 0.5) / 0.5); look = 0.55 * u; lookY = 0.55 * u; }            // she looks down at the mortals
  if (t >= T.mem) { [look, lookY] = a0o_poseVal(t, [[T.mem, [0.55, 0.55]], [T.watched + 0.1, [-0.6, -0.75]], [T.closely + 0.1, [0.1, -0.85]], [T.rest + 0.1, [0.75, -0.75]], [T.kratos, [0.8, -0.8]]], 0.3); browY = t > T.kratos ? 8 * ease((t - T.kratos) / 0.3) : 0; }
  if (t >= T.far) { look = 0.75; lookY = 0.65; browY = 0; }
  if (t >= T.feet) { look = 0.7; lookY = 0.75;
    eye = 1 - 0.46 * ease((t - T.half) / 0.25);                                                                    // deadpan half lid on "notice"
    if (t >= T.slide) { const u = ease((t - T.slide) / 0.45); look = lerp(0.7, -0.62, u); lookY = lerp(0.75, 0.05, u); } }
  if (t >= T.close) { const u = ease((t - T.shut0) / (T.shut1 - T.shut0)); eye = lerp(0.8, 0, u); look = lerp(0.7, 0.2, u); lookY = 0.2; brow = 0.8 * ease((t - T.close) / 0.6); }
  return { eye, look, lookY, brow, browY, crumble: t < T.feet ? T.open0 : t >= T.close ? T.shut0 : null };
}
// eased hold-and-move between keyed values (each key holds until the next one starts, then blends over `bl` s)
function a0o_poseVal(t, keys, bl = 0.3) { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, val] = keys[i]; if (t >= k0) { const u = ease((t - k0) / bl); v = v.map((a, j) => lerp(a, val[j], u)); } } return v; }

// tiny Sparta and its mortals (they arrive in the time-lapse and stay)
function a0o_city(t) { const T = a0o_T(); return t < T.city0 ? 0 : clamp((t - T.city0) / (T.city1 - T.city0)); }
const a0o_walk = () => ({ t0: a0o_T().mortal, t1: a0o_T().walked + 0.3 });

// the place with everything in it, shared by every view (extra options per view: cast, far, memories, stormMid)
function a0o_world(t, extra = {}) {
  const T = a0o_T(), E = a0o_eye(t), lapse = t < T.lapse0 ? 0 : clamp((t - T.lapse0) / (T.lapse1 - T.lapse0));
  PLACES.gaia_hill(t, { ...E, birdsUp: T.saw - 0.05, ages: t < T.lapse0 ? 0.0001 : lapse >= 1 ? 1 : lapse, tc: t + 90 * ease((t - T.lapse0) / (T.lapse1 - T.lapse0)),
    walk: a0o_walk(), city: a0o_city(t), storm: a0o_storm(t), flash: a0o_flash(t), dark: a0o_dark(t), ...extra });
}

// ---------- 3. the army on the near plain (real SOLDIER() rigs: few and big on screen) ----------
const a0o_kx = t => { const T = a0o_T(); return t < T.feet ? A0O.x0 + A0O.v * (t - T.far) : A0O.xc + A0O.v * (t - T.c0); };
// young Kratos at the head of his column: fists swinging, chin up; on "youngest captain" he punches forward-up (onward!) with a proud smirk
function a0o_kratos(t, chinUp = 0) {
  const T = a0o_T(), x = a0o_kx(t), sw = Math.sin(twos(t) * Math.PI);
  let R = [0.14 + 0.1 * sw, 0.86, 'fist'], L = [-0.14 + 0.1 * sw, 0.86, 'fist'];
  if (t >= T.captain && t < T.army + 0.6) R = poseAt(t, 1, [[T.captain, 'rest'], [T.captain + 0.05, 'up'], [T.army + 0.25, 'rest']], 0.3);
  const proud = t >= T.captain, smug = t >= T.battle;
  return KRATOS({ t, x, y: A0O.y, s: A0O.s, seed: 11, R, L, look: 0.6, headTilt: -chinUp, brow: 'flat', eyes: smug ? 'half' : 'open',
    mouth: proud ? 'smirk' : 'flat', lift: a0o_bob(t) * 9, tilt: 0.025 * sw });
}
// the column behind him (two files, marching in step); two carry banners. The same column follows him in every view after sparta_far:
// x, y0 = where Kratos walks in that view, k = his scale there / A0O.s (gaia_feet: the tiny far-plain column, k 0.36)
// sp = [first man behind him, step, front-file extra]: counter0's close framing closes the ranks up, then they ease back to it
function a0o_army(t, x = a0o_kx(t), y0 = A0O.y, k = 1, sp = [118, 112, 50]) {
  for (const [dy, s] of [[-34, 0.44], [26, 0.48]]) for (let i = 0; i < 7; i++) {
    const sx = x - k * (sp[0] + i * sp[1] + (dy > 0 ? sp[2] : 0)), y = y0 + k * dy, flag = (i === 1 && dy < 0) || (i === 4 && dy > 0), lift = a0o_bob(t + 0.02 * i) * 8;
    const S = SOLDIER({ t, x: sx, y, s: s * k, seed: 30 + i + (dy > 0 ? 9 : 0), L: 'hold', shield: 'side', spear: !flag, R: flag ? [0.2, -0.1, 'fist'] : 'rest', lift });
    if (flag) { const h = S.hands[1]; X.save(); X.translate(h[0], h[1]); X.scale(k, k); banner(0, 26, 290 * s / 0.46, t, i); X.restore(); }
  }
}
// tiny Kratos on the far plain at her feet (gaia_feet): marching east past the city, chin up, never looking down
const a0o_tinyX = t => 1060 + 46 * (t - a0o_T().feet);
function a0o_tiny(t) { const x = a0o_tinyX(t);
  KRATOS({ t, x, y: 950, s: 0.18, seed: 11, R: [0.14 + 0.1 * Math.sin(twos(t) * Math.PI), 0.86, 'fist'], L: [-0.14 + 0.1 * Math.sin(twos(t) * Math.PI), 0.86, 'fist'], look: 0.6, headTilt: -0.14, mouth: 'smirk', lift: a0o_bob(t) * 9, tilt: 0.03 * Math.sin(twos(t) * Math.PI) }); }

// the memories that float up (baby Kratos, a boy with a spear, a young soldier): drawn inside the frame, its ground at y 44
function a0o_baby(t) { const b = Math.sin(t * 2) * 1.5;
  ell(0, 34, 56, 12); X.fillStyle = '#a8865a'; X.fill(); P([[-58, 30], [-50, 6], [50, 6], [58, 30]]); fl('#a8865a', 3);    // a basket
  cel(() => ell(4, 6 + b, 40, 20), '#efe6d2', 5, 0.8, 3); circ(-30, -2 + b, 19); fl(SK.ash, 3);                               // swaddled, ash-white head
  X.beginPath(); X.moveTo(-36, -18 + b); X.quadraticCurveTo(-30, -4 + b, -32, 14 + b); ink(4, 1, '#b8281e');                   // the red mark
  X.beginPath(); X.arc(-24, -2 + b, 4, 0.2, 2.9); ink(2.5, 1, '#2a1a14'); circ(-40, 2 + b, 2.5); X.fillStyle = '#2a1a14'; X.fill(); }
function a0o_boy(t) { const K = KRATOS({ t, x: -10, y: 44, s: 0.19, seed: 21, noShadow: true, R: [0.5, 0.1, 'fist'], L: [0.36, 0.5, 'fist'], look: 0.8, brow: 'angry', mouth: 'flat' });
  const h = K.hands[1]; line(h[0] - 70, h[1] + 28, h[0] + 48, h[1] - 20, 4, '#5a3a22'); P([[h[0] + 44, h[1] - 26], [h[0] + 66, h[1] - 28], [h[0] + 50, h[1] - 12]]); fl('#c9c2b6', 2);
  shieldProp(52, 40, 22, 0); }
function a0o_young(t) { const K = KRATOS({ t, x: 0, y: 44, s: 0.27, seed: 31, noShadow: true, R: 'up', L: 'hold', look: 0.3, brow: 'angry', mouth: 'smirk' });
  const h = K.hands[1]; line(h[0], h[1] + 60, h[0], h[1] - 70, 4.5, '#5a3a22'); P([[h[0] - 6, h[1] - 66], [h[0], h[1] - 86], [h[0] + 6, h[1] - 66]]); fl('#c9c2b6', 2);
  shieldAt(K.hands[0][0] - 2, K.hands[0][1] - 4, 20); }
function a0o_mems() { const T = a0o_T(), out = T.far - 0.35;
  return [[T.watched + 0.05, 'baby', a0o_baby, 360, 230, out], [T.closely + 0.05, 'boy', a0o_boy, 700, 150, out], [T.rest + 0.05, 'soldier', a0o_young, 1040, 225, out]]; }
// sparkle "ting" (the kick on "Kratos,")
function a0o_ting(x, y, d, r = 26) { if (d <= 0 || d > 0.6) return; const sc = Math.min(pop(d), 1.2) * (d > 0.35 ? 1 - easeIn((d - 0.35) / 0.25) : 1);
  X.save(); X.translate(x, y); X.scale(sc, sc); P([[0, -r], [r * 0.22, -r * 0.22], [r, 0], [r * 0.22, r * 0.22], [0, r], [-r * 0.22, r * 0.22], [-r, 0], [-r * 0.22, -r * 0.22]]); fl('#fff6d0', 2.5, 0.6); X.restore(); }

// the one sentence: a word bubble of unreadable red-glowing scrawl rising from the far fires into the storm; on "shouted" it flares,
// on "anyway" the storm swallows it (drawn inside the storm layer, after night falls, so it glows)
function a0o_bubble(t) {
  const T = a0o_T(), d = t - T.bubble; if (d <= 0) return; const [sx, sy] = GAIA.storm;
  const u = ease(d / (T.swallow + 0.35 - T.bubble)), x = sx + 10 + Math.sin(d * 2.2) * 10, y = lerp(sy + 130, sy - 10, u);
  const flare = t > T.shouted ? Math.exp(-4 * (t - T.shouted)) : 0, gone = t > T.swallow ? easeIn((t - T.swallow) / 0.4) : 0;
  const sc = Math.min(pop(d), 1.2) * (1 + 0.15 * flare) * (1 - gone); if (sc <= 0.01) return;
  glowAt(x, y, 150 * sc * (1 + flare), 0.75 + 0.25 * flare, '255,70,40');
  X.save(); X.translate(x, y); X.scale(sc, sc); if (flare > 0.05) X.translate(...shake(t - T.shouted, 5));
  rr(-92, -46, 184, 84, 30); fl('#ffe6d8', 5, 0.35); P([[-18, 36], [-40, 70], [6, 36]]); fl('#ffe6d8', 0); X.beginPath(); X.moveTo(-18, 37); X.lineTo(-40, 70); X.lineTo(6, 37); ink(5, 1, '#8a2a1a');
  X.beginPath(); for (let k = 0; k < 2; k++) { let px = -66; X.moveTo(px, -16 + k * 30); for (let i = 0; i < 9; i++) { px += 14; X.lineTo(px, -16 + k * 30 + (i % 2 ? -12 : 8) * (0.6 + rnd(i + k * 9) * 0.6)); } }
  ink(6, 1, '#c8221a'); X.restore();
}

// a drift-free push for a point drawn in parallax layer p: its screen spot slides straight from sA to sB while the zoom grows evenly
function a0o_push(t, ta, tb, zA, zB, P, p, sA, sB) {
  const u = ease((t - ta) / (tb - ta)), z = zA * Math.pow(zB / zA, u);
  cam(...gaiaCam(z, P[0], P[1], p, lerp(sA[0], sB[0], u), lerp(sA[1], sB[1], u)));
}

// ---------- 4. the views ----------
// ages (Medium on the sleeping eye at dawn -> beat gaia_eye "The earth saw": the stone lid grinds open, dust falls, the birds on her cheek
// lift off -> beat gaia_face "every mortal who walked": pull out to the whole face of hills; the ages pass in a time-lapse (days flicker,
// clouds race, the cheek forest grows), tiny mortals walk in from the east and Sparta pops up at her feet on "walked on it")
VIEW('ages', (t, V) => {
  const T = a0o_T(), E = GAIA.eye;
  if (t < T.faceB) a0o_push(t, 0, T.faceB, 2.0, 2.2, E, GAIA.p, [800, 470], [820, 480]);
  else if (t < T.faceB + 1.3) a0o_push(t, T.faceB, T.faceB + 1.3, 2.2, 1.0, E, GAIA.p, [820, 480], [560, 520]);
  else camPath(t, [[T.faceB + 1.3, 1.0, 0.5, 0.5], [V.t1, 1.04, 0.52, 0.52]]);
  a0o_world(t);
});
// gaia_memories (Wide, tilted up into the sky over her brow: framed memories float up from her brow like clouds on "watched", "closely",
// "the rest": a baby, a boy with a spear, a young soldier; her eye follows each; on "Kratos," the young soldier kicks with a sparkle
// and the camera eases toward it)
VIEW('gaia_memories', (t, V) => {
  const T = a0o_T();
  camPath(t, [[V.t, 1.16, 0.43, 0.36], [T.kratos, 1.24, 0.45, 0.33], [V.t1, 1.32, 0.5, 0.31]]);
  a0o_world(t, { memories: a0o_mems() });
  layer(1, () => a0o_ting(1040 + 92, 225 - 66, t - T.kratos - 0.05, 30));
});
// sparta_far (Medium on the near plain: young Kratos at the head of a column marching east, two banners up; her eye watches from the hill
// behind; on "the youngest captain" he punches forward-up with a smirk and his tag types in)
VIEW('sparta_far', (t, V) => {
  const T = a0o_T();
  camPath(t, [[V.t, 1.55, 0.446, 0.782], [V.t1, 1.6, 0.506, 0.787]]);
  let K = null; a0o_world(t, { cast: t2 => { a0o_army(t2); K = a0o_kratos(t2); } });
  const [hx, hy] = w2s(...K.head); tagCue(t, T.captain + 0.05, V.t1 + 1, hx, hy, K.R * CAM.z, 'CAPTAIN KRATOS');
});
// gaia_feet (HighAngle Wide: her eye above, tiny Sparta at the foot of her hill; one tiny soldier marching east, chin up, never looking
// down. On "notice" her lid drops to half, deadpan; on "Mortals never look down" her eye slides sideways, away from him)
VIEW('gaia_feet', (t, V) => {
  const T = a0o_T();
  camPath(t, [[V.t, 1.35, 0.56, 0.66], [V.t1, 1.4, 0.575, 0.68]]);
  a0o_world(t, { far: t2 => { a0o_army(t2, a0o_tinyX(t2), 950, 0.18 / A0O.s); a0o_tiny(t2); } });   // his column follows him, scaled to the far plain
});
// counter0 (Medium: Kratos marching east, chin up, smug; BATTLES LOST 0 pops in on "He had never lost" and kicks on "battle".
// Beat storm_far "Then came the night": the camera swings east and pulls back: on the far horizon a storm rolls in with fire under it,
// lightning on "night", the light goes dark and red; the 0 shudders on "nearly")
VIEW('counter0', (t, V) => {
  const T = a0o_T(), x = a0o_kx(t);
  const [h0, h1] = t > T.storm ? handheld(t, 2.2 * ease((t - T.storm) / 0.8)) : [0, 0];
  if (t < T.storm) camPath(t, [[V.t, 2.6, (x + 250) / 1920, 956 / 1080], [T.storm, 2.7, (x + 252) / 1920, 956 / 1080]]);
  else { const u = ease((t - T.storm) / 1.1), z = 2.7 * Math.pow(1.6 / 2.7, u); cam(z, lerp(x + 252, 1480, u) / 1920, lerp(956, 790, u) / 1080, h0, h1); }
  const q = t < T.storm ? 1 : 1 - ease((t - T.storm) / 1.1), sp = [lerp(118, A0O_SQ[0], q), lerp(112, A0O_SQ[1], q), lerp(50, A0O_SQ[2], q)];
  a0o_world(t, { cast: t2 => { a0o_army(t2, a0o_kx(t2), A0O.y, 1, sp); a0o_kratos(t2, 0.12); } });   // the same column still behind him, ranks closed up in the close framing
  counterCue(t, T.lost + 0.04, T.nearly + 0.75, 'BATTLES LOST', 0, { kickAt: t > T.nearly ? T.nearly : T.battle + 0.05 });   // kicks on "battle", shudders on "nearly"
});
// mouth (Insert on the storm: one word bubble of unreadable red scrawl rises from the far fires into the cloud; it flares on "shouted";
// on "anyway" the cloud swallows it with a red flash)
VIEW('mouth', (t, V) => {
  const T = a0o_T(), [sx, sy] = GAIA.storm, [h0, h1] = handheld(t, 2.5, 3);
  const [z, fx, fy] = gaiaCam(lerp(3.3, 3.6, V.u), sx + 10, lerp(sy + 60, sy + 10, ease((t - V.t) / (T.swallow - V.t))), GAIA.sp, 960, 540);
  cam(z, fx, fy, h0, h1);
  a0o_world(t, { stormMid: a0o_bubble });
});
// gaia_close (CloseUp on her eye in the storm light, looking east where the storm was; it slowly closes from "He paid", the brow sad;
// THE OATH TO ARES drops below it on "for the rest of his life")
VIEW('gaia_close', (t, V) => {
  const T = a0o_T();
  a0o_push(t, V.t, V.t1, 3.2, 3.5, GAIA.eye, GAIA.p, [960, 390], [960, 380]);
  a0o_world(t);
  const d = t - T.title; titleCue(t, T.title, 99, 'THE OATH TO ARES', null, 840 - 300 * (1 - Math.min(spring(d * 1.15), 1.08)));
});

// ---------- 5. sound ----------
SHOT('open_gaia', {
  plan(S) {
    const T = a0o_T();
    sfx(T.open0, 'heavy-sliding-door', 0.22);                                  // the stone lid grinds open
    sfx(T.open0 + 0.15, 'debris-fall', 0.18);                                  // dust falls off it
    sfx(T.saw - 0.03, 'short-wind-swoosh', 0.3);                               // the birds lift off her cheek
    sfx(T.faceB, 'whoosh-air', 0.3);                                           // pull out
    sfx(T.lapse0, 'sweep-small', 0.3);                                         // the ages begin to pass
    sfx(T.mortal + 0.3, 'footsteps-forest-ground', 0.18);                      // tiny mortals walk in
    for (let i = 0; i < 4; i++) sfx(T.city0 + 0.08 + i * 0.16, 'pop-bubble', 0.16);   // the city pops up
    for (const k of ['watched', 'closely', 'rest']) sfx(T[k] + 0.05, 'pop-long', 0.32);   // the memories float up
    sfx(T.kratos + 0.05, 'sparkle-arcade', 0.25);                              // "Kratos," kick
    for (let k = Math.ceil(T.far * 2); k / 2 < T.feet - 0.05; k++) sfx(k / 2, k % 2 ? 'heavy-grass-step' : 'grass-step', 0.2);   // the column marches
    sfx(T.captain + 0.05, 'quick-swoosh-accent', 0.28);                        // his fist forward
    sfx(T.captain + 0.05, 'pop-explainer', 0.35); typeTicks('CAPTAIN KRATOS', T.captain + 0.25, 34, 0.28);
    sfx(T.half, 'sweep-small', 0.22);                                          // the lid drops to half
    sfx(T.slide, 'heavy-sliding-door', 0.26);                                  // her eye slides sideways, deadpan
    for (let k = Math.ceil(T.c0 * 2); k / 2 < T.storm; k++) sfx(k / 2, k % 2 ? 'heavy-grass-step' : 'grass-step', 0.18);
    sfx(T.lost + 0.04, 'pop-explainer', 0.4);                                  // the counter pops in
    sfx(T.battle + 0.05, 'stamp-thud', 0.35);                                  // ... and kicks
    sfx(T.storm, 'whoosh-air', 0.35);                                          // the camera swings east
    EV.push({ t: +(T.storm + 0.3).toFixed(3), name: 'thunder-distant', gain: 0.5, len: 3.2 });   // the storm rolls in
    EV.push({ t: +T.flash[0].toFixed(3), name: 'thunder-rumble', gain: 0.45, len: 2.6 });         // lightning on "night"
    sfx(T.nearly + 0.75, 'sweep-small', 0.2);                                  // the counter leaves
    sfx(T.bubble, 'pop-long', 0.35);                                           // the bubble rises
    sfx(T.shouted + 0.05, 'impact-whoosh-deep', 0.35);                         // ... flares on "shouted"
    EV.push({ t: +T.flash[1].toFixed(3), name: 'boom-epic-afar', gain: 0.5, len: 2.4 });          // the storm swallows it
    sfx(T.shut0 + 0.1, 'heavy-sliding-door', 0.2);                             // her lid slowly closes
    sfx(T.title + 0.28, 'stamp-thud', 0.6); typeTicks('THE OATH TO ARES', T.title + 0.2, 22, 0.3);  // the title drops
  },
  amb: [{ name: 'sea-waves-birds', gain: 0.13, t1: a0o_T().storm + 0.3 }, { name: 'wind-blowing', gain: 0.1 },
    { name: 'suspense-ambience', gain: 0.2, t0: a0o_T().storm }],
});
