// SETS READY
// k0_sets: the SHARED SETS of the Knightsbridge sketch (prefix ks_). One look per place: every artist draws on these, never edits them.
// Every set takes (t, o) or (c, o), draws a full 1280x720 front-on stage, and most take callbacks:
//   o.behind() = drawn behind the furniture/desk/traffic, o.front() = drawn last (foreground). Feet on the floor lines given below.
// ---------- timing + camera ----------
//   ks_i(c) index of this cut inside its shot; ks_n(c) how many earlier cuts of this same angle in this shot; ks_has(c, 'text') desc contains
//   ks_u(c, word, d=0.35) 0..1+ ramp from a narration word; ks_cu(c, d, off) ramp from the cut start
//   ks_cam(cx, cy, z) centre the camera on (cx,cy) at zoom z (inside X.save/restore); ks_screen(fn) draw in screen space; ks_tag(...) screen-space tag
//   ks_bub(c, from, x, y, items, o) = bubbleAt; ks_fit(x,y,text,maxW,size,col,font)
// ---------- cast (KS_CAST; same look in every shot) ----------
//   ks_viccei(o) [o.shades, o.keys = Ferrari key ring in the hand]; ks_latif(o) (tie askew, shirt sleeves); ks_guard(o); ks_fakeGuard(o) (cap low);
//   ks_attendant(o); ks_det(o); ks_holder(o, i) (box holders, i picks a look); ks_back(o) a figure seen from BEHIND {x,y,s,col,hairCol,tool:'hammer'|'bar'|'bag'|null, swing 0..1, walk, t};
//   ks_gang(o) = ks_back in dark clothes; ks_swing(t, ph) -> hammer swing 0..1 (sharp strike at 1); ks_keyring(x,y,s,t)
// ---------- sets ----------
//   ks_street(t, o)   STREET FRONT (camera on the Harrods side): the centre's frontage, door centre x 584..696, centre pavement feet y=560;
//                     o.notice (0..1 taped notice), o.sign (0..1 the shop sign fixed up; default 1), o.ad (advert in the left window), o.ladder (0..1 fitter),
//                     o.queue (n worried box holders by the door), o.shoppers (n walkers), o.couple, o.traffic (0 none, 1 default), o.pigeons, o.pave(), o.front()
//                     o.view:'across' -> HARRODS across the road (shoppers' backs, far pavement feet y=470), the centre's door at screen left, near pavement feet y=700
//   ks_traffic(t, o)  taxis + a red bus (used by ks_street); ks_taxi(x,y,s,f,t); ks_pigeon(x,y,s,t,seed)
//   ks_lobby(t, o)    LOBBY: street door LEFT x 40..220, guard desk centre (top y=405, sit seat y~470 behind it), CCTV static, clock, back-room door x 860..960,
//                     stairs down to the vault RIGHT x 1030..1230, carpet feet y=560. o.door 0..1 open, o.backDoor 0..1, o.static (default 1), o.clock [h,m], o.dark
//   ks_doorIn(t, o)   the front door seen from inside, full frame: o.open 0..1, o.notice (back of the paper), o.lockGlow; ks_lock(x,y,s,o) the intact lock
//   ks_vault(t, o)    VAULT aisle in perspective: walls of small numbered steel doors. o.smashed 0..1, o.lit 0..1 (rented doors light up), o.dark 0..1, o.high (high angle),
//                     o.debris. Place people with ks_vaultAt(xw, z, o) -> {x, y, s} (xw -300..300 across the aisle, z 1.2..2.8 depth)
//   ks_vaultWall(t,o) front-on box wall, floor y=560 (o.smashed, o.lit, o.booth = draw ks_booth beside); ks_booth(x, y, o) curtain booth (o.curtain 0..1 closed, o.twitch)
//   ks_boxCU(t, o)    one box door close-up: o.num, o.keys [k1,k2] (0/1), o.turn [a1,a2], o.buckle 0..1, o.open 0..1, o.print 0..1, o.cobweb, o.dark, o.hammer (0..1 swing)
//   ks_office(t, o)   LATIF'S OFFICE: desk top y=500 x 330..950 (Latif seat y=528 at x=640; bills 410, in-tray 520, calculator 735, phone 880); o.latif (person overrides; null hides him), o.bills 0..1, o.tape px, o.intray n, o.cal ['MAR','1987'], o.kettle
//   ks_desk(t, lamp)  top-down green desk; props: ks_ledger, ks_tagProp, ks_paperHouse, ks_news, ks_wire, ks_notice, ks_bill, ks_passport, ks_printCard,
//                     ks_file, ks_calc, ks_hand, ks_pencil, ks_shadow, ks_shopModel, ks_vaultIcon
//   ks_squad(c, o)    Flying Squad office (o.board, o.cal, o.behind, o.front); ks_board(c, o) photo board close-up; ks_ph(x,y,kind,label,rot,s,o) a pinned photo
//   ks_bailey(c, o)   Old Bailey wide (judge high centre, dock RIGHT, jury LEFT); ks_dock(c, ids, o); ks_judge(c, o); ks_witBox(c, o); ks_jury(c, o); ks_def(id, o)
//   ks_commons(t, o)  Hansard page on the desk with a highlighter (o.hi 0..1, o.year, o.line = the highlighted line's words, sourced only)
//   ks_mapEU(t, o)    Europe map (London left, Italy right) -> returns place(name) -> [x,y]; ks_mapLondon(t, o) -> place(name)
//   ks_ascoli(t, o)   Italian hill-town square, floor y=600; ks_road(t, o) wet north-London street at night, floor y=620 (o.blue police light, o.police x);
//   ks_hotel(t, o)    white stucco hotel in Bayswater, pavement feet y=600 (o.doorman default on)
// ======================================================================================================================
// every frame starts with an empty UI-rect list (tags, counters, stamps and bubbles register into it); CUR_T for fear faces
{ const d0 = draw; draw = function (t) { uiReset(); window.CUR_T = t; return d0(t); }; window.draw = draw; }
// ---------- timing + camera ----------
const ks_CUTS = {};
function ks_i(c) { const k = c.shot; if (!ks_CUTS[k]) ks_CUTS[k] = CUTS.cuts.filter(x => x.shot === k).map(x => x.t); const a = ks_CUTS[k]; let i = 0; while (i + 1 < a.length && a[i + 1] <= c.start + 1e-3) i++; return i; }
function ks_n(c) { return CUTS.cuts.filter(x => x.shot === c.shot && x.angle === c.angle && x.t < c.start - 0.01).length; }
const ks_has = (c, s) => c.desc.toLowerCase().includes(s.toLowerCase());
const ks_u = (c, word, d = 0.35, from) => c.since(word, from) / d;
const ks_cu = (c, d = 0.35, off = 0) => (c.tc - off) / d;
function ks_cam(cx, cy, z) { X.translate(640, 360); X.scale(z, z); X.translate(-cx, -cy); }
function ks_screen(f) { X.save(); X.setTransform(R, 0, 0, R, 0, 0); f(); X.restore(); }
function ks_tag(x, y, text, u, size = 28, bg) { ks_screen(() => tag(x, y, text, u, size, bg)); }
function ks_bub(c, from, x, y, items, o = {}) { bubbleAt(c, from, x, y, items, o); }
function ks_fit(x, y, text, maxW, size, col, font = 'Hand') { X.font = `bold ${size}px ${font}`; const w = X.measureText(text).width; bigText(x, y, text, w > maxW ? size * maxW / w : size, col, 'center', font); }
function ks_shadow(x, y, w, h, a = 0.3) { X.save(); X.fillStyle = `rgba(0,0,0,${a})`; rr(x - w / 2 + 10, y - h / 2 + 12, w, h, 10); X.fill(); X.restore(); }
const KS_TYPE = '"Courier New", monospace';
// ======================================================================================================================
// CAST
// ======================================================================================================================
const KS_CAST = {
  viccei: { col: '#d8ccae', col2: '#f6f2e6', tie: '#1f2a44', hair: 'side', hairCol: '#121212', skin: '#e2b088', legCol: '#cfc3a4', shoe: '#5a3a22' },
  latif: { col: '#f3f1ea', tie: '#8a2a2a', hair: 'short', hairCol: '#17110d', skin: '#c48a5e', legCol: '#2a2e3a', shoe: '#1e1e1e' },
  guard: { col: '#2c3550', col2: '#cfdbe8', tie: '#111', hair: 'cap', badge: '#d8c070', legCol: '#232a3e', shoe: '#111' },
  attendant: { col: '#5a4636', col2: '#f4f1ea', tie: '#2b3a5a', hair: 'side', hairCol: '#5a4030', glasses: 1, legCol: '#2e2a26' },
  det: { col: '#a88f62', col2: '#e8e2d3', tie: '#7a2a2a', hair: 'short', hairCol: '#3a2a20' },
  gang: { col: '#23262e', hairCol: '#1a1512', legCol: '#1c1e24' },
  holders: [
    { col: '#6a3a3a', col2: '#f4f1ea', tie: '#2a2a2a', hair: 'grey', glasses: 1 },
    { col: '#3a5a6a', hair: 'bob', hairCol: '#8a5a2a', col2: null },
    { col: '#4a4f5a', col2: '#e8e2d3', tie: '#5a2a5a', hair: 'bald', tache: 1 },
    { col: '#7a6a4a', hair: 'long', hairCol: '#2a1a10' },
    { col: '#2f4a3a', col2: '#e8e2d3', tie: '#7a5a1a', hair: 'side', hairCol: '#3b2a20' },
    { col: '#8a4a5a', hair: 'curly', hairCol: '#1a1a1a' },
  ],
};
function ks_keyring(x, y, s = 1, t = 0) {   // Ferrari-style key ring: a ring, a key, a yellow shield fob with a black prancing horse shape
  X.save(); X.translate(x, y); X.rotate(Math.sin(t * 3) * 0.25); X.scale(s, s);
  circ(0, 0, 9); X.lineWidth = 3; X.strokeStyle = '#c9c9c9'; X.stroke(); rr(-3, 6, 6, 26, 2); fs('#c9c9c9', 2); rr(-6, 24, 4, 6, 1); fs('#c9c9c9', 1.5);
  X.save(); X.translate(12, 18); X.beginPath(); X.moveTo(-10, -12); X.lineTo(10, -12); X.lineTo(10, 4); X.quadraticCurveTo(0, 16, -10, 4); X.closePath(); fs('#f2d02e', 2);
  X.beginPath(); X.moveTo(-4, 6); X.lineTo(-2, -2); X.lineTo(-5, -7); X.lineTo(0, -6); X.lineTo(4, -9); X.lineTo(3, -2); X.lineTo(5, 6); X.lineWidth = 2.2; X.strokeStyle = '#111'; X.stroke();
  rr(-10, -15, 20, 4, 1); fs('#2f8a4a', 0); X.restore(); X.restore();
}
function ks_viccei(o = {}) {
  const p = Object.assign({}, KS_CAST.viccei, o);
  if (o.keys) p.hold = (hx, hy) => ks_keyring(hx, hy + 6, 1.1, (o.t || 0) * (o.keys === 'spin' ? 3 : 1));
  person(p);
}
function ks_latif(o = {}) {   // shirt sleeves, tie askew: the tie is drawn tilted after the body
  const p = Object.assign({}, KS_CAST.latif, o, { tie: null }); person(p);
  const s = p.s || 1, f = p.face ?? 1, hip = p.pose === 'sit' ? -6 : -70, by = hip - 84 + 6;
  X.save(); X.translate(p.x + 3 * s * f, p.y + (by + 6) * s); X.rotate(0.28 * f); X.scale(s, s);
  X.beginPath(); X.moveTo(-5, 0); X.lineTo(5, 0); X.lineTo(7, 34); X.lineTo(0, 42); X.lineTo(-7, 34); X.closePath(); fs(KS_CAST.latif.tie, 2); rr(-7, -4, 14, 9, 3); fs(KS_CAST.latif.tie, 2);
  X.restore();
}
function ks_guard(o = {}) { person(Object.assign({}, KS_CAST.guard, o)); }
function ks_fakeGuard(o = {}) {   // the same uniform, but the cap pulled low over the eyes
  const p = Object.assign({}, KS_CAST.guard, { eyes: 'down' }, o); person(p);
  const s = p.s || 1, hip = p.pose === 'sit' ? -6 : -70, by = hip - 84 + 6, hy = by - 52;
  X.save(); X.translate(p.x, p.y + hy * s); X.scale(s, s);
  X.fillStyle = 'rgba(10,12,20,.55)'; X.fillRect(-56, -16, 112, 22);
  rr(-70, -24, 140, 12, 5); fs('#111', 2.5); X.restore();
}
function ks_attendant(o = {}) { person(Object.assign({}, KS_CAST.attendant, o)); }
function ks_det(o = {}) { person(Object.assign({}, KS_CAST.det, o)); }
function ks_holder(o = {}, i = 0) { person(Object.assign({}, KS_CAST.holders[((i % 6) + 6) % 6], o)); }
function ks_swing(t, ph = 0, P = 1.1) {   // a sledgehammer cycle: slow lift (0 -> raised) then a sharp strike (1 = hit)
  const p = ((t + ph) % P + P) % P / P; return p < 0.72 ? 1 - ease(p / 0.72) : Math.pow((p - 0.72) / 0.28, 2);
}
function ks_hammer(x, y, ang, s = 1, kind = 'hammer') {   // a tool drawn from the grip at (x,y) pointing along ang
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  if (kind === 'bar') { line(0, 0, 110, 0, 7, '#8a2a20'); line(110, 0, 124, -14, 7, '#8a2a20'); X.restore(); return; }
  rr(-6, -5, 130, 10, 4); fs('#a07a4a', 2.5); rr(112, -20, 30, 40, 4); fs('#5d636c', 2.5); X.restore();
}
function ks_back(o) {   // a figure seen from behind: no face; tool held up and swung at whatever is in front of him
  const s = o.s || 1, t = o.t || 0, col = o.col || '#23262e', hc = o.hairCol || '#1a1512', skin = o.skin || SKIN;
  X.save(); X.translate(o.x, o.y); X.scale(s, s);
  const m = motionOf(Object.assign({ x: o.x, s, t, walk: o.walk }, o)), hip = -70 + m.bob, hx = m.shift;
  legsOf(m, hip, 1, o.legCol || '#1c1e24', '#2a2a2a', hx);
  X.save(); X.translate(hx, 0);
  const by = hip - 84 + 6 - m.breathe, sh = by + 12, sw = o.swing ?? 0, hy = by - 52;
  const tool = o.tool, side = o.side || 1;
  let gx = 0, gy = sh + 60, ang = Math.PI / 2;
  if (tool === 'hammer' || tool === 'bar') { const a = lerp(-2.9, -0.2, sw); gx = side * lerp(30, 18, sw); gy = lerp(hy - 60, sh + 30, sw); ang = side > 0 ? a : Math.PI - a; }
  const behindBody = (tool === 'hammer' || tool === 'bar') && sw > 0.55;
  if (behindBody) ks_hammer(gx, gy, ang, 1, tool);
  rr(-31, by, 62, 84 + m.breathe, 22); fs(col);
  line(-6, by + 14, -2, by + 80, 2, 'rgba(0,0,0,.25)');
  if (tool === 'hammer' || tool === 'bar') { line(-24, sh, gx - side * 6, gy + 4, 5); line(24, sh, gx + side * 6, gy - 4, 5); mitten(gx - side * 6, gy + 4, '#5b4636'); mitten(gx + side * 6, gy - 4, '#5b4636'); }
  else if (tool === 'bag') { line(-26, sh + 4, -34 + m.swing(-1), sh + 60); line(26, sh + 4, 40, sh + 56); mitten(-34 + m.swing(-1), sh + 60, '#5b4636'); rr(18, sh + 54, 54, 46, 8); fs('#3a3a40', 2.5); mitten(40, sh + 56, '#5b4636'); }
  else { line(-26, sh + 4, -34 + m.swing(-1), sh + 60, 5); line(26, sh + 4, 34 + m.swing(1), sh + 60, 5); mitten(-34 + m.swing(-1), sh + 60, o.glove === false ? skin : '#5b4636'); mitten(34 + m.swing(1), sh + 60, o.glove === false ? skin : '#5b4636'); }
  ell(-56, hy + 4, 9, 14); fs(skin, 2.5); ell(56, hy + 4, 9, 14); fs(skin, 2.5);
  circ(0, hy, 58); fs(hc); X.beginPath(); X.arc(0, hy, 58, 0.15 * Math.PI, 0.85 * Math.PI); X.lineWidth = 2; X.strokeStyle = 'rgba(255,255,255,.08)'; X.stroke();
  if (o.cap) { X.beginPath(); X.moveTo(-62, hy - 20); X.lineTo(62, hy - 20); X.lineTo(48, hy - 76); X.lineTo(-48, hy - 76); X.closePath(); fs('#1c2540'); rr(-64, hy - 28, 128, 12, 5); fs('#111'); }
  if (!behindBody && (tool === 'hammer' || tool === 'bar')) ks_hammer(gx, gy, ang, 1, tool);
  X.restore(); X.restore();
}
function ks_gang(o) { ks_back(Object.assign({}, KS_CAST.gang, o)); }
function ks_pigeon(x, y, s = 1, t = 0, seed = 0) {
  X.save(); X.translate(x, y); X.scale(s, s); const peck = Math.max(0, Math.sin(t * 3 + seed * 2)) ** 8, hop = Math.max(0, Math.sin(t * 1.3 + seed)) ** 20 * 6;
  X.translate(0, -hop); ell(0, -14, 20, 12); fs('#8d929c', 2.5); poly([[-16, -18], [-34, -12], [-18, -8]]); fs('#6e737d', 2);
  X.save(); X.translate(14, -24); X.rotate(peck * 1.2); circ(4, -4, 8); fs('#7d838d', 2.5); poly([[11, -5], [17, -3], [11, -1]]); fs('#d8a040', 1); circ(6, -6, 1.6); fs(INK, 0); X.restore();
  line(-2, -3, -4, 2, 2, '#d0705a'); line(4, -3, 4, 2, 2, '#d0705a'); X.restore();
}
// ======================================================================================================================
// STREET
// ======================================================================================================================
function ks_taxi(x, y, s = 1, f = 1, t = 0) {   // a black London cab, front at +x
  X.save(); X.translate(x, y); X.scale(s * f, s);
  rr(-110, -74, 220, 50, 16); fs('#17181d'); X.beginPath(); X.moveTo(-80, -74); X.lineTo(-70, -124); X.lineTo(48, -124); X.lineTo(70, -74); X.closePath(); fs('#17181d');
  poly([[-62, -116], [-10, -116], [-10, -80], [-68, -80]]); fs('#8fa6b8', 2); poly([[0, -116], [42, -116], [58, -80], [0, -80]]); fs('#8fa6b8', 2);
  rr(-16, -136, 34, 12, 3); fs('#f2b632', 2); bigText(1, -130, 'TAXI', 9, '#3a2a10'); rr(96, -62, 16, 10, 3); fs('#f4e8b0', 2); rr(-112, -60, 10, 10, 2); fs('#c0392b', 1.5);
  wheel(-68, -24, 20, t * 9 * f); wheel(68, -24, 20, t * 9 * f); X.restore();
}
function ks_traffic(t, o = {}) {   // far lane y=640 drives left->right, near lane y=700 right->left (UK: keep left)
  if (o.traffic === 0) return; const T = t + (o.trafficT || 0);
  const lanes = o.lanes || [{ y: 640, f: 1, s: 0.5, sp: 300, cars: [['taxi', 0], ['car', 1100, '#5a6a7a'], ['bus', 2300], ['taxi', 3300]] },
                            { y: 702, f: -1, s: 0.58, sp: 340, cars: [['taxi', 600], ['car', 1900, '#8a2a2a'], ['taxi', 3000], ['bus', 4300]] }];
  const span = 5200;
  for (const L of lanes) for (const [k, off, col] of L.cars) {
    const p = ((T * L.sp + off) % span + span) % span - 400, x = L.f > 0 ? p : W - p;
    if (x < -350 || x > W + 350) continue;
    shadowAt(x, L.y + 2, (k === 'bus' ? 420 : 230) * L.s, 0.3);
    if (k === 'taxi') ks_taxi(x, L.y, L.s, L.f, T); else if (k === 'bus') bus(x, L.y + 6 * L.s, L.s * 0.95, L.f, '#c0392b'); else car(x, L.y, L.s * 1.2, L.f, col);
  }
}
function ks_glass(x, y, w, h, t, o = {}) {   // shop glass with Harrods' warm windows reflected in it
  X.save(); rr(x, y, w, h, 2); X.clip();
  const g = X.createLinearGradient(x, y, x, y + h); g.addColorStop(0, o.inside || '#2a4555'); g.addColorStop(1, '#1a2c38'); X.fillStyle = g; X.fillRect(x, y, w, h);
  if (o.fill) o.fill();
  X.globalAlpha = 0.32; X.fillStyle = '#b5603c'; X.fillRect(x, y + h * 0.05, w, h * 0.45);
  for (let i = 0; i < Math.ceil(w / 46) + 1; i++) { const wx = x + 8 + i * 46 - ((t * 4) % 46); rr(wx, y + h * 0.1, 26, h * 0.14, 8); fs('#ffd98a', 0); rr(wx, y + h * 0.3, 26, h * 0.14, 8); fs('#ffd98a', 0); }
  X.fillStyle = '#1f4d36'; X.fillRect(x, y + h * 0.5, w, h * 0.05); X.globalAlpha = 1;
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,255,.10)';
  X.beginPath(); X.moveTo(x + w * 0.15, y); X.lineTo(x + w * 0.35, y); X.lineTo(x + w * 0.05, y + h); X.lineTo(x - w * 0.15, y + h); X.closePath(); X.fill();
  X.beginPath(); X.moveTo(x + w * 0.55, y); X.lineTo(x + w * 0.62, y); X.lineTo(x + w * 0.32, y + h); X.lineTo(x + w * 0.25, y + h); X.closePath(); X.fill(); X.restore();
  X.restore(); rr(x, y, w, h, 2); fs(null, 3);
}
function ks_notice(x, y, s = 1, rot = 0, o = {}) {   // THE typed notice. o.type 0..1 types it on; o.hi 0..1 highlights IMPROVEMENTS... ; o.back = seen from behind
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  if (o.shadow !== false) ks_shadow(0, 0, 300, 400, 0.25);
  rr(-150, -200, 300, 400, 3); fs(o.back ? '#e6dfcc' : '#fbf8ee', 2.5);
  for (const [tx, ty, tr] of [[-130, -196, -0.5], [130, -196, 0.5], [-130, 196, 0.5], [130, 196, -0.5]]) { X.save(); X.translate(tx, ty); X.rotate(tr); X.fillStyle = 'rgba(230,220,180,.75)'; X.fillRect(-26, -9, 52, 18); X.restore(); }
  const L = ['NOTICE', '', 'CLOSED FOR', 'IMPROVEMENTS', 'TO OUR SECURITY', 'SYSTEM', '', 'THE MANAGEMENT'];
  const n = L.join('').length; let left = Math.floor(n * (o.type ?? 1));
  X.save(); if (o.back) { X.scale(-1, 1); X.globalAlpha = 0.22; }
  L.forEach((l, i) => { const k = Math.max(0, Math.min(l.length, left)); left -= l.length; const yy = -150 + i * 40;
    if (o.hi && i >= 3 && i <= 5 && !o.back) { X.fillStyle = 'rgba(255,236,80,.6)'; X.fillRect(-128, yy - 16, 256 * clamp(o.hi * 3 - (i - 3)), 32); }
    bigText(0, yy, l.slice(0, k), i === 0 ? 34 : l === 'THE MANAGEMENT' ? 18 : 25, '#1d1d22', 'center', KS_TYPE); });
  X.restore(); X.restore();
}
function ks_lamppost(x, y, t, s = 1) {   // a black Victorian lamp post (daytime: unlit)
  X.save(); X.translate(x, y); X.scale(s, s); rr(-16, -40, 32, 40, 4); fs('#1d2026', 2.5); rr(-8, -560, 16, 524, 4); fs('#1d2026', 2.5);
  for (const yy of [-300, -470]) { rr(-12, yy, 24, 16, 4); fs('#2a2e36', 2); }
  rr(-26, -610, 52, 56, 6); fs('#e8e2c8', 3); poly([[-34, -612], [34, -612], [0, -640]]); fs('#1d2026', 2.5); line(-34, -556, 34, -556, 5, '#1d2026'); X.restore();
}
function ks_sunWash(a = 0.18) { glow(1100, 60, 900, 'rgba(255,224,160,A)', a); }
function ks_frontage(t, o) {   // the centre's own shopfront x 300..980, y 262..545
  rr(300, 262, 680, 283, 2); fs('#1f3a48', 3);
  rr(312, 270, 656, 50, 4); fs('#14262f', 2);
  const sg = o.sign ?? 1;
  if (sg > 0) { const u = ease(sg); X.save(); X.translate(640, 295 + (1 - u) * 26); X.rotate((1 - u) * -0.04); rr(-318, -22, 636, 44, 4); fs('#14262f', 2.5); rr(-312, -17, 624, 34, 3); fs(null, 1.5);
    ks_fit(0, 2, 'KNIGHTSBRIDGE SAFE DEPOSIT CENTRE', 590, 26, '#e3c26a', 'Anton'); X.restore(); }
  else { for (const k of [-1, 1]) { circ(640 + k * 280, 295, 4); fs('#888', 1.5); } }
  ks_glass(330, 334, 230, 166, t, { fill: o.ad ? () => ks_ad(445, 418, 0.42, t) : null });
  ks_glass(720, 334, 230, 166, t, { fill: () => { for (let i = 0; i < 3; i++) { rr(760 + i * 60, 440, 40, 58, 3); fs('#55606c', 2); circ(780 + i * 60, 470, 4); fs('#c9a24a', 1.5); } } });
  for (const xx of [330, 720]) { rr(xx - 6, 500, 242, 44, 2); fs('#18303c', 2.5); }
  rr(578, 324, 124, 222, 3); fs('#c9a24a', 3);
  const op = o.doorOpen || 0;
  ks_glass(586, 332, 108, 212, t, { inside: '#101c24', fill: () => { if (o.notice) X.globalAlpha = 1; } });
  if (o.notice) { const u = typeof o.notice === 'number' ? o.notice : 1; X.save(); X.globalAlpha = clamp(u * 3); ks_notice(640, 392, 0.2 * (0.9 + 0.1 * ease(u)), -0.02, { shadow: false }); X.restore(); }
  if (op > 0) { X.save(); rr(586, 332, 108 * op, 212, 2); X.fillStyle = '#0c141a'; X.fill(); X.restore(); }
  rr(674, 420, 10, 46, 4); fs('#c9a24a', 2);
  rr(986, 300, 30, 30, 4); fs('#d9d2bd', 2); bigText(1001, 315, '1', 16, '#333');
}
function ks_ad(x, y, s, t) {   // the glossy advert: a round vault door + MOST SECURE BUILDING IN THE WORLD
  X.save(); X.translate(x, y); X.scale(s, s); rr(-210, -170, 420, 340, 8); fs('#0f1622', 4);
  const g = X.createLinearGradient(0, -170, 0, 170); g.addColorStop(0, '#26364e'); g.addColorStop(1, '#0f1622'); X.fillStyle = g; rr(-200, -160, 400, 320, 6); X.fill();
  circ(0, -40, 92); fs('#9aa0aa', 4); circ(0, -40, 66); fs('#b9bec6', 3); X.save(); X.translate(0, -40); X.rotate(t * 0.3);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; line(0, 0, Math.cos(a) * 44, Math.sin(a) * 44, 7); circ(Math.cos(a) * 44, Math.sin(a) * 44, 8); fs('#c9a24a', 2); } X.restore(); circ(0, -40, 14); fs('#c9a24a', 2.5);
  glow(-40, -90, 80, 'rgba(255,255,255,A)', 0.3);
  ks_fit(0, 82, 'THE MOST SECURE', 380, 40, '#e3c26a', 'Anton'); ks_fit(0, 126, 'BUILDING IN THE WORLD', 380, 40, '#e3c26a', 'Anton'); X.restore();
}
function ks_street(t, o = {}) {
  if (o.view === 'across') return ks_streetAcross(t, o);
  X.fillStyle = '#a8644c'; X.fillRect(-200, -200, W + 400, 460);
  for (let r = 0; r < 24; r++) line(-200, -190 + r * 18, W + 200, -190 + r * 18, 1, 'rgba(60,20,10,.18)');
  for (let i = 0; i < 8; i++) { const x = -40 + i * 175; rr(x + 40, 26, 90, 162, 3); fs('#ece6d6', 3); rr(x + 50, 36, 70, 142, 2); fs('#6f8a9a', 2); line(x + 50, 107, x + 120, 107, 4, '#ece6d6'); line(x + 85, 36, x + 85, 178, 3, '#ece6d6');
    X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x + 52, 38, 18, 66); X.restore(); rr(x + 34, 188, 102, 10, 2); fs('#ece6d6', 2); }
  rr(-200, 216, W + 400, 44, 0); fs('#ebe1ca', 3); for (let i = 0; i < 70; i++) { rr(-200 + i * 22, 250, 12, 8, 1); fs('#d8ccb0', 1); }
  X.fillStyle = '#e4d8bd'; X.fillRect(-200, 260, W + 400, 285);
  // left neighbour: a boutique, closed on Sunday (striped awning rolled up, grille down)
  rr(-30, 262, 300, 283, 2); fs('#5a2f3a', 3); rr(-20, 270, 280, 40, 3); fs('#3e1f28', 2); bigText(120, 290, 'MAISON', 22, '#e8d8b0', 'center', 'Anton');
  rr(0, 330, 240, 170, 2); fs('#2a2228', 2.5); for (let i = 0; i < 12; i++) line(0, 336 + i * 14, 240, 336 + i * 14, 2, 'rgba(160,160,170,.4)');
  // right neighbour: a gallery, blind down
  rr(1010, 262, 320, 283, 2); fs('#2f4a3a', 3); rr(1020, 270, 300, 40, 3); fs('#22382c', 2); bigText(1150, 290, 'GALLERY', 22, '#e8d8b0', 'center', 'Anton');
  rr(1040, 330, 220, 170, 2); fs('#d9cfae', 2.5); for (let i = 0; i < 9; i++) line(1040, 344 + i * 18, 1260, 344 + i * 18, 1.5, 'rgba(0,0,0,.15)');
  ks_frontage(t, o);
  // area railings in front of the boutique
  for (let i = 0; i < 14; i++) { line(4 + i * 20, 548, 4 + i * 20, 476, 3, '#1d2026'); poly([[i * 20, 478], [4 + i * 20, 468], [8 + i * 20, 478]]); fs('#1d2026', 0); } line(0, 486, 276, 486, 4, '#1d2026');
  // pavement on the centre's side
  X.fillStyle = '#c9c1ae'; X.fillRect(-200, 545, W + 400, 60); for (let i = 0; i < 22; i++) line(i * 70 - 30, 545, i * 70 - 46, 605, 1.5, 'rgba(0,0,0,.12)');
  rr(-200, 603, W + 400, 8, 0); fs('#9a9384', 2);
  X.fillStyle = '#4a4d55'; X.fillRect(-200, 611, W + 400, 109); for (let i = 0; i < 12; i++) rr(i * 140 - 40, 668, 70, 6, 2), fs('#e8e2c8', 0);
  if (o.pigeons !== false) { ks_pigeon(250, 590, 0.6, t, 1); ks_pigeon(300, 596, 0.55, t, 3); }
  if (o.ladder) ks_ladderFitter(t, o.ladder);
  if (o.queue) for (let i = 0; i < o.queue; i++) { const x = 760 + i * 70; shadowAt(x, 562, 60); ks_holder({ x, y: 562, s: 0.56, face: -1, t: t + i * 1.7, eyes: i % 2 ? 'worry' : 'wide', mouth: i % 3 === 0 ? 'frown' : '', seed: i }, i); }
  if (o.couple) ks_couple(t, o.couple);
  if (o.shoppers) ks_shoppers(t, o.shoppers, 562, 0.56);
  if (o.pave) o.pave();
  ks_traffic(t, o);
  X.fillStyle = '#b9b2a2'; X.fillRect(-200, 712, W + 400, 30);
  if (o.lamp !== false) ks_lamppost(1210, 760, t, 1.05);
  ks_sunWash(0.16);
  if (o.front) o.front();
}
function ks_bagH(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-16, 0, 32, 36, 3); fs('#2f6a4a', 2); bigText(0, 18, 'H', 14, '#e3c26a', 'center', 'Anton'); X.beginPath(); X.arc(0, 0, 9, Math.PI, 0); X.lineWidth = 2; X.strokeStyle = '#1b1c26'; X.stroke(); X.restore(); }
function ks_couple(t, u = 1) {   // a couple strolling left -> right on the centre's pavement, glancing across the road at Harrods
  const x0 = typeof u === 'number' && u !== 1 ? u : -120 + ((t * 42) % 1500);
  for (let k = 0; k < 2; k++) { const x = x0 - k * 68; shadowAt(x, 562, 60);
    person({ x, y: 562, s: 0.56, walk: 1, face: 1, t: t + k, col: k ? '#c05a4a' : '#4a5a7a', hair: k ? 'bob' : 'short', hairCol: k ? '#7a4a20' : '#3a2a1a', hold: k ? (hx, hy) => ks_bagH(hx, hy - 4, 0.9) : null }); }
}
function ks_shoppers(t, n, y, s) { for (let i = 0; i < n; i++) { const dir = i % 2 ? -1 : 1, sp = 40 + rnd(i) * 30, p = ((t * sp + rnd(i + 3) * 1500) % 1600) - 160, x = dir > 0 ? p : W - p;
  shadowAt(x, y, 100 * s); person({ x, y, s, walk: 1, face: dir, t: t + i, col: ['#7a4a5a', '#3a5a6a', '#8a7a4a', '#4a4a5a', '#6a3a2a'][i % 5], hair: ['bob', 'short', 'long', 'grey', 'side'][i % 5], hairCol: ['#4a2a1a', '#222', '#8a5a2a', '#999', '#3b2a20'][i % 5], hold: i % 3 === 0 ? (hx, hy) => ks_bagH(hx, hy - 4, 0.9) : null }); } }
