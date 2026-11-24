// b1: guard room, second pass (14 Nov, user: "the hand is lazily made... better camera shots and angles").
// Close-up inserts (kit hand(); made FLAT on 15 Nov to match the rest: one fill, one shadow tone, ink outline), an over-the-shoulder angle, and camera moves on every cut.
// Loaded after zz_plates.js (uses plBg and the painted guard-room angles).

// ---------- the key pressed into soap (sepia flashback) ----------
function b1_soap(x, y, s, press = 0) {
  X.save(); X.translate(x, y); X.scale(s, s * (1 - press * 0.04));
  ell(0, 66, 230, 26); X.fillStyle = 'rgba(0,0,0,.35)'; X.fill();
  rr(-220, -60, 440, 130, 60); fs('#f1e6c8', 3);                                               // flat: one fill + one shadow tone
  X.save(); rr(-218.5, -58.5, 437, 127, 59); X.clip(); X.fillStyle = SHADOW; X.fillRect(-240, 30, 480, 60); X.restore();
  X.restore();
}
function b1_key(x, y, s, rot = 0, outlineOnly = false) {   // brass key: ring bow left, shaft right with teeth underneath
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const shape = () => { X.beginPath(); X.arc(-120, 0, 46, 0, Math.PI * 2); X.moveTo(-76, -12); X.lineTo(130, -12); X.lineTo(140, 0); X.lineTo(130, 12);
    X.lineTo(118, 12); X.lineTo(112, 30); X.lineTo(96, 30); X.lineTo(90, 12); X.lineTo(70, 12); X.lineTo(64, 26); X.lineTo(46, 26); X.lineTo(40, 12); X.lineTo(-76, 12); X.closePath(); };
  if (outlineOnly) { shape(); X.fillStyle = 'rgba(140,110,60,.45)'; X.fill(); X.lineWidth = 3; X.strokeStyle = 'rgba(90,65,35,.8)'; X.stroke();
    X.restore(); return; }   // the imprint: shadowed edge + lit lip
  shape(); X.fillStyle = '#e0b84a'; X.fill(); X.save(); X.clip(); X.fillStyle = SHADOW; X.fillRect(-180, 4, 340, 60); X.restore();
  shape(); X.lineWidth = 3; X.strokeStyle = INK; X.stroke(); circ(-120, 0, 18); fs('#5a3f28', 3); X.restore();
}
def('guards_arrive:key_insert', c => {
  // a wooden table under a lamp, seen close; a bar of soap; a hand lowers the key, presses, lifts: the imprint stays
  X.fillStyle = '#5a3f28'; X.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 6; i++) line(-200, i * 150 - 40, W + 200, i * 150 - 40, 3, 'rgba(0,0,0,.25)');            // planks
  glow(560, 300, 600, 'rgba(255,214,140,A)', 0.35);
  const p = c.since('key'), down = p < -0.2 ? 0 : p < 0.3 ? ease((p + 0.2) / 0.5) : p < 0.9 ? 1 : 1 - ease((p - 0.9) / 0.5);
  const press = p > 0.25 && p < 0.95 ? 1 : 0;
  const SX = 640, SY = 470, KX = SX + 13 * 0.95, KY = SY + 4;                        // soap centre; the key's visual centre sits exactly on it
  b1_soap(SX, SY, 1.15, press);
  if (p > 0.95) b1_key(KX, KY, 0.95, 0, true);                                        // the imprint left in the soap, same place
  const ky = lerp(250, KY, down), kx = KX;
  if (down < 1) { ell(KX, KY + 8, 150 * (0.6 + 0.4 * down), 16); X.fillStyle = `rgba(90,60,30,${0.12 + 0.25 * down})`; X.fill(); }   // the key's shadow on the soap, sharper as it comes down
  b1_key(kx, ky, 0.95, 0);
  // the hand pinches the key's ring between two fingertips (fingers pointing down, arm from above); drawn after the key so the tips overlap the ring
  const bx = kx - 114, by = ky;   // ring centre (key scale 0.95)
  hand({ x: bx - 29, y: by - 203, s: 1.0, rot: Math.PI, curl: [0.1, 0.1, 0.85, 0.9], thumb: -0.25, thumbLen: 52, sleeve: '#2a3a55' });
  // sepia flashback grade, flicker and grain
  X.fillStyle = 'rgba(112,72,24,.22)'; X.fillRect(-200, -200, W + 400, H + 400); if (Math.sin(c.t * 23) > 0.85) shade(0.06);
  tag(980, 110, 'A COPY OF A KEY', c.since('copy') / 0.35, 32); tag(640, 645, 'AND HOW THE SECURITY WORKS', c.since('told') / 0.35, 26);
}, { push: [1.0, 1.12], focus: [640, 440], hand: 1.2 });

