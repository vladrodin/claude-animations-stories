// z1: painted plates for the kb sets (owner: plate agent 1)
// The Knightsbridge Safe Deposit Centre is drawn from painted plates (../art/img/kb_*.jpg, 2688x1536), with the story layer in code on top.
// Each set keeps its option API (k0_sets.js header). A plate is mapped onto the 1280x720 stage by screen = b + s * (plate - a), where
// plate units are the painting scaled to 1280x720; anchors below are MEASURED ON THE PAINTING (plate units) and converted with z1_m().
//   kb_front     -> ks_street (front)          s 1.03 about the centre (bleed); door glass 588..690 x 315..520, fascia 298..978 x 245..300, pavement 523..595
//   kb_across    -> ks_street({view:'across'}) s 1.03 about the centre; door glass 48..198 x 172..605, far pavement 432..462, near pavement 608+
//   kb_lobby     -> ks_lobby                   s 1.047, plate (640,400) -> (640,405): desk top 400 -> 405, carpet 548 -> 560 (the code floor line)
//   kb_door_in   -> ks_doorIn                  s 1.03 about the centre; glass 395..888 x 30..625, lock 813..873 x 287..452
//   kb_vault     -> ks_vault                   normal: s 1.03, plate (640,300) -> (640,311) (back wall 453..828 x 208..392 lands on the code back wall);
//                                              high: a zoomed crop, s 1.29, plate (640,247) -> (640,120) (back-wall base on the code high back-wall base)
//   kb_vault_wall-> ks_vaultWall               x + 5.4 (the painted door columns = the code's 23 columns), y: 125 -> 124 at 1.0244 (rows = code rows)
// The rented boxes are painted lit; a de-lit copy (warm pixels cooled to the steel colour) is made at load, and o.lit fades the lit painting in.
// The aisle's painted door grid is not a true perspective grid, so smashed doors are drawn as a CODE LAYER over the walls (ks_vault's own walls).
window.PLATE_LOADS = window.PLATE_LOADS || [];
const Z1_IMG = {}, Z1_DELIT = {};
function z1_delit(img) {   // a copy of the painting with the warm (lit-box) pixels turned to cool steel
  const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight; const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
  try { const d = g.getImageData(0, 0, cv.width, cv.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const r = p[i], gg = p[i + 1], b = p[i + 2], warm = r - b; if (warm < 12) continue;
      const k = Math.min(1, (warm - 12) / 60), L = 0.3 * r + 0.59 * gg + 0.11 * b, Lc = Math.min(L * 0.72, 160);
      p[i] = r + (Lc * 0.86 - r) * k; p[i + 1] = gg + (Lc * 0.95 - gg) * k; p[i + 2] = b + (Lc * 1.08 - b) * k; }
    g.putImageData(d, 0, 0); } catch (e) { return img; }
  return cv;
}
for (const n of ['kb_front', 'kb_across', 'kb_lobby', 'kb_door_in', 'kb_vault', 'kb_vault_wall']) {
  const im = new Image(); Z1_IMG[n] = im;
  window.PLATE_LOADS.push(new Promise(r => { im.onload = () => { if (n === 'kb_vault' || n === 'kb_vault_wall') Z1_DELIT[n] = z1_delit(im); r(); }; im.onerror = r; }));
  im.src = `../art/img/${n}.jpg`;
}
const Z1_MAP = {   // screen = b + s * (plate - a)   (sx, sy may differ)
  kb_front: { a: [640, 360], b: [640, 360], s: [1.03, 1.03] },
  kb_across: { a: [640, 360], b: [640, 360], s: [1.03, 1.03] },
  kb_lobby: { a: [640, 400], b: [640, 405], s: [1.047, 1.047] },
  kb_door_in: { a: [640, 360], b: [640, 360], s: [1.03, 1.03] },
  kb_vault: { a: [640, 300], b: [640, 311], s: [1.03, 1.03] },
  kb_vault_high: { a: [640, 247], b: [640, 120], s: [1.29, 1.29] },
  kb_vault_wall: { a: [0, 125], b: [5.4, 124], s: [1, 1.0244] },
};
const z1_ok = n => Z1_IMG[n] && Z1_IMG[n].complete && Z1_IMG[n].naturalWidth > 0;
function z1_m(map, x, y) { const M = Z1_MAP[map]; return [M.b[0] + M.s[0] * (x - M.a[0]), M.b[1] + M.s[1] * (y - M.a[1])]; }
function z1_r(map, x0, y0, x1, y1) { const [a, b] = z1_m(map, x0, y0), [c, d] = z1_m(map, x1, y1); return [a, b, c - a, d - b]; }   // plate rect -> screen [x,y,w,h]
function z1_apply(map) { const M = Z1_MAP[map]; X.translate(M.b[0], M.b[1]); X.scale(M.s[0], M.s[1]); X.translate(-M.a[0], -M.a[1]); }
function z1_plate(name, map = name, src) {   // the whole painting under its mapping (src = an alternate canvas, e.g. the de-lit copy)
  X.save(); z1_apply(map); X.drawImage(src || Z1_IMG[name], 0, 0, 1280, 720); X.restore();
}
function z1_src(name, sx, sy, sw, sh, dx, dy, dw, dh) {   // drawImage with the SOURCE rect in plate units (the image is 2688x1536)
  const im = Z1_IMG[name], kx = im.naturalWidth / 1280, ky = im.naturalHeight / 720; X.drawImage(im, sx * kx, sy * ky, sw * kx, sh * ky, dx, dy, dw, dh);
}
function z1_patch(name, x0, y0, x1, y1, map = name, src, rad = 0) {   // redraw one plate rect (plate units) on top: foreground pieces after the people
  X.save(); z1_apply(map); X.beginPath(); if (rad) X.roundRect(x0, y0, x1 - x0, y1 - y0, rad); else X.rect(x0, y0, x1 - x0, y1 - y0); X.clip(); X.drawImage(src || Z1_IMG[name], 0, 0, 1280, 720); X.restore();
}
// characters take the painting's light (as Brink's-Mat zz_plates.js): a little darker and less saturated; o.sil 0..1 darkens to a silhouette
for (const n of ['person', 'robber', 'ks_back']) { const f = window[n]; if (!f || f.__plateLit) continue;
  const g = function (o) { X.save(); const pre = X.filter && X.filter !== 'none' ? X.filter + ' ' : ''; X.filter = pre + `brightness(${0.84 * ((o && o.sil) ?? 1)}) saturate(0.88)`; f(o); X.restore(); };
  g.__plateLit = true; window[n] = g; }
