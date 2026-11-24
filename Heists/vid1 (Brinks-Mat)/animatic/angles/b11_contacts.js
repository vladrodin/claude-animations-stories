// b11_contacts (17 Nov): contact fixes after the full v5 watch (user: "characters overlap elements of the painted backgrounds,
// e.g. when they are sitting on a chair"). Every cut with people was checked at 25/50/85 % and zoomed where a figure meets furniture.
// Loaded LAST by index_plates.html (after b5_bubbles.js), so it patches the final versions of the helpers and angles.
// Fixes: furniture that should be in FRONT of a figure is redrawn over it from the painting (b11_platePoly), figures moved onto/off
// the painted furniture, seated legs on the Commons benches. Prefix b11_ on every top-level name.
const B11_DBG = /b11dbg/.test(location.search);

// redraw a polygon of a painted plate (plate coords, same transform as plBg(name)) over whatever was drawn there
function b11_platePoly(name, pts, z = 1, px = 640, py = 360) {
  X.save(); X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.clip(); plBg(name, z, px, py); X.restore();
  if (B11_DBG) { X.save(); X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); X.lineWidth = 2; X.strokeStyle = '#0ff'; X.stroke(); X.restore(); }
}
// patch an angle's source; every patch must hit, or the page logs an error (scan.py reports it)
function b11_patch(key, pairs) { const a = A[key]; if (!a) { console.error('b11: no angle ' + key); return; } let s = a.draw.toString();
  for (const [f, r] of pairs) { if (!s.includes(f)) { console.error('b11: patch missed in ' + key + ': ' + f.slice(0, 60)); continue; } s = s.split(f).join(r); }
  a.draw = (0, eval)('(' + s + ')'); }
function b11_patchFn(name, pairs) { let s = window[name].toString();
  for (const [f, r] of pairs) { if (!s.includes(f)) { console.error('b11: patch missed in ' + name + ': ' + f.slice(0, 60)); continue; } s = s.split(f).join(r); }
  window[name] = (0, eval)('(' + s + ')'); }

