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
function a2_crtMonitor(x, y, w, h, t, drawFeed, timecode = '00:42:18', osd = '▶ PLAY  CAM 02') {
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
  bigText(-w / 2 + 18, -h / 2 + 24, osd, 20, osd.startsWith('●') ? '#ff6a5a' : '#8cf8aa', 'left', 'Anton');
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
  // Most of it is in twenties: a green tape tag lands on the packed bay on 'twenty'
  lf_tag(640, 96, 'MOSTLY $20 BILLS', a2_u(c, 'twenty', 0.3, 0.3), 36, '#2c7a44');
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
  // FACT CHECK 24 Nov: the haul (~1 ton) is ABOUT AS HEAVY AS a small car, never heavier. Seesaw wobbles, then settles LEVEL on 'pounds'.
  a2_weighRoom(c.t);
  const tLand = c.start + 0.32, d = c.t - tLand;
  const fall = ease(clamp((c.tc - 0.02) / 0.3));
  lf_shake(c, tLand, 14, 0.32);
  const levelK = ease(a2_u(c, 'pounds', 0.35, 1.2));
  // before the block lands the lone car tips its end down; after landing a damped wobble, forced level on 'pounds'
  let tilt = d < 0 ? 0.16 : 0.16 * Math.exp(-2.4 * d) * Math.cos(8.5 * d);
  tilt *= (1 - levelK);
  a2_seesaw(640, 560, tilt, c.t,
    (x, y) => {   // left end: the green one-ton block dropping in
      const dy = lerp(-430, 0, fall);
      const sq = d > 0 && d < 0.25 ? 1 - 0.12 * Math.sin(d / 0.25 * Math.PI) : 1;
      X.save(); X.translate(x, y + dy); X.scale(1 / sq, sq);
      lf_cashCube(-110, -150, 220, 150, 0.3);
      rr(-84, -100, 168, 40, 10); fs('#141c28', 2.8);
      bigText(0, -80, '2,000+ LBS', 24, '#fff', 'center', 'Anton');
      X.restore();
    },
    (x, y) => {   // right end: a small parked car
      car(x, y, 1.25, -1, '#c0503a');
    });
  // equals tag pops once it is level
  lf_tag(640, 96, '= ONE SMALL CAR', a2_u(c, 'pounds', 0.3, 1.2), 36, '#2c7a44');
}, { whipIn: 1, push: [1.0, 1.035], focus: [640, 430], hand: 1.6 });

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
  // once set, the time lock runs: a thin second hand ticks round and the bezel glints as it passes (never a still dial)
  if (turn > 0.98) {
    const sec = Math.floor(c.t * 2) / 2 + ease(clamp((c.t * 2 % 1) / 0.25)) * 0.5, sa = sec * Math.PI / 15 - Math.PI / 2;
    line(640, 375, 640 + Math.cos(sa) * 110, 375 + Math.sin(sa) * 110, 3, INK); circ(640 + Math.cos(sa) * 110, 375 + Math.sin(sa) * 110, 6); fs('#c83b32', 2);
    glow(640 + Math.cos(sa) * 160, 375 + Math.sin(sa) * 160, 60, 'rgba(255,240,190,A)', 0.35);
  }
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

// ---------- 25 Nov continuity: one road, one lot, one transfer blocking ----------
// The drive out is the forest road (lf_road) everywhere. Its street dressing (two lamps + a traffic light on a wire) is
// drawn by this one helper; `off` scrolls it for the tracking shot so it slides away instead of vanishing.
function a2_streetDressing(t, off = 0) {
  X.save(); X.translate(-off, 0);
  streetLamp(340, 442, t); streetLamp(960, 442, t);
  a2_moth(295, 118, t, 44, 3); a2_moth(915, 118, t, 44, 3);
  a2_trafficLight(640, 175, 0.95, 'green', t);
  X.restore();
}
// The lot (side view, same camera spot for every angle): van parks left, Chambers + two helpers in the middle,
// Chambers' grey sedan right, the helpers' purple car parked at the back right, idling.
const A2_LOT = { van: 260, vanY: 575, steve: 520, helpA: 670, helpB: 820, sedan: 965, purple: [1165, 520, 0.62] };
function a2_lotBack(t) {
  // sky + asphalt carried past the frame edges so zoomed / panned angles never show a black band
  X.fillStyle = '#0d1322'; X.fillRect(-600, -400, W + 1200, 830); X.fillStyle = '#222733'; X.fillRect(-600, 430, W + 1200, 700);
  lf_lot(t, { sign: true }); a2_moth(600, 110, t, 60, 4);
}
function a2_purpleCar(t, o = {}) {
  const [x, y, s] = A2_LOT.purple;
  for (let i = 0; i < 3; i++) { const eu = (t * 0.9 + i * 0.33) % 1; circ(x - 100 * s - eu * 40, y - 8 - eu * 26, 4 + eu * 10); fs(`rgba(190,200,215,${(0.2 * (1 - eu)).toFixed(2)})`, 0); }
  lf_sedanTrunk(x, y, s, { lid: o.lid ?? 0.92, col: '#5a4f62', cash: o.cash || 0 });
}
function a2_parkedVan(t, vx = A2_LOT.van, spin = 0) {
  lf_flashlight(vx + 140, 495, 0.05, 520, 0.28);
  van(vx, A2_LOT.vanY, 0.96, 1, { sag: 0.48, lights: 1, tail: 1, spin });
}
function a2_lotCrew(c, o = {}) {
  const L = A2_LOT, look = !!o.look, f = look ? -1 : 1;
  shadowAt(L.steve, 602, 92);
  lf_steve({ x: L.steve, y: 600, s: 0.92, face: f, pose: o.stevePose || (look ? 'wave' : 'stand'), eyes: look ? 'wide' : 'down', mouth: o.smile ? 'smile' : undefined, t: c.t });
  shadowAt(L.helpA, 602, 84);
  a2_helper({ x: L.helpA, y: 600, s: 0.86, face: f, col: '#3e4a5e', t: c.t });
  shadowAt(L.helpB, 602, 84);
  a2_helper({ x: L.helpB, y: 600, s: 0.86, face: o.helpBPoint ? 1 : f, pose: o.helpBPoint ? 'point' : 'stand', t: c.t + 0.7 });
}
// The transfer (transfer_chaos): the same lot, van open on the left, Ghantt by its doors, the masked helper running
// bundles to the car and back, Chambers at the sedan's trunk tossing them in. Every angle draws this one world.
function a2_transferWorld(c, o = {}) {
  const t = c.t;
  a2_lotBack(t);
  a2_purpleCar(t, { cash: 6 });
  lf_vanOpen(295, 595, 0.88, { open: true, cash: 0.92, sag: 10 });
  // the sedan: rear swells & bounces while it is stuffed (o.slam: Chambers forcing the lid down, it springs back)
  const pump = Math.sin(t * 9) * 0.5 + 0.5, bounceY = Math.abs(Math.sin(t * 7.5)) * 7;
  const slamU = (t * 1.35) % 1, slamLid = 0.25 + 0.62 * Math.abs(Math.cos(slamU * Math.PI));
  X.save(); X.translate(980, 600 + (o.slam ? (slamLid < 0.4 ? 8 : 0) : bounceY));
  const su = o.su ?? 0.5;
  X.scale(0.88 * (1 + 0.05 * su + pump * 0.03), 0.88 * (1 + 0.08 * su + pump * 0.045));
  lf_sedanTrunk(0, 0, 1, { lid: o.slam ? slamLid : 0.92 + pump * 0.14, cash: o.slam ? 16 : 10 + Math.floor(su * 8) });
  X.restore();
  lf_hose([[330, 455], [475, 175], [640, 145], [800, 175], [895, 495]], t, true);
  if (!o.noGhantt) {
    shadowAt(515, 602, 86);
    lf_ghantt({ x: 515 + Math.sin(t * 8) * 6, y: 602, s: 0.85, face: 1, pose: 'carry', sweat: 1, eyes: o.ghanttEyes, hold: (hx, hy) => lf_billStack(hx, hy, 0.9), t });
  }
  // masked helper: runs to the car with a brick, jogs back empty-handed (ping-pong, never jumps back)
  const hc = (t * 0.7) % 1, out = hc < 0.5, hu = out ? hc / 0.5 : (hc - 0.5) / 0.5, hxw = lerp(600, 700, out ? ease(hu) : 1 - ease(hu));
  shadowAt(hxw, 602, 84);
  a2_helper({ x: hxw, y: 602, s: 0.84, face: out ? 1 : -1, walk: 1, pose: out ? 'carry' : 'stand', sweat: 1, hold: out ? (hx, hy) => lf_cashCube(hx - 20, hy - 22, 48, 36, 0.2) : undefined, t });
  // Chambers at the trunk: catch, then heave (one toss every 0.72 s)
  const tossU = (t / 0.72) % 1;
  shadowAt(800, 602, 86);
  lf_steve({ x: 800, y: 602, s: 0.85, face: 1, pose: o.slam ? 'point' : (tossU < 0.5 ? 'carry' : 'point'), sweat: 1, eyes: 'wide', hold: (hx, hy) => { if (tossU < 0.5 && !o.slam) lf_billStack(hx, hy, 0.95); }, t });
  if (!o.slam) lf_billStack(lerp(850, 935, tossU), 470 - Math.sin(tossU * Math.PI) * 105, 0.95, '#e8c448', 0.16);
  for (let i = 0; i < 4; i++) { const bu = (t * 1.5 + i * 0.25) % 1; a2_bill(960 + Math.sin(bu * 6 + i) * 70, 440 - bu * 95 + bu * bu * 120, 0.7, bu * 4 + i); }
}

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
  a2_streetDressing(c.t, 0);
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
  // 25 Nov: the same lamps + traffic light the van just crossed, sliding away left as the camera tracks it
  a2_streetDressing(c.t, 520 + c.tc * 190);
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
  a2_lotBack(c.t);
  // 25 Nov: the one lot layout (A2_LOT): purple car idling at the back, crew waiting, grey sedan right, van parks left
  a2_purpleCar(c.t);
  // Heavy Ford Econoline rolling smoothly into its spot on the left (sag = 0.48!)
  const pull = ease(clamp(c.u * 1.15));
  a2_parkedVan(c.t, lerp(-260, A2_LOT.van, pull), pull < 0.96 ? c.t * 7 : 0);
  lf_sedanTrunk(A2_LOT.sedan, 598, 0.92, { lid: 0.92 + 0.08 * Math.sin(c.t * 2 + 1), cash: 0 });
  a2_lotCrew(c);
  lf_tag(640, 92, 'NORTHWEST CHARLOTTE · NIGHT', a2_u(c, 'northwest', 0.3, 1.9), 32);
}, { cam: c => ({ x: lerp(30, -25, ease(c.u)), y: 0, z: lerp(1.0, 1.07, ease(c.u)), rot: 0 }), hand: 1.5 });

def('lot_arrival:lot_sign', c => {
  a2_lotBack(c.t);
  // Crew waiting below in the lot: Chambers and two faceless unnamed helpers beside open trunks (Campbell is NOT sourced at the lot)
  // 25 Nov: same marks as lot_wide / crew_wait / crew_mid (A2_LOT); the van sits where it parked
  a2_purpleCar(c.t);
  a2_parkedVan(c.t);
  lf_sedanTrunk(A2_LOT.sedan, 598, 0.92, { lid: 0.92 + 0.08 * Math.sin(c.t * 2 + 1), cash: 0 });
  a2_lotCrew(c);
}, {
  // Crane pan starting high on the REYNOLDS & REYNOLDS sign and drifting down to the waiting crew
  cam: c => {
    // 25 Nov: the crane lands on the crew before the cut (no heads cropped at the bottom of the last frame)
    const cT = a2_at(c, 'chambers', 3.0), down = ease(clamp((c.t - cT) / Math.max(0.4, Math.min(1.4, c.start + c.dur - cT - 0.1))));
    return { x: lerp(220, 0, down), y: lerp(250, -18, down), z: lerp(1.32, 1.04, down), rot: 0 };
  },
  hand: 1.4
});

