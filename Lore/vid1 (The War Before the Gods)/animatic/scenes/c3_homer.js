// c3_homer (sea), script v2.1: "Not every poet told it this way. In Homer's Iliad, Aphrodite was born the usual way, to a goddess
// called Dione."
// Round 2 (27 Nov), rebuilt on the v2.1 block (old v1.3 words: "The poet Homer told a gentler story..."). Two views:
//   tag   (Medium on Cyprus's beach, as c3_foam leaves it: she faces right among her flowers, Eros and Desire at her left, the girls
//         under the myrtle): on "Not every" the beach dims round her and she turns back toward the sea; on "poet" the stone tag HOMER ·
//         THE ILIAD (a small carved lyre on it) lands top-left with a thud: she looks up at it, eyes wide, the gold glow hops toward it,
//         the butterflies at her feet startle up, the girls look up (one points); on "told it" she cocks her head, a hand to her chest;
//         on "this way" she glances down at the sea she rose from and the girls whisper.
//   dione (wider on the dimmed beach): on "Homer's" a stone-framed picture springs out from under the stone tag (its lyre strings
//         shiver: the lyre strum) and covers the beach: a mountain meadow under a snowy peak, clouds and two birds drifting, grass in the
//         wind. Dione sits on a rock, Aphrodite kneels at her knees. "Aphrodite": she looks up and lays a hand on her mother's knee;
//         Dione smiles down. "born": Dione's hand cups her cheek and the picture pushes in on the pair; "usual way": her eyes close;
//         "to a goddess called": she lays her head on Dione's knee and Dione strokes her hair (tag DIONE); "Dione": Dione bends her head
//         to her. Once the stone tag has gone, the picture slowly pushes in toward the centre of the screen.
// Lore: Iliad 5.370-372: Aphrodite falls at the knees of her mother Dione, who takes her in her arms and strokes her with her hand.
// Her wound in that passage is never shown (the narration does not tell it).
// Layout (as c4_first): 1 word times read once, 2 the world as pure functions of t, 3 framings, 4 the views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c3h_t = null;
function c3h_T() {
  if (c3h_t) return c3h_t;
  const sh = TL.shots.find(s => s.id === 'c3_homer'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, not: w('Not every'), poet: w('poet'), told: w('told it'), thisw: w('this way'), homer: w("Homer's"), iliad: w('Iliad'),
    aph: w('Aphrodite was'), born: w('born the'), usual: w('usual way'), to: w('to a goddess'), goddess: w('a goddess'), called: w('called'), dione: w('Dione') };
  T.vTag = view('tag').t; T.vDione = view('dione').t;
  // the beach (tag view)
  T.dim0 = T.not + 0.02; T.turn = T.not + 0.14;                   // the light goes down; she turns back toward the sea
  T.card0 = T.poet + 0.04; T.land = T.card0 + 0.1;                 // the stone tag pops in and lands (thud, small camera bump)
  T.react = T.land + 0.06;                                         // she looks up at it, eyes wide; the butterflies at her feet startle
  T.erosHop = T.land + 0.5;                                        // the gold glow of Eros hops toward it (a soft ring), once she has seen it
  T.cock = T.told + 0.06;                                          // head cocked, a hand to her chest
  T.glance = T.thisw + 0.1;                                        // a glance down at the sea she rose from
  T.card1 = T.iliad + 0.72;                                        // the stone tag leaves after "Iliad" (on screen ~2.7 s)
  // the picture (dione view)
  T.open = T.homer + 0.04;                                         // springs out from under the stone tag
  T.drift0 = T.card1 + 0.3;                                        // then the slow push in toward it
  T.reach = T.aph + 0.06;                                          // Aphrodite looks up, her hand to Dione's knee
  T.smileD = T.reach + 0.22;                                       // Dione answers with a smile and a tilt of the head
  T.reframe = T.aph - 0.3;                                         // the picture's camera closes on the pair as she is named
  T.cheek = T.born + 0.02;                                         // Dione's hand to her cheek
  T.close = T.usual + 0.08;                                        // her eyes close, she leans into the hand
  T.lay0 = T.to + 0.04; T.lay1 = T.lay0 + 0.6;                    // she lays her head on her mother's knee
  T.tagD0 = T.goddess; T.tagD1 = T.t1 + 0.3;                      // DIONE (1.58 s in this view, then rides out on the push)
  T.strokes = [T.goddess + 0.2, T.dione + 0.12];                  // two slow strokes over her hair
  T.bend = T.dione + 0.04;                                         // Dione bends her head down to her
  return (c3h_t = T);
}

// ---------- 2. the world ----------
// Cyprus's beach as c3_foam leaves it (place sea, the shore in, a golden morning): Aphrodite on the sand among the flowers that sprang
// up in her steps, facing right, bare feet under her robe, hair stirring; the gold glow of Eros and the rose glow of Desire at her left;
// two girls under the myrtle facing her. c3_foam's own helpers draw all of this when that scene is loaded (typeof-guarded), so her look,
// the glows, the girls, the meadow and the light match at the cut; the copies below (its end values) draw it when it is not.
const C3H_GIRLS0 = [{ x: 1760, y: 862, robe: '#d8a85a', hair: '#3b2a20' }, { x: 1804, y: 860, robe: '#ecdfc2', hair: '#7a5a2a' }];
const c3h_rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const c3h_mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// the arm vector (in arm lengths, as god() takes it) that puts the hand at (tx, ty); drop = the body pose's drop (sit 40 s, kneel 62 s)
function c3h_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
function c3h_noDraw() { X.beginPath(); X.rect(0, 0, 0, 0); X.clip(); }   // a dry run: measure a figure without drawing it
function c3h_dim(t) { const T = c3h_T(); return 0.46 * ease((t - T.dim0) / 0.7) + 0.16 * ease((t - T.open) / 0.4); }

// where c3_foam leaves her: its own state function when that scene is loaded, else its end values (x 1660 after 15 steps, s 0.54)
let c3h_endC = null;
function c3h_end() {
  if (c3h_endC) return c3h_endC;
  const T = c3h_T(); let e = { x: 1660, y: SEA_SHORE_Y(1660, 1), s: 0.54, p: 15 };
  if (typeof c3f_aph === 'function') { const a = c3f_aph(T.t0 - 0.02); if (a && isFinite(a.x) && isFinite(a.y) && a.s > 0) e = { x: a.x, y: a.y, s: a.s, p: a.p || 0 }; }
  return (c3h_endC = e);
}
const c3h_girlsAt = () => (typeof C3F_GIRLS !== 'undefined' ? C3F_GIRLS : C3H_GIRLS0);
const c3h_girlS = () => (typeof C3F_GS !== 'undefined' ? C3F_GS : 0.19);

