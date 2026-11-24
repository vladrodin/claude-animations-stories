// b9_trail (16 Nov): rollout batch 4, the gold trail. The smelter (sm_wide), Scadlynn outside and in (sc_ext, sc_counter),
// the bank hall and its high street (bk_wide, bk_ext), the cafe by Farringdon inside and out (cf_int, cf_ext) and Cyclops Wharf
// from the river and from above (wf_wide, wf_aerial) redrawn on painted plates, the same way as b8_court.js: the a3_places.js
// place helpers are replaced and the shots that stood people in the old code rooms are re-defined with the same action, tags
// and timing, on the painted floors. Close-ups keep their own drawing over a blurred crop of the painting.
// Loaded only by index_plates.html, right after b8 (uses plBg, IMG, b8_above, b8_lampLife). Prefix b9_ on every top-level name.
// Plate coordinates = screen units at zoom 1, measured on each painting with a 40 px grid.

const B9_PL = ['sm_wide', 'sc_ext', 'sc_counter', 'bk_wide', 'bk_ext', 'cf_int', 'cf_ext', 'wf_wide', 'wf_aerial'];
for (const n of B9_PL) { IMG[n] = new Image(); IMG[n].src = `../art/img/${n}.jpg`; }
window.platesReady = Promise.all([window.platesReady, ...B9_PL.map(n => new Promise(r => { if (IMG[n].complete) r(); else { IMG[n].onload = r; IMG[n].onerror = r; } }))]);

const b9_fl = t => 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 3.7 + 1);   // a fire / bulb flicker 0..1
function b9_steam(x, y, t, n = 2, h = 22, a = 0.3, w = 5) {   // a wisp rising from (x,y)
  X.strokeStyle = `rgba(235,235,240,${a})`; X.lineWidth = w;
  for (let k = 0; k < n; k++) { X.beginPath(); for (let i = 0; i < h; i++) { const xx = x + k * 14 + Math.sin(t * 2.4 + i * 0.45 + k) * (2 + i * 0.5), yy = y - i * 7; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); }
}
function b9_rainOn(x0, y0, x1, y1, t, n = 70, a = 0.35) {   // rain behind glass + drops running down the pane
  X.save(); X.beginPath(); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip(); rain(t * 1.1, n, a);
  for (let i = 0; i < 12; i++) { const u = (t * 0.25 + rnd(i * 3 + 1)) % 1, x = x0 + rnd(i + 7) * (x1 - x0), y = y0 + u * (y1 - y0);
    line(x, y - 14, x, y, 2, `rgba(210,225,245,${0.5 * (1 - u)})`); circ(x, y, 2.4); fs(`rgba(220,235,255,${0.6 * (1 - u)})`, 0); }
  X.restore();
}

