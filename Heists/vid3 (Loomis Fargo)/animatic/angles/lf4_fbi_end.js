// LOOMIS FARGO — lf4_fbi_end.js: Act V (Wiretap) + Act VI (Raids) + Act VII (Final Sum) (shots 48–66, 89 keys)
// Brink's-Mat craft bar: active camera dynamics, physical animated props, word-synced reveals, zero static slide filler.

// ---------- ACT 4 LOCAL HELPERS (prefix a4_) ----------
const a4_CUT_CACHE = {};
function a4_cutIdx(c) {
  const k = c.shot;
  if (!a4_CUT_CACHE[k]) a4_CUT_CACHE[k] = CUTS.cuts.filter(x => x.shot === k).map(x => x.t);
  const arr = a4_CUT_CACHE[k];
  let i = 0;
  while (i + 1 < arr.length && arr[i + 1] <= c.start + 1e-3) i++;
  return i;
}

// Word-synced ramp preferring an occurrence inside the current cut window, falling back to shot-level lf_u
function a4_u(c, word, d = 0.35, fallbackOff = 0.12) {
  const wt = c.w(word, c.start - 0.12);
  if (wt < 1e8 && wt <= c.start + c.dur + 0.15) return (c.t - wt) / d;
  return lf_u(c, word, d, fallbackOff);
}

// Exact timestamp of a word inside the current cut (for lf_shake impact triggers)
function a4_wt(c, word, fallbackOff = 0.18) {
  const wt = c.w(word, c.start - 0.1);
  if (wt < 1e8 && wt <= c.start + c.dur + 0.1) return wt;
  return c.start + fallbackOff;
}

// Subtle police siren wash for raid scenes
function a4_sirenOverlay(t, a = 0.16) {
  const red = Math.sin(t * 9.5) > 0;
  X.save();
  X.globalCompositeOperation = 'lighter';
  const g = X.createLinearGradient(0, 0, W, 0);
  if (red) {
    g.addColorStop(0, `rgba(255,48,48,${a})`);
    g.addColorStop(0.55, 'rgba(255,48,48,0)');
    g.addColorStop(1, `rgba(48,125,255,${a * 0.45})`);
  } else {
    g.addColorStop(0, `rgba(255,48,48,${a * 0.45})`);
    g.addColorStop(0.45, 'rgba(48,125,255,0)');
    g.addColorStop(1, `rgba(48,125,255,${a})`);
  }
  X.fillStyle = g;
  X.fillRect(-200, -200, W + 400, H + 400);
  X.restore();
}

// Animated oscilloscope audio waveform (replaces bland text boxes on wiretap beats)
function a4_waveform(x, y, w, h, t, amp = 1, col = '#ef4238') {
  X.save();
  X.translate(x, y);
  // Faint baseline + grid
  line(-w / 2, 0, w / 2, 0, 1.5, 'rgba(255,255,255,.12)');
  X.strokeStyle = col;
  X.lineWidth = 4;
  X.lineJoin = 'round';
  X.shadowColor = col;
  X.shadowBlur = 14;
  X.beginPath();
  const steps = 96;
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const env = Math.sin(Math.PI * k);
    const burst = 0.35 + 0.65 * Math.abs(Math.sin(t * 4.2 + k * 5.1));
    const wave = (Math.sin(k * 38 - t * 18) * 0.55 + Math.sin(k * 77 + t * 27) * 0.3 + Math.cos(k * 121 - t * 33) * 0.15);
    const px = -w / 2 + k * w;
    const py = wave * h * 0.5 * env * burst * amp;
    if (i === 0) X.moveTo(px, py);
    else X.lineTo(px, py);
  }
  X.stroke();
  X.restore();
}

// Single fluttering $20 bill (wind-drifting cash & phantom unrecovered cash)
function a4_strayBill(x, y, s = 1, rot = 0, a = 1) {
  X.save();
  X.globalAlpha = clamp(a);
  X.translate(x, y);
  X.rotate(rot);
  X.scale(s, s);
  X.beginPath();
  X.moveTo(-34, -15);
  X.quadraticCurveTo(0, -21, 34, -14);
  X.lineTo(31, 16);
  X.quadraticCurveTo(0, 10, -33, 17);
  X.closePath();
  fs('#5db26d', 2.4);
  rr(-24, -9, 48, 18, 2);
  fs('#79cc86', 1.4);
  circ(0, 0, 7);
  fs('#3b7e48', 1.2);
  bigText(-18, 1, '20', 9, '#1f4e29', 'center', 'Anton');
  bigText(18, 1, '20', 9, '#1f4e29', 'center', 'Anton');
  X.restore();
}

// Physical FBI Corkboard with 4 pinned photo/artifact cards + target polaroid + live red yarn
function a4_corkBoard(c, o = {}) {
  const show = o.show || [1, 1, 1, 1];
  const yarns = o.yarns || [0, 0, 0, 0];
  const targetU = o.target ?? 1;
  const tx = 640, ty = 342;

  // 1. VAN polaroid (310, 178)
  if (show[0] > 0) {
    const s = easeOutBack(clamp(show[0]));
    X.save(); X.translate(306, 182); X.rotate(-0.04); X.scale(s, s);
    X.fillStyle = 'rgba(0,0,0,.3)'; rr(-82, -74, 172, 156, 4); X.fill();
    rr(-86, -80, 172, 156, 4); fs('#f4efe0', 2.5);
    rr(-74, -68, 148, 94, 2); fs('#243248', 2);
    lf_vanOpen(0, 18, 0.34, { open: true, cash: 0.7 });
    bigText(0, 48, 'VAN · $3.3M LEFT', 16, INK, 'center', 'Anton');
    X.restore();
  }
  // 2. MISSED TAPE polaroid (526, 178)
  if (show[1] > 0) {
    const s = easeOutBack(clamp(show[1]));
    X.save(); X.translate(526, 180); X.rotate(0.03); X.scale(s, s);
    X.fillStyle = 'rgba(0,0,0,.3)'; rr(-82, -74, 172, 156, 4); X.fill();
    rr(-86, -80, 172, 156, 4); fs('#f4efe0', 2.5);
    rr(-74, -68, 148, 94, 2); fs('#1a2230', 2);
    // Grainy CCTV lines + mini Ghantt loading
    for (let yy = -64; yy < 24; yy += 10) line(-72, yy, 72, yy, 1, 'rgba(200,230,255,.12)');
    lf_ghantt({ x: -16, y: 22, s: 0.32, face: 1, pose: 'carry', hold: (hx, hy) => lf_cashCube(hx - 8, hy - 10, 22, 16, 0), t: c.t });
    circ(54, -54, 4.5); fs(Math.sin(c.t * 6) > 0 ? '#ff3a2e' : '#5a1616', 0);
    bigText(0, 48, 'MISSED CCTV TAPE', 16, '#243a62', 'center', 'Anton');
    X.restore();
  }
  // 3. BANK SAR exhibit (752, 178)
  if (show[2] > 0) {
    const s = easeOutBack(clamp(show[2]));
    X.save(); X.translate(752, 182); X.rotate(-0.025); X.scale(s, s);
    X.fillStyle = 'rgba(0,0,0,.3)'; rr(-82, -74, 172, 156, 4); X.fill();
    rr(-86, -80, 172, 156, 4); fs('#fbf7ec', 2.5);
    rr(-86, -80, 172, 32, 4); fs('#c83b32', 2.5);
    bigText(0, -64, 'BANK SAR ALERT', 15, '#fff', 'center', 'Anton');
    bigText(0, -26, '$9,500 CASH', 22, '#c83b32', 'center', 'Anton');
    rr(-54, -6, 108, 22, 3); fs('#e8c448', 1.8);
    bigText(0, 5, 'LOOMIS STRAP', 12, INK, 'center', 'Anton');
    bigText(0, 48, 'MOUNT HOLLY', 15, INK, 'center', 'Hand');
    X.restore();
  }
  // 4. MANSION polaroid (972, 180)
  if (show[3] > 0) {
    const s = easeOutBack(clamp(show[3]));
    X.save(); X.translate(972, 180); X.rotate(0.04); X.scale(s, s);
    X.fillStyle = 'rgba(0,0,0,.3)'; rr(-82, -74, 172, 156, 4); X.fill();
    rr(-86, -80, 172, 156, 4); fs('#f4efe0', 2.5);
    rr(-74, -68, 148, 94, 2); fs('#7eb3df', 2);
    X.fillStyle = '#4c8e50'; X.fillRect(-72, -10, 144, 34);
    lf_house(0, 8, 1.05, '#a84e42', '#303848');
    bigText(0, 48, '$635K MANSION', 16, '#2c7a44', 'center', 'Anton');
    X.restore();
  }
  // Center TARGET polaroid
  if (targetU > 0) {
    const s = easeOutBack(clamp(targetU));
    X.save(); X.translate(tx, ty + 14); X.rotate(0.015); X.scale(s, s);
    X.fillStyle = 'rgba(0,0,0,.38)'; rr(-116, -64, 240, 144, 6); X.fill();
    rr(-120, -70, 240, 144, 6); fs('#f5efe0', 3);
    rr(-120, -70, 240, 32, 6); fs('#b82824', 3);
    bigText(0, -54, 'TARGET', 18, '#fff', 'center', 'Anton');
    // Mini portrait box + name
    rr(-104, -28, 72, 86, 4); fs('#2d3748', 2);
    X.save(); rr(-104, -28, 72, 86, 4); X.clip();
    lf_bust(-68, 18, 0.42, LF_CAST.steveRich, { face: 1, eyes: 'sly', t: c.t });
    X.restore();
    bigText(36, 4, 'STEVE', 26, INK, 'center', 'Anton');
    bigText(36, 36, 'CHAMBERS', 26, '#b82824', 'center', 'Anton');
    X.restore();
  }

  // Thumbtacks + live-drawing red yarn from each card to TARGET tack
  const cardPins = [[306, 110], [526, 108], [752, 110], [972, 108]];
  cardPins.forEach(([px, py], i) => {
    if (show[i] <= 0) return;
    lf_pinYarn(px, py, tx, ty - 50, yarns[i], '#e0362e');
  });
  if (targetU > 0) { circ(tx, ty - 50, 9); fs('#e0362e', 2.2); }
}

// Physical Federal Wiretap Application / Warrant on cream linen paper
function a4_warrantDoc(x, y, s = 1, rot = 0, o = {}) {
  X.save();
  X.translate(x, y);
  X.rotate(rot);
  X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-284, -196, 584, 412, 6); X.fill();
  rr(-292, -206, 584, 412, 6); fs('#f6f1e2', 3.5);
  rr(-274, -188, 548, 376, 3); fs(null, 1.5);
  // Gold federal seal top-left
  circ(-218, -138, 30); fs('#d4ae48', 2.5);
  circ(-218, -138, 21); fs(null, 1.6);
  bigText(-218, -137, 'US', 18, '#3a2c10', 'center', 'Anton');
  // Header
  bigText(36, -154, o.header || 'U.S. DISTRICT COURT · W.D.N.C.', 20, '#2c3a50', 'center', 'Hand');
  bigText(36, -120, o.title || 'FEDERAL WIRETAP WARRANT', 30, INK, 'center', 'Anton');
  line(-252, -92, 252, -92, 2.5, '#3a465c');
  // Typed docket lines
  const rows = o.rows || [
    'CASE: LOOMIS FARGO CHARLOTTE ($17.3M)',
    'PROBABLE CAUSE: BANK SAR + $635K MANSION',
    'TARGET LINES: STEVE CHAMBERS RESIDENCE',
    'AUTHORIZATION: TITLE III PHONE INTERCEPT',
  ];
  rows.forEach((r, i) => {
    bigText(-248, -56 + i * 38, r, 18, '#232834', 'left', 'Hand');
    line(-248, -40 + i * 38, 248, -40 + i * 38, 1.2, 'rgba(60,90,140,.22)');
  });
  // Signature line at bottom
  bigText(-248, 134, 'U.S. DISTRICT JUDGE:', 16, '#555', 'left', 'Hand');
  line(-65, 146, 230, 146, 2, INK);
  const sig = clamp(o.sig ?? 0);
  if (sig > 0) {
    X.strokeStyle = '#18326a'; X.lineWidth = 3.5; X.lineCap = 'round';
    X.beginPath();
    const pts = [[-52, 138], [-32, 118], [-16, 142], [6, 114], [24, 140], [54, 124], [84, 138], [122, 120], [160, 136], [198, 132]];
    const n = Math.max(1, Math.floor(sig * (pts.length - 1)));
    X.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= n; i++) X.lineTo(pts[i][0], pts[i][1]);
    X.stroke();
  }
  X.restore();
}

// Bright yellow federal evidence seizure tag with brass grommet & string
function a4_seizeTag(x, y, u = 1, rot = 0.14, label = 'SEIZED') {
  if (u <= 0) return;
  const sc = easeOutBack(clamp(u));
  X.save();
  X.translate(x, y);
  X.rotate(rot + Math.sin(u * Math.PI) * 0.12 * (1 - clamp(u)));
  X.scale(sc, sc);
  line(0, -64, 0, -108, 4, '#d8cfb6');
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-98, -54, 208, 124, 10); X.fill();
  poly([[-102, -40], [-74, -66], [74, -66], [102, -40], [102, 58], [-102, 58]]);
  fs('#f2c836', 3.5);
  circ(0, -48, 9); fs('#5c4a24', 2.2);
  bigText(0, -16, 'U.S. MARSHALS · FBI', 14, '#3a2c0e', 'center', 'Hand');
  bigText(0, 22, label, 44, '#b8201c', 'center', 'Anton');
  X.restore();
}

// Manila federal indictment docket folder
function a4_docketFile(x, y, s = 1, rot = 0, heading = 'U.S. DISTRICT COURT', sub = 'INDICTMENT · W.D.N.C.') {
  X.save();
  X.translate(x, y);
  X.rotate(rot);
  X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.3)'; rr(-192, -100, 400, 220, 8); X.fill();
  // Folder tab
  rr(-198, -132, 146, 36, 7); fs('#d2b274', 3);
  bigText(-125, -114, 'CR-98-041', 15, '#5a3a18', 'center', 'Anton');
  // Folder body
  rr(-198, -106, 396, 216, 8); fs('#e2c68c', 3.2);
  rr(-174, -84, 348, 170, 4); fs('#f7f2e4', 2);
  bigText(0, -52, heading, 24, INK, 'center', 'Anton');
  line(-144, -30, 144, -30, 2, '#b82824');
  bigText(0, 2, sub, 20, '#3a4250', 'center', 'Hand');
  for (let i = 0; i < 3; i++) line(-132, 34 + i * 18, 110 - i * 24, 34 + i * 18, 3, 'rgba(0,0,0,.22)');
  X.restore();
}

// Seamless 88% RECOVERED (green) + 12% MISSING (red) vertical column — ZERO gap when u = 1.0!
function a4_recoveryBar(x, y, u, o = {}) {
  X.save();
  X.translate(x, y);
  const w = 310, h = 448;
  // Shadow + outer dark frame
  X.fillStyle = 'rgba(0,0,0,.38)'; rr(-w / 2 + 10, -h / 2 + 12, w, h, 12); X.fill();
  rr(-w / 2, -h / 2, w, h, 12); fs('#18202e', 4);

  const pad = 6;
  const innerX = -w / 2 + pad;
  const innerW = w - pad * 2;
  const innerTop = -h / 2 + pad;
  const innerH = h - pad * 2;
  const redH = Math.round(innerH * 0.12);     // 12% red cap
  const greenMax = innerH - redH;             // 88% green body (meets red seam exactly!)
  const k = clamp(u);
  const greenH = k >= 0.999 ? greenMax : Math.max(46, Math.round(greenMax * ease(k)));
  const greenY = innerTop + innerH - greenH;

  // Clip inner rounded track so seam is razor-clean
  X.save();
  rr(innerX, innerTop, innerW, innerH, 7);
  X.clip();
  // Green recovered fill
  X.fillStyle = '#3ca45c';
  X.fillRect(innerX, greenY, innerW, greenH + 2);
  // Optional segment lines inside green bar
  if (o.segs) {
    const splits = [0.24, 0.58];
    splits.forEach(sp => {
      const sy = innerTop + innerH - Math.round(greenMax * sp);
      if (sy > greenY + 12) line(innerX + 8, sy, innerX + innerW - 8, sy, 2, 'rgba(255,255,255,.28)');
    });
  }
  // Red missing cap (always flush at top; meets greenY seamlessly when k === 1)
  X.fillStyle = '#c83b32';
  X.fillRect(innerX, innerTop, innerW, redH);
  // Crisp highlight line on the exact 88%/12% seam
  if (k >= 0.99) line(innerX, innerTop + redH, innerX + innerW, innerTop + redH, 3, '#fff6d6');
  else line(innerX, innerTop + redH, innerX + innerW, innerTop + redH, 2.5, INK);
  X.restore();

  // Inner outline
  rr(innerX, innerTop, innerW, innerH, 7); fs(null, 2.5);

  // Labels
  const pct = Math.round(88 * ease(k));
  bigText(0, greenY + greenH / 2 - 4, `${pct}% RECOVERED`, 34, '#fff', 'center', 'Anton');
  if (o.subGreen && greenH > 120) bigText(0, greenY + greenH / 2 + 30, o.subGreen, 18, '#dffae6', 'center', 'Hand');
  bigText(0, innerTop + redH / 2 + 1, '12% MISSING', 23, '#fff', 'center', 'Anton');
  X.restore();
}

// Federal Sentencing Tally Board (5 exact principal rows, animated slide-in + gold pulse)
const A4_SENTENCES = [
  ['STEVE CHAMBERS', '11 YRS 3 MOS'],
  ['MICHAEL MCKINNEY', '11 YRS 3 MOS'],
  ['MICHELLE CHAMBERS', '7 YRS 8 MOS'],
  ['DAVID GHANTT (PLEADED GUILTY)', '7 YRS 6 MOS'],
  ['KELLY CAMPBELL', '5 YRS 10 MOS'],
];

function a4_courtBackdrop(t) {
  lf_dof(4.5, () => lf_court(t));
  X.fillStyle = 'rgba(10,14,22,0.58)';
  X.fillRect(-200, -200, W + 400, H + 400);
}

// Playa del Carmen motel room with bed placed cleanly left-center under the window (ending x <= 510) so right-wall door never overlaps it
function a4_mexicoRoom(t) {
  room(500, '#e8d7bc', '#c8845c');
  for (let i = -4; i < 16; i++) line(i * 110, 500, i * 165 - 320, 720, 2, 'rgba(90,40,20,.14)');
  rr(126, 98, 348, 254, 8); fs('#8c5c3a', 3.5);
  rr(140, 110, 320, 230, 4); fs('#76dcff', 3);
  circ(404, 152, 26); fs('#fff1a6', 0); glow(404, 152, 70, 'rgba(255,245,170,A)', 0.45);
  X.fillStyle = '#1fb2c9'; X.fillRect(142, 255, 316, 83);
  X.fillStyle = '#f2d998'; X.fillRect(142, 316, 316, 22);
  const sw = Math.sin(t * 1.4) * 10;
  line(210, 340, 224 + sw * 0.3, 190, 10, '#6e4c2e');
  for (const dx of [-58, -26, 26, 60]) line(224 + sw * 0.3, 190, 224 + dx + sw, 172 + Math.abs(dx) * 0.4, 7, '#2ea44f');
  X.save(); X.globalCompositeOperation = 'lighter';
  poly([[140, 340], [460, 110], [720, 560], [280, 560]]);
  X.fillStyle = 'rgba(255,240,185,.13)'; X.fill(); X.restore();
  rr(632, 0, 16, 54, 3); fs('#6a4c36', 2.5);
  const fw = 124 * Math.cos(t * 2.2);
  line(640 - fw, 56, 640 + fw, 56, 8, '#8a6042');
  circ(640, 56, 12); fs('#e8c45a', 2.5);
  // Compact motel bed tucked cleanly under the window left-center (x = 148..498, well clear of right-wall door)
  rr(148, 420, 350, 88, 10); fs('#f7f2e8', 3);
  rr(148, 466, 350, 42, 6); fs('#e07c5a', 2.5);
  rr(148, 382, 84, 42, 10); fs('#ffffff', 2.5);
}

function a4_tally(rows, hiIdx = -1, slideU = 1, o = {}) {
  X.save();
  // Board panel cleanly centered vertically (y = 140..588) with subtle shadow
  X.fillStyle = 'rgba(0,0,0,.42)'; rr(198, 150, 900, 448, 12); X.fill();
  rr(188, 140, 900, 448, 12); fs('#172030', 4);
  rr(188, 140, 900, 74, 12); fs('#212e45', 3);
  bigText(638, 178, 'FEDERAL SENTENCES · W.D. NORTH CAROLINA', 28, '#f0cb58', 'center', 'Anton');

  rows.forEach(([name, term], i) => {
    const y = 252 + i * 66;
    const hi = i === hiIdx;
    const isNew = hi && slideU < 1;
    const dx = isNew ? lerp(110, 0, easeOutBack(clamp(slideU))) : 0;
    const alpha = isNew ? clamp(slideU * 2.2) : 1;
    X.save();
    X.globalAlpha = alpha;
    X.translate(dx, 0);
    rr(220, y - 24, 836, 52, 7);
    fs(hi ? '#324d73' : '#222d42', hi ? 3.2 : 2.2);
    if (hi) {
      rr(220, y - 24, 10, 52, 4); fs('#f2c14e', 0);
    }
    bigText(246, y + 2, name, 25, '#ffffff', 'left', 'Hand');
    bigText(1032, y + 2, term, 27, hi ? '#f2c14e' : '#cfd7e3', 'right', 'Anton');
    if (o.coopCheck && i === 3) lf_tick(780, y + 1, o.coopCheck, 0.85, '#56df86');
    X.restore();
  });
  X.restore();
}

// Unbranded luxury-goods boxes (gift boxes with ribbons; never a brand, watch or jewellery)
function a4_goodsBoxes(x, y, s = 1, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 4, 230, 0.3);
  for (const [bx, by, w, h, col] of [[-70, 0, 120, 90, '#2b2f3a'], [56, 0, 100, 70, '#e8e2d3'], [-8, -90, 96, 70, '#7a2230']]) {
    rr(bx - w / 2, by - h, w, h, 4); fs(col, 3); rr(bx - 6, by - h, 12, h, 1); fs('#d8b048', 1.5); line(bx - w / 2, by - h * 0.55, bx + w / 2, by - h * 0.55, 3, '#d8b048');
  }
  for (const k of [-1, 1]) { ell(-8 + k * 14, -166, 14, 8, k * 0.5); fs('#d8b048', 2); }
  glint(30, -150, 0.6, t);
  X.restore();
}
// A second seized luxury car (red convertible, no badge)
function a4_redCar(x, y, s = 1, t = 0) {
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 8, 320, 0.4);
  rr(-160, -76, 320, 62, 22); fs('#c8322a', 3.5);
  poly([[-30, -76], [-6, -112], [6, -112], [-10, -76]]); fs('#9fcbe6', 2.5);
  rr(-120, -84, 150, 10, 4); fs('#3a2a24', 2);
  rr(-150, -56, 30, 14, 5); fs('#ffe594', 2); rr(124, -56, 32, 14, 5); fs('#ffd0c8', 2);
  for (const wx of [-96, 94]) { circ(wx, -14, 28); fs('#1c2028', 3); circ(wx, -14, 14); fs('#c4cdd9', 2); }
  glint(-60, -70, 0.7, t);
  X.restore();
}

// =====================================================================================================================
// SHOTS 48–66 (89 UNIQUE shot:angle KEYS)
// =====================================================================================================================

// --- 48. fbi_ledger (6 cuts) ---
// 25 Nov continuity: the two agents of the evidence-board wide keep their marks in every fbi_ledger angle that sees the floor;
// on "detective badge" the right-hand agent holds up his badge (a prop in his hand, not a floating graphic)
function a4_ledgerAgents(c, badgeU) {
  shadowAt(310, 622, 110);
  lf_fbiAgent({ x: 310, y: 620, s: 0.92, face: 1, pose: 'point', t: c.t });
  shadowAt(980, 628, 110);
  lf_fbiAgent({ x: 980, y: 626, s: 0.9, face: -1, pose: badgeU > 0 ? 'point' : 'write', t: c.t + 1.4 });
  if (badgeU > 0) {
    const hx = 980 - 92 * 0.9, hy = 626 - 146 * 0.9, k = easeOutBack(clamp(badgeU));
    X.save(); X.translate(hx, hy - 22); X.scale(0.62 * k, 0.62 * k); X.rotate(-0.08);
    poly([[0, -56], [42, -36], [36, 32], [0, 58], [-36, 32], [-42, -36]]); fs('#e0b848', 3.2);
    bigText(0, -4, 'FBI', 26, '#3a2808', 'center', 'Anton');
    glint(22, -26, 0.9, c.t);
    X.restore();
    mitten(hx, hy, SKIN);
  }
}
function a4_yarnPulse(u) {   // a bright spark runs down every yarn into the TARGET tack (board coords)
  if (u <= 0 || u > 1.6) return;
  const tx = 640, ty = 292, k = ease(clamp(u)), fade = 1 - clamp((u - 1) / 0.6);
  X.save(); X.globalCompositeOperation = 'lighter';
  for (const [px, py] of [[306, 110], [526, 108], [752, 110], [972, 108]]) {
    line(px, py, tx, ty, 9, `rgba(255,110,90,${(0.35 * fade).toFixed(3)})`);
    glow(lerp(px, tx, k), lerp(py, ty, k), 26, 'rgba(255,200,170,A)', 0.9 * fade);
  }
  if (u > 0.9) glow(tx, ty, 70, 'rgba(255,90,70,A)', 0.8 * fade);
  X.restore();
}
def('fbi_ledger:board_wide', c => {
  lf_fbi(c.t);
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [0, 0, 0, 0], target: 0.9 });
  a4_ledgerAgents(c, 0);
  lf_dust(c.t, 12);
  lf_tag(640, 646, 'FBI CHARLOTTE · EVIDENCE BOARD', a4_u(c, 'fbi'), 28);
}, { push: [1.0, 1.06], cam: c => ({ x: lerp(26, -18, ease(c.u)), y: 0 }), whipIn: 1 });