// ----- copies of c3_foam's drawing (used only when c3_foam.js is not loaded, e.g. this scene checked alone) -----
function c3h_gaitCopy(p) {
  const n = Math.floor(p + 1e-6), u = p - n, mv = ((n % 2) + 2) % 2, d = 34, out = [];
  for (let k = 0; k < 2; k++) { let fx, lift = 0;
    if (u > 1e-6 && k === mv) { fx = lerp(n - 0.5, n + 1.5, ease(u)); lift = Math.sin(Math.PI * u); } else fx = k === (((n - 1) % 2) + 2) % 2 ? n + 0.5 : n - 0.5;
    out.push({ dx: fx * d - p * d, lift }); }
  return out;
}
function c3h_feetCopy(t, a, x, y, s) {                              // her bare feet and ankles (toes to the right), under the robe's hem
  const g = c3h_gaitCopy(a.p), sk = '#f2cfb4', ol = shade(sk, 0.62);
  ell(x, y + 4, 70 * s, 11 * s); X.fillStyle = 'rgba(0,0,0,.18)'; X.fill();
  g.forEach((f, k) => { const fx = x + f.dx + (k ? 9 : -9) * s, fy = y - f.lift * 12 * s - (k ? 0 : 2 * s);
    line(fx - 2 * s, y - 30 * s, fx, fy - 5 * s, 13 * s, ol); line(fx - 2 * s, y - 30 * s, fx, fy - 5 * s, 10 * s, sk);
    ell(fx + 6 * s, fy, 18 * s, 8 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 2.6 * s; X.strokeStyle = ol; X.stroke();
    for (let i = 0; i < 4; i++) { circ(fx + 20 * s + i * 1.2 * s, fy - 4 * s + i * 2.8 * s, (3.4 - i * 0.5) * s); X.fill(); X.stroke(); } });
}
function c3h_hairWindCopy(t, a, s, amt) {                           // her hair streaming behind her in the sea wind
  if (amt <= 0) return; const tt = twos(t), hx = a.x + (a.look || 0) * 6 * s, hy = a.y - 362 * s + Math.sin(tt * 2.4 + 81) * 3 * s, dir = a.flip ? 1 : -1;
  for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(hx + dir * 30 * s, hy - 20 * s + i * 22 * s);
    for (let j = 1; j <= 6; j++) X.lineTo(hx + dir * (30 + j * 22 * amt) * s, hy - 20 * s + i * 22 * s + j * 6 * s + Math.sin(tt * 8 + j * 1.1 + i) * 6 * s);
    X.lineWidth = 12 * s; X.strokeStyle = shade('#e8c060', 0.92); X.stroke(); }
}
function c3h_tuftCopy(t, m, lean = 0) {                             // a tuft of new grass with a flower (two in each of her footprints)
  const d = t - m.t; if (d <= 0) return; const tt = twos(t), sp = Math.min(spring(d), 1.15) * m.big, sw = Math.sin(tt * 1.8 + m.k) * 2 + lean * 6;
  X.save(); X.translate(m.x, m.y); X.scale(sp, sp);
  ell(0, 2, 22, 6); X.fillStyle = 'rgba(110,150,70,.55)'; X.fill();
  for (let b = -3; b <= 3; b++) line(b * 5, 0, b * 7 + sw, -18 - 8 * rnd(m.k * 5 + b), 3, b % 2 ? '#4a7a2a' : '#5e9a36');
  for (const [fx, fy, c] of m.print ? [[-10, -24, '#f4b8c4'], [10, -28, '#fbf2f4']] : [[rnd(m.k) * 10 - 5, -26, ['#f4b8c4', '#fbf2f4', '#f6d36a'][m.k % 3]]]) {
    const lx = fx + sw * 1.4 + lean * 5; line(fx * 0.5, -6, lx, fy, 2, '#4a7a2a');
    for (let q = 0; q < 5; q++) { const an = q / 5 * Math.PI * 2 + 0.3; ell(lx + Math.cos(an) * 4.2, fy + Math.sin(an) * 4.2, 3.6, 2.4, an); X.fillStyle = c; X.fill(); }
    circ(lx, fy, 2); X.fillStyle = '#e8c060'; X.fill(); }
  X.restore();
}
let c3h_meadowC = null;
function c3h_meadowCopy() {                                         // her footprints from step 3 on, and the flowers that opened round her walk
  if (c3h_meadowC) return c3h_meadowC; const out = [];
  for (let p1 = 3; p1 <= 15; p1++) { const foot = ((p1 - 1) % 2 + 2) % 2, x = 1150 + (p1 + 0.5) * 34 + (foot ? 7 : -7); out.push({ x, y: SEA_SHORE_Y(x) + 3, t: -60, big: 1, k: p1, print: true }); }
  for (let i = 0; i < 64; i++) { const x = 1320 + rnd(i * 5.1) * 420, y = SEA_SHORE_Y(x) - 26 + rnd(i * 2.7) * 110; out.push({ x, y, t: -60, big: 0.75 + 0.35 * rnd(i * 3), k: 100 + i }); }
  out.sort((a, b) => a.y - b.y); return (c3h_meadowC = out);
}
function c3h_petalsCopy(t) {                                        // petals drifting down from the myrtle
  const tt = twos(t); for (let k = 0; k < 10; k++) { const per = 3.2 + rnd(k) * 1.6, ph = (tt / per + rnd(k * 3)) % 1;
    const x = 1690 + rnd(k * 5) * 280 + Math.sin(ph * 9 + k) * 16, y = 640 + ph * 230; ell(x, y, 4, 2.4, ph * 8 + k); X.fillStyle = k % 2 ? '#f4b8c4' : '#fbf2f4'; X.fill(); }
}
const c3h_feet = (...a) => (typeof c3f_feet === 'function' ? c3f_feet : c3h_feetCopy)(...a);
const c3h_hairWind = (...a) => (typeof c3f_hairWind === 'function' ? c3f_hairWind : c3h_hairWindCopy)(...a);
const c3h_tuft = (...a) => (typeof c3f_tuft === 'function' ? c3f_tuft : c3h_tuftCopy)(...a);
const c3h_meadow = () => (typeof c3f_meadow === 'function' ? c3f_meadow() : c3h_meadowCopy());
const c3h_petals = t => (typeof c3f_petals === 'function' ? c3f_petals(t) : c3h_petalsCopy(t));

