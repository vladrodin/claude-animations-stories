// k4_money: Act IV "Nobody Knows" (shots first_reports ledger secret estimates valuers brinksmat judge_figure unlawful biggest). Prefix k4_.
// Mostly the top-down desk (ks_desk): the news-wire, the ledger, price tags, paper houses, valuers' cards, the scales; plus the vault
// after the robbery (ks_vault / ks_boxCU), the queue outside (ks_street o.queue), the judge (ks_judge) and the Flying Squad (ks_squad).
// Numbers spoken become props. Mastheads are invented. No words for named people; one bubble on an unnamed box holder.
// ======================================================================================================================
// HELPERS
// ======================================================================================================================
function k4_cut(c, from = 0) { return clamp((c.tc - from) / Math.max(0.01, c.dur - from)); }
function k4_teleprinter(x, y, t, chatter = 1) {   // the machine's front edge at the top of the desk; paper comes out of the slot at (x, y)
  const sh = chatter * Math.sin(t * 61) * 1.6; X.save(); X.translate(x + sh, 0);
  rr(-330, -200, 660, y + 200, 18); fs('#c9c2ae', 3); rr(-300, y - 120, 600, 70, 8); fs('#a39c88', 2.5);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const down = chatter && rnd(i + r * 12 + Math.floor(t * 14)) < 0.18 ? 2 : 0; circ(-264 + i * 48, y - 104 + r * 32 + down, 12); fs('#3a3a40', 2); }
  rr(-280, y - 20, 560, 14, 4); fs('#2a2a2e', 2); rr(-200, y - 44, 60, 16, 4); fs(chatter && Math.sin(t * 9) > 0 ? '#e8452e' : '#7a2a20', 2);
  bigText(220, y - 36, 'NEWS WIRE', 14, '#5a5448', 'center', 'Anton'); X.restore();
}
function k4_wireLayout(lines) {   // char offset of each line in the joined text
  const off = []; let k = 0; for (const l of lines) { off.push(k); k += l.length; } return { off, tot: k };
}
function k4_hi(x, y, s, rot, lines, i, a, b, u, col = 'rgba(255,220,60,.85)') {   // highlighter over line i, chars a..b, swept by u
  if (u <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.font = `bold 20px ${KS_TYPE}`;
  const l = lines[i], x0 = -226 + X.measureText(l.slice(0, a)).width, x1 = -226 + X.measureText(l.slice(0, b)).width;
  X.globalCompositeOperation = 'multiply'; X.fillStyle = col; rr(x0 - 4, 28 + i * 34 - 15, (x1 - x0 + 8) * clamp(u), 30, 4); X.fill(); X.restore();
}
function k4_hiPhrase(x, y, s, rot, lines, phrase, u, col, typed = 1e9) {   // highlight a phrase that may wrap over several lines, sweeping line by line
  const off = []; let q = 0; for (const l of lines) { off.push(q); q += l.length + 1; } const all = lines.join(' '), st = all.indexOf(phrase); if (st < 0) { console.warn('k4: phrase not on wire', phrase); return; } const en = st + phrase.length;
  let done = 0; lines.forEach((l, i) => { const a = Math.max(st, off[i]) - off[i], b = Math.min(en, off[i] + l.length) - off[i]; const tb = typed - (off[i] - i); if (b <= a) return;
    const n = b - a, k = clamp((u * phrase.length - done) / n); done += n; const bb = Math.min(b, Math.floor(tb)); if (bb > a) k4_hi(x, y, s, rot, lines, i, a, bb, clamp(k * (b - a) / (bb - a)), col); });
}
function k4_typed(t, keys) {   // keys [[time, chars]...] -> chars typed at time t
  if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])); return keys[keys.length - 1][1];
}
function k4_star(x, y, r, col = '#f2c14e') { X.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; X.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } X.closePath(); fs(col, 2.5); }
function k4_latifPhoto(x, y, s, rot, t, o = {}) {   // a polaroid of Latif, a gold star sticker in the corner (o.star 0..1 pops it, o.glint)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 220, 270, 0.35);
  photo(0, 0, 220, 270, (cx, cy) => { X.fillStyle = '#9fb0a8'; X.fillRect(-110, -140, 220, 280); ks_latif({ x: 0, y: cy + 40, s: 0.7, t, eyes: 'dot', mouth: 'smile' }); }, 0, 'LATIF');
  if (o.star > 0) { const k = easeOutBack(clamp(o.star)); X.save(); X.translate(78, -106); X.scale(k, k); X.rotate(0.2); k4_star(0, 0, 34); X.restore();
    if (o.glint) { glow(78, -106, 90, 'rgba(255,230,140,A)', 0.55 * o.glint); glint(92, -122, 1.3 * o.glint, t); } }
  X.restore();
}
function k4_pen(x, y, ang, s = 1, shadow = 0) {   // a fountain pen, nib at (x,y), body along ang
  const body = () => { poly([[0, 0], [30, -10], [38, 0], [30, 10]]); fs('#d8b04a', 2.5); line(6, 0, 30, 0, 1.5); rr(36, -11, 46, 22, 5); fs('#222', 2.5); rr(82, -13, 170, 26, 10); fs('#1d2a44', 2.5); rr(170, -14, 10, 28, 2); fs('#d8b04a', 2); };
  if (shadow) { X.save(); X.translate(x + shadow, y + shadow * 1.2); X.rotate(ang); X.scale(s, s); X.globalAlpha = 0.28; X.fillStyle = '#000'; rr(0, -12, 252, 24, 10); X.fill(); X.restore(); }
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); body(); X.restore();
}
function k4_qPts(cx, cy, S) {   // the path of a hand-written question mark: hook + stem
  const r = S * 0.2, cy0 = cy - S * 0.25, P = [[cx - r * 1.05, cy0 + r * 0.15]];
  for (let k = 0; k <= 40; k++) { const a = Math.PI * (1 + k / 40 * 1.5); P.push([cx + Math.cos(a) * r, cy0 + Math.sin(a) * r * 1.05]); }
  for (let k = 1; k <= 10; k++) P.push([cx, cy0 + r * 1.05 + k / 10 * S * 0.16]); return P;
}
function k4_qmark(cx, cy, S, u, col = '#1d2a5a') {   // draws the ? up to u (0..1); returns the pen tip
  const P = k4_qPts(cx, cy, S), k = clamp(u / 0.82), n = Math.max(1, Math.floor(k * (P.length - 1)));
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = S * 0.065; X.strokeStyle = col; X.beginPath(); X.moveTo(...P[0]); for (let i = 1; i <= n; i++) X.lineTo(...P[i]); if (u > 0) X.stroke(); X.restore();
  const dot = [cx, cy - S * 0.25 + S * 0.2 * 1.05 + S * 0.3]; if (u >= 0.9) { circ(dot[0], dot[1], S * 0.045 * clamp((u - 0.9) / 0.08)); fs(col, 0); }
  return u >= 0.86 ? dot : P[n];
}
function k4_priceTag(x, y, s, rot, who, amt, o = {}) {   // a big manila price tag: WHO on top, an optional sub line (AT LEAST), the amount
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.save(); X.fillStyle = 'rgba(0,0,0,.32)'; X.translate(o.sh ?? 10, (o.sh ?? 10) * 1.2); poly([[-170, -90], [125, -90], [170, 0], [125, 90], [-170, 90]]); X.fill(); X.restore();
  poly([[-170, -90], [125, -90], [170, 0], [125, 90], [-170, 90]]); fs(o.col || '#e8d6a8', 3);
  circ(126, 0, 11); fs('#c9b080', 2.5); X.beginPath(); X.moveTo(134, 0); X.quadraticCurveTo(200, -40, 240, 10); X.lineWidth = 3; X.strokeStyle = '#8a7a5a'; X.stroke();
  ks_fit(-24, -58, who, 250, 30, '#5a2e22', 'Anton'); line(-150, -36, 102, -36, 2, 'rgba(90,46,34,.35)');
  if (o.sub) { bigText(-24, -12, o.sub, 24, '#a8322a', 'center', 'Anton'); if (o.subU) line(-90, 4, lerp(-90, 42, clamp(o.subU)), 4, 3, '#a8322a'); }
  ks_fit(-24, o.sub ? 44 : 30, amt, 260, o.sub ? 64 : 84, '#1b1c26', 'Anton'); X.restore();
}
function k4_drop(now, t0) {   // a prop landing on the desk: null before t0, then {k: scale, sh: shadow offset, slap}
  if (now < t0) return null; const u = (now - t0) / 0.28;
  if (u < 1) return { k: lerp(1.7, 1, u * u), sh: lerp(46, 10, u * u), slap: 0 };
  const v = now - t0 - 0.28; return { k: 1 + 0.04 * Math.sin(v * 26) * Math.exp(-v * 9), sh: 10, slap: clamp(1 - v / 0.3) };
}
function k4_slap(x, y, w, h, k) {   // little puff lines around a landed prop
  if (k <= 0) return; X.save(); X.globalAlpha = k; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3, d = 1 + (1 - k) * 0.5;
    line(x + Math.cos(a) * w * 0.55 * d, y + Math.sin(a) * h * 0.55 * d, x + Math.cos(a) * w * 0.7 * d, y + Math.sin(a) * h * 0.7 * d, 4, 'rgba(255,240,200,.8)'); } X.restore();
}
function k4_band(x, y, s, rot, torn = 0, t = 0) {   // a paper band from a bundle of notes, torn
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const half = (dx, r) => { X.save(); X.translate(dx, 0); X.rotate(r); rr(-90, -22, 180, 44, 2); fs('#efe2b8', 2.5); line(-80, -12, 80, -12, 2, '#a0784a'); line(-80, 12, 80, 12, 2, '#a0784a'); X.restore(); };
  if (!torn) { half(0, 0); bigText(0, 2, '£1,000', 22, '#6a4a20', 'center', 'Anton'); }
  else { half(-110, -0.08 + Math.sin(t * 2) * 0.02); X.save(); X.translate(-110, 0); bigText(0, 2, '£1,0', 22, '#6a4a20', 'center', 'Anton'); X.restore();
    half(110, 0.12 + Math.sin(t * 3.1) * 0.05); X.save(); X.translate(110, 0); X.rotate(0.12); bigText(-10, 2, '00', 22, '#6a4a20', 'center', 'Anton'); X.restore(); }
  X.restore();
}
function k4_parcel(x, y, s, t) {   // a small brown-paper parcel with string: no name, no label
  X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.35)'; rr(-100, -40, 210, 120, 6); X.fill();
  rr(-110, -60, 200, 110, 6); fs('#b08a5a', 3); line(-10, -60, -10, 50, 4, '#e8dcc0'); line(-110, -5, 90, -5, 4, '#e8dcc0'); circ(-10, -5, 9); fs('#e8dcc0', 2);
  rr(10, 14, 70, 26, 3); fs('#f4efe2', 2); line(18, 28, 72, 28, 1.5, 'rgba(0,0,0,.15)'); X.restore();
}
function k4_dust(t, x0, y0, w, h, n = 14, a = 0.35) { for (let i = 0; i < n; i++) { const yy = y0 + h - ((t * 18 + rnd(i + 9) * h) % h), xx = x0 + rnd(i * 3) * w + Math.sin(t * 0.7 + i) * 18; circ(xx, yy, 1.5 + rnd(i) * 2); fs(`rgba(255,240,200,${a * Math.sin(Math.PI * (y0 + h - yy) / h)})`, 0); } }
// the box close-up after the robbery: door hanging open, the empty steel tray inside, the blank name card above
function k4_boxOpen(c, o = {}) {
  const t = c.t, sw = 0.92 + 0.04 * Math.sin(t * 1.3);
  ks_boxCU(t, { num: ' ', open: sw, neighbours: (dx, dy) => ({ open: (dx + dy * 3 + 9) % 3 === 0 ? 1 : 0, lit: 0 }), front: () => {
    X.save(); X.translate(640, 360);
    rr(-210, -150, 470, 300, 4); fs('#14171d', 2); poly([[-210, 150], [260, 150], [300, 190], [-250, 190]]); fs('#2a2f37', 2);
    rr(-170, 40, 400, 100, 4); fs('#6d747e', 3); rr(-160, 50, 380, 80, 3); fs('#4a5058', 2);   // the empty tray
    glow(100, -40, 280, 'rgba(255,214,140,A)', 0.12 + 0.03 * Math.sin(t * 2));
    if (o.inside) o.inside();
    X.restore();
    X.save(); X.translate(640, 140); rr(-110, -30, 220, 60, 4); fs('#c9a24a', 3); rr(-98, -20, 196, 40, 2); fs('#f4efe2', 2); bigText(-80, 1, 'NAME:', 18, '#555', 'left', 'Anton'); line(-10, 10, 86, 10, 2, 'rgba(0,0,0,.35)'); X.restore();
    k4_dust(t, 360, 160, 560, 400, 16, 0.4);
    if (o.front) o.front();
  } });
}
// ======================================================================================================================
// FIRST REPORTS: the news-wire
// ======================================================================================================================
const K4_WIRE = ['ROBBERS HANDCUFFED THREE', 'SECURITY GUARDS AND THE', 'VAULT MANAGER. NOBODY WAS', 'HURT. A SCOTLAND YARD', 'DETECTIVE CALLED THE JOB', '"WELL-PLANNED AND', 'WELL-THOUGHT OUT."'];
// only these exact source phrases are readable on the K4_WIRE lines; every other word types as an unreadable bar
const K4_KEEP = ['HANDCUFFED THREE SECURITY GUARDS AND THE VAULT MANAGER', 'NOBODY WAS HURT', 'WELL-PLANNED AND WELL-THOUGHT OUT'];
function k4_keepMask(lines) {   // per line, per char: true = readable
  const off = []; let q = 0; for (const l of lines) { off.push(q); q += l.length + 1; } const all = lines.join(' '), keep = new Array(all.length).fill(false);
  for (const ph of K4_KEEP) { const st = all.indexOf(ph); if (st >= 0) for (let k = st; k < st + ph.length; k++) keep[k] = true; }
  return lines.map((l, i) => [...l].map((ch, j) => i >= K4_WIRE.length || keep[off[i] + j] || !/[A-Z0-9]/.test(ch)));
}
function k4_wireStrip(x, y, s, rot, lines, u = 1, t = 0) {   // ks_wire with the unsourced words typed as grey bars
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); const n = lines.length, h = 60 + n * 34; ks_shadow(0, h / 2 - 30, 520, h, 0.3);
  rr(-260, -30, 520, h, 2); fs('#f6efd2', 2.5); for (let i = 0; i < h / 20; i++) { circ(-246, -20 + i * 20, 4); fs('#3a5a45', 0); circ(246, -20 + i * 20, 4); fs('#3a5a45', 0); }
  bigText(-226, -6, 'UPI  LONDON', 16, '#555', 'left', KS_TYPE); const tot = lines.join('').length, mask = k4_keepMask(lines); let left = Math.floor(tot * clamp(u));
  lines.forEach((l, i) => { const k = Math.max(0, Math.min(l.length, left)); left -= l.length; X.font = `bold 20px ${KS_TYPE}`; const px = j => X.measureText(l.slice(0, j)).width;
    let a = 0; while (a < k) { const m = mask[i][a]; let b = a; while (b < k && mask[i][b] === m) b++;
      if (m) bigText(-226 + px(a), 28 + i * 34, l.slice(a, b), 20, '#1d1d22', 'left', KS_TYPE);
      else { X.font = `bold 20px ${KS_TYPE}`; const x0 = -226 + px(a), x1 = -226 + px(b); rr(x0, 28 + i * 34 - 6, Math.max(6, x1 - x0 - 2), 12, 4); X.fillStyle = 'rgba(60,60,70,.32)'; X.fill(); }
      X.font = `bold 20px ${KS_TYPE}`; a = b; }
    if (k > 0 && k < l.length && Math.sin(t * 20) > 0) { X.font = `bold 20px ${KS_TYPE}`; rr(-226 + X.measureText(l.slice(0, k)).width + 2, 18 + i * 34, 10, 20, 0); fs('#1d1d22', 0); } });
  X.restore();
}
const K4_WIRE2 = K4_WIRE.concat(['-- SOME BOX HOLDERS WERE', 'BELIEVED TO BE HIDING', 'MONEY FROM THE TAXMAN.']);
const K4_WX = 470, K4_WY = 150;
function k4_wireChars(t) {   // how much of the wire has typed by time t (it types along with the narration)
  const all = K4_WIRE.join(''), at = s => all.indexOf(s) + s.length;
  return k4_typed(t, [[471.95, 0], [472.9, at('ROBBERS ')], [476.0, at('MANAGER.')], [477.45, at('HURT.')], [482.4, at('DETECTIVE')], [483.5, at('JOB')], [485.5, all.length]]);
}
function k4_wireDesk(c, o = {}) {   // the desk with the machine, the wire sheet, and (o.photo) Latif's polaroid
  const t = c.t; ks_desk(t);
  if (o.photo) o.photo();
  const lines = o.lines || K4_WIRE, typed = o.typed ?? k4_wireChars(t), tot = lines.join('').length, y = o.y ?? K4_WY;
  k4_wireStrip(K4_WX, y, 1, -0.015, lines, typed / tot, t);
  if (o.hi) o.hi(y);
  k4_teleprinter(K4_WX, 112, t, o.chatter ?? (typed < tot ? 1 : 0));
}
function k4_photoState(c) { const t = c.t, inT = 478.45, x = lerp(1500, 990, ease((t - inT) / 0.7)), star = (t - c.w('latif')) / 0.35; return { x, star, t }; }
def('first_reports:desk_top', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) {   // the sheet chatters out of the machine
    const y = lerp(-180, K4_WY, ease(c.tc / 3.6)); k4_wireDesk(c, { y, typed: 0, chatter: 1 });
    ks_tag(1010, 150, 'TWO DAYS LATER', ks_u(c, 'two'), 30); ks_tag(1010, 236, 'AMERICAN NEWS AGENCY', ks_u(c, 'american'), 26);
    return;
  }
  const ps = k4_photoState(c), glintK = n === 2 ? 0.6 + 0.4 * Math.sin(t * 5) : 0;
  X.save(); if (n === 2) { const k = ease(c.u); ks_cam(lerp(640, 900, k), lerp(360, 340, k), lerp(1, 1.4, k)); }
  k4_wireDesk(c, { photo: () => k4_latifPhoto(ps.x, 350, 1, 0.07, t, { star: n === 2 ? 1 : ps.star, glint: glintK }),
    hi: y => { k4_hiPhrase(K4_WX, y, 1, -0.015, K4_WIRE, 'HANDCUFFED THREE SECURITY GUARDS AND THE VAULT MANAGER', 1); k4_hiPhrase(K4_WX, y, 1, -0.015, K4_WIRE, 'NOBODY WAS HURT', 1);
      if (t > 477.86) k4_hiPhrase(K4_WX, y, 1, -0.015, K4_WIRE, '"WELL-PLANNED AND WELL-THOUGHT OUT."', 1, 'rgba(120,200,255,.6)'); } });
  if (n === 1) { const u = clamp((t - c.w('only')) / 0.8); dotted(470, 248, lerp(470, 870, u), lerp(248, 300, u), u, '#c0392b', 5); if (u >= 1) { circ(870, 300, 8); fs('#c0392b', 0); } }
  else { dotted(470, 248, 870, 300, 1, '#c0392b', 5); }
  X.restore();
  if (n === 1) ks_tag(990, 590, 'THE MANAGER', ks_u(c, 'latif') - 0.6, 28);
}, { push: [1, 1.03] });
def('first_reports:wire_cu', c => {
  const t = c.t, n = ks_n(c), foc = [[[420, 190, 2.3], [470, 190, 2.3]], [[470, 220, 1.85], [470, 222, 1.95]], [[470, 250, 2.2], [500, 256, 2.25]], [[470, 330, 1.9], [500, 334, 2.0]]][Math.min(n, 3)];
  const k = ease(c.u); X.save(); ks_cam(lerp(foc[0][0], foc[1][0], k), lerp(foc[0][1], foc[1][1], k), lerp(foc[0][2], foc[1][2], k));
  k4_wireDesk(c, { hi: y => {
    if (n >= 1) k4_hiPhrase(K4_WX, y, 1, -0.015, K4_WIRE, 'HANDCUFFED THREE SECURITY GUARDS AND THE VAULT MANAGER', n === 1 ? (t - c.w('three') + 0.4) / 2.4 : 1, undefined, k4_wireChars(t));
    if (n >= 2) k4_hiPhrase(K4_WX, y, 1, -0.015, K4_WIRE, 'NOBODY WAS HURT', n === 2 ? (t - c.w('nobody')) / 0.7 : 1);
    if (n >= 3) k4_hiPhrase(K4_WX, y, 1, -0.015, K4_WIRE, '"WELL-PLANNED AND WELL-THOUGHT OUT."', (t - c.w('well')) / 1.6, 'rgba(120,200,255,.6)'); } });
  X.restore();
  if (n === 1) ks_tag(1060, 120, '3 GUARDS + 1 MANAGER', ks_u(c, 'manager'), 28);
  if (n === 3) ks_tag(1040, 110, 'SCOTLAND YARD', ks_u(c, 'scotland'), 28);
}, { push: [1, 1] });
// ======================================================================================================================
// LEDGER: STOLEN = ?
// ======================================================================================================================
const K4_LX = 640, K4_LY = 380, K4_QX = K4_LX - 183, K4_QY = K4_LY + 30, K4_QS = 300;
function k4_ledgerDesk(c, o = {}) {
  ks_desk(c.t); ks_ledger(K4_LX, K4_LY, 1, { title: 'STOLEN', rows: [] });
  X.save(); X.translate(K4_LX, K4_LY); bigText(183, -186, 'NOTES', 28, 'rgba(47,107,58,.7)', 'center', 'Anton'); X.restore();
  if (o.q !== undefined) k4_qmark(K4_QX, K4_QY, K4_QS * (o.qs || 1), o.q, o.qcol);
}
def('ledger:desk_top', c => {
  const t = c.t, hov = Math.sin(t * 2.2) * 8;
  k4_ledgerDesk(c); k4_pen(1000 + hov, 560, -0.5, 1, 22 + hov * 0.3);
  if (ks_n(c) === 1) { ks_tag(K4_QX, K4_QY + 140, 'EMPTY', ks_u(c, 'obvious'), 28); }
}, { push: [1, 1.06], focus: [K4_QX, K4_QY] });
def('ledger:ledger_cu', c => {
  const t = c.t, n = ks_n(c); X.save(); ks_cam(K4_QX + 20, K4_QY - 30, 1.7);
  if (n === 0) { k4_ledgerDesk(c); const bob = Math.sin(t * 5) * 6, tip = [K4_QX - 10 + Math.sin(t * 1.7) * 30, K4_QY - 60 + bob]; k4_pen(tip[0], tip[1], -0.6, 1, 18 + bob * 0.6); }
  else { const u = clamp((t - c.w('nobody') - 0.05) / 0.95); ks_desk(t); ks_ledger(K4_LX, K4_LY, 1, { title: 'STOLEN', rows: [] }); const tip = k4_qmark(K4_QX, K4_QY, K4_QS, u); k4_pen(tip[0], tip[1], -0.6, 1, u < 1 ? 6 : 16); }
  X.restore();
}, { push: [1, 1.04], focus: [640, 360] });
// ======================================================================================================================
// SECRET: the vault after the robbery, the queue outside
// ======================================================================================================================
function k4_officer(x, y, s, t, o = {}) { person(Object.assign({ x, y, s, t, face: -1, pose: 'write', hair: 'cap', col: '#1f2a44', col2: '#e8e2d3', tie: '#111', badge: '#d8c070', legCol: '#1a2034', eyes: 'down',
  hold: (hx, hy) => { rr(hx - 18, hy - 30, 36, 46, 3); fs('#f4efe2', 2); line(hx - 10, hy - 18, hx + 10, hy - 18, 2, 'rgba(0,0,0,.3)'); line(hx - 10, hy - 8, hx + 8, hy - 8, 2, 'rgba(0,0,0,.3)'); } }, o)); }
