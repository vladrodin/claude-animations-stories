// k5_print: Act V "One Fingerprint" (shots recap crest silence guesses print match hotel ferrari colombia rammed haul game paid brixton latif_dock). Prefix k5_.
// Places: the top-down desk (ks_desk), the Flying Squad office + board (ks_squad / ks_board), the vault (ks_vault / ks_boxCU),
// Whites Hotel (ks_hotel), a world map (k5_mapWorld, own), an interview room (k5_intRoom, own), a press table (k5_press, own),
// the Italian court inside Brixton (k5_prison, own), the Old Bailey (ks_bailey / ks_dock).
// Legal: the libel paper shows a blank silhouette and a blacked-out name; Viccei's reported words are a typed card credited to The Times;
// no bubble on Viccei or Latif; the ramming shows no injury; the Brixton court ACQUITTED him (stamped clearly).
// ======================================================================================================================
// HELPERS
// ======================================================================================================================
function k5_star(x, y, r, col = '#f2c14e') { X.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; X.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } X.closePath(); fs(col, 2.5); }
function k5_tape(x, y, text, size = 22, rot = -0.03, col = 'rgba(232,214,160,.95)', ink = '#1b1c26') {   // a strip of masking tape written on (a prop, not UI)
  X.save(); X.translate(x, y); X.rotate(rot); X.font = `bold ${size}px Hand`; const w = X.measureText(text).width + size * 1.4, h = size * 1.5;
  X.fillStyle = col; X.beginPath(); X.moveTo(-w / 2, -h / 2); for (let i = 0; i <= 5; i++) X.lineTo(-w / 2 + (i % 2) * 5, -h / 2 + i * h / 5); for (let i = 5; i >= 0; i--) X.lineTo(w / 2 - ((i + 1) % 2) * 5, -h / 2 + i * h / 5); X.closePath(); X.fill();
  bigText(0, 2, text, size, ink); X.restore();
}
function k5_latifCard(x, y, s, rot, t, o = {}) {   // Latif's photo on the board; o.label (tape under it), o.star 0..1, o.starFall 0..1 (star drops off), o.flip 0..1 (turned over: the back reads DEFENDANT)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const f = o.flip || 0, k = Math.cos(Math.PI * clamp(f));
  X.save(); X.scale(Math.max(0.02, Math.abs(k)), 1);
  if (k >= 0) {
    photo(0, 0, 200, 250, (cx, cy) => { X.fillStyle = '#9fb0a8'; X.fillRect(-100, -130, 200, 260); ks_latif({ x: 0, y: cy + 46, s: 0.62, t, eyes: 'dot', mouth: 'smile' }); }, 0, 'LATIF');
    if (o.label) k5_tape(0, 150, o.label, 24, 0.03);
    if (o.star > 0 && !(o.starFall > 0)) { const q = easeOutBack(clamp(o.star)); X.save(); X.translate(70, -98); X.scale(q, q); X.rotate(0.2); k5_star(0, 0, 30); X.restore(); glint(84, -112, 0.8, t); }
  } else {
    rr(-100, -125, 200, 250, 3); fs('#f4efe2', 3); line(-80, -60, 80, -60, 2, 'rgba(0,0,0,.2)'); line(-80, 70, 80, 70, 2, 'rgba(0,0,0,.2)');
    X.save(); X.rotate(-0.12); ks_fit(0, 4, 'DEFENDANT', 176, 40, '#b0302a', 'Anton'); X.restore(); bigText(0, 100, 'LATIF', 18, '#333', 'center', 'Anton');
  }
  X.restore(); pin(0, -100);
  if (o.starFall > 0) { const u = clamp(o.starFall), fx = 70 + u * 30, fy = -98 + u * u * 700; X.save(); X.translate(fx, fy); X.rotate(0.2 + u * 5); k5_star(0, 0, 30); X.restore(); }
  X.restore();
}
function k5_viccPhoto(x, y, s, rot, t, o = {}) {   // Viccei's photo: suit, sunglasses
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  photo(0, 0, 200, 250, (cx, cy) => { X.fillStyle = '#b8a890'; X.fillRect(-100, -130, 200, 260); ks_viccei({ x: 0, y: cy + 46, s: 0.62, t, shades: 1, mouth: 'smile' }); }, 0, 'VICCEI');
  pin(0, -100); X.restore();
}
function k5_indexCard(x, y, s, rot, title, lines = [], o = {}) {   // a ruled index card: title in red caps, handwritten lines (o.n = how many lines show)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); if (o.shadow !== false) ks_shadow(0, 0, 300, 190, 0.3);
  rr(-150, -95, 300, 190, 3); fs('#fbf8ee', 2.5); line(-150, -50, 150, -50, 2, 'rgba(200,60,60,.6)');
  for (let i = 0; i < 4; i++) line(-140, -14 + i * 30, 140, -14 + i * 30, 1.5, 'rgba(60,110,160,.35)');
  ks_fit(0, -72, title, 270, 30, '#a8322a', 'Anton');
  lines.slice(0, o.n ?? lines.length).forEach((l, i) => ks_fit(0, -28 + i * 30, l, 260, 22, '#1d2a5a'));
  X.restore();
}
function k5_stampHit(x, y, text, u, col = '#b0302a', rot = -0.08, size = 64, t = 0) {   // a big rubber stamp: comes down (u 0..0.5), hits, lifts away leaving the ink
  const down = u < 0.5 ? ease(u / 0.5) : 1 - ease((u - 0.6) / 0.4), hit = u >= 0.5;
  if (hit) { X.save(); X.translate(x, y); X.rotate(rot); X.globalAlpha = 0.92; X.font = `bold ${size}px Anton`; const w = X.measureText(text).width + 50;
    rr(-w / 2, -size * 0.75, w, size * 1.5, 10); X.lineWidth = 7; X.strokeStyle = col; X.stroke(); bigText(0, 4, text, size, col, 'center', 'Anton'); X.restore(); }
  const sy = y - 60 - (1 - down) * 520; X.save(); X.translate(x, sy); X.rotate(rot);
  ell(0, 70, 170, 26); X.fillStyle = 'rgba(0,0,0,.25)'; if (down > 0.7) X.fill();
  rr(-190, 30, 380, 40, 6); fs('#5a2a20', 3); rr(-170, 0, 340, 34, 6); fs('#7a4a30', 3); rr(-30, -120, 60, 124, 14); fs('#8a5a38', 3); circ(0, -140, 52); fs('#6a3a28', 3); X.restore();
}
function k5_fly(x, y, t, land = 1) {   // a house fly: buzzing loop, then landed (land 0..1)
  const fx = lerp(x + Math.cos(t * 7) * 140 + Math.sin(t * 13) * 30, x, ease(land)), fy = lerp(y - 120 + Math.sin(t * 9) * 60, y, ease(land));
  X.save(); X.translate(fx, fy); const flap = land >= 1 ? Math.sin(t * 4) * 0.2 : Math.sin(t * 80) * 0.6;
  for (const k of [-1, 1]) { X.save(); X.rotate(k * (0.6 + flap)); ell(k * 8, -8, 10, 5); X.fillStyle = 'rgba(220,235,255,.7)'; X.fill(); X.lineWidth = 1; X.strokeStyle = INK; X.stroke(); X.restore(); }
  ell(0, 0, 7, 9); fs('#1d1d22', 1.5); circ(0, -9, 5); fs('#5a2020', 1.5); X.restore();
}
function k5_dust(x, y, w, h, t, n = 30, a = 0.5) { for (let i = 0; i < n; i++) { const px = x + rnd(i) * w + Math.sin(t * 0.7 + i) * 12, py = y + ((rnd(i + 9) * h - t * 10 * (0.5 + rnd(i + 3))) % h + h) % h; circ(px, py, 1.5 + rnd(i + 4) * 2); fs(`rgba(255,240,210,${a * (0.4 + 0.6 * rnd(i + 2))})`, 0); } }
function k5_folder(x, y, s, rot, label, o = {}) {   // a manila folder lying flat (front-on on a surface); o.dust 0..1, o.stamp text, o.stampU
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 380, 120, 0.3);
  rr(-190, -64, 120, 24, 6); fs('#c6a466', 2.5); rr(-190, -48, 380, 110, 5); fs('#d9b97a', 3); ks_fit(-130, -52, '', 100, 14, '#333');
  rr(-150, -30, 220, 40, 3); fs('#f4efe2', 2); ks_fit(-40, -9, label, 200, 24, '#2a2a2a', 'Anton');
  if (o.stamp && (o.stampU ?? 1) > 0) { X.save(); X.translate(110, 20); X.rotate(-0.12); X.globalAlpha = clamp((o.stampU ?? 1) * 3); rr(-90, -22, 180, 44, 6); X.lineWidth = 4; X.strokeStyle = '#b0302a'; X.stroke(); ks_fit(0, 2, o.stamp, 160, 26, '#b0302a', 'Anton'); X.restore(); }
  if (o.dust) { X.fillStyle = `rgba(200,200,190,${0.45 * o.dust})`; X.fillRect(-190, -48, 380, 110); for (let i = 0; i < 70; i++) { circ(-185 + rnd(i) * 370, -44 + rnd(i + 3) * 100, 1.5); fs(`rgba(120,110,100,${0.6 * o.dust})`, 0); } }
  X.restore();
}
function k5_det(o) { ks_det(o); }
const K5_DETS = [{}, { col: '#4a5a6a', col2: '#e8e2d3', tie: '#2a2a2a', hair: 'side', hairCol: '#1e1a16' }, { col: '#5a4a3a', col2: '#e8e2d3', tie: '#2b3a5a', hair: 'bald', tache: 1, hairCol: '#4a3a2a' }];
function k5_detN(i, o) { ks_det(Object.assign({}, K5_DETS[i % 3], o)); }
// ======================================================================================================================
// RECAP: the desk so far
// ======================================================================================================================
const K5_RECAP = { notice: [300, 340], latif: [620, 300], ledger: [930, 520], susp: [990, 250] };
function k5_recapDesk(c, o = {}) {
  const t = c.t; ks_desk(t);
  ks_notice(K5_RECAP.notice[0], K5_RECAP.notice[1], 0.62, -0.05, {});
  ks_vaultIcon(170, 560, 1.3, 1, 0.4, t); k5_tape(300, 600, 'SUNDAY · JULY 1987', 18, 0.02);
  X.save(); X.translate(K5_RECAP.latif[0], K5_RECAP.latif[1]); ks_shadow(0, 0, 200, 250, 0.35); X.restore();
  k5_latifCard(K5_RECAP.latif[0], K5_RECAP.latif[1], 0.9, 0.04, t, { star: 1, label: o.victim ? 'VICTIM' : 'THE OWNER' });
  ks_ledger(K5_RECAP.ledger[0], K5_RECAP.ledger[1], 0.36, { rows: [['JEWELLERY', '£ ?'], ['CASH', '£ ?'], ['GOLD', '£ ?']], right: () => bigText(183, 10, '?', 260, '#1d2a5a') });
  if (o.susp !== undefined) { const u = ease(o.susp), sx = lerp(1300, K5_RECAP.susp[0], u), sy = lerp(-80, K5_RECAP.susp[1], u);
    k5_indexCard(sx, sy, 1, lerp(-0.4, 0.05, u), 'SUSPECTS', [], {});
    if (o.susp < 1.2) ks_hand(sx + 120, sy - 40, -2.3, 0.9, '#3a4a5a', '#e8e2d3'); }
}
def('recap:desk_top', c => {
  const i = ks_i(c), t = c.t;
  if (i === 0) { const z = lerp(1, 1.06, c.u); X.save(); ks_cam(640, 380, z); k5_recapDesk(c); X.restore(); return; }
  if (i === 1) { const z = lerp(1.7, 1.85, c.u); X.save(); ks_cam(lerp(280, 320, c.u), 360, z); k5_recapDesk(c); X.restore();
    ks_tag(940, 160, 'EMPTIED', ks_u(c, 'emptied'), 34, '#c0392b'); return; }
  if (i === 2) { const z = lerp(1.8, 1.95, c.u); X.save(); ks_cam(620, 330, z); k5_recapDesk(c, { victim: c.since('victim') > 0 }); X.restore();
    ks_tag(1000, 160, 'THE OWNER', ks_cu(c, 0.4, 0.1), 30); return; }
  // i === 4: the empty SUSPECTS card laid down
  const z = lerp(1.5, 1.62, c.u); X.save(); ks_cam(900, 300, z); k5_recapDesk(c, { susp: ks_cu(c, 0.6, 0.05) }); X.restore();
  ks_tag(640, 640, 'NO SUSPECTS', ks_u(c, 'suspects'), 32, '#c0392b');
}, { push: [1, 1] });
def('recap:ledger_cu', c => {
  const t = c.t; ks_desk(t);
  ks_ledger(640, 370, 1.35, { rows: [['JEWELLERY', '£ ?'], ['CASH', '£ ?'], ['GOLD', '£ ?'], ['WATCHES', '£ ?'], ['', ''], ['TOTAL', '£ ???']], rowsU: clamp(c.tc / 1.2),
    right: () => { const u = ks_u(c, 'gone', 0.5); X.save(); X.translate(183, 10); X.scale(lerp(0.4, 1, ease(u)), lerp(0.4, 1, ease(u))); X.globalAlpha = clamp(u * 2); bigText(0, 0, '?', 300, '#1d2a5a'); X.restore(); } });
  ks_pencil(lerp(980, 900, ease(c.u)), lerp(560, 520, ease(c.u)), -0.7, 1.1);
  ks_tag(640, 670, 'HOW MUCH?', ks_u(c, 'much'), 30);
}, { push: [1, 1.06], focus: [640, 380] });
// ======================================================================================================================
// THE FLYING SQUAD OFFICE (own little board so it can stay bare)
// ======================================================================================================================
function k5_noticePhoto(x, y, s, rot) {   // a snapshot of the polite notice on the door
  X.save(); X.translate(x, y); X.scale(s, s); photo(0, 0, 170, 210, (cx, cy) => { X.fillStyle = '#2a4555'; X.fillRect(-90, -120, 180, 240); ks_notice(0, -20, 0.36, 0, { shadow: false }); }, rot, 'THE DOOR'); pin(0, -86); X.restore();
}
function k5_boardSmall(c, o = {}) {   // the board in the squad wide: cork 430..850 x 110..380
  rr(430, 110, 420, 270, 6); fs('#8a6a44', 5); rr(540, 92, 200, 34, 3); fs('#f4efe2', 2.5); ks_fit(640, 109, o.title || 'OPERATION CREST', 186, 20, '#7a1f1f', 'Anton');
  if (o.door) { X.save(); X.translate(640, 250); X.scale(0.42, 0.42); k5_noticePhoto(0, 0, 1, 0.02); X.restore(); }
  if (o.extra) o.extra();
}
function k5_squad(c, o = {}) { ks_squad(c, Object.assign({ board: false }, o, { behind: () => { k5_boardSmall(c, o); if (o.behind) o.behind(); } })); }
function k5_phoneRing(x, y, t, on) { if (!on) return; const k = Math.sin(t * 40) > 0 ? 1 : -1; for (const d of [-1, 1]) { line(x + d * 30, y - 30, x + d * 44, y - 44 + k * 3, 3, '#f2c14e'); line(x + d * 36, y - 20, x + d * 54, y - 26, 3, '#f2c14e'); } }
def('crest:squad_wide', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) {   // the office at work: one on the phone, one typing, the phone on the right desk ringing
    k5_squad(c, { behind: () => {
      k5_detN(0, { x: 170, y: 560, s: 0.95, pose: 'phone', face: 1, t, mouth: 'talk' });
      k5_detN(1, { x: 1090, y: 560, s: 0.95, pose: 'sit', face: -1, t });
    } });
    k5_phoneRing(980 + 110 * -1, 510, t, true);
    return;
  }
  // detectives turn to the board; the third walks to it and pins the photo of the centre's door
  const turn = c.tc > 0.25 ? -1 : 1, walkU = ease(clamp(c.tc / 1.2)), px = lerp(1200, 940, walkU), pinned = c.tc > 1.4;
  k5_squad(c, { door: pinned, behind: () => {
    k5_detN(0, { x: 170, y: 560, s: 0.95, pose: 'sit', face: c.tc > 0.25 ? 1 : -1, t, eyes: c.tc > 0.25 ? 'dot' : 'down' });
    k5_detN(1, { x: 1090, y: 560, s: 0.95, pose: 'sit', face: turn, t });
  }, front: () => {
    shadowAt(px, 702, 90); if (walkU < 1) k5_detN(2, { x: px, y: 700, s: 0.95, face: -1, walk: 1, t, hold: (hx, hy) => { X.save(); X.translate(hx, hy); X.scale(0.5, 0.5); k5_noticePhoto(0, 0, 1, 0.1); X.restore(); } });
    else if (!pinned) k5_detN(2, { x: px, y: 700, s: 0.95, face: -1, pose: 'phone', t });
    else k5_detN(2, { x: px, y: 700, s: 0.95, face: 1, t });
  } });
}, { push: [1, 1.06], focus: [640, 300] });
def('crest:stamp_cu', c => {
  const t = c.t; ks_desk(t, true);
  const u = clamp(c.tc / 0.9), sh = u > 0.5 && u < 0.62 ? Math.sin(c.tc * 90) * 6 : 0;
  X.save(); X.translate(sh, sh * 0.5);
  X.save(); X.translate(640, 380); X.scale(2.4, 2.4); k5_folder(0, 0, 1, -0.02, 'KNIGHTSBRIDGE 12.7.87'); X.restore();
  k5_stampHit(820, 470, 'OPERATION CREST', u, '#b0302a', -0.08, 66, t);
  X.restore();
  ks_tag(640, 90, 'THE FLYING SQUAD', ks_cu(c, 0.4, 0.1), 32);
}, { push: [1, 1.04], focus: [700, 420] });
def('crest:board_cu', c => {   // the top of a filing cabinet: the old dusty BRINK'S-MAT 1983 folder; the new OPERATION CREST folder lands beside it
  const t = c.t; room(420, '#213247', '#5a5e66', false);
  rr(80, 60, 360, 260, 4); fs('#8a6a44', 4); for (let i = 0; i < 3; i++) { photo(150 + i * 110, 170, 70, 90, (cx, cy) => { circ(0, cy - 18, 18); fs(SKIN, 1.5); }, (rnd(i) - 0.5) * 0.2); pin(150 + i * 110, 140); }
  stripLight(860, 0, 400, t, 1);
  rr(-200, 420, W + 400, 400, 0); fs('#5a5e66', 4); rr(-200, 420, W + 400, 24, 0); fs('#6a6e76', 3); for (const x of [300, 980]) { rr(x - 200, 470, 400, 140, 6); fs('#4e525a', 3); rr(x - 50, 520, 100, 18, 4); fs('#c9c9c9', 2); }
  X.save(); X.translate(560, 400); X.scale(1.5, 1.5); k5_folder(0, 0, 1, 0.02, "BRINK'S-MAT 1983", { dust: 1 }); X.restore();
  X.save(); X.strokeStyle = 'rgba(235,235,235,.55)'; X.lineWidth = 1.5; for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(840, 300); X.lineTo(840 - Math.cos(i * 0.28) * 150, 300 + Math.sin(i * 0.28) * 120); X.stroke(); } X.restore();
  k5_dust(260, 120, 700, 320, t, 40, 0.55);
  const gu = ks_u(c, 'gold', 0.4); if (gu > 0) { X.save(); X.translate(330, 330); X.scale(ease(gu), ease(gu)); goldBar(0, 0, 0.9, true); X.restore(); glint(360, 310, 1, t); }
  const lu = ks_u(c, 'operation', 0.35); if (lu > -0.2) { const k = ease(lu), y = lerp(-200, 360, k), sh = lu > 1 && lu < 1.4 ? Math.sin(t * 80) * 4 : 0;
    X.save(); X.translate(840 + sh, y); X.scale(1.4, 1.4); X.rotate(-0.06); k5_folder(0, 0, 1, 0, 'KNIGHTSBRIDGE 1987', { stamp: 'OPERATION CREST', stampU: ks_u(c, 'crest', 0.3) }); X.restore();
    if (lu > 1 && lu < 2) for (let i = 0; i < 10; i++) { circ(620 + i * 50 + Math.sin(i) * 10, 430 - (lu - 1) * 120 * rnd(i + 1), 3); fs('rgba(220,215,200,.6)', 0); } }
  ks_tag(560, 600, 'THE SAME SQUAD', ks_u(c, 'same'), 28);
}, { push: [1, 1.07], focus: [700, 380] });
// ---------- silence ----------
function k5_slumped(c, o = {}) {
  const t = c.t; k5_squad(c, Object.assign({ door: true, behind: () => {
    k5_detN(0, { x: 170, y: 560, s: 0.95, pose: 'sit', face: 1, t, eyes: 'down', mouth: 'frown' });
    k5_detN(1, { x: 1090, y: 560, s: 0.95, pose: 'sit', face: -1, t, eyes: 'down' });
  } }, o));
}
def('silence:squad_wide', c => { k5_slumped(c); });
def('silence:squad_board', c => {   // the bare board: only the snapshot of the polite notice; the calendar runs through two weeks
  const t = c.t; ks_board(c, { title: 'OPERATION CREST' });
  for (const [x, y] of [[240, 260], [1040, 250], [260, 540], [1020, 560], [640, 610]]) pin(x, y, '#3a6aa0');
  k5_noticePhoto(640, 330, 1.25, -0.02);
  const d = Math.min(14, Math.floor(clamp((c.tc - 0.2) / 2.8) * 14)), ph = (c.tc * 5) % 1;
  calendar(1080, 520, 1.25, 'JULY', String(12 + d)); if (d < 14 && ph < 0.4) { X.save(); X.translate(1080, 485); X.rotate(-ph * 1.5); rr(-62, 0, 124, 90, 4); fs('#e8e0cc', 2); X.restore(); }
  ks_tag(1080, 640, '2 WEEKS', ks_u(c, 'weeks'), 30);
  ks_tag(250, 640, 'NO LEADS', ks_u(c, 'underworld', 0.35), 28, '#c0392b');
}, { push: [1, 1.05], focus: [640, 330] });
def('silence:phone_cu', c => {   // a silent telephone; a fly lands on it; a detective drums his fingers
  const t = c.t; ks_desk(t, true); paper(330, 360, 300, 380, -0.08, 9); ashtray(360, 600, 1.4, t);
  X.save(); X.translate(640, 380); X.scale(3.2, 3.2); phone(0, 0, 1); X.restore();
  line(740, 300, 900, 260, 6, '#222'); X.beginPath(); X.moveTo(900, 260); X.bezierCurveTo(1000, 230, 1060, 380, 1180, 360); X.lineWidth = 6; X.strokeStyle = '#222'; X.stroke();
  k5_fly(640, 270, t, clamp((c.tc - 0.4) / 0.6));
  rr(1100, 540, 300, 110, 40); fs('#a88f62', 3); rr(1080, 548, 34, 94, 10); fs('#e8e2d3', 2.5); ell(1040, 600, 62, 48); fs(SKIN, 3);
  for (let i = 0; i < 4; i++) { const tap = Math.max(0, Math.sin(t * 14 - i * 0.9)) * 12; X.save(); X.translate(970 + i * 30, 572 - tap - Math.abs(i - 1.5) * 6); ell(0, 0, 14, 22); fs(SKIN, 3); X.restore(); }
  ks_bub(c, 0.3, 980, 150, ['Anything?'], { tail: [1180, 260] });
  person(Object.assign({}, KS_CAST.det, { x: 1230, y: 800, s: 1.5, face: -1, t, eyes: 'down', mouth: 'frown' }));
}, { push: [1, 1.05], focus: [640, 360] });
def('silence:board_cu', c => {
  const t = c.t, n = ks_n(c); ks_board(c, { title: 'OPERATION CREST' });
  k5_noticePhoto(360, 330, 1.0, -0.03);
  if (n === 0) {   // INSIDE HELP?  a detective looks at the card from behind
    const u = ks_cu(c, 0.35, 0.1); X.save(); X.translate(820, lerp(150, 300, ease(u))); X.rotate(0.04); k5_indexCard(0, 0, 1.25, 0, 'INSIDE HELP?', ['who had keys?', 'who knew the codes?'], { n: c.tc > 1 ? 2 : c.tc > 0.6 ? 1 : 0 }); pin(0, -110); X.restore();
    stringLine([[360, 250], [820, 220]], '#c0392b', clamp((c.tc - 0.4) / 0.6));
    ks_back({ x: 210, y: 900, s: 1.6, t, col: '#4a5a6a', hairCol: '#1e1a16', glove: false });
    ks_bub(c, 0.2, 470, 520, ['Nothing.'], { tail: [270, 620] });
    return;
  }
  // Latif's photo pinned up as WITNESS, with a gold star
  const u = ks_cu(c, 0.4, 0.05), y = lerp(-200, 340, easeOutBack(clamp(u)));
  X.save(); X.translate(1110, 200); k5_indexCard(0, 0, 0.7, 0.05, 'INSIDE HELP?', ['who had keys?'], { shadow: false }); pin(0, -64); X.restore();
  k5_latifCard(780, y, 1.05, 0.04, t, { label: 'WITNESS', star: ks_u(c, 'model', 0.4) });
  ks_tag(780, 660, 'NOT A SUSPECT', ks_u(c, 'suspect'), 30, '#3a8a50');
}, { push: [1, 1.05], focus: [640, 330] });
// ======================================================================================================================
// GUESSES: the newspapers (invented mastheads; the businessman is a blank silhouette and a blacked-out name)
// ======================================================================================================================
function k5_libelPaper(x, y, s, rot) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 340, 440, 0.35);
  rr(-170, -220, 340, 440, 3); fs('#efeadb'); bigText(0, -194, 'THE SUNDAY LAMP', 22, '#333', 'center', 'Anton'); line(-150, -172, 150, -172, 2); bigText(0, -162, 'LONDON · 1987', 10, '#666');
  rr(-150, -150, 300, 46, 3); fs('#111', 0); rr(-150, -96, 230, 40, 3); fs('#111', 0);   // libel: the headline is blacked out, never repeated
  rr(-150, -42, 130, 150, 2); fs('#9aa4ae', 2); rr(-122, 40, 74, 68, 22); fs('#1e2230', 0); circ(-85, 8, 30); fs('#1e2230', 0); bigText(-85, 8, '?', 34, '#9aa4ae', 'center', 'Anton');
  bigText(-6, -30, 'Mr', 16, '#333', 'left'); rr(22, -40, 128, 20, 2); fs('#111', 0);
  for (let i = 0; i < 7; i++) line(-6, -2 + i * 16, 150, -2 + i * 16, 3, 'rgba(0,0,0,.3)');
  for (let i = 0; i < 5; i++) line(-150, 130 + i * 18, 150, 130 + i * 18, 3, 'rgba(0,0,0,.3)'); X.restore();
}
const K5_HEADS = [['WHO DID IT?', '', 'THE LAMPLIGHT GAZETTE', 320, 330, -0.12], ['INSIDE JOB?', '', 'THE EVENING BELL', 960, 320, 0.1], ['WHERE IS', 'THE LOOT?', 'THE LONDON TICKER', 470, 420, 0.06]];
function k5_guessPapers(c, k) {   // k papers have landed (fractional = the next one is landing)
  K5_HEADS.forEach(([a, b, m, x, y, r], i) => { const u = clamp(k - i); if (u <= 0) return; const e = ease(u); X.save(); X.translate(0, (1 - e) * -500); ks_news(x, y, lerp(1.4, 1, e), r + (1 - e) * 0.4, a, b, '', m); X.restore(); });
}
def('guesses:desk_top', c => {
  const t = c.t, i = ks_i(c); ks_desk(t);
  if (i === 0) { ks_file(640, 380, 1, -0.03, ease(clamp(c.tc / 0.8)), t, { tab: 'OPERATION CREST', inside: () => { bigText(-150, -150, 'LEADS:', 34, '#333', 'left', 'Anton'); bigText(0, -40, '—', 90, '#b0302a', 'center', 'Anton'); } });
    ks_tag(640, 650, 'NOTHING', ks_u(c, 'nothing'), 30, '#c0392b'); return; }
  if (i === 1) { k5_guessPapers(c, 0.3 + c.tc / 0.55); ks_tag(640, 660, 'GUESSES', ks_u(c, 'guessed'), 30); return; }
  k5_guessPapers(c, 3);
  if (i === 2) { const u = ks_u(c, 'sunday', 0.4), e = ease(u); X.save(); X.translate(0, (1 - e) * -600); k5_libelPaper(700, 370, lerp(1.5, 1.25, e), lerp(0.3, -0.03, e)); X.restore(); return; }
  // i === 3: eighteen months later: a calendar flips 1987 -> 1989; damages paid
  k5_libelPaper(560, 370, 1.25, -0.03);
  const fu = clamp((c.tc - 0.3) / 1.4), yr = fu < 0.5 ? '1987' : fu < 1 ? '1988' : '1989', ph = (fu * 18) % 1;
  calendar(1000, 260, 1.6, 'YEAR', yr); if (fu > 0 && fu < 1 && ph < 0.5) { X.save(); X.translate(1000, 210); X.rotate(-ph * 1.8); rr(-80, 0, 160, 140, 4); fs('#e8e0cc', 2); X.restore(); }
  ks_tag(1000, 420, '18 MONTHS LATER', ks_u(c, 'eighteen'), 26);
  const cu = ks_u(c, 'damages', 0.4); if (cu > 0) { cash(lerp(1300, 1010, ease(cu)), 560, 1.3, -0.1); }
  ks_tag(1000, 650, 'LIBEL DAMAGES PAID', ks_u(c, 'libel'), 28, '#3a8a50');
}, { push: [1, 1.04] });
def('guesses:stamp_cu', c => {
  const t = c.t; ks_desk(t); X.save(); X.translate(640, 300); X.scale(2.1, 2.1); X.translate(-640, -300); k5_libelPaper(640, 360, 1.25, -0.03); X.restore();
  const u = clamp((c.tc - 0.05) / 0.9), sh = u > 0.5 && u < 0.6 ? Math.sin(c.tc * 90) * 6 : 0;
  X.save(); X.translate(sh, 0); k5_stampHit(640, 420, 'WHOLLY UNFOUNDED', u, '#b0302a', -0.1, 70, t); X.restore();
}, { push: [1, 1.04], focus: [640, 420] });
// ======================================================================================================================
// PRINT: the fingerprint on a box door
// ======================================================================================================================
function k5_brush(x, y, ang, s = 1) {   // a fingerprint brush: handle + a fan of soft bristles at (x,y)
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  for (let i = -5; i <= 5; i++) line(0, 0, 70, i * 4, 3, '#2a2420'); X.beginPath(); X.ellipse(-4, 0, 16, 26, 0, Math.PI * 0.5, Math.PI * 1.5); fs('#1e1a16', 2);
  rr(66, -8, 30, 16, 4); fs('#b8923a', 2.5); rr(94, -6, 230, 12, 6); fs('#5a3a22', 2.5); X.restore();
}
function k5_magnifier(x, y, s = 1, ang = 0.6, t = 0) { X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s); rr(20, -6, 70, 12, 5); fs('#3a2a22', 2.5); circ(0, 0, 26); fs('rgba(200,230,255,.35)', 4); X.beginPath(); X.arc(0, 0, 18, 3.6, 4.4); X.lineWidth = 3; X.strokeStyle = 'rgba(255,255,255,.7)'; X.stroke(); X.restore(); }
def('print:box_cu', c => {
  const t = c.t, pu = ks_u(c, 'fingerprint', 0.8), dust = clamp(c.tc / 1.5);
  ks_boxCU(t, { num: 1416, buckle: 0.35, print: clamp(pu) });
  for (let i = 0; i < 26 * dust; i++) { const a = rnd(i) * 6.3, r = 20 + rnd(i + 4) * 70; circ(510 + Math.cos(a) * r, 488 + Math.sin(a) * r * 1.2, 1.5 + rnd(i + 2) * 2); fs('rgba(40,44,52,.5)', 0); }
  const sw = Math.sin(t * 7) * 0.5, bx = 510 + Math.cos(sw * 2) * 40 * (1 - clamp(pu)), by = 488 + Math.sin(t * 7) * 30 * (1 - clamp(pu)) - clamp(pu) * 60;
  k5_brush(bx + 20, by + 10, 0.55 + sw * 0.3, 1.3);
  ks_hand(bx + 230, by + 170, -0.95, 0.95, '#a88f62', '#e8e2d3', '#eef0f4');
  if (pu > 0 && pu < 1.4) for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.3, r = 90 + pu * 60; line(510 + Math.cos(a) * r, 488 + Math.sin(a) * r, 510 + Math.cos(a) * (r + 24), 488 + Math.sin(a) * (r + 24), 4, `rgba(160,230,255,${1 - pu / 1.4})`); }
  ks_tag(980, 600, 'ONE FINGERPRINT', ks_u(c, 'fingerprint', 0.35, ) - 1.2, 32, '#20242f');
}, { push: [1, 1.18], focus: [510, 488] });
def('print:vault_wide', c => {
  const t = c.t, p = ks_vaultAt(-170, 1.45), g = ks_u(c, 'gloves');
  ks_vault(t, { smashed: 1, debris: 0.8, behind: () => {
    shadowAt(p.x, p.y, 120 * p.s);
    ks_det({ x: p.x, y: p.y, s: p.s, face: -1, pose: 'point', t, eyes: 'wide', mouth: g > 0 ? 'o' : '' });
    const hx = p.x - 92 * p.s, hy = p.y + (-70 - 84 + 6 + 12 - 10) * p.s; k5_magnifier(hx - 20 * p.s, hy - 8 * p.s, p.s * 1.6, 2.6, t);
    glow(hx - 120 * p.s, hy - 10 * p.s, 70, 'rgba(120,220,255,A)', 0.5 + 0.2 * Math.sin(t * 5));
  } });
  ks_tag(860, 140, 'NO GLOVES', g, 34, '#c0392b');
}, { push: [1, 1.06], focus: [460, 360] });
// ======================================================================================================================
// MATCH: ten days in the files; the card from Italy
// ======================================================================================================================
function k5_cardBank(x, y, t, flick = 1) {   // a bank of card-index drawers on a stand, two drawers pulled out, cards flicking up
  rr(x - 170, y - 150, 340, 150, 4); fs('#7a5a3a', 3);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { rr(x - 160 + i * 82, y - 142 + r * 48, 74, 40, 3); fs('#8a6a44', 2); rr(x - 135 + i * 82, y - 128 + r * 48, 24, 8, 2); fs('#c9c9c9', 1.5); }
  for (const dx of [-95, 70]) { rr(x + dx - 40, y - 172, 80, 40, 2); fs('#8a6a44', 2.5); for (let k = 0; k < 6; k++) { const up = flick && rnd(k + dx + Math.floor(t * 8)) < 0.3 ? 10 : 0; rr(x + dx - 34 + k * 11, y - 200 - up, 10, 34, 1); fs('#f4efe2', 1.2); } }
  line(x - 150, y, x - 150, y + 120, 6, '#3a2a1a'); line(x + 150, y, x + 150, y + 120, 6, '#3a2a1a');
}
function k5_printBig(x, y, s, o = {}) {   // a big fingerprint (whorl + loops); o.col, o.glow
  X.save(); X.translate(x, y); X.scale(s, s); X.lineCap = 'round';
  for (let k = 0; k < 11; k++) { const a = 8 + k * 7, b = 12 + k * 9; X.beginPath(); X.ellipse(0, 0, a, b, 0, (k % 3) * 0.3 + 0.2, Math.PI * 2 - 0.4 + (k % 2) * 0.3); X.lineWidth = 3.4; X.strokeStyle = o.col || 'rgba(30,30,40,.75)'; X.stroke(); }
  X.restore(); if (o.glow) glow(x, y, 120 * s, 'rgba(120,220,255,A)', 0.5 * o.glow);
}
function k5_envelope(x, y, s, rot, o = {}) {   // an airmail envelope from Italy: chevron border, a tricolour stamp, a round postmark
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 520, 320, 0.35);
  rr(-260, -160, 520, 320, 6); fs('#f4efe2', 3); X.save(); rr(-260, -160, 520, 320, 6); X.clip(); for (let i = 0; i < 40; i++) { const col = i % 2 ? '#c0392b' : '#2a4a8a'; X.save(); X.translate(-280 + i * 28, -160); X.rotate(0.6); X.fillStyle = col; X.fillRect(0, -6, 30, 12); X.restore(); X.save(); X.translate(-280 + i * 28, 160); X.rotate(0.6); X.fillStyle = col; X.fillRect(0, -6, 30, 12); X.restore(); } X.restore();
  rr(130, -130, 100, 110, 3); fs('#fbf8ee', 2); rr(140, -120, 27, 90, 0); fs('#2f8a4a', 0); rr(167, -120, 27, 90, 0); fs('#f4f1ea', 0); rr(194, -120, 27, 90, 0); fs('#c0392b', 0); bigText(180, -36, 'ITALIA', 13, '#222', 'center', 'Anton');
  circ(90, -70, 46); X.lineWidth = 3; X.strokeStyle = 'rgba(40,40,60,.6)'; X.stroke(); bigText(90, -76, 'ROMA', 16, 'rgba(40,40,60,.7)', 'center', 'Anton'); bigText(90, -56, '1987', 14, 'rgba(40,40,60,.7)', 'center', 'Anton');
  bigText(-230, -110, 'PAR AVION', 20, '#2a4a8a', 'left', 'Anton');
  bigText(-60, 30, 'SCOTLAND YARD', 30, '#1d2a5a'); bigText(-60, 70, 'LONDON', 24, '#1d2a5a');
  X.restore();
}
def('match:squad_wide', c => {
  const t = c.t, d = 1 + Math.min(9, Math.floor(clamp((c.tc - 0.4) / 3.2) * 10));
  k5_squad(c, { cal: ['DAY', String(d)], front: () => {
    k5_cardBank(640, 560, t);
    ks_det({ x: 400, y: 700, s: 0.92, face: 1, pose: 'carry', t, eyes: 'down', col: '#5a5e66', hair: 'grey', hold: (hx, hy) => k5_magnifier(hx + 6, hy - 20, 0.9, -0.4, t) });
    ks_det({ x: 880, y: 700, s: 0.92, face: -1, pose: 'carry', t: t + 3, eyes: 'down', col: '#3f4a3a', hair: 'curly', hairCol: '#2a2018', hold: (hx, hy) => { rr(hx - 16, hy - 26, 32, 40, 2); fs('#f4efe2', 2); } });
    shadowAt(400, 702, 90); shadowAt(880, 702, 90);
  } });
  ks_tag(1170, 300, '10 DAYS', ks_u(c, 'days'), 28);
}, { push: [1, 1.06], focus: [640, 420] });
def('match:card_cu', c => {
  const t = c.t, n = ks_n(c); ks_desk(t);
  if (n === 0) {   // two prints side by side; the lines line up and glow
    const u = clamp(c.tc / 0.7), m = ks_u(c, 'match', 0.4);
    X.save(); X.translate(380, 360); X.rotate(-0.04); ks_shadow(0, 0, 400, 460); rr(-200, -230, 400, 460, 4); fs('#fbf8ee', 3); bigText(0, -195, 'FROM THE VAULT', 26, '#333', 'center', 'Anton'); X.restore();
    X.save(); X.translate(900, 360); X.rotate(0.04); ks_shadow(0, 0, 400, 460); rr(-200, -230, 400, 460, 4); fs('#fbf8ee', 3); bigText(0, -195, 'FROM ITALY', 26, '#333', 'center', 'Anton'); X.restore();
    k5_printBig(380, 380, 1.9, { glow: clamp(m) }); k5_printBig(lerp(1000, 900, ease(u)), 380, 1.9, { glow: clamp(m) });
    if (m > 0) { const pts = [[-40, -60], [30, 10], [-10, 70], [60, -80]]; pts.forEach(([a, b], i) => { const k = clamp(m * 2 - i * 0.3); if (k > 0) { dotted(380 + a, 380 + b, 900 + a, 380 + b, k, '#c0392b', 3); circ(380 + a, 380 + b, 9); fs(null, 3); circ(900 + a, 380 + b, 9); fs(null, 3); } }); }
    ks_tag(640, 660, 'MATCH', m, 40, '#3a8a50'); return;
  }
  if (n === 1) {   // the envelope from Italy; the card slides out
    k5_envelope(560, 380, 1.15, -0.05);
    const u = ease(clamp((c.tc - 0.6) / 1.2)); ks_printCard(lerp(560, 900, u), lerp(380, 300, u), 0.95, lerp(-0.05, 0.08, u), { glow: clamp((c.tc - 1.6) / 0.6), label: 'SENT BY ITALY' });
    ks_tag(900, 600, 'MONTHS BEFORE', ks_u(c, 'months'), 30); return;
  }
  // a dusty file drawer sliding shut
  room(720, '#5a5e66', '#5a5e66', false); const u = ease(clamp(c.tc / 0.9));
  for (let r = 0; r < 2; r++) { rr(240, 40 + r * 330, 800, 300, 6); fs('#6a6e76', 3); }
  X.save(); X.translate(0, 0); const dy = 370, out = lerp(220, 0, u);
  rr(240 - out * 0.2, dy - out * 0.15, 800 + out * 0.4, 300 + out * 0.3, 6); fs('#7a7e86', 4); rr(560, dy + 60, 160, 40, 8); fs('#c9c9c9', 3); rr(590, dy + 130, 100, 50, 3); fs('#f4efe2', 2); bigText(640, dy + 155, 'ITALY', 20, '#333', 'center', 'Anton'); X.restore();
  if (u > 0.85) for (let i = 0; i < 24; i++) { const k = clamp((c.tc - 0.8) / 1.2), a = rnd(i) * Math.PI, r = 40 + k * 260 * rnd(i + 3); circ(640 + Math.cos(a) * r * 2, dy - 10 - Math.sin(a) * r * 0.6, 6 + rnd(i) * 10); fs(`rgba(220,215,200,${0.5 * (1 - k)})`, 0); }
  ks_tag(640, 120, 'IN A FILE ALL ALONG', ks_u(c, 'along', 0.3) + 0.6, 32);
}, { push: [1, 1.05] });
// ======================================================================================================================
// HOTEL + FERRARI
// ======================================================================================================================
function k5_ferrari(x, y, s = 1, f = 1, o = {}) {   // a new black sports car, front at +x, wheels on y; o.dent 0..1 (front wing crumples), o.driver(), o.spin, o.gleam 0..1
  X.save(); X.translate(x, y); X.scale(s * f, s); const d = o.dent || 0;
  ell(0, 0, 200, 14); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  const win = () => { X.beginPath(); X.moveTo(-44, -86); X.quadraticCurveTo(-12, -114, 30, -113); X.lineTo(30, -86); X.closePath(); X.moveTo(40, -113); X.quadraticCurveTo(76, -112, 100, -86); X.lineTo(40, -86); X.closePath(); };
  win(); fs('#5d7488', 2); if (o.driver) { X.save(); win(); X.clip(); o.driver(); X.restore(); } win(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke();
  X.beginPath(); X.moveTo(-182, -30); X.lineTo(-186, -62); X.quadraticCurveTo(-150, -80, -90, -82); X.lineTo(-56, -86); X.lineTo(110, -86); X.quadraticCurveTo(160, -80, 186 - d * 40, -62 + d * 12);
  if (d > 0) { X.lineTo(170 - d * 30, -52); X.lineTo(184 - d * 40, -44); } X.lineTo(190 - d * 46, -36); X.quadraticCurveTo(186 - d * 40, -24, 170 - d * 30, -22); X.lineTo(-170, -22); X.closePath(); fs('#16171c', 3);
  X.beginPath(); X.moveTo(-56, -86); X.quadraticCurveTo(-20, -124, 38, -122); X.quadraticCurveTo(84, -120, 110, -86); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.lineWidth = 6; X.strokeStyle = '#16171c'; X.beginPath(); X.moveTo(35, -118); X.lineTo(35, -88); X.stroke();
  line(-160, -68, 150, -72, 3, 'rgba(255,255,255,.35)'); line(-6, -84, -4, -30, 2, 'rgba(255,255,255,.2)'); rr(-130, -60, 44, 12, 5); fs('#0c0c10', 1.5);
  rr(166 - d * 30, -64, 18, 10, 3); fs(d > 0.5 ? '#6a6a5a' : '#f4e8b0', 2); rr(-190, -58, 10, 10, 2); fs('#c0392b', 1.5);
  if (d > 0) { for (let i = 0; i < 4; i++) line(150 - d * 30, -70 + i * 12, 176 - d * 36, -64 + i * 12 + (i % 2) * 6, 2, 'rgba(255,255,255,.4)'); }
  wheel(-118, -24, 26, o.spin || 0); wheel(118, -24, 26, o.spin || 0);
  if (o.gleam !== undefined) { const gx = lerp(-160, 160, o.gleam); glint(gx, -76, 1.1, o.t || 0); }
  X.restore();
}
function k5_viccDriver(t, o = {}) { X.save(); X.translate(5, -90); circ(0, 0, 20); fs(KS_CAST.viccei.skin, 2); X.beginPath(); X.arc(0, 0, 20, Math.PI * 1.05, Math.PI * 1.95); X.closePath(); fs(KS_CAST.viccei.hairCol, 0); rr(2, -6, 18, 8, 3); fs('#111', 1.5);
  if (o.hands) for (const k of [-1, 1]) { circ(k * 26, -18 - o.hands * 12, 7); fs(KS_CAST.viccei.skin, 2); } X.restore(); }
function k5_watchCar(x, y, s, t, o = {}) {   // a plain parked car with an officer behind the window; o.paper 0..1 (newspaper up..lowered)
  X.save(); X.translate(x, y); X.scale(s, s);
  rr(-90, -60, 180, 36, 10); fs(o.col || '#5a5a4a'); X.beginPath(); X.moveTo(-50, -60); X.lineTo(-30, -92); X.lineTo(40, -92); X.lineTo(60, -60); X.closePath(); fs(o.col || '#5a5a4a');
  const w = () => { poly([[-24, -86], [6, -86], [6, -62], [-42, -62]]); X.moveTo(12, -86); X.lineTo(38, -86); X.lineTo(54, -62); X.lineTo(12, -62); X.closePath(); };
  w(); fs('#9fb6c9', 2); X.save(); w(); X.clip();
  circ(-12, -66, 13); fs(SKIN, 1.5); X.beginPath(); X.arc(-12, -66, 13, Math.PI, 0); fs('#3a2a20', 0); circ(-7, -66, 1.6); fs(INK, 0); circ(-15, -66, 1.6); fs(INK, 0);
  circ(26, -68, 12); fs('#e0b088', 1.5); X.beginPath(); X.arc(26, -68, 12, Math.PI, 0); fs('#222', 0);
  if (o.paper !== undefined) { const py = lerp(-76, -50, ease(o.paper)); rr(-40, py, 40, 26, 1); fs('#efeadb', 1.2); line(-36, py + 6, -4, py + 6, 1.2, 'rgba(0,0,0,.4)'); line(-36, py + 12, -4, py + 12, 1, 'rgba(0,0,0,.3)'); }
  X.restore(); w(); X.lineWidth = 2; X.strokeStyle = INK; X.stroke();
  wheel(-55, -24, 16); wheel(55, -24, 16); X.restore();
}
def('hotel:hotel_wide', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) {   // the print belongs to Viccei: he steps out of Whites Hotel; officers watch from a parked car
    const vu = clamp((c.tc - 0.6) / 2.6), vx = lerp(640, 980, ease(vu)), vy = vu < 0.15 ? lerp(560, 600, vu / 0.15) : 600;
    ks_hotel(t, { behind: () => { shadowAt(vx, 602, 60); ks_viccei({ x: vx, y: vy, s: 0.56, face: 1, walk: vu > 0 && vu < 1 ? 1 : 0, t, shades: 1, keys: 1 }); }, front: () => k5_watchCar(260, 718, 1.6, t, { paper: 0.2 }) });
    ks_tag(vx, 270, 'VALERIO VICCEI', ks_u(c, 'valerio'), 26);
    ks_tag(vx, 330, 'THE CUSTOMER FROM ITALY', ks_u(c, 'customer'), 20);
    return;
  }
  // the trail leads to Whites Hotel: closer on the parked car, a newspaper lowering
  X.save(); ks_cam(470, 560, 2.1); ks_hotel(t, { front: () => k5_watchCar(400, 718, 1.9, t, { paper: clamp((c.tc - 0.3) / 1) }) }); X.restore();
  ks_tag(980, 110, 'WHITES HOTEL', ks_u(c, 'whites'), 30); ks_tag(980, 180, 'BAYSWATER', ks_u(c, 'bayswater'), 26);
}, { push: [1, 1.05], focus: [640, 420] });
def('hotel:board_cu', c => {   // five teams: five colours of string from Viccei's photo to everyone he knows
  const t = c.t; ks_board(c, { title: 'VALERIO VICCEI' });
  const cols = ['#c0392b', '#2a6ad0', '#2f8a4a', '#e0a020', '#8a3aa0'], P = [[200, 200], [330, 520], [1080, 200], [1080, 520], [640, 620], [190, 380], [960, 640], [1180, 370], [470, 640], [810, 160]];
  P.forEach(([x, y], i) => { const k = clamp((c.tc - 0.2 - i * 0.18) / 0.4); if (k <= 0) return; stringLine([[640, 330], [x, y]], cols[i % 5], k); if (k >= 1) ks_ph(x, y, 'sil', '', (rnd(i) - 0.5) * 0.2, 0.42); });
  k5_viccPhoto(640, 330, 1.0, -0.02, t);
  ks_tag(640, 470, '5 TEAMS', ks_u(c, 'five'), 30);
}, { push: [1, 1.06], focus: [640, 340] });
def('ferrari:ferrari_low', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) {   // low on the car; Viccei walks round it and pats the roof
    const wu = clamp(c.tc / 0.9), vx = lerp(1000, 800, ease(wu)), pat = c.tc > 0.9;
    X.save(); ks_cam(700, 560, 1.6);
    ks_hotel(t, { doorman: false, behind: () => { shadowAt(380, 602, 60); person({ x: 380, y: 600, s: 0.56, face: 1, t, col: '#6a8a5a', hair: 'bob', hairCol: '#6a4a2a', eyes: 'wide', mouth: 'o' }); },
      front: () => {
        if (!pat) ks_viccei({ x: vx, y: 690, s: 0.62, face: -1, walk: 1, t, shades: 1, keys: 1 });
        else ks_viccei({ x: 800, y: 690, s: 0.62, face: -1, pose: 'point', t, shades: 1, mouth: 'smile' });
        k5_ferrari(620, 712, 0.95, 1, { gleam: (t * 0.5) % 1, t });
        if (pat) { const ph = (c.tc * 3) % 1; if (ph < 0.3) for (let i = 0; i < 3; i++) line(735 + i * 8, 588 - i * 6, 742 + i * 12, 576 - i * 10, 2.5, '#f2e6a0'); }
      } });
    X.restore();
    ks_tag(640, 90, 'A NEW BLACK FERRARI', ks_u(c, 'black'), 30);
    return;
  }
  // the Ferrari gleaming at the kerb; Viccei leaning on it, the key ring spinning
  X.save(); ks_cam(660, 580, 1.75);
  ks_hotel(t, { front: () => { ks_viccei({ x: 840, y: 700, s: 0.62, face: -1, t, shades: 1, keys: 'spin', mouth: 'smile' }); k5_ferrari(620, 714, 0.95, 1, { gleam: (c.tc * 0.6) % 1, t }); } });
  X.restore();
  ks_tag(640, 90, 'A MAN ON THE RUN', ks_cu(c, 0.4, 0.1), 30);
}, { push: [1, 1.05], focus: [640, 460] });
def('ferrari:tag_cu', c => {   // a price tag swinging from the wing mirror
  const t = c.t; daySky('#9fc4dc', '#efe6cc'); X.fillStyle = '#f2efe6'; X.fillRect(-200, -200, W + 400, 560); for (let i = 0; i < 5; i++) { rr(80 + i * 260, 60, 120, 160, 3); fs('#5f7b8c', 2.5); }
  X.fillStyle = '#c9c1ae'; X.fillRect(-200, 360, W + 400, 80); rr(-200, 420, W + 400, 400, 30); fs('#16171c', 4); rr(-200, 380, W + 400, 70, 20); fs('#5d7488', 3);
  line(-100, 520, 1400, 500, 5, 'rgba(255,255,255,.3)'); line(620, 450, 640, 760, 3, 'rgba(255,255,255,.15)'); { const gx = ((t * 300) % 1800) - 200; glint(gx, 515, 1.6, t); }
  X.save(); X.translate(560, 300); rr(-20, 0, 40, 90, 8); fs('#16171c', 3); ell(0, -20, 90, 56); fs('#16171c', 4); ell(-6, -22, 72, 42); fs('#7f97a8', 2); line(-50, -40, 10, -50, 3, 'rgba(255,255,255,.5)'); X.restore();
  const sw = Math.sin(t * 2.6) * 0.18;
  X.save(); X.translate(620, 330); X.rotate(sw); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(30, 60, 110, 120); X.lineWidth = 3; X.strokeStyle = '#8a7a5a'; X.stroke();
  X.translate(200, 150); X.rotate(0.15); poly([[-150, -64], [100, -64], [140, 0], [100, 64], [-150, 64]]); fs('#e8d6a8', 3); circ(-120, 0, 10); fs('#c9b080', 2);
  bigText(5, 4, '£85,000', 64, '#1b1c26', 'center', 'Anton'); X.restore();
}, { push: [1, 1.08], focus: [800, 440] });
def('ferrari:desk_top', c => {   // two paper houses = one paper Ferrari; at "wheels" the houses get wheels
  const t = c.t; ks_desk(t); const wu = ks_u(c, 'wheels', 0.3);
  for (const [i, x] of [[0, 300], [1, 520]]) { const k = easeOutBack(clamp(c.tc / 0.4 - i * 0.5)); if (k <= 0) continue; X.save(); X.translate(x, 470); X.scale(k * 2.4, k * 2.4); ks_paperHouse(0, 0, 1);
    if (wu > 0) { const q = easeOutBack(clamp(wu)); for (const dx of [-22, 22]) { X.save(); X.translate(dx, 4); X.scale(q, q); wheel(0, 0, 9, t * 3); X.restore(); } } X.restore(); }
  bigText(410, 610, '2 AVERAGE HOMES', 30, CREAM, 'center', 'Anton');
  bigText(700, 400, '=', 90, CREAM, 'center', 'Anton');
  X.save(); X.translate(960, 470); ell(0, 6, 260, 20); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill(); rr(-240, -6, 480, 14, 3); fs('#f4efe2', 2); k5_ferrari(0, -4, 1.2, 1, { gleam: (t * 0.5) % 1, t }); X.restore();
  bigText(960, 610, '£85,000', 34, '#f2c14e', 'center', 'Anton');
}, { push: [1, 1.05] });
def('ferrari:hotel_wide', c => {   // the whole street turns to look at the car
  const t = c.t, look = c.tc > 0.5;
  ks_hotel(t, { doorman: false, behind: () => {
    const P = [[360, 1, '#6a8a5a', 'bob'], [450, -1, '#8a4a5a', 'curly'], [1060, -1, '#3a5a6a', 'short'], [960, 1, '#7a6a4a', 'long']];
    P.forEach(([x, f, col, hair], i) => { shadowAt(x, 602, 60); person({ x, y: 600, s: 0.56, face: look ? (x < 640 ? 1 : -1) : f, t: t + i, col, hair, hairCol: '#3a2a20', eyes: look ? 'wide' : 'dot', mouth: look && i % 2 ? 'o' : '' }); });
    shadowAt(800, 602, 70); person({ x: 800, y: 600, s: 0.56, face: -1, t, col: '#6a1f2a', col2: '#f4f1ea', hair: 'hat', hatCol: '#1a1a1a', badge: '#c9a24a', tache: 1, hairCol: '#5a4030', eyes: look ? 'wide' : 'dot' });
  }, front: () => { k5_ferrari(640, 712, 0.95, 1, { gleam: (c.tc * 0.5) % 1, t }); k5_watchCar(160, 718, 1.3, t, { paper: 1 }); } });
  ks_tag(640, 120, 'HARD TO MISS', ks_u(c, 'hard'), 34);
}, { push: [1, 1.05], focus: [640, 560] });
// ======================================================================================================================
// COLOMBIA: a world map
// ======================================================================================================================
const K5_W = { na: [[60, 120], [200, 70], [420, 60], [560, 110], [520, 170], [470, 230], [420, 290], [360, 330], [320, 372], [280, 360], [220, 310], [140, 260], [80, 200]],
  ca: [[300, 360], [340, 392], [372, 424], [388, 440], [374, 448], [344, 420], [306, 392]],
  sa: [[386, 440], [440, 418], [520, 456], [570, 520], [540, 590], [480, 650], [440, 710], [410, 700], [400, 620], [370, 520]],
  eu: [[700, 140], [780, 96], [880, 90], [960, 120], [940, 200], [880, 236], [820, 252], [760, 262], [726, 232], [740, 200], [712, 180]],
  gb: [[742, 150], [760, 136], [774, 170], [770, 196], [748, 202], [738, 178]],
  af: [[730, 290], [820, 270], [900, 290], [950, 360], [930, 450], [880, 560], [840, 580], [810, 520], [780, 420], [736, 360]] };