def('lot_arrival:crew_mid', c => {
  // 25 Nov: the whole lot again on the same marks (wider than crew_wait, so a clear size change): van parked left,
  // Chambers waving it in, the far helper pointing the driver to the open trunk, purple car still idling at the back
  a2_lotBack(c.t);
  a2_purpleCar(c.t);
  a2_parkedVan(c.t);
  const pop = ease(a2_u(c, 'open', 0.45, 1.0));
  lf_sedanTrunk(A2_LOT.sedan, 598, 0.92, { lid: 0.92 + 0.08 * Math.sin(c.t * 2 + 1) + 0.08 * Math.sin(pop * Math.PI), cash: 0 });
  a2_lotCrew(c, { look: true, smile: true, helpBPoint: pop > 0.05 });
}, { push: [1.0, 1.06], focus: [640, 450], hand: 1.8 });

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
  // 25 Nov: every transfer_chaos angle draws the same world (a2_transferWorld): van open left, Ghantt at its doors,
  // the masked helper running bricks to the car, Chambers at the trunk, the grey sedan swelling on the right
  a2_transferWorld(c, { su: ease(c.u) });
}, { whipIn: 1, push: [1.0, 1.07], focus: [640, 480], hand: 3.2 });

def('transfer_chaos:transfer_chaos_cut1', c => {
  // Same world, closer on the trunk end; impact shake every time Chambers' bundle slams into the trunk
  const beat = Math.floor(c.t / 0.72);
  lf_shake(c, beat * 0.72 + 0.6, 12, 0.22);
  X.save(); lf_cam(632, 470, 1.3);   // keeps the whole REYNOLDS sign in frame
  a2_transferWorld(c, { su: 1 });
  X.restore();
}, { push: [1.0, 1.08], focus: [720, 480], hand: 3.5 });

def('transfer_chaos:trunk_cu', c => {
  // Same world, tight on the trunk: Chambers forces the lid down, it springs back up (shake on every slam);
  // the masked helper keeps running bricks in on the left
  const bounceNum = Math.floor(c.t * 1.35);
  lf_shake(c, (bounceNum + 0.32) / 1.35, 18, 0.26);
  X.save(); lf_cam(960, 470, 1.55);
  a2_transferWorld(c, { su: 1, slam: true });
  // Loose $20 bills bursting up and right out of the trunk (clear of Chambers on the left)
  const cycle = (c.t * 1.35) % 1;
  for (let i = 0; i < 6; i++) {
    const bu = (cycle + i * 0.16) % 1;
    a2_bill(930 + bu * (80 + (i % 3) * 46), 470 - Math.sin(bu * Math.PI) * (90 + (i % 2) * 30) - bu * 26, 0.6, bu * 4.5 + i * 0.7);
  }
  X.restore();
  lf_bub(290, 150, '!', a2_u(c, 'fill', 0.25, 0.3), 370, 262, 'shout');   // Chambers (named) reacts; no invented words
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
  // Same world, soft behind Ghantt (who stands at the van's doors, facing the car): the open van behind him on the left,
  // the helper and Chambers still loading on the right
  lf_dof(3.5, () => { X.save(); lf_cam(472, 430, 1.6); a2_transferWorld(c, { su: 1, noGhantt: true }); X.restore(); shade(0.12); });
  // Tight lf_bust reaction close-up of stunned Ghantt holding a brick with nowhere to put it!
  lf_bust(700, 410, 1.85, LF_CAST.ghantt, {
    face: 1, eyes: 'wide', mouth: 'o', sweat: 1, t: c.t,
    arms: sh => {
      line(-34, sh + 16, 44, sh + 46, 11, '#243a62');
      line(38, sh + 16, 86, sh + 44, 11, '#243a62');
      lf_cashCube(24, sh + 8, 92, 68, 0.22);
    }
  });
}, { whipIn: -1, push: [1.0, 1.08], focus: [640, 410], hand: 3.0 });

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
  // 25 Nov continuity: officer B gets out of patrol car 1's far door and walks BEHIND the van (drawn before it, a step further
  // back) to his spot left of it, arriving at tc 3.0 of this 3.44 s cut (no later cut shows him there)
  const bw = clamp((c.tc - 0.4) / 2.6), bxw = lerp(1125, 320, bw);
  const byw = bxw > 860 ? lerp(590, 565, (1125 - bxw) / 265) : bxw > 420 ? 565 : lerp(595, 565, (bxw - 320) / 100);
  shadowAt(bxw, byw, 86);
  lf_officer({ x: bxw, y: byw, s: 0.86, face: bw < 1 ? -1 : 1, walk: bw > 0 && bw < 1 ? c.tc * 7 : 0, t: c.t });
  // Open abandoned white Econoline with $3.3M untouched
  lf_vanOpen(640, 585, 1.1, { open: true, cash: 0.68 });
  // 25 Nov continuity: officer A has just stepped out of patrol car 1 (it rolled in on the cut before) and walks to his spot
  const aw = clamp(c.tc / 0.9), ax = lerp(1085, 980, ease(aw));
  shadowAt(ax, 595, 86);
  lf_officer({ x: ax, y: 595, s: 0.86, face: -1, walk: aw < 1 ? c.tc * 7 : 0, t: c.t });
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
  const back = ease(clamp((c.t - a2_at(c, 'play', 0.35) - 0.45) / 0.7));   // the finger lets go and the hand withdraws
  const hx = lerp(lerp(740, 588, pressU), 760, back);
  const hy = lerp(lerp(655, 438, pressU), 760, back);
  lf_hand(hx, hy, -0.15, 1.05, '#222836', '#eef0f4', '#efc098');
  if (playing) glow(640, 300, 260 + 30 * Math.sin(c.t * 11), 'rgba(110,255,160,A)', 0.10 + 0.05 * Math.sin(c.t * 23));   // tape picture flicker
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
  lf_bub(1095, 185, '!', a2_u(c, 'video', 0.25, 0.9), 1102, 428);
  lf_tag(640, 38, 'AN INSTRUCTIONAL VIDEO', a2_u(c, 'instructional', 0.28, 0.05), 34, '#2c7a44');
}, { push: [1.0, 1.11], focus: [670, 355], hand: 1.6 });

