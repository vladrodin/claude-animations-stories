// a4_desk: the episode's DESK inserts (top-down green desk under a lamp) + the desk maps, and the short cuts to other places
// inside those shots. Prefix dk_. Recurring props (keep them identical everywhere):
//   dk_bar (the stamped bar, Nº 4917), dk_recipe (HOW TO SELL STOLEN GOLD + ticks), dk_burton (Swiss card, £2.7m),
//   dk_property (CYCLOPS WHARF, bought £2.7m / SOLD £4,250,000), dk_ledger (RECOVERED vs NEVER FOUND, a range), dk_outline (£26m).
// ---------- timing + camera ----------
const dk_CUTS = {};
function dk_n(c) {   // index of this cut inside its shot (0-based)
  const k = c.shot; if (!dk_CUTS[k]) dk_CUTS[k] = CUTS.cuts.filter(x => x.shot === k).map(x => x.t);
  const a = dk_CUTS[k]; let i = 0; while (i + 1 < a.length && a[i + 1] <= c.start + 1e-3) i++; return i;
}
const dk_u = (c, word, d = 0.35, from) => c.since(word, from) / d;          // 0..1+ ramp from a narration word
const dk_cu = (c, d = 0.35, off = 0) => (c.tc - off) / d;                      // ramp from the start of this cut
function dk_cam(cx, cy, z) { X.translate(640, 360); X.scale(z, z); X.translate(-cx, -cy); }
function dk_glide(c, a, b, k = 1) { const u = ease(clamp(c.u * k)); dk_cam(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)); }
function dk_screen(f) { X.save(); X.setTransform(R, 0, 0, R, 0, 0); f(); X.restore(); }  // draw tags in screen space (ignores cameras)
function dk_tag(x, y, text, u, size = 28) { dk_screen(() => tag(x, y, text, u, size)); }
function dk_fit(x, y, text, maxW, size, col, font = 'Hand') { X.font = `bold ${size}px ${font}`; const w = X.measureText(text).width; bigText(x, y, text, w > maxW ? size * maxW / w : size, col, 'center', font); }
// ---------- the desk ----------
function dk_desk(t, lamp = true) {
  deskTop('#2f5a45', t, lamp);
  for (let i = 0; i < 16; i++) {   // dust drifting in the lamp light
    const y = 660 - ((t * 14 + rnd(i + 5) * 600) % 600), x = 160 + rnd(i) * 960 + Math.sin(t * 0.4 + i) * 30;
    circ(x, y, 1.5 + rnd(i + 2) * 2); fs(`rgba(255,235,190,${0.3 * Math.sin(Math.PI * (660 - y) / 600)})`, 0);
  }
}
function dk_shadow(x, y, w, h, a = 0.3) { X.save(); X.fillStyle = `rgba(0,0,0,${a})`; rr(x - w / 2 + 10, y - h / 2 + 12, w, h, 10); X.fill(); X.restore(); }
// ---------- recurring props ----------
function dk_bar(x, y, s = 1, o = {}) {   // the stamped bar, front-on: maker's mark, FINE GOLD 999.9, serial Nº 4917
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); X.scale(s * (o.sx || 1), s);
  const hot = o.hot || 0;
  if (hot > 0) glow(0, 0, 150, 'rgba(255,110,30,A)', 0.7 * hot);
  poly([[-90, 26], [90, 26], [74, -18], [-74, -18]]); fs(`rgb(${242},${Math.round(lerp(182, 110, hot))},${Math.round(lerp(50, 25, hot))})`);
  poly([[-74, -18], [74, -18], [62, -32], [-62, -32]]); fs(`rgb(255,${Math.round(lerp(211, 150, hot))},${Math.round(lerp(92, 40, hot))})`, 2.5);
  const ink = '#7a5a10';
  circ(-50, 4, 13); fs(null, 2); poly([[-50, -5], [-42, 9], [-58, 9]]); X.lineWidth = 2; X.strokeStyle = ink; X.stroke();
  bigText(0, -6, 'FINE GOLD', 8, ink); bigText(0, 9, '999.9', 13, ink);
  rr(28, -6, 44, 20, 3); X.lineWidth = 1.5; X.strokeStyle = ink; X.stroke(); bigText(50, 4, 'Nº 4917', 9, ink);
  X.save(); poly([[-90, 26], [90, 26], [74, -18], [62, -32], [-62, -32], [-74, -18]]); X.clip(); X.globalCompositeOperation = 'lighter'; const sh = ((o.t || 0) * 0.35) % 1.6 - 0.3;   // a glint that slides across
  X.beginPath(); X.moveTo(lerp(-90, 90, sh) - 8, 26); X.lineTo(lerp(-90, 90, sh) + 4, 26); X.lineTo(lerp(-90, 90, sh) + 22, -32); X.lineTo(lerp(-90, 90, sh) + 10, -32); X.closePath(); X.fillStyle = 'rgba(255,250,220,.25)'; X.fill(); X.restore();
  if (hot > 0.2) for (let i = 0; i < 4; i++) { const u = ((o.t || 0) * 0.8 + i / 4) % 1; X.save(); X.globalAlpha = (1 - u) * hot * 0.6; X.lineWidth = 2; X.strokeStyle = '#ffb060'; X.beginPath(); for (let k = 0; k < 10; k++) { const yy = -40 - u * 60 - k * 4, xx = -45 + i * 30 + Math.sin(k * 0.8 + (o.t || 0) * 6) * 4; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); X.restore(); }
  X.restore();
}
function dk_tick(x, y, u, sz = 1, col = '#2f8f4e') { if (u <= 0) return; X.save(); X.translate(x, y); X.scale(sz, sz); X.lineWidth = 6; X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = col; X.beginPath();
  const a = clamp(u * 2), b = clamp(u * 2 - 1); X.moveTo(-12, 0); X.lineTo(lerp(-12, -3, a), lerp(0, 11, a)); if (b > 0) X.lineTo(lerp(-3, 18, b), lerp(11, -18, b)); X.stroke(); X.restore(); }
function dk_recipe(x, y, s = 1, rot = 0, o = {}) {   // o: lines (0..1 the 3 steps write on), ticks [4], step4 (0..1), bonus (0..1)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  dk_shadow(0, 0, 380, 300); rr(-190, -150, 380, 300, 8); fs('#f4efe2');
  for (let i = 0; i < 6; i++) line(-170, -66 + i * 40, 170, -66 + i * 40, 1.5, 'rgba(70,120,180,.25)'); line(-140, -140, -140, 140, 1.5, 'rgba(200,60,60,.35)');
  dk_fit(0, -118, 'HOW TO SELL STOLEN GOLD', 340, 27, '#a8322a'); line(-160, -96, 160, -96, 2.5, '#a8322a');
  const steps = ['1. MELT', '2. SELL', '3. BANK', '4. HIDE IT'], tk = o.ticks || [];
  steps.forEach((st, i) => {
    const a = i < 3 ? (o.lines ?? 1) : (o.step4 || 0); if (a <= 0) return; const yy = -66 + i * 40 + 20;
    rr(-128, yy - 13, 26, 26, 4); fs('#fff', 2.5); const n = Math.ceil(st.length * clamp(a));
    bigText(-88, yy + 1, st.slice(0, n), 28, '#2a2a33', 'left');
    dk_tick(-114, yy - 2, tk[i] || 0, 1.1);
  });
  if (o.bonus > 0) { const st = '+ BONUS: THE VAT', n = Math.ceil(st.length * clamp(o.bonus)); bigText(-128, 125, st.slice(0, n), 22, '#a8322a', 'left'); }
  X.restore();
}
function dk_burton(x, y, s = 1, rot = 0, typed = 6, t = 0, blank = 0) {   // the Swiss account card (same look as hook:desk_card)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); dk_shadow(0, 0, 600, 360);
  rr(-300, -180, 600, 360, 18); fs('#e9edf2'); rr(-300, -180, 600, 70, 18); fs('#c0392b');
  if (!blank) {
    bigText(0, -145, 'SWISS BANK  ·  ZÜRICH', 26, '#fff'); const name = 'BURTON', n = Math.floor(clamp(typed / 6) * 6);
    bigText(0, 10, name.slice(0, n) + (n < 6 && Math.sin(t * 8) > 0 ? '|' : ''), 90, '#222', 'center', 'Anton'); bigText(0, 100, 'ACCOUNT CODE NAME', 22, '#666');
    X.save(); X.translate(205, 120); X.rotate(-0.12); rr(-70, -26, 140, 52, 8); fs('#7fae6e', 2.5); bigText(0, 1, '£2.7m', 30, '#173d14'); X.restore();
  }
  X.restore();
}
function dk_property(x, y, s = 1, rot = 0, flip = 0, t = 0) {   // CYCLOPS WHARF card; flip 0 = BOUGHT side, 1 = SOLD side
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); dk_shadow(0, 0, 440 * Math.abs(Math.cos(Math.PI * flip)), 290);
  X.scale(Math.max(0.02, Math.abs(Math.cos(Math.PI * flip))), 1);
  rr(-220, -145, 440, 290, 12); fs('#f4efe2'); rr(-220, -145, 440, 56, 12); fs('#2c4f73');
  bigText(0, -116, 'PROPERTY · DOCKLANDS', 22, '#fff');
  if (flip < 0.5) {
    bigText(0, -58, 'CYCLOPS WHARF', 44, '#222', 'center', 'Anton');
    // a little drawing: river, wharf, a crane
    rr(-180, -20, 160, 100, 4); fs('#cfe0e8', 2); X.fillStyle = '#6f93a6'; X.fillRect(-178, 50, 156, 28); rr(-170, 20, 90, 30, 2); fs('#a9a39a', 2);
    line(-60, 50, -60, -8, 3); line(-90, -6, -30, -6, 3); line(-50, -6, -50, 20, 2);
    bigText(80, 0, 'BOUGHT', 24, '#555'); bigText(80, 40, '£2.7m', 46, '#222', 'center', 'Anton'); bigText(80, 82, 'JAN 1986', 20, '#777');
  } else {
    bigText(0, -50, 'CYCLOPS WHARF', 30, '#555', 'center', 'Anton');
    bigText(0, 22, 'SOLD', 70, '#c0392b', 'center', 'Anton'); bigText(0, 96, '£4,250,000', 46, '#222', 'center', 'Anton');
  }
  X.restore();
}
function dk_outline(x, y, s = 0.8, grey = 0, t = 0, label = true) {   // dotted outline of the missing £26m stack (21 bars)
  X.save(); X.setLineDash([9, 7]); X.lineDashOffset = -t * 12; let k = 0;
  for (let row = 0; k < 21; row++) { const per = 6 - row; for (let i = 0; i < per; i++, k++) {
    const bx = x + (i - (per - 1) / 2) * 108 * s, by = y - 14 * s - row * 34 * s, g = grey > 0 && bx > x + 5 ? grey : 0;
    X.save(); X.translate(bx, by); X.scale(s, s); poly([[-60, 18], [60, 18], [46, -14], [-46, -14]]);
    if (g) { X.fillStyle = `rgba(15,20,18,${0.45 * g})`; X.fill(); }
    X.lineWidth = 3 / s; X.strokeStyle = g ? `rgba(160,160,160,${0.9})` : 'rgba(242,193,78,.9)'; X.stroke(); X.restore(); } }
  X.restore(); if (label) bigText(x, y + 34 * s / 0.8, 'THE £26m', 30 * s / 0.8, '#f2c14e');
}
function dk_bank(x, y, s = 1, label = 'JMB', rot = 0, door = 0) {   // a tiny model bank (pivot = bottom centre)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  ell(0, 4, 130, 16); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-110, -150, 220, 150, 4); fs('#d9d2c0'); poly([[-125, -150], [0, -215], [125, -150]]); fs('#c9c0aa');
  for (let i = 0; i < 4; i++) { rr(-90 + i * 50, -130, 22, 110, 2); fs('#efeadb', 2); } rr(-24, -60, 48, 60, 3); fs(door ? '#16120e' : '#7a5a3a', 2.5);
  if (door) { X.save(); X.translate(-24, -60); X.scale(1 - door * 0.8, 1); rr(0, 0, 48, 60, 3); fs('#7a5a3a', 2.5); X.restore(); }
  bigText(0, -170, label, 26, '#333', 'center', 'Anton'); X.restore();
}
function dk_pile(x, y, s = 1, n = 6, t = 0) { for (let i = 0; i < n; i++) cash(x + ((i * 53) % 3 - 1) * 70 * s, y - Math.floor(i / 3) * 22 * s + (i % 3) * 16 * s, s, (rnd(i) - 0.5) * 0.3); }
function dk_hand(x, y, ang, s = 1, sleeve = '#2c3f63', cuff = null, skin = SKIN) {   // a mitten hand coming in from off the desk
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(ang); rr(-26, 30, 52, 400, 18); fs(sleeve);
  if (cuff) { rr(-30, 26, 60, 26, 8); fs(cuff, 2.5); } circ(0, 0, 36); fs(skin, 3); ell(-30, 6, 13, 20, 0.4); fs(skin, 3); X.restore();
}
function dk_mag(x, y, r = 110, ang = 0.8) { // magnifying glass: lens at x,y
  X.save(); X.translate(x, y); X.rotate(ang); rr(r - 6, -14, r * 1.3, 28, 12); fs('#3a2618'); X.restore();
  circ(x, y, r); X.fillStyle = 'rgba(220,240,255,.12)'; X.fill(); X.lineWidth = 14; X.strokeStyle = '#2b2b30'; X.stroke(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.arc(x, y, r * 0.8, 3.6, 4.4); X.lineWidth = 8; X.strokeStyle = 'rgba(255,255,255,.18)'; X.stroke(); X.restore();
}
function dk_lensed(x, y, r, z, scene) { X.save(); circ(x, y, r); X.clip(); X.translate(x, y); X.scale(z, z); X.translate(-x, -y); scene(); X.restore(); }
function dk_news(x, y, s, rot, head1, head2 = '', sub = '') {   // our own invented newspaper (no real mastheads)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); dk_shadow(0, 0, 340, 440, 0.35);
  rr(-170, -220, 340, 440, 3); fs('#efeadb'); bigText(0, -192, 'THE EVENING HERALD', 18, '#444'); line(-150, -172, 150, -172, 2);
  dk_fit(0, -128, head1, 310, 56, '#111', 'Anton'); if (head2) dk_fit(0, -70, head2, 310, 56, '#111', 'Anton');
  const y0 = head2 ? -30 : -76; if (sub) dk_fit(0, y0, sub, 300, 20, '#333');
  rr(-150, y0 + 20, 140, 110, 2); fs('#c9c2ae', 2); for (let i = 0; i < 7; i++) line(10, y0 + 24 + i * 16, 150, y0 + 24 + i * 16, 3, 'rgba(0,0,0,.3)');
  for (let i = 0; i < 5; i++) line(-150, y0 + 150 + i * 18, 150, y0 + 150 + i * 18, 3, 'rgba(0,0,0,.3)'); X.restore();
}
function dk_fig(o) {   // a little paper cut-out person standing on the desk (card stand + shadow)
  const s = o.s || 0.5; shadowAt(o.x, o.y + 2, 90 * s / 0.5, 0.35); person(Object.assign({ walk: 0 }, o, { s }));
  rr(o.x - 26 * s / 0.5, o.y - 2, 52 * s / 0.5, 8, 3); fs('#f4efe2', 2);
}
function dk_net(x, y, w, h, u, t = 0) { if (u <= 0) return; const dy = (1 - ease(u)) * -700, sag = Math.sin(t * 2) * 3;
  X.save(); X.translate(0, dy); X.lineWidth = 3; X.strokeStyle = 'rgba(30,25,20,.85)';
  for (let i = 0; i <= 14; i++) { X.beginPath(); X.moveTo(x + i * w / 14, y); X.quadraticCurveTo(x + i * w / 14 + sag, y + h / 2, x + i * w / 14, y + h); X.stroke(); }
  for (let j = 0; j <= 9; j++) { X.beginPath(); X.moveTo(x, y + j * h / 9); X.quadraticCurveTo(x + w / 2, y + j * h / 9 + 6 + sag, x + w, y + j * h / 9); X.stroke(); }
  rr(x, y, w, h, 6); X.lineWidth = 7; X.strokeStyle = '#7a5a3a'; X.stroke(); X.restore(); }
function dk_act(x, y, s = 1, rot = 0) {   // a printed Act with a red ribbon
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); dk_shadow(0, 0, 300, 400);
  rr(-150, -200, 300, 400, 4); fs('#f6f1e1'); circ(0, -140, 30); fs('#d8c99a', 2.5); circ(0, -140, 18); fs(null, 2);
  bigText(0, -80, 'CRIMINAL', 34, '#222', 'center', 'Anton'); bigText(0, -40, 'JUSTICE ACT', 34, '#222', 'center', 'Anton'); bigText(0, 6, '1988', 40, '#a8322a', 'center', 'Anton');
  for (let i = 0; i < 5; i++) line(-110, 50 + i * 22, 110 - (i % 2) * 30, 50 + i * 22, 3, 'rgba(0,0,0,.25)');
  X.save(); rr(-150, -200, 300, 400, 4); X.clip(); X.translate(70, 170); X.rotate(0.6); X.fillStyle = '#b8202a'; X.fillRect(-200, -12, 400, 24); X.restore(); circ(70, 170, 26); fs('#b8202a', 2.5); X.restore();
}
function dk_ledger(x, y, s = 1, o = {}) {   // open accounts ledger: RECOVERED | NEVER FOUND (a range, estimates vary)
  X.save(); X.translate(x, y); X.scale(s, s); const open = o.open ?? 1;
  dk_shadow(0, 0, 760, 460);
  if (open < 1) { X.save(); X.scale(lerp(0.5, 1, ease(open)), 1); X.translate(open < 0.5 ? 190 : 0, 0); }
  rr(-380, -230, 760, 460, 10); fs('#5a2e22'); rr(-366, -218, 366, 436, 4); fs('#f2ecd8', 2.5); rr(0, -218, 366, 436, 4); fs('#f2ecd8', 2.5); line(0, -218, 0, 218, 4, 'rgba(0,0,0,.4)');
  for (let i = 0; i < 11; i++) { line(-350, -150 + i * 34, -16, -150 + i * 34, 1.5, 'rgba(60,110,160,.3)'); line(16, -150 + i * 34, 350, -150 + i * 34, 1.5, 'rgba(60,110,160,.3)'); }
  line(-80, -200, -80, 210, 1.5, 'rgba(200,60,60,.35)'); line(280, -200, 280, 210, 1.5, 'rgba(200,60,60,.35)');
  bigText(-183, -186, 'RECOVERED', 32, '#2f6b3a', 'center', 'Anton'); bigText(183, -186, 'NEVER FOUND', 32, '#a8322a', 'center', 'Anton');
  const rec = o.rec ?? 1;   // left page: entries clawed back through the courts, each with a tick (no invented totals)
  const items = ['COURT ORDER', 'FROZEN ACCOUNT', 'PROPERTY SOLD', 'COURT ORDER', 'SETTLEMENT'];
  items.forEach((it, i) => { const a = clamp(rec * 5 - i); if (a <= 0) return; bigText(-340, -132 + i * 34, it.slice(0, Math.ceil(it.length * a)), 20, '#333', 'left'); dk_tick(-48, -134 + i * 34, a, 0.7); });
  if (rec > 0.9) bigText(-183, 92, 'via the courts', 24, '#2f6b3a');
  if (open >= 1 && o.nf !== undefined) o.nf();
  if (open < 1) X.restore();
  X.restore();
}
function dk_receipt(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); dk_shadow(0, 0, 150, 240, 0.25);
  X.beginPath(); X.moveTo(-75, -120); X.lineTo(75, -120); for (let i = 0; i <= 10; i++) X.lineTo(75 - i * 15, 120 + (i % 2) * 8); X.closePath(); fs('#fbfaf5', 2.5);
  bigText(0, -94, 'RECEIPT', 22, '#555', 'center', 'Anton'); line(-55, -72, 55, -72, 2, 'rgba(0,0,0,.3)'); line(-55, 70, 55, 70, 2, 'rgba(0,0,0,.3)'); bigText(-50, 92, 'TOTAL', 14, '#777', 'left'); X.restore(); }
