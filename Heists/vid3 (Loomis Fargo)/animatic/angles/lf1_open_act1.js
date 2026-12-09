// LOOMIS FARGO (1997) — lf1_open_act1.js: Cold Open + Act I (shots 1–17, 80 unique shot:angle keys)
// Brink's-Mat craft bar: active camera dynamics, word-synced choreography, physical props, zero slide-deck filler.

// ---------- LOCAL HELPERS (prefix a1_) ----------
function a1_w(c, word) { return c.w(word, c.start - 0.15); }
function a1_u(c, word, d = 0.35, fb = 0.12) {
  const wt = a1_w(c, word);
  return wt < 1e8 ? (c.t - wt) / d : (c.tc - fb) / d;
}

function a1_steam(x, y, t, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.lineWidth = 3.2; X.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    const phase = t * 2.1 + i * 1.4;
    const a = 0.28 + 0.16 * Math.sin(phase);
    X.strokeStyle = `rgba(245,242,232,${a.toFixed(2)})`;
    X.beginPath();
    X.moveTo(i * 14, 0);
    X.quadraticCurveTo(i * 14 + Math.sin(phase) * 10, -24, i * 14 - Math.cos(phase) * 8, -50);
    X.stroke();
  }
  X.restore();
}

function a1_kitchenBack(t) {
  // Kitchen room + lamp + box TV WITHOUT table, so characters behind the table render first
  room(490, '#3a3430', '#5a5248');
  ceilingLamp(640, t, false);
  rr(90, 290, 140, 110, 10); fs('#3e434e', 3);
  rr(104, 304, 96, 78, 6); fs('#78a0b8', 2);
}

function a1_kitchenTable(x = 330, y = 455, w = 620, h = 28) {
  // Laminate tabletop + apron + legs drawn IN FRONT of characters standing/seated behind it
  rr(x + 35, y + h, 18, 128, 4); fs('#6c6e78', 3);
  rr(x + w - 55, y + h, 18, 128, 4); fs('#6c6e78', 3);
  rr(x + 26, y + h, w - 52, 20, 3); fs('#a69b86', 2.5);
  rr(x, y, w, h, 6); fs('#d4c9b2', 3);
}

// ---------- 25 Nov continuity: depot (freight_feeling / ghantt_pay) ----------
// One shrink-wrapped pallet on one spot of the depot floor, one parked cart, Ghantt on his marks; every angle of these
// moments draws a1_freightWorld (zoomed angles inside lf_cam).
const A1_PALLET = { x: 735, y: 598, w: 200, h: 196 };
function a1_pallet(label = 1) {
  const P = A1_PALLET, top = P.y - 20 - P.h;
  shadowAt(P.x + P.w / 2, P.y + 2, P.w * 1.25, 0.4);
  rr(P.x - 8, P.y - 20, P.w + 16, 20, 3); fs('#7a5838', 3);
  for (let k = 1; k < 4; k++) line(P.x - 8 + k * (P.w + 16) / 4, P.y - 20, P.x - 8 + k * (P.w + 16) / 4, P.y, 3, '#4a3420');
  lf_cashCube(P.x, top, P.w, P.h, 0.24);
  line(P.x + 18, top + 12, P.x + 62, top + P.h - 14, 7, 'rgba(255,255,255,.16)');   // shrink-wrap sheen
  line(P.x + P.w - 66, top + 10, P.x + P.w - 22, top + P.h - 16, 5, 'rgba(255,255,255,.13)');
  if (label > 0.02) {   // the VAULT FREIGHT label (slapped on in freight_feeling_cut1, stays on after)
    const k = lerp(1.5, 1, label);
    X.save(); X.translate(P.x + P.w / 2, top + P.h / 2 + 6); X.rotate(-0.06); X.scale(0.46 * k, 0.46 * k);
    rr(-105, -52, 210, 104, 4); fs('#f5efe0', 3);
    bigText(0, -24, 'VAULT FREIGHT', 20, INK, 'center', 'Anton');
    for (let bx = -76; bx <= 76; bx += 9) line(bx, 4, bx, 36, (bx % 3 === 0) ? 4 : 2, INK);
    X.restore();
  }
}
// Depot set for an angle drawn inside lf_cam(cx, cy, z): the set itself zooms, but the depot staff (lf_vaultLife) are
// drawn smaller around the back-aisle line so they always read as further back than the cast, never cast-sized.
function a1_vaultZ(t, cx, z) {
  lf_vault(t, { life: false });
  if (!lf_lifeOn(LF_DEPOT_EMPTY)) return;
  a1_vaultLifeZ(t, 1 / Math.pow(z, 0.75));
}
// same staff and timing as lf_vaultLife (lf0_sets.js), each figure on its own spot but scaled by k about its own feet
function a1_vaultLifeZ(t, k) {
  const bl = (Math.sin(t * 5) + 1) / 2;
  circ(1066, 120, 12); fs('#f2a33a', 2); glow(1066, 120, 70 + 30 * bl, 'rgba(255,170,60,A)', 0.25 + 0.25 * bl);
  lf_extra(5, Object.assign({ x: 1080, y: 486, s: 0.56 * k, face: -1, pose: 'write', t: t + 2.1 }, LF_DEPOT_UNIFORM));
  const u = lf_loop(t, 12, 3);
  if (u < 0.72) {
    const x = lerp(1340, -140, u / 0.72);
    lf_extra(0, { ...LF_DEPOT_UNIFORM, hair: 'short', hairCol: '#2e2620', x, y: 488, s: 0.56 * k, face: -1, walk: t * 6, pose: 'carry', t,
      hold: (hx, hy) => { rr(hx - 70, hy - 6, 64, 40, 4); fs('#3a4456', 2.5); lf_billStack(hx - 38, hy - 10, 0.5, '#e8c448', 0); circ(hx - 62, hy + 40, 7); fs('#111', 0); circ(hx - 14, hy + 40, 7); fs('#111', 0); } });
  }
}
function a1_freightWorld(c, o = {}) {
  if (o.z) a1_vaultZ(c.t, o.cx, o.z); else lf_vault(c.t);
  if (o.shade) shade(o.shade);
  a1_cart(200, 540, 0.78, 2);   // parked cart, left aisle
  if (o.ghantt) { const g = o.ghantt; shadowAt(g.x, 565, 86, 0.38); lf_ghantt(Object.assign({ y: 565, s: 0.84, face: 1, t: c.t }, g)); }
  a1_pallet(o.label ?? 1);
}

// ---------- 25 Nov continuity: trailer kitchen (michelle_glimpse / napkin_plan / pitch_beach) ----------
// One table (a1_kitchenTable), one seating plan: Steve left, Kelly centre, Ghantt right; Michelle (plum) stands on her
// own mark at the right end of the table with the coffee pot. Mugs: Steve's, Kelly's, Ghantt's (the one she pours).
const A1_K = { steve: 420, kelly: 610, ghantt: 800, michelle: 1075, s: 0.92, mugs: [495, 712, 920], keys: [560, 458] };   // mugs sit in the gaps between heads
function a1_coffeePot(x, y, tilt = 0, fill = 0.55) {   // glass carafe; handle at (x, y), body to its left
  X.save(); X.translate(x, y); X.rotate(-tilt);
  X.save(); circ(-30, 6, 21); X.clip(); X.fillStyle = '#3a2416'; X.fillRect(-60, 27 - 42 * fill, 60, 60); X.restore();
  circ(-30, 6, 21); X.lineWidth = 3; X.strokeStyle = INK; X.stroke();
  rr(-42, -22, 24, 12, 3); fs('#2b2b30', 2.5);
  poly([[-44, -14], [-58, -22], [-50, -8]]); fs('#d9e2ea', 2);
  X.beginPath(); X.moveTo(-10, -12); X.quadraticCurveTo(6, -4, -10, 16); X.lineWidth = 6; X.strokeStyle = '#2b2b30'; X.stroke();
  X.restore();
}
function a1_kitchenMichelle(c, o = {}) {   // Michelle on her mark; o.pour 0..1 tips the pot into Ghantt's mug
  const K = A1_K, pour = o.pour || 0;
  shadowAt(K.michelle, 542, 80, 0.3);
  if (pour > 0) {
    lf_michelle({ x: K.michelle, y: 540, s: K.s, face: -1, pose: 'point', mouth: 'smile', t: c.t });
    const hx = K.michelle - 92 * K.s, hy = 540 - 146 * K.s - 20;   // pot held up by its handle, above the mug rim
    a1_coffeePot(hx, hy, 0.75 * pour, 0.55 - 0.2 * pour);
    if (pour > 0.6) { const a = 0.75 * pour, sx = hx + (-58 * Math.cos(a) - 22 * Math.sin(a)), sy = hy + (58 * Math.sin(a) - 22 * Math.cos(a));
      X.beginPath(); X.moveTo(sx, sy); X.quadraticCurveTo(sx - 4, sy + 10, K.mugs[2] - 2, 418); X.lineWidth = 4; X.strokeStyle = '#4a2c18'; X.stroke(); }
  } else {
    lf_michelle({ x: K.michelle, y: 540, s: K.s, face: -1, pose: 'carry', mouth: 'smile', eyes: o.eyes, t: c.t,
      hold: (x, y) => { X.save(); X.translate(x, y); X.scale(1 / K.s, 1 / K.s); a1_coffeePot(0, 0, 0); X.restore(); } });
  }
}
function a1_keysFlat(u = 1) {   // Ghantt's key ring lying on the kitchen table (low angle); u pops it in
  const k = a1_pop(u), drop = (1 - ease(clamp(u))) * 40;
  X.save(); X.translate(A1_K.keys[0], A1_K.keys[1] - drop); X.scale(0.5 * k, 0.5 * k * 0.5); a1_keys(0, 0, 1, 0.25, 0); X.restore();
}
function a1_kitchenMugs(t, full = 1) {
  const M = A1_K.mugs;
  mug(M[0], 458, 0.7); a1_steam(M[0], 412, t, 0.5);
  mug(M[1], 458, 0.7); a1_steam(M[1], 412, t + 0.9, 0.5);
  mug(M[2], 458, 0.7); if (full > 0.7) a1_steam(M[2], 412, t + 1.7, 0.5);
}
// the three at the table, seated (michelle_glimpse) — o.pull 0..1 slides Steve's and Ghantt's chairs in
function a1_kitchenSeated(c, o = {}) {
  const K = A1_K, pull = o.pull ?? 1;
  lf_steve({ x: lerp(K.steve - 80, K.steve, pull), y: 515, s: K.s, face: 1, pose: 'sit', mouth: 'smile', t: c.t });
  lf_kelly({ x: K.kelly, y: 515, s: K.s, face: 1, pose: 'sit', mouth: o.kellySmile ? 'smile' : undefined, t: c.t });
  lf_ghantt({ x: lerp(K.ghantt + 50, K.ghantt, pull), y: 515, s: K.s, face: -1, pose: 'sit', t: c.t });
}

function a1_keys(x, y, s = 1, rot = 0, t = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  // Shadow
  X.save(); X.translate(6, 8); circ(0, 0, 34); X.lineWidth = 8; X.strokeStyle = 'rgba(0,0,0,.28)'; X.stroke(); X.restore();
  // Heavy brass key ring
  circ(0, 0, 34); X.lineWidth = 8; X.strokeStyle = '#c89e3c'; X.stroke();
  circ(0, 0, 34); X.lineWidth = 2.5; X.strokeStyle = INK; X.stroke();
  const angs = [-0.42, -0.08, 0.28, 0.62, 0.96];
  angs.forEach((a, i) => {
    X.save(); X.translate(28, 4); X.rotate(a);
    const len = 92 + (i % 2) * 18;
    rr(0, -11, 24, 22, 6); fs(i % 2 ? '#e8c448' : '#d2aa44', 2.4);
    circ(10, 0, 4.5); fs('#2b3342', 1.5);
    rr(20, -6, len - 20, 12, 3); fs(i % 2 ? '#f0cf5c' : '#cfa642', 2.2);
    // Notched teeth
    for (let k = 0; k < 3; k++) { rr(len - 34 + k * 10, 5, 6, 8 + (k + i) % 2 * 4, 1); fs('#c89c36', 1.6); }
    X.restore();
  });
  glint(84, -14, 0.85, t);
  X.restore();
}

function a1_pistol(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  // Leather belt holster + service pistol grip
  X.fillStyle = 'rgba(0,0,0,.3)'; rr(-72, -26, 152, 86, 14); X.fill();
  poly([[-72, -30], [74, -22], [62, 24], [-34, 24], [-58, 72], [-88, 62]]); fs('#3a281e', 3.5);
  rr(-16, -28, 18, 52, 4); fs('#2a1c14', 2.2);
  circ(-7, 0, 5); fs('#d8b24c', 1.5);
  // Grip poking out
  poly([[-68, -22], [-102, 22], [-70, 44], [-38, 6]]); fs('#222630', 3);
  line(-86, 16, -64, 30, 2.5, '#464e60');
  X.restore();
}

function a1_lock(x, y, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  // Brushed steel rear door panel + seam
  rr(-270, -200, 540, 400, 16); fs('#c4cedc', 4);
  line(-160, -200, -160, 200, 5, '#525b6c');
  // Rivets along edge
  for (let ry = -160; ry <= 160; ry += 64) {
    circ(-190, ry, 8); fs('#8b96a8', 2.5);
    circ(230, ry, 8); fs('#8b96a8', 2.5);
  }
  // Heavy recessed latch housing
  rr(-62, -108, 124, 216, 12); fs('#4c5668', 3.8);
  rr(-46, -92, 92, 184, 8); fs('#353d4c', 2.5);
  // Steel handle bar
  rr(-24, -76, 48, 86, 8); fs('#8c96a6', 3);
  // Spotless brass key cylinder
  circ(0, 48, 30); fs('#d8b44c', 3.2);
  circ(0, 48, 18); fs('#ebd072', 2);
  rr(-3.5, 36, 7, 24, 2); fs('#1a1d26', 0);
  // Clean chrome highlight (zero pry marks!)
  line(-36, -80, -36, 78, 3, 'rgba(255,255,255,.32)');
  X.restore();
}

function a1_depotExt(t) {
  // Dusk sky gradient over Suttle Avenue, Charlotte
  const g = X.createLinearGradient(0, 0, 0, 460);
  g.addColorStop(0, '#101a30');
  g.addColorStop(0.65, '#253554');
  g.addColorStop(1, '#5d5364');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 660);
  // Distant NC pine treeline
  X.fillStyle = '#121b2b';
  for (let x = -40; x < W + 60; x += 58) {
    poly([[x, 455], [x + 34, 340 + rnd(x) * 60], [x + 68, 455]]); X.fill();
  }
  // Asphalt lot & painted yellow bay guide lines
  X.fillStyle = '#252b38'; X.fillRect(-200, 448, W + 400, 360);
  line(-200, 448, W + 200, 448, 4, INK);
  for (const gx of [330, 600, 870]) { line(gx, 452, gx - 55, 680, 4, 'rgba(225,190,74,.42)'); }
  // Main plain brick Loomis, Fargo warehouse
  rr(165, 195, 950, 256, 6); fs('#6c483e', 3.8);
  // Subtle brick courses
  X.strokeStyle = 'rgba(30,18,14,.22)'; X.lineWidth = 2;
  for (let by = 220; by < 445; by += 24) line(170, by, 1110, by, 1.5, 'rgba(30,18,14,.22)');
  // Roof parapet & flashing
  rr(155, 182, 970, 20, 4); fs('#454c5c', 3);
  // Three steel loading bays
  for (const bx of [245, 525, 805]) {
    rr(bx, 286, 205, 165, 4); fs('#1f2634', 3.2);
    for (let sy = 304; sy < 350; sy += 16) line(bx + 4, sy, bx + 201, sy, 2, '#3a4354');
    // Yellow safety bollards
    rr(bx - 16, 408, 12, 42, 4); fs('#e2b83e', 2.2);
    rr(bx + 209, 408, 12, 42, 4); fs('#e2b83e', 2.2);
    // Warm floodlamp over each bay
    rr(bx + 84, 266, 36, 12, 3); fs('#e8d89c', 2);
    glow(bx + 102, 290, 140, 'rgba(255,220,145,A)', 0.22);
  }
  // Roof sign (sits at y = 132..182, keeping y <= 52 clear for SUTTLE AVENUE tape)
  rr(410, 130, 460, 52, 6); fs('#1a2a46', 3.5);
  bigText(640, 157, 'LOOMIS, FARGO & CO.', 29, '#f0cc54', 'center', 'Anton');
  // Blinking exterior security camera
  lf_camRed(1070, 214, t, 0.9);
}

function a1_cart(x, y, s = 1, load = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 4, 130, 0.38);
  rr(-60, -24, 120, 14, 4); fs('#6c7484', 2.8);
  line(-56, -24, -64, -92, 5, '#545c6c');
  line(-64, -92, -46, -92, 5, '#545c6c');
  circ(-40, -6, 11); fs('#1d2028', 2.5);
  circ(40, -6, 11); fs('#1d2028', 2.5);
  if (load > 0) {
    lf_cashCube(-46, -78, 92, 54, 0.16);
    if (load > 1) lf_cashCube(-42, -126, 84, 48, 0.16);
  }
  X.restore();
}

function a1_paystub(x, y, s = 1, rot = -0.02, lineU = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-302, -148, 620, 316, 6); X.fill();
  // 1997 green-tint tractor-feed payroll stub
  rr(-310, -158, 620, 316, 6); fs('#eef2e4', 3.5);
  // Perforated sprocket edges
  for (const sx of [-292, 292]) {
    line(sx + (sx < 0 ? 16 : -16), -154, sx + (sx < 0 ? 16 : -16), 154, 1.5, 'rgba(0,0,0,.22)');
    for (let sy = -132; sy <= 132; sy += 33) { circ(sx, sy, 5.5); fs('#1c4235', 1.5); }
  }
  // Header strip
  rr(-268, -144, 536, 46, 4); fs('#22385c', 2.5);
  bigText(0, -120, 'LOOMIS, FARGO & CO.  ·  EARNINGS STATEMENT', 19, '#f2e8cc', 'center', 'Hand');
  // Grid boxes
  rr(-264, -84, 256, 62, 4); fs('#f7f9f0', 2);
  bigText(-136, -66, 'EMPLOYEE / ROLE', 14, '#5a6470', 'center', 'Hand');
  bigText(-136, -40, 'D. GHANTT · VAULT SUPV.', 18, INK, 'center', 'Hand');
  rr(8, -84, 256, 62, 4); fs('#f7f9f0', 2);
  bigText(136, -66, 'PAY PERIOD', 14, '#5a6470', 'center', 'Hand');
  bigText(136, -40, 'SEP 1997 · CHARLOTTE', 18, INK, 'center', 'Hand');
  // Rate + Hours highlight boxes
  rr(-264, -6, 256, 134, 4); fs('#e3edd9', 2.4);
  bigText(-136, 20, 'HOURLY RATE', 16, '#3c5240', 'center', 'Hand');
  bigText(-136, 76, '$8.15 / HR', 44, '#18301e', 'center', 'Anton');
  rr(8, -6, 256, 134, 4); fs('#f5efe0', 2.4);
  bigText(136, 20, 'WEEKLY SHIFT', 16, '#5a4e3e', 'center', 'Hand');
  bigText(136, 76, '75 HRS', 40, '#8a2622', 'center', 'Anton');
  // Animated red marker underline under $8.00 / HR
  if (lineU > 0) {
    const k = ease(clamp(lineU));
    line(-236, 108, lerp(-236, -36, k), 108, 7, '#d0342c');
  }
  X.restore();
}

function a1_addingMachine(x, y, t, val, u, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  // Paper tape curling out top
  const roll = ease(clamp(u));
  X.save();
  rr(-86, -245 - roll * 34, 172, 130 + roll * 34, 4); fs('#f6f1e4', 2.8);
  bigText(0, -214 - roll * 18, '$17,300,000', 18, '#2a3442', 'center', 'Hand');
  bigText(0, -186 - roll * 18, '÷ $8.15 / HR', 18, '#2a3442', 'center', 'Hand');
  line(-64, -166 - roll * 18, 64, -166 - roll * 18, 2, '#5a6270');
  bigText(0, -142 - roll * 18, '≈ 1,000 YRS', 20, '#c8342c', 'center', 'Anton');
  X.restore();
  // Machine chassis
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-162, -112, 340, 320, 18); X.fill();
  rr(-170, -120, 340, 320, 18); fs('#363d4c', 4);
  rr(-150, -104, 300, 18, 4); fs('#1b202a', 2);
  // Green phosphor readout
  rr(-142, -74, 284, 78, 8); fs('#162b1f', 3);
  glow(0, -35, 140, 'rgba(90,235,135,A)', 0.16);
  const shown = Math.round(val * ease(clamp(u)));
  bigText(0, -34, `~${shown.toLocaleString('en-US')} YRS`, 46, '#7cf2a0', 'center', 'Anton');
  // Tactile keypad
  const cols = ['#566074', '#566074', '#566074', '#c83b32'];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const kx = -126 + c * 68, ky = 22 + r * 40;
      const press = (Math.floor(t * 7) % 16 === r * 4 + c) ? 2 : 0;
      rr(kx, ky + press, 52, 30, 6); fs(cols[c], 2.2);
    }
  }
  X.restore();
}

function a1_vaultDoorBig(x, y, r, spin = 0) {
  X.save(); X.translate(x, y);
  circ(0, 0, r + 26); fs('#4a5364', 4.5);
  circ(0, 0, r); fs('#8d95a3', 4);
  circ(0, 0, r * 0.74); fs('#727a88', 3);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    circ(Math.cos(a) * r * 0.87, Math.sin(a) * r * 0.87, 10); fs('#4e5666', 2);
  }
  X.save(); X.rotate(spin);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    line(0, 0, Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56, 13, '#d4dce6');
    circ(Math.cos(a) * r * 0.56, Math.sin(a) * r * 0.56, 14); fs('#d8b04a', 2.5);
  }
  circ(0, 0, 30); fs('#d8b04a', 3.5);
  X.restore();
  X.restore();
}

function a1_timerDial(x, y, r, ang, t = 0) {
  X.save(); X.translate(x, y);
  X.fillStyle = 'rgba(0,0,0,.35)'; circ(8, 10, r + 14); X.fill();
  circ(0, 0, r + 14); fs('#9e7c34', 4);
  circ(0, 0, r); fs('#cfa64a', 3.5);
  circ(0, 0, r * 0.82); fs('#f6f1e4', 3);
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12;
    const inner = i % 2 === 0 ? 0.65 : 0.72;
    line(Math.cos(a) * r * inner, Math.sin(a) * r * inner, Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8, i % 2 === 0 ? 3.5 : 2, '#2a2e38');
  }
  bigText(0, -r * 0.44, 'TIME LOCK', 18, '#4a5262', 'center', 'Hand');
  bigText(0, r * 0.48, '72 HR', 22, '#8a2b26', 'center', 'Anton');
  // Rotating pointer
  X.save(); X.rotate(ang);
  line(-20, 0, r * 0.64, 0, 8, '#c83b32');
  circ(0, 0, 16); fs('#3c4352', 3);
  X.restore();
  // Glass specular arc
  X.beginPath(); X.arc(0, 0, r * 0.72, 3.6, 4.5); X.lineWidth = 7; X.strokeStyle = 'rgba(255,255,255,.35)'; X.stroke();
  glint(r * 0.45, -r * 0.45, 0.7, t);
  X.restore();
}

