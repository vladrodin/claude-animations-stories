// c1_night (void_light), script v2.1: "Chaos had children of its own: Erebus, the darkness, and black Night. Out of that darkness came
// light. Erebus and Night had two children: Aether, the bright air, and Day. That is why night and day still take turns. When the dark
// mother comes home, her bright daughter goes out."
// Round 2 (27 Nov), answering "plain, details missing" and "more life": the dark falls over Gaia's land (sky darkens, stars come out,
// her flowers close), the shadows shed mist as they rise, stars turn in Night's hair, glitter swirls in the blue air, daylight spills
// over the hills and the flowers open again; Gaia and the two stone faces on her hip watch everything (eyes follow, smiles fade and come back).
// Staging: the giants stand far off behind Gaia's body (clipped to the sky above her line): Erebus a black fog with a heavy face at
// (560, 330), Night at x 1040 (s 1.25, feet hidden at 760); Day lands at 1450 and walks to 1260 (s 1.1).
// Views: shadows (wide: Eros's glow drifts off; the gap churns on "Chaos had", her smile fades; on "children" the fog and the tall woman
// lift out of the mist, mist streaming off them, the dark falls, the flowers close) | erebus_night (medium: his heavy eyes open on
// "Erebus", the fog swells on "darkness", tag; Night's eyes open and stars pop into her hair on "black Night", tag; + beat spark: push
// in as she reaches to the fog and a tendril reaches back; a point of light opens between them on "light": she starts, he widens his eyes)
// | aether (medium: she gathers the light in her cupped hands; it splits in two on "two"; the blue one rises on "Aether" (TiltUp) and
// blooms across the top of the sky on "the bright air"; both tip their heads up; tag) | day (wide: a tiny woman of light stands up in
// Night's hands on "and Day"; Night lifts her high; daylight spills over the hills, the flowers open, Erebus sinks away; tag; Day leaps
// right and lands grown beside the stone faces, laughing) | pass (wide: Day walks to her mother; Night's hand on her shoulder on "comes
// home"; closer on the two faces on "her bright daughter", they nod; on "goes out" Night sighs and walks off left, Day turns out to the world).
// Layout (copy of c4_first): 1 word times, 2 the world as pure functions of t, 3 framings, 4 views, then the SHOT sound plan.

// ---------- 1. word times (never typed by hand) ----------
let c1n_t = null;
function c1n_T() {
  if (c1n_t) return c1n_t;
  const sh = TL.shots.find(s => s.id === 'c1_night'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, chaos: w('Chaos had'), children: w('children of its'), own: w('its own'), erebus: w('Erebus the'), dark1: w('the darkness and'),
    black: w('black Night'), night: w('Night Out'), out: w('Out of that'), dark2: w('that darkness came'), came: w('came light'), light: w('light Erebus'),
    erebus2: w('Erebus and Night'), two: w('two children'), aether: w('Aether'), bright: w('the bright air'), air: w('air and'), andday: w('and Day'), day: w('Day That'),
    why: w('That is why'), night3: w('night and day'), turns: w('take turns'), when: w('When the'), mother: w('dark mother'), comes: w('comes home'), home: w('home her'),
    herb: w('her bright daughter'), daughter: w('daughter'), goes: w('goes out'), outw: w('out But') };
  for (const n of ['erebus_night', 'aether', 'day', 'pass']) T['v_' + n] = view(n).t;
  T.b_spark = view('erebus_night').beats.find(b => b.v === 'spark').t;
  T.churn = T.chaos + 0.05;                                        // the gap's mist churns, Gaia's smile fades
  T.riseE = T.children + 0.02; T.riseN = T.children + 0.3;         // the fog lifts first, the tall woman just after
  T.eyesE = T.erebus + 0.05; T.swell = T.dark1 + 0.12;             // his heavy eyes open; the fog swells on "darkness"
  T.eyesN = T.black + 0.12;                                        // her eyes open, the stars pop into her hair
  T.reach = T.out + 0.04; T.tendril = T.out + 0.18;                // she reaches to the fog, a tendril reaches back
  T.spark = T.came + 0.26;                                         // the point of light opens on "light"
  T.cup0 = T.v_aether + 0.05; T.cup1 = T.cup0 + 0.45;              // she gathers the light into her cupped hands
  T.split = T.two + 0.06;                                          // the light splits in two
  T.rise0 = T.aether + 0.04; T.rise1 = T.rise0 + 0.85;             // the blue light rises (Aether)
  T.bloom = T.bright + 0.08; T.headsUp = T.bright + 0.05;          // it blooms across the sky; both tip their heads up
  T.stand = T.andday + 0.04; T.lift0 = T.day + 0.02; T.lift1 = T.lift0 + 0.45;   // tiny Day stands up in Night's hands; Night lifts her
  T.spill = T.day + 0.12;                                          // daylight spills over the hills (left to right, 1.3 s)
  T.sink = T.day + 0.4;                                            // Erebus sinks away from the light
  T.leap0 = T.night3 + 0.02; T.leap1 = T.leap0 + 0.5;              // Day leaps right and lands grown
  T.walk0 = T.v_pass + 0.05; T.walk1 = T.when + 0.02;              // Day walks to her mother
  T.hand = T.comes + 0.02;                                         // Night's hand on Day's shoulder
  T.nodN = T.herb + 0.12; T.nodD = T.herb + 0.36;                  // the two nods
  T.sigh = T.goes + 0.04; T.turnN = T.goes + 0.2; T.leave = T.goes + 0.26;   // Night sighs, turns and walks off left
  T.turnD = T.goes + 0.18; T.spread = T.goes + 0.26;                // Day turns out to the world, both arms up to the sky
  T.tagE = T.erebus + 0.06; T.tagEEnd = T.tagE + 1.5;
  T.tagN = T.black + 0.08; T.tagNEnd = T.tagN + 1.55;
  T.tagA = T.aether + 0.06; T.tagAEnd = T.tagA + 1.55;
  T.tagD = T.day + 0.16; T.tagDEnd = T.tagD + 1.55;
  return (c1n_t = T);
}