// =========================================================== THE SMELTER
// sm_wide: furnace x 510..720 (front base y 505), glowing mouth centre (622,342) r 62, crucible in it top y 345; chimney x 590..655 up to 0;
//          stool seat (445,418) x 400..490, legs to y 530 (footrest rung y 480); workbench top y 345 x 845..1280, legs to y 525, vice (905,320), hacksaw (1165,350);
//          shelves x 160..410 (y 80..470); night window x 815..955, y 85..225; lantern (942,200); hanging lamp (1035,172); rug in front of the furnace y 510..550;
//          floor y > 510. Scale: ~190 px per metre at y 530 (stool and bench), so a standing adult at y 560 is s ~1.2.
function b9_furnaceLife(t, sparks = 1) {
  const f = b9_fl(t);
  glow(622, 342, 150, 'rgba(255,150,50,A)', 0.16 + 0.12 * f); glow(620, 545, 320, 'rgba(255,140,50,A)', 0.08 + 0.06 * f);   // the mouth, the floor in front
  if (sparks) pl_sparks(622, 318, t, 9, 70, 150, 5);
  glow(942, 200, 46, 'rgba(255,190,90,A)', 0.25 + 0.15 * Math.sin(t * 7) * Math.sin(t * 2.3)); glow(1035, 185, 90, 'rgba(255,240,180,A)', 0.07 + 0.03 * Math.sin(t * 1.3));
  for (let i = 0; i < 3; i++) { const y = 300 - ((t * 40 + i * 50) % 150); X.strokeStyle = 'rgba(255,220,170,.07)'; X.lineWidth = 5; X.beginPath(); for (let x = 560; x < 690; x += 16) X.lineTo(x, y + Math.sin(x * 0.05 + t * 5 + i) * 4); X.stroke(); }   // heat shimmer
}
pl_smelterSet = function (t) { plBg('sm_wide'); b9_furnaceLife(t); };
const B9_MOUTH = [612, 352];   // where the tongs reach into the pot
function b9_tongs(x, y, s, L) {   // tongs from the hand of a carry-pose figure at (x,y,s) into the furnace mouth; L 0..1 in/out
  return (hx, hy) => { const sx = x + hx * s, sy = y + hy * s, a = Math.atan2(B9_MOUTH[1] - sy, B9_MOUTH[0] - sx), d = Math.hypot(B9_MOUTH[0] - sx, B9_MOUTH[1] - sy) * (0.88 + 0.12 * L) / s;
    line(hx, hy, hx + Math.cos(a) * d, hy + Math.sin(a) * d, 5, '#333'); line(hx, hy + 6, hx + Math.cos(a + 0.06) * d, hy + 6 + Math.sin(a + 0.06) * d, 5, '#333'); };
}
def('melt:smelter_wide', c => {
  pl_smelterSet(c.t);
  if (c.start < c.w('so')) {   // first: the figure feeds the furnace with tongs
    const x = 420, y = 570, s = 1.2; shadowAt(x, y + 2, 150); pl_smelterMan(x, y, s, 1, c.t, 'carry', b9_tongs(x, y, s, 0.5 + 0.5 * Math.sin(c.t * 3)));
    pl_cat(830, 600, 1.0, c.t, -1);
    tag(250, 80, 'STEP 1: MELT IT', c.since('step') / 0.35, 32);
  } else {                      // the cat squints at the glow
    const x = 400, y = 570, s = 1.2; shadowAt(x, y + 2, 150); pl_smelterMan(x, y, s, 1, c.t, 'carry', b9_tongs(x, y, s, 0.5 + 0.5 * Math.sin(c.t * 2)));
    glow(800, 560, 120, 'rgba(255,170,60,A)', 0.3); pl_cat(830, 600, 1.0, c.t, -1, 'squint');
    tag(300, 80, 'ANY OLD SCRAP GOLD', c.since('scrap') / 0.35, 30);
  }
}, { push: c => c.start < c.w('so') ? [1.0, 1.06] : [1.04, 1.12], focus: [640, 420] });
def('platinum:smelter_wide', c => {   // the figure slumped on the painted stool, feet on its rung, the cat yawning
  pl_smelterSet(c.t);
  X.save(); X.translate(445, 424); X.rotate(0.05 * Math.sin(c.t * 0.8)); X.translate(-445, -424); pl_smelterMan(445, 424, 1.15, 1, c.t, 'sit'); X.restore();
  bigText(520, 205, 'phew', 22, 'rgba(241,230,200,.6)');
  pl_cat(830, 600, 1.0, c.t, -1, 'yawn');
  tag(640, 80, 'HIDING 3 TONS', c.since('hiding') / 0.35, 30); tag(640, 140, '= A LOT OF WORK', c.since('lot') / 0.35, 26);
}, { push: [1.0, 1.06], focus: [560, 420] });
def('hook:smelter_wide', c => {   // the teaser glimpse: the same backroom, empty, glow and sparks
  plBg('sm_wide'); b9_furnaceLife(c.t); pl_sparks(622, 330, c.t * 1.4, 14, 90, 190, 8);
  tag(640, 90, 'A BACKYARD FURNACE', c.since('furnace') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [620, 360] });
// looking down into the pot: the furnace front and the floor round it, blurred, instead of a black void
pl_crucibleTop = eval('(' + pl_crucibleTop.toString().replace("X.fillStyle = '#1a0f0a'; X.fillRect(-200, -200, W + 400, H + 400);", "plBg('sm_wide', 2.6, 620, 470, 8, 0.5);") + ')');
// the bench close-ups: the painted bench and tool wall, blurred, above the code plank
pl_benchSet = function (t) {
  plBg('sm_wide', 2.0, 960, 240, 6, 0.3);
  X.fillStyle = '#5c3f2a'; X.fillRect(-200, 300, W + 400, H + 200);
  for (let i = 0; i < 9; i++) line(-50, 330 + i * 46, 1330, 334 + i * 46 + Math.sin(i * 2) * 4, 2, 'rgba(0,0,0,.18)');
  for (let i = 0; i < 6; i++) { circ(140 + rnd(i) * 1000, 360 + rnd(i + 5) * 320, 6 + rnd(i + 9) * 8); fs('rgba(20,10,5,.35)', 0); }
  X.fillStyle = 'rgba(0,0,0,.4)'; X.fillRect(-200, 300, W + 400, 8);
  glow(-80, 320, 760, 'rgba(255,120,30,A)', 0.32 + 0.05 * Math.sin(t * 13) * Math.sin(t * 7));
  for (let i = 0; i < 4; i++) { const y = 300 - ((t * 80 + i * 90) % 300); X.strokeStyle = 'rgba(255,220,170,.06)'; X.lineWidth = 5; X.beginPath(); for (let x = 0; x < W; x += 30) X.lineTo(x, y + Math.sin(x * 0.02 + t * 5 + i) * 6); X.stroke(); }
};

// =========================================================== SCADLYNN, OUTSIDE
// sc_ext: blank green fascia x 235..1000, y 55..160 (centre 617,108); door x 285..400, y 175..485, bell (343,195) body x 328..362, y 178..212;
//         bow window x 445..935, y 175..410, stallriser to y 490; pavement y 490..560, kerb 560, road below; lamp post x 1235; post box (1195, 340..510).
//         Scale: door 310 px ~ 2.1 m, so an adult on the pavement (y ~495) is s ~1.0.
const B9_DOOR = [285, 175, 115, 310];
pl_shopFront = function (t, o = {}) {
  plBg('sc_ext');
  bigText(617, 102, 'SCADLYNN', 64, '#e8c15a', 'center', 'Anton'); bigText(617, 145, 'BULLION  ·  BRISTOL', 18, '#c9b98e');
  glow(690, 300, 240, 'rgba(255,200,110,A)', 0.10 + 0.03 * Math.sin(t * 1.7));   // the window display
  for (let i = 0; i < 4; i++) if (Math.sin(t * 2.6 + i * 1.9) > 0.93) glow(500 + i * 120, 378, 30, 'rgba(255,255,220,A)', 0.8);   // a glint on the gold
  const op = o.open || 0, [dx, dy, dw, dh] = B9_DOOR;
  if (op > 0) { rr(dx, dy, dw, dh, 2); fs('#120d09', 2); glow(dx + dw / 2, dy + dh * 0.55, 120, 'rgba(255,210,140,A)', 0.45 * op);
    X.save(); X.translate(dx, dy); X.scale(1 - 0.75 * op, 1); rr(0, 0, dw, dh, 2); fs('#1f3a33', 3); rr(16, 56, dw - 32, 130, 2); fs('#8a6a3a', 2); line(dw / 2, 56, dw / 2, 186, 3); rr(16, 206, dw - 32, 86, 2); fs(null, 2); rr(30, 192, dw - 60, 8, 2); fs('#c9a24a', 1.5); X.restore(); }
  if (o.ring) { const sw = o.ring * Math.sin(t * 22) * 0.5; X.save(); X.translate(343, 176); X.rotate(sw); X.beginPath(); X.moveTo(-17, 36); X.quadraticCurveTo(-14, 4, 0, 2); X.quadraticCurveTo(14, 4, 17, 36); X.closePath(); fs('#c9a24a', 2.5); circ(0, 39, 4); fs(INK, 0); X.restore();
    for (const k of [-1, 1]) { X.lineWidth = 3; X.strokeStyle = `rgba(241,230,200,${0.8 * o.ring})`; X.beginPath(); X.arc(343, 198, 30 + 8 * Math.sin(t * 20), k > 0 ? -0.6 : Math.PI - 0.4, k > 0 ? 0.4 : Math.PI + 0.6); X.stroke(); } }
};
def('scadlynn:shop_ext', c => {
  const second = c.start >= c.w('to') - 0.05, op = second ? ease((c.tc - 0.8) / 0.9) : 0;
  pl_shopFront(c.t, { open: op, ring: second ? clamp((c.tc - 0.8) / 0.3) * (1 - clamp((c.tc - 2.6) / 0.6)) : 0 });
  if (second && op > 0.3) { const k = clamp((op - 0.3) / 0.7), px = lerp(560, 352, k);   // a courier walks to the open door carrying the case
    shadowAt(px, 497, 90); person({ x: px, y: 495, s: 0.98, face: -1, hair: 'hat', hatCol: '#2e2e34', col: '#4a4f5a', col2: '#c9c2ae', t: c.t, walk: k < 1 ? c.t * 8 : 0,
      hold: (hx, hy) => suitcase(hx, hy + 52, 0.42, '#3b2a20') }); }
  if (!second) { const bx = lerp(1900, -700, (c.t - c.start + 0.2) / 3.2); bus(bx, 668, 1.6, -1, '#2f6f8f'); tag(1060, 220, 'BRISTOL', c.since('bristol') / 0.35, 28); tag(240, 64, 'STEP 2: SELL IT', c.since('step') / 0.35, 32); }
  else tag(640, 450, 'A SMALL BULLION FIRM', c.since('small') / 0.35, 24);
}, { push: c => c.start >= c.w('to') - 0.05 ? [1.15, 1.4] : [1.0, 1.04], focus: [470, 140] });

// =========================================================== SCADLYNN, INSIDE
// sc_counter: counter top y 455..545 (front edge 545), counter front below; cash register x 100..300 (y 340..500), brass balance x 915..1110 (pans y 470, top 350);
//             back counter with drawers x 670..880 (y 160..380), desk lamp (500,285), pendant lamps (485,100) (970,100); safe x 940..1120 (y 200..400); street window x 0..160; door bell (290,90).
pl_shopInside = function (t) {
  plBg('sc_counter');
  b8_lampLife(t, [[485, 110, 110], [970, 110, 110], [505, 300, 70]]);
  glow(290, 100, 30, 'rgba(255,230,160,A)', 0.2 + 0.1 * Math.sin(t * 2.1));
};
def('scadlynn:shop_counter', c => {
  if (c.start < c.w('ordinary') - 0.05) {   // Medium across the counter: a briefcase opens on rough lumps
    pl_shopInside(c.t); const lid = ease((c.tc - 0.3) / 0.7);
    shadowAt(640, 524, 420, 0.3);
    X.save(); X.translate(640, 522); rr(-200, -110, 400, 110, 10); fs('#3b2a20'); rr(-190, -100, 380, 90, 6); fs('#5a1e22', 2);
    if (lid > 0.2) for (let i = 0; i < 5; i++) pl_lump(-140 + i * 70, -30 - (i % 2) * 14, 0.55, '#f2b632', i + 2, (i - 2) * 0.2);
    X.save(); X.translate(0, -110); X.scale(1, 1 - 1.9 * lid); rr(-200, -10, 400, 110, 10); fs('#4a3426'); X.restore(); X.restore();
    if (lid > 0.4) glow(640, 460, 260, 'rgba(255,190,70,A)', 0.35 * lid);
    for (const k of [-1, 1]) { const hx = 640 + k * 240 + Math.sin(c.t * 2 + k) * 4; glovedHand(hx, 500, 0.5, k * 0.5, '#5b4636', '#3d3d4a'); }
    tag(640, 64, 'INTO THE GOLD MARKET', c.since('market') / 0.35, 28);
  } else {                                     // CloseUp on a scale: a lump on the pan, the needle swinging; the shop blurred behind
    plBg('sc_counter', 2.0, 640, 450, 5, 0.15);
    X.save(); X.translate(640, 520); rr(-220, -40, 440, 60, 10); fs('#c9ced6'); rr(-170, -300, 340, 260, 16); fs('#e9edf2'); circ(0, -180, 100); fs('#f7f4ea', 3);
    for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * 0.25; line(Math.cos(a) * 80, -180 + Math.sin(a) * 80, Math.cos(a) * 92, -180 + Math.sin(a) * 92, 3); }
    const ang = Math.sin(c.tc * 9) * 0.6 * Math.exp(-c.tc * 1.4) + 0.35; line(0, -180, Math.sin(ang) * 85, -180 - Math.cos(ang) * 85, 4, '#c0392b'); circ(0, -180, 8); fs(INK, 0);
    ell(0, -40, 200, 26); fs('#aab1bc', 3); pl_lump(0, -52 + Math.sin(c.tc * 9) * 3 * Math.exp(-c.tc * 1.4), 0.9, '#f2b632', 5); X.restore();
    tag(640, 70, 'ORDINARY SCRAP', c.since('ordinary') / 0.35, 30);
  }
}, { push: [1.0, 1.05], focus: [640, 440] });

