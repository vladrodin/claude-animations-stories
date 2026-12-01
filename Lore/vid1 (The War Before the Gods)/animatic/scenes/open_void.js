// open_void (void), script v2.1: "Before the gods, before the sky and the ground, there was only Chaos: an empty, dark gap. From that
// nothing, a family was born. But the fathers in that family turned on their own children. The first father pushed his babies back
// inside the earth. The next one swallowed his newborns whole. Both fathers tried to keep their children from rising. Both were
// overthrown by a son. One child escaped being swallowed. To beat his father, he fought a war that shook the sky. The oldest full
// account comes from a Greek poet named Hesiod, who lived about twenty-seven centuries ago. Most of what follows is his version."
// Round 2 (27 Nov), rebuilt on v2.1 for the owner's Gate 1 notes (plain -> fill the frame and keep it moving; faces and bodies play the
// feeling; the swallowed newborn is clearly seen BEFORE the swallow, which stays a shadow on the wall; the war is shown, not an empty
// land). A shadow play: silhouettes against the light, no faces drawn except the newborns' and the Earth's face in the land.
// Sets (each a pure function of t): the void (PLACES.void: mist coils, the seam, then the dusk land rising out of it, grass, mist in the
// hollows) | the torchlit hall wall (father2) | the dawn island (child) | the burning plain between the two mountains (war, clash) |
// the dusk hillside (poet, title).
// Layout (from c4_first): 1 word times read once, 2 shared drawing, 3 the sets, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let ov_t = null;
function ov_T() {
  if (ov_t) return ov_t;
  const sh = TL.shots.find(s => s.id === 'open_void'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n).t;
  const T = { t0: sh.t0, t1: sh.t1 };
  T.before = w('Before the gods'); T.sky = w('sky'); T.ground = w('ground'); T.chaos = w('Chaos'); T.empty = w('empty'); T.gap = w('gap');
  T.nothing = w('nothing'); T.family = w('a family'); T.born = w('born'); T.fathers = w('fathers'); T.turned = w('turned on'); T.children = w('own children');
  T.first = w('first father'); T.pushed = w('pushed'); T.babies = w('babies'); T.back = w('back inside'); T.inside = w('inside'); T.earth = w('earth');
  T.next = w('The next one'); T.swal = w('swallowed'); T.newborns = w('newborns'); T.whole = w('whole');
  T.both = w('Both fathers'); T.tried = w('tried'); T.keep = w('keep their'); T.kids = w('children from'); T.rising = w('rising');
  T.both2 = w('Both were'); T.over = w('overthrown'); T.son = w('a son');
  T.one = w('One child'); T.escaped = w('escaped'); T.tobeat = w('To beat'); T.father = w('his father');
  T.fought = w('fought'); T.war = w('war that'); T.shook = w('shook'); T.sky2 = w('sky', T.shook);
  T.oldest = w('oldest'); T.full = w('full account'); T.comes = w('comes from'); T.greek = w('Greek poet');
  T.named = w('named Hesiod'); T.hesiod = w('Hesiod'); T.twenty = w('twenty-seven'); T.cent = w('centuries'); T.ago = w('ago');
  T.most = w('Most of'); T.follows = w('what follows'); T.version = w('his version');
  for (const n of ['void_wide', 'seam', 'family_far', 'fathers', 'father1', 'father2', 'both', 'fall', 'child', 'war', 'clash', 'poet', 'title']) T['v_' + n] = view(n);
  // derived beats
  T.rise = [0, 1, 2, 3, 4, 5, 6].map(i => T.family + 0.02 + i * 0.13);   // the family rises out of the light, one after another
  T.huddle = T.turned + 0.08;                                             // they huddle together on "turned on their own children"
  T.press1 = T.pushed + 0.06; T.sink0 = T.back + 0.05; T.shut = T.inside + 0.04;
  T.lift0 = T.swal + 0.03; T.lift1 = T.lift0 + 0.34; T.headBack = T.lift1 + 0.02; T.gulp = T.newborns + 0.06; T.empty0 = T.whole + 0.04; T.empty1 = T.empty0 + 0.42;
  T.press2 = T.keep + 0.04; T.push2 = T.rising + 0.04;
  T.slash = T.over + 0.04; T.strike = T.over + 0.42; T.straight = T.son + 0.12;
  T.run0 = T.escaped - 0.02; T.run1 = T.run0 + 1.3; T.stare = T.tobeat + 0.04;
  T.throw = T.fought + 0.02; T.boltHit = T.war + 0.02; T.lunge = T.shook + 0.02; T.rocks = T.shook - 0.25; T.bigSky = T.sky2 + 0.02;
  T.charge = T.oldest; T.clashBolt = T.full + 0.04; T.slam = T.comes + 0.02; T.boulder = T.comes + 0.36; T.tagS = T.full + 0.42; T.tagSEnd = T.v_poet - 0.06;
  T.tagH = T.hesiod + 0.04; T.tagHEnd = T.ago + 0.2; T.lookUp = T.twenty + 0.02; T.bleat = T.hesiod + 0.95; T.pat = T.version + 0.02;
  T.flashes = [T.hesiod + 0.1, T.hesiod + 1.2, T.twenty + 0.25, T.cent + 0.35, T.ago + 0.55, T.version - 0.25];   // far silent lightning (the last one lights the clouds)
  T.title = T.follows + 0.04;
  return (ov_t = T);
}

