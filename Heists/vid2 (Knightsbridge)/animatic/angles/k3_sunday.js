// k3_sunday: Act III · The Polite Sign (shots sunday_street .. ealing). Prefix k3_. Draws on the shared sets in k0_sets.js (ks_).
// Lobby geography (ks_lobby): street door LEFT, desk centre (top y=405), STAFF door x 860..964, stairs down RIGHT; going in = left to right.
// Lobby people: feet y=572, s=0.8; Latif / the fake guard stand behind the desk at (800, 465). Guards: x 890 and 975 (screen right).
// No bubble on Viccei or Latif. Guards are only walked into the back room: no injury shown. Gang members from behind or in shadow.
// ======================================================================================================================
// HELPERS
// ======================================================================================================================
const K3 = { fy: 572, s: 0.8, lx: 800, ly: 465, g1: 872, g2: 985 };
const k3_ramp = (t, a, d = 0.35) => clamp((t - a) / d);
function k3_scr(px, py, cx, cy, z) { return [640 + (px - cx) * z, 360 + (py - cy) * z]; }
function k3_hand(o) { const s = o.s || 1, f = o.face ?? 1; return [o.x + 92 * f * s, o.y - 146 * s]; }
function k3_pistol(x, y, s = 1, f = 1) {   // a small dark pistol, grip at (x,y), barrel along +x*f
  X.save(); X.translate(x, y); X.scale(s * f, s); rr(-8, -12, 44, 13, 3); fs('#2a2d34', 2); rr(-8, -4, 14, 24, 3); fs('#33363e', 2); line(4, 1, 10, 8, 2); X.restore();
}
function k3_torch(x, y, s, ang, reach = 0, on = 1) {   // a torch held at (x,y) pointing along ang; reach = beam length in px
  if (reach > 0 && on > 0) { X.save(); X.globalCompositeOperation = 'lighter'; X.translate(x, y); X.rotate(ang);
    const g = X.createLinearGradient(0, 0, reach, 0); g.addColorStop(0, `rgba(255,236,170,${0.42 * on})`); g.addColorStop(1, 'rgba(255,236,170,0.04)');
    X.fillStyle = g; X.beginPath(); X.moveTo(22 * s, -7 * s); X.lineTo(reach, -reach * 0.2); X.lineTo(reach, reach * 0.2); X.lineTo(22 * s, 7 * s); X.closePath(); X.fill(); X.restore(); }
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); rr(-14, -7, 36, 14, 4); fs('#2a2a2e', 2.5); rr(18, -10, 10, 20, 3); fs('#c9ccd2', 2); X.restore();
}
const K3_COL = { col: '#2b2f3a', col2: '#dcdcdc', tie: '#5a1a1a', hair: 'hat', hatCol: '#26262c', hairCol: '#1a1512', skin: '#d9a77e', legCol: '#23262e', shoe: '#1a1a1a' };
function k3_shadowFace(p, a = 0.66) {   // the "colleague": face kept in shadow under the hat brim
  const s = p.s || 1, hy = p.y + (-70 - 84 + 6 - 52) * s; X.save(); X.translate(p.x, hy); X.scale(s, s); circ(0, 0, 57); X.clip(); const g = X.createLinearGradient(0, -40, 0, 26); g.addColorStop(0, `rgba(10,12,20,${a})`); g.addColorStop(0.6, `rgba(10,12,20,${a})`); g.addColorStop(1, 'rgba(10,12,20,0)'); X.fillStyle = g; X.fillRect(-62, -40, 124, 66); X.restore();
}
function k3_colleague(o) { const p = Object.assign({}, K3_COL, o); if (o.gun) p.pose = 'point'; person(p); k3_shadowFace(p); if (o.gun) { const [hx, hy] = k3_hand(p); k3_pistol(hx, hy, (p.s || 1) * 0.9, p.face ?? 1); } }
function k3_viccei(o) { const p = Object.assign({}, o); if (o.gun) p.pose = 'point'; ks_viccei(p); if (o.gun) { const [hx, hy] = k3_hand(p); k3_pistol(hx, hy, (p.s || 1) * 0.9, p.face ?? 1); } }
function k3_police(o) { person(Object.assign({ col: '#141a2e', col2: '#e8ecf2', tie: '#111', hair: 'cap', badge: '#c9ccd2', legCol: '#141a2e', shoe: '#111' }, o)); }
function k3_guards(t, o = {}) {   // the two real guards, screen right of the desk; o.p(i) -> overrides; o.mugs (default on) a mug in the hand
  [K3.g1, K3.g2].forEach((x, i) => { const p = Object.assign({ x, y: K3.fy, s: K3.s, face: -1, t: t + i * 2.3, seed: i * 7 }, o.p ? o.p(i) : {});
    if (p.hide) return; shadowAt(p.x, p.y, 70);
    if (o.mugs !== false && (!p.pose || p.pose === 'stand') && !p.walk) p.hold = (hx, hy) => mug(hx, hy + 16, 0.38);
    if (p.alpha !== undefined) { X.save(); X.globalAlpha = clamp(p.alpha); ks_guard(p); X.restore(); } else ks_guard(p); });
}
function k3_deskMug(x, tip = 0, t = 0) {   // a mug on the desk top (y=405); tip 0..1 knocks it over and spills the tea
  if (tip > 0) { ell(x + 30 + 40 * tip, 407, 46 * tip, 6 * tip); X.fillStyle = 'rgba(150,95,45,.85)'; X.fill(); }
  X.save(); X.translate(x + tip * 26, 405); X.rotate(ease(tip) * 1.5708); mug(0, 0, 0.42); X.restore();
  if (tip > 0.9) { const d = ((t * 1.6) % 1); circ(x + 76, 420 + d * 40, 3.5 * (1 - d)); fs('rgba(150,95,45,.9)', 0); }
}
function k3_keys(x, y, s = 1, t = 0) {   // a ring of keys, jingling
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 7) * 0.12); circ(0, 0, 13); X.lineWidth = 3.5; X.strokeStyle = '#c9c9c9'; X.stroke();
  for (let i = 0; i < 4; i++) { X.save(); X.rotate(0.9 + i * 0.42 + Math.sin(t * 9 + i) * 0.08); rr(-3, 12, 6, 30, 2); fs(i % 2 ? '#d8b45a' : '#b8bec6', 1.5); rr(-3, 34, 10, 5, 1); fs(i % 2 ? '#d8b45a' : '#b8bec6', 1.2); X.restore(); }
  X.restore();
}
function k3_coatStand(x, y, t, coats = 1) {   // a coat stand by the staff door; coats 0..2 hung on it
  line(x, y, x, y - 160, 6, '#5a3a22'); line(x - 26, y, x + 26, y, 6, '#5a3a22');
  for (const k of [-1, 1]) line(x, y - 150, x + 18 * k, y - 160, 4, '#5a3a22');
  for (let i = 0; i < coats; i++) { const k = i ? 1 : -1; X.save(); X.translate(x + 14 * k, y - 156); X.rotate(Math.sin(t * 1.3 + i) * 0.04); rr(-20, 0, 40, 84, 10); fs(i ? '#3a3f4e' : '#46403a', 2.5); line(0, 6, 0, 70, 2, 'rgba(0,0,0,.25)'); X.restore(); }
}
function k3_hangSign(x, y, s, t, o = {}) {   // the OPEN / CLOSED card on a cord from a sucker on the glass; o.flip 0..1 turns OPEN -> CLOSED
  X.save(); X.translate(x, y); X.scale(s, s); circ(0, -74, 8); fs('#dfe6ea', 2);
  const fl = clamp(o.flip ?? (o.closed ? 1 : 0)); X.rotate(Math.sin(t * 2.2) * 0.05 * (o.swing ?? 1) + Math.sin(fl * Math.PI) * 0.2);
  line(0, -68, -56, -28, 2.5, '#2a2a2a'); line(0, -68, 56, -28, 2.5, '#2a2a2a');
  const k = Math.cos(Math.PI * fl); X.scale(Math.max(0.04, Math.abs(k)), 1); const closed = k < 0;
  rr(-78, -30, 156, 62, 8); fs(closed ? '#b03a2e' : '#2f7a4a', 3); rr(-70, -22, 140, 46, 5); fs(null, 1.5);
  ks_fit(0, 2, closed ? 'CLOSED' : 'OPEN', 124, 34, '#fbf6ea', 'Anton'); X.restore();
}
function k3_lobby(c, o = {}) {   // ks_lobby + who is behind the desk + mugs on the desk + people in front
  ks_lobby(c.t, { door: o.door, backDoor: o.backDoor, notice: o.notice, clock: o.clock, static: o.static, dark: o.dark,
    behind: () => { if (o.coat !== undefined) k3_coatStand(1010, K3.fy, c.t, o.coat);
      if (o.latif !== null) { const p = Object.assign({ x: K3.lx, y: K3.ly, s: K3.s, face: -1, t: c.t }, o.latif || {}); ks_latif(p); if (o.latifAfter) o.latifAfter(p); }
      if (o.fake) { const p = Object.assign({ x: K3.lx, y: K3.ly, s: K3.s, face: -1, t: c.t }, o.fake); ks_fakeGuard(p); if (o.fakeAfter) o.fakeAfter(p); }
      if (o.behind) o.behind(); },
    front: () => { (o.mugs || []).forEach(([x, tip]) => k3_deskMug(x, tip, c.t)); if (o.desk) o.desk(); if (o.front) o.front(); } });
}
function k3_bust(p, x, y, s, f = 1, o = {}) {   // a chest-up close-up of a person (CU stage): body, shirt, tie, head; o.hand = [hx,hy] one hand raised to there
  X.save(); X.translate(x, y); X.scale(s, s); const t = p.t || 0, br = Math.sin(t * 2.1) * 1.5;
  rr(-36, -92 - br, 72, 220, 24); fs(p.col || '#3d5a80');
  if (p.col2) { X.beginPath(); X.moveTo(-14, -90 - br); X.lineTo(0, -56); X.lineTo(14, -90 - br); X.closePath(); fs(p.col2, 2); }
  if (p.tie) { X.beginPath(); X.moveTo(-5, -84); X.lineTo(5, -84); X.lineTo(7, -40); X.lineTo(0, -32); X.lineTo(-7, -40); X.closePath(); fs(p.tie, 2); }
  line(-14, -88, -4, -30, 2.5, 'rgba(0,0,0,.35)'); line(14, -88, 4, -30, 2.5, 'rgba(0,0,0,.35)');
  if (o.hand) { line(28 * f, -70, o.hand[0], o.hand[1], 5); mitten(o.hand[0], o.hand[1], p.skin || SKIN); }
  X.save(); X.rotate(Math.sin(t * 0.8) * 0.03); head(p, -146 - br, f); X.restore(); X.restore();
}
function k3_doorOut(t, o = {}) {   // the centre's glass door seen from the street, close: the lobby inside, notice + OPEN/CLOSED card on the glass
  X.save(); X.translate(o.shake || 0, 0);
  X.fillStyle = '#1f3a48'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 8; i++) line(-200 + i * 70, -200, -200 + i * 70, 920, 2, 'rgba(0,0,0,.12)');
  ks_glass(-160, 110, 470, 560, t, { inside: '#1a2c38' }); ks_glass(970, 110, 470, 560, t, { inside: '#1a2c38' });
  rr(374, -40, 532, 820, 4); fs('#c9a24a', 4);
  const m = o.inMap || [760, 380, 650, 430, 1.0];
  ks_glass(404, -10, 472, 760, t, { inside: '#101c24', fill: () => {
    X.save(); X.translate(m[2], m[3]); X.scale(m[4], m[4]); X.translate(-m[0], -m[1]);
    ks_lobby(t, { static: 1, clock: o.clock, dark: o.dark, behind: o.inBehind, front: o.inFront }); X.restore();
    X.fillStyle = 'rgba(8,14,22,.32)'; X.fillRect(404, -10, 472, 760);
    if (o.notice) { const nn = typeof o.notice === 'number' ? o.notice : 1, ny = o.noticeY ?? 190; X.save(); X.translate(o.jig ? o.jig[0] : 0, 0); ks_notice(640, ny, o.noticeS || 0.5, (o.jig ? o.jig[1] : 0) + 0.01, { shadow: false, type: nn }); X.restore(); }
    if (o.sign) k3_hangSign(640, o.signY ?? 630, o.signS || 0.8, t, o.sign);
    if (o.hand) o.hand(); } });
  rr(828, 330, 16, 150, 6); fs('#c9a24a', 2.5);
  X.restore();
}
function k3_harrods(t, o = {}) {   // close on Harrods' shut doors (Sunday): terracotta, an arched pair of green doors, a pigeon on the step
  X.fillStyle = '#b5603c'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 40; i++) line(-200 + i * 44, -200, -200 + i * 44, 720, 1, 'rgba(255,230,200,.07)');
  rr(-200, -40, W + 400, 70, 0); fs('#1f4d36', 3); ks_fit(640, -6, 'HARRODS', 360, 44, '#e3c26a', 'Anton');
  for (const x of [30, 950]) { rr(x, 150, 300, 380, 4); fs('#e8d6b0', 3); rr(x + 14, 164, 272, 352, 2); fs('#4a3d2a', 2); glow(x + 150, 340, 170, 'rgba(255,214,140,A)', 0.12);
    for (let k = 0; k < 2; k++) { const mx = x + 100 + k * 100; circ(mx, 260, 18); fs('#7a6a58', 2); rr(mx - 22, 278, 44, 110, 14); fs('#5a4a3a', 2); line(mx, 388, mx, 470, 3); }
    X.beginPath(); X.moveTo(x - 6, 130); X.lineTo(x + 306, 130); X.lineTo(x + 312, 160); for (let k = 0; k <= 10; k++) X.lineTo(x + 312 - k * 31.8, 160 + (k % 2) * 8); X.closePath(); fs('#1f4d36', 2.5); }
  X.beginPath(); X.moveTo(400, 610); X.lineTo(400, 290); X.arc(640, 290, 240, Math.PI, 0); X.lineTo(880, 610); X.closePath(); fs('#e8d6b0', 4);
  X.beginPath(); X.moveTo(436, 610); X.lineTo(436, 296); X.arc(640, 296, 204, Math.PI, 0); X.lineTo(844, 610); X.closePath(); fs('#1f4d36', 3);
  X.save(); X.beginPath(); X.arc(640, 296, 190, Math.PI, 0); X.closePath(); fs('#2a3a40', 2.5); for (let i = 1; i < 8; i++) { const a = Math.PI + i * Math.PI / 8; line(640, 296, 640 + Math.cos(a) * 190, 296 + Math.sin(a) * 190, 2.5, '#c9a24a'); } X.restore();
  line(436, 300, 844, 300, 5, '#c9a24a'); line(640, 300, 640, 610, 4);
  for (const k of [-1, 1]) { for (let r = 0; r < 2; r++) { rr(640 + k * 104 - 70, 330 + r * 140, 140, 118, 4); fs(null, 2.5); } rr(640 + k * 22 - 4, 430, 8, 70, 3); fs('#c9a24a', 2); }
  X.beginPath(); X.moveTo(622, 470); X.quadraticCurveTo(640, 500, 658, 470); X.lineWidth = 4; X.strokeStyle = '#9aa0aa'; X.stroke(); rr(628, 486, 24, 22, 4); fs('#b8923a', 2);
  X.save(); X.translate(640, 392); X.rotate(Math.sin(t * 1.4) * 0.04); line(-30, -40, 0, -64, 2); line(30, -40, 0, -64, 2); rr(-62, -40, 124, 40, 5); fs('#f4efe2', 2.5); ks_fit(0, -20, 'CLOSED', 108, 24, '#7a1f1f', 'Anton'); X.restore();
  rr(-200, 610, W + 400, 34, 0); fs('#d8ccb0', 3); X.fillStyle = '#c9c1ae'; X.fillRect(-200, 644, W + 400, 100);
  const px = o.pigeonX ?? 560; ks_pigeon(px, 616, 1.5, t, 2); ks_pigeon(px + 330 + Math.sin(t * 0.7) * 20, 676, 1.3, t + 1, 5);
  ks_sunWash(0.14);
}
// ======================================================================================================================
// SUNDAY STREET
// ======================================================================================================================
def('sunday_street:street_wide', c => {
  const t = c.t;
  ks_street(t, { doorOpen: 0.55, shoppers: 0, pave: () => {
    k3_hangSign(668, 474, 0.24, t, {});
    shadowAt(552, 562, 60); ks_guard({ x: 552, y: 562, s: 0.56, face: 1, t, mouth: 'smile', eyes: (t % 4) < 2 ? 'dot' : 'shut' });
  } });
  ks_tag(640, 64, 'SUNDAY · 12 JULY 1987', ks_u(c, 'sunday', 0.4), 30);
}, { push: [1, 1.07], focus: [600, 440] });
def('sunday_street:harrods_cu', c => { k3_harrods(c.t, { pigeonX: 520 + c.tc * 14 }); ks_tag(640, 676, 'SUNDAY: HARRODS SHUT', ks_cu(c, 0.35, 0.4), 24); }, { push: [1, 1.05], focus: [640, 420] });
def('sunday_street:door_cu', c => {
  k3_doorOut(c.t, { sign: { swing: 2.5 }, signY: 470, signS: 1.0, inBehind: () => ks_guard({ x: 620, y: 560, s: 0.8, face: 1, t: c.t }) });
}, { push: [1.02, 1.08], focus: [640, 470] });
// ======================================================================================================================
// ON DUTY
// ======================================================================================================================
def('on_duty:lobby_wide', c => {
  const n = ks_n(c), t = c.t;
  k3_lobby(c, { coat: 2, latif: { eyes: n ? 'worry' : 'dot', face: n && (c.tc % 3) > 2 ? 1 : -1 },
    mugs: n ? [[730, 0]] : [], front: () => k3_guards(t, { p: i => ({ face: -1, mouth: i && n ? 'smile' : '' }) }) });
  if (n) ks_tag(800, 214, 'STAFF ON DUTY: 1', ks_u(c, 'only', 0.4), 24);
}, { push: c => ks_n(c) ? [1, 1.12] : [1, 1.02], focus: [790, 360] });
def('on_duty:guards_cu', c => {
  const t = c.t, cx = 935, cy = 400, z = 2.0, hang = k3_ramp(c.tc, 0.5, 0.6);
  X.save(); ks_cam(cx, cy, z);
  k3_lobby(c, { coat: hang >= 1 ? 2 : 1, latif: {}, front: () => {
    shadowAt(870, K3.fy, 70); ks_guard({ x: 870, y: K3.fy, s: K3.s, face: 1, t, pose: hang < 1 ? 'point' : 'stand' });
    if (hang < 1) { const [hx, hy] = k3_hand({ x: 870, y: K3.fy, s: K3.s, face: 1 }); X.save(); X.translate(lerp(hx, 1024, hang), lerp(hy, K3.fy - 156, hang)); rr(-20, 0, 40, 84, 10); fs('#3a3f4e', 2.5); X.restore(); }
    const yawn = k3_ramp(c.tc, 1.1, 0.4) * (1 - k3_ramp(c.tc, 2.2, 0.3));
    shadowAt(1080, K3.fy, 70); ks_guard({ x: 1080, y: K3.fy, s: K3.s, face: -1, t: t + 2, mouth: yawn > 0.3 ? 'o' : '', eyes: yawn > 0.3 ? 'shut' : 'dot', hold: (hx, hy) => mug(hx, hy + 16, 0.38) });
  } });
  X.restore();
  const [bx, by] = k3_scr(1080, K3.fy - 200 * K3.s, cx, cy, z);
  ks_bub(c, 0.3, bx - 180, by - 150, ['Morning.', 'mug'], { tail: [bx - 20, by - 60] });
});
def('on_duty:latif_cu', c => {
  const t = c.t, glance = (c.tc > 0.5 && c.tc < 1.3) || c.tc > 1.8, tap = Math.abs(Math.sin(c.tc * 7)) * (c.tc < 0.5 || (c.tc > 1.3 && c.tc < 1.8) ? 1 : 0);
  X.save(); ks_cam(730, 280, 2.1);
  k3_lobby(c, { latif: { face: glance ? -1 : 1, eyes: 'worry', mouth: '' }, front: () => {
    X.save(); X.translate(790, 402 - tap * 8); for (let i = 0; i < 5; i++) { rr(-38 + i * 1.5, -10 - i * 3, 76, 10, 1); fs('#f4efe2', 1.5); } mitten(-40, -14, '#c48a5e'); mitten(40, -14, '#c48a5e'); X.restore();
  } });
  if (glance) { const k = Math.sin(t * 3) * 0.5 + 0.5; X.save(); X.globalAlpha = 0.5; X.setLineDash([6, 8]); line(760, 300, 690, 196, 2.5, '#e3c26a'); X.restore(); }
  X.restore();
}, { push: [1, 1.05], focus: [640, 360] });
// ======================================================================================================================
// CUSTOMERS
// ======================================================================================================================
function k3_twoIn(c, t, x0, x1, s, y) {   // Viccei leading, the colleague behind, walking in left -> right
  const vx = x0, cxp = x0 - 120 * s; shadowAt(cxp, y, 70 * s / 0.8); k3_colleague({ x: cxp, y, s, face: 1, walk: 1, t: t + 1 });
  shadowAt(vx, y, 70 * s / 0.8); k3_viccei({ x: vx, y, s, face: 1, walk: 1, t, mouth: 'smile' });
}
def('customers:door_in', c => {
  const n = ks_n(c), t = c.t, op = n ? 1 : k3_ramp(c.t, c.w('door') - 0.15, 0.5);
  if (!n) {   // two figures come up to the glass, the door opens, they step in
    const ax = lerp(470, 640, k3_ramp(c.tc, 0, 1.1));
    ks_doorIn(t, { open: op, traffic: 1, outside: () => { if (op < 0.5) { k3_colleague({ x: ax - 90, y: 520, s: 0.55, face: 1, walk: 1, t }); k3_viccei({ x: ax, y: 520, s: 0.55, face: 1, walk: 1, t, mouth: 'smile' }); } } });
    if (op >= 0.5) { const k = k3_ramp(c.tc, 1.35, 0.8), x = lerp(560, 760, k); k3_twoIn(c, t, x, x, 1.25, 720); }
  } else {
    ks_doorIn(t, { open: 1 }); const x = lerp(470, 1080, ease(c.u)); k3_twoIn(c, t, x, x, 1.25, 720);
  }
}, { push: [1, 1.04], focus: [640, 400] });
def('customers:lobby_wide', c => {
  const n = ks_n(c), t = c.t, k = n ? clamp(0.6 + c.u * 0.4) : c.u * 0.6, vx = lerp(150, 430, ease(k)), walking = n ? c.u < 0.5 : 1;
  k3_lobby(c, { door: n ? 0.3 * (1 - c.u) : 0.8, latif: { face: -1, eyes: 'worry' }, mugs: [[730, 0]], front: () => {
    k3_guards(t, { p: i => i === 0 ? { pose: 'point', face: n ? 1 : -1, mouth: 'smile' } : { face: -1 } });
    shadowAt(vx - 96, K3.fy, 70); k3_colleague({ x: vx - 96, y: K3.fy, s: K3.s, face: 1, walk: walking, t: t + 1 });
    shadowAt(vx, K3.fy, 70); k3_viccei({ x: vx, y: K3.fy, s: K3.s, face: 1, walk: walking, t, mouth: 'smile' });
  } });
  if (!n) ks_bub(c, 0.25, 900, 190, ['Right this way.'], { tail: [880, 390] });
}, { push: [1, 1.04], focus: [640, 420] });
def('customers:viccei_cu', c => {
  const n = ks_n(c), t = c.t;
  X.save(); ks_cam(330, 330, 1.7); k3_lobby(c, { latif: {}, mugs: [[730, 0]] }); X.restore();
  X.fillStyle = 'rgba(10,14,22,.25)'; X.fillRect(0, 0, W, H);
  const tie = n ? [8 + Math.sin(t * 6) * 4, -66 + Math.sin(t * 6) * 3] : null;
  k3_bust(Object.assign({}, KS_CAST.viccei, { t, mouth: 'smile', eyes: n ? 'sly' : 'dot' }), 640, 610, 1.75, 1, { hand: tie });
  if (!n) ks_tag(640, 90, 'VALERIO VICCEI', ks_u(c, 'viccei', 0.4), 30);
}, { push: [1, 1.06], focus: [640, 330] });
def('customers:squad_board', c => {
  ks_board(c, { title: 'WANTED' });
  const drop = 1 - ease(k3_ramp(c.tc, 0, 0.35));
  ks_ph(640, 390 - drop * 40, 'face', 'VALERIO VICCEI', -0.03, 1.55, { p: Object.assign({}, KS_CAST.viccei, { shades: 1, mouth: '' }) });
  ks_ph(330, 420, 'q', '', 0.06, 0.9); ks_ph(950, 430, 'sil', '', -0.05, 0.9);
  stringLine([[330, 330], [640, 260], [950, 340]], '#c0392b', k3_ramp(c.tc, 0.5, 0.9));
}, { push: [1, 1.12], focus: [640, 360] });
// ======================================================================================================================
// CONTRAST: Brink's-Mat (1983, dark, six masked men) | Knightsbridge (1987, daylight, two men in suits)
// ======================================================================================================================
function k3_brinksNight(t, o = {}) {   // a warehouse door before dawn; masked robbers walk in left -> right (scene drawn 1280 wide, door at x 820)
  nightSky('#0a0f1e', '#2a2236', 40); const g = X.createLinearGradient(0, 420, 0, 600); g.addColorStop(0, 'rgba(255,140,120,0)'); g.addColorStop(1, 'rgba(255,140,120,.12)'); X.fillStyle = g; X.fillRect(-200, 300, W + 400, 300);
  rr(-200, 170, W + 400, 440, 0); fs('#363e4c', 3); for (let i = 0; i < 60; i++) line(-200 + i * 28, 172, -200 + i * 28, 608, 2, 'rgba(0,0,0,.2)');
  rr(700, 300, 260, 308, 2); fs('#07090d', 3); for (let i = 0; i < 5; i++) { rr(700, 300 + i * 16, 260, 16, 0); fs('#6d737d', 1.5); }
  glow(830, 420, 160, 'rgba(255,190,120,A)', 0.15);
  X.fillStyle = '#1a1e26'; X.fillRect(-200, 608, W + 400, 200);
  streetLamp(380, 610, t);
  const n = o.n ?? 6;
  for (let i = 0; i < n; i++) { const x = 330 + i * 72 + (o.walk || 0); if (x > 860) continue; shadowAt(x, 612, 60); robber({ x, y: 612, s: 0.5, face: 1, walk: 1, t: t + i, arms: i === 0 ? 'torch' : 'down', look: 1, col: ['#2c3f63', '#3a3a44', '#2c3f63', '#41363a', '#2f3b4f', '#3a3a44'][i] });
    if (o.count !== undefined) { const u = (o.count - i * 0.18) / 0.3; if (u > 0) tag(x, 612 - 200 * 0.5 - 36, String(i + 1), u, 24); } }
}
def('contrast:split', c => {
  const n = ks_n(c), t = c.t, mid = n === 2 ? lerp(640, -12, ease(k3_ramp(c.tc, 0.15, 1.0))) : 640;
  if (mid > 0) { X.save(); X.beginPath(); X.rect(-200, -200, mid + 200, H + 400); X.clip();
    const zl = n === 1 ? lerp(1, 1.18, ease(c.u)) : 1; X.translate(mid / 2, 360); X.scale(zl, zl); X.translate(-640 + 40, -360);
    k3_brinksNight(t, { walk: n === 1 ? c.tc * 30 : 0, count: n === 1 ? (c.t - c.w('six')) / 0.6 : undefined }); X.restore(); }
  X.save(); X.beginPath(); X.rect(mid, -200, W - mid + 200, H + 400); X.clip(); X.translate(mid / 2, 0);
  const wk = n === 2 ? ease(k3_ramp(c.t, c.w('stroll') - 0.2, 1.6)) : 0;
  ks_street(t, { doorOpen: 0.6, shoppers: 0, pave: () => {
    const vx = lerp(520, 626, wk), alpha = 1 - k3_ramp(wk, 0.85, 0.15);
    X.save(); X.globalAlpha = alpha; shadowAt(vx - 64, 562, 56); k3_colleague({ x: vx - 64, y: 562, s: 0.56, face: 1, walk: wk > 0 && wk < 1 ? 1 : 0, t: t + 1 });
    shadowAt(vx, 562, 56); k3_viccei({ x: vx, y: 562, s: 0.56, face: 1, walk: wk > 0 && wk < 1 ? 1 : 0, t, mouth: 'smile' }); X.restore();
    if (n === 2) { tag(vx - 64, 420, '1', ks_u(c, 'two', 0.3), 22); tag(vx, 420, '2', ks_u(c, 'two', 0.3) - 0.5, 22); }
  } }); X.restore();
  if (mid > 0 && mid < W) { line(mid, -10, mid, H + 10, 10, '#f1e6c8'); line(mid, -10, mid, H + 10, 3, INK); }
  if (mid > 120) ks_tag(Math.max(mid / 2, 170), 60, "BRINK'S-MAT · 1983", n === 2 ? 1 - k3_ramp(c.tc, 0, 0.3) : ks_cu(c, 0.35, 0.2), 26);
  ks_tag(mid + (W - mid) / 2, 60, 'KNIGHTSBRIDGE · 1987', ks_cu(c, 0.35, n ? 0 : 0.6), 26);
  if (n && c.tc < 0.14) { X.fillStyle = `rgba(255,255,255,${0.7 * (1 - c.tc / 0.14)})`; X.fillRect(-200, -200, W + 400, H + 400); }
}, { push: [1, 1], focus: [640, 360] });
// ======================================================================================================================
// GUNS
// ======================================================================================================================
def('guns:lobby_wide', c => {
  const t = c.t, g = c.w('guns'), out = c.t >= g, up = k3_ramp(c.t, g + 0.12, 0.35), tip = k3_ramp(c.t, g + 0.3, 0.4);
  const crash = ease(k3_ramp(c.t, g, 0.16)), z = 1 + 0.18 * crash, cx = lerp(640, 660, crash), cy = lerp(360, 400, crash);
  X.save(); ks_cam(cx, cy, z);
  k3_lobby(c, { latif: { pose: out ? 'handsUp' : 'stand', up: up * 0.8, eyes: out ? 'worry' : 'dot', face: -1 }, mugs: [[735, tip], [775, 0]], front: () => {
    k3_guards(t, { mugs: false, p: i => out ? { pose: 'handsUp', up: k3_ramp(c.t, g + 0.08 + i * 0.1, 0.3), fear: true } : { face: -1 } });
    shadowAt(330, K3.fy, 70); k3_colleague({ x: 330, y: K3.fy, s: K3.s, face: 1, t: t + 1, gun: out });
    shadowAt(460, K3.fy, 70); k3_viccei({ x: 460, y: K3.fy, s: K3.s, face: 1, t, gun: out, mouth: out ? '' : 'smile' });
  } });
  X.restore();
  const [bx, by] = k3_scr(K3.g2, K3.fy - 210 * K3.s, cx, cy, z);
  if (out) ks_bub(c, g - c.start + 0.35, bx - 60, by - 140, ['Huh?!'], { tail: [bx - 10, by - 30], kind: 'shout', s: 0.85 });
}, { push: [1, 1], focus: [640, 360] });
def('guns:guard_cu', c => {
  const t = c.t, roll = ease(k3_ramp(c.tc, 0, 1.4));
  X.save(); ks_cam(850, 360, 2.3);
  k3_lobby(c, { latif: { pose: 'handsUp', up: 0.8, eyes: 'worry' }, mugs: [[775, 0]], front: () => {
    X.save(); X.translate(700 + roll * 110, 400); X.rotate(roll * 7); ell(0, 0, 14, 18); fs('#e8e2d3', 2.5); ell(0, 0, 8, 11); fs('#8a5a2a', 0); X.restore();
    ell(700 + roll * 60, 407, 60 * roll + 10, 6); X.fillStyle = 'rgba(150,95,45,.8)'; X.fill();
    k3_guards(t, { mugs: false, p: () => ({ pose: 'handsUp', up: 1, fear: true }) });
  } });
  X.restore();
}, { push: [1, 1.04], focus: [640, 360] });
def('guns:latif_cu', c => {
  const t = c.t, side = c.t > c.w('other') - 0.1 ? 1 : ((c.tc * 1.4) % 2 < 0.35 ? 1 : -1);
  X.save(); ks_cam(800, 300, 2.2);
  k3_lobby(c, { latif: { pose: 'handsUp', up: 0.6, eyes: side > 0 ? 'sly' : 'worry', face: side }, mugs: [[775, 0]] });
  X.restore();
  if (c.t > c.w('other')) { X.save(); X.globalAlpha = 0.6 * k3_ramp(c.t, c.w('other'), 0.4); X.setLineDash([8, 10]); line(720, 300, 1180, 470, 3, '#e3c26a'); X.restore(); bigText(1180, 520, 'VAULT →', 26, '#e3c26a', 'center', 'Anton'); }
}, { push: [1, 1.06], focus: [640, 330] });
// ======================================================================================================================
// VICTIM
// ======================================================================================================================
def('victim:latif_cu', c => {
  const n = ks_n(c), t = c.t;
  X.save(); ks_cam(800, 300, 2.2);
  if (n < 2) {
    const shake = n === 1 ? 6 : 1.5;
    k3_lobby(c, { mugs: [[775, 0]], latif: { pose: 'handsUp', up: 1, fear: true, skin: '#d4b08e', x: K3.lx + Math.sin(t * 40) * shake, face: -1 } });
  } else {
    const st = c.w('stops'), dn = k3_ramp(c.t, st - 0.05, 0.4), got = c.t > st + 0.45;
    k3_lobby(c, { mugs: [[775, 0]], latif: got ? { pose: 'carry', face: 1, eyes: 'sly', hold: (hx, hy) => k3_keys(hx, hy + 6, 1.2, t) } : { pose: 'handsUp', up: 1 - dn, face: 1, eyes: dn > 0.5 ? 'sly' : 'worry' },
      front: () => { if (!got) k3_keys(745, 400, 0.9, 0); } });
  }
  X.restore();
  if (n === 0) ks_tag(640, 640, 'PARVEZ LATIF · THE OWNER', ks_u(c, 'latif', 0.4), 28);
}, { push: c => ks_n(c) === 2 ? [1.0, 1.0] : [1, 1.06], focus: [640, 330] });
def('victim:lobby_wide', c => {
  const t = c.t, k = c.u;
  k3_lobby(c, { backDoor: 1, latif: { pose: 'handsUp', up: 1, fear: true, face: 1 }, mugs: [[735, 1], [775, 0]],
    behind: () => {
      const g1x = lerp(K3.g1, 912, ease(clamp(k * 2))), a1 = 1 - k3_ramp(k, 0.4, 0.25);
      const g2x = lerp(K3.g2, 912, ease(k3_ramp(k, 0.3, 0.5))), a2 = 1 - k3_ramp(k, 0.82, 0.18);
      k3_guards(t, { mugs: false, p: i => i ? { x: g2x, pose: 'handsUp', up: 1, fear: true, walk: k > 0.3 && k < 0.8 ? 1 : 0, face: -1, alpha: a2 } : { x: g1x, pose: 'handsUp', up: 1, fear: true, walk: k < 0.5 ? 1 : 0, face: 1, alpha: a1 } });
    },
    front: () => { const cx = lerp(560, 800, ease(k)); shadowAt(cx, K3.fy + 30, 70); k3_colleague({ x: cx, y: K3.fy + 30, s: K3.s, face: 1, walk: 1, t: t + 1, gun: true });
      shadowAt(380, K3.fy, 70); k3_viccei({ x: 380, y: K3.fy, s: K3.s, face: 1, t }); } });
}, { push: [1, 1.04], focus: [800, 400] });
def('victim:backroom_door', c => {
  const n = ks_n(c), t = c.t, cx = 912, cy = n ? 440 : 380, z = 2.3;
  X.save(); ks_cam(cx, cy, z);
  if (!n) {
    const bd = 0.75 * (1 - ease(k3_ramp(c.tc, 0, 0.55)));
    k3_lobby(c, { backDoor: bd, latif: {} });
    if (bd > 0.02) { const gx = 860 + 104 * (1 - bd * 0.85); X.save(); rr(gx, 290, 964 - gx, 270, 0); X.clip(); X.fillStyle = '#0c1014'; X.fillRect(gx, 290, 104, 270);
      ks_back({ x: 905, y: 600, s: 0.75, col: KS_CAST.guard.col, hairCol: '#3a2a20', cap: true, t, glove: false }); ks_back({ x: 960, y: 610, s: 0.78, col: KS_CAST.guard.col, hairCol: '#2a2a2a', cap: true, t: t + 1, glove: false }); X.restore(); }
    const kt = k3_ramp(c.tc, 0.8, 0.35);
    if (c.tc > 0.6) { X.save(); X.translate(946, 448); X.rotate(kt * Math.PI / 2); rr(-3, -16, 6, 20, 2); fs('#d8c070', 1.5); circ(0, -22, 8); fs('#d8c070', 2); X.restore();
      glovedHand(952, 470, 0.22, -0.5, '#5b4636', '#2b2f3a');
      if (kt >= 1 && c.tc < 1.6) for (let i = 0; i < 3; i++) line(970 + i * 2, 432 + i * 12, 986 + i * 4, 426 + i * 14, 2, '#f2e6a0'); }
  } else {
    k3_lobby(c, { latif: null });
    rr(862, 554, 100, 6, 1); fs('#ffe2a0', 0); glow(912, 560, 60, 'rgba(255,214,140,A)', 0.35);
    for (let i = 0; i < 2; i++) { const sx = 880 + ((t * 18 + i * 50) % 70); rr(sx, 554, 14, 6, 2); X.fillStyle = 'rgba(0,0,0,.85)'; X.fill(); }
  }
  X.restore();
}, { push: [1, 1.05], focus: [640, 360] });
// ======================================================================================================================
// SIGN UP
// ======================================================================================================================
def('sign_up:door_cu', c => {
  const t = c.t, fl = k3_ramp(c.tc, 0.25, 0.45), nT = c.w('notice'), up = ease(k3_ramp(c.t, nT - 0.15, 0.7)), smooth = k3_ramp(c.t, c.w('door') - 0.1, 0.7);
  const ny = lerp(760, 220, up), out = k3_ramp(c.tc, 2.3, 0.4);
  k3_doorOut(t, { sign: { flip: fl, swing: 1 }, signY: 600, signS: 0.75, notice: up > 0 ? 1 : 0, noticeY: ny, noticeS: 0.55,
    inBehind: () => ks_fakeGuard({ x: 800, y: K3.ly, s: K3.s, face: -1, t }),
    hand: () => {
      if (c.tc < 0.8) ks_hand(lerp(760, 700, fl), 610 + (1 - fl) * 40, -0.2, 0.55, '#23262e', null, '#5b4636');
      else if (out < 1) { const hx = smooth > 0 ? 640 + Math.sin(smooth * Math.PI * 2) * 70 : 640, hy = smooth > 0 ? ny - 110 : ny + 40; ks_hand(hx, lerp(hy, 900, out), 0.05, 0.55, '#23262e', null, '#5b4636'); }
    } });
}, { push: [1, 1.12], focus: [640, 260] });
function k3_secX() { X.font = `bold 25px ${KS_TYPE}`; const wf = X.measureText('TO OUR SECURITY').width, ws = X.measureText('SECURITY').width; return [wf / 2 - ws / 2, ws]; }
def('sign_up:sign_insert', c => {
  const n = ks_n(c), t = c.t;
  X.fillStyle = '#14222b'; X.fillRect(-200, -200, W + 400, H + 400); X.fillStyle = 'rgba(181,96,60,.25)'; X.fillRect(-200, 80, W + 400, 300);
  if (!n) {
    ks_notice(640, 360, 1.62, -0.01, { type: 1, hi: k3_ramp(c.t, c.w('improvements') - 0.1, 0.8) });
    glow(lerp(120, 1160, c.u), 260, 520, 'rgba(255,214,140,A)', 0.32);
  } else {
    const [dx, ws] = k3_secX(); X.save(); ks_cam(640 + dx, 370, lerp(2.6, 3.0, ease(c.u))); ks_notice(640, 360, 1, 0, { type: 1, shadow: false });
    const u = k3_ramp(c.t, c.w('not') - 0.1, 0.6); if (u > 0) { X.beginPath(); X.ellipse(640 + dx, 370, ws / 2 + 14, 22, -0.06, -0.4, -0.4 + Math.PI * 2.1 * u); X.lineWidth = 4; X.strokeStyle = '#c0392b'; X.stroke(); }
    X.restore();
  }
}, { push: [1, 1.05], focus: [640, 360] });
def('sign_up:street_wide', c => {
  const n = ks_n(c), t = c.t;
  if (!n) {
    const sec = c.w('security'), nod = Math.max(0, Math.sin((c.t - sec) * 10)) * (c.t > sec && c.t < sec + 0.6 ? 6 : 0), go = k3_ramp(c.tc, 1.0, 0.2);
    ks_street(t, { notice: 1, shoppers: 0, pave: () => {
      k3_hangSign(640, 476, 0.24, t, { closed: 1 });
      for (let k = 0; k < 2; k++) { const x = 760 + k * 66 + Math.max(0, c.tc - 1.0) * 80; shadowAt(x, 562, 60);
        person({ x, y: 562 + (k ? nod : nod * 0.6), s: 0.56, walk: go > 0 ? 1 : 0, face: go > 0 ? 1 : -1, t: t + k, col: k ? '#c05a4a' : '#4a5a7a', hair: k ? 'bob' : 'short', hairCol: k ? '#7a4a20' : '#3a2a1a', hold: k ? (hx, hy) => ks_bagH(hx, hy - 4, 0.9) : null }); }
    } });
  } else {
    ks_street(t, { view: 'across', notice: 1, front: () => k3_hangSign(125, 480, 0.55, t, { closed: 1 }) });
  }
}, { push: c => ks_n(c) ? [1, 1.18] : [1, 1.05], focus: [400, 420] });
// ======================================================================================================================
// FAKE GUARD
// ======================================================================================================================
def('fake_guard:lobby_wide', c => {
  k3_lobby(c, { notice: 1, latif: null, fake: { face: -1 }, mugs: [[775, 0]] });
}, { push: [1, 1.16], focus: [800, 330] });
def('fake_guard:door_in', c => {
  const t = c.t, cap = k3_ramp(c.t, c.w('uniform') - 0.3, 0.3) * (1 - k3_ramp(c.t, c.w('uniform') + 0.5, 0.3));
  k3_doorOut(t, { notice: 1, noticeY: 170, noticeS: 0.45, sign: { closed: 1 }, signY: 650, signS: 0.6, inMap: [760, 360, 650, 440, 1.05],
    inBehind: () => { ks_fakeGuard({ x: 800, y: K3.ly, s: K3.s, face: -1, t }); if (cap > 0) mitten(800 + 40, K3.ly - 222 * K3.s + Math.sin(t * 12) * 2, SKIN); } });
}, { push: [1, 1.08], focus: [660, 420] });
def('fake_guard:badge_cu', c => {
  const t = c.t; X.fillStyle = '#2c3550'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 30; i++) line(-200 + i * 60, -200, -260 + i * 60, 920, 2, 'rgba(255,255,255,.03)');
  X.beginPath(); X.moveTo(470, -20); X.lineTo(640, 330); X.lineTo(810, -20); X.closePath(); fs('#cfdbe8', 3); X.beginPath(); X.moveTo(610, -20); X.lineTo(640, 250); X.lineTo(670, -20); X.closePath(); fs('#111', 2);
  line(470, -20, 600, 720, 4, 'rgba(0,0,0,.4)'); line(810, -20, 680, 720, 4, 'rgba(0,0,0,.4)');
  for (let i = 0; i < 3; i++) { circ(640, 400 + i * 120, 14); fs('#c9a24a', 2.5); }
  const bt = k3_ramp(c.tc, 0.2, 0.6); mitten(640 + 24 - bt * 24, 640 + Math.sin(t * 9) * 2, SKIN); line(640 + 24 - bt * 24, 650, 700, 800, 22, '#2c3550');
  X.save(); X.translate(900, 330); X.rotate(-0.06); X.beginPath(); X.moveTo(-90, -110); X.lineTo(90, -110); X.lineTo(90, 10); X.quadraticCurveTo(80, 90, 0, 130); X.quadraticCurveTo(-80, 90, -90, 10); X.closePath(); fs('#d8c070', 4);
  X.beginPath(); X.moveTo(-70, -92); X.lineTo(70, -92); X.lineTo(70, 6); X.quadraticCurveTo(62, 72, 0, 106); X.quadraticCurveTo(-62, 72, -70, 6); X.closePath(); fs(null, 2);
  ks_fit(0, -30, 'SECURITY', 128, 30, '#4a3a10', 'Anton'); circ(0, 40, 24); fs('#c9a74a', 2); X.restore();
  glint(860, 250, 1, t);
  tag(900, 540, 'FAKE', ks_u(c, 'fake', 0.35), 40, '#c0392b');
  tag(330, 600, 'LATER CONVICTED', ks_u(c, 'court', 0.35), 28, '#c0392b');
}, { push: [1, 1.08], focus: [900, 330] });
// ======================================================================================================================
// VAULT: HELPS / WORK / CONTENTS
// ======================================================================================================================
function k3_latifTorch(t, x, y, s, f, walk, target) {   // Latif with a torch held out, beam toward target [x,y]
  const p = { x, y, s, face: f, pose: 'point', walk, t, eyes: 'worry' }; shadowAt(x, y, 70 * s); ks_latif(p);
  const [hx, hy] = k3_hand(p), ang = Math.atan2(target[1] - hy, target[0] - hx); k3_torch(hx, hy, s, ang, Math.hypot(target[0] - hx, target[1] - hy) + 40);
  glow(target[0], target[1], 90, 'rgba(255,230,160,A)', 0.4);
}
def('helps:vault_wide', c => {
  const t = c.t, sm = 0.12 + 0.12 * c.u;
  ks_vault(t, { smashed: sm, debris: 0.2, dark: 0.15,
    behind: () => { for (const [xw, ph] of [[-170, 0], [190, 0.5]]) { const P = ks_vaultAt(xw, 2.85); shadowAt(P.x, P.y, 60 * P.s); ks_gang({ x: P.x, y: P.y, s: P.s, t: t + ph, tool: 'hammer', swing: ks_swing(t, ph) }); } },
    front: () => { const P = ks_vaultAt(lerp(-420, 120, ease(c.u)), 1.4); k3_latifTorch(t, P.x, P.y, P.s * 0.9, 1, c.u < 0.95 ? 1 : 0, [1060, 250 + Math.sin(t * 2) * 30]); } });
}, { push: [1, 1.05], focus: [700, 380] });
def('helps:torch_cu', c => {
  const t = c.t, T = [c.start, c.w('gang') - 0.1, c.w('customers') - 0.1], spots = [[8, 3], [12, 3], [16, 4]];
  let i = 0; while (i + 1 < T.length && c.t >= T[i + 1]) i++;
  const cw = 1320 / 23, door = ([cc, r]) => [-20 + cc * cw + 3, 68 + r * 56 + 3, cw - 6, 50];
  const to = door(spots[i]), from = door(spots[Math.max(0, i - 1)]), k = ease(k3_ramp(c.t, T[i], 0.3)), bx = lerp(from[0], to[0], k) + to[2] / 2, by = lerp(from[1], to[1], k) + 25;
  const sx = i === 0 ? lerp(200, bx, ease(k3_ramp(c.tc, 0, 0.5))) : bx;
  ks_vaultWall(t, { dark: 0.9 });
  X.save(); ell(sx, by, 150, 110); X.clip(); ks_vaultWall(t, {});
  for (let j = 0; j < i; j++) { const d = door(spots[j]); ks_wallDoor(d[0], d[1], d[2], d[3], { open: k3_ramp(c.t, T[j + 1] + 0.35, 0.2), lit: 0 }, 1200 + j); }
  X.restore();
  for (let j = 0; j < i; j++) { const d = door(spots[j]); if (c.t > T[j + 1] + 0.35) { X.save(); X.globalAlpha = 0.6; ks_wallDoor(d[0], d[1], d[2], d[3], { open: 1, lit: 0 }, 0); X.restore(); } }
  glow(sx, by, 190, 'rgba(255,236,170,A)', 0.35);
  k3_torch(250, 640, 2.0, Math.atan2(by - 640, sx - 250), Math.hypot(sx - 250, by - 640));
  ks_hand(240, 650, -0.9, 0.9, '#f3f1ea', null, '#c48a5e');
}, { push: [1, 1.04], focus: [640, 300] });
function k3_vaultGang(t, high, o = {}) {   // three gang members at work along the aisle, from behind
  [[-330, 1.75, 0, 'hammer'], [30, 2.6, 0.4, 'hammer'], [320, 2.05, 0.75, 'bar']].forEach(([xw, z, ph, tool]) => { const P = ks_vaultAt(xw, z, { high }); shadowAt(P.x, P.y, 60 * P.s);
    ks_gang({ x: P.x, y: P.y, s: P.s, t: t + ph, tool, swing: ks_swing(t, ph, tool === 'bar' ? 1.6 : 1.1) }); });
}
def('vault_work:vault_wide', c => {
  const t = c.t;
  ks_vault(t, { smashed: lerp(0.25, 0.45, c.u), debris: 0.35, behind: () => k3_vaultGang(t, false),
    front: () => { const P = ks_vaultAt(500, 1.3); k3_latifTorch(t, P.x, P.y, P.s * 0.85, -1, 0, [230, 260 + Math.sin(t * 1.5) * 20]); } });
}, { push: [1, 1.06], focus: [640, 360], cam: c => ({ x: -40 * c.u }) });
def('vault_work:box_cu', c => {
  const t = c.t, pull = ease(k3_ramp(c.tc, 0.3, 1.2)), pop = k3_ramp(c.tc, 1.55, 0.25);
  ks_boxCU(t, { num: 2214, buckle: pull, open: pop * 0.85 });
  const ang = lerp(0.95, 0.55, pull) - pop * 0.3, tipx = 938 - pop * 20, tipy = 300;
  X.save(); X.translate(tipx, tipy); X.rotate(ang); rr(-10, -9, 380, 18, 8); fs('#a8322a', 3); X.beginPath(); X.moveTo(-6, -6); X.quadraticCurveTo(-40, -20, -46, 10); X.lineWidth = 16; X.strokeStyle = '#a8322a'; X.stroke(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.restore();
  const hx = tipx + Math.cos(ang) * 300, hy = tipy + Math.sin(ang) * 300; glovedHand(hx, hy, 0.8, ang - Math.PI / 2 + 0.3, '#5b4636', '#23262e');
  if (pop > 0 && pop < 1) for (let i = 0; i < 6; i++) { const a = i * 1.05; line(930 + Math.cos(a) * 30, 330 + Math.sin(a) * 30, 930 + Math.cos(a) * 80, 330 + Math.sin(a) * 80, 4, '#f2e6a0'); }
}, { push: [1, 1.05], focus: [800, 340] });
def('vault_work:vault_high', c => {
  const t = c.t; ks_vault(t, { high: true, smashed: lerp(0.5, 0.95, c.u), debris: 0.6, behind: () => k3_vaultGang(t, true) });
}, { push: [1, 1.05], focus: [640, 400] });
function k3_boxTop(t, o = {}) {   // top-down: one long steel box on the floor, lid hinged at the top edge (o.lid 0 shut .. 1 open), o.inside() at its centre
  X.fillStyle = '#2e3239'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 12; i++) line(-200 + i * 140, -200, -200 + i * 140, 920, 2, 'rgba(0,0,0,.25)'); for (let i = 0; i < 8; i++) line(-200, -60 + i * 140, W + 200, -60 + i * 140, 2, 'rgba(0,0,0,.25)');
  glow(640, 330, 700, 'rgba(220,235,255,A)', 0.14);
  X.save(); X.translate(640, 400); X.rotate(o.rot ?? -0.03); ks_shadow(0, 0, 780, 440, 0.45);
  rr(-390, -220, 780, 440, 12); fs('#8a929e', 4); rr(-366, -196, 732, 392, 6); fs('#15181d', 3);
  X.save(); rr(-366, -196, 732, 392, 6); X.clip(); if (o.inside) o.inside(); X.restore();
  rr(-60, 198, 120, 20, 3); fs('#d9d4c4', 2); bigText(0, 208, 'No. ' + (o.num || 1107), 15, '#2a2a2a', 'center', 'Anton');
  const L = ease(o.lid ?? 1);
  if (L < 1) { const h = 440 * (1 - L); rr(-390, -220, 780, h, 12); fs('#9aa2ad', 4); if (h > 90) { for (const k of [-1, 1]) { circ(k * 360, -200, 5); fs('#6d747e', 1.5); } rr(-60, -220 + h - 40, 120, 26, 4); fs('#5d636c', 2); } }
  if (L > 0) { const h2 = 110 * Math.sin(Math.PI / 2 * L); rr(-390, -220 - h2, 780, h2, 10); fs('#6d747e', 3); }
  X.restore();
}
function k3_contents(kind, t) {
  if (kind === 'papers') { paper(-170, -20, 240, 300, 0.08, 7); paper(-80, 30, 220, 280, -0.1, 6); ell(170, 30, 90, 66); fs('#5a1a3a', 3); line(150, -30, 190, -30, 4, '#c9a24a'); }
  if (kind === 'cash') { for (let i = 0; i < 8; i++) cash(-240 + (i % 4) * 160, -90 + Math.floor(i / 4) * 150 + (i % 2) * 14, 1.25, (rnd(i) - 0.5) * 0.3); }
  if (kind === 'necklace') { ell(-200, 60, 110, 80); fs('#7a1f2a', 3); ell(-200, 60, 70, 50); fs('#5a1420', 2);
    for (let i = 0; i <= 22; i++) { const a = Math.PI * 0.08 + i * Math.PI * 0.84 / 22; circ(80 + Math.cos(a) * 190, -90 + Math.sin(a) * 160, 11); fs('#f6f2ea', 2); }
    X.save(); X.translate(80, 86); X.rotate(Math.PI / 4); rr(-22, -22, 44, 44, 4); fs('#c0392b', 3); X.restore(); glint(70, 70, 1.2, t); glint(-40, -40, 0.8, t + 1); glint(240, -20, 0.8, t + 2); }
  if (kind === 'gold') { paper(-150, 20, 260, 220, 0.1, 5); goldBar(90, 40, 1.9, true, -0.1); glint(40, 0, 1.3, t); glint(170, 50, 0.8, t + 1.3); }
}
def('contents:box_top', c => {
  const n = ks_n(c), t = c.t, kinds = ['papers', 'cash', 'necklace', 'gold'], nums = [1107, 1342, 1508, 2214];
  const lid = n === 0 ? k3_ramp(c.tc, 0.5, 0.8) : k3_ramp(c.tc, 0, 0.3);
  k3_boxTop(t, { lid, num: nums[n], rot: [-0.03, 0.02, -0.05, 0.03][n], inside: () => k3_contents(kinds[n], t) });
  const reach = ease(k3_ramp(c.tc, n === 0 ? 1.2 : 0.2, 0.5)); ks_hand(lerp(820, 720, reach), lerp(860, 520, reach), -0.25, 0.9, '#23262e', null, SKIN);
  if (n === 1) ks_bub(c, 0.05, 960, 170, ['Next.'], { tail: [900, 640] });
  if (n === 0) tag(1080, 640, 'EVERY BOX A SURPRISE', ks_cu(c, 0.35, 0.3), 22);
}, { push: [1, 1.07], focus: [640, 400] });
def('contents:vault_high', c => {
  const t = c.t; ks_vault(t, { high: true, smashed: 1, debris: 1, behind: () => k3_vaultGang(t, true) });
  ks_screen(() => { rr(980, 40, 260, 170, 10); fs('rgba(20,24,32,.85)', 3); counter(1110, 110, 120, k3_ramp(c.tc, 0, 1.0), 72); bigText(1110, 178, 'BOXES OPENED', 22, CREAM, 'center', 'Anton'); });
}, { push: [1, 1.05], focus: [640, 400] });
// ======================================================================================================================
// NOISE
// ======================================================================================================================
function k3_clang(t, times) { let k = 0; for (const a of times) if (t >= a) k = Math.max(k, Math.exp(-(t - a) * 6)); return k; }
function k3_dog(x, y, s, t, walk, ear = 0) {   // a small brown dog side-on facing +x; ear 0..1 pricks one ear up
  X.save(); X.translate(x, y); X.scale(s, s); const ph = walk ? x / 22 : 0;
  for (const [lx, o] of [[-30, 0], [-18, Math.PI], [24, Math.PI], [36, 0]]) { const a = Math.sin(ph + o) * 0.4 * (walk ? 1 : 0); line(lx, -34, lx + Math.sin(a) * 22, -2, 6, '#7a4e2a'); }
  line(-46, -46, -66, -66 - Math.sin(t * 12) * 8, 6, '#7a4e2a');
  ell(0, -44, 50, 20); fs('#b07a46', 3); rr(30, -54, 14, 12, 3); fs('#c0392b', 2);
  X.save(); X.translate(52, -64); X.rotate(-0.25 * ear); circ(0, 0, 20); fs('#b07a46', 3); ell(18, 6, 14, 9); fs('#c08a56', 2.5); circ(30, 4, 4); fs(INK, 0); circ(6, -4, 3); fs(INK, 0);
  ell(-10, -6, 7, 14, 0.5); fs('#7a4e2a', 2); X.save(); X.translate(-2, -16); X.rotate(-1.2 * ear); ell(0, -8, 6, 13); fs('#7a4e2a', 2); X.restore(); X.restore();
  X.restore();
}
def('noise:street_wide', c => {
  const t = c.t, cl = k3_clang(c.t, [c.w('sledgehammers') + 0.1, c.w('time') - 0.3]), wx = lerp(80, 980, c.u);
  ks_street(t, { notice: 1, shoppers: 0, pave: () => {
    const j = cl * Math.sin(t * 60) * 3; ks_notice(640 + j, 392, 0.2, -0.02 + j * 0.01, { shadow: false }); k3_hangSign(640 + j, 476, 0.24, t, { closed: 1, swing: 1 + cl * 6 });
    if (cl > 0.2) for (const k of [-1, 1]) for (let i = 0; i < 2; i++) { X.save(); X.globalAlpha = cl; X.beginPath(); X.arc(640, 430, 76 + i * 14, k > 0 ? -0.5 : Math.PI - 0.5, k > 0 ? 0.5 : Math.PI + 0.5); X.lineWidth = 3; X.strokeStyle = '#f1e6c8'; X.stroke(); X.restore(); }
    shadowAt(wx, 562, 60); person({ x: wx, y: 562, s: 0.56, walk: 1, face: 1, t, col: '#5a6a3a', hair: 'grey', hairCol: '#aaa', tache: 1 });
    const dx = wx + 90; shadowAt(dx, 564, 50); k3_dog(dx, 564, 0.6, t, 1, clamp(cl * 3));
    X.beginPath(); X.moveTo(wx + 19, 520); X.quadraticCurveTo(wx + 60, 540, dx + 18, 532); X.lineWidth = 2; X.strokeStyle = '#2a2a2a'; X.stroke();
  } });
  ks_tag(640, 70, "DIDN'T ANYONE HEAR?", ks_cu(c, 0.35, 0.1), 28);
}, { push: [1, 1.03], focus: [640, 440] });
def('noise:harrods_cu', c => k3_harrods(c.t, { pigeonX: 600 }), { push: [1.03, 1.06], focus: [640, 420] });
def('noise:door_cu', c => {
  const t = c.t, cl = k3_clang(c.tc, [0.8]), j = cl * Math.sin(t * 60) * 4;
  k3_doorOut(t, { shake: j * 0.5, jig: [j, j * 0.006], notice: 1, noticeY: 220, noticeS: 0.6, sign: { closed: 1, swing: 1 + cl * 6 }, signY: 600, signS: 0.75, dark: 0.15,
    inBehind: () => ks_fakeGuard({ x: 800, y: K3.ly, s: K3.s, face: -1, t }) });
}, { push: [1, 1.06], focus: [640, 300] });
def('noise:alarm_cu', c => {
  const t = c.t; X.fillStyle = '#2c323c'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 14; i++) line(-200, i * 60, W + 200, i * 60, 1.5, 'rgba(0,0,0,.2)');
  stripLight(640, 10, 520, t, 0);
  const sw = ks_swing(t, 0.2); X.save(); X.globalAlpha = 0.22; X.translate(140, 640); X.rotate(lerp(-2.4, -0.4, sw)); rr(0, -10, 380, 20, 6); fs('#000', 0); rr(330, -50, 80, 100, 8); fs('#000', 0); X.restore();
  rr(470, 120, 340, 280, 18); fs('#c0392b', 4); rr(490, 140, 300, 240, 12); fs(null, 2); circ(640, 250, 92); fs('#d8d8d8', 4); circ(640, 250, 20); fs('#9aa0aa', 3);
  rr(560, 350, 160, 30, 4); fs('#f4efe2', 2); bigText(640, 366, 'ALARM', 20, '#7a1f1f', 'center', 'Anton');
  const a = Math.sin(t * 1.8) * 0.18; X.save(); X.translate(700, 400); X.rotate(a); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(40, 120, 10, 210); X.lineWidth = 9; X.strokeStyle = '#222'; X.stroke();
  for (let i = 0; i < 4; i++) line(10, 210, 10 + (i - 1.5) * 7, 232, 2.5, '#d8843a'); X.restore();
  rr(890, 520, 90, 70, 6); fs('#d9d4c4', 3); for (const k of [-1, 1]) { rr(935 + k * 16 - 4, 540, 8, 20, 2); fs('#222', 0); }
  tag(960, 160, 'CONNECTED TO: NOBODY', ks_u(c, 'connected', 0.35), 26, '#c0392b');
}, { push: [1, 1.06], focus: [700, 340] });
def('noise:clock_cu', c => {
  const t = c.t, sec = Math.floor(c.tc) + ease(clamp((c.tc % 1) / 0.12)), a = -Math.PI / 2 + (sec + 17) * Math.PI / 30;
  X.save(); ks_cam(700, 250, 2.2); k3_lobby(c, { latif: null, fake: { face: -1, t } });
  line(640, 150, 640 + Math.cos(a) * 40, 150 + Math.sin(a) * 40, 2, '#c0392b'); circ(640, 150, 3); fs('#c0392b', 0);
  X.restore();
}, { push: [1, 1.04], focus: [560, 250] });
// ======================================================================================================================
// BAGS
// ======================================================================================================================
function k3_bag(x, y, w, h, t, o = {}) {   // a big bulging canvas holdall standing on the floor at (x,y) (bottom centre)
  shadowAt(x, y, w * 1.05, 0.4); X.save(); X.translate(x, y);
  X.beginPath(); X.moveTo(-w / 2, -6); X.quadraticCurveTo(-w / 2 - 8, -h * 0.6, -w / 2 + 10, -h); X.quadraticCurveTo(0, -h - 14, w / 2 - 10, -h); X.quadraticCurveTo(w / 2 + 8, -h * 0.6, w / 2, -6); X.quadraticCurveTo(0, 6, -w / 2, -6); X.closePath(); fs(o.col || '#4a5a6a', 3);
  line(-w / 2 + 16, -h + 4, w / 2 - 16, -h + 4, 3, '#c9a24a'); for (const k of [-1, 1]) { X.beginPath(); X.arc(k * w * 0.18, -h - 2, w * 0.1, Math.PI, 0); X.lineWidth = 4; X.strokeStyle = '#2a2a2a'; X.stroke(); }
  line(-w / 2 + 6, -h * 0.45, w / 2 - 6, -h * 0.45, 2, 'rgba(0,0,0,.2)'); X.restore();
}
function k3_stairsL(t) {   // the vault's stairs up to the lobby, screen LEFT (going out = right to left)
  X.fillStyle = '#12171e'; X.fillRect(-200, 60, 470, 500); glow(40, 80, 260, 'rgba(255,220,170,A)', 0.3);
  for (let i = 0; i < 9; i++) { const x = 250 - i * 30, y = 560 - i * 50; rr(x - 200, y - 14, 230, 14, 2); fs(`rgb(${70 - i * 4},${76 - i * 4},${86 - i * 4})`, 1.5); }
  line(270, 520, 10, 120, 6, '#c9a24a'); for (let i = 0; i < 5; i++) line(250 - i * 55, 500 - i * 84, 250 - i * 55, 545 - i * 84, 4, '#c9a24a');
}
function k3_hugger(x, y, s, t, k, bw = 210, bh = 130) {   // a gang member from behind hugging a huge bag (its ends stick out both sides); k 0..1 = legs buckling
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(Math.sin(t * 9) * 0.05 * k);
  const hip = -70 + 30 * k, by = hip - 84 + 6, hy = by - 52;
  for (const kk of [-1, 1]) { X.lineWidth = 5; X.strokeStyle = '#1c1e24'; X.lineCap = 'round'; X.beginPath(); X.moveTo(kk * 9, hip); X.lineTo(kk * (16 + 40 * k), hip + 30 + 4 * k); X.lineTo(kk * 18, 0); X.stroke(); ell(kk * 18, -3, 11, 6); fs('#2a2a2a', 2.5); }
  k3_bag(0, by + 66 - 10 * (1 - k), bw, bh, t, { col: '#4a5a6a' });
  rr(-31, by, 62, 84, 22); fs('#23262e'); line(-24, by + 12, -84, by + 50, 5); line(24, by + 12, 84, by + 50, 5); mitten(-84, by + 50, '#5b4636'); mitten(84, by + 50, '#5b4636');
  ell(-56, hy + 4, 9, 14); fs(SKIN, 2.5); ell(56, hy + 4, 9, 14); fs(SKIN, 2.5); circ(0, hy, 58); fs('#1a1512'); X.restore();
}
def('bags:vault_stairs', c => {   // seven bags, 6 ft x 4 ft: each as long as a man is tall, as high as his chest (man s 0.6 = 155 tall -> bag 155 x 104)
  const n = ks_n(c), t = c.t, xs = [200, 345, 490, 635, 780, 925, 1070], BW = 155, BH = 104, MS = 0.6;
  const hb = n ? k3_ramp(c.t, c.w('luggage') - 0.2, 0.5) : 0, hx = lerp(200, 175, hb);
  ks_vaultWall(t, { x0: 300, smashed: 0.3, behind: () => {
    X.fillStyle = 'rgba(8,12,20,.45)'; X.fillRect(-200, -200, W + 400, 760); k3_stairsL(t);
    if (!n) { shadowAt(1195, 562, 60); ks_gang({ x: 1195, y: 562, s: MS, t: t + 1 }); }
    xs.forEach((x, i) => { if (n && i === 0) return; k3_bag(x, 562, BW, BH, t, { col: ['#4a5a6a', '#5a5048', '#3e4a5a', '#4a5a6a', '#5a5048', '#3e4a5a', '#4a5a6a'][i] }); });
    if (n) { k3_hugger(hx, 566, MS, t, hb, BW / MS, BH / MS);
      const su = k3_ramp(c.t, c.w('holiday') - 0.4, 0.3); if (su > 0) { X.save(); X.translate(560, 640); X.scale(easeOutBack(su), easeOutBack(su)); shadowAt(0, 0, 70); suitcase(0, 0, 0.4, '#b0603a'); X.restore(); } }
  } });
  xs.forEach((x, i) => tag(i === 0 && n ? hx : x, 408 - (i === 0 && n ? 40 : 0), String(i + 1), n ? 1 : (c.t - c.w('seven') - i * 0.12) / 0.3, 24));
  if (n) { const su = k3_ramp(c.t, c.w('holiday') - 0.2, 0.35); tag(560, 560, 'ONE FAMILY HOLIDAY', su, 20); }
}, { push: c => ks_n(c) ? [1.06, 1.1] : [1.02, 1.08], focus: [650, 480] });
def('bags:bag_cu', c => {
  const t = c.t; ks_vaultWall(t, { smashed: 0.6 }); X.fillStyle = 'rgba(0,0,0,.25)'; X.fillRect(-200, -200, W + 400, H + 400);
  k3_bag(640, 640, 1000, 360, t, { col: '#4a5a6a' });
  const ex = ease(k3_ramp(c.tc, 0.1, 0.45)), ey = ease(k3_ramp(c.t, c.w('four') - 0.15, 0.35));
  rr(110, 600, 60, 50, 8); fs('#f2c14e', 3); circ(140, 625, 12); fs('#333', 2);
  rr(170, 612, 1000 * ex, 22, 2); fs('#f6d860', 2.5); for (let i = 0; i < 1000 * ex / 40; i++) line(176 + i * 40, 612, 176 + i * 40, 624, 2);
  if (ey > 0) { rr(1150, 620 - 330 * ey, 22, 330 * ey, 2); fs('#f6d860', 2.5); }
  tag(660, 672, '6 FT', ks_u(c, 'six', 0.35), 30); tag(1060, 380, '4 FT', ks_u(c, 'four', 0.35), 30);
}, { push: [1, 1.04], focus: [640, 500] });
// ======================================================================================================================
// GONE
// ======================================================================================================================
function k3_latifFront(t, o = {}) { shadowAt(640, 592, 74); ks_latif(Object.assign({ x: 640, y: 592, s: 0.85, face: -1, t }, o)); }
def('gone:lobby_wide', c => {
  k3_lobby(c, { latif: null, mugs: [[735, 1], [775, 0]], front: () => k3_latifFront(c.t, { eyes: 'worry', face: (c.tc % 2.4) < 1.6 ? -1 : 1 }) });
}, { push: [1, 1.08], focus: [640, 420] });
def('gone:door_in', c => {
  const t = c.t, op = ease(k3_ramp(c.tc, 0.1, 0.45)), blue = 0.5 + 0.5 * Math.sin(t * 9);
  ks_doorIn(t, { open: op, traffic: 0, outside: () => { ks_policeCar(560, 640, 0.9, 1, t, 1); glow(560, 520, 300, 'rgba(80,140,255,A)', 0.4 * blue); } });
  glow(640, 300, 700, 'rgba(80,140,255,A)', 0.18 * blue);
  if (op > 0.6) { const k = k3_ramp(c.tc, 0.5, 1.1); for (let i = 0; i < 2; i++) { const x = lerp(470, 980, ease(k)) - i * 170; shadowAt(x, 712, 90); k3_police({ x, y: 712, s: 1.2, face: 1, walk: 1, t: t + i }); } }
}, { push: [1, 1.03], focus: [640, 400] });
def('gone:vault_wide', c => {
  const t = c.t; ks_vault(t, { smashed: 1, debris: 1, behind: () => { const P = ks_vaultAt(-60, 2.2); shadowAt(P.x, P.y, 60 * P.s); k3_police({ x: P.x, y: P.y, s: P.s, face: (c.tc % 2) < 1 ? 1 : -1, t, eyes: 'wide', mouth: 'o' }); } });
}, { push: [1, 1.08], focus: [640, 330] });
def('gone:latif_cu', c => {
  const t = c.t, nod = Math.abs(Math.sin(t * 9)) * 7;
  X.save(); ks_cam(600, 420, 1.9);
  k3_lobby(c, { latif: null, front: () => { k3_latifFront(t, { y: 592 + nod, face: 1, pose: 'point', eyes: 'wide', mouth: 'smile' });
    shadowAt(420, 600, 74); k3_police({ x: 420, y: 600, s: 0.85, face: 1, pose: 'write', t }); } });
  X.restore();
  bigText(1150, 300, 'VAULT →', 30, '#e3c26a', 'center', 'Anton');
}, { push: [1, 1.04], focus: [640, 360] });
// ======================================================================================================================
// EALING: the paper's own words, and two little film posters
// ======================================================================================================================
function k3_newsPage(t, hi) {   // an inside newspaper page (no masthead) with the paper's quote boxed
  X.save(); X.translate(640, 380); X.rotate(-0.02); ks_shadow(0, 0, 820, 600, 0.4); rr(-410, -300, 820, 600, 3); fs('#efeadb', 2.5);
  bigText(-390, -276, 'HOME NEWS', 16, '#555', 'left', 'Anton'); line(-390, -262, 390, -262, 2);
  ks_fit(0, -222, 'THE KNIGHTSBRIDGE CASE', 760, 52, '#111', 'Anton');
  for (const x0 of [-390, 10]) for (let i = 0; i < 14; i++) { const y = -170 + i * 30; if (y > -50 && y < 130) continue; line(x0, y, x0 + 380 - (i % 4 === 3 ? 90 : 0), y, 3, 'rgba(0,0,0,.25)'); }
  rr(-340, -40, 680, 160, 4); fs('#f7f2e4', 2.5);
  X.font = 'bold 34px Hand'; const l1 = "'...A CROSS BETWEEN AN EALING", l2 = "COMEDY AND A WESTERN'", w1 = X.measureText(l1).width, w2 = X.measureText(l2).width;
  if (hi > 0) { X.fillStyle = 'rgba(255,236,80,.7)'; X.fillRect(-w1 / 2, 0, w1 * clamp(hi * 2), 36); X.fillRect(-w2 / 2, 50, w2 * clamp(hi * 2 - 1), 36); }
  bigText(0, 18, l1, 34, '#222'); bigText(0, 68, l2, 34, '#222'); X.restore();
}
function k3_poster(kind, x, y, s, t, o = {}) {   // a little film poster: 'crook' (black and white) or 'cowboy' (dusty sepia); o.crookX, o.drop, o.twirl
  X.save(); X.translate(x, y); X.scale(s, s); ks_shadow(0, 0, 520, 700, 0.45);
  if (kind === 'crook') X.filter = 'grayscale(1) contrast(1.1)';
  rr(-260, -350, 520, 700, 6); fs(kind === 'crook' ? '#e8e8e8' : '#f0dcae', 3);
  X.save(); rr(-236, -326, 472, 500, 3); X.clip();
  if (kind === 'crook') {
    X.fillStyle = '#3a3a3a'; X.fillRect(-240, -330, 480, 510); for (let r = 0; r < 14; r++) for (let i = 0; i < 8; i++) { rr(-240 + i * 64 + (r % 2) * 32, -330 + r * 30, 60, 26, 2); fs('#4a4a4a', 1); }
    X.fillStyle = '#2a2a2a'; X.fillRect(-240, 120, 480, 60); streetLamp(-170, 130, t, 'rgba(255,240,200,A)', 330);
    const cx = o.crookX ?? -60, tip = Math.abs(Math.sin(cx / 30)) * 10; shadowAt(cx, 130, 60);
    person({ x: cx, y: 130 - tip, s: 0.8, face: 1, walk: o.crookWalk ? 1 : 0, t, col: '#6a6a6a', col2: '#eee', tie: '#222', hair: 'hat', hatCol: '#151515', tache: 1, hairCol: '#222', eyes: 'sly', mouth: 'smile', pose: o.drop ? 'stand' : 'carry', hold: o.drop ? null : (hx, hy2) => { rr(hx - 26, hy2 - 10, 52, 40, 8); fs('#8a8a8a', 2); } });
    if (o.drop) { const d = clamp(o.drop); rr(cx + 20, 130 - 40 + d * 0 - (1 - d) * 60, 52, 40, 8); fs('#8a8a8a', 2); for (let i = 0; i < 4; i++) { const k = clamp(d * 1.5 - i * 0.12); circ(cx + 50 + i * 26 * k, 126 - Math.abs(Math.sin(k * 6 + i)) * 30 * (1 - k), 8); fs('#d0d0d0', 2); } }
    const bx = o.copX ?? 120, hy = 130 - 200 * 0.85; shadowAt(bx, 130, 60); person({ x: bx, y: 130, s: 0.85, face: 1, t, col: '#1c2030', legCol: '#1c2030', hair: 'bald', mouth: '', eyes: 'dot', badge: '#ccc' });
    ell(bx, hy - 62, 42, 44); fs('#141824', 2.5); ell(bx, hy - 32, 54, 9); fs('#141824', 2); circ(bx, hy - 66, 8); fs('#cfcfcf', 1.5); circ(bx, hy - 106, 6); fs('#141824', 1.5);
  } else {
    const g = X.createLinearGradient(0, -330, 0, 120); g.addColorStop(0, '#e89a4a'); g.addColorStop(1, '#f2d6a0'); X.fillStyle = g; X.fillRect(-240, -330, 480, 510);
    circ(110, -150, 90); fs('#ffd27a', 0); glow(110, -150, 240, 'rgba(255,220,140,A)', 0.4);
    X.fillStyle = '#c88a4a'; X.fillRect(-240, 100, 480, 80); poly([[-240, 100], [-140, 30], [-60, 100]]); fs('#a86a3a', 2); poly([[60, 100], [180, 10], [260, 100]]); fs('#a86a3a', 2);
    rr(-200, 0, 24, 110, 10); fs('#5a7a3a', 2.5); rr(-226, 30, 18, 40, 8); fs('#5a7a3a', 2); rr(-168, 20, 18, 46, 8); fs('#5a7a3a', 2);
    for (let i = 0; i < 18; i++) { circ(-240 + ((i * 53 + t * 40) % 480), 60 + (i * 37) % 110, 2 + (i % 3)); fs('rgba(255,235,200,.45)', 0); }
    const p = { x: 0, y: 160, s: 0.95, face: 1, t, col: '#8a5a32', col2: '#e8d6b0', legCol: '#3a4a6a', hair: 'short', hairCol: '#5a3a22', eyes: 'sly', mouth: 'smile', pose: o.twirl !== undefined ? 'point' : 'stand' };
    shadowAt(0, 160, 80); person(p); const hy = 160 - 200 * 0.95;
    rr(-40, hy - 104, 80, 58, 16); fs('#6a4a2a', 3); ell(0, hy - 50, 100, 14); fs('#6a4a2a', 3);
    if (o.twirl !== undefined) { const [hx, hy2] = k3_hand(p); X.save(); X.translate(hx, hy2); X.rotate(o.twirl); k3_pistol(0, 0, 1.3, 1); X.restore(); }
    else k3_pistol(34, 160 - 76 * 0.95, 1.1, 1);
  }
  X.restore();
  const title = kind === 'crook' ? 'THE GENTLE CROOKS' : 'GUNS AT NOON', sub = kind === 'crook' ? 'A COMEDY' : 'A WESTERN';
  ks_fit(0, 236, title, 460, 54, kind === 'crook' ? '#111' : '#7a2a10', 'Anton'); bigText(0, 296, sub, 26, '#444');
  X.save(); X.translate(200, -296); X.rotate(Math.sin(t * 14) * 0.3 * (o.wob || 0)); circ(0, 0, 28); fs(kind === 'crook' ? '#fff' : '#ffe2a0', 2.5); bigText(0, 2, '♪', 34, INK); X.restore();
  X.filter = 'none'; X.restore();
}
def('ealing:desk_top', c => {
  const t = c.t; ks_desk(t);
  k3_newsPage(t, k3_ramp(c.t, c.w('cross') - 0.1, 1.2));
  const turn = k3_ramp(c.tc, 0, 0.6); if (turn < 1) { const k = Math.cos(Math.PI * ease(turn)); X.save(); X.translate(640 - 410, 380); X.scale(k, 1); rr(0, -300, 820, 600, 3); fs(k > 0 ? '#e9e3d2' : '#ddd6c2', 2.5); for (let i = 0; i < 16; i++) line(30, -260 + i * 34, 780, -260 + i * 34, 3, 'rgba(0,0,0,.18)'); X.restore(); }
  const pu = (c.t - c.w('between')) / 0.4;
  if (pu > 0) { for (const [kind, x, r] of [['crook', 170, -0.12], ['cowboy', 1110, 0.12]]) { X.save(); X.translate(x, 330); X.rotate(r); X.scale(easeOutBack(clamp(pu)), easeOutBack(clamp(pu))); k3_poster(kind, 0, 0, 0.36, t); X.restore(); } }
}, { push: [1, 1.08], focus: [640, 380] });
def('ealing:poster_cu', c => {
  const n = ks_n(c), t = c.t; ks_desk(t); X.fillStyle = 'rgba(0,0,0,.2)'; X.fillRect(-200, -200, W + 400, H + 400);
  if (n === 0) k3_poster('crook', 640, 370, 0.98, t, { wob: k3_ramp(c.tc, 0.05, 0.1) * (1 - k3_ramp(c.tc, 0.6, 0.15)), crookX: -90 + c.tc * 20, crookWalk: 1 });
  if (n === 1) k3_poster('cowboy', 640, 370, 0.98, t, { wob: k3_ramp(c.tc, 0.1, 0.1) * (1 - k3_ramp(c.tc, 0.8, 0.2)) });
  if (n === 2) { const k = c.u, drop = k3_ramp(c.t, c.w('bungling') - 0.1, 0.6); k3_poster('crook', 640, 370, 0.98, t, { crookX: lerp(-200, 200, ease(Math.min(k, 0.8) / 0.8)), crookWalk: k < 0.8, drop, copX: 120 }); }
  if (n === 3) k3_poster('cowboy', 640, 370, 0.98, t, { twirl: t * 14 });
}, { push: [1, 1.05], focus: [640, 330] });