def('fbi_ledger:fbi_ledger_cut1', c => {
  const pinAt = a4_wt(c, 'pin', 2.2);
  const pinU = a4_u(c, 'pin', 0.4, 2.2);
  lf_shake(c, pinAt, 10, 0.25);
  X.save();
  lf_glide(c, [580, 255, 1.28], [320, 195, 1.82], 1.1);
  lf_fbi(c.t);
  a4_corkBoard(c, { show: [Math.max(0.2, pinU), 1, 1, 1], yarns: [a4_u(c, 'truck', 0.55, 2.8), 0, 0, 0], target: 1 });
  // Reaching FBI hand pinning the deserted van card
  const handU = clamp((c.t - (pinAt - 0.5)) / 0.55);
  if (handU > 0 && pinU < 1.8) {
    const hx = lerp(80, 306, ease(handU));
    const hy = lerp(420, 116, ease(handU)) + Math.max(0, pinU - 0.8) * 140;
    lf_hand(hx, hy, -0.35, 0.72, '#222836', '#eef0f4', SKIN);
  }
  X.restore();
}, { push: [1.0, 1.04], focus: [360, 220] });

def('fbi_ledger:card_tape', c => {
  const drawBoard = () => {
    lf_fbi(c.t);
    a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [1, a4_u(c, 'tape', 0.45, 0.4), 0, 0], target: 1 });
  };
  X.save();
  lf_glide(c, [470, 185, 1.85], [532, 182, 2.1], 1.0);
  drawBoard();
  X.restore();
  // Optical magnifying glass gliding over the grainy CCTV polaroid
  const mx = lerp(820, 625, ease(c.u)), my = 335;
  lf_lensed(mx, my, 128, 1.38, () => {
    X.save();
    lf_glide(c, [470, 185, 1.85], [532, 182, 2.1], 1.0);
    drawBoard();
    X.restore();
  });
  lf_mag(mx, my, 128, 0.72);
}, { push: [1.0, 1.04], focus: [580, 310] });

def('fbi_ledger:card_sar', c => {
  // Glide right across corkboard from Mount Holly SAR alert straight to $635K Mansion as red yarn draws live!
  const mansionU = a4_u(c, 'mansion', 0.45, 1.9);
  X.save();
  lf_glide(c, [752, 188, 1.95], [968, 188, 1.92], 1.0);
  lf_fbi(c.t);
  a4_corkBoard(c, {
    show: [1, 1, 1, 1],
    yarns: [1, 1, a4_u(c, 'alert', 0.55, 0.6), mansionU],
    target: 1
  });
  X.restore();
}, { push: [1.0, 1.04] });

def('fbi_ledger:fbi_ledger_cut2', c => {
  // same board, same two agents as the wide; the yarn is already complete (drawn card by card in card_tape / card_sar)
  lf_fbi(c.t);
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [1, 1, 1, 1], target: 1 });
  a4_ledgerAgents(c, a4_u(c, 'detective', 0.4, 1.8));
  lf_dust(c.t, 12);
}, { push: [1.02, 1.07], focus: [640, 260] });

def('fbi_ledger:yarn_cu', c => {
  // push in on the TARGET card; the finished yarn is there from the first frame, and on "dots" a spark runs down every strand into it
  const hitAt = a4_wt(c, 'dots', 0.8);
  lf_shake(c, hitAt, 12, 0.28);
  X.save();
  lf_glide(c, [640, 286, 2.35], [640, 312, 2.75], 1.15);   // tight on TARGET: the two agents (310 / 980) stay just outside frame
  lf_fbi(c.t);
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [1, 1, 1, 1], target: 1 });
  a4_yarnPulse((c.t - (hitAt - 0.55)) / 0.55);
  a4_ledgerAgents(c, a4_u(c, 'detective', 0.4, 0));
  X.restore();
  lf_tag(640, 40, 'THE DOTS CONNECT THEMSELVES', clamp(c.tc / 0.15), 32, '#c83b32');
}, { push: [1.0, 1.06], focus: [640, 340] });

// --- 49. warrant_signed (4 cuts) ---
def('warrant_signed:desk_warrant', c => {
  lf_dayDesk(c.t);
  const slide = ease(clamp(c.tc / 0.65));
  const sarU = clamp(a4_u(c, 'bank', 0.45, 1.2));
  X.save();
  lf_glide(c, [580, 380, 1.08], [640, 380, 1.14], 1.0);
  a4_warrantDoc(lerp(-220, 570, slide), 385, 0.98, -0.025 + (1 - slide) * 0.08, {
    title: 'FEDERAL WIRETAP APPLICATION',
    sig: 0
  });
  // Red-tabbed SAR slip slides cleanly onscreen only after "bank" (never peeking off right edge)
  if (sarU > 0.01) {
    X.save(); X.translate(lerp(1480, 975, ease(sarU)), 435); X.rotate(0.09); X.scale(0.88, 0.88);
    rr(-110, -76, 220, 152, 6); fs('#fbf7ec', 2.5);
    rr(-110, -76, 220, 32, 6); fs('#c83b32', 2.5);
    bigText(0, -60, 'EXHIBIT A · SAR', 16, '#fff', 'center', 'Anton');
    bigText(0, -8, '$9,500 CASH', 26, '#c83b32', 'center', 'Anton');
    bigText(0, 34, 'LOOMIS VAULT BANDS', 15, INK, 'center', 'Hand');
    X.restore();
  }
  X.restore();
}, { push: [1.0, 1.04] });

def('warrant_signed:warrant_signed_cut3', c => {
  lf_desk(c.t);
  X.save();
  lf_glide(c, [460, 385, 1.16], [820, 385, 1.22], 1.0);
  // Left physical exhibit: SAR slip + banded bills
  X.save(); X.translate(390, 390); X.rotate(-0.05);
  rr(-155, -110, 310, 220, 8); fs('#fbf7ec', 3);
  rr(-155, -110, 310, 42, 8); fs('#c83b32', 3);
  bigText(0, -88, 'MOUNT HOLLY SAR', 22, '#fff', 'center', 'Anton');
  lf_billStack(0, 16, 1.25, '#e8c448', 0.15);
  bigText(0, 74, '$9,500 STRUCTURING', 20, '#c83b32', 'center', 'Anton');
  X.restore();
  // Right physical exhibit: Cramer Mountain mansion deed + house cutout
  X.save(); X.translate(870, 390); X.rotate(0.04);
  rr(-165, -115, 330, 230, 8); fs('#f5efe0', 3);
  rr(-165, -115, 330, 42, 8); fs('#2c7a44', 3);
  bigText(0, -94, 'CRAMER MOUNTAIN DEED', 20, '#fff', 'center', 'Anton');
  lf_house(0, 36, 1.55, '#a84e42', '#303848');
  bigText(0, 86, '$635,000 MANSION', 20, '#2c7a44', 'center', 'Anton');
  X.restore();
  // Red yarn connecting the two exhibits straight across the blotter
  lf_pinYarn(490, 300, 760, 300, a4_u(c, 'court', 0.45, 1.6), '#d83a32');
  X.restore();
}, { push: [1.0, 1.04] });

def('warrant_signed:warrant_signed_cut1', c => {
  lf_desk(c.t);
  const spread = ease(clamp(a4_u(c, 'spreading', 1.2, 1.4)));
  // Central cash pile + fanning $20 bills radiating outward across the blotter
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.25;
    const dist = lerp(35, 300 + (i % 3) * 65, spread);
    const bx = 640 + Math.cos(a) * dist * 1.45;
    const by = 400 + Math.sin(a) * dist * 0.78;
    if (spread > 0.05) {
      X.save(); X.setLineDash([8, 8]); line(640, 400, bx, by, 2.5, 'rgba(242,193,78,.45)'); X.restore();
    }
    a4_strayBill(bx, by, 1.05, a + Math.sin(c.t * 3 + i) * 0.15, 0.95);
  }
  lf_cashPile(640, 430, 12, 1.05, 0.28);
}, { push: [1.02, 1.09], focus: [640, 400] });

def('warrant_signed:stamp_ok', c => {
  const stampAt = a4_wt(c, 'signs', 0.36);
  const su = (c.t - stampAt) / 0.32;
  lf_shake(c, stampAt + 0.12, 16, 0.32);
  lf_dayDesk(c.t);
  a4_warrantDoc(640, 388, 1.08, -0.02, {
    title: 'FEDERAL WIRETAP WARRANT',
    sig: clamp((c.t - c.start) / 0.65)
  });
  // Green APPROVED stamp lands cleanly in the open lower-right signature area (x+125, y+95) so body text stays 100% readable
  const sx = 640 + 125, sy = 388 + 95;
  if (su > 0.25) stamp(sx, sy, 'APPROVED', (su - 0.25) * 1.5, '#2c7a44', -0.11, 52);
  // Reaching judge hand holding rubber stamp handle, slamming down and lifting away
  const drop = clamp((c.t - (stampAt - 0.32)) / 0.38);
  const lift = clamp((c.t - (stampAt + 0.42)) / 0.45);
  const hy = lift > 0 ? lerp(sy - 10, -240, ease(lift)) : lerp(-220, sy - 10, ease(drop));
  if (hy > -210) {
    X.save(); X.translate(sx, hy);
    rr(-72, -16, 144, 34, 6); fs('#3e2a1d', 3);
    rr(-20, -96, 40, 84, 12); fs('#5c3c28', 3);
    X.restore();
    lf_hand(sx + 25, hy - 96, Math.PI, 0.92, '#1a1c24', '#ffffff', '#e5b894');
  }
}, { push: [1.0, 1.07], focus: [640, 405] });

// --- 50. wiretap_on (5 cuts) ---
def('wiretap_on:cal_feb', c => {
  if (c.tc < 2.1) {
    lf_blackCard(c, 'February 11, 1998.', 'The wiretap goes live.', 0.35);
    return;
  }
  const snapAt = c.start + 2.1;
  lf_shake(c, snapAt, 12, 0.24);
  lf_desk(c.t);
  // Crisp full-size calendar immediately after 2.1s
  lf_cal(640, 385, 'FEB 1998', '11', 1.62);
  // Subtle coiled wiretap cable running off right edge of desk
  X.strokeStyle = '#1c202a'; X.lineWidth = 7;
  X.beginPath(); X.moveTo(860, 480); X.bezierCurveTo(960, 440, 1040, 560, 1280, 500); X.stroke();
}, { push: [1.0, 1.06], whipIn: -1 });

def('wiretap_on:wiretap_on_cut1', c => {
  // closer on the same listening room: the agent from the wide, behind the desk, sets down his coffee,
  // points at the reels on "telephone" (REC lamp on), then slips the headphones on
  const t = c.t, recU = a4_u(c, 'telephone', 0.3, 0.3), lift = clamp(a4_u(c, 'slip', 0.6, 2.3)), settle = clamp(a4_u(c, 'slip', 0.5, 2.3) - 1.4);
  const reel = t * 0.35 + Math.max(0, recU * 0.3) * 0.8;   // reels speed up once recording starts
  X.save(); lf_cam(700, 500, 1.55);
  a4_listenRoom(t, 1);
  const ax = 900, ay = 705, k = ease(lift);
  const pose = lift > 0 ? { pose: 'handsUp', up: lift < 1 ? k : 1 - ease(settle), face: -1 } : recU > 0 ? { pose: 'point', face: -1 } : { face: -1 };
  shadowAt(ax, 707, 96);
  lf_fbiAgent(Object.assign({ x: ax, y: ay, s: 1.0, eyes: 'dot', t }, pose));
  a4_listenDesk(t, 1, { reel, rec: recU, phones: false, mug: true });
  // headphones: on the desk, lifted to his ears, then on his head
  if (lift <= 0) a4_headphones(770, 612);
  else {   // slid across the desk into his hands, then the cups ride up with his hands (same easing as handsUp), then sit on his ears
    const kb = easeOutBack(clamp(k)), hx = lerp(34, 78, kb), hy = ay + lerp(-76, -182, kb), sl = ease(clamp(k / 0.3)), on = ease(settle);
    const lx = lerp(lerp(736, ax - hx, sl), ax - 62, on), rx = lerp(lerp(804, ax + hx, sl), ax + 62, on), y = lerp(lerp(612, hy, sl), ay - 200, on);
    a4_headphones((lx + rx) / 2, y, (rx - lx) / 2);
  }
  shade(0.08, '4,6,14');
  glow(372, 516, 60, 'rgba(255,230,160,A)', 0.7);
  X.restore();
}, { push: [1.0, 1.05], hand: 1.4, focus: [760, 420] });

def('wiretap_on:pad_cu', c => {
  lf_desk(c.t);
  // Yellow legal pad + headphones + coffee mug + reaching hand writing live
  X.save(); X.translate(610, 395); X.rotate(-0.04);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-220, -205, 456, 424, 6); X.fill();
  rr(-228, -214, 456, 424, 6); fs('#f4e28c', 3.5);
  rr(-228, -214, 456, 48, 6); fs('#b8362c', 3);
  bigText(0, -190, 'FBI SURVEILLANCE LOG · FEB 11', 20, '#fff', 'center', 'Anton');
  for (let i = 0; i < 9; i++) line(-204, -132 + i * 36, 204, -132 + i * 36, 1.5, 'rgba(60,110,180,.35)');
  line(-156, -166, -156, 204, 1.8, 'rgba(200,50,50,.45)');
  const line1 = 'CHAMBERS LINE — LIVE';
  const line2 = 'TRACE MISSING CASH...';
  const n1 = Math.floor(line1.length * clamp(c.tc / 1.1));
  const n2 = Math.floor(line2.length * clamp(a4_u(c, 'trace', 0.9, 1.5)));
  bigText(-140, -110, line1.slice(0, n1), 24, '#222', 'left', 'Hand');
  bigText(-140, -38, line2.slice(0, n2), 24, '#222', 'left', 'Hand');
  X.restore();
  // Coffee mug upper-right (clear of writing sleeve entering from right/lower-right)
  mug(1055, 248, 1.15, 'FBI');
  // Reaching agent hand entering cleanly from the right onto lined body (y ~ 360), never crossing top title
  const px = lerp(520, 770, clamp(c.tc / 1.9));
  const py = 360 + Math.sin(c.t * 16) * 4;
  X.save(); X.translate(px, py); X.rotate(0.32);
  poly([[0, 0], [22, -8], [22, 8]]); fs('#f0d8a2', 2);
  rr(22, -8, 175, 16, 2); fs('#f2c14e', 2.5);
  rr(197, -8, 22, 16, 3); fs('#e68585', 2);
  X.restore();
  lf_hand(px + 108, py + 44, -1.18, 0.85, '#222836', '#eef0f4', SKIN);
}, { push: [1.0, 1.06], focus: [620, 380] });

def('wiretap_on:wiretap_on_cut2', c => {
  // tight on the same desk: reels turning, the agent in his headphones writes the log (the pad from pad_cu)
  const t = c.t;
  X.save(); lf_cam(700, 520, 2.0);
  a4_listenRoom(t, 1);
  shadowAt(900, 707, 96);
  lf_fbiAgent({ x: 900, y: 705, s: 1.0, face: -1, pose: 'write', eyes: 'down', t });
  a4_listenDesk(t, 1, { reel: t * 1.15, rec: 1, phones: false, mug: true });
  a4_headphones(900, 505, 62);
  shade(0.08, '4,6,14');
  X.restore();
}, { push: [1.0, 1.06], hand: 1.5, focus: [640, 400] });

def('wiretap_on:reels_cu', c => {
  X.fillStyle = '#111622'; X.fillRect(-200, -200, W + 400, H + 400);
  glow(640, 380, 420, 'rgba(90,170,255,A)', 0.14);
  lf_reels(640, 400, c.t * 1.65, 1.42);
  // Subtle translucent expected icons floating left/right of the reels
  const cu = clamp(a4_u(c, 'cars', 0.4, 0.08));
  const bu = clamp(a4_u(c, 'bank', 0.4, 0.55));
  if (cu > 0) {
    X.save(); X.globalAlpha = 0.72 * ease(cu);
    lf_bmw(220, 440 + Math.sin(c.t * 2.4) * 8, 0.62, c.t);
    X.restore();
  }
  if (bu > 0) {
    X.save(); X.globalAlpha = 0.72 * ease(bu); X.translate(1060, 445 + Math.cos(c.t * 2.4) * 8);
    rr(-76, -86, 152, 86, 4); fs('#d8d2c0', 2.5);
    poly([[-86, -86], [0, -130], [86, -86]]); fs('#c4bba4', 2.5);
    bigText(0, -40, 'BANK', 26, '#24344d', 'center', 'Anton');
    X.restore();
  }
}, { push: [1.0, 1.08], focus: [640, 390] });

// --- 51. dark_turn (6 cuts — PITCH-DARK TONE SHIFT!) ---
def('dark_turn:wire_cu', c => {
  X.fillStyle = '#070a10'; X.fillRect(-200, -200, W + 400, H + 400);
  // Cold blue-red glow from reels behind
  glow(920, 350, 340, 'rgba(220,40,35,A)', 0.18);
  lf_reels(950, 370, c.t * 0.9, 0.96);
  // Tight expressive bust of unnamed FBI agent freezing as the room goes cold
  const cold = ease(clamp(a4_u(c, 'cold', 0.35, 1.7)));
  lf_bust(470, 385, 2.05, LF_CAST.fbi, {
    face: 1,
    eyes: cold > 0.35 ? 'wide' : 'dot',
    mouth: cold > 0.45 ? 'o' : '',
    sweat: cold > 0.5,
    t: c.t,
    arms: sh => {
      // Both hands rising up to press against headphones when the room goes cold
      const lift = lerp(42, -58, cold);
      line(-48, sh, -64, lift, 7, INK); circ(-64, lift, 11); fs(SKIN, 2.5);
      line(48, sh, 64, lift, 7, INK); circ(64, lift, 11); fs(SKIN, 2.5);
    }
  });
  // Headphones on agent bust
  X.save(); X.translate(470, 385); X.scale(2.05, 2.05);
  X.beginPath(); X.arc(0, -4, 62, Math.PI * 1.05, Math.PI * 1.95); X.lineWidth = 7; X.strokeStyle = '#20242e'; X.stroke();
  rr(-66, -14, 16, 34, 5); fs('#2d3342', 2); rr(50, -14, 16, 34, 5); fs('#2d3342', 2);
  X.restore();
  lf_tag(640, 648, 'THE LISTENING ROOM GOES COLD', a4_u(c, 'cold', 0.35, 1.7), 30, '#8a2222');
}, { push: [1.0, 1.07], hand: 2.4, focus: [470, 360] });

def('dark_turn:dark_turn_cut2', c => {
  X.fillStyle = '#06080d'; X.fillRect(-200, -200, W + 400, H + 400);
  // Subtle dark reel silhouettes left & right framing a stark pulsing crimson wiretap waveform
  X.save(); X.globalAlpha = 0.25; lf_reels(640, 360, c.t * 1.1, 1.85); X.restore();
  glow(640, 360, 440, 'rgba(235,45,38,A)', 0.22);
  a4_waveform(640, 360, 1080, 230, c.t, 1.25, '#ef3c32');
  bigText(640, 130, 'TITLE III WIRETAP · LIVE INTERCEPT', 22, 'rgba(255,110,100,.8)', 'center', 'Anton');
  circ(170, 130, 8); fs(Math.sin(c.t * 7) > 0 ? '#ff382e' : '#4a1212', 0);
  bigText(215, 131, 'REC', 20, '#ff5046', 'left', 'Anton');
}, { push: [1.0, 1.06], hand: 2.6 });

def('dark_turn:chambers_dark', c => {
  X.fillStyle = '#05070c'; X.fillRect(-200, -200, W + 400, H + 400);
  // Harsh noir overhead spotlight cone onto cold bust of Steve Chambers in shadow
  X.save();
  const g = X.createRadialGradient(640, 260, 30, 640, 360, 410);
  g.addColorStop(0, 'rgba(255,215,160,.26)');
  g.addColorStop(0.55, 'rgba(90,110,150,.08)');
  g.addColorStop(1, 'rgba(5,7,12,0)');
  X.fillStyle = g; X.fillRect(0, 0, W, H);
  X.restore();
  lf_bust(640, 385, 2.25, LF_CAST.steveRich, {
    face: -1,
    eyes: 'down',
    mouth: 'frown',
    light: Math.PI * 0.85,
    t: c.t,
    arms: sh => {
      // Holding cordless phone pressed tightly to ear
      line(-44, sh, -56, -24, 8, INK);
      rr(-74, -64, 24, 58, 7); fs('#1d2028', 2.5);
      line(-62, -64, -66, -104, 3, '#444');
      circ(-56, -24, 12); fs(LF_CAST.steveRich.skin, 2.5);
    }
  });
  // Half-face dramatic shadow overlay
  X.fillStyle = 'rgba(4,6,12,.38)'; X.fillRect(650, -100, 700, 900);
  a4_waveform(640, 650, 760, 64, c.t, 0.75, 'rgba(235,60,50,.8)');
}, { push: [1.0, 1.07], hand: 2.8, cam: c => ({ rot: -0.022 }), focus: [640, 340] });

def('dark_turn:mexico_phone', c => {
  lf_mexico(c.t);
  shade(0.42, '6,10,20');
  // the room's wall payphone, same spot as every Mexico angle (a4_MX_PHONE)
  lf_payphone(a4_MX_PHONE[0], a4_MX_PHONE[1], a4_MX_PHONE[2], 0.35, c.t);
  shadowAt(425, 618, 120);
  lf_ghantt(a4_ghMX({ x: 425, y: 616, s: 1.06, face: 1, pose: 'phone', eyes: 'worry', mouth: 'frown', sweat: 1, t: c.t }));
  // Thin stray bill in Ghantt's free left hand
  a4_strayBill(350, 515, 0.72, -0.3, 0.9);
}, { push: [1.0, 1.06], hand: 2.0, focus: [600, 420] });

def('dark_turn:dark_turn_cut1', c => {
  X.fillStyle = '#06080f'; X.fillRect(-200, -200, W + 400, H + 400);
  // Stark red audio pulse across the top + physical Ghantt polaroid on dark wood below
  a4_waveform(640, 175, 960, 130, c.t, 1.1, '#ef3c32');
  X.save(); X.translate(640, 450); X.rotate(-0.03);
  rr(-190, -145, 380, 290, 6); fs('#ebe5d6', 3);
  rr(-168, -125, 336, 178, 3); fs('#1f2838', 2.5);
  X.save(); rr(-168, -125, 336, 178, 3); X.clip();
  lf_bust(0, 16, 1.12, LF_CAST.ghantt, { face: 1, eyes: 'worry', mouth: 'frown', t: c.t });
  X.restore();
  bigText(0, 82, 'PARTNER', 34, '#3a4250', 'center', 'Anton');
  // Red grease-pencil slash through PARTNER on "no longer" / "partner"
  const su = clamp(a4_u(c, 'partner', 0.35, 3.0));
  if (su > 0) line(-98, 82, lerp(-98, 98, ease(su)), 82, 7, '#d82820');
  const lu = clamp(a4_u(c, 'loose', 0.35, 3.9));
  if (lu > 0) bigText(0, 122, 'LOOSE END', 34, '#d82820', 'center', 'Anton');
  X.restore();
}, { push: [1.0, 1.07], hand: 2.8, focus: [640, 430] });

def('dark_turn:reels_cu', c => {
  X.fillStyle = '#05070c'; X.fillRect(-200, -200, W + 400, H + 400);
  glow(640, 360, 460, 'rgba(220,38,32,A)', 0.2 + 0.1 * Math.sin(c.t * 8));
  lf_reels(640, 355, c.t * 1.5, 1.72);
  a4_waveform(640, 625, 920, 72, c.t, 1.15, '#ff3a2e');
}, { push: [1.02, 1.1], hand: 3.0, focus: [640, 360] });