// ---------- 2. shared drawing ----------
function ov_sil(fn) { X.save(); X.filter = 'brightness(0)'; const r = fn(); X.restore(); return r; }                  // a black shadow-play shape
function ov_rim(fn, a = 0.5, b = 9) { X.save(); X.globalAlpha *= a; X.filter = `brightness(0) invert(92%) sepia(55%) blur(${b}px)`; fn(); X.restore(); return ov_sil(fn); }   // with a soft light halo round it
const ov_rot = (lx, ly, a) => [lx * Math.cos(a) - ly * Math.sin(a), lx * Math.sin(a) + ly * Math.cos(a)];
function ov_turn(x, y, a, fn) { X.save(); X.translate(x, y); X.rotate(a); X.translate(-x, -y); const r = fn(); X.restore(); return r; }
function ov_glow(x, y, r, col, a) { if (a <= 0) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
function ov_kick(t, hits, A = 12) { let sx = 0, sy = 0; for (const h of hits) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
function ov_flash(t, t0, a = 0.5, col = '230,236,255', d0 = 0.35) { const d = t - t0; if (d < 0 || d > d0) return; screen(); X.fillStyle = `rgba(${col},${a * (1 - d / d0)})`; X.fillRect(-10, -10, W + 20, H + 20); }
// a lightning bolt from (x0, y0) to (x1, y1), on twos, gone in `life` s; br = side branches
function ov_bolt(t, x0, y0, x1, y1, t0, seed, w = 1, life = 0.45, br = 2) {
  const d = t - t0; if (d < 0 || d > life) return; const a = d < 0.08 ? 1 : 1 - (d - 0.08) / (life - 0.08), tt = Math.floor(twos(t) * 12), n = 10;
  const pts = [[x0, y0]]; for (let k = 1; k < n; k++) { const u = k / n; pts.push([lerp(x0, x1, u) + (rnd(k * 7 + seed + tt * 0.3) - 0.5) * 80 * w, lerp(y0, y1, u) + (rnd(k * 3 + seed) - 0.5) * 24 * w]); } pts.push([x1, y1]);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  const strokeAll = (pp) => { for (const [lw, c] of [[24 * w, `rgba(190,200,255,${0.3 * a})`], [8 * w, `rgba(230,236,255,${0.8 * a})`], [3 * w, `rgba(255,255,255,${a})`]]) { X.strokeStyle = c; X.lineWidth = lw; P(pp, false); X.stroke(); } };
  strokeAll(pts);
  for (let b = 0; b < br; b++) { const k = 2 + Math.floor(rnd(seed + b * 5) * (n - 4)), [bx, by] = pts[k], dir = rnd(seed + b) > 0.5 ? 1 : -1, L = (120 + 160 * rnd(seed * 3 + b)) * w;
    strokeAll([[bx, by], [bx + dir * L * 0.4, by + L * 0.35], [bx + dir * L * 0.7, by + L * 0.5], [bx + dir * L, by + L * 0.85]]); }
  X.restore();
}
function ov_embers(t, n, x0, y0, w, h, a = 1, seed = 1, sp = 60) { const tt = twos(t);              // embers drifting up, flickering
  for (let i = 0; i < n; i++) { const u = (tt * sp * (0.6 + 0.8 * rnd(i * 3 + seed)) / h + rnd(i + seed)) % 1, x = x0 + rnd(i * 7 + seed) * w + Math.sin(tt * 2 + i) * 14, y = y0 + h - u * h;
    circ(x, y, 1.8 + 2.4 * rnd(i * 5 + seed)); X.fillStyle = `rgba(255,${150 + Math.floor(80 * rnd(i))},70,${a * (1 - u) * (0.5 + 0.5 * Math.abs(Math.sin(tt * 7 + i)))})`; X.fill(); } }

// a swaddled newborn (the c4_first design, so the babies match the hall): cream cloth wrapped round, a hood round a tiny face, a tiny hand
// out of the cloth. o: eyes 'sleep'|'open'|'squeeze', mouth 'calm'|'cry', hand 'open'|'wave'|'reach', hair
function ov_babyGeo(x, y, s, a) { const p = (lx, ly) => { const [rx, ry] = ov_rot(lx * s, ly * s, a); return [x + rx, y + ry]; }; return { head: p(44, -3), hand: p(10, -25), mid: [x, y], R: 18 * s }; }
function ov_baby(t, x, y, s, a, o = {}) {
  const tt = twos(t), g = ov_babyGeo(x, y, s, a), ol = '#8a7a60';
  X.save(); X.translate(x, y); X.rotate(a); X.scale(s, s); X.lineJoin = 'round';
  ell(-6, 0, 52, 27); X.fillStyle = '#f3ead8'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.lineWidth = 3; X.strokeStyle = 'rgba(138,122,96,.8)'; for (const k of [-34, -14, 8]) { X.beginPath(); X.moveTo(k - 8, -24); X.quadraticCurveTo(k + 6, 0, k - 4, 24); X.stroke(); }
  circ(44, -3, 26); X.fillStyle = '#efe4cc'; X.fill(); X.lineWidth = 4; X.strokeStyle = ol; X.stroke();
  X.restore();
  const [hx, hy] = g.head, R = g.R;
  circ(hx, hy, R); X.fillStyle = '#f2c9a6'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#b08866'; X.stroke();
  if (o.hair) { X.save(); circ(hx, hy, R); X.clip(); X.fillStyle = o.hair; ell(hx - 2 * s, hy - R * 0.95, R * 0.7, R * 0.32); X.fill(); X.restore(); }
  for (const k of [-1, 1]) { circ(hx + k * 10 * s, hy + 6 * s, 4.2 * s); X.fillStyle = 'rgba(236,128,120,.45)'; X.fill(); }
  const ey = hy - 1 * s;
  for (const k of [-1, 1]) { const ex = hx + k * 6.5 * s;
    if (o.eyes === 'squeeze') line(ex - 3.5 * s, ey - 1.5 * s * k, ex + 3.5 * s, ey + 1.5 * s * k, 2.6 * s, DARK);
    else if (o.eyes === 'sleep' || blinkAt(t, 7 + Math.floor(x))) { X.beginPath(); X.arc(ex, ey - 1.2 * s, 3.4 * s, 0.25, Math.PI - 0.25); X.lineWidth = 2.6 * s; X.strokeStyle = DARK; X.stroke(); }
    else { circ(ex, ey, 2.6 * s); X.fillStyle = DARK; X.fill(); circ(ex + 0.9 * s, ey - 0.9 * s, 0.9 * s); X.fillStyle = '#fff'; X.fill(); } }
  const my = hy + 8 * s;
  if (o.mouth === 'cry') { ell(hx, my + 0.5 * s, 4 * s, 3.4 * s + Math.abs(Math.sin(tt * 14)) * 1.2 * s); X.fillStyle = '#7a2a2a'; X.fill(); }
  else { X.beginPath(); X.arc(hx, my - 2 * s, 3 * s, 0.4, Math.PI - 0.4); X.lineWidth = 2.2 * s; X.strokeStyle = '#8a4a3a'; X.stroke(); }
  let [px, py] = g.hand; if (o.hand === 'wave') { px += Math.sin(tt * 7 + x) * 3 * s; py += Math.cos(tt * 5 + x) * 2 * s; }
  if (o.hand === 'reach') { const r = 9 * s; line(px, py, px + Math.sin(tt * 6 + x) * 2 * s, py - r, 7 * s, '#b08866'); line(px, py, px + Math.sin(tt * 6 + x) * 2 * s, py - r, 4.6 * s, '#f2c9a6'); py -= r; }   // a tiny arm up out of the cloth
  const hr = 6.5 * s; X.fillStyle = '#f2c9a6'; X.strokeStyle = '#b08866'; X.lineWidth = 2.4 * s;
  for (let i = 0; i < 4; i++) { const an = -2.3 + i * 0.5; ell(px + Math.cos(an) * hr * 1.15, py + Math.sin(an) * hr * 1.15, 2.4 * s, 3.6 * s, an + Math.PI / 2); X.fill(); X.stroke(); }
  circ(px, py, hr); X.fill(); X.stroke();
  return g;
}

// ---------- 3a. the dusk land (PLACES.void) and its people ----------
// the giant of stars (Ouranos: the sky itself), a silhouette with no face but two pale eye slits; neck at (x, y); o = { a, sc, lean (rad,
// + toward the right), hand [x, y] (his right hand of stars, palm centre; null = hanging behind the hills), press 0..1 (fingers flatten),
// glare 0..1 (the slits tip into a frown), head (extra head tip) }
const OV_NIGHT = ['#33417e', '#141938'];
function ov_starFill(y0, y1, fade) { const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, OV_NIGHT[0]); g.addColorStop(fade ? 0.55 : 1, OV_NIGHT[1]); if (fade) g.addColorStop(1, 'rgba(20,25,56,0)'); return g; }
function ov_stars(tt, n, sd, x0, y0, w, h) { for (let i = 0; i < n; i++) { circ(x0 + rnd(i * 2.3 + sd) * w, y0 + rnd(i * 3.9 + sd) * h, 1.8 + 2.4 * rnd(i * 1.1 + sd)); X.fillStyle = `rgba(255,250,225,${0.4 + 0.6 * Math.abs(Math.sin(tt * 1.3 + i + sd))})`; X.fill(); } }
// draw a Path2D list as the giant's stuff: a soft blue rim + glow, the night fill, stars inside (in the current transform)
// fade: the shape melts into the sky below its middle (the giant's body has no bottom edge, wherever he is)
function ov_nightShape(tt, paths, y0, y1, n, sd, bx, fade = false) {
  const top = () => { if (fade) { X.beginPath(); X.rect(-3000, -3000, 6000, 3000 + lerp(y0, y1, 0.5)); X.clip(); } };
  for (const pa of paths) { X.save(); top(); X.shadowColor = 'rgba(90,110,210,.6)'; X.shadowBlur = 36; X.strokeStyle = 'rgba(176,192,255,.6)'; X.lineWidth = 7; X.stroke(pa); X.restore(); }
  for (const pa of paths) { X.fillStyle = ov_starFill(y0, y1, fade); X.fill(pa); }
  for (const pa of paths) { X.save(); X.clip(pa); top(); ov_stars(tt, n, sd, ...bx); X.restore(); }
}
// his hand of stars, the same stuff as his body: palm, four fingers pointing down (pressed flat by `press`), a thumb; turned by r (rad)
function ov_handWrist(x, y, s, r) { const [wx, wy] = ov_rot(0, -96 * s, r); return [x + wx, y + wy]; }
function ov_starHand(t, x, y, s, r, press) {
  const tt = twos(t); X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s);
  const palm = new Path2D(); palm.ellipse(0, -12, 84, 64, 0, 0, Math.PI * 2); palm.roundRect(-52, -104, 104, 70, 20);
  const pa = [];
  for (let k = 0; k < 4; k++) { const f = new Path2D(), fx = -60 + k * 40, L = 150 - press * 56 - (k === 0 ? 26 : k === 3 ? 20 : 0); f.roundRect(fx - 17, 0, 34, L, 17); pa.push(f); }   // fingers, a gap between each
  const th = new Path2D(); th.moveTo(60, -40); th.quadraticCurveTo(120, -30, 116, 40); th.lineTo(90, 52); th.quadraticCurveTo(88, 0, 48, -10); th.closePath(); pa.push(th, palm);
  ov_nightShape(tt, pa, -104, 150, 26, 13, [-90, -104, 210, 260]);
  X.restore();
}
function ov_giant(t, o) {
  if (o.a <= 0 || o.sc <= 0.01) return null; const tt = twos(t), sc = o.sc;
  const toW = (lx, ly) => { const [rx, ry] = ov_rot(lx * sc, ly * sc, o.lean); return [o.x + rx, o.y + ry]; };
  const shR = toW(150, 60), shL = toW(-150, 60), armR = toW(120, 170), hand = o.hand;
  X.save(); X.globalAlpha *= o.a; X.lineJoin = 'round'; X.lineCap = 'round';
  // the right arm: a band of night from the shoulder to the hand of stars (behind the body's rim so the shoulder joins)
  let r = 0;
  if (hand) { const dx = armR[0] - hand[0], dy = armR[1] - hand[1]; r = clamp(Math.atan2(dx, -dy), -0.55, 0.55);
    const wrist = ov_handWrist(hand[0], hand[1], sc * (o.hs || 1), r), ex = armR[0] - wrist[0], ey = armR[1] - wrist[1], d = Math.hypot(ex, ey) || 1, nx = -ey / d, ny = ex / d, w0 = 72 * sc, w1 = 58 * sc;
    const arm = new Path2D(); arm.moveTo(armR[0] + nx * w0, armR[1] + ny * w0); arm.lineTo(wrist[0] + nx * w1, wrist[1] + ny * w1); arm.lineTo(wrist[0] - nx * w1, wrist[1] - ny * w1); arm.lineTo(armR[0] - nx * w0, armR[1] - ny * w0); arm.closePath();
    ov_nightShape(tt, [arm], Math.min(armR[1], wrist[1]) - 200, Math.max(armR[1], wrist[1]) + 200, 12, 31, [Math.min(armR[0], wrist[0]) - 80, Math.min(armR[1], wrist[1]) - 80, Math.abs(ex) + 160, Math.abs(ey) + 160]); }
  X.save(); X.translate(o.x, o.y); X.rotate(o.lean); X.scale(sc, sc);
  const torso = new Path2D(); torso.moveTo(-60, -20); torso.quadraticCurveTo(-60, 30, -150, 40); torso.quadraticCurveTo(-215, 60, -214, 160); torso.lineTo(-196, 800); torso.lineTo(196, 800);
  torso.lineTo(214, 160); torso.quadraticCurveTo(215, 60, 150, 40); torso.quadraticCurveTo(60, 30, 60, -20); torso.closePath();
  const arml = new Path2D(); arml.moveTo(-150, 40); arml.quadraticCurveTo(-240, 60, -236, 200); arml.lineTo(-250, 760); arml.lineTo(-180, 760); arml.lineTo(-170, 200); arml.closePath();   // the left arm hanging at his side
  ov_nightShape(tt, [arml, torso], -40, 800, 40, 1, [-250, 0, 500, 800], true);
  X.rotate(o.head || 0);
  const mane = new Path2D(); mane.ellipse(0, -118, 100, 96, 0, 0, Math.PI * 2);
  const beard = new Path2D(); [[-70, -96], [-84, -20], [-44, 52], [0, 84], [44, 52], [84, -20], [70, -96]].forEach(([x, y], i) => i ? beard.lineTo(x, y) : beard.moveTo(x, y)); beard.closePath();
  ov_nightShape(tt, [mane, beard], -214, 84, 22, 9, [-100, -214, 200, 300]);
  const gl = o.glare || 0;                                                                // two pale eye slits: cold and level, tipping into a glare
  for (const k of [-1, 1]) { X.save(); X.translate(k * 38, -116); X.rotate(k * gl * 0.42); ell(0, 0, 24, 3.5 + 2 * (1 - gl)); X.fillStyle = 'rgba(220,230,255,.95)'; X.shadowColor = 'rgba(170,190,255,.9)'; X.shadowBlur = 14; X.fill(); X.restore(); }
  X.restore();
  if (hand) ov_starHand(t, hand[0], hand[1], sc * (o.hs || 1), r, o.press || 0);
  X.restore();
  return { head: toW(0, -118), shR, hand };
}
// the giant's pose at t (one function, so the cuts agree)
const OV_HAND1 = 640;
function ov_giantAt(t) {
  const T = ov_T();
  const a = ease((t - T.fathers) / 0.6), up = 1 - easeOut((t - T.fathers) / 0.9);
  let x = 400, y = 350 + 520 * up, lean = 0, head = 0, hand = null, press = 0, sc = 1, glare = 0;
  if (t >= T.fathers) { lean = 0.12 * ease((t - T.turned) / 0.7); head = 0.18 * ease((t - T.turned) / 0.5); }
  if (t >= T.v_father1 && t < T.v_fall) {                                              // bent over the hills; his hand of stars hovers, then presses down
    const u = ease((t - T.v_father1) / 0.5); lean = lerp(0.12, 0.26, u); y = lerp(350, 500, u); head = 0.26;
    let hy = lerp(470, 520, u) + 8 * Math.sin(t * 3); hy = lerp(hy, 640, easeOut((t - T.press1) / 0.3)); hy = lerp(hy, 700, ease((t - T.sink0) / 0.9));
    if (t >= T.v_both) { hy = 660 - 40 * ease((t - T.tried) / 0.4); hy = lerp(hy, 706, easeOut((t - T.press2) / 0.22)); hy -= 30 * Math.sin(Math.PI * clamp((t - T.kids) / 0.55)); hy = lerp(hy, 716, easeOut((t - T.push2) / 0.2)); }
    hand = [OV_HAND1, hy]; press = clamp((hy - 560) / 130);
  }
  if (t >= T.v_fall) {                                                                 // standing over the hills; struck: he rears up and away into the high sky, glaring
    const r = easeOut((t - T.slash - 0.05) / 0.75); lean = lerp(0.1, -0.14, r); y = lerp(380, 250, r); x = lerp(400, 330, r); sc = lerp(1, 0.46, r); head = lerp(0.12, 0.2, r); glare = ease((t - T.slash) / 0.25);
  }
  return { x, y, a: t < T.v_fall ? a : 1 - 0.45 * ease((t - T.slash - 0.3) / 0.6), sc, lean, head, hand, press, glare, hs: 1.25 };
}
// the crowned king (Kronos) as a silhouette; rises behind the hills on "fathers", bends down on "turned", crouches and presses in "both",
// is struck and topples back into a pit in "fall"
const OV_KING = { x: 1520, s: 1.15 };
function ov_kingAt(t) {
  const T = ov_T(), up = (1 - easeOut((t - T.fathers - 0.15) / 0.9)) * 620;
  let lean = -0.12 * ease((t - T.turned) / 0.7), tilt = 0.3 * ease((t - T.turned) / 0.5), pose = 'stand', L = 'rest', R = 'rest', sink = 0, x = OV_KING.x;
  if (t >= T.v_both && t < T.v_fall) { pose = 'crouch'; lean = -0.1; tilt = 0.4; const h = ease((t - T.tried) / 0.4), p = easeOut((t - T.press2) / 0.22), q = Math.sin(Math.PI * clamp((t - T.kids) / 0.55)), p2 = easeOut((t - T.push2) / 0.2);
    L = [lerp(0.35, 0.62, h), lerp(0.55, 0.62, h) + 0.25 * p - 0.18 * q + 0.08 * p2]; R = [0.2, 0.75]; }
  if (t >= T.v_fall) { const r = easeIn((t - T.strike - 0.06) / 0.6); lean = lerp(-0.05, 0.75, r); tilt = lerp(0.1, -0.45, ease((t - T.strike) / 0.25)); sink = 420 * easeIn((t - T.strike - 0.2) / 0.7);
    L = poseAt(t, [[0, 'rest'], [T.strike, 'block']], 0.2); R = poseAt(t, [[0, 'rest'], [T.strike + 0.05, 'reach']], 0.25); }
  return { x, y: VOID_LAND_Y(x) + 8 + (t < T.v_both ? up : 0) + sink, lean, tilt, pose, L, R, gone: sink > 400 };
}
function ov_king(t) {
  const k = ov_kingAt(t); if (t < ov_T().fathers || k.gone) return null;
  return ov_rim(() => ov_turn(k.x, k.y, k.lean, () => KRONOS({ t, x: k.x, y: k.y, s: OV_KING.s, flip: true, crown: 'dark', pose: k.pose, L: k.L, R: k.R, tilt: k.tilt, blink: false })), 0.35, 12);
}
// the family: small figures on the knoll; rise out of the light on "a family was born", look up at the fathers, huddle on "turned"
const OV_FAM = [800, 862, 926, 990, 1054, 1118, 1182];
function ov_family(t, o = {}) {
  const T = ov_T(), hud = ease((t - T.huddle) / 0.5), seen = ease((t - T.fathers - 0.35) / 0.4);
  OV_FAM.forEach((x0, i) => {
    const r = easeOut((t - T.rise[i]) / 0.5); if (r <= 0) return;
    const x = lerp(x0, lerp(x0, 990, 0.42), hud) + (i === 3 ? 0 : 0), y = VOID_LAND_Y(x) + 6 + (1 - r) * 110;
    ov_glow(x, VOID_LAND_Y(x0) - 30, 90, '255,232,170', 0.75 * (1 - ease((t - T.rise[i] - 0.25) / 0.8)));          // the light they rise out of
    const left = x < 990, look = t > T.fathers + 0.3 ? (left ? -1 : 1) : (i % 2 ? 1 : -1) * 0.6;
    const facing = t < T.fathers + 0.3 ? (i === 2 ? 1 : i === 3 ? -1 : i % 2 ? 1 : -1) : (hud > 0.5 ? (left ? 1 : -1) : (left ? -1 : 1));   // two of them turn to each other, then all to the fathers, then in to each other
    const crouch = hud > 0.4 && i % 3 !== 1;
    ov_rim(() => TITAN([1, 3, 5, 7, 2, 6, 9][i], { t, x, y, s: 0.2, flip: facing < 0, pose: crouch ? 'crouch' : 'stand', tilt: -0.35 * seen * (1 - 0.6 * hud) + (crouch ? 0.25 * hud : 0), look,
      L: poseAt(t, [[0, 'rest'], [T.born + 0.1 + i * 0.05, i === 2 ? 'wave' : 'rest'], [T.huddle, hud > 0 && i % 2 ? 'block' : 'rest']]), R: poseAt(t, [[0, 'rest'], [T.huddle, i % 2 ? 'rest' : 'block']]) }), 0.4, 6);
  });
}
// the newborns the first father pushes back into the earth: glowing bundles on the ground left of the knoll
const OV_B1 = [480, 628, 776];
function ov_babies1(t) {
  const T = ov_T(); if (t < T.v_father1 || t >= T.v_both) return;
  OV_B1.forEach((x, i) => {
    const sink = ease((t - T.sink0 - i * 0.08) / 0.85) * 150, y = VOID_LAND_Y(x) - 22 + sink;
    ov_glow(x, y, 130, '255,226,150', 0.7 - 0.3 * sink / 150);
    if (sink > 90) return;
    ov_baby(t, x, y, 1.12, i === 1 ? -0.06 : i ? 0.06 : -0.1, { eyes: t > T.press1 ? 'squeeze' : 'open', mouth: t > T.press1 ? 'cry' : 'calm', hand: t > T.babies - 0.1 ? 'reach' : 'wave', hair: ['#3a2a1a', '#5a3a1a', '#2a1a1a'][i] });
  });
}
// the earth cracking round them, their light seeping up through the cracks (drawn over the land)
const OV_CRACKS = [[480, [[-50, 8], [-20, 22], [-34, 46], [-12, 70]], [[30, 6], [50, 30], [70, 40]]], [628, [[-10, 10], [8, 34], [-6, 58], [14, 86]], [[40, 8], [62, 22]]], [776, [[-40, 6], [-60, 28], [-52, 52]], [[22, 10], [40, 36], [30, 60]]]];
function ov_cracks1(t, k = 1) {
  const T = ov_T(), u = ease((t - T.back) / 0.5); if (u <= 0) return; const tt = twos(t);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (const [x, ...lines] of OV_CRACKS) { const y0 = VOID_LAND_Y(x) + 2;
    for (const pts of lines) { const n = Math.max(2, Math.ceil(pts.length * u)), pp = [[x, y0], ...pts.slice(0, n).map(([dx, dy]) => [x + dx, y0 + dy])];
      P(pp, false); X.strokeStyle = '#000'; X.lineWidth = 7; X.stroke();
      P(pp, false); X.strokeStyle = `rgba(255,214,140,${(0.6 + 0.25 * Math.sin(tt * 3 + x)) * k})`; X.lineWidth = 2.6; X.stroke(); }
    ov_glow(x, y0 + 30, 70, '255,214,140', 0.3 * u * k * (0.75 + 0.25 * Math.sin(tt * 2.2 + x))); }
  X.restore();
}
// the Earth's face in the land below them: looks up at the hand, then screws her eyes shut on "inside the earth"
const OV_GAIA1 = [640, 912, 0.44];
function ov_gaia1(t) {
  const T = ov_T(), [x, y, s] = OV_GAIA1, shut = t > T.shut;
  X.save(); X.globalAlpha *= 0.72; const g = GAIA_FACE(t, x, y, s, { kind: 'hill', dark: 0.5, eyes: shut ? 'closed' : t > T.press1 ? 'big' : 'open', up: shut ? 0 : 0.8, look: -0.2, mouth: shut ? 'frown' : t > T.press1 ? 'O' : 'flat', brow: shut ? -1 : 0 });
  if (shut) { const u = easeOut((t - T.shut) / 0.2); X.save(); X.strokeStyle = shade(mixHex('#6a8a4a', '#1a2a2a', 0.5), 0.55); X.lineWidth = 3; X.lineCap = 'round';   // screwed shut: creases at the eye corners
    for (const [ex, ey] of g.eyes) for (const k of [-1, 1]) for (const j of [-1, 0, 1]) { const ox = ex + k * 22 * s * 2.2, oy = ey; X.beginPath(); X.moveTo(ox, oy + j * 6 * s * 2); X.lineTo(ox + k * 14 * s * 2 * u, oy + j * 12 * s * 2 * u); X.stroke(); }
    X.restore(); }
  X.restore(); return g;
}
// small glows under the king's hand in "both" (his children, kept down)
const OV_KGLOW = [1290, 1350, 1410];
function ov_kingGlows(t) { const T = ov_T(), q = Math.sin(Math.PI * clamp((t - T.kids) / 0.55)), dim = 1 - 0.5 * easeOut((t - T.push2) / 0.3);
  OV_KGLOW.forEach((x, i) => { const y = VOID_LAND_Y(x) + 8 - 26 * q * (0.6 + 0.4 * rnd(i)); ov_glow(x, y, 70, '255,226,150', (0.55 + 0.25 * q) * dim * (0.85 + 0.15 * Math.sin(twos(t) * 3 + i))); circ(x, y, 9); X.fillStyle = `rgba(255,240,200,${0.8 * dim})`; X.fill(); }); }
