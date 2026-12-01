// c7_advice (olympus_hall), script v2.1: "After ten years, only something new could break the deadlock. Once again, Gaia came with
// advice, this time to Zeus and the young gods. She reminded them of the three brothers with a hundred arms, still bound below the
// earth. Ouranos had chained them long ago, jealous of their strength and size. They had lived there ever since, at the far edge of the
// world, in bitter grief. With them on their side, Gaia said, the gods would win, and win gloriously."
// Round 2 (30 Nov). Staging: dusk in the hall after ten years of war (c6_styx's hall: slope, rich, othrys, eagles; night 0.5), war
// smoke and fires rising over the far plain round Othrys. Zeus sits worn out on the lowest throne step (x 1300, facing left), the bolt
// dim across his knees; the five sit and stand round the brazier on the right, as tired (Hera and Demeter on the second step, Hestia
// warming her hands at the fire, Poseidon and Hades by the right column). Gaia's face (the floor face of c5_grows) rises in the floor
// at his feet (x 1150). Views: tired (the banner over the wide, then a slow push to his face: the long breath out, shoulders sag; on
// "Once again" the floor trembles and he looks down) | gaia_floor (high medium: the floor ripples, a sepia ghost of her old advice in
// the rings: her stone hand holding out the sickle, a slate sleeve reaching for it; then her face rises on "this time to Zeus", he
// starts back; the five turn to her on "young gods") | remind (close on her stone eyes, hard and sure; they turn down on "three
// brothers") | below (down through the floor, the rock and the roots to a cave at the rim of the world: the three kneel in chains,
// kneeling in chains as in c7_free's deep cells (cuffs to floor rings, two chain bands across the chest, the folded fans); they strain on "still bound") | bind (a night-blue memory: Ouranos's starry hand comes down
// and presses them to their knees on "chained them", the cuffs snap shut and the chest bands wrap them; no scar yet) | jealous (close on his face, the eyes narrow;
// back out to the giants straining under him on "size"; + beat since: a ring wipe back to the cave now, rust, moss, drips; Briareos
// lifts a chained wrist and lets it fall on "ever since") | edge (the whole world in section, the cave a dim glow at its rim; push in
// to Briareos, his heads sink on "bitter grief") | hope (back in the hall: her face hard and sure, the bubble; Zeus leaning in; she
// nods on "the gods would win"; the five share a look; + beat zeus_up: he lifts his head and raises the bolt, it flares).
// Layout: 1 word times, 2 the worlds as pure functions of t (the hall / the earth in section / the memory hills), 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c7a_t = null;
function c7a_T() {
  if (c7a_t) return c7a_t;
  const sh = TL.shots.find(s => s.id === 'c7_advice'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, after: w('After ten'), only: w('only something'), deadlock: w('deadlock'), once: w('Once again'), gaia: w('Gaia came'),
    advice: w('advice'), thistime: w('this time'), zeus: w('Zeus'), young: w('young gods'), remind: w('She reminded'), three: w('three brothers'),
    hundred: w('hundred arms'), arms: w('arms'), still: w('still bound'), below: w('below the earth'), ouranos: w('Ouranos had'), chained: w('chained them'),
    long: w('long ago'), jealous: w('jealous'), strength: w('strength'), size: w('size'), lived: w('They had lived'), ever: w('ever since'),
    far: w('far edge'), world: w('world'), bitter: w('bitter'), grief: w('grief'), withThem: w('With them'), said: w('Gaia said'), gods: w('the gods would'),
    win1: w('win'), win2: w('win', 2), glor: w('gloriously') };
  for (const n of ['tired', 'gaia_floor', 'remind', 'below', 'bind', 'jealous', 'edge', 'hope']) T['v_' + n] = view(n).t;
  T.b_since = view('jealous').beats.find(b => b.v === 'since').t; T.b_up = view('hope').beats.find(b => b.v === 'zeus_up').t;
  T.banner = T.t0 + CHAPTER_HOLD + 0.25;                           // the chapter banner has gone by here
  T.push0 = Math.max(T.only - 0.1, T.banner);                      // the slow push to his face
  T.sag0 = T.only + 0.35; T.sag1 = T.deadlock + 0.3;               // the long breath out: shoulders sag, the bolt dims
  T.tremor = T.once + 0.04;                                        // the floor trembles; he looks down
  T.ghost0 = T.gaia + 0.06; T.ghost1 = T.thistime - 0.02;          // the sepia ghost in the ripples
  T.rise = T.thistime;                                             // her face rises
  T.jump = T.thistime + 0.2;                                       // he starts back, surprised
  T.open = T.zeus;                                                 // her eyes open on Zeus
  T.lean = T.three;                                                // he leans in (unseen; held in the hall later)
  T.dive0 = T.v_below + 0.12; T.dive1 = T.arms - 0.04;             // down through the earth to the cave
  T.flex = T.arms + 0.02;                                          // their arms flex against the cuffs
  T.strain = T.still + 0.05; T.taut = T.strain + 0.25; T.sag = T.below + 0.05;   // they strain; the chains snap taut; they sag
  T.hand0 = T.ouranos + 0.12; T.press = T.chained + 0.02; T.handUp = T.long + 0.42;   // memory: the starry hand comes down, presses, lifts
  T.narrow = T.jealous + 0.08; T.pull0 = T.strength + 0.1; T.pull1 = T.size; T.heave = T.size + 0.04;
  T.lift0 = T.lived + 0.45; T.lift1 = T.ever - 0.05; T.drop = T.ever + 0.22;   // Briareos lifts a chained wrist and lets it fall
  T.push1 = T.bitter - 0.25; T.push2 = T.bitter + 0.32; T.sob = T.bitter + 0.3;
  T.bub = T.v_hope + 0.1; T.bubEnd = T.b_up - 0.08; T.typed = T.bub + 0.17 + 'With them, you will win.'.length / 28;
  T.nod = T.gods + 0.05; T.look = T.win1 + 0.02;                   // her slow nod; the five share a look
  T.headUp = T.b_up + 0.1; T.raise0 = T.win2 - 0.02; T.raise1 = T.raise0 + 0.32; T.flare = T.glor + 0.04;
  return (c7a_t = T);
}
function c7a_k(t, keys) { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], ease((t - a[0]) / Math.max(1e-3, b[0] - a[0]))); } return keys[keys.length - 1][1]; }
const c7a_bump = (t, t0, d = 0.45) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; };
const c7a_hold = (t, t0, t1, r = 0.3) => clamp((t - t0) / r) * (1 - clamp((t - t1) / r));
const c7a_frown = (v, flip) => (flip ? v : -v);                    // brows: + v frowns, - v worries (the cast's sign flips with the facing)
// the arm vector (arm lengths, as god() takes it) that puts the hand of a figure at (x, y, s) on world point (tx, ty)
function c7a_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const c7a_rotP = (p, cx, cy, a) => [cx + (p[0] - cx) * Math.cos(a) - (p[1] - cy) * Math.sin(a), cy + (p[0] - cx) * Math.sin(a) + (p[1] - cy) * Math.cos(a)];
// a body lean (c5_grows / c6_styx's method): drawn twice, below the pivot upright and above it rotated by a (canvas radians)
function c7a_bow(draw, px, py, a, col, s) {
  if (Math.abs(a) < 0.004) return draw();
  X.save(); X.beginPath(); X.rect(px - 600 * s, py - 1, 1200 * s, 2000); X.clip(); draw(); X.restore();
  circ(px, py, 60 * s); X.fillStyle = col; X.fill();
  X.save(); X.translate(px, py); X.rotate(a); X.translate(-px, -py); X.beginPath(); X.rect(px - 900 * s, py - 2000, 1800 * s, 2001); X.clip(); const g = draw(); X.restore();
  const r = p => c7a_rotP(p, px, py, a); return { ...g, head: r(g.head), hands: g.hands.map(r), mouth: r(g.mouth) };
}
// an open hand (c2_hundred's drawing, typeof-guarded with a copy): palm, four spread fingers, the thumb out, one dark outline
function c7a_hand(x, y, a, s, col, u, k) {
  if (typeof c2hh_handAt === 'function') return c2hh_handAt(x, y, a, s, col, u, k);
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts(); X.restore();
}

// ---------- 2a. the hall at dusk ----------
const C7A_N = 0.5;                                                  // dusk after ten years of war (every hall view)
const C7A_Z = { x: 1300, s: 0.6 };                                  // Zeus on the lowest step (top 820), feet on the floor, facing left
const C7A_G = { x: 1150, y: 1010, s: 0.75 };                        // Gaia's face in the floor at his feet
const C7A_SIBS = [                                                  // the five, as tired (c5_grows colours; s 0.6 as c6_styx)
  { id: 'demeter', f: DEMETER, x: 1565, y: 820, sit: true }, { id: 'hera', f: HERA, x: 1470, y: 820, sit: true },
  { id: 'hades', f: HADES, x: 2000, y: GROUND }, { id: 'poseidon', f: POSEIDON, x: 1905, y: GROUND }, { id: 'hestia', f: HESTIA, x: 1780, y: GROUND }];