function dk_pencil(x, y, ang = -0.6, s = 1) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); poly([[0, 0], [22, -9], [22, 9]]); fs('#f0d9a8', 2.5); poly([[0, 0], [8, -3], [8, 3]]); fs('#333', 0); rr(22, -9, 200, 18, 2); fs('#f2c14e', 2.5); rr(222, -9, 26, 18, 3); fs('#e88a8a', 2.5); X.restore(); }
function dk_page(t, title, lines, hi, hiU) {   // CloseUp: a typed page on the desk, one line highlighted
  dk_desk(t); X.save(); X.translate(640, 380); X.rotate(-0.03); dk_shadow(0, 0, 820, 660); rr(-410, -330, 820, 660, 4); fs('#fbf8ee');
  bigText(0, -270, title, 30, '#222', 'center', 'Anton'); line(-340, -240, 340, -240, 2, 'rgba(0,0,0,.3)');
  lines.forEach((l, i) => { const yy = -190 + i * 52;
    if (i === hi && hiU > 0) { X.font = 'bold 28px Hand'; const w = X.measureText(l).width; X.fillStyle = 'rgba(255,235,60,.75)'; X.fillRect(-350, yy - 20, (w + 20) * clamp(hiU), 40); }
    if (l) bigText(-340, yy, l, 28, '#333', 'left'); else line(-340, yy, 300 - (i % 3) * 60, yy, 4, 'rgba(0,0,0,.18)'); });
  X.restore();
}
function dk_washer(x, y, s, t, o = {}) {   // toy washing machine, front-on. o: dial 0 PLACE 1 LAYER 2 BLEND IN, spin, door, clean
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, 6, 190, 20); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  rr(-170, -380, 340, 380, 18); fs('#e8ecef'); rr(-170, -380, 340, 80, 18); fs('#d5dbe0'); line(-170, -300, 170, -300, 3);
  const labels = ['PLACE', 'LAYER', 'BLEND IN'], d = o.dial || 0; rr(-150, -365, 170, 50, 8); fs('#1d2a22', 2.5);
  bigText(-65, -340, labels[Math.round(d)] || '', 26, '#7dff9a', 'center', 'Anton');
  X.save(); X.translate(100, -340); X.rotate(-0.9 + d * 0.9); circ(0, 0, 28); fs('#b9c1c9'); line(0, 0, 0, -22, 5); X.restore();
  circ(0, -150, 120); fs('#9aa4ae'); circ(0, -150, 98); fs('#24323f', 3);
  X.save(); circ(0, -150, 96); X.clip(); const sp = o.spin || 0;
  if (o.inside) o.inside(sp); X.restore();
  X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.arc(0, -150, 80, 3.5, 4.3); X.lineWidth = 10; X.strokeStyle = 'rgba(255,255,255,.2)'; X.stroke(); X.restore();
  if (o.door > 0) { X.save(); X.translate(-120, -150); X.scale(1 - 0.85 * ease(o.door), 1); circ(120, 0, 120); fs('rgba(180,195,210,.55)', 4); X.restore(); }
  X.restore();
}
function dk_note(x, y, s, rot, dirty = 0, ironed = 0) {   // a banknote bundle (dirty: brown smudges; ironed: crisp + sparkle)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); for (let i = 0; i < 3; i++) { rr(-60, -16 - i * 6, 120, 36, 3); fs(dirty ? '#8a9a5e' : '#7fae6e', 2); }
  rr(-14, -34, 28, 36, 2); fs('#e8e2d3', 2); bigText(0, -16, '£', 20, '#2d5a27');
  if (dirty) for (let i = 0; i < 5; i++) { ell(-44 + i * 22, -14 + (i % 2) * 14, 10, 6, i); X.fillStyle = 'rgba(80,50,20,.55)'; X.fill(); }
  X.restore();
}
function dk_sparkle(x, y, r, t, n = 6, a = 1) { for (let i = 0; i < n; i++) { const p = (t * 0.9 + i / n) % 1, an = i * 2.4; X.save(); X.translate(x + Math.cos(an) * r * p, y + Math.sin(an) * r * p * 0.6); X.rotate(t * 2 + i); X.globalAlpha = a * Math.sin(Math.PI * p); X.fillStyle = '#fff3b8'; X.fillRect(-1.5, -9, 3, 18); X.fillRect(-9, -1.5, 18, 3); X.restore(); } }
function dk_suitcase(x, y, s, open, t, fill = 0, tagU = 0) {   // tiny suitcase on the desk, front-on; lid hinges up
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, 4, 110, 14); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-100, -110, 200, 110, 12); fs('#6b4a2e'); line(-100, -60, 100, -60, 3);
  if (fill > 0) for (let i = 0; i < Math.ceil(fill * 4); i++) cash(-50 + (i % 2) * 100, -112 - Math.floor(i / 2) * 14, 0.65);
  const a = open * 1.9; X.save(); X.translate(0, -110); X.scale(1, Math.cos(a)); rr(-100, -24, 200, 24, 10); fs(open > 0.5 ? '#4e3420' : '#7a5636'); if (open < 0.3) { rr(-28, -44, 56, 22, 8); fs(null, 4); } X.restore();
  if (tagU > 0) { X.save(); X.translate(100, -80); X.rotate(0.3 + Math.sin(t * 3) * 0.06); line(0, 0, 40, 30, 3); X.scale(ease(tagU), ease(tagU)); rr(30, 20, 130, 54, 8); fs('#f4efe2', 2.5); bigText(95, 47, 'ZURICH', 28, '#a8322a', 'center', 'Anton'); X.restore(); }
  X.restore();
}
function dk_house(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); rr(-30, -40, 60, 40, 2); fs('#e8dcc0', 2.5); poly([[-38, -40], [0, -70], [38, -40]]); fs('#a8322a', 2.5); rr(-8, -22, 16, 22, 2); fs('#5a4636', 2); X.restore(); }
function dk_sunPin(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s);   // a pin on a tiny sun lounger, wearing sunglasses
  rr(-50, -6, 100, 14, 4); fs('#f4f1ea', 2.5); line(-40, 8, -40, 20, 3); line(40, 8, 40, 20, 3); rr(-50, -30, 30, 28, 4); fs('#f4f1ea', 2.5);
  X.save(); X.rotate(-1.2 + Math.sin(t * 1.2) * 0.04); line(0, 0, 0, -60, 4); circ(0, -70, 18); fs('#c0392b', 2.5); rr(-16, -76, 14, 9, 3); fs('#111', 1.5); rr(2, -76, 14, 9, 3); fs('#111', 1.5); X.restore();
  X.save(); X.translate(70, -10); line(0, 10, 0, -90, 3); X.beginPath(); X.arc(0, -90, 60, Math.PI, 0); X.closePath(); fs('#e86a4a', 2.5); X.restore(); X.restore(); }
// ---------- maps ----------
// the world map is the same parchment map on the desk as security:map_world (u7_LAND, a1_unit7.js), so the places match
const dk_WORLD = { London: [610, 215], FarEast: [960, 270], USA: [345, 255], Miami: [370, 330] };
function dk_world(t) {
  deskTop('#2f5a45', t); X.save(); X.translate(140, 100); rr(0, 0, 1000, 520, 8); fs('#e8dcc0', 3); for (const L of u7_LAND) { poly(L); fs('#c9b48a', 2.5); } X.restore();
  for (let i = 0; i < 3; i++) { const x = ((t * 14 + i * 400) % 1300) - 50, y = 180 + i * 140; ell(x, y, 70, 16); X.fillStyle = 'rgba(255,255,255,.18)'; X.fill(); }
  return n => dk_WORLD[n];
}
function dk_clouds(t, a = 0.3) { for (let i = 0; i < 4; i++) { const x = ((t * 16 + i * 340) % 1600) - 200, y = 110 + i * 140; ell(x, y, 80, 20); X.fillStyle = `rgba(255,255,255,${a})`; X.fill(); } }
const dk_SE = [3.2, 0.245, 0.4];   // the southern England view of mapEurope
function dk_mapSE(t) { const P = mapEurope(...dk_SE); dk_clouds(t, 0.22); return P; }
function dk_spade(x, y, t, ph = 0, col = '#5a4636') { const d = Math.max(0, Math.sin(t * 5 + ph)); ell(x, y + 6, 22, 8); X.fillStyle = 'rgba(70,45,25,.7)'; X.fill();
  X.save(); X.translate(x + 10, y - 6 - d * 14); X.rotate(0.4); line(0, 0, 0, -50, 4); rr(-9, 0, 18, 20, 4); fs('#9aa0aa', 2); rr(-9, -58, 18, 8, 3); fs(col, 2); X.restore(); }
