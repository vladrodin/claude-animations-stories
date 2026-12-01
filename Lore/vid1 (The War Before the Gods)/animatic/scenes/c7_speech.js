// c7_speech (olympus_hall), script v2.1: "Zeus still needed their promise to fight. He stood up and spoke to his new allies. / ZEUS:
// Children of Earth and Sky, we have fought the Titans for ten long years. Show them your strength. Remember who brought you back to
// the light. / Cottus answered for all three. / COTTUS: We know how wise you are, son of Kronos. You brought us out of the dark. Now we
// will fight the Titans for you. / The gods cheered his words. Now they wanted war more than ever." (Theogony 644-665)
// Round 2 (30 Nov), rebuilt on the v2.1 block. Pilot approach (c4_first): every story word gets a face change, every action a reaction
// from the other character, each reaction sound on the frame of the face making it.
// Staging: it opens on c7_free's feast (its long table, bowls, Hestia's golden jug and the giants seated on the floor behind the table
// are c7_free's: called typeof-guarded, with copies here as the fallback). Briareos won the last bowl the fifteen hands reached for: he
// drains it; Zeus sits on a gold stool at the table's head on the top step, the bolt upright on his knee, watching them.
// Views: table (wide: after the feast; Briareos drains and sets down the last bowl; Zeus watches, glances at the far war smoke on
// "fight") | stand (medium: on "stood up" Zeus rises, the bolt raised, and steps forward; Demeter and Gyes set their cup and bowl down,
// Gyes turns round to him; the chatter stops) | zeus_line (over the shoulder of Cottus's heads: Zeus speaks, bubble "Show them your
// strength.", war smoke rising behind him with far flashes on "fought ... years") | giants_turn (wide: on "Show" every head of all three
// swings to Zeus at once; he points the bolt at the smoke, then lays his free left hand on his chest on "Remember") | cottus (low angle:
// Cottus lets go of his nectar bowl and rises behind the table, his open hand sweeping to his brothers, who nod; tag COTTUS) | cottus_close (close-up: his main hands flat on his
// chest, the other heads nodding; a slow bow of every head on "son of Kronos"; bubble "We will fight the Titans for you.") | memory_dark
// (a night-blue memory: his cuffed wrists in the cave, the bolt's crack, the cuffs burst, the chains fall; + beat fists: the memory
// shrinks onto Cottus, who raises his fan of arms in closed fists, Briareos and Gyes with him; Zeus nods) | cheer (wide: the gods leap
// up, cups and Hestia's jug high, Poseidon claps Zeus on the shoulder; + beat war: close-up, Zeus's smile hardens as he turns his head
// to the far smoke, a white flash and a shake on "war").
// Lore: Hesiod has Zeus remind them of the gods' help and Cottus answer for the three; nobody is shown chaining them (only the cuffs
// bursting); Hestia's jug is c7_free's Gate 1 licence. Layout: 1 word times, 2 shared drawing (copies of c7_free's), 3 the world as
// pure functions of t, 4 framings and views, 5 the SHOT sound plan.