// =========================================================== THE BANK HALL
// bk_wide: wall clock (640,128) face r 42 (rim r 48); four cashier windows behind glass x 295..995, y 195..322 (partitions x 468, 640, 815; centres 381, 554, 727, 905);
//          counter top y 322 (x 200..1100), counter front down to y 445; brass desk lamps (340,295) (510,295) (735,300) (925,295); pendant lamps (424,120) (850,120);
//          queue posts x 252, 487, 782, 1028 (tops y 362, bases y 482) with red ropes between; tall windows left x 0..240; door right x 1195..1280; carpet y > 445.
//          Scale: post ~1 m = 123 px at y 482, so an adult in the queue at y ~545 is s ~0.9; the cashiers stand behind the counter at s 0.72.
pl_bankInside = function (t, o = {}) {
  plBg('bk_wide'); clock(640, 128, 41, 10, (t * 6) % 60);
  // the cashiers behind the glass (window 2's cashier counts notes, window 4's thumps a stamp)
  b8_above(322, () => [[381, 1, 'bob', '#6b3b20', '#7a4a6a', 'dot'], [600, -1, 'side', '#3b2a20', '#3d5a80', 'down'], [905, -1, 'short', '#2a2a2a', '#4a6a5a', 'dot']].forEach(([x, f, hair, hc, col, eyes], i) => {
    if (i !== 1 || !o.noClerk) person({ x, y: 440, s: 0.72, face: f, hair, hairCol: hc, col, col2: '#efeadb', t: t + i, eyes }); }));
  const fl = Math.floor(t * 6) % 2; for (let i = 0; i < 3; i++) { rr(548 + i * 5 + (fl && i === 2 ? 16 : 0), 306 - i * 2, 46, 14, 2); fs('#7fae6e', 2); }
  const th = Math.abs(Math.sin(t * 3.4)); X.save(); X.translate(860, 318); X.scale(0.7, 0.7); rr(-50, 6, 100, 10, 2); fs('#f4efe2', 2); rr(-14, -20 - th * 30, 28, 22, 4); fs('#333', 2); line(0, -20 - th * 30, 0, -50 - th * 30, 6); circ(0, -56 - th * 30, 10); fs('#8b2f2a', 2); X.restore();
  X.fillStyle = 'rgba(180,210,230,.08)'; X.fillRect(295, 195, 700, 127);
  b8_lampLife(t, [[424, 130, 90], [850, 130, 90], [340, 298, 40], [510, 298, 40], [735, 302, 40], [925, 298, 40]]);
  // the man at window 2, cash in hand
  shadowAt(505, 460, 90); person({ x: 505, y: 458, s: 0.8, face: 1, hair: 'short', hairCol: '#3b2a20', col: '#3d3d4a', col2: '#efeadb', tie: '#5a4a2a', t: t + 7, eyes: o.bored ? 'shut' : 'dot',
    hold: (hx, hy) => cash(hx + 10, hy - 6, 0.55, -0.2) });
  // a pensioner with a stick at window 1
  shadowAt(285, 474, 80); person({ x: 285, y: 472, s: 0.78, face: 1, hair: 'grey', hairCol: '#ccc', col: '#4a5a6a', eyes: o.bored ? 'shut' : 'dot', t: t + 3 }); line(325, 420, 333, 472, 4, '#5a3d2a');
  // the queue along the rope, clear of the cashiers: a shopper with a box, a mum and her child with a balloon, a young man
  const Q = [[745, 'hat', '#3b2a20', '#6b5a3a', 'dot'], [1005, 'long', '#8a5a2a', '#8b3a3a', 'down'], [1160, 'curly', '#2a2a2a', '#3a5a4a', 'sly']];
  Q.forEach(([x0, hair, hc, col, eyes], i) => { const x = x0 + 8 * Math.sin(t * 0.9 + i * 1.3), y = 548;
    shadowAt(x, y + 2, 100); person({ x, y, s: 0.9, face: -1, walk: Math.sin(t * 0.9 + i * 1.3) > 0.95 ? t * 9 : 0, hair, hairCol: hc, col, eyes: o.bored ? 'shut' : eyes, mouth: o.bored && i === 2 ? 'o' : '', t: t + i,
      hold: i === 0 ? (hx, hy) => { rr(hx - 6, hy - 10, 30, 22, 3); fs('#3b2a20', 2); } : null }); });
  { const x = 1065 + 6 * Math.sin(t * 1.1), y = 552, by = Math.sin(t * 1.4) * 6;   // the child, the balloon on its string
    shadowAt(x, y + 2, 60); person({ x, y, s: 0.5, face: -1, hair: 'bob', hairCol: '#c98a3a', col: '#d4a72c', eyes: o.bored ? 'shut' : 'dot', t: t + 5 });
    const hx = x + 20, hy = y - 40, bx = x + 26 + Math.sin(t * 0.9) * 10, byy = y - 230 + by;
    X.strokeStyle = '#ddd'; X.lineWidth = 2; X.beginPath(); X.moveTo(hx, hy); X.quadraticCurveTo(hx + 10, (hy + byy) / 2, bx, byy + 30); X.stroke();
    ell(bx, byy, 26, 31); fs('#c0392b', 3); ell(bx - 8, byy - 10, 6, 9); X.fillStyle = 'rgba(255,255,255,.4)'; X.fill(); poly([[bx - 5, byy + 34], [bx + 5, byy + 34], [bx, byy + 29]]); fs('#c0392b', 2); }
};
def('bank:bank_wide', c => {
  const last = c.start >= c.w('and', 442.7) - 0.05; pl_bankInside(c.t, { bored: last });
  if (!last) tag(640, 665, 'STEP 3: TURN IT INTO CASH', c.since('step') / 0.35, 30);
  else { tag(1000, 625, 'NOBODY SUSPECTED', c.since('nobody') / 0.35, 30); tag(1000, 680, 'A THING', c.since('thing') / 0.35, 26); }
}, { push: [1.0, 1.05], focus: [640, 420] });
// close-ups in the hall: the code wall swapped for a blurred crop (the bright side windows behind the customer; the notice board behind the calendar)
{ const a = A['bank:bank_counter']; if (a) a.draw = eval('(' + a.draw.toString().replace("room(380, '#2c3b4c', '#1c232e'); clock(1120, 90, 34, 10, (c.t * 6) % 60);", "plBg('bk_wide', 2.2, 300, 250, 6, 0.2);") + ')'); }
{ const a = A['bank:bank_clock']; if (a) a.draw = eval('(' + a.draw.toString().replace("room(720, '#2c3b4c', '#1c232e'); for (let i = 0; i < 8; i++) line(i * 180, 0, i * 180, 720, 2, 'rgba(0,0,0,.12)');", "plBg('bk_wide', 2.6, 1030, 250, 6, 0.25);") + ')'); }

