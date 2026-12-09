// LOOMIS FARGO (1997) — SHARED SETS, CAST & PROPS (prefix lf_)
// Native 1920x1080 HD output via R = 1920/1280 on standard 1280x720 flat.js screen coordinates.
const LF_CAST = {
  ghantt:   { col: '#243a62', col2: '#d5e0ee', tie: '#162038', badge: '#e8c448', hair: 'short', hairCol: '#4a3122', tache: 1, skin: '#efc098', legCol: '#1b2640', shoe: '#16161c' },
  kelly:    { col: '#2b6f78', col2: '#eef2f5', hair: 'bob', hairCol: '#6a3e24', skin: '#f2c7a2', legCol: '#243040', shoe: '#2b1e1a' },
  steve:    { col: '#5a5f6b', col2: '#d8d4c8', hair: 'side', hairCol: '#5b4330', skin: '#e8b992', legCol: '#2e384b', shoe: '#32261e' },
  steveRich:{ col: '#dcd1b8', col2: '#faf6ec', tie: '#8a2626', hair: 'side', hairCol: '#5b4330', skin: '#e8b992', legCol: '#cfc2a6', shoe: '#3a2216' },
  michelle: { col: '#8c4a64', col2: '#f4e8ee', hair: 'long', hairCol: '#a0723a', skin: '#f2c8a4', legCol: '#2b2430', shoe: '#3a222b' },
  mckinney: { col: '#1f222a', hair: 'short', hairCol: '#18181c', skin: '#cfa482', legCol: '#14161c', shoe: '#111' },
  officer:  { col: '#1f2f52', col2: '#c9d7e8', tie: '#111', hair: 'cap', badge: '#e0c25a', legCol: '#172038', shoe: '#111' },
  fbi:      { col: '#222836', col2: '#eef0f4', tie: '#7a2222', hair: 'short', hairCol: '#2d241e', legCol: '#181c26', shoe: '#111' },
  teller:   { col: '#3a5678', col2: '#ffffff', hair: 'bob', hairCol: '#3a281e', glasses: 1, skin: '#ecc09a', legCol: '#233044', shoe: '#1e1e24' },
  manager:  { col: '#4a4e5a', col2: '#f4f4f0', tie: '#28385a', hair: 'bald', glasses: 1, legCol: '#252830', shoe: '#1a1a1f' },
  judge:    { col: '#1b1d24', robe: '#15171e', hair: 'grey', glasses: 1, skin: '#e5b894' },
  neighbour:{ col: '#5b7256', col2: '#f0efe6', hair: 'curly', hairCol: '#5c4632', skin: '#ebb992' },
  helper:   { col: '#4a5568', col2: '#d5dbe6', hair: 'cap', hairCol: '#2c241d', skin: '#e6b892', legCol: '#242b38', shoe: '#18181e' },
};

const lf_ghantt   = (o={}) => person(Object.assign({}, LF_CAST.ghantt, o));
const lf_kelly    = (o={}) => person(Object.assign({}, LF_CAST.kelly, o));
const lf_steve    = (o={}) => person(Object.assign({}, o.rich ? LF_CAST.steveRich : LF_CAST.steve, o));
const lf_michelle = (o={}) => person(Object.assign({}, LF_CAST.michelle, o));
const lf_mckinney = (o={}) => person(Object.assign({}, LF_CAST.mckinney, o));
const lf_officer  = (o={}) => person(Object.assign({}, LF_CAST.officer, o));
const lf_fbiAgent = (o={}) => person(Object.assign({}, LF_CAST.fbi, o));
const lf_teller   = (o={}) => person(Object.assign({}, LF_CAST.teller, o));
const lf_manager  = (o={}) => person(Object.assign({}, LF_CAST.manager, o));
const lf_judge    = (o={}) => person(Object.assign({}, LF_CAST.judge, o));
const lf_neighbour= (o={}) => person(Object.assign({}, LF_CAST.neighbour, o));
const lf_helper   = (o={}) => person(Object.assign({}, LF_CAST.helper, o));

function lf_screen(fn) { X.save(); X.setTransform(R, 0, 0, R, 0, 0); fn(); X.restore(); }
function lf_tag(x, y, txt, u, sz = 28, bg) { lf_screen(() => tag(x, y, txt, u, sz, bg)); }
function lf_bub(x, y, txt, u, tx, ty, kind='say') {
  if (u <= 0) return;
  lf_screen(() => bubble(x, y, [txt], clamp(u), { tail: [tx, ty], kind }));
}
function lf_cu(c, d = 0.35, off = 0) { return (c.tc - off) / d; }
function lf_cam(cx, cy, z) { X.translate(640, 360); X.scale(z, z); X.translate(-cx, -cy); }
function lf_fit(x, y, txt, maxW, sz, col=CREAM, font='Hand') {
  X.font = `bold ${sz}px ${font}`;
  const w = X.measureText(txt).width;
  bigText(x, y, txt, w > maxW ? sz * maxW / w : sz, col, 'center', font);
}

// ---------- PROPS ----------
function lf_billStack(x, y, s=1, band='#e8c448', glowA=0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  if (glowA > 0) glow(0, 0, 56, 'rgba(90,235,130,A)', glowA);
  rr(-28, -14, 56, 28, 4); fs('#4ea860', 2.4);
  rr(-24, -10, 48, 20, 2); fs('#6cc47a', 1.5);
  rr(-8, -14, 16, 28, 1); fs(band, 1.8);
  circ(0, 0, 5); fs('#2d6b3c', 0);
  X.restore();
}

function lf_cashCube(x, y, w=110, h=86, glowA=0.22) {
  X.save(); X.translate(x, y);
  if (glowA > 0) glow(w/2, h/2, Math.max(w, h)*1.1, 'rgba(80,230,120,A)', glowA);
  rr(0, 0, w, h, 5); fs('#3d8b4e', 3);
  for (let yy = 12; yy < h - 6; yy += 14) line(4, yy, w - 4, yy, 2, '#245830');
  for (let xx = 28; xx < w - 12; xx += 34) { rr(xx - 6, 2, 12, h - 4, 1); fs('#e6c456', 1.4); }
  X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(4, 4, w - 8, 10);
  X.restore();
}

function lf_cashPile(x, y, n=14, s=1, glowA=0.25) {
  X.save(); X.translate(x, y); X.scale(s, s);
  if (glowA > 0) glow(0, -25, 160, 'rgba(70,235,120,A)', glowA);
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 4), col = i % 4;
    const ox = (col - 1.5) * 44 + (row % 2 ? 14 : -10) + Math.sin(i * 3.1) * 6;
    const oy = -row * 22;
    lf_billStack(ox, oy, 0.85, i % 3 === 0 ? '#e6c456' : '#f0e6c0', 0);
  }
  X.restore();
}

function lf_vanOpen(x, y, s=1, o={}) {
  // Rear three-quarter / open-back white Ford Econoline armored van
  X.save(); X.translate(x, y); X.scale(s, s);
  const sag = o.sag || 0;
  shadowAt(0, 6, 360, 0.45);
  // Tires
  rr(-135, -36, 46, 44, 10); fs('#1d2028', 3);
  rr(88, -36, 46, 44, 10); fs('#1d2028', 3);
  // Main body (sags lower when overloaded)
  X.save(); X.translate(0, sag);
  rr(-155, -245, 310, 220, 18); fs('#dde3ec', 3.5);
  rr(-145, -235, 290, 24, 6); fs('#c4cddb', 0);
  // Interior dark bay
  rr(-126, -210, 252, 168, 8); fs('#141926', 3);
  if (o.cash > 0) {
    const rows = Math.max(1, Math.round(o.cash * 4));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < 4; c++) {
        lf_cashCube(-116 + c * 58, -88 - r * 36, 54, 34, r === rows - 1 ? 0.14 : 0);
      }
    }
    glow(0, -110, 175, 'rgba(90,240,130,A)', 0.25 * o.cash);
  }
  // Open left & right doors
  if (o.open !== false) {
    poly([[-126, -210], [-206, -226], [-206, -34], [-126, -42]]); fs('#cfd7e3', 3);
    rr(-190, -196, 48, 56, 5); fs('#243046', 2.5);
    poly([[126, -210], [206, -226], [206, -34], [126, -42]]); fs('#cfd7e3', 3);
    rr(142, -196, 48, 56, 5); fs('#243046', 2.5);
  } else {
    line(0, -210, 0, -42, 3, INK);
    rr(-94, -192, 68, 52, 6); fs('#243046', 2.5);
    rr(26, -192, 68, 52, 6); fs('#243046', 2.5);
    rr(-14, -120, 28, 12, 4); fs('#5a6270', 2);
  }
  // Rear bumper & tail lights
  rr(-162, -40, 324, 22, 6); fs('#454c5a', 3);
  rr(-148, -72, 18, 26, 3); fs('#d43c34', 2);
  rr(130, -72, 18, 26, 3); fs('#d43c34', 2);
  if (o.tape) tag(0, -28, o.tape, 1, 18, '#e8d6a0');
  X.restore();
  X.restore();
}

function lf_sedanTrunk(x, y, s=1, o={}) {
  // Small 1990s passenger sedan with open overflowing trunk
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 6, 310, 0.42);
  rr(-118, -30, 42, 38, 10); fs('#1d2028', 3);
  rr(76, -30, 42, 38, 10); fs('#1d2028', 3);
  // Car body
  rr(-142, -112, 284, 88, 18); fs(o.col || '#6d7a8c', 3.5);
  poly([[-96, -112], [-64, -172], [68, -172], [104, -112]]); fs(o.col || '#6d7a8c', 3);
  poly([[-82, -116], [-56, -162], [58, -162], [86, -116]]); fs('#263348', 2.5);
  // Open trunk lid bouncing
  const lid = o.lid ?? 1;
  X.save(); X.translate(-90, -112); X.rotate(-0.95 * lid);
  rr(-80, -14, 86, 16, 5); fs('#7d8b9e', 3);
  X.restore();
  if (o.cash) lf_cashPile(-98, -96, o.cash, 0.72, 0.25);
  // Tail lights
  rr(-138, -86, 26, 20, 4); fs('#d43c34', 2);
  rr(112, -86, 26, 20, 4); fs('#d43c34', 2);
  X.restore();
}

