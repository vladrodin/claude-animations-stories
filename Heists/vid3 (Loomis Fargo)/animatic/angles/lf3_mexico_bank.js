// LOOMIS FARGO — lf3_mexico_bank.js: Act III (Mexico) + Act IV (Bank & Mansion) (shots 32–47, 81 cuts)
// Brink's-Mat sketch craft bar: active camera dynamics, live optical magnifier, 3D card flips,
// reaching hands, physical props/gags, word-synced choreography, zero static text-box slides.

// ---------- ACT 3 LOCAL HELPERS (prefix a3_) ----------
const a3_GHANTT_MX = Object.assign({}, LF_CAST.ghantt, {
  col: '#cbb692', col2: '#f4efe2', tie: '', badge: '', legCol: '#465466', shoe: '#584130'
});

function a3_w(c, word) {
  const wt = c.w(word, c.start - 0.14);
  if (wt < 1e8) return wt;
  return c.w(word);
}
function a3_u(c, word, d = 0.35, fallbackOff = 0.1) {
  const wt = a3_w(c, word);
  if (wt < 1e8) return (c.t - wt) / d;
  return (c.tc - fallbackOff) / d;
}

function a3_pie(x, y, r, sweepU, sliceU, t) {
  // Animated emerald $14M pie chart with a microscopic golden 0.35% sliver carving out at right
  X.save(); X.translate(x, y);
  ell(6, 12, r * 1.02, r * 1.02); X.fillStyle = 'rgba(0,0,0,.32)'; X.fill();
  // Base brass plate
  circ(0, 0, r + 10); fs('#c8a248', 3.5);
  circ(0, 0, r); fs('#18362a', 2.5);
  const sw = ease(clamp(sweepU)) * Math.PI * 2;
  if (sw > 0.01) {
    X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + sw); X.closePath();
    fs('#3ea35c', 3);
    // Subtle bill-texture rings inside green pie
    X.save(); X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r - 6, -Math.PI / 2, -Math.PI / 2 + sw); X.closePath(); X.clip();
    circ(0, 0, r * 0.78); fs(null, 2);
    bigText(-22, -16, '$14,000,000', 34, '#132a18', 'center', 'Anton');
    bigText(-22, 22, '99.65% TO CREW', 18, '#e8f8ec', 'center', 'Hand');
    X.restore();
  }
  // Razor-thin golden 0.35% sliver pulling slightly outward to the right
  if (sliceU > 0) {
    const su = ease(clamp(sliceU));
    const pull = 18 * su;
    X.save(); X.translate(pull, 0);
    X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r + 2, -0.045, 0.045); X.closePath();
    fs('#f4c84a', 2.6);
    glow(r * 0.72, 0, 56, 'rgba(255,214,80,A)', 0.45 * su);
    glint(r * 0.85, 0, 0.7 * su, t);
    X.restore();
  }
  X.restore();
}

function a3_suitcaseBurst(x, y, s, burstU, t) {
  // Carry-on suitcase straining & popping open as 1 ton of $20s bursts out
  const b = ease(clamp(burstU));
  const vib = b > 0.15 && b < 0.85 ? Math.sin(t * 58) * 5 * (1 - Math.abs(b - 0.5) * 1.6) : 0;
  X.save(); X.translate(x + vib, y); X.scale(s, s);
  ell(0, 18, 128, 18); X.fillStyle = 'rgba(0,0,0,.34)'; X.fill();
  // Suitcase bottom shell
  rr(-110, -82, 220, 96, 14); fs('#6b472d', 3.5);
  rr(-96, -70, 192, 72, 8); fs('#573822', 0);
  // Overflowing bills bursting out once b > 0.25
  if (b > 0.2) {
    const k = ease((b - 0.2) / 0.8);
    for (let i = 0; i < 9; i++) {
      const ang = -Math.PI * 0.88 + i * 0.22;
      const dist = k * (70 + (i % 3) * 44);
      X.save();
      X.translate(Math.cos(ang) * dist, -66 + Math.sin(ang) * dist * 0.9 - k * 14);
      X.rotate((i - 4) * 0.25 + k * 0.6);
      lf_billStack(0, 0, 0.78, i % 2 ? '#e8c448' : '#f2ebd6', 0);
      X.restore();
    }
  }
  // Hinged lid popping wide open
  X.save(); X.translate(-110, -82); X.rotate(-b * 1.15);
  rr(0, -34, 220, 36, 12); fs('#7c5336', 3.5);
  rr(76, -54, 68, 22, 8); fs(null, 5);
  X.restore();
  // Snapping leather straps
  const snap = b > 0.35 ? (b - 0.35) * 28 : 0;
  rr(-62 - snap, -86, 18, 100, 3); fs('#3d2616', 2);
  rr(44 + snap, -86, 18, 100, 3); fs('#3d2616', 2);
  X.restore();
}

function a3_xrayBelt(x, y, u, t) {
  // Physical airport customs X-ray scanner on the green desk
  X.save(); X.translate(x, y);
  // Conveyor bed
  rr(-440, 48, 880, 44, 10); fs('#3a4250', 3.5);
  for (let i = 0; i < 16; i++) {
    const rx = -410 + ((i * 58 + t * 70) % 820);
    circ(rx, 70, 9); fs('#687488', 2);
  }
  // Small normal suitcase cruising cleanly out the right side
  const okX = lerp(90, 355, ease(clamp(u * 1.15)));
  suitcase(okX, 46, 0.56, '#7b5538');
  lf_tick(okX, -38, clamp((u - 0.15) / 0.3), 1.1, '#4ad674');
  // Central X-ray scanner tunnel housing
  rr(-140, -130, 280, 182, 12); fs('#cbd3de', 3.5);
  rr(-118, -108, 236, 118, 8); fs('#142a3c', 3);
  // Glowing cyan X-ray screen showing jammed dense block
  glow(0, -48, 120, 'rgba(80,220,255,A)', 0.28 + 0.08 * Math.sin(t * 9));
  rr(-96, -88, 192, 82, 4); fs('#1c4c64', 2);
  bigText(0, -64, 'X-RAY · CUSTOMS', 18, '#8be8ff', 'center', 'Hand');
  bigText(0, -30, '2,000+ LBS!', 30, '#ff6050', 'center', 'Anton');
  // Vinyl lead flaps at tunnel entrance
  for (let i = 0; i < 5; i++) { rr(-142, -96 + i * 28, 14, 24, 2); fs('#252b36', 1.5); }
  // Flashing red alarm dome on top
  const flash = Math.sin(t * 14) > 0;
  rr(-34, -158, 68, 30, 8); fs('#323846', 2.5);
  circ(0, -162, 18); fs(flash ? '#ff3c30' : '#7a1c18', 2.5);
  if (flash) glow(0, -162, 76, 'rgba(255,60,48,A)', 0.65);
  // Giant 1-ton green cash mountain jammed hard into left tunnel mouth
  const jam = Math.sin(t * 26) * 4 * (u > 0.2 ? 1 : 0);
  lf_cashCube(-375 + jam, -118, 224, 166, 0.28);
  bigText(-263 + jam, -35, '1 TON $20s', 28, '#f6f1e0', 'center', 'Anton');
  lf_cross(-263, -152, clamp((u - 0.25) / 0.3), 1.45, '#e83e35');
  X.restore();
}

function a3_calFlip(x, y, monA, dayA, monB, dayB, flipU, s = 1.25) {
  // Physical calendar where top sheet peels up and flips away cleanly
  const f = ease(clamp(flipU));
  X.save(); X.translate(x, y); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-70, -78, 152, 172, 10); X.fill();
  // Bottom revealed date
  lf_cal(0, 0, monB, dayB, 1);
  // Top peeling page curling upward
  if (f < 0.99) {
    X.save();
    X.translate(0, -86);
    X.scale(1, Math.max(0.02, Math.cos(f * Math.PI * 0.52)));
    X.rotate(-f * 0.14);
    X.translate(0, 86);
    lf_cal(0, 0, monA, dayA, 1);
    X.restore();
  }
  // Spiral wire binding rings at top
  for (const rx of [-46, -16, 16, 46]) { rr(rx - 5, -98, 10, 22, 4); fs('#b6beca', 2); }
  X.restore();
}

function a3_miniBank(x, y, s = 1, alarm = false, t = 0, label = 'BANK') {
  // Miniature bank model on the green desk (pivot = bottom centre)
  X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 6, 134, 16); X.fillStyle = 'rgba(0,0,0,.32)'; X.fill();
  rr(-112, -154, 224, 154, 5); fs('#ded7c5', 3);
  poly([[-128, -152], [0, -218], [128, -152]]); fs('#ccc3ae', 3);
  for (let i = 0; i < 4; i++) { rr(-92 + i * 52, -134, 24, 114, 2); fs('#f2ede0', 2); }
  rr(-24, -64, 48, 64, 3); fs('#5e422c', 2.5);
  bigText(0, -172, label, 24, '#242a34', 'center', 'Anton');
  if (alarm) {
    const on = Math.sin(t * 14) > 0;
    circ(0, -234, 16); fs(on ? '#ff3830' : '#7a1c18', 2.5);
    if (on) glow(0, -234, 88, 'rgba(255,56,48,A)', 0.7);
  }
  X.restore();
}

function a3_laserGate(x, y, h, label, tripped, t) {
  // Glowing red $10,000 federal laser tripwire between steel posts
  X.save(); X.translate(x, y);
  rr(-18, -h / 2 - 20, 36, 26, 6); fs('#454e5e', 3);
  rr(-18, h / 2 - 6, 36, 26, 6); fs('#454e5e', 3);
  const pulse = 0.72 + 0.28 * Math.sin(t * 16);
  line(0, -h / 2 + 4, 0, h / 2 - 4, 9, `rgba(255,60,48,${(0.45 * pulse).toFixed(2)})`);
  line(0, -h / 2 + 4, 0, h / 2 - 4, 4, '#ff4038');
  glow(0, 0, 90, 'rgba(255,50,40,A)', tripped ? 0.55 * pulse : 0.26 * pulse);
  if (label) {
    rr(-76, -h / 2 - 64, 152, 38, 6); fs('#c83b32', 2.5);
    bigText(0, -h / 2 - 45, label, 22, '#fff', 'center', 'Anton');
  }
  X.restore();
}

function a3_loomisBundle(x, y, s = 1, rot = 0, band = 'LOOMIS', t = 0) {
  // High-detail strapped $9,500 stack of crisp $20 bills (sharp under 1.6x optical magnifier!)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-96, -42, 200, 108, 8); X.fill();
  // Layered bill edges underneath for genuine thickness
  for (let i = 4; i >= 1; i--) {
    rr(-98, -46 + i * 7, 196, 86, 6); fs(i % 2 ? '#347442' : '#438e52', 2);
  }
  // Top crisp $20 bill face
  rr(-98, -46, 196, 86, 6); fs('#5cb86e', 2.6);
  rr(-88, -36, 176, 66, 3); fs('#72ca82', 1.6);
  // Corner 20 numerals
  bigText(-74, -22, '20', 14, '#1b4725', 'center', 'Anton');
  bigText(74, -22, '20', 14, '#1b4725', 'center', 'Anton');
  bigText(-74, 18, '20', 14, '#1b4725', 'center', 'Anton');
  bigText(74, 18, '20', 14, '#1b4725', 'center', 'Anton');
  // Oval portrait watermark under strap
  ell(0, -3, 28, 22); fs('#54a864', 1.4);
  // Original yellow-and-red LOOMIS vault paper strap
  rr(-34, -48, 68, 92, 2); fs('#f4d252', 2.4);
  rr(-34, -22, 68, 38, 1); fs('#c83b32', 1.8);
  bigText(0, -3, band, 19, '#fff', 'center', 'Anton');
  bigText(0, -33, 'VAULT', 10, '#6a4810', 'center', 'Hand');
  bigText(0, 29, '$9,500', 11, '#6a4810', 'center', 'Anton');
  if (t > 0) glint(22, -32, 0.45, t);
  X.restore();
}

function a3_ring(x, y, s = 1, t = 0) {
  // Gleaming gold diamond ring prop
  X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 44, 48, 10); X.fillStyle = 'rgba(0,0,0,.28)'; X.fill();
  circ(0, 6, 38); X.lineWidth = 12; X.strokeStyle = '#e8bd4a'; X.stroke();
  circ(0, 6, 44); fs(null, 2.5); circ(0, 6, 32); fs(null, 2);
  // Diamond setting at top
  poly([[-22, -36], [22, -36], [14, -56], [-14, -56]]); fs('#cceeff', 2.5);
  poly([[-22, -36], [0, -18], [22, -36]]); fs('#9bd8f8', 2.5);
  line(-14, -56, 0, -18, 1.8, '#fff'); line(14, -56, 0, -18, 1.8, '#fff');
  glint(16, -50, 0.95, t);
  X.restore();
}

function a3_stampHand(x, y, u, text, col = '#c83b32', rot = -0.14, sleeve = '#2c3d58', sz = 54) {
  // Reaching mitten hand slams a wooden rubber stamp onto (x,y), leaves crisp ink, lifts away
  if (u > 0.32) stamp(x, y, text, clamp((u - 0.32) / 0.25), col, rot, sz);
  if (u <= 0 || u >= 1.15) return;
  let dy = 0, sc = 1;
  if (u < 0.34) { const k = ease(u / 0.34); dy = lerp(-340, 0, k); sc = lerp(1.22, 1.0, k); }
  else if (u < 0.56) { dy = 0; sc = 0.98; }
  else { const k = ease((u - 0.56) / 0.55); dy = lerp(0, -380, k); sc = lerp(1.0, 1.2, k); }
  X.save(); X.translate(x, y + dy); X.rotate(rot * 0.5); X.scale(sc, sc);
  // Wooden stamp block
  rr(-84, -36, 168, 44, 8); fs('#5c3c24', 3);
  rr(-78, 4, 156, 14, 3); fs(col, 2);
  rr(-24, -108, 48, 76, 14); fs('#7c5234', 3);
  // Reaching hand gripping handle from above-right
  lf_hand(18, -92, -2.55, 0.85, sleeve, '#f0ece0');
  X.restore();
}