function ks_ladderFitter(t, u) {   // a fitter on a stepladder at the right end of the fascia, drilling the sign up
  const x = 930; X.save(); line(x - 40, 560, x - 14, 330, 6, '#8a8f97'); line(x + 40, 560, x + 14, 330, 6, '#8a8f97'); for (let i = 0; i < 6; i++) { const yy = 520 - i * 38, k = (560 - yy) / 230; line(x - 40 + 26 * k, yy, x + 40 - 26 * k, yy, 4, '#8a8f97'); } X.restore();
  shadowAt(x, 562, 80); person({ x, y: 446, s: 0.56, face: -1, t, col: '#c7742e', hair: 'short', hairCol: '#5a3a22', pose: 'point' });
  const drill = (t * 20) % 1 < 0.5; X.save(); X.translate(x - 52, 357); rr(-26, -8, 30, 16, 3); fs('#d0a020', 2); line(-26, 0, -38 + (drill ? 2 : 0), 0, 3); X.restore();
}
function ks_streetAcross(t, o) {   // reverse: HARRODS across the road; the centre's door at screen left, foreground
  const g = X.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, '#a9c6da'); g.addColorStop(1, '#efe3c8'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, 340);
  X.fillStyle = '#b5603c'; X.fillRect(-200, 30, W + 400, 440);
  for (let i = 0; i < 70; i++) line(-200 + i * 26, 30, -200 + i * 26, 470, 1, 'rgba(255,230,200,.07)');
  rr(-200, 30, W + 400, 14, 0); fs('#e8d6b0', 2); rr(-200, 150, W + 400, 10, 0); fs('#e8d6b0', 2); rr(-200, 262, W + 400, 10, 0); fs('#e8d6b0', 2);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) { const x = -30 + i * 96, y = 56 + r * 112; X.beginPath(); X.moveTo(x, y + 80); X.lineTo(x, y + 26); X.arc(x + 24, y + 26, 24, Math.PI, 0); X.lineTo(x + 48, y + 80); X.closePath(); fs('#ffd98a', 3); glow(x + 24, y + 50, 70, 'rgba(255,214,140,A)', 0.25); line(x + 24, y + 4, x + 24, y + 80, 2); }
  rr(380, 212, 520, 44, 4); fs('#2f6a4a', 3); ks_fit(640, 234, 'HARRODS', 300, 34, '#e3c26a', 'Anton');
  for (let i = 0; i < 6; i++) { const x = -20 + i * 230; rr(x, 300, 200, 150, 3); fs('#ffe2a0', 3); glow(x + 100, 380, 160, 'rgba(255,214,140,A)', 0.35);
    for (let k = 0; k < 2; k++) { const mx = x + 60 + k * 80; circ(mx, 340, 12); fs('#e8d0b0', 2); rr(mx - 16, 352, 32, 60, 10); fs(['#8a2a3a', '#2a4a6a', '#6a5a2a'][(i + k) % 3], 2); line(mx, 412, mx, 444, 3); }
    X.beginPath(); X.moveTo(x - 6, 280); X.lineTo(x + 206, 280); X.lineTo(x + 212, 306); for (let k = 0; k <= 8; k++) X.lineTo(x + 212 - k * 27.25, 306 + (k % 2) * 7); X.closePath(); fs('#1f4d36', 2.5); line(x - 2, 288, x + 204, 288, 2, '#e3c26a'); }
  X.fillStyle = '#c9c1ae'; X.fillRect(-200, 450, W + 400, 30); rr(-200, 478, W + 400, 6, 0); fs('#9a9384', 1.5);
  if (o.shoppersBack !== 0) for (let i = 0; i < (o.shoppersBack || 6); i++) { const x = 90 + i * 190 + Math.sin(t * 0.4 + i) * 30 + (i % 2) * 30, wk = i % 3 === 2;
    const xx = wk ? ((x + t * 30 * (i % 2 ? 1 : -1)) % 1400 + 1400) % 1400 - 60 : x; shadowAt(xx, 470, 44); ks_back({ x: xx, y: 470, s: 0.4, t: t + i, walk: wk ? 1 : 0, col: ['#7a4a5a', '#3a5a6a', '#8a7a4a', '#4a4a5a', '#6a3a2a', '#2a3a5a'][i % 6], hairCol: ['#4a2a1a', '#222', '#8a5a2a', '#999', '#3b2a20', '#6a4a20'][i % 6], glove: false, tool: i % 2 ? 'bag' : null }); }
  X.fillStyle = '#4a4d55'; X.fillRect(-200, 484, W + 400, 130); for (let i = 0; i < 12; i++) { rr(i * 140 - 40, 548, 70, 6, 2); fs('#e8e2c8', 0); }
  ks_traffic(t, Object.assign({ lanes: [{ y: 540, f: 1, s: 0.46, sp: 280, cars: [['taxi', 300], ['car', 1500, '#5a6a7a'], ['bus', 2800]] }, { y: 606, f: -1, s: 0.56, sp: 320, cars: [['taxi', 900], ['bus', 2200], ['taxi', 3700]] }] }, o));
  X.fillStyle = '#c9c1ae'; X.fillRect(-200, 612, W + 400, 120); rr(-200, 612, W + 400, 8, 0); fs('#9a9384', 2);
  // the centre's door, foreground left
  rr(-60, 80, 300, 640, 2); fs('#1f3a48', 4); rr(40, 170, 170, 450, 3); fs('#c9a24a', 3); ks_glass(50, 180, 150, 432, t, { inside: '#101c24' });
  if (o.notice) ks_notice(125, 330, 0.3, -0.02, { shadow: false });
  rr(-60, 80, 300, 70, 2); fs('#14262f', 3); bigText(90, 115, 'SAFE DEPOSIT', 26, '#e3c26a', 'center', 'Anton');
  if (o.pave) o.pave();
  if (o.lamp !== false) ks_lamppost(1130, 740, t, 1.0);
  ks_sunWash(0.14);
  if (o.front) o.front();
}
// ======================================================================================================================
// LOBBY
// ======================================================================================================================
function ks_static(x, y, w, h, t, on = 1) {   // a CCTV monitor showing static
  rr(x - 8, y - 8, w + 16, h + 22, 6); fs('#2a2c32', 3); X.save(); rr(x, y, w, h, 8); X.clip(); X.fillStyle = '#9aa3a8'; X.fillRect(x, y, w, h);
  if (on) { const f = Math.floor(t * 24); for (let i = 0; i < 70; i++) { const v = rnd(i * 3.1 + f * 7.7 + x); X.fillStyle = v > 0.5 ? 'rgba(255,255,255,.7)' : 'rgba(30,30,40,.6)'; X.fillRect(x + rnd(i + f * 1.3 + x) * w, y + rnd(i * 2.2 + f) * h, 6 + v * 10, 3); }
    X.fillStyle = 'rgba(255,255,255,.18)'; X.fillRect(x, y + ((t * 60) % h), w, 6); }
  else { X.fillStyle = '#1a2a2a'; X.fillRect(x, y, w, h); }
  X.restore(); glow(x + w / 2, y + h / 2, w, 'rgba(170,200,220,A)', 0.25 * on); circ(x + w - 6, y + h + 7, 3); fs(on ? '#6f6' : '#333', 1);
}
function ks_lobby(t, o = {}) {
  room(560, '#24343e', '#5a2a2c'); X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(-200, 470, W + 400, 90);
  for (let i = 0; i < 9; i++) line(-60 + i * 150, -200, -60 + i * 150, 560, 2, 'rgba(0,0,0,.12)'); rr(-200, 300, W + 400, 8, 0); fs('#c9a24a', 0);
  for (let i = 0; i < 26; i++) line(i * 60 - 200, 560, i * 90 - 600, 760, 1.5, 'rgba(0,0,0,.12)');
  // street door, screen LEFT: bright street outside
  const od = o.door || 0; rr(30, 196, 200, 368, 3); fs('#c9a24a', 3);
  X.save(); rr(40, 206, 180, 354, 2); X.clip(); X.fillStyle = '#e8dcc0'; X.fillRect(40, 206, 180, 354); X.fillStyle = '#b5603c'; X.fillRect(40, 220, 180, 200); for (let i = 0; i < 4; i++) { rr(50 + i * 44, 240, 26, 50, 8); fs('#ffd98a', 0); rr(50 + i * 44, 320, 26, 50, 8); fs('#ffd98a', 0); } X.fillStyle = '#4a4d55'; X.fillRect(40, 470, 180, 90);
  if (o.outside) o.outside(); X.restore(); glow(130, 380, 220, 'rgba(255,236,190,A)', 0.4);
  X.save(); X.translate(40, 0); X.scale(1 - od * 0.82, 1); rr(0, 206, 180, 354, 2); X.fillStyle = 'rgba(150,180,200,.22)'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#c9a24a'; X.stroke(); rr(150, 360, 12, 60, 4); fs('#c9a24a', 2);
  if (o.notice) ks_notice(90, 300, 0.22, 0.02, { back: true, shadow: false }); X.restore();
  // plant
  rr(250, 500, 50, 56, 6); fs('#7a4a2e', 2.5); for (let i = 0; i < 7; i++) { X.save(); X.translate(275, 500); X.rotate(-1.2 + i * 0.4 + Math.sin(t * 0.8 + i) * 0.04); ell(0, -50, 12, 46); fs('#2f6a4a', 2); X.restore(); }
  // wall clock + company plaque
  const ck = o.clock || [10, (t * 2) % 60]; clock(640, 150, 46, ck[0], ck[1]); rr(530, 222, 220, 40, 4); fs('#14262f', 2); ks_fit(640, 242, 'KNIGHTSBRIDGE SAFE DEPOSIT', 200, 16, '#e3c26a', 'Anton');
  // back-room door (staff)
  const bd = o.backDoor || 0; rr(860, 290, 104, 270, 3); fs('#0c1014', 3); X.save(); X.translate(860, 0); X.scale(1 - bd * 0.85, 1); door(0, 290, 104, 270, '#4a3a2e'); X.restore(); rr(880, 320, 64, 22, 3); fs('#e8e2c8', 2); bigText(912, 331, 'STAFF', 13, '#333');
  // stairs down to the vault, screen RIGHT
  rr(1020, 220, 220, 340, 6); fs('#0e141a', 3); for (let i = 0; i < 7; i++) { const yy = 330 + i * 34; rr(1030 + i * 28, yy, 210 - i * 28, 14, 2); fs(`rgb(${60 - i * 6},${70 - i * 6},${80 - i * 6})`, 1.5); }
  glow(1160, 560, 200, 'rgba(170,200,240,A)', 0.3); line(1030, 290, 1240, 470, 6, '#c9a24a'); for (let i = 0; i < 5; i++) line(1040 + i * 50, 298 + i * 43, 1040 + i * 50, 340 + i * 43, 4, '#c9a24a');
  rr(1060, 180, 140, 34, 4); fs('#14262f', 2); bigText(1130, 197, 'VAULT ↓', 20, '#e3c26a', 'center', 'Anton');
  ceilingLamp(640, t, 0, '#2f5545', 40);
  if (o.behind) o.behind();
  // guard desk, centre
  rr(450, 405, 380, 20, 4); fs('#6a4a30'); rr(462, 425, 356, 140, 3); fs('#4e3624'); for (let i = 0; i < 3; i++) { rr(480 + i * 114, 440, 96, 108, 3); fs(null, 2); }
  const st = o.static ?? 1; ks_static(486, 340, 70, 52, t, st); ks_static(574, 330, 84, 62, t + 0.3, st); ks_static(676, 340, 70, 52, t + 0.6, st);
  phone(790, 400, 0.45); paper(520, 404, 70, 10, 0, 0);
  if (o.dark) { X.fillStyle = `rgba(5,10,20,${o.dark})`; X.fillRect(-200, -200, W + 400, H + 400); }
  if (o.front) o.front();
}
function ks_lock(x, y, s = 1, o = {}) {   // the front door's lock: brass plate, cylinder, latch; not a scratch on it
  X.save(); X.translate(x, y); X.scale(s, s); rr(-40, -110, 80, 220, 10); fs('#c9a24a', 3);
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,230,.25)'; X.fillRect(-34, -104, 14, 208); X.restore();
  circ(0, -50, 24); fs('#d8b45a', 3); circ(0, -50, 16); fs('#b8923a', 2); rr(-3, -62, 6, 22, 2); fs('#2a2010', 0);
  rr(-16, 20, 32, 60, 8); fs('#b8923a', 2.5); for (const yy of [-96, 96]) { circ(0, yy, 5); fs('#a8822a', 1.5); line(-3, yy, 3, yy, 1.5); }
  if (o.glint) glint(-22, -80, 1.2, o.t || 0);
  X.restore();
}
function ks_doorIn(t, o = {}) {   // the front door from inside: glass, the bright street and Harrods beyond; the lock intact
  X.fillStyle = '#1c2a33'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 9; i++) line(-60 + i * 150, -200, -60 + i * 150, 720, 2, 'rgba(0,0,0,.15)');
  X.fillStyle = '#5a2a2c'; X.fillRect(-200, 660, W + 400, 200);
  rr(370, 10, 540, 660, 4); fs('#c9a24a', 4);
  const op = o.open || 0;
  X.save(); rr(386, 26, 508, 640, 2); X.clip();
  const g = X.createLinearGradient(0, 26, 0, 666); g.addColorStop(0, '#f2e8d0'); g.addColorStop(1, '#e8dcc0'); X.fillStyle = g; X.fillRect(386, 26, 508, 640);
  X.fillStyle = '#b5603c'; X.fillRect(386, 60, 508, 300); for (let i = 0; i < 6; i++) { rr(400 + i * 84, 90, 50, 90, 20); fs('#ffd98a', 2); rr(400 + i * 84, 220, 50, 90, 20); fs('#ffd98a', 2); }
  rr(386, 330, 508, 26, 0); fs('#1f4d36', 2); X.fillStyle = '#c9c1ae'; X.fillRect(386, 356, 508, 50); X.fillStyle = '#4a4d55'; X.fillRect(386, 406, 508, 260);
  if (o.traffic !== 0) { const bx = ((t * 260) % 2400) - 400; if (bx > 0 && bx < 1300) bus(bx, 560, 0.7, 1); const tx = W - (((t * 300) + 900) % 2200 - 400); ks_taxi(tx, 640, 0.75, -1, t); }
  if (o.outside) o.outside();
  X.restore(); glow(640, 340, 520, 'rgba(255,240,210,A)', 0.25);
  if (op > 0) { X.save(); X.translate(386, 0); X.scale(1 - ease(op) * 0.85, 1); }
  const ox = op > 0 ? 0 : 386; rr(ox, 26, 508, 640, 2); X.fillStyle = 'rgba(160,190,210,.16)'; X.fill(); X.lineWidth = 12; X.strokeStyle = '#c9a24a'; X.stroke();
  X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,255,255,.12)'; X.beginPath(); X.moveTo(ox + 60, 26); X.lineTo(ox + 140, 26); X.lineTo(ox + 20, 666); X.lineTo(ox - 60, 666); X.closePath(); X.fill(); X.restore();
  if (o.notice) ks_notice(ox + 254, 200, 0.42, 0.02, { back: true, shadow: false });
  ks_lock(ox + 456, 380, 0.75, { glint: o.lockGlow, t });
  if (op > 0) X.restore();
  rr(420, 640, 440, 40, 6); fs('#3a2a22', 2); bigText(640, 661, 'WELCOME', 18, '#8a7a5a', 'center', 'Anton');
  if (o.front) o.front();
}
// ======================================================================================================================
// VAULT
// ======================================================================================================================
function ks_vview(o) { return o.high ? { vx: 640, vy: 120, XW: 560, top: -150, bot: 560, z1: 3.0 } : { vx: 640, vy: 300, XW: 600, top: -260, bot: 330, z1: 3.2 }; }
function ks_vaultAt(xw, z, o = {}) { const v = ks_vview(o); return { x: v.vx + xw / z, y: v.vy + v.bot / z, s: (v.bot - v.top) * 0.62 / 258 / z }; }
function ks_doorState(id, o) {   // per-door state: smashed (open + buckled), rented (lit)
  const r1 = rnd(id * 1.37 + 3), r2 = rnd(id * 2.11 + 9);
  return { open: o.smashed ? clamp((o.smashed - r1 * 0.95) * 8) : 0, lit: o.lit !== undefined && r2 < 0.2 ? clamp((o.lit - r2 / 0.2) * 6) : 0, rented: r2 < 0.2 };
}
function ks_quad(p) { X.beginPath(); X.moveTo(...p[0]); X.lineTo(...p[1]); X.lineTo(...p[2]); X.lineTo(...p[3]); X.closePath(); }
function ks_vault(t, o = {}) {
  const v = ks_vview(o), P = (xw, yw, z) => [v.vx + xw / z, v.vy + yw / z], dk = o.dark || 0;
  X.fillStyle = '#20262f'; X.fillRect(-200, -200, W + 400, H + 400);
  ks_quad([P(-v.XW, v.top, 1), P(v.XW, v.top, 1), P(v.XW, v.top, v.z1), P(-v.XW, v.top, v.z1)]); fs('#262c36', 0);
  ks_quad([P(-v.XW, v.bot, 0.6), P(v.XW, v.bot, 0.6), P(v.XW, v.bot, v.z1), P(-v.XW, v.bot, v.z1)]); fs('#3b3f46', 0);
  for (let i = -6; i <= 6; i++) line(...P(i * 100, v.bot, 0.6), ...P(i * 100, v.bot, v.z1), 1.5, 'rgba(0,0,0,.25)');
  for (let z = 0.7; z < v.z1; z += 0.22) line(...P(-v.XW, v.bot, z), ...P(v.XW, v.bot, z), 1.5, 'rgba(0,0,0,.22)');
  // back wall: a grid of doors front-on
  const [bx0, by0] = P(-v.XW, v.top, v.z1), [bx1, by1] = P(v.XW, v.bot, v.z1); rr(bx0, by0, bx1 - bx0, by1 - by0, 0); fs('#4d535d', 2);
  const bc = 8, br = 7, bw = (bx1 - bx0) / bc, bh = (by1 - by0 - 20) / br;
  for (let r = 0; r < br; r++) for (let c = 0; c < bc; c++) { const id = 5000 + r * bc + c, st = ks_doorState(id, o), x = bx0 + c * bw + 2, y = by0 + 6 + r * bh + 2;
    if (st.open > 0) { rr(x, y, bw - 4, bh - 4, 1); fs('#0c0e12', 1); X.save(); X.translate(x, y); X.scale(1 - st.open * 0.7, 1); rr(0, 0, bw - 4, bh - 4, 1); fs('#9aa1ab', 1); X.restore(); }
    else { rr(x, y, bw - 4, bh - 4, 1); fs(st.lit ? `rgb(${lerp(122, 240, st.lit)},${lerp(130, 200, st.lit)},${lerp(140, 110, st.lit)})` : '#7a828d', 1); } }
  // side walls: doors in perspective
  const nz = 12, nr = 9, z0 = 1.0, y0 = v.top + 40, y1 = v.bot - 46, zs = (v.z1 - z0) / nz, ys = (y1 - y0) / nr;
  for (const side of [-1, 1]) {
    const xw = side * v.XW;
    ks_quad([P(xw, v.top, 0.55), P(xw, v.top, v.z1), P(xw, v.bot, v.z1), P(xw, v.bot, 0.55)]); fs(side < 0 ? '#3d434d' : '#363c46', 2);
    ks_quad([P(xw, y1 + 8, 0.55), P(xw, y1 + 8, v.z1), P(xw, v.bot, v.z1), P(xw, v.bot, 0.55)]); fs('#2a2f37', 1.5);
    for (let k = nz - 1; k >= -2; k--) for (let r = 0; r < nr; r++) {
      const za = z0 + k * zs + zs * 0.08, zb = z0 + (k + 1) * zs - zs * 0.08, ya = y0 + r * ys + ys * 0.08, yb = y0 + (r + 1) * ys - ys * 0.08;
      if (zb < 0.62) continue;
      const id = (side + 2) * 1000 + (k + 3) * 20 + r, st = ks_doorState(id, o), q = [P(xw, ya, za), P(xw, ya, zb), P(xw, yb, zb), P(xw, yb, za)];
      const fog = clamp((zb - 1) / 2.6) * 0.55;
      if (st.open > 0) { ks_quad(q); fs('#0b0d11', 1);
        const a = st.open * (1.1 + rnd(id) * 0.5), hz = side < 0 ? za : za, dz = zb - za, fx = xw - side * dz * Math.sin(a) * 1.0, fz = hz + dz * Math.cos(a);
        const sag = rnd(id + 1) * 6 * st.open; ks_quad([P(xw, ya, hz), P(fx, ya + sag, fz), P(fx, yb + sag, fz), P(xw, yb, hz)]); fs('#a3aab4', 1.5);
        if (q[0][0] > 0 && q[0][0] < W && Math.abs(q[1][0] - q[0][0]) > 18) { const m = P(lerp(xw, fx, 0.5), lerp(ya, yb, 0.4), lerp(hz, fz, 0.5)); line(m[0] - 4, m[1] - 5, m[0] + 3, m[1] + 6, 1.5, 'rgba(0,0,0,.45)'); }
      } else {
        ks_quad(q); const lit = st.lit; X.fillStyle = lit ? `rgb(${lerp(128, 245, lit)},${lerp(136, 205, lit)},${lerp(146, 110, lit)})` : `rgb(${Math.round(lerp(140, 80, fog))},${Math.round(lerp(148, 88, fog))},${Math.round(lerp(158, 98, fog))})`; X.fill(); X.lineWidth = 1.2; X.strokeStyle = INK; X.stroke();
        if (lit) glow((q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, 30, 'rgba(255,214,120,A)', 0.5 * lit);
        const wpx = Math.abs(q[1][0] - q[0][0]);
        if (wpx > 16) { const c1 = P(xw, lerp(ya, yb, 0.55), lerp(za, zb, 0.3)), c2 = P(xw, lerp(ya, yb, 0.55), lerp(za, zb, 0.7)); circ(...c1, wpx * 0.06); fs('#2a2e36', 0); circ(...c2, wpx * 0.06); fs('#2a2e36', 0); }
        if (wpx > 34) { const c3 = P(xw, lerp(ya, yb, 0.22), lerp(za, zb, 0.5)); X.save(); X.translate(...c3); X.scale(wpx / 60, wpx / 60 * 0.8); bigText(0, 0, String(100 + ((id * 37) % 3900)), 11, 'rgba(30,30,40,.7)', 'center', 'Anton'); X.restore(); }
      }
    }
  }
  // strip lights down the aisle
  for (const z of [1.15, 1.75, 2.45]) { const a = P(-80, v.top + 4, z), b = P(80, v.top + 4, z); rr(a[0], a[1], b[0] - a[0], 10 / z, 3); fs('#eef4ff', 1.5); glow((a[0] + b[0]) / 2, a[1] + 10, 260 / z, 'rgba(220,235,255,A)', 0.2 * (1 - dk)); }
  if (o.debris) ks_vaultDebris(v, P, o.debris, t);
  if (o.behind) o.behind();
  if (dk) { X.fillStyle = `rgba(4,8,16,${dk * 0.75})`; X.fillRect(-200, -200, W + 400, H + 400); }
  if (o.front) o.front();
}
function ks_vaultDebris(v, P, u, t) {   // what spills on the floor: papers, jewel boxes, a pearl string, empty trays
  for (let i = 0; i < Math.floor(26 * u); i++) { const z = 1.2 + rnd(i * 3) * 1.6, xw = (rnd(i * 5) - 0.5) * 900, [x, y] = P(xw, v.bot - 2, z), s = 1 / z;
    X.save(); X.translate(x, y); X.scale(s, s * 0.5); X.rotate(rnd(i) * 3);
    const k = i % 4; if (k === 0) { rr(-30, -40, 60, 80, 2); fs('#f4efe2', 2); } else if (k === 1) { rr(-24, -18, 48, 36, 6); fs('#7a1f2a', 2); circ(0, 0, 6); fs('#f2c14e', 1); } else if (k === 2) { rr(-50, -26, 100, 52, 3); fs('#7d848f', 2); } else { for (let j = 0; j < 10; j++) { circ(-40 + j * 9, Math.sin(j) * 8, 5); fs('#f6f2ea', 1); } }
    X.restore(); }
}
function ks_wallDoor(x, y, w, h, st, num, o = {}) {   // one front-on box door
  if (st.open > 0) { rr(x, y, w, h, 2); fs('#0c0e12', 1.5); X.save(); X.translate(x, y); X.rotate(-st.open * 0.12); X.scale(1 - st.open * 0.75, 1); rr(0, 0, w, h, 2); fs('#a3aab4', 1.5); X.restore(); return; }
  rr(x, y, w, h, 2); fs(st.lit ? `rgb(${lerp(128, 245, st.lit)},${lerp(136, 205, st.lit)},${lerp(146, 110, st.lit)})` : (o.col || '#8a929e'), 1.5);
  if (st.lit) glow(x + w / 2, y + h / 2, w, 'rgba(255,214,120,A)', 0.4 * st.lit);
  { const kr = Math.max(1.5, Math.min(w * 0.06, 16)); circ(x + w * 0.3, y + h * 0.62, kr); fs(w > 100 ? '#b8923a' : '#2a2e36', w > 100 ? 2 : 0); circ(x + w * 0.7, y + h * 0.62, kr); fs(w > 100 ? '#b8923a' : '#2a2e36', w > 100 ? 2 : 0); }
  if (w > 40) bigText(x + w / 2, y + h * 0.25, String(num), Math.min(14, w * 0.22), 'rgba(30,30,40,.7)', 'center', 'Anton');
}
function ks_vaultWall(t, o = {}) {   // front-on box wall (for medium shots at the wall); floor y=560
  room(560, '#2c323c', '#3b3f46', false); for (let i = 0; i < 20; i++) line(i * 80 - 120, 560, i * 110 - 380, 760, 1.5, 'rgba(0,0,0,.22)');
  const x0 = o.x0 ?? -20, x1 = o.x1 ?? 1300, cols = Math.round((x1 - x0) / 58), rows = 8, cw = (x1 - x0) / cols, ch = 56;
  rr(x0 - 8, 60, x1 - x0 + 16, rows * ch + 16, 3); fs('#4d535d', 2.5);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const id = 9000 + r * 40 + c; ks_wallDoor(x0 + c * cw + 3, 68 + r * ch + 3, cw - 6, ch - 6, ks_doorState(id, o), 1000 + r * 40 + c); }
  rr(-200, 516, W + 400, 44, 0); fs('#2a2f37', 2);
  stripLight(640, 20, 520, t, 0);
  if (o.booth) ks_booth(o.booth.x ?? 1060, 560, o.booth);
  if (o.behind) o.behind();
  if (o.dark) { X.fillStyle = `rgba(4,8,16,${o.dark * 0.75})`; X.fillRect(-200, -200, W + 400, H + 400); }
  if (o.front) o.front();
}
function ks_booth(x, y, o = {}) {   // a tiny private booth: a counter, a stool, a curtain on a rail (o.curtain 0 open .. 1 drawn, o.twitch 0..1, o.inside())
  rr(x - 130, y - 330, 260, 330, 3); fs('#2a2228', 3); rr(x - 120, y - 320, 240, 320, 2); fs('#3a3036', 0);
  rr(x - 110, y - 150, 220, 14, 3); fs('#6a4a30', 2); rr(x - 100, y - 136, 200, 136, 2); fs('#4e3624', 2); glow(x, y - 300, 140, 'rgba(255,214,140,A)', 0.4); rr(x - 20, y - 318, 40, 10, 3); fs('#eee', 1.5);
  if (o.inside) o.inside(x, y);
  line(x - 130, y - 324, x + 130, y - 324, 5, '#c9a24a');
  const cu = o.curtain ?? 1, tw = o.twitch || 0, cw = lerp(30, 250, cu);
  X.save(); X.translate(x - 125, y - 322); for (let i = 0; i < 9; i++) { circ((i / 8) * cw, 0, 5); fs('#c9a24a', 1.5); }
  X.beginPath(); X.moveTo(0, 0); for (let i = 0; i <= 12; i++) { const px = (i / 12) * cw, w = Math.sin(i * 1.6) * 5 + (i > 8 ? Math.sin(tw * 9 + i) * 10 * tw : 0); X.lineTo(px + w, 0); }
  X.lineTo(cw + Math.sin(tw * 12) * 14 * tw, 318); X.lineTo(0, 318); X.closePath(); fs('#7a1f2a', 3);
  for (let i = 1; i < 8; i++) line((i / 8) * cw, 10, (i / 8) * cw + Math.sin(tw * 9 + i) * 6 * tw, 310, 2, 'rgba(0,0,0,.25)'); X.restore();
}
function ks_boxCU(t, o = {}) {   // one box door filling the frame, its neighbours around the edge
  X.fillStyle = '#3d434d'; X.fillRect(-200, -200, W + 400, H + 400);
  for (const [dx, dy] of [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]]) { const id = 700 + dx * 3 + dy, st = o.neighbours ? o.neighbours(dx, dy) : { open: 0, lit: 0 };
    ks_wallDoor(640 + dx * 620 - 290, 360 + dy * 420 - 190, 580, 380, st, (o.num || 1107) + dx + dy * 40, { col: o.dark ? '#5a616b' : '#8a929e' });
    if (o.cobweb && dx === 1 && dy === -1) { X.save(); X.translate(1240 - 290 + 20, 170 - 190 + 20); X.strokeStyle = 'rgba(235,235,235,.5)'; X.lineWidth = 1.5; for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(i * 0.3) * 160, Math.sin(i * 0.3) * 160); X.stroke(); } X.restore(); } }
  const bu = o.buckle || 0, op = o.open || 0;
  X.save(); X.translate(640, 360);
  rr(-300, -200, 600, 400, 6); fs('#0b0d11', 3);
  if (op > 0) { glow(0, 0, 260, 'rgba(255,214,140,A)', 0.1 * op); }
  X.save(); X.translate(-290, 0); X.rotate(-op * 0.08); X.scale(1 - op * 0.8, 1); X.translate(290, 0);
  X.beginPath(); X.moveTo(-290, -190); X.lineTo(290, -190); X.lineTo(290 + bu * 20, 190 + bu * 10); X.lineTo(-290, 190); X.closePath();
  const g = X.createLinearGradient(-290, -190, 290, 190); g.addColorStop(0, o.dark ? '#7a828c' : '#b4bbc4'); g.addColorStop(1, o.dark ? '#555c66' : '#868e99'); X.fillStyle = g; X.fill(); X.lineWidth = 4; X.strokeStyle = INK; X.stroke();
  if (bu > 0) { X.save(); X.beginPath(); X.moveTo(60, -30); X.quadraticCurveTo(120, 30, 70, 120); X.lineWidth = 4; X.strokeStyle = `rgba(0,0,0,${0.5 * bu})`; X.stroke(); ell(100, 40, 70 * bu, 50 * bu, 0.4); X.fillStyle = `rgba(0,0,0,${0.25 * bu})`; X.fill(); X.restore();
    for (let i = 0; i < 5; i++) line(100 + Math.cos(i * 1.3) * 30 * bu, 40 + Math.sin(i * 1.3) * 24 * bu, 100 + Math.cos(i * 1.3) * 80 * bu, 40 + Math.sin(i * 1.3) * 60 * bu, 2, `rgba(0,0,0,${0.4 * bu})`); }
  rr(-90, -150, 180, 56, 6); fs('#d9d4c4', 3); bigText(0, -121, String(o.num || 1107), 40, '#2a2a2a', 'center', 'Anton');
  const keys = o.keys || [0, 0], turn = o.turn || [0, 0];
  [-130, 130].forEach((kx, i) => { circ(kx, 60, 40); fs('#c9a24a', 3); circ(kx, 60, 28); fs('#b8923a', 2);
    X.save(); X.translate(kx, 60); X.rotate(turn[i]); rr(-4, -16, 8, 32, 2); fs('#1a140e', 0);
    if (keys[i]) { rr(-5, -14, 10, 22, 2); fs('#d8c070', 2); rr(-22, -64, 44, 52, 16); fs(i ? '#9aa0aa' : '#d8c070', 3); circ(0, -46, 8); fs('#3d434d', 2); }
    X.restore(); });
  rr(-16, 120, 32, 40, 6); fs('#5d636c', 2.5);
  if (o.print) { X.save(); X.translate(-130, 128); X.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { ell(0, 0, 10 + i * 5, 14 + i * 6); X.lineWidth = 2; X.strokeStyle = `rgba(120,220,255,${0.55 * o.print})`; X.stroke(); } glow(0, 0, 90, 'rgba(120,220,255,A)', 0.4 * o.print); X.restore(); }
  X.restore(); X.restore();
  if (o.hammer !== undefined) { const sw = o.hammer, hx = lerp(1120, 760, sw), hy = lerp(60, 380, sw); X.save(); X.translate(hx, hy); X.rotate(lerp(-0.9, -0.2, sw)); rr(-20, -60, 300, 22, 8); fs('#a07a4a', 3); rr(-90, -110, 110, 120, 10); fs('#5d636c', 4); X.restore();
    if (sw > 0.97) { for (let i = 0; i < 8; i++) { const a = i * 0.8; line(760 + Math.cos(a) * 60, 380 + Math.sin(a) * 60, 760 + Math.cos(a) * 110, 380 + Math.sin(a) * 110, 4, '#f2e6a0'); } } }
  if (o.dark) { X.fillStyle = `rgba(4,8,16,${o.dark * 0.6})`; X.fillRect(-200, -200, W + 400, H + 400); }
  if (o.front) o.front();
}
// ======================================================================================================================
// OFFICE
// ======================================================================================================================
function ks_calc(x, y, s = 1, tape = 0, t = 0, text = '') {   // a printing calculator; tape = px of paper roll spilling out over the front
  X.save(); X.translate(x, y); X.scale(s, s);
  if (tape > 0) { X.beginPath(); X.moveTo(-26, -66); X.lineTo(26, -66); X.lineTo(26, -66 + Math.min(tape, 66)); X.quadraticCurveTo(30, tape * 0.5, 40, tape); X.lineTo(-12, tape); X.quadraticCurveTo(-24, tape * 0.5, -26, -66 + Math.min(tape, 66)); X.closePath(); fs('#fbfaf2', 2);
    for (let i = 0; i < tape / 16; i++) line(-14 + i * 0.3, -50 + i * 16, 12 + i * 0.4, -50 + i * 16, 1.5, 'rgba(0,0,0,.35)'); }
  rr(-60, -60, 120, 70, 8); fs('#d8d2c0', 2.5); rr(-30, -76, 60, 18, 4); fs('#8a8478', 2); rr(-48, -50, 96, 18, 3); fs('#2a3a2a', 2); if (text) ks_fit(0, -41, text, 88, 13, '#7aff8a', KS_TYPE);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { rr(-48 + i * 20, -26 + r * 16, 16, 12, 2); fs(i === 4 ? '#c0392b' : '#f4efe2', 1.5); }
  X.restore();
}
function ks_kettle(x, y, s, t, steam = 1) { X.save(); X.translate(x, y); X.scale(s, s); rr(-34, -60, 68, 60, 14); fs('#c9ccd2', 2.5); rr(-20, -72, 40, 14, 6); fs('#8a8f97', 2); X.beginPath(); X.moveTo(34, -40); X.lineTo(58, -60); X.lineWidth = 8; X.strokeStyle = '#c9ccd2'; X.stroke(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke(); X.beginPath(); X.arc(-34, -34, 18, Math.PI * 0.5, Math.PI * 1.5); X.lineWidth = 6; X.strokeStyle = '#2a2a2e'; X.stroke();
  if (steam) for (let i = 0; i < 4; i++) { const u = ((t * 0.7 + i / 4) % 1); circ(60 + Math.sin(t * 2 + i) * 8 + u * 10, -66 - u * 90, 8 + u * 14); fs(`rgba(240,240,245,${0.4 * (1 - u) * steam})`, 0); } X.restore(); }
function ks_intray(x, y, s, n = 4, t = 0) { X.save(); X.translate(x, y); X.scale(s, s); rr(-80, -16, 160, 16, 3); fs('#5d636c', 2.5); for (let i = 0; i < n; i++) { X.save(); X.translate((rnd(i) - 0.5) * 12, -20 - i * 7); X.rotate((rnd(i + 2) - 0.5) * 0.12); rr(-70, -6, 140, 10, 2); fs(i % 4 === 1 ? '#f2d0c8' : '#f4efe2', 1.5); X.restore(); } line(-80, -16, -80, -60, 3); line(80, -16, 80, -60, 3); X.restore(); }
function ks_billPile(x, y, s, u, t) { X.save(); X.translate(x, y); X.scale(s, s); const n = Math.round(4 + u * 16); for (let i = 0; i < n; i++) { X.save(); X.translate((rnd(i * 2) - 0.5) * 30, -i * 6); X.rotate((rnd(i * 3) - 0.5) * 0.3); rr(-60, -8, 120, 14, 2); fs(i % 3 === 0 ? '#f2d0c8' : '#f4efe2', 1.5); if (i % 3 === 0) { rr(14, -6, 30, 8, 1); fs('#c0392b', 0); } X.restore(); } X.restore(); }
function ks_office(t, o = {}) {
  room(470, '#3d4438', '#4a3e30'); for (let i = 0; i < 30; i++) circ(rnd(i) * 1280, 480 + rnd(i + 5) * 240, 10 + rnd(i + 7) * 20), fs('rgba(0,0,0,.06)', 0);
  windowFrame(110, 90, 200, 190, '#9fb8cc', t, false); for (let i = 0; i < 7; i++) { rr(110, 90 + i * 15, 200, 11, 1); fs('rgba(230,225,200,.85)', 1); } glow(210, 185, 200, 'rgba(255,240,210,A)', 0.2);
  const cal = o.cal || ['MAR', '1987']; calendar(1020, 170, 0.9, cal[0], cal[1]);
  clock(760, 130, 40, 4, (t * 1) % 60); { const a = (Math.floor(t) % 60) / 60 * Math.PI * 2 - Math.PI / 2; line(760, 130, 760 + Math.cos(a) * 34, 130 + Math.sin(a) * 34, 1.5, '#c0392b'); }
  rr(400, 200, 160, 110, 3); fs('#e8e2d0', 3); bigText(480, 222, 'CERTIFICATE', 12, '#555', 'center', 'Anton'); circ(480, 270, 16); fs('#c9a24a', 2);
  rr(1110, 300, 130, 260, 4); fs('#6a6e66', 3); for (let i = 0; i < 3; i++) { rr(1122, 316 + i * 80, 106, 66, 3); fs(null, 2); rr(1160, 340 + i * 80, 30, 8, 2); fs('#c9c9c9', 1.5); }
  if (o.kettle !== false) ks_kettle(1170, 300, 0.7, t, 1);
  if (o.behind) o.behind();
  if (o.latif !== null) { const p = Object.assign({ x: 640, y: 528, s: 0.95, pose: 'sit', face: 1, t, eyes: 'worry' }, o.latif || {}); ks_latif(p); }
  rr(320, 500, 640, 22, 4); fs('#6a4a30'); rr(336, 522, 608, 200, 3); fs('#4e3624'); for (const k of [0, 1]) { rr(360 + k * 400, 540, 160, 70, 3); fs(null, 2); circ(440 + k * 400, 575, 5); fs('#c9a24a', 1.5); }
  ks_billPile(410, 500, 0.9, o.bills ?? 0.5, t); ks_intray(520, 500, 0.55, o.intray ?? 3, t); ks_calc(735, 500, 0.85, o.tape || 0, t, o.calcText || ''); phone(880, 492, 0.6);
  deskLamp(380, 500, 0.55, 1, 1);
  if (o.front) o.front();
}
// ======================================================================================================================
// DESK (top-down green desk under a lamp; the narrator's insert stage) + its props
// ======================================================================================================================
function ks_desk(t, lamp = true) {
  deskTop('#2f5a45', t, lamp);
  for (let i = 0; i < 16; i++) { const y = 660 - ((t * 14 + rnd(i + 5) * 600) % 600), x = 160 + rnd(i) * 960 + Math.sin(t * 0.4 + i) * 30; circ(x, y, 1.5 + rnd(i + 2) * 2); fs(`rgba(255,235,190,${0.3 * Math.sin(Math.PI * (660 - y) / 600)})`, 0); }
}
function ks_hand(x, y, ang, s = 1, sleeve = '#2c3f63', cuff = null, skin = SKIN) {   // a mitten hand coming in from off the desk (sleeve along +y before rotation)
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(ang); rr(-26, 30, 52, 400, 18); fs(sleeve);
  if (cuff) { rr(-30, 26, 60, 26, 8); fs(cuff, 2.5); } circ(0, 0, 36); fs(skin, 3); ell(-30, 6, 13, 20, 0.4); fs(skin, 3); X.restore();
}
function ks_pencil(x, y, ang = -0.6, s = 1) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); poly([[0, 0], [22, -9], [22, 9]]); fs('#f0d9a8', 2.5); poly([[0, 0], [8, -3], [8, 3]]); fs('#333', 0); rr(22, -9, 200, 18, 2); fs('#f2c14e', 2.5); rr(222, -9, 26, 18, 3); fs('#e88a8a', 2.5); X.restore(); }
function ks_ledger(x, y, s = 1, o = {}) {   // open ledger: left page = the column headed STOLEN (o.rows [[label, amount]...], o.rowsU 0..1), right page o.right()
  X.save(); X.translate(x, y); X.scale(s, s); ks_shadow(0, 0, 760, 460);
  rr(-380, -230, 760, 460, 10); fs('#5a2e22'); rr(-366, -218, 366, 436, 4); fs('#f2ecd8', 2.5); rr(0, -218, 366, 436, 4); fs('#f2ecd8', 2.5); line(0, -218, 0, 218, 4, 'rgba(0,0,0,.4)');
  for (let i = 0; i < 11; i++) { line(-350, -150 + i * 34, -16, -150 + i * 34, 1.5, 'rgba(60,110,160,.3)'); line(16, -150 + i * 34, 350, -150 + i * 34, 1.5, 'rgba(60,110,160,.3)'); }
  line(-100, -200, -100, 210, 1.5, 'rgba(200,60,60,.35)');
  bigText(-183, -186, o.title || 'STOLEN', 32, '#a8322a', 'center', 'Anton'); if (o.rightTitle) bigText(183, -186, o.rightTitle, 32, '#2f6b3a', 'center', 'Anton');
  (o.rows || []).forEach(([a, b], i) => { const k = clamp((o.rowsU ?? 1) * (o.rows.length) - i); if (k <= 0) return; bigText(-340, -132 + i * 34, a.slice(0, Math.ceil(a.length * k)), 20, '#333', 'left'); if (b && k >= 1) bigText(-24, -132 + i * 34, b, 20, '#a8322a', 'right'); });
  if (o.right) o.right(); X.restore();
}
function ks_tagProp(x, y, text, s = 1, rot = 0, col = '#e8d6a8') {   // a manila key tag on a string (box keys, evidence tags)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.beginPath(); X.moveTo(-70, -30); X.lineTo(60, -30); X.lineTo(80, 0); X.lineTo(60, 30); X.lineTo(-70, 30); X.closePath(); fs(col, 2.5);
  circ(58, 0, 7); fs('#c9b080', 2); X.beginPath(); X.moveTo(64, 0); X.quadraticCurveTo(110, -20, 140, 10); X.lineWidth = 2; X.strokeStyle = '#8a7a5a'; X.stroke(); ks_fit(-8, 2, text, 110, 22, '#2a2a2a', 'Anton'); X.restore();
}
function ks_paperHouse(x, y, s = 1, col = '#e8dcc0') {   // a little folded paper house standing on the desk (money comparisons)
  X.save(); X.translate(x, y); X.scale(s, s); ell(4, 4, 46, 10); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-34, -46, 68, 46, 2); fs(col, 2.5); poly([[-42, -46], [0, -82], [42, -46]]); fs('#a8322a', 2.5); line(0, -82, 0, -46, 1.5, 'rgba(0,0,0,.25)');
  rr(-9, -24, 18, 24, 2); fs('#5a4636', 2); rr(14, -38, 12, 12, 1); fs('#a9c0d4', 1.5); rr(-26, -38, 12, 12, 1); fs('#a9c0d4', 1.5); X.restore();
}
function ks_news(x, y, s, rot, head1, head2 = '', sub = '', mast = 'THE LAMPLIGHT GAZETTE') {   // our own invented newspaper (never a real masthead)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 340, 440, 0.35);
  rr(-170, -220, 340, 440, 3); fs('#efeadb'); bigText(0, -194, mast, 22, '#333', 'center', 'Anton'); line(-150, -172, 150, -172, 2); bigText(0, -162, 'LONDON · 1987', 10, '#666');
  ks_fit(0, -122, head1, 310, 52, '#111', 'Anton'); if (head2) ks_fit(0, -68, head2, 310, 52, '#111', 'Anton');
  const y0 = head2 ? -30 : -76; if (sub) ks_fit(0, y0, sub, 300, 20, '#333');
  rr(-150, y0 + 20, 140, 110, 2); fs('#c9c2ae', 2); for (let i = 0; i < 7; i++) line(10, y0 + 24 + i * 16, 150, y0 + 24 + i * 16, 3, 'rgba(0,0,0,.3)');
  for (let i = 0; i < 5; i++) line(-150, y0 + 150 + i * 18, 150, y0 + 150 + i * 18, 3, 'rgba(0,0,0,.3)'); X.restore();
}
function ks_wire(x, y, s, rot, lines, u = 1, t = 0) {   // a 1987 teleprinter news-wire strip: perforated edges, typed caps lines, typing on with u
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); const n = lines.length, h = 60 + n * 34; ks_shadow(0, h / 2 - 30, 520, h, 0.3);
  rr(-260, -30, 520, h, 2); fs('#f6efd2', 2.5); for (let i = 0; i < h / 20; i++) { circ(-246, -20 + i * 20, 4); fs('#3a5a45', 0); circ(246, -20 + i * 20, 4); fs('#3a5a45', 0); }
  bigText(-226, -6, 'UPI  LONDON', 16, '#555', 'left', KS_TYPE); const tot = lines.join('').length; let left = Math.floor(tot * clamp(u));
  lines.forEach((l, i) => { const k = Math.max(0, Math.min(l.length, left)); left -= l.length; bigText(-226, 28 + i * 34, l.slice(0, k), 20, '#1d1d22', 'left', KS_TYPE); if (k > 0 && k < l.length && Math.sin(t * 20) > 0) { X.font = `bold 20px ${KS_TYPE}`; rr(-226 + X.measureText(l.slice(0, k)).width + 2, 18 + i * 34, 10, 20, 0); fs('#1d1d22', 0); } });
  X.restore();
}
function ks_bill(x, y, s = 1, rot = 0, o = {}) {   // a red FINAL DEMAND bill
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 280, 360, 0.3); rr(-140, -180, 280, 360, 3); fs('#fbf6ee', 2.5);
  rr(-120, -160, 240, 50, 3); fs('#c0392b', 2); bigText(0, -135, o.head || 'FINAL DEMAND', 30, '#fff', 'center', 'Anton');
  for (let i = 0; i < 6; i++) line(-110, -80 + i * 26, 110 - (i % 3) * 30, -80 + i * 26, 3, 'rgba(0,0,0,.22)');
  rr(-110, 90, 220, 50, 3); fs('#f2d0c8', 2); bigText(0, 115, o.amount || 'PAY NOW', 24, '#a8322a', 'center', 'Anton'); X.restore();
}
function ks_passport(x, y, s = 1, rot = 0, open = 0) {   // an Italian passport: burgundy, a gold crest (a star in a cog wheel, simplified)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 220, 300, 0.35);
  rr(-110, -150, 220, 300, 10); fs('#6a1a26', 3); bigText(0, -110, 'REPUBBLICA ITALIANA', 13, '#e3c26a', 'center', 'Anton'); bigText(0, 112, 'PASSAPORTO', 22, '#e3c26a', 'center', 'Anton');
  X.save(); X.translate(0, 0); circ(0, 0, 44); X.lineWidth = 4; X.strokeStyle = '#e3c26a'; X.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; rr(Math.cos(a) * 44 - 5, Math.sin(a) * 44 - 5, 10, 10, 2); fs('#e3c26a', 0); }
  X.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 11 : 26; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); fs('#e3c26a', 0); X.restore();
  if (open > 0) { X.save(); X.globalAlpha = clamp(open); rr(-104, -144, 208, 288, 6); fs('#efe8d4', 2); rr(-90, -120, 80, 100, 3); fs('#c9c2ae', 2); for (let i = 0; i < 6; i++) line(10, -110 + i * 20, 90, -110 + i * 20, 3, 'rgba(0,0,0,.25)'); X.restore(); }
  X.restore();
}
function ks_printCard(x, y, s = 1, rot = 0, o = {}) {   // a fingerprint card: ten boxes, one print glowing (o.glow), o.label
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 420, 280, 0.35); rr(-210, -140, 420, 280, 4); fs('#fbf8ee', 2.5);
  bigText(-190, -116, o.label || 'FINGERPRINTS', 18, '#333', 'left', 'Anton'); line(-190, -100, 190, -100, 2, 'rgba(0,0,0,.3)');
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const bx = -190 + i * 78, by = -86 + r * 104; rr(bx, by, 70, 92, 2); fs(null, 1.5);
    const one = r === 0 && i === 1; X.save(); X.translate(bx + 35, by + 50); for (let k = 0; k < 6; k++) { ell(0, 0, 6 + k * 4, 9 + k * 5); X.lineWidth = 1.8; X.strokeStyle = one && o.glow ? `rgba(40,120,170,${0.6 + 0.4 * o.glow})` : 'rgba(40,40,50,.55)'; X.stroke(); } X.restore();
    if (one && o.glow) glow(bx + 35, by + 50, 70, 'rgba(120,220,255,A)', 0.45 * o.glow); }
  X.restore();
}
function ks_file(x, y, s, rot, open, t, o = {}) {   // the case file (same look as the Brink's-Mat end card); o.tab = text on the tab; open slides the cover down
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 560, 400, 0.4);
  rr(-280, -230, 220, 40, 8); fs('#b8975a'); if (o.tab) ks_fit(-170, -212, o.tab, 200, 15, '#3a2a10', KS_TYPE);
  rr(-280, -200, 560, 400, 8); fs('#b8975a'); rr(-266, -186, 532, 372, 4); fs('#f4efe2', 0);
  for (let i = 0; i < 9; i++) line(-240, -150 + i * 34, 240 - (i % 3) * 40, -150 + i * 34, 3, 'rgba(0,0,0,.2)');
  if (o.inside) o.inside();
  X.save(); X.translate(0, 330 * ease(open)); rr(-280, -200, 560, 400, 8); fs('#d9b97a'); bigText(0, 120, 'CASE FILE', 30, '#5a4020'); line(-200, 150, 200, 150, 2, 'rgba(0,0,0,.3)');
  if (o.stamp !== false) { X.save(); X.translate(0, -20); X.rotate(-0.1); rr(-210, -40, 420, 80, 8); X.lineWidth = 6; X.strokeStyle = '#c0392b'; X.stroke(); bigText(0, 2, o.stampText || 'KNIGHTSBRIDGE, 1987', 46, '#c0392b', 'center', 'Anton'); X.restore(); }
  X.restore(); X.restore();
}
function ks_shopModel(x, y, s = 1, t = 0) {   // a little paper model of the shopfront opposite Harrods (front-on cut-out on a card stand)
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, 6, 190, 18); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-170, -260, 340, 260, 3); fs('#a8644c', 3); rr(-170, -120, 340, 120, 2); fs('#1f3a48', 3); rr(-160, -112, 320, 24, 2); fs('#14262f', 2); ks_fit(0, -100, 'SAFE DEPOSIT CENTRE', 300, 16, '#e3c26a', 'Anton');
  rr(-24, -82, 48, 82, 2); fs('#2a4555', 2); rr(-150, -80, 110, 60, 2); fs('#2a4555', 2); rr(40, -80, 110, 60, 2); fs('#2a4555', 2);
  for (let i = 0; i < 3; i++) { rr(-140 + i * 100, -230, 80, 70, 2); fs('#ece6d6', 2); rr(-132 + i * 100, -222, 64, 54, 1); fs('#6f8a9a', 1.5); }
  rr(-180, -4, 360, 12, 3); fs('#f4efe2', 2); X.restore();
}
function ks_vaultIcon(x, y, s = 1, u = 1, lit = 0, t = 0) {   // a little round vault-door icon popping up on a map (u pops it in, lit makes it glow)
  if (u <= 0) return; const k = easeOutBack(clamp(u)); X.save(); X.translate(x, y); X.scale(s * k, s * k);
  if (lit) glow(0, 0, 70, 'rgba(255,214,120,A)', 0.7 * lit); circ(0, 0, 24); fs(lit ? '#f2c14e' : '#9aa0aa', 3); circ(0, 0, 16); fs(null, 2);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + t * 0.5; line(0, 0, Math.cos(a) * 11, Math.sin(a) * 11, 3); } circ(0, 0, 4); fs('#c9a24a', 1.5); X.restore();
}
// ======================================================================================================================
// FLYING SQUAD (adapted from Brink's-Mat law_squad / law_boardCU / law_ph)
// ======================================================================================================================
function ks_boardSmall(o = {}) {
  rr(430, 110, 420, 270, 6); fs('#8a6a44', 5); if (o.title) { rr(540, 92, 200, 34, 3); fs('#f4efe2', 2.5); ks_fit(640, 109, o.title, 186, 20, '#7a1f1f', 'Anton'); }
  const ph = [[490, 170], [560, 175], [630, 168], [700, 176], [780, 170], [520, 300], [640, 300], [760, 305]];
  ph.forEach(([x, y], i) => { photo(x, y, 52, 64, (cx, cy) => { circ(0, cy - 12, 14); fs(SKIN, 1.5); }, (rnd(i) - 0.5) * 0.2); pin(x, y - 22); });
  stringLine([[700, 176], [640, 300], [760, 305]], '#c0392b');
}
function ks_officeDesk(x, y, t, f, o = {}) {
  rr(x - 170, y, 340, 20, 3); fs('#5a4030'); rr(x - 160, y + 20, 320, 120, 3); fs('#3e2c20'); for (const k of [-1, 1]) { rr(x + k * 80 - 50, y + 36, 100, 40, 3); fs(null, 2); circ(x + k * 80, y + 56, 4); fs('#c9a24a', 1.5); }
  paper(x - 40 * f, y - 4, 120, 18, 0.03, 0); phone(x + 110 * f, y - 10, 0.7); ashtray(x - 110 * f, y - 4, 0.8, t + x);
  deskLamp(x + 40 * f, y, 0.7, 1, -f); if (o.mug) mug(x - 10 * f, y, 0.6, '');
  if (o.typewriter) { X.save(); X.translate(x + 20 * f, y); rr(-70, -50, 140, 50, 8); fs('#3a4a3a', 2.5); rr(-50, -86, 100, 40, 3); fs('#f4efe2', 2); for (let i = 0; i < 3; i++) line(-40, -76 + i * 10, 40, -76 + i * 10, 2, 'rgba(0,0,0,.3)'); X.restore(); }
}
function ks_squad(c, o = {}) {   // the Flying Squad office; desks at y=520 (people sit behind with seat y~560 or stand feet ~600)
  const t = c.t; room(470, '#213247', '#171d28'); X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(-200, 380, W + 400, 90);
  windowFrame(900, 120, 150, 170, '#0e1830', t); for (let i = 0; i < 12; i++) { const yy = 120 + ((t * 300 + i * 37) % 170); line(905 + (i * 31) % 140, yy, 901 + (i * 31) % 140, yy + 12, 1.5, 'rgba(190,205,230,.5)'); }
  if (o.board !== false) ks_boardSmall({ title: o.title });
  rr(110, 130, 220, 170, 4); fs('#3a3a30', 4); bigText(220, 150, 'ROTA', 18, CREAM); for (let r = 0; r < 4; r++) line(130, 180 + r * 28, 310, 180 + r * 28, 2, 'rgba(240,230,200,.4)');
  if (o.cal) calendar(1180, 200, 0.75, o.cal[0], o.cal[1]); else clock(1180, 200, 36, 10, (t * 20) % 60);
  stripLight(640, 26, 460, t, 1);
  rr(40, 360, 110, 190, 4); fs('#5a5e66', 3); for (let i = 0; i < 3; i++) { rr(50, 372 + i * 58, 90, 48, 3); fs(null, 2); rr(80, 390 + i * 58, 30, 8, 2); fs('#c9c9c9', 1.5); }
  if (o.behind) o.behind();
  ks_officeDesk(300, 520, t, 1, { mug: 1, typewriter: 1 }); ks_officeDesk(980, 520, t, -1);
  if (o.front) o.front();
}
function ks_ph(x, y, kind, label, rot = 0, s = 1, o = {}) {   // a photo pinned to the board: kind 'face' (o.p person look), 'sil', 'q', 'key', 'print', 'car', 'place'
  X.save(); X.translate(x, y); X.scale(s, s);
  photo(0, 0, 170, 210, (cx, cy) => {
    if (kind === 'key') { X.fillStyle = '#8f9aa6'; X.fillRect(-90, -120, 180, 240); X.save(); X.rotate(-0.5); circ(-30, 0, 30); fs('#c9a24a', 4); circ(-30, 0, 11); fs('#8f9aa6', 3); rr(-2, -8, 80, 16, 3); fs('#c9a24a', 3); rr(50, 8, 10, 18, 2); fs('#c9a24a', 3); X.restore(); return; }
    if (kind === 'sil') { X.fillStyle = '#9aa4ae'; X.fillRect(-90, -120, 180, 240); rr(-50, 20, 100, 120, 30); fs('#1e2230', 0); circ(0, -16, 40); fs('#1e2230', 0); return; }
    if (kind === 'q') { X.fillStyle = '#d8d0bc'; X.fillRect(-90, -120, 180, 240); bigText(0, -5, '?', 120, '#7a1f1f', 'center', 'Anton'); return; }
    if (kind === 'print') { X.fillStyle = '#e8e2d0'; X.fillRect(-90, -120, 180, 240); for (let k = 0; k < 8; k++) { ell(0, -10, 8 + k * 6, 12 + k * 7); X.lineWidth = 2.2; X.strokeStyle = 'rgba(30,30,40,.6)'; X.stroke(); } return; }
    if (kind === 'car') { X.fillStyle = '#9fb0bc'; X.fillRect(-90, -120, 180, 240); car(0, 30, 0.8, 1, '#c0392b'); return; }
    if (kind === 'place') { X.fillStyle = '#a8644c'; X.fillRect(-90, -120, 180, 240); rr(-70, -10, 140, 110, 2); fs('#1f3a48', 2); rr(-14, 30, 28, 70, 2); fs('#2a4555', 2); return; }
    person(Object.assign({ x: 0, y: 150, s: 0.7, mouth: '', col: '#4a4f5a', hair: 'short' }, o.p || {}));
  }, rot, label);
  pin(0, -86); X.restore();
  if (o.out) tag(x, y + 128 * s, o.out, o.outU === undefined ? 1 : o.outU, 17, '#7a1f1f');
}
function ks_board(c, o = {}) {   // the photo board close-up: cork fills the frame; pin photos with ks_ph and strings with stringLine
  X.fillStyle = '#8a6a44'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 260; i++) { circ(rnd(i) * W, rnd(i + 7) * H, 2); fs('rgba(0,0,0,.12)', 0); }
  glow(640, 200, 700, 'rgba(255,214,140,A)', 0.11 + 0.03 * Math.sin(c.t * 2.3));
  if (o.title) { X.save(); X.translate(640, 70); X.rotate(-0.02); rr(-200, -30, 400, 60, 3); fs('#f4efe2', 3); ks_fit(0, 2, o.title, 370, 34, '#7a1f1f', 'Anton'); X.restore(); }
  X.strokeStyle = 'rgba(220,220,230,.16)'; X.lineWidth = 8; X.beginPath(); for (let i = 0; i < 40; i++) { const yy = 760 - i * 18, xx = 60 + Math.sin(c.t * 1.5 + i * 0.25) * (8 + i * 1.2) + i * 3; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke();
  if (o.front) o.front();
}
// ======================================================================================================================
// OLD BAILEY (adapted from law_bailey / law_dock / law_judge / law_witBox): judge high centre, dock screen RIGHT, jury screen LEFT
// ======================================================================================================================
function ks_wood(x, y, w, h, col = '#6a4a30') { rr(x, y, w, h, 4); fs(col); for (let i = 1; i < w / 60; i++) { rr(x + i * 60 - 50, y + 12, 40, h - 24, 3); fs(null, 2); } }
const KS_DEF = { viccei: Object.assign({}, KS_CAST.viccei), latif: Object.assign({}, KS_CAST.latif, { col: '#3a3e4a', col2: '#f3f1ea' }),
  x1: { hair: 'short', col: '#454a52', col2: '#e8e2d3', tie: '#333' }, x2: { hair: 'bald', col: '#55504a', col2: '#e8e2d3', tie: '#333' }, x3: { hair: 'side', hairCol: '#222', col: '#3d3d48', col2: '#e8e2d3', tie: '#333' },
  x4: { hair: 'curly', hairCol: '#2a2018', col: '#4a4038', col2: '#e8e2d3', tie: '#333' }, x5: { hair: 'grey', col: '#5a5246', col2: '#e8e2d3', tie: '#333' } };
