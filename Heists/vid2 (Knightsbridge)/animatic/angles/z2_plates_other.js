// z2: painted plates for the other places (owner: plate agent 2). Loaded LAST (after z1_plates_kb.js). Prefix z2_ on every top-level name.
// Each set below keeps its option API; it draws the painting as the static background, then only the story/moving parts in code on top.
// A plate is mapped onto the 1280x720 stage by screen = plate * s + (x, y), plate units = the painting scaled to 1280x720.
// Anchors are MEASURED ON THE PAINTING (plate units, 40 px grid) and listed with each set.
//   office       -> ks_office        s 1.064, (-41, 30.5): desk top back edge 446 -> 505 (the code desk top 500), front edge 477 -> 538; calc 673..768 x 402..465;
//                                     clock (760,127) r 42; calendar 975..1067 x 113..218; kettle (1170,240); Latif's chair 565..712 (behind him)
//   italy_street -> k7_itStreet      s 1, (0, 62): door 693..850 x 267..538 -> 329..600 (K7_DOOR + the code floor 600); nameplate 877..986 x 331..388; shop glass 262..592 x 290..480
//   prison_room  -> k5_prison        s 1, (0, 22): judges' table 97..635 top 432 -> 454; small table 780..1008 top 444 -> 466, legs to 560; door 1060..1215 x 185..540; flag cloth 722..852 x 296..393
//   party_door   -> k2_party         s 1, (0, 75): door frame 520..760 top 262 -> 337; door glass 545..740 x 280..510; step 515 -> 590; pavement 520..565 -> 595..640; road below
//   ascoli       -> ks_ascoli        identity: houses' base 522, paving below (people at 600..700); painted cafe table 1055..1230 x 535..655 (the code chair is dropped)
//   road         -> ks_road          s 1, (0, 50): pavement 490..545 -> 540..595, kerb 545 -> 595, road 550+ (code: road 600+); lamp post x 148
//   hotel        -> ks_hotel         s 1.03 about x 640: porch beam 515..760 x 330..365 (WHITES HOTEL), door 590..680 bottom 545 -> 561; pavement 565..605 -> 582..623
// Reused Brink's-Mat paintings (0 cost):
//   sq_wide      -> ks_squad         s 1.36, (-230.4, -14.5): desk tops 382 -> 505; desks L 68..375 / C 488..805 / R 915..1225 (front crop over seated people);
//                                     cork 517..762 x 133..298 -> 473..806 x 166..391 (the code board 430..850 x 110..380 is drawn into it); wall phone (480,258)
//   sq_int       -> k5_intRoom, k6_interview: a soft crop of the wall behind the code table (the painting's own table stays below the code table)
//   ob_wide      -> ks_bailey        identity (b8_court anchors): judge (645,352) s .5 clipped above 306; dock glass 1020..1252 x 240..398, rail 399, posts 1022/1062/1105/1248
//   ob_dock      -> ks_dock          s 1.227, (-145.3, -5.5): rail top 412 -> 500 (the code rail); posts 55/325/610/900/1228 -> -78/253/603/959/1361;
//                                     single close-ups (one person at x 640) shift -141 so 640 is the middle of a gap
//   ob_judge_low -> ks_judge         zoom = judge s / 1.15 about the chair (640): bench top 368 -> 530, the judge clipped above it
//   ob_wide crops-> ks_witBox, ks_jury (blurred backdrop like b8's law_witBox)
window.PLATE_LOADS = window.PLATE_LOADS || [];
const Z2_IMG = {};
function z2_load(key, src) {
  const im = new Image(); Z2_IMG[key] = im;
  window.PLATE_LOADS.push(new Promise(r => { im.onload = r; im.onerror = () => { console.error('z2: missing plate ' + src); r(); }; }));
  im.src = src;
}
for (const n of ['office', 'italy_street', 'prison_room', 'party_door', 'ascoli', 'road', 'hotel']) z2_load(n, `../art/img/${n}.jpg`);
const Z2_BM = '../art/img/reused_bm/';   // copies of the approved Brink's-Mat paintings (0 gems)
for (const n of ['sq_wide', 'sq_int', 'ob_wide', 'ob_dock', 'ob_judge_low']) z2_load(n, Z2_BM + n + '.jpg');
const z2_ok = k => Z2_IMG[k] && Z2_IMG[k].complete && Z2_IMG[k].naturalWidth > 0;
const z2_P = (M, x, y) => [x * M.s + M.x, y * M.s + M.y];
// the whole plate at mapping M; the 2 px edge rows/columns are stretched outward so pushes and camera moves never show black
function z2_draw(key, M) {
  if (!z2_ok(key)) return; const im = Z2_IMG[key], iw = im.naturalWidth, ih = im.naturalHeight, w = 1280 * M.s, h = 720 * M.s, B = 600;
  X.drawImage(im, M.x, M.y, w, h);
  X.drawImage(im, 0, 0, iw, 2, M.x, M.y - B, w, B + 1); X.drawImage(im, 0, ih - 2, iw, 2, M.x, M.y + h - 1, w, B);
  X.drawImage(im, 0, 0, 2, ih, M.x - B, M.y, B + 1, h); X.drawImage(im, iw - 2, 0, 2, ih, M.x + w - 1, M.y, B, h);
}
// a rectangle of the plate (plate units) drawn where it sits under mapping M (foreground crops: desk fronts, posts)
function z2_crop(key, M, x0, y0, x1, y1) {
  if (!z2_ok(key)) return; const im = Z2_IMG[key], k = im.naturalWidth / 1280;
  X.drawImage(im, x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k, M.x + x0 * M.s, M.y + y0 * M.s, (x1 - x0) * M.s, (y1 - y0) * M.s);
}
// draw the plate so its point (px,py) sits at the screen centre at zoom z, optionally blurred and dimmed (close-up backdrops)
function z2_bg(key, z = 1, px = 640, py = 360, blur = 0, dim = 0) {
  X.save(); if (blur) X.filter = `blur(${blur}px)`; z2_draw(key, { s: z, x: 640 - px * z, y: 360 - py * z }); X.restore(); if (dim) shade(dim);
}
function z2_above(y, fn) { X.save(); X.beginPath(); X.rect(-2000, -2000, W + 4000, y + 2000); X.clip(); fn(); X.restore(); }
function z2_below(y, fn) { X.save(); X.beginPath(); X.rect(-2000, y, W + 4000, 4000); X.clip(); fn(); X.restore(); }
function z2_lamps(t, pts, col = 'rgba(255,214,140,A)') { pts.forEach(([x, y, r], i) => glow(x, y, r, col, 0.10 + 0.04 * Math.sin(t * 2.3 + i * 1.7))); }
function z2_buzz(t, k = 0) { return 0.85 + 0.15 * Math.sin(t * 50 + k) * (Math.sin(t * 3 + k) > 0.6 ? 1 : 0); }
function z2_winRain(t, x, y, w, h, n = 14) {   // rain running down a window pane
  X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
  for (let i = 0; i < n; i++) { const yy = y + ((t * 220 + i * 37) % (h + 20)) - 10, xx = x + (i * 53.7) % w; line(xx, yy, xx - 2, yy + 11, 1.5, 'rgba(195,210,235,.5)'); }
  X.restore();
}
// re-patch another file's angle drawing (BM b8_patch way): string replacements in its source, re-evaluated in the global scope
function z2_patch(key, pairs) {
  const a = A[key]; if (!a) { console.error('z2: no angle ' + key); return; } let s = a.draw.toString();
  for (const [from, to] of pairs) { if (!s.includes(from)) { console.error('z2: patch miss in ' + key + ': ' + from.slice(0, 40)); continue; } s = s.split(from).join(to); }
  a.draw = eval('(' + s + ')');
}

