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

// =====================================================================================================================
// SHOTS 48–66 (89 UNIQUE shot:angle KEYS)
// =====================================================================================================================

// --- 48. fbi_ledger (6 cuts) ---
def('fbi_ledger:board_wide', c => {
  lf_fbi(c.t);
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [0, 0, 0, 0], target: 0.9 });
  shadowAt(310, 622, 110);
  lf_fbiAgent({ x: 310, y: 620, s: 0.92, face: 1, pose: 'point', t: c.t });
  shadowAt(980, 628, 110);
  lf_fbiAgent({ x: 980, y: 626, s: 0.9, face: -1, pose: 'write', t: c.t + 1.4 });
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
  lf_fbi(c.t);
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [1, 1, 1, 1], target: 1 });
  // Blurred foreground OTS silhouette of detective studying the board
  lf_ots(210, 560, 1.45, '#121722');
  // Gold detective badge glinting on the right as narration says "detective badge"
  const bu = a4_u(c, 'detective', 0.4, 1.8);
  if (bu > 0) {
    const s = easeOutBack(clamp(bu));
    X.save(); X.translate(1060, 550); X.scale(s, s); X.rotate(-0.08);
    poly([[0, -56], [42, -36], [36, 32], [0, 58], [-36, 32], [-42, -36]]);
    fs('#e0b848', 3.2);
    bigText(0, -4, 'FBI', 26, '#3a2808', 'center', 'Anton');
    glint(22, -26, 0.9, c.t);
    X.restore();
  }
  lf_dust(c.t, 12);
}, { push: [1.02, 1.07], focus: [640, 260] });

def('fbi_ledger:yarn_cu', c => {
  const hitAt = a4_wt(c, 'dots', 0.8);
  lf_shake(c, hitAt, 12, 0.28);
  X.save();
  lf_glide(c, [640, 240, 1.25], [640, 320, 1.85], 1.15);
  lf_fbi(c.t);
  const yu = ease(clamp(c.tc / 0.75));
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [yu, yu, yu, yu], target: 1 });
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
  lf_fbi(c.t);
  lf_reels(740, 348, c.t * 1.15, 1.08);
  // Unnamed FBI agent adjusting headphones beside spinning reels
  shadowAt(330, 622, 115);
  lf_fbiAgent({ x: 330, y: 620, s: 0.96, face: 1, pose: 'write', t: c.t });
  // Headphone band over agent's head
  X.save(); X.translate(330, 412);
  X.beginPath(); X.arc(0, 0, 54, Math.PI * 1.05, Math.PI * 1.95); X.lineWidth = 8; X.strokeStyle = '#242832'; X.stroke();
  rr(-60, -8, 18, 34, 6); fs('#303644', 2.5); rr(42, -8, 18, 34, 6); fs('#303644', 2.5);
  X.restore();
  lf_bub(280, 290, "Tape's rolling.", a4_u(c, 'telephone', 0.25, 0.3), 330, 405);
  lf_dust(c.t, 10);
}, { push: [1.0, 1.05], hand: 1.4 });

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
  lf_fbi(c.t);
  lf_reels(690, 345, c.t * 1.45, 1.2);
  // Glowing green/amber audio waveform pulsing across console monitor
  rr(470, 500, 440, 74, 8); fs('#101720', 3);
  a4_waveform(690, 537, 408, 52, c.t, 0.72, '#5ad88a');
  // Blurred OTS foreground agent watching console
  lf_ots(230, 550, 1.42, '#10141e');
}, { push: [1.0, 1.06], hand: 1.5, focus: [690, 360] });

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
  // Wall payphone mounted cleanly LEFT of the motel bed (bed starts at x=760; phone ends at x=670)
  lf_payphone(615, 315, 0.95, 0.35, c.t);
  shadowAt(425, 618, 120);
  lf_ghantt({ x: 425, y: 616, s: 1.06, face: 1, pose: 'phone', eyes: 'worry', mouth: 'frown', sweat: 1, t: c.t });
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
  lf_bust(480, 390, 2.1, LF_CAST.ghantt, { face: 1, eyes: 'worry', mouth: 'frown', sweat: 1, light: -Math.PI / 2, t: c.t });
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
  const cardU = Math.max(0.15, clamp(a4_u(c, 'chambers', 0.4, 2.4)));
  X.save(); X.translate(640, 250); X.scale(easeOutBack(cardU), easeOutBack(cardU)); X.rotate(-0.03);
  rr(-145, -110, 290, 220, 6); fs('#181c26', 3.5);
  rr(-145, -110, 290, 40, 6); fs('#8a1c1c', 3);
  bigText(0, -90, 'NEW NAME ON WIRE', 20, '#fff', 'center', 'Anton');
  circ(0, 6, 36); fs('#0b0d14', 2);
  ell(0, 68, 56, 34); fs('#0b0d14', 0);
  bigText(0, 90, 'MCKINNEY', 24, '#f0d8d8', 'center', 'Anton');
  X.restore();
  // Red yarn arrow pulling straight downward toward Mexico
  lf_pinYarn(640, 355, 640, 565, clamp(a4_u(c, 'recruits', 0.55, 3.0)), '#e02c24');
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
def('fbi_clock:fbi_wide', c => {
  // Raised corkboard (-38px) + slightly lower agents so middle agent's head NEVER overlaps Steve Chambers' TARGET card
  room(500, '#1e2636', '#333946');
  rr(180, 32, 920, 380, 8); fs('#946e48', 4);
  rr(194, 46, 892, 352, 4); fs('#a67e56', 0);
  glow(640, 142, 320, 'rgba(255,225,160,A)', 0.16);
  X.save(); X.translate(0, -38);
  a4_corkBoard(c, { show: [1, 1, 1, 1], yarns: [1, 1, 1, 1], target: 1 });
  X.restore();
  // Three urgent unnamed FBI agents mobilizing across the room
  const walkX = lerp(980, 770, ease(c.u));
  shadowAt(380, 668, 100); lf_fbiAgent({ x: 380, y: 666, s: 0.88, face: 1, pose: 'point', eyes: 'wide', t: c.t });
  shadowAt(615, 668, 100); lf_fbiAgent({ x: 615, y: 666, s: 0.88, face: -1, pose: 'phone', mouth: 'talk', t: c.t });
  shadowAt(walkX, 672, 100); lf_fbiAgent({ x: walkX, y: 670, s: 0.88, face: -1, walk: c.t * 9, pose: 'carry', hold: (hx, hy) => paper(hx, hy, 52, 64, 0.12, 4), t: c.t });
}, { push: [1.0, 1.07], hand: 2.2, whipIn: 1 });

