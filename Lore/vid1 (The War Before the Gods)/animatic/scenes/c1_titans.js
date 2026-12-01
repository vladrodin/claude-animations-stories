// c1_titans (earth_night), script v2.1: "Together they had twelve children, six sons and six daughters: the Titans. One daughter,
// Rhea, is worth remembering. One day, she would have to outwit a king to save her baby."
// Round 2 (27 Nov), rebuilt on v2.1 after the owner's Gate 1 notes (plain -> fill the frame; more life; characters interact).
// Staging: night on Gaia's hills. Ouranos's starry face hangs low over her (as c1_sky left him), Gaia's face in her hill on the left,
// the sea Pontus on the right, nymphs on the hills. The row on the ridge, left to right: the five daughters (Phoebe, Mnemosyne,
// Themis, Tethys, Theia) facing right, Rhea, then Oceanus and the sons (Coeus, Crius, Hyperion, Iapetus) facing left, and the empty
// place at the right end (Kronos, next scene): the two halves face each other.
// Views: birth_wide (wide: the ridge cracks with light and Oceanus heaves up out of the turf on "Together", Crius and Iapetus after
// him, soil sliding off their shoulders; Gaia's eyes go wide and she beams; Ouranos's smug smile goes flat; the nymphs on the left
// hill hop and wave, the two on the right hill run off behind her mound) + beat twelve (glide right along the row as the rest rise:
// the newborns stare at their own hands, "ooh"; on "six sons" Rhea sticks at the chest and Oceanus pulls her up by the hand while
// Theia steadies her; on "the Titans" Oceanus shakes the water off his beard, Rhea flinches from the spray, then laughs with her
// sisters; Ouranos lowers his face over the row, frowning; two Titans glance up at him; tag THE TITANS; the empty place still stirs)
// | rhea_first (medium: the glow fading off her, Rhea turns to look along her sisters, Theia smiles back; the sisters turn to their
// mother; on "One day" Rhea looks up at the frowning face of stars and holds his look; tag RHEA) | rhea_future (close-up: she holds
// his look, her brows set on "outwit", far thunder flickers on "a king", then she lowers her eyes and folds her empty hands against
// her chest on "to save her baby").
// End (seam to c1_kronos): the eleven in the row facing LEFT (toward their mother), the last place empty; Ouranos's face at
// layer-0.1 (820, 410), s 1.1, far 0, frowning, eyes half, looking down-right at the row.
// Layout copied from the pilot c4_first: 1 word times read once, 2 the world as pure functions of t, 3 framings, 4 views, SHOT.

// ---------- 1. word times (never typed by hand) ----------
let c1t_t = null;
function c1t_T() {
  if (c1t_t) return c1t_t;
  const sh = TL.shots.find(s => s.id === 'c1_titans'), w = (p, n = 1) => wordAt(p, n, sh.t0), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, together: w('Together'), twelve: w('twelve children'), sons: w('six sons'), daughters: w('six daughters'),
    titans: w('the Titans'), one: w('One daughter'), rhea: w('Rhea'), worth: w('worth remembering'), oneday: w('One day'),
    would: w('she would have'), outwit: w('outwit'), king: w('a king'), save: w('to save'), baby: w('her baby') };
  T.v_first = view('rhea_first').t; T.v_future = view('rhea_future').t; T.b_twelve = view('birth_wide').beats.find(b => b.v === 'twelve').t;
  // the births: Oceanus first on "Together", two more sons in the wide; the rest ripple up on "twelve children"; Rhea last, pulled up
  const R = new Array(12).fill(null);
  R[6] = T.together; R[8] = T.together + 0.22; R[10] = T.together + 0.4;
  for (let k = 0; k < 5; k++) R[k] = T.twelve + 0.08 + k * 0.15;
  R[7] = T.twelve + 0.48; R[9] = T.twelve + 0.62; R[5] = T.sons - 0.33;
  T.rise = R; T.riseDur = 0.75;
  T.reach = T.sons - 0.15; T.grip = T.sons + 0.1; T.pull0 = T.grip + 0.06; T.pull1 = T.pull0 + 0.45; T.let = T.pull1 + 0.32;   // Oceanus pulls Rhea up
  T.shake = T.titans + 0.02; T.flinch = T.shake + 0.1; T.laugh = T.flinch + 0.42;                    // the beard shake, the flinch, the laugh
  T.glance = T.titans + 0.5;                                                                        // two Titans glance up at the frowning sky
  T.tagT = T.daughters + 0.25; T.tagTEnd = T.v_first - 0.25;                                         // THE TITANS
  T.turnR = T.one + 0.1; T.meet = T.rhea + 0.08; T.sisTurn = T.worth + 0.12;                         // Rhea looks along her sisters; they turn to Gaia
  T.tagR = T.rhea + 0.02; T.tagREnd = T.v_future - 0.3;                                              // RHEA
  T.up = T.oneday + 0.04;                                                                            // she looks up at the face of stars
  T.set = T.outwit + 0.02; T.flash = T.king + 0.06; T.lower = T.save + 0.02; T.fold = T.baby - 0.02;
  T.nyL = T.together + 0.25; T.nyR = T.together + 0.16;                                             // the nymphs react
  return (c1t_t = T);
}