function lf_bmw(x, y, s=1, t=0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 8, 340, 0.4);
  rr(-165, -78, 330, 66, 24); fs('#2568a8', 3.5);
  poly([[-75, -78], [-40, -122], [50, -122], [88, -78]]); fs('#89b8e6', 2.5);
  rr(-142, -56, 36, 16, 5); fs('#ffe594', 2);
  rr(112, -56, 38, 16, 5); fs('#d83a34', 2);
  for (const wx of [-98, 96]) { circ(wx, -16, 30); fs('#1c2028', 3); circ(wx, -16, 15); fs('#c4cdd9', 2); }
  glint(60, -96, 0.9, t);
  X.restore();
}

function lf_vhs(x, y, s=1, label='CAM 02') {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-96, -54, 192, 108, 8); fs('#20242e', 3.5);
  rr(-78, -22, 156, 48, 5); fs('#353b4a', 2.5);
  for (const rx of [-44, 44]) { circ(rx, 2, 20); fs('#e6e2d8', 2); circ(rx, 2, 7); fs('#20242e', 0); }
  rr(-70, -46, 140, 20, 3); fs('#f2ebd6', 1.8);
  bigText(0, -35, label, 16, INK, 'center', 'Hand');
  X.restore();
}

function lf_camRed(x, y, t=0, s=1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-12, -10, 24, 12, 3); fs('#3e4656', 2.5);
  X.rotate(0.28);
  rr(-24, 0, 74, 34, 6); fs('#c6cedb', 3);
  rr(46, 4, 16, 26, 3); fs('#262c38', 2.5);
  const blink = Math.sin(t * 5) > -0.2;
  circ(32, 16, 6); fs(blink ? '#ff332b' : '#5a1616', 1.5);
  if (blink) glow(32, 16, 36, 'rgba(255,48,40,A)', 0.65);
  X.restore();
}

function lf_house(x, y, s=1, col='#f0ead8', roof='#9a3b34') {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-26, -24, 52, 38, 3); fs(col, 2.2);
  poly([[-32, -22], [0, -48], [32, -22]]); fs(roof, 2.2);
  rr(-7, -8, 14, 22, 2); fs('#5c4030', 1.8);
  rr(-20, -14, 10, 10, 1); fs('#8cc0e8', 1.5);
  rr(10, -14, 10, 10, 1); fs('#8cc0e8', 1.5);
  X.restore();
}

function lf_scale(x, y, tilt=0, leftFn, rightFn) {
  X.save(); X.translate(x, y);
  rr(-90, 118, 180, 22, 8); fs('#b68c3a', 3);
  rr(-14, -90, 28, 210, 8); fs('#cfa34c', 3);
  circ(0, -92, 18); fs('#e8c266', 3);
  X.save(); X.translate(0, -92); X.rotate(tilt);
  line(-210, 0, 210, 0, 9, '#d8b055');
  for (const side of [-1, 1]) {
    const px = side * 200;
    X.save(); X.translate(px, 0); X.rotate(-tilt);
    line(0, 0, -44, 110, 3, '#c8a65a'); line(0, 0, 44, 110, 3, '#c8a65a');
    poly([[-66, 110], [66, 110], [50, 132], [-50, 132]]); fs('#d8b055', 3);
    if (side < 0 && leftFn) leftFn(0, 108);
    if (side > 0 && rightFn) rightFn(0, 108);
    X.restore();
  }
  X.restore();
  X.restore();
}

function lf_reels(x, y, t=0, s=1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-180, -110, 360, 220, 12); fs('#2d3340', 3.5);
  rr(-162, -92, 324, 128, 6); fs('#1c202a', 2.5);
  for (const rx of [-78, 78]) {
    X.save(); X.translate(rx, -28); X.rotate(t * 2.2);
    circ(0, 0, 52); fs('#c8ced8', 3);
    circ(0, 0, 28); fs('#262b36', 2);
    for (let k = 0; k < 3; k++) { const a = k * Math.PI * 2 / 3; line(Math.cos(a)*10, Math.sin(a)*10, Math.cos(a)*46, Math.sin(a)*46, 5, '#4c5362'); }
    circ(0, 0, 9); fs('#d8c068', 2);
    X.restore();
  }
  line(-78, 24, 78, 24, 3, '#523426');
  // Red REC lamp & VU meter
  rr(-140, 52, 110, 38, 4); fs('#151a22', 2);
  const vu = 0.5 + 0.42 * Math.abs(Math.sin(t * 8.5));
  line(-85, 84, -85 + (vu - 0.5) * 70, 58, 3, '#e84838');
  circ(120, 72, 10); fs(Math.sin(t * 6) > 0 ? '#ff3a2f' : '#641818', 2);
  if (Math.sin(t * 6) > 0) glow(120, 72, 32, 'rgba(255,60,45,A)', 0.55);
  X.restore();
}

function lf_cardProp(x, y, w, h, title, lines=[], accent='#2c3e5a', rot=0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-w/2+8, -h/2+10, w, h, 8); X.fill();
  rr(-w/2, -h/2, w, h, 8); fs('#f5efe0', 3);
  rr(-w/2, -h/2, w, 46, 8); fs(accent, 3);
  bigText(0, -h/2 + 24, title, 22, '#fff', 'center', 'Hand');
  lines.forEach((ln, i) => bigText(0, -h/2 + 78 + i * 34, ln, 22, INK, 'center', 'Hand'));
  X.restore();
}

function lf_cal(x, y, mon, day, s=1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-76, -86, 152, 172, 10); fs('#f6f1e2', 3.5);
  rr(-76, -86, 152, 48, 10); fs('#c83b32', 3.5);
  bigText(0, -61, mon, 28, '#fff', 'center', 'Hand');
  bigText(0, 22, String(day), 68, INK, 'center', 'Anton');
  X.restore();
}

// ---------- SHARED STAGE SETS ----------
function lf_road(t, o={}) {
  // North Carolina pine road (dawn or night) with layered pines, mist, and wet road sheen
  const dawn = !!o.dawn;
  const g = X.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, dawn ? '#1e2c48' : '#091020');
  g.addColorStop(0.65, dawn ? '#495a7a' : '#142038');
  g.addColorStop(1, dawn ? '#a87d6c' : '#1d2d4a');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 640);
  // Distant misty pine ridge
  X.fillStyle = dawn ? '#27364c' : '#121d32';
  for (let x = -60; x < W + 80; x += 72) {
    const h = 135 + (rnd(x + 9) * 85);
    poly([[x, 440], [x + 42, 440 - h], [x + 84, 440]]); X.fill();
  }
  // 25 Nov life (angles/life/road.js): a distant car's lights flicker through the near pines on the far road
  if (o.life !== false && typeof lf_roadFar === 'function') lf_roadFar(t, dawn);
  // Closer dark pine silhouettes
  X.fillStyle = dawn ? '#152030' : '#0b1322';
  for (let x = -40; x < W + 60; x += 54) {
    const h = 95 + (rnd(x) * 80);
    poly([[x, 440], [x + 32, 440 - h], [x + 64, 440]]); X.fill();
  }
  if (o.life !== false && typeof lf_roadFarWash === 'function') lf_roadFarWash(t, dawn);
  // Asphalt road + shoulder + puddle sheen
  X.fillStyle = '#202530'; X.fillRect(-200, 430, W + 400, 390);
  X.fillStyle = '#2d3342'; X.fillRect(-200, 430, W + 400, 18);
  line(-200, 430, W + 200, 430, 4, INK);
  ell(420, 635, 190, 18); X.fillStyle = dawn ? 'rgba(180,195,220,.10)' : 'rgba(120,150,200,.08)'; X.fill();
  ell(960, 650, 220, 20); X.fillStyle = dawn ? 'rgba(180,195,220,.08)' : 'rgba(120,150,200,.07)'; X.fill();
  X.strokeStyle = '#d4b44a'; X.lineWidth = 6; X.setLineDash([42, 34]);
  X.beginPath(); X.moveTo(-200, 585); X.lineTo(W + 200, 585); X.stroke(); X.setLineDash([]);
  // 25 Nov life: the two parked patrol cars while the police are at the van (one layout: ROAD_LIFE in angles/life/road.js)
  const copsOn = o.life !== false && typeof lf_roadPolice === 'function' && lf_roadPolice();
  if (copsOn) lf_roadLife(t, dawn);
  // Drifting mist band
  X.fillStyle = dawn ? 'rgba(215,225,240,.15)' : 'rgba(120,150,190,.09)';
  X.fillRect(-200, 385 + Math.sin(t * 0.7) * 8, W + 400, 68);
  // Optional flashing police beacon + puddle bounce
  if (o.police) {
    const red = Math.sin(t * 9) > 0;
    const px = copsOn ? ROAD_LIFE.car1.x : (o.policeX || 1050);   // the wash comes from the parked car, same spot in every angle
    glow(px, 430, 210, red ? 'rgba(255,48,48,A)' : 'rgba(48,130,255,A)', 0.5);
    ell(px - 80, 645, 180, 16); X.fillStyle = red ? 'rgba(255,50,50,.18)' : 'rgba(50,130,255,.18)'; X.fill();
  }
}