// --- 52. cold_math (5 cuts — SERIOUS; pad_dark appears on cut 0 & cut 4) ---
def('cold_math:pad_dark', c => {
  const cut = a4_cutIdx(c);
  X.fillStyle = '#090c12'; X.fillRect(-200, -200, W + 400, H + 400);
  glow(640, 340, 480, 'rgba(255,215,150,A)', 0.16);
  if (cut >= 4) {
    // Second visit ("one way out"): tight push as thick red pencil strikes clean through GHANTT
    const slashAt = a4_wt(c, 'way', 0.22);
    const su = clamp((c.t - slashAt) / 0.38);
    lf_shake(c, slashAt + 0.08, 12, 0.25);
    X.save(); lf_cam(640, 370, 1.35 + 0.08 * c.u);
    rr(310, 180, 660, 370, 8); fs('#e6d99a', 3.5);
    for (let i = 0; i < 6; i++) line(340, 240 + i * 52, 940, 240 + i * 52, 1.5, 'rgba(60,90,140,.3)');
    bigText(640, 290, 'DAVID GHANTT', 58, '#1c1e26', 'center', 'Anton');
    if (su > 0) line(410, 292, lerp(410, 870, ease(su)), 286, 11, '#c8241e');
    bigText(640, 415, 'ONE WAY OUT', 48, '#b8201a', 'center', 'Anton');
    X.restore();
    return;
  }
  // First visit ("From Chambers' point of view..."): dim yellow pad weighing SPLIT $14M vs SILENCE
  X.save(); X.translate(640, 385); X.rotate(-0.025);
  rr(-310, -210, 620, 420, 8); fs('#dfd294', 3.5);
  rr(-310, -210, 620, 50, 8); fs('#2c3240', 3);
  bigText(0, -185, 'COLD ARITHMETIC', 24, '#f0e6cc', 'center', 'Anton');
  for (let i = 0; i < 7; i++) line(-284, -120 + i * 48, 284, -120 + i * 48, 1.5, 'rgba(60,90,140,.3)');
  bigText(-140, -50, 'SPLIT', 30, '#3a4250', 'center', 'Anton');
  bigText(-140, 2, '$14,000,000', 38, '#2c6a3e', 'center', 'Anton');
  lf_cross(-140, -18, a4_u(c, 'problem', 0.45, 1.5), 3.6, '#c8241e');
  line(0, -140, 0, 175, 2.5, 'rgba(40,40,50,.45)');
  bigText(148, -14, 'SILENCE', 48, '#a81e1a', 'center', 'Anton');
  const cu = clamp(a4_u(c, 'problem', 0.55, 1.7));
  if (cu > 0) {
    X.strokeStyle = '#c8241e'; X.lineWidth = 6;
    X.beginPath(); X.ellipse(148, -14, 116, 48, -0.05, 0, Math.PI * 2 * ease(cu)); X.stroke();
  }
  X.restore();
}, { push: [1.0, 1.06], hand: 2.2 });

def('cold_math:cold_math_cut2', c => {
  X.fillStyle = '#080b12'; X.fillRect(-200, -200, W + 400, H + 400);
  // Ghostly open van silhouette looming behind Ghantt on "loaded the van"
  X.save(); X.globalAlpha = 0.24 * ease(clamp(a4_u(c, 'loaded', 0.45, 1.4)));
  lf_vanOpen(920, 560, 0.95, { open: true, cash: 0.9 });
  X.restore();
  glow(480, 340, 360, 'rgba(170,200,240,A)', 0.14);
  const sway = Math.sin(c.tc * 2.2) * 7, glance = c.tc % 2.6 > 1.5;   // nervous sway; he glances off at the van and back
  lf_bust(480 + sway, 390, 2.1, LF_CAST.ghantt, { face: glance ? 0.6 : 1, eyes: 'worry', mouth: 'frown', sweat: 1, light: -Math.PI / 2, t: c.t });
  const dk = (c.tc * 0.8) % 1, dy = lerp(318, 392, ease(dk));   // a sweat drop slides down his temple, again and again
  X.save(); X.globalAlpha = 1 - clamp((dk - 0.75) / 0.25); X.beginPath(); X.moveTo(566 + sway, dy - 16); X.quadraticCurveTo(579 + sway, dy, 566 + sway, dy + 8); X.quadraticCurveTo(553 + sway, dy, 566 + sway, dy - 16); fs('#9fd0f0', 2.5); X.restore();
}, { push: [1.0, 1.07], hand: 2.4, focus: [480, 360] });

def('cold_math:board_dark', c => {
  const crackAt = a4_wt(c, 'cracks', 2.8);
  const cr = clamp((c.t - crackAt) / 0.45);
  lf_shake(c, crackAt, 14, 0.3);
  lf_fbi(c.t);
  shade(0.55, '6,8,15');
  // 8 shadowed conspirator nodes radiating from Ghantt in the center
  const cx = 640, cy = 265;
  const ring = [[-280, -90], [-140, -120], [140, -120], [280, -90], [-250, 95], [-100, 115], [110, 115], [260, 95]];
  ring.forEach(([dx, dy], i) => {
    const tilt = cr > 0 ? Math.sin(i * 2.1) * 0.22 * ease(cr) : 0;
    const drop = cr > 0 ? ease(cr) * 18 : 0;
    lf_pinYarn(cx, cy, cx + dx, cy + dy + drop, 1, cr > 0 ? '#ff3a2e' : '#a83028');
    X.save(); X.translate(cx + dx, cy + dy + drop); X.rotate(tilt);
    circ(0, 0, 26); fs('#1f2636', 2.5);
    circ(0, -5, 10); fs('#4a5468', 0);
    ell(0, 14, 15, 10); fs('#4a5468', 0);
    X.restore();
  });
  // a flashlight beam sweeps across the board, node to node
  const sw = Math.sin(c.tc * 1.3), bx = cx + sw * 300;
  X.save(); X.globalCompositeOperation = 'lighter'; glow(bx, cy, 170, 'rgba(255,240,200,A)', 0.20); X.restore();
  if (cr <= 0) ring.forEach(([dx, dy], i) => { const q = (c.tc * 1.1 + i / 8) % 1; circ(cx + dx * q, cy + dy * q, 5); fs('#ff6a5a', 0); });   // pulses run out along the yarn
  // Center Ghantt node
  circ(cx, cy, 42); fs('#b82824', 3.5);
  bigText(cx, cy + 2, 'GHANTT', 18, '#fff', 'center', 'Anton');
  // Crack lines radiating across the board on "cracks"
  if (cr > 0) {
    X.strokeStyle = '#ff5046'; X.lineWidth = 4;
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3 + 0.3;
      line(cx, cy, cx + Math.cos(a) * 260 * ease(cr), cy + Math.sin(a) * 140 * ease(cr), 3.5, '#ff5046');
    }
  }
  lf_tag(640, 626, 'IF GHANTT CRACKS · EVERYTHING COLLAPSES', a4_u(c, 'cracks', 0.35, 2.7), 28, '#8a2222');
}, { push: [1.0, 1.06], hand: 2.3, focus: [640, 270] });

def('cold_math:cold_math_cut1', c => {
  const vanU = clamp(a4_u(c, 'vanish', 0.9, 1.5));
  lf_mansion(c.t, { night: true });
  // Mansion windows darken into cold shadow as "vanish" hits
  if (vanU > 0) {
    X.fillStyle = `rgba(6,9,16,${0.62 * ease(vanU)})`;
    X.fillRect(-200, -200, W + 400, H + 400);
  } else {
    shade(0.32, '6,8,16');
  }
}, { push: [1.06, 1.0], hand: 2.2 });

// --- 53. mckinney_hired (4 cuts — PITCH-DARK SERIOUS) ---
def('mckinney_hired:board_edge', c => {
  const pinAt = a4_wt(c, 'recruits', 3.0);
  const pu = clamp((c.t - (pinAt - 0.35)) / 0.4);
  lf_shake(c, pinAt, 14, 0.28);
  lf_fbi(c.t);
  shade(0.48, '5,7,14');
  // Dark new silhouette card pinned on the edge of the corkboard
  const cardU = Math.max(0.55, clamp(a4_u(c, 'chambers', 0.4, 2.4)));   // readable from the first frame, then pops full size
  X.save(); X.globalCompositeOperation = 'lighter'; glow(lerp(300, 640, ease(clamp(c.tc / 1.4))), 250, 230, 'rgba(255,240,200,A)', 0.18); X.restore();   // flashlight finds the card
  X.save(); X.translate(640, 250); X.scale(easeOutBack(cardU), easeOutBack(cardU)); X.rotate(-0.03 + 0.06 * Math.sin(c.tc * 3.1) * Math.exp(-c.tc * 0.35));
  rr(-145, -110, 290, 220, 6); fs('#181c26', 3.5);
  rr(-145, -110, 290, 40, 6); fs('#8a1c1c', 3);
  bigText(0, -90, 'NEW NAME ON WIRE', 20, '#fff', 'center', 'Anton');
  circ(0, 6, 36); fs('#0b0d14', 2);
  ell(0, 68, 56, 34); fs('#0b0d14', 0);
  bigText(0, 90, 'MCKINNEY', 24, '#f0d8d8', 'center', 'Anton');
  X.restore();
  // Red yarn arrow pulling straight downward toward Mexico
  lf_pinYarn(640, 378, 640, 565, clamp(a4_u(c, 'recruits', 0.55, 3.0)), '#e02c24');   // pin below the card, clear of the name
  if (pu > 0 && pu < 1.2) lf_hand(lerp(940, 648, ease(clamp(pu))), lerp(520, 152, ease(clamp(pu))), 0.65, 0.78, '#222836', '#eef0f4', SKIN);
}, { push: [1.0, 1.07], hand: 2.6, focus: [640, 270] });

def('mckinney_hired:card_mck', c => {
  X.fillStyle = '#05070c'; X.fillRect(-200, -200, W + 400, H + 400);
  // Pulsing crimson wiretap waveform behind McKinney's ominous silhouette
  a4_waveform(640, 390, 1120, 160, c.t, 1.05, 'rgba(210,36,30,.75)');
  // Cold dramatic rim spotlight
  glow(640, 290, 340, 'rgba(220,55,48,A)', 0.22);
  // Ominous silhouetted bust of Michael McKinney stepping out of shadow
  const step = ease(clamp(c.tc / 0.85));
  lf_bust(640, lerp(445, 388, step), lerp(1.9, 2.25, step), LF_CAST.mckinney, {
    face: 1,
    eyes: 'down',
    mouth: 'frown',
    light: Math.PI * 1.2,
    rim: 'rgba(255,95,80,.85)',
    t: c.t
  });
  shade(0.24, '4,4,8');
  bigText(640, 632, 'MICHAEL MCKINNEY', 46, '#f4eae6', 'center', 'Anton');
}, { push: [1.0, 1.08], hand: 3.1, cam: c => ({ rot: 0.02 }), focus: [640, 350] });

def('mckinney_hired:mckinney_hired_cut1', c => {
  lf_blackCard(c, 'The jokes stop here.', '', 0.35);
}, { push: [1.0, 1.0], hand: 0 });

def('mckinney_hired:map_line', c => {
  lf_map(c.t, { route: ease(clamp(c.tc / 0.85)) });
  shade(0.32, '14,4,6');
  // Pulsing crimson target reticle locking onto Playa del Carmen
  const mx = 642, my = 575;
  const r = 28 + Math.sin(c.t * 10) * 6;
  circ(mx, my, r); X.lineWidth = 4; X.strokeStyle = '#ff382e'; X.stroke();
  line(mx - r - 12, my, mx + r + 12, my, 2.5, '#ff382e');
  line(mx, my - r - 12, mx, my + r + 12, 2.5, '#ff382e');
  lf_tag(640, 96, 'MURDER-FOR-HIRE PLOT', a4_u(c, 'murder', 0.25, 0.08), 36, '#8a1e1e');
}, { push: [1.0, 1.09], hand: 3.0, focus: [720, 430] });

// --- 54. fbi_clock (5 cuts — URGENT) ---
// 25 Nov continuity: ONE office layout for every fbi_clock angle (world coords = the wide's framing):
// raised evidence board with its 5 cards + red yarn, wall clock on the LEFT wall, wall phone on the RIGHT wall,
// agent A (330) by the board, agent C (carrying a file, walks 880 -> 660 in the wide), agent B (1080) on the wall phone.
const a4_OFF_CLOCK = [100, 178, 50], a4_OFF_PHONE = [1190, 330, 0.6];
function a4_wallPhone(x, y, s, offHook, t, press = -1) {
  if (!offHook) { lf_payphone(x, y, s, 0, t); return; }
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-58, -96, 116, 192, 10); fs('#364050', 3.5);
  rr(-42, -78, 84, 54, 5); fs('#202632', 2.5);
  for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) { rr(-28 + col * 22, -68 + r * 15, 14, 10, 2); fs(r * 3 + col === press ? '#fff3a0' : '#cfd6e0', 1.2); }
  if (press >= 0) glow(-21 + (press % 3) * 22, -63 + Math.floor(press / 3) * 15, 22, 'rgba(255,240,150,A)', 0.7);
  rr(-36, 10, 72, 62, 5); fs('#1d222c', 2);
  rr(-74, -30, 16, 26, 3); fs('#202632', 2);   // empty cradle hook: the handset is in agent B's hand
  X.restore();
}
function a4_cord(x0, y0, x1, y1, sag = 60) {   // coiled black handset cord
  X.save(); X.strokeStyle = '#14171f'; X.lineWidth = 3.5; X.lineCap = 'round'; X.lineJoin = 'round'; X.beginPath();
  const n = 70;
  for (let i = 0; i <= n; i++) {
    const u = i / n, e = Math.sin(Math.PI * u);
    const bx = lerp(x0, x1, u) + Math.cos(u * Math.PI * 18) * 3 * e, by = lerp(y0, y1, u) + e * sag + Math.sin(u * Math.PI * 18) * 5 * e;
    i ? X.lineTo(bx, by) : X.moveTo(bx, by);
  }
  X.stroke(); X.restore();
}
function a4_clockOffice(c, o = {}) {
  const t = c.t;
  room(500, '#1e2636', '#333946');
  rr(180, 32, 920, 380, 8); fs('#946e48', 4);
  rr(194, 46, 892, 352, 4); fs('#a67e56', 0);
  glow(640, 142, 320, 'rgba(255,225,160,A)', 0.16);
  if (typeof lf_fbiOfficeLife === 'function') lf_fbiOfficeLife(t);   // 25 Nov: same bullpen doorway as lf_fbi (angles/life/fbi_office.js)
  X.save(); X.translate(0, -38);
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [1, 1, 1, 1], target: 1 });
  X.restore();
  // wall clock (left wall), red second hand sweeping
  const [kx, ky, kr] = a4_OFF_CLOCK;
  circ(kx, ky, kr + 7); fs('#2d3340', 3);
  clock(kx, ky, kr, 11, (t * 24) % 60);
  const sa = t * 4.5 - Math.PI / 2;
  line(kx, ky, kx + Math.cos(sa) * kr * 0.86, ky + Math.sin(sa) * kr * 0.86, 2.5, '#e0342c');
  circ(kx, ky, 4); fs('#e0342c', 1);
  // wall phone (right wall); agent B holds its handset, the coiled cord runs to his ear
  const [px, py, ps] = a4_OFF_PHONE;
  a4_wallPhone(px, py, ps, true, t, o.press ?? -1);
  const bx = 1080, by = 666, bs = 0.88;
  a4_cord(px - 14, py + 96 * ps, bx + 56 * bs, by - 166 * bs, 46);
  // agent A by the board
  shadowAt(330, 668, 100);
  lf_fbiAgent(Object.assign({ x: 330, y: 666, s: 0.88, face: 1, pose: 'point', eyes: 'wide', t }, o.a || {}));
  // agent C with the case file
  const cx = o.cx ?? 660;
  shadowAt(cx, 672, 100);
  lf_fbiAgent(Object.assign({ x: cx, y: 670, s: 0.88, face: -1, pose: 'carry', hold: (hx, hy) => paper(hx, hy, 52, 64, 0.12, 4), t: t + 0.8 }, o.c || {}));
  // agent B on the wall phone: handset + hand drawn over his ear so the call reads
  shadowAt(bx, 668, 100);
  lf_fbiAgent(Object.assign({ x: bx, y: by, s: bs, face: 1, pose: 'phone', mouth: 'talk', t: t + 1.6 }, o.b || {}));
  X.save(); X.translate(bx, by); X.scale(bs, bs);
  X.save(); X.translate(54, -196); X.rotate(0.12); rr(-9, -30, 18, 60, 8); fs('#1c2028', 2.5); X.restore();
  line(28, -128, 60, -178, 5);   // forearm up to the handset
  mitten(64, -184, SKIN);
  X.restore();
}

def('fbi_clock:fbi_wide', c => {
  const walk = ease(c.u);
  a4_clockOffice(c, { cx: lerp(880, 660, walk), c: { walk: c.u < 0.98 ? c.t * 9 : 0 } });
}, { push: [1.0, 1.07], hand: 2.2, whipIn: 1 });

def('fbi_clock:fbi_clock_cut1', c => {
  // same office, camera pushed in on the LEFT wall: the clock ticks, agent A turns and points at it on "leave"
  const tickT = Math.floor(c.t * 2) / 2;
  lf_shake(c, tickT, 3, 0.1);
  const turn = a4_u(c, 'leave', 0.3, 1.5) > 0;
  X.save(); lf_cam(390, 390, 1.32);
  a4_clockOffice(c, { a: turn ? { face: -1, pose: 'point', eyes: 'wide', mouth: 'o' } : { face: 1, pose: 'point', eyes: 'wide' }, c: { eyes: turn ? 'wide' : undefined } });
  X.restore();
  shade(0.12, '10,12,20');
}, { push: [1.0, 1.05], hand: 2.4, focus: [420, 280] });

def('fbi_clock:map_mx', c => {
  X.save();
  lf_glide(c, [740, 390, 1.05], [642, 545, 1.52], 1.1);
  lf_map(c.t, { route: 1 });
  // Expanding pulsing radar lock circles on Playa del Carmen
  for (let i = 0; i < 3; i++) {
    const ru = (c.t * 1.4 + i / 3) % 1;
    X.save(); X.strokeStyle = `rgba(255,66,56,${(1 - ru) * 0.9})`; X.lineWidth = 4;
    circ(642, 575, 18 + ru * 110); X.stroke(); X.restore();
  }
  circ(642, 575, 14); fs('#ff3b30', 2.5);
  X.restore();
  lf_tag(640, 96, 'CALLS TRACED TO PLAYA DEL CARMEN', a4_u(c, 'trace', 0.35, 2.2), 32, '#c83b32');
}, { push: [1.0, 1.05], hand: 2.5 });

def('fbi_clock:fbi_clock_cut2', c => {
  // same office, camera on the RIGHT: agent B on the wall phone, eyes wide on "alert"
  const al = a4_u(c, 'alert', 0.25, 3.0);
  X.save(); lf_cam(980, 400, 1.6);
  a4_clockOffice(c, { b: { eyes: al > 0 ? 'wide' : 'dot' }, c: { face: 1 } });
  X.restore();
  lf_bub(560, 210, '!', al, 790, 470, 'shout');
}, { push: [1.0, 1.06], hand: 2.4, focus: [800, 420] });

def('fbi_clock:phone_cu', c => {
  // close on the same wall phone: agent B's hand dials the Mexican number, key by key (his head is below frame)
  const k = Math.floor(c.tc / 0.32), ph = (c.tc % 0.32) / 0.32;
  const seq = [0, 8, 2, 5, 4, 7, 1, 6], key = seq[k % seq.length], down = ph < 0.45;
  const [px, py, ps] = a4_OFF_PHONE;
  X.save(); lf_cam(1170, 300, 3.0);
  a4_clockOffice(c, { press: down ? key : -1 });
  // the dialing hand (world coords), entering from lower-left where agent B stands
  const kx = px + (-21 + (key % 3) * 22) * ps, ky = py + (-63 + Math.floor(key / 3) * 15) * ps;
  const enter = ease(clamp(c.tc / 0.3));
  lf_hand(lerp(1080, kx + 10, enter) + (down ? 0 : 3), lerp(470, ky + 6, enter) + (down ? 0 : 5), 0.62, 0.28, '#222836', '#eef0f4', SKIN);
  X.restore();
  lf_tag(640, 96, 'ALERTING MEXICAN AUTHORITIES', a4_u(c, 'mexican', 0.3, 0.08), 32, '#2c4d78');
}, { push: [1.0, 1.05], hand: 2.0, focus: [640, 360] });

// --- 55. mexico_knock (5 cuts) ---
// 25 Nov continuity: ONE Mexico room (lf_mexico: sea window left, wall payphone, bed right, fan, gecko) + the room's
// door on the back wall right of the bed. Marks: Ghantt 775 (clear of the payphone); officers enter from the door to 920 / 1050 and stay (895 / 1050 once he is cuffed).
// Ghantt wears his beige Mexico shirt (a3_GHANTT_MX) here as in every Mexico shot.
const a4_ghMX = o => Object.assign({}, typeof a3_GHANTT_MX !== 'undefined' ? a3_GHANTT_MX : a4_GHANTT_PLAIN, o);
const a4_MX_PHONE = A3_MX.phone, a4_MX_DOOR = [1175, 176, 180, 326];
function a4_mxDoor(open) {
  const [x, y, w, h] = a4_MX_DOOR;
  rr(x - 14, y - 14, w + 28, h + 14, 4); fs('#8c5c3a', 3.5);
  if (open <= 0) {
    rr(x, y, w, h, 3); fs('#6b462b', 3);
    rr(x + 20, y + 26, w - 40, 110, 4); fs('#5c3b23', 2.5);
    rr(x + 20, y + 160, w - 40, 140, 4); fs('#5c3b23', 2.5);
    circ(x + 22, y + 176, 8); fs('#d8b85a', 2);
    return;
  }
  rr(x, y, w, h, 3); fs('#182436', 3);
  X.fillStyle = 'rgba(255,214,150,.12)'; X.fillRect(x + 4, y + h - 40, w - 8, 36);   // hallway light on the floor beyond
  const lw = lerp(w, 34, ease(clamp(open)));   // door leaf swings out into the hallway (hinge on the left)
  poly([[x, y], [x + lw, y + 14 * open], [x + lw, y + h - 14 * open], [x, y + h]]); fs('#6b462b', 3);
}
function a4_knockSet(t, open) {
  lf_mexico(t);
  lf_payphone(a4_MX_PHONE[0], a4_MX_PHONE[1], a4_MX_PHONE[2], 0, t);
  a4_mxDoor(open);
}
const a4_cuffs = (hx, hy) => {   // hands together in front, two silver rings + chain
  for (const dx of [-16, 6]) { circ(hx + dx, hy + 8, 9); X.lineWidth = 3.5; X.strokeStyle = '#d8dee8'; X.stroke(); }
  line(hx - 7, hy + 8, hx - 3, hy + 8, 2.5, '#d8dee8');
};

def('mexico_knock:cal_mar', c => {
  const slamAt = a4_wt(c, 'march', 0.2);
  const drop = ease(clamp((c.t - (slamAt - 0.15)) / 0.3));
  lf_shake(c, slamAt + 0.14, 14, 0.3);
  lf_desk(c.t);
  lf_cal(640, lerp(-160, 385, drop), 'MAR 1998', '1', lerp(2.1, 1.62, drop));
  // Subtle knock shockwave rings around calendar edge on "knock"
  const ku = a4_u(c, 'knock', 0.45, 2.5);
  if (ku > 0 && ku < 2.2) {
    const r = (ku % 0.7) / 0.7;
    X.save(); X.strokeStyle = `rgba(255,230,170,${(1 - r) * 0.8})`; X.lineWidth = 4;
    circ(640, 385, 140 + r * 140); X.stroke(); X.restore();
  }
  lf_tag(640, 96, 'THE ARRESTS BEGIN', a4_u(c, 'police', 0.35, 1.8), 34, '#2c4d78');
}, { push: [1.0, 1.06], whipIn: -1 });

def('mexico_knock:mexico_knock_cut2', c => {
  // Three rhythmic door knocks with shockwaves + lf_shake
  for (const off of [0.15, 0.55, 0.95]) lf_shake(c, c.start + off, 12, 0.22);
  X.save(); lf_cam(760, 360, 1.0);
  a4_knockSet(c.t, 0);
  for (const off of [0.15, 0.55, 0.95]) {
    const d = c.tc - off;
    if (d > 0 && d < 0.55) {
      const k = d / 0.55;
      X.save(); X.strokeStyle = `rgba(255,245,215,${(1 - k) * 0.95})`; X.lineWidth = 5 * (1 - k * 0.5);
      circ(1265, 320, 22 + k * 140); X.stroke(); X.restore();
    }
  }
  // Ghantt spins toward the door, wide-eyed
  shadowAt(775, 608, 120);
  lf_ghantt(a4_ghMX({ x: 775, y: 606, s: 1.0, face: 1, eyes: 'wide', mouth: 'o', sweat: 1, t: c.t }));
  X.restore();
}, { push: [1.0, 1.06], hand: 2.2, focus: [760, 380] });

