// LOOMIS FARGO — lf2_heist.js: Act II · One Ton of Twenties (shots 18–31, 63 cuts)
// Brink's-Mat craft standard: active camera dynamics, true framing variety, physical props, word-synced choreography.
// All local helpers prefixed with a2_. Zero speech bubbles on named real people.

// ---------- ACT 2 LOCAL HELPERS (prefix a2_) ----------
function a2_at(c, word, fb = 0.12) {
  const wt = c.w(word, c.start);
  if (wt < 1e8 && wt <= c.start + c.dur + 0.08) return wt;
  return c.start + fb;
}
function a2_u(c, word, d = 0.35, fb = 0.12) {
  return (c.t - a2_at(c, word, fb)) / d;
}

// Crisp single $20 banknote (for scale drop, trunk bursts, and cab floor)
function a2_bill(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-36, -17, 72, 34, 3); fs('#4da85f', 2.2);
  rr(-30, -12, 60, 24, 2); fs('#72c880', 1.4);
  ell(0, 0, 10, 11); fs('#3a7a46', 1.4);
  bigText(-21, -5, '20', 9, '#1c4424', 'center', 'Anton');
  bigText(21, 6, '20', 9, '#1c4424', 'center', 'Anton');
  X.restore();
}

// Wheeled steel hand truck stacked with cash cubes
function a2_handTruck(x, y, s = 1, cubes = 3, tilt = 0.22) {
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 4, 96, 0.35);
  X.save(); X.translate(10, -20); X.rotate(-tilt);
  // Steel frame & handle
  line(-8, 0, -8, -155, 7, '#4e5868');
  line(-8, -155, -28, -162, 7, '#2d3340');
  line(-8, 0, 62, 0, 7, '#4e5868');
  for (let i = 0; i < cubes; i++) {
    lf_cashCube(0, -44 - i * 42, 62, 40, i === cubes - 1 ? 0.16 : 0);
  }
  X.restore();
  wheel(4, -18, 18, x * 0.06);
  X.restore();
}

// Worm's-eye rear tire + multi-leaf suspension spring assembly (sag 0..1)
function a2_leafSpringTire(x, y, s = 1, sag = 0, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  const drop = clamp(sag) * 46;
  const squash = clamp(sag) * 14;
  // Concrete floor shadow
  shadowAt(0, 108, 360 + squash * 4, 0.5);
  // Axle & leaf springs behind tire
  const arch = lerp(-34, 10, clamp(sag));
  for (let i = 0; i < 4; i++) {
    X.save(); X.strokeStyle = i % 2 ? '#5d6676' : '#3d4452'; X.lineWidth = 8 - i;
    X.beginPath();
    X.moveTo(-220, -18 + drop + i * 7);
    X.quadraticCurveTo(0, arch + drop + i * 7, 220, -18 + drop + i * 7);
    X.stroke(); X.restore();
  }
  // U-bolt center bracket
  rr(-24, -14 + drop, 48, 42, 5); fs('#2d3340', 3);
  // Heavy rubber tire bulging wide on bottom as load increases
  X.save(); X.translate(0, 14 + squash * 0.5);
  ell(0, 0, 114 + squash * 0.8, 104 - squash * 0.7); fs('#1a1d24', 4);
  ell(0, 0, 62 + squash * 0.25, 58 - squash * 0.25); fs('#7f8794', 3);
  circ(0, 0, 24); fs('#454c5a', 2.5);
  for (let k = 0; k < 5; k++) {
    const a = k * Math.PI * 0.4;
    circ(Math.cos(a) * 38, Math.sin(a) * 38, 5); fs('#252a34', 0);
  }
  X.restore();
  // White Ford Econoline fender / wheel arch descending over tire
  X.save(); X.translate(0, drop);
  X.beginPath();
  X.moveTo(-340, -195); X.lineTo(340, -195); X.lineTo(340, -18); X.lineTo(154, -18);
  X.arc(0, -12, 154, 0, Math.PI, true);
  X.lineTo(-340, -18); X.closePath();
  fs('#dde3ec', 4);
  // Lower fender trim shadow
  line(-336, -54, -158, -54, 3, 'rgba(0,0,0,.22)');
  line(158, -54, 336, -54, 3, 'rgba(0,0,0,.22)');
  // Red rear side marker reflector
  rr(200, -120, 56, 22, 4); fs('#d43c34', 2.5);
  X.restore();
  // Groaning stress arcs when heavily loaded
  if (sag > 0.45) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 28);
    for (const side of [-1, 1]) {
      X.save(); X.strokeStyle = `rgba(255,105,75,${(0.35 + 0.5 * pulse).toFixed(2)})`; X.lineWidth = 4;
      X.beginPath(); X.arc(side * 155, -24 + drop, 24 + pulse * 10, side > 0 ? -0.6 : Math.PI - 0.6, side > 0 ? 0.6 : Math.PI + 0.6); X.stroke();
      X.restore();
    }
  }
  X.restore();
}

// Stainless-steel digital bench gram scale
function a2_digitalScale(x, y, s = 1, readout = '0.0 g', panDip = 0, lit = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 128, 420, 0.42);
  // Scale body
  poly([[-195, 118], [-172, -32], [172, -32], [195, 118]]); fs('#d2d8e2', 4);
  rr(-198, 96, 396, 30, 10); fs('#9aa2b0', 3.5);
  // Backlit LCD window
  rr(-142, 4, 284, 76, 8); fs('#14241c', 3.5);
  if (lit > 0) glow(0, 42, 150, 'rgba(90,245,140,A)', 0.22 * lit);
  bigText(0, 45, readout, 44, '#6cf296', 'center', 'Anton');
  // Tare / Zero buttons
  circ(-162, 44, 11); fs('#3e4656', 2);
  circ(162, 44, 11); fs('#c83b32', 2);
  // Weighing pan stem & stainless tray
  const py = -32 + panDip;
  rr(-24, py - 24, 48, 28, 3); fs('#6c7484', 2.5);
  rr(-158, py - 38, 316, 18, 8); fs('#eef2f8', 3.5);
  line(-144, py - 32, 144, py - 32, 3, 'rgba(255,255,255,.65)');
  X.restore();
}

// Retractable yellow steel tape measure
function a2_tapeMeasure(x, y, extend = 180, s = 1) {
  X.save(); X.translate(x, y); X.scale(s, s);
  // Yellow steel ribbon
  if (extend > 6) {
    rr(24, -14, extend, 28, 2); fs('#f2c842', 2.5);
    for (let px = 38; px < 24 + extend - 8; px += 16) {
      const tall = ((px - 38) / 16) % 2 === 0;
      line(px, -14, px, tall ? -1 : -6, 2, INK);
    }
    // Metal hook end
    rr(24 + extend - 4, -16, 10, 38, 2); fs('#aeb6c2', 2);
  }
  // Tape housing
  rr(-54, -46, 88, 88, 20); fs('#e6b830', 3.5);
  rr(-36, -28, 52, 52, 12); fs('#252a36', 2.5);
  circ(-10, -2, 14); fs('#c83b32', 2);
  X.restore();
}

// Steel vault alarm keypad & indicator LED
function a2_vaultLock(x, y, s = 1, green = true, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-118, -142, 236, 284, 14); fs('#2b3446', 4);
  rr(-96, -120, 192, 62, 6); fs('#141a26', 3);
  const col = green ? '#4ee680' : '#ff3a2f';
  circ(-56, -89, 14); fs(col, 2.5);
  glow(-56, -89, 54, green ? 'rgba(78,230,128,A)' : 'rgba(255,58,47,A)', 0.45 + 0.1 * Math.sin(t * 5));
  bigText(24, -89, green ? 'ACCESS OK' : 'ALARM', 20, col, 'center', 'Anton');
  for (let r = 0; r < 3; r++) {
    for (let k = 0; k < 3; k++) {
      rr(-76 + k * 56, -34 + r * 48, 40, 34, 5); fs('#cfd6e2', 2.2);
      bigText(-56 + k * 56, -17 + r * 48, String(r * 3 + k + 1), 17, INK, 'center', 'Anton');
    }
  }
  // Brass key cylinder below
  circ(0, 118, 16); fs('#d8b048', 2.5);
  rr(-3, 110, 6, 16, 2); fs(INK, 0);
  X.restore();
}

// Clunky 1997 VHS recorder deck with physical PLAY button & digital timecode
function a2_vcrDeck(x, y, s = 1, o = {}) {
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-270, -108, 540, 216, 12); fs('#2a303e', 4);
  rr(-252, -90, 504, 180, 6); fs('#1d222e', 2.5);
  // Cassette slot left
  rr(-230, -68, 256, 56, 6); fs('#10131a', 3);
  bigText(-102, -40, 'VHS · HQ', 16, '#6e7a90', 'center', 'Anton');
  if (o.tapeSlide != null) {
    X.save();
    X.beginPath(); X.rect(-234, -82, 264, 240); X.clip();
    lf_vhs(-102, lerp(-42, 74, clamp(o.tapeSlide)), 1.05, o.tapeLabel || 'CAM 02');
    X.restore();
  }
  // Digital green timecode display right
  rr(50, -68, 184, 56, 6); fs('#0e1c16', 3);
  bigText(142, -40, o.code || '00:00:00', 28, '#6cf296', 'center', 'Anton');
  // Transport buttons row
  const btns = [['◀◀', '#3a4254'], ['▶ PLAY', o.playOn ? '#4ee680' : '#2d7a46'], ['■', '#3a4254'], ['⏏', '#485266']];
  btns.forEach(([lbl, col], i) => {
    const bx = -210 + i * 116;
    const dep = (i === 1 && o.playDown) ? 5 : 0;
    rr(bx, 18 + dep, 98, 54 - dep * 0.5, 6); fs(col, 2.8);
    bigText(bx + 49, 45 + dep * 0.6, lbl, i === 1 ? 20 : 22, '#fff', 'center', 'Anton');
  });
  if (o.playOn) glow(-45, 45, 86, 'rgba(80,245,130,A)', 0.35);
  X.restore();
}

// 1997 boxy CRT security monitor with green scanline CCTV feed
function a2_crtMonitor(x, y, w, h, t, drawFeed, timecode = '00:42:18') {
  X.save(); X.translate(x, y);
  // Bezel body
  rr(-w / 2 - 26, -h / 2 - 26, w + 52, h + 74, 18); fs('#2b313e', 4);
  rr(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20, 12); fs('#141920', 3);
  // Clipped phosphor screen
  X.save();
  rr(-w / 2, -h / 2, w, h, 8); X.clip();
  X.fillStyle = '#0f261c'; X.fillRect(-w / 2, -h / 2, w, h);
  if (drawFeed) drawFeed();
  // Green phosphor tint & horizontal scanlines
  X.fillStyle = 'rgba(40,180,95,.14)'; X.fillRect(-w / 2, -h / 2, w, h);
  X.fillStyle = 'rgba(0,0,0,.22)';
  for (let sy = -h / 2; sy < h / 2; sy += 7) X.fillRect(-w / 2, sy, w, 2.5);
  // Rolling static bar
  const barY = -h / 2 + ((t * 95) % (h + 40)) - 20;
  X.fillStyle = 'rgba(150,255,190,.09)'; X.fillRect(-w / 2, barY, w, 18);
  // OSD overlay
  bigText(-w / 2 + 18, -h / 2 + 24, '▶ PLAY  CAM 02', 20, '#8cf8aa', 'left', 'Anton');
  bigText(w / 2 - 18, h / 2 - 22, timecode, 20, '#8cf8aa', 'right', 'Anton');
  X.restore();
  // Power LED & knobs below screen
  circ(w / 2 - 22, h / 2 + 26, 6); fs('#4ee680', 1.5);
  for (let i = 0; i < 3; i++) { circ(-w / 2 + 28 + i * 32, h / 2 + 26, 9); fs('#454d5e', 2); }
  X.restore();
}

// Fluttering moths around night lamps
function a2_moth(cx, cy, t, r = 64, n = 4) {
  for (let i = 0; i < n; i++) {
    const a = t * (2.6 + i * 0.6) + i * 1.9;
    const mx = cx + Math.cos(a) * (r + Math.sin(t * 4 + i) * 14);
    const my = cy + Math.sin(a * 1.4) * (r * 0.55);
    const fl = Math.sin(t * 26 + i * 3) * 4;
    X.save(); X.translate(mx, my);
    ell(-4, -fl * 0.3, 5, 3, -0.4); fs('#f4e8c4', 1);
    ell(4, -fl * 0.3, 5, 3, 0.4); fs('#f4e8c4', 1);
    X.restore();
  }
}