function lf_vault(t, o={}) {
  // Loomis Fargo Suttle Ave concrete depot with perspective floor grid & flickering strips
  room(470, '#222b3d', '#343c4c');
  // Concrete perspective floor lines
  for (let i = -4; i < 16; i++) line(i * 110, 470, i * 165 - 320, 720, 2, 'rgba(0,0,0,.16)');
  line(-200, 555, W + 200, 555, 2, 'rgba(0,0,0,.14)');
  line(-200, 645, W + 200, 645, 2, 'rgba(0,0,0,.14)');
  X.fillStyle = '#182030'; X.fillRect(-200, 452, W + 400, 20);
  // Overhead fluorescent strip lights (subtle flicker on strip 2)
  const fl = Math.sin(t * 43) > 0.93 ? 0.55 : 1;
  for (const [idx, lx] of [[0, 280], [1, 640], [2, 1000]]) {
    const a = idx === 1 ? fl : 1;
    rr(lx - 80, 36, 160, 16, 4); fs(a < 1 ? '#8fa0b5' : '#e6f2ff', 2.5);
    glow(lx, 85, 230, 'rgba(180,220,255,A)', 0.17 * a);
  }
  // Wire cages along back wall
  const empty = !!o.empty;
  for (let i = 0; i < 3; i++) {
    const cx = 110 + i * 255;
    rr(cx, 155, 220, 315, 6); fs('#161e2e', 3);
    if (!empty) {
      lf_cashCube(cx + 16, 368, 90, 92, 0.12);
      lf_cashCube(cx + 114, 368, 90, 92, 0.12);
      lf_cashCube(cx + 16, 268, 90, 92, 0.12);
      lf_cashCube(cx + 114, 268, 90, 92, 0.12);
    }
    X.strokeStyle = 'rgba(170,185,210,.28)'; X.lineWidth = 2;
    for (let gx = cx + 22; gx < cx + 220; gx += 22) { X.beginPath(); X.moveTo(gx, 155); X.lineTo(gx, 470); X.stroke(); }
    for (let gy = 185; gy < 470; gy += 32) { X.beginPath(); X.moveTo(cx, gy); X.lineTo(cx + 220, gy); X.stroke(); }
  }
  // Loading bay shutter on right
  rr(910, 130, 310, 340, 6); fs('#2d3546', 3.5);
  for (let sy = 155; sy < 465; sy += 24) line(914, sy, 1216, sy, 2, '#1c2230');
  // Red blinking CCTV camera
  lf_camRed(1120, 92, t, 1);
  if (!empty && o.life !== false && lf_lifeOn(LF_DEPOT_EMPTY)) lf_vaultLife(t);
  if (fl < 1) shade(0.08);
}

function lf_trailer(t, o={}) {
  // North Carolina double-wide mobile home exterior at dusk
  const g = X.createLinearGradient(0, 0, 0, 460);
  g.addColorStop(0, '#141d34'); g.addColorStop(1, '#2b3a5c');
  X.fillStyle = g; X.fillRect(0, 0, W, 460);
  X.fillStyle = '#111a28';
  for (let x = -10; x < W + 40; x += 64) { poly([[x, 460], [x + 36, 260 + rnd(x)*90], [x + 72, 460]]); X.fill(); }
  // Gravel yard
  X.fillStyle = '#3c4048'; X.fillRect(0, 460, W, 260);
  line(0, 460, W, 460, 4, INK);
  // Double-wide body
  rr(180, 230, 760, 230, 8); fs('#c9c5b4', 3.5);
  rr(168, 212, 784, 24, 5); fs('#6c7482', 3);
  // Lit windows (glow green if o.greenGlow)
  for (const wx of [240, 430, 740]) {
    rr(wx, 275, 118, 86, 4); fs(o.greenGlow ? '#56df86' : '#f4d27c', 3);
    line(wx + 59, 275, wx + 59, 361, 2.5); line(wx, 318, wx + 118, 318, 2.5);
    if (o.greenGlow) glow(wx + 59, 318, 120, 'rgba(70,245,120,A)', 0.35 + 0.1*Math.sin(t*3));
    else glow(wx + 59, 318, 95, 'rgba(255,210,120,A)', 0.2);
  }
  // Wooden porch & screen door
  rr(592, 268, 94, 180, 4); fs('#7c6048', 3);
  rr(565, 448, 148, 24, 4); fs('#8b6b4c', 3);
  // Bug zapper glow
  circ(714, 290, 10); fs('#7be0ff', 2);
  glow(714, 290, 46, 'rgba(110,220,255,A)', 0.35 + 0.15*Math.sin(t*13));
  if (o.life !== false) lf_trailerLife(t, o);   // 25 Nov: neighbour's trailer + porch light, chained dog, zapper moths (angles/life/trailer_out.js)
}

function lf_kitchen(t, o={}) {
  room(490, '#3a3430', '#5a5248');
  ceilingLamp(640, t, false);
  // Box TV on counter left
  rr(90, 290, 140, 110, 10); fs('#3e434e', 3);
  rr(104, 304, 96, 78, 6); fs('#78a0b8', 2);
  if (o.life !== false) lf_kitchenLife(t);   // 25 Nov: counter, flickering TV, kettle, sleeping cat (angles/life/kitchen.js)
  // Laminate kitchen table centre
  rr(330, 445, 620, 28, 6); fs('#d4c9b2', 3);
  rr(365, 473, 18, 130, 4); fs('#6c6e78', 3);
  rr(895, 473, 18, 130, 4); fs('#6c6e78', 3);
}

function lf_lot(t, o={}) {
  // Northwest Charlotte dark parking lot near Reynolds & Reynolds
  X.fillStyle = '#0d1322'; X.fillRect(0, 0, W, 430);
  // Warehouse roofline background
  rr(60, 180, 560, 250, 4); fs('#182133', 3);
  rr(680, 230, 480, 200, 4); fs('#151d2e', 3);
  if (o.sign) { rr(140, 210, 320, 44, 4); fs('#253048', 2.5); bigText(300, 233, 'REYNOLDS & REYNOLDS', 20, CREAM, 'center', 'Hand'); }
  // Asphalt
  X.fillStyle = '#222733'; X.fillRect(0, 430, W, 290);
  line(0, 430, W, 430, 4, INK);
  // Flickering sodium streetlamp; 25 Nov life (angles/life/lot.js): an occasional real flicker + a stray cat at the back
  const fk = lf_lotLamp(t);
  if (o.life !== false) lf_lotCat(t);
  glow(640, 190, 290, 'rgba(255,192,90,A)', (0.22 + 0.04*Math.sin(t*9)) * fk);
}

function lf_mexico(t, o={}) {
  // Paper Billions bright sunlit Playa del Carmen stucco room & turquoise Caribbean coast
  room(500, '#e8d7bc', '#c8845c');
  // Subtle warm terracotta floor tiles
  for (let i = -4; i < 16; i++) line(i * 110, 500, i * 165 - 320, 720, 2, 'rgba(90,40,20,.14)');
  // Sunny open window onto bright turquoise Caribbean + golden sun + swaying palm
  rr(126, 98, 348, 254, 8); fs('#8c5c3a', 3.5);
  rr(140, 110, 320, 230, 4); fs('#76dcff', 3);
  circ(404, 152, 26); fs('#fff1a6', 0); glow(404, 152, 70, 'rgba(255,245,170,A)', 0.45);
  X.fillStyle = '#1fb2c9'; X.fillRect(142, 255, 316, 83);
  X.fillStyle = '#f2d998'; X.fillRect(142, 316, 316, 22);
  // Swaying bright green palm frond
  const sw = Math.sin(t * 1.4) * 10;
  line(210, 340, 224 + sw*0.3, 190, 10, '#6e4c2e');
  for (const dx of [-58, -26, 26, 60]) line(224 + sw*0.3, 190, 224 + dx + sw, 172 + Math.abs(dx)*0.4, 7, '#2ea44f');
  // Diagonal warm sunlight shaft pouring into the room
  X.save(); X.globalCompositeOperation = 'lighter';
  poly([[140, 340], [460, 110], [720, 560], [280, 560]]);
  X.fillStyle = 'rgba(255,240,185,.13)'; X.fill(); X.restore();
  // Ceiling fan turning lazily
  rr(632, 0, 16, 54, 3); fs('#6a4c36', 2.5);
  const fw = 124 * Math.cos(t * 2.2);
  line(640 - fw, 56, 640 + fw, 56, 8, '#8a6042');
  circ(640, 56, 12); fs('#e8c45a', 2.5);
  // Crisp white/coral motel bed right
  rr(760, 420, 380, 90, 10); fs('#f7f2e8', 3);
  rr(760, 466, 380, 44, 6); fs('#e07c5a', 2.5);
  rr(760, 380, 90, 44, 10); fs('#ffffff', 2.5);
  if (o.life !== false) lf_mexicoLife(t);
}

function lf_bankFront() {
  // Crisp sunlit white/cream marble counter + gold trim drawn over teller's lower body
  rr(740, 330, 500, 190, 6); fs('#ece8de', 3.5);
  rr(740, 396, 500, 14, 2); fs('#d8b85a', 2);
  rr(732, 316, 516, 22, 4); fs('#faf8f2', 3);
  if (window._lfBankLife) lf_bankLifeFront(window.CUR ? window.CUR.t : 0);   // the far-window customer stands in front of the counter
}

function lf_bank(t, o={}) {
  // Paper Billions bright sunlit Mount Holly NationsBank lobby (high-contrast daylight!)
  room(490, '#edf1f6', '#d8d5cc');
  // Subtle perspective marble floor tiles
  for (let i = -4; i < 16; i++) line(i * 110, 490, i * 165 - 320, 720, 2, 'rgba(60,70,90,.10)');
  // Bright sunlit window left showing blue sky & green trees outside (Paper Billions Google-office pop!)
  rr(64, 198, 412, 232, 8); fs('#92d4ff', 3.5);
  X.fillStyle = '#6ec468'; X.fillRect(67, 376, 406, 52);
  for (const tx of [140, 260, 380]) { rr(tx - 6, 344, 12, 38, 2); fs('#7a5436', 1.5); circ(tx, 326, 30); fs('#42a648', 2); }
  // Window mullions
  line(270, 198, 270, 430, 5, '#faf8f2'); line(64, 314, 476, 314, 5, '#faf8f2');
  // Diagonal golden morning sunbeam across the lobby
  X.save(); X.globalCompositeOperation = 'lighter';
  poly([[80, 200], [460, 200], [660, 720], [180, 720]]);
  X.fillStyle = 'rgba(255,244,190,.16)'; X.fill(); X.restore();
  // NationsBank brass/navy sign above window
  rr(92, 110, 360, 62, 6); fs('#1d3557', 3);
  bigText(272, 143, 'NATIONSBANK · MOUNT HOLLY', 21, '#f4d36a', 'center', 'Hand');
  clock(610, 148, 42, 10, 15 + (t * 0.5) % 60);
  // Bright glass teller partition
  X.fillStyle = 'rgba(170,224,255,.28)'; X.fillRect(760, 150, 460, 166);
  X.strokeStyle = '#7c98b6'; X.lineWidth = 3; X.strokeRect(760, 150, 460, 166);
  circ(870, 250, 22); fs('#cfe2f2', 2);
  if (o.life !== false) lf_bankLife(t);
  window._lfBankLife = o.life !== false;
  lf_bankFront();
}