function a3_houseClipped(x, y, frac, s = 1.25, col = '#f0ead8', roof = '#9a3b34') {
  // Properly clipped fractional slice of a house (e.g. 0.3 of the 5th house for 4.3x)
  const w = 68 * s, h = 92 * s;
  X.save();
  X.beginPath(); X.rect(x - w / 2, y - 54 * s, w * clamp(frac), h); X.clip();
  lf_house(x, y, s, col, roof);
  X.restore();
  // Crisp dashed cut line showing the exact 0.3 slice
  const cutX = x - w / 2 + w * clamp(frac);
  X.save(); X.strokeStyle = '#f2c14e'; X.lineWidth = 3; X.setLineDash([6, 5]);
  X.beginPath(); X.moveTo(cutX, y - 56 * s); X.lineTo(cutX, y + 26 * s); X.stroke();
  X.restore();
}

function a3_safeBox(x, y, s, openU, t) {
  // Metallic bank safe-deposit drawer sliding open to show packed $20s
  const op = ease(clamp(openU));
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-104, -64, 208, 128, 8); fs('#454e5e', 3.5);
  rr(-92, -52, 184, 104, 5); fs('#242a36', 2.5);
  // Sliding inner metal tray
  X.save(); X.translate(0, op * 24);
  rr(-86, -44, 172, 88, 4); fs('#768092', 3);
  if (op > 0.12) {
    lf_billStack(-32, -2, 0.85, '#e8c448', 0.14 * op);
    lf_billStack(32, -2, 0.85, '#f0e6c0', 0.14 * op);
    glint(44, -22, 0.55 * op, t);
  }
  // Front handle & lock cylinder
  rr(-24, 24, 48, 12, 4); fs('#c8a248', 2);
  circ(64, 30, 8); fs('#d8b858', 2);
  X.restore();
  X.restore();
}

function a3_webNodes(cx, cy, t, coreU, outerU, ringU = 0) {
  // Animated 8 -> 24 expanding radial conspiracy web on the green desk
  const cK = clamp(coreU), oK = clamp(outerU);
  // Subtle concentric guide rings
  X.save(); X.strokeStyle = 'rgba(240,226,184,.15)'; X.lineWidth = 2; X.setLineDash([8, 8]);
  circ(cx, cy, 118); X.stroke();
  if (oK > 0) { circ(cx, cy, 246); X.stroke(); }
  X.restore();
  // Red yarn shooting outward from 8 core nodes to 16 yellow accomplice nodes
  if (oK > 0) {
    for (let i = 0; i < 16; i++) {
      const nU = clamp((oK * 16 - i * 0.72) / 2.2);
      if (nU <= 0) continue;
      const ca = Math.floor(i / 2) * Math.PI * 2 / 8;
      const oa = i * Math.PI * 2 / 16 + 0.1;
      const x1 = cx + Math.cos(ca) * 116, y1 = cy + Math.sin(ca) * 102;
      const x2 = cx + Math.cos(oa) * 265, y2 = cy + Math.sin(oa) * 212;
      lf_pinYarn(x1, y1, x2, y2, nU, '#d84038');
      if (nU > 0.55) {
        const sc = easeOutBack((nU - 0.55) / 0.45);
        X.save(); X.translate(x2, y2); X.scale(sc, sc);
        circ(0, 0, 20); fs('#e8c448', 2.8);
        circ(0, -4, 6); fs('#2d2518', 0);
        X.beginPath(); X.arc(0, 12, 10, Math.PI, 0); fs('#2d2518', 0);
        X.restore();
      }
    }
  }
  // Core 8 crimson nodes + inner connections
  for (let i = 0; i < 8; i++) {
    const nU = clamp((cK * 8 - i * 0.65) / 1.6);
    if (nU <= 0) continue;
    const a = i * Math.PI * 2 / 8;
    const nx = cx + Math.cos(a) * 116, ny = cy + Math.sin(a) * 102;
    const na = ((i + 1) % 8) * Math.PI * 2 / 8;
    if (cK > 0.5) line(nx, ny, cx + Math.cos(na) * 116, cy + Math.sin(na) * 102, 2.5, 'rgba(216,64,56,.55)');
    const sc = easeOutBack(nU);
    X.save(); X.translate(nx, ny); X.scale(sc, sc);
    circ(0, 0, 24); fs('#c83b32', 3);
    circ(0, -5, 7); fs('#fff', 0);
    X.beginPath(); X.arc(0, 14, 12, Math.PI, 0); fs('#fff', 0);
    X.restore();
  }
  // Center $14M hub
  lf_billStack(cx, cy, 1.05, '#e8c448', 0.25);
  // Optional animated red grease-pencil circle around all 24
  if (ringU > 0) {
    X.save(); X.strokeStyle = '#ff3e32'; X.lineWidth = 8; X.lineCap = 'round';
    X.beginPath(); X.ellipse(cx, cy, 310, 250, -0.04, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(clamp(ringU)));
    X.stroke(); X.restore();
  }
}

function a3_countyCard(x, y, name, num, litU, t) {
  const u = ease(clamp(litU));
  X.save(); X.translate(x, y); X.scale(0.86 + 0.14 * u, 0.86 + 0.14 * u);
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-124, -104, 260, 222, 12); X.fill();
  rr(-130, -110, 260, 220, 12); fs('#efe8d6', 3.5);
  rr(-130, -110, 260, 48, 12); fs(u > 0.2 ? '#2b507e' : '#4a5568', 3);
  bigText(0, -86, name, 24, '#fff', 'center', 'Anton');
  // Stylized NC county polygon map inside card
  poly([[-88, -28], [18, -42], [92, -10], [74, 62], [-22, 74], [-96, 36]]);
  fs(u > 0.3 ? '#88c48a' : '#b8c0b4', 2.5);
  if (u > 0.3) {
    glow(0, 14, 85, 'rgba(242,193,78,A)', 0.35 * u);
    const p = 1 + 0.18 * Math.sin(t * 6 + x);
    circ(-24, 10, 9 * p); fs('#e03b32', 2);
    circ(34, 28, 8 * p); fs('#e8c448', 2);
    lf_billStack(12, -4, 0.52, '#e8c448', 0);
  }
  bigText(0, 92, num, 18, '#384050', 'center', 'Hand');
  X.restore();
}

function a3_palmShutter(t) {
  // Close-up through warm wooden shutters onto turquoise Caribbean coast & swaying palms
  const g = X.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#58c6dc'); g.addColorStop(0.55, '#8ee0ec'); g.addColorStop(1, '#2694ad');
  X.fillStyle = g; X.fillRect(-100, -100, W + 200, H + 200);
  // Distant horizon & gentle whitecap waves
  X.fillStyle = '#1f839c'; X.fillRect(-100, 430, W + 200, 340);
  for (let i = 0; i < 10; i++) {
    const wx = ((i * 170 + t * 26) % 1500) - 100;
    line(wx, 470 + (i % 3) * 44, wx + 64, 470 + (i % 3) * 44, 4, 'rgba(255,255,255,.45)');
  }
  // Distant quiet sailboat
  const bx = lerp(920, 760, (t * 0.04) % 1);
  poly([[bx - 36, 442], [bx + 36, 442], [bx + 24, 458], [bx - 24, 458]]); fs('#f4efe2', 2);
  poly([[bx, 386], [bx, 440], [bx + 34, 440]]); fs('#fff', 2);
  // Swaying palm tree silhouette left
  const sw = Math.sin(t * 1.5) * 16;
  line(280, 740, 340 + sw * 0.4, 240, 22, '#4a3a26');
  for (const [dx, dy] of [[-170, 30], [-130, -50], [-40, -90], [80, -80], [160, -20], [175, 55]]) {
    X.beginPath(); X.moveTo(340 + sw * 0.4, 240);
    X.quadraticCurveTo(340 + dx * 0.6 + sw, 210 + dy * 0.4, 340 + dx + sw * 1.3, 240 + dy);
    X.lineWidth = 14; X.strokeStyle = '#2f6e36'; X.lineCap = 'round'; X.stroke();
  }
  // Foreground wooden louvered shutter frames left & right
  rr(-60, -40, 220, H + 80, 6); fs('#6e4a32', 4);
  rr(W - 160, -40, 220, H + 80, 6); fs('#6e4a32', 4);
  for (let sy = 40; sy < H; sy += 34) {
    line(-40, sy, 146, sy + 10, 4, '#4c3220');
    line(W - 146, sy + 10, W + 40, sy, 4, '#4c3220');
  }
  rr(-60, -40, W + 120, 88, 0); fs('#5c4434', 4);
  rr(-60, H - 72, W + 120, 120, 0); fs('#5c4434', 4);
}

// =================================================================================================
// SHOTS 32–47 (81 UNIQUE KEYS)
// =================================================================================================