// Heavy brass vault keyring with toothed keys
function a2_keyRing(x, y, s = 1, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  circ(-44, 0, 34); fs(null, 8); X.strokeStyle = '#e8c448'; X.stroke();
  circ(-44, 0, 34); fs(null, 2.5);
  const angles = [-0.42, -0.08, 0.28, 0.62];
  angles.forEach((a, i) => {
    X.save(); X.translate(-16, 0); X.rotate(a);
    rr(0, -8, 108 - i * 6, 16, 4); fs(i % 2 ? '#e8c448' : '#cfa23a', 2.5);
    rr(68 - i * 4, 8, 10, 12, 2); fs('#cfa23a', 2);
    rr(84 - i * 4, 8, 10, 9, 2); fs('#cfa23a', 2);
    X.restore();
  });
  glint(34, -14, 0.75, t);
  X.restore();
}

// Holstered Loomis service pistol on steel floor
function a2_pistol(x, y, s = 1, rot = 0, t = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  // Leather holster cradle
  poly([[-52, -32], [68, -28], [52, 42], [-22, 46]]); fs('#5e3d26', 3.5);
  rr(-16, -24, 34, 62, 6); fs('#4a2f1c', 2.5);
  circ(2, 6, 6); fs('#e8c448', 1.8);
  // Steel slide & barrel sticking out
  rr(-96, -34, 152, 34, 7); fs('#363d4c', 3.5);
  rr(-88, -28, 92, 12, 3); fs('#525b6e', 0);
  // Grip & trigger guard
  poly([[-86, -2], [-42, -2], [-56, 78], [-102, 72]]); fs('#232732', 3.5);
  rr(-44, 0, 36, 26, 10); fs(null, 4);
  glint(-62, -22, 0.7, t);
  X.restore();
}

// Night intersection hanging traffic signal
function a2_trafficLight(x, y, s = 1, active = 'green', t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  line(-360, -70, 360, -70, 3, '#1a2030');
  rr(-24, -68, 48, 134, 8); fs('#242934', 3);
  const cols = [['red', -40, '#e83830', 'rgba(255,56,48,A)'], ['amber', 0, '#f0b83a', 'rgba(240,184,58,A)'], ['green', 40, '#4ee680', 'rgba(78,230,128,A)']];
  cols.forEach(([k, cy, hex, rgba]) => {
    const on = k === active;
    circ(0, cy, 14); fs(on ? hex : '#182028', 2);
    if (on) glow(0, cy, 88, rgba, 0.45 + 0.06 * Math.sin(t * 5));
  });
  X.restore();
}

// =========================================================================
// --- 18. sat_shift (5 cuts) ---
// =========================================================================
def('sat_shift:vault_wide', c => {
  lf_vault(c.t);
  lf_dust(c.t, 12);
  // Two coworkers heading out right exit door, leaving Ghantt alone in centre
  const ex = lerp(780, 1180, ease(c.u));
  shadowAt(ex, 575, 76);
  lf_helper({ x: ex, y: 575, s: 0.78, face: 1, walk: c.u * 8, col: '#3a4a62', t: c.t });
  shadowAt(540, 588, 92);
  lf_ghantt({ x: 540, y: 588, s: 0.88, face: 1, eyes: 'sly', t: c.t });
  // Brass keyring glint at Ghantt's belt
  glint(556, 514, 0.55, c.t);
  lf_tag(640, 96, 'SATURDAY · OCTOBER 4, 1997', clamp(c.tc / 0.15), 32);
}, { push: [1.0, 1.08], focus: [560, 440], hand: 1.2 });

def('sat_shift:clock_cu', c => {
  lf_vault(c.t);
  // Large depot wall clock on left ticking through evening shift change
  shadowAt(380, 320, 290, 0.25);
  clock(380, 320, 138, 6, 30 + ease(c.u) * 32);
  // Calendar badge popping on 'october'
  const calU = ease(a2_u(c, 'october', 0.35, 0.05));
  if (calU > 0) {
    X.save(); X.translate(640, 225); X.scale(calU, calU);
    lf_cal(0, 0, 'OCT', 4, 0.82);
    X.restore();
  }
  // Background staff walking off right on 'staff'/'heads'/'home'
  const leaveU = clamp(a2_u(c, 'staff', 1.5, 2.2));
  const sx = lerp(740, 1340, ease(leaveU));
  if (sx < 1320) {
    shadowAt(sx, 588, 84);
    lf_helper({ x: sx, y: 588, s: 0.84, face: 1, walk: leaveU > 0 ? leaveU * 10 : 0, pose: leaveU < 0.25 ? 'wave' : 'stand', t: c.t });
  }
  // Ghantt remains standing still on 'leaving'/'ghantt'
  shadowAt(880, 608, 98);
  lf_ghantt({ x: 880, y: 608, s: 0.94, face: -1, eyes: leaveU > 0.6 ? 'sly' : 'dot', t: c.t });
}, { cam: c => ({ x: lerp(35, -35, ease(c.u)), y: 0, z: lerp(1.0, 1.07, ease(c.u)), rot: 0 }), hand: 1.4 });

def('sat_shift:sat_shift_cut1', c => {
  lf_vault(c.t);
  // Close-up of wire cage gate & gleaming glass pane (intact!)
  rr(180, 140, 440, 480, 8); fs('#192233', 4);
  for (let gx = 216; gx < 610; gx += 36) line(gx, 140, gx, 620, 3, 'rgba(175,190,215,.35)');
  for (let gy = 180; gy < 620; gy += 44) line(180, gy, 620, gy, 3, 'rgba(175,190,215,.35)');
  // Padlock & brass keyhole
  rr(564, 340, 66, 78, 10); fs('#cfa34c', 3.5);
  circ(597, 378, 9); fs(INK, 0);
  // Reaching hand slides brass key smoothly into lock on 'alone'/'inside'
  const ku = ease(a2_u(c, 'alone', 0.85, 0.1));
  const turn = ease(a2_u(c, 'suttle', 0.55, 1.1));
  X.save(); X.translate(lerp(820, 646, ku), lerp(480, 384, ku)); X.rotate(-Math.PI / 2 + turn * 0.45);
  rr(-62, -6, 62, 12, 3); fs('#e8c448', 2.2);
  X.restore();
  lf_hand(lerp(840, 678, ku), lerp(500, 396, ku), -Math.PI * 0.42 + turn * 0.35, 1.05, '#243a62', '#d5e0ee', '#efc098');
  // Intact glass security window right side + green checkmark on 'glass'/'shatters'
  rr(760, 175, 340, 260, 8); fs('rgba(165,215,245,.22)', 4);
  line(800, 215, 890, 310, 5, 'rgba(255,255,255,.32)');
  line(835, 205, 895, 270, 3, 'rgba(255,255,255,.22)');
  lf_tick(930, 305, a2_u(c, 'glass', 0.35, 2.8), 2.4, '#4ee680');
  lf_tag(640, 96, 'NO GLASS SHATTERS', a2_u(c, 'glass', 0.3, 2.8), 34, '#2c7a44');
}, { push: [1.0, 1.08], focus: [640, 370], hand: 1.6 });

def('sat_shift:cage_cu', c => {
  lf_vault(c.t);
  // Steel shutter rising on 'backs'/'unmarked' with amber reversing glow
  const bayU = ease(a2_u(c, 'backs', 1.2, 2.0));
  if (bayU > 0) {
    rr(880, 130, 340, 340, 6); fs('#0d121d', 3);
    glow(1050, 410, 190, 'rgba(255,195,95,A)', 0.45 * bayU);
    rr(880, 130, 340, lerp(340, 90, bayU), 6); fs('#2d3546', 3.5);
  }
  // Tight security alarm keypad panel center-left
  a2_vaultLock(480, 375, 1.28, true, c.t);
  // Ghantt's hand tapping code calmly on 'alarm'/'screams'
  const tapU = clamp(a2_u(c, 'alarm', 0.9, 0.15));
  const hx = lerp(220, 468, ease(tapU)) + Math.sin(c.t * 16) * (tapU > 0.3 && tapU < 0.9 ? 14 : 0);
  const hy = lerp(650, 420, ease(tapU));
  lf_hand(hx, hy, -0.35, 1.05, '#243a62', '#d5e0ee', '#efc098');
}, { push: [1.0, 1.09], focus: [520, 360], hand: 1.5 });

def('sat_shift:bay_cu', c => {
  lf_vault(c.t);
  lf_shake(c, a2_at(c, 'bay', 2.1), 10, 0.28);
  // Low worm's-eye angle: white Ford Econoline backing smoothly in from right
  const roll = ease(clamp(c.u * 1.12));
  const vx = lerp(1240, 820, roll);
  // Red taillight reflection pool on concrete floor
  ell(vx - 110, 635, 190, 26); X.fillStyle = 'rgba(255,48,40,.22)'; X.fill();
  // Exhaust wisps curling out near rear bumper
  for (let i = 0; i < 4; i++) {
    const eu = (c.t * 1.6 + i * 0.25) % 1;
    circ(vx - 150 - eu * 90, 580 - eu * 36, 10 + eu * 20);
    fs(`rgba(195,205,220,${(0.28 * (1 - eu)).toFixed(2)})`, 0);
  }
  lf_vanOpen(vx, 610, 1.12, { open: roll > 0.78, cash: 0 });
  // Bright glowing red brake lights
  glow(vx - 155, 540, 75, 'rgba(255,48,42,A)', 0.75);
  glow(vx + 145, 540, 75, 'rgba(255,48,42,A)', 0.6);
  // Ghantt waving the truck back from screen left
  shadowAt(370, 612, 104);
  lf_ghantt({ x: 370, y: 612, s: 0.96, face: 1, pose: roll < 0.8 ? 'wave' : 'stand', t: c.t });
}, { whipIn: -1, cam: c => ({ x: lerp(-20, 12, ease(c.u)), y: 12, z: lerp(1.0, 1.08, ease(c.u)), rot: -0.014 }), hand: 1.8 });

// =========================================================================
// --- 19. hauling_cubes (4 cuts) ---
// =========================================================================
def('hauling_cubes:clock_fast', c => {
  lf_vault(c.t);
  // Spinning wall clock sweeping a full hour overhead
  const spinM = 60 * ease(a2_u(c, 'roughly', 2.8, 0.2));
  clock(210, 155, 86, 7 + Math.floor(spinM / 60), spinM % 60);
  // Open Ford bay filling progressively as Ghantt hauls
  const fill = clamp(0.18 + 0.65 * ease(c.u));
  lf_vanOpen(900, 600, 1.0, { open: true, cash: fill, sag: fill * 10 });
  // Animated hauling cycle: Ghantt trudges left -> right carrying heavy cubes
  const trip = (c.tc * 0.72) % 1;
  const gx = lerp(340, 665, trip);
  shadowAt(gx, 602, 96);
  lf_ghantt({
    x: gx, y: 602, s: 0.9, face: 1, walk: 1, pose: 'carry', sweat: 1,
    eyes: trip > 0.6 ? 'worry' : 'dot',
    hold: (hx, hy) => lf_cashCube(hx - 24, hy - 34, 68, 54, 0.22),
    t: c.t
  });
  // Flying sweat drops & boot dust
  for (let i = 0; i < 3; i++) {
    const du = (c.t * 3 + i * 0.33) % 1;
    circ(gx - 34 - du * 36, 445 - du * 24 + du * du * 42, 4 * (1 - du));
    fs('rgba(155,215,255,.8)', 0);
  }
}, { push: [1.0, 1.07], focus: [640, 440], hand: 2.2 });

def('hauling_cubes:hauling_cubes_cut1', c => {
  // Dramatic POV inside the dark steel cargo bay looking out as a massive cube slams in!
  X.fillStyle = '#141a28'; X.fillRect(-100, -100, W + 200, H + 200);
  // Ribbed interior van walls
  for (let sx = 120; sx < 1180; sx += 180) line(sx, 0, sx, H, 6, '#1f283b');
  lf_shake(c, a2_at(c, 'cargo', 1.3), 16, 0.35);
  // Already-stacked lower cubes
  for (let i = 0; i < 4; i++) lf_cashCube(140 + i * 255, 455, 240, 210, 0.14);
  // Fresh shrink-wrapped cube shoved violently into foreground center slot
  const pushU = ease(a2_u(c, 'cages', 1.1, 0.4));
  const cy = lerp(110, 240, pushU);
  const sc = lerp(0.84, 1.0, pushU);
  X.save(); X.translate(640, cy + 120); X.scale(sc, sc);
  lf_cashCube(-215, -130, 430, 260, 0.3);
  // Plastic shrink-wrap sheen lines
  line(-185, -105, -75, 95, 6, 'rgba(255,255,255,.22)');
  line(40, -110, 160, 85, 5, 'rgba(255,255,255,.18)');
  bigText(0, -18, '$20  ·  $20  ·  $20', 34, '#e6f6ea', 'center', 'Anton');
  X.restore();
  // Two reaching hands shoving the lower half of the cube well below the cash strap text
  lf_hand(lerp(180, 420, pushU), cy + 195, -Math.PI * 0.45, 1.12, '#243a62', '#d5e0ee', '#efc098');
  lf_hand(lerp(1100, 860, pushU), cy + 195, Math.PI * 0.45, 1.12, '#243a62', '#d5e0ee', '#efc098');
}, { push: [1.0, 1.1], focus: [640, 370], hand: 2.4 });