function lf_mansion(t, o={}) {
  // Paper Billions vivid bright daytime Cramer Mountain brick mansion (or dark night when o.night)
  const g = X.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, o.night ? '#0f182c' : '#58b4f5');
  g.addColorStop(1, o.night ? '#223252' : '#c8ecff');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 640);
  if (!o.night) {
    // Sun & drifting fluffy Paper Billions clouds
    circ(1080, 102, 42); fs('#fff099', 0); glow(1080, 102, 100, 'rgba(255,240,150,A)', 0.4);
    for (const [cx, cy, cs] of [[180 + (t * 8) % 140, 95, 1], [860 + (t * 6) % 120, 130, 0.85]]) {
      X.save(); X.translate(cx, cy); X.scale(cs, cs);
      circ(0, 0, 28); fs('#ffffff', 0); circ(-26, 8, 22); fs('#ffffff', 0); circ(28, 8, 22); fs('#ffffff', 0);
      X.restore();
    }
  }
  if (typeof lf_mansionBack === 'function') lf_mansionBack(t, o);   // 25 Nov: hill road + mail van behind the house (angles/life/mansion.js)
  // Vivid emerald lawn + brick driveway
  X.fillStyle = o.night ? '#1d3626' : '#52b858'; X.fillRect(-200, 430, W + 400, 390);
  line(-200, 430, W + 200, 430, 3, INK);
  poly([[260, 720], [510, 455], [770, 455], [1020, 720]]); fs('#c27d62', 3);
  // Manicured green hedges framing the lawn
  for (const hx of [80, 160, 1100, 1180]) { circ(hx, 442, 46); fs(o.night ? '#173020' : '#358c3e', 2.5); }
  // Grand red-brick colonial mansion
  rr(270, 165, 740, 290, 8); fs('#b85244', 3.5);
  poly([[240, 170], [640, 65], [1040, 170]]); fs('#343c4c', 3.5);
  // Crisp white columns & windows
  for (const cx of [540, 720]) { rr(cx, 220, 24, 235, 3); fs('#faf8f2', 2.5); }
  rr(600, 340, 80, 115, 6); fs('#5c3824', 3);
  for (const wx of [320, 420, 800, 900]) {
    rr(wx, 210, 64, 72, 4); fs(o.night ? '#f4d278' : '#d2eeff', 2.5);
    rr(wx, 320, 64, 72, 4); fs(o.night ? '#f4d278' : '#d2eeff', 2.5);
  }
  if (typeof lf_mansionLife === 'function') lf_mansionLife(t, o);   // 25 Nov: neighbour behind his hedge (right), dog along the back hedge (angles/life/mansion.js)
  // Sweeping lawn sprinkler spray
  const sp = Math.sin(t * 3.5) * 0.7;
  X.strokeStyle = 'rgba(200,242,255,.85)'; X.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    X.beginPath(); X.moveTo(210, 560);
    X.quadraticCurveTo(210 + (sp + i*0.18)*120, 470, 210 + (sp + i*0.18)*210, 550);
    X.stroke();
  }
  if (o.police) {
    const red = Math.sin(t * 9) > 0;
    glow(420, 490, 180, red ? 'rgba(255,45,45,A)' : 'rgba(45,125,255,A)', 0.5);
    glow(880, 490, 180, !red ? 'rgba(255,45,45,A)' : 'rgba(45,125,255,A)', 0.5);
  }
}

function lf_fbi(t, o={}) {
  // FBI Charlotte office + evidence corkboard
  room(500, '#1e2636', '#333946');
  // Big corkboard centre
  rr(180, 70, 920, 380, 8); fs('#946e48', 4);
  rr(194, 84, 892, 352, 4); fs('#a67e56', 0);
  glow(640, 180, 320, 'rgba(255,225,160,A)', 0.16);
  if (o.life !== false && typeof lf_fbiOfficeLife === 'function') lf_fbiOfficeLife(t);   // 25 Nov: bullpen doorway left of the board (angles/life/fbi_office.js; office shots only)
}

function lf_courtBench() {
  // High oak judge bench drawn over judge's lower body
  rr(390, 230, 500, 160, 8); fs('#5e3e28', 3.5);
  rr(378, 222, 524, 20, 4); fs('#765034', 3);
}

function lf_court(t, o={}) {
  // Western District of NC oak courtroom
  room(510, '#3a2c22', '#5c4634');
  // Federal seal above bench
  circ(640, 118, 44); fs('#c8a248', 3);
  bigText(640, 120, 'US', 32, '#2a2016', 'center', 'Anton');
  lf_courtBench();
  clock(1090, 130, 40, 2, 10 + (t * 0.4) % 60);
  if (o.life !== false && typeof lf_courtLife === 'function') lf_courtLife(t);   // 25 Nov: gallery, stenographer, bailiff by the side door (angles/life/court.js)
}

function lf_desk(t, o={}) {
  // Signature Heist Anatomy dark green accountant's desk (top-down, Brink's-Mat craft bar)
  deskTop('#1c4235', t, o.lamp !== false);
  // Subtle ledger grid lines inside the mat
  X.strokeStyle = 'rgba(255,255,255,.04)'; X.lineWidth = 1.5;
  for (let x = 64; x < W - 40; x += 64) { X.beginPath(); X.moveTo(x, 32); X.lineTo(x, H - 32); X.stroke(); }
  for (let y = 64; y < H - 32; y += 64) { X.beginPath(); X.moveTo(32, y); X.lineTo(W - 32, y); X.stroke(); }
  // Drifting dust motes in the warm lamp light
  lf_dust(t);
  if (o.life !== false && o.lamp !== false && typeof lf_deskLife === 'function') lf_deskLife(t);   // 25 Nov: mug steam + lamp flicker (angles/life/desk.js)
}

function lf_dust(t, n=16) {
  for (let i = 0; i < n; i++) {
    const y = 660 - ((t * 14 + rnd(i + 5) * 600) % 600);
    const x = 160 + rnd(i) * 960 + Math.sin(t * 0.45 + i) * 32;
    const a = 0.28 * Math.sin(Math.PI * (660 - y) / 600);
    circ(x, y, 1.5 + rnd(i + 2) * 2.1); fs(`rgba(255,235,190,${a.toFixed(3)})`, 0);
  }
}

function lf_map(t, o={}) {
  // Stylized North Carolina -> Mexico map on dark navy ocean with grid lines
  X.fillStyle = '#102036'; X.fillRect(-100, -100, W + 200, H + 200);
  X.strokeStyle = 'rgba(130,180,220,.08)'; X.lineWidth = 1.5;
  for (let x = 0; x < W; x += 80) line(x, 0, x, H, 1.5, 'rgba(130,180,220,.08)');
  for (let y = 0; y < H; y += 80) line(0, y, W, y, 1.5, 'rgba(130,180,220,.08)');
  // US Southeast + Gulf + Yucatan silhouette
  poly([[260, 40], [1160, 40], [1040, 260], [920, 340], [880, 450], [800, 450], [740, 320], [520, 340], [420, 420], [380, 560], [460, 620], [580, 610], [630, 550], [680, 560], [650, 670], [440, 700], [260, 540]]);
  fs('#2c445c', 3);
  const nc = [865, 205], mx = [642, 575];
  if (o.route > 0) {
    const rev = !!o.reverse;
    const p0 = rev ? mx : nc, p1 = rev ? nc : mx;
    const u = clamp(o.route);
    X.save(); X.strokeStyle = rev ? '#56b4ff' : '#ef4a3c'; X.lineWidth = 6; X.setLineDash([14, 10]); X.lineDashOffset = -t * 36;
    X.beginPath(); X.moveTo(p0[0], p0[1]);
    X.quadraticCurveTo(790, 420, lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u));
    X.stroke(); X.restore();
  }
  const pulse = 1 + 0.18 * Math.sin(t * 5);
  circ(nc[0], nc[1], 11 * pulse); fs('#f2c14e', 2.5);
  bigText(nc[0] + 18, nc[1] - 18, 'CHARLOTTE, NC', 22, CREAM, 'left', 'Hand');
  circ(mx[0], mx[1], 11 * pulse); fs('#56e0a0', 2.5);
  bigText(mx[0] - 18, mx[1] + 24, 'PLAYA DEL CARMEN', 22, CREAM, 'right', 'Hand');
}

// ---------- BRINK'S-MAT CRAFT HELPERS (CAMERA, ACTING, HANDS, PROPS) ----------
// Word-synced ramp: fires on exact spoken word via c.since(word), with clean fallback if word isn't in cut window
function lf_u(c, word, d = 0.35, fallbackOff = 0.12) {
  const wt = c.w(word);
  if (wt < 1e8) return (c.t - wt) / d;
  return (c.tc - fallbackOff) / d;
}
function lf_shake(c, at, amt = 14, dur = 0.35) {
  const d = c.t - at;
  if (d < 0 || d > dur) return;
  const k = (1 - d / dur) * amt;
  X.translate(Math.sin(c.t * 91) * k, Math.cos(c.t * 77) * k);
}
function lf_glide(c, a, b, k = 1) {
  const u = ease(clamp(c.u * k));
  lf_cam(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u));
}