// --- 32. split_math (5 cuts) ---
def('split_math:map_wide', c => {
  const u = ease(clamp(c.tc / 1.85));
  lf_map(c.t, { route: u });
  // Live animated plane flying along the quadratic Charlotte -> Playa del Carmen route
  const p0 = [865, 205], ctrl = [790, 420], p1 = [642, 575];
  const px = (1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * ctrl[0] + u * u * p1[0];
  const py = (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * ctrl[1] + u * u * p1[1];
  X.save(); X.translate(px, py); X.rotate(2.15); plane(0, 0, 0.28, 1, c.t); X.restore();
  lf_cashCube(910, 130, 118, 84, 0.22);
  if (u > 0.6) suitcase(572, 608, 0.55 * ease((u - 0.6) / 0.4), '#6c4932');
  lf_tag(640, 82, 'CHARLOTTE → MEXICO', lf_u(c, 'ghantt'), 32);
}, { push: [1.0, 1.08], focus: [760, 380], whipIn: 1 });

def('split_math:split_math_cut1', c => {
  lf_desk(c.t);
  // Crew pulling off with ~$14M cube rolling left to right across the blotter
  const cx = lerp(420, 660, ease(clamp(c.tc / 1.6)));
  lf_cashCube(cx - 210, 275, 420, 240, 0.3);
  car(cx + 255, 515, 1.05, 1, '#3b4e6c');
  line(cx + 150, 465, cx + 195, 480, 5, '#c8b482');
  counter(640, 136, 14000000, clamp(c.u * 1.4), 76, '#5ce082', '$');
}, { cam: c => ({ x: lerp(35, -35, ease(c.u)), y: 0, z: 1.04, rot: -0.012 }), hand: 1.5 });

def('split_math:pie_full', c => {
  lf_desk(c.t);
  const sweepU = clamp(c.tc / 0.9);
  const sliceU = a3_u(c, 'fifty', 0.55, 1.9);
  a3_pie(640, 396, 200, sweepU, sliceU, c.t);
  // Reaching hand sliding a brass divider onto the 0.35% edge when "fifty" lands
  if (sliceU > -0.3) {
    const hu = ease(clamp((sliceU + 0.3) / 0.65));
    lf_hand(lerp(1160, 895, hu), lerp(240, 392, hu), 1.45, 0.82, '#2c3e58', '#f0ece0');
  }
  if (sliceU > 0.25) lf_tag(995, 510, '$50,000 SLIVER', sliceU - 0.2, 26, '#c83b32');
}, { push: [1.0, 1.12], focus: [810, 395] });

def('split_math:sliver_cu', c => {
  lf_desk(c.t);
  const drawSliver = () => {
    a3_pie(330, 395, 360, 1, 1, c.t);
    lf_billStack(910, 415, 1.15, '#f2c84a', 0.24);
  };
  drawSliver();
  // Live optical magnifier zooming straight onto the razor-thin golden sliver!
  const lx = lerp(960, 710, ease(clamp(c.tc / 0.85))), ly = 395;
  lf_lensed(lx, ly, 132, 1.8, drawSliver);
  lf_mag(lx, ly, 132, 0.72);
  lf_tag(640, 94, '$50,000 · BARELY A THIRD OF ONE PERCENT', lf_cu(c, 0.15, 0.0), 30, '#c83b32');
}, { cam: c => ({ x: lerp(15, -55, ease(c.u)), y: 6, z: lerp(1.0, 1.18, ease(c.u)), rot: 0.015 }), focus: [720, 395] });

def('split_math:desk_calc', c => {
  lf_dayDesk(c.t, { props: false });
  const hit = a3_u(c, 'third', 0.3, 0.2);
  lf_shake(c, a3_w(c, 'third'), 10, 0.28);
  // Physical 1997 desktop adding machine shifted left (cx=520) so bottom-right banter card stays 100% clear
  X.save(); X.translate(-120, 0);
  const tapeH = lerp(24, 118, ease(clamp(hit)));
  rr(505, 198 - tapeH, 270, tapeH + 14, 4); fs('#f5f0e2', 2.5);
  if (tapeH > 60) {
    bigText(640, 198 - tapeH + 34, '$50,000 ÷ $14,000,000', 18, '#384050', 'center', 'Hand');
    bigText(640, 198 - tapeH + 68, '= 0.00357', 24, '#c83b32', 'center', 'Anton');
  }
  rr(420, 194, 440, 395, 18); fs('#2d3544', 4);
  rr(456, 228, 368, 108, 8); fs('#8fb693', 3);
  const pct = (0.35 * ease(clamp(c.tc / 0.55))).toFixed(2) + '%';
  bigText(640, 284, pct, 74, '#132418', 'center', 'Anton');
  // Tactile calculator keypad
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
    const eq = r === 2 && k === 3;
    rr(468 + k * 88, 362 + r * 66, 72, 50, 7); fs(eq ? '#d4583c' : '#4a5468', 2.5);
    bigText(504 + k * 88, 388 + r * 66, eq ? '=' : ['7','8','9','÷','4','5','6','×','1','2','3'][r*4+k], 24, '#fff', 'center', 'Anton');
  }
  X.restore();
  // Reaching finger tapping the '=' button cleanly from below, far left of the bottom-right banter box
  const fu = ease(clamp(c.tc / 0.45));
  lf_hand(lerp(760, 655, fu), lerp(680, 522, fu), -0.12, 0.78, '#2b3e58', '#f0ece0');
}, { push: [1.02, 1.11], focus: [520, 330], hand: 1.4 });

// --- 33. trust_bet (6 cuts) ---
def('trust_bet:map_split', c => {
  lf_map(c.t, { route: 1 });
  lf_cashCube(835, 130, 195, 145, 0.3);
  bigText(932, 202, '99.65%', 34, '#f6f2e2', 'center', 'Anton');
  suitcase(575, 590, 0.78, '#6a4832');
  lf_tag(640, 84, '99.65% NORTH · 0.35% SOUTH', lf_cu(c, 0.15, 0.0), 32);
}, { push: [1.0, 1.09], focus: [800, 260], whipIn: -1 });

def('trust_bet:coin_cu', c => {
  lf_desk(c.t);
  // Copper 1c coin rolling right and bumping softly into a tall cash stack
  const roll = ease(clamp(c.tc / 1.1));
  const cx = lerp(180, 495, roll);
  X.save(); X.translate(cx, 405); X.rotate(roll * Math.PI * 3.2);
  circ(0, 0, 62); fs('#c87644', 3.5); circ(0, 0, 48); fs('#df8e58', 2);
  bigText(0, 2, '1¢', 44, '#5a2810', 'center', 'Anton');
  X.restore();
  // Towering $20 stack on the right
  lf_cashPile(825, 490, 14, 1.2, 0.26);
  if (roll > 0.88) glint(555, 390, 0.9, c.t);
}, { cam: c => ({ x: lerp(35, -20, ease(c.u)), y: 0, z: lerp(1.0, 1.1, ease(c.u)), rot: -0.01 }) });

def('trust_bet:trust_bet_cut2', c => {
  lf_desk(c.t);
  const hitAt = a3_w(c, 'twenties');
  const dropU = ease(clamp(c.tc / 0.65));
  const burstU = clamp((c.tc - 0.52) / 0.85);
  lf_shake(c, hitAt < 1e8 ? hitAt : c.start + 0.55, 16, 0.35);
  // Giant 1-ton cash cube slamming onto a small carry-on suitcase, making it burst!
  a3_suitcaseBurst(640, 475, 1.28, burstU, c.t);
  const cubeY = lerp(-240, 210, dropU);
  lf_cashCube(495, cubeY, 290, 185, 0.26);
  bigText(640, cubeY + 92, '1 TON · $20s', 38, '#f6f2e2', 'center', 'Anton');
}, { push: [1.0, 1.09], focus: [640, 410], hand: 2.0 });

def('trust_bet:border_cu', c => {
  lf_desk(c.t);
  // Physical airport customs X-ray scanner gag (ZERO text-box slides!)
  a3_xrayBelt(640, 415, c.u, c.t);
}, { cam: c => ({ x: lerp(-30, 30, ease(c.u)), y: 0, z: 1.05 }) });

def('trust_bet:trust_bet_cut1', c => {
  lf_trailer(c.t, { greenGlow: true });
  shadowAt(485, 610, 110); shadowAt(775, 610, 110);
  lf_ghantt({ x: 485, y: 605, s: 0.96, face: 1, pose: 'carry', mouth: 'smile', hold: (x, y) => suitcase(x, y + 60, 0.48, '#6a4832'), t: c.t });
  lf_steve({ x: 775, y: 605, s: 0.98, face: -1, pose: 'wave', eyes: 'sly', mouth: 'smile', t: c.t });
}, { push: [1.0, 1.08], focus: [640, 410] });

def('trust_bet:steve_smug', c => {
  lf_dof(3, () => {
    lf_trailer(c.t, { greenGlow: true });
    shade(0.24);
  });
  glow(640, 580, 360, 'rgba(80,245,130,A)', 0.34);
  // Tight smug bust close-up of Steve Chambers promising to hold the rest
  lf_bust(640, 385, 2.05, LF_CAST.steve, {
    face: 1, eyes: 'sly', mouth: 'smile', t: c.t,
    arms: sh => {
      line(-44, sh + 16, -68, sh + 96, 8); mitten(-68, sh + 96, LF_CAST.steve.skin);
      line(44, sh + 16, 84, sh + 72, 8); mitten(84, sh + 72, LF_CAST.steve.skin);
    }
  });
  lf_cashPile(970, 690, 10, 1.0, 0.28);
  glint(710, 355, 0.6, c.t);
}, { push: [1.02, 1.14], focus: [640, 360], whipIn: 1, hand: 1.6 });

// --- 34. mexico_hideout (4 cuts) ---
def('mexico_hideout:mexico_wide', c => {
  lf_mexico(c.t);
  shadowAt(915, 565, 130);
  // Ghantt in plain coastal shirt sitting quietly on the middle of the bed counting modest bills
  lf_ghantt(Object.assign({}, a3_GHANTT_MX, {
    x: 915, y: 492, s: 0.92, face: -1, pose: 'sit',
    hold: (x, y) => lf_billStack(x, y, 0.72, '#e8c448', 0.12), t: c.t
  }));
  suitcase(620, 578, 0.65, '#6a4832');
  lf_tag(640, 88, 'COZUMEL & PLAYA DEL CARMEN', lf_u(c, 'cozumel'), 32);
}, { push: [1.0, 1.07], focus: [740, 410], whipIn: -1 });

def('mexico_hideout:mexico_hideout_cut1', c => {
  // Sunlit Mexican coastal promenade — Ghantt blending into quiet tourist town
  daySky('#5ec2dc', '#f6e8c2');
  X.fillStyle = '#248ca6'; X.fillRect(-100, 345, W + 200, 115);
  X.fillStyle = '#d8b48c'; X.fillRect(-100, 455, W + 200, 320);
  // Stucco coastal shops along background
  for (let i = 0; i < 4; i++) {
    const bx = 40 + i * 320;
    rr(bx, 185, 250, 270, 6); fs(['#e8c89c', '#dfb088', '#e6d4b4', '#d8a686'][i], 3);
    rr(bx + 24, 220, 180, 38, 4); fs(['#2c7a78', '#c85842', '#3a6e8c', '#c88c3a'][i], 2);
    door(bx + 80, 340, 68, 115, '#5a3a26');
  }
  // Swaying palm behind
  const sw = Math.sin(c.t * 1.6) * 10;
  line(1080, 460, 1095 + sw * 0.3, 190, 14, '#4e3c28');
  for (const dx of [-70, -30, 30, 75]) line(1095 + sw * 0.3, 190, 1095 + dx + sw, 170 + Math.abs(dx) * 0.35, 8, '#34743c');
  // Unnamed tourists strolling quietly
  const tx1 = lerp(240, 410, c.u), tx2 = lerp(1040, 860, c.u);
  shadowAt(tx1, 610, 95); person({ x: tx1, y: 610, s: 0.82, face: 1, walk: c.t * 5, col: '#e07a5f', hair: 'hat', shades: 1, t: c.t });
  shadowAt(tx2, 625, 95); person({ x: tx2, y: 625, s: 0.84, face: -1, walk: c.t * 5.2, col: '#4a8ea8', hair: 'bob', shades: 1, t: c.t + 1 });
  // Ghantt walking casually in plain shirt + shades, blending right in
  const gx = lerp(520, 675, ease(c.u));
  shadowAt(gx, 645, 110);
  lf_ghantt(Object.assign({}, a3_GHANTT_MX, { x: gx, y: 645, s: 0.94, face: 1, walk: c.t * 5.5, shades: 1, t: c.t }));
}, { cam: c => ({ x: lerp(-40, 40, ease(c.u)), y: 0, z: 1.05 }) });

def('mexico_hideout:window_cu', c => {
  a3_palmShutter(c.t);
  // Translucent crossed-out villa & sports car gag synced to "no villas, no sports cars"
  const vu = lf_u(c, 'villas', 0.35);
  const cu = lf_u(c, 'sports', 0.35);
  if (vu > 0) {
    X.save(); X.globalAlpha = 0.88 * ease(clamp(vu));
    lf_house(470, 395, 2.0, '#f4efe2', '#c0503c');
    lf_cross(470, 355, clamp(vu - 0.15), 2.5, '#d83830');
    X.restore();
  }
  if (cu > 0) {
    X.save(); X.globalAlpha = 0.88 * ease(clamp(cu));
    lf_bmw(830, 415, 0.72, c.t);
    lf_cross(830, 370, clamp(cu - 0.15), 2.5, '#d83830');
    X.restore();
  }
}, { push: [1.0, 1.1], focus: [640, 360] });

def('mexico_hideout:room_cu', c => {
  lf_mexico(c.t);
  // Simple wooden motel chair behind seated Ghantt, then wooden table drawn AFTER him so legs stay cleanly behind/underneath
  shadowAt(535, 648, 130);
  rr(484, 464, 14, 84, 4); fs('#5c3e28', 2.5);
  rr(484, 544, 70, 14, 4); fs('#7c5638', 2.5);
  rr(490, 558, 12, 90, 3); fs('#5c3e28', 2.5);
  rr(538, 558, 12, 90, 3); fs('#5c3e28', 2.5);
  lf_ghantt(Object.assign({}, a3_GHANTT_MX, { x: 520, y: 548, s: 1.0, face: 1, pose: 'sit', eyes: 'down', t: c.t }));
  // Modest wooden dining table drawn AFTER Ghantt so legs stay cleanly clear of tabletop & legs
  rr(570, 504, 260, 24, 5); fs('#7c5638', 3);
  rr(608, 528, 16, 120, 3); fs('#5c3e28', 2.5);
  rr(796, 528, 16, 120, 3); fs('#5c3e28', 2.5);
  // Plain plate & water glass
  ell(680, 498, 38, 10); fs('#f0ece2', 2.5);
  rr(745, 470, 22, 32, 3); fs('rgba(160,220,245,.7)', 2);
  // Subtle ceiling-fan shadow sweeping across the stucco wall
  X.fillStyle = `rgba(20,12,8,${(0.08 + 0.05 * Math.sin(c.t * 4.4)).toFixed(3)})`;
  X.fillRect(0, 0, W, H);
}, { push: [1.0, 1.08], focus: [620, 420] });

// --- 35. mexico_wait (5 cuts) ---
def('mexico_wait:cal_weeks', c => {
  lf_mexico(c.t); shade(0.24);
  // Calendar pages positioned left/center (x=460) so they never overlap the motel bed on the right
  const p1 = clamp(c.u * 2.1), p2 = clamp((c.u - 0.45) * 2.2);
  if (c.u < 0.48) a3_calFlip(460, 375, 'OCT 1997', '12', 'OCT 1997', '24', p1, 1.65);
  else a3_calFlip(460, 375, 'OCT 1997', '24', 'NOV 1997', '18', p2, 1.65);
  // Floating torn calendar pages drifting down cleanly beside the calendar
  for (let i = 0; i < 3; i++) {
    const pu = (c.u * 1.4 + i * 0.31) % 1;
    X.save(); X.translate(610 + i * 52 + Math.sin(c.t * 3 + i) * 20, 180 + pu * 440); X.rotate(pu * 1.6 + i);
    X.globalAlpha = 1 - pu * 0.85; rr(-32, -38, 64, 76, 4); fs('#f4efe2', 2); X.restore();
  }
}, { push: [1.0, 1.09], focus: [460, 375] });

def('mexico_wait:mexico_wait_cut2', c => {
  lf_mexico(c.t);
  shadowAt(520, 620, 130);
  lf_ghantt(Object.assign({}, a3_GHANTT_MX, {
    x: 520, y: 520, s: 1.05, face: 1, pose: 'write', eyes: 'worry', t: c.t
  }));
  // Terracotta side table with shrinking bills & hotel receipts
  rr(595, 496, 330, 24, 6); fs('#8c563a', 3);
  rr(620, 520, 18, 120, 3); fs('#6c422c', 2.5); rr(885, 520, 18, 120, 3); fs('#6c422c', 2.5);
  const n = Math.max(2, Math.round(7 - 4 * ease(c.u)));
  lf_cashPile(730, 492, n, 0.72, 0.14);
  paper(835, 480, 64, 48, 0.14, 4);
}, { cam: c => ({ x: 0, y: lerp(12, -16, ease(c.u)), z: 1.06 }), hand: 1.5 });

def('mexico_wait:stack_thin', c => {
  lf_desk(c.t);
  // Ghantt's $50K stack visibly shrinking bill-by-bill as a hand plucks bills onto receipts
  const rem = Math.max(1, Math.round(12 - 10 * ease(c.u)));
  lf_cashPile(560, 495, rem, 1.25, 0.18);
  // Reaching hand plucking bills repeatedly to the right onto receipts
  const cycle = (c.tc * 1.45) % 1;
  const hx = lerp(560, 980, ease(cycle)), hy = lerp(420, 480, ease(cycle));
  if (rem > 1) {
    lf_billStack(hx - 18, hy - 14, 0.9, '#e8c448', 0);
    lf_hand(hx, hy, 1.35, 0.8, '#cbb692', '#f4efe2', a3_GHANTT_MX.skin);
  }
  paper(915, 420, 145, 190, 0.08, 6);
  bigText(915, 355, 'HOTEL', 22, '#c83b32', 'center', 'Anton');
  const dollars = Math.round(lerp(50000, 8500, ease(c.u)));
  bigText(560, 210, '$' + dollars.toLocaleString('en-US'), 64, '#f2c14e', 'center', 'Anton');
}, { push: [1.02, 1.11], focus: [640, 410] });

def('mexico_wait:mexico_wait_cut1', c => {
  lf_mexico(c.t);
  // Peaceful moonlight tint over the modest room
  shade(0.36, '12,24,48');
  // Tight bust close-up of Ghantt sleeping peacefully while dreaming of the $14M wall
  lf_bust(430, 415, 1.92, a3_GHANTT_MX, { face: 1, eyes: 'shut', mouth: 'smile', t: c.t });
  // Floating soft Zzz
  for (let i = 0; i < 3; i++) {
    const p = (c.t * 0.55 + i / 3) % 1;
    X.save(); X.globalAlpha = 1 - p;
    bigText(545 + p * 46, 295 - p * 85, 'z', 24 + p * 14, '#d8e8ff', 'center', 'Hand');
    X.restore();
  }
  // Dream cloud upper right holding a neat glowing wall of $14M
  const du = ease(clamp(a3_u(c, 'fourteen', 0.45, 0.55)));
  if (du > 0) {
    X.save(); X.translate(935, 305); X.scale(du, du);
    circ(-240, 80, 14); fs('#f4efe2', 2.5); circ(-195, 48, 22); fs('#f4efe2', 2.5);
    ell(0, 0, 220, 148); fs('#f4efe2', 3.5);
    lf_cashCube(-112, -74, 224, 146, 0.25);
    bigText(0, 0, '$14,000,000', 34, '#f6f2e2', 'center', 'Anton');
    X.restore();
  }
}, { push: [1.0, 1.08], focus: [580, 380] });

def('mexico_wait:vault_dream', c => {
  lf_desk(c.t);
  // Dreamy spotless safe cradling untouched $14M cubes
  glow(640, 385, 340, 'rgba(120,245,165,A)', 0.24);
  rr(420, 210, 440, 340, 16); fs('#3c4658', 4);
  rr(450, 240, 380, 280, 8); fs('#16202e', 3);
  lf_cashCube(474, 266, 332, 232, 0.26);
  // Gleaming golden padlock over the bars
  X.save(); X.translate(640, 392);
  X.beginPath(); X.arc(0, -34, 34, Math.PI, 0); X.lineWidth = 12; X.strokeStyle = '#d8b44c'; X.stroke();
  rr(-44, -34, 88, 72, 10); fs('#e8c254', 3.5); circ(0, 2, 10); fs('#4a3410', 0);
  glint(24, -22, 0.9, c.t);
  X.restore();
  lf_tag(640, 96, '$14M SAFE & UNTOUCHED? (HE THINKS)', lf_u(c, 'safe'), 28, '#2c7a44');
}, { push: [1.0, 1.12], focus: [640, 385] });

// --- 36. launder_problem (5 cuts — ZERO static text-box slides!) ---
def('launder_problem:desk_top', c => {
  room(520, '#eef2f6', '#d8d5cc');
  // Physical miniature Swiss Bank sitting cleanly on the floor between the two guards (ZERO table-bar overlap!)
  a3_miniBank(640, 562, 1.08, false, c.t, 'SWISS BANK');
  // Swiss cross emblem cleanly above pediment apex
  rr(624, 286, 32, 32, 4); fs('#c8322b', 2.5);
  rr(636, 291, 8, 22, 1); fs('#fff', 0); rr(629, 298, 22, 8, 1); fs('#fff', 0);
  // Two tidy guards standing cleanly on the floor flanking the Swiss Bank
  shadowAt(320, 598, 95); shadowAt(960, 598, 95);
  person({ x: 320, y: 595, s: 0.82, face: 1, col: '#242c3e', col2: '#fff', tie: '#8a2626', hair: 'grey', glasses: 1, t: c.t });
  person({ x: 960, y: 595, s: 0.82, face: -1, col: '#242c3e', col2: '#fff', tie: '#8a2626', hair: 'side', glasses: 1, t: c.t + 1 });
  lf_cashPile(455, 575, 6, 0.72, 0.16); lf_cashPile(825, 575, 6, 0.72, 0.16);
}, { push: [1.0, 1.08], focus: [640, 410], whipIn: 1 });

def('launder_problem:bank_icon', c => {
  lf_desk(c.t);
  // Polished mechanical vault wheel door spinning smoothly shut
  const spin = ease(clamp(c.tc / 1.4)) * 2.6;
  circ(640, 392, 190); fs('#b6c0ce', 4.5);
  circ(640, 392, 148); fs('#7c8696', 3.5);
  X.save(); X.translate(640, 392); X.rotate(spin);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    line(0, 0, Math.cos(a) * 102, Math.sin(a) * 102, 12, '#3a4252');
    circ(Math.cos(a) * 102, Math.sin(a) * 102, 14); fs('#d8b44c', 2.5);
  }
  circ(0, 0, 30); fs('#e8c456', 3);
  X.restore();
  glint(720, 290, 0.85, c.t);
  lf_tag(640, 94, 'REAL MONEY LAUNDERING: ONE RULE', lf_u(c, 'laundering'), 32);
}, { cam: c => ({ x: lerp(-25, 25, ease(c.u)), y: 0, z: lerp(1.02, 1.1, ease(c.u)) }) });