function a1_napkin(x, y, s = 1, rot = -0.03, o = {}) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-262, -182, 540, 380, 10); X.fill();
  // Crinkled paper napkin
  rr(-270, -190, 540, 380, 10); fs('#f7f3e8', 3.2);
  // Fold crease lines
  line(0, -186, 0, 186, 1.8, 'rgba(120,110,95,.22)');
  line(-266, 0, 266, 0, 1.8, 'rgba(120,110,95,.22)');
  // Coffee ring stain in corner
  circ(196, -124, 42); X.lineWidth = 4; X.strokeStyle = 'rgba(138,94,54,.26)'; X.stroke();
  // Handwritten ballpoint ink header
  bigText(-236, -152, o.title || 'KITCHEN NAPKIN PLAN', 24, '#244070', 'left', 'Hand');
  line(-236, -132, 110, -132, 2.5, '#244070');
  const rows = o.rows || ['1. LOAD UNMARKED VAN (SAT)', '2. HAND OFF CASH IN LOT', '3. HIDE IN MEXICO'];
  rows.forEach((txt, i) => {
    const ry = -72 + i * 86;
    bigText(-185, ry, txt, 24, '#223b68', 'left', 'Hand');
    if (o.ticks && o.ticks[i] > 0) lf_tick(-222, ry, o.ticks[i], 0.95, '#2d8a4e');
    if (o.crosses && o.crosses[i] > 0) lf_cross(-222, ry, o.crosses[i], 0.95, '#c83b32');
  });
  X.restore();
}

function a1_briefcase(x, y, s = 1, openU = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-215, -45, 445, 240, 14); X.fill();
  // Open lid behind
  const lidH = lerp(12, 165, ease(clamp(openU)));
  if (openU > 0.05) {
    rr(-210, -50 - lidH, 420, lidH + 10, 12); fs('#4a3224', 4);
    rr(-194, -36 - lidH, 388, lidH - 12, 6); fs('#6c4b36', 2);
  }
  // Bottom case
  rr(-210, -50, 420, 230, 12); fs('#5c3d2a', 4);
  rr(-192, -32, 384, 194, 8); fs('#2d1e15', 2.5);
  // Crisp $100 stacks inside
  if (openU > 0.25) {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        lf_billStack(-128 + c * 86, 8 + r * 54, 1.15, '#d8b44c', 0);
      }
    }
  }
  // Brass clasps & handle
  rr(-130, 166, 26, 20, 4); fs('#e4be50', 2);
  rr(104, 166, 26, 20, 4); fs('#e4be50', 2);
  rr(-44, 178, 88, 22, 8); fs('#3e281c', 3);
  X.restore();
}

function a1_atm(x, y, s = 1, t = 0, spitU = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.38)'; rr(-175, -212, 368, 440, 16); X.fill();
  // ATM steel surround
  rr(-185, -222, 370, 444, 16); fs('#323d50', 4);
  rr(-164, -200, 328, 400, 10); fs('#445168', 3);
  // Top sign
  rr(-142, -184, 284, 42, 6); fs('#1d2e4c', 2.5);
  bigText(0, -162, '24-HOUR BANK ATM', 22, '#f0cc54', 'center', 'Anton');
  // Glowing blue CRT screen
  rr(-138, -126, 210, 134, 8); fs('#5eaad2', 3);
  glow(-33, -59, 130, 'rgba(110,205,255,A)', 0.2);
  bigText(-33, -78, 'DISPENSING', 22, '#102438', 'center', 'Hand');
  bigText(-33, -38, '$20 BILLS', 34, '#0f2030', 'center', 'Anton');
  // Side buttons & card slot
  for (let i = 0; i < 3; i++) { rr(84, -110 + i * 38, 46, 24, 4); fs('#cfd6e2', 2); }
  rr(80, 18, 56, 12, 3); fs('#171c26', 2);
  circ(108, 42, 5); fs(Math.sin(t * 7) > 0 ? '#5cf088' : '#265c36', 1.5);
  // Cash dispenser slot
  rr(-136, 48, 204, 34, 6); fs('#171c26', 3);
  // Spitting $20 stacks!
  const k = clamp(spitU);
  if (k > 0) {
    const n = Math.min(4, Math.floor(k * 4.5) + 1);
    for (let i = 0; i < n; i++) {
      const slide = clamp((k * 4.5) - i);
      const oy = lerp(66, 128 + i * 20, ease(slide));
      lf_billStack(-34 + (i % 2 ? 12 : -12), oy, 1.25, '#e8c448', i === n - 1 ? 0.22 : 0);
    }
  }
  X.restore();
}

// =========================================================================
// 1. van_found (4 keys)
// =========================================================================
def('van_found:road_wide', c => {
  lf_road(c.t, { dawn: true, police: true, policeX: 1120 });
  lf_vanOpen(470, 562, 1.0, { open: false });
  // 25 Nov continuity (life/road.js ROAD_LIFE): officer A walks up from the patrol car on the right, officer B is already
  // at the van's left side; every later angle keeps A right of the van and B left of it.
  const x1 = lerp(930, lf_roadOfficerX(470, 'A'), ease(c.u)), x2 = lf_roadOfficerX(470, 'B');
  const walkOn = c.u < 0.94 ? c.u * 7 : 0;
  // Sweeping police flashlight beams across the dawn mist
  lf_flashlight(x1 - 24, 515, Math.PI + 0.08 + Math.sin(c.t * 2.2) * 0.14, 420, 0.32);
  lf_flashlight(x2 + 22, 520, 0.1 + Math.cos(c.t * 1.9) * 0.1, 300, 0.26);
  shadowAt(x1, 582, 84, 0.36);
  lf_officer({ x: x1, y: 582, s: 0.72, face: -1, walk: walkOn, t: c.t });
  shadowAt(x2, 586, 84, 0.36);
  lf_officer({ x: x2, y: 586, s: 0.72, face: 1, t: c.t + 0.5 });
  lf_tag(640, 82, 'CHARLOTTE, NORTH CAROLINA', a1_u(c, 'charlotte', 0.35, 0.2), 26);
}, {
  push: [1.0, 1.08], focus: [520, 440], hand: 1.6,
  cam: c => ({ x: lerp(-35, 25, ease(c.u)), y: 0 })
});

def('van_found:van_rear', c => {
  lf_road(c.t, { dawn: true, police: true, policeX: 1090 });
  X.save(); lf_cam(540, 445, 1.52);
  lf_vanOpen(540, 595, 1.08, { open: false });
  // 25 Nov continuity: officer B keeps his spot at the van's left, torch on the doors
  const bx = lf_roadOfficerX(540, 'B');
  lf_flashlight(bx + 24, 518, 0.06 + Math.cos(c.t * 1.9) * 0.06, 260, 0.24);
  shadowAt(bx, 598, 92, 0.4);
  lf_officer({ x: bx, y: 598, s: 0.8, face: 1, t: c.t + 0.5 });
  // Officer steps up and reaches for the rear steel latch on "pull"
  const reach = ease(clamp(a1_u(c, 'pull', 0.4, 0.75)));
  const ox = lerp(755, 705, ease(c.u));
  shadowAt(ox, 598, 92, 0.4);
  lf_officer({ x: ox, y: 598, s: 0.8, face: -1, walk: c.u < 0.7 ? c.u * 6 : 0, pose: reach > 0.1 ? 'point' : 'stand', t: c.t });
  lf_flashlight(ox - 34, 515, Math.PI + 0.06 - reach * 0.15, 320, 0.34);
  X.restore();
  lf_ots(1120, 620, 1.15, '#0e1422');
}, {
  push: [1.0, 1.1], focus: [580, 420], hand: 2.0,
  cam: c => ({ rot: -0.018 })
});

def('van_found:van_open', c => {
  lf_shake(c, c.start + 0.22, 16, 0.36);
  lf_road(c.t, { dawn: true, police: true, policeX: 1080 });
  const openU = ease(clamp(c.tc / 0.38));
  // Emerald spill across the damp tarmac
  if (openU > 0.2) {
    ell(580, 608, 280 * openU, 36 * openU);
    X.fillStyle = `rgba(75,235,125,${(0.22 * openU).toFixed(2)})`; X.fill();
  }
  lf_vanOpen(580, 588, 1.14, { open: openU > 0.18, cash: openU });
  // Unnamed officers recoil wide-eyed (live COP lip-sync wired!)
  const stepBack = ease(clamp((c.tc - 0.18) / 0.45));
  const copMouth = lf_talk(c, 'COP', openU > 0.25 ? 'o' : '');
  shadowAt(330 - stepBack * 26, 610, 92, 0.4);
  lf_officer({ x: 330 - stepBack * 26, y: 610, s: 0.82, face: 1, eyes: openU > 0.25 ? 'wide' : 'dot', mouth: copMouth, t: c.t });
  shadowAt(905 + stepBack * 24, 610, 92, 0.4);
  lf_officer({ x: 905 + stepBack * 24, y: 610, s: 0.82, face: -1, eyes: openU > 0.25 ? 'wide' : 'dot', mouth: copMouth, t: c.t + 0.4 });
  lf_bub(188, 232, 'Hold on.', a1_u(c, 'doors', 0.25, 0.35), 285, 395);
}, {
  push: [1.0, 1.09], focus: [580, 420], hand: 2.4
});

def('van_found:cash_pile', c => {
  lf_road(c.t, { dawn: true });
  X.save(); lf_cam(640, 452, 1.84);
  lf_vanOpen(535, 595, 1.18, { open: true, cash: 1.0 });
  X.restore();
  glow(520, 430, 360, 'rgba(70,240,120,A)', 0.22 + 0.06 * Math.sin(c.t * 4));
  // Big foreground officer leaning in & live lip-syncing the COP banter line!
  window._pbHideBanter = true;
  const isCop = c.speaker === 'COP';
  const bob = isCop ? c.amp * 6 * Math.sin(c.t * 22) : 0;
  lf_bust(1015, 468 + bob, 1.82, LF_CAST.officer, {
    face: -1, eyes: 'wide', mouth: lf_talk(c, 'COP', 'o'), t: c.t
  });
  lf_tag(540, 46, '$3,300,000 LEFT BEHIND', lf_cu(c, 0.15, 0), 38, '#2c7a44');
}, {
  push: [1.0, 1.12], focus: [600, 420], hand: 1.8
});

// =========================================================================
// 2. van_clues (5 keys)
// =========================================================================
def('van_clues:cab_mid', c => {
  lf_road(c.t, { dawn: true, police: true, policeX: 1120 });
  X.save(); lf_cam(580, 465, 1.42);
  lf_vanOpen(580, 590, 1.14, { open: true, cash: 0.88 });
  // Scattered clues glinting on the steel bay floor
  a1_keys(500, 524, 0.42, 0.25, c.t);
  lf_vhs(615, 526, 0.42, 'SEC 1');
  a1_pistol(688, 528, 0.42, -0.15);
  // Sweeping flashlight cone across the clues
  const sw = Math.sin(c.tc * 1.4) * 0.24;
  lf_flashlight(815, 470, Math.PI + 0.16 + sw, 420, 0.36);
  shadowAt(845, 600, 92, 0.4);
  lf_officer({ x: 845, y: 600, s: 0.82, face: -1, pose: 'point', t: c.t });
  // 25 Nov continuity: officer B still at the van's left
  const bx = lf_roadOfficerX(580, 'B');
  shadowAt(bx, 600, 92, 0.4);
  lf_officer({ x: bx, y: 600, s: 0.82, face: 1, eyes: 'wide', t: c.t + 0.5 });
  X.restore();
  lf_ots(120, 625, 1.25, '#0d1320');
}, {
  push: [1.0, 1.08], focus: [580, 475], hand: 2.2,
  cam: c => ({ x: lerp(30, -25, ease(c.u)), y: 0 })
});

def('van_clues:keys_cu', c => {
  lf_desk(c.t);
  lf_cashPile(680, 580, 9, 1.35, 0.22);
  const dropU = ease(clamp(c.tc / 0.42));
  lf_shake(c, c.start + 0.36, 10, 0.25);
  a1_keys(lerp(820, 565, dropU), lerp(240, 365, dropU), 1.35, lerp(0.5, 0.1, dropU), c.t);
  // Gloved police hand setting the vault keys down
  lf_hand(lerp(840, 1180, ease(clamp((c.tc - 0.32) / 0.55))), lerp(260, 440, dropU), -0.95, 1.05, '#1f2f52', '#d2e2f2', '#d8e6f0');
}, {
  push: [1.0, 1.08], focus: [600, 380], whipIn: 1
});

def('van_clues:tapes_cu', c => {
  lf_desk(c.t);
  const t1 = ease(clamp(c.tc / 0.45));
  const pDrop = ease(clamp(a1_u(c, 'pistol', 0.35, 0.55)));
  lf_shake(c, a1_w(c, 'pistol') + 0.22, 12, 0.3);
  X.save(); lf_glide(c, [540, 390, 1.08], [720, 415, 1.04]);
  lf_vhs(lerp(240, 445, t1), 370, 1.32, 'SECURITY 1');
  lf_vhs(lerp(310, 715, t1), 405, 1.32, 'SECURITY 2');
  if (pDrop > 0.02) a1_pistol(950, lerp(-80, 480, pDrop), 1.15, -0.14);
  X.restore();
}, {
  push: [1.0, 1.04], focus: [640, 380]
});

def('van_clues:lock_cu', c => {
  X.fillStyle = '#1f2736'; X.fillRect(-100, -100, W + 200, H + 200);
  a1_lock(640, 370, 1.05);
  // Live optical magnifying glass sweeping across the spotless brass lock cylinder
  const lx = lerp(930, 640, ease(clamp(c.tc / 1.15))) + Math.sin(c.tc * 1.8) * 18;
  const ly = lerp(285, 418, ease(clamp(c.tc / 1.15)));
  lf_lensed(lx, ly, 122, 1.55, () => {
    X.fillStyle = '#1f2736'; X.fillRect(0, 0, W, H);
    a1_lock(640, 370, 1.05);
  });
  lf_mag(lx, ly, 122, 0.72);
  glint(654, 405, 1.05, c.t);
  lf_tag(640, 102, 'ZERO FORCED ENTRY', lf_cu(c, 0.15, 0), 38, '#c83b32');
}, {
  push: [1.0, 1.09], focus: [640, 375], hand: 1.4
});

def('van_clues:van_open', c => {
  lf_road(c.t, { dawn: true, police: true, policeX: 1090 });
  lf_vanOpen(640, 588, 1.12, { open: true, cash: 1.0 });
  shadowAt(920, 608, 86, 0.38);
  lf_officer({ x: 920, y: 608, s: 0.78, face: -1, pose: 'handsUp', up: 0.55, eyes: 'worry', t: c.t });
  // 25 Nov continuity: officer B still at the van's left
  const bx = lf_roadOfficerX(640, 'B');
  shadowAt(bx, 608, 86, 0.38);
  lf_officer({ x: bx, y: 608, s: 0.78, face: 1, eyes: 'worry', t: c.t + 0.5 });
}, {
  push: [1.08, 0.98], focus: [640, 440], hand: 1.5
});

// =========================================================================
// 3. van_math (4 keys)
// =========================================================================
def('van_math:desk_top', c => {
  lf_desk(c.t);
  const cashDrop = ease(clamp(a1_u(c, 'leftover', 0.35, 0.25)));
  lf_shake(c, a1_w(c, 'leftover') + 0.22, 12, 0.3);
  const houseU = ease(clamp((c.tc - 1.2) / 1.1));
  const tilt = lerp(0.06, -0.24, cashDrop) + houseU * 0.24;
  lf_scale(640, 442, tilt,
    (x, y) => { if (cashDrop > 0.05) lf_cashPile(x, y - 6 - (1 - cashDrop) * 140, 9, 0.68, 0.24); },
    (x, y) => {
      const n = Math.min(12, Math.floor(houseU * 14));
      for (let i = 0; i < n; i++) lf_house(x + ((i % 4) - 1.5) * 26, y - 10 - Math.floor(i / 4) * 20, 0.52);
    });
  lf_tag(250, 96, '1997 DOLLARS', a1_u(c, '1997', 0.3, 0.15), 26);
}, {
  push: [1.0, 1.06], focus: [640, 410], whipIn: -1
});

def('van_math:scale_pan', c => {
  // Bright Paper Billions daytime wood desk contrast!
  lf_dayDesk(c.t);
  const startU = a1_u(c, 'twenty', 1.9, 0.05);
  X.save(); lf_glide(c, [470, 355, 1.15], [760, 405, 1.03]);
  const cols = ['#f7f3e8', '#efe6d6', '#e4eef5', '#f5e7dc'];
  const roofs = ['#a83e36', '#3d5878', '#6c4e38', '#336b4f'];
  for (let i = 0; i < 22; i++) {
    const col = i % 6, row = Math.floor(i / 6);
    const pop = easeOutBack(clamp(startU * 2.2 - i * 0.065));
    if (pop <= 0.01) continue;
    X.save();
    X.translate(275 + col * 145, 255 + row * 116);
    X.scale(pop, pop);
    lf_house(0, 0, 1.16, cols[i % 4], roofs[i % 4]);
    X.restore();
  }
  X.restore();
  lf_screen(() => {
    rr(880, 56, 360, 82, 12); fs('#faf6ea', 3.5);
    counter(1060, 98, 22, clamp(startU * 1.15), 50, '#186434', '', ' HOMES');
  });
}, {
  push: [1.0, 1.04], focus: [640, 380]
});

def('van_math:van_open', c => {
  // Pure black handwritten Paper Billions beat card snapping into the glowing open van!
  if (c.tc < 2.35) {
    lf_blackCard(c, 'Zero gunfire. Zero alarms.', 'And $3.3 million left behind.', 0.35);
    return;
  }
  lf_road(c.t, { dawn: true, police: true, policeX: 1110 });
  lf_vanOpen(620, 588, 1.12, { open: true, cash: 1.0 });
  // 25 Nov continuity: officer A still at the van's right
  const ax = lf_roadOfficerX(620, 'A');
  shadowAt(ax, 608, 86, 0.36);
  lf_officer({ x: ax, y: 608, s: 0.8, face: -1, eyes: 'worry', t: c.t });
  shadowAt(320, 608, 86, 0.36);
  lf_officer({ x: 320, y: 608, s: 0.8, face: 1, pose: 'handsUp', up: 0.45, eyes: 'worry', t: c.t });
  lf_bub(285, 330, '?', a1_u(c, 'stranger', 0.3, 0.55), 325, 445, 'think');
}, {
  push: [1.0, 1.07], focus: [620, 440], hand: 1.6,
  cam: c => ({ x: lerp(28, -28, ease(c.u)), y: 0 })
});

def('van_math:cash_pile', c => {
  lf_road(c.t, { dawn: true });
  X.save(); lf_cam(640, 472, 1.72);
  lf_vanOpen(640, 598, 1.14, { open: true, cash: 1.0 });
  X.restore();
  // Faint emerald ghosts of tiny houses floating above the cash
  const gu = ease(clamp(a1_u(c, 'twenty', 0.5, 0.35)));
  if (gu > 0.02) {
    X.save(); X.globalAlpha = 0.24 * gu;
    for (let i = 0; i < 6; i++) lf_house(340 + i * 120, 240 + Math.sin(c.t * 2 + i) * 6, 0.85, '#8cf2ad', '#389958');
    X.restore();
  }
  lf_tag(640, 108, 'WHY WALK AWAY?', lf_cu(c, 0.15, 0), 42, '#c83b32');
}, {
  push: [1.0, 1.13], focus: [640, 430], hand: 2.0
});

// =========================================================================
// 4. cold_hook (3 unique keys; desk_top appears TWICE!)
// =========================================================================
def('cold_hook:desk_top', c => {
  lf_desk(c.t);
  const w17 = c.w('seventeen');
  if (c.start < c.sh.start + 0.05) {   // first cut of the shot (the second desk_top cut starts 0.5 s before "seventeen")
    // Visit 1: "The answer sits right on the ledger. One lone supervisor clears out..."
    X.save(); lf_glide(c, [540, 390, 1.06], [700, 375, 1.02]);
    // Open green accountant's ledger book
    X.fillStyle = 'rgba(0,0,0,.35)'; rr(238, 188, 690, 405, 12); X.fill();
    rr(230, 180, 690, 405, 12); fs('#244737', 4);
    rr(248, 198, 316, 368, 6); fs('#f6f1e2', 2.5);
    rr(584, 198, 316, 368, 6); fs('#f6f1e2', 2.5);
    line(574, 196, 574, 568, 5, '#192a22');
    for (let r = 0; r < 9; r++) {
      line(268, 250 + r * 34, 542, 250 + r * 34, 1.8, 'rgba(40,90,70,.22)');
      line(604, 250 + r * 34, 878, 250 + r * 34, 1.8, 'rgba(40,90,70,.22)');
    }
    bigText(405, 224, 'CHARLOTTE DEPOT LEDGER', 17, '#223850', 'center', 'Hand');
    bigText(742, 224, 'OCT 4, 1997 · AUDIT', 17, '#8a2b26', 'center', 'Hand');
    // Reaching hand drops supervisor badge + keys onto ledger on "supervisor"
    const supU = ease(clamp(a1_u(c, 'supervisor', 0.45, 0.55)));
    if (supU > 0.02) {
      a1_keys(lerp(1080, 742, supU), lerp(160, 390, supU), 0.95, 0.18, c.t);
      lf_hand(lerp(1160, 910, supU), lerp(120, 325, supU), -2.4, 0.92, '#243a62', '#e9edf2', '#efc098');
    }
    X.restore();
    return;
  }
  // Visit 2: "seventeen point three million in paper bills. He misses a single..."
  const n = Math.min(20, Math.floor(c.tc * 6.5) + 1);
  lf_shake(c, c.start + 0.16, 10, 0.25);
  lf_cashPile(640, 560, n, 1.48, 0.34);
  if (n < 20) {
    const drop = (c.tc * 6.5) % 1;
    X.save();
    X.globalAlpha = clamp(drop / 0.18);
    lf_billStack(640 + ((n * 41) % 5 - 2) * 84, lerp(278, 445, ease(drop)), 1.35, '#e8c448', 0.2);
    X.restore();
  }
  lf_screen(() => {
    counter(640, 152, 17300000, clamp(c.tc / 2.2), 84, '#7cf2a0', '$');
  });
}, {
  push: [1.0, 1.05], focus: [640, 370]
});

