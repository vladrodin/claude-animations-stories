// a1_unit7: Heathrow and the night of the robbery at Unit 7 (shots heathrow, quiet_sat, estate, guards_arrive, burst_in, petrol, hood,
// forgot, vault_open, the_gold, loading, xmas, van_road, no_gold, security, dawn). Every top-level name has the u7_ prefix.
// Unit 7 geography: guard room screen LEFT -> vault -> loading bay screen RIGHT; robbers always move left to right.
// Sets: u7_guardRoom (door far left, CCTV monitors left wall, clock + calendar centre, coat hooks, kettle counter right),
//       setVault / vaultDoor from a0_open.js, u7_bay (vault ring at the left edge, roller door RIGHT onto the wet night).
// ---------------------------------------------------------------- people
const u7_GUARD = { col: '#22305a', badge: '#c9a24a', tie: '#141a2c', hair: 'cap' };
const u7_BLACK = { hair: 'short', hairCol: '#2a1d14', eyes: 'worry' };       // Anthony Black: the one guard without a cap
const u7_COLS = ['#2c3f63', '#3a4a3a', '#4a3a52', '#2c3f63', '#55402e', '#34495e'];
function u7_guard(o) { person(Object.assign({}, u7_GUARD, o)); }
function u7_black(o) { u7_guard(Object.assign({}, u7_BLACK, o)); }
function u7_head(x, y, s, o = {}, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); head(o, 0, o.face || 1); X.restore(); }
// a guard lying on his side on the floor (cheek on the lino): feet at x, body to the left (f=1) or right (f=-1); lift raises the head
function u7_lying(x, floorY, s, o = {}, lift = 0) {
  const f = o.face || 1; X.save(); shadowAt(x - 130 * s * f, floorY + 4, 300 * s, 0.35); X.translate(x, floorY - 34 * s); X.rotate(lift * 0.22 * f);
  person(Object.assign({}, u7_GUARD, o, { x: 0, y: 0, s, pose: 'lie' }));
  // rope round the ankles and wrists
  for (const dx of [-14, -112]) { rr(dx * s * f - 10 * s, -18 * s, 20 * s, 36 * s, 4); fs('#b08a52', 2); }
  X.restore();
}
// head + torso close-up: body centred under a head at (x,y); arms(sh) draws arms in local units (shoulder y = sh)
function u7_bust(x, y, s, o = {}, arms) {
  X.save(); X.translate(x, y); X.scale(s, s); const f = o.face || 1;
  rr(-46, 52, 92, 140, 30); fs(o.col || u7_GUARD.col);
  if (o.collar !== false) { X.save(); X.translate(0, 56); X.rotate(o.collarTug || 0); poly([[-24, -4], [0, 22], [24, -4], [12, -8], [0, 8], [-12, -8]]); fs('#e9edf2', 2.5); X.restore(); }
  if (o.tie !== false) { poly([[-5, 64], [5, 64], [8, 110], [0, 120], [-8, 110]]); fs(o.tie || '#141a2c', 2); }
  if (o.badge !== false) { rr(16 * f - 9, 84, 18, 15, 3); fs('#c9a24a', 2); }
  if (arms) arms(70);
  head(Object.assign({}, o), 0, f); X.restore();
}
function u7_sleeve(x1, y1, x2, y2, col = '#22305a') { line(x1, y1, x2, y2, 20, INK); line(x1, y1, x2, y2, 15, col); }
// ---------------------------------------------------------------- props
function u7_kettle(x, y, s = 1, t = 0, steam = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.arc(-34, -36, 18, Math.PI * 0.5, Math.PI * 1.5); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();
  rr(-34, -70, 68, 70, 16); fs('#d8dde3'); rr(-20, -82, 40, 14, 6); fs('#3a3f48');
  poly([[30, -50], [58, -68], [62, -60], [30, -34]]); fs('#d8dde3'); circ(16, -16, 4); fs('#e5562e', 0); X.restore();
  if (steam > 0) for (let i = 0; i < 6; i++) { const u = (t * 0.7 + i / 6) % 1; circ(x + 60 * s + Math.sin(t * 2 + i) * 10 * s + u * 20 * s, y - 70 * s - u * 120 * s, (5 + u * 14) * s); X.fillStyle = `rgba(230,235,240,${0.4 * (1 - u) * steam})`; X.fill(); }
}
function u7_box(x, y, s = 1, glint = 0) {   // a small grey bullion box, bottom-centre at x,y
  X.save(); X.translate(x, y); X.scale(s, s); rr(-40, -44, 80, 44, 5); fs('#7b828c'); rr(-44, -52, 88, 12, 4); fs('#8d949e'); rr(-10, -26, 20, 8, 3); fs('#5c626b', 2);
  if (glint) { X.fillStyle = `rgba(255,200,80,${0.6 * glint})`; X.fillRect(-36, -42, 72, 4); } X.restore();
}
function u7_sack(x, y, s = 1, rot = 0) {   // a cash bag, bottom-centre at x,y
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.beginPath(); X.moveTo(-34, 0); X.quadraticCurveTo(-44, -50, -14, -62); X.lineTo(14, -62); X.quadraticCurveTo(44, -50, 34, 0); X.closePath(); fs('#c9b27a');
  line(-16, -64, 16, -64, 6, '#6b5a3a'); poly([[-10, -64], [-20, -82], [0, -70], [20, -82], [10, -64]]); fs('#c9b27a', 2.5); bigText(0, -28, '£', 26, '#5a4a2a'); X.restore();
}
function u7_dial(cx, cy, r, ang, o = {}) {   // the vault's combination dial: steel plate, numbered ring (turns with ang), red index at the top
  circ(cx, cy, r * 1.45); fs('#6d737d', 4); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(cx + Math.cos(a) * r * 1.3, cy + Math.sin(a) * r * 1.3, r * 0.05); fs('#565b64', 2); }
  circ(cx, cy, r * 1.08); fs('#2a2e36', 3);
  X.save(); X.translate(cx, cy); X.rotate(ang);
  if (o.split) {   // the two halves of the code light up and drift apart
    for (const k of [-1, 1]) { X.save(); X.translate(k * o.split * r * 0.18, 0); X.beginPath(); X.arc(0, 0, r, k < 0 ? Math.PI / 2 : -Math.PI / 2, k < 0 ? Math.PI * 1.5 : Math.PI / 2); X.closePath(); fs(k < 0 ? '#9fd6d0' : '#f2c14e', 3); X.restore(); }
  } else { circ(0, 0, r); fs('#c9ccd2', 3); }
  for (let i = 0; i < 50; i++) { const a = i * Math.PI * 2 / 50 - Math.PI / 2, L = i % 5 ? 0.1 : 0.2; line(Math.cos(a) * r * 0.97, Math.sin(a) * r * 0.97, Math.cos(a) * r * (0.97 - L), Math.sin(a) * r * (0.97 - L), i % 5 ? 2 : 3.5); }
  for (let i = 0; i < 10; i++) { const a = i * Math.PI * 2 / 10 - Math.PI / 2; X.save(); X.translate(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62); X.rotate(a + Math.PI / 2); bigText(0, 0, String(i * 10), r * 0.17, '#1b1c26'); X.restore(); }
  circ(0, 0, r * 0.32); fs('#8d939d', 3); rr(-r * 0.06, -r * 0.3, r * 0.12, r * 0.6, 4); fs('#6d737d', 2); X.restore();
  poly([[cx - r * 0.07, cy - r * 1.2], [cx + r * 0.07, cy - r * 1.2], [cx, cy - r * 1.04]]); fs('#d0392b', 2.5);
}
function u7_torch(x, y, r, a = 0.35) { glow(x, y, r, 'rgba(255,240,200,A)', a); }
function u7_jerrycan(x, y, s = 1, rot = 0) {   // red petrol can, bottom-centre at x,y
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-70, -180, 140, 180, 12); fs('#b8332a'); line(-50, -150, 50, -30, 6, 'rgba(0,0,0,.25)'); line(50, -150, -50, -30, 6, 'rgba(0,0,0,.25)');
  rr(-60, -214, 80, 34, 10); fs('#8e2a22'); rr(-40, -206, 40, 18, 8); fs('#2a1a14', 2); poly([[30, -180], [58, -222], [74, -214], [50, -176]]); fs('#8e2a22'); X.restore();
}
function u7_matchbox(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-120, -70, 240, 140, 8); fs('#e7d9b0'); rr(-120, -70, 240, 26, 8); fs('#7a3a22'); rr(-120, 44, 240, 26, 8); fs('#7a3a22');
  rr(-90, -36, 180, 72, 6); fs('#c0392b', 2.5); bigText(0, -6, 'SAFETY', 26, '#f4efe2'); bigText(0, 22, 'MATCHES', 22, '#f4efe2'); X.restore();
}
function u7_gloveThumb(x, y, s = 1, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-30, 0, 60, 260, 24); fs('#2c3f63'); ell(0, -10, 40, 52); fs('#5b4636'); ell(-34, -30, 16, 30, 0.5); fs('#5b4636'); X.restore(); }
function u7_unionFlag(x, y, s = 1) {   // a small Union flag on a stick
  X.save(); X.translate(x, y); X.scale(s, s); line(0, 0, 0, -90, 4); X.save(); rr(0, -90, 72, 46, 2); fs('#24366b', 2.5); X.clip();
  line(0, -90, 72, -44, 10, '#fff'); line(72, -90, 0, -44, 10, '#fff'); line(0, -90, 72, -44, 4, '#c8202e'); line(72, -90, 0, -44, 4, '#c8202e');
  line(36, -90, 36, -44, 14, '#fff'); line(0, -67, 72, -67, 14, '#fff'); line(36, -90, 36, -44, 8, '#c8202e'); line(0, -67, 72, -67, 8, '#c8202e'); X.restore(); rr(0, -90, 72, 46, 2); fs(null, 2.5); X.restore();
}
function u7_starsFlag(x, y, s = 1) {   // a small stars-and-stripes on a stick
  X.save(); X.translate(x, y); X.scale(s, s); line(0, 0, 0, -90, 4); X.save(); rr(0, -90, 72, 46, 2); fs('#fff', 0); X.clip();
  for (let i = 0; i < 7; i++) { X.fillStyle = i % 2 ? '#fff' : '#c8202e'; X.fillRect(0, -90 + i * 6.6, 72, 6.6); } X.fillStyle = '#24366b'; X.fillRect(0, -90, 30, 26);
  for (let i = 0; i < 6; i++) { circ(6 + (i % 3) * 9, -84 + Math.floor(i / 3) * 10, 1.6); fs('#fff', 0); } X.restore(); rr(0, -90, 72, 46, 2); fs(null, 2.5); X.restore();
}
function u7_padlock(x, y, s = 1, u = 1) {
  if (u <= 0) return; const k = ease(u) * (1 + 0.2 * Math.sin(Math.PI * clamp(u))); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  X.beginPath(); X.arc(0, -18, 13, Math.PI, 0); X.lineWidth = 6; X.strokeStyle = INK; X.stroke(); X.lineWidth = 3; X.strokeStyle = '#c9ccd2'; X.stroke();
  rr(-18, -20, 36, 30, 5); fs('#f2c14e', 2.5); circ(0, -6, 4); fs(INK, 0); X.restore();
}
function u7_camera(x, y, s = 1, pan = 0, t = 0) {   // CCTV camera on a bracket
  X.save(); X.translate(x, y); X.scale(s, s); line(0, 0, 0, 40, 6); X.rotate(pan); rr(-70, -26, 100, 40, 8); fs('#d8dde3'); rr(-86, -22, 18, 32, 4); fs('#3a3f48'); circ(-90, -6, 9); fs('#111', 2);
  if (Math.sin(t * 4) > 0) { circ(16, -14, 4); fs('#ff3b30', 0); glow(16, -14, 18, 'rgba(255,60,50,A)', 0.8); } X.restore();
}
function u7_after(c, word, m = 0.5) { return c.start >= c.w(word) - m; }   // is this cut the visit that lands on word?
function u7_shake(c, at, amt = 14, dur = 0.35) { const d = c.t - at; if (d < 0 || d > dur) return; const k = (1 - d / dur) * amt; X.translate(Math.sin(c.t * 91) * k, Math.cos(c.t * 77) * k); }
// ---------------------------------------------------------------- sets
// guard room. o.clock = [h, m]; o.doorOpen 0..1; o.cal = [top, big]
function u7_guardRoom(t, o = {}) {
  room(500, '#26384a', '#3d4440');
  for (let i = -6; i < 20; i++) line(i * 90, 500, i * 140 - 280, 720, 2, 'rgba(0,0,0,.16)'); line(-200, 590, W + 200, 590, 2, 'rgba(0,0,0,.14)'); line(-200, 670, W + 200, 670, 2, 'rgba(0,0,0,.14)');
  X.fillStyle = '#1d2a36'; X.fillRect(-200, 476, W + 400, 26);
  stripLight(520, 30, 320, t, 1); stripLight(1000, 30, 220, t + 3, 0);
  // the door, far left (the robbers come in through it)
  const op = o.doorOpen || 0; rr(32, 222, 166, 280, 3); fs('#141922');
  if (op < 0.05) { door(40, 230, 150, 270, '#4a5a6a'); rr(75, 260, 80, 60, 3); fs('#7e93a6', 2.5); }
  else { const w = lerp(150, 26, op); X.beginPath(); X.moveTo(40, 230); X.lineTo(40 - (150 - w) * 0.25, 210); X.lineTo(40 - (150 - w) * 0.25, 520); X.lineTo(40, 500); X.closePath(); fs('#4a5a6a'); glow(115, 360, 160, 'rgba(160,190,220,A)', 0.18 * op); }
  // CCTV monitors on the left wall
  rr(220, 150, 320, 200, 6); fs('#1b222c');
  for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) {
    const x = 236 + k * 102, y = 166 + r * 92, fl = 0.75 + 0.25 * Math.sin(t * 9 + k * 2 + r * 5) * Math.sin(t * 3.1 + k);
    rr(x, y, 90, 74, 6); fs(`rgb(${Math.round(70 * fl)},${Math.round(150 * fl)},${Math.round(140 * fl)})`, 3);
    rr(x + 14 + k * 8, y + 34 - r * 6, 34, 26, 2); fs('rgba(20,50,50,.45)', 0); for (let s = 0; s < 5; s++) line(x + 6, y + 10 + s * 13, x + 84, y + 10 + s * 13, 1.5, 'rgba(0,0,0,.2)');
  }
  glow(380, 250, 280, 'rgba(90,200,190,A)', 0.16);
  rr(206, 410, 348, 22, 3); fs('#5a4636'); line(226, 432, 226, 500, 6); line(534, 432, 534, 500, 6); phone(500, 400, 0.5);
  // clock and calendar, centre
  const [h, m] = o.clock || [6, 22]; clock(680, 150, 44, h, m);
  const [ct, cb] = o.cal || ['NOV', '26']; calendar(800, 250, 0.95, ct, cb); line(800, 190, 800, 182, 3);
  // coat hooks with coats
  rr(880, 236, 150, 10, 3); fs('#5a4636', 2); for (let i = 0; i < 3; i++) { circ(900 + i * 55, 250, 5); fs('#c9a24a', 2); if (i < (o.coats ?? 2)) { rr(882 + i * 55, 250, 38, 120, 12); fs(['#4a3a2e', '#3a4a5a', '#5a4a3a'][i]); } }
  // counter with the kettle and mugs, right
  rr(1046, 400, 260, 100, 3); fs('#4a5a5a'); line(1150, 410, 1150, 498, 2); circ(1135, 450, 4); fs('#c9a24a', 2); circ(1165, 450, 4); fs('#c9a24a', 2);
  rr(1036, 390, 280, 14, 3); fs('#6a5a48'); if (o.kettle !== false) u7_kettle(1110, 390, 0.8, t, o.steam ?? 1); mug(1196, 390, 0.6); mug(1236, 390, 0.6);
}
// loading bay. o.door 0 = roller door up .. 1 = down; o.outside() draws in the opening (van leaving etc.)
function u7_bay(t, o = {}) {
  X.save(); rr(760, 130, 480, 372, 0); X.clip(); nightSky('#0d1424', '#24304a'); X.fillStyle = '#151b27'; X.fillRect(700, 440, 600, 80);
  for (let i = 0; i < 8; i++) { circ(790 + i * 62, 446, 2.5); fs('#e9d9a0', 0); } streetLamp(1200, 470, t, undefined, 240); if (o.outside) o.outside(); rain(t, 140, 0.3); X.restore();
  X.fillStyle = '#2e3644'; X.fillRect(-200, -200, 960, 700); X.fillRect(760, -200, 480, 330); X.fillRect(1240, -200, 240, 700);
  for (let i = -2; i < 8; i++) line(i * 110, -200, i * 110, 500, 2, 'rgba(0,0,0,.14)');
  X.fillStyle = '#22262e'; X.fillRect(-200, 500, W + 400, 400); X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(-200, 500, W + 400, 6);
  for (let i = 0; i < 12; i++) { poly([[760 + i * 42, 500], [782 + i * 42, 500], [770 + i * 42, 512], [748 + i * 42, 512]]); fs('#e0b030', 0); }
  // the roller door: drum, guides and the curtain coming down
  const d = clamp(o.door || 0), bottom = 130 + d * 372;
  for (let y = 130; y < bottom; y += 18) { rr(760, y, 480, 18, 1); fs('#59616f', 2); }
  rr(744, 104, 512, 30, 8); fs('#3c4350'); rr(748, 130, 14, 372, 2); fs('#3c4350', 2); rr(1238, 130, 14, 372, 2); fs('#3c4350', 2);
  // the vault's steel ring at the left edge (the vault is screen LEFT of the bay)
  circ(-40, 300, 200); fs('#3d4350'); circ(-40, 300, 160); fs('#0d0f15', 0); glow(-20, 300, 220, 'rgba(255,190,80,A)', 0.12);
  stripLight(260, 30, 260, t, 0); stripLight(560, 30, 200, t + 1.3, 1);
  // a pallet and a trolley on the floor
  rr(560, 456, 120, 44, 4); fs('#7a5a3a'); line(560, 478, 680, 478, 3);
}
function u7_estateLater(t) { setUnit7Ext(t, { later: true }); }
// Heathrow apron from high up. o.van = x of the armoured van (or null), o.escort adds a car behind it
function u7_apron(c, o = {}) {
  const t = c.t, g = X.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, '#0f1a30'); g.addColorStop(0.7, '#3a3a58'); g.addColorStop(1, '#b0694a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, 460);
  for (let i = 0; i < 5; i++) { X.beginPath(); X.moveTo(i * 300 - 60, 254); X.quadraticCurveTo(i * 300 + 70, 120, i * 300 + 200, 254); X.closePath(); fs('#1a2234', 2); }
  rr(980, 70, 30, 180, 2); fs('#2a3142'); rr(950, 40, 90, 40, 8); fs('#3a4a5a'); for (let i = 0; i < 4; i++) { rr(958 + i * 20, 50, 14, 20, 2); fs('#e8c770', 0); }
  for (let i = 0; i < 4; i++) { rr(60 + i * 230, 190, 200, 64, 3); fs('#2c3546'); for (let k = 0; k < 6; k++) { rr(70 + i * 230 + k * 32, 230, 22, 24, 2); fs(k % 3 ? '#4a5568' : '#e8c770', 0); } }
  X.fillStyle = '#3a4652'; X.fillRect(-200, 254, W + 400, 700); for (let i = 0; i < 9; i++) line(i * 170 - 100, 254, i * 260 - 500, 720, 2, 'rgba(0,0,0,.12)');
  X.save(); X.setLineDash([22, 18]); X.lineDashOffset = -t * 20; line(-100, 470, 1400, 420, 5, '#e0b030'); line(-100, 640, 1400, 600, 4, '#e0b030'); X.restore();
  for (let i = 0; i < 4; i++) { if (i === 1) continue; shadowAt(200 + i * 300, 392, 340, 0.3); plane(200 + i * 300, 350, 1.05, -1, t + i); }
  plane(lerp(1500, -300, ((t * 0.035) % 1)), 350, 1.05, -1, t);   // one jet taxiing out
  for (let i = 0; i < 3; i++) { const x = ((t * 60 + i * 400) % 1600) - 200; rr(x, 548 - i * 20, 50, 22, 4); fs('#d8a23a', 2); rr(x + 50, 552 - i * 20, 70, 16, 3); fs('#7d848f', 2); }
  for (let i = 0; i < 3; i++) person({ x: 320 + i * 280, y: 470 - i * 6, s: 0.2, pose: 'wave', col: '#e86a2a', hair: 'cap', t: t + i });
  if (o.van != null) { if (o.escort) { car(o.van + 230, 560, 0.75, 1, '#e9edf2'); glow(o.van + 225, 486, 30, Math.sin(t * 9) > 0 ? 'rgba(80,140,255,A)' : 'rgba(255,255,255,A)', 0.9); } shadowAt(o.van, 566, 230); van(o.van, 560, 0.75, 1, { col: '#3b4a5e' }); glow(o.van + 110, 510, 50, 'rgba(255,240,200,A)', 0.5); }
  streetLamp(60, 720, t, undefined, 300); streetLamp(1260, 720, t + 2, undefined, 300);
}
// the BRINK'S-MAT sign over the warehouse door, close up
function u7_sign(c, o = {}) {
  room(720, '#3a4252', '#151b27', false); for (let i = 0; i < 14; i++) line(i * 100 - 40, -200, i * 100 - 40, 720, 6, 'rgba(0,0,0,.18)');
  for (let i = 0; i < 9; i++) { rr(250, 470 + i * 34, 780, 30, 2); fs('#59616f', 2); }
  rr(240, 450, 800, 24, 4); fs('#2f3644');
  rr(230, 170, 820, 200, 10); fs('#1f3a6b', 5); rr(250, 190, 780, 160, 6); fs(null, 2); bigText(640, 270, "BRINK'S-MAT", 110, '#e9edf2', 'center', 'Anton');
  const lx = 1110, ly = 110; line(lx + 80, -200, lx + 80, ly, 6); rr(lx - 40, ly - 10, 140, 26, 8); fs('#f0a040', 3);
  const buzz = 0.85 + 0.15 * Math.sin(c.t * 50) * (Math.sin(c.t * 3) > 0.6 ? 1 : 0); glow(lx + 30, ly + 20, 700, 'rgba(255,150,40,A)', 0.45 * buzz);
  if (o.rain) rain(c.t, 200, 0.35);
  for (let i = 0; i < 3; i++) { const u = (c.t * 0.9 + i * 0.33) % 1; circ(330 + i * 300, 372 + u * 330, 5); fs('rgba(190,205,230,.7)', 0); }
}
// a low shot: the wet tarmac as a mirror; scene() is drawn upright above the waterline and flipped below it
function u7_puddle(scene, wl = 530) {
  X.save(); X.beginPath(); X.rect(-200, -200, W + 400, wl + 200); X.clip(); scene(); X.restore();
  X.save(); X.beginPath(); X.rect(-200, wl, W + 400, 600); X.clip(); X.translate(0, 2 * wl); X.scale(1, -1); scene(); X.restore();
  X.fillStyle = 'rgba(8,12,22,.5)'; X.fillRect(-200, wl, W + 400, 600); line(-200, wl, W + 200, wl, 4, 'rgba(0,0,0,.6)');
}
function u7_ripples(t, wl = 530) { for (let i = 0; i < 9; i++) { const u = (t * 0.8 + rnd(i) ) % 1, x = rnd(i + 3) * W, y = wl + 30 + rnd(i + 7) * 160; ell(x, y, 10 + u * 70, 3 + u * 12); X.lineWidth = 2; X.strokeStyle = `rgba(200,215,235,${0.4 * (1 - u)})`; X.stroke(); } }
// a jet climbing over the warehouse roof (low angle)
function u7_jetOverRoof(c, dawn) {
  if (dawn) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b3656'); g.addColorStop(1, '#c97b5a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400); } else nightSky('#0b1120', '#24304a', 30);
  const u = clamp((c.tc + 0.2) / (c.dur + 0.6)); X.save(); X.translate(lerp(-200, 1450, u), lerp(560, 120, u)); X.rotate(-0.24); plane(0, 0, 2.6, 1, c.t);
  for (const k of [-60, 40]) { line(k, 40, k, 90, 6); wheel(k, 96, 12); } X.restore();
  poly([[-200, 720], [-200, 560], [640, 470], [1480, 560], [1480, 720]]); fs('#2f3644', 4); rr(330, 600, 620, 90, 6); fs('#1f3a6b', 4); bigText(640, 648, "BRINK'S-MAT", 60, '#e9edf2', 'center', 'Anton');
  glow(1100, 600, 300, 'rgba(255,150,40,A)', 0.3); rain(c.t, 120, 0.25);
}