function ks_def(id, o) { if (id === 'latif') { ks_latif(Object.assign({ col: '#3a3e4a', col2: '#f3f1ea' }, o)); return; } person(Object.assign({}, KS_DEF[id] || KS_DEF.x1, o)); }
function ks_judgeP(x, y, s, t, o = {}) { person(Object.assign({ x, y, s, hair: 'wig', robe: '#8a2020', col: '#8a2020', mouth: '', t, eyes: o.eyes || 'dot', face: 1 }, o)); }
function ks_flipCal(x, y, s, top, a, b, u) { const k = ease(u); calendar(x, y, s, top, k < 0.5 ? a : b);
  if (u > 0 && u < 1) { X.save(); X.translate(x, y - 28 * s); X.scale(1, Math.abs(Math.cos(k * Math.PI))); rr(-50 * s, 0, 100 * s, 88 * s * (k < 0.5 ? 1 : -1), 4); fs('#e8e0cc', 2); X.restore(); } }
function ks_bailey(c, o = {}) {   // o.dock = ids (e.g. ['viccei','latif','x1']), o.cal [top, big], o.flip [top,a,b,u], o.juryEyes, o.witness(), o.judge {}, o.door 0..1
  const t = c.t; room(470, '#4a3424', '#2a1e16'); X.fillStyle = '#3a281c'; X.fillRect(-200, -200, W + 400, 300);
  X.fillStyle = '#2a1c14'; X.fillRect(-200, 60, 560, 140);
  for (let i = 0; i < 5; i++) { if (i === 2) continue; circ(30 + i * 70, 150 + Math.sin(t * 1.3 + i) * 1.5, 22); fs([SKIN, '#e0b088', '#f3cfa8', '#d8a880', SKIN][i], 2); }
  circ(170, 148, 22); fs(SKIN, 2); X.save(); X.translate(205, 160); X.rotate(-0.2); rr(-22, -26, 44, 34, 2); fs('#f4efe2', 2); line(-10, -10 + Math.sin(t * 9) * 4, 8, -6, 2, '#555'); X.restore(); mitten(195 + Math.sin(t * 9) * 4, 162, SKIN);
  rr(-200, 175, 560, 22, 3); fs('#6a4a30');
  circ(640, 110, 54); fs('#c9a24a', 4); rr(612, 82, 56, 60, 12); fs('#8a2020', 3); circ(640, 108, 10); fs('#f2c14e', 2);
  clock(880, 110, 34, 11, (t * 10) % 60);
  if (o.flip) ks_flipCal(1150, 130, 0.9, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else calendar(1150, 130, 0.9, (o.cal || ['', ''])[0], (o.cal || ['', ''])[1]);
  ks_judgeP(640, 385, 0.8, t, o.judge || {}); ks_wood(430, 300, 420, 110, '#6a4a30'); rr(420, 292, 440, 14, 3); fs('#7a5a3a');
  for (let i = 0; i < 5; i++) person({ x: 80 + i * 62, y: 535, s: 0.55, col: ['#6a5a4a', '#4a5a6a', '#7a4a4a', '#5a6a4a', '#4a4a5a'][i], hair: ['bob', 'short', 'grey', 'side', 'long'][i], hairCol: ['#4a2a1a', '#222', '#999', '#6a4a2a', '#2a1a10'][i], face: 1, t: t + i, eyes: o.juryEyes || 'dot' });
  ks_wood(40, 470, 340, 120, '#5a3e28');
  if (o.witness) o.witness(); ks_wood(430, 470, 140, 100, '#5a3e28');
  (o.dock || []).forEach((id, i, a) => ks_def(id, { x: 1060 + (i - (a.length - 1) / 2) * 72, y: 505, s: 0.55, face: -1, t: t + i, eyes: 'dot' }));
  rr(900, 300, 320, 150, 3); X.fillStyle = 'rgba(180,210,230,.10)'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#2a1c14'; X.stroke(); for (let i = 1; i < 4; i++) line(900 + i * 80, 300, 900 + i * 80, 450, 3, '#2a1c14');
  if (o.door !== undefined) { rr(1200, 300, 40, 150, 2); fs('#1a120c', 2); rr(1200, 300, 40 * (1 - o.door), 150, 2); fs('#5a3e28', 2); }
  ks_wood(890, 440, 340, 140, '#5a3e28');
  rr(470, 590, 360, 20, 3); fs('#7a5a3a'); for (let i = 0; i < 4; i++) { rr(500 + i * 85, 560 - (i % 2) * 18, 50, 30 + (i % 2) * 18, 2); fs('#f4efe2', 2); }
  for (let i = 0; i < 2; i++) { X.save(); X.translate(560 + i * 180, 700); rr(-50, -60, 100, 120, 30); fs('#111'); circ(0, -80, 40); fs('#eeeae0', 3); X.restore(); }
  if (o.front) o.front();
}
function ks_dock(c, ids, o = {}) {   // dock close-up: panelled wall, glass screen, defendants (feet y=600, s 1.35), the rail; o.xs, o.p [overrides], o.cal, o.flip, o.after(i,x)
  const t = c.t; room(560, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 300, 6); fs(null, 3); }
  if (o.flip) ks_flipCal(1140, 130, 0.9, o.flip[0], o.flip[1], o.flip[2], o.flip[3]); else if (o.cal) calendar(1140, 130, 0.9, o.cal[0], o.cal[1]);
  ids.forEach((id, i) => { const x = (o.xs ? o.xs[i] : 640 + (i - (ids.length - 1) / 2) * 300); ks_def(id, Object.assign({ x, y: 600, s: 1.35, face: o.face || 1, t: t + i, eyes: 'dot' }, (o.p && o.p[i]) || {})); if (o.after) o.after(i, x); });
  X.fillStyle = 'rgba(180,210,230,.08)'; X.fillRect(-200, 0, W + 400, 520); for (let i = 0; i < 4; i++) line(i * 380 + 60, 0, i * 380 + 60, 520, 6, '#2a1c14');
  ks_wood(-200, 510, W + 400, 260, '#5a3e28'); rr(-200, 500, W + 400, 20, 3); fs('#7a5a3a');
  if (o.front) o.front();
}
function ks_judge(c, o = {}) {   // low angle on the judge (o = person overrides: eyes, mouth)
  const t = c.t; room(700, '#4a3424', '#2a1e16'); X.fillStyle = '#3a281c'; X.fillRect(-200, -200, W + 400, 320);
  circ(640, 100, 90); fs('#c9a24a', 5); rr(594, 54, 92, 100, 18); fs('#8a2020', 4); circ(640, 100, 16); fs('#f2c14e', 2);
  ks_judgeP(640, 800, 2.4, t, o); X.save(); X.translate(640, 560); poly([[-560, 200], [560, 200], [460, -20], [-460, -20]]); fs('#6a4a30', 5); rr(-480, -40, 960, 30, 6); fs('#7a5a3a', 4); X.restore();
  glow(640, 300, 500, 'rgba(255,214,140,A)', 0.15);
  if (o.front) o.front();
}
function ks_witBox(c, o = {}) {   // the witness box, front-on: o.who(x, y, s) draws the witness (default an unnamed man), o.grip
  const t = c.t; room(470, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 260, 6); fs(null, 3); }
  if (o.who) o.who(640, 640, 1.4); else person({ x: 640, y: 640, s: 1.4, face: 1, t, col: '#4a4f5a', col2: '#e8e2d3', tie: '#2b3a5a', hair: 'short', eyes: 'dot' });
  ks_wood(380, 500, 520, 260, '#5a3e28'); rr(370, 490, 540, 22, 4); fs('#7a5a3a');
  if (o.grip) for (const k of [-1, 1]) { const sq = Math.sin(t * 14) * 1.5; circ(640 + k * 90 + sq, 498, 11); fs(SKIN, 3); }
  if (o.front) o.front();
}
function ks_jury(c, o = {}) {   // the jury box close: two rows; o.eyes, o.foreman (0..1 stands with the verdict paper), o.text (on the paper)
  const t = c.t; room(470, '#4a3424', '#2a1e16'); for (let i = 0; i < 7; i++) { rr(i * 200 - 60, 120, 160, 260, 6); fs(null, 3); }
  const cols = ['#6a5a4a', '#4a5a6a', '#7a4a4a', '#5a6a4a', '#4a4a5a', '#7a6a5a'], hairs = ['bob', 'short', 'grey', 'side', 'long', 'curly'];
  for (let i = 0; i < 6; i++) person({ x: 200 + i * 176, y: 470, s: 0.62, pose: 'sit', face: 1, col: cols[(i + 3) % 6], hair: hairs[(i + 2) % 6], hairCol: '#3a2a1a', t: t + i + 10, eyes: o.eyes || 'dot' });
  ks_wood(60, 420, 1160, 70, '#4e3624');
  for (let i = 0; i < 6; i++) if (!(o.foreman !== undefined && i === 2)) person({ x: 180 + i * 186, y: 640, s: 0.8, pose: 'sit', face: 1, col: cols[i], hair: hairs[i], hairCol: '#4a2a1a', t: t + i, eyes: o.eyes || 'dot' });
  if (o.foreman !== undefined) { const up = ease(o.foreman); person({ x: 552, y: lerp(680, 640, up), s: 0.9, pose: 'carry', col: '#5a4a6a', hair: 'grey', t, hold: (x, y) => { rr(x - 50, y - 10, 100, 70, 4); fs('#f4efe2', 2); if (o.text) ks_fit(x, y + 25, o.text, 90, 14, '#222'); } }); }
  ks_wood(40, 560, 1200, 200, '#5a3e28');
  if (o.front) o.front();
}
// ======================================================================================================================
// PARLIAMENT: a Hansard page on the desk with a highlighter
// ======================================================================================================================
function ks_hansard(x, y, rot, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); ks_shadow(0, 0, 600, 460, 0.3); rr(-300, -230, 600, 460, 4); fs('#f4efe2'); line(0, -230, 0, 230, 2, 'rgba(0,0,0,.2)');
  bigText(-150, -200, 'COMMONS DEBATES', 18, '#333'); bigText(150, -200, o.year || '1988', 18, '#333');
  for (let i = 0; i < 12; i++) { line(-280, -160 + i * 30, -30 - (i % 3) * 20, -160 + i * 30, 3, 'rgba(0,0,0,.25)'); if (i !== 6) line(20, -160 + i * 30, 280 - (i % 4) * 16, -160 + i * 30, 3, 'rgba(0,0,0,.25)'); }
  if (o.hi !== undefined) { X.fillStyle = 'rgba(255,240,60,.55)'; X.fillRect(20, -160 + 6 * 30 - 12, 260 * clamp(o.hi), 24); }
  if (o.line) ks_fit(150, -160 + 6 * 30, o.line, 250, 18, '#333'); else line(20, -160 + 6 * 30, 270, -160 + 6 * 30, 3, 'rgba(0,0,0,.3)');
  X.restore();
}
function ks_commons(t, o = {}) {   // o.hi 0..1 (the highlighter runs along line 7 of the right column), o.zoom (1 = whole page, 2 = close on the line), o.year, o.line
  ks_desk(t); deskLamp(1120, 640, 1.2, 1, -1);
  const z = o.zoom || 1; X.save(); if (z !== 1) ks_cam(lerp(640, 790, clamp(z - 1)), lerp(360, 380, clamp(z - 1)), z); ks_hansard(640, 360, -0.03, o);
  if (o.hi !== undefined && o.hi > 0 && o.hi < 1.05) { const hx = 640 + 20 + 260 * clamp(o.hi); X.save(); X.translate(hx, 368); X.rotate(0.5); rr(-16, -150, 32, 130, 8); fs('#f2e040', 3); rr(-12, -24, 24, 26, 3); fs('#c8b020', 2); X.restore(); }
  X.restore(); if (o.front) o.front();
}
// ======================================================================================================================
// MAPS
// ======================================================================================================================
const KS_EU = {
  gb: [[300, 60], [350, 50], [372, 110], [360, 160], [395, 200], [410, 250], [430, 300], [418, 335], [380, 350], [330, 360], [290, 372], [310, 330], [330, 300], [300, 270], [318, 230], [300, 190], [280, 140], [292, 100]],
  irl: [[200, 180], [250, 168], [262, 230], [240, 280], [198, 290], [180, 240]],
  eu: [[440, 360], [480, 345], [560, 320], [640, 280], [720, 250], [800, 210], [900, 190], [1050, 160], [1320, 140], [1320, 520], [1200, 540], [1120, 600], [1080, 560], [1010, 500], [950, 470], [880, 468], [820, 480], [760, 505], [700, 540], [620, 560], [570, 550], [530, 600], [480, 700], [300, 740], [200, 700], [190, 610], [230, 545], [330, 520], [400, 500], [425, 450], [400, 410]],
  it: [[820, 480], [880, 468], [930, 500], [962, 560], [1010, 610], [1062, 640], [1052, 668], [1012, 660], [992, 700], [962, 690], [935, 640], [882, 600], [842, 560], [812, 520]],
  isl: [[[955, 708], [1000, 700], [985, 730]], [[790, 570], [805, 565], [806, 600], [792, 602]], [[780, 620], [800, 618], [800, 670], [782, 672]]],
  places: { London: [400, 318], Ascoli: [945, 548], Teramo: [952, 566], Rome: [880, 588], Paris: [500, 400], Milan: [835, 492], Zurich: [760, 440] } };