def('hauling_cubes:van_full', c => {
  lf_vault(c.t);
  lf_vanOpen(700, 610, 1.24, { open: true, cash: 1.0, sag: 12 });
  // Comic "movie robber" bubble gag on 'movie'/'robbers'/'feathers', then crossed out on 'real'!
  // Positioned high-left (x = 79..345, y = 108..328) so it stays 100% clear of the left open van door
  const movU = ease(a2_u(c, 'movie', 0.35, 1.5));
  if (movU > 0) {
    X.save(); X.translate(212, 218); X.scale(movU, movU);
    rr(-133, -110, 266, 220, 16); fs('#f4efe0', 4);
    bigText(0, -84, 'MOVIE ROBBERS:', 20, '#333', 'center', 'Anton');
    robber({ x: -42, y: 92, s: 0.62, face: 1, arms: 'carry', t: c.t, hold: (hx, hy) => {
      // Feather-light duffel bag floating effortlessly
      rr(hx - 12, hy - 24 + Math.sin(c.t * 8) * 5, 64, 36, 14); fs('#3e4656', 2.5);
      bigText(hx + 20, hy - 5 + Math.sin(c.t * 8) * 5, '$', 20, '#6cf296', 'center', 'Anton');
    } });
    // Floating white feathers on 'feathers'
    const fu = clamp(a2_u(c, 'feathers', 0.4, 4.1));
    if (fu > 0) {
      for (let i = 0; i < 3; i++) {
        const fx = 52 + i * 22 + Math.sin(c.t * 4 + i) * 7;
        const fy = -16 + i * 22 + Math.cos(c.t * 3 + i) * 6;
        ell(fx, fy, 15, 5, -0.4 + Math.sin(c.t * 4 + i) * 0.2); fs('#fff', 1.8);
      }
    }
    // Red X slams across the movie fantasy on 'real'
    lf_cross(0, 8, a2_u(c, 'real', 0.25, 4.9), 3.8, '#c83b32');
    X.restore();
  }
}, { cam: c => ({ x: lerp(20, -28, ease(c.u)), y: 0, z: lerp(1.0, 1.1, ease(c.u)), rot: 0 }), hand: 2.0 });

def('hauling_cubes:springs_cu', c => {
  room(560, '#202838', '#343c4c');
  lf_shake(c, a2_at(c, 'fights', 0.35), 20, 0.42);
  const drop = ease(a2_u(c, 'fights', 0.45, 0.2));
  a2_leafSpringTire(640, 445, 1.38, 0.25 + 0.72 * drop, c.t);
  lf_tag(640, 96, 'REAL PAPER FIGHTS BACK', clamp(c.tc / 0.15), 38, '#c83b32');
}, { whipIn: 1, push: [1.02, 1.12], focus: [640, 440], hand: 2.8 });

// =========================================================================
// --- 20. loading_grind (4 cuts) ---
// =========================================================================
def('loading_grind:cart_1', c => {
  lf_vault(c.t);
  clock(210, 145, 62, 8, 5);
  const x = lerp(240, 680, ease(c.u));
  // Smooth wheeled hand truck rolling briskly left -> right
  a2_handTruck(x + 68, 598, 0.96, 3, 0.24);
  shadowAt(x, 598, 92);
  lf_ghantt({ x, y: 598, s: 0.9, face: 1, walk: 1, pose: 'carry', mouth: 'smile', t: c.t });
  // Speed lines behind rolling casters
  for (let i = 0; i < 3; i++) line(x - 65 - i * 18, 565 - i * 16, x - 20 - i * 12, 565 - i * 16, 3, 'rgba(220,235,255,.35)');
  lf_vanOpen(980, 600, 0.95, { open: true, cash: 0.25, sag: 3 });
}, { cam: c => ({ x: lerp(45, -45, ease(c.u)), y: 0, z: 1.04, rot: 0 }) });

def('loading_grind:clock_40', c => {
  lf_dof(3.5, () => { lf_vault(c.t); });
  // Big wall clock spinning rapidly to 8:40 left of frame
  const m = lerp(12, 40, ease(a2_u(c, 'minute', 0.75, 0.05)));
  clock(300, 300, 134, 8, m);
  // Tight expressive lf_bust close-up of exhausted Ghantt right-of-center!
  const wipe = Math.sin(c.t * 4.5);
  const burnU = ease(a2_u(c, 'shoulders', 0.4, 1.1));
  const stickU = ease(a2_u(c, 'shirt', 0.4, 2.4));
  lf_bust(770, 395, 1.92, LF_CAST.ghantt, {
    face: -1, eyes: 'worry', mouth: 'o', sweat: 1, t: c.t,
    collarTug: 0.14 * Math.sin(c.t * 6),
    arms: sh => {
      // Dark sweat patches spreading under collar on 'shirt'/'sticks'
      if (stickU > 0) {
        ell(-30, sh + 26, 22 * stickU, 18 * stickU); fs('rgba(12,20,38,.45)', 0);
        ell(30, sh + 26, 22 * stickU, 18 * stickU); fs('rgba(12,20,38,.45)', 0);
      }
      // Forearm reaching up to wipe drenched forehead
      const wx = -12 + wipe * 18, wy = -46 + Math.abs(wipe) * 5;
      line(44, sh + 16, 62, sh - 22, 11, '#243a62');
      line(62, sh - 22, wx, wy, 10, '#243a62');
      circ(wx, wy, 14); fs('#efc098', 2.5);
    }
  });
  // Pulsing red shoulder ache lines on 'shoulders'/'burn'
  if (burnU > 0) {
    const p = 0.5 + 0.5 * Math.sin(c.t * 18);
    for (const sx of [655, 885]) {
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI * 0.75 + i * 0.45;
        line(sx + Math.cos(a) * 18, 495 + Math.sin(a) * 18, sx + Math.cos(a) * (36 + p * 14), 495 + Math.sin(a) * (36 + p * 14), 4, `rgba(255,80,55,${(0.75 * burnU).toFixed(2)})`);
      }
    }
  }
  lf_tag(640, 92, 'MINUTE 40', a2_u(c, 'forty', 0.25, 0.4), 40, '#c83b32');
}, { whipIn: 1, push: [1.0, 1.09], focus: [740, 380], hand: 2.6 });

def('loading_grind:loading_grind_cut1', c => {
  lf_vault(c.t);
  lf_shake(c, a2_at(c, 'shoves', 2.2), 16, 0.35);
  const shoveU = ease(a2_u(c, 'shoves', 0.55, 2.2));
  // Another loaded hand truck waiting behind Ghantt
  a2_handTruck(235, 605, 0.9, 3, 0.14);
  // Ghantt straining & shoving a heavy brick into the packed bay
  const gx = lerp(520, 610, shoveU);
  shadowAt(gx, 612, 106);
  lf_ghantt({
    x: gx, y: 612, s: 1.04, face: 1, pose: 'carry', sweat: 1, eyes: 'worry', mouth: 'o',
    hold: (hx, hy) => lf_cashCube(hx - 20 + shoveU * 38, hy - 36, 74, 58, 0.26),
    t: c.t
  });
  const bounce = shoveU > 0.3 ? Math.sin((shoveU - 0.3) * Math.PI * 2) * 5 : 0;
  lf_vanOpen(930, 602, 1.04, { open: true, cash: 0.88, sag: 12 + shoveU * 8 + bounce });
}, { push: [1.0, 1.08], focus: [680, 460], hand: 2.4 });

def('loading_grind:tire_cu', c => {
  room(560, '#1e2636', '#333b4b');
  lf_shake(c, a2_at(c, 'squats', 0.05), 14, 0.3);
  lf_shake(c, a2_at(c, 'springs', 1.1), 18, 0.38);
  const s1 = ease(a2_u(c, 'squats', 0.55, 0.05));
  const s2 = ease(a2_u(c, 'springs', 0.5, 1.05));
  a2_leafSpringTire(640, 450, 1.48, 0.3 + 0.35 * s1 + 0.35 * s2, c.t);
}, { push: [1.0, 1.12], focus: [640, 450], hand: 2.5 });

// =========================================================================
// --- 21. gram_math (5 cuts — ZERO bullet cards!) ---
// =========================================================================
def('gram_math:scale_front', c => {
  lf_dayDesk(c.t);
  X.save(); lf_glide(c, [640, 390, 0.96], [640, 360, 1.08]);
  // Single $20 note flutters down onto pan on 'paper'/'note'
  const fallU = clamp(a2_u(c, 'paper', 0.95, 2.0));
  const landed = fallU >= 0.96;
  const dip = landed ? 5 : 0;
  a2_digitalScale(640, 430, 1.05, landed ? '1.0 GRAM' : '0.0 g', dip, 1);
  if (fallU > 0) {
    const bx = 640 + Math.sin(fallU * Math.PI * 3) * 44 * (1 - fallU);
    const by = lerp(120, 344, ease(fallU));
    const rot = Math.sin(fallU * Math.PI * 3) * 0.25 * (1 - fallU);
    a2_bill(bx, by, 1.55, rot);
  }
  X.restore();
}, { push: [1.0, 1.02] });

def('gram_math:scale_cu', c => {
  // Replaces old bullet card with physical stacking bills + live 1 -> 454 counter on digital scale!
  lf_dayDesk(c.t);
  X.save(); lf_glide(c, [640, 440, 1.24], [640, 370, 0.98]);
  const stackU = ease(a2_u(c, 'four', 2.2, 0.95));
  const nNotes = Math.max(1, Math.round(lerp(1, 454, stackU)));
  a2_digitalScale(640, 470, 1.02, `${nNotes} g`, stackU * 8, 1);
  // Stack of $20 bills growing taller on the scale pan
  const layers = Math.max(1, Math.round(stackU * 14));
  for (let i = 0; i < layers; i++) {
    lf_billStack(640 + Math.sin(i * 2.1) * 4, 390 - i * 11, 1.45, '#e8c448', i === layers - 1 ? 0.16 : 0);
  }
  // Reaching hand sliding bills onto the stack
  if (stackU > 0.05 && stackU < 0.95) {
    const hx = lerp(1040, 770, Math.sin(stackU * Math.PI));
    lf_hand(hx, 315 - layers * 8, Math.PI * 0.45, 0.92, '#243a62', '#d5e0ee', '#efc098');
  }
  X.restore();
}, { push: [1.0, 1.03] });

def('gram_math:lb_stack', c => {
  lf_desk(c.t);
  lf_shake(c, a2_at(c, 'pound', 0.42), 12, 0.28);
  const rainU = clamp(a2_u(c, 'stack', 2.2, 1.05));
  X.save(); lf_glide(c, [640, 390, 1.12], [640, 360, 0.96]);
  if (rainU <= 0.08) {
    // Hero 1-pound banded brick
    lf_cashCube(515, 290, 250, 185, 0.28);
    stamp(640, 382, '1 LB', a2_u(c, 'pound', 0.25, 0.4), '#1a3822', -0.08, 62);
  } else {
    // Dozens of bricks raining rapidly into a towering pyramid
    const count = Math.min(24, Math.floor(rainU * 28) + 1);
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / 6), col = i % 6;
      const ox = 250 + col * 132 + (row % 2 ? 26 : -14);
      const oy = 475 - row * 68;
      lf_cashCube(ox, oy, 118, 72, row === 3 ? 0.2 : 0.06);
    }
    counter(640, 165, 17300000, ease(a2_u(c, 'seventeen', 1.4, 1.35)), 76, '#6cf296', '$');
  }
  X.restore();
}, { push: [1.0, 1.04] });

def('gram_math:gram_math_cut1', c => {
  lf_desk(c.t);
  lf_shake(c, a2_at(c, 'bags', 1.65), 14, 0.3);
  const drawBlock = () => {
    lf_cashCube(365, 225, 550, 320, 0.28);
    // Heavy canvas bank bags slamming beside the block on 'bags'
    const bagU = ease(a2_u(c, 'bags', 0.35, 1.6));
    if (bagU > 0) {
      const by = lerp(-120, 415, bagU);
      rr(210, by, 130, 130, 36); fs('#c8b68e', 3.5);
      rr(242, by - 18, 66, 24, 6); fs('#9c8860', 2.5);
      bigText(275, by + 72, '$20s', 34, '#3a2d18', 'center', 'Anton');
      rr(940, by, 130, 130, 36); fs('#c8b68e', 3.5);
      rr(972, by - 18, 66, 24, 6); fs('#9c8860', 2.5);
      bigText(1005, by + 72, 'BANK', 28, '#3a2d18', 'center', 'Anton');
    }
  };
  drawBlock();
  // Live optical magnifying glass sweeping over the yellow Federal Reserve straps!
  const mx = lerp(880, 560, ease(a2_u(c, 'straps', 1.2, 0.9)));
  const my = 365 + Math.sin(c.t * 2) * 14;
  lf_lensed(mx, my, 114, 1.48, drawBlock);
  lf_mag(mx, my, 114, 0.72);
  lf_tag(640, 92, '$17.3M IN $20s + STRAPS + BAGS', a2_u(c, 'twenties', 0.28, 0.12), 32, '#2c7a44');
}, { push: [1.0, 1.07], focus: [640, 370] });