window.PLATE_LIT = true;

// ======================================================================================================================
// STREET
// ======================================================================================================================
const ks_street0 = ks_street;
function z1_fascia(o) {   // the centre's name board on the painted fascia (o.sign 0..1: the fitter puts it up)
  const sg = o.sign ?? 1, [cx, cy] = z1_m('kb_front', 638, 271);
  if (sg > 0) { const u = ease(sg); X.save(); X.translate(cx, cy + (1 - u) * 26); X.rotate((1 - u) * -0.04);
    rr(-336, -25, 672, 50, 4); fs('#163240', 2.5); rr(-329, -19, 658, 38, 3); X.lineWidth = 1.5; X.strokeStyle = 'rgba(227,194,106,.55)'; X.stroke();
    ks_fit(0, 2, 'KNIGHTSBRIDGE SAFE DEPOSIT CENTRE', 600, 28, '#e3c26a', 'Anton'); X.restore(); }
  else { for (const k of [-1, 1]) { circ(cx + k * 290, cy, 4); fs('#888', 1.5); } }
}
function z1_ladderFitter(t) {   // the fitter on a stepladder at the right end of the painted fascia, drilling the name board up
  const x = 930; shadowAt(x, 562, 90); line(x - 44, 560, x - 14, 296, 6, '#8a8f97'); line(x + 44, 560, x + 14, 296, 6, '#8a8f97');
  for (let i = 0; i < 7; i++) { const yy = 524 - i * 36, k = (560 - yy) / 264; line(x - 44 + 30 * k, yy, x + 44 - 30 * k, yy, 4, '#8a8f97'); }
  person({ x, y: 416, s: 0.56, face: -1, t, col: '#c7742e', hair: 'short', hairCol: '#5a3a22', pose: 'point' });
  const drill = (t * 20) % 1 < 0.5; X.save(); X.translate(x - 52, 327); rr(-26, -8, 30, 16, 3); fs('#d0a020', 2); line(-26, 0, -38 + (drill ? 2 : 0), 0, 3); X.restore();
}
function z1_streetFront(t, o) {
  X.fillStyle = '#2a2f38'; X.fillRect(-200, -200, W + 400, H + 400);
  z1_plate('kb_front');
  z1_fascia(o);
  const [gx, gy, gw, gh] = z1_r('kb_front', 588, 315, 690, 520);   // the door glass
  if (o.ad) { const [wx, wy, ww, wh] = z1_r('kb_front', 331, 319, 559, 500); X.save(); rr(wx, wy, ww, wh, 2); X.clip(); ks_ad(wx + ww / 2, wy + wh / 2 - 4, 0.42, t); X.restore(); }
  const op = o.doorOpen || 0;
  if (op > 0) {   // the door swings in on its left hinge: the dark lobby shows on the handle side; the painted leaf narrows toward the hinge
    rr(gx, gy, gw, gh, 2); X.fillStyle = '#0b131a'; X.fill(); glow(gx + gw * 0.7, gy + gh * 0.6, gw, 'rgba(255,214,140,A)', 0.12 * op);
    X.save(); X.translate(gx, 0); X.scale(1 - op * 0.8, 1); X.translate(-gx, 0); z1_patch('kb_front', 584, 311, 694, 522); X.restore();
  }
  if (o.notice) { const u = typeof o.notice === 'number' ? o.notice : 1, nx = gx + (op > 0 ? gw * (1 - op * 0.8) * 0.48 : gw * 0.47);
    X.save(); X.globalAlpha = clamp(u * 3); X.translate(nx, gy + 84); if (op > 0) X.scale(1 - op * 0.8, 1); ks_notice(0, 0, 0.19 * (0.9 + 0.1 * ease(u)), -0.02, { shadow: false }); X.restore(); }
  if (o.pigeons !== false) { ks_pigeon(250, 574, 0.6, t, 1); ks_pigeon(300, 580, 0.55, t, 3); }
  if (o.ladder) z1_ladderFitter(t);
  if (o.queue) for (let i = 0; i < o.queue; i++) { const x = 760 + i * 70; shadowAt(x, 562, 60); ks_holder({ x, y: 562, s: 0.56, face: -1, t: t + i * 1.7, eyes: i % 2 ? 'worry' : 'wide', mouth: i % 3 === 0 ? 'frown' : '', seed: i }, i); }
  if (o.couple) ks_couple(t, o.couple);
  if (o.shoppers) ks_shoppers(t, o.shoppers, 562, 0.56);
  if (o.pave) o.pave();
  ks_traffic(t, o);
  if (o.lamp !== false) z1_patch('kb_front', 1196, 190, 1229, 720);   // the painted lamp post stands in front of the people and the traffic
  ks_sunWash(0.08);
  if (o.front) o.front();
}
function z1_streetAcross(t, o) {
  X.fillStyle = '#2a2f38'; X.fillRect(-200, -200, W + 400, H + 400);
  z1_plate('kb_across');
  { const [cx, cy] = z1_m('kb_across', 640, 248); rr(cx - 215, cy - 21, 430, 42, 4); fs('#1f4d36', 3); rr(cx - 209, cy - 15, 418, 30, 3); X.lineWidth = 1.5; X.strokeStyle = 'rgba(227,194,106,.6)'; X.stroke();
    ks_fit(cx, cy + 1, 'HARRODS', 300, 32, '#e3c26a', 'Anton'); }
  { const [cx, cy] = z1_m('kb_across', 118, 86); ks_fit(cx, cy, 'SAFE DEPOSIT', 200, 30, '#e3c26a', 'Anton'); }
  if (o.shoppersBack !== 0) for (let i = 0; i < (o.shoppersBack || 6); i++) { const x = 90 + i * 190 + Math.sin(t * 0.4 + i) * 30 + (i % 2) * 30, wk = i % 3 === 2;
    const xx = wk ? ((x + t * 30 * (i % 2 ? 1 : -1)) % 1400 + 1400) % 1400 - 60 : x; if (xx < 250) continue; shadowAt(xx, 456, 44); ks_back({ x: xx, y: 456, s: 0.4, t: t + i, walk: wk ? 1 : 0, col: ['#7a4a5a', '#3a5a6a', '#8a7a4a', '#4a4a5a', '#6a3a2a', '#2a3a5a'][i % 6], hairCol: ['#4a2a1a', '#222', '#8a5a2a', '#999', '#3b2a20', '#6a4a20'][i % 6], glove: false, tool: i % 2 ? 'bag' : null }); }
  ks_traffic(t, Object.assign({ lanes: [{ y: 540, f: 1, s: 0.46, sp: 280, cars: [['taxi', 300], ['car', 1500, '#5a6a7a'], ['bus', 2800]] }, { y: 606, f: -1, s: 0.56, sp: 320, cars: [['taxi', 900], ['bus', 2200], ['taxi', 3700]] }] }, o));
  z1_patch('kb_across', 0, 0, 244, 720);   // the centre's own frontage is the nearest thing: traffic passes behind it
  if (o.notice) { const [gx, gy, gw] = z1_r('kb_across', 48, 172, 198, 605); ks_notice(gx + gw / 2, 330, 0.3, -0.02, { shadow: false }); }
  if (o.pave) o.pave();
  if (o.lamp !== false) z1_patch('kb_across', 1112, 180, 1152, 720);
  ks_sunWash(0.06);
  if (o.front) o.front();
}
ks_street = function (t, o = {}) {
  if (o.view === 'across') return z1_ok('kb_across') ? z1_streetAcross(t, o) : ks_street0(t, o);
  return z1_ok('kb_front') ? z1_streetFront(t, o) : ks_street0(t, o);
};