// ================================================================ heathrow
def('heathrow:heathrow_high', c => {
  u7_apron(c, { van: lerp(140, 520, c.u) });
  tag(250, 110, 'HEATHROW, 1983', c.since('heathrow') / 0.35, 30);
}, { push: [1.0, 1.12], focus: [420, 520] });
def('heathrow:heathrow_low', c => {
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f1a30'); g.addColorStop(0.8, '#4a3a58'); g.addColorStop(1, '#b0694a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 40; i++) { circ(rnd(i) * W, rnd(i + 9) * 300, 1.3); fs('rgba(255,255,255,.6)', 0); }
  const x = lerp(-500, 1700, clamp((c.tc + 0.4) / 3.6)); X.save(); X.translate(x, 250); plane(0, 0, 4.2, 1, c.t); for (const k of [-180, 60]) { line(k, 90, k, 160, 10); wheel(k, 170, 26); } X.restore();
  glow(x - 600, 260, 260, 'rgba(255,255,255,A)', 0.12);
  for (let i = 0; i < 5; i++) { rr(i * 280 - 40, 560 - (i % 2) * 30, 270, 200, 3); fs('#1a2132'); poly([[i * 280 - 40, 560 - (i % 2) * 30], [i * 280 + 95, 520 - (i % 2) * 30], [i * 280 + 230, 560 - (i % 2) * 30]]); fs('#1a2132'); for (let k = 0; k < 4; k++) { rr(i * 280 + k * 60, 610, 34, 24, 2); fs(k % 2 ? '#e8c770' : '#2c3546', 0); } }
  for (let i = 0; i < 4; i++) person({ x: 200 + i * 260, y: 720, s: 0.42, pose: 'handsUp', col: '#e86a2a', hair: 'cap', eyes: 'shut', t: c.t + i });
  tag(400, 110, 'ONE OF THE BUSIEST AIRPORTS IN THE WORLD', c.since('busiest') / 0.35, 26);
  tag(950, 520, '...NOT JUST FOR PEOPLE', c.since('people') / 0.35, 24);
}, { push: [1.0, 1.06], focus: [640, 300] });
def('heathrow:van_cu', c => {
  room(470, '#2c3546', '#3a4652', false); for (let i = 0; i < 6; i++) { rr(-20 + i * 230, 60, 200, 300, 3); fs('#26303f'); } stripLight(640, 30, 600, c.t, 0);
  if (c.start < c.w('somebody') - 0.3) {   // crates going into the back of an armoured van, one label after another
    const vx = 840; rr(vx - 230, 170, 460, 400, 14); fs('#3b4a5e', 4); rr(vx - 200, 200, 400, 330, 6); fs('#11151d');
    X.beginPath(); X.moveTo(vx - 230, 175); X.lineTo(vx - 330, 140); X.lineTo(vx - 330, 600); X.lineTo(vx - 230, 565); X.closePath(); fs('#4a5a70');
    X.beginPath(); X.moveTo(vx + 230, 175); X.lineTo(vx + 330, 140); X.lineTo(vx + 330, 600); X.lineTo(vx + 230, 565); X.closePath(); fs('#4a5a70');
    wheel(vx - 150, 600, 40); wheel(vx + 150, 600, 40); rr(vx - 250, 560, 500, 40, 6); fs('#2a3242');
    const labels = [['£', '#7fae6e', 'cash'], ['◆', '#9fd6d0', 'diamonds'], ['Au', '#f2c14e', 'precious']];
    labels.forEach(([lab, col, wd], i) => {
      const u = clamp(c.since(wd) / 0.8), x = lerp(240, vx - 120 + i * 120, ease(u)), y = lerp(560, 500, ease(u)) - Math.sin(u * Math.PI) * 60;
      if (c.since(wd) < -0.2) { rr(120 + i * 40, 640 - i * 6, 110, 80, 6); return; }
      rr(x - 55, y - 80, 110, 80, 6); fs('#8a6a44'); line(x - 55, y - 40, x + 55, y - 40, 2, 'rgba(0,0,0,.3)');
      X.save(); X.translate(x, y - 40); X.rotate(Math.PI / 4); rr(-20, -20, 40, 40, 4); fs(col, 2.5); X.restore(); bigText(x, y - 40, lab, 20, '#1b1c26');
    });
    u7_guard({ x: 200, y: 690, s: 0.95, pose: 'point', face: 1, t: c.t });
    tag(300, 110, 'CASH', c.since('cash') / 0.35, 28); tag(520, 110, 'DIAMONDS', c.since('diamonds') / 0.35, 28); tag(780, 110, 'PRECIOUS METALS', c.since('precious') / 0.35, 28);
  } else {   // close: a guard's mitten hand swings the lock bar and turns the key
    rr(100, 0, 1080, 720, 0); fs('#3b4a5e', 0); line(640, -10, 640, 730, 10); for (let i = 0; i < 8; i++) { circ(150, 60 + i * 90, 6); fs('#2a3242', 2); circ(1130, 60 + i * 90, 6); fs('#2a3242', 2); }
    const sw = ease(c.tc / 0.7); X.save(); X.translate(640, 360); X.rotate(lerp(-1.2, 0, sw)); rr(-20, -280, 40, 560, 10); fs('#9aa0aa', 3); X.restore();
    rr(600, 400, 80, 100, 10); fs('#c9a24a', 3); circ(640, 440, 12); fs('#1b1c26', 0); rr(636, 440, 8, 30, 2); fs('#1b1c26', 0);
    const turn = ease((c.tc - 0.8) / 0.5) * 1.3; X.save(); X.translate(640, 450); X.rotate(turn); rr(-6, -60, 12, 60, 3); fs('#d8dde3', 2); circ(0, -76, 20); fs('#d8dde3', 2.5); X.restore();
    glovedHand(640 + Math.sin(turn) * 70, 450 - Math.cos(turn) * 70, 1.1, Math.PI * 0.75 + turn, SKIN, '#22305a');
    tag(640, 130, 'SOMEBODY HAD TO GUARD THEM', c.since('somebody') / 0.35, 30);
  }
}, { push: c => c.start < c.w('somebody') - 0.3 ? [1.0, 1.05] : [1.05, 1.12], focus: [640, 420] });
def('heathrow:unit7_sign', c => {
  u7_sign(c, { rain: true }); tag(640, 90, 'ONE OF THE FIRMS', c.since('firms') / 0.35, 28);
}, { push: [1.0, 1.08], focus: [640, 270] });
def('heathrow:desk_top', c => {   // two invented badges slide together and shake hands; the British one gets a Union flag
  deskTop('#2f5a45', c.t); const st = c.w('joint') - 0.3, u = ease((c.t - st) / 1.0), lx = lerp(-160, 470, u), rx = lerp(1440, 810, u);
  const shake = c.t > st + 1.0 ? Math.sin(c.t * 14) * 10 : 0;
  line(lx + 110, 380, 620, 380 + shake, 6); line(rx - 110, 380, 660, 380 + shake, 6); mitten(624, 380 + shake, SKIN); mitten(656, 380 + shake, SKIN);
  circ(lx, 360, 130); fs('#24366b', 4); circ(lx, 360, 112); fs(null, 2); bigText(lx, 340, "BRINK'S", 44, '#e9edf2', 'center', 'Anton'); bigText(lx, 392, 'USA', 22, '#c9d4e8');
  rr(rx - 130, 240, 260, 240, 30); fs('#2d6a4f', 4); rr(rx - 112, 258, 224, 204, 22); fs(null, 2); bigText(rx, 330, 'MAT', 64, '#f1e6c8', 'center', 'Anton'); bigText(rx, 400, 'TRANSPORT', 30, '#f1e6c8', 'center', 'Anton');
  if (c.since('american') > 0) { const k = ease(c.since('american') / 0.3); X.save(); X.translate(lx - 40, 250); X.scale(k, k); u7_starsFlag(0, 0, 1.1); X.restore(); }
  if (c.since('british') > 0) { const k = ease(c.since('british') / 0.3); X.save(); X.translate(rx + 60, 250); X.scale(k, k); u7_unionFlag(0, 0, 1.1); X.restore(); }
  tag(640, 110, 'A JOINT VENTURE', c.since('joint') / 0.35, 30); tag(640, 600, "BRINK'S + MAT = BRINK'S-MAT", c.since('mat') / 0.35, 28);
}, { push: [1.0, 1.04] });