// ---------- 2. the world ----------
// the row on the ridge (layer 0.6): [cast index (TITAN(i): 0 Oceanus .. 9 Phoebe, 10 Rhea, 11 Kronos's empty place), facing left]
// (c1_kronos and c2_cyclopes read C1T_ROW / C1T_X0 / C1T_DX / C1T_S: keep these values)
const C1T_ROW = [[9, false], [8, false], [7, false], [6, false], [5, false], [10, false], [0, true], [1, true], [2, true], [3, true], [4, true], [11, true]];
const C1T_X0 = 935, C1T_DX = 71, C1T_S = 0.46;
const c1t_x = k => C1T_X0 + k * C1T_DX;
const c1t_gy = k => RIDGE_Y(c1t_x(k)) + 6;
const C1T_THEIA = 4, C1T_RHEA = 5, C1T_OCEANUS = 6, C1T_COEUS = 7, C1T_GAP = 11;
const C1T_NS = 0.155;                                                // the nymphs (c1_sky's size)
const c1t_mix = (a, b, u) => { a = poseOf(a); b = poseOf(b); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
// the arm vector (in arm lengths, as god() takes it) that puts a hand at (tx, ty) (a standing figure at x, y, scale s)
function c1t_arm(x, y, s, side, tx, ty) { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; }
const c1t_shoulder = (x, y, s, side) => [x + side * 58 * s, y - 290 * s + 12 * s];
// a ridge-layer point (xr, yr) placed at screen (sx, sy) at zoom z -> [z, fx, fy] for camPath
function c1t_put(xr, yr, sx, sy, z) { return [z, (xr - 384 - (sx - 960) / z) / 0.6 / 1920, (yr - 129.6 - (sy - 540) / z) / 0.76 / 1080]; }

// rise 0..1 out of the turf (on twos); Rhea sticks at the chest until Oceanus pulls her up
function c1t_r(t, k) {
  const T = c1t_T(), r0 = T.rise[k]; if (r0 == null) return 0; const tt = twos(t);
  if (k === C1T_RHEA) { if (tt < T.pull0) return tt < r0 ? 0 : 0.52 * easeOut((tt - r0) / 0.32) + (tt > r0 + 0.36 ? 0.018 * Math.sin(tt * 19) : 0);
    return lerp(0.52, 1, easeOut((tt - T.pull0) / (T.pull1 - T.pull0))); }
  return easeOut((tt - r0) / T.riseDur);
}
const c1t_upAt = k => { const T = c1t_T(); return k === C1T_RHEA ? T.pull1 : T.rise[k] + T.riseDur; };
// Rhea's and Oceanus's clasped hands while he pulls her up: between their near shoulders
function c1t_grip(t) {
  const s = C1T_S, xo = c1t_x(C1T_OCEANUS), yo = c1t_gy(C1T_OCEANUS), xr = c1t_x(C1T_RHEA), yr = c1t_gy(C1T_RHEA) + (1 - c1t_r(t, C1T_RHEA)) * 440 * s;
  const [ox, oy] = c1t_shoulder(xo, yo, s, -1), [rx, ry] = c1t_shoulder(xr, yr, s, 1);
  return [(ox + rx) / 2 + 2, (oy + ry) / 2 + 10];
}
// newborn shine: 1 when born, settling; Rhea's fades away in her two views
function c1t_shine(t, k) {
  const T = c1t_T(), r0 = T.rise[k]; if (r0 == null || t < r0) return 0;
  if (k === C1T_RHEA && t >= T.v_first) return lerp(0.85, 0.1, clamp((t - T.v_first) / (T.t1 - T.v_first)));
  return 1 - 0.45 * clamp((t - c1t_upAt(k)) / 4.5);
}

// one Titan's options at t (k = place in the row)
function c1t_state(t, k) {
  const T = c1t_T(), tt = twos(t), [i, flip0] = C1T_ROW[k], x = c1t_x(k), y = c1t_gy(k), s = C1T_S, r = c1t_r(t, k), up = c1t_upAt(k);
  let flip = flip0;
  if (k < 5 && tt >= T.sisTurn + (4 - k) * 0.12) flip = true;                         // the sisters turn to their mother, Theia first
  if (k === C1T_RHEA && tt >= T.turnR) flip = true;                                    // Rhea turns to look along her sisters
  const f = flip ? -1 : 1, RISE = [0.45, -0.78];
  const o = { i, x, y, s, flip, r, L: RISE, R: RISE, eyes: 'big', mouth: 'O', look: 0, lookUp: 0.3, tilt: 0, brow: 0, shine: c1t_shine(t, k) };
  if (tt < up) {                                                                       // still coming up: arms up, heaving out of the turf
    o.tilt = -0.08; if (k === C1T_RHEA) Object.assign(o, c1t_rheaStuck(t)); return o; }
  // standing: first a long look at their own hands (on "twelve children" for those already up), then at each other
  const w0 = Math.max(up, T.twelve), end = k === C1T_OCEANUS ? T.reach - 0.12 : w0 + 1.25, lk = ease((tt - w0) / 0.3) * (1 - ease((tt - end) / 0.4));
  const palmL = c1t_arm(x, y, s, -1, x + f * 34 * s - 8 * s, y - 290 * s + 108 * s), palmR = c1t_arm(x, y, s, 1, x + f * 34 * s + 8 * s, y - 290 * s + 104 * s);
  const settle = ease((tt - up) / 0.35);
  o.L = c1t_mix(c1t_mix(RISE, 'rest', settle), palmL, lk); o.R = c1t_mix(c1t_mix(RISE, 'rest', settle), palmR, lk);
  o.eyes = tt < up + 0.3 ? 'big' : 'open'; o.lookUp = lerp(0, -0.9, lk); o.tilt = 0.13 * lk + 0.03 * Math.sin(tt * 1.3 + k);
  o.mouth = lk > 0.3 && tt < w0 + 0.6 ? 'O' : 'smile'; o.look = 0.4;
  // the two halves look at each other: the sons on "six sons", the daughters on "six daughters" (a shy nod)
  if (k >= 6 && tt > T.sons && tt < T.sons + 0.6) { o.eyes = 'big'; o.lookUp = 0; }
  if (k < 5 && tt > T.daughters + k * 0.06 && tt < T.daughters + 0.7 + k * 0.06) { o.eyes = 'half'; o.tilt = 0.1; }
  // the beard shake: Tethys and Theia laugh with Rhea; Coeus, behind Oceanus, ducks the spray
  if ((k === 3 || k === 4) && tt > T.laugh - 0.05 && tt < T.laugh + 0.6) { o.mouth = 'O'; o.eyes = 'half'; o.tilt = -0.06 + 0.04 * Math.sin(tt * 22); }
  if (k === C1T_COEUS) { const fl = ease((tt - T.flinch) / 0.12) * (1 - ease((tt - T.flinch - 0.45) / 0.3));
    if (fl > 0) { o.R = c1t_mix(o.R, 'block', fl); o.tilt = -0.18 * fl; o.eyes = fl > 0.5 ? 'closed' : o.eyes; o.mouth = fl > 0.5 ? 'O' : o.mouth; } }
  // Ouranos frowns on "the Titans": Mnemosyne and Hyperion glance up at him, their smiles gone
  if ((k === 1 || k === 9) && tt > T.glance + (k === 9 ? 0.15 : 0) && tt < T.glance + 0.95) { o.lookUp = 0.95; o.mouth = 'flat'; o.tilt = -0.12; o.eyes = 'open'; }
  // the sisters, turned to their mother: soft smiles, eyes on her
  if (k < 5 && flip) { o.lookUp = 0.1; o.mouth = 'smile'; o.eyes = 'open'; o.tilt = 0.04; }
  // small touches so the row reads as a family, not a lineup
  if (k === 0 && tt > T.daughters - 0.1 && tt < T.sisTurn + 0.3) {                         // Phoebe: a hand on Mnemosyne's back
    const u = ease((tt - T.daughters + 0.1) / 0.3) * (1 - ease((tt - T.sisTurn) / 0.3)), x1 = c1t_x(1), y1 = c1t_gy(1);
    o.R = c1t_mix(o.R, c1t_arm(x, y, s, 1, x1 - 30 * s, y1 - 290 * s + 70 * s), u); if (u > 0.5) { o.mouth = 'smile'; o.lookUp = 0; o.eyes = 'half'; } }
  if (k === 8 && tt > T.daughters - 0.08 && tt < T.daughters + 0.95) {                     // a son waves a hand high over the row to the six daughters
    const u = ease((tt - T.daughters + 0.08) / 0.18) * (1 - ease((tt - T.daughters - 0.65) / 0.3));
    o.L = c1t_mix(o.L, [0.3 + 0.14 * Math.sin(tt * 13), -0.98], u); o.mouth = 'O'; o.eyes = 'open'; o.lookUp = 0.1; o.look = 0.8; }
  if (k === 2 && tt > T.daughters + 0.35) {                                                 // Themis clasps her hands, delighted
    const u = ease((tt - T.daughters - 0.35) / 0.3), cx = x + f * 20 * s, cy = y - 290 * s + 56 * s;
    o.L = c1t_mix(o.L, c1t_arm(x, y, s, -1, cx - 3 * s, cy + 6 * s), u); o.R = c1t_mix(o.R, c1t_arm(x, y, s, 1, cx + 3 * s, cy - 4 * s), u); }
  if (k === 10 && tt > T.sons + 0.55) {                                                     // Iapetus rests a hand on his brother Hyperion's shoulder
    const u = ease((tt - T.sons - 0.55) / 0.3), x9 = c1t_x(9), y9 = c1t_gy(9);
    o.L = c1t_mix(o.L, c1t_arm(x, y, s, -1, x9 + 48 * s, y9 - 290 * s + 8 * s), u); }
  if (k === C1T_THEIA) Object.assign(o, c1t_theia(t, o));
  if (k === C1T_OCEANUS) Object.assign(o, c1t_oceanus(t, o));
  if (k === C1T_RHEA) Object.assign(o, c1t_rhea(t, o));
  return o;
}
// Rhea while stuck at the chest: one hand pressing on the turf, the other up to Oceanus; straining (worried brows on a right-facing face)
function c1t_rheaStuck(t) {
  const T = c1t_T(), x = c1t_x(C1T_RHEA), s = C1T_S, y = c1t_gy(C1T_RHEA) + (1 - c1t_r(t, C1T_RHEA)) * 440 * s, gy = c1t_gy(C1T_RHEA);
  const reach = ease((twos(t) - T.reach) / 0.25), gp = c1t_grip(t);
  const L = c1t_mix([0.45, -0.78], c1t_arm(x, y, s, -1, x - 26, gy - 2), ease((twos(t) - T.rise[C1T_RHEA] - 0.3) / 0.25));
  const R = c1t_mix([0.45, -0.78], c1t_arm(x, y, s, 1, gp[0], gp[1]), reach);
  return { L, R, eyes: 'big', mouth: 'O', brow: 0.7, lookUp: 0.6, look: 1, tilt: -0.1 };
}
// Rhea standing: hand in his until he lets go; smiles at him; flinches from the spray and laughs; then her two views
function c1t_rhea(t, o) {
  const T = c1t_T(), tt = twos(t), x = c1t_x(C1T_RHEA), y = c1t_gy(C1T_RHEA), s = C1T_S, gp = c1t_grip(t);
  const hold = 1 - ease((tt - T.let) / 0.35);
  const out = { L: c1t_mix('rest', c1t_arm(x, y, s, -1, x - 8, y - 70), 0), R: c1t_mix('rest', c1t_arm(x, y, s, 1, gp[0], gp[1]), hold), eyes: 'open', mouth: 'smile', lookUp: 0.15, look: 1, tilt: 0, brow: 0 };
  if (tt < T.pull1 + 0.2) { out.mouth = 'O'; out.eyes = 'big'; }
  if (tt > T.daughters && tt < T.daughters + 0.7) { out.lookUp = -0.6; out.tilt = 0.12; }                 // a glance down at the hand he held
  if (tt >= T.flinch - 0.02 && tt < T.one) {                                                         // the spray: flinch (forearm over her eyes), then laugh
    const fl = ease((tt - T.flinch) / 0.1) * (1 - ease((tt - T.laugh) / 0.3));
    out.R = c1t_mix('rest', 'block', fl); out.tilt = -0.2 * fl; out.eyes = fl > 0.4 ? 'closed' : 'open'; out.mouth = fl > 0.3 ? 'O' : 'smile';
    if (tt > T.laugh - 0.05 && tt < T.laugh + 0.6) { out.mouth = 'O'; out.eyes = 'half'; out.tilt = -0.08 + 0.05 * Math.sin(tt * 22); }
  }
  if (tt >= T.v_first) {                                                                             // rhea_first and rhea_future
    out.R = 'rest'; out.L = 'rest'; out.look = 0; out.brow = 0;
    const meet = tt > T.meet && tt < T.sisTurn + 0.2;                                                 // Theia's smile, returned
    const upU = ease((tt - T.up) / 0.45) * (1 - ease((tt - T.lower) / 0.45));
    out.eyes = 'open'; out.mouth = meet ? 'smile' : 'flat'; out.lookUp = lerp(lerp(0.05, -0.1, ease((tt - T.turnR) / 0.4)), 1, upU); out.tilt = lerp(0.02, -0.16, upU);
    if (tt > T.set) out.brow = lerp(0, 0.55, ease((tt - T.set) / 0.3));                               // her brows set (facing left: + is stern)
    if (tt > T.lower) { const lw = ease((tt - T.lower) / 0.45); out.brow = lerp(0.55, -0.35, lw); out.lookUp = lerp(1, -0.55, lw); out.tilt = lerp(-0.16, 0.1, lw); if (tt > T.lower + 0.2) out.mouth = 'frown'; }   // eyes down, brows soften, mouth turns down
    if (tt > T.fold - 0.05) { const fu = ease((tt - T.fold) / 0.42), cx = x - 24 * s, cy = y - 290 * s + 50 * s;   // her empty hands fold against her chest
      out.L = c1t_mix('rest', c1t_arm(x, y, s, -1, cx - 3 * s, cy + 6 * s), fu); out.R = c1t_mix('rest', c1t_arm(x, y, s, 1, cx + 5 * s, cy - 4 * s), fu); }
    out.blink = !(tt > T.up && tt < T.lower);                                                         // she holds his look without blinking
  }
  return out;
}
// Theia: a steadying hand on Rhea's back while she is pulled up; smiles back at her; first to turn to their mother
function c1t_theia(t, o) {
  const T = c1t_T(), tt = twos(t), x = c1t_x(C1T_THEIA), y = c1t_gy(C1T_THEIA), s = C1T_S;
  const ry = c1t_gy(C1T_RHEA) + (1 - c1t_r(t, C1T_RHEA)) * 440 * s, back = [c1t_x(C1T_RHEA) - 28 * s, ry - 290 * s + 52 * s];
  const help = ease((tt - T.reach - 0.05) / 0.3) * (1 - ease((tt - T.let - 0.35) / 0.35)), out = {};
  if (help > 0) { out.R = c1t_mix(o.R, c1t_arm(x, y, s, 1, back[0], back[1]), help); out.eyes = tt < T.pull1 ? 'big' : 'open'; out.mouth = tt < T.pull1 ? 'O' : 'smile'; out.lookUp = -0.2; out.tilt = 0.1; }
  if (tt > T.meet && tt < T.sisTurn) { out.eyes = 'half'; out.mouth = 'smile'; out.tilt = 0.08; out.lookUp = 0; }
  return out;
}
// Oceanus: reaches down to Rhea, pulls her up and lets go; shakes the water out of his beard on "the Titans", amused
function c1t_oceanus(t, o) {
  const T = c1t_T(), tt = twos(t), x = c1t_x(C1T_OCEANUS), y = c1t_gy(C1T_OCEANUS), s = C1T_S, gp = c1t_grip(t), out = {};
  const reach = ease((tt - T.reach) / 0.28) * (1 - ease((tt - T.let) / 0.35));
  if (reach > 0) { out.L = c1t_mix(o.L, c1t_arm(x, y, s, -1, gp[0], gp[1]), reach); out.tilt = lerp(o.tilt, 0.22, reach * (1 - ease((tt - T.pull1) / 0.3)));
    out.lookUp = lerp(0, -0.7, reach); out.mouth = tt < T.pull1 ? 'flat' : 'smile'; out.eyes = 'open'; out.brow = tt < T.pull1 ? -0.4 : 0; }
  if (tt > T.let && tt < T.shake) { out.mouth = 'smile'; out.eyes = 'half'; out.lookUp = -0.2; }   // a pleased look down at her
  const d = tt - T.shake;
  if (d > 0 && d < 0.72) { out.tilt = 0.3 * Math.sin(d * Math.PI * 2 * 3.3) * Math.exp(-d * 2.6); out.eyes = 'closed'; out.mouth = 'smile'; }
  else if (d >= 0.72 && tt < T.v_future) { out.eyes = 'half'; out.mouth = 'smile'; out.lookUp = -0.25; }   // amused, watching her laugh
  return out;
}

// the Titans drawn (inside the ridge layer): hole, figure (rising out of the turf), the turf's front lip, soil and water
function c1t_hole(t, k) {
  const T = c1t_T(), r0 = T.rise[k], x = c1t_x(k), gy = c1t_gy(k), tt = twos(t); if (r0 == null) return;
  const pre = clamp((t - r0 + 0.4) / 0.4), up = c1t_upAt(k), open = clamp((t - r0) / 0.15) * (1 - ease((t - up - 0.3) / 0.9));
  if (pre <= 0) return;
  { const g = X.createRadialGradient(x, gy, 2, x, gy, 80); g.addColorStop(0, `rgba(255,232,180,${0.5 * pre * (1 - 0.6 * ease((t - up) / 1.2))})`); g.addColorStop(1, 'rgba(255,232,180,0)'); X.fillStyle = g; ell(x, gy, 80, 20); X.fill(); }   // the turf glows
  if (t < r0) { X.strokeStyle = `rgba(255,240,200,${pre})`; X.lineWidth = 2.6; X.beginPath(); X.moveTo(x - 30 * pre, gy + 1); for (let j = -2; j <= 2; j++) X.lineTo(x + j * 12 * pre, gy + (j % 2 ? -3 : 3)); X.stroke(); return; }   // a crack of light
  if (open > 0) { const w = 46 * Math.min(1, open * 1.4), h = 11 * open;
    X.fillStyle = '#120e0c'; ell(x, gy + 3, w, h); X.fill();
    const g = X.createRadialGradient(x, gy + 3, 1, x, gy + 3, w); g.addColorStop(0, `rgba(255,226,160,${0.8 * open})`); g.addColorStop(1, 'rgba(255,226,160,0)'); X.fillStyle = g; ell(x, gy + 3, w, h); X.fill(); }
  const d = t - r0, col = Math.max(0, 1 - Math.max(0, d - 0.8) / 0.5);                              // a column of light while it rises
  if (col > 0) { const h = 230 * Math.min(1, d / 0.25), g = X.createLinearGradient(0, gy - h, 0, gy); g.addColorStop(0, 'rgba(255,240,200,0)'); g.addColorStop(1, `rgba(255,240,200,${0.42 * col})`); X.fillStyle = g; X.fillRect(x - 36, gy - h, 72, h); }
  if (d < 1.3) for (let j = 0; j < 6; j++) { const u = (d / 1.3 + rnd(j * 2.3 + k) * 0.3) % 1; circ(x + (rnd(j * 5.1 + k) - 0.5) * 100, gy - u * 160, 2.8 * (1 - u) + 0.5); X.fillStyle = `rgba(255,244,210,${(1 - u) * col})`; X.fill(); }
}
function c1t_lip(t, k) {
  const T = c1t_T(), r0 = T.rise[k], x = c1t_x(k), gy = c1t_gy(k); if (r0 == null || t < r0) return;
  const up = c1t_upAt(k), open = clamp((t - r0) / 0.15) * (1 - ease((t - up - 0.3) / 0.9)); if (open <= 0) return;
  const w = 46 * Math.min(1, open * 1.4), h = 11 * open;
  X.fillStyle = '#2a2018'; X.beginPath(); for (let j = 0; j <= 10; j++) { const a = Math.PI * j / 10; X.lineTo(x - Math.cos(a) * w * 1.04, gy + 3 + Math.sin(a) * h * 0.5 + (j % 2) * 2); }
  for (let j = 10; j >= 0; j--) { const a = Math.PI * j / 10; X.lineTo(x - Math.cos(a) * w * 1.18, gy + 3 + Math.sin(a) * (h + 7)); } X.fill();
  X.fillStyle = '#1e2c24'; for (let j = 0; j < 4; j++) { const a = Math.PI * (j + 0.5) / 4, cx = x - Math.cos(a) * w * 1.08, cy = gy + 3 + Math.sin(a) * h * 0.8 + 2; P([[cx - 12, cy], [cx - 4, cy - 7], [cx + 10, cy - 3], [cx + 12, cy + 4], [cx - 10, cy + 5]]); X.fill(); }   // torn turf
  const d = t - r0; if (d < 0.55) for (let j = 0; j < 7; j++) { const u = d / 0.55, a = -Math.PI * (0.12 + 0.76 * rnd(j + k * 7)), sp = 40 + 50 * rnd(j * 3 + k);   // clods fly
    circ(x + Math.cos(a) * sp * u, Math.min(gy + 10, gy + Math.sin(a) * sp * u * 1.3 + 110 * u * u), 2.6 + 2 * rnd(j)); X.fillStyle = '#3a2a1c'; X.fill(); }   // they land on the turf
}
// soil sliding off the shoulders and down the robe as a Titan stands up
function c1t_soil(t, k, g) {
  const T = c1t_T(), r0 = T.rise[k]; if (r0 == null) return; const d = t - r0 - 0.25; if (d < 0 || d > 1.6) return;
  const s = C1T_S, [hx, hy] = g.head, gy = c1t_gy(k);
  for (let j = 0; j < 4; j++) { const side = j % 2 ? 1 : -1, st = rnd(j * 3.7 + k) * 0.4, u = clamp((d - st) / 0.6); if (u <= 0 || u >= 1) continue;   // off the shoulder edge, falling clear of the robe
    const x0 = hx + side * (64 + 8 * rnd(j + k)) * s, y0 = hy + 74 * s, x = x0 + side * 34 * s * u, y = Math.min(gy - 2, y0 + 380 * s * u * u);
    circ(x, y, (2.6 + 1.4 * rnd(j * 5)) * (1 - 0.3 * u)); X.fillStyle = `rgba(58,42,28,${1 - u * 0.6})`; X.fill(); }
}
// Oceanus: water running down his long white beard, dripping to the turf (kept as c1t_water(t, g, r): c1_kronos calls it)
function c1t_water(t, g, r) {
  const s = C1T_S, [hx, hy] = g.head, bot = hy + g.R * 2.4, foot = RIDGE_Y(c1t_x(C1T_OCEANUS)) + 4, tt = twos(t);
  X.save(); X.strokeStyle = 'rgba(150,200,240,.75)'; X.lineWidth = 3 * s / 0.46; X.lineCap = 'round';
  for (let j = 0; j < 3; j++) { const x = hx + (j - 1) * g.R * 0.45, ph = (tt * 1.5 + j * 0.37) % 1;        // trickles down the beard
    X.beginPath(); X.moveTo(x, hy + g.R * 0.7); X.lineTo(x + Math.sin(tt * 3 + j) * 2, hy + g.R * (0.9 + 1.4 * ph)); X.stroke(); }
  X.restore();
  if (r < 1) return;
  for (let j = 0; j < 5; j++) { const ph = (t * 1.3 + j * 0.21 + rnd(j) * 0.3) % 1, x = hx + (rnd(j * 3.1) - 0.5) * g.R * 1.2;   // drops fall from the beard's tip
    const y = bot + (foot - bot) * ph * ph; ell(x, y, 3.2, 5.5); X.fillStyle = `rgba(160,210,245,${0.9 - 0.4 * ph})`; X.fill(); }
  const sp = (t * 1.3) % 1; X.save(); X.globalAlpha = 0.5 * (1 - sp); X.strokeStyle = '#a8d4f0'; X.lineWidth = 2; ell(hx, foot, 10 + 26 * sp, 3 + 5 * sp); X.stroke(); X.restore();   // a ring where they land
}
// the spray flung off his beard as he shakes his head
function c1t_spray(t, g) {
  const d = t - c1t_T().shake; if (d < 0 || d > 0.85) return; const [hx, hy] = g.head, by = hy + g.R * 1.3;
  for (let j = 0; j < 36; j++) { const st = (j % 4) * 0.09, u = d - st; if (u < 0 || u > 0.62) continue; const side = j % 2 ? 1 : -1, v = 80 + 120 * rnd(j * 2.1), up = 50 + 90 * rnd(j * 3.3);
    const x = hx + side * (12 + v * u), y = by - up * u + 300 * u * u, a = 1 - u / 0.62, vx = side * v, vy = -up + 600 * u;
    X.strokeStyle = `rgba(175,220,250,${0.55 * a})`; X.lineWidth = 2.2; X.lineCap = 'round'; X.beginPath(); X.moveTo(x, y); X.lineTo(x - vx * 0.045, y - vy * 0.045); X.stroke();   // a short streak behind each drop
    ell(x, y, 3.6 + 1.4 * rnd(j), 5 + 1.6 * rnd(j), Math.atan2(vy, vx) + Math.PI / 2); X.fillStyle = `rgba(190,228,252,${a})`; X.fill(); }
}
// the empty place at the right end: the ground still stirs (a pulsing glimmer, pebbles twitching, a faint crack of light)
function c1t_gap(t) {
  const x = c1t_x(C1T_GAP), gy = c1t_gy(C1T_GAP), tt = twos(t), p = 0.5 + 0.5 * Math.sin(t * 2.4);
  const g = X.createRadialGradient(x, gy, 2, x, gy, 56); g.addColorStop(0, `rgba(255,236,190,${0.26 + 0.16 * p})`); g.addColorStop(1, 'rgba(255,236,190,0)'); X.fillStyle = g; ell(x, gy, 56, 15); X.fill();
  X.strokeStyle = `rgba(255,236,190,${0.35 + 0.35 * p})`; X.lineWidth = 2; X.beginPath(); X.moveTo(x - 18, gy + 2); X.lineTo(x - 6, gy - 1); X.lineTo(x + 3, gy + 3); X.lineTo(x + 16, gy); X.stroke();
  for (let j = 0; j < 6; j++) { const hop = Math.max(0, Math.sin(tt * 7 + j * 2.1)) * (3 + 3 * rnd(j)), px = x + (rnd(j * 3.3) - 0.5) * 70;
    circ(px, gy + 1 - hop, 2.6 + 1.6 * rnd(j * 5)); X.fillStyle = '#3e4036'; X.fill(); }
  for (let j = 0; j < 3; j++) { const u = (tt * 0.5 + j / 3) % 1; circ(x + (rnd(j * 7) - 0.5) * 40, gy - u * 60, 2 * (1 - u) + 0.4); X.fillStyle = `rgba(255,240,200,${0.6 * (1 - u)})`; X.fill(); }
}
// life on the ridge: a glow along it while they are born, grass tufts bending in the wind's waves, fireflies over the row
function c1t_gust(t, x) { const T = c1t_T(); let a = 0; for (let n = 0; n < 6; n++) { const p = -300 + (t - T.t0 - 0.6 - n * 2.4) * 760; const q = (x - p) / 170; a += Math.exp(-q * q); } return a; }
function c1t_ridgeLife(t, front, soft) {
  const T = c1t_T(), tt = twos(t);
  if (!front) {
    const gl = ease((t - T.together + 0.3) / 0.5) * (1 - ease((t - T.titans) / 0.9));                // the ridge glows while they are born
    if (gl > 0) { X.save(); X.globalAlpha = gl * 0.5; const g = X.createRadialGradient(1320, 760, 40, 1320, 760, 520); g.addColorStop(0, 'rgba(255,230,170,.55)'); g.addColorStop(1, 'rgba(255,230,170,0)'); X.fillStyle = g; X.save(); X.translate(1320, 760); X.scale(1, 0.22); X.translate(-1320, -760); circ(1320, 760, 520); X.fill(); X.restore(); X.restore(); }
    X.strokeStyle = '#13201a'; X.lineWidth = 2.6; X.lineCap = 'round'; X.beginPath();                // grass tufts along the ridge, bending in each gust
    for (let i = 0; i < 70; i++) { const x = 840 + i * 14 + rnd(i * 2.3) * 8, y = RIDGE_Y(x) + 7, b = Math.sin(tt * 1.8 + x * 0.02) * 2.5 + c1t_gust(t, x) * 9;
      X.moveTo(x, y); X.quadraticCurveTo(x + b * 0.4, y - 7, x + b, y - 13 - 6 * rnd(i)); }
    X.stroke(); return; }
  X.save(); if (soft && soft[0] > 0.3) X.filter = `blur(${(soft[0] * 1.6).toFixed(2)}px)`;           // out of focus in the close views: soft bokeh, not crisp dots
  const n = soft && soft[0] > 3 ? 6 : 16, dim = soft && soft[0] > 3 ? 0.55 : 1;
  for (let i = 0; i < n; i++) { const x = 860 + rnd(i * 4.1) * 940 + Math.sin(tt * 0.6 + i * 1.7) * 30, y = 590 + rnd(i * 2.7) * 150 + Math.sin(tt * 0.9 + i) * 14;   // fireflies over the row
    const a = dim * (0.25 + 0.7 * Math.abs(Math.sin(tt * 1.6 + i * 2.3))); circ(x, y, 2.4); X.fillStyle = `rgba(220,255,150,${a})`; X.fill();
    circ(x, y, 6); X.fillStyle = `rgba(220,255,150,${a * 0.18})`; X.fill(); }
  X.restore();
}
// the near ground: tall dark tufts and closed night flowers bending in the same gusts (in front of everything)
const C1T_BUDS = Array.from({ length: 16 }, (_, i) => [-160 + i * 140 + rnd(i * 4.4) * 70, 930 + rnd(i * 2.9) * 110]);
function c1t_front(t) {
  const tt = twos(t);
  X.strokeStyle = '#0f1a14'; X.lineWidth = 3.6; X.lineCap = 'round'; X.beginPath();
  for (let i = 0; i < 130; i++) { const x = -400 + rnd(i * 3.7) * 2800, y = 905 + rnd(i * 6.1) * 175, b = Math.sin(tt * 2 + x * 0.01) * 4 + c1t_gust(t, x) * 16;
    X.moveTo(x, y); X.quadraticCurveTo(x + b * 0.4, y - 13, x + b, y - 24 - 9 * rnd(i)); }
  X.stroke();
  for (const [x, y] of C1T_BUDS) { const b = Math.sin(tt * 2.2 + x * 0.02) * 3 + c1t_gust(t, x) * 14, hx = x + b, hy = y - 34;   // night flowers, closed
    X.strokeStyle = '#1a2a1c'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + b * 0.3, y - 18, hx, hy); X.stroke();
    ell(hx, hy - 4, 5, 8, b * 0.03); X.fillStyle = '#5a5a7a'; X.fill(); }
}
// the nymphs from c1_sky: the two on the left hill hop and wave at the newborns, laughing; the two on the right hill, startled by the
// light at their feet, run off left over the hill and down behind Gaia's mound (shown going)
function c1t_nymphs(t) {
  const T = c1t_T(), tt = twos(t);
  layer(0.6, () => { X.save();
    X.beginPath(); X.moveTo(-800, -2000); for (let x = -800; x <= 2600; x += 10) X.lineTo(x, RIDGE_Y(x) + 4); X.lineTo(2600, -2000); X.closePath(); X.clip();
    [[2, 120], [3, 260]].forEach(([ri, x], j) => {
      const d = tt - T.nyL - j * 0.08, hop = d > 0 && d < 0.4 ? Math.sin(Math.PI * d / 0.4) * 14 : 0;
      const R = d <= 0 ? 'rest' : d < 1.5 ? [0.55 + 0.18 * Math.sin(tt * 9 + j * 1.3), -0.8] : 'point';
      NYMPH(ri, { t, x, y: earthLandY(x) + 3 - hop, s: C1T_NS, flip: false, L: 'rest', R, mouth: d > 0.05 && d < 0.95 ? 'O' : 'smile', eyes: d > 0 && d < 0.5 ? 'big' : 'open', lookUp: 0.2 });
    });
    [[0, 1150], [1, 1210]].forEach(([ri, x0], j) => {
      const d = tt - T.nyR - j * 0.06, u = clamp((d - 0.32) / 1.35), x = lerp(x0, x0 - 520, u), hop = d > 0 && d < 0.3 ? Math.sin(Math.PI * d / 0.3) * 12 : 0;
      const run = u > 0 && u < 1;
      NYMPH(ri, { t, x, y: earthLandY(x) + 3 - hop, s: C1T_NS, flip: d > 0.28, walk: run ? 7 : 0, L: d > 0 ? [0.35, -0.2] : 'rest', R: d > 0 ? (d < 0.32 ? [0.4, -0.9] : [0.6, -0.5]) : 'rest',
        mouth: d > 0 ? 'O' : 'smile', eyes: d > 0 ? 'big' : 'open', acc: d > 0.02 && d < 0.4 ? '!' : undefined });
    });
    X.restore(); });
}
// Gaia: c1_sky's deadpan, then wide-eyed and beaming as her children come up, proud
function c1t_gaia(t) { const T = c1t_T();
  if (t < T.together) return { eyes: 'half', mouth: 'flat', look: 0, up: 0 };
  if (t < T.together + 0.65) return { eyes: 'big', mouth: 'smile', look: 0.9, up: 0.1 };
  return { eyes: 'open', mouth: 'smile', look: 1, up: 0 }; }