// ======================================================================================================================
// LOBBY
// ======================================================================================================================
const ks_lobby0 = ks_lobby;
function z1_leaf(name, x0, y0, x1, y1, op, map = name) {   // a painted door leaf narrowing toward its LEFT hinge (op 0..1)
  if (op <= 0) return z1_patch(name, x0, y0, x1, y1, map);
  const [hx] = z1_m(map, x0, 0); X.save(); X.translate(hx, 0); X.scale(1 - op, 1); X.translate(-hx, 0); z1_patch(name, x0, y0, x1, y1, map); X.restore();
}
ks_lobby = function (t, o = {}) {
  if (!z1_ok('kb_lobby')) return ks_lobby0(t, o);
  const L = 'kb_lobby';
  X.fillStyle = '#16242b'; X.fillRect(-200, -200, W + 400, H + 400);
  z1_plate(L);
  // street door, screen LEFT (hinge left): open -> the street fills the doorway
  const od = o.door || 0, [gx, gy, gw, gh] = z1_r(L, 52, 202, 200, 522);
  if (od > 0 || o.outside) {
    const [dx, dy, dw, dh] = z1_r(L, 30, 178, 222, 541);
    if (od > 0) { X.save(); rr(dx, dy, dw, dh, 2); X.clip(); X.save(); z1_apply(L); z1_src(L, 58, 206, 118, 314, 30, 178, 192, 363); X.restore();
      glow(dx + dw / 2, dy + dh / 2, dh * 0.6, 'rgba(255,236,190,A)', 0.3 * od); X.restore(); }
    if (o.outside) { X.save(); rr(od > 0 ? dx : gx, od > 0 ? dy : gy, od > 0 ? dw : gw, od > 0 ? dh : gh, 2); X.clip(); o.outside(); X.restore(); }
    if (od > 0) z1_leaf(L, 24, 172, 229, 543, od * 0.82); else if (o.outside) { X.save(); X.globalAlpha = 0.35; z1_patch(L, 52, 202, 200, 522); X.restore(); z1_patch(L, 186, 380, 216, 430); }
  }
  if (o.notice) { const k = 1 - od * 0.82; X.save(); X.translate(dxOf(L), 0); X.scale(k, 1); X.translate(-dxOf(L), 0); ks_notice(gx + gw * 0.5, 300, 0.22, 0.02, { back: true, shadow: false }); X.restore(); }
  // wall clock: the painted hands are covered, the code hands keep the story's time
  { const [cx, cy] = z1_m(L, 641, 150), r = 43 * 1.047, ck = o.clock || [10, (t * 2) % 60];
    circ(cx, cy, r * 0.93); X.fillStyle = '#f3eee2'; X.fill();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, k = i % 3 ? 0.08 : 0.14; line(cx + Math.cos(a) * r * (0.84 - k), cy + Math.sin(a) * r * (0.84 - k), cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84, i % 3 ? 2 : 3, '#2a2a2e'); }
    const am = (ck[1] / 60) * Math.PI * 2 - Math.PI / 2, ah = ((ck[0] % 12) / 12 + ck[1] / 720) * Math.PI * 2 - Math.PI / 2;
    line(cx, cy, cx + Math.cos(am) * r * 0.72, cy + Math.sin(am) * r * 0.72, 3, '#1b1c26'); line(cx, cy, cx + Math.cos(ah) * r * 0.48, cy + Math.sin(ah) * r * 0.48, 4.5, '#1b1c26'); circ(cx, cy, 3.5); fs('#1b1c26', 0); }
  // the brass plaque, the STAFF plate, the VAULT sign over the stairs
  { const [cx, cy] = z1_m(L, 640.5, 243); ks_fit(cx, cy + 1, 'KNIGHTSBRIDGE SAFE DEPOSIT', 160, 17, '#3a2a12', 'Anton'); }
  // back-room door (staff), hinge left
  const bd = o.backDoor || 0;
  if (bd > 0) { const [dx, dy, dw, dh] = z1_r(L, 858, 228, 970, 545); rr(dx, dy, dw, dh, 2); fs('#080b0e', 0); glow(dx + dw * 0.6, dy + dh * 0.7, dw, 'rgba(255,220,150,A)', 0.06); z1_leaf(L, 851, 222, 976, 547, bd * 0.85); }
  { const k = 1 - bd * 0.85, [hx] = z1_m(L, 858, 0), [px, py] = z1_m(L, 913, 268); X.save(); X.translate(hx, 0); X.scale(k, 1); X.translate(-hx, 0); rr(px - 30, py - 11, 60, 22, 3); fs('#e8e2c8', 2); bigText(px, py, 'STAFF', 13, '#333'); X.restore(); }
  { const [cx, cy] = z1_m(L, 1127, 160); rr(cx - 68, cy - 16, 136, 32, 4); fs('#14262f', 2); bigText(cx, cy + 1, 'VAULT ↓', 19, '#e3c26a', 'center', 'Anton'); }
  if (o.behind) { o.behind();
    // the painted desk (and what stands on it) is in front of whoever is behind it
    for (const r of [[414, 393, 831, 553], [488, 314, 752, 398], [427, 318, 486, 398], [748, 379, 818, 398]]) z1_patch(L, ...r); }
  // the three CCTV monitors: static (o.static 0 -> dead screens)
  const st = o.static ?? 1;
  [[497, 324, 562, 374], [584, 324, 653, 374], [676, 324, 741, 374]].forEach(([x0, y0, x1, y1], k) => { const [x, y, w, h] = z1_r(L, x0, y0, x1, y1);
    X.save(); rr(x, y, w, h, 7); X.clip();
    if (st) { const f = Math.floor((t + k * 0.3) * 24); for (let i = 0; i < 40; i++) { const v = rnd(i * 3.1 + f * 7.7 + x); X.fillStyle = v > 0.5 ? 'rgba(255,255,255,.55)' : 'rgba(30,30,40,.5)'; X.fillRect(x + rnd(i + f * 1.3 + x) * w, y + rnd(i * 2.2 + f) * h, 6 + v * 10, 3); }
      X.fillStyle = 'rgba(255,255,255,.16)'; X.fillRect(x, y + (((t + k * 0.3) * 60) % h), w, 5); }
    else { X.fillStyle = 'rgba(12,22,24,.94)'; X.fillRect(x, y, w, h); }
    X.restore(); if (st) glow(x + w / 2, y + h / 2, w, 'rgba(170,200,220,A)', 0.12); });
  if (o.dark) { X.fillStyle = `rgba(5,10,20,${o.dark})`; X.fillRect(-200, -200, W + 400, H + 400); }
  if (o.front) o.front();
};
function dxOf(L) { return z1_m(L, 30, 0)[0]; }

