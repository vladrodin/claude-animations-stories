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
  bigText(-136, 76, '$8.00 / HR', 44, '#18301e', 'center', 'Anton');
  rr(8, -6, 256, 134, 4); fs('#f5efe0', 2.4);
  bigText(136, 20, 'WEEKLY SHIFT', 16, '#5a4e3e', 'center', 'Hand');
  bigText(136, 76, '75–80 HRS', 40, '#8a2622', 'center', 'Anton');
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
  bigText(0, -186 - roll * 18, '÷ $8.00 / HR', 18, '#2a3442', 'center', 'Hand');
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
  const x1 = lerp(890, 710, ease(c.u)), x2 = lerp(990, 810, ease(c.u));
  const walkOn = c.u < 0.94 ? c.u * 7 : 0;
  // Sweeping police flashlight beams across the dawn mist
  lf_flashlight(x1 - 24, 515, Math.PI + 0.08 + Math.sin(c.t * 2.2) * 0.14, 420, 0.32);
  lf_flashlight(x2 - 22, 520, Math.PI - 0.12 + Math.cos(c.t * 1.9) * 0.12, 390, 0.26);
  shadowAt(x1, 582, 84, 0.36);
  lf_officer({ x: x1, y: 582, s: 0.72, face: -1, walk: walkOn, t: c.t });
  shadowAt(x2, 590, 84, 0.36);
  lf_officer({ x: x2, y: 590, s: 0.72, face: -1, walk: walkOn ? walkOn + 1.4 : 0, t: c.t + 0.5 });
  lf_tag(640, 82, 'CHARLOTTE, NORTH CAROLINA', a1_u(c, 'charlotte', 0.35, 0.2), 26);
}, {
  push: [1.0, 1.08], focus: [520, 440], hand: 1.6,
  cam: c => ({ x: lerp(-35, 25, ease(c.u)), y: 0 })
});