// Tight expressive bust close-up (head + collar/tie/badge + optional custom arms(sh) callback, sweat, collar-tug)
function lf_bust(x, y, s, cast, o = {}) {
  const p = Object.assign({}, cast || LF_CAST.ghantt, o);
  const f = p.face || 1;
  X.save(); X.translate(x, y); X.scale(s, s);
  const breath = Math.sin((p.t || 0) * 2.2) * 2.5;
  X.translate(0, breath);
  // Shoulders & torso
  rr(-54, 52, 108, 160, 32); fs(p.col || '#243a62', 3.2);
  // Subtle light-side shadow on body
  X.save(); rr(-54, 52, 108, 160, 32); X.clip();
  X.fillStyle = 'rgba(10,14,26,.22)'; X.fillRect(f > 0 ? -56 : 12, 50, 44, 165);
  X.restore();
  if (p.col2) {
    X.save(); X.translate(0, 56); X.rotate(p.collarTug || 0);
    poly([[-26, -4], [0, 24], [26, -4], [13, -8], [0, 8], [-13, -8]]); fs(p.col2, 2.5);
    X.restore();
  }
  if (p.tie) { poly([[-6, 66], [6, 66], [9, 118], [0, 130], [-9, 118]]); fs(p.tie, 2); }
  if (p.badge) { rr(18 * f - 10, 86, 20, 17, 3); fs(p.badge, 2); }
  if (p.arms) p.arms(76);
  // Head (reusing flat.js head()); 24 Nov: blinks on its own seeded clock, 0.14 s every 2.7-4.2 s (MOTION.md)
  let sd = 0; for (const ch of String(p.col || '') + String(p.hairCol || p.hair || '')) sd = (sd * 31 + ch.charCodeAt(0)) % 997;
  const per = 2.7 + (sd % 16) / 10, bt = ((p.t || 0) + sd * 0.37) % per;
  if (bt < 0.14 && [undefined, 'idle', 'dot', 'worry', 'sly', 'down'].includes(p.eyes)) p.eyes = 'shut';
  head(p, 0, f);
  // Optional animated sweat drop
  if (p.sweat) {
    const su = ((p.t || 0) * 1.4) % 1;
    const sx = -32 * f, sy = -18 + su * 44;
    X.save(); X.globalAlpha = 1 - su * 0.5;
    poly([[sx, sy - 10], [sx + 6, sy + 2], [sx, sy + 8], [sx - 6, sy + 2]]); fs('#8cd4ff', 1.5);
    X.restore();
  }
  X.restore();
}

// Reaching mitten hand from off-frame (like Brink's-Mat dk_hand)
function lf_hand(x, y, ang, s = 1, sleeve = '#243a62', cuff = '#e9edf2', skin = '#efc098') {
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(ang);
  rr(-26, 28, 52, 420, 18); fs(sleeve, 3);
  if (cuff) { rr(-30, 24, 60, 26, 8); fs(cuff, 2.5); }
  circ(0, 0, 34); fs(skin, 3);
  ell(-28, 6, 13, 20, 0.4); fs(skin, 3);
  X.restore();
}

// Blurred foreground over-the-shoulder silhouette for cinematic depth
function lf_ots(x, y, s = 1, col = '#111520') {
  X.save(); X.filter = 'blur(5px)'; X.translate(x, y); X.scale(s, s);
  ell(0, 140, 170, 120); fs(col, 0);
  circ(0, 0, 74); fs(col, 0);
  X.restore();
}

// Live optical magnifying glass (lens at x,y) + clipping zoom helper
function lf_mag(x, y, r = 108, ang = 0.78) {
  X.save(); X.translate(x, y); X.rotate(ang);
  rr(r - 6, -14, r * 1.35, 28, 12); fs('#3a2618', 3);
  rr(r + r * 0.9, -15, 24, 30, 6); fs('#c8a24a', 2.5);
  X.restore();
  circ(x, y, r); X.fillStyle = 'rgba(210,238,255,.13)'; X.fill();
  X.lineWidth = 14; X.strokeStyle = '#252830'; X.stroke();
  X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  X.save(); X.globalCompositeOperation = 'lighter';
  X.beginPath(); X.arc(x, y, r * 0.8, 3.55, 4.45); X.lineWidth = 8; X.strokeStyle = 'rgba(255,255,255,.22)'; X.stroke();
  X.restore();
}
function lf_lensed(x, y, r, z, fn) {
  X.save(); circ(x, y, r); X.clip();
  X.translate(x, y); X.scale(z, z); X.translate(-x, -y);
  fn();
  X.restore();
}

// Live-drawing red yarn between two corkboard thumbtacks
function lf_pinYarn(x1, y1, x2, y2, u, col = '#d83a32') {
  const k = clamp(u);
  circ(x1, y1, 8); fs('#e04038', 2);
  if (k <= 0) return;
  const ex = lerp(x1, x2, ease(k)), ey = lerp(y1, y2, ease(k));
  const mx = (x1 + ex) / 2, my = (y1 + ey) / 2 + 18 * Math.sin(Math.PI * k);
  X.save(); X.strokeStyle = col; X.lineWidth = 4; X.beginPath(); X.moveTo(x1, y1); X.quadraticCurveTo(mx, my, ex, ey); X.stroke(); X.restore();
  if (k > 0.92) { circ(x2, y2, 8); fs('#e04038', 2); }
}

// Live hand-drawn green checkmark & red X
function lf_tick(x, y, u, sz = 1, col = '#2f8f4e') {
  if (u <= 0) return;
  X.save(); X.translate(x, y); X.scale(sz, sz);
  X.lineWidth = 7; X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = col;
  X.beginPath();
  const a = clamp(u * 2), b = clamp(u * 2 - 1);
  X.moveTo(-14, 0); X.lineTo(lerp(-14, -3, a), lerp(0, 12, a));
  if (b > 0) X.lineTo(lerp(-3, 20, b), lerp(12, -18, b));
  X.stroke(); X.restore();
}
function lf_cross(x, y, u, sz = 1, col = '#c83b32') {
  if (u <= 0) return;
  X.save(); X.translate(x, y); X.scale(sz, sz);
  X.lineWidth = 7; X.lineCap = 'round'; X.strokeStyle = col;
  const a = clamp(u * 2), b = clamp(u * 2 - 1);
  X.beginPath(); X.moveTo(-14, -14); X.lineTo(lerp(-14, 14, a), lerp(-14, 14, a)); X.stroke();
  if (b > 0) { X.beginPath(); X.moveTo(14, -14); X.lineTo(lerp(14, -14, b), lerp(-14, 14, b)); X.stroke(); }
  X.restore();
}

// Invented Charlotte newspaper front page (never uses real mastheads)
function lf_news(x, y, s, rot, h1, h2 = '', sub = '') {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-162, -210, 340, 440, 4); X.fill();
  rr(-170, -220, 340, 440, 4); fs('#f0ead8', 3);
  bigText(0, -192, 'THE PIEDMONT CHRONICLE', 17, '#333', 'center', 'Hand');
  line(-150, -172, 150, -172, 2.5, '#222');
  lf_fit(0, -130, h1, 305, 52, '#111', 'Anton');
  if (h2) lf_fit(0, -76, h2, 305, 48, '#c0392b', 'Anton');
  const y0 = h2 ? -36 : -78;
  if (sub) lf_fit(0, y0, sub, 300, 19, '#333', 'Hand');
  rr(-150, y0 + 22, 142, 114, 3); fs('#c8c0ac', 2);
  for (let i = 0; i < 8; i++) line(10, y0 + 26 + i * 16, 150, y0 + 26 + i * 16, 3, 'rgba(0,0,0,.28)');
  for (let i = 0; i < 5; i++) line(-150, y0 + 156 + i * 16, 150, y0 + 156 + i * 16, 3, 'rgba(0,0,0,.25)');
  X.restore();
}

// 3D flipping card (like Brink's-Mat Cyclops Wharf)
function lf_flipCard(x, y, w, h, flip, frontFn, backFn, rot = 0) {
  const c = Math.cos(Math.PI * clamp(flip));
  X.save(); X.translate(x, y); X.rotate(rot);
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-w/2 * Math.abs(c) + 10, -h/2 + 12, w * Math.abs(c), h, 10); X.fill();
  X.scale(Math.max(0.02, Math.abs(c)), 1);
  if (flip < 0.5) frontFn(); else backFn();
  X.restore();
}

// Gleaming gold Rolex watch prop
function lf_rolex(x, y, s = 1, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-22, -96, 44, 192, 8); fs('#d8b048', 3);
  for (let yy = -80; yy <= 80; yy += 22) line(-20, yy, 20, yy, 2, '#9a7520');
  circ(0, 0, 44); fs('#f2cc5a', 3.5);
  circ(0, 0, 34); fs('#182436', 2);
  line(0, 0, Math.cos(t * 0.4) * 20, Math.sin(t * 0.4) * 20, 3.5, '#f2cc5a');
  line(0, 0, Math.cos(t * 2.5) * 26, Math.sin(t * 2.5) * 26, 2, '#fff');
  glint(24, -24, 0.9, t);
  X.restore();
}

// Miniature green-felt pool table
function lf_poolTable(x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-96, -54, 192, 108, 12); fs('#5e3b24', 3.5);
  rr(-80, -38, 160, 76, 6); fs('#247a4c', 2.5);
  for (const [px, py] of [[-78,-36],[0,-38],[78,-36],[-78,36],[0,38],[78,36]]) { circ(px, py, 7); fs('#111', 0); }
  circ(-36, 0, 7); fs('#fff', 1.5);
  circ(22, 0, 7); fs('#f2c14e', 1.5); circ(34, -8, 7); fs('#c83b32', 1.5); circ(34, 8, 7); fs('#2b588c', 1.5);
  line(-118, 22, -48, 4, 4, '#d8b882');
  X.restore();
}

// 1997 payphone / vibrating handset with ring waves
function lf_payphone(x, y, s = 1, ring = 0, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-58, -96, 116, 192, 10); fs('#364050', 3.5);
  rr(-42, -78, 84, 54, 5); fs('#202632', 2.5);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rr(-28 + c * 22, -68 + r * 15, 14, 10, 2); fs('#cfd6e0', 1.2); }
  rr(-36, 10, 72, 62, 5); fs('#1d222c', 2);
  // Handset on left hook (vibrates when ring > 0)
  const vib = ring > 0 ? Math.sin(t * 48) * 4 * ring : 0;
  X.save(); X.translate(-68 + vib, -10); X.rotate(ring > 0 ? Math.sin(t * 42) * 0.08 * ring : 0);
  rr(-16, -68, 32, 136, 14); fs('#1c2028', 3);
  X.restore();
  if (ring > 0) lf_ringWave(-68, -72, t, ring);
  X.restore();
}
function lf_ringWave(x, y, t, a = 1) {
  for (let i = 0; i < 3; i++) {
    const u = (t * 2 + i / 3) % 1;
    X.save(); X.strokeStyle = `rgba(255,214,96,${(1 - u) * a * 0.85})`; X.lineWidth = 3.5;
    X.beginPath(); X.arc(x, y, 22 + u * 56, -Math.PI * 0.85, -Math.PI * 0.15); X.stroke(); X.restore();
  }
}