// Aphrodite on the beach at t: facing, gaze, head, arms, face (she starts as c3_foam leaves her: facing right, a small warm smile)
function c3h_aphB(t) {
  const T = c3h_T(), E = c3h_end(), flip = t > T.turn, s = E.s;
  const up = ease((t - T.react) / 0.3), cock = ease((t - T.cock) / 0.35), glance = ease((t - T.glance) / 0.32) * (1 - ease((t - T.open) / 0.25));
  const lookUp = lerp(lerp(0, 0.95, up), -0.75, glance);           // up at the stone tag; down at the sea on "this way"; up again as the picture springs
  const tilt = lerp(lerp(lerp(0, -0.16, up), 0.1, cock), 0.26, glance);
  const start = t > T.land && t < T.land + 0.12 ? -3 : 0;          // a little start as the stone lands
  const sq = t > T.turn && t < T.turn + 0.14 ? 0.8 + 0.2 * ease((t - T.turn) / 0.14) : 1;   // the quick squash of a turn (as c3_foam's)
  const chest = c3h_arm(E.x, E.y, s, -1, E.x - 4 * s, E.y - 290 * s + 52 * s), rest = [0.12, 0.95];
  const L = c3h_mix(rest, chest, ease((t - T.cock) / 0.4) * (1 - ease((t - T.open - 0.1) / 0.4)));
  const eyes = t > T.react && t < T.react + 0.55 ? 'big' : 'open';   // wide-eyed at the stone; then open (down at the sea on "this way")
  const mouth = t > T.turn && t < T.cock ? 'flat' : 'smile';      // attentive while the light goes and the stone lands; a small smile after
  return { x: E.x, y: E.y + start, s, p: E.p, flip, sq, lookUp: Math.max(-0.8, lookUp), tilt, L, R: rest, eyes, mouth, blink: t > T.react - 0.1 && t < T.react + 0.6 ? false : undefined };
}
// draw her as c3_foam does: hair in the wind behind, bare feet (toes the way she faces), the robe stopping above the ankles
function c3h_drawAphB(t, a) {
  const x = a.x, y = a.y, s = a.s;
  X.save(); X.translate(x, 0); X.scale(a.sq, 1); X.translate(-x, 0);
  c3h_hairWind(t, { x, y, look: 0, flip: a.flip }, s, 0.35);
  X.save(); if (a.flip) { X.translate(x, 0); X.scale(-1, 1); X.translate(-x, 0); } c3h_feet(t, { p: a.p }, x, y, s); X.restore();
  X.save(); X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + y - 20 * s); X.clip();
  const g = APHRODITE({ t, x, y, s, flip: a.flip, L: a.L, R: a.R, eyes: a.eyes, mouth: a.mouth, look: 0, lookUp: a.lookUp, tilt: a.tilt, blink: a.blink, glow: 'rgba(255,236,222,0.3)' });
  X.restore(); X.restore(); return g;
}
// the two glows at t: where c3_foam leaves them at her left (its own function when loaded); Eros hops toward the stone tag when it
// lands; Desire drifts a little closer on "told it"
function c3h_glowBase(t, who) {
  if (typeof c3f_glowPos === 'function') { const p = c3f_glowPos(t, who); if (p && isFinite(p[0]) && isFinite(p[1])) return p; }
  const E = c3h_end(), hx = E.x, hy = E.y - 380 * E.s, bob = Math.sin(t * 2.3 + who * 1.7) * 7;
  return who === 0 ? [hx - 116 + 13 * Math.sin(t * 1.7), hy + 12 + bob] : [hx - 168 + 6 * Math.sin(t * 1.3), hy + 46 + bob];
}
function c3h_glowPos(t, who) {
  const T = c3h_T(), [bx, by] = c3h_glowBase(t, who);
  if (who === 0) { const hop = spring(t - T.erosHop) * (1 - ease((t - T.erosHop - 0.7) / 0.6)); return [bx - 26 * hop, by - 44 * hop]; }
  const near = ease((t - T.cock) / 0.6); return [bx + 24 * near, by - 8 * near];
}
// butterflies over the new flowers (never over her or the girls): the two by her feet on the sea side startle up and away when the stone
// tag lands, then settle back; three more flit low over the flowers
const C3H_BF = [[-80, -14, '#f4b8c4', 1], [-132, -24, '#fbf2f4', 1], [72, -8, '#bcdcf8', 0], [-236, -12, '#fff2b0', 0], [-330, 6, '#ffffff', 0]];
function c3h_butterflies(t, dimA) {
  const T = c3h_T(), tt = twos(t), A = c3h_end();
  C3H_BF.forEach(([dx, dy, c, jumpy], k) => { if (!jumpy && typeof c3f_butterflies === 'function') return;   // c3_foam's own flit on instead
    const st = jumpy && t > T.react ? Math.sin(Math.PI * clamp((t - T.react - k * 0.06) / 1.4)) : 0;
    const x = A.x + dx + Math.sin(tt * (1.3 + k * 0.4) + k * 2) * (k === 2 ? 8 : 22) - 46 * st, y = A.y + dy + Math.sin(tt * 2.1 + k) * 9 - 96 * st;
    const fl = 0.25 + 0.75 * Math.abs(Math.sin(tt * 9 + k * 1.7));
    X.save(); X.globalAlpha = 1 - dimA * 0.5; X.translate(x, y); X.fillStyle = c; X.strokeStyle = 'rgba(60,50,40,.7)'; X.lineWidth = 1;
    for (const q of [-1, 1]) { ell(q * 5 * fl, -2, 5 * fl, 5.5, q * 0.3); X.fill(); X.stroke(); ell(q * 4 * fl, 4, 3.6 * fl, 3.6, -q * 0.3); X.fill(); X.stroke(); }
    line(0, -4, 0, 6, 1.6, '#3a3028'); X.restore(); });
}
// the two girls under the myrtle, as c3_foam leaves them (facing her, blushing, A's hands at rest, B's clasped): they look up at the stone
// tag when it lands (A points up at it, B's clasped hands go to her chin), then on "this way" A turns to B and whispers behind her hand
function c3h_girls(t, dimA) {
  const T = c3h_T(), Gs = c3h_girlsAt(), s = c3h_girlS(), tt = twos(t);
  for (let i = 0; i < 2; i++) {
    const G = Gs[i], hx = G.x, hy = G.y - 362 * s, me = (tx, ty, side) => c3h_arm(G.x, G.y, s, side, tx, ty);
    const see = T.react + 0.1 * i, wsp = T.glance + 0.15, look = t > see && t < wsp;
    const o = { t, x: G.x, y: G.y, s, flip: true, robe: G.robe, hair: G.hair, hairLong: G.hair, eyes: 'open', mouth: 'smile', lookUp: 0.4, tilt: 0 };
    if (i === 0) {
      o.L = poseAt(t, [[0, 'rest'], [see + 0.08, me(hx - 120 * s, hy - 70 * s, -1)], [wsp, 'rest']], 0.3);
      o.R = poseAt(t, [[0, 'rest'], [wsp, me(hx + 64 * s, hy + 30 * s, 1)]], 0.3);       // a hand beside her mouth
      if (t > wsp) { const lean = ease((t - wsp) / 0.25); o.flip = false; o.eyes = 'half'; o.mouth = Math.sin(tt * 40) > 0 ? 'O' : 'smile'; o.lookUp = 0; o.tilt = 0.2 * lean; o.x += 4 * lean; }
    } else {
      const clasp = [me(hx - 6 * s, hy + 126 * s, -1), me(hx + 6 * s, hy + 126 * s, 1)], chin = [me(hx - 6 * s, hy + 62 * s, -1), me(hx + 4 * s, hy + 64 * s, 1)];
      o.L = poseAt(t, [[0, clasp[0]], [see + 0.08, chin[0]], [wsp, clasp[0]]], 0.3);
      o.R = poseAt(t, [[0, clasp[1]], [see + 0.08, chin[1]], [wsp, clasp[1]]], 0.3);
      o.tilt = t > wsp ? 0.2 * ease((t - wsp - 0.1) / 0.25) : 0.16 * (1 - ease((t - see) / 0.2));   // she leans in to listen
      if (t > wsp) { o.eyes = 'half'; o.lookUp = 0; o.x -= 3 * ease((t - wsp - 0.1) / 0.25); }
    }
    if (look) { o.eyes = 'big'; o.mouth = 'O'; o.lookUp = 0.9; o.blink = false; }
    const g = HUMAN(i, o);
    for (const k of [-1, 1]) { const f = o.flip ? -1 : 1; ell(g.head[0] + f * 10 * s + k * 24 * s, g.head[1] + 16 * s, 8 * s, 4.5 * s); X.fillStyle = `rgba(236,110,120,${0.38 * (1 - dimA)})`; X.fill(); }
  }
}
// life in the sky over the beach (the place's own clouds and gulls sit above this close frame): low cloud streaks and three gulls gliding
function c3h_sky(t) {
  const tt = twos(t);
  X.fillStyle = 'rgba(255,250,245,.55)'; for (let k = 0; k < 3; k++) { const x = 900 + ((k * 420 + t * (9 + 4 * k)) % 1200); ell(x, 588 + k * 22, 150 - k * 30, 9); X.fill(); ell(x + 70, 582 + k * 22, 80, 7); X.fill(); }
  X.strokeStyle = '#4a4a52'; X.lineWidth = 3; X.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const x = 1000 + ((t * (26 + 7 * k) + k * 330) % 1000), y = 560 + k * 24 + Math.sin(t * 1.3 + k * 2) * 8, f = Math.sin(tt * 7 + k * 2) * 6;
    X.beginPath(); X.moveTo(x - 12, y - f); X.quadraticCurveTo(x - 5, y - 5, x, y); X.quadraticCurveTo(x + 5, y - 5, x + 12, y - f); X.stroke(); }
}
// Aphrodite kneeling in the picture: the cast function (same robe and hair as on the beach)
function c3h_drawAph(o) { return APHRODITE(o); }
// the whole beach at t. The light goes down on "Not every": a soft-edged dusk falls over the place, the girls and the far flowers, and a
// warm light stays on her and the glows (the picture later covers it)
function c3h_beach(t) {
  const T = c3h_T(), dimA = c3h_dim(t), out = {}, a = c3h_aphB(t);
  const L = { sun: 0.42, sunX: 1500, dusk: 0, warm: 1, night: 0 };                       // c3_foam's end light: a clear golden morning
  const tw = typeof c3f_tau === 'function' ? c3f_tau(t) : t + 34;                       // c3_foam's world clock (its time-lapse added 34 s)
  const islandX = typeof c3f_islandX === 'function' ? c3f_islandX(t) : 420;
  const near = m => Math.abs(m.x - a.x) < 130 && m.y >= a.y;     // flowers at her feet, in front of her (drawn after her, in her light)
  PLACES.sea(tw, { sun: L.sun, sunX: L.sunX, dusk: L.dusk, warm: L.warm, night: L.night, headland: 1, shore: 1, island: 1, islandX, foam: 0,
    back: () => {
      c3h_sky(t);
      if (typeof c3f_surf === 'function') c3f_surf(t);                                    // c3_foam's surf rolling in on the waterline
      if (typeof c3f_foamAt === 'function') { const x0 = typeof C3F_X0 !== 'undefined' ? C3F_X0 : 1150;   // and the foam she stepped off, left in the shallows
        c3f_foamAt(tw, x0 - 40 + Math.sin(t * 1.1) * 8, SEA_SHORE_Y(x0) + 12, 0.14 + 0.03 * Math.sin(t * 1.1), false, 26, 9); }
    },
    cast: () => {
      const ms = c3h_meadow();
      for (const m of ms) if (m.y < a.y || !near(m)) c3h_tuft(t, m, -1);
      c3h_girls(t, dimA);
      if (dimA > 0.002) { const cx = a.x - 40, cy = a.y - 110, g = X.createRadialGradient(cx, cy, 120, cx, cy, 330);   // the dusk, with her lit patch
        g.addColorStop(0, 'rgba(14,16,30,0)'); g.addColorStop(1, `rgba(14,16,30,${dimA})`); X.fillStyle = g; X.fillRect(-1500, -1000, 5500, 3200);
        const w = X.createRadialGradient(cx, cy + 40, 10, cx, cy + 40, 200); w.addColorStop(0, `rgba(255,236,214,${0.3 * dimA})`); w.addColorStop(1, 'rgba(255,236,214,0)');
        X.fillStyle = w; X.fillRect(cx - 220, cy - 180, 440, 440); }
      const pe = c3h_glowPos(t, 0), pd = c3h_glowPos(t, 1);          // the glows sit behind her, as c3_foam leaves them
      out.desire = GLOW(t, pd[0], pd[1], 0.27, DESIRE_COL); out.eros = GLOW(t, pe[0], pe[1], 0.3 * (t > T.erosHop ? kick(t - T.erosHop) : 1), EROS_COL);
      if (typeof c3f_butterflies === 'function') { X.save(); X.globalAlpha = 1 - 0.6 * dimA; c3f_butterflies(t); X.restore(); }
      out.aph = c3h_drawAphB(t, a);
      for (const m of ms) if (m.y >= a.y && near(m)) c3h_tuft(t, m, -1);
      c3h_butterflies(t, dimA);
      X.save(); X.globalAlpha = 1 - 0.6 * dimA; c3h_petals(t); X.restore();
    } });
  return out;
}