def('fbi_clock:fbi_clock_cut1', c => {
  // Subtle tick shake every half-second
  const tickT = Math.floor(c.t * 2) / 2;
  lf_shake(c, tickT, 4.5, 0.12);
  lf_fbi(c.t);
  shade(0.32, '10,12,20');
  // Giant urgent ticking wall clock with sweeping red second hand
  const cx = 640, cy = 285, r = 132;
  circ(cx, cy, r + 12); fs('#2d3340', 4);
  clock(cx, cy, r, 11, (c.t * 24) % 60);
  const sa = (c.t * 4.5) - Math.PI / 2;
  line(cx, cy, cx + Math.cos(sa) * (r * 0.86), cy + Math.sin(sa) * (r * 0.86), 4, '#e0342c');
  circ(cx, cy, 8); fs('#e0342c', 1.5);
}, { push: [1.0, 1.09], hand: 2.4, focus: [640, 290] });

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
  lf_fbi(c.t);
  // Wall payphone mounted cleanly BESIDE the corkboard on the right wall (x = 1104..1200, clear of corkboard ending at x = 1100)
  const px = 1152, py = 348, ps = 0.84;
  X.save(); X.translate(px, py); X.scale(ps, ps);
  rr(-56, -96, 112, 192, 10); fs('#364050', 3.5);
  rr(-40, -78, 80, 54, 5); fs('#202632', 2.5);
  for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) { rr(-28 + col * 22, -68 + r * 15, 14, 10, 2); fs('#cfd6e0', 1.2); }
  rr(-34, 10, 68, 62, 5); fs('#1d222c', 2);
  // Empty left cradle hook (handset is in the agent's hand)
  rr(-68, -22, 14, 24, 3); fs('#202632', 2);
  X.restore();
  // Clean coiled black handset cord connecting wall phone box bottom (1134, 428) to handset base in agent's hand (612, 396)
  X.save();
  X.strokeStyle = '#14171f'; X.lineWidth = 4.5; X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath();
  const x0 = 1134, y0 = 428, x1 = 612, y1 = 396;
  const steps = 110;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const bx = lerp(x0, x1, u);
    const by = lerp(y0, y1, u) + Math.sin(Math.PI * u) * 145;
    const coil = Math.sin(u * Math.PI * 26) * 8 * Math.sin(Math.PI * u);
    const cx = bx + Math.cos(u * Math.PI * 26) * 4 * Math.sin(Math.PI * u);
    const cy = by + coil;
    if (i === 0) X.moveTo(cx, cy);
    else X.lineTo(cx, cy);
  }
  X.stroke();
  X.restore();
  lf_bust(490, 395, 1.9, LF_CAST.fbi, {
    face: 1,
    eyes: 'wide',
    mouth: 'talk',
    t: c.t,
    arms: sh => {
      line(42, sh, 66, -18, 7, INK);
      rr(54, -56, 22, 54, 7); fs('#1c2028', 2.5);
      circ(66, -18, 11); fs(SKIN, 2.5);
    }
  });
  lf_bub(855, 185, 'Get them on the line now.', a4_u(c, 'alert', 0.25, 0.3), 560, 320, 'shout');
}, { push: [1.0, 1.06], hand: 2.4, focus: [580, 360] });