def('secret:vault_wide', c => {
  const t = c.t, v = { smashed: 1, debris: 1 };
  ks_vault(t, Object.assign(v, { behind: () => {
    const p1 = ks_vaultAt(lerp(-260, -60, c.u), 1.7, v); shadowAt(p1.x, p1.y, 110 * p1.s); ks_holder({ x: p1.x, y: p1.y, s: p1.s, walk: 1, face: 1, t, eyes: 'worry', mouth: 'o', hold: (hx, hy) => { line(hx, hy, hx, hy + 14, 2, '#c9a24a'); rr(hx - 5, hy + 12, 10, 18, 2); fs('#c9a24a', 1.5); } }, 0);
    const p2 = ks_vaultAt(250, 1.45, v); shadowAt(p2.x, p2.y, 110 * p2.s); k4_officer(p2.x, p2.y, p2.s, t);
  } }));
  ks_tag(640, 90, 'PRIVACY = THE PRODUCT', ks_u(c, 'privacy'), 30);
}, { push: [1, 1.08], focus: [640, 330] });
def('secret:box_cu', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) k4_boxOpen(c, { inside: () => { bigText(40, -40, '?', 120, 'rgba(240,230,200,.25)', 'center', 'Anton'); } });
  else k4_boxOpen(c, { inside: () => { k4_band(40, 70, 1.35, -0.05, 1, t); } });
  if (n === 0) ks_tag(1040, 620, 'CONTENTS: UNKNOWN', ks_u(c, 'what') , 26);
}, { push: [1.0, 1.06], focus: [640, 380] });
def('secret:vault_high', c => {
  const t = c.t, v = { smashed: 1, debris: 1, high: true };
  ks_vault(t, Object.assign(v, { behind: () => {
    const R = [[-430, 1.8, 0, 0.8], [-380, 2.3, 2, 0], [-300, 2.8, 3, 0.6], [-150, 2.05, -1, 0]];
    R.slice().sort((a, b) => b[1] - a[1]).forEach(([xw, z, i, up], k) => { const p = ks_vaultAt(xw, z, v); shadowAt(p.x, p.y, 110 * p.s);
      if (i < 0) { k4_officer(p.x, p.y, p.s, t); return; }
      ks_holder({ x: p.x, y: p.y, s: p.s, face: xw < -350 ? 1 : -1, t: t + k, eyes: 'worry', mouth: i === 2 ? 'o' : 'frown', pose: up ? 'handsUp' : 'stand', up: up ? 0.55 + 0.1 * Math.sin(t * 2 + k) : 0 }, i); });
  } }));
  ks_tag(930, 260, 'NEVER EVEN TRACED', ks_u(c, 'traced'), 30);
  ks_tag(930, 330, 'NOBODY CAME', ks_u(c, 'traced') - 1.2, 24);
}, { push: [1, 1.05], focus: [640, 300] });
def('secret:street_wide', c => {
  const t = c.t, nx = lerp(1360, 1185, ease(c.tc / 2.6));
  ks_street(t, { queue: 6, notice: 0, pave: () => {
    shadowAt(700, 562, 60); person({ x: 712, y: 562, s: 0.56, face: 1, t, hair: 'cap', col: '#1f2a44', col2: '#e8e2d3', tie: '#111', badge: '#d8c070', legCol: '#1a2034' });
    shadowAt(nx, 562, 60); ks_holder({ x: nx, y: 562, s: 0.56, face: -1, walk: nx > 1188 ? 1 : 0, t, eyes: 'worry' }, 4);
  } });
  ks_tag(300, 120, 'THE QUEUE', ks_u(c, 'queue'), 30);
  ks_bub(c, 0.9, 1000, 330, ['What was in yours?'], { tail: [905, 420], s: 0.85 });
}, { push: [1, 1.04], focus: [900, 500] });
def('secret:desk_top', c => {
  const t = c.t, all = K4_WIRE2.join(''), base = K4_WIRE.join('').length, typed = lerp(base, all.length, clamp((t - 499.8) / 1.8));
  X.save(); const k = ease(c.u); ks_cam(lerp(640, 560, k), lerp(360, 420, k), lerp(1, 1.3, k));
  k4_wireDesk(c, { lines: K4_WIRE2, typed, chatter: typed < all.length ? 1 : 0, photo: () => k4_latifPhoto(990, 350, 1, 0.07, t, { star: 1 }),
    hi: y => k4_hiPhrase(K4_WX, y, 1, -0.015, K4_WIRE2, 'HIDING MONEY FROM THE TAXMAN', (t - c.w('believed')) / 0.7, 'rgba(255,150,110,.7)') });
  X.restore();
  ks_tag(1040, 110, 'THE SAME AGENCY', ks_u(c, 'same'), 28);
}, { push: [1, 1] });
// the ledger's question mark, bigger (inside the secret shot)
def('secret:ledger_cu', c => {
  const t = c.t, g = ease((t - c.w('biggest')) / 0.5); X.save(); ks_cam(K4_QX + 20, K4_QY - 30, lerp(1.5, 1.25, ease(c.u)));
  ks_desk(t); ks_ledger(K4_LX, K4_LY, 1, { title: 'STOLEN', rows: [] });
  X.save(); X.translate(K4_QX, K4_QY); X.scale(1 + 0.45 * g, 1 + 0.45 * g); X.translate(-K4_QX, -K4_QY); k4_qmark(K4_QX, K4_QY, K4_QS * 1.25, 1, g > 0 ? '#a8322a' : '#1d2a5a'); X.restore();
  k4_pen(1040, 560 + Math.sin(t * 2) * 6, -0.5, 1, 20);
  X.restore();
  ks_tag(1000, 120, 'NOT ASKING QUESTIONS', ks_u(c, 'not'), 26);
}, { push: [1, 1] });
// ======================================================================================================================
// ESTIMATES: £30m, £40m, AT LEAST £16m; ~700 homes
// ======================================================================================================================
const K4_TAGS = {   // [who, value, sub, drop time, scattered x,y,rot, sorted x]
  police: { who: 'POLICE', v: 30, drop: 509.53, at: [380, 250, -0.08], so: 640 },
  viccei: { who: 'VICCEI', v: 40, drop: 517.25, at: [900, 240, 0.07], so: 985 },
  pros: { who: 'PROSECUTION', v: 16, sub: 'AT LEAST', drop: 518.94, at: [650, 500, -0.03], so: 300 } };