const K5_LON = [758, 180], K5_COL = [430, 452];
function k5_mapWorld(t, o = {}) {
  X.fillStyle = '#9fc2d2'; X.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 16; i++) line(-200, i * 60, W + 200, i * 60, 1, 'rgba(255,255,255,.15)');
  for (const k of ['na', 'ca', 'sa', 'eu', 'af', 'gb']) { poly(K5_W[k]); fs('#eadfbf', 3); }
  bigText(600, 330, 'ATLANTIC', 26, 'rgba(40,80,110,.45)', 'center', 'Anton');
  for (let i = 0; i < 4; i++) { const x = ((t * 14 + i * 360) % 1600) - 200, y = 110 + i * 150; ell(x, y, 80, 20); X.fillStyle = 'rgba(255,255,255,.22)'; X.fill(); }
  circ(...K5_LON, 8); fs('#c0392b', 2.5); circ(...K5_COL, 8); fs('#2f8a4a', 2.5);
  bigText(K5_LON[0] + 70, K5_LON[1] - 6, 'LONDON', 22, '#3a2a20', 'center', 'Anton'); bigText(K5_COL[0] + 30, K5_COL[1] + 40, 'COLOMBIA', 22, '#3a2a20', 'center', 'Anton');
}
function k5_route(u) { const [a, b] = K5_LON, [p, q] = K5_COL, cx = 600, cy = 230; return v => { const s = 1 - v; return [s * s * a + 2 * s * v * cx + v * v * p, s * s * b + 2 * s * v * cy + v * v * q]; }; }
function k5_routeLine(u) { const R = k5_route(); X.save(); X.setLineDash([12, 10]); X.lineWidth = 4; X.strokeStyle = '#c0392b'; X.beginPath(); for (let i = 0; i <= 40 * clamp(u); i++) { const [x, y] = R(i / 40); i ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke(); X.restore(); }
function k5_planeIcon(x, y, s, t, idle = 1) { X.save(); X.translate(x + Math.sin(t * 60) * idle * 1.2, y); X.scale(s, s); X.rotate(-0.4);
  rr(-40, -7, 80, 14, 7); fs('#f4f1ea', 2.5); poly([[-6, -6], [14, -6], [-10, -40], [-22, -40]]); fs('#d8dde4', 2); poly([[-6, 6], [14, 6], [-10, 40], [-22, 40]]); fs('#d8dde4', 2); poly([[-36, -4], [-28, -4], [-40, -20], [-46, -20]]); fs('#d8dde4', 2); X.restore();
  if (idle) for (let i = 0; i < 4; i++) { const k = ((t * 1.5 + i / 4) % 1); circ(x - 30 - k * 50, y + 14 + k * 20, 5 + k * 10); fs(`rgba(240,240,240,${0.6 * (1 - k)})`, 0); } }
function k5_crate(x, y, s, t, o = {}) {   // a wooden crate with the little Ferrari visible between the slats
  X.save(); X.translate(x, y); X.scale(s, s); ks_shadow(0, 0, 200, 120, 0.3);
  X.save(); rr(-100, -60, 200, 120, 4); X.clip(); X.fillStyle = '#2a2018'; X.fillRect(-100, -60, 200, 120); k5_ferrari(0, 40, 0.48, 1, {}); X.restore();
  for (let i = 0; i < 4; i++) { rr(-100, -60 + i * 34, 200, 14, 2); fs('#c09a5a', 2); } rr(-100, -60, 16, 120, 2); fs('#a8844a', 2); rr(84, -60, 16, 120, 2); fs('#a8844a', 2);
  if (o.label) { X.save(); X.rotate(-0.06); rr(-60, -80, 120, 30, 2); fs('#f4efe2', 2); ks_fit(0, -65, o.label, 110, 18, '#a8322a', 'Anton'); X.restore(); } X.restore();
}
function k5_ship(x, y, s, t) { X.save(); X.translate(x, y + Math.sin(t * 2) * 2); X.scale(s, s); X.rotate(Math.sin(t * 1.6) * 0.04);
  X.beginPath(); X.moveTo(-90, -20); X.lineTo(90, -20); X.lineTo(70, 10); X.lineTo(-74, 10); X.closePath(); fs('#3a3a40', 2.5); rr(30, -50, 40, 30, 3); fs('#f4f1ea', 2); rr(48, -66, 12, 18, 2); fs('#c0392b', 2); X.restore(); }
def('colombia:map_world', c => {
  const t = c.t, n = ks_n(c); k5_mapWorld(t);
  if (n === 0) { k5_routeLine(ks_u(c, 'flight', 1.0)); k5_planeIcon(K5_LON[0] + 10, K5_LON[1] + 30, 1.1, t, 1); ks_tag(640, 640, 'A FLIGHT TO COLOMBIA', ks_u(c, 'flight'), 30); return; }
  k5_routeLine(1); const R = k5_route(), u = clamp(c.tc / 1.6) * 0.75, [x, y] = R(u);
  k5_ship(x, y + 30, 0.7, t); k5_crate(x - 10, y + 2, 0.3, t); k5_planeIcon(K5_LON[0] + 10, K5_LON[1] + 30, 1.1, t, 1);
  ks_tag(640, 640, 'THE CAR GOES TOO', ks_cu(c, 0.4, 0.1), 30);
}, { push: [1, 1.04], focus: [600, 320] });
def('colombia:map_london', c => {   // the calendar flips seven pages beside the crated car; the plane waits
  const t = c.t; ks_mapLondon(t, { only: ['Bayswater', 'Hyde Park', 'Knightsbridge'] });
  k5_crate(560, 400, 1.3, t, { label: 'TO COLOMBIA' });
  const d = 1 + Math.min(6, Math.floor(clamp((c.tc - 0.2) / 1.8) * 7)), ph = (c.tc * 4) % 1;
  calendar(930, 330, 1.5, 'DAY', String(d)); if (d < 7 && c.tc > 0.2 && ph < 0.45) { X.save(); X.translate(930, 288); X.rotate(-ph * 1.6); rr(-75, 0, 150, 130, 4); fs('#e8e0cc', 2); X.restore(); }
  k5_planeIcon(240, 230, 1.6, t, 1); bigText(240, 300, 'WAITING', 22, '#3a2a20', 'center', 'Anton');
  ks_tag(930, 520, 'A WHOLE WEEK', ks_u(c, 'week'), 28);
  ks_tag(640, 640, 'WHY?', ks_u(c, 'why'), 40, '#c0392b');
}, { push: [1, 1.05], focus: [700, 380] });
// ======================================================================================================================
// RAMMED (no injury shown): the street, the impact, the bag of jewellery, the charge sheet
// ======================================================================================================================
def('rammed:hotel_road', c => {   // high over the road: the Ferrari pulls out from the kerb
  const t = c.t, u = ease(clamp((c.tc - 0.3) / 2.2)), fx = lerp(560, 860, u), fy = lerp(700, 740, clamp(u * 2));
  X.save(); ks_cam(640, 560, 1.35);
  ks_hotel(t, { doorman: true, behind: () => { X.fillStyle = '#4a4d55'; X.fillRect(-200, 642, W + 400, 600); for (let i = 0; i < 12; i++) { rr(i * 140 - 100, 790, 70, 8, 2); fs('#d8d4c0', 0); } },
    front: () => { k5_ferrari(fx, fy, 0.95, 1, { driver: () => k5_viccDriver(t), spin: t * 8 * u }); if (u > 0.1) for (let i = 0; i < 4; i++) { circ(fx - 200 - i * 22, fy - 20 - i * 3, 8 + i * 4); fs(`rgba(200,200,205,${0.4 - i * 0.08})`, 0); } } });
  if (c.tc > 1.9) { const on = Math.sin(t * 10) > 0; glow(1300, 700, 260, 'rgba(60,110,255,A)', on ? 0.7 : 0.2); }
  X.restore();
  ks_tag(640, 90, 'AUGUST 1987', ks_u(c, 'august'), 30);
}, { push: [1, 1.03], focus: [640, 500] });
def('rammed:impact_cu', c => {   // the bumpers meet; the Ferrari's wing crumples; hands up from the wheel (no one hurt)
  const t = c.t, hitT = c.w('ram') - c.start, k = clamp(c.tc / Math.max(0.2, hitT)), after = c.tc - hitT;
  const sh = after > 0 && after < 0.35 ? Math.sin(c.tc * 80) * 10 * (1 - after / 0.35) : 0;
  X.save(); X.translate(sh, sh * 0.4);
  daySky('#9fc4dc', '#efe6cc'); X.fillStyle = '#f2efe6'; X.fillRect(-200, -200, W + 400, 520); for (let i = 0; i < 6; i++) { rr(60 + i * 220, 60, 100, 140, 3); fs('#5f7b8c', 2.5); }
  X.fillStyle = '#c9c1ae'; X.fillRect(-200, 320, W + 400, 60); X.fillStyle = '#4a4d55'; X.fillRect(-200, 380, W + 400, 600);
  k5_ferrari(330, 640, 2.2, 1, { dent: clamp(after / 0.15), driver: () => k5_viccDriver(t, { hands: after > 0.4 ? clamp((after - 0.4) / 0.3) : 0 }) });
  const px = after > 0 ? lerp(955, 860, ease(clamp(after / 0.15))) : lerp(1700, 955, k * k);
  ks_policeCar(px, 650, 2.3, -1, t, 1);
  if (after > 0 && after < 0.5) { const q = 1 - after / 0.5; X.save(); X.translate(760, 560); X.scale(0.6 + (1 - q) * 0.8, 0.6 + (1 - q) * 0.8); X.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 40 : 110; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); X.globalAlpha = q; fs('#fff6c8', 4); X.restore(); }
  X.restore();
  ks_tag(640, 90, 'RAMMED', after > 0 ? after / 0.35 : -1, 40, '#c0392b');
}, { push: [1, 1.03], focus: [760, 520] });
function k5_necklace(x, y, s, t, o = {}) {   // a string of pearls with a gem pendant (o.gold = a gold chain)
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(o.rot || 0);
  for (let i = 0; i <= 22; i++) { const a = Math.PI * 0.1 + (i / 22) * Math.PI * 0.8, px = Math.cos(a) * 110, py = Math.sin(a) * 80 - 60; circ(px, py, o.gold ? 5 : 8); fs(o.gold ? '#e0b84a' : '#f6f2ea', 1.5); }
  poly([[0, 22], [16, 38], [0, 62], [-16, 38]]); fs(o.gem || '#3a8ad0', 2.5); line(-6, 34, 4, 30, 2, 'rgba(255,255,255,.8)');
  X.restore(); glint(x + 10 * s, y + 34 * s, 0.9 * s, t);
}
def('rammed:boot_cu', c => {   // a bag on the passenger seat, necklaces spilling out
  const t = c.t; X.fillStyle = '#1a1a1e'; X.fillRect(-200, -200, W + 400, H + 400);
  rr(-60, 140, 760, 620, 60); fs('#8a5a3a', 4); for (let i = 0; i < 5; i++) { rr(-20 + i * 140, 170, 110, 560, 30); fs('#9a6a46', 2); }
  rr(700, 60, 600, 700, 50); fs('#2a2a30', 4); rr(-200, 0, W + 400, 90, 0); fs('#121216', 0);
  X.save(); X.translate(380, 470); rr(-240, -150, 480, 260, 40); fs('#26262c', 4); X.beginPath(); X.moveTo(-200, -150); X.quadraticCurveTo(0, -260, 200, -150); X.lineWidth = 10; X.strokeStyle = '#111'; X.stroke(); line(-200, -120, 200, -120, 4, '#c9c9c9'); X.restore();
  const u = ease(clamp(c.tc / 1.2));
  k5_necklace(330, 330 + 40 * u, 1.3, t, {}); k5_necklace(470, 360 + 70 * u, 1.1, t + 1, { gold: 1, gem: '#c0392b', rot: 0.4 }); k5_necklace(230 + 60 * u, 520 + 60 * u, 1.0, t + 2, { gem: '#2f8a4a', rot: -0.7 });
  for (let i = 0; i < 4; i++) { const a = i * 1.4 + 0.3; circ(380 + Math.cos(a) * 160, 400 + Math.sin(a) * 60, 14); fs(['#f2c14e', '#e8e8f0', '#c0392b', '#3a8ad0'][i], 2.5); glint(380 + Math.cos(a) * 160, 396 + Math.sin(a) * 60, 0.5, t + i); }
  const cu = ks_u(c, 'two', 1.4); if (cu > 0) { X.save(); X.translate(990, 300); rr(-230, -60, 460, 120, 8); fs('rgba(20,20,26,.85)', 3); bigText(0, 0, '£2 MILLION', 70 * ease(clamp(cu)), '#f2c14e'); X.restore(); }
  ks_tag(990, 420, 'OF JEWELLERY', ks_u(c, 'jewellery'), 28);
}, { push: [1, 1.06], focus: [400, 420] });
// ---------- the interview room (own set: the squad's interview room) ----------
function k5_intRoom(c, o = {}) {   // bare green-grey walls, a one-way mirror, a hanging lamp, a table across the frame (top y 540..590); seat y=590
  const t = c.t; room(470, '#3d4a48', '#22282a', false); for (let r = 0; r < 8; r++) line(-200, 60 + r * 52, W + 200, 60 + r * 52, 1.5, 'rgba(0,0,0,.12)');
  rr(70, 110, 300, 190, 4); fs('#1c2630', 5); line(110, 140, 170, 120, 3, 'rgba(255,255,255,.15)'); line(110, 170, 220, 130, 3, 'rgba(255,255,255,.1)');
  rr(1010, 150, 160, 320, 3); fs('#3a3430', 4); circ(1150, 320, 7); fs('#c9a24a', 2);
  ceilingLamp(640, t, 0.4, '#2a2e36', 60);
  if (o.behind) o.behind();
  poly([[300, 540], [980, 540], [1040, 590], [240, 590]]); fs('#6a5a48', 3); rr(240, 590, 800, 140, 3); fs('#4e4034', 3);
  if (o.tape !== false) { X.save(); X.translate(640, 556); rr(-60, -14, 120, 26, 4); fs('#2a2a2e', 2.5); circ(-26, -1, 8); fs('#c9c9c9', 2); circ(26, -1, 8); fs('#c9c9c9', 2); X.save(); X.translate(-26, -1); X.rotate(t * 3); line(-6, 0, 6, 0, 2); X.restore(); X.save(); X.translate(26, -1); X.rotate(t * 3); line(-6, 0, 6, 0, 2); X.restore(); circ(48, -6, 3); fs('#e5402e', 0); X.restore(); }
  if (o.front) o.front();
}
function k5_armTo(px, py, s, side, hx, hy, skin = SKIN) {   // a seated figure's arm from its shoulder (figure at x=px, seat y=py) to (hx, hy)
  const sx = px + side * 24 * s, sy = py - 72 * s; line(sx, sy, hx, hy, 5 * s); X.save(); X.translate(hx, hy); X.scale(s, s); mitten(0, 0, skin); X.restore();
}
function k5_chargeSheet(x, y, s, rot, u1, u2) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 420, 300, 0.35); rr(-210, -150, 420, 300, 3); fs('#fbf8ee', 3);
  bigText(0, -116, 'CHARGE SHEET', 30, '#333', 'center', 'Anton'); line(-180, -96, 180, -96, 2, 'rgba(0,0,0,.3)');
  bigText(-180, -66, 'NAME:  VALERIO VICCEI', 18, '#222', 'left', KS_TYPE);
  const a = '1. ROBBERY', b = '2. POSSESSING FIREARMS', b2 = '   WITH INTENT';
  bigText(-180, -16, a.slice(0, Math.floor(a.length * clamp(u1))), 22, '#a8322a', 'left', KS_TYPE);
  const nb = Math.floor((b.length + b2.length) * clamp(u2)); bigText(-180, 26, b.slice(0, Math.min(b.length, nb)), 22, '#a8322a', 'left', KS_TYPE); bigText(-180, 56, b2.slice(0, Math.max(0, nb - b.length)), 22, '#a8322a', 'left', KS_TYPE);
  for (let i = 0; i < 2; i++) line(-180, 96 + i * 22, 120, 96 + i * 22, 2, 'rgba(0,0,0,.2)'); X.restore();
}
def('rammed:squad_int', c => {   // a charge sheet slid across the interview table: ROBBERY, FIREARMS
  const t = c.t, su = ease(clamp(c.tc / 0.9));
  k5_intRoom(c, { tape: false, behind: () => { ks_viccei({ x: 860, y: 590, s: 1.1, face: -1, pose: 'sit', t, eyes: 'down' }); ks_det({ x: 380, y: 590, s: 1.1, face: 1, pose: 'sit', t }); },
    front: () => { k5_armTo(860, 590, 1.1, -1, 800, 570, KS_CAST.viccei.skin); k5_armTo(860, 590, 1.1, 1, 900, 572, KS_CAST.viccei.skin);
      const sx = lerp(260, 640, su); k5_armTo(380, 590, 1.1, 1, sx - 190, 600); k5_chargeSheet(sx, 600, 0.95, lerp(0.15, -0.03, su), ks_u(c, 'robbery', 0.5), ks_u(c, 'firearms', 1.0)); } });
  ks_tag(640, 90, 'CHARGED', ks_u(c, 'charged'), 32, '#c0392b');
}, { push: [1, 1.05], focus: [640, 540] });
// ======================================================================================================================
// HAUL: part of the haul on show for the cameras
// ======================================================================================================================
function k5_cashStack(x, y, s, n = 5) { for (let i = 0; i < n; i++) cash(x + (rnd(i + x) - 0.5) * 10, y - i * 22 * s, s, (rnd(i * 3 + x) - 0.5) * 0.08); }
function k5_pistolBag(x, y, s, rot, t, o = {}) {   // a pistol in a clear evidence bag with a tag
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 260, 180, 0.3);
  rr(-130, -90, 260, 180, 8); fs('rgba(220,235,245,.35)', 2.5); rr(-130, -90, 260, 22, 4); fs('rgba(200,60,60,.6)', 2);
  X.save(); X.translate(-10, 20); X.rotate(-0.08); rr(-70, -40, 150, 30, 5); fs('#2a2c32', 2.5); rr(-70, -14, 36, 60, 6); fs('#3a3028', 2.5); X.beginPath(); X.arc(-24, -4, 14, 0, Math.PI); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); X.restore();
  line(-110, -50, 80, -60, 3, 'rgba(255,255,255,.55)');
  if (o.tag) { X.save(); X.translate(90, 70); X.rotate(0.15); ks_tagProp(0, 0, o.tag, 0.9, 0); X.restore(); } X.restore();
}
function k5_photog(x, y, s, f, t, ph = 0) {   // a press photographer with a flash camera at his face; flashes now and then
  person({ x, y, s, face: f, t: t + ph, col: '#5a4a3a', hair: 'hat', hatCol: '#3a3028', mouth: '' });
  const hx = x + 30 * f * s, hy = y - 196 * s, fl = ((t + ph) % 1.6) < 0.08;
  X.save(); X.translate(hx, hy); X.scale(s * f, s); rr(-26, -22, 52, 40, 5); fs('#2a2a2e', 2.5); circ(10, 0, 13); fs('#5d636c', 2); rr(-18, -50, 26, 28, 3); fs('#d8dde4', 2); X.restore();
  line(x + 24 * f * s, y - 136 * s, hx - 10 * f * s, hy + 20 * s, 5 * s); X.save(); X.translate(hx - 10 * f * s, hy + 20 * s); X.scale(s, s); mitten(0, 0); X.restore();
  if (fl) { glow(hx - 5 * f * s, hy - 36 * s, 420, 'rgba(255,255,255,A)', 0.9); }
  return fl;
}
function k5_press(c, o = {}) {   // the press table: a plain backdrop, a long table with a cloth (top y=500, x 240..1040)
  const t = c.t; room(500, '#22324a', '#1a2230', false); rr(200, 70, 880, 360, 6); fs('#2a3e5c', 4); for (let i = 0; i < 6; i++) line(240 + i * 160, 80, 240 + i * 160, 420, 2, 'rgba(0,0,0,.15)');
  stripLight(640, 20, 520, t, 0);
  if (o.behind) o.behind();
  rr(220, 480, 840, 26, 4); fs('#f4efe2', 3); rr(230, 506, 820, 200, 4); fs('#1e2a44', 3); for (let i = 0; i < 9; i++) line(250 + i * 95, 510, 260 + i * 95, 700, 2, 'rgba(0,0,0,.25)');
  k5_cashStack(400, 490, 0.9, 6); k5_cashStack(520, 490, 0.9, 5); if (o.necklace !== false) k5_necklace(750, 455, 0.5, t); k5_pistolBag(890, 470, 0.6, -0.05, t);
  if (o.front) o.front();
}
def('haul:table_mid', c => {
  const t = c.t; let flash = false;
  k5_press(c, { behind: () => { k5_detN(2, { x: 640, y: 560, s: 1.0, face: 1, pose: 'carry', t, mouth: 'smile', hold: () => {} }); },
    front: () => { flash = k5_photog(110, 800, 1.15, 1, t, 0) || flash; flash = k5_photog(1170, 800, 1.15, -1, t, 0.7) || flash; } });
  if (flash) { X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(-200, -200, W + 400, H + 400); }
  ks_tag(640, 70, 'ON SHOW FOR THE CAMERAS', ks_u(c, 'show'), 28);
}, { push: [1, 1.06], focus: [640, 440] });
def('haul:cash_cu', c => {
  const t = c.t; X.fillStyle = '#1e2a44'; X.fillRect(-200, -200, W + 400, H + 400); rr(-200, 560, W + 400, 30, 0); fs('#f4efe2', 3);
  for (let k = 0; k < 4; k++) { const u = clamp(c.tc / 0.5 - k * 0.3); if (u <= 0) continue; X.save(); X.translate(260 + k * 250, 580 + (1 - ease(u)) * -300); k5_cashStack(0, 0, 2.0, 8); X.restore(); }
  if ((t % 1.3) < 0.07) { X.fillStyle = 'rgba(255,255,255,.4)'; X.fillRect(-200, -200, W + 400, H + 400); }
  const u = ks_u(c, 'eight', 1.4); if (u > 0) { X.save(); X.translate(640, 110); rr(-260, -56, 520, 112, 8); fs('rgba(20,20,26,.85)', 3); counter(0, 0, 850000, u, 72, '#f2c14e', '£'); X.restore(); }
  ks_tag(640, 210, 'IN CASH', ks_u(c, 'cash'), 30);
}, { push: [1, 1.06], focus: [640, 400] });
def('haul:necklace_cu', c => {   // the necklace lifted to the light
  const t = c.t, u = ease(clamp(c.tc / 1.0)); X.fillStyle = '#22324a'; X.fillRect(-200, -200, W + 400, H + 400); rr(-200, 600, W + 400, 30, 0); fs('#f4efe2', 3); X.fillStyle = '#1e2a44'; X.fillRect(-200, 630, W + 400, 200);
  glow(640, 200, 500, 'rgba(255,240,200,A)', 0.25 * u);
  const ny = lerp(560, 300, u); line(640, ny - 120, 640, ny - 230, 0); ks_hand(640, ny - 200, Math.PI, 1.1, '#5a4a3a', '#e8e2d3');
  X.save(); X.translate(640, ny - 170); X.scale(2.4, 2.4); for (let i = 0; i <= 22; i++) { const a = Math.PI * 0.12 + (i / 22) * Math.PI * 0.76, px = Math.cos(a) * 80, py = Math.sin(a) * 110; circ(px, py, 7); fs('#f6f2ea', 1.5); }
  poly([[0, 112], [18, 130], [0, 158], [-18, 130]]); fs('#3a8ad0', 3); line(-6, 126, 6, 120, 2, 'rgba(255,255,255,.8)'); X.restore();
  glint(640, ny + 160, 2, t); glint(560, ny + 80, 1, t + 1); glint(720, ny + 60, 1.2, t + 2);
  if ((t % 1.1) < 0.07) { X.fillStyle = 'rgba(255,255,255,.4)'; X.fillRect(-200, -200, W + 400, H + 400); }
  const m = ks_u(c, 'million', 0.4); if (m > 0) { X.save(); X.translate(1000, 420); X.rotate(0.06); X.scale(easeOutBack(clamp(m)), easeOutBack(clamp(m))); { poly([[-150, -60], [110, -60], [150, 0], [110, 60], [-150, 60]]); fs('#e8d6a8', 3); bigText(0, 4, '£1 MILLION', 48, '#1b1c26', 'center', 'Anton'); } X.restore(); }
}, { push: [1, 1.05], focus: [640, 360] });
def('haul:pistol_cu', c => {
  const t = c.t; X.fillStyle = '#1e2a44'; X.fillRect(-200, -200, W + 400, H + 400); rr(-200, 40, W + 400, 30, 0); fs('#f4efe2', 0);
  k5_pistolBag(600, 380, 2.4, -0.05, t, {});
  X.save(); X.translate(980, 560); X.rotate(0.12); ks_tagProp(0, 0, 'EXHIBIT', 1.6, 0); X.restore();
  if ((t % 1.4) < 0.07) { X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(-200, -200, W + 400, H + 400); }
  ks_tag(640, 90, 'A BERETTA PISTOL', ks_u(c, 'beretta'), 32);
  ks_tag(640, 650, 'USED IN THE RAID', ks_u(c, 'used'), 28, '#c0392b');
}, { push: [1, 1.06], focus: [600, 380] });
// ======================================================================================================================
// GAME: the interview room; his words as The Times reported them, on a typed card (never a bubble)
// ======================================================================================================================
function k5_game(c, spread) {
  const t = c.t;
  k5_intRoom(c, { behind: () => { ks_viccei({ x: 860, y: 590, s: 1.1, face: -1, pose: 'sit', t, mouth: 'smile', eyes: 'sly' }); ks_det({ x: 400, y: 590, s: 1.1, face: 1, pose: 'sit', t, eyes: 'down' }); },
    front: () => { const sp = ease(clamp(spread)); k5_armTo(860, 590, 1.1, -1, lerp(810, 730, sp), lerp(572, 520, sp), KS_CAST.viccei.skin); k5_armTo(860, 590, 1.1, 1, lerp(910, 990, sp), lerp(572, 520, sp), KS_CAST.viccei.skin);
      X.save(); X.translate(470, 572); X.rotate(-0.05); rr(-70, -24, 140, 48, 3); fs('#fbf8ee', 2); for (let i = 0; i < 3; i++) line(-60, -12 + i * 12, -60 + Math.min(120, (t * 40 + i * 30) % 130), -12 + i * 12, 1.5, 'rgba(30,40,90,.6)'); X.restore();
      const px = 470 + Math.sin(t * 12) * 20; k5_armTo(400, 590, 1.1, 1, px, 566); X.save(); X.translate(px, 566); X.rotate(-0.8); rr(-3, -36, 6, 36, 2); fs('#222', 1.5); X.restore(); } });
}
def('game:int_mid', c => { k5_game(c, 0); ks_tag(640, 90, 'THE TIMES REPORTED', ks_u(c, 'times'), 26); }, { push: [1, 1.07], focus: [860, 450] });
def('game:quote_card', c => {
  k5_game(c, ks_u(c, 'game', 0.4));
  const fu = clamp(c.tc / 0.4), down = ease(ks_u(c, 'even', 0.5)), y = lerp(330, 600, down), s = lerp(1, 0.62, down);
  X.fillStyle = `rgba(4,6,10,${0.5 * fu * (1 - 0.6 * down)})`; X.fillRect(-200, -200, W + 400, H + 400);
  X.save(); X.globalAlpha = fu; X.translate(640, y); X.scale(s, s); X.rotate(-0.015); ks_shadow(0, 0, 760, 250, 0.4); rr(-380, -125, 760, 250, 4); fs('#fbf8ee', 3);
  const L1 = '"It\'s only a game.', L2 = 'You have won."', n = Math.floor((L1.length + L2.length) * clamp((c.tc - 0.3) / 1.6));
  bigText(-330, -50, L1.slice(0, n), 44, '#1d1d22', 'left', KS_TYPE); bigText(-330, 10, L2.slice(0, Math.max(0, n - L1.length)), 44, '#1d1d22', 'left', KS_TYPE);
  line(-330, 60, 330, 60, 1.5, 'rgba(0,0,0,.25)'); bigText(330, 90, 'as reported by THE TIMES', 22, '#555', 'right', KS_TYPE); X.restore();
  ks_tag(640, 90, 'STILL CHARMING', ks_u(c, 'charm'), 28);
}, { push: [1, 1.03], focus: [640, 400] });
// ======================================================================================================================
// PAID: envelopes, pay packets, the LATER sack
// ======================================================================================================================
function k5_envFat(x, y, s, rot, o = {}) {   // a fat brown envelope with notes poking out; o.stamp 0..1 (£100,000 stamped on it)
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 230, 150, 0.35);
  rr(-96, -84, 50, 30, 2); fs('#7fae6e', 1.5); rr(-60, -88, 50, 30, 2); fs('#8fbe7e', 1.5);
  rr(-115, -70, 230, 140, 6); fs('#b8935a', 3); X.beginPath(); X.moveTo(-115, -70); X.lineTo(0, 0); X.lineTo(115, -70); X.lineWidth = 2; X.strokeStyle = 'rgba(0,0,0,.35)'; X.stroke();
  if (o.stamp > 0) { const k = clamp(o.stamp * 3); X.save(); X.translate(0, 30); X.rotate(-0.1); X.scale(lerp(1.8, 1, ease(k)), lerp(1.8, 1, ease(k))); X.globalAlpha = k; rr(-100, -24, 200, 48, 6); X.lineWidth = 4; X.strokeStyle = '#b0302a'; X.stroke(); bigText(0, 2, '£100,000', 36, '#b0302a', 'center', 'Anton'); X.restore(); }
  X.restore();
}
function k5_sack(x, y, s, t, o = {}) {   // a big sack of money tied at the neck with a LATER label; o.curl 0..1
  X.save(); X.translate(x, y); X.scale(s, s); ks_shadow(0, 30, 360, 300, 0.4);
  X.beginPath(); X.moveTo(-60, -150); X.quadraticCurveTo(-200, -60, -170, 80); X.quadraticCurveTo(-150, 160, 0, 160); X.quadraticCurveTo(150, 160, 170, 80); X.quadraticCurveTo(200, -60, 60, -150); X.closePath(); fs('#c8a870', 4);
  X.beginPath(); X.moveTo(-60, -150); X.lineTo(-80, -200); X.lineTo(0, -180); X.lineTo(80, -200); X.lineTo(60, -150); X.closePath(); fs('#b8985e', 3); line(-66, -150, 66, -150, 8, '#6a4a2a');
  bigText(0, 40, '£', 120, 'rgba(90,60,30,.5)', 'center', 'Anton');
  X.save(); X.translate(70, -150); line(0, 0, 60, 50, 3, '#8a7a5a'); X.translate(110, 90); X.rotate(0.25 + Math.sin(t * 1.4) * 0.05);
  const cu = o.curl || 0; poly([[-90, -44], [80, -44], [110, 0], [80, 44], [-90, 44]]); fs('#e8d6a8', 3); bigText(-6, 4, 'LATER', 46, '#1b1c26', 'center', 'Anton');
  if (cu > 0) { X.beginPath(); X.moveTo(-90, 44); X.quadraticCurveTo(-90 + 40 * cu, 44 - 10 * cu, -90 + 30 * cu, 44 - 60 * cu); X.lineTo(-90, 44 - 70 * cu); X.closePath(); fs('#cdb88a', 2.5); }
  X.restore(); X.restore();
}
function k5_payPacket(x, y, s, rot) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 110, 150, 0.3); rr(-55, -75, 110, 150, 4); fs('#c8a870', 2.5); rr(-45, -60, 90, 40, 3); fs('#f4efe2', 1.5); bigText(0, -40, 'WAGES', 18, '#333', 'center', 'Anton'); bigText(0, 20, '1 YEAR', 22, '#5a3a1a', 'center', 'Anton'); X.restore(); }
const K5_ENV = [[300, 220, -0.1], [300, 440, 0.06], [980, 300, 0.12]];
def('paid:desk_top', c => {
  const t = c.t, i = ks_i(c); ks_desk(t);
  if (i <= 1) {
    k5_sack(640, 380, 0.9, t);
    K5_ENV.forEach(([x, y, r], k) => { const u = i === 0 ? ease(clamp(c.tc / 0.8 - k * 0.25)) : 1; k5_envFat(lerp(640, x, u), lerp(380, y, u), 1.0, r * u, { stamp: i === 1 ? ks_u(c, 'hundred', 0.35) - k * 0.6 : 0 }); });
    if (i === 0) ks_tag(640, 660, 'THE KEY MEMBERS', ks_u(c, 'key'), 28); else ks_tag(640, 660, 'EACH', ks_u(c, 'each'), 30);
    return;
  }
  // a pay packet multiplying into ten; one envelope beside = nearly ten years' pay
  k5_envFat(220, 360, 1.1, -0.05, { stamp: 1 }); bigText(400, 360, '=', 80, CREAM, 'center', 'Anton');
  const n = i === 2 ? 1 + Math.floor(clamp((c.tc - 0.6) / 1.2) * 9) : 10;
  for (let k = 0; k < n; k++) { const x = 500 + (k % 5) * 135, y = 280 + Math.floor(k / 5) * 190, q = i === 2 && k === n - 1 && k > 0 ? easeOutBack(clamp(((c.tc - 0.6) / 1.2 * 9) % 1 * 2)) : 1; X.save(); X.translate(x, y); X.scale(q, q); k5_payPacket(0, 0, 1, (rnd(k) - 0.5) * 0.12); X.restore(); }
  if (i === 2) ks_tag(640, 80, 'AN AVERAGE WORKER', ks_u(c, 'average'), 28);
  else ks_tag(770, 640, 'NEARLY 10 YEARS\' PAY', ks_u(c, 'ten') + 0.5, 30, '#c0392b');
}, { push: [1, 1.04] });
def('paid:sack_cu', c => {
  const t = c.t, n = ks_n(c); ks_desk(t);
  if (n === 0) { k5_sack(560, 400, 1.35, t); ks_tag(1040, 620, 'TO BE SHARED OUT', ks_u(c, 'shared'), 26); return; }
  X.save(); ks_cam(770, 260, 2.0); k5_sack(560, 400, 1.35, t, { curl: clamp(c.tc / 1.2) }); X.restore();
  k5_dust(200, 0, 900, 720, t, 30, 0.5);
  ks_tag(640, 640, 'NEVER CAME', ks_u(c, 'never'), 34, '#c0392b');
}, { push: [1, 1.04] });
// ======================================================================================================================
// BRIXTON: an Italian court set up inside the prison; he is ACQUITTED of the 1974 plot
// ======================================================================================================================
function k5_flag(x, y, s, t) {   // the Italian flag on a little stand; y = floor
  X.save(); X.translate(x, y); X.scale(s, s); ell(0, 0, 40, 8); fs('#3a3a40', 2); line(0, 0, 0, -300, 6, '#c9a24a'); circ(0, -306, 8); fs('#c9a24a', 2);
  const cols = ['#2f8a4a', '#f4f1ea', '#c0392b'];
  for (let k = 0; k < 3; k++) { X.beginPath(); for (let j = 0; j <= 6; j++) { const px = 4 + k * 50 + j * 50 / 6, py = -290 + Math.sin(t * 3 - px * 0.04) * 6 * (px / 150); j ? X.lineTo(px, py) : X.moveTo(px, py); }
    for (let j = 6; j >= 0; j--) { const px = 4 + k * 50 + j * 50 / 6, py = -190 + Math.sin(t * 3 - px * 0.04) * 6 * (px / 150); X.lineTo(px, py); } X.closePath(); fs(cols[k], 2.5); }
  X.restore();
}
function k5_bars(x, y, w, h, t) { rr(x, y, w, h, 3); fs('#7aa0c0', 4); glow(x + w / 2, y + h / 2, w, 'rgba(220,235,255,A)', 0.3); for (let i = 1; i < 6; i++) line(x + i * w / 6, y, x + i * w / 6, y + h, 6, '#2a2e36'); line(x, y + h / 2, x + w, y + h / 2, 5, '#2a2e36'); }
const K5_JUDGE = { robe: '#15151a', col: '#15151a', col2: '#f4f1ea', mouth: '', eyes: 'dot' };
function k5_prison(c, o = {}) {   // a bare prison room: painted brick, a barred window, a steel door RIGHT; judges' table LEFT (top y=470), Viccei's table RIGHT
  const t = c.t; room(560, '#9a9888', '#5a5a52', false); for (let r = 0; r < 14; r++) for (let i = 0; i < 18; i++) { rr(i * 80 - 40 + (r % 2) * 40, r * 40, 80, 40, 0); fs(null, 1); }
  X.strokeStyle = 'rgba(0,0,0,.08)'; X.fillStyle = 'rgba(0,0,0,.08)'; X.fillRect(-200, 380, W + 400, 180);
  k5_bars(260, 70, 220, 130, t);
  rr(1060, 190, 150, 370, 3); fs('#5a6068', 4); rr(1090, 230, 90, 40, 3); fs('#2a2e36', 2.5); for (let i = 0; i < 3; i++) line(1105 + i * 30, 230, 1105 + i * 30, 270, 3, '#7a8088'); circ(1080, 390, 8); fs('#c9c9c9', 2);
  if (o.officer !== false) { shadowAt(1135, 562, 70); person({ x: 1135, y: 560, s: 0.85, face: -1, t, col: '#1f2430', col2: '#e8e2d3', tie: '#111', hair: 'cap', legCol: '#1a1e28' }); }
  k5_flag(720, 560, 0.85, t);
  if (o.judges) o.judges();
  rr(110, 456, 520, 22, 3); fs('#7a5a3a', 3); rr(120, 478, 500, 100, 3); fs('#5a4030', 3);
  for (let k = 0; k < 3; k++) { rr(170 + k * 160, 486, 90, 30, 3); fs('#f4efe2', 2); }
  if (o.viccei) o.viccei();
  rr(780, 470, 220, 18, 3); fs('#7a5a3a', 3); line(800, 488, 800, 580, 6, '#4a3424'); line(980, 488, 980, 580, 6, '#4a3424');
  if (o.front) o.front();
}
function k5_judgesAt(t, o = {}) { [210, 370, 530].forEach((x, k) => person(Object.assign({}, K5_JUDGE, { x, y: o.stand ? 600 : 560, s: 0.8, face: 1, t: t + k, pose: o.stand ? 'stand' : 'sit', hair: ['grey', 'short', 'bald'][k], hairCol: '#4a3a2a', glasses: k === 1 }))); }
def('brixton:prison_room', c => {
  const t = c.t, i = ks_i(c);
  if (i === 0) {   // the bare room, the little flag, Viccei at his table
    k5_prison(c, { viccei: () => ks_viccei({ x: 890, y: 560, s: 0.8, face: -1, pose: 'sit', t, eyes: 'dot' }) });
    ks_tag(370, 260, 'BRIXTON PRISON', ks_u(c, 'meanwhile', 0.35), 26); ks_tag(890, 120, 'ON REMAND', ks_u(c, 'remand'), 26);
    return;
  }
  if (i === 1) {   // Italian judges and lawyers arrive with briefcases, walking in left -> right
    k5_prison(c, { judges: () => { [0, 1, 2, 3].forEach(k => { const u = clamp((c.tc - k * 0.35) / 2.2), x = lerp(-160, [210, 370, 530, 640][k], ease(u)); if (u <= 0) return; shadowAt(x, 602, 60);
      person(Object.assign({}, k < 3 ? K5_JUDGE : { col: '#3a3e4a', col2: '#e8e2d3', tie: '#5a2a2a' }, { x, y: 600, s: 0.8, face: 1, walk: u < 1 ? 1 : 0, t: t + k, hair: ['grey', 'short', 'bald', 'side'][k], hairCol: '#4a3a2a', hold: (hx, hy) => { rr(hx - 26, hy, 52, 38, 4); fs('#4a3020', 2); rr(hx - 9, hy - 8, 18, 10, 3); fs(null, 2); } })); }); },
      viccei: () => ks_viccei({ x: 890, y: 560, s: 0.8, face: -1, pose: 'sit', t, eyes: 'dot' }) });
    ks_tag(640, 90, 'ITALIAN JUDGES AND LAWYERS', ks_u(c, 'italian'), 26);
    return;
  }
  if (i === 3) {   // the court sits; Viccei stands to face the bench
    k5_prison(c, { judges: () => k5_judgesAt(t), viccei: () => ks_viccei({ x: 890, y: 600, s: 0.8, face: -1, t, eyes: 'dot' }) });
    ks_tag(640, 90, 'ON TRIAL', ks_cu(c, 0.3), 30);
    return;
  }
  // i === 5: the judges rise; Viccei nods; ACQUITTED
  const nod = Math.max(0, Math.sin(c.tc * 9)) * 6 * clamp(c.tc / 0.3);
  k5_prison(c, { judges: () => k5_judgesAt(t, { stand: c.tc > 0.15 }), viccei: () => ks_viccei({ x: 890, y: 600 + nod, s: 0.8, face: -1, t, eyes: 'dot', mouth: 'smile' }) });
  X.save(); X.translate(640, 330); stamp(0, 0, 'ACQUITTED', ks_u(c, 'acquitted', 0.5), '#2f8a4a', -0.1, 96); X.restore();
  ks_tag(640, 600, 'NOT GUILTY OF THE 1974 PLOT', ks_u(c, 'acquitted', 0.35) - 1.2, 26, '#3a8a50');
}, { push: [1, 1.04], focus: [640, 400] });
def('brixton:flag_cu', c => {   // the Italian flag on its stand; the prison window behind
  const t = c.t; room(720, '#9a9888', '#5a5a52', false); for (let r = 0; r < 20; r++) for (let i = 0; i < 12; i++) { rr(i * 140 - 70 + (r % 2) * 70, r * 70, 140, 70, 0); fs(null, 1.5); }
  k5_bars(160, 60, 520, 330, t); for (let i = 0; i < 8; i++) { const yy = 60 + ((t * 30 + i * 47) % 330); line(170, yy, 670, yy - 40, 1, 'rgba(255,255,255,.15)'); }
  k5_flag(820, 900, 2.2, t);
  ks_tag(640, 640, 'A COURT INSIDE BRIXTON PRISON', ks_u(c, 'court', 0.35), 28);
}, { push: [1, 1.05], focus: [820, 300] });
function k5_trainPaper(x, y, s, rot, t) {   // an invented 1974 Italian newspaper (no real masthead): a railway express in the photo
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); ks_shadow(0, 0, 360, 460, 0.35);
  rr(-180, -230, 360, 460, 3); fs('#e8dcc0'); bigText(0, -204, 'NOTIZIE DEL GIORNO', 22, '#333', 'center', 'Anton'); line(-160, -182, 160, -182, 2); bigText(0, -170, 'ITALIA · 1974', 11, '#555');
  ks_fit(0, -130, 'PLOT TO BLOW UP', 330, 44, '#111', 'Anton'); ks_fit(0, -84, 'A RAILWAY EXPRESS', 330, 40, '#111', 'Anton');
  rr(-160, -52, 320, 150, 2); fs('#b8b2a0', 2); X.save(); rr(-160, -52, 320, 150, 2); X.clip(); line(-170, 70, 170, 70, 4, '#555'); for (let i = 0; i < 12; i++) line(-170 + i * 30, 66, -160 + i * 30, 76, 3, '#666');
  const tx = ((t * 40) % 120) - 40; rr(-150 + tx, 0, 120, 60, 10); fs('#5a4a3a', 2.5); rr(-26 + tx, 6, 100, 54, 4); fs('#6a5a48', 2.5); rr(80 + tx, 6, 100, 54, 4); fs('#6a5a48', 2.5);
  for (let i = 0; i < 3; i++) { rr(-130 + tx + i * 34, 10, 22, 18, 2); fs('#d8d4c0', 1.5); rr(-10 + tx + i * 30, 14, 20, 16, 2); fs('#d8d4c0', 1.5); }
  for (let i = 0; i < 4; i++) { circ(-120 + tx + i * 70, 62, 9); fs('#222', 1.5); } X.restore();
  for (let i = 0; i < 6; i++) line(-160, 120 + i * 18, 160, 120 + i * 18, 3, 'rgba(0,0,0,.3)'); X.restore();
}
def('brixton:desk_top', c => {
  const t = c.t; ks_desk(t); k5_trainPaper(560, 370, 1.25, -0.04, t);
  calendar(1010, 270, 1.6, 'YEAR', '1974'); ks_tag(1010, 440, 'A 1974 PLOT', ks_u(c, '1974'), 28);
}, { push: [1, 1.06], focus: [560, 330] });
// ======================================================================================================================
// LATIF_DOCK: the reports don't say; the WITNESS card turned over to DEFENDANT; the dock
// ======================================================================================================================
function k5_boardTurn(c, o = {}) {
  const t = c.t; ks_board(c, { title: 'OPERATION CREST' });
  k5_viccPhoto(440, 330, 1.05, -0.03, t);
  k5_latifCard(840, 330, 1.05, 0.04, t, { label: 'WITNESS', star: o.starFall > 0 ? 0 : 1, starFall: o.starFall || 0, flip: o.flip || 0 });
  if (o.hand !== undefined && o.hand > 0) { const k = Math.sin(Math.PI * clamp(o.hand)); ks_hand(840 + 120 * Math.cos(Math.PI * (o.flip || 0)), lerp(900, 380, k), 0.2, 1.1, '#a88f62', '#e8e2d3'); }
}
def('latif_dock:board_cu', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) { k5_boardTurn(c, {}); return; }
  if (n === 1) {   // the gold star falls off; then the card is turned over
    const sf = ks_u(c, 'helpful', 0.9), fl = ease(clamp((c.since('by') - 0.1) / 1.2)), hand = clamp((c.since('but')) / 2.2);
    k5_boardTurn(c, { starFall: sf, flip: fl, hand });
    ks_tag(840, 640, 'THE HELPFUL OWNER?', ks_u(c, 'helpful'), 28);
    return;
  }
  // the card fully turned: DEFENDANT, beside Viccei
  k5_boardTurn(c, { starFall: 2, flip: 1 }); stringLine([[440, 240], [840, 240]], '#c0392b', clamp(c.tc / 0.8));
  ks_tag(840, 640, 'DEFENDANT', ks_u(c, 'defendant'), 34, '#c0392b');
}, { push: [1, 1.08], focus: [700, 330] });
def('latif_dock:desk_top', c => {   // a newspaper report with a blank, torn-out column
  const t = c.t; ks_desk(t);
  X.save(); X.translate(640, 360); X.rotate(-0.03); ks_shadow(0, 0, 600, 520, 0.35); rr(-300, -260, 600, 520, 3); fs('#efeadb');
  bigText(0, -230, 'THE LAMPLIGHT GAZETTE', 26, '#333', 'center', 'Anton'); line(-280, -206, 280, -206, 2); ks_fit(0, -164, 'VAULT CASE: OWNER CHARGED', 540, 40, '#111', 'Anton');
  for (const cx of [-200, 200]) for (let i = 0; i < 16; i++) line(cx - 80, -110 + i * 22, cx + 80, -110 + i * 22, 3, 'rgba(0,0,0,.3)');
  X.beginPath(); X.moveTo(-100, -124); for (let i = 0; i <= 18; i++) X.lineTo(-100 + (i % 2) * 10, -124 + i * 21); X.lineTo(100, 254); for (let i = 18; i >= 0; i--) X.lineTo(100 - (i % 2) * 10, -124 + i * 21); X.closePath(); X.fillStyle = '#2f5a45'; X.fill(); X.lineWidth = 2; X.strokeStyle = 'rgba(0,0,0,.35)'; X.stroke();
  X.restore();
  bigText(640, 400, '?', 140, 'rgba(241,230,200,.85)', 'center', 'Anton');
  ks_tag(640, 660, "THE REPORTS DON'T SAY", ks_u(c, 'reports', 0.35) + 0.4, 28);
}, { push: [1, 1.05], focus: [640, 380] });
def('latif_dock:dock_cu', c => {
  const t = c.t, n = ks_n(c);
  if (n === 0) {   // Latif in the dock; Viccei beside him (Viccei LEFT, Latif RIGHT)
    ks_dock(c, ['viccei', 'latif'], { xs: [460, 830], p: [{ face: 1, eyes: 'dot' }, { eyes: 'down', face: -1 }] });
    ks_tag(830, 90, 'LATIF', ks_cu(c, 0.35, 0.1), 30); ks_tag(460, 90, 'VICCEI', ks_u(c, 'viccei'), 30);
    return;
  }
  // side by side, not looking at each other
  ks_dock(c, ['viccei', 'latif'], { xs: [460, 830], p: [{ face: -1, eyes: 'sly' }, { eyes: 'sly', face: 1 }] });
  ks_tag(830, 90, 'LATIF', 1, 30); ks_tag(460, 90, 'VICCEI', 1, 30);
  ks_tag(640, 660, 'WHICH ONE WAS TRUE?', ks_u(c, 'which'), 34, '#c0392b');
}, { push: [1, 1.05], focus: [640, 330] });
def('latif_dock:bailey', c => {   // the courtroom, two empty chairs in the dock
  const t = c.t; ks_bailey(c, { cal: ['', ''], juryEyes: 'dot', witness: () => { for (const x of [1010, 1110]) { rr(x - 26, 360, 52, 70, 6); fs('#7a2a2a', 3); rr(x - 30, 420, 60, 14, 4); fs('#6a2020', 2.5); } } });
  ks_tag(210, 640, 'A JURY', ks_u(c, 'jury'), 26); ks_tag(1060, 250, 'TWO STORIES', ks_u(c, 'story'), 26);
}, { push: [1, 1.06], focus: [900, 380] });