def('fbi_watches_tape:board_blank', c => {
  // Live FBI evidence corkboard lifted ~60px so 3rd polaroid & WHO HELPED? stay completely above y = 420 (clear of COP banter)!
  room(500, '#1e2636', '#333946');
  rr(180, 14, 920, 376, 8); fs('#946e48', 4);
  rr(194, 28, 892, 348, 4); fs('#a67e56', 0);
  glow(640, 125, 320, 'rgba(255,225,160,A)', 0.16);
  if (typeof lf_fbiOfficeLife === 'function') lf_fbiOfficeLife(c.t);   // 25 Nov: same bullpen doorway as lf_fbi (angles/life/fbi_office.js)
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

// =========================================================================
// --- 24 Nov 2026: NEW ANGLES (17) + shared local helpers (prefix a2_) ---
// =========================================================================
// nth spoken occurrence of a word inside this cut (fallback: cut start + fb)
function a2_atN(c, word, n = 1, fb = 0.12) {
  let from = c.start, wt = 1e9;
  for (let i = 0; i < n; i++) {
    wt = c.w(word, from);
    if (wt >= 1e8 || wt > c.start + c.dur + 0.08) return c.start + fb;
    from = wt + 0.03;
  }
  return wt;
}
// Faceless, unnamed helper: the shared helper rig drawn as a dark silhouette (still breathes, blinks, walks)
function a2_helper(o) {
  // pure shadow figure with a warm sodium rim on the lamp side: no face, no uniform, never a cop cap
  X.save(); X.filter = 'brightness(0.08) drop-shadow(3px -3px 0 rgba(255,180,90,.45))';
  lf_helper(Object.assign({ hair: 'short', hairCol: '#222' }, o));
  X.restore();
}
// Neutral weigh-room stage for the car comparison (side view, spot-lit)
function a2_weighRoom(t) {
  room(600, '#1c2940', '#27344a', false);
  for (let gx = -40; gx < W + 40; gx += 64) line(gx, -100, gx, 600, 1.5, 'rgba(140,190,240,.07)');
  for (let gy = 40; gy < 600; gy += 64) line(-100, gy, W + 100, gy, 1.5, 'rgba(140,190,240,.07)');
  line(-100, 600, W + 100, 600, 4, INK);
  const fl = 0.9 + 0.1 * Math.sin(t * 7) * Math.sin(t * 2.3);
  glow(640, 330, 520, 'rgba(255,236,190,A)', 0.22 * fl);
  lf_dust(t, 14);
}
// Seesaw: fulcrum at (x, y), plank rotated by tilt; leftFn/rightFn draw on the plank ends (local coords, y = plank top)
function a2_seesaw(x, y, tilt, t, leftFn, rightFn) {
  shadowAt(x, y + 40, 520, 0.28);
  poly([[x - 70, y + 40], [x + 70, y + 40], [x, y - 52]]); fs('#b68c3a', 3.5);
  circ(x, y - 52, 13); fs('#e8c266', 3);
  X.save(); X.translate(x, y - 64); X.rotate(tilt);
  rr(-430, -6, 860, 24, 8); fs('#8a5a34', 3.5);
  line(-420, 0, 420, 0, 2, 'rgba(255,255,255,.18)');
  // spirit level in the middle: the bubble centres when the plank is level
  rr(-70, -26, 140, 22, 8); fs('#e9e4d4', 2.5);
  rr(-24, -22, 48, 14, 6); fs('#bfe86a', 1.5);
  const bx = clamp(-tilt * 260, -40, 40);
  ell(bx, -15, 8, 5); fs('#f7ffe0', 1.5);
  line(-10, -24, -10, -6, 1.5); line(10, -24, 10, -6, 1.5);
  if (leftFn) leftFn(-300, -6);
  if (rightFn) rightFn(300, -6);
  X.restore();
}

// ---------- sat_shift:staff_exit — two unnamed workers wave goodbye, the side door swings shut ----------
def('sat_shift:staff_exit', c => {
  room(476, '#222b3d', '#343c4c');
  for (let i = -4; i < 16; i++) line(i * 110, 476, i * 165 - 320, 720, 2, 'rgba(0,0,0,.16)');
  X.fillStyle = '#182030'; X.fillRect(-200, 458, W + 400, 20);
  const fl = Math.sin(c.t * 43) > 0.93 ? 0.55 : 1;
  for (const lx of [300, 760]) { rr(lx - 80, 36, 160, 16, 4); fs(lx === 760 && fl < 1 ? '#8fa0b5' : '#e6f2ff', 2.5); glow(lx, 85, 230, 'rgba(180,220,255,A)', 0.17 * (lx === 760 ? fl : 1)); }
  // punch clock + time-card rack on the left wall
  rr(60, 240, 116, 150, 8); fs('#c9c2ae', 3);
  clock(118, 296, 36, 6, 2 + c.tc * 3);
  rr(80, 346, 76, 26, 4); fs('#2d3546', 2);
  rr(196, 224, 96, 190, 6); fs('#5d6678', 3);
  for (let r = 0; r < 6; r++) { rr(204, 234 + r * 30, 80, 22, 2); fs('#3a4254', 1.5); if (r !== 2) { rr(218, 226 + r * 30, 22, 26, 1); fs('#f1e6c8', 1.5); } }
  // door opening onto the dusk car park
  const dx0 = 880, dx1 = 1040, dy0 = 244, dy1 = 476;
  X.save(); rr(dx0, dy0, dx1 - dx0, dy1 - dy0, 2); X.clip();
  const g = X.createLinearGradient(0, dy0, 0, dy1); g.addColorStop(0, '#3a3466'); g.addColorStop(0.7, '#d9825a'); g.addColorStop(1, '#7a5a52');
  X.fillStyle = g; X.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  X.fillStyle = '#2a2236'; X.fillRect(dx0, 420, dx1 - dx0, 60);
  car(1000 + Math.sin(c.t * 0.3) * 2, 450, 0.5, -1, '#4a5a70');
  glow(930, 400, 60, 'rgba(255,190,90,A)', 0.4 + 0.08 * Math.sin(c.t * 9));
  X.restore();
  rr(dx0 - 10, dy0 - 10, dx1 - dx0 + 20, dy1 - dy0 + 10, 3); fs(null, 6); X.strokeStyle = '#5d6678'; X.lineWidth = 8; X.stroke();
  // red EXIT lamp
  rr(916, 196, 88, 32, 5); fs('#3a1416', 2.5);
  bigText(960, 213, 'EXIT', 22, '#ff5a48', 'center', 'Anton');
  glow(960, 212, 80, 'rgba(255,70,55,A)', 0.4 + 0.1 * Math.sin(c.t * 3));
  // the two workers: wave back at Ghantt, then turn and walk out through the door
  const tSlam = a2_at(c, 'ghantt', 1.3), tGo = c.start + 0.5;
  X.save(); X.beginPath(); X.rect(-200, -200, dx1 + 200, 1100); X.clip();
  const ws = [
    { x0: 820, col: '#5a6b4e', col2: '#e8e4d6', hair: 'curly', hairCol: '#3a2a1e', skin: '#c99a74', legCol: '#2a3240', seed: 3 },
    { x0: 930, col: '#7a5a3c', col2: '#f0ead8', hair: 'bald', glasses: 1, skin: '#f0c8a0', legCol: '#2a2f3a', seed: 9 }];
  for (const w of ws) {
    const go = c.t > tGo, x = go ? w.x0 + (c.t - tGo) * 230 : w.x0;
    if (x < dx1 + 90) { shadowAt(x, 478, 64, 0.3); person(Object.assign({}, w, { x, y: 478, s: 0.74, face: go ? 1 : -1, walk: go ? 1 : 0, pose: go && c.t > tGo + 0.25 ? 'stand' : 'wave', mouth: 'smile', t: c.t })); }
  }
  X.restore();
  // the door panel swings shut from its left hinge and slams on 'ghantt'
  const k = ease(clamp((c.t - (tSlam - 0.32)) / 0.32));
  const bounce = c.t > tSlam ? Math.exp(-9 * (c.t - tSlam)) * Math.sin((c.t - tSlam) * 30) * 0.04 : 0;
  const kk = clamp(k - Math.abs(bounce)), pw = (dx1 - dx0) * kk;
  poly([[dx0, dy0], [dx0 + pw, dy0 - 18 * (1 - kk)], [dx0 + pw, dy1 + 18 * (1 - kk)], [dx0, dy1]]); fs('#4a5568', 3);
  if (kk > 0.5) { rr(dx0 + pw - 30, 350, 12, 26, 4); fs('#c9a24a', 2); rr(dx0 + 20, 300, pw - 50, 14, 4); fs('#38404e', 2); }
  lf_shake(c, tSlam, 10, 0.3);
  if (c.t > tSlam && c.t < tSlam + 0.6) { const pu = (c.t - tSlam) / 0.6; for (let i = 0; i < 5; i++) { circ(dx0 + 20 + i * 30, 470 - pu * 30, 6 + pu * 16); fs(`rgba(190,200,215,${(0.35 * (1 - pu)).toFixed(2)})`, 0); } }
  // Ghantt in the foreground: waves them off, then the sly look once he is alone
  shadowAt(480, 616, 104);
  lf_ghantt({ x: 480, y: 616, s: 0.96, face: 1, pose: c.t < tSlam - 0.2 ? 'wave' : 'stand', eyes: c.t > tSlam ? 'sly' : 'dot', mouth: c.t > tSlam ? 'smile' : '', t: c.t });
  lf_dust(c.t, 10);
}, { push: [1.0, 1.035], focus: [760, 400], hand: 1.2 });

// ---------- sat_shift:window_cu — an intact depot window; red X slashes a dotted crack outline ----------
def('sat_shift:window_cu', c => {
  room(720, '#232c3e', '#1d2432', false);
  for (let r = 0; r < 14; r++) { line(-100, 40 + r * 56, W + 100, 40 + r * 56, 2, 'rgba(0,0,0,.2)'); for (let x = (r % 2) * 70 - 70; x < W + 100; x += 140) line(x, 40 + r * 56, x, 96 + r * 56, 2, 'rgba(0,0,0,.15)'); }
  const wx = 340, wy = 110, ww = 600, wh = 420, cx = 640, cy = 320;
  rr(wx - 34, wy - 34, ww + 68, wh + 68, 10); fs('#5d6678', 4);
  rr(wx - 50, wy + wh + 30, ww + 100, 30, 6); fs('#6c7586', 3);
  X.save(); rr(wx, wy, ww, wh, 4); X.clip();
  const g = X.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#24264e'); g.addColorStop(0.75, '#b8665a'); g.addColorStop(1, '#4a3a48');
  X.fillStyle = g; X.fillRect(wx, wy, ww, wh);
  skyline(wy + wh - 40, '#1a1c30', 4, 0.2);
  streetLamp(820, wy + wh, c.t, 'rgba(255,150,40,A)', 260);
  // a passing car's headlights sweep across the glass
  const hs = ((c.t * 0.55) % 1.6) / 1.6;
  glow(lerp(wx - 200, wx + ww + 200, hs), wy + wh - 70, 160, 'rgba(255,240,200,A)', 0.35);
  // wired security glass
  X.strokeStyle = 'rgba(200,215,235,.16)'; X.lineWidth = 1.5;
  for (let k = -12; k < 20; k++) { X.beginPath(); X.moveTo(wx + k * 50, wy); X.lineTo(wx + k * 50 + wh, wy + wh); X.moveTo(wx + k * 50, wy); X.lineTo(wx + k * 50 - wh, wy + wh); X.stroke(); }
  // reflection streaks drift slowly
  const rs = Math.sin(c.t * 0.8) * 30;
  line(wx + 60 + rs, wy + 30, wx + 200 + rs, wy + 260, 16, 'rgba(255,255,255,.09)');
  line(wx + 120 + rs, wy + 20, wx + 230 + rs, wy + 190, 7, 'rgba(255,255,255,.08)');
  X.restore();
  line(wx + ww / 2, wy, wx + ww / 2, wy + wh, 10, '#5d6678'); line(wx, wy + wh / 2, wx + ww, wy + wh / 2, 10, '#5d6678');
  // the imagined crack: dashed starburst drawing itself, then a red X on 'shatters'
  const cu = clamp(c.tc / 0.35);
  X.save(); X.setLineDash([9, 8]); X.lineDashOffset = -c.t * 20; X.strokeStyle = 'rgba(240,246,255,.85)'; X.lineWidth = 3.5;
  for (let i = 0; i < 9; i++) {
    const a = i * Math.PI * 2 / 9 + 0.2, L = (110 + rnd(i + 3) * 90) * cu;
    X.beginPath(); X.moveTo(cx, cy);
    X.lineTo(cx + Math.cos(a) * L * 0.45 + rnd(i) * 14 - 7, cy + Math.sin(a) * L * 0.45 + rnd(i + 9) * 14 - 7);
    X.lineTo(cx + Math.cos(a + 0.08) * L, cy + Math.sin(a + 0.08) * L); X.stroke();
  }
  X.beginPath(); X.arc(cx, cy, 60 * cu, 0, Math.PI * 2); X.stroke();
  X.restore();
  const xu = a2_u(c, 'shatters', 0.3, 0.4);
  lf_cross(cx, cy, xu, 7.5, '#ff3a2f');
  lf_shake(c, a2_at(c, 'shatters', 0.4) + 0.15, 9, 0.25);
  // after the X: a clean glint rolls across the intact pane
  const gu = clamp((c.t - a2_at(c, 'shatters', 0.4) - 0.45) / 0.6);
  if (gu > 0 && gu < 1) glint(lerp(wx + 40, wx + ww - 40, gu), lerp(wy + 60, wy + wh - 80, gu), 1.4, c.t);
  // a moth bumping the glass
  a2_moth(wx + ww - 90, wy + 90, c.t, 30, 2);
}, { push: [1.0, 1.035], focus: [640, 330], hand: 1.8 });

// ---------- hauling_cubes:movie_robber — NEW PLACE: a film-set street; a cartoon robber skips with a feather-light duffel ----------
function a2_filmSet(t) {
  // painted studio backdrop sky with canvas seams
  const g = X.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, '#6fbbe8'); g.addColorStop(1, '#d4ecf7');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 700);
  for (let sx = 80; sx < W; sx += 260) line(sx, -100, sx, 470, 2, 'rgba(60,110,150,.12)');
  // cardboard clouds hanging on wires, bobbing
  for (const [cx, cy, k] of [[250, 92, 0], [930, 70, 1.7]]) {
    const by = cy + Math.sin(t * 1.3 + k) * 6;
    line(cx, -100, cx, by - 24, 1.5, '#3a3d44');
    X.save(); X.translate(cx, by); X.rotate(Math.sin(t * 0.9 + k) * 0.04);
    X.beginPath(); X.arc(-30, 6, 26, Math.PI * 0.5, Math.PI * 1.5); X.arc(0, -10, 32, Math.PI, 0); X.arc(34, 6, 24, Math.PI * 1.5, Math.PI * 0.5); X.closePath(); fs('#ffffff', 3);
    X.restore();
  }
  // flat building facades (fronts only) with wooden braces showing at the gaps
  const fac = [[40, 190, 330, '#c97b54', 'HOTEL'], [400, 150, 380, '#e9dcc0', 'BANK'], [810, 210, 300, '#7aa38a', 'DINER']];
  for (const [fx, fy, fw, col, sign] of fac) {
    line(fx + fw + 4, fy + 30, fx + fw + 26, 520, 7, '#a8814e'); line(fx + fw + 4, fy + 140, fx + fw + 26, 520, 5, '#8c6a3e');
    rr(fx, fy, fw, 520 - fy, 4); fs(col, 3.5);
    rr(fx + fw * 0.2, fy + 14, fw * 0.6, 40, 5); fs('#2a2f3e', 2.5);
    bigText(fx + fw / 2, fy + 35, sign, 26, '#f4d36a', 'center', 'Anton');
    for (let i = 0; i < 3; i++) { rr(fx + 24 + i * (fw - 48) / 3 + 6, fy + 84, (fw - 48) / 3 - 12, 70, 3); fs('#a9d2ec', 2.5); }
    rr(fx + fw / 2 - 34, 400, 68, 120, 4); fs('#5a3e2c', 3);
  }
  for (const cx of [460, 690]) { rr(cx, 230, 26, 290, 3); fs('#f6f0e2', 2.5); }
  // street + kerb
  X.fillStyle = '#9a9aa2'; X.fillRect(-200, 520, W + 400, 26); line(-200, 520, W + 200, 520, 3, INK);
  X.fillStyle = '#5c5f6a'; X.fillRect(-200, 546, W + 400, 300); line(-200, 546, W + 200, 546, 3, INK);
  X.strokeStyle = '#f2e6a0'; X.lineWidth = 6; X.setLineDash([46, 30]); X.beginPath(); X.moveTo(-200, 668); X.lineTo(W + 200, 668); X.stroke(); X.setLineDash([]);
  // studio lamps on stands, warm cones with a little flicker
  for (const [lx, dir] of [[70, 1], [1210, -1]]) {
    line(lx, 720, lx, 300, 6, '#2a2d36'); line(lx - 40, 720, lx, 640, 4, '#2a2d36'); line(lx + 40, 720, lx, 640, 4, '#2a2d36');
    X.save(); X.translate(lx, 290); X.rotate(dir * 0.5); rr(-34, -26, 68, 52, 6); fs('#1d2028', 3); rr(30, -30, 10, 60, 2); fs('#3a3d48', 2); X.restore();
    lf_flashlight(lx + dir * 30, 300, dir > 0 ? 0.55 : Math.PI - 0.55, 620, 0.12 + 0.02 * Math.sin(t * 13 + lx));
  }
}
def('hauling_cubes:movie_robber', c => {
  a2_filmSet(c.t);
  // clapperboard snaps at the start, held in from the top-left, then leaves
  const cl = c.tc;
  if (cl < 1.0) {
    const inK = ease(clamp(cl / 0.18)), outK = ease(clamp((cl - 0.6) / 0.35));
    const bx = lerp(-160, 230, inK) - outK * 420, by = 210;
    lf_hand(bx - 40, by + 120, -0.5, 0.7, '#2c3f63', null, '#efc098');
    X.save(); X.translate(bx, by);
    rr(-110, -40, 220, 120, 6); fs('#1d1f26', 3);
    bigText(0, -6, 'HEIST MOVIE', 24, '#f1e6c8', 'center', 'Anton'); bigText(0, 40, 'TAKE 1', 20, '#f1e6c8', 'center', 'Anton');
    const snap = cl < 0.3 ? -0.45 * (1 - ease(cl / 0.3)) : 0;
    X.save(); X.translate(-110, -40); X.rotate(snap); rr(0, -26, 220, 24, 4); fs('#f4f4f0', 3);
    for (let i = 0; i < 5; i++) poly([[10 + i * 44, -26], [32 + i * 44, -26], [22 + i * 44, -2], [0 + i * 44, -2]]), fs('#1d1f26', 0);
    X.restore(); X.restore();
    if (cl > 0.3 && cl < 0.5) lf_shake(c, c.start + 0.3, 6, 0.2);
  }
  // the cartoon movie robber skips across with a feather-light duffel he tosses like nothing
  const x = lerp(150, 1060, clamp((c.tc - 0.15) / (c.dur - 0.2)));
  const hop = Math.abs(Math.sin(c.tc * 7.5)) * 26;
  const tT = a2_at(c, 'toss', 0.3), ph = ((c.t - tT) % 1.25 + 1.25) % 1.25 / 0.8;
  const toss = c.t > tT && ph < 1 ? Math.sin(ph * Math.PI) * 150 : 0;
  shadowAt(x, 606, 90 - hop * 0.6, 0.32);
  robber({ x, y: 604 - hop, s: 0.9, face: 1, walk: 1, arms: toss > 20 ? 'lift' : 'carry', liftU: clamp(toss / 60), eyes: 1.1, t: c.t });
  {
    const bx = x + 52, by = 604 - hop - 112 - toss, sp = toss > 0 ? ph * Math.PI * 2 : Math.sin(c.t * 8) * 0.12;
    X.save(); X.translate(bx, by); X.rotate(sp);
    rr(-40, -22, 80, 44, 18); fs('#3e4656', 3);
    X.beginPath(); X.arc(0, -22, 18, Math.PI, 0); X.lineWidth = 5; X.strokeStyle = INK; X.stroke();
    bigText(0, 2, '$', 26, '#6cf296', 'center', 'Anton');
    line(30, -10, 52, 14, 2); rr(42, 12, 34, 20, 3); fs('#f4efe0', 2); bigText(59, 22, 'PROP', 10, '#333', 'center', 'Anton');
    X.restore();
  }
  // feathers puff out of the bag on 'feathers' and drift down
  const fT = a2_at(c, 'feathers', 2.5);
  if (c.t > fT) {
    const fu = c.t - fT;
    for (let i = 0; i < 7; i++) {
      const fx = x + 40 + Math.sin(fu * 2.2 + i) * 50 + (i - 3) * 18 - fu * 40, fy = 430 - 70 * Math.exp(-fu * 3) * (1 + rnd(i)) + fu * 38;
      X.save(); X.translate(fx, fy); X.rotate(Math.sin(fu * 3 + i) * 0.6);
      ell(0, 0, 16, 5); fs('#ffffff', 1.8); line(-16, 0, 16, 0, 1.2, 'rgba(0,0,0,.3)'); X.restore();
    }
  }
}, { cam: c => ({ x: lerp(30, -30, ease(c.u)), y: 0, z: lerp(1.0, 1.035, ease(c.u)), rot: 0 }), focus: [620, 420] });