function ks_mapEU(t, o = {}) {
  X.fillStyle = '#9fc2d2'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 16; i++) line(-200, i * 60, W + 200, i * 60, 1, 'rgba(255,255,255,.15)');
  for (const sh of [KS_EU.eu, KS_EU.it, KS_EU.gb, KS_EU.irl, ...KS_EU.isl]) { poly(sh); fs('#eadfbf', 3); }
  line(760, 470, 950, 470, 3, 'rgba(120,100,80,.25)');
  if (o.labels !== false) { bigText(330, 250, 'BRITAIN', 22, 'rgba(60,50,40,.55)', 'center', 'Anton'); bigText(900, 330, 'EUROPE', 30, 'rgba(60,50,40,.4)', 'center', 'Anton'); X.save(); X.translate(925, 590); X.rotate(0.85); bigText(0, 0, 'ITALY', 22, 'rgba(60,50,40,.55)', 'center', 'Anton'); X.restore(); }
  for (let i = 0; i < 4; i++) { const x = ((t * 14 + i * 360) % 1600) - 200, y = 110 + i * 150; ell(x, y, 80, 20); X.fillStyle = 'rgba(255,255,255,.22)'; X.fill(); }
  return n => KS_EU.places[n];
}
const KS_LDN = { Bayswater: [430, 170], 'Park Lane': [912, 260], Knightsbridge: [560, 430], Belgravia: [700, 540], 'Baker Street': [840, 110], Harrods: [540, 470], 'Hyde Park': [620, 280], Mayfair: [1050, 330] };
function ks_mapLondon(t, o = {}) {   // a simple paper London map: Hyde Park, the Thames, the main roads; place(name) -> [x,y]
  X.fillStyle = '#3a2618'; X.fillRect(-200, -200, W + 400, H + 400);
  rr(70, 30, 1140, 660, 8); fs('#efe4c6', 3); X.save(); rr(70, 30, 1140, 660, 8); X.clip();
  for (let i = 0; i < 22; i++) line(70 + i * 56, 30, 70 + i * 56, 690, 1, 'rgba(120,100,70,.12)'); for (let i = 0; i < 13; i++) line(70, 30 + i * 56, 1210, 30 + i * 56, 1, 'rgba(120,100,70,.12)');
  rr(330, 200, 560, 170, 30); fs('#9fc58a', 2.5); for (let i = 0; i < 26; i++) { circ(350 + rnd(i) * 520, 215 + rnd(i + 9) * 140, 8); fs('#7fae6e', 0); }
  X.beginPath(); X.moveTo(470, 300); X.quadraticCurveTo(560, 270, 640, 300); X.lineWidth = 12; X.strokeStyle = '#8fbcd4'; X.stroke();
  X.beginPath(); X.moveTo(40, 660); X.bezierCurveTo(300, 600, 500, 700, 700, 640); X.bezierCurveTo(900, 590, 1000, 520, 1260, 560); X.lineWidth = 40; X.strokeStyle = '#8fbcd4'; X.stroke();
  const road = (pts, w = 10) => { X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.lineWidth = w + 4; X.strokeStyle = 'rgba(80,60,40,.5)'; X.stroke(); X.lineWidth = w; X.strokeStyle = '#fbf6e6'; X.stroke(); };
  road([[70, 190], [1210, 190]]); road([[890, 60], [890, 620]]); road([[330, 380], [560, 420], [700, 390], [890, 380]]); road([[560, 420], [520, 560], [440, 680]]); road([[700, 390], [760, 560]]); road([[840, 30], [840, 190]], 8); road([[100, 400], [330, 380]]);
  X.restore();
  if (o.labels !== false) for (const n of ['Bayswater', 'Knightsbridge', 'Belgravia', 'Park Lane', 'Hyde Park', 'Baker Street', 'Mayfair']) { if (o.only && !o.only.includes(n)) continue; const [x, y] = KS_LDN[n]; bigText(x, y + 34, n.toUpperCase(), 18, 'rgba(60,45,30,.75)', 'center', 'Anton'); }
  bigText(1100, 660, 'THAMES', 18, 'rgba(40,80,110,.6)', 'center', 'Anton');
  return n => KS_LDN[n];
}
// ======================================================================================================================
// ITALY, NORTH LONDON, BAYSWATER
// ======================================================================================================================
function ks_scooter(x, y, s = 1, f = 1, col = '#7ab0a0', rider) { X.save(); X.translate(x, y); X.scale(s * f, s);
  wheel(-60, -22, 22); wheel(60, -22, 22); X.beginPath(); X.moveTo(-90, -40); X.quadraticCurveTo(-90, -96, -30, -90); X.lineTo(10, -50); X.lineTo(50, -50); X.lineTo(60, -130); X.lineTo(76, -130); X.lineTo(80, -40); X.closePath(); fs(col, 2.5);
  rr(-80, -104, 60, 14, 6); fs('#3a2a22', 2); line(70, -130, 52, -150, 4); circ(84, -100, 7); fs('#f4e8b0', 2); X.restore();
  if (rider) rider(x, y); }
