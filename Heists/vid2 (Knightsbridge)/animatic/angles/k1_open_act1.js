// k1_open_act1: Cold open (sign, thuds, hook, teaser) + Act I (what_is, usual_way, latif_open, empty, debt). Prefix k1_. Built on k0_sets.js.
// ---------- helpers ----------
function k1_glassOver(x, y, w, h, t, a = 0.5) {   // what the glass reflects from outside: Harrods' terracotta front and warm windows, a sheen
  X.save(); rr(x, y, w, h, 2); X.clip(); X.globalAlpha = 0.18 * a / 0.5; X.fillStyle = '#b5603c'; X.fillRect(x, y + h * 0.05, w, h * 0.4);
  for (let i = 0; i < Math.ceil(w / 120) + 1; i++) { const wx = x + 30 + i * 120 - ((t * 6) % 120); rr(wx, y + h * 0.08, 60, h * 0.13, 20); fs('#ffd98a', 0); rr(wx, y + h * 0.25, 60, h * 0.13, 20); fs('#ffd98a', 0); }
  X.globalAlpha = 1; X.globalCompositeOperation = 'lighter'; X.fillStyle = `rgba(255,255,255,${0.09 * a / 0.5})`;
  X.beginPath(); X.moveTo(x + w * 0.1, y); X.lineTo(x + w * 0.3, y); X.lineTo(x + w * 0.05, y + h); X.lineTo(x - w * 0.15, y + h); X.closePath(); X.fill();
  X.beginPath(); X.moveTo(x + w * 0.62, y); X.lineTo(x + w * 0.68, y); X.lineTo(x + w * 0.43, y + h); X.lineTo(x + w * 0.37, y + h); X.closePath(); X.fill(); X.restore();
}
function k1_doorClose(t, o = {}) {   // close on the glass door from OUTSIDE: brass frame, the dark lobby beyond, the notice taped inside
  X.fillStyle = '#1f3a48'; X.fillRect(-200, -200, W + 400, H + 400); rr(250, -60, 780, 840, 6); fs('#c9a24a', 6);
  rr(290, -30, 700, 790, 2); fs('#0f1a22', 3); glow(820, 120, 160, 'rgba(255,230,170,A)', 0.25); circ(820, 120, 26); fs('rgba(240,230,210,.25)', 0);
  rr(560, 520, 360, 40, 4); fs('rgba(90,70,50,.5)', 0); for (let i = 0; i < 3; i++) { rr(590 + i * 100, 470, 70, 50, 4); fs('rgba(120,140,150,.35)', 0); }
  if (o.notice !== false) ks_notice(640, 330, 1.05, -0.02, { shadow: true });
  if (o.hand) o.hand();
  k1_glassOver(290, -30, 700, 790, t, 0.55); rr(930, 280, 22, 150, 8); fs('#c9a24a', 3);
}
function k1_doorHand(c, cx, cy, z, tap = 0) {   // the front door from inside, held open; a hand in a shirt cuff on its edge, the owner off frame right
  X.save(); ks_cam(cx, cy, z); ks_doorIn(c.t, { open: 0.6, notice: 1, traffic: 1 });
  const ex = 386 + 508 * (1 - 0.85 * ease(0.6)), hy = 392 + Math.sin(c.t * 1.3) * 2 - Math.max(0, Math.sin(c.t * 7)) * 3 * tap;
  ks_hand(ex + 10, hy, -Math.PI / 2, 1.0, '#f3f1ea', '#e8e4da', '#c48a5e'); X.restore();
}
function k1_legs(x, y, s, t, col, jacket) {   // a man cropped at the waist by the frame: trousers, polished shoes, walking right
  const m = motionOf({ x, s, t, walk: 1, col }); shadowAt(x, y + 2, 70 * s); X.save(); X.translate(x, y); X.scale(s, s); const hip = -70 + m.bob;
  rr(-38, hip - 400, 76, 410, 6); fs(jacket || col, 2.5); line(0, hip - 400, 0, hip + 8, 2, 'rgba(0,0,0,.3)');
  for (const k of [-1, 1]) { const lp = m.phase + (k > 0 ? 0 : Math.PI), a = Math.sin(lp) * 0.42, lift = Math.max(0, Math.cos(lp)) * 12;
    const fx = k * 9 + Math.sin(a) * 70, fy = hip + Math.cos(a) * 70 - lift, kx = k * 9 + Math.sin(a) * 35 + lift * 0.9, ky = hip + 35 - lift * 0.4;
    X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 17; X.strokeStyle = INK; X.beginPath(); X.moveTo(k * 9, hip); X.lineTo(kx, ky); X.lineTo(fx, fy - 6); X.stroke();
    X.lineWidth = 13; X.strokeStyle = col; X.stroke();
    ell(fx + 7, fy - 4, 15, 7); fs('#0e0e12', 2.5); ell(fx + 12, fy - 7, 4, 1.6); fs('rgba(255,255,255,.85)', 0); }
  X.restore();
}
function k1_latif(x, y, s, t, o = {}) {   // Latif seated (feet hidden by the desk) with hands placed where the shot needs them: o.l, o.r = [x,y] local
  const f = o.face ?? 1, p = Object.assign({}, KS_CAST.latif, { x, y, s, t, face: f }, o), m = motionOf(p);
  X.save(); X.translate(x, y); X.scale(s, s);
  const by = -84 - m.breathe * 0.5, sh = by + 12, hy = by - 52;
  rr(-30, by, 60, 90, 22); fs(KS_CAST.latif.col);
  X.save(); X.translate(3 * f + (o.tieOpen || 0) * 6, by + 8); X.rotate((0.28 + (o.tieOpen || 0) * 0.35) * f); X.beginPath(); X.moveTo(-5, 0); X.lineTo(5, 0); X.lineTo(7, 34); X.lineTo(0, 42); X.lineTo(-7, 34); X.closePath(); fs(KS_CAST.latif.tie, 2); rr(-7, -4, 14, 9, 3); fs(KS_CAST.latif.tie, 2); X.restore();
  const L = o.l || [-30 * f, sh + 48], Rr = o.r || [36 * f, sh + 46];
  X.save(); X.translate(0, by + 4); X.rotate(m.tilt + (o.tilt || 0)); X.translate(0, -(by + 4));
  const eyes = m.blink && ['dot', 'worry', 'down', undefined].includes(o.eyes) ? 'shut' : o.eyes;
  head(Object.assign({}, p, { eyes }), hy, f); X.restore();
  for (const [sx, tgt] of [[-22, L], [22, Rr]]) { line(sx, sh, tgt[0], tgt[1], 5); mitten(tgt[0], tgt[1], KS_CAST.latif.skin); }
  X.restore();
}
const k1_TAGY = 66;
// ======================================================================================================================
// COLD OPEN · sign
// ======================================================================================================================
def('sign:street_wide', c => {
  ks_street(c.t, { notice: clamp((c.tc - 3.4) / 0.6), couple: 1, traffic: 1 });
  ks_tag(220, 70, 'SUNDAY, 12 JULY 1987', ks_u(c, 'sunday'), 26); ks_tag(220, 130, 'KNIGHTSBRIDGE, LONDON', ks_u(c, 'knightsbridge'), 24);
}, { push: [1.0, 1.1], focus: [640, 440] });
def('sign:door_cu', c => {
  const enter = ease(c.tc / 0.5), leave = ease((c.tc - 3.4) / 0.6), sm = Math.sin(c.tc * 3.2);
  k1_doorClose(c.t, { hand: () => { const hx = lerp(1100, lerp(600, 760, 0.5 + 0.5 * sm), enter) + leave * 500, hy = lerp(-120, 134, enter) - leave * 300; ks_hand(hx, hy, -2.45, 0.9, '#2a2e3a', '#2a2e3a', SKIN); } });
  ks_tag(640, 640, 'OPPOSITE HARRODS', ks_u(c, 'harrods'), 28);
}, { push: [1.0, 1.06], focus: [640, 330] });
def('sign:sign_insert', c => {
  X.fillStyle = '#0f1a22'; X.fillRect(-200, -200, W + 400, H + 400); glow(640, 360, 600, 'rgba(255,240,210,A)', 0.12);
  const n = ks_n(c), T = (a, b, u) => lerp(a, b, clamp(u)) / 63;
  const type = n === 0 ? Math.max(T(0, 6, c.tc / 0.7), T(6, 16, (c.t - c.w('the', c.start)) / Math.max(0.3, c.w('closed') + 0.2 - c.w('the', c.start)))) :
    Math.max(16 / 63, T(16, 28, ks_u(c, 'improvements', 0.5)), c.since('improvements') > 0.5 ? T(28, 43, ks_u(c, 'to', 0.8, c.w('improvements'))) : 0, c.since('security') > 0 ? T(43, 49, ks_u(c, 'system', 0.4)) : 0, c.since('system') > 0.5 ? T(49, 63, (c.since('system') - 0.5) / 0.6) : 0);
  ks_notice(640, 365, 1.42, -0.015, { type, hi: n === 1 ? clamp((c.since('system') - 0.2) / 0.8) : 0 });
  k1_glassOver(-200, -200, W + 400, H + 400, c.t, 0.35);
}, { push: c => ks_n(c) ? [1.05, 1.4] : [1.0, 1.05], focus: [640, 395] });
// ======================================================================================================================
// COLD OPEN · thuds
// ======================================================================================================================
const k1_GANG = [{ xw: -400, z: 1.45, side: -1, ph: 0.0, col: '#23262e' }, { xw: 380, z: 1.85, side: 1, ph: 0.45, col: '#2c2a26' }, { xw: -60, z: 2.65, side: 1, ph: 0.8, col: '#262a33' }];
function k1_vaultSmash(c, smashed) {   // the gang at the walls; one shake + spark per strike
  const P = 1.0; let shake = 0;
  for (const g of k1_GANG) shake += Math.exp(-(((c.t + g.ph) % P + P) % P) * 14) * 7 / g.z;
  X.save(); X.translate(Math.sin(c.t * 61) * shake, Math.cos(c.t * 47) * shake);
  ks_vault(c.t, { smashed, debris: smashed, behind: () => {
    for (const g of [...k1_GANG].sort((a, b) => b.z - a.z)) { const p = ks_vaultAt(g.xw, g.z), sw = ks_swing(c.t, g.ph, P); shadowAt(p.x, p.y, 110 * p.s);
      ks_gang({ x: p.x, y: p.y, s: p.s, tool: 'hammer', swing: sw, side: g.side, t: c.t + g.ph * 3, col: g.col });
      const since = ((c.t + g.ph) % P + P) % P; if (since < 0.12) { const hx = p.x + g.side * 142 * p.s, hy = p.y - 131 * p.s, k = 1 - since / 0.12;
        for (let i = 0; i < 8; i++) { const a = i * 0.785 + g.ph; line(hx + Math.cos(a) * 14 * p.s, hy + Math.sin(a) * 14 * p.s, hx + Math.cos(a) * 46 * p.s * (1.2 - k * 0.2), hy + Math.sin(a) * 46 * p.s, 3, `rgba(255,240,170,${k})`); } } } } });
  X.restore();
}
def('thuds:vault_wide', c => {
  const n = ks_n(c);
  if (n === 0) { k1_vaultSmash(c, lerp(0.08, 0.25, c.u)); ks_tag(640, k1_TAGY, '"IMPROVEMENTS"', ks_u(c, 'improvements'), 30); return; }
  k1_vaultSmash(c, lerp(0.3, 0.8, ease(c.u * 1.1))); ks_tag(640, 650, 'ONE AFTER ANOTHER', ks_u(c, 'one'), 28);
}, { push: [1.0, 1.04], focus: [640, 330] });
def('thuds:box_cu', c => {
  const P = 0.8, ph = 0.35, hits = Math.floor((c.tc + ph) / P), sw = ks_swing(c.tc, ph, P), opened = clamp((c.tc - 2.08) / 0.12);
  ks_boxCU(c.t, { num: 2209, buckle: clamp(hits * 0.34 + (sw > 0.97 ? 0.05 : 0)), open: opened, hammer: opened > 0 ? lerp(0.98, 0.3, opened) : sw });
  ks_bub(c, 0.35, 1040, 570, ['Next one.'], { tail: [1280, 540], s: 0.95 });
}, { push: [1.02, 1.1], focus: [700, 380] });
def('thuds:street_wide', c => {
  const e = ease((c.t - c.w('nobody')) / 1.6); X.save(); ks_cam(lerp(640, 330, e), lerp(360, 360, e), lerp(1, 1.55, e));
  ks_street(c.t, { view: 'across', notice: 1, shoppersBack: 6 }); X.restore();
  ks_tag(1000, k1_TAGY, 'SUNDAY SHOPPERS', ks_u(c, 'sunday'), 26); ks_tag(900, 650, 'NOBODY LOOKS TWICE', ks_u(c, 'nobody'), 28);
}, { push: [1.0, 1.02] });
// ======================================================================================================================
// COLD OPEN · hook
// ======================================================================================================================
def('hook:door_in', c => {
  const n = ks_n(c);
  if (n === 0) { const e = ease(c.u); X.save(); ks_cam(lerp(640, 760, e), lerp(360, 380, e), lerp(1, 1.3, e)); ks_doorIn(c.t, { notice: 1, lockGlow: 1 }); X.restore();
    ks_tag(300, 160, 'NO BROKEN GLASS', ks_u(c, 'broken'), 26); ks_tag(1040, 560, 'LOCK: NOT FORCED', ks_u(c, 'broken') - 1.6, 26); ks_tag(640, k1_TAGY, 'A TUNNEL?', ks_u(c, 'tunnel'), 30); return; }
  if (n === 1) {
    const op = clamp(c.tc / 0.45); X.save(); ks_cam(640, 560, 2.0);
    ks_doorIn(c.t, { open: op * 0.85, notice: 1 });
    for (const [k, t0, col, jk] of [[0, 0.25, '#cfc3a4', '#d8ccae'], [1, 0.75, '#2a2e3a', '#33384a']]) { const u = clamp((c.tc - t0) / 1.3); if (u <= 0) continue;
      const x = lerp(560, 1040, u), y = lerp(650, 730, ease(u)), s = lerp(2.4, 3.0, ease(u)); k1_legs(x, y, s, c.t + k, col, jk); }
    X.restore(); ks_tag(640, k1_TAGY, 'THROUGH THE FRONT DOOR', ks_u(c, 'front'), 30); return; }
  if (n === 2) { k1_doorHand(c, 720, 400, 2.0); ks_tag(320, 600, 'SOMEBODY INSIDE', ks_u(c, 'somebody'), 30); ks_tag(320, 660, 'WHO?', ks_u(c, 'who'), 30); return; }
  k1_doorHand(c, 660, 400, lerp(2.8, 3.1, c.u), 1);
}, { push: [1.0, 1.03] });
def('hook:lock_cu', c => {
  X.fillStyle = '#1c2a33'; X.fillRect(-200, -200, W + 400, H + 400); rr(470, -100, 340, 920, 4); fs('#c9a24a', 6); rr(500, -100, 280, 920, 2); X.fillStyle = 'rgba(160,190,210,.18)'; X.fill();
  ks_lock(640, 360, 2.6, { glint: 1, t: c.t }); k1_glassOver(500, -100, 280, 920, c.t, 0.3);
  const sweep = ((c.tc * 0.5) % 1.4); X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,220,.18)'; X.beginPath(); X.moveTo(500 + sweep * 400, -100); X.lineTo(560 + sweep * 400, -100); X.lineTo(460 + sweep * 400, 820); X.lineTo(400 + sweep * 400, 820); X.closePath(); X.fill(); X.restore();
  ks_tag(1020, 200, 'NO TUNNEL', ks_u(c, 'tunnel'), 28); ks_tag(1020, 300, 'NO HOLE IN THE WALL', ks_u(c, 'hole'), 24); ks_tag(1020, 400, 'NO ALARM', ks_u(c, 'alarm'), 28);
  ks_tag(250, 640, 'NOT A SCRATCH', (c.tc - 0.3) / 0.35, 26);
}, { push: [1.0, 1.08], focus: [640, 330] });
def('hook:street_wide', c => {
  ks_street(c.t, { notice: 1, couple: 1, pigeons: true });
  ks_tag(640, k1_TAGY, 'HOW DO YOU ROB A VAULT ON A SUNDAY...', ks_u(c, 'how'), 28); ks_tag(640, 650, '...WITHOUT BREAKING IN?', ks_u(c, 'without'), 30);
}, { push: [1.0, 1.12], focus: [640, 430] });
// ======================================================================================================================
// COLD OPEN · teaser (the desk lays out the episode's props)
// ======================================================================================================================
const k1_TZ = { file: 55.44, bill: 59.7, pass: 61.98, notice: 65.88, print: 66.04, open: 69.28, model: 70.45, back: 75.26 };
function k1_slide(t, t0, from, to, d = 0.45) { const u = ease((t - t0) / d); return [lerp(from[0], to[0], u), lerp(from[1], to[1], u), u]; }
function k1_teaserDesk(c) {
  const t = c.t; ks_desk(t);
  if (t < k1_TZ.file + 0.5) { const [x, y] = k1_slide(t, k1_TZ.file, [640, 380], [-300, 380], 0.5); goldBar(x, y, 1.6, true, -0.08); }
  if (t > k1_TZ.file) { const [x, y, u] = k1_slide(t, k1_TZ.file, [1700, 330], [640, 320], 0.5); ks_file(x, y, 0.7, -0.03 + (1 - u) * 0.2, clamp((t - k1_TZ.open) / 0.6), t, { tab: 'KB · 1987', inside: () => {
    photo(-120, -40, 200, 160, () => { X.fillStyle = '#a8644c'; X.fillRect(-100, -80, 200, 160); rr(-80, -10, 160, 80, 2); fs('#1f3a48', 2); rr(-14, 20, 28, 50, 2); fs('#2a4555', 2); rr(-76, -2, 152, 12, 1); fs('#14262f', 1); }, -0.05, 'OPPOSITE HARRODS'); } }); }
  if (t > k1_TZ.bill) { const [x, y, u] = k1_slide(t, k1_TZ.bill, [-200, 120], [250, 220]); ks_bill(x, y, 0.62, -0.12 + (1 - u) * 0.3, { amount: 'OVERDUE' }); }
  if (t > k1_TZ.pass) { const [x, y, u] = k1_slide(t, k1_TZ.pass, [1500, 100], [1040, 220]); ks_passport(x, y, 0.75, 0.12 - (1 - u) * 0.3); }
  if (t > k1_TZ.notice) { let [x, y, u] = k1_slide(t, k1_TZ.notice, [-250, 640], [250, 520]); let s = 0.6, r = 0.06;
    if (t > k1_TZ.back) { const b = ease((t - k1_TZ.back) / 0.6); x = lerp(250, 640, b); y = lerp(520, 360, b); s = lerp(0.6, 1.0, b); r = lerp(0.06, -0.02, b); } ks_notice(x, y, s, r); }
  if (t > k1_TZ.print) { let [x, y] = k1_slide(t, k1_TZ.print, [640, 900], [640, 360], 0.6); const b = ease((t - k1_TZ.open) / 0.5); x = lerp(x, 1030, b); y = lerp(y, 520, b); ks_printCard(x, y, lerp(0.75, 0.55, b), lerp(0, -0.06, b), { glow: 1 - b * 0.5 }); }
  if (t > k1_TZ.model) { const [x, y] = k1_slide(t, k1_TZ.model, [640, 900], [640, 690], 0.5); ks_shopModel(x, y, 0.42, t); }
}
function k1_teaserZ(t) { const k = [k1_TZ.file, k1_TZ.bill, k1_TZ.pass, k1_TZ.notice, k1_TZ.open].filter(x => t > x).length; return lerp(1.35, 1.0, ease(k / 5)); }
def('teaser:desk_top', c => {
  const d = c.desc;
  if (ks_has(c, 'TopDown on the dark green')) { X.save(); ks_cam(640, 380, lerp(1.5, 1.4, c.u)); k1_teaserDesk(c); X.restore(); ks_tag(640, k1_TAGY, "LAST TIME: BRINK'S-MAT", 1, 28); ks_tag(640, 640, 'IT ENDED ON A PROMISE', ks_u(c, 'promise'), 28); return; }
  X.save(); const z = k1_teaserZ(c.t - 0.3); ks_cam(640, 370, ks_has(c, 'notice slides back') ? lerp(z, 1.35, ease(c.tc / 0.8)) : z); k1_teaserDesk(c); X.restore();
  const T = [['file opens', 'WHERE DOES IT ALL START?', 'where'], ['case file', 'THIS IS HIS STORY', 'this'], ['FINAL DEMAND', 'A BUSINESS DROWNING IN DEBT', 'business'], ['passport', 'A FUGITIVE FROM ITALY', 'fugitive'], ['typed notice slides in', 'A POLITE SIGN', 'polite'],
    ['paper model', 'A SHOP THAT NEEDED CUSTOMERS', 'shop'], ['slides back', 'WHOSE DOOR WAS IT?', 'whose']].find(x => d.includes(x[0]));
  if (T) ks_tag(640, k1_TAGY, T[1], ks_u(c, T[2]), 28);
}, { push: [1.0, 1.02] });
def('teaser:file_cu', c => {
  ks_desk(c.t); X.save(); ks_cam(640, 250, lerp(1.7, 1.85, c.u)); ks_file(640, 360, 1, -0.03, 0, c.t, { tab: 'NEXT CASE', stamp: false });
  X.translate(640, 360); X.rotate(-0.03); rr(-240, -170, 480, 130, 3); fs('#fbf8ee', 2.5); X.fillStyle = 'rgba(230,220,180,.75)'; X.fillRect(-250, -176, 50, 16); X.fillRect(200, -176, 50, 16);
  const L = ['A LONDON SAFE-DEPOSIT VAULT,', 'AND A ROBBER WHO SIMPLY', 'WALKED IN AS A CUSTOMER'], n = L.join('').length; let left = Math.floor(n * clamp((c.t - c.w('robber') + 0.6) / 1.9));
  L.forEach((l, i) => { const k = Math.max(0, Math.min(l.length, left)); left -= l.length; bigText(-220, -140 + i * 38, l.slice(0, k), 24, '#1d1d22', 'left', KS_TYPE); });
  X.restore();
}, { push: [1.0, 1.0] });
def('teaser:door_cu', c => { k1_doorHand(c, 680, 400, lerp(2.3, 2.6, c.u), 1); ks_tag(330, 620, 'THE SOMEBODY INSIDE', ks_u(c, 'somebody'), 30); }, { push: [1.0, 1.02] });
def('teaser:print_card', c => {
  X.save(); ks_cam(640, 380, 1.9); k1_teaserDesk(c); X.restore();
  ks_tag(640, 650, 'ONE SMALL, CARELESS MISTAKE', ks_u(c, 'small'), 30);
}, { push: [1.0, 1.04] });
def('teaser:office_mid', c => {
  ks_office(c.t, { latif: null, bills: 1, tape: 150, intray: 7, behind: () => k1_latif(640, 528, 0.95, c.t, { eyes: 'worry', l: [-30, -30], r: [92, -32] }) });
}, { push: [1.0, 1.06], focus: [640, 420] });
// ======================================================================================================================
// ACT I · what_is
// ======================================================================================================================
function k1_customer(o) { ks_holder(Object.assign({ hold: o.pose === 'carry' ? null : (hx, hy) => { rr(hx - 4, hy - 8, 46, 34, 4); fs('#5a3a22', 2.5); } }, o), 4); }
function k1_attendantV(c, x, y, s, o = {}) { shadowAt(x, y, 100 * s); ks_attendant(Object.assign({ x, y, s, t: c.t, face: 1, pose: 'carry', hold: (hx, hy) => { rr(hx - 20, hy - 26, 44, 56, 3); fs('#8a6a44', 2); rr(hx - 16, hy - 20, 36, 46, 2); fs('#f4efe2', 1.5); } }, o)); }
def('what_is:vault_wide', c => {
  if (ks_has(c, 'customer walking in') || ks_has(c, 'strip lights')) {
    X.save(); ks_cam(lerp(600, 680, c.u), 360, 1.05);
    ks_vault(c.t, { behind: () => { const a = ks_vaultAt(-330, 1.45); k1_attendantV(c, a.x, a.y, a.s);
      const u = clamp((c.t - c.sh.start) / 4.3), p = ks_vaultAt(lerp(-700, 120, u), lerp(1.25, 1.7, u)); shadowAt(p.x, p.y, 100 * p.s); k1_customer({ x: p.x, y: p.y, s: p.s, walk: u < 1 ? 1 : 0, face: 1, t: c.t }); } });
    X.restore(); ks_tag(640, k1_TAGY, 'IT SELLS ONE THING: PRIVACY', ks_u(c, 'privacy'), 30); return; }
  X.save(); ks_cam(560, 330, 1.5);
  ks_vault(c.t, { behind: () => { const a = ks_vaultAt(-330, 1.45); k1_attendantV(c, a.x, a.y, a.s, { face: -1, eyes: 'shut', mouth: 'smile' }); } }); X.restore();
  if (ks_has(c, 'still')) ks_tag(640, 650, 'EVEN THEN.', ks_u(c, 'even'), 32); else ks_tag(640, 650, 'THE CENTRE NEVER NEEDS TO KNOW', ks_u(c, 'never'), 28);
}, { push: [1.0, 1.04] });
def('what_is:box_cu', c => {
  const n = ks_n(c);
  if (n === 0) { const ins = clamp(c.tc / 0.45), tu = ease((c.tc - 0.6) / 0.6) * Math.PI / 2;
    ks_boxCU(c.t, { num: 1107, keys: [ins >= 1 ? 1 : 0, ins >= 1 ? 1 : 0], turn: [tu, tu] });
    ks_hand(510, lerp(560, 400, ins), 0.15, 0.8, '#4a4f5a', '#e8e2d3'); ks_hand(770, lerp(560, 400, ins), -0.15, 0.8, KS_CAST.attendant.col, '#f4f1ea');
    ks_tag(640, k1_TAGY, 'YOU RENT A STEEL BOX', ks_u(c, 'rent'), 28); ks_tag(640, 650, 'TWO KEYS: YOURS AND THE HOUSE\'S', (c.tc - 0.7) / 0.35, 24); return; }
  const out = ease(c.tc / 0.7); ks_boxCU(c.t, { num: 1107, keys: [out > 0.15 ? 0 : 1, 1], turn: [0, Math.PI / 2] });
  ks_hand(510, lerp(400, 820, out), 0.15 + out * 0.3, 0.8, '#4a4f5a', '#e8e2d3');
  if (out > 0.15) { X.save(); X.translate(510 - 2, lerp(400, 820, out) - 50); X.rotate(0.15 + out * 0.3); rr(-22, -60, 44, 52, 16); fs('#d8c070', 3); circ(0, -42, 8); fs('#3d434d', 2); rr(-5, -10, 10, 30, 2); fs('#d8c070', 2); X.restore(); }
  ks_tag(640, k1_TAGY, 'AND YOU KEEP THE KEY', ks_u(c, 'keep'), 30);
}, { push: [1.0, 1.05], focus: [640, 400] });
def('what_is:booth', c => {
  const n = ks_n(c);
  ks_vaultWall(c.t, { x0: -20, x1: 560, booth: { x: 820, curtain: n === 0 ? ease((c.tc - 0.35) / 0.6) : 1, twitch: n === 1 ? 0.6 + 0.4 * Math.sin(c.t * 2) : 0,
    inside: (x, y) => { if (n === 0 && c.tc < 1.1) { shadowAt(x - 20, y, 70); k1_customer({ x: x - 20, y, s: 0.72, face: 1, t: c.t, pose: 'carry', hold: (hx, hy) => { rr(hx - 30, hy - 14, 64, 30, 3); fs('#8a929e', 2); } }); } } },
    behind: () => { const a = { x: 300, y: 560 }; k1_attendantV(c, a.x, a.y, 0.72, { face: -1, eyes: 'shut', mouth: n ? 'o' : 'smile' }); } });
  if (n === 0) { const lift = clamp((c.tc - 1.2) / 1.2); glow(820, 300, 220, 'rgba(255,214,120,A)', 0.5 * lift); for (let i = 0; i < 6; i++) { const u = (c.t * 0.6 + i / 6) % 1; circ(760 + rnd(i) * 120, 240 - u * 120, 3); fs(`rgba(255,240,180,${lift * Math.sin(u * Math.PI)})`, 0); }
    ks_tag(640, k1_TAGY, 'WHAT GOES IN IS YOUR BUSINESS', ks_u(c, 'business'), 28); return; }
  ks_tag(820, 150, '?', ks_u(c, 'shouldn'), 44); ks_tag(640, 650, "SOMETHING YOU SHOULDN'T HAVE?", ks_u(c, 'something'), 26);
}, { push: [1.0, 1.05], focus: [700, 400] });
const k1_MORE = [[180, 70], [690, 60], [560, 40], [300, 300], [960, 160], [1080, 380], [420, 600], [880, 520], [230, 480], [1120, 120], [760, 640]];
function k1_ldnMap(c, o = {}) {
  const P = ks_mapLondon(c.t, { only: o.only });
  [['Belgravia', 'belgravia'], ['Knightsbridge', null], ['Park Lane', 'park']].forEach(([n, w], i) => { const [x, y] = P(n); const t0 = o.first !== undefined ? o.first + i * 0.45 : -1;
    ks_vaultIcon(x, y, 1, t0 < 0 ? 1 : (c.t - t0) / 0.35, n === 'Park Lane' ? (o.lit || 0) : n === 'Knightsbridge' ? 0.6 : 0, c.t); });
  if (o.more !== undefined) k1_MORE.forEach(([x, y], i) => ks_vaultIcon(x, y, 0.8, (c.t - (o.more + i * 0.28)) / 0.3, 0, c.t));
  return P;
}
def('what_is:map_london', c => {
  const n = ks_n(c);
  if (n === 0) { X.save(); ks_cam(640, 380, lerp(1.25, 1.15, c.u)); k1_ldnMap(c, { first: c.start + 0.3 }); X.restore(); ks_tag(640, k1_TAGY, 'THE 1980s', ks_u(c, '1980s'), 30); return; }
  if (n === 1) { X.save(); ks_cam(640, lerp(380, 360, ease(c.u)), lerp(1.15, 1.0, ease(c.u))); k1_ldnMap(c, { more: c.w('wave') }); X.restore(); ks_tag(640, k1_TAGY, 'A WAVE OF NEW PRIVATE CENTRES', ks_u(c, 'wave'), 28); return; }
  const P = KS_LDN, e = ease(c.tc / 1.2); X.save(); ks_cam(lerp(640, P['Park Lane'][0], e), lerp(360, P['Park Lane'][1] + 20, e), lerp(1.0, 2.3, e)); k1_ldnMap(c, { more: -10, lit: clamp(ks_u(c, 'park', 0.4)) }); X.restore();
  ks_tag(640, k1_TAGY, 'BELGRAVIA TO PARK LANE', ks_u(c, 'belgravia'), 28);
}, { push: [1.0, 1.0] });
// ======================================================================================================================
// ACT I · usual_way (a cut-away drawing on the desk: a shop, two doors, a bank; a tunnel under the pavement)
// ======================================================================================================================
const k1_TUN = [[372, 420], [430, 470], [520, 500], [640, 505], [740, 500], [812, 480]];
function k1_tunPt(u) { const n = k1_TUN.length - 1, k = clamp(u) * n, i = Math.min(n - 1, Math.floor(k)), f = k - i; return [lerp(k1_TUN[i][0], k1_TUN[i + 1][0], f), lerp(k1_TUN[i][1], k1_TUN[i + 1][1], f)]; }
function k1_cutaway(t, dig, pop = 0) {
  ks_desk(t); X.save(); X.translate(4, 6); rr(130, 70, 1020, 600, 4); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill(); X.restore();
  rr(130, 70, 1020, 600, 4); fs('#f6efdc', 3); X.save(); rr(130, 70, 1020, 600, 4); X.clip();
  X.fillStyle = '#cfe2ee'; X.fillRect(130, 70, 1020, 260);
  X.fillStyle = '#9a7650'; X.fillRect(130, 335, 1020, 340); for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(130, 400 + i * 70); for (let k = 0; k <= 10; k++) X.lineTo(130 + k * 102, 400 + i * 70 + Math.sin(k * 1.7 + i) * 8); X.lineWidth = 2; X.strokeStyle = 'rgba(60,40,20,.3)'; X.stroke(); }
  for (let i = 0; i < 40; i++) { circ(150 + rnd(i) * 980, 360 + rnd(i + 3) * 300, 3 + rnd(i + 5) * 5); fs('rgba(70,50,30,.35)', 0); }
  // buildings
  const bld = [[200, 180, 160, '#c97a4a', 'SHOP'], [380, 160, 150, '#d8b878', ''], [550, 190, 150, '#8aa0b4', ''], [740, 140, 340, '#e8e2d0', 'BANK']];
  for (const [x, y, w, col, lab] of bld) { rr(x, y, w, 330 - y, 2); fs(col, 2.5); for (let r = 0; r < 2; r++) for (let i = 0; i < Math.floor(w / 60); i++) { rr(x + 16 + i * 60, y + 20 + r * 50, 30, 30, 2); fs('#a9c0d4', 2); }
    if (lab === 'BANK') { for (let i = 0; i < 5; i++) { rr(x + 30 + i * 62, y + 120, 18, 70, 2); fs('#f8f6ee', 2); } poly([[x - 10, y], [x + w / 2, y - 50], [x + w + 10, y]]); fs('#d8d2c0', 2.5); bigText(x + w / 2, y + 100, 'BANK', 26, '#333', 'center', 'Anton'); }
    if (lab === 'SHOP') { rr(x + 10, y + 100, w - 20, 26, 2); fs('#3a2a22', 2); bigText(x + w / 2, y + 113, 'SHOP', 18, '#f2c14e', 'center', 'Anton'); rr(x + w / 2 - 16, 280, 32, 50, 2); fs('#5a4636', 2); } else if (!lab) { rr(x + w / 2 - 16, 280, 32, 50, 2); fs('#5a4636', 2); } }
  // street, pavement, the sign post
  rr(130, 326, 1020, 12, 0); fs('#8a8f97', 2); line(712, 326, 712, 240, 4); rr(650, 220, 124, 30, 3); fs('#f8f6ee', 2.5); bigText(712, 235, 'BAKER STREET', 14, '#a8322a', 'center', 'Anton');
  // shop cellar + bank strongroom
  rr(230, 352, 142, 100, 2); fs('#6a6e76', 2.5); rr(244, 412, 40, 40, 2); fs('#8a6a44', 2); rr(290, 422, 30, 30, 2); fs('#8a6a44', 2); line(230, 352, 230, 338, 3);
  rr(812, 380, 240, 180, 3); fs('#5d636c', 3); for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const id = r * 6 + i, op = clamp(pop * 3 - rnd(id) * 2); rr(824 + i * 38, 392 + r * 40, 32, 32, 2); fs(op > 0 ? '#0e1014' : '#a3aab4', 1.5); if (op > 0) { X.save(); X.translate(824 + i * 38, 392 + r * 40); X.scale(1 - op * 0.7, 1); rr(0, 0, 32, 32, 2); fs('#c3c9d0', 1.5); X.restore(); } }
  bigText(932, 576, 'STRONGROOM', 16, '#f4efe2', 'center', 'Anton');
  // the tunnel: dug part solid, the rest dotted
  const n = 40; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, a = k1_tunPt(u0), b = k1_tunPt(u1);
    if (u1 <= dig) line(a[0], a[1], b[0], b[1], 22, '#3a2a1a'); else if (i % 2 === 0) line(a[0], a[1], b[0], b[1], 4, 'rgba(60,40,20,.55)'); }
  if (dig > 0) { const [tx, ty] = k1_tunPt(dig); for (let i = 0; i < 5; i++) { circ(tx - 30 - i * 8, ty + 6 - i * 3, 9 - i); fs('#7a5a3a', 1.5); }
    X.save(); X.translate(tx - 4, ty - 4); X.rotate(-0.8 + Math.sin(t * 6) * 0.25); line(0, 0, 0, 34, 3, '#6b4a2e'); rr(-7, -14, 14, 16, 3); fs('#9aa0aa', 2); X.restore(); }
  rr(372 - 6, 404, 12, 32, 4); fs('#2a1a10', 0);
  if (dig >= 1) glow(812, 480, 120, 'rgba(255,240,180,A)', 0.6 * clamp(1 - pop));
  X.restore();
}
function k1_dig(t) { return clamp((t - 99.05) / 13.5); }
def('usual_way:desk_top', c => {
  if (ks_has(c, 'breaks into')) { X.save(); ks_cam(640, 380, 1.05); k1_cutaway(c.t, clamp(k1_dig(c.t) + 0.1 + c.tc / 0.5), clamp((c.tc - 0.4) / 0.9)); X.restore(); ks_tag(640, k1_TAGY, 'A LONG DIG', ks_u(c, 'long'), 30); return; }
  X.save(); ks_cam(640, 370, lerp(1.0, 1.08, c.u)); k1_cutaway(c.t, k1_dig(c.t)); X.restore(); ks_tag(640, k1_TAGY, 'THE USUAL WAY IN: FROM UNDERNEATH', ks_u(c, 'underneath'), 28);
}, { push: [1.0, 1.0] });
def('usual_way:cutaway_cu', c => {
  const dig = k1_dig(c.t), d = c.desc; let cam;
  if (d.includes('sinks')) { const e = ease(c.u); cam = [640, lerp(260, 470, e), 1.6]; }
  else if (d.includes('shovel')) { const [tx, ty] = k1_tunPt(dig); cam = [tx - 20, ty - 10, 3.0]; }
  else if (d.includes('BAKER')) { const e = ease((c.t - c.w('strongroom')) / 1.4); cam = [lerp(712, 900, e), lerp(260, 460, e), lerp(2.6, 2.0, e)]; }
  else if (d.includes('cellar')) cam = [330, 410, 2.8];
  else cam = [lerp(560, 600, c.u), 250, 1.5];
  X.save(); ks_cam(...cam); k1_cutaway(c.t, dig);
  if (d.includes('two doors')) { [[455, 'ONE'], [625, 'TWO']].forEach(([x, w], i) => { const u = ks_u(c, w === 'ONE' ? 'two' : 'doors', 0.3); if (u > 0) { X.save(); X.translate(x, 140); X.scale(ease(u), ease(u)); circ(0, 0, 22); fs('#f2c14e', 2.5); bigText(0, 1, String(i + 1), 24, '#333', 'center', 'Anton'); X.restore(); } }); }
  X.restore();
  if (d.includes('shovel')) ks_tag(640, k1_TAGY, 'BAKER STREET, 1971', ks_u(c, '1971'), 30);
  if (d.includes('BAKER')) ks_tag(640, 650, "INTO A BANK'S STRONGROOM FULL OF BOXES", ks_u(c, 'strongroom'), 26);
  if (d.includes('cellar')) ks_tag(640, 650, 'IT STARTED IN A SHOP CELLAR', (c.tc - 0.1) / 0.3, 28);
  if (d.includes('two doors')) ks_tag(640, 650, 'TWO DOORS DOWN', ks_u(c, 'doors'), 30);
}, { push: [1.0, 1.0] });
// ======================================================================================================================
// ACT I · latif_open
// ======================================================================================================================
const k1_TAXIS = [{ y: 640, f: 1, s: 0.5, sp: 300, cars: [['taxi', 0], ['car', 1100, '#5a6a7a'], ['taxi', 2600]] }, { y: 702, f: -1, s: 0.58, sp: 340, cars: [['taxi', 600], ['car', 1900, '#8a2a2a'], ['taxi', 3300]] }];
def('latif_open:street_wide', c => {
  const back = ease((c.t - c.w('opened')) / 0.5), lx = lerp(500, 455, back), nod = Math.max(0, Math.sin((c.t - c.w('opened') - 0.3) * 9)) * (c.since('opened') > 0.3 && c.since('opened') < 1.0 ? 5 : 0);
  ks_street(c.t, { sign: clamp((c.t - c.start - 0.6) / 3.2), ladder: 1, lanes: k1_TAXIS, pave: () => { shadowAt(lx, 562, 70); ks_latif({ x: lx, y: 562 + nod * 0.3, s: 0.62, face: 1, t: c.t, mouth: back > 0.5 ? 'smile' : '', eyes: 'dot' }); } });
  ks_tag(220, 70, '1986', ks_u(c, '1986'), 30); tag(lx, 360, 'LATIF, THE OWNER', ks_u(c, 'latif'), 22);
}, { push: [1.0, 1.25], focus: [560, 440] });
def('latif_open:harrods_cu', c => {
  X.save(); ks_cam(560, 320, 2.1); ks_street(c.t, { view: 'across', shoppersBack: 0, lanes: [{ y: 540, f: 1, s: 0.46, sp: 280, cars: [['taxi', 300], ['taxi', 1500]] }] });
  X.save(); rr(440, 300, 200, 150, 3); X.clip(); X.globalAlpha = 0.8; X.translate(540, 340); X.scale(-0.31, 0.31); rr(-318, -22, 636, 44, 4); fs('#14262f', 2); ks_fit(0, 2, 'KNIGHTSBRIDGE SAFE DEPOSIT CENTRE', 590, 26, '#e3c26a', 'Anton'); X.restore();
  X.restore(); ks_tag(640, 650, 'RIGHT ACROSS THE ROAD', ks_u(c, 'right'), 30);
}, { push: [1.0, 1.05] });
function k1_loan(x, y, s, rot, who, sig) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 300, 400, 0.3); rr(-150, -200, 300, 400, 3); fs('#fbf8ee', 2.5);
  bigText(0, -170, 'LOAN AGREEMENT', 22, '#555', 'center', 'Anton'); ks_fit(0, -110, who, 250, 54, who === 'BANK' ? '#2b4a7a' : '#2f6b3a', 'Anton');
  for (let i = 0; i < 7; i++) line(-120, -50 + i * 26, 120 - (i % 3) * 30, -50 + i * 26, 3, 'rgba(0,0,0,.22)'); line(-120, 150, 60, 150, 2, '#555'); bigText(-120, 168, 'SIGNED', 12, '#777', 'left');
  if (sig > 0) { X.beginPath(); for (let i = 0; i <= 40 * sig; i++) { const u = i / 40, px = -110 + u * 160, py = 140 + Math.sin(u * 22) * 10 - u * 8; i ? X.lineTo(px, py) : X.moveTo(px, py); } X.lineWidth = 3; X.strokeStyle = '#1a2a6a'; X.stroke(); }
  X.restore(); }