// =========================================================== THE HIGH STREET
// bk_ext: bank front x 320..905, blank fascia x 373..860, y 153..213 (centre 617,183); doors x 485..635, y 230..435; cash machine screen (810,335);
//         jeweller's window x 50..285, y 235..390, its blank fascia x 52..283, y 190..220 (centre 167,205); bus shelter x 0..225 (roof y 270); newsagent x 905..1130;
//         pavement y 440..495, kerb y 495, road y 500..720; lamp posts x 295, 1130; bin (1035,440). Scale: doors 205 px, an adult on the pavement (y ~470) is s ~0.65.
function b9_street(t) {
  plBg('bk_ext'); bigText(617, 186, 'BANK', 44, '#efe6cf', 'center', 'Anton'); bigText(167, 207, 'JEWELLERS', 22, '#e8c15a', 'center', 'Anton');
  glow(810, 330, 40, 'rgba(120,220,255,A)', 0.2 + 0.1 * Math.sin(t * 5));   // the cash machine screen
}
def('bank:bank_ext', c => {   // Bristol high street, a bus passing the bank
  b9_street(c.t);
  const px = lerp(380, 470, c.u); shadowAt(px, 472, 70); person({ x: px, y: 470, s: 0.62, face: 1, walk: c.t * 8, hair: 'hat', col: '#6b5a3a', t: c.t });
  const bx = lerp(1900, -700, (c.t - c.start + 0.1) / 2.6); bus(bx, 600, 1.5, -1, '#2f6f8f');
  tag(640, 655, 'AN ORDINARY HIGH STREET BANK', c.since('ordinary') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 330] });