// ---------- everyday_wealth:price_tag — a 1997 price tag flips over on a tiny paper house on the ledger ----------
def('everyday_wealth:price_tag', c => {
  lf_desk(c.t);
  // open ledger page under the house
  paper(620, 440, 780, 400, -0.02, 12);
  line(620, 250, 620, 630, 3, 'rgba(0,0,0,.18)');
  // a pencil rolling a little on the page
  const pr = Math.sin(c.t * 1.1) * 10;
  X.save(); X.translate(980 + pr, 560); X.rotate(-0.3 + pr * 0.004); rr(-90, -8, 180, 16, 4); fs('#f2c14e', 2.5); poly([[90, -8], [112, 0], [90, 8]]); fs('#e8c49a', 2); X.restore();
  // tiny paper house springs onto the page
  const hp = easeOutBack(clamp(c.tc / 0.35));
  shadowAt(470, 528, 230 * hp, 0.35);
  lf_house(470, 470, 4.2 * hp, '#f2ecda', '#9a3b34');
  // the price tag drops on its string from the roof on 'prices', swings, and flips over on 'median'
  const dropT = a2_at(c, 'prices', 0.6), dk = c.t - dropT;
  if (dk > 0) {
    const fall = 1 - Math.exp(-6.5 * dk) * Math.cos(13 * dk);
    const sw = Math.sin(c.t * 2.2) * 0.09 + Math.exp(-3 * dk) * Math.sin(dk * 9) * 0.25;
    const ax = 560, ay = 300, len = lerp(20, 170, clamp(fall));
    const tx = ax + Math.sin(-sw) * len + 120, ty = ay + Math.cos(sw) * len;
    X.save(); X.strokeStyle = '#d8c8a0'; X.lineWidth = 3; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(ax + 60, ay + len * 0.4, tx - 98, ty - 40); X.stroke(); X.restore();
    const medT = a2_at(c, 'median', 3.0), flip = ease(clamp((c.t - medT) / 0.45));
    lf_flipCard(tx, ty, 220, 128, flip,
      () => { rr(-110, -64, 220, 128, 12); fs('#e8d4a2', 3); circ(-86, -40, 9); fs('#5a4a30', 2); bigText(10, -14, '1997', 46, '#5a2a1a', 'center', 'Anton'); bigText(10, 34, 'PRICE', 24, '#5a2a1a', 'center', 'Anton'); },
      () => { rr(-110, -64, 220, 128, 12); fs('#f6efd8', 3); circ(-86, -40, 9); fs('#5a4a30', 2); bigText(8, -12, '$146,000', 40, '#1e5e34', 'center', 'Anton'); bigText(8, 36, 'MEDIAN', 22, '#333', 'center', 'Anton'); },
      sw * 0.6);
    // a hand reaches in from the right and flicks the tag over
    const app = ease(clamp((c.t - medT + 0.55) / 0.5)), ret = ease(clamp((c.t - medT - 0.25) / 0.5));
    const hk = app - ret;
    if (hk > 0.01) lf_hand(lerp(1400, tx + 160, hk), ty + 40 + Math.sin(clamp((c.t - medT) / 0.3) * Math.PI) * -30, Math.PI * 0.42, 0.95, '#3b4a62', '#eef2f5', '#efc098');
  }
}, { push: [1.0, 1.035], focus: [600, 420] });

// ---------- missed_camera:ceiling_cam — low angle up at the ceiling camera, red REC light blinking ----------
def('missed_camera:ceiling_cam', c => {
  X.fillStyle = '#141b2b'; X.fillRect(-200, -200, W + 400, H + 400);
  const vx = 640, vy = 250;
  // corrugated roof deck lines converging up into the dark
  for (let i = -14; i <= 14; i++) line(vx + i * 12, vy, vx + i * 150, H + 120, 3, 'rgba(70,85,110,.45)');
  // two steel I-beams crossing overhead
  for (const [a, b, d] of [[[-200, 150], [1480, 420], 0], [[-200, 560], [1480, 120], 1]]) { X.save(); X.lineCap = 'butt'; line(a[0], a[1], b[0], b[1], 64, '#2f394d'); line(a[0], a[1] - 28, b[0], b[1] - 28, 6, '#46526a'); line(a[0], a[1] + 28, b[0], b[1] + 28, 6, '#46526a'); X.restore(); }
  // fluorescent strips seen from below (foreshortened quads), one flickers
  const fl = Math.sin(c.t * 39) > 0.9 ? 0.5 : 1;
  for (const [sx, sy, k] of [[250, 600, 1], [1050, 610, fl]]) { poly([[sx - 90, sy], [sx + 90, sy], [sx + 60, sy - 40], [sx - 60, sy - 40]]); fs(k < 1 ? '#8fa0b5' : '#e6f2ff', 2.5); glow(sx, sy - 20, 260, 'rgba(180,220,255,A)', 0.2 * k); }
  // dangling cable swaying
  const sw = Math.sin(c.t * 1.4) * 14;
  X.save(); X.strokeStyle = '#0c0f16'; X.lineWidth = 5; X.beginPath(); X.moveTo(700, 290); X.quadraticCurveTo(760 + sw, 420, 820 + sw * 1.4, 520); X.stroke(); X.restore();
  // the camera, from below: mount arm, housing, big lens staring down
  line(640, 220, 640, 270, 18, '#3a4254');
  rr(520, 262, 240, 120, 18); fs('#c6cedb', 3.5);
  rr(520, 262, 240, 30, 12); fs('#a9b3c3', 0);
  circ(640, 330, 70); fs('#262c38', 3.5); circ(640, 330, 52); fs('#11151e', 3); circ(640, 330, 30); fs('#1f3550', 2.5);
  X.save(); X.globalCompositeOperation = 'lighter'; X.beginPath(); X.arc(640, 330, 42, 3.6, 4.5); X.lineWidth = 8; X.strokeStyle = 'rgba(170,210,255,.35)'; X.stroke(); X.restore();
  // REC LED + label on the housing; pulse rings on 'rolls'
  const blink = Math.sin(c.t * 6) > -0.2;
  circ(730, 290, 9); fs(blink ? '#ff332b' : '#5a1616', 2);
  if (blink) glow(730, 290, 60, 'rgba(255,48,40,A)', 0.7);
  bigText(700, 290, 'REC', 14, '#c83b32', 'right', 'Anton');
  const rT = a2_at(c, 'rolls', 0.8);
  for (let i = 0; i < 3; i++) { const ru = (c.t - rT - i * 0.3); if (ru > 0 && ru < 0.9) { X.beginPath(); X.arc(730, 290, 12 + ru * 90, 0, Math.PI * 2); X.lineWidth = 3; X.strokeStyle = `rgba(255,70,60,${(0.7 * (1 - ru / 0.9)).toFixed(2)})`; X.stroke(); } }
  // dust motes drifting down through the strip light
  for (let i = 0; i < 18; i++) { const y = (c.t * 22 + rnd(i) * 720) % 720, x = 120 + rnd(i + 4) * 1040 + Math.sin(c.t + i) * 18; circ(x, y, 1.6 + rnd(i + 2) * 1.6); fs('rgba(230,235,250,.22)', 0); }
}, { cam: c => ({ x: 0, y: 0, z: lerp(1.0, 1.035, ease(c.u)), rot: lerp(-0.035, 0.02, ease(c.u)) }), focus: [640, 330], hand: 2.2 });

