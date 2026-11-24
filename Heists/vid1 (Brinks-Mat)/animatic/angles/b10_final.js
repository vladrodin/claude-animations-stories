// b10_final (17 Nov): rollout batch 5, the last painted places. The desk insert stage (dk_top), Noye's house through its gates
// (ny_gate), the garden at night (ny_garden) and the House of Commons from the gallery (cm_wide) redrawn on painted plates, the
// same way as b8_court.js / b9_trail.js: the old place helpers (deskTop, pl_noyeHouse/pl_gate/pl_driveMid, dk_gate, pl_garden,
// law_commons, pl_commons, dk_commons) are replaced and the shots that drew their own rooms are re-defined with the same action,
// tags and timing. Close-ups keep their own drawing over a blurred crop of the painting.
// Loaded only by index_plates.html, right after b9 (uses plBg, IMG, b8_above, b8_lampLife, b8_motes, b9_steam). Prefix b10_.
// Plate coordinates = screen units at zoom 1, measured on each painting with a 40 px grid.

const B10_PL = ['dk_top', 'ny_gate', 'ny_garden', 'cm_wide'];
for (const n of B10_PL) { IMG[n] = new Image(); IMG[n].src = `../art/img/${n}.jpg`; }
window.platesReady = Promise.all([window.platesReady, ...B10_PL.map(n => new Promise(r => { if (IMG[n].complete) r(); else { IMG[n].onload = r; IMG[n].onerror = r; } }))])
  .then(() => b10_openGate());
const B10_DBG = /b10dbg/.test(location.search);
function b10_view(z, px, py, fn) { X.save(); X.translate(640, 360); X.scale(z, z); X.translate(-px, -py); fn(); X.restore(); }   // draw in plate coords under a plBg zoom
function b10_clipPoly(pts, fn) { X.save(); X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.clip(); fn(); X.restore(); }
const b10_fl = t => 0.5 + 0.5 * Math.sin(t * 7.3) * Math.sin(t * 2.9 + 1);

// =========================================================== THE DESK (top-down insert stage)
// dk_top: gold border of the leather inset x 42..1240, y 33..638 (wood rim outside it); brass lamp base (40,60), the shade's lit mouth
//         (200,70); folder corner x 1150..1280, y 0..180; mug of tea centre (1221,626) r 50, handle (1255,560); pencil + paperclip (20..110, 560..720).
// The old inset was 90..1190 x 40..680 (cards are laid out for it): z 1.06 about (641,336) puts the painted inset at 6..1276 x 35..682.
const B10_TINT = { '#5a3e28': 0.7, '#5a3a22': 0.75, '#3e2c20': 0.7 };   // the brown-desk moods: same painting, leather tinted
deskTop = function (col = '#2f5a45', t = 0, lamp = true) {
  // wood past the painting's edges, for the shots that pan the desk camera into a corner (recap, dk_cam)
  X.fillStyle = '#3c2617'; X.fillRect(-1400, -1400, W + 2800, H + 2800); for (let i = -40; i < 70; i++) line(-1400, i * 28, W + 1400, i * 28 + 4 + Math.sin(i) * 6, 2, 'rgba(0,0,0,.16)');
  plBg('dk_top', 1.06, 641, 336);
  const tint = B10_TINT[col];
  if (tint) { X.save(); X.globalCompositeOperation = 'color'; X.globalAlpha = tint; X.fillStyle = col; X.fillRect(-1400, -1400, W + 2800, H + 2800); X.restore(); shade(0.12); }
  if (lamp) { glow(175, 85, 560, 'rgba(255,214,140,A)', 0.10 + 0.03 * b10_fl(t)); b8_motes(t, 130, 70, 520, 380, 10, 0.28); }
  else shade(0.22);
  b9_steam(1236, 636, t, 2, 12, 0.16, 4);   // the tea, bottom-right corner
};

