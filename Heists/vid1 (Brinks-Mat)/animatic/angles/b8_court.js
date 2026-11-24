// b8_court (16 Nov): rollout batch 3. The Old Bailey (ob_wide, ob_judge_low, ob_dock), the Bank of England at night (boe_ext)
// and the gold fixing room (fix_room) redrawn on painted plates, the same way as b4_squad_van.js: the a2_law.js helpers
// (law_bailey, law_dock, law_judge, law_witBox, law_boe, law_fix, law_fixWide) are replaced, so every shot that calls them
// gets the painting. Loaded only by index_plates.html, after b4/b7 (uses plBg, IMG). Prefix b8_ on every top-level name.
// Plate coordinates = screen units at zoom 1, measured on each painting with a 40 px grid.

const B8_PL = ['ob_wide', 'ob_judge_low', 'ob_dock', 'boe_ext', 'fix_room'];
for (const n of B8_PL) { IMG[n] = new Image(); IMG[n].src = `../art/img/${n}.jpg`; }
window.platesReady = Promise.all([window.platesReady, ...B8_PL.map(n => new Promise(r => { if (IMG[n].complete) r(); else { IMG[n].onload = r; IMG[n].onerror = r; } }))]);

function b8_above(y, fn) { X.save(); X.beginPath(); X.rect(-400, -400, W + 800, y + 400); X.clip(); fn(); X.restore(); }
function b8_motes(t, x0, y0, w, h, n = 16, a = 0.35) {   // dust drifting in a light beam
  for (let i = 0; i < n; i++) { const u = (t * 0.03 + i * 0.137) % 1, x = x0 + ((i * 97.3) % w) + Math.sin(t * 0.7 + i) * 12, y = y0 + h - u * h;
    circ(x, y, 1.6 + (i % 3) * 0.6); fs(`rgba(255,240,205,${a * Math.sin(u * Math.PI)})`, 0); }
}
function b8_lampLife(t, pts) { pts.forEach(([x, y, r], i) => glow(x, y, r, 'rgba(255,214,140,A)', 0.10 + 0.04 * Math.sin(t * 2.3 + i * 1.7))); }