// ---------- missed_camera:rec_screen — the grey monitor shows tiny Ghantt stacking bricks, timecode rolling ----------
def('missed_camera:rec_screen', c => {
  room(720, '#1a2130', '#141a26', false);
  for (let gy = 0; gy < 720; gy += 60) line(-100, gy, W + 100, gy, 2, 'rgba(0,0,0,.18)');
  // steel shelf + cables (all kept left of x = 900 so the bottom-right banter box stays clear)
  rr(150, 540, 760, 22, 4); fs('#4a5262', 3); line(200, 562, 200, 720, 8, '#3a4252'); line(860, 562, 860, 720, 8, '#3a4252');
  X.save(); X.strokeStyle = '#0c0f16'; X.lineWidth = 6; X.beginPath(); X.moveTo(860, 470); X.quadraticCurveTo(920, 560 + Math.sin(c.t) * 4, 880, 720); X.stroke(); X.restore();
  const t1 = a2_atN(c, 'stack', 1, 0.05), t2 = a2_atN(c, 'stack', 2, 0.9), t3 = a2_at(c, 'cash', 1.45);
  const sec = Math.floor((c.t * 30) % 60), code = `00:47:${String(sec).padStart(2, '0')}`;
  a2_crtMonitor(520, 320, 560, 340, c.t, () => {
    // high-angle CCTV view of the loading bay
    X.fillStyle = '#2c3a34'; X.fillRect(-300, -200, 600, 400);
    for (let i = -6; i < 7; i++) line(i * 60, -170, i * 90, 170, 1.5, 'rgba(0,0,0,.2)');
    lf_vanOpen(150, 90, 0.5, { open: true, cash: 0.55, sag: 4 });
    // the stack beside the van grows one brick on each spoken 'stack' and on 'cash'
    const lands = [t1, t2, t3];
    for (let i = 0; i < 3 + lands.length; i++) {
      const lt = i < 3 ? -1 : lands[i - 3];
      const k = i < 3 ? 1 : clamp((c.t - lt) / 0.25);
      if (k <= 0) continue;
      const sq = i >= 3 && k < 1 ? 1 + 0.25 * Math.sin(k * Math.PI) : 1;
      X.save(); X.translate(-40, 110 - i * 22); X.scale(sq, 1 / sq); lf_cashCube(-32, -20 - (1 - k) * 60, 64, 22, 0.15); X.restore();
    }
    // tiny Ghantt shuttles bricks from the cages to the stack
    const ph = (c.t * 0.9) % 1, gx = ph < 0.5 ? lerp(-240, -100, ph * 2) : lerp(-100, -240, (ph - 0.5) * 2);
    lf_ghantt({ x: gx, y: 120, s: 0.42, face: ph < 0.5 ? 1 : -1, walk: 1, pose: ph < 0.5 ? 'carry' : 'stand', hold: ph < 0.5 ? (hx, hy) => lf_cashCube(hx - 14, hy - 18, 34, 22, 0.2) : null, t: c.t });
  }, code, '● REC  CAM 02');
  // the VCR below keeps recording: reels turning in its window
  rr(330, 470, 380, 60, 6); fs('#2a303e', 3);
  rr(350, 482, 180, 36, 4); fs('#10131a', 2.5);
  for (const rx of [400, 480]) { X.save(); X.translate(rx, 500); X.rotate(c.t * 4); circ(0, 0, 13); fs('#c8ced8', 2); line(-10, 0, 10, 0, 3, '#4c5362'); line(0, -10, 0, 10, 3, '#4c5362'); X.restore(); }
  const bl = Math.sin(c.t * 6) > 0; circ(680, 500, 8); fs(bl ? '#ff3a2f' : '#641818', 2); if (bl) glow(680, 500, 30, 'rgba(255,60,45,A)', 0.55);
  lf_tag(520, 92, 'STACK AFTER STACK', a2_u(c, 'after', 0.3, 0.4), 32, '#c83b32');
}, { push: [1.0, 1.035], focus: [520, 330], hand: 1.6 });

// ---------- missed_camera:tapes_arm — Ghantt's arm full of cassettes hurries past the one recorder still running ----------
def('missed_camera:tapes_arm', c => {
  room(720, '#1b2232', '#151b27', false);
  // the recorder rack on the back wall (kept above y = 420: EVERYMAN talks in the bottom-right during this cut)
  lf_dof(1.6, () => {
    rr(150, 110, 900, 300, 10); fs('#252b38', 4);
    const slots = [[260, 170], [560, 170], [860, 170], [260, 320], [560, 320], [860, 320]];
    slots.forEach(([sx, sy], i) => {
      rr(sx - 130, sy - 50, 260, 100, 6); fs('#1d222e', 2.5);
      rr(sx - 110, sy - 26, 140, 34, 4); fs('#0b0e14', 2.5);
      if (i === 4) {   // the one still running: CAM 02
        lf_vhs(sx - 40, sy - 6, 0.62, 'CAM 02');
        rr(sx + 46, sy - 26, 70, 30, 4); fs('#0e1c16', 2); bigText(sx + 81, sy - 11, 'REC', 16, '#ff5a4a', 'center', 'Anton');
      } else { rr(sx - 110, sy - 34, 140, 10, 2); fs('#3a4254', 1.5); circ(sx + 80, sy + 22, 6); fs('#2a2f3a', 1.5); }
    });
  });
  // red REC light on the running deck: always blinking, and pulsing harder on 'almost'
  const bl = Math.sin(c.t * 6) > -0.2, aT = a2_at(c, 'almost', 1.4), ak = clamp((c.t - aT) / 0.3);
  circ(640, 342, 8); fs(bl ? '#ff332b' : '#5a1616', 2);
  if (bl) glow(640, 342, 50 + 40 * ak, 'rgba(255,48,40,A)', 0.6 + 0.3 * ak);
  if (ak > 0) { const r = 16 + ((c.t - aT) * 70) % 60; X.beginPath(); X.arc(640, 342, r, 0, Math.PI * 2); X.lineWidth = 3; X.strokeStyle = `rgba(255,80,60,${(0.7 * (1 - (r - 16) / 60)).toFixed(2)})`; X.stroke(); }
  // Ghantt's uniformed torso and arm (deliberate close crop, head out of frame) hurrying left -> right past the rack
  const tx = -330 + 640 * c.tc, bob = Math.abs(Math.sin(c.tc * 9)) * 10;
  X.save(); X.translate(tx, 430 - bob); X.rotate(0.05);
  rr(-180, -520, 360, 960, 70); fs('#243a62', 4);
  X.save(); rr(-180, -520, 360, 960, 70); X.clip(); X.fillStyle = 'rgba(10,14,26,.25)'; X.fillRect(90, -530, 100, 980); X.restore();
  poly([[-46, -520], [46, -520], [0, -250]]); fs('#d5e0ee', 3);
  poly([[-10, -430], [10, -430], [16, -250], [0, -226], [-16, -250]]); fs('#162038', 2.5);
  for (let k = 0; k < 4; k++) { circ(0, -180 + k * 90, 6); fs('#c9a24a', 1.5); }
  rr(-140, -260, 70, 60, 8); fs(null, 2.5);
  rr(-132, -330, 44, 36, 5); fs('#e8c448', 2.5);
  // upper arm down his side, forearm across under the cassettes, mitten curled up the front
  line(-150, -360, -120, 130, 40, INK); line(-150, -360, -120, 130, 33, '#243a62');
  line(-120, 130, 170, 170, 40, INK); line(-120, 130, 170, 170, 33, '#243a62');
  rr(150, 148, 28, 44, 6); fs('#d5e0ee', 2.5);
  circ(198, 158, 24); fs('#efc098', 3);
  // cassettes hugged against the chest: drawn top-down so every label stays readable
  const labs = ['CAM 01', 'CAM 03', 'CAM 04', 'CAM 05', 'CAM 06'];
  for (let i = labs.length - 1; i >= 0; i--) { X.save(); X.translate(70 + Math.sin(i * 1.7) * 8, 118 - i * 44); X.rotate(-0.06 + Math.sin(i * 2.3) * 0.05 + Math.sin(c.t * 9 + i) * 0.01); lf_vhs(0, 0, 0.6, labs[i]); X.restore(); }
  X.restore();
  // speed lines behind him
  for (let i = 0; i < 4; i++) line(tx - 210 - i * 20, 360 + i * 46, tx - 300 - i * 30, 360 + i * 46, 4, 'rgba(220,235,255,.25)');
  lf_tag(640, 70, 'STILL RECORDING', a2_u(c, 'almost', 0.3, 1.4), 32, '#c83b32');
}, { push: [1.0, 1.035], focus: [560, 300], hand: 2.0 });

// ---------- quiet_exit:van_wheel — Ghantt's hands easy on the wheel, streetlights sliding past ----------
def('quiet_exit:van_wheel', c => {
  X.fillStyle = '#0a101d'; X.fillRect(-200, -200, W + 400, H + 400);
  // windshield view: the road ahead, lane dashes rushing in, amber streetlights sliding outward
  const vx = 700, vy = 210;
  X.save(); poly([[60, 40], [1220, 40], [1180, 330], [100, 330]]); X.clip();
  const g = X.createLinearGradient(0, 40, 0, 330); g.addColorStop(0, '#0c1428'); g.addColorStop(1, '#1d2a44'); X.fillStyle = g; X.fillRect(0, 0, W, 340);
  // 25 Nov: the same pine road as the wides outside (no city skyline)
  X.fillStyle = '#121a2c'; for (let x = 40; x < 1260; x += 46) { const h = 40 + rnd(x + 3) * 60; poly([[x, vy + 14], [x + 23, vy + 14 - h], [x + 46, vy + 14]]); X.fill(); }
  X.fillStyle = '#0c1322'; for (let x = 20; x < 1280; x += 70) { if (Math.abs(x + 35 - vx) < 120) continue; const h = 70 + rnd(x) * 70; poly([[x, vy + 40], [x + 35, vy + 40 - h], [x + 70, vy + 40]]); X.fill(); }
  poly([[vx - 20, vy], [vx + 20, vy], [vx + 640, 340], [vx - 640, 340]]); fs('#232834', 0);
  for (let i = 0; i < 5; i++) { const s = ((c.t * 0.9 + i / 5) % 1), y0 = vy + 130 * s * s, y1 = vy + 130 * Math.min(1, (s + 0.06)) ** 2; line(vx, y0, vx, y1, 2 + 8 * s, '#d4b44a'); }
  for (let i = 0; i < 6; i++) {
    const s = ((c.t * 0.55 + i / 6) % 1), side = i % 2 ? 1 : -1, ee = s * s;
    const lx = vx + side * (40 + 900 * ee), ly = vy - 10 - 220 * ee;
    line(lx, ly, lx, ly + 40 + 300 * ee, 2 + 6 * ee, '#1a1e28');
    glow(lx, ly, 30 + 160 * ee, 'rgba(255,180,80,A)', 0.55);
  }
  // street sign slides past on 'suttle'
  const sT = a2_at(c, 'suttle', 1.1), ss = clamp((c.t - sT + 0.2) / 1.2);
  if (ss > 0 && ss < 1) { const e2 = ss * ss, sx = vx + 60 + 700 * e2, sy = vy - 20 - 140 * e2, k = 0.4 + 1.8 * e2;
    line(sx, sy, sx, sy + 200 * k, 4 * k, '#3a4050'); rr(sx - 70 * k, sy - 22 * k, 140 * k, 40 * k, 4 * k); fs('#1f7a46', 2.5); bigText(sx, sy - 2 * k, 'SUTTLE AVE', 18 * k, '#fff', 'center', 'Anton'); }
  X.restore();
  // windshield frame + dashboard
  poly([[60, 40], [1220, 40], [1180, 330], [100, 330]]); fs(null, 14); X.strokeStyle = '#1b2130'; X.lineWidth = 16; X.stroke();
  X.beginPath(); X.moveTo(-100, 330); X.quadraticCurveTo(640, 290, 1380, 330); X.lineTo(1380, 820); X.lineTo(-100, 820); X.closePath(); fs('#1c2230', 4);
  // gauge cluster (left of the wheel hub so the hub never hides it)
  const pT = a2_at(c, 'pulls', 0.4), spd = ease(clamp((c.t - pT) / 1.4));
  for (const [gx, val] of [[930, spd], [1080, 0.55]]) { circ(gx, 420, 56); fs('#0e1712', 3); glow(gx, 420, 80, 'rgba(80,235,140,A)', 0.18); const a = Math.PI * (0.8 + 1.4 * val); line(gx, 420, gx + Math.cos(a) * 42, 420 + Math.sin(a) * 42, 4, '#ff6a4a'); circ(gx, 420, 6); fs('#ccc', 1.5); }
  // the steering wheel: eases into the turn on 'pulls', straightens on 'avenue'
  const aT = a2_at(c, 'avenue', 1.45);
  const rot = 0.42 * ease(clamp((c.t - pT) / 0.5)) * (1 - ease(clamp((c.t - aT) / 0.6))) + Math.sin(c.t * 1.3) * 0.02;
  const wx = 520, wy = 560, R = 230;
  line(wx, wy, wx + 60, 820, 70, '#151a24');
  X.save(); X.translate(wx, wy); X.rotate(rot);
  X.beginPath(); X.arc(0, 0, R, 0, Math.PI * 2); X.lineWidth = 46; X.strokeStyle = INK; X.stroke(); X.lineWidth = 38; X.strokeStyle = '#2a2f3a'; X.stroke();
  for (const a of [Math.PI * 0.5, Math.PI * 1.15, Math.PI * 1.85]) { X.save(); X.rotate(a); rr(30, -16, R - 40, 32, 10); fs('#2f3542', 3); X.restore(); }
  circ(0, 0, 66); fs('#252a35', 3.5); circ(0, 0, 40); fs('#2f3542', 2);
  X.restore();
  // hands at ten and two (they turn with the wheel), navy sleeves running off the bottom
  for (const [base, sang] of [[Math.PI * 1.22, 0.42], [Math.PI * 1.78, -0.42]]) {
    const a = base + rot, hx = wx + Math.cos(a) * R, hy = wy + Math.sin(a) * R;
    lf_hand(hx, hy, sang + rot * 0.6, 0.95, '#243a62', '#d5e0ee', '#efc098');
  }
  // streetlight wash sliding across the cab
  const sw = (c.t * 0.7) % 1, lx = lerp(-200, 1480, sw);
  X.save(); X.globalCompositeOperation = 'lighter'; const lg = X.createLinearGradient(lx - 160, 0, lx + 160, 0); lg.addColorStop(0, 'rgba(255,190,85,0)'); lg.addColorStop(0.5, 'rgba(255,190,85,.16)'); lg.addColorStop(1, 'rgba(255,190,85,0)'); X.fillStyle = lg; X.fillRect(lx - 160, 300, 320, 520); X.restore();
}, { push: [1.0, 1.035], focus: [560, 480], hand: 1.6 });