def('mexico_knock:door_open', c => {
  X.save(); lf_cam(760, 360, 1.0);
  a4_knockSet(c.t, ease(clamp(c.tc / 0.35)));
  // Two uniformed officers step out of the doorway and come to their marks
  const s1 = ease(clamp((c.tc - 0.15) / 1.0)), s2 = ease(clamp((c.tc - 0.45) / 1.0));
  const o2x = lerp(1265, 1050, s2), o2y = lerp(540, 600, s2), o2s = lerp(0.86, 0.98, s2);
  const o1x = lerp(1265, 920, s1), o1y = lerp(540, 606, s1), o1s = lerp(0.86, 1.0, s1);
  if (s2 > 0) { shadowAt(o2x, o2y + 2, 108 * o2s); lf_officer({ x: o2x, y: o2y, s: o2s, face: -1, walk: s2 < 0.97 ? c.t * 8 + 1 : 0, t: c.t + 1 }); }
  if (s1 > 0) { shadowAt(o1x, o1y + 2, 115 * o1s); lf_officer({ x: o1x, y: o1y, s: o1s, face: -1, walk: s1 < 0.97 ? c.t * 8 : 0, t: c.t }); }
  // Ghantt throws both hands up
  shadowAt(775, 608, 120);
  lf_ghantt(a4_ghMX({ x: 775, y: 606, s: 1.0, face: 1, pose: 'handsUp', up: ease(clamp(c.tc / 0.7)), eyes: 'wide', t: c.t }));
  X.restore();
}, { push: [1.0, 1.06], hand: 1.6, focus: [760, 420] });

def('mexico_knock:mexico_knock_cut1', c => {
  // closer on the same marks: Ghantt cuffed, officer 1 at his shoulder, officer 2 behind by the open door
  X.save(); lf_cam(790, 430, 1.45);
  a4_knockSet(c.t, 1);
  X.save(); X.globalCompositeOperation = 'lighter';
  poly([[140, 110], [460, 110], [820, 720], [320, 720]]);
  X.fillStyle = 'rgba(255,232,175,.10)'; X.fill(); X.restore();
  shadowAt(1050, 602, 108); lf_officer({ x: 1050, y: 600, s: 0.98, face: -1, t: c.t + 1 });
  shadowAt(775, 608, 120);
  lf_ghantt(a4_ghMX({ x: 775, y: 606, s: 1.0, face: 1, pose: 'carry', hold: a4_cuffs, eyes: 'down', mouth: '', t: c.t }));
  shadowAt(895, 608, 115); lf_officer({ x: 895, y: 606, s: 1.0, face: -1, pose: 'point', t: c.t });
  X.restore();
}, { push: [1.0, 1.06], focus: [640, 430] });

def('mexico_knock:ghantt_relief', c => {
  // the same room and officers behind him, out of focus
  lf_dof(5, () => {
    X.save(); lf_cam(775, 391.5, 2.2);
    a4_knockSet(c.t, 1);
    shadowAt(1050, 602, 108); lf_officer({ x: 1050, y: 600, s: 0.98, face: -1, t: c.t + 1 });
    shadowAt(895, 608, 115); lf_officer({ x: 895, y: 606, s: 1.0, face: -1, pose: 'point', t: c.t });
    X.restore();
  });
  glow(640, 360, 420, 'rgba(255,220,145,A)', 0.25);
  // Tight bust of Ghantt exhaling in sheer relief
  const ex = ease(clamp(c.tc / 0.75));
  lf_bust(640, 392 + ex * 10, 2.22, a4_ghMX({}), {
    face: 1,
    eyes: 'shut',
    mouth: 'smile',
    light: -0.4,
    t: c.t
  });
  // Soft exhale breath puff drifting out from his lips
  if (ex > 0.15) {
    const pu = (c.tc * 0.85) % 1;
    X.save(); X.globalAlpha = (1 - pu) * 0.55;
    ell(720 + pu * 90, 445 - pu * 18, 20 + pu * 26, 12 + pu * 14);
    fs('#f4f2ec', 0); X.restore();
  }
  lf_tag(640, 38, 'GETTING CAUGHT LIKELY SAVES HIS LIFE', clamp(c.tc / 0.15), 30, '#2c7a44');
}, { push: [1.0, 1.08], focus: [640, 380] });

// --- 56. nc_raids (5 cuts — WHIP-PAN BACK TO CRAMER MOUNTAIN!) ---
def('nc_raids:mansion_wide', c => {
  lf_mansion(c.t, { police: true });
  a4_sirenOverlay(c.t, 0.18);
  // Two dark federal sedans pulling up the circular brick driveway
  const roll = ease(clamp(c.tc / 1.4));
  car(lerp(90, 310, roll), 630, 0.96, 1, '#1d2432');
  car(lerp(1220, 975, roll), 630, 0.96, -1, '#1d2432');
  // Red/blue dashboard strobe glints on sedans
  const red = Math.sin(c.t * 10) > 0;
  glow(330, 565, 65, red ? 'rgba(255,48,48,A)' : 'rgba(48,135,255,A)', 0.75);
  glow(955, 565, 65, !red ? 'rgba(255,48,48,A)' : 'rgba(48,135,255,A)', 0.75);
  // Two FBI agents striding toward the mansion steps
  const ax1 = lerp(375, 485, roll), ax2 = lerp(900, 785, roll);
  shadowAt(ax1, 616, 95); lf_fbiAgent({ x: ax1, y: 614, s: 0.86, face: 1, walk: roll < 0.95 ? c.t * 9 : 0, t: c.t });
  shadowAt(ax2, 616, 95); lf_fbiAgent({ x: ax2, y: 614, s: 0.86, face: -1, walk: roll < 0.95 ? c.t * 9 + 1 : 0, t: c.t + 1 });
  lf_tag(640, 38, 'SAME DAY · NORTH CAROLINA', a4_u(c, 'same', 0.35, 1.3), 32, '#c83b32');
}, { push: [1.0, 1.07], hand: 2.4, whipIn: -1 });

def('nc_raids:map_nc', c => {
  const mAt = a4_wt(c, 'mecklenburg', 1.3);
  const gAt = a4_wt(c, 'gaston', 2.2);
  const lAt = a4_wt(c, 'lincoln', 2.95);
  lf_shake(c, mAt, 9, 0.2);
  lf_shake(c, gAt, 9, 0.2);
  lf_shake(c, lAt, 9, 0.2);
  lf_desk(c.t);
  // Stylized 3-county NC tactical parchment map (Mecklenburg, Gaston, Lincoln) lighting up on exact spoken names
  rr(140, 125, 1000, 510, 12); fs('#e6dcc2', 4);
  const counties = [
    { name: 'LINCOLN', poly: [[300, 175], [610, 165], [590, 325], [275, 315]], cx: 445, cy: 250, u: a4_u(c, 'lincoln', 0.35, 2.9) },
    { name: 'GASTON', poly: [[260, 325], [595, 335], [575, 575], [240, 540]], cx: 420, cy: 455, u: a4_u(c, 'gaston', 0.35, 2.1) },
    { name: 'MECKLENBURG', poly: [[615, 185], [990, 210], [975, 575], [590, 565]], cx: 790, cy: 390, u: a4_u(c, 'mecklenburg', 0.35, 1.2) },
  ];
  counties.forEach(ct => {
    const lit = clamp(ct.u);
    poly(ct.poly);
    fs(lit > 0.1 ? `rgba(205,56,48,${0.32 + 0.45 * ease(lit)})` : '#cfc2a2', 3.5);
    bigText(ct.cx, ct.cy + 14, ct.name, 28, lit > 0.2 ? '#fff' : '#3a3428', 'center', 'Anton');
    if (lit > 0.1) {
      const p = 1 + 0.2 * Math.sin(c.t * 8);
      circ(ct.cx, ct.cy - 26, 12 * p); fs('#c83b32', 2.5);
      bigText(ct.cx, ct.cy - 54, 'FBI RAID', 18, '#9e1c16', 'center', 'Anton');
    }
  });
}, { push: [1.0, 1.05] });

def('nc_raids:steps_cu', c => {
  X.save();
  lf_cam(640, 440, 1.25);
  lf_mansion(c.t, { police: true });
  X.restore();
  a4_sirenOverlay(c.t, 0.2);
  // Agents walking Steve & Michelle down the brick steps — generous horizontal separation (~180px) so hair & shoulders never overlap
  const walkU = ease(c.u);
  const sx = lerp(495, 375, walkU), mx = lerp(675, 555, walkU), ax = lerp(855, 735, walkU);
  shadowAt(sx, 616, 105); lf_steve({ x: sx, y: 614, s: 0.94, face: -1, rich: true, walk: c.t * 6.5, eyes: 'worry', mouth: 'frown', t: c.t });
  shadowAt(mx, 616, 105); lf_michelle({ x: mx, y: 614, s: 0.94, face: -1, walk: c.t * 6.5 + 1.2, eyes: 'worry', mouth: 'frown', t: c.t + 1 });
  shadowAt(ax, 616, 105); lf_fbiAgent({ x: ax, y: 614, s: 0.96, face: -1, walk: c.t * 6.5 + 2.4, t: c.t + 2 });
  lf_tag(640, 92, 'CHAMBERS · MICHELLE · CAMPBELL · MCKINNEY', a4_u(c, 'chambers', 0.35, 2.2), 26, '#c83b32');
}, { push: [1.0, 1.07], hand: 2.2, focus: [620, 470] });

def('nc_raids:nc_raids_cut1', c => {
  lf_mansion(c.t, { police: true });
  a4_sirenOverlay(c.t, 0.16);
  // Two unnamed FBI agents marching left hauling heavy cardboard boxes overflowing with bank cash
  const x1 = lerp(740, 460, ease(c.u)), x2 = lerp(960, 680, ease(c.u));
  for (const [x, off] of [[x1, 0], [x2, 1.8]]) {
    shadowAt(x, 616, 110);
    lf_fbiAgent({
      x, y: 614, s: 0.96, face: -1, walk: c.t * 7.5 + off, pose: 'carry', t: c.t + off,
      hold: (hx, hy) => {
        rr(hx - 34, hy - 28, 68, 52, 4); fs('#b68c5a', 2.8);
        lf_cashCube(hx - 26, hy - 40, 52, 24, 0.2);
        bigText(hx, hy - 2, 'EVIDENCE', 11, '#3a2614', 'center', 'Anton');
      }
    });
  }
}, { push: [1.0, 1.06], hand: 1.8, cam: c => ({ x: lerp(-18, 22, ease(c.u)), y: 0 }) });

def('nc_raids:sprinkler_cu', c => {
  // Low angle zoomed toward the sweeping lawn sprinkler & federal agent stepping past it
  X.save();
  lf_cam(390, 540, 1.48);
  lf_mansion(c.t, { police: true });
  X.restore();
  // Animated stepping FBI agent carrying seized cash box past the water arc
  const ax = lerp(610, 500, ease(c.u));
  const wet = a4_u(c, 'lawn', 1, 0.6), hop = wet > 0 && wet < 0.45 ? Math.sin(Math.PI * wet / 0.45) * 26 : 0;
  shadowAt(ax, 634, 120 - hop);
  lf_fbiAgent({
    x: ax, y: 632 - hop, s: 1.06, face: -1, walk: 1, pose: 'carry',
    eyes: wet > 0 ? 'wide' : 'dot', mouth: wet > 0 ? 'o' : '',
    t: c.t,
    hold: (hx, hy) => {
      rr(hx - 34, hy - 28, 68, 52, 4); fs('#b68c5a', 2.8);
      lf_cashCube(hx - 26, hy - 42, 52, 24, 0.22);
    }
  });
  // Extra crisp foreground water droplets arcing across his boots
  const sp = Math.sin(c.t * 5) * 0.65;
  for (let i = 0; i < 9; i++) {
    const u = ((c.t * 1.8 + i / 9) % 1);
    circ(lerp(280, 560 + sp * 110, u), 610 - Math.sin(Math.PI * u) * 145, 4);
    fs('rgba(190,235,255,.88)', 0);
  }
  // pure picture gag: the sprinkler soaks his boots -> wordless "!" pop and a little hop
  lf_bub(700, 300, '!', a4_u(c, 'lawn', 0.22, 0.6), ax + 24, 455, 'shout');
}, { push: [1.0, 1.06], focus: [490, 520] });

// --- 57. flight_north (4 cuts) ---
def('flight_north:map_return', c => {
  lf_map(c.t, { route: ease(c.u), reverse: true });
  const u = ease(c.u);
  const px = lerp(642, 865, u), py = lerp(575, 205, u);
  plane(px, py - 12, 0.52, 1, c.t);
}, { push: [1.0, 1.06], whipIn: 1 });

def('flight_north:plane_cu', c => {
  const u = ease(c.u);
  const px = lerp(695, 865, u), py = lerp(495, 212, u);
  X.save();
  lf_glide(c, [710, 440, 1.45], [865, 225, 1.88], 1.05);
  lf_map(c.t, { route: 1, reverse: true });
  // Radar touchdown ring at Charlotte
  const ch = a4_u(c, 'charlotte', 0.4, 0.4);
  if (ch > 0) {
    const r = (ch % 0.8) / 0.8;
    X.save(); X.strokeStyle = `rgba(86,180,255,${(1 - r) * 0.9})`; X.lineWidth = 4;
    circ(865, 205, 16 + r * 64); X.stroke(); X.restore();
  }
  X.save(); X.translate(px, py); X.rotate(-0.88);
  plane(0, 0, 0.92, 1, c.t);
  X.restore();
  X.restore();
  lf_tag(640, 640, 'CHARLOTTE, NORTH CAROLINA', a4_u(c, 'charlotte', 0.35, 0.35), 30, '#2c4d78');
}, { push: [1.0, 1.05] });

def('flight_north:tape_play', c => {
  lf_dof(3.5, () => {
    lf_fbi(c.t);
    shade(0.28, '8,10,18');
  });
  // Spinning FBI wiretap reels on interview table with pulsing red murder-plot waveform
  lf_reels(775, 355, c.t * 1.45, 1.15);
  a4_waveform(775, 515, 390, 58, c.t, 1.0, '#ef3c32');
  // Ghantt reacting in stunned shock
  lf_bust(415, 425, 1.55, a4_ghMX({}), { face: 1, eyes: 'wide', mouth: 'o', sweat: 1, t: c.t });   // beige Mexico shirt, as on the plane
  // Blurred foreground OTS silhouette of federal agent across the table
  lf_ots(155, 595, 1.38, '#10141e');
  lf_tag(640, 92, 'THE PLOT TO KILL HIM', a4_u(c, 'killed', 0.3, 0.5), 32, '#c83b32');
}, { push: [1.0, 1.07], hand: 2.0, focus: [580, 390] });

def('flight_north:pad_cu', c => {
  const stampAt = a4_wt(c, 'knows', 1.75);
  const su = (c.t - stampAt) / 0.32;
  lf_shake(c, stampAt + 0.1, 15, 0.3);
  lf_desk(c.t);
  a4_warrantDoc(640, 388, 1.06, -0.02, {
    header: 'U.S. ATTORNEY · W.D. NORTH CAROLINA',
    title: 'PLEA & COOPERATION AGREEMENT',
    rows: [
      'DEFENDANT: DAVID SCOTT GHANTT',
      'PLEA: GUILTY — FEDERAL BANK LARCENY',
      'TERMS: FULL COOPERATION & TESTIMONY',
      'STATUS: NAMES EVERY CONSPIRATOR'
    ],
    sig: clamp(c.tc / 1.35)
  });
  if (su > 0.2) stamp(640, 425, 'SIGNED', (su - 0.2) * 1.5, '#2c7a44', -0.1, 66);
  // Reaching hand signing with pen, then lifting out as stamp hits
  if (c.tc < 1.5) {
    const px = lerp(585, 845, ease(clamp(c.tc / 1.35)));
    lf_hand(px + 64, 525, 0.25, 0.84, a4_ghMX({}).col, a4_ghMX({}).col2, LF_CAST.ghantt.skin);
  } else {
    const drop = clamp((c.t - (stampAt - 0.28)) / 0.32);
    const lift = clamp((c.t - (stampAt + 0.42)) / 0.4);
    const hy = lift > 0 ? lerp(418, -220, ease(lift)) : lerp(-220, 418, ease(drop));
    if (hy > -205) {
      X.save(); X.translate(640, hy); rr(-70, -16, 140, 34, 6); fs('#3e2a1d', 3); rr(-18, -90, 36, 78, 10); fs('#5c3c28', 3); X.restore();
      lf_hand(662, hy - 90, Math.PI, 0.9, '#222836', '#eef0f4', SKIN);
    }
  }
}, { push: [1.0, 1.06], focus: [640, 410] });

// --- 58. seizure_sweep (4 cuts) ---
def('seizure_sweep:desk_top', c => {
  lf_dayDesk(c.t);
  X.save();
  lf_glide(c, [460, 395, 1.15], [820, 395, 1.1], 1.0);
  lf_house(275, 435, 1.85, '#a84e42', '#303848');
  lf_bmw(635, 450, 0.78, c.t);
  a4_goodsBoxes(885, 470, 0.95, c.t);
  lf_cashCube(985, 340, 148, 112, 0.25);
  // Tiny yellow evidence tags popping onto each luxury item on "follow" / "yellow"
  const tu = a4_u(c, 'investigators', 0.35, 2.3);
  [275, 635, 885, 1060].forEach((tx, i) => {
    a4_seizeTag(tx, 290, tu - i * 0.22, (i % 2 ? 0.14 : -0.14), 'SEIZED');
  });
  X.restore();
}, { push: [1.0, 1.04] });

def('seizure_sweep:tag_house', c => {
  const hitAt = a4_wt(c, 'mansion', 2.2);
  lf_shake(c, hitAt, 15, 0.3);
  lf_mansion(c.t);
  a4_seizeTag(640, 355, a4_u(c, 'seize', 0.32, 1.6), -0.08, 'SEIZED');
  stamp(640, 520, 'SEIZED', a4_u(c, 'mansion', 0.3, 2.2), '#e6b830', -0.06, 60);
}, { push: [1.0, 1.08], whipIn: 1, focus: [640, 360] });

def('seizure_sweep:tag_car', c => {
  const hit1 = a4_wt(c, 'cars', 0.25);
  const hit2 = a4_wt(c, 'luxury', 1.1);
  lf_shake(c, hit1, 14, 0.28);
  lf_shake(c, hit2, 10, 0.24);
  lf_mansion(c.t);
  lf_bmw(520, 585, 1.32, c.t);
  // Car SEIZED tag lower onto windshield/hood (clear of mansion doorway behind)
  a4_seizeTag(475, 505, a4_u(c, 'cars', 0.3, 0.15), 0.12, 'SEIZED');
  // Unbranded luxury-goods boxes sliding in right on "luxury" with a SEIZED tag below them
  const wu = clamp(a4_u(c, 'luxury', 0.35, 1.1));
  if (wu > 0) {
    X.save(); X.translate(lerp(1360, 1020, easeOutBack(wu)), 345);
    circ(0, 0, 120); fs('rgba(20,26,38,.86)', 3.5);
    a4_goodsBoxes(0, 60, 0.9, c.t);
    a4_seizeTag(0, 175, wu - 0.3, -0.08, 'SEIZED');
    X.restore();
  }
}, { push: [1.0, 1.07], focus: [640, 460] });

def('seizure_sweep:tag_box', c => {
  lf_desk(c.t);
  // 4 steel safe deposit boxes sliding open sequentially, spilling banded cash stacks
  for (let i = 0; i < 4; i++) {
    const open = ease(clamp((c.tc - i * 0.22) / 0.55));
    const bx = 200 + i * 240;
    rr(bx, 250, 176, 170, 8); fs('#454e5e', 3.5);
    // Sliding inner steel tray
    const ty = lerp(262, 330, open);
    rr(bx + 14, ty, 148, 150, 6); fs('#6b7688', 3);
    lf_billStack(bx + 88, ty + 55, 0.95, '#e8c448', 0.22 * open);
    lf_billStack(bx + 88, ty + 102, 0.95, '#f0e6c0', 0.18 * open);
    a4_seizeTag(bx + 88, 225, (c.tc - 0.5 - i * 0.2) / 0.3, (i % 2 ? 0.12 : -0.12), 'SEIZED');
  }
  // Reaching FBI hand lifting a bundle out on "pull"
  const pu = clamp(a4_u(c, 'pull', 0.55, 1.3));
  if (pu > 0) lf_hand(lerp(1050, 770, ease(pu)), lerp(740, 460, ease(pu)), 0.45, 0.85, '#222836', '#eef0f4', SKIN);
}, { push: [1.0, 1.06] });

// --- 59. auction_hammer (5 cuts) ---
def('auction_hammer:desk_top', c => {
  lf_dayDesk(c.t);
  // Rapid physical lineup of all 4 luxury items headed to auction (zero text card!)
  const pop = easeOutBack(clamp(c.tc / 0.45));
  X.save(); X.translate(640, 410); X.scale(pop, pop); X.translate(-640, -410);
  lf_house(300, 435, 1.7, '#a84e42', '#303848');
  lf_bmw(680, 445, 0.72, c.t);
  a4_redCar(1000, 448, 0.95, c.t);
  X.restore();
}, { push: [1.0, 1.09], focus: [640, 410] });

def('auction_hammer:gavel_cu', c => {
  // Animated wooden auction gavel slamming twice with impact sparks & lf_shake!
  const hit1 = a4_wt(c, 'auctions', 0.65);
  const hit2 = a4_wt(c, 'house', 2.55);
  lf_shake(c, hit1 + 0.14, 15, 0.28);
  lf_shake(c, hit2 + 0.14, 15, 0.28);
  lf_desk(c.t);
  const h1 = clamp((c.t - (hit1 - 0.2)) / 0.35, 0, 1.4);
  const h2 = c.t >= hit2 - 0.3 ? clamp((c.t - (hit2 - 0.2)) / 0.35, 0, 1.4) : 0;
  const hitVal = c.t >= hit2 - 0.3 ? h2 : h1;
  lf_gavel(640, 410, 1.65, hitVal);
  // Mini Cramer Mountain house sliding in right on "house"
  const hu = clamp(a4_u(c, 'house', 0.4, 2.3));
  if (hu > 0) lf_house(lerp(1320, 1025, easeOutBack(hu)), 455, 1.65, '#a84e42', '#303848');
  lf_tag(640, 96, 'GOVERNMENT AUCTIONS', a4_u(c, 'government', 0.3, 0.08), 36);
}, { push: [1.0, 1.07], focus: [640, 410] });

def('auction_hammer:car_tag', c => {
  const soldAt = a4_wt(c, 'hammer', 3.0);
  lf_shake(c, soldAt, 14, 0.28);
  lf_dayDesk(c.t);
  // The BMW rolls in under a raised SOLD paddle on "cars"; a second luxury car follows on "hammer"
  const roll = ease(clamp(a4_u(c, 'cars', 0.6, 0.2)));
  lf_bmw(lerp(-120, 470, roll), 475, 0.95, c.t);
  const pu = clamp(a4_u(c, 'under', 0.35, 1.1));
  if (pu > 0) { const k = easeOutBack(pu); X.save(); X.translate(470, 300 + (1 - k) * 220); X.rotate(-0.08 + Math.sin(c.t * 5) * 0.04);
    rr(-8, 0, 16, 120, 4); fs('#7a5636', 2.5); circ(0, -40, 64); fs('#f4efe2', 3.5); bigText(0, -38, 'SOLD', 40, '#2c7a44', 'center', 'Anton'); X.restore();
    lf_hand(470, 420 + (1 - k) * 220, 0.1, 0.62, '#3a4250', '#e9edf2', SKIN); }
  const ru = clamp(a4_u(c, 'hammer', 0.5, 1.5));
  if (ru > 0) a4_redCar(lerp(1420, 1000, ease(ru)), 478, 0.95, c.t);
}, { push: [1.0, 1.06] });

def('auction_hammer:auction_hammer_cut1', c => {
  const hamAt = a4_wt(c, 'hammer', 0.2);
  lf_shake(c, hamAt + 0.14, 14, 0.28);
  lf_dayDesk(c.t);
  // 3D flipping cards turning house & BMW straight back into green cash cubes!
  const flip = clamp(a4_u(c, 'turned', 0.65, 1.9));
  lf_flipCard(410, 415, 340, 260, flip,
    () => { rr(-170, -130, 340, 260, 10); fs('#f4efe0', 3.5); lf_house(0, 34, 2.0, '#a84e42', '#303848'); bigText(0, 96, '$635K HOUSE', 24, INK, 'center', 'Anton'); },
    () => { rr(-170, -130, 340, 260, 10); fs('#1d3328', 3.5); lf_cashCube(-85, -75, 170, 128, 0.3); bigText(0, 92, 'BANK CASH', 28, '#56df86', 'center', 'Anton'); },
    -0.03);
  lf_flipCard(870, 415, 340, 260, clamp(flip - 0.12),
    () => { rr(-170, -130, 340, 260, 10); fs('#f4efe0', 3.5); lf_bmw(0, 38, 0.78, c.t); bigText(0, 96, 'LUXURY CARS', 24, INK, 'center', 'Anton'); },
    () => { rr(-170, -130, 340, 260, 10); fs('#1d3328', 3.5); lf_cashCube(-85, -75, 170, 128, 0.3); bigText(0, 92, 'BANK CASH', 28, '#56df86', 'center', 'Anton'); },
    0.03);
  lf_gavel(640, 175, 0.9, clamp((c.t - (hamAt - 0.15)) / 0.35, 0, 1.4));
  if (flip > 0.7) stamp(640, 420, 'SOLD', (flip - 0.7) * 3, '#2c7a44', -0.08, 68);
}, { push: [1.0, 1.06] });