function ks_swallow(x, y, s, t, ph) { X.save(); X.translate(x, y); X.scale(s, s); const a = Math.sin(t * 9 + ph) * 0.5; X.fillStyle = '#1d2030'; X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(-14, -10 - a * 14, -30, -4 - a * 20); X.quadraticCurveTo(-14, -2, 0, 4); X.quadraticCurveTo(14, -2, 30, -4 - a * 20); X.quadraticCurveTo(14, -10 - a * 14, 0, 0); X.fill(); poly([[0, 2], [-6, 16], [0, 10], [6, 16]]); X.fill(); X.restore(); }
function ks_ascoli(t, o = {}) {   // a hill-town square: travertine paving, ochre houses, the bell tower, swallows; floor y=600
  const g = X.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, o.dusk ? '#e08a5a' : '#8fc0e0'); g.addColorStop(1, o.dusk ? '#f2d0a0' : '#f2e6c8'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, 800);
  X.fillStyle = '#9ab07a'; X.beginPath(); X.moveTo(-200, 330); X.quadraticCurveTo(200, 240, 500, 300); X.quadraticCurveTo(800, 350, 1100, 260); X.quadraticCurveTo(1300, 230, 1500, 290); X.lineTo(1500, 500); X.lineTo(-200, 500); X.closePath(); X.fill();
  X.fillStyle = '#7f9a66'; X.beginPath(); X.moveTo(-200, 380); X.quadraticCurveTo(300, 330, 700, 370); X.quadraticCurveTo(1000, 400, 1500, 350); X.lineTo(1500, 500); X.lineTo(-200, 500); X.closePath(); X.fill();
  // bell tower
  rr(820, 60, 120, 480, 2); fs('#e2cfa8', 3); rr(810, 50, 140, 24, 2); fs('#d2bc92', 2.5); poly([[810, 50], [880, -10], [950, 50]]); fs('#b8573a', 3);
  for (let r = 0; r < 2; r++) { X.beginPath(); X.moveTo(850, 160 + r * 120); X.lineTo(850, 120 + r * 120); X.arc(880, 120 + r * 120, 30, Math.PI, 0); X.lineTo(910, 160 + r * 120); X.closePath(); fs('#4a3a2a', 2.5); }
  X.save(); X.translate(880, 130); X.rotate(Math.sin(t * 2.2) * 0.25 * (o.bell ?? 1)); X.beginPath(); X.moveTo(-16, 22); X.quadraticCurveTo(-14, -4, 0, -6); X.quadraticCurveTo(14, -4, 16, 22); X.closePath(); fs('#c9a24a', 2); X.restore();
  clock(880, 380, 30, 4, (t * 3) % 60);
  // houses
  const hs = [[-60, 220, 300, '#d8a05a'], [230, 260, 260, '#e6c07a'], [480, 230, 320, '#c97a4a'], [960, 250, 380, '#dcae6a']];
  for (const [x, y, w, col] of hs) { rr(x, y, w, 600 - y, 2); fs(col, 3); rr(x - 10, y - 16, w + 20, 18, 2); fs('#a8573a', 2.5);
    for (let r = 0; r < 3; r++) for (let i = 0; i < Math.floor(w / 80); i++) { const wx = x + 24 + i * 80, wy = y + 30 + r * 90; if (wy > 500) continue; rr(wx, wy, 34, 54, 2); fs('#3a2a22', 2); rr(wx - 12, wy, 12, 54, 2); fs('#3f7a5a', 2); rr(wx + 34, wy, 12, 54, 2); fs('#3f7a5a', 2); } }
  X.beginPath(); X.moveTo(250, 330); X.quadraticCurveTo(360, 350, 470, 330); X.lineWidth = 2; X.strokeStyle = '#555'; X.stroke();
  for (let i = 0; i < 5; i++) { const px = 270 + i * 44, py = 334 + Math.sin(i / 4 * Math.PI) * 14; X.save(); X.translate(px, py); X.rotate(Math.sin(t * 1.6 + i) * 0.12); rr(-12, 0, 24, 34, 2); fs(['#f4f1ea', '#c0392b', '#3a6aa0', '#f4f1ea', '#f2c14e'][i], 2); X.restore(); }
  rr(560, 470, 100, 130, 40); fs('#4a3a2a', 3);
  // the square
  X.fillStyle = '#e4d8c0'; X.fillRect(-200, 540, W + 400, 300); for (let r = 0; r < 6; r++) line(-200, 560 + r * 30, W + 200, 560 + r * 30, 1.5, 'rgba(120,100,80,.25)'); for (let i = 0; i < 30; i++) line(i * 60 - 200 + (i % 2) * 20, 540, i * 70 - 340, 720, 1.5, 'rgba(120,100,80,.2)');
  for (let i = 0; i < 7; i++) { const a = t * 0.9 + i * 0.9, r = 90 + (i % 3) * 30; ks_swallow(880 + Math.cos(a) * r * 1.6, 120 + Math.sin(a) * r * 0.6, 0.7, t, i); }
  if (o.behind) o.behind();
  if (o.scooter !== false) { const sx = ((t * 220 + 300) % 2200) - 400; shadowAt(sx, 640, 140); ks_scooter(sx, 640, 0.8, 1, '#7ab0a0', (x, y) => person({ x: x - 10, y: y - 60, s: 0.5, pose: 'sit', face: 1, t, col: '#c0392b', hair: 'curly', hairCol: '#222' })); }
  if (o.chair !== false) { X.save(); X.translate(1150, 716); shadowAt(0, 0, 120); line(-34, 0, -30, -80, 5, '#2a2a2e'); line(34, 0, 30, -80, 5, '#2a2a2e'); line(30, -80, 34, -150, 5, '#2a2a2e'); rr(-44, -90, 88, 14, 5); fs('#c0392b', 2.5); rr(-6, -150, 46, 34, 8); fs('#c0392b', 2.5); X.restore(); }
  ks_sunWash(0.2);
  if (o.front) o.front();
}
function ks_policeCar(x, y, s, f, t, blue = 1) { car(x, y, s, f, '#eef0f2'); X.save(); X.translate(x, y); X.scale(s * f, s); rr(-90, -46, 180, 10, 0); fs('#2a5aa0', 0); rr(-14, -104, 28, 14, 4); fs('#3a6ad0', 2); X.restore();
  if (blue) { const on = Math.sin(t * 10) > 0; glow(x, y - 100 * s, 160 * s, 'rgba(60,110,255,A)', on ? 0.9 * blue : 0.2 * blue); } }
