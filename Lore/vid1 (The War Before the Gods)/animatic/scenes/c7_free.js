// c7_free (deep_cells, then the land at dawn, then Olympus), script v2.1: "Zeus and his brothers and sisters went down and broke the
// chains. They brought the three of them back up into the light. They fed them nectar and ambrosia, and their spirits rose. For once in
// this family, someone was fed instead of swallowed."
// Round 2 (30 Nov), rebuilt on the v2.1 block (Theogony 624-641: by Gaia's advice the gods brought them up into the light, gave them
// nectar and ambrosia, and the spirit in their chests grew). Pilot approach (c4_first): every story word gets a face change, every action
// a reaction from the other character, each reaction sound on the frame of the face making it.
// Views: down (cutaway wide in the deep cells: the six come down a stair cut in the cave's right wall with torches, Zeus first with the
// bolt; the three giants KNEEL in chains (cuffs to floor rings, two chain bands across the chest, the folded fan of arms bound), heads
// hanging; they lift their heads to the light; on "broke" Zeus strikes the chain with the bolt and ONE crack of lightning runs cuff to
// cuff along the row; the chains burst, Poseidon and Hades haul Cottus's chest chains off, the cuffs drop, the giants RISE, fans opening)
// | up (low-angle wide, dawn on the land: Briareos and Gyes climb out of a hole, a fan of open hands over their eyes; Zeus pulls Cottus up
// by the hand (the hands touch), Cottus bows his heads to Zeus on "into the light"; birds take off; crane up with them)
// | feast (medium on Olympus: the long table, the giants seated on the floor behind it; Hestia pours nectar from a golden jug into
// Cottus's bowl, Demeter sets down a heaped bowl of ambrosia and Gyes passes it along to Briareos; tags NECTAR, AMBROSIA)
// | heads (close-up: Cottus drinks; his heads lift one by one, eyes brighten, smiles spread, a warm glow; on "For once in this family"
// the bowl goes back to his mouth and he stops: a deadpan look at us, held 1.5 s)
// | welcome (wide: the whole table, the giants filling the hall, war smoke far off between the columns; Hestia refills a bowl, Hera
// and Hades clink goblets, Zeus at the table's head gives a small smug nod on "instead of swallowed"; the camera eases down to fifteen
// open hands from all three giants reaching for the last heaped bowl).
// Lore: nobody is shown putting the chains on; Hestia pouring is a licence on the Gate 1 list (Hesiod: they were given nectar and ambrosia).
// Layout: 1 word times, 2 shared drawing (the Hundred-Hander figure, hands, chains, props), 3 the three worlds as pure functions of t,
// 4 framings and views, 5 the SHOT sound plan.