// ---------- the petrol can (detailed): a gloved fist on the handle, the pour, an oily puddle ----------
function b1_can(s) {   // drawn around its own centre; spout at top-left
  X.save(); X.scale(s, s);
  rr(-120, -150, 240, 300, 26); fs('#c8341f', 3);
  for (const [a, b] of [[[-90, -110], [90, 120]], [[90, -110], [-90, 120]]]) line(a[0], a[1], b[0], b[1], 10, 'rgba(0,0,0,.2)');   // the embossed X
  X.save(); rr(-118.5, -148.5, 237, 297, 25); X.clip(); X.fillStyle = SHADOW; X.fillRect(50, -160, 90, 320); X.restore(); rr(-120, -150, 240, 300, 26); fs(null, 3);
  rr(-60, -210, 150, 26, 12); fs('#c8341f', 3); for (const k of [-40, 10, 60]) { rr(k - 8, -190, 16, 44, 4); fs('#9a2614', 3); }          // three-bar handle
  X.save(); X.translate(-100, -150); X.rotate(-0.6); rr(-18, -70, 36, 80, 8); fs('#9aa0aa', 3); rr(-24, -84, 48, 18, 6); fs('#3a3d44', 3); X.restore();   // spout
  X.restore();
}
def('petrol:can_insert', c => {
  plBg('gr_high', 2.0, 700, 520, 3, 0.1);
  const tip = -ease(c.tc / 0.8) * 1.05, cx = 700, cy = 300;   // negative = anticlockwise: the spout (top-left) tips down
  // the pour: a glossy amber stream from the spout to the floor, a widening puddle with an oily rainbow sheen
  const lx = -100 + Math.sin(0.6) * 80 * 0.95 * -1, ly = (-150 - Math.cos(0.6) * 80) * 0.95, sx = cx + lx * Math.cos(tip) - ly * Math.sin(tip), sy = cy + lx * Math.sin(tip) + ly * Math.cos(tip);   // the spout tip, rotated with the can
  if (-tip > 0.55) {
    const pw = Math.min(420, (c.tc - 0.55) * 300), px = sx;
    ell(px, 668, pw, pw * 0.13); X.fillStyle = 'rgba(200,150,60,.55)'; X.fill();
    ell(px - pw * 0.3, 662, pw * 0.4, pw * 0.03); X.fillStyle = 'rgba(255,230,170,.35)'; X.fill();
    X.beginPath(); X.moveTo(sx, sy); X.bezierCurveTo(sx - 18, sy + 60, px, sy + 160, px, 668);   // leaves the spout moving outward, then falls straight
    X.lineWidth = 16; X.strokeStyle = '#d6a03c'; X.stroke(); X.lineWidth = 4; X.strokeStyle = 'rgba(255,235,180,.7)'; X.stroke();
    for (let i = 0; i < 7; i++) { const u = (c.t * 3 + i / 7) % 1; circ(px + Math.cos(i * 2.1) * 40 * u, 666 - Math.sin(u * Math.PI) * 26, 5); fs('#d6a03c', 0); }   // splashes
  }
  X.save(); X.translate(cx, cy); X.rotate(tip); b1_can(0.95);
  hand({ x: 15, y: -300, s: 0.78, rot: Math.PI, glove: true, curl: [0.92, 0.95, 0.95, 0.95], thumb: 0.5, thumbLen: 50, sleeve: '#2c3f63' });   // the fist round the handle bar, the arm coming from above
  X.restore();
  tag(960, 120, "THE GUARDS' ACCOUNT", c.since('said') / 0.35, 28); tag(960, 180, 'PETROL', c.since('petrol') / 0.35, 30);
}, { push: [1.0, 1.06], focus: [640, 420], hand: 1.5 });