def('launder_problem:launder_problem_cut1', c => {
  lf_desk(c.t);
  const pushU = ease(clamp(c.tc / 1.2));
  const hit = pushU > 0.58;
  lf_shake(c, c.start + 0.72, 12, 0.3);
  a3_miniBank(910, 515, 1.02, hit, c.t, 'BANK');
  a3_laserGate(650, 395, 285, '$10,000', hit, c.t);
  // Giant heap of $20s bouncing right off the red laser tripwire!
  const bx = hit ? 455 - Math.sin((pushU - 0.58) * Math.PI * 3) * 28 : lerp(180, 490, pushU / 0.58);
  lf_cashCube(bx - 135, 315, 270, 180, 0.25);
  if (hit) lf_cross(bx, 265, clamp((pushU - 0.58) / 0.25), 1.6, '#e83c32');
}, { push: [1.0, 1.09], focus: [660, 410], hand: 1.6 });

def('launder_problem:barrier_cu', c => {
  lf_desk(c.t);
  // Glowing red $10,000 laser tripwire blocking giant cash cube while tiny bills drip underneath!
  a3_miniBank(965, 520, 0.92, true, c.t, 'BANK');
  a3_laserGate(615, 340, 230, '$10,000', true, c.t);
  const bump = Math.sin(c.t * 8) * 10;
  lf_cashCube(235 + bump, 240, 280, 195, 0.26);
  // Tiny single $20 bills dripping quietly UNDERNEATH the laser bar!
  for (let i = 0; i < 3; i++) {
    const du = (c.t * 0.65 + i / 3) % 1;
    lf_billStack(lerp(420, 845, du), 528 + Math.sin(du * Math.PI) * 12, 0.68, '#e8c448', 0.14);
  }
  lf_tick(740, 590, a3_u(c, 'quietly', 0.35), 1.15, '#4ed87a');
}, { push: [1.0, 1.1], focus: [630, 390], hand: 1.9 });

def('launder_problem:tape_cu', c => {
  lf_desk(c.t);
  // Brass eyedropper dripping tiny green $20 bills one by one into a miniature bank slot
  a3_miniBank(640, 610, 0.85, false, c.t, 'BANK');
  rr(610, 175, 60, 56, 20); fs('#454e5e', 3);
  poly([[618, 228], [662, 228], [648, 302], [632, 302]]); fs('#d8b44c', 3);
  for (let i = 0; i < 3; i++) {
    const du = (c.t * 0.9 + i / 3) % 1;
    lf_billStack(640, lerp(315, 455, ease(du)), 0.65 * (1 - du * 0.2), '#e8c448', 0.12);
  }
  lf_tag(640, 108, 'TINY INVISIBLE DRIPS', lf_u(c, 'drips'), 42, '#2c7a44');
}, { push: [1.0, 1.12], focus: [640, 390] });

// --- 37. normal_rule_split (4 cuts) ---
function a3_stool(gx, gy) {
  shadowAt(gx, gy + 56, 105);
  rr(gx - 42, gy - 4, 84, 16, 5); fs('#7c5234', 3);
  rr(gx - 34, gy + 12, 12, 52, 3); fs('#5c3c24', 2.5);
  rr(gx + 22, gy + 12, 12, 52, 3); fs('#5c3c24', 2.5);
  rr(gx - 28, gy + 36, 56, 8, 2); fs('#5c3c24', 2);
}

def('normal_rule_split:split_normal', c => {
  // Physically sliding Paper Billions vertical split-screen wiping open sunny Mexico vs NC trailer!
  const splitX = lerp(180, 640, ease(clamp(c.tc / 0.8)));
  lf_slideSplit(splitX, () => {
    lf_mexico(c.t);
    a3_stool(315, 540);
    lf_ghantt(Object.assign({}, a3_GHANTT_MX, { x: 315, y: 540, s: 0.92, face: 1, pose: 'sit', t: c.t }));
  }, () => {
    lf_trailer(c.t, { greenGlow: true });
  });
  lf_tag(320, 54, 'MEXICO', lf_cu(c, 0.25, 0.05), 26, '#2c7a44');
  lf_tag(960, 54, 'NORTH CAROLINA', lf_cu(c, 0.25, 0.2), 26, '#c83b32');
}, { push: [1.0, 1.07], focus: [640, 360] });

def('normal_rule_split:tape_cu', c => {
  // Split screen behind as giant JUST ACT NORMAL masking tape slaps across the seam with lf_shake!
  const hitAt = a3_w(c, 'normal');
  lf_shake(c, hitAt < 1e8 ? hitAt : c.start + 0.15, 16, 0.32);
  X.save(); X.beginPath(); X.rect(0, 0, 640, H); X.clip();
  lf_mexico(c.t); a3_stool(320, 550); lf_ghantt(Object.assign({}, a3_GHANTT_MX, { x: 320, y: 550, s: 0.9, face: 1, pose: 'sit', t: c.t }));
  X.restore();
  X.save(); X.beginPath(); X.rect(640, 0, 640, H); X.clip();
  lf_trailer(c.t, { greenGlow: true });
  X.restore();
  line(640, 0, 640, H, 7, '#f4f1ea');
  lf_tag(640, 360, 'JUST ACT NORMAL', a3_u(c, 'normal', 0.22, 0.08), 58);
}, { push: [1.0, 1.08], focus: [640, 360], hand: 1.6 });

def('normal_rule_split:normal_rule_split_cut1', c => {
  // Pan from calm Ghantt left (green tick) to blazing green NC trailer right (red X)
  X.save(); X.beginPath(); X.rect(0, 0, 640, H); X.clip();
  lf_mexico(c.t);
  a3_stool(325, 550);
  lf_ghantt(Object.assign({}, a3_GHANTT_MX, { x: 325, y: 550, s: 0.95, face: 1, pose: 'sit', mouth: 'smile', t: c.t }));
  lf_tick(325, 225, a3_u(c, 'pulls', 0.35), 2.4, '#4ad674');
  X.restore();
  X.save(); X.beginPath(); X.rect(640, 0, 640, H); X.clip();
  lf_trailer(c.t, { greenGlow: true });
  lf_cross(960, 295, a3_u(c, 'north', 0.35, 1.2), 2.5, '#e83e35');
  X.restore();
  line(640, 0, 640, H, 7, '#f4f1ea');
}, { cam: c => ({ x: lerp(38, -38, ease(c.u)), y: 0, z: 1.06 }) });

def('normal_rule_split:cal_flip', c => {
  lf_blackCard(c, 'Just act normal.', 'It lasted 48 hours.', 0.35);
});

// --- 38. monday_morning (6 cuts — STRICT BANK DEPTH RULE + SHORT CAL HEADER!) ---
def('monday_morning:bank_wide', c => {
  lf_bank(c.t);
  // CRITICAL BANK DEPTH: seated teller y: 386..398 THEN lf_bankFront()!
  lf_teller({ x: 960, y: 388, s: 0.88, face: -1, pose: 'sit', mouth: 'smile', t: c.t });
  lf_bankFront();
  // Velvet stanchions + lobby depth
  for (const sx of [210, 410]) { rr(sx - 6, 480, 12, 92, 3); fs('#c8a248', 2); circ(sx, 476, 10); fs('#e0ba58', 2); }
  X.beginPath(); X.moveTo(210, 492); X.quadraticCurveTo(310, 530, 410, 492); X.lineWidth = 7; X.strokeStyle = '#9c2c34'; X.stroke();
  const mx = lerp(240, 560, ease(c.u));
  shadowAt(mx, 590, 115);
  lf_michelle({ x: mx, y: 590, s: 0.9, face: 1, walk: c.t * 7, mouth: 'smile', t: c.t });
}, { push: [1.0, 1.08], focus: [680, 380], whipIn: -1 });

def('monday_morning:cal_insert', c => {
  lf_desk(c.t);
  // CRITICAL CALENDAR FIT: short month header 'OCT 1997' (never 'MON OCT 1997')!
  a3_calFlip(640, 388, 'OCT 1997', '4', 'OCT 1997', '6', clamp((c.tc - 0.15) / 0.75), 1.6);
  // Red marker circling the '6' once flipped
  const cu = clamp((c.tc - 0.85) / 0.45);
  if (cu > 0) {
    X.save(); X.strokeStyle = '#d83830'; X.lineWidth = 7; X.lineCap = 'round';
    X.beginPath(); X.arc(640, 422, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ease(cu)); X.stroke(); X.restore();
  }
}, { push: [1.0, 1.1], focus: [640, 385] });