// ---------- 1. word times (never typed by hand) ----------
let c7f_t = null;
function c7f_T() {
  if (c7f_t) return c7f_t;
  const sh = TL.shots.find(s => s.id === 'c7_free'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, zeus: w('Zeus and his'), bro: w('brothers'), sis: w('sisters'), went: w('went down'), down: w('down and'), broke: w('broke the chains'),
    chains: w('chains'), brought: w('They brought'), three: w('three of them'), back: w('back up'), upw: w('up into'), into: w('into the light'), light: w('light'),
    fed: w('They fed'), nectar: w('nectar'), ambrosia: w('ambrosia'), spirits: w('spirits'), rose: w('rose'), forOnce: w('For once'), family: w('family'),
    someone: w('someone was'), fed2: w('fed', 2), instead: w('instead of'), swallowed: w('swallowed') };
  for (const n of ['down', 'up', 'feast', 'heads', 'welcome']) { const v = view(n); T['v_' + n] = v.t; T['e_' + n] = v.t1; }
  // [down] the six on the stair (Zeus first), the light reaching the giants, the strike, one crack cuff to cuff, the bursts, the rise
  T.walk0 = T.t0 + 0.12; T.gap = 0.3;                                    // Zeus steps out of the tunnel; the others follow 0.3 s apart
  T.look = [0, 1, 2].map(i => T.bro + 0.15 + (2 - i) * 0.25);             // heads lift toward the light (Cottus, nearest, first)
  T.meet = T.went + 0.25;                                                 // Zeus and Cottus look at each other
  T.raise = T.broke - 0.38; T.strike = T.broke + 0.06;                    // the bolt goes up, then down onto Cottus's chain on "broke"
  T.burst = [T.strike + 0.03, T.strike + 0.17, T.strike + 0.31];           // the crack runs left along the cuffs: Cottus, Briareos, Gyes (on "chains")
  T.haul = T.strike + 0.06;                                               // Poseidon and Hades heave the chest chains off Cottus
  T.rise = [T.burst[0] + 0.36, T.burst[1] + 0.36, T.burst[2] + 0.34];      // kneel -> stand
  // [up] climbing out at dawn; Zeus pulls Cottus up by the hand; Cottus bows on "into the light"
  T.climbB = T.v_up - 0.45; T.climbG = T.v_up - 0.3;                      // Briareos and Gyes already half out when the view opens
  T.pull0 = T.back - 0.22; T.pull1 = T.into - 0.02; T.release = T.pull1 - 0.12;
  T.bow = T.into + 0.08; T.unshield = T.light + 0.02; T.birds = T.light - 0.05;
  // [feast]
  T.pass0 = T.fed + 0.05;                                                 // Hera passes a bowl to Hades
  T.pour0 = T.nectar - 0.22; T.pour1 = T.ambrosia + 0.85;                 // Hestia's jug tips; the stream runs
  T.set0 = T.nectar - 0.02; T.set1 = T.set0 + 0.32;                       // Demeter sets the heaped bowl down by Gyes
  T.gpass0 = T.ambrosia + 0.1; T.gpass1 = T.gpass0 + 0.5;                 // Gyes passes it along to Briareos
  T.tagN = T.nectar - 0.06; T.tagNEnd = T.e_feast - 0.27;                 // both tags >= 1.5 s, gone before the cut
  T.tagA = T.nectar + 0.1; T.tagAEnd = T.e_feast - 0.26;
  // [heads]
  T.drink0 = T.v_heads + 0.02; T.lift = T.spirits + 0.02; T.smile = T.rose + 0.02; T.glance = T.rose + 0.3;
  T.lower = T.spirits + 0.28; T.again = T.forOnce - 0.28; T.dead = T.forOnce + 0.02; T.deadBlink = T.family + 0.25;
  // [welcome]
  T.refill0 = T.v_welcome + 0.08; T.refill1 = T.refill0 + 0.75; T.clink = T.instead + 0.02; T.nod = T.instead + 0.0;
  T.cam1 = T.instead + 0.42; T.reach = T.instead + 0.45;
  return (c7f_t = T);
}
const c7f_mv = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c7f_pulse = (t, t0, d) => Math.sin(Math.PI * clamp((t - t0) / d));                 // 0 -> 1 -> 0 over d s
const c7f_seq = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], ease((t - a[0]) / Math.max(1e-3, b[0] - a[0]))); } return keys[keys.length - 1][1]; };
function c7f_kick(t, hits, A = 12) { let sx = 0, sy = 0; for (const h of hits) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
function c7f_flash(t, t0, a = 0.5, dur = 0.35, col = '255,246,214') { const d = t - t0; if (d < 0 || d > dur) return; screen(); X.fillStyle = `rgba(${col},${a * (1 - d / dur)})`; X.fillRect(-10, -10, W + 20, H + 20); }
function c7f_glow(x, y, r, col, a) { if (a <= 0.005) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// ---------- 2. shared drawing ----------
const C7F_SK = ['#b09470', '#9a7060', '#8a948a'], C7F_TU = ['#7a6442', '#6a4232', '#4c5a52'], C7F_HAIR = '#4a4038';   // cast.js HUNDRED tints: Cottus, Briareos, Gyes
const c7f_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', clamp(dim)) : c);
// an open hand (c2_hundred's c2hh_handAt when loaded; this copy otherwise): palm, four spread fingers, the thumb out, one dark outline
function c7f_handCopy(x, y, a, s, col, u, k) {
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
const c7f_hex = c => { if (c[0] === '#') return c; const m = c.match(/\d+/g).map(Number); return '#' + m.slice(0, 3).map(v => clamp(v, 0, 255).toString(16).padStart(2, '0')).join(''); };   // shade() returns rgb(); the hand and limb shade their colour again
function c7f_hand(x, y, a, s, col, u, k) { col = c7f_hex(col); (typeof c2hh_handAt === 'function' ? c2hh_handAt : c7f_handCopy)(x, y, a, s, col, u, k); }
// a thick bare limb with one outline (shoulder -> elbow -> wrist) and an open hand at its end; returns the wrist
function c7f_limb(sx, sy, ex, ey, hx, hy, s, sk, k, o = {}) {
  sk = c7f_hex(sk); const ol = shade(sk, 0.5); X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 32 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  X.strokeStyle = sk; X.lineWidth = 25 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke(); X.lineWidth = 22 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  circ(ex, ey, 12.5 * s); X.fillStyle = sk; X.fill();
  if (!o.noHand) c7f_hand(hx, hy, o.a ?? Math.atan2(hy - ey, hx - ex), s * (o.hs || 1.25), mixHex(sk, '#ffffff', 0.05), o.u ?? 0.6, k);
}
// two-bone arm from a shoulder to a target (bone L each half), elbow bent to the side `bend` (+1 / -1)
function c7f_ik(sx, sy, tx, ty, L, bend) {
  const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy) || 1; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const m = Math.min(dd, L * 0.98) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / dd, ny = dx / dd;
  return { e: [(sx + tx) / 2 + bend * nx * h, (sy + ty) / 2 + bend * ny * h], h: [tx, ty] };
}
// a face on a head of radius r (main head or one of the crowd): st = { eyes 'open'|'half'|'big'|'closed'|'squint'|'flat', lx, ly (-1..1),
// brow 'worry'|'frown'|'flat'|'up'|'one'|null, mouth 'flat'|'smile'|'grin'|'frown'|'O'|'yell'|'ahh', bright 0..1 (eye shine), blush 0..1 }
function c7f_face(cx, cy, r, f, st, sk) {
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
      line(ix, iy, ox2, oy2, 0.065 * r, shade(C7F_HAIR, 0.8)); }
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
function c7f_hh(t, st) {
  const tt = twos(t), s = st.s, f = st.f, x = st.x, G = st.G, i = st.i, dim = st.dim || 0, tone = c => c7f_tone(c, dim);
  const sk = tone(C7F_SK[i]), tu = tone(C7F_TU[i]), hair = tone(C7F_HAIR), lg = tone('#3a3a48'), up = st.seat ? 1 : (st.up ?? 1);
  const br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, lean = st.lean || 0, d = [f * Math.sin(lean), -Math.cos(lean)], nf = [f * Math.cos(lean), Math.sin(lean)];
  const H = st.seat ? [x, G - 40 * s] : c7f_mv([x - f * 22 * s, G - 84 * s], [x, G - 150 * s], up);
  const S = [H[0] + d[0] * 140 * s, H[1] + d[1] * 140 * s + br * 0.5], hw = 62 * s;
  const at = (q, k, n) => [q[0] + d[0] * k + nf[0] * n, q[1] + d[1] * k + nf[1] * n];
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  if (st.glow > 0) c7f_glow(S[0], S[1] - 90 * s, 420 * s, '255,214,140', 0.55 * st.glow);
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
    c7f_hand(ex, ey, ha, s * 1.4, shade(sk, 0.94), Math.max(u, 0.5), k); fan.push([ex, ey, ha, j, k]);
  }
  // legs: kneel (thigh down to the knee on the floor, shin back along it, sole up) <-> stand (two straight legs); seated: hidden by the table
  if (!st.seat) for (const k of [1, 0]) {
    const ko = k ? -f * 9 * s : 0, so = (k ? -1 : 1) * 24 * s * f, c = k ? shade(lg, 0.8) : lg;
    const Hl = c7f_mv([H[0] + ko, H[1]], [x + so, G - 150 * s], up), Kl = c7f_mv([x + f * 50 * s + ko, G - 13 * s], [x + so * 1.04, G - 75 * s], up), Fl = c7f_mv([x - f * 92 * s + ko, G - 9 * s], [x + so * 1.08, G], up);
    line(Hl[0], Hl[1], Kl[0], Kl[1], 34 * s, c); line(Kl[0], Kl[1], Fl[0], Fl[1], 31 * s, c);
    ell(Fl[0] + lerp(-f * 12, f * 12, up) * s, Fl[1] + 1 * s, lerp(24, 26, up) * s, lerp(11, 12, up) * s); X.fillStyle = tone(k ? '#222228' : '#2a2a30'); X.fill();
    if (st.moss) { for (let m = 0; m < 3; m++) { ell(Fl[0] - f * (6 + m * 9) * s, Fl[1] - 6 * s + m * 2 * s, 7 * s, 4 * s); X.fillStyle = tone(['#4e6a2e', '#5a7a34', '#3e5a26'][m]); X.fill(); } }
  }
  // the tunic: back -> shoulders -> chest -> hips, then the skirt (over the thighs when kneeling, to the knees standing)
  const sb = at(S, 0, -hw), sf = at(S, 0, hw * 0.94), hb = at(H, -4 * s, -hw - 6 * s), hf = at(H, 10 * s, hw + 4 * s), cb = at(c7f_mv(H, S, 0.5), 0, -hw - 14 * s * (1 - up * 0.6)), ct = at(S, 28 * s, 0);
  const hemF = c7f_mv([x + f * 16 * s, G - 54 * s], [x + f * 70 * s, G - 66 * s], up), hemB = c7f_mv([x - f * 52 * s, G - 40 * s], [x - f * 70 * s, G - 66 * s], up);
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
    c7f_face(qx, qy, r, f * 0.5, cs, sk);
  }
  // the neck and the main head
  { const n0 = at(S, -6 * s, 0); rr(n0[0] - 16 * s, n0[1] - 28 * s, 32 * s, 34 * s, 8 * s); X.fillStyle = sk; X.fill(); }
  const [mhx, mhy] = rot(hx0, hy0);
  circ(mhx, mhy, R); X.fillStyle = sk; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
  X.save(); circ(mhx, mhy, R); X.clip(); X.translate(mhx, mhy); X.rotate(th); X.fillStyle = hair; X.fillRect(-R, -R, 2 * R, R * 0.72); X.restore();
  const mouth = c7f_face(mhx, mhy, R, f, st.main || {}, sk);
  // the two front arms (bare), from the shoulders to their targets; resting on the thighs by default
  const hands = [], wrists = [], shs = [], kin = [];
  for (const [side, tgt, ho] of [[-1, st.L, st.Lo || {}], [1, st.R, st.Ro || {}]]) {
    const near = side === f;                                                         // the arm on the side the figure faces is drawn last (in front)
    const sx = S[0] + side * 46 * s, sy = S[1] + 16 * s, L = 150 * s;
    const def = st.seat ? [x + side * 44 * s, H[1] + 22 * s] : c7f_mv([x + f * (near ? 52 : 14) * s, G - (near ? 70 : 86) * s], [x + side * 78 * s, G - 146 * s], up);   // kneeling: hands on the thighs; standing: hanging at the sides; seated: in the lap behind the table
    const tg = tgt || def, k2 = c7f_ik(sx, sy, tg[0], tg[1], L, -side * (ho.bend ?? 1));
    shs.push([sx, sy]); hands.push(k2.h); wrists.push(k2.e); kin.push({ sx, sy, k2, side, ho });
  }
  for (const idx of (f > 0 ? [0, 1] : [1, 0])) { const { sx, sy, k2, side, ho } = kin[idx];
    c7f_limb(sx, sy, k2.e[0], k2.e[1], k2.h[0], k2.h[1], s, shade(sk, idx === (f > 0 ? 1 : 0) ? 1 : 0.92), side, { a: ho.a, u: ho.u, noHand: ho.noHand, hs: ho.hs }); }
  X.restore();
  return { head: [mhx, mhy], R, mouth, hands, wrists, sh: shs, fan, heads: heads.map(h => [h[0], h[1], h[2]]), S, H, nf, d, s, sk };
}
// a chain that reads as a chain (c6_thunder's): face-on rings with a hole and side-on bars, alternating; rust 0..1 browns some links
function c7f_chain(x1, y1, x2, y2, s = 1, sag = 0, rust = 0) {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (24 * s))), a = Math.atan2(y2 - y1, x2 - x1);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag, rs = rust > 0 && rnd(i * 7.3 + x1) < rust;
    X.save(); X.translate(cx, cy); X.rotate(a);
    if (i % 2 === 0) { ell(0, 0, 15 * s, 9 * s); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = rs ? '#8a5a3a' : '#8e8c98'; X.stroke(); }
    else { rr(-15 * s, -3.6 * s, 30 * s, 7.2 * s, 3.6 * s); X.fillStyle = rs ? '#7a4a2e' : '#74727e'; X.fill(); X.lineWidth = 2.6 * s; X.strokeStyle = '#18161c'; X.stroke(); }
    X.restore(); }
}
function c7f_chainPath(pts, s, rust = 0) { for (let k = 0; k + 1 < pts.length; k++) c7f_chain(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], s, 0, rust); }
function c7f_cuff(x, y, a, s, open = 0) {                                             // an iron cuff round a wrist (x, y), across the forearm angle a
  X.save(); X.translate(x, y); X.rotate(a);
  for (const k of open > 0 ? [-1, 1] : [0]) { X.save(); if (k) { X.translate(0, k * 10 * s * open); X.rotate(k * 0.7 * open); }
    rr(-10 * s, (k > 0 ? 0 : -19) * s, 20 * s, (k ? 19 : 38) * s, 5 * s); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#18161c'; X.stroke(); X.restore(); }
  circ(0, -11 * s, 2.6 * s); circ(0, 11 * s, 2.6 * s); X.fillStyle = '#9a98a4'; X.fill(); X.restore();
}
function c7f_ring(x, y, s = 1) {                                                       // an iron ring stapled into the floor
  ell(x, y + 6 * s, 40 * s, 11 * s); X.fillStyle = '#2a2224'; X.fill(); rr(x - 22 * s, y - 2 * s, 44 * s, 12 * s, 4 * s); X.fillStyle = '#3e3a44'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#141216'; X.stroke();
  X.beginPath(); X.arc(x, y - 2 * s, 13 * s, Math.PI, 0); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = '#8e8c98'; X.stroke();
}
function c7f_zig(t, x1, y1, x2, y2, a, w = 6, seed = 1, n = 7, amp = 22) {           // a jagged white-blue bolt of lightning
  if (a <= 0) return; const tt = Math.floor(t * 24);
  const pts = [[x1, y1]]; for (let k = 1; k < n; k++) pts.push([lerp(x1, x2, k / n) + (rnd(k * 7 + seed + (tt % 3)) - 0.5) * amp * 2, lerp(y1, y2, k / n) + (rnd(k * 3 + seed + (tt % 2)) - 0.5) * amp * 2]); pts.push([x2, y2]);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.shadowColor = 'rgba(190,215,255,1)'; X.shadowBlur = 26;
  X.strokeStyle = `rgba(170,200,255,${0.7 * a})`; X.lineWidth = w * 2.2; P(pts, false); X.stroke();
  X.shadowBlur = 0; X.strokeStyle = `rgba(255,255,255,${a})`; X.lineWidth = w; P(pts, false); X.stroke(); X.restore();
}
// props: a torch in a hand, a golden bowl, the golden jug, a goblet, sparkles, steam
function c7f_torch(t, hx, hy, s, seed, lean = 0, a = 1) {
  const tt = twos(t), L = 120 * s, tx = hx + Math.sin(lean) * L * 0.75, ty = hy - Math.cos(lean) * L * 0.75;
  line(hx - Math.sin(lean) * L * 0.25, hy + Math.cos(lean) * L * 0.25, tx, ty, 11 * s, '#5a3a1e'); ell(tx, ty, 11 * s, 8 * s, lean); X.fillStyle = '#3a2614'; X.fill();
  const fl = 1 + 0.16 * Math.sin(tt * 13 + seed) + 0.08 * Math.sin(tt * 7.3 + seed * 2);
  c7f_glow(tx, ty - 30 * s, 260 * s, '255,190,110', 0.32 * a);
  P([[tx - 16 * s, ty], [tx - 9 * s, ty - 38 * s * fl], [tx + 2 * s, ty - 66 * s * fl], [tx + 10 * s, ty - 34 * s * fl], [tx + 16 * s, ty]]); X.fillStyle = `rgba(255,170,60,${a})`; X.fill();
  P([[tx - 8 * s, ty], [tx - 3 * s, ty - 24 * s * fl], [tx + 2 * s, ty - 40 * s * fl], [tx + 6 * s, ty - 20 * s * fl], [tx + 8 * s, ty]]); X.fillStyle = `rgba(255,236,150,${a})`; X.fill();
  for (let k = 0; k < 3; k++) { const ph = (tt * 1.4 + rnd(k + seed)) % 1; circ(tx + Math.sin(ph * 6 + k) * 8 * s, ty - (50 + ph * 70) * s, 2.4 * s * (1 - ph)); X.fillStyle = `rgba(255,200,110,${a * (1 - ph)})`; X.fill(); }
  return [tx, ty - 30 * s];
}
const C7F_GOLD = '#d8a93a';
function c7f_bowl(x, y, s, heap = 0, glow = 0) {                                      // a golden bowl (x, y = its rim's centre); heap = ambrosia piled in it
  X.save(); X.translate(x, y); X.scale(s, s);
  P([[-40, 0], [40, 0], [26, 22], [10, 26], [-10, 26], [-26, 22]]); X.fillStyle = C7F_GOLD; X.fill(); X.lineWidth = 3.5; X.strokeStyle = '#7a5a12'; X.stroke();
  line(-30, 9, 30, 9, 3, '#f0cc60');
  if (heap > 0) { if (glow > 0) { X.restore(); c7f_glow(x, y - 18 * s * heap, 80 * s, '255,236,170', 0.5 * glow); X.save(); X.translate(x, y); X.scale(s, s); }
    ell(0, -4 - 12 * heap, 36, 10 + 18 * heap); X.fillStyle = '#f4e2a0'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#b89030'; X.stroke();
    for (let k = 0; k < 7; k++) { circ(-24 + k * 8 + (k % 2) * 3, -10 - 14 * heap + (k % 3) * 7 * heap, 5); X.fillStyle = k % 2 ? '#fff4c8' : '#f8d878'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#c89a30'; X.stroke(); } }
  else { ell(0, 0, 40, 8); X.fillStyle = '#f0cc60'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#7a5a12'; X.stroke(); }
  X.restore();
}
function c7f_nectar(x, y, s, fill) { if (fill <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); ell(0, 1, 34, 6 * fill + 0.5); X.fillStyle = '#f6c23a'; X.fill(); ell(-8, 0, 10, 2 * fill + 0.3); X.fillStyle = '#fff0a8'; X.fill(); X.restore(); }
function c7f_jug(x, y, s, tilt) {                                                    // the golden jug (x, y = the handle in her hand); tilt radians (+ pours left)
  X.save(); X.translate(x, y); X.rotate(-tilt); X.scale(-s, s);
  P([[-6, -40], [26, -40], [22, -30], [42, -8], [38, 30], [-14, 30], [-20, -8], [0, -30]]); X.fillStyle = C7F_GOLD; X.fill(); X.lineWidth = 4; X.strokeStyle = '#7a5a12'; X.stroke();
  P([[26, -40], [50, -50], [44, -36], [24, -32]]); X.fill(); X.stroke();
  line(-14, 6, 36, 6, 4, '#f0cc60');
  X.beginPath(); X.arc(-16, -4, 14, Math.PI * 0.5, Math.PI * 1.5); X.lineWidth = 6; X.strokeStyle = '#7a5a12'; X.stroke(); X.restore();
  const c = Math.cos(-tilt), sn = Math.sin(-tilt), lx = -50 * s, ly = -50 * s;           // the spout tip (local 50, -50, mirrored)
  return [x + lx * c - ly * sn, y + lx * sn + ly * c];
}
function c7f_goblet(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); P([[-16, -30], [16, -30], [10, -8], [3, -4], [3, 12], [12, 18], [-12, 18], [-3, 12], [-3, -4], [-10, -8]]); X.fillStyle = C7F_GOLD; X.fill(); X.lineWidth = 3; X.strokeStyle = '#7a5a12'; X.stroke(); X.restore(); }
function c7f_stream(t, sp, tg, a) {                                                   // the nectar's golden stream from the spout to the bowl
  if (a <= 0) return; const tt = twos(t); X.save(); X.globalAlpha = a; X.lineCap = 'round';
  X.strokeStyle = '#e8a828'; X.lineWidth = 9; X.beginPath(); X.moveTo(sp[0], sp[1]); X.quadraticCurveTo(sp[0] - 8, (sp[1] + tg[1]) / 2, tg[0], tg[1]); X.stroke();
  X.strokeStyle = '#ffe89a'; X.lineWidth = 3.5 + Math.sin(tt * 20); X.beginPath(); X.moveTo(sp[0], sp[1]); X.quadraticCurveTo(sp[0] - 8, (sp[1] + tg[1]) / 2, tg[0], tg[1]); X.stroke();
  for (let k = 0; k < 4; k++) { const ph = (tt * 2.2 + k * 0.25) % 1; circ(tg[0] + (rnd(k) - 0.5) * 20, tg[1] - 4 - ph * 14, 2.4 * (1 - ph)); X.fillStyle = '#fff0b0'; X.fill(); }
  X.restore();
}
function c7f_sparkle(t, x, y, n, rad, seed, a = 1) { const tt = twos(t); for (let k = 0; k < n; k++) { const ph = (tt * 0.9 + rnd(k * 3 + seed)) % 1, an = rnd(k * 7 + seed) * 6.28, r = rad * (0.4 + 0.6 * rnd(k + seed));
  const px = x + Math.cos(an) * r, py = y + Math.sin(an) * r * 0.6 - ph * 30, s2 = 5 * Math.sin(ph * Math.PI); line(px - s2, py, px + s2, py, 2.5, '#fff6c0', 0.9 * a); line(px, py - s2, px, py + s2, 2.5, '#fff6c0', 0.9 * a); } }
function c7f_steam(t, x, y, seed, a = 0.5) { const tt = twos(t); for (let k = 0; k < 3; k++) { const ph = (tt * 0.45 + k / 3 + rnd(seed)) % 1;
  X.save(); X.globalAlpha = a * Math.sin(ph * Math.PI); X.strokeStyle = '#fffaf0'; X.lineWidth = 4; X.lineCap = 'round'; X.beginPath(); const x0 = x + (k - 1) * 10, y0 = y - 6 - ph * 60;
  X.moveTo(x0, y0); X.quadraticCurveTo(x0 + 8 * Math.sin(ph * 6 + k), y0 - 12, x0, y0 - 24); X.stroke(); X.restore(); } }
// a name tag for a THING (c2c_tag look: the box in empty space, a thin line to the thing's edge, the red dot), box centre cx, cy (screen)
function c7f_tag(t, t0, tEnd, ix, iy, r, cx, cy, text) {
  if (t < t0 || t > tEnd + 0.3) return; screen(); const bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(cx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(cy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, tEnd, ix, iy, () => {
    const px = clamp(ix, bx, bx + bw), py = clamp(iy, by, by + bh), a = Math.atan2(iy - py, ix - px), ex = ix - Math.cos(a) * r, ey = iy - Math.sin(a) * r;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}
// a god's hand drawn again on top of a held thing (a grip), at the cast's hand size
function c7f_grip(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
// the arm vector (in arm lengths, as god() takes it) that puts a god's hand at world (tx, ty)
function c7f_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
// draw a cast figure tilted about its feet (a lean back while pulling, a bow); maps the returned points through the same turn
function c7f_tilted(x, y, a, fn) { if (!a) return fn(); X.save(); X.translate(x, y); X.rotate(a); X.translate(-x, -y); const g = fn(); X.restore();
  const r = p => { const dx = p[0] - x, dy = p[1] - y; return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)]; };
  return { ...g, head: r(g.head), hands: g.hands.map(r), mouth: r(g.mouth) }; }
const C7F_GSK = { ZEUS: '#e8c09a', HESTIA: '#e8c09a', DEMETER: '#e8c09a', HERA: '#ecc8a4', HADES: '#c8b8a8', POSEIDON: '#d8b090' };

// ---------- 3a. the deep cells: the stair, the chained giants, the six coming down, the strike ----------
const C7F_DG = 930, C7F_DS = 1.5, C7F_DX = [1110, 780, 450];                         // the giants' floor line, size, x (Cottus nearest the stair, Briareos, Gyes)
const C7F_GS = 0.42;                                                                // the six (a standing god reaches about a standing giant's knee)
const C7F_STAIR = [[1960, 452], [1888, 486], [1492, 944], [1440, 972]];              // the tunnel mouth in the right wall, down the stair, onto the floor
// [cast fn, name, mark (along the path, then on the floor), floor y]; Zeus first; Hestia, Demeter and Hera stop on the stair with their torches
const C7F_CREW = [[ZEUS, 'ZEUS', [1345, 996]], [POSEIDON, 'POSEIDON', [1176, 1022]], [HADES, 'HADES', [1246, 1046]], [HESTIA, 'HESTIA', 'stair', 640], [DEMETER, 'DEMETER', 'stair', 520], [HERA, 'HERA', 'stair', 400]];
const C7F_SPEED = 400;
const C7F_SLEN = (() => { const L = [0]; for (let i = 1; i < C7F_STAIR.length; i++) L.push(L[i - 1] + Math.hypot(C7F_STAIR[i][0] - C7F_STAIR[i - 1][0], C7F_STAIR[i][1] - C7F_STAIR[i - 1][1])); return L; })();
function c7f_onStair(d) { const P0 = C7F_STAIR, L = C7F_SLEN; d = clamp(d, 0, L[L.length - 1]);
  for (let i = 1; i < P0.length; i++) if (d <= L[i] + 1e-6) { const u = (d - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(P0[i - 1][0], P0[i][0], u), lerp(P0[i - 1][1], P0[i][1], u)]; }
  return P0[P0.length - 1]; }
// where crew member k stands at t: [x, y, walking, facing left]
function c7f_crewAt(t, k) {
  const T = c7f_T(), c = C7F_CREW[k], d = Math.max(0, t - T.walk0 - k * T.gap) * C7F_SPEED, Ls = C7F_SLEN[C7F_SLEN.length - 1];
  if (c[2] === 'stair') { const dm = c[3], p = c7f_onStair(Math.min(d, dm)); return [p[0], p[1] + 2, d < dm - 1 && d > 0, true]; }
  if (d <= Ls) { const p = c7f_onStair(d); return [p[0], p[1] + 2, d > 0, true]; }
  const e = C7F_STAIR[C7F_STAIR.length - 1], m = c[2], dl = Math.hypot(m[0] - e[0], m[1] - e[1]), u = clamp((d - Ls) / dl);
  return [lerp(e[0], m[0], u), lerp(e[1], m[1], u), u < 1, m[0] <= e[0]];
}
function c7f_light(t) { const T = c7f_T(); return clamp(0.12 + 0.3 * ease((t - T.walk0 - 0.3) / 1.6) + 0.3 * ease((t - T.raise) / 0.25) * (1 - 0.5 * ease((t - T.strike - 0.5) / 0.6)) + 0.12 * ease((t - T.strike) / 0.3)); }
// the stair cut in the cave's right wall: a solid ramp of rock with steps on top, the tunnel mouth above it, the torch-glow inside
function c7f_stair(t) {
  const [a, b, c, d] = C7F_STAIR, tt = twos(t);
  X.fillStyle = '#1a120c'; P([[1850, 486], [1868, 330], [1912, 286], [1964, 280], [2010, 300], [2030, 486]]); X.fill();           // the tunnel mouth
  c7f_glow(1930, 400, 170, '255,200,120', 0.35 + 0.05 * Math.sin(tt * 9));
  X.fillStyle = '#3a2c22'; P([[b[0] - 20, b[1]], [c[0] - 26, c[1] + 2], [c[0] + 30, C7F_DG + 50], [2100, C7F_DG + 50], [2100, b[1]]]); X.fill();   // the ramp's mass
  X.lineWidth = 5; X.strokeStyle = '#1a120c'; X.stroke();
  X.fillStyle = '#2c2119'; P([[c[0] - 26, c[1] + 2], [c[0] + 30, C7F_DG + 50], [c[0] + 160, C7F_DG + 50], [b[0] + 90, b[1] + 60]]); X.fill();        // its shadowed face
  for (let k = 0; k <= 14; k++) { const u = k / 14, x = lerp(b[0], c[0], u), y = lerp(b[1], c[1], u); line(x - 28, y + 2, x + 30, y + 2, 5, '#5a4636'); line(x + 30, y + 2, x + 30, y + 30, 4, '#1e160f'); }   // the steps
  for (let k = 0; k < 6; k++) { const ph = (tt * 0.5 + rnd(k * 3.3)) % 1, u = rnd(k * 1.7); circ(lerp(b[0], c[0], u) + 40, lerp(b[1], c[1], u) + ph * 70, 2.2); X.fillStyle = `rgba(200,180,150,${0.5 * (1 - ph)})`; X.fill(); }   // dust falling from the stair
}
// the floor rings in front of each giant and the chest-chain rings
const c7f_rings = i => { const x = C7F_DX[i], s = C7F_DS; return { cuff: [x + 122 * s, C7F_DG + 16], chest: [x + 84 * s, C7F_DG + 40] }; };
// a giant in the cave at t
function c7f_caveSt(t, i) {
  const T = c7f_T(), b = T.burst[i], up = easeOut((t - T.rise[i]) / 0.55), lk = ease((t - T.look[i]) / 0.4), fl = c7f_pulse(t, T.raise + 0.1, 0.35), sp = ease((t - b - 0.08) / 0.3);
  const lit = clamp(0.25 + 0.5 * lk + 0.35 * ease((t - T.raise) / 0.2));
  const sad = t < T.look[i], free = t > b, surprised = t > b - 0.02 && t < b + 1.2;
  const main = sad ? { eyes: 'half', lx: 0.1, ly: 0.7, brow: 'worry', mouth: 'frown' }
    : !free ? { eyes: t > T.raise + 0.05 ? 'big' : 'open', lx: i === 0 && t > T.meet ? 0.7 : 0.9, ly: i === 0 && t > T.meet ? 0.4 : -0.2, brow: 'worry', mouth: t > T.raise + 0.05 ? 'O' : 'flat' }
    : { eyes: 'big', lx: 0.3, ly: -0.6, brow: 'up', mouth: surprised ? 'O' : 'flat', bright: 0.6 };
  return { i, x: C7F_DX[i], G: C7F_DG, s: C7F_DS, f: 1, up, lean: lerp(lerp(0.34, 0.18, lk) + 0.05 * fl, 0.02, up), tilt: lerp(lerp(0.34, -0.06, lk), -0.18, ease((t - b) / 0.3)),
    dim: lerp(0.5, 0.12, lit), moss: 1, bound: t < b ? 1 : 0,
    open: j => sp * clamp(0.2 + 0.28 * up - j * 0.012), main,
    crowd: h => { const ph = rnd(h * 3 + i), dl = h * 0.03;
      if (t < T.look[i] + dl) return { eyes: ph < 0.45 ? 'closed' : 'half', lx: (rnd(h + i * 5) - 0.5) * 0.6, ly: 0.8, brow: 'worry', mouth: 'frown', dy: 6 };
      if (!free) return { eyes: t > T.raise + 0.08 ? 'big' : 'open', lx: 0.9, ly: -0.3, brow: 'worry', mouth: t > T.raise + 0.08 && h % 3 === 0 ? 'O' : 'flat' };
      return { eyes: 'big', lx: (rnd(h * 5 + i) - 0.5) * 1.4, ly: -0.7, brow: 'up', mouth: h % 2 ? 'O' : 'smile', bright: 0.5 }; } };
}
// the chains on a kneeling giant: cuffs on the front wrists to the floor rings, two bands across the chest (Cottus's hauled off),
// all bursting at T.burst[i]; afterwards the cuffs drop to the floor and the bands lie in a heap
function c7f_chainsOn(t, g, i, crew) {
  const T = c7f_T(), b = T.burst[i], s = C7F_DS, rg = c7f_rings(i), d = t - b, x = C7F_DX[i];
  c7f_ring(rg.cuff[0], rg.cuff[1], 1);
  g.hands.forEach((h, k) => { const w = g.wrists[k], a = Math.atan2(h[1] - w[1], h[0] - w[0]) + Math.PI / 2, cx = lerp(w[0], h[0], 0.72), cy = lerp(w[1], h[1], 0.72);
    if (d < 0) { c7f_cuff(cx, cy, a, s * 0.8); c7f_chain(cx, cy + 6, rg.cuff[0] + (k ? 8 : -8), rg.cuff[1] - 8, 0.9, 14, 0.35); }
    else { const u = clamp(d / 0.42), fx = cx + (k ? 40 : 18) * u, fy = lerp(cy, C7F_DG + 30 + k * 10, u * u);             // the cuff drops to the floor and rests open
      c7f_cuff(fx, fy, lerp(a, 1.5 + k, u), s * 0.8, Math.min(1, d / 0.12)); c7f_chain(rg.cuff[0] - 6, rg.cuff[1] - 6, rg.cuff[0] - 40 - k * 20, rg.cuff[1] + 2, 0.9, 4, 0.35); } });
  // the chest bands: two diagonal bands of chain across the torso, from the back shoulder to the front hip and the other way
  const S = g.S, H = g.H, nf = g.nf, dd = g.d, at = (q, k, n) => [q[0] + dd[0] * k + nf[0] * n, q[1] + dd[1] * k + nf[1] * n], hw = 62 * s;
  const b1 = [at(S, -14 * s, -hw * 0.9), at(c7f_mv(S, H, 0.45), 0, hw * 1.02), at(H, 30 * s, hw * 0.9)], b2 = [at(S, -30 * s, hw * 0.95), at(c7f_mv(S, H, 0.55), 0, -hw * 0.6), at(H, 26 * s, -hw)];
  if (d < 0) { c7f_chainPath(b1, 0.95, 0.3); c7f_chainPath(b2, 0.95, 0.3);
    const lock = b1[1]; rr(lock[0] - 12, lock[1] - 14, 24, 28, 5); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#18161c'; X.stroke();
    if (i === 0) { const tail = c7f_crewHands(crew); c7f_chain(lock[0], lock[1] + 12, tail[0], tail[1], 0.95, 30, 0.3); c7f_chain(tail[0], tail[1], rg.chest[0], rg.chest[1] - 6, 0.95, 8, 0.3); c7f_ring(rg.chest[0], rg.chest[1], 0.9); } }
  else if (i === 0) {                                                                    // Poseidon and Hades haul Cottus's bands off: they slide off his chest toward them and drop
    const u = easeIn(clamp((t - T.haul) / 0.45)), tail = c7f_crewHands(crew), pile = [x + 150 * s, C7F_DG + 46];
    const slide = p => c7f_mv(c7f_mv(p, tail, u * 0.7), pile, clamp((u - 0.6) / 0.4));
    if (u < 1) { c7f_chainPath(b1.map(slide), 0.95, 0.3); c7f_chainPath(b2.map(slide), 0.95, 0.3); }
    c7f_chain(slide(b1[1])[0], slide(b1[1])[1], tail[0], tail[1], 0.95, 20 * (1 - u), 0.3); c7f_ring(rg.chest[0], rg.chest[1], 0.9); c7f_chain(rg.chest[0] - 6, rg.chest[1] - 6, tail[0], tail[1], 0.95, 6, 0.3);
    if (u >= 1) c7f_heap(pile[0], pile[1], 1);
  } else { const u = clamp(d / 0.4), pile = [x + 20 * s, C7F_DG + 34];                   // the others' bands fall where they kneel
    if (u < 1) { c7f_chainPath(b1.map(p => c7f_mv(p, pile, u * u)), 0.95, 0.3); c7f_chainPath(b2.map(p => c7f_mv(p, [pile[0] + 30, pile[1]], u * u)), 0.95, 0.3); } else c7f_heap(pile[0], pile[1], 1); }
}
function c7f_heap(x, y, s) { for (let k = 0; k < 9; k++) { const a = k * 0.8; X.save(); X.translate(x + Math.cos(a) * (12 + k * 5) * s, y + Math.sin(a) * 6 * s); X.rotate(a); ell(0, 0, 14 * s, 8 * s); X.lineWidth = 8 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 4 * s; X.strokeStyle = k % 3 ? '#8e8c98' : '#8a5a3a'; X.stroke(); X.restore(); } }
let C7F_HAUL = null;                                                                     // this frame's grip of Poseidon and Hades on the chain tail
function c7f_crewHands(crew) { return C7F_HAUL || [1230, 930]; }
// the six at t; Zeus raises the bolt and strikes on "broke"; Poseidon and Hades take the chain tail and haul; the others hold torches
function c7f_crew(t, gs) {
  const T = c7f_T(), out = [];
  const cot = gs[0], dl = [2, 1, 0, 5, 4, 3];
  C7F_HAUL = null;
  for (const k of [5, 4, 3, 0, 1, 2]) {                                                  // the stair three (back), then Zeus, Poseidon, Hades (front)
    const [fn, name] = C7F_CREW[k], [x, y, walking, left] = c7f_crewAt(t, k), s = C7F_GS, sk = C7F_GSK[name];
    let L = 'rest', R = 'rest', mouth = 'flat', brow = 0.5, eyes = 'open', lookUp = 0.2, look = 0, tilt = 0, lean = 0, acc;
    const flash = c7f_pulse(t, T.strike, 0.5), done = t > T.burst[2] + 0.3;
    if (name === 'ZEUS') {
      const up = [0.25, -1.0], down = c7f_arm(x, y, s, 1, x - 86, y - 70);
      R = poseAt(t, [[0, [0.3, 0.3]], [T.raise, up], [T.strike - 0.06, down], [T.rise[0] + 0.1, [0.35, 0.25]]], 0.16);
      L = t > T.raise ? poseAt(t, [[0, 'rest'], [T.raise, [0.4, 0.2]], [T.rise[0], 'rest']], 0.25) : 'rest';
      mouth = t > T.strike - 0.05 && t < T.strike + 0.35 ? 'yell' : t > T.rise[0] + 0.2 ? 'smile' : 'flat'; brow = t > T.rise[0] + 0.2 ? 0 : 1; lookUp = t > T.rise[0] ? 0.9 : t > T.meet ? 0.55 : 0.2;
      tilt = t > T.strike - 0.05 && t < T.strike + 0.3 ? 0.12 : 0;
    } else if (name === 'POSEIDON' || name === 'HADES') {
      const grab = !walking && t > T.raise - 0.25, haul = ease((t - T.haul) / 0.3) * (1 - ease((t - T.haul - 0.9) / 0.4));
      if (grab) { const hx = (name === 'POSEIDON' ? 1214 : 1256) + 34 * haul, hy = 948 - 8 * haul; L = c7f_arm(x, y, s, -1, hx - 8, hy); R = c7f_arm(x, y, s, 1, hx + 8, hy + 4); lean = 0.22 * haul;
        if (name === 'POSEIDON') C7F_HAUL = [hx + 34 * haul * 0, hy]; }
      mouth = haul > 0.3 ? 'yell' : done ? 'smile' : 'flat'; brow = haul > 0.1 ? 1 : 0.4; lookUp = grab ? 0.6 : 0.2; eyes = haul > 0.3 ? 'closed' : 'open';
    } else {                                                                              // the stair three: torches up; the flash makes Hera shield her eyes
      const tr = name === 'HESTIA' ? 'hold' : [0.45, -0.25];
      R = poseAt(t, [[0, [0.3, 0.1]], [T.strike, name === 'HESTIA' ? [0.4, -0.85] : [0.3, 0.1]]], 0.3);
      if (name === 'HERA') L = poseAt(t, [[0, 'rest'], [T.strike + 0.02, [-0.05, -0.62]], [T.strike + 0.7, 'rest']], 0.18);
      if (name === 'DEMETER') L = poseAt(t, [[0, 'rest'], [T.burst[1], [0.5, -0.3]]], 0.3);
      mouth = flash > 0.3 ? 'O' : done ? 'smile' : 'flat'; eyes = name === 'HERA' && flash > 0.2 ? 'closed' : 'open'; lookUp = 0.3; look = -0.8; brow = done ? 0 : 0.4;
    }
    const g = c7f_tilted(x, y, lean, () => fn({ t, x, y, s, flip: left, walk: walking ? 3.2 : 0, L, R, mouth, brow, eyes, lookUp, look, tilt, dim: 0.06, blink: name === 'HERA' ? false : undefined }));
    if (name === 'ZEUS') { const [hx, hy] = g.hands[1], rot = t > T.strike - 0.06 && t < T.rise[0] + 0.1 ? -2.25 : t > T.raise ? 0.35 : 0.2;
      const fl = 0.45 + 0.55 * Math.max(ease((t - T.raise) / 0.2) * (1 - ease((t - T.strike - 0.6) / 0.4)), 0);
      BOLT(t, hx, hy, s * 1.15, rot, { flare: fl }); c7f_grip(hx, hy, s, sk); g.tip = [hx + Math.sin(rot) * 150 * s * 1.15, hy - Math.cos(rot) * 150 * s * 1.15]; g.bolt = [hx, hy]; }
    else if (name === 'HESTIA' || name === 'DEMETER' || name === 'HERA') { const [hx, hy] = g.hands[1]; c7f_torch(t, hx, hy, s, k * 3, name === 'HESTIA' ? 0.1 : -0.15); c7f_grip(hx, hy, s, sk); }
    else if (g.hands && C7F_HAUL && !walking) { c7f_grip(g.hands[0][0], g.hands[0][1], s, sk); c7f_grip(g.hands[1][0], g.hands[1][1], s, sk); }
    out[k] = g; out[k].x = x; out[k].y = y;
  }
  return out;
}
// the one crack of lightning: from the bolt's tip onto Cottus's chain, then on along every cuff, right to left, to Gyes
function c7f_crack(t, gs, z) {
  const T = c7f_T(), d = t - T.strike; if (d < 0 || d > 0.75 || !z || !z.tip) return;
  const cuffs = [[1, 0], [0, 0], [1, 1], [0, 1], [1, 2], [0, 2]].map(([k, i]) => { const g = gs[i], w = g.wrists[k], h = g.hands[k]; return [lerp(w[0], h[0], 0.72), lerp(w[1], h[1], 0.72)]; });
  const a = d < 0.42 ? 1 : 1 - (d - 0.42) / 0.33, grow = clamp(d / 0.33) * (cuffs.length - 1);
  c7f_zig(t, z.tip[0], z.tip[1], c7f_rings(0).cuff[0] - 20, c7f_rings(0).cuff[1] - 30, a, 7, 3, 5, 14);
  c7f_zig(t, c7f_rings(0).cuff[0] - 20, c7f_rings(0).cuff[1] - 30, cuffs[0][0], cuffs[0][1], a, 6, 9, 5, 14);
  for (let k = 0; k < Math.floor(grow); k++) c7f_zig(t, cuffs[k][0], cuffs[k][1], cuffs[k + 1][0], cuffs[k + 1][1], a, 6, 11 + k * 4, 7, 18);
  const fk = grow - Math.floor(grow), kk = Math.floor(grow); if (kk < cuffs.length - 1 && fk > 0) c7f_zig(t, cuffs[kk][0], cuffs[kk][1], lerp(cuffs[kk][0], cuffs[kk + 1][0], fk), lerp(cuffs[kk][1], cuffs[kk + 1][1], fk), a, 6, 31 + kk, 4, 14);
}
function c7f_bursts(t, gs) {
  const T = c7f_T();
  gs.forEach((g, i) => { const d = t - T.burst[i]; if (!g || d < 0 || d > 0.9) return;
    for (const p of [...g.hands.map((h, k) => [lerp(g.wrists[k][0], h[0], 0.72), lerp(g.wrists[k][1], h[1], 0.72)]), [g.S[0] + g.nf[0] * 40, g.S[1] + 60]]) {
      c7f_glow(p[0], p[1], 120, '255,240,200', 0.9 * (1 - d / 0.9));
      if (d < 0.6) for (let n = 0; n < 4; n++) { const an = -Math.PI * (0.06 + 0.88 * rnd(n * 3 + i + p[0])), v = 220 + 200 * rnd(n + i * 7), px = p[0] + Math.cos(an) * v * d, py = p[1] + Math.sin(an) * v * d + 1400 * d * d;
        X.save(); X.translate(px, py); X.rotate(d * 11 + n); ell(0, 0, 12, 7); X.lineWidth = 6; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 3.5; X.strokeStyle = n % 3 ? '#9a98a4' : '#ffd890'; X.stroke(); X.restore(); }
      for (let n = 0; n < 6; n++) { const an = -Math.PI * rnd(n * 5.1 + i * 3 + p[1]), v = 200 + 300 * rnd(n * 2.2 + i), px = p[0] + Math.cos(an) * v * d, py = p[1] + Math.sin(an) * v * d + 500 * d * d;
        circ(px, py, 3 * (1 - d)); X.fillStyle = '#ffe080'; X.fill(); } }
    if (d < 0.35) c7f_glow(g.S[0], g.S[1] - 60, 320, '255,236,190', 0.45 * (1 - d / 0.35));                  // the fan's bonds snap: a soft burst of light
  });
}
function c7f_cave(t) {
  const T = c7f_T(), L = c7f_light(t), out = { gs: [], crew: [] }, z0 = c7f_crewAt(t, 0);
  PLACES.deep_cells(t, { warm: 1, sides: 1, bars: 0, chains: 0, light: L, grit: 0.25 + 0.5 * c7f_pulse(t, T.strike, 0.9) + 0.4 * c7f_pulse(t, T.rise[0], 1.0),
    veinA: 0.2 + 0.5 * ease((t - T.strike) / 0.3),
    back: () => { c7f_stair(t);
      c7f_glow(z0[0], z0[1] - 120, 520 + 300 * L, '255,226,160', 0.12 + 0.18 * L);          // the bolt's light comes down with Zeus
      for (let i = 0; i < 3; i++) if (t < T.burst[i] + 0.9) { const rg = c7f_rings(i); if (i !== 0) c7f_ring(rg.cuff[0], rg.cuff[1], 1); } },
    cast: () => {
      for (const i of [2, 1, 0]) { out.gs[i] = c7f_hh(t, c7f_caveSt(t, i)); }
      out.crew = c7f_crew(t, out.gs);
      for (const i of [2, 1, 0]) c7f_chainsOn(t, out.gs[i], i, out.crew);
      for (const k of [0, 1, 2]) { const c = out.crew[k]; if (!c) continue; }
    },
    front: () => { c7f_crack(t, out.gs, out.crew[0]); c7f_bursts(t, out.gs);
      if (out.crew[0] && out.crew[0].bolt && t > T.raise - 0.05 && t < T.strike + 0.05) c7f_zig(t, out.crew[0].tip[0], out.crew[0].tip[1], out.crew[0].tip[0] + 40, out.crew[0].tip[1] - 70, 0.6, 3, 5, 4, 10); } });
  return out;
}

// ---------- 3b. the land at dawn: they climb out of a hole into the light ----------
const C7F_UG = 960, C7F_US = 1.25, C7F_UX = [1170, 650, 905], C7F_HOLE = { x: 935, y: C7F_UG - 6, w: 455, open: 1 };   // Cottus (right, by Zeus), Briareos, Gyes
const C7F_ZS = 0.35, C7F_ZP = [1452, 978];                                          // Zeus on the hole's right rim (s keeps the giant : god ratio of the cave)
const C7F_SIBS = [[POSEIDON, 'POSEIDON', 318, 990, false], [HADES, 'HADES', 226, 1004, false], [HESTIA, 'HESTIA', 1566, 992, true], [DEMETER, 'DEMETER', 1652, 1004, true], [HERA, 'HERA', 1736, 994, true]];
const C7F_SUN = { x: 250, y: 610 };
function c7f_riseU(t, i) { const T = c7f_T(); if (i === 1) return clamp(0.55 + 0.45 * easeOut((t - T.v_up) / 0.75)); if (i === 2) return clamp(0.45 + 0.55 * easeOut((t - T.v_up - 0.1) / 0.85));
  return clamp(0.3 + 0.7 * ease((t - T.pull0) / (T.pull1 - T.pull0))); }
function c7f_land(t) {
  const T = c7f_T(), out = { gs: [] }, sun = ease((t - T.v_up) / 2.4);
  PLACES.earth_dawn(t, { sky: 'far', skyFace: { scar: 1, eyes: 'half', mouth: 'flat', brow: -0.4 }, rifts: [C7F_HOLE],
    back: () => { // the low sun on the left: a disc behind the far grass and its glare
      c7f_glow(C7F_SUN.x, C7F_SUN.y - 40 * sun, 760, '255,190,110', 0.55); circ(C7F_SUN.x, C7F_SUN.y + 20 - 40 * sun, 74); X.fillStyle = '#ffcf6a'; X.fill(); circ(C7F_SUN.x, C7F_SUN.y + 20 - 40 * sun, 56); X.fillStyle = '#ffe6a0'; X.fill();
      for (let k = 0; k < 7; k++) { const a = -0.15 + k * 0.08; X.save(); X.globalAlpha = 0.07; X.fillStyle = '#ffe6b0'; P([[C7F_SUN.x, C7F_SUN.y - 40 * sun], [C7F_SUN.x + Math.cos(a) * 2200, C7F_SUN.y + Math.sin(a) * 2200], [C7F_SUN.x + Math.cos(a + 0.03) * 2200, C7F_SUN.y + Math.sin(a + 0.03) * 2200]]); X.fill(); X.restore(); } },
    cast: () => {
      const sib = (k) => { const [fn, name, x, y, flip] = C7F_SIBS[k], happy = t > T.into - 0.2;
        const g = fn({ t, x, y, s: C7F_ZS, flip, L: name === 'HESTIA' ? poseAt(t, [[0, 'rest'], [T.light, 'wave']], 0.3) : 'rest', R: name === 'HESTIA' || name === 'DEMETER' ? [0.3, 0.1] : name === 'HADES' && t > T.light ? 'hips' : 'rest',
          mouth: happy ? 'smile' : 'O', eyes: 'open', lookUp: 0.95, look: flip ? -0.5 : 0.5, brow: 0 });
        if (name === 'HESTIA' || name === 'DEMETER') { const [hx, hy] = g.hands[1]; c7f_torch(t, hx, hy, C7F_ZS, k * 5, -0.1, 0.55); c7f_grip(hx, hy, C7F_ZS, C7F_GSK[name]); } };
      sib(0); sib(1);
      for (const i of [1, 2]) out.gs[i] = c7f_climb(t, i);
      // Zeus pulls Cottus up by the hand: leans back while pulling, the bolt in his right hand
      const pull = ease((t - T.pull0) / 0.3) * (1 - ease((t - T.release) / 0.25)), back = 0.2 * pull * (1 - ease((t - T.pull1 + 0.2) / 0.3));
      const grip = c7f_gripPt(t), zx = C7F_ZP[0], zy = C7F_ZP[1];
      const zL = t < T.release + 0.2 ? c7f_arm(zx, zy, C7F_ZS, -1, grip[0] + 6, grip[1]) : poseAt(t, [[0, c7f_arm(zx, zy, C7F_ZS, -1, grip[0] + 6, grip[1])], [T.release + 0.2, 'rest']], 0.3);
      const nod = c7f_pulse(t, T.bow + 0.15, 0.5);
      const z = c7f_tilted(zx, zy, back, () => ZEUS({ t, x: zx, y: zy, s: C7F_ZS, flip: true, L: zL, R: [0.3, 0.2], mouth: t > T.bow ? 'smile' : 'flat', brow: t > T.bow ? 0 : 0.8, lookUp: t > T.release ? 0.9 : 0.1, look: -0.6, tilt: 0.25 * nod }));
      BOLT(t, z.hands[1][0], z.hands[1][1], C7F_ZS * 1.15, 0.25, { flare: 0.5 }); c7f_grip(z.hands[1][0], z.hands[1][1], C7F_ZS, C7F_GSK.ZEUS);
      out.z = z; out.gs[0] = c7f_climb(t, 0, z);
      sib(2); sib(3); sib(4);
    },
    front: () => { const g = clamp((t - T.v_up) / 0.3); X.save(); screen(); X.globalCompositeOperation = 'lighter';     // the morning light washing over them
      const gr = X.createRadialGradient(150, 560, 40, 150, 560, 1600); gr.addColorStop(0, `rgba(255,214,150,${0.32 * g})`); gr.addColorStop(1, 'rgba(255,214,150,0)'); X.fillStyle = gr; X.fillRect(-10, -10, W + 20, H + 20); X.restore();
      c7f_flock(t, T.birds); } });
  return out;
}
// where Zeus's hand and Cottus's hand meet (world): low at the rim while Cottus is deep, rising as he comes up
function c7f_gripPt(t) { const T = c7f_T(), u = ease((t - T.pull0) / (T.release - T.pull0)); return [lerp(1384, 1396, u), lerp(936, 896, u)]; }   // past the god's reach: his arm goes straight, reaching down to the lip
function c7f_flock(t, t0) {                                                           // small birds bursting up out of the grass on "light"
  const d = t - t0; if (d < 0 || d > 2.5) return; const tt = twos(t);
  for (let k = 0; k < 9; k++) { const x0 = 1180 + rnd(k * 3.1) * 560, y0 = 1000 + rnd(k * 1.7) * 40, px = x0 + (120 + 140 * rnd(k)) * d, py = y0 - (380 + 220 * rnd(k * 5)) * d + 60 * d * d, fl = Math.sin(tt * 14 + k) * 7;
    X.strokeStyle = '#3a3030'; X.lineWidth = 3.2; X.beginPath(); X.moveTo(px - 12, py - fl); X.quadraticCurveTo(px - 5, py - 6, px, py); X.quadraticCurveTo(px + 5, py - 6, px + 12, py - fl); X.stroke(); }
}
// a giant climbing out of the hole: clipped above the hole's lip while he rises; a fan of open hands turned to shield the low sun
function c7f_climb(t, i, z) {
  const T = c7f_T(), r = c7f_riseU(t, i), s = C7F_US, G = C7F_UG, sink = (1 - r) * 640 * s, glare = t < T.unshield + (i === 0 ? 0.25 : i * 0.08);
  const st = { i, x: C7F_UX[i], G: G + sink, s, f: i === 0 ? 1 : i === 1 ? -1 : -1, up: 1, lean: 0, dim: 0.04,
    tilt: i === 0 ? lerp(-0.2, 0.42, c7f_pulse(t, T.bow, 0.75)) : glare ? -0.06 : -0.16, open: j => clamp(0.35 + 0.45 * ease((t - T.v_up + (i === 0 ? -0.9 : 0)) / 0.6) - j * 0.01),
    fanTurn: glare ? (i === 0 ? -0.18 : 0.22) : 0, palm: glare ? 1 : 0,
    main: glare ? { eyes: 'squint', brow: 'frown', mouth: 'flat' } : i === 0 ? { eyes: t > T.bow + 0.4 ? 'open' : 'closed', mouth: 'smile', brow: 'up', lx: -0.3, ly: 0.2, bright: 0.8 } : { eyes: 'big', lx: -0.6, ly: -0.6, brow: 'up', mouth: 'O', bright: 0.9 },
    crowd: h => glare ? { eyes: rnd(h + i) < 0.6 ? 'squint' : 'closed', mouth: 'flat', ly: -0.2, lx: -0.4 }
      : i === 0 ? { eyes: t > T.bow + 0.45 ? 'open' : 'closed', mouth: 'smile', brow: 'up', lx: -0.5, ly: 0.4, bright: 0.6, dy: 4 * c7f_pulse(t, T.bow + h * 0.03, 0.7) } : { eyes: 'big', lx: -0.5 + rnd(h * 3 + i) * 0.6, ly: -0.8, brow: 'up', mouth: h % 3 ? 'smile' : 'O', bright: 0.8 } };
  // front hands: a visor of two open hands over the main eyes against the sun (sun to the left); Cottus's near hand grips Zeus's
  const visor = (side) => { const hx = st.x - (i === 0 ? 1 : -1) * 0 + side * 34 * s - 40 * s, hy = G + sink - (150 + 140 + 72 + 22) * s; return [hx, hy]; };
  if (glare) { st.L = visor(-1); st.R = visor(1); st.Lo = { a: 0.1, u: 0.9, bend: 1 }; st.Ro = { a: -0.1, u: 0.9, bend: -1 }; }
  if (i === 0 && z && t < T.release) { st.R = [z.hands[0][0] - 4, z.hands[0][1] + 2]; st.Ro = { noHand: true, bend: 1 }; }   // his hand goes to Zeus's real hand
  X.save(); if (r < 1) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + C7F_HOLE.y + 8); X.clip(); }
  const g = c7f_hh(t, st); X.restore();
  if (i === 0 && z && t < T.release) {                                                   // the two hands joined: his big open hand wrapped round Zeus's
    const [gx, gy] = [z.hands[0][0] - 4, z.hands[0][1] + 2], sk = C7F_SK[0], ol = shade(sk, 0.4), a = Math.atan2(gy - g.wrists[1][1], gx - g.wrists[1][0]);
    X.save(); X.translate(gx, gy); X.rotate(a); X.translate(-9 * s, 0); ell(0, 0, 15 * s, 13 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = ol; X.stroke();
    for (let k = 0; k < 4; k++) { rr(6 * s, (-12 + k * 6.5) * s, 17 * s, 6 * s, 3 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = ol; X.stroke(); }   // his fingers round the god's hand
    rr(-2 * s, -20 * s, 14 * s, 7 * s, 3.5 * s); X.fill(); X.stroke(); X.restore();                                                        // his thumb over the top
    circ(z.hands[0][0], z.hands[0][1], 17 * C7F_ZS * 1.35); X.fillStyle = C7F_GSK.ZEUS; X.fill(); X.lineWidth = 4 * C7F_ZS; X.strokeStyle = shade(C7F_GSK.ZEUS, 0.55); X.stroke();   // Zeus's hand gripping the giant's fingers
  }
  return g;
}

// ---------- 3c. Olympus: the long table ----------
const C7F_OG = GROUND, C7F_OS = 1.5, C7F_OX = [452, 760, 1062];                       // the giants seated on the floor behind the table (Cottus left, Briareos, Gyes)
const C7F_TBL = { x0: 318, x1: 1168, top: 792 };
const C7F_LAST = [762, 788];                                                         // the last heaped bowl, in the table's middle
const C7F_HEST = { x: 294, y: 898 }, C7F_HERA = { x: 232, y: 908 }, C7F_HADES = { x: 172, y: 920 }, C7F_DEM = { x: 1214, y: 892 }, C7F_ZO = { x: 1318, y: OLY_STEP_Y(1318) }, C7F_POS = { x: 1404, y: OLY_STEP_Y(1404) };
const C7F_CUP = [392, 768];                                                          // Cottus's bowl, held on the table for Hestia
function c7f_table(t) {
  const { x0, x1, top } = C7F_TBL;
  rr(x0, top, x1 - x0, 22, 6); X.fillStyle = '#c8a46a'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#7a5a2a'; X.stroke();
  rr(x0 + 10, top + 20, x1 - x0 - 20, 40, 4); X.fillStyle = '#f4efe4'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#c8c0b0'; X.stroke();   // the white cloth hanging from the edge
  for (let k = 0; k < 18; k++) { const x = x0 + 30 + k * ((x1 - x0 - 60) / 17); line(x, top + 26, x, top + 56, 2, 'rgba(180,170,150,.6)'); }
  line(x0 + 10, top + 58, x1 - 10, top + 58, 5, C7F_GOLD);
  for (const x of [x0 + 26, x1 - 50]) { rr(x, top + 60, 24, C7F_OG - top - 60, 5); X.fillStyle = '#a8844a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a4a1e'; X.stroke(); }
}
function c7f_tableTop(t, o = {}) {                                                    // what stands on the table: bowls (steam), goblets, a fruit heap, the last bowl
  const tt = twos(t), top = C7F_TBL.top;
  const items = [[560, 0], [640, 1], [880, 0], [960, 1], [1000, 0]];
  for (const [x, k] of items) { if (k) { c7f_goblet(x, top - 4, 0.9); } else { c7f_bowl(x, top - 18, 0.62, 0.8); c7f_steam(t, x, top - 34, x); } }
  if (!o.noLast) { c7f_bowl(C7F_LAST[0], C7F_LAST[1] - 26, 1.05, 1, 0.6 + 0.3 * Math.sin(tt * 3)); c7f_steam(t, C7F_LAST[0], C7F_LAST[1] - 56, 7, 0.6); c7f_sparkle(t, C7F_LAST[0], C7F_LAST[1] - 60, 4, 46, 9, 0.7); }
  for (let k = 0; k < 5; k++) { circ(700 + k * 11 - (k > 2 ? 28 : 0), top - 8 - (k > 2 ? 12 : 0), 9); X.fillStyle = ['#c8372b', '#8a4a8a', '#e8c060'][k % 3]; X.fill(); X.lineWidth = 2; X.strokeStyle = '#3a2a1a'; X.stroke(); }   // a heap of fruit
}
// the war still going on far below: thin columns of smoke rising between the columns at the left (clipped to the gaps)
function c7f_smoke(t) {
  const tt = twos(t); X.save(); X.beginPath(); X.rect(-400, 120, 1700, GROUND - 260); for (let i = 0; i < 4; i++) { const cx = 100 + i * 344; X.rect(cx - 44, 0, 88, GROUND); } X.clip('evenodd');
  for (const [x0, w0] of [[250, 1], [600, 0.7], [-60, 0.8]]) for (let k = 0; k < 11; k++) { const ph = (tt * 0.06 + k / 11) % 1, y = 640 - ph * 520, x = x0 + Math.sin(ph * 5 + x0) * 30 + ph * 90;
    ell(x, y, (26 + 60 * ph) * w0, (20 + 34 * ph) * w0); X.fillStyle = `rgba(70,62,64,${0.34 * (1 - ph) * w0})`; X.fill(); }
  for (const x0 of [250, 600]) { c7f_glow(x0, 660, 70, '255,120,60', 0.25 + 0.1 * Math.sin(tt * 4 + x0)); }
  X.restore();
}
// a giant at the feast at t (o: view overrides)
function c7f_feastSt(t, i, o = {}) {
  const T = c7f_T(), joy = t > T.v_heads, happyF = ease((t - T.smile) / 0.4);
  const st = { i, x: C7F_OX[i], G: C7F_OG, s: C7F_OS, f: i === 0 ? 1 : i === 1 ? 1 : -1, seat: true, lean: 0.04, tilt: -0.05, dim: 0, open: j => clamp(0.45 - j * 0.01) + 0.03 * Math.sin(twos(t) * 1.3 + j + i),
    main: { eyes: 'open', lx: 0, ly: 0.3, brow: null, mouth: joy ? 'smile' : 'flat', bright: joy ? 0.7 : 0.4, blush: joy ? 0.6 : 0 },
    crowd: h => ({ eyes: 'open', lx: (rnd(h * 3 + i) - 0.5) * 1.2, ly: 0.3, mouth: joy || (h % 2 && t > T.nectar) ? 'smile' : 'flat', bright: 0.4 }) };
  if (i === 0) {                                                                       // Cottus: his bowl held out for Hestia's pour; looks at her, a slow smile
    st.L = C7F_CUP.map((v, k) => v + (k ? 6 : 6)); st.Lo = { a: 0.2, u: 0.4, bend: 1 }; st.main = { eyes: t > T.nectar + 0.3 ? 'big' : 'open', lx: -0.9, ly: 0.7, brow: 'up', mouth: t > T.nectar + 0.6 ? 'smile' : 'O', bright: 0.6 };
    st.crowd = h => ({ eyes: 'open', lx: -0.6 + rnd(h + 2) * 0.4, ly: 0.6, mouth: t > T.ambrosia ? 'smile' : 'flat', bright: 0.5 }); }
  if (i === 2) {                                                                       // Gyes takes up Demeter's bowl and passes it along to Briareos
    const u = ease((t - T.gpass0) / (T.gpass1 - T.gpass0)), held = t > T.gpass0 - 0.25 && t < T.gpass1 + 0.15;
    st.L = held ? c7f_mv([C7F_DEM.x - 106, C7F_TBL.top - 4], [924, C7F_TBL.top - 30], u) : null; st.Lo = { a: Math.PI / 2, u: 0.4, bend: -1 };
    st.main = { eyes: 'open', lx: t > T.gpass0 - 0.3 ? 0.9 : 0.6, ly: 0.5, brow: 'up', mouth: t > T.ambrosia ? 'smile' : 'flat', bright: 0.5 }; }
  if (i === 1) { const take = ease((t - T.gpass1 + 0.15) / 0.3); st.R = t > T.gpass1 - 0.4 ? c7f_mv([900, C7F_TBL.top - 30], [858, C7F_TBL.top - 50], take) : null; st.Ro = { a: -Math.PI / 2 + 1.2, u: 0.5, bend: 1 };
    st.main = { eyes: 'open', lx: t > T.gpass0 ? -0.8 : 0.2, ly: 0.5, brow: 'up', mouth: t > T.gpass1 ? 'smile' : 'flat', bright: 0.5 }; }
  return Object.assign(st, o.over ? o.over(i, st) : {});
}
// the six at the feast: Hestia (jug), Hera and Hades with goblets at the left end; Demeter at the right end; Zeus at the table's head on
// the top step with the bolt; Poseidon behind him
function c7f_feastGods(t, o = {}) {
  const T = c7f_T(), out = {};
  // Hades and Hera: goblets; Hera passes him a bowl at "They fed"; they clink goblets under "instead of swallowed"
  const clink = c7f_pulse(t, T.clink - 0.2, 0.5);
  out.hades = HADES({ t, x: C7F_HADES.x, y: C7F_HADES.y, s: 0.45, flip: false, L: 'rest', R: c7f_arm(C7F_HADES.x, C7F_HADES.y, 0.45, 1, lerp(204, 222, clink), lerp(790, 770, clink)), mouth: t > T.v_welcome ? 'smile' : 'flat', look: 0.5, lookUp: 0.2, brow: 0 });
  c7f_goblet(out.hades.hands[1][0], out.hades.hands[1][1] - 6, 0.9); c7f_grip(out.hades.hands[1][0], out.hades.hands[1][1], 0.45, C7F_GSK.HADES);
  out.hera = HERA({ t, x: C7F_HERA.x, y: C7F_HERA.y, s: 0.45, flip: true, L: c7f_arm(C7F_HERA.x, C7F_HERA.y, 0.45, -1, lerp(190, 230, clink), lerp(790, 772, clink)), R: 'rest', mouth: 'smile', look: -0.3, lookUp: 0.2 });
  c7f_goblet(out.hera.hands[0][0], out.hera.hands[0][1] - 6, 0.9); c7f_grip(out.hera.hands[0][0], out.hera.hands[0][1], 0.45, C7F_GSK.HERA);
  // Hestia pours (feast) and refills (welcome)
  const pourA = Math.max(c7f_seq(t, [[T.pour0, 0], [T.pour0 + 0.3, 1], [T.pour1, 1], [T.pour1 + 0.3, 0]]), c7f_seq(t, [[T.refill0, 0], [T.refill0 + 0.25, 1], [T.refill1, 1], [T.refill1 + 0.25, 0]]));
  const jugAt = [lerp(352, 356, pourA), lerp(718, 704, pourA)];
  out.hestia = HESTIA({ t, x: C7F_HEST.x, y: C7F_HEST.y, s: 0.45, flip: false, L: c7f_arm(C7F_HEST.x, C7F_HEST.y, 0.45, -1, 300, 800), R: c7f_arm(C7F_HEST.x, C7F_HEST.y, 0.45, 1, jugAt[0], jugAt[1]), mouth: 'smile', lookUp: 0.45, look: 0.6, brow: 0, eyes: pourA > 0.5 ? 'half' : 'open' });
  const sp = c7f_jug(out.hestia.hands[1][0], out.hestia.hands[1][1], 0.5, -0.1 + 1.05 * pourA); c7f_grip(out.hestia.hands[1][0], out.hestia.hands[1][1], 0.45, C7F_GSK.HESTIA);
  out.spout = sp; out.pour = pourA;
  // Demeter sets the heaped bowl of ambrosia down by Gyes (feast)
  const setU = ease((t - T.set0) / (T.set1 - T.set0)), holds = t < T.set1 + 0.1, dmT = holds ? c7f_mv([C7F_DEM.x - 70, 760], [C7F_DEM.x - 106, C7F_TBL.top - 4], setU) : [C7F_DEM.x - 40, 820];
  out.dem = DEMETER({ t, x: C7F_DEM.x, y: C7F_DEM.y, s: 0.45, flip: true, L: holds ? c7f_arm(C7F_DEM.x, C7F_DEM.y, 0.45, -1, dmT[0], dmT[1] + 8) : poseAt(t, [[0, c7f_arm(C7F_DEM.x, C7F_DEM.y, 0.45, -1, dmT[0], dmT[1])], [T.set1 + 0.1, 'rest']], 0.3), R: 'rest', mouth: 'smile', look: -0.6, lookUp: 0.6, brow: 0 });
  out.ambAt = t < T.gpass0 - 0.25 ? (holds ? [out.dem.hands[0][0], out.dem.hands[0][1] - 8] : [C7F_DEM.x - 106, C7F_TBL.top - 4]) : null;
  // Zeus at the table's head on the top step, the bolt in his right hand; a small smug nod on "instead of swallowed"; Poseidon behind
  out.pos = POSEIDON({ t, x: C7F_POS.x, y: C7F_POS.y, s: 0.45, flip: true, L: 'rest', R: 'rest', mouth: 'smile', look: -0.4, lookUp: 0.3, brow: 0 });
  const nod = c7f_seq(t, [[T.nod - 0.02, 0], [T.nod + 0.16, 0.62], [T.nod + 0.4, 0.62], [T.nod + 0.62, 0.02]]), smug = t > T.someone - 0.1;
  out.zeus = ZEUS({ t, x: C7F_ZO.x, y: C7F_ZO.y + 6 * nod, s: 0.45, flip: true, L: smug ? [0.55, 0.42] : 'rest', R: [0.35, 0.12], mouth: 'smile', eyes: smug && nod > 0.2 ? 'closed' : smug ? 'half' : 'open', blink: smug ? false : undefined, look: -0.5, lookUp: smug ? -0.2 : 0.3, brow: smug ? 0.4 : 0, tilt: nod });
  BOLT(t, out.zeus.hands[1][0], out.zeus.hands[1][1], 0.45 * 1.15, 0.2, { flare: 0.35 + 0.6 * c7f_pulse(t, T.nod, 0.6) }); c7f_grip(out.zeus.hands[1][0], out.zeus.hands[1][1], 0.45, C7F_GSK.ZEUS);
  return out;
}
// fifteen open hands, five from each giant, reaching for the last bowl (welcome close-up): the hands sit on an arc round the bowl, each
// pointing at it, the arms coming down out of the giants' fans above (Cottus's from the left, Briareos's in the middle, Gyes's at right)
function c7f_reach(t, gs) {
  const T = c7f_T(), bx = C7F_LAST[0], by = C7F_LAST[1] - 44;
  for (let n = 0; n < 15; n++) { const i = Math.floor(n / 5), j = n % 5, g = gs[i]; if (!g) continue; const sk = C7F_SK[i], s = C7F_OS;
    const u = easeOut((t - T.reach - [0, 0.1, 0.04, 0.14, 0.07][j] - i * 0.03) / 0.38); if (u <= 0) continue;
    const ang = Math.PI * (1.06 + 0.88 * n / 14), dx = Math.cos(ang), dy = Math.sin(ang), r = 205 + (n % 2) * 20;
    const k = j % 2 ? 1 : -1, ring = 1 + j, rx = g.S[0] + k * (38 + 1.6 * ring) * s, ry = g.S[1] + (24 + 3.4 * ring) * s;   // out of the giant's own shoulders, like his fan
    const hx0 = lerp(rx, bx + dx * r, 0.35), hy0 = ry - 40, hx = lerp(hx0, bx + dx * r, u), hy = lerp(hy0, by + dy * r * 0.8, u);
    const mx = hx + (hx - bx) * 0.45 * u + (rx - hx) * 0.3, my = Math.min(ry, hy) - 60 - 40 * u;
    X.save(); X.lineCap = 'round'; X.strokeStyle = shade(sk, 0.48); X.lineWidth = 23 * s; X.beginPath(); X.moveTo(rx, ry); X.quadraticCurveTo(mx, my, hx, hy); X.stroke();
    X.strokeStyle = shade(sk, 0.86 + 0.03 * (n % 3)); X.lineWidth = 18 * s; X.beginPath(); X.moveTo(rx, ry); X.quadraticCurveTo(mx, my, hx, hy); X.stroke(); X.restore();
    const a0 = Math.atan2(hy - my, hx - mx), a1 = Math.atan2(by - hy, bx - hx), da = ((a1 - a0 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
    c7f_hand(hx, hy, a0 + da * u, 2.15, shade(sk, 0.97), 1, dx < 0 ? 1 : -1); }
}
function c7f_olympus(t, o = {}) {
  const T = c7f_T(), out = { gs: [] };
  PLACES.olympus_hall(t, { rich: 1, othrys: 1,
    back: () => { c7f_smoke(t);
      for (const i of [1, 0, 2]) out.gs[i] = c7f_hh(t, c7f_feastSt(t, i, o));
      c7f_table(t); c7f_tableTop(t, o);
      const g0 = out.gs[0]; if (g0) { const [cx, cy] = C7F_CUP; c7f_bowl(g0.hands[0][0] + 4, g0.hands[0][1] - 14, 0.72); c7f_nectar(g0.hands[0][0] + 4, g0.hands[0][1] - 14, 0.72, clamp((t - T.pour0 - 0.3) / 1.2)); out.cup = [g0.hands[0][0] + 4, g0.hands[0][1] - 14]; }
      const g2 = out.gs[2]; if (g2 && t > T.gpass0 - 0.25 && t < T.gpass1 + 0.15) { out.ambAt = [g2.hands[0][0], g2.hands[0][1] - 12]; }
      const g1 = out.gs[1]; if (g1 && t >= T.gpass1 + 0.15 && t < T.e_feast) out.ambAt = [g1.hands[1][0], g1.hands[1][1] - 12];
    },
    cast: () => {
      const held = out.ambAt, gd = c7f_feastGods(t, o); Object.assign(out, gd); out.ambAt = held || gd.ambAt;
      if (out.ambAt) { c7f_bowl(out.ambAt[0], out.ambAt[1], 0.85, 1, 0.8); c7f_steam(t, out.ambAt[0], out.ambAt[1] - 30, 3, 0.5); if (t > T.set0 && t < T.e_feast) c7f_sparkle(t, out.ambAt[0], out.ambAt[1] - 30, 5, 40, 5); }
      if (o.reach) c7f_reach(t, out.gs);
      if (out.cup && gd.pour > 0.55) c7f_stream(t, gd.spout, [out.cup[0] - 4, out.cup[1] - 4], clamp((gd.pour - 0.55) / 0.2));
      if (gd.pour > 0.55 && out.cup) c7f_sparkle(t, out.cup[0], out.cup[1] - 20, 4, 30, 2, 0.8);
    } });
  return out;
}

// ---------- 4. framings and views ----------
const c7f_f = (z, x, y) => [z, x / 1920, y / 1080];
const C7F_F = {
  down: [c7f_f(1.0, 960, 540), c7f_f(1.035, 985, 548)],                       // the cutaway wide: the stair right, the three giants kneeling left
  up0: c7f_f(1.18, 960, 700), up1: c7f_f(1.12, 960, 528),                     // low wide, craning up with them
  feast: [c7f_f(1.2, 770, 596), c7f_f(1.24, 768, 604)],                      // the table, Hestia at the left end, Demeter at the right, Zeus on the step
  heads: [c7f_f(2.8, 452, 520), c7f_f(2.95, 455, 522)],                       // Cottus's nine heads
  wide: c7f_f(1.0, 960, 560), wideZ: c7f_f(1.1, 1010, 585), bowl: c7f_f(2.35, 762, 690),
};
const c7f_k = (t, f) => [t, ...f];
VIEW('c7_free.down', (t, V) => {
  const T = c7f_T(), [kx, ky] = c7f_kick(t, [T.strike, T.burst[1], T.burst[2], T.rise[0] + 0.3], 13), hh = handheld(t, 1.2, 4);
  camPath(t, [c7f_k(V.t, C7F_F.down[0]), c7f_k(V.t1, C7F_F.down[1])], kx + hh[0], ky + hh[1]);
  c7f_cave(t);
  c7f_flash(t, T.strike, 0.5, 0.4);
});
VIEW('c7_free.up', (t, V) => {
  const T = c7f_T();
  camPath(t, [c7f_k(V.t, C7F_F.up0), c7f_k(T.pull0, c7f_f(1.17, 960, 680)), c7f_k(T.pull1 + 0.15, C7F_F.up1), c7f_k(V.t1, c7f_f(1.115, 958, 522))]);
  c7f_land(t);
});
VIEW('c7_free.feast', (t, V) => {
  const T = c7f_T(), F = C7F_F.feast; camPath(t, [c7f_k(V.t, F[0]), c7f_k(V.t1, F[1])]);
  const w = c7f_olympus(t);
  if (w.cup) { const [ix, iy] = w2s(w.cup[0], w.cup[1] - 30); c7f_tag(t, T.tagN, T.tagNEnd, ix, iy, 26, 640, 966, 'NECTAR'); }
  if (w.ambAt) { const [ix, iy] = w2s(w.ambAt[0], w.ambAt[1] - 20); c7f_tag(t, T.tagA, T.tagAEnd, ix, iy, 34, 1250, 966, 'AMBROSIA'); }
});
VIEW('c7_free.heads', (t, V) => {
  const T = c7f_T(), F = C7F_F.heads; camPath(t, [c7f_k(V.t, F[0]), c7f_k(V.t1, F[1])]);
  c7f_olympus(t, { over: (i, st) => i === 0 ? c7f_headsSt(t, st) : {} });
});
VIEW('c7_free.welcome', (t, V) => {
  const T = c7f_T();
  camPath(t, [c7f_k(V.t, C7F_F.wide), c7f_k(T.nod - 0.05, C7F_F.wideZ), c7f_k(T.cam1, C7F_F.wideZ), c7f_k(V.t1 - 0.05, C7F_F.bowl)]);
  c7f_olympus(t, { reach: true, over: (i, st) => ({ L: i ? null : st.L, R: null, main: { ...st.main, eyes: 'open', mouth: 'smile', bright: 0.7, blush: 0.5, lx: 0.2, ly: 0.8 } }) });
});
// the close-up: Cottus drinks; heads lift one by one, eyes brighten, smiles spread, a warm glow; on "For once" the bowl goes back to his
// mouth and stops there: the deadpan look at us
let C7F_CU = null;
function c7f_headsSt(t, st) {
  const T = c7f_T(), lift = h => ease((t - T.lift - [3, 6, 1, 4, 0, 7, 2, 5][h] * 0.065) / 0.22), smile = h => ease((t - T.smile - h * 0.045) / 0.2), dead = h => ease((t - T.dead - 0.08 - h * 0.035) / 0.16);
  const drink = t < T.lower ? 1 : t < T.again ? 1 - ease((t - T.lower) / 0.3) : ease((t - T.again) / 0.26);
  const D = ease((t - T.dead) / 0.16), deadBlink = t > T.deadBlink && t < T.deadBlink + 0.16;
  const mouthPt = [st.x + 0.2 * 58 * st.s + 2, C7F_OG - 40 * st.s - 140 * st.s - 52 * st.s - 20 * st.s + 0.46 * 58 * st.s];
  C7F_CU = { drink, mouthPt };
  return {
    tilt: lerp(-0.05, -0.2, drink) * (1 - D) - 0.02 * D, lean: 0.02, glow: 0.4 + 0.6 * ease((t - T.lift) / 0.7),
    L: c7f_mv([C7F_CUP[0] + 6, C7F_CUP[1] + 6], [mouthPt[0] - 6, mouthPt[1] + 26], drink), Lo: { a: -0.4 - 0.6 * drink, u: 0.4, bend: 1 },
    main: D > 0.5 ? { eyes: deadBlink ? 'closed' : 'flat', lx: 0, ly: 0, brow: 'one', mouth: 'flat' }
      : t < T.lift ? { eyes: 'closed', brow: 'up', mouth: 'flat' }
      : { eyes: t < T.lift + 0.2 ? 'half' : 'big', lx: t > T.glance ? 0.6 * Math.sin((t - T.glance) * 4) : 0, ly: -0.3, brow: 'up', mouth: t > T.smile ? (t < T.smile + 0.55 ? 'ahh' : 'grin') : 'flat', bright: ease((t - T.lift) / 0.3), blush: ease((t - T.smile) / 0.4) },
    crowd: h => { const l = lift(h), sm = smile(h), dd = dead(h);
      if (dd > 0.5) return { eyes: deadBlink && h % 2 ? 'closed' : 'flat', lx: 0, ly: 0, brow: 'flat', mouth: 'flat', dy: 0 };
      return { eyes: l < 0.5 ? 'half' : 'big', lx: t > T.glance ? (h % 2 ? -0.9 : 0.9) * ease((t - T.glance - h * 0.03) / 0.2) : 0, ly: lerp(0.8, -0.5, l), brow: l > 0.5 ? 'up' : 'worry', dy: lerp(9, -3, l),
        mouth: sm > 0.5 ? (h % 3 === 1 ? 'grin' : 'smile') : 'flat', bright: l, blush: sm }; } };
}
// ---------- 5. sound plan ----------
function c7f_sfx(t, name, gain, len) { sfx(t, name, gain); if (len) EV[EV.length - 1].len = len; }
SHOT('c7_free', {
  plan(S) {
    const T = c7f_T();
    // [down] the six come down the stair: steps on the stone, the torches crackling; the giants' heads come up (chains clink)
    for (let k = 0; k < 6; k++) sfx(T.walk0 + k * T.gap + 0.15, 'footstep-stone', 0.45);
    c7f_sfx(T.went, 'footsteps-tunnel', 0.5, 1.4);
    c7f_sfx(T.went + 0.05, 'fire-crackle', 0.35, 1.6);
    sfx(T.look[0] + 0.05, 'chains', 0.35);                                             // Cottus lifts his head: the chains shift
    sfx(T.raise, 'chidori-lightning', 0.45);                                           // the bolt raised, crackling
    sfx(T.strike, 'kirin-crack', 0.9);                                                 // the bolt hits the chain
    sfx(T.burst[0] + 0.02, 'chains', 0.7);                                             // the chains burst along the row
    sfx(T.haul + 0.12, 'vox-groan', 0.45);                                             // Poseidon and Hades heave (their faces, yelling)
    T.burst.forEach((b, i) => sfx(b + 0.4, i === 1 ? 'metal-tool-drop' : 'metal-plate-drop', 0.55));   // the cuffs hit the floor
    sfx(T.rise[0] + 0.05, 'gasp-male', 0.6);                                           // Cottus's O as he rises
    sfx(T.rise[0] + 0.4, 'giant-steps-soft', 0.6);                                     // the giants get to their feet
    // [up] earth breaking at the hole's lip, birds in the dawn
    sfx(T.v_up + 0.05, 'rock-crack', 0.3);
    c7f_sfx(T.v_up + 0.1, 'birds-singing', 0.35, 2.4);
    sfx(T.pull0 + 0.05, 'stone-holds', 0.4);                                           // the heave as Zeus pulls
    sfx(T.release - 0.05, 'heavy-grass-step', 0.6);                                    // Cottus's foot on the grass
    sfx(T.birds, 'birds-flutter-up', 0.6);                                             // birds burst up on "light"
    sfx(T.unshield + 0.12, 'vox-ooh', 0.35);                                          // Briareos and Gyes lower their hands: O mouths at the light
    // [feast] the jug pours, the heaped bowl is set down, the tags
    c7f_sfx(T.pour0 + 0.25, 'liquid-pour', 0.6, 1.6);
    sfx(T.set1, 'stone-knock-hollow', 0.3);                                            // the bowl set on the table
    sfx(T.tagN, 'pop-explainer', 0.28); typeTicks('NECTAR', T.tagN + 0.2, 34, 0.2);
    sfx(T.tagA, 'pop-explainer', 0.28); typeTicks('AMBROSIA', T.tagA + 0.2, 34, 0.2);
    sfx(T.gpass1, 'goblets-clink', 0.25);                                              // Briareos takes the bowl
    // [heads] the satisfied 'ahh' on his open mouth, a contented hum, the deadpan beat played straight
    sfx(T.smile + 0.02, 'vox-ahh', 0.6);
    sfx(T.smile + 0.6, 'giant-hum', 0.7);
    sfx(T.lift + 0.05, 'sparkle-magic', 0.2);
    // [welcome] a refill, goblets and bowls clinking under "instead of swallowed", the hands reaching
    c7f_sfx(T.refill0 + 0.2, 'liquid-pour', 0.4, 1.0);
    sfx(T.clink + 0.05, 'goblets-clink', 0.6);
    sfx(T.nod + 0.15, 'sparkle-arcade', 0.15);                                         // the bolt's little flare as Zeus nods
    sfx(T.reach + 0.05, 'whoosh-fast', 0.3);
  },
  amb: (() => { const sh = TL.shots.find(s => s.id === 'c7_free'), v = n => sh.views.find(x => x.v === n);
    return [{ name: 'bed-cave-drips', gain: 0.5, t0: sh.t0, t1: v('up').t }, { name: 'wind-hills', gain: 0.18, t0: v('up').t, t1: v('feast').t },
      { name: 'fire-crackle', gain: 0.1, t0: v('feast').t, t1: sh.t1 }, { name: 'wind-blowing', gain: 0.06, t0: v('feast').t, t1: sh.t1 }]; })(),
});