// the stone tag HOMER · THE ILIAD with a small carved lyre (placeCue's card, a lyre on its right; its strings shiver on the strum)
function c3h_lyre(x, y, sc, shiver) {
  X.save(); X.translate(x, y); X.scale(sc, sc); X.lineCap = 'round'; X.lineJoin = 'round';
  P([[-16, 18], [16, 18], [20, 30], [-20, 30]]); X.fillStyle = '#c8a06a'; X.fill(); X.lineWidth = 3.5; X.strokeStyle = PL.ink; X.stroke();   // the sound box
  for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * 14, 20); X.bezierCurveTo(k * 30, 4, k * 8, -12, k * 22, -30); X.lineWidth = 6; X.strokeStyle = PL.ink; X.stroke(); circ(k * 23, -32, 3.5); X.fillStyle = PL.ink; X.fill(); }   // the two horns
  line(-20, -22, 20, -22, 4.5, PL.ink);                                                                    // the crossbar
  for (let i = 0; i < 4; i++) { const sx = -9 + i * 6, a = shiver * Math.sin(i * 1.9 + shiver * 40) * 2.2; X.beginPath(); X.moveTo(sx, -22); X.quadraticCurveTo(sx + a, -2, sx, 18); X.lineWidth = 1.6; X.strokeStyle = PL.accText; X.stroke(); }
  X.restore();
}
const C3H_CARD = { x: SAFE_X + 14, y: SAFE_Y + 12, h: 150, lyre: 70 };
function c3h_cardW() { return Math.max(txtW('THE ILIAD', PL.font, 60), txtW('HOMER', PL.font, 30)) + PAD.l + PAD.r + C3H_CARD.lyre; }
function c3h_stoneTag(t) {
  const T = c3h_T(), C = C3H_CARD, w = c3h_cardW(); if (t < T.card0) return; screen();
  const sh = t > T.open && t < T.open + 0.9 ? Math.sin(Math.PI * clamp((t - T.open) / 0.9)) * (1 - clamp((t - T.open) / 0.9)) * 2.4 : 0;
  cueIn(t, T.card0, T.card1, C.x, C.y, () => { box(C.x, C.y, w, C.h); txt('HOMER', C.x + PAD.l, C.y + 52, PL.font, 30, PL.accText, 'left', true);
    TYPE = { t, t0: T.card0 + 0.32, cps: 28 }; txt('THE ILIAD', C.x + PAD.l, C.y + 122, PL.font, 60, PL.ink); TYPE = null;
    c3h_lyre(C.x + w - C.lyre / 2 - 22, C.y + 75, 1.25, sh); });
}