// the sunken babies' glow under the ground in "both" (left panel), straining up on "children", pressed down on "rising"
function ov_underGlow(t) { const T = ov_T(), q = Math.sin(Math.PI * clamp((t - T.kids) / 0.55)), dim = 1 - 0.45 * easeOut((t - T.push2) / 0.3);
  OV_B1.forEach((x, i) => ov_glow(x, VOID_LAND_Y(x) + 50 - 24 * q, 90, '255,214,140', (0.38 + 0.3 * q) * dim)); }
// the two sons in "fall": a small son with a curved blade under the giant, a second son raising a bolt under the king
function ov_sons(t) {
  const T = ov_T(), st = ease((t - T.straight) / 0.35), x1 = 610, x2 = 1290;
  const s1 = ov_rim(() => KRONOS({ t, x: x1, y: VOID_LAND_Y(x1) + 6, s: 0.3, flip: false, pose: st > 0.5 ? 'stand' : 'crouch', tilt: lerp(-0.35, -0.12, st),
    L: poseAt(t, [[0, 'up'], [T.slash - 0.2, 'throw'], [T.slash + 0.05, 'reach'], [T.straight, 'fist']], 0.2), R: poseAt(t, [[0, 'fist'], [T.straight, 'rest']]) }), 0.5, 7);
  const sh = s1.hands[0]; ov_sil(() => SICKLE(sh[0], sh[1], 0.32, t < T.slash ? -1.2 : t < T.straight ? 0.9 : -0.25));
  const s2 = ov_rim(() => ZEUS({ t, x: x2, y: VOID_LAND_Y(x2) + 6, s: 0.34, flip: true, pose: st > 0.5 ? 'stand' : 'crouch', tilt: lerp(-0.4, -0.15, st),
    R: poseAt(t, [[0, 'rest'], [T.strike - 0.3, 'up'], [T.straight + 0.15, 'cheer']], 0.25), L: poseAt(t, [[0, 'fist'], [T.straight, 'rest']]) }), 0.5, 7);
  const bh = s2.hands[1]; BOLT(t, bh[0], bh[1], 0.32, -0.2, { flare: t > T.strike - 0.1 && t < T.strike + 0.4 ? 1 : 0.3 });
  return { s1, s2 };
}
// the pit opening under the king (a dark hole with a faint red rim)
function ov_pit(t) { const T = ov_T(), u = easeOut((t - T.strike - 0.1) / 0.3); if (u <= 0) return; const x = OV_KING.x + 30, y = VOID_LAND_Y(OV_KING.x) + 14;
  ov_glow(x, y, 220 * u, '200,70,40', 0.35); ell(x, y, 190 * u, 34 * u); X.fillStyle = '#000'; X.fill(); X.lineWidth = 3; X.strokeStyle = `rgba(230,110,60,${0.6 * u})`; X.stroke();
  for (let i = 0; i < 8; i++) { const a = rnd(i * 3) * Math.PI * 2, d = t - T.strike - 0.1; if (d > 0.8) break; circ(x + Math.cos(a) * 160 * u + Math.cos(a) * 80 * d, y - 140 * d + 300 * d * d, 6); X.fillStyle = '#050508'; X.fill(); } }
// the light of the dusk land at t (one function so cuts agree)
function ov_land(t) {
  const T = ov_T(), u = clamp((t - T.nothing) / 1.2), dusk = ease((t - T.nothing - 0.3) / 1.4), dark = ease((t - T.turned) / 0.8) * 0.5 + ease((t - T.v_father1) / 1) * 0.15;
  let tint = mixHex(mixHex('#b4b4c0', '#e0a070', dusk), '#8a6a8a', dark), sky = 0.75 * ease(u) - 0.2 * dark;
  if (t >= T.v_fall) { tint = mixHex('#8a6a8a', '#e8b47a', ease((t - T.straight) / 0.6)); sky = lerp(0.5, 0.8, ease((t - T.straight) / 0.6)); }
  return { land: u, sky, tint, seam: 0.3 + 0.25 * u, glow: 0.5, peaks: u, peaksA: 0.2, mist: 1 - u * 0.7, hollow: u, grass: u, stars: 0.35 * dark };
}
function ov_landPlace(t, o = {}) {
  const T = ov_T(), L = ov_land(t), out = {};
  PLACES.void(t, { ...L, ...(o.light || {}),
    back: () => {
      if (o.giant !== false && t >= T.fathers) out.giant = ov_giant(t, ov_giantAt(t));
      if (o.king !== false) out.king = ov_king(t);
      if (o.babies) ov_babies1(t);
      if (o.family) ov_family(t);
    },
    cast: () => { if (o.cracks) ov_cracks1(t); if (o.gaia) out.gaia = ov_gaia1(t); if (o.under) ov_underGlow(t); if (o.kglow) ov_kingGlows(t); if (o.pit) ov_pit(t); if (o.sons) out.sons = ov_sons(t); },
    front: () => { dust(t, 30, 'rgba(255,230,190,.35)', -200, 300, 2300, 500, 10, 21); } });
  return out;
}