def('monday_morning:monday_morning_cut2', c => {
  lf_bank(c.t);
  lf_teller({ x: 960, y: 390, s: 0.9, face: -1, pose: 'sit', mouth: 'smile', t: c.t });
  lf_bankFront();
  const walkU = ease(clamp(c.u / 0.85));
  const mx = lerp(280, 625, walkU);
  shadowAt(mx, 596, 120);
  lf_michelle({
    x: mx, y: 596, s: 0.94, face: 1, walk: c.u < 0.85 ? c.t * 7.2 : 0,
    pose: 'carry', mouth: 'smile',
    hold: (x, y) => { rr(x - 24, y - 16, 48, 36, 8); fs('#5a3040', 2.5); lf_billStack(x, y - 16, 0.55, '#f2cc48', 0.14); },
    t: c.t
  });
}, { cam: c => ({ x: lerp(42, -22, ease(c.u)), y: 0, z: 1.07 }), focus: [620, 410] });

def('monday_morning:bank_counter', c => {
  lf_bank(c.t);
  lf_teller({ x: 940, y: 394, s: 0.96, face: -1, pose: 'sit', mouth: 'smile', t: c.t });
  lf_bankFront();
  shadowAt(635, 612, 130);
  lf_michelle({
    x: 635, y: 612, s: 1.04, face: 1, pose: 'carry', mouth: 'smile',
    hold: (x, y) => lf_billStack(x, y, 0.88, '#f2cc48', 0.18), t: c.t
  });
  // Blurred foreground customer shoulder on far left for real cinematic depth
  lf_ots(115, 625, 0.92, '#1a2334');
}, { push: [1.0, 1.09], focus: [770, 370] });

def('monday_morning:monday_morning_cut1', c => {
  lf_bank(c.t); shade(0.18);
  // Tight expressive lf_bust of Michelle smiling innocently while wondering where the tripwire is
  lf_bust(640, 392, 2.08, LF_CAST.michelle, {
    face: 1, eyes: 'sly', mouth: 'smile', t: c.t,
    arms: sh => {
      line(-42, sh + 20, -56, sh + 96, 8); mitten(-56, sh + 96, LF_CAST.michelle.skin);
      line(42, sh + 20, 74, sh + 64, 8); mitten(74, sh + 64, LF_CAST.michelle.skin);
    }
  });
  lf_tag(640, 92, 'WHERE IS THE FEDERAL TRIPWIRE?', lf_u(c, 'where'), 32);
}, { push: [1.02, 1.1], focus: [640, 360], hand: 1.4 });

def('monday_morning:sign_cu', c => {
  lf_dayDesk(c.t);
  // Physical polished mahogany & brass counter plaque + animated $10,000 red laser indicator (NO cardProp!)
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(312, 224, 666, 296, 14); X.fill();
  rr(304, 212, 672, 300, 14); fs('#5c3c24', 4);
  rr(328, 236, 624, 252, 8); fs('#c8a248', 3.5);
  rr(340, 248, 600, 228, 6); fs('#e0bd62', 2);
  // Corner brass rivets
  for (const [rx, ry] of [[358,266],[922,266],[358,458],[922,458]]) { circ(rx, ry, 7); fs('#8c6a20', 2); }
  bigText(640, 292, 'FEDERAL BANKING NOTICE', 28, '#2b2012', 'center', 'Anton');
  line(410, 322, 870, 322, 3, '#7a5a18');
  bigText(640, 376, '$10,000+ CASH = CTR REPORT', 40, '#8a1e18', 'center', 'Anton');
  // Animated glowing red laser sweep bar along bottom of plaque
  const lx = lerp(380, 900, (c.t * 0.9) % 1);
  line(380, 434, 900, 434, 5, 'rgba(200,45,35,.35)');
  circ(lx, 434, 9); fs('#ff3b30', 2); glow(lx, 434, 34, 'rgba(255,50,40,A)', 0.65);
  glint(885, 275, 0.85, c.t);
}, { push: [1.0, 1.12], focus: [640, 365] });

// --- 39. the_question (5 cuts — THE ICONIC $9,500 BANK SCENE!) ---
def('the_question:counter_two', c => {
  lf_bank(c.t);
  lf_teller({ x: 940, y: 394, s: 0.95, face: -1, pose: 'sit', eyes: 'wide', mouth: lf_talk(c, 'TELLER', 'idle'), t: c.t });
  lf_bankFront();
  const mx = lerp(585, 648, ease(c.u));
  shadowAt(mx, 608, 125);
  lf_michelle({ x: mx, y: 608, s: 1.02, face: 1, mouth: 'smile', t: c.t });
}, { push: [1.0, 1.07], focus: [770, 370] });

def('the_question:michelle_cu', c => {
  lf_bank(c.t);
  // Tight bright sunlit bust close-up of Michelle smiling innocently right up at the glass (ZERO speech bubbles!)
  lf_bust(590, 392, 2.12, LF_CAST.michelle, {
    face: 1, mouth: 'smile', t: c.t,
    arms: sh => {
      line(38, sh + 16, 108, sh + 42, 8); mitten(108, sh + 42, LF_CAST.michelle.skin);
    }
  });
  // Foreground glass frame & speaking grille edge on right
  rr(1020, 40, 260, 680, 0); fs('rgba(170,215,245,.16)', 3);
  circ(1085, 360, 46); fs('#aebccd', 3);
}, { cam: c => ({ x: 0, y: lerp(14, -10, ease(c.u)), z: lerp(1.0, 1.1, ease(c.u)) }), focus: [620, 355] });

def('the_question:the_question_cut1', c => {
  lf_bank(c.t);
  // Over-the-shoulder behind Michelle facing the startled seated teller
  lf_teller({ x: 920, y: 394, s: 0.98, face: -1, pose: 'sit', eyes: 'wide', t: c.t });
  lf_bankFront();
  // Blurred foreground OTS silhouette of Michelle on left
  lf_ots(255, 595, 1.38, '#5a2e42');
}, { push: [1.0, 1.09], focus: [890, 330] });

def('the_question:teller_blink', c => {
  if (c.speaker === 'TELLER') window._pbHideBanter = true;
  lf_bank(c.t);
  // Standing close-up teller at y: 446 behind glass, blinking twice in disbelief, THEN lf_bankFront()!
  const blink = (c.tc > 0.45 && c.tc < 0.62) || (c.tc > 1.15 && c.tc < 1.32);
  lf_teller({ x: 880, y: 446, s: 1.15, face: -1, eyes: blink ? 'shut' : 'wide', mouth: lf_talk(c, 'TELLER', 'idle'), t: c.t });
  lf_bankFront();
  // Silent bubble on UNNAMED teller ONLY!
  lf_bub(485, 232, "Ten thousand, ma'am.", lf_u(c, 'ten'), 810, 290);
}, { push: [1.02, 1.12], focus: [880, 305], hand: 1.3 });

def('the_question:binder_cu', c => {
  lf_dayDesk(c.t, { props: false });
  // Physical open 3-ring Federal Compliance Binder shifted left (cx=490, s=0.84) so bottom-right banter box NEVER overlaps!
  const hi = ease(clamp(a3_u(c, 'ten', 0.65, 0.15)));
  X.save(); X.translate(490, 360); X.scale(0.84, 0.84); X.translate(-640, -374);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(246, 162, 800, 444, 12); X.fill();
  rr(236, 150, 808, 448, 12); fs('#1c2e4a', 4);
  rr(256, 168, 376, 412, 4); fs('#f6f1e2', 2.5);
  rr(648, 168, 376, 412, 4); fs('#f6f1e2', 2.5);
  // 3 metallic binder rings down center spine
  for (const ry of [240, 374, 508]) { rr(612, ry - 10, 56, 20, 9); fs('#c4ccd8', 2.5); }
  bigText(444, 218, 'COMPLIANCE MANUAL', 24, '#1c2e4a', 'center', 'Anton');
  for (let i = 0; i < 6; i++) line(290, 268 + i * 44, 590 - (i % 2) * 45, 268 + i * 44, 4, 'rgba(30,40,60,.25)');
  bigText(836, 218, 'FEDERAL RULE 31 CFR', 22, '#8a221c', 'center', 'Anton');
  // Animated yellow highlighter bar sweeping across the $10,000 CTR line
  if (hi > 0) {
    X.fillStyle = 'rgba(255,232,68,.78)';
    X.fillRect(674, 294, 326 * hi, 54);
  }
  bigText(836, 322, '$10,000.00 THRESHOLD', 28, '#1a1e28', 'center', 'Anton');
  bigText(836, 396, 'TRIGGERS MANDATORY', 22, '#3a4250', 'center', 'Hand');
  bigText(836, 444, 'CURRENCY TRANSACTION', 24, '#c83b32', 'center', 'Anton');
  bigText(836, 482, 'REPORT (CTR)', 26, '#c83b32', 'center', 'Anton');
  X.restore();
  // Reaching teller hand pointing cleanly from UPPER-RIGHT (y <= 315, completely above bottom-right banter box!)
  lf_hand(lerp(960, 815, hi), lerp(240, 315, hi), -2.1, 0.72, '#3a5678', '#fff', LF_CAST.teller.skin);
}, { push: [1.0, 1.08], focus: [520, 360] });

// --- 40. nine_five_deposit (6 cuts — HERO MAGNIFYING GLASS ON LOOMIS STRAP!) ---
def('nine_five_deposit:counter_cu', c => {
  X.save();
  lf_cam(820, 330, 1.6);
  lf_bank(c.t);
  lf_teller({ x: 960, y: 394, s: 0.95, face: -1, pose: 'sit', eyes: 'wide', t: c.t });
  lf_bankFront();
  // Reaching hand sliding the thick $9,500 stack neatly from left edge (~140px reach) onto the marble counter ledge!
  const slideU = ease(clamp(c.u));
  const sx = lerp(630, 790, slideU);
  ell(sx, 326, 68, 8); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill();
  X.save(); X.translate(sx, 306); X.scale(0.66, 0.42);
  a3_loomisBundle(0, 0, 1, -0.02, 'LOOMIS', c.t);
  X.restore();
  lf_hand(sx - 68, 304, 1.52, 0.78, '#8c4a64', '#f4e8ee', LF_CAST.michelle.skin);
  X.restore();
}, { push: [1.0, 1.06], focus: [640, 360] });

def('nine_five_deposit:cash_slide', c => {
  lf_desk(c.t);
  // Marble counter surface strip across the top-down view
  rr(80, 210, 1120, 360, 12); fs('#dfd9cc', 3.5);
  for (let i = 0; i < 6; i++) line(110 + i * 190, 220, 180 + i * 190, 560, 2, 'rgba(130,124,112,.18)');
  const u = ease(clamp(c.tc / 0.85));
  const bx = lerp(240, 640, u);
  a3_loomisBundle(bx, 392, 2.05, -0.03, 'LOOMIS', c.t);
  // Reaching hand pushing from the BOTTOM EDGE of the cash stack (never crossing the LOOMIS strap text!)
  const hy = u < 0.9 ? 556 : lerp(556, 610, ease((c.tc - 0.85) / 0.6));
  lf_hand(bx - 18, hy, 0.18, 0.84, '#8c4a64', '#f4e8ee', LF_CAST.michelle.skin);
  lf_tag(640, 96, '$9,500 CASH DEPOSIT', lf_u(c, 'nine'), 40, '#2c7a44');
}, { push: [1.0, 1.11], focus: [640, 390], hand: 1.5 });

def('nine_five_deposit:nine_five_deposit_cut2', c => {
  lf_bank(c.t);
  lf_teller({ x: 940, y: 394, s: 0.96, face: -1, pose: 'sit', eyes: 'wide', sweat: true, t: c.t });
  lf_bankFront();
  // Bright red-strapped LOOMIS stack resting cleanly FLAT ON the marble counter ledge (y=316..338)
  glow(795, 314, 54, 'rgba(255,70,56,A)', 0.3 + 0.1 * Math.sin(c.t * 8));
  ell(795, 328, 64, 7); X.fillStyle = 'rgba(0,0,0,.28)'; X.fill();
  X.save(); X.translate(795, 308); X.scale(0.62, 0.36);
  a3_loomisBundle(0, 0, 1, 0, 'LOOMIS', c.t);
  X.restore();
  shadowAt(580, 614, 125);
  lf_michelle({ x: 580, y: 614, s: 1.04, face: 1, mouth: 'smile', t: c.t });
}, { push: [1.02, 1.12], focus: [850, 330], hand: 1.7 });

def('nine_five_deposit:band_cu', c => {
  // HERO VISUAL GAG: Live optical magnifying glass (lf_mag + lf_lensed) magnifying the red LOOMIS strap 1.6x!
  lf_desk(c.t);
  const drawBundle = () => a3_loomisBundle(640, 404, 2.85, -0.025, 'LOOMIS', c.t);
  drawBundle();
  const lx = lerp(1030, 640, ease(clamp(c.tc / 0.95))), ly = 398, r = 148;
  lf_lensed(lx, ly, r, 1.6, drawBundle);
  lf_mag(lx, ly, r, 0.72);
  lf_tag(640, 92, 'STILL WEARING ORIGINAL LOOMIS STRAPS', lf_u(c, 'loomis'), 30, '#c83b32');
}, { push: [1.02, 1.1], focus: [640, 398] });

def('nine_five_deposit:nine_five_deposit_cut1', c => {
  lf_bank(c.t); shade(0.16);
  // Tight triumphant bust close-up of Michelle thinking she beat the system by $500
  lf_bust(620, 392, 2.08, LF_CAST.michelle, { face: 1, eyes: 'sly', mouth: 'smile', t: c.t });
  const badgeU = ease(clamp(a3_u(c, 'five', 0.35, 0.45)));
  if (badgeU > 0) {
    X.save(); X.translate(935, 305); X.rotate(0.08); X.scale(badgeU, badgeU);
    rr(-108, -50, 216, 100, 12); fs('#2c7a44', 3.5);
    bigText(0, -10, '-$500', 44, '#fff', 'center', 'Anton');
    bigText(0, 28, 'UNDER LIMIT!', 18, '#e8f8ec', 'center', 'Hand');
    X.restore();
  }
}, { push: [1.0, 1.09], focus: [640, 360] });