// ---------- 2. the world ----------
const C1N_E = { x: 560, y: 330, s: 1.0 }, C1N_N = { x: 1040, y: 760, s: 1.25 }, C1N_D = { y: 780, s: 1.1, land: 1450, meet: 1260 };
const C1N_SPARK = [838, 466];                                     // where her hand and the fog's tendril meet (outside the fog, in front of her)
const c1n_tw = (t, keys) => camKeys(t, keys.map(([tk, v]) => [tk, v, 0, 0]))[0];                    // eased value between [t, v] keys
const c1n_pulse = (t, t0, d = 0.5) => Math.sin(Math.PI * clamp((t - t0) / d));                    // 0 -> 1 -> 0 over d seconds
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty)
function c1n_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const c1n_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// the light of the place: the dark falls as the shadows rise; the spark and Aether lift it a little; full daylight with Day
function c1n_dawn(t) { const T = c1n_T();
  return c1n_tw(t, [[T.t0, 0.86], [T.churn, 0.84], [T.riseE + 0.2, 0.62], [T.v_erebus_night, 0.32], [T.night, 0.2], [T.spark, 0.2], [T.spark + 0.4, 0.27],
    [T.rise0, 0.28], [T.bloom + 0.3, 0.42], [T.spill, 0.5], [T.spill + 1.1, 1.0]]); }
function c1n_nightK(t) { return clamp((0.8 - c1n_dawn(t)) / 0.58); }                                 // 0 day .. 1 the darkest
// Eros's glow (end of c1_first, at ~(1400, 310)) drifts away up-left and shrinks away
function c1n_eros(t) { const T = c1n_T(), u = (t - T.t0) / 1.7; if (u >= 1) return null;
  return { x: lerp(1400, 1230, u), y: lerp(310, 150, easeIn(u) * 0.6 + u * 0.4), s: 0.44 * (1 - easeIn(u)) }; }

