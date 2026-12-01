// c5_delphi (delphi), script v2.1: "Zeus kept the stone. He set it in the ground at Delphi, below Mount Parnassus. It stayed there as a
// marvel for humans to see. Centuries later, visitors to Delphi were still shown a stone said to be that one."
// Round 2 (27 Nov), on the pilot c4_first's approach: every story word gets a face change, every action a reaction with its sound on
// the reacting face's frame. THE stone is c5_stone's grey stone (delphiStone draws c5s_stoneShape when that scene is loaded, else a copy),
// the size of a newborn (s 0.7 next to Zeus at 0.55), carried lying on his shoulder, set upright, oiled in the later age.
// Views: carry (wide, following: Zeus strides up the slope under the twin cliffs, the stone on his right shoulder, his right hand under
// it; he hitches it on "kept", glances at it on "the stone", sheep bolt from the ledge and bleat; on "He set" he takes it off his shoulder
// in both hands and bends to the spot) | set (low angle: he lets it drop the last span on "ground" -> a thud, a ring of dust, small birds
// burst from a bush; DELPHI card; one hand presses it down; he straightens on "below", looks up at the cliffs on "Mount Parnassus" (tag)
// where an eagle cries; back to the stone, steps back, one nod on "stayed", a glance down at the valley) | people (high: from above
// the stone, Zeus beside it, pale rays open (gone before the push); Zeus turns and leaves; crane to the valley path where six people stop;
// push in on the child who tugs the shepherd's robe and points up, the shepherd shades his eyes, the child's "ooh", everyone lifts their
// face; on "see" the child runs on up the path toward it and the rest follow) | later (the
// same slope, a time-lapse of centuries (pale passers-by): a small shrine grows round the stone; travellers in cloaks arrive, the local guide
// (the shrine's old keeper: ochre robe, grey beard, laurel wreath; nothing like Zeus) shows them the stone, one pours oil over it from a jug, the hatted one is not sure ("said to be"), the guide nods: that one).
// Layout: 1 word times read once, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c5d_t = null;
function c5d_T() {
  if (c5d_t) return c5d_t;
  const sh = TL.shots.find(s => s.id === 'c5_delphi'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, zeus: w('Zeus kept'), kept: w('kept'), stone: w('the stone'), he: w('He set'), set: w('set it'), ground: w('the ground'),
    delphi: w('Delphi'), below: w('below'), mount: w('Mount Parnassus'), parn: w('Parnassus'), it: w('It stayed'), stayed: w('stayed'), there: w('there as'),
    amarvel: w('a marvel'), marvel: w('marvel'), forh: w('for humans'), humans: w('humans'), see: w('to see'), cent: w('Centuries'), later: w('later'),
    visitors: w('visitors'), delphi2: w('Delphi', 2), were: w('were still'), shown: w('shown'), stone2: w('stone said'), said: w('said'), be: w('to be'),
    that: w('that one'), one: w('one') };
  for (const n of ['carry', 'set', 'people', 'later']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  // carry: the walk, the hitch, the sheep, the stone off the shoulder and down
  T.stop = T.he - 0.03; T.hitch = T.kept + 0.04; T.glance = T.stone + 0.03; T.sheep = T.stone - 0.15;
  T.roll0 = T.set + 0.02; T.roll1 = T.roll0 + 0.26; T.low1 = T.v_set; T.drop = T.v_set + 0.02; T.land = T.v_set + 0.105;
  // set: the press, the rise, the look up, the eagle, back to the stone, the step back, the nod, the valley
  T.card = T.delphi + 0.02; T.cardEnd = T.it - 0.12; T.press0 = T.delphi + 0.2; T.press1 = T.press0 + 0.26;
  T.rise0 = T.below + 0.02; T.rise1 = T.rise0 + 0.38; T.up = T.mount + 0.02; T.tag = T.mount + 0.04; T.tagEnd = T.it - 0.02; T.cry = T.parn + 0.06;
  T.back = T.parn + 0.56; T.step0 = T.it + 0.02; T.step1 = T.step0 + 0.34; T.nod = T.stayed + 0.06; T.vall = T.there + 0.06; T.glint = T.nod + 0.26;
  // people: the rays, the crane and push, the stops, the tug, the point, the shading hand, the faces lifted
  T.rays = T.v_people + 0.08; T.craneEnd = T.v_people + 0.53; T.push0 = T.craneEnd + 0.05; T.push1 = T.push0 + 0.32;
  T.tug = T.marvel + 0.24; T.point = T.marvel + 0.27; T.turnS = T.forh + 0.0; T.shade = T.humans + 0.0; T.ooh = T.humans + 0.02; T.lift = T.humans - 0.08; T.go = T.see + 0.1;
  T.leave = T.v_people + 0.44;
  // later: the time-lapse, the travellers, showing, the oil, "said to be", "that one"
  T.lapse1 = T.v_later + 0.92; T.card2 = T.cent + 0.1; T.card2End = T.were + 0.15; T.arrive0 = T.later + 0.48; T.arrive1 = T.delphi2 + 0.02;
  T.wave = T.visitors + 0.04; T.lookUp2 = T.delphi2 + 0.06; T.gstep = T.were + 0.06; T.present = T.shown + 0.04; T.lean = T.shown + 0.12;
  T.pstep0 = T.shown + 0.06; T.pstep1 = T.pstep0 + 0.32; T.pour0 = T.stone2 + 0.08; T.pour1 = T.said + 0.36; T.hmm = T.said + 0.08;
  T.nod2 = T.that + 0.06; T.glint2 = T.one + 0.0; T.shrug = T.one + 0.08; T.push2a = T.shown + 0.22; T.push2b = T.push2a + 0.45;
  return (c5d_t = T);
}

// ---------- 2. the world ----------
const C5D_ZS = 0.55, C5D_SS = DELPHI_STONE_S, C5D_ZX = 1125;          // Zeus's size, the stone's size, where he stops by the spot
const C5D_SB = DELPHI_STONE.y + 6, C5D_SC = DELPHI_STONE.y + 6 - 57.5 * DELPHI_STONE_S;   // the planted stone's base / centre (upright)
const C5D_ZSKIN = '#e8c09a';
const c5d_rotP = ([x, y], px, py, a) => [px + (x - px) * Math.cos(a) - (y - py) * Math.sin(a), py + (x - px) * Math.sin(a) + (y - py) * Math.cos(a)];
// the arm vector (in arm lengths, as god() takes it) that puts a hand at world (tx, ty); drop = the pose's drop
function c5d_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// bow the upper body forward about the hips (from c4_more): legs still, torso rotated; returns the rotated head, hands and mouth
function c5d_bow(draw, x, y, s, ang, f, robe) {
  const px = x, py = y - 182 * s;
  X.save(); X.beginPath(); X.rect(x - 400 * s, py - 2, 800 * s, 1000); X.clip(); draw(); X.restore();
  if (ang > 0.02) { circ(px, py, 62 * s); X.fillStyle = robe; X.fill(); }
  X.save(); X.translate(px, py); X.rotate(ang * f); X.translate(-px, -py); X.beginPath(); X.rect(x - 500 * s, py - 1200, 1000 * s, 1200 + 2); X.clip(); const g = draw(); X.restore();
  const a = ang * f; return { ...g, head: c5d_rotP(g.head, px, py, a), hands: g.hands.map(h => c5d_rotP(h, px, py, a)), mouth: c5d_rotP(g.mouth, px, py, a) };
}
function c5d_hand(x, y, s, skin = C5D_ZSKIN) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
// THE stone at its centre (cx, cy): ang 0 = lying, -PI/2 = upright (lying drawing turned); up: drawn upright on its base (planted)
function c5d_stone(t, st) {
  const s = st.s || C5D_SS;
  if (st.up) return delphiStone(t, st.cx, st.cy + 57.5 * s, { s, k: st.k ?? 1, glint: st.glint || 0, oil: st.oil || 0, oilRun: st.oilRun, wool: st.wool || 0 });
  const a = st.ang || 0; return delphiStone(t, st.cx - 25 * s * Math.sin(a), st.cy + 25 * s * Math.cos(a), { s, lie: 1, rot: a });
}
const c5d_halfW = (st) => (st.up ? 25 : lerp(58, 25, clamp(-(st.ang || 0) / (Math.PI / 2)))) * (st.s || C5D_SS);

// Zeus (carry + set) at t: position, walk, bow, arm targets ({w:[x,y]} world points or pose names), face, and the stone in his care
function c5d_zeus(t) {
  const T = c5d_T(), s = C5D_ZS, gy = DELPHI_GROUND_Y, X0 = 880;
  let x, walk = 0;
  if (t < T.stop) { const d = T.stop - T.t0, u = clamp((t - T.t0) / d), v = u < 0.82 ? u / 0.82 * 0.9 : 0.9 + 0.1 * easeOut((u - 0.82) / 0.18); x = lerp(X0, C5D_ZX, v); walk = u < 0.94 ? 3.2 : 0; }
  else x = C5D_ZX;
  if (t >= T.step0) x = lerp(C5D_ZX, C5D_ZX - 48, ease((t - T.step0) / (T.step1 - T.step0)));      // steps back on "It stayed"
  if (t >= T.step0 && t < T.step1) walk = 3;
  const y = gy(x) + 1, bob = walk ? Math.abs(Math.sin(twos(t) * walk * Math.PI)) * 9 * s : 0, shY = y - 290 * s - bob;
  const z = { x, y, walk, bow: 0, flip: false, look: 0.2, lookUp: 0.1, tilt: -0.06, brow: -0.25, mouth: 'smile', eyes: 'open', L: null, R: null, st: null, hands: [] };
  // the stone
  const hop = Math.sin(Math.PI * clamp((t - T.hitch) / 0.24)), sway = 0.04 * Math.sin(twos(t) * 3);
  if (t < T.roll0) {                                                                                  // on his right shoulder (behind his head), his right hand under it
    z.st = { cx: x + 52, cy: shY - 5 - 11 * hop, ang: sway - 0.14 * hop, front: false };                              // resting on the shoulder, its lower part behind it
    z.R = { w: [x + 76, shY + 14 - 9 * hop] }; z.L = [0.1 + (walk ? 0.12 * Math.sin(twos(t) * walk * Math.PI) : 0), 0.97];
  } else if (t < T.roll1) {                                                                           // off the shoulder, down into both hands in front of his chest
    const u = ease((t - T.roll0) / (T.roll1 - T.roll0)), cx = lerp(x + 52, x + 62, u), cy = lerp(shY - 5, shY + 46, u) - 10 * Math.sin(Math.PI * u);
    z.st = { cx, cy, ang: 0, front: u > 0.5 }; const hw = c5d_halfW(z.st);
    z.R = { w: [cx + hw - 6, cy + lerp(20, 6, u)] }; z.L = u < 0.3 ? 'rest' : { w: [cx - hw + 6, cy + 4] };
  } else if (t < T.drop) {                                                                            // bending, lowering it and turning it upright
    const u = ease((t - T.roll1) / (T.drop - T.roll1)), ua = ease((t - T.roll1) / (T.drop - 0.07 - T.roll1));
    const cx = lerp(x + 62, DELPHI_STONE.x, u), cy = lerp(shY + 46, C5D_SC - 26, u);
    z.st = { cx, cy, ang: -Math.PI / 2 * ua, front: true }; z.bow = 0.82 * u; const hw = c5d_halfW(z.st), gyp = cy - lerp(0, 20, ua);
    z.R = { w: [cx + hw + 1, gyp] }; z.L = { w: [cx - hw - 1, gyp + 2] };
  } else {                                                                                            // let go: it drops the last span and sinks in
    const fall = clamp((t - T.drop) / (T.land - T.drop)), k = t < T.press0 ? 1 : 1 - 0.05 * ease((t - T.press0) / 0.16);
    z.st = { cx: DELPHI_STONE.x, cy: lerp(C5D_SC - 26, C5D_SC, fall * fall) + (1 - k) * 80 * C5D_SS, up: true, k, front: true,
      glint: Math.max(0, Math.sin(Math.PI * clamp((t - T.glint) / 0.4))) };
    const rel = ease((t - T.drop) / 0.12);                                                            // his hands open and lift off as it drops
    z.bow = t < T.rise0 ? lerp(0.82, 0.62, ease((t - T.land) / 0.3)) : lerp(0.62, 0, ease((t - T.rise0) / (T.rise1 - T.rise0)));
    if (t < T.press0 - 0.08) { z.R = { w: [DELPHI_STONE.x + 30 + 6 * rel, C5D_SC - 44 - 12 * rel] }; z.L = { w: [DELPHI_STONE.x - 30 - 6 * rel, C5D_SC - 42 - 12 * rel] }; }
    else if (t < T.rise0) { const p = Math.sin(Math.PI * clamp((t - T.press0) / (T.press1 - T.press0))); z.R = { w: [DELPHI_STONE.x + 2, C5D_SC - 42 + 4 * p] }; z.L = 'hang'; }
    else { const u = ease((t - T.rise0) / (T.rise1 - T.rise0)); z.R = u < 0.5 ? { w: [DELPHI_STONE.x + 2, C5D_SC - 46 - 30 * u] } : 'rest'; z.L = u < 0.5 ? 'hang' : 'rest'; }
  }
  // the face, word by word
  if (t >= T.hitch && t < T.hitch + 0.22) { z.eyes = 'half'; z.mouth = 'flat'; z.brow = -0.5; }                 // "kept": the hitch, effort
  if (t >= T.glance) { z.tilt = 0.12; z.eyes = 'half'; z.mouth = 'smile'; z.brow = -0.2; }                       // "the stone": a fond, smug glance at it
  if (t >= T.glance + 0.34) { z.tilt = -0.04; z.eyes = 'open'; z.lookUp = 0.35; }                                // eyes ahead to the ledge
  if (t >= T.he) { z.lookUp = -0.5; z.tilt = 0.08; z.brow = -0.45; z.mouth = 'flat'; }                           // "He set": the spot, set jaw
  if (t >= T.roll1) { z.eyes = 'half'; z.lookUp = -0.8; }
  if (t >= T.land && t < T.land + 0.12) { z.eyes = 'closed'; z.mouth = 'flat'; }                                // the thud jolts him
  if (t >= T.land + 0.12) { z.eyes = 'open'; z.mouth = 'smile'; z.brow = -0.1; }                                // it holds: a calm smile
  if (t >= T.press0 - 0.04 && t < T.press1) { z.eyes = 'half'; z.mouth = 'flat'; z.brow = -0.5; }               // "Delphi": presses it down once
  if (t >= T.press1) { z.eyes = 'open'; z.mouth = 'smile'; z.brow = -0.1; }
  if (t >= T.up) { z.lookUp = 1; z.tilt = -0.2; z.eyes = 'open'; z.brow = 0.25; z.mouth = 'smile'; }            // "Mount Parnassus": up at the cliffs
  if (t >= T.cry) { z.brow = 0.45; z.eyes = 'big'; }                                                            // the eagle's cry: brows up, pleased
  if (t >= T.back) { z.lookUp = -0.6; z.tilt = 0.1; z.eyes = 'half'; z.brow = -0.05; z.mouth = 'smile'; }        // back to the stone, calm
  if (t >= T.nod) { const n = Math.sin(Math.PI * clamp((t - T.nod) / 0.3)); z.tilt = 0.1 + 0.2 * n; z.eyes = n > 0.6 ? 'closed' : 'half'; }   // "stayed": one nod
  if (t >= T.vall) { z.lookUp = -0.85; z.tilt = 0.16; z.eyes = 'open'; z.mouth = 'smile'; z.look = 0.6; }      // "there": a glance down at the valley
  return z;
}
function c5d_drawZeus(t, z) {
  const s = C5D_ZS, f = z.flip ? -1 : 1, a = z.bow || 0, px = z.x, py = z.y - 182 * s, bob = z.walk ? Math.abs(Math.sin(twos(t) * z.walk * Math.PI)) * 9 * s : 0;
  const un = p => c5d_rotP(p, px, py, -a * f);
  const shoulder = side => c5d_rotP([z.x + side * 58 * s, z.y - 290 * s + 12 * s], px, py, a * f);
  const armOf = (side, p) => { if (p === 'hang') { const [sx, sy] = shoulder(side); p = { w: [sx + side * 6, sy + 78] }; }   // hangs straight down in the world
    if (p && p.w) { const [ux, uy] = un(p.w); return c5d_arm(z.x, z.y, s, side, ux, uy + bob); } return p; };
  const draw = () => ZEUS({ t, x: z.x, y: z.y, s, flip: z.flip, walk: z.walk, L: armOf(-1, z.L), R: armOf(1, z.R), look: z.look, lookUp: z.lookUp, tilt: z.tilt,
    brow: z.brow, mouth: z.mouth, eyes: z.eyes });
  return a > 0.01 ? c5d_bow(draw, z.x, z.y, s, a, f, '#efe9dc') : draw();
}
// Zeus and the stone together (behind his head on the shoulder, in front once in his hands); hands that hold it drawn again on top
function c5d_zeusAndStone(t, z) {
  if (z.st && !z.st.front) c5d_stone(t, z.st);
  const g = c5d_drawZeus(t, z);
  if (z.st && z.st.front) c5d_stone(t, z.st);
  if (z.st) for (const [i, p] of [[0, z.L], [1, z.R]]) if (p && p.w) { const [hx, hy] = g.hands[i], d = Math.hypot(hx - p.w[0], hy - p.w[1]);
    if (i === 1 && !z.st.front && t < c5d_T().roll0) c5d_hand(hx, hy, C5D_ZS); else if (z.st.front && d < 14) c5d_hand(hx, hy, C5D_ZS); }
  return g;
}

// sheep grazing on the ledge that bolt from his path, then stop on the slope below and look back up at him
const C5D_SHEEP = [{ x: 1236, to: 1520, d: 0, s: 0.95, flip: true }, { x: 1290, to: 1580, d: 0.06, s: 0.9, flip: false }, { x: 1340, to: 1640, d: 0.12, s: 1.0, flip: true }];
function c5d_sheep(t) {
  const T = c5d_T(), gy = DELPHI_GROUND_Y;
  for (const [i, sp] of C5D_SHEEP.entries()) { const t0 = T.sheep + sp.d, u = clamp((t - t0) / 0.9), x = lerp(sp.x, sp.to, easeOut(u)), run = u > 0 && u < 1 ? 1 : 0;
    const head = t < t0 - 0.12 ? (Math.sin(twos(t) * 1.3 + i * 2) > -0.2 ? 'down' : 'up') : 'up', flip = t < t0 ? sp.flip : u < 1 ? false : true;   // graze; bolt right; stop and look back up
    delphiSheep(t, x, gy(x) + 4, sp.s, { flip, head, run, lift: run ? Math.abs(Math.sin(twos(t) * 9 + i)) * 7 : 0 }); }
}
// the planted stone's ring of dust, pebbles and pushed grass (lands at T.land)
function c5d_dust(t, back) {
  const T = c5d_T(), d = t - T.land; if (d <= 0 || d > 1.2) return; const u = easeOut(d / 1.0), a = 1 - clamp(d / 1.1), x = DELPHI_STONE.x, y = C5D_SB + 2;
  if (back) { X.save(); X.globalAlpha = 0.55 * a; ell(x, y, 26 + 110 * u, 6 + 18 * u); X.lineWidth = 7 - 4 * u; X.strokeStyle = '#d8c8a0'; X.stroke(); X.restore(); return; }
  for (let i = 0; i < 10; i++) { const an = (i / 10) * Math.PI * 2 + 0.3, r = 18 + 96 * u * (0.7 + 0.4 * rnd(i)), px = x + Math.cos(an) * r, py = y + Math.sin(an) * r * 0.22 - 22 * u * (0.5 + rnd(i * 3));
    circ(px, py, (7 + 14 * u) * (0.7 + 0.5 * rnd(i * 5))); X.fillStyle = `rgba(222,210,176,${0.7 * a})`; X.fill(); }
  for (let i = 0; i < 6; i++) { const dd = Math.min(d, 0.5), vx = (rnd(i * 7) - 0.5) * 220, vy = -140 - 100 * rnd(i * 3), px = x + vx * dd, py = y + vy * dd + 600 * dd * dd;   // pebbles hop
    if (py > y + 4) continue; circ(px, py, 2.6); X.fillStyle = '#6a6458'; X.fill(); }
}
// small birds bursting from the bush at the thud (a reaction), flapping off up and right
function c5d_birds(t) {
  const T = c5d_T(), d = t - (T.land + 0.06); if (d <= 0 || d > 1.6) return; const tt = twos(t);
  for (let i = 0; i < 4; i++) { const dd = Math.max(0, d - i * 0.05), x = 1262 + i * 10 + (120 + 60 * i) * dd + 30 * dd * dd, y = 822 - (190 + 40 * i) * dd + Math.sin(tt * 20 + i) * 2, fl = Math.sin(tt * 30 + i * 2);
    X.save(); X.translate(x, y); X.scale(0.9, 0.9); ell(0, 0, 7, 4.5, -0.3); X.fillStyle = '#6a5038'; X.fill(); circ(6, -3, 3.5); X.fill();
    P([[-2, -1], [-10, -9 - 7 * fl], [4, -2]]); X.fillStyle = '#8a6a48'; X.fill(); P([[-2, 1], [-9, 6 + 5 * fl], [3, 1]]); X.fill(); X.restore(); }
}
// the eagle that crosses in front of the cliffs in the set view and cries on "Parnassus" (beak open on the cry's frame)
function c5d_eagle(t) {
  const T = c5d_T(), u = clamp((t - (T.up - 0.15)) / 1.5); if (u <= 0 || u >= 1) return; const x = lerp(520, 940, u), y = 520 + 26 * Math.sin(u * 3.2), tt = twos(t);   // from the left, clear of the tag's line
  const flap = u < 0.3 ? Math.sin(tt * Math.PI * 2 * 2.6) : 0.15 * Math.sin(tt * 1.6);
  layer(0.6, () => { delphiEagle(x, y, 0.95, flap, 0.55, 1);
    if (t >= T.cry && t < T.cry + 0.4) { X.save(); X.translate(x, y); X.rotate(0.55 + 0.18); X.scale(0.95, 0.95); P([[-1, -27], [5, -32], [4, -25]]); X.fillStyle = '#c89a20'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#6a4a10'; X.stroke();
      for (const k of [0, 1]) { X.beginPath(); X.arc(0, -30, 12 + k * 8, -2.4, -1.4); X.lineWidth = 2.5; X.strokeStyle = 'rgba(255,255,255,.75)'; X.stroke(); } X.restore(); } });
}
// a tag whose box sits in a chosen place on screen and whose line ends at a world point on a layer (here: the cliffs)
function c5d_tagAt(t, t0, t1, text, wx, wy, p, bx0, by0) {
  if (t < t0 || t > t1 + 0.3) return; const [ax, ay] = w2s(wx, wy, p); screen();
  const bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98, bx = clamp(bx0, SAFE_X, 1920 - SAFE_X - bw), by = clamp(by0, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, ax, ay, () => { const qx = clamp(ax, bx, bx + bw), qy = clamp(ay, by, by + bh);
    line(qx, qy, ax, ay, 5, PL.edge); circ(ax, ay, 7); X.fillStyle = PL.acc; X.fill(); X.lineWidth = 3; X.strokeStyle = PL.edge; X.stroke();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---- the high view: Zeus beside the stone, the rays, the people far below ----
const C5D_HS = { x: 360, y: 905, s: 0.42 }, C5D_HZ = { x: 291, s: 0.35 };
function c5d_rays(t, x, y) {
  const T = c5d_T(), u = ease((t - T.rays) / 0.5) * (1 - ease((t - T.push0) / 0.18)); if (u <= 0) return; const tt = twos(t);   // gone as the push leaves the stone (never streaks in from the frame edge)
  X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createRadialGradient(x, y, 4, x, y, 90); g.addColorStop(0, `rgba(255,244,200,${0.45 * u})`); g.addColorStop(1, 'rgba(255,244,200,0)'); X.fillStyle = g; circ(x, y, 90); X.fill();
  for (let i = 0; i < 9; i++) { const a = -1.62 + i * 0.16 + 0.04 * Math.sin(tt * 0.8 + i), L = (380 + 160 * rnd(i * 3)) * u, w = 0.05 + 0.02 * rnd(i);
    const gr = X.createRadialGradient(x, y, 10, x, y, L); gr.addColorStop(0, `rgba(255,246,210,${(0.32 + 0.1 * Math.sin(tt * 2 + i)) * u})`); gr.addColorStop(1, 'rgba(255,246,210,0)');
    X.fillStyle = gr; P([[x, y], [x + Math.cos(a - w) * L, y + Math.sin(a - w) * L], [x + Math.cos(a + w) * L, y + Math.sin(a + w) * L]]); X.fill(); }
  X.restore();
}
function c5d_highZeus(t) {
  const T = c5d_T(), s = C5D_HZ.s, turned = t >= T.leave, d = t - T.leave - 0.1, x = C5D_HZ.x - (d > 0 ? d * 70 : 0), y = C5D_HS.y + 12;
  return ZEUS({ t, x, y, s, flip: turned, walk: d > 0 ? 3 : 0, L: 'rest', R: 'rest', lookUp: turned ? 0 : -0.85, tilt: turned ? 0 : 0.16, look: 0.6, mouth: 'smile', eyes: turned ? 'half' : 'open' });
}
// the six people on the valley path (layer DELPHI_HIGH_P): walking left toward the ledge's foot, they stop, the child tugs and points,
// the shepherd shades his eyes, all lift their faces. Each is a different person (age, clothes, what they carry).
const C5D_PEOPLE = [                                                  // a loose group, not a file: two women side by side, the shepherd with the child at his hip
  { k: 'old', x: 1064, s: 0.095, stop: 0.14, lane: -9 }, { k: 'jar', x: 1100, s: 0.09, stop: 0.3, lane: 9 }, { k: 'young', x: 1126, s: 0.088, stop: 0.34, lane: -5 },
  { k: 'shep', x: 1168, s: 0.1, stop: 0.18, lane: 4 }, { k: 'child', x: 1184, s: 0.066, stop: 0.22, lane: 11 }, { k: 'sticks', x: 1246, s: 0.095, stop: 0.42, lane: -6 }];
// HUMAN at a small size: drawn at s 0.42 inside a scaled frame, so its ground shadow (a fixed 4 px under the feet) stays a contact shadow
// and tiny far people never hover over it; returns the same points as HUMAN, in world px
function c5d_human(i, o) { const k = o.s / 0.42, x = o.x, y = o.y; X.save(); X.translate(x, y); X.scale(k, k); const g = HUMAN(i, { ...o, x: 0, y: 0, s: 0.42 }); X.restore();
  const m = ([a, b]) => [x + a * k, y + b * k]; return { head: m(g.head), R: g.R * k, hands: g.hands.map(m), mouth: m(g.mouth), top: y + g.top * k }; }
const C5D_FLOCK = [[1216, 20, 0.36], [1262, 3, 0.33], [1296, 24, 0.37], [1330, 12, 0.34]];
function c5d_people(t) {
  const T = c5d_T(), P0 = T.v_people, tt = twos(t), path = DELPHI_HIGH_PATH, list = [];
  const go = T.go, GO = { child: [0, 46], shep: [0.14, 17], young: [0.18, 16], jar: [0.24, 15], old: [0.3, 13], sticks: [0.36, 17] };   // on "see": off up the path to it, the child first
  for (const p of C5D_PEOPLE) { const ts = P0 + p.stop, [dl, v] = GO[p.k], tg = go + dl; let x = p.x + (t < ts ? (ts - t) * 18 : 0); if (t > tg) x -= (t - tg) * v;
    list.push({ ...p, px: x, py: path(x) + p.lane + (p.k === 'child' ? 6 * clamp((t - tg) / 0.3) : 0), walking: t < ts || t > tg, run: p.k === 'child' && t > tg }); }
  const by = k => list.find(q => q.k === k), shep = by('shep');
  for (const [i, [fx, dy, fs]] of C5D_FLOCK.entries()) { const tf = go + 0.3 + i * 0.08, x = fx + (t < P0 + 0.3 ? (P0 + 0.3 - t) * 18 : 0) - (t > tf ? (t - tf) * 12 : 0), up = t > T.lift + 0.3 + i * 0.05;   // the flock trails after them
    delphiSheep(t, x, path(x) + dy, fs, { flip: true, head: up ? 'up' : (Math.sin(tt * 1.4 + i * 1.7) > 0 ? 'down' : 'up'), run: t < P0 + 0.3 ? 0.5 : t > tf ? 0.35 : 0 }); }
  list.sort((a, b) => a.py - b.py);
  let shepG = null;
  const lifted = (k, d = 0) => t >= T.lift + d;
  for (const p of list) {
    const o = { t: t + p.px * 0.01, x: p.px, y: p.py, s: p.s, flip: true, walk: p.run ? 3.8 : p.walking ? 2.4 : 0, L: 'rest', R: 'rest', lookUp: 0, tilt: 0, mouth: 'flat', eyes: 'open', brow: 0 };
    if (p.k === 'old') { o.robe = '#8a8676'; o.hair = '#e8e6de'; o.beard = '#e8e6de'; o.beardLen = 0.9; o.L = [0.35, 0.5];
      if (lifted(0.02)) { o.lookUp = 1; o.tilt = -0.2; o.eyes = 'big'; o.mouth = 'O'; o.brow = 0.5; }
      if (lifted(0.3)) { o.R = [-0.5, 0.15]; o.mouth = 'smile'; } }
    if (p.k === 'jar') { o.robe = '#b85a4a'; o.hairLong = '#3b2a20'; o.hair = '#3b2a20'; o.R = [0.15, -0.95];
      if (lifted(0.12)) { o.lookUp = 1; o.tilt = -0.16; o.eyes = 'big'; o.mouth = 'O'; o.L = 'face'; } }
    if (p.k === 'shep') { o.robe = '#7a5a3a'; o.hair = '#d8d4cc'; o.beard = '#d0ccc2'; o.beardLen = 1.1; o.R = [0.38, 0.45];                // his crook in the hand on the child's side
      if (t >= T.turnS && t < T.shade - 0.02) { o.flip = false; o.lookUp = -0.9; o.tilt = 0.25; o.eyes = 'open'; o.brow = 0.3; }             // turns to the tug, looks down at the child
      if (t >= T.shade - 0.02) { o.lookUp = 0.9; o.tilt = -0.14; o.eyes = 'half'; o.brow = -0.3; o.L = [0.04, -0.69]; }                     // looks up, his front hand flat over his brows
      if (t >= go + 0.1) { o.L = 'rest'; o.lookUp = 0.5; o.tilt = -0.08; o.eyes = 'open'; o.brow = 0.3; o.mouth = 'smile'; }               // then he lowers it and follows the child
    }
    if (p.k === 'child') { o.tunic = '#d8c070'; o.hair = '#7a5a2a'; o.lookUp = 0.5; o.eyes = 'big'; o.mouth = 'smile';
      if (t >= T.point) { o.R = [0.3, -1]; o.lookUp = 1; o.tilt = -0.18; }
      if (t >= T.ooh && t < T.ooh + 0.5) o.mouth = 'O'; }
    if (p.k === 'sticks') { o.tunic = '#a07a3a'; o.hair = '#3b2a20'; o.R = [0.2, 0.2];
      if (lifted(0.18)) { o.lookUp = 1; o.tilt = -0.18; o.brow = 0.6; o.eyes = 'big'; o.mouth = t < T.lift + 0.6 ? 'O' : 'smile'; } }
    if (p.k === 'young') { o.robe = '#6a8aa8'; o.hairLong = '#5a3a20'; o.hair = '#5a3a20';
      if (lifted(-0.04)) { o.L = 'face'; o.eyes = 'big'; o.lookUp = 0.7; o.tilt = -0.12; o.mouth = 'O'; }
      if (lifted(0.45)) { o.mouth = 'smile'; o.lookUp = 1; } }
    // props behind the body
    if (p.k === 'sticks') { X.save(); X.translate(p.px + 26 * p.s, p.py - 250 * p.s); X.rotate(0.35); for (let i = 0; i < 6; i++) line(-6 * p.s + i * 7 * p.s, -90 * p.s, -10 * p.s + i * 7 * p.s, 120 * p.s, 9 * p.s, i % 2 ? '#7a5a36' : '#8e6a40');
      line(-30 * p.s, 10 * p.s, 40 * p.s, 10 * p.s, 6 * p.s, '#c8b080'); X.restore(); }
    // the child holds the shepherd's sleeve with the hand nearer him (L); two tugs
    if (p.k === 'child' && shepG && t < go) { const tug = (t >= T.tug && t < T.tug + 0.36) ? Math.abs(Math.sin((t - T.tug) / 0.36 * Math.PI * 2)) : 0, sp = shepG.at;   // a fistful of his robe at the hip; two tugs
      o.L = c5d_arm(p.px, p.py, p.s, -1, sp[0] + 50 * sp[2], sp[1] - 140 * sp[2] + 5 * tug); }
    const g = c5d_human(p.k === 'child' ? 1 : p.k === 'jar' ? 3 : p.k === 'young' ? 4 : p.k === 'sticks' ? 0 : 2, o);
    if (p.k === 'shep') { shepG = { ...g, at: [p.px, p.py, p.s] }; const [hx, hy] = g.hands[1], cs = o.flip ? 1 : -1; line(hx, hy - 150 * p.s, hx + 4 * p.s, hy + 170 * p.s, 10 * p.s, '#6a4a2a');   // his crook
      X.beginPath(); X.arc(hx - cs * 22 * p.s, hy - 150 * p.s, 22 * p.s, Math.PI, Math.PI * 2.1); X.lineWidth = 10 * p.s; X.strokeStyle = '#6a4a2a'; X.stroke();
      if (o.flip && t >= T.shade - 0.02 && t < go + 0.1) { const [lx, ly] = g.hands[0], sk = '#d8b08a', [hx2, hy2] = g.head;                              // the flat hand over his brows, in front of his face
        line(lx + 6 * p.s, ly + 40 * p.s, lx, ly, 24 * p.s, shade('#7a5a3a', 0.9)); ell(hx2 - 50 * p.s, hy2 - 24 * p.s, 34 * p.s, 11 * p.s, 0.12); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * p.s; X.strokeStyle = shade(sk, 0.55); X.stroke(); } }
    if (p.k === 'old') { const [hx, hy] = g.hands[0]; line(hx, hy - 120 * p.s, hx - 2 * p.s, p.py, 10 * p.s, '#6a4a2a'); }
    if (p.k === 'jar') { const [hx, hy] = g.head, tilt = lifted(0.12) ? -0.12 : 0; X.save(); X.translate(hx, g.top + 2); X.rotate(tilt); JAR(0, -30 * p.s * 0.9, p.s * 0.5); X.restore(); }
  }
}

// ---- the later age: travellers in cloaks, the local guide, the oil ----
// cloak: a wool cloak hanging behind the body (wider than it) and pinned at one shoulder with a brooch
function c5d_cloakBack(x, y, s, col) { P([[x - 74 * s, y - 300 * s], [x + 74 * s, y - 300 * s], [x + 98 * s, y - 70 * s], [x - 98 * s, y - 70 * s]]); X.fillStyle = col; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(col, 0.55); X.stroke(); }
function c5d_cloakFront(g, x, y, s, f, col) { const sy = y - 290 * s; P([[x - f * 66 * s, sy - 6 * s], [x - f * 30 * s, sy - 8 * s], [x + f * 66 * s, sy + 130 * s], [x + f * 60 * s, sy + 170 * s]]); X.fillStyle = col; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = shade(col, 0.55); X.stroke();
  circ(x - f * 44 * s, sy + 4 * s, 10 * s); X.fillStyle = '#d8a93a'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#7a5a14'; X.stroke(); }
function c5d_hat(g, s) { const [hx, hy] = g.head, R = g.R; ell(hx, hy - R * 0.62, R * 1.55, R * 0.28); X.fillStyle = '#c8a860'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#6a5428'; X.stroke();
  P([[hx - R * 0.7, hy - R * 0.66], [hx - R * 0.55, hy - R * 1.2], [hx + R * 0.55, hy - R * 1.2], [hx + R * 0.7, hy - R * 0.66]]); X.fill(); X.stroke(); }
// a small oil jug held by its handle (hand at hx, hy), tipped by ang (0 upright, + toward the facing side); returns the spout tip
function c5d_jug(hx, hy, s, ang, f) {
  X.save(); X.translate(hx, hy); X.rotate(ang * f); X.scale(f * s, s); X.lineJoin = 'round';
  ell(26, 18, 22, 26); X.fillStyle = '#b8643a'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#5a2e1a'; X.stroke();
  rr(18, -18, 16, 18, 4); X.fill(); X.stroke(); P([[30, -16], [52, -26], [50, -16], [34, -8]]); X.fill(); X.stroke();
  X.beginPath(); X.arc(8, 6, 14, Math.PI * 0.6, Math.PI * 1.5); X.lineWidth = 7; X.strokeStyle = '#5a2e1a'; X.stroke();
  line(6, 18, 46, 18, 5, '#2a1a12'); X.restore();
  const [sx, sy] = c5d_rotP([52 * f * s, -24 * s], 0, 0, ang * f); return [hx + sx, hy + sy];
}
// a group faded in or out as one: core's line() sets its own alpha, so limbs drawn with it would stay solid through a plain
// globalAlpha fade (arms and legs with no body); while fn runs, line() is scaled by the fade too, then put back
function c5d_fade(a, fn) {
  if (a <= 0) return; const L0 = line; X.save(); X.globalAlpha *= a;
  if (a < 0.999) line = (x1, y1, x2, y2, lw, col, al = 1) => L0(x1, y1, x2, y2, lw, col, al * a);
  try { fn(); } finally { line = L0; X.restore(); }
}
const C5D_LS = 0.27;                                                   // people in the later age (humans: smaller than the gods)
function c5d_laterPeople(t) {
  const T = c5d_T(), s = C5D_LS, gy = DELPHI_GROUND_Y, tt = twos(t), app = ease((t - (T.lapse1 - 0.22)) / 0.3);
  if (app <= 0) return; c5d_fade(app, () => {                          // fading in as one group
  const arr = (x0, x1) => t < T.arrive0 ? x0 : lerp(x0, x1, ease((t - T.arrive0) / (T.arrive1 - T.arrive0))), walking = t >= T.arrive0 && t < T.arrive1 - 0.05;
  const lean = t >= T.lean ? 0.1 : 0, said = t >= T.hmm;
  // the guide (the shrine's old keeper: ochre robe, grey hair and beard, a laurel wreath; nothing like Zeus), by the shrine on the right, facing the travellers
  { const x = t < T.gstep ? 1290 : lerp(1290, 1262, ease((t - T.gstep) / 0.3)), y = gy(x) + 16, o = { t, x, y, s, flip: true, robe: '#c08a4a', hair: '#9a968e', beard: '#a8a49c', beardLen: 0.8, skin: '#c49a7a',
      L: 'rest', R: 'rest', mouth: 'smile', eyes: 'open', lookUp: 0, tilt: 0, brow: 0, seed: 141 };
    if (t >= T.wave && t < T.wave + 0.7) { o.L = poseAt(t, [[T.wave, 'rest'], [T.wave + 0.05, 'wave']], 0.2); }
    if (t >= T.present) { o.L = poseAt(t, [[T.present, 'rest'], [T.present + 0.02, 'present']], 0.25); o.tilt = 0.1; }
    if (t >= T.nod2) { const n = Math.sin(Math.PI * clamp((t - T.nod2) / 0.28)); o.tilt = 0.1 + 0.22 * n; o.eyes = n > 0.5 ? 'half' : 'open'; o.brow = -0.3; }
    const g = HUMAN(2, o), [hx, hy] = g.head, R = g.R;                                                  // his laurel wreath
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * 0.105), lx = hx + Math.cos(a) * R * 0.98, ly = hy + Math.sin(a) * R * 0.98 + R * 0.12;
      X.save(); X.translate(lx, ly); X.rotate(a + Math.PI / 2 + (i % 2 ? 0.5 : -0.5)); ell(0, 0, R * 0.2, R * 0.09); X.fillStyle = i % 2 ? '#5a8a3a' : '#6e9a48'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#2e4a1e'; X.stroke(); X.restore(); } }
  // the travellers: the doubter in a straw hat, an older traveller, the one with the oil jug (comes up last, steps up to pour)
  const trav = [{ id: 'hat', x0: 932, x1: 992, col: '#7a4a3a', seed: 142, hair: '#3b2a20' }, { id: 'old', x0: 978, x1: 1050, col: '#4a5a6a', seed: 143, hair: '#c8c4bc' },
    { id: 'oil', x0: 1024, x1: 1098, col: '#5a6a3a', seed: 144, hair: '#2a1a14' }];
  for (const tr of trav) {
    let x = arr(tr.x0, tr.x1); if (tr.id === 'oil' && t >= T.pstep0) x = lerp(tr.x1, 1138, ease((t - T.pstep0) / (T.pstep1 - T.pstep0)));
    const y = gy(x) + 18, w = walking || (tr.id === 'oil' && t >= T.pstep0 && t < T.pstep1) ? 2.6 : 0;
    const o = { t: t + tr.seed, x, y, s, flip: false, walk: w, tunic: '#d8c8a0', hair: tr.hair, skin: '#d8b08a', L: 'rest', R: 'rest', mouth: 'smile', eyes: 'open', lookUp: 0, tilt: 0, brow: 0, seed: tr.seed };
    if (t >= T.lookUp2) { o.lookUp = 0.7; o.tilt = -0.1; o.eyes = 'big'; o.mouth = tr.id === 'old' ? 'O' : 'smile'; }     // "to Delphi": up at the shrine and the cliffs
    if (t >= T.lookUp2 + 0.5) { o.lookUp = 0.1; o.tilt = 0; o.eyes = 'open'; o.mouth = 'smile'; }
    if (t >= T.lean) { o.tilt = lean + 0.04; o.lookUp = -0.2; o.eyes = 'big'; }                                         // "shown": they lean in
    if (tr.id === 'old') { o.L = [-0.2, 0.55]; o.R = [-0.2, 0.55]; if (t >= T.lean) o.R = [-0.35, -0.1]; }              // hands folded; a hand to his chest
    if (tr.id === 'hat') { o.R = [0.45, 0.35]; if (said) { o.tilt = -0.14; o.eyes = 'half'; o.brow = 0.6; o.mouth = 'flat'; o.lookUp = 0.2; }   // "said to be": not so sure
      if (t >= T.shrug) { o.L = 'shrug'; o.R = 'shrug'; o.brow = 0.4; o.mouth = 'smile'; o.eyes = 'open'; } }
    let jugAng = 0, hand = null;
    if (tr.id === 'oil') { o.R = [0.35, 0.55];
      if (t >= T.pstep1 - 0.1) { const up = ease((t - (T.pstep1 - 0.1)) / 0.25); o.R = c5d_arm(x, y, s, 1, lerp(x + 30, 1166, up), lerp(y - 50, 712, up)); o.lookUp = 0.5; o.tilt = 0.06; o.eyes = 'half'; o.mouth = 'smile'; }
      jugAng = t >= T.pour0 ? lerp(0, 1.25, ease((t - T.pour0) / 0.22)) * (t < T.pour1 ? 1 : 1 - ease((t - T.pour1) / 0.25)) : 0; }
    c5d_cloakBack(x, y, s, tr.col);
    const g = HUMAN(0, o);
    c5d_cloakFront(g, x, y, s, 1, tr.col);
    if (tr.id === 'hat') { c5d_hat(g, s); const [hx, hy] = g.hands[1]; line(hx, hy - 120 * s, hx + 6 * s, y, 10 * s, '#6a4a2a'); }
    if (tr.id === 'oil') { const [hx, hy] = g.hands[1], tip = c5d_jug(hx, hy, s * 0.9, jugAng, 1);
      if (jugAng > 0.9 && t < T.pour1 + 0.05) { const top = [DELPHI_STONE.x + 2, DELPHI_STONE.y + 6 - DELPHI_PLINTH - 80 * C5D_SS + 2];   // the oil: a golden thread from the spout onto the stone's top
        X.beginPath(); X.moveTo(tip[0], tip[1]); X.quadraticCurveTo(tip[0] + 4, (tip[1] + top[1]) / 2 + Math.sin(tt * 14) * 1.5, top[0], top[1]); X.lineWidth = 4.5; X.strokeStyle = '#d8a63a'; X.stroke();
        X.lineWidth = 1.6; X.strokeStyle = '#fff3c8'; X.stroke(); } }
  }
  });
}
// the time-lapse ghosts: visitors of the centuries streaking up the path (pale, never flashing)
function c5d_ghosts(t) {
  const T = c5d_T(), u = (t - T.v_later) / (T.lapse1 - T.v_later); if (u <= 0 || u >= 1.05) return; const gy = DELPHI_GROUND_Y, a = 0.4 * Math.sin(Math.PI * clamp(u));
  c5d_fade(a, () => { X.filter = 'invert(0.92)';                       // pale whole silhouettes (a black silhouette, inverted): years of passers-by
  for (let i = 0; i < 6; i++) { const x = 300 + ((u * 3.2 + i / 6) % 1) * 760; HUMAN(i, { t: t * 4 + i, x, y: gy(x) + 16, s: C5D_LS, flip: false, walk: 7, sil: true, robe: ['#7a4a3a', '#4a5a6a', '#5a6a3a', '#8a6a4a', '#6a5a7a', '#a08060'][i] }); }
  });
}
// the later age's state at t: shrine build u, sky clock, night, sun
function c5d_lapse(t) {
  const T = c5d_T(), u = clamp((t - T.v_later) / (T.lapse1 - T.v_later)), fade = 1 - ease((u - 0.82) / 0.18);
  return { L: ease((t - (T.v_later + 0.1)) / 0.74), sky: { t: t + 420 * ease(u), night: 0.5 * (0.5 - 0.5 * Math.cos(Math.PI * 4 * u)) * fade, sun: [1640 - 500 * Math.sin(Math.PI * 4 * u) * fade, 120 + 300 * (0.5 - 0.5 * Math.cos(Math.PI * 4 * u)) * fade] } };
}

// ---------- 3. framings [zoom, focus x, focus y] (world px) ----------
const c5d_f = (z, x, y) => [z, x / 1920, y / 1080];
const c5d_k = (t, f) => [t, ...f];
const C5D_F = {
  carry: [c5d_f(1.22, 1000, 700), c5d_f(1.3, 1165, 655), c5d_f(1.32, 1168, 652)],        // wide: follows him up the slope, settles on the ledge
  set: [c5d_f(2.0, 1135, 612), c5d_f(2.08, 1132, 606)],                                   // low angle: Zeus and the stone, the cliffs and the gorge behind
  hStone: c5d_f(2.4, 330, 850), hWide: c5d_f(1.15, 880, 650), hPeople: [c5d_f(4.9, 1276, 732), c5d_f(5.05, 1262, 731)],   // high: stone -> valley -> the people
  later: c5d_f(1.3, 1120, 650), laterMed: [c5d_f(2.3, 1138, 702), c5d_f(2.36, 1138, 700)],
};

// ---------- 4. views ----------
VIEW('c5_delphi.carry', (t, V) => {
  const T = c5d_T(), F = C5D_F.carry; camPath(t, [c5d_k(V.t, F[0]), c5d_k(T.stop, F[1]), c5d_k(V.t1, F[2])]);
  const z = c5d_zeus(t);
  PLACES.delphi(t, { cast: () => { c5d_sheep(t); c5d_zeusAndStone(t, z); } });
});
VIEW('c5_delphi.set', (t, V) => {
  const T = c5d_T(), F = C5D_F.set, [sx, sy] = shake(t - T.land, 12);
  camPath(t, [c5d_k(V.t, F[0]), c5d_k(V.t1, F[1])], sx, sy);
  const z = c5d_zeus(t), hz = 160;
  PLACES.delphi(t, { horizon: hz, fore: 1, foreY: 878, eagles: 0, back: () => { c5d_eagle(t); c5d_dust(t, true); }, cast: () => { c5d_zeusAndStone(t, z); c5d_dust(t, false); }, front: () => c5d_birds(t) });
  placeCue(t, T.card, T.cardEnd, 'PLACE', 'DELPHI');
  c5d_tagAt(t, T.tag, T.tagEnd, 'MOUNT PARNASSUS', 1330, 420 + hz * 0.9, 0.5, 1090, 92);
});
VIEW('c5_delphi.people', (t, V) => {
  const T = c5d_T(), F = C5D_F;
  camPath(t, [c5d_k(V.t, F.hStone), c5d_k(T.craneEnd, F.hWide), c5d_k(T.push0, F.hWide), c5d_k(T.push1, F.hPeople[0]), c5d_k(V.t1, F.hPeople[1])]);
  PLACES.delphi(t, { view: 'high', people: tt => c5d_people(tt), cast: () => { const top = delphiStone(t, C5D_HS.x, C5D_HS.y, { s: C5D_HS.s }).top; c5d_highZeus(t); c5d_rays(t, top[0], top[1] + 4); } });
});
VIEW('c5_delphi.later', (t, V) => {
  const T = c5d_T(), F = C5D_F; camPath(t, [c5d_k(V.t, F.later), c5d_k(T.push2a, F.later), c5d_k(T.push2b, F.laterMed[0]), c5d_k(V.t1, F.laterMed[1])]);
  const lp = c5d_lapse(t), oil = 0.35 + 0.65 * ease((t - (T.pour0 + 0.2)) / 0.5), glint = Math.max(0, Math.sin(Math.PI * clamp((t - T.glint2) / 0.5)));
  PLACES.delphi(t, { later: { u: lp.L }, sky: lp.sky, eagleDy: 110, eagleS: 0.5, cast: () => {
    delphiStone(t, DELPHI_STONE.x, C5D_SB - DELPHI_PLINTH * ease(lp.L / 0.3), { s: C5D_SS, oil, oilRun: ease((t - (T.pour0 + 0.25)) / 0.9), glint });
    c5d_ghosts(t); c5d_laterPeople(t); } });
  placeCue(t, T.card2, T.card2End, 'CENTURIES LATER', 'DELPHI');
});

SHOT('c5_delphi', {
  plan(S) {
    const T = c5d_T();
    // carry
    for (let n = Math.ceil(T.t0 * 3.2 + 0.2); n / 3.2 < T.stop - 0.05; n++) sfx(n / 3.2, 'step-warrior', 0.4);                   // his strides up the path
    sfx(T.hitch, 'robes-rustle', 0.6);                                                                                         // the hitch on "kept"
    sfx(T.sheep + 0.04, 'sheep', 0.6);                                                                                         // the sheep bolt from his path
    sfx(T.sheep + 0.2, 'grass-step', 0.4); sfx(T.sheep + 0.52, 'grass-step', 0.35);                                           // their hooves on the grass
    sfx(T.roll0, 'robes-rustle', 0.7);                                                                                         // off the shoulder into both hands
    // set
    sfx(T.land, 'stamp-thud', 0.8); sfx(T.land + 0.01, 'landing-stone', 0.45);                                                    // the deep thud into the earth
    sfx(T.land + 0.08, 'birds-flutter-up', 0.5);                                                                               // small birds burst from the bush
    sfx(T.card, 'pop-explainer', 0.28); typeTicks('DELPHI', T.card + 0.32, 28, 0.2);
    sfx(T.rise0, 'robes-rustle', 0.7);                                                                                         // he straightens on "below"
    sfx(T.tag, 'pop-explainer', 0.28); typeTicks('MOUNT PARNASSUS', T.tag + 0.2, 34, 0.18);
    sfx(T.cry, 'eagle-cry-far', 0.8);                                                                                          // the eagle's cry (beak open on this frame)
    sfx(T.step0 + 0.06, 'step-warrior', 0.35); sfx(T.step0 + 0.38, 'step-warrior', 0.32);                                     // he steps back
    sfx(T.glint + 0.05, 'sparkle-magic', 0.15);                                                                                // the stone glints after his nod
    // people
    EV.push({ t: +(T.amarvel + 0.05).toFixed(3), name: 'choir-shine', gain: 0.5, len: T.e_people - T.amarvel - 0.05 });       // the pale rays (ends at the cut)
    sfx(T.ooh, 'vox-ooh', 0.8);                                                                                                // the child's "ooh" (mouth O)
    sfx(T.go + 0.06, 'grass-step', 0.3); sfx(T.go + 0.34, 'grass-step', 0.26);                                                 // the child runs off up the path, the others follow
    sfx(T.lift + 0.33, 'sheep', 0.45);                                                                                         // the flock lifts its heads (first head up on this frame)
    // later
    EV.push({ t: +(T.v_later + 0.04).toFixed(3), name: 'sparkle-whoosh', gain: 0.4, len: 1.2 });                              // the centuries rush past
    sfx(T.v_later + 0.36, 'landing-stone', 0.35); sfx(T.v_later + 0.7, 'footstep-stone-b', 0.3);                               // the shrine's paving, its wall
    sfx(T.card2, 'pop-explainer', 0.28); typeTicks('DELPHI', T.card2 + 0.32, 28, 0.2);
    sfx(T.arrive0 + 0.12, 'footstep-stone', 0.3); sfx(T.arrive0 + 0.5, 'footstep-stone', 0.28);                               // the travellers walk up
    sfx(T.gstep, 'robes-rustle', 0.6); sfx(T.pstep0 + 0.04, 'footstep-stone', 0.3);                                         // the guide steps to the stone; the pourer steps up
    EV.push({ t: +(T.pour0 + 0.2).toFixed(3), name: 'bed-stream-stones', gain: 0.45, len: 1.2 });                            // the oil trickling over the stone
    sfx(T.hmm, 'vox-hmm', 0.6);                                                                                                // "said to be": the hatted traveller's doubt
    sfx(T.nod2 + 0.02, 'vox-mmhmm', 0.5);                                                                                      // the guide's firm nod: that one
    sfx(T.glint2 + 0.04, 'sparkle-magic', 0.18);                                                                               // the oiled stone glints
  },
  amb: [{ name: 'wind-hills', gain: 0.3 }],
});