// ================================================================ quiet_sat
def('quiet_sat:estate_wide', c => {   // locking up for the weekend: a guard rattles the roller door, the lit window goes dark
  setUnit7Ext(c.t, { lit: c.tc < 1.4 });
  const rat = Math.sin(c.t * 22) * (c.tc > 0.3 && c.tc < 1.2 ? 1 : 0); shadowAt(700, 572, 70);
  u7_guard({ x: 700 + rat * 3, y: 570, s: 0.55, face: -1, pose: 'point', t: c.t });
  rr(1060, 520, 50, 60, 4); fs('#3a4a3a'); cat(1086, 520, 0.8, c.t);
  tag(640, 80, 'A WEEKEND AT HEATHROW', c.since('weak') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 380] });
def('quiet_sat:vault_shelves', c => {
  room(560, '#283040', '#1b2029'); X.save(); X.translate(640, 330); X.scale(1.5, 1.5); X.translate(-640, -330); shelves(330, 140, 6, 3, 96, 64); X.restore();
  shade(0.55, '8,10,20'); const fl = 0.75 + 0.25 * Math.sin(c.t * 3);
  const bx = 330 + 2 * 108, by = 140 + 1 * 88 + 24; X.save(); X.translate(640, 330); X.scale(1.5, 1.5); X.translate(-640, -330);
  X.fillStyle = `rgba(255,200,80,${0.9 * fl})`; X.fillRect(bx + 4, by - 2, 88, 3); X.restore();
  glow(640 + (bx + 48 - 640) * 1.5, 330 + (by - 330) * 1.5, 200, 'rgba(255,190,70,A)', 0.4 * fl);
  tag(640, 640, 'THE MOST TRUSTED GOLD IN THE WORLD', c.since('trusted') / 0.35, 28);
}, { push: [1.0, 1.1], focus: [640, 330] });
def('quiet_sat:estate_phone', c => {   // a guard in a phone box at night, glancing over his shoulder, face half lit
  nightSky('#0b1120', '#1f2a3d', 20); X.fillStyle = '#151b27'; X.fillRect(-200, 560, W + 400, 300); skyline(560, '#121828', 7, 0.15); streetLamp(1060, 640, c.t);
  const px = 560; rr(px - 150, 120, 300, 470, 10); fs('#b8231c', 4); X.beginPath(); X.arc(px, 130, 150, Math.PI, 0); fs('#b8231c', 4);
  rr(px - 110, 70, 220, 34, 4); fs('#f1e6c8', 2.5); bigText(px, 88, 'TELEPHONE', 24, '#222');
  rr(px - 128, 130, 256, 430, 3); fs('#1a2232', 3); glow(px, 260, 220, 'rgba(255,240,200,A)', 0.28);
  const look = Math.sin(c.tc * 2.6) > 0.2 ? -1 : 1;
  X.save(); rr(px - 128, 130, 256, 430, 3); X.clip(); u7_guard({ x: px, y: 620, s: 1.3, pose: 'phone', face: look, hair: 'short', hairCol: '#2a1d14', eyes: 'worry', t: c.t });
  X.fillStyle = 'rgba(5,8,16,.55)'; X.fillRect(px - 130, 130, 130 + (look > 0 ? 0 : 0), 440); X.restore();
  for (let i = 1; i < 3; i++) line(px - 128 + i * 85, 130, px - 128 + i * 85, 560, 6, '#b8231c'); for (let i = 1; i < 5; i++) line(px - 128, 130 + i * 86, px + 128, 130 + i * 86, 6, '#b8231c');
  rr(px - 128, 130, 256, 430, 3); fs(null, 4); rain(c.t, 120, 0.3);
  tag(640, 76, 'TALKING TO THE WRONG PEOPLE', c.since('wrong') / 0.35, 30);
}, { push: [1.0, 1.08], focus: [560, 300] });

// ================================================================ estate
def('estate:estate_wide', c => {
  setUnit7Ext(c.t); const fx = lerp(-100, 1380, clamp(c.tc / 3.4)); fox(fx, 606, 0.9, 1, c.t * 9);
  tag(250, 70, 'UNIT 7', c.since('unit') / 0.35, 30); tag(320, 130, 'HEATHROW TRADING ESTATE', c.since('trading') / 0.35, 24);
}, { push: [1.0, 1.08], focus: [675, 300] });
def('estate:estate_low', c => {
  u7_puddle(() => { setUnit7Ext(c.t); plane(lerp(-300, 1500, clamp((c.tc + 0.3) / 3.8)), 110, 1.3, 1, c.t); }); u7_ripples(c.t);
  tag(640, 650, 'LOOKS LIKE NOTHING', c.since('nothing') / 0.35, 30); tag(1010, 80, 'A BOX WITH A SIGN ON IT', c.since('box') / 0.35, 24);
}, { push: [1.0, 1.05], focus: [640, 420] });
def('estate:unit7_sign', c => {
  u7_sign(c, { rain: true }); tag(640, 600, 'A SECURITY FIRM', c.since('security') / 0.35, 30);
}, { push: [1.02, 1.1], focus: [640, 270] });
def('estate:vault_wide', c => {   // outside the vault in the dark: the round door shut, a red light blinking
  room(560, '#232a37', '#171b23'); X.fillStyle = '#1f2531'; X.fillRect(-200, 520, W + 400, 40);
  vaultDoor(640, 320, 210, 0); const on = Math.sin(c.t * 5) > 0;
  rr(620, 60, 40, 26, 6); fs('#333'); if (on) { circ(640, 73, 9); fs('#ff3b30', 0); glow(640, 73, 160, 'rgba(255,40,30,A)', 0.55); glow(640, 320, 420, 'rgba(255,40,30,A)', 0.08); }
  shade(0.35, '5,8,16'); tag(1050, 120, 'A VAULT', c.since('vault') / 0.35, 30); tag(1010, 610, 'VALUABLES IN TRANSIT', c.since('valuables') / 0.35, 24);
}, { push: [1.0, 1.06], focus: [640, 320] });
def('estate:heathrow_low', c => {
  u7_jetOverRoof(c, false); tag(640, 70, 'IN AND OUT OF THE AIRPORT', c.since('way') / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 300] });