def('cold_hook:vhs_cu', c => {
  lf_desk(c.t);
  const slideU = ease(clamp(a1_u(c, 'tape', 0.45, 0.12)));
  lf_shake(c, a1_w(c, 'tape') + 0.28, 12, 0.3);
  const vx = lerp(1120, 570, slideU);
  lf_vhs(vx, 395, 1.85, 'CAM 02 · LIVE');
  // Reaching hand sliding the missed VHS tape across the blotter then pulling back
  const pullOut = ease(clamp((c.tc - 1.0) / 0.55));
  lf_hand(lerp(vx + 190, 1380, pullOut), lerp(420, 560, pullOut), -1.45, 1.05, '#243a62', '#e9edf2', '#efc098');
  // Blinking red CCTV camera watching from top right
  lf_camRed(990, 172, c.t, 1.35);
  // Deposit slip slides in on "friends"
  const depU = ease(clamp(a1_u(c, 'friends', 0.45, 0.45)));
  if (depU > 0.01) {
    X.save(); X.translate(lerp(1360, 995, depU), 510); X.rotate(0.08);
    rr(-120, -76, 240, 152, 6); fs('#f4efe2', 3);
    rr(-120, -76, 240, 34, 6); fs('#264c78', 2.5);
    bigText(0, -59, 'DEPOSIT SLIP', 18, '#fff', 'center', 'Hand');
    bigText(0, 6, '$9,500 CASH', 28, '#1a3622', 'center', 'Anton');
    bigText(0, 48, 'NATIONSBANK', 16, '#465264', 'center', 'Hand');
    X.restore();
  }
  lf_tag(540, 108, 'MISSED ONE TAPE', lf_cu(c, 0.15, 0), 38, '#c83b32');
}, {
  push: [1.0, 1.08], focus: [600, 390], hand: 1.5,
  cam: c => ({ rot: -0.02 })
});

def('cold_hook:tape_cu', c => {
  // Single clean full-cut Paper Billions black beat card (~2.0s full-opacity hold!)
  lf_blackCard(c, 'They had one simple rule...', 'Just act normal.', 0.35);
}, {
  push: [1.0, 1.0], focus: [640, 368]
});

// =========================================================================
// 5. bank_pipeline (4 keys)
// =========================================================================
def('bank_pipeline:depot_wide', c => {
  a1_depotExt(c.t);
  // Armored truck rolling into the right loading bay (sag <= 0.6!)
  const vx = lerp(-120, 895, ease(clamp(c.tc / 3.8)));
  van(vx, 565, 0.94, 1, { spin: c.tc < 3.8 ? c.t * 8 : 0, lights: 1, sag: 0.18, col: '#dce2ea' });
  lf_flashlight(vx + 138, 492, 0.04, 240, 0.24);
  // Unnamed depot driver rolling a cash cart into the middle bay
  const dx = lerp(310, 610, ease(c.u));
  a1_cart(dx + 75, 510, 0.72, 1);
  shadowAt(dx, 514, 72, 0.35);
  lf_helper({ x: dx, y: 514, s: 0.68, face: 1, walk: c.u * 7, pose: 'carry', t: c.t });
  // Keep both sky tapes cleanly separated with generous top margin & well clear of roof sign (y = 130..182)
  lf_tag(180, 56, 'OCTOBER 1997', lf_cu(c, 0.15, 0), 22, '#243a62');
  lf_tag(760, 56, 'SUTTLE AVENUE · CHARLOTTE, NC', lf_cu(c, 0.2, 0.05), 24);
}, {
  push: [1.0, 1.06], focus: [640, 370],
  cam: c => ({ x: lerp(35, -30, ease(c.u)), y: 0 })
});

def('bank_pipeline:truck_line', c => {
  lf_road(c.t, { dawn: true });
  const shift = ease(c.u) * 290;
  for (const [bx, sc, sg] of [[-120, 0.88, 0.22], [320, 0.92, 0.28], [760, 0.9, 0.18]]) {
    const x = bx + shift;
    lf_flashlight(x + 130 * sc, 558 - 78 * sc, 0.05, 290, 0.26);
    van(x, 558, sc, 1, { spin: c.t * 9, lights: 1, tail: 1, sag: sg, col: '#d8dee8' });
  }
}, {
  push: [1.0, 1.05], focus: [640, 450], hand: 1.4,
  cam: c => ({ x: lerp(40, -40, ease(c.u)), y: 0 })
});

def('bank_pipeline:sign_cu', c => {
  // Architectural close-up of bolted warehouse sign on weathered brick
  X.fillStyle = '#583b33'; X.fillRect(-100, -100, W + 200, H + 200);
  for (let r = 0; r < 18; r++) for (let col = 0; col < 12; col++) {
    rr(col * 116 - (r % 2) * 58, r * 44, 110, 38, 2); fs('rgba(92,52,44,.55)', 1.5);
  }
  // Floodlight cone from top
  glow(640, 120, 460, 'rgba(255,220,150,A)', 0.26);
  // Heavy riveted metal depot sign
  X.fillStyle = 'rgba(0,0,0,.38)'; rr(218, 232, 860, 248, 12); X.fill();
  rr(210, 222, 860, 248, 12); fs('#1a2a48', 5);
  rr(226, 238, 828, 216, 8); fs(null, 2.5);
  for (const [bx, by] of [[242, 254], [1038, 254], [242, 438], [1038, 438]]) { circ(bx, by, 7); fs('#9aa4b4', 2); }
  bigText(640, 320, 'LOOMIS, FARGO & CO.', 64, '#f0cc54', 'center', 'Anton');
  bigText(640, 398, 'CHARLOTTE REGIONAL CASH DEPOT', 28, CREAM, 'center', 'Hand');
  lf_camRed(1070, 175, c.t, 1.15);
}, {
  push: [1.0, 1.09], focus: [640, 345], whipIn: 1,
  cam: c => ({ rot: -0.015 })
});

def('bank_pipeline:cage_cu', c => {
  // 25 Nov: zoomed set, depot staff kept small at the back (a1_vaultZ)
  X.save(); lf_cam(365, 355, 1.52); a1_vaultZ(c.t, 365, 1.52); X.restore();
  // Foreground wire-mesh bars framing the cash
  X.strokeStyle = 'rgba(20,26,38,.55)'; X.lineWidth = 6;
  for (let gx = 120; gx < W; gx += 180) line(gx, 0, gx, H, 5, 'rgba(20,26,38,.45)');
}, {
  push: [1.0, 1.13], focus: [480, 360], hand: 1.5
});

// =========================================================================
// 6. weekend_float (4 keys)
// =========================================================================
def('weekend_float:cage_aisle', c => {
  lf_vault(c.t);
  const x1 = lerp(210, 560, ease(c.u));
  const x2 = lerp(520, 820, ease(c.u));
  a1_cart(x1 + 92, 588, 0.88, 2);
  shadowAt(x1, 590, 84, 0.36);
  lf_helper({ x: x1, y: 590, s: 0.8, face: 1, walk: c.u * 7.5, pose: 'carry', t: c.t });
  shadowAt(x2, 565, 80, 0.34);
  lf_officer({ x: x2, y: 565, s: 0.76, face: -1, pose: 'point', t: c.t + 0.6 });
  lf_bub(x2 + 20, 330, 'Bay 3.', a1_u(c, 'funnel', 0.28, 0.65), x2, 430);
}, {
  push: [1.0, 1.07], focus: [560, 420],
  cam: c => ({ x: lerp(30, -35, ease(c.u)), y: 0 })
});

def('weekend_float:weekend_float_cut1', c => {
  // Surreal Paper Billions vacuum hose sucking glowing $20 cash packets from weekend bank trucks into swelling vault cages!
  lf_vault(c.t);
  // Weekend armored truck docked on far left bay
  van(98, 558, 0.78, 1, { lights: 1, sag: 0.22, col: '#dce2ea' });
  // Swelling vault pallet + wire cage stacks on concrete floor
  rr(320, 520, 820, 36, 6); fs('#7a5838', 3.5);
  const drop1 = ease(clamp(a1_u(c, 'concrete', 0.45, 0.08)));
  const drop2 = ease(clamp(a1_u(c, 'fresh', 0.45, 0.3)));
  const drop3 = ease(clamp(a1_u(c, 'atms', 0.45, 0.58)));
  lf_shake(c, a1_w(c, 'fresh') + 0.25, 10, 0.25);
  lf_shake(c, a1_w(c, 'atms') + 0.25, 11, 0.28);
  const h1 = lerp(70, 195, drop1), h2 = lerp(70, 215, drop2), h3 = lerp(70, 235, drop3);
  if (drop1 > 0.02) lf_cashCube(360, 520 - h1, 215, h1, 0.24);
  if (drop2 > 0.02) lf_cashCube(620, 520 - h2, 215, h2, 0.28);
  if (drop3 > 0.02) lf_cashCube(880, 520 - h3, 215, h3, 0.32);
  // Chunky black rubber vacuum hose pumping glowing $20 packets overhead straight into the stacks!
  lf_hose([[175, 435], [320, 230], [560, 185], [810, 225], [985, 295]], c.t, true);
  // Brass suction nozzle flared at stack end
  X.save(); X.translate(985, 295); X.rotate(0.45);
  poly([[-18, -16], [24, -26], [24, 26], [-18, 16]]); fs('#2c3340', 3);
  X.restore();
}, {
  push: [1.0, 1.08], focus: [640, 410]
});

def('weekend_float:cal_sat', c => {
  lf_desk(c.t);
  lf_cal(640, 385, 'OCT 1997', 'SAT 4', 1.65);
  // Animated red hand-drawn circle cleanly clearing SAT 4 on both sides
  const cu = ease(clamp(a1_u(c, 'saturday', 0.55, 0.08)));
  if (cu > 0.02) {
    X.save(); X.strokeStyle = '#d4342c'; X.lineWidth = 8; X.lineCap = 'round';
    X.beginPath(); X.ellipse(640, 422, 150, 74, -0.05, -Math.PI * 0.6, -Math.PI * 0.6 + Math.PI * 2.08 * cu); X.stroke();
    X.restore();
    // Marker hand tracing the circle
    const ang = -Math.PI * 0.6 + Math.PI * 2.08 * cu;
    const hx = 640 + Math.cos(ang) * 150, hy = 422 + Math.sin(ang) * 74;
    const exit = ease(clamp((c.tc - 0.85) / 0.4));
    lf_hand(lerp(hx + 34, 1340, exit), lerp(hy + 28, 620, exit), -0.95, 0.9, '#243a62', '#e9edf2', '#efc098');
  }
}, {
  push: [1.0, 1.07], focus: [640, 385], whipIn: -1
});

def('weekend_float:cage_tall', c => {
  lf_vault(c.t);
  // Extra stacked bricks rising right to the crossbar
  for (let r = 0; r < 3; r++) {
    lf_cashCube(382, 365 - r * 92, 92, 86, 0.16);
    lf_cashCube(478, 365 - r * 92, 92, 86, 0.16);
  }
}, {
  push: [1.05, 1.12], focus: [490, 350], hand: 1.5,
  cam: c => ({ x: 0, y: lerp(-75, 70, ease(c.u)) })
});

// =========================================================================
// 7. freight_feeling (5 keys)
// =========================================================================
def('freight_feeling:vault_wide', c => {
  // 25 Nov: the freight moment's one layout: cart parked left, Ghantt on his mark checking the pallet (no label yet)
  a1_freightWorld(c, { label: 0, ghantt: { x: 560, pose: 'write', eyes: 'down', face: -1 } });
  // Clipboard prop in his hand
  X.save(); X.translate(510, 470); X.rotate(-0.18);
  rr(-16, -24, 32, 46, 3); fs('#8c6844', 2); rr(-12, -18, 24, 34, 2); fs('#f4efe0', 1.2);
  X.restore();
}, {
  push: [1.0, 1.06], focus: [640, 420],
  cam: c => ({ x: lerp(-25, 25, ease(c.u)), y: 0 })
});

def('freight_feeling:freight_feeling_cut1', c => {
  // Sculptural close-up on THE pallet (same spot as the wide), freight label slapped on on "starts"
  X.save(); lf_cam(880, 470, 2.2);
  a1_freightWorld(c, { z: 2.2, cx: 880, label: ease(clamp(a1_u(c, 'starts', 0.28, 0.6))) });
  X.restore();
}, {
  push: [1.0, 1.09], focus: [640, 390]
});

def('freight_feeling:cage_cu', c => {
  // Ghantt walks from his mark to the pallet and stops on "stands" (same world, zoomed)
  const gx = lerp(560, 620, ease(clamp(c.tc / 2.2)));
  X.save(); lf_cam(540, 390, 1.38);
  a1_freightWorld(c, { z: 1.38, cx: 540, ghantt: { x: gx, walk: c.tc < 2.2 ? 1 : 0, eyes: 'down' } });
  X.restore();
  lf_ots(130, 610, 1.2, '#141a26');
}, {
  push: [1.0, 1.08], focus: [580, 400], hand: 1.4
});

def('freight_feeling:ghantt_mid', c => {
  // Paper Billions shallow depth-of-field background blur behind tight bust CU (same depot: cart left, pallet right)
  lf_dof(3, () => {
    X.save(); lf_cam(620, 400, 1.3); a1_freightWorld(c, { z: 1.3, cx: 620 }); X.restore();
    shade(0.22);
  });
  // Tight expressive bust close-up of tired 28-year-old David Ghantt
  const tug = Math.sin(c.tc * 3.8) * 0.09;
  lf_bust(640, 372, 2.05, LF_CAST.ghantt, {
    face: 1, eyes: 'worry', mouth: 'frown', sweat: true, collarTug: tug, t: c.t
  });
  lf_tag(640, 98, 'DAVID GHANTT · VAULT SUPERVISOR (28)', a1_u(c, 'david', 0.32, 0.05), 30);
}, {
  push: [1.0, 1.08], focus: [640, 355], hand: 1.5
});

def('freight_feeling:key_cu', c => {
  lf_desk(c.t);
  const swing = Math.sin(c.t * 4.2) * 0.14;
  // Ghantt's uniformed hand holding/dangling the heavy brass master key ring
  lf_hand(510, 315, -2.55, 1.08, '#243a62', '#e9edf2', '#efc098');
  a1_keys(565, 375, 1.38, swing, c.t);
}, {
  push: [1.0, 1.09], focus: [610, 385], whipIn: 1
});

// =========================================================================
// 8. ghantt_pay (5 keys)
// =========================================================================
def('ghantt_pay:ghantt_mid', c => {
  // Ghantt still on his mark beside the pallet ("guards all that cash"): same world, medium framing
  X.save(); lf_cam(690, 430, 1.25);
  a1_freightWorld(c, { z: 1.25, cx: 690, ghantt: { x: 620, eyes: 'worry', mouth: 'frown', sweat: true } });
  X.restore();
}, {
  push: [1.0, 1.07], focus: [610, 410],
  cam: c => ({ x: lerp(25, -35, ease(c.u)), y: 0 })
});

def('ghantt_pay:stub_insert', c => {
  // Bright Paper Billions daytime wood desk contrast!
  lf_dayDesk(c.t);
  const lineU = a1_u(c, 'eight', 0.5, 0.08);
  a1_paystub(640, 385, 1.04, -0.02, lineU);
  // Hand sliding red marker across $8.00 / HR
  const k = ease(clamp(lineU));
  const exit = ease(clamp((c.tc - 0.9) / 0.4));
  lf_hand(lerp(lerp(420, 630, k), 1240, exit), lerp(520, 640, exit), -0.65, 0.85, '#243a62', '#e9edf2', '#efc098');
}, {
  push: [1.0, 1.08], focus: [540, 420], whipIn: -1
});

def('ghantt_pay:clock_spin', c => {
  a1_freightWorld(c);   // 25 Nov: same depot floor (cart, pallet) behind the time-lapse clock
  // Fast day/night strobe behind spinning vault wall clock
  shade(0.28 + 0.16 * Math.sin(c.t * 6));
  clock(640, 370, 165, (c.t * 6.5) % 12, (c.t * 78) % 60);
  // Motion blur arcs around the racing minute hand
  X.save(); X.strokeStyle = 'rgba(200,59,50,.32)'; X.lineWidth = 10;
  X.beginPath(); X.arc(640, 370, 118, c.t * 6, c.t * 6 + 1.4); X.stroke();
  X.restore();
  lf_tag(640, 96, '75-HOUR WEEKS', lf_cu(c, 0.15, 0), 38, '#c83b32');
}, {
  push: [1.0, 1.1], focus: [640, 370], hand: 2.2,
  cam: c => ({ rot: 0.028 })
});

def('ghantt_pay:desk_calc', c => {
  // Bright Paper Billions daytime wood desk contrast!
  lf_dayDesk(c.t);
  const calcU = clamp(a1_u(c, 'seventeen', 1.25, 0.2));
  a1_addingMachine(640, 405, c.t, 1000, calcU, 1.02);
  // Reaching hand tapping keypad keys
  const tap = Math.sin(c.t * 18) * 6;
  lf_hand(820 + Math.cos(c.t * 9) * 14, 520 + tap, -0.78, 0.88, '#243a62', '#e9edf2', '#efc098');
}, {
  push: [1.0, 1.07], focus: [640, 375]
});

def('ghantt_pay:ghantt_pay_cut1', c => {
  // Paper Billions 0:56 skyscraper-length unrolling receipt crane-pan gag!
  const sky = X.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#7ebde8');
  sky.addColorStop(1, '#dff1fc');
  X.fillStyle = sky; X.fillRect(-100, -100, W + 200, H + 200);
  // Soft daytime clouds drifting gently
  X.fillStyle = 'rgba(255,255,255,.78)';
  for (const [cx, cy, cr] of [[210, 130, 48], [260, 122, 58], [312, 134, 42], [1020, 165, 52], [1075, 156, 62]]) {
    circ(cx + Math.sin(c.t * 0.4) * 14, cy, cr); X.fill();
  }
  const panY = lerp(0, -490, ease(clamp(c.tc / 4.2)));
  const recH = lerp(160, 880, ease(clamp(c.tc / 3.9)));
  X.save(); X.translate(0, panY);
  // Tall stylized Loomis Fargo brick skyscraper facade
  rr(320, 130, 640, 920, 8); fs('#7c4e40', 4);
  rr(306, 112, 668, 24, 5); fs('#454c5c', 3.5);
  // Roof parapet sign
  rr(430, 56, 420, 56, 6); fs('#1a2a46', 3.5);
  bigText(640, 85, 'LOOMIS, FARGO & CO.', 28, '#f0cc54', 'center', 'Anton');
  // Multi-story office windows flanking the unrolling receipt
  for (let row = 0; row < 8; row++) {
    for (const wx of [356, 444, 774, 862]) {
      rr(wx, 178 + row * 98, 62, 66, 4); fs('#c8e4f4', 2.5);
      line(wx + 31, 178 + row * 98, wx + 31, 244 + row * 98, 2, '#5c7288');
    }
  }
  // Street sidewalk & asphalt at the base of the tower
  X.fillStyle = '#c8c4b8'; X.fillRect(-100, 1046, W + 200, 48);
  line(-100, 1046, W + 100, 1046, 3.5, INK);
  X.fillStyle = '#3a404e'; X.fillRect(-100, 1094, W + 200, 160);
  // Tiny David Ghantt on the sidewalk staring up at the impossible receipt
  shadowAt(455, 1084, 52, 0.35);
  lf_ghantt({ x: 455, y: 1084, s: 0.48, face: 1, eyes: 'wide', mouth: 'o', t: c.t });
  // Giant skyscraper-length payroll receipt unrolling from rooftop all the way onto the street!
  lf_longReceipt(640, 152, recH, 'LOOMIS PAYROLL', '1,000 YEARS');
  X.restore();
}, {
  push: [1.0, 1.04], focus: [640, 385]
});

// =========================================================================
// 9. late_lockup (5 keys)
// =========================================================================
def('late_lockup:lot_ext', c => {
  lf_lot(c.t);
  // Closing steel depot door left
  rr(64, 250, 170, 180, 4); fs('#252d3e', 3);
  for (let sy = 270; sy < 425; sy += 22) line(68, sy, 230, sy, 2, '#171c28');
  const gx = lerp(255, 670, ease(c.u));
  shadowAt(gx, 590, 92, 0.4);
  lf_ghantt({ x: gx, y: 590, s: 0.86, face: 1, walk: c.u < 0.94 ? c.u * 8 : 0, eyes: 'down', t: c.t });
  lf_sedanTrunk(995, 588, 0.88, { lid: 0, col: '#5a6370' });
}, {
  push: [1.0, 1.07], focus: [580, 450], hand: 1.8,
  cam: c => ({ x: lerp(45, -45, ease(c.u)), y: 0 })
});

def('late_lockup:car_old', c => {
  lf_lot(c.t);
  lf_sedanTrunk(660, 580, 1.18, { lid: 0, col: '#5a6370' });
  shadowAt(425, 585, 96, 0.4);
  lf_ghantt({ x: 425, y: 585, s: 0.92, face: 1, eyes: 'down', mouth: 'frown', t: c.t });
  // Headlight reflection on cracked asphalt
  glow(640, 180, 320, 'rgba(255,190,90,A)', 0.22 * lf_lotFlicker(c.t));   // 25 Nov: dims with the lamp's flicker
}, {
  push: [1.0, 1.09], focus: [560, 470], hand: 1.5
});

def('late_lockup:pocket_cu', c => {
  // Zero lf_cardProp! Tight close-up on Ghantt's uniform chest pocket + tucked paycheck vs glowing cash behind
  lf_vault(c.t);
  shade(0.32);
  // Giant Loomis uniform chest filling lower-center
  X.save(); X.translate(640, 460);
  rr(-245, -195, 490, 420, 28); fs('#243a62', 4.5);
  // Gold supervisor badge above pocket
  rr(-170, -148, 86, 70, 10); fs('#e8c448', 3);
  bigText(-127, -113, 'LOOMIS', 16, '#2a2010', 'center', 'Anton');
  // Navy chest pocket
  rr(-195, -45, 220, 190, 12); fs('#1d3052', 3.5);
  // Folded modest paycheck sliding into the shirt pocket on "paycheck"
  const tuck = ease(clamp(a1_u(c, 'paycheck', 0.55, 0.12)));
  X.save(); X.translate(-85, lerp(-140, -56, tuck)); X.rotate(-0.04);
  rr(-86, -54, 172, 108, 4); fs('#eef2e4', 3);
  bigText(0, -18, 'PAYCHECK', 20, '#3a4a3c', 'center', 'Hand');
  bigText(0, 18, '$8 / HR', 26, '#223828', 'center', 'Anton');
  X.restore();
  // Pocket flap lip over bottom of paycheck
  rr(-195, -45, 220, 28, 6); fs('#20355a', 3);
  X.restore();
  // Reaching hand tucking the envelope in
  const tuck2 = ease(clamp(a1_u(c, 'paycheck', 0.55, 0.12)));
  lf_hand(lerp(660, 560, tuck2), lerp(240, 325, tuck2), -1.1, 0.9, '#243a62', '#e9edf2', '#efc098');
}, {
  push: [1.0, 1.07], focus: [580, 400], hand: 1.4
});

