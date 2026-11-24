// b4_squad_van (15 Nov): the Flying Squad office, the interview room and the van's drive redrawn on painted plates (sq_wide, sq_high34, sq_int, van_road, van_cab),
// the same way as b3_unit7.js. Loaded only by index_plates.html, after b3_unit7.js (uses plBg, IMG, litBy, b3_at, b3_buzz, b3_src, b3_dawn). Prefix b4_ on every top-level name.
// Plate coordinates = screen units at zoom 1; every position below was measured on the painting.

const B4_PL = ['sq_wide', 'sq_high34', 'sq_int', 'van_road', 'van_cab'];
for (const n of B4_PL) { IMG[n] = new Image(); IMG[n].src = `../art/img/${n}.jpg`; }
window.platesReady = Promise.all([window.platesReady, ...B4_PL.map(n => new Promise(r => { if (IMG[n].complete) r(); else { IMG[n].onload = r; IMG[n].onerror = r; } }))]);
const B4_WARM = 'rgba(255,214,140,.95)', B4_INT = 'rgba(215,240,225,.9)';

function b4_smoke(x, y, t, h = 90, a = 0.32, w = 3) {   // a thread of cigarette smoke curling up from (x,y), fading as it rises
  X.save(); X.lineCap = 'round'; X.lineWidth = w;
  for (let seg = 0; seg < 3; seg++) { X.strokeStyle = `rgba(225,228,236,${a * (1 - seg / 3)})`; X.beginPath();
    for (let i = seg * 8; i <= seg * 8 + 8; i++) { const yy = y - i * h / 24, xx = x + Math.sin(t * 1.6 + i * 0.38) * (1 + i * 0.32) + i * 0.4; i === seg * 8 ? X.moveTo(xx, yy) : X.lineTo(xx, yy); } X.stroke(); }
  X.restore();
}
function b4_winRain(t, x, y, w, h, n = 14) {   // rain running down a window pane
  X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip();
  for (let i = 0; i < n; i++) { const yy = y + ((t * 220 + i * 37) % (h + 20)) - 10, xx = x + (i * 53.7) % w; line(xx, yy, xx - 2, yy + 11, 1.5, 'rgba(195,210,235,.5)'); }
  X.restore();
}
// a seated figure whose shins reach the floor (the kit's sitting legs are short): draws o with pose 'sit', clipped below the knee, then long shins and shoes
function b4_sit(draw, o, floorY) {
  const s = o.s || 1, f = o.face ?? 1;
  X.save(); X.beginPath(); X.rect(o.x - 600, -3000, 1200, 3000 + o.y + 40 * s); X.clip(); draw(Object.assign({ pose: 'sit' }, o)); X.restore();
  for (const k of [1, -1]) { const kx = o.x + (k * 9 + 34 * f) * s; line(kx, o.y + 36 * s, kx, floorY - 5 * s, 5 * s); ell(kx + 6 * f * s, floorY - 4 * s, 11 * s, 6 * s); fs('#2a2a2a', 2.5 * s); }
}