def('auction_hammer:bills_return', c => {
  lf_dayDesk(c.t);
  const slide = ease(clamp(c.tc / 0.75));
  const shrink = lerp(1.0, 0.86, ease(c.u));
  // Surreal Paper Billions vacuum hoses sucking the liquidated house and cars straight back into the bank recovery ledger (all routed well above keyboard y=598!)
  lf_hose([[235, 198], [375, 198], [455, 295], [538, 322]], c.t, true);
  lf_hose([[255, 352], [385, 352], [465, 378], [538, 385]], c.t + 0.55, true);
  lf_hose([[225, 492], [375, 492], [460, 456], [538, 448]], c.t + 1.1, true);
  // Liquidated house + two cars being vacuumed down
  X.save(); X.translate(185, 200); X.scale(shrink, shrink); lf_house(0, 16, 1.05, '#a84e42', '#303848'); X.restore();
  X.save(); X.translate(185, 366); X.scale(shrink, shrink); lf_bmw(0, 14, 0.56, c.t); X.restore();
  X.save(); X.translate(185, 505); X.scale(shrink, shrink); a4_redCar(0, 14, 0.62, c.t); X.restore();
  // Glowing bank recovery ledger receiving the vacuumed cash packets
  glow(745, 390, 290, 'rgba(85,235,140,A)', 0.24);
  rr(525, 195, 440, 385, 10); fs('#162c22', 3.5);
  bigText(745, 232, 'BANK RECOVERY LEDGER', 24, '#79e098', 'center', 'Anton');
  lf_cashCube(lerp(420, 568, slide), 270, 165, 125, 0.25);
  lf_cashCube(lerp(1320, 755, slide), 270, 165, 125, 0.25);
  lf_cashPile(745, lerp(780, 518, slide), 12, 0.95, 0.28);
  lf_tick(1030, 365, a4_u(c, 'back', 0.35, 0.8), 2.2, '#56df86');
}, { push: [1.0, 1.07], focus: [640, 390] });

// --- 60. twenty_four_caught (5 cuts) ---
def('twenty_four_caught:desk_top', c => {
  lf_desk(c.t);
  // 8 red core + 16 gold helper circles cascading on in a domino wave
  for (let i = 0; i < 24; i++) {
    const col = i % 8, row = Math.floor(i / 8);
    const u = easeOutBack(clamp((c.tc - i * 0.06) / 0.26));
    if (u <= 0) continue;
    const cx = 235 + col * 116, cy = 245 + row * 138;
    X.save(); X.translate(cx, cy); X.scale(u, u);
    circ(0, 0, 34); fs(i < 8 ? '#c83b32' : '#e8c448', 3);
    circ(0, -7, 11); fs(i < 8 ? '#f6d8d4' : '#3a2c10', 0);
    ell(0, 14, 16, 10); fs(i < 8 ? '#f6d8d4' : '#3a2c10', 0);
    X.restore();
  }
}, { push: [1.0, 1.05] });

def('twenty_four_caught:twenty_four_caught_cut1', c => {
  lf_desk(c.t);
  // Physical split visualization (8 red core left vs 16 gold helpers right, circled together)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const x = 350 + Math.cos(a) * 110, y = 400 + Math.sin(a) * 110;
    line(350, 400, x, y, 2.5, 'rgba(220,70,60,.5)');
    circ(x, y, 24); fs('#c83b32', 2.8);
  }
  lf_cashCube(310, 368, 80, 62, 0.2);
  bigText(350, 565, '8 CORE PLOTTERS', 28, '#f4a8a4', 'center', 'Anton');

  for (let i = 0; i < 16; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 760 + col * 92, y = 270 + row * 82;
    circ(x, y, 24); fs('#e8c448', 2.8);
  }
  bigText(900, 565, '16 FRIENDS & RELATIVES', 28, '#f2d980', 'center', 'Anton');
  // Connecting bracket line on "same"
  const su = clamp(a4_u(c, 'land', 0.45, 1.7));
  if (su > 0) line(470, 400, lerp(470, 725, ease(su)), 400, 6, '#ef4a3c');
}, { push: [1.0, 1.06] });

def('twenty_four_caught:docket_cu', c => {
  // Stack of federal indictment folders slapping down one by one with lf_shake!
  for (let i = 0; i < 5; i++) lf_shake(c, c.start + 0.15 + i * 0.26, 9, 0.16);
  lf_desk(c.t);
  for (let i = 0; i < 5; i++) {
    const u = ease(clamp((c.tc - i * 0.26) / 0.22));
    if (u <= 0) continue;
    a4_docketFile(470 + (i - 2) * 16, lerp(-140, 420 - i * 16, u), 1.02, (i - 2) * 0.04, 'U.S. DISTRICT COURT', 'WESTERN DISTRICT OF NC');
  }
  // Invented Charlotte newspaper slapping right side on "plotters"
  const nu = ease(clamp(a4_u(c, 'plotters', 0.32, 1.5)));
  if (nu > 0) lf_news(960, lerp(-220, 395, nu), 0.72, 0.07, '24 INDICTED', 'IN LOOMIS HEIST', 'FEDERAL DOCKET SWEEPS THREE COUNTIES');
}, { push: [1.0, 1.06], focus: [620, 390] });

def('twenty_four_caught:crowd_cu', c => {
  lf_desk(c.t);
  // 16 outer helper tokens flipping one by one from gold to crimson CONVICTED
  for (let i = 0; i < 16; i++) {
    const col = i % 8, row = Math.floor(i / 8);
    const flip = clamp((c.tc - i * 0.08) / 0.25);
    const sx = Math.max(0.05, Math.abs(Math.cos(Math.PI * flip)));
    const cx = 235 + col * 116, cy = 320 + row * 160;
    X.save(); X.translate(cx, cy); X.scale(sx, 1);
    circ(0, 0, 38); fs(flip < 0.5 ? '#e8c448' : '#c83b32', 3);
    bigText(0, 2, flip < 0.5 ? String(i + 9) : '✓', 26, flip < 0.5 ? INK : '#fff', 'center', 'Anton');
    X.restore();
  }
}, { push: [1.0, 1.07] });

def('twenty_four_caught:count_cu', c => {
  if (c.tc < 2.35) {
    lf_blackCard(c, 'One Saturday shift.', '24 federal convictions.', 0.35);
    return;
  }
  const lockAt = c.start + 2.35;
  lf_shake(c, lockAt, 12, 0.25);
  lf_desk(c.t);
  // Ring of 24 lit beads (8 red + 16 gold) & flip counter appear crisp & full-size immediately after 2.35s
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const rx = 640 + Math.cos(a) * 435, ry = 385 + Math.sin(a) * 215;
    circ(rx, ry, 15);
    fs(i < 8 ? '#c83b32' : '#e8c448', 2.2);
  }
  // Flip counter box
  rr(290, 285, 700, 195, 16); fs('#151b26', 4.5);
  line(296, 382, 984, 382, 3, 'rgba(0,0,0,.55)');
  counter(640, 384, 24, 1, 118, '#f2c14e', '', ' CONVICTED');
}, { push: [1.0, 1.07], focus: [640, 385] });

// --- 61. court_main (5 cuts — CRITICAL DEPTH RULE: lf_courtBench() ALWAYS AFTER lf_judge!) ---
def('court_main:court_wide', c => {
  lf_court(c.t);
  // Judge MUST be drawn BEFORE lf_courtBench() so shoulders sit cleanly above oak bench!
  lf_judge({ x: 640, y: 274, s: 0.84, face: 1, pose: 'sit', t: c.t });
  lf_courtBench();
  // Quiet courtroom sunbeam + drifting dust
  X.save(); X.globalCompositeOperation = 'lighter';
  poly([[860, 0], [1160, 0], [920, 720], [560, 720]]);
  X.fillStyle = 'rgba(255,235,185,.07)'; X.fill(); X.restore();
  lf_dust(c.t, 10);
  // Foreground defence railing & shadowed defendant silhouettes
  for (const dx of [350, 500, 780, 930]) {
    circ(dx, 565, 28); fs('#1a1f2b', 0);
    ell(dx, 630, 54, 42); fs('#1a1f2b', 0);
  }
  rr(-60, 620, W + 120, 26, 6); fs('#6c482e', 3.5);
  lf_tag(640, 468, 'WESTERN DISTRICT OF NORTH CAROLINA', a4_u(c, 'western', 0.35, 1.6), 28);
}, { push: [1.0, 1.06], focus: [640, 285] });

def('court_main:gavel_court', c => {
  const hitAt = a4_wt(c, 'bill', 0.55);
  lf_shake(c, hitAt + 0.1, 16, 0.3);
  lf_court(c.t);
  // CRITICAL DEPTH RULE: lf_judge then lf_courtBench()!
  lf_judge({ x: 640, y: 282, s: 0.96, face: 1, pose: 'sit', t: c.t });
  lf_courtBench();
  // Foreground animated wooden gavel slamming squarely down on "bill"
  lf_gavel(640, 500, 1.5, clamp((c.t - (hitAt - 0.25)) / 0.35, 0, 1.4));
  lf_tag(640, 656, 'THE JUDGE TOTALS THE BILL', a4_u(c, 'totals', 0.25, 0.05), 34);
}, { push: [1.0, 1.08], focus: [640, 380] });

def('court_main:tally_top', c => {
  a4_courtBackdrop(c.t);
  a4_tally(A4_SENTENCES.slice(0, 1), 0, a4_u(c, 'chambers', 0.45, 0.05));
  const ul = ease(clamp((c.tc - 0.9) / 0.9)), ring = ease(clamp((c.tc - 2.0) / 0.8));   // underline the name, then ring the term
  if (ul > 0) line(246, 284, lerp(246, 560, ul), 284, 6, '#f2c14e');
  if (ring > 0) { X.save(); X.strokeStyle = '#e04a3c'; X.lineWidth = 6; X.beginPath(); X.ellipse(970, 254, 96, 34, -0.05, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ring); X.stroke(); X.restore(); }
  const tip = ring > 0 ? [970 + 96 * Math.cos(-Math.PI / 2 + Math.PI * 2 * ring), 254 + 34 * Math.sin(-Math.PI / 2 + Math.PI * 2 * ring)] : [lerp(246, 560, ul), 284];
  if (c.tc > 0.6 && c.tc < 2.85) lf_hand(tip[0] + 30, tip[1] + 62, -0.7, 0.9, '#3a2a1e', '#e9edf2', SKIN);   // marker hand below the line, gone once the ring closes
}, { push: [1.0, 1.05] });

def('court_main:tally_mck', c => {
  a4_courtBackdrop(c.t);
  a4_tally(A4_SENTENCES.slice(0, 2), 1, a4_u(c, 'mckinney', 0.45, 0.05));
}, { push: [1.0, 1.05] });

def('court_main:court_main_cut4', c => {
  a4_courtBackdrop(c.t);
  X.save();
  lf_glide(c, [640, 320, 1.02], [790, 285, 1.18], 1.0);
  a4_tally(A4_SENTENCES.slice(0, 2), 1, 1);
  // Gold matching bracket linking the identical 11 YRS 3 MOS terms
  const bu = clamp(a4_u(c, 'same', 0.35, 1.1));
  if (bu > 0) {
    X.save(); X.globalAlpha = ease(bu);
    X.strokeStyle = '#f2c14e'; X.lineWidth = 5;
    X.beginPath(); X.moveTo(1062, 248); X.lineTo(1082, 248); X.lineTo(1082, 320); X.lineTo(1062, 320); X.stroke();
    bigText(1140, 284, 'SAME', 24, '#f2c14e', 'center', 'Anton');
    X.restore();
  }
  X.restore();
}, { push: [1.0, 1.04] });

// --- 62. court_rest (3 cuts) ---
def('court_rest:tally_row3', c => {
  a4_courtBackdrop(c.t);
  a4_tally(A4_SENTENCES.slice(0, 3), 2, a4_u(c, 'michelle', 0.45, 0.12));
}, { push: [1.0, 1.05] });

def('court_rest:tally_row4', c => {
  a4_courtBackdrop(c.t);
  a4_tally(A4_SENTENCES.slice(0, 4), 3, a4_u(c, 'ghantt', 0.45, 0.05), {
    coopCheck: a4_u(c, 'cooperates', 0.4, 1.4)
  });
}, { push: [1.0, 1.05] });

def('court_rest:tally_row5', c => {
  a4_courtBackdrop(c.t);
  a4_tally(A4_SENTENCES, 4, a4_u(c, 'campbell', 0.45, 0.05), { coopCheck: 1 });
}, { push: [1.05, 1.0] });

// --- 63. recovery_bar (4 cuts — SEAMLESS ZERO-GAP AT FULL) ---
def('recovery_bar:desk_top', c => {
  lf_desk(c.t);
  a4_recoveryBar(640, 395, lerp(0.18, 0.42, ease(c.u)), { segs: true });
}, { push: [1.0, 1.05], whipIn: -1 });

def('recovery_bar:seg_van', c => {
  lf_desk(c.t);
  a4_recoveryBar(640, 395, lerp(0.42, 0.74, ease(c.u)), { segs: true, subGreen: 'VAN + STASHES' });
  // Mini open van left + stashes feeding glowing arrows into the column
  const vu = clamp(a4_u(c, 'abandoned', 0.35, 0.08));
  if (vu > 0) {
    X.save(); X.globalAlpha = ease(vu);
    lf_vanOpen(230, 565, 0.62, { open: true, cash: 0.75 });
    line(360, 495, 470, 495, 5, '#56df86');
    X.restore();
  }
  const su = clamp(a4_u(c, 'stashes', 0.35, 1.5));
  if (su > 0) {
    X.save(); X.globalAlpha = ease(su);
    lf_cashPile(1040, 515, 10, 0.82, 0.22);
    line(925, 455, 810, 455, 5, '#56df86');
    X.restore();
  }
  lf_tag(230, 295, '$3.3M VAN', vu, 26, '#2c7a44');
  lf_tag(1040, 295, 'HIDDEN STASHES', su, 26, '#2c7a44');
}, { push: [1.0, 1.06] });

def('recovery_bar:recovery_bar_cut1', c => {
  lf_desk(c.t);
  a4_recoveryBar(640, 395, lerp(0.74, 0.96, ease(c.u)), { segs: true, subGreen: '+ FEDERAL AUCTIONS' });
  // House + cars (the auctioned assets) popping in on exact spoken words & feeding green bar
  const hu = clamp(a4_u(c, 'house', 0.3, 0.15));
  const cu = clamp(a4_u(c, 'cars', 0.3, 0.65));
  const ju = clamp(a4_u(c, 'cars', 0.3, 0.65) - 0.4);
  if (hu > 0) { X.save(); X.translate(230, 325); X.scale(easeOutBack(hu), easeOutBack(hu)); lf_house(0, 20, 1.5, '#a84e42', '#303848'); X.restore(); }
  if (cu > 0) { X.save(); X.translate(235, 525); X.scale(easeOutBack(cu), easeOutBack(cu)); lf_bmw(0, 20, 0.65, c.t); X.restore(); }
  if (ju > 0) { X.save(); X.translate(1045, 470); X.scale(easeOutBack(ju), easeOutBack(ju)); a4_redCar(0, 20, 0.85, c.t); X.restore(); }
}, { push: [1.0, 1.06] });

def('recovery_bar:bar_cu', c => {
  const lockAt = a4_wt(c, 'eighty', 0.15);
  lf_shake(c, lockAt, 8, 0.2);
  lf_desk(c.t);
  // u = 1.0 -> ZERO dark gap between green 88% RECOVERED and red 12% MISSING!
  a4_recoveryBar(640, 395, 1.0, { segs: true, subGreen: 'CLAWED BACK' });
  lf_tick(860, 440, a4_u(c, 'percent', 0.4, 0.7), 2.5, '#56df86');
}, { push: [1.0, 1.07], focus: [640, 390] });

// --- 64. missing_two_million (5 cuts; gap_cu appears on cut 0 & cut 3) ---
def('missing_two_million:gap_cu', c => {
  const cut = a4_cutIdx(c);
  lf_desk(c.t);
  if (cut >= 3) {
    // Second visit ("thin air. Even after every federal verdict..."): moody pull-out on the crimson 12% cap with ghost bills fading away
    shade(0.26, '8,10,16');
    for (let i = 0; i < 6; i++) {
      const p = (c.t * 0.45 + i / 6) % 1;
      a4_strayBill(230 + i * 165 + Math.sin(c.t * 2 + i) * 26, lerp(610, 110, p), 1.05, Math.sin(c.t * 2.5 + i) * 0.45, Math.sin(Math.PI * p) * 0.42);
    }
    X.save(); lf_glide(c, [640, 225, 1.55], [640, 355, 1.08], 1.0);
    a4_recoveryBar(640, 395, 1.0);
    glow(640, 200, 260, 'rgba(235,55,45,A)', 0.25 + 0.1 * Math.sin(c.t * 5));
    X.restore();
    lf_tag(640, 646, 'STILL UNFOUND AFTER EVERY VERDICT', clamp(c.tc / 0.15), 28, '#c83b32');
    return;
  }
  // First visit ("Which leaves twelve"): tight push straight into the red 12% top slice of the recovery bar
  X.save();
  lf_glide(c, [640, 350, 1.15], [640, 215, 1.95], 1.1);
  a4_recoveryBar(640, 395, 1.0);
  glow(640, 198, 220, 'rgba(255,60,50,A)', 0.35);
  X.restore();
}, { push: [1.0, 1.06] });

def('missing_two_million:pct_cu', c => {
  lf_desk(c.t);
  const p = clamp(c.tc / 0.55);
  // Crisp circular 12% crimson pie ring surrounding the live counter
  X.save(); X.translate(640, 385);
  circ(0, 0, 205); X.lineWidth = 24; X.strokeStyle = 'rgba(255,255,255,.1)'; X.stroke();
  X.beginPath(); X.arc(0, 0, 205, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.12 * ease(p));
  X.lineWidth = 26; X.strokeStyle = '#ef4238'; X.stroke();
  X.restore();
  counter(640, 385, 12, p, 148, '#ff4d42', '', '%');
  bigText(640, 505, '≈ $2,000,000 MISSING', 34, '#ffe28a', 'center', 'Anton');
}, { push: [1.0, 1.07], focus: [640, 385] });

def('missing_two_million:bills_drift', c => {
  lf_desk(c.t);
  shade(0.36, '6,8,15');
  // Ghostly translucent bills & banded stacks floating away into darkness
  for (let i = 0; i < 10; i++) {
    const p = (c.t * 0.36 + i * 0.11) % 1;
    const x = 140 + i * 112 + Math.sin(c.t * 1.8 + i) * 32;
    const y = lerp(660, 80, p);
    const alpha = Math.sin(Math.PI * p) * 0.52;
    if (i % 3 === 0) {
      X.save(); X.globalAlpha = alpha;
      lf_billStack(x, y, 1.15, '#e8c448', 0.12);
      X.restore();
    } else {
      a4_strayBill(x, y, 1.25, Math.sin(c.t * 2.2 + i) * 0.5, alpha);
    }
  }
  lf_tag(640, 96, '~$2,000,000 VANISHED INTO THIN AIR', clamp(c.tc / 0.18), 32, '#c83b32');
}, { push: [1.0, 1.06], hand: 1.5 });

def('missing_two_million:missing_two_million_cut4', c => {
  lf_desk(c.t);
  // 13 miniature houses popping in cleanly row by row (7 top + 6 bottom)
  const startT = a4_wt(c, 'thirteen', 0.35);
  for (let i = 0; i < 13; i++) {
    const row = i < 7 ? 0 : 1;
    const col = row === 0 ? i : (i - 7);
    const x = row === 0 ? (190 + col * 150) : (265 + col * 150);
    const y = 335 + row * 170;
    const u = easeOutBack(clamp((c.t - (startT + i * 0.085)) / 0.25));
    if (u <= 0) continue;
    X.save(); X.translate(x, y); X.scale(u, u);
    // Faint dashed ghost ring around each missing house
    X.save(); X.setLineDash([6, 5]); circ(0, -8, 46); X.lineWidth = 2.5; X.strokeStyle = 'rgba(235,80,70,.65)'; X.stroke(); X.restore();
    lf_house(0, 10, 1.15, '#e8e0cc', '#b8423a');
    X.restore();
  }
  lf_tag(640, 96, '13 AVERAGE HOUSES NEVER FOUND', a4_u(c, 'houses', 0.35, 1.4), 34, '#c83b32');
}, { push: [1.0, 1.06] });

// --- 65. final_irony (5 cuts — VISUAL LEDGER CASCADE, ZERO BULLET SLIDES!) ---
def('final_irony:desk_top', c => {
  lf_dayDesk(c.t);
  X.save();
  lf_glide(c, [480, 390, 1.15], [760, 390, 1.05], 1.0);
  // 4-prop visual cascade across bright daytime desk: $17.3M cube -> $3.3M van -> $50K stack -> 24 CONVICTED
  const items = [
    [220, '$17.3M', () => lf_cashCube(-62, -52, 124, 96, 0.25)],
    [500, '$3.3M LEFT', () => lf_vanOpen(0, 48, 0.44, { open: true, cash: 0.7 })],
    [775, '$50K', () => lf_billStack(0, 0, 1.45, '#e8c448', 0.2)],
    [1045, '24 CONVICTED', () => { circ(0, 0, 56); fs('#c83b32', 3.5); bigText(0, 3, '24', 52, '#fff', 'center', 'Anton'); }],
  ];
  items.forEach(([x, lbl, fn], i) => {
    const u = easeOutBack(clamp((c.tc - i * 0.22) / 0.32));
    if (u <= 0) return;
    X.save(); X.translate(x, 385); X.scale(u, u); fn();
    rr(-86, 74, 172, 36, 6); fs('#182232', 2.5);
    bigText(0, 93, lbl, 22, '#f8f2dc', 'center', 'Anton'); X.restore();
    if (i < 3 && u > 0.6) line(x + 92, 385, x + 160, 385, 4, '#24344d');
  });
  X.restore();
}, { push: [1.0, 1.04] });

def('final_irony:final_irony_cut2', c => {
  const thudAt = a4_wt(c, 'seventeen', 0.28);
  const drop = ease(clamp((c.t - (thudAt - 0.18)) / 0.3));
  lf_shake(c, thudAt + 0.12, 14, 0.28);
  lf_desk(c.t);
  lf_cashCube(455, lerp(-160, 265, drop), 370, 245, 0.3);
  bigText(640, 392, '$17,300,000', 54, '#fff', 'center', 'Anton');
}, { push: [1.0, 1.07], focus: [640, 390] });

def('final_irony:line_2', c => {
  lf_desk(c.t);
  const roll = ease(clamp(c.tc / 0.35));
  lf_vanOpen(lerp(1080, 640, roll), 555, 1.08, { open: true, cash: 0.75 });
  // Full crisp scale by 0.15s at y = 85
  lf_tag(640, 85, '$3.3 MILLION LEFT IN THE VAN', clamp(c.tc / 0.15), 38, '#c83b32');
}, { push: [1.0, 1.07], focus: [640, 420] });

def('final_irony:line_3', c => {
  lf_desk(c.t);
  // Left: comically tiny single $50K stack + palm doodle; Right: 24 red dots popping on "two dozen"
  const sx = 390;
  lf_billStack(sx, 405, 1.9, '#e8c448', 0.22);
  bigText(sx, 505, '$50,000 TO MEXICO', 30, '#f2e6c8', 'center', 'Anton');
  const du = a4_u(c, 'two', 0.35, 2.2);
  if (du > 0) {
    for (let i = 0; i < 24; i++) {
      const col = i % 6, row = Math.floor(i / 6);
      const u = easeOutBack(clamp(du * 2.2 - i * 0.08));
      if (u <= 0) continue;
      X.save(); X.translate(755 + col * 62, 295 + row * 62); X.scale(u, u);
      circ(0, 0, 21); fs(i < 8 ? '#c83b32' : '#e8c448', 2.4); X.restore();
    }
    bigText(910, 548, '24 FEDERAL CONVICTIONS', 28, '#f08a84', 'center', 'Anton');
  }
}, { push: [1.0, 1.06] });

def('final_irony:final_irony_cut4', c => {
  const stampAt = a4_wt(c, 'convictions', 0.15);
  lf_shake(c, stampAt + 0.1, 15, 0.3);
  lf_dayDesk(c.t);
  // Callback to Act 1's 3-step kitchen paper napkin paired with skyscraper-length unrolling FINAL BALANCE receipt!
  X.save(); X.translate(435, 395); X.rotate(-0.04); X.scale(0.9, 0.9);
  X.fillStyle = 'rgba(0,0,0,.32)'; rr(-280, -188, 576, 392, 6); X.fill();
  rr(-288, -196, 576, 392, 6); fs('#f7f3e8', 3);
  bigText(0, -152, 'KITCHEN-TABLE PLAN', 30, '#3a4250', 'center', 'Hand');
  ['1. KEYS', '2. TRUCK', '3. MEXICO'].forEach((step, i) => {
    rr(-242 + i * 170, -104, 146, 86, 8); fs('#fff', 2.5);
    bigText(-169 + i * 170, -60, step, 22, INK, 'center', 'Anton');
  });
  bigText(-240, 142, 'HARDLY A STRONG RETURN', 24, '#7a2220', 'left', 'Hand');
  X.restore();
  // Heavy crimson 24 CONVICTED stamp in the clean open lower-right area of the card (below all 3 steps so they stay 100% readable!)
  stamp(535, 472, '24 CONVICTED', a4_u(c, 'convictions', 0.32, 0.08), '#c8241e', -0.09, 44);
  // Surreal Paper Billions unrolling final receipt shifted 30px left away from bottom-right coffee mug
  const rh = lerp(90, 560, ease(clamp(c.tc / 1.4)));
  lf_longReceipt(950, 90, rh, 'FINAL BALANCE', '24 CONVICTED');
}, { push: [1.0, 1.06], focus: [640, 395] });