def('late_lockup:late_lockup_cut1', c => {
  lf_lot(c.t);
  shadowAt(410, 595, 96, 0.4);
  lf_ghantt({ x: 410, y: 595, s: 0.94, face: 1, eyes: 'worry', t: c.t });
  // Idling white armored Loomis van facing left with headlights glowing
  lf_flashlight(720, 496, Math.PI - 0.05, 300, 0.24);
  van(865, 578, 0.96, -1, { lights: 1, tail: 1, sag: 0.12, col: '#dce2ea' });
  // Curved red dashed "wrong way" trajectory arrow drawing out on "drive"
  const arrU = ease(clamp(a1_u(c, 'truck', 0.65, 0.55)));
  if (arrU > 0.02) {
    X.save(); X.strokeStyle = '#ef4a3c'; X.lineWidth = 6; X.setLineDash([14, 10]); X.lineDashOffset = -c.t * 32;
    X.beginPath(); X.moveTo(860, 415); X.quadraticCurveTo(640, 290, lerp(860, 260, arrU), lerp(415, 360, arrU)); X.stroke();
    X.restore();
  }
}, {
  push: [1.0, 1.08], focus: [640, 460], hand: 1.8
});

def('late_lockup:ghantt_cu', c => {
  lf_lot(c.t);
  shade(0.28);
  glow(340, 260, 420, 'rgba(255,190,90,A)', 0.22);
  lf_bust(640, 385, 2.2, LF_CAST.ghantt, { face: -1, eyes: 'sly', mouth: '', t: c.t });
}, {
  push: [1.0, 1.12], focus: [640, 350], hand: 2.2,
  cam: c => ({ rot: -0.025 })
});

// =========================================================================
// 10. inside_access (4 keys)
// =========================================================================
def('inside_access:check_mid', c => {
  // Paper Billions physically sliding vertical split-screen: dark burglar vs bright insider!
  const splitX = lerp(220, 640, ease(clamp(c.tc / 0.8)));
  lf_slideSplit(splitX, () => {
    // Left dark side: outside burglar staring at locked steel door
    room(480, '#161e2e', '#222938');
    X.fillStyle = 'rgba(0,0,0,.28)'; X.fillRect(0, 0, W, H);
    rr(80, 160, 175, 320, 6); fs('#4a5364', 3.5);
    circ(218, 320, 16); fs('#c8a248', 2.5);
    shadowAt(375, 585, 92, 0.4);
    robber({ x: 375, y: 585, s: 0.92, face: -1, arms: 'torch', look: -1, t: c.t });
    lf_flashlight(310, 445, Math.PI - 0.1, 220, 0.28);
    lf_bub(430, 315, '?', a1_u(c, 'studying', 0.3, 0.4), 380, 410, 'think');
  }, () => {
    // Right bright daylight blueprint room: Ghantt casually waving his master key ring!
    lf_blueprintWall(c.t, { table: false });
    shadowAt(940, 585, 92, 0.32);
    lf_ghantt({ x: 940, y: 585, s: 0.92, face: -1, pose: 'wave', mouth: 'smile', t: c.t });
    a1_keys(884, 412, 0.48, Math.sin(c.t * 6) * 0.2, c.t);
  });
  lf_tag(320, 96, 'OUTSIDE BURGLARS', a1_u(c, 'outside', 0.3, 0.05), 28);
  lf_tag(960, 96, 'VAULT SUPERVISOR', a1_u(c, 'months', 0.3, 0.45), 28, '#2c7a44');
}, {
  push: [1.0, 1.06], focus: [640, 380], whipIn: 1
});

def('inside_access:door_cu', c => {
  lf_vault(c.t);
  const spin = ease(clamp(c.tc / 2.2)) * 2.3;
  a1_vaultDoorBig(640, 370, 210, spin);
  // Ghantt's uniformed hand casually spinning the heavy vault wheel
  const a = spin + Math.PI / 3;
  lf_hand(640 + Math.cos(a) * 118, 370 + Math.sin(a) * 118, a + Math.PI / 2, 0.92, '#243a62', '#e9edf2', '#efc098');
  // 24 Nov: the burglars' guard-rotation clipboard springs in on "rotations" (the old "none" cue fell after this cut)
  const rU = a1_u(c, 'rotations', 0.35, 1.6);
  if (rU > 0) {
    const k = a1_pop(rU);
    X.save(); X.translate(1030, 390); X.rotate(0.06); X.scale(k, k);
    rr(-96, -125, 192, 250, 8); fs('#f4efe2', 3);
    rr(-30, -138, 60, 22, 6); fs('#9aa3ae', 2.5);
    bigText(0, -94, 'GUARD', 22, '#333', 'center', 'Anton'); bigText(0, -66, 'ROTATIONS', 22, '#333', 'center', 'Anton');
    for (let i = 0; i < 4; i++) { line(-34, -26 + i * 38, 68, -26 + i * 38, 3, 'rgba(0,0,0,.25)'); clock(-58, -26 + i * 38, 11, 3 + i * 3, 0); }
    X.restore();
  }
}, {
  push: [1.0, 1.09], focus: [640, 370], hand: 1.6
});

def('inside_access:timer_cu', c => {
  lf_desk(c.t);
  const turnU = ease(clamp(a1_u(c, 'timer', 1.1, 0.08)));
  const ang = lerp(-1.2, 1.35, turnU);
  a1_timerDial(490, 385, 152, ang, c.t);
  // Hand approaching from bottom-right/side to turn the brass rim without crossing dial text
  const gripAng = lerp(0.18, 0.78, turnU);
  const hx = 490 + Math.cos(gripAng) * 144, hy = 385 + Math.sin(gripAng) * 144;
  lf_hand(hx, hy, -0.52 + turnU * 0.14, 0.88, '#243a62', '#e9edf2', '#efc098');
  // 24 Nov (script: "sets the vault timer every shift"): his time card slides in, a punch lands for every shift on "every"
  const inU = ease(clamp(c.tc / 0.35)), eT = a1_at(c, 'every', 0.6);
  X.save(); X.translate(lerp(1420, 950, inU), 385); X.rotate(0.05);
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-142, -192, 300, 400, 6); X.fill();
  rr(-150, -200, 300, 400, 6); fs('#efe7cf', 3);
  rr(-150, -200, 300, 52, 6); fs('#264c78', 3);
  bigText(0, -174, 'TIME CARD', 24, '#fff', 'center', 'Anton');
  bigText(0, -122, 'D. GHANTT', 22, INK, 'center', 'Hand');
  ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].forEach((dn, i) => {
    const ry = -78 + i * 44; line(-130, ry + 20, 130, ry + 20, 1.5, 'rgba(0,0,0,.18)');
    bigText(-96, ry, dn, 20, '#465264', 'center', 'Hand');
    const pu = (c.t - (eT + i * 0.12)) / 0.18;
    if (pu > 0) { X.save(); X.translate(40, ry); const k = lerp(1.6, 1, ease(clamp(pu))); X.scale(k, k); bigText(0, 0, ['06:58', '07:01', '06:55', '07:00', '06:57', '05:40'][i], 24, '#6a2a8a', 'center', 'Anton'); X.restore(); }
  });
  X.restore();
  lf_shake(c, eT + 0.62, 6, 0.2);
}, {
  push: [1.0, 1.07], focus: [620, 385]
});

def('inside_access:cal_cu', c => {
  // 24 Nov (script: "on a Saturday he runs the depot alone"): the weekly roster; every weekday slot is crewed, Saturday evening holds only his name
  lf_desk(c.t);
  X.save(); lf_glide(c, [600, 380, 1.06], [680, 400, 1.02]);
  X.save(); X.translate(600, 390); X.rotate(-0.02);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-372, -262, 760, 540, 14); X.fill();
  rr(-380, -270, 760, 540, 14); fs('#8c6844', 4);
  rr(-352, -236, 704, 486, 6); fs('#f6f1e2', 2.5);
  rr(-70, -292, 140, 44, 8); fs('#9aa3ae', 3);
  bigText(0, -204, 'SHIFT ROSTER', 28, '#223850', 'center', 'Anton');
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], slots = ['AM', 'PM', 'EVE'];
  days.forEach((d, i) => bigText(-192 + i * 95, -154, d, 20, i === 5 ? '#8a2b26' : '#465264', 'center', 'Anton'));
  slots.forEach((sl, r) => bigText(-292, -86 + r * 104, sl, 20, '#465264', 'center', 'Anton'));
  for (let i = 0; i <= 6; i++) line(-240 + i * 95, -176, -240 + i * 95, 226, 1.6, 'rgba(0,0,0,.25)');
  for (let r = 0; r <= 3; r++) line(-336, -136 + r * 104, 330, -136 + r * 104, 1.6, 'rgba(0,0,0,.25)');
  const crew = (x, y, n) => { for (let k = 0; k < n; k++) { const px = x - (n - 1) * 13 + k * 26; circ(px, y - 10, 8); fs('#7d8b9e', 1.5); rr(px - 10, y, 20, 16, 7); fs('#7d8b9e', 1.5); } };
  for (let i = 0; i < 5; i++) for (let r = 0; r < 3; r++) crew(-192 + i * 95, -86 + r * 104, 2 + ((i + r) % 2));
  bigText(283, -86, '—', 26, '#8a8f98', 'center', 'Hand'); bigText(283, 18, '—', 26, '#8a8f98', 'center', 'Hand');
  const hU = ease(clamp(a1_u(c, 'saturday', 0.45, 0.15)));
  if (hU > 0) { X.fillStyle = 'rgba(255,226,60,.55)'; X.fillRect(240, 76, 86 * hU, 96); }
  circ(283, 108, 9); fs('#243a62', 1.5); rr(273, 118, 20, 16, 7); fs('#243a62', 1.5);
  bigText(283, 150, 'GHANTT', 20, INK, 'center', 'Anton');
  const cu = ease(clamp(a1_u(c, 'saturday', 0.55, 0.15) - 0.6));
  if (cu > 0) { X.save(); X.strokeStyle = '#d4342c'; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); X.ellipse(283, 124, 62, 56, -0.1, -Math.PI * 0.6, -Math.PI * 0.6 + Math.PI * 2.05 * cu); X.stroke(); X.restore(); }
  X.restore();
  X.restore();
  lf_tag(1110, 300, 'RUNS IT ALONE', a1_u(c, 'alone', 0.3, 1.8), 30, '#c83b32');
}, {
  push: [1.0, 1.06], focus: [700, 420]
});

// =========================================================================
// 11. kelly_intro (5 keys)
// =========================================================================
def('kelly_intro:porch_mid', c => {
  lf_trailer(c.t);
  // Ghantt walks across the gravel drive toward Kelly waiting by the trailer porch steps
  const gx = lerp(930, 745, ease(c.u));
  shadowAt(555, 588, 92, 0.36);
  lf_kelly({ x: 555, y: 588, s: 0.9, face: 1, pose: 'wave', mouth: 'smile', t: c.t });
  shadowAt(gx, 592, 92, 0.38);
  lf_ghantt({ x: gx, y: 592, s: 0.9, face: -1, walk: c.u < 0.92 ? c.u * 7 : 0, mouth: 'smile', t: c.t });
}, {
  push: [1.0, 1.07], focus: [650, 460],
  cam: c => ({ x: lerp(-30, 20, ease(c.u)), y: 0 })
});

def('kelly_intro:kelly_intro_cut1', c => {
  lf_trailer(c.t);
  // Medium two-shot on porch steps: Kelly leaning in, Ghantt listening
  shadowAt(535, 625, 112, 0.38);
  lf_kelly({ x: 535, y: 625, s: 1.15, face: 1, pose: 'point', mouth: 'smile', t: c.t });
  shadowAt(815, 632, 108, 0.38);
  lf_ghantt({ x: 815, y: 632, s: 1.1, face: -1, eyes: 'wide', mouth: 'smile', t: c.t });
  lf_tag(640, 102, 'KELLY CAMPBELL · FORMER COWORKER', a1_u(c, 'ghantt', 0.32, 0.25), 30);
}, {
  push: [1.0, 1.08], focus: [620, 440]
});

def('kelly_intro:kelly_cu', c => {
  lf_trailer(c.t);
  shade(0.24);
  // Tight expressive bust close-up of Kelly framed with blurred OTS shoulder of Ghantt
  lf_bust(485, 378, 2.02, LF_CAST.kelly, { face: 1, eyes: 'sly', mouth: 'smile', t: c.t });
  lf_ots(1030, 560, 1.45, '#111828');
}, {
  push: [1.0, 1.08], focus: [500, 360], hand: 1.4
});

def('kelly_intro:shift_card', c => {
  // Bright Paper Billions daytime wood desk contrast!
  lf_dayDesk(c.t);
  X.save(); lf_glide(c, [480, 390, 1.08], [760, 390, 1.04]);
  // Blue lanyard strap + employee ID badge
  line(340, -20, 455, 225, 14, '#2b6f78');
  line(540, -20, 470, 225, 14, '#2b6f78');
  X.save(); X.translate(462, 395); X.rotate(-0.06);
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-122, -162, 260, 336, 12); X.fill();
  rr(-130, -170, 260, 336, 12); fs('#f6f1e4', 3.5);
  rr(-130, -170, 260, 56, 12); fs('#2b6f78', 3);
  bigText(0, -142, 'LOOMIS · FORMER', 20, '#fff', 'center', 'Anton');
  // Mini portrait silhouette
  rr(-62, -96, 124, 124, 8); fs('#d5e2ea', 2.2);
  circ(0, -48, 30); fs('#f2c7a2', 2);
  X.beginPath(); X.arc(0, -48, 31, Math.PI, Math.PI * 2); fs('#6a3e24', 2);
  bigText(0, 68, 'K. CAMPBELL', 24, INK, 'center', 'Anton');
  bigText(0, 108, 'KNOWS THE SHIFTS', 18, '#385862', 'center', 'Hand');
  X.restore();
  // Gleaming cash pile on right representing "a much bigger payday"
  const pU = ease(clamp(a1_u(c, 'chasing', 0.5, 0.55)));
  if (pU > 0.02) lf_cashPile(860, 495, Math.max(1, Math.round(pU * 10)), 1.15, 0.28 * pU);
  X.restore();
}, {
  push: [1.0, 1.04], focus: [640, 385]
});

def('kelly_intro:ghantt_cu', c => {
  lf_trailer(c.t);
  shade(0.22);
  glow(640, 560, 360, 'rgba(90,235,130,A)', 0.24);
  lf_bust(640, 380, 2.1, LF_CAST.ghantt, { face: -1, eyes: 'wide', mouth: 'smile', t: c.t });
}, {
  push: [1.0, 1.12], focus: [640, 355]
});

// =========================================================================
// 12. chambers_intro (6 keys)
// =========================================================================
def('chambers_intro:trailer_wide', c => {
  lf_trailer(c.t);
  // Steve steps out onto the wooden porch while Kelly and Ghantt approach
  const sx = lerp(615, 642, ease(c.u));
  shadowAt(sx, 472, 76, 0.36);
  lf_steve({ x: sx, y: 472, s: 0.78, face: 1, pose: 'wave', mouth: 'smile', t: c.t });
  shadowAt(480, 592, 84, 0.36);
  lf_kelly({ x: 480, y: 592, s: 0.84, face: 1, walk: c.u * 4, t: c.t });
  shadowAt(805, 592, 84, 0.36);
  lf_ghantt({ x: 805, y: 592, s: 0.84, face: -1, walk: c.u * 4, t: c.t });
}, {
  push: [1.0, 1.08], focus: [640, 430], whipIn: 1
});

def('chambers_intro:steve_mid', c => {
  lf_trailer(c.t);
  shade(0.2);
  // Confident bust close-up of Steve Chambers
  lf_bust(640, 378, 2.08, LF_CAST.steve, { face: 1, eyes: 'sly', mouth: 'smile', t: c.t });
  lf_tag(640, 100, 'STEVE CHAMBERS · LOCAL HUSTLER', a1_u(c, 'steve', 0.3, 0.05), 32);
}, {
  push: [1.0, 1.09], focus: [640, 355],
  cam: c => ({ rot: 0.02 })
});

def('chambers_intro:chambers_intro_cut2', c => {
  lf_trailer(c.t);
  // Slow lateral exterior pan across the double-wide trailer & buzzing porch light
  shadowAt(642, 472, 80, 0.38);
  lf_steve({ x: 642, y: 472, s: 0.8, face: 1, pose: 'wave', mouth: 'smile', t: c.t });
  lf_tag(640, 100, 'DOUBLE-WIDE TRAILER OUTSIDE CHARLOTTE', a1_u(c, 'double', 0.32, 0.05), 28);
}, {
  push: [1.0, 1.05], focus: [580, 360],
  cam: c => ({ x: lerp(50, -45, ease(c.u)), y: 0 })
});

def('chambers_intro:hand_empty', c => {
  lf_trailer(c.t);
  shade(0.18);
  const upU = ease(clamp(c.tc / 0.55));
  shadowAt(640, 665, 130, 0.38);
  lf_steve({ x: 640, y: 665, s: 1.32, face: 1, pose: 'handsUp', up: upU * 0.65, eyes: 'sly', mouth: 'smile', t: c.t });
  // Ghosted brass keys crossed out beside him on "keys"
  const xU = a1_u(c, 'keys', 0.35, 0.2);
  if (xU > -0.1) {
    X.save(); X.globalAlpha = 0.55; a1_keys(940, 340, 0.82, 0.1, c.t); X.restore();
    lf_cross(960, 345, xU, 3.0, '#c83b32');
  }
}, {
  push: [1.0, 1.07], focus: [640, 420]
});

def('chambers_intro:chambers_intro_cut1', c => {
  lf_trailer(c.t);
  // Warm OTS framing from behind Steve's shoulder onto Ghantt softening into a smile
  const warmU = ease(clamp(a1_u(c, 'warmth', 0.5, 0.55)));
  glow(760, 390, 360, 'rgba(255,205,120,A)', 0.18 + 0.18 * warmU);
  shadowAt(770, 625, 118, 0.38);
  lf_ghantt({ x: 770, y: 625, s: 1.18, face: -1, mouth: 'smile', t: c.t });
  lf_ots(270, 560, 1.5, '#191f2c');
  // Steve's gesturing hand entering from foreground left
  lf_hand(lerp(310, 440, ease(c.u)), 470 + Math.sin(c.t * 4) * 10, 1.35, 0.92, '#5a5f6b', '#d8d4c8', '#e8b992');
}, {
  push: [1.0, 1.07], focus: [720, 400], hand: 1.4
});

def('chambers_intro:ghantt_mid', c => {
  lf_trailer(c.t);
  shade(0.18);
  glow(640, 340, 340, 'rgba(255,210,130,A)', 0.22);
  lf_bust(640, 382, 2.08, LF_CAST.ghantt, { face: -1, mouth: 'smile', t: c.t });
}, {
  push: [1.0, 1.1], focus: [640, 355]
});

// =========================================================================
// 13. michelle_glimpse (5 keys)
// =========================================================================
def('michelle_glimpse:kitchen_mid', c => {
  // 25 Nov: Michelle carries the coffee pot to her mark at the right end of the table (where she pours later).
  // Continuity: Steve, Kelly and Ghantt already sit at the table (chairs pushed back; they pull in at mug_cu on "pull"),
  // and Michelle comes in from the right so she never crosses them.
  a1_kitchenBack(c.t); lf_kitchenLife(c.t);
  a1_kitchenSeated(c, { pull: 0 });
  a1_kitchenMugs(c.t, 0);
  const mx = lerp(1240, A1_K.michelle, ease(clamp(c.u * 1.15)));
  shadowAt(mx, 542, 80, 0.3);
  lf_michelle({
    x: mx, y: 540, s: A1_K.s, face: -1, walk: c.u < 0.86 ? 1 : 0, pose: 'carry', mouth: 'smile',
    hold: (x, y) => { X.save(); X.translate(x, y); X.scale(1 / A1_K.s, 1 / A1_K.s); a1_coffeePot(0, 0, 0); X.restore(); }, t: c.t
  });
  a1_kitchenTable();
}, {
  push: [1.0, 1.06], focus: [700, 430],
  cam: c => ({ x: lerp(25, -60, ease(c.u)), y: 0 })
});

def('michelle_glimpse:michelle_cu', c => {
  // Paper Billions shallow depth-of-field background blur behind Michelle's tight bust CU!
  lf_dof(3, () => {
    lf_kitchen(c.t);
    a1_kitchenSeated(c, { pull: 0 }); a1_kitchenTable(); a1_kitchenMugs(c.t, 0);   // 25 Nov: the guests stay at the table behind her
    shade(0.18);
  });
  lf_bust(640, 378, 2.06, LF_CAST.michelle, { face: 1, mouth: 'smile', t: c.t });
  lf_tag(640, 100, "MICHELLE CHAMBERS · STEVE'S WIFE", a1_u(c, 'michelle', 0.3, 0.05), 32);
}, {
  push: [1.0, 1.08], focus: [640, 345]
});

def('michelle_glimpse:michelle_glimpse_cut4', c => {
  lf_kitchen(c.t);
  a1_kitchenSeated(c, { pull: 0 }); a1_kitchenTable(); a1_kitchenMugs(c.t, 0);   // 25 Nov: the guests stay at the table behind her
  const spotU = ease(clamp(a1_u(c, 'face', 0.45, 0.08)));
  shade(0.18 + 0.28 * spotU);
  glow(640, 345, 340, 'rgba(255,220,165,A)', 0.24 * spotU);
  lf_bust(640, 385, 2.15, LF_CAST.michelle, { face: -1, eyes: 'sly', mouth: 'smile', t: c.t });
  lf_tag(640, 102, 'KEEP HER FACE HANDY', lf_cu(c, 0.15, 0), 36, '#c83b32');
}, {
  push: [1.0, 1.12], focus: [640, 345], hand: 1.5
});

def('michelle_glimpse:mug_cu', c => {
  // 25 Nov: the same kitchen, closer: Steve and Ghantt pull their chairs in on "pull", Kelly sits centre,
  // Michelle (her own plum top) pours Ghantt's coffee from her mark on "coffee". Same thin table on legs.
  const pullU = ease(clamp(a1_u(c, 'pull', 0.65, 0.45)));
  const pourU = clamp(a1_u(c, 'coffee', 0.4, 0.1)), pour = pourU > 0 ? Math.sin(Math.min(1, pourU / 2.2) * Math.PI) : 0;
  X.save(); lf_cam(690, 420, 1.28);
  a1_kitchenBack(c.t); lf_kitchenLife(c.t);
  a1_kitchenSeated(c, { pull: pullU });
  a1_kitchenTable();
  a1_kitchenMugs(c.t, pourU > 0.5 ? 1 : 0);
  a1_kitchenMichelle(c, { pour });
  X.restore();
}, {
  push: [1.0, 1.07], focus: [640, 440]
});

def('michelle_glimpse:kitchen_wide', c => {
  // 25 Nov: the whole kitchen on the same marks: three seated at the table, Michelle standing at its end with the pot
  a1_kitchenBack(c.t); lf_kitchenLife(c.t);
  a1_kitchenSeated(c, { kellySmile: true });
  a1_kitchenTable();
  a1_kitchenMugs(c.t);
  a1_kitchenMichelle(c);
}, {
  push: [1.0, 1.08], focus: [640, 430], hand: 1.5
});

