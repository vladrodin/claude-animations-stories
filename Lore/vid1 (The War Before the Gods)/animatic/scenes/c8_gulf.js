// c8_gulf (tartarus_gate), script v2.1: "Behind the gates lay a great gulf. Anyone who fell in would not reach the floor for a whole
// year. Storm after storm would throw them about on the way. Even the gods dreaded it. To make sure no one ever got out, the
// hundred-armed brothers stood guard there. Ouranos had once locked them under the earth. Now they were the ones keeping others in."
// (Hesiod, Theogony 734-745: Gyes, Cottus and Briareos, the trusty guards of Zeus; a great gulf: a man who once passed the gates would
// not reach its floor in a whole year, storm after cruel storm would carry him this way and that; terrible even to the deathless gods.)
// Round 2 (30 Nov), rebuilt on the v2.1 block with the pilot's approach (c4_first): every story word gets a face change, every action a
// reaction from the other character, each reaction sound on the frame of the face making it.
// Views: gulf (TopDown wide straight down past the shut bronze gatehouse into the gulf: rings of rock going down to black, the night
// bands turning, drips falling in, a slow storm turning far below; a dented iron helmet lies on the first ledge; a light runs along the
// bronze on "gates"; the camera sinks into the gulf on "great gulf") | tumble (side view of the endless shaft: the helmet teeters on the
// lip, tips over on "Anyone", clangs off the wall and tumbles down, the camera following, the floor never coming; DAYS 1 -> 365
// counting smoothly top-right, kicking on "year") | storms (closer: storm clouds slam in from alternate sides on "Storm", "storm",
// "throw" and "about" and fling it left and right; on "the way" it drops away into the black) | gods_look (medium, side view of the
// shaft's right lip: Poseidon leans over the bronze rail and looks down into the drop; on "dreaded" cold murk boils up at him, he hugs
// his robe in and steps back, gasping; on "make sure" he lays his palm on the rail and looks along it, a small nod; on "got out" a far
// footfall shakes dust down onto him and he turns to look) | guards (wide: the three hundred-handed brothers stride in, Briareos left,
// Cottus to the middle in front of the gates, Gyes right (past Poseidon, who stands by the wall's right end), and plant their feet on
// "stood guard there"; Poseidon looks up and nods to Gyes, who nods back) | memory (split screen: left, in the night-blue memory look of
// c7_advice [bind], Ouranos's starry hand (no scar) presses the three to their knees under his cold face and Gaia's hill face on
// "locked", cuffs and chest chains snap on, the earth opens and takes them on "under the earth"; right, now: Cottus at the gate glances
// toward the memory, his jaw sets and his arms fold layer by layer; at the end the right side widens to fill the frame) | keepers (wide:
// the three by the shut gates; Briareos and Gyes fold every arm on "Now"; Cottus crosses his last two arms on "keeping", the camera
// pushes in, he looks at the camera and blinks once, slowly (held over 1 s), a low "hmph").
// Lore: Ouranos bound them (Theogony 617-620): his hand may be shown (CONTINUITY); his face and hand carry no scar (before the strike).
// Layout: 1 word times, 2 the worlds as pure functions of t (the top-down gulf / the endless shaft / the gate hall / the memory),
// 3 framings, 4 views, 5 the SHOT sound plan; the Hundred-Hander kit (a copy of c7_free's c7f_hh with fold hooks) is at the end.

// ---------- 1. word times (never typed by hand) ----------
let c8u_t = null;
function c8u_T() {
  if (c8u_t) return c8u_t;
  const sh = TL.shots.find(s => s.id === 'c8_gulf'), w = (p, n = 1) => wordAt(p, n, sh.t0), T = { t0: sh.t0, t1: sh.t1 };
  for (const v of sh.views) { T['v_' + v.v] = v.t; T['e_' + v.v] = v.t1; }
  Object.assign(T, { gates: w('gates lay'), great: w('great gulf'), anyone: w('Anyone who fell'), fell: w('fell in'), would: w('would not reach'),
    year: w('whole year'), storm1: w('Storm after'), storm2: w('storm would'), throw: w('throw them'), about: w('about on'), way: w('the way'),
    even: w('Even the gods'), gods: w('gods dreaded'), dreaded: w('dreaded it'), to: w('To make sure'), sure: w('sure no'), noone: w('no one ever'),
    got: w('got out'), out: w('out the'), brothers: w('hundred-armed brothers'), stood: w('stood guard'), guard: w('guard there'), there: w('there Ouranos'),
    ouranos: w('Ouranos had'), locked: w('locked them'), under: w('under the earth'), earth: w('earth Now'), now: w('Now they'), keeping: w('keeping others'),
    others: w('others in') });
  T.glint0 = T.gates + 0.06; T.glint1 = T.glint0 + 0.9;                       // a light runs along the bronze doors
  T.tip = T.anyone + 0.1; T.fall = T.tip + 0.34;                               // the helmet tips over the lip, then falls
  T.clang1 = T.fall + 0.42; T.clang2 = T.clang1 + 0.78;                        // it strikes the wall, then (fainter) again
  T.cnt0 = T.would + 0.04; T.roll0 = T.would + 0.3; T.roll1 = T.year + 0.22; T.cntEnd = T.storm2 + 0.7;   // DAYS 1 -> 365
  T.g = [T.storm1 + 0.08, T.storm2 + 0.08, T.throw + 0.06, T.about + 0.06]; T.gDir = [1, -1, 1, -1];   // the four gusts (+1 from the left)
  T.letGo = T.way + 0.12;                                                       // the camera stops following: it drops away into the black
  T.lean = T.even + 0.05; T.recoil = T.dreaded + 0.08; T.relax = T.to + 0.05;  // Poseidon leans over, recoils, breathes out
  T.touch = T.sure + 0.02; T.pnod = T.noone + 0.5; T.thud1 = T.got + 0.06; T.turn = T.out + 0.04; T.thud2 = T.e_gods_look - 0.3;
  T.plant = [T.there + 0.06, T.guard + 0.08, T.stood + 0.08];                  // Cottus, Briareos, Gyes plant their last step (Gyes first: the nods)
  T.pnodG = T.plant[2] + 0.14; T.gnod = T.pnodG + 0.42;                         // Poseidon nods up to Gyes; Gyes nods back
  T.hand0 = T.ouranos + 0.05; T.press = T.locked + 0.06; T.sinkM = T.under + 0.06; T.handUp = T.earth + 0.22;   // the memory
  T.split1 = T.v_memory + 0.32; T.wid0 = T.e_memory - 0.34; T.wid1 = T.e_memory - 0.02;   // the split opens; the right side widens
  T.cGlance = T.ouranos + 0.1; T.cFan = T.locked; T.cFold = [T.locked + 0.12, T.under + 0.06, T.earth + 0.04]; T.cMain = T.keeping + 0.02;
  T.bFold = T.now + 0.08;                                                       // Briareos and Gyes fold every arm on "Now"
  T.push0 = T.keeping - 0.1; T.push1 = T.keeping + 0.55; T.look = T.keeping + 0.14; T.blink0 = T.others + 0.08;   // the look and the slow blink
  return (c8u_t = T);
}
const c8u_pulse = (t, t0, d) => Math.sin(Math.PI * clamp((t - t0) / d));
const c8u_k = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], ease((t - a[0]) / Math.max(1e-3, b[0] - a[0]))); } return keys[keys.length - 1][1]; };
function c8u_ucam(z, cx, cy, sx = 0, sy = 0) { Object.assign(CAM, { z, cx, cy }); SHADOW_K = z; X.setTransform(z, 0, 0, z, W / 2 - z * cx + sx + OFFX, H / 2 - z * cy + sy); }
function c8u_upath(t, keys, sx = 0, sy = 0) { const [z, cx, cy] = camKeys(t, keys); c8u_ucam(z, cx, cy, sx, sy); return [z, cx, cy]; }
function c8u_glow(x, y, r, col, a) { if (a <= 0.005) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }

// ---------- 2a. the dented iron helmet (c6_ten's iron Titan kit: dome, brow band, cheek guards; #4a4a58), empty and dented ----------
function c8u_helmet(x, y, R, rot, o = {}) {
  const s = R / 58, ink = '#16161e', dim = o.dim || 0, tn = c => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
  X.save(); X.translate(x, y); X.rotate(rot); X.lineJoin = 'round'; X.lineCap = 'round';
  const iron = X.createLinearGradient(-R, 0, R, 0); iron.addColorStop(0, tn('#2e2e3a')); iron.addColorStop(0.55, tn('#4a4a58')); iron.addColorStop(1, tn('#7a7a8e'));
  const dome = () => { X.beginPath(); for (let i = 0; i <= 44; i++) { const a = Math.PI + i / 44 * Math.PI, dn = Math.max(0, 1 - Math.abs(a - 4.0) / 0.34), r = R * 1.08 * (1 - 0.16 * dn * dn);   // the dent pushes the dome in
    i ? X.lineTo(Math.cos(a) * r, Math.sin(a) * r) : X.moveTo(Math.cos(a) * r, Math.sin(a) * r); } X.lineTo(R * 1.08, R * 0.2); X.lineTo(-R * 1.08, R * 0.2); X.closePath(); };
  if (o.rim > 0) { X.save(); X.shadowColor = `rgba(205,214,245,${o.rim})`; X.shadowBlur = 22 * s; dome(); X.fillStyle = tn('#3a3a48'); X.fill(); X.restore(); }
  // the crest: a red horsehair plume on a bronze ridge (so it reads as a helmet at a glance)
  P([[-R * 0.2, -R * 1.02], [-R * 0.5, -R * 1.55], [-R * 0.1, -R * 1.95], [R * 0.55, -R * 1.85], [R * 0.95, -R * 1.35], [R * 0.6, -R * 1.2], [R * 0.25, -R * 1.02]]);
  X.fillStyle = tn('#a8322a'); X.fill(); X.lineWidth = 3.5 * s; X.strokeStyle = tn('#4a120e'); X.stroke();
  for (const k of [0, 0.3, 0.6]) { X.beginPath(); X.moveTo(-R * (0.15 - k * 0.5), -R * (1.1 + 0.6 * (1 - k))); X.quadraticCurveTo(R * (0.2 + k * 0.4), -R * (1.6 - k * 0.3), R * (0.5 + k * 0.4), -R * (1.25 - k * 0.1)); X.stroke(); }
  dome(); X.fillStyle = iron; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // the dome
  for (const k of [-1, 1]) { P([[k * R * 1.08, -R * 0.42], [k * R * 1.12, R * 0.62], [k * R * 0.84, R * 0.92], [k * R * 0.56, R * 0.24], [k * R * 0.6, -R * 0.4]]); X.fillStyle = iron; X.fill(); X.stroke(); }   // cheek guards
  P([[-R * 0.56, -R * 0.36], [R * 0.56, -R * 0.36], [R * 0.54, R * 0.26], [R * 0.2, R * 0.3], [R * 0.12, R * 0.9], [-R * 0.12, R * 0.9], [-R * 0.2, R * 0.3], [-R * 0.54, R * 0.26]]);
  X.fillStyle = '#0a0a10'; X.fill();                                                           // the empty face opening (T-shape: eye slits and mouth gap)
  rr(-R * 0.09, -R * 0.4, R * 0.18, R * 0.72, R * 0.06); X.fillStyle = tn('#5a5a6a'); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = ink; X.stroke();   // the nose guard
  rr(-R * 1.12, -R * 0.56, R * 2.24, R * 0.22, R * 0.08); X.fillStyle = tn('#7a7a8e'); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = ink; X.stroke();   // brow band
  for (const k of [-0.7, -0.25, 0.25, 0.7]) { circ(k * R, -R * 0.45, 2.6 * s); X.fillStyle = ink; X.fill(); }   // rivets
  X.beginPath(); X.arc(0, 0, R * 0.86, -2.0, -1.5); X.lineWidth = R * 0.1; X.strokeStyle = tn('#a8a8bc'); X.stroke();   // a highlight on the dome
  { const a = 4.0, dx = Math.cos(a) * R * 0.88, dy = Math.sin(a) * R * 0.88;                // the dent: a dark hollow and a crease
    ell(dx * 0.9, dy * 0.9, R * 0.22, R * 0.12, a + Math.PI / 2); X.fillStyle = tn('#24242e'); X.fill();
    X.beginPath(); X.moveTo(dx - R * 0.16, dy - R * 0.14); X.quadraticCurveTo(dx * 0.75, dy * 0.75, dx + R * 0.14, dy + R * 0.22); X.lineWidth = 3 * s; X.strokeStyle = ink; X.stroke();
    line(R * 0.15, -R * 0.82, R * 0.45, -R * 0.68, 2.2 * s, tn('#9a9ab0')); line(R * 0.25, -R * 0.7, R * 0.55, -R * 0.58, 2 * s, tn('#9a9ab0')); }   // scratches
  X.restore();
}