function ks_road(t, o = {}) {   // a wet north-London street at night: terraced houses, a street lamp, parked cars, drizzle, a cat on a wall; road floor y=620
  nightSky('#0b1120', '#1c2638', 0);
  for (let i = 0; i < 6; i++) { const x = -80 + i * 240; rr(x, 120, 230, 400, 2); fs(i % 2 ? '#3a3036' : '#342c32', 3); poly([[x - 6, 124], [x + 115, 70], [x + 236, 124]]); fs('#22262e', 3);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) { const lit = rnd(i * 4 + r * 2 + k) < 0.35; rr(x + 30 + k * 110, 160 + r * 130, 60, 80, 2); fs(lit ? '#e8c070' : '#1a2230', 2.5); if (lit) glow(x + 60 + k * 110, 200 + r * 130, 70, 'rgba(255,200,110,A)', 0.25); }
    rr(x + 90, 420, 50, 100, 2); fs(['#6a2a2a', '#2a3a5a', '#2a4a3a'][i % 3], 2.5); }
  rr(-200, 500, W + 400, 40, 0); fs('#4a4040', 2.5); for (let i = 0; i < 40; i++) line(-200 + i * 40, 500, -200 + i * 40, 540, 1.5, 'rgba(0,0,0,.3)');
  if (o.cat !== false) cat(330, 500, 0.7, t);
  rr(-200, 600, W + 400, 140, 0); fs('#2a2e36', 0); X.fillStyle = '#3a3a40'; X.fillRect(-200, 540, W + 400, 60);
  for (let i = 0; i < 9; i++) { ell(100 + i * 150, 660 + (i % 2) * 20, 50, 6); X.fillStyle = 'rgba(255,170,80,.12)'; X.fill(); }
  car(560, 600, 1.0, 1, '#4a5a6a'); car(1000, 600, 1.0, -1, '#6a3a2a');
  if (o.behind) o.behind();
  if (o.police !== undefined) ks_policeCar(o.police, 690, 1.15, -1, t, o.blue ?? 1);
  streetLamp(150, 600, t);
  if (o.blue && o.police === undefined) { const on = Math.sin(t * 10) > 0; glow(1300, 400, 600, 'rgba(60,110,255,A)', on ? 0.35 * o.blue : 0.08); }
  rain(t, 140, 0.3);
  if (o.front) o.front();
}
function ks_planeTree(x, y, s, t) { X.save(); X.translate(x, y); X.scale(s, s); rr(-16, -260, 32, 260, 10); fs('#9a8a6a', 3); for (let i = 0; i < 6; i++) { ell(-8 + (i % 3) * 8, -60 - i * 30, 8, 5); fs('#c8b890', 0); }
  for (let i = 0; i < 6; i++) { const a = i * 1.05, sw = Math.sin(t * 0.9 + i) * 6; circ(Math.cos(a) * 90 + sw, -300 + Math.sin(a) * 60, 90); fs(['#4a7a3a', '#5a8a44', '#3f6e34'][i % 3], 3); } X.restore(); }
