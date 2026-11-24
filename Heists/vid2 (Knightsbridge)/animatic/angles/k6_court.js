// k6_court: Act VI "A Strange Story" (shots bailey defence defence2 confessed latif_def witness verdict sentences charm betrayal greed recovered). Prefix k6_.
// The Old Bailey on the shared sets (ks_bailey / ks_dock / ks_judge / ks_witBox / ks_jury), plus desk inserts (ks_desk).
// Legal: Viccei's, Latif's barrister's and the judge's words are REPORTED: typed transcript / quote cards, never bubbles on named people.
// The two men of Viccei's story are blank silhouettes. The Crown witness is unnamed, seen from behind, a plaster on his nose, no injury.
// The guards who were attacked: a closed door only. No figures in the living-room sketch. Name tags carry CONVICTED only from the verdict on.
// ======================================================================================================================
// HELPERS
// ======================================================================================================================
const k6_typed = (c, from, to) => clamp((c.t - from) / Math.max(0.05, to - from));
function k6_noArms(fn) {   // draw a standing person without the kit's stick arms (line width 5 + mittens), so k6_arms can pose them
  const L = line, M = mitten; line = (x1, y1, x2, y2, lw = 4, col = INK) => { if (lw === 5) return; L(x1, y1, x2, y2, lw, col); }; mitten = () => {};
  try { fn(); } finally { line = L; mitten = M; }
}
function k6_armPts(kind, sh, k = 1, t = 0) {   // arms in the person's local units: [[sx,sy, ex,ey, hx,hy]...] (shoulder, elbow, hand)
  const dn = [[-26, sh + 4, -32, sh + 32, -34, sh + 60], [26, sh + 4, 32, sh + 32, 34, sh + 60]];
  if (kind === 'heart') return [dn[0], [26, sh + 4, 44, sh + 40, 12, sh + 26]];
  if (kind === 'spread') { const e = k; return [[-24, sh + 4, lerp(-32, -62, e), lerp(sh + 32, sh + 34, e), lerp(-34, -86, e), lerp(sh + 60, sh + 2, e)], [24, sh + 4, lerp(32, 62, e), lerp(sh + 32, sh + 34, e), lerp(34, 86, e), lerp(sh + 60, sh + 2, e)]]; }
  if (kind === 'pointL') return [[-24, sh + 4, -60, sh + 2, -100, sh - 8], dn[1]];
  if (kind === 'wave') return [dn[0], [24, sh + 4, 56, sh - 10, 60 + Math.sin(t * 9) * 8, sh - 52]];
  if (kind === 'both') return [[-24, sh + 4, -58, sh + 20, -70 + Math.sin(t * 7) * 6, sh - 10], [24, sh + 4, 58, sh + 20, 70 + Math.sin(t * 7 + 1) * 6, sh - 10]];
  if (kind === 'tie') { const w = Math.sin(t * 16) * 3; return [[-24, sh + 4, -44, sh + 36, -8 + w, sh + 2], [24, sh + 4, 44, sh + 36, 8 + w, sh + 4]]; }
  if (kind === 'rail') return [[-26, sh + 4, -44, sh + 34, -46, k], [26, sh + 4, 44, sh + 34, 46, k]];
  return dn;
}
function k6_fig(p, draw, kind, k, o = {}) {   // p = the merged person options (for the motion clock); draw() draws the person; arms posed by kind
  if (!kind) { draw(); return; }
  k6_noArms(draw);
  const s = p.s || 1, m = motionOf(p), hip = -70 + m.bob, by = hip - (84 + m.breathe) + 6, sh = by + 12, hand = p.handCol || SKIN;
  X.save(); X.translate(p.x, p.y + (o.dy || 0)); X.scale(s, s); X.translate(m.shift, 0);
  for (const a of k6_armPts(kind, sh, k, p.t || 0)) { X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 5; X.strokeStyle = INK; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(a[2], a[3]); X.lineTo(a[4], a[5]); X.stroke(); circ(a[4], a[5], 8.5); fs(hand, 2.5); }
  X.restore();
}
function k6_vic(o, kind, k, ex = {}) { const p = Object.assign({}, KS_CAST.viccei, o); k6_fig(p, () => person(p), kind, k, ex); }
function k6_lat(o, kind, k) { const p = Object.assign({}, KS_CAST.latif, o); k6_fig(Object.assign({}, p, { tie: null }), () => ks_latif(p), kind, k); }
// Latif in court keeps his KS_CAST look (shirt sleeves + loosened red tie), not ks_def's dark jacket: wraps ks_def for every dock/bailey call
{ const k6_def0 = ks_def; ks_def = function (id, o) { if (id === 'latif') { ks_latif(Object.assign({}, o)); return; } k6_def0(id, o); }; }
function k6_shade(x, y, s, sit = false, a = 0.78) {   // a face in shadow: a dark disc over the head (hair outline kept)
  const hy = y + (sit ? -136 : -200) * s; circ(x, hy + 4 * s, 56 * s); X.fillStyle = `rgba(10,12,22,${a})`; X.fill();
}
function k6_card(x, y, w, o) {   // a typed card: o.head (small caps line), o.lines [], o.u 0..1 typed, o.foot, o.rot, o.size, o.quote (big quote mark)
  const size = o.size || 24, lh = size * 1.4, n = o.lines.length, h = (o.head ? 40 : 18) + n * lh + (o.foot ? 40 : 18);
  X.save(); X.translate(x, y); X.rotate(o.rot || 0); const pop = easeOutBack(clamp((o.pop ?? 1)));
  X.scale(pop, pop); if (pop <= 0.01) { X.restore(); return; }
  ks_shadow(0, h / 2, w, h, 0.35); rr(-w / 2, 0, w, h, 4); fs(o.col || '#f6f1e2', 3);
  uiBox(-w / 2, 0, w / 2, h, 'card');
  if (o.head) { bigText(-w / 2 + 22, 22, o.head, 16, '#8a2a20', 'left', 'Anton'); line(-w / 2 + 20, 36, w / 2 - 20, 36, 1.5, 'rgba(0,0,0,.25)'); }
  if (o.quote) bigText(-w / 2 + 6, (o.head ? 40 : 18) + 10, '“', 70, 'rgba(138,42,32,.35)', 'left', 'Anton');
  const tot = o.lines.join('').length; let left = Math.floor(tot * clamp(o.u ?? 1));
  o.lines.forEach((l, i) => { const k = Math.max(0, Math.min(l.length, left)); left -= l.length; const yy = (o.head ? 40 : 18) + lh * (i + 0.5);
    X.font = `bold ${size}px ${KS_TYPE}`; let s2 = size; const full = X.measureText(l).width; if (full > w - 50) s2 = size * (w - 50) / full;
    bigText(-w / 2 + 26, yy, l.slice(0, k), s2, '#1d1d22', 'left', KS_TYPE);
    if (k > 0 && k < l.length && Math.sin((window.CUR_T || 0) * 20) > 0) { X.font = `bold ${s2}px ${KS_TYPE}`; rr(-w / 2 + 28 + X.measureText(l.slice(0, k)).width, yy - s2 / 2, s2 * 0.5, s2, 0); fs('#1d1d22', 0); } });
  if (o.foot && (o.u ?? 1) >= 1) bigText(w / 2 - 22, h - 20, o.foot, 17, '#555', 'right', 'Hand');
  X.restore();
}
function k6_scard(c, x, y, o) { ks_screen(() => k6_card(x, y, o.w || 560, o)); }
function k6_sentence(x, y, name, sub, u, s = 1) {   // a name card on the dock rail: name, then a red CONVICTED stamp slamming on
  if (u <= 0) return; X.save(); X.translate(x, y); X.rotate(-0.03); const k = easeOutBack(clamp(u * 1.4)); X.scale(s * k, s * k);
  ks_shadow(0, 0, 300, 120, 0.4); rr(-150, -60, 300, 120, 6); fs('#f4efe2', 3); uiBox(-150, -60, 150, 60, 'card');
  ks_fit(0, -28, name, 270, 32, '#1d1d22', 'Anton');
  const st = clamp((u - 0.5) * 2); if (st > 0) { X.save(); X.translate(0, 22); X.rotate(-0.06); const z = lerp(1.8, 1, ease(st)); X.scale(z, z); X.globalAlpha = clamp(st * 3);
    rr(-136, -22, 272, 44, 6); X.lineWidth = 4; X.strokeStyle = '#c0392b'; X.stroke(); ks_fit(0, 1, sub, 256, 26, '#c0392b', 'Anton'); X.restore(); }
  X.restore();
}
function k6_flash(c, a = 1) {   // memory flash: a white pop at the cut, a warm sepia wash, grain
  ks_screen(() => { X.fillStyle = 'rgba(120,90,50,.28)'; X.fillRect(0, 0, W, H); if (c.tc < 0.3) { X.fillStyle = `rgba(255,250,235,${(1 - c.tc / 0.3) * 0.8 * a})`; X.fillRect(0, 0, W, H); } });
  grain(c.t, 0.08, 700);
}
function k6_cal(x, y, s, top, n, frac) {   // a day calendar that flips: number n, the page above it falling with frac 0..1
  calendar(x, y, s, top, String(n));
  if (frac > 0 && frac < 1) { X.save(); X.translate(x, y - 28 * s); const k = Math.cos(frac * Math.PI); X.scale(1, Math.abs(k)); rr(-50 * s, 0, 100 * s, 88 * s * (k > 0 ? 1 : -1), 4); fs('#e8e0cc', 2); if (k > 0) bigText(0, 44 * s, String(Math.max(1, n - 1)), 40 * s, '#222'); X.restore(); }
}
function k6_dayN(c, t0, t1, a, b) { const v = lerp(a, b, clamp((c.t - t0) / (t1 - t0))); return [Math.floor(v), v % 1]; }
function k6_backFig(o) {   // a figure seen from BEHIND (copied from ks_back): o.arms 'down'|'oath'|'reach' (o.reach [x,y] local), o.profile = head turned right with a plaster on the nose, o.wig
  const s = o.s || 1, t = o.t || 0, col = o.col || '#3d4048', hc = o.hairCol || '#2a2018', skin = o.skin || SKIN;
  X.save(); X.translate(o.x, o.y); X.scale(s, s);
  const m = motionOf(Object.assign({ x: o.x, s, t, walk: o.walk }, o)), hip = -70 + m.bob, hx = m.shift;
  legsOf(m, hip, 1, o.legCol || '#26282e', '#2a2a2a', hx);
  X.save(); X.translate(hx, 0); const by = hip - 84 + 6 - m.breathe, sh = by + 12, hy = by - 52;
  if (o.gown) { rr(-38, by - 2, 76, 112, 20); fs(o.gown); } else { rr(-31, by, 62, 84 + m.breathe, 22); fs(col); }
  line(-6, by + 14, -2, by + 80, 2, 'rgba(0,0,0,.25)');
  const arm = (a, b, cx, cy, ex, ey) => { X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 5; X.strokeStyle = INK; X.beginPath(); X.moveTo(a, b); X.lineTo(cx, cy); X.lineTo(ex, ey); X.stroke(); circ(ex, ey, 8.5); fs(skin, 2.5); };
  const ar = o.arms || 'down';
  if (ar === 'oath') { const up = ease(o.up ?? 1); arm(-24, sh + 4, -34, sh + 30, -22, sh + 46); rr(-44, sh + 34, 44, 30, 3); fs('#2a2a30', 2.5); arm(24, sh + 4, lerp(32, 52, up), lerp(sh + 32, sh - 20, up), lerp(34, 56, up), lerp(sh + 60, sh - 74, up)); }
  else if (ar === 'reach') { arm(-26, sh + 4, -32, sh + 32, -34, sh + 60); arm(26, sh + 4, (26 + o.reach[0]) / 2 + 10, (sh + o.reach[1]) / 2 + 12, o.reach[0], o.reach[1]); }
  else { arm(-26, sh + 4, -32 + m.swing(-1) / 2, sh + 32, -34 + m.swing(-1), sh + 60); arm(26, sh + 4, 32 + m.swing(1) / 2, sh + 32, 34 + m.swing(1), sh + 60); }
  ell(-56, hy + 4, 9, 14); fs(skin, 2.5);
  if (o.profile) { X.save(); X.translate(54, hy + 6); X.scale(1.6, 1.6); ell(6, 0, 14, 11, 0.2); fs(skin, 2.5); X.save(); X.rotate(0.15); rr(-2, -9, 20, 12, 3); fs('#e9cfa8', 2); line(4, -8, 4, 2, 1.2, 'rgba(0,0,0,.3)'); line(11, -8, 11, 2, 1.2, 'rgba(0,0,0,.3)'); X.restore(); X.restore(); }
  else { ell(56, hy + 4, 9, 14); fs(skin, 2.5); }
  if (o.profile) { X.save(); X.beginPath(); X.arc(0, hy, 58, -0.35 * Math.PI, 0.25 * Math.PI); X.lineTo(0, hy); X.closePath(); X.fillStyle = skin; X.fill(); X.restore(); }
  circ(o.profile ? -8 : 0, hy, 58); fs(o.wig ? '#eeeae0' : hc);
  if (o.profile) { circ(38, hy + 4, 3); fs(INK, 0); }
  if (o.wig) for (let r = 0; r < 2; r++) for (let i = -2; i <= 2; i++) { circ(i * 18, hy + 30 + r * 16, 9); fs('#e2ddd0', 1.5); }
  X.restore(); X.restore();
}
function k6_barrister(o) { const p = Object.assign({ hair: 'wig', col: '#1a1a20', robe: '#1a1a20', col2: '#f4f1ea', legCol: '#1a1a20', eyes: 'dot', mouth: '' }, o); person(p); }
function k6_pen(x, y, ang, s = 1, shadow = 0) {   // a fountain pen, nib at (x,y), body along ang (same look as the ledger pen)
  const body = () => { poly([[0, 0], [30, -10], [38, 0], [30, 10]]); fs('#d8b04a', 2.5); line(6, 0, 30, 0, 1.5); rr(36, -11, 46, 22, 5); fs('#222', 2.5); rr(82, -13, 170, 26, 10); fs('#1d2a44', 2.5); rr(170, -14, 10, 28, 2); fs('#d8b04a', 2); };
  if (shadow) { X.save(); X.translate(x + shadow, y + shadow * 1.2); X.rotate(ang); X.scale(s, s); X.globalAlpha = 0.28; X.fillStyle = '#000'; rr(0, -12, 252, 24, 10); X.fill(); X.restore(); }
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); body(); X.restore();
}
function k6_penHand(x, y, sleeve = '#2c3f63', cuff = null, lift = 0) {   // a pen held by a hand coming in from the lower right; nib at (x,y)
  k6_pen(x, y - lift, -0.75, 1, 10 + lift); ks_hand(x + 92, y + 70 - lift, -0.75, 0.75, sleeve, cuff);
}
// ======================================================================================================================
// THE OLD BAILEY: wide, calendar, dock
// ======================================================================================================================
def('bailey:bailey_wide', c => {
  const [n, fr] = k6_dayN(c, c.start + 0.6, c.start + 4.3, 1, 9);
  ks_bailey(c, { dock: ['viccei', 'latif'], flip: null, front: () => {} });
  k6_cal(1150, 130, 0.9, 'DAY', n, fr);
  ks_tag(640, 625, 'THE OLD BAILEY', ks_u(c, 'bailey'), 30);
  ks_tag(640, 680, "LONDON'S MAIN CRIMINAL COURT", ks_u(c, 'criminal'), 20);
}, { push: [1, 1.18], focus: [1000, 380] });
def('bailey:calendar_cu', c => {
  room(720, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 60, 160, 600, 6); fs(null, 3); }
  glow(640, 360, 500, 'rgba(255,214,140,A)', 0.15);
  const v = lerp(9, 46, ease(clamp(c.tc / 1.05))), n = Math.floor(v); k6_cal(640, 390, 2.6, 'TRIAL DAY', n, n < 46 ? v % 1 : 0);
  ks_tag(640, 640, '46 DAYS', n >= 46 ? (c.tc - 1.05) / 0.25 : 0, 38);
}, { push: [1, 1.08] });
def('bailey:dock_cu', c => {
  ks_dock(c, ['viccei', 'latif'], { p: [{ face: -1, eyes: 'dot', mouth: '' }, { face: -1, eyes: 'down', mouth: 'frown' }] });
  ks_tag(490, 570, 'VALERIO VICCEI', ks_u(c, 'viccei'), 26); ks_tag(790, 570, 'PARVEZ LATIF', ks_u(c, 'viccei', 0.35) - 1.5, 22);
  ks_tag(490, 640, 'DENIES THE CHARGES', ks_u(c, 'denies'), 26, '#c0392b');
  if (c.t > c.w('tells')) { ks_tag(220, 130, '← THE JURY', ks_u(c, 'jury'), 24); }
}, { push: [1.02, 1.12], focus: [490, 360] });
// ======================================================================================================================
// DEFENCE: Viccei's story (reported)
// ======================================================================================================================
function k6_vicBox(c, kind, k, o = {}) {   // Viccei in the witness box, arms posed
  ks_witBox(c, { who: (x, y, s) => k6_vic({ x, y: y - 50, s, face: o.face ?? -1, t: c.t, eyes: o.eyes || 'dot', mouth: o.mouth ?? 'smile' }, kind, k, { dy: o.dy || 0 }), front: o.front });
}
def('defence:witness_box', c => {
  if (ks_n(c) === 0) {   // telling the story with his hands
    const ph = Math.floor(c.tc / 0.75) % 4, kind = ['spread', 'pointL', 'both', 'wave'][ph];
    k6_vicBox(c, kind, 0.8 + 0.2 * Math.sin(c.t * 4), { mouth: '' });
    k6_scard(c, 300, 30, { w: 500, head: 'HIS EVIDENCE · AS REPORTED', lines: ['TWO MEN, HE SAID,', 'HIRED HIM TO LEAD THE JOB.'], u: k6_typed(c, c.w('two'), c.w('job') + 0.3), pop: ks_cu(c, 0.3) });
    ks_tag(1080, 640, 'VICCEI', ks_cu(c, 0.35, 0.2), 26);
  } else {   // hand on his heart
    k6_vicBox(c, 'heart', 1, { eyes: c.t > c.w('joke') ? 'sly' : 'dot', mouth: 'smile' });
    k6_scard(c, 300, 30, { w: 500, head: 'HIS EVIDENCE · AS REPORTED', lines: ['HE FOUND IT FASCINATING.', 'IT LOOKED LIKE A JOKE.'], u: k6_typed(c, c.w('found'), c.w('joke') + 0.3), pop: ks_cu(c, 0.3) });
  }
}, { push: [1, 1.07], focus: [640, 400] });
function k6_silCard(x, y, rot, label, u, t) {   // a blank index card: a black silhouette, a red question mark, a typed label (never a face or a name)
  if (u <= 0) return; X.save(); X.translate(x, y); X.rotate(rot); const k = easeOutBack(clamp(u)); X.scale(k, k);
  ks_shadow(0, 0, 320, 400, 0.35); rr(-160, -200, 320, 400, 4); fs('#f6f1e2', 3);
  rr(-130, -170, 260, 250, 3); fs('#9aa4ae', 2); X.save(); rr(-130, -170, 260, 250, 3); X.clip(); rr(-80, -10, 160, 140, 50); fs('#1e2230', 0); circ(0, -70, 58); fs('#1e2230', 0); X.restore();
  bigText(0, -60, '?', 120, '#c0392b', 'center', 'Anton');
  ks_fit(0, 130, label, 280, 30, '#1d1d22', KS_TYPE); X.restore();
}
def('defence:desk_top', c => {
  ks_desk(c.t);
  k6_silCard(430, 360, -0.06, 'A FORMER SOLDIER', (c.t - c.w('soldier') + 0.2) / 0.3, c.t);
  k6_silCard(850, 370, 0.05, 'A BUSINESSMAN', (c.t - c.w('businessman') + 0.2) / 0.3, c.t);
  ks_tag(640, 70, 'HIS STORY', ks_cu(c, 0.3), 28);
}, { push: [1, 1.06] });
// the floor plan of the centre (top-down): street door LEFT, desk centre, staff room, stairs and vault RIGHT; returns staff-card spots
const K6_STAFF = [[-170, -40], [-40, -110], [60, 30], [190, -110], [250, 60]];
function k6_plan(x, y, s, rot, t, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 760, 460, 0.35);
  rr(-380, -230, 760, 460, 3); fs('#1f4a78', 3); X.strokeStyle = 'rgba(255,255,255,.08)'; X.lineWidth = 1; for (let i = -360; i < 380; i += 30) { X.beginPath(); X.moveTo(i, -220); X.lineTo(i, 220); X.stroke(); } for (let j = -210; j < 230; j += 30) { X.beginPath(); X.moveTo(-370, j); X.lineTo(370, j); X.stroke(); }
  X.strokeStyle = '#e8f0f8'; X.lineWidth = 4; X.strokeRect(-340, -190, 680, 380); line(-340, -40, -340, 40, 8, '#1f4a78');
  X.strokeRect(-110, -60, 160, 40); X.strokeRect(80, -190, 140, 130); X.strokeRect(230, -40, 110, 230);
  for (let i = 0; i < 6; i++) line(240, -30 + i * 14, 330, -30 + i * 14, 2, '#e8f0f8');
  X.save(); X.setLineDash([8, 6]); X.strokeRect(-30, 60, 250, 120); X.restore();
  const lab = (tx, ty, s2, txt) => bigText(tx, ty, txt, s2, '#e8f0f8', 'center', KS_TYPE);
  lab(-300, 0, 13, 'DOOR'); lab(-30, -40, 15, 'DESK'); lab(150, -125, 15, 'STAFF'); lab(285, 160, 14, 'STAIRS'); lab(95, 120, 20, 'VAULT'); lab(-250, -205, 14, 'KNIGHTSBRIDGE SAFE DEPOSIT · PLAN');
  if (o.route) { X.save(); X.setLineDash([14, 10]); X.lineDashOffset = -t * 40; const P = [[-330, 0], [-160, 0], [-60, 20], [150, 20], [285, 30], [285, 150], [180, 120]]; stringLine(P, '#ff6b4a', o.route); X.restore(); }
  if (o.staff) o.staff();
  X.restore();
}
function k6_staffCard(x, y, u, i) {   // a small staff card that flips (scaleX) from STAFF to IN ON IT
  const k = clamp(u), sx = Math.abs(Math.cos(k * Math.PI)), back = k > 0.5;
  X.save(); X.translate(x, y); X.rotate((rnd(i) - 0.5) * 0.15); X.scale(Math.max(0.04, sx), 1); ks_shadow(0, 0, 110, 70, 0.4);
  rr(-55, -35, 110, 70, 4); fs(back ? '#c0392b' : '#f4efe2', 2.5);
  if (!back) { circ(-28, -2, 14); fs(SKIN, 2); rr(-40, 12, 24, 18, 6); fs('#4a4f5a', 1.5); bigText(18, 0, 'STAFF', 17, '#333', 'center', 'Anton'); }
  else { bigText(0, -10, 'IN', 22, '#fff', 'center', 'Anton'); bigText(0, 14, 'ON IT', 20, '#fff', 'center', 'Anton'); }
  X.restore();
}
def('defence:map_plan', c => {
  const t = c.t; ks_desk(t);
  const sl = ease((t - c.w('maps') + 0.4) / 0.5), px = lerp(-500, 520, sl);
  k6_plan(px, 380, 0.95, -0.03, t, { route: clamp((t - c.w('centre')) / 1.6) });
  if (sl < 1) ks_hand(px - 340, 500, -1.9, 0.8, '#30343c');
  const sh = ease((t - c.w('instructions') + 0.5) / 0.5), sx = lerp(1500, 1040, sh);
  X.save(); X.translate(sx, 400); X.rotate(0.06); ks_shadow(0, 0, 340, 440, 0.35); rr(-170, -220, 340, 440, 3); fs('#fbf8ee', 2.5);
  bigText(0, -180, 'GUARDS:', 30, '#1d1d22', 'center', KS_TYPE); ks_fit(0, -140, 'IN THE EVENT OF A ROBBERY', 300, 20, '#8a2a20', KS_TYPE);
  for (let i = 0; i < 9; i++) { bigText(-140, -90 + i * 32, (i + 1) + '.', 16, '#333', 'left', KS_TYPE); line(-110, -90 + i * 32, 140 - (i % 3) * 30, -90 + i * 32, 4, 'rgba(0,0,0,.25)'); }
  X.restore();
  ks_tag(640, 60, 'HIS STORY', ks_cu(c, 0.3), 26);
}, { push: [1, 1.06] });
// ======================================================================================================================
// DEFENCE 2: everyone in on it, the claims, a third, 100 per cent
// ======================================================================================================================
def('defence2:desk_top', c => {
  const t = c.t; ks_desk(t);
  if (ks_has(c, 'claim')) {   // claim forms flutter down onto a pile, each figure bigger
    const t0 = c.w('inflated') - 0.2, amts = ['£', '££', '£££', '££££', '£££££'];
    amts.forEach((a, i) => { const st = t0 + i * 0.55, u = clamp((t - st) / 0.7); if (t < st) return;
      const fx = 640 + (rnd(i) - 0.5) * 160, fy = lerp(-300, 380 - i * 6, ease(u)), r = (rnd(i + 3) - 0.5) * 0.3 + (1 - u) * Math.sin(t * 7 + i) * 0.5, sw = (1 - u) * Math.sin(t * 5 + i) * 90;
      X.save(); X.translate(fx + sw, fy); X.rotate(r); ks_shadow(0, 0, 380, 480, 0.3 * u); rr(-190, -240, 380, 480, 3); fs('#fbf8ee', 2.5);
      bigText(0, -200, 'INSURANCE CLAIM', 28, '#1d1d22', 'center', 'Anton'); line(-160, -176, 160, -176, 2, 'rgba(0,0,0,.3)');
      for (let j = 0; j < 5; j++) line(-150, -140 + j * 30, 150 - (j % 2) * 50, -140 + j * 30, 4, 'rgba(0,0,0,.2)');
      bigText(-150, 40, 'AMOUNT:', 20, '#555', 'left', KS_TYPE); rr(-160, 70, 320, 110, 4); fs('#f2e6c8', 2); ks_fit(0, 125, a, 290, 40 + i * 14, '#a8322a', 'Anton');
      X.restore(); });
    const hp = (t - c.w('happy')) / 0.3; if (hp > 0) stamp(640, 200, 'PAID', hp, '#2f8a4a', -0.15, 70);
    ks_tag(640, 60, 'HIS STORY: THE BOX HOLDERS CLAIM', ks_cu(c, 0.3), 24);
    ks_tag(1040, 640, 'EVERYONE HAPPY', ks_u(c, 'happy'), 28);
  } else if (ks_has(c, 'pie')) {   // his share: one third; then the chances: 100%
    const u = ease((t - c.w('third') + 0.3) / 0.6);
    X.save(); X.translate(420, 380); ks_shadow(0, 0, 400, 400, 0.35); circ(0, 0, 200); fs('#f4efe2', 3);
    if (u > 0) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 200, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2 / 3); X.closePath(); fs('#c0392b', 3); }
    line(0, 0, 0, -200, 3); for (const a of [1, 2]) line(0, 0, Math.cos(-Math.PI / 2 + a * Math.PI * 2 / 3) * 200, Math.sin(-Math.PI / 2 + a * Math.PI * 2 / 3) * 200, 2, 'rgba(0,0,0,.3)');
    if (u >= 1) bigText(90, -60, '1/3', 52, '#fff', 'center', 'Anton'); X.restore();
    ks_tag(420, 640, 'HIS SHARE, PROMISED', ks_u(c, 'promised'), 26);
    const cu = (t - c.w('chances')) / 0.3;
    if (cu > 0) { X.save(); X.translate(920, 380); X.rotate(0.04); const k = easeOutBack(clamp(cu)); X.scale(k, k); ks_shadow(0, 0, 380, 300, 0.35); rr(-190, -150, 380, 300, 4); fs('#fbf8ee', 3);
      ks_fit(0, -110, 'CHANCES OF SUCCESS', 340, 28, '#1d1d22', 'Anton'); counter(0, 10, 100, 1, 110, '#2f8a4a', '', '%');
      bigText(0, 110, 'HE SAID HE ASSURED THEM', 18, '#555', 'center', 'Hand'); X.restore(); ks_tag(920, 196, 'HIS CLAIM IN COURT', cu - 0.3, 26); }
  } else {   // the plan with staff cards flipping to IN ON IT
    const t0 = c.w('everyone') + 0.5, t1 = c.w('it', c.w('on')) + 0.2;
    k6_plan(640, 380, 1.1, -0.02, t, { staff: () => K6_STAFF.forEach(([x, y], i) => k6_staffCard(x, y, (t - (t0 + i * (t1 - t0) / 5)) / 0.3, i)) });
    ks_tag(640, 60, 'HIS STORY: EVERYONE WHO WORKED THERE', ks_cu(c, 0.3, 0.1), 24);
  }
}, { push: [1, 1.06] });
def('defence2:juror_cu', c => {
  X.save(); ks_cam(552, 520, 2.6);
  ks_jury(c, { front: () => { const raise = ease((c.t - c.w('hundred') + 0.1) / 0.2), ey = 531 - 2 * 0.8, x0 = 552 + 14 * 0.8;
    line(x0 - 18 * 0.8 - 6, ey - 8, x0 - 18 * 0.8 + 6, ey - 8, 2.2); line(x0 + 18 * 0.8 - 6, ey - 8 - 5 * raise, x0 + 18 * 0.8 + 6, ey - 9 - 9 * raise, 2.2); } });
  X.restore();
  ks_tag(640, 650, 'A JUROR', ks_cu(c, 0.3, 0.1), 24);
}, { push: [1, 1.05] });
// ======================================================================================================================
// CONFESSED: five bank raids, "a pack of lies"
// ======================================================================================================================
function k6_folder(x, y, s, rot, label, o = {}) {   // a thin manila file, top-down: o.blur = a blurred name bar, o.glow
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 300, 380, 0.35);
  rr(-150, -210, 110, 34, 6); fs('#c8a46a', 2.5); rr(-150, -190, 300, 380, 6); fs('#d9b97a', 3);
  if (o.glow) glow(0, 0, 260, 'rgba(255,230,150,A)', 0.4 * o.glow);
  ks_fit(0, -120, label, 260, 34, '#5a4020', 'Anton');
  if (o.blur) { X.save(); X.filter = 'blur(5px)'; rr(-110, -40, 220, 50, 6); fs('#a8322a', 0); X.filter = 'none'; X.restore(); X.save(); X.rotate(-0.08); rr(-125, -52, 250, 74, 6); X.lineWidth = 4; X.strokeStyle = 'rgba(168,50,42,.8)'; X.stroke(); X.restore(); }
  for (let i = 0; i < 4; i++) line(-110, 70 + i * 26, 110 - (i % 2) * 40, 70 + i * 26, 3, 'rgba(90,64,32,.35)');
  X.restore();
}
def('confessed:witness_box', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) {   // counsel taps the stack of five files; Viccei watches
    const tap = Math.max(0, Math.sin(t * 9)) * 10;
    k6_vicBox(c, null, 0, { face: -1, eyes: 'sly', mouth: '', front: () => {
      rr(-40, 640, 560, 30, 4); fs('#6a4a30'); rr(-40, 670, 560, 100, 3); fs('#4e3624');
      for (let i = 0; i < 5; i++) { rr(250 - i * 2, 620 - i * 10, 200, 14, 3); fs(i % 2 ? '#d9b97a' : '#c8a46a', 2); }
      k6_backFig({ x: 180, y: 820, s: 1.2, t, wig: 1, gown: '#151518', arms: 'reach', reach: [125, -186 + tap / 1.2] });
    } });
    ks_tag(1080, 110, 'CROSS-EXAMINATION', ks_cu(c, 0.3, 0.2), 24);
    ks_tag(350, 560, 'CONFESSED AFTER HIS ARREST', ks_u(c, 'confessed'), 22);
  } else if (n === 1) {   // turning to the jury
    const turn = c.tc > 0.6 ? -1 : 1;
    k6_vicBox(c, c.tc > 0.6 ? 'spread' : null, 0.6, { face: turn, mouth: '' });
    k6_scard(c, 300, 30, { w: 520, head: 'HIS EVIDENCE · AS REPORTED', lines: ['IT WAS ONLY A WAY TO GET', 'HIMSELF SENT BACK TO ITALY.'], u: k6_typed(c, c.w('only'), c.w('italy') + 0.3), pop: ks_cu(c, 0.3) });
    if (c.t > c.w('italy')) ks_screen(() => { X.save(); X.translate(520, 50); for (let i = 0; i < 3; i++) { rr(-30 + i * 20, -14, 20, 28, 0); fs(['#2f8a4a', '#f4f1ea', '#c0392b'][i], 1.5); } X.restore(); });
    ks_tag(160, 640, '← THE JURY', ks_cu(c, 0.3, 0.6), 24);
  } else {   // the open-handed shrug
    const k = ease(c.tc / 0.35); k6_vicBox(c, 'spread', k, { face: -1, mouth: 'smile', eyes: 'sly' });
    k6_scard(c, 640, 30, { w: 620, quote: 1, head: 'WHAT HE HAD TOLD POLICE, IN HIS WORDS', lines: ['   "A PACK OF LIES."'], size: 34, u: k6_typed(c, c.w('pack') - 0.1, c.w('lies') + 0.2), foot: 'reported by The Times', pop: 1 });
  }
}, { push: [1, 1.05], focus: [640, 420] });
def('confessed:files_cu', c => {
  const t = c.t; ks_desk(t);
  if (ks_n(c) === 0) {
    for (let i = 0; i < 5; i++) { const u = (t - c.w('five') + 0.1 - i * 0.14) / 0.25; if (u <= 0) continue; const k = easeOutBack(clamp(u));
      X.save(); X.translate(220 + i * 210, 390 + (i % 2) * 24); X.scale(k, k); k6_folder(0, 0, 0.62, (rnd(i) - 0.5) * 0.18, 'BANK RAID ' + (i + 1), { blur: 1 }); X.restore(); }
    ks_tag(640, 80, '5 BANK RAIDS IN LONDON', ks_u(c, 'bank'), 30);
    ks_tag(640, 650, 'HE CONFESSED · LATER DENIED IN COURT', ks_u(c, 'london'), 22);
  } else {
    const a = 0.5 + 0.5 * Math.sin(t * 5);
    k6_folder(400, 380, 0.95, -0.05, 'CONFESSION', { glow: a }); k6_folder(880, 380, 0.95, 0.05, 'DENIAL', { glow: 1 - a });
    const q = easeOutBack(clamp((t - c.w('lie', c.w('the')) + 0.6) / 0.35)); X.save(); X.translate(640, 380); X.scale(q, q); X.rotate(Math.sin(t * 3) * 0.08); bigText(0, 0, '?', 220, '#c0392b', 'center', 'Anton'); X.restore();
    ks_tag(640, 650, 'WHICH PART WAS THE LIE?', ks_u(c, 'which'), 28);
  }
}, { push: [1, 1.05] });
function k6_interview(c, o = {}) {   // a bare police interview room: a bulb, a table, a tape machine; detective writing behind, a man seen from behind in front
  const t = c.t; room(470, '#2c3a40', '#1e2428'); for (let i = 0; i < 8; i++) line(i * 180, -200, i * 180, 470, 2, 'rgba(0,0,0,.15)');
  ceilingLamp(640, t, 0.4, '#3a4a40', 50); glow(640, 140, 420, 'rgba(255,230,170,A)', 0.25);
  rr(1060, 240, 120, 140, 4); fs('#1a2228', 3); bigText(1120, 310, 'INTERVIEW', 14, '#8a9aa0', 'center', 'Anton');
  ks_det({ x: 760, y: 548, s: 1, pose: 'write', face: -1, t, eyes: 'down', mouth: '' });
  rr(360, 500, 620, 24, 4); fs('#6a5a48'); rr(380, 524, 580, 200, 3); fs('#4e4236');
  const n = Math.min(9, Math.floor(c.tc * 4)); for (let i = 0; i < n; i++) { X.save(); X.translate(560 + (rnd(i) - 0.5) * 10, 500 - i * 3); X.rotate((rnd(i + 4) - 0.5) * 0.1); rr(-60, -4, 120, 8, 1); fs('#f4efe2', 1.5); X.restore(); }
  X.save(); X.translate(880, 498); rr(-70, -40, 140, 40, 6); fs('#2a2a30', 2.5); for (const k of [-1, 1]) { X.save(); X.translate(k * 32, -22); X.rotate(t * 4); circ(0, 0, 13); fs('#8a8f97', 2); line(-10, 0, 10, 0, 2); X.restore(); } circ(0, -10, 4); fs(Math.sin(t * 6) > 0 ? '#e5452e' : '#6a2a20', 1); X.restore();
  k6_backFig({ x: 470, y: 820, s: 1.15, t, col: KS_CAST.viccei.col, hairCol: KS_CAST.viccei.hairCol, skin: KS_CAST.viccei.skin });
}
def('confessed:squad_int', c => {
  k6_interview(c);
  ks_tag(980, 110, 'AFTER HIS ARREST', ks_cu(c, 0.3, 0.1), 24);
  ks_tag(640, 660, 'VICCEI, TALKING', ks_cu(c, 0.3, 0.4), 22);
}, { push: [1, 1.06], focus: [700, 420] });
def('confessed:jury_box', c => {
  ks_jury(c, {}); ks_tag(640, 80, 'THE JURY WILL DECIDE', ks_u(c, 'decide', 0.35) + 0.6, 28);
}, { push: [1, 1.06] });
// ======================================================================================================================
// LATIF'S DEFENCE
// ======================================================================================================================
def('latif_def:bailey_wide', c => {
  const t = c.t, pt = c.t > c.w('said', c.w('story')) - 0.2;
  ks_bailey(c, { dock: ['viccei', 'latif'], front: () => {
    shadowAt(870, 640, 90); k6_barrister({ x: 870, y: 640, s: 0.72, face: 1, t, pose: pt ? 'point' : 'stand' }); } });
  ks_tag(870, 400, "LATIF'S BARRISTER", ks_u(c, 'barrister'), 22);
  ks_tag(640, 670, 'A DIFFERENT STORY', ks_u(c, 'different'), 26);
}, { push: [1, 1.08], focus: [960, 450] });
function k6_sketchRoom(u, t) {   // a sketch-artist's crayon drawing of a living room: no figures; strokes appear with u
  const S = [
    () => { line(-300, 100, 300, 100, 3, '#3a3a3a'); },
    () => { X.strokeStyle = '#3a3a3a'; X.lineWidth = 3; X.strokeRect(-250, -170, 150, 120); line(-175, -170, -175, -50, 2, '#3a3a3a'); line(-250, -110, -100, -110, 2, '#3a3a3a'); },
    () => { rr(-60, 10, 230, 70, 18); X.lineWidth = 3; X.strokeStyle = '#6a3a2a'; X.stroke(); rr(-70, -20, 250, 40, 14); X.stroke(); rr(-80, 10, 30, 80, 10); X.stroke(); rr(170, 10, 30, 80, 10); X.stroke(); },
    () => { line(240, 100, 240, -60, 3, '#3a3a3a'); X.beginPath(); X.moveTo(210, -60); X.lineTo(270, -60); X.lineTo(255, -110); X.lineTo(225, -110); X.closePath(); X.lineWidth = 3; X.strokeStyle = '#c08a2a'; X.stroke(); },
    () => { X.strokeStyle = '#3a3a3a'; X.lineWidth = 2.5; X.strokeRect(-20, -150, 70, 56); X.strokeRect(70, -140, 50, 44); },
    () => { ell(40, 128, 200, 24); X.lineWidth = 2.5; X.strokeStyle = '#7a2a2a'; X.stroke(); },
  ];
  const n = S.length * clamp(u); S.forEach((f, i) => { if (i >= n) return; X.save(); X.globalAlpha = clamp(n - i); f(); X.restore(); });
}
def('latif_def:desk_top', c => {
  const t = c.t; ks_desk(t);
  X.save(); X.translate(640, 300); X.rotate(-0.02); ks_shadow(0, 0, 720, 430, 0.35); rr(-360, -215, 720, 430, 4); fs('#f2ecdc', 3);
  for (let i = 0; i < 5; i++) circ(-300 + i * 150, -215, 8), fs('#888', 2);
  const u = clamp(c.tc / (c.dur * 0.8)); k6_sketchRoom(u, t); X.restore();
  const pu = clamp(c.tc / (c.dur * 0.8)), px = 640 + Math.sin(t * 7) * 140 * (pu < 1 ? 1 : 0), py = 300 + Math.cos(t * 5.3) * 60;
  X.save(); X.translate(px, py); X.rotate(-0.7); rr(0, -9, 140, 18, 4); fs('#3a3a3a', 2); poly([[0, -9], [-18, 0], [0, 9]]); fs('#222', 2); X.restore(); ks_hand(px + 110, py + 90, -0.7, 0.7, '#6a5a4a');
  k6_scard(c, 640, 540, { w: 900, head: "LATIF'S BARRISTER SAID", lines: ["VICCEI HELD A GUN TO LATIF'S HEAD IN HIS OWN HOME,", 'AND THREATENED HIS FAMILY.'], size: 24, u: k6_typed(c, c.w('held') - 0.3, c.w('family') + 0.3), pop: 1 });
  ks_tag(1080, 70, 'COURT SKETCH', ks_cu(c, 0.3), 22);
}, { push: [1, 1.04] });
def('latif_def:dock_cu', c => {
  const t = c.t;
  if (ks_n(c) === 0) {   // Viccei shaking his head
    const sh = c.t > c.w('denied') - 0.4 && c.t < c.w('denied') + 0.9, f = sh ? (Math.floor(c.t * 6) % 2 ? 1 : -1) : -1;
    ks_dock(c, ['viccei', 'latif'], { p: [{ face: f, mouth: 'frown' }, { face: -1, eyes: 'worry', mouth: 'frown' }] });
    ks_tag(490, 600, 'DENIED IT', ks_u(c, 'denied'), 30, '#c0392b');
  } else {   // straightening his tie
    ks_dock(c, [], {});
    X.save(); X.beginPath(); X.rect(-200, -200, W + 400, 700); X.clip();
    k6_vic({ x: 490, y: 600, s: 1.35, face: -1, t, eyes: 'sly', mouth: 'smile' }, 'tie', 1);
    ks_def('latif', { x: 790, y: 600, s: 1.35, face: -1, t: t + 1, eyes: 'worry', mouth: 'frown' }); X.restore();
    ks_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');
    k6_scard(c, 940, 40, { w: 520, head: 'HIS ANSWER, REPORTED', lines: ['NOT HIS STYLE, HE SAID.'], u: k6_typed(c, c.w('not', c.w('that')) - 0.2, c.w('style') + 0.2), pop: 1 });
  }
}, { push: [1.02, 1.1], focus: [490, 360] });
// ======================================================================================================================
// THE CROWN WITNESS (unnamed; from behind; a plaster on his nose; no injury shown)
// ======================================================================================================================
def('witness:bailey_wide', c => {
  const t = c.t, u = clamp((c.tc - 0.4) / (c.dur - 0.9)), x = lerp(1040, 640, u), walking = u > 0 && u < 1;
  X.save(); ks_cam(lerp(980, 700, ease(u)), 420, 1.35);
  ks_bailey(c, { dock: ['viccei', 'latif', 'x1'], front: () => {
    shadowAt(x, 572, 60); person({ x, y: 572, s: 0.6, face: -1, walk: walking ? 1 : 0, t, col: '#4a4f5a', col2: '#e8e2d3', tie: '#2b3a5a', hair: 'short', hairCol: '#3a2a20', eyes: 'down' });
    k6_shade(x, 572, 0.6, false, 0.85); } });
  X.restore();
  ks_tag(640, 90, 'ONE OF THE DEFENDANTS', ks_u(c, 'defendants'), 24);
  ks_tag(640, 640, 'AN INSURANCE COMPANY ASSOCIATE', ks_u(c, 'insurance'), 22);
  ks_tag(640, 690, 'CHANGES SIDES', ks_u(c, 'changed'), 24, '#c0392b');
}, { push: [1, 1] });
function k6_witBack(c, o = {}) { ks_witBox(c, { who: (x, y, s) => k6_backFig(Object.assign({ x, y: y - 40, s, t: c.t, col: '#4a4f5a', hairCol: '#3a2a20' }, o)) }); }
def('witness:witness_box', c => {
  const n = ks_n(c);
  if (n === 0) {   // the oath, face turned away
    k6_witBack(c, { arms: 'oath', up: ks_cu(c, 0.5, 0.2) });
    ks_tag(640, 90, 'EVIDENCE FOR THE PROSECUTION', ks_u(c, 'evidence') + 0.3, 26);
    ks_tag(1060, 640, 'WITNESS · UNNAMED', ks_cu(c, 0.3, 0.3), 20);
  } else if (n === 1) {   // a week before sentencing: the plaster seen in profile
    k6_witBack(c, { profile: 1 });
    ks_tag(640, 90, 'A WEEK BEFORE HIS SENTENCING', ks_u(c, 'week'), 26);
  } else if (n === 2) {
    k6_witBack(c, { profile: 1 });
    ks_tag(640, 90, 'THE NIGHT BEFORE', ks_u(c, 'night'), 28);
    ks_tag(640, 650, 'ATTACKED IN WANDSWORTH PRISON', ks_u(c, 'wandsworth'), 24, '#c0392b');
  } else {   // in court with a plaster on his nose: push in on it
    X.save(); const k = ease(c.u); ks_cam(lerp(640, 690, k), lerp(360, 350, k), lerp(1.0, 1.7, k)); k6_witBack(c, { profile: 1 }); X.restore();
    ks_tag(960, 230, 'A PLASTER ON HIS NOSE', ks_u(c, 'plaster'), 26);
  }
}, { push: [1, 1.05], focus: [700, 360] });
def('witness:card_cu', c => {
  ks_desk(c.t); X.save(); X.translate(640, 360); X.rotate(-0.04); ks_shadow(0, 0, 600, 360, 0.35); rr(-300, -180, 600, 360, 4); fs('#fbf8ee', 3);
  bigText(0, -130, 'SENTENCE', 34, '#1d1d22', 'center', 'Anton'); line(-260, -100, 260, -100, 2, 'rgba(0,0,0,.3)');
  bigText(-240, -60, 'THE CROWN WITNESS', 20, '#333', 'left', KS_TYPE); bigText(-240, -28, 'INSURANCE COMPANY ASSOCIATE', 20, '#333', 'left', KS_TYPE); X.restore();
  stamp(640, 440, '5 YEARS', (c.t - c.w('five') + 0.1) / 0.3, '#c0392b', -0.12, 90);
}, { push: [1, 1.06] });
def('witness:desk_top', c => {
  const t = c.t; ks_desk(t); X.save(); X.translate(640, 370); ks_shadow(0, 0, 900, 420, 0.35); rr(-450, -210, 900, 420, 3); fs('#d8d2c0', 3);
  bigText(-420, -180, 'PRISON · WING PLAN', 18, '#333', 'left', KS_TYPE);
  rr(-420, -40, 840, 80, 2); fs('#efe9d8', 2.5);
  for (let i = 0; i < 9; i++) { rr(-420 + i * 93, -150, 86, 100, 2); fs('#c9c2ae', 2); rr(-420 + i * 93, 50, 86, 100, 2); fs('#c9c2ae', 2); }
  const u = clamp(c.tc / (c.dur - 0.2)), ax = lerp(-380, 60, u), bx = lerp(380, -60, u), stop = clamp((u - 0.75) / 0.1);
  const tok = (x, y, col) => { circ(x, y, 22); fs(col, 2.5); circ(x, y, 9); fs('rgba(0,0,0,.25)', 0); };
  tok(ax, -12, '#5a7a9a'); tok(bx, 12, '#7a3a3a');
  if (stop > 0) { X.save(); X.translate(bx, -40); X.scale(easeOutBack(stop), easeOutBack(stop)); bigText(0, -18, '!', 50, '#c0392b', 'center', 'Anton'); X.restore(); }
  X.restore();
  ks_tag(640, 640, 'ANOTHER PRISONER THREATENED HIM', ks_u(c, 'threatened'), 24, '#c0392b');
}, { push: [1, 1.05] });
// ======================================================================================================================
// THE VERDICT
// ======================================================================================================================
def('verdict:jury_box', c => {
  const t = c.t;
  if (ks_n(c) === 0) {
    ks_jury(c, { foreman: (c.tc - 1.2) / 0.6, text: 'VERDICT' });
    ks_tag(640, 70, 'DID THE JURY BELIEVE EITHER?', ks_cu(c, 0.3, 0.1), 26);
    ks_tag(1080, 660, 'THE FOREMAN', ks_cu(c, 0.3, 1.6), 22);
  } else {   // the foreman unfolds the slip
    ks_jury(c, { foreman: 1, text: '' });
    const op = ease(c.tc / 0.6); X.save(); X.translate(552 + 46, 640 + (-6 - 84 + 6 + 12 + 24) * 0.9 - 30); X.scale(1, lerp(0.15, 1, op)); rr(-80, -60, 160, 120, 4); fs('#fbf8ee', 2.5);
    if (op > 0.9) { bigText(0, -30, 'GUILTY', 26, '#a8322a', 'center', 'Anton'); line(-60, 4, 60, 4, 2, 'rgba(0,0,0,.25)'); line(-60, 26, 40, 26, 2, 'rgba(0,0,0,.25)'); } X.restore();
    calendar(1120, 170, 1.1, 'JAN', '30'); ks_tag(1120, 270, '1989', ks_u(c, 'thirtieth'), 26);
  }
}, { push: [1, 1.06], focus: [560, 420] });
def('verdict:dock_cu', c => {
  const t = c.t;
  if (ks_n(c) === 0) {   // Latif gripping the rail
    ks_dock(c, [], {});
    X.save(); X.beginPath(); X.rect(-200, -200, W + 400, 700); X.clip();
    k6_lat({ x: 640, y: 600, s: 1.5, face: 1, t, eyes: 'worry', mouth: 'frown', sweat: 1 }, 'rail', (505 - 600) / 1.5 + Math.sin(t * 30) * 0.8); X.restore();
    ks_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');
    for (const k of [-1, 1]) { circ(640 + k * 46 * 1.5, 505 + Math.sin(t * 30) * 1.2, 13); fs(SKIN, 3); }
    ks_tag(640, 620, "LATIF'S STORY", ks_u(c, 'latif'), 26);
  } else {   // four men found guilty: two named, two faces in shadow
    const ids = ['x1', 'viccei', 'latif', 'x2'];
    ks_dock(c, ids, { xs: [190, 490, 790, 1090], p: [{ eyes: 'down' }, { eyes: 'dot', mouth: '' }, { eyes: 'worry', mouth: 'frown' }, { eyes: 'down' }],
      after: (i, x) => { if (i === 0 || i === 3) k6_shade(x, 600, 1.35); } });
    ks_tag(640, 70, 'FOUR MEN', ks_u(c, 'four'), 28);
    [190, 490, 790, 1090].forEach((x, i) => { const u = (t - c.w('guilty') - i * 0.18) / 0.3; if (u > 0) ks_screen(() => stamp(x, 455, 'GUILTY', u, '#c0392b', -0.12 + i * 0.05, 44)); });
    ks_tag(490, 600, 'VICCEI', ks_u(c, 'viccei'), 26); ks_tag(790, 600, 'LATIF', ks_u(c, 'latif'), 26);
  }
}, { push: [1, 1.05] });
// ======================================================================================================================
// SENTENCES: 22, 18, 16 YEARS
// ======================================================================================================================
def('sentences:dock_cu', c => {
  const t = c.t, first = ks_n(c) === 0;
  X.save(); const k = ease(c.u); if (first) ks_cam(lerp(640, 520, k), 360, lerp(1, 1.15, k)); else ks_cam(lerp(700, 760, k), 360, lerp(1.05, 1.15, k));
  ks_dock(c, ['viccei', 'latif', 'x1'], { xs: [380, 700, 1020], p: [{ face: 1, eyes: 'dot', mouth: '' }, { face: -1, eyes: 'down', mouth: 'frown' }, { eyes: 'down' }], after: (i, x) => { if (i === 2) k6_shade(x, 600, 1.35); } });
  k6_sentence(380, 590, 'VALERIO VICCEI', 'CONVICTED · 22 YEARS', (t - c.w('twenty')) / 0.5 + (first ? 0 : 9), 0.9);
  if (!first) { k6_sentence(700, 590, 'PARVEZ LATIF', 'CONVICTED · 18 YEARS', 9, 0.9); k6_sentence(1020, 590, 'THE FAKE GUARD', 'CONVICTED · 16 YEARS', (t - c.w('sixteen')) / 0.5 + 0.3, 0.9); }
  X.restore();
}, { push: [1, 1] });
def('sentences:latif_cu', c => {
  const t = c.t, d = ease((t - c.w('eighteen')) / 0.5);
  ks_dock(c, [], {});
  X.save(); X.beginPath(); X.rect(-200, -200, W + 400, 700); X.clip(); X.translate(0, 14 * d);
  ks_def('latif', { x: 640, y: 600, s: 1.5, face: 1, t, eyes: d > 0.3 ? 'down' : 'worry', mouth: 'frown' }); X.restore();
  ks_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');
  k6_sentence(640, 600, 'PARVEZ LATIF · THE OWNER', 'CONVICTED · 18 YEARS', (t - c.w('eighteen')) / 0.5 + 0.2, 1);
  ks_tag(640, 70, 'THE OWNER', ks_u(c, 'owner'), 26);
}, { push: [1, 1.08], focus: [640, 380] });
// ======================================================================================================================
// THE JUDGE: charm, betrayal, greed
// ======================================================================================================================
function k6_benchCard(c, lines, from, to, o = {}) { k6_scard(c, 640, o.y ?? 548, { w: o.w || 980, quote: 1, head: o.head || 'THE JUDGE, AS REPORTED', lines, size: o.size || 28, u: k6_typed(c, from, to), foot: 'The Times', pop: 1 }); }
def('charm:judge_low', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) { ks_judge(c, {}); ks_tag(1040, 200, 'THE JUDGE', ks_cu(c, 0.3, 0.1), 26); ks_tag(1070, 300, 'TO VICCEI →', ks_u(c, 'viccei'), 24); }
  else if (n === 1) {   // leaning forward
    const lean = ease(c.tc / 1.2); ks_judge(c, { s: lerp(2.4, 2.7, lean), y: lerp(800, 840, lean) });
    k6_benchCard(c, ['THOSE QUALITIES SERVED', '"TO MAKE YOU A DANGEROUS MAN"'], c.w('those'), c.w('dangerous') + 0.5);
  } else {   // unmoved
    ks_judge(c, { s: 2.7, y: 840 });
    k6_benchCard(c, ['THOSE QUALITIES SERVED', '"TO MAKE YOU A DANGEROUS MAN"'], 0, 1);
    const u = clamp((t - c.w('dangerous')) / 0.5); if (u > 0) ks_screen(() => line(560, 655, lerp(560, 860, u), 655, 6, '#c0392b'));
  }
}, { push: [1, 1.06], focus: [640, 300] });
def('charm:dock_cu', c => {
  const t = c.t, b = Math.max(0, Math.sin(clamp((t - c.w('charm') + 0.2) / 1.2) * Math.PI));
  ks_dock(c, [], {});
  X.save(); X.beginPath(); X.rect(-200, -200, W + 400, 700); X.clip(); X.translate(0, 18 * b);
  ks_viccei({ x: 640, y: 600, s: 1.5, face: 1, t, eyes: b > 0.3 ? 'shut' : 'sly', mouth: 'smile' }); X.restore();
  ks_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');
  k6_scard(c, 640, 20, { w: 900, quote: 1, head: 'THE JUDGE TO VICCEI, AS REPORTED', lines: ['"A MAN OF CHARM, COURTESY', 'AND SUBSTANTIAL ABILITY"'], size: 28, u: k6_typed(c, c.w('a', c.w('seen')), c.w('ability') + 0.5), foot: 'The Times', pop: 1 });
  ks_tag(640, 610, 'VICCEI · 22 YEARS', ks_cu(c, 0.3, 0.2), 22);
}, { push: [1, 1.05], focus: [640, 400] });
def('betrayal:latif_cu', c => {
  const t = c.t; ks_dock(c, [], {});
  X.save(); X.beginPath(); X.rect(-200, -200, W + 400, 700); X.clip(); X.translate(0, 12);
  ks_def('latif', { x: 640, y: 600, s: 1.5, face: -1, t, eyes: 'down', mouth: 'frown' }); X.restore();
  ks_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');
  ks_tag(640, 600, 'LATIF · THE OWNER', ks_u(c, 'latif'), 26);
  ks_tag(200, 90, '← THE JUDGE', ks_u(c, 'turned'), 22);
}, { push: [1, 1.08], focus: [640, 380] });
def('betrayal:box_cu', c => {
  ks_boxCU(c.t, { num: 1107, buckle: 1, open: 0.25, dark: 1, neighbours: (dx, dy) => ({ open: (dx + dy) % 2 ? 0.5 : 0, lit: 0 }) });
  k6_flash(c); ks_tag(640, 640, 'HIS CUSTOMERS', ks_u(c, 'customers'), 30);
  ks_tag(1090, 70, 'JULY 1987', ks_cu(c, 0.3, 0.1), 22);
}, { push: [1.05, 1.15] });
def('betrayal:backroom_door', c => {
  const t = c.t; X.save(); ks_cam(912, 420, 1.9); ks_lobby(t, { backDoor: 0, dark: 0.35, static: 1 });
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = `rgba(255,220,150,${0.35 + 0.15 * Math.sin(t * 9) * Math.sin(t * 2.3)})`; X.fillRect(862, 554, 100, 6); X.restore(); X.restore();
  k6_flash(c); ks_tag(640, 640, 'HIS OWN GUARDS', ks_u(c, 'guards'), 30);
  ks_tag(640, 80, 'ATTACKED BY THE ROBBERS', ks_u(c, 'attacked'), 24, '#c0392b');
}, { push: [1, 1.08] });
def('betrayal:judge_low', c => {
  ks_judge(c, { s: 2.6, y: 830 });
  k6_benchCard(c, ['"A WORSE CASE OF BETRAYAL OF TRUST', 'WILL BE DIFFICULT TO IMAGINE"'], c.w('worse') - 0.2, c.w('imagine') + 0.4, { head: 'THE JUDGE TO LATIF, AS REPORTED', size: 28 });
}, { push: [1, 1.06], focus: [640, 300] });
// the judge's notes (top-down on the bench): DOMINATED, then GREED underlined twice
const K6_NX = 640, K6_NY = 360;
function k6_notes(c, o) {
  deskTop('#5a3e28', c.t, true); X.save(); X.translate(K6_NX, K6_NY); X.rotate(-0.03); ks_shadow(0, 0, 700, 520, 0.35); rr(-350, -260, 700, 520, 4); fs('#f6f1e2', 3);
  for (let i = 0; i < 12; i++) line(-330, -200 + i * 40, 330, -200 + i * 40, 1.5, 'rgba(60,110,160,.3)'); line(-250, -250, -250, 250, 1.5, 'rgba(200,60,60,.35)');
  bigText(-230, -222, 'SENTENCING NOTES', 26, '#1d2a5a', 'left', 'Hand');
  bigText(-230, -140, 'LATIF:', 34, '#1d2a5a', 'left', 'Hand');
  bigText(-230, -60, 'DOMINATED', 46, '#1d2a5a', 'left', 'Hand'); bigText(30, -60, "by V.'s stronger", 26, '#1d2a5a', 'left', 'Hand'); bigText(30, -26, 'personality', 26, '#1d2a5a', 'left', 'Hand');
  bigText(-230, 80, 'BUT:', 34, '#1d2a5a', 'left', 'Hand'); bigText(-110, 80, 'GREED', 60, '#1d2a5a', 'left', 'Hand');
  if (o.d > 0) line(-232, -28, lerp(-232, 20, o.d), -28, 5, '#a8322a');
  if (o.g1 > 0) line(-112, 120, lerp(-112, 90, o.g1), 120, 5, '#a8322a'); if (o.g2 > 0) line(-112, 136, lerp(-112, 90, o.g2), 136, 5, '#a8322a');
  X.restore();
  const tip = o.tip; k6_penHand(tip[0], tip[1], '#8a2020', '#f4f1ea', o.lift || 0);
}
def('greed:notes_cu', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) { const d = clamp((t - c.w('dominated')) / 0.6), tx = K6_NX + lerp(-232, 20, d), ty = K6_NY - 28 - 0.03 * (tx - K6_NX);
    X.save(); ks_cam(560, 330, lerp(1.1, 1.25, ease(c.u))); k6_notes(c, { d, g1: 0, g2: 0, tip: d >= 1 ? [K6_NX + 120, K6_NY + 20] : [tx, ty], lift: d >= 1 ? 14 : (d > 0 ? 0 : 14) }); X.restore();
    ks_tag(1060, 640, 'HE ACCEPTED', ks_u(c, 'accepted'), 24);
  } else { const g1 = clamp((t - c.w('greed') - 0.05) / 0.5), g2 = clamp((t - c.w('greed') - 0.7) / 0.5), g = g2 > 0 ? g2 : g1, tx = K6_NX + lerp(-112, 90, g), ty = K6_NY + (g2 > 0 ? 136 : 120) - 0.03 * (tx - K6_NX);
    X.save(); ks_cam(lerp(560, 640, ease(c.u)), lerp(400, 440, ease(c.u)), lerp(1.4, 1.75, ease(c.u))); k6_notes(c, { d: 1, g1, g2, tip: [tx, ty] }); X.restore();
    ks_tag(1040, 640, 'PLAYED ITS PART TOO', ks_u(c, 'played'), 26);
  }
}, { push: [1, 1] });
// ======================================================================================================================
// RECOVERED: the ledger again
// ======================================================================================================================
const K6_LX = 640, K6_LY = 380;
function k6_ledger(c, rec, o = {}) {   // the STOLEN ledger with its question mark; rec 0..1 writes RECOVERED £10,500,000 below it
  ks_desk(c.t); ks_ledger(K6_LX, K6_LY, 1, { title: 'STOLEN', rows: [] });
  X.save(); X.translate(K6_LX, K6_LY); bigText(183, -186, 'NOTES', 28, 'rgba(47,107,58,.7)', 'center', 'Anton');
  bigText(-183, -70, '?', 170, '#1d2a5a', 'center', 'Hand');
  const txt = 'RECOVERED: £10,500,000', k = Math.floor(txt.length * clamp(rec)); X.font = 'bold 28px Hand';
  bigText(-350, 46, txt.slice(0, k), 28, '#2f6b3a', 'left', 'Hand'); const ex = -350 + X.measureText(txt.slice(0, k)).width;
  if (o.rest) { const r = clamp(o.rest); X.save(); X.setLineDash([10, 10]); for (let i = 0; i < 4; i++) line(-340, 92 + i * 34, lerp(-340, -20, r), 92 + i * 34, 2, 'rgba(168,50,42,.35)'); X.restore(); }
  X.restore();
  return [K6_LX + ex + 4, K6_LY + 46 + 8];
}
def('recovered:desk_top', c => {
  const t = c.t;
  if (!ks_has(c, 'pie')) { k6_ledger(c, 0); k6_pen(K6_LX + 60, K6_LY + 150 + Math.sin(t * 2) * 6, -0.5, 1, 20); ks_tag(640, 660, 'RECOVERED', 1, 26, '#46965a'); return; }
  ks_desk(t); const u = ease((t - c.w('third') + 0.2) / 0.6);
  X.save(); X.translate(470, 370); ks_shadow(0, 0, 440, 440, 0.35); circ(0, 0, 220); fs('#f4efe2', 3);
  if (u > 0) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 220, -Math.PI / 2, -Math.PI / 2 + u * Math.PI * 2 / 3); X.closePath(); fs('#46965a', 3); }
  for (const a of [0, 1, 2]) line(0, 0, Math.cos(-Math.PI / 2 + a * Math.PI * 2 / 3) * 220, Math.sin(-Math.PI / 2 + a * Math.PI * 2 / 3) * 220, 2, 'rgba(0,0,0,.3)');
  if (u >= 1) { bigText(100, -60, '£10.5m', 34, '#fff', 'center', 'Anton'); bigText(-70, 80, '?', 90, '#a8322a', 'center', 'Hand'); } X.restore();
  ks_tag(470, 650, 'POLICE ESTIMATE: ABOUT £30m', ks_u(c, 'police'), 24);
  X.save(); X.translate(980, 360); X.rotate(0.05); ks_shadow(0, 0, 300, 200, 0.3); rr(-150, -100, 300, 200, 4); fs('#fbf8ee', 3);
  bigText(0, -50, 'RECOVERED', 28, '#2f6b3a', 'center', 'Anton'); bigText(0, 20, '≈ 1/3', 62, '#1d1d22', 'center', 'Anton'); X.restore();
}, { push: [1, 1.05] });
def('recovered:ledger_cu', c => {
  const t = c.t;
  if (ks_n(c) === 0) {
    const rec = clamp((t - c.w('ten') + 0.1) / Math.max(0.6, c.w('pounds') - c.w('ten') + 0.3));
    X.save(); ks_cam(K6_LX - 160, K6_LY + 20, lerp(1.45, 1.6, ease(c.u))); const tip = k6_ledger(c, rec);
    k6_penHand(tip[0], tip[1] + Math.sin(t * 18) * (rec > 0 && rec < 1 ? 3 : 0), '#2c3f63', null, rec > 0 && rec < 1 ? 0 : 14); X.restore();
    ks_tag(1000, 90, 'THE JUDGE PUT IT AT', ks_u(c, 'put'), 24);
  } else {   // the long empty column: the rest
    const k = ease(c.u); X.save(); ks_cam(K6_LX - 180, lerp(K6_LY + 60, K6_LY + 150, k), 1.9); k6_ledger(c, 1, { rest: (t - c.w('rest')) / 1.2 });
    k6_pen(K6_LX + 40, K6_LY + 240 + Math.sin(t * 2) * 5, -0.5, 1, 20); X.restore();
    ks_tag(1000, 300, 'THE REST', ks_u(c, 'rest'), 30); ks_tag(1000, 380, 'GONE', ks_u(c, 'gone'), 36, '#c0392b');
  }
}, { push: [1, 1] });