def('nine_five_deposit:michelle_exit', c => {
  lf_bank(c.t);
  // Standing writing teller at y: 446 THEN lf_bankFront()!
  lf_teller({ x: 960, y: 446, s: 1.05, face: -1, pose: 'write', eyes: 'wide', t: c.t });
  lf_bankFront();
  const mx = lerp(590, 175, ease(c.u));
  shadowAt(mx, 594, 115);
  lf_michelle({ x: mx, y: 594, s: 0.9, face: -1, walk: c.t * 7.8, mouth: 'smile', t: c.t });
}, { cam: c => ({ x: lerp(22, -36, ease(c.u)), y: 0, z: 1.05 }) });

// --- 41. sar_explained (5 cuts — BLACK CARD + SNAPPING MOUSETRAP + HAND STAMPING FILED!) ---
def('sar_explained:teller_desk', c => {
  lf_bank(c.t);
  lf_teller({ x: 920, y: 446, s: 1.08, face: -1, pose: 'write', eyes: 'sly', mouth: lf_talk(c, 'TELLER', 'idle'), t: c.t });
  lf_bankFront();
  // Red-tabbed SAR folder peeking on counter behind glass
  rr(808, 294, 82, 24, 3); fs('#c83b32', 2);
  lf_ots(120, 645, 1.05, '#1a2334');
}, { push: [1.0, 1.09], focus: [890, 340] });

def('sar_explained:sar_explained_cut2', c => {
  lf_dayDesk(c.t, { props: false });
  // Physical $10,000 red tripwire gauge with $9,500 brick sneaking underneath into a snapping mousetrap (full cut!)
  const sneak = ease(clamp(c.tc / 0.95));
  const snap = Math.min(1.2, Math.max(0, (c.tc - 0.8) / 0.28));
  const trip = snap > 0.7;
  lf_shake(c, c.start + 1.0, 16, 0.3);
  // Vertical meter scale left
  rr(180, 155, 110, 415, 10); fs('#263042', 3.5);
  for (let i = 0; i <= 5; i++) {
    const yy = 520 - i * 68;
    line(195, yy, 222, yy, 3, '#c8d2e0');
    bigText(258, yy, '$' + (i * 2) + 'K', 18, i === 5 ? '#ff584e' : '#cfd6e0', 'center', 'Anton');
  }
  // Horizontal glowing red $10,000 laser tripwire stretching across the desk
  const ly = 185;
  line(290, ly, 1040, ly, 10, 'rgba(255,58,48,.38)');
  line(290, ly, 1040, ly, 4, '#ff3a30');
  rr(870, ly - 24, 178, 48, 8); fs('#c83b32', 3);
  bigText(959, ly, '$10,000 LIMIT', 24, '#fff', 'center', 'Anton');
  // $9,500 brick sneaking horizontally right underneath the $10,000 laser onto the mousetrap!
  const bx = lerp(420, 640, sneak);
  a3_loomisBundle(bx, 278, 1.2, 0, 'LOOMIS', c.t);
  // Spring-loaded cartoon $10,000 mousetrap snapping shut cleanly below the bundle!
  lf_mousetrap(640, 515, 1.4, snap);
  // Spinning red alarm beacon firing when the mousetrap snaps!
  const flash = trip && Math.sin(c.t * 16) > 0;
  rr(1010, 455, 110, 88, 10); fs('#363f50', 3);
  circ(1065, 435, 36); fs(flash ? '#ff3a30' : '#7a1c18', 3);
  if (flash) {
    glow(1065, 435, 150, 'rgba(255,56,48,A)', 0.75);
    bigText(1065, 575, 'ALARM!', 32, '#ff584e', 'center', 'Anton');
  }
}, { push: [1.0, 1.09], focus: [640, 360], hand: 1.8 });

def('sar_explained:rule_card', c => {
  lf_dayDesk(c.t, { props: false });
  // Physical $9,500 stack -> tripped vertical laser -> snapping mousetrap (SNAP! clear of laser) + STRUCTURING stamp below!
  const stU = a3_u(c, 'structuring', 0.85, 0.12);
  const snap = Math.min(1.2, Math.max(0, (c.tc - 0.16) / 0.24));
  lf_shake(c, a3_w(c, 'structuring') < 1e8 ? a3_w(c, 'structuring') + 0.28 : c.start + 0.4, 16, 0.34);
  a3_loomisBundle(280, 415, 1.25, -0.05, 'LOOMIS', c.t);
  a3_laserGate(510, 345, 210, '$10,000 TRIPWIRE', true, c.t);
  lf_mousetrap(810, 425, 1.35, snap);
  a3_stampHand(640, 548, stU, 'STRUCTURING', '#c83b32', -0.08, '#222836', 50);
  lf_tag(640, 96, 'DODGING $10,000 = FEDERAL CRIME', lf_u(c, 'crime'), 34, '#c83b32');
}, { push: [1.02, 1.11], focus: [640, 395], hand: 1.6 });

def('sar_explained:sar_explained_cut4', c => {
  if (c.speaker === 'TELLER') window._pbHideBanter = true;
  lf_bank(c.t);
  lf_teller({ x: 900, y: 446, s: 1.14, face: -1, pose: 'write', eyes: 'sly', mouth: lf_talk(c, 'TELLER', 'idle'), t: c.t });
  lf_bankFront();
  // Silent bubble on UNNAMED teller ONLY!
  lf_bub(495, 232, 'Yeah, filing this.', lf_u(c, 'flags'), 825, 305);
}, { push: [1.02, 1.1], focus: [885, 325] });

def('sar_explained:sar_cu', c => {
  lf_desk(c.t);
  // Realistic red-tabbed SAR form shifted left & narrower (x=180..870, right edge <= 960) so banter box stays clear!
  const hitAt = a3_w(c, 'report');
  const stU = a3_u(c, 'report', 0.9, 0.5);
  lf_shake(c, (hitAt < 1e8 ? hitAt : c.start + 0.5) + 0.3, 18, 0.35);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(188, 154, 690, 478, 10); X.fill();
  // Red folder tab at top left
  rr(180, 118, 220, 44, 8); fs('#c83b32', 3);
  bigText(290, 140, 'FORM TD F 90-22.47', 16, '#fff', 'center', 'Hand');
  rr(180, 146, 690, 480, 10); fs('#f7f2e4', 3.5);
  rr(180, 146, 690, 56, 10); fs('#c83b32', 3.5);
  bigText(525, 174, 'SUSPICIOUS ACTIVITY REPORT (SAR)', 27, '#fff', 'center', 'Anton');
  // Animated checkboxes ticking on one by one
  const rows = [
    ['BRANCH: NATIONSBANK · MOUNT HOLLY', 0.15],
    ['DEPOSIT: $9,500 IN LOOMIS BANDS', 0.55],
    ['ASKED EXACT $10,000 CTR LIMIT', 0.95],
    ['ROUTED → FEDERAL INVESTIGATORS', 1.35]
  ];
  rows.forEach(([txt, off], i) => {
    const yy = 246 + i * 62;
    rr(220, yy - 16, 32, 32, 4); fs('#fff', 2.5);
    lf_tick(236, yy - 1, clamp((c.tc - off) / 0.28), 0.95, '#c83b32');
    bigText(268, yy + 1, txt, 22, '#1e222c', 'left', 'Hand');
    line(220, yy + 28, 834, yy + 28, 1.5, 'rgba(40,50,70,.18)');
  });
  // FILED stamp cleanly in open bottom-right margin BELOW bullet 4 (never covering bullet 4 text!)
  a3_stampHand(725, 548, stU, 'FILED', '#c83b32', -0.12, '#3a5678', 58);
}, { push: [1.02, 1.09], focus: [525, 385], hand: 1.9 });

// --- 42. trailer_to_mansion (5 cuts — WHIP-PAN + PROPERLY CLIPPED 0.3 5TH HOUSE!) ---
def('trailer_to_mansion:mansion_wide', c => {
  lf_mansion(c.t);
  glint(640, 120, 1.0, c.t); glint(920, 235, 0.75, c.t + 1.2);
  shadowAt(575, 592, 110); shadowAt(705, 592, 110);
  lf_steve({ x: 575, y: 590, s: 0.88, face: 1, rich: true, pose: 'wave', mouth: 'smile', t: c.t });
  lf_michelle({
    x: 705, y: 590, s: 0.88, face: -1, pose: 'carry', mouth: 'smile',
    hold: (x, y) => { rr(x - 18, y - 6, 36, 42, 4); fs('#d85a7a', 2); rr(x + 6, y - 2, 32, 38, 4); fs('#e8b848', 2); },
    t: c.t
  });
  lf_tag(640, 88, 'THE NEXT MOVE: EVEN LOUDER', lf_u(c, 'louder'), 34, '#c83b32');
}, { push: [1.0, 1.09], focus: [640, 365], whipIn: 1 });

def('trailer_to_mansion:trailer_to_mansion_cut1', c => {
  // Animated horizontal wipe from dark double-wide trailer -> sunny Cramer Mountain brick mansion!
  const w = ease(clamp(a3_u(c, 'mansion', 0.85, 1.2)));
  const splitX = lerp(W, 0, w);
  if (splitX > 2) {
    X.save(); X.beginPath(); X.rect(0, 0, splitX, H); X.clip();
    lf_trailer(c.t);
    X.restore();
  }
  if (splitX < W - 2) {
    X.save(); X.beginPath(); X.rect(splitX, 0, W - splitX, H); X.clip();
    lf_mansion(c.t);
    X.restore();
  }
  if (splitX > 4 && splitX < W - 4) line(splitX, 0, splitX, H, 8, '#f4f1ea');
}, { cam: c => ({ x: lerp(30, -30, ease(c.u)), y: 0, z: 1.05 }) });

def('trailer_to_mansion:gate_cu', c => {
  lf_mansion(c.t);
  // Foreground wrought-iron estate gates swinging smoothly wide open!
  const open = ease(clamp(c.tc / 1.45));
  // Brick stone gate pillars left & right
  rr(120, 210, 110, 510, 6); fs('#8c4a3c', 3.5); rr(108, 192, 134, 28, 4); fs('#d8d0c0', 3);
  rr(1050, 210, 110, 510, 6); fs('#8c4a3c', 3.5); rr(1038, 192, 134, 28, 4); fs('#d8d0c0', 3);
  // Left gate leaf swinging open
  X.save(); X.translate(230, 0); X.scale(Math.max(0.14, 1 - open * 0.82), 1);
  rr(0, 270, 410, 440, 4); fs(null, 6);
  for (let gx = 40; gx < 410; gx += 46) line(gx, 270, gx, 710, 5, '#1b1f28');
  line(0, 480, 410, 480, 6, '#1b1f28');
  X.restore();
  // Right gate leaf swinging open
  X.save(); X.translate(1050, 0); X.scale(Math.max(0.14, 1 - open * 0.82), 1);
  rr(-410, 270, 410, 440, 4); fs(null, 6);
  for (let gx = -40; gx > -410; gx -= 46) line(gx, 270, gx, 710, 5, '#1b1f28');
  line(-410, 480, 0, 480, 6, '#1b1f28');
  X.restore();
  lf_tag(640, 96, 'CRAMER MOUNTAIN · GATED COMMUNITY', lf_u(c, 'cramer'), 32, '#2c7a44');
}, { push: [1.0, 1.13], focus: [640, 380] });

def('trailer_to_mansion:tag_cu', c => {
  lf_mansion(c.t);
  lf_shake(c, a3_w(c, 'six'), 14, 0.3);
  // Hanging swinging real-estate price tag over the brick mansion
  const swing = Math.sin(c.t * 2.6) * 0.04;
  X.save(); X.translate(640, 180); X.rotate(swing);
  line(0, -180, 0, 0, 5, '#d8c89c');
  rr(-245, 0, 490, 200, 16); fs('#f6f1e2', 4);
  circ(0, 24, 11); fs('#2c3a4c', 2.5);
  counter(0, 102, 635000, a3_u(c, 'six', 0.85, 0.05), 82, '#246b38', '$');
  bigText(0, 164, 'CRAMER MOUNTAIN · 1997', 26, '#c83b32', 'center', 'Anton');
  X.restore();
}, { push: [1.02, 1.12], focus: [640, 350], hand: 1.7 });

def('trailer_to_mansion:house_row', c => {
  lf_desk(c.t);
  // 4 crisp houses + properly clipped 0.3 slice of a 5th house vs the giant brick mansion!
  for (let i = 0; i < 4; i++) {
    const hu = easeOutBack(clamp((c.tc - i * 0.08) / 0.24));
    if (hu > 0) lf_house(138 + i * 116, 440, 1.25 * hu);
  }
  const fifthU = easeOutBack(clamp((c.tc - 0.34) / 0.26));
  if (fifthU > 0) {
    a3_houseClipped(602, 440, 0.3, 1.25 * fifthU);
    bigText(606, 502, '+0.3', 24, '#f2c14e', 'center', 'Anton');
  }
  bigText(718, 424, '=', 74, '#f2c14e', 'center', 'Anton');
  lf_house(965, 420, 2.85, '#a84c3e', '#2c3546');
  bigText(965, 512, '$635,000 MANSION', 24, CREAM, 'center', 'Anton');
  lf_tag(640, 98, '4.3× A TYPICAL 1997 AMERICAN HOME', lf_cu(c, 0.15, 0.0), 32, '#c83b32');
}, { push: [1.0, 1.08], focus: [640, 410] });