// ---------- places (front-on stage sets) ----------
function dk_commons(c, o = {}) {   // House of Commons, same look as parliament:commons_mp (a2_law.js): panelled arches, a seated row, the green bench
  room(380, '#4a3a28', '#1f3a2a'); for (let i = 0; i < 12; i++) { rr(i * 110, 40, 80, 180, 30); fs('#3a2c1e', 3); }
  for (let i = 0; i < 8; i++) person({ x: 80 + i * 160, y: 560, s: 0.6, pose: 'sit', col: '#2a2e3a', hair: ['grey', 'short', 'bald', 'side'][i % 4], t: c.t + i });
  rr(-200, 500, W + 400, 60, 6); fs('#2f6a4a', 3); shadowAt(640, 720, 120);
  if (o.paper) person({ x: 640, y: 720, s: 1.5, pose: 'write', col: '#2a2e3a', col2: '#e8e2d3', tie: '#2a4a6a', hair: o.hair || 'grey', glasses: o.glasses, t: c.t, mouth: 'talk', hold: (x, y) => paper(x, y, 70, 90, 0.2, 4) });
  else person({ x: 640, y: 830, s: 2.2, pose: 'point', col: '#2a2e3a', col2: '#e8e2d3', tie: o.tie || '#2a5a3a', hair: o.hair || 'side', hairCol: o.hairCol || '#6b6b6b', t: c.t, mouth: 'talk', face: -1 });
}
function dk_squad(c, o = {}) {   // the squad office: law_squad (a2_law.js) so it matches the other squad shots; phones can ring
  law_squad(c, Object.assign({ map: o.world }, o.people === false ? {} : { behind: () => { law_det({ x: 240, y: 600, s: 0.9, pose: 'write', t: c.t }); law_det({ x: 1040, y: 600, s: 0.9, pose: 'write', t: c.t, face: -1, hair: 'grey' }); } }, { front: o.front }));
  if (o.ring) for (const px of [350, 930]) if (Math.sin(c.t * 4 + px) > 0) for (let k = 1; k <= 2; k++) { X.beginPath(); X.arc(px, 500, 22 + k * 12, -2.4, -0.7); X.lineWidth = 3; X.strokeStyle = '#f2c14e'; X.stroke(); }
}
function dk_dealer(c, o = {}) {   // a gold dealer's counter
  room(470, '#4a2e2e', '#2a1a18'); rr(860, 70, 300, 70, 8); fs('#1f2a22'); bigText(1010, 105, 'WE BUY GOLD', 34, '#f2c14e', 'center', 'Anton');
  shelves(120, 110, 4, 2, 90, 50, '#8a6a44'); for (let i = 0; i < 4; i++) goldBar(165 + i * 102, 170, 0.5);
  clock(760, 140, 40, (c.t / 60) % 12, (c.t * 2) % 60); ceilingLamp(640, c.t, 0);
  const pick = o.phone || 0, x = 520, s = 1.4, y = 700, hx = lerp(660, 905, ease(pick)), lift = ease((pick - 0.75) / 0.25);
  // arms drawn here (pose handsUp tucks the kit's arms behind the head), so one hand can creep along the counter
  person({ x, y, s, face: 1, pose: 'handsUp', hair: 'bald', hairCol: '#444', tache: 1, col: '#4a5568', col2: '#fff', tie: '#7a2a2a', eyes: o.sly ? 'sly' : 'dot', t: 0, sweat: o.sly });
  const ex = x + (14 + 18) * s, ey = y - 202 * s; X.save(); X.translate(ex, ey); X.beginPath(); X.moveTo(-14, -10); X.lineTo(14, -14); X.lineTo(20, 18); X.lineTo(-10, 16); X.closePath(); fs('#222', 2); circ(4, 2, 9); fs('#9ab', 2); X.restore();
  rr(-100, 610, W + 200, 140, 4); fs('#6b4a2e'); rr(-100, 600, W + 200, 22, 4); fs('#8a6440');
  dk_bar(700, 592, 1.1, { t: c.t }); phone(910, 590, 1.1);
  if (lift > 0) { rr(864, 554 - lift * 30, 92, 18, 9); fs('#2a2a2a'); }
  X.save(); X.translate(x, y); X.scale(s, s); const hl = [(hx - x) / s, (592 - lift * 30 - y) / s - 4];
  line(-24, -136, -40, -78, 5); mitten(-40, -76); line(24, -136, hl[0] * 0.45 + 10, -100, 5); line(hl[0] * 0.45 + 10, -100, hl[0], hl[1], 5); mitten(hl[0], hl[1]); X.restore();
}
function dk_cells(c) {   // two of the episode's cell doors (u7_cellDoor, a1_unit7.js) side by side; the second bangs shut a beat later
  for (const [k, x0] of [[0, 0], [1, 640]]) { X.save(); X.beginPath(); X.rect(x0, -200, 640, H + 400); X.clip(); X.translate(x0 + 320, 360); X.scale(0.72, 0.72); X.translate(-640, -360);
    u7_cellDoor(c, c.start + k * 0.45); X.restore(); }
  line(640, -200, 640, 920, 8, '#22262a');
}
function dk_dock(c, year = '1986') {   // the dock, as law_dock (a2_law.js); generic defendants, no likenesses
  const g = lerp(0, 600, ease(c.u)); law_dock(c, ['x1', 'x2', 'x3', 'x1', 'x2', 'x3'], { cal: ['', year], xs: [200, 480, 760, 1040, 1320, 1600], glide: g });
}
function dk_lecture(c, n) {   // a lecture hall: a board with the case name, tiers of sleepy students
  X.fillStyle = '#2c3346'; X.fillRect(-200, -200, W + 400, H + 400);
  rr(260, 30, 760, 150, 6); fs('#24402f', 5); bigText(640, 80, "BRINK'S-MAT v ELCOMBE", 40, '#e8e8e0', 'center', 'Anton'); bigText(640, 135, 'freezing orders: tell the judge EVERYTHING', 24, 'rgba(232,232,224,.8)');
  person({ x: 1080, y: 330, s: 0.7, face: -1, pose: n >= 3 ? 'point' : 'stand', hair: 'grey', glasses: 1, col: '#6b4a2e', col2: '#fff', t: c.t, mouth: n >= 3 ? 'talk' : '' });
  for (let r = 0; r < 3; r++) { const y = 380 + r * 120; for (let i = 0; i < 7; i++) { const x = 130 + i * 170 + (r % 2) * 50, nod = Math.sin(c.t * 1.2 + i + r) * 4;
      const doodler = r === 2 && i === 3; person({ x, y: y + 80, s: 0.55, face: 1, hair: ['short', 'bob', 'curly', 'long', 'side'][(i + r) % 5], hairCol: ['#3b2a20', '#c98a3a', '#2a2a2a', '#6b3a2a', '#8a6a44'][(i * 3 + r) % 5], col: ['#5a7a9a', '#9a5a6a', '#6a8a5a', '#8a7a5a'][(i + r) % 4], eyes: doodler && n >= 3 ? 'wide' : 'shut', t: c.t + nod }); }
    rr(-100, y + 20, W + 200, 40, 4); fs('#7a5636'); }
  for (let i = 0; i < 3; i++) { const p = (c.t * 0.6 + i / 3) % 1; X.globalAlpha = 1 - p; bigText(360 + p * 40, 330 - p * 60, 'z', 22 + p * 10, '#cdd6f4'); X.globalAlpha = 1; }
}
function dk_beach(c, boat = 0) {   // Spanish coast, daytime
  daySky('#7fb8e0', '#f4e3b8'); circ(1080, 120, 60); fs('#ffd36b', 0); glow(1080, 120, 220, 'rgba(255,220,120,A)', 0.4);
  X.fillStyle = '#3f8fb8'; X.fillRect(-200, 330, W + 400, 140); for (let i = 0; i < 10; i++) { const x = ((i * 150 + c.t * 20) % 1500) - 100; line(x, 360 + (i % 3) * 30, x + 50, 360 + (i % 3) * 30, 3, 'rgba(255,255,255,.5)'); }
  X.fillStyle = '#ecd3a0'; X.fillRect(-200, 470, W + 400, 400); for (let i = 0; i < 5; i++) { rr(-100 + i * 300, 290 - (i % 2) * 30, 260, 50, 6); fs('#e9e4d8', 2); for (let k = 0; k < 4; k++) { rr(-80 + i * 300 + k * 60, 300 - (i % 2) * 30, 18, 18, 2); fs('#7fb8e0', 1.5); } }
  const bx = lerp(820, 1180, ease(boat)); X.save(); X.translate(bx, 400); poly([[-60, 0], [60, 0], [44, 22], [-44, 22]]); fs('#f4f1ea'); line(0, 0, 0, -80, 3); poly([[2, -78], [2, -8], [50, -8]]); fs('#fff', 2); X.restore();
  for (let i = 0; i < 3; i++) { const x = 200 + i * 330; rr(x - 80, 590, 160, 16, 4); fs('#f4f1ea', 2); line(x + 80, 640, x + 80, 470, 4); X.beginPath(); X.arc(x + 80, 470, 110, Math.PI, 0); X.closePath(); fs(['#e86a4a', '#4a8ae8', '#e8c44a'][i], 2.5);
    person({ x: x + 60, y: 590, s: 0.6, pose: 'lie', face: 1, hair: ['bald', 'side', 'curly'][i], col: ['#e86a4a', '#3a6a9a', '#6a9a3a'][i], shades: i !== 1, t: c.t });
    if (i === 1) { X.save(); X.translate(x - 62, 572); X.rotate(-0.1); rr(-38, -30, 76, 56, 3); fs('#efeadb', 2); line(-28, -14, 28, -14, 3, 'rgba(0,0,0,.4)'); line(-28, 2, 20, 2, 3, 'rgba(0,0,0,.3)'); X.restore(); } }
  gull(300 + Math.sin(c.t * 0.5) * 80, 200, 0.8, c.t);
}
function dk_patio(c, rainU = 0) {   // night garden with patio slabs (a myth, not a real scene)
  nightSky('#0b1120', '#1a2436', 30); skyline(430, '#121a28', 4, 0.15); X.fillStyle = '#18221a'; X.fillRect(-200, 430, W + 400, 400);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const lift = r === 2 && i === 4; X.save(); X.translate(-30 + i * 160 + r * 30, 500 + r * 70); if (lift) { X.translate(0, -12); X.rotate(-0.35 - Math.sin(c.t * 2) * 0.03); }
      rr(0, 0, 150, 60, 4); fs('#6d7078', 2.5); X.restore(); }
  glow(700, 650, 120, 'rgba(255,190,60,A)', 0.45 + 0.1 * Math.sin(c.t * 5)); for (let i = 0; i < 3; i++) goldBar(670 + i * 30, 660 - i * 4, 0.35);
  shadowAt(560, 690, 140); robber({ x: 560, y: 690, s: 0.95, face: 1, arms: 'lift', liftU: 0.4 + 0.2 * Math.sin(c.t * 3), lean: 0.25, t: c.t });
  line(610, 560, 720, 640, 6, '#555');
  if (rainU > 0) rain(c.t, Math.floor(200 * clamp(rainU)), 0.45, 700);
}
function dk_hatton(c) {   // a street of jewellers' windows, gold glinting
  nightSky('#141b2c', '#26304a'); X.fillStyle = '#1b1f28'; X.fillRect(-200, 560, W + 400, 300);
  for (let i = 0; i < 4; i++) { const x = 20 + i * 320; rr(x, 120, 300, 440, 2); fs(['#3a3040', '#2f3a40', '#40362a', '#2f3346'][i]);
    rr(x + 20, 140, 260, 50, 4); fs('#1a1a20', 2); bigText(x + 150, 165, ['JEWELLERS', 'GOLD & SILVER', 'DIAMONDS', 'BULLION'][i], 26, '#f2c14e', 'center', 'Anton');
    rr(x + 30, 230, 240, 200, 4); fs('#f6e3b0'); glow(x + 150, 330, 200, 'rgba(255,214,120,A)', 0.35);
    for (let k = 0; k < 6; k++) { circ(x + 70 + (k % 3) * 80, 290 + Math.floor(k / 3) * 80, 18); X.lineWidth = 5; X.strokeStyle = '#d9a52e'; X.stroke(); }
    dk_sparkle(x + 150, 330, 100, c.t + i, 4, 0.8); door(x + 110, 450, 80, 110, '#2a2a30'); }
  for (let i = 0; i < 2; i++) { const px = ((c.t * 60 + i * 640) % 1500) - 100; shadowAt(px, 640, 70); person({ x: px, y: 640, s: 0.6, walk: c.t * 8 + i, face: 1, hair: 'hat', col: '#4a4a5a', t: c.t }); }
}
function dk_memorial(c, wide) {   // a memorial stone by a quiet village road (respectful: no figures, no gags)
  daySky('#9fb3c4', '#dcd8c8');
  if (!wide) {
    dk_trees(420, c.t); X.fillStyle = '#5f7a4a'; X.fillRect(-200, 470, W + 400, 400);
    rr(440, 180, 400, 420, 30); fs('#8d9196'); rr(470, 210, 340, 360, 22); fs(null, 2); rr(500, 260, 280, 120, 6); fs('#6c7075', 2);
    bigText(640, 300, 'IN MEMORY', 34, '#e8e6e0', 'center', 'Anton'); line(540, 345, 740, 345, 3, 'rgba(232,230,224,.6)');
    for (let i = 0; i < 3; i++) line(530, 420 + i * 34, 750 - i * 30, 420 + i * 34, 4, 'rgba(0,0,0,.18)');
    for (let i = 0; i < 7; i++) { const x = 520 + i * 40, sw = Math.sin(c.t * 1.4 + i) * 0.06; X.save(); X.translate(x, 640); X.rotate(sw); line(0, 0, 0, -70, 4, '#3f6b2f'); circ(0, -76, 14); fs(['#c0392b', '#f4f1ea', '#e8c44a', '#c0392b', '#f4f1ea', '#9a5ab0', '#c0392b'][i], 2); X.restore(); }
  } else {
    dk_trees(380, c.t); X.fillStyle = '#5f7a4a'; X.fillRect(-200, 400, W + 400, 400); X.fillStyle = '#55585e'; X.fillRect(-200, 540, W + 400, 110); for (let i = 0; i < 12; i++) X.fillRect(i * 140 - 40, 592, 70, 6);
    X.fillStyle = '#2f4a26'; for (let i = 0; i < 10; i++) { ell(i * 140, 420, 90, 40); X.fill(); }
    rr(300, 400, 120, 140, 14); fs('#8d9196'); rr(318, 420, 84, 40, 4); fs('#6c7075', 2); for (let i = 0; i < 4; i++) { circ(310 + i * 30, 534, 9); fs(['#c0392b', '#f4f1ea', '#e8c44a', '#c0392b'][i], 2); }
    car(lerp(1400, -200, c.u * 0.8), 640, 0.7, -1, '#3a5a7a');
  }
}
function dk_trees(y, t) { for (let i = 0; i < 9; i++) { const x = i * 160 - 20, sw = Math.sin(t * 0.8 + i) * 3; line(x, y + 60, x, y - 40, 10, '#3a2a1a'); circ(x + sw, y - 80, 70); fs(['#4a6a3a', '#557a42', '#3f5f33'][i % 3], 2.5); } }
function dk_gate(c) {   // Kent, 1985: the same house as noye_house (pl_noyeHouse, a3_places.js), gates shut, a parked van across the lane
  pl_noyeHouse(c.t, { lightOn: 0.2 }); pl_gate(1, c.t); van(lerp(240, 250, c.u), 715, 0.95, 1, { lights: 0 });
  for (let i = 0; i < 2; i++) { const p = (c.t * 0.5 + i / 2) % 1; circ(90 + p * 30, 640 - p * 50, 6 + p * 8); fs(`rgba(200,200,210,${0.3 * (1 - p)})`, 0); }
}
function dk_interview(c, ecu) {   // the 1992 tape: the same recorder set as platinum:interview_92 (a3_places.js), drawn with its tags switched off
  const quiet = Object.assign({}, c, { since: () => -1e9, w: () => 1e9 }), a = A['platinum:interview_92'];
  X.save(); if (ecu) { X.translate(640, 360); X.scale(3.2, 3.2); X.translate(-810, -334); }
  if (a) a.draw(quiet); else { room(330, '#2c3b4a', '#5a4030', false); }
  X.restore(); if (!ecu) calendar(1150, 150, 1, 'YEAR', '1992');
}
function dk_parry(c) {   // a man with a suitcase at a Swiss bank's door
  daySky('#a9c4d8', '#e9e2cc'); rr(240, 80, 800, 480, 4); fs('#d9d2c0'); poly([[220, 84], [640, -20], [1060, 84]]); fs('#c9c0aa');
  for (let i = 0; i < 6; i++) { rr(290 + i * 130, 130, 50, 380, 4); fs('#efeadb', 2.5); } rr(560, 330, 160, 230, 6); fs('#4a3424'); bigText(640, 110, 'BANK · ZÜRICH', 34, '#555', 'center', 'Anton');
  X.fillStyle = '#9a9890'; X.fillRect(-200, 560, W + 400, 300); for (let i = 0; i < 3; i++) { rr(500 - i * 30, 560 + i * 20, 280 + i * 60, 20, 2); fs('#b9b6ac', 2); }
  const x = lerp(360, 470, ease(c.u)); shadowAt(x, 690, 150);
  person({ x, y: 690, s: 1.35, walk: c.u < 1 ? c.t * 7 : 0, face: 1, pose: 'carry', hair: 'side', hairCol: '#5a4636', col: '#3a4a3a', col2: '#fff', tie: '#7a2a2a', t: c.t, hold: (hx, hy) => { X.save(); X.translate(hx, hy + 120); suitcase(0, 0, 0.7); X.restore(); } });
}
// =====================================================================================================================
// SHOTS
// --- bars_explained: one bar under the lamp, its marks; then the plane line east ---
def('bars_explained:desk_bar', c => {
  const n = dk_n(c); dk_desk(c.t);
  if (n === 0) { X.save(); X.translate(640, 400); X.rotate(Math.sin(c.t * 0.6) * 0.06); X.restore(); dk_bar(640, 400, 4.4, { t: c.t, sx: 0.92 + 0.08 * Math.cos(c.t * 0.9), rot: Math.sin(c.t * 0.6) * 0.05 });
    dk_tag(640, 90, 'BANK GOLD: EASY TO TRUST', dk_u(c, 'trust'), 30); return; }
  if (n === 1) { X.save(); dk_glide(c, [470, 410, 2.0], [660, 410, 2.0]); dk_bar(640, 400, 4.4, { t: c.t }); X.restore();
    dk_tag(330, 90, "MAKER'S STAMP", dk_u(c, 'stamp'), 30); dk_tag(930, 90, 'PURITY: 999.9', dk_u(c, 'purity'), 30); return; }
  X.save(); dk_cam(840, 412, 2.6 + 0.2 * c.u); dk_bar(640, 400, 4.4, { t: c.t }); X.restore(); dk_tag(640, 90, 'SERIAL NUMBER', dk_u(c, 'serial'), 32);
}, { push: [1.0, 1.05] });
def('bars_explained:desk_top', c => {
  dk_desk(c.t); X.save(); X.translate(640, 430);   // a cargo pallet, the bar strapped on, a luggage tag swinging
  rr(-260, -110, 520, 220, 6); fs('#b08a5a'); for (let i = 0; i < 5; i++) { rr(-250, -100 + i * 42, 500, 34, 3); fs('#c9a06a', 2); }
  X.restore(); dk_bar(640, 420, 1.8, { t: c.t }); line(470, 420, 810, 420, 6, '#2a3a5a');
  X.save(); X.translate(790, 400); X.rotate(0.5 + Math.sin(c.t * 2.2) * 0.12); line(0, 0, 0, 70, 3); rr(-60, 70, 120, 150, 10); fs('#f4efe2'); circ(0, 90, 7); fs('#2f5a45', 2);
  bigText(0, 125, 'AIR FREIGHT', 16, '#555'); bigText(0, 160, 'HEATHROW', 24, '#a8322a', 'center', 'Anton'); bigText(0, 195, '→ FAR EAST', 20, '#222'); X.restore();
  dk_tag(640, 90, 'ACCORDING TO REPORTS', dk_u(c, 'according'), 28);
}, { push: [1.0, 1.06], focus: [640, 430] });
def('bars_explained:map_world', c => {
  const P = dk_world(c.t), [lx, ly] = P('London'), [fx, fy] = P('FarEast'), u = clamp(c.tc / 2.6);
  mapPin(lx, ly, 'HEATHROW', dk_cu(c, 0.4)); dotted(lx, ly, fx, fy, u); const px = lerp(lx, fx, ease(u)), py = lerp(ly, fy, ease(u));
  plane(px, py - 10, 0.35, 1, c.t); mapPin(fx, fy, 'THE FAR EAST', dk_u(c, 'east'));
}, { push: [1.0, 1.05], focus: [800, 220] });
// --- headlines: papers slap down, an empty evidence bag, a family tree doodle ---
function dk_headlines(c, n) {
  dk_desk(c.t); const t0 = c.sh.start;
  const papers = [[480, 380, -0.12, 'GOLD HEIST!', '', '£26 MILLION GONE'], [800, 360, 0.08, 'CRIME OF', 'THE CENTURY', ''], [640, 400, 0.02, 'SIX MASKED', 'MEN', 'POLICE BAFFLED']];
  papers.forEach((p, i) => { const u = (c.t - t0 - i * 0.9) / 0.3; if (u <= 0) return; const s = lerp(1.6, 0.9, ease(u)); dk_news(p[0], p[1], s, p[2] + (1 - ease(u)) * 0.3, p[3], p[4], p[5]); });
  if (n >= 1) { const u = ease((c.t - c.w('almost')) / 1.2); X.save(); X.translate(lerp(900, 700, u), lerp(-120, 300, u)); X.rotate(0.3 - 0.25 * u + Math.sin(c.t * 2) * 0.04 * (1 - u));
    rr(-110, -140, 220, 280, 8); fs('rgba(235,245,255,.55)', 3); rr(-110, -140, 220, 40, 8); fs('rgba(200,50,50,.8)', 3); bigText(0, -120, 'EVIDENCE', 22, '#fff', 'center', 'Anton'); bigText(0, 10, '(empty)', 26, 'rgba(40,40,60,.6)'); X.restore(); }
  if (n >= 2) { const u = clamp((c.t - c.w('family')) / 1.1), seg = (a, b, k) => { const v = clamp(u * 4 - k); if (v > 0) line(a[0], a[1], lerp(a[0], b[0], v), lerp(a[1], b[1], v), 4, '#1d3a8a'); };
    const nodes = [[960, 470], [900, 540], [1020, 540], [960, 610], [1060, 610]]; seg(nodes[0], nodes[1], 0); seg(nodes[0], nodes[2], 0); seg(nodes[1], nodes[3], 1); seg(nodes[2], nodes[4], 2);
    nodes.forEach((p, i) => { if (u * 4 > i * 0.8) { circ(p[0], p[1], 14); fs('rgba(255,255,255,.9)', 3); X.strokeStyle = '#1d3a8a'; X.stroke(); } });
    if (u > 0.8) { circ(960, 610, 24); X.lineWidth = 3; X.strokeStyle = '#c0392b'; X.stroke(); } }
}
def('headlines:desk_top', c => {
  const n = dk_n(c);
  X.save(); if (n === 2) dk_cam(900, 520, 1.9); else if (n === 1) dk_cam(700, 360, 1.15); dk_headlines(c, n); X.restore();
  if (n === 0) { dk_tag(640, 70, 'A CRIME SCENE', dk_u(c, 'crime'), 28); }
  if (n === 1) dk_tag(640, 70, 'ALMOST NOTHING ELSE', dk_u(c, 'almost'), 28);
  if (n === 2) dk_tag(420, 90, 'EXCEPT... A FAMILY TREE', dk_u(c, 'family'), 28);
}, { push: [1.0, 1.05] });
// --- one_pound: JMB on the desk, bad loans, the domino banks, bought for £1, the £50m sack ---
function dk_jmbScene(c, n) {
  dk_desk(c.t); const settle = n >= 6 ? Math.max(0, 1 - c.tc / 1.2) : 1, wob = n >= 2 ? Math.sin(c.t * 6) * 0.08 * settle : 0;
  ['GOLD MKT', 'BANK', 'DEALER', 'BANK'].forEach((l, i) => dk_bank([230, 400, 880, 1050][i], 420, 0.55, l, wob * (i % 2 ? -1 : 1) * (n >= 2 ? 1 : 0)));
  const bankOut = n >= 4 ? ease((c.t - c.w('one')) / 0.4) : 0;
  dk_bank(640, 520, 0.95, 'JMB', wob * 0.5, n >= 1 && n < 3 ? 1 : 0);
  if (n >= 1 && n < 4) for (let i = 0; i < 8; i++) { const u = clamp((c.t - c.w('bad') - i * 0.12) / 0.7); if (u <= 0) continue; X.save(); X.translate(640 + (i - 4) * 34 * u, 520 + 60 * ease(u) + (i % 3) * 10); X.rotate((rnd(i) - 0.5) * 0.8);
    rr(-34, -20, 68, 40, 3); fs('#f4efe2', 2); bigText(0, 1, 'IOU', 18, '#a8322a', 'center', 'Anton'); X.restore(); }
  if (n >= 3) { const cu = n === 3 ? ease(c.tc / 2.5) : 1, cx = lerp(200, 470, cu); if (bankOut <= 0) coin(cx, 480, 40, '£1');
    if (bankOut > 0) { coin(lerp(470, 640, ease(bankOut)), lerp(480, 430, ease(bankOut)), 40, '£1'); } }
  if (n >= 3) { calendar(1060, 520, 1.1, 'OCT 84', '1'); }
  if (n >= 5) { const u = clamp((c.t - c.w('fifty')) / 0.3), y = lerp(-200, 520, ease(u)); if (u > 0) { X.save(); X.translate(830, y + 110); ell(0, 6, 110, 20); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
      X.beginPath(); X.moveTo(-90, 0); X.quadraticCurveTo(-110, -150, -30, -170); X.lineTo(30, -170); X.quadraticCurveTo(110, -150, 90, 0); X.closePath(); fs('#c9b27a'); rr(-30, -200, 60, 34, 10); fs('#a8905a'); bigText(0, -80, '£50m', 46, '#3a2a10', 'center', 'Anton'); X.restore();
      if (u >= 1 && c.t - c.w('fifty') < 0.6) { const k = (c.t - c.w('fifty') - 0.3) / 0.3; for (let i = 0; i < 6; i++) { circ(830 + Math.cos(i) * 140 * k, 630 + Math.sin(i) * 30 * k, 5); fs(`rgba(255,240,200,${1 - k})`, 0); } } } }
}
def('one_pound:desk_top', c => {
  const n = dk_n(c); X.save();
  if (n === 4) dk_cam(600, 440, 1.7); else if (n === 0 || n === 1) dk_cam(640, 480, 1.25); dk_jmbScene(c, n); X.restore();
  const tags = [['ITS TROUBLE...', 'trouble'], ['BAD LOANS', 'bad'], ['THE WHOLE GOLD MARKET', 'whole'], ['BANK OF ENGLAND BUYS JMB', 'bought'], ['FOR £1', 'one'], ['+ ANOTHER £50 MILLION', '50'], ['TO STEADY THINGS', 'steady']];
  dk_tag(640, 80, tags[n][0], dk_u(c, tags[n][1]), 30);
}, { push: [1.0, 1.04] });
// --- jmb_irony: the empty £26m outline vs the £1 bank ---
def('jmb_irony:desk_top', c => {
  const n = dk_n(c); X.save(); if (n === 1) dk_cam(lerp(820, 900, ease(c.u)), 430, 1.9); else dk_cam(lerp(640, 640, 0), 380, lerp(1.25, 1.0, ease(c.u)));
  dk_desk(c.t); dk_outline(370, 520, 0.6, 0, c.t); dk_bank(900, 520, 0.8, 'JMB', Math.sin(c.t * 1.5) * 0.015); coin(900, 590, 30, '£1'); bigText(900, 650, 'SOLD FOR £1', 30, '#f2c14e');
  if (n >= 1) { const u = dk_u(c, 'nowhere', 0.4); if (u > 0) { X.save(); X.translate(370, 360); X.scale(ease(u), ease(u)); bigText(0, 0, '?', 120, '#f2c14e', 'center', 'Anton'); X.restore(); } }
  X.restore();
  if (n === 0) dk_tag(640, 80, 'STOLEN IN LESS THAN A YEAR...', dk_u(c, 'stolen'), 28);
  else { dk_tag(640, 80, 'ITS OWNER: SOLD FOR A POUND', dk_u(c, 'sold'), 28); dk_tag(640, 640, 'THE GOLD: STILL NOWHERE', dk_u(c, 'nowhere'), 28); }
}, { push: [1.0, 1.03] });
// --- stamped: the magnifier, the dealer, the STOLEN tag, the glow ---
def('stamped:desk_bar', c => {
  const n = dk_n(c); dk_desk(c.t);
  if (n === 5) { const hot = clamp(c.tc / 1.6); dk_bar(640, 400, 4.4, { t: c.t, hot }); dk_tag(640, 90, 'IT HAD TO STOP BEING ITSELF', dk_u(c, 'stop'), 30); return; }
  const bar = () => dk_bar(640, 400, 4.4, { t: c.t }); bar();
  const x = n === 0 ? lerp(1100, 860, ease(c.tc / 1.6)) : 860, z = n === 0 ? 1.6 : lerp(1.6, 2.4, ease(c.tc / 1.2)), r = n === 0 ? 150 : 175;
  dk_lensed(x, 418, r, z, bar); dk_mag(x, 418, r);
  dk_tag(640, 90, n === 0 ? 'NOT ANONYMOUS' : 'MARKED AND NUMBERED', n === 0 ? dk_u(c, 'anonymous') : dk_u(c, 'marked'), 32);
}, { push: [1.0, 1.05], focus: [800, 420] });
def('stamped:dealer_counter', c => {
  const n = dk_n(c) - 2; dk_dealer(c, { sly: n === 1, phone: n === 1 ? clamp(c.tc / 1.0) : 0 });
  if (n === 0) dk_tag(640, 70, 'WALK INTO A DEALER...', dk_u(c, 'dealer'), 28); else dk_tag(640, 70, '...WITH A CONFESSION', dk_u(c, 'confession'), 28);
}, { push: [1.0, 1.06], focus: [600, 400] });
def('stamped:desk_top', c => {
  dk_desk(c.t); dk_bar(640, 420, 2.2, { t: c.t }); const u = ease(c.tc / 0.5);
  X.save(); X.translate(820, 420); X.rotate(0.35 + Math.sin(c.t * 2.5) * 0.08); line(0, 0, -20, 40 * u, 4, '#7a1a1a');
  X.translate(-20, 40); X.scale(u, u); rr(-80, 0, 160, 80, 10); fs('#c0392b'); circ(-60, 16, 7); fs('#2f5a45', 2); bigText(10, 42, 'STOLEN', 40, '#fff', 'center', 'Anton'); X.restore();
  dk_tag(640, 90, 'TO SELL IT...', dk_u(c, 'sell'), 28);
}, { push: [1.0, 1.06], focus: [700, 430] });
// --- recipe: the card slides in; three blank lines ---
def('recipe:desk_top', c => {
  const n = dk_n(c), t0 = c.w('recipe'), u = ease((c.t - t0 + 0.4) / 0.8);
  X.save(); if (n === 1) dk_cam(560, 260, 2.0); else if (n === 2) dk_cam(560, 380, 1.4);
  dk_desk(c.t); dk_bar(950, 420, 1.6, { t: c.t });
  dk_recipe(lerp(-300, 560, u), 380, 1.1, -0.04, { lines: n >= 2 ? clamp(dk_u(c, 'three', 1.0)) : 0 });
  X.restore();
  if (n === 0) dk_tag(640, 70, 'THE RECIPE', dk_u(c, 'recipe'), 30);
  if (n === 1) dk_tag(1000, 620, 'WORKED OUT IN 1984', dk_u(c, '1984'), 28);
  if (n === 2) dk_tag(1000, 80, 'THREE STEPS', dk_u(c, 'three'), 30);
}, { push: [1.0, 1.04] });
// --- vat: the price tag, +15% VAT, the minister, the sticker peels into a pocket, the convicted handlers ---
function dk_vatScene(c, n) {
  dk_desk(c.t); dk_recipe(290, 300, 0.75, -0.05, { ticks: [], bonus: n === 0 ? clamp(dk_u(c, 'bonus', 1)) : 1 });
  X.save(); X.translate(700, 430); for (let i = 0; i < 5; i++) { ell(-40 + i * 22, 20 - (i % 2) * 18, 46, 30, i); fs(i % 2 ? '#e8b030' : '#f2c14e', 2.5); } X.restore();   // a gold lump
  X.save(); X.translate(820, 340); X.rotate(0.2); line(-80, 60, 0, 0, 3); rr(0, -60, 220, 130, 10); fs('#f4efe2'); circ(20, -40, 7); fs('#2f5a45', 2);
  bigText(110, -24, 'PRICE', 20, '#666'); bigText(110, 14, '£ GOLD', 34, '#222', 'center', 'Anton'); X.restore();
  // the sticker: on the tag, then peels off, then drops into the jacket pocket at the desk edge
  const peel = n >= 3 ? ease((c.t - c.w('add')) / 1.4) : 0, drop = n >= 4 ? ease((c.t - c.w('keep')) / 0.9) : 0;
  if (n >= 4) { X.save(); X.translate(1080, 690); rr(-170, -110, 340, 240, 30); fs('#2c3442'); rr(-90, -70, 150, 90, 8); fs('#262d39', 3); line(-90, -70, 60, -70, 4, '#1a1f28'); X.restore(); }
  if (drop < 1) { const sx = lerp(lerp(900, 980, peel), 1060, drop), sy = lerp(lerp(370, 300, peel), 640, drop);
    X.save(); X.translate(sx, sy); X.rotate(0.15 - peel * 0.5 + drop * 1.5); X.scale(1 - drop * 0.6, 1 - drop * 0.6); circ(0, 0, 62); fs('#d62f2f'); bigText(0, -12, '+15%', 34, '#fff', 'center', 'Anton'); bigText(0, 26, 'VAT', 30, '#fff', 'center', 'Anton');
    if (peel > 0 && peel < 1) { X.beginPath(); X.moveTo(40, 40); X.quadraticCurveTo(60, 20, 62, 0); X.lineTo(44, 44); X.closePath(); fs('#f4efe2', 2); } X.restore(); }
  if (n >= 4 && drop >= 1) { X.save(); X.translate(1000, 618); bigText(0, 0, '+15%', 20, '#d62f2f', 'center', 'Anton'); X.restore(); }
  if (n >= 4) { X.save(); X.translate(1080, 690); rr(-90, -40, 150, 50, 6); fs('#2c3442', 3); X.restore(); }
  if (n >= 5) for (let i = 0; i < 4; i++) { const u = ease((c.t - c.w('men') - i * 0.25) / 0.4); if (u <= 0) continue; dk_fig({ x: 300 + i * 120, y: lerp(760, 650, u), s: 0.6, face: 1, hair: ['short', 'bald', 'side', 'grey'][i], col: ['#3d4a5a', '#5a4a3d', '#3d5a4a', '#4a3d5a'][i], col2: '#fff', tie: '#333', t: c.t + i }); }
}
def('vat:desk_top', c => {
  const n = dk_n(c); X.save(); if (n === 1) dk_cam(900, 380, 2.0); else if (n === 3) dk_cam(880, 380, 1.4); else if (n === 4) dk_cam(920, 480, 1.25);
  dk_vatScene(c, n); X.restore();
  const T = [['A BONUS STEP', 'bonus'], ['THE CLASSIC GOLD FRAUD', 'classic'], null, ['ADD THE TAX TO THE PRICE...', 'add'], ['...AND KEEP IT', 'keep'], ['LATER CONVICTED', 'convicted'], ['OF CHEATING THE TAXMAN', 'cheating']][n];
  if (T) dk_tag(640, 70, T[0], dk_u(c, T[1]), 30);
  if (n === 6) stamp(480, 430, 'CONVICTED', c.tc / 0.5, '#c0392b', -0.12, 64);
}, { push: [1.0, 1.04] });
def('vat:commons_mp', c => { dk_commons(c, { pose: 'point' }); dk_tag(640, 70, 'A TREASURY MINISTER, IN PARLIAMENT', dk_cu(c), 28); }, { push: [1.0, 1.06], focus: [640, 400] });
// --- vat_how: the chain of cut-out dealers, the lump hopping right, the tax coin going left ---
function dk_chain(c, n) {
  dk_desk(c.t); const xs = [200, 420, 640, 860, 1080], y = 520, cols = ['#3d5a80', '#6a4a3a', '#4a5a3a', '#5a3d5a', '#3d6a6a'], st = c.t - c.sh.start;
  const gone = n >= 4 ? ease((c.t - c.w('slips')) / 1.4) : 0;
  xs.forEach((x, i) => { if (i === 2 && gone >= 1) return; const gx = i === 2 ? x + gone * 380 : x, gy = i === 2 ? y + gone * 260 : y;
    dk_fig({ x: gx, y: gy, s: 0.55, face: i === 2 && n >= 3 ? -1 : 1, pose: i === 4 && n >= 5 ? 'wave' : 'stand', hair: ['short', 'curly', 'side', 'bald', 'grey'][i], col: cols[i], col2: '#fff', eyes: i === 2 && n >= 3 ? 'sly' : i === 4 && n >= 5 ? 'shut' : 'dot', mouth: i === 4 && n >= 5 ? 'smile' : '', t: c.t + i });
    bigText(gx, gy + 34, ['SELLER', 'DEALER', 'DEALER', 'DEALER', 'BUYER'][i], 18, CREAM); });
  // the gold lump hops left to right along the hands
  const k = Math.min(4, st / 1.6), i0 = Math.floor(k), f = k - i0, hx = i => xs[i] + 30, hy = y - 75;
  const lx = i0 >= 4 ? hx(4) : lerp(hx(i0), hx(i0 + 1), ease(f)), ly = hy - (i0 >= 4 ? 0 : Math.sin(Math.PI * ease(f)) * 90);
  X.save(); X.translate(lx, ly); ell(0, 0, 24, 16); fs('#f2c14e', 2.5); X.restore();
  // the tax coin goes the other way (from the buyer back to the middle dealer)
  if (n >= 2) { const u = n === 2 ? ease(c.tc / 1.0) : 1; let cx = lerp(1080, 640, u), cy = y - 60 - Math.sin(Math.PI * u) * 60;
    if (n >= 4) { cx += gone * 380; cy += gone * 260; } if (gone < 1) coin(cx + 20, cy, 22, 'VAT'); }
  if (n >= 5) { X.save(); X.translate(1170, 400 + Math.sin(c.t * 10) * 6); X.rotate(0.2); rr(-50, -32, 100, 64, 4); fs('#f4efe2', 2); bigText(0, -8, 'TAX', 18, '#2f6b3a', 'center', 'Anton'); bigText(0, 14, 'REFUND', 16, '#2f6b3a', 'center', 'Anton'); X.restore(); }
}
def('vat_how:desk_top', c => {
  const n = dk_n(c); X.save();
  if (n === 1) dk_glide(c, [420, 440, 1.5], [860, 440, 1.5]); else if (n === 2) dk_cam(860, 460, 1.7); else if (n === 3) dk_cam(640, 430, 2.2); else if (n === 4) dk_cam(800, 520, 1.3); else if (n === 5) dk_cam(1000, 440, 1.7);
  dk_chain(c, n); X.restore();
  const T = [['HERE\'S HOW IT WORKED', 'here'], ['EACH ONE CHARGES TAX', 'each'], ['THE TAX COMES BACK', 'sale'], ['ONE COLLECTS THE TAX...', 'collects'], ['...AND SLIPS AWAY', 'slips'], ['CLAIMED BACK AS NORMAL', 'claims']][n];
  dk_tag(640, 70, T[0], n === 0 ? dk_cu(c) : dk_u(c, T[1]), 30);
}, { push: [1.0, 1.04] });
// --- vat_loser: the empty EXCHEQUER square, a tumbleweed, five frauds, £23.5m ---
function dk_tumble(x, y, r, t) { X.save(); X.translate(x, y); X.rotate(t * 3); X.lineWidth = 3; X.strokeStyle = '#b08a5a'; for (let i = 0; i < 7; i++) { X.beginPath(); X.arc(Math.cos(i) * 8, Math.sin(i * 2) * 8, r - i * 3, i, i + 4.5); X.stroke(); } X.restore(); }
def('vat_loser:desk_top', c => {
  const n = dk_n(c); dk_desk(c.t);
  if (n === 0) { X.save(); X.setLineDash([16, 12]); rr(390, 200, 500, 340, 8); X.lineWidth = 5; X.strokeStyle = 'rgba(241,230,200,.8)'; X.stroke(); X.restore();
    bigText(640, 250, 'THE EXCHEQUER', 40, CREAM, 'center', 'Anton'); bigText(640, 290, '(the taxpayer)', 24, 'rgba(241,230,200,.7)');
    dk_tumble(lerp(300, 1000, c.u), 470 - Math.abs(Math.sin(c.t * 5)) * 40, 55, c.t); dk_tag(640, 70, 'THE ONLY ONE WHO LOSES', dk_u(c, 'loses'), 30); return; }
  const k = n === 1 ? 0 : 5; for (let i = 0; i < 5; i++) { const u = n === 2 ? ease((c.tc - i * 0.3) / 0.4) : 1; if (u <= 0) continue;
    const x = 260 + i * 190, y = lerp(760, n === 3 ? 360 : 540, u); dk_fig({ x, y, s: n === 3 ? 0.4 : 0.55, face: 1, pose: 'carry', hair: ['short', 'side', 'bald', 'curly', 'grey'][i], col: ['#3d5a80', '#6a4a3a', '#4a5a3a', '#5a3d5a', '#3d6a6a'][i], eyes: 'sly', t: c.t + i,
      hold: (hx, hy) => { ell(hx + 10, hy + 6, 30, 32); fs('#c9b27a', 2.5); bigText(hx + 10, hy + 10, '£', 26, '#5a4010'); } }); }
  if (n === 2) dk_tag(640, 70, 'FIVE FRAUDS LIKE THIS', dk_u(c, 'five'), 30);
  if (n === 3) { const u = clamp(c.tc / 2.6); X.save(); X.globalAlpha = 0.9; for (let i = 0; i < Math.floor(u * 23); i++) { const g = Math.floor(i / 5), j = i % 5; if (j === 4) line(250 + g * 70 - 6, 470, 250 + g * 70 + 50, 430, 4, '#f1ece0'); else line(250 + g * 70 + j * 12, 420, 250 + g * 70 + j * 12, 480, 4, '#f1ece0'); } X.restore();
    bigText(640, 580, '£' + (23.5 * ease(u)).toFixed(1) + ' MILLION', 76, '#f2c14e', 'center', 'Anton'); dk_tag(640, 70, 'COST THE COUNTRY ABOUT', dk_u(c, 'cost'), 30); }
}, { push: [1.0, 1.05] });
def('vat_loser:commons_mp', c => { dk_commons(c, { paper: 1, hair: 'grey', glasses: 1 }); dk_screen(() => calendar(1120, 150, 1, 'YEAR', '1982')); dk_tag(640, 70, 'A MINISTER TOLD PARLIAMENT', dk_cu(c), 28); }, { push: [1.0, 1.06], focus: [640, 400] });
// --- map_trail: Heathrow -> Kent -> Bristol, then the house in Kent ---
def('map_trail:map_top', c => {
  const n = dk_n(c); X.save(); if (n === 1) { const P0 = mapEurope(...dk_SE)('Kent'); X.restore(); X.save(); dk_cam(P0[0], P0[1], lerp(1.15, 1.5, ease(c.u))); }
  const P = dk_mapSE(c.t), H = P('Heathrow'), K = P('Kent'), B = P('Bristol'), st = c.t - c.sh.start;
  mapPin(H[0], H[1], 'HEATHROW', st / 0.4); mapPin(K[0], K[1], 'KENT', (st - 0.5) / 0.4); mapPin(B[0], B[1], 'BRISTOL', (st - 1.0) / 0.4);
  dotted(H[0], H[1], K[0], K[1], (st - 1.2) / 1.0); dotted(K[0], K[1], B[0], B[1], (st - 2.2) / 1.2);
  if (n === 1) { const u = ease(c.tc / 0.5); X.save(); X.translate(K[0] - 40, K[1] - 95); X.scale(u, u); dk_house(0, 0, 0.9); X.restore(); }
  X.restore();
  if (n === 0) dk_tag(640, 640, 'SOMEONE IN THE MIDDLE', dk_u(c, 'middle'), 30); else dk_tag(640, 640, 'EARLY 1985', dk_u(c, 'early'), 30);
}, { push: [1.0, 1.04] });
def('map_trail:noye_gate', c => { dk_gate(c); dk_tag(640, 70, 'A HOUSE IN KENT, 1985', dk_u(c, 'watching'), 28); }, { push: [1.0, 1.05], focus: [640, 300] });
// --- fordham: a respectful portrait, a police cap; the memorial ---
def('fordham:desk_frame', c => {
  X.fillStyle = '#1c2230'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = -2; i < 16; i++) line(i * 100, -200, i * 100, 540, 2, 'rgba(0,0,0,.15)');
  X.fillStyle = '#3a2618'; X.fillRect(-200, 540, W + 400, 400); X.fillStyle = '#2f5a45'; X.fillRect(-200, 552, W + 400, 400);
  glow(560, 300, 620, 'rgba(255,214,140,A)', 0.32 + 0.02 * Math.sin(c.t * 0.8));
  X.save(); X.translate(560, 330); ell(0, 228, 200, 20); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  rr(-170, -220, 340, 440, 6); fs('#5a3a22'); rr(-150, -200, 300, 400, 3); fs('#efe7d2', 2); rr(-120, -170, 240, 300, 2); fs('#8fa3b4', 2);
  X.save(); rr(-120, -170, 240, 300, 2); X.clip(); person({ x: 0, y: 270, s: 1.2, face: 1, hair: 'short', hairCol: '#3b2a20', col: '#2d3442', col2: '#fff', tie: '#3a4a6a', mouth: 'smile', t: 0 }); X.restore();
  rr(-120, 150, 240, 40, 3); fs('#c9b27a', 2); bigText(0, 171, 'DC JOHN FORDHAM', 22, '#3a2a10'); X.restore();
  // a police cap beside the frame (black-and-white chequered band)
  X.save(); X.translate(900, 560); ell(0, 6, 150, 18); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill(); X.beginPath(); X.ellipse(0, -40, 130, 44, 0, Math.PI, 0); X.lineTo(130, 0); X.lineTo(-130, 0); X.closePath(); fs('#1c2540');
  rr(-110, -40, 220, 34, 4); fs('#fff', 2.5); X.save(); rr(-110, -40, 220, 34, 4); X.clip(); for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { X.fillStyle = '#111'; X.fillRect(-110 + i * 17, -40 + j * 17, 17, 17); } X.restore();
  ell(0, 2, 150, 16); fs('#111'); circ(0, -64, 16); fs('#d8c070', 2); X.restore();
  dk_tag(560, 655, 'HE WAS 45', dk_u(c, '45', 0.5), 26);
}, { push: [1.0, 1.04], focus: [560, 330] });
def('fordham:memorial', c => { dk_memorial(c, false); dk_tag(640, 70, 'A MEMORIAL, SINCE 1987', dk_u(c, 'since', 0.5), 26); }, { push: [1.0, 1.04] });
def('fordham:memorial_wide', c => { dk_memorial(c, true); dk_tag(640, 70, 'IN THE VILLAGE', dk_u(c, 'village', 0.5), 26); }, { push: [1.0, 1.03] });
// --- recipe_ticks: MELT, SELL, BANK ticked; the cash; 4. HIDE IT ---
def('recipe_ticks:desk_top', c => {
  const n = dk_n(c); X.save(); if (n === 0) dk_cam(560, 380, 1.35); else if (n === 2) dk_cam(560, 430, 1.6);
  dk_desk(c.t); dk_bar(950, 230, 1.2, { t: c.t });
  dk_recipe(560, 380, 1.1, -0.04, { ticks: [dk_u(c, 'melted', 0.4), dk_u(c, 'sold', 0.4), dk_u(c, 'banked', 0.4), 0], step4: n === 2 ? dk_u(c, 'hide', 0.8) : 0 });
  if (n >= 1) { const u = ease((c.t - c.w('cash')) / 0.35); if (u > 0) { X.save(); X.translate(950, lerp(-100, 470, u)); dk_pile(0, 0, 1.1, 9); X.restore(); } }
  X.restore();
  if (n === 1) dk_tag(950, 640, 'MILLIONS IN CASH', dk_u(c, 'cash'), 30);
  if (n === 2) dk_tag(640, 650, 'SOMEWHERE TO HIDE', dk_u(c, 'somewhere'), 30);
}, { push: [1.0, 1.04] });
// --- wash: the toy washing machine: PLACE, LAYER, BLEND IN ---
function dk_washSet(c) {   // eye level: the desk edge as a floor, the lamp behind
  X.fillStyle = '#141a24'; X.fillRect(-200, -200, W + 400, H + 400); glow(640, 160, 700, 'rgba(255,214,140,A)', 0.3); deskLamp(1000, 600, 1.6, 0);
  X.fillStyle = '#2f5a45'; X.fillRect(-200, 600, W + 400, 300); X.fillStyle = '#3a2618'; X.fillRect(-200, 690, W + 400, 100);
}
function dk_tumbleNotes(sp, clean, t) { for (let i = 0; i < 5; i++) { const a = sp * 6 + i * 1.26; X.save(); X.translate(Math.cos(a) * 50, -150 + Math.sin(a) * 50); dk_note(0, 0, 0.5, a, !clean); X.restore(); } }
def('wash:desk_top', c => {
  dk_washSet(c); dk_washer(640, 600, 1.1, c.t, { dial: 0, spin: c.t * 0.3, inside: sp => dk_tumbleNotes(sp, false, c.t) });
  dk_tag(640, 70, 'MONEY LAUNDERING', dk_u(c, 'laundering'), 32);
}, { push: [1.0, 1.05], focus: [640, 450] });
def('wash:desk_wash', c => {
  const n = dk_n(c) - 1; dk_washSet(c);
  if (n <= 1) {   // the dirty wad, a big ?, the cut-out shop assistant
    dk_note(560, 560, 2.2, -0.05, true); for (let i = 0; i < 3; i++) { const a = c.t * 3 + i * 2; circ(560 + Math.cos(a) * 120, 430 + Math.sin(a * 1.3) * 30, 4); fs('#222', 0); }
    const q = n === 0 ? ease(dk_u(c, 'useless', 1)) : 1; X.save(); X.translate(560, 330); X.scale(q, q); X.rotate(Math.sin(c.t * 3) * 0.08); bigText(0, 0, '?', 170, '#f2c14e', 'center', 'Anton'); X.restore();
    if (n === 1) { const u = ease(c.tc / 0.5); dk_fig({ x: lerp(1400, 960, u), y: 660, s: 0.9, face: -1, hair: 'bob', hairCol: '#6b3a2a', col: '#c0392b', col2: '#fff', eyes: 'worry', t: c.t }); }
    dk_tag(640, 70, n === 0 ? 'DIRTY MONEY IS USELESS' : 'WHERE DID THAT COME FROM?', n === 0 ? dk_u(c, 'dirty') : dk_u(c, 'someone'), 30); return; }
  if (n === 3) {   // notes go into a bank-slot
    rr(560, 180, 360, 420, 10); fs('#3d4a5a'); rr(600, 220, 280, 60, 6); fs('#1d2a22'); bigText(740, 250, 'BANK', 34, '#7dff9a', 'center', 'Anton'); rr(640, 360, 200, 24, 6); fs('#111');
    const u = (c.tc * 0.9) % 1; X.save(); X.beginPath(); X.rect(-200, 372, W + 400, 600); X.clip(); dk_note(740, lerp(600, 330, ease(u)), 1.2, 0, true); X.restore();
    dk_tag(640, 70, '1. PLACE: INTO A BANK ACCOUNT', dk_u(c, 'system'), 30); return; }
  if (n === 5) {   // ECU: a dotted trail tangles into a knot
    dk_desk(c.t); const u = clamp(c.tc / 2.6); X.save(); X.setLineDash([12, 10]); X.lineWidth = 6; X.strokeStyle = '#f2c14e'; X.beginPath();
    for (let i = 0; i <= 200 * u; i++) { const k = i / 200, x = 200 + k * 880 + Math.sin(k * 40) * 160 * Math.sin(k * Math.PI), y = 360 + Math.cos(k * 33) * 160 * Math.sin(k * Math.PI); i ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke(); X.restore();
    ['£', '£', '£'].forEach((s, i) => { circ(360 + i * 280, 200 + (i % 2) * 330, 30); fs('#f4efe2', 2.5); bigText(360 + i * 280, 201 + (i % 2) * 330, s, 30, '#2d5a27'); });
    dk_tag(640, 70, 'UNTIL THE TRAIL IS HARD TO FOLLOW', dk_u(c, 'until'), 30); return; }
  if (n === 7) {   // the notes fold themselves into a property card
    const u = ease(c.tc / 1.2); for (let i = 0; i < 4; i++) dk_note(lerp(400 + i * 160, 640, u), lerp(420, 400, u), 1.0 * (1 - u * 0.8), (1 - u) * (i - 1.5) * 0.3, false);
    if (u > 0.6) { const v = ease((u - 0.6) / 0.4); X.save(); X.translate(640, 400); X.scale(v, v); dk_property(0, 0, 0.9, -0.03, 0, c.t); X.restore(); }
    dk_tag(640, 70, 'A BUSINESS, A BUILDING', dk_u(c, 'business'), 30); return; }
  // the machine itself: n2 PLACE, n4 LAYER (spin, split), n6 BLEND IN (door opens on clean notes)
  const dial = n === 2 ? 0 : n === 4 ? (c.tc < 0.3 ? 0 : 1) : 2, open = n === 6 ? clamp((c.t - c.w('respectable')) / 0.6) : 0;
  X.save(); if (n === 2) dk_cam(640, 330, 1.7);
  dk_washer(640, 640, 1.2, c.t, { dial, spin: n === 4 ? c.t * 1.4 : c.t * 0.25, door: open, inside: sp => { if (n === 4) for (let i = 0; i < 8; i++) { const a = sp * 6 + i * 0.8; X.save(); X.translate(Math.cos(a) * (30 + i * 8), -150 + Math.sin(a) * (30 + i * 8)); dk_note(0, 0, 0.32, a, true); X.restore(); } else dk_tumbleNotes(sp, n === 6, c.t); } });
  if (n === 6 && open > 0) { X.save(); X.translate(640, 460); for (let i = 0; i < 3; i++) dk_note(-40 + i * 40, -i * 14, 0.8, 0, false); X.restore(); dk_sparkle(640, 450, 120, c.t, 8); }
  X.restore();
  const T = n === 2 ? ['THE DIAL: PLACE', 'first'] : n === 4 ? ['2. LAYER: MOVE IT AROUND', 'move'] : ['3. BLEND IN: CLEAN AND RESPECTABLE', 'finally'];
  dk_tag(640, 70, T[0], Math.max(dk_cu(c), dk_u(c, T[1])), 30);
}, { push: [1.0, 1.05], focus: [640, 420] });
// --- recap: outline, ticked card, stamped bar; prison; the dock; the suitcase packs for Zurich ---
def('recap:desk_top', c => {
  let n = dk_n(c); if (n >= 4) n -= 2; X.save();
  if (n === 0) dk_glide(c, [420, 400, 1.15], [860, 400, 1.15]); else if (n === 1) dk_cam(640, 380, 1.9); else dk_cam(980, 520, 1.6);
  dk_desk(c.t); dk_outline(300, 560, 0.42, 0, c.t); dk_recipe(640, 380, 0.85, -0.04, { ticks: [1, 1, n >= 1 ? 1 : 0, 0] }); dk_bar(990, 260, 1.5, { t: c.t });
  bigText(300, 330, 'STOLEN ✓', 30, '#f2c14e');
  if (n >= 2) { const op = n === 2 ? ease(c.tc / 0.8) : n === 3 ? 1 - ease(c.tc / 0.25) : 0; dk_suitcase(990, 600, 0.9, op, c.t, n === 3 ? 1 : 0, n === 3 ? (c.tc - 0.3) / 0.35 : 0); }
  X.restore();
  if (n === 0) dk_tag(640, 70, 'QUICK RECAP', dk_cu(c), 32);
  if (n === 1) dk_tag(640, 70, 'MELTED, SOLD, BANKED', dk_u(c, 'sold'), 30);
  if (n === 2) dk_tag(640, 70, 'THE MONEY: STILL OUT THERE', dk_u(c, 'money'), 30);
  if (n === 3) dk_tag(640, 70, 'OFF ON HOLIDAY', dk_u(c, 'holiday'), 30);
}, { push: [1.0, 1.04] });
def('recap:cell_door', c => { dk_cells(c); dk_tag(640, 640, 'THE ROBBERS: IN PRISON', dk_u(c, 'prison'), 30); }, { push: [1.0, 1.04] });
def('recap:dock_cu', c => { dk_dock(c, '1986'); dk_tag(640, 70, 'THE HANDLERS: ON THEIR WAY', dk_u(c, 'handlers'), 30); }, { push: [1.0, 1.02] });
// --- suitcase: London -> Zurich; the judgment page; Parry at the bank; £2.7m counted in ---
function dk_toZurich(c, n) {
  const z = n === 0 ? 1 : lerp(1.4, 2.4, ease(c.u)), P0 = mapEurope(1)('Zurich');
  X.save(); if (n !== 0) dk_cam(lerp(500, P0[0], ease(c.u)), lerp(380, P0[1], ease(c.u)), z);
  const P = mapEurope(1); dk_clouds(c.t, 0.25); const L = P('London'), Z = P('Zurich'), st = c.t - c.sh.start;
  mapPin(L[0], L[1], 'LONDON', st / 0.4); mapPin(Z[0], Z[1], n === 0 ? 'ZURICH' : '', (st - 0.6) / 0.4); dotted(L[0], L[1], Z[0], Z[1], (st - 0.4) / 1.4);
  for (let i = 0; i < 4; i++) { const u = ((c.t * 0.45 + i / 4) % 1), x = lerp(L[0], Z[0], u), y = lerp(L[1], Z[1], u) - Math.abs(Math.sin(u * Math.PI * 4)) * 24; cash(x, y, 0.35); }
  if (n !== 0) { const d = clamp(c.tc / 0.8); X.save(); X.translate(Z[0] + 40, Z[1] + 10); X.scale(0.35, 0.35); dk_bank(0, 0, 1, 'ZÜRICH', 0, d); X.restore(); }
  X.restore();
}
def('suitcase:map_europe', c => {
  const n = dk_n(c); dk_toZurich(c, n);
  if (n === 0) dk_tag(640, 70, 'FOR ONCE, WE KNOW THE ROUTE', dk_cu(c), 30); else dk_tag(640, 640, 'PAID INTO A BANK IN ZURICH', dk_u(c, 'zurich', 0.35) > 0 ? dk_u(c, 'zurich') : dk_u(c, 'paid'), 30);
}, { push: [1.0, 1.03] });
def('suitcase:desk_page', c => {
  dk_page(c.t, 'JUDGMENT', ['', '', 'The sum of about £2.7 million in cash', 'was paid into an account in Zurich.', '', ''], 2, clamp(c.tc / 1.4));
  dk_pencil(lerp(300, 820, clamp(c.tc / 1.4)), 300, -0.5); dk_tag(640, 640, 'A COURT LATER SET IT OUT', dk_u(c, 'court'), 28);
}, { push: [1.0, 1.06] });
def('suitcase:parry_cu', c => { dk_parry(c); dk_tag(400, 70, 'GORDON PARRY', dk_u(c, 'gordon'), 28); dk_tag(400, 130, 'LATER JAILED: 10 YEARS (1992)', dk_u(c, 'gordon') - 0.6, 22); }, { push: [1.0, 1.05], focus: [500, 450] });
def('suitcase:desk_top', c => {
  dk_desk(c.t); dk_suitcase(760, 560, 2.0, 1, c.t, clamp(c.tc / 2.4));
  for (let i = 0; i < 3; i++) { const u = ((c.tc * 1.3 + i / 3) % 1); cash(lerp(300, 700 + i * 40, ease(u)), lerp(300, 330, u) - Math.sin(u * Math.PI) * 80, 1.1, u); }
  dk_pile(300, 330, 1.1, 6); dk_screen(() => { rr(880, 110, 320, 90, 10); fs('#20242f', 2.5); bigText(1040, 155, '£' + Math.round(2700000 * ease(clamp(c.tc / 2.2))).toLocaleString('en-GB'), 44, '#f2c14e', 'center', 'Anton'); });
  dk_tag(1040, 240, 'ABOUT', dk_u(c, 'about'), 22);
}, { push: [1.0, 1.04] });
// --- burton: the plain card slides in; the code name types out ---
def('burton:desk_top', c => {
  dk_desk(c.t); const u = ease(c.tc / 0.9); dk_burton(lerp(1500, 640, u), 380, 0.85, -0.05 + (1 - u) * 0.3, dk_u(c, 'button', 0.12), c.t, 0);
  dk_tag(640, 70, 'THE ACCOUNT HAD A CODE NAME', dk_u(c, 'code'), 28);
}, { push: [1.0, 1.04] });
def('burton:desk_card', c => {
  dk_desk(c.t); X.save(); dk_cam(640, 390, 1.35 + 0.1 * c.u); dk_burton(640, 380, 1, -0.05, 6, c.t, 0); X.restore();
  dk_tag(640, 70, 'NOT THE MOST MYSTERIOUS', dk_u(c, 'mysterious'), 28);
}, { push: [1.0, 1.04] });
// --- flip: Cyclops Wharf: bought £2.7m, SOLD £4,250,000; notes sprout ---
def('flip:desk_top', c => {
  const n = dk_n(c); dk_desk(c.t); calendar(260, 230, 1.2, n === 0 ? 'JAN' : '+6 MO.', n === 0 ? '1986' : 'LATER'); 
  const f = n === 0 ? 0 : ease((c.tc - 0.2) / 0.6); dk_property(660, 400, 1.15, -0.03, f, c.t);
  dk_tag(640, 70, n === 0 ? 'SIX MONTHS LATER...' : 'NOT JUST HIDDEN', n === 0 ? dk_u(c, 'six') : dk_u(c, 'hidden'), 30);
}, { push: [1.0, 1.05] });
def('flip:desk_card', c => {
  dk_desk(c.t); X.save(); dk_cam(640, 400, 1.2); const u = clamp(c.tc / 1.2);
  for (let i = 0; i < 10; i++) { const a = i * 0.63 - 0.3, r = 210 + 120 * ease(clamp(u * 1.5 - i * 0.05)); X.save(); X.translate(640 + Math.cos(a) * r * 1.3, 400 + Math.sin(a) * r * 0.85); X.rotate(a + Math.PI / 2 + Math.sin(c.t * 4 + i) * 0.1); cash(0, 0, 0.8); X.restore(); }
  dk_property(640, 400, 1.15, -0.03, 1, c.t); X.restore();
  dk_tag(640, 70, 'TURNING A PROFIT', dk_u(c, 'profit'), 32); dk_tag(1070, 640, '+ £1.55m', dk_u(c, 'profit') - 0.4, 30);
}, { push: [1.0, 1.05] });
// --- lawcase: the law book, the case name, a frozen wallet; the lecture hall ---
function dk_book(x, y, s, open, t) { X.save(); X.translate(x, y); X.scale(s, s); dk_shadow(0, 0, 700, 440, 0.4);
  if (open < 1) { X.save(); X.scale(lerp(0.5, 1, ease(open)), 1); }
  rr(-350, -220, 700, 440, 10); fs('#7a2a22'); rr(-336, -208, 336, 416, 4); fs('#f4efe2', 2.5); rr(0, -208, 336, 416, 4); fs('#f4efe2', 2.5); line(0, -208, 0, 208, 4, 'rgba(0,0,0,.4)');
  bigText(-168, -170, 'THE LAW OF', 22, '#555'); bigText(-168, -140, 'INJUNCTIONS', 28, '#222', 'center', 'Anton');
  for (let i = 0; i < 9; i++) { line(-310, -90 + i * 32, -30 - (i % 3) * 30, -90 + i * 32, 3, 'rgba(0,0,0,.2)'); line(30, -170 + i * 40 + (i > 2 ? 60 : 0), 310 - (i % 2) * 40, -170 + i * 40 + (i > 2 ? 60 : 0), 3, 'rgba(0,0,0,.2)'); }
  if (open >= 1) { const hu = clamp(t); X.fillStyle = 'rgba(255,235,60,.75)'; X.fillRect(24, -82, 290 * hu, 44); bigText(168, -60, "Brink's-Mat v Elcombe", 26, '#222', 'center'); }
  if (open < 1) X.restore(); X.restore(); }
def('lawcase:desk_top', c => {
  const n = dk_n(c); dk_desk(c.t);
  if (n === 3) {   // the wallet frosts over
    X.save(); X.translate(640, 420); X.scale(1.4, 1.4); dk_shadow(0, 0, 300, 200); rr(-150, -100, 300, 200, 22); fs('#6b4a2e'); rr(-150, -100, 300, 90, 22); fs('#5a3d24'); cash(0, -110, 1); 
    const fz = clamp(c.tc / 1.5); X.fillStyle = `rgba(210,235,255,${0.6 * fz})`; rr(-160, -130, 320, 240, 26); X.fill();
    for (let i = 0; i < 10; i++) { const a = i * 0.63; X.save(); X.translate(Math.cos(a) * 130 * fz, Math.sin(a) * 80 * fz); X.rotate(a); X.globalAlpha = fz; for (let k = 0; k < 3; k++) { X.rotate(Math.PI / 3); line(-12, 0, 12, 0, 3, '#eaf6ff'); } X.restore(); } X.restore();
    dk_tag(640, 70, "A JUDGE CAN FREEZE SOMEONE'S MONEY", dk_u(c, 'freeze'), 28); return; }
  const drop = n === 0 ? ease(c.tc / 0.35) : 1, open = n === 0 ? clamp((c.tc - 0.5) / 0.5) : n === 1 ? clamp((c.tc - 0.3) / 0.5) : 1;
  X.save(); if (n === 1) dk_cam(640, 400, 1.0); dk_book(640, lerp(-300, 400, drop), lerp(1.4, 1.0, drop), open, n === 0 ? (c.tc - 1.1) / 0.8 : 1); X.restore();
  if (n === 0) dk_tag(640, 70, 'THAT COURT FIGHT', dk_u(c, 'court'), 30); else dk_tag(640, 70, 'FAMOUS FOR A DIFFERENT REASON', dk_u(c, 'famous'), 30);
}, { push: [1.0, 1.04] });
def('lawcase:desk_page', c => {
  dk_page(c.t, 'LEADING CASES', ['', "Brink's-Mat Ltd v Elcombe (1988)", 'Asking a judge to freeze money:', 'you must tell the court everything.', '', ''], 1, clamp(c.tc / 1.2));
  dk_tag(640, 640, 'A LEADING CASE', dk_u(c, 'leading'), 28);
}, { push: [1.0, 1.06], focus: [560, 250] });
def('lawcase:lecture', c => {
  const n = dk_n(c) - 4;
  if (n === 1) { dk_desk(c.t); X.save(); X.translate(640, 380); X.rotate(-0.06 + Math.sin(c.t * 2) * 0.01); dk_shadow(0, 0, 420, 420); rr(-210, -210, 420, 420, 4); fs('#ffe86b'); bigText(0, -40, 'IMPORTANT!!', 64, '#c0392b', 'center', 'Anton');
    bigText(0, 60, "Brink's-Mat v Elcombe", 30, '#333'); line(-150, 100, 150, 100, 4, '#c0392b'); X.restore(); dk_tag(640, 640, 'STILL ON THE SYLLABUS', dk_u(c, 'england'), 26); return; }
  if (n === 2) { dk_desk(c.t); X.save(); X.translate(640, 380); dk_shadow(0, 0, 760, 500); rr(-380, -250, 760, 500, 6); fs('#f4f1ea'); for (let i = 0; i < 12; i++) line(-360, -210 + i * 38, 360, -210 + i * 38, 1.5, 'rgba(60,110,160,.35)');
    X.save(); X.translate(0, 120); X.scale(0.95, 0.95); X.globalAlpha = 0.85; robber({ x: 0, y: 0, s: 1, face: 1, arms: 'carry', t: c.t, hold: (hx, hy) => goldBar(hx, hy, 0.7) }); X.restore(); X.restore();
    dk_pencil(lerp(820, 760, Math.sin(c.t * 5) * 0.5 + 0.5), 300, -0.6); dk_tag(640, 70, 'THE ROBBERS, IN THEIR WAY...', dk_u(c, 'robbers'), 28); return; }
  X.save(); if (n === 3) dk_cam(640, 360, 1.0); dk_lecture(c, n); X.restore();
  dk_tag(640, 640, n === 0 ? 'LAW STUDENTS...' : '...CONTRIBUTED TO LEGAL EDUCATION', n === 0 ? dk_cu(c) : dk_u(c, 'contributed'), 28);
}, { push: [1.0, 1.04] });
// --- abroad: pins roll off the map; the MP; the squad; the money trail; the Atlantic; seized cash ---
function dk_pinsAway(c, n) {
  const P = mapEurope(1); dk_clouds(c.t, 0.25); const L = P('London'), pins = [[-40, -60], [0, -20], [-60, 20], [20, 40], [-20, 90], [30, -90], [-80, -10]];
  pins.forEach((p, i) => { const leaves = (n === 0 ? i < 2 : i < 5); const t0 = n === 0 ? 0.6 + i * 0.5 : 0.3 + i * 0.45, u = leaves ? clamp((c.tc - t0) / 1.6) : 0;
    const x = L[0] + p[0] + ease(u) * (1100 + i * 40), y = L[1] + p[1] - Math.abs(Math.sin(u * 12)) * 30 * (1 - u) + u * 40, rot = u * 18;
    X.save(); X.translate(x, y); X.rotate(rot * (u > 0 ? 1 : 0)); pin(0, 0, ['#c0392b', '#2c5aa0', '#e0a020'][i % 3]); X.restore(); });
}
def('abroad:map_europe', c => {
  const n = dk_n(c); X.save(); if (n === 2) dk_cam(lerp(560, 640, c.u), 360, lerp(1.2, 1.0, ease(c.u))); else dk_cam(520, 330, 1.3); dk_pinsAway(c, n); X.restore();
  dk_tag(640, 640, n === 0 ? 'NOT EVERYONE WAS CAUGHT' : 'GONE INTO HIDING ABROAD', n === 0 ? dk_u(c, 'everyone') : dk_u(c, 'hiding'), 30);
}, { push: [1.0, 1.03] });
def('abroad:commons_mp', c => { dk_commons(c, { pose: 'point', hair: 'short', hairCol: '#3b2a20' }); dk_screen(() => calendar(1120, 150, 1, 'YEAR', '1995')); dk_tag(640, 70, 'AN MP, IN 1995', dk_u(c, 'mp'), 28); }, { push: [1.0, 1.06], focus: [640, 400] });
def('abroad:squad_wide', c => { dk_squad(c, { ring: 1, world: 1 }); dk_tag(640, 70, "THE TEAM'S WORK WASN'T WASTED", dk_u(c, 'team'), 28); }, { push: [1.0, 1.04] });
def('abroad:desk_top', c => {
  const n = dk_n(c); dk_desk(c.t);
  if (n === 4) {   // the magnifier follows a dotted money trail
    const pts = [[200, 500], [380, 300], [560, 480], [760, 260], [980, 420], [1100, 250]], u = clamp(c.tc / 2.4);
    X.save(); X.setLineDash([14, 10]); X.lineWidth = 6; X.strokeStyle = '#f2c14e'; X.beginPath(); pts.forEach((p, i) => i ? X.lineTo(...p) : X.moveTo(...p)); X.stroke(); X.restore();
    pts.forEach(p => { circ(p[0], p[1], 22); fs('#f4efe2', 2.5); bigText(p[0], p[1] + 1, '£', 22, '#2d5a27'); });
    const k = u * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k)), f = k - i, mx = lerp(pts[i][0], pts[i + 1][0], f), my = lerp(pts[i][1], pts[i + 1][1], f); dk_mag(mx, my, 90);
    dk_tag(640, 640, 'METHODS FOR TRACING MONEY', dk_u(c, 'methods'), 28); return; }
  // n6: a seized stack of cash with a customs tag
  dk_pile(560, 470, 1.6, 12); X.save(); X.translate(820, 420); X.rotate(0.3 + Math.sin(c.t * 2) * 0.05); line(-120, 0, 0, 0, 3); rr(0, -45, 200, 90, 10); fs('#f4efe2'); circ(18, 0, 7); fs('#2f5a45', 2); bigText(110, -14, 'SEIZED', 30, '#a8322a', 'center', 'Anton'); bigText(110, 22, 'CUSTOMS', 18, '#555'); X.restore();
  dk_screen(() => { rr(380, 560, 520, 90, 10); fs('#20242f', 2.5); bigText(640, 605, '£' + (32.5 * ease(clamp(dk_u(c, '32', 1.5)))).toFixed(1) + ' MILLION', 50, '#f2c14e', 'center', 'Anton'); });
  dk_tag(640, 70, 'DRUG MONEY, SEIZED BY 1989', dk_u(c, 'seize'), 28);
}, { push: [1.0, 1.04] });
def('abroad:map_world', c => {
  const n = dk_n(c) === 5 ? 0 : 1, P = dk_world(c.t), L = P('London'), U = P('USA'), M = P('Miami');
  mapPin(L[0], L[1], 'LONDON', 1); dotted(L[0], L[1], U[0], U[1], n === 0 ? c.tc / 1.6 : 1, '#f2c14e');
  [[300, 210], [420, 280], [250, 250]].forEach((p, i) => mapPin(p[0], p[1], '', n === 0 ? (c.tc - 0.4 - i * 0.4) / 0.4 : 1, '#2c5aa0'));
  mapPin(U[0], U[1], n === 1 ? 'UNITED STATES' : '', n === 0 ? (c.tc - 1.6) / 0.4 : 1); mapPin(M[0], M[1], '', n === 0 ? (c.tc - 1.9) / 0.4 : 1);
  if (n === 1) { glow(U[0], U[1] - 30, 120, 'rgba(255,80,60,A)', Math.sin(c.t * 8) > 0 ? 0.8 : 0.2); }
  if (n === 0) dk_tag(640, 640, 'USED AGAINST DRUG TRAFFICKERS', dk_u(c, 'drug'), 28);
}, { push: [1.0, 1.05], focus: [400, 280] });
// --- costa: glide south to Spain; the pin in sunglasses; the beach; the empty boat ---
def('costa:map_europe', c => {
  const n = dk_n(c), M = MAP_E.places.Malaga, u = n === 0 ? ease(c.u) * 0.5 : n === 1 ? 0.5 + ease(c.u) * 0.5 : 1;
  const cx = lerp(0.24, M[0] + 0.02, u), cy = lerp(0.42, M[1] - 0.03, u), z = n === 2 ? lerp(2.2, 3.4, ease(c.u)) : 1.8;
  const P = mapEurope(z, cx, cy); dk_clouds(c.t, 0.2); const S = P('Malaga');
  for (let i = 0; i < 4; i++) { const p = [S[0] - 120 + i * 80, S[1] + 30 + (i % 2) * 18]; X.save(); X.translate(...p); X.scale(z / 3.4, z / 3.4); dk_sunPin(0, 0, 1, c.t + i); X.restore(); }
  mapPin(P('London')[0], P('London')[1], '', 1);
  if (n === 0) dk_tag(640, 70, 'BRITISH FUGITIVES...', dk_u(c, 'fugitives'), 30);
  if (n === 1) dk_tag(640, 70, '...ON THE SPANISH COAST', dk_u(c, 'spanish'), 30);
  if (n === 2) dk_tag(640, 70, "THE 'COSTA DEL CRIME'", dk_u(c, 'costa'), 32);
}, { push: [1.0, 1.02] });
def('costa:costa_beach', c => {
  const n = dk_n(c) - 3; dk_beach(c, n === 1 ? c.tc / 1.4 : 0);
  dk_tag(640, 70, n === 0 ? 'SUNSHINE, SEA VIEWS' : 'SENT HOME? UNLIKELY', n === 0 ? dk_cu(c) : dk_u(c, 'sent'), 30);
}, { push: [1.0, 1.04] });
// --- law: the Act, the judge's hand, DRUGS only, the net over cash, property card and BURTON card, the £26m outline ---
def('law:desk_top', c => {
  const n = dk_n(c); X.save();
  if (n === 1 || n === 2) dk_cam(700, 440, 1.25); else if (n === 3) dk_cam(330, 300, 1.6); else if (n === 6) dk_cam(640, 380, lerp(1.0, 0.9, ease(c.u)));
  dk_desk(c.t);
  const actIn = n === 0 ? ease(c.tc / 0.4) : n === 3 ? ease(c.tc / 0.4) : 1; dk_act(lerp(-200, 330, actIn), 300, 0.75, -0.08);
  if (n >= 5) { dk_property(900, 220, 0.55, 0.04, 0, c.t); dk_burton(1010, 500, 0.4, -0.06, 6, c.t); }
  if (n >= 6) dk_outline(640, 660, 0.45, 0, c.t, false);
  const take = n === 1 ? ease((c.tc - 0.6) / 0.8) : 0;
  dk_pile(620, 470, 1.2, 9); X.save(); X.translate(820, 470); X.beginPath(); X.moveTo(-60, 40); X.quadraticCurveTo(-80, -80, -20, -90); X.lineTo(20, -90); X.quadraticCurveTo(80, -80, 60, 40); X.closePath(); fs('#c9c2ae'); rr(-50, -30, 100, 36, 6); fs('#c0392b', 2); bigText(0, -12, 'DRUGS', 24, '#fff', 'center', 'Anton'); X.restore();
  if (n === 1) { dk_hand(lerp(760, 640, take), lerp(-100, 420, Math.min(1, c.tc / 0.6)), 0.3 * 0 + Math.PI, 0.9, '#1a1a1a', '#f4f1ea'); if (take > 0.5) cash(lerp(640, 680, take), lerp(400, 300, take - 0.5), 1); }
  if (n === 2) { const u = ease(c.tc / 0.8); dk_hand(820, lerp(-100, 380, u), Math.PI, 0.9, '#1a1a1a', '#f4f1ea'); }
  if (n === 4) dk_net(460, 330, 340, 230, clamp(c.tc / 0.5), c.t);
  if (n >= 5) { dk_net(460, 330, 340, 230, 1, c.t); dk_net(150, 100, 1000, 600, n === 5 ? clamp(c.tc / 0.6) : 1, c.t); }
  X.restore();
  const T = [['THE LAW CAUGHT UP', 'law'], ['POWERS TO CONFISCATE PROFITS', 'confiscate'], ['...MAINLY FOR DRUG CASES', 'drug'], ['THE CRIMINAL JUSTICE ACT 1988', 'criminal'], ['ANY SERIOUS CRIME', 'profits'], ['NEW LAUNDERING OFFENCES', 'laundering'], ["BRINK'S-MAT SHOWED WHY", 'shown']][n];
  dk_tag(640, 70, T[0], Math.max(dk_cu(c, 0.35, 0.2) * (n === 0 ? 1 : 0), dk_u(c, T[1])), 30);
}, { push: [1.0, 1.04] });
// --- garden_myth: spades on the map, the patio myth, the 1992 tape, Hatton Garden ---
def('garden_myth:map_top', c => {
  const n = [0, 0, 0, 1, 1, 1, 2][dk_n(c)]; X.save(); if (n === 2) { const L = mapEurope(...dk_SE)('London'); dk_cam(lerp(640, L[0], ease(c.u)), lerp(360, L[1], ease(c.u)), lerp(1, 1.6, ease(c.u))); }
  const P = dk_mapSE(c.t), spots = [[-150, -30], [-60, 20], [40, -60], [100, 0], [-100, -110], [0, -150], [-20, 60]], H = P('Heathrow');
  spots.forEach((p, i) => { const on = n === 0 ? c.tc > i * 0.35 : true; if (on) dk_spade(H[0] + p[0], H[1] + p[1], c.t, i, n >= 1 ? '#1c2540' : '#5a4636'); });
  if (n === 2) { const L = P('London'); spots.forEach((p, i) => dotted(H[0] + p[0], H[1] + p[1], L[0], L[1], (c.tc - i * 0.15) / 1.2, '#f2c14e', 4)); mapPin(L[0], L[1], 'HATTON GARDEN', (c.t - c.w('hatton')) / 0.4); }
  X.restore();
  const T = [['THE POPULAR IDEA', 'popular'], ['POLICE DID DIG UP GARDENS', 'police'], ["LONDON'S JEWELLERY QUARTER", 'hatton']][n];
  dk_tag(640, 640, T[0], dk_u(c, T[1]), 30);
}, { push: [1.0, 1.03] });
def('garden_myth:patio', c => { const n = dk_n(c) - 1; dk_patio(c, n === 1 ? c.tc / 1.0 : 0); dk_tag(640, 70, n === 0 ? 'BURIED UNDER A PATIO?' : 'WAITING FOR A RAINY DAY', n === 0 ? dk_u(c, 'buried') : dk_u(c, 'rainy'), 30); }, { push: [1.0, 1.05], focus: [600, 560] });
def('garden_myth:interview_92', c => { const n = dk_n(c) - 4; dk_interview(c, n === 1); dk_tag(640, 70, n === 0 ? '1992: TWO DEALERS INTERVIEWED' : 'A DIFFERENT STORY', n === 0 ? dk_u(c, 'two') : dk_u(c, 'different'), 28); }, { push: [1.0, 1.05], focus: [640, 500] });
def('garden_myth:hatton_street', c => { dk_hatton(c); dk_tag(640, 70, 'HATTON GARDEN: MELTED, PASSED ON', dk_u(c, 'melted'), 28); }, { push: [1.0, 1.04] });
// --- ledger + receipt: RECOVERED vs NEVER FOUND (a range: estimates vary) ---
function dk_nfColumn(c, mode) {   // the NEVER FOUND page contents. mode: 'range' | 'scribble'
  if (mode === 'range') { bigText(183, -110, '£10m+', 44, '#a8322a', 'center', 'Anton'); bigText(183, -66, 'to', 24, '#555'); bigText(183, -24, '~ £13m', 44, '#a8322a', 'center', 'Anton');
    bigText(183, 30, '(about half the haul?)', 20, '#555'); X.save(); X.translate(183, 100); X.rotate(-0.08); rr(-120, -24, 240, 48, 6); X.lineWidth = 3; X.strokeStyle = '#a8322a'; X.stroke(); bigText(0, 1, 'ESTIMATES VARY', 24, '#a8322a', 'center', 'Anton'); X.restore(); return; }
  if (mode === 'blank') return null;
  const ph = (c.tc % 1.6) / 1.6, txt = ph < 0.5 ? '£10m+' : '~ £13m', w = ph < 0.5 ? clamp(ph * 4) : clamp((ph - 0.5) * 4), er = ph > 0.38 && ph < 0.5;
  bigText(70, -110, txt.slice(0, Math.ceil(txt.length * w)), 44, '#a8322a', 'left', 'Anton'); if (er) { X.fillStyle = 'rgba(242,236,216,.85)'; X.fillRect(60, -140, 230, 60); }
  for (let i = 0; i < 3; i++) { line(50, -40 + i * 34, 300, -44 + i * 34, 3, 'rgba(120,60,60,.35)'); }
  X.save(); X.translate(183, 100); X.rotate(-0.08); rr(-120, -24, 240, 48, 6); X.lineWidth = 3; X.strokeStyle = '#a8322a'; X.stroke(); bigText(0, 1, 'ESTIMATES VARY', 24, '#a8322a', 'center', 'Anton'); X.restore();
  return [200 + Math.sin(c.t * 9) * 60, -100 + Math.cos(c.t * 4) * 10];
}
def('ledger:desk_top', c => {
  const n = dk_n(c); X.save();
  if (n === 1) dk_cam(300, 300, 1.8); else dk_cam(640, 380, lerp(1.0, 1.08, ease(c.u)));
  dk_desk(c.t); dk_outline(1000, 650, 0.32, 0, c.t); dk_recipe(300, 300, 0.75, -0.05, { ticks: n === 0 ? [] : [dk_u(c, 'melt', 0.4), dk_u(c, 'sell', 0.4, c.w('melt')), dk_u(c, 'bank', 0.4), 0], step4: 1 });
  dk_ledger(800, 330, 0.62, { open: n === 0 ? clamp(c.tc / 0.8) : 1, rec: 0 });
  X.restore();
  if (n === 0) dk_tag(640, 70, 'HOW TO SELL THREE TONS OF STOLEN GOLD', dk_u(c, 'sell'), 28);
  else dk_tag(640, 70, 'MELT IT. SELL IT. BANK IT.', dk_u(c, 'melt'), 30);
}, { push: [1.0, 1.04] });
function dk_ledgerView(c, cam, o) { dk_desk(c.t); X.save(); dk_cam(...cam); dk_ledger(640, 380, 1, o); X.restore(); }
def('ledger:desk_ledger', c => {
  dk_ledgerView(c, [640, 380, 1.3], { rec: clamp(c.tc / 2.2), nf: () => { X.save(); X.globalAlpha = 0.35 + 0.15 * Math.sin(c.t * 3); bigText(183, -40, '?', 160, '#a8322a', 'center', 'Anton'); X.restore(); } });
  dk_screen(() => { X.save(); X.translate(1060, 620); dk_recipe(0, 0, 0.45, -0.06, { ticks: [1, 1, 1, dk_u(c, 'hide', 0.5)], step4: 1 }); X.restore(); });
  dk_tag(640, 70, 'HIDE IT IN COMPANIES AND PROPERTY', dk_u(c, 'hide'), 28);
}, { push: [1.0, 1.04] });
def('receipt:desk_ledger', c => {
  const n = dk_n(c); let pen = null;
  const cam = n === 0 ? [lerp(500, 820, ease(c.u)), 380, 1.35] : [820, 335, n === 1 ? lerp(1.5, 1.7, c.u) : 1.75];
  dk_ledgerView(c, cam, { rec: 1, nf: () => { if (n === 2) pen = dk_nfColumn(c, 'scribble'); else if (n >= 1) dk_nfColumn(c, n === 1 ? 'blank' : 'range'); } });
  if (n === 1) { X.save(); dk_cam(...cam); X.translate(640, 380); bigText(183, -60, '?', 140, 'rgba(168,50,42,.55)', 'center', 'Anton'); X.restore(); }
  if (pen) { X.save(); dk_cam(...cam); dk_pencil(640 + pen[0], 380 + pen[1], -0.6); X.restore(); }
  if (n === 4) { const u = ease(c.tc / 1.0); X.save(); dk_cam(...cam); dk_receipt(820 + Math.sin(c.t * 3) * 40 * (1 - u), lerp(-80, 420, u), 1.1, Math.sin(c.t * 2.5) * 0.3 * (1 - u) + 0.08); X.restore(); }
  const T = [['CLAWED BACK THROUGH THE COURTS', 'clawed'], ['A LARGE PART: NEVER FOUND', 'large'], ['ESTIMATES VARY', 'estimates'], ['NOBODY KEPT A RECEIPT', 'nobody']][n === 4 ? 3 : Math.min(n, 3)];
  dk_tag(640, 70, T[0], dk_u(c, T[1]), 30);
}, { push: [1.0, 1.03] });
def('receipt:desk_top', c => {
  dk_desk(c.t); dk_outline(640, 520, 0.85, clamp(c.tc / 1.2), c.t);
  dk_tag(640, 70, 'UP TO HALF THE HAUL', dk_u(c, 'half'), 30); dk_tag(870, 600, '£10m+ TO ~£13m', dk_u(c, 'half') - 0.5, 26);
}, { push: [1.0, 1.04], focus: [640, 450] });
// --- curse: our own headline type, fading; the detective folds the paper ---
def('curse:desk_top', c => {
  const n = dk_n(c); dk_desk(c.t); X.save();
  if (n === 1) dk_cam(640, 260, 1.8); else if (n === 2) dk_cam(640, 230, lerp(2.2, 2.6, ease(c.u)));
  const drop = n === 0 ? ease(c.tc / 0.35) : 1; dk_news(640, lerp(-300, 380, drop), lerp(1.6, 1.25, drop), -0.04, 'THE CURSE OF', "BRINK'S-MAT", 'VIOLENT ENDS FOR MEN LINKED TO THE CASE');
  if (n === 2) { X.fillStyle = `rgba(0,0,0,${0.55 * ease(c.u)})`; X.fillRect(-200, -200, W + 400, H + 400); }
  X.restore();
  if (n === 0) dk_tag(640, 640, 'SEVERAL MEN, VIOLENT ENDS', dk_u(c, 'violent'), 28);
  if (n === 1) dk_tag(640, 640, 'THE PAPERS HAD A NAME FOR IT', dk_u(c, 'papers'), 28);
}, { push: [1.0, 1.04] });
def('curse:squad_wide', c => {
  const fold = ease(c.tc / 1.6);
  dk_squad(c, { front: () => { shadowAt(640, 700, 110); law_det({ x: 640, y: 700, s: 1.05, face: 1, pose: 'carry', hair: 'side', hairCol: '#5a4636', eyes: 'shut', mouth: 'frown', t: c.t,
    hold: (hx, hy) => { X.save(); X.translate(hx - 10, hy - 10); X.scale(1 - fold * 0.55, 1); rr(-60, -45, 120, 90, 3); fs('#efeadb', 2); bigText(0, -24, 'CURSE?', 20, '#111', 'center', 'Anton'); for (let i = 0; i < 3; i++) line(-45, 0 + i * 14, 45, i * 14, 3, 'rgba(0,0,0,.3)'); X.restore(); } }); } });
  dk_tag(640, 70, 'PEOPLE FALL OUT OVER MONEY', dk_u(c, 'fall'), 30);
}, { push: [1.0, 1.05], focus: [640, 420] });
// --- endcard: the next case file: KNIGHTSBRIDGE, 1987 ---
function dk_file(x, y, s, rot, open, t) {   // a case file, top-down; open = the cover slides down a crack, showing a safe-deposit key
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); dk_shadow(0, 0, 560, 400, 0.4);
  rr(-280, -230, 180, 40, 8); fs('#b8975a'); rr(-280, -200, 560, 400, 8); fs('#b8975a'); rr(-266, -186, 532, 120, 4); fs('#1a140e', 0);
  X.save(); X.translate(30, -150); X.rotate(-0.15); glow(0, 0, 110, 'rgba(255,214,120,A)', 0.7 * open); circ(-50, 0, 22); fs('#c9a24a', 2.5); circ(-50, 0, 9); fs('#1a140e', 0); rr(-30, -7, 96, 14, 3); fs('#c9a24a', 2.5); rr(46, 7, 10, 16, 2); fs('#c9a24a', 2); rr(24, 7, 10, 11, 2); fs('#c9a24a', 2);
  rr(-100, 18, 70, 26, 4); fs('#f4efe2', 2); bigText(-65, 31, 'BOX 30', 12, '#333'); X.restore();
  X.save(); X.translate(0, 90 * ease(open)); rr(-280, -200, 560, 400, 8); fs('#d9b97a'); bigText(0, 120, 'CASE FILE', 30, '#5a4020'); line(-200, 150, 200, 150, 2, 'rgba(0,0,0,.3)'); X.restore();
  X.restore(); }
def('endcard:desk_top', c => {
  dk_desk(c.t); const u = ease(c.tc / 0.8); dk_file(lerp(1700, 640, u), 400, 1.0, -0.04 + (1 - u) * 0.2, 0, c.t);
  if (u >= 1) stamp(640, 400, 'KNIGHTSBRIDGE, 1987', (c.tc - 1.0) / 0.4, '#c0392b', -0.1, 50);
  dk_tag(640, 70, 'NEXT TIME', dk_u(c, 'next'), 32);
}, { push: [1.0, 1.04] });
def('endcard:desk_file', c => {
  dk_desk(c.t); X.save(); dk_cam(640, 330, 1.4); const op = ease((c.tc - 0.8) / 1.2); dk_file(640, 400, 1.0, -0.04, op, c.t);
  stamp(640, 400 + 90 * op, 'KNIGHTSBRIDGE, 1987', 1, '#c0392b', -0.1, 50); X.restore();
  dk_tag(640, 70, 'A SAFE DEPOSIT VAULT', dk_u(c, 'safe'), 28); dk_tag(640, 135, 'A ROBBER WHO WALKED IN AS A CUSTOMER', dk_u(c, 'customer'), 26);
}, { push: [1.0, 1.04] });