def('gram_math:car_compare', c => {
  lf_desk(c.t);
  // Impact slam on 'two'/'thousand': cash cube drops & launches the sedan upward!
  const slam = ease(a2_u(c, 'two', 0.45, 0.08));
  lf_shake(c, a2_at(c, 'thousand', 0.2), 20, 0.4);
  const tilt = lerp(0.06, -0.32, slam);
  lf_scale(640, 445, tilt,
    (x, y) => {
      const cy = lerp(-240, 0, clamp(slam * 1.4));
      lf_cashCube(x - 86, y - 146 + cy, 172, 142, 0.34);
      rr(x - 74, y - 96 + cy, 148, 42, 10); fs('#141c28', 2.8);
      bigText(x, y - 74 + cy, '2,000+ LBS', 24, '#fff', 'center', 'Anton');
    },
    (x, y) => {
      // Sedan physically pops upward off the pan with tilt!
      const hop = Math.sin(clamp(slam) * Math.PI) * 34;
      X.save(); X.translate(x, y - 8 - hop); X.rotate(0.14 * slam);
      lf_sedanTrunk(0, 0, 0.52, { lid: 0, col: '#5c6b80' });
      X.restore();
    }
  );
  lf_tag(640, 94, 'OVER 2,000 POUNDS — HEAVIER THAN A CAR', clamp(c.tc / 0.15), 32, '#c83b32');
}, { whipIn: 1, push: [1.0, 1.09], focus: [640, 390], hand: 1.8 });

// =========================================================================
// --- 22. everyday_wealth (5 cuts — physical miniatures, ZERO bullet cards!) ---
// =========================================================================
def('everyday_wealth:desk_top', c => {
  lf_desk(c.t);
  X.save(); lf_glide(c, [540, 375, 1.06], [660, 360, 0.98]);
  // Left: glowing cargo cash cube
  lf_cashCube(220, 295, 220, 175, 0.26);
  bigText(330, 505, '$17,300,000', 30, '#6cf296', 'center', 'Anton');
  // Brass equals bar sliding in on '1997'
  const eqU = ease(a2_u(c, '1997', 0.4, 2.0));
  if (eqU > 0) {
    rr(515, 355, 76 * eqU, 14, 4); fs('#e8c448', 2);
    rr(515, 388, 76 * eqU, 14, 4); fs('#e8c448', 2);
  }
  // Right: reaching hand places miniature 1997 home on brass stand on 'median'
  const hU = ease(a2_u(c, 'median', 0.65, 3.4));
  const hx = lerp(1120, 820, hU);
  lf_house(hx, 395, 2.5);
  if (hU > 0.05 && hU < 0.92) lf_hand(hx + 68, 375, Math.PI * 0.42, 0.95, '#3b4a62', '#eef2f5', '#efc098');
  if (hU > 0.7) bigText(820, 505, '1997 MEDIAN HOME', 26, CREAM, 'center', 'Hand');
  X.restore();
  lf_tag(640, 92, '1997 EVERYDAY PRICES', a2_u(c, '1997', 0.3, 2.0), 34);
}, { push: [1.0, 1.03] });

def('everyday_wealth:house_one', c => {
  lf_dayDesk(c.t);
  shadowAt(640, 445, 240, 0.38);
  lf_house(600, 395, 3.25);
  // Reaching hand drops lawn price sign beside the miniature house on 'house'
  const su = ease(a2_u(c, 'house', 0.45, 0.2));
  const sy = lerp(110, 415, su);
  line(790, sy, 790, sy + 72, 6, '#5c4030');
  rr(715, sy - 32, 150, 56, 6); fs('#f4efe0', 3);
  bigText(790, sy - 4, '$146,000', 26, '#2c7a44', 'center', 'Anton');
  if (su > 0.05 && su < 0.85) lf_hand(825, sy - 50, Math.PI * 0.92, 0.88, '#3b4a62', '#eef2f5', '#efc098');
}, { push: [1.0, 1.12], focus: [640, 385] });

def('everyday_wealth:houses_grid', c => {
  lf_dayDesk(c.t, { props: false });
  X.save(); lf_glide(c, [640, 330, 1.15], [640, 385, 0.96]);
  const roofs = ['#9a3b34', '#466a8e', '#587c4e', '#8c6438', '#6e4c78'];
  const prog = clamp(a2_u(c, 'one', 1.85, 0.05));
  const n = Math.min(118, Math.floor(ease(prog) * 124));
  for (let i = 0; i < n; i++) {
    const col = i % 15, row = Math.floor(i / 15);
    const pop = easeOutBack(clamp((prog * 124 - i) / 4));
    lf_house(140 + col * 72, 198 + row * 62, 0.62 * pop, '#f2ecda', roofs[i % roofs.length]);
  }
  X.restore();
  lf_tag(640, 88, `${n} AMERICAN HOMES`, a2_u(c, 'eighteen', 0.25, 0.9), 38, '#2c7a44');
}, { push: [1.0, 1.03] });

def('everyday_wealth:cal_strip', c => {
  // Clean warm daytime desk with generously spaced pay envelope, household income card, and OCT 97 calendar!
  lf_dayDesk(c.t, { props: false });
  X.save(); lf_glide(c, [620, 365, 1.03], [655, 360, 1.0]);
  // Left (x = 110..370): Craft brown 1997 PAY envelope
  shadowAt(240, 452, 265, 0.35);
  rr(110, 278, 260, 170, 8); fs('#c8a472', 3.5);
  poly([[110, 278], [240, 360], [370, 278]]); fs('#b6905e', 3);
  bigText(240, 408, '1997 PAY', 28, '#3a2614', 'center', 'Anton');
  // Center (x = 435..915, 65px gap): Unrolling $37,010 / YEAR card
  const ribU = ease(clamp(a2_u(c, 'earning', 1.1, 0.25)));
  const rw = lerp(40, 480, ribU);
  shadowAt(435 + rw * 0.5, 452, rw, 0.32);
  rr(435, 278, rw, 170, 8); fs('#f6f1e2', 3.5);
  if (ribU > 0.2) {
    X.save(); rr(435, 278, rw, 170, 8); X.clip();
    bigText(675, 332, 'TYPICAL HOUSEHOLD INCOME', 20, '#5a6270', 'center', 'Hand');
    bigText(675, 392, '$37,010 / YEAR', 46, '#1e5e34', 'center', 'Anton');
    X.restore();
  }
  // Right (x = 985..1125, 70px gap): Crisp OCT 97 calendar
  shadowAt(1055, 450, 150, 0.35);
  lf_cal(1055, 363, 'OCT', 97, 0.92);
  X.restore();
}, { push: [1.0, 1.03] });

def('everyday_wealth:everyday_wealth_cut1', c => {
  lf_desk(c.t);
  const cntU = clamp(a2_u(c, 'four', 1.75, 0.55));
  lf_shake(c, a2_at(c, 'years', 2.55), 10, 0.25);
  // Flying decade calendar sheets drifting across the green blotter
  for (let i = 0; i < 7; i++) {
    const fu = (c.t * 1.1 + i * 0.14) % 1;
    const fx = lerp(140, 860, fu);
    const fy = 515 + Math.sin(fu * Math.PI * 2 + i) * 38;
    X.save(); X.translate(fx, fy); X.rotate(Math.sin(c.t * 3 + i) * 0.22);
    lf_cal(0, 0, 'YR', Math.min(467, Math.floor(fu * 467)), 0.42);
    X.restore();
  }
  // Giant golden ledger counter climbing to 467 YEARS paired with skyscraper unrolling receipt!
  glow(485, 325, 290, 'rgba(242,193,78,A)', 0.25 * ease(cntU));
  counter(485, 325, 467, cntU, 112, '#f2c14e', '', ' YEARS');
  const recH = lerp(130, 600, ease(clamp(cntU * 1.15)));
  lf_longReceipt(1020, 56, recH, 'TYPICAL PAY', '467 YEARS');
}, { push: [0.98, 1.1], focus: [640, 330] });

// =========================================================================
// --- 23. vault_timer_vcr (4 cuts) ---
// =========================================================================
def('vault_timer_vcr:vcr_mid', c => {
  lf_vault(c.t);
  // Steel security VCR cabinet on right
  rr(755, 210, 270, 265, 8); fs('#252b38', 3.5);
  rr(775, 232, 230, 84, 5); fs('#141924', 2.5);
  rr(775, 330, 230, 84, 5); fs('#141924', 2.5);
  lf_vhs(890, 274, 0.72, 'REC 1');
  lf_vhs(890, 372, 0.72, 'REC 2');
  // Brass vault timer mounted neatly on dark wall panel right beside the VCR rack (clear of cages & Ghantt)
  line(1025, 275, 1046, 275, 5, '#454e60');
  rr(1046, 222, 108, 108, 8); fs('#1c2434', 3);
  circ(1100, 276, 38); fs('#cfa34c', 3); circ(1100, 276, 28); fs('#f4efe2', 2);
  line(1100, 276, 1100, 256, 3.5, '#c83b32');
  circ(1100, 276, 5); fs('#cfa34c', 1.5);
  // Ghantt walking up from left, pausing thoughtfully on 'thinks'/'evidence'
  const walkU = ease(clamp(c.u * 1.4));
  const gx = lerp(380, 565, walkU);
  shadowAt(gx, 595, 98);
  lf_ghantt({
    x: gx, y: 595, s: 0.94, face: 1, walk: walkU < 0.95 ? 1 : 0,
    pose: a2_u(c, 'sets', 0.2, 3.4) > 0 ? 'point' : 'stand',
    eyes: 'sly', t: c.t
  });
}, { push: [1.0, 1.09], focus: [720, 390], hand: 1.5 });

def('vault_timer_vcr:timer_cu', c => {
  // Riveted steel vault plate background
  room(720, '#273042', '#1d2432', false);
  for (const [rx, ry] of [[180, 140], [1100, 140], [180, 580], [1100, 580]]) { circ(rx, ry, 16); fs('#4a5468', 3); }
  // Giant brass time-lock dial
  const turn = ease(a2_u(c, 'timer', 1.4, 0.3));
  const ang = lerp(-1.2, 1.55, turn);
  circ(640, 375, 175); fs('#b68c3a', 5);
  circ(640, 375, 148); fs('#e8c45e', 3.5);
  circ(640, 375, 120); fs('#f6f1e2', 3);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6 - Math.PI / 2;
    line(640 + Math.cos(a) * 96, 375 + Math.sin(a) * 96, 640 + Math.cos(a) * 114, 375 + Math.sin(a) * 114, 3, INK);
  }
  bigText(640, 290, '36 HRS', 22, '#c83b32', 'center', 'Anton');
  line(640, 375, 640 + Math.cos(ang) * 92, 375 + Math.sin(ang) * 92, 9, '#c83b32');
  circ(640, 375, 22); fs('#cfa34c', 3);
  // Reaching mitten hand twisting the brass knob clockwise!
  lf_hand(640 + Math.cos(ang) * 76 + 18, 375 + Math.sin(ang) * 76 + 24, ang * 0.4 + 0.35, 1.15, '#243a62', '#d5e0ee', '#efc098');
}, { push: [1.0, 1.1], focus: [640, 375], hand: 1.4 });

def('vault_timer_vcr:vcr_cu', c => {
  room(720, '#1c2434', '#161c28', false);
  const ej = ease(a2_u(c, 'ejects', 0.45, 0.85));
  a2_vcrDeck(640, 355, 1.28, { code: 'EJECT', tapeSlide: ej, tapeLabel: 'CAM 01' });
  // Reaching hand tapping EJECT & pulling tape
  const hx = lerp(920, 795, ease(c.u));
  const hy = lerp(580, 420, ease(c.u));
  lf_hand(hx, hy, 0.25, 1.05, '#243a62', '#d5e0ee', '#efc098');
}, { whipIn: 1, push: [1.0, 1.08], focus: [640, 360], hand: 1.6 });

def('vault_timer_vcr:tapes_hand', c => {
  lf_dof(3.5, () => { lf_vault(c.t); });
  // Subtle foreshadowing: high corner red camera blink far top-right
  lf_camRed(1140, 96, c.t, 1.05);
  // Smug lf_bust close-up of Ghantt tucking two stolen VHS cassettes under his arm!
  const tuckU = ease(a2_u(c, 'tucks', 0.7, 1.2));
  lf_bust(580, 405, 1.9, LF_CAST.ghantt, {
    face: 1, eyes: 'sly', mouth: 'smile', t: c.t,
    arms: sh => {
      // Two VHS cassettes tucked under his right arm
      X.save(); X.translate(lerp(115, 58, tuckU), sh + lerp(48, 34, tuckU)); X.rotate(-0.14);
      lf_vhs(0, 0, 0.48, 'CAM 01');
      lf_vhs(12, 22, 0.48, 'CAM 03');
      X.restore();
      // Forearm hugging cassettes confidently
      line(46, sh + 12, lerp(92, 62, tuckU), sh + 56, 12, '#243a62');
      circ(lerp(92, 62, tuckU), sh + 56, 13); fs('#efc098', 2.5);
    }
  });
  lf_tag(640, 92, 'LIKE A SEASONED THIEF', a2_u(c, 'seasoned', 0.3, 3.0), 34);
}, { cam: c => ({ x: lerp(-18, 18, ease(c.u)), y: 0, z: lerp(1.0, 1.07, ease(c.u)), rot: 0.015 }), hand: 1.5 });