// Ouranos in the world (wide and glide): c1_sky's smug smile; watching, cold; he lowers his face over the row, frowning
function c1t_skyW(t) {
  const T = c1t_T(), lw = ease((t - T.twelve - 0.1) / 1.5), d = t - T.together;
  const brow = d < 0.15 ? 0.3 : t < T.twelve + 0.3 ? -0.1 : lerp(-0.45, -0.95, ease((t - T.titans) / 0.4));
  return { x: lerp(800, 820, lw), y: lerp(340, 420, lw) + 22 * ease((t - T.titans) / 0.6), s: 1.1, far: 0, eyes: d < 0.15 || t > T.titans + 0.1 ? 'half' : 'open',
    mouth: d < 0.15 ? 'smile' : t > T.titans ? 'frown' : 'flat', brow, look: lerp(-0.6, 0.6, ease((d - 0.1) / 0.4)), lookDown: 1 };
}
// his face placed in SCREEN space for the medium and the close-up (a low look up past Rhea to the sky): converted to layer-0.1 world
function c1t_skyScreen(sx, sy, ss, o) { const z = CAM.z; return { ...o, x: (sx - 960) / z + 0.1 * CAM.cx + 864, y: (sy - 540) / z + 0.46 * CAM.cy + 291.6, s: ss / z, far: 0 }; }