// ======================================================================================================================
// THE FRONT DOOR FROM INSIDE
// ======================================================================================================================
const ks_doorIn0 = ks_doorIn;
ks_doorIn = function (t, o = {}) {
  if (!z1_ok('kb_door_in')) return ks_doorIn0(t, o);
  const D = 'kb_door_in', op = o.open || 0, [gx, gy, gw, gh] = z1_r(D, 395, 30, 888, 640), [hx] = z1_m(D, 380, 0);
  X.fillStyle = '#14212a'; X.fillRect(-200, -200, W + 400, H + 400);
  z1_plate(D);
  const view = () => {   // the street through the doorway: the painted view without its lock (the left part of the glass, stretched)
    X.save(); z1_apply(D); z1_src(D, 530, 30, 270, 600, 395, 30, 493, 600); X.restore(); };
  if (op > 0) { X.save(); rr(gx, gy, gw, gh, 2); X.clip(); X.globalAlpha = clamp(op * 4); view(); X.globalAlpha = 1; glow(gx + gw / 2, gy + gh / 2, gh * 0.7, 'rgba(255,244,220,A)', 0.18 * op); X.restore(); }
  X.save(); rr(gx, gy, gw, gh, 2); X.clip();
  if (o.traffic !== 0) { const bx = ((t * 260) % 2400) - 400; if (bx > 0 && bx < 1300) bus(bx, 585, 0.7, 1); const tx = W - (((t * 300) + 900) % 2200 - 400); ks_taxi(tx, 628, 0.75, -1, t); }
  if (o.outside) o.outside();
  X.restore();
  // the door leaf (glass, frame, lock) in front of whatever passes outside; it narrows toward the hinge when open
  const k = 1 - ease(op) * 0.85;
  X.save(); X.translate(hx, 0); X.scale(k, 1); X.translate(-hx, 0);
  if (op > 0) { z1_patch(D, 370, 8, 911, 32); z1_patch(D, 370, 8, 396, 645); z1_patch(D, 887, 8, 911, 645); z1_patch(D, 370, 600, 911, 645);   // the frame
    rr(gx, gy, gw, gh - 15, 2); X.fillStyle = 'rgba(150,185,205,.16)'; X.fill(); }
  else if (o.traffic !== 0 || o.outside) { X.save(); X.globalAlpha = 0.28; z1_patch(D, 395, 30, 888, 625); X.restore(); }   // the glass keeps a little of its reflection
  z1_patch(D, 814.5, 288, 872, 452.5, D, null, 8);   // the lock, painted (intact)
  if (o.notice) ks_notice(gx + gw * 0.5, 210, 0.42, 0.02, { back: true, shadow: false });
  if (o.lockGlow) { const [lx, ly] = z1_m(D, 826, 300); glint(lx, ly, 1.2, t); glow(lx + 18, ly + 70, 90, 'rgba(255,230,150,A)', 0.25); }
  X.restore();
  if (o.front) o.front();
};