def('latif_open:desk_top', c => {
  ks_desk(c.t); const fa = c.w('family'), ba = c.w('bank');
  if (c.t > fa - 0.4) { const [x, y, u] = k1_slide(c.t, fa - 0.4, [-200, 360], [420, 370]); k1_loan(x, y, 0.95, -0.06 + (1 - u) * 0.3, 'FAMILY', clamp((c.t - fa - 0.2) / 0.7)); }
  if (c.t > ba - 0.4) { const [x, y, u] = k1_slide(c.t, ba - 0.4, [1500, 360], [860, 370]); k1_loan(x, y, 0.95, 0.05 - (1 - u) * 0.3, 'BANK', clamp((c.t - ba - 0.2) / 0.7)); }
  const sf = clamp((c.t - fa - 0.2) / 0.7), sb = clamp((c.t - ba - 0.2) / 0.7), onB = c.t > ba - 0.1, sg = onB ? sb : sf, bx = onB ? 860 : 420;
  if (c.t > fa - 0.1) { const px = bx - 110 * 0.95 + sg * 160 * 0.95, py = 370 + 140 * 0.95 + Math.sin(sg * 22) * 10; X.save(); X.translate(px, py); X.rotate(-0.9); rr(-5, -150, 12, 150, 4); fs('#1b1c26', 2); poly([[-5, 0], [7, 0], [1, 14]]); fs('#c9a24a', 1.5); X.restore(); }
  ks_tag(640, k1_TAGY, 'HE BORROWED TO DO IT', ks_u(c, 'borrowed'), 28);
}, { push: [1.0, 1.04] });
def('latif_open:ad_cu', c => {
  X.fillStyle = '#1f3a48'; X.fillRect(-200, -200, W + 400, H + 400); rr(140, 20, 1000, 680, 4); fs('#18303c', 5); rr(160, 40, 960, 640, 2); fs('#2a4555', 0);
  ks_ad(640, 360, 1.75, c.t); const sp = (c.t * 0.7) % 1; glint(640 - 160 + sp * 40, 230, 1.6, c.t);
  k1_glassOver(160, 40, 960, 640, c.t, 0.5);
}, { push: [1.0, 1.12], focus: [640, 420] });
// ======================================================================================================================
// ACT I · empty
// ======================================================================================================================
def('empty:vault_high', c => {
  const n = ks_n(c);
  if (n === 0) { ks_vault(c.t, { high: 1, dark: 0.35 }); counter(640, 300, 4000, ks_u(c, 'four', 1.2), 92, '#f2c14e', '', ' BOXES'); ks_tag(1060, k1_TAGY, 'SPRING 1987', ks_u(c, 'spring'), 26); return; }
  const lit = clamp(c.tc / 1.6); ks_vault(c.t, { high: 1, dark: 0.55, lit, behind: () => { const a = ks_vaultAt(-120, 2.3, { high: 1 }); k1_attendantV(c, a.x, a.y, a.s, { eyes: 'dot' }); } });
  ks_tag(640, k1_TAGY, 'ONLY 800 RENTED', ks_u(c, 'eight'), 32);
  { const a = ks_vaultAt(-120, 2.3, { high: 1 }); ks_bub(c, 0.35, a.x + 210, a.y - 260, ['Quiet day.'], { tail: [a.x + 30, a.y - 210 * a.s] }); }
}, { push: c => ks_n(c) ? [1.0, 1.03] : [1.12, 1.0], focus: [640, 380] });
def('empty:box_cu', c => {
  X.fillStyle = '#2a2f37'; X.fillRect(-200, -200, W + 400, H + 400); rr(-200, 120, W + 400, 480, 0); fs('#3d434d', 3);
  for (let i = 0; i < 5; i++) { const lit = i === 3 ? clamp(c.tc / 0.4) : 0; ks_wallDoor(40 + i * 244, 170, 224, 380, { open: 0, lit }, 2101 + i);
    if (lit) tag(40 + i * 244 + 112, 470, 'RENTED', 1, 20); }
  X.save(); X.translate(40 + 244 + 224 * 0.7, 170 + 380 * 0.62); X.strokeStyle = 'rgba(235,235,235,.65)'; X.lineWidth = 1.5; for (let i = 0; i < 7; i++) { X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(-1.4 + i * 0.4) * 80, Math.sin(-1.4 + i * 0.4) * 80 + Math.sin(c.t * 1.4) * 2); X.stroke(); }
  for (let r = 20; r < 80; r += 18) { X.beginPath(); for (let i = 0; i < 7; i++) { const a = -1.4 + i * 0.4; i ? X.lineTo(Math.cos(a) * r, Math.sin(a) * r) : X.moveTo(Math.cos(a) * r, Math.sin(a) * r); } X.stroke(); } X.restore();
  X.fillStyle = 'rgba(4,8,16,.35)'; X.fillRect(-200, -200, W + 400, H + 400);
  ks_tag(640, k1_TAGY, 'FOUR BOXES OUT OF FIVE: EMPTY', ks_u(c, 'four'), 30);
}, { push: [1.0, 1.06], focus: [640, 360] });
def('empty:desk_top', c => {
  ks_desk(c.t); X.save(); X.translate(640, 320); X.rotate(-0.03); ks_shadow(0, 0, 520, 280, 0.3); rr(-260, -140, 520, 280, 6); fs('#fbf8ee', 3);
  bigText(0, -90, 'EMPTY BOXES', 34, '#a8322a', 'center', 'Anton'); rr(-200, -50, 400, 140, 8); fs('#1d1d22', 3); counter(0, 22, 3200, clamp(c.tc / 1.0), 90, '#f2c14e'); X.restore();
  const u = clamp((c.t - c.w('earning')) / 2.4), cx = lerp(640, 1250, u), fall = Math.max(0, cx - 1170), cy = 560 + fall * fall * 0.02;
  if (fall < 120) { X.save(); X.translate(cx, cy); X.scale(1 - fall / 160, 1 - fall / 160); X.rotate(u * 20); coin(0, 0, 30, '£'); X.restore(); }
  ks_tag(640, 650, 'EARNING NOTHING', ks_u(c, 'earning'), 30); ks_tag(640, k1_TAGY, "THAT'S A LOT OF SPACE", ks_u(c, 'lot'), 28);
}, { push: [1.0, 1.04] });
// ======================================================================================================================
// ACT I · debt
// ======================================================================================================================
def('debt:office_mid', c => {
  const n = ks_n(c);
  if (n === 0) { const tp = 40 + c.tc * 50, tap = Math.sin(c.t * 16) * 3;
    ks_office(c.t, { latif: null, bills: 0.7, tape: tp, cal: ['MAR', '1987'], behind: () => k1_latif(640, 528, 0.95, c.t, { eyes: 'down', face: 1, l: [-30, -30], r: [92, -34 - tap] }) });
    ks_tag(1020, 290, 'MARCH 1987', ks_u(c, 'march'), 26); return; }
  if (n === 1) { const hd = c.since('heavily') > 0, tug = Math.sin(c.t * 9) * 4;
    ks_office(c.t, { latif: null, bills: 0.85, tape: 120, behind: () => k1_latif(640, 528, 0.95, c.t, hd ? { eyes: 'shut', mouth: 'frown', l: [-30, -30], r: [18 + tug * 0.5, -150], tilt: 0.06 } : { eyes: 'worry', l: [-30, -30], r: [8, -76 + tug], tieOpen: clamp(c.tc / 0.8) }) });
    ks_tag(640, k1_TAGY, 'YOUNG, AND HEAVILY IN DEBT', ks_u(c, 'young'), 28); return; }
  ks_office(c.t, { latif: null, bills: 1, tape: 140, intray: 8, behind: () => k1_latif(640, 528, 0.95, c.t, { eyes: 'worry', l: [-30, -30], r: [40, -30], tilt: 0.05 }) });
  ks_tag(840, 420, 'SILENT', ks_u(c, 'customers'), 22);
}, { push: c => ks_n(c) === 2 ? [1.25, 1.4] : [1.0, 1.08], focus: [700, 420] });
function k1_calcTape(x, y, s, lines, red, t) {   // top-down: the calculator with its paper tape spilling down the desk
  X.save(); X.translate(x, y); X.scale(s, s); const L = lines.length, h = 40 + L * 30;
  ks_shadow(0, h / 2, 120, h, 0.2); rr(-60, -10, 120, h, 2); fs('#fbfaf2', 2); X.beginPath(); for (let i = 0; i <= 8; i++) X.lineTo(-60 + i * 15, h - 10 + (i % 2) * 8); X.lineWidth = 2; X.strokeStyle = INK; X.stroke();
  lines.forEach((l, i) => bigText(48, 20 + i * 30, l, 18, red && i === L - 1 ? '#c0392b' : '#333', 'right', KS_TYPE));
  X.restore(); X.save(); X.translate(x, y - 70 * s); X.scale(s, s); ks_shadow(0, 0, 220, 170, 0.35); rr(-110, -85, 220, 170, 14); fs('#d8d2c0', 3); rr(-90, -70, 180, 34, 4); fs('#2a3a2a', 2);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { rr(-84 + i * 44, -24 + r * 26, 36, 20, 4); fs(i === 3 ? '#c0392b' : '#f4efe2', 2); } X.restore();
}
function k1_scales(x, y, s, tilt, t) {   // a balance: IN (left, a coin) vs OUT (right, a pile of bills)
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, 6, 120, 16); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill(); rr(-60, -20, 120, 24, 6); fs('#c9a24a', 3); rr(-10, -300, 20, 284, 4); fs('#c9a24a', 3);
  X.save(); X.translate(0, -300); X.rotate(tilt); rr(-260, -10, 520, 20, 6); fs('#c9a24a', 3); circ(0, 0, 16); fs('#a8822a', 2.5);
  for (const k of [-1, 1]) { X.save(); X.translate(k * 250, 0); X.rotate(-tilt); line(0, 0, -70, 150, 2); line(0, 0, 70, 150, 2); ell(0, 156, 90, 18); fs('#b8923a', 3);
    if (k < 0) coin(0, 136, 22, '£'); else for (let i = 0; i < 6; i++) { X.save(); X.translate((rnd(i) - 0.5) * 30, 140 - i * 10); X.rotate((rnd(i + 2) - 0.5) * 0.3); rr(-50, -6, 100, 12, 2); fs(i % 2 ? '#f2d0c8' : '#f4efe2', 1.5); X.restore(); }
    tag(0, 210, k < 0 ? 'IN' : 'OUT', 1, 26, k < 0 ? '#46965a' : '#c83c2d'); X.restore(); }
  X.restore(); X.restore();
}
def('debt:desk_top', c => {
  ks_desk(c.t);
  if (ks_has(c, 'tape ends')) { const L = ['12,400', '-38,950', '-61,200', '9,800', '-74,300', '-112,640', '-88,410', '-£500,000'], k = Math.min(L.length, 3 + Math.floor(c.tc * 3)), done = c.t > c.w('million');
    X.save(); ks_cam(640, lerp(360, 430, ease(c.u)), 1.15); k1_calcTape(640, 270, 1.4, done ? L : L.slice(0, Math.min(k, 7)), done, c.t); X.restore();
    ks_tag(980, k1_TAGY, 'LOST: £500,000', ks_u(c, 'million'), 30); return; }
  if (ks_has(c, 'paper houses')) { k1_calcTape(250, 260, 0.9, ['...', '-£500,000'], true, c.t);
    const t0 = c.w('twelve'); for (let i = 0; i < 12; i++) { const u = ease((c.t - t0 - i * 0.11) / 0.25); if (u <= 0) continue; X.save(); X.translate(520 + (i % 6) * 110, 330 + Math.floor(i / 6) * 160 - (1 - u) * 40); X.globalAlpha = u; ks_paperHouse(0, 0, 1.15); X.restore(); }
    ks_tag(830, k1_TAGY, 'ABOUT 12 AVERAGE HOMES', ks_u(c, 'twelve'), 28); ks_tag(830, 650, 'AVERAGE HOME, ENGLAND 1987: £41,961', ks_u(c, 'average') - 0.5, 22); return; }
  const crash = Math.min(ease((c.t - c.w('spends')) / 0.25), 1), wob = crash >= 1 ? Math.sin((c.t - c.w('spends') - 0.25) * 14) * 0.05 * Math.exp(-(c.t - c.w('spends') - 0.25) * 3) : 0;
  k1_scales(640, 600, 1.15, lerp(-0.05, 0.42, crash) + wob, c.t);
  ks_tag(640, k1_TAGY, 'IT SPENDS FAR MORE THAN IT EARNS', ks_u(c, 'spends'), 28);
}, { push: [1.0, 1.04] });
def('debt:intray_cu', c => {
  ks_desk(c.t); X.save(); ks_cam(640, 380, 1.6); ks_intray(640, 500, 2.0, 2, c.t);
  for (let i = 0; i < 7; i++) { const t0 = 0.15 + i * 0.32, u = clamp((c.tc - t0) / 0.28); if (u <= 0) continue; const y = lerp(-80, 470 - i * 10, ease(u)), r = (rnd(i) - 0.5) * 0.3 * (1 - u) + (rnd(i + 3) - 0.5) * 0.1;
    X.save(); X.translate(640 + (rnd(i * 2) - 0.5) * 40, y); X.rotate(r); rr(-140, -60, 280, 120, 4); fs('#f4efe2', 2.5); X.beginPath(); X.moveTo(-140, -60); X.lineTo(0, 10); X.lineTo(140, -60); X.lineWidth = 2; X.strokeStyle = 'rgba(0,0,0,.35)'; X.stroke();
    if (i % 2 === 0) { X.save(); X.rotate(-0.12); rr(-84, -4, 168, 40, 4); X.lineWidth = 4; X.strokeStyle = '#c0392b'; X.stroke(); bigText(0, 17, 'FINAL DEMAND', 22, '#c0392b', 'center', 'Anton'); X.restore(); } else { rr(60, -48, 40, 46, 2); fs('#c9a24a', 1.5); }
    X.restore(); }
  X.restore(); ks_tag(640, k1_TAGY, 'EVERY MONTH, ON TIME', ks_u(c, 'every'), 30);
}, { push: [1.0, 1.04] });