// --- 43. luxury_spree (5 cuts — ANIMATED BLING SHOWCASE + NEIGHBOUR BUBBLE ON drive_mid ONLY!) ---
def('luxury_spree:drive_mid', c => {
  lf_mansion(c.t);
  // BMW Z3 convertible rolling smoothly up the brick driveway!
  const bx = lerp(240, 625, ease(clamp(c.tc / 1.7)));
  lf_bmw(bx, 594, 1.0, c.t);
  shadowAt(365, 598, 110);
  lf_steve({ x: 365, y: 596, s: 0.9, face: 1, rich: true, pose: 'wave', mouth: 'smile', t: c.t });
  // Manicured hedge right + wide-eyed UNNAMED neighbour peering over it
  lf_neighbour({ x: 1095, y: 562, s: 0.82, face: -1, eyes: 'wide', t: c.t });
  for (let i = 0; i < 4; i++) { circ(1020 + i * 68, 535, 54); fs('#2d6b38', 3); }
  // Silent bubble on UNNAMED neighbour on drive_mid ONLY!
  lf_bub(950, 275, 'What does he do?', lf_u(c, 'bmw'), 1085, 415);
}, { cam: c => ({ x: lerp(-28, 22, ease(c.u)), y: 0, z: 1.05 }) });

def('luxury_spree:car_cu', c => {
  lf_mansion(c.t);
  lf_bmw(640, 560, 1.58, c.t);
  glint(520, 445, 1.15, c.t); glint(790, 475, 0.95, c.t + 1.1);
  lf_tag(640, 96, 'BMW Z3 CONVERTIBLE', lf_cu(c, 0.15, 0.0), 38, '#2b588c');
}, { push: [1.0, 1.12], focus: [640, 480], whipIn: 1 });

def('luxury_spree:bling_cu', c => {
  // Bright daytime wood desk showcase: gold Rolex, pool table, diamond ring & fanning $20s!
  X.save();
  lf_glide(c, [540, 370, 1.08], [720, 385, 1.04]);
  lf_dayDesk(c.t);
  // Fanning $20 bills radiating across the bottom of the wood desk
  for (let i = 0; i < 7; i++) {
    const bu = easeOutBack(clamp((c.tc - 0.1 - i * 0.08) / 0.3));
    if (bu <= 0) continue;
    X.save(); X.translate(640 + (i - 3) * 112, 575 + Math.abs(i - 3) * 12);
    X.rotate((i - 3) * 0.16); X.scale(bu, bu);
    lf_billStack(0, 0, 1.0, i % 2 ? '#e8c448' : '#f2ebd6', 0.14);
    X.restore();
  }
  // 1. Gold Rolex popping in on "rolex"
  const rx = easeOutBack(clamp(a3_u(c, 'rolex', 0.35, 0.05)));
  if (rx > 0) {
    X.save(); X.translate(275, 370); X.scale(rx, rx);
    lf_rolex(0, 0, 1.25, c.t);
    X.restore();
  }
  // 2. Green-felt Pool Table popping in on "pool"
  const px = easeOutBack(clamp(a3_u(c, 'pool', 0.35, 0.95)));
  if (px > 0) {
    X.save(); X.translate(640, 370); X.scale(px, px);
    lf_poolTable(0, 0, 1.38);
    X.restore();
  }
  // 3. Gleaming Diamond Ring popping in on "jewellery"
  const jx = easeOutBack(clamp(a3_u(c, 'jewellery', 0.35, 1.95)));
  if (jx > 0) {
    X.save(); X.translate(1005, 375); X.scale(jx, jx);
    a3_ring(0, 0, 1.45, c.t);
    X.restore();
  }
  X.restore();
}, { push: [1.0, 1.05], focus: [640, 380] });

def('luxury_spree:luxury_spree_cut1', c => {
  lf_mansion(c.t);
  // Bags of twenties spilling onto the brick driveway
  const n = Math.min(16, 6 + Math.floor(c.tc * 4.5));
  lf_cashPile(660, 608, n, 1.15, 0.28);
  shadowAt(420, 604, 115);
  lf_steve({ x: 420, y: 602, s: 0.94, face: 1, rich: true, pose: 'carry', mouth: 'smile',
    hold: (x, y) => { rr(x - 24, y - 16, 52, 46, 12); fs('#b69864', 2.5); lf_billStack(x, y - 16, 0.65); }, t: c.t });
  lf_tag(640, 94, 'PAID OUT OF BAGS OF $20s', lf_u(c, 'bags'), 34, '#2c7a44');
}, { push: [1.0, 1.09], focus: [620, 470], hand: 1.6 });

def('luxury_spree:tape_mansion', c => {
  lf_mansion(c.t);
  lf_bmw(640, 594, 1.08, c.t);
  const hitAt = a3_w(c, 'normal');
  lf_shake(c, hitAt < 1e8 ? hitAt : c.start + 0.15, 16, 0.32);
  lf_tag(640, 315, '"JUST ACT NORMAL"', a3_u(c, 'normal', 0.22, 0.08), 54, '#c83b32');
}, { push: [1.0, 1.11], focus: [640, 410], hand: 1.8 });

// --- 44. paper_trail (5 cuts — BRIGHT DAYTIME DESK + 3D FLIPPING CARDS + HAND SLAMMING RED FLAG!) ---
def('paper_trail:desk_top', c => {
  lf_dayDesk(c.t);
  // 3D-flipping property deed, auto title, and tax return fanning onto the bright wood desk!
  const f1 = ease(clamp((c.tc - 0.15) / 0.65));
  const f2 = ease(clamp((c.tc - 0.55) / 0.65));
  const f3 = ease(clamp((c.tc - 0.95) / 0.65));
  lf_flipCard(295, 405, 300, 230, f1,
    () => { rr(-150, -115, 300, 230, 10); fs('#2b4d78', 3); bigText(0, 0, 'DEED', 42, '#fff', 'center', 'Anton'); },
    () => { rr(-150, -115, 300, 230, 10); fs('#f6f1e2', 3); rr(-150, -115, 300, 44, 10); fs('#2b4d78', 3);
      bigText(0, -93, 'PROPERTY DEED', 20, '#fff', 'center', 'Anton'); lf_house(0, 18, 1.05, '#a84c3e', '#2c3546');
      bigText(0, 74, '$635,000', 30, '#246b38', 'center', 'Anton'); }, -0.06);
  lf_flipCard(640, 385, 300, 230, f2,
    () => { rr(-150, -115, 300, 230, 10); fs('#2c7a44', 3); bigText(0, 0, 'TITLE', 42, '#fff', 'center', 'Anton'); },
    () => { rr(-150, -115, 300, 230, 10); fs('#fae2e6', 3); rr(-150, -115, 300, 44, 10); fs('#b63c54', 3);
      bigText(0, -93, 'VEHICLE TITLE', 20, '#fff', 'center', 'Anton'); lf_bmw(0, 44, 0.52, c.t);
      bigText(0, 82, 'BMW Z3', 28, '#1e2838', 'center', 'Anton'); }, 0.02);
  lf_flipCard(985, 405, 300, 230, f3,
    () => { rr(-150, -115, 300, 230, 10); fs('#c83b32', 3); bigText(0, 0, 'TAXES', 42, '#fff', 'center', 'Anton'); },
    () => { rr(-150, -115, 300, 230, 10); fs('#f6f1e2', 3); rr(-150, -115, 300, 44, 10); fs('#c83b32', 3);
      bigText(0, -93, 'TAX RETURN', 20, '#fff', 'center', 'Anton'); bigText(0, 12, '$0', 64, '#c83b32', 'center', 'Anton');
      bigText(0, 76, 'NO NEW JOB', 22, '#384050', 'center', 'Hand'); }, 0.06);
}, { push: [1.0, 1.07], focus: [640, 390], whipIn: -1 });

def('paper_trail:paper_trail_cut1', c => {
  X.save();
  lf_glide(c, [480, 390, 1.12], [790, 390, 1.12]);
  lf_desk(c.t);
  lf_cashPile(380, 480, 10, 1.1, 0.24);
  // Dotted red paper-trail arrow linking cash straight to county ledger book
  X.save(); X.strokeStyle = '#e8483c'; X.lineWidth = 5; X.setLineDash([12, 10]); X.lineDashOffset = -c.t * 36;
  line(540, 420, 740, 420, 5, '#e8483c'); X.restore();
  // County public record ledger book
  rr(750, 285, 290, 250, 8); fs('#4a3426', 3.5);
  rr(768, 300, 254, 220, 4); fs('#f5efe0', 2.5);
  bigText(895, 336, 'COUNTY RECORDS', 22, '#2b4d78', 'center', 'Anton');
  for (let i = 0; i < 4; i++) line(790, 376 + i * 34, 995, 376 + i * 34, 3, 'rgba(30,45,70,.25)');
  lf_tick(975, 372, a3_u(c, 'public', 0.35), 1.1, '#c83b32');
  X.restore();
  lf_tag(640, 96, 'EVERY GIANT PURCHASE = PUBLIC RECORD', lf_u(c, 'purchase'), 30, '#c83b32');
}, { push: [1.0, 1.05], focus: [640, 390] });

def('paper_trail:deed_cu', c => {
  lf_dayDesk(c.t);
  // Hero 3D-flipping County Property Deed
  const flip = ease(clamp(c.tc / 0.8));
  lf_flipCard(640, 392, 600, 340, flip,
    () => { rr(-300, -170, 600, 340, 12); fs('#2b4d78', 4); bigText(0, 0, 'COUNTY LAND DEED', 48, '#fff', 'center', 'Anton'); },
    () => {
      rr(-300, -170, 600, 340, 12); fs('#f6f1e2', 4);
      rr(-300, -170, 600, 62, 12); fs('#2b4d78', 4);
      bigText(0, -138, 'GASTON COUNTY · PROPERTY DEED', 26, '#fff', 'center', 'Anton');
      lf_house(-175, 26, 1.75, '#a84c3e', '#2c3546');
      bigText(85, -52, 'CRAMER MOUNTAIN, NC', 26, '#222834', 'center', 'Hand');
      bigText(85, 16, '$635,000', 62, '#246b38', 'center', 'Anton');
      bigText(85, 84, 'RECORDED PUBLICLY', 24, '#c83b32', 'center', 'Anton');
      // Gold county wax seal
      circ(-175, 118, 28); fs('#e0b648', 2.5); circ(-175, 118, 18); fs(null, 2);
    }, -0.025);
}, { push: [1.0, 1.1], focus: [640, 390] });

def('paper_trail:title_cu', c => {
  lf_dayDesk(c.t);
  // Hero 3D-flipping Pink Vehicle Title for BMW Z3 (fast flip so title labels appear <= 0.15s!)
  const flip = ease(clamp(c.tc / 0.28));
  lf_flipCard(640, 392, 600, 330, flip,
    () => { rr(-300, -165, 600, 330, 12); fs('#b63c54', 4); bigText(0, 0, 'NC AUTO TITLE', 48, '#fff', 'center', 'Anton'); },
    () => {
      rr(-300, -165, 600, 330, 12); fs('#fce4ea', 4);
      rr(-300, -165, 600, 60, 12); fs('#b63c54', 4);
      bigText(0, -135, 'NORTH CAROLINA VEHICLE TITLE', 26, '#fff', 'center', 'Anton');
      lf_bmw(-120, 66, 0.85, c.t);
      bigText(145, -36, 'BMW Z3', 44, '#1c2432', 'center', 'Anton');
      bigText(145, 22, 'ROADSTER', 30, '#2b588c', 'center', 'Anton');
      bigText(145, 78, 'DEALERSHIP RECORD', 20, '#8a2634', 'center', 'Hand');
    }, 0.025);
}, { push: [1.02, 1.12], focus: [640, 390], whipIn: 1 });

def('paper_trail:tax_cu', c => {
  lf_dayDesk(c.t);
  // 3D-flipping Tax Return + reaching hand slamming RED FLAG on clean open right side (text stays 100% readable!)
  const flip = ease(clamp(c.tc / 0.55));
  const hitAt = a3_w(c, 'income');
  const stU = a3_u(c, 'income', 0.9, 0.45);
  lf_shake(c, (hitAt < 1e8 ? hitAt : c.start + 0.45) + 0.3, 18, 0.36);
  lf_flipCard(640, 392, 640, 340, flip,
    () => { rr(-320, -170, 640, 340, 12); fs('#364050', 4); bigText(0, 0, 'FORM 1040', 50, '#fff', 'center', 'Anton'); },
    () => {
      rr(-320, -170, 640, 340, 12); fs('#f7f2e4', 4);
      rr(-320, -170, 640, 60, 12); fs('#c83b32', 4);
      bigText(0, -140, 'REPORTED ANNUAL INCOME', 26, '#fff', 'center', 'Anton');
      bigText(-275, -40, 'NEW JOB:', 25, '#4a5260', 'left', 'Hand');
      bigText(-120, -40, 'NONE', 40, '#c83b32', 'left', 'Anton');
      bigText(-275, 44, 'NEW WAGES:', 25, '#4a5260', 'left', 'Hand');
      bigText(-92, 44, '$0.00', 50, '#c83b32', 'left', 'Anton');
      line(-275, 98, 275, 98, 2, 'rgba(30,40,60,.25)');
      bigText(0, 130, 'ZERO EXPLAINED WEALTH', 22, '#5a6270', 'center', 'Hand');
    }, -0.02);
  a3_stampHand(795, 417, stU, 'RED FLAG', '#c83b32', -0.14, '#222836', 46);
}, { push: [1.02, 1.12], focus: [640, 390], hand: 2.0 });