def('van_found:van_rear', c => {
  lf_road(c.t, { dawn: true, police: true, policeX: 1090 });
  X.save(); lf_cam(540, 445, 1.52);
  lf_vanOpen(540, 595, 1.08, { open: false });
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
  if (c.start < w17 - 0.15) {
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
  lf_vault(c.t);
  X.save(); lf_cam(365, 355, 1.52); lf_vault(c.t); X.restore();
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
  lf_vault(c.t);
  // Background cart rolling slowly
  const cx = lerp(180, 420, ease(c.u));
  a1_cart(cx, 540, 0.78, 2);
  // Ghantt ticking boxes on a clipboard beside the towering cages
  shadowAt(650, 588, 92, 0.38);
  lf_ghantt({ x: 650, y: 588, s: 0.86, face: -1, pose: 'write', eyes: 'down', t: c.t });
  // Clipboard prop in his hand
  X.save(); X.translate(596, 488); X.rotate(-0.18);
  rr(-16, -24, 32, 46, 3); fs('#8c6844', 2); rr(-12, -18, 24, 34, 2); fs('#f4efe0', 1.2);
  X.restore();
}, {
  push: [1.0, 1.06], focus: [640, 420],
  cam: c => ({ x: lerp(-25, 25, ease(c.u)), y: 0 })
});

def('freight_feeling:freight_feeling_cut1', c => {
  lf_vault(c.t);
  // Sculptural close-up on shrink-wrapped pallet of twenties with shipping barcode
  lf_cashCube(390, 265, 500, 295, 0.24);
  // Plastic shrink-wrap sheen streaks
  X.save(); X.strokeStyle = 'rgba(255,255,255,.22)'; X.lineWidth = 10;
  line(425, 290, 530, 540, 10, 'rgba(255,255,255,.16)');
  line(710, 280, 825, 535, 8, 'rgba(255,255,255,.14)');
  X.restore();
  // Shipping freight label slapped onto the wrap on "starts"
  const slap = ease(clamp(a1_u(c, 'starts', 0.28, 0.6)));
  if (slap > 0.02) {
    X.save(); X.translate(640, 415); X.rotate(-0.06); X.scale(lerp(1.5, 1, slap), lerp(1.5, 1, slap));
    rr(-105, -52, 210, 104, 4); fs('#f5efe0', 3);
    bigText(0, -24, 'VAULT FREIGHT', 20, INK, 'center', 'Anton');
    for (let bx = -76; bx <= 76; bx += 9) line(bx, 4, bx, 36, (bx % 3 === 0) ? 4 : 2, INK);
    X.restore();
  }
}, {
  push: [1.0, 1.09], focus: [640, 390]
});

def('freight_feeling:cage_cu', c => {
  lf_vault(c.t);
  X.save(); lf_cam(540, 390, 1.38);
  lf_vault(c.t);
  // Ghantt walks into center aisle and stops on "stands"
  const gx = lerp(430, 610, ease(clamp(c.tc / 2.2)));
  shadowAt(gx, 565, 86, 0.38);
  lf_ghantt({ x: gx, y: 565, s: 0.84, face: 1, walk: c.tc < 2.2 ? c.tc * 5.5 : 0, eyes: 'down', t: c.t });
  X.restore();
  lf_ots(130, 610, 1.2, '#141a26');
}, {
  push: [1.0, 1.08], focus: [580, 400], hand: 1.4
});

def('freight_feeling:ghantt_mid', c => {
  // Paper Billions shallow depth-of-field background blur behind tight bust CU!
  lf_dof(3, () => {
    lf_vault(c.t);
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
  lf_vault(c.t);
  shadowAt(490, 610, 108, 0.38);
  lf_ghantt({ x: 490, y: 610, s: 1.02, face: 1, eyes: 'worry', mouth: 'frown', sweat: true, t: c.t });
  // Towering wall of cash right beside him
  lf_cashCube(735, 360, 210, 185, 0.26);
  lf_cashCube(755, 185, 185, 170, 0.24);
  lf_cashCube(955, 320, 200, 225, 0.24);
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
  lf_vault(c.t);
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
  glow(640, 180, 320, 'rgba(255,190,90,A)', 0.22);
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
  const arrU = ease(clamp(a1_u(c, 'drive', 0.65, 0.55)));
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
  // Guard rotation clipboard crossed out on "none"
  const xU = a1_u(c, 'none', 0.45, 0.55);
  if (xU > -0.2) {
    X.save(); X.translate(1030, 390); X.rotate(0.06);
    rr(-96, -125, 192, 250, 8); fs('#f4efe2', 3);
    bigText(0, -90, 'HOMEWORK', 20, '#333', 'center', 'Hand');
    for (let i = 0; i < 4; i++) line(-68, -46 + i * 38, 68, -46 + i * 38, 3, 'rgba(0,0,0,.25)');
    lf_cross(0, 12, xU, 3.2, '#c83b32');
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
  // Small depot camera layout blueprint lighting up red cones on "camera"
  const camU = ease(clamp(a1_u(c, 'camera', 0.45, 0.45)));
  if (camU > 0.02) {
    X.save(); X.translate(935, 390); X.scale(camU, camU);
    rr(-165, -135, 330, 270, 8); fs('#1a3352', 3.5);
    rr(-145, -115, 290, 230, 4); fs(null, 2);
    bigText(0, -92, 'CAMERA LAYOUT', 20, '#a8d4f4', 'center', 'Hand');
    // Camera cones
    lf_flashlight(-120, -50, 0.45, 180, 0.35);
    lf_flashlight(120, 65, Math.PI + 0.35, 180, 0.35);
    circ(-120, -50, 7); fs('#ff3b30', 1.5);
    circ(120, 65, 7); fs('#ff3b30', 1.5);
    X.restore();
  }
}, {
  push: [1.0, 1.07], focus: [620, 385]
});

def('inside_access:cal_cu', c => {
  lf_desk(c.t);
  lf_cal(435, 388, 'SHIFT ROSTER', 'SAT', 1.52);
  // Right side: three coworkers walking out the depot exit door on "leaves"
  const leaveU = ease(clamp(a1_u(c, 'leaves', 0.85, 0.55)));
  rr(760, 195, 340, 365, 10); fs('#202a3c', 3.5);
  rr(960, 255, 105, 230, 4); fs('#141a26', 3);
  bigText(1012, 235, 'EXIT', 18, '#ef5444', 'center', 'Anton');
  for (let i = 0; i < 3; i++) {
    const cx = lerp(810 + i * 48, 1025 + i * 25, leaveU);
    if (cx > 1065) continue;
    lf_helper({ x: cx, y: 490, s: 0.58, face: 1, walk: leaveU > 0 ? c.t * 9 + i : 0, t: c.t + i });
  }
  // Ghantt stays behind alone
  lf_ghantt({ x: 800, y: 505, s: 0.62, face: 1, eyes: 'sly', t: c.t });
  lf_tag(640, 100, 'ALONE ON SATURDAY SHIFT', lf_cu(c, 0.15, 0), 34, '#c83b32');
}, {
  push: [1.0, 1.08], focus: [600, 385]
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
  a1_kitchenBack(c.t);
  const mx = lerp(470, 635, ease(c.u));
  shadowAt(mx, 550, 86, 0.3);
  lf_michelle({
    x: mx, y: 550, s: 0.92, face: 1, walk: c.u * 6, pose: 'carry', mouth: 'smile',
    hold: (x, y) => { mug(x, y, 0.8); a1_steam(x, y - 52, c.t, 0.65); }, t: c.t
  });
  a1_kitchenTable();
}, {
  push: [1.0, 1.06], focus: [580, 430],
  cam: c => ({ x: lerp(25, -20, ease(c.u)), y: 0 })
});

def('michelle_glimpse:michelle_cu', c => {
  // Paper Billions shallow depth-of-field background blur behind Michelle's tight bust CU!
  lf_dof(3, () => {
    lf_kitchen(c.t);
    shade(0.18);
  });
  lf_bust(640, 378, 2.06, LF_CAST.michelle, { face: 1, mouth: 'smile', t: c.t });
  lf_tag(640, 100, "MICHELLE CHAMBERS · STEVE'S WIFE", a1_u(c, 'michelle', 0.3, 0.05), 32);
}, {
  push: [1.0, 1.08], focus: [640, 345]
});

def('michelle_glimpse:michelle_glimpse_cut4', c => {
  lf_kitchen(c.t);
  const spotU = ease(clamp(a1_u(c, 'face', 0.45, 0.08)));
  shade(0.18 + 0.28 * spotU);
  glow(640, 345, 340, 'rgba(255,220,165,A)', 0.24 * spotU);
  lf_bust(640, 385, 2.15, LF_CAST.michelle, { face: -1, eyes: 'sly', mouth: 'smile', t: c.t });
  lf_tag(640, 102, 'KEEP HER FACE HANDY', lf_cu(c, 0.15, 0), 36, '#c83b32');
}, {
  push: [1.0, 1.12], focus: [640, 345], hand: 1.5
});

def('michelle_glimpse:mug_cu', c => {
  a1_kitchenBack(c.t);
  // Characters behind the foreground kitchen table pulling up chairs on "pull"
  const pullU = ease(clamp(a1_u(c, 'pull', 0.65, 0.45)));
  lf_steve({ x: lerp(310, 395, pullU), y: 515, s: 0.8, face: 1, pose: 'sit', mouth: 'smile', t: c.t });
  lf_ghantt({ x: lerp(970, 885, pullU), y: 515, s: 0.8, face: -1, pose: 'sit', t: c.t });
  lf_kelly({ x: 640, y: 520, s: 0.78, face: 1, t: c.t });
  // Solid foreground tabletop & apron occluding lower bodies cleanly
  rr(185, 502, 910, 230, 4); fs('#8c8270', 3);
  rr(160, 468, 960, 36, 8); fs('#d4c9b2', 3.5);
  // Properly scaled coffee mugs (~0.61x) placed BETWEEN characters, never blocking any face
  mug(535, 472, 1.0); a1_steam(535, 410, c.t, 0.65);
  const setU = ease(clamp(a1_u(c, 'coffee', 0.45, 0.1)));
  mug(745, lerp(380, 472, setU), 1.0);
  if (setU > 0.7) a1_steam(745, 410, c.t + 0.8, 0.65);
  // Michelle's hand setting the second steaming mug down
  const exit = ease(clamp((c.tc - 0.95) / 0.45));
  lf_hand(lerp(805, 1340, exit), lerp(lerp(355, 440, setU), 500, exit), -1.35, 0.82, '#8c4a64', '#f4e8ee', '#f2c8a4');
}, {
  push: [1.0, 1.07], focus: [640, 440]
});

def('michelle_glimpse:kitchen_wide', c => {
  a1_kitchenBack(c.t);
  lf_steve({ x: 415, y: 555, s: 0.86, face: 1, pose: 'point', mouth: 'smile', t: c.t });
  lf_ghantt({ x: 855, y: 515, s: 0.86, face: -1, pose: 'sit', t: c.t });
  lf_kelly({ x: 640, y: 540, s: 0.82, face: 1, mouth: 'smile', t: c.t });
  // Kitchen table in front of seated/standing characters, then steaming mugs on top
  a1_kitchenTable();
  mug(550, 456, 0.76); a1_steam(550, 408, c.t, 0.55);
  mug(725, 456, 0.76); a1_steam(725, 408, c.t + 1.1, 0.55);
  lf_ots(1120, 620, 1.15, '#1b1716');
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
  a1_kitchenBack(c.t);
  // OTS behind Ghantt looking across steaming mugs at Steve selling the "effortless" route
  shadowAt(470, 565, 96, 0.34);
  lf_steve({ x: 470, y: 565, s: 1.02, face: 1, pose: 'point', mouth: 'smile', eyes: 'sly', t: c.t });
  a1_kitchenTable();
  mug(595, 456, 0.85); a1_steam(595, 402, c.t, 0.65);
  mug(725, 456, 0.85); a1_steam(725, 402, c.t + 0.9, 0.65);
  lf_ots(995, 560, 1.45, '#171c28');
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
  a1_kitchenBack(c.t);
  // Reverse OTS behind Steve onto Ghantt leaning forward eagerly behind the table
  shadowAt(790, 575, 108, 0.34);
  lf_ghantt({ x: 790, y: 575, s: 1.06, face: -1, eyes: 'wide', mouth: 'smile', t: c.t });
  a1_kitchenTable();
  // Steve's hand slides a turquoise beach postcard across the laminate table on "warm"
  const cardU = ease(clamp(a1_u(c, 'warm', 0.45, 0.6)));
  X.save(); X.translate(lerp(420, 625, cardU), 446); X.rotate(-0.08);
  rr(-62, -40, 124, 80, 5); fs('#44b8cc', 2.5);
  X.fillStyle = '#e8d498'; X.fillRect(-60, 12, 120, 26);
  bigText(0, -10, 'MEXICO', 18, '#fff', 'center', 'Anton');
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
  lf_tag(640, 96, '5× AS MUCH PAPER FOR THE SAME SUM', lf_cu(c, 0.15, 0), 32, '#c83b32');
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