function k4_amt(c, id) { const t = c.t; if (id === 'police') return t < c.w('thirty') ? '£ ?' : '£' + Math.max(1, Math.round(30 * ease((t - c.w('thirty')) / 0.5))) + 'm';
  if (id === 'viccei') return t < c.w('forty') - 0.3 ? '£ ?' : '£40m'; return t < c.w('sixteen') ? '£ ?' : '£16m'; }
function k4_tagsAt(c, mode, only) {   // mode: 'drop' (as they land), 'swap' (shuffling to sorted), 'sorted'
  const t = c.t, sw = mode === 'swap' ? ease(c.u) : mode === 'sorted' ? 1 : 0;
  for (const id of ['pros', 'police', 'viccei']) { if (only && !only.includes(id)) continue; const T = K4_TAGS[id], d = k4_drop(t, T.drop); if (!d) continue;
    const ss = 0.62 + T.v / 40 * 0.5, sx = T.so, sy = 470 - 90 * ss + (mode === 'sorted' ? Math.sin(t * 1.4 + T.v) * 3 : 0);
    const x = lerp(T.at[0], sx, sw), y = lerp(T.at[1], sy, sw) - Math.sin(Math.PI * sw) * 120 * (id === 'police' ? -1 : 1), rot = lerp(T.at[2], 0, sw), s = lerp(id === 'pros' ? 0.82 : 1, ss, sw);
    k4_priceTag(x, y, s * d.k, rot, T.who, k4_amt(c, id), { sub: T.sub, subU: id === 'pros' ? (t - c.w('minimum')) / 0.5 : 0, sh: d.sh });
    k4_slap(x, y, 340 * s, 180 * s, d.slap); }
}
def('estimates:desk_top', c => {
  const t = c.t, n = ks_n(c); ks_desk(t);
  if (n === 0) { k4_tagsAt(c, 'drop'); ks_tag(640, 640, 'THE LOSSES', ks_u(c, 'losses'), 28); return; }
  if (n === 1) {   // a street of paper houses unrolls across the desk
    const k = ease(c.u * 1.15); X.save(); ks_cam(lerp(560, 640, k), lerp(330, 380, k), lerp(1.2, 1, k)); ks_desk(t); k4_tagsAt(c, 'drop', ['police']);
    const cols = 16, rows = 4, shown = clamp((t - c.w('seven') + 0.1) / 2.2) * cols * rows;
    for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) { const j = i * rows + r; if (j >= shown) continue; const pop = clamp(shown - j); ks_paperHouse(170 + i * 62 + (r % 2) * 22, 440 + r * 62, 0.62 * easeOutBack(pop), ['#e8dcc0', '#e2d6b8', '#eee4cc'][j % 3]); }
    X.restore(); counter(640, 664, 700, (t - c.w('seven')) / 1.6, 46, '#f2c14e', '≈ ', ' AVERAGE HOMES');
    return;
  }
  if (n === 2) { k4_tagsAt(c, 'swap'); return; }
  k4_tagsAt(c, 'sorted');
  const u = (t - c.w('two')) / 0.5; if (u > 0) { const a = ease(u); dotted(300, 570, lerp(300, 985, a), 570, a, '#f2c14e', 5); ks_tag(640, 625, 'HIGHEST = 2.5 × LOWEST', u - 0.5, 28); }
  ks_tag(640, 90, 'TAKE YOUR PICK', ks_u(c, 'pick'), 30);
}, { push: [1, 1.03] });
def('estimates:tag_cu', c => {
  const t = c.t, n = ks_n(c), id = ['police', 'viccei', 'pros'][Math.min(n, 2)], T = K4_TAGS[id];
  X.save(); const k = ease(c.u); ks_cam(T.at[0] - 20, T.at[1], lerp(1.9, 1.75, k)); ks_desk(t); k4_tagsAt(c, 'drop'); X.restore();
  if (id === 'viccei') ks_tag(220, 640, 'HIS OWN FIGURE', ks_u(c, 'nearer'), 26);
}, { push: [1, 1] });
// ======================================================================================================================
// VALUERS: the recovered jewellery, AUCTION £2.5m, x3, OWNERS' CLAIMS
// ======================================================================================================================
function k4_jewels(x, y, s, t) {   // a heap of recovered jewellery on a velvet cloth
  X.save(); X.translate(x, y); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; ell(14, 16, 250, 150); X.fill(); ell(0, 0, 250, 150); fs('#4a1a2a', 3); ell(0, 0, 226, 128); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.08)'; X.stroke();
  for (let i = 0; i < 22; i++) { const a = rnd(i) * 6.28, d = 30 + rnd(i + 5) * 110, px = Math.cos(a) * d * 1.4, py = Math.sin(a) * d * 0.8; circ(px, py, 6); fs('#f6f2ea', 1.5); }   // pearls
  X.lineWidth = 5; X.strokeStyle = '#e3c26a'; X.beginPath(); for (let k = 0; k <= 30; k++) { const a = k / 30 * Math.PI * 1.6; X.lineTo(-60 + Math.cos(a) * 90, -10 + Math.sin(a) * 50); } X.stroke();
  for (const [rx, ry, gc] of [[-120, 30, '#3a9ad9'], [40, -60, '#d0392b'], [120, 40, '#3fbf6f'], [-20, 60, '#f6f2ea'], [160, -30, '#a050d0']]) { circ(rx, ry, 20); X.lineWidth = 7; X.strokeStyle = '#e3c26a'; X.stroke(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); poly([[rx, ry - 34], [rx + 12, ry - 22], [rx, ry - 12], [rx - 12, ry - 22]]); fs(gc, 2); }
  rr(60, 70, 60, 60, 12); fs('#c9ccd2', 2.5); circ(90, 100, 20); fs('#f4efe2', 2); line(90, 100, 90, 86, 2); line(90, 100, 100, 104, 2);   // a watch
  for (const [gx, gy] of [[-120, 30], [40, -60], [120, 40], [-20, 60], [160, -30]]) glint(gx, gy - 24, 0.6 + 0.3 * Math.sin(t * 3 + gx), t);
  X.restore();
}
function k4_vcard(x, y, s, rot, head, big, sub, col = '#fbf8ee', bigCol = '#1b1c26') {   // a valuer's index card
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 360, 230, 0.35); rr(-180, -115, 360, 230, 4); fs(col, 2.5);
  line(-180, -62, 180, -62, 3, '#c0392b'); for (let i = 0; i < 4; i++) line(-160, -30 + i * 34, 160, -30 + i * 34, 1.5, 'rgba(60,110,160,.3)');
  bigText(0, -88, head, 26, '#5a2e22', 'center', 'Anton'); ks_fit(0, 8, big, 320, 86, bigCol, 'Anton'); if (sub) ks_fit(0, 82, sub, 320, 26, '#444', 'Anton'); X.restore();
}
function k4_claims(x, y, s, len, t) {   // OWNERS' CLAIMS: a long receipt roll unrolling down the desk and off its edge
  X.save(); X.translate(x, y); X.scale(s, s); const L = Math.max(0, len);
  X.fillStyle = 'rgba(0,0,0,.3)'; rr(-120, 10, 260, L + 120, 4); X.fill();
  rr(-130, 0, 260, L + 110, 3); fs('#fbfaf2', 2.5); bigText(0, 34, "OWNERS' CLAIMS", 30, '#a8322a', 'center', 'Anton'); line(-110, 60, 110, 60, 2);
  for (let i = 0; i < (L + 40) / 30; i++) { const yy = 86 + i * 30; bigText(-110, yy, ['RING', 'NECKLACE', 'CASH', 'BONDS', 'WATCH', 'GOLD', 'PEARLS', 'SHARES'][i % 8], 16, '#333', 'left', KS_TYPE); bigText(110, yy, ['£ ?', '£ ??', '£ ???'][i % 3], 16, '#a8322a', 'right', KS_TYPE); }
  ell(0, L + 110, 136, 26); fs('#eeeade', 2.5); ell(0, L + 110, 22, 8); fs('#c9c2ae', 2); X.restore();
}
function k4_valDesk(c, o = {}) {
  const t = c.t; ks_desk(t); const jx = lerp(-300, 470, ease((t - 527.52) / 1.3));
  k4_jewels(jx, 390, 1, t); glow(470, 390, 300, 'rgba(255,220,150,A)', 0.12);
  if (o.loupe) { const lx = lerp(1300, 560, ease(o.loupe)), ly = 340 + Math.sin(t * 1.3) * 20; circ(lx, ly, 70); X.fillStyle = 'rgba(200,230,255,.18)'; X.fill(); X.lineWidth = 12; X.strokeStyle = '#2a2a2e'; X.stroke(); line(lx + 50, ly + 50, lx + 150, ly + 150, 18, '#2a2a2e'); }
  if (o.after) o.after();
}
def('valuers:desk_top', c => {
  const t = c.t; k4_valDesk(c, { loupe: (t - c.w('valuers')) / 0.8 });
  ks_tag(470, 610, 'RECOVERED', ks_u(c, 'recovered'), 30); ks_tag(1000, 120, 'HARD TO PRICE', ks_u(c, 'hard'), 28);
}, { push: [1, 1.05], focus: [470, 390] });
def('valuers:card_cu', c => {
  const t = c.t, n = ks_n(c), d1 = k4_drop(t, 532.03), d2 = k4_drop(t, c.w('multiply') + 0.15);
  X.save();
  if (n < 2) { const k = ease(c.u); ks_cam(lerp(830, 860, k), 330, lerp(1.5, 1.6, k)); }
  else { const k = ease(c.u); ks_cam(lerp(960, 880, k), lerp(380, 450, k), lerp(1.4, 1.05, k)); }
  k4_valDesk(c, { after: () => {
    if (d1) { k4_vcard(820, 290, 1 * d1.k, -0.06, 'VALUATION', '£2.5m', 'AT AUCTION'); k4_slap(820, 290, 360, 230, d1.slap); }
    if (d2) { k4_vcard(930, 380, 0.92 * d2.k, 0.08, 'PROSECUTION', '× 3', 'FOR THE SHOP PRICE', '#fff3d6', '#a8322a'); k4_slap(930, 380, 330, 210, d2.slap); }
    if (n === 2) { const L = clamp((t - c.w('owners') + 0.2) / 1.8); k4_claims(1120, 120, 0.9, L * 760, t); }
  } });
  X.restore();
  if (n === 2) ks_tag(300, 640, 'SOMETHING ELSE AGAIN', ks_u(c, 'something'), 28);
}, { push: [1, 1] });
// ======================================================================================================================
// BRINK'S-MAT: the HEATHROW 1983 bar vs Knightsbridge on the scales
// ======================================================================================================================
function k4_bigBar(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.35)'; poly([[-84, 34], [96, 34], [80, -8], [-64, -8]]); X.fill();
  poly([[-90, 26], [90, 26], [74, -18], [-74, -18]]); fs('#f2b632'); poly([[-74, -18], [74, -18], [62, -32], [-62, -32]]); fs('#ffd35c', 2.5);
  rr(-58, -10, 116, 28, 3); X.lineWidth = 1.5; X.strokeStyle = '#7a5a10'; X.stroke(); bigText(0, -1, 'HEATHROW', 13, '#7a5a10', 'center', 'Anton'); bigText(0, 12, '1983', 11, '#7a5a10', 'center', 'Anton');
  glint(50, -24, 0.8, t); X.restore(); }