// =========================================================== THE FLYING SQUAD OFFICE
// sq_wide: cork board (inner) x 517..762, y 133..298; desks left 55..365 / centre 487..810 / right 928..1240, tops at y ~382; floor line 495;
//          strip lights at (330,38) and (1000,38); clock (847,132); windows 262..445 x 90..300 and 965..1255 x 120..300; wall phone (477,255)
// sq_high34: the board seen from the door corner: inner corners TL (542,82), TR (755,40), BL (542,217)
const B4_CORK = [517, 133, 245, 165];
const B4_PH = [[545, 162], [583, 165], [622, 160], [660, 166], [705, 162], [560, 250], [632, 252], [700, 255]];
function b4_boardSmall(t, o = {}) {   // what is pinned on the board, drawn in sq_wide's board coordinates
  if (o.map) { X.save(); X.translate(527, 141); X.scale(0.5, 0.5); law_worldMap(0, 0, 450, 296); X.restore(); return; }
  B4_PH.forEach(([x, y], i) => { X.save(); X.translate(x, y); X.scale(0.3, 0.3); photo(0, 0, 80, 100, (cx, cy) => { circ(0, cy - 22, 20); fs(i === 3 ? '#e8b98f' : SKIN, 2); rr(-26, cy - 2, 52, 40, 12); fs('#3a4252', 2); }, (rnd(i) - 0.5) * 0.25); pin(0, -40); X.restore(); });
  stringLine([[660, 156], [632, 242], [700, 245]], o.faded ? '#8a5a5a' : '#c0392b');
  if (o.faded) { X.fillStyle = 'rgba(60,50,40,.25)'; X.fillRect(...B4_CORK); }
}
function b4_officeLife(t) {
  for (const [x, w, k] of [[330, 300, 0], [1000, 300, 2]]) glow(x, 46, w, 'rgba(240,245,225,A)', 0.12 * b3_buzz(t, k));
  b4_winRain(t, 965, 120, 290, 180); b4_winRain(t + 3, 262, 92, 183, 205, 10);
  ashtray(345, 384, 0.4, t); b4_smoke(361, 378, t, 90); b4_smoke(583, 366, t + 2, 80, 0.28); ashtray(1226, 386, 0.4, t + 1); b4_smoke(1242, 380, t + 4, 90);
  if (Math.sin(t * 41) > 0.93) shade(0.07);   // the strip light stutters
}
function b4_office(t, o = {}) { plBg('sq_wide'); b4_boardSmall(t, o); if (o.clocks) b4_cityClocks(t); b4_officeLife(t); }
function b4_cityClocks(t) { ['LONDON', 'ZÜRICH', 'MÁLAGA'].forEach((n, i) => { const x = 560 + i * 80; clock(x, 88, 15, 10 + i, (t * 40 + i * 13) % 60); tag(x, 112, n, 1, 11); }); }
function b4_toHigh() {   // maps sq_wide's board rectangle onto the board in sq_high34
  const [x0, y0, w, h] = B4_CORK, TL = [542, 82], TR = [755, 40], BL = [542, 217], ux = (TR[0] - TL[0]) / w, uy = (TR[1] - TL[1]) / w, vx = (BL[0] - TL[0]) / h, vy = (BL[1] - TL[1]) / h;
  X.transform(ux, uy, vx, vy, TL[0] - x0 * ux - y0 * vx, TL[1] - x0 * uy - y0 * vy);
}
function b4_high(t, o = {}) {
  plBg('sq_high34'); X.save(); b4_toHigh(); b4_boardSmall(t, o); X.restore();
  if (o.cal) calendar(782, 110, 0.38, o.cal[0], o.cal[1]);
  glow(400, 75, 320, 'rgba(240,245,225,A)', 0.1 * b3_buzz(t)); b4_winRain(t, 290, 95, 165, 150, 10); b4_winRain(t + 2, 945, 10, 245, 150, 12);
  for (const [x, y, k] of [[430, 405, 0], [795, 284, 1], [1040, 260, 2], [255, 472, 3]]) b4_smoke(x, y, t + k * 1.7, 80, 0.3);
  if (Math.sin(t * 41) > 0.93) shade(0.07);
}
const b4_sc34 = y => lerp(0.85, 1.25, clamp((y - 360) / 300));   // sq_high34: figure scale by floor y
// the board close-up: the painted cork filling the frame; o.faded greys it (years later)
law_boardCU = function (c, o = {}) {
  X.save(); if (o.faded) X.filter = 'saturate(.45) sepia(.3) brightness(.85)'; plBg('sq_wide', 4.4, 639.5, 215.5); X.restore();
  glow(1150, 760, 700, 'rgba(255,214,140,A)', 0.14 + 0.03 * Math.sin(c.t * 2.3));                       // the desk lamp below the board
  b4_smoke(160, 760, c.t, 700, 0.18, 8); law_motes(c.t);
};