// --- 45. storage_headache (5 cuts — BULGING CLOSET, FLOATING MATTRESS, 6 OPENING BOXES!) ---
def('storage_headache:closet_mid', c => {
  // Clean table-free home hallway so NO kitchen table legs poke out behind the bulging closet doors!
  room(490, '#3a3430', '#5a5248');
  ceilingLamp(640, c.t, false);
  // Hallway closet doors literally bulging & bowing outward with overflowing green cash bricks!
  const bulge = 18 + 6 * Math.sin(c.t * 10);
  rr(465, 135, 390, 415, 8); fs('#201812', 4);
  lf_cashPile(660, 520, 18, 1.32, 0.3);
  // Left door bowing outward
  X.save(); X.translate(465, 135);
  poly([[0, 0], [188 - bulge, 18], [188 - bulge, 398], [0, 415]]); fs('#6c4b34', 3.5);
  circ(154 - bulge, 210, 9); fs('#d8b44c', 2);
  X.restore();
  // Right door bowing outward
  X.save(); X.translate(855, 135);
  poly([[0, 0], [-188 + bulge, 18], [-188 + bulge, 398], [0, 415]]); fs('#6c4b34', 3.5);
  circ(-154 + bulge, 210, 9); fs('#d8b44c', 2);
  X.restore();
  // Bills popping straight through the center crack!
  for (let i = 0; i < 4; i++) {
    lf_billStack(660 + Math.sin(c.t * 6 + i * 2) * 16, 230 + i * 68, 0.85, '#e8c448', 0.14);
  }
  shadowAt(355, 600, 115);
  lf_steve({ x: 355, y: 598, s: 0.94, face: 1, rich: true, pose: 'point', eyes: 'worry', sweat: true, t: c.t });
  lf_tag(640, 88, 'HARDER TO HIDE THAN TO STEAL', lf_u(c, 'harder'), 34);
}, { push: [1.0, 1.09], focus: [640, 385], hand: 2.0 });

def('storage_headache:storage_headache_cut1', c => {
  // Clean neutral wall so TRUCKLOAD cube, vacuum hose, $14M PROBLEM balloon & bed have ZERO blueprint/chart overlap!
  room(520, '#eef2f6', '#d8d5cc');
  // Surreal Paper Billions vacuum hose pumping cash from 1-ton cube into a swelling $14M PROBLEM balloon!
  lf_cashCube(135, 325, 290, 225, 0.28);
  bigText(280, 438, 'TRUCKLOAD', 34, '#f6f2e2', 'center', 'Anton');
  const br = lerp(88, 148, ease(clamp(c.tc / 1.35)));
  lf_hose([[415, 445], [515, 495], [600, 440], [665, 345]], c.t, true);
  lf_balloon(700, 248, br, '$14M PROBLEM', '#5ce896', c.t);
  // Tiny wooden bed on right
  rr(885, 478, 220, 44, 6); fs('#7c5234', 3);
  rr(895, 444, 200, 38, 10); fs('#f0ece2', 2.5);
  rr(905, 424, 54, 24, 8); fs('#fff', 2);
  lf_cross(995, 372, a3_u(c, 'cannot', 0.35), 1.8, '#e83e35');
}, { cam: c => ({ x: lerp(-28, 28, ease(c.u)), y: 0, z: 1.06 }) });

def('storage_headache:bed_cu', c => {
  // Clean table-free bedroom interior so NO kitchen table legs poke out behind the cash-stuffed mattress!
  room(490, '#3a3430', '#5a5248');
  ceilingLamp(640, c.t, false);
  // Mattress lifting sky-high atop a towering wobbling mountain of $20s!
  const lift = ease(clamp(c.tc / 1.1));
  const wob = Math.sin(c.t * 4.2) * 0.028;
  const pileH = lerp(110, 265, lift);
  // Wooden bed base on floor
  rr(365, 535, 550, 34, 6); fs('#6c4830', 3.5);
  // Giant stacked green cash cubes rising underneath
  lf_cashCube(390, 535 - pileH, 500, pileH, 0.28);
  // Perched mattress wobbling high on top
  X.save(); X.translate(640, 500 - pileH); X.rotate(wob);
  rr(-275, -36, 550, 72, 16); fs('#f4efe4', 3.5);
  for (let i = -210; i <= 210; i += 70) { circ(i, 0, 5); fs('#c8c0b0', 0); }
  rr(-240, -68, 130, 36, 14); fs('#fff', 2.5);
  X.restore();
}, { push: [1.0, 1.1], focus: [640, 360], hand: 1.6 });

def('storage_headache:box_cu', c => {
  lf_desk(c.t);
  // 6 steel safe-deposit boxes opening one by one sequentially!
  for (let i = 0; i < 6; i++) {
    const x = 315 + (i % 3) * 325, y = 278 + Math.floor(i / 3) * 212;
    const openU = clamp((c.tc - i * 0.24) / 0.36);
    a3_safeBox(x, y, 1.05, openU, c.t + i);
  }
  lf_tag(640, 92, 'LOCAL SAFE DEPOSIT BOXES', lf_u(c, 'boxes'), 34);
}, { cam: c => ({ x: 0, y: lerp(14, -14, ease(c.u)), z: 1.05 }) });

def('storage_headache:desk_top', c => {
  lf_desk(c.t);
  // Central stack splitting radially out to tiny hiding spots across the blotter
  const sp = ease(clamp(c.tc / 1.0));
  lf_cashPile(640, 410, 6, 0.9, 0.22);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI * 2 / 8;
    const tx = 640 + Math.cos(a) * lerp(45, 310, sp);
    const ty = 395 + Math.sin(a) * lerp(35, 205, sp);
    line(640, 395, tx, ty, 3, 'rgba(90,225,130,.5)');
    lf_house(tx, ty + 16, 0.72);
    lf_billStack(tx, ty - 24, 0.5, '#e8c448', 0);
  }
}, { push: [1.0, 1.14], focus: [640, 395] });

// --- 46. sixteen_helpers (5 cuts — ANIMATED 8 -> 24 RADIAL CONSPIRACY WEB + BLACK CARD + 3 COUNTIES!) ---
def('sixteen_helpers:desk_top', c => {
  lf_desk(c.t);
  // 8 crimson core plotters popping in around the $14M hub, then first tendrils shooting out on "sixteen"
  const coreU = clamp(c.tc / 1.35);
  const outerPre = clamp(a3_u(c, 'sixteen', 0.9, 2.2)) * 0.3;
  a3_webNodes(640, 402, c.t, coreU, outerPre, 0);
  lf_tag(640, 86, '8 CORE PLOTTERS', lf_u(c, 'eight'), 36, '#c83b32');
}, { push: [1.0, 1.08], focus: [640, 400] });

def('sixteen_helpers:crowd_cu', c => {
  lf_desk(c.t);
  // Animated 8 -> 24 expanding radial conspiracy web: red yarn shooting out to 16 yellow accomplice nodes!
  const outerU = clamp(c.tc / 1.75);
  a3_webNodes(640, 404, c.t, 1, outerU, 0);
  lf_tag(640, 84, '8 CORE + 16 FRIENDS & RELATIVES = 24', lf_u(c, 'sixteen'), 30);
}, { push: [1.05, 0.95], focus: [640, 404], hand: 1.5 });

def('sixteen_helpers:sixteen_helpers_cut4', c => {
  if (c.tc < 2.0) {
    lf_blackCard(c, 'One secret.', 'Two dozen people.', 0.32);
    return;
  }
  lf_desk(c.t);
  // Faint web behind crisp full-scale immediate 24 PEOPLE punch!
  X.save(); X.globalAlpha = 0.25; a3_webNodes(640, 395, c.t, 1, 1, 0); X.restore();
  counter(640, 375, 24, 1, 146, '#f2c14e', '', ' PEOPLE');
}, { push: [1.0, 1.08], focus: [640, 375], hand: 1.8 });

def('sixteen_helpers:map_tri', c => {
  lf_desk(c.t);
  // 3 glowing county map cards lighting up sequentially with red yarn linking them!
  const u1 = clamp((c.tc - 0.1) / 0.45);
  const u2 = clamp((c.tc - 0.45) / 0.45);
  const u3 = clamp((c.tc - 0.8) / 0.45);
  a3_countyCard(280, 405, 'MECKLENBURG', 'COUNTY #1', u1, c.t);
  a3_countyCard(640, 405, 'GASTON', 'COUNTY #2', u2, c.t);
  a3_countyCard(1000, 405, 'LINCOLN', 'COUNTY #3', u3, c.t);
  lf_pinYarn(314, 433, 616, 415, clamp((c.tc - 0.55) / 0.45));
  lf_pinYarn(674, 433, 976, 415, clamp((c.tc - 0.9) / 0.45));
}, { cam: c => ({ x: lerp(-25, 25, ease(c.u)), y: 0, z: 1.05 }) });

def('sixteen_helpers:line_cu', c => {
  lf_desk(c.t);
  const hitAt = a3_w(c, 'leak');
  lf_shake(c, hitAt < 1e8 ? hitAt : c.start + 0.35, 14, 0.3);
  // 24-people ring shifted left (cx=520, s=0.84) so bottom-right EVERYMAN banter box NEVER touches the ring!
  X.save(); X.translate(520, 404); X.scale(0.84, 0.84);
  a3_webNodes(0, 0, c.t, 1, 1, clamp(c.tc / 0.75));
  X.restore();
  lf_tag(640, 96, 'EVERY EXTRA PAIR OF HANDS = ANOTHER LEAK', a3_u(c, 'leak', 0.25, 0.1), 30, '#c83b32');
}, { push: [1.02, 1.11], focus: [520, 404], hand: 2.2 });

// --- 47. mexico_calls (5 cuts — PHYSICALLY SLIDING SPLIT-SCREEN + DOF COLD STEVE BUST!) ---
def('mexico_calls:split_calls', c => {
  // Physically sliding Paper Billions vertical split-screen between sunny Mexico payphone & Cramer Mountain mansion!
  const splitX = lerp(180, 640, ease(clamp(c.tc / 0.8)));
  lf_slideSplit(splitX, () => {
    lf_mexico(c.t);
    // Payphone mounted on open stucco wall RIGHT of the beach window frame (x=126..474) — ZERO window overlap!
    lf_payphone(558, 370, 0.78, 1, c.t);
    shadowAt(340, 608, 110);
    lf_ghantt(Object.assign({}, a3_GHANTT_MX, { x: 340, y: 605, s: 0.94, face: 1, pose: 'phone', eyes: 'worry', t: c.t }));
  }, () => {
    lf_mansion(c.t);
    lf_poolTable(1035, 585, 0.85);
    shadowAt(885, 602, 110);
    lf_steve({ x: 885, y: 600, s: 0.94, face: -1, rich: true, pose: 'phone', eyes: 'sly', mouth: 'smile', t: c.t });
  });
  lf_tag(320, 54, 'MEXICO COAST', lf_cu(c, 0.25, 0.06), 26);
  lf_tag(960, 54, 'CRAMER MOUNTAIN', lf_cu(c, 0.25, 0.14), 26, '#2c7a44');
}, { push: [1.0, 1.07], focus: [640, 360], whipIn: -1 });

def('mexico_calls:mexico_calls_cut1', c => {
  lf_mexico(c.t);
  // Payphone mounted cleanly on open stucco wall between beach window (x=474) and bed (x=760) — ZERO window overlap!
  lf_payphone(610, 345, 0.95, 0.9, c.t);
  shadowAt(785, 622, 125);
  lf_ghantt(Object.assign({}, a3_GHANTT_MX, {
    x: 785, y: 620, s: 1.08, face: -1, pose: 'phone', eyes: 'worry', sweat: true, t: c.t
  }));
}, { push: [1.0, 1.09], focus: [690, 380], hand: 1.5 });

def('mexico_calls:hand_cu', c => {
  lf_desk(c.t);
  // Towering $14M hoarded mountain back north (upper right shadow) vs tiny $20 stack dropping into Ghantt's palm!
  X.save(); X.globalAlpha = 0.65;
  lf_cashCube(865, 175, 290, 210, 0.22);
  bigText(1010, 280, '$14M BACK NORTH', 22, '#f6f2e2', 'center', 'Anton');
  X.restore();
  // Ghantt's outstretched open palm bottom-left/center
  lf_hand(520, 470, 0.15, 1.35, '#cbb692', '#f4efe2', a3_GHANTT_MX.skin);
  // Tiny single $20 stack dropping slowly into his palm on "trickle"
  const drop = ease(clamp(a3_u(c, 'trickle', 0.65, 0.15)));
  const by = lerp(-40, 442, drop);
  lf_billStack(518, by, 1.15, '#e8c448', 0.16);
}, { push: [1.02, 1.1], focus: [560, 430] });

def('mexico_calls:booth_cu', c => {
  lf_mexico(c.t);
  // Cooler winter twilight tint over the Mexican coast
  shade(0.28, '14,28,54');
  // Payphone cleanly right of beach window frame (x=126..474) and clear of Ghantt's handset — ZERO overlap!
  lf_payphone(575, 385, 0.88, 1, c.t);
  // Tight tense bust close-up of Ghantt clutching the phone receiver
  lf_bust(820, 395, 1.86, a3_GHANTT_MX, {
    face: -1, eyes: 'worry', mouth: 'frown', sweat: true, t: c.t,
    arms: sh => {
      line(-42, sh + 16, -68, sh - 68, 8);
      rr(-88, sh - 104, 24, 58, 9); fs('#1c2028', 2.5);
      mitten(-68, sh - 68, a3_GHANTT_MX.skin);
    }
  });
}, { push: [1.0, 1.1], focus: [680, 360], hand: 1.9 });

def('mexico_calls:chambers_cold', c => {
  lf_dof(3, () => {
    lf_mansion(c.t, { night: true });
    shade(0.42, '6,12,24');
  });
  // Cold blue moonlight edge lighting on menacing bust close-up of Steve Chambers (smile gone!)
  glow(380, 260, 420, 'rgba(90,150,235,A)', 0.18);
  lf_bust(640, 392, 2.15, LF_CAST.steveRich, {
    face: -1, eyes: 'down', mouth: 'frown', t: c.t,
    arms: sh => {
      line(-44, sh + 16, -72, sh - 66, 8);
      rr(-92, sh - 102, 22, 56, 8); fs('#1b1f28', 2.5);
      line(-81, sh - 102, -81, sh - 134, 3, '#9aa4b4');
      mitten(-72, sh - 66, LF_CAST.steveRich.skin);
    }
  });
  lf_tag(640, 92, 'WHERE IS THE REST OF HIS SHARE?', lf_u(c, 'where'), 34, '#c83b32');
}, { push: [1.03, 1.14], focus: [640, 355], hand: 2.2 });