// ---------- 3b. the torchlit hall wall (father2) ----------
// the torch on the left throws the king's shadow (head and shoulders) big on the wall to the right; his hands and the mother's arm are
// in the foreground (the same stone hall as c4_first)
const OVH_TORCH = [330, 340], OVH_SH = { x: 1180, y: 1300, s: 2.65 }, OVH_B = [960, 772], OVH_BS = 2.5;
function ov_hallLight(t) { const T = ov_T(), tt = twos(t); return (0.92 + 0.06 * Math.sin(tt * 13) + 0.04 * Math.sin(tt * 7.3)) * (1 - 0.32 * Math.sin(Math.PI * clamp((t - T.gulp) / 0.7))); }
function ov_hallWall(t) {
  const L = ov_hallLight(t), [tx, ty] = OVH_TORCH;
  X.fillStyle = mixC('#2a2024', '#5c4636', L); X.fillRect(-300, -300, 2600, 1700);
  for (let r = 0; r < 12; r++) for (let c = -1; c < 11; c++) { const x = c * 220 + (r % 2) * 110, y = r * 108 - 40;                // the stone blocks
    rr(x + 4, y + 4, 212, 100, 8); X.fillStyle = mixC('#2e2428', '#6a5242', L * (0.82 + 0.18 * rnd(r * 13 + c))); X.fill(); }
  const g = X.createRadialGradient(tx, ty, 30, tx, ty, 1700); g.addColorStop(0, `rgba(255,178,96,${0.55 * L})`); g.addColorStop(0.5, `rgba(255,150,80,${0.2 * L})`); g.addColorStop(1, 'rgba(40,20,20,0)'); X.fillStyle = g; X.fillRect(-300, -300, 2600, 1700);
  const v = X.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(10,6,8,.3)'); v.addColorStop(0.45, 'rgba(10,6,8,0)'); v.addColorStop(1, 'rgba(10,6,8,.45)'); X.fillStyle = v; X.fillRect(-300, -300, 2600, 1700);
}
function ov_hallTorch(t) { const [tx, ty] = OVH_TORCH, T = ov_T(), gut = Math.sin(Math.PI * clamp((t - T.gulp) / 0.7));
  rr(tx - 30, ty + 58, 60, 18, 6); X.fillStyle = '#1c1416'; X.fill(); line(tx, ty + 76, tx - 40, ty + 130, 9, '#1c1416');        // the iron bracket
  torch(t, tx, ty, 1.5 - 0.5 * gut, 3); dust(t, 18, 'rgba(255,200,120,.6)', tx - 140, ty - 260, 280, 260, 30, 9);
  if (gut > 0) for (let i = 0; i < 3; i++) { const u = (twos(t) * 0.8 + i / 3) % 1; ell(tx + Math.sin(u * 6 + i) * 12, ty - 70 - u * 160, 16 + u * 26, 12 + u * 14); X.fillStyle = `rgba(40,34,36,${0.5 * gut * (1 - u)})`; X.fill(); } }
// the king's shadow on the wall: crowned head and shoulders, one flat tone; head back after the bundle is lifted out of frame, the throat working
function ov_hallShadow(t) {
  const T = ov_T(), S = OVH_SH, back = easeOut((t - T.headBack) / 0.35) * (1 - ease((t - T.whole - 0.1) / 0.6)), lean = 0.05 * back;
  const gb = t > T.gulp && t < T.gulp + 0.55 ? Math.sin((t - T.gulp) / 0.55 * Math.PI) : 0;
  const sx = S.x + Math.sin(twos(t) * 13) * 6, lift = ease((t - T.lift0) / 0.3) * (1 - ease((t - T.empty0) / 0.4));
  X.save(); X.filter = 'brightness(0) invert(13%) sepia(45%) blur(3px)';
  const g = ov_turn(sx, S.y, lean, () => KRONOS({ t, x: sx, y: S.y, s: S.s, flip: true, crown: 'dark', L: ov_mix2([0.32, 0.8], [0.5, -0.9], lift), R: ov_mix2([0.22, 0.85], [0.4, -0.95], lift), tilt: -0.62 * back + 0.12 * gb, blink: false }));
  if (gb > 0) { const [hx, hy] = g.head, R = g.R; ell(hx + R * 0.15, hy + R * (1.0 + 0.6 * clamp((t - T.gulp) / 0.55)), R * 0.5, R * 0.3); X.fill(); }   // the throat: a lump sliding down the front of the neck
  X.restore();
  return g;
}
// the king's big hands in the foreground (slate sleeves from the bottom); they lift the bundle out of the frame, then come down empty
function ov_hallHands(t) {
  const T = ov_T(), lift = easeIn((t - T.lift0) / (T.lift1 - T.lift0)), down = easeOut((t - T.empty0) / (T.empty1 - T.empty0)), empty = t > T.lift1;
  const by = empty ? lerp(-500, OVH_B[1] + 70, down) : OVH_B[1] - lift * 1300 + Math.sin(twos(t) * 3) * 4, bx = OVH_B[0] + (empty ? 0 : lift * 60);
  if (empty && down <= 0) return { by, bx, baby: false };
  const robe = '#4a5060', rd = shade(robe, 0.6), skin = '#c9a27e', sd = shade(skin, 0.55);
  const hands = [[bx - 118, by + 34, 820, 1400], [bx + 92, by + 40, 1180, 1400]];
  for (const [hx, hy, sx, sy] of hands) { line(sx, sy, hx, hy + 50, 170, rd); line(sx, sy, hx, hy + 50, 154, robe); rr(hx - 70, hy + 34, 140, 34, 12); X.fillStyle = '#2e323c'; X.fill(); }   // sleeves + cuffs
  for (const [hx, hy] of hands) { ell(hx, hy, 58, 48); X.fillStyle = skin; X.fill(); X.lineWidth = 6; X.strokeStyle = sd; X.stroke(); }
  return { by, bx, baby: !empty, hands, empty, skin, sd };
}
function ov_hallFingers(h, t) {                                                         // fingers curled over the cloth (holding), or spread open (empty)
  if (!h.hands) return; const tt = twos(t);
  h.hands.forEach(([hx, hy], i) => { const k = i ? -1 : 1;
    for (let j = 0; j < 4; j++) { const a = h.empty ? -Math.PI / 2 + k * (-0.45 + j * 0.3) + Math.sin(tt * 9 + j) * 0.04 : -Math.PI / 2 + k * (0.15 + j * 0.2), L = h.empty ? 78 : 62;
      const ex = hx + Math.cos(a) * L, ey = hy + Math.sin(a) * L; line(hx, hy, ex, ey, 30, h.sd); line(hx, hy, ex, ey, 23, h.skin); }
    const ta = -Math.PI / 2 + k * (h.empty ? -0.95 : 1.1); line(hx, hy, hx + Math.cos(ta) * 60, hy + Math.sin(ta) * 60, 30, h.sd); line(hx, hy, hx + Math.cos(ta) * 60, hy + Math.sin(ta) * 60, 23, h.skin); });
}
// the mother's arm (Rhea: terracotta sleeve, arm only) up from the bottom-left corner: her hand on the bundle, reaching after it, then sinking into a fist
function ov_hallMother(t) {
  const T = ov_T(), tt = twos(t), reach = easeOut((t - T.lift0 - 0.04) / 0.3), sink = ease((t - T.whole - 0.05) / 0.6);
  const ix = (a, b, c) => lerp(lerp(a, b, reach), c, sink);
  let hx = ix(770, 860, 610), hy = ix(736, 300, 990); const sx = -140, sy = 1220;
  const qv = reach > 0.9 && sink < 0.5 ? Math.sin(tt * 40) * 4 : 0; hx += qv;
  const fb = Math.atan2(hy - sy, hx - sx) + 0.22, ex = hx - Math.cos(fb) * 280, ey = hy - Math.sin(fb) * 280;   // elbow: one forearm (280 px) back from the hand, slightly bent
  const robe = '#9c3b32', skin = '#e0b48c', sk2 = shade(skin, 0.55);
  const a = Math.atan2(hy - ey, hx - ex), cx = hx + Math.cos(a) * 30, cy = hy + Math.sin(a) * 30, fist = sink > 0.6, open = reach > 0.5 && !fist;
  line(ex, ey, hx, hy, 66, sk2); line(ex, ey, hx, hy, 56, skin);                                                       // her bare forearm (skin), drawn under the sleeve
  const ua = Math.atan2(ey - sy, ex - sx), cfx = ex + Math.cos(ua) * 20, cfy = ey + Math.sin(ua) * 20;
  line(sx, sy, cfx, cfy, 132, shade(robe, 0.6)); line(sx, sy, cfx, cfy, 118, robe);                                   // the wide terracotta sleeve to the elbow
  for (let k = 0; k < 3; k++) line(lerp(sx, cfx, 0.35 + k * 0.2) - 30, lerp(sy, cfy, 0.35 + k * 0.2), lerp(sx, cfx, 0.45 + k * 0.2) + 20, lerp(sy, cfy, 0.45 + k * 0.2) - 10, 5, shade(robe, 0.7));   // folds
  X.save(); X.translate(cfx, cfy); X.rotate(ua); ell(0, 0, 26, 74); X.fillStyle = shade(robe, 0.75); X.fill(); X.lineWidth = 5; X.strokeStyle = '#d8a93a'; X.stroke(); X.restore();   // the cuff, gold-edged
  line(hx - Math.cos(a) * 18, hy - Math.sin(a) * 18, hx - Math.cos(a) * 4, hy - Math.sin(a) * 4, 62, '#d8a93a');                       // her gold bracelet at the wrist
  for (let j = 0; j < 4; j++) { const fa = a + (j - 1.5) * (fist ? 0.22 : open ? 0.36 : 0.26), L = fist ? 26 : 62, fx = cx + Math.cos(fa) * L, fy = cy + Math.sin(fa) * L;
    line(cx, cy, fx, fy, 24, sk2); line(cx, cy, fx, fy, 18, skin); }
  const ta = a - (open ? 1.25 : 0.9); line(cx, cy, cx + Math.cos(ta) * 46, cy + Math.sin(ta) * 46, 24, sk2); line(cx, cy, cx + Math.cos(ta) * 46, cy + Math.sin(ta) * 46, 18, skin);
  circ(cx, cy, 38); X.fillStyle = skin; X.fill(); X.lineWidth = 5; X.strokeStyle = sk2; X.stroke();
}

// ---------- 3c. the dawn island (child) ----------
const OVC_ISLE = [[-300, 1200], [-120, 820], [120, 560], [300, 360], [450, 250], [560, 268], [700, 360], [840, 420], [980, 450], [1080, 486], [1190, 548], [1300, 612], [1400, 660], [1500, 700], [1610, 752], [1760, 790], [2300, 820]];
const OVC_CAVE = { x: 1010, base: 640, top: 520 }, OVC_ROCK = { x: 1450, top: 640 }, OVC_SEA = 708, OVC_FAR = { x: 1800, top: 612 };
function ov_poly(pts, x) { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])); return pts[pts.length - 1][1]; }
function ov_ledgeY(x) { return x < OVC_ROCK.x - 70 ? lerp(OVC_CAVE.base, 668, clamp((x - OVC_CAVE.x) / (OVC_ROCK.x - 70 - OVC_CAVE.x))) : OVC_ROCK.top + 4; }
function ov_pine(tt, x, y, h, i, col) { const sw = Math.sin(tt * 1.6 + i) * 3; X.fillStyle = col; P([[x - h * 0.06, y], [x + h * 0.06, y], [x + h * 0.05, y - h * 0.2]]); X.fill();
  for (let k = 0; k < 3; k++) { const yy = y - h * (0.15 + k * 0.28), w = h * (0.32 - k * 0.08); P([[x - w + sw * (k + 1) * 0.3, yy], [x + sw * (k + 1) * 0.5, yy - h * 0.42], [x + w + sw * (k + 1) * 0.3, yy]]); X.fill(); } }
