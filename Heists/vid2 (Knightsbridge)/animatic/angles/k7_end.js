// k7_end: chapter "End · The Empty Ledger" (commons licensing lords book rome italy_life death never_found hatton door_again answer endcard). Prefix k7_.
// Built on k0_sets.js (ks_). Legal: Viccei's death = a quiet card + map only; Hatton Garden = a newspaper only (no face); the peer's words = a highlighted Hansard line.
// ======================================================================================================================
// helpers
// ======================================================================================================================
const k7_TOP = 66, k7_BOT = 650;
function k7_e(u) { return ease(clamp(u)); }
function k7_cam(cx, cy, z, fn) { X.save(); ks_cam(cx, cy, z); fn(); X.restore(); }
function k7_span(c, a, b, pad = 0.3) { const ta = typeof a === 'number' ? a : c.w(a), tb = typeof b === 'number' ? b : c.w(b, ta); return clamp((c.t - ta) / Math.max(0.2, tb + pad - ta)); }
function k7_marker(x, y) {   // a yellow highlighter, nib on (x, y)
  X.save(); X.translate(x, y); X.rotate(0.5); rr(-16, -150, 32, 128, 8); fs('#f2e040', 3); rr(-12, -26, 24, 28, 3); fs('#c8b020', 2); rr(-16, -150, 32, 30, 8); fs('#d8c42c', 2); X.restore();
}
function k7_redPen(x, y) {   // a red pen, nib on (x, y)
  X.save(); X.translate(x, y); X.rotate(0.55); poly([[0, 0], [-7, -18], [7, -18]]); fs('#d9d2bd', 2); rr(-9, -170, 18, 152, 6); fs('#b8322a', 2.5); rr(-9, -170, 18, 26, 6); fs('#7a1f1a', 2); X.restore();
}
// a Hansard page: o.house, o.date, o.lords, o.rows = [{t, hi, hiFrom, ul, ulFrom, strike, strikeW, circle, circleW, ins, insT} | null]
const K7_RX = -404, K7_RY = -196, K7_RS = 40;
function k7_rowY(i) { return 360 + K7_RY + i * K7_RS; }
function k7_page(o = {}) {
  const x = o.x ?? 640, y = o.y ?? 360, rot = o.rot ?? -0.012, s = o.s ?? 1, pens = [];
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  ks_shadow(0, 0, 860, 600, 0.32); rr(-430, -300, 860, 600, 4); fs(o.faded ? '#ebe2c8' : '#f6f1e3');
  const acc = o.lords ? '#8a2a2a' : '#2f5a45';
  rr(-430, -300, 860, 14, 3); fs(acc, 2);
  bigText(-404, -258, o.house || 'HOUSE OF COMMONS', 26, acc, 'left', 'Anton'); bigText(404, -258, o.date || '', 22, '#333', 'right', 'Anton');
  bigText(60, -258, 'HANSARD', 15, '#8a8478', 'center', 'Anton'); line(-404, -234, 404, -234, 2, 'rgba(0,0,0,.4)');
  const F = `bold 24px ${KS_TYPE}`;
  (o.rows || []).forEach((r, i) => {
    const yy = K7_RY + i * K7_RS;
    if (!r || r.t == null) { line(K7_RX, yy, K7_RX + ((r && r.w) || [700, 780, 620, 740, 680][i % 5]), yy, 3, 'rgba(0,0,0,.16)'); return; }
    X.font = F; const px = k => { X.font = F; return X.measureText(r.t.slice(0, k)).width; }, rng = w => { if (!w) return [0, px(r.t.length)]; const k = r.t.indexOf(w); return [px(k), px(k + w.length)]; };
    if (r.hi > 0) { const [a, b] = rng(r.hiFrom), e = lerp(a, b, clamp(r.hi)); X.fillStyle = 'rgba(255,230,50,.62)'; X.fillRect(K7_RX + a - 4, yy - 16, e - a + 8, 32); if (r.hi < 1) pens.push(['hi', K7_RX + e, yy]); }
    if (r.bar) { let k = 0; for (const wd of r.t.split(' ')) { if (wd) { const a = px(k), b = px(k + wd.length); rr(K7_RX + a, yy - 6, Math.max(6, b - a - 2), 12, 4); X.fillStyle = 'rgba(60,60,70,.28)'; X.fill(); } k += wd.length + 1; } }
    else bigText(K7_RX, yy, r.t, 24, r.bold ? '#2a2a2a' : '#1d1d22', 'left', KS_TYPE);
    if (r.ul > 0) { const [a, b] = rng(r.ulFrom), e = lerp(a, b, clamp(r.ul)); line(K7_RX + a, yy + 17, K7_RX + e, yy + 17, 4, '#c0392b'); if (r.ul < 1) pens.push(['red', K7_RX + e, yy + 17]); }
    if (r.strike > 0) { const [a, b] = rng(r.strikeW), e = lerp(a - 6, b + 6, clamp(r.strike)); line(K7_RX + a - 6, yy - 2, K7_RX + e, yy + 2, 5, '#c0392b'); if (r.strike < 1) pens.push(['red', K7_RX + e, yy]); }
    if (r.circle > 0) { const [a, b] = rng(r.circleW), cx = K7_RX + (a + b) / 2, k = clamp(r.circle); X.beginPath(); X.ellipse(cx, yy, (b - a) / 2 + 18, 26, -0.06, -2.2, -2.2 + Math.PI * 2.15 * k); X.lineWidth = 5; X.strokeStyle = '#c0392b'; X.stroke();
      if (k < 1) { const an = -2.2 + Math.PI * 2.15 * k; pens.push(['red', cx + Math.cos(an) * ((b - a) / 2 + 18), yy + Math.sin(an) * 26]); } }
    if (r.ins > 0 && r.insT) { const [, b] = rng(r.strikeW), n = Math.ceil(r.insT.length * clamp(r.ins)), sx = K7_RX + b + 22; X.save(); X.translate(sx, yy - 2); X.rotate(-0.05);
      bigText(0, 0, r.insT.slice(0, n), 27, '#c0392b', 'left', 'Hand'); X.font = 'bold 27px Hand'; const ew = X.measureText(r.insT.slice(0, n)).width; X.restore(); if (r.ins < 1) pens.push(['red', sx + ew, yy + 6]);
      line(sx - 8, yy + 20, sx - 2, yy - 18, 3, '#c0392b'); }
  });
  for (const [k, px, py] of pens) k === 'hi' ? k7_marker(px, py) : k7_redPen(px, py);
  X.restore();
}
function k7_hansardDesk(c, o, cam) { X.save(); if (cam) ks_cam(...cam); ks_desk(c.t); deskLamp(1150, 660, 1.2, 1, -1); k7_page(o); if (o.extra) o.extra(); X.restore(); }
// replay an earlier cut of the episode (the cold open) exactly as it was drawn, tags muted; falls back to fb() if that drawing is missing
function k7_replay(name, tOpen, c, fb, rate = 1) {
  const a = A[name]; if (!a) { if (fb) fb(); return; }
  const cuts = CUTS.cuts; let i = 0; while (i + 1 < cuts.length && cuts[i + 1].t <= tOpen + 1e-3) i++; const end = i + 1 < cuts.length ? cuts[i + 1].t : CUTS.duration;
  const cc = ctxFor(Math.min(tOpen + c.tc * rate, end - 0.04)); const [z0, z1] = typeof a.push === 'function' ? a.push(cc) : a.push, z = lerp(z0, z1, ease(cc.u)), [fx, fy] = a.focus;
  const keep = tag; tag = () => {};
  try { X.save(); X.translate(fx, fy); X.scale(z, z); X.translate(-fx, -fy); a.draw(cc); X.restore(); } finally { tag = keep; }
}
function k7_flash(c) {   // the flash-back sting: a white pop at the cut, a warm memory wash
  ks_screen(() => { X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,236,200,.07)'; X.fillRect(0, 0, W, H); X.restore();
    const k = clamp(1 - c.tc / 0.18); if (k > 0) { X.fillStyle = `rgba(255,252,240,${0.85 * k})`; X.fillRect(0, 0, W, H); } });
}
function k7_glassOver(x, y, w, h, t, a = 0.5) {   // what the shop glass reflects: Harrods' terracotta, warm windows, a sheen
  X.save(); rr(x, y, w, h, 2); X.clip(); X.globalAlpha = 0.18 * a / 0.5; X.fillStyle = '#b5603c'; X.fillRect(x, y + h * 0.05, w, h * 0.4);
  for (let i = 0; i < Math.ceil(w / 120) + 1; i++) { const wx = x + 30 + i * 120 - ((t * 6) % 120); rr(wx, y + h * 0.08, 60, h * 0.13, 20); fs('#ffd98a', 0); rr(wx, y + h * 0.25, 60, h * 0.13, 20); fs('#ffd98a', 0); }
  X.globalAlpha = 1; X.globalCompositeOperation = 'lighter'; X.fillStyle = `rgba(255,255,255,${0.09 * a / 0.5})`;
  X.beginPath(); X.moveTo(x + w * 0.1, y); X.lineTo(x + w * 0.3, y); X.lineTo(x + w * 0.05, y + h); X.lineTo(x - w * 0.15, y + h); X.closePath(); X.fill();
  X.beginPath(); X.moveTo(x + w * 0.62, y); X.lineTo(x + w * 0.68, y); X.lineTo(x + w * 0.43, y + h); X.lineTo(x + w * 0.37, y + h); X.closePath(); X.fill(); X.restore();
}
function k7_star(x, y, r, col = '#f2c14e') { X.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r2 = i % 2 ? r * 0.45 : r; X.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); } X.closePath(); fs(col, 2.5); }
function k7_bigBar(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.35)'; poly([[-84, 34], [96, 34], [80, -8], [-64, -8]]); X.fill();
  poly([[-90, 26], [90, 26], [74, -18], [-74, -18]]); fs('#f2b632'); poly([[-74, -18], [74, -18], [62, -32], [-62, -32]]); fs('#ffd35c', 2.5);
  rr(-58, -10, 116, 28, 3); X.lineWidth = 1.5; X.strokeStyle = '#7a5a10'; X.stroke(); bigText(0, -1, 'HEATHROW', 13, '#7a5a10', 'center', 'Anton'); bigText(0, 12, '1983', 11, '#7a5a10', 'center', 'Anton');
  glint(50, -24, 0.8, t); X.restore(); }