// ---------- the picture: a stone-framed window onto another poet's version (its own small world, picture px 0..PW x 0..PH) ----------
const C3H_PW = 1260, C3H_PH = 800, C3H_B = 30;
const C3H_D = { x: 480, y: 620, s: 1.0 };                          // Dione (an elder goddess, a little bigger): seated on the rock, feet on its ledge, facing right
const C3H_K = { x: 666, y: 726, s: 0.82 };                         // Aphrodite: kneeling in the grass in front of her mother's knees, facing left
const C3H_IN = { wide: [1.1, 610, 420], close: [1.36, 548, 470], end: [1.42, 546, 474] };   // the picture's own camera [zoom, focus x, y]
function c3h_inCam(t) { const T = c3h_T(), I = C3H_IN; return camKeys(t, [[T.reframe, ...I.wide], [T.aph + 0.35, ...I.close], [T.t1 + 0.3, ...I.end]]); }
// where the picture sits on screen: springs out from under the stone tag, lands right of it, then (the tag gone) eases in to the centre
function c3h_pan(t) {
  const T = c3h_T(), d = t - T.open; if (d <= 0) return null;
  const u = pop(d * 0.72), uc = clamp(u), m = ease((t - T.drift0) / (T.t1 + 0.24 - T.drift0));
  const C = C3H_CARD, ax = C.x + c3h_cardW() * 0.6, ay = C.y + C.h;
  const cx = lerp(1156, 962, m), cy = lerp(590, 556, m), k = lerp(0.86, 1.0, m);
  return { cx: lerp(ax, cx, uc), cy: lerp(ay, cy, uc), k: k * Math.max(0.03, u), u };
}
// sky, the snowy range, clouds and two birds drifting, the meadow in the wind
function c3h_back(t) {
  const tt = twos(t), PW = C3H_PW, g = X.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#94b8da'); g.addColorStop(0.75, '#e4e4dc'); g.addColorStop(1, '#f4e2c4');
  X.fillStyle = g; X.fillRect(-60, -60, PW + 120, 700);
  for (let k = 0; k < 3; k++) { const x = ((k * 520 + t * (7 + k * 3)) % (PW + 500)) - 250, y = 92 + k * 58;          // high clouds drifting
    X.fillStyle = 'rgba(255,255,255,.86)'; for (const [ox, oy, r] of [[0, 0, 44], [46, -16, 36], [90, 2, 32], [-40, 8, 28]]) { circ(x + ox, y + oy, r); X.fill(); } }
  P([[-60, 520], [80, 400], [200, 440], [330, 330], [470, 410], [610, 340], [760, 250], [880, 140], [1000, 250], [1090, 220], [1200, 330], [PW + 60, 300], [PW + 60, 560], [-60, 560]]);   // the far range, the snowy peak the highest
  X.fillStyle = '#a8b4c8'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#6a768e'; X.stroke();
  P([[812, 208], [880, 140], [944, 206], [916, 196], [896, 222], [872, 194], [846, 218]]); X.fillStyle = '#f6f8fc'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#c4ccdc'; X.stroke();   // snow
  P([[302, 360], [330, 330], [362, 356], [342, 366], [326, 352]]); X.fillStyle = '#f6f8fc'; X.fill();
  P([[1068, 238], [1090, 220], [1120, 246], [1100, 252]]); X.fillStyle = '#f6f8fc'; X.fill();
  X.fillStyle = 'rgba(255,255,255,.55)'; for (let k = 0; k < 2; k++) { const x = ((k * 700 + t * 11) % (PW + 600)) - 300; ell(x, 470 + k * 26, 170, 22); X.fill(); ell(x + 120, 462 + k * 26, 110, 18); X.fill(); }   // mist on the range
  for (let k = 0; k < 2; k++) { const bx = PW + 120 - ((t * 30 + k * 90) % (PW + 300)), by = 200 + k * 46 + Math.sin(t * 1.8 + k * 2) * 9, fl = Math.sin(tt * 12 + k * 2) * 8;   // two birds
    X.save(); X.strokeStyle = '#4a4a58'; X.lineWidth = 3.4; X.lineCap = 'round'; X.beginPath(); X.moveTo(bx - 13, by - fl); X.quadraticCurveTo(bx - 5, by - 4, bx, by); X.quadraticCurveTo(bx + 5, by - 4, bx + 13, by - fl); X.stroke(); X.restore(); }
  P([[-60, 600], [-60, 520], [200, 506], [520, 540], [820, 508], [1100, 530], [PW + 60, 506], [PW + 60, 640]]); X.fillStyle = '#93ac7c'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#5a7048'; X.stroke();   // green slopes
  for (const [x, y, h] of [[150, 520, 70], [186, 524, 54], [1010, 522, 66], [1046, 526, 50], [1150, 516, 72]]) { const sw = Math.sin(tt * 1.2 + x) * 2;   // cypresses on the slopes
    P([[x - 11, y], [x + sw, y - h], [x + 11, y]]); X.fillStyle = '#4e6a44'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#34482e'; X.stroke(); }
  P([[-60, 640], [300, 618], [700, 636], [1000, 614], [PW + 60, 628], [PW + 60, 880], [-60, 880]]); X.fillStyle = '#82a062'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#4e6a3a'; X.stroke();   // the meadow
  for (let k = 0; k < 64; k++) { const x = -40 + rnd(k * 3.3) * (PW + 80), y = 640 + rnd(k * 7.1) * 170, sw = Math.sin(tt * 2.2 - x * 0.012) * 7;   // grass in a wind wave (on twos)
    line(x, y, x + sw, y - 16 - rnd(k) * 12, 4, k % 3 ? '#5e7e44' : '#6e9050'); }
  for (let k = 0; k < 16; k++) { const x = 40 + rnd(k * 5.7) * (PW - 80), y = 660 + rnd(k * 2.9) * 130, b = Math.sin(tt * 2 - x * 0.01) * 2.5;   // flowers bobbing
    if (x > 360 && x < 760 && y < 740) continue; circ(x + b, y, 7); X.fillStyle = k % 2 ? '#f6f0f4' : '#f0b8c8'; X.fill(); circ(x + b, y, 2.8); X.fillStyle = '#e8c040'; X.fill(); }
}
// a soft light round the pair (kept inside the picture at every framing)
function c3h_light() { const g = X.createRadialGradient(580, 520, 20, 580, 520, 250); g.addColorStop(0, 'rgba(255,242,214,.4)'); g.addColorStop(1, 'rgba(255,242,214,0)'); X.fillStyle = g; X.fillRect(330, 270, 500, 500); }
// Dione's seat: a rounded boulder under her hips and a flat step in front where her feet rest; moss, cracks, small flowers
function c3h_stone(pts, fill) {                                    // a closed, rounded rock outline through the midpoints of pts
  const n = pts.length, mid = i => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2];
  X.beginPath(); X.moveTo(...mid(0)); for (let i = 1; i <= n; i++) X.quadraticCurveTo(pts[i % n][0], pts[i % n][1], ...mid(i)); X.closePath();
  X.fillStyle = fill; X.fill(); X.lineWidth = 5; X.lineJoin = 'round'; X.strokeStyle = '#3a342c'; X.stroke();
}
function c3h_rock(t) {
  const D = C3H_D, tt = twos(t), top = D.y - 70 * D.s, gy = C3H_K.y + 4;
  c3h_stone([[D.x - 196, gy + 6], [D.x - 214, top + 40], [D.x - 160, top - 14], [D.x - 40, top - 20], [D.x + 52, top - 12], [D.x + 74, top + 50], [D.x + 60, gy + 6]], '#8c8476');
  X.save(); X.lineCap = 'round'; X.strokeStyle = '#a8a090'; X.lineWidth = 5; X.beginPath(); X.moveTo(D.x - 150, top + 4); X.quadraticCurveTo(D.x - 60, top - 10, D.x + 30, top + 2); X.stroke();   // the light on its top
  X.strokeStyle = '#5e584c'; X.lineWidth = 3; X.beginPath(); X.moveTo(D.x - 170, top + 70); X.lineTo(D.x - 140, top + 96); X.lineTo(D.x - 146, top + 130); X.stroke(); X.restore();   // a crack
  c3h_stone([[D.x - 40, gy + 4], [D.x - 48, D.y + 10], [D.x - 10, D.y - 10], [D.x + 120, D.y - 12], [D.x + 150, D.y + 16], [D.x + 140, gy + 4]], '#7e7668');   // the step
  line(D.x - 6, D.y - 2, D.x + 120, D.y - 3, 4, '#a49c8c');
  for (const [mx, my, r] of [[D.x - 196, top + 54, 22], [D.x - 120, gy - 6, 30], [D.x + 130, gy - 8, 20]]) { ell(mx, my, r, r * 0.45); X.fillStyle = '#5e7e40'; X.fill(); }   // moss
  for (let k = 0; k < 8; k++) { const x = D.x - 200 + k * 46, sw = Math.sin(tt * 2.2 - x * 0.012) * 4; line(x, gy + 2, x + sw + 3, gy - 16 - 6 * rnd(k), 3.5, '#5a7a3e'); }   // grass at its foot
}
// Dione's veil end, lifting in the wind behind her head
function c3h_veil(t, head, R) {
  const tt = twos(t), w = Math.sin(tt * 2.6) * 10, w2 = Math.sin(tt * 2.6 - 1.2) * 14;
  P([[head[0] - R * 0.8, head[1] - R * 0.6], [head[0] - R * 1.5, head[1] + R * 0.1 + w * 0.4], [head[0] - R * 2.1 + w2 * 0.3, head[1] + R * 1.0 + w], [head[0] - R * 1.6, head[1] + R * 1.5 + w * 0.6], [head[0] - R * 0.9, head[1] + R * 1.4]]);
  X.fillStyle = '#e8e4f0'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#b8b4c4'; X.stroke();
}
// Dione's stroking arm, drawn again on top of her daughter's head so the hand lies on the hair (god()'s arm maths and colours)
function c3h_dioneArm(t, tx0, ty0, dir) {
  const D = C3H_D, s = D.s, tt = twos(t), br = Math.sin(tt * 2.4 + 82) * 3 * s, shY = D.y - 290 * s + 40 * s + br * 0.5;
  const L = 150 * s, sx = D.x + 58 * s, sy = shY + 12 * s; let tx = tx0, ty = ty0; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2;
  if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1), ex = mx + nx * h * 0.9, ey = my + ny * h * 0.9 + 4;
  const sleeve = shade('#7a8aa8', 0.9), sk = '#e8c8a8', ol = shade(sk, 0.55);
  X.save(); X.lineCap = 'round'; line(sx, sy, ex, ey, 30 * s, sleeve); line(ex, ey, tx, ty, 26 * s, sleeve);
  for (let i = 0; i < 4; i++) { const a = dir + (i - 1.5) * 0.24, fx = tx + Math.cos(a) * 15 * s, fy = ty + Math.sin(a) * 15 * s;   // an open hand: four fingers laid along the hair
    line(fx, fy, fx + Math.cos(a) * 16 * s, fy + Math.sin(a) * 16 * s, 9.5 * s, ol); line(fx, fy, fx + Math.cos(a) * 16 * s, fy + Math.sin(a) * 16 * s, 6.4 * s, sk); }
  circ(tx, ty, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ol; X.stroke(); X.restore();
  return [tx, ty];
}
// where Dione's right hand is: in her lap, then on her daughter's cheek, then stroking the crown of her head
function c3h_dHand(t, head, R) {
  const T = c3h_T(), D = C3H_D, s = D.s, hipY = D.y - 110 * s, lap = [D.x + 84 * s, hipY - 24 * s];
  const cheek = [head[0] - R * 0.62, head[1] + R * 0.34], toCheek = ease((t - T.cheek) / 0.42), toTop = ease((t - T.lay0 - 0.1) / 0.45);
  let sx = 0, lift = 0;                                            // a stroke: slide back over the crown (0.8 s), lift and return (0.35 s)
  for (const s0 of T.strokes) { const d = t - s0; if (d < 0 || d > 1.15) continue;
    if (d < 0.8) sx = ease(d / 0.8); else { sx = 1 - ease((d - 0.8) / 0.35); lift = Math.sin(Math.PI * (d - 0.8) / 0.35); } }
  const crown = [head[0] - R * 0.5 + sx * R * 1.05, head[1] - R * 0.86 - lift * 9];
  const p = c3h_mix(c3h_mix(lap, cheek, toCheek), crown, toTop);
  return { p, on: Math.max(toCheek, toTop), dir: toTop > 0.5 ? 0.25 : lerp(-0.3, 1.3, toCheek) };
}
// the picture's little world at t (picture px); returns Dione's figure (for the tag)
function c3h_scene(t) {
  const T = c3h_T(), D = C3H_D, K = C3H_K, tt = twos(t);
  c3h_back(t); c3h_light(); c3h_rock(t);
  // Aphrodite: kneeling upright, looking up at her mother; on "Aphrodite" a hand to her knee; on "born" a lean into the hand; on "to a
  // goddess" she lays her head on the knee (the whole figure leans forward about her front knee, the head tips down onto it)
  const lay = ease((t - T.lay0) / (T.lay1 - T.lay0)), into = ease((t - T.cheek) / 0.5), piv = [K.x - 64 * K.s, K.y - 6];
  const lean = lerp(0.07 * into, 0.17, lay);                       // leans into her mother's hand on "born", then down onto her lap
  const aTilt = lerp(lerp(-0.08, -0.16, ease((t - T.reach) / 0.35)) + 0.22 * into, 0.44, lay), aUp = lerp(lerp(0.45, 0.75, ease((t - T.reach) / 0.35)), -0.2, lay);
  const aEyes = t > T.close ? 'closed' : t > T.reach && t < T.reach + 0.6 ? 'big' : 'open';
  const rotA = -lean;                                              // facing left: forward is a turn to the left (negative angle)
  const W2F = p => { const r = c3h_rot(p[0] - piv[0], p[1] - piv[1], -rotA); return [piv[0] + r[0], piv[1] + r[1]]; };   // picture -> figure frame
  const F2W = p => { const r = c3h_rot(p[0] - piv[0], p[1] - piv[1], rotA); return [piv[0] + r[0], piv[1] + r[1]]; };    // figure frame -> picture
  const shin = [D.x + 112 * D.s, D.y - 46 * D.s], shinF = W2F(shin);   // her hand rests on her mother's knee (the shin just under it)
  const lapA = (side, dx) => c3h_arm(K.x, K.y, K.s, side, K.x - dx * K.s, K.y - 82 * K.s, 62 * K.s);
  const reach = ease((t - T.reach) / 0.4);
  const aL = c3h_mix(lapA(-1, 34), c3h_arm(K.x, K.y, K.s, -1, shinF[0], shinF[1], 62 * K.s), reach), aR = lapA(1, 6);
  const aph = (o = {}) => { X.save(); X.translate(piv[0], piv[1]); X.rotate(rotA); X.translate(-piv[0], -piv[1]);
    const g = c3h_drawAph({ t, x: K.x, y: K.y, s: K.s, flip: true, pose: 'kneel', tilt: aTilt, lookUp: aUp, eyes: aEyes, blink: t > T.reach - 0.2 ? false : undefined,
      mouth: 'smile', L: aL, R: aR }); X.restore(); return g; };
  X.save(); c3h_noDraw(); const ag = aph(); X.restore();             // where her head is this frame (nothing drawn)
  const head = F2W(ag.head), R = ag.R;
  // Dione: hands in her lap, looking down at her; smiles back on "Aphrodite"; bends her head to her on "Dione"
  const hand = c3h_dHand(t, head, R), hipY = D.y - 110 * D.s;
  const dL = c3h_arm(D.x, D.y, D.s, -1, D.x + 34 * D.s, hipY - 26 * D.s, 40 * D.s), dR = c3h_arm(D.x, D.y, D.s, 1, hand.p[0], hand.p[1], 40 * D.s);
  const smileD = ease((t - T.smileD) / 0.3), bend = ease((t - T.bend) / 0.45);
  const dTilt = 0.08 + 0.08 * smileD + 0.06 * ease((t - T.cheek) / 0.4) + 0.2 * bend, dEyes = bend > 0.5 ? 'closed' : 'open';   // eyes on her daughter, closed as she bends to her
  X.save(); c3h_noDraw(); const dg0 = DIONE({ t, x: D.x, y: D.y, s: D.s, pose: 'sit', tilt: dTilt, L: dL, R: dR }); X.restore();
  c3h_veil(t, dg0.head, dg0.R);
  const dione = DIONE({ t, x: D.x, y: D.y, s: D.s, pose: 'sit', tilt: dTilt, lookUp: -0.75, eyes: dEyes, blink: bend > 0 ? false : undefined, mouth: 'smile', L: dL, R: dR });
  { const s = D.s, hipY2 = D.y - 110 * s, rb = '#7a8aa8', ol = shade(rb, 0.55), tt2 = twos(t), hem = k => D.y - 10 * s + Math.sin(k * 2.2 + tt2 * 1.6) * 2 * s;   // her long robe falls over her shins to the ankles, its hem stirring
    const xs = [D.x + 62 * s, D.x + 84 * s, D.x + 106 * s, D.x + 128 * s, D.x + 152 * s];
    P([[D.x + 66 * s, hipY2 - 4 * s], [D.x + 150 * s, hipY2 - 4 * s], ...xs.slice().reverse().map((x, k) => [x, hem(4 - k)])]); X.fillStyle = rb; X.fill();
    X.lineWidth = 5 * s; X.lineJoin = 'round'; X.lineCap = 'round'; X.strokeStyle = ol;
    X.beginPath(); X.moveTo(D.x + 66 * s, hipY2 + 26 * s); X.lineTo(xs[0], hem(0)); xs.forEach((x, k) => X.lineTo(x, hem(k))); X.lineTo(D.x + 150 * s, hipY2 + 26 * s); X.stroke();
    line(D.x + 100 * s, hipY2 + 34 * s, D.x + 96 * s, D.y - 22 * s, 3 * s, shade(rb, 0.75)); line(D.x + 124 * s, hipY2 + 40 * s, D.x + 128 * s, D.y - 24 * s, 3 * s, shade(rb, 0.75)); }
  aph();
  if (hand.on > 0.05) c3h_dioneArm(t, hand.p[0], hand.p[1], hand.dir);  // her hand over the cheek / hair
  for (let k = 0; k < 9; k++) { const x = K.x - 90 + k * 22 + rnd(k * 3) * 10, y = K.y + 8 + rnd(k) * 10, sw = Math.sin(tt * 2.2 - x * 0.012) * 5;   // grass in front of her knees
    line(x, y, x + sw, y - 20 - rnd(k * 7) * 10, 4, k % 2 ? '#5e7e44' : '#6e9050'); }
  for (let k = 0; k < 2; k++) { const fl = Math.abs(Math.sin(tt * 16 + k)), x = 980 + k * 90 + Math.sin(tt * 1.3 + k * 3) * 40, y = 640 + Math.sin(tt * 2 + k) * 20;   // two butterflies over the flowers
    for (const sd of [-1, 1]) { ell(x + sd * 6 * fl, y, 7 * fl + 1.5, 6, sd * 0.5); X.fillStyle = k ? '#fbf2f4' : '#f0b8c8'; X.fill(); X.lineWidth = 1.6; X.strokeStyle = 'rgba(90,60,70,.8)'; X.stroke(); } }
  return { dione, head, R };
}
// the stone frame (picture px centred on 0, 0): a shadow on the beach, a carved stone border, corner studs
function c3h_frame() {
  const w = C3H_PW, h = C3H_PH, b = C3H_B, x = -w / 2, y = -h / 2;
  rr(x - b + 12, y - b + 16, w + 2 * b, h + 2 * b, 12); X.fillStyle = 'rgba(8,8,16,.45)'; X.fill();
  X.save(); rr(x - b, y - b, w + 2 * b, h + 2 * b, 12); rr(x, y, w, h, 4); X.fillStyle = '#9a9284'; X.fill('evenodd'); X.restore();
  rr(x - b, y - b, w + 2 * b, h + 2 * b, 12); X.lineWidth = 6; X.strokeStyle = PL.edge; X.stroke();
  rr(x, y, w, h, 4); X.lineWidth = 6; X.strokeStyle = PL.edge; X.stroke();
  rr(x - b + 9, y - b + 9, w + 2 * b - 18, h + 2 * b - 18, 8); X.lineWidth = 3; X.strokeStyle = '#6a6456'; X.stroke();
  for (let i = 0; i < 18; i++) { const u = (i + 0.5) / 18; line(x + u * w - 14, y - b / 2 - 4, x + u * w + 2, y - b / 2 + 4, 2.5, '#7a7264'); line(x + u * w - 14, y + h + b / 2 - 4, x + u * w + 2, y + h + b / 2 + 4, 2.5, '#7a7264'); }   // carved hatching
  for (const [cx, cy] of [[x - b / 2, y - b / 2], [x + w + b / 2, y - b / 2], [x - b / 2, y + h + b / 2], [x + w + b / 2, y + h + b / 2]]) { circ(cx, cy, 10); X.fillStyle = '#c8bfae'; X.fill(); X.lineWidth = 3; X.strokeStyle = PL.edge; X.stroke(); }
}
// the whole picture on screen at t; returns Dione's head in screen px for the tag
function c3h_panel(t) {
  const g = c3h_pan(t); if (!g) return null;
  const [zi, fx, fy] = c3h_inCam(t);
  screen(); X.save(); X.translate(g.cx, g.cy); X.scale(g.k, g.k);
  c3h_frame();
  X.save(); rr(-C3H_PW / 2, -C3H_PH / 2, C3H_PW, C3H_PH, 4); X.clip();
  X.scale(zi, zi); X.translate(-fx, -fy);
  const out = c3h_scene(t);
  X.restore(); X.restore();
  const to = (x, y) => [g.cx + (x - fx) * zi * g.k, g.cy + (y - fy) * zi * g.k];
  out.dHead = to(out.dione.head[0], out.dione.head[1]); out.dR = out.dione.R * zi * g.k; out.k = g.k; out.u = g.u;
  return out;
}
// a name tag whose box sits in clear space (dx, dy from the head on screen); its line leaves the box's nearest edge and stops at the head
function c3h_tag(t, hx, hy, R, t0, t1, text, dx, dy) {
  if (t < t0 || t > t1 + 0.3) return; screen();
  const bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98, bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}