// Volumetric flashlight / headlight cone
function lf_flashlight(x, y, ang, len = 520, a = 0.28) {
  X.save(); X.globalCompositeOperation = 'lighter'; X.translate(x, y); X.rotate(ang);
  const g = X.createLinearGradient(0, 0, len, 0);
  g.addColorStop(0, `rgba(255,244,205,${a})`); g.addColorStop(1, 'rgba(255,244,205,0)');
  X.fillStyle = g; X.beginPath(); X.moveTo(0, -10); X.lineTo(len, -len * 0.24); X.lineTo(len, len * 0.24); X.lineTo(0, 10); X.closePath(); X.fill();
  X.restore();
}

// Animated judge's gavel slam + radial impact burst
function lf_gavel(x, y, s = 1, hit = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  // Sound block
  rr(-84, 52, 168, 28, 8); fs('#5c3c24', 3.5);
  const ang = lerp(-0.75, 0.02, ease(clamp(hit)));
  X.save(); X.translate(140, 32); X.rotate(ang);
  rr(-160, -10, 175, 22, 8); fs('#8b5a34', 3);
  rr(-185, -42, 54, 88, 10); fs('#6c4224', 3.5);
  rr(-187, -26, 58, 12, 3); fs('#d8b048', 2); rr(-187, 18, 58, 12, 3); fs('#d8b048', 2);
  X.restore();
  if (hit > 0.85 && hit < 1.35) {
    const bu = (hit - 0.85) / 0.5;
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI * 0.15 - i * 0.52;
      line(-20 + Math.cos(a) * (24 + bu * 36), 44 + Math.sin(a) * (24 + bu * 36),
           -20 + Math.cos(a) * (44 + bu * 56), 44 + Math.sin(a) * (44 + bu * 56), 4 * (1 - bu), '#ffe494');
    }
  }
  X.restore();
}

// Dark cinematic title-stamp beat (mirrors Brink's-Mat THREE TONS OF GOLD stamp)
function lf_titleCard(t, u, line1 = '$17,300,000', line2 = 'LEFT $3.3M BEHIND') {
  X.fillStyle = '#06080d'; X.fillRect(-200, -200, W + 400, H + 400);
  glow(640, 360, 520, 'rgba(80,220,120,A)', 0.25);
  // Giant emerald $20 bundle centerpiece
  X.save(); X.translate(640, 368); X.scale(1.15, 1.15);
  rr(-330, -120, 660, 240, 14); fs('#2d7a42', 5);
  rr(-308, -98, 616, 196, 8); fs('#45a65c', 3);
  rr(-86, -120, 172, 240, 4); fs('#e8c448', 3.5);
  X.restore();
  const hit = clamp(u / 0.18);
  if (u > 0.10) {
    bigText(640, 336, line1, 84, '#132418', 'center', 'Anton');
    bigText(640, 424, line2, 46, '#8a1e18', 'center', 'Anton');
  }
  const sy = hit < 1 ? lerp(-340, 280, ease(hit)) : lerp(280, -360, ease((u - 0.55) / 0.45));
  if (sy > -350) { rr(520, sy - 180, 240, 140, 10); fs('#3b2a20', 3.5); rr(600, sy - 330, 80, 155, 10); fs('#5a4030', 3); }
  if (u > 0.14 && u < 0.42) glow(640, 368, 660, 'rgba(255,240,190,A)', 0.42 * (1 - (u - 0.14) / 0.28));
}

// ---------- PAPER BILLIONS SIGNATURE TOOLKIT (22 Nov 2026 Pivot) ----------
// 1. Live audio-driven lip-sync mouth shape for ANY speaking character
function lf_talk(c, speaker, fallback = 'idle') {
  if (!c || c.speaker !== speaker) return fallback;
  if (c.amp > 0.42) return 'o';
  if (c.amp > 0.14) return (Math.floor(c.t * 14) % 2 === 0) ? 'open' : 'smile';
  return fallback;
}

// 2. Pure black-screen handwritten Paper Billions beat card (fast crisp write-on + generous full-opacity hold!)
function lf_blackCard(c, text, sub = '', typeDur = 0.35) {
  window._pbNoVig = true;
  lf_screen(() => {
    X.fillStyle = '#000000'; X.fillRect(0, 0, W, H);
    // 24 Nov (base rule: nothing still over 1 s): a slow push, drifting specks and a breathing float keep the card alive
    for (let i = 0; i < 46; i++) {
      const sx = (i * 263.7 + c.t * (9 + (i % 5) * 4)) % (W + 40) - 20, sy = (i * 151.3 + 37 * Math.sin(c.t * 0.4 + i)) % H;
      X.fillStyle = `rgba(255,255,255,${(0.05 + 0.07 * (0.5 + 0.5 * Math.sin(c.t * 1.7 + i * 2.1))).toFixed(3)})`;
      X.fillRect(sx, sy, 1.6 + (i % 3) * 0.7, 1.6 + (i % 3) * 0.7);
    }
    const push = 1 + 0.045 * ease(clamp(c.tc / Math.max(1.2, c.dur || 2.4)));
    X.save(); X.translate(640, 360); X.scale(push, push); X.translate(-640, -360 + 2.2 * Math.sin(c.t * 1.9));
    const dur = Math.min(0.36, Math.max(0.18, typeDur));
    const k = clamp(c.tc / dur);
    const n = Math.max(1, Math.ceil(text.length * k));
    const shown = text.slice(0, n);
    X.save();
    X.font = 'italic bold 56px Hand';
    X.fillStyle = '#ffffff';
    X.textAlign = 'center'; X.textBaseline = 'middle';
    const mw = X.measureText(text).width;
    const sc = mw > 1120 ? 1120 / mw : 1;
    X.save();
    X.translate(640, sub ? 326 : 360);
    if (sc < 1) X.scale(sc, sc);
    X.fillText(shown, 0, 0);
    X.restore();
    if (sub && c.tc > dur * 0.72) {
      X.globalAlpha = ease(clamp((c.tc - dur * 0.72) / 0.20));
      X.font = 'italic bold 34px Hand';
      X.fillStyle = '#e0e4ee';
      const sw = X.measureText(sub).width;
      const ssc = sw > 1120 ? 1120 / sw : 1;
      X.save();
      X.translate(640, 412);
      if (ssc < 1) X.scale(ssc, ssc);
      X.fillText(sub, 0, 0);
      X.restore();
    }
    // a hand-drawn underline sweeps in once the line has typed on
    const ul = ease(clamp((c.tc - dur - 0.15) / 0.45));
    if (ul > 0) {
      const half = Math.min(560, mw * sc / 2) * 0.82;
      X.strokeStyle = 'rgba(244,162,97,.85)'; X.lineWidth = 4; X.lineCap = 'round';
      X.beginPath(); X.moveTo(640 - half, (sub ? 326 : 360) + 40);
      X.quadraticCurveTo(640, (sub ? 326 : 360) + 46, 640 - half + 2 * half * ul, (sub ? 326 : 360) + 40); X.stroke();
    }
    X.restore();
    X.restore();
  });
}

// 3. Automatic live lip-syncing Paper Billions banter character overlay (EVERYMAN / TELLER / COP)
const LF_EVERYMAN = { col: '#3b82c4', col2: '#ffffff', tie: '#d64545', hair: 'short', hairCol: '#543822', skin: '#f2c59c', legCol: '#243040', shoe: '#222' };
window.lf_banterOverlay = function(c) {
  if (!c || !c.banter || window._pbHideBanter || window._pbNoVig) { window._pbHideBanter = false; return; }
  const sp = c.speaker;
  // Smooth slide-in / slide-out over the banter line's exact timing
  const ein = ease(clamp(c.lt / 0.22));
  const eout = ease(clamp((c.ldur - c.lt) / 0.22));
  const k = Math.min(ein, eout);
  if (k <= 0.02) return;
  const cast = sp === 'TELLER' ? LF_CAST.teller : sp === 'COP' ? LF_CAST.officer : LF_EVERYMAN;
  const mouth = lf_talk(c, sp, 'idle');
  lf_screen(() => {
    const x = lerp(1410, 1138, k);
    const y = 602;
    // Crisp Paper Billions floating cut-in spotlight card in bottom-right
    X.save();
    X.fillStyle = 'rgba(10,14,22,.82)';
    rr(x - 112, y - 150, 224, 204, 20); X.fill();
    X.lineWidth = 4; X.strokeStyle = sp === 'EVERYMAN' ? '#58c4ff' : sp === 'TELLER' ? '#f4c542' : '#ff6b57';
    X.stroke();
    X.beginPath(); rr(x - 110, y - 148, 220, 200, 18); X.clip();
    // Subtle bright backdrop behind the speaking character
    X.fillStyle = sp === 'EVERYMAN' ? '#e8f4ff' : sp === 'TELLER' ? '#fff7e0' : '#1e2c44';
    X.fillRect(x - 112, y - 150, 224, 204);
    // Live animated bust with audio-driven mouth + raised eyebrows + talking head-bob!
    const bob = c.amp * 7 * Math.sin(c.t * 22);
    lf_bust(x, y - 42 + bob, 0.96, cast, {
      face: -1, eyes: c.amp > 0.35 ? 'wide' : 'idle', mouth, t: c.t,
      arms: sh => {
        const g = Math.sin(c.t * 14) * 14 * c.amp;
        line(-34, sh + 14, -70, sh - 8 + g, 5, INK);
        circ(-70, sh - 8 + g, 6.5); fs(cast.skin, 2);
      }
    });
    X.restore();
  });
};