// the jeweller's window: a dusk crop of the same street (zoom 2.2 round (300,320)); the couple stand in front of the bank, pointing at it
const B9_JW = (x, y) => [(x - 300) * 2.2 + 640, (y - 320) * 2.2 + 360];
function b9_jeweller(t, lights = 1) {
  plBg('bk_ext', 2.2, 300, 320); shade(0.42, '14,20,48');
  const [wx0, wy0] = B9_JW(50, 235), [wx1, wy1] = B9_JW(285, 390), [fx, fy] = B9_JW(167, 205);
  bigText(fx, fy + 4, 'JEWELLERS', 48, '#e8c15a', 'center', 'Anton');
  if (lights) { X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,190,110,.22)'; X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0); X.restore();
    glow((wx0 + wx1) / 2, (wy0 + wy1) / 2, 330, 'rgba(255,220,160,A)', 0.3);
    for (let i = 0; i < 5; i++) if (Math.sin(t * 3 + i * 2) > 0.9) glow(wx0 + 170 + i * 72, wy0 + 200 + (i % 2) * 40, 40, 'rgba(255,255,230,A)', 0.9);
    ell((wx0 + wx1) / 2, 700, 300, 30); X.fillStyle = 'rgba(255,210,140,.14)'; X.fill(); }
  else { X.fillStyle = 'rgba(0,0,12,.55)'; X.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0); }
}
def('jewellery:ring_window', c => {
  const shrug = c.start >= c.w('nobody') - 0.05, off = c.start >= c.w('disprove') - 0.05, lights = off ? (c.tc < 0.55 ? 1 : 0) : 1;
  b9_jeweller(c.t, lights); if (!lights) { X.fillStyle = 'rgba(0,0,10,.25)'; X.fillRect(-200, -200, W + 400, H + 400); }
  const y = 690, s = 1.3; shadowAt(830, y + 2, 140); shadowAt(1010, y + 2, 140);
  if (!shrug) { person({ x: 830, y, s, face: -1, pose: 'point', hair: 'long', hairCol: '#8a4a2a', col: '#7a3a5a', mouth: 'smile', t: c.t }); person({ x: 1010, y, s: s * 1.03, face: -1, hair: 'short', hairCol: '#3b2a20', col: '#3d5a80', mouth: 'smile', t: c.t + 1 });
    tag(640, 64, 'JEWELLERY?', c.since('jewellery') / 0.35, 30); }
  else { const u = off ? 0.2 : ease(Math.abs(Math.sin(c.tc * 3.2)) * 1.2);
    pl_shrugger({ x: 830, y, s, face: 1, shrug: u, hair: 'long', hairCol: '#8a4a2a', col: '#7a3a5a', eyes: 'worry', t: c.t }); pl_shrugger({ x: 1010, y, s: s * 1.03, face: -1, shrug: u, hair: 'short', hairCol: '#3b2a20', col: '#3d5a80', eyes: 'worry', t: c.t + 1 });
    if (!off) tag(640, 64, 'NOBODY CAN PROVE IT', c.since('nobody') / 0.35, 30);
    else { tag(640, 64, 'NOBODY CAN PROVE IT', 1, 30); tag(1060, 200, 'OR DISPROVE IT', c.since('disprove') / 0.35, 28); }
    if (off && c.tc > 0.55 && c.tc < 0.85) bigText(350, 340, 'click', 28, 'rgba(241,230,200,.7)'); }
}, { push: [1.0, 1.05], focus: [700, 400] });