// ======================================================================================================================
// COMMONS: 17 July 1987, an urgent review? No.
// ======================================================================================================================
function k7_comRows(c) {
  return [{ t: 'PRIVATE SECURITY INDUSTRY', bold: 1 }, null,
    { bar: 1, t: 'Q. Will the Government hold an urgent', hi: k7_span(c, 'asked', 'urgent', 0.4) },
    { bar: 1, t: '   review of the private security industry?', hi: k7_span(c, 'review', 'industry', 0.4) }, null, null,
    { bar: 1, t: 'A. No. It should be properly regulated,', circleW: 'No.', circle: (c.t - c.w('no') + 0.1) / 0.5, hiFrom: 'It should be properly regulated,', hi: k7_span(c, 'should', 'regulated', 0.5) },
    { bar: 1, t: '   but that does not mean a new law.', hi: k7_span(c, 'but', 'law', 0.4) }, null, null, null];
}
def('commons:commons_page', c => {
  const i = ks_i(c), rows = k7_comRows(c), o = { house: 'HOUSE OF COMMONS', date: '17 JULY 1987', rows };
  if (i === 0) { const sl = k7_e(c.tc / 0.6); k7_hansardDesk(c, Object.assign(o, { y: lerp(900, 360, sl), rot: lerp(0.1, -0.012, sl) }), [640, 360, lerp(1.0, 1.04, c.u)]); ks_tag(640, k7_TOP, 'FIVE DAYS LATER', ks_u(c, 'five'), 30); return; }
  if (i === 1) { k7_hansardDesk(c, o, [lerp(600, 640, c.u), 260, 1.45]); ks_tag(640, k7_BOT, 'AN URGENT REVIEW?', ks_u(c, 'urgent'), 30); return; }
  if (i === 2) { k7_hansardDesk(c, o, [lerp(360, 330, c.u), k7_rowY(6), lerp(2.3, 2.7, k7_e(c.u))]); ks_tag(640, k7_TOP, 'ONE WORD', ks_u(c, 'one'), 32); ks_tag(640, k7_BOT, 'MINISTER: NO', ks_u(c, 'no'), 32); return; }
  k7_hansardDesk(c, o, [lerp(580, 620, c.u), k7_rowY(6) + 20, 1.6]); ks_tag(640, k7_TOP, 'MINISTER: NO', 1, 26); ks_tag(640, k7_BOT, 'REGULATED, YES · NEW LAW, NO', ks_u(c, 'should'), 30);
}, { push: [1, 1] });
// ======================================================================================================================
// LICENSING: Feb 1989, LICENSING struck out, SELF-REGULATION written in; the tea party; the faded notice
// ======================================================================================================================
function k7_licRows(c) {
  const tS = c.w('regulate');
  return [{ t: 'SAFE DEPOSIT CENTRES', bold: 1 }, null,
    { bar: 1, t: 'Q. The trial judge asked that these', hi: k7_span(c, 'parliament', 'request', 0.2) },
    { bar: 1, t: '   centres be brought under LICENSING.', hi: k7_span(c, 'request', 'them', 0.3), strikeW: 'LICENSING', strike: (c.t - tS + 0.05) / 0.3 }, null,
    { bar: 1, t: 'A. The industry should regulate itself.', hi: k7_span(c, 'government', 'itself', -0.3) },
    { bar: 1, t: '   The centres may join that scheme.', hi: k7_span(c, 'discuss', 'scheme', 0.3) }, null, null, null, null];
}
def('licensing:commons_page', c => {
  const i = ks_i(c), o = { house: 'HOUSE OF COMMONS', date: 'FEBRUARY 1989', rows: k7_licRows(c) };
  if (i === 0) {
    const sl = k7_e(c.tc / 0.6); k7_hansardDesk(c, Object.assign(o, { x: lerp(-400, 640, sl), rot: lerp(-0.12, -0.012, sl), extra: () => {
      const u = ks_u(c, 'licence', 0.4); if (u > 0) { const k = easeOutBack(clamp(u)); X.save(); X.translate(1010, 540); X.rotate(0.08); X.scale(k * 0.8, k * 0.8); ks_shadow(0, 0, 300, 180, 0.3); rr(-150, -90, 300, 180, 4); fs('#fbf8ee', 2.5);
        bigText(0, -56, 'LICENCE', 30, '#2a2a2a', 'center', 'Anton'); for (let j = 0; j < 3; j++) line(-110, -14 + j * 26, 110, -14 + j * 26, 2, 'rgba(0,0,0,.2)'); stamp(0, 30, 'NONE NEEDED', (c.since('needed') + 0.2) / 0.5, '#c0392b', -0.12, 40); X.restore(); } } }), [640, 380, lerp(1.0, 1.05, c.u)]);
    ks_tag(640, k7_TOP, "THE JUDGE'S WORRY", ks_u(c, 'judge'), 28); return; }
  if (i === 1 || i === 2) { k7_hansardDesk(c, o, [i === 1 ? lerp(620, 660, c.u) : lerp(660, 690, c.u), 250, 1.45]); ks_tag(640, k7_BOT, 'PARLIAMENT, 1989', ks_u(c, 'parliament'), 28); if (i === 2) ks_tag(640, k7_TOP, "THE JUDGE'S REQUEST", ks_u(c, 'request'), 28); return; }
  if (i === 3) { k7_hansardDesk(c, o, [600, k7_rowY(5), 1.6]); ks_tag(640, k7_TOP, 'THE GOVERNMENT PREFERRED...', ks_u(c, 'preferred'), 28); ks_tag(640, k7_BOT, 'LICENCES? NO', ks_u(c, 'preferred', 0.5), 30); return; }
  k7_hansardDesk(c, o, [lerp(790, 810, c.u), k7_rowY(3) + 4, lerp(1.85, 1.95, c.u)]); ks_tag(640, k7_TOP, 'LICENCES? NO', 1, 26); ks_tag(640, k7_BOT, 'SELF-REGULATION', ks_u(c, 'regulate'), 32);
}, { push: [1, 1] });
function k7_teaTable(c) {   // a little round table of paper cut-out figures on the desk, a teapot pouring, nobody in a hurry
  const t = c.t; ks_desk(t);
  X.save(); X.translate(640, 430); ell(10, 26, 330, 120); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill(); ell(0, 0, 320, 112); fs('#8a6a44', 3); ell(0, -6, 300, 100); fs('#a07a50', 2);
  const fig = (a, i) => { const fx = Math.cos(a) * 340, fy = Math.sin(a) * 128 - 60, bob = Math.sin(t * 1.6 + i * 1.3) * 3;
    X.save(); X.translate(fx, fy + bob); rr(-40, -10, 80, 16, 3); fs('#d9d2bd', 2); rr(-30, -110, 60, 100, 14); fs(['#3a4a6a', '#5a4636', '#4a5a4a', '#6a3a3a', '#3a3a4a', '#7a6a4a'][i], 2.5);
    X.beginPath(); X.moveTo(-8, -110); X.lineTo(0, -88); X.lineTo(8, -110); X.closePath(); fs('#f4efe2', 1.5); circ(0, -140, 30); fs('#f0d0b0', 2.5); X.beginPath(); X.arc(0, -140, 30, Math.PI * 1.05, Math.PI * 1.95); fs(['#3a2a20', '#9a9a9a', '#2a2a2a', '#c9c9c9', '#5a3a20', '#1a1a1a'][i], 2);
    circ(-8, -142, 2.5); fs(INK, 0); circ(8, -142, 2.5); fs(INK, 0); X.beginPath(); X.arc(0, -132, 7, 0.2 * Math.PI, 0.8 * Math.PI); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); X.restore(); };
  const back = [-2.5, -1.57, -0.64], front = [0.64, 2.5];
  back.forEach((a, i) => fig(a, i));
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3, cx = Math.cos(a) * 200, cy = Math.sin(a) * 66 - 6; ell(cx, cy, 26, 10); fs('#f4efe2', 2); ell(cx, cy - 4, 16, 6); fs('#8a5a30', 1.5);
    for (let k = 0; k < 2; k++) { const sy = ((t * 18 + k * 20 + i * 7) % 40); X.beginPath(); X.moveTo(cx - 4 + k * 8, cy - 10 - sy); X.quadraticCurveTo(cx + 2 + k * 8, cy - 18 - sy, cx - 4 + k * 8, cy - 26 - sy); X.lineWidth = 2; X.strokeStyle = `rgba(255,255,255,${0.35 * (1 - sy / 40)})`; X.stroke(); } }
  // the teapot tips and pours, then rights itself
  const pour = Math.max(0, Math.sin(t * 1.4)) ** 2; X.save(); X.translate(0, -30); X.rotate(-0.45 * pour);
  ell(0, 0, 70, 52); fs('#f4efe2', 3); rr(-30, -60, 60, 14, 6); fs('#e8e2d3', 2.5); circ(0, -64, 9); fs('#c9a24a', 2);
  X.beginPath(); X.moveTo(60, -10); X.quadraticCurveTo(110, -20, 120, -54); X.lineWidth = 12; X.strokeStyle = '#f4efe2'; X.stroke(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke();
  X.beginPath(); X.arc(-74, 0, 26, Math.PI * 0.5, Math.PI * 1.5); X.lineWidth = 9; X.strokeStyle = '#f4efe2'; X.stroke(); for (let i = 0; i < 3; i++) { circ(-30 + i * 30, 6, 7); fs('#7aa0c0', 1.5); } X.restore();
  if (pour > 0.3) line(110, -100, 130, -30, 4, 'rgba(140,90,40,.8)');
  front.forEach((a, i) => fig(a, i + 3));
  // a little folded agenda card in the middle of the table
  X.save(); X.translate(-150, -20); X.rotate(-0.1); poly([[-70, 0], [70, 0], [60, -46], [-60, -46]]); fs('#fbf8ee', 2.5); ks_fit(0, -23, 'SCHEME', 110, 22, '#2a2a2a', 'Anton'); X.restore();
  X.restore();
}
def('licensing:desk_top', c => {
  k7_cam(640, 380, lerp(1.08, 1.16, c.u), () => k7_teaTable(c));
  ks_tag(640, k7_TOP, 'TO BE DISCUSSED', ks_u(c, 'discuss'), 30);
}, { push: [1, 1] });
function k7_tape(x, y, rot, curl = 0, t = 0) {   // a strip of masking tape; curl lifts its free end
  X.save(); X.translate(x, y); X.rotate(rot); X.fillStyle = 'rgba(214,200,150,.9)'; X.fillRect(-36, -11, 40, 22);
  const k = curl * (0.7 + 0.3 * Math.sin(t * 3.1)); X.save(); X.translate(4, 0); X.transform(1 - k * 0.6, -k * 0.5, 0, 1, 0, 0); X.fillStyle = `rgba(${200 - k * 30},${186 - k * 30},${140 - k * 30},.95)`; X.fillRect(0, -11, 34, 22); X.restore();
  if (k > 0) { ell(4 + 34 * (1 - k * 0.6), 0, 6 * k, 11); X.fillStyle = 'rgba(0,0,0,.12)'; X.fill(); } X.restore();
}
function k7_noticeShot(c, o = {}) {   // the polite notice on the glass, full frame: o.fade (yellowed), o.curl (tape corner lifting), o.hi
  X.fillStyle = '#0f1a22'; X.fillRect(-200, -200, W + 400, H + 400); glow(640, 360, 600, 'rgba(255,240,210,A)', 0.12);
  ks_notice(640, 365, 1.42, -0.015, { hi: o.hi || 0 });
  if (o.fade) { X.save(); X.translate(640, 365); X.rotate(-0.015); X.scale(1.42, 1.42); rr(-150, -200, 300, 400, 3); X.fillStyle = `rgba(214,190,120,${0.32 * o.fade})`; X.fill();
    for (let i = 0; i < 5; i++) { ell(-90 + rnd(i) * 180, -150 + rnd(i + 4) * 300, 20 + rnd(i + 8) * 26, 14 + rnd(i + 2) * 20); X.fillStyle = `rgba(170,130,60,${0.12 * o.fade})`; X.fill(); } X.restore(); }
  if (o.curl !== undefined) k7_tape(640 + 1.42 * 130, 365 - 1.42 * 196, 0.5, o.curl, c.t);
  k7_glassOver(-200, -200, W + 400, H + 400, c.t, 0.35);
}
def('licensing:sign_insert', c => {
  k7_noticeShot(c, { fade: 1, curl: 0.5, hi: clamp(ks_u(c, 'improvements', 1.2)) });
  stamp(950, 540, 'VOLUNTARY', ks_u(c, 'voluntary', 0.5), '#c0392b', -0.14, 60);
}, { push: [1.12, 1.25], focus: [640, 330] });
// ======================================================================================================================
// LORDS: 13 Feb 1989, the peer's claim; the 1988 Act; the HEATHROW 1983 bar; the net over the cash
// ======================================================================================================================
function k7_lordsRows(c) {
  return [{ t: 'SAFE DEPOSIT CENTRES', bold: 1 }, null,
    { bar: 1, t: 'Q. ...clear evidence in the stated case', hi: k7_span(c, 'peer', 'further', 0.5), ul: k7_span(c, 'evidence', 'centre', 0) },
    { bar: 1, t: '   that the centre was used to store cocaine', hiFrom: 'store cocaine', hi: (c.t - c.w('store')) / 0.5, ul: (c.t - c.w('centre') - 0.02) / Math.max(0.3, c.w('cocaine') + 0.2 - c.w('centre')), ulFrom: 'that the centre was used to store cocaine' },
    { bar: 1, t: '   and cash laundered by the American', hi: k7_span(c, 'money', 'american', 0.3) },
    { bar: 1, t: '   drugs industry...', hi: k7_span(c, 'drugs', 'trade', 0.3) }, null,
    { bar: 1, t: 'A. Part VI, Criminal Justice Act 1988:' }, { bar: 1, t: '   confiscating the proceeds of crime.' }, null, null];
}
def('lords:commons_page', c => {
  const i = ks_i(c), o = { house: 'HOUSE OF LORDS', date: '13 FEBRUARY 1989', lords: 1, rows: k7_lordsRows(c) };
  if (i === 0) { const sl = k7_e(c.tc / 0.5); k7_hansardDesk(c, Object.assign(o, { y: lerp(-300, 360, sl), rot: lerp(-0.1, -0.012, sl) }), [640, 360, 1.02]); ks_tag(640, k7_BOT, 'THE HOUSE OF LORDS', ks_u(c, 'lords'), 30); return; }
  if (i === 1) { k7_hansardDesk(c, o, [lerp(560, 600, c.u), k7_rowY(2) + 30, 1.5]); ks_tag(640, k7_BOT, 'A PEER WENT FURTHER', ks_u(c, 'peer'), 28); return; }
  if (i === 2) { k7_hansardDesk(c, o, [lerp(600, 640, c.u), k7_rowY(2) + 30, lerp(1.5, 1.6, c.u)]); ks_tag(640, k7_BOT, 'HE SAID: COCAINE STORED THERE', ks_u(c, 'said'), 30); return; }
  if (i === 3) { k7_hansardDesk(c, o, [790, k7_rowY(3), lerp(2.3, 2.6, k7_e(c.u))]); ks_tag(640, k7_BOT, 'HE SAID: COCAINE STORED THERE', 1, 30); return; }
  k7_hansardDesk(c, o, [lerp(560, 600, c.u), k7_rowY(4) + 20, 1.55]); ks_tag(640, k7_TOP, 'MONEY LAUNDERERS TOO', ks_u(c, 'launderers'), 28); ks_tag(640, k7_BOT, 'HE SAID: DRUG MONEY', ks_u(c, 'said', 0.35, c.w('too')), 30);
}, { push: [1, 1] });
function k7_act(x, y, s, rot, t, o = {}) {   // the printed Act: cream cover, a crest, CRIMINAL JUSTICE ACT 1988, a red ribbon tied round it
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 420, 560, 0.4);
  for (let i = 3; i > 0; i--) { rr(-210 + i * 3, -280 + i * 4, 420, 560, 4); fs('#e8e2cc', 1.5); }
  rr(-210, -280, 420, 560, 4); fs('#f4efdc', 3); rr(-190, -260, 380, 520, 2); fs(null, 1.5);
  circ(0, -170, 50); fs('#e8dcc0', 2.5); circ(0, -170, 38); fs(null, 1.5); poly([[-20, -150], [0, -200], [20, -150]]); fs('#c9a24a', 2); circ(-14, -184, 8); fs('#c9a24a', 1.5); circ(14, -184, 8); fs('#c9a24a', 1.5);
  bigText(0, -90, 'CRIMINAL', 46, '#1d1d22', 'center', 'Anton'); bigText(0, -40, 'JUSTICE ACT', 46, '#1d1d22', 'center', 'Anton'); bigText(0, 18, '1988', 54, '#8a2a2a', 'center', 'Anton');
  bigText(0, 62, 'CHAPTER 33', 18, '#555', 'center', 'Anton');
  rr(110, -282, 34, 564, 2); fs('#b8322a', 2.5); rr(-212, 150, 424, 30, 2); fs('#b8322a', 2.5);
  X.save(); X.translate(127, 165); for (const k of [-1, 1]) { X.beginPath(); X.ellipse(k * 30, -6, 30, 16, k * 0.3, 0, Math.PI * 2); fs('#c8423a', 2.5); } circ(0, 0, 12); fs('#a8322a', 2.5);
  poly([[-6, 8], [-30, 70], [-14, 64], [-2, 12]]); fs('#b8322a', 2); poly([[6, 8], [26, 74], [12, 66], [2, 12]]); fs('#b8322a', 2); X.restore();
  if (o.cover) o.cover();
  X.restore();
}
function k7_cashPile(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); for (let i = 0; i < 7; i++) { const a = rnd(i * 3) * 0.5 - 0.25; cash((rnd(i) - 0.5) * 120, -i * 10 + (i % 2) * 6, 0.9, a); } X.restore(); }
function k7_net(x, y, s, u, t) {   // a rope net dropping and settling over whatever is under (x, y)
  if (u <= 0) return; const k = ease(clamp(u)), sc = lerp(2.4, 1, k), sway = (1 - k) * Math.sin(t * 9) * 0.1, settle = k >= 1 ? Math.sin(t * 2) * 2 : 0;
  X.save(); X.translate(x, y + lerp(-260, 0, k) + settle); X.rotate(sway); X.scale(s * sc, s * sc); X.globalAlpha = clamp(u * 3);
  X.beginPath(); X.ellipse(0, 0, 150, 110, 0, 0, Math.PI * 2); X.save(); X.clip(); X.lineWidth = 3; X.strokeStyle = '#d8c8a0';
  for (let i = -8; i <= 8; i++) { X.beginPath(); X.moveTo(i * 22 - 120, -130); X.lineTo(i * 22 + 120, 130); X.stroke(); X.beginPath(); X.moveTo(i * 22 + 120, -130); X.lineTo(i * 22 - 120, 130); X.stroke(); } X.restore();
  X.beginPath(); X.ellipse(0, 0, 150, 110, 0, 0, Math.PI * 2); X.lineWidth = 7; X.strokeStyle = '#a08a5a'; X.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circ(Math.cos(a) * 150, Math.sin(a) * 110, 9); fs('#6a5a3a', 2); } X.restore();
}
def('lords:act_cu', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) { ks_desk(t); const sl = k7_e(c.tc / 0.6); k7_act(lerp(1500, 640, sl), 360, 1.05, lerp(0.3, -0.04, sl), t); ks_tag(640, k7_BOT, 'A NEW LAW', ks_u(c, 'new'), 30); return; }
  k7_cam(640, lerp(460, 480, c.u), 1.35, () => { ks_desk(t); k7_act(640, 360, 1.05, -0.04, t, { cover: () => { k7_cashPile(0, 215, 0.9, t); k7_net(0, 190, 0.95, (c.t - c.w('confiscate') + 0.2) / 0.55, t); } }); });
  ks_tag(640, k7_TOP, 'COURTS CAN CONFISCATE', ks_u(c, 'confiscate'), 30); ks_tag(640, k7_TOP + 64, 'THE PROCEEDS OF SERIOUS CRIME', ks_u(c, 'proceeds'), 26);
}, { push: [1, 1.04], focus: [640, 360] });
def('lords:desk_top', c => {
  const t = c.t; ks_desk(t);
  k7_bigBar(890, 400, 2.2, t); tag(890, 520, "BRINK'S-MAT · 1983", ks_u(c, 'brink', 0.35, c.w('ends')), 24);
  const d = (c.t - c.w('same') + 0.25) / 0.45, k = clamp(d), y = lerp(-120, 0, ease(k)) + (k >= 1 ? Math.exp(-(c.t - c.w('same') - 0.2) * 9) * -10 * Math.sin((c.t - c.w('same')) * 30) : 0);
  if (d > -2) k7_act(400, 380 + y, lerp(0.95, 0.72, ease(k)), -0.08, t);
  if (k >= 1) { const u = clamp((c.t - c.w('ends')) / 0.8); if (u > 0) { X.save(); X.setLineDash([12, 10]); X.lineDashOffset = -t * 30; line(560, 380, lerp(560, 760, u), 390, 5, '#c0392b'); X.restore(); } }
  ks_tag(640, k7_TOP, 'THE SAME 1988 LAW', ks_u(c, '1988'), 30); ks_tag(640, k7_BOT, "IT ENDS THE BRINK'S-MAT STORY", ks_u(c, 'ends'), 28);
}, { push: [1, 1.04], focus: [640, 380] });
// ======================================================================================================================
// BOOK: Knightsbridge: The Robbery of the Century; the £40m sticker peels to £60m
// ======================================================================================================================
function k7_book(x, y, s, rot, t, o = {}) {   // a plain paperback cover (no author photo); o.peel 0..1 peels the £40m sticker off a £60m one
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 400, 600, 0.45);
  rr(-200, -300, 400, 600, 6); fs('#16203a', 3); rr(-200, -300, 22, 600, 3); fs('#0e1628', 2);
  bigText(10, -230, 'KNIGHTSBRIDGE', 54, '#e3c26a', 'center', 'Anton'); line(-140, -196, 160, -196, 3, '#e3c26a');
  bigText(10, -162, 'THE ROBBERY', 34, '#f4efe2', 'center', 'Anton'); bigText(10, -124, 'OF THE CENTURY', 34, '#f4efe2', 'center', 'Anton');
  X.save(); X.translate(10, 60); circ(0, 0, 110); fs('#9aa0aa', 4); circ(0, 0, 80); fs('#b9bec6', 3); X.rotate(t * 0.25);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(0, 0, Math.cos(a) * 54, Math.sin(a) * 54, 8); circ(Math.cos(a) * 54, Math.sin(a) * 54, 9); fs('#c9a24a', 2); } X.restore(); circ(10, 60, 16); fs('#c9a24a', 2.5);
  glow(-40, 0, 90, 'rgba(255,255,255,A)', 0.15);
  // price sticker, top right: £60m underneath, £40m on top peeling away from its left edge
  X.save(); X.translate(120, 210); X.rotate(0.12);
  circ(0, 0, 58); fs('#f2c14e', 3); bigText(0, -14, 'UP TO', 14, '#5a2a10', 'center', 'Anton'); bigText(0, 14, '£60m', 34, '#a8322a', 'center', 'Anton');
  const p = clamp(o.peel || 0);
  if (p < 1) { X.save(); X.translate(-58, 0); const fl = Math.cos(Math.PI * ease(p)); X.scale(fl, 1); X.translate(58, 0); X.rotate(-0.3 * ease(p));
    circ(0, 0, 58); fs(fl > 0 ? '#e8e2d3' : '#fbf8ee', 3); if (fl > 0) { bigText(0, -14, 'HAUL', 14, '#333', 'center', 'Anton'); bigText(0, 14, '£40m', 34, '#2a2a2a', 'center', 'Anton'); } X.restore();
    if (p > 0) { X.save(); X.globalAlpha = 0.25 * Math.sin(Math.PI * p); ell(-30, 6, 50, 56); X.fillStyle = '#000'; X.fill(); X.restore(); } }
  X.restore();
  X.restore();
}
function k7_pages(x, y, s, n, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 420, 560, 0.35);
  for (let i = 0; i < n; i++) { X.save(); X.translate((rnd(i) - 0.5) * 10, -i * 2); X.rotate((rnd(i + 5) - 0.5) * 0.05); rr(-200, -270, 400, 540, 2); fs('#f4efe2', 1.5); X.restore(); }
  X.translate(0, -n * 2); for (let i = 0; i < 14; i++) line(-160, -220 + i * 34, 160 - (i % 4) * 30, -220 + i * 34, 3, 'rgba(0,0,0,.25)'); bigText(0, -246, '- 1 -', 14, '#555', 'center', KS_TYPE); X.restore(); }