// ================================================================ guards_arrive
def('guards_arrive:guard_room', c => {   // the morning shift: Black at the monitors (left), two at the coat hooks, one at the kettle
  u7_guardRoom(c.t, { clock: [6, 20 + Math.floor(c.tc * 2)], coats: 1 });
  shadowAt(380, 652, 110); u7_black({ x: 380, y: 650, s: 0.95, face: clamp((0.3 - Math.sin(c.tc * 1.8)) * 3, -1, 1), t: c.t });   // turns smoothly between the monitors and the room
  const hx = lerp(740, 875, ease(c.tc / 2)); shadowAt(hx, 662, 110); u7_guard({ x: hx, y: 660, s: 0.95, face: 1, walk: c.tc < 2 ? c.t * 7 : 0, pose: c.tc < 2 ? 'stand' : 'point', t: c.t, skin: '#e2b08a' });
  shadowAt(1010, 672, 110); u7_guard({ x: 1010, y: 670, s: 0.95, face: -1, t: c.t, mouth: 'smile', skin: '#c99872' });
  shadowAt(1160, 682, 110); u7_guard({ x: 1160, y: 680, s: 0.97, face: 1, pose: 'carry', t: c.t, hold: (x, y) => mug(x - 14, y + 40, 0.7) });
  tag(420, 110, 'THE MORNING SHIFT', c.since('morning') / 0.35, 30);
}, { push: [1.0, 1.08], focus: [400, 420] });
def('guards_arrive:black_cu', c => {   // Black, three-quarter: watch, sweat, then the collar tug on "inside man"
  const inside = u7_after(c, 'inside');
  room(720, '#26384a', '#3d4440'); rr(-60, 80, 420, 260, 8); fs('#1b222c'); for (let k = 0; k < 4; k++) { rr(-40 + k * 100, 100 + (k % 2) * 110, 86, 90, 6); fs(`rgba(70,150,140,${0.6 + 0.3 * Math.sin(c.t * 7 + k)})`, 3); }
  glow(150, 220, 300, 'rgba(90,200,190,A)', 0.2); clock(1080, 140, 60, 6, 24 + Math.floor(c.tc));
  const look = inside ? 1 : (Math.sin(c.tc * 1.6) > -0.4 ? 1 : -1), watch = !inside && look > 0;
  const sweatY = ((c.tc * 0.5) % 1) * 40;
  u7_bust(640, 330, 2.4, Object.assign({}, u7_GUARD, u7_BLACK, { face: inside ? 1 : -1, eyes: watch ? 'down' : 'worry', mouth: inside ? 'frown' : '', collarTug: inside ? Math.sin(c.t * 9) * 0.12 : 0 }), sh => {
    if (inside) { const tug = Math.sin(c.t * 9) * 4; u7_sleeve(-40, sh, -30, sh + 50); u7_sleeve(-30, sh + 50, 6, 60 + tug); mitten(10, 58 + tug); u7_sleeve(40, sh, 48, sh + 110); mitten(48, sh + 118); }
    else { const wy = watch ? sh + 8 : sh + 80; u7_sleeve(40, sh, 34, sh + 70); u7_sleeve(34, sh + 70, -24, wy); rr(-30, wy - 12, 30, 24, 6); fs('#c9a24a', 2.5); circ(-15, wy, 8); fs('#f4efe2', 1.5); line(-15, wy, -15, wy - 5, 1.5); mitten(-38, wy + 2); u7_sleeve(-40, sh, -48, sh + 110); mitten(-48, sh + 118); }
  });
  X.save(); X.translate(640, 330); X.scale(2.4, 2.4); const sx = inside ? -50 : 50; X.beginPath(); X.moveTo(sx, -30 + sweatY * 0.4); X.quadraticCurveTo(sx - 7, -14 + sweatY * 0.4, sx, -10 + sweatY * 0.4); X.quadraticCurveTo(sx + 7, -14 + sweatY * 0.4, sx, -30 + sweatY * 0.4); fs('#bfe3ff', 1.5); X.restore();
  if (!inside) { tag(260, 560, 'ANTHONY BLACK', c.since('anthony') / 0.35, 32); tag(260, 625, 'LATER CONVICTED', c.since('anthony') / 0.35 - 1, 22, '#7a221c'); tag(1000, 560, 'SECURITY GUARD', c.since('black') / 0.35, 24); }
  else { tag(340, 505, 'THE INSIDE MAN', c.since('inside') / 0.35, 34); tag(345, 572, 'ANTHONY BLACK · LATER CONVICTED', c.since('inside') / 0.35 - 1, 20, '#7a221c'); }
}, { push: c => u7_after(c, 'inside') ? [1.05, 1.22] : [1.0, 1.05], focus: [640, 330] });
def('guards_arrive:key_insert', c => {   // flashback: a key pressed into a bar of soap in a mitten hand (sepia)
  X.fillStyle = '#3a2c20'; X.fillRect(-200, -200, W + 400, H + 400); glow(640, 380, 520, 'rgba(255,214,140,A)', 0.3);
  X.save(); X.translate(640, 470); ell(0, 40, 330, 120); fs('#e3b48c', 4); for (const k of [-1, 0, 1]) { ell(k * 110 - 20, -70, 60, 80, 0.2 * k); fs('#e3b48c', 3); } ell(-330, -10, 60, 110, -0.6); fs('#e3b48c', 3); X.restore();
  rr(450, 380, 380, 160, 50); fs('#f0e2c6', 4); rr(470, 392, 340, 30, 20); fs('rgba(255,255,255,.4)', 0);
  const p = c.since('key'), down = p < 0 ? lerp(-260, -140, ease(c.tc / 0.4)) : p < 0.35 ? lerp(-140, 0, ease(p / 0.35)) : lerp(0, -220, ease((p - 0.6) / 0.5));
  if (p > 0.6) { X.save(); X.translate(640, 460); rr(-150, -14, 220, 28, 6); fs('#d6c4a2', 2); circ(110, 0, 40); fs('#d6c4a2', 2); X.restore(); }
  X.save(); X.translate(640, 460 + down); rr(-150, -12, 220, 24, 6); fs('#d8c070', 3); for (let i = 0; i < 4; i++) { rr(-140 + i * 36, 8, 18, 18, 3); fs('#d8c070', 2); } circ(110, 0, 44); fs('#d8c070', 3); circ(110, 0, 16); fs('#3a2c20', 2); X.restore();
  X.fillStyle = 'rgba(120,80,30,.25)'; X.fillRect(-200, -200, W + 400, H + 400);
  tag(640, 120, 'A COPY OF A KEY', c.since('copy') / 0.35, 32); tag(640, 640, 'AND HOW THE SECURITY WORKS', c.since('told') / 0.35, 26);
}, { push: [1.02, 1.1], focus: [640, 440] });

// ================================================================ burst_in
def('burst_in:guard_door', c => {   // low by the kettle: the door bangs open, six masks come in left to right
  const bang = c.start + 0.15; u7_shake(c, bang, 16, 0.4);
  room(560, '#26384a', '#3d4440'); for (let i = -4; i < 20; i++) line(i * 90, 560, i * 160 - 500, 720, 2, 'rgba(0,0,0,.16)');
  X.fillStyle = '#1d2a36'; X.fillRect(-200, 530, W + 400, 30); stripLight(640, -20, 600, c.t, 1);
  const op = ease((c.t - bang) / 0.15); rr(40, 40, 300, 520, 3); fs('#141922'); if (op > 0) glow(190, 300, 300, 'rgba(160,190,220,A)', 0.25 * op);
  const w = lerp(300, 40, op); X.beginPath(); X.moveTo(40, 40); X.lineTo(40 - (300 - w) * 0.25, 10); X.lineTo(40 - (300 - w) * 0.25, 600); X.lineTo(40, 560); X.closePath(); fs('#4a5a6a'); if (op < 0.1) { door(40, 40, 300, 520, '#4a5a6a'); }
  for (let i = 0; i < 6; i++) {
    const st = bang + 0.15 + i * 0.32, u = c.t - st; if (u < 0) continue; const stopX = 1020 - i * 150, x = Math.min(stopX, 190 + u * 520);
    shadowAt(x, 662, 150); robber({ x, y: 660, s: 1.15, face: 1, walk: x < stopX ? u * 10 : 0, col: u7_COLS[i], arms: 'point', look: 1, t: c.t + i });
  }
  u7_kettle(1180, 760, 2.6, c.t, 1); X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(1040, 520, 300, 300);
  tag(640, 110, 'SIX ARMED MEN IN MASKS', c.since('six') / 0.35, 32);
}, { push: [1.03, 1.0], focus: [640, 400] });
def('burst_in:guard_room', c => {   // six masks in a line (left), the guards' hands go up (right)
  u7_guardRoom(c.t, { clock: [6, 31], doorOpen: 1, coats: 2 });
  for (let i = 0; i < 6; i++) { const x = 100 + i * 100; shadowAt(x, 672, 90); robber({ x, y: 670, s: 0.72, face: 1, arms: i % 2 ? 'point' : 'down', col: u7_COLS[i], look: 1, t: c.t + i }); }
  [[770, 0], [900, 1], [1030, 0], [1160, 0]].forEach(([x, b], i) => { shadowAt(x, 672, 90); (b ? u7_black : u7_guard)({ x, y: 670, s: 0.74, face: -1, pose: 'handsUp', up: (c.tc - 0.15 - i * 0.09) / 0.32, eyes: b ? 'worry' : 'wide', mouth: c.tc > 0.15 + i * 0.09 ? 'o' : '', t: c.t + i }); });
  tag(640, 110, 'IN MOMENTS', c.since('moments') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 450] });
// high angle over the guard-room floor: guards lying tied, robbers standing over them. Used by burst_in, petrol and xmas.
function u7_floorHigh(c, o = {}) {
  room(250, '#26384a', '#3d4440'); for (let i = -6; i < 20; i++) line(i * 100, 250, i * 150 - 300, 720, 2, 'rgba(0,0,0,.14)'); for (let k = 0; k < 5; k++) line(-200, 330 + k * 90, W + 200, 330 + k * 90, 2, 'rgba(0,0,0,.12)');
  X.fillStyle = '#1d2a36'; X.fillRect(-200, 226, W + 400, 26); rr(1050, 150, 230, 100, 3); fs('#4a5a5a'); u7_kettle(1120, 150, 0.6, c.t, 0.6); rr(220, 60, 300, 170, 6); fs('#1b222c'); glow(370, 140, 200, 'rgba(90,200,190,A)', 0.15);
  stripLight(640, -20, 400, c.t, 1);
}
def('burst_in:guard_high', c => {
  u7_floorHigh(c);
  for (let i = 0; i < 4; i++) { const x = 170 + i * 310; shadowAt(x, 392, 90); robber({ x, y: 390, s: 0.72, face: 1, arms: 'point', col: u7_COLS[i], look: 1, t: c.t + i }); }
  const lay = [[470, 540, 0], [900, 560, 1], [1240, 530, 0], [640, 690, 0]]; lay.forEach(([x, y, b], i) => u7_lying(x, y, 0.85, Object.assign({ face: 1, eyes: b ? 'dot' : 'shut', t: c.t }, b ? u7_BLACK : {}), Math.sin(c.t * 2 + i) * 0.05));
  tag(640, 100, 'TIED UP ON THE FLOOR', c.since('tied') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 480] });
def('burst_in:black_floor', c => {   // floor level: Black's cheek on the lino, one eye open, glancing up at the masks
  room(470, '#26384a', '#3d4440'); for (let i = -4; i < 20; i++) line(i * 90, 470, i * 200 - 800, 720, 2, 'rgba(0,0,0,.16)');
  for (let i = 0; i < 3; i++) { const x = 760 + i * 170, sh = Math.sin(c.t * 1.3 + i) * 4; for (const k of [-16, 16]) { line(x + k + sh * 0.3, -300, x + k, 456, 26, INK); line(x + k + sh * 0.3, -300, x + k, 456, 20, ['#1d2233', '#2a2620', '#1f2a24'][i]); ell(x + k + 16, 460, 32, 15); fs('#3a2d24', 3); } }   // 16 Nov: legs run up out of frame (they stopped in mid-air)
  rr(560, 540, 760, 130, 50); fs('#22305a', 3); rr(600, 556, 40, 30, 4); fs('#c9a24a', 2); line(640, 600, 760, 640, 20, INK); line(640, 600, 760, 640, 15, '#22305a'); rr(760, 620, 30, 40, 4); fs('#b08a52', 2);
  X.save(); X.beginPath(); X.rect(-200, -200, W + 400, 868); X.clip();
  u7_head(470, 520, 2.6, Object.assign({}, u7_GUARD, u7_BLACK, { eyes: 'shut', face: 1 }), -Math.PI / 2 + 0.1); X.restore();
  const g = Math.sin(c.tc * 2.4) > 0 ? 1 : 0; X.save(); X.translate(470, 520); X.rotate(-Math.PI / 2 + 0.1); X.scale(2.6, 2.6); circ(32, -2, 10); fs('#fff', 2); circ(32 + 3, -2 + (g ? 4 : -4), 4.5); fs(INK, 0); X.restore();
  X.fillStyle = '#3d4440'; X.fillRect(-200, 668, W + 400, 100); line(-200, 668, W + 200, 668, 3, 'rgba(0,0,0,.3)');
  tag(1000, 120, 'ANTHONY BLACK', c.since('anthony') / 0.35, 30); tag(1000, 180, 'PLAYING HIS PART', c.since('playing') / 0.35, 24); tag(1000, 236, 'LATER CONVICTED', c.since('anthony') / 0.35 - 1, 20, '#7a221c');
}, { push: [1.0, 1.08], focus: [470, 500] });

// ================================================================ petrol (the threat: props and faces only; no fire, no harm shown)
function u7_dialScene(c, ang, o = {}) {
  room(720, '#2a2e36', '#1b1c26', false); for (let i = 0; i < 9; i++) line(-200, i * 90, W + 200, i * 90, 2, 'rgba(0,0,0,.15)');
  u7_dial(640, 360, 220, ang, o); X.fillStyle = 'rgba(5,8,16,.45)'; X.fillRect(-200, -200, W + 400, H + 400);
  u7_torch(640 + Math.sin(c.t * 0.9) * 120, 340 + Math.cos(c.t * 0.7) * 60, 360, 0.42);
}
def('petrol:dial_ecu', c => {
  if (!u7_after(c, 'can')) { u7_dialScene(c, Math.sin(c.t * 0.6) * 0.15); tag(640, 660, 'A COMBINATION LOCK', c.since('combination') / 0.35, 30); return; }
  u7_dialScene(c, 0.1, { split: ease(c.tc / 0.6) }); tag(380, 120, 'HALF', c.tc / 0.35, 30); tag(900, 120, 'HALF', c.tc / 0.35 - 0.4, 30); tag(640, 610, 'NO ONE CAN OPEN IT ALONE', c.since('alone') / 0.35, 30);
}, { push: c => !u7_after(c, 'can') ? [1.0, 1.06] : [1.04, 1.1], focus: [640, 360] });
def('petrol:guard_high', c => {   // a robber points from one senior guard to the other
  u7_floorHigh(c); const k = Math.sin(c.tc * 2.2) > 0 ? -1 : 1;
  u7_lying(470, 600, 0.9, { face: 1, eyes: 'wide', t: c.t }); u7_lying(1220, 600, 0.9, { face: 1, eyes: 'wide', skin: '#e2b08a', t: c.t });
  shadowAt(700, 482, 140); robber({ x: 700, y: 480, s: 1.0, face: k, arms: 'point', col: u7_COLS[0], look: 1, t: c.t });
  tag(250, 440, 'HALF THE CODE', c.since('split') / 0.35, 24); tag(1010, 440, 'HALF THE CODE', c.since('two') / 0.35, 24);
  tag(640, 100, 'TWO SENIOR GUARDS', c.since('senior') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 480] });
def('petrol:can_insert', c => {   // the petrol can tipping: liquid onto the lino only
  room(150, '#26384a', '#3d4440', false); for (let k = 0; k < 7; k++) line(-200, 200 + k * 90, W + 200, 200 + k * 90, 2, 'rgba(0,0,0,.12)');
  const tip = ease(c.tc / 0.8) * 1.1, cx = 520, cy = 360; X.save(); X.translate(cx, cy); X.rotate(tip); u7_jerrycan(0, 100, 1.4); X.restore();
  glovedHand(cx - 30 + Math.sin(tip) * 0, cy - 160, 1, Math.PI * 0.9 + tip);
  const sx = cx + Math.cos(tip - Math.PI / 2 - 0.9) * 290, sy = cy + Math.sin(tip - Math.PI / 2 - 0.9) * 290;
  if (tip > 0.6) { for (let i = 0; i < 18; i++) { const u = (c.t * 2.2 + i / 18) % 1; circ(sx + 30 * u + Math.sin(i) * 4, sy + u * (680 - sy), 6 - u * 2); fs('rgba(214,170,80,.75)', 0); }
    const pw = Math.min(380, (c.tc - 0.6) * 260); ell(sx + 40, 680, pw, pw * 0.12); fs('rgba(160,130,70,.45)', 0); ell(sx + 20, 676, pw * 0.5, pw * 0.05); X.fillStyle = 'rgba(180,140,255,.25)'; X.fill(); }
  tag(960, 120, "THE GUARDS' ACCOUNT", c.since('said') / 0.35, 28); tag(960, 180, 'PETROL', c.since('petrol') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 420] });