// =========================================================== THE DOCK, CLOSE (ob_dock)
// v5: the defendants stood ON the brass posts (posts x 55, 325, 610, 900, 1228 vanished behind their bodies, e.g. a single man at x 640
// hid the post at 610), and in the glides they slid 3x faster than the dock itself. Now: everyone stands in a gap between posts,
// moves with the painting (one transform), and the posts are redrawn from the painting in front of them, behind the glass tint.
const B11_POSTS = [55, 325, 610, 900, 1228];
const B11_SLOTS = { 1: [755], 2: [449, 798], 3: [467, 755, 1064], 4: [190, 467, 755, 1064], 5: [190, 395, 515, 755, 1064], 6: [118, 262, 402, 540, 755, 1064] };
law_dock = function (c, ids, o = {}) {
  const t = c.t, n = ids.length, glide = !!o.glide;
  // single man: the gap 610..900 centred on screen (z 1.2 so the painting still fills the frame); two: both gaps either side of 610
  const g = glide ? clamp(o.glide / (n > 4 ? 600 : 470)) : 0;
  const z = n === 1 ? 1.2 : 1.12, px = n === 1 ? 755 : glide ? lerp(560, 720, g) : 611;
  const S = (x, y) => [640 + (x - px) * z, 360 + (y - 360) * z];
  plBg('ob_dock', z, px, 360);
  if (o.flip) law_flipCal(480, 92, 0.7, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else if (o.cal) calendar(480, 92, 0.7, o.cal[0], o.cal[1]);
  const rail = S(0, 412)[1], slots = B11_SLOTS[Math.min(6, n)]; window.B11_DOCKX = ids.map((_, i) => S(slots[i] ?? slots[slots.length - 1], 0)[0]);
  b8_above(rail, () => ids.forEach((id, i) => { const x = S(slots[i] ?? slots[slots.length - 1], 0)[0];
    law_def(id, Object.assign({ x, y: 480, s: 1.1, face: o.face || 1, t: t + i, eyes: 'dot' }, (o.p && o.p[i]) || {})); if (o.after) o.after(i, x); }));
  // the brass posts stand in front of whoever is behind them
  X.save(); X.translate(640, 360); X.scale(z, z); X.translate(-px, -360);
  for (const x of B11_POSTS) b11_platePoly('ob_dock', [[x - 11, 168], [x + 11, 168], [x + 11, 414], [x - 11, 414]]);
  X.restore();
  const [gx0, gy0] = S(50, 175), [gx1, gy1] = S(1228, 412);
  X.fillStyle = 'rgba(150,200,215,.10)'; X.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
  line(gx0, gy0, gx1, gy0, 7 * z, '#d8b45a');
  b8_lampLife(t, [S(235, 50).concat(90), S(745, 50).concat(90)]);
};
// Reader's walking frame: inside the dock in the gap right of him (post 900 is at screen 814 now), clipped at the new rail line
b11_patch('reader_later:dock_cu', [['b8_above(412, () => law_frame(880, 470, 1.0));', 'b8_above(422, () => law_frame(960, 478, 1.0));']]);

// =========================================================== THE OLD BAILEY, WIDE: four in the dock overran the glass (x 1020..1252)
b11_patchFn('law_bailey', [['x: 1136 + (i - (a.length - 1) / 2) * 62', 'x: 1136 + (i - (a.length - 1) / 2) * Math.min(62, 162 / Math.max(1, a.length - 1))']]);

// =========================================================== THE WITNESS BOX (black_court): Black walked INTO the box's side (face over its rail)
b11_patch('black_court:witness_box', [['lerp(160, 520, ease(c.tc / 2.8))', 'lerp(160, 486, ease(c.tc / 2.8))']]);

// =========================================================== THE CAFE: the contact at the back table sat on the chair's BACK
// cf_int: the near chair at the back table, seen from behind: back x 668..726, y 343..398, seat ~405, legs to 458
const B11_CF_CHAIR = [[666, 341], [728, 341], [731, 400], [727, 460], [664, 460], [663, 400]];
b11_patchFn('pl_cafeSet', [["X.save(); X.translate(700, 418 - 0.9 * 136); circ(0, 0, 0.9 * 58); fs('#1e1a18'); X.restore();",
  "X.save(); X.translate(700, 418 - 0.9 * 136); circ(0, 0, 0.9 * 58); fs('#1e1a18'); X.restore(); b11_platePoly('cf_int', B11_CF_CHAIR);"]]);

// =========================================================== THE SMELTER (melt): he stood inside the painted stool (seat x 400..490, legs to 530)
// now he stands on the floor left of it, in front of the shelves; the tongs still reach the furnace mouth
b11_patch('melt:smelter_wide', [['const x = 420, y = 570, s = 1.2;', 'const x = 318, y = 588, s = 1.2;'], ['const x = 400, y = 570, s = 1.2;', 'const x = 305, y = 588, s = 1.2;']]);

// =========================================================== THE GOLD FIXING ROOM: the two bankers in the front chairs
// v5: the backs of their heads were pasted ON the chairs' backs (head centre y ~632, below the chair tops). Now the heads rise above
// the chair backs and the painted backs are redrawn in front of their shoulders.
// fix_room front chairs (backs, seen from behind): left top (308,552)->(440,590), bottom ~700; right top (874,598)->(1002,566), bottom ~710
const B11_FIXL = [[306, 551], [340, 557], [400, 584], [438, 588], [449, 600], [461, 706], [420, 708], [338, 670], [318, 600]];
const B11_FIXR = [[872, 597], [920, 598], [962, 584], [1000, 565], [1006, 576], [986, 652], [971, 690], [880, 714], [866, 690], [868, 620]];
b11_patchFn('law_fixWide', [["law_back(440, 650, 0.45, '#3a2a20', '#4a4f5a'); law_back(905, 640, 0.45, '#8a8a8a', '#3d4450');",
  "b8_above(604, () => { law_back(378, 566, 0.45, '#3a2a20', '#4a4f5a'); law_back(935, 566, 0.45, '#8a8a8a', '#3d4450'); }); b11_platePoly('fix_room', B11_FIXL); b11_platePoly('fix_room', B11_FIXR);"]]);
// the 1986 glide: the name labels follow the men (they were placed for the old, faster slide)
b11_patch('noye_86:dock_cu', [["law_name(650 - g, 70, 'BRIAN READER'", "law_name(B11_DOCKX[1], 70, 'BRIAN READER'"], ["tag(300 - g, 70, 'NOYE · 14 YEARS'", "tag(Math.max(110, B11_DOCKX[0]), 70, 'NOYE · 14 YEARS'"]]);

// =========================================================== THE HOUSE OF COMMONS: the front row's legs
// v5: the kit's short sitting legs left the front row (row A, by the aisle) with feet hanging in the air over the seat. cm_wide, measured
// on a 20 px grid: row A's seat front edge (the light piping) runs (257,620)->(410,433), the seat front panel below it ~80 px x s deep.
// Now row A's shins reach the carpet in front of the bench (b4_sit); rows B and C stay hidden behind the back rails in front of them.
b11_patchFn('b10_mps', [["person({ x, y, s, pose: 'sit', face: -side,", "(r === 2 ? (oo => b4_sit(person, oo, b10_onLine([M(257), 620, M(410), 433], x + 34 * s * -side) + 80 * s)) : person)({ x, y, s, pose: 'sit', face: -side,"]]);

// =========================================================== THE INTERVIEW ROOM (sq_int): the table's near legs
// v5: the seated men's shins (b4_sit, knees at x seat +- 51) were drawn over the table's near legs, as if they sat in front of the
// table instead of with their knees under it. sq_int near legs measured on a 10 px grid: x 451..466 and 815..831, y 405..590.
const B11_INT_LEGS = [[[450, 404], [467, 404], [467, 592], [450, 592]], [[814, 404], [832, 404], [832, 592], [814, 592]]];
function b11_intLegs() { for (const p of B11_INT_LEGS) b11_platePoly('sq_int', p); }
// these angles are wrapped by litBy (b3), so the legs go in a wrapper after the draw, under the same plate transform;
// over the shoulder only the far man's near leg (the left one is behind the blurred foreground head)
function b11_after(key, fn) { const a = A[key]; if (!a) { console.error('b11: no angle ' + key); return; } const d0 = a.draw; a.draw = c => { d0(c); fn(c); }; }
b11_after('interview:int_profile', () => b11_intLegs());
for (const k of ['interview:int_ots', 'relton:int_ots']) b11_after(k, () => b10_view(1.55, 800, 330, () => b11_platePoly('sq_int', B11_INT_LEGS[1])));