// ---------- 1. word times (never typed by hand) ----------
let c7s_t = null;
function c7s_T() {
  if (c7s_t) return c7s_t;
  const sh = TL.shots.find(s => s.id === 'c7_speech'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, zeusW: w('Zeus still'), needed: w('needed'), promise: w('promise'), fight1: w('fight'),
    stood: w('stood up'), spoke: w('spoke'), allies: w('new allies'), children: w('Children of'), earth: w('Earth and'), sky: w('Sky'),
    fought: w('fought'), titans1: w('Titans for ten'), ten: w('ten long'), years: w('years'), show: w('Show them'), strength: w('strength'),
    remember: w('Remember'), brought1: w('who brought'), light: w('the light'), cottus: w('Cottus answered'), answered: w('answered'),
    all3: w('all three'), know: w('We know'), wise: w('wise'), son: w('son of'), kronos: w('Kronos'), youBrought: w('You brought'),
    out: w('out of the dark'), dark: w('dark'), now: w('Now we'), fight: w('fight the'), titans2: w('Titans for you'), forYou: w('for you'),
    gods: w('The gods'), cheered: w('cheered'), words: w('words'), now2: w('Now they'), wanted: w('wanted'), war: w('war'), ever: w('ever') };
  for (const n of ['table', 'stand', 'zeus_line', 'giants_turn', 'cottus', 'cottus_close', 'memory_dark', 'cheer']) { const v = view(n); T['v_' + n] = v.t; T['e_' + n] = v.t1; }
  T.b_fists = view('memory_dark').beats.find(b => b.v === 'fists').t; T.b_war = view('cheer').beats.find(b => b.v === 'war').t;
  // [table] Briareos drains the last bowl and sets it down; a head yawns; Zeus watches, then glances at the war smoke on "fight"
  T.drain1 = T.needed + 0.02; T.setLast = T.needed + 0.36; T.yawn = T.v_table + 0.45; T.pats = [T.v_table + 0.2, T.v_table + 0.55];
  T.zLook = T.promise; T.zGlance0 = T.fight1 + 0.04; T.zGlance1 = T.zGlance0 + 0.62;
  // [stand] Zeus rises with the bolt raised, two steps forward; Hestia sets the jug down, Hera and Hades lower their goblets one by one;
  // Demeter and Gyes turn round to him; the hush
  T.rise = T.stood + 0.04; T.up1 = T.rise + 0.4; T.steps = [T.up1 + 0.06, T.up1 + 0.3]; T.walk1 = T.up1 + 0.48;
  T.jugSet = T.rise + 0.12; T.cupsDown = [T.rise + 0.26, T.rise + 0.4]; T.demTurn = T.rise + 0.5; T.gyesTurn0 = T.rise + 0.3; T.gyesTurn1 = T.gyesTurn0 + 0.26;
  T.mainLook = T.rise + 0.06; T.hush = T.rise + 0.34; T.present = T.allies - 0.1;
  // [zeus_line] the bubble; far flashes in the smoke on "fought ... years"; his left hand closes on "fought"
  T.bubZ0 = T.show - 0.04; T.bubZ1 = T.remember + 0.62; T.flashes = [T.fought + 0.08, T.titans1 + 0.22, T.years + 0.06]; T.zFist = T.fought + 0.02;
  // [giants_turn] every head turns at once; the bolt points at the smoke; flare on "strength"; free hand to the chest on "Remember"
  T.turn = T.show + 0.13; T.point = T.show + 0.04; T.flare = T.strength + 0.04; T.chest = T.remember; T.lightGlow = T.light + 0.02;
  // [cottus] Cottus lets go of his nectar bowl and rises; on "all three" his open hand sweeps to his brothers, who nod; tag
  T.cRise0 = T.cottus + 0.06; T.cRise1 = T.cRise0 + 0.85; T.sweep = T.all3 - 0.1; T.bNod = [T.all3 + 0.08, T.all3 + 0.2];
  T.tag0 = T.cottus + 0.2; T.tag1 = T.e_cottus - 0.32;
  // [cottus_close] hands to the chest, the bubble, the bow on "son of Kronos"
  T.hands = T.know + 0.02; T.bubC1 = T.e_memory_dark - 0.22; T.bow = T.son + 0.02;
  // [memory_dark] the bolt strikes on "out", the cuffs burst, the hands lift free on "dark"; + beat fists
  T.strike = T.out - 0.04; T.burst = T.strike + 0.07; T.free = T.dark + 0.02; T.iris = T.b_fists; T.bubC0 = T.iris + 0.3;
  T.fist0 = T.fight - 0.12; T.raise = T.fight; T.bgRaise = [T.fight + 0.1, T.fight + 0.2]; T.nod = T.forYou;
  // [cheer] Poseidon steps up; the gods leap on "cheered"; the clap; + beat war: Zeus turns back to the smoke, the smile hardens, "war"
  T.posStep0 = T.v_cheer + 0.02; T.posStep1 = T.cheered - 0.02; T.leap = T.cheered + 0.02; T.clap = T.words - 0.02;
  T.zToPos = T.clap + 0.1; T.unclap = T.now2 + 0.08; T.zBack = T.now2 + 0.16; T.harden = T.wanted - 0.02; T.hit = T.war + 0.02;
  return (c7s_t = T);
}
const c7s_mv = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const c7s_pulse = (t, t0, d) => Math.sin(Math.PI * clamp((t - t0) / d));                       // 0 -> 1 -> 0 over d s
function c7s_kick(t, hits, A = 12) { let sx = 0, sy = 0; for (const h of hits) { const [a, b] = shake(t - h, A); sx += a; sy += b; } return [sx, sy]; }
function c7s_flash(t, t0, a = 0.5, dur = 0.35, col = '255,246,214') { const d = t - t0; if (d < 0 || d > dur) return; screen(); X.fillStyle = `rgba(${col},${a * (1 - d / dur)})`; X.fillRect(-10, -10, W + 20, H + 20); }
function c7s_glow(x, y, r, col, a) { if (a <= 0.005) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
const c7s_get = (fn, dflt) => { try { const v = fn(); return v === undefined ? dflt : v; } catch (e) { return dflt; } };   // c7_free's constants (safe even if its file failed to load)

// ---------- 2. shared drawing: c7_free's props and figures (its own functions when loaded; these copies otherwise) ----------
const C7S_SK = c7s_get(() => C7F_SK, ['#b09470', '#9a7060', '#8a948a']), C7S_TU = c7s_get(() => C7F_TU, ['#7a6442', '#6a4232', '#4c5a52']), C7S_HAIR = c7s_get(() => C7F_HAIR, '#4a4038');
const C7S_GOLD = '#d8a93a';
const C7S_GSK = { ZEUS: '#e8c09a', HESTIA: '#e8c09a', DEMETER: '#e8c09a', HERA: '#ecc8a4', HADES: '#c8b8a8', POSEIDON: '#d8b090' };
const c7s_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', clamp(dim)) : c);
function c7sx_handCopy(x, y, a, s, col, u, k) {
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
const c7s_hex = c => { if (c[0] === '#') return c; const m = c.match(/\d+/g).map(Number); return '#' + m.slice(0, 3).map(v => clamp(v, 0, 255).toString(16).padStart(2, '0')).join(''); };   // shade() returns rgb()
function c7s_hand(x, y, a, s, col, u, k) { col = c7s_hex(col); (typeof c2hh_handAt === 'function' ? c2hh_handAt : c7sx_handCopy)(x, y, a, s, col, u, k); }
// a closed fist at an arm's end (a = the arm's direction): a rounded block, four round knuckles along its front, the thumb across it,
// one dark outline as the open hand has (so the fan reads as FISTS, never paws)
function c7s_fist(x, y, a, s, col, k) {
  col = c7s_hex(col); const ol = shade(col, 0.32);
  const parts = () => { rr(-9 * s, -9.5 * s, 18 * s, 19 * s, 7 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { circ(8.5 * s, (-6.9 + f * 4.6) * s, 3.3 * s); X.fill(); X.stroke(); } };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  for (let f = 0; f < 3; f++) line(5.2 * s, (-4.6 + f * 4.6) * s, 9 * s, (-4.6 + f * 4.6) * s, 1.4 * s, shade(col, 0.55));   // the creases between the knuckles
  X.beginPath(); X.moveTo(-5 * s, k * 7.5 * s); X.quadraticCurveTo(2 * s, k * 4 * s, 6.5 * s, k * 1.2 * s); X.lineWidth = 2.4 * s; X.strokeStyle = shade(col, 0.5); X.stroke();   // the thumb line folded across
  X.restore();
}
// a hand laid flat (on the chest): the palm, four fingers side by side straight out along a, the thumb lying along the top; one outline
function c7s_flatHand(x, y, a, s, col, k) {
  col = c7s_hex(col); const ol = shade(col, 0.32);
  const parts = () => { rr(-10 * s, -9 * s, 20 * s, 18 * s, 6 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { rr(6 * s, (-8.4 + f * 4.3) * s, (17 - Math.abs(f - 1.3) * 2.2) * s, 4 * s, 2 * s); X.fill(); X.stroke(); }
    rr(-4 * s, -k * 11 * s - 2.4 * s, 14 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  for (let f = 1; f < 4; f++) line(8 * s, (-8.4 + f * 4.3) * s, 20 * s, (-8.4 + f * 4.3) * s, 1.2 * s, shade(col, 0.6));
  X.restore();
}
function c7s_ik(sx, sy, tx, ty, L, bend) {
  const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy) || 1; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const m = Math.min(dd, L * 0.98) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / dd, ny = dx / dd;
  return { e: [(sx + tx) / 2 + bend * nx * h, (sy + ty) / 2 + bend * ny * h], h: [tx, ty] };
}
// a thick bare limb (shoulder -> elbow -> wrist) with an open hand, a fist (o.fist 0..1 > 0.5) or nothing at its end
function c7s_limb(sx, sy, ex, ey, hx, hy, s, sk, k, o = {}) {
  sk = c7s_hex(sk); const ol = shade(sk, 0.5); X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 32 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  X.strokeStyle = sk; X.lineWidth = 25 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke(); X.lineWidth = 22 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  circ(ex, ey, 12.5 * s); X.fillStyle = sk; X.fill();
  if (o.noHand) return;
  const a = o.a ?? Math.atan2(hy - ey, hx - ex), hc = mixHex(sk, '#ffffff', 0.05), hs = s * (o.hs || 1.25);
  if ((o.fist || 0) > 0.5) c7s_fist(hx, hy, Math.atan2(hy - ey, hx - ex), hs, hc, k); else if (o.flat) c7s_flatHand(hx, hy, a, hs, hc, k); else c7s_hand(hx, hy, a, hs, hc, o.u ?? 0.6, k);
}
// a face on a head of radius r (c7_free's c7f_face): st = { eyes 'open'|'half'|'big'|'closed'|'squint'|'flat', lx, ly, brow
// 'worry'|'frown'|'flat'|'up'|'one'|null, mouth 'flat'|'smile'|'grin'|'frown'|'O'|'yell'|'ahh', bright, blush }
function c7s_face(cx, cy, r, f, st, sk) {
  const ox = (st.lx || 0) * 0.13 * r, oy = (st.ly || 0) * 0.1 * r, e = st.eyes || 'open', ew = 0.11 * r;
  for (const k of [-1, 1]) {
    const ex = cx + f * 0.16 * r + k * 0.33 * r + ox, ey = cy + 0.04 * r + oy;
    if (e === 'closed') { X.beginPath(); X.arc(ex, ey - 0.03 * r, 0.12 * r, 0.3, Math.PI - 0.3); X.lineWidth = 0.07 * r; X.strokeStyle = DARK; X.stroke(); }
    else if (e === 'squint') { line(ex - 0.13 * r, ey - 0.04 * r * k * f, ex + 0.13 * r, ey + 0.02 * r, 0.07 * r, DARK); }
    else {
      const h = e === 'big' ? 0.2 * r : e === 'half' || e === 'flat' ? 0.09 * r : 0.155 * r;
      if (e === 'big') { ell(ex, ey, ew * 1.35, h * 1.05); X.fillStyle = '#fbf6e8'; X.fill(); X.lineWidth = 0.04 * r; X.strokeStyle = DARK; X.stroke(); ell(ex + ox * 0.3, ey + oy * 0.3, ew * 0.8, h * 0.62); X.fillStyle = DARK; X.fill(); }
      else { ell(ex, ey + (e === 'half' || e === 'flat' ? 0.03 * r : 0), ew, h); X.fillStyle = DARK; X.fill(); }
      if (e === 'half' || e === 'flat') line(ex - 0.16 * r, ey - 0.03 * r, ex + 0.16 * r, ey - 0.03 * r, 0.075 * r, shade(sk, 0.45));
      if ((st.bright || 0) > 0.05 && e !== 'flat') { circ(ex + 0.04 * r, ey - 0.05 * r, 0.045 * r * (0.6 + 0.6 * st.bright)); X.fillStyle = `rgba(255,255,255,${0.95 * st.bright})`; X.fill(); }
    }
    const b = st.brow; if (b) { const by = ey - 0.3 * r, ix = ex - k * 0.11 * r, ox2 = ex + k * 0.15 * r;
      let iy = by, oy2 = by;
      if (b === 'worry') { iy -= 0.08 * r; oy2 += 0.03 * r; } else if (b === 'frown') { iy += 0.07 * r; oy2 -= 0.04 * r; } else if (b === 'up') { iy -= 0.08 * r; oy2 -= 0.08 * r; }
      else if (b === 'one' && k === 1) { iy -= 0.12 * r; oy2 -= 0.1 * r; }
      line(ix, iy, ox2, oy2, 0.065 * r, shade(C7S_HAIR, 0.8)); }
    if ((st.blush || 0) > 0.05) { circ(ex - k * 0.02 * r, ey + 0.24 * r, 0.11 * r); X.fillStyle = `rgba(230,120,100,${0.35 * st.blush})`; X.fill(); }
  }
  const mx = cx + f * 0.18 * r + ox * 0.6, my = cy + 0.46 * r + oy * 0.5, m = st.mouth || 'flat', mw = 0.22 * r;
  if (m === 'O' || m === 'yell' || m === 'ahh') { const a = m === 'yell' ? 1 : m === 'ahh' ? 0.75 : 0.55; ell(mx, my + 0.02 * r, mw * (0.5 + 0.35 * a), 0.06 * r + 0.16 * r * a); X.fillStyle = '#5a1e1e'; X.fill(); }
  else if (m === 'grin') { X.beginPath(); X.moveTo(mx - mw, my - 0.03 * r); X.quadraticCurveTo(mx, my + 0.3 * r, mx + mw, my - 0.03 * r); X.closePath(); X.fillStyle = '#5a1e1e'; X.fill(); X.lineWidth = 0.05 * r; X.strokeStyle = DARK; X.stroke(); }
  else { const c = m === 'smile' ? 0.15 : m === 'frown' ? -0.13 : 0; X.beginPath(); X.moveTo(mx - mw, my); X.quadraticCurveTo(mx, my + c * r, mx + mw, my); X.lineWidth = 0.065 * r; X.strokeStyle = DARK; X.stroke(); }
  return [mx, my];
}
// ---- a Hundred-Hander (c7_free's c7f_hh, the same figure: cast.js HUNDRED tints, the main head + eight more, a fan of open hands),
// extended for this scene: rise 0..1 (seated behind the table -> standing), fan(j, k, p) -> { ex, ey, mx, my, fist 0..1, front } per
// fan hand (p = its natural arm: override the end, close it into a fist, redraw it in front of the table), reach (fan arm length x),
// Lo/Ro { fist 0..1, front } on the two main arms. Everything flagged front is collected in G.later (draw after the table).
// st = { i, x, G, s, f, seat, rise, up, lean, tilt, dim, open(j), fanTurn, palm, L, R, Lo, Ro, main {face}, crowd(h) -> {face, dy, dx}, glow }
function c7s_hh(t, st) {
  const tt = twos(t), s = st.s, f = st.f, x = st.x, G = st.G, i = st.i, dim = st.dim || 0, tone = c => c7s_tone(c, dim);
  const sk = tone(C7S_SK[i]), tu = tone(C7S_TU[i]), hair = tone(C7S_HAIR), lg = tone('#3a3a48'), rise = st.seat ? (st.rise || 0) : 0, up = st.seat ? 1 : (st.up ?? 1);
  const br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, lean = st.lean || 0, d = [f * Math.sin(lean), -Math.cos(lean)], nf = [f * Math.cos(lean), Math.sin(lean)];
  const H = st.seat ? c7s_mv([x, G - 40 * s], [x, G - 150 * s], rise) : c7s_mv([x - f * 22 * s, G - 84 * s], [x, G - 150 * s], up);
  const S = [H[0] + d[0] * 140 * s, H[1] + d[1] * 140 * s + br * 0.5], hw = 62 * s;
  const at = (q, k, n) => [q[0] + d[0] * k + nf[0] * n, q[1] + d[1] * k + nf[1] * n];
  const later = [];
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  if (st.glow > 0) c7s_glow(S[0], S[1] - 90 * s, 420 * s, '255,214,140', 0.55 * st.glow);
  if (!st.seat || rise > 0.6) { ell(x, G + 4, 110 * s, 13 * s); X.fillStyle = `rgba(0,0,0,${0.24 * (1 - dim * 0.4) * (st.seat ? (rise - 0.6) / 0.4 : 1)})`; X.fill(); }
  // the fan: N rings of arms each side behind the body, each an outlined arm ending in an open hand (or a fist)
  const fan = [], N = 9;
  for (let j = N - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const u = st.open ? st.open(j) : 0, af = 0.07 + 0.024 * j, ao = 0.36 + (j / (N - 1)) * 0.7;
    const a = lerp(af, ao, u) + (rnd(j * 5 + i * 3 + k) - 0.5) * 0.12 * u + (0.03 + 0.05 * u) * Math.sin(tt * 2.3 - j * 0.45 + i * 1.3 + (k > 0 ? 0.6 : 0));
    const ang = -Math.PI / 2 + k * a + (st.fanTurn || 0), L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s * (st.reach || 1);
    const ax = S[0] + k * (38 + j * 1.6) * s, ay = S[1] + (24 + j * 3.4) * s;
    const bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u));
    let ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L, mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow, fist = 0, front = false;
    if (st.fan) { const o = st.fan(j, k, { ax, ay, ex, ey, mx, my }); if (o) { ex = o.ex ?? ex; ey = o.ey ?? ey; mx = o.mx ?? mx; my = o.my ?? my; fist = o.fist || 0; front = !!o.front; } }
    const col = shade(sk, 0.84 - 0.012 * j), ol = shade(sk, 0.48), hc = shade(sk, 0.94);
    const ha = Math.atan2(ey - my, ex - mx) + (st.palm ? st.palm * (k > 0 ? 1 : -1) * 0.5 : 0), hu = Math.max(u, 0.85);
    const drawArm = () => { X.lineCap = 'round';
      X.strokeStyle = ol; X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
      X.strokeStyle = col; X.lineWidth = 18 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
      if (fist > 0.5) c7s_fist(ex, ey, Math.atan2(ey - my, ex - mx), s * 1.25, hc, k); else c7s_hand(ex, ey, ha, s * 1.4, hc, hu, k); };
    drawArm(); if (front) later.push(drawArm);
    fan.push([ex, ey, ha, j, k]);
  }
  // legs: kneel <-> stand; seated: hidden by the table; rising from the seat: two legs straightening under him (mostly behind the table)
  if (!st.seat || rise > 0.05) for (const k of [1, 0]) {
    const ko = k ? -f * 9 * s : 0, so = (k ? -1 : 1) * 24 * s * f, c = k ? shade(lg, 0.8) : lg, uu = st.seat ? rise : up;
    const Hl = st.seat ? [H[0] + so, H[1]] : c7s_mv([H[0] + ko, H[1]], [x + so, G - 150 * s], up);
    const Kl = st.seat ? [x + so + f * 46 * s * (1 - rise), lerp(G - 40 * s, G - 75 * s, rise)] : c7s_mv([x + f * 50 * s + ko, G - 13 * s], [x + so * 1.04, G - 75 * s], up);
    const Fl = st.seat ? [x + so * 1.08, G] : c7s_mv([x - f * 92 * s + ko, G - 9 * s], [x + so * 1.08, G], up);
    line(Hl[0], Hl[1], Kl[0], Kl[1], 34 * s, c); line(Kl[0], Kl[1], Fl[0], Fl[1], 31 * s, c);
    ell(Fl[0] + lerp(-f * 12, f * 12, uu) * s, Fl[1] + 1 * s, lerp(24, 26, uu) * s, lerp(11, 12, uu) * s); X.fillStyle = tone(k ? '#222228' : '#2a2a30'); X.fill();
  }
  // the tunic
  const seatSkirt = st.seat && rise < 0.5, uS = st.seat ? 1 : up;
  const sb = at(S, 0, -hw), sf = at(S, 0, hw * 0.94), hb = at(H, -4 * s, -hw - 6 * s), hf = at(H, 10 * s, hw + 4 * s), cb = at(c7s_mv(H, S, 0.5), 0, -hw - 14 * s * (1 - uS * 0.6)), ct = at(S, 28 * s, 0);
  const hemF = st.seat ? [H[0] + f * 70 * s, H[1] + 84 * s] : c7s_mv([x + f * 16 * s, G - 54 * s], [x + f * 70 * s, G - 66 * s], up), hemB = st.seat ? [H[0] - f * 70 * s, H[1] + 84 * s] : c7s_mv([x - f * 52 * s, G - 40 * s], [x - f * 70 * s, G - 66 * s], up);
  X.beginPath(); X.moveTo(hb[0], hb[1]); X.quadraticCurveTo(cb[0], cb[1], sb[0], sb[1]); X.quadraticCurveTo(ct[0], ct[1], sf[0], sf[1]); X.lineTo(hf[0], hf[1]);
  if (seatSkirt) { const a2 = at(H, -30 * s, hw + 10 * s), b2 = at(H, -30 * s, -hw - 10 * s); X.lineTo(a2[0], a2[1]); X.lineTo(b2[0], b2[1]); }
  else if (st.seat) { X.lineTo(hemF[0], hemF[1]); X.quadraticCurveTo(H[0], H[1] + 92 * s, hemB[0], hemB[1]); }
  else { X.lineTo(hemF[0], hemF[1]); X.quadraticCurveTo(x, lerp(G - 36 * s, G - 58 * s, up), hemB[0], hemB[1]); }
  X.closePath(); X.fillStyle = tu; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(tu, 0.5); X.stroke();
  { const b1 = at(H, 46 * s, -hw - 4 * s), b2 = at(H, 46 * s, hw + 2 * s); line(b1[0], b1[1], b2[0], b2[1], 12 * s, tone('#6a5a40')); }   // the rope belt
  // the crowd of heads round the main one, tilted with the head about the neck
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
    c7s_face(qx, qy, r, cs.ff ?? f * 0.5, cs, sk);
  }
  { const n0 = at(S, -6 * s, 0); rr(n0[0] - 16 * s, n0[1] - 28 * s, 32 * s, 34 * s, 8 * s); X.fillStyle = sk; X.fill(); }
  const [mhx, mhy] = rot(hx0, hy0);
  circ(mhx, mhy, R); X.fillStyle = sk; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
  X.save(); circ(mhx, mhy, R); X.clip(); X.translate(mhx, mhy); X.rotate(th); X.fillStyle = hair; X.fillRect(-R, -R, 2 * R, R * 0.72); X.restore();
  const mouth = c7s_face(mhx, mhy, R, (st.main && st.main.ff) ?? f, st.main || {}, sk);
  // the two front arms (bare)
  const hands = [], wrists = [], shs = [], kin = [];
  for (const [side, tgt, ho] of [[-1, st.L, st.Lo || {}], [1, st.R, st.Ro || {}]]) {
    const near = side === f, sx = S[0] + side * 46 * s, sy = S[1] + 16 * s, L = 150 * s;
    const def = st.seat && rise < 0.5 ? [x + side * 44 * s, H[1] + 22 * s] : st.seat ? [x + side * 78 * s, H[1] + 4 * s] : c7s_mv([x + f * (near ? 52 : 14) * s, G - (near ? 70 : 86) * s], [x + side * 78 * s, G - 146 * s], up);
    const tg = tgt || def, k2 = c7s_ik(sx, sy, tg[0], tg[1], L, -side * (ho.bend ?? 1));
    shs.push([sx, sy]); hands.push(k2.h); wrists.push(k2.e); kin.push({ sx, sy, k2, side, ho });
  }
  for (const idx of (f > 0 ? [0, 1] : [1, 0])) { const { sx, sy, k2, side, ho } = kin[idx], col = shade(sk, idx === (f > 0 ? 1 : 0) ? 1 : 0.92);
    const dl = () => c7s_limb(sx, sy, k2.e[0], k2.e[1], k2.h[0], k2.h[1], s, col, side, { a: ho.a, u: ho.u, noHand: ho.noHand, hs: ho.hs, fist: ho.fist, flat: ho.flat });
    dl(); if (ho.front) later.push(dl); }
  X.restore();
  return { head: [mhx, mhy], R, mouth, hands, wrists, sh: shs, fan, heads: heads.map(h => [h[0], h[1], h[2]]), S, H, nf, d, s, sk, later };
}
// c7_free's props (its functions when loaded)
function c7sx_chain(x1, y1, x2, y2, s = 1, sag = 0, rust = 0) {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (24 * s))), a = Math.atan2(y2 - y1, x2 - x1);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag, rs = rust > 0 && rnd(i * 7.3 + x1) < rust;
    X.save(); X.translate(cx, cy); X.rotate(a);
    if (i % 2 === 0) { ell(0, 0, 15 * s, 9 * s); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = rs ? '#8a5a3a' : '#8e8c98'; X.stroke(); }
    else { rr(-15 * s, -3.6 * s, 30 * s, 7.2 * s, 3.6 * s); X.fillStyle = rs ? '#7a4a2e' : '#74727e'; X.fill(); X.lineWidth = 2.6 * s; X.strokeStyle = '#18161c'; X.stroke(); }
    X.restore(); }
}
function c7sx_cuff(x, y, a, s, open = 0) {
  X.save(); X.translate(x, y); X.rotate(a);
  for (const k of open > 0 ? [-1, 1] : [0]) { X.save(); if (k) { X.translate(0, k * 10 * s * open); X.rotate(k * 0.7 * open); }
    rr(-10 * s, (k > 0 ? 0 : -19) * s, 20 * s, (k ? 19 : 38) * s, 5 * s); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#18161c'; X.stroke(); X.restore(); }
  circ(0, -11 * s, 2.6 * s); circ(0, 11 * s, 2.6 * s); X.fillStyle = '#9a98a4'; X.fill(); X.restore();
}
function c7sx_ring(x, y, s = 1) {
  ell(x, y + 6 * s, 40 * s, 11 * s); X.fillStyle = '#2a2224'; X.fill(); rr(x - 22 * s, y - 2 * s, 44 * s, 12 * s, 4 * s); X.fillStyle = '#3e3a44'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#141216'; X.stroke();
  X.beginPath(); X.arc(x, y - 2 * s, 13 * s, Math.PI, 0); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = '#8e8c98'; X.stroke();
}
function c7sx_zig(t, x1, y1, x2, y2, a, w = 6, seed = 1, n = 7, amp = 22) {
  if (a <= 0) return; const tt = Math.floor(t * 24);
  const pts = [[x1, y1]]; for (let k = 1; k < n; k++) pts.push([lerp(x1, x2, k / n) + (rnd(k * 7 + seed + (tt % 3)) - 0.5) * amp * 2, lerp(y1, y2, k / n) + (rnd(k * 3 + seed + (tt % 2)) - 0.5) * amp * 2]); pts.push([x2, y2]);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.shadowColor = 'rgba(190,215,255,1)'; X.shadowBlur = 26;
  X.strokeStyle = `rgba(170,200,255,${0.7 * a})`; X.lineWidth = w * 2.2; P(pts, false); X.stroke();
  X.shadowBlur = 0; X.strokeStyle = `rgba(255,255,255,${a})`; X.lineWidth = w; P(pts, false); X.stroke(); X.restore();
}
function c7sx_bowl(x, y, s, heap = 0, glow = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  P([[-40, 0], [40, 0], [26, 22], [10, 26], [-10, 26], [-26, 22]]); X.fillStyle = C7S_GOLD; X.fill(); X.lineWidth = 3.5; X.strokeStyle = '#7a5a12'; X.stroke();
  line(-30, 9, 30, 9, 3, '#f0cc60');
  if (heap > 0) { if (glow > 0) { X.restore(); c7s_glow(x, y - 18 * s * heap, 80 * s, '255,236,170', 0.5 * glow); X.save(); X.translate(x, y); X.scale(s, s); }
    ell(0, -4 - 12 * heap, 36, 10 + 18 * heap); X.fillStyle = '#f4e2a0'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#b89030'; X.stroke();
    for (let k = 0; k < 7; k++) { circ(-24 + k * 8 + (k % 2) * 3, -10 - 14 * heap + (k % 3) * 7 * heap, 5); X.fillStyle = k % 2 ? '#fff4c8' : '#f8d878'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#c89a30'; X.stroke(); } }
  else { ell(0, 0, 40, 8); X.fillStyle = '#f0cc60'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#7a5a12'; X.stroke(); }
  X.restore();
}
function c7sx_jug(x, y, s, tilt) {
  X.save(); X.translate(x, y); X.rotate(-tilt); X.scale(-s, s);
  P([[-6, -40], [26, -40], [22, -30], [42, -8], [38, 30], [-14, 30], [-20, -8], [0, -30]]); X.fillStyle = C7S_GOLD; X.fill(); X.lineWidth = 4; X.strokeStyle = '#7a5a12'; X.stroke();
  P([[26, -40], [50, -50], [44, -36], [24, -32]]); X.fill(); X.stroke();
  line(-14, 6, 36, 6, 4, '#f0cc60');
  X.beginPath(); X.arc(-16, -4, 14, Math.PI * 0.5, Math.PI * 1.5); X.lineWidth = 6; X.strokeStyle = '#7a5a12'; X.stroke(); X.restore();
  const c = Math.cos(-tilt), sn = Math.sin(-tilt), lx = -50 * s, ly = -50 * s; return [x + lx * c - ly * sn, y + lx * sn + ly * c];
}
function c7sx_goblet(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); P([[-16, -30], [16, -30], [10, -8], [3, -4], [3, 12], [12, 18], [-12, 18], [-3, 12], [-3, -4], [-10, -8]]); X.fillStyle = C7S_GOLD; X.fill(); X.lineWidth = 3; X.strokeStyle = '#7a5a12'; X.stroke(); X.restore(); }
function c7sx_steam(t, x, y, seed, a = 0.5) { const tt = twos(t); for (let k = 0; k < 3; k++) { const ph = (tt * 0.45 + k / 3 + rnd(seed)) % 1;
  X.save(); X.globalAlpha = a * Math.sin(ph * Math.PI); X.strokeStyle = '#fffaf0'; X.lineWidth = 4; X.lineCap = 'round'; X.beginPath(); const x0 = x + (k - 1) * 10, y0 = y - 6 - ph * 60;
  X.moveTo(x0, y0); X.quadraticCurveTo(x0 + 8 * Math.sin(ph * 6 + k), y0 - 12, x0, y0 - 24); X.stroke(); X.restore(); } }
function c7sx_sparkle(t, x, y, n, rad, seed, a = 1) { const tt = twos(t); for (let k = 0; k < n; k++) { const ph = (tt * 0.9 + rnd(k * 3 + seed)) % 1, an = rnd(k * 7 + seed) * 6.28, r = rad * (0.4 + 0.6 * rnd(k + seed));
  const px = x + Math.cos(an) * r, py = y + Math.sin(an) * r * 0.6 - ph * 30, s2 = 5 * Math.sin(ph * Math.PI); line(px - s2, py, px + s2, py, 2.5, '#fff6c0', 0.9 * a); line(px, py - s2, px, py + s2, 2.5, '#fff6c0', 0.9 * a); } }
function c7sx_grip(x, y, s, skin) { circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke(); }
function c7sx_arm(x, y, s, side, tx, ty, drop = 0) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const C7S_TBL = c7s_get(() => C7F_TBL, { x0: 318, x1: 1168, top: 792 });
function c7sx_table() {
  const { x0, x1, top } = C7S_TBL, G = c7s_get(() => C7F_OG, GROUND);
  rr(x0, top, x1 - x0, 22, 6); X.fillStyle = '#c8a46a'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#7a5a2a'; X.stroke();
  rr(x0 + 10, top + 20, x1 - x0 - 20, 40, 4); X.fillStyle = '#f4efe4'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#c8c0b0'; X.stroke();
  for (let k = 0; k < 18; k++) { const x = x0 + 30 + k * ((x1 - x0 - 60) / 17); line(x, top + 26, x, top + 56, 2, 'rgba(180,170,150,.6)'); }
  line(x0 + 10, top + 58, x1 - 10, top + 58, 5, C7S_GOLD);
  for (const x of [x0 + 26, x1 - 50]) { rr(x, top + 60, 24, G - top - 60, 5); X.fillStyle = '#a8844a'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a4a1e'; X.stroke(); }
}
function c7sx_smoke(t) {
  const tt = twos(t); X.save(); X.beginPath(); X.rect(-400, 120, 1700, GROUND - 260); for (let i = 0; i < 4; i++) { const cx = 100 + i * 344; X.rect(cx - 44, 0, 88, GROUND); } X.clip('evenodd');
  for (const [x0, w0] of [[250, 1], [600, 0.7], [-60, 0.8]]) for (let k = 0; k < 11; k++) { const ph = (tt * 0.06 + k / 11) % 1, y = 640 - ph * 520, x = x0 + Math.sin(ph * 5 + x0) * 30 + ph * 90;
    ell(x, y, (26 + 60 * ph) * w0, (20 + 34 * ph) * w0); X.fillStyle = `rgba(70,62,64,${0.34 * (1 - ph) * w0})`; X.fill(); }
  for (const x0 of [250, 600]) c7s_glow(x0, 660, 70, '255,120,60', 0.25 + 0.1 * Math.sin(tt * 4 + x0));
  X.restore();
}
function c7sx_nectar(x, y, s, fill) { if (fill <= 0) return; X.save(); X.translate(x, y); X.scale(s, s); ell(0, 1, 34, 6 * fill + 0.5); X.fillStyle = '#f6c23a'; X.fill(); ell(-8, 0, 10, 2 * fill + 0.3); X.fillStyle = '#fff0a8'; X.fill(); X.restore(); }
const c7s_nectar = (...a) => (typeof c7f_nectar === 'function' ? c7f_nectar : c7sx_nectar)(...a);
const c7s_bowl = (...a) => (typeof c7f_bowl === 'function' ? c7f_bowl : c7sx_bowl)(...a);
const c7s_goblet = (...a) => (typeof c7f_goblet === 'function' ? c7f_goblet : c7sx_goblet)(...a);
const c7s_jug = (...a) => (typeof c7f_jug === 'function' ? c7f_jug : c7sx_jug)(...a);
const c7s_steam = (...a) => (typeof c7f_steam === 'function' ? c7f_steam : c7sx_steam)(...a);
const c7s_sparkle = (...a) => (typeof c7f_sparkle === 'function' ? c7f_sparkle : c7sx_sparkle)(...a);
const c7s_grip = (...a) => (typeof c7f_grip === 'function' ? c7f_grip : c7sx_grip)(...a);
const c7s_arm = (...a) => (typeof c7f_arm === 'function' ? c7f_arm : c7sx_arm)(...a);
const c7s_chain = (...a) => (typeof c7f_chain === 'function' ? c7f_chain : c7sx_chain)(...a);
const c7s_cuff = (...a) => (typeof c7f_cuff === 'function' ? c7f_cuff : c7sx_cuff)(...a);
const c7s_ring = (...a) => (typeof c7f_ring === 'function' ? c7f_ring : c7sx_ring)(...a);
const c7s_zig = (...a) => (typeof c7f_zig === 'function' ? c7f_zig : c7sx_zig)(...a);
const c7s_table = t => (typeof c7f_table === 'function' ? c7f_table : c7sx_table)(t);
const c7s_smokeL = t => (typeof c7f_smoke === 'function' ? c7f_smoke : c7sx_smoke)(t);
// a name tag (c2c_tag's look: the box in empty space at screen (cx, cy), a line to the head's edge, the red dot)
function c7sx_tag(t, g, t0, t1, text, cx, cy) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1]), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(cx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(cy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}
const c7s_tag = (...a) => (typeof c2c_tag === 'function' ? c2c_tag : c7sx_tag)(...a);
// a speech bubble (bubbleCue's look) whose box sits in empty space (centre cx, cy on screen) and whose tail points at the mouth
function c7s_bubble(t, t0, tEnd, mx, my, text, cx, cy) {
  if (t < t0 || t > tEnd + 0.3) return; screen();
  const w = Math.min(txtW(text, PL.hand, 54) + 128, 1200), h = 120, x = clamp(cx - w / 2, SAFE_X, 1920 - SAFE_X - w), y = clamp(cy - h / 2, SAFE_Y, 1080 - SAFE_Y - h);
  cueIn(t, t0, tEnd, mx, my, () => {
    const up = my < y, ey = up ? y : y + h, sg = up ? 1 : -1;
    const bx = clamp(mx, x + 70, x + w - 70), a = Math.atan2(my - ey, mx - bx), tx = mx - Math.cos(a) * 16, ty = my - Math.sin(a) * 16;
    P([[bx - 28, ey + sg * 4], [tx, ty], [bx + 24, ey + sg * 4]]); X.fillStyle = '#fff'; X.fill(); X.lineWidth = 5; X.strokeStyle = PL.edge; X.stroke();
    rr(x, y, w, h, 50); X.fillStyle = '#fff'; X.fill(); X.stroke(); P([[bx - 24, ey + sg * 6], [bx + 20, ey + sg * 6]], false); X.lineWidth = 8; X.strokeStyle = '#fff'; X.stroke();
    TYPE = { t, t0: t0 + 0.17, cps: 28 }; txt(text, x + w / 2, y + 79, PL.hand, 54, PL.ink, 'center'); TYPE = null; });
}

// ---------- 3. the world ----------
const C7S_OG = c7s_get(() => C7F_OG, GROUND), C7S_OS = c7s_get(() => C7F_OS, 1.5), C7S_OX = c7s_get(() => C7F_OX, [452, 760, 1062]);
const C7S_LAST = c7s_get(() => C7F_LAST, [762, 788]);
const C7S_HEST = c7s_get(() => C7F_HEST, { x: 294, y: 898 }), C7S_HERA = c7s_get(() => C7F_HERA, { x: 232, y: 908 }), C7S_HADES = c7s_get(() => C7F_HADES, { x: 172, y: 920 });
const C7S_DEM = c7s_get(() => C7F_DEM, { x: 1214, y: 892 }), C7S_ZO = c7s_get(() => C7F_ZO, { x: 1318, y: OLY_STEP_Y(1318) }), C7S_POS = c7s_get(() => C7F_POS, { x: 1404, y: OLY_STEP_Y(1404) });
const C7S_GS = 0.45;                                                                    // the gods' size at the feast (c7_free)
const C7S_ZX1 = C7S_ZO.x - 20;                                                          // where Zeus stands after his step forward
const C7S_POSX1 = C7S_POS.x - 12;                                                       // Poseidon's half step up to clap him
const C7S_CUP = c7s_get(() => C7F_CUP, [392, 768]);                                    // Cottus's nectar bowl, held on the table (c7_free)
const C7S_JUGAT = [352, 718], C7S_JUGDOWN = [352, 770];                                 // Hestia's jug hand at the feast (c7_free) / set on the table's end
// the war far off: c7_free's smoke in the left gaps + a plume in the gap behind Zeus (left of the throne), with far flashes of battle
function c7s_smoke(t) {
  const T = c7s_T(), tt = twos(t), fl = T.flashes.reduce((m, f) => Math.max(m, t > f && t < f + 0.6 ? (t - f < 0.07 ? (t - f) / 0.07 : 1 - (t - f - 0.07) / 0.53) : 0), 0);
  c7s_smokeL(t);
  X.save(); X.beginPath(); X.rect(1176, 150, 190, 545); X.clip();
  for (let k = 0; k < 11; k++) { const ph = (tt * 0.06 + k / 11 + 0.37) % 1, y = 690 - ph * 520, x = 1236 + Math.sin(ph * 5 + 3) * 22 + ph * 70;
    ell(x, y, 22 + 54 * ph, 18 + 30 * ph); X.fillStyle = `rgba(70,62,64,${0.4 * (1 - ph)})`; X.fill(); }
  c7s_glow(1240, 700, 80, '255,120,60', 0.25 + 0.1 * Math.sin(tt * 4 + 2) + 0.55 * fl);
  X.restore();
  if (fl > 0) { X.save(); X.beginPath(); X.rect(-400, 120, 1700, GROUND - 260); for (let i = 0; i < 4; i++) { const cx = 100 + i * 344; X.rect(cx - 44, 0, 88, GROUND); } X.clip('evenodd');
    for (const x0 of [250, 600]) c7s_glow(x0, 640, 160, '255,200,140', 0.6 * fl); X.restore(); }
}
// the table top (c7_free's own: steaming bowls, goblets, the fruit heap), without the last bowl, which Briareos has won; he sets it down
// empty on "needed"
function c7sx_tableTop(t) {
  const top = C7S_TBL.top;
  for (const [x, k] of [[560, 0], [640, 1], [880, 0], [960, 1], [1000, 0]]) { if (k) c7s_goblet(x, top - 4, 0.9); else { c7s_bowl(x, top - 18, 0.62, 0.8); c7s_steam(t, x, top - 34, x); } }
  for (let k = 0; k < 5; k++) { circ(700 + k * 11 - (k > 2 ? 28 : 0), top - 8 - (k > 2 ? 12 : 0), 9); X.fillStyle = ['#c8372b', '#8a4a8a', '#e8c060'][k % 3]; X.fill(); X.lineWidth = 2; X.strokeStyle = '#3a2a1a'; X.stroke(); }
}
function c7s_tableTop(t) {
  const T = c7s_T();
  if (typeof c7f_tableTop === 'function') c7f_tableTop(t, { noLast: 1 }); else c7sx_tableTop(t);
  if (t > T.setLast) c7s_bowl(C7S_LAST[0], C7S_LAST[1] - 26, 1.05, 0);                  // the last bowl, set down empty
}
// Zeus's gold stool on the top step (the feast's seat at the table's head)
function c7s_stool(x, y) {
  const c = '#c8962a', e = '#7a5a12';
  for (const k of [-1, 1]) { line(x - 22 * k, y - 46, x + 20 * k, y - 2, 6, e); line(x - 22 * k, y - 46, x + 20 * k, y - 2, 3.5, c); }   // the crossed legs
  rr(x - 30, y - 52, 60, 9, 4); X.fillStyle = C7S_GOLD; X.fill(); X.lineWidth = 3; X.strokeStyle = e; X.stroke();
  rr(x - 26, y - 57, 52, 6, 3); X.fillStyle = '#3f6fb0'; X.fill();                      // a blue cushion (the throne's blue)
}
// ---- the three giants at t
const C7S_FEAST_OPEN = (t, i) => j => clamp(0.45 - j * 0.01) + 0.03 * Math.sin(twos(t) * 1.3 + j + i);   // c7_free's seated fan
function c7s_gSt(t, i) {
  const T = c7s_T(), s = C7S_OS, x = C7S_OX[i], tt = twos(t);
  const st = { i, x, G: C7S_OG, s, f: i === 2 ? -1 : 1, seat: true, rise: 0, lean: 0.04, tilt: -0.05, dim: 0, open: C7S_FEAST_OPEN(t, i) };
  const after = t >= T.hush, listen = t >= T.mainLook, turned = t >= T.turn, speaking = t >= T.v_cottus;
  const fists = t >= T.fist0, cheer = t >= T.leap;
  // the crowd: chatting and drowsy after the feast; hushed when Zeus rises; every head swings to Zeus at once on "Show"
  const swing = ease((t - T.turn) / 0.16);
  const chat = h => (Math.floor((tt + rnd(h * 7 + i)) * 2.2 + h) % 3 === 0);
  const roar = h => fists && t < T.e_memory_dark + 0.1 && (t > T.raise + 0.04 + rnd(h + i) * 0.1);
  st.crowd = h => {
    const r0 = rnd(h * 3 + i * 11), drowsy = r0 < 0.4, side = (h % 2 ? 1 : -1) * (rnd(h * 5 + i) < 0.3 ? -1 : 1), lxIdle = side * (0.6 + 0.4 * rnd(h + i)), ffIdle = side * (0.9 + 0.5 * rnd(h * 2 + i));
    if (cheer) return { eyes: h % 3 ? 'open' : 'closed', lx: 0.6, ff: 0.8, ly: -0.2, brow: 'up', mouth: h % 2 ? 'grin' : 'yell', bright: 0.6, dy: -2 * Math.abs(Math.sin(tt * 9 + h)) };
    if (fists) return { eyes: 'open', lx: 0.8, ff: 1, ly: 0.1, brow: 'frown', mouth: roar(h) ? 'yell' : 'flat', bright: 0.5, dy: roar(h) ? -3 : 0 };
    if (speaking && i !== 0) return { eyes: 'open', lx: -1, ff: -1.2, ly: -0.3, brow: 'flat', mouth: 'flat', bright: 0.4 };   // Briareos and Gyes: every head on Cottus
    if (turned) { const u = swing;                                                       // the swing: every head at once, features and eyes to Zeus
      return { eyes: u < 0.9 && u > 0.1 ? 'big' : 'open', lx: lerp(lxIdle, 1.4, u), ff: lerp(ffIdle, 1.5, u), ly: 0.25, brow: u > 0.5 ? 'up' : null, mouth: 'flat', bright: 0.5, dx: 6 * u }; }
    if (after) return { eyes: drowsy ? 'half' : 'open', lx: lxIdle, ff: ffIdle, ly: 0.2 + 0.4 * r0, brow: null, mouth: 'flat', bright: 0.3 };
    return { eyes: drowsy ? 'half' : 'open', lx: lxIdle, ff: ffIdle, ly: 0.3, brow: null, mouth: chat(h) && !drowsy ? 'O' : 'smile', bright: 0.4, blush: 0.4 };
  };
  // main heads: content at the feast; on Zeus once he rises
  const mainLook = listen ? 1.4 : (i === 2 ? 0.8 : -0.2);
  st.main = { eyes: listen ? 'open' : 'half', lx: mainLook, ff: listen ? 1.6 : undefined, ly: listen ? 0.35 : 0.3, brow: listen ? 'flat' : null, mouth: listen ? 'flat' : 'smile', bright: 0.5, blush: listen ? 0 : 0.5 };
  if (fists) st.main = { eyes: 'open', lx: 0.9, ly: 0.2, brow: 'frown', mouth: roar(0) ? 'yell' : 'flat', bright: 0.6 };
  if (cheer) st.main = { eyes: 'open', lx: 0.8, ly: 0, brow: 'up', mouth: 'grin', bright: 0.7, blush: 0.3 };
  // fan: c7_free's open fan; closed fists, raised, from "We will fight"
  const fu = j => ease((t - T.fist0 - (i === 0 ? 0 : 0.1 + 0.1 * i) - j * 0.02) / 0.14);
  const ru = ease((t - (i === 0 ? T.raise : T.bgRaise[i - 1])) / 0.3);
  if (fists) { st.open = j => lerp(C7S_FEAST_OPEN(t, i)(j), 0.62 + 0.03 * Math.sin(tt * 3 + j + i), ru); st.reach = 1 + 0.07 * ru + 0.03 * Math.sin(tt * 4 + i);
    st.fan = (j, k) => ({ fist: fu(j) }); }
  if (i === 0) Object.assign(st, c7s_cottusSt(t, st));
  if (i === 1) Object.assign(st, c7s_briareosSt(t, st));
  if (i === 2) Object.assign(st, c7s_gyesSt(t, st));
  return st;
}
// Cottus: holds his nectar bowl and pats his belly at the feast; rises on his name; hands to the chest; the bow; then the fists
function c7s_cottusSt(t, st) {
  const T = c7s_T(), s = st.s, x = st.x, o = {}, tt = twos(t);
  const rise = ease((t - T.cRise0) / (T.cRise1 - T.cRise0)); o.rise = rise;
  const H = [x, st.G - lerp(40, 150, rise) * s], S = [H[0], H[1] - 140 * s];
  // the feast (as c7_free ends): his left hand holding the nectar bowl on the table; the right patting his full belly
  if (t < T.v_cottus) {
    const pat = T.pats.reduce((m, p) => Math.max(m, c7s_pulse(t, p, 0.28)), 0);
    o.L = [C7S_CUP[0] + 6, C7S_CUP[1] + 6]; o.Lo = { a: 0.2, u: 0.4, bend: 1 };
    o.R = [x + 40 * s, H[1] - 40 * s - 12 * s * pat]; o.Ro = { a: Math.PI - 0.3, u: 0.4 };
    if (t > T.yawn && t < T.yawn + 0.75) { const cr = st.crowd; o.crowd = h => h === 3 ? { ...cr(h), eyes: 'closed', mouth: 'yell', ly: -0.4 } : cr(h); }   // one head yawns
  }
  o.cupHeld = t < T.cRise0 + 0.05;
  // the face: content at the feast; on Zeus; solemn and speaking; the bow on "son of Kronos"
  const mo = mouthOf('COTTUS', t), talkM = mo > 0.55 ? 'ahh' : mo > 0.12 ? 'O' : 'flat';
  const bow = c7s_pulse(t, T.bow, 1.05), nodH = h => (t > T.v_cottus_close && t < T.v_memory_dark) ? Math.max(0, Math.sin((t - T.v_cottus_close) * 4.2 + h * 0.8)) * 6 : 0;
  if (t >= T.v_cottus && t < T.fist0) {
    // his face word by word: steady on his name; earnest on "We know"; admiring on "wise"; eyes shut in the bow on "son of Kronos"
    const ph = t < T.know - 0.05 ? 0 : t < T.wise - 0.04 ? 1 : t < T.son - 0.04 ? 2 : 3;
    o.main = [{ eyes: 'open', lx: 0.9, ff: 1.2, ly: 0.3, brow: 'flat', mouth: 'flat', bright: 0.45 },
      { eyes: 'open', lx: 0.9, ff: 1.2, ly: 0.2, brow: 'worry', mouth: talkM, bright: 0.6 },
      { eyes: 'big', lx: 0.9, ff: 1.2, ly: 0, brow: 'up', mouth: talkM === 'flat' ? 'smile' : talkM, bright: 0.9 },
      { eyes: 'closed', lx: 0.9, ff: 1.2, ly: 0.6, brow: 'worry', mouth: talkM === 'flat' ? 'smile' : talkM, bright: 0.4 }][ph];
    o.crowd = h => ({ eyes: ph === 3 && h % 2 ? 'closed' : ph === 2 ? 'big' : 'open', lx: 0.8, ff: 1, ly: 0.3 + 0.5 * bow, brow: ph >= 2 ? 'up' : 'flat', mouth: ph >= 2 ? 'smile' : 'flat', bright: 0.4 + 0.3 * (ph === 2), dy: nodH(h) + 10 * bow });
    o.tilt = -0.05 + 0.22 * bow; o.lean = 0.04 + 0.1 * bow;
  }
  if (t >= T.fist0) o.main = { eyes: 'open', lx: 0.9, ly: 0.2, brow: 'frown', mouth: talkM === 'flat' ? 'flat' : talkM, bright: 0.6 };
  if (t >= T.leap) o.main = { eyes: 'open', lx: 0.8, ly: 0, brow: 'up', mouth: 'grin', bright: 0.7, blush: 0.3 };
  // the main hands: flat on the chest from "We know"; raised fists from "We will fight"
  if (t >= T.v_cottus && t < T.fist0) {
    const hu = ease((t - T.hands) / 0.35), chestL = [S[0] - 14 * s, S[1] + 34 * s], chestR = [S[0] + 18 * s, S[1] + 62 * s];
    const sw = ease((t - T.sweep) / 0.3) * (1 - hu), restL = [x - 80 * s, H[1] + 2 * s], restR = c7s_mv([x + 80 * s, H[1] + 2 * s], [S[0] + 175 * s, S[1] + 95 * s], sw);   // the open hand sweeps out toward his brothers
    o.L = c7s_mv(restL, chestL, hu); o.R = c7s_mv(restR, chestR, hu);
    o.Lo = { a: lerp(Math.PI / 2, 0.05, hu), u: 0.6, hs: lerp(1.25, 1.5, hu), flat: hu > 0.5 }; o.Ro = { a: lerp(Math.PI / 2 - 1.2 * sw, Math.PI - 0.05, hu), u: 0.6 + 0.4 * sw, hs: lerp(1.25, 1.5, hu), flat: hu > 0.5 };
  }
  if (t >= T.fist0) { const ru = ease((t - T.raise) / 0.3), up = [[S[0] - 70 * s, S[1] - 150 * s], [S[0] + 96 * s, S[1] - 144 * s]], chest = [[S[0] + 4 * s, S[1] + 52 * s], [S[0] + 26 * s, S[1] + 80 * s]];
    o.L = c7s_mv(chest[0], up[0], ru); o.R = c7s_mv(chest[1], up[1], ru); o.Lo = { fist: ease((t - T.fist0) / 0.15), bend: -1 }; o.Ro = { fist: ease((t - T.fist0) / 0.15), bend: 1 }; }
  return o;
}
// Briareos: drains the last bowl at the feast and sets it down on "needed"; then listens; looks at Cottus; fists
function c7s_briareosSt(t, st) {
  const T = c7s_T(), s = st.s, x = st.x, o = {}, H = [x, st.G - 40 * s], S = [x, H[1] - 140 * s];
  if (t < T.setLast + 0.4) {
    const down = ease((t - T.drain1) / 0.34), mouthPt = [x + 22 * s, S[1] - 54 * s];
    o.R = c7s_mv([mouthPt[0] + 6, mouthPt[1] + 24], [C7S_LAST[0] + 4, C7S_LAST[1] - 20], down); o.Ro = { a: lerp(-0.9, -0.2, down), u: 0.4, front: down > 0.6 };
    o.L = [x - 40 * s, H[1] - 60 * s]; o.Lo = { a: 0.4, u: 0.4 };
    o.lastBowl = t < T.setLast ? 'hand' : null;
    o.tilt = lerp(-0.22, -0.05, down);
    if (t < T.drain1) o.main = { eyes: 'closed', lx: 0, ly: 0, mouth: 'O', blush: 0.6 };
    else if (t < T.setLast + 0.4) o.main = { eyes: 'half', lx: -0.3, ly: 0.5, mouth: 'smile', blush: 0.6, bright: 0.4 };
  }
  if (t > T.v_cottus && t < T.v_cottus_close) { const n = c7s_pulse(t, T.bNod[0], 0.4); o.tilt = -0.05 + 0.12 * n; o.main = { eyes: 'open', lx: -0.9, ly: 0.2 + 0.5 * n, brow: 'flat', mouth: 'flat', bright: 0.4 }; }
  return o;
}
// Gyes: faces left at the feast (as c7_free), chatting with Briareos; when Zeus rises he stops and turns round to him
function c7s_gyesSt(t, st) {
  const T = c7s_T(), o = {}, tt = twos(t);
  const turnU = clamp((t - T.gyesTurn0) / (T.gyesTurn1 - T.gyesTurn0));
  o.f = turnU >= 0.5 ? 1 : -1; o.lean = 0.04 + 0.12 * Math.sin(turnU * Math.PI);   // he turns round (a snap on twos, leaning into it)
  if (t < T.mainLook) { const talk = Math.abs(Math.sin(tt * 7)) > 0.5; o.main = { eyes: 'open', lx: 0.7, ly: 0.2, brow: 'up', mouth: talk ? 'O' : 'smile', bright: 0.5, blush: 0.4 }; }
  else if (turnU < 1) o.main = { eyes: 'big', lx: 0.9, ly: 0.3, brow: 'up', mouth: 'flat', bright: 0.5 };   // looking back over his shoulder at Zeus, turning
  // listening in the close shot of Zeus: hard on "Titans", a slow grave nod on "ten long years", eyes wide on "Show"
  if (t > T.titans1 - 0.04 && t < T.show) { const nd = c7s_pulse(t, T.ten, 0.7);
    o.main = { eyes: t > T.ten ? 'half' : 'open', lx: 1.4, ff: 1.6, ly: 0.35 + 0.5 * nd, brow: t > T.ten ? 'worry' : 'frown', mouth: t > T.ten ? 'frown' : 'flat', bright: 0.4 }; o.tilt = -0.05 + 0.12 * nd; }
  if (t > T.v_cottus && t < T.v_cottus_close) { const n = 10 * c7s_pulse(t, T.bNod[1], 0.4), cr = st.crowd; o.crowd = h => ({ ...cr(h), dy: n }); o.tilt = -0.05 + 0.1 * c7s_pulse(t, T.bNod[1], 0.4); }
  return o;
}
// draw one giant (Gyes's turn squashes him about his middle); returns his geometry
function c7s_giant(t, i) {
  const st = c7s_gSt(t, i), sx = st.sx ?? 1;
  if (sx !== 1) { X.save(); X.translate(st.x, 0); X.scale(sx, 1); X.translate(-st.x, 0); }
  const g = c7s_hh(t, st);
  if (sx !== 1) X.restore();
  g.st = st; return g;
}
// ---- the gods at t: Hestia (jug), Hera and Hades (goblets) at the left end; Demeter (cup) at the right end; Zeus at the table's head
// on the top step (on his stool, then standing, the bolt in his right hand); Poseidon behind him
function c7s_gods(t, o = {}) {
  const T = c7s_T(), out = {}, s = C7S_GS, tt = twos(t);
  const leap = y => y - 26 * c7s_pulse(t, T.leap, 0.36);                                   // the gods leap up on "cheered"
  const cheer = t > T.leap, onCottus = t > T.answered && t < T.fist0, onZeus = t > T.rise;
  const yell = k => cheer && t < T.leap + 1.25 + k * 0.1;
  // Hades and Hera (goblets, mid-toast as c7_free ends), Hestia (the golden jug): when Zeus rises Hestia sets the jug down on the table's
  // end and Hera and Hades lower their goblets one after the other; they watch Zeus, then Cottus; cheer, cups and jug up
  const heraFace = t < T.cupsDown[0] + 0.2, hdDown = ease((t - T.cupsDown[1]) / 0.25), hrDown = ease((t - T.cupsDown[0]) / 0.25);
  const hdR = c7s_mv(c7s_arm(C7S_HADES.x, C7S_HADES.y, s, 1, 204, 790), [0.32, 0.55], hdDown);
  out.hades = HADES({ t, x: C7S_HADES.x, y: leap(C7S_HADES.y), s, flip: false, L: cheer ? 'cheer' : 'rest', R: cheer ? poseAt(t, [[0, [0.32, 0.55]], [T.leap, 'up']], 0.25) : hdR,
    mouth: yell(0) ? 'yell' : cheer ? 'smile' : onZeus ? 'flat' : 'smile', look: 0.6, lookUp: onCottus ? 0.9 : onZeus ? 0.35 : 0.2, brow: onZeus && !cheer ? 0.4 : 0 });
  c7s_goblet(out.hades.hands[1][0], out.hades.hands[1][1] - 6, 0.9); c7s_grip(out.hades.hands[1][0], out.hades.hands[1][1], s, C7S_GSK.HADES);
  const hrL = c7s_mv(c7s_arm(C7S_HERA.x, C7S_HERA.y, s, -1, 190, 790), [0.32, 0.55], hrDown);
  out.hera = HERA({ t, x: C7S_HERA.x, y: leap(C7S_HERA.y), s, flip: heraFace, L: heraFace ? hrL : 'rest',
    R: heraFace ? 'rest' : cheer ? poseAt(t, [[0, [0.32, 0.55]], [T.leap + 0.05, 'up']], 0.25) : [0.32, 0.55],
    mouth: yell(1) ? 'yell' : cheer ? 'smile' : onZeus ? 'flat' : 'smile', look: heraFace ? -0.3 : 0.6, lookUp: onCottus ? 0.9 : onZeus ? 0.35 : 0.2, brow: onZeus && !cheer ? -0.4 : 0 });
  { const hh = heraFace ? out.hera.hands[0] : out.hera.hands[1]; c7s_goblet(hh[0], hh[1] - 6, 0.9); c7s_grip(hh[0], hh[1], s, C7S_GSK.HERA); }
  const jugDown = ease((t - (T.jugSet - 0.22)) / 0.22), jugUp = ease((t - T.leap) / 0.3), jugAt = c7s_mv(C7S_JUGAT, C7S_JUGDOWN, jugDown);
  const hsR = jugUp > 0 ? c7s_mv(c7s_arm(C7S_HEST.x, C7S_HEST.y, s, 1, jugAt[0], jugAt[1]), [0.25, -1], jugUp) : c7s_arm(C7S_HEST.x, C7S_HEST.y, s, 1, jugAt[0], jugAt[1]);
  out.hestia = HESTIA({ t, x: C7S_HEST.x, y: leap(C7S_HEST.y), s, flip: false, L: cheer ? 'cheer' : c7s_arm(C7S_HEST.x, C7S_HEST.y, s, -1, 300, 800), R: hsR,
    mouth: yell(2) ? 'yell' : cheer ? 'smile' : onZeus ? 'flat' : 'smile', lookUp: onCottus ? 0.95 : onZeus ? 0.4 : 0.45, look: 0.6, brow: 0 });
  c7s_jug(out.hestia.hands[1][0], out.hestia.hands[1][1], 0.5, lerp(-0.1, 0.25, jugUp)); c7s_grip(out.hestia.hands[1][0], out.hestia.hands[1][1], s, C7S_GSK.HESTIA);
  // Demeter (empty-handed, as c7_free ends): turns round to Zeus when he rises; cheers
  const demTurned = t > T.demTurn;
  out.dem = DEMETER({ t, x: C7S_DEM.x, y: leap(C7S_DEM.y), s, flip: !demTurned, L: 'rest', R: demTurned && cheer ? 'cheer' : 'rest', mouth: yell(3) ? 'yell' : cheer ? 'smile' : onZeus ? 'flat' : 'smile',
    look: demTurned ? 0.3 : -0.6, lookUp: demTurned ? -0.6 : 0.6, brow: 0 });
  // Poseidon: behind Zeus; a half step up and a clap on the shoulder on "cheered", a laugh; steps back before "war"
  const pstep = ease((t - T.posStep0) / (T.posStep1 - T.posStep0)) * (1 - ease((t - T.unclap) / 0.3)), px = lerp(C7S_POS.x, C7S_POSX1, pstep);
  const z = c7s_zeusSt(t), zsh = [z.x + 50 * s, z.y - 290 * s + 2 * s];                 // the top of Zeus's near (screen-right) shoulder
  const clapU = ease((t - (T.clap - 0.14)) / 0.14) * (1 - ease((t - T.unclap) / 0.2)), clapBump = 6 * c7s_pulse(t, T.clap, 0.14);
  const posL = clapU > 0 ? c7s_mv(POSE.rest, c7s_arm(px, C7S_POS.y, s, -1, zsh[0] + 4, zsh[1] + 2 + clapBump), clapU) : 'rest';
  out.pos = POSEIDON({ t, x: px, y: leap(C7S_POS.y), s, flip: true, walk: t > T.posStep0 && t < T.posStep1 ? 2.4 : 0, L: posL, R: cheer ? 'cheer' : 'rest',
    mouth: t > T.hit ? 'O' : cheer && t < T.unclap ? (yell(4) ? 'yell' : 'smile') : onZeus ? 'flat' : 'smile', eyes: t > T.hit ? 'big' : undefined, look: -0.5, lookUp: 0.15, brow: t > T.hit ? -0.5 : 0 });   // the thunder: his laugh stops
  // Zeus
  c7s_stool(C7S_ZO.x, C7S_ZO.y);
  out.zeus = c7s_drawZeus(t, z);
  if (clapU > 0.6) { const hh = out.pos.hands[0]; c7s_grip(hh[0], hh[1], s, C7S_GSK.POSEIDON); }   // Poseidon's hand ON Zeus's shoulder (drawn over him)
  return out;
}
// Zeus's state at t
function c7s_zeusSt(t) {
  const T = c7s_T(), s = C7S_GS, x0 = C7S_ZO.x, y = C7S_ZO.y;
  const z = { s, y, x: x0, pose: 'stand', flip: true, walk: 0, L: 'rest', R: [0.3, -0.45], look: -0.6, lookUp: 0.3, brow: 0.6, eyes: 'open', mouth: 'flat', tilt: 0, talk: undefined, sx: 1, boltRot: 0.25, flare: 0.35 };
  if (t < T.rise) {                                                                     // seated on the stool, the bolt upright on his knee, watching them
    z.pose = 'sit'; z.R = c7s_arm(x0, y, s, 1, x0 - 22, y - 62, 40 * s); z.L = c7s_arm(x0, y, s, -1, x0 - 40, y - 52, 40 * s); z.boltRot = -0.15;
    const gl = ease((t - T.zGlance0) / 0.25) * (1 - ease((t - T.zGlance1) / 0.3));
    z.look = -0.7; z.lookUp = lerp(0.35, -0.7, gl); z.tilt = -0.08 * gl; z.eyes = t > T.zLook ? 'half' : 'open'; z.brow = t > T.zLook ? 0.9 : 0.4; z.mouth = 'flat';
    return z;
  }
  const up = ease((t - T.rise) / 0.4), wu = clamp((t - T.up1) / (T.walk1 - T.up1));
  z.pose = up < 0.5 ? 'sit' : 'stand'; z.y = y - 5 * Math.sin(up * Math.PI); z.x = lerp(x0, C7S_ZX1, ease(wu)); z.walk = wu > 0 && wu < 1 ? 2.2 : 0;
  z.mouth = 'flat'; z.lookUp = 0.4; z.look = -0.7;
  // his face word by word: set as he rises; earnest on "Children"; hard on "fought"; weary on "ten long years"; commanding on "Show";
  // warm on "Remember ... light"
  z.brow = t < T.children ? 1 : t < T.fought ? 0.3 : t < T.ten ? 1.1 : t < T.show ? 0.6 : t < T.remember ? 1.2 : 0.1;
  z.eyes = t > T.ten && t < T.show - 0.1 ? 'half' : t > T.remember + 0.3 && t < T.light ? 'half' : 'open';
  if (t > T.light - 0.05 && t < T.e_giants_turn) z.mouth = 'smile';
  // the bolt: raised high as he rises, down to the shoulder on "spoke"; pointed at the smoke on "Show them"; back to the shoulder on
  // "Remember"; raised high on "cheered"
  z.R = poseAt(t, [[0, c7s_arm(x0, y, s, 1, x0 - 22, y - 62, 40 * s)], [T.rise, [0.25, -0.98]], [T.spoke, [0.3, -0.45]], [T.point, [-0.62, -0.85]], [T.remember - 0.1, [0.3, -0.45]], [T.leap - 0.05, [0.2, -1]]], 0.3);
  z.boltRot = t < T.point ? 0.2 : t < T.remember - 0.1 ? -0.75 + 0.05 * Math.sin(twos(t) * 6) : 0.22;
  // the free (left) hand: open toward them on "new allies"; a fist on "fought"; flat on his chest on "Remember"; a fist up in the cheer
  const chest = c7s_arm(z.x, y, s, -1, z.x - 8, y - 290 * s + 66 * s);
  z.L = poseAt(t, [[0, 'rest'], [T.present, 'present'], [T.zFist, 'fist'], [T.years + 0.2, 'present'], [T.show, 'rest'], [T.chest, chest], [T.light + 0.5, 'rest'], [T.leap, [0.45, -0.55]]], 0.32);
  z.talk = t > T.v_zeus_line - 0.1 && t < T.e_giants_turn ? 'ZEUS' : undefined;
  z.tilt = 0.04 * Math.sin((t - T.ten) * 9) * (t > T.ten && t < T.years + 0.4 ? 1 : 0) + (t > T.chest && t < T.light + 0.4 ? 0.07 : 0);
  z.flare = t < T.point ? 0.35 : Math.max(0.4, 0.4 + 0.6 * Math.exp(-(t - T.flare) * 2.2) * (t > T.flare ? 1 : 0), t > T.lightGlow ? 0.4 + 0.5 * Math.exp(-(t - T.lightGlow) * 1.6) : 0);
  // the nod to Cottus on "for you"
  if (t > T.nod - 0.05 && t < T.nod + 0.6) z.tilt += 0.18 * c7s_pulse(t, T.nod, 0.55);
  if (t >= T.fist0 && t < T.leap) { z.mouth = t > T.nod ? 'smile' : 'flat'; z.brow = t > T.nod ? 0.3 : 0.8; }
  // the cheer: smiling, turned to Poseidon after the clap; on "Now they wanted war" back to the smoke, the smile hardening
  if (t >= T.leap) {
    const toP = t > T.zToPos && t < T.zBack, tu = clamp((t - T.zToPos) / 0.18), tb = clamp((t - T.zBack) / 0.18);
    z.flip = !toP; if (toP && tu < 0.5) z.flip = true; if (t >= T.zBack && tb < 0.5) z.flip = false;
    const hard = ease((t - T.harden) / 0.3);
    z.mouth = hard > 0.5 ? 'flat' : t < T.leap + 1.0 ? 'yell' : 'smile'; z.brow = toP ? 0.3 : lerp(0.1, 1.3, hard); z.eyes = hard > 0.5 ? 'half' : 'open';
    z.look = toP ? 0.6 : -0.8; z.lookUp = toP ? 0.1 : lerp(0.1, -0.35, ease((t - T.zBack) / 0.3));
    z.flare = 0.5 + 0.5 * Math.exp(-(t - T.leap) * 2) + (t > T.hit ? 1.2 * Math.exp(-(t - T.hit) * 2.4) : 0);
    z.y = y - 26 * c7s_pulse(t, T.leap, 0.36);
  }
  return z;
}
function c7s_drawZeus(t, z) {
  const s = z.s;
  if (z.sx !== 1) { X.save(); X.translate(z.x, 0); X.scale(z.sx, 1); X.translate(-z.x, 0); }
  const g = ZEUS({ t, x: z.x, y: z.y, s, flip: z.flip, pose: z.pose, walk: z.walk, L: z.L, R: z.R, look: z.look, lookUp: z.lookUp, brow: z.brow, eyes: z.eyes, mouth: z.mouth, talk: z.talk, tilt: z.tilt });
  const [hx, hy] = g.hands[1]; BOLT(t, hx, hy + 2 * s, s * 1.15, z.boltRot, { flare: z.flare }); c7s_grip(hx, hy, s, C7S_GSK.ZEUS);
  if (z.sx !== 1) X.restore();
  g.z = z; return g;
}
// the whole hall at t (every hall view draws this same world); o.front(g) draws after the people
function c7s_world(t, o = {}) {
  const T = c7s_T(), g = { gs: [] };
  PLACES.olympus_hall(t, { rich: 1, othrys: 1,
    back: () => {
      c7s_smoke(t);
      for (const i of [1, 0, 2]) g.gs[i] = c7s_giant(t, i);
      c7s_table(t); c7s_tableTop(t);
      for (const i of [1, 0, 2]) for (const f of g.gs[i].later) { X.save(); f(); X.restore(); }   // arms reaching onto the table
      // bowls held: Cottus's nectar bowl, Briareos's last bowl (at his mouth)
      const c = g.gs[0], cup = c.st.cupHeld ? [c.hands[0][0] + 4, c.hands[0][1] - 14] : [C7S_CUP[0] + 10, C7S_TBL.top - 19];   // Cottus's nectar bowl (c7_free's), left on the table when he rises
      c7s_bowl(cup[0], cup[1], 0.72); c7s_nectar(cup[0], cup[1], 0.72, 1);
      const br = g.gs[1]; if (br.st.lastBowl) { const h = br.hands[1]; X.save(); X.translate(h[0], h[1] - 8); X.rotate(lerp(-0.9, 0, ease((t - T.drain1) / 0.34))); c7s_bowl(0, 0, 1.05, 0); X.restore(); }
    },
    cast: () => { Object.assign(g, c7s_gods(t, o)); if (o.cast) o.cast(g); },
    front: () => { if (o.front) o.front(g); } });
  return g;
}

// ---------- the memory (night-blue): Cottus kneeling in the cave, his wrists cuffed and chained to a floor ring, heads bowed; the bolt
// comes down, its crack runs into the chain, the cuffs burst open and fall, the hands rise open, the heads lift into light ----------
function c7s_memory(t) {
  const T = c7s_T(), tt = twos(t), d = t - T.burst, u0 = clamp((t - T.v_memory_dark) / (T.iris - T.v_memory_dark));
  const [kx, ky] = c7s_kick(t, [T.burst], 22); cam(1 + 0.05 * ease(u0), 0.5, 0.52, kx, ky);
  const free = ease((t - T.free) / 0.5), lift = ease((t - T.burst - 0.1) / 0.6);
  // the cave: dark rock, the floor
  X.fillStyle = '#2a221c'; X.fillRect(-200, -200, 2320, 1480);
  for (let i = 0; i < 14; i++) { ell(rnd(i * 3) * 1920, rnd(i * 7) * 900, 170 + 120 * rnd(i), 100 + 60 * rnd(i * 5)); X.fillStyle = i % 2 ? '#352b23' : '#30271f'; X.fill(); }
  rr(-200, 990, 2320, 400, 0); X.fillStyle = '#3a2f26'; X.fill(); line(-200, 990, 2120, 990, 6, '#1e1813');
  // light from above once the bolt strikes ("out of the dark")
  if (lift > 0) { const g2 = X.createLinearGradient(0, -100, 0, 1000); g2.addColorStop(0, `rgba(255,240,200,${0.5 * lift})`); g2.addColorStop(1, 'rgba(255,240,200,0.04)'); X.fillStyle = g2; P([[700, -100], [1220, -100], [1520, 1000], [400, 1000]]); X.fill(); }
  // Cottus (the same giant), kneeling: wrists down at the ring, cuffed; after the burst his open hands rise and the heads lift
  const ring = [960, 1000], s = 2.1;
  const hL = c7s_mv([878, 930], [720, 620], lift), hR = c7s_mv([1042, 930], [1200, 620], lift);
  const sad = lift < 0.5;
  const g = c7s_hh(t, { i: 0, x: 960, G: 1000, s, f: 1, up: 0, lean: lerp(0.32, 0.05, lift), tilt: lerp(0.3, -0.1, lift), dim: 0, open: j => lerp(0.05, 0.5, lift),
    L: hL, R: hR, Lo: { a: lerp(Math.PI / 2, -Math.PI / 2 - 0.4, lift), u: lerp(0.2, 1, free), hs: 1.4 }, Ro: { a: lerp(Math.PI / 2, -Math.PI / 2 + 0.4, lift), u: lerp(0.2, 1, free), hs: 1.4 },
    main: sad ? { eyes: d > 0 ? 'big' : 'closed', ly: 0.8, brow: 'worry', mouth: d > 0 ? 'O' : 'frown' } : { eyes: 'big', ly: -0.6, brow: 'up', mouth: 'O', bright: 0.9 },
    crowd: h => sad ? { eyes: d > 0 ? 'big' : h % 3 ? 'closed' : 'half', ly: 0.8, brow: 'worry', mouth: 'frown', dy: 10 } : { eyes: 'big', ly: -0.7, brow: 'up', mouth: h % 2 ? 'O' : 'flat', bright: 0.9 } });
  // the cuffs (c7_free's) on the wrists, the chains (c7_free's) down to the ring; burst open and falling after the strike
  c7s_ring(ring[0], ring[1], 2.2);
  g.hands.forEach((h, k) => { const w = g.wrists[k], a = Math.atan2(h[1] - w[1], h[0] - w[0]) + Math.PI / 2, cx = lerp(w[0], h[0], 0.74), cy = lerp(w[1], h[1], 0.74);
    if (d < 0) { c7s_cuff(cx, cy, a, s * 0.95); c7s_chain(cx, cy + 10, ring[0] + (k ? 22 : -22), ring[1] - 22, 2, 18, 0.35); }
    else { const u = clamp(d / 0.45), w0 = [lerp(w[0], h[0], 0.74), 930 - 20], fx = (k ? 1060 : 860) + (k ? 90 : -90) * u, fy = lerp(cy, 1010, u * u);
      c7s_cuff(fx, fy, lerp(a, 1.5 + k, u), s * 0.95, Math.min(1, d / 0.1));
      c7s_chain(ring[0] + (k ? 26 : -26), ring[1] - 14, ring[0] + (k ? 170 : -170) * Math.min(1, u + 0.3), ring[1] + 4, 2, 6, 0.35); } });
  // the bolt: Zeus's arm comes down from the top right with it; on "out" its crack runs into the chain at the ring
  const ba = ease((t - T.strike + 0.3) / 0.3), bx = lerp(1760, 1500, ba), by = lerp(60, 250, ba);
  line(2150, -160, bx + 40, by - 10, 72, '#cfc8ba'); line(2150, -160, bx + 40, by - 10, 60, '#f6f2e8');                       // his white sleeve
  BOLT(t, bx - 10, by + 6, 1.6, -2.3, { flare: 0.5 + 0.5 * ease((t - T.strike) / 0.1) }); c7s_grip(bx, by, 2.1, C7S_GSK.ZEUS);
  if (d > -0.06 && d < 0.6) { const a = d < 0.3 ? 1 : 1 - (d - 0.3) / 0.3, tip = [bx - 150, by + 150];
    c7s_zig(t, tip[0], tip[1], ring[0] + 30, ring[1] - 30, a, 14, 3, 6, 40); }
  if (d > 0 && d < 1) { c7s_glow(ring[0], ring[1] - 30, 320, '255,240,200', 0.9 * (1 - d));
    for (let n = 0; n < 12; n++) { const an = -Math.PI * (0.08 + 0.84 * rnd(n * 3 + 1)), v = 420 + 360 * rnd(n + 7), px = ring[0] + Math.cos(an) * v * d, py = ring[1] - 30 + Math.sin(an) * v * d + 900 * d * d;
      X.save(); X.translate(px, py); X.rotate(d * 11 + n); ell(0, 0, 22, 13); X.lineWidth = 11; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 6; X.strokeStyle = n % 3 ? '#9a98a4' : '#ffd890'; X.stroke(); X.restore(); } }
  for (let k = 0; k < 14; k++) { const ph = (tt * 0.15 + rnd(k * 5)) % 1; circ(300 + rnd(k) * 1320, 1000 - ph * 1100, 4); X.fillStyle = 'rgba(220,210,190,0.5)'; X.fill(); }   // dust
  // the memory look: night-blue, a soft dark rim, a pale inner frame (all inside the frame)
  screen(); X.save(); X.globalCompositeOperation = 'color'; X.fillStyle = 'rgba(64,96,190,0.78)'; X.fillRect(0, 0, 1920, 1080); X.restore();
  const vg = X.createRadialGradient(960, 540, 420, 960, 540, 1100); vg.addColorStop(0, 'rgba(8,14,40,0)'); vg.addColorStop(1, 'rgba(8,14,40,0.7)'); X.fillStyle = vg; X.fillRect(0, 0, 1920, 1080);
  rr(46, 34, 1828, 1012, 60); X.lineWidth = 6; X.strokeStyle = 'rgba(190,210,255,0.6)'; X.stroke();
  if (d > 0 && d < 0.3) { X.fillStyle = `rgba(235,242,255,${0.75 * (1 - d / 0.3)})`; X.fillRect(0, 0, 1920, 1080); }   // the bolt's white flash
}

// ---------- 4. framings [zoom, focus x, focus y] (world px) and views ----------
const c7s_f = (z, x, y) => [z, x / 1920, y / 1080];
const C7S_F = {
  table: [c7s_f(1.0, 960, 560), c7s_f(1.28, 1040, 600)],          // the wide after the feast (c7_free's welcome wide), pushing in toward Zeus
  stand: [c7s_f(2.0, 1170, 640), c7s_f(2.08, 1186, 632)],         // medium: Gyes left, Zeus, Poseidon, Demeter whole, the throne
  zeus_line: [c7s_f(2.9, 1232, 534), c7s_f(3.5, 1256, 522)],     // Zeus speaking, Gyes's heads listening at the left, the smoke rising behind him
  giants_turn: [c7s_f(1.06, 930, 560), c7s_f(1.12, 950, 556)],    // wide: all three giants and Zeus
  cottus: [c7s_f(1.7, 500, 640), c7s_f(1.72, 500, 450)],          // low angle: tilting up as he rises
  cottus_close: [c7s_f(2.75, 560, 420), c7s_f(2.95, 556, 416)],   // close-up: his main face, the hands on his chest
  fists: [c7s_f(1.36, 800, 450), c7s_f(1.4, 806, 448)],          // medium: the three giants' fists, Zeus at the right
  cheer: [c7s_f(1.0, 960, 540), c7s_f(1.04, 980, 540)],   // all six gods and the three giants cheering (Hestia's jug at the left, Poseidon's clap at the right)
  war: [c7s_f(4.3, 1300, 556), c7s_f(4.6, 1298, 552)],            // close-up: Zeus's face and the bolt
};
const c7s_k = (t, f) => [t, ...f];
VIEW('c7_speech.table', (t, V) => {
  camPath(t, [c7s_k(V.t, C7S_F.table[0]), c7s_k(V.t1, C7S_F.table[1])]);
  c7s_world(t);
});
VIEW('c7_speech.stand', (t, V) => {
  const T = c7s_T(), [kx, ky] = c7s_kick(t, [T.up1], 5);
  camPath(t, [c7s_k(V.t, C7S_F.stand[0]), c7s_k(V.t1, C7S_F.stand[1])], kx, ky);
  c7s_world(t);
});
VIEW('c7_speech.zeus_line', (t, V) => {
  const T = c7s_T(), hh = handheld(t, 1.4, 2), F = C7S_F.zeus_line;
  camPath(t, [c7s_k(V.t, F[0]), c7s_k(V.t1, F[1])], hh[0], hh[1]);
  c7s_world(t);
});
VIEW('c7_speech.giants_turn', (t, V) => {
  const T = c7s_T(), [kx, ky] = c7s_kick(t, [T.flare], 4);
  camPath(t, [c7s_k(V.t, C7S_F.giants_turn[0]), c7s_k(V.t1, C7S_F.giants_turn[1])], kx, ky);
  const g = c7s_world(t), [mx, my] = w2s(g.zeus.mouth[0], g.zeus.mouth[1]);
  c7s_bubble(t, T.bubZ0, T.bubZ1, mx, my, 'Show them your strength.', mx + 40, 106);   // at the top, above every head, hand and the bolt
});
VIEW('c7_speech.cottus', (t, V) => {
  const T = c7s_T(), hh = handheld(t, lerp(0, 2, ease((t - T.cRise0) / 0.4)), 7), F = C7S_F.cottus;
  camPath(t, [c7s_k(V.t, F[0]), c7s_k(T.cRise0, F[0]), c7s_k(T.cRise1 + 0.1, F[1]), c7s_k(V.t1, c7s_f(1.74, 502, 446))], hh[0], hh[1]);
  const g = c7s_world(t);
  c7s_tag(t, g.gs[0], T.tag0, T.tag1, 'COTTUS', 230, 600);   // over the column at his left, at chest height (the line meets his head from below-left, past no face)
});
VIEW('c7_speech.cottus_close', (t, V) => {
  const T = c7s_T(), F = C7S_F.cottus_close;
  camPath(t, [c7s_k(V.t, F[0]), c7s_k(V.t1, F[1])]);
  c7s_world(t);
});
VIEW('c7_speech.memory_dark', (t, V) => {                                 // + beat fists ("Now we will fight the Titans for you")
  const T = c7s_T();
  if (t < T.iris) { c7s_memory(t); return; }
  const F = C7S_F.fists, [kx, ky] = c7s_kick(t, [T.raise + 0.12], 12);
  camPath(t, [c7s_k(T.iris, F[0]), c7s_k(V.t1, F[1])], kx, ky);
  const g = c7s_world(t), c = g.gs[0], [cx, cy] = w2s(c.S[0], c.S[1] + 40);
  const r = 1500 * (1 - ease((t - T.iris) / 0.3));                                     // the memory shrinks away onto Cottus's chest
  if (r > 1) { X.save(); screen(); X.beginPath(); X.arc(cx, cy, r, 0, Math.PI * 2); X.clip(); c7s_memory(T.iris - 0.001); X.restore();
    X.save(); screen(); X.beginPath(); X.arc(cx, cy, r, 0, Math.PI * 2); X.lineWidth = 8; X.strokeStyle = 'rgba(190,210,255,0.8)'; X.stroke(); X.restore(); }
  const [mx, my] = w2s(c.mouth[0], c.mouth[1]); c7s_bubble(t, T.bubC0, T.bubC1, mx, my, 'We will fight the Titans for you.', mx + 440, my + 360);   // over the giants' bellies, below the raised fists
});
VIEW('c7_speech.cheer', (t, V) => {                                        // + beat war ("Now they wanted war"): in to Zeus's face
  const T = c7s_T(), hh = handheld(t, t < T.b_war ? 2 : 1, 5), [kx, ky] = c7s_kick(t, [T.leap, T.hit], 10), F = C7S_F;
  camPath(t, [c7s_k(V.t, F.cheer[0]), c7s_k(T.b_war - 0.02, F.cheer[1]), c7s_k(T.b_war + 0.5, F.war[0]), c7s_k(V.t1, F.war[1])], hh[0] + kx + c7s_kick(t, [T.hit], 26)[0], hh[1] + ky + c7s_kick(t, [T.hit], 26)[1]);
  c7s_world(t);
  c7s_flash(t, T.hit, 0.7, 0.45);
  c7s_flash(t, T.leap + 0.04, 0.12, 0.3);
});

// ---------- 5. the SHOT sound plan (a sound for what is seen, on its frame) ----------
function c7s_sfx(t, name, gain, len) { sfx(t, name, gain); if (len) EV[EV.length - 1].len = len; }
SHOT('c7_speech', {
  plan(S) {
    const T = c7s_T();
    // [table] Briareos's last bowl set down; a yawn; Cottus pats his belly
    sfx(T.setLast, 'stone-knock-hollow', 0.35); sfx(T.setLast + 0.02, 'goblets-clink', 0.15);
    sfx(T.yawn + 0.05, 'vox-ahh', 0.3);                                                         // the yawning head (its open mouth)
    for (const p of T.pats) sfx(p + 0.12, 'poke-tap', 0.3);
    // [stand] he rises; cup and bowl set down one by one; the hush; two steps on the stone
    sfx(T.rise, 'robes-rustle', 1.0); sfx(T.rise + 0.1, 'sparkle-arcade', 0.15);               // the bolt goes up
    sfx(T.jugSet, 'stone-knock-hollow', 0.35); sfx(T.cupsDown[0] + 0.2, 'goblets-clink', 0.2); sfx(T.cupsDown[1] + 0.2, 'goblets-clink', 0.16);   // the jug set down, the goblets lowered
    sfx(T.gyesTurn0 + 0.1, 'robes-rustle', 0.5);                                                // Gyes turns round
    for (const s2 of T.steps) sfx(s2, 'footstep-stone', 0.6);
    // [zeus_line] the bubble; far thunder under "fought the Titans for ten long years" (the flashes in the smoke)
    sfx(T.bubZ0 + 0.02, 'pop-explainer', 0.28); typeTicks('Show them your strength.', T.bubZ0 + 0.17, 28, 0.2);
    c7s_sfx(T.flashes[0], 'thunder-far', 0.4, 3.2); sfx(T.flashes[2], 'boom-epic-afar', 0.22);
    // [giants_turn] the many-voiced murmur as every head turns; the bolt flares on "strength"
    c7s_sfx(T.turn, 'bed-giants-murmur', 0.6, 1.6); sfx(T.turn, 'whoosh-air', 0.2);
    sfx(T.flare, 'sparkle-magic', 0.3); sfx(T.flare, 'thunder-build-1', 0.3);
    sfx(T.chest + 0.3, 'robes-rustle', 0.6);                                                    // his hand onto his chest
    sfx(T.lightGlow, 'lore-glow', 0.25);                                                      // the bolt's soft glow on "light"
    // [cottus] he lets go of his bowl and rises behind the table; his brothers nod; the tag
    sfx(T.cRise0 + 0.05, 'giant-steps-soft', 0.55); sfx(T.cRise0 + 0.1, 'stone-knock-hollow', 0.25); 
    sfx(T.bNod[0] + 0.1, 'vox-mmhmm', 0.3);                                                     // Briareos nods (closed mouth)
    sfx(T.tag0, 'pop-explainer', 0.28); typeTicks('COTTUS', T.tag0 + 0.2, 34, 0.2);
    // [cottus_close] the hands onto the chest; the bubble; the bow
    
    sfx(T.bubC0 + 0.02, 'pop-explainer', 0.28); typeTicks('We will fight the Titans for you.', T.bubC0 + 0.17, 28, 0.2);
    sfx(T.bow, 'oath-chorus', 0.25);                                                            // every head bows
    // [memory_dark] the dark; the crack; chains; the cuffs fall
    
    sfx(T.strike, 'kirin-crack', 0.8); sfx(T.burst, 'chains', 0.7); sfx(T.burst + 0.35, 'metal-plate-drop', 0.45);
    
    // [fists] a hundred fists go up; the giants' low roar on "We will fight"; Zeus's nod
    sfx(T.raise, 'shields-raise', 0.35); sfx(T.raise + 0.08, 'horde-roar', 0.45);
    sfx(T.nod + 0.05, 'vox-mmhmm', 0.35);
    // [cheer] the gods' shout and goblets on "cheered"; the clap; [war] the thunder crack and flash on "war"
    sfx(T.posStep0 + 0.15, 'footstep-stone', 0.4);
    sfx(T.leap, 'spartan-shout', 0.6); sfx(T.leap + 0.06, 'giants-cheer', 0.35); sfx(T.leap + 0.1, 'goblets-clink', 0.5);
    sfx(T.clap, 'poke-tap', 0.6); sfx(T.clap + 0.01, 'landing-stone', 0.25);
    sfx(T.b_war, 'whoosh-fast', 0.25);
    sfx(T.hit, 'thunder-crack', 0.85); sfx(T.hit, 'kirin-crack', 0.35);
  },
  amb: [{ name: 'wind-blowing', gain: 0.07 }, { name: 'fire-crackle', gain: 0.1 }, { name: 'stone-hall', gain: 0.12 }],
});