// =========================================================================
// --- 24. missed_camera (3 cuts — ICONIC WHIP-PAN REVEAL!) ---
// =========================================================================
def('missed_camera:bay_high', c => {
  // High CCTV security-camera POV looking down at oblivious Ghantt walking away
  lf_vault(c.t);
  const gx = lerp(420, 820, ease(c.u));
  shadowAt(gx, 600, 90);
  lf_ghantt({
    x: gx, y: 600, s: 0.84, face: 1, walk: 1, mouth: 'smile', pose: 'carry',
    hold: (hx, hy) => lf_vhs(hx, hy - 12, 0.42, 'CAM 01'),
    t: c.t
  });
  // Green surveillance viewfinder brackets & blinking REC HUD in foreground
  X.strokeStyle = 'rgba(120,245,160,.65)'; X.lineWidth = 4;
  for (const [bx, by, dx, dy] of [[70, 60, 48, 48], [1210, 60, -48, 48], [70, 660, 48, -48], [1210, 660, -48, -48]]) {
    X.beginPath(); X.moveTo(bx + dx, by); X.lineTo(bx, by); X.lineTo(bx, by + dy); X.stroke();
  }
  const blink = Math.sin(c.t * 6) > 0;
  circ(125, 100, 10); fs(blink ? '#ff3a2f' : '#641818', 2);
  bigText(148, 102, 'REC · CAM 02', 24, '#8cf8aa', 'left', 'Anton');
}, { cam: c => ({ x: 0, y: 0, z: lerp(1.0, 1.09, ease(c.u)), rot: -0.045 }), hand: 1.8 });

def('missed_camera:cam_cu', c => {
  // Pure black handwritten Paper Billions beat card (first 2.3s), then snap onto the menacing ceiling camera!
  if (c.tc < 2.3) { lf_blackCard(c, 'Good instinct.', 'Terrible checklist.', 0.35); return; }
  X.fillStyle = '#0f1624'; X.fillRect(-100, -100, W + 200, H + 200);
  // Steel ceiling I-beam & dark rafters
  rr(-100, 60, W + 200, 46, 0); fs('#252d3e', 3);
  line(340, 106, 560, 290, 10, '#364054');
  // Volumetric red recording cone sweeping through dust motes
  lf_flashlight(680, 355, 0.34, 620, 0.14);
  lf_dust(c.t, 18);
  // Giant box CCTV camera mounted in corner
  lf_camRed(530, 285, c.t, 3.4);
  // Menacing pulsing red halo on lens
  const blink = Math.sin(c.t * 6) > -0.2;
  if (blink) glow(642, 340, 130, 'rgba(255,44,36,A)', 0.5);
}, { whipIn: 1, push: [1.0, 1.28], focus: [640, 340], hand: 2.2 });

def('missed_camera:rec_cu', c => {
  // Dread-soaked close-up of spinning tape reels rolling through the entire hour
  X.fillStyle = '#0b1714'; X.fillRect(-100, -100, W + 200, H + 200);
  lf_reels(640, 325, c.t * 2.4, 1.32);
  // Live rolling timecode 00:00:00 -> 01:00:00
  const mins = Math.min(60, Math.floor(ease(c.u) * 62));
  const code = mins >= 60 ? '01:00:00' : `00:${String(mins).padStart(2, '0')}:${String(Math.floor((c.t * 37) % 60)).padStart(2, '0')}`;
  rr(470, 525, 340, 74, 8); fs('#102018', 3.5);
  bigText(640, 564, `● REC  ${code}`, 38, '#ff463c', 'center', 'Anton');
  // Picture-in-picture ghost strip of Ghantt loading the van on 'films'/'stacking'
  // Positioned bottom-left (x = 190, y = 555) fully inside screen so bottom-right stays 100% clear for EVERYMAN!
  const pipU = ease(a2_u(c, 'films', 0.4, 1.05));
  if (pipU > 0) {
    X.save(); X.globalAlpha = 0.85 * pipU;
    a2_crtMonitor(190, 555, 224, 142, c.t, () => {
      lf_vanOpen(52, 62, 0.4, { open: true, cash: 0.9 });
      lf_ghantt({ x: lerp(-90, -16, (c.t * 0.8) % 1), y: 62, s: 0.4, face: 1, walk: 1, pose: 'carry', hold: (hx, hy) => lf_cashCube(hx - 10, hy - 14, 24, 20, 0.2), t: c.t });
    }, code);
    X.restore();
  }
  lf_tag(640, 88, 'ROLLING FOR THE ENTIRE HOUR', a2_u(c, 'entire', 0.3, 0.05), 34, '#c83b32');
}, { push: [1.0, 1.09], focus: [640, 355], hand: 2.0 });

// =========================================================================
// --- 25. quiet_exit (4 cuts — CRITICAL: van() sag strictly 0..0.55!) ---
// =========================================================================
def('quiet_exit:gate_wide', c => {
  lf_road(c.t, { dawn: false });
  // Depot chain-link perimeter fence & sliding gate rolling open on 'rolls'/'open'
  const openU = ease(a2_u(c, 'rolls', 1.1, 0.95));
  fence(445, '#3b465c');
  // Sliding gate panel moving left out of the road opening
  rr(420 - openU * 280, 360, 290, 125, 4); fs('#2d3648', 3);
  for (let gx = 440 - openU * 280; gx < 700 - openU * 280; gx += 26) line(gx, 360, gx, 485, 2, '#5a667c');
  // Sagging white Ford Econoline rolling smoothly out left -> right (sag = 0.42!)
  const vx = lerp(190, 790, ease(clamp((c.tc - 0.5) / 3.6)));
  lf_flashlight(vx + 150, 488, 0.04, 560, 0.3);
  van(vx, 560, 1.05, 1, { sag: 0.42, lights: 1, tail: 1, spin: c.t * 8 });
  lf_tag(640, 96, 'SUTTLE AVENUE · NIGHT', a2_u(c, 'suttle', 0.3, 3.0), 32);
}, { cam: c => ({ x: lerp(35, -35, ease(c.u)), y: 0, z: 1.04, rot: 0 }) });

def('quiet_exit:street_empty', c => {
  lf_road(c.t, { dawn: false });
  streetLamp(340, 442, c.t);
  streetLamp(960, 442, c.t);
  a2_moth(295, 118, c.t, 44, 3);
  a2_moth(915, 118, c.t, 44, 3);
  a2_trafficLight(640, 175, 0.95, 'green', c.t);
  // Heavy Econoline gliding calmly across the empty intersection (sag = 0.46!)
  const vx = lerp(-180, 1460, ease(clamp(c.u * 1.05)));
  lf_flashlight(vx + 148, 492, 0.05, 520, 0.28);
  van(vx, 565, 0.98, 1, { sag: 0.46, lights: 1, tail: 1, spin: c.t * 8.5 });
  lf_tag(640, 92, 'NO SIRENS · NO CHASE', a2_u(c, 'sirens', 0.3, 0.14), 36, '#2c7a44');
}, { push: [1.0, 1.05], focus: [640, 390] });

def('quiet_exit:quiet_exit_cut1', c => {
  lf_road(c.t, { dawn: false });
  // Parallax night pine silhouettes sliding left past camera
  X.fillStyle = '#09101c';
  for (let i = 0; i < 16; i++) {
    const px = ((i * 140 - c.t * 190) % (W + 280) + (W + 280)) % (W + 280) - 140;
    poly([[px, 445], [px + 38, 285 - (i % 3) * 28], [px + 76, 445]]); X.fill();
  }
  const vx = lerp(360, 840, ease(c.u));
  // Exhaust wisps trailing behind overloaded van
  for (let i = 0; i < 4; i++) {
    const eu = (c.t * 2.2 + i * 0.25) % 1;
    circ(vx - 165 - eu * 90, 526 - eu * 18, 8 + eu * 16);
    fs(`rgba(180,195,215,${(0.24 * (1 - eu)).toFixed(2)})`, 0);
  }
  lf_flashlight(vx + 158, 488, 0.04, 620, 0.34);
  // Strictly sag = 0.50 (<= 0.55!)
  van(vx, 564, 1.08, 1, { sag: 0.50, lights: 1, tail: 1, spin: c.t * 9.5 });
}, { cam: c => ({ x: lerp(40, -40, ease(c.u)), y: 0, z: 1.06, rot: 0 }), hand: 1.5 });

def('quiet_exit:cab_ghantt', c => {
  // Dark van cab interior looking through windshield at Ghantt gripping steering wheel
  X.fillStyle = '#0a101d'; X.fillRect(-100, -100, W + 200, H + 200);
  // Passing night pines outside rear/side window
  for (let i = 0; i < 9; i++) {
    const px = ((i * 220 - c.t * 260) % 1500 + 1500) % 1500 - 120;
    poly([[px, 470], [px + 50, 210], [px + 100, 470]]); fs('#121d33', 0);
  }
  // Cab interior frame
  rr(120, 80, 1040, 560, 28); fs('#1f2738', 5);
  rr(165, 120, 950, 355, 14); fs('#122036', 3.5);
  // Expressive lf_bust of Ghantt driving calmly with relieved smile
  lf_bust(640, 415, 1.88, LF_CAST.ghantt, {
    face: 1, eyes: 'sly', mouth: 'smile', t: c.t,
    arms: sh => {
      // Steering wheel arc & two hands gripping top rim
      X.beginPath(); X.arc(0, sh + 110, 118, Math.PI * 1.15, Math.PI * 1.85);
      X.lineWidth = 14; X.strokeStyle = '#181c24'; X.stroke();
      circ(-68, sh + 22, 16); fs('#efc098', 2.5);
      circ(68, sh + 22, 16); fs('#efc098', 2.5);
    }
  });
  // Green dashboard gauge glow below
  glow(640, 620, 240, 'rgba(80,235,140,A)', 0.22);
  // Passing amber streetlights sweeping diagonally across Ghantt's face!
  const sweep = (c.t * 0.85) % 1;
  const lx = lerp(-180, 1460, sweep);
  X.save(); X.globalCompositeOperation = 'lighter';
  const g = X.createLinearGradient(lx - 130, 0, lx + 130, 0);
  g.addColorStop(0, 'rgba(255,190,85,0)');
  g.addColorStop(0.5, 'rgba(255,190,85,.24)');
  g.addColorStop(1, 'rgba(255,190,85,0)');
  X.fillStyle = g;
  poly([[lx - 130, 80], [lx + 130, 80], [lx + 30, 640], [lx - 230, 640]]); X.fill();
  X.restore();
}, { push: [1.0, 1.08], focus: [640, 390], hand: 1.8 });

// =========================================================================
// --- 26. lot_arrival (4 cuts) ---
// =========================================================================
def('lot_arrival:lot_wide', c => {
  lf_lot(c.t, { sign: true });
  a2_moth(600, 110, c.t, 64, 5);
  // Heavy Ford Econoline rolling smoothly into the sodium-lit lot (sag = 0.48!)
  const pull = ease(clamp(c.u * 1.15));
  const vx = lerp(120, 445, pull);
  lf_flashlight(vx + 140, 495, 0.05, 520, 0.28);
  van(vx, 575, 0.96, 1, { sag: 0.48, lights: 1, tail: 1, spin: pull < 0.96 ? c.t * 7 : 0 });
  // Waiting private sedan with open trunk right
  lf_sedanTrunk(965, 585, 0.92, { lid: 1, cash: 0 });
  lf_tag(640, 92, 'NORTHWEST CHARLOTTE · NIGHT', a2_u(c, 'northwest', 0.3, 1.9), 32);
}, { cam: c => ({ x: lerp(30, -25, ease(c.u)), y: 0, z: lerp(1.0, 1.07, ease(c.u)), rot: 0 }), hand: 1.5 });

def('lot_arrival:lot_sign', c => {
  lf_lot(c.t, { sign: true });
  a2_moth(600, 110, c.t, 56, 4);
  // Crew waiting below in the lot: Chambers, Campbell, and unnamed helpers beside open trunks
  shadowAt(420, 585, 88);
  lf_steve({ x: 420, y: 585, s: 0.88, face: 1, pose: 'wave', t: c.t });
  shadowAt(575, 585, 86);
  lf_kelly({ x: 575, y: 585, s: 0.88, face: -1, t: c.t });
  shadowAt(720, 585, 84);
  lf_helper({ x: 720, y: 585, s: 0.84, face: -1, t: c.t });
  lf_sedanTrunk(960, 585, 0.9, { lid: 1, cash: 0 });
}, {
  // Crane pan starting high on the REYNOLDS & REYNOLDS sign and drifting down to the waiting crew
  cam: c => {
    const down = ease(a2_u(c, 'chambers', 1.4, 3.0));
    return { x: lerp(220, 0, down), y: lerp(130, -18, down), z: lerp(1.42, 1.04, down), rot: 0 };
  },
  hand: 1.4
});