def('book:desk_top', c => {
  const t = c.t, tb = c.w('book'); ks_desk(t);
  k7_pages(640, 380, 0.95, Math.round(lerp(6, 18, clamp((t - c.sh.start) / 1.5))), 0.04);
  const u = k7_e((t - tb + 0.1) / 0.5); if (u > 0) k7_book(lerp(-300, 650, u), lerp(300, 370, u), 0.9, lerp(-0.4, -0.05, u), t);
  ks_tag(640, k7_TOP, 'WRITTEN IN PRISON', ks_u(c, 'prison', 0.35, c.sh.start), 30);
}, { push: [1, 1.05], focus: [640, 380] });
def('book:book_cu', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) { k7_cam(650, 220, lerp(1.6, 1.7, c.u), () => { ks_desk(t); k7_pages(640, 380, 0.95, 18, 0.04); k7_book(650, 370, 0.9, -0.05, t); }); return; }
  const peel = n === 2 ? (c.t - c.w('sixty') + 0.15) / 0.6 : 0;
  k7_cam(lerp(700, 745, n === 1 ? k7_e(c.u) : 1), lerp(460, 555, n === 1 ? k7_e(c.u) : 1), n === 1 ? lerp(1.5, 2.3, k7_e(c.u)) : 2.3, () => { ks_desk(t); k7_pages(640, 380, 0.95, 18, 0.04); k7_book(650, 370, 0.9, -0.05, t, { peel }); });
  if (n === 1) ks_tag(640, k7_TOP, 'IN HIS VERSION', ks_u(c, 'version'), 30); else ks_tag(640, k7_TOP, 'AS MUCH AS £60 MILLION', ks_u(c, 'sixty'), 30);
}, { push: [1, 1] });
function k7_typewriter(x, y, s, t, fill, ding) {   // a 1980s portable typewriter on the desk; fill 0..1 types the page; the carriage steps left as it goes
  X.save(); X.translate(x, y); X.scale(s, s);
  const line0 = Math.floor(fill * 10), car = (fill * 10 % 1);
  X.save(); X.translate(lerp(60, -60, car), 0);
  rr(-90, -250, 180, 170, 2); fs('#fbf8ee', 2); for (let i = 0; i < line0; i++) line(-70, -235 + i * 14, 70 - (i % 3) * 18, -235 + i * 14, 2.5, 'rgba(0,0,0,.4)');
  if (line0 < 10) line(-70, -235 + line0 * 14, lerp(-70, 70, car), -235 + line0 * 14, 2.5, 'rgba(0,0,0,.4)');
  rr(-150, -96, 300, 26, 10); fs('#3a3a40', 2.5); circ(-158, -83, 14); fs('#2a2a30', 2.5); circ(158, -83, 14); fs('#2a2a30', 2.5); X.restore();
  rr(-170, -76, 340, 80, 14); fs('#6a7a6a', 3); rr(-150, -20, 300, 20, 4); fs('#3a4a3a', 2);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const kx = -128 + i * 32 + r * 8, ky = -62 + r * 16, dn = (Math.sin(t * 23 + i * 3.1 + r * 1.7) > 0.85 && fill < 1) ? 2 : 0; circ(kx, ky + dn, 7); fs('#1d1d22', 1.5); }
  if (ding) { bigText(190, -110, 'ding!', 22, '#f2c14e', 'center', 'Hand'); }
  X.restore();
}
function k7_cell(c, o = {}) {   // a prison cell, front-on: brick wall, a barred window high left, a desk with the typewriter, the pages piling up
  const t = c.t; X.fillStyle = '#4e4a48'; X.fillRect(-200, -200, W + 400, 800);
  for (let r = 0; r < 20; r++) for (let i = 0; i < 16; i++) { rr(-120 + i * 100 + (r % 2) * 50, -60 + r * 40, 94, 34, 3); fs('#5a5553', 1.5); }
  X.fillStyle = '#3a3634'; X.fillRect(-200, 600, W + 400, 200); line(-200, 600, W + 200, 600, 3);
  // window and its light shaft (it slides as the day goes by)
  const sweep = Math.sin(t * 0.5) * 60; rr(170, 70, 170, 130, 4); fs('#9fc4dc', 4); for (let i = 1; i < 5; i++) line(170 + i * 34, 70, 170 + i * 34, 200, 6, '#2a2a2e');
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,240,200,.10)'; X.beginPath(); X.moveTo(170, 200); X.lineTo(340, 200); X.lineTo(780 + sweep, 600); X.lineTo(520 + sweep, 600); X.closePath(); X.fill(); X.restore();
  // calendar on the wall
  if (o.year) calendar(1060, 200, 1.0, 'YEAR', o.year);
  // bunk edge at the right
  rr(1000, 470, 400, 40, 6); fs('#7a8a9a', 3); rr(1000, 510, 400, 90, 4); fs('#2a2e36', 2); line(1010, 510, 1010, 600, 6, '#5a5a60');
  // desk + chair
  rr(330, 460, 560, 24, 4); fs('#7a5a3a', 3); line(360, 484, 360, 600, 8, '#4a3624'); line(860, 484, 860, 600, 8, '#4a3624');
  rr(560, 520, 140, 16, 4); fs('#5a4636', 2.5); line(575, 536, 575, 600, 6, '#3a2a20'); line(685, 536, 685, 600, 6, '#3a2a20'); rr(560, 420, 16, 100, 4); fs('#5a4636', 2.5);
  k7_typewriter(560, 460, 0.8, t, o.fill ?? 0, o.ding);
  const n = o.stack ?? 10; for (let i = 0; i < n; i++) { X.save(); X.translate(790 + (rnd(i) - 0.5) * 8, 456 - i * 4); X.rotate((rnd(i + 2) - 0.5) * 0.06); rr(-70, -5, 140, 8, 1); fs('#f4efe2', 1.5); X.restore(); }
  mug(410, 458, 0.7); for (let k = 0; k < 2; k++) { const sy = (t * 20 + k * 18) % 36; line(402 + k * 12, 410 - sy, 405 + k * 12, 400 - sy, 2, `rgba(255,255,255,${0.3 * (1 - sy / 36)})`); }
}
def('book:cell_desk', c => {
  const t = c.t, u = clamp(c.tc / (c.dur - 0.3)), yr = c.t < c.w('1992') ? ['1989', '1990', '1991'][Math.min(2, Math.floor(c.tc / 0.3))] : '1992';
  k7_cam(640, lerp(380, 400, c.u), lerp(1.0, 1.08, c.u), () => k7_cell(c, { fill: (c.tc * 0.9) % 1, stack: Math.round(lerp(8, 34, u)), year: yr, ding: ((c.tc * 0.9) % 1) > 0.94 }));
  ks_tag(640, k7_TOP, 'PUBLISHED IN 1992', ks_u(c, '1992'), 30); ks_tag(640, k7_BOT, 'PARKHURST PRISON', ks_u(c, 'parkhurst'), 30);
}, { push: [1, 1] });
// ======================================================================================================================
// ROME: hoped 2-3 years, took nearly four; Nov 1992 flown from Parkhurst to Rome under guard; the 57 files still waiting
// ======================================================================================================================
const K7_PARK = [372, 356];
function k7_prison(x, y, s, door = 0) {
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, 2, 64, 9); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-60, -64, 120, 64, 2); fs('#8a8f97', 2.5); for (let i = 0; i < 5; i++) { rr(-56 + i * 24, -74, 16, 12, 1); fs('#8a8f97', 2); }
  for (const k of [-1, 1]) { rr(k * 36 - 12, -50, 24, 20, 1); fs('#2a2e36', 1.5); for (let j = 0; j < 3; j++) line(k * 36 - 6 + j * 6, -50, k * 36 - 6 + j * 6, -30, 1.5, '#c9ccd2'); }
  rr(-12, -34, 24, 34, 1); fs('#0e1014', 2); X.save(); X.translate(-12, -34); X.scale(1 - door * 0.8, 1); rr(0, 0, 24, 34, 1); fs('#5a4636', 2); X.restore(); X.restore();
}
function k7_files(x, y, n, s = 1) { for (let i = 0; i < n; i++) { const col = i % 6, row = Math.floor(i / 6); X.save(); X.translate(x + (col - 2.5) * 30 * s + (rnd(i) - 0.5) * 4, y - row * 7 * s); X.rotate((rnd(i + 3) - 0.5) * 0.12); rr(-14 * s, -4 * s, 28 * s, 8 * s, 1); fs(i % 5 === 0 ? '#c9a24a' : '#d9b97a', 1.2); X.restore(); } }
function k7_guardPlane(x, y, s, f, t, ang = 0) {   // the little plane with two guards' caps in its windows
  X.save(); X.translate(x, y); X.rotate(ang); plane(0, 0, s, f, t); X.scale(s * f, s);
  for (const wx of [-38, 6]) { circ(wx, -6, 9); fs('#f0c39b', 1.5); rr(wx - 11, -17, 22, 7, 2); fs('#1c2540', 1.2); } X.restore();
}
function k7_arc(u, a, b, lift = 90) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - lift; return [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]]; }
function k7_romeMap(c) {
  const t = c.t, place = ks_mapEU(t), L = place('London'), R = place('Rome'), A0 = place('Ascoli');
  k7_files(A0[0] - 30, A0[1] - 26, 57, 0.7);
  circ(L[0], L[1], 6); fs('#1b1c26', 0); bigText(L[0] + 6, L[1] - 22, 'LONDON', 16, 'rgba(40,30,20,.85)', 'center', 'Anton');
  circ(R[0], R[1], 6); fs('#1b1c26', 0); bigText(R[0] - 14, R[1] + 24, 'ROME', 16, 'rgba(40,30,20,.85)', 'center', 'Anton');
  k7_prison(K7_PARK[0], K7_PARK[1] + 6, 0.32, t > c.w('taken') ? k7_e((t - c.w('taken')) / 0.5) : 0); bigText(K7_PARK[0] - 70, K7_PARK[1] + 16, 'PARKHURST', 13, 'rgba(40,30,20,.85)', 'center', 'Anton');
  const du = clamp((t - c.w('finish')) / 1.4); if (du > 0) { X.save(); X.setLineDash([12, 10]); X.lineDashOffset = -t * 6; X.beginPath(); const N = 40; for (let i = 0; i <= N * du; i++) { const p = k7_arc(i / N, K7_PARK, R); i ? X.lineTo(...p) : X.moveTo(...p); } X.lineWidth = 4; X.strokeStyle = 'rgba(192,57,43,.8)'; X.stroke(); X.restore(); }
  const t0 = c.w('taken') + 0.4, t1 = c.w('rome'), fu = clamp((t - t0) / (t1 - t0));
  if (t > t0 - 3) { let p, ang = 0; if (t < t0) p = [K7_PARK[0] + 20, K7_PARK[1] - 8]; else if (fu < 1) { const e = ease(fu); p = k7_arc(e, [K7_PARK[0] + 20, K7_PARK[1] - 8], R); const q = k7_arc(Math.min(1, e + 0.02), [K7_PARK[0] + 20, K7_PARK[1] - 8], R); ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 0.6; }
    else { const k = k7_e((t - t1) / 1.2); p = [R[0] + lerp(-10, 14, k), R[1] - 8]; }
    shadowAt(p[0], p[1] + 14 + (fu > 0 && fu < 1 ? Math.sin(Math.PI * fu) * 40 : 0), 40, 0.25); k7_guardPlane(p[0], p[1], 0.28, 1, t, ang); }
  return place;
}
def('rome:map_eu', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) { k7_cam(lerp(520, 560, c.u), 360, lerp(1.6, 1.5, c.u), () => k7_romeMap(c)); ks_tag(640, k7_TOP, 'HE HOPED: 2 OR 3 YEARS', ks_u(c, 'two'), 28); return; }
  if (n === 1) { k7_cam(lerp(560, 640, k7_e(c.u)), lerp(360, 450, k7_e(c.u)), lerp(1.5, 1.2, k7_e(c.u)), () => k7_romeMap(c)); ks_tag(640, k7_BOT, 'TO FINISH HIS SENTENCE IN ITALY', ks_u(c, 'finish'), 28); return; }
  const t0 = c.w('taken') + 0.4, t1 = c.w('rome'), fu = ease(clamp((t - t0) / (t1 - t0)));
  k7_cam(lerp(420, 860, fu), lerp(370, 560, fu), 1.55, () => k7_romeMap(c));
  ks_tag(640, k7_TOP, 'NOVEMBER 1992', (c.tc - 0.1) / 0.35, 28); ks_tag(640, k7_BOT, 'UNDER ARMED GUARD', ks_u(c, 'armed'), 30);
}, { push: [1, 1] });
def('rome:map_italy', c => {
  const n = ks_n(c), A0 = KS_EU.places.Ascoli;
  if (n === 0) { k7_cam(lerp(900, 920, c.u), 540, lerp(2.4, 2.6, c.u), () => k7_romeMap(c)); ks_tag(640, k7_TOP, 'STILL WAITING', ks_u(c, 'still'), 30); return; }
  k7_cam(lerp(905, 915, c.u), 560, 2.8, () => k7_romeMap(c));
  const u = ks_u(c, 'fifty', 0.35); if (u > 0) ks_screen(() => { X.save(); X.translate(1040, 170); X.rotate(0.04); X.scale(easeOutBack(clamp(u)), easeOutBack(clamp(u))); rr(-130, -70, 260, 140, 6); fs('#f4efe2', 3); counter(0, -10, 57, clamp(c.since('fifty') / 0.9), 80, '#c0392b'); bigText(0, 46, 'ROBBERIES', 24, '#2a2a2a', 'center', 'Anton'); X.restore(); });
}, { push: [1, 1] });
function k7_flipCal(c) {   // the years flip on a desk calendar, 1989 -> 1992; the hoped-for 2-3 years crossed out
  const t = c.t; ks_desk(t);
  const tn = c.w('november'), steps = ['1989', '1990', '1991', '1992'], k = Math.min(3, Math.floor(clamp((t - c.start - 0.2) / (tn - c.start - 0.2)) * 3.999)), sub = (((t - c.start - 0.2) / (tn - c.start - 0.2)) * 3.999) % 1;
  X.save(); X.translate(640, 380); ks_shadow(0, 0, 440, 480, 0.4); rr(-220, -240, 440, 480, 10); fs('#f4efe2', 3); rr(-220, -240, 440, 110, 10); fs('#c0392b', 3);
  for (let i = 0; i < 6; i++) { circ(-150 + i * 60, -240, 10); fs('#8a8f97', 2); }
  bigText(0, -186, t >= tn ? 'NOVEMBER' : 'YEAR', 50, '#fff', 'center', 'Anton'); bigText(0, 40, steps[k], 150, '#222', 'center', 'Anton');
  if (k < 3 && sub > 0.75) { const f = (sub - 0.75) / 0.25; X.save(); X.beginPath(); X.rect(-220, -130, 440, 370 * (1 - f)); X.clip(); rr(-220, -130, 440, 370, 4); fs('#ebe5d4', 2); bigText(0, 40, steps[k], 150, '#555', 'center', 'Anton'); X.restore(); }
  X.restore();
  X.save(); X.translate(1000, 560); X.rotate(0.08); rr(-120, -50, 240, 100, 4); fs('#fbf8ee', 2.5); bigText(0, -14, 'HOPED:', 22, '#333', 'center', 'Anton'); bigText(0, 20, '2-3 YEARS', 30, '#333', 'center', 'Anton');
  const s = clamp((t - c.w('four')) / 0.4); if (s > 0) line(-100, 20, lerp(-100, 100, s), 10, 6, '#c0392b'); X.restore();
}
def('rome:desk_top', c => {
  k7_cam(640, 380, lerp(1.0, 1.06, c.u), () => k7_flipCal(c));
  ks_tag(640, k7_TOP, 'IT TOOK NEARLY FOUR', ks_u(c, 'four'), 30);
}, { push: [1, 1] });
// ======================================================================================================================
// ITALY LIFE: a small publisher's office in an Italian street; the clock of day release
// ======================================================================================================================
const K7_DOOR = { x: 700, w: 150, top: 330 };
function k7_itStreet(c, o = {}) {   // an Italian side street, front-on: ochre plaster, green shutters, the publisher's door + window; floor y=600
  const t = c.t, g = X.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, '#8fc0e0'); g.addColorStop(1, '#f2e6c8'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, 400);
  for (let i = 0; i < 4; i++) { const a = t * 0.8 + i * 1.5; ks_swallow(640 + Math.cos(a) * 420, 60 + Math.sin(a * 1.3) * 26, 0.6, t, i); }
  X.fillStyle = '#d9a866'; X.fillRect(-200, 90, W + 400, 520); rr(-200, 80, W + 400, 20, 0); fs('#a8573a', 2.5);
  for (let i = 0; i < 40; i++) { ell(-100 + rnd(i) * 1500, 120 + rnd(i + 9) * 440, 30 + rnd(i + 3) * 40, 10 + rnd(i + 5) * 14); X.fillStyle = 'rgba(160,110,60,.10)'; X.fill(); }
  for (let i = 0; i < 4; i++) { const wx = 80 + i * 300; if (i === 2) continue; rr(wx, 130, 70, 110, 2); fs('#3a2a22', 2.5); rr(wx - 22, 130, 22, 110, 2); fs('#3f7a5a', 2.5); rr(wx + 70, 130, 22, 110, 2); fs('#3f7a5a', 2.5); rr(wx - 26, 240, 122, 10, 2); fs('#e8d6b0', 2); }
  // the shop window (books) left of the door
  rr(300, 350, 300, 200, 3); fs('#5a3a22', 3); rr(314, 362, 272, 176, 2); fs('#2a3a44', 2);
  X.save(); rr(314, 362, 272, 176, 2); X.clip(); glow(450, 450, 220, 'rgba(255,214,140,A)', o.lit ?? 0.35);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const bx = 330 + i * 28, by = 470 + r * 0 - (r ? 0 : 0); if (r) continue; rr(bx, by, 22, 60, 2); fs(['#c0392b', '#2f6a4a', '#e3c26a', '#3a5a8a', '#f4efe2'][i % 5], 1.5); }
  for (let i = 0; i < 4; i++) { X.save(); X.translate(380 + i * 50, 450 - i * 0); X.rotate(-0.15 + i * 0.1); rr(-18, -26, 36, 52, 2); fs(['#16203a', '#e3c26a', '#16203a', '#c0392b'][i], 1.5); X.restore(); }
  for (let i = 0; i < 6; i++) { X.save(); X.translate(450, 530 - i * 12); rr(-60, -6, 120, 11, 2); fs(['#f4efe2', '#e8d6b0', '#c9d6e0'][i % 3], 1.5); X.restore(); }
  X.restore(); k7_glassOver(314, 362, 272, 176, t, 0.4);
  // the door
  const D = K7_DOOR, op = o.open || 0; rr(D.x - 14, D.top - 14, D.w + 28, 600 - D.top + 14, 3); fs('#c7a06a', 3); rr(D.x, D.top, D.w, 600 - D.top, 2); fs('#120e0c', 2);
  if (op > 0) glow(D.x + D.w / 2, 470, 160, 'rgba(255,214,140,A)', 0.4 * op);
  X.save(); X.translate(D.x + D.w, 0); X.scale(1 - ease(op) * 0.8, 1); rr(-D.w, D.top, D.w, 600 - D.top, 2); fs('#4a2f22', 3); rr(-D.w + 16, D.top + 20, D.w - 32, 110, 3); fs(null, 2); rr(-D.w + 16, D.top + 150, D.w - 32, 100, 3); fs(null, 2); circ(-D.w + 20, 474, 7); fs('#c9a24a', 2); rr(-D.w + 14, 452, 12, 14, 3); fs('#c9a24a', 1.5); X.restore();
  // brass nameplate beside the door
  rr(870, 380, 120, 70, 4); fs('#c9a24a', 3); rr(878, 388, 104, 54, 2); fs('#d8b45a', 1.5); bigText(930, 403, 'EDIZIONI', 16, '#3a2a10', 'center', 'Anton'); bigText(930, 426, 'LIBRI · 1°', 12, '#3a2a10', 'center', 'Anton');
  for (const k of [-1, 1]) { circ(930 + k * 52, 415, 2.5); fs('#7a5a20', 0); }
  // pavement
  X.fillStyle = '#e4d8c0'; X.fillRect(-200, 600, W + 400, 200); for (let r = 0; r < 4; r++) line(-200, 620 + r * 30, W + 200, 620 + r * 30, 1.5, 'rgba(120,100,80,.25)'); rr(-200, 596, W + 400, 8, 0); fs('#c9bca0', 1.5);
  // a geranium pot and a moped going by at the far end of the frame
  rr(1050, 540, 60, 60, 6); fs('#b8573a', 2.5); for (let i = 0; i < 6; i++) { circ(1060 + i * 9, 528 - (i % 2) * 10, 12); fs(i % 2 ? '#c0392b' : '#3f7a5a', 2); }
  if (o.behind) o.behind();
  if (o.scooter !== false) { const sx = ((t * 180 + 400) % 2400) - 500; shadowAt(sx, 700, 120); ks_scooter(sx, 700, 0.7, 1, '#e3c26a', (x, y) => person({ x: x - 10, y: y - 52, s: 0.42, pose: 'sit', face: 1, t, col: '#3a5a8a', hair: 'curly', hairCol: '#222' })); }
  ks_sunWash(0.18);
}
function k7_vicDoor(c, x, o = {}) {   // Viccei at the door (screen left of it), his right hand at the lock with the key
  const y = 600, s = 0.95; shadowAt(x, y + 2, 110 * s);
  ks_viccei({ x, y, s, face: 1, t: c.t, pose: o.pose || 'point', walk: o.walk || 0, eyes: o.eyes || 'down', mouth: '' });
  if ((o.pose || 'point') === 'point') { const hx = x + 92 * s, hy = y + (-70 - 84 + 6 + 12 - 10) * s; X.save(); X.translate(hx + 8, hy); X.rotate(o.turn || 0); rr(-3, -2, 26, 6, 2); fs('#c9c9c9', 1.5); X.restore(); ks_keyring(hx + 2, hy + 10, 0.8, c.t * 0.3); }
}
def('italy_life:office_door', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) {
    const tw = c.w('allowed'), wu = clamp((t - c.start) / Math.max(0.5, tw - 0.6 - c.start)), x = lerp(250, 628, ease(wu)), turn = clamp((t - tw) / 0.5) * 1.4, op = k7_e((t - tw - 0.8) / 1.0);
    k7_cam(640, lerp(400, 420, c.u), lerp(1.0, 1.06, c.u), () => k7_itStreet(c, { open: op, behind: () => k7_vicDoor(c, x, { pose: wu < 1 ? 'stand' : 'point', walk: wu < 1 ? 1 : 0, turn }) }));
    ks_tag(640, k7_TOP, 'BACK IN ITALY', ks_u(c, 'italy'), 30); return; }
  k7_cam(lerp(740, 790, c.u), lerp(430, 420, c.u), lerp(1.7, 1.85, k7_e(c.u)), () => k7_itStreet(c, { open: 1, lit: 0.6, scooter: false, behind: () => k7_vicDoor(c, 628, { pose: 'stand', eyes: 'dot' }) }));
  ks_tag(640, k7_TOP, 'A PUBLISHING BUSINESS', ks_u(c, 'publishing'), 30);
}, { push: [1, 1] });
def('italy_life:clock_cu', c => {
  const t = c.t, u = clamp(c.tc / (c.dur - 0.2)), h = lerp(7, 20, u), m = (h % 1) * 60;
  const day = [[0.55, '#e8c890'], [0.75, '#f0d0a0'], [1, '#6a5a7a']], wall = u < 0.6 ? '#e2c48e' : u < 0.85 ? '#d8a070' : '#5a4a64';
  X.fillStyle = wall; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 30; i++) { ell(rnd(i) * 1280, rnd(i + 9) * 720, 40 + rnd(i + 3) * 40, 16); X.fillStyle = 'rgba(120,80,40,.08)'; X.fill(); }
  const sx = lerp(-200, 900, u); X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = `rgba(255,220,150,${0.18 * (1 - Math.max(0, u - 0.7) / 0.3)})`; X.beginPath(); X.moveTo(sx, 0); X.lineTo(sx + 300, 0); X.lineTo(sx + 500, 720); X.lineTo(sx + 200, 720); X.closePath(); X.fill(); X.restore();
  X.save(); X.translate(10, 14); circ(640, 360, 240); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill(); X.restore();
  clock(640, 360, 240, Math.floor(h) % 12, m); circ(640, 360, 250); fs(null, 10);
  ks_tag(640, k7_TOP, 'DAY RELEASE', ks_u(c, 'day'), 32); ks_tag(640, k7_BOT, 'OUT BY DAY, BACK AT NIGHT', ks_u(c, 'spent'), 28);
  if (u > 0.85) { X.fillStyle = `rgba(20,20,50,${(u - 0.85) * 1.5})`; X.fillRect(-200, -200, W + 400, H + 400); }
}, { push: [1, 1.06], focus: [640, 360] });
// ======================================================================================================================
// DEATH {serious}: the file closes; a plain card, APRIL 2000; a small map card with Teramo. No figures.
// ======================================================================================================================
function k7_dateCard(x, y, s, rot, lines, u = 1) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 320, 180, 0.35); rr(-160, -90, 320, 180, 3); fs('#fbf8ee', 2.5); line(-140, -50, 140, -50, 2, 'rgba(200,60,60,.35)');
  lines.forEach((l, i) => { const k = clamp(u * lines.length - i); if (k > 0) bigText(0, -10 + i * 52, l.slice(0, Math.ceil(l.length * k)), i ? 30 : 44, '#1d1d22', 'center', KS_TYPE); }); X.restore();
}
function k7_mapCard(x, y, s, rot, t, u) {   // a small card cut from the Europe map, centred on central Italy, one dot: TERAMO
  if (u <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.globalAlpha = clamp(u * 2); ks_shadow(0, 0, 360, 260, 0.35);
  rr(-180, -130, 360, 260, 3); fs('#fbf8ee', 2.5); X.save(); rr(-166, -116, 332, 232, 2); X.clip(); X.scale(1.6, 1.6); X.translate(-930, -575); ks_mapEU(t, { labels: false }); X.restore();
  const P = [(952 - 930) * 1.6, (566 - 575) * 1.6]; circ(P[0], P[1], 7); fs('#1b1c26', 2); bigText(P[0] + 10, P[1] - 26, 'TERAMO', 20, '#1b1c26', 'center', 'Anton'); rr(-180, -130, 360, 260, 3); fs(null, 2.5); X.restore();
}
def('death:desk_top', c => {
  const t = c.t, cl = k7_e((t - c.start) / 1.2), card = k7_e((t - c.start - 1.0) / 0.9);
  ks_desk(t); ks_file(640, 380, 1.15, -0.02, 1 - cl, t, { tab: 'KB · 1987', inside: () => { for (let i = 0; i < 3; i++) paper(-120 + i * 110, -20, 160, 220, (i - 1) * 0.06, 8); } });
  if (card > 0) k7_dateCard(lerp(640, 660, card), lerp(-200, 520, card), 0.9, -0.04, ['APRIL 2000'], 1);
}, { push: [1, 1.03], focus: [640, 380] });
def('death:file_cu', c => {
  const t = c.t, mu = (t - c.w('teramo') + 0.3) / 0.9;
  k7_cam(lerp(640, 700, k7_e(c.u)), lerp(360, 380, k7_e(c.u)), lerp(1.25, 1.35, c.u), () => {
    ks_desk(t); ks_file(640, 380, 1.15, -0.02, 0, t, { tab: 'KB · 1987' });
    k7_dateCard(660, 520, 0.9, -0.04, ['APRIL 2000', 'AGED 45'], 0.5 + 0.5 * clamp((t - c.w('forty') + 0.2) / 0.8));
    k7_mapCard(lerp(1300, 960, k7_e(mu)), 470, 1.0, 0.05, t, mu);
  });
  X.fillStyle = `rgba(5,8,14,${0.18 * clamp(c.tc / 6)})`; X.fillRect(-200, -200, W + 400, H + 400);
}, { push: [1, 1] });
// ======================================================================================================================
// NEVER FOUND: the empty vault, the blank column, one door ajar
// ======================================================================================================================
function k7_dust(t, n = 40, cx = 640, cy = 260, rx = 420, ry = 260) { for (let i = 0; i < n; i++) { const x = cx + (rnd(i) - 0.5) * 2 * rx + Math.sin(t * 0.3 + i) * 20, y = cy + (((rnd(i + 7) * 2 * ry) - t * (6 + rnd(i) * 8)) % (2 * ry) + 2 * ry) % (2 * ry) - ry;
  circ(x, y, 1.2 + rnd(i + 3) * 1.8); fs(`rgba(255,245,220,${0.25 + 0.25 * Math.sin(t * 1.5 + i)})`, 0); } }
def('never_found:vault_wide', c => {
  const t = c.t; k7_cam(640, 340, lerp(1.0, 1.12, k7_e(c.u)), () => { ks_vault(t, { dark: 0.2 }); k7_dust(t, 50, 640, 280, 360, 220); });
  ks_tag(640, k7_TOP, 'BACK IN KNIGHTSBRIDGE', ks_u(c, 'knightsbridge'), 28); ks_tag(640, k7_BOT, 'NEVER FOUND', ks_u(c, 'never'), 32);
}, { push: [1, 1] });
def('never_found:ledger_cu', c => {
  const t = c.t; k7_cam(lerp(560, 600, c.u), 360, 1.25, () => { ks_desk(t);
    ks_ledger(640, 370, 1, { title: 'STOLEN', rightTitle: 'VALUE', rows: [['Box 1107', ''], ['Box 2209', ''], ['Box 341', ''], ['Box 880', ''], ['Box 1460', ''], ['Box 72', ''], ['Box 3015', ''], ['...', '']],
      right: () => { for (let i = 0; i < 8; i++) { const a = clamp((t - c.start - 0.3 - i * 0.12) / 0.3); if (a > 0) bigText(183, -132 + i * 34, '?', 22, `rgba(168,50,42,${0.7 * a})`, 'center', 'Anton'); } } });
    const px = 820 + Math.sin(t * 1.3) * 60, py = 330 + Math.cos(t * 0.9) * 40; ks_pencil(px, py, -0.6, 1); });
  ks_tag(640, k7_TOP, 'NEVER EVEN VALUED', ks_u(c, 'valued'), 30);
}, { push: [1, 1] });
def('never_found:box_cu', c => {
  const t = c.t, op = 0.1 + 0.04 * Math.sin(t * 0.9); ks_boxCU(t, { num: 3015, open: op, dark: 0.45 });
  ks_tag(640, k7_TOP, 'WHOSE SECRETS?', ks_u(c, 'whose'), 32);
}, { push: [1.0, 1.08], focus: [600, 360] });
// ======================================================================================================================
// HATTON: Knightsbridge 1987 -> Hatton Garden 2015 on the London map; the newspaper; the Brink's-Mat thread
// ======================================================================================================================
const K7_HG = [1150, 250], K7_HR = [190, 580];
const K7_HAT = { reader: 1049.02, handled: 1050.17, gold: 1051.51, vaults: 1052.66 };   // the draft alignment collapsed the words after "was"; read off the narration's energy
function k7_ldn(c, o = {}) {
  const t = c.t, place = ks_mapLondon(t, { only: ['Knightsbridge', 'Hyde Park', 'Mayfair', 'Belgravia'] }), K = place('Knightsbridge');
  const p1 = (t - c.sh.start - 0.3) / 0.6; mapPin(K[0], K[1], 'KNIGHTSBRIDGE · 1987', p1);
  if (o.glow1) glow(K[0], K[1] - 30, 90, 'rgba(255,214,120,A)', 0.6 * o.glow1);
  const p2 = o.p2 !== undefined ? o.p2 : (t - c.w('hatton') + 0.1) / 0.6; if (p2 > 0) { mapPin(K7_HG[0], K7_HG[1], 'HATTON GARDEN · 2015', p2); bigText(K7_HG[0], K7_HG[1] + 26, 'HATTON GARDEN', 16, 'rgba(60,45,30,.75)', 'center', 'Anton'); }
  if (o.glow2) glow(K7_HG[0], K7_HG[1] - 30, 90, 'rgba(255,214,120,A)', 0.6 * o.glow2);
  if (o.thread) { stringLine([[K7_HG[0], K7_HG[1] - 30], [640, 120], [K7_HR[0], K7_HR[1] - 30]], '#c0392b', o.thread); mapPin(K7_HR[0], K7_HR[1], "← HEATHROW · 1983", 1); glow(K7_HR[0], K7_HR[1] - 30, 90, 'rgba(255,214,120,A)', 0.6 * o.thread); }
}
def('hatton:map_london', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) { k7_cam(lerp(600, 580, c.u), 420, lerp(1.5, 1.6, c.u), () => k7_ldn(c)); ks_tag(640, k7_BOT, 'STILL A TARGET', ks_u(c, 'target'), 30); return; }
  if (n === 1) { k7_cam(580, 400, 1.3, () => k7_ldn(c, { glow1: 0.5, p2: 0 }));
    const u = clamp((t - c.w('2015') + 0.2) / 2.2), y = Math.round(lerp(1987, 2015, ease(u))); ks_screen(() => { X.save(); X.translate(640, 560); rr(-170, -70, 340, 140, 10); fs('#1b1c26', 3); rr(-156, -56, 312, 112, 6); fs('#2a2c34', 2); line(-156, 0, 156, 0, 2, 'rgba(0,0,0,.6)');
      bigText(0, 4, String(y), 92, '#f2c14e', 'center', 'Anton'); X.restore(); uiBox(470, 490, 810, 630); });
    ks_tag(640, k7_TOP, 'BOXES EMPTIED', ks_u(c, 'emptied'), 30); return; }
  if (n === 2) { const g = k7_e((t - c.start) / 0.8); k7_cam(lerp(580, 860, g), lerp(420, 310, g), lerp(1.3, 1.4, g), () => k7_ldn(c, { p2: (t - c.start - 0.8) / 0.6 })); ks_tag(640, k7_BOT, "LONDON'S JEWELLERY QUARTER", ks_u(c, 'jewellery'), 28); return; }
  if (n === 3) { k7_cam(640, 340, 1.0, () => k7_ldn(c, { glow1: 1, glow2: 1, thread: 1 })); return; }
  k7_cam(lerp(870, 862, c.u), 300, 1.4, () => k7_ldn(c, { glow1: 1, glow2: 1 }));
}, { push: [1, 1] });
function k7_news(x, y, s, rot, o = {}) {   // our own invented paper (not a real masthead), 2016; a blank grey photo box (no face)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 360, 460, 0.35);
  rr(-180, -230, 360, 460, 3); fs('#efeadb'); bigText(0, -202, 'THE LONDON LEDGER', 24, '#333', 'center', 'Anton'); line(-160, -180, 160, -180, 2); bigText(0, -168, 'LONDON · MARCH 2016', 11, '#666');
  ks_fit(0, -126, 'HATTON GARDEN', 330, 50, '#111', 'Anton'); ks_fit(0, -74, 'VAULT GANG SENTENCED', 330, 34, '#111', 'Anton');
  rr(-160, -40, 150, 120, 2); fs('#c9c2ae', 2); X.save(); X.translate(-85, 20); circ(0, 0, 42); fs('#9a927a', 2); circ(0, 0, 30); fs('#b0a890', 1.5); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; line(0, 0, Math.cos(a) * 22, Math.sin(a) * 22, 3, '#6a6450'); } X.restore();
  for (let i = 0; i < 7; i++) line(10, -36 + i * 17, 160, -36 + i * 17, 3, 'rgba(0,0,0,.3)'); for (let i = 0; i < 6; i++) line(-160, 100 + i * 18, 160, 100 + i * 18, 3, 'rgba(0,0,0,.3)');
  if (o.hi) { X.fillStyle = 'rgba(255,230,50,.55)'; X.fillRect(8, -2, 152 * clamp(o.hi), 16); }
  X.restore();
}
def('hatton:desk_top', c => {
  const t = c.t, H0 = K7_HAT; ks_desk(t);
  const nu = k7_e(c.tc / 0.6), fu = k7_e((t - H0.handled + 0.2) / 0.6);
  if (fu > 0) { ks_file(lerp(1600, 920, fu), 400, 0.72, 0.05, 0, t, { tab: 'BM · 1983', stampText: "BRINK'S-MAT, 1983" }); k7_bigBar(lerp(1700, 960, fu), 600, 1.1, t); }
  k7_news(lerp(-300, 380, nu), 380, 1.0, lerp(-0.3, -0.05, nu), { hi: (t - H0.reader) / 0.8 });
  if (t > H0.gold) stringLine([[460, 400], [640, 300], [800, 360]], '#c0392b', clamp((t - H0.gold) / 0.7));
  const v = (t - H0.vaults) / 0.6; if (v > 0) { glow(380, 380, 260, 'rgba(255,214,120,A)', 0.3 * clamp(v) * (0.8 + 0.2 * Math.sin(t * 3))); glow(920, 400, 260, 'rgba(255,214,120,A)', 0.3 * clamp(v) * (0.8 + 0.2 * Math.cos(t * 3))); }
  ks_tag(380, 96, 'BRIAN READER · CONVICTED', (t - H0.reader) / 0.35, 24);
  ks_tag(900, 96, "HE ONCE HANDLED THE BRINK'S-MAT GOLD", (t - H0.handled - 0.3) / 0.35, 22);
  ks_tag(640, k7_BOT, 'VAULTS FULL OF SECRETS', v / 0.6, 30);
}, { push: [1, 1.05], focus: [640, 380] });
// ======================================================================================================================
// DOOR AGAIN: the opening frame; the shoppers; the notice; the dark glass with the vault behind it
// ======================================================================================================================
function k7_lanesAcross(tTaxi) { const span = 5200, sp = 320, off = ((1040 - tTaxi * sp) % span + span) % span;
  return [{ y: 540, f: 1, s: 0.46, sp: 280, cars: [['car', 1500, '#5a6a7a'], ['bus', 2800]] }, { y: 606, f: -1, s: 0.56, sp, cars: [['taxi', off], ['bus', off + 2400]] }]; }