// =========================================================== THE OLD BAILEY, WIDE
// ob_wide: judge's chair (645, 242..300), bench top y 307 (x 488..790); emblem (641,163) r 47; wall clock (916,172) r 34;
//          dock glass x 1020..1252, y 240..398, dock front top y 400, brass posts x 1022, 1062, 1105, 1248;
//          gallery rail top runs (0,45) -> (285,205); witness box x 100..300, top y 388; clerks' table top y 418, green lamps (463,375) (817,375)
const B8_DOCK = [1020, 240, 1252, 398];
law_bailey = function (c, o = {}) {
  const t = c.t; plBg('ob_wide');
  b8_motes(t, 420, 20, 440, 260, 18, 0.3);   // the skylight beam
  // the public gallery: heads just above the rail, the sketch artist drawing
  X.save(); X.beginPath(); X.moveTo(-50, -50); X.lineTo(420, -50); X.lineTo(420, 45 + 420 * 0.563); X.lineTo(-50, 45 - 50 * 0.563); X.closePath(); X.clip();
  [[35, '#e0b088'], [95, SKIN], [210, '#d8a880'], [262, '#f3cfa8']].forEach(([x, sk], i) => { const y = 45 + x * 0.563 - 13 + Math.sin(t * 1.3 + i) * 1.2; circ(x, y, 15); fs(sk, 2); });
  { const x = 150, y = 45 + x * 0.563 - 13; circ(x, y, 15); fs(SKIN, 2); X.save(); X.translate(x + 22, y + 2); X.rotate(-0.25); rr(-14, -16, 28, 20, 2); fs('#f4efe2', 1.5); line(-6, -6 + Math.sin(t * 9) * 3, 5, -4, 1.5, '#555'); X.restore(); }
  X.restore();
  // calendar on the panelling right of the clock
  if (o.flip) law_flipCal(1085, 110, 0.5, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else calendar(1085, 110, 0.5, (o.cal || ['', ''])[0], (o.cal || ['', ''])[1]);
  // the judge in the red chair, behind the bench
  b8_above(306, () => law_judgeP(645, 352, 0.5, t, o.judge || {}));
  // the witness box (left): the a2 callback draws Black at (500,540) s 0.55, moved into the painted box
  if (o.witness) b8_above(388, () => { X.save(); X.translate(-300, -100); o.witness(); X.restore(); });
  // the dock: defendants behind the glass, the side door at its back
  if (o.door !== undefined) { rr(1196, 262, 44, 136, 2); fs('#120c08', 2); rr(1196, 262, 44 * (1 - o.door), 136, 2); fs('#4a3222', 2); }
  b8_above(399, () => (o.dock || []).forEach((id, i, a) => law_def(id, { x: 1136 + (i - (a.length - 1) / 2) * 62, y: 425, s: 0.52, face: -1, t: t + i, eyes: 'dot' })));
  X.fillStyle = 'rgba(150,200,215,.12)'; X.fillRect(B8_DOCK[0], B8_DOCK[1], B8_DOCK[2] - B8_DOCK[0], B8_DOCK[3] - B8_DOCK[1]);
  for (const x of [1022, 1062, 1105, 1248]) line(x, 270, x, 398, 4, '#c9a24a');
  // the clerks' lamps
  b8_lampLife(t, [[463, 380, 70], [817, 380, 70], [533, 262, 50], [752, 262, 50]]);
};

// =========================================================== THE DOCK, CLOSE
// ob_dock: dock front top (rail) y 412, glass x 50..1228, y 175..412, brass posts x 55, 325, 610, 900, 1228; wall lamps (235,50) (745,50); side door x 900..1080
law_dock = function (c, ids, o = {}) {
  const t = c.t, gx = o.glide || 0, g = clamp(gx / 470), z = gx ? 1.12 : 1, px = gx ? 571 + g * 138 : 640;
  const S = (x, y) => [640 + (x - px) * z, 360 + (y - 360) * z];
  plBg('ob_dock', z, px, 360);
  if (o.flip) law_flipCal(480, 92, 0.7, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else if (o.cal) calendar(480, 92, 0.7, o.cal[0], o.cal[1]);
  const rail = S(0, 412)[1];
  // standing behind the dock front, seen from the waist up: hip just above the rail, head clear of the top bar (y 175)
  b8_above(rail, () => { X.save(); X.translate(-gx, 0); ids.forEach((id, i) => { const x = (o.xs ? o.xs[i] : 640 + (i - (ids.length - 1) / 2) * 300);
    law_def(id, Object.assign({ x, y: 480, s: 1.1, face: o.face || 1, t: t + i, eyes: 'dot' }, (o.p && o.p[i]) || {})); if (o.after) o.after(i, x); }); X.restore(); });
  const [gx0, gy0] = S(50, 175), [gx1, gy1] = S(1228, 412);
  X.fillStyle = 'rgba(150,200,215,.10)'; X.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
  line(gx0, gy0, gx1, gy0, 7 * z, '#d8b45a');
  b8_lampLife(t, [S(235, 50).concat(90), S(745, 50).concat(90)]);
};

// =========================================================== THE JUDGE, LOW ANGLE
// ob_judge_low: red chair x 590..690, top y 285; bench top y 368; skylight beam x 300..980
law_judge = function (c, o = {}) {
  plBg('ob_judge_low'); b8_motes(c.t, 330, 20, 620, 330, 20, 0.35);
  b8_above(368, () => law_judgeP(640, 470, 1.15, c.t, o));
  b8_lampLife(c.t, [[452, 330, 70], [825, 330, 70], [105, 500, 110], [1170, 500, 110]]);
};

// close shots near the witness box and the jury: the code panels swapped for a blurred crop of the painting
function b8_patch(key, bg) { const a = A[key]; if (!a) { console.error('b8: no angle ' + key); return; } let src = a.draw.toString();
  src = src.replace(/room\([^;]*\);\s*for \(let i = 0; i < 7; i\+\+\) \{ rr\(i \* 200 - 60, 120, 160, \d+, 6\); fs\([^)]*\); \}/, bg + ';');
  a.draw = eval('(' + src + ')'); }
law_witBox = function (c, grip) {
  plBg('ob_wide', 2.3, 200, 300, 5, 0.18);
  law_wit(c, 640, 640, 1.4, { eyes: 'worry' }); law_wood(380, 500, 520, 260, '#5a3e28'); rr(370, 490, 540, 22, 4); fs('#7a5a3a');
  if (grip) for (const k of [-1, 1]) { const sq = Math.sin(c.t * 14) * 1.5; mitten(640 + k * 90 + sq, 498, SKIN); circ(640 + k * 90 + sq, 498, 11); fs(SKIN, 3); }
};
b8_patch('black_court:witness_box', "plBg('ob_wide', 1.7, 380, 330, 4, 0.15)");
b8_patch('trial_84:witness_ots', "plBg('ob_wide', 2.0, 955, 300, 5, 0.15)");
b8_patch('launder_trials:bailey_desk', "plBg('ob_wide', 2.0, 640, 360, 5, 0.15)");
{ const a = A['noye_trial:jury_cu']; if (a) { let s = a.draw.toString(); s = s.replace(/room\([^;]*\);\s*for \(let i = 0; i < 7; i\+\+\) \{[^}]*\}/, "plBg('ob_wide', 2.0, 640, 230, 6, 0.2);"); a.draw = eval('(' + s + ')'); } }