// =========================================================== THE CAFE, INSIDE
// cf_int: rainy window x 0..375, y 0..385 (the station and its roundel outside, mullions x 120, 245); street door x 400..490, y 120..450 (floor at its foot y 452);
//         blank menu board x 672..875, y 125..270; counter right, top y 330 (x 850..1280), front to y 480; urn (1075,265) lid y 238; till (1195,295); cake case (950,300);
//         tables: middle-left top y 385 (x 170..430, legs to 545), back table top y 350 (x 620..800) with a booth behind, front-left top y 450 (x 0..310),
//         front-right top y 570 (x 860..1280); stools (995,410) (1090,420) (1195,430); pendant lamps (418,65) (1123,62) (768,100) (968,100).
//         Scale: the door 330 px ~2.1 m, so an adult at its foot is s ~1.0; s grows ~0.0046 per px toward us (s ~1.1 at y 500).
pl_cafeSet = function (t, o = {}) {
  plBg('cf_int'); b9_rainOn(0, 0, 375, 385, t, 60, 0.3);
  if (o.car) { X.save(); X.beginPath(); X.rect(0, 0, 375, 385); X.clip(); car(lerp(-100, 420, o.car), 330, 0.5, 1, '#5a2a2a'); X.restore(); }
  // the chalk menu
  X.save(); X.globalAlpha = 0.8; bigText(773, 150, 'MENU', 22, '#f1ece0', 'center', 'Hand');
  [['TEA', '20p'], ['BACON ROLL', '65p'], ['EGG & CHIPS', '£1.10'], ['TOAST', '15p']].forEach(([a, b], i) => { bigText(690, 182 + i * 22, a, 15, '#f1ece0', 'left', 'Hand'); bigText(858, 182 + i * 22, b, 15, '#f1ece0', 'right', 'Hand'); });
  X.restore();
  b9_steam(1068, 236, t, 2, 20, 0.3, 6);   // the tea urn
  b8_lampLife(t, [[418, 75, 100], [1123, 72, 100], [768, 108, 60], [968, 108, 60]]);
  // the street door: shut, or open on the rain
  if (o.doorOpen) { rr(400, 120, 90, 330, 2); fs('#1a2438', 2); X.save(); X.beginPath(); X.rect(400, 120, 90, 330); X.clip(); rain(t * 1.1, 60, 0.4); X.restore(); rr(400, 120, 90 * (1 - o.doorOpen * 0.8), 330, 2); fs('#24343a', 3); }
  // the contact at the back table, his back to us
  person({ x: 700, y: 418, s: 0.9, pose: 'sit', face: -1, hair: 'short', hairCol: '#1e1a18', col: '#3a3a40', t: t + 2 });
  X.save(); X.translate(700, 418 - 0.9 * 136); circ(0, 0, 0.9 * 58); fs('#1e1a18'); X.restore();
  // the watcher behind his newspaper, across the middle-left table
  b8_above(385, () => person({ x: 245, y: 446, s: 1.15, pose: 'sit', face: 1, hair: 'short', hairCol: '#3b2a20', col: '#4a4f5a', t }));
  newspaper(288, 446 - 1.15 * 132, 0.36, Math.sin(t * 1.4) * 0.03, 'RACING');
  // the waitress, back and forth with a cup
  const wx = 760 + Math.sin(t * 0.5) * 120; shadowAt(wx, 507, 90, 0.3); person({ x: wx, y: 505, s: 1.1, face: Math.cos(t * 0.5) > 0 ? 1 : -1, walk: t * 7, hair: 'bob', hairCol: '#8a4a2a', col: '#e6e0d0', col2: '#c0392b', t, hold: (hx, hy) => { rr(hx - 14, hy - 30, 28, 30, 8); fs('#efeadb', 2); } });
};
def('cafe:cafe_wide', c => {
  const enter = c.start >= c.w('man') - 0.05; pl_cafeSet(c.t, { doorOpen: enter ? 1 - clamp((c.tc - 0.4) / 0.6) : 0 });
  if (!enter) { tag(640, 64, 'POLICE SURVEILLANCE LOG', c.since('surveillance') / 0.35, 28); tag(1030, 110, '23 JAN 1985', c.since('twenty-three') / 0.35, 26); }
  else {   // he steps in from the street door and shakes the rain off his coat
    const k = ease(c.tc / 0.4), x = lerp(445, 480, k), y = lerp(452, 470, k), s = lerp(1.0, 1.05, k), sh = c.tc > 0.4 ? Math.sin(c.tc * 30) * 0.08 : 0; shadowAt(x, y + 2, 110);
    X.save(); X.translate(x, y); X.rotate(sh); X.translate(-x, -y); person({ x, y, s, face: 1, hair: 'hat', hatCol: '#3a3a40', col: '#5a5f6a', col2: '#c9c2ae', t: c.t, walk: c.tc < 0.4 ? c.t * 9 : 0 }); X.restore();
    for (let i = 0; i < 10; i++) { const u = ((c.tc - 0.4) * 2 + rnd(i)) % 1; if (c.tc > 0.4) { circ(x + (rnd(i + 2) - 0.5) * 160 * (0.5 + u), 290 + u * 130, 3); fs('rgba(190,215,240,.8)', 0); } }
    tag(480, 165, 'BRIAN READER', c.since('brian') / 0.35, 28); tag(480, 112, 'LATER CONVICTED OF HANDLING THE GOLD', c.since('brian') / 0.35, 20);
  }
}, { push: [1.0, 1.05], focus: [640, 400] });
// close-ups: the notebook lies on a checked tablecloth; under the table, the floor and the room blurred
pl_notebook = eval('(' + pl_notebook.toString().replace("X.fillStyle = '#5a3d2a'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 26; i++) line(-200, i * 30, W + 200, i * 30 + 4, 2, 'rgba(0,0,0,.15)');", "plBg('cf_int', 2.6, 250, 480, 3, 0.15);") + ')');
{ const a = A['cafe:cafe_table']; if (a) a.draw = eval('(' + a.draw.toString().replace(/X\.fillStyle = '#1e1712'; X\.fillRect\(-200, -200, W \+ 400, H \+ 400\); for \(let i = 0; i < 14; i\+\+\) for \(let j = 0; j < 5; j\+\+\) \{[^}]*\}/, "plBg('cf_int', 2.0, 640, 540, 6, 0.3);") + ')'); }