// --- 66. closing_van (6 cuts — HAUNTING DAWN CALLBACK!) ---
def('closing_van:road_wide', c => {
  lf_road(c.t, { dawn: true });
  lf_vanOpen(640, 585, 1.1, { open: true, cash: 0 });
  // Single stray $20 bill drifting lazily across the empty tarmac in the morning wind
  const bx = lerp(495, 830, ease(c.u));
  const by = 626 + Math.sin(c.t * 3.6) * 14;
  a4_strayBill(bx, by, 1.05, Math.sin(c.t * 2.8) * 0.35, 0.96);
  // Tape lifted cleanly into the dawn sky above the van (y = 140)
  lf_tag(640, 140, 'JUST ACT NORMAL', clamp(c.tc / 0.15), 34, '#e8d6a0');
}, { push: [1.08, 1.0], focus: [640, 480] });

def('closing_van:closing_van_cut2', c => {
  lf_road(c.t, { dawn: true });
  X.save(); lf_cam(640, 495, 1.16);
  lf_vanOpen(640, 585, 1.12, { open: true, cash: 0 });
  a4_strayBill(lerp(760, 990, ease(c.u)), 618 + Math.cos(c.t * 3.8) * 12, 1.05, 0.25 + Math.sin(c.t * 3) * 0.25, 0.92);
  X.restore();
  lf_tag(350, 108, 'NO LOCK BROKEN', a4_u(c, 'hauls', 0.3, 0.08), 30);
  lf_tag(930, 108, 'NO GUN FIRED', a4_u(c, 'ton', 0.3, 0.7), 30);
}, { push: [1.0, 1.05] });

def('closing_van:van_open', c => {
  lf_road(c.t, { dawn: true });
  X.save();
  lf_cam(640, 455, 1.52);
  lf_vanOpen(640, 595, 1.12, { open: true, cash: 0 });
  // Ghostly dashed outline of the 1-ton cube vs tiny sedan trunk inside the empty dark bay
  X.save(); X.setLineDash([8, 6]); X.lineDashOffset = -c.t * 16;
  rr(524, 378, 232, 154, 6); X.lineWidth = 3; X.strokeStyle = 'rgba(110,235,145,.55)'; X.stroke();
  const tu = clamp(a4_u(c, 'trunk', 0.35, 2.7));
  if (tu > 0) {
    rr(588, 456, 104, 72, 5); X.lineWidth = 3.5; X.strokeStyle = 'rgba(255,215,105,.9)'; X.stroke();
    bigText(640, 494, 'TRUNK', 16, '#ffe28a', 'center', 'Anton');
  }
  X.restore();
  X.restore();
  lf_tag(640, 75, 'GRADE-SCHOOL MATH', a4_u(c, 'grade', 0.3, 0.08), 38);
}, { push: [1.0, 1.07], focus: [640, 460] });

def('closing_van:mansion_flash', c => {
  // Quick flash-cut to the loud Cramer Mountain mansion juxtaposed with the tiny double-wide trailer!
  lf_mansion(c.t);
  const tr = clamp(a4_u(c, 'trailer', 0.35, 1.3));
  if (tr > 0) {
    // Clean lower-right lawn away from the animated left-side lawn sprinkler
    X.save(); X.translate(1070, 605); X.scale(easeOutBack(tr), easeOutBack(tr));
    rr(-120, -48, 240, 62, 6); fs('#c9c5b4', 3);
    rr(-126, -56, 252, 12, 3); fs('#6c7482', 2.5);
    bigText(0, -16, 'OLD TRAILER', 18, INK, 'center', 'Anton');
    X.restore();
  }
}, { push: [1.0, 1.07], whipIn: 1 });

def('closing_van:closing_van_cut1', c => {
  lf_road(c.t, { dawn: true });
  const drop = ease(clamp(c.tc / 0.65));
  lf_cashPile(640, lerp(340, 545, drop), 16, 1.24, 0.32);
  // Soft rising golden dust/glint motes over the $14M pile
  for (let i = 0; i < 6; i++) {
    const p = (c.t * 0.7 + i / 6) % 1;
    glint(480 + i * 64, lerp(520, 310, p), 0.7 * Math.sin(Math.PI * p), c.t + i);
  }
  lf_tag(640, 98, '$14,000,000 IN YOUR LAP TONIGHT', a4_u(c, 'twenties', 0.3, 0.12), 34, '#2c7a44');
}, { push: [1.0, 1.06], whipIn: -1, focus: [640, 470] });

def('closing_van:tape_cu', c => {
  if (c.u >= 0.25) {
    lf_blackCard({ ...c, tc: Math.max(0, c.tc - c.dur * 0.25) }, 'How long could you...', 'just act normal?', 0.35);
    return;
  }
  lf_road(c.t, { dawn: true });
  lf_vanOpen(640, 585, 1.14, { open: true, cash: 0 });
  // Final lone $20 bill drifting right across dawn tarmac
  a4_strayBill(lerp(660, 1140, ease(c.u)), 634 + Math.sin(c.t * 3.2) * 14, 1.08, Math.sin(c.t * 2.5) * 0.4, 0.94);
}, { push: [1.06, 1.0], focus: [640, 440] });

// =====================================================================================================================
// 24 NOV 2026 — 14 NEW ANGLES (+ local sets: telephone pole, listening room, trailer phone wall, country road,
// mansion front steps, plane cabin, court seal wall, defence table) — prefix a4_
// =====================================================================================================================
const a4_spring = d => d <= 0 ? 0 : 1 - Math.exp(-6.5 * d) * Math.cos(13 * d);          // spring in (0 -> 1, overshoot)
const a4_kick = d => d <= 0 ? 1 : 1 + 0.12 * Math.exp(-10 * d) * Math.cos(22 * d);      // squash kick on impact
const a4_bl = (t, sd, eyes) => ((((t + sd) % 3.4) + 3.4) % 3.4) < 0.12 ? 'shut' : eyes; // blink for lf_bust (it has no blink of its own)
const a4_s = (c, word, fb) => a4_u(c, word, 1, fb);                                      // seconds since a spoken word (fallback: tc - fb)
const a4_wrap = (x, span = 1800, off = -260) => ((((x - off) % span) + span) % span) + off;
function a4_qpt(p0, p1, p2, u) { const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u; return [a * p0[0] + b * p1[0] + d * p2[0], a * p0[1] + b * p1[1] + d * p2[1]]; }
function a4_wire(x0, y0, x1, y1, sag, lw = 4, col = '#121319') {
  X.save(); X.lineCap = 'round'; X.strokeStyle = col; X.lineWidth = lw;
  X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); X.stroke(); X.restore();
}
function a4_bird(x, y, s, flap, t) {   // small dusk bird; flap 0 = perched
  X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 0, 13, 8); fs('#1a1b24', 2); circ(11, -6, 6); fs('#1a1b24', 2); poly([[16, -7], [23, -5], [16, -3]]); fs('#e0a040', 1);
  if (flap > 0) { const a = Math.sin(t * 26) * 0.9; for (const k of [-1, 1]) { X.save(); X.rotate(k * 0.2 - a * k); line(0, -2, -6, -24 * k * -1, 4, '#1a1b24'); X.restore(); } }
  else line(-12, 0, -22, 4, 4, '#1a1b24');
  X.restore();
}
function a4_clip(x, y, ang, jaw, s = 1) {   // red alligator clip; tips at x,y, body along ang
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  for (const k of [-1, 1]) {
    X.save(); X.translate(64, 0); X.rotate(k * jaw);
    poly([[-64, 0], [-6, k * 14], [44, k * 17], [44, k * 5], [-60, k * 1]]); fs('#d8322a', 2.5);
    for (let i = 0; i < 4; i++) line(-58 + i * 12, k * 2, -54 + i * 12, k * 7, 1.5, '#7a1410');
    X.restore();
  }
  circ(64, 0, 7); fs('#9aa0aa', 2);
  X.restore();
}

// --- warrant_signed:phone_line — CloseUp, low angle up a telephone pole at dusk; a red clip snaps onto the line on "every" ---
def('warrant_signed:phone_line', c => {
  const t = c.t, snapT = a4_wt(c, 'every', 0.62), dS = t - snapT, dPh = a4_s(c, 'phone', 0.9), dCall = a4_s(c, 'call', 1.3);
  const g = X.createLinearGradient(0, -200, 0, 780);
  g.addColorStop(0, '#141c38'); g.addColorStop(0.55, '#3d3a62'); g.addColorStop(1, '#c9785a');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 26; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7); circ(rnd(i + 3) * 1400 - 60, rnd(i * 5 + 1) * 300 - 120, 1.3 + rnd(i) * 1.2); fs(`rgba(255,248,220,${(0.3 + 0.5 * tw).toFixed(2)})`, 0); }
  circ(1150, 96, 30); fs('#f4ead0', 0); glow(1150, 96, 110, 'rgba(255,240,200,A)', 0.25);
  for (let i = 0; i < 3; i++) { const cx = a4_wrap(t * (12 + i * 5) + i * 560, 1900, -300); X.fillStyle = `rgba(28,24,50,${(0.5 - i * 0.1).toFixed(2)})`; ell(cx, 300 + i * 80, 230, 20); X.fill(); }
  // far pine ridge + one lit farmhouse window
  X.fillStyle = '#121626';
  for (let x = -220; x < W + 220; x += 46) { const h = 60 + rnd(x * 0.37 + 2) * 70; poly([[x, 780], [x + 24, 650 - h], [x + 48, 780]]); X.fill(); }
  rr(250, 664, 18, 14, 2); fs('#ffd27a', 1.5); glow(259, 671, 44, 'rgba(255,200,110,A)', 0.5 + 0.12 * Math.sin(t * 5));
  // the pole (low angle, close)
  const sway = Math.sin(t * 1.3) * 3;
  rr(712, -220, 56, 1020, 8); fs('#5a3e2a', 3.5);
  for (let y = -200; y < 780; y += 46) line(726 + (y % 92 ? 0 : 14), y, 728 + (y % 92 ? 0 : 14), y + 22, 2, 'rgba(0,0,0,.25)');
  for (const [sx, sy] of [[712, 470], [768, 545], [712, 620], [768, 695]]) { rr(sx - (sx < 740 ? 34 : 0), sy, 34, 9, 3); fs('#8a8f97', 2); }
  rr(700, 330, 80, 96, 6); fs('#7d838e', 3); line(712, 360, 768, 360, 2, 'rgba(0,0,0,.3)'); circ(740, 395, 6); fs('#c9a24a', 2);
  line(740, 300, 600, 246, 6, '#3d3f46'); line(740, 300, 880, 246, 6, '#3d3f46');
  rr(360, 214, 760, 32, 5); fs('#6a4a32', 3.5);
  const ins = [430, 560, 920, 1050];
  a4_wire(-220, 150, 430, 192, 26 + sway, 4); a4_wire(-220, 196, 560, 192, 30 - sway, 4);
  a4_wire(1050, 192, W + 220, 150, 24 - sway, 4); a4_wire(920, 192, W + 220, 230, 30 + sway * 0.6, 4);
  // drop cable to the house (the target line) — it jiggles when the clip bites
  const jig = dS > 0 ? Math.exp(-5 * dS) * Math.sin(dS * 30) * 16 : 0;
  const P0 = [920, 200], C1 = [1000 + jig, 520 - jig * 0.5], P2 = [1420, 790];
  X.save(); X.lineCap = 'round'; X.strokeStyle = '#111218'; X.lineWidth = 7; X.beginPath(); X.moveTo(P0[0], P0[1]); X.quadraticCurveTo(C1[0], C1[1], P2[0], P2[1]); X.stroke(); X.restore();
  ins.forEach(ix => { rr(ix - 4, 196, 8, 22, 2); fs('#5c5f66', 2); X.beginPath(); X.moveTo(ix - 16, 204); X.quadraticCurveTo(ix, 168, ix + 16, 204); X.closePath(); fs('#5fae98', 2.5); circ(ix - 5, 190, 3); fs('rgba(255,255,255,.6)', 0); });
  // perched bird takes off at the snap
  { const fl = clamp(dS / 0.9), bx = lerp(150, -120, ease(fl)), by = lerp(176, -40, fl) + (fl > 0 ? Math.sin(t * 9) * 6 : 0);
    if (fl < 1) a4_bird(bx, by, 1.3, fl > 0 ? 1 : 0, t); }
  // masking tape on the drop line (world text)
  const tp = a4_qpt(P0, C1, P2, 0.5); tag(tp[0] - 30, tp[1] - 40, 'CHAMBERS LINE', dPh / 0.3, 22);
  // the clip: carried in by an unnamed gloved hand, jaws bite the cable on "every"
  const uP = 0.3, P = a4_qpt(P0, C1, P2, uP), th = -0.45;
  const reach = ease(clamp((t - (snapT - 0.72)) / 0.72));
  const cx = lerp(1420, P[0], reach), cy = lerp(300, P[1], reach);
  const jaw = dS > 0 ? Math.max(0, 0.06 * Math.exp(-9 * dS) * Math.cos(dS * 40)) : 0.5;
  // lead from the clip back to the listening van (off frame)
  const L0 = [cx + Math.cos(th) * 108, cy + Math.sin(th) * 108];
  X.save(); X.lineCap = 'round'; X.strokeStyle = '#1b1c22'; X.lineWidth = 5; X.beginPath(); X.moveTo(L0[0], L0[1]); X.quadraticCurveTo(L0[0] + 150, L0[1] + 230, 1500, 650); X.stroke(); X.restore();
  if (dCall > 0 || dS > 0.35) for (let k = 0; k < 4; k++) {   // voice pulses running down the lead
    const pu = (Math.max(0, dS - 0.3) * 1.4 + k / 4) % 1, pp = a4_qpt(L0, [L0[0] + 150, L0[1] + 230], [1500, 650], pu);
    glow(pp[0], pp[1], 22, 'rgba(110,255,150,A)', 0.7); circ(pp[0], pp[1], 5); fs('#8dffad', 1.5);
  }
  a4_clip(cx, cy, th, jaw, 1.05);
  if (dS > 0 && dS < 0.3) { const k = dS / 0.3; for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3; line(P[0] + Math.cos(a) * (8 + k * 20), P[1] + Math.sin(a) * (8 + k * 20), P[0] + Math.cos(a) * (14 + k * 34), P[1] + Math.sin(a) * (14 + k * 34), 3.5 * (1 - k), '#ffe68a'); } glow(P[0], P[1], 60, 'rgba(255,230,140,A)', 0.8 * (1 - k)); }
  const away = clamp((dS - 0.3) / 0.45);
  const hx = cx + Math.cos(th) * 100 + Math.cos(th) * 420 * ease(away), hy = cy + Math.sin(th) * 100 + Math.sin(th) * 420 * ease(away) + away * 160;
  if (away < 1) lf_hand(hx, hy, th - Math.PI / 2, 0.62, '#222836', '#eef0f4', '#3a2c22');
}, { push: [1.0, 1.035], focus: [960, 380], hand: 1.6 });

// --- wiretap_on:listen_room — Wide, FBI listening room at night; desk lamp clicks on over the waiting reels on "investigators" ---
function a4_listenRoom(t, lamp) {
  X.save(); X.translate(640, 500); X.scale(0.78, 0.78); X.translate(-640, -500);
  lf_fbi(t);
  for (const [px, py, r] of [[300, 160, -0.05], [480, 150, 0.04], [800, 150, -0.03], [970, 170, 0.05], [640, 320, 0.02], [400, 330, -0.04]]) {
    X.save(); X.translate(px, py); X.rotate(r); X.fillStyle = 'rgba(0,0,0,.3)'; rr(-56, -40, 120, 88, 3); X.fill(); rr(-60, -44, 120, 88, 3); fs('#f4efe0', 2); rr(-50, -36, 100, 52, 2); fs('#2d3748', 1.5); X.restore();
    circ(px, py - 40, 6); fs('#e0362e', 1.5);
  }
  X.save(); X.strokeStyle = '#d83a32'; X.lineWidth = 3; X.beginPath(); X.moveTo(300, 120); X.quadraticCurveTo(470, 170, 640, 280); X.quadraticCurveTo(810, 170, 970, 130); X.stroke(); X.restore();
  X.restore();
  // night window with blinds (left wall) + passing headlight sweep
  rr(28, 120, 196, 250, 4); fs('#0b1426', 4);
  skylineClip: { X.save(); rr(30, 122, 192, 246, 3); X.clip(); skyline(368, '#141d30', 7, 0.35); const hs = a4_wrap(t * 260, 900, -300); X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = 'rgba(255,240,200,.25)'; X.fillRect(hs, 120, 60, 260); X.restore(); X.restore(); }
  for (let y = 128; y < 366; y += 17) { rr(32, y, 188, 8, 2); fs('rgba(150,165,190,.55)', 0); }
  rr(22, 366, 208, 12, 3); fs('#4a4e58', 2);
  { const hs = a4_wrap(t * 260, 900, -300); if (hs > -60 && hs < 260) { X.save(); X.globalCompositeOperation = 'lighter'; poly([[224, 150], [224, 360], [620 + hs, 470], [520 + hs, 120]]); X.fillStyle = 'rgba(255,236,190,.05)'; X.fill(); X.restore(); } }
  // wall clock with sweeping second hand, door with light under it
  clock(1186, 122, 32, 11, 52 + (t * 0.5) % 8); { const a = t * Math.PI * 2 / 60 * 6 - Math.PI / 2; line(1186, 122, 1186 + Math.cos(a) * 26, 122 + Math.sin(a) * 26, 1.5, '#c0392b'); }
  rr(1104, 250, 128, 252, 3); fs('#34302c', 3); circ(1120, 380, 5); fs('#c9a24a', 1.5); rr(1104, 496, 128, 6, 1); fs('rgba(255,220,150,.6)', 0);
  if (typeof lf_listenLifeBack === 'function') lf_listenLifeBack(t);   // 25 Nov life: sleeping agent under the window (angles/life/fbi_listen.js)
}
// the listening-room desk, shared by every wiretap_on angle (world coords = the listen_room wide)
function a4_headphones(x, y, r = 34) {
  X.save(); X.translate(x, y); X.beginPath(); X.arc(0, 0, r, Math.PI, 0); X.lineWidth = 7; X.strokeStyle = '#22262e'; X.stroke();
  rr(-r - 10, -6, 20, 22 + (r - 34) * 0.4, 6); fs('#303644', 2.5); rr(r - 10, -6, 20, 22 + (r - 34) * 0.4, 6); fs('#303644', 2.5); X.restore();
}
function a4_listenDesk(t, on, o = {}) {
  rr(110, 625, 1060, 24, 5); fs('#5a4636', 3.5); rr(126, 649, 1028, 140, 4); fs('#3e3128', 3);
  for (const dx of [300, 640, 980]) line(dx, 660, dx, 760, 2, 'rgba(0,0,0,.3)');
  lf_reels(560, 558, o.reel ?? t * 0.35, 0.62);
  if (o.rec > 0) { const k = easeOutBack(clamp(o.rec)); X.save(); X.translate(560 + 120 * 0.62, 558 + 72 * 0.62); X.scale(k, k); circ(0, 0, 7); fs('#ff3a2f', 2); X.restore(); glow(560 + 120 * 0.62, 558 + 72 * 0.62, 30, 'rgba(255,60,45,A)', 0.6 * clamp(o.rec)); }
  // headphones laid out and waiting
  if (o.phones) a4_headphones(770, 612);
  if (o.mug) mug(1010, 622, 0.5, '');
  for (let i = 0; i < 3; i++) { rr(850 + i * 4, 610 - i * 6, 110, 14, 2); fs('#f2df82', 2); }
  deskLamp(330, 625, 0.95, on > 0 ? 1 : 0);
  if (on > 0) { glow(350, 540, 300, 'rgba(255,214,140,A)', 0.3 * on); lf_dust(t, 10); }
  if (typeof lf_listenLifeFront === 'function') lf_listenLifeFront(t, on, o.lampAge ?? 99);   // 25 Nov life: desk fan + moth at the lamp
}
def('wiretap_on:listen_room', c => {
  const t = c.t, dL = a4_s(c, 'investigators', 0.37);
  const on = dL > 0 ? (dL < 0.16 ? (Math.floor(dL * 40) % 2 ? 0.4 : 1) : 1) : 0;
  a4_listenRoom(t, on);
  // unnamed agent walks in from the door carrying a coffee, then stops behind the desk
  const wk = clamp(c.tc / 1.25), ax = lerp(1150, 900, ease(wk));
  shadowAt(ax, 707, 96);
  lf_fbiAgent({ x: ax, y: 705, s: 1.0, face: -1, walk: wk < 1 ? 1 : 0, pose: 'carry', t, eyes: on > 0 ? 'dot' : 'down',
    hold: (hx, hy) => { mug(hx - 4, hy + 22, 0.5, ''); const st = (t * 0.8) % 1; X.save(); X.globalAlpha = 0.5 * (1 - st); line(hx, hy - 10 - st * 30, hx + Math.sin(t * 4) * 4, hy - 26 - st * 30, 2, '#d8dde6'); X.restore(); } });
  // the long desk (drawn after the agent: he stands behind it)
  a4_listenDesk(t, on, { reel: t * 0.35, phones: true, lampAge: dL });
  shade(on > 0 ? 0.08 : 0.34, '4,6,14');
  if (on > 0) glow(372, 516, 60, 'rgba(255,230,160,A)', 0.7 * on);
}, { push: [1.0, 1.03], focus: [620, 470], cam: c => ({ x: lerp(14, -10, ease(c.u)) }) });

// --- dark_turn:chambers_cold — CloseUp, Chambers half in shadow by the trailer wall phone, jaw set ---
def('dark_turn:chambers_cold', c => {
  const t = c.t, dNo = a4_s(c, 'no', 1.18), turn = dNo > 0;
  X.fillStyle = '#2a1d14'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let x = -200; x < W + 200; x += 64) { line(x + 62, -200, x + 62, 920, 3, '#1c130c'); line(x + 22, -200, x + 25, 920, 1.5, 'rgba(0,0,0,.22)'); }
  // window with blinds (right) — cold moonlight
  rr(880, 80, 300, 270, 4); fs('#0c1628', 4);
  for (let y = 90; y < 345; y += 18) { rr(884, y, 292, 10, 2); fs('#6f7d92', 1); }
  // blind stripes across the wall and face (a passing car slides them)
  const sw = Math.sin(t * 0.7) * 50 - 110 * ease(clamp(dNo / 0.7));
  X.save(); X.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) { poly([[880, 110 + i * 40], [880, 122 + i * 40], [120 + sw, 330 + i * 70], [120 + sw, 300 + i * 70]]); X.fillStyle = 'rgba(170,200,255,.07)'; X.fill(); }
  X.restore();
  // beige wall phone + coiled cord to the handset at his ear
  rr(196, 238, 88, 140, 12); fs('#d8cdb4', 3);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { rr(214 + k * 20, 276 + r * 20, 14, 12, 3); fs('#efe7d4', 1.2); }
  rr(214, 248, 52, 14, 4); fs('#b9ae95', 1.5);
  const bx = 600, by = 402, bs = 1.95, br = Math.sin(t * 2.2) * 2.5 * bs;
  const hs = [bx - 62 * bs, by - 6 * bs + br];
  X.save(); X.strokeStyle = '#cfc4aa'; X.lineWidth = 4; X.beginPath();
  for (let i = 0; i <= 60; i++) { const u = i / 60, p = a4_qpt([240, 378], [330, 640 + Math.sin(t * 1.4) * 10], hs, u), off = Math.sin(u * 70) * 9; i ? X.lineTo(p[0] + off, p[1] + off * 0.4) : X.moveTo(p[0], p[1]); }
  X.stroke(); X.restore();
  lf_bust(bx, by, bs, LF_CAST.steveRich, {
    face: turn ? 1 : -1, eyes: turn ? 'sly' : a4_bl(t, 0.7, 'dot'), mouth: 'frown', light: 0, t,
    arms: sh => { line(-44, sh, -56, -24, 8, INK); rr(-74, -64, 24, 58, 7); fs('#cbbf9f', 2.5); circ(-56, -24, 12); fs(LF_CAST.steveRich.skin, 2.5); }
  });
  // the shadow slides across his face as the line goes cold
  const edge = lerp(470, 600, ease(clamp(dNo / 0.45)));
  poly([[-200, -200], [edge + 40, -200], [edge - 20, 920], [-200, 920]]); X.fillStyle = 'rgba(4,6,14,.58)'; X.fill();
  shade(0.12, '10,20,45');
}, { push: [1.0, 1.035], hand: 2.4, cam: c => ({ rot: -0.018 }), focus: [590, 360] });