// =========================================================== LATIF'S OFFICE (office.jpg)
const Z2_OFF = { s: 1.064, x: -41, y: 30.5 };
function z2_clock(x, y, r, h, m, sec) {   // a clock face redrawn over the painted one so its hands move
  circ(x, y, r); fs('#efe6d2', 0);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92, i % 3 ? 1.5 : 2.5, '#2a2622'); }
  const ah = (h % 12 + m / 60) / 12 * Math.PI * 2 - Math.PI / 2, am = m / 60 * Math.PI * 2 - Math.PI / 2, as = sec / 60 * Math.PI * 2 - Math.PI / 2;
  line(x, y, x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5, 3.5, '#1d1a18'); line(x, y, x + Math.cos(am) * r * 0.74, y + Math.sin(am) * r * 0.74, 2.5, '#1d1a18');
  line(x, y, x + Math.cos(as) * r * 0.8, y + Math.sin(as) * r * 0.8, 1.5, '#c0392b'); circ(x, y, 3); fs('#1d1a18', 0);
}
function z2_tape(x, y, s, tape) {   // the printing calculator's paper roll spilling out (the ks_calc tape path), calc centre (x,y)
  if (tape <= 0) return; X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(-26, -66); X.lineTo(26, -66); X.lineTo(26, -66 + Math.min(tape, 66)); X.quadraticCurveTo(30, tape * 0.5, 40, tape); X.lineTo(-12, tape); X.quadraticCurveTo(-24, tape * 0.5, -26, -66 + Math.min(tape, 66)); X.closePath(); fs('#f6f3e6', 2);
  for (let i = 0; i < tape / 16; i++) line(-14 + i * 0.3, -50 + i * 16, 12 + i * 0.4, -50 + i * 16, 1.5, 'rgba(0,0,0,.35)');
  X.restore();
}
ks_office = function (t, o = {}) {
  const M = Z2_OFF; z2_draw('office', M);
  glow(390, 410, 200, 'rgba(255,214,140,A)', 0.14 + 0.03 * Math.sin(t * 2.3));                 // the desk lamp
  glow(180, 200, 170, 'rgba(255,200,160,A)', 0.08 + 0.02 * Math.sin(t * 0.7));                 // the dusk window
  z2_clock(767, 165.6, 40, 4, (t * 1) % 60, Math.floor(t) % 60);
  const cal = o.cal || ['MAR', '1987']; calendar(1045, 206, 0.98, cal[0], cal[1]);
  if (o.kettle !== false) for (let i = 0; i < 4; i++) { const u = ((t * 0.7 + i / 4) % 1); circ(1240 + Math.sin(t * 2 + i) * 6 + u * 8, 272 - u * 70, 6 + u * 10); fs(`rgba(240,240,245,${0.35 * (1 - u)})`, 0); }
  if (o.calcText) { const [dx, dy] = z2_P(M, 686, 417); rr(dx, dy, 77, 21, 2); fs('#2a3a2a', 1.5); ks_fit(dx + 38, dy + 11, o.calcText, 70, 13, '#7aff8a', KS_TYPE); }
  if (o.behind) o.behind();
  if (o.latif !== null) { const p = Object.assign({ x: 640, y: 528, s: 0.95, pose: 'sit', face: 1, t, eyes: 'worry' }, o.latif || {}); ks_latif(p); }
  // the painted desk (top surface + front) laid back over the sitter; the calculator, phone and mug stay under his hands
  X.save(); X.beginPath(); const [ax, ay] = z2_P(M, 296, 446), [bx, by] = z2_P(M, 966, 720); X.rect(ax, ay, bx - ax, by - ay);
  for (const [x0, y0, x1, y1] of [[668, 396, 774, 470], [782, 400, 886, 468], [884, 420, 938, 474]]) { const [p, q] = z2_P(M, x0, y0), [r, s2] = z2_P(M, x1, y1); X.rect(p, q, r - p, s2 - q); }
  X.clip('evenodd'); z2_draw('office', M); X.restore();
  if (o.tape) z2_below(z2_P(M, 0, 470)[1], () => z2_tape(725.5, 508.6, 0.84, o.tape));        // the tape spills out under the calculator, over the desk front
  if (o.front) o.front();
};