// ---------- Gaia (her face in the hills) and the two stone faces on her hip ----------
function c1n_gaia(t) {
  const T = c1n_T(), lean = 0.05 * Math.sin(t * 1.1), d = c1n_dayState(t);
  if (t < T.churn) return { eyes: 'open', mouth: 'smile', look: 0.7, up: 0.5, lean };
  if (t < T.riseE) return { eyes: 'open', mouth: 'flat', look: lerp(0.7, 0.1, ease((t - T.churn) / 0.4)), up: 0.7, brow: 0.2, lean };
  if (t < T.erebus) return { eyes: 'big', mouth: 'flat', look: 0.05, up: 1, brow: 0.45, lean };                         // the fog rises right above her
  if (t < T.black) return { eyes: 'open', mouth: 'flat', look: -0.15, up: 1, brow: 0.3, lean };
  if (t < T.spark) return { eyes: 'open', mouth: 'flat', look: 0.8, up: 0.8, brow: 0.3, lean };                         // to Night
  if (t < T.rise0) return { eyes: 'big', mouth: 'smile', look: 0.6, up: 0.7, brow: 0.5, lean };                          // the light!
  if (t < T.stand) return { eyes: 'open', mouth: 'smile', look: 0.25, up: 1, brow: 0.4, lean };                          // up after Aether
  if (t < T.leap0) return { eyes: 'open', mouth: 'smile', look: 0.8, up: 0.8, brow: 0.3, lean, blush: ease((t - T.spill) / 0.5) * 0.6 };
  if (t < T.leave) return { eyes: 'open', mouth: 'smile', look: d ? clamp((d.x - 560) / 900, -1, 1) : 1, up: 0.5, brow: 0.2, lean, blush: 0.6 };
  return { eyes: 'open', mouth: 'smile', look: 0.35, up: 1, brow: 0.1, lean, blush: 0.6 };                                 // after Night as she walks home
}
function c1n_blush(g, a) { if (!g || a <= 0.02) return; for (const [ex, ey] of g.eyes) { ell(ex + (ex < VL_FACE.x ? -6 : 6), ey + 42 * VL_FACE.s * 1.6, 34 * VL_FACE.s, 16 * VL_FACE.s); X.fillStyle = `rgba(232,120,120,${0.45 * a})`; X.fill(); } }
function c1n_stones(t) {                                          // soft brows always (c1_first's end); smiles fade in the dark, come back with Day
  const T = c1n_T(), d = c1n_dayState(t), up = ease((t - T.riseE) / 0.5);
  const smile = 1 - 0.85 * up + 0.85 * ease((t - T.leap1) / 0.4);
  const look = d && t > T.leap0 ? [clamp((d.x - 1570) / 140, -1, 1), clamp((d.x - 1750) / 140, -1, 1)] : lerp(0, -0.9, up);
  return { soft: 1, smile: clamp(smile), look };
}
// c1_first's end state on her hip: the single bud bowed right over, three hip flowers drooped (left of the stones), two open (right)
const C1N_HIP = [1418, 1446, 1474, 1840, 1872].map((x, i) => ({ x, c: [1, 0, 2, 0, 1][i], h: 26 + 8 * rnd(i * 5), dy: VL_LAND_Y(x) + 12 - VL_NEAR_Y(x) }));
function c1n_bud(t, op) {
  const tt = twos(t), x = VL_BUD.x, h = 78, y0 = VL_NEAR_Y(x) + 18, a = 1.2 + Math.sin(tt * 1.5 + x) * 0.04;
  const mx = x + Math.sin(a * 0.5) * h * 0.55, my = y0 - Math.cos(a * 0.5) * h * 0.55, hx = mx + Math.sin(a) * h * 0.45, hy = my - Math.cos(a) * h * 0.45;
  X.lineCap = 'round'; X.strokeStyle = '#3e6a2e'; X.lineWidth = 6; X.beginPath(); X.moveTo(x, y0); X.quadraticCurveTo(mx, my, hx, hy); X.stroke();
  X.fillStyle = '#4e7a36'; ell(x - 10, y0 - h * 0.3, 12, 4.5, 0.5); X.fill(); ell(x + 9, y0 - h * 0.18, 11, 4, -0.5); X.fill();
  X.save(); X.translate(hx, hy); X.rotate(a); const r = 13;
  for (const k of [-1, 1]) { X.save(); X.rotate(k * op * 0.7); ell(k * 3, -r * 0.9, r * 0.55, r * 1.05); X.fillStyle = '#f2b8c8'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#b06a80'; X.stroke(); X.restore(); }
  ell(0, -r * 0.8, r * 0.45, r * (0.95 - 0.2 * op)); X.fillStyle = '#f6d0da'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#b06a80'; X.stroke();
  P([[-r * 0.5, -r * 0.1], [0, r * 0.25], [r * 0.5, -r * 0.1]]); X.fillStyle = '#4e7a36'; X.fill();
  X.restore();
}
// how open a flower at x is: open (c1_first's end), closing as the dark falls (a wave from the back, left to right), opening again
// as the daylight spills over it (the same wave as the spill)
const c1n_closeT = x => c1n_T().riseE + 0.35 + (x - 800) / 1100 * 0.7;
const c1n_spillX = t => { const T = c1n_T(); return lerp(380, 2300, ease((t - T.spill) / 1.3)); };
const c1n_openT = x => { const T = c1n_T(); return T.spill + clamp((x - 380) / 1920) * 1.3 * 0.85; };
function c1n_open(t, x) { const c = ease((t - c1n_closeT(x)) / 0.55), o = clamp(spring((t - c1n_openT(x)) * 0.9), 0, 1.08); return 1 - 0.5 * c + 0.5 * o * (c > 0.5 ? 1 : 0); }
function c1n_hipFlowers(t) {
  C1N_HIP.forEach((f, i) => { const right = f.x > 1800, g = c1n_open(t, f.x); vlFlower(t, f, g, right ? 0.08 : 1.15, 0); });
  c1n_bud(t, 0.65 * c1n_open(t, VL_BUD.x) - 0.3);
}

// ---------- the people as functions of t ----------
// Erebus: rises out of the gap; heavy-lidded and aloof; swells on "darkness"; looks to Night; a tendril reaches to her hand;
// eyes widen at the light; looks up at Aether; squints in the daylight and sinks away behind Gaia's head
function c1n_erebus(t) {
  const T = c1n_T(), r = easeOut((t - T.riseE) / 1.4), sink = ease((t - T.sink) / 1.2);
  const swell = 1 + 0.14 * c1n_pulse(t, T.swell, 0.9);
  const lid = t < T.eyesE ? 0.1 : t < T.spark ? lerp(0.1, 0.5, ease((t - T.eyesE) / 0.5)) : t < T.spark + 0.9 ? 1 : t < T.sink ? (t > T.rise0 ? 0.8 : 0.55) : lerp(0.55, 0.22, ease((t - T.sink) / 0.3));
  const lookX = t < T.black ? 0 : t < T.rise0 ? 0.9 : t < T.sink ? 0.2 : 0.7, lookY = t < T.reach ? 0 : t < T.rise0 ? -0.7 : t < T.sink ? 1 : 0;
  return { x: C1N_E.x + 10 * Math.sin(t * 0.7) - 40 * sink, y: C1N_E.y + (1 - r) * 560 + 520 * sink, s: C1N_E.s * swell * (1 - 0.12 * sink), r, lid, lookX, lookY,
    brow: t > T.spark && t < T.spark + 0.9 ? 0.6 : t > T.sink ? -0.4 : 0, sink };
}
// his heavy face drawn over EREBUS's eyes: pale slits under a heavy brow, the pupils follow, a faint wide mouth
function c1n_erebusFace(t, e) {
  const s = e.s, cy = e.y - 20 * s, shut = blinkAt(t, 13) && e.lid < 0.9, h = shut ? 1.5 : lerp(2, 15, e.lid);
  for (const k of [-1, 1]) { const ex = e.x + k * 60 * s;
    ell(ex, cy, 40 * s, 20 * s); X.fillStyle = 'rgba(4,4,8,.92)'; X.fill();                                         // cover EREBUS's own eyes
    X.save(); ell(ex, cy, 30 * s, h * s); X.fillStyle = 'rgba(160,160,200,.78)'; X.fill(); X.clip();
    circ(ex + e.lookX * 12 * s, cy - e.lookY * 8 * s, 8 * s); X.fillStyle = 'rgba(16,16,34,.95)'; X.fill(); X.restore();
    X.strokeStyle = 'rgba(70,70,96,.75)'; X.lineWidth = 7 * s; X.lineCap = 'round'; X.beginPath();                   // the heavy brow
    X.moveTo(ex - k * 32 * s, cy - (16 + 6 * e.brow) * s - (k > 0 ? 0 : 0)); X.quadraticCurveTo(ex, cy - (26 + 8 * e.brow) * s, ex + k * 34 * s, cy - (12 - 4 * e.brow) * s); X.stroke(); }
  X.strokeStyle = 'rgba(110,110,140,.4)'; X.lineWidth = 5 * s; X.beginPath(); X.moveTo(e.x - 46 * s, e.y + 58 * s); X.quadraticCurveTo(e.x, e.y + (52 + 10 * e.brow) * s, e.x + 46 * s, e.y + 58 * s); X.stroke();
}
// the tendril of fog that reaches to Night's hand (from the fog's right side)
function c1n_tendril(t, e) {
  const T = c1n_T(), u = ease((t - T.tendril) / 0.55) * (1 - ease((t - T.cup0) / 0.5)); if (u <= 0.01) return;
  const tt = twos(t), x0 = e.x + 190 * e.s, y0 = e.y + 120 * e.s, x1 = lerp(x0, C1N_SPARK[0] - 22, u), y1 = lerp(y0, C1N_SPARK[1] + 6, u);
  const pts = []; for (let i = 0; i <= 12; i++) { const k = i / 12; pts.push([lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 30 + Math.sin(tt * 3 + k * 6) * 5 * k, lerp(40, 11, k)]); }
  for (const [x, y, r] of pts) { ell(x, y, r * 1.25 + 4, r + 4); X.fillStyle = 'rgba(110,110,150,.22)'; X.fill(); }          // a faint pale rim so it reads against the dark
  for (const [x, y, r] of pts) { ell(x, y, r * 1.25, r); X.fillStyle = 'rgba(6,6,12,.9)'; X.fill(); }
  circ(x1, y1, 9); X.fillStyle = 'rgba(4,4,8,.95)'; X.fill();
}
// mist streaming off the rising shadows (soft grey wisps sliding down and fading)
function c1n_streamers(t, cx, cy, w, t0, dur = 2.4) {
  const d = t - t0; if (d < 0 || d > dur + 1) return; const v = clamp(Math.sin(Math.PI * clamp(d / dur)));
  for (let i = 0; i < 14; i++) { const ph = (d * (0.55 + 0.25 * rnd(i * 3)) + rnd(i * 7)) % 1, x = cx + (rnd(i) - 0.5) * w + Math.sin(ph * 5 + i) * 14, y = cy + ph * 260;
    const r = 30 + 30 * rnd(i * 5) + ph * 30, a = 0.32 * v * Math.sin(Math.PI * ph), g = X.createRadialGradient(x, y, 3, x, y, r);
    g.addColorStop(0, `rgba(200,200,214,${a})`); g.addColorStop(1, 'rgba(200,200,214,0)'); X.save(); X.translate(x, y); X.scale(0.6, 1.2); X.translate(-x, -y); X.fillStyle = g; circ(x, y, r); X.fill(); X.restore(); }
}
// Night at t: rises with her eyes shut; opens them on "black Night"; reaches to the fog; starts at the light; cups it; looks up at Aether;
// turns right (cut) and lifts Day; watches her leap; hand on her shoulder; nods; sighs, turns and walks home to the left
function c1n_nightState(t) {
  const T = c1n_T(), N = C1N_N, r = easeOut((t - T.riseN) / 1.5), A = (side, tx, ty, x = N.x) => c1n_arm(x, N.y, N.s, side, tx, ty);
  const o = { x: N.x, y: N.y + (1 - r) * 600, s: N.s, flip: true, L: 'rest', R: 'rest', tilt: 0, eyes: 'open', mouth: 'flat', look: 0, lookUp: 0, brow: 0, walk: 0, r };
  const tt = twos(t);
  if (t < T.v_day) {                                               // facing left (to Erebus)
    o.eyes = t < T.eyesN ? 'closed' : 'open'; o.tilt = t < T.eyesN ? 0.1 : -0.02;
    o.look = t < T.eyesN ? 0 : -0.6;
    if (t >= T.reach) { const re = ease((t - T.reach) / 0.42), back = 0.5 * c1n_pulse(t, T.spark, 0.35);
      o.L = c1n_mix(poseOf('rest'), A(-1, C1N_SPARK[0] + 21 + 18 * back, C1N_SPARK[1] + 2 + 8 * back), re); o.lookUp = -0.45 * re; o.tilt = 0.08 * re; }
    if (t >= T.spark && t < T.v_aether) { const j = c1n_pulse(t, T.spark, 0.3); o.eyes = 'big'; o.mouth = t < T.spark + 0.7 ? 'O' : 'smile'; o.brow = -0.6; o.tilt = 0.08 - 0.12 * j; o.y -= 8 * j; o.lookUp = -0.7; o.blink = false; }
    if (t >= T.v_aether) {                                         // she gathers the light into her cupped hands, then looks up after Aether
      const cu = ease((t - T.cup0) / (T.cup1 - T.cup0)), from = A(-1, C1N_SPARK[0] + 21, C1N_SPARK[1] + 2);
      o.L = c1n_mix(from, A(-1, N.x - 96, 548), cu); o.R = c1n_mix(poseOf('rest'), A(1, N.x - 38, 552), cu);
      const up = ease((t - T.rise0) / 0.6), up2 = ease((t - T.headsUp) / 0.4), sp = c1n_pulse(t, T.split, 0.5);
      o.eyes = sp > 0.2 ? 'big' : 'open'; o.mouth = up > 0.3 && up2 < 0.5 ? 'O' : 'smile'; o.brow = -0.3 - 0.3 * sp;
      o.lookUp = lerp(-0.75, 0.9, up); o.tilt = lerp(0.12, -0.04, up) - 0.2 * up2; o.look = lerp(-0.4, -0.2, up);
    }
    return o;
  }
  o.flip = false;                                                  // facing right: Day, the light, the world
  if (t < T.v_pass) {
    const hold = [A(-1, N.x + 38, 548), A(1, N.x + 98, 546)], high = [A(-1, N.x + 78, 322), A(1, N.x + 130, 318)], lu = ease((t - T.lift0) / (T.lift1 - T.lift0));
    const down = ease((t - T.leap0 - 0.1) / 0.6), toss = c1n_pulse(t, T.leap0 - 0.08, 0.35);
    o.L = c1n_mix(c1n_mix(hold[0], high[0], lu), POSE.rest, down); o.R = c1n_mix(c1n_mix(hold[1], high[1], lu), POSE.rest, down);
    if (toss > 0) { o.L = [o.L[0] + 0.1 * toss, o.L[1] - 0.12 * toss]; o.R = [o.R[0] + 0.1 * toss, o.R[1] - 0.12 * toss]; }
    o.eyes = 'open'; o.mouth = 'smile'; o.brow = -0.4; o.look = t < T.leap0 ? 0.3 : 1;
    o.lookUp = t < T.lift0 ? -0.6 : t < T.leap0 + 0.2 ? lerp(-0.6, 0.7, lu) : lerp(0.7, -0.1, ease((t - T.leap0 - 0.2) / 0.3));
    o.tilt = t < T.lift0 ? 0.1 : t < T.leap0 ? -0.1 * lu : 0.05 + 0.15 * c1n_pulse(t, T.leap1 + 0.1, 0.5);   // a proud nod when Day lands
    return o;
  }
  // the pass: she waits for Day; her hand on Day's shoulder on "comes home"; a nod; on "goes out" a sigh, she turns and walks home
  const d = c1n_dayState(t), sh = [d.x - 70 * C1N_D.s, C1N_D.y - 290 * C1N_D.s - 6];
  const on = ease((t - T.hand) / 0.4) * (1 - ease((t - T.goes - 0.02) / 0.3)), lv = clamp((t - T.leave) / 1.0);
  o.x = lerp(N.x, 720, lv); o.flip = t >= T.turnN; o.walk = t > T.leave ? 1.6 : 0;
  o.R = t < T.turnN ? c1n_mix(poseOf('rest'), A(1, sh[0], sh[1], o.x), on) : 'rest';
  o.look = o.flip ? 0 : 0.6; o.lookUp = o.flip ? 0 : -0.25 * on; o.mouth = 'smile'; o.brow = -0.2;
  o.tilt = (o.flip ? 0.02 : 0.06) + 0.2 * c1n_pulse(t, T.nodN, 0.55);
  if (t > T.sigh && t < T.sigh + 0.45) { o.eyes = 'closed'; o.y += 5 * c1n_pulse(t, T.sigh, 0.45); }
  return o;
}
// Day at t (null before she is born): a tiny woman of light in Night's hands, lifted high; leaps right and lands grown; walks to her
// mother; looks up at her, nods; turns out to the world, arms wide
function c1n_dayState(t, n) {
  const T = c1n_T(); if (t < T.stand) return null;
  const D = C1N_D, tt = twos(t), o = { flip: false, L: 'rest', R: 'rest', tilt: 0, eyes: 'open', mouth: 'smile', look: 0, lookUp: 0, walk: 0 };
  if (t < T.leap0) {                                               // standing in Night's hands (their middle, a little above)
    n = n || c1n_nightG(t); const hx = (n.hands[0][0] + n.hands[1][0]) / 2, hy = Math.min(n.hands[0][1], n.hands[1][1]) - 12;
    const arms = ease((t - T.day) / 0.35);
    return { ...o, x: hx, y: hy, s: 0.22 * Math.min(pop(t - T.stand), 1.15), L: c1n_mix([0.5, -0.95], [0.95, -0.4], arms), R: c1n_mix([0.5, -0.95], [0.95, -0.4], arms), lookUp: 0.4, look: -0.3 };
  }
  if (t < T.v_pass) {
    const u = clamp((t - T.leap0) / (T.leap1 - T.leap0)), n0 = c1n_nightG(T.leap0 - 0.001), sx = (n0.hands[0][0] + n0.hands[1][0]) / 2, sy = Math.min(n0.hands[0][1], n0.hands[1][1]) - 12;
    if (u < 1) return { ...o, x: lerp(sx, D.land, ease(u)), y: lerp(sy, D.y, u) - Math.sin(Math.PI * u) * 120, s: lerp(0.22, D.s, ease(u) * ease(u)), L: [0.7, -0.9], R: [0.7, -0.9], tilt: -0.1 };
    const d = t - T.leap1, bounce = 10 * Math.exp(-9 * d) * Math.sin(16 * d), laugh = t < T.leap1 + 0.7;
    return { ...o, x: D.land, y: D.y + bounce, s: D.s, flip: true, L: c1n_mix([0.95, -0.45], poseOf('rest'), ease((t - T.leap1 - 0.6) / 0.5)),
      R: c1n_mix([0.95, -0.45], poseOf('rest'), ease((t - T.leap1 - 0.6) / 0.5)), eyes: laugh ? 'closed' : 'open', mouth: 'smile', tilt: laugh ? -0.08 + 0.04 * Math.sin(tt * 20) : 0, look: -0.6 };
  }
  const u = clamp((t - T.walk0) / (T.walk1 - T.walk0)), x0 = lerp(D.land, D.meet, ease(u));
  const turned = t >= T.turnD, step = clamp((t - T.turnD) / 0.6), sp = ease((t - T.spread) / 0.45);
  const x = turned ? x0 + 40 * ease(step) : x0, up = ease((t - T.hand) / 0.3);
  return { ...o, x, y: D.y, s: D.s, flip: !turned, walk: (u > 0 && u < 1) || (turned && step < 1) ? 1.6 : 0,
    L: turned ? c1n_mix(poseOf('rest'), [0.35, -1.0], sp) : 'rest', R: turned ? c1n_mix(poseOf('rest'), [0.45, -0.95], sp) : 'rest',   // both arms up to the sky
    look: turned ? 0.4 : -0.8, lookUp: turned ? 0.3 : 0.35 * up, tilt: (turned ? -0.06 * sp : -0.06 * up) + 0.2 * c1n_pulse(t, T.nodD, 0.55), eyes: 'open', mouth: 'smile' };
}
// Night's figure geometry at t without drawing it (to place Day in her hands): draw off-screen is wasteful, so compute the hands like god()
function c1n_nightG(t) {
  const o = c1n_nightState(t), s = o.s, f = o.flip ? -1 : 1, br = Math.sin(twos(t) * 2.4 + 83) * 3 * s, shY = o.y - 290 * s + br * 0.5;
  const hands = [[-1, o.L], [1, o.R]].map(([side, p]) => { let [px, py] = poseOf(p); const L = 150 * s, sx = o.x + side * 58 * s, sy = shY + 12 * s;
    let tx = sx + side * px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy); if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; } return [tx, ty]; });
  return { hands, head: [o.x + (o.look || 0) * 6 * s, shY - 72 * s + br] };
}
function c1n_hairStars(t, g, born) {                              // stars in Night's hair: they pop in one by one, then twinkle and turn slowly
  const tt = twos(t), [hx, hy] = g.head, R = g.R;
  for (let i = 0; i < 11; i++) { const d = t - born - i * 0.06; if (d <= 0) continue;
    const a = Math.PI * (1.08 + 0.84 * (i / 10)) + 0.05 * Math.sin(tt * 0.6 + i), rr2 = R * (i % 3 === 0 ? 1.08 : 0.86), x = hx + Math.cos(a) * rr2, y = hy + Math.sin(a) * rr2 * 0.95;
    const k = Math.min(pop(d), 1.25) * (0.75 + 0.35 * Math.abs(Math.sin(tt * 2.2 + i * 1.7))), r = (i % 3 === 0 ? 7 : 5) * k * (R / 72), spin = tt * 0.8 + i;
    X.fillStyle = '#fff6d8'; X.beginPath();
    for (let j = 0; j < 8; j++) { const aa = spin + j * Math.PI / 4, rad = j % 2 ? r * 0.38 : r * 1.6; X.lineTo(x + Math.cos(aa) * rad, y + Math.sin(aa) * rad); } X.closePath(); X.fill(); }
}
// the lights: the spark between hand and fog, gathered into her hands; split in two on "two"; the blue rises and blooms (Aether);
// the gold stays in her hands until Day stands up out of it
function c1n_lights(t) {
  const T = c1n_T(), out = {}; if (t < T.spark) return out;
  const tt = twos(t), n = c1n_nightG(t), cupped = [(n.hands[0][0] + n.hands[1][0]) / 2, Math.min(n.hands[0][1], n.hands[1][1]) - 22];
  const cu = ease((t - T.cup0) / (T.cup1 - T.cup0)), base = [lerp(C1N_SPARK[0], cupped[0], cu), lerp(C1N_SPARK[1], cupped[1], cu)];
  const d = t - T.spark;
  if (d < 0.5) { X.save(); X.globalAlpha = 1 - d / 0.5; X.strokeStyle = 'rgba(255,250,230,1)'; X.lineWidth = 5; circ(base[0], base[1], 12 + 70 * easeOut(d / 0.5)); X.stroke(); X.restore(); }   // the opening ring
  if (t < T.split) { const s = 0.22 * Math.min(pop(d), 1.3) * (1 + 0.12 * Math.sin(tt * 9)); out.spark = GLOW(t, base[0], base[1], s, 'rgba(255,250,235,'); c1n_star(base[0], base[1], 12 * (1 + 0.25 * Math.sin(tt * 11)), tt * 2); return out; }
  // two lights: gold stays (Day to be), blue pops up beside it and then rises (Aether)
  const ds = t - T.split, gold = [cupped[0] + 6, cupped[1]], blue0 = [cupped[0] - 30 + 6 * Math.sin(tt * 2), cupped[1] - 70 - 10 * easeOut(ds / 0.4)];
  const ru = ease((t - T.rise0) / (T.rise1 - T.rise0)), blue = [lerp(blue0[0], 780, ru) + 10 * Math.sin(tt * 1.3), lerp(blue0[1], 260, ru) + 8 * Math.cos(tt * 1.1)];
  const bl = ease((t - T.bloom) / 0.8);
  if (t < T.stand + 0.1) out.gold = GLOW(t, gold[0], gold[1], 0.2 * Math.min(pop(ds), 1.2) * (1 - ease((t - T.stand) / 0.1)), 'rgba(255,236,160,');
  out.blue = GLOW(t, blue[0], blue[1], (0.18 * Math.min(pop(ds), 1.2) + 0.32 * ru + 0.25 * bl) * (1 + 0.08 * Math.sin(tt * 5)), AETHER_COL);
  if (ds < 0.45) { X.save(); X.globalAlpha = 1 - ds / 0.45; X.strokeStyle = AETHER_COL + '1)'; X.lineWidth = 4; circ(blue[0], blue[1], 10 + 90 * easeOut(ds / 0.45)); X.stroke(); X.restore(); }
  return out;
}
function c1n_star(x, y, r, spin) { X.fillStyle = '#fffdf2'; X.beginPath(); for (let j = 0; j < 8; j++) { const a = spin + j * Math.PI / 4, rad = j % 2 ? r * 0.3 : r * 1.5; X.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } X.closePath(); X.fill(); }
function c1n_clipSky() {                                           // everything far off stands behind Gaia's body: clip to the sky above her
  X.beginPath(); X.moveTo(-1300, -1600); for (let x = -1300; x <= 3300; x += 20) X.lineTo(x, VL_LAND_Y(x) + 2); X.lineTo(3300, -1600); X.closePath(); X.clip();
}
// the sky's own changes: the dark (with the first stars turning slowly), Aether's blue bloom spreading across the top, its glitter, the light rays
function c1n_sky(t) {
  const T = c1n_T(), nk = c1n_nightK(t), tt = twos(t);
  if (nk > 0) { X.fillStyle = `rgba(10,12,32,${0.55 * nk})`; X.fillRect(-1300, -1600, 4600, 3000); }
  if (nk > 0.02) layer(0.2, () => { const rot = tt * 0.012; for (let i = 0; i < 60; i++) { const a0 = rnd(i * 2.1) * Math.PI * 2 + rot, rad = 300 + rnd(i * 3.7) * 1300;   // the stars turn slowly round a far pole
    const x = 960 + Math.cos(a0) * rad, y = 900 + Math.sin(a0) * rad * 0.62; if (y > 640) continue; const a = nk * (0.45 + 0.4 * Math.sin(tt * 2 + i));
    circ(x, y, 1.6 + 2.2 * rnd(i * 5)); X.fillStyle = `rgba(255,250,230,${a})`; X.fill(); } });
  const b = ease((t - T.bloom) / 1.2), pre = 0.35 * ease((t - T.rise0) / 0.8);                     // Aether: the clear blue spreads across the top of the sky
  if (b + pre > 0) { const k = Math.max(b, pre * 0.6), cx = 780, w = lerp(300, 2600, b);
    X.save(); X.translate(cx, -120); X.scale(w / 700, 1); const g = X.createRadialGradient(0, 0, 20, 0, 0, 700);
    g.addColorStop(0, `rgba(120,184,255,${0.9 * k})`); g.addColorStop(0.55, `rgba(150,200,255,${0.55 * k})`); g.addColorStop(1, 'rgba(170,210,255,0)'); X.fillStyle = g; X.fillRect(-700, -700, 1400, 1400); X.restore();
    const d = t - T.bloom; if (d > 0 && d < 1.5) { X.save(); X.globalAlpha = 0.5 * Math.sin(Math.PI * d / 1.5); X.strokeStyle = 'rgba(225,242,255,1)'; X.lineCap = 'round';   // rays out of the bloom
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.3, r0 = 50, r1 = 90 + 80 * easeOut(d / 0.9); X.lineWidth = 11 - Math.abs(i - 4) * 2;
        X.beginPath(); X.moveTo(780 + Math.cos(a) * r0, 260 + Math.sin(a) * r0); X.lineTo(780 + Math.cos(a) * r1, 260 + Math.sin(a) * r1); X.stroke(); } X.restore(); }
    if (b > 0) layer(0.4, () => { for (let i = 0; i < 46; i++) {                                // glittering dust swirling in the bright air
      const ph = (tt * (0.05 + 0.04 * rnd(i)) + rnd(i * 3)) % 1, x = -300 + ((rnd(i * 7) * 2600 + tt * (30 + 30 * rnd(i * 2))) % 2600), y = -60 + rnd(i * 5) * 380 + Math.sin(tt * 0.9 + i) * 26;
      const a = b * (0.4 + 0.5 * Math.abs(Math.sin(tt * 3 + i * 1.3))); X.globalAlpha = a; c1n_star(x, y, (2.2 + 2 * rnd(i * 9)) * (0.6 + 0.4 * Math.sin(Math.PI * ph)), tt + i); X.globalAlpha = 1;
      circ(x, y, 5 + 3 * rnd(i)); X.fillStyle = `rgba(220,240,255,${0.35 * a})`; X.fill(); } });
  }
}
function c1n_mist(t) {                                             // the old gap's mist churning, in front of the rising shadows (they come out of it)
  const T = c1n_T(), ch = ease((t - T.churn) / 0.6), a = 0.62 * ch * (1 - 0.7 * ease((t - T.riseN - 0.8) / 1.2)); if (a <= 0.01) return;
  const y = VL_GAP.y + 80, h = 120, dw = c1n_dawn(t), c = mixC('#a8a8b4', '#f6ead8', dw).slice(4, -1);
  const g = X.createLinearGradient(0, y - h, 0, y + h); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.55, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},${a * 0.6})`);
  X.fillStyle = g; X.beginPath(); for (let x = -1200; x <= 3200; x += 40) X.lineTo(x, y - h * (0.6 + 0.4 * Math.sin(x * 0.004 + t * 1.1))); X.lineTo(3200, y + h * 2); X.lineTo(-1200, y + h * 2); X.fill();
  for (let i = 0; i < 10; i++) { const ph = (t * 0.35 + rnd(i)) % 1, x = 200 + i * 170 + Math.sin(t + i) * 30, yy = y - 30 - ph * 90, r = 50 + 40 * ph;   // coils rolling up out of it
    const gg = X.createRadialGradient(x, yy, 4, x, yy, r); gg.addColorStop(0, `rgba(${c},${a * 0.6 * Math.sin(Math.PI * ph)})`); gg.addColorStop(1, `rgba(${c},0)`); X.fillStyle = gg; circ(x, yy, r); X.fill(); }
}
function c1n_spill(t) {                                            // daylight spills over Gaia's hills, left to right, on "Day"
  const T = c1n_T(), u = (t - T.spill) / 1.3; if (u <= 0 || u > 1.6) return;
  const x = c1n_spillX(t), a = 0.55 * (u < 1 ? 0.55 + 0.45 * Math.sin(Math.PI * clamp(u)) : 1.6 - u);
  X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, 720, 20, x, 720, 650);
  g.addColorStop(0, `rgba(150,118,44,${a})`); g.addColorStop(1, 'rgba(150,118,44,0)'); X.fillStyle = g; X.fillRect(x - 660, 60, 1320, 1320); X.restore();
}
function c1n_dayGlow(t, d) {                                       // Day's own warm light round her (soft on the land), a flare when she lands and when she opens her arms
  if (!d) return; const T = c1n_T(), fl = Math.max(c1n_pulse(t, T.leap1, 0.8), c1n_pulse(t, T.spread, 0.9), 0.6 * c1n_pulse(t, T.lift0, 0.8)), r = 200 + 360 * (d.s / C1N_D.s);
  const x = d.x, y = d.y - 300 * d.s, a = 0.35 + 0.35 * fl;
  X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(150,120,50,${a})`); g.addColorStop(1, 'rgba(150,120,50,0)');
  X.fillStyle = g; circ(x, y, r); X.fill(); X.restore();
}