// --- nc_raids:sedans_road — Wide, NEW PLACE: sunny country road; three dark sedans race toward Cramer Mountain ---
function a4_countryRoad(t, pan) {
  const g = X.createLinearGradient(0, -200, 0, 520); g.addColorStop(0, '#4fa6e8'); g.addColorStop(1, '#d6eefa');
  X.fillStyle = g; X.fillRect(-200, -200, W + 400, 760);
  circ(1070 - pan * 0.03, 104, 38); fs('#fff2a0', 0); glow(1070 - pan * 0.03, 104, 110, 'rgba(255,240,150,A)', 0.4);
  for (let i = 0; i < 4; i++) { const cx = a4_wrap(i * 470 - pan * 0.08 + t * 10), cy = 90 + (i % 2) * 60; X.save(); X.translate(cx, cy); circ(0, 0, 26); fs('#fff', 0); circ(-26, 8, 20); fs('#fff', 0); circ(28, 8, 20); fs('#fff', 0); X.restore(); }
  X.fillStyle = '#8ab79a'; for (let i = 0; i < 8; i++) { ell(a4_wrap(i * 260 - pan * 0.15, 2080, -300), 452, 240, 92); X.fill(); }
  X.fillStyle = '#63a660'; for (let i = 0; i < 7; i++) { ell(a4_wrap(i * 300 + 120 - pan * 0.35, 2100, -300), 484, 260, 70); X.fill(); }
  { const bx = 900 - pan * 0.35; if (bx > -300 && bx < 1500) { rr(bx, 384, 130, 96, 4); fs('#b8433a', 3); poly([[bx - 10, 388], [bx + 65, 336], [bx + 140, 388]]); fs('#7a2a24', 3); rr(bx + 44, 420, 42, 60, 3); fs('#5a1f1a', 2); line(bx + 44, 420, bx + 86, 480, 2, '#f1e6c8'); line(bx + 86, 420, bx + 44, 480, 2, '#f1e6c8');
      rr(bx + 150, 340, 46, 140, 20); fs('#c9c2b0', 3); X.beginPath(); X.arc(bx + 173, 342, 23, Math.PI, 0); fs('#8a8f97', 2.5); } }
  X.fillStyle = '#58a053'; X.fillRect(-200, 478, W + 400, 50);
  for (let i = 0; i < 16; i++) { const tx = a4_wrap(i * 120 - pan * 0.7, 1920, -300); rr(tx - 5, 470, 10, 40, 2); fs('#6b4a2e', 2); circ(tx, 462, 30 + (i % 3) * 6); fs(i % 2 ? '#3f8f4f' : '#4c9d52', 2.5); }
  X.fillStyle = '#3b404b'; X.fillRect(-200, 520, W + 400, 92); line(-200, 520, W + 200, 520, 4, INK); line(-200, 612, W + 200, 612, 4, INK);
  X.fillStyle = '#4a505c'; X.fillRect(-200, 520, W + 400, 8);
  for (let i = 0; i < 26; i++) { const dx = a4_wrap(i * 90 - pan, 2340, -300); rr(dx, 563, 50, 6, 2); fs('#e8c448', 0); }
  X.fillStyle = '#5fae5a'; X.fillRect(-200, 612, W + 400, 320);
  for (let i = 0; i < 40; i++) { const fx = a4_wrap(i * 61 - pan * 1.25, 2440, -300), fy = 630 + rnd(i) * 80; line(fx, fy, fx + Math.sin(t * 2 + i) * 3, fy - 12, 2, '#3f8f4f'); circ(fx + Math.sin(t * 2 + i) * 3, fy - 13, 3); fs(i % 3 ? '#f4e46a' : '#f2a0c0', 1); }
  { const sx = 1180 - pan * 1.0; if (sx > -200 && sx < 1500) { rr(sx - 4, 430, 8, 92, 2); fs('#7d838e', 2); rr(sx - 92, 400, 184, 50, 6); fs('#2e7d4a', 3); bigText(sx - 6, 426, 'CRAMER MOUNTAIN', 18, '#fff', 'center', 'Anton'); poly([[sx + 70, 416], [sx + 86, 425], [sx + 70, 434]]); fs('#fff', 0); } }
}
def('nc_raids:sedans_road', c => {
  const t = c.t, p = clamp(c.tc / c.dur), pan = lerp(0, 760, p), dRoll = a4_s(c, 'roll', 0.99);
  a4_countryRoad(t, pan);
  // startled birds burst out of the tree line as the convoy passes
  if (dRoll > 0) for (let i = 0; i < 5; i++) { const k = clamp(dRoll / 1.1); a4_bird(620 + i * 46 - pan * 0.7 + 532 + k * 160, 450 - k * (180 + i * 30) + Math.sin(t * 8 + i) * 6, 0.9, 1, t + i); }
  const carX = i => lerp(-70, 1180, p) - 270 * i;
  for (let i = 2; i >= 0; i--) {   // dust + speed lines first, so they never draw over the car behind
    const x = carX(i), y = 596;
    for (let k = 0; k < 4; k++) { const q = (t * 3 + k / 4 + i * 0.3) % 1; circ(x - 104 - q * 60, y - 14 - q * 22, 7 + q * 16); fs(`rgba(214,200,170,${(0.45 * (1 - q)).toFixed(2)})`, 0); }
    for (let k = 0; k < 2; k++) line(x - 108 - k * 10, y - 70 - k * 16, x - 150 - k * 14, y - 70 - k * 16, 3, 'rgba(255,255,255,.6)');
  }
  for (let i = 2; i >= 0; i--) {
    const x = carX(i), y = 596 + Math.sin(t * 22 + i * 2) * 1.3, s = 1.12;
    shadowAt(x, y + 2, 210, 0.38);
    car(x, y, s, 1, '#1d2432');
    wheel(x - 55 * s, y - 24 * s, 16 * s, -t * 20); wheel(x + 55 * s, y - 24 * s, 16 * s, -t * 20);
    rr(x + 94 * s, y - 52 * s, 8, 10, 2); fs('#fff6c8', 1.5);
    const red = Math.sin(t * 12 + i) > 0; glow(x + 10, y - 96 * s, 40, red ? 'rgba(255,50,50,A)' : 'rgba(50,130,255,A)', 0.9); rr(x - 2, y - 104 * s, 24, 7, 2); fs(red ? '#ff4a40' : '#4a8cff', 1.5);
  }
  // split-rail fence rushing by in the foreground
  for (let i = 0; i < 12; i++) { const fx = a4_wrap(i * 160 - pan * 1.7, 1920, -300); rr(fx - 7, 650, 14, 90, 3); fs('#7a5636', 2.5); }
  line(-200, 668, W + 200, 662, 7, '#8a6442'); line(-200, 700, W + 200, 694, 7, '#8a6442');
}, { push: [1.0, 1.03], whipIn: -1, hand: 1.6, focus: [640, 520] });

// --- nc_raids:arrest_mid — Medium, officers lead Chambers down the mansion's brick front steps ---
function a4_stairY(x) { if (x >= 520) return 480; const k = (520 - x) / 60, i = Math.floor(k); return 480 + 60 * Math.min(3, i + ease(clamp((k - i) / 0.35))); }
function a4_frontSteps(t) {
  X.fillStyle = '#b85244'; X.fillRect(-200, -200, W + 400, 700);
  for (let r = 0; r < 26; r++) { const y = -200 + r * 26; line(-200, y, W + 200, y, 1.5, 'rgba(70,20,15,.35)'); for (let k = 0; k < 40; k++) { const x = -200 + k * 56 + (r % 2) * 28; line(x, y, x, y + 26, 1.5, 'rgba(70,20,15,.25)'); } }
  rr(680, 160, 150, 320, 4); fs('#2a1a12', 3.5); glow(755, 360, 160, 'rgba(255,214,150,A)', 0.35); rr(690, 172, 130, 308, 3); fs('#2e2018', 0); rr(690, 400, 130, 80, 0); fs('#4a3626', 0);
  { const g2 = X.createRadialGradient(755, 330, 10, 755, 330, 150); g2.addColorStop(0, 'rgba(255,214,150,.35)'); g2.addColorStop(1, 'rgba(255,214,150,0)'); X.fillStyle = g2; X.fillRect(690, 172, 130, 308); }
  poly([[830, 160], [880, 150], [880, 490], [830, 480]]); fs('#5c3824', 3); circ(866, 330, 5); fs('#c9a24a', 1.5);
  rr(664, 140, 182, 24, 3); fs('#f4efe2', 2.5);
  for (const wx of [960, 1140]) { rr(wx, 200, 110, 150, 4); fs('#d2eeff', 3); line(wx + 55, 200, wx + 55, 350, 2.5); line(wx, 275, wx + 110, 275, 2.5); }
  for (const cx of [560, 930]) { rr(cx, -200, 40, 680, 4); fs('#faf8f2', 3); line(cx + 12, -200, cx + 12, 480, 2, 'rgba(0,0,0,.12)'); }
  // lawn + hedges behind the side steps
  X.fillStyle = '#52b858'; X.fillRect(-200, 480, 720, 450); X.fillRect(-200, 660, W + 400, 300);
  for (const hx of [60, 160, 260, 360]) { circ(hx, 560, 48); fs('#358c3e', 2.5); }
  // porch slab + side steps
  rr(520, 480, 960, 200, 2); fs('#a0463a', 3.5); rr(512, 474, 976, 14, 3); fs('#d8d2c4', 2.5);
  rr(460, 540, 64, 140, 2); fs('#a84c40', 3); rr(454, 534, 72, 12, 3); fs('#d8d2c4', 2);
  rr(400, 600, 64, 80, 2); fs('#a84c40', 3); rr(394, 594, 72, 12, 3); fs('#d8d2c4', 2);
  X.fillStyle = '#c27d62'; X.fillRect(-200, 676, W + 400, 300); line(-200, 676, W + 200, 676, 3, INK);
}
def('nc_raids:arrest_mid', c => {
  const t = c.t, dA = a4_s(c, 'arrest', 0.48), dCh = a4_s(c, 'chambers', 0.94), dMi = a4_s(c, 'michelle', 2.22);
  a4_frontSteps(t);
  const red = Math.sin(t * 9.5) > 0; glow(300, 300, 380, red ? 'rgba(255,45,45,A)' : 'rgba(45,125,255,A)', 0.28);
  // Michelle steps out of the doorway with a second officer on "Michelle"
  if (dMi > -0.1) { const k = ease(clamp((dMi + 0.1) / 1.1)), mx = lerp(780, 690, k);
    lf_officer({ x: mx + 92, y: 480, s: 0.9, face: -1, walk: k < 1 ? 1 : 0, t: t + 3 });
    lf_michelle({ x: mx, y: 480, s: 0.9, face: -1, walk: k < 1 ? 1 : 0, eyes: 'worry', mouth: 'frown', t: t + 1 });
    lf_tag(mx, 196, 'MICHELLE', dMi / 0.3, 22); }
  // the walk: officer leads, Chambers in the middle, agent behind with a hand on his arm
  const go = ease(clamp(dA / 2.35)), sx = lerp(690, 330, go), lx = lerp(560, 190, ease(clamp((dA + 0.2) / 2.3))), ax = sx + 96;
  const moving = dA > 0 && go < 0.995;
  const yS = a4_stairY(sx), yL = a4_stairY(lx), yA = a4_stairY(ax);
  for (const [x, y] of [[ax, yA], [sx, yS], [lx, yL]]) shadowAt(x, y + 2, 92, 0.3);
  lf_fbiAgent({ x: ax, y: yA, s: 0.92, face: -1, walk: moving ? 1 : 0, t: t + 2 });
  lf_steve({ x: sx, y: yS, s: 0.92, face: -1, rich: true, walk: moving ? 1 : 0, eyes: dCh > 0 ? 'down' : 'worry', mouth: 'frown', t });
  { const shx = ax - 22, shy = yA - 128, ex = sx + 26, ey = yS - 104; line(shx, shy, ex, ey, 5, INK); mitten(ex, ey, SKIN); }
  lf_officer({ x: lx, y: yL, s: 0.92, face: -1, walk: dA > -0.2 && lx > 195 ? 1 : 0, t: t + 4 });
  lf_tag(sx, yS - 290, 'CHAMBERS', dCh / 0.3, 22);
  // the lawn sprinkler keeps ticking in the foreground (pure picture)
  const sp = Math.sin(t * 3.5) * 0.7; X.strokeStyle = 'rgba(200,242,255,.85)'; X.lineWidth = 3;
  for (let i = -2; i <= 2; i++) { X.beginPath(); X.moveTo(110, 708); X.quadraticCurveTo(110 + (sp + i * 0.18) * 120, 610, 110 + (sp + i * 0.18) * 230, 700); X.stroke(); }
  rr(100, 700, 20, 14, 3); fs('#4a5568', 2);
  a4_sirenOverlay(t, 0.12);
}, { push: [1.0, 1.035], hand: 1.8, focus: [500, 430], cam: c => ({ x: lerp(-20, 30, ease(c.u)) }) });

// --- flight_north:plane_window — CloseUp, NEW PLACE: plane cabin; Ghantt between two unnamed agents, by the window ---
const a4_GHANTT_PLAIN = Object.assign({}, LF_CAST.ghantt, { col: '#cbb692', col2: '#f4efe2', tie: '', badge: '' });
function a4_planeCabin(t, bank) {
  X.fillStyle = '#ddd6c6'; X.fillRect(-200, -200, W + 400, H + 400);
  rr(-200, -200, W + 400, 330, 0); fs('#c9cdd5', 0);
  for (let x = -200; x < W + 200; x += 210) { rr(x + 6, 40, 198, 82, 10); fs('#d6dae1', 2.5); rr(x + 90, 98, 30, 8, 3); fs('#9aa0aa', 1.5); }
  line(-200, 128, W + 200, 128, 4, '#9aa0aa');
  // side wall at left with two oval windows; clouds stream past, tilted by the bank
  poly([[-200, 128], [250, 128], [250, 620], [-200, 760]]); fs('#e8e2d4', 3);
  for (const [wx, wy, ws] of [[80, 300, 1.2], [205, 286, 0.95]]) {
    X.save(); X.translate(wx, wy); X.scale(ws * 0.7, ws);
    ell(0, 0, 54, 78); fs('#c8c2b2', 3); X.save(); ell(0, 0, 44, 66); X.clip();
    X.rotate(bank * 3); const g = X.createLinearGradient(0, -70, 0, 70); g.addColorStop(0, '#5aa8e8'); g.addColorStop(1, '#cfe8fb'); X.fillStyle = g; X.fillRect(-90, -90, 180, 180);
    for (let i = 0; i < 4; i++) { const cx = a4_wrap(-t * 160 + i * 70 + wx, 300, -150); ell(cx, -20 + i * 18, 34, 12); X.fillStyle = 'rgba(255,255,255,.9)'; X.fill(); }
    X.restore(); ell(0, 0, 44, 66); fs(null, 3); rr(-40, -66, 80, 20, 6); fs('#efe9db', 2);
    X.restore();
  }
}
def('flight_north:plane_window', c => {
  const t = c.t, dFly = a4_s(c, 'fly', 0.75), bank = -0.022 * ease(clamp(dFly / 0.9));
  const vib = Math.sin(t * 61) * 0.6;
  X.save(); X.translate(0, vib);
  a4_planeCabin(t, bank);
  // seat-belt sign dings on as the plane banks north
  const ding = clamp(dFly / 0.25);
  rr(600, 128, 80, 28, 6); fs('#2a2e36', 2.5);
  if (dFly > 0) { glow(640, 142, 50, 'rgba(255,220,120,A)', 0.6 * (dFly < 0.6 ? 1 : 0.6)); X.save(); X.translate(640, 140); X.scale(0.8, 0.8); X.scale(easeOutBack(ding), easeOutBack(ding)); circ(-10, -2, 5); fs('#ffe08a', 0); rr(-14, 4, 8, 10, 2); fs('#ffe08a', 0); rr(2, 0, 18, 6, 3); fs('#ffe08a', 0); X.restore(); }
  else { circ(630, 141, 4); fs('#5a5a50', 0); }
  // seat backs
  for (const sx of [410, 660, 910]) { rr(sx - 100, 160, 200, 520, 44); fs('#2d4c7c', 3.5); rr(sx - 72, 176, 144, 58, 14); fs('#f2efe6', 2); }
  // three seated passengers: agent — Ghantt — agent
  const look = dFly > 0.4 ? -1 : 1;
  lf_bust(410, 365, 1.3, LF_CAST.fbi, { face: 1, shades: 1, mouth: '', t: t + 0.6 });
  lf_bust(910, 365, 1.3, LF_CAST.fbi, { face: -1, eyes: a4_bl(t, 1.9, 'dot'), mouth: '', t: t + 1.7 });
  lf_bust(660, 372, 1.3, a4_GHANTT_PLAIN, { face: look, eyes: a4_bl(t, 0.3, dFly > 0.4 ? 'down' : 'worry'), mouth: 'frown', sweat: dFly > 0.4, t });
  // armrests + the row in front (foreground)
  for (const ax of [535, 785]) { rr(ax - 14, 540, 28, 80, 8); fs('#3a3f4a', 2.5); }
  for (const fx of [410, 660, 910]) { rr(fx - 120, 612, 240, 200, 40); fs('#22385e', 3.5); rr(fx - 76, 640, 152, 46, 6); fs('#3a3f4a', 2); }
  X.restore();
}, { push: [1.0, 1.035], focus: [660, 360], hand: 1.5, whipIn: 1, cam: c => ({ rot: -0.022 * ease(clamp(a4_s(c, 'fly', 0.75) / 0.9)) }) });

// --- flight_north:photo_tear — CloseUp, a crew snapshot tears down the middle on "reason" ---
function a4_snapshot(t) {   // crew photo contents in local coords (photo 520 x 380, image area 480 x 290 at top)
  rr(-260, -190, 520, 380, 4); fs('#f6f2e6', 3);
  X.save(); rr(-240, -170, 480, 290, 2); X.clip();
  const g = X.createLinearGradient(0, -170, 0, 120); g.addColorStop(0, '#8cc6ee'); g.addColorStop(1, '#e8d9b8'); X.fillStyle = g; X.fillRect(-240, -170, 480, 290);
  X.fillStyle = '#6aa865'; X.fillRect(-240, 60, 480, 70);
  lf_bust(-150, -20, 0.95, LF_CAST.kelly, { face: 1, mouth: 'smile', t });
  lf_bust(-50, -26, 1.0, LF_CAST.ghantt, { face: 1, mouth: 'smile', t: t + 1 });
  lf_bust(140, -24, 1.0, LF_CAST.steve, { face: -1, mouth: 'smile', t: t + 2 });
  X.restore(); rr(-240, -170, 480, 290, 2); fs(null, 2);
  bigText(-180, 160, 'THE CREW', 22, '#3a4250', 'left', 'Hand');
}
function a4_tearPath(k) { const pts = []; for (let i = 0; i <= 16; i++) { const y = -192 + i * 24; pts.push([40 + (i % 2 ? 9 : -9) + Math.sin(i * 2.3) * 5, y]); } return pts; }
def('flight_north:photo_tear', c => {
  const t = c.t, dR = a4_s(c, 'reason', 0.05), dG = a4_s(c, 'ghantt', 1.27), dP = a4_s(c, 'guilty', 2.4);
  const rip = ease(clamp((dR - 0.2) / 0.5)), split = ease(clamp((dR - 0.7) / 0.6));
  lf_shake(c, c.t - dR + 0.7, 12, 0.25);
  lf_desk(t);
  // a cassette turning on the interview table corner (callback to the tape)
  X.save(); X.translate(1110, 110); X.rotate(0.12); rr(-80, -50, 160, 100, 8); fs('#22262e', 3); for (const rx of [-34, 34]) { X.save(); X.translate(rx, 0); X.rotate(t * 3); circ(0, 0, 18); fs('#e6e2d8', 2); line(-12, 0, 12, 0, 3, '#22262e'); X.restore(); } X.restore();
  const tp = a4_tearPath();
  const hingeY = lerp(-192, 192, rip);
  for (const side of [-1, 1]) {
    X.save();
    const gU = ease(clamp(dG / 0.8));
    const ang = side * (0.08 * rip + 0.08 * split) + (side > 0 ? 0.12 * gU : 0.06 * gU);
    const dx = side * (split * 90 + (side > 0 ? gU * 40 : -gU * 60)), dy = side > 0 ? gU * 70 : -gU * 10;
    X.translate(640 + dx, 370 + dy); X.translate(40, hingeY); X.rotate(ang); X.translate(-40, -hingeY);
    // clip to this side of the tear (above the hinge the tear is open; below it the photo is still whole)
    X.beginPath();
    if (side < 0) { X.moveTo(-300, -220); tp.forEach(([x, y]) => X.lineTo(y <= hingeY ? x : 40, y)); X.lineTo(40, 230); X.lineTo(-300, 230); }
    else { X.moveTo(300, -220); tp.forEach(([x, y]) => X.lineTo(y <= hingeY ? x : 40, y)); X.lineTo(40, 230); X.lineTo(300, 230); }
    X.closePath(); X.save(); X.clip();
    X.fillStyle = 'rgba(0,0,0,.3)'; rr(-252, -180, 520, 380, 4); X.fill();
    a4_snapshot(t);
    X.restore();
    // white torn fibres along the ripped part
    X.save(); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.beginPath(); tp.forEach(([x, y], i) => { if (y <= hingeY) (i ? X.lineTo(x, y) : X.moveTo(x, y)); }); X.stroke(); X.restore();
    // a hand grips each top corner
    const hx = side < 0 ? -230 : 250;
    lf_hand(hx, -200, side < 0 ? 2.62 : -2.62, 0.62, '#243a62', '#d5e0ee', LF_CAST.ghantt.skin);
    if (side < 0) tag(-90, 150, 'COOPERATING WITNESS', dP / 0.3, 22, '#3a9a5a');
    X.restore();
  }
  // paper flecks spray out of the rip
  if (dR > 0.2 && dR < 1.3) for (let i = 0; i < 6; i++) { const k = (dR - 0.2) / 1.1; circ(680 + Math.cos(i * 1.1) * k * 140, 370 - 120 + i * 40 + k * k * 120, 4 * (1 - k) + 1); fs('#f6f2e6', 1.5); }
}, { push: [1.0, 1.035], focus: [640, 370], hand: 1.5 });

// --- seizure_sweep:counties_map — TopDown, red pins pop across the three counties one by one ---
def('seizure_sweep:counties_map', c => {
  const t = c.t, d3 = a4_s(c, 'three', 0.46), dT = a4_s(c, 'teams', 1.62), dC = a4_s(c, 'crack', 1.8);
  lf_dayDesk(t);
  X.save(); X.translate(640, 380); X.rotate(-0.025 + Math.sin(t * 0.8) * 0.003); X.translate(-640, -380);
  X.fillStyle = 'rgba(0,0,0,.3)'; rr(168, 92, 950, 560, 10); X.fill();
  rr(160, 82, 950, 560, 10); fs('#efe6cc', 4);
  for (let i = 0; i < 9; i++) line(180, 110 + i * 62, 1090, 110 + i * 62, 1, 'rgba(120,100,60,.15)');
  const counties = [
    ['LINCOLN', [[300, 130], [620, 122], [600, 312], [276, 302]], '#cfe0b0', [440, 220]],
    ['GASTON', [[262, 312], [600, 322], [580, 610], [240, 590]], '#e6d49c', [420, 470]],
    ['MECKLENBURG', [[620, 140], [1050, 160], [1030, 610], [600, 600]], '#c9d6e8', [820, 380]],
  ];
  const wob = (pts, sd) => { const out = []; pts.forEach((q, i) => { const r2 = pts[(i + 1) % pts.length]; for (let k = 0; k < 7; k++) { const u = k / 7, nx = -(r2[1] - q[1]), ny = r2[0] - q[0], L = Math.hypot(nx, ny) || 1, o = (rnd(Math.round(q[0] + q[1] + k * 13)) - 0.5) * 16 * (k ? 1 : 0); out.push([lerp(q[0], r2[0], u) + nx / L * o, lerp(q[1], r2[1], u) + ny / L * o]); } }); return out; };
  counties.forEach(([n, p, col, [lx, ly]], i) => { poly(wob(p, i)); fs(col, 3.5); bigText(lx, ly, n, 26, 'rgba(60,50,30,.75)', 'center', 'Anton'); });
  // the river along the county line + a couple of highways
  X.save(); X.strokeStyle = '#5a9ad0'; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); for (let y = 140; y <= 610; y += 10) { const x = 610 + Math.sin(y * 0.045) * 14; y === 140 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke(); X.restore();
  X.save(); X.setLineDash([12, 8]); line(240, 400, 1050, 330, 3, '#b0453a'); line(820, 150, 760, 610, 3, '#b0453a'); X.restore();
  const pins = [[860, 260], [470, 180], [380, 420], [930, 480], [520, 560], [720, 520], [330, 250]];
  pins.forEach(([px, py], i) => {
    const u = (d3 - i * 0.2) / 0.3; if (u <= 0) return;
    // a small safe-deposit box beside each pin pops open on "crack"
    const bu = (dT - i * 0.07) / 0.25;
    if (bu > 0) { const s = easeOutBack(clamp(bu)), op = ease(clamp((dC - i * 0.06) / 0.25)); X.save(); X.translate(px + 40, py - 8); X.scale(s, s);
      rr(-18, -12, 36, 26, 3); fs('#7d848f', 2); if (op > 0) { rr(-14, -12 - 14 * op, 28, 14 * op, 2); fs('#a8aeb8', 1.5); lf_billStack(0, -2, 0.42, '#e8c448', 0.3 * op); } X.restore(); }
    mapPin(px, py, '', u, '#d0392b');
    if (u > 0.5) { const r = ((t * 1.2 + i * 0.3) % 1); X.save(); X.strokeStyle = `rgba(208,57,43,${(0.6 * (1 - r)).toFixed(2)})`; X.lineWidth = 3; ell(px, py, 10 + r * 26, (10 + r * 26) * 0.5); X.stroke(); X.restore(); }
  });
  X.restore();
  // a hand presses the last pin home
  const hu = clamp((d3 - 6 * 0.2 + 0.25) / 0.35), out = clamp((d3 - 1.6) / 0.4);
  if (hu > 0 && out < 1) lf_hand(lerp(560, 345, ease(hu)) - out * 300, lerp(-120, 200, ease(hu)) - out * 320, Math.PI * 0.85, 0.7, '#222836', '#eef0f4', SKIN);
}, { push: [1.0, 1.035], focus: [640, 380], cam: c => ({ x: lerp(10, -10, ease(c.u)) }) });