const OVC_PINES = [[200, 0.9], [330, 1.1], [400, 0.8], [620, 1.0], [700, 0.9], [780, 1.2], [880, 0.95], [920, 0.8], [1120, 1.0], [1180, 0.85], [1250, 0.9], [520, 0.7], [250, 0.75]];
function ov_dawnSet(t, o = {}) {
  const T = ov_T(), tt = twos(t), sun = ease((t - T.v_child) / 3.2);
  skyGrad('#3c4a7e', '#d898a0', '#ffd6a0', -300, OVC_SEA);
  const sy = lerp(760, 690, sun); ov_glow(1650, sy, 900, '255,214,150', 0.5 + 0.2 * sun);
  for (let i = 0; i < 9; i++) { const a = -Math.PI + 0.25 + i * 0.33 + Math.sin(t * 0.2) * 0.02; X.save(); X.globalAlpha = 0.07 + 0.04 * sun; P([[1650, sy], [1650 + Math.cos(a) * 1400, sy + Math.sin(a) * 1400], [1650 + Math.cos(a + 0.08) * 1400, sy + Math.sin(a + 0.08) * 1400]]); X.fillStyle = '#fff2c8'; X.fill(); X.restore(); }   // rays
  circ(1650, sy, 62); X.fillStyle = '#fff4d8'; X.fill();
  X.fillStyle = 'rgba(255,236,220,.55)'; for (let i = 0; i < 5; i++) { const cx = ((i * 520 + t * 10) % 2700) - 300; ell(cx, 150 + i * 60, 190, 18); X.fill(); }   // thin dawn clouds
  // the far dark mountain across the sea (his father's), under a dark cloud
  P([[OVC_FAR.x - 260, OVC_SEA + 2], [OVC_FAR.x - 60, OVC_FAR.top + 20], [OVC_FAR.x, OVC_FAR.top], [OVC_FAR.x + 70, OVC_FAR.top + 26], [OVC_FAR.x + 320, OVC_SEA + 2]]); X.fillStyle = '#2c2436'; X.fill();
  { const fl = Math.max(0, 1 - Math.abs(((t - T.v_child) % 1.4) - 0.5) / 0.08);                                     // a dark storm cloud over it, flickering inside
    ov_glow(OVC_FAR.x, OVC_FAR.top - 70, 140, '200,190,255', 0.5 * fl);
    X.fillStyle = 'rgba(42,34,54,.92)'; for (let i = 0; i < 9; i++) { circ(OVC_FAR.x - 150 + i * 38 + Math.sin(t * 0.6 + i) * 4, OVC_FAR.top - 64 - Math.sin(i / 8 * Math.PI) * 46 + (i % 2) * 8, 34 + 16 * Math.sin(i / 8 * Math.PI)); X.fill(); }
    rr(OVC_FAR.x - 190, OVC_FAR.top - 66, 380, 34, 17); X.fill(); }
  // the sea, glinting
  const gs = X.createLinearGradient(0, OVC_SEA, 0, 1200); gs.addColorStop(0, '#c89aa8'); gs.addColorStop(1, '#4a4a78'); X.fillStyle = gs; X.fillRect(-300, OVC_SEA, 2600, 600);
  for (let i = 0; i < 60; i++) { const y = OVC_SEA + 6 + Math.pow(rnd(i * 3), 1.6) * 360, x = ((rnd(i) * 2400 + tt * (12 + 10 * rnd(i * 5))) % 2400) - 200, w = 10 + 30 * rnd(i * 7) * (1 + (y - OVC_SEA) / 200);
    line(x, y, x + w, y, 3, `rgba(255,236,200,${(0.3 + 0.5 * Math.abs(Math.sin(tt * 2 + i))) * (x > 1300 ? 1 : 0.55)})`); }
  // the island mountain: lit by the dawn on its right side
  const gi = X.createLinearGradient(200, 0, 1600, 0); gi.addColorStop(0, '#2e2636'); gi.addColorStop(1, '#6a5266'); X.fillStyle = gi;
  P([...OVC_ISLE, [2300, 1400], [-300, 1400]]); X.fill();
  X.strokeStyle = 'rgba(255,214,170,.55)'; X.lineWidth = 4; P(OVC_ISLE.filter(p => p[0] > 450), false); X.stroke();
  // foam on the shore round the rock
  for (let i = 0; i < 5; i++) { const u = (t * 0.4 + i / 5) % 1, x = 1540 + i * 70 + u * 30; X.strokeStyle = `rgba(255,246,236,${0.7 * (1 - u)})`; X.lineWidth = 3; X.beginPath(); X.arc(x, ov_poly(OVC_ISLE, x) + 8, 26 + 18 * u, Math.PI * 1.05, Math.PI * 1.7); X.stroke(); }
  // the ledge path and the shore rock
  X.strokeStyle = 'rgba(30,22,34,.6)'; X.lineWidth = 10; X.beginPath(); for (let x = OVC_CAVE.x; x <= OVC_ROCK.x - 60; x += 20) X.lineTo(x, ov_ledgeY(x) + 6); X.stroke();
  const R0 = OVC_ROCK, rk = [[R0.x - 120, 772], [R0.x - 104, R0.top + 52], [R0.x - 76, R0.top + 18], [R0.x - 40, R0.top + 2], [R0.x + 6, R0.top - 4], [R0.x + 46, R0.top + 6], [R0.x + 80, R0.top + 34], [R0.x + 96, R0.top + 70], [R0.x + 128, 772]];
  P(rk); X.fillStyle = '#2a1f2c'; X.fill(); X.strokeStyle = 'rgba(255,206,160,.6)'; X.lineWidth = 4; P(rk.slice(4, 8), false); X.stroke();   // the shore rock, its sea side lit
  P([[R0.x - 60, R0.top + 40], [R0.x - 30, R0.top + 70], [R0.x - 44, R0.top + 104]], false); X.strokeStyle = '#1a121c'; X.lineWidth = 3; X.stroke();
  // the Earth's face in the mountainside, watching him go
  if (o.gaia) GAIA_FACE(t, 560, 560, 0.36, o.gaia);
  // pines (sway on twos), the cave mouth
  for (const [x, k] of OVC_PINES) ov_pine(tt, x, ov_poly(OVC_ISLE, x) + 70 + 60 * k, 120 * k, x, '#1a1420');
  const C = OVC_CAVE; X.beginPath(); X.moveTo(C.x - 64, C.base); X.quadraticCurveTo(C.x - 70, C.top, C.x, C.top - 6); X.quadraticCurveTo(C.x + 70, C.top, C.x + 64, C.base); X.closePath(); X.fillStyle = '#07050a'; X.fill();
  X.strokeStyle = '#1c1420'; X.lineWidth = 8; X.stroke();
}
function ov_child(t) {                                                                   // the boy (young Zeus, a silhouette): bursts out of the cave, runs, stops on the rock
  const T = ov_T(); if (t < T.run0) return null;
  const u = clamp((t - T.run0) / (T.run1 - T.run0)), x = lerp(OVC_CAVE.x - 8, OVC_ROCK.x, 1 - Math.pow(1 - u, 1.5)), run = u < 0.97, sw = Math.sin(twos(t) * 3.6 * Math.PI) * 0.4;
  const stare = ease((t - T.stare) / 0.3), fist = ease((t - T.father) / 0.3);
  return ov_rim(() => ZEUS({ t, x, y: ov_ledgeY(x) + 2, s: 0.38, young: true, walk: run ? 3.6 : 0, look: 1, tilt: run ? 0.12 : lerp(0.05, -0.1, stare),
    L: run ? [0.25 + sw, 0.5] : poseAt(t, [[0, 'rest'], [T.stare, 'fist']], 0.3), R: run ? [0.25 - sw, 0.5] : poseAt(t, [[0, 'rest'], [T.father, 'fist']], 0.3) }), 0.55, 8);
}
function ov_birdsBurst(t, t0) {                                                          // small birds burst up out of the pines on "escaped"
  const d = t - t0; if (d < 0 || d > 3) return; const tt = twos(t);
  X.strokeStyle = '#1a1420'; X.lineWidth = 4; X.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const ang = -Math.PI / 2 + (rnd(i * 3.3) - 0.5) * 1.8, v = 220 + 140 * rnd(i * 1.9), x = 1150 + (rnd(i) - 0.5) * 180 + Math.cos(ang) * v * d, y = 560 + Math.sin(ang) * v * d * (1 - 0.15 * d), f = Math.sin(tt * 22 + i) * 9;
    X.beginPath(); X.moveTo(x - 12, y - f); X.quadraticCurveTo(x - 5, y - 6, x, y); X.quadraticCurveTo(x + 5, y - 6, x + 12, y - f); X.stroke(); }
}

// ---------- 3d. the burning plain between the two mountains (war, clash) ----------
const OVW_OTH = [[-400, 900], [-100, 600], [150, 380], [330, 262], [420, 300], [560, 420], [700, 560], [840, 700], [980, 860]];
const OVW_OLY = [[930, 880], [1100, 720], [1260, 560], [1420, 360], [1600, 190], [1700, 240], [1900, 480], [2100, 680], [2400, 900]];
function ov_warSky(t, fl) {
  skyGrad('#1c0e14', '#6a2418', '#d85a26', -300, 880); const tt = twos(t);
  X.fillStyle = 'rgba(30,14,18,.55)'; for (let i = 0; i < 7; i++) { const x = ((i * 430 + t * 26) % 2800) - 400; ell(x, 120 + (i % 3) * 70, 320, 60); X.fill(); }   // rolling smoke clouds
  if (fl > 0) { X.fillStyle = `rgba(230,236,255,${0.35 * fl})`; X.fillRect(-300, -300, 2600, 1700); }
}
function ov_smoke(t, n, x0, w, y0, a, seed) { const tt = twos(t); for (let i = 0; i < n; i++) { const u = (tt * 0.12 + rnd(i + seed)) % 1, x = x0 + rnd(i * 3 + seed) * w + Math.sin(tt * 0.6 + i) * 30 + u * 60, y = y0 - u * 520;
  ell(x, y, 60 + 120 * u, 40 + 70 * u); X.fillStyle = `rgba(36,24,26,${a * (1 - u)})`; X.fill(); } }
function ov_fires(t, n, x0, w, y0, h, s = 1, seed = 3) { const tt = twos(t); for (let i = 0; i < n; i++) { const x = x0 + rnd(i * 5 + seed) * w, y = y0 + rnd(i * 7 + seed) * h, f = 1 + 0.25 * Math.sin(tt * 11 + i * 2), k = s * (0.6 + 0.6 * rnd(i * 9));
  ov_glow(x, y - 20 * k, 90 * k, '255,140,60', 0.35); P([[x - 22 * k, y], [x - 10 * k, y - 40 * k * f], [x, y - 64 * k * f], [x + 12 * k, y - 36 * k * f], [x + 22 * k, y]]); X.fillStyle = '#ff8a3a'; X.fill();
  P([[x - 10 * k, y], [x, y - 32 * k * f], [x + 10 * k, y]]); X.fillStyle = '#ffe08a'; X.fill(); } }