// =========================================================== THE CAFE, OUTSIDE
// cf_ext: the station left, roundel (232,213) r 42 with its blank bar x 184..272, y 206..227; arches x 80..380, y 290..440; railings x 440..760;
//         lamp post (600, 150..505) lantern (600,160); the cafe right, blank fascia x 775..1270, y 160..210 with lamps at x 875, 1050, 1210;
//         cafe window x 795..1130, y 235..470; door x 1170..1250, y 285..470; pavement y 470..530, wet road y > 530.
//         Scale: the cafe door 185 px ~2.1 m, so an adult on the pavement is s ~0.6; a car in the near lane (y ~610) is s ~1.3.
def('cafe:cafe_ext', c => {
  plBg('cf_ext');
  rr(184, 206, 88, 21, 2); fs('#1f3a8a', 2); bigText(228, 217, 'FARRINGDON', 14, '#fff', 'center', 'Anton');
  bigText(962, 194, 'CAFE', 30, '#e8c15a', 'center', 'Anton');
  b8_lampLife(c.t, [[600, 165, 90], [875, 175, 50], [1050, 175, 50], [1210, 175, 50]]);
  for (let i = 0; i < 8; i++) { const u = (c.t * 0.6 + rnd(i)) % 1, x = rnd(i + 4) * 1280, y = 560 + rnd(i + 9) * 150; ell(x, y, 8 + 30 * u, 2 + 6 * u); X.lineWidth = 2; X.strokeStyle = `rgba(220,230,250,${0.35 * (1 - u)})`; X.stroke(); }   // ripples in the puddles
  const late = c.start >= c.w('then') - 0.05;
  if (late) { X.save(); X.beginPath(); X.rect(795, 235, 335, 235); X.clip(); X.fillStyle = 'rgba(25,20,16,.72)'; circ(860, 335, 24); X.fill(); rr(832, 362, 56, 110, 18); X.fill(); rr(880, 318, 56, 66, 3); X.fillStyle = 'rgba(25,20,16,.5)'; X.fill(); X.restore(); }   // the watcher at the window, his paper
  if (late) { const k = clamp((c.tc - 0.3) / 2.0), x = lerp(900, 1800, k * k); car(x, 612, 1.3, 1, '#4a4f5a'); glow(x - 117, 560, 60, 'rgba(255,40,40,A)', 0.6);
    for (let i = 0; i < 6; i++) { const u = (c.t * 2 + i / 6) % 1; circ(x - 140 - u * 150, 595 - u * 12, 12 * u); fs(`rgba(200,200,210,${0.3 * (1 - u)})`, 0); }
    tag(320, 670, 'BACK TO KENT', c.since('kent') / 0.35, 28); }
  else { car(lerp(-300, 1600, (c.t - c.start) / 3.0), 612, 1.25, 1, '#2f5545'); tag(320, 670, 'NEAR FARRINGDON STATION', c.since('cafe', 541) / 0.35, 26); }
  rain(c.t, 200, 0.4);
}, { push: [1.0, 1.05], focus: [640, 400] });