// =========================================================================
// 14. napkin_plan (5 keys — ZERO lf_cardProp!)
// =========================================================================
def('napkin_plan:table_top', c => {
  // Clean daytime wood tabletop so the 3 props & labels never collide with wall frames or table bars!
  lf_dayDesk(c.t, { props: false });
  X.save(); lf_glide(c, [470, 385, 1.1], [770, 385, 1.04]);
  // 1. Rolled cyan blueprint
  const bpU = ease(clamp(a1_u(c, 'blueprints', 0.4, 0.35)));
  X.save(); X.translate(310, 395); X.scale(lerp(0.6, 1, bpU), lerp(0.6, 1, bpU));
  rr(-118, -142, 236, 284, 8); fs('#1d4b82', 3.5);
  rr(-98, -120, 196, 240, 4); fs(null, 2);
  for (let i = 0; i < 4; i++) line(-80, -80 + i * 52, 80, -80 + i * 52, 2, 'rgba(180,225,255,.45)');
  circ(0, 10, 48); X.lineWidth = 2.5; X.strokeStyle = 'rgba(180,225,255,.65)'; X.stroke();
  bigText(0, 166, 'BLUEPRINTS', 22, INK, 'center', 'Hand');
  X.restore();
  // 2. Heavy steel vault drill
  const drU = ease(clamp(a1_u(c, 'drills', 0.4, 0.65)));
  X.save(); X.translate(640, 395); X.scale(lerp(0.6, 1, drU), lerp(0.6, 1, drU));
  rr(-86, -42, 130, 74, 12); fs('#4a566a', 3.5);
  rr(-58, 30, 46, 92, 10); fs('#353e4e', 3);
  // Spinning drill bit
  rr(44, -14, 96, 28, 4); fs('#cfd8e6', 2.5);
  for (let i = 0; i < 5; i++) {
    const bx = 54 + ((i * 18 + c.t * 48) % 76);
    line(bx, -12, bx + 8, 12, 3, '#525c6e');
  }
  bigText(0, 166, 'VAULT DRILLS', 22, INK, 'center', 'Hand');
  X.restore();
  // 3. Crisscrossing red laser security grid
  X.save(); X.translate(975, 395);
  rr(-118, -142, 236, 284, 8); fs('#181d28', 3.5);
  const pulse = 0.65 + 0.35 * Math.sin(c.t * 9);
  X.strokeStyle = `rgba(255,58,50,${pulse.toFixed(2)})`; X.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    line(-108, -110 + i * 68, 108, -50 + i * 52, 3.5, `rgba(255,60,52,${pulse.toFixed(2)})`);
    line(-108, 105 - i * 62, 108, -110 + i * 68, 3.5, `rgba(255,60,52,${pulse.toFixed(2)})`);
  }
  bigText(0, 166, 'LASER GRIDS', 22, INK, 'center', 'Hand');
  X.restore();
  X.restore();
}, {
  push: [1.0, 1.04], focus: [640, 385], whipIn: 1
});

def('napkin_plan:napkin_cu', c => {
  // Bright Paper Billions daytime wood desk contrast!
  lf_dayDesk(c.t);
  const noneU = a1_u(c, 'none', 0.4, 0.35);
  a1_napkin(610, 395, 1.06, -0.025, {
    title: 'HOLLYWOOD GEAR NEEDED:',
    rows: ['BLUEPRINTS', 'DIAMOND DRILLS', 'LASER GRIDS'],
    crosses: [noneU, noneU - 0.35, noneU - 0.7]
  });
  // Master keys slam onto right side of napkin on "supervisor"
  const keyU = ease(clamp(a1_u(c, 'supervisor', 0.42, 0.75)));
  if (keyU > 0.02) {
    lf_shake(c, a1_w(c, 'supervisor') + 0.25, 12, 0.3);
    a1_keys(lerp(1160, 815, keyU), lerp(160, 425, keyU), 1.15, 0.2, c.t);
    lf_hand(lerp(1220, 955, keyU), lerp(120, 360, keyU), -2.35, 0.9, '#243a62', '#e9edf2', '#efc098');
  }
}, {
  push: [1.0, 1.07], focus: [640, 390]
});

def('napkin_plan:key_cu', c => {
  lf_desk(c.t);
  lf_shake(c, c.start + 0.16, 10, 0.25);
  a1_napkin(730, 395, 0.92, 0.02, {
    title: 'THE 3-STEP PLAN',
    rows: ['1. LOAD UNMARKED VAN', '2. HAND OFF THE CASH', '3. HIDE IN MEXICO'],
    ticks: [a1_u(c, 'first', 0.4, 0.35), 0, 0]
  });
  a1_keys(320, 405, 1.28, -0.18, c.t);
}, {
  push: [1.0, 1.07], focus: [600, 390]
});

def('napkin_plan:napkin_plan_cut1', c => {
  // Tabletop miniature diagram on green desk: Step 1 load van -> Step 2 handoff
  lf_desk(c.t);
  const satU = ease(clamp(a1_u(c, 'saturday', 0.55, 0.15)));
  const handU = ease(clamp(a1_u(c, 'hand', 0.55, 0.55)));
  lf_vanOpen(lerp(240, 420, satU), 525, 0.86, { open: true, cash: satU });
  lf_tick(420, 235, a1_u(c, 'saturday', 0.35, 0.2), 1.4, '#2f9a54');
  // Animated handoff arrow to sedan right
  if (handU > 0.02) {
    X.save(); X.strokeStyle = '#f2c14e'; X.lineWidth = 7; X.setLineDash([14, 10]); X.lineDashOffset = -c.t * 36;
    line(600, 410, lerp(600, 770, handU), 410, 7, '#f2c14e');
    X.restore();
    lf_sedanTrunk(935, 525, 0.85, { lid: handU, cash: Math.round(handU * 8), col: '#5c6b80' });
    lf_tick(935, 235, a1_u(c, 'cash', 0.35, 0.72), 1.4, '#2f9a54');
  }
}, {
  push: [1.0, 1.06], focus: [640, 400]
});

def('napkin_plan:map_nc_mx', c => {
  const rt = ease(clamp(c.tc / 1.15));
  lf_map(c.t, { route: rt });
  // Tiny plane gliding down the dotted flight arc Charlotte -> Playa del Carmen
  const px = lerp(865, 642, rt), py = lerp(205, 575, rt) - Math.sin(rt * Math.PI) * 35;
  plane(px, py, 0.36, -1, c.t);
  lf_tag(640, 92, 'STEP 3: HIDE IN MEXICO', lf_cu(c, 0.15, 0), 34);
}, {
  push: [1.0, 1.08], focus: [750, 390], whipIn: -1
});

// =========================================================================
// 15. pitch_beach (6 keys)
// =========================================================================
def('pitch_beach:kitchen_two', c => {
  // 25 Nov: closer on Steve selling the "effortless" route, everyone on their kitchen marks (A1_K):
  // Kelly beside him, Ghantt on the right listening; Michelle is just out of frame at the table's end
  const K = A1_K;
  X.save(); lf_cam(540, 410, 1.42);
  a1_kitchenBack(c.t); lf_kitchenLife(c.t);
  for (const x of [K.steve, K.kelly, K.ghantt]) shadowAt(x, 542, 80, 0.3);
  lf_steve({ x: K.steve, y: 540, s: K.s, face: 1, pose: 'handsUp', up: 1, mouth: 'smile', eyes: 'sly', t: c.t });   // "effortless": both palms up, clear of the mugs
  lf_kelly({ x: K.kelly, y: 540, s: K.s, face: -1, mouth: 'smile', t: c.t });
  lf_ghantt({ x: K.ghantt, y: 540, s: K.s, face: -1, eyes: 'down', t: c.t });
  a1_kitchenTable();
  a1_napkinFlat(K.kelly, 466, 1.0);
  a1_keysFlat(1);   // the keys still lie where Ghantt dropped them
  a1_kitchenMugs(c.t);
  a1_kitchenMichelle(c);   // her mark is right of this frame; drawn so she never pops between angles
  X.restore();
}, {
  push: [1.0, 1.08], focus: [490, 390]
});

def('pitch_beach:lot_sketch', c => {
  lf_lot(c.t, { sign: true });
  // Nighttime lot staging: armored van and sedan rolling into shadow under sodium lamp
  const u = ease(clamp(c.tc / 1.8));
  van(lerp(180, 445, u), 575, 0.88, 1, { spin: u < 0.95 ? c.t * 7 : 0, lights: 1, sag: 0.2, col: '#d8dee8' });
  lf_sedanTrunk(lerp(1090, 860, u), 580, 0.84, { lid: 0.8, col: '#5c6a7d' });
  lf_tag(640, 102, 'DARK PRINTING-PLANT LOT', lf_cu(c, 0.15, 0), 34);
}, {
  push: [1.0, 1.07], focus: [640, 460], hand: 1.6
});

def('pitch_beach:pitch_beach_cut5', c => {
  // 25 Nov continuity: the same kitchen world as kitchen_two / chambers_cu under this angle's camera (Ghantt lands where the
  // old OTS staging had him): everyone standing on their A1_K marks, napkin + keys + all three mugs on the table,
  // Michelle at the table's end with the pot. Steve is the blurred shoulder in front (lf_ots, screen space).
  const K = A1_K;
  X.save(); lf_cam(670, 353, 1.152);
  a1_kitchenBack(c.t); lf_kitchenLife(c.t);
  for (const x of [K.kelly, K.ghantt]) shadowAt(x, 542, 80, 0.3);
  lf_kelly({ x: K.kelly, y: 540, s: K.s, face: -1, mouth: 'smile', t: c.t });
  lf_ghantt({ x: K.ghantt, y: 540, s: K.s, face: -1, eyes: 'wide', mouth: 'smile', t: c.t });   // leaning in eagerly at "warm"
  a1_kitchenTable();
  a1_napkinFlat(K.kelly, 466, 1.0);
  a1_keysFlat(1);
  // Steve slides a turquoise beach postcard flat across the table to Ghantt on "warm" (into the gap between the mugs)
  const cardU = ease(clamp(a1_u(c, 'warm', 0.45, 0.6))), cx = lerp(470, 800, cardU);
  X.save(); X.translate(cx, 468); X.scale(1, 0.5); X.rotate(-0.05);
  rr(-62, -40, 124, 80, 5); fs('#44b8cc', 2.5);
  X.fillStyle = '#e8d498'; X.fillRect(-60, 12, 120, 26);
  X.restore();
  bigText(cx, 462, 'MEXICO', 15, '#fff', 'center', 'Anton');
  a1_kitchenMugs(c.t);
  a1_kitchenMichelle(c);
  X.restore();
  lf_ots(275, 565, 1.48, '#1a202c');
}, {
  push: [1.0, 1.08], focus: [720, 410]
});

def('pitch_beach:palm_sketch', c => {
  lf_mexico(c.t);
  // Warm golden breeze glow across the Caribbean shutters
  glow(300, 225, 280, 'rgba(255,230,150,A)', 0.26);
}, {
  push: [1.0, 1.1], focus: [360, 250], whipIn: 1
});

def('pitch_beach:pitch_beach_cut1', c => {
  lf_mexico(c.t);
  lf_cashPile(300, 590, 12, 1.08, 0.25);
  // Newspaper headline centered cleanly between beach window and motel bed
  const fade = clamp(1 - c.u * 0.72);
  X.save(); X.globalAlpha = fade;
  lf_news(615, 355, 0.72, -0.05, 'DEPOT HEIST', 'POLICE HUNT', 'CHARLOTTE, NC');
  X.restore();
}, {
  push: [1.0, 1.06], focus: [640, 400],
  cam: c => ({ x: lerp(-22, 22, ease(c.u)), y: 0 })
});

def('pitch_beach:chambers_cu', c => {
  lf_kitchen(c.t);
  // 25 Nov continuity: everyone stays on their A1_K marks behind Steve's close-up, as in kitchen_two (standing, napkin + keys
  // on the table) and Michelle at the table's end with the pot (as in napkin_plan:kitchen_wide). Steve's own mark is covered by his bust.
  { const K = A1_K;
    for (const x of [K.kelly, K.ghantt]) shadowAt(x, 542, 80, 0.3);
    lf_kelly({ x: K.kelly, y: 540, s: K.s, face: -1, mouth: 'smile', t: c.t });
    lf_ghantt({ x: K.ghantt, y: 540, s: K.s, face: -1, eyes: 'down', t: c.t });
    a1_kitchenTable(); a1_napkinFlat(K.kelly, 466, 1.0); a1_keysFlat(1); a1_kitchenMugs(c.t);
    a1_kitchenMichelle(c); }
  shade(0.18);
  glow(640, 320, 380, 'rgba(255,215,120,A)', 0.26);
  lf_bust(640, 380, 2.15, LF_CAST.steve, { face: 1, eyes: 'sly', mouth: 'smile', t: c.t });
}, {
  push: [1.0, 1.12], focus: [640, 345],
  cam: c => ({ rot: 0.024 })
});

// =========================================================================
// 16. why_twenties (5 keys)
// =========================================================================
def('why_twenties:desk_top', c => {
  // Bright daytime wood desk + surreal inflating Paper Billions glowing balloon metaphor!
  lf_dayDesk(c.t);
  // Compact $100 stack on left
  lf_cashCube(220, 435, 165, 98, 0.16);
  bigText(302, 566, '$100 BILLS (1×)', 26, INK, 'center', 'Hand');
  // Cyan/emerald 5x bulk balloon sized & positioned cleanly inside the frame (zero top-edge clip)
  const grow = ease(clamp(a1_u(c, 'trap', 1.1, 0.15)));
  const r = lerp(52, 135, grow);
  const by = lerp(415, 285, grow);
  lf_balloon(835, by, r, '5× BULK ($20s)', '#4ce8b4', c.t);
  lf_billStack(835, 560, 1.3, '#e8c448', 0.18);
}, {
  push: [1.0, 1.07], focus: [640, 390], whipIn: 1
});

def('why_twenties:why_twenties_cut1', c => {
  // Clean neutral room backdrop so the briefcase never collides with wall frames or table bars
  room(520, '#eef2f6', '#d8d5cc');
  const openU = ease(clamp(a1_u(c, 'briefcases', 0.55, 0.25)));
  a1_briefcase(640, 395, 1.08, openU);
  if (openU > 0.6) { glint(520, 415, 0.85, c.t); glint(750, 455, 0.85, c.t + 0.7); }
  // Red X slashes across the Hollywood briefcase myth on "packed"
  lf_cross(640, 420, a1_u(c, 'packed', 0.4, 0.68), 6.2, 'rgba(210,50,42,.88)');
}, {
  push: [1.0, 1.09], focus: [640, 390]
});

def('why_twenties:stack_100', c => {
  lf_desk(c.t);
  const setU = ease(clamp(c.tc / 0.48));
  lf_cashCube(525, lerp(210, 325, setU), 230, 155, 0.22);
  const exit = ease(clamp((c.tc - 0.55) / 0.45));
  lf_hand(lerp(755, 1340, exit), lerp(395, 520, exit), -1.45, 0.96, '#243a62', '#e9edf2', '#efc098');
  lf_tick(835, 395, a1_u(c, 'bills', 0.32, 0.35), 2.1, '#2f9a54');
}, {
  push: [1.0, 1.08], focus: [640, 390]
});

def('why_twenties:atm_cu', c => {
  // Clean neutral room backdrop so the ATM never collides with blueprint wall frames or table bars
  room(520, '#eef2f6', '#d8d5cc');
  const spitU = a1_u(c, 'atms', 2.4, 0.15);
  a1_atm(640, 360, 1.02, c.t, spitU);
}, {
  push: [1.0, 1.07], focus: [640, 380], hand: 1.5
});

def('why_twenties:stack_20', c => {
  lf_desk(c.t);
  // 5× exploding $20 monoliths slamming onto the desk one by one (ending by x <= 920, clear of EVERYMAN banter box!)
  const baseT = a1_w(c, 'five') < 1e8 ? a1_w(c, 'five') : c.start + 0.05;
  for (let i = 0; i < 5; i++) {
    const hitT = baseT + i * 0.22;
    lf_shake(c, hitT + 0.16, 11, 0.22);
  }
  // Tiny $100 reference block in far bottom-left corner
  lf_cashCube(46, 465, 82, 68, 0.14);
  bigText(87, 554, '$100s', 18, CREAM, 'center', 'Hand');
  for (let i = 0; i < 5; i++) {
    const du = ease(clamp((c.t - (baseT + i * 0.22)) / 0.22));
    if (du <= 0.01) continue;
    lf_cashCube(158 + i * 156, lerp(-260, 215, du), 138, 315, 0.26);
  }
  lf_tag(640, 96, '5× THE PAPER', lf_cu(c, 0.15, 0), 36, '#c83b32');
}, {
  push: [1.0, 1.06], focus: [520, 375]
});

// =========================================================================
// 17. two_blind_spots (5 keys — ZERO lf_cardProp!)
// =========================================================================
def('two_blind_spots:desk_top', c => {
  // Pure black handwritten Paper Billions beat card snapping onto bright daytime napkin desk!
  if (c.tc < 2.35) {
    lf_blackCard(c, 'Tidy on paper.', 'With two giant blind spots.', 0.35);
    return;
  }
  lf_dayDesk(c.t);
  X.save(); lf_glide(c, [520, 390, 1.08], [760, 390, 1.02]);
  a1_napkin(425, 395, 0.92, -0.03, {
    title: 'TIDY ON PAPER',
    rows: ['1. LOAD UNMARKED VAN', '2. HAND OFF THE CASH', '3. HIDE IN MEXICO'],
    ticks: [a1_u(c, 'three', 0.3, 0.1), a1_u(c, 'steps', 0.3, 0.2), a1_u(c, 'tidy', 0.3, 0.3)]
  });
  // Two crisp red blind-spot badges pop in beside the napkin on "nobody" / "checks"
  const qU = ease(clamp(a1_u(c, 'nobody', 0.45, 0.6)));
  if (qU > 0.02) {
    for (const [qy, lbl] of [[290, 'SPACE?'], [490, 'SILENCE?']]) {
      X.save(); X.translate(935, qy); X.scale(qU, qU);
      circ(0, 0, 74); fs('rgba(196,42,34,.9)', 5);
      bigText(0, -10, '?', 58, '#fff5d6', 'center', 'Anton');
      bigText(0, 42, lbl, 20, '#ffffff', 'center', 'Hand');
      X.restore();
    }
  }
  X.restore();
}, {
  push: [1.0, 1.04], focus: [640, 390]
});

def('two_blind_spots:stamp_cu', c => {
  lf_desk(c.t);
  lf_shake(c, c.start + 0.12, 16, 0.32);
  const stampU = lf_cu(c, 0.15, 0);
  a1_napkin(640, 390, 1.08, -0.02, {
    title: 'THE KITCHEN PLAN',
    rows: ['KEYS  ✓', 'VAN  ✓', 'MATH  ???'],
    ticks: [1, 1, 0],
    crosses: [0, 0, stampU]
  });
  // Place UNCHECKED cleanly in the open bottom-right margin of the card, clear of VAN ✓ & MATH ???
  stamp(765, 485, 'UNCHECKED', stampU, '#c83b32', -0.14, 44);
}, {
  push: [1.0, 1.1], focus: [640, 390]
});

def('two_blind_spots:scale_cu', c => {
  lf_desk(c.t);
  const dropU = ease(clamp(a1_u(c, 'vault', 0.85, 0.2)));
  lf_shake(c, a1_w(c, 'twenties') + 0.12, 14, 0.32);
  const tilt = lerp(0.06, -0.34, dropU);
  lf_scale(640, 445, tilt,
    (x, y) => lf_cashPile(x, y - 6, Math.max(2, Math.round(dropU * 14)), 0.72, 0.3),
    (x, y) => lf_billStack(x, y - 14, 0.9, '#e8c448', 0.1));
}, {
  push: [1.0, 1.08], focus: [640, 410], hand: 1.6
});

def('two_blind_spots:two_blind_spots_cut1', c => {
  // Physical evidence-desk juxtaposition: quiet trailer cutout + live red yarn -> overflowing $20 mountain
  lf_desk(c.t);
  // Miniature double-wide trailer prop left
  X.save(); X.translate(310, 435);
  X.fillStyle = 'rgba(0,0,0,.3)'; rr(-142, -52, 296, 118, 8); X.fill();
  rr(-150, -60, 300, 110, 8); fs('#c9c5b4', 3.5);
  rr(-158, -72, 316, 16, 4); fs('#6c7482', 3);
  for (const wx of [-110, -25, 65]) { rr(wx, -34, 52, 42, 3); fs('#56df86', 2.5); }
  bigText(0, 84, 'QUIET TRAILER', 22, CREAM, 'center', 'Hand');
  X.restore();
  // Overflowing $20 cash pile right
  lf_cashPile(910, 515, 16, 1.25, 0.3);
  // Live-drawing red yarn linking trailer crew to the millions
  lf_pinYarn(420, 375, 830, 355, a1_u(c, 'crew', 0.75, 0.2));
}, {
  push: [1.0, 1.07], focus: [640, 395]
});

def('two_blind_spots:trailer_ext', c => {
  lf_trailer(c.t, { greenGlow: true });
  // Intensifying green glow spilling out of the double-wide windows
  glow(520, 320, 340, 'rgba(65,245,120,A)', 0.24 + 0.08 * Math.sin(c.t * 4));
  lf_tag(640, 100, 'A SECRET WORTH MILLIONS', lf_cu(c, 0.15, 0), 36, '#c83b32');
}, {
  push: [1.0, 1.11], focus: [580, 340], hand: 1.8
});