def('lot_arrival:crew_mid', c => {
  lf_lot(c.t);
  a2_moth(600, 110, c.t, 52, 4);
  const pop = ease(a2_u(c, 'open', 0.45, 1.0));
  shadowAt(420, 595, 96);
  lf_steve({ x: 420, y: 595, s: 0.94, face: 1, pose: 'wave', mouth: 'smile', t: c.t });
  shadowAt(590, 595, 92);
  lf_kelly({ x: 590, y: 595, s: 0.92, face: 1, eyes: 'wide', t: c.t });
  shadowAt(740, 595, 88);
  lf_helper({ x: 740, y: 595, s: 0.88, face: 1, pose: 'point', t: c.t });
  lf_sedanTrunk(965, 595, 0.96, { lid: lerp(0.1, 1.0, pop), cash: 0 });
  // Sweeping headlights from the Econoline pulling up off-frame left
  lf_flashlight(40, 460, 0.08, 620, 0.16);
}, { push: [1.0, 1.08], focus: [680, 480], hand: 1.8 });

def('lot_arrival:van_rear', c => {
  lf_lot(c.t);
  const swing = ease(clamp(c.tc / 0.45));
  lf_shake(c, c.start + 0.36, 14, 0.3);
  // Towering low-angle view of the rear doors flying wide open on a wall of cash!
  lf_vanOpen(640, 615, 1.28, { open: swing > 0.35, cash: swing > 0.35 ? 1.0 : 0, sag: 14 });
  if (swing > 0.35) glow(640, 465, 290, 'rgba(90,245,135,A)', 0.32 * swing);
  lf_tag(640, 96, 'THE TEST NOBODY REHEARSED', clamp(c.tc / 0.15), 36, '#c83b32');
}, { whipIn: 1, push: [1.0, 1.12], focus: [640, 460], hand: 2.4 });

// =========================================================================
// --- 27. trunk_physics (4 cuts — ZERO bullet cards!) ---
// =========================================================================
def('trunk_physics:trunk_compare', c => {
  // Physically sliding Paper Billions split-screen: tiny sedan trunk left vs giant swelling 1 TON balloon right!
  const splitX = lerp(960, 640, ease(clamp(c.tc / 0.85)));
  lf_slideSplit(splitX,
    () => {
      lf_lot(c.t);
      lf_sedanTrunk(275, 595, 0.84, { lid: 1, cash: 0 });
      shadowAt(525, 598, 86);
      lf_steve({ x: 525, y: 598, s: 0.86, face: 1, eyes: 'wide', mouth: 'o', t: c.t });
      X.save(); X.strokeStyle = '#f2c14e'; X.lineWidth = 3.5; X.setLineDash([10, 8]);
      X.strokeRect(172, 474, 88, 52);
      X.restore();
      // Lifted TRUNK label cleanly above the car outline with crisp pointer line
      line(216, 394, 216, 470, 3, '#f2c14e');
      circ(216, 470, 5); fs('#f2c14e', 0);
      rr(162, 352, 108, 40, 8); fs('#141c28', 2.5);
      bigText(216, 373, 'TRUNK', 24, '#f2c14e', 'center', 'Anton');
    },
    () => {
      // Crisp bright Paper Billions blueprint studio contrasting against the dark night lot
      X.fillStyle = '#e8f2fa'; X.fillRect(0, 0, W, H);
      for (let gx = 600; gx < W; gx += 48) line(gx, 0, gx, H, 1.2, 'rgba(37,104,176,.12)');
      for (let gy = 0; gy < H; gy += 48) line(600, gy, W, gy, 1.2, 'rgba(37,104,176,.12)');
      X.fillStyle = '#d3dfeb'; X.fillRect(0, 590, W, H - 590);
      line(0, 590, W, 590, 3.5, INK);
      const r = lerp(112, 182, ease(clamp(c.tc / 1.35)));
      lf_balloon(960, 290, r, '1 TON OF $20s', '#4ce8ff', c.t);
      lf_cashCube(922, 558, 76, 56, 0.2);
    }
  );
}, { push: [1.02, 1.07], focus: [640, 360], hand: 1.0 });

def('trunk_physics:trunk_empty', c => {
  lf_lot(c.t);
  lf_sedanTrunk(640, 590, 1.38, { lid: 1, cash: 0 });
  // Blueprint volume box inside the modest trunk
  X.save(); X.strokeStyle = '#72d8ff'; X.lineWidth = 3; X.setLineDash([8, 6]);
  X.strokeRect(465, 425, 138, 86); X.restore();
  // Grocery bag pops in on 'groceries'
  const gU = easeOutBack(clamp(a2_u(c, 'groceries', 0.35, 0.05)));
  if (gU > 0) {
    X.save(); X.translate(502, 475); X.scale(gU, gU);
    rr(-22, -32, 44, 52, 4); fs('#c89c62', 2.5);
    ell(-6, -42, 8, 18, -0.2); fs('#e8c47a', 2); // baguette
    rr(4, -44, 14, 18, 2); fs('#eef4fa', 1.8);    // milk carton
    X.restore();
  }
  // Tidy suitcase pops in on 'suitcases'
  const sU = easeOutBack(clamp(a2_u(c, 'suitcases', 0.35, 0.85)));
  if (sU > 0) suitcase(566, 502, 0.42 * sU, '#6b4a2e');
  // Red X appears on 'not'/'built'
  lf_cross(534, 468, a2_u(c, 'not', 0.3, 2.0), 2.4, '#ff463c');
}, { push: [1.0, 1.1], focus: [580, 465] });

def('trunk_physics:van_full', c => {
  lf_lot(c.t);
  lf_vanOpen(640, 615, 1.32, { open: true, cash: 1.0, sag: 16 });
  // Pulsing chalk dimension lines framing the 1-ton cube
  const p = 0.7 + 0.3 * Math.sin(c.t * 8);
  X.save(); X.strokeStyle = `rgba(255,214,96,${p.toFixed(2)})`; X.lineWidth = 4; X.setLineDash([12, 8]);
  X.strokeRect(470, 336, 340, 225); X.restore();
  // Lifted cleanly into the dark night sky on a crisp dark pill/banner above the white van roof
  lf_screen(() => {
    rr(420, 84, 440, 52, 12); fs('#141c28', 3);
    bigText(640, 110, '1 TON  ·  865,000 NOTES', 30, '#f2c14e', 'center', 'Anton');
  });
}, { whipIn: -1, push: [1.0, 1.1], focus: [640, 450], hand: 2.2 });

def('trunk_physics:trunk_physics_cut1', c => {
  // Clean neutral room backdrop + MOVING VAN & TAPE MEASURE cards shifted left so bottom-right EVERYMAN stays 100% clear!
  room(520, '#eef2f6', '#d8d5cc');
  X.save(); lf_glide(c, [620, 360, 1.02], [648, 360, 0.99]);
  // Left blueprint plate: MOVING VAN (x = 180..500, center 340)
  rr(180, 175, 320, 330, 12); fs('#1d3b5c', 3.5);
  for (let gx = 212; gx < 495; gx += 32) line(gx, 175, gx, 505, 1.5, 'rgba(170,220,255,.16)');
  for (let gy = 207; gy < 500; gy += 32) line(180, gy, 500, gy, 1.5, 'rgba(170,220,255,.16)');
  // Box truck chalk outline
  rr(222, 258, 162, 112, 6); fs(null, 4); X.strokeStyle = '#d8f0ff'; X.stroke();
  poly([[384, 298], [442, 298], [460, 334], [460, 370], [384, 370]]); fs(null, 4); X.strokeStyle = '#d8f0ff'; X.stroke();
  circ(268, 380, 21); fs(null, 4); X.strokeStyle = '#d8f0ff'; X.stroke();
  circ(424, 380, 21); fs(null, 4); X.strokeStyle = '#d8f0ff'; X.stroke();
  bigText(340, 462, 'MOVING VAN', 30, '#e8f6ff', 'center', 'Anton');
  // Red X slams across MOVING VAN on 'moving'/'van'
  lf_shake(c, a2_at(c, 'van', 0.55), 14, 0.3);
  lf_cross(340, 338, a2_u(c, 'moving', 0.3, 0.14), 5.0, '#ff4038');

  // Right blueprint plate: TAPE MEASURE + 1 CUBIC FOOT CUBE (x = 540..860, center 700, ends <= 860!)
  rr(540, 175, 320, 330, 12); fs('#1d3b5c', 3.5);
  for (let gx = 572; gx < 855; gx += 32) line(gx, 175, gx, 505, 1.5, 'rgba(170,220,255,.16)');
  for (let gy = 207; gy < 500; gy += 32) line(540, gy, 860, gy, 1.5, 'rgba(170,220,255,.16)');
  const ext = lerp(35, 175, ease(a2_u(c, 'measured', 0.8, 1.4)));
  a2_tapeMeasure(620, 282, ext, 0.88);
  // Dashed 1 cubic foot cube
  X.save(); X.strokeStyle = '#d8f0ff'; X.lineWidth = 3; X.setLineDash([8, 6]);
  X.strokeRect(660, 338, 80, 80); X.restore();
  bigText(700, 462, 'TAPE MEASURE', 30, '#e8f6ff', 'center', 'Anton');
  // Red X slams across TAPE MEASURE on 'measured'/'cubic'
  lf_shake(c, a2_at(c, 'cubic', 2.65), 14, 0.3);
  lf_cross(700, 338, a2_u(c, 'measured', 0.3, 1.5), 5.0, '#ff4038');
  X.restore();
  lf_tag(640, 48, 'ZERO PLANNING · ZERO MEASUREMENTS', a2_u(c, 'measured', 0.3, 1.5), 30, '#c83b32');
}, { push: [1.0, 1.03] });

// =========================================================================
// --- 28. transfer_chaos (6 cuts — THE COMEDY CLIMAX!) ---
// =========================================================================
def('transfer_chaos:lot_mid', c => {
  lf_lot(c.t);
  a2_moth(600, 110, c.t, 60, 4);
  lf_vanOpen(295, 595, 0.88, { open: true, cash: 0.92, sag: 10 });
  // Sedan rear visibly swells & bounces as the surreal vacuum hose pumps glowing $20 bricks in!
  const pump = Math.sin(c.t * 9) * 0.5 + 0.5;
  const bounceY = Math.abs(Math.sin(c.t * 7.5)) * 7;
  X.save();
  X.translate(980, 600 + bounceY);
  X.scale(0.88 * (1 + 0.05 * ease(c.u) + pump * 0.03), 0.88 * (1 + 0.08 * ease(c.u) + pump * 0.045));
  lf_sedanTrunk(0, 0, 1, { lid: 0.92 + pump * 0.14, cash: 10 + Math.floor(ease(c.u) * 8) });
  X.restore();
  // Surreal black vacuum hose arcing HIGH over the characters' heads (midpoints y = 145..175) into the sedan trunk!
  lf_hose([[330, 455], [475, 175], [640, 145], [800, 175], [895, 495]], c.t, true);
  // Fire-brigade cash handoff below: Ghantt, unnamed helper, and Steve tossing bricks!
  const cyc = (c.t * 1.4) % 1;
  shadowAt(485, 602, 86);
  lf_ghantt({ x: 485 + Math.sin(c.t * 8) * 14, y: 602, s: 0.85, face: 1, walk: 1, pose: 'carry', sweat: 1, hold: (hx, hy) => lf_billStack(hx, hy, 0.9), t: c.t });
  shadowAt(650, 602, 84);
  lf_helper({ x: lerp(560, 745, cyc), y: 602, s: 0.84, face: 1, walk: 1, pose: 'carry', sweat: 1, hold: (hx, hy) => lf_cashCube(hx - 20, hy - 22, 48, 36, 0.2), t: c.t });
  shadowAt(795, 602, 86);
  lf_steve({ x: 795, y: 602, s: 0.85, face: 1, pose: 'carry', sweat: 1, eyes: 'wide', hold: (hx, hy) => lf_billStack(hx, hy, 0.95), t: c.t });
  // Flying brick arc into the trunk
  const arcU = (c.t * 2.1) % 1;
  lf_billStack(lerp(560, 890, arcU), 475 - Math.sin(arcU * Math.PI) * 135, 0.95, '#e8c448', 0.16);
}, { whipIn: 1, push: [1.0, 1.07], focus: [640, 480], hand: 3.2 });