def('petrol:match_insert', c => {   // a gloved thumb rattles a matchbox. No match is struck.
  room(720, '#1c222c', '#1b1c26', false); glow(640, 360, 500, 'rgba(255,200,120,A)', 0.15);
  const jig = Math.sin(c.t * 38) * (Math.sin(c.t * 3) > -0.3 ? 6 : 0); u7_matchbox(640 + jig, 380, 2.1, -0.08 + jig * 0.004);
  u7_gloveThumb(900 + jig, 470, 1.4, -0.6); u7_gloveThumb(380 + jig, 520, 1.4, 0.7);
  for (let i = 0; i < 3; i++) { const a = -0.5 + i * 0.5; line(640 + Math.cos(a - Math.PI / 2) * 330, 380 + Math.sin(a - Math.PI / 2) * 200, 640 + Math.cos(a - Math.PI / 2) * 380, 380 + Math.sin(a - Math.PI / 2) * 240, 5, Math.sin(c.t * 38) > 0 ? '#f1e6c8' : 'rgba(0,0,0,0)'); }
  tag(640, 640, 'A BOX OF MATCHES', c.since('matches') / 0.35, 30); tag(640, 100, 'THE MESSAGE WAS CLEAR', c.since('message') / 0.35, 28);
}, { push: [1.0, 1.1], focus: [640, 380] });
def('petrol:guard_face', c => {   // high angle, close: a guard on the floor, eyes wide, wet hair
  room(-200, '#3d4440', '#3d4440', false); for (let i = -4; i < 20; i++) line(i * 120, -200, i * 120 - 300, 720, 2, 'rgba(0,0,0,.14)');
  const dart = Math.sin(c.t * 7) * 3; u7_head(640, 380, 3.4, Object.assign({}, u7_GUARD, { hair: 'side', hairCol: '#4a3426', eyes: 'wide', mouth: 'o', face: dart > 0 ? 1 : -1 }), 0.25);
  X.save(); X.translate(640, 380); X.rotate(0.25); X.scale(3.4, 3.4); for (let i = 0; i < 4; i++) line(-40 + i * 22, -50, -36 + i * 22, -30, 2.5, 'rgba(200,230,255,.6)'); X.restore();
  for (let i = 0; i < 3; i++) { const u = (c.t * 0.8 + i / 3) % 1; circ(480 + i * 150, 250 + u * 140, 7); fs('rgba(214,190,120,.6)', 0); }
  tag(640, 640, 'OPEN THE VAULT', c.since('open') / 0.35, 34);
}, { push: [1.02, 1.1], focus: [640, 380] });