// ---------- lot_arrival:lot_high — high angle: one white van swings into the empty lot under the lamp ----------
function a2_carTop(x, y, ang, s, col) {   // a sedan seen from above, trunk lid up (25 Nov)
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.4)'; rr(-112, -44, 236, 100, 18); X.fill();
  rr(-120, -50, 240, 100, 20); fs(col, 3.5);
  rr(-20, -42, 74, 84, 10); fs('#263348', 2.5);
  rr(-96, -40, 40, 80, 6); fs('#7d8b9e', 2.5);
  for (const k of [-1, 1]) { rr(-124, k * 34 - 8, 8, 16, 2); fs('#a03028', 1.5); }
  X.restore();
}
function a2_vanTop(x, y, ang, s, o = {}) {
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.42)'; rr(-142, -52, 300, 124, 16); X.fill();
  if (o.lights) { X.save(); X.globalCompositeOperation = 'lighter'; for (const k of [-1, 1]) { poly([[150, k * 42], [460, k * 42 + k * 120], [460, k * 42 - k * 40]]); X.fillStyle = 'rgba(255,240,190,.13)'; X.fill(); } X.restore(); }
  rr(-150, -62, 300, 124, 14); fs('#dde3ec', 3.5);
  for (let k = -124; k < 60; k += 30) line(k, -54, k, 54, 2, 'rgba(0,0,0,.14)');
  rr(88, -58, 60, 116, 12); fs('#cfd6e1', 2.5);
  rr(66, -52, 26, 104, 6); fs('#3a4a62', 2.5);
  rr(78, -74, 14, 12, 3); fs('#3a3d44', 2); rr(78, 62, 14, 12, 3); fs('#3a3d44', 2);
  for (const k of [-1, 1]) { rr(-156, k * 44 - 9, 8, 18, 2); fs(o.brake ? '#ff4a3a' : '#a03028', 1.5); if (o.brake) glow(-160, k * 44, 46, 'rgba(255,50,40,A)', 0.6); }
  X.restore();
}
def('lot_arrival:lot_high', c => {
  X.fillStyle = '#1f242e'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 160; i++) { circ(rnd(i) * W, rnd(i + 70) * H, 1.5); fs('rgba(255,255,255,.05)', 0); }
  // grass strip + shrubs along the top, kerb
  X.fillStyle = '#16261c'; X.fillRect(-200, -200, W + 400, 250); line(-200, 50, W + 200, 50, 4, '#6c6e74');
  for (let i = 0; i < 9; i++) { const sx = 60 + i * 150, sw = Math.sin(c.t * 1.2 + i) * 3; circ(sx + sw, 18, 30); fs('#1e3a26', 2.5); }
  // painted stalls: top row and a bottom-right row
  for (let i = 0; i < 11; i++) line(100 + i * 110, 60, 100 + i * 110, 210, 4, 'rgba(235,235,225,.55)');
  for (let i = 0; i < 5; i++) line(820 + i * 110, 540, 820 + i * 110, 700, 4, 'rgba(235,235,225,.55)');
  ell(340, 150, 50, 20); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill(); ell(980, 610, 40, 16); X.fill();
  // sodium pool of light (flickering) on the tarmac
  const fl = 0.85 + 0.15 * Math.sin(c.t * 9) * (Math.sin(c.t * 2.7) > 0.4 ? 1 : 0.3);
  glow(680, 390, 360, 'rgba(255,180,80,A)', 0.32 * fl);
  // a scrap of paper tumbling across in the wind
  const lp = (c.t * 70) % 1500 - 120; X.save(); X.translate(lp, 470 + Math.sin(c.t * 2) * 20); X.rotate(c.t * 3); rr(-10, -7, 20, 14, 2); fs('#e8e2d3', 1.5); X.restore();
  // the van swings in along a curve and stops under the lamp
  const u = ease(clamp(c.tc / 1.8));
  const P = [[-260, 640], [60, 650], [170, 470], [300, 470]];   // 25 Nov: parks in its spot on the left (A2_LOT)
  const bz = (k, uu) => (1 - uu) ** 3 * P[0][k] + 3 * (1 - uu) ** 2 * uu * P[1][k] + 3 * (1 - uu) * uu * uu * P[2][k] + uu ** 3 * P[3][k];
  const uu = Math.min(u, 0.999), dxv = bz(0, uu + 0.001) - bz(0, uu), dyv = bz(1, uu + 0.001) - bz(1, uu);
  // 25 Nov: the crew's cars and the crew, on the same marks as the side views (grey sedan right, purple car at the back)
  a2_carTop(965, 470, -Math.PI / 2, 0.95, '#6d7a8c');
  a2_carTop(1165, 300, -Math.PI / 2, 0.8, '#5a4f62');
  for (const [hx, hy, hair] of [[520, 545, '#5b4330'], [670, 545, '#151515'], [820, 548, '#151515']]) { ell(hx, hy + 4, 26, 15); fs(hair === '#5b4330' ? '#5a5f6b' : '#141414', 2.5); circ(hx, hy, 15); fs(hair, 2.5); }
  a2_vanTop(bz(0, u), bz(1, u), Math.atan2(dyv, dxv), 0.9, { lights: 1, brake: c.tc > 1.4 });
  // lamp pole base + arm + head (the head is above the van, so drawn after it)
  circ(800, 360, 16); fs('#3a3d48', 3);
  line(800, 360, 700, 370, 10, '#2a2d36');
  rr(660, 352, 80, 36, 8); fs('#f0a040', 3);
  glow(700, 370, 140, 'rgba(255,200,110,A)', 0.5 * fl);
  a2_moth(700, 370, c.t, 46, 4);
}, { cam: c => ({ x: 0, y: 0, z: lerp(1.0, 1.035, ease(c.u)), rot: lerp(-0.03, 0.0, ease(c.u)) }), focus: [620, 420], hand: 1.5 });

// ---------- lot_arrival:crew_wait — Chambers and two faceless helpers lean on their cars under the sodium lamp ----------
def('lot_arrival:crew_wait', c => {
  // 25 Nov: a closer view of the same lot (A2_LOT marks): the parked van's nose + headlights at the left edge,
  // purple car idling at the back right; heads turn to the van on 'wait'
  const wT = a2_at(c, 'wait', 1.2), look = c.t > wT;
  X.save(); lf_cam(620, 470, 1.28);
  a2_lotBack(c.t);
  a2_purpleCar(c.t);
  a2_parkedVan(c.t);
  lf_sedanTrunk(A2_LOT.sedan, 598, 0.92, { lid: 0.92 + 0.08 * Math.sin(c.t * 2 + 1), cash: 0 });
  a2_lotCrew(c, { look });
  if (look) { const pu = easeOutBack(clamp((c.t - wT) / 0.3)); X.save(); X.translate(A2_LOT.helpA, 368); X.scale(pu, pu); bigText(0, 0, '!', 46, '#f2c14e', 'center', 'Anton'); X.restore(); }
  X.restore();
}, { push: [1.0, 1.035], focus: [620, 470], hand: 1.6 });

// ---------- trunk_physics:cube_ft — a one-foot wire cube draws itself over the open trunk ----------
def('trunk_physics:cube_ft', c => {
  lf_lot(c.t);
  // close on the open trunk from behind and above (kept left of x = 900: EVERYMAN speaks at the end of this cut)
  X.save(); X.translate(480, 0);
  poly([[-330, 200], [330, 200], [380, 560], [-380, 560]]); fs('#5e6b7e', 4);
  poly([[-290, 230], [290, 230], [320, 520], [-320, 520]]); fs('#1a1f2a', 3.5);
  ell(0, 470, 120, 34); fs('#232936', 2.5);
  for (let i = 0; i < 7; i++) line(-280 + i * 94, 240, -306 + i * 102, 515, 2, 'rgba(255,255,255,.04)');
  poly([[-330, 200], [330, 200], [300, 60], [-300, 60]]); fs('#6d7a8c', 3.5);
  rr(-400, 556, 800, 40, 10); fs('#454c5a', 3.5);
  for (const k of [-1, 1]) { rr(k * 360 - 24, 470, 48, 70, 6); fs('#d43c34', 2.5); glow(k * 360, 505, 60, 'rgba(255,50,40,A)', 0.25); }
  X.restore();
  // the wire cube draws itself edge by edge from 'single' to 'foot'
  const t0 = a2_at(c, 'single', 0.2), t1 = a2_at(c, 'foot', 1.0) + 0.15;
  const k = clamp((c.t - t0) / Math.max(0.3, t1 - t0));
  const A = [[400, 310], [540, 310], [540, 450], [400, 450]], B = A.map(([x, y]) => [x + 70, y - 50]);
  const edges = [[A[0], A[1]], [A[1], A[2]], [A[2], A[3]], [A[3], A[0]], [A[0], B[0]], [A[1], B[1]], [A[2], B[2]], [A[3], B[3]], [B[0], B[1]], [B[1], B[2]], [B[2], B[3]], [B[3], B[0]]];
  if (k >= 1) { poly([...A]); X.fillStyle = 'rgba(114,216,255,.12)'; X.fill(); }
  edges.forEach(([p, q], i) => { const e = clamp(k * 12 - i); if (e <= 0) return; line(p[0], p[1], lerp(p[0], q[0], e), lerp(p[1], q[1], e), 5, '#72d8ff'); });
  if (k > 0) glow(470, 380, 160, 'rgba(114,216,255,A)', 0.18 * k);
  lf_tag(470, 520, '1 FT', a2_u(c, 'cubic', 0.3, 0.6), 24);
  lf_tag(640, 96, '1 CUBIC FOOT', a2_u(c, 'foot', 0.3, 1.0), 34);
  // a moth wanders into the trunk light
  a2_moth(700, 260, c.t, 40, 2);
}, { push: [1.0, 1.035], focus: [480, 380], hand: 1.5 });