// ======================================================================================================================
// VAULT AISLE
// ======================================================================================================================
const ks_vault0 = ks_vault;
function z1_vaultBase(o, map) {   // the painting (de-lit) + the lit painting faded in by o.lit
  const lit = o.lit === undefined ? 0 : clamp(o.lit);
  z1_plate('kb_vault', map, lit < 1 ? Z1_DELIT.kb_vault : null);
  if (lit > 0 && lit < 1) { X.save(); X.globalAlpha = lit; z1_plate('kb_vault', map); X.restore(); }
}
function z1_vaultWallsCode(t, o, a, back = true) {   // the code's own door walls (in the code geometry of this view), clipped to the walls, toned to the painting
  const v = ks_vview(o), P = (xw, yw, z) => [v.vx + xw / z, v.vy + yw / z];
  X.save(); X.beginPath();
  for (const s of [-1, 1]) { const q = [P(s * v.XW, v.top, 0.5), P(s * v.XW, v.top, v.z1), P(s * v.XW, v.bot, v.z1), P(s * v.XW, v.bot, 0.5)]; X.moveTo(...q[0]); for (const p of q.slice(1)) X.lineTo(...p); X.closePath(); }
  if (back) { const [x0, y0] = P(-v.XW, v.top, v.z1), [x1, y1] = P(v.XW, v.bot, v.z1); X.rect(x0, y0, x1 - x0, y1 - y0 - 6); }
  X.clip(); X.globalAlpha = a; X.filter = 'brightness(0.86) contrast(1.06)';
  ks_vault0(t, { smashed: o.smashed, lit: o.lit, high: o.high }); X.filter = 'none';
  const g = X.createRadialGradient(640, v.vy, 120, 640, v.vy, 900); g.addColorStop(0, 'rgba(10,20,35,0)'); g.addColorStop(1, 'rgba(10,20,35,.45)'); X.fillStyle = g; X.fillRect(-400, -400, W + 800, H + 800);
  X.restore();
}
ks_vault = function (t, o = {}) {
  if (!z1_ok('kb_vault')) return ks_vault0(t, o);
  const map = o.high ? 'kb_vault_high' : 'kb_vault', v = ks_vview(o), P = (xw, yw, z) => [v.vx + xw / z, v.vy + yw / z], dk = o.dark || 0;
  X.fillStyle = '#121820'; X.fillRect(-200, -200, W + 400, H + 400);
  z1_vaultBase(o, map);
  if (o.high) z1_vaultWallsCode(t, o, 1, !!o.smashed);   // high: the painted crop gives floor, ceiling and back wall; the side walls follow the code's high geometry
  else if (o.smashed) z1_vaultWallsCode(t, o, clamp(o.smashed * 6));
  if (o.debris) ks_vaultDebris(v, P, o.debris, t);
  if (o.behind) o.behind();
  if (dk) { X.fillStyle = `rgba(4,8,16,${dk * 0.75})`; X.fillRect(-200, -200, W + 400, H + 400); }
  if (o.front) o.front();
};