def('fbi_clock:phone_cu', c => {
  lf_desk(c.t);
  const grab = ease(clamp(c.tc / 0.65));
  lf_payphone(640, 385, 1.55, 1 - grab * 0.6, c.t);
  // Reaching FBI hand snatching the vibrating handset
  lf_hand(lerp(180, 520, grab), lerp(680, 385, grab), -0.95, 0.95, '#222836', '#eef0f4', SKIN);
  lf_tag(640, 96, 'ALERTING MEXICAN AUTHORITIES', a4_u(c, 'mexican', 0.3, 0.08), 32, '#2c4d78');
}, { push: [1.0, 1.07], hand: 2.0, focus: [640, 385] });

// --- 55. mexico_knock (5 cuts) ---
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
  // Three rhythmic door knocks with shockwaves + lf_shake!
  for (const off of [0.15, 0.55, 0.95]) lf_shake(c, c.start + off, 12, 0.22);
  a4_mexicoRoom(c.t);
  // Heavy wooden hotel door right (well clear of left-center bed ending at x = 498)
  rr(930, 160, 210, 345, 6); fs('#6b462b', 4);
  rr(955, 195, 160, 115, 4); fs('#5c3b23', 2.5);
  rr(955, 330, 160, 145, 4); fs('#5c3b23', 2.5);
  circ(958, 345, 9); fs('#d8b85a', 2);
  // Expanding knock shockwaves radiating from the door
  for (const off of [0.15, 0.55, 0.95]) {
    const d = c.tc - off;
    if (d > 0 && d < 0.55) {
      const k = d / 0.55;
      X.save(); X.strokeStyle = `rgba(255,245,215,${(1 - k) * 0.95})`; X.lineWidth = 5 * (1 - k * 0.5);
      circ(1010, 300, 22 + k * 140); X.stroke(); X.restore();
    }
  }
  // Ghantt spinning toward the door wide-eyed
  shadowAt(560, 608, 120);
  lf_ghantt({ x: 560, y: 606, s: 1.02, face: 1, eyes: 'wide', mouth: 'o', sweat: 1, t: c.t });
}, { push: [1.0, 1.06], hand: 2.2, focus: [720, 380] });

def('mexico_knock:door_open', c => {
  a4_mexicoRoom(c.t);
  // Open dark doorway right (well clear of left-center bed ending at x = 498)
  rr(940, 160, 210, 345, 6); fs('#182436', 3.5);
  // Two uniformed Mexican officers stepping steadily inside
  const step = ease(clamp(c.tc / 0.9));
  const ox1 = lerp(980, 795, step), ox2 = lerp(1110, 945, step);
  shadowAt(ox1, 608, 115); lf_officer({ x: ox1, y: 606, s: 1.0, face: -1, walk: step < 0.95 ? c.t * 8 : 0, pose: 'point', t: c.t });
  shadowAt(ox2, 608, 110); lf_officer({ x: ox2, y: 606, s: 0.96, face: -1, walk: step < 0.95 ? c.t * 8 + 1 : 0, t: c.t + 1 });
  // Ghantt throwing both hands up smoothly
  shadowAt(515, 608, 115);
  lf_ghantt({ x: 515, y: 606, s: 1.0, face: 1, pose: 'handsUp', up: ease(clamp(c.tc / 0.7)), eyes: 'wide', t: c.t });
}, { push: [1.0, 1.06], hand: 1.6, focus: [640, 420] });