// =========================================================== NOYE'S HOUSE THROUGH THE GATES
// ny_gate: gate leaves: left hinge x 362, meeting stile x 627, right hinge x 880; spike tips y ~312 at the hinges, ~283 at the middle;
//          top rail y ~322 (hinge) -> ~300 (middle); bottom rail y 485, ground bar y 512; lock box (565..655, 415..452);
//          brick pillars x 258..358 and 885..990 (caps y 200..265), pillar lamps (295,340) (943,340);
//          house front x 555..870, y 55..262, front door x 716..738 (y 214..262), porch lamp (727,205); garage x 985..1100 (doors y 210..258);
//          drive: inside the gates it widens from ~(600..800, 290) to (440..880, 515); gravel apron y 520..575; lane y 580..720;
//          side gate in the right wall x 1085..1180, y 320..510. Scale: a man by the door ~70 px tall; at the gates ~120.
// 'ny_gate_open' = the same painting with the gate bars taken out (a grey-level closing: lighten/darken shifted copies), so the
// code leaves can stand open at the pillars and swing shut over it.
function b10_openGate() {
  const im = IMG.ny_gate; if (!im || !im.naturalWidth) return;
  const cv = document.createElement('canvas'); cv.width = W + 40; cv.height = H + 23; const g = cv.getContext('2d'); g.drawImage(im, 0, 0, cv.width, cv.height);
  const x0 = 358 + 20, y0 = 266 + 11, w = 530, h = 262, k = 6;
  const mk = () => { const b = document.createElement('canvas'); b.width = w; b.height = h; return b; };
  let a = mk(); a.getContext('2d').drawImage(cv, x0, y0, w, h, 0, 0, w, h);
  const morph = (src, op, horiz) => { const b = mk(), gb = b.getContext('2d'); gb.drawImage(src, 0, 0); gb.globalCompositeOperation = op;
    for (let d = -k; d <= k; d++) if (d) gb.drawImage(src, horiz ? d : 0, horiz ? 0 : d); gb.globalCompositeOperation = 'source-over'; return b; };
  a = morph(morph(morph(morph(a, 'lighten', true), 'lighten', false), 'darken', true), 'darken', false);
  // the lock box (x 565..655, y 415..452) is too big to close away: cover it with the drive just above it
  { const tmp = mk(); tmp.getContext('2d').drawImage(a, 0, 0); a.getContext('2d').drawImage(tmp, 562 - 358, 368 - 266, 98, 44, 562 - 358, 410 - 266, 98, 44); }
  // feather the top edge into the lawn, then paste back softened
  const m = mk(), gm = m.getContext('2d'); gm.filter = 'blur(1.5px)'; gm.drawImage(a, 0, 0); gm.filter = 'none'; gm.globalCompositeOperation = 'destination-in';
  const gr = gm.createLinearGradient(0, 0, 0, 18); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); gm.fillStyle = gr; gm.fillRect(0, 0, w, h);
  g.drawImage(m, x0, y0); IMG.ny_gate_open = cv;
}
// one gate leaf: hinge x xh, meeting x xm; th = swing angle (0 shut, ~1.35 open, swinging in toward the house)
function b10_leaf(xh, xm, th) {
  const L = xm - xh, hz = 250, q = u => 1 / (1 + 0.85 * Math.sin(th) * u), xu = u => xh + L * u * Math.cos(th) * q(u);
  const yy = (y, u) => hz + (y - hz) * q(u), topY = u => 322 - 22 * u * u, tipY = u => 312 - 29 * u * u;
  X.lineCap = 'butt';
  const N = 13; for (let i = 0; i <= N; i++) { const u = i / N, x = xu(u), w = Math.max(1.5, 4.5 * q(u));
    line(x, yy(tipY(u) + 4, u), x, yy(512, u), w, '#121318');
    poly([[x - 3.5 * q(u), yy(tipY(u) + 8, u)], [x, yy(tipY(u) - 4, u)], [x + 3.5 * q(u), yy(tipY(u) + 8, u)]]); fs('#121318', 0); }
  const rail = (f, wd) => { X.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12; i ? X.lineTo(xu(u), yy(f(u), u)) : X.moveTo(xu(u), yy(f(u), u)); } X.lineWidth = wd; X.strokeStyle = '#121318'; X.stroke(); };
  rail(topY, 5); rail(u => topY(u) + 14, 3); rail(() => 485, 5); rail(() => 512, 6);
  for (let i = 0; i <= 36; i++) { const u = i / 36, x = xu(u); line(x, yy(487, u), x, yy(510, u), 2, '#121318'); }
  line(xu(0), yy(300, 0), xu(0), yy(514, 0), 7, '#121318'); line(xu(1), yy(290, 1), xu(1), yy(514, 1), 7, '#121318');
  if (xm > xh) { const u = 0.93; rr(xu(u) - 12 * q(u), yy(425, u), 26 * q(u), 27 * q(u), 2); fs('#1a1c22', 0); }
}
function b10_leaves(open) { const th = 1.38 * clamp(open); b10_leaf(362, 627, th); b10_leaf(880, 627, th); }
// the whole set: open 0..1 (1 = both leaves standing open at the pillars); o.car, o.bark
function b10_gateSet(c, o = {}) {
  const t = c.t, open = o.open || 0;
  plBg(open > 0.001 ? 'ny_gate_open' : 'ny_gate');
  if (o.car) { shadowAt(690, 300, 120, 0.4); car(690, 300, 0.6, 1, '#2a2f3a'); }
  // the dog behind the side gate: only its shadow, pacing
  X.save(); X.beginPath(); X.rect(1088, 322, 92, 188); X.clip(); dogShadow(1134 + Math.sin(t * 0.8) * 30, 508, 0.42, t); X.restore();
  if (o.bark && Math.sin(t * 5) > 0.3) bigText(1134, 296, 'WOOF', 22, 'rgba(241,230,200,.6)');
  if (open > 0.001) { b10_leaves(open); if (open < 0.06) { X.save(); X.globalAlpha = 1 - open / 0.06; X.beginPath(); X.rect(355, 270, 535, 255); X.clip(); plBg('ny_gate'); X.restore(); } }
  b8_lampLife(t, [[295, 340, 90], [943, 340, 90], [727, 205, 50], [1022, 205, 40], [1065, 205, 40]]);
}
pl_noyeHouse = function (t, o = {}) { b10_gateSet({ t }, { bark: o.bark }); };
pl_gate = function (close, t) { b10_leaves(1 - close); };
def('noye_house:noye_gate', c => {
  const closing = c.start >= c.w('gold') - 0.05;
  if (!closing) { b10_gateSet(c, { open: 1, car: 1, bark: 1 });
    tag(1000, 80, 'KENT', c.since('house') / 0.35, 28); tag(1000, 140, 'A BUSINESSMAN', c.since('businessman') / 0.35, 24); }
  else { b10_gateSet(c, { open: 1 - ease(clamp(c.tc / 1.4)), car: 1, bark: 1 }); tag(640, 80, 'TURNING GOLD INTO MONEY', c.since('gold') / 0.35, 28); }
}, { push: c => c.start >= c.w('gold') - 0.05 ? [1.0, 1.03] : [1.0, 1.12], focus: [640, 360] });
// Kent 1985 (map_trail): the gates shut, a van parked across the lane, its exhaust
dk_gate = function (c) {
  b10_gateSet(c, {}); const vx = lerp(250, 262, c.u), s = 1.3; van(vx, 712, s, 1, { lights: 0 });
  for (let i = 0; i < 2; i++) { const p = (c.t * 0.5 + i / 2) % 1; circ(vx - 160 * s - 6 - p * 30, 690 - p * 50, 6 + p * 8); fs(`rgba(200,200,210,${0.3 * (1 - p)})`, 0); }
};
// the drive inside the gates, by the front door: ny_gate_open at z 1.8 about (700,250); door on screen x 669..709, y 295..382
const B10_MID = [1.8, 700, 250];
pl_driveMid = function (t, o = {}) {
  plBg('ny_gate_open', ...B10_MID); b10_view(...B10_MID, () => { b10_leaves(1);
    if (o.doorOpen) { rr(716, 214, 22, 48, 1); fs('#e8c770', 0); glow(727, 245, 70, 'rgba(255,210,140,A)', 0.45); }
    b8_lampLife(t, [[943, 340, 90], [727, 205, 40]]); });
};
def('noye_house:noye_mid', c => {   // a man in a sheepskin coat gets out of a car, keys in hand
  pl_driveMid(c.t); car(360, 660, 2.0, 1, '#2a2f3a');
  const door = ease(c.tc / 0.6); X.save(); X.translate(470, 540); X.scale(1 - door * 0.6, 1); rr(0, -60, 90, 76, 6); fs('#2a2f3a'); rr(10, -54, 70, 28, 3); fs('#9fb6c9', 2); X.restore();
  const x = lerp(500, 640, ease((c.tc - 0.4) / 1.6)); shadowAt(x, 662, 120);
  person({ x, y: 660, s: 0.95, face: 1, walk: c.tc > 0.4 && c.tc < 2.0 ? c.t * 9 : 0, hair: 'short', hairCol: '#5a4030', col: '#a07a52', col2: '#f1e6c8', wide: true, t: c.t,
    hold: (hx, hy) => { const a = Math.sin(c.t * 10) * 0.4; X.save(); X.translate(hx, hy + 6); X.rotate(a); circ(0, 8, 9); fs(null, 3); rr(-3, 14, 6, 26, 2); fs('#c9c9c9', 2); rr(6, 14, 6, 20, 2); fs('#c9a24a', 2); X.restore(); } });
  X.save(); X.translate(x, 660); X.scale(0.95, 0.95); rr(-30, -148, 60, 16, 8); fs('#f1e6c8', 2.5); X.restore();
  tag(960, 330, 'KENNETH NOYE', clamp(c.tc / 0.35), 34); tag(960, 394, 'LATER CONVICTED OF HANDLING THE GOLD', clamp((c.tc - 0.2) / 0.35), 21);
  tag(960, 454, 'POLICE: THE MAN IN THE MIDDLE', c.since('middle') / 0.35, 21);
}, { push: [1.0, 1.05], focus: [640, 420] });
def('bars_found:noye_mid', c => {   // officers coming out of the house with boxes, out of the lit front door
  pl_driveMid(c.t, { doorOpen: true }); glow(1180, 300, 400, 'rgba(60,110,255,A)', 0.3 * (Math.sin(c.t * 9) > 0 ? 1 : 0.2));
  for (let i = 0; i < 3; i++) { const u = clamp((c.tc + i * 0.5) / 2.2), x = lerp(689, 300 + i * 290, u), y = lerp(384, 650, u), s = lerp(0.3, 0.85, u);
    shadowAt(x, y + 2, 100 * s); person({ x, y, s, face: i === 2 ? 1 : -1, pose: 'carry', walk: c.t * 8 + i, hair: 'cap', col: '#1c2540', badge: '#d8c070', t: c.t, hold: (hx, hy) => { rr(hx - 50, hy - 60, 100, 70, 4); fs('#b08a5a'); line(hx - 50, hy - 42, hx + 50, hy - 42, 2); } }); }
  if (Math.sin(c.t * 2.3) > 0.97) glow(1000, 400, 600, 'rgba(255,255,255,A)', 0.5);
  tag(640, 80, 'THE SEARCH', c.since('search') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 450] });