// the whole night at time t (every view draws this same world); o.sky = Ouranos's face options; o.soft = [blur px, brightness]: everyone
// but Rhea out of focus (o.last: Rhea drawn last); o.recam: re-aim the real camera before the ridge (a low angle: the backdrop was
// drawn with the camera tilted up, so the sky fills the frame behind a close-up; no feet or ridge are in such a frame)
function c1t_place(t, o = {}) {
  const T = c1t_T(), G = [];
  PLACES.earth_night(t, { gaia: c1t_gaia(t), skyFace: o.sky || c1t_skyW(t), starTurn: 0.0016 * (t - T.t0),
    back: () => {
      c1t_nymphs(t);
      if (o.recam) o.recam();
      onRidge(() => {
        c1t_ridgeLife(t, false); c1t_gap(t);
        const order = o.last ? [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 5] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];   // in the close-up Rhea is drawn last (in focus)
        const filt = o.soft ? `blur(${o.soft[0]}px) brightness(${o.soft[1]})` : 'none';
        for (const k of order) {
          c1t_hole(t, k);
          const st = c1t_state(t, k); if (st.r <= 0) { c1t_lip(t, k); continue; }
          const soft = o.soft && k !== C1T_RHEA;
          X.save(); if (soft) X.filter = filt;
          if (st.r < 1) { X.beginPath(); X.rect(st.x - 170, -3000, 340, 3000 + c1t_gy(k) + 1); X.clip(); }
          const g = TITAN(st.i, { t, x: st.x, y: st.y + (1 - st.r) * 440 * st.s, s: st.s, flip: st.flip, L: st.L, R: st.R, eyes: st.eyes, mouth: st.mouth, look: st.look,
            lookUp: st.lookUp, tilt: st.tilt, brow: st.brow, blink: st.blink, dim: 0.12, shine: st.shine });
          X.restore();
          X.save(); if (soft) X.filter = filt;
          c1t_lip(t, k); c1t_soil(t, k, g);
          if (st.i === 0) { c1t_water(t, g, st.r); c1t_spray(t, g); }
          X.restore();
          G[k] = g;
        }
        c1t_ridgeLife(t, true, o.soft);
      });
    },
    front: () => c1t_front(t) });
  return G;
}
// a name tag whose box sits in empty space (dx, dy from the head on screen) and whose line leaves the box's nearest edge and stops at the head
function c1t_tag(t, g, t0, t1, text, dx, dy, p = 0.6) {
  if (!g || t < t0 || t > t1 + 0.3) return; screen();
  const [hx, hy] = w2s(g.head[0], g.head[1], p), R = g.R * CAM.z, bw = txtW(text, PL.font, 52) + PAD.l + PAD.r, bh = 98;
  const bx = clamp(hx + dx - bw / 2, SAFE_X, 1920 - SAFE_X - bw), by = clamp(hy + dy - bh / 2, SAFE_Y, 1080 - SAFE_Y - bh);
  cueIn(t, t0, t1, hx, hy - R, () => {
    const px = clamp(hx, bx, bx + bw), py = clamp(hy, by, by + bh), a = Math.atan2(hy - py, hx - px), ex = hx - Math.cos(a) * R * 1.12, ey = hy - Math.sin(a) * R * 1.12;
    line(px, py, ex, ey, 5, PL.edge); circ(ex, ey, 6); X.fillStyle = PL.acc; X.fill();
    box(bx, by, bw, bh); TYPE = { t, t0: t0 + 0.2, cps: 34 }; txt(text, bx + PAD.l, by + 68, PL.font, 52, PL.ink); TYPE = null; });
}
// far thunder on "a king": a faint flicker over the sky
function c1t_flash(t) { const d = t - c1t_T().flash; if (d < 0 || d > 0.75) return 0; return d < 0.1 ? 1 : d < 0.18 ? 0.25 : d < 0.28 ? 0.7 : 0.7 * (1 - ease((d - 0.28) / 0.47)); }