// --- squad
def('squad:squad_wide', c => {
  if (law_n(c) === 0) {   // wide across the office: a detective on the phone, one writing, one crossing in front
    b4_office(c.t);
    shadowAt(300, 562, 110); law_det({ x: 300, y: 560, s: 1.0, pose: 'phone', t: c.t });
    shadowAt(1010, 562, 110); law_det({ x: 1010, y: 560, s: 1.0, pose: 'write', t: c.t, face: -1, hair: 'grey', hold: (x, y) => paper(x, y + 6, 50, 36, 0.1, 2) });
    const x = lerp(900, 420, c.u); shadowAt(x, 692, 120); law_det({ x, y: 690, s: 1.15, face: -1, walk: 1, t: c.t, hair: 'side' });
    tag(640, 80, 'SCOTLAND YARD · THE FLYING SQUAD', law_p(c, 'flying'), 28); return;
  }
  plBg('sq_wide', 1.5, 440, 330); b3_at(1.5, 440, 330, () => {   // medium: detectives in raincoats at the car-keys board on the wall by the phone
    X.save(); X.translate(452, 133); X.scale(0.26, 0.26); law_keys(0, 0, c.t); X.restore(); b4_officeLife(c.t);
    shadowAt(400, 542, 100); law_det({ x: 400, y: 540, s: 1.0, face: 1, t: c.t, pose: Math.sin(c.t * 1.5) > 0 ? 'point' : 'stand' });
    shadowAt(560, 552, 100); law_det({ x: 560, y: 550, s: 1.02, face: -1, t: c.t + 1, hair: 'grey', col: '#8f7a5a' });
  });
  tag(900, 640, 'ARMED ROBBERY DETECTIVES', law_p(c, 'armed'), 28);
}, { push: c => law_n(c) === 0 ? [1.0, 1.05] : [1.0, 1.04], focus: [640, 380], cam: c => law_n(c) === 0 ? ({ x: lerp(-14, 14, ease(c.u)) }) : ({}) });
def('squad:squad_mug', c => {   // close on a chipped mug on a desk, the office soft behind
  plBg('sq_wide', 3.2, 700, 320, 7, 0.25); glow(820, 300, 420, 'rgba(255,214,140,A)', 0.18);
  X.fillStyle = '#6a4a2e'; X.fillRect(-200, 520, W + 400, 400); line(-200, 520, W + 200, 520, 3); X.fillStyle = SHADOW; X.fillRect(-200, 600, W + 400, 300);
  shadowAt(650, 524, 280, 0.3); X.save(); X.translate(640, 524); X.scale(4, 4); mug(0, 0, 1, ''); X.restore();
  poly([[560, 284], [578, 284], [570, 300]]); fs('#6a4a2e', 2.5);                                        // the chip in the rim
  bigText(640, 400, 'THE', 30, '#333', 'center', 'Anton'); bigText(640, 450, 'SWEENEY', 46, '#333', 'center', 'Anton');
  b4_smoke(640, 276, c.t, 200, 0.3, 6);                                                                   // steam
  ashtray(1000, 560, 1.4, c.t); b4_smoke(1056, 540, c.t + 1, 260, 0.35, 4);
  tag(640, 650, 'LONDON SLANG: THE SWEENEY', law_p(c, 'slang'), 26);
}, { push: [1.0, 1.07], focus: [640, 420] });

// --- family_tree: the detective at the board
def('family_tree:squad_wide', c => {
  plBg('sq_wide', 1.8, 600, 260); b3_at(1.8, 600, 260, () => { b4_boardSmall(c.t); b4_officeLife(c.t); });
  const x = 1000, y = 900, s = 1.7; law_det({ x, y, s, face: -1, t: c.t, hair: 'side' }); law_brow(x, y, s, -1, ease((c.t - c.start - 0.8) / 0.4), -1);
  tag(300, 640, 'IN A ROBBERY INVESTIGATION...', law_p(c, 'investigation'), 26);
}, { push: [1.0, 1.05], focus: [900, 300] });