function k4_scales(x, y, s, tilt, t, o = {}) {   // front-on balance scales standing on the desk; left pan = the Heathrow bar, right pan = the Knightsbridge tags
  X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = 'rgba(0,0,0,.3)'; ell(10, 8, 170, 22); X.fill();
  ell(0, 0, 150, 22); fs('#8a6a2a', 3); rr(-14, -380, 28, 380, 6); fs('#c9a24a', 3); circ(0, -390, 18); fs('#e3c26a', 3);
  X.save(); X.translate(0, -390); X.rotate(tilt); rr(-300, -8, 600, 16, 6); fs('#c9a24a', 3); X.restore();
  for (const sd of [-1, 1]) { const ex = sd * 290 * Math.cos(tilt), ey = -390 + sd * 290 * Math.sin(tilt), py = ey + 170;
    line(ex, ey, ex - 90, py, 2.5, '#5a4a2a'); line(ex, ey, ex + 90, py, 2.5, '#5a4a2a');
    if (sd < 0) { k4_bigBar(ex, py - 26, 0.9, t); } else { for (let i = 0; i < 3; i++) { X.save(); X.translate(ex - 10 + i * 8, py - 30 - i * 16); X.rotate(-0.1 + i * 0.08); poly([[-60, -18], [44, -18], [60, 0], [44, 18], [-60, 18]]); fs('#e8d6a8', 2); bigText(-8, 1, ['£16m', '£30m', '£40m'][i], 18, '#1b1c26', 'center', 'Anton'); X.restore(); } }
    X.beginPath(); X.ellipse(ex, py, 110, 20, 0, 0, Math.PI); X.closePath(); fs('#c9a24a', 3);
    tag(ex, py + 64, sd < 0 ? "BRINK'S-MAT · £26m" : 'KNIGHTSBRIDGE · £16-40m', o.tags ?? 1, 22); }
  X.restore();
}
def('brinksmat:desk_top', c => {
  const t = c.t, n = ks_n(c); ks_desk(t);
  let tilt = -0.04;
  if (n === 1) tilt = lerp(-0.04, 0.22, ease(c.tc / 0.5)) + 0.02 * Math.sin(t * 7) * Math.exp(-c.tc * 2);
  if (n === 2) tilt = 0.22 * Math.cos(c.tc * 3.4) * (0.75 + 0.25 * Math.sin(c.tc * 1.3));
  k4_scales(640, 640, 1, tilt, t);
  if (n === 1) ks_tag(1000, 120, 'BIGGER?', ks_u(c, 'bigger'), 32);
  if (n === 2) ks_tag(1000, 120, 'OR NOT', ks_u(c, 'might', 0.35, c.w('or')), 32);
}, { push: [1, 1.04], focus: [640, 300] });
def('brinksmat:bar_cu', c => {
  const t = c.t, bx = lerp(-200, 470, ease(c.tc / 0.9)); ks_desk(t);
  k4_priceTag(960, 290, 0.55, 0.06, 'VICCEI', '£40m', { sh: 6 }); k4_priceTag(1010, 430, 0.55, -0.05, 'POLICE', '£30m', { sh: 6 }); k4_priceTag(930, 560, 0.5, 0.03, 'PROSECUTION', '£16m', { sub: 'AT LEAST', sh: 6 });
  k4_bigBar(bx, 400, 3.2, t);
  ks_tag(470, 600, '£26 MILLION', ks_u(c, 'twenty'), 34); ks_tag(470, 130, "BRINK'S-MAT · 1983", ks_cu(c, 0.35, 0.4), 30);
}, { push: [1, 1.06], focus: [470, 400] });
// ======================================================================================================================
// JUDGE: sets aside the £40m, the sheet of crossed-out sums, a blank receipt
// ======================================================================================================================
def('judge_figure:judge_low', c => {
  const t = c.t, n = ks_n(c);
  ks_judge(c, { eyes: 'down', front: () => {
    paper(470, 528, 170, 40, -0.04, 2);
    let tx = 640, rot = -0.02;
    if (n === 1) { const p = ease((t - c.w('but') + 0.1) / 0.9); tx = lerp(640, 960, p); rot = lerp(-0.02, 0.14, p);
      const hx = tx - 120, hy = 528; line(706, 474, hx, hy, 12); mitten(hx, hy, SKIN); X.save(); X.translate(hx, hy); X.scale(2, 2); mitten(0, 0, SKIN); X.restore(); line(hx + 8, hy - 2, hx + 34, hy - 2, 9, SKIN); }
    const pulse = n === 0 ? clamp(1 - Math.abs(t - c.w('forty') - 0.3) / 0.6) : 0; if (pulse > 0) glow(tx, 520, 160, 'rgba(255,214,120,A)', 0.5 * pulse);
    k4_priceTag(tx, 510, 0.42, rot, 'VICCEI', '£40m', { sh: 6 });
  } });
  if (n === 0) ks_tag(230, 110, 'THE SENTENCING', ks_u(c, 'sentencing'), 30);
  if (n === 1) ks_tag(1060, 110, 'NO FURTHER', ks_u(c, 'further'), 30);
}, { push: [1, 1.05], focus: [640, 340] });
def('judge_figure:sheet_cu', c => {
  const t = c.t; room(800, '#5a3e28', '#5a3e28', false); for (let i = 0; i < 14; i++) line(-200, i * 56, W + 200, i * 56 + 10, 2, 'rgba(0,0,0,.15)');
  glow(640, 300, 600, 'rgba(255,214,140,A)', 0.18);
  X.save(); X.translate(640, 350); X.rotate(-0.03); ks_shadow(0, 0, 640, 600, 0.4); rr(-320, -300, 640, 600, 4); fs('#fbf8ee', 3);
  for (let i = 0; i < 14; i++) line(-290, -250 + i * 40, 290, -250 + i * 40, 1.5, 'rgba(60,110,160,.25)');
  const S = ['£40,000,000', '£30,000,000', '£16,000,000 +', '£2,500,000 × 3', '£ ?'];
  S.forEach((s, i) => { const y = -220 + i * 92, x = -250 + (i % 2) * 40; bigText(x, y, s, 44, '#2a2a3a', 'left');
    if (i < 4) { const u = clamp((c.tc - 0.2 - i * 0.45) / 0.3); X.font = 'bold 44px Hand'; const w = X.measureText(s).width; X.save(); X.lineCap = 'round'; X.lineWidth = 6; X.strokeStyle = '#a8322a'; X.beginPath(); X.moveTo(x - 10, y + 6); X.lineTo(x - 10 + (w + 20) * u, y - 8 + Math.sin(i) * 6); X.stroke(); X.restore(); } });
  X.restore();
  stamp(760, 600, 'INCAPABLE OF ASCERTAINING', ks_u(c, 'incapable', 0.5), '#c0392b', -0.08, 40);
  ks_tag(1040, 90, 'THE PRECISE FIGURE', ks_u(c, 'precise'), 28);
}, { push: [1, 1.06], focus: [640, 330] });
function k4_receipt(x, y, rot, s) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); rr(-60, -90, 120, 180, 2); fs('#fbfaf2', 2.5); bigText(0, -66, 'RECEIPT', 18, '#555', 'center', 'Anton'); line(-44, -48, 44, -48, 1.5);
  for (let i = 0; i < 5; i++) line(-44, -24 + i * 22, 44, -24 + i * 22, 1.5, 'rgba(0,0,0,.12)'); X.restore(); }