// =========================================================== THE BANK OF ENGLAND AT NIGHT
// boe_ext: the windows that light one by one (x, y, w, h); door (600..680, 365..495); steps y 495..620; lamps (243,335) (1033,335)
const B8_WIN = [[65, 194, 40, 28], [155, 194, 40, 28], [240, 194, 40, 28], [22, 258, 52, 56], [112, 258, 52, 56], [207, 258, 52, 56],
  [435, 176, 26, 20], [525, 176, 26, 20], [730, 176, 26, 20], [820, 176, 26, 20], [420, 222, 36, 46], [515, 222, 36, 46], [733, 222, 36, 46], [828, 222, 36, 46],
  [1000, 194, 36, 28], [1165, 194, 36, 28], [1255, 194, 28, 28], [1015, 258, 54, 56], [1110, 258, 54, 56], [1202, 258, 54, 56]];
law_boe = function (c, o = {}) {
  const t = c.t; plBg('boe_ext');
  B8_WIN.forEach(([x, y, w, h], k) => { const on = o.allOn || (t - c.start) * 3 > ((k * 7) % 20) * 0.32; if (!on) return;
    X.fillStyle = 'rgba(242,208,128,.85)'; X.fillRect(x, y, w, h); line(x + w / 2, y, x + w / 2, y + h, 2, 'rgba(90,60,30,.6)'); line(x, y + h / 2, x + w, y + h / 2, 2, 'rgba(90,60,30,.6)');
    glow(x + w / 2, y + h / 2, w * 1.6, 'rgba(255,200,110,A)', 0.22); });
  b8_lampLife(t, [[243, 335, 120], [1033, 335, 120]]);
  for (let i = 0; i < 6; i++) { const x = (i * 211) % 1280, y = 20 + (i * 37) % 70; circ(x, y, 1.6); fs(`rgba(255,255,240,${0.4 + 0.4 * Math.sin(t * 2 + i * 1.9)})`, 0); }
};
def('jmb_crash:boe_low', c => { law_boe(c); tag(640, 625, 'MEANWHILE...', law_p(c, 'meanwhile'), 30); tag(640, 572, 'THE BANK OF ENGLAND', 1, 20); }, { push: [1.0, 1.06], focus: [640, 300] });
def('jmb_crash:boe_car', c => {   // a car pulls up at the foot of the steps; a man hurries up them to the door with papers
  law_boe(c, { allOn: 1 }); const cx = lerp(-260, 330, ease(c.tc / 1.2)); car(cx, 700, 1.0, 1, '#1a1a22'); if (c.tc < 1.2) glow(cx + 95, 672, 80, 'rgba(255,240,200,A)', 0.6);
  const u = clamp((c.tc - 1.2) / 2.2), x = lerp(470, 640, u), y = lerp(640, 497, u), s = lerp(0.5, 0.36, u);
  if (c.tc > 1.2) { shadowAt(x, y, 120 * s); law_suit({ x, y, s, walk: u < 1 ? c.t * 12 : 0, face: 1, t: c.t, hold: (hx, hy) => paper(hx, hy - 10, 40, 50, 0.2, 3) }); }
  tag(1000, 660, 'SUN 30 SEPT 1984', law_p(c, 'sunday'), 28);
}, { push: [1.0, 1.04] });