// --- arrests: from high in the corner, the phone lifted, the others clapping
def('arrests:squad_wide', c => {
  b4_high(c.t, { cal: ['DEC', '1983'] });
  const ph = [700, 480], sp = b4_sc34(ph[1]); shadowAt(ph[0], ph[1] + 2, 110 * sp); law_det({ x: ph[0], y: ph[1], s: sp, pose: c.tc > 0.3 ? 'phone' : 'stand', face: -1, t: c.t });
  [[430, 640, 1], [880, 560, -1], [1010, 470, -1]].forEach(([x, y, f], i) => {
    const s = b4_sc34(y), clap = Math.abs(Math.sin(c.t * 10 + i)); shadowAt(x, y + 2, 110 * s);
    law_det({ x, y, s, face: f, t: c.t + i, hair: ['side', 'grey', 'short'][i], mouth: 'smile' }); mitten(x - 14 * s + clap * 10 * s, y - 253 * s, SKIN); mitten(x + 14 * s - clap * 10 * s, y - 253 * s, SKIN);
  });
  tag(640, 630, 'BY EARLY DECEMBER: UNDER ARREST', law_p(c, 'early'), 28);
}, { push: [1.0, 1.05], focus: [700, 420], cam: c => ({ rot: lerp(-0.02, 0.01, ease(c.u)) }) });

// --- taskforce: a world map on the board, clocks for three cities
def('taskforce:squad_wide', c => {
  b4_office(c.t, { map: 1, clocks: 1 });
  shadowAt(300, 562, 110); law_det({ x: 300, y: 560, s: 1.0, pose: 'phone', t: c.t });
  shadowAt(1010, 562, 110); law_det({ x: 1010, y: 560, s: 1.0, pose: 'write', t: c.t, face: -1, hair: 'grey' });
  shadowAt(470, 602, 110); law_det({ x: 470, y: 600, s: 1.05, face: 1, pose: 'point', t: c.t, hair: 'side' });
  tag(640, 634, 'A SPECIAL TEAM TO FOLLOW THE MONEY', law_p(c, 'special'), 28);
}, { push: [1.0, 1.05], focus: [640, 300] });

// =========================================================== THE INTERVIEW ROOM (sq_int, in profile)
// table top x 425..858 at y ~370..410, legs to 590; chairs: left seat centre (420,455), right (860,455), chair feet / floor 575; clock (422,166);
// strip light (637,35); barred window 830..1112 x 82..192; ashtray on the table (713,372); folder (580,380)
function b4_intLife(t, o = {}) {
  glow(637, 40, 420, 'rgba(225,245,235,A)', 0.16 * b3_buzz(t)); if (Math.sin(t * 37) > 0.9) shade(0.08);
  b4_winRain(t, 832, 84, 280, 108, 12); b4_smoke(722, 366, t, 110, 0.3);
  clock(422, 166, 52, o.h || 3, o.m !== undefined ? o.m : (t * 6) % 60);
}
function b4_int(t, o = {}) { plBg('sq_int'); b4_intLife(t, o); }
law_int = function (c, o = {}) {   // close-ups: a soft crop of the room behind the face
  plBg('sq_int', 2.4, 880, 300, 6, 0.2); glow(640, -60, 640, 'rgba(225,245,235,A)', 0.16 * b3_buzz(c.t)); if (Math.sin(c.t * 37) > 0.9) shade(0.08);
};
def('interview:int_ots', c => {   // over the detective's shoulder: Black across the table, sweating under the strip light
  plBg('sq_int', 1.55, 800, 330); b3_at(1.55, 800, 330, () => {
    b4_intLife(c.t);
    b4_sit(o => law_wit(c, o.x, o.y, o.s, o), { x: 862, y: 455, s: 1.5, face: -1, eyes: 'worry' }, 575);
    paper(700, 386, 90, 14, 0, 0);
  });
  X.save(); X.filter = 'blur(5px)'; law_back(170, 640, 1.15); X.restore();
  law_name(1040, 140, 'ANTHONY BLACK, GUARD', 'LATER CONVICTED · 6 YEARS', law_p(c, 'black'), 24);
}, { push: [1.0, 1.06], focus: [760, 360], hand: 0.8 });
def('interview:int_profile', c => {   // the two across the table in profile; then the detective writes two names
  const n = law_n(c); b4_int(c.t, { h: n ? 9 : 3, m: n ? 10 : (c.t * 120) % 60 });
  b4_sit(o => law_det(o), { x: 420, y: 455, s: 1.5, face: 1, t: c.t }, 575);
  b4_sit(o => law_wit(c, o.x, o.y, o.s, o), { x: 862, y: 455, s: 1.5, face: -1, eyes: n ? 'down' : 'worry' }, 575);
  if (n === 0) tag(640, 650, 'WITHIN DAYS, HE TALKED', law_p(c, 'within'), 30);
  else { mitten(512 + Math.sin(c.t * 14) * 6 + 40 * clamp(c.tc / 1.4), 396, SKIN); X.save(); X.translate(545, 390); rr(-46, -12, 92, 22, 3); fs('#f4efe2', 2); line(-34, -4, -34 + 60 * clamp(c.tc / 0.7), -4, 2.5, '#333'); line(-34, 4, -34 + 60 * clamp((c.tc - 0.7) / 0.7), 4, 2.5, '#333'); X.restore(); tag(640, 650, 'TWO NAMES', law_p(c, 'two'), 32); }
}, { push: [1.02, 1.06], focus: [640, 380], cam: c => ({ x: lerp(10, -10, ease(c.u)) }) });
def('relton:int_ots', c => {   // over a detective's shoulder: the solicitor across the table, the BURTON card between them
  plBg('sq_int', 1.55, 800, 330); b3_at(1.55, 800, 330, () => {
    b4_intLife(c.t);
    b4_sit(o => law_def('relton', o), { x: 862, y: 455, s: 1.5, face: -1, t: c.t }, 575);
    X.save(); X.translate(740, 384); X.scale(0.16, 0.08); rr(-300, -180, 600, 360, 18); fs('#e9edf2', 6); rr(-300, -180, 600, 70, 18); fs('#c0392b', 6); bigText(0, 20, 'BURTON', 90, '#222', 'center', 'Anton'); X.restore();
  });
  X.save(); X.filter = 'blur(5px)'; law_back(170, 640, 1.15, '#2a2018'); X.restore();
  tag(880, 140, 'THE MAN RUNNING THE MONEY', law_p(c, 'man'), 26);
}, { push: [1.0, 1.06], focus: [760, 360], hand: 0.8 });