function ov_crest(g) { const [hx, hy] = g.head, R = g.R; X.beginPath(); X.moveTo(hx - R * 0.9, hy - R * 0.55); X.quadraticCurveTo(hx, hy - R * 1.9, hx + R * 0.9, hy - R * 0.55); X.lineTo(hx + R * 0.4, hy - R * 0.9); X.quadraticCurveTo(hx, hy - R * 1.2, hx - R * 0.4, hy - R * 0.9); X.fill(); }   // an iron helmet's crest
function ov_warSet(t, fl) {
  const T = ov_T(), tt = twos(t);
  ov_warSky(t, fl);
  ov_bolt(t, 200, -200, 700, 520, T.bigSky, 41, 1.5, 0.55, 4); ov_bolt(t, 1900, -200, 1240, 560, T.bigSky + 0.06, 53, 1.3, 0.5, 3);   // the whole sky cracks open on "sky"
  // Olympus (right): bright, snow on top, a golden glow; Othrys (left): dark with a red rim
  ov_glow(1600, 260, 520, '255,230,160', 0.45);
  P([...OVW_OLY, [2400, 1400], [930, 1400]]); const go = X.createLinearGradient(0, 190, 0, 900); go.addColorStop(0, '#d6d2e2'); go.addColorStop(1, '#6a6478'); X.fillStyle = go; X.fill();
  P([[1470, 300], [1600, 190], [1700, 240], [1780, 330], [1700, 300], [1640, 330], [1560, 300], [1500, 330]]); X.fillStyle = '#f6f4fa'; X.fill();
  P([...OVW_OTH, [980, 1400], [-400, 1400]]); X.fillStyle = '#1e1216'; X.fill(); X.strokeStyle = 'rgba(255,110,60,.55)'; X.lineWidth = 4; P(OVW_OTH.slice(2), false); X.stroke();
  // the plain between them, burning
  X.fillStyle = '#2a1410'; X.beginPath(); X.moveTo(-400, 1400); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, 862 + 10 * Math.sin(x * 0.01)); X.lineTo(2400, 1400); X.fill();
  ov_smoke(t, 12, 700, 600, 860, 0.5, 5); ov_fires(t, 16, 650, 700, 870, 180, 0.9);
}
function ov_warPeople(t) {
  const T = ov_T(), lg = ease((t - T.lunge) / 0.25), out = {};
  ov_rim(() => { [[480, 0], [540, 1], [600, 2], [660, 3], [720, 4], [780, 0], [430, 2]].forEach(([x, i], k) => {          // iron-helmeted Titans on Othrys's right shoulder, facing right
    const xx = x + 18 * lg, y = ov_poly(OVW_OTH, xx) + 4, g = TITAN([1, 2, 3, 4][i % 4], { t, x: xx, y, s: 0.14, helmet: '#4a4a58', L: lg > 0.5 ? 'point' : 'rest', R: 'fist' });
    ov_crest(g); line(g.hands[1][0], g.hands[1][1] + 20, g.hands[1][0] + 30, g.hands[1][1] - 70, 4, '#000'); }); return 0; }, 0.35, 6);
  out.kronos = ov_rim(() => KRONOS({ t, x: 330, y: 266, s: 0.17, crown: 'dark', R: poseAt(t, [[0, 'rest'], [T.throw + 0.2, 'fist'], [T.boltHit, 'point']], 0.3), L: 'fist', tilt: 0.1 }), 0.45, 6);
  ov_rim(() => { [[1170, 0], [1230, 1], [1290, 2], [1350, 3], [1410, 4]].forEach(([x, i]) => { const xx = x - 18 * lg, y = ov_poly(OVW_OLY, xx) + 4;     // the young gods on Olympus's left shoulder, facing left
    const fn = [HADES, POSEIDON, HESTIA, DEMETER, HERA][i]; const g = fn({ t, x: xx, y, s: 0.14, flip: true, L: lg > 0.5 ? 'point' : 'rest', R: 'rest' }); line(g.hands[0][0], g.hands[0][1] + 20, g.hands[0][0] - 30, g.hands[0][1] - 70, 4, '#000'); }); return 0; }, 0.35, 6);
  out.zeus = ov_rim(() => ZEUS({ t, x: 1600, y: 194, s: 0.18, flip: true, R: poseAt(t, [[0, 'up'], [T.throw - 0.25, 'throw'], [T.throw + 0.08, 'point'], [T.throw + 0.7, 'up']], 0.2), L: 'fist' }), 0.5, 7);
  if (t < T.throw + 0.05 || t > T.throw + 0.6) BOLT(t, out.zeus.hands[1][0], out.zeus.hands[1][1], 0.2, -0.3, { flare: 0.6 });
  // three many-armed giants heaving boulders from the right (on the plain at the foot of Olympus)
  [[1010, 0], [1180, 1], [1350, 2]].forEach(([x, i]) => { const th = clamp((t - T.rocks - i * 0.1) / 0.35), y = 872;
    const g = ov_rim(() => HUNDRED(i, { t, x, y, s: 0.32, flip: true, spread: 0.5 + 0.3 * Math.sin(twos(t) * 2 + i), L: th < 1 ? 'up' : 'point', R: th < 1 ? 'up' : 'rest' }), 0.35, 8);
    const hx = (g.hands[0][0] + g.hands[1][0]) / 2, hy = Math.min(g.hands[0][1], g.hands[1][1]) - 30;
    if (th < 1) ov_sil(() => ROCK(hx, hy - th * 30, 0.42, 3 + i));
    const d = t - T.rocks - i * 0.1 - 0.35; if (d > 0 && d < 1.2) { const u = d / 1.2, rx = lerp(hx, 560 + i * 70, u), ry = lerp(hy, ov_poly(OVW_OTH, 560 + i * 70) - 10, u) - Math.sin(u * Math.PI) * 260;
      ov_sil(() => ROCK(rx, ry, 0.42, 3 + i)); }
    if (d >= 1.2 && d < 1.8) { const x2 = 560 + i * 70, y2 = ov_poly(OVW_OTH, x2); ov_glow(x2, y2, 120, '255,170,90', 0.6 * (1 - (d - 1.2) / 0.6)); dust(t, 10, 'rgba(60,40,36,.6)', x2 - 80, y2 - 80, 160, 80, 40, 7 + i); } });
  return out;
}
// the clash: a low angle on the plain, the far mountains small on the low horizon
const OVK_GROUND = 968;
function ov_clashSet(t, fl) {
  const T = ov_T();
  ov_warSky(t, fl);
  P([[-100, 912], [140, 752], [260, 700], [380, 760], [620, 912]]); X.fillStyle = '#1e1216'; X.fill();                        // Othrys, small and far, left
  ov_glow(1700, 700, 260, '255,230,160', 0.4); P([[1420, 912], [1600, 720], [1700, 660], [1800, 720], [2040, 912]]); X.fillStyle = '#b8b2c6'; X.fill();   // Olympus, right
  P([[1660, 690], [1700, 660], [1740, 690], [1715, 684], [1690, 700]]); X.fillStyle = '#f6f4fa'; X.fill();
  ov_smoke(t, 10, -200, 2300, 920, 0.45, 11);
  X.fillStyle = '#2a1410'; X.beginPath(); X.moveTo(-400, 1400); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, 912 + 6 * Math.sin(x * 0.013)); X.lineTo(2400, 1400); X.fill();
  ov_fires(t, 9, -100, 2100, 925, 30, 0.7, 9);
}
function ov_ranks(t) {
  const T = ov_T(), run = clamp((t - T.charge) / (T.slam - T.charge)), push = t > T.slam ? Math.sin((t - T.slam) * 9) * 6 * Math.exp(-(t - T.slam) * 1.2) : 0, bk = t > T.slam ? 14 * Math.exp(-(t - T.slam) * 8) : 0;
  const flinch = t > T.clashBolt && t < T.clashBolt + 0.35 ? Math.sin((t - T.clashBolt) / 0.35 * Math.PI) : 0;
  const shields = [];
  const rank = (xs, x1s, flip, fn) => [...xs.keys()].reverse().forEach(k => { const x0 = xs[k], x = lerp(x0, x1s[k], ease(run)) + (flip ? -1 : 1) * (push - bk), walk = run > 0 && run < 1 ? 3.2 : 0, sc = 0.62 - 0.07 * (k > 0);
    const g = ov_rim(() => fn(k, { t, x, y: OVK_GROUND + 8 - 6 * (k > 0), s: sc, flip, walk, tilt: -0.1 + 0.25 * flinch, L: 'present', R: run >= 1 ? 'reach' : 'throw' }), 0.45, 8);
    shields.push([g.hands[0], flip, sc, g]); });
  rank([330, 170, 10], [850, 680, 510], false, (k, o) => { const g = TITAN([1, 3, 4][k], { ...o, helmet: '#4a4a58' }); ov_sil(() => ov_crest(g)); return g; });
  rank([1620, 1780, 1940], [1070, 1240, 1410], true, (k, o) => [HADES, POSEIDON, HERA][k](o));
  ov_sil(() => { for (const [h, flip, sc, g] of shields) { SHIELD(h[0] + (flip ? -1 : 1) * 22 * sc, h[1], 0.9 * sc / 0.5, 0);                // shields on the front arms; spears from the back hands
    const sp = g.hands[1], dir = flip ? -1 : 1, tg = t > T.slam ? 0.55 + Math.sin(twos(t) * 10) * 0.05 : 0.95; line(sp[0] - dir * 60, sp[1] + 60 * tg, sp[0] + dir * 250 * sc / 0.5, sp[1] - 220 * tg * sc / 0.5, 9, '#000'); } return 0; });
  return { run };
}

// ---------- 3e. the dusk hillside (poet, title) ----------
const OVP_HILL = [[-400, 930], [0, 880], [300, 838], [520, 812], [700, 830], [900, 872], [1200, 918], [1600, 944], [2400, 968]];
const OVP_POET = 520, OVP_MT = [{ x: 1010, top: 610, w: 230, col: '#2a2638' }, { x: 1250, top: 585, w: 250, col: '#4a4a66' }];
function ov_poetSet(t, o = {}) {
  const T = ov_T(), tt = twos(t);
  skyGrad('#2a2c58', '#a8687a', '#f4b47c', -300, 800);
  const last = T.flashes[T.flashes.length - 1], lf = t > last && t < last + 0.5 ? 1 - (t - last) / 0.5 : 0;
  X.fillStyle = `rgba(255,214,190,${0.25 + 0.5 * lf})`; for (let i = 0; i < 6; i++) { const cx = ((i * 470 + t * 9) % 2900) - 400; ell(cx, 380 + (i % 3) * 55, 260, 26); X.fill(); }   // long dusk clouds, lit by the last flash
  for (const [i, m] of OVP_MT.entries()) { P([[m.x - m.w * 1.6, 800], [m.x - m.w * 0.3, m.top + 40], [m.x, m.top], [m.x + m.w * 0.35, m.top + 44], [m.x + m.w * 1.6, 800]]); X.fillStyle = m.col; X.fill(); }
  // the faint silent lightning still flickering between them
  T.flashes.forEach((f, k) => { ov_glow(1130, 560, 260, '220,226,255', t > f && t < f + 0.3 ? 0.4 * (1 - (t - f) / 0.3) : 0); X.save(); X.globalAlpha = 0.5; ov_bolt(t, 1110 + (k % 2) * 40, 470, 1130, 690, f, 60 + k, 0.35, 0.25, 1); X.restore(); });
  ov_embers(t, 26, 900, 500, 420, 380, o.embers || 0.6, 7, 40);
  X.fillStyle = '#6a4a5c'; X.beginPath(); X.moveTo(-400, 1400); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, 856 + 14 * Math.sin(x * 0.006 + 1)); X.lineTo(2400, 1400); X.fill();   // the far valley ridge
  birds(t, 2, 470, '#2a2034', 9);
  P([...OVP_HILL, [2400, 1400], [-400, 1400]]); X.fillStyle = '#16121c'; X.fill();
  X.strokeStyle = '#16121c'; X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();                                                    // grass on the crest in the wind
  for (let i = 0; i < 300; i++) { const x = -300 + i * 8 + rnd(i * 2.1) * 5, y = ov_poly(OVP_HILL, x) + 2, h = 10 + 18 * rnd(i * 1.3), wv = Math.sin(x * 0.007 - tt * 2.4) * 0.5 + 0.5, sw = 3 + 10 * wv;
    X.moveTo(x, y); X.quadraticCurveTo(x + sw * 0.4, y - h * 0.6, x + sw, y - h); } X.stroke();
}
function ov_sheep(t, x, y, s, flip, seed, headUp = 0) {                                    // a sheep, as a silhouette
  const tt = twos(t), f = flip ? -1 : 1, graze = headUp > 0.5 ? 0 : (Math.sin(tt * 1.3 + seed) > 0 ? 1 : 0.6);
  X.save(); X.fillStyle = '#16121c';
  for (const k of [-1, 1]) for (const j of [-1, 1]) line(x + k * 30 * s + j * 6 * s, y - 30 * s, x + k * 30 * s + j * 6 * s, y, 8 * s, '#16121c');
  ell(x, y - 48 * s, 56 * s, 30 * s); X.fill(); for (let i = 0; i < 6; i++) { circ(x - 44 * s + i * 18 * s, y - 70 * s + (i % 2) * 6 * s, 15 * s); X.fill(); }
  const hx = x + f * 58 * s, hy = y - 48 * s + lerp(-26, 14 * graze, 1 - headUp) * s; ell(hx, hy, 20 * s, 13 * s, f * (headUp > 0.5 ? -0.5 : 0.6)); X.fill();
  for (const k of [-1, 1]) { ell(hx - f * 8 * s, hy - 10 * s + k * 2 * s, 9 * s, 4 * s, f * 0.9 + k * 0.3); X.fill(); }   // ears
  X.restore(); return [hx, hy];
}
function ov_poetPeople(t) {
  const T = ov_T(), x = OVP_POET, y = ov_poly(OVP_HILL, x) + 6, s = 0.44, up = ease((t - T.lookUp) / 0.6), pat = ease((t - T.pat) / 0.45), tt = twos(t);
  ov_sheep(t, 330, ov_poly(OVP_HILL, 330) + 6, 0.72, false, 1);
  ov_sheep(t, 800, ov_poly(OVP_HILL, 800) + 6, 0.7, false, 4, ease((t - T.bleat) / 0.25) * (1 - ease((t - T.bleat - 0.9) / 0.3)));
  const near = ov_sheep(t, 664, ov_poly(OVP_HILL, 664) + 6, 0.66, true, 7, 0);
  // his rock, his cloak in the wind, then him (a silhouette): staff across his knees, head up to the far flashes; a hand on the nearest sheep on "his version"
  P([[x - 64, y + 4], [x - 56, y - 50], [x + 6, y - 60], [x + 40, y - 36], [x + 46, y + 4]]); X.fillStyle = '#100c14'; X.fill();
  const g = ov_rim(() => {
    const cl = Math.sin(tt * 4.2) * 10 + 6, sh = y - (290 - 40) * s;                       // the cloak flapping out behind him (left)
    P([[x - 20, sh - 10], [x - 70 - cl, sh + 30], [x - 86 - cl * 1.3, sh + 90], [x - 50 - cl * 0.6, sh + 110], [x - 24, sh + 80]]); X.fillStyle = '#000'; X.fill();
    const g = HESIOD({ t, x, y, s, pose: 'sit', L: [0.25, 0.72], R: ov_mix2([0.5, 0.68], [0.95, 0.35], pat), tilt: lerp(0.08, -0.42, up), blink: false });
    const [a, b] = g.hands; STAFF(a[0] - 80, a[1] + 22, a[0] + 150, a[1] - 26, 0.9); return g; }, 0.4, 8);
  return { poet: g, near };
}
function ov_mix2(a, b, u) { return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; }