// =========================================================== THE GOLD FIXING ROOM
// fix_room: price board x 715..1035, y 10..155; table top centre lamp (660,420); chairs: back (665,270) left (355,360) right (1000,350) front-left (430,630) front-right (900,620);
//           phones (640,330) (465,380) (865,385) (465,512) (812,530); table edge near the back chair y 318; side lamps (640,125) (1112,150)
function b8_board(c, o, x, y, s) {
  const tick = Math.floor((c.t - (o.t0 || c.start)) * 2.2);
  X.save(); X.translate(x, y); X.scale(s, s); bigText(0, -26, 'GOLD  $ / OZ', 20, '#f2c14e');
  bigText(0, 30, '$' + (380 + ((tick * 37) % 9) * 0.25 + (o.ticks ? tick * 0.25 : 0)).toFixed(2), 44, '#7fdc6a', 'center', 'Anton'); X.restore();
}
law_fix = function (c, o = {}) {   // close-ups in the room: the panelled wall blurred, the price board sharp
  plBg('fix_room', 1.9, 760, 150, 5, 0.15); rr(470, 50, 340, 130, 6); fs('#111', 4); b8_board(c, o, 640, 107, 1);
};
law_fixWide = function (c, dipT) {
  const t = c.t; plBg('fix_room'); b8_board(c, { ticks: dipT !== undefined }, 875, 80, 1.1);
  const sit = (o, clipY) => b8_above(clipY, () => law_suit(o));
  const B = [{ x: 665, y: 352, s: 0.5, face: 1, clip: 318 }, { x: 352, y: 438, s: 0.55, face: 1, clip: 999 }, { x: 1005, y: 430, s: 0.55, face: -1, clip: 999 }];
  const look = [{ hair: 'grey', tie: LAW_FIXCOL[2], pose: 'phone' }, { hair: 'grey', tie: LAW_FIXCOL[0], glasses: false }, { hair: 'short', tie: LAW_FIXCOL[3] }];
  B.forEach((b, i) => sit(Object.assign({ x: b.x, y: b.y, s: b.s, face: b.face, pose: 'sit', t: t + i, hairCol: '#4a3a2a' }, look[i]), b.clip));
  const F = [[640, 335], [455, 405], [850, 410], [505, 540], [760, 552]];   // each seat's flag on the table, in front of its phone
  const order = [2, 0, 3, 4, 1];
  F.forEach(([x, y], i) => law_flag(x, y, 0.55, LAW_FIXCOL[order[i]], dipT === undefined ? 0 : ease((t - dipT - i * 0.5) / 0.3)));
  law_back(440, 650, 0.45, '#3a2a20', '#4a4f5a'); law_back(905, 640, 0.45, '#8a8a8a', '#3d4450');   // two bankers seen from behind, in the front chairs
  b8_lampLife(t, [[660, 430, 160], [640, 130, 70], [1112, 150, 70]]);
};
// the fixing wide: the bank's name sits over the price board's wall, clear of the banker at the back of the table
{ const a = A['fixing:fix_wide']; if (a) { a.draw = eval('(' + a.draw.toString().replace("tag(640, 250, 'JOHNSON MATTHEY BANKERS'", "tag(360, 60, 'JOHNSON MATTHEY BANKERS'").replace("tag(640, 250, 'THE WORLD PRICE OF GOLD'", "tag(360, 60, 'THE WORLD PRICE OF GOLD'").replace("tag(1050, 120, 'TWICE A DAY'", "tag(360, 112, 'TWICE A DAY'") + ')'); } }
// Reader's walking frame stands inside the dock, behind the rail
{ const a = A['reader_later:dock_cu']; if (a) a.draw = eval('(' + a.draw.toString().replace('law_frame(900, 500, 1.2);', 'b8_above(412, () => law_frame(880, 470, 1.0));').replace('mitten(660, 360, SKIN); circ(660, 360, 16)', 'mitten(655, 292, SKIN); circ(655, 292, 14)') + ')'); }