// ================================================================ hood (no harm shown)
def('hood:guard_hood', c => {
  const v = c.start >= c.w('gun') - 0.3 ? 2 : c.start >= c.w('hood') - 0.3 ? 1 : 0, br = 1 + 0.04 * Math.sin(c.t * 5.5);
  room(720, '#232a37', '#171b23', false); glow(640, 200, 600, 'rgba(255,214,140,A)', 0.12);
  if (v === 0) {   // front: the hooded guard, hands tied in front, breathing hard
    u7_bust(640, 300, 2.2, Object.assign({}, u7_GUARD, { hair: 'hood' }), sh => { u7_sleeve(-40, sh, -12, sh + 96); u7_sleeve(40, sh, 12, sh + 96); mitten(-8, sh + 100); mitten(8, sh + 100); rr(-22, sh + 92, 44, 14, 4); fs('#b08a52', 2); });
    X.save(); X.translate(640, 300); X.scale(2.2 * br, 2.2 * br); circ(0, 0, 62); X.fillStyle = 'rgba(200,180,140,.15)'; X.fill(); X.restore();
    tag(640, 640, 'ONE OF THE SENIOR GUARDS', c.since('senior') / 0.35, 28);
  } else if (v === 1) {   // profile: the hood rising and falling
    u7_bust(560, 330, 2.6, Object.assign({}, u7_GUARD, { hair: 'hood', face: 1 }));
    X.save(); X.translate(560, 330); X.scale(2.6, 2.6 * br); circ(0, 0, 63); fs('#c8b38a', 3); for (let i = -2; i <= 2; i++) line(i * 18, -60, i * 22, 60, 2, 'rgba(0,0,0,.2)'); line(-30, 52, 30, 52, 3); X.restore();
    tag(1000, 160, 'A HOOD OVER HIS HEAD', c.since('hood') / 0.35, 30);
  } else {   // extreme close: the side of the hood, a dark gun barrel near it, out of focus
    X.save(); X.translate(560, 380); X.scale(5.2, 5.2 * br); circ(0, 0, 63); fs('#c8b38a', 2); for (let i = -2; i <= 2; i++) line(i * 18, -60, i * 22, 60, 1.5, 'rgba(0,0,0,.2)'); X.restore();
    X.save(); X.filter = 'blur(7px)'; rr(980, 330, 400, 80, 18); X.fillStyle = '#121418'; X.fill(); rr(960, 344, 40, 52, 10); X.fill(); X.restore();
    tag(380, 120, 'A GUN PRESSED TO HIS EAR', c.since('gun') / 0.35, 30);
  }
}, { push: c => c.start >= c.w('gun') - 0.3 ? [1.0, 1.05] : [1.0, 1.08], focus: [640, 340] });
def('hood:tv_set', c => {   // a living room, later: the TV shows an interview with an older man (a caricature, unnamed)
  room(560, '#5a3a2a', '#3a2a20'); for (let i = 0; i < 14; i++) for (let k = 0; k < 6; k++) { circ(i * 100 + (k % 2) * 50, 40 + k * 90, 8); fs('rgba(240,200,140,.12)', 0); }
  rr(330, 470, 620, 120, 6); fs('#6a4a30'); rr(380, 160, 520, 320, 22); fs('#7a5232', 4); rr(410, 185, 400, 270, 30); fs('#0d1424', 4);
  X.save(); rr(410, 185, 400, 270, 30); X.clip(); X.fillStyle = '#4a5a6a'; X.fillRect(410, 185, 400, 270); for (let i = 0; i < 5; i++) { rr(430 + i * 72, 210, 60, 110, 2); fs('#6a5a48', 2); }
  person({ x: 610, y: 640, s: 1.35, hair: 'grey', glasses: true, tache: true, hairCol: '#c9c9c9', col: '#6a6a7a', tie: '#7a3a2a', mouth: 'talk', t: c.t * (Math.sin(c.t * 1.3) > -0.4 ? 1 : 0), eyes: 'dot' });
  rr(410, 418, 400, 26, 0); X.fillStyle = 'rgba(30,60,120,.85)'; X.fill(); rr(424, 424, 200, 12, 3); fs('rgba(255,255,255,.7)', 0);
  for (let y = 185; y < 455; y += 6) line(410, y, 810, y, 1.5, 'rgba(0,0,0,.12)'); X.restore(); glow(610, 320, 380, 'rgba(160,200,255,A)', 0.18 + 0.03 * Math.sin(c.t * 20));
  for (let i = 0; i < 4; i++) { circ(850, 220 + i * 50, 9); fs('#3a3f48', 2); } line(560, 160, 520, 60, 4); line(660, 160, 720, 60, 4);
  line(1120, 560, 1120, 230, 6); poly([[1060, 230], [1180, 230], [1160, 150], [1080, 150]]); fs('#e8c770'); glow(1120, 220, 300, 'rgba(255,200,110,A)', 0.4);
  rr(80, 420, 180, 160, 30); fs('#7a3a2e'); rr(60, 360, 60, 220, 20); fs('#7a3a2e');
  tag(640, 650, 'LATER, ON TELEVISION', c.since('television') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [610, 320] });
def('hood:can_insert', c => {   // drips from the hood's hem onto the floor
  room(560, '#232a37', '#3d4440', false);
  X.save(); X.translate(640, -120); X.scale(4, 4); circ(0, 0, 63); fs('#c8b38a', 2); for (let i = -2; i <= 2; i++) line(i * 18, -60, i * 20, 60, 1.5, 'rgba(0,0,0,.2)'); line(-46, 52, 46, 52, 1.5); X.restore();
  for (let i = 0; i < 5; i++) { const u = (c.t * 1.4 + i * 0.37) % 1, x = 500 + i * 70, y0 = 120 + Math.abs(i - 2) * -14 + u * 500; X.beginPath(); X.moveTo(x, y0); X.quadraticCurveTo(x - 14, y0 + 30, x, y0 + 40); X.quadraticCurveTo(x + 14, y0 + 30, x, y0); fs('rgba(214,190,120,.8)', 1.5); if (u > 0.9) { ell(x, 640, 30 * (u - 0.9) * 10, 6); X.lineWidth = 2; X.strokeStyle = 'rgba(214,190,120,.6)'; X.stroke(); } }
  ell(640, 650, 260, 26); fs('rgba(160,130,70,.4)', 0);
  tag(640, 520, 'SOAKED IN PETROL', c.since('soaked') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 400] });

// ================================================================ forgot
def('forgot:dial_ecu', c => {
  if (c.start < c.w('frightened')) {   // a shaking finger at the dial
    const tr = Math.sin(c.t * 40) * 4; u7_dialScene(c, 0.3 + Math.sin(c.t * 1.3) * 0.08);
    X.save(); X.translate(880 + tr, 260 + tr * 0.5); X.rotate(-0.7); rr(-22, -10, 44, 120, 22); fs(SKIN, 3); rr(-60, 90, 120, 200, 40); fs(SKIN, 3); rr(-70, 260, 140, 300, 20); fs('#22305a', 3); X.restore();
    tag(640, 610, 'AND THEN, A HITCH', c.since('hitch') / 0.35, 32); return;
  }
  const spin = c.tc < 0.7 ? -ease(c.tc / 0.7) * 5 : -5; u7_dialScene(c, 0.3 + spin);   // spins back to zero
  if (c.tc > 0.6) tag(640, 660, "...BACK TO ZERO", (c.tc - 0.6) / 0.35, 30);
}, { push: [1.0, 1.08], focus: [640, 360] });
def('forgot:vault_low', c => {
  const boot = c.start >= c.w('understandable') - 0.4, stop = c.start >= c.w('helpful') - 0.3;
  if (!boot) {   // low angle: two guards kneel at the dial (right), a robber looms over them (left)
    room(600, '#232a37', '#171b23'); vaultDoor(1060, 330, 230, 0); u7_dial(1060, 330, 60, Math.sin(c.t) * 0.3);
    u7_torch(1000, 330, 300, 0.3);
    person(Object.assign({}, u7_GUARD, { x: 840, y: 680, s: 1.2, pose: 'kneel', face: 1, eyes: 'worry', t: c.t }));
    person(Object.assign({}, u7_GUARD, { x: 650, y: 690, s: 1.2, pose: 'kneel', face: 1, eyes: 'wide', skin: '#e2b08a', t: c.t }));
    shadowAt(300, 712, 220); robber({ x: 300, y: 710, s: 1.75, face: 1, arms: 'point', look: 1, t: c.t, lean: 0.06 });
    tag(640, 100, 'AS THE STORY IS USUALLY TOLD', c.since('usually') / 0.35, 28); return;
  }
  // close and low: a robber's boot tapping beside the kneeling guard's knees, then still
  room(720, '#232a37', '#2a2f38', false); X.fillStyle = '#171b23'; X.fillRect(-200, 560, W + 400, 300);
  rr(800, 180, 130, 440, 50); fs('#22305a', 3); circ(865, 610, 66); fs('#22305a', 3); rr(865, 590, 520, 80, 30); fs('#22305a', 3); rr(980, 200, 120, 420, 50); fs('#1c2540', 3);
  const tap = stop ? 0 : Math.max(0, Math.sin(c.t * 14)) * 0.25; rr(250, -200, 150, 800, 30); fs('#2c3f63', 3);
  X.save(); X.translate(250, 660); X.rotate(-tap); X.beginPath(); X.moveTo(0, 0); X.lineTo(0, -140); X.lineTo(160, -140); X.quadraticCurveTo(200, -100, 330, -80); X.quadraticCurveTo(400, -70, 400, -10); X.lineTo(400, 0); X.closePath(); fs('#3a2d24', 4);
  rr(-6, -14, 412, 18, 6); fs('#1a1410', 3); for (let i = 0; i < 4; i++) line(180 + i * 30, -126 + i * 10, 200 + i * 30, -110 + i * 10, 4, '#d8c9a8'); X.restore();
  if (!stop) for (let i = 0; i < 3; i++) line(680 + i * 18, 600 - i * 30, 710 + i * 22, 580 - i * 34, 4, Math.sin(c.t * 14) > 0.5 ? '#f1e6c8' : 'rgba(0,0,0,0)');
  tag(640, 100, stop ? 'NOT, IN THAT MOMENT, HELPFUL' : 'WHICH IS UNDERSTANDABLE', stop ? c.since('helpful') / 0.35 : c.since('understandable') / 0.35, 30);
}, { push: c => c.start >= c.w('understandable') - 0.4 ? [1.0, 1.04] : [1.0, 1.06], focus: [640, 420] });
def('forgot:guard_face', c => {   // the guard's face: sweat, eyes darting; a thought bubble of half-remembered numbers
  room(720, '#232a37', '#171b23', false); u7_torch(500, 360, 500, 0.3);
  const dart = Math.sin(c.t * 9) > 0 ? 1 : -1; u7_head(500, 400, 3.3, Object.assign({}, u7_GUARD, { eyes: 'worry', mouth: 'frown', sweat: true, face: dart }));
  X.save(); X.translate(950, 230); circ(-220, 160, 14); fs('#f3f0e8', 2.5); circ(-180, 110, 22); fs('#f3f0e8', 2.5); ell(0, 0, 220, 110); fs('#f3f0e8', 3);
  const n = ['4', '7', '?', '?']; n.forEach((d, i) => bigText(-120 + i * 80, Math.sin(c.t * 6 + i) * (d === '?' ? 8 : 0), d, 60, '#222', 'center', 'Anton')); X.restore();
  tag(950, 420, 'HIS HALF OF THE CODE', c.since('half') / 0.35, 26);
}, { push: [1.0, 1.08], focus: [600, 360] });

// ================================================================ vault_open
def('vault_open:vault_wide', c => {   // the door swings open (left), the robbers come in past it, left to right
  room(470, '#2a3140', '#1c212b'); const op = ease(c.tc / 1.4); vaultDoor(150, 300, 150, op);
  shelves(560, 150, 6, 3, 96, 64); ceilingLamp(780, c.t, 1);
  for (let i = 0; i < 4; i++) { const st = 0.8 + i * 0.3, u = c.tc - st; if (u < 0) continue; const stopX = 760 - i * 150, x = Math.min(stopX, 60 + u * 420); shadowAt(x, 642, 100); robber({ x, y: 640, s: 0.95, face: 1, walk: x < stopX ? u * 9 : 0, col: u7_COLS[i], arms: i === 0 ? 'torch' : 'down', look: 1, t: c.t + i }); }
  tag(1050, 90, 'THEY EXPECT CASH', c.since('expecting') / 0.35, 28);
}, { push: [1.0, 1.08], focus: [500, 380] });
def('vault_open:vault_shelves', c => {   // a robber weighs a cash bag in his hand, unimpressed
  room(560, '#283040', '#1b2029'); X.save(); X.translate(640, 330); X.scale(1.5, 1.5); X.translate(-640, -330); shelves(330, 140, 6, 3, 96, 64); X.restore();
  shadowAt(560, 702, 200); const bob = Math.abs(Math.sin(c.t * 4)) * 26;
  robber({ x: 560, y: 700, s: 1.3, face: 1, arms: 'point', look: 0, eyes: 0.7, t: c.t, hold: (x, y) => u7_sack(x + 6, y + 10 - bob, 0.9) });
  X.save(); X.translate(560, 700); X.scale(1.3, 1.3); line(-26, -136, 0, -80, 4, 'rgba(0,0,0,0)'); X.restore();
  if (c.since('disappointing') > 0) { X.save(); X.translate(560, 330); for (const k of [-1, 1]) line(k * 40 - 20, -14, k * 40 + 20, -10, 6); X.restore(); }
  tag(960, 150, 'A SLIGHTLY DISAPPOINTING AMOUNT', c.since('slightly') / 0.35, 26); tag(960, 210, 'FOR A JOB THIS SIZE', c.since('job') / 0.35, 22);
}, { push: [1.0, 1.06], focus: [600, 360] });
def('vault_open:box_top', c => {   // the cold open's frame, now in context: the grey box, the robber's hands reaching
  room(470, '#252c39', '#1a1f28'); shelves(80, 120, 10, 2, 96, 64); X.fillStyle = 'rgba(10,12,18,.45)'; X.fillRect(0, 0, W, 470);
  shadowAt(640, 640, 520, 0.4); const reach = ease(c.tc / 1.6);
  robber({ x: 640, y: 560, s: 1.6, face: 1, arms: 'lift', liftU: reach * 0.15, lean: 0.12 * reach, look: 0, t: c.t });
  greyBox(460, 470, 360, 170, 0, 0); tag(640, 110, 'THE BOXES', c.since('boxes') / 0.35, 30);
}, { push: [1.0, 1.1], focus: [640, 420] });

// ================================================================ the_gold
def('the_gold:box_top', c => {
  room(470, '#252c39', '#1a1f28'); shelves(80, 120, 10, 2, 96, 64); X.fillStyle = 'rgba(10,12,18,.45)'; X.fillRect(0, 0, W, 470);
  if (c.start < c.w('plus') - 0.3) {   // lids coming off down the row, each a pool of gold light (glide left to right)
    X.save(); X.translate(-c.u * 120, 0);
    for (let i = 0; i < 5; i++) { const x = 70 + i * 260, u = clamp((c.t - c.w('gold') - i * 0.35) / 0.4); greyBox(x, 500, 210, 120, u, u); }
    X.restore(); counter(640, 190, 7000, clamp(c.since('nearly') / 1.0), 64, '#f2c14e', 'NEARLY ', ' BARS'); tag(640, 110, 'GOLD', c.since('gold') / 0.35, 36); return;
  }
  // a small box tips and diamonds spill, twinkling
  rr(300, 560, 360, 20, 3); fs('#4a5260', 2); const tip = ease(c.tc / 0.5) * 1.1; X.save(); X.translate(620, 560); X.rotate(tip); rr(-120, -110, 240, 110, 8); fs('#3a3f48', 3); rr(-110, -100, 220, 20, 4); fs('#5c626b', 2); X.restore();
  for (let i = 0; i < 18; i++) { const u = clamp((c.tc - 0.2 - i * 0.03) / 0.7), x = 640 + rnd(i) * 360 * u + 40, y = 520 + Math.sin(u * Math.PI) * -60 + u * 120 + rnd(i + 4) * 30;
    if (u <= 0) continue; X.save(); X.translate(x, y); X.rotate(rnd(i) * 3); poly([[0, -26], [20, -6], [0, 26], [-20, -6]]); fs('#d8f4ff', 2.5); X.restore();
    if (Math.sin(c.t * 7 + i * 1.7) > 0.7) { line(x - 14, y, x + 14, y, 2, '#fff'); line(x, y - 14, x, y + 14, 2, '#fff'); } }
  glow(820, 620, 300, 'rgba(200,240,255,A)', 0.2); tag(640, 110, 'PLUS A BOX OF DIAMONDS', c.since('diamonds') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 450] });
def('the_gold:vault_shelves', c => {   // two robbers lift a box between them and stagger
  room(560, '#283040', '#1b2029'); X.save(); X.translate(640, 330); X.scale(1.5, 1.5); X.translate(-640, -330); shelves(330, 140, 6, 3, 96, 64, '#7d848f', (r, k) => r === 2 && k < 3); X.restore();
  const st = Math.sin(c.t * 6) * 18, lift = ease(c.tc / 0.6);
  X.save(); X.translate(st, 0); shadowAt(420, 702, 170); shadowAt(860, 702, 170);
  robber({ x: 420, y: 700, s: 1.2, face: 1, arms: 'carry', look: 1, eyes: 1.3, lean: 0.08, t: c.t }); robber({ x: 860, y: 700, s: 1.2, face: -1, arms: 'carry', col: u7_COLS[4], eyes: 1.3, lean: -0.08, t: c.t });
  greyBox(510, lerp(640, 520, lift) + Math.sin(c.t * 6) * 8, 260, 110, 0.5, 0.8); X.restore();
  for (let i = 0; i < 2; i++) { const u = (c.t * 1.2 + i * 0.5) % 1; circ(400 + i * 480, 360 + u * 60, 8); fs('rgba(191,227,255,.8)', 1.5); }
  tag(640, 110, 'ABOUT 3 TONS', c.since('three') / 0.35, 32);
}, { push: [1.0, 1.05], focus: [640, 420] });
def('the_gold:desk_bar', c => {   // an invented bank's stamp on a bar
  deskTop('#2f5a45', c.t, true); X.save(); X.translate(640, 400); X.scale(4.6, 4.6); goldBar(0, 0, 1, '999.9'); X.restore();
  X.save(); X.translate(640, 310); X.rotate(c.t * 0.3); for (let i = 0; i < 8; i++) { X.rotate(Math.PI / 4); line(0, 34, 0, 46, 3, '#7a5a10'); } X.restore(); circ(640, 310, 30); fs(null, 3); bigText(640, 312, '★', 30, '#7a5a10');
  const x = lerp(1100, 700, ease(c.tc / 1.2)); circ(x, 360, 150); fs('rgba(220,240,255,.15)', 10); line(x + 105, 465, x + 220, 590, 22, '#3a2618');
  tag(640, 110, 'A BULLION BANK', c.since('bullion') / 0.35, 32);
}, { push: [1.0, 1.08], focus: [640, 380] });
def('the_gold:mask_cu', c => {   // low angle: a masked face glowing gold, eyes as wide as coins
  room(720, '#252c39', '#1a1f28', false); glow(640, 760, 700, 'rgba(255,185,60,A)', 0.55);
  const k = ease(c.tc / 0.3); robber({ x: 640, y: 1060, s: 3.1, face: 1, look: 0, eyes: 0.01, gold: 1, t: c.t });
  const hy = 1060 + (-70 - 78 - 62) * 3.1; for (const s of [-1, 1]) { coin(640 + (14 + s * 19) * 3.1, hy - 3, 26 + 10 * k, '£'); }
  for (let i = 0; i < 8; i++) { const a = i * 0.8 + c.t; X.fillStyle = 'rgba(255,230,140,.8)'; X.fillRect(640 + Math.cos(a) * 330 - 2, 330 + Math.sin(a) * 150 - 10, 4, 20); }
  tag(640, 640, 'FOR GOOD MEASURE', c.since('good') / 0.35, 30);
}, { push: [1.0, 1.08], focus: [640, 340] });

// ================================================================ loading
// the chain of masked men passing boxes left to right into the backed-in van; sinks = how far the van has sagged
function u7_chain(c, n = 5) {
  const xs = [140, 270, 400, 530, 650];
  for (let i = 0; i < n; i++) { shadowAt(xs[i], 662, 90); robber({ x: xs[i], y: 660, s: 0.72, face: Math.sin(c.t * 4 + i) > -0.4 ? 1 : -1, arms: 'carry', col: u7_COLS[i], look: 1, t: c.t + i }); }
  for (let k = 0; k < 7; k++) { const x = ((c.t * 160 + k * 130) % 910) - 80; if (x > 760) continue; u7_box(x, 586 - Math.abs(Math.sin(x / 65)) * 14, 0.7, 1); }
}
function u7_vanSag(t) { return clamp((t - 205.2) / 6.5); }   // the van sinks through the whole loading shot
def('loading:bay_wide', c => {
  const gone = c.start >= c.w('then') - 0.3;
  if (!gone) { u7_bay(c.t); shadowAt(980, 668, 460); van(980, 660, 1.5, 1, { col: '#b9b4a6', sag: u7_vanSag(c.t) * 1.6, tail: 1 }); u7_chain(c); tag(640, 100, '3 TONS IS A LOT OF GOLD', c.since('three') / 0.35, 30); return; }
  const d = ease(c.tc / 1.1); u7_bay(c.t, { door: d, outside: () => { const x = 1000 + c.tc * 300; glow(x, 440, 70, 'rgba(255,40,40,A)', 0.8); glow(x + 60, 440, 70, 'rgba(255,40,40,A)', 0.8); } });
  for (let i = 0; i < 2; i++) { const u = (c.t * 3 + i) % 1; line(780 + i * 400, 130 + d * 372 - u * 20, 800 + i * 400, 130 + d * 372 - u * 20, 3, '#f1e6c8'); }
  tag(640, 100, "AND THEN THEY'RE GONE", c.since('gone') / 0.35, 30);
}, { push: c => c.start >= c.w('then') - 0.3 ? [1.04, 1.0] : [1.0, 1.06], focus: [900, 420] });
def('loading:van_wheel', c => {   // low and close on the rear wheel: the arch sinks with each box, then hits the bump stop
  const sag = u7_vanSag(c.t), steps = Math.floor(sag * 8) / 8, thud = (sag * 8) % 1, dy = steps * 32 + (thud < 0.15 ? (0.15 - thud) * 20 : 0);
  room(560, '#2e3644', '#22262e', false);
  X.save(); X.translate(0, dy); rr(-100, 60, 1480, 420, 20); fs('#b9b4a6', 4); line(-100, 200, 1380, 200, 3, 'rgba(0,0,0,.2)'); X.save(); rr(-98, 62, 1476, 416, 19); X.clip(); X.fillStyle = SHADOW; X.fillRect(-120, 380, 1520, 120); X.restore(); for (const k of [260, 1020]) line(k, 64, k, 476, 3, 'rgba(0,0,0,.3)'); rr(980, 250, 60, 14, 6); fs('#3a3d44', 0); X.beginPath(); X.arc(640, 560 - dy, 170, Math.PI, 0); X.closePath(); X.fillStyle = '#14161c'; X.fill();
  rr(600, 380 - dy + 6, 80, 24, 6); fs('#1a1a1a', 3); X.restore();
  wheel(640, 560, 140); circ(640, 560, 140); fs(null, 4);
  for (let i = 0; i < 5; i++) line(560 + i * 40, 428, 560 + i * 40 + 20, 400 + dy * 0.5, 6, '#7d848f');
  if (c.start >= c.w('knows') - 0.4 && c.tc > 0.5) { stamp(1000, 280, 'CLUNK', (c.tc - 0.5) / 0.6, '#f2c14e', -0.1, 44); tag(640, 100, 'THE VAN KNOWS IT', c.since('knows') / 0.35, 30); }
  else tag(640, 100, 'HEAVY', c.since('weighs') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 500] });
def('loading:bay_scale', c => {   // seesaw gag: two family cars vs one gold box; the box lands, the cars fly up, then it balances
  room(500, '#2e3644', '#22262e'); stripLight(640, 30, 300, c.t, 0);
  const hit = c.w('family') + 0.1, d = c.t - hit; let ang = 0.22;
  if (d > 0) ang = -0.22 * Math.exp(-d * 2.2) * Math.cos(d * 7) * (d < 0.1 ? d / 0.1 : 1) + 0 * d;
  const px = 640, py = 600; poly([[px - 50, 680], [px + 50, 680], [px, py]]); fs('#59616f');
  X.save(); X.translate(px, py); X.rotate(ang); rr(-460, -14, 920, 22, 4); fs('#8a6a44', 3); X.restore();
  const endY = k => py + Math.sin(ang) * 420 * k - 14;
  const fly = d > 0 ? Math.max(0, Math.sin(clamp(d / 0.9) * Math.PI)) * 220 : 0;
  car(px + 210, endY(0.52) - fly * 1.1 + 12, 1.3, -1, '#c0392b'); car(px + 400, endY(1.0) - fly + 12, 1.3, -1, '#2d6a9f');
  const by = d < 0 ? lerp(-200, endY(-1), ease((c.t - (hit - 0.4)) / 0.4)) : endY(-1); if (c.t > hit - 0.4) { X.save(); X.translate(px - 380, by); u7_box(0, 0, 2.4, 1); X.restore(); glow(px - 380, by - 60, 200, 'rgba(255,190,60,A)', 0.3); }
  tag(640, 100, '3 TONS ≈ 2 FAMILY CARS', c.since('two') / 0.35, 32);
}, { push: [1.0, 1.04], focus: [640, 450] });

// ================================================================ xmas
def('xmas:bay_wide', c => {   // the van rolls out of the bay to the right; a gloved hand waves from the window
  const close = u7_after(c, 'called');
  if (!close) {
    u7_bay(c.t); const vx = 860 + ease(c.tc / 2.95) * 150; X.save(); X.beginPath(); X.rect(-200, -200, 1440, 1100); X.clip();
    van(vx, 660, 1.5, 1, { col: '#b9b4a6', sag: 1.6, tail: 1 }); const a = Math.sin(c.t * 8) * 0.4; glovedHand(vx + 150, 390, 0.6, a); X.restore();
    for (let i = 0; i < 3; i++) { circ(980 - i * 160, 640, 8); fs('rgba(255,255,255,.08)', 0); }
    tag(400, 110, 'ACCORDING TO SEVERAL ACCOUNTS', c.since('according') / 0.35, 26); return;
  }
  nightSky('#0d1424', '#24304a'); X.fillStyle = '#151b27'; X.fillRect(-200, 560, W + 400, 300); streetLamp(1100, 600, c.t); rain(c.t, 140, 0.3);
  van(700, 720, 3.2, 1, { col: '#b9b4a6', sag: 1, tail: 1 }); const a = Math.sin(c.t * 8) * 0.5; glovedHand(1010, 250, 1.2, a);
  for (let i = 0; i < 5; i++) { const u = (c.t * 0.5 + i / 5) % 1; circ(300 + i * 180, 120 + u * 40, 6); fs(['#e84a3a', '#3ac06a', '#f2c14e', '#4a9ae8', '#e84a3a'][i], 0); glow(300 + i * 180, 120 + u * 40, 30, 'rgba(255,220,150,A)', 0.4); }
  tag(500, 180, 'MERRY CHRISTMAS', c.since('merry') / 0.35, 40);
}, { push: c => u7_after(c, 'called') ? [1.0, 1.08] : [1.0, 1.05], focus: [900, 380] });
def('xmas:guard_high', c => {   // the tied guards lift their heads and look at each other
  u7_floorHigh(c); const lift = ease(c.since('christmas') / 0.4 + 1);
  const lay = [[470, 540, 0, 1], [900, 560, 1, -1], [1240, 530, 0, 1], [640, 690, 0, -1]];
  lay.forEach(([x, y, b, look], i) => u7_lying(x, y, 0.85, Object.assign({ face: 1, eyes: 'wide', mouth: 'o', t: c.t }, b ? Object.assign({}, u7_BLACK, { eyes: 'wide' }) : {}), lift * (0.6 + 0.3 * Math.sin(c.t * 3 + i))));
  lay.forEach(([x, y], i) => { if (c.tc > 0.3 + i * 0.1) bigText(x - 170 * 0.85, y - 130 - lift * 20 + Math.sin(c.t * 5 + i) * 4, '?', 46, '#f1e6c8', 'center', 'Anton'); });
}, { push: [1.0, 1.05], focus: [640, 480] });
def('xmas:unit7_cal', c => {   // the guard-room calendar close up: NOVEMBER 26 circled, a month to go
  room(720, '#26384a', '#26384a', false); for (let i = 0; i < 14; i++) line(i * 100, -200, i * 100, 720, 2, 'rgba(0,0,0,.15)');
  X.save(); X.translate(560, 380); X.rotate(Math.sin(c.t * 1.5) * 0.01); rr(-260, -270, 520, 560, 10); fs('#f4efe2', 4); rr(-260, -270, 520, 110, 10); fs('#c0392b', 4); bigText(0, -214, 'NOVEMBER 1983', 52, '#fff', 'center', 'Anton');
  for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { const d = r * 7 + k - 1; if (d < 1 || d > 30) continue; rr(-240 + k * 68, -140 + r * 80, 62, 72, 3); fs(null, 1.5); bigText(-209 + k * 68, -104 + r * 80, String(d), 26, d === 26 ? '#c0392b' : '#333'); }
  const ring = clamp(c.since('twenty-sixth') / 0.5); if (ring > 0) { X.beginPath(); X.ellipse(-209 + 6 * 68, -104 + 3 * 80, 44, 40, 0, -Math.PI / 2, -Math.PI / 2 + ring * Math.PI * 2); X.lineWidth = 6; X.strokeStyle = '#c0392b'; X.stroke(); }
  X.restore(); line(560, 110, 560, 80, 4); circ(560, 76, 8); fs('#888', 2);
  tag(1040, 300, '26 NOVEMBER', c.since('twenty-sixth') / 0.35, 30); tag(1040, 380, 'A MONTH TO CHRISTMAS', c.since('november') / 0.35, 24);
}, { push: [1.0, 1.06], focus: [560, 380] });
def('xmas:guard_room', c => {   // the wall clock, its hands sweeping from half past six to a quarter past eight
  const mins = lerp(390, 470, ease(c.tc / c.dur)); X.save(); X.translate(680, 150); X.scale(3.2, 3.2); X.translate(-680, -170);
  u7_guardRoom(c.t, { clock: [Math.floor(mins / 60), mins % 60], doorOpen: 1 }); X.restore();
  tag(640, 640, 'HALF PAST SIX...', c.since('half') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 300] });
def('xmas:estate_wide', c => {   // dawn over the empty yard, tyre tracks in the wet
  setUnit7Ext(c.t, { dawn: true, lit: false });
  for (const k of [-30, 30]) { X.beginPath(); X.moveTo(675 + k, 532); X.quadraticCurveTo(720 + k, 640, 1100 + k * 2, 740); X.lineWidth = 10; X.strokeStyle = 'rgba(20,16,24,.5)'; X.stroke(); }
  gull(lerp(200, 1100, c.u), 150, 0.8, c.t);
  tag(640, 110, '6:30 – 8:15 AM', c.since('quarter') / 0.35, 32); tag(640, 170, 'POLICE LATER SAID', c.since('police') / 0.35 - 0.3, 22);
}, { push: [1.0, 1.05], focus: [675, 400] });

// ================================================================ van_road
function u7_road(c, scroll) {   // dawn road in profile: houses, lamps scrolling with the camera
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2440'); g.addColorStop(0.65, '#5a4a6a'); g.addColorStop(1, '#c97b5a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = -1; i < 9; i++) { const x = ((i * 200 - scroll * 0.4) % 1800 + 1800) % 1800 - 300; rr(x, 330, 180, 200, 3); fs('#2a2a3c'); poly([[x - 10, 330], [x + 90, 270], [x + 190, 330]]); fs('#232334'); for (let k = 0; k < 3; k++) { rr(x + 20 + k * 54, 380, 30, 34, 2); fs(rnd(i * 7 + k) > 0.7 ? '#e8c770' : '#3a3a50', 2); } }
  X.fillStyle = '#4a4650'; X.fillRect(-200, 520, W + 400, 40); X.fillStyle = '#24222c'; X.fillRect(-200, 560, W + 400, 300);
  X.save(); X.setLineDash([60, 50]); X.lineDashOffset = scroll; line(-200, 650, W + 200, 650, 6, '#d8c070'); X.restore();
  for (let i = -1; i < 5; i++) { const x = ((i * 420 - scroll) % 1680 + 1680) % 1680 - 200; streetLamp(x, 540, c.t + i, undefined, 300); }
}
function u7_vanRear(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-130, -240, 260, 210, 10); fs('#b9b4a6', 4); line(0, -236, 0, -34, 3); rr(-130, -40, 260, 22, 4); fs('#3a3f48');
  for (const k of [-1, 1]) { rr(k * 110 - 12, -90, 24, 36, 4); fs('#e03a30', 2); glow(k * 110, -72, 60, 'rgba(255,40,30,A)', 0.8); rr(k * 100 - 22, -18, 44, 30, 6); fs('#1a1a1a', 2); } X.restore(); }