// =========================================================== THE VAN ON THE ROAD (van_road profile; van_cab inside the cab)
// van_road: kerb y 478, road 490..720 (far lane ~575, near lane ~680); lamp heads (296,92), (660,118), (1170,92); poles x 320, 686, 1200
const B4_LAMPS = [[296, 92], [660, 118], [1170, 92]];
function b4_lit(x, y, s, sag) {   // the sodium pools passing over the van body: a warm wash, strongest under each lamp
  X.save(); X.translate(x, y); X.scale(s, s); X.translate(0, sag * 18); X.beginPath(); X.rect(-150, -150, 220, 110); X.moveTo(70, -150); X.lineTo(118, -110); X.lineTo(150, -100); X.lineTo(150, -40); X.lineTo(70, -40); X.closePath(); X.restore();
  X.save(); X.clip(); for (const [lx] of B4_LAMPS) { const k = Math.exp(-(((x - lx) / 170) ** 2)); if (k > 0.02) glow(lx, y - 150 * s, 260, 'rgba(255,160,60,A)', 0.55 * k); } X.restore();
}
function b4_vanDrive(x, y, s, t, o = {}) {
  const sag = o.sag ?? 1.8, vo = { col: '#b9b4a6', sag, lights: 1, tail: 1, spin: o.spin ?? t * 14 };
  X.save(); X.beginPath(); X.rect(-200, y - 8 * s, W + 400, 600); X.clip(); X.translate(0, 2 * (y - 8 * s)); X.scale(1, -1); X.globalAlpha = 0.22; van(x, y, s, 1, vo); X.restore();   // reflection in the wet road
  shadowAt(x, y - 6 * s, 300 * s, 0.4); van(x, y, s, 1, vo); b4_lit(x, y, s, sag);
  for (let i = 0; i < 4; i++) line(x - 200 * s - i * 40, y - 30 * s - i * 6, x - 250 * s - i * 40, y - 30 * s - i * 6, 3, 'rgba(255,255,255,.25)');   // spray
}
function b4_roadLife(t) {
  B4_LAMPS.forEach(([x, y], i) => glow(x, y + 6, 160, 'rgba(255,160,60,A)', 0.3 * b3_buzz(t, i)));
  u7_ripples(t, 500); rain(t, 160, 0.3);
}
def('van_road:van_side', c => {   // profile: the camera tracks with the van under the sodium lamps, riding very low
  const milk = c.start >= c.w('biggest') - 0.4, px = lerp(560, 720, ease(c.u)), z = 1.12;
  plBg('van_road', z, px, 380); b3_at(z, px, 380, () => {
    b4_roadLife(c.t);
    if (milk) { const mx = lerp(1360, 900, clamp(c.tc / 3.0)); milkFloat(mx, 562, 0.72, -1); }
    b4_vanDrive(px - 60 + 120 * ease(c.u), 655, 1.05, c.t);
  });
  if (!milk) { counter(640, 110, 26000000, clamp(c.since('about') / 1.0), 72, '#f2c14e', '£'); tag(640, 180, 'ABOUT', c.since('about') / 0.35, 22); }
  else { tag(640, 100, 'THE BIGGEST ROBBERY IN BRITISH HISTORY', c.since('biggest') / 0.35, 28); tag(640, 160, '(AT THE TIME)', c.since('time') / 0.35, 22); }
}, { push: [1.0, 1.03], focus: [640, 500], hand: 1.2 });
def('van_road:van_rear', c => {   // from behind, through the rain: the van shrinking away down the road toward the far lamps
  const z = 2.6, PX = 585, PY = 285; plBg('van_cab', z, PX, PY, 1.5, 0.05);
  b3_at(z, PX, PY, () => {
    const k = ease(c.tc / c.dur), d = lerp(1, 0.07, k), x = 575 - 115 * d, y = 300 + 118 * d, s = 0.55 * d;
    glow(x, y - 20 * s, 120 * s + 6, 'rgba(255,40,30,A)', 0.5);
    u7_vanRear(x, y, s, c.t);
    for (const [lx, ly] of [[595, 147], [532, 240], [362, 186], [448, 202]]) glow(lx, ly, 40, 'rgba(255,160,60,A)', 0.25 * b3_buzz(c.t, lx));
  });
  rain(c.t, 150, 0.3);
  tag(640, 110, 'GONE BEFORE BREAKFAST', c.since('gone') / 0.35, 32);
}, { push: [1.0, 1.05], focus: [640, 420] });
// van_cab: windscreen ~x 130..1150, y 62..440; rear-view mirror glass (531..744, 79..134); wipers rest along the bottom, pivots (505,432) and (900,428)
const B4_GLASS = [[130, 64], [400, 56], [880, 56], [1150, 64], [1150, 440], [130, 440]];
function b4_wiper(px, py, len, a) { const tx = px + Math.cos(a) * len, ty = py + Math.sin(a) * len; line(px, py, tx, ty, 7, INK); line(px, py, tx, ty, 3.5, '#3a3d44'); const bx = Math.cos(a) * 0.45 * len, by = Math.sin(a) * 0.45 * len; line(tx - bx, ty - by, tx, ty, 9, '#15161a'); }
def('van_road:van_cab', c => {   // inside the cab: the masked driver's eyes in the rear-view mirror; rain on the glass, the wipers sweeping
  plBg('van_cab');
  { const im = IMG.van_cab, sx = im.naturalWidth / 1320, sy = im.naturalHeight / 743;   // paint out the painted wipers with the strip of road just above them
    X.save(); X.filter = 'blur(2px)'; X.drawImage(im, (150 + 20) * sx, (384 + 11) * sy, 790 * sx, 24 * sy, 150, 408, 790, 30); X.restore(); }
  X.save(); poly(B4_GLASS); X.clip();
  for (const [lx, ly, k] of [[358, 104, 0], [448, 198, 1], [708, 205, 2], [1085, 122, 3]]) glow(lx, ly, 70, 'rgba(255,160,60,A)', 0.28 * b3_buzz(c.t, k));
  const p = (c.t * 0.55) % 1, sw = p < 0.5 ? Math.sin(p * 2 * Math.PI) : 0, a = lerp(Math.PI - 0.03, Math.PI * 1.72, sw);   // a wipe every ~1.8 s, then rest
  for (let i = 0; i < 46; i++) {   // beads on the glass slide down; the ones the blade has passed are gone until the next shower
    const x = 150 + rnd(i) * 980, y0 = 70 + rnd(i + 9) * 340, y = y0 + ((c.t * (8 + rnd(i + 3) * 18)) % 60), age = (p < 0.5 ? p : p - 0.5) * 1.8;
    const px0 = x < 700 ? 505 : 900, len = x < 700 ? 325 : 250, angN = (Math.atan2(y - 430, x - px0) + Math.PI * 2) % (Math.PI * 2);
    const wiped = p < 0.5 && angN > Math.PI && angN < a && Math.hypot(x - px0, y - 430) < len && rnd(i + 30) > age;
    if (wiped) continue; circ(x, y, 2.2 + rnd(i + 5) * 2.4); fs('rgba(205,220,240,.45)', 0); line(x, y - 9, x, y - 2, 1.2, 'rgba(205,220,240,.25)');
  }
  b4_wiper(505, 432, 325, a); b4_wiper(900, 428, 250, a);
  X.restore();
  X.save(); rr(531, 79, 213, 55, 16); X.clip(); X.fillStyle = '#20232b'; X.fillRect(531, 79, 213, 55);   // the mirror: a masked face, eye slot only
  const look = Math.sin(c.t * 1.6) > 0.5 ? 1 : 0, bl = (c.t % 3.1) < 0.12; X.save(); X.translate(637, 112); X.scale(1.0, 1.0);
  X.strokeStyle = 'rgba(255,255,255,.05)'; X.lineWidth = 3; for (let i = -110; i < 110; i += 11) { X.beginPath(); X.moveTo(i, -40); X.lineTo(i + 4, 40); X.stroke(); }
  rr(-62, -14, 124, 30, 15); fs('#e8b98f', 2.5); for (const k of [-1, 1]) { ell(k * 24 + look * 8, 1, 6, bl ? 1.2 : 8); fs(INK, 0); } X.restore();
  X.fillStyle = 'rgba(200,215,235,.08)'; X.fillRect(531, 79, 213, 55); X.restore();
  tag(640, 300, "IN TODAY'S MONEY", c.since('today') / 0.35, 26); if (c.since('money') > 0) counter(640, 370, 90000000, clamp(c.since('about') / 0.9), 64, '#f2c14e', '~£');
}, { push: [1.0, 1.06], focus: [640, 140], hand: 1.6 });
// the dawn newsstand: keep the stand, swap the code sky and skyline for a soft crop of the road plate
b3_src('van_road:newsstand', "const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b3656'); g.addColorStop(1, '#e8b27a'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);",
  "plBg('van_road', 1.6, 900, 315, 6, 0.1); b3_dawn([[-60, -60], [1340, -60], [1340, 330], [-60, 330]], 0, 330);");
b3_src('van_road:newsstand', "X.fillStyle = '#5a5250'; X.fillRect(-200, 600, W + 400, 200); skyline(600, '#3a3448', 3, 0.1);", "X.fillStyle = '#4a4648'; X.fillRect(-200, 640, W + 400, 200); rain(c.t, 80, 0.2);");

// =========================================================== light and camera
for (const k of ['squad:squad_wide', 'family_tree:squad_wide', 'arrests:squad_wide', 'taskforce:squad_wide']) litBy(k, -1.6, B4_WARM);
for (const k of ['interview:int_ots', 'interview:int_profile', 'interview:black_cu', 'relton:int_ots', 'relton:relton_cu']) litBy(k, -1.57, B4_INT);
Object.assign(A['interview:black_cu'], { hand: 1.4 });
Object.assign(A['relton:relton_cu'], { hand: 0.6 });
for (const k of ['squad:board_cu', 'family_tree:board_cu', 'arrests:board_cu', 'robbers_out:board_cu']) Object.assign(A[k], { hand: 0.5 });
Object.assign(A['arrests:board_cu'], { whipIn: 1 });
Object.assign(A['van_road:newsstand'], { hand: 1.0 });