def('judge_figure:vault_wide', c => {
  const t = c.t, v = { smashed: 1, debris: 1 };
  ks_vault(t, Object.assign(v, { front: () => {
    const u = clamp(c.tc / 2.5), y = lerp(-120, 560, ease(u)), x = 640 + Math.sin(c.tc * 3) * 90 * (1 - u * 0.7), rot = Math.sin(c.tc * 3 + 1) * 0.5 * (1 - u) + (u >= 1 ? 0.2 : 0);
    if (u >= 1) shadowAt(x, 600, 150, 0.4); k4_receipt(x, y, rot, u >= 1 ? 1 : 1 - 0.1 * Math.cos(c.tc * 6));
  } }));
  ks_tag(640, 90, 'NO RECEIPTS', ks_u(c, 'receipts'), 30);
}, { push: [1, 1.05], focus: [640, 360] });
// ======================================================================================================================
// UNLAWFUL: the unclaimed box, a hat figure leaving
// ======================================================================================================================
def('unlawful:box_cu', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) { k4_boxOpen(c, { inside: () => k4_parcel(40, 60, 1, t) }); ks_tag(1030, 600, 'UNCLAIMED', ks_u(c, 'something'), 30); }
  else { k4_boxOpen(c); ks_tag(640, 620, 'PRIVACY', ks_u(c, 'privacy'), 34); ks_tag(1030, 110, 'ALL SORTS OF CUSTOMERS', ks_u(c, 'all'), 26); }
}, { push: [1.1, 1], focus: [680, 380] });
def('unlawful:vault_wide', c => {
  const t = c.t, v = { smashed: 1, debris: 0.6 };
  ks_vault(t, Object.assign(v, { behind: () => {
    const k = clamp((c.tc - 0.5) / (c.dur - 0.5)), xw = lerp(230, -560, k), p = ks_vaultAt(xw, 1.35, v), back = c.tc < 0.55;
    shadowAt(p.x, p.y, 110 * p.s); person({ x: p.x, y: p.y, s: p.s, face: back ? 1 : -1, walk: back ? 0 : 1, t, hair: 'hat', hatCol: '#2a2622', col: '#5a4e3c', col2: '#e8e2d3', tie: '#2a2a2a', legCol: '#2a2622', eyes: 'down' });
    const hy = p.y - 200 * p.s; X.save(); X.translate(p.x, hy); X.scale(p.s, p.s); X.fillStyle = 'rgba(10,12,20,.6)'; X.fillRect(-58, -40, 116, 40); rr(-76, -46, 152, 14, 6); fs('#2a2622', 2.5); X.restore();
  } }));
  ks_tag(640, 90, 'UNLAWFULLY HELD OR OBTAINED', ks_u(c, 'unlawfully') - 0.3, 28, '#c0392b');
}, { push: [1, 1.04], focus: [640, 360] });
// ======================================================================================================================
// BIGGEST: the newspapers, the wire, the empty case file, the empty board
// ======================================================================================================================
const K4_PAPERS = [['VAULT RAIDED', '', 'BOXES SMASHED IN KNIGHTSBRIDGE', 'THE LONDON CRIER', 380, 330, -0.12, 0.85], ['MILLIONS GONE', '', 'NOBODY KNOWS HOW MUCH', 'THE MORNING BUGLE', 860, 340, 0.1, 0.9], ['VAULT EMPTIED', '', 'OPPOSITE HARRODS', 'THE LAMPLIGHT GAZETTE', 620, 370, -0.03, 1.05]];
function k4_papers(c, slide = 0) {
  const t = c.t; K4_PAPERS.forEach(([h1, h2, sub, mast, x, y, rot, s], i) => { const d = k4_drop(t, 575.72 + i * 0.7); if (!d) return; const dx = slide * (900 + i * 120);
    ks_news(x + dx, y, s * d.k, rot, h1, h2, sub, mast); k4_slap(x + dx, y, 340 * s, 440 * s, d.slap); });
}
const K4_WIRE3 = ['CALLED IT HISTORY\'S', 'LARGEST HEIST.'];
function k4_bigWire(c, slide = 0) { const t = c.t, y = lerp(-300, 470, ease((t - 577.93) / 0.5)); if (t < 577.93) return;
  const x = 640 + slide * 1100; ks_wire(x, y, 1.05, 0.03, K4_WIRE3, clamp((t - 578.26) / 0.9), t); k4_hiPhrase(x, y, 1.05, 0.03, K4_WIRE3, "HISTORY'S LARGEST HEIST", (t - c.w('largest')) / 0.6); }