def('van_road:van_side', c => {   // profile: the van passing left to right under the street lamps, riding very low
  const milk = c.start >= c.w('biggest') - 0.4, scroll = c.t * 380;
  u7_road(c, scroll); const vx = lerp(420, 760, c.u);
  if (milk) { const mx = lerp(1500, -300, clamp(c.tc / 2.6)); milkFloat(mx, 620, 1.0, -1); }
  shadowAt(vx, 714, 440); van(vx, 710, 1.55, 1, { col: '#b9b4a6', sag: 1.8, lights: 1, tail: 1 }); for (let i = 0; i < 4; i++) line(vx - 220 - i * 40, 690 - i * 6, vx - 260 - i * 40, 690 - i * 6, 3, 'rgba(255,255,255,.25)');
  if (!milk) { tag(640, 110, '', 0); counter(640, 110, 26000000, clamp(c.since('about') / 1.0), 72, '#f2c14e', '£'); tag(640, 180, 'ABOUT', c.since('about') / 0.35, 22); }
  else { tag(640, 100, 'THE BIGGEST ROBBERY IN BRITISH HISTORY', c.since('biggest') / 0.35, 28); tag(640, 160, '(AT THE TIME)', c.since('time') / 0.35, 22); }
}, { push: [1.0, 1.04], focus: [640, 560] });
def('van_road:van_rear', c => {   // from behind: tail lights shrinking down the road toward the sunrise
  const g = X.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, '#1a2440'); g.addColorStop(1, '#e8a070'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, 560); glow(640, 340, 300, 'rgba(255,200,120,A)', 0.4);
  X.fillStyle = '#24222c'; X.fillRect(-200, 340, W + 400, 600); poly([[600, 340], [680, 340], [1300, 720], [-20, 720]]); fs('#3a3842', 0);
  X.save(); X.setLineDash([40, 40]); X.lineDashOffset = c.t * 80; line(640, 340, 640, 720, 6, '#d8c070'); X.restore();
  for (let i = 0; i < 6; i++) { const u = ((c.t * 0.3 + i / 6) % 1), sc = lerp(0.1, 1.4, u * u); for (const k of [-1, 1]) { const x = 640 + k * lerp(50, 760, u * u), y = lerp(340, 760, u * u); line(x, y, x, y - 300 * sc, 6 * sc + 1); glow(x - k * 20 * sc, y - 300 * sc, 120 * sc, 'rgba(255,150,40,A)', 0.4); } }
  const u = ease(c.tc / c.dur); u7_vanRear(640, lerp(700, 380, u), lerp(1.3, 0.22, u), c.t);
  tag(640, 110, 'GONE BEFORE BREAKFAST', c.since('gone') / 0.35, 32);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('van_road:van_cab', c => {   // a masked driver's eyes in the rear-view mirror; rain and wipers on the windscreen
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2440'); g.addColorStop(1, '#8a5a5a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 4; i++) { const x = ((i * 400 - c.t * 300) % 1600 + 1600) % 1600 - 200; glow(x, 360, 120, 'rgba(255,150,40,A)', 0.35); }
  for (let i = 0; i < 40; i++) { circ(rnd(i) * W, rnd(i + 20) * 520, 3 + rnd(i + 5) * 3); fs('rgba(200,215,235,.35)', 0); }
  for (const k of [0, 1]) { const a = -Math.PI / 2 + Math.sin(c.t * 2.4 + k * 0.3) * 1.1; line(300 + k * 680, 600, 300 + k * 680 + Math.cos(a) * 420, 600 + Math.sin(a) * 420, 7, '#111'); }
  X.fillStyle = '#1c1c22'; X.fillRect(-200, 560, W + 400, 300); X.fillRect(-200, -200, W + 400, 230); line(640, 30, 640, 80, 10, '#111');
  rr(420, 70, 440, 150, 20); fs('#2a2a2e', 5); X.save(); rr(434, 84, 412, 122, 14); X.clip(); X.fillStyle = '#3a4252'; X.fillRect(434, 84, 412, 122);
  const look = Math.sin(c.t * 1.6) > 0.5 ? 1 : 0; X.translate(640, 300); X.scale(1.7, 1.7); circ(0, -110, 70); fs('#23232b'); rr(-46, -128, 92, 30, 15); fs('#e8b98f', 2.5); for (const k of [-1, 1]) { ell(k * 19 + look * 6, -113, 5, 6.5); fs(INK, 0); } X.restore();
  rr(434, 84, 412, 122, 14); fs(null, 3); circ(600, 600, 150); X.lineWidth = 26; X.strokeStyle = '#2a2a2e'; X.stroke(); line(600, 600, 470, 640, 18, '#2a2a2e'); line(600, 600, 730, 640, 18, '#2a2a2e'); circ(600, 600, 34); fs('#2a2a2e', 3);
  tag(640, 300, "IN TODAY'S MONEY", c.since('today') / 0.35, 26); if (c.since('money') > 0) counter(640, 380, 90000000, clamp(c.since('about') / 0.9), 64, '#f2c14e', '~£');
}, { push: [1.0, 1.06], focus: [640, 160] });
def('van_road:newsstand', c => {   // a dawn newsstand: bundles of papers thumped down, the board reads CRIME OF THE CENTURY
  const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b3656'); g.addColorStop(1, '#e8b27a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  X.fillStyle = '#5a5250'; X.fillRect(-200, 600, W + 400, 200); skyline(600, '#3a3448', 3, 0.1);
  rr(300, 220, 680, 380, 6); fs('#2d5a45', 4); poly([[260, 220], [1020, 220], [990, 160], [290, 160]]); fs('#c0392b', 4); for (let i = 0; i < 9; i++) { poly([[290 + i * 80, 220], [330 + i * 80, 220], [310 + i * 80, 250]]); fs('#f4efe2', 2); }
  rr(330, 270, 620, 180, 4); fs('#3a3f48', 3); for (let i = 0; i < 5; i++) paper(390 + i * 120, 360, 90, 140, (i - 2) * 0.04, 4);
  bigText(640, 190, 'NEWS', 34, '#f4efe2', 'center', 'Anton'); glow(640, 360, 300, 'rgba(255,214,140,A)', 0.3);
  rr(1040, 380, 180, 230, 6); fs('#f4efe2', 4); line(1050, 610, 1070, 660, 5); line(1210, 610, 1190, 660, 5);
  if (c.since('crime') > 0) { bigText(1130, 440, 'CRIME', 44, '#111', 'center', 'Anton'); bigText(1130, 495, 'OF THE', 30, '#111', 'center', 'Anton'); bigText(1130, 552, 'CENTURY', 40, '#c0392b', 'center', 'Anton'); }
  else bigText(1130, 495, 'LATE', 40, '#111', 'center', 'Anton');
  for (let i = 0; i < 3; i++) { const st = 0.15 + i * 0.5, u = clamp((c.tc - st) / 0.3), y = lerp(-100, 640, u * u) - (u >= 1 ? Math.max(0, Math.sin((c.tc - st - 0.3) * 18)) * 12 * Math.exp(-(c.tc - st - 0.3) * 5) : 0);
    if (c.tc < st) continue; X.save(); X.translate(380 + i * 140, y); rr(-60, -50, 120, 50, 4); fs('#efeadb', 3); line(0, -50, 0, 0, 3, '#8a6a44'); line(-60, -26, 60, -26, 3, '#8a6a44'); X.restore(); }
  tag(640, 100, 'THE PAPERS', c.since('papers') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [800, 420] });

// ================================================================ no_gold
function u7_cellDoor(c, slamAt) {   // a steel cell door, front-on; slamAt = time it bangs shut (or null = already shut)
  if (slamAt != null) u7_shake(c, slamAt + 0.2, 14, 0.4);
  room(520, '#9aa89a', '#3a3f42'); X.fillStyle = '#4a5a5a'; X.fillRect(-200, 300, W + 400, 220); line(-200, 300, W + 200, 300, 4);
  rr(430, 70, 420, 470, 6); fs('#1a1d22'); const close = slamAt == null ? 1 : ease((c.t - slamAt) / 0.2), w = lerp(70, 400, close);
  rr(440, 80, w, 450, 4); fs('#5a6470', 4); if (close > 0.9) { for (let r = 0; r < 6; r++) for (const k of [0, 1]) { circ(462 + k * 356, 104 + r * 78, 6); fs('#3a4450', 2); } rr(560, 160, 160, 50, 4); fs('#2a3038', 3); rr(780, 290, 30, 80, 6); fs('#3a4450', 3); }
  ceilingLamp(640, c.t, 1, '#3a4450', 0); if (slamAt != null && c.t > slamAt + 0.2 && c.t < slamAt + 0.35) glow(640, 300, 600, 'rgba(255,255,255,A)', 0.25);
}
def('no_gold:vault_shelves', c => {   // bare shelves; one paper label stirring in a draught
  setVault(c.t, { empty: true }); X.save(); X.translate(820, 270); X.rotate(Math.sin(c.t * 5) * 0.35); rr(-4, 0, 70, 46, 3); fs('#f4efe2', 2.5); line(8, 16, 56, 16, 2, 'rgba(0,0,0,.3)'); line(8, 28, 46, 28, 2, 'rgba(0,0,0,.3)'); X.restore();
  stamp(850, 520, 'CASE CLOSED', c.since('closed') / 0.6, '#c0392b', -0.12, 50); tag(850, 640, 'EXCEPT FOR ONE THING', c.since('except') / 0.35, 26);
}, { push: [1.0, 1.08], focus: [800, 330] });
def('no_gold:cell_door', c => { u7_cellDoor(c, c.start); tag(640, 620, '2 MEN IN PRISON', c.since('prison') / 0.35, 30); }, { push: [1.0, 1.03], focus: [640, 300] });
def('no_gold:desk_top', c => {   // the £26m stack from the hook, now a dotted outline: empty
  deskTop('#2f5a45', c.t); X.save(); X.setLineDash([10, 10]); X.lineDashOffset = -c.t * 20; let k = 0;
  for (let row = 0; k < 21; row++) { const per = Math.max(1, 6 - row); for (let i = 0; i < per && k < 21; i++, k++) { const x = 640 + (i - (per - 1) / 2) * 97, y = 560 - 12.6 - row * 30.6; X.save(); X.translate(x, y); X.scale(0.9, 0.9); poly([[-60, 18], [60, 18], [46, -14], [-46, -14]]); X.lineWidth = 3; X.strokeStyle = 'rgba(242,193,78,.7)'; X.stroke(); X.restore(); } }
  X.restore(); bigText(640, 150, '£26,000,000', 72, 'rgba(242,193,78,.35)'); bigText(640, 360, '?', 90 + 10 * Math.sin(c.t * 4), '#f2c14e', 'center', 'Anton');
  tag(640, 240, 'THE GOLD: NOWHERE', c.since('nowhere') / 0.35, 30);
}, { push: [1.0, 1.04] });

// ================================================================ security
def('security:estate_wide', c => {   // the same frame, later: a double fence, cameras, a guard checking a driver's ID at the gate
  setUnit7Ext(c.t, { later: true }); u7_camera(330, 250, 0.6, Math.sin(c.t * 0.8) * 0.4, c.t);
  shadowAt(220, 652, 260); van(220, 650, 0.7, 1, { col: '#3b4a5e', lights: 1 }); rr(330, 560, 8, 90, 2); fs('#ddd'); X.save(); X.translate(334, 570); X.rotate(-0.05); rr(0, -6, 300, 12, 4); fs('#d0392b', 2); X.restore();
  shadowAt(420, 652, 80); u7_guard({ x: 420, y: 650, s: 0.55, face: -1, pose: 'write', t: c.t, hold: (x, y) => { rr(x - 14, y - 22, 28, 36, 3); fs('#f4efe2', 2); } });
  tag(640, 100, "BRINK'S-MAT CHANGED A FEW THINGS", c.since('changed') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 400] });
def('security:estate_fence', c => {   // close: a new double fence with razor wire and a camera on a pole, panning
  nightSky('#0d1424', '#1f2a3d', 20); X.fillStyle = '#151b27'; X.fillRect(-200, 600, W + 400, 300); setUnit7Ext; rr(250, 330, 780, 270, 4); fs('#3a4252');
  for (const [y0, col, lw] of [[150, '#55607a', 2], [200, '#7a86a0', 3]]) { X.strokeStyle = col; X.lineWidth = lw; for (let i = -2; i < 30; i++) { X.beginPath(); X.moveTo(i * 50, y0); X.lineTo(i * 50 + 400, y0 + 520); X.moveTo(i * 50, y0); X.lineTo(i * 50 - 400, y0 + 520); X.stroke(); } line(-200, y0, W + 200, y0, 6, col); for (let i = 0; i < 6; i++) line(i * 260, y0, i * 260, 720, 10, col);
    for (let i = 0; i < 26; i++) { circ(i * 52, y0 - 26, 24); X.lineWidth = 2; X.strokeStyle = col; X.stroke(); } }
  line(1060, 720, 1060, 120, 14, '#3a3f48'); u7_camera(1060, 100, 1.4, Math.sin(c.t * 0.9) * 0.5, c.t);
  tag(560, 100, 'HOW WEAK THE SECURITY HAD BEEN', c.since('weak') / 0.35, 28);
}, { push: [1.0, 1.06], focus: [900, 300] });
const u7_LAND = [   // rough invented continents in a 1000x520 frame (left = Americas)
  [[80, 80], [260, 60], [330, 120], [300, 200], [240, 250], [200, 300], [160, 260], [100, 200], [60, 130]],
  [[230, 300], [300, 320], [320, 380], [280, 470], [250, 500], [235, 420], [215, 350]],
  [[460, 90], [540, 70], [570, 110], [520, 150], [470, 150], [450, 120]],
  [[470, 180], [580, 170], [610, 240], [580, 340], [540, 400], [510, 360], [480, 270], [450, 220]],
  [[560, 70], [800, 60], [900, 120], [860, 200], [780, 260], [700, 240], [620, 200], [580, 150]],
  [[800, 360], [900, 350], [920, 410], [860, 440], [800, 420]]];
def('security:map_world', c => {   // padlocks appear on airports around the world, one after another
  deskTop('#2f5a45', c.t); X.save(); X.translate(140, 100); rr(0, 0, 1000, 520, 8); fs('#e8dcc0', 3);
  for (const L of u7_LAND) { poly(L); fs('#c9b48a', 2.5); }
  const ap = [[470, 115], [205, 155], [140, 190], [800, 170], [770, 230], [870, 395], [560, 360], [590, 215], [500, 120], [265, 395]];
  ap.forEach(([x, y], i) => u7_padlock(x, y, 1.1, (c.tc - i * 0.18) / 0.3)); X.restore();
  tag(640, 660, 'AIRPORTS REVIEWED HOW THEY GUARDED CARGO', c.since('reviewed') / 0.35, 26);
}, { push: [1.0, 1.04] });
def('security:heathrow_high', c => {   // an armoured van with an escort car
  u7_apron(c, { van: lerp(80, 620, c.u), escort: true }); tag(640, 110, 'ESCORTED', c.tc / 0.35 - 0.3, 30);
}, { push: [1.0, 1.08], focus: [420, 520] });

// ================================================================ dawn
def('dawn:estate_wide', c => {   // the opening frame at dawn; the fox trots the other way (right to left)
  setUnit7Ext(c.t, { dawn: true, lit: false }); const fx = lerp(1380, -100, clamp((c.t - c.start) / 3.6)); fox(fx, 606, 0.9, -1, c.t * 9);
  gull(lerp(1100, 200, c.u), 140, 0.7, c.t);
  if (c.start < c.w('more') - 0.3) { tag(330, 100, 'CAME FOR CASH', c.since('cash') / 0.35, 28); tag(860, 100, 'FOUND 3 TONS OF GOLD', c.since('found') / 0.35, 28); }
  else tag(640, 100, 'MORE THAN 40 YEARS ON', c.since('forty') / 0.35, 32);
}, { push: [1.07, 1.0], focus: [675, 380] });
def('dawn:cell_door', c => {
  u7_cellDoor(c, null); tag(1060, 160, 'PRISON', c.since('prison') / 0.35, 28); tag(1060, 240, 'CAREERS SUNK', c.since('sank') / 0.35, 28); tag(1060, 320, 'THE LAW CHANGED', c.since('changed') / 0.35, 28);
}, { push: [1.0, 1.05], focus: [640, 300] });
def('dawn:desk_top', c => {   // the law textbook, open (pages ruffle)
  deskTop('#2f5a45', c.t); X.save(); X.translate(640, 380); rr(-470, -250, 940, 500, 12); fs('#5a2a22', 4);
  for (const k of [-1, 1]) { rr(k < 0 ? -450 : 0, -232, 450, 464, 4); fs('#f4efe2', 2.5); }
  bigText(-225, -190, 'CRIMINAL LAW', 34, '#222', 'center', 'Anton'); bigText(-225, -140, 'CHAPTER 9: HANDLING', 22, '#444');
  for (let i = 0; i < 8; i++) line(-420, -100 + i * 36, -40 - (i % 3) * 40, -100 + i * 36, 3, 'rgba(0,0,0,.25)');
  bigText(225, -190, 'CASE STUDY', 30, '#222', 'center', 'Anton'); rr(80, -150, 290, 150, 4); fs('#efe6cc', 2); X.save(); X.translate(225, -60); X.scale(1.2, 1.2); goldBar(0, 0, 1); X.restore();
  for (let i = 0; i < 5; i++) line(40, 40 + i * 36, 410 - (i % 2) * 60, 40 + i * 36, 3, 'rgba(0,0,0,.25)');
  line(0, -232, 0, 232, 3, 'rgba(0,0,0,.35)'); X.beginPath(); X.moveTo(10, 232); X.quadraticCurveTo(30 + Math.sin(c.t * 2) * 20, 300, 10 + Math.sin(c.t * 2.6) * 30, 330); X.lineWidth = 12; X.strokeStyle = '#c0392b'; X.stroke();
  const turn = ((c.t * 0.5) % 1); if (turn < 0.4) { const k = Math.sin(turn / 0.4 * Math.PI); X.beginPath(); X.moveTo(450 - 80 * k, 232); X.lineTo(450, 232 - 80 * k); X.lineTo(450, 232); X.closePath(); fs('#e8e0c8', 2); } X.restore();
  tag(640, 70, 'IN LAW TEXTBOOKS', c.since('textbooks') / 0.35, 30);
}, { push: [1.0, 1.05] });
def('dawn:estate_low', c => {   // from the puddle at dawn: a plane crosses the reflected sky
  u7_puddle(() => { setUnit7Ext(c.t, { dawn: true, lit: false }); plane(lerp(-300, 1500, clamp((c.tc + 0.2) / 3.0)), 110, 1.3, 1, c.t); }); u7_ripples(c.t);
  tag(640, 640, 'STILL OUT THERE', c.since('still') / 0.35, 32); tag(1040, 100, 'SOMEWHERE.', c.since('somewhere') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 420] });