// ---------- 4. views ----------
VIEW('void_wide', (t, V) => {                                                          // black, never still: mist coils turning, the seam breathing on the three beats
  const T = ov_T(); camPath(t, [[V.t, 1.0, 0.5, 0.5], [V.t1, 1.035, 0.5, 0.497]]);
  const beats = [T.before, T.sky, T.ground].reduce((s, p) => s + Math.exp(-Math.pow((t - p - 0.3) / 0.3, 2)), 0), br = 0.5 + 0.5 * Math.sin(t * 2.2);
  PLACES.void(t, { seam: 0.06 + 0.03 * br + 0.07 * beats, glow: 0.16 + 0.06 * br + 0.32 * beats, tint: '#b4b4c0', mist: 1 });
  for (const p of [T.before, T.sky, T.ground]) { const d = t - p - 0.25; if (d < 0 || d > 1.4) continue;                // sparks shed by each breath, drifting off the seam
    for (let i = 0; i < 12; i++) { const a = (rnd(i * 3 + p) - 0.5) * Math.PI, v = 40 + 90 * rnd(i * 5 + p), x = 960 + (rnd(i + p) - 0.5) * 1400 + Math.cos(a) * v * d, y = 540 + Math.sin(a) * v * d * 0.6 + (i % 2 ? -1 : 1) * 30 * d;
      circ(x, y, 2 + 2 * rnd(i)); X.fillStyle = `rgba(230,232,245,${0.7 * (1 - d / 1.4)})`; X.fill(); } }
});
VIEW('seam', (t, V) => {                                                               // insert: the seam like a crack in black glass, widening, dust and sparks pouring through
  const T = ov_T(), hh = handheld(t, 1.4, 2), [kx, ky] = ov_kick(t, [T.chaos + 0.04], 10);
  camPath(t, [[V.t, 2.5, 0.5, 0.5], [V.t1, 2.95, 0.5, 0.5]], hh[0] + kx, hh[1] + ky);
  const wid = ease((t - T.empty) / 1.5), hit = t > T.chaos ? Math.exp(-(t - T.chaos) * 3) : 0, br = 0.5 + 0.5 * Math.sin(t * 2.2);
  PLACES.void(t, { seam: 0.08 + 0.03 * br + 0.42 * wid + 0.08 * hit, glow: 0.2 + 0.5 * hit + 0.35 * wid, tint: '#b8b8c6', mist: 1 });
  const tt = twos(t);
  if (t > T.chaos) { const u = easeOut((t - T.chaos) / 0.22), fade = 1 - 0.6 * ease((t - T.chaos - 0.5) / 1.2);           // the glass fractures shoot out from the centre
    X.save(); X.lineCap = 'round';
    for (let i = 0; i < 30; i++) { const bx = 960 + (rnd(i * 2.3) - 0.5) * 760 * u, side = i % 2 ? 1 : -1, a = side * (Math.PI / 2) + (rnd(i * 5.1) - 0.5) * 1.5, len = (14 + 46 * rnd(i * 3.3)) * u;   // short glass fractures off the crack
      X.strokeStyle = `rgba(240,240,252,${0.8 * fade})`; X.lineWidth = 1.1; X.beginPath(); X.moveTo(bx, 540); X.lineTo(bx + Math.cos(a) * len * 0.55, 540 + Math.sin(a) * len * 0.55); X.lineTo(bx + Math.cos(a + 0.6 * side) * len, 540 + Math.sin(a + 0.6 * side) * len);
      X.moveTo(bx + Math.cos(a) * len * 0.55, 540 + Math.sin(a) * len * 0.55); X.lineTo(bx + Math.cos(a - 0.7 * side) * len * 0.8, 540 + Math.sin(a - 0.7 * side) * len * 0.8); X.stroke(); }
    X.strokeStyle = `rgba(255,255,255,${0.95 * fade})`; X.lineWidth = 2.4; X.beginPath(); for (let x = 960 - 900 * u; x <= 960 + 900 * u; x += 18) X.lineTo(x, 540 + (rnd(Math.floor(x / 18)) - 0.5) * 7); X.stroke();
    X.restore(); }
  const pour = 0.25 + 0.75 * wid;                                                       // dust and sparks pouring out through the seam, spiralling in the draught
  for (let i = 0; i < 70; i++) { const ph = (tt * (0.35 + 0.3 * rnd(i * 7)) + rnd(i)) % 1, side = i % 2 ? 1 : -1, x0 = 960 + (rnd(i * 3) - 0.5) * 760;
    const r = 30 + 160 * ph, a = tt * 2 * (0.6 + rnd(i)) + i, x = x0 + Math.cos(a) * r * 0.5, y = 540 + side * (10 + 200 * ph) + Math.sin(a) * r * 0.15, spark = i % 5 === 0;
    circ(x, y, spark ? 2.2 : 1.6 + 1.6 * rnd(i * 9)); X.fillStyle = spark ? `rgba(255,236,180,${pour * (1 - ph)})` : `rgba(210,210,222,${0.6 * pour * (1 - ph)})`; X.fill(); }
  placeCue(t, T.chaos + 0.14, V.t1 - 0.16, 'CHAOS', 'THE GAP');
});
VIEW('family_far', (t, V) => {                                                         // the seam opens into a dusk world; the family rises out of the light
  const T = ov_T(); camPath(t, [[V.t, 1.9, 0.5, 0.5], [T.nothing + 0.05, 1.85, 0.5, 0.5], [T.family + 0.1, 1.14, 0.5, 0.52], [V.t1, 1.1, 0.5, 0.525]]);
  ov_landPlace(t, { family: true, giant: false, king: false });
});
VIEW('fathers', (t, V) => {                                                            // two huge shapes rise over the hills and bend down to the crowd
  const T = ov_T(), hh = handheld(t, 1.6, 4); camPath(t, [[V.t, 1.0, 0.5, 0.5], [V.t1, 1.04, 0.5, 0.49]], hh[0], hh[1]);
  ov_landPlace(t, { family: true });
});
VIEW('father1', (t, V) => {                                                            // the hand of stars presses the babies back into the earth; the Earth shuts her eyes
  const T = ov_T(), [kx, ky] = ov_kick(t, [T.press1 + 0.2, T.sink0 + 0.1], 9);
  camPath(t, [[V.t, 1.42, 700 / 1920, 612 / 1080], [V.t1, 1.5, 690 / 1920, 622 / 1080]], kx, ky);
  ov_landPlace(t, { family: true, king: false, babies: true, cracks: true, gaia: true });
});
VIEW('father2', (t, V) => {                                                            // the torchlit wall: the newborn held up, the mother's hand; the shadow swallows
  const T = ov_T(), hh = handheld(t, 1.6, 6), [kx, ky] = ov_kick(t, [T.lift0 + 0.1, T.gulp], 7);
  camPath(t, [[V.t, 1.0, 0.5, 0.5], [V.t1, 1.05, 0.5, 0.47]], hh[0] + kx, hh[1] + ky);
  ov_hallWall(t); ov_hallShadow(t); ov_hallTorch(t);
  const h = ov_hallHands(t);
  if (h.baby) ov_baby(t, h.bx, h.by, OVH_BS, -0.12, { eyes: t > T.next + 0.05 && t < T.lift0 ? 'squeeze' : 'open', mouth: t > T.next + 0.05 && t < T.lift0 + 0.3 ? 'cry' : 'calm', hand: 'wave', hair: '#2a1a14' });
  ov_hallFingers(h, t);
  ov_hallMother(t);
});
// a split-screen panel: world point (wx, wy) at screen (px, 540), zoom z (sets CAM so layer() parallax and w2s() still work)
function ov_panelCam(z, wx, wy, px, sx = 0, sy = 0) { const cx = wx + (960 - px) / z; Object.assign(CAM, { z, cx, cy: wy }); SHADOW_K = z; X.setTransform(z, 0, 0, z, 960 - z * cx + sx + OFFX, 540 - z * wy + sy); }
VIEW('both', (t, V) => {                                                               // split: the giant (left) and the king (right) each press a hand down over their children
  const T = ov_T(), u = V.u, [kx, ky] = ov_kick(t, [T.press2 + 0.12, T.push2 + 0.12], 10), open = easeOut((t - V.t) / 0.35);
  X.save(); screen(); X.beginPath(); X.rect(-10, -10, 970, 1100); X.clip(); ov_panelCam(1.3 + 0.05 * u, 520, 560, 480 - (1 - open) * 300, kx, ky); ov_landPlace(t, { king: false, under: true }); X.restore();
  X.save(); screen(); X.beginPath(); X.rect(960, -10, 970, 1100); X.clip(); ov_panelCam(1.36 - 0.05 * u, 1440, 560, 1440 + (1 - open) * 300, -kx, ky); ov_landPlace(t, { giant: false, kglow: true }); X.restore();
  screen(); const tt = twos(t);                                                          // the divider: a jagged seam of light drawn down from the top
  X.save(); X.lineCap = 'round'; X.beginPath(); for (let y = -10; y <= 1090 * open; y += 30) X.lineTo(960 + (rnd(Math.floor(y / 30) + 3) - 0.5) * 14 + Math.sin(tt * 3 + y) * 1.5, y);
  X.strokeStyle = 'rgba(255,226,180,.55)'; X.lineWidth = 12; X.stroke(); X.strokeStyle = 'rgba(255,255,255,.95)'; X.lineWidth = 3; X.stroke(); X.restore();
});
VIEW('fall', (t, V) => {                                                               // a grey flash: the giant rears away; a bolt: the king topples into the pit; the sons stand
  const T = ov_T(), [kx, ky] = ov_kick(t, [T.slash + 0.05, T.strike], 14); camPath(t, [[V.t, 1.06, 0.5, 0.48], [V.t1, 1.1, 0.5, 0.5]], kx, ky);
  const w = ov_landPlace(t, { pit: true, sons: true });
  const d = t - T.slash; if (d > 0 && d < 0.4) { X.save(); X.lineCap = 'round'; const a = 1 - d / 0.4, sw = easeOut(d / 0.12);   // the grey flash cutting across the stars
    for (const [lw, c] of [[40, `rgba(200,206,220,${0.35 * a})`], [12, `rgba(235,238,248,${0.9 * a})`]]) { X.strokeStyle = c; X.lineWidth = lw; X.beginPath(); X.arc(560, 760, 520, -2.4, -2.4 + 1.5 * sw); X.stroke(); } X.restore(); }
  if (w.sons) ov_bolt(t, w.sons.s2.hands[1][0] + 40, -300, OV_KING.x - 10, 300, T.strike, 31, 1.3, 0.4, 3);
  ov_flash(t, T.slash, 0.3, '220,224,236'); ov_flash(t, T.strike, 0.5);
});
VIEW('child', (t, V) => {                                                              // dawn: the boy bursts out of the cave, runs, stops on the rock and stares at the far dark mountain
  const T = ov_T(); camPath(t, [[V.t, 1.25, 1040 / 1920, 560 / 1080], [T.escaped, 1.25, 1050 / 1920, 560 / 1080], [T.tobeat, 1.2, 1200 / 1920, 562 / 1080], [V.t1, 1.22, 1220 / 1920, 556 / 1080]]);
  const watch = ease((t - T.escaped) / 0.6);
  ov_dawnSet(t, { gaia: { kind: 'rock', dark: 0.3, eyes: t > T.escaped && t < T.escaped + 0.5 ? 'big' : 'open', look: lerp(0.3, 1, watch), up: 0.1, mouth: t > T.tobeat ? 'smile' : 'flat' } });
  ov_birdsBurst(t, T.escaped + 0.03);
  ov_child(t);
});
VIEW('war', (t, V) => {                                                                // the two mountains face each other across the burning plain
  const T = ov_T(), hh = handheld(t, 2.5, 8), [kx, ky] = ov_kick(t, [T.boltHit, T.lunge, T.bigSky], 12);
  camPath(t, [[V.t, 1.0, 0.5, 0.5], [V.t1, 1.035, 0.5, 0.5]], hh[0] + kx, hh[1] + ky);
  const fl = Math.max(0, 1 - Math.abs(t - T.boltHit - 0.05) / 0.25) + Math.max(0, 1 - Math.abs(t - T.bigSky - 0.05) / 0.3);
  ov_warSet(t, fl); const w = ov_warPeople(t);
  if (t > T.throw + 0.05 && t < T.boltHit + 0.02) { const u = (t - T.throw - 0.05) / (T.boltHit - T.throw - 0.03), [zx, zy] = w.zeus.hands[1];   // the bolt flying across to Othrys
    BOLT(t, lerp(zx, 640, u), lerp(zy, 520, u) - Math.sin(u * Math.PI) * 120, 0.3, -1.6, { flare: 1 }); }
  ov_bolt(t, 900, -250, 620, 530, T.boltHit, 17, 1.2, 0.45, 2);
  if (t > T.boltHit) { ov_glow(630, 520, 200, '255,200,140', 0.7 * Math.exp(-(t - T.boltHit) * 3)); }
  ov_embers(t, 60, -200, 2300, 300, 760, 1, 3, 70);
  ov_flash(t, T.boltHit, 0.35); ov_flash(t, T.bigSky, 0.4);
});
VIEW('clash', (t, V) => {                                                              // low angle: the front ranks meet; a bolt between them; a boulder overhead; the stone tag
  const T = ov_T(), [kx, ky] = ov_kick(t, [T.clashBolt, T.slam], 13);
  camPath(t, [[V.t, 1.14, 0.45, 0.6], [V.t1, 1.18, 0.55, 0.6]], kx, ky);
  const fl = Math.max(0, 1 - Math.abs(t - T.clashBolt - 0.04) / 0.22);
  ov_clashSet(t, fl);
  ov_bolt(t, 1000, -200, 960, OVK_GROUND - 40, T.clashBolt, 23, 1.4, 0.4, 3);
  const d = t - T.clashBolt; if (d > 0 && d < 1.2) { ov_glow(960, 930, 260, '255,220,150', 0.8 * Math.exp(-d * 3));             // sparks and dust burst from the strike
    for (let i = 0; i < 26; i++) { const a = -Math.PI * (0.1 + 0.8 * rnd(i * 3)), v = 300 + 500 * rnd(i * 7), x = 960 + Math.cos(a) * v * d, y = 930 + Math.sin(a) * v * d + 700 * d * d;
      circ(x, y, i % 3 ? 3 : 5); X.fillStyle = i % 3 ? `rgba(255,220,140,${1 - d})` : `rgba(70,50,46,${0.8 * (1 - d)})`; X.fill(); }
    for (let i = 0; i < 6; i++) { const r = 60 + 220 * easeOut(d) * (0.6 + 0.4 * rnd(i)); ell(960 + (i - 2.5) * 50 * easeOut(d), 940 - 40 * d, r, r * 0.4); X.fillStyle = `rgba(60,42,38,${0.45 * (1 - d / 1.2)})`; X.fill(); } }
  ov_ranks(t);
  const ds = t - T.slam; if (ds > 0 && ds < 0.6) { ov_glow(960, 840, 200, '255,236,190', 0.8 * (1 - ds / 0.6)); for (let i = 0; i < 14; i++) { const a = rnd(i * 2.2) * Math.PI * 2, v = 200 + 260 * rnd(i); circ(960 + Math.cos(a) * v * ds, 840 + Math.sin(a) * v * ds, 3); X.fillStyle = `rgba(255,240,190,${1 - ds / 0.6})`; X.fill(); } }
  const db = t - T.boulder; if (db > 0 && db < 1.1) { const u = db / 1.1, bx = lerp(2050, -150, u), by = 600 - Math.sin(u * Math.PI) * 230; ov_sil(() => ROCK(bx, by, 0.9, 5));   // a boulder sails overhead
    for (let i = 1; i < 5; i++) { ell(bx + i * 50, by + i * 4, 40 - i * 6, 22 - i * 3); X.fillStyle = `rgba(60,40,36,${0.3 - i * 0.05})`; X.fill(); } }
  ov_embers(t, 50, -200, 2300, 300, 700, 1, 9, 80);
  ov_flash(t, T.clashBolt, 0.35);
  // the stone tag, top-right, in the clear sky above the ranks
  screen(); const lab = 'HESIOD, THEOGONY', txt2 = 'ABOUT 700 BC', w = Math.max(txtW(txt2, PL.font, 60), txtW(lab, PL.font, 30)) + PAD.l + PAD.r, x = 1920 - SAFE_X - 14 - w, y = SAFE_Y + 12;
  cueIn(t, T.tagS, T.tagSEnd, x, y, () => { box(x, y, w, 150); txt(lab, x + PAD.l, y + 52, PL.font, 30, PL.accText, 'left', true); TYPE = { t, t0: T.tagS + 0.32, cps: 28 }; txt(txt2, x + PAD.l, y + 122, PL.font, 60, PL.ink); TYPE = null; });
});
VIEW('poet', (t, V) => {                                                               // dusk: the shepherd-poet on his hill looks up at the far silent lightning
  const T = ov_T(); camPath(t, [[V.t, 1.8, 760 / 1920, 690 / 1080], [V.t1, 1.9, 740 / 1920, 684 / 1080]]);
  ov_poetSet(t); const g = ov_poetPeople(t);
  screen(); if (t < T.tagHEnd + 0.3) { const [hx, hy] = w2s(g.poet.head[0], g.poet.head[1]); tagCue(t, T.tagH, T.tagHEnd, hx, hy, g.poet.R * CAM.z, 'HESIOD'); }
});
VIEW('title', (t, V) => {                                                              // pull out past the hill to the two mountains; the title settles over them
  const T = ov_T(); camPath(t, [[V.t, 1.9, 740 / 1920, 684 / 1080], [V.t1, 1.0, 0.5, 0.5]]);
  ov_poetSet(t, { embers: 1 }); ov_poetPeople(t);
  titleCue(t, T.title, T.t1 + 1.2, 'THE WAR BEFORE THE GODS', null, 330);
});