// 4. Bright Paper Billions daytime wood desk (matches 1:10 401(k) desk!)
function lf_dayDesk(t, o = {}) {
  X.fillStyle = '#c49464'; X.fillRect(-100, -100, W + 200, H + 200);
  // Subtle wood grain planks
  for (let y = 0; y < H; y += 92) line(-100, y, W + 100, y, 2, 'rgba(92,56,28,.16)');
  // Edge of white keyboard bottom-left & coffee mug bottom-right (Paper Billions desk staples!)
  if (o.props !== false) {
    rr(24, 598, 280, 110, 10); fs('#eceef2', 3);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { rr(40 + k * 32, 616 + r * 28, 24, 20, 3); fs('#ffffff', 1.5); }
    // Top-down coffee cup bottom right
    circ(1180, 610, 48); fs('#f7f4ec', 3); circ(1180, 610, 36); fs('#4a2d1c', 2);
    rr(1224, 600, 20, 20, 5); fs('#f7f4ec', 2.5);
  }
  glow(640, 280, 520, 'rgba(255,248,215,A)', 0.16);
}

// 5. Bright Paper Billions white boardroom with crisp blue architectural blueprint wall (1:40 exact style!)
function lf_blueprintWall(t, o = {}) {
  room(510, '#eef2f6', '#d8d5cc');
  // Big blue blueprint frame center-left
  rr(160, 74, 560, 250, 6); fs('#2568b0', 4);
  X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 1.5;
  for (let x = 180; x < 720; x += 36) line(x, 78, x, 320, 1.2, 'rgba(255,255,255,.18)');
  for (let y = 94; y < 320; y += 36) line(164, y, 716, y, 1.2, 'rgba(255,255,255,.18)');
  rr(154, 68, 572, 262, 8); fs(null, 5);
  // Chart whiteboard right
  rr(760, 96, 360, 210, 6); fs('#ffffff', 3.5);
  for (let i = 0; i < 4; i++) { const h = 38 + i * 32; rr(805 + i * 74, 275 - h, 42, h, 3); fs(i === 3 ? '#e0483e' : '#4ca864', 2); }
  clock(1170, 118, 38, 10, 20 + (t * 0.5) % 60);
  // Conference table foreground
  if (o.table !== false) {
    rr(210, 445, 860, 26, 5); fs('#d8b88a', 3);
    rr(260, 471, 20, 140, 4); fs('#7a5a3a', 3);
    rr(1000, 471, 20, 140, 4); fs('#7a5a3a', 3);
  }
}

// 6. Physically sliding vertical split-screen (Paper Billions 0:46-0:50 & 1:34-1:38!)
function lf_slideSplit(splitX, leftFn, rightFn) {
  X.save(); X.beginPath(); X.rect(0, 0, splitX, H); X.clip(); leftFn(); X.restore();
  X.save(); X.beginPath(); X.rect(splitX, 0, W - splitX, H); X.clip(); rightFn(); X.restore();
  line(splitX, 0, splitX, H, 7, '#ffffff');
  line(splitX, 0, splitX, H, 2, INK);
}

// 7. Depth-of-field blur wrapper (Paper Billions 0:14, 1:02, 1:16, 1:52!)
function lf_dof(blurPx, fn) {
  X.save();
  if (blurPx > 0.2) X.filter = `blur(${blurPx.toFixed(1)}px)`;
  fn();
  X.restore();
}

// 8. Surreal Paper Billions glowing balloon (0:00 AI balloon metaphor!)
function lf_balloon(x, y, r, label = '$17.3M', col = '#4ce8ff', t = 0) {
  const bob = Math.sin(t * 2.4) * 8;
  X.save(); X.translate(x, y + bob);
  // Wavy string down
  X.strokeStyle = INK; X.lineWidth = 3.5; X.beginPath(); X.moveTo(0, r + 10);
  X.quadraticCurveTo(Math.sin(t * 2) * 18, r + 90, 0, r + 180); X.stroke();
  // Knot
  poly([[-12, r + 12], [12, r + 12], [0, r - 4]]); fs(col, 2.5);
  glow(0, 0, r * 1.45, 'rgba(90,235,255,A)', 0.32);
  circ(0, 0, r); fs(col, 4);
  // Glossy specular crescent
  X.save(); X.globalAlpha = 0.45; ell(-r * 0.34, -r * 0.34, r * 0.22, r * 0.12, -0.6); fs('#ffffff', 0); X.restore();
  lf_fit(0, 6, label, r * 1.65, Math.round(r * 0.48), '#0c2030', 'Anton');
  X.restore();
}

// 9. Surreal black vacuum hose with glowing cash packets racing through it (Paper Billions 1:04-1:16!)
function lf_hose(pts, t, cashFlow = true) {
  if (!pts || pts.length < 2) return;
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y));
  X.strokeStyle = INK; X.lineWidth = 28; X.stroke();
  X.strokeStyle = '#363d4a'; X.lineWidth = 20; X.stroke();
  if (cashFlow) {
    for (let k = 0; k < 5; k++) {
      const u = (t * 0.55 + k / 5) % 1;
      const seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
      const su = (u * (pts.length - 1)) - seg;
      const px = lerp(pts[seg][0], pts[seg + 1][0], su), py = lerp(pts[seg][1], pts[seg + 1][1], su);
      glow(px, py, 24, 'rgba(90,255,140,A)', 0.55);
      circ(px, py, 7); fs('#6eff96', 1.5);
    }
  }
  X.restore();
}

// 10. Skyscraper-length unrolling receipt (Paper Billions 0:56!)
function lf_longReceipt(x, y, h, title = 'LOOMIS PAYROLL', total = '1,000 YEARS') {
  X.save(); X.translate(x, y);
  X.fillStyle = 'rgba(0,0,0,.28)'; rr(-92, 8, 200, h, 4); X.fill();
  rr(-100, 0, 200, h, 3); fs('#faf6ea', 3);
  bigText(0, 26, title, 18, '#333', 'center', 'Anton');
  line(-82, 42, 82, 42, 2, '#999');
  for (let yy = 62; yy < h - 62; yy += 26) {
    line(-78, yy, 22, yy, 3, 'rgba(50,55,65,.32)');
    line(42, yy, 78, yy, 3, 'rgba(50,55,65,.32)');
  }
  if (h > 110) {
    rr(-88, h - 54, 176, 40, 4); fs('#c83b32', 2);
    lf_fit(0, h - 32, total, 160, 24, '#ffffff', 'Anton');
  }
  X.restore();
}

// 11. Cartoon spring-loaded $10,000 mousetrap snapping shut!
function lf_mousetrap(x, y, s = 1, snap = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-130, -24, 260, 48, 8); fs('#c89254', 3.5);
  rr(-118, -14, 236, 28, 4); fs('#dfb074', 1.5);
  // Cheese/bait plate right ($10,000)
  rr(52, -16, 62, 32, 4); fs('#f2c14e', 2.5);
  bigText(83, 2, '$10K', 18, '#222', 'center', 'Anton');
  // Spring coil center
  circ(0, 0, 14); fs('#7a8290', 2.5);
  // Wire bail flipping from left (-PI) to right (0) on snap!
  const ang = lerp(-Math.PI, 0, ease(clamp(snap)));
  const bx = Math.cos(ang) * 115, by = Math.sin(ang) * 95;
  line(0, 0, bx, by, 7, '#c83b32');
  circ(bx, by, 9); fs('#c83b32', 2);
  if (snap > 0.85 && snap < 1.35) {
    bigText(0, -56, 'SNAP!', 42, '#ff3b30', 'center', 'Anton');
  }
  X.restore();
}

// ---------- 24 Nov (owner note: "persons with long hair look square") ----------
// The kit draws long/bob hair behind the head as one rounded box. This episode draws its own: hair that hugs the skull,
// falls in soft locks with rounded, slightly swaying tips (long) or curls in at the jaw (bob), and a parted fringe on top.
// Kit file left untouched (shared); the same change is suggested for flat.js in the session report.
(function () {
  const kitHead = window.head;
  const R = 58;
  function backLong(hy, hc, sw) {
    X.beginPath();
    X.arc(0, hy, R + 8, Math.PI, Math.PI * 2);
    X.bezierCurveTo(R + 20, hy + R * 0.55, R + 14 + sw, hy + R + 18, R + 4 + sw, hy + R + 40);     // right lock down to the shoulder
    X.quadraticCurveTo(R - 8 + sw, hy + R + 50, R - 18 + sw * 0.5, hy + R + 30);                      // rounded tip
    X.quadraticCurveTo(R - 10, hy + R * 0.7, R - 22, hy + R * 0.35);                                  // inner edge back up behind the jaw
    X.lineTo(-R + 22, hy + R * 0.35);
    X.quadraticCurveTo(-R + 10, hy + R * 0.7, -R + 18 - sw * 0.5, hy + R + 30);
    X.quadraticCurveTo(-R + 8 - sw, hy + R + 50, -R - 4 - sw, hy + R + 40);
    X.bezierCurveTo(-R - 14 - sw, hy + R + 18, -R - 20, hy + R * 0.55, -R - 8, hy);
    X.closePath(); fs(hc, 3);
    X.save(); X.globalAlpha = 0.25; X.lineWidth = 3; X.strokeStyle = '#fff3';                         // two soft strands
    X.beginPath(); X.moveTo(R - 2, hy + 6); X.quadraticCurveTo(R + 10 + sw, hy + R * 0.6, R + 2 + sw, hy + R + 30); X.stroke();
    X.beginPath(); X.moveTo(-R + 2, hy + 6); X.quadraticCurveTo(-R - 10 - sw, hy + R * 0.6, -R - 2 - sw, hy + R + 30); X.stroke();
    X.restore();
  }
  function backBob(hy, hc) {
    X.beginPath();
    X.arc(0, hy, R + 8, Math.PI, Math.PI * 2);
    X.quadraticCurveTo(R + 14, hy + R * 0.45, R + 4, hy + R * 0.72);          // side falls to the jaw
    X.quadraticCurveTo(R - 6, hy + R * 0.86, R - 20, hy + R * 0.62);          // curls in under it
    X.lineTo(-R + 20, hy + R * 0.62);
    X.quadraticCurveTo(-R + 6, hy + R * 0.86, -R - 4, hy + R * 0.72);
    X.quadraticCurveTo(-R - 14, hy + R * 0.45, -R - 8, hy);
    X.closePath(); fs(hc, 3);
  }
  function fringe(hy, hc, f, kind) {
    const part = 10 * f;                                                       // a side part, on the side the face looks to
    X.beginPath();
    X.arc(0, hy, R + 2, Math.PI * 1.02, Math.PI * 1.98);
    X.quadraticCurveTo(R * 0.55, hy - R * (kind === 'bob' ? 0.2 : 0.35), part, hy - R * 0.62);
    X.quadraticCurveTo(-R * 0.6, hy - R * (kind === 'bob' ? 0.3 : 0.42), -R - 1, hy - 4);
    X.closePath(); fs(hc, 3);
  }
  window.head = function (o, hy, f) {
    if (o.hair !== 'long' && o.hair !== 'bob') return kitHead(o, hy, f);
    const hc = o.hairCol || '#3b2a20', sw = Math.sin((o.t || 0) * 1.7 + (o.x || 0) * 0.01) * 3;
    if (o.hair === 'long') backLong(hy, hc, sw); else backBob(hy, hc);
    kitHead(Object.assign({}, o, { hair: 'lf_none' }), hy, f);               // skin, light and face from the kit, no kit hair
    fringe(hy, hc, f || 1, o.hair);
  };
})();