def('mexico_knock:mexico_knock_cut1', c => {
  lf_mexico(c.t);
  // Warm golden Caribbean sunbeam slanting across the room
  X.save(); X.globalCompositeOperation = 'lighter';
  poly([[140, 110], [460, 110], [820, 720], [320, 720]]);
  X.fillStyle = 'rgba(255,232,175,.12)'; X.fill(); X.restore();
  shadowAt(640, 636, 140);
  lf_ghantt({ x: 640, y: 634, s: 1.22, face: 1, eyes: 'down', mouth: '', t: c.t });
  // Silver handcuffs glinting at wrist level
  circ(622, 512, 11); fs(null, 3.5); X.strokeStyle = '#d8dee8'; X.stroke();
  circ(654, 512, 11); fs(null, 3.5); X.strokeStyle = '#d8dee8'; X.stroke();
  line(633, 512, 643, 512, 3, '#d8dee8');
}, { push: [1.0, 1.06], focus: [640, 430] });

def('mexico_knock:ghantt_relief', c => {
  lf_dof(3.5, () => lf_mexico(c.t));
  glow(640, 360, 420, 'rgba(255,220,145,A)', 0.25);
  // Tight expressive bust of Ghantt exhaling in sheer relief
  const ex = ease(clamp(c.tc / 0.75));
  lf_bust(640, 392 + ex * 10, 2.22, LF_CAST.ghantt, {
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
  // Onscreen FBI agent already lip-syncs "Watch the sprinklers." — suppress duplicate COP banter overlay box
  window._pbHideBanter = true;
  // Low angle zoomed toward the sweeping lawn sprinkler & federal agent stepping past it
  X.save();
  lf_cam(390, 540, 1.48);
  lf_mansion(c.t, { police: true });
  X.restore();
  // Animated stepping FBI agent carrying seized cash box past the water arc
  const ax = lerp(610, 500, ease(c.u));
  shadowAt(ax, 634, 120);
  lf_fbiAgent({
    x: ax, y: 632, s: 1.06, face: -1, walk: c.t * 7, pose: 'carry',
    mouth: lf_talk(c, 'COP', 'idle'),
    eyes: (c.speaker === 'COP' && c.amp > 0.32) ? 'wide' : 'idle',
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
  lf_bub(830, 270, 'Watch the sprinklers.', a4_u(c, 'lawn', 0.22, 0.08), ax + 24, 455);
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
  lf_bust(415, 425, 1.55, LF_CAST.ghantt, { face: 1, eyes: 'wide', mouth: 'o', sweat: 1, t: c.t });
  // Blurred foreground OTS silhouette of federal agent across the table
  lf_ots(155, 595, 1.38, '#10141e');
  lf_tag(640, 92, 'HEARS ABOUT THE MURDER PLOT', a4_u(c, 'murder', 0.3, 0.08), 32, '#c83b32');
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
    lf_hand(px + 64, 525, 0.25, 0.84, '#243a62', '#d5e0ee', LF_CAST.ghantt.skin);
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
  lf_rolex(885, 415, 0.88, c.t);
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
  const hit1 = a4_wt(c, 'convertible', 0.25);
  const hit2 = a4_wt(c, 'watch', 1.15);
  lf_shake(c, hit1, 14, 0.28);
  lf_shake(c, hit2, 10, 0.24);
  lf_mansion(c.t);
  lf_bmw(520, 585, 1.32, c.t);
  // Car SEIZED tag lower onto windshield/hood (clear of mansion doorway behind)
  a4_seizeTag(475, 505, a4_u(c, 'convertible', 0.3, 0.15), 0.12, 'SEIZED');
  // Gold Rolex watch sliding in right on "watch" with SEIZED tag hanging cleanly BELOW the dial
  const wu = clamp(a4_u(c, 'watch', 0.35, 1.1));
  if (wu > 0) {
    X.save(); X.translate(lerp(1360, 1020, easeOutBack(wu)), 345);
    circ(0, 0, 120); fs('rgba(20,26,38,.86)', 3.5);
    lf_rolex(0, -10, 0.88, c.t);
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
  lf_house(245, 435, 1.7, '#a84e42', '#303848');
  lf_bmw(545, 445, 0.72, c.t);
  lf_rolex(810, 415, 0.82, c.t);
  lf_poolTable(1035, 415, 0.88);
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
  lf_bmw(360, 475, 0.95, c.t);
  const ru = clamp(a4_u(c, 'rolex', 0.35, 1.2));
  if (ru > 0) { X.save(); X.translate(715, 415); X.scale(easeOutBack(ru), easeOutBack(ru)); lf_rolex(0, 0, 0.96, c.t); X.restore(); }
  const pu = clamp(a4_u(c, 'pool', 0.35, 2.1));
  if (pu > 0) { X.save(); X.translate(1010, 425); X.scale(easeOutBack(pu), easeOutBack(pu)); lf_poolTable(0, 0, 1.0); X.restore(); }
  // Auction SOLD stamp landing cleanly
  stamp(360, 345, 'SOLD', a4_u(c, 'roadster', 0.3, 0.55), '#2c7a44', -0.1, 56);
  if (ru > 0.4) stamp(715, 345, 'SOLD', ru - 0.4, '#2c7a44', 0.08, 48);
  if (pu > 0.4) stamp(1010, 345, 'SOLD', pu - 0.4, '#2c7a44', -0.06, 48);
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
    () => { rr(-170, -130, 340, 260, 10); fs('#f4efe0', 3.5); lf_bmw(0, 38, 0.78, c.t); bigText(0, 96, 'BMW Z3 + ROLEX', 22, INK, 'center', 'Anton'); },
    () => { rr(-170, -130, 340, 260, 10); fs('#1d3328', 3.5); lf_cashCube(-85, -75, 170, 128, 0.3); bigText(0, 92, 'BANK CASH', 28, '#56df86', 'center', 'Anton'); },
    0.03);
  lf_gavel(640, 175, 0.9, clamp((c.t - (hamAt - 0.15)) / 0.35, 0, 1.4));
  if (flip > 0.7) stamp(640, 420, 'SOLD', (flip - 0.7) * 3, '#2c7a44', -0.08, 68);
}, { push: [1.0, 1.06] });

def('auction_hammer:bills_return', c => {
  lf_dayDesk(c.t);
  const slide = ease(clamp(c.tc / 0.75));
  const shrink = lerp(1.0, 0.86, ease(c.u));
  // Surreal Paper Billions vacuum hoses sucking liquidated mansion/BMW/Rolex assets straight back into the bank recovery ledger (all routed well above keyboard y=598!)
  lf_hose([[235, 198], [375, 198], [455, 295], [538, 322]], c.t, true);
  lf_hose([[255, 352], [385, 352], [465, 378], [538, 385]], c.t + 0.55, true);
  lf_hose([[225, 492], [375, 492], [460, 456], [538, 448]], c.t + 1.1, true);
  // Liquidated luxury items left being vacuumed down (watch well clear above keyboard)
  X.save(); X.translate(185, 200); X.scale(shrink, shrink); lf_house(0, 16, 1.05, '#a84e42', '#303848'); X.restore();
  X.save(); X.translate(185, 366); X.scale(shrink, shrink); lf_bmw(0, 14, 0.56, c.t); X.restore();
  X.save(); X.translate(185, 492); X.scale(shrink, shrink); lf_rolex(0, 0, 0.52, c.t); X.restore();
  // Glowing bank recovery ledger receiving the vacuumed cash packets
  glow(745, 390, 290, 'rgba(85,235,140,A)', 0.24);
  rr(525, 195, 440, 385, 10); fs('#162c22', 3.5);
  bigText(745, 232, 'BANK RECOVERY LEDGER', 24, '#79e098', 'center', 'Anton');
  lf_cashCube(lerp(420, 568, slide), 270, 165, 125, 0.25);
  lf_cashCube(lerp(1320, 755, slide), 270, 165, 125, 0.25);
  lf_cashPile(745, lerp(780, 518, slide), 12, 0.95, 0.28);
  lf_tick(1030, 365, a4_u(c, 'banks', 0.35, 0.8), 2.2, '#56df86');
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
  // House, BMW, Rolex popping in on exact spoken words & feeding green bar
  const hu = clamp(a4_u(c, 'house', 0.3, 0.15));
  const cu = clamp(a4_u(c, 'cars', 0.3, 0.65));
  const ju = clamp(a4_u(c, 'jewellery', 0.3, 1.2));
  if (hu > 0) { X.save(); X.translate(230, 325); X.scale(easeOutBack(hu), easeOutBack(hu)); lf_house(0, 20, 1.5, '#a84e42', '#303848'); X.restore(); }
  if (cu > 0) { X.save(); X.translate(235, 525); X.scale(easeOutBack(cu), easeOutBack(cu)); lf_bmw(0, 20, 0.65, c.t); X.restore(); }
  if (ju > 0) { X.save(); X.translate(1035, 420); X.scale(easeOutBack(ju), easeOutBack(ju)); lf_rolex(0, 0, 0.92, c.t); X.restore(); }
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