// --- court_main:court_seal — CloseUp on the federal seal over the bench; tilts down to the judge on "judge" ---
function a4_seal(x, y, r, t, glint0) {
  X.save(); X.translate(x, y);
  X.fillStyle = 'rgba(0,0,0,.35)'; circ(8, 10, r); X.fill();
  circ(0, 0, r); fs('#c8a248', 4); circ(0, 0, r * 0.82); fs('#e0bf5e', 3); circ(0, 0, r * 0.62); fs('#22355a', 3);
  for (let i = 0; i < 13; i++) { const a = -Math.PI * 0.95 + i * Math.PI * 0.9 / 6.5; X.save(); X.translate(Math.cos(a) * r * 0.47, Math.sin(a) * r * 0.47 - r * 0.05); X.beginPath(); for (let k = 0; k < 10; k++) { const rr2 = k % 2 ? 3 : 7.5, aa = k * Math.PI / 5 - Math.PI / 2; X.lineTo(Math.cos(aa) * rr2, Math.sin(aa) * rr2); } X.closePath(); fs('#f4e6b0', 0); X.restore(); }
  // stylised eagle: wings + shield
  for (const k of [-1, 1]) { X.beginPath(); X.moveTo(0, -r * 0.05); X.quadraticCurveTo(k * r * 0.42, -r * 0.42, k * r * 0.52, -r * 0.08); X.quadraticCurveTo(k * r * 0.3, r * 0.02, k * r * 0.12, r * 0.12); X.closePath(); fs('#b88a34', 2.5); for (let i = 0; i < 4; i++) line(k * r * (0.18 + i * 0.08), -r * (0.12 + i * 0.05), k * r * (0.22 + i * 0.08), r * 0.02 - i * 2, 2, 'rgba(60,40,10,.45)'); }
  circ(0, -r * 0.2, r * 0.09); fs('#f4efe2', 2.5);
  poly([[-r * 0.14, -r * 0.08], [r * 0.14, -r * 0.08], [r * 0.14, r * 0.12], [0, r * 0.24], [-r * 0.14, r * 0.12]]); fs('#f4efe2', 2.5);
  X.save(); poly([[-r * 0.14, -r * 0.08], [r * 0.14, -r * 0.08], [r * 0.14, r * 0.12], [0, r * 0.24], [-r * 0.14, r * 0.12]]); X.clip(); X.fillStyle = '#22355a'; X.fillRect(-r * 0.14, -r * 0.08, r * 0.28, r * 0.08); for (let i = 0; i < 4; i++) { X.fillStyle = '#b8282a'; X.fillRect(-r * 0.12 + i * r * 0.07, 0, r * 0.035, r * 0.26); } X.restore();
  // ring lettering
  X.font = `bold ${Math.round(r * 0.105)}px Anton`; X.fillStyle = '#5a3e10'; X.textAlign = 'center'; X.textBaseline = 'middle';
  const st = 0.082, txt = 'UNITED STATES DISTRICT COURT'; for (let i = 0; i < txt.length; i++) { const a = (i - (txt.length - 1) / 2) * st; X.save(); X.rotate(a); X.translate(0, -r * 0.72); X.fillText(txt[i], 0, 0); X.restore(); }
  const bt = 'W.D. NORTH CAROLINA'; for (let i = 0; i < bt.length; i++) { const a = Math.PI - (i - (bt.length - 1) / 2) * st; X.save(); X.rotate(a); X.translate(0, -r * 0.72); X.rotate(Math.PI); X.fillText(bt[i], 0, 0); X.restore(); }
  // light sweep across the brass
  if (glint0 > -1 && glint0 < 1.4) { X.save(); circ(0, 0, r); X.clip(); X.globalCompositeOperation = 'lighter'; const gx = lerp(-r * 1.4, r * 1.4, clamp(glint0)); X.translate(gx, 0); X.rotate(0.5); X.fillStyle = 'rgba(255,250,220,.35)'; X.fillRect(-18, -r * 1.6, 36, r * 3.2); X.restore(); }
  X.restore();
}
def('court_main:court_seal', c => {
  const t = c.t, dD = a4_s(c, 'district', 0.06), dJ = a4_s(c, 'judge', 2.1);
  // oak panelled wall (court colours) extended down to the bench
  X.fillStyle = '#3a2c22'; X.fillRect(-200, -200, W + 400, 1400);
  for (let x = -180; x < W + 200; x += 210) for (let y = -160; y < 1100; y += 260) { rr(x, y, 180, 220, 6); fs('#44342a', 2.5); rr(x + 14, y + 14, 152, 192, 4); fs(null, 1.5); }
  // draped flags either side, swaying
  for (const [fx, col] of [[230, 'us'], [1050, 'nc']]) {
    line(fx, -100, fx, 760, 7, '#c9a24a'); circ(fx, -104, 10); fs('#e0bf5e', 2);
    const sw = Math.sin(t * 1.3 + fx) * 8;
    X.save(); X.beginPath(); X.moveTo(fx, -60); X.quadraticCurveTo(fx + 90 + sw, 120, fx + 40 + sw, 460); X.lineTo(fx, 470); X.closePath();
    X.clip(); if (col === 'us') { for (let i = 0; i < 13; i++) { X.fillStyle = i % 2 ? '#f4efe6' : '#b8282a'; X.fillRect(fx - 10, -60 + i * 41, 150, 41); } X.fillStyle = '#22355a'; X.fillRect(fx - 10, -60, 150, 160); }
    else { X.fillStyle = '#22355a'; X.fillRect(fx - 10, -60, 150, 540); X.fillStyle = '#b8282a'; X.fillRect(fx + 50, -60, 100, 260); }
    X.restore();
  }
  a4_seal(640, 300, 200, t, (dD - 0.05) / 0.6);
  // sunbeam + dust over the seal
  X.save(); X.globalCompositeOperation = 'lighter'; poly([[820, -200], [1000, -200], [700, 900], [480, 900]]); X.fillStyle = 'rgba(255,235,185,.06)'; X.fill(); X.restore();
  lf_dust(t, 12);
  // judge (unnamed) behind the high bench, revealed by the tilt
  lf_judge({ x: 640, y: 900, s: 1.15, face: 1, pose: 'sit', eyes: dJ > 0 ? 'down' : 'dot', t });
  rr(240, 840, 800, 400, 8); fs('#5e3e28', 3.5); rr(226, 830, 828, 22, 4); fs('#765034', 3);
  if (dJ > -0.2) { const pu = easeOutBack(clamp((dJ + 0.2) / 0.3)); X.save(); X.translate(700, 826); X.scale(pu, pu); paper(0, 0, 120, 26, 0.04, 0, '#f4efe2'); X.restore(); }
}, { push: [1.0, 1.03], focus: [640, 300], cam: c => ({ y: -270 * ease(clamp((c.tc - 1.15) / 0.95)) }) });

// --- court_rest:ghantt_dock — Medium, Ghantt standing at the defence table, head bowed ---
function a4_defenceTable(x0, x1, y) {
  rr(x0, y, x1 - x0, 22, 5); fs('#6c482e', 3.5); rr(x0 + 14, y + 22, x1 - x0 - 28, 220, 4); fs('#553722', 3);
  for (let k = x0 + 120; k < x1 - 60; k += 160) line(k, y + 30, k, y + 240, 2, 'rgba(0,0,0,.25)');
}
def('court_rest:ghantt_dock', c => {
  const t = c.t, d7 = a4_s(c, 'seven', 0.24), dH = a4_s(c, 'half', 1.14);
  lf_dof(4.5, () => { lf_court(t); lf_judge({ x: 640, y: 274, s: 0.84, face: 1, pose: 'sit', t }); lf_courtBench(); });
  X.save(); X.globalCompositeOperation = 'lighter'; poly([[880, -100], [1120, -100], [860, 720], [560, 720]]); X.fillStyle = 'rgba(255,235,185,.07)'; X.fill(); X.restore();
  lf_dust(t, 12);
  // Ghantt: head bowed; his shoulders sink on "seven"
  const sink = 7 * ease(clamp(d7 / 0.5));
  X.save(); X.translate(520, 640 + sink); X.rotate(0.035); X.translate(-520, -640);
  lf_ghantt({ x: 520, y: 640, s: 1.12, face: 1, eyes: d7 > 0 && d7 < 0.6 ? 'shut' : 'down', mouth: 'frown', sweat: dH > 0, t });
  X.restore();
  // unnamed defence attorney seated beside him, writing
  lf_manager({ x: 840, y: 636, s: 1.02, face: -1, pose: 'sit', eyes: 'down', t: t + 1.3 });
  a4_defenceTable(120, 1160, 590);
  // the attorney's yellow pad propped on the table: the sentence is written on, on "seven"
  X.save(); X.translate(1010, 590); X.rotate(0.06); rr(-80, -118, 160, 118, 4); fs('#f2df82', 3); rr(-80, -118, 160, 16, 4); fs('#b8362c', 2);
  for (let i = 0; i < 4; i++) line(-66, -78 + i * 20, 66, -78 + i * 20, 1.5, 'rgba(60,110,180,.35)');
  { const s2 = '7.5 YRS', n = Math.floor(s2.length * clamp(d7 / 0.6)); bigText(0, -58, s2.slice(0, n), 30, '#24344d', 'center', 'Hand'); }
  X.restore();
  { const pw = clamp(d7 / 0.6); if (pw > 0 && pw < 1) { const px = 1010 - 50 + pw * 100; X.save(); X.translate(px, 520); X.rotate(0.5); rr(-4, -60, 8, 60, 3); fs('#2c3e5a', 2); X.restore(); } }
  rr(280, 580, 70, 14, 3); fs('#c8a248', 2); // brass table lamp base
}, { push: [1.0, 1.035], focus: [560, 400], cam: c => ({ x: lerp(-14, 10, ease(c.u)) }) });

// --- court_rest:campbell_dock — Medium-wide side angle: the judge reads at left, Campbell stands at the defence table ---
def('court_rest:campbell_dock', c => {
  const t = c.t, d5 = a4_s(c, 'five', 1.46), dDr = a4_s(c, 'draws', 1.34);
  room(510, '#3a2c22', '#5c4634');
  for (let x = -180; x < W + 200; x += 210) { rr(x, 60, 180, 380, 6); fs('#44342a', 2); }
  circ(545, 104, 42); fs('#c8a248', 3); bigText(545, 106, 'US', 30, '#2a2016', 'center', 'Anton');
  clock(1110, 130, 40, 2, 20 + (t * 0.4) % 60); { const a = t * Math.PI / 30 - Math.PI / 2; line(1110, 130, 1110 + Math.cos(a) * 32, 130 + Math.sin(a) * 32, 1.5, '#c0392b'); }
  // 25 Nov life: the same courtroom life under this side camera (gallery + stenographer follow the bench, door + bailiff the clock)
  if (typeof lf_courtLife === 'function') lf_courtLife(t, { bench: x => 340 + (x - 640) * 1.08, kb: 1.08, wall: x => x + 20, kw: 1 });
  X.save(); X.globalCompositeOperation = 'lighter'; poly([[700, -100], [940, -100], [820, 720], [500, 720]]); X.fillStyle = 'rgba(255,235,185,.07)'; X.fill(); X.restore();
  // judge reads from a paper behind the high bench (left)
  lf_judge({ x: 330, y: 290, s: 0.92, face: 1, pose: 'sit', eyes: 'down', mouth: dDr > 0 && d5 < 1.2 ? 'talk' : '', t });
  { const lift = Math.sin(t * 1.6) * 3; X.save(); X.translate(392, 214 + lift); X.rotate(-0.12); rr(-36, -46, 72, 92, 3); fs('#f4efe2', 2.5); for (let i = 0; i < 5; i++) line(-26, -30 + i * 16, 24, -30 + i * 16, 2, 'rgba(0,0,0,.25)'); X.restore(); }
  rr(70, 236, 540, 190, 8); fs('#5e3e28', 3.5); rr(58, 228, 564, 20, 4); fs('#765034', 3);
  lf_dust(t, 10);
  // Campbell standing behind the defence table; on "five" she flinches and grips the edge
  const fl = d5 > 0 ? Math.exp(-6 * d5) * Math.sin(d5 * 40) * 4 : 0;
  lf_kelly({ x: 870 + fl, y: 650, s: 1.1, face: -1, eyes: d5 > 0 ? (d5 < 0.5 ? 'shut' : 'worry') : 'worry', mouth: d5 > 0 ? 'frown' : '', t });
  lf_manager({ x: 1110, y: 640, s: 1.0, face: -1, pose: 'sit', eyes: 'down', t: t + 2.1 });
  a4_defenceTable(640, 1260, 590);
  if (d5 > 0) { const g = easeOutBack(clamp(d5 / 0.3)); for (const k of [-1, 1]) { X.save(); X.translate(870 + k * 46, 596); X.scale(g, g); mitten(0, 0, LF_CAST.kelly.skin); X.restore(); } }
  // gallery rail in the foreground (left)
  rr(-60, 640, 560, 22, 6); fs('#6c482e', 3.5); for (let x = -40; x < 500; x += 46) { rr(x, 662, 12, 80, 3); fs('#5a3a24', 2); }
}, { push: [1.0, 1.035], focus: [760, 420], cam: c => ({ x: lerp(30, -30, ease(c.u)) }) });

// --- final_irony:crowd_24 — Wide, 24 small grey figures pop up in rows on the ledger ---
def('final_irony:crowd_24', c => {
  const t = c.t, d2 = a4_s(c, 'two', 0.05), dEnd = a4_s(c, 'end', 0.79), dF = a4_s(c, 'federal', 1.37);
  lf_desk(t);
  X.fillStyle = 'rgba(0,0,0,.3)'; rr(150, 128, 1000, 540, 6); X.fill();
  rr(140, 118, 1000, 540, 6); fs('#f2ecd8', 3.5);
  for (let i = 0; i < 12; i++) line(160, 170 + i * 42, 1120, 170 + i * 42, 1.5, 'rgba(60,110,160,.28)');
  line(250, 130, 250, 650, 2, 'rgba(200,60,50,.45)');
  bigText(640, 150, 'FINAL LEDGER', 26, '#3a4250', 'center', 'Anton');
  const rows = [300, 450, 600];
  rows.forEach((fy, r) => {
    for (let i = 0; i < 8; i++) {
      const k = r * 8 + i, x = 260 + i * 108 + (r % 2) * 30, d = d2 - k * 0.04;
      if (d <= 0) continue;
      const pop = a4_spring(d), sq = a4_kick(d);
      X.save(); X.translate(x, fy); X.scale(pop / sq, pop * sq); X.translate(-x, -fy);
      shadowAt(x, fy + 2, 52, 0.3);
      person({ x, y: fy, s: 0.36, face: (k % 3 === 0) ? -1 : 1, col: '#8e939c', hair: 'short', hairCol: '#5e636c', skin: '#d4d6da', handCol: '#d4d6da', legCol: '#5e636c', shoe: '#3c3f45',
        eyes: dEnd > 0 ? 'worry' : 'dot', mouth: dEnd > 0 ? 'frown' : '', seed: k * 1.7, t });
      X.restore();
    }
  });
  stamp(1010, 210, 'CONVICTED', dF / 0.3, '#c8241e', -0.12, 40);
}, { push: [1.0, 1.035], focus: [640, 430], cam: c => ({ y: lerp(8, -8, ease(c.u)) }) });

// --- final_irony:napkin_callback — CloseUp, the old napkin plan; a red X slashes across its three steps ---
function a4_napkin(x, y, s, rot, rows, crosses) {   // same look as the Act I kitchen napkin
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-262, -182, 540, 380, 10); X.fill();
  rr(-270, -190, 540, 380, 10); fs('#f7f3e8', 3.2);
  line(0, -186, 0, 186, 1.8, 'rgba(120,110,95,.22)'); line(-266, 0, 266, 0, 1.8, 'rgba(120,110,95,.22)');
  circ(196, -124, 42); X.lineWidth = 4; X.strokeStyle = 'rgba(138,94,54,.26)'; X.stroke();
  bigText(-236, -152, 'KITCHEN NAPKIN PLAN', 24, '#244070', 'left', 'Hand'); line(-236, -132, 110, -132, 2.5, '#244070');
  rows.forEach((txt, i) => { const ry = -72 + i * 86; bigText(-185, ry, txt, 24, '#223b68', 'left', 'Hand'); if (crosses[i] > 0) lf_cross(-222, ry, crosses[i], 0.95, '#c83b32'); });
  X.restore();
}
def('final_irony:napkin_callback', c => {
  const t = c.t, d3 = a4_s(c, 'three', 0.26), dPl = a4_s(c, 'plan', 1.3);
  const xU = clamp((dPl + 0.15) / 0.4);
  lf_shake(c, c.t - dPl + 0.3, 12, 0.28);
  lf_dayDesk(t);
  a4_napkin(640, 380, 1.12, -0.025, ['1. LOAD UNMARKED VAN', '2. HAND OFF THE CASH', '3. HIDE IN MEXICO'], [d3 / 0.3, (d3 - 0.22) / 0.3, (d3 - 0.44) / 0.3]);
  // the big red marker X across the whole plan
  const a = clamp(xU * 2), b = clamp(xU * 2 - 1);
  X.save(); X.lineCap = 'round'; X.strokeStyle = '#c8241e'; X.lineWidth = 16;
  if (a > 0) { X.beginPath(); X.moveTo(380, 190); X.lineTo(lerp(380, 900, a), lerp(190, 570, a)); X.stroke(); }
  if (b > 0) { X.beginPath(); X.moveTo(900, 190); X.lineTo(lerp(900, 380, b), lerp(190, 570, b)); X.stroke(); }
  X.restore();
  // a hand holding the red marker draws it
  let mx, my; if (xU <= 0) { mx = lerp(1180, 380, ease(clamp((dPl + 0.6) / 0.45))); my = lerp(80, 190, ease(clamp((dPl + 0.6) / 0.45))); } else if (b <= 0) { mx = lerp(380, 900, a); my = lerp(190, 570, a); } else { mx = lerp(900, 380, b); my = lerp(190, 570, b); }
  const gone = clamp((dPl - 0.35) / 0.35); mx += gone * 500; my -= gone * 300;
  if (d3 > -0.5 && gone < 1) {
    X.save(); X.translate(mx, my); X.rotate(-0.7); rr(-8, -96, 16, 96, 5); fs('#c8241e', 2.5); rr(-6, -6, 12, 10, 2); fs('#5a1410', 1.5); X.restore();
    lf_hand(mx - 58, my - 70, -0.7 + Math.PI * 0.85, 0.7, '#243a62', '#e9edf2', '#efc098');
  }
}, { push: [1.0, 1.035], focus: [640, 380], hand: 1.5 });

// --- closing_van:trunk_callback — CloseUp, an overstuffed sedan trunk bouncing back open (callback to the night lot) ---
function a4_trunkRear(x, y, s, lid, bounce, t) {   // rear view of the getaway sedan; lid 0 shut .. 1 open
  X.save(); X.translate(x, y + bounce); X.scale(s, s);
  shadowAt(0, 8 - bounce / s, 520, 0.45);
  rr(-230, -40, 70, 50, 12); fs('#1d2028', 3); rr(160, -40, 70, 50, 12); fs('#1d2028', 3);
  rr(-250, -200, 500, 170, 30); fs('#6d7a8c', 3.5);
  poly([[-170, -200], [-120, -300], [120, -300], [170, -200]]); fs('#6d7a8c', 3.5);
  poly([[-150, -210], [-110, -288], [110, -288], [150, -210]]); fs('#263348', 2.5);
  rr(-240, -170, 52, 34, 6); fs('#d43c34', 2.5); rr(188, -170, 52, 34, 6); fs('#d43c34', 2.5);
  rr(-260, -60, 520, 32, 10); fs('#454c5a', 3);
  rr(-60, -112, 120, 44, 5); fs('#f2efe6', 2.5); bigText(0, -90, 'N C', 22, '#2c3e5a', 'center', 'Anton');
  // lid (swings up behind the hinge), then the cavity and the overflowing cash in front of it
  const open = clamp(lid), hy = -200, L = 84, a = open * Math.PI * 0.58;
  if (open <= 0.02) {
    for (let k = 0; k < 6; k++) lf_billStack(-150 + k * 60, hy - 8, 1.0, '#e6c456', 0.1);   // squeezed out of the shut lid
    rr(-196, hy, 392, L * 0.82, 8); fs('#6d7a8c', 3); line(-170, hy + 8, 170, hy + 8, 2, 'rgba(0,0,0,.25)');
  } else {
    const top = hy - L * Math.sin(a) - Math.max(0, L * Math.cos(a)) * 0.2;
    poly([[-196, hy], [196, hy], [206, top], [-206, top]]); fs('#55606f', 3);
    rr(-190, hy, 380, 70 * Math.min(1, open * 1.4), 6); fs('#141926', 2.5);
    glow(0, hy + 10, 220, 'rgba(90,240,130,A)', 0.25 * open);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6 - (r === 2 ? 2 : 0); k++) lf_billStack(-150 + k * 60 + (r === 2 ? 60 : (r % 2) * 26), hy + 44 - r * 24 + Math.sin(t * 9 + k + r) * 2 * open, 1.05, (k + r) % 2 ? '#e6c456' : '#f0e6c0', 0.15 * open);
  }
  X.restore();
}
def('closing_van:trunk_callback', c => {
  const t = c.t, dF = a4_s(c, 'fits', 0.56), dT = a4_s(c, 'trunk', 1.22);
  lf_lot(t);
  // the lid: open -> pushed shut on "fits" -> bursts back open on "trunk"
  let lid;
  if (dT > 0) lid = clamp(1 - Math.exp(-6.5 * dT) * Math.cos(13 * dT), 0, 1.15);
  else lid = lerp(0.9, 0, ease(clamp((dF + 0.35) / 0.4)));
  const bounce = dT > 0 ? -Math.exp(-7 * dT) * Math.sin(dT * 26) * 14 : (lid < 0.05 ? Math.sin(t * 40) * 1.5 : 0);
  lf_shake(c, c.t - dT, 16, 0.3);
  a4_trunkRear(640, 690, 1.25, lid, bounce, t);
  // an unnamed gloved hand leans on the lid, then gets thrown off
  const push = ease(clamp((dF + 0.35) / 0.4)), thrown = clamp(dT / 0.35);
  if (thrown < 1) { const hx = lerp(900, 720, push) + thrown * 380, hy = lerp(330, 470, push) - thrown * 300 + (lid < 0.05 ? Math.sin(t * 40) * 2 : 0); lf_hand(hx, hy, -0.6, 0.85, '#4a5568', '#d5dbe6', '#3a2c22'); }
  if (dT > 0) for (let i = 0; i < 7; i++) { const k = clamp(dT / 0.9), a = -Math.PI / 2 + (i - 3) * 0.28; a4_strayBill(640 + Math.cos(a) * k * 320, 450 + Math.sin(a) * k * 260 + k * k * 160, 1.1, k * 5 + i, 1 - k * 0.4); }
  if (dT > 0 && dT < 0.35) { const k = dT / 0.35; for (let i = 0; i < 8; i++) { const a = -Math.PI * 0.95 + i * Math.PI * 0.9 / 7; line(640 + Math.cos(a) * (150 + k * 60), 440 + Math.sin(a) * (90 + k * 60), 640 + Math.cos(a) * (190 + k * 110), 440 + Math.sin(a) * (130 + k * 110), 5 * (1 - k), '#ffe08a'); } }
}, { push: [1.0, 1.035], focus: [640, 470], whipIn: 1, hand: 2.2 });