def('door_again:street_wide', c => {
  if (ks_has(c, 'shoppers')) {
    const e = k7_e((c.t - c.start) / 3.4); k7_cam(lerp(640, 600, e), 360, lerp(1.0, 1.12, e), () => ks_street(c.t, { view: 'across', notice: 1, shoppersBack: 6, lanes: k7_lanesAcross(c.w('taxi') + 0.3) }));
    ks_tag(1000, k7_TOP, "SHOPPERS AT HARRODS' WINDOWS", ks_u(c, 'shoppers'), 24); return; }
  ks_street(c.t, { notice: 1, couple: 120 + (c.t - c.sh.start) * 42, traffic: 1 });
  ks_tag(220, 70, 'SUNDAY, 12 JULY 1987', ks_u(c, 'sunday'), 26); ks_tag(220, 130, 'KNIGHTSBRIDGE, LONDON', ks_u(c, 'july'), 24);
}, { push: c => ks_has(c, 'shoppers') ? [1, 1] : [1.0, 1.22], focus: [640, 430] });
def('door_again:sign_insert', c => {
  k7_noticeShot(c, { curl: clamp(c.tc / 1.2), hi: 0 });
  ks_tag(640, k7_BOT, 'NOBODY LOOKS TWICE', ks_u(c, 'nobody'), 30);
}, { push: [1.0, 1.1], focus: [700, 300] });
function k7_darkGlass(c) {   // close on the door from outside: the brass handle; through the glass, deep in the dark, the vault and the swinging hammers
  const t = c.t; X.fillStyle = '#1f3a48'; X.fillRect(-200, -200, W + 400, H + 400); rr(150, -60, 980, 840, 6); fs('#c9a24a', 6);
  X.save(); rr(190, -30, 900, 790, 2); X.clip(); X.fillStyle = '#05080c'; X.fillRect(190, -30, 900, 790);
  X.save(); X.translate(640, 380); X.scale(0.62, 0.62); X.translate(-640, -360);
  ks_vault(t, { smashed: 0.45, dark: 0.75, behind: () => {
    const G = [{ xw: -360, z: 1.6, side: -1, ph: 0.0 }, { xw: 330, z: 1.9, side: 1, ph: 0.5 }];
    for (const g of G) { const p = ks_vaultAt(g.xw, g.z); ks_gang({ x: p.x, y: p.y, s: p.s, tool: 'hammer', swing: ks_swing(t, g.ph, 1.0), side: g.side, t: t + g.ph * 3 }); }
    const ow = clamp((t - c.w('owner')) / 0.6), p = ks_vaultAt(lerp(40, 60, ow), 2.3); if (ow > 0) { X.save(); X.globalAlpha = ow; ks_back({ x: p.x, y: p.y, s: p.s, t, col: '#f3f1ea', hairCol: '#17110d', skin: '#c48a5e', tool: 'bag', glove: false }); X.restore(); } } });
  X.restore(); X.fillStyle = 'rgba(8,14,22,.25)'; X.fillRect(190, -30, 900, 790); for (const [tx, ty, ph] of [[520, 420, 0], [760, 400, 2]]) glow(tx + Math.sin(t * 1.3 + ph) * 30, ty, 150, 'rgba(255,230,170,A)', 0.22);
  for (const g of [{ xw: -360, z: 1.6, ph: 0 }, { xw: 330, z: 1.9, ph: 0.5 }]) { const since = ((t + g.ph) % 1.0 + 1.0) % 1.0; if (since < 0.1) { const p = ks_vaultAt(g.xw, g.z); glow(640 + (p.x - 640) * 0.62, 380 + (p.y - 360 - 130 * p.s) * 0.62, 60, 'rgba(255,240,170,A)', 0.8 * (1 - since / 0.1)); } }
  X.restore();
  k7_glassOver(190, -30, 900, 790, t, 0.6);
  rr(1000, 250, 34, 230, 10); fs('#c9a24a', 3); X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,220,.3)'; X.fillRect(1006, 260, 8, 210); X.restore();
}
def('door_again:door_cu', c => {
  k7_darkGlass(c);
  ks_tag(640, k7_TOP, 'BEHIND THE NOTICE', ks_u(c, 'behind'), 28); ks_tag(640, k7_BOT, 'THE OWNER, HELPING', ks_u(c, 'owner'), 30);
}, { push: [1.0, 1.12], focus: [640, 380] });
// ======================================================================================================================
// ANSWER: the opening frame; the recipe flashes back to the opening images; the star falls; the key turns; the door swings shut
// ======================================================================================================================
function k7_step(c, n, text) { ks_tag(640, k7_BOT, n + '. ' + text, (c.tc - 0.12) / 0.3, 30); }
def('answer:street_wide', c => {
  ks_street(c.t, { notice: 1, couple: 1, traffic: 1 });
  ks_tag(640, k7_TOP, 'HOW DO YOU ROB A LONDON VAULT...', ks_u(c, 'how'), 28); ks_tag(640, k7_BOT, '...WITHOUT BREAKING IN?', ks_u(c, 'without'), 30);
}, { push: [1.0, 1.15], focus: [640, 430] });
def('answer:cutaway_cu', c => {
  k7_replay('usual_way:cutaway_cu', 104.6, c, () => { ks_desk(c.t); bigText(640, 360, 'TUNNEL', 80, '#f4efe2', 'center', 'Anton'); }); k7_flash(c);
  const u = clamp((c.tc - 0.2) / 0.35); ks_screen(() => { if (u > 0) { line(330, 150, lerp(330, 950, u), lerp(150, 570, u), 18, 'rgba(192,57,43,.9)'); } const u2 = clamp((c.tc - 0.45) / 0.35); if (u2 > 0) line(950, 150, lerp(950, 330, u2), lerp(150, 570, u2), 18, 'rgba(192,57,43,.9)'); });
  ks_tag(640, k7_BOT, 'FORGET THE TUNNEL', ks_u(c, 'forget'), 32);
}, { push: [1, 1] });
def('answer:door_in', c => {
  const n = ks_n(c);
  if (n === 0) { k7_replay('hook:door_in', 38.17, c, () => ks_doorIn(c.t, { open: 0.7, notice: 1 }), 1.05); k7_flash(c); k7_step(c, 1, 'BECOME A CUSTOMER'); return; }
  const sh = 1 - k7_e((c.t - c.start) / 1.6); X.save(); ks_cam(640, 380, lerp(1.0, 1.08, c.u)); ks_doorIn(c.t, { open: 0.55 * sh, notice: 1, lockGlow: sh < 0.05 ? 1 : 0 }); X.restore();
  X.fillStyle = 'rgba(4,8,14,.25)'; X.fillRect(-200, -200, W + 400, H + 400);
  ks_tag(640, k7_TOP, "WHO'S ON THE INSIDE?", ks_u(c, 'who'), 34);
}, { push: [1, 1] });
def('answer:office_mid', c => {
  k7_replay('teaser:office_mid', 72.83, c, () => ks_office(c.t, { bills: 1 })); k7_flash(c);
  k7_step(c, 2, 'FIND AN OWNER WHO NEEDS MONEY');
}, { push: [1, 1] });
def('answer:sign_insert', c => {
  const u = clamp(c.tc / 0.6), hi = clamp(ks_u(c, 'improving', 1.0)); k7_flash(c);
  X.save(); X.translate(0, 0); k7_noticeShot(c, { hi }); X.restore();
  for (const [k, tx, ty] of [[0, -130, -196], [1, 130, -196]]) { const p = (c.tc - 0.05 - k * 0.55) / 0.6; if (p <= 0 || p >= 1) continue; const d = p < 0.3 ? 1 - p / 0.3 : p > 0.75 ? (p - 0.75) / 0.25 : 0, pr = p > 0.3 && p < 0.75 ? Math.sin((p - 0.3) * 40) * 3 : 0;
    ks_hand(640 + tx * 1.42 + (k ? 14 : -14), 365 + ty * 1.42 - 6 - ease(d) * 200 + pr, Math.PI + (k ? -0.45 : 0.45), 0.75, '#2a2e3a', '#2a2e3a', SKIN); }
  k7_step(c, 3, 'TAPE UP A POLITE SIGN');
  ks_tag(640, k7_TOP, 'AND THEN, IDEALLY...', ks_u(c, 'ideally'), 28);
}, { push: [1.0, 1.08], focus: [640, 330] });
def('answer:box_cu', c => {
  const n = ks_n(c), t = c.t;
  if (n === 0) { k7_flash(c); ks_boxCU(t, { num: 2209, print: 0.6 + 0.4 * Math.sin(t * 5) }); k7_step(c, 4, 'REMEMBER YOUR GLOVES'); return; }
  const tr = k7_e((t - c.w('rent')) / 0.7) * Math.PI / 2;
  ks_boxCU(t, { num: 1107, keys: [1, 0], turn: [tr, 0] });
  ks_hand(510 + Math.sin(tr) * 40 + 30, 420 - Math.cos(tr) * 40 + 40, -0.6 + tr * 0.25, 0.6, '#3a4a6a', '#e8e2d3', SKIN);
  ks_tag(640, k7_TOP, 'IF YOU RENT A BOX...', ks_u(c, 'rent'), 30); ks_tag(640, k7_BOT, 'A QUESTION WORTH ASKING', ks_u(c, 'question'), 28);
}, { push: [1.0, 1.06], focus: [520, 400] });
def('answer:ad_cu', c => {
  k7_replay('latif_open:ad_cu', 127.4, c, () => { X.fillStyle = '#1f3a48'; X.fillRect(-200, -200, W + 400, H + 400); ks_ad(640, 360, 1.75, c.t); }); k7_flash(c);
}, { push: [1, 1] });
function k7_latifPhoto(x, y, s, rot, t, star) {   // the polaroid of Latif with its gold star sticker; star = [dx, dy, rot, alpha] once it comes off
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 220, 270, 0.35);
  photo(0, 0, 220, 270, (cx, cy) => { X.fillStyle = '#9fb0a8'; X.fillRect(-110, -140, 220, 280); ks_latif({ x: 0, y: cy + 40, s: 0.7, t, eyes: 'dot', mouth: star ? '' : 'smile' }); }, 0, 'LATIF');
  X.save(); X.translate(78 + (star ? star[0] : 0), -106 + (star ? star[1] : 0)); X.rotate(0.2 + (star ? star[2] : 0)); k7_star(0, 0, 34); X.restore();
  X.restore();
}
def('answer:latif_cu', c => {
  const t = c.t, f = clamp((t - c.w('only')) / 0.9), fy = f * f * 420, fx = f * 70, fr = f * 2.4;
  ks_desk(t); k7_cam(640, 380, lerp(1.35, 1.45, c.u), () => { k7_latifPhoto(620, 360, 1.3, 0.05, t, f > 0 ? [fx + Math.sin(f * 12) * 8 * (1 - f), fy, fr] : null); });
  ks_tag(640, k7_TOP, 'IT TURNS OUT...', ks_u(c, 'turns'), 28); ks_tag(640, k7_BOT, 'ONLY AS SECURE AS ITS OWNER', ks_u(c, 'only'), 28);
}, { push: [1, 1] });
// ======================================================================================================================
// ENDCARD: the closed Knightsbridge file slides away; a fresh file with a blank label slides in
// ======================================================================================================================
def('endcard:desk_top', c => {
  const t = c.t, out = k7_e(c.tc / 0.8), inn = k7_e((c.tc - 0.4) / 0.9);
  ks_desk(t);
  if (out < 1) ks_file(lerp(640, -500, out), 380, 0.9, -0.03 - out * 0.2, 0, t, { tab: 'KB · 1987' });
  ks_file(lerp(1700, 640, inn), 330, 0.9, lerp(0.25, -0.02, inn), 0, t, { tab: '', stamp: false });
  if (inn >= 1) { X.save(); X.translate(640 - 280 * 0.9 + 22, 330 - 230 * 0.9 + 14); rr(0, 0, 160, 18, 3); X.setLineDash([6, 6]); X.lineWidth = 2; X.strokeStyle = 'rgba(60,40,10,.45)'; X.stroke(); X.restore(); }
  ks_tag(640, 590, "THAT'S THE KNIGHTSBRIDGE ROBBERY", ks_u(c, 'knightsbridge'), 28); ks_tag(640, 662, 'MORE HEISTS ARE ON THE WAY', ks_u(c, 'more'), 30);
}, { push: [1, 1.04], focus: [640, 330] });