// =========================================================================
// 24 Nov 2026: NEW ANGLES from today's script (23 keys) + local helpers
// =========================================================================
function a1_at(c, word, fb) { const w = a1_w(c, word); return w < 1e8 ? w : c.start + fb; }   // absolute time of a word (fallback: cut start + fb)
function a1_pop(u) { return easeOutBack(clamp(u)); }
function a1_bill(x, y, s = 1, rot = 0, sy = 1) {   // one $20 note, flat
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s * sy);
  rr(-80, -34, 160, 68, 5); fs('#9ccc8e', 2.6);
  rr(-70, -25, 140, 50, 3); fs('#b9dcaa', 1.4);
  ell(0, 0, 16, 20); fs('#7fb070', 1.6);
  bigText(-56, -14, '20', 15, '#2d5a27', 'center', 'Anton'); bigText(56, 14, '20', 15, '#2d5a27', 'center', 'Anton');
  X.restore();
}
function a1_mist(t, y, a = 0.16, n = 6) {
  for (let i = 0; i < n; i++) {
    const x = ((i * 330 + t * (18 + i * 6)) % 1800) - 260;
    ell(x, y + Math.sin(t * 0.6 + i) * 10 + (i % 2) * 22, 240 + (i % 3) * 60, 24 + (i % 2) * 10);
    X.fillStyle = `rgba(220,228,240,${a})`; X.fill();
  }
}
function a1_moths(x, y, t, n = 4, r = 40) {
  for (let i = 0; i < n; i++) {
    const a = t * (3 + i * 0.7) + i * 1.9;
    const mx = x + Math.cos(a) * r * (0.6 + 0.4 * Math.sin(t * 1.3 + i)), my = y + Math.sin(a * 1.3) * r * 0.6;
    ell(mx, my, 3.4, 2 + Math.abs(Math.sin(t * 30 + i)) * 1.8); fs('rgba(240,232,210,.9)', 0);
  }
}
function a1_beacon(x, y, t, a = 0.5, r = 260) { glow(x, y, r, Math.sin(t * 9) > 0 ? 'rgba(255,48,48,A)' : 'rgba(48,130,255,A)', a); }
function a1_pineTop(x, y, r, rot = 0) {   // a pine seen from above
  X.save(); X.translate(x, y); X.rotate(rot);
  X.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, k = i % 2 ? 0.62 : 1; X.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k); } X.closePath(); fs('#1d3a2a', 2);
  circ(0, 0, r * 0.45); fs('#28503a', 0);
  X.restore();
}
function a1_swingLamp(x, t, amp = 0.07) {   // kitchen bulb on its cord, swinging
  const a = Math.sin(t * 2.4) * amp;
  X.save(); X.translate(x, -20); X.rotate(a); X.translate(-x, 20); ceilingLamp(x, t, 0.4); X.restore();
  return a;
}
function a1_kitchenRoom(t, o = {}) {   // the trailer kitchen (same walls/TV as a1_kitchenBack); 25 Nov: no back window (plain wall in every kitchen angle)
  const night = !!o.night;
  room(490, night ? '#2b2624' : '#3a3430', night ? '#45403a' : '#5a5248');
  rr(90, 290, 140, 110, 10); fs('#3e434e', 3);
  rr(104, 304, 96, 78, 6); fs(night ? '#4a78a8' : '#78a0b8', 2);
  if (night) glow(152, 343, 110, 'rgba(110,170,255,A)', 0.16 + 0.1 * Math.abs(Math.sin(t * 7.3)));
  if (night) shade(0.24);
}
function a1_napkinFlat(x, y, s = 1) {   // the napkin lying on the kitchen table (seen at a low angle)
  X.save(); X.translate(x, y); X.scale(s, s * 0.32);
  rr(-80, -60, 160, 120, 6); fs('#f7f3e8', 2.5);
  for (let i = 0; i < 3; i++) line(-56, -30 + i * 30, 30 + (i % 2) * 20, -30 + i * 30, 6, '#244070');
  X.restore();
}
function a1_tillTray(x, y, w, h, o = {}) {   // a shop till's cash tray, from above: bill slots with spring clips, coin cups below
  const labels = o.labels || ['$1', '$5', '$10', '$20', '$20'], fill = o.fill || [0.4, 0.5, 0.5, 1, 1];
  X.save(); X.translate(x, y);
  rr(0, 0, w, h, 10); fs('#22262e', 3);
  const sw = w / labels.length, sh = h * 0.68;
  labels.forEach((lb, i) => {
    const sx = i * sw + 8, swi = sw - 16;
    rr(sx, 10, swi, sh, 6); fs('#353b47', 2);
    const n = Math.round(fill[i] * 6);
    const bs = Math.min(swi / 74, sh / 168);
    for (let k = 0; k < n; k++) a1_bill(sx + swi / 2 + (k % 2 ? 3 : -3), 10 + sh / 2 + 6 - k * 3 - (k > 5 ? (k - 5) * 9 : 0), bs, Math.PI / 2 + (k > 5 ? (k % 2 ? 0.12 : -0.1) : 0));
    if (o.extra && i === (o.extraSlot ?? 3) && o.extra > 0) { const e = o.extra; for (let k = 0; k < 3; k++) a1_bill(sx + swi / 2 + (k - 1) * 5, lerp(-160, 10 + sh / 2 - 30, e) - k * 4, bs, Math.PI / 2 + (k - 1) * 0.08); }
    if (o.web && i === labels.length - 1) {   // an empty slot with a cobweb and a spider on its thread
      X.strokeStyle = 'rgba(230,230,240,.55)'; X.lineWidth = 1.5;
      for (let k = 0; k < 5; k++) { X.beginPath(); X.moveTo(sx + 4, 14); X.lineTo(sx + 4 + Math.cos(k * 0.35) * 70, 14 + Math.sin(k * 0.35) * 70); X.stroke(); }
      for (let r = 20; r < 70; r += 16) { X.beginPath(); X.arc(sx + 4, 14, r, 0, Math.PI / 2 * 0.9); X.stroke(); }
      const sy = 70 + Math.sin((o.t || 0) * 2.2) * 26; line(sx + swi * 0.65, 12, sx + swi * 0.65, sy, 1.5, 'rgba(230,230,240,.6)');
      circ(sx + swi * 0.65, sy, 7); fs('#14161c', 1.5); for (const k of [-1, 1]) for (let j = 0; j < 3; j++) line(sx + swi * 0.65, sy, sx + swi * 0.65 + k * 13, sy - 6 + j * 6, 1.8);
    }
    rr(sx + 6, 10 + sh * 0.18, swi - 12, 10, 5); fs('#b8c0cc', 2);   // spring clip bar
    bigText(sx + swi / 2, 10 + sh + 14, lb, Math.min(26, sw * 0.24), '#f2e8cc', 'center', 'Anton');
  });
  for (let i = 0; i < 5; i++) { const cx = (i + 0.5) * (w / 5); rr(cx - w / 12, h * 0.82, w / 6, h * 0.14, 8); fs('#2e333d', 2);
    for (let k = 0; k < 3; k++) { circ(cx - 14 + k * 14, h * 0.89, 9); fs(i % 2 ? '#c8ccd2' : '#c99a4a', 1.5); } }
  X.restore();
}
function a1_ticket(x, y, s = 1, rot = 0) {   // a 1990s paper plane ticket
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.28)'; rr(-150, -66, 316, 152, 8); X.fill();
  rr(-158, -76, 316, 152, 8); fs('#f6f1e4', 3);
  rr(-158, -76, 316, 38, 8); fs('#c83b32', 3);
  bigText(-40, -57, 'ONE WAY', 22, '#fff', 'center', 'Anton');
  bigText(-40, 8, 'MEXICO', 46, '#1b2a44', 'center', 'Anton');
  bigText(-40, 50, 'PASSENGER TICKET', 14, '#465264', 'center', 'Hand');
  X.save(); X.setLineDash([6, 6]); line(84, -36, 84, 74, 2, '#8a8f98'); X.restore();
  plane(122, 18, 0.17, 1, 0);
  X.restore();
}
function a1_hwySign(x, top, sub) {
  line(x - 100, 482, x - 100, 340, 6, '#8a8f98'); line(x + 100, 482, x + 100, 340, 6, '#8a8f98');
  rr(x - 150, 236, 300, 112, 9); fs('#1f6e46', 3.5);
  rr(x - 140, 246, 280, 92, 6); X.lineWidth = 3; X.strokeStyle = '#f2f4ee'; X.stroke();
  bigText(x, 280, top, 36, '#f4f6f0', 'center', 'Anton');
  bigText(x, 320, sub, 26, '#f4f6f0', 'center', 'Anton');
}

// ---------- van_found ----------
def('van_found:road_sign', c => {
  lf_dof(5, () => { lf_road(c.t, { dawn: true }); });
  a1_mist(c.t, 470, 0.14);
  const k = ease(clamp(a1_u(c, 'police', 0.4, 1.4)));
  rr(624, 400, 32, 520, 4); fs('#7e8794', 3);
  line(633, 406, 633, 900, 3, 'rgba(255,255,255,.25)');
  X.save(); X.translate(640, 300); X.scale(1.15, 1.15); X.rotate(Math.sin(c.t * 0.9) * 0.008);
  X.fillStyle = 'rgba(0,0,0,.3)'; rr(-322, -92, 660, 196, 18); X.fill();
  rr(-330, -100, 660, 196, 18); fs('#1f6e46', 4);
  rr(-314, -84, 628, 164, 12); X.lineWidth = 5; X.strokeStyle = '#f2f4ee'; X.stroke();
  bigText(0, -2, 'MOORS CHAPEL RD', 72, '#f4f6f0', 'center', 'Anton');
  for (const [bx, by] of [[-292, -64], [292, -64], [-292, 60], [292, 60]]) { circ(bx, by, 6); fs('#c8ced6', 2); }
  X.save(); rr(-330, -100, 660, 196, 18); X.clip();
  for (let i = 0; i < 28; i++) { circ(-310 + rnd(i) * 620, -90 + rnd(i + 9) * 176, 2 + rnd(i + 3) * 2.5); fs('rgba(230,245,255,.55)', 0); }
  for (let i = 0; i < 5; i++) { const dx = -260 + i * 130 + rnd(i) * 40, dy = -100 + ((c.t * (26 + i * 7) + i * 60) % 210); line(dx, dy - 26, dx, dy, 2.5, 'rgba(220,240,255,.35)'); circ(dx, dy, 4); fs('rgba(235,248,255,.85)', 1); }
  if (k > 0) { const red = Math.sin(c.t * 9) > 0, sx = -420 + ((c.t * 520) % 1100); X.globalCompositeOperation = 'lighter';
    X.fillStyle = red ? `rgba(255,60,60,${(0.34 * k).toFixed(2)})` : `rgba(60,130,255,${(0.34 * k).toFixed(2)})`; X.fillRect(sx, -110, 260, 220); }
  X.restore();
  X.restore();
  if (k > 0) a1_beacon(1080, 300, c.t, 0.5 * k, 520);
  glow(250, 380, 300, 'rgba(255,190,140,A)', 0.14);
}, { push: [1.0, 1.04], focus: [640, 300], hand: 1.4, cam: c => ({ x: lerp(22, -22, ease(c.u)), y: 0 }) });

def('van_found:van_inside_low', c => {
  // EVERYMAN line plays here: officers kept left of x 980, bottom-right left clear
  const ox0 = 330, ox1 = 950, oy0 = 60, oy1 = 545;
  const shock = a1_u(c, 'robbers', 0.3, 0.2) > 0, mo = a1_u(c, 'millions', 0.3, 0.9) > 0 ? 'o' : '';
  X.save(); X.beginPath(); X.rect(ox0, oy0, ox1 - ox0, oy1 - oy0); X.clip();
  X.save(); X.translate(640, 300); X.scale(0.85, 0.85); X.translate(-640, -360); lf_road(c.t, { dawn: true, police: true, policeX: 1000 }); X.restore();
  a1_mist(c.t, 430, 0.16);
  lf_officer({ x: 505, y: 610, s: 1.55, face: 1, eyes: shock ? 'wide' : 'dot', mouth: mo, t: c.t });
  lf_officer({ x: 790, y: 618, s: 1.6, face: -1, eyes: shock ? 'wide' : 'dot', mouth: mo, t: c.t + 0.7 });
  X.restore();
  // van interior converging on the doorway
  poly([[-200, -200], [ox0, oy0], [ox0, oy1], [-200, 920]]); fs('#1a2130', 3);
  poly([[1480, -200], [ox1, oy0], [ox1, oy1], [1480, 920]]); fs('#161c2a', 3);
  poly([[-200, -200], [1480, -200], [ox1, oy0], [ox0, oy0]]); fs('#10151f', 3);
  poly([[-200, 920], [ox0, oy1], [ox1, oy1], [1480, 920]]); fs('#262d3a', 3);
  for (let i = 1; i < 5; i++) { const k = i / 5;
    line(lerp(-200, ox0, k), lerp(-200, oy0, k), lerp(-200, ox0, k), lerp(920, oy1, k), 3, 'rgba(0,0,0,.35)');
    line(lerp(1480, ox1, k), lerp(-200, oy0, k), lerp(1480, ox1, k), lerp(920, oy1, k), 3, 'rgba(0,0,0,.35)'); }
  for (let i = -6; i <= 6; i++) line(640 + i * 52, oy1, 640 + i * 230, 920, 2, 'rgba(255,255,255,.05)');
  rr(ox0 - 8, oy1 - 6, ox1 - ox0 + 16, 14, 3); fs('#3a4252', 3);
  X.lineWidth = 8; X.strokeStyle = '#2c3444'; X.strokeRect(ox0, oy0, ox1 - ox0, oy1 - oy0);
  // their torch beams pour in, trembling
  const tr = Math.sin(c.t * 31) * 0.03;
  lf_flashlight(560, 492, Math.PI / 2 + 0.45 + tr, 520, 0.24);
  lf_flashlight(735, 498, Math.PI / 2 - 0.2 - tr, 480, 0.2);
  lf_dust(c.t, 18);
  a1_beacon(640, 260, c.t, 0.16, 520);
  // foreground green bricks, close to the lens (blurred)
  lf_dof(3, () => { lf_cashCube(-50, 330, 300, 190, 0.2); lf_cashCube(-70, 520, 370, 230, 0.2); lf_cashCube(250, 610, 250, 170, 0.18); });
  lf_bub(430, 150, '!', a1_u(c, 'robbers', 0.3, 0.2), 480, 230, 'shout');
}, { push: [1.0, 1.04], focus: [640, 300], hand: 1.6, cam: c => ({ rot: -0.025 }) });

def('van_found:tag_33', c => {
  X.fillStyle = '#0f141e'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 8; i++) lf_cashCube(-120 + i * 200 + (r % 2) * 60, -40 + r * 160, 190, 150, 0);
  shade(0.45);
  const px = 640 + Math.sin(c.t * 0.9) * 60, py = 360 + Math.cos(c.t * 0.7) * 30;
  glow(px, py, 460, 'rgba(255,244,205,A)', 0.3);
  const tT = a1_at(c, 'three', 0.25);
  lf_shake(c, tT + 0.1, 12, 0.3);
  lf_cashCube(300, 200, 680, 330, 0.22);
  tag(640, 365, '$3.3 MILLION', (c.t - tT) / 0.3, 64);
  const ul = ease(clamp(a1_u(c, 'actually', 0.4, 1.2)));
  if (ul > 0) line(440, 432, lerp(440, 840, ul), 434, 8, '#d0342c');
  const inU = ease(clamp((c.t - (tT - 0.35)) / 0.35)), outU = ease(clamp((c.t - tT - 0.45) / 0.45));
  lf_hand(lerp(1420, 905, inU) + outU * 540, lerp(520, 382, inU) + outU * 120, -1.25, 1.0, '#1f2f52', '#c9d7e8', '#d8e6f0');
  lf_dust(c.t, 12);
}, { push: [1.0, 1.06], focus: [640, 370], hand: 1.2 });

// ---------- van_clues ----------
def('van_clues:flash_sweep', c => {
  X.fillStyle = '#2a3242'; X.fillRect(-200, -200, W + 400, 540);
  for (let x = -40; x < W + 80; x += 90) { rr(x, -40, 26, 380, 6); fs('#323b4d', 2); }
  X.fillStyle = '#3c4453'; X.fillRect(-200, 330, W + 400, 600);
  line(-200, 330, W + 200, 330, 4, INK);
  for (let r = 0; r < 12; r++) for (let i = 0; i < 26; i++) { const x = i * 56 + (r % 2) * 28 - 20, y = 350 + r * 34; poly([[x, y - 5], [x + 12, y], [x, y + 5], [x - 12, y]]); X.fillStyle = 'rgba(255,255,255,.08)'; X.fill(); }
  lf_cashCube(40, 250, 170, 120, 0.1); lf_cashCube(220, 250, 170, 120, 0.1); lf_cashCube(120, 140, 170, 110, 0.1); lf_cashCube(300, 140, 150, 110, 0.1);
  a1_keys(560, 450, 0.7, 0.2, c.t);
  lf_vhs(770, 452, 0.72, 'SEC 1'); lf_vhs(850, 478, 0.72, 'SEC 2');
  a1_pistol(1040, 452, 0.72, -0.1);
  const bx = lerp(250, 1010, ease(clamp(c.tc / (c.dur * 0.95)))), by = 400 + Math.sin(c.t * 1.7) * 14;
  X.save(); X.beginPath(); X.rect(-200, -200, W + 400, H + 400); X.ellipse(bx, by, 230, 150, 0, 0, Math.PI * 2); X.fillStyle = 'rgba(4,6,12,.84)'; X.fill('evenodd'); X.restore();
  glow(bx, by, 270, 'rgba(255,244,205,A)', 0.26);
  const fx = 1160, fy = 70, ang = Math.atan2(by - fy, bx - fx);
  lf_flashlight(fx, fy, ang, Math.hypot(bx - fx, by - fy) + 80, 0.2);
  for (const [ix, iy] of [[600, 440], [790, 440], [1030, 440], [260, 200]]) if (Math.abs(ix - bx) < 140) glint(ix, iy - 20, 0.8, c.t);
  X.save(); X.translate(fx, fy); X.rotate(ang); rr(-14, -16, 74, 32, 8); fs('#2a2f38', 3); rr(56, -21, 18, 42, 5); fs('#9aa3ae', 2.5); X.restore();
  lf_hand(fx + 6, fy + 4, -2.36, 0.85, '#1f2f52', '#c9d7e8', '#d8e6f0');
}, { push: [1.0, 1.035], focus: [640, 400], hand: 2.0, cam: c => ({ x: lerp(30, -30, ease(c.u)), y: 0 }) });

def('van_clues:empty_road', c => {
  X.fillStyle = '#16261f'; X.fillRect(-200, -200, W + 400, H + 400);
  const g = X.createLinearGradient(0, -100, 0, 320); g.addColorStop(0, 'rgba(178,128,110,.4)'); g.addColorStop(1, 'rgba(178,128,110,0)'); X.fillStyle = g; X.fillRect(-200, -200, W + 400, 520);
  poly([[360, 800], [612, -40], [668, -40], [920, 800]]); fs('#2a303c', 3);
  line(360, 800, 612, -40, 5, '#7c8494'); line(920, 800, 668, -40, 5, '#7c8494');
  for (let i = 0; i < 16; i++) { const d0 = i / 16, d1 = d0 + 0.03; line(640, lerp(780, -40, d0), 640, lerp(780, -40, d1), lerp(8, 2, d0), '#d4b44a'); }
  // wet sheen strip
  poly([[600, 800], [636, -40], [646, -40], [690, 800]]); X.fillStyle = 'rgba(200,210,230,.06)'; X.fill();
  // footprints leave the van and walk off up the road, fading into the mist
  const wU = clamp(a1_u(c, 'walked', 1.6, 0.25));
  for (let i = 0; i < 20; i++) { const p = i / 20; if (p > wU) break; const d = 0.36 + p * 0.56;
    const x = lerp(lerp(360, 612, d), lerp(920, 668, d), 0.8) + (i % 2 ? 10 : -10) * (1 - d), y = lerp(800, -40, d), sc = lerp(1.3, 0.3, d);
    ell(x, y, 7 * sc, 12 * sc); fs(`rgba(200,215,235,${(0.55 * (1 - p * 0.8)).toFixed(2)})`, 0); }
  const pines = [];
  for (let i = 0; i < 150; i++) { const side = i % 2 ? 1 : -1, d = rnd(i * 3.1); const edge = lerp(side < 0 ? 360 : 920, side < 0 ? 612 : 668, d);
    pines.push([edge + side * (45 + rnd(i) * 600 * (1 - d * 0.4)), lerp(800, -40, d) + rnd(i + 7) * 20, lerp(64, 22, d) * (0.7 + rnd(i + 2) * 0.5), i]); }
  pines.sort((a, b) => a[1] - b[1]).forEach(([x, y, r, i]) => a1_pineTop(x, y, r, Math.sin(c.t * 0.8 + i) * 0.05));
  // the abandoned van, rear doors open, seen from above
  X.save(); X.translate(640, 520);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-78, -112, 176, 240, 16); X.fill();
  rr(-86, -124, 172, 236, 16); fs('#dde3ec', 3.5); rr(-70, -114, 140, 58, 10); fs('#9fb6c9', 2.5);
  for (let i = 0; i < 4; i++) line(-70, -30 + i * 26, 70, -30 + i * 26, 2, 'rgba(0,0,0,.14)');
  poly([[-86, 112], [-140, 150], [-136, 162], [-80, 122]]); fs('#cfd7e3', 3); poly([[86, 112], [140, 150], [136, 162], [80, 122]]); fs('#cfd7e3', 3);
  X.restore();
  lf_roadAerialPolice(c.t);   // 25 Nov continuity: the same two patrol cars + two officers as the side angles (life/road.js)
  glow(640, 650, 150, 'rgba(90,240,130,A)', 0.3 + 0.05 * Math.sin(c.t * 4));
  a1_mist(c.t, 230, 0.2); a1_mist(c.t * 0.8 + 4, 420, 0.14);
}, { push: [1.0, 1.05], focus: [640, 320], hand: 1.4, cam: c => ({ x: 0, y: lerp(30, -30, ease(c.u)) }) });

// ---------- van_math ----------
def('van_math:desk_q', c => {
  lf_desk(c.t);
  X.save(); X.translate(470, 380); X.rotate(-0.03);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-322, -212, 660, 440, 10); X.fill();
  rr(-330, -220, 660, 440, 10); fs('#244737', 4);
  rr(-314, -204, 306, 408, 5); fs('#f6f1e2', 2.5); rr(8, -204, 306, 408, 5); fs('#f6f1e2', 2.5);
  line(0, -206, 0, 206, 5, '#192a22');
  for (let r = 0; r < 10; r++) { line(-296, -160 + r * 36, -26, -160 + r * 36, 1.6, 'rgba(40,90,70,.25)'); line(26, -160 + r * 36, 296, -160 + r * 36, 1.6, 'rgba(40,90,70,.25)'); }
  bigText(-160, -130, 'LEFT IN VAN', 24, '#223850', 'center', 'Hand');
  bigText(-160, -64, '$3,300,000', 36, '#1a3622', 'center', 'Anton');
  bigText(-160, 4, '= 22 HOMES', 28, '#8a2b26', 'center', 'Hand');
  X.restore();
  X.save(); X.translate(1030, 330); X.scale(0.6, 0.6);
  lf_scale(0, 0, 0.04 * Math.sin(c.t * 1.6), (x, y) => lf_cashPile(x, y - 6, 8, 0.6, 0.2), (x, y) => { for (let i = 0; i < 6; i++) lf_house(x + ((i % 3) - 1) * 30, y - 10 - Math.floor(i / 3) * 22, 0.55); });
  X.restore();
  const hitT = a1_at(c, 'why', 0.38), d = c.t - hitT;
  lf_shake(c, hitT, 12, 0.3);
  if (d > 0) { X.save(); X.translate(630, 370); X.rotate(-0.12); const s = d < 0.12 ? lerp(1.25, 1, d / 0.12) : 1; X.scale(s, s);
    circ(0, 0, 92); X.lineWidth = 9; X.strokeStyle = 'rgba(240,138,36,.92)'; X.stroke();
    bigText(0, 8, '?', 140, 'rgba(240,138,36,.95)', 'center', 'Anton'); X.restore(); }
  const h = d < 0 ? 1 - ease(clamp((c.t - (hitT - 0.4)) / 0.4)) : ease(clamp((d - 0.25) / 0.45));
  const off = d < 0 ? [800, -120] : [1080, -140];
  const sx = lerp(630, off[0], h), sy = lerp(370, off[1], h), sc = 1 + 0.45 * h;
  if (sy > -260) {
    ell(sx + 30 + h * 60, sy + 34 + h * 60, 90 * sc, 90 * sc); fs(`rgba(0,0,0,${(0.3 * (1 - h)).toFixed(2)})`, 0);
    X.save(); X.translate(sx, sy); X.scale(sc, sc);
    rr(-82, -82, 164, 164, 14); fs('#7a4e2e', 3.5); rr(-82, -82, 164, 164, 14); X.lineWidth = 6; X.strokeStyle = 'rgba(240,138,36,.8)'; X.stroke();
    circ(0, 0, 52); fs('#3a2618', 3); circ(-14, -14, 14); fs('rgba(255,255,255,.18)', 0);
    X.restore();
    lf_hand(sx + 10 * sc, sy - 30 * sc, Math.PI - 0.3, 0.9 * sc, '#243a62', '#e9edf2', '#efc098');
  }
}, { push: [1.0, 1.05], focus: [700, 370], cam: c => ({ x: lerp(20, -20, ease(c.u)), y: 0 }) });