// =========================================================== THE GARDEN AT NIGHT (no figures, ever)
// ny_garden: moon (432,82) r 26; house back x 810..1250, y 150..425, lit windows; security floodlight under the extension eaves (1170,327),
//            wall lanterns (1108,345) (1240,345); lawn y > 425 (frosty, stripes run toward the bottom-left); hedge line y 365..425;
//            bare trees x 40..700 (y 140..380); foreground bushes bottom-left (0..330, 470..720) and bottom-right (880..1280, 480..720).
const B10_FLOOD = [1170, 328];
function b10_gardenLife(t, light) {
  // a cloud drifting over the moon
  const cx = 230 + ((t * 7) % 520); X.save(); X.globalAlpha = 0.55; for (const [dx, dy, rx, ry] of [[0, 0, 70, 12], [40, -8, 50, 10], [-45, 6, 40, 8]]) { ell(cx + dx, 92 + dy, rx, ry); X.fillStyle = '#15204a'; X.fill(); } X.restore();
  // cloud shadows sliding over the lawn, wind in the hedge tops
  for (let i = 0; i < 3; i++) { const x = ((t * 22 + i * 520) % 1700) - 300; X.save(); X.globalAlpha = 0.12; ell(x, 520 + i * 60, 260, 40); X.fillStyle = '#000814'; X.fill(); X.restore(); }
  // frost glinting on the grass
  for (let i = 0; i < 46; i++) { const x = 60 + rnd(i * 3 + 1) * 1160, y = 440 + rnd(i * 5 + 2) * 270, tw = Math.max(0, Math.sin(t * 2.2 + i * 1.7)); if (tw < 0.6) continue;
    const r = 1.2 + 1.8 * (tw - 0.6) / 0.4; circ(x, y, r); fs(`rgba(225,240,255,${0.75 * tw})`, 0); line(x - r * 2.2, y, x + r * 2.2, y, 1, `rgba(225,240,255,${0.4 * tw})`); }
  if (light > 0) {   // the security light: a hard white cone down onto the lawn and a pool where it lands
    const [lx, ly] = B10_FLOOD; X.save(); X.globalCompositeOperation = 'lighter';
    X.beginPath(); X.moveTo(lx - 8, ly + 2); X.lineTo(lx + 8, ly + 2); X.lineTo(1290, 690); X.lineTo(720, 690); X.closePath();
    const g = X.createLinearGradient(lx, ly, 960, 640); g.addColorStop(0, `rgba(235,240,255,${0.32 * light})`); g.addColorStop(1, 'rgba(235,240,255,0.02)'); X.fillStyle = g; X.fill();
    ell(1000, 590, 300, 85); const g2 = X.createRadialGradient(1000, 590, 10, 1000, 590, 300); g2.addColorStop(0, `rgba(230,240,255,${0.28 * light})`); g2.addColorStop(1, 'rgba(230,240,255,0)'); X.fillStyle = g2; X.fill();
    X.restore(); rr(lx - 9, ly - 5, 18, 10, 3); fs('#fffbe8', 1.5); glow(lx, ly, 110, 'rgba(240,245,255,A)', 0.9 * light);
  }
}
pl_garden = function (t, light = 0) { plBg('ny_garden'); b10_gardenLife(t, light); };
def('garden_night:garden_wide', c => {   // the old cue searched 'was' from 532.96 and found the one in the noye_house shot, so every wide was lit:
  const lit = c.start >= c.w('was', c.sh.start) - 0.05; pl_garden(c.t, lit ? 0.95 + 0.05 * Math.sin(c.t * 40) : 0);   // now only after the light clicks on
  if (lit) for (let i = 0; i < 3; i++) { const u = (c.t * 0.25 + i / 3) % 1; X.save(); X.translate(lerp(900, 100, u), 470 + Math.sin(c.t * 3 + i) * 30 + u * 120); X.rotate(c.t * 3 + i); ell(0, 0, 8, 4); fs('#3a3020', 1.5); X.restore(); }
  else tag(640, 80, '26 JAN 1985', c.since('twenty-six') / 0.35, 30);
}, { push: [1.0, 1.04], focus: [640, 420] });
def('garden_night:garden_low', c => {   // LowAngle across the frosty grass toward the bare trees: the lower middle of the painting, grass up close
  const V = [1.6, 600, 470]; plBg('ny_garden', ...V); b10_view(...V, () => b10_gardenLife(c.t, 0));
  for (let i = 0; i < 70; i++) { const x = i * 20 - 20 + rnd(i) * 10, h = 60 + rnd(i + 4) * 110, sw = Math.sin(c.t * 1.8 + i * 0.4) * 12; X.beginPath(); X.moveTo(x - 8, 730); X.quadraticCurveTo(x + sw * 0.5, 730 - h * 0.6, x + sw, 730 - h); X.quadraticCurveTo(x + sw * 0.5 + 4, 730 - h * 0.5, x + 8, 730); X.fillStyle = '#0b1214'; X.fill(); circ(x + sw, 730 - h, 2.2); fs(`rgba(220,235,255,${0.4 + 0.4 * Math.abs(Math.sin(c.t + i))})`, 0); }
  tag(640, 80, 'TWO UNDERCOVER OFFICERS', c.since('two') / 0.35, 26);
}, { push: [1.0, 1.04], focus: [640, 500] });
def('garden_night:garden_light', c => {   // the security light clicks on: close on the house wall under the eaves
  const V = [2.4, 1030, 330]; plBg('ny_garden', ...V);
  const on = c.tc > 0.5 ? 1 : 0, [lx, ly] = [640 + (B10_FLOOD[0] - V[1]) * V[0], 360 + (B10_FLOOD[1] - V[2]) * V[0]];
  X.save(); X.translate(lx, ly); rr(-4, -34, 8, 22, 2); fs('#3a3a40', 2); X.rotate(0.35); rr(-26, -16, 52, 30, 5); fs('#d0d0d0', 2.5); rr(-20, -10, 40, 18, 3); fs(on ? '#fffbe8' : '#4a4a4a', 2); X.restore();
  if (on) { glow(lx, ly, 520, 'rgba(255,255,240,A)', 0.5); X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.moveTo(lx - 22, ly + 12); X.lineTo(lx + 22, ly + 12); X.lineTo(1300, 760); X.lineTo(300, 760); X.closePath(); X.fillStyle = 'rgba(255,255,240,.16)'; X.fill(); X.restore(); }
  if (c.tc > 0.5 && c.tc < 0.8) bigText(lx - 110, ly - 80, 'click', 28, 'rgba(241,230,200,.8)');
}, { push: [1.0, 1.05], focus: [900, 360] });