// ---------- 3. framings [zoom, focus x, focus y] (world px): the beach ----------
const c3h_f = (z, x, y) => [z, x / 1920, y / 1080];
const C3H_F = {
  tag: [c3h_f(2.0, 1540, 750), c3h_f(2.07, 1532, 738)],          // medium: her whole, the dimming sea on the left, the glows at her side, the girls right
  dione: [c3h_f(1.5, 1530, 700), c3h_f(1.56, 1524, 692)],        // wider: the dimmed beach the picture springs up over
};

// ---------- 4. views ----------
VIEW('c3_homer.tag', (t, V) => {
  const T = c3h_T(), F = C3H_F.tag, [kx, ky] = shake(t - T.land, 3);
  camPath(t, [[V.t, ...F[0]], [V.t1, ...F[1]]], kx, ky);
  c3h_beach(t);
  c3h_stoneTag(t);
});
VIEW('c3_homer.dione', (t, V) => {
  const T = c3h_T(), F = C3H_F.dione;
  camPath(t, [[V.t, ...F[0]], [V.t1, ...F[1]]]);
  c3h_beach(t);
  const p = c3h_panel(t);
  c3h_stoneTag(t);
  if (p) c3h_tag(t, p.dHead[0], p.dHead[1], p.dR, T.tagD0, T.tagD1, 'DIONE', -330, -40);
});