def('van_math:van_low', c => {
  const g = X.createLinearGradient(0, -100, 0, 560); g.addColorStop(0, '#1e2c48'); g.addColorStop(0.6, '#495a7a'); g.addColorStop(1, '#b88472');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 780);
  for (let i = 0; i < 17; i++) { const x = -80 + i * 90 + rnd(i) * 30, h = 300 + rnd(i + 4) * 230; X.fillStyle = i % 2 ? '#152030' : '#1b2738'; poly([[x - 54, 562], [x + Math.sin(c.t * 0.7 + i) * 3, 562 - h], [x + 54, 562]]); X.fill(); }
  a1_mist(c.t * 0.7 + 3, 400, 0.12); a1_mist(c.t, 500, 0.2);
  X.fillStyle = '#1d222c'; X.fillRect(-200, 556, W + 400, 400); line(-200, 556, W + 200, 556, 4, INK);
  // 25 Nov continuity (life/road.js): the patrol cars parked back on the right (car 2 nearer, car 1 ahead, its tail in frame)
  lf_roadCruiser(1370, 566, 0.5, c.t, { ph: ROAD_LIFE.car1.ph });
  lf_roadCruiser(1180, 566, 0.5, c.t, { ph: ROAD_LIFE.car2.ph });
  X.save(); ell(640, 652, 470, 54); X.clip(); X.fillStyle = '#2a3550'; X.fillRect(150, 590, 980, 130);
  X.globalAlpha = 0.35; X.translate(640, 575); X.scale(1, -0.4); X.translate(-640, -575); lf_vanOpen(640, 575, 1.55, { open: true, cash: 1 });
  X.restore();
  lf_vanOpen(640, 575, 1.55, { open: true, cash: 1 });
  // 25 Nov continuity: the two officers keep their sides of the van (B left, A right)
  shadowAt(235, 600, 110, 0.4); lf_officer({ x: 235, y: 598, s: 1.0, face: 1, pose: 'handsUp', up: 0.45, eyes: 'worry', t: c.t + 0.5 });
  shadowAt(1040, 600, 110, 0.4); lf_officer({ x: 1040, y: 598, s: 1.0, face: -1, eyes: 'worry', t: c.t });
  a1_beacon(1260, 480, c.t, 0.42, 320);
  // one loose twenty slips off the floor and lands in the puddle
  const sT = a1_at(c, 'stranger', 0.1), p = clamp((c.t - sT) / 1.15);
  if (c.t > sT - 0.02) {
    const x = lerp(700, 790, p) + Math.sin(p * 9) * 34 * (1 - p), y = lerp(500, 652, ease(p));
    a1_bill(x, y, 0.5, p < 1 ? Math.sin(p * 8) * 0.5 : 0.05, p < 1 ? Math.cos(p * 11) : 0.35);
    if (p >= 1) { const d = c.t - sT - 1.15; for (let k = 0; k < 3; k++) { const r = ((d * 60 + k * 30) % 90); ell(790, 655, r * 2, r * 0.4); X.lineWidth = 2; X.strokeStyle = `rgba(220,230,250,${(0.5 * (1 - r / 90)).toFixed(2)})`; X.stroke(); } }
  }
  a1_mist(c.t * 1.2 + 9, 560, 0.1, 4);
}, { push: [1.0, 1.04], focus: [640, 330], hand: 1.6, cam: c => ({ rot: 0.012 }) });

// ---------- cold_hook ----------
def('cold_hook:bet_push', c => {
  lf_desk(c.t);
  const pT = a1_at(c, 'bets', 1.0), pu = ease(clamp((c.t - pT) / 0.55));
  lf_shake(c, pT + 0.5, 8, 0.25);
  const by = lerp(480, 250, pu), bx = 640;
  [[560, 330, '#c83b32'], [712, 300, '#2b588c'], [640, 372, '#f2f2ea'], [780, 360, '#2f8f4e'], [500, 262, '#e8c448']].forEach(([cx, cy, col], i) => {
    const k = ease(clamp((cy + 40 - (by - 105)) / 140)), dir = cx < 640 ? -1 : 1;
    X.save(); X.translate(cx + dir * k * (150 + i * 20), cy - k * 70); X.rotate(k * 3 * dir);
    for (let s = 0; s < 3; s++) { circ(0, -s * 6, 30); fs(col, 2.5); }
    X.setLineDash([8, 6]); circ(0, -12, 20); X.lineWidth = 4; X.strokeStyle = col === '#f2f2ea' ? '#c83b32' : '#fff'; X.stroke(); X.setLineDash([]);
    X.restore();
  });
  ell(bx + 14, by + 118, 200, 26); fs('rgba(0,0,0,.3)', 0);
  X.save(); X.translate(bx, by);
  lf_cashCube(-190, -105, 380, 210, 0.3);
  rr(-112, -36, 224, 72, 6); fs('#f4efe2', 3);
  bigText(0, 1, '$17,300,000', 32, '#1a3622', 'center', 'Anton');
  X.restore();
  const tap = c.t < pT ? Math.abs(Math.sin(c.t * 9)) * 8 : 0, inU = ease(clamp(c.tc / 0.4));
  lf_hand(bx - 80, by + 150 + tap + (1 - inU) * 260, 0.08, 1.0, '#243a62', '#e9edf2', '#efc098');
  lf_hand(bx + 90, by + 150 + (1 - inU) * 260, -0.08, 1.0, '#243a62', '#e9edf2', '#efc098');
  lf_tag(1000, 150, 'ALL IN', a1_u(c, 'everything', 0.3, 1.25), 44, '#c83b32');
}, { push: [1.0, 1.05], focus: [640, 360], cam: c => ({ x: 0, y: lerp(25, -15, ease(c.u)) }) });

// ---------- bank_pipeline (new places: branch_ext, highway_trucks) ----------
def('bank_pipeline:branch_ext', c => {
  const g = X.createLinearGradient(0, -100, 0, 450); g.addColorStop(0, '#2a2d5a'); g.addColorStop(0.6, '#8a5a8a'); g.addColorStop(1, '#f0a070');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 660);
  for (const [x0, y, s] of [[80, 90, 1], [700, 60, 0.8], [1080, 130, 0.7]]) { const x = x0 + (c.t * 14 * s) % 240; ell(x, y, 90 * s, 16 * s); fs('rgba(250,195,190,.35)', 0); }
  X.fillStyle = '#2a2436'; for (let x = -40; x < W + 60; x += 46) { circ(x, 436 - rnd(x) * 40, 40 + rnd(x + 1) * 14); X.fill(); }
  X.fillStyle = '#3a3a44'; X.fillRect(-200, 452, W + 400, 400); line(-200, 452, W + 200, 452, 4, INK);
  for (const lx of [120, 260, 400, 900, 1040, 1180]) line(lx, 560, lx - 40, 760, 4, 'rgba(240,230,200,.4)');
  const tB = a1_at(c, 'banks', 0.45);
  // stucco branch with brick base and teal fascia
  rr(230, 262, 820, 194, 4); fs('#e8dcc4', 3.5);
  rr(230, 412, 820, 44, 2); fs('#9a4e3c', 3);
  for (let x = 236; x < 1046; x += 30) line(x, 414, x, 454, 1.5, 'rgba(60,20,14,.3)');
  rr(214, 222, 852, 46, 4); fs('#2f7d7a', 3.5);
  bigText(640, 246, 'PIEDMONT SAVINGS', 30, '#f6ecd0', 'center', 'Anton');
  [290, 420, 760, 890].forEach((wx, i) => {
    const off = c.t > tB + i * 0.3, flick = c.t > tB + i * 0.3 - 0.06 && !off;
    rr(wx, 288, 112, 108, 3); fs(off ? '#2b3448' : flick ? '#fff4d0' : '#ffd98a', 3);
    line(wx + 56, 288, wx + 56, 396, 2.5); line(wx, 342, wx + 112, 342, 2.5);
    if (!off) { glow(wx + 56, 342, 120, 'rgba(255,210,120,A)', 0.3); poly([[wx, 456], [wx + 112, 456], [wx + 150, 560], [wx - 40, 560]]); X.fillStyle = 'rgba(255,210,120,.12)'; X.fill(); }
  });
  const dOff = c.t > tB + 1.2;
  rr(588, 300, 104, 156, 3); fs(dOff ? '#26304a' : '#ffe3a0', 3); line(640, 300, 640, 456, 2.5);
  if (!dOff) glow(640, 380, 110, 'rgba(255,215,130,A)', 0.3);
  // drive-up ATM canopy
  rr(1086, 300, 160, 18, 3); fs('#2f7d7a', 3); line(1100, 318, 1100, 452, 5, '#8a8f98'); line(1232, 318, 1232, 452, 5, '#8a8f98');
  rr(1140, 360, 50, 92, 4); fs('#5c6878', 2.5); rr(1148, 370, 34, 22, 3); fs('#7ec8f0', 1.5);
  // flag on its pole
  line(150, 454, 150, 168, 5, '#cfd3da'); circ(150, 164, 6); fs('#e8c448', 2);
  for (let k = 0; k < 6; k++) { const x = 153 + k * 15, w0 = Math.sin(c.t * 5 - k * 0.8) * 5, w1 = Math.sin(c.t * 5 - (k + 1) * 0.8) * 5;
    poly([[x, 174 + w0], [x + 15, 174 + w1], [x + 15, 230 + w1], [x, 230 + w0]]); fs(k < 2 ? '#2b4c8c' : '#f4f2ee', 0);
    for (let s = 0; s < 4; s++) if (k >= 2 || s > 1) { X.fillStyle = '#c83b32'; X.fillRect(x, 174 + w0 + s * 14 + 4, 15, 6); } }
  line(1046, 454, 1046, 210, 5); rr(992, 200, 44, 14, 5); fs('#f0d080', 2); glow(1014, 214, 160, 'rgba(255,220,140,A)', 0.3);
  a1_moths(1014, 222, c.t, 4, 30);
  // a teller walks out to her car while the timer switches the lights off
  car(1000, 640, 1.05, -1, '#6f8aa8'); shadowAt(1000, 642, 200, 0.3);
  const tx = lerp(600, 870, ease(c.u));
  shadowAt(tx, 560, 60, 0.32);
  lf_teller({ x: tx, y: 560, s: 0.62, face: 1, walk: 1, t: c.t });
}, { push: [1.0, 1.04], focus: [640, 350], whipIn: 1, cam: c => ({ x: lerp(-20, 20, ease(c.u)), y: 0 }) });

def('bank_pipeline:highway_trucks', c => {
  const tc = c.tc, wrap = (o, sp) => ((o - tc * sp) % 1700 + 1700) % 1700 - 200;
  const g = X.createLinearGradient(0, -100, 0, 470); g.addColorStop(0, '#1d2850'); g.addColorStop(0.55, '#6a4f80'); g.addColorStop(1, '#f29a5c');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 680);
  circ(1000, 410, 44); fs('#ffd27a', 0); glow(1000, 410, 260, 'rgba(255,200,120,A)', 0.4);
  for (let i = 0; i < 7; i++) { ell(wrap(i * 260, 10), 480, 220, 92); fs('#3a2f52', 0); }
  for (let i = 0; i < 42; i++) { circ(wrap(i * 41, 60), 462 - rnd(i) * 22, 24 + rnd(i + 1) * 12); fs('#251f38', 0); }
  const tR = a1_at(c, 'regional', 1.6) - c.start, s2 = 640 + 260 * (tR - tc);
  a1_hwySign(s2 - 760, 'CHARLOTTE', '25 MI'); a1_hwySign(s2, 'CHARLOTTE', '12 MI');
  X.fillStyle = '#2a2c36'; X.fillRect(-200, 482, W + 400, 400);
  line(-200, 486, W + 200, 486, 7, '#9aa0aa'); line(-200, 486, W + 200, 486, 2, INK);
  for (let i = 0; i < 22; i++) { const x = wrap(i * 80, 300); line(x, 486, x, 504, 5, '#7a808a'); }
  for (let i = 0; i < 5; i++) { const x = wrap(i * 360 + 100, 300); line(x, 486, x, 220, 5, '#6a707a'); line(x, 220, x + 46, 214, 5, '#6a707a'); rr(x + 36, 208, 30, 10, 4); fs('#f0c070', 2); glow(x + 51, 220, 120, 'rgba(255,190,100,A)', 0.3); }
  for (let i = 0; i < 16; i++) { const x = wrap(i * 120, 420); line(x, 590, x + 60, 590, 5, '#e8d9a0'); }
  line(-200, 700, W + 200, 700, 4, '#d8d8d0');
  const cx = W + 200 - ((tc * 700) % 2400); car(cx, 560, 0.7, -1, '#a8463c'); glow(cx - 60, 530, 70, 'rgba(255,245,210,A)', 0.5);
  for (const [x0, s, ph] of [[330, 0.9, 0], [830, 0.96, 1.3]]) {
    const x = x0 + Math.sin(c.t * 0.7 + ph) * 12, bob = Math.sin(c.t * 9 + ph) * 1.2;
    shadowAt(x, 662, 300 * s, 0.35);
    van(x, 660 + bob, s, 1, { spin: c.t * 14, lights: 1, tail: 1, sag: 0.15, col: '#dce2ea' });
    lf_flashlight(x + 140 * s, 660 - 78 * s, 0.03, 260, 0.22);
  }
}, { push: [1.0, 1.035], focus: [600, 470], hand: 1.3 });

def('bank_pipeline:bay_doors', c => {
  room(560, '#222b3d', '#343c4c');
  for (let i = -4; i < 16; i++) line(i * 110, 560, i * 165 - 320, 720, 2, 'rgba(0,0,0,.16)');
  const ox0 = 300, ox1 = 980, oy0 = 130, oy1 = 560, roll = ease(clamp((c.tc - 0.05) / 1.0));
  lf_shake(c, c.start + 0.05, 3, 1.0);
  X.save(); X.beginPath(); X.rect(ox0, oy0, ox1 - ox0, oy1 - oy0); X.clip();
  const g = X.createLinearGradient(0, oy0, 0, 470); g.addColorStop(0, '#101a30'); g.addColorStop(1, '#5d5364'); X.fillStyle = g; X.fillRect(ox0, oy0, ox1 - ox0, 360);
  X.fillStyle = '#121b2b'; for (let x = 280; x < 1000; x += 50) { poly([[x, 472], [x + 25, 380 + rnd(x) * 50], [x + 50, 472]]); X.fill(); }
  X.fillStyle = '#252b38'; X.fillRect(ox0, 470, ox1 - ox0, 100);
  streetLamp(900, 470, c.t, undefined, 220);
  const back = ease(clamp((c.tc - 0.5) / (c.dur - 0.5))), ts = lerp(0.5, 0.84, back), ty = lerp(482, 556, back);
  lf_vanOpen(640, ty, ts, { open: false });
  for (const k of [-1, 1]) glow(640 + k * 139 * ts, ty - 60 * ts, 70, 'rgba(255,255,240,A)', 0.55);
  rr(624, ty - 262 * ts, 32, 16, 6); fs('#e89a2c', 2); if (Math.sin(c.t * 10) > 0) glow(640, ty - 256 * ts, 90, 'rgba(255,170,40,A)', 0.7);
  X.restore();
  const bottom = lerp(oy1, oy0 + 24, roll);
  X.save(); X.beginPath(); X.rect(ox0, oy0, ox1 - ox0, bottom - oy0); X.clip();
  X.fillStyle = '#4a5468'; X.fillRect(ox0, oy0, ox1 - ox0, oy1 - oy0);
  for (let y = bottom; y > oy0 - 30; y -= 22) line(ox0, y, ox1, y, 2.5, '#2d3546');
  X.restore();
  rr(ox0, bottom - 14, ox1 - ox0, 14, 3); fs('#2d3546', 2.5);
  rr(ox0 - 24, oy0 - 44, ox1 - ox0 + 48, 50, 8); fs('#2d3546', 3.5);
  for (const px of [ox0 - 36, ox1]) { rr(px, oy0, 36, oy1 - oy0, 3); fs('#3a4354', 3);
    X.save(); rr(px, oy1 - 120, 36, 120, 3); X.clip(); for (let k = -2; k < 8; k++) { X.fillStyle = k % 2 ? '#e2b83e' : '#1b1c26'; poly([[px, oy1 - 120 + k * 24], [px + 36, oy1 - 144 + k * 24], [px + 36, oy1 - 120 + k * 24], [px, oy1 - 96 + k * 24]]); X.fill(); } X.restore(); }
  stripLight(640, 22, 420, c.t, 0.6);
  lf_camRed(1150, 110, c.t, 1);
  shadowAt(190, 640, 84, 0.36);
  lf_helper({ x: 190, y: 640, s: 0.88, face: 1, pose: 'wave', t: c.t });
  lf_dust(c.t, 12);
}, { push: [1.0, 1.04], focus: [640, 380], hand: 1.3 });

// ---------- weekend_float (new places: store_till, atm_wall) ----------
def('weekend_float:store_till', c => {
  const flick = Math.sin(c.t * 23) > 0.85 ? 0.4 : 1;
  lf_dof(4, () => {
    room(470, '#e6d38a', '#9c8a6a');
    const cols = ['#d64545', '#3b82c4', '#f2c14e', '#2f8f4e', '#e07c3a', '#8c4a9c'];
    for (let r = 0; r < 4; r++) { line(-40, 160 + r * 92, 900, 160 + r * 92, 6, '#7a6a52'); for (let i = 0; i < 12; i++) { rr(-30 + i * 76, 100 + r * 92, 60, 60, 4); fs(cols[(i * 7 + r * 3) % 6], 2); } }
    rr(940, 80, 300, 230, 6); fs('#1a2a4a', 3);
    stripLight(640, 20, 520, c.t, 1);
  });
  lf_dof(1.5, () => { bigText(1090, 190, 'OPEN', 64, flick < 1 ? '#a04070' : '#ff5a8a', 'center', 'Anton'); });
  glow(1090, 190, 200, 'rgba(255,80,140,A)', 0.35 * flick);
  X.fillStyle = '#8a5a3a'; X.fillRect(-200, 470, W + 400, 400);
  rr(-200, 462, W + 400, 22, 3); fs('#c98c5a', 3);
  const tS = a1_at(c, 'stores', 0.44), cl = ease(clamp((c.t - tS) / 0.25)), o = 1 - cl;
  lf_shake(c, tS + 0.25, 9, 0.3);
  const frontY = 400 + o * 190;
  X.save(); X.beginPath(); X.rect(320, 400, 640, frontY - 400); X.clip();
  a1_tillTray(330, frontY - 200, 620, 200, { labels: ['$1', '$5', '$10', '$20', '$20'], fill: [0.4, 0.5, 0.6, 1.3, 1.2] });
  X.restore();
  rr(316, frontY, 648, 48, 8); fs('#c9c1ad', 3.5); rr(580, frontY + 18, 120, 10, 4); fs('#6a6458', 2);
  rr(330, 170, 620, 232, 18); fs('#d9d2c0', 3.5);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const pr = (Math.floor(c.t * 6) % 24 === r * 6 + i) ? 2 : 0; rr(370 + i * 46, 250 + r * 34 + pr, 36, 26, 5); fs(i === 5 ? '#c83b32' : '#f4efe2', 2); }
  rr(700, 110, 220, 72, 8); fs('#2a2e38', 3);
  bigText(810, 147, cl >= 1 ? 'SALE' : '$20.00', 34, '#7cf2a0', 'center', 'Anton'); glow(810, 147, 120, 'rgba(90,235,135,A)', 0.15);
  const rp = ease(clamp((c.t - tS - 0.2) / 0.5));
  rr(380, 140 - rp * 60, 110, 70 + rp * 60, 3); fs('#f6f1e4', 2.5); rr(360, 168, 150, 22, 6); fs('#b8b0a0', 2.5);
  if (cl >= 1 && c.t - tS < 0.75) { const d = c.t - tS - 0.25; for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(810, 110, 40 + d * 120 + k * 16, -2.6, -0.5); X.lineWidth = 4; X.strokeStyle = `rgba(255,230,140,${(0.8 - d).toFixed(2)})`; X.stroke(); } }
  const out = ease(clamp((c.t - tS - 0.4) / 0.4));
  lf_hand(lerp(1360, 830, ease(clamp(c.tc / 0.3))) + out * 400, frontY + 60 + out * 200, -1.05, 1.0, '#8c2f3a', '#f4e8ee', '#e8b992');
}, { push: [1.0, 1.04], focus: [640, 400], whipIn: -1 });

def('weekend_float:atm_wall', c => {
  X.fillStyle = '#3e2824'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let r = 0; r < 22; r++) for (let i = 0; i < 17; i++) { rr(i * 92 - (r % 2) * 46 - 80, r * 34 - 60, 86, 28, 2); X.fillStyle = (i * 7 + r * 3) % 5 ? '#5c3a32' : '#6a443a'; X.fill(); }
  X.fillStyle = '#2c3038'; X.fillRect(-200, 612, W + 400, 300); line(-200, 612, W + 200, 612, 4, INK);
  ell(640, 660, 260, 24); fs('rgba(110,190,255,.18)', 0);
  rr(600, 86, 80, 22, 6); fs('#e8d89c', 2); glow(640, 120, 280, 'rgba(255,230,160,A)', 0.3);
  a1_moths(640, 112, c.t, 5, 46);
  rr(420, 120, 440, 476, 10); fs('#1b2029', 4);
  rr(446, 146, 388, 436, 8); fs('#46505f', 3);
  rr(446, 146, 388, 52, 6); fs('#1d2e4c', 2.5); bigText(640, 173, '24 HOUR CASH', 26, '#f0cc54', 'center', 'Anton');
  const tS = a1_at(c, 'atms', 0.34), p = ease(clamp((c.t - tS) / 0.6)), tT = a1_at(c, 'beside', 2.1);
  rr(500, 216, 280, 150, 8); fs('#5eaad2', 3); glow(640, 290, 200, 'rgba(110,205,255,A)', 0.24 + 0.03 * Math.sin(c.t * 30));
  if (c.t < tS) bigText(640, 291, 'ONE MOMENT...', 28, '#102438', 'center', 'Hand');
  else if (c.t < tT + 0.3) { bigText(640, 270, 'PLEASE TAKE', 30, '#102438', 'center', 'Anton'); bigText(640, 312, 'YOUR CASH', 30, '#102438', 'center', 'Anton'); }
  else bigText(640, 291, 'THANK YOU', 34, '#102438', 'center', 'Anton');
  for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { rr(500 + i * 44, 392 + r * 26, 36, 20, 4); fs('#cfd6e2', 1.8); }
  rr(700, 400, 90, 14, 4); fs('#171c26', 2); circ(800, 430, 6); fs(Math.sin(c.t * 7) > 0 ? '#5cf088' : '#265c36', 1.5);
  rr(530, 500, 220, 24, 5); fs('#0d1016', 3);
  const taken = ease(clamp((c.t - tT) / 0.45));
  if (p > 0 && taken < 1) {
    X.save(); X.beginPath(); X.rect(400, 512, 480, 300); X.clip();
    a1_bill(640 - taken * 300, 512 + lerp(-40, 40, p) + taken * 160, 1.05, Math.sin(c.t * 8) * 0.04 * p - taken * 0.6);
    X.restore();
  }
  const hIn = ease(clamp((c.t - (tT - 0.35)) / 0.35));
  if (hIn > 0) lf_hand(lerp(200, 600, hIn) - taken * 420, lerp(820, 600, hIn) + taken * 200, 0.9, 0.95, '#4a5f3a', '#e4e0d2', '#e3b38c');
  const sw = ((c.t * 520) % 2600) - 600; glow(sw, 380, 300, 'rgba(255,245,215,A)', 0.16);
  rain(c.t, 50, 0.16);
}, { push: [1.0, 1.045], focus: [640, 380], hand: 1.2, cam: c => ({ x: lerp(15, -15, ease(c.u)), y: 0 }) });