// =========================================================== THE HOUSE OF COMMONS (from the gallery)
// cm_wide: vanishing point ~(640,140); red lines on the carpet (360,642)->(530,325) and mirrored (920,642)->(750,325);
//          Speaker's chair x 600..685, y 225..320; table x 540..750, top y 360..500 (mace 560..720, y 462); front rail/bar y 640..720;
//          left benches (right side mirrored about x 640), hip lines (seat middles) and the back rail of the row in front:
//          row A (by the aisle) (235,602)->(470,327), gangway gap x 392..428; row B (120,473)->(420,282), back rail of A (120,535)->(333,378);
//          row C (0,420)->(330,250), back rail of B (120,380)->(253,325). Scale: s = 0.0006 x distance to the vanishing point.
const B10_VP = [640, 140], B10_K = 0.0006;
const B10_ROWS = [   // drawn far rows first; xs = seat positions along the left side
  { hip: [0, 420, 330, 250], rail: [120, 380, 253, 325], xs: [40, 85, 130, 175, 215, 255, 290] },
  { hip: [120, 473, 420, 282], rail: [120, 535, 333, 378], xs: [135, 180, 225, 268, 308, 350, 385] },
  { hip: [235, 602, 470, 327], rail: null, xs: [262, 300, 335, 368, 438, 462] },
];
const b10_onLine = ([x0, y0, x1, y1], x) => y0 + (y1 - y0) * (x - x0) / (x1 - x0);
function b10_mps(t, o = {}) {
  let k = 0;
  B10_ROWS.forEach((row, r) => {
    for (const side of [-1, 1]) {   // -1 = left benches (facing right), 1 = right benches (mirrored)
      const M = x => side < 0 ? x : 1280 - x, draw = () => { const xs = row.xs.slice().reverse();
        for (const x0 of xs) { const y = b10_onLine(row.hip, x0), x = M(x0), s = B10_K * Math.hypot(x - B10_VP[0], y - B10_VP[1]), id = k++, sd = rnd(id * 7 + 3);
          if (o.skip && o.skip(x, y, r)) continue;
          person({ x, y, s, pose: 'sit', face: -side, hair: ['short', 'grey', 'bald', 'side', 'bob'][Math.floor(sd * 5)], hairCol: '#3a2a1a', col: ['#2a2f3a', '#3d3d4a', '#4a3a2c', '#2c3f63'][Math.floor(rnd(id + 11) * 4)], col2: '#efeadb',
            t: t + id, mouth: o.murmur && id % 3 === 0 ? 'talk' : '', eyes: o.laugh === id ? 'shut' : 'dot' });
          const hy = y - 150 * s;   // just above the head
          if ((o.wave && id % 3 === 1) || (o.papers && sd < 0.45)) { const a = Math.sin(t * 8 + id * 2) * 0.35; X.save(); X.translate(x + 26 * s * -side, hy - Math.abs(Math.sin(t * 8 + id)) * 30 * s); X.rotate(a); rr(-24 * s, -32 * s, 48 * s, 60 * s, 2); fs('#f4efe2', 1.5); X.restore(); }
          if (o.laugh === id) { mitten(x + 6 * s, y - 120 * s, SKIN); mitten(x + 16 * s, y - 128 * s, SKIN); }
          if (B10_DBG) { circ(x, y, 3); fs('#f0f', 0); }
        } };
      if (!row.rail) draw(); else { const [a, b, c2, d] = row.rail, R = [M(a), b, M(c2), d], xl = side < 0 ? -200 : 1480, xr = side < 0 ? 700 : 580;
        b10_clipPoly([[xl, -200], [xl, b10_onLine(R, xl)], [xr, b10_onLine(R, xr)], [xr, -200]], draw); }
      if (B10_DBG) { const h = row.hip; line(M(h[0]), h[1], M(h[2]), h[3], 1, '#ff0'); if (row.rail) line(M(row.rail[0]), row.rail[1], M(row.rail[2]), row.rail[3], 1, '#0ff'); }
    }
  });
}
function b10_commons(t, o = {}) { plBg('cm_wide'); b10_mps(t, o); b8_lampLife(t, [[305, 25, 70], [970, 25, 70], [410, 85, 50], [860, 85, 50], [470, 120, 40], [800, 120, 40]]); }
law_commons = function (c, o = {}) { b10_commons(c.t, o); };
pl_commons = function (t, z, papers) { b10_commons(t, { papers }); };
// the MP on his feet: close on the left benches (blurred), the seated rows behind him softened too
const B10_CMP = [2.4, 330, 470];
function b10_mpBack(t, o = {}, standX = 640) {   // standX: where the standing MP is on screen; his own seat (row A) is left empty
  plBg('cm_wide', ...B10_CMP, 3, 0.12); const px = B10_CMP[1] + (standX - 640) / B10_CMP[0];
  X.save(); X.filter = 'blur(1.5px)'; b10_view(...B10_CMP, () => b10_mps(t, Object.assign({ skip: (x, y, r) => x > 640 || (r === 2 && Math.abs(x - px) < 52) }, o))); X.filter = 'none'; X.restore();
}
dk_commons = function (c, o = {}) {
  b10_mpBack(c.t); shadowAt(640, 720, 120);
  if (o.paper) person({ x: 640, y: 720, s: 1.5, pose: 'write', col: '#2a2e3a', col2: '#e8e2d3', tie: '#2a4a6a', hair: o.hair || 'grey', glasses: o.glasses, t: c.t, mouth: 'talk', hold: (x, y) => paper(x, y, 70, 90, 0.2, 4) });
  else person({ x: 640, y: 830, s: 2.2, pose: 'point', col: '#2a2e3a', col2: '#e8e2d3', tie: o.tie || '#2a5a3a', hair: o.hair || 'side', hairCol: o.hairCol || '#6b6b6b', t: c.t, mouth: 'talk', face: -1 });
};
def('parliament:commons_mp', c => {
  const n = law_n(c); b10_mpBack(c.t);
  if (n === 0) { shadowAt(640, 720, 120); person({ x: 640, y: 720, s: 1.5, pose: 'write', col: '#2a2e3a', col2: '#e8e2d3', tie: '#5a2a5a', hair: 'grey', t: c.t, mouth: 'talk', hold: (x, y) => paper(x, y, 70, 90, 0.2, 4) }); tag(640, 80, 'REGULATE PRIVATE SECURITY FIRMS?', law_p(c, 'regulate'), 28); return; }
  person({ x: 640, y: 830, s: 2.2, pose: 'point', col: '#2a2e3a', col2: '#e8e2d3', tie: '#5a2a5a', hair: 'grey', t: c.t, mouth: 'talk', face: -1 });
  tag(640, 80, "AT BRINK'S-MAT...", law_p(c, 'brinks'), 28); tag(1000, 620, '£26 MILLION OF BULLION', law_p(c, 'million'), 30);
}, { push: [1.0, 1.05], focus: [640, 360] });
def('bank:commons_mp', c => {   // an MP on his feet, pointing; the benches behind him wave their papers
  b10_mpBack(c.t, { papers: true }, 560);
  shadowAt(560, 712, 120); person({ x: 560, y: 710, s: 1.05, pose: 'point', face: 1, hair: 'side', hairCol: '#5a4030', col: '#2a2f3a', col2: '#efeadb', tie: '#8b2f2a', mouth: 'talk', t: c.t });
  tag(980, 120, 'ONE MP', c.since('mp') / 0.35, 30); tag(980, 180, 'USED IT AS HIS EXAMPLE', c.since('example') / 0.35, 26);
}, { push: [1.0, 1.06], focus: [560, 400] });