// ---------- the matchbox (detailed): label, striker, drawer of red heads rattling in two gloved hands ----------
def('petrol:match_insert', c => {
  plBg('gr_wide_flat', 2.4, 480, 300, 8, 0.45); glow(640, 380, 520, 'rgba(255,200,120,A)', 0.18);
  const on = Math.sin(c.t * 3) > -0.3, jig = on ? Math.sin(c.t * 38) * 7 : 0;
  X.save(); X.translate(640 + jig, 390); X.rotate(-0.08 + jig * 0.003);
  // drawer pushed out to the right with match heads
  rr(60, -96, 250, 192, 8); fs('#d9c49a', 3); for (let i = 0; i < 11; i++) { const y = -78 + i * 15, wob = on ? Math.sin(c.t * 40 + i) * 3 : 0; line(80, y + wob, 300, y, 7, '#e8d6a8'); circ(300, y, 9); fs('#b8231b', 2.5); }
  // the box: red label, white panel, striker strip down the side
  rr(-300, -110, 400, 220, 10); fs('#c8341f', 3);
  rr(-270, -70, 320, 140, 8); fs('#f1e6c8', 3); bigText(-110, -22, 'SAFETY', 40, '#b8231b', 'center', 'Anton'); bigText(-110, 30, 'MATCHES', 40, '#b8231b', 'center', 'Anton');
  rr(-300, 92, 400, 18, 4); fs('#5a3a22', 3);
  X.restore();
  hand({ x: 380 + jig, y: 590, s: 1.0, rot: 0.85, glove: true, curl: [0.55, 0.65, 0.7, 0.75], thumb: -1.3, sleeve: '#2c3f63' });
  hand({ x: 935 + jig, y: 600, s: 1.0, rot: -0.85, flip: true, glove: true, curl: [0.5, 0.6, 0.7, 0.75], thumb: -1.2, sleeve: '#2c3f63' });
  if (on) for (let i = 0; i < 3; i++) { const a = -0.5 + i * 0.5; line(640 + Math.cos(a - Math.PI / 2) * 340, 380 + Math.sin(a - Math.PI / 2) * 200, 640 + Math.cos(a - Math.PI / 2) * 390, 380 + Math.sin(a - Math.PI / 2) * 240, 5, '#f1e6c8'); }
  tag(640, 650, 'A BOX OF MATCHES', c.since('matches') / 0.35, 30); tag(640, 100, 'THE MESSAGE WAS CLEAR', c.since('message') / 0.35, 28);
}, { push: [1.0, 1.1], focus: [640, 400], hand: 1.2 });

// ---------- over the robbers' shoulders: the guards' hands go up ----------
def('burst_in:guard_room', c => {
  plBg('gr_wide_flat', 1.45, 880, 380);
  [[640, 0], [780, 1], [920, 0], [1060, 0]].forEach(([x, b], i) => { shadowAt(x, 612, 110); (b ? u7_black : u7_guard)({ x, y: 610, s: 0.9, face: -0.5, pose: 'handsUp', up: (c.tc - 0.15 - i * 0.09) / 0.32, eyes: b ? 'worry' : 'wide', mouth: c.tc > 0.15 + i * 0.09 ? 'o' : '', t: c.t + i }); });
  X.save(); X.filter = 'blur(3px)';                               // two masked backs in the foreground, out of focus
  robber({ x: 170, y: 1010, s: 2.4, face: 1, back: true, arms: 'point', col: u7_COLS[0], t: c.t });
  robber({ x: 1210, y: 1040, s: 2.5, face: -1, back: true, col: u7_COLS[3], t: c.t + 2 });
  X.restore();
  tag(640, 90, 'IN MOMENTS', c.since('moments') / 0.35, 30);
}, { push: [1.0, 1.07], focus: [800, 420], hand: 2.5, whipIn: 1 });

// ---------- camera moves on the other guard-room cuts ----------
Object.assign(A['guards_arrive:guard_room'], { push: [1.06, 1.1], focus: [640, 400], cam: c => ({ x: -lerp(-40, 70, ease(c.tc / 2.6)) }), hand: 0.6 });   // tracks the guard walking to the hooks
Object.assign(A['guards_arrive:black_cu'], { hand: 1.4 });
Object.assign(A['burst_in:guard_door'], { cam: c => ({ rot: -0.07 }), hand: 3, whipIn: 1 });                                     // dutch tilt, handheld, whip in
Object.assign(A['burst_in:guard_high'], { cam: c => ({ rot: lerp(-0.04, 0.02, ease(c.u)) }), hand: 1.2 });                        // a slow crane turn
Object.assign(A['burst_in:black_floor'], { hand: 1.0 });
Object.assign(A['petrol:guard_high'], { cam: c => ({ rot: lerp(0.03, -0.01, ease(c.u)) }), hand: 1.2 });
Object.assign(A['petrol:guard_face'], { hand: 2.2 });