// ---------- trunk_physics:tape_measure — a yellow tape measure snaps back into its case with a twang ----------
def('trunk_physics:tape_measure', c => {
  lf_lot(c.t);
  // trunk-floor carpet close-up
  X.fillStyle = '#1e2330'; X.fillRect(-200, 250, W + 400, 600);
  for (let i = 0; i < 40; i++) line(-200 + i * 44, 250, -260 + i * 50, 820, 2, 'rgba(255,255,255,.03)');
  rr(-200, 236, W + 400, 24, 4); fs('#5e6b7e', 3);
  // the bundles nobody measured, stacked on the trunk floor beside the tape (kept left of x = 920)
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3 - (r === 2 ? 1 : 0); k++) lf_cashCube(640 + k * 92 + r * 20, 380 - r * 52, 88, 52, r === 2 ? 0.18 : 0.06);
  shadowAt(770, 434, 330, 0.3);
  const sT = a2_at(c, 'nobody', 0.95), d = c.t - sT;
  const ext = d < 0 ? 380 + Math.sin(c.t * 3) * 6 : 380 * Math.max(0, 1 - d / 0.14);
  // housing kicks back and spins a little on the snap
  const kick = d > 0 ? Math.exp(-7 * d) * Math.sin(d * 30) : 0;
  X.save(); X.translate(200 - kick * 40, 470 - Math.abs(kick) * 26); X.rotate(kick * 0.3); X.scale(1.4, 1.4);
  a2_tapeMeasure(0, 0, ext, 1.0);
  if (ext > 80) for (let n = 1; n * 64 < ext - 30; n++) bigText(24 + n * 64, 9, String(n), 11, INK, 'center', 'Anton');
  X.restore();
  lf_shake(c, sT + 0.12, 14, 0.35);
  // twang vibration arcs + a little puff of trunk dust
  if (d > 0.1 && d < 0.8) { const a = 1 - (d - 0.1) / 0.7; for (let i = 0; i < 3; i++) { X.beginPath(); X.arc(200, 470, 70 + i * 22 + (1 - a) * 40, -0.8, 0.8); X.lineWidth = 4; X.strokeStyle = `rgba(242,200,66,${(0.8 * a).toFixed(2)})`; X.stroke(); } }
  if (d > 0) for (let i = 0; i < 5; i++) { const pu = clamp(d / 0.7); circ(140 + i * 34, 520 - pu * 40, 6 + pu * 14); fs(`rgba(200,205,215,${(0.3 * (1 - pu)).toFixed(2)})`, 0); }
  lf_tag(640, 96, 'NO TAPE MEASURE', a2_u(c, 'nobody', 0.3, 0.95), 34, '#c83b32');
  a2_moth(780, 140, c.t, 40, 2);
}, { push: [1.0, 1.035], focus: [420, 440], hand: 1.4 });

// ---------- left_behind:crew_quit — Chambers slams a trunk and waves everyone to the cars ----------
def('left_behind:crew_quit', c => {
  lf_lot(c.t);
  a2_moth(600, 110, c.t, 56, 4);
  lf_vanOpen(80, 600, 0.7, { open: true, cash: 0.68 });
  // second car already rolling at the right edge, exhaust pumping
  for (let i = 0; i < 3; i++) { const eu = (c.t * 1.6 + i * 0.33) % 1; circ(1120 + eu * 70, 590 - eu * 30, 7 + eu * 16); fs(`rgba(190,200,215,${(0.25 * (1 - eu)).toFixed(2)})`, 0); }
  lf_sedanTrunk(1220, 600, 0.8, { lid: 0, col: '#5a4f62' });
  // the trunk lid slams on 'quits' and bounces once on the overstuffed bundles
  const qT = a2_at(c, 'quits', 0.2), d = c.t - qT;
  const lid = d < 0 ? 1 : d < 0.12 ? 1 - d / 0.12 : 0.12 * Math.abs(Math.sin((d - 0.12) * 14)) * Math.exp(-6 * (d - 0.12));
  lf_shake(c, qT + 0.12, 16, 0.32);
  lf_sedanTrunk(800, 605, 1.0, { lid, cash: 5 });
  if (d > 0.12 && d < 0.9) { const pu = (d - 0.12) / 0.78; for (let i = 0; i < 4; i++) a2_bill(700 + i * 30 + pu * (i - 1.5) * 60, 470 - Math.sin(pu * Math.PI) * (60 + i * 15), 0.7, pu * 5 + i); }
  // Chambers: pushes the lid down, then turns and waves everyone to the cars on 'speeds'
  const sT = a2_at(c, 'speeds', 1.1), go = c.t > sT;
  shadowAt(600, 607, 96);
  lf_steve({ x: 600, y: 605, s: 0.94, face: go ? -1 : 1, pose: go ? 'wave' : 'point', sweat: 1, eyes: go ? 'wide' : 'worry', mouth: go ? 'o' : 'frown', t: c.t });
  // faceless helpers and Ghantt hustle from the van toward the cars
  const run = clamp((c.t - qT + 0.1) / 1.3);
  const gx = lerp(130, 440, ease(run)); shadowAt(gx, 607, 84);
  lf_ghantt({ x: gx, y: 605, s: 0.86, face: 1, walk: 1, eyes: 'worry', sweat: 1, t: c.t });
  for (const [x0, x1, k] of [[230, 1120, 0], [330, 1300, 1]]) { const hx = lerp(x0, x1, run); shadowAt(hx, 637, 84); a2_helper({ x: hx, y: 635, s: 0.88, face: 1, walk: 1, col: k ? '#3e4a5e' : '#4a5568', t: c.t }); }
}, { push: [1.0, 1.035], focus: [640, 470], hand: 2.4 });

// ---------- morning_alarm:home_porch — NEW PLACE: quiet suburban front porch at dawn, porch light still on ----------
function a2_porch(t, o = {}) {
  const g = X.createLinearGradient(0, 0, 0, 340); g.addColorStop(0, '#3d4a7a'); g.addColorStop(0.6, '#c98a8a'); g.addColorStop(1, '#f2b07a');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 560);
  glow(1180, 300, 260, 'rgba(255,200,120,A)', 0.4);
  X.fillStyle = '#3a3550'; for (let x = -40; x < W + 60; x += 46) { const h = 50 + rnd(x + 3) * 60; circ(x, 330 - h * 0.5, 30 + rnd(x) * 16); X.fill(); }
  // birds crossing the dawn sky
  for (let i = 0; i < 2; i++) gull(((t * 50 + i * 380) % 1600) - 160, 70 + i * 34 + Math.sin(t + i) * 6, 0.45, t + i);
  // lawn + empty driveway (he never came home)
  X.fillStyle = '#4d6b48'; X.fillRect(-200, 560, W + 400, 300); line(-200, 560, W + 200, 560, 3, INK);
  poly([[1040, 560], [1260, 560], [1400, 760], [1000, 760]]); fs('#9a968c', 3);
  ell(1170, 640, 46, 12); X.fillStyle = 'rgba(30,30,30,.25)'; X.fill();
  for (let i = 0; i < 40; i++) { const gx = rnd(i) * 1000, sw = Math.sin(t * 1.6 + i) * 3; line(gx, 720, gx + sw, 690 - rnd(i + 2) * 20, 2, 'rgba(120,160,110,.6)'); }
  // house front: clapboard siding
  rr(140, 110, 900, 410, 4); fs('#9fb4c8', 3.5);
  X.save(); rr(140, 110, 900, 410, 4); X.clip(); for (let y = 130; y < 520; y += 22) line(140, y, 1040, y, 2, 'rgba(40,60,90,.2)'); X.restore();
  poly([[110, 120], [1070, 120], [1000, 60], [180, 60]]); fs('#4a3f4e', 3.5);
  rr(110, 118, 960, 12, 3); fs('#d8dde4', 2);
  // windows: left one lights up when the wife reports him missing
  const wl = o.windowOn || 0;
  for (const [wx, on] of [[230, wl], [820, 0]]) {
    rr(wx, 230, 170, 150, 4); fs(on > 0 ? '#f4d27c' : '#2a3040', 3);
    if (on > 0) glow(wx + 85, 305, 160, 'rgba(255,210,120,A)', 0.4 * on);
    const cur = on > 0 ? 30 * on : 0;
    rr(wx + 6, 236, 60 - cur, 138, 3); fs('#e9dcc8', 2); rr(wx + 104 + cur, 236, 60 - cur, 138, 3); fs('#e9dcc8', 2);
    line(wx + 85, 230, wx + 85, 380, 4, '#f4f2ea'); line(wx, 305, wx + 170, 305, 4, '#f4f2ea');
  }
  // front door
  rr(560, 280, 130, 240, 4); fs('#2f5a46', 3.5); rr(592, 304, 66, 54, 3); fs('#2a3040', 2); circ(670, 410, 7); fs('#c9a24a', 2);
  // porch light still on (flicker) + moths
  const fl = 0.85 + 0.15 * Math.sin(t * 23) * (Math.sin(t * 1.7) > 0.5 ? 1 : 0.2);
  rr(724, 300, 30, 40, 6); fs('#f6e7a8', 2.5); rr(720, 292, 38, 10, 3); fs('#3a3d48', 2);
  glow(739, 320, 150, 'rgba(255,225,140,A)', 0.55 * fl);
  a2_moth(739, 322, t, 28, 3);
  // porch floor, steps, railings
  rr(100, 516, 980, 26, 3); fs('#a9845e', 3);
  for (let i = 0; i < 3; i++) { rr(540 - i * 14, 542 + i * 22, 170 + i * 28, 22, 3); fs('#b8946a', 2.5); }
  for (const [rx0, rx1] of [[120, 520], [730, 1060]]) { line(rx0, 450, rx1, 450, 8, '#f0ece2'); for (let x = rx0; x <= rx1; x += 34) line(x, 450, x, 516, 5, '#f0ece2'); }
  // mailbox at the lawn edge
  line(1250, 640, 1250, 520, 7, '#5a4030'); rr(1205, 490, 90, 40, 14); fs('#3a4a6a', 3); rr(1285, 470, 6, 26, 2); fs('#c83b32', 1.5);
}
def('morning_alarm:home_porch', c => {
  const wT = a2_at(c, 'wife', 1.85);
  a2_porch(c.t, { windowOn: ease(clamp((c.t - wT + 0.15) / 0.35)) });
  // the morning paper is tossed in from the left and bounces onto the step
  const pu = clamp((c.tc - 0.08) / 0.55);
  if (pu > 0) {
    const px = lerp(-80, 640, ease(pu)), py = pu < 1 ? lerp(380, 548, pu) - Math.sin(pu * Math.PI) * 140 : 548 - Math.abs(Math.sin((c.tc - 0.63) * 12)) * 14 * Math.exp(-(c.tc - 0.63) * 5);
    X.save(); X.translate(px, py); X.rotate(pu < 1 ? pu * 9 : 0.1); rr(-40, -12, 80, 24, 10); fs('#e8e2d3', 2.5); line(-12, -12, -12, 12, 3, '#c83b32'); X.restore();
    if (pu >= 1 && c.tc < 0.9) lf_shake(c, c.start + 0.63, 5, 0.2);
  }
  // a bird lands on the mailbox on 'home'
  const hT = a2_at(c, 'home', 1.05), bk = ease(clamp((c.t - hT + 0.3) / 0.4));
  if (bk > 0) { const bx = lerp(1400, 1250, bk), by = lerp(380, 478, bk) - Math.sin(bk * Math.PI) * 40; X.save(); X.translate(bx, by); ell(0, 0, 14, 10); fs('#5a4a3e', 2); circ(-12, -8, 7); fs('#5a4a3e', 2); poly([[-19, -9], [-26, -6], [-19, -5]]); fs('#e8a040', 1); const fl = bk < 1 ? Math.sin(c.t * 30) * 8 : 0; poly([[0, -4], [16, -14 - fl], [12, 2]]); fs('#4a3a30', 2); X.restore(); }
}, { whipIn: 1, cam: c => ({ x: lerp(30, -40, ease(c.u)), y: 0, z: lerp(1.0, 1.035, ease(c.u)), rot: 0 }), focus: [700, 380] });