// =========================================================== THE ITALIAN SIDE STREET (italy_street.jpg)
const Z2_IT = { s: 1, x: 0, y: 62 };
k7_itStreet = function (c, o = {}) {
  const t = c.t, M = Z2_IT, g = X.createLinearGradient(0, -200, 0, 80); g.addColorStop(0, '#7fb6dc'); g.addColorStop(1, '#a9d0ea'); X.fillStyle = g; X.fillRect(-400, -400, W + 800, 480);
  z2_draw('italy_street', M); X.fillStyle = g; X.fillRect(-400, -400, W + 800, 462);
  for (let i = 0; i < 4; i++) { const a = t * 0.8 + i * 1.5; ks_swallow(640 + Math.cos(a) * 420, 40 + Math.sin(a * 1.3) * 22, 0.6, t, i); }
  // the shop window: books lit from inside
  X.save(); X.beginPath(); X.rect(262, 352, 330, 190); X.clip(); glow(430, 450, 240, 'rgba(255,214,140,A)', (o.lit ?? 0.35) * 0.5); X.restore();
  // the door: the painted leaf swings in (hinge on the right), the hall glows
  const op = o.open || 0;
  if (op > 0 && z2_ok('italy_street')) {
    rr(697, 330, 149, 270, 2); fs('#120e0c', 0); glow(771, 470, 160, 'rgba(255,214,140,A)', 0.4 * op);
    const im = Z2_IMG.italy_street, k = im.naturalWidth / 1280;
    X.save(); X.translate(846, 0); X.scale(1 - ease(op) * 0.8, 1); X.drawImage(im, 697 * k, 268 * k, 149 * k, 270 * k, -149, 330, 149, 270); X.restore();
  }
  // the publisher's brass nameplate (painted blank): engraved lettering
  bigText(931.5, 416, 'EDIZIONI', 17, '#4a3410', 'center', 'Anton'); bigText(931.5, 436, 'LIBRI · 1°', 12, '#4a3410', 'center', 'Anton');
  if (o.behind) o.behind();
  if (o.scooter !== false) { const sx = ((t * 180 + 400) % 2400) - 500; shadowAt(sx, 700, 120); ks_scooter(sx, 700, 0.7, 1, '#e3c26a', (x, y) => person({ x: x - 10, y: y - 52, s: 0.42, pose: 'sit', face: 1, t, col: '#3a5a8a', hair: 'curly', hairCol: '#222' })); }
  ks_sunWash(0.08);
};

// =========================================================== THE BRIXTON PRISON ROOM (prison_room.jpg)
const Z2_PR = { s: 1, x: 0, y: 22 };
k5_prison = function (c, o = {}) {
  const t = c.t, M = Z2_PR; z2_draw('prison_room', M);
  // the flag: the painted cloth is covered with the same brick wall from two bricks to the right, then the cloth waves in code
  z2_crop('prison_room', { s: 1, x: -160, y: 22 }, 885, 288, 1016, 400);
  X.save(); X.translate(720, 562); X.scale(0.85, 0.85); const cols = ['#2f8a4a', '#f1eee4', '#c0392b'];
  for (let k = 0; k < 3; k++) { X.beginPath(); for (let j = 0; j <= 6; j++) { const px = 4 + k * 50 + j * 50 / 6, py = -296 + Math.sin(t * 3 - px * 0.04) * 6 * (px / 150); j ? X.lineTo(px, py) : X.moveTo(px, py); }
    for (let j = 6; j >= 0; j--) { const px = 4 + k * 50 + j * 50 / 6, py = -182 + Math.sin(t * 3 - px * 0.04) * 6 * (px / 150); X.lineTo(px, py); } X.closePath(); fs(cols[k], 2.5); }
  X.restore();
  // window light and the two lamps
  z2_lamps(t, [[115, 110, 140], [1135, 110, 140]]); glow(380, 160, 260, 'rgba(255,240,200,A)', 0.08 + 0.03 * Math.sin(t * 0.8));
  if (o.officer !== false) { shadowAt(1137, 564, 70); person({ x: 1137, y: 562, s: 0.85, face: -1, t, col: '#1f2430', col2: '#e8e2d3', tie: '#111', hair: 'cap', legCol: '#1a1e28' }); }
  // the judges sit or stand BEHIND their table (k5_judgesAt below); walking in, they pass in front of it
  const walkIn = c.shot === 'brixton' && ks_i(c) === 1, vicUp = c.shot === 'brixton' && ks_i(c) >= 3;
  const table = () => { z2_crop('prison_room', M, 94, 428, 640, 562); for (let k = 0; k < 3; k++) { rr(176 + k * 160, 456, 80, 9, 2); fs('#f1ece0', 1.2); } };
  const vTable = () => { z2_crop('prison_room', M, 776, 440, 1012, 466); z2_crop('prison_room', M, 790, 462, 812, 562); z2_crop('prison_room', M, 970, 462, 1002, 562); };
  if (walkIn) table();
  if (o.judges) o.judges();
  if (!walkIn) table();
  if (vicUp) vTable();
  if (o.viccei) o.viccei();
  if (!vicUp) vTable();
  if (o.front) o.front();
};