// ======================================================================================================================
// VAULT WALL (front-on)
// ======================================================================================================================
const ks_vaultWall0 = ks_vaultWall;
ks_vaultWall = function (t, o = {}) {
  if (!z1_ok('kb_vault_wall')) return ks_vaultWall0(t, o);
  const V = 'kb_vault_wall';
  X.fillStyle = '#121820'; X.fillRect(-200, -200, W + 400, H + 400);
  X.save(); X.translate(640, 360); X.scale(1.03, 1.03); X.translate(-640, -360); X.drawImage(Z1_DELIT[V] || Z1_IMG[V], 0, 0, 1280, 720); X.restore();   // bleed under the aligned copy
  z1_plate(V, V, Z1_DELIT[V]);
  // the code's door grid (x0 -20 .. 1300, 23 x 8) = the painted grid: smashed doors and lit (rented) doors drawn on it
  if (o.smashed || o.lit !== undefined) { const x0 = -20, x1 = 1300, cols = Math.round((x1 - x0) / 58), cw = (x1 - x0) / cols, ch = 56;
    for (let r = 0; r < 8; r++) for (let c = 0; c < cols; c++) { const id = 9000 + r * 40 + c, st = ks_doorState(id, o); if (!(st.open > 0) && !st.lit) continue;
      const x = x0 + c * cw + 3, y = 68 + r * ch + 3, w = cw - 6, h = ch - 6;
      if (st.open > 0) { rr(x - 1, y - 1, w + 2, h + 2, 2); fs('#07090c', 1.5); glow(x + w / 2, y + h / 2, w * 0.6, 'rgba(0,0,0,A)', 0); X.save(); X.translate(x, y); X.rotate(-st.open * 0.12); X.scale(1 - st.open * 0.75, 1);
        const g = X.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#b9c3cf'); g.addColorStop(1, '#7d8794'); rr(0, 0, w, h, 2); X.fillStyle = g; X.fill(); X.lineWidth = 1.5; X.strokeStyle = INK; X.stroke(); X.restore(); }
      else { X.save(); X.globalAlpha = st.lit; rr(x, y, w, h, 2); fs('#f2cf7a', 1.5); glow(x + w / 2, y + h / 2, w, 'rgba(255,214,120,A)', 0.4); X.restore(); } }
  }
  if (o.booth) ks_booth(o.booth.x ?? 1060, 560, o.booth);
  if (o.behind) o.behind();
  if (o.dark) { X.fillStyle = `rgba(4,8,16,${o.dark * 0.75})`; X.fillRect(-200, -200, W + 400, H + 400); }
  if (o.front) o.front();
};