let C7A_GF = null;                                                  // this frame's Gaia face (GAIA_FACE's return)
// the far war: smoke columns and fires along the far shore round Othrys, now and then a flash in the smoke (layer 0.25, behind the Ocean's near band)
function c7a_far(t) {
  const tt = twos(t);
  { const g = X.createLinearGradient(0, 430, 0, 642); g.addColorStop(0, 'rgba(255,120,60,0)'); g.addColorStop(1, 'rgba(255,112,52,.5)'); X.fillStyle = g; X.fillRect(-1600, 430, 4400, 212); }
  [40, 170, 300, 440, 560].forEach((sx, k) => {
    for (let j = 0; j < 14; j++) { const ph = (t * 0.05 + j / 14 + rnd(k * 3 + 1)) % 1, px = sx + ph * 110 + Math.sin(ph * 5 + k) * 16, py = 642 - ph * 400, r = 16 + ph * 46, a = 0.5 * (1 - ph) * Math.min(1, ph / 0.08);
      const g = X.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(46,40,46,${a})`); g.addColorStop(0.6, `rgba(46,40,46,${a * 0.7})`); g.addColorStop(1, 'rgba(46,40,46,0)'); X.fillStyle = g; X.fillRect(px - r, py - r, 2 * r, 2 * r); }
    const fl = 0.75 + 0.25 * Math.sin(tt * 9 + k * 2), fg = X.createRadialGradient(sx, 640, 3, sx, 640, 54 * fl); fg.addColorStop(0, 'rgba(255,170,70,.95)'); fg.addColorStop(1, 'rgba(255,110,40,0)');
    X.fillStyle = fg; X.fillRect(sx - 60, 580, 120, 70);
  });
  const n = Math.floor(t * 1.6), ph = t * 1.6 - n;                   // a flash of battle in the smoke
  if (rnd(n * 7.3) > 0.45 && ph < 0.22) { const fx = 60 + rnd(n * 3.1) * 520, fy = 420 + rnd(n * 5.7) * 120, a = 1 - ph / 0.22;
    const g = X.createRadialGradient(fx, fy, 2, fx, fy, 90); g.addColorStop(0, `rgba(255,240,190,${0.7 * a})`); g.addColorStop(1, 'rgba(255,240,190,0)'); X.fillStyle = g; X.fillRect(fx - 90, fy - 90, 180, 180);
    X.strokeStyle = `rgba(255,248,210,${a})`; X.lineWidth = 3; X.beginPath(); X.moveTo(fx, fy - 70); X.lineTo(fx + 12, fy - 30); X.lineTo(fx - 6, fy - 20); X.lineTo(fx + 8, fy + 20); X.stroke(); }
}
// the floor's rings: a tremor on "Once again", the ghost's rings, the rise; then a slow breath of rings while she is there
function c7a_ripples(t) {
  const T = c7a_T(), G = C7A_G, src = [[T.tremor, 2, 0.5], [T.ghost0, 3, 0.75], [T.rise, 3, 1]];
  if (t > T.rise + 1.2) for (let k = 0; k < 40; k++) src.push([T.rise + 1.2 + k * 1.3, 1, 0.45]);
  X.save(); X.beginPath(); X.rect(1002, GROUND + 3, 3000, 900); X.clip();
  for (const [t0, n, a0] of src) for (let k = 0; k < n; k++) { const d = t - (t0 + k * 0.3); if (d <= 0 || d > 1.8) continue;
    const r = 60 + d * 430, a = a0 * 0.6 * (1 - d / 1.8);
    X.globalAlpha = a; X.lineWidth = 6; X.strokeStyle = '#2e2a30'; ell(G.x, G.y, r, r * 0.3); X.stroke();
    X.lineWidth = 3; X.strokeStyle = '#a8a2a0'; ell(G.x, G.y + 6, r, r * 0.3); X.stroke(); }
  X.restore();
}
// the ghost of her old advice to Kronos, faint sepia in the rings: her stone fist holds out the sickle, a slate sleeve reaches for it
const C7A_STONE = '#8a7058', C7A_STONE_D = '#3a2c20';
function c7a_ghostPic(t) {                                         // local frame: the fist at (-60, 20); drawn upright, squashed by the caller
  const k = 1.3, rx = -330, ry = 230, hx = -70, hy = 40;
  const dx = hx - rx, dy = hy - ry, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;           // the stone forearm out of the floor
  P([[rx + nx * 70, ry + ny * 70], [hx + nx * 50, hy + ny * 50], [hx - nx * 50, hy - ny * 50], [rx - nx * 70, ry - ny * 70]]); X.fillStyle = C7A_STONE; X.fill(); X.lineWidth = 6; X.strokeStyle = C7A_STONE_D; X.stroke();
  X.strokeStyle = 'rgba(40,28,18,.6)'; X.lineWidth = 4; for (const f of [0.3, 0.6]) { const cx = rx + dx * f, cy = ry + dy * f; X.beginPath(); X.moveTo(cx + nx * 30, cy + ny * 30); X.lineTo(cx + nx * 4, cy + ny * 4 + 8); X.lineTo(cx - nx * 22, cy - ny * 22); X.stroke(); }
  ell(hx + 6, hy + 4, 62, 52); X.fillStyle = C7A_STONE; X.fill(); X.lineWidth = 6; X.strokeStyle = C7A_STONE_D; X.stroke();            // the fist
  SICKLE(hx, hy - 30, k, 0, { glint: 0.3 });                                                                                   // the whole open C, teeth on its inner edge
  for (let f = 0; f < 4; f++) { rr(hx - 40, hy - 34 + f * 22, 84, 23, 11); X.fillStyle = shade(C7A_STONE, 1.06 - f * 0.04); X.fill(); X.lineWidth = 4; X.strokeStyle = C7A_STONE_D; X.stroke(); }   // fingers round the grip
  // the slate sleeve reaching in from the right, an open hand stretched toward the grip
  const s0 = [420, 150], s1 = [150, 70]; { const ddx = s1[0] - s0[0], ddy = s1[1] - s0[1], LL = Math.hypot(ddx, ddy), mx = -ddy / LL, my = ddx / LL;
    P([[s0[0] + mx * 52, s0[1] + my * 52], [s1[0] + mx * 34, s1[1] + my * 34], [s1[0] - mx * 34, s1[1] - my * 34], [s0[0] - mx * 52, s0[1] - my * 52]]); X.fillStyle = '#4a5060'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#262a34'; X.stroke(); }
  const reach = 0.5 + 0.5 * Math.sin(t * 3.2);
  c7a_hand(s1[0] - 10 - reach * 12, s1[1] - 4, Math.PI + 0.25, 3.4, '#c9a27e', 0.8, -1);
}
function c7a_ghost(t) {
  const T = c7a_T(), a = clamp((t - T.ghost0) / 0.25) * (1 - clamp((t - T.ghost1 + 0.25) / 0.3)); if (a <= 0) return;
  const G = C7A_G, fl = 0.75 + 0.25 * Math.sin(twos(t) * 17), N = 9, y0 = -260, y1 = 300;
  X.save(); X.beginPath(); X.rect(1002, GROUND + 3, 3000, 900); X.clip();
  X.filter = 'sepia(1) brightness(1.02) contrast(1.05)'; X.globalAlpha = 0.72 * a * fl;
  for (let k = 0; k < N; k++) { const sy0 = y0 + (y1 - y0) * k / N, sy1 = y0 + (y1 - y0) * (k + 1) / N, off = Math.sin(t * 7 + k * 1.3) * 14 + Math.sin(t * 3.1 + k * 0.7) * 6;
    X.save(); X.translate(G.x, G.y - 14); X.scale(0.8, 0.8 * 0.72); X.beginPath(); X.rect(-700, sy0, 1400, sy1 - sy0 + 1); X.clip(); X.translate(off, 0); c7a_ghostPic(t); X.restore(); }
  X.filter = 'none'; X.restore();
}
function c7a_gaiaO(t) {                                             // her face's acting at t
  const T = c7a_T(), k = Math.floor(twos(t) * 6);
  const talk = (t > T.v_remind + 0.06 && t < T.three - 0.06) || (t > T.bub + 0.12 && t < T.typed);
  const mouth = talk ? (rnd(k * 1.37 + 5) > 0.42 ? 'O' : 'flat') : 'flat';
  const look = c7a_k(t, [[T.open, 0.9], [T.young, 0.9], [T.young + 0.3, 1], [T.v_remind - 0.3, 1], [T.v_remind, 0.85], [T.three, 0.85], [T.three + 0.22, 0], [T.v_hope - 0.1, 0], [T.v_hope, 0.9]]);
  const up = c7a_k(t, [[T.open, 0.75], [T.young, 0.75], [T.young + 0.3, 1], [T.v_remind - 0.3, 1], [T.v_remind, 0.75], [T.three, 0.75], [T.three + 0.22, -0.95], [T.v_hope - 0.1, -0.95], [T.v_hope, 0.75]]);
  const brow = c7a_k(t, [[T.open, -0.2], [T.v_remind - 0.2, -0.3], [T.v_remind + 0.1, -0.65], [T.three, -0.65], [T.three + 0.3, -0.9], [T.v_hope - 0.1, -0.9], [T.v_hope, -0.6], [T.gods, -0.6], [T.gods + 0.3, -0.95]]);
  return { kind: 'floor', dark: 0.3, eyes: t < T.open ? 'closed' : 'open', look, up, brow, mouth, lean: c7a_bump(t, T.nod, 0.7) * 0.45 };
}
function c7a_gaia(t) {
  const T = c7a_T(), G = C7A_G, a = ease((t - T.rise) / 0.55); C7A_GF = null; if (a <= 0) return;
  const sw = 0.92 + 0.08 * easeOut((t - T.rise) / 0.6);
  X.save(); X.beginPath(); X.rect(1002, GROUND + 2, 3000, 900); X.clip(); X.globalAlpha = a;
  C7A_GF = GAIA_FACE(t, G.x, G.y, G.s * sw, c7a_gaiaO(t)); X.restore();
  const d = t - T.rise; if (d > 0 && d < 1) for (let i = 0; i < 14; i++) { const ang = i / 14 * Math.PI * 2, r = 200 + 26 * rnd(i), u = clamp(d / 1);   // grit lifting and settling at her rim
    const gx = G.x + Math.cos(ang) * r, gy = G.y + Math.sin(ang) * r * 0.42 - Math.sin(u * Math.PI) * (12 + 12 * rnd(i * 3)); if (gx < 1004 || gy < GROUND + 2) continue;
    circ(gx, gy, 3 + 2 * rnd(i)); X.fillStyle = `rgba(90,84,80,${0.85 * (1 - u)})`; X.fill(); }
}
// Zeus: worn out; the long breath out; the start; leaning in; the head up and the bolt raised (always in his right hand, hands[1])
function c7a_zeus(t) {
  const T = c7a_T(), s = C7A_Z.s, x = C7A_Z.x, drop = 40 * s, hipY = GROUND - 150 * s + drop, px = x, py = hipY - 4 * s;
  const hop = c7a_bump(t, T.jump, 0.4) * 16 * s;
  const lean = c7a_k(t, [[T.t0, 0.05], [T.sag0, 0.05], [T.sag1, 0.17], [T.tremor, 0.17], [T.tremor + 0.35, 0.12], [T.jump, 0.12], [T.jump + 0.22, -0.1], [T.open + 0.3, -0.04], [T.lean, -0.04], [T.lean + 0.6, 0.2], [T.headUp, 0.2], [T.headUp + 0.4, 0.02]]);
  const tilt = c7a_k(t, [[T.t0, 0.06], [T.sag0, 0.06], [T.sag1, 0.34], [T.tremor, 0.34], [T.tremor + 0.3, 0.24], [T.jump, 0.24], [T.jump + 0.2, -0.08], [T.open + 0.3, 0.14], [T.v_hope, 0.18], [T.headUp, 0.18], [T.headUp + 0.35, -0.06]]) + c7a_bump(t, T.nod + 0.1, 0.6) * 0.12;
  const lookUp = c7a_k(t, [[T.t0, 0.15], [T.sag0, 0.15], [T.sag1, -0.4], [T.tremor, -0.4], [T.tremor + 0.2, -1], [T.headUp, -1], [T.headUp + 0.3, 0.25]]);
  const eyes = t > T.jump && t < T.jump + 0.6 ? 'big' : (t > T.sag1 - 0.5 && t < T.tremor - 0.15) ? 'closed' : t < T.sag0 ? 'half' : (t > T.flare && t < T.flare + 0.5) ? 'big' : 'open';
  const mouth = t > T.jump && t < T.jump + 0.55 ? 'O' : (t > T.sag0 + 0.1 && t < T.sag1 - 0.2) ? 'O' : t < T.tremor ? 'frown' : 'flat';
  const brow = t < T.jump ? c7a_frown(-0.5, true) : t < T.headUp ? c7a_frown(0.25, true) : c7a_frown(0.95 * ease((t - T.headUp) / 0.3), true);
  const a = -lean;                                                  // canvas angle of the lean (he faces left)
  const inv = p => c7a_rotP(p, px, py, -a);                          // a world target -> the unleaned figure's frame
  const lapR = [1290, 800], lapL = [1250, 808], kneeR = [1240, 806], kneeL = [1226, 812];
  const uR = clamp((t - T.lean) / 0.6), Rw = [lerp(lapR[0], kneeR[0], uR), lerp(lapR[1], kneeR[1], uR)], Lw = [lerp(lapL[0], kneeL[0], uR), lerp(lapL[1], kneeL[1], uR)];
  const rUp = clamp((t - T.raise0) / (T.raise1 - T.raise0));
  let R = c7a_arm(x, GROUND, s, 1, ...inv(Rw), drop); if (rUp > 0) R = [lerp(R[0], 0.15, ease(rUp)), lerp(R[1], -0.62, ease(rUp))];
  const L = c7a_arm(x, GROUND, s, -1, ...inv(Lw), drop);
  const g = c7a_bow(() => ZEUS({ t, x, y: GROUND - hop, s, flip: true, pose: 'sit', L, R, eyes, lookUp, brow, mouth, tilt, look: -0.3, dim: 0.04, acc: t > T.jump && t < T.jump + 0.6 ? '!' : null }), px, py - hop, a, mixHex('#efe9dc', '#0b0b14', 0.04), s);
  // the bolt: across his knees, rattling on "Once again", tip to the floor as he leans in, raised upright on "win", flaring on "gloriously"
  const rat = t > T.tremor && t < T.tremor + 0.5 ? Math.sin(twos(t) * 70) * 0.06 : 0;
  const rot = c7a_k(t, [[T.lean, -Math.PI / 2 + 0.1], [T.lean + 0.6, -2.36], [T.raise0, -2.36], [T.raise1, 0.12]]) + rat;
  let flare = lerp(0.14, 0.04, clamp((t - T.sag0) / 0.8)); const ds = t - T.only - 0.05; if (ds > 0 && ds < 0.5) flare = Math.floor(twos(t) * 12) % 2 ? 0.5 : 0.05;   // it sputters on "only", then dims as he sighs
  if (t > T.v_hope - 1) flare = 0.1;
  const du = t - T.flare; if (du > 0) flare = du < 0.12 ? lerp(0.1, 1, du / 0.12) : 1 - 0.2 * ease((du - 0.12) / 0.5);
  const [bx, by] = g.hands[1]; BOLT(t, bx, by + 2 * s, s * 1.15, rot, { flare });
  circ(bx, by, 17 * s); X.fillStyle = '#e8c09a'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade('#e8c09a', 0.55); X.stroke();   // the fist round the grip
  g.flare = flare; g.bolt = [bx, by]; return g;
}
// the five: each plays tired, then reacts to the face, listens, and shares a look on "win"
function c7a_sib(t, S) {
  const T = c7a_T(), s = 0.6, sit = !!S.sit, drop = sit ? 40 * s : 0, hipY = S.y - 150 * s + drop, shY = S.y - 290 * s + drop;
  let x = S.x, flip = true, look = -0.5, lookUp = -0.3, eyes = 'half', mouth = 'flat', brow = c7a_frown(-0.35, true), tilt = 0.12, L = 'rest', R = 'rest', hop = 0, acc = null, dim = 0.14;
  const arm = (side, tx, ty) => c7a_arm(x, S.y, s, side, tx, ty, drop);
  const lapL = arm(-1, x - 46 * s, hipY - 10 * s), lapR = arm(1, x - 4 * s, hipY - 12 * s);
  const st = { hera: 0, demeter: 0.08, hestia: 0.05, poseidon: 0.12, hades: 0.16 }[S.id], R0 = T.rise + 0.1 + st;   // they react to her rise, one after another
  const startled = t > R0 && t < R0 + 0.6, seen = t > R0, listen = t > T.young + st, hope = t > T.v_hope - 0.5;
  if (S.id === 'hera') { L = lapL; R = lapR; tilt = 0.16;
    if (t > T.sag0 + 0.2 && t < T.tremor + 0.2) { look = -1; lookUp = -0.5; eyes = 'open'; tilt = 0.06; brow = c7a_frown(-0.7, true); }   // she watches her brother sigh
    if (seen) { eyes = startled ? 'big' : 'open'; mouth = startled ? 'O' : 'flat'; lookUp = -1; tilt = 0.24; brow = 0;
      if (t < T.young + 0.2) R = poseAt(t, [[0, lapR], [R0, arm(1, x - 8 * s, shY + 52 * s)], [T.young, lapR]], 0.3); }   // a hand to her chest
    if (hope && t > T.look && t < T.b_up + 0.25) { flip = false; look = 0.8; lookUp = 0; mouth = 'smile'; tilt = 0.05; }   // she turns to Demeter
  }
  if (S.id === 'demeter') { R = lapR; L = arm(-1, x - 14 * s, shY - 22 * s); tilt = 0.04; dim = 0.16;   // chin in her hand
    if (t > T.sag1 - 0.4 && t < T.tremor) eyes = 'closed';
    if (t > T.tremor + 0.1) { eyes = 'open'; tilt = 0; lookUp = -0.6; }
    if (seen) { eyes = startled ? 'big' : 'open'; mouth = startled ? 'O' : 'flat'; lookUp = -1; tilt = 0.2; brow = 0; hop = c7a_bump(t, R0, 0.35) * 8 * s;
      L = poseAt(t, [[0, L], [R0, lapL]], 0.3); }
    if (hope && t > T.look && t < T.b_up + 0.25) { look = -1; lookUp = 0; mouth = 'smile'; tilt = 0.05 + 0.14 * c7a_bump(t, T.look + 0.25, 0.5); }   // she smiles back and nods
  }
  if (S.id === 'hestia') { const fire = [arm(-1, 1736, 704), arm(1, 1748, 716)]; L = fire[0]; R = fire[1]; dim = 0.06; look = -0.6; lookUp = -0.5; tilt = 0.1;   // warming her hands at the brazier
    if (seen) { eyes = startled ? 'big' : 'open'; mouth = startled ? 'O' : 'flat'; lookUp = -1; tilt = 0.22; brow = 0;
      L = poseAt(t, [[0, fire[0]], [R0, arm(-1, x - 20 * s, shY + 70 * s)]], 0.35); R = poseAt(t, [[0, fire[1]], [R0, arm(1, x - 2 * s, shY + 64 * s)]], 0.35); }
    if (hope && t > T.look) { mouth = 'smile'; tilt = 0.12 + 0.12 * c7a_bump(t, T.look + 0.1, 0.5); }
  }
  if (S.id === 'poseidon') { R = 'hips'; look = -1; lookUp = 0.05; eyes = 'open'; brow = c7a_frown(0.5, true); tilt = 0.02;   // he stares out at the far war
    if (seen) { eyes = startled ? 'big' : 'open'; lookUp = -0.9; tilt = 0.2; brow = 0; }
    if (hope) { R = 'rest'; tilt = 0.16 + 0.2 * c7a_bump(t, T.gods + 0.1, 0.55); brow = t > T.look ? c7a_frown(0.45, true) : 0; mouth = t > T.look ? 'smile' : 'flat'; }
  }
  if (S.id === 'hades') { tilt = 0.28; eyes = 'half'; brow = c7a_frown(0.3, true); dim = 0.18;   // head down
    if (seen) { eyes = startled ? 'big' : 'open'; tilt = 0.1; lookUp = -0.8; brow = 0; }
    if (hope && t > T.look) { tilt = 0; lookUp = -0.2; brow = c7a_frown(-0.5, true); }   // he lifts his head, a brow up
  }
  if (t > T.raise1 - 0.1) { flip = true; look = -0.4; lookUp = 0.7; eyes = t > T.flare && t < T.flare + 0.6 ? 'big' : 'open'; mouth = t > T.flare ? 'O' : 'flat'; tilt = -0.05; brow = 0; }   // they look up at the raised bolt
  return S.f({ t, x, y: S.y - hop, s, flip, pose: sit ? 'sit' : 'stand', L, R, eyes, mouth, brow, look, lookUp, tilt, dim, acc });
}
function c7a_hall(t, o = {}) {
  const T = c7a_T(), out = {};
  PLACES.olympus_hall(t, { night: C7A_N, slope: 1, rich: 1, ocean: 1, othrys: 1, eagles: 1, river: 1, glow: 0.2, mist: 0.45, far: c7a_far,
    back: () => { const fl = 1 + 0.06 * Math.sin(twos(t) * 11);   // the brazier's warm light on the steps and the floor
        const g = X.createRadialGradient(1700, 700, 20, 1700, 700, 560 * fl); g.addColorStop(0, 'rgba(255,170,80,.30)'); g.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = g; X.fillRect(1100, 140, 1200, 1100);
        c7a_ripples(t); c7a_ghost(t); c7a_gaia(t); },
    cast: () => { for (const S of C7A_SIBS) out[S.id] = c7a_sib(t, S); out.zeus = c7a_zeus(t); },
    front: () => { const z = out.zeus; if (z && z.flare > 0.3) { const a = (z.flare - 0.3) / 0.7, g = X.createRadialGradient(z.bolt[0], z.bolt[1] - 60, 10, z.bolt[0], z.bolt[1] - 60, 420);   // the bolt's light on the five
        g.addColorStop(0, `rgba(255,246,190,${0.45 * a})`); g.addColorStop(1, 'rgba(255,246,190,0)'); X.fillStyle = g; X.fillRect(z.bolt[0] - 420, z.bolt[1] - 480, 840, 840); } } });
  return out;
}

// ---------- 2b. the earth in section: Olympus on top, the layers, the cave at the world's dark rim ----------
// Fix round 1 (30 Nov, coordinator): the cave is THE SAME cave as c7_free's [down]: PLACES.deep_cells with c7_free's options (warm
// brown rock, buttresses, light shafts, no bars, no hanging chains) and c7_free's stair in the right wall, drawn as a room inside a
// hollow of the section (room (0, 0) at C7A_RX, C7A_RY, scale 1: the room's 1920 x 1080 is the section's 1920 x 1080 there). The
// giants are c7_free's (c7f_hh, typeof-guarded with the fallback copy below): Gyes x 450, Briareos 780, Cottus 1110 (room x), all
// facing right, s 1.5 on the floor line 930, kneeling, the fans folded up, cuffs to floor rings and two chain bands across the chest.
const C7A_RIM = 140, C7A_SURF = 640, C7A_BOT = 2900;              // the rim of the world (x), the land's surface, the slab's underside
const C7A_RX = 200, C7A_RY = 1540;                                  // where c7_free's deep_cells room sits in the section
const C7A_DG = 930, C7A_DS = 1.5, C7A_DX = [1110, 780, 450];         // c7_free's floor line, size and x (Cottus, Briareos, Gyes), room coords
const C7A_HOLLOW = [[-70, 40], [60, -40], [420, -62], [900, -70], [1400, -60], [1800, -44], [1990, 30], [2010, 520], [1996, 1090], [1700, 1142], [960, 1150], [200, 1140], [-60, 1094], [-84, 560]];   // the cave's outline (room coords)
const C7A_MTN = [[480, C7A_SURF], [760, 540], [960, 420], [1050, 360], [1500, 360], [1600, 420], [1830, 560], [2150, C7A_SURF]];
function c7a_rimX(y) { return C7A_RIM + Math.sin(y * 0.013) * 18 + Math.sin(y * 0.041 + 2) * 9; }
function c7a_slab() { X.beginPath(); X.moveTo(c7a_rimX(C7A_SURF), C7A_SURF); for (let y = C7A_SURF; y <= C7A_BOT; y += 40) X.lineTo(c7a_rimX(y), y); X.lineTo(c7a_rimX(C7A_BOT) + 60, C7A_BOT + 40);
  for (let x = C7A_RIM + 200; x <= 6200; x += 160) X.lineTo(x, C7A_BOT + 20 + 40 * rnd(x)); X.lineTo(6200, C7A_SURF); X.closePath(); }
// c7_free's kit when it is loaded, the copy otherwise (same drawing)
const c7a_HH = (t, st) => (typeof c7f_hh === 'function' ? c7f_hh : c7a_fhh)(t, st);
const c7a_Chain = (...a) => (typeof c7f_chain === 'function' ? c7f_chain : c7a_fchain)(...a);
const c7a_Cuff = (...a) => (typeof c7f_cuff === 'function' ? c7f_cuff : c7a_fcuff)(...a);
const c7a_Ring = (...a) => (typeof c7f_ring === 'function' ? c7f_ring : c7a_fring)(...a);
function c7a_Path(pts, s, rust) { for (let k = 0; k + 1 < pts.length; k++) c7a_Chain(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], s, 0, rust); }
// the chains on a kneeling giant, as c7_free's c7f_chainsOn before the strike: cuffs on the front wrists chained to a floor ring, two
// diagonal bands of chain across the chest with a lock (Cottus's lock chained down to a second ring). o.pop 0..1: the bands wrap out
// from the lock and the cuffs snap on (the memory); o.taut 0..1: the chains pulled straight; k = s / 1.5 (c7_free's sizes at s 1.5)
function c7a_chainsOn(g, i, x, G, s, o = {}) {
  const k = s / 1.5, pop = o.pop ?? 1, pp = Math.min(spring(pop * 0.9), 1.15), sag = 14 * k * (1 - (o.taut || 0)), cuffR = [x + 122 * s, G + 16 * k], chestR = [x + 84 * s, G + 40 * k];
  c7a_Ring(cuffR[0], cuffR[1], k);
  if (pop > 0.02) g.hands.forEach((h, n) => { const w = g.wrists[n], a = Math.atan2(h[1] - w[1], h[0] - w[0]) + Math.PI / 2, cx = lerp(w[0], h[0], 0.72), cy = lerp(w[1], h[1], 0.72);
    X.save(); X.translate(cx, cy); X.scale(pp, pp); c7a_Cuff(0, 0, a, s * 0.8); X.restore();
    c7a_Chain(lerp(cuffR[0], cx, pop), lerp(cuffR[1], cy + 6 * k, pop), cuffR[0] + (n ? 8 : -8) * k, cuffR[1] - 8 * k, 0.9 * k, sag, 0.35); });
  const S = g.S, H = g.H, nf = g.nf, dd = g.d, at = (q, a, b) => [q[0] + dd[0] * a + nf[0] * b, q[1] + dd[1] * a + nf[1] * b], hw = 62 * s, mv = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
  const b1 = [at(S, -14 * s, -hw * 0.9), at(mv(S, H, 0.45), 0, hw * 1.02), at(H, 30 * s, hw * 0.9)], b2 = [at(S, -30 * s, hw * 0.95), at(mv(S, H, 0.55), 0, -hw * 0.6), at(H, 26 * s, -hw)];
  if (pop <= 0.02) return;
  const lock = b1[1], u = easeOut(clamp(pop)), wrap = p => mv(lock, p, u);
  c7a_Path(b1.map(wrap), 0.95 * k, 0.3); c7a_Path(b2.map(wrap), 0.95 * k, 0.3);
  X.save(); X.translate(lock[0], lock[1]); X.scale(pp * k, pp * k); rr(-12, -14, 24, 28, 5); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#18161c'; X.stroke(); X.restore();
  if (i === 0) { const tail = [x + 120 * s / 1.5, G]; c7a_Chain(lock[0], lock[1] + 12 * k, lerp(lock[0], tail[0], pop), lerp(lock[1], tail[1], pop), 0.95 * k, 30 * k * (1 - (o.taut || 0)), 0.3);
    if (pop > 0.9) { c7a_Chain(tail[0], tail[1], chestR[0], chestR[1] - 6 * k, 0.95 * k, 8 * k, 0.3); c7a_Ring(chestR[0], chestR[1], 0.9 * k); } }
}
// the faces: c7_free's sad start (heads hanging, eyes half and shut) and this scene's acting
const c7a_crowdSad = (i, dy = 6, shut = 0.45) => h => ({ eyes: rnd(h * 3 + i) < shut ? 'closed' : 'half', lx: (rnd(h + i * 5) - 0.5) * 0.6, ly: 0.8, brow: 'worry', mouth: 'frown', dy });
// a giant in the cave now at t ('cave' = below, 'since' = jealous after the wipe, 'grief' = edge): c7_free's kneeling state + acting
function c7a_caveSt(t, i, where) {
  const T = c7a_T(), d = i * 0.07, x = C7A_DX[i], s = C7A_DS, G = C7A_DG;
  const st = { i, x, G, s, f: 1, up: 0, lean: 0.34, tilt: 0.34, dim: 0.4, moss: 1, bound: 1, open: () => 0, main: { eyes: 'half', lx: 0.1, ly: 0.7, brow: 'worry', mouth: 'frown' }, crowd: c7a_crowdSad(i), taut: 0 };
  if (where === 'cave') {
    const flex = c7a_bump(t, T.flex + d, 0.45), strain = c7a_k(t, [[T.strain + d, 0], [T.taut + d, 1], [T.sag + d, 1], [T.sag + d + 0.35, 0]]);
    const awake = t > T.flex + d && t < T.sag + d + 0.25;
    st.open = j => clamp(0.16 * flex + 0.1 * strain - j * 0.01);                                        // the folded fans twitch, then strain
    st.lean = lerp(0.34, 0.06, strain); st.tilt = lerp(awake ? 0.12 : 0.34, -0.12, strain); st.taut = strain;
    const hx = x + 30 * s, hy = G - 100 * s; if (strain > 0.01) { st.L = [lerp(x + 14 * s, hx - 34 * s, strain), lerp(G - 86 * s, hy - 26 * s, strain)]; st.R = [lerp(x + 52 * s, hx + 20 * s, strain), lerp(G - 70 * s, hy, strain)]; }   // the wrists pulled up against the cuffs
    st.main = strain > 0.3 ? { eyes: 'squint', lx: 0.3, ly: -0.6, brow: 'frown', mouth: 'ahh' } : awake ? { eyes: 'open', lx: 0.4, ly: -0.4, brow: 'worry', mouth: 'flat' } : st.main;
    if (strain > 0.3) st.crowd = h => ({ eyes: h % 2 ? 'squint' : 'closed', lx: 0.3, ly: -0.5, brow: 'frown', mouth: h % 3 ? 'frown' : 'ahh', dy: 0 });
    else if (awake) st.crowd = h => ({ eyes: 'open', lx: (rnd(h + i) - 0.5) * 0.8, ly: -0.3, brow: 'worry', mouth: 'flat' });
  }
  if (where === 'since') { st.dim = 0.36;
    if (i === 1) { const lift = c7a_k(t, [[T.lift0, 0], [T.lift1, 1], [T.drop, 1], [T.drop + 0.14, 0]]);          // Briareos lifts a chained wrist and lets it fall
      if (lift > 0.01) { st.R = [lerp(x + 52 * s, x + 96 * s, lift), lerp(G - 70 * s, G - 250 * s, lift)]; st.tilt = lerp(0.34, 0.1, lift); st.taut = lift;
        st.main = { eyes: 'open', lx: 0.6, ly: -0.5, brow: 'worry', mouth: 'flat' }; } }
    if (i === 0 && t > T.drop) { st.tilt = 0.2; st.main = { eyes: 'open', lx: -0.9, ly: 0.1, brow: 'worry', mouth: 'flat' }; }   // Cottus looks over as the wrist falls
  }
  if (where === 'grief') { const sk = c7a_k(t, [[T.bitter, 0], [T.bitter + 0.55, 1]]);                       // the heads sink, eyes shut
    st.lean = lerp(0.34, 0.5, sk); st.tilt = lerp(0.34, 0.56, sk); st.dim = i === 1 ? 0.3 : 0.42;
    st.main = { eyes: t > T.bitter + 0.1 ? 'closed' : 'half', lx: 0.1, ly: 0.9, brow: 'worry', mouth: 'frown' }; st.crowd = c7a_crowdSad(i, 6 + 12 * sk, t > T.bitter + 0.15 ? 1 : 0.45); }
  return st;
}
// a tear running down from the near eye of a c7f_hh main head (f = +1)
function c7a_tear(t, g, t0) { const d = t - t0; if (d < 0) return; const r = g.R, ex = g.head[0] + 0.16 * r + 0.33 * r + 0.013 * r, ey = g.head[1] + 0.04 * r + 0.09 * r, y = ey + 0.18 * r + Math.min(d, 1.2) * 0.5 * r;
  line(ex, ey + 0.12 * r, ex, y - 0.06 * r, 0.05 * r, 'rgba(170,210,240,.6)'); ell(ex, y, 0.06 * r, 0.085 * r); X.fillStyle = 'rgba(190,225,250,.95)'; X.fill(); }
// c7_free's stair in the cave's right wall (the ramp, the steps, the dark tunnel mouth; nobody coming yet, so no torch-glow)
function c7a_stair(t) {
  const b = [1888, 486], c = [1492, 944], tt = twos(t);
  X.fillStyle = '#1a120c'; P([[1850, 486], [1868, 330], [1912, 286], [1964, 280], [2010, 300], [2030, 486]]); X.fill();
  X.fillStyle = '#3a2c22'; P([[b[0] - 20, b[1]], [c[0] - 26, c[1] + 2], [c[0] + 30, C7A_DG + 50], [2100, C7A_DG + 50], [2100, b[1]]]); X.fill(); X.lineWidth = 5; X.strokeStyle = '#1a120c'; X.stroke();
  X.fillStyle = '#2c2119'; P([[c[0] - 26, c[1] + 2], [c[0] + 30, C7A_DG + 50], [c[0] + 160, C7A_DG + 50], [b[0] + 90, b[1] + 60]]); X.fill();
  for (let k = 0; k <= 14; k++) { const u = k / 14, x = lerp(b[0], c[0], u), y = lerp(b[1], c[1], u); line(x - 28, y + 2, x + 30, y + 2, 5, '#5a4636'); line(x + 30, y + 2, x + 30, y + 30, 4, '#1e160f'); }
  for (let k = 0; k < 6; k++) { const ph = (tt * 0.5 + rnd(k * 3.3)) % 1, u = rnd(k * 1.7); circ(lerp(b[0], c[0], u) + 40, lerp(b[1], c[1], u) + ph * 70, 2.2); X.fillStyle = `rgba(200,180,150,${0.5 * (1 - ph)})`; X.fill(); }
}
// the cave: c7_free's deep_cells room drawn in its hollow (the camera handed to the room so its parallax matches c7_free's)
function c7a_cave(t, where, o = {}) {
  const T = c7a_T(), out = [], cam = { cx: CAM.cx, cy: CAM.cy };
  X.save(); X.translate(C7A_RX, C7A_RY); P(C7A_HOLLOW); X.clip();
  CAM.cx = cam.cx - C7A_RX; CAM.cy = cam.cy - C7A_RY;
  PLACES.deep_cells(t, { warm: 1, sides: 1, bars: 0, chains: 0, light: 0.12, grit: 0.25 + (o.grit || 0), veinA: 0.2,
    back: () => { c7a_stair(t); for (const i of [1, 2]) c7a_Ring(C7A_DX[i] + 122 * C7A_DS, C7A_DG + 16, 1); },
    cast: () => { for (const i of [2, 1, 0]) { const st = c7a_caveSt(t, i, where); out[i] = c7a_HH(t, st); out[i].taut = st.taut; }
      for (const i of [2, 1, 0]) c7a_chainsOn(out[i], i, C7A_DX[i], C7A_DG, C7A_DS, { taut: out[i].taut });
      if (where === 'grief' && t > T.bitter + 0.15) c7a_tear(t, out[1], T.bitter + 0.15); } });
  CAM.cx = cam.cx; CAM.cy = cam.cy; X.restore();
  X.save(); X.translate(C7A_RX, C7A_RY); P(C7A_HOLLOW); X.lineWidth = 10; X.strokeStyle = '#1a120c'; X.stroke(); X.restore();   // the hollow's rock edge
  return out;
}
function c7a_under(t, o = {}) {
  const tt = twos(t), where = o.where || 'cave';
  X.fillStyle = '#04040a'; X.fillRect(-9000, -6000, 22000, 16000);                                                // the black beyond the world
  for (let i = 0; i < 260; i++) { const x = -6000 + rnd(i * 1.7) * 6100, y = -3000 + rnd(i * 2.3) * 9000; if (x > C7A_RIM - 30 && y < C7A_BOT + 60) continue;
    circ(x, y, 2 + 3 * rnd(i * 3)); X.fillStyle = `rgba(200,210,255,${0.2 + 0.45 * Math.abs(Math.sin(tt * 0.9 + i))})`; X.fill(); }
  const sg = X.createLinearGradient(0, -2200, 0, C7A_SURF); sg.addColorStop(0, '#0e1430'); sg.addColorStop(0.7, '#323862'); sg.addColorStop(1, '#8a6a70'); X.fillStyle = sg;   // the dusk sky over the land
  X.fillRect(C7A_RIM, -6000, 8000, 6000 + C7A_SURF);
  for (let i = 0; i < 120; i++) { const x = C7A_RIM + rnd(i * 4.1) * 6000, y = -2400 + rnd(i * 5.3) * 2700; circ(x, y, 2 + 2 * rnd(i)); X.fillStyle = `rgba(255,250,225,${0.3 + 0.5 * Math.abs(Math.sin(tt * 1.2 + i))})`; X.fill(); }
  X.fillStyle = '#3e4a5a'; X.beginPath(); X.moveTo(C7A_RIM, C7A_SURF); for (let x = C7A_RIM; x <= 6200; x += 60) X.lineTo(x, C7A_SURF - 40 - 50 * Math.abs(Math.sin(x * 0.0021 + 1))); X.lineTo(6200, C7A_SURF); X.fill();   // far hills
  for (let k = 0; k < 4; k++) { const sx = 2800 + k * 520; for (let j = 0; j < 7; j++) { const ph = (t * 0.07 + j / 7 + rnd(k)) % 1; circ(sx + ph * 120, C7A_SURF - 60 - ph * 380, 24 + ph * 60); X.fillStyle = `rgba(40,36,44,${0.55 * (1 - ph)})`; X.fill(); }   // the war smoke far off on the land
    circ(sx, C7A_SURF - 56, 18); X.fillStyle = 'rgba(255,140,60,.8)'; X.fill(); }
  // Olympus in section: pale rock under the hall, clouds round its waist
  P(C7A_MTN); X.fillStyle = '#8a8c9c'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#5a5c6c'; X.stroke();
  X.save(); P(C7A_MTN); X.clip(); for (let k = 0; k < 6; k++) line(500, 420 + k * 40, 2100, 400 + k * 44, 3, 'rgba(70,72,90,.35)'); X.restore();
  X.fillStyle = 'rgba(200,200,220,.8)'; for (let i = 0; i < 7; i++) { const cx = ((i * 520 + t * 18) % 3600) - 400; ell(cx, 560 + 18 * Math.sin(i), 230, 34); X.fill(); }
  // the slab of the earth: soil and rock in layers down to the dark, the ragged rim on the left
  X.save(); c7a_slab(); X.clip();
  const bands = [[C7A_SURF, '#6a5038'], [900, '#5c4430'], [1280, '#4c3828'], [1700, '#3c2c22'], [2000, '#2a201a'], [2500, '#1e1814']];
  bands.forEach(([y, c], k) => { X.fillStyle = c; X.beginPath(); X.moveTo(-200, y); for (let x = -200; x <= 6200; x += 80) X.lineTo(x, y + Math.sin(x * 0.004 + k) * 18); X.lineTo(6200, 4000); X.lineTo(-200, 4000); X.fill(); });
  for (let i = 0; i < 110; i++) { const x = C7A_RIM + 40 + rnd(i * 2.9) * 5800, y = C7A_SURF + 80 + rnd(i * 3.7) * 2100; if (y > C7A_RY - 120 && x < C7A_RX + 2120) continue; ell(x, y, 16 + 22 * rnd(i), 8 + 10 * rnd(i * 2)); X.fillStyle = 'rgba(20,14,10,.35)'; X.fill(); }   // stones
  X.strokeStyle = '#3a2a1a'; X.lineWidth = 5; for (let i = 0; i < 24; i++) { const x = C7A_RIM + 120 + rnd(i * 5.1) * 5600; if (x > 460 && x < 2170) continue; const sw = Math.sin(tt * 0.8 + i) * 4; X.beginPath(); X.moveTo(x, C7A_SURF); X.quadraticCurveTo(x + 30 * Math.sin(i) + sw, C7A_SURF + 90, x - 20 + sw, C7A_SURF + 150 + 80 * rnd(i)); X.stroke(); }   // roots
  for (let i = 0; i < 12; i++) { const x = 100 + rnd(i * 3.3) * 2300, y = 1780 + rnd(i * 7.7) * 1000, p = 0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i));   // faint glowing veins in the rock
    X.strokeStyle = `rgba(255,150,70,${0.35 * p})`; X.lineWidth = 5; X.beginPath(); X.moveTo(x, y); for (let k = 1; k < 5; k++) X.lineTo(x + k * 44, y + Math.sin(i + k * 2) * 30); X.stroke(); }
  X.fillStyle = '#3e5a2a'; X.fillRect(-200, C7A_SURF - 4, 6400, 14);                                             // the turf line
  X.restore();
  X.save(); X.strokeStyle = '#2a201a'; X.lineWidth = 6; c7a_slab(); X.stroke(); X.restore();
  // the hall on the summit, small, at dusk: floor slab, columns, the throne steps, the brazier, Zeus seated; Gaia's face a green glow in the floor
  X.fillStyle = '#9a96a0'; X.fillRect(1040, 344, 480, 18); X.fillStyle = '#7a7684'; for (const x of [1080, 1190, 1330, 1460]) X.fillRect(x - 9, 200, 18, 146); X.fillRect(1030, 192, 500, 12);
  X.fillStyle = '#6a6070'; X.fillRect(1380, 332, 120, 12); X.fillRect(1395, 320, 90, 12); X.fillStyle = '#8a7a3a'; rr(1418, 270, 44, 50, 6); X.fill();
  circ(1480, 308, 7 + Math.sin(tt * 11)); X.fillStyle = '#ffb04a'; X.fill();
  { const gl = X.createRadialGradient(1300, 352, 2, 1300, 352, 70); gl.addColorStop(0, 'rgba(170,220,140,.8)'); gl.addColorStop(1, 'rgba(170,220,140,0)'); X.fillStyle = gl; X.fillRect(1220, 300, 160, 110); }
  ZEUS({ t, x: 1352, y: 344, s: 0.14, flip: true, pose: 'sit', L: [0.62, 0.74], R: [-0.62, 0.66], eyes: 'open', lookUp: -1, tilt: 0.25 });
  // Gaia's seam: a thin green light running down through the rock from her face to the cave's roof (drawn as far as o.seam)
  const seam = o.seam ?? 1, roofY = C7A_RY - 66; if (seam > 0) { X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
    const pts = []; for (let k = 0; k <= 30; k++) { const u = k / 30; pts.push([lerp(1300, 1160, u) + (k % 2 ? 1 : -1) * 14 * rnd(k * 3) + Math.sin(u * 7) * 60 * (1 - u), lerp(362, roofY, u)]); }
    const n = Math.max(1, Math.floor(seam * 30)); X.strokeStyle = `rgba(170,220,140,${0.25 + 0.1 * Math.sin(t * 3)})`; X.lineWidth = 16; X.beginPath(); pts.slice(0, n + 1).forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke();
    X.strokeStyle = 'rgba(210,245,180,.8)'; X.lineWidth = 4; X.stroke(); X.restore(); }
  // the cave at the rim: c7_free's deep cells
  return c7a_cave(t, where, o);
}
// the section's own camera (it shows past the 1920x1080 plate): zoom z on world (cx, cy)
function c7a_ucam(z, cx, cy, sx = 0, sy = 0) { Object.assign(CAM, { z, cx, cy }); SHADOW_K = z; X.setTransform(z, 0, 0, z, W / 2 - z * cx + sx + OFFX, H / 2 - z * cy + sy); }
function c7a_upath(t, keys, sx = 0, sy = 0, log = false) {        // keys [t, z, cx, cy]; log: zoom eased in log space (a long push)
  if (!log) { const [z, cx, cy] = camKeys(t, keys); c7a_ucam(z, cx, cy, sx, sy); return; }
  const k2 = keys.map(k => [k[0], Math.log(k[1]), k[2], k[3]]), [lz, cx, cy] = camKeys(t, k2); c7a_ucam(Math.exp(lz), cx, cy, sx, sy);
}

// ---------- 2c. the memory: Gaia's night hills long ago; the starry hand presses them down, the cuffs close (no scar yet) ----------
// the giants in the memory: c7_free's figures in its order (Gyes left, Briareos, Cottus right), facing right; standing with the fan
// spread and the front arms up against the sky, then pressed to their knees: the fans fold up, the cuffs snap on and the two chain
// bands wrap the chest (the look they still wear in the cave); on "size" they heave against them
const C7A_MX = [1350, 1000, 650], C7A_MS = 1.0, C7A_MY = GROUND + 50;   // Cottus, Briareos, Gyes
function c7a_memSky(t) { const T = c7a_T();
  return { world: true, x: 1000, y: 200, s: 1.0, scar: 0, eyes: t > T.narrow ? 'half' : 'open', brow: c7a_k(t, [[T.v_bind, -0.5], [T.narrow, -0.5], [T.narrow + 0.3, -1]]), mouth: 'frown',
    lookDown: 1, look: c7a_k(t, [[T.pull0, 0], [T.pull0 + 0.3, -0.7], [T.heave, -0.7], [T.heave + 0.35, 0.7], [T.heave + 0.9, 0.7], [T.heave + 1.2, 0]]) }; }
function c7a_memState(t, i) {
  const T = c7a_T(), d = i * 0.04, pr = T.press + d, pressed = t > pr, x = C7A_MX[i], s = C7A_MS, G = C7A_MY;
  const down = ease((t - pr) / 0.16), heave = c7a_k(t, [[T.heave + d, 0], [T.heave + d + 0.3, 1]]), pop = clamp((t - pr - 0.04) / 0.18);
  const st = { i, x, G, s, f: 1, up: 1 - down, lean: pressed ? lerp(lerp(0.05, 0.3, down), 0.08, heave) : -0.04, tilt: !pressed ? -0.14 : c7a_k(t, [[pr, 0.05], [pr + 0.4, 0.32], [T.heave + d, 0.32], [T.heave + d + 0.3, -0.08]]),
    dim: 0.1, moss: 0, open: j => clamp((0.62 - j * 0.02) * (1 - down) + 0.1 * heave - 0.008 * j), pop, taut: heave };
  if (down < 0.98) { const u = 1 - down; st.L = [lerp(x + 14 * s, x - 70 * s, u), lerp(G - 86 * s, G - 410 * s, u)]; st.R = [lerp(x + 52 * s, x + 90 * s, u), lerp(G - 70 * s, G - 400 * s, u)]; }   // arms up against the sky
  else if (heave > 0.01) { st.L = [lerp(x + 14 * s, x - 6 * s, heave), lerp(G - 86 * s, G - 128 * s, heave)]; st.R = [lerp(x + 52 * s, x + 64 * s, heave), lerp(G - 70 * s, G - 116 * s, heave)]; }   // heaving against the cuffs
  st.main = !pressed ? { eyes: 'open', lx: 0.1, ly: -0.8, brow: 'frown', mouth: 'flat' }
    : t < pr + 0.5 ? { eyes: 'big', lx: 0.2, ly: -0.6, brow: 'worry', mouth: 'O' }
    : heave > 0.4 ? { eyes: 'squint', lx: 0.2, ly: -0.7, brow: 'frown', mouth: 'ahh' } : { eyes: 'closed', lx: 0, ly: 0.6, brow: 'worry', mouth: 'frown' };
  st.crowd = h => !pressed ? { eyes: 'open', lx: (rnd(h + i) - 0.5) * 0.6, ly: -0.8, brow: h % 2 ? 'frown' : 'flat', mouth: 'flat' }
    : t < pr + 0.5 ? { eyes: 'big', lx: (rnd(h * 3 + i) - 0.5), ly: -0.5, brow: 'worry', mouth: h % 2 ? 'O' : 'frown' }
    : heave > 0.4 ? { eyes: h % 2 ? 'squint' : 'open', lx: 0.2, ly: -0.6, brow: 'frown', mouth: h % 3 ? 'frown' : 'ahh' } : c7a_crowdSad(i)(h);
  return st;
}
const c7a_top = g => Math.min(g.head[1] - g.R, ...g.heads.map(h => h[1] - h[2]));
function c7a_handArm(t, x, y, s, press) {                         // the hand of stars with its forearm reaching down out of the sky (as c8_gulf), no scar
  X.save(); X.beginPath(); X.rect(x - 200 * s, y - 4000, 400 * s, 4000); X.roundRect(x - 70 * s, y - 330 * s, 140 * s, 260 * s, 60 * s); X.clip('evenodd');
  X.fillStyle = 'rgba(80,100,180,.55)'; X.fillRect(x - 70 * s, y - 4000, 140 * s, 4000 - 330 * s + 120 * s);
  const tt = twos(t); for (let i = 0; i < 26; i++) { circ(x + (rnd(i * 1.7) - 0.5) * 120 * s, y - 330 * s - rnd(i * 2.3) * 1400, (2 + 2 * rnd(i * 5)) * s); X.fillStyle = `rgba(255,250,225,${0.5 + 0.5 * Math.abs(Math.sin(tt * 1.6 + i))})`; X.fill(); }
  X.restore(); SKY_HAND(t, x, y, s, { press });
}
function c7a_memPlace(t) {
  const T = c7a_T(), g = [];
  PLACES.earth_night(t, { sky: 'near', skyFace: c7a_memSky(t), gaia: { eyes: t > T.press && t < T.press + 0.6 ? 'closed' : 'half', mouth: 'frown', look: 0.8, brow: 0.7 },
    cast: () => { const sts = []; for (const i of [2, 1, 0]) { sts[i] = c7a_memState(t, i); g[i] = c7a_HH(t, sts[i]); }
      for (const i of [2, 1, 0]) c7a_chainsOn(g[i], i, C7A_MX[i], C7A_MY, C7A_MS, { pop: sts[i].pop, taut: sts[i].taut }); },
    front: () => { const d = t - T.press; if (d > 0 && d < 0.8) C7A_MX.forEach(x => { X.fillStyle = `rgba(110,110,130,${0.5 * (1 - d / 0.8)})`; ell(x, C7A_MY + 6 - d * 40, 140 + d * 240, 26 + d * 40); X.fill(); });   // the dust as they slam down
      const mid = g[1]; if (mid && t > T.hand0 && t < T.handUp + 0.5) { const hs = 1.15, press = ease((t - T.press) / 0.16), top = c7a_top(mid) - 6;   // the hand of stars: down, presses on Briareos, lifts away
        let y = t < T.press ? lerp(-700, top - 90 * hs, easeIn(clamp((t - T.hand0) / (T.press - T.hand0)))) : top - 90 * hs + 40 * press * hs;
        y -= easeIn(clamp((t - T.handUp) / 0.45)) * 1200; c7a_handArm(t, mid.head[0] + 6, y, hs, press * (1 - clamp((t - T.handUp) / 0.2))); } } });
  return g;
}
function c7a_memLook(t, t0) {                                      // the night-blue memory look: tint, vignette, a pale rim; a bloom as it opens
  screen(); X.fillStyle = 'rgba(110,140,230,.16)'; X.fillRect(0, 0, 1920, 1080);
  const vg = X.createRadialGradient(960, 540, 420, 960, 540, 1150); vg.addColorStop(0, 'rgba(8,10,30,0)'); vg.addColorStop(1, 'rgba(8,10,30,.7)'); X.fillStyle = vg; X.fillRect(0, 0, 1920, 1080);
  X.save(); X.strokeStyle = 'rgba(210,225,255,.4)'; X.lineWidth = 10; rr(30, 30, 1860, 1020, 50); X.stroke(); X.restore();
  const d = t - t0; if (d >= 0 && d < 0.35) { X.fillStyle = `rgba(215,228,255,${0.55 * (1 - d / 0.35)})`; X.fillRect(0, 0, 1920, 1080); }
}

// ---- fallback copies of c7_free's Hundred-Hander kit (c7f_hh, chains, cuffs, rings), used only when scenes/c7_free.js is not loaded ----
const c7a_fmv = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
function c7a_fglow(x, y, r, col, a) { if (a <= 0.005) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
const C7A_FSK = ['#b09470', '#9a7060', '#8a948a'], C7A_FTU = ['#7a6442', '#6a4232', '#4c5a52'], C7A_FHAIR = '#4a4038';   // cast.js HUNDRED tints: Cottus, Briareos, Gyes
const c7a_ftone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', clamp(dim)) : c);
// an open hand (c2_hundred's c2hh_handAt when loaded; this copy otherwise): palm, four spread fingers, the thumb out, one dark outline
function c7a_fhandCopy(x, y, a, s, col, u, k) {
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
const c7a_fhex = c => { if (c[0] === '#') return c; const m = c.match(/\d+/g).map(Number); return '#' + m.slice(0, 3).map(v => clamp(v, 0, 255).toString(16).padStart(2, '0')).join(''); };   // shade() returns rgb(); the hand and limb shade their colour again
function c7a_fhand(x, y, a, s, col, u, k) { col = c7a_fhex(col); (typeof c2hh_handAt === 'function' ? c2hh_handAt : c7a_fhandCopy)(x, y, a, s, col, u, k); }
// a thick bare limb with one outline (shoulder -> elbow -> wrist) and an open hand at its end; returns the wrist
function c7a_flimb(sx, sy, ex, ey, hx, hy, s, sk, k, o = {}) {
  sk = c7a_fhex(sk); const ol = shade(sk, 0.5); X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 32 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  X.strokeStyle = sk; X.lineWidth = 25 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke(); X.lineWidth = 22 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  circ(ex, ey, 12.5 * s); X.fillStyle = sk; X.fill();
  if (!o.noHand) c7a_fhand(hx, hy, o.a ?? Math.atan2(hy - ey, hx - ex), s * (o.hs || 1.25), mixHex(sk, '#ffffff', 0.05), o.u ?? 0.6, k);
}
// two-bone arm from a shoulder to a target (bone L each half), elbow bent to the side `bend` (+1 / -1)
function c7a_fik(sx, sy, tx, ty, L, bend) {
  const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy) || 1; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const m = Math.min(dd, L * 0.98) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / dd, ny = dx / dd;
  return { e: [(sx + tx) / 2 + bend * nx * h, (sy + ty) / 2 + bend * ny * h], h: [tx, ty] };
}
// a face on a head of radius r (main head or one of the crowd): st = { eyes 'open'|'half'|'big'|'closed'|'squint'|'flat', lx, ly (-1..1),
// brow 'worry'|'frown'|'flat'|'up'|'one'|null, mouth 'flat'|'smile'|'grin'|'frown'|'O'|'yell'|'ahh', bright 0..1 (eye shine), blush 0..1 }
function c7a_fface(cx, cy, r, f, st, sk) {
  const ox = (st.lx || 0) * 0.13 * r, oy = (st.ly || 0) * 0.1 * r, e = st.eyes || 'open', ew = 0.11 * r;
  for (const k of [-1, 1]) {
    const ex = cx + f * 0.16 * r + k * 0.33 * r + ox, ey = cy + 0.04 * r + oy;
    if (e === 'closed') { X.beginPath(); X.arc(ex, ey - 0.03 * r, 0.12 * r, 0.3, Math.PI - 0.3); X.lineWidth = 0.07 * r; X.strokeStyle = DARK; X.stroke(); }
    else if (e === 'squint') { line(ex - 0.13 * r, ey - 0.04 * r * k * f, ex + 0.13 * r, ey + 0.02 * r, 0.07 * r, DARK); }
    else {
      const h = e === 'big' ? 0.2 * r : e === 'half' || e === 'flat' ? 0.09 * r : 0.155 * r;
      if (e === 'big') { ell(ex, ey, ew * 1.35, h * 1.05); X.fillStyle = '#fbf6e8'; X.fill(); X.lineWidth = 0.04 * r; X.strokeStyle = DARK; X.stroke(); ell(ex + ox * 0.3, ey + oy * 0.3, ew * 0.8, h * 0.62); X.fillStyle = DARK; X.fill(); }
      else { ell(ex, ey + (e === 'half' || e === 'flat' ? 0.03 * r : 0), ew, h); X.fillStyle = DARK; X.fill(); }
      if (e === 'half' || e === 'flat') line(ex - 0.16 * r, ey - 0.03 * r, ex + 0.16 * r, ey - 0.03 * r, 0.075 * r, shade(sk, 0.45));   // the heavy lid
      if ((st.bright || 0) > 0.05 && e !== 'flat') { circ(ex + 0.04 * r, ey - 0.05 * r, 0.045 * r * (0.6 + 0.6 * st.bright)); X.fillStyle = `rgba(255,255,255,${0.95 * st.bright})`; X.fill(); }
    }
    const b = st.brow; if (b) { const by = ey - 0.3 * r, ix = ex - k * 0.11 * r, ox2 = ex + k * 0.15 * r;   // ix = the inner end (toward the nose)
      let iy = by, oy2 = by;
      if (b === 'worry') { iy -= 0.08 * r; oy2 += 0.03 * r; } else if (b === 'frown') { iy += 0.07 * r; oy2 -= 0.04 * r; } else if (b === 'up') { iy -= 0.08 * r; oy2 -= 0.08 * r; }
      else if (b === 'one' && k === 1) { iy -= 0.12 * r; oy2 -= 0.1 * r; }
      line(ix, iy, ox2, oy2, 0.065 * r, shade(C7A_FHAIR, 0.8)); }
    if ((st.blush || 0) > 0.05) { circ(ex - k * 0.02 * r, ey + 0.24 * r, 0.11 * r); X.fillStyle = `rgba(230,120,100,${0.35 * st.blush})`; X.fill(); }
  }
  const mx = cx + f * 0.18 * r + ox * 0.6, my = cy + 0.46 * r + oy * 0.5, m = st.mouth || 'flat', mw = 0.22 * r;
  if (m === 'O' || m === 'yell' || m === 'ahh') { const a = m === 'yell' ? 1 : m === 'ahh' ? 0.75 : 0.55; ell(mx, my + 0.02 * r, mw * (0.5 + 0.35 * a), 0.06 * r + 0.16 * r * a); X.fillStyle = '#5a1e1e'; X.fill(); }
  else if (m === 'grin') { X.beginPath(); X.moveTo(mx - mw, my - 0.03 * r); X.quadraticCurveTo(mx, my + 0.3 * r, mx + mw, my - 0.03 * r); X.closePath(); X.fillStyle = '#5a1e1e'; X.fill(); X.lineWidth = 0.05 * r; X.strokeStyle = DARK; X.stroke(); }
  else { const c = m === 'smile' ? 0.15 : m === 'frown' ? -0.13 : 0; X.beginPath(); X.moveTo(mx - mw, my); X.quadraticCurveTo(mx, my + c * r, mx + mw, my); X.lineWidth = 0.065 * r; X.strokeStyle = DARK; X.stroke(); }
  return [mx, my];
}
// ---- a Hundred-Hander, drawn here (cast.js HUNDRED's tints, his main head + eight more = the nine heads the cast shows, a fan of open
// hands). It must KNEEL (a side-on kneel: knee and shin on the floor, the torso over the thighs, as c6_thunder's c6t_kneel), RISE to
// stand, or SIT on the floor behind the feast table. st = { i, x, G (ground), s, f (+1 faces right), up 0..1 (kneel -> stand), seat,
// lean (forward, radians), tilt (head about the neck), dim, open(j) (fan ring j open 0..1), fanTurn (radians, the whole fan leans),
// palm (radians: fan hands turned), L, R (front hands: world [x, y] targets, or null = on the thighs), Lo / Ro {a, u, noHand},
// main {face}, crowd(h) -> {face + dy (px*s: lower), dx}, glow (warm light behind), bound (the fan tied) }
// Returns { head, R, mouth, hands: [L, R], wrists, fan: [[x, y, a], ...], heads: [[x, y, r], ...], S, H, nf, d, sh: [L, R shoulders] }
function c7a_fhh(t, st) {
  const tt = twos(t), s = st.s, f = st.f, x = st.x, G = st.G, i = st.i, dim = st.dim || 0, tone = c => c7a_ftone(c, dim);
  const sk = tone(C7A_FSK[i]), tu = tone(C7A_FTU[i]), hair = tone(C7A_FHAIR), lg = tone('#3a3a48'), up = st.seat ? 1 : (st.up ?? 1);
  const br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, lean = st.lean || 0, d = [f * Math.sin(lean), -Math.cos(lean)], nf = [f * Math.cos(lean), Math.sin(lean)];
  const H = st.seat ? [x, G - 40 * s] : c7a_fmv([x - f * 22 * s, G - 84 * s], [x, G - 150 * s], up);
  const S = [H[0] + d[0] * 140 * s, H[1] + d[1] * 140 * s + br * 0.5], hw = 62 * s;
  const at = (q, k, n) => [q[0] + d[0] * k + nf[0] * n, q[1] + d[1] * k + nf[1] * n];
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  if (st.glow > 0) c7a_fglow(S[0], S[1] - 90 * s, 420 * s, '255,214,140', 0.55 * st.glow);
  if (!st.seat) { ell(x, G + 4, 110 * s, 13 * s); X.fillStyle = `rgba(0,0,0,${0.24 * (1 - dim * 0.4)})`; X.fill(); }
  // the fan: N rings of arms each side behind the body, each an outlined arm ending in an open hand
  const fan = [], N = 9;
  for (let j = N - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const u = st.open ? st.open(j) : 0, af = 0.07 + 0.024 * j, ao = 0.36 + (j / (N - 1)) * 0.7;
    const a = lerp(af, ao, u) + (rnd(j * 5 + i * 3 + k) - 0.5) * 0.12 * u + (0.03 + 0.05 * u) * Math.sin(tt * 2.3 - j * 0.45 + i * 1.3 + (k > 0 ? 0.6 : 0));
    const ang = -Math.PI / 2 + k * a + (st.fanTurn || 0), L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = S[0] + k * (38 + j * 1.6) * s, ay = S[1] + (24 + j * 3.4) * s;
    const bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L;
    const mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    const col = shade(sk, 0.84 - 0.012 * j), ol = shade(sk, 0.48);
    X.strokeStyle = ol; X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = col; X.lineWidth = 18 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    const ha = Math.atan2(ey - my, ex - mx) + (st.palm ? st.palm * (k > 0 ? 1 : -1) * 0.5 : 0);
    c7a_fhand(ex, ey, ha, s * 1.4, shade(sk, 0.94), Math.max(u, 0.5), k); fan.push([ex, ey, ha, j, k]);
  }
  // legs: kneel (thigh down to the knee on the floor, shin back along it, sole up) <-> stand (two straight legs); seated: hidden by the table
  if (!st.seat) for (const k of [1, 0]) {
    const ko = k ? -f * 9 * s : 0, so = (k ? -1 : 1) * 24 * s * f, c = k ? shade(lg, 0.8) : lg;
    const Hl = c7a_fmv([H[0] + ko, H[1]], [x + so, G - 150 * s], up), Kl = c7a_fmv([x + f * 50 * s + ko, G - 13 * s], [x + so * 1.04, G - 75 * s], up), Fl = c7a_fmv([x - f * 92 * s + ko, G - 9 * s], [x + so * 1.08, G], up);
    line(Hl[0], Hl[1], Kl[0], Kl[1], 34 * s, c); line(Kl[0], Kl[1], Fl[0], Fl[1], 31 * s, c);
    ell(Fl[0] + lerp(-f * 12, f * 12, up) * s, Fl[1] + 1 * s, lerp(24, 26, up) * s, lerp(11, 12, up) * s); X.fillStyle = tone(k ? '#222228' : '#2a2a30'); X.fill();
    if (st.moss) { for (let m = 0; m < 3; m++) { ell(Fl[0] - f * (6 + m * 9) * s, Fl[1] - 6 * s + m * 2 * s, 7 * s, 4 * s); X.fillStyle = tone(['#4e6a2e', '#5a7a34', '#3e5a26'][m]); X.fill(); } }
  }
  // the tunic: back -> shoulders -> chest -> hips, then the skirt (over the thighs when kneeling, to the knees standing)
  const sb = at(S, 0, -hw), sf = at(S, 0, hw * 0.94), hb = at(H, -4 * s, -hw - 6 * s), hf = at(H, 10 * s, hw + 4 * s), cb = at(c7a_fmv(H, S, 0.5), 0, -hw - 14 * s * (1 - up * 0.6)), ct = at(S, 28 * s, 0);
  const hemF = c7a_fmv([x + f * 16 * s, G - 54 * s], [x + f * 70 * s, G - 66 * s], up), hemB = c7a_fmv([x - f * 52 * s, G - 40 * s], [x - f * 70 * s, G - 66 * s], up);
  X.beginPath(); X.moveTo(hb[0], hb[1]); X.quadraticCurveTo(cb[0], cb[1], sb[0], sb[1]); X.quadraticCurveTo(ct[0], ct[1], sf[0], sf[1]); X.lineTo(hf[0], hf[1]);
  if (st.seat) { const a2 = at(H, -30 * s, hw + 10 * s), b2 = at(H, -30 * s, -hw - 10 * s); X.lineTo(a2[0], a2[1]); X.lineTo(b2[0], b2[1]); }
  else { X.lineTo(hemF[0], hemF[1]); X.quadraticCurveTo(lerp(x, x, up), lerp(G - 36 * s, G - 58 * s, up), hemB[0], hemB[1]); }
  X.closePath(); X.fillStyle = tu; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(tu, 0.5); X.stroke();
  { const b1 = at(H, 46 * s, -hw - 4 * s), b2 = at(H, 46 * s, hw + 2 * s); line(b1[0], b1[1], b2[0], b2[1], 12 * s, tone('#6a5a40')); }   // the rope belt (as c2_hundred)
  // the crowd of heads round the main one (cast.js positions), tilted with the head about the neck
  const Np = at(S, 20 * s, 0), th = f * ((st.tilt || 0) + lean * 0.8), R = 58 * s, hx0 = Np[0], hy0 = Np[1] - 52 * s;
  const rot = (px, py) => [Np[0] + (px - Np[0]) * Math.cos(th) - (py - Np[1]) * Math.sin(th), Np[1] + (px - Np[0]) * Math.sin(th) + (py - Np[1]) * Math.cos(th)];
  const heads = [];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2), cs = st.crowd ? st.crowd(h) : {};
    const px = hx0 + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1) + (cs.dx || 0) * s, py = hy0 + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s + (cs.dy || 0) * s;
    const [qx, qy] = rot(px, py); heads.push([qx, qy, R * 0.62, h, cs]); }
  heads.sort((a, b) => a[1] - b[1]);
  for (const [qx, qy, r, h, cs] of heads) {
    const hs = mixHex(sk, '#ffffff', 0.02 + 0.03 * ((h % 3) - 1));
    circ(qx, qy, r); X.fillStyle = shade(hs, 0.95); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.5); X.stroke();
    X.save(); circ(qx, qy, r); X.clip(); X.fillStyle = hair; X.fillRect(qx - r, qy - r, 2 * r, r * 0.62 + (cs.ly || 0) * 0.1 * r * 0.5); X.restore();
    c7a_fface(qx, qy, r, f * 0.5, cs, sk);
  }
  // the neck and the main head
  { const n0 = at(S, -6 * s, 0); rr(n0[0] - 16 * s, n0[1] - 28 * s, 32 * s, 34 * s, 8 * s); X.fillStyle = sk; X.fill(); }
  const [mhx, mhy] = rot(hx0, hy0);
  circ(mhx, mhy, R); X.fillStyle = sk; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
  X.save(); circ(mhx, mhy, R); X.clip(); X.translate(mhx, mhy); X.rotate(th); X.fillStyle = hair; X.fillRect(-R, -R, 2 * R, R * 0.72); X.restore();
  const mouth = c7a_fface(mhx, mhy, R, f, st.main || {}, sk);
  // the two front arms (bare), from the shoulders to their targets; resting on the thighs by default
  const hands = [], wrists = [], shs = [], kin = [];
  for (const [side, tgt, ho] of [[-1, st.L, st.Lo || {}], [1, st.R, st.Ro || {}]]) {
    const near = side === f;                                                         // the arm on the side the figure faces is drawn last (in front)
    const sx = S[0] + side * 46 * s, sy = S[1] + 16 * s, L = 150 * s;
    const def = st.seat ? [x + side * 44 * s, H[1] + 22 * s] : c7a_fmv([x + f * (near ? 52 : 14) * s, G - (near ? 70 : 86) * s], [x + side * 78 * s, G - 146 * s], up);   // kneeling: hands on the thighs; standing: hanging at the sides; seated: in the lap behind the table
    const tg = tgt || def, k2 = c7a_fik(sx, sy, tg[0], tg[1], L, -side * (ho.bend ?? 1));
    shs.push([sx, sy]); hands.push(k2.h); wrists.push(k2.e); kin.push({ sx, sy, k2, side, ho });
  }
  for (const idx of (f > 0 ? [0, 1] : [1, 0])) { const { sx, sy, k2, side, ho } = kin[idx];
    c7a_flimb(sx, sy, k2.e[0], k2.e[1], k2.h[0], k2.h[1], s, shade(sk, idx === (f > 0 ? 1 : 0) ? 1 : 0.92), side, { a: ho.a, u: ho.u, noHand: ho.noHand, hs: ho.hs }); }
  X.restore();
  return { head: [mhx, mhy], R, mouth, hands, wrists, sh: shs, fan, heads: heads.map(h => [h[0], h[1], h[2]]), S, H, nf, d, s, sk };
}
function c7a_fchain(x1, y1, x2, y2, s = 1, sag = 0, rust = 0) {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (24 * s))), a = Math.atan2(y2 - y1, x2 - x1);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag, rs = rust > 0 && rnd(i * 7.3 + x1) < rust;
    X.save(); X.translate(cx, cy); X.rotate(a);
    if (i % 2 === 0) { ell(0, 0, 15 * s, 9 * s); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = rs ? '#8a5a3a' : '#8e8c98'; X.stroke(); }
    else { rr(-15 * s, -3.6 * s, 30 * s, 7.2 * s, 3.6 * s); X.fillStyle = rs ? '#7a4a2e' : '#74727e'; X.fill(); X.lineWidth = 2.6 * s; X.strokeStyle = '#18161c'; X.stroke(); }
    X.restore(); }
}
function c7a_fchainPath(pts, s, rust = 0) { for (let k = 0; k + 1 < pts.length; k++) c7a_fchain(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], s, 0, rust); }
function c7a_fcuff(x, y, a, s, open = 0) {                                             // an iron cuff round a wrist (x, y), across the forearm angle a
  X.save(); X.translate(x, y); X.rotate(a);
  for (const k of open > 0 ? [-1, 1] : [0]) { X.save(); if (k) { X.translate(0, k * 10 * s * open); X.rotate(k * 0.7 * open); }
    rr(-10 * s, (k > 0 ? 0 : -19) * s, 20 * s, (k ? 19 : 38) * s, 5 * s); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#18161c'; X.stroke(); X.restore(); }
  circ(0, -11 * s, 2.6 * s); circ(0, 11 * s, 2.6 * s); X.fillStyle = '#9a98a4'; X.fill(); X.restore();
}
function c7a_fring(x, y, s = 1) {                                                       // an iron ring stapled into the floor
  ell(x, y + 6 * s, 40 * s, 11 * s); X.fillStyle = '#2a2224'; X.fill(); rr(x - 22 * s, y - 2 * s, 44 * s, 12 * s, 4 * s); X.fillStyle = '#3e3a44'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#141216'; X.stroke();
  X.beginPath(); X.arc(x, y - 2 * s, 13 * s, Math.PI, 0); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = '#8e8c98'; X.stroke();
}

// ---------- 3. framings [zoom, focus x, focus y] (0..1 of the world) for the hall views ----------
const c7a_f = (z, x, y) => [z, x / 1920, y / 1080];
const C7A_F = {
  gaia_floor: [c7a_f(1.6, 1245, 830), c7a_f(1.68, 1240, 840)],    // high medium: the floor, Zeus, the five (Poseidon and Hades just off the right)
  remind: [c7a_f(4.4, 1222, 1012), c7a_f(4.62, 1220, 1014)],      // close: her stone eyes (his feet just above the frame)
  hope: [c7a_f(1.75, 1170, 856), c7a_f(1.8, 1172, 856)],          // medium: her face, Zeus leaning in, Hera and Demeter
  zeus_up: [c7a_f(3.0, 1290, 702), c7a_f(3.05, 1292, 697)],        // close: Zeus whole on his step, the raised bolt; Hera and Demeter beside him
};

// ---------- 4. views ----------
VIEW('c7_advice.tired', (t, V) => {                                // the banner over the wide; push to his face; "Once again": the floor trembles
  const T = c7a_T(), hh = handheld(t, 1.2, 7), [qx, qy] = shake(t - T.tremor, 4);
  camPath(t, [[V.t, ...c7a_f(1.15, 1235, 560)], [T.push0, ...c7a_f(1.17, 1236, 566)], [T.sag0 + 0.4, ...c7a_f(2.9, 1300, 735)], [T.tremor, ...c7a_f(2.95, 1300, 738)], [V.t1, ...c7a_f(2.6, 1272, 792)]], hh[0] + qx, hh[1] + qy);
  c7a_hall(t);
});
VIEW('c7_advice.gaia_floor', (t, V) => {
  const T = c7a_T(), [qx, qy] = shake(t - T.rise, 5), hh = handheld(t, 1.4, 11); viewCam(t, V, C7A_F, hh[0] + qx, hh[1] + qy); c7a_hall(t);
});
VIEW('c7_advice.remind', (t, V) => { const hh = handheld(t, 1.0, 17); viewCam(t, V, C7A_F, hh[0], hh[1]); c7a_hall(t); });
VIEW('c7_advice.below', (t, V) => {                                // down through the floor and the earth to the cave
  const T = c7a_T(); let [sx, sy] = handheld(t, 1.6, 3); const [ax, ay] = shake(t - T.taut, 10); sx += ax; sy += ay;
  c7a_upath(t, [[V.t, 2.1, 1290, 300], [T.dive0, 2.1, 1290, 302], [(T.dive0 + T.dive1) / 2, 0.78, 1150, 1260], [T.dive1, 1.0, 1160, 2082], [T.sag, 1.02, 1162, 2086], [V.t1, 1.0, 1160, 2080]], sx, sy);   // ends on c7_free's [down] framing of the cave
  c7a_under(t, { seam: ease((t - T.dive0 + 0.15) / (T.dive1 - T.dive0)), grit: 0.4 * c7a_bump(t, T.taut, 0.9) });
});
VIEW('c7_advice.bind', (t, V) => {
  const T = c7a_T(); const [sx, sy] = shake(t - T.press, 16);
  camPath(t, [[V.t, ...c7a_f(1.05, 1000, 505)], [V.t1, ...c7a_f(1.08, 1000, 506)]], sx, sy);
  c7a_memPlace(t); c7a_memLook(t, V.t);
});
VIEW('c7_advice.jealous', (t, V) => {                              // + beat since: a ring wipe back to the cave now
  const T = c7a_T(), b = T.b_since;
  const mem = () => { const [sx, sy] = shake(t - T.heave, 6); camPath(t, [[V.t, ...c7a_f(2.6, 1000, 200)], [T.pull0, ...c7a_f(2.7, 1000, 196)], [T.pull1, ...c7a_f(1.05, 1000, 505)], [b, ...c7a_f(1.07, 1000, 506)]], sx, sy); c7a_memPlace(t); c7a_memLook(t, V.t - 1); };
  if (t < b) return mem();
  const hh = handheld(t, 1.1, 5); c7a_upath(t, [[b, 1.25, 990, 2100], [V.t1, 1.29, 992, 2102]], hh[0], hh[1]); c7a_under(t, { where: 'since' });
  const u = (t - b) / 0.38; if (u < 1) { const r = easeOut(u) * 1200; screen(); X.save(); X.beginPath(); X.rect(-20, -20, 1960, 1120); X.arc(960, 540, r, 0, Math.PI * 2, true); X.clip('evenodd'); mem(); X.restore();
    screen(); X.save(); X.globalAlpha = 1 - u; X.strokeStyle = 'rgba(215,228,255,.9)'; X.lineWidth = 14; X.beginPath(); X.arc(960, 540, r, 0, Math.PI * 2); X.stroke(); X.restore(); }
});
VIEW('c7_advice.edge', (t, V) => {                                 // the whole world in section, the cave a dim glow at its rim; push in to Briareos
  const T = c7a_T(), hh = handheld(t, 1.0, 9);
  c7a_upath(t, [[V.t, 0.3, 700, 1250], [T.push1, 0.38, 640, 1500], [T.push2, 2.95, 1050, 2100], [V.t1, 3.05, 1052, 2102]], hh[0], hh[1], true);
  c7a_under(t, { where: 'grief' });
});
VIEW('c7_advice.hope', (t, V) => {                                 // + beat zeus_up: he lifts his head and raises the bolt
  const T = c7a_T(), hh = handheld(t, 1.1, 13), [qx, qy] = shake(t - T.flare, 5); viewCam(t, V, C7A_F, hh[0] + qx, hh[1] + qy); c7a_hall(t);
  if (C7A_GF && t < T.bubEnd + 0.3) { const G = C7A_G, [mx, my] = w2s(G.x - 0.92 * 180 * G.s, G.y - 4); bubbleCue(t, T.bub, T.bubEnd, mx, my, 'With them, you will win.'); }   // the tail at her left cheek, the box above the floor, clear of both faces
});

SHOT('c7_advice', {
  plan(S) {
    const T = c7a_T();
    sfx(T.only + 0.06, 'metal-tap-pin', 0.25);                    // the bolt sputters in his hand
    sfx(T.sag0, 'vox-sigh', 0.9);                                  // the long breath out, shoulders sag
    sfx(T.tremor + 0.05, 'metal-tap-pin', 0.22);   // the floor trembles, the bolt rattles on his knees
    sfx(T.ghost0, 'stone-whisper', 0.45); sfx(T.ghost0 + 0.05, 'spirit-ring', 0.28);   // the ghost of her old advice in the rings
    sfx(T.rise, 'stone-whisper', 0.6);                              // the stone floor grinds: her face rises
    sfx(T.jump, 'gasp-male', 0.65);                                // Zeus starts back (his face: the jump, the "!")
    sfx(T.young + 0.06, 'robes-rustle', 1.1);                      // the five turn to her
    sfx(T.v_remind + 0.06, 'stone-whisper', 0.3);                  // her stone lips move
    // her eyes turn down
    // down through the floor and the earth
    sfx(T.flex, 'chains', 0.4);                                    // a hundred arms flex against the cuffs
    sfx(T.taut - 0.04, 'chains', 0.85); sfx(T.taut, 'gear-metal-lock', 0.3);   // still bound: they strain, the chains snap taut
    sfx(T.sag, 'metal-tap-pin', 0.25);                             // they sag
    sfx(T.v_bind, 'spirit-ring', 0.3);                             // the memory opens
    sfx(T.hand0 + 0.1, 'whoosh-air', 0.35);                        // the hand of stars comes down
    sfx(T.press, 'chains', 0.9); sfx(T.press + 0.01, 'stone-holds', 0.8); // pressed to their knees, the chains pulled tight
    [0, 1, 2].forEach(i => sfx(T.press + 0.08 + i * 0.04, 'lock-tap', 0.4));   // three sets of cuffs snap shut
    sfx(T.handUp, 'quick-swoosh-accent', 0.2);                     // the hand lifts away
    sfx(T.narrow, 'thunder-far', 0.25);                            // his eyes narrow
    sfx(T.heave, 'chains', 0.55);                                  // they heave against the chains under him
    sfx(T.b_since, 'spirit-ring', 0.25);                     // the ring wipe back to now
    sfx(T.lift0 + 0.05, 'chains', 0.35);                           // Briareos lifts a chained wrist
    sfx(T.drop + 0.12, 'metal-tap-pin', 0.55); sfx(T.drop + 0.13, 'debris-fall', 0.22);   // and lets it fall
    sfx(T.sob, 'giant-sob', 1.1);                                  // Briareos's slow sob, his heads sinking (his frame)
    sfx(T.bub, 'pop-explainer', 0.28); typeTicks('With them, you will win.', T.bub + 0.17, 28, 0.2);
    sfx(T.nod, 'stone-whisper', 0.3);                               // her stone face nods
    sfx(T.look, 'robes-rustle', 0.8);                              // the five share a look
    sfx(T.raise0, 'robes-rustle', 0.7); sfx(T.raise0 + 0.1, 'quick-swoosh-accent', 0.25);   // he raises the bolt
    sfx(T.flare, 'eyes-activate', 0.7); sfx(T.flare + 0.1, 'thunder-far', 0.6);   // it flares
  },
  amb: (() => { const sh = TL.shots.find(s => s.id === 'c7_advice'), v = n => sh.views.find(x => x.v === n).t, since = sh.views.find(x => x.v === 'jealous').beats.find(b => b.v === 'since').t;
    return [{ name: 'wind-blowing', gain: 0.12, t1: v('below') }, { name: 'fire-crackle', gain: 0.16, t1: v('below') },            // the dusk hall
      { name: 'bed-cave-drips', gain: 1.3, t0: v('below'), t1: v('bind') }, { name: 'wind-hills', gain: 0.16, t0: v('bind'), t1: since },   // the cave; the memory hills
      { name: 'bed-cave-drips', gain: 1.3, t0: since, t1: v('hope') }, { name: 'wind-blowing', gain: 0.12, t0: v('hope') }, { name: 'fire-crackle', gain: 0.16, t0: v('hope') }]; })(),
});