SHOT('open_void', {
  plan(S) {
    const T = ov_T(), ev = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, len });
    // void + seam
    sfx(T.chaos + 0.02, 'rock-crack', 0.7); sfx(T.chaos + 0.04, 'genjutsu-release', 0.35);             // the deep glassy crack on "only Chaos"
    sfx(T.empty + 0.1, 'sparkle-whoosh', 0.18);                                                       // dust and sparks pour through the widening seam
    sfx(T.chaos + 0.16, 'pop-explainer', 0.28); typeTicks('THE GAP', T.chaos + 0.46, 28, 0.2);
    // the family
                                                            // the land rises out of the seam
    // "a family was born"
    for (const k of [1, 4]) sfx(T.rise[k] + 0.3, 'grass-step', 0.25);                                 // they stand on the hills
                                                           // the two fathers rise over the hills
    sfx(T.turned, 'swell-ominous', 0.7);                                                              // "turned on"
    sfx(T.huddle + 0.1, 'grass-step', 0.3);                                                           // the small figures huddle
    // the first father
    sfx(T.press1 + 0.1, 'stone-holds', 0.6);                                                          // the hand of stars presses down
    sfx(T.press1 + 0.18, 'newborn-cry', 0.45);                                                        // the babies' faces cry under it
    sfx(T.back + 0.05, 'rock-crack', 0.35);                                                           // the ground cracks round them
    sfx(T.shut, 'earth-groan', 0.8);                                                                  // the Earth screws her eyes shut on "inside the earth"
    // the next one (the hall)
    sfx(T.next + 0.06, 'newborn-whimper', 1.2);                                                       // the newborn whimpers, its hand waving
    sfx(T.lift0, 'robes-rustle', 1.0);                                                                // the big hands lift it away
    sfx(T.lift0 + 0.08, 'gasp-female-astonished', 0.8);                                               // the mother's arm jerks after it
    sfx(T.gulp, 'gulp-swallow', 0.7); sfx(T.gulp + 0.04, 'drum-impact-subtle', 0.5); sfx(T.gulp + 0.1, 'lamp-gutter-out', 0.6);   // the shadow gulps; the torch gutters
    sfx(T.empty0 + 0.05, 'robes-rustle', 0.6);                                                        // the hands come down empty
    // both fathers
    sfx(S.view('both').t + 0.02, 'whoosh-air', 0.25);                                                 // the split opens
    // both press down
                                                              // and again on "rising"
    // overthrown
    sfx(T.slash, 'sword-swing', 0.8);                                                                 // the grey flash
    sfx(T.strike, 'thunder-crack', 0.9);                                                              // the bolt on the king
    sfx(T.strike + 0.25, 'rock-crack', 0.4);                                                          // the pit opens
    // the child
    sfx(T.escaped + 0.02, 'birds-flutter-up', 1.0);
    ev(T.run0 + 0.05, 'running-forest', 0.5, 1.3); sfx(T.run1, 'landing-stone', 0.5);                  // running feet; he lands on the rock
    // the war
    sfx(T.boltHit - 0.3, 'lore-war-sky-clash-b', 1.0);                           // the bolt hurled on "fought a war"
    // the boulders heaved
                             // the ranks lunge on "shook the sky"; the sky cracks open
    // the clash
    sfx(T.charge + 0.05, 'army-march', 0.45);
    sfx(T.clashBolt, 'kirin-crack', 0.8);
    sfx(T.slam, 'shield-clash', 1.0); sfx(T.slam + 0.05, 'spartan-shout', 0.7);
    
    sfx(T.tagS + 0.02, 'pop-explainer', 0.3); typeTicks('ABOUT 700 BC', T.tagS + 0.34, 28, 0.2);
    // the poet
    // (no thunder: the poet watches far, silent lightning)
    sfx(T.tagH + 0.02, 'pop-explainer', 0.28); typeTicks('HESIOD', T.tagH + 0.22, 34, 0.2);
    sfx(T.bleat + 0.1, 'sheep', 0.5);
    // the title
    sfx(T.title - 0.45, 'lore-title', 0.9); typeTicks('THE WAR BEFORE THE GODS', T.title + 0.2, 22, 0.22);
  },
  amb: (() => { const sh = TL.shots.find(s => s.id === 'open_void'), v = n => sh.views.find(x => x.v === n).t;
    return [{ name: 'wind-hills', gain: 0.1, t0: sh.t0, t1: v('father2') }, { name: 'fire-crackle', gain: 0.3, t0: v('father2'), t1: v('both') },
      { name: 'wind-hills', gain: 0.1, t0: v('both'), t1: v('child') }, { name: 'sea-waves-birds', gain: 0.14, t0: v('child'), t1: v('war') },
      { name: 'fire-crackle', gain: 0.22, t0: v('war'), t1: v('poet') }, { name: 'wind-hills', gain: 0.12, t0: v('poet'), t1: sh.t1 }]; })(),
});