def('biggest:desk_top', c => {
  const t = c.t, n = ks_n(c); ks_desk(t);
  if (n === 2) { const sl = ease(c.tc / 0.7); ks_file(640, 380, 1.05, -0.02, 1, t, { tab: 'KNIGHTSBRIDGE', inside: () => { rr(-266, -186, 532, 372, 4); fs('#f4efe2', 0); bigText(0, 0, '', 20); } });
    k4_papers(c, sl); k4_bigWire(c, sl); ks_tag(640, 600, 'LEADS: NONE', ks_u(c, 'nothing'), 32); return; }
  k4_papers(c); if (n === 1) k4_bigWire(c);
  if (n === 0) ks_tag(1080, 640, 'NEWS AGENCY · USA', ks_u(c, 'american'), 24);
}, { push: [1, 1.05] });
def('biggest:squad_board', c => {
  const t = c.t;
  ks_squad(c, { board: false, cal: ['JUL', '1987'], behind: () => {
    rr(430, 110, 420, 270, 6); fs('#8a6a44', 5); for (let i = 0; i < 60; i++) { circ(440 + rnd(i) * 400, 120 + rnd(i + 3) * 250, 1.6); fs('rgba(0,0,0,.15)', 0); }
    rr(540, 92, 200, 34, 3); fs('#f4efe2', 2.5); ks_fit(640, 109, 'KNIGHTSBRIDGE', 186, 20, '#7a1f1f', 'Anton');
    X.save(); X.translate(560, 250); X.rotate(Math.sin(t * 1.6) * 0.06); photo(0, 0, 90, 110, (cx, cy) => { X.fillStyle = '#d8d0bc'; X.fillRect(-45, -55, 90, 110); bigText(0, -6, '?', 60, '#7a1f1f', 'center', 'Anton'); }, 0, 'SUSPECTS'); X.restore(); pin(560, 218);
    X.save(); X.translate(720, 255); X.rotate(0.05); photo(0, 0, 100, 110, (cx, cy) => { X.fillStyle = '#a8644c'; X.fillRect(-50, -55, 100, 110); rr(-40, -10, 80, 60, 2); fs('#1f3a48', 2); rr(-10, 10, 20, 40, 2); fs('#2a4555', 2); }, 0, 'FRONT DOOR'); X.restore(); pin(720, 222);
    shadowAt(640, 612, 120); ks_back({ x: 640, y: 612, s: 0.8, t, col: KS_CAST.det.col, hairCol: KS_CAST.det.hairCol, legCol: '#3a3020', glove: false });
  } });
  ks_tag(640, 640, 'HOW DO YOU CATCH HIM?', ks_u(c, 'catch'), 30);
}, { push: [1, 1.07], focus: [640, 250] });