function ks_hotel(t, o = {}) {   // a white stucco Bayswater hotel: columned porch, WHITES HOTEL, a doorman, plane trees; pavement feet y=600
  daySky('#9fc4dc', '#efe6cc');
  rr(160, 20, 960, 560, 2); fs('#f2efe6', 3); for (let r = 0; r < 4; r++) { rr(150, 130 + r * 100, 980, 10, 0); fs('#e2ddd0', 1.5); for (let i = 0; i < 7; i++) { rr(200 + i * 130, 50 + r * 100, 60, 70, 3); fs('#5f7b8c', 2.5); rr(196 + i * 130, 120 + r * 100, 68, 8, 2); fs('#e8e4d8', 1.5); } }
  rr(520, 330, 240, 30, 3); fs('#f8f6ee', 3); ks_fit(640, 346, 'WHITES HOTEL', 210, 24, '#2a3a4a', 'Anton');
  for (const x of [530, 730]) { rr(x, 360, 22, 210, 4); fs('#f8f6ee', 2.5); }
  rr(570, 400, 140, 170, 3); fs('#2a2e36', 2.5); glow(640, 480, 120, 'rgba(255,214,140,A)', 0.35);
  for (let i = 0; i < 3; i++) { rr(540 - i * 14, 570 + i * 10, 200 + i * 28, 10, 2); fs('#e2ddd0', 2); }
  for (let i = 0; i < 14; i++) { line(170 + i * 24, 600, 170 + i * 24, 520, 3, '#1d2026'); } line(160, 530, 500, 530, 4, '#1d2026'); for (let i = 0; i < 14; i++) { line(790 + i * 24, 600, 790 + i * 24, 520, 3, '#1d2026'); } line(780, 530, 1120, 530, 4, '#1d2026');
  for (let i = 0; i < 3; i++) ks_pigeon(250 + i * 70, 520, 0.5, t, i + 5);
  X.fillStyle = '#c9c1ae'; X.fillRect(-200, 590, W + 400, 50); rr(-200, 636, W + 400, 6, 0); fs('#9a9384', 1.5); X.fillStyle = '#4a4d55'; X.fillRect(-200, 642, W + 400, 120);
  if (o.behind) o.behind();
  if (o.doorman !== false) { shadowAt(800, 602, 70); person({ x: 800, y: 600, s: 0.56, face: -1, t, col: '#6a1f2a', col2: '#f4f1ea', hair: 'hat', hatCol: '#1a1a1a', badge: '#c9a24a', tache: 1, hairCol: '#5a4030' }); }
  car(1000, 712, 1.0, -1, '#2a3a4a');
  ks_planeTree(80, 610, 1.0, t); ks_planeTree(1220, 610, 1.05, t + 2);
  ks_sunWash(0.15);
  if (o.front) o.front();
}