// ---------- 3. framings (ridge-layer point -> screen point, zoom) ----------
const C1T_FEET = 757;                                               // the row's feet, about (the ridge layer)
const C1T_F = {
  wide: [[1.0, 0.5, 0.5], [1.03, 975 / 1920, 548 / 1080]],                                   // the whole night: Gaia, his face, the ridge, the sea
  glideA: c1t_put(c1t_x(3.6), C1T_FEET, 960, 900, 1.78),                                     // the whole row, the daughters' side ahead, his eyes above
  glideB: c1t_put(c1t_x(5.0), C1T_FEET, 960, 902, 1.98),                                     // closer on Rhea and Oceanus for the pull
  glideC: c1t_put(c1t_x(5.8), C1T_FEET, 960, 906, 2.1),                                      // on right to the sons and the empty place
  firstA: c1t_put(c1t_x(C1T_RHEA), C1T_FEET, 1100, 1000, 3.05),                              // medium: Rhea right of centre, the sky upper left
  firstB: c1t_put(c1t_x(C1T_RHEA), C1T_FEET, 1088, 1004, 3.3),
};
const c1t_headR = () => [c1t_x(C1T_RHEA), c1t_gy(C1T_RHEA) - 166.5];

// ---------- 4. views ----------
VIEW('c1_titans.birth_wide', (t, V) => {                            // + beat twelve ("twelve children"): glide right along the rising row
  const T = c1t_T(), F = C1T_F, b = T.b_twelve;
  camPath(t, [[V.t, ...F.wide[0]], [b - 0.02, ...F.wide[1]], [b + 0.6, ...F.glideA], [T.pull0 + 0.25, ...F.glideB], [V.t1, ...F.glideC]]);
  const G = c1t_place(t);
  c1t_tag(t, G[9], T.tagT, T.tagTEnd, 'THE TITANS', 70, -300);
});
VIEW('c1_titans.rhea_first', (t, V) => {
  const T = c1t_T(), F = C1T_F; camPath(t, [[V.t, ...F.firstA], [V.t1, ...F.firstB]]);
  const up = ease((t - T.up) / 0.45);
  const sky = c1t_skyScreen(330, 200, 1.3, { eyes: up > 0.5 ? 'half' : 'open', mouth: 'frown', brow: lerp(-0.55, -1, up), look: 0.75, lookDown: 1 });   // he looks down at her; narrows his eyes when she looks up
  const focus = ease((t - V.t - 0.1) / 0.5);                                                         // a slow focus pull onto her
  const G = c1t_place(t, { sky, soft: [1.8 * focus, 1 - 0.16 * focus] });
  c1t_tag(t, G[C1T_RHEA], T.tagR, T.tagREnd, 'RHEA', 360, -330);
});
VIEW('c1_titans.rhea_future', (t, V) => {
  const T = c1t_T(), [hx, hy] = c1t_headR(), keys = [[V.t, ...c1t_put(hx, hy, 1180, 462, 7.0)], [V.t1, ...c1t_put(hx, hy, 1172, 468, 7.45)]];
  camPath(t, keys.map(([k, z, fx, fy]) => [k, z, fx, fy - 70 / 1080]));                              // the backdrop seen from below: the sky behind her
  const fl = c1t_flash(t);
  const sky = c1t_skyScreen(470, 150, 1.45, { eyes: 'half', mouth: 'frown', brow: -1, look: 0.8, lookDown: 1 });
  const G = c1t_place(t, { sky, soft: [5, 0.62], last: true, recam: () => camPath(t, keys) });
  const g = G[C1T_RHEA];
  if (g) { const gl = lerp(0.3, 0.04, clamp((t - V.t) / (V.t1 - V.t)));                            // the newborn glow fading off her face
    layer(0.6, () => { const R = g.R * 1.5, gg = X.createRadialGradient(g.head[0], g.head[1], 2, g.head[0], g.head[1], R);
      gg.addColorStop(0, `rgba(255,240,205,${gl})`); gg.addColorStop(1, 'rgba(255,240,205,0)'); X.fillStyle = gg; circ(g.head[0], g.head[1], R); X.fill(); }); }
  if (fl > 0) { screen(); const gg = X.createLinearGradient(0, 0, 0, 760); gg.addColorStop(0, `rgba(196,210,255,${0.34 * fl})`); gg.addColorStop(1, 'rgba(196,210,255,0)'); X.fillStyle = gg; X.fillRect(0, 0, 1920, 760); }
});