// the place with everyone as they are at time t (every view draws the same world); o = small view changes
function c1n_place(t, o = {}) {
  const T = c1n_T(), dw = c1n_dawn(t), ga = c1n_gaia(t), st = c1n_stones(t), r = {};
  const dS = c1n_dayState(t);
  PLACES.void_light(t, { dawn: dw, ground: 1, gaia: ga, stones: st, flowers: (i, f) => c1n_open(t, f.x), ripple: t - T.spill + 0.1,
    warm: dS ? { x: dS.x, y: 900, a: 0.5 * (dS.s / C1N_D.s), r: 420 } : null,
    back: () => {
      X.save(); c1n_clipSky(); c1n_sky(t);
      const er = c1n_eros(t); if (er && er.s > 0.01) r.eros = GLOW(t, er.x, er.y, er.s, EROS_COL);
      const e = c1n_erebus(t);
      if (e.r > 0 && e.sink < 0.999) { r.erebus = EREBUS(t, e.x, e.y, e.s); c1n_erebusFace(t, e); c1n_tendril(t, e); r.e = e; }
      c1n_streamers(t, C1N_E.x, C1N_E.y + 40, 380, T.riseE);
      c1n_dayGlow(t, dS);
      const ns = c1n_nightState(t), drawN = () => { if (t > T.riseN) { r.night = NIGHT({ t, x: ns.x, y: ns.y, s: ns.s, flip: ns.flip, L: ns.L, R: ns.R, tilt: ns.tilt, eyes: ns.eyes, mouth: ns.mouth,
        look: ns.look, lookUp: ns.lookUp, brow: ns.brow, walk: ns.walk, blink: ns.blink }); r.ns = ns; if (t > T.eyesN) c1n_hairStars(t, r.night, T.eyesN); } };
      const drawD = () => { if (dS) { r.day = DAY({ t, x: dS.x, y: dS.y, s: dS.s, flip: dS.flip, L: dS.L, R: dS.R, tilt: dS.tilt, eyes: dS.eyes, mouth: dS.mouth, look: dS.look, lookUp: dS.lookUp, walk: dS.walk }); r.ds = dS; } };
      if (t >= T.v_pass) { drawD(); drawN(); } else { drawN(); drawD(); }                         // in the pass her hand lies on Day's shoulder
      c1n_streamers(t, C1N_N.x, C1N_N.y - 420, 220, T.riseN);
      r.lights = c1n_lights(t);
      c1n_mist(t);
      X.restore();
    },
    cast: () => {
      for (const s2 of VL_STONES) vlStone(t, s2, { dawn: dw, stones: st });                         // the rocks on her hip stand in front of Day
      c1n_hipFlowers(t); c1n_blush(VL_STATE.gaia, ga.blush || 0); c1n_spill(t);
    },
    front: () => { if (o.front) o.front(r); } });
  return r;
}