// ---------- ghantt_pay ----------
function a1_tapePath() {   // the adding-machine tape: up out of the machine, along the desk, off the edge, loops on the floor
  if (a1_tapePath.P) return a1_tapePath.P;
  const P = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20; P.push([lerp(300, 440, u), 150 - Math.sin(u * Math.PI) * 60 + u * 146]); }
  for (let x = 450; x <= 780; x += 15) P.push([x, 296]);
  for (let i = 1; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; P.push([780 + Math.cos(a) * 22, 318 + Math.sin(a) * 22]); }
  for (let y = 330; y <= 660; y += 15) P.push([802 + Math.sin(y * 0.03) * 4, y]);
  for (let k = 0; k < 5; k++) for (let i = 0; i <= 24; i++) { const a = Math.PI + i / 24 * Math.PI * 2; P.push([830 + k * 24 + Math.cos(a) * 32, 668 + Math.sin(a) * 22]); }
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  return (a1_tapePath.P = { P, L });
}
def('ghantt_pay:calc_tape', c => {
  X.fillStyle = '#d8cfbd'; X.fillRect(-200, -200, W + 400, 640);
  for (let x = -200; x < W + 200; x += 40) line(x, -200, x, 440, 2, 'rgba(120,100,80,.08)');
  X.fillStyle = '#3d4250'; X.fillRect(-200, 430, W + 400, 500); line(-200, 430, W + 200, 430, 4, INK);
  clock(1080, 140, 54, 11, (40 + c.t * 4) % 60);
  rr(-80, 300, 860, 26, 4); fs('#d8a876', 3);
  rr(-80, 326, 860, 104, 4); fs('#a8784c', 3);
  for (const hx of [160, 520]) { rr(hx, 360, 70, 12, 5); fs('#6a4a2c', 2); }
  const { P, L } = a1_tapePath(), len = lerp(420, L[L.length - 1], ease(clamp(c.tc / (c.dur * 0.92))));
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i < P.length && L[i] <= len; i++) X.lineTo(P[i][0], P[i][1]);
  X.strokeStyle = INK; X.lineWidth = 24; X.stroke(); X.strokeStyle = '#f6f1e4'; X.lineWidth = 19; X.stroke();
  X.setLineDash([10, 16]); X.lineDashOffset = -len; X.strokeStyle = 'rgba(50,55,65,.45)'; X.lineWidth = 4; X.stroke();
  X.restore();
  const jx = Math.sin(c.t * 60) * 1.2;
  X.save(); X.translate(jx, 0);
  rr(120, 176, 300, 126, 18); fs('#363d4c', 3.5);
  circ(250, 158, 40); fs('#f6f1e4', 3); circ(250, 158, 12); fs('#9aa3ae', 2);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const pr = (Math.floor(c.t * 9) % 10 === r * 5 + i) ? 3 : 0; rr(140 + i * 50, 238 + r * 28 + pr, 40, 20, 4); fs(i === 4 ? '#c83b32' : '#566074', 2); }
  rr(290, 192, 110, 34, 6); fs('#162b1f', 2); bigText(345, 210, '1,000+', 20, '#7cf2a0', 'center', 'Anton');
  X.restore();
  lf_tag(560, 190, '1,000+ YEARS', a1_u(c, 'years', 0.3, 0.1), 40, '#c83b32');
}, { push: [1.0, 1.05], focus: [640, 400], cam: c => ({ x: lerp(30, -30, ease(c.u)), y: lerp(20, -40, ease(c.u)) }) });

def('ghantt_pay:ghantt_bust', c => {
  // EVERYMAN line plays here: bust kept left, bottom-right clear
  lf_dof(3, () => { a1_freightWorld(c); shade(0.2); });   // 25 Nov: same depot floor (cart, pallet)
  const slT = a1_at(c, 'that', 1.3), sl = ease(clamp((c.t - slT) / 0.6));
  const bx = 500, by = 380 + sl * 24, wu = clamp((c.t - c.start - 0.15) / 1.1);
  X.save(); X.translate(bx, by + 200); X.rotate(-sl * 0.04); X.scale(1 + sl * 0.03, 1 - sl * 0.03); X.translate(-bx, -by - 200);
  lf_bust(bx, by, 2.0, LF_CAST.ghantt, { face: 1, eyes: sl > 0.5 ? 'down' : 'worry', mouth: 'frown', sweat: wu >= 1, t: c.t });
  X.restore();
  if (wu > 0 && wu < 1) {
    const rise = ease(clamp(wu / 0.25)), wipe = ease(clamp((wu - 0.25) / 0.5)), drop = ease(clamp((wu - 0.75) / 0.25));
    // the arm comes in from the right at brow height, so it never crosses his eyes
    const hx = lerp(lerp(bx + 300, bx + 80, rise), bx - 50, wipe) + drop * 260, hy = lerp(by + 240, by - 74, rise) + drop * 300;
    lf_hand(hx, hy, lerp(-0.6, -1.3, rise) + drop * 0.6, 1.0, '#243a62', '#e9edf2', '#efc098');
  }
  if (wu > 0.72 && wu < 1) { const d = (wu - 0.72) / 0.28; for (let k = 0; k < 3; k++) { const x = bx - 120 - d * (80 + k * 30), y = by - 80 - Math.sin(d * Math.PI) * 50 + k * 18;
    poly([[x, y - 9], [x + 6, y + 2], [x, y + 7], [x - 6, y + 2]]); fs('#8cd4ff', 1.5); } }
}, { push: [1.0, 1.04], focus: [520, 360], hand: 1.5 });

// ---------- late_lockup ----------
def('late_lockup:padlock_cu', c => {
  lf_dof(4, () => { X.fillStyle = '#1a2130'; X.fillRect(-200, -200, W + 400, H + 400);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) lf_cashCube(-60 + i * 200, 80 + r * 150, 180, 140, 0.1); });
  shade(0.3);
  const fl = Math.sin(c.t * 43) > 0.93 ? 0.5 : 1;
  glow(640, -40, 560, 'rgba(180,220,255,A)', 0.22 * fl);
  circ(1130, 140, 5); fs(Math.sin(c.t * 5) > -0.2 ? '#ff332b' : '#5a1616', 0);
  X.save();
  for (let i = -16; i < 34; i++) { line(i * 64, -120, i * 64 + 880, 840, 7, INK); line(i * 64, -120, i * 64 + 880, 840, 4, '#8f9bb0'); }
  for (let i = -16; i < 34; i++) { line(i * 64, -120, i * 64 - 880, 840, 7, INK); line(i * 64, -120, i * 64 - 880, 840, 4, '#a2aec2'); }
  X.restore();
  rr(520, -120, 56, 960, 4); fs('#5c6678', 3.5); rr(700, -120, 56, 960, 4); fs('#5c6678', 3.5);
  rr(596, 330, 160, 40, 6); fs('#7a8496', 3); circ(612, 350, 6); fs('#3a4252', 1.5);
  X.beginPath(); X.arc(600, 350, 26, Math.PI * 0.5, Math.PI * 1.5, true); X.lineWidth = 12; X.strokeStyle = INK; X.stroke(); X.lineWidth = 7; X.strokeStyle = '#b8c0cc'; X.stroke();
  const sT = a1_at(c, 'behind', 0.32), cu = ease(clamp((c.t - (sT - 0.15)) / 0.15)), lift = lerp(46, 0, cu), d = c.t - sT;
  lf_shake(c, sT, 10, 0.25);
  const swing = d > 0 ? 0.14 * Math.exp(-3 * d) * Math.sin(12 * d) : 0;
  X.save(); X.translate(600, 350); X.rotate(swing);
  X.lineCap = 'round';
  X.beginPath(); X.moveTo(-34, 80); X.lineTo(-34, 40 - lift * 0.3); X.arc(0, 40 - lift * 0.3, 34, Math.PI, 0); X.lineTo(34, 80 - lift);
  X.lineWidth = 20; X.strokeStyle = INK; X.stroke(); X.lineWidth = 14; X.strokeStyle = '#cfd6e0'; X.stroke();
  rr(-78, 76, 156, 130, 20); fs('#d8b44c', 3.5); rr(-66, 88, 40, 106, 12); fs('rgba(255,255,255,.18)', 0);
  circ(0, 130, 14); fs('#3a2a10', 2); rr(-4, 136, 8, 26, 2); fs('#3a2a10', 0);
  X.restore();
  if (d > 0 && d < 0.35) for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.4, r0 = 60 + d * 160; line(634 + Math.cos(a) * r0, 400 + Math.sin(a) * r0, 634 + Math.cos(a) * (r0 + 24), 400 + Math.sin(a) * (r0 + 24), 4, `rgba(255,230,140,${(1 - d / 0.35).toFixed(2)})`); }
  const away = ease(clamp((d - 0.3) / 0.45));
  lf_hand(640 + away * 140, 600 + away * 260, 0.25, 1.05, '#243a62', '#e9edf2', '#efc098');
}, { push: [1.0, 1.05], focus: [640, 440], hand: 1.8, cam: c => ({ rot: -0.015 }) });

// ---------- inside_access ----------
def('inside_access:ghantt_keys', c => {
  lf_dof(3, () => { lf_vault(c.t); shade(0.24); });
  glow(840, 220, 300, 'rgba(255,220,150,A)', 0.18);
  lf_bust(500, 400, 1.95, LF_CAST.ghantt, { face: 1, eyes: 'sly', mouth: 'smile', t: c.t });
  const lift = ease(clamp((c.tc - 0.1) / 0.6)), hx = 850, hy = lerp(780, 250, lift);
  const sw = Math.sin(c.t * 7) * 0.24 * (0.3 + 0.7 * Math.exp(-1.5 * Math.max(0, c.tc - 0.7)));
  a1_keys(hx - 4, hy + 40, 1.15, 1.35 + sw, c.t);
  lf_hand(hx, hy, -0.45, 0.95, '#243a62', '#e9edf2', '#efc098');
  if (lift > 0.9) for (let i = 0; i < 3; i++) { const r = 70 + ((c.t * 3 + i / 3) % 1) * 34, a0 = -0.2 + i * 0.5;
    X.beginPath(); X.arc(hx + 30, hy + 130, r, a0, a0 + 0.35); X.lineWidth = 4; X.strokeStyle = `rgba(255,226,140,${(0.8 - (r - 70) / 50).toFixed(2)})`; X.stroke(); }
  lf_tag(260, 110, 'NO HOMEWORK', a1_u(c, 'homework', 0.3, 1.8), 34, '#c83b32');
}, { push: [1.0, 1.05], focus: [640, 340], cam: c => ({ rot: 0.015 }) });

// ---------- napkin_plan ----------
def('napkin_plan:kitchen_wide', c => {
  a1_kitchenRoom(c.t); lf_kitchenLife(c.t);
  a1_swingLamp(640, c.t, 0.07);
  a1_moths(640, 108, c.t, 3, 30);
  // 25 Nov: same marks as michelle_glimpse (A1_K): the three lean over the napkin, Michelle stands at the table's end
  const K = A1_K;
  const sT = a1_at(c, 'supervisor', 1.05), up = ease(clamp((c.t - sT) / 0.4)), look = up > 0.5;
  const lean = (x, ang, fn) => { X.save(); X.translate(x, 540); X.rotate(ang); X.translate(-x, -540); fn(); X.restore(); };
  for (const x of [K.steve, K.kelly, K.ghantt]) shadowAt(x, 542, 80, 0.3);
  lean(K.steve, 0.08, () => lf_steve({ x: K.steve, y: 540, s: K.s, face: 1, eyes: look ? 'wide' : 'down', mouth: 'smile', t: c.t }));
  lean(K.kelly, 0.02, () => lf_kelly({ x: K.kelly, y: 540, s: K.s, face: 1, eyes: look ? 'wide' : 'down', mouth: look ? 'smile' : '', t: c.t }));
  lean(K.ghantt, -0.08 * (1 - up), () => {
    lf_ghantt({ x: K.ghantt, y: 540, s: K.s, face: -1, eyes: look ? 'sly' : 'down', mouth: look ? 'smile' : '', t: c.t });
  });
  a1_kitchenTable();
  a1_napkinFlat(K.kelly, 466, 1.0);
  if (up > 0.02) a1_keysFlat(up);   // the key ring drops onto the napkin's corner (as in key_cu / ticket_keys)
  a1_kitchenMugs(c.t);
  a1_kitchenMichelle(c, { eyes: look ? 'wide' : undefined });
}, { push: [1.0, 1.04], focus: [640, 380], hand: 1.4 });

def('napkin_plan:ticket_keys', c => {
  X.fillStyle = '#d4c9b2'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 300; i++) { circ(rnd(i) * 1400 - 60, rnd(i + 3) * 800 - 40, 1.6); fs('rgba(120,100,80,.2)', 0); }
  rr(-200, 650, W + 400, 140, 3); fs('#a69b86', 3);
  glow(640 + Math.sin(c.t * 2.4) * 70, 330, 540, 'rgba(255,214,140,A)', 0.28);
  circ(160, 130, 56); fs('#e8e2d3', 3); circ(160, 130, 43); fs('#4a2d1c', 2); rr(212, 120, 30, 22, 8); fs('#e8e2d3', 2.5);
  a1_steam(160, 120, c.t, 0.8);
  X.save(); X.translate(190, 560); X.rotate(0.1); rr(-130, -90, 260, 180, 6); fs('#f7f3e8', 2.5); for (let i = 0; i < 3; i++) line(-100, -50 + i * 36, 60, -50 + i * 36, 4, '#244070'); X.restore();
  const kT = a1_at(c, 'key', 0.32), kd = ease(clamp((c.t - (kT - 0.3)) / 0.3));
  lf_shake(c, kT, 10, 0.25);
  const kx = lerp(360, 460, kd), ky = lerp(250, 400, kd);
  ell(kx + 40 + (1 - kd) * 50, ky + 10 + (1 - kd) * 50, 110, 60); fs(`rgba(0,0,0,${(0.08 + 0.12 * kd).toFixed(2)})`, 0);
  a1_keys(kx, ky, lerp(1.7, 1.15, kd), 0.3, c.t);
  const kOut = ease(clamp((c.t - kT - 0.1) / 0.4));
  lf_hand(kx - 20 - kOut * 300, ky - 40 - kOut * 300, 2.4, 1.0, '#243a62', '#e9edf2', '#efc098');
  const fT = a1_at(c, 'flight', 1.4), fd = ease(clamp((c.t - (fT - 0.3)) / 0.3));
  lf_shake(c, fT, 10, 0.25);
  if (c.t > fT - 0.32) {
    const tx = lerp(1040, 830, fd), ty = lerp(160, 390, fd);
    ell(tx + 30 + (1 - fd) * 40, ty + 30 + (1 - fd) * 40, 170, 80); fs(`rgba(0,0,0,${(0.06 + 0.1 * fd).toFixed(2)})`, 0);
    a1_ticket(tx, ty, lerp(1.5, 1.0, fd), lerp(0.4, -0.08, fd));
    const tOut = ease(clamp((c.t - fT - 0.1) / 0.4));
    lf_hand(tx + 120 + tOut * 300, ty - 60 - tOut * 300, -2.4, 1.0, '#5a5f6b', '#d8d4c8', '#e8b992');
  }
}, { push: [1.0, 1.05], focus: [640, 380], cam: c => ({ rot: -0.01 }) });

// ---------- why_twenties ----------
def('why_twenties:till_tray', c => {
  X.fillStyle = '#7a5a3a'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let y = -200; y < H + 200; y += 46) line(-200, y, W + 200, y + 6, 2, 'rgba(0,0,0,.12)');
  glow(640, 300, 600, 'rgba(255,230,180,A)', 0.2);
  const mT = a1_at(c, 'mostly', 0.22), ex = ease(clamp((c.t - mT) / 0.35));
  lf_shake(c, mT + 0.35, 7, 0.22);
  a1_tillTray(140, 110, 1000, 470, { labels: ['$1', '$5', '$10', '$20', '$100'], fill: [0.4, 0.6, 0.6, 1.7, 0], web: true, t: c.t, extra: ex, extraSlot: 3 });
  const hOut = ease(clamp((c.t - mT - 0.35) / 0.4));
  lf_hand(740 + hOut * 120, lerp(-60, 210, ex) - hOut * 420, Math.PI - 0.15, 1.0, '#8c2f3a', '#f4e8ee', '#e8b992');
  const tw = a1_u(c, 'twenties', 0.35, 1.3);
  if (tw > 0) glow(740, 260, 200, 'rgba(120,240,140,A)', 0.25 * clamp(tw));
}, { push: [1.0, 1.05], focus: [700, 350], cam: c => ({ x: lerp(40, -60, ease(c.u)), y: 0 }) });

def('why_twenties:feather_bill', c => {
  // EVERYMAN line plays here: the bill stays left of x 900
  lf_desk(c.t);
  const landT = a1_at(c, 'money', 1.1), p = clamp((c.t - c.start + 0.15) / (landT - c.start + 0.15));
  const ph = p * Math.PI * 3, x = 520 + Math.sin(ph) * 170 * (1 - p * 0.85), y = lerp(-60, 390, p);
  ell(x + 40 * (1 - p), 410, 100 * (0.6 + 0.4 * p), 28 * (0.6 + 0.4 * p)); fs(`rgba(0,0,0,${(0.1 + 0.25 * p).toFixed(2)})`, 0);
  a1_bill(x, y, 1.35, p < 1 ? Math.cos(ph) * 0.45 * (1 - p) : -0.05, p < 1 ? 0.35 + 0.65 * Math.abs(Math.cos(ph * 0.5 + 0.3)) : 1);
  if (c.t > landT) { const d = c.t - landT; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, r = 110 + d * 140; circ(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.4, 6 * (1 - clamp(d / 0.6))); fs('rgba(255,240,210,.5)', 0); } }
}, { push: [1.0, 1.04], focus: [560, 330], cam: c => ({ x: 0, y: lerp(30, -20, ease(c.u)) }) });

def('why_twenties:car_seesaw', c => {
  lf_dayDesk(c.t);
  const cT = c.start + 0.05, land = cT + 0.32, d = c.t - land;
  const ang = d < 0 ? 0.2 : 0.2 * Math.exp(-2.4 * d) * Math.cos(7.5 * d);
  lf_shake(c, land, 8, 0.25);
  ell(640, 566, 150, 18); fs('rgba(0,0,0,.25)', 0);
  poly([[560, 562], [640, 442], [720, 562]]); fs('#8a5a34', 3.5);
  X.save(); X.translate(640, 436); X.rotate(ang);
  rr(-400, -14, 800, 28, 8); fs('#d8b06a', 3.5);
  lf_cashCube(170, -164, 220, 150, 0.25);
  tag(280, -95, '$17.3M IN TWENTIES', 1, 20);
  const fall = clamp((c.t - cT) / 0.32), carY = d < 0 ? lerp(-480, -14, fall * fall) : -14, sq = d > 0 && d < 0.2 ? 1 - 0.15 * Math.sin(d / 0.2 * Math.PI) : 1;
  X.save(); X.translate(-280, carY); X.scale(1.15, 1.15 * sq); car(0, 8, 1, 1, '#d04a3a'); X.restore();
  X.restore();
  lf_tag(640, 120, 'ABOUT THE SAME', a1_u(c, 'car', 0.3, 1.3), 36, '#2c7a44');
}, { push: [1.0, 1.04], focus: [640, 400], hand: 1.2 });

// ---------- two_blind_spots ----------
def('two_blind_spots:kitchen_night', c => {
  a1_kitchenRoom(c.t, { night: true }); lf_kitchenLife(c.t, { dim: 0.24 });   // same counter / TV / kettle / sleeping cat as the planning night
  a1_swingLamp(640, c.t, 0.06);
  a1_moths(640, 108, c.t, 4, 34);
  const nT = a1_at(c, 'nobody', 0.14), st = ease(clamp((c.t - nT) / 0.5));
  const back = (x, y, ang, fn) => { X.save(); X.translate(x, y); X.rotate(ang); X.translate(-x, -y); fn(); X.restore(); };
  rr(330, 360, 16, 160, 4); fs('#6a4a2c', 2.5); rr(864, 360, 16, 160, 4); fs('#6a4a2c', 2.5);   // chair backs
  back(420, 512, -0.12 * st - 0.04, () => lf_steve({ x: 420, y: 512, s: 0.86, face: 1, pose: 'sit', eyes: 'shut', mouth: 'smile', t: c.t }));
  shadowAt(A1_K.kelly, 542, 80, 0.3);
  lf_kelly({ x: A1_K.kelly, y: 540, s: 0.9, face: 1, pose: 'handsUp', up: st, eyes: 'shut', mouth: 'smile', t: c.t });
  back(A1_K.ghantt, 512, 0.1 + 0.04 * st, () => lf_ghantt({ x: A1_K.ghantt, y: 512, s: 0.86, face: -1, pose: 'sit', eyes: 'sly', mouth: 'smile', t: c.t }));
  a1_kitchenTable();
  a1_napkinFlat(545, 466, 0.9);
  mug(A1_K.mugs[1], 458, 0.7); a1_steam(A1_K.mugs[1], 410, c.t, 0.5);   // 25 Nov: same seats / mug spot as the planning night (A1_K)
  const qU = a1_u(c, 'checks', 0.35, 1.3);
  if (qU > 0) { const s = a1_pop(qU); X.save(); X.translate(545, 410 + Math.sin(c.t * 4) * 4); X.scale(s, s); bigText(0, 0, '?', 70, '#e0483e', 'center', 'Anton'); X.restore(); }
}, { push: [1.0, 1.04], focus: [640, 390], hand: 1.3 });