// ---------- 2b. the gulf from straight above (drawn here: a TopDown of the place's own rings, its colours) ----------
const C8U_TOP = { x: 960, y: 540, wall: 400, band: 338, fence: 320, pit: 302 };
const C8U_THELM = { a: 1.0, r: 266 };                                          // the helmet on the first ledge (lower right)
function c8u_ring(r0, r1, col, cx = C8U_TOP.x, cy = C8U_TOP.y) { X.beginPath(); X.arc(cx, cy, r1, 0, Math.PI * 2); X.arc(cx, cy, r0, 0, Math.PI * 2, true); X.fillStyle = col; X.fill('evenodd'); }
function c8u_top(t) {
  const T = c8u_T(), c = C8U_TOP, tt = twos(t);
  X.fillStyle = '#1c1915'; X.fillRect(-800, -800, 3520, 2680);                                             // the floor of the hall under the world
  for (let i = 0; i < 90; i++) { const x = -200 + rnd(i * 3.1) * 2320, y = -200 + rnd(i * 5.3) * 1480; if (Math.hypot(x - c.x, y - c.y) < c.wall + 60) continue;
    const s = 0.6 + rnd(i * 7) * 0.9; P([[x - 20 * s, y], [x - 10 * s, y - 13 * s], [x + 12 * s, y - 11 * s], [x + 22 * s, y + 3 * s], [x + 6 * s, y + 13 * s], [x - 14 * s, y + 10 * s]]);
    X.fillStyle = '#2c2620'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#121010'; X.stroke(); }
  for (let i = 0; i < 4; i++) { const x = ((rnd(i * 9) * 2600 + tt * (16 + 8 * i)) % 2900) - 500; ell(x, 90 + i * 300, 460, 60); X.fillStyle = 'rgba(120,112,100,.05)'; X.fill(); }   // murk drifting
  c8u_ring(c.wall + 26, c.wall + 70, 'rgba(0,0,0,.35)');                                                   // the wall's shadow
  c8u_ring(c.wall - 26, c.wall + 26, '#4e4840');                                                           // the stone wall's top, block by block
  for (let k = 0; k < 64; k++) { const a = k / 64 * Math.PI * 2; line(c.x + Math.cos(a) * (c.wall - 26), c.y + Math.sin(a) * (c.wall - 26), c.x + Math.cos(a) * (c.wall + 26), c.y + Math.sin(a) * (c.wall + 26), 3, '#1e1b18'); }
  X.lineWidth = 4; X.strokeStyle = '#7a7266'; X.beginPath(); X.arc(c.x, c.y, c.wall - 24, 0, Math.PI * 2); X.stroke();
  X.lineWidth = 4; X.strokeStyle = '#1e1b18'; X.beginPath(); X.arc(c.x, c.y, c.wall + 26, 0, Math.PI * 2); X.stroke();
  c8u_ring(c.band - 4, c.wall - 26, '#16130f');                                                            // the ground between wall and fence
  for (let k = 0; k < 3; k++) { const r = c.band + 4 + k * 20 + Math.sin(t * 0.8 + k) * 3;              // night: three starry bands round the fence, turning
    c8u_ring(r - 10, r + 10, '#1a2350'); X.lineWidth = 3; X.strokeStyle = '#060814'; X.beginPath(); X.arc(c.x, c.y, r + 10, 0, Math.PI * 2); X.stroke();
    for (let s = 0; s < 30; s++) { const a = (s / 30 + t * 0.03 * (k % 2 ? -1 : 1)) * Math.PI * 2; circ(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r, 2.2); X.fillStyle = `rgba(225,232,255,${0.45 + 0.45 * Math.sin(t * 3 + s * 1.7 + k)})`; X.fill(); } }
  // the gulf: ledges of rock going down, each darker and smaller, lit on the far lip, the far end swallowed by black
  c8u_ring(c.pit, c.band - 4, '#2a2520');
  for (let k = 0; k < 12; k++) { const r = c.pit * Math.pow(0.78, k), ox = Math.sin(t * 0.4 + k * 0.7) * k * 2.6, oy = Math.cos(t * 0.33 + k * 0.6) * k * 2.2 + k * 3;
    circ(c.x + ox, c.y + oy, r); X.fillStyle = mixHex('#3e362d', '#050506', Math.min(1, k / 7)); X.fill();
    X.lineWidth = Math.max(1.5, 5 - k * 0.4); X.strokeStyle = `rgba(150,136,116,${Math.max(0, 0.55 - k * 0.06)})`; X.beginPath(); X.arc(c.x + ox, c.y + oy, r * 0.985, Math.PI * 1.02, Math.PI * 1.98); X.stroke();   // the lit lip
    X.lineWidth = 3; X.strokeStyle = mixHex('#1a1612', '#020203', k / 10); X.beginPath(); X.arc(c.x + ox, c.y + oy, r, 0, Math.PI * 2); X.stroke();
    for (let j = 0; j < 7; j++) { const a = j / 7 * Math.PI * 2 + k * 0.9; line(c.x + ox + Math.cos(a) * r * 0.96, c.y + oy + Math.sin(a) * r * 0.96, c.x + ox + Math.cos(a + 0.15) * r * 0.8, c.y + oy + Math.sin(a + 0.15) * r * 0.8, 3, `rgba(10,9,8,${0.6 - k * 0.05})`); } }
  circ(c.x, c.y + 30, c.pit * 0.06); X.fillStyle = '#000'; X.fill();
  X.save(); X.beginPath(); X.arc(c.x, c.y, c.pit * 0.8, 0, Math.PI * 2); X.clip();                     // the storm turning far below
  for (let a = 0; a < 3; a++) { X.strokeStyle = 'rgba(150,145,170,.1)'; X.lineWidth = 16; X.beginPath();
    for (let j = 0; j <= 40; j++) { const u = j / 40, an = a * 2.09 + u * 4.5 - t * 0.9, r = c.pit * 0.75 * (1 - u); j ? X.lineTo(c.x + Math.cos(an) * r, c.y + 20 * u + Math.sin(an) * r) : X.moveTo(c.x + Math.cos(an) * r, c.y + Math.sin(an) * r); } X.stroke(); }
  X.restore();
  for (let i = 0; i < 5; i++) { const P0 = 2 + rnd(i) * 1.2, ph = ((t + rnd(i * 5) * P0) % P0) / P0, a = rnd(i * 3) * 6.28, r0 = c.pit * 0.95;   // murk curling up out of the gulf
    ell(c.x + Math.cos(a + ph) * r0 * (1 - ph * 0.3), c.y + Math.sin(a + ph) * r0 * (1 - ph * 0.3), 60 + 40 * ph, 26 + 14 * ph, a); X.fillStyle = `rgba(120,116,136,${0.16 * Math.sin(Math.PI * ph)})`; X.fill(); }
  // the dented helmet on the first ledge, rocking a little in the updraught
  { const hx = c.x + Math.cos(C8U_THELM.a) * C8U_THELM.r, hy = c.y + Math.sin(C8U_THELM.a) * C8U_THELM.r, rk = Math.sin(t * 7) * 0.08 * (0.5 + 0.5 * clamp((t - T.great) / 0.5));
    ell(hx + 4, hy + 8, 30, 12); X.fillStyle = 'rgba(0,0,0,.45)'; X.fill(); c8u_helmet(hx, hy, 22, C8U_THELM.a - Math.PI / 2 + 0.35 + rk, { rim: 0.6 }); }
  // the bronze fence: the stakes seen from above, points toward us, a rail round them
  X.lineWidth = 9; X.strokeStyle = '#3a2810'; X.beginPath(); X.arc(c.x, c.y, c.fence, 0, Math.PI * 2); X.stroke();
  X.lineWidth = 5; X.strokeStyle = '#a87c3c'; X.beginPath(); X.arc(c.x, c.y, c.fence, 0, Math.PI * 2); X.stroke();
  for (let k = 0; k < 56; k++) { const a = (k + 0.5) / 56 * Math.PI * 2, x = c.x + Math.cos(a) * c.fence, y = c.y + Math.sin(a) * c.fence;
    line(x, y, x + Math.cos(a) * 16, y + Math.sin(a) * 16, 7, 'rgba(0,0,0,.4)'); circ(x, y, 8); X.fillStyle = '#c09048'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#3a2810'; X.stroke(); circ(x - 2, y - 2, 2.5); X.fillStyle = '#ffe2a0'; X.fill(); }
  // the gatehouse in the near side of the wall, the two bronze doors shut (seen a little from the front)
  const gy = c.y + c.wall, gw = 240, tw = 92, gl = clamp((t - T.glint0) / (T.glint1 - T.glint0));
  for (const s of [-1, 1]) { const x = c.x + s * (gw + tw / 2); rr(x - tw / 2, gy - 50, tw, 100, 8); X.fillStyle = '#5a544c'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1b18'; X.stroke();
    rr(x - tw / 2 + 10, gy - 40, tw - 20, 80, 6); X.lineWidth = 4; X.strokeStyle = '#a87c3c'; X.stroke(); }
  rr(c.x - gw, gy - 30, gw * 2, 44, 4); X.fillStyle = '#5a544c'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1b18'; X.stroke();
  line(c.x - gw, gy - 8, c.x + gw, gy - 8, 7, '#a87c3c');
  rr(c.x - gw, gy + 14, gw * 2, 62, 3); X.fillStyle = '#94703a'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#4a3418'; X.stroke();   // the doors' face
  line(c.x, gy + 14, c.x, gy + 76, 4, '#3a2810'); for (const s of [-1, 1]) for (const u of [0.2, 0.5, 0.8]) { circ(c.x + s * gw * u, gy + 34, 5); X.fillStyle = '#c8a050'; X.fill(); }
  for (const s of [-1, 1]) { ell(c.x + s * 22, gy + 54, 9, 11); X.lineWidth = 4; X.strokeStyle = '#c8a050'; X.stroke(); }
  if (gl > 0 && gl < 1) { const gx = c.x - gw + 2 * gw * ease(gl); X.save(); X.globalAlpha = Math.sin(Math.PI * gl);   // the glint runs along the bronze
    c8u_glow(gx, gy + 30, 70, '255,246,216', 0.9);
    for (const r of [0, Math.PI / 2]) { X.save(); X.translate(gx, gy + 30); X.rotate(r); P([[-30, 0], [0, -4], [30, 0], [0, 4]]); X.fillStyle = '#fff6d8'; X.fill(); X.restore(); } X.restore(); }
  // Poseidon, small, just right of the right-hand tower (c8_gates leaves him by the right door), seen from above: shoulders and head
  { const px = c.x + 374, py = gy + 12, br = Math.sin(t * 2.4 + 105) * 1.2; ell(px + 4, py + 8, 34, 20); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
    ell(px, py + br * 0.3, 30, 18); X.fillStyle = '#2a7a72'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#16403c'; X.stroke(); circ(px - 2, py - 2, 12); X.fillStyle = '#1a2a2a'; X.fill(); }
  // drips from the sea's roots overhead fall into the gulf (they shrink as they fall away from us)
  for (let i = 0; i < 5; i++) { const P0 = 1.6 + rnd(i) * 0.8, ph = ((t + rnd(i * 5) * P0) % P0) / P0, a = 4.4 + i * 0.45, r0 = 300 - i * 30;
    const x = lerp(c.x + Math.cos(a) * r0, c.x, ph), y = lerp(c.y + Math.sin(a) * r0, c.y, ph); circ(x, y, 7 * (1 - ph) + 1); X.fillStyle = `rgba(138,208,220,${0.8 * (1 - ph)})`; X.fill(); }
  layer(1.5, () => {                                                                                     // root tips hanging between us and the floor
    for (const [x0, y0, x1, y1, col, w] of [[-260, -160, 140, 150, '#3a2a1e', 60], [80, -260, 330, 60, '#2e2016', 40], [2200, -180, 1800, 120, '#1e4a44', 54], [1900, -260, 1640, 30, '#173a36', 36]]) {
      const sw = Math.sin(t * 0.8 + x0) * 14; X.save(); X.globalAlpha = 0.92; X.lineCap = 'round'; X.strokeStyle = col; X.lineWidth = w;
      X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + x1) / 2 + 60, (y0 + y1) / 2 - 40, x1 + sw, y1); X.stroke(); X.lineWidth = w * 0.4; X.beginPath(); X.moveTo(x1 + sw, y1); X.lineTo(x1 + sw + (x1 < 960 ? 40 : -40), y1 + 70); X.stroke(); X.restore(); } });
}

// ---------- 2c. the fall: the endless shaft seen from the side (world y grows downward without end; the lip at C8U_RIM) ----------
const C8U_RIM = 430, C8U_HR = 66;                                               // the lip; the helmet's size in the shaft
function c8u_wallX(y, side) { const Y = y + 900; return side < 0 ? 340 + 70 * Math.sin(Y * 0.0041 + 1) + 34 * Math.sin(Y * 0.013) + 16 * Math.sin(Y * 0.05)
  : 1590 - 70 * Math.sin(Y * 0.0037 + 2) - 34 * Math.sin(Y * 0.011 + 1) - 16 * Math.sin(Y * 0.047); }
function c8u_gust(t, k) { return easeOut(clamp((t - c8u_T().g[k]) / 0.5)); }
// where the helmet is at t (world), its spin and how hard it was just hit
function c8u_helm(t) {
  const T = c8u_T(), lipX = c8u_wallX(C8U_RIM, -1), R = C8U_HR;
  const x0 = lipX - R * 0.9, y0 = C8U_RIM - R * 0.78;                          // sitting crown-up on the lip, just short of the edge
  if (t < T.tip) return { x: x0, y: y0, rot: Math.sin((t - T.t0) * 8) * 0.05 * clamp((t - T.v_tumble) / 0.2), hit: 0 };
  const d = t - T.tip;
  if (d < T.fall - T.tip) { const u = d / (T.fall - T.tip); return { x: x0 + R * 1.5 * ease(u), y: y0 + R * 0.5 * u * u, rot: 1.15 * easeIn(u) + 0.05, hit: 0 }; }   // it tips and slides over the edge
  const e = t - T.fall, g = 1800, vmax = 1150, te = vmax / g;
  const y = y0 + R * 0.5 + (e < te ? 0.5 * g * e * e : 0.5 * g * te * te + vmax * (e - te)), ce = T.clang1 - T.fall;
  let x = Math.max(x0 + R * 1.5, c8u_wallX(y, -1) + R * 1.15) + (e > ce ? 340 * easeOut((e - ce) / 0.9) + 26 * Math.sin((e - ce) * 2.3) : 0);
  let rot = 1.2 + 3.2 * Math.min(e, ce) - (e > ce ? 2.6 * (e - ce) : 0), hit = Math.max(0, 1 - Math.abs(e - ce) / 0.25) * (e >= ce ? 1 : 0);
  T.g.forEach((gt, k) => { x += [300, -420, 300, -250][k] * c8u_gust(t, k); const dd = t - gt; if (dd > 0 && dd < 0.5) hit = Math.max(hit, 1 - dd / 0.5); });
  x += 60 * ease((t - T.g[3] - 0.5) / 1.4);
  rot += Math.PI * 1.1 * c8u_gust(t, 0) - Math.PI * 1.3 * c8u_gust(t, 1) + Math.PI * 3.5 * easeOut(clamp((t - T.g[2]) / 0.9)) - Math.PI * c8u_gust(t, 3);
  return { x, y: y - 40 * Math.max(0, Math.sin(Math.PI * clamp((t - T.g[2]) / 0.9))), rot, hit };
}
function c8u_cloud(x, y, k, a, col = '#3c3844') {                              // a mass of storm cloud
  X.save(); X.globalAlpha = a; X.fillStyle = col;
  for (const [dx, dy, rx, ry] of [[0, 0, 220, 120], [-170, 40, 150, 90], [170, 30, 160, 100], [-60, -80, 150, 90], [90, -60, 130, 80], [0, 90, 200, 70]]) { ell(x + dx * k, y + dy * k, rx * k, ry * k); X.fill(); }
  X.fillStyle = '#5a5666'; for (const [dx, dy, rx, ry] of [[-60, -96, 90, 34], [100, -74, 70, 26]]) { ell(x + dx * k, y + dy * k, rx * k, ry * k); X.fill(); }
  X.restore();
}
function c8u_storm(t, f) {                                                      // gusts slam in from alternate sides; murk streams past
  const T = c8u_T();
  for (let i = 0; i < 7; i++) { const yy = f.y - 900 + (((i * 420 - (t - T.t0) * 520) % 2940) + 2940) % 2940; c8u_cloud(300 + rnd(i * 4) * 1300, yy, 0.8 + rnd(i) * 0.6, 0.26, '#24222a'); }   // murk bands rising past
  T.g.forEach((g, k) => { const d = t - g + 0.35; if (d < 0 || d > 1.5) return; const dir = T.gDir[k], u = d / 1.5;
    const cx = f.x - dir * (1000 - 1700 * easeOut(u)), cy = f.y + 40 - 60 * (k % 2);
    c8u_cloud(cx, cy, 1.25, 0.8 * Math.sin(Math.PI * u));
    if (d > 0.3 && d < 0.6) c8u_glow(cx, cy, 300, '200,205,235', 0.45 * Math.sin(Math.PI * (d - 0.3) / 0.3));
    for (let s = 0; s < 12; s++) { const p = clamp((d - 0.25 - rnd(s + k) * 0.25) / 0.6); if (p <= 0 || p >= 1) continue;   // wind streaks curling past it
      const yy = f.y - 220 + s * 40, x0 = f.x - dir * 700 + dir * 1300 * p, L = 260;
      X.save(); X.globalAlpha = 0.55 * Math.sin(Math.PI * p); X.strokeStyle = '#c8c4d8'; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(x0 - dir * L, yy + 20); X.quadraticCurveTo(x0 - dir * L * 0.4, yy - 10, x0, yy + Math.sin(s) * 16); X.stroke(); X.restore(); } });
  if (t > T.g[2] && t < T.g[2] + 1.0) { const d = t - T.g[2];                  // the whirl round it on "throw"
    for (let a = 0; a < 3; a++) { X.save(); X.globalAlpha = 0.5 * Math.sin(Math.PI * d); X.strokeStyle = '#b8b4c8'; X.lineWidth = 6; X.beginPath(); X.ellipse(f.x, f.y, 150 + a * 40, 70 + a * 20, 0.3, a * 2 + d * 9, a * 2 + d * 9 + 2.2); X.stroke(); X.restore(); } }
  for (let i = 0; i < 40; i++) { const yy = f.y - 600 + ((rnd(i * 3) * 1200 - (t - T.t0) * 700) % 1200 + 1200) % 1200, xx = f.x - 900 + rnd(i * 7) * 1800, sl = (T.gDir[(Math.floor((t - T.g[0]) / 0.6) % 4 + 4) % 4] || 1) * 18;   // grit driven on the wind
    line(xx, yy, xx + sl, yy + 26, 2.5, 'rgba(170,165,180,.3)'); }
}
// the shaft at t, drawn round the camera's centre cy (world); o.storm: the storm round the helmet; returns the helmet
function c8u_shaft(t, cy, o = {}) {
  const T = c8u_T(), f = c8u_helm(t);
  screen(); const g = X.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#221e19'); g.addColorStop(0.6, '#110f0d'); g.addColorStop(1, '#030303'); X.fillStyle = g; X.fillRect(-10, -10, W + 20, H + 20);
  X.setTransform(CAM.z, 0, 0, CAM.z, W / 2 - CAM.z * CAM.cx + (o.sx || 0) + OFFX, H / 2 - CAM.z * CAM.cy + (o.sy || 0));
  const y0 = cy - 900, y1 = cy + 900;
  if (y0 < C8U_RIM) {                                                           // the hall above the lip: the bronze fence on the rim, night coiled behind
    X.fillStyle = '#0c0b0c'; X.fillRect(-1500, y0 - 200, 4920, C8U_RIM - y0 + 200);
    for (let k = 0; k < 3; k++) { const yy = C8U_RIM - 250 - k * 58 + Math.sin(t * 0.8 + k) * 4; line(-1500, yy, 3500, yy, 30, '#1a2350');
      for (let s = 0; s < 26; s++) { const xx = ((s * 190 + t * 18 * (k % 2 ? -1 : 1)) % 4600 + 4600) % 4600 - 1300; circ(xx, yy + (rnd(s + k) - 0.5) * 14, 2.4); X.fillStyle = `rgba(225,232,255,${0.45 + 0.45 * Math.sin(t * 3 + s)})`; X.fill(); } }
    for (const side of [-1, 1]) { const wx = c8u_wallX(C8U_RIM, side); X.fillStyle = '#2a2520'; X.fillRect(side < 0 ? -1500 : wx, C8U_RIM - 8, side < 0 ? wx + 1500 : 3000, 30);
      line(side < 0 ? -1500 : wx, C8U_RIM - 8, side < 0 ? wx : 3500, C8U_RIM - 8, 5, '#4e463c');
      for (let k = 0; k < 6; k++) { const sx2 = side < 0 ? wx - 70 - k * 150 : wx + 70 + k * 150, h = 190; line(sx2, C8U_RIM - 8, sx2, C8U_RIM - 8 - h, 13, '#3a2810'); line(sx2, C8U_RIM - 8, sx2, C8U_RIM - 8 - h, 8, '#8a6430');
        P([[sx2 - 8, C8U_RIM - 8 - h], [sx2, C8U_RIM - 30 - h], [sx2 + 8, C8U_RIM - 8 - h]]); X.fillStyle = '#c09048'; X.fill(); }
      for (const f2 of [0.3, 0.82]) line(side < 0 ? -1500 : wx + 70, C8U_RIM - 8 - 190 * f2, side < 0 ? wx - 70 : 3500, C8U_RIM - 8 - 190 * f2, 5, '#a87c3c'); } }
  for (let k = Math.floor(y0 / 97); k < y1 / 97; k++) { if (k * 97 < C8U_RIM) continue; const x = 470 + rnd(k * 2.3) * 980, y = k * 97 + rnd(k * 5.1) * 60;   // speed streaks: the dark air rushing up past
    line(x, y, x, y + 60 + 90 * rnd(k * 3), 3, `rgba(170,160,145,${0.08 + 0.1 * rnd(k * 7)})`); }
  for (const side of [-1, 1]) {                                                 // the walls of the shaft, strata and ledges streaming up
    const pts = []; for (let y = Math.max(C8U_RIM, y0); y <= y1; y += 20) pts.push([c8u_wallX(y, side), y]);
    if (pts.length < 2) continue;
    X.fillStyle = '#231e18'; X.beginPath(); X.moveTo(side < 0 ? -1600 : 3520, pts[0][1]); pts.forEach(([x, y]) => X.lineTo(x, y)); X.lineTo(side < 0 ? -1600 : 3520, y1); X.closePath(); X.fill();
    X.lineWidth = 6; X.strokeStyle = '#3e352b'; X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke();
    for (let k = Math.ceil(Math.max(C8U_RIM + 40, y0) / 130); k * 130 < y1; k++) { const y = k * 130, wx = c8u_wallX(y, side);
      line(wx + side * 10, y, wx + side * (260 + 200 * rnd(k)), y + 30 * (rnd(k * 3) - 0.5), 4, '#151210');
      if (rnd(k * 7 + side) > 0.7) { P([[wx, y - 10], [wx - side * (40 + 50 * rnd(k)), y + 6], [wx, y + 24]]); X.fillStyle = '#2e271f'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#3e352b'; X.stroke(); } } }
  if (t > T.fall && !o.noHelm) for (let i = 0; i < 5; i++) { const x = f.x - 380 + i * 190 + 40 * Math.sin(t * 0.7 + i), y = f.y - 420 + ((i * 330 + (t - T.fall) * (60 + 30 * i)) % 900);   // pebbles falling alongside
    X.save(); X.translate(x, y); X.rotate(t * (1 + i * 0.4)); P([[-9, -6], [4, -10], [11, 2], [2, 10], [-10, 5]]); X.fillStyle = '#4a433a'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#1a1714'; X.stroke(); X.restore(); }
  { const d = t - T.tip; if (d > 0 && d < 0.8 && !o.noHelm) for (let k = 0; k < 6; k++) { const u = d / 0.8, xx = c8u_wallX(C8U_RIM, -1) + 10 + k * 8, yy = C8U_RIM + 60 * u * u * (1 + rnd(k)) + k * 4;   // grit tumbling off the lip with it
    circ(xx, yy, 4 * (1 - u) + 1.5); X.fillStyle = 'rgba(120,108,92,.8)'; X.fill(); } }
  if (o.storm) c8u_storm(t, f);
  if (!o.noHelm) {
  c8u_glow(f.x, f.y, 190, '170,180,215', 0.3);                                  // a cold rim of light round the falling helmet
  { const j = f.hit > 0 ? [(rnd(Math.floor(t * 24)) - 0.5) * 10 * f.hit, (rnd(Math.floor(t * 24) + 3) - 0.5) * 10 * f.hit] : [0, 0]; c8u_helmet(f.x + j[0], f.y + j[1], C8U_HR, f.rot, { rim: 0.8 }); }
  for (const [tc, a] of [[T.clang1, 1], [T.clang2, 0.5]]) { const d = t - tc; if (d < 0 || d > 0.3) continue;   // sparks where it strikes the wall
    const hy = c8u_helm(tc).y, wx = c8u_wallX(hy, -1); for (let k = 0; k < 7; k++) { const an = -0.9 + k * 0.3, r = 20 + 160 * d; line(wx + Math.cos(an) * r * 0.4, hy + Math.sin(an) * r * 0.4, wx + Math.cos(an) * r, hy + Math.sin(an) * r, 3, `rgba(255,226,170,${a * (1 - d / 0.3)})`); } }
  }
  screen(); const bg = X.createLinearGradient(0, 760, 0, 1080); bg.addColorStop(0, 'rgba(0,0,0,0)'); bg.addColorStop(1, 'rgba(0,0,0,.92)'); X.fillStyle = bg; X.fillRect(-10, 760, W + 20, 330);   // the black below, never a floor
  return f;
}
function c8u_days(t) { const T = c8u_T(), u = clamp((t - T.roll0) / (T.roll1 - T.roll0)); return Math.max(1, Math.round(1 + 364 * (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2))); }
function c8u_counter(t) { const T = c8u_T(); if (t < T.cnt0 || t > T.cntEnd + 0.3) return; counterCue(t, T.cnt0, T.cntEnd, 'DAYS', String(c8u_days(t)), { kickAt: T.roll1 }); }

// ---------- 2d. at the gates: Poseidon and the three brothers (tartarus_gate as c8_gates leaves it) ----------
const C8U_PB = { x: 1850, y: 712 }, C8U_PS = 0.6;                               // Poseidon in the hall: by the wall's right end (guards, keepers)
const C8U_LK = { x: 1700, back: 1792, y: C8U_RIM - 8, s: 0.75 };                // gods_look: at the shaft's right lip, behind the bronze rail; where he steps back to
const C8U_G = [{ i: 0, x0: 540, x: 960, G: 992, s: 1.32, f: 1 }, { i: 1, x0: -60, x: 330, G: 958, s: 1.25, f: 1 }, { i: 2, x0: 2300, x: 1480, G: 968, s: 1.3, f: -1 }];   // Cottus, Briareos, Gyes
const C8U_RATE = 2.2;                                                            // their stride: steps a second
function c8u_wallTop(x) { const W2 = TG.wall, u = clamp((x - W2.x) / W2.rx, -0.999, 0.999); return W2.y + W2.ry * Math.sqrt(1 - u * u) - W2.h; }
const c8u_brow = (flip, kind, k = 1) => (kind === 'worry' ? 1 : kind === 'frown' ? -1 : 0) * (flip ? -1 : 1) * k;   // cast note: on a flipped figure the brow sign reverses
function c8u_poseidon(t, where) {
  const T = c8u_T(), s = where === 'look' ? C8U_LK.s : C8U_PS, at = ease((t - T.recoil) / 0.4), x = lerp(C8U_LK.x, C8U_LK.back, at), y = C8U_LK.y;
  const sy = y - 290 * s + 12 * s, L0 = 150 * s, grip = (tx, ty, side) => [(side * (tx - x) - 58 * s) / L0, (ty - sy) / L0];
  if (where === 'keepers') {                                                     // standing back by the wall's end, looking over at Cottus
    const nodK = c8u_pulse(t, T.bFold + 0.5, 0.5);
    return POSEIDON({ t, x: C8U_PB.x, y: C8U_PB.y, s, flip: true, L: 'rest', R: 'rest', eyes: 'open', brow: c8u_brow(true, 'flat'), mouth: 'flat', lookUp: 0.35, tilt: -0.08 + 0.18 * nodK, seed: 105 });
  }
  if (where === 'guards') {                                                      // Gyes strides past him: he watches him come, turns with him, looks up, one clear nod
    const gx = c8u_walk(t, 2).x, passed = gx < C8U_PB.x + 40, nod = c8u_pulse(t, T.pnodG, 0.5), close = Math.max(0, 1 - Math.abs(gx - C8U_PB.x) / 260);
    return POSEIDON({ t, x: C8U_PB.x + 6 * close, y: C8U_PB.y, s, flip: passed, L: close > 0.3 ? [-0.2, 0.7] : 'rest', R: 'rest', eyes: nod > 0.55 ? 'half' : close > 0.3 ? 'big' : 'open',
      brow: c8u_brow(passed, close > 0.3 ? 'worry' : 'flat', 0.6), mouth: close > 0.5 ? 'O' : 'flat', lookUp: lerp(0.9, 0.25, nod), tilt: lerp(-0.26, 0.24, nod), seed: 105 });
  }
  const fear = t > T.recoil && t < T.recoil + 0.55 ? 1 - (t - T.recoil) / 0.55 : 0, jx = fear > 0 ? (rnd(Math.floor(t * 30)) - 0.5) * 10 * fear : 0;
  const hug = [-0.78, 0.34], hugR = [-0.72, 0.46];                                // both hands pull the robe in to the chest
  const rail = C8U_RIM - 8 - 156;                                                  // both hands on the top rail of the bronze fence, leaning over the drop
  const lean = (0.45 + 0.55 * ease((t - T.lean) / 0.3)) * (1 - at), rot = -0.2 * lean;   // the whole body tips over the rail about the feet
  const lg = (tx, ty, side) => { const dx = tx - x, dy = ty - y, c = Math.cos(-rot), sn = Math.sin(-rot); return grip(x + dx * c - dy * sn, y + dx * sn + dy * c, side); };
  const L = poseAt(t, [[0, lg(1618, rail + 2, -1)], [T.recoil, hug], [T.relax + 0.2, 'rest'], [T.touch, grip(1712, rail + 4, -1)], [T.thud1 + 0.12, 'rest']], 0.26);
  const R = poseAt(t, [[0, lg(1640, rail, 1)], [T.recoil + 0.03, hugR], [T.relax + 0.25, 'rest']], 0.26);
  const turned = t > T.turn, up = ease((t - T.thud1) / 0.25), pn = c8u_pulse(t, T.pnod, 0.45);
  let eyes = 'open', mouth = 'flat', brow = c8u_brow(true, 'worry', 0.4), tilt = 0.3 + 0.16 * lean, lookUp = -0.9, look = 0, acc;
  if (t > T.gods - 0.05) { eyes = 'big'; mouth = 'frown'; brow = c8u_brow(true, 'worry', 0.9); }
  if (t > T.recoil) { eyes = fear > 0.3 ? 'big' : 'open'; mouth = fear > 0.4 ? 'O' : 'frown'; tilt = lerp(0.46, -0.12, ease((t - T.recoil) / 0.2)); lookUp = 0.1; acc = t > T.recoil + 0.25 && t < T.touch ? 'sweat' : undefined; }
  if (t > T.relax) { eyes = 'open'; mouth = 'flat'; brow = c8u_brow(true, 'worry', 0.6); tilt = -0.02; lookUp = -0.3; }
  if (t > T.touch) { eyes = 'half'; brow = c8u_brow(true, 'frown', 0.4); look = -1; lookUp = 0.1; tilt = 0.04 + 0.2 * pn; }
  if (t > T.thud1) { eyes = 'big'; mouth = 'flat'; brow = c8u_brow(!turned, 'worry', 0.5); lookUp = 0.5 * up; tilt = -0.16 * up; look = turned ? 0.6 : 0; }
  const quake = Math.max(c8u_pulse(t, T.thud1, 0.3), c8u_pulse(t, T.thud2, 0.3));
  X.save(); X.translate(x, y); X.rotate(rot); X.translate(-x, -y);
  const g = POSEIDON({ t, x: x + jx, y: y + quake * 2, s, flip: !turned, walk: t > T.recoil && t < T.recoil + 0.4 ? 2.6 : 0, L, R, eyes, mouth, brow, tilt, lookUp, look, acc, seed: 105 });
  X.restore(); return g;
}
// a giant's stride: where he is and the leg phase (null once planted)
function c8u_walk(t, k) {
  const T = c8u_T(), h = C8U_G[k], tp = T.plant[h.i], t0 = T.v_guards - 0.05, u = clamp((t - t0) / (tp - t0));
  return { x: lerp(h.x0, h.x, 1 - Math.pow(1 - u, 1.35)), ph: t < tp ? (t - tp) * C8U_RATE * Math.PI + Math.PI / 2 : null };
}
// the folded arms: layer j (0..2) is fan ring j leaving the fan and crossing the chest at depth C8U_LD[j]; the two front arms cross at 54
const C8U_LD = [26, 82, 110], C8U_MD = 54;
function c8u_foldP(t, i, where) {                                               // per giant: [layer progress x3], main progress, fan (rings 3..8) open
  const T = c8u_T();
  if (i === 0) return { p: T.cFold.map(t0 => ease((t - t0) / 0.36)), m: ease((t - T.cMain) / 0.38), fan: lerp(0.55, 0.04, ease((t - T.cFan) / 0.5)) };
  const b = T.bFold + (i === 2 ? 0.06 : 0);
  return { p: [0, 1, 2].map(j => ease((t - b - j * 0.14) / 0.32)), m: ease((t - b - 0.46) / 0.34), fan: lerp(0.55, 0.04, ease((t - b + 0.05) / 0.45)) };
}
function c8u_foldHooks(t, st, fp) {
  const s = st.s, sk = mixHex(C8UK_SK[st.i], '#0b0b14', st.dim || 0);
  const geo = (o, j, k, u) => {                                                  // k = -1: the left arm (elbow on the left flank, hand to the right)
    const root = [o.S[0] + k * (38 + 1.6 * j) * s, o.S[1] + (24 + 3.4 * j) * s], D = C8U_LD[j] * s;
    const eF = [o.S[0] + k * (o.hw + 6 * s), o.S[1] + D - 12 * s], hF = [o.S[0] - k * (o.hw - 8 * s), o.S[1] + D + 14 * s];   // the two forearms cross in an X
    const eR = [root[0] + k * 70 * s, root[1] - 90 * s], hR = [root[0] + k * 150 * s, root[1] - 200 * s], e = ease(u), arc = Math.sin(Math.PI * e);
    return { root, el: [lerp(eR[0], eF[0], e) + k * 40 * s * arc, lerp(eR[1], eF[1], e)], ha: [lerp(hR[0], hF[0], e) + k * 90 * s * arc, lerp(hR[1], hF[1], e) - 30 * s * arc] };
  };
  const upper = (g) => { const ol = shade(sk, 0.48), col = shade(sk, 0.84); X.lineCap = 'round';
    X.strokeStyle = ol; X.lineWidth = 25 * s; X.beginPath(); X.moveTo(g.root[0], g.root[1]); X.lineTo(g.el[0], g.el[1]); X.stroke();
    X.strokeStyle = col; X.lineWidth = 19 * s; X.beginPath(); X.moveTo(g.root[0], g.root[1]); X.lineTo(g.el[0], g.el[1]); X.stroke(); };
  const col = (k, j) => shade(sk, 0.8 + 0.12 * ((j + (k > 0 ? 1 : 0)) % 2) + 0.03 * (2 - j));
  const fore = (g, k, j) => c8uK_limb(g.el[0], g.el[1], g.el[0], g.el[1], g.ha[0], g.ha[1], s * 1.22, col(k, j), -k, { noHand: true });
  const hand = (g, k, j, u) => { const dir = Math.atan2(g.ha[1] - g.el[1], g.ha[0] - g.el[0]), down = Math.PI / 2 + k * 0.3, e = ease(clamp((u - 0.6) / 0.4));   // fingers drape over the other arm
    c8uK_hand(g.ha[0], g.ha[1], lerp(dir, down, e), s * 1.3, mixHex(c8uK_hex(col(k, j)), '#ffffff', 0.05), lerp(0.6, 0.3, e), -k); };
  return {
    behind: o => { for (let j = 2; j >= 0; j--) { const u = fp.p[j]; if (u <= 0) continue; for (const k of [-1, 1]) { const g = geo(o, j, k, u); upper(g); if (u < 0.5) { fore(g, k, j); hand(g, k, j, u); } } } },
    chest: o => { for (let j = 2; j >= 0; j--) { const u = fp.p[j]; if (u < 0.5) continue; const ks = j % 2 ? [1, -1] : [-1, 1];
      for (const k of ks) fore(geo(o, j, k, u), k, j); for (const k of ks) hand(geo(o, j, k, u), k, j, u); } },
  };
}
// a giant at the gate at t: where = 'guards' | 'memory' | 'keepers'
function c8u_gSt(t, k, where) {
  const T = c8u_T(), h = C8U_G[k], i = h.i, s = h.s, tt = twos(t);
  const wk = where === 'guards' ? c8u_walk(t, k) : { x: h.x, ph: null }, planted = wk.ph == null, st = { i, x: wk.x, G: h.G, s, f: h.f, up: 1, lean: 0, dim: 0.08, walkPh: wk.ph };
  const fp = where === 'guards' ? { p: [0, 0, 0], m: 0, fan: planted ? lerp(0.32, 0.55, easeOut((t - T.plant[i]) / 0.4)) : 0.32 } : c8u_foldP(t, i, where);
  const stomp = planted && where === 'guards' ? c8u_pulse(t, T.plant[i], 0.22) : 0;
  st.G += stomp * 5; st.open = j => (j < 3 ? 0.4 : fp.fan) - 0.01 * j; st.skip = j => j < 3 && fp.p[j] > 0;
  Object.assign(st, c8u_foldHooks(t, st, fp));
  if (fp.m > 0) { const S = [wk.x, h.G - 290 * s], m = fp.m, hang = side => [wk.x + side * 78 * s, h.G - 146 * s];
    const cross = side => [S[0] - side * (62 * s - 10 * s), S[1] + C8U_MD * s + (side < 0 ? 14 : -10) * s];
    const tg = side => { const a = hang(side), b = cross(side), arc = Math.sin(Math.PI * m); return [lerp(a[0], b[0], ease(m)) + side * 50 * s * arc, lerp(a[1], b[1], ease(m)) - 20 * s * arc]; };
    st.L = tg(-1); st.R = tg(1); st.Lo = { u: 0.12, bend: 1 }; st.Ro = { u: 0.12, bend: 1 }; }
  // faces: stern guards; the crowd of heads keeps watch in every direction
  const watch = h2 => ({ eyes: blinkAt(t, 700 + i * 20 + h2) ? 'closed' : 'open', lx: 0.7 * Math.sin(tt * 0.5 + h2 * 1.7 + i), ly: 0.25 * Math.sin(tt * 0.4 + h2), brow: h2 % 3 ? 'frown' : 'flat', mouth: 'flat' });
  st.crowd = watch;
  if (i === 1) st.main = { eyes: 'open', lx: 0.5, ly: 0.1, brow: 'frown', mouth: 'flat' };                       // Briareos: on the gates
  if (i === 2) { const nod = where === 'guards' ? c8u_pulse(t, T.gnod, 0.48) : 0;                                 // Gyes: down at Poseidon, one clear nod
    st.main = { eyes: nod > 0.5 ? 'half' : 'open', lx: where === 'guards' ? 1.0 : 0.35, ly: where === 'guards' ? 0.75 : 0.2, brow: where === 'guards' ? 'flat' : 'frown', mouth: 'flat' }; st.tilt = 0.32 * nod; }
  if (i === 0) {                                                                   // Cottus: stern ahead; to the memory on "Ouranos"; to the camera on "keeping"
    st.main = { eyes: 'open', lx: 0.15, ly: 0.05, brow: 'frown', mouth: 'flat' };
    if (where === 'memory') { const g = ease((t - T.cGlance) / 0.3) * (1 - ease((t - T.wid0) / 0.25)); st.main = { eyes: t > T.press ? 'half' : 'open', lx: lerp(0.15, -1.0, g), ly: 0.1, brow: 'frown', mouth: t > T.press ? 'frown' : 'flat' };
      st.crowd = h2 => { const w0 = watch(h2), gg = ease((t - T.cGlance - 0.08 * (h2 % 4)) / 0.3) * (1 - ease((t - T.wid0) / 0.25)); return { ...w0, lx: lerp(w0.lx, -1, gg), brow: t > T.press ? 'frown' : w0.brow }; }; }
    if (where === 'keepers') { const lk = ease((t - T.look) / 0.25), bl = t > T.blink0 && t < T.blink0 + 0.38;
      st.main = { eyes: bl ? 'closed' : t > T.look ? 'flat' : 'open', lx: lerp(0.15, -1.23 * h.f, lk), ly: 0, brow: t > T.look ? 'flat' : 'frown', mouth: 'flat' }; st.tilt = -0.03 * lk; }
  }
  return st;
}
function c8u_puff(t, x, y, t0, k = 1) {                                          // dust kicked up where a heavy foot lands
  const d = t - t0; if (d < 0 || d > 1) return;
  for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1; ell(x + side * (50 + d * (140 + 90 * rnd(i))) * k, y - 6 - d * 30 * rnd(i * 3), (26 + 50 * d) * k, (10 + 16 * d) * k); X.fillStyle = `rgba(150,138,120,${0.45 * (1 - d)})`; X.fill(); }
}
function c8u_sift(t, t0, x0, x1, top = 90) {                                               // dust sifting down from the roots after a far footfall
  const d = t - t0; if (d < 0 || d > 1.4) return;
  for (let i = 0; i < 16; i++) { const x = lerp(x0, x1, rnd(i * 3.3)), y = top + rnd(i) * 60 + d * (420 + 160 * rnd(i * 5)) + 120 * d * d; circ(x + Math.sin(d * 4 + i) * 6, y, 3 + 2 * rnd(i * 7)); X.fillStyle = `rgba(150,136,116,${0.7 * (1 - d / 1.4)})`; X.fill();
    if (i % 3 === 0) line(x, y - 40, x, y, 2, `rgba(150,136,116,${0.25 * (1 - d / 1.4)})`); }
}
// the gulf behind the gates (the pit hook): rings of rock going down into black, murk turning and curling up, a burst on "dreaded"
function c8u_pit(t) {
  const p = TG.pit, tt = twos(t), T = c8u_T();
  for (let k = 1; k < 8; k++) { const sc = Math.pow(0.8, k), cy = p.y + 46 * (1 - sc), rx = p.rx * sc, ry = p.ry * sc;
    ell(p.x, cy, rx, ry); X.fillStyle = mixHex('#2c2621', '#050506', Math.min(1, k / 5)); X.fill();
    X.lineWidth = 3; X.strokeStyle = `rgba(110,98,84,${Math.max(0, 0.6 - k * 0.07)})`; X.beginPath(); X.ellipse(p.x, cy, rx, ry, 0, Math.PI * 1.04, Math.PI * 1.96); X.stroke(); }
  for (let i = 0; i < 6; i++) { const a = tt * 0.35 + i * 1.05, x = p.x + Math.cos(a) * p.rx * 0.5, y = p.y - 24 + Math.sin(a) * 26; ell(x, y, 200, 30); X.fillStyle = 'rgba(90,86,104,.14)'; X.fill(); }
  const burst = Math.max(0, 1 - Math.abs(t - T.recoil + 0.12) / 0.55);
  for (let i = 0; i < 8; i++) { const P0 = 2.2 + rnd(i) * 0.8, ph = ((t + rnd(i * 3) * P0) % P0) / P0, x = 380 + i * 175 + Math.sin(ph * 5 + i) * 30, y = p.y + 10 - ph * (200 + 160 * burst);
    ell(x, y, 50 + 60 * ph, 22 + 18 * ph); X.fillStyle = `rgba(110,106,126,${(0.2 + 0.3 * burst) * Math.sin(Math.PI * ph)})`; X.fill(); }
}
function c8u_upGust(t) {                                                         // on "dreaded" cold murk boils up out of the shaft, over the rail, into his face
  const T = c8u_T(), d = t - T.recoil + 0.25; if (d < 0 || d > 1.2) return;
  for (let i = 0; i < 6; i++) { const p = clamp((d - i * 0.05) / 0.9); if (p <= 0 || p >= 1) continue;
    ell(lerp(1420 + i * 20, 1660 + i * 14, easeOut(p)), lerp(C8U_RIM + 260, C8U_RIM - 190 - i * 10, easeOut(p)), 70 + 90 * p, 34 + 36 * p, 0.4); X.fillStyle = `rgba(118,114,138,${0.42 * Math.sin(Math.PI * p)})`; X.fill(); }
  for (let k = 0; k < 9; k++) { const p = clamp((d - k * 0.04) / 0.7); if (p <= 0 || p >= 1) continue;
    const x = lerp(1440 + k * 12, 1690 + k * 6, easeOut(p)), y = lerp(C8U_RIM + 200 - k * 8, C8U_RIM - 200 - k * 6, easeOut(p));
    X.save(); X.globalAlpha = 0.6 * Math.sin(Math.PI * p); X.strokeStyle = '#c8c4d8'; X.lineWidth = 4; X.lineCap = 'round'; X.beginPath(); X.moveTo(x - 60, y + 110); X.quadraticCurveTo(x - 40, y + 30, x, y); X.stroke(); X.restore(); }
}
function c8u_lipMurk(t) {                                                         // murk always curling up out of the shaft past the lip
  for (let i = 0; i < 6; i++) { const P0 = 2.4 + rnd(i) * 0.8, ph = ((t + rnd(i * 3) * P0) % P0) / P0, x = 700 + i * 150 + Math.sin(ph * 4 + i) * 30, y = C8U_RIM + 300 - ph * 360;
    ell(x, y, 150 + 90 * ph, 14 + 10 * ph, -0.15); X.fillStyle = `rgba(120,116,140,${0.12 * Math.sin(Math.PI * ph)})`; X.fill(); }
}
// the hall as it is at t (every view at the gates draws this same world); where = 'look' | 'guards' | 'memory' | 'keepers'
function c8u_place(t, where) {
  const T = c8u_T(), g = {};
  PLACES.tartarus_gate(t, { pit: c8u_pit,
    cast: () => {
      const list = [[C8U_PB.y, () => { g.pos = c8u_poseidon(t, where === 'look' ? 'look' : where); }]];
      if (where !== 'look') C8U_G.forEach((h, k) => list.push([h.G, () => { g['h' + h.i] = c8uK_hh(t, c8u_gSt(t, k, where)); }]));
      list.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
    },
    front: () => {
      if (where === 'guards') C8U_G.forEach((h, k) => { c8u_puff(t, h.x, h.G, T.plant[h.i], 1.2);
        for (let n = 1; n <= 3; n++) { const ts = T.plant[h.i] - n / C8U_RATE; if (ts > T.v_guards) c8u_puff(t, c8u_walk(ts, k).x, h.G, ts, 0.6); } });
    } });
  return g;
}
function c8u_kick(t, list, A = 10) { let sx = 0, sy = 0; for (const p of list) { const [a, b] = shake(t - p, A); sx += a; sy += b; } return [sx, sy]; }

// ---------- 2e. the memory (c7_advice [bind]): Gaia's night hills long ago; the starry hand presses them down, the chains close, the earth takes them ----------
const C8U_MX = [1240, 1020, 800], C8U_MS = 0.75, C8U_MY = GROUND + 50;          // Cottus, Briareos, Gyes (c7_advice's order: Gyes left), facing right
const c8u_crowdSad = (i) => h => ({ eyes: rnd(h * 3 + i) < 0.45 ? 'closed' : 'half', lx: (rnd(h + i * 5) - 0.5) * 0.6, ly: 0.8, brow: 'worry', mouth: 'frown' });
function c8u_memState(t, i) {
  const T = c8u_T(), d = i * 0.04, pr = T.press + d, pressed = t > pr, x = C8U_MX[i], s = C8U_MS, G = C8U_MY;
  const down = ease((t - pr) / 0.16), pop = clamp((t - pr - 0.04) / 0.18), brace = ease((t - T.hand0 - 0.3) / 0.4);
  const st = { i, x, G, s, f: 1, up: 1 - down, lean: pressed ? lerp(0.05, 0.3, down) : -0.04, tilt: !pressed ? -0.14 - 0.1 * brace : c8u_k(t, [[pr, 0.05], [pr + 0.4, 0.32]]),
    dim: 0.1, open: j => clamp((0.55 - j * 0.02) * (1 - down) - 0.008 * j), pop };
  if (down < 0.98) { const u = 1 - down, r = brace; st.L = [lerp(x + 14 * s, x - 70 * s, u * r), lerp(G - 86 * s, G - 410 * s, u * r)]; st.R = [lerp(x + 52 * s, x + 90 * s, u * r), lerp(G - 70 * s, G - 400 * s, u * r)]; }   // arms up against the sky
  st.main = !pressed ? { eyes: 'open', lx: 0.1, ly: -0.8, brow: 'frown', mouth: brace > 0.5 ? 'frown' : 'flat' }
    : t < pr + 0.5 ? { eyes: 'big', lx: 0.2, ly: -0.6, brow: 'worry', mouth: 'O' } : { eyes: 'closed', lx: 0, ly: 0.6, brow: 'worry', mouth: 'frown' };
  st.crowd = h => !pressed ? { eyes: 'open', lx: (rnd(h + i) - 0.5) * 0.6, ly: -0.8, brow: h % 2 ? 'frown' : 'flat', mouth: 'flat' }
    : t < pr + 0.5 ? { eyes: 'big', lx: (rnd(h * 3 + i) - 0.5), ly: -0.5, brow: 'worry', mouth: h % 2 ? 'O' : 'frown' } : c8u_crowdSad(i)(h);
  return st;
}
const c8u_top2 = g => Math.min(g.head[1] - g.R, ...g.heads.map(h => h[1] - h[2]));
const c8u_chainsOn = (...a) => (typeof c7a_chainsOn === 'function' ? c7a_chainsOn : c8uK_chainsOn)(...a);
const c8u_handArm = (...a) => (typeof c7a_handArm === 'function' ? c7a_handArm : c8uK_handArm)(...a);
function c8u_memPlace(t) {
  const T = c8u_T(), sinkU = easeIn(clamp((t - T.sinkM) / 0.55)), g = [];
  const rifts = C8U_MX.map((x, i) => ({ x, y: C8U_MY + 4, w: 170, open: clamp((t - T.sinkM + 0.12 - i * 0.04) / 0.3) * (1 - clamp((t - T.sinkM - 0.62) / 0.3)) }));
  PLACES.earth_night(t, { sky: 'near', rifts,
    skyFace: { world: true, x: 700, y: 200, s: 0.75, scar: 0, eyes: t > T.press ? 'half' : 'open', brow: -1, mouth: 'frown', lookDown: 1, look: 0.8 },   // cold, no scar (before the strike)
    gaia: { eyes: t > T.press && t < T.handUp + 0.4 ? 'closed' : 'half', mouth: 'frown', look: 0.8, brow: 0.7 },
    cast: () => { for (const i of [2, 1, 0]) { const st = c8u_memState(t, i), sink = sinkU * 700 * C8U_MS;
      X.save(); if (sink > 0) { X.beginPath(); X.rect(-3000, -3000, 9000, 3000 + C8U_MY + 6); X.clip(); } X.translate(0, sink);
      g[i] = c8uK_hh(t, st); c8u_chainsOn(g[i], i, C8U_MX[i], C8U_MY, C8U_MS, { pop: st.pop, taut: 0 }); X.restore(); } },
    front: () => { const d = t - T.press; if (d > 0 && d < 0.8) C8U_MX.forEach(x => { X.fillStyle = `rgba(110,110,130,${0.5 * (1 - d / 0.8)})`; ell(x, C8U_MY + 6 - d * 40, 110 + d * 200, 22 + d * 34); X.fill(); });   // dust as they slam down
      const mid = g[1]; if (mid && t > T.hand0 && t < T.handUp + 0.5) { const hs = 0.9, press = ease((t - T.press) / 0.16), top = c8u_top2(mid) - 6;   // the starry hand: down, presses, follows them into the earth, lifts away
        let y = t < T.press ? lerp(-600, top - 90 * hs, easeIn(clamp((t - T.hand0) / (T.press - T.hand0)))) : Math.min(top - 90 * hs + 40 * press * hs + sinkU * 700 * C8U_MS, C8U_MY - 60);
        y -= easeIn(clamp((t - T.handUp) / 0.45)) * 1200; c8u_handArm(t, C8U_MX[1] + 6, y, hs, press * (1 - clamp((t - T.handUp) / 0.2))); } } });
  return g;
}
function c8u_memLook(t, x0, x1, t0) {                                            // the night-blue memory look on the panel [x0, x1]: tint, vignette, a pale rim
  screen(); X.fillStyle = 'rgba(110,140,230,.16)'; X.fillRect(x0, 0, x1 - x0, 1080);
  const cx = (x0 + x1) / 2, vg = X.createRadialGradient(cx, 540, 260, cx, 540, 820); vg.addColorStop(0, 'rgba(8,10,30,0)'); vg.addColorStop(1, 'rgba(8,10,30,.62)'); X.fillStyle = vg; X.fillRect(x0, 0, x1 - x0, 1080);
  if (x1 - x0 > 80) { X.save(); X.strokeStyle = 'rgba(210,225,255,.45)'; X.lineWidth = 10; rr(x0 + 28, 28, x1 - x0 - 56, 1024, 46); X.stroke(); X.restore(); }
  const d = t - t0; if (d >= 0 && d < 0.35) { X.fillStyle = `rgba(215,228,255,${0.5 * (1 - d / 0.35)})`; X.fillRect(x0, 0, x1 - x0, 1080); }
}

// ---------- 3. framings [zoom, focus x, focus y] (0..1 of the world) ----------
const c8u_f = (z, x, y) => [z, x / 1920, y / 1080];

// ---------- 4. views ----------
VIEW('c8_gulf.gulf', (t, V) => {                                                // TopDown: straight down past the shut gates into the gulf; the camera sinks in
  const T = c8u_T(), [sx, sy] = handheld(t, 1.4, 11), [kx, ky] = shake(t - T.great - 0.05, 6);
  camPath(t, [[V.t, ...c8u_f(1.0, 960, 540)], [T.great, ...c8u_f(1.05, 960, 532)], [V.t1, ...c8u_f(1.55, 960, 520)]], sx + kx, sy + ky);
  c8u_top(t);
});
VIEW('c8_gulf.tumble', (t, V) => {                                              // Wide: the helmet tips off the lip and tumbles down the endless shaft
  const T = c8u_T(), f = c8u_helm(t), [hx, hy] = handheld(t, 1.6, 5), [kx, ky] = shake(t - T.clang1, 8);
  const cy = 560 + Math.log(1 + Math.exp((f.y - 470) / 70)) * 70, cx = 760 + 0.4 * (f.x - 760), z = lerp(0.95, 1.0, V.u);
  c8u_ucam(z, cx, cy, hx + kx, hy + ky); c8u_shaft(t, cy, { sx: hx + kx, sy: hy + ky }); c8u_counter(t);
});
VIEW('c8_gulf.storms', (t, V) => {                                              // closer, following: storm after storm throws it left and right; it drops away
  const T = c8u_T(), tf = Math.min(t, T.letGo), f = c8u_helm(tf - 0.12), [hx, hy] = handheld(t, 3.2, 9), [kx, ky] = c8u_kick(t, T.g.map(g => g + 0.05), 14);
  const cx = 960 + 0.45 * (f.x - 960), cy = f.y + 30, z = lerp(1.45, 1.52, V.u);
  c8u_ucam(z, cx, cy, hx + kx, hy + ky); c8u_shaft(t, cy, { storm: true, sx: hx + kx, sy: hy + ky }); c8u_counter(t);
});
VIEW('c8_gulf.gods_look', (t, V) => {                                           // Medium: Poseidon at the shaft's lip leans over the bronze rail; recoils; tests the rail; turns to the footfall
  const T = c8u_T(), [kx, ky] = c8u_kick(t, [T.thud1, T.thud2], 7), [qx, qy] = shake(t - T.recoil, 4), sx = kx + qx, sy = ky + qy;
  const [z, cx, cy] = camKeys(t, [[V.t, 1.32, 1520, C8U_RIM - 40], [T.recoil, 1.36, 1516, C8U_RIM - 44], [T.recoil + 0.5, 1.3, 1560, C8U_RIM - 60], [V.t1, 1.26, 1580, C8U_RIM - 70]]);
  c8u_ucam(z, cx, cy, sx, sy); c8u_shaft(t, cy, { sx, sy, noHelm: true });
  c8u_ucam(z, cx, cy, sx, sy); c8u_lipMurk(t); c8u_poseidon(t, 'look'); c8u_upGust(t);
  c8u_sift(t, T.thud1, 1560, 1960, C8U_RIM - 520); c8u_sift(t, T.thud2, 1500, 2000, C8U_RIM - 520);
});
VIEW('c8_gulf.guards', (t, V) => {                                              // Wide: the three stride in and plant their feet; Poseidon and Gyes nod
  const T = c8u_T(), [kx, ky] = c8u_kick(t, T.plant, 9);
  camPath(t, [[V.t, ...c8u_f(0.92, 960, 600)], [V.t1, ...c8u_f(0.95, 975, 592)]], kx, ky);
  c8u_place(t, 'guards');
});
VIEW('c8_gulf.memory', (t, V) => {                                              // SplitScreen: left the memory, right now (Cottus at the gate, folding his arms); then the right widens
  const T = c8u_T(), open = Math.min(spring((t - V.t) * 1.5), 1.02), shut = ease((t - T.wid0) / (T.wid1 - T.wid0)), divX = clamp(960 * open * (1 - shut), 0, 980);
  const [hx, hy] = handheld(t, 1.2, 3);
  // right: now
  X.save(); screen(); X.beginPath(); X.rect(divX, -10, 1940 - divX, 1100); X.clip();
  camPath(t, [[V.t, ...c8u_f(1.75, 960, 640)], [T.press, ...c8u_f(1.8, 960, 632)], [V.t1, ...c8u_f(1.86, 960, 626)]], (divX + 1920) / 2 - 960 + hx, hy);
  c8u_place(t, 'memory'); X.restore();
  // left: the memory
  if (divX > 2) { const [mx, my] = shake(t - T.press, 12); X.save(); screen(); X.beginPath(); X.rect(-10, -10, divX + 10, 1100); X.clip();
    c8u_ucam(0.84, 880 + 20 * V.u, 545, divX / 2 - 960 + mx, my); c8u_memPlace(t); c8u_memLook(t, 0, divX, V.t); X.restore();
    screen(); X.save(); X.globalAlpha = 0.9; line(divX, -10, divX, 1090, 10, 'rgba(215,228,255,.85)'); line(divX, -10, divX, 1090, 3, '#ffffff'); X.restore(); }
});
VIEW('c8_gulf.keepers', (t, V) => {                                             // Wide: every arm folded; PushIn on Cottus on "keeping"; he looks at us and blinks
  const T = c8u_T(), [hx, hy] = handheld(t, 1.0, 13);
  camPath(t, [[V.t, ...c8u_f(0.96, 960, 590)], [T.push0, ...c8u_f(0.99, 960, 584)], [T.push1, ...c8u_f(2.25, 962, 556)], [V.t1, ...c8u_f(2.32, 962, 552)]], hx, hy);
  c8u_place(t, 'keepers');
});

// ---------- 5. sound (SHOT plan: a sound for what is seen, on its frame) ----------
SHOT('c8_gulf', {
  plan(S) {
    const T = c8u_T();
    sfx(T.glint0, 'metal-tap-pin', 0.22);                                                          // a light runs along the bronze doors
    // "a great gulf": the camera sinks into it
    sfx(T.tip, 'short-wind-swoosh', 0.34); sfx(T.fall + 0.05, 'whoosh-fast', 0.22);               // "Anyone who fell in": it tips over the lip and drops
    sfx(T.clang1, 'steel-clang', 0.26); sfx(T.clang2, 'steel-clang', 0.1);                        // it strikes the wall, then fainter, fading below
    sfx(T.cnt0, 'pop-explainer', 0.26);                                                            // DAYS 1
    { let last = 1; for (let tt = T.roll0; tt < T.roll1; tt += 0.01) { const n = c8u_days(tt); if (Math.floor(n / 40) > Math.floor(last / 40)) sfx(tt, 'wall-clock-tick', 0.2); last = n; } }   // the days rolling
    sfx(T.roll1, 'stamp-thud', 0.38);                                                              // 365
    sfx(T.g[0] - 0.02, 'air-blast', 0.5); sfx(T.g[1] - 0.02, 'air-blast', 0.5);                  // "Storm after storm": two great gusts
    sfx(T.g[2], 'whoosh-air', 0.32); sfx(T.g[3], 'short-wind-swoosh', 0.3);                       // "throw them about": the whirl, the last shove
    sfx(T.recoil + 0.02, 'gasp-male', 0.32); sfx(T.recoil + 0.06, 'robes-rustle', 0.9);           // "dreaded it": Poseidon's sharp breath (on his face), robe pulled in
    sfx(T.recoil + 0.12, 'footstep-stone', 0.3); sfx(T.recoil + 0.34, 'footstep-stone-b', 0.25);  // his step back from the drop
    sfx(T.touch + 0.2, 'footstep-stone-b', 0.14);                                                  // his palm on the stone
    for (const th of [T.thud1, T.thud2]) { sfx(th, 'step-warrior', 0.3); }   // far footfalls: dust sifts from the roots
    C8U_G.forEach((h, k) => { for (let n = 1; n <= 3; n++) { const ts = T.plant[h.i] - n / C8U_RATE; if (ts > T.v_guards) sfx(ts, 'step-warrior', 0.2); } });   // their strides
    T.plant.forEach(p => { sfx(p, 'step-warrior', 0.62); sfx(p + 0.03, 'stamp-thud', 0.3); }); // "stood guard there": each plants his feet (x3)
    sfx(T.v_memory + 0.02, 'spirit-ring', 0.36);                                                   // "Ouranos had once": the memory opens
    sfx(T.press, 'impact-whoosh-deep', 0.3); sfx(T.press + 0.06, 'chains', 0.55);                 // "locked them": the hand presses them down, the chains snap on
    T.cFold.forEach(f => sfx(f + 0.05, 'robes-rustle', 0.55));                                     // Cottus's arms fold, layer by layer
    // "under the earth": the earth takes them
    sfx(T.bFold, 'robes-rustle', 0.7); sfx(T.bFold + 0.3, 'robes-rustle', 0.5);                   // "Now": Briareos and Gyes fold every arm
    sfx(T.cMain + 0.05, 'robes-rustle', 0.6);                                                      // Cottus crosses his last two arms
    sfx(T.look + 0.04, 'vox-hmph', 0.3);                                                           // "keeping others in": Cottus, low and quiet, at us
  },
  amb: [{ name: 'bed-void-drone', gain: 0.22 }, { name: 'wind-blowing', gain: 0.1 }],
});

// ---------- 6. the Hundred-Hander kit: a copy of c7_free's c7f_hh kit (renamed c8uK_) with fold hooks (skip / behind / chest / walkPh), and c7_advice's chains + starry hand as fallbacks ----------
const c8uK_mv = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
function c8uK_glow(x, y, r, col, a) { if (a <= 0.005) return; const g = X.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); }
const C8UK_SK = ['#b09470', '#9a7060', '#8a948a'], C8UK_TU = ['#7a6442', '#6a4232', '#4c5a52'], C8UK_HAIR = '#4a4038';   // cast.js HUNDRED tints: Cottus, Briareos, Gyes
const c8uK_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', clamp(dim)) : c);
// an open hand (c2_hundred's c2hh_handAt when loaded; this copy otherwise): palm, four spread fingers, the thumb out, one dark outline
function c8uK_handCopy(x, y, a, s, col, u, k) {
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
const c8uK_hex = c => { if (c[0] === '#') return c; const m = c.match(/\d+/g).map(Number); return '#' + m.slice(0, 3).map(v => clamp(v, 0, 255).toString(16).padStart(2, '0')).join(''); };   // shade() returns rgb(); the hand and limb shade their colour again
function c8uK_hand(x, y, a, s, col, u, k) { col = c8uK_hex(col); (typeof c2hh_handAt === 'function' ? c2hh_handAt : c8uK_handCopy)(x, y, a, s, col, u, k); }
// a thick bare limb with one outline (shoulder -> elbow -> wrist) and an open hand at its end; returns the wrist
function c8uK_limb(sx, sy, ex, ey, hx, hy, s, sk, k, o = {}) {
  sk = c8uK_hex(sk); const ol = shade(sk, 0.5); X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = ol; X.lineWidth = 32 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  X.strokeStyle = sk; X.lineWidth = 25 * s; X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke(); X.lineWidth = 22 * s; X.beginPath(); X.moveTo(ex, ey); X.lineTo(hx, hy); X.stroke();
  circ(ex, ey, 12.5 * s); X.fillStyle = sk; X.fill();
  if (!o.noHand) c8uK_hand(hx, hy, o.a ?? Math.atan2(hy - ey, hx - ex), s * (o.hs || 1.25), mixHex(sk, '#ffffff', 0.05), o.u ?? 0.6, k);
}
// two-bone arm from a shoulder to a target (bone L each half), elbow bent to the side `bend` (+1 / -1)
function c8uK_ik(sx, sy, tx, ty, L, bend) {
  const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy) || 1; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const m = Math.min(dd, L * 0.98) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / dd, ny = dx / dd;
  return { e: [(sx + tx) / 2 + bend * nx * h, (sy + ty) / 2 + bend * ny * h], h: [tx, ty] };
}
// a face on a head of radius r (main head or one of the crowd): st = { eyes 'open'|'half'|'big'|'closed'|'squint'|'flat', lx, ly (-1..1),
// brow 'worry'|'frown'|'flat'|'up'|'one'|null, mouth 'flat'|'smile'|'grin'|'frown'|'O'|'yell'|'ahh', bright 0..1 (eye shine), blush 0..1 }
function c8uK_face(cx, cy, r, f, st, sk) {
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
      line(ix, iy, ox2, oy2, 0.065 * r, shade(C8UK_HAIR, 0.8)); }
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
function c8uK_hh(t, st) {
  const tt = twos(t), s = st.s, f = st.f, x = st.x, G = st.G, i = st.i, dim = st.dim || 0, tone = c => c8uK_tone(c, dim);
  const sk = tone(C8UK_SK[i]), tu = tone(C8UK_TU[i]), hair = tone(C8UK_HAIR), lg = tone('#3a3a48'), up = st.seat ? 1 : (st.up ?? 1);
  const br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, lean = st.lean || 0, d = [f * Math.sin(lean), -Math.cos(lean)], nf = [f * Math.cos(lean), Math.sin(lean)];
  const H = st.seat ? [x, G - 40 * s] : c8uK_mv([x - f * 22 * s, G - 84 * s], [x, G - 150 * s], up);
  const S = [H[0] + d[0] * 140 * s, H[1] + d[1] * 140 * s + br * 0.5], hw = 62 * s;
  const at = (q, k, n) => [q[0] + d[0] * k + nf[0] * n, q[1] + d[1] * k + nf[1] * n];
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  if (st.glow > 0) c8uK_glow(S[0], S[1] - 90 * s, 420 * s, '255,214,140', 0.55 * st.glow);
  if (!st.seat) { ell(x, G + 4, 110 * s, 13 * s); X.fillStyle = `rgba(0,0,0,${0.24 * (1 - dim * 0.4)})`; X.fill(); }
  // the fan: N rings of arms each side behind the body, each an outlined arm ending in an open hand
  const fan = [], N = 9;
  for (let j = N - 1; j >= 0; j--) for (const k of [-1, 1]) { if (st.skip && st.skip(j, k)) continue;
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
    c8uK_hand(ex, ey, ha, s * 1.4, shade(sk, 0.94), Math.max(u, 0.5), k); fan.push([ex, ey, ha, j, k]);
  }
  // legs: kneel (thigh down to the knee on the floor, shin back along it, sole up) <-> stand (two straight legs); seated: hidden by the table
  if (!st.seat) for (const k of [1, 0]) {
    const ko = k ? -f * 9 * s : 0, so = (k ? -1 : 1) * 24 * s * f, c = k ? shade(lg, 0.8) : lg;
    const Hl = c8uK_mv([H[0] + ko, H[1]], [x + so, G - 150 * s], up); let Kl = c8uK_mv([x + f * 50 * s + ko, G - 13 * s], [x + so * 1.04, G - 75 * s], up), Fl = c8uK_mv([x - f * 92 * s + ko, G - 9 * s], [x + so * 1.08, G], up);
    if (st.walkPh != null) { const ph = st.walkPh + (k ? Math.PI : 0), sw = Math.sin(ph) * 44 * s * f, lift = Math.max(0, Math.cos(ph)) * 22 * s;   // c8_gulf: a heavy stride (st.walkPh = the leg phase; a foot lands where cos turns 0)
      Fl = [Fl[0] + sw, Fl[1] - lift]; Kl = [Kl[0] + sw * 0.5 + f * lift * 0.5, Kl[1] - lift * 0.7]; }
    line(Hl[0], Hl[1], Kl[0], Kl[1], 34 * s, c); line(Kl[0], Kl[1], Fl[0], Fl[1], 31 * s, c);
    ell(Fl[0] + lerp(-f * 12, f * 12, up) * s, Fl[1] + 1 * s, lerp(24, 26, up) * s, lerp(11, 12, up) * s); X.fillStyle = tone(k ? '#222228' : '#2a2a30'); X.fill();
    if (st.moss) { for (let m = 0; m < 3; m++) { ell(Fl[0] - f * (6 + m * 9) * s, Fl[1] - 6 * s + m * 2 * s, 7 * s, 4 * s); X.fillStyle = tone(['#4e6a2e', '#5a7a34', '#3e5a26'][m]); X.fill(); } }
  }
  if (st.behind) st.behind({ S, H, nf, d, s, sk, f, x, G, hw });                 // c8_gulf hook: drawn behind the tunic (upper arms of the folded layers)
  // the tunic: back -> shoulders -> chest -> hips, then the skirt (over the thighs when kneeling, to the knees standing)
  const sb = at(S, 0, -hw), sf = at(S, 0, hw * 0.94), hb = at(H, -4 * s, -hw - 6 * s), hf = at(H, 10 * s, hw + 4 * s), cb = at(c8uK_mv(H, S, 0.5), 0, -hw - 14 * s * (1 - up * 0.6)), ct = at(S, 28 * s, 0);
  const hemF = c8uK_mv([x + f * 16 * s, G - 54 * s], [x + f * 70 * s, G - 66 * s], up), hemB = c8uK_mv([x - f * 52 * s, G - 40 * s], [x - f * 70 * s, G - 66 * s], up);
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
    c8uK_face(qx, qy, r, f * 0.5, cs, sk);
  }
  // the neck and the main head
  { const n0 = at(S, -6 * s, 0); rr(n0[0] - 16 * s, n0[1] - 28 * s, 32 * s, 34 * s, 8 * s); X.fillStyle = sk; X.fill(); }
  const [mhx, mhy] = rot(hx0, hy0);
  circ(mhx, mhy, R); X.fillStyle = sk; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
  X.save(); circ(mhx, mhy, R); X.clip(); X.translate(mhx, mhy); X.rotate(th); X.fillStyle = hair; X.fillRect(-R, -R, 2 * R, R * 0.72); X.restore();
  const mouth = c8uK_face(mhx, mhy, R, f, st.main || {}, sk);
  if (st.chest) st.chest({ S, H, nf, d, s, sk, f, x, G, hw, head: [mhx, mhy], R });   // c8_gulf hook: in front of the tunic, behind the two front arms (the folded forearms)
  // the two front arms (bare), from the shoulders to their targets; resting on the thighs by default
  const hands = [], wrists = [], shs = [], kin = [];
  for (const [side, tgt, ho] of [[-1, st.L, st.Lo || {}], [1, st.R, st.Ro || {}]]) {
    const near = side === f;                                                         // the arm on the side the figure faces is drawn last (in front)
    const sx = S[0] + side * 46 * s, sy = S[1] + 16 * s, L = 150 * s;
    const def = st.seat ? [x + side * 44 * s, H[1] + 22 * s] : c8uK_mv([x + f * (near ? 52 : 14) * s, G - (near ? 70 : 86) * s], [x + side * 78 * s, G - 146 * s], up);   // kneeling: hands on the thighs; standing: hanging at the sides; seated: in the lap behind the table
    const tg = tgt || def, k2 = c8uK_ik(sx, sy, tg[0], tg[1], L, -side * (ho.bend ?? 1));
    shs.push([sx, sy]); hands.push(k2.h); wrists.push(k2.e); kin.push({ sx, sy, k2, side, ho });
  }
  for (const idx of (f > 0 ? [0, 1] : [1, 0])) { const { sx, sy, k2, side, ho } = kin[idx];
    c8uK_limb(sx, sy, k2.e[0], k2.e[1], k2.h[0], k2.h[1], s, shade(sk, idx === (f > 0 ? 1 : 0) ? 1 : 0.92), side, { a: ho.a, u: ho.u, noHand: ho.noHand, hs: ho.hs }); }
  X.restore();
  return { head: [mhx, mhy], R, mouth, hands, wrists, sh: shs, fan, heads: heads.map(h => [h[0], h[1], h[2]]), S, H, nf, d, s, sk };
}
// a chain that reads as a chain (c6_thunder's): face-on rings with a hole and side-on bars, alternating; rust 0..1 browns some links
function c8uK_chain(x1, y1, x2, y2, s = 1, sag = 0, rust = 0) {
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (24 * s))), a = Math.atan2(y2 - y1, x2 - x1);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag, rs = rust > 0 && rnd(i * 7.3 + x1) < rust;
    X.save(); X.translate(cx, cy); X.rotate(a);
    if (i % 2 === 0) { ell(0, 0, 15 * s, 9 * s); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = rs ? '#8a5a3a' : '#8e8c98'; X.stroke(); }
    else { rr(-15 * s, -3.6 * s, 30 * s, 7.2 * s, 3.6 * s); X.fillStyle = rs ? '#7a4a2e' : '#74727e'; X.fill(); X.lineWidth = 2.6 * s; X.strokeStyle = '#18161c'; X.stroke(); }
    X.restore(); }
}
function c8uK_chainPath(pts, s, rust = 0) { for (let k = 0; k + 1 < pts.length; k++) c8uK_chain(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], s, 0, rust); }
function c8uK_cuff(x, y, a, s, open = 0) {                                             // an iron cuff round a wrist (x, y), across the forearm angle a
  X.save(); X.translate(x, y); X.rotate(a);
  for (const k of open > 0 ? [-1, 1] : [0]) { X.save(); if (k) { X.translate(0, k * 10 * s * open); X.rotate(k * 0.7 * open); }
    rr(-10 * s, (k > 0 ? 0 : -19) * s, 20 * s, (k ? 19 : 38) * s, 5 * s); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#18161c'; X.stroke(); X.restore(); }
  circ(0, -11 * s, 2.6 * s); circ(0, 11 * s, 2.6 * s); X.fillStyle = '#9a98a4'; X.fill(); X.restore();
}
function c8uK_ring(x, y, s = 1) {                                                       // an iron ring stapled into the floor
  ell(x, y + 6 * s, 40 * s, 11 * s); X.fillStyle = '#2a2224'; X.fill(); rr(x - 22 * s, y - 2 * s, 44 * s, 12 * s, 4 * s); X.fillStyle = '#3e3a44'; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#141216'; X.stroke();
  X.beginPath(); X.arc(x, y - 2 * s, 13 * s, Math.PI, 0); X.lineWidth = 9 * s; X.strokeStyle = '#18161c'; X.stroke(); X.lineWidth = 5 * s; X.strokeStyle = '#8e8c98'; X.stroke();
}

function c8uK_chainsOn(g, i, x, G, s, o = {}) {
  const k = s / 1.5, pop = o.pop ?? 1, pp = Math.min(spring(pop * 0.9), 1.15), sag = 14 * k * (1 - (o.taut || 0)), cuffR = [x + 122 * s, G + 16 * k], chestR = [x + 84 * s, G + 40 * k];
  c8uK_ring(cuffR[0], cuffR[1], k);
  if (pop > 0.02) g.hands.forEach((h, n) => { const w = g.wrists[n], a = Math.atan2(h[1] - w[1], h[0] - w[0]) + Math.PI / 2, cx = lerp(w[0], h[0], 0.72), cy = lerp(w[1], h[1], 0.72);
    X.save(); X.translate(cx, cy); X.scale(pp, pp); c8uK_cuff(0, 0, a, s * 0.8); X.restore();
    c8uK_chain(lerp(cuffR[0], cx, pop), lerp(cuffR[1], cy + 6 * k, pop), cuffR[0] + (n ? 8 : -8) * k, cuffR[1] - 8 * k, 0.9 * k, sag, 0.35); });
  const S = g.S, H = g.H, nf = g.nf, dd = g.d, at = (q, a, b) => [q[0] + dd[0] * a + nf[0] * b, q[1] + dd[1] * a + nf[1] * b], hw = 62 * s, mv = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
  const b1 = [at(S, -14 * s, -hw * 0.9), at(mv(S, H, 0.45), 0, hw * 1.02), at(H, 30 * s, hw * 0.9)], b2 = [at(S, -30 * s, hw * 0.95), at(mv(S, H, 0.55), 0, -hw * 0.6), at(H, 26 * s, -hw)];
  if (pop <= 0.02) return;
  const lock = b1[1], u = easeOut(clamp(pop)), wrap = p => mv(lock, p, u);
  c8uK_chainPath(b1.map(wrap), 0.95 * k, 0.3); c8uK_chainPath(b2.map(wrap), 0.95 * k, 0.3);
  X.save(); X.translate(lock[0], lock[1]); X.scale(pp * k, pp * k); rr(-12, -14, 24, 28, 5); X.fillStyle = '#4e4a56'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#18161c'; X.stroke(); X.restore();
  if (i === 0) { const tail = [x + 120 * s / 1.5, G]; c8uK_chain(lock[0], lock[1] + 12 * k, lerp(lock[0], tail[0], pop), lerp(lock[1], tail[1], pop), 0.95 * k, 30 * k * (1 - (o.taut || 0)), 0.3);
    if (pop > 0.9) { c8uK_chain(tail[0], tail[1], chestR[0], chestR[1] - 6 * k, 0.95 * k, 8 * k, 0.3); c8uK_ring(chestR[0], chestR[1], 0.9 * k); } }
}
// the faces: c7_free's sad start (heads hanging, eyes half and shut) and this scene's acting
function c8uK_handArm(t, x, y, s, press) {                         // the hand of stars with its forearm reaching down out of the sky (as c8_gulf), no scar
  X.save(); X.beginPath(); X.rect(x - 200 * s, y - 4000, 400 * s, 4000); X.roundRect(x - 70 * s, y - 330 * s, 140 * s, 260 * s, 60 * s); X.clip('evenodd');
  X.fillStyle = 'rgba(80,100,180,.55)'; X.fillRect(x - 70 * s, y - 4000, 140 * s, 4000 - 330 * s + 120 * s);
  const tt = twos(t); for (let i = 0; i < 26; i++) { circ(x + (rnd(i * 1.7) - 0.5) * 120 * s, y - 330 * s - rnd(i * 2.3) * 1400, (2 + 2 * rnd(i * 5)) * s); X.fillStyle = `rgba(255,250,225,${0.5 + 0.5 * Math.abs(Math.sin(tt * 1.6 + i))})`; X.fill(); }
  X.restore(); SKY_HAND(t, x, y, s, { press });
}