// =========================================================== CYCLOPS WHARF
// wf_wide: brick warehouse x 0..500 (doors (300,300..400), its lamp (302,312)); weathered blank sign board x 977..1142, y 268..337 (centre 1059,302) on posts;
//          fence and yard x 620..1200, y 320..400; cranes behind (660, 990, 830, 1125), half-built blocks x 600..760 and 880..1010; quay edge y 410, timber piles to y 520;
//          mud y 520..545, river y > 545; lamp on the quay (952,265).
const b9_wharfOld = pl_wharf;   // the a3 code wharf: kept for the "today" glass towers the painting dissolves into
function b9_wharfBoard(t) {
  bigText(1059, 304, 'CYCLOPS WHARF', 24, '#e9e1cf', 'center', 'Anton');
  for (let i = 0; i < 6; i++) { rr(990 + rnd(i) * 130, (i % 2 ? 278 : 320) + rnd(i + 3) * 6, 8 + rnd(i + 5) * 16, 4, 2); fs('rgba(90,60,40,.55)', 0); }   // rust over the paint
}
pl_wharf = function (t, today = 0) {
  plBg('wf_wide');
  glow(952, 272, 70, 'rgba(255,210,130,A)', 0.25 + 0.1 * Math.sin(t * 2.7) * Math.sin(t * 1.1)); glow(302, 318, 70, 'rgba(255,210,130,A)', 0.2);
  for (let i = 0; i < 12; i++) { const y = 560 + i * 13, o = (t * 26 * (1 + i * 0.1) + i * 37) % 120; for (let x = -120 + o; x < W; x += 120) line(x, y, x + 34, y, 2, `rgba(220,230,240,${0.16 - i * 0.008})`); }
  b9_wharfBoard(t);
  for (let i = 0; i < 3; i++) gull(((t * 50 + i * 420) % 1600) - 150, 110 + i * 45 + Math.sin(t + i) * 10, 0.7, t + i);
  if (today > 0) { X.save(); X.globalAlpha = today; b9_wharfOld(t, 1); X.restore(); }
};
def('wharf:wharf_wide', c => {
  pl_wharf(c.t);
  tag(640, 60, 'BACK TO LONDON', c.since('london') / 0.35, 30);
}, { push: [1.0, 1.05], focus: [640, 400] });
// docklands: the four cuts of this angle by order (wide, the dissolve to today's towers, the push on the glass, the gull and the chip);
// 16 Nov: the a3 version keyed them to times from an older voice track (848 s etc.), so it always showed the chip. Now by cut order.
def('docklands:wharf_wide', c => {
  const mine = CUTS.cuts.filter(k => k.shot === 'docklands' && k.angle === 'wharf_wide'), idx = mine.findIndex(k => Math.abs(k.t - c.start) < 0.01);
  const today = idx >= 2 || idx === -1 ? 1 : idx === 1 ? ease(clamp((c.tc - 0.3) / 2.2)) : 0, chip = idx >= 3;
  X.save(); if (idx === 2) { X.translate(640, 300); X.scale(1 + 0.12 * ease(c.u), 1 + 0.12 * ease(c.u)); X.translate(-640, -300); }
  pl_wharf(c.t, today); X.restore();
  if (chip) { const k = clamp(c.tc / 1.2); shadowAt(520, 432, 80); person({ x: 520, y: 430, s: 0.55, face: 1, hair: 'side', col: '#3d4a6b', col2: '#efeadb', tie: '#8b2f2a', badge: '#e8e8e8', mouth: k > 0.5 ? 'o' : '', eyes: k > 0.5 ? 'wide' : 'dot', t: c.t, hold: (hx, hy) => { poly([[hx - 14, hy - 30], [hx + 14, hy - 30], [hx, hy + 4]]); fs('#f4efe2', 2); } });
    const gx = lerp(900, 300, k), gy = 300 - Math.sin(k * Math.PI) * -60 + 40; gull(gx, gy, 1.3, c.t * 2); if (k > 0.45) { rr(gx - 6, gy + 4, 12, 26, 3); fs('#f2c14e', 2); }
    tag(640, 80, 'THE MOST ANNOYING PART', c.since('annoying') / 0.35, 28); return; }
  if (idx <= 0) tag(640, 60, 'THE DOCKLANDS', c.since('docklands') / 0.35, 30);
  else if (idx === 1) tag(640, 80, 'ONE OF THE MOST EXPENSIVE PIECES OF LONDON', c.since('expensive') / 0.35, 22);
  else tag(640, 80, 'BOUGHT IN 1986', c.since('1986') / 0.35, 28);
}, { push: [1.0, 1.04], focus: [640, 360] });
def('wharf:wharf_sign', c => {   // the code sign, big, over the cranes and half-built blocks blurred behind
  plBg('wf_wide', 2.4, 760, 250, 6, 0.25);
  const land = c.start >= c.w('called') - 0.05; pl_wharfSign(640, 500, 1.35, c.t, land ? clamp(c.tc / 1.2) : -1);
  if (!land) tag(640, 80, 'JAN 1986', c.since('january') / 0.35, 32);
}, { push: [1.0, 1.05], focus: [640, 380] });
// wf_aerial: the wharf from above on the river bend: warehouse x 150..530, y 120..400; yard x 530..1110, y 170..560; quay edge runs (0,400) -> (620,500) -> (980,580) -> (1120,330);
//            river below and right; a lamp on the quay (800,345).
const B9_PLOT = [[150, 250], [330, 140], [560, 172], [1090, 290], [1112, 345], [1050, 520], [960, 572], [620, 498], [150, 412]];
pl_aerial = function (t, yr) {
  plBg('wf_aerial');
  glow(800, 350, 70, 'rgba(255,210,130,A)', 0.25 + 0.08 * Math.sin(t * 2.2));
  for (let i = 0; i < 10; i++) { const y = 600 + i * 12, o = (t * 18 + i * 53) % 140; for (let x = -140 + o; x < W; x += 140) line(x, y, x + 30, y, 2, 'rgba(220,230,240,.12)'); }
  const u = (t * 0.05) % 1, bx = -100 + u * 1500; rr(bx, 650 + Math.sin(u * 3) * 10, 46, 16, 5); fs('#e8e2d3', 2); for (let i = 1; i < 5; i++) line(bx - i * 22, 658 + Math.sin(u * 3) * 10 + (i % 2) * 4, bx - i * 22 - 14, 658 + Math.sin(u * 3) * 10, 2, 'rgba(255,255,255,.25)');
  X.save(); X.setLineDash([12, 8]); X.lineDashOffset = -t * 40; poly(B9_PLOT); X.lineWidth = 5; X.strokeStyle = '#f2c14e'; X.stroke(); X.restore();
  glow(640, 380, 300, 'rgba(255,200,90,A)', 0.08 + 0.05 * Math.sin(t * 3));
};
def('wharf:wharf_aerial', c => { pl_aerial(c.t, '1986'); tag(640, 660, 'DOCKLANDS', c.since('docklands') / 0.35, 28); for (let i = 0; i < 2; i++) gull(((c.t * 80 + i * 600) % 1500) - 100, 200 + i * 260, 0.7, c.t + i); }, { push: [1.0, 1.08], focus: [640, 400] });
def('docklands:wharf_aerial', c => { pl_aerial(c.t, '1986'); tag(200, 660, '1986', clamp(c.tc / 0.35), 30); tag(780, 660, 'GOLD MONEY → LAND', c.since('land') / 0.35, 26); for (let i = 0; i < 2; i++) gull(((c.t * 80 + i * 600) % 1500) - 100, 200 + i * 260, 0.7, c.t + i); }, { push: [1.0, 1.08], focus: [640, 400] });
// the close-up sign: its rust patches kept off the letters (they made WHARF read WHARE)
pl_wharfSign = eval('(' + pl_wharfSign.toString().replace('rr(-220 + rnd(i) * 420, -150 + rnd(i + 3) * 120,', 'rr(-220 + rnd(i) * 420, (i % 2 ? -146 : -48) + rnd(i + 3) * 16,') + ')');