// the court in the prison sits behind its table: seated hips above the table's back edge, standing feet hidden behind it
k5_judgesAt = function (t, o = {}) { [210, 370, 530].forEach((x, k) => person(Object.assign({}, K5_JUDGE, { x, y: o.stand ? 548 : 515, s: 0.8, face: 1, t: t + k, pose: o.stand ? 'stand' : 'sit', hair: ['grey', 'short', 'bald'][k], hairCol: '#4a3a2a', glasses: k === 1 }))); };

// =========================================================== THE LONDON PARTY DOORWAY (party_door.jpg)
const Z2_PA = { s: 1, x: 0, y: 75 };
const Z2_PAWIN = [[80, 116, 78, 88], [280, 116, 78, 88], [485, 116, 80, 88], [899, 116, 80, 88], [1105, 116, 78, 88]];
k2_party = function (c, o = {}) {
  const t = c.t, M = Z2_PA; X.fillStyle = '#0b1020'; X.fillRect(-400, -400, W + 800, 480); z2_draw('party_door', M);
  // the party inside: silhouettes bob behind the lit windows and the door glass
  Z2_PAWIN.forEach(([x, y, w, h], i) => { X.save(); X.beginPath(); X.rect(x, y + 75, w, h); X.clip(); const bob = Math.sin(t * 5 + i * 2) * 4; X.fillStyle = 'rgba(50,25,20,.5)';
    circ(x + w * 0.35, y + 75 + h - 26 + bob, 11); X.fill(); rr(x + w * 0.35 - 12, y + 75 + h - 16 + bob, 24, 30, 8); X.fill(); circ(x + w * 0.7, y + 75 + h - 30 - bob, 10); X.fill(); rr(x + w * 0.7 - 11, y + 75 + h - 20 - bob, 22, 30, 8); X.fill(); X.restore(); });
  X.save(); X.beginPath(); X.rect(548, 357, 190, 226); X.clip();
  for (let i = 0; i < 4; i++) { const x = 572 + i * 46 + Math.sin(t * 2 + i) * 8, b = Math.abs(Math.sin(t * 4 + i * 1.3)) * 6; X.fillStyle = 'rgba(80,40,25,.45)'; circ(x, 478 - b, 16); X.fill(); rr(x - 16, 494 - b, 32, 90, 10); X.fill(); }
  X.restore(); glow(642, 470, 200, 'rgba(255,225,150,A)', 0.22 + 0.05 * Math.sin(t * 3));
  for (let i = 0; i < 12; i++) { const x = 510 + i * 24, y = 328 + Math.sin(i / 11 * Math.PI) * 4; glow(x, y, 14, 'rgba(255,220,140,A)', 0.25 + 0.25 * Math.sin(t * 6 + i)); }   // the fairy lights
  glow(35, 250, 220, 'rgba(255,170,70,A)', 0.2 * z2_buzz(t));                                      // the street lamp
  if (o.behind) o.behind();
  if (o.doorman !== false) { shadowAt(890, 612, 70); person({ x: 890, y: 610, s: 0.62, face: -1, t, col: '#1b1c26', col2: '#f4f1ea', tie: '#111', hair: 'bald', mouth: '' }); }
  if (o.front) o.front();
};

// =========================================================== ASCOLI (ascoli.jpg)
ks_ascoli = function (t, o = {}) {
  z2_draw('ascoli', { s: 1, x: 0, y: 0 });
  for (let i = 0; i < 7; i++) { const a = t * 0.9 + i * 0.9, r = 90 + (i % 3) * 30; ks_swallow(880 + Math.cos(a) * r * 1.6, 120 + Math.sin(a) * r * 0.6, 0.6, t, i); }
  for (let i = 0; i < 5; i++) { const px = 268 + i * 44, py = 343 + Math.sin(i / 4 * Math.PI) * 6; glow(px, py, 16, 'rgba(255,255,240,A)', 0.05 + 0.05 * Math.sin(t * 1.6 + i)); }   // the washing stirs
  if (o.behind) o.behind();
  if (o.scooter !== false) { const sx = ((t * 220 + 300) % 2200) - 400; shadowAt(sx, 690, 140); ks_scooter(sx, 690, 0.8, 1, '#7ab0a0', (x, y) => person({ x: x - 10, y: y - 60, s: 0.5, pose: 'sit', face: 1, t, col: '#c0392b', hair: 'curly', hairCol: '#222' })); }
  ks_sunWash(0.08);
  if (o.front) o.front();
};