SHOT('c1_titans', {
  plan(S) {
    const T = c1t_T(), ev = (t, name, gain, len) => EV.push({ t: +t.toFixed(3), name, gain, len });
    ev(T.together - 0.1, 'god-arrival', 0.75, 2.6);                                                 // the ridge glows: a deep rising rumble with a shimmer
    T.rise.forEach((r0, k) => { if (r0 == null) return;                                           // each Titan: the turf cracks, a soft shimmer
      ev(r0 + 0.01, 'rock-crack', k === C1T_OCEANUS ? 0.42 : 0.16 + 0.04 * (k % 2), 0.8);
      ev(r0 + 0.05, 'sparkle-magic', k === C1T_OCEANUS ? 0.2 : 0.1, 1.3); });
    ev(T.rise[C1T_OCEANUS] + 0.12, 'debris-fall', 0.32, 1.4);                                       // soil sliding off his shoulders
    ev(T.rise[0] + 0.15, 'debris-fall', 0.18, 1.4); ev(T.rise[3] + 0.15, 'debris-fall', 0.16, 1.4);
    ev(T.nyL + 0.05, 'nymph-laughter', 0.6, 1.4);                                                   // the nymphs on the left hill hop and wave (mouths open)
    sfx(T.twelve + 0.08, 'vox-ooh', 0.42);                                                          // the newborns stare at their own hands (mouths O)
    ev(T.reach + 0.02, 'robes-rustle', 1.2, 1.4);                                                   // Oceanus bends down to her
    ev(T.pull0 + 0.02, 'debris-fall', 0.38, 1.4); ev(T.pull0, 'rock-crack', 0.2, 0.6);             // he pulls her up out of the turf
    ev(T.pull1 + 0.1, 'giant-hum', 0.42, 1.4);                                                      // his low pleased hum (smiling down at her)
    ev(T.shake, 'water-splash-small', 1.0, 1.2); ev(T.shake + 0.18, 'water-splash-small', 0.55, 1.0);   // he shakes the water off his beard
    ev(T.flinch, 'gasp-female-surprised', 0.42, 1.0);                                               // Rhea flinches from the spray
    ev(T.laugh, 'nymph-laughter', 0.7, 1.3);                                                        // she laughs with Tethys and Theia
    sfx(T.tagT + 0.02, 'pop-explainer', 0.3); typeTicks('THE TITANS', T.tagT + 0.2, 34, 0.22);
    for (const d of [0.62, 1.4]) sfx(T.shake + d, 'splash-small', 0.06);                           // drops from his beard land on the turf
                                                     // the empty place still stirs
    ev(T.turnR, 'robes-rustle', 0.9, 1.2);                                                          // Rhea turns along the row
    sfx(T.tagR + 0.02, 'pop-explainer', 0.3); typeTicks('RHEA', T.tagR + 0.2, 34, 0.22);
    ev(T.sisTurn + 0.05, 'robes-rustle', 0.7, 1.2);                                                 // her sisters turn to their mother
                                                              // far thunder flickers on "a king"
    ev(T.fold, 'robes-rustle', 1.0, 1.2);                                                           // she folds her empty hands to her chest
  },
  amb: [{ name: 'bed-night-crickets', gain: 0.4 }, { name: 'wind-hills', gain: 0.14 }],
});