SHOT('c3_homer', {
  plan(S) {
    const T = c3h_T();
    sfx(T.turn, 'grass-step', 0.5);                                                                  // she turns on the grass
    sfx(T.land, 'landing-stone', 1.0); typeTicks('THE ILIAD', T.card0 + 0.32, 28, 0.22);              // the stone tag lands
    sfx(T.react + 0.06, 'vox-ooh', 0.5);                                                             // the girls look up at it, mouths O
    sfx(T.cock + 0.02, 'robes-rustle', 0.9);                                                         // her hand to her chest (her sleeve)
    sfx(T.erosHop - 1.1, 'lore-eros-appears-a', 0.3);                                                              // the gold glow hops toward the stone (Eros)
    sfx(T.glance + 0.3, 'girls-whisper', 1.2);                                                       // the girls under the myrtle whisper again
    sfx(T.open, 'lyre-strum', 1.0); sfx(T.open + 0.02, 'lore-scroll-a', 0.35);                          // the picture springs out; the lyre strings shiver
    sfx(T.reach + 0.05, 'robes-rustle', 0.8);                                                        // her hand to her mother's knee
    sfx(T.lay0 + 0.1, 'robes-rustle', 0.9);                                                          // she lays her head down
    for (const s0 of T.strokes) sfx(s0 + 0.05, 'sweep-small', 0.1);                                  // the hand over the hair
    sfx(T.tagD0 + 0.02, 'pop-explainer', 0.28); typeTicks('DIONE', T.tagD0 + 0.2, 34, 0.2);
  },
  get amb() { const T = c3h_T(); return [{ name: 'sea-waves-birds', gain: 0.1 }, { name: 'birds-singing', gain: 0.12, t0: T.open, t1: T.t1 }]; },   // the meadow's birds only while the picture is up
});