// ---------- 24 Nov (owner note: "add more life… the scene must feel like it's from the real world") ----------
// Background life per place, drawn by the set so every angle of that place gets it. Rules kept:
// extras are generic, unnamed, wordless, muted in colour and smaller (further back) than the cast; each place gets one
// small thing that catches the eye; a place that must be empty in the story stays empty (the depot on the Saturday,
// the Sunday morning vault, the deserted lot).
const LF_EXTRAS = [
  { col: '#6b5a4a', col2: '#e8e2d6', hair: 'short', hairCol: '#2e2620', skin: '#d9a982', legCol: '#3a3630', shoe: '#222' },
  { col: '#7a6a8a', col2: '#f0ecf4', hair: 'bob', hairCol: '#2a1e18', skin: '#f0c8a8', legCol: '#3a3444', shoe: '#2a2026' },
  { col: '#4f6b5a', col2: '#e6ece6', hair: 'grey', glasses: 1, skin: '#e8bc98', legCol: '#2e3430', shoe: '#1e1e1e' },
  { col: '#8a6a3e', col2: '#f2ead8', hair: 'curly', hairCol: '#1e1612', skin: '#8a5a3c', legCol: '#3a3024', shoe: '#1c1610' },
  { col: '#5a6478', col2: '#eef0f4', hair: 'long', hairCol: '#c89a52', skin: '#f2cbaa', legCol: '#2c3240', shoe: '#22222a' },
  { col: '#3e4a5e', col2: '#dfe6ee', hair: 'cap', skin: '#c99a76', legCol: '#232a38', shoe: '#18181e' },
];
function lf_extra(i, o) { person(Object.assign({ t: (o && o.t) || 0, extra: 1 }, LF_EXTRAS[i % LF_EXTRAS.length], o)); }   // extra: 1 lets the sound plan walk them quieter
function lf_lifeOn(off) { const c = window.CUR; return !(c && off.includes(c.shot)); }
// 25 Nov rollout: a background sound marker. Life drawings call lf_sfx('key') on the frames where something you can hear happens
// (typing, a car passing, the kettle…). It draws nothing; sfx_plan.py wraps it and turns each first call per cut into one sound.
function lf_sfx(key) {}
function lf_loop(t, period, phase = 0) { return ((t + phase) % period) / period; }   // 0..1 repeating

// Bank lobby: two customers filling slips at a stand-up desk, a second teller counting, a customer at the far window,
// and the street outside the window (a car rolls past, a bird crosses) — the eye-catcher.
function lf_bankLife(t) {
  // street outside the window (clipped to the glass)
  X.save(); rr(67, 201, 406, 226, 6); X.clip();
  const cu = lf_loop(t, 7.5, 2);
  if (cu < 0.55) { const cx = lerp(-80, 560, cu / 0.55); rr(cx - 44, 392, 88, 24, 8); fs('#c8553d', 2); rr(cx - 26, 380, 50, 16, 6); fs('#9fd6ff', 2); circ(cx - 26, 418, 7); fs('#222', 0); circ(cx + 26, 418, 7); fs('#222', 0); }
  const bu = lf_loop(t, 11, 6); if (bu < 0.4) gull(lerp(500, 40, bu / 0.4), 250 + Math.sin(bu * 20) * 8, 0.5, t);
  X.restore();
  // stand-up slip desk at the back of the lobby with two customers writing
  const sw = Math.sin(t * 0.9);
  lf_extra(0, { x: 262 + sw * 3, y: 506, s: 0.6, face: 1, pose: 'write', t });
  lf_extra(1, { x: 392, y: 506, s: 0.6, face: -1, pose: 'write', t: t + 1.3 });
  rr(282, 430, 92, 14, 3); fs('#c9b48a', 2.5); rr(316, 444, 24, 62, 3); fs('#b39a6e', 2);   // the little desk between them
  // second teller behind the glass, far window, counting bills (hands busy)
  lf_extra(2, { x: 1160, y: 392, s: 0.78, face: -1, pose: 'write', t: t + 0.7 });
}
function lf_bankLifeFront(t) {
  // a customer at the far window, in front of the counter, shifting his weight, slip in hand
  lf_extra(3, { x: 1196 + Math.sin(t * 0.8) * 4, y: 548, s: 0.74, face: 1, pose: 'carry', t,
    hold: (x, y) => { rr(x - 14, y - 10, 28, 20, 2); fs('#f4f1e6', 2); } });
}

// Depot on a working day: a handler wheels a cash cart along the back aisle, a dispatcher checks a clipboard by the bay,
// and the forklift warning light turns over the bay door — the eye-catcher.
const LF_DEPOT_UNIFORM = { col: '#2a3650', col2: '#c9d2de', tie: '#162038', badge: '#a8985a', legCol: '#1b2438', shoe: '#14141a' };
const LF_DEPOT_EMPTY = ['sat_shift', 'hauling_cubes', 'loading_grind', 'morning_alarm', 'vault_timer_vcr', 'missed_camera'];
function lf_vaultLife(t) {
  const bl = (Math.sin(t * 5) + 1) / 2;   // rotating amber light over the bay
  circ(1066, 120, 12); fs('#f2a33a', 2); glow(1066, 120, 70 + 30 * bl, 'rgba(255,170,60,A)', 0.25 + 0.25 * bl);
  // depot staff wear the Loomis uniform (owner 25 Nov: no street clothes inside a secure cash depot), a shade darker than the cast
  lf_extra(5, Object.assign({ x: 1080, y: 486, s: 0.56, face: -1, pose: 'write', t: t + 2.1 }, LF_DEPOT_UNIFORM));
  const u = lf_loop(t, 12, 3);
  if (u < 0.72) {
    const x = lerp(1340, -140, u / 0.72);
    lf_extra(0, { ...LF_DEPOT_UNIFORM, hair: 'short', hairCol: '#2e2620', x, y: 488, s: 0.56, face: -1, walk: t * 6, pose: 'carry', t,
      hold: (hx, hy) => { rr(hx - 70, hy - 6, 64, 40, 4); fs('#3a4456', 2.5); lf_billStack(hx - 38, hy - 10, 0.5, '#e8c448', 0); circ(hx - 62, hy + 40, 7); fs('#111', 0); circ(hx - 14, hy + 40, 7); fs('#111', 0); } });
  }
}

// Mexico room: alone, but the world outside keeps going — a sail crossing the bay, a gull, the waves rolling in, and a gecko
// on the wall that freezes, then darts (the eye-catcher).
function lf_mexicoLife(t) {
  X.save(); rr(140, 110, 320, 230, 4); X.clip();
  for (let k = 0; k < 3; k++) { const wx = 142 + ((t * 26 + k * 110) % 330); line(wx, 286 + k * 14, wx + 40, 286 + k * 14, 3, 'rgba(255,255,255,.55)'); }   // waves rolling
  const su = lf_loop(t, 16, 4); { const sx = lerp(500, 120, su); poly([[sx, 262], [sx, 230], [sx + 18, 262]]); fs('#ffffff', 1.5); line(sx - 8, 264, sx + 22, 264, 3, '#7a5236'); }
  const gu = lf_loop(t, 9, 1); if (gu < 0.45) gull(lerp(120, 480, gu / 0.45), 180 + Math.sin(gu * 18) * 10, 0.45, t);
  X.restore();
  // gecko on the wall: still, then a quick dart, then still
  const GP = 8, gk = lf_loop(t, GP), dart = ease(clamp((gk - 0.6) / 0.12)), n = Math.floor(t / GP) % 6;   // 25 Nov: ping-pong over 4 spots, never jumps back
  const from = [0, 1, 2, 3, 2, 1][n], to = [1, 2, 3, 2, 1, 0][n], pos = from + (to - from) * dart, dir = to > from ? 1 : -1;
  const gx = 560 + pos * 55, gy = 262 - pos * 12;   // flatter path: stays on the wall below the ceiling line in closer angles too
  X.save(); X.translate(gx, gy); X.rotate(-0.35); X.scale(1.7 * dir, 1.7);   // big enough to catch the eye; faces the way it runs
  ell(0, 0, 16, 6); fs('#6aa84f', 1.5); circ(15, 0, 5); fs('#6aa84f', 1.5);
  X.beginPath(); X.moveTo(-14, 0); X.quadraticCurveTo(-30, 6 + Math.sin(t * 3) * 3, -38, 0); X.lineWidth = 3; X.strokeStyle = '#6aa84f'; X.stroke();
  for (const [lx, ly] of [[8, -6], [8, 6], [-8, -6], [-8, 6]]) line(lx, ly * 0.8, lx + (lx > 0 ? 6 : -6), ly * 1.6, 2.5, '#6aa84f');
  X.restore();
}