// =========================================================== THE WET NORTH-LONDON STREET (road.jpg)
const Z2_RD = { s: 1, x: 0, y: 50 };
ks_road = function (t, o = {}) {
  X.fillStyle = '#0b1120'; X.fillRect(-400, -400, W + 800, 460); z2_draw('road', Z2_RD);
  glow(100, 190, 260, 'rgba(255,190,90,A)', 0.22 * z2_buzz(t));                                   // the street lamp
  if (o.cat !== false) cat(330, 488, 0.7, t);                                                     // on the front-garden wall
  X.save(); X.filter = 'brightness(0.72) saturate(0.85)'; car(560, 600, 1.0, 1, '#4a5a6a'); car(1000, 600, 1.0, -1, '#6a3a2a'); X.restore();
  if (o.behind) o.behind();
  if (o.police !== undefined) ks_policeCar(o.police, 690, 1.15, -1, t, o.blue ?? 1);
  if (o.blue && o.police === undefined) { const on = Math.sin(t * 10) > 0; glow(1300, 400, 600, 'rgba(60,110,255,A)', on ? 0.35 * o.blue : 0.08); }
  rain(t, 90, 0.22);
  if (o.front) o.front();
};
// the night-street shot: the cat sits on the painted garden wall (its code wall strip is dropped)
k2_street = function (c, o = {}) {
  const t = c.t;
  ks_road(t, { cat: false, behind: () => {
    if (o.officers) o.officers();
    if (o.police !== undefined) ks_policeCar(o.police, 700, 1.15, 1, t, 1);
    k2_sports(K2_CAR.x, K2_CAR.y, K2_CAR.s, 1, t, { door: 0, inside: o.inside });
    if (o.after) o.after();
  } });
  k2_cat(300, 486, 0.9, t, o.catLook || 0);
};

// =========================================================== WHITES HOTEL, BAYSWATER (hotel.jpg)
const Z2_HO = { s: 1.03, x: 640 - 640 * 1.03, y: 0 };
ks_hotel = function (t, o = {}) {
  z2_draw('hotel', Z2_HO);
  ks_fit(640, 362, 'WHITES HOTEL', 200, 22, '#2a3a4a', 'Anton');                                 // lettered on the porch beam
  glow(640, 420, 120, 'rgba(255,214,140,A)', 0.18 + 0.05 * Math.sin(t * 2.1));                    // the porch lantern
  for (let i = 0; i < 3; i++) { const px = 250 + i * 70 + Math.sin(t * 0.6 + i) * 10; ks_pigeon(px, 598, 0.45, t, i + 5); }   // pigeons on the pavement
  if (o.behind) o.behind();
  if (o.doorman !== false) { shadowAt(800, 602, 70); person({ x: 800, y: 600, s: 0.56, face: -1, t, col: '#6a1f2a', col2: '#f4f1ea', hair: 'hat', hatCol: '#1a1a1a', badge: '#c9a24a', tache: 1, hairCol: '#5a4030' }); }
  car(1000, 712, 1.0, -1, '#2a3a4a');
  ks_sunWash(0.06);
  if (o.front) o.front();
};

// =========================================================== THE FLYING SQUAD OFFICE (Brink's-Mat sq_wide)
const Z2_SQ = { s: 1.36, x: -230.4, y: -14.5 };
const Z2_SQDESK = [[66, 380, 378, 515], [486, 380, 808, 518], [912, 380, 1228, 515]];
function z2_sqMap(c) { return c && c.shot === 'phone' ? { s: 1.36, x: -440.4, y: -14.5 } : Z2_SQ; }   // the telex lands on the right desk
ks_squad = function (c, o = {}) {
  const t = c.t, M = z2_sqMap(c); z2_draw('sq_wide', M);
  for (const [x, y, k] of [[340, 45, 0], [990, 45, 2]]) { const [sx, sy] = z2_P(M, x, y); glow(sx, sy + 10, 380, 'rgba(240,245,225,A)', 0.12 * z2_buzz(t, k)); }   // strip lights
  for (const [x0, y0, x1, y1] of [[290, 125, 445, 305], [962, 118, 1236, 300]]) { const [a, b] = z2_P(M, x0, y0), [d, e] = z2_P(M, x1, y1); z2_winRain(t, a, b, d - a, e - b, 12); }
  if (o.board !== false) { X.save(); X.translate(640 + (M.x + 230.4), 279); X.scale(0.8, 0.83); X.translate(-640, -245); ks_boardSmall({ title: o.title, noCork: 1 }); X.restore(); }
  if (o.cal) { const [cx, cy] = z2_P(M, 911, 158); calendar(cx, cy, 0.7, o.cal[0], o.cal[1]); }
  if (o.behind) o.behind();
  for (const [x0, y0, x1, y1] of Z2_SQDESK) z2_crop('sq_wide', M, x0, y0, x1, y1);          // the desk fronts over anyone behind them
  if (Math.sin(t * 41) > 0.93) shade(0.06);                                                       // the strip light stutters
  if (o.front) o.front();
};
// the squad's own board (k5): drawn into the painted cork, no cork of its own
k5_boardSmall = function (c, o = {}) {
  X.save(); X.translate(640, 279); X.scale(0.8, 0.83); X.translate(-640, -245);
  rr(540, 92, 200, 34, 3); fs('#f4efe2', 2.5); ks_fit(640, 109, o.title || 'OPERATION CREST', 186, 20, '#7a1f1f', 'Anton'); pin(640, 96);
  if (o.door) { X.save(); X.translate(640, 250); X.scale(0.42, 0.42); k5_noticePhoto(0, 0, 1, 0.02); X.restore(); }
  if (o.extra) o.extra();
  X.restore();
};