// a name tag whose box sits at a fixed screen spot (bx, by = its top-left) and whose line runs from the box's nearest edge to the
// anchor's edge (world x, y and radius R; the anchor may move). bx may instead be a function (hx, hy, R, bw, bh) => [bx, by] (screen
// px) that sets the box next to its anchor (fixC, 1 Dec: EREBUS and AETHER no longer hug the top-left corner)
function c1n_tag(t, t0, t1, wx, wy, wR, text, bx, by) {
  if (t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(wx, wy), R = wR * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  if (typeof bx === 'function') [bx, by] = bx(hx, hy, R, bw, bh);
  bx = clamp(bx, SAFE_X, 1920 - SAFE_X - bw); by = clamp(by, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, bx + bw / 2, by + bh / 2, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R, ey = hy - Math.sin(a) * R;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// where the EREBUS and AETHER boxes sit: centred just above the fog (clear of his face, which is mid-fog); up and to the left of the
// rising light, over the fog's crown (aether: clear of both faces and of the rays); in the day wide (the light high at the left), to its
// right above Night's starry hair
const c1n_tagOverE = (hx, hy, R, bw, bh) => [hx - bw / 2, hy - R - bh - 26];
const c1n_tagLeftA = (hx, hy, R, bw, bh) => [hx - R - bw - 36, Math.min(hy - R - bh - 70, 110)];   // never lower than the top of Erebus's head (1 Dec: the box sat on his eyes while the light was still low)
const c1n_tagRightA = (hx, hy, R, bw, bh) => [hx + R + 40, hy - R - bh - 44];

// ---------- 3. framings [t, zoom, focus x, focus y] (world px) ----------
function c1n_cam(t, keys, sx = 0, sy = 0) { return camPath(t, keys.map(([tk, z, x, y]) => [tk, z, x / 1920, y / 1080]), sx, sy); }

// ---------- 4. views ----------
VIEW('c1_night.shadows', (t, V) => {                                       // Wide (wider than c1_first's end): the gap churns, two shadows lift out of it
  const T = c1n_T(), hh = handheld(t, 1.4 * c1n_pulse(t, T.riseE - 0.2, 2.0), 5);
  c1n_cam(t, [[V.t, 1.0, 960, 560], [T.riseE, 1.01, 950, 552], [V.t1, 1.04, 920, 530]], hh[0], hh[1]);
  c1n_place(t);
});
VIEW('c1_night.erebus_night', (t, V) => {                                  // Medium: the two side by side; + beat spark: push in to hand, tendril and her face
  const T = c1n_T(), b = T.b_spark;
  c1n_cam(t, [[V.t, 1.35, 800, 420], [b - 0.02, 1.38, 806, 414], [b + 0.5, 2.2, 850, 385], [V.t1, 2.26, 848, 386]]);
  const r = c1n_place(t);
  if (r.e) c1n_tag(t, T.tagE, T.tagEEnd, r.e.x, r.e.y - 20, 150 * r.e.s, 'EREBUS · DARKNESS', c1n_tagOverE);
  if (r.night) c1n_tag(t, T.tagN, T.tagNEnd, r.night.head[0], r.night.head[1], r.night.R, 'NIGHT', 1560, 70);
});
VIEW('c1_night.aether', (t, V) => {                                        // Medium: she cups the light; it splits; TiltUp as the blue one rises and blooms
  const T = c1n_T();
  c1n_cam(t, [[V.t, 1.45, 840, 430], [T.rise0, 1.47, 836, 420], [T.rise0 + 0.8, 1.5, 805, 262], [V.t1, 1.52, 800, 252]]);
  const r = c1n_place(t);
  if (r.lights && r.lights.blue) c1n_tag(t, T.tagA, T.tagAEnd, r.lights.blue.head[0], r.lights.blue.head[1], r.lights.blue.R * 0.5, 'AETHER · BRIGHT AIR', c1n_tagLeftA);
});
VIEW('c1_night.day', (t, V) => {                                           // Wide: Day stands up in Night's hands; Glide right with the spilling daylight
  const T = c1n_T();
  c1n_cam(t, [[V.t, 1.15, 1000, 520], [T.day, 1.15, 1005, 518], [T.leap1, 1.21, 1130, 520], [V.t1, 1.25, 1150, 520]]);
  const r = c1n_place(t);
  if (r.lights && r.lights.blue) c1n_tag(t, T.tagA, T.tagAEnd, r.lights.blue.head[0], r.lights.blue.head[1], r.lights.blue.R * 0.5, 'AETHER · BRIGHT AIR', c1n_tagRightA);
  if (r.day) c1n_tag(t, T.tagD, T.tagDEnd, r.day.head[0], r.day.head[1], r.day.R, 'DAY', 1560, 70);
});
VIEW('c1_night.pass', (t, V) => {                                          // Wide: Day walks to her mother; on "her bright daughter" closer on the two faces
  const T = c1n_T();
  c1n_cam(t, [[V.t, 1.0, 960, 540], [T.herb - 0.02, 1.03, 1000, 520], [T.herb + 0.5, 2.0, 1140, 284], [V.t1, 2.04, 1120, 284]]);
  c1n_place(t);
});

SHOT('c1_night', {
  plan(S) {
    const T = c1n_T();
    sfx(T.churn, 'short-wind-swoosh', 0.22);                       // the old gap's mist churns
    sfx(T.riseE, 'susanoo-rise', 0.55);                            // a deep ghostly rise: the two shadows lift on "children of its own"
    // mist streaming off them
    sfx(T.eyesE, 'stone-whisper', 0.7);                            // his heavy eyes open (his face): a deep breathy whisper
    sfx(T.tagE, 'pop-explainer', 0.28); typeTicks('EREBUS · DARKNESS', T.tagE + 0.2, 34, 0.2);
    sfx(T.swell - 0.6, 'lore-night-falls-b', 0.45);                       // the fog swells on "darkness"
    sfx(T.eyesN - 0.05, 'choral-breath', 1.1);                     // a soft low choral breath on "black Night" (her eyes open)
    sfx(T.eyesN + 0.05, 'sparkle-magic', 0.18);                    // stars pop into her hair
    sfx(T.tagN, 'pop-explainer', 0.28); typeTicks('NIGHT', T.tagN + 0.2, 34, 0.2);
    sfx(T.tendril, 'short-wind-swoosh', 0.16);                     // the fog's tendril reaches to her hand
    sfx(T.spark, 'choir-shine', 0.5);                              // a soft bright shine on "came light"
    sfx(T.spark + 0.03, 'gasp-female-surprised', 0.32);           // Night starts (her face: O mouth, big eyes)
    sfx(T.cup0 + 0.1, 'magic-glitter', 0.14);                      // she gathers the light
    sfx(T.split, 'pop-bubble', 0.3); sfx(T.split + 0.08, 'pop-bubble', 0.22);   // it splits in two
    sfx(T.rise0, 'whoosh-air', 0.2);                               // the blue light rises
    sfx(T.tagA, 'pop-explainer', 0.28); typeTicks('AETHER · BRIGHT AIR', T.tagA + 0.2, 34, 0.2);
    sfx(T.bloom, 'sparkle-whoosh', 0.42);                          // an airy sparkle sweep on "the bright air"
    sfx(T.stand, 'pop-long', 0.28);                                // tiny Day stands up in Night's hands
    sfx(T.lift0 - 0.3, 'lore-day-breaks-b', 0.6);                              // a warm rising swell on "and Day": the daylight spills
    sfx(T.tagD, 'pop-explainer', 0.28); typeTicks('DAY', T.tagD + 0.2, 34, 0.2);
    sfx(c1n_openT(900), 'lore-plants-grow-b', 0.2);                    // the flowers open again
    // the darkness sinks away
    sfx(T.leap0, 'whoosh-fast', 0.2);                              // Day leaps
    sfx(T.leap1, 'landing-stone', 0.25);                             // she lands, grown
    sfx(T.leap1 + 0.04, 'nymph-laughter', 0.55);                   // her laugh (her face: eyes shut, smiling)
    sfx(T.walk0 + 0.05, 'giant-steps-soft', 0.75);                 // soft deep footsteps as she walks on "take turns"
    sfx(T.hand, 'robes-rustle', 0.9);                              // Night's hand on her shoulder
    sfx(T.sigh, 'vox-sigh', 0.35);                                 // Night's calm sigh on "goes out" (her face: eyes closed)
    sfx(T.leave + 0.25, 'step-warrior', 0.18);                     // she walks home
    // Day opens her arms to the world
  },
  amb: [{ name: 'wind-hills', gain: 0.13 }],
});