// ---------- morning_alarm:cruiser_road — a police cruiser rolls slowly along a misty country road ----------
function a2_cruiser(x, y, s, t, o = {}) {
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 4, 340, 0.45);
  X.save(); X.translate(0, -30); X.rotate(o.dip || 0); X.translate(0, 30);
  rr(-160, -80, 320, 54, 14); fs('#f4f4f0', 3.5);
  X.save(); rr(-160, -80, 320, 54, 14); X.clip(); X.fillStyle = '#1b1d24'; X.fillRect(-170, -90, 70, 80); X.fillRect(100, -90, 70, 80); X.restore();
  rr(-160, -80, 320, 54, 14); fs(null, 3.5);
  poly([[-92, -80], [-60, -124], [62, -124], [102, -80]]); fs('#f4f4f0', 3);
  poly([[-80, -84], [-54, -118], [-2, -118], [-2, -84]]); fs('#8fb0cc', 2.5); poly([[6, -84], [6, -118], [56, -118], [88, -84]]); fs('#8fb0cc', 2.5);
  rr(-36, -136, 72, 12, 4); fs('#2a2d36', 2.5);
  const ph = Math.sin(t * 10) > 0;
  rr(-34, -134, 32, 8, 3); fs(ph ? '#ff3b30' : '#5a1a18', 1.5); rr(2, -134, 32, 8, 3); fs(!ph ? '#3b7bff' : '#1a2a5a', 1.5);
  glow(-18, -130, 150, 'rgba(255,50,40,A)', ph ? 0.6 : 0.06); glow(18, -130, 150, 'rgba(50,120,255,A)', ph ? 0.06 : 0.6);
  bigText(-4, -54, 'POLICE', 20, '#1b2a52', 'center', 'Anton');
  rr(150, -70, 12, 14, 3); fs('#fff6d0', 2); rr(-162, -70, 10, 14, 3); fs(o.brake ? '#ff4a3a' : '#a8322a', 2);
  if (o.brake) glow(-166, -63, 70, 'rgba(255,50,40,A)', 0.75);
  rr(160, -62, 14, 32, 3); fs('#2a2d36', 2);
  X.restore();
  wheel(-100, -24, 26, o.spin || 0); wheel(100, -24, 26, o.spin || 0);
  X.restore();
}
def('morning_alarm:cruiser_road', c => {
  lf_road(c.t, { dawn: true });
  // 25 Nov continuity: this IS patrol car 1 arriving, in the same world as morning_alarm:road_wide (life/road.js ROAD_LIFE):
  // a closer camera on that layout. The van sits open at its road_wide spot (640,585); the cruiser rolls in from the left
  // behind it, brakes on 'deserted' and settles into its parked spot right of the van (ROAD_LIFE.car1), where the next cut finds it.
  const P = ROAD_LIFE.car1, dT = a2_at(c, 'deserted', 1.2), d = c.t - dT;
  const x = d < 0 ? lerp(380, P.x - 40, ease(clamp(c.tc / Math.max(0.5, dT - c.start)))) : P.x - 40 * Math.exp(-4 * d);
  X.save(); lf_cam(1000, 320, 1.45);
  lf_roadCruiser(x, P.y, P.s, c.t, { ph: P.ph, moving: d < 0, brake: d > 0 && d < 1.2, spin: d < 0 ? c.t * 6 : 0 });
  lf_vanOpen(640, 585, 1.1, { open: true, cash: 0.68 });
  X.restore();
  // foreground mist bands drifting right to left
  for (let i = 0; i < 3; i++) { const mx = ((-c.t * (30 + i * 14) + i * 400) % 1800 + 1800) % 1800 - 300; X.fillStyle = `rgba(215,225,240,${(0.1 + i * 0.03).toFixed(2)})`; rr(mx, 520 + i * 40, 700, 46, 23); X.fill(); }
  // dew-heavy pine branch in the foreground corner, swaying
  X.save(); X.translate(-20, 120); X.rotate(Math.sin(c.t * 0.9) * 0.03); for (let i = 0; i < 6; i++) { poly([[0, i * 30], [260 - i * 30, i * 30 + 14], [0, i * 30 + 26]]); fs('#0f1a24', 0); } X.restore();
}, { cam: c => ({ x: lerp(-20, 30, ease(c.u)), y: 0, z: lerp(1.0, 1.035, ease(c.u)), rot: 0 }), focus: [640, 480], hand: 1.5 });

// ---------- fbi_watches_tape:agent_bust — the unnamed agent leans back and taps Ghantt's photo ----------
def('fbi_watches_tape:agent_bust', c => {
  lf_fbi(c.t);
  lf_dust(c.t, 10);
  // pinned papers around the photo
  paper(330, 180, 150, 110, -0.08, 5); paper(330, 340, 150, 110, 0.06, 5); pin(330, 135); pin(330, 295);
  // Ghantt's pinned photo (one of the five convicted: may be named on screen)
  const kT = a2_at(c, 'knows', 0.55), sT = a2_at(c, 'suspect', 1.75);
  const tapAt = tt => { const dd = c.t - tt; return dd > 0 && dd < 0.35 ? Math.sin(dd / 0.35 * Math.PI) : 0; };
  const tap = Math.max(tapAt(kT), tapAt(sT));
  const jig = (c.t > kT ? Math.exp(-6 * (c.t - kT)) : 0) + (c.t > sT ? Math.exp(-6 * (c.t - sT)) : 0);
  photo(560, 250, 200, 220, () => { X.fillStyle = '#243a62'; X.fillRect(-100, -130, 200, 260); lf_bust(0, -18, 0.85, LF_CAST.ghantt, { face: 1, eyes: 'dot', t: c.t }); }, -0.03 + Math.sin(c.t * 30) * 0.03 * jig, 'DAVID GHANTT');
  pin(560, 150, '#2c7a44');
  // red marker circle draws round the photo on 'suspect', stamp beside it
  const ru = clamp((c.t - sT) / 0.5);
  if (ru > 0) { X.save(); X.strokeStyle = '#e03c34'; X.lineWidth = 6; X.beginPath(); X.ellipse(560, 255, 135, 150, -0.1, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ru); X.stroke(); X.restore(); }
  stamp(780, 140, 'SUSPECT', a2_u(c, 'suspect', 0.35, 1.75), '#c83b32', 0.12, 40);
  // the agent's chair back, then the agent leaning back as he reaches for the board
  const leanK = ease(clamp(c.tc / 0.5));
  X.save(); X.translate(960, 720); X.rotate(0.07 * leanK); X.translate(-960, -720);
  rr(830, 300, 270, 440, 40); fs('#2a2228', 3.5);
  lf_bust(960, 440, 1.7, LF_CAST.fbi, { face: -1, eyes: 'sly', mouth: c.t > sT ? 'smile' : '', t: c.t });
  X.restore();
  // reaching arm: shoulder -> elbow -> finger on the photo, tapping on 'knows' and 'suspect'
  const reach = ease(a2_u(c, 'fbi', 0.4, 0.35));
  const sx = 880, sy = 560, hx = lerp(860, 650 + 18 * tap, reach), hy = lerp(620, 330 - 6 * tap, reach), ex = lerp(860, 760, reach), ey = lerp(640, 560, reach);
  line(sx, sy, ex, ey, 30, INK); line(sx, sy, ex, ey, 24, '#222836');
  line(ex, ey, hx + 20, hy + 26, 30, INK); line(ex, ey, hx + 20, hy + 26, 24, '#222836');
  circ(hx + 22, hy + 28, 15); fs('#eef0f4', 2.5);
  circ(hx, hy, 20); fs('#efc098', 3); line(hx - 6, hy - 6, hx - 22 - 8 * tap, hy - 18, 10, INK); line(hx - 6, hy - 6, hx - 22 - 8 * tap, hy - 18, 6, '#efc098');
  if (tap > 0.6) for (let i = 0; i < 3; i++) { const a = -2.4 + i * 0.5; line(hx - 30 + Math.cos(a) * 14, hy - 24 + Math.sin(a) * 14, hx - 30 + Math.cos(a) * 30, hy - 24 + Math.sin(a) * 30, 3, '#f2c14e'); }
}, { push: [1.0, 1.035], focus: [700, 340], hand: 1.4 });

// ---------- fbi_watches_tape:monitor_star — the CRT: tiny Ghantt mid-stack as a gold star sticker slaps onto the screen ----------
function a2_star(x, y, r, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
  X.closePath(); fs('#f2c14e', 3.5); X.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = (i % 2 ? r * 0.45 : r) * 0.62; X.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2 - 3); }
  X.closePath(); X.fillStyle = 'rgba(255,246,200,.45)'; X.fill(); X.restore();
}
def('fbi_watches_tape:monitor_star', c => {
  // whole cut is under EVERYMAN: monitor and star stay left of x = 880, bottom-right kept clear
  room(560, '#121a26', '#18202c');
  rr(160, 560, 760, 30, 6); fs('#3a3028', 3);
  glow(520, 330, 420, 'rgba(72,235,135,A)', 0.18 + 0.03 * Math.sin(c.t * 11));
  lf_dust(c.t, 10);
  const mT = a2_at(c, 'missed', 0.8), paused = c.t > mT, stT = a2_at(c, 'starring', 1.68);
  const jit = paused ? (Math.sin(c.t * 47) > 0.6 ? 3 : 0) : 0;
  const frozenT = paused ? mT : c.t;
  a2_crtMonitor(520, 320, 600, 380, c.t, () => {
    X.fillStyle = '#2c3a34'; X.fillRect(-320, -200, 640, 400);
    for (let i = -6; i < 7; i++) line(i * 60, -190, i * 90, 190, 1.5, 'rgba(0,0,0,.2)');
    lf_vanOpen(170, 120, 0.62, { open: true, cash: 0.7, sag: 4 });
    X.save(); X.translate(0, jit);
    lf_ghantt({ x: -60, y: 140, s: 0.62, face: 1, pose: 'carry', mouth: 'smile', eyes: 'dot', hold: (hx, hy) => lf_cashCube(hx - 22, hy - 30 - Math.abs(Math.sin(frozenT * 2.6)) * 20, 50, 34, 0.22), t: frozenT + (paused ? Math.sin(c.t * 3) * 0.02 : 0) });
    X.restore();
    if (paused) { X.fillStyle = 'rgba(200,255,220,.10)'; X.fillRect(-300, -40 + ((c.t * 220) % 200) - 100, 600, 6); }
  }, paused ? '00:51:07' : `00:51:0${Math.floor((c.t * 2) % 7)}`, paused ? '❚❚ PAUSE  CAM 02' : '▶ PLAY  CAM 02');
  // tape tag on the bezel
  lf_tag(520, 104, 'STARRING GHANTT', a2_u(c, 'starring', 0.3, 1.68), 32, '#2c7a44');
  // a hand slaps a gold star sticker beside tiny Ghantt on 'starring'
  const d = c.t - stT, app = ease(clamp((d + 0.4) / 0.4));
  const sx = 400, sy = 300;
  if (d > 0) {
    const sq = d < 0.18 ? 1 + 0.25 * Math.sin(d / 0.18 * Math.PI) : 1;
    X.save(); X.translate(sx, sy); X.scale(sq, 1 / sq); a2_star(0, 0, 58, -0.12); X.restore();
    glint(sx + 36, sy - 40, 1.2, c.t);
    if (d < 0.5) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r0 = 70 + d * 160; line(sx + Math.cos(a) * r0, sy + Math.sin(a) * r0, sx + Math.cos(a) * (r0 + 24), sy + Math.sin(a) * (r0 + 24), 4, `rgba(242,193,78,${(1 - d / 0.5).toFixed(2)})`); }
  }
  lf_shake(c, stT, 10, 0.28);
  const ret = ease(clamp((d - 0.25) / 0.4)), hk = app - ret;
  if (hk > 0.01) { if (d <= 0) a2_star(lerp(-60, sx - 20, hk), lerp(-60, sy - 30, hk), 58, -0.4); lf_hand(lerp(-80, sx - 30, hk), lerp(-100, sy - 50, hk), -Math.PI * 0.78, 1.0, '#222836', '#eef0f4', '#efc098'); }
}, { push: [1.0, 1.035], focus: [520, 330], hand: 1.4 });