// =========================================================== THE INTERVIEW ROOMS (Brink's-Mat sq_int, a soft crop of the wall behind the code table)
k5_intRoom = function (c, o = {}) {
  const t = c.t; z2_bg('sq_int', 1.8, 640, 200, 3, 0.1); glow(640, -40, 640, 'rgba(225,245,235,A)', 0.14 * z2_buzz(t)); if (Math.sin(t * 37) > 0.93) shade(0.06);
  z2_winRain(t, 640 + (820 - 640) * 1.8, 360 + (84 - 200) * 1.8, 285 * 1.8, 120 * 1.8, 14);
  if (o.behind) o.behind();
  poly([[300, 540], [980, 540], [1040, 590], [240, 590]]); fs('#6a5a48', 3); rr(240, 590, 800, 140, 3); fs('#4e4034', 3);
  if (o.tape !== false) { X.save(); X.translate(640, 556); rr(-60, -14, 120, 26, 4); fs('#2a2a2e', 2.5); circ(-26, -1, 8); fs('#c9c9c9', 2); circ(26, -1, 8); fs('#c9c9c9', 2); X.save(); X.translate(-26, -1); X.rotate(t * 3); line(-6, 0, 6, 0, 2); X.restore(); X.save(); X.translate(26, -1); X.rotate(t * 3); line(-6, 0, 6, 0, 2); X.restore(); circ(48, -6, 3); fs('#e5402e', 0); X.restore(); }
  if (o.front) o.front();
};
k6_interview = function (c, o = {}) {
  const t = c.t; z2_bg('sq_int', 1.6, 470, 215, 3, 0.12); glow(640, 60, 520, 'rgba(255,230,170,A)', 0.14 * z2_buzz(t));
  ks_det({ x: 760, y: 548, s: 1, pose: 'write', face: -1, t, eyes: 'down', mouth: '' });
  rr(360, 500, 620, 24, 4); fs('#6a5a48'); rr(380, 524, 580, 200, 3); fs('#4e4236');
  const n = Math.min(9, Math.floor(c.tc * 4)); for (let i = 0; i < n; i++) { X.save(); X.translate(560 + (rnd(i) - 0.5) * 10, 500 - i * 3); X.rotate((rnd(i + 4) - 0.5) * 0.1); rr(-60, -4, 120, 8, 1); fs('#f4efe2', 1.5); X.restore(); }
  X.save(); X.translate(880, 498); rr(-70, -40, 140, 40, 6); fs('#2a2a30', 2.5); for (const k of [-1, 1]) { X.save(); X.translate(k * 32, -22); X.rotate(t * 4); circ(0, 0, 13); fs('#8a8f97', 2); line(-10, 0, 10, 0, 2); X.restore(); } circ(0, -10, 4); fs(Math.sin(t * 6) > 0 ? '#e5452e' : '#6a2a20', 1); X.restore();
  k6_backFig({ x: 470, y: 820, s: 1.15, t, col: KS_CAST.viccei.col, hairCol: KS_CAST.viccei.hairCol, skin: KS_CAST.viccei.skin });
};