def('transfer_chaos:transfer_chaos_cut1', c => {
  lf_lot(c.t);
  // Impact shake every time a bundle slams into the trunk
  const beat = Math.floor(c.tc / 0.72);
  lf_shake(c, c.start + beat * 0.72 + 0.22, 12, 0.22);
  const tossU = (c.tc / 0.72) % 1;
  // Unnamed helper & Steve frantically heaving bundles into the overflowing trunk
  shadowAt(395, 605, 92);
  lf_helper({ x: 395, y: 605, s: 0.9, face: 1, pose: 'carry', sweat: 1, eyes: 'wide', hold: (hx, hy) => lf_billStack(hx, hy, 0.95), t: c.t });
  shadowAt(565, 605, 96);
  lf_steve({ x: 565, y: 605, s: 0.94, face: 1, pose: tossU < 0.5 ? 'carry' : 'point', sweat: 1, eyes: 'wide', t: c.t });
  // Flying bricks + fluttering loose twenties
  lf_billStack(lerp(615, 815, tossU), 445 - Math.sin(tossU * Math.PI) * 115, 1.05, '#e8c448', 0.18);
  for (let i = 0; i < 4; i++) {
    const bu = (c.t * 1.5 + i * 0.25) % 1;
    a2_bill(820 + Math.sin(bu * 6 + i) * 75, 455 - bu * 95 + bu * bu * 120, 0.8, bu * 4 + i);
  }
  lf_sedanTrunk(910, 605 + (tossU > 0.7 ? 6 : 0), 1.02, { lid: 0.85, cash: 14 });
}, { push: [1.0, 1.08], focus: [720, 480], hand: 3.5 });

def('transfer_chaos:trunk_cu', c => {
  lf_lot(c.t);
  // Three hard bouncing trunk slams with camera shake on EVERY bounce!
  const cycle = (c.tc * 1.35) % 1;
  const bounceNum = Math.floor(c.tc * 1.35);
  lf_shake(c, c.start + (bounceNum + 0.32) / 1.35, 18, 0.26);
  const lid = 0.25 + 0.62 * Math.abs(Math.cos(cycle * Math.PI));
  lf_sedanTrunk(740, 600 + (lid < 0.4 ? 10 : 0), 1.36, { lid, cash: 16 });
  // Loose $20 bills bursting upward and right from the trunk (clear of the helper's face/chest on the left!)
  for (let i = 0; i < 6; i++) {
    const bu = (cycle + i * 0.16) % 1;
    const spreadX = 125 + (i % 3) * 72;
    const arcH = 135 + (i % 2) * 48;
    a2_bill(665 + bu * spreadX, 435 - Math.sin(bu * Math.PI) * arcH - bu * 40, 0.9, bu * 4.5 + i * 0.7);
  }
  // UNNAMED helper (NEVER named Steve/Ghantt!) leaning in & lip-syncing live to banter audio!
  if (c.speaker === 'COP') window._pbHideBanter = true;
  shadowAt(425, 605, 108);
  lf_helper({ x: 425 + (lid < 0.4 ? 16 : 0), y: 605, s: 1.04, face: 1, pose: 'point', sweat: 1, eyes: 'wide', mouth: lf_talk(c, 'COP', 'o'), t: c.t });
  lf_bub(310, 270, 'Push harder!', a2_u(c, 'fill', 0.25, 0.3), 430, 425, 'shout');
}, { push: [1.0, 1.1], focus: [660, 470], hand: 3.6 });

def('transfer_chaos:seat_cu', c => {
  lf_lot(c.t);
  // Sedan rear door & side window filling layer by layer right up to the glass!
  const layers = Math.min(5, Math.floor(ease(clamp(c.u * 1.15)) * 5) + 1);
  lf_shake(c, c.start + (layers - 1) * 0.42, 10, 0.2);
  // Car door silhouette
  rr(250, 165, 780, 480, 26); fs('#5e6b7e', 4);
  rr(305, 205, 670, 305, 16); fs('#161e2b', 3.5);
  // Clipped interior stuffing up row by row
  X.save(); rr(305, 205, 670, 305, 16); X.clip();
  for (let r = 0; r < layers; r++) {
    for (let k = 0; k < 5; k++) {
      lf_cashCube(318 + k * 130, 442 - r * 62, 122, 60, r === layers - 1 ? 0.22 : 0.08);
    }
  }
  // Hilarious $20 bill pressed flat against the glass pane!
  if (layers >= 4) a2_bill(790, 275, 1.45, -0.18);
  // Diagonal glass reflection streaks
  line(370, 215, 495, 495, 14, 'rgba(200,230,255,.14)');
  line(435, 215, 535, 445, 7, 'rgba(200,230,255,.11)');
  X.restore();
  // Door handle below window
  rr(835, 545, 78, 22, 6); fs('#2d3340', 2.5);
  lf_tag(640, 96, 'BACK SEATS FULL TO THE GLASS', a2_u(c, 'seats', 0.25, 0.25), 34, '#2c7a44');
}, { push: [1.0, 1.09], focus: [640, 365], hand: 2.8 });

def('transfer_chaos:transfer_chaos_cut2', c => {
  lf_lot(c.t);
  // Background open van still glowing bright emerald
  lf_vanOpen(930, 595, 0.95, { open: true, cash: 0.72 });
  // Tight lf_bust reaction close-up of stunned Ghantt holding a brick with nowhere to put it!
  lf_bust(415, 410, 1.85, LF_CAST.ghantt, {
    face: 1, eyes: 'wide', mouth: 'o', sweat: 1, t: c.t,
    arms: sh => {
      line(-34, sh + 16, 44, sh + 46, 11, '#243a62');
      line(38, sh + 16, 86, sh + 44, 11, '#243a62');
      lf_cashCube(24, sh + 8, 92, 68, 0.22);
    }
  });
}, { whipIn: -1, push: [1.0, 1.08], focus: [520, 410], hand: 3.0 });

def('transfer_chaos:van_full', c => {
  lf_lot(c.t);
  a2_moth(600, 110, c.t, 58, 4);
  lf_vanOpen(640, 610, 1.28, { open: true, cash: 0.68, sag: 8 });
  // Pulsing emerald beacon glow from the huge leftover hill inside
  glow(640, 470, 270, 'rgba(80,245,130,A)', 0.34 + 0.08 * Math.sin(c.t * 5));
  lf_tag(640, 96, 'STILL A GREEN HILL LEFT INSIDE', a2_u(c, 'glows', 0.28, 0.9), 34, '#c83b32');
}, { push: [1.0, 1.14], focus: [640, 450], hand: 2.0 });

// =========================================================================
// --- 29. left_behind (6 cuts) ---
// =========================================================================
def('left_behind:van_open', c => {
  lf_lot(c.t);
  lf_vanOpen(470, 595, 1.06, { open: true, cash: 0.68 });
  // Overloaded sedan riding visibly low on its rear tires right
  lf_sedanTrunk(965, 610, 0.9, { lid: 0.22, cash: 8 });
  // Ghantt backing away from the open van toward the waiting sedan
  const gx = lerp(635, 815, ease(c.u));
  shadowAt(gx, 602, 88);
  lf_ghantt({ x: gx, y: 602, s: 0.86, face: 1, walk: 1, eyes: 'worry', t: c.t });
}, { push: [1.0, 1.07], focus: [640, 480], hand: 2.2 });

def('left_behind:left_behind_cut1', c => {
  // Pure black handwritten Paper Billions beat card (first 2.2s), then snap onto the deserted open van!
  if (c.tc < 2.2) { lf_blackCard(c, 'Geometry wins.', '$3.3 million stays behind.', 0.35); return; }
  lf_lot(c.t);
  a2_moth(600, 110, c.t, 56, 4);
  const speedU = ease(a2_u(c, 'speeds', 0.95, 3.2));
  lf_shake(c, a2_at(c, 'speeds', 3.3), 12, 0.28);
  // Open white Ford Econoline left utterly abandoned on the left
  lf_vanOpen(455, 595, 1.08, { open: true, cash: 0.68 });
  // Overloaded sedan peeling off-screen right with tire smoke & red tail streaks!
  const sx = lerp(910, 1540, speedU);
  if (speedU > 0.05) {
    for (let i = 0; i < 5; i++) {
      const pu = clamp(speedU * 1.4 - i * 0.14);
      circ(845 + i * 32, 600 - pu * 26, 14 + pu * 24);
      fs(`rgba(185,195,210,${(0.32 * (1 - pu)).toFixed(2)})`, 0);
    }
    // Red taillight motion streaks
    line(820, 520, Math.min(1280, sx - 120), 520, 6, `rgba(255,55,45,${(0.65 * (1 - speedU * 0.7)).toFixed(2)})`);
  }
  if (sx < 1480) lf_sedanTrunk(sx, 605, 0.88, { lid: 0.15, cash: 5 });
}, { cam: c => ({ x: lerp(-15, 22, ease(c.u)), y: 0, z: lerp(1.0, 1.07, ease(c.u)), rot: 0 }), hand: 2.2 });

def('left_behind:cash_pile', c => {
  // Tight close-up inside the dark open rear bay on the glowing abandoned mountain
  X.fillStyle = '#0f1622'; X.fillRect(-100, -100, W + 200, H + 200);
  rr(140, 120, 1000, 520, 14); fs('#182132', 4);
  lf_cashPile(640, 555, 18, 1.5, 0.38);
  a2_moth(880, 260, c.t, 44, 3);
  lf_tag(640, 104, '$3,300,000 ABANDONED', a2_u(c, 'million', 0.25, 0.9), 42, '#2c7a44');
}, { push: [1.0, 1.14], focus: [640, 440], hand: 1.5 });

def('left_behind:left_behind_cut2', c => {
  lf_lot(c.t);
  a2_moth(600, 110, c.t, 64, 5);
  // Silent deserted Econoline sitting alone under flickering sodium light
  lf_vanOpen(640, 600, 1.16, { open: true, cash: 0.68 });
  // Drifting night mist across empty tarmac
  X.fillStyle = 'rgba(140,165,205,.09)';
  X.fillRect(-100, 575 + Math.sin(c.t * 1.1) * 8, W + 200, 62);
}, { push: [1.0, 1.08], focus: [640, 460] });

def('left_behind:keys_cu', c => {
  // Tight insert on the dark ribbed steel floor of the van cab (in-world!)
  X.fillStyle = '#18202e'; X.fillRect(-100, -100, W + 200, H + 200);
  for (let gy = 80; gy < H; gy += 48) line(-100, gy, W + 100, gy, 5, '#111722');
  // Stray $20 bill beside loose gear
  a2_bill(315, 515, 1.25, -0.35);
  // Heavy brass vault keys + stolen VHS tapes resting right on the steel deck
  a2_keyRing(450, 375, 1.35, c.t);
  lf_vhs(825, 365, 1.22, 'CAM 01 · STOLEN');
  lf_vhs(855, 445, 1.22, 'CAM 03 · STOLEN');
  // Sweeping flashlight beam illuminating keys -> tapes on 'vault' -> 'tapes'
  const sweepA = lerp(-0.18, 0.16, ease(a2_u(c, 'stolen', 1.1, 0.7)));
  lf_flashlight(80, 340, sweepA, 1180, 0.28);
}, { push: [1.0, 1.09], focus: [640, 385], hand: 1.5 });

def('left_behind:gear_cu', c => {
  // Ribbed steel cab deck + sweeping beam onto Ghantt's holstered Loomis pistol
  X.fillStyle = '#18202e'; X.fillRect(-100, -100, W + 200, H + 200);
  for (let gy = 80; gy < H; gy += 48) line(-100, gy, W + 100, gy, 5, '#111722');
  a2_bill(885, 485, 1.35, 0.28);
  a2_pistol(640, 395, 1.82, -0.08, c.t);
  lf_flashlight(120, 290, 0.16, 1080, 0.3);
  lf_tag(640, 98, "GHANTT'S OWN WORK PISTOL", clamp(c.tc / 0.15), 38, '#c83b32');
}, { whipIn: 1, push: [1.0, 1.14], focus: [640, 395], hand: 1.8 });

// =========================================================================
// --- 30. morning_alarm (4 cuts — ZERO bullet cards!) ---
// =========================================================================
def('morning_alarm:vault_wide', c => {
  // Pure black handwritten Paper Billions beat card (first 2.3s), then snap into the bright stunned depot!
  if (c.tc < 2.3) { lf_blackCard(c, 'Sunday morning.', 'The vault is empty.', 0.35); return; }
  lf_vault(c.t, { empty: true });
  // Crisp bright morning fluorescent wash snapping in after the black card
  glow(640, 140, 680, 'rgba(225,242,255,A)', 0.28);
  // Police red/blue strobes washing through the depot loading bay
  const red = Math.sin(c.t * 10) > 0;
  glow(1060, 260, 340, red ? 'rgba(255,48,48,A)' : 'rgba(48,130,255,A)', 0.34);
  // Two stunned unnamed depot managers walking in & freezing at the empty cages!
  const enterU = ease(clamp((c.tc - 2.3) / 1.1));
  const m1x = lerp(240, 470, enterU);
  const m2x = lerp(1020, 765, enterU);
  shadowAt(m1x, 595, 92);
  lf_manager({ x: m1x, y: 595, s: 0.92, face: 1, walk: enterU < 0.9 ? 1 : 0, eyes: 'wide', mouth: 'o', t: c.t });
  shadowAt(m2x, 595, 92);
  lf_manager({ x: m2x, y: 595, s: 0.92, face: -1, walk: enterU < 0.9 ? 1 : 0, eyes: 'wide', pose: enterU > 0.85 ? 'handsUp' : 'stand', up: clamp((enterU - 0.85) * 6), t: c.t });
}, { whipIn: -1, push: [1.0, 1.08], focus: [620, 440], hand: 1.8 });