// =========================================================== THE OLD BAILEY, WIDE (Brink's-Mat ob_wide; anchors from b8_court.js)
const Z2_OBDOCK = { 1: [1176], 2: [1145, 1208], 3: [1083, 1145, 1208] };   // posts 1022/1062/1105/1248: two in the wide gap, a third in the next
function z2_motes(t, x0, y0, w, h, n = 16, a = 0.35) {   // dust drifting in the skylight beam
  for (let i = 0; i < n; i++) { const u = (t * 0.03 + i * 0.137) % 1, x = x0 + ((i * 97.3) % w) + Math.sin(t * 0.7 + i) * 12, y = y0 + h - u * h;
    circ(x, y, 1.6 + (i % 3) * 0.6); fs(`rgba(255,240,205,${a * Math.sin(u * Math.PI)})`, 0); }
}
ks_bailey = function (c, o = {}) {
  const t = c.t; z2_draw('ob_wide', { s: 1, x: 0, y: 0 }); z2_motes(t, 420, 20, 440, 260, 18, 0.3);
  // the public gallery: heads just above the rail, the sketch artist drawing
  X.save(); X.beginPath(); X.moveTo(-50, -50); X.lineTo(420, -50); X.lineTo(420, 45 + 420 * 0.563); X.lineTo(-50, 45 - 50 * 0.563); X.closePath(); X.clip();
  [[35, '#e0b088'], [95, SKIN], [210, '#d8a880'], [262, '#f3cfa8']].forEach(([x, sk], i) => { const y = 45 + x * 0.563 - 13 + Math.sin(t * 1.3 + i) * 1.2; circ(x, y, 15); fs(sk, 2); });
  { const x = 150, y = 45 + x * 0.563 - 13; circ(x, y, 15); fs(SKIN, 2); X.save(); X.translate(x + 22, y + 2); X.rotate(-0.25); rr(-14, -16, 28, 20, 2); fs('#f4efe2', 1.5); line(-6, -6 + Math.sin(t * 9) * 3, 5, -4, 1.5, '#555'); X.restore(); }
  X.restore();
  if (o.flip) ks_flipCal(1085, 110, 0.5, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else if (o.cal && (o.cal[0] || o.cal[1])) calendar(1085, 110, 0.5, o.cal[0], o.cal[1]);
  z2_above(306, () => ks_judgeP(645, 352, 0.5, t, o.judge || {}));                                // the judge in the red chair
  // the jury, seated behind the box on the left
  const jc = ['#6a5a4a', '#4a5a6a', '#7a4a4a', '#5a6a4a'], jh = ['bob', 'short', 'grey', 'side'], jhc = ['#4a2a1a', '#222', '#999', '#6a4a2a'];
  z2_above(389, () => { for (let i = 0; i < 4; i++) person({ x: 132 + i * 46, y: 412, s: 0.42, pose: 'sit', col: jc[i], hair: jh[i], hairCol: jhc[i], face: 1, t: t + i, eyes: o.juryEyes || 'dot' }); });
  if (o.witness) z2_above(399, () => { X.save(); X.translate(1083, 347); X.scale(0.92, 0.8); X.translate(-1010, -360); o.witness(); X.restore(); });
  if (o.door !== undefined) { rr(1196, 262, 44, 136, 2); fs('#120c08', 2); rr(1196, 262, 44 * (1 - o.door), 136, 2); fs('#4a3222', 2); }
  const ids = o.dock || [], xs = Z2_OBDOCK[ids.length] || ids.map((_, i) => 1060 + i * 50);
  z2_above(399, () => ids.forEach((id, i) => ks_def(id, { x: xs[i], y: 425, s: 0.52, face: -1, t: t + i, eyes: 'dot' })));
  X.fillStyle = 'rgba(150,200,215,.12)'; X.fillRect(1020, 240, 232, 158);
  for (const x of [1022, 1062, 1105, 1248]) line(x, 270, x, 398, 4, '#c9a24a');
  z2_lamps(t, [[463, 380, 70], [817, 380, 70], [533, 262, 50], [752, 262, 50]]);
  if (o.front) o.front();
};

// =========================================================== THE DOCK, CLOSE (Brink's-Mat ob_dock)
const Z2_DOCK = { s: 1.227, x: -145.3, y: -5.5 };
let Z2_DOCKM = Z2_DOCK;
const Z2_ONE = ['verdict', 'sentences', 'charm', 'betrayal'];   // shots whose [] dock shows one person at x 640
function z2_dockMap(c, ids) { return ids.length === 0 && Z2_ONE.includes(c.shot) ? { s: 1.227, x: -286.3, y: -5.5 } : Z2_DOCK; }
function z2_glass(M) {   // the dock glass, brass top bar and posts laid over the people behind it
  const [gx0, gy0] = z2_P(M, 50, 175), [gx1, gy1] = z2_P(M, 1228, 412);
  X.fillStyle = 'rgba(150,200,215,.08)'; X.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
  for (const px of [55, 325, 610, 900, 1228]) z2_crop('ob_dock', M, px - 13, 150, px + 13, 412);
  z2_crop('ob_dock', M, 40, 168, 1240, 184);
}
ks_dock = function (c, ids, o = {}) {
  const t = c.t, M = z2_dockMap(c, ids); Z2_DOCKM = M; z2_draw('ob_dock', M);
  const [cx, cy] = z2_P(M, 480, 92);
  if (o.flip) ks_flipCal(cx, cy, 0.8, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else if (o.cal) calendar(cx, cy, 0.8, o.cal[0], o.cal[1]);
  z2_above(500, () => ids.forEach((id, i) => { const x = (o.xs ? o.xs[i] : 640 + (i - (ids.length - 1) / 2) * 300);
    ks_def(id, Object.assign({ x, y: 600, s: 1.35, face: o.face || 1, t: t + i, eyes: 'dot' }, (o.p && o.p[i]) || {})); if (o.after) o.after(i, x); }));
  if (ids.length) z2_glass(M);
  for (const [x, y] of [[235, 50], [745, 50]]) { const [lx, ly] = z2_P(M, x, y); glow(lx, ly, 110, 'rgba(255,214,140,A)', 0.12 + 0.04 * Math.sin(t * 2.3 + x)); }
  if (o.front) o.front();
};
// the close-ups that draw their own person and then the code rail: the painted dock front (and glass) instead
function z2_dockFront(c) { const M = Z2_DOCKM; z2_glass(M); z2_below(500, () => z2_draw('ob_dock', M)); }
const Z2_RAIL = "ks_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');";
for (const k of ['latif_def:dock_cu', 'verdict:dock_cu', 'sentences:latif_cu', 'charm:dock_cu', 'betrayal:latif_cu']) z2_patch(k, [[Z2_RAIL, 'z2_dockFront(c);']]);

// =========================================================== THE JUDGE, LOW ANGLE (Brink's-Mat ob_judge_low)
ks_judge = function (c, o = {}) {
  const t = c.t, s = o.s || 2.4, y = o.y || 800, z = s / 1.15, M = { s: z, x: 640 - 640 * z, y: 530 - 368 * z };
  z2_draw('ob_judge_low', M);
  const [bx, by] = z2_P(M, 640, 140); z2_motes(t, bx - 300, by - 200, 600, 420, 20, 0.3);
  z2_above(530, () => ks_judgeP(640, y, s, t, o));
  for (const x of [452, 825]) { const [lx, ly] = z2_P(M, x, 330); glow(lx, ly, 70 * z, 'rgba(255,214,140,A)', 0.12 + 0.04 * Math.sin(t * 2.3 + x)); }
  if (o.front) o.front();
};
// the witness box and the jury close: the code wood on a soft crop of the court (like b8's law_witBox)
ks_witBox = function (c, o = {}) {
  const t = c.t; z2_bg('ob_wide', 2.3, 200, 300, 5, 0.18);
  if (o.who) o.who(640, 640, 1.4); else person({ x: 640, y: 640, s: 1.4, face: 1, t, col: '#4a4f5a', col2: '#e8e2d3', tie: '#2b3a5a', hair: 'short', eyes: 'dot' });
  ks_wood(380, 500, 520, 260, '#5a3e28'); rr(370, 490, 540, 22, 4); fs('#7a5a3a');
  if (o.grip) for (const k of [-1, 1]) { const sq = Math.sin(t * 14) * 1.5; circ(640 + k * 90 + sq, 498, 11); fs(SKIN, 3); }
  if (o.front) o.front();
};
ks_jury = function (c, o = {}) {
  const t = c.t; z2_bg('ob_wide', 2.0, 640, 230, 6, 0.2);
  const cols = ['#6a5a4a', '#4a5a6a', '#7a4a4a', '#5a6a4a', '#4a4a5a', '#7a6a5a'], hairs = ['bob', 'short', 'grey', 'side', 'long', 'curly'];
  for (let i = 0; i < 6; i++) person({ x: 200 + i * 176, y: 470, s: 0.62, pose: 'sit', face: 1, col: cols[(i + 3) % 6], hair: hairs[(i + 2) % 6], hairCol: '#3a2a1a', t: t + i + 10, eyes: o.eyes || 'dot' });
  ks_wood(60, 420, 1160, 70, '#4e3624');
  for (let i = 0; i < 6; i++) if (!(o.foreman !== undefined && i === 2)) person({ x: 180 + i * 186, y: 640, s: 0.8, pose: 'sit', face: 1, col: cols[i], hair: hairs[i], hairCol: '#4a2a1a', t: t + i, eyes: o.eyes || 'dot' });
  if (o.foreman !== undefined) { const up = ease(o.foreman); person({ x: 552, y: lerp(680, 640, up), s: 0.9, pose: 'carry', col: '#5a4a6a', hair: 'grey', t, hold: (x, y) => { rr(x - 50, y - 10, 100, 70, 4); fs('#f4efe2', 2); if (o.text) ks_fit(x, y + 25, o.text, 90, 14, '#222'); } }); }
  ks_wood(40, 560, 1200, 200, '#5a3e28');
  if (o.front) o.front();
};

// =========================================================== SHOT PATCHES (positions that were measured on the code sets)
// ks_boardSmall: the shared board, cork optional (the painted cork is the board)
{ const f0 = ks_boardSmall; ks_boardSmall = function (o = {}) { if (!o.noCork) return f0(o);
  if (o.title) { rr(540, 92, 200, 34, 3); fs('#f4efe2', 2.5); ks_fit(640, 109, o.title, 186, 20, '#7a1f1f', 'Anton'); }
  const ph = [[490, 170], [560, 175], [630, 168], [700, 176], [780, 170], [520, 300], [640, 300], [760, 305]];
  ph.forEach(([x, y], i) => { photo(x, y, 52, 64, (cx, cy) => { circ(0, cy - 12, 14); fs(SKIN, 1.5); }, (rnd(i) - 0.5) * 0.2); pin(x, y - 22); });
  stringLine([[700, 176], [640, 300], [760, 305]], '#c0392b'); }; }
// biggest: its own board is drawn into the painted cork (no cork rect, no cork specks on the wall)
z2_patch('biggest:squad_board', [
  ["rr(430, 110, 420, 270, 6); fs('#8a6a44', 5); for (let i = 0; i < 60; i++) { circ(440 + rnd(i) * 400, 120 + rnd(i + 3) * 250, 1.6); fs('rgba(0,0,0,.15)', 0); }", "X.save(); X.translate(640, 279); X.scale(0.8, 0.83); X.translate(-640, -245);"],
  ["shadowAt(640, 612, 120);", "X.restore(); shadowAt(640, 612, 120);"]]);
// ascoli: the scooter crosses the square in front of the painted cafe tables (their feet are at ~660)
z2_patch('ascoli:square_wide', [['k2_vicScooter(1350 - c.tc * 260, 640,', 'k2_vicScooter(1350 - c.tc * 260, 690,'], ['k2_vicScooter(760 - c.tc * 150, 640,', 'k2_vicScooter(760 - c.tc * 150, 690,'], ['k2_vicScooter(x, 640 + wob,', 'k2_vicScooter(x, 690 + wob,']]);
// crest: the phone that rings is the painted wall phone
z2_patch('crest:squad_wide', [['k5_phoneRing(980 + 110 * -1, 510, t, true);', 'k5_phoneRing(422, 352, t, true);']]);
// the trial calendar sits on the panelling between the clock and the lamp
z2_patch('bailey:bailey_wide', [["k6_cal(1150, 130, 0.9, 'DAY', n, fr);", "k6_cal(1085, 110, 0.5, 'DAY', n, fr);"]]);

// NO JUMP CUTS (review 18 Nov): when a shot cuts back-to-back to the SAME angle, the push restarted at z0 and the frame jumped a few %.
// A cut that follows the same angle now starts at the zoom the previous cut ended on, and keeps pushing gently (fixed array pushes only).
{ const CC = CUTS.cuts, Z2_PZ = {};
  for (let i = 0; i < CC.length; i++) { const q = CC[i], p = CC[i - 1], a = A[q.shot + ':' + q.angle] || A[q.angle]; if (!a || typeof a.push === 'function') continue;
    const [z0, z1] = a.push, pe = p && p.shot === q.shot && p.angle === q.angle ? Z2_PZ[i - 1] : null;
    Z2_PZ[i] = pe ? [pe[1], Math.max(z1, pe[1] + (z1 - z0) * 0.4)] : [z0, z1]; }
  const z2_idx = c => CC.findIndex(x => Math.abs(x.t - c.start) < 1e-6);
  for (const k of new Set(CC.map(q => q.shot + ':' + q.angle))) { const a = A[k]; if (!a || typeof a.push === 'function') continue; const base = a.push;
    a.push = c => Z2_PZ[z2_idx(c)] || base; }
}

window.platesReady = Promise.all(window.PLATE_LOADS);