def('morning_alarm:phone_cu', c => {
  // Replaces static card with real vibrating wall phone + physical police dispatch pad stamped live!
  lf_desk(c.t);
  lf_shake(c, a2_at(c, 'missing', 0.72), 14, 0.3);
  // Real vibrating 1997 phone with ringing waves left
  lf_payphone(365, 385, 1.48, 1, c.t);
  // Physical police dispatch clipboard right
  rr(600, 175, 440, 420, 12); fs('#6b4a2e', 4);
  rr(750, 152, 140, 44, 8); fs('#9aa2b0', 3);
  rr(628, 208, 384, 360, 4); fs('#f5efe0', 2.5);
  bigText(820, 248, 'CHARLOTTE DISPATCH', 24, '#222', 'center', 'Anton');
  line(658, 272, 982, 272, 2.5, '#333');
  bigText(820, 316, 'REPORT: MISSING GUARD', 22, '#333', 'center', 'Hand');
  bigText(820, 358, 'NAME: DAVID GHANTT', 26, '#111', 'center', 'Anton');
  for (let i = 0; i < 3; i++) line(662, 415 + i * 28, 950 - i * 30, 415 + i * 28, 3, 'rgba(0,0,0,.22)');
  // Red rubber stamp slamming on 'missing'!
  const stU = a2_u(c, 'missing', 0.35, 0.7);
  stamp(820, 455, 'MISSING', stU, '#c83b32', -0.14, 56);
  // Reaching hand pulling back after stamping
  if (stU > -0.2 && stU < 1.2) {
    const retreat = ease(clamp((stU - 0.3) / 0.8));
    lf_hand(lerp(880, 1180, retreat), lerp(485, 680, retreat), 0.35, 1.0, '#1f2f52', '#c9d7e8', '#efc098');
  }
}, { push: [1.0, 1.06], focus: [640, 385], hand: 1.6 });

def('morning_alarm:lock_cu', c => {
  lf_vault(c.t, { empty: true });
  // Gleaming unscratched steel vault lock right-of-center
  const drawLock = () => {
    rr(680, 200, 310, 320, 14); fs('#5d6678', 4);
    a2_vaultLock(835, 360, 0.92, true, c.t);
    glint(745, 245, 0.85, c.t);
    glint(935, 455, 0.65, c.t + 1.2);
  };
  drawLock();
  // Live optical magnifier sweeping across the spotless bolt showing zero scratches
  const mx = lerp(740, 865, ease(clamp(c.u * 1.2)));
  const my = 365 + Math.sin(c.t * 2.2) * 24;
  lf_lensed(mx, my, 92, 1.5, drawLock);
  lf_mag(mx, my, 92, 0.65);
  // Unnamed depot manager staring in disbelief left (speech bubble OK — unnamed!)
  shadowAt(385, 610, 108);
  lf_manager({ x: 385, y: 610, s: 1.05, face: 1, eyes: 'wide', mouth: 'o', t: c.t });
  lf_bub(345, 290, 'Nobody broke in.', a2_u(c, 'forced', 0.25, 0.3), 395, 420);
  lf_tag(640, 94, 'ZERO FORCED ENTRY', a2_u(c, 'zero', 0.25, 0.05), 36, '#2c7a44');
}, { push: [1.0, 1.09], focus: [660, 370], hand: 1.5 });

def('morning_alarm:road_wide', c => {
  lf_road(c.t, { dawn: true, police: true, policeX: 1020 });
  // Open abandoned white Econoline with $3.3M untouched
  lf_vanOpen(640, 585, 1.1, { open: true, cash: 0.68 });
  // Two unnamed police officers standing guard beside the taped-off van
  shadowAt(320, 595, 86);
  lf_officer({ x: 320, y: 595, s: 0.86, face: 1, t: c.t });
  shadowAt(980, 595, 86);
  lf_officer({ x: 980, y: 595, s: 0.86, face: -1, t: c.t });
  // Yellow fluttering POLICE LINE tape across foreground stakes
  const wave = Math.sin(c.t * 4) * 8;
  X.save(); X.strokeStyle = '#f2cc3a'; X.lineWidth = 14;
  X.beginPath(); X.moveTo(-40, 650); X.quadraticCurveTo(640, 668 + wave, 1320, 646); X.stroke();
  X.restore();
  bigText(640, 658 + wave * 0.5, 'POLICE LINE · DO NOT CROSS · POLICE LINE', 15, INK, 'center', 'Anton');
  lf_tag(640, 96, 'MOORS CHAPEL ROAD · $3.3M INTACT', a2_u(c, 'moors', 0.3, 0.05), 32, '#2c7a44');
}, { whipIn: 1, push: [1.0, 1.07], focus: [640, 440], hand: 1.4 });

// =========================================================================
// --- 31. fbi_watches_tape (5 cuts — OTS CRT PAYOFF & LIVE CORKBOARD!) ---
// =========================================================================
def('fbi_watches_tape:vcr_screen', c => {
  lf_fbi(c.t);
  // Steel depot VCR security rack brought in for federal inspection
  rr(520, 145, 360, 355, 10); fs('#252b38', 4);
  for (let i = 0; i < 3; i++) {
    rr(546, 172 + i * 106, 308, 86, 6); fs('#161b26', 2.5);
    if (i === 0) lf_vhs(700, 215, 0.85, 'CAM 02 · FOUND');
    else bigText(700, 215 + i * 106, 'EMPTY SLOT', 18, '#556074', 'center', 'Anton');
  }
  // Two unnamed FBI agents inspecting the rack with a flashlight cone!
  shadowAt(340, 610, 98);
  lf_fbiAgent({ x: 340, y: 610, s: 0.96, face: 1, pose: 'point', t: c.t });
  lf_flashlight(415, 455, -0.45, 420, 0.25);
  shadowAt(985, 610, 94);
  lf_fbiAgent({ x: 985, y: 610, s: 0.92, face: -1, t: c.t });
}, { push: [1.0, 1.08], focus: [660, 350], hand: 1.5 });

def('fbi_watches_tape:fbi_watches_tape_cut1', c => {
  lf_desk(c.t);
  X.save(); lf_glide(c, [590, 380, 1.08], [660, 360, 0.98]);
  // Dark-suited FBI hand sliding the missed cassette into the warm lamp pool
  const sl = ease(a2_u(c, 'find', 0.75, 0.75));
  const vx = lerp(980, 640, sl);
  lf_vhs(vx, 385, 1.78, 'CAM 02 · BAY');
  if (sl < 0.92) lf_hand(vx + 165, 405, Math.PI * 0.48, 1.15, '#222836', '#eef0f4', '#efc098');
  glint(vx - 85, 315, 0.85, c.t);
  // Yellow evidence tag clicking next to the tape on 'missed'
  const etU = easeOutBack(clamp(a2_u(c, 'missed', 0.35, 2.2)));
  if (etU > 0) {
    X.save(); X.translate(880, 265); X.rotate(0.12); X.scale(etU, etU);
    rr(-96, -34, 192, 68, 6); fs('#f2d04e', 3);
    bigText(0, 0, 'EXHIBIT A', 28, INK, 'center', 'Anton');
    X.restore();
  }
  X.restore();
}, { push: [1.0, 1.03] });

def('fbi_watches_tape:vcr_hand', c => {
  room(720, '#182030', '#121824', false);
  const pressU = ease(a2_u(c, 'play', 0.35, 0.3));
  const playing = pressU > 0.65;
  lf_shake(c, a2_at(c, 'play', 0.35), 7, 0.2);
  const secs = playing ? Math.min(59, Math.floor((c.t - a2_at(c, 'play', 0.35)) * 18)) : 0;
  a2_vcrDeck(640, 355, 1.32, {
    code: playing ? `00:00:${String(secs).padStart(2, '0')}` : '00:00:00',
    playDown: playing,
    playOn: playing
  });
  // Dark-suited FBI hand reaching smoothly up to press the green PLAY button!
  const hx = lerp(740, 588, pressU);
  const hy = lerp(655, 438, pressU);
  lf_hand(hx, hy, -0.15, 1.05, '#222836', '#eef0f4', '#efc098');
}, { push: [1.0, 1.09], focus: [640, 375], hand: 1.5 });

def('fbi_watches_tape:monitor_cu', c => {
  // Over-the-shoulder cinematic payoff: blurred FBI agent watching green CCTV footage of Ghantt!
  room(530, '#121a26', '#18202c');
  // Glowing green phosphor wash onto the dark office
  glow(670, 355, 420, 'rgba(72,235,135,A)', 0.2);
  // Clunky CRT desk monitor center-right playing the live CCTV footage of Ghantt
  const mins = 42 + Math.floor(c.tc * 3);
  a2_crtMonitor(670, 355, 590, 385, c.t, () => {
    // Inside green CCTV bay: Ghantt carrying & stacking cash cubes right in front of lens!
    lf_vanOpen(135, 145, 0.82, { open: true, cash: 0.9 });
    const gx = lerp(-210, -25, (c.t * 0.55) % 1);
    lf_ghantt({
      x: gx, y: 145, s: 0.85, face: 1, walk: 1, pose: 'carry', mouth: 'smile',
      hold: (hx, hy) => lf_cashCube(hx - 18, hy - 26, 52, 42, 0.22),
      t: c.t
    });
  }, `00:${String(mins % 60).padStart(2, '0')}:18`);
  // Blurred foreground over-the-shoulder FBI silhouette left
  lf_ots(185, 515, 1.65, '#0e131e');
  // Crisp unnamed FBI agent standing right lip-syncing live to banter audio (speech bubble OK — unnamed!)
  if (c.speaker === 'COP') window._pbHideBanter = true;
  shadowAt(1105, 625, 96);
  lf_fbiAgent({ x: 1105, y: 625, s: 0.96, face: -1, eyes: 'sly', mouth: lf_talk(c, 'COP', 'o'), t: c.t });
  lf_bub(1095, 185, 'Mystery solved.', a2_u(c, 'video', 0.25, 0.9), 1102, 428);
  lf_tag(640, 38, 'AN INSTRUCTIONAL VIDEO', a2_u(c, 'instructional', 0.28, 0.05), 34, '#2c7a44');
}, { push: [1.0, 1.11], focus: [670, 355], hand: 1.6 });

def('fbi_watches_tape:board_blank', c => {
  // Live FBI evidence corkboard lifted ~60px so 3rd polaroid & WHO HELPED? stay completely above y = 420 (clear of COP banter)!
  room(500, '#1e2636', '#333946');
  rr(180, 14, 920, 376, 8); fs('#946e48', 4);
  rr(194, 28, 892, 348, 4); fs('#a67e56', 0);
  glow(640, 125, 320, 'rgba(255,225,160,A)', 0.16);
  // Center pinned Polaroid of Suspect #1: David Ghantt
  photo(640, 195, 206, 222, (px, py) => {
    X.fillStyle = '#243a62'; X.fillRect(-100, -130, 200, 260);
    lf_bust(0, -18, 0.85, LF_CAST.ghantt, { face: 1, eyes: 'dot', t: c.t });
  }, -0.02, 'DAVID GHANTT');
  pin(640, 90, '#2c7a44');
  // Left pinned blank Polaroid: WHERE IS HE?
  const whereU = a2_u(c, 'where', 0.45, 1.2);
  photo(325, 212, 182, 194, () => {
    X.fillStyle = '#232a38'; X.fillRect(-90, -110, 180, 220);
    bigText(0, -24, '?', 94, '#ff463c', 'center', 'Anton');
  }, -0.06, 'LOCATION?');
  // Right pinned blank Polaroid: WHO HELPED?
  const whoU = a2_u(c, 'who', 0.45, 2.2);
  photo(955, 212, 182, 194, () => {
    X.fillStyle = '#232a38'; X.fillRect(-90, -110, 180, 220);
    bigText(0, -24, '??', 88, '#ff463c', 'center', 'Anton');
  }, 0.05, 'PARTNERS?');
  // Live-drawing red yarn connecting SUSPECT #1 to both unknowns on exact spoken words!
  lf_pinYarn(640, 90, 325, 122, whereU, '#e03c34');
  lf_pinYarn(640, 90, 955, 122, whoU, '#e03c34');
  lf_tag(325, 374, 'WHERE IS HE?', whereU, 28, '#c83b32');
  lf_tag(955, 374, 'WHO HELPED?', whoU, 28, '#c83b32');
}, { push: [0.98, 1.06], focus: [640, 215] });
