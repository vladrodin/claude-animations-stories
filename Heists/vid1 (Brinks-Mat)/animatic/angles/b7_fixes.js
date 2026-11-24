// 16 Nov fixes after the batch 1 v3 notes: "some animations are still weird like the truck leaving"; "some parts are missing".
// Loaded after b4 and before b6/b5, so the cue and bubble wrappers still wrap these draws.
function b7_redraw(key, fn) { const a = A[key]; if (!a) { console.error('b7: no angle ' + key); return; } const d0 = a.draw; a.draw = c => fn(c, d0); }
function b7_exhaust(x, y, t, dir = -1) { for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; circ(x + dir * u * 110, y - u * 26, 8 + u * 18); fs(`rgba(220,225,235,${0.2 * (1 - u)})`, 0); } }

// "And then they're gone": the loaded van pulls forward out of the bay and off frame, THEN the roller door rattles down behind it
b7_redraw('loading:bay_wide', (c, d0) => {
  if (c.start < c.w('then') - 0.3) return d0(c);
  const go = clamp(c.tc / 0.95), vx = 1110 + go * go * 1000, d = ease(clamp((c.tc - 0.75) / 0.5));
  u7_shake(c, c.start + 1.25, 6, 0.25);
  b3_bay(c.t, { door: d });
  if (vx < 1800) { b7_exhaust(vx - 270, 590, c.t); shadowAt(vx, 614, 520); van(vx, 612, 1.65, 1, { col: '#b9b4a6', sag: 1.6, tail: 1, spin: -c.t * 12 }); }
  if (d > 0) for (let i = 0; i < 2; i++) { const u = (c.t * 3 + i) % 1, x = 1100 + i * 140; line(x, lerp(b3_opTop(x), b3_opBot(x), d) - u * 24, x + 18, lerp(b3_opTop(x + 18), b3_opBot(x + 18), d) - u * 24, 3, '#f1e6c8'); }
  tag(560, 90, "AND THEN THEY'RE GONE", c.since('gone') / 0.35, 30);
});

// "As they left... Merry Christmas": outside in the wet yard, the van rolls out of the right-hand shutter and away to the left;
// a masked head in the cab window, a gloved hand waving. The close-up after 'called' keeps the same wave, wheels turning.
b7_redraw('xmas:bay_wide', (c, d0) => {
  if (u7_after(c, 'called')) {
    plBg('u7_bay_wide', 2.4, 1080 - c.tc * 50, 330, 6, 0.25); rain(c.t, 140, 0.3);
    const bob = Math.sin(c.t * 14) * 2; b7_exhaust(170, 690, c.t);
    van(700, 720 + bob, 3.2, 1, { col: '#b9b4a6', sag: 1, tail: 1, spin: -c.t * 9 }); vanWave(700, 720 + bob, 3.2, 1, c.t, 1);
    for (let i = 0; i < 5; i++) { const u = (c.t * 0.5 + i / 5) % 1; circ(300 + i * 180, 120 + u * 40, 6); fs(['#e84a3a', '#3ac06a', '#f2c14e', '#4a9ae8', '#e84a3a'][i], 0); glow(300 + i * 180, 120 + u * 40, 30, 'rgba(255,220,150,A)', 0.4); }
    tag(500, 180, 'MERRY CHRISTMAS', c.since('merry') / 0.35, 40); return;
  }
  b3_ext(c.t);
  const sx0 = 935, sx1 = 1195, sy0 = 232, sy1 = 466;                       // the right-hand shutter, rolled up: a lit opening
  rr(sx0, sy0, sx1 - sx0, sy1 - sy0, 2); fs('#10141c', 3); glow((sx0 + sx1) / 2, sy1 - 60, 160, 'rgba(220,235,255,A)', 0.18);
  rr(sx0 - 4, sy0 - 4, sx1 - sx0 + 8, 22, 3); fs('#5d6772', 3);
  const u = ease(clamp(c.tc / 2.9)), vx = lerp(1065, 640, u), vy = lerp(466, 650, u), s = lerp(0.62, 1.15, u);
  b7_exhaust(vx + 160 * s, vy - 20 * s, c.t, 1);
  shadowAt(vx, vy + 2, 290 * s); van(vx, vy, s, -1, { col: '#b9b4a6', sag: 1.6, tail: 1, lights: 1, spin: c.t * 10 }); vanWave(vx, vy, s, -1, c.t, 1.6);
  tag(420, 90, 'ACCORDING TO SEVERAL ACCOUNTS', c.since('according') / 0.35, 26);
});
A['xmas:bay_wide'].cam = c => ({}); A['xmas:bay_wide'].push = c => u7_after(c, 'called') ? [1.0, 1.08] : [1.0, 1.04]; A['xmas:bay_wide'].focus = [800, 420];

// "half past six and a quarter past eight": frame the wall clock itself (it sat half out of frame top-left), hands sweeping
b7_redraw('xmas:guard_room', (c, d0) => {
  const mins = lerp(390, 495, ease(c.tc / c.dur)), [cx, cy] = PL.clock;
  X.save(); X.translate(640, 330); X.scale(4.2, 4.2); X.translate(-cx, -cy);
  u7_guardRoom(c.t, { clock: [Math.floor(mins / 60), mins % 60], doorOpen: 1 }); X.restore();
  tag(640, 640, 'HALF PAST SIX...', c.since('half') / 0.35, 30);
});
A['xmas:guard_room'].focus = [640, 330];

// the drips: show the hooded guard's shoulders under the hood's hem (the hood hung over nothing)
b7_redraw('hood:can_insert', (c, d0) => {
  room(560, '#232a37', '#3d4440', false);
  const br = Math.sin(c.t * 3.2) * 4;                                                       // breathing
  X.save(); X.translate(640, 230 + br * 0.5);
  rr(-330, 40, 660, 520, 120); fs('#22305a', 4); X.save(); rr(-330, 40, 660, 520, 120); X.clip(); X.fillStyle = SHADOW; X.fillRect(120, 40, 220, 520); X.restore();
  poly([[-70, 40], [0, 150], [70, 40]]); fs('#e9e4d6', 3); poly([[-16, 60], [16, 60], [24, 300], [0, 330], [-24, 300]]); fs('#141a2c', 3);   // collar, tie
  rr(150, 150, 70, 46, 6); fs('#c9a24a', 3); X.restore();
  X.save(); X.translate(640, -150 + br); X.scale(4, 4); circ(0, 0, 63); fs('#c8b38a', 2); for (let i = -2; i <= 2; i++) line(i * 18, -60, i * 20, 60, 1.5, 'rgba(0,0,0,.2)'); line(-46, 52, 46, 52, 1.5); X.restore();
  for (let i = 0; i < 5; i++) { const u = (c.t * 1.4 + i * 0.37) % 1, x = 500 + i * 70, y0 = 90 + u * 120; if (u > 0.85) continue; X.beginPath(); X.moveTo(x, y0); X.quadraticCurveTo(x - 12, y0 + 26, x, y0 + 34); X.quadraticCurveTo(x + 12, y0 + 26, x, y0); fs('rgba(214,190,120,.85)', 1.5); }
  for (let i = 0; i < 4; i++) { const x = 420 + i * 150, l = 40 + ((c.t * 30 + i * 37) % 160); line(x, 320, x + 4, 320 + l, 7, 'rgba(214,190,120,.55)'); }   // wet streaks down the jacket
  tag(640, 640, 'SOAKED IN PETROL', c.since('soaked') / 0.35, 30);
});

// HOOD + GUN (16 Nov, user: "a hood over his head and a gun pressed to his ear are not very well rendered or understood").
// A real cloth sack: crumpled top, folds, drawstring at the neck, the cloth sucking in and out with his breath.
function b7_sack(x, y, s, o = {}) {   // local: head centre at 0,0, head radius ~58; o.f = facing (1 right, -1 left), o.br = breath 0..1, o.t
  const f = o.f || 1, br = o.br || 0, T = o.t || 0, sh = (o.shake || 0) * Math.sin(T * 47) * 1.5;
  X.save(); X.translate(x + sh, y); X.scale(s * f, s);
  const P = [[-42, 50], [-66, 18], [-72, -22], [-60, -64], [-34, -90], [-8, -98], [10, -110], [26, -96], [50, -82], [68, -46], [72, -6], [76, 8], [70, 28], [44, 50]];
  const SP = new Path2D(); SP.moveTo(...P[0]); for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; SP.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } SP.lineTo(...P[P.length - 1]); SP.closePath();
  X.save(); X.fillStyle = '#b39466'; X.fill(SP); X.clip(SP);
  X.fillStyle = SHADOW; X.beginPath(); X.ellipse(-46, 0, 40, 110, 0.1, 0, Math.PI * 2); X.fill();                  // shadow on the far side
  X.strokeStyle = 'rgba(70,50,25,.16)'; X.lineWidth = 1.5;
  for (let i = -3; i <= 3; i++) { X.beginPath(); X.moveTo(i * 20, -95); X.lineTo(i * 21 + 3, 48); X.stroke(); }  // weave
  for (let j = -4; j <= 2; j++) { X.beginPath(); X.moveTo(-75, j * 22); X.lineTo(80, j * 22 + 4); X.stroke(); }
  X.strokeStyle = 'rgba(50,34,16,.6)'; X.lineWidth = 3;                                                           // folds
  for (const [a, b, c2, d] of [[-30, -80, -10, -40], [20, -92, 36, -50], [-50, 10, -20, 40], [40, 20, 56, 44]]) { X.beginPath(); X.moveTo(a, b); X.quadraticCurveTo((a + c2) / 2 + 10, (b + d) / 2, c2, d); X.stroke(); }
  const dip = 4 + br * 9; X.fillStyle = `rgba(60,40,18,${0.25 + br * 0.35})`; X.beginPath(); X.ellipse(48, 18, dip, dip * 0.8, 0, 0, Math.PI * 2); X.fill();   // breath at the mouth
  X.restore();
  X.lineWidth = 3.5; X.strokeStyle = INK; X.stroke(SP);
  rr(-46, 40, 92, 14, 6); fs('#7a5e38', 3);                                                                         // gathered neck + drawstring
  for (let i = -36; i <= 36; i += 12) line(i, 41, i + 2, 53, 1.5, 'rgba(0,0,0,.35)');
  line(30, 50, 34, 82, 3, '#d8cfb8'); line(38, 50, 46, 80, 3, '#d8cfb8'); circ(34, 84, 4); fs('#d8cfb8', 2); circ(46, 82, 4); fs('#d8cfb8', 2);
  X.restore();
}
function b7_pistol(mx, my, s, rot, t) {   // muzzle at (mx,my); gun points along -x (to the left) before rotation; gloved hand, sleeve off to the right
  X.save(); X.translate(mx, my); X.rotate(rot); X.scale(s, s);
  line(130, 40, 520, 160, 74, INK); line(130, 40, 520, 160, 66, '#1d2233');                                       // sleeve
  rr(0, -18, 175, 36, 6); fs('#2b2e35', 3.5); rr(4, -12, 160, 8, 3); fs('#5a606b', 0);                             // slide + highlight
  for (let i = 0; i < 6; i++) line(118 + i * 8, -14, 118 + i * 8, 12, 2, 'rgba(0,0,0,.5)');                          // grip serrations on the slide
  rr(-6, -12, 12, 24, 3); fs('#15171c', 2.5);                                                                       // muzzle
  X.beginPath(); X.moveTo(105, 18); X.quadraticCurveTo(100, 52, 128, 52); X.lineTo(140, 18); X.lineWidth = 6; X.strokeStyle = INK; X.stroke();   // trigger guard
  X.save(); X.translate(150, 20); X.rotate(0.28); rr(-4, 0, 44, 92, 8); fs('#26282e', 3.5); X.restore();            // grip
  X.save(); X.translate(158, 52); ell(0, 0, 44, 40); fs('#3a2a20', 3.5); ell(-34, -12, 15, 11); fs('#3a2a20', 3); line(-20, -30, 22, -36, 3, 'rgba(0,0,0,.35)'); X.restore();   // gloved fist
  X.restore();
}
b7_redraw('hood:guard_hood', (c) => {
  const v = c.start >= c.w('gun') - 0.6 ? 2 : c.start >= c.w('hood') - 0.6 ? 1 : 0, br = (Math.sin(c.t * 5.5) + 1) / 2;
  room(720, '#232a37', '#171b23', false); glow(640, 200, 600, 'rgba(255,214,140,A)', 0.12);
  if (v === 0) {   // front: the hooded guard, hands tied in front, breathing hard
    u7_bust(640, 300, 2.2, Object.assign({}, u7_GUARD, { hair: 'hood' }), sh => { u7_sleeve(-40, sh, -12, sh + 96); u7_sleeve(40, sh, 12, sh + 96); mitten(-8, sh + 100); mitten(8, sh + 100); rr(-22, sh + 92, 44, 14, 4); fs('#b08a52', 2); });
    b7_sack(640, 300, 2.2, { f: 1, br, t: c.t, shake: 1 });
    tag(640, 640, 'ONE OF THE SENIOR GUARDS', c.since('senior') / 0.35, 28);
  } else if (v === 1) {   // profile: the sack rising and falling
    u7_bust(560, 330, 2.6, Object.assign({}, u7_GUARD, { hair: 'hood', face: 1 }));
    b7_sack(560, 330, 2.6, { f: 1, br, t: c.t, shake: 1 });
    tag(1000, 160, 'A HOOD OVER HIS HEAD', c.since('hood') / 0.35, 30);
  } else {   // close profile: a pistol in a gloved hand pressed to the side of the hood, at the ear
    u7_bust(470, 420, 3.6, Object.assign({}, u7_GUARD, { hair: 'hood', face: -1 }));
    b7_sack(470, 420, 3.6, { f: -1, br, t: c.t, shake: 1.6 });
    const push = ease(clamp((c.t - c.w('gun') + 0.1) / 0.35)), mx = lerp(900, 700, push), my = 400;
    if (push > 0.6) { X.save(); X.beginPath(); X.ellipse(mx - 6, my, 26, 34, 0, 0, Math.PI * 2); X.strokeStyle = 'rgba(50,34,16,.55)'; X.lineWidth = 4; X.stroke(); X.restore(); }   // the cloth dents
    b7_pistol(mx, my, 1.25, 0.05, c.t);
    tag(380, 110, 'A GUN PRESSED TO HIS EAR', c.since('gun') / 0.35, 30);
  }
});
A['hood:guard_hood'].push = c => c.start >= c.w('gun') - 0.6 ? [1.0, 1.04] : [1.0, 1.08];

// 16 Nov (user: "the van rolling still feels weird"). Three causes: the close-up faced RIGHT while the yard shot drove LEFT and
// its background scrolled as if going left (it read as sliding backwards); the wheels spun the wrong way on the interior exit and
// the close-up; and on the road the wheels turned ~3x faster than the van moved. Rule now: the van keeps ONE screen direction
// after it leaves the bay (right to left, as it leaves the yard), and wheel turn = distance travelled / wheel radius (22 * scale).
// (wheels are drawn inside the van's mirrored frame, so a positive spin always rolls the van forward)
b7_redraw('loading:bay_wide', (c, d0) => {
  if (c.start < c.w('then') - 0.3) return d0(c);
  const go = clamp(c.tc / 0.95), vx = 1110 + go * go * 1000, d = ease(clamp((c.tc - 0.75) / 0.5));
  u7_shake(c, c.start + 1.25, 6, 0.25);
  b3_bay(c.t, { door: d });
  if (vx < 1800) { b7_exhaust(vx - 270, 590, c.t); shadowAt(vx, 614, 520); van(vx, 612, 1.65, 1, { col: '#b9b4a6', sag: 1.6, tail: 1, spin: (vx - 1110) / (22 * 1.65) }); }
  if (d > 0) for (let i = 0; i < 2; i++) { const u = (c.t * 3 + i) % 1, x = 1100 + i * 140; line(x, lerp(b3_opTop(x), b3_opBot(x), d) - u * 24, x + 18, lerp(b3_opTop(x + 18), b3_opBot(x + 18), d) - u * 24, 3, '#f1e6c8'); }
  tag(560, 90, "AND THEN THEY'RE GONE", c.since('gone') / 0.35, 30);
});
b7_redraw('xmas:bay_wide', (c, d0) => {
  if (!u7_after(c, 'called')) {   // the yard wide: same path as before, wheel turn now follows the distance driven
    b3_ext(c.t);
    const sx0 = 935, sx1 = 1195, sy0 = 232, sy1 = 466;
    rr(sx0, sy0, sx1 - sx0, sy1 - sy0, 2); fs('#10141c', 3); glow((sx0 + sx1) / 2, sy1 - 60, 160, 'rgba(220,235,255,A)', 0.18);
    rr(sx0 - 4, sy0 - 4, sx1 - sx0 + 8, 22, 3); fs('#5d6772', 3);
    const u = ease(clamp(c.tc / 2.9)), vx = lerp(1065, 640, u), vy = lerp(466, 650, u), s = lerp(0.62, 1.15, u);
    b7_exhaust(vx + 160 * s, vy - 20 * s, c.t, 1);
    shadowAt(vx, vy + 2, 290 * s); van(vx, vy, s, -1, { col: '#b9b4a6', sag: 1.6, tail: 1, lights: 1, spin: (1065 - vx) / (22 * 0.85) }); vanWave(vx, vy, s, -1, c.t, 1.6);
    tag(420, 90, 'ACCORDING TO SEVERAL ACCOUNTS', c.since('according') / 0.35, 26); return;
  }
  // the close-up: van faces LEFT like the wide, the blurred yard slides RIGHT behind it, wheels turn at the matching speed
  const speed = 100;                                        // plate px per second; on screen x2.4
  plBg('u7_bay_wide', 2.4, 1080 - c.tc * speed, 330, 6, 0.25); rain(c.t, 140, 0.3);
  const bob = Math.sin(c.t * 14) * 2; b7_exhaust(1220, 690, c.t, 1);
  const spin = c.tc * speed * 2.4 / (22 * 3.2);
  van(700, 720 + bob, 3.2, -1, { col: '#b9b4a6', sag: 1, tail: 1, spin }); vanWave(700, 720 + bob, 3.2, -1, c.t, 1);
  for (let i = 0; i < 5; i++) { const u = (c.t * 0.5 + i / 5) % 1; circ(300 + i * 180, 120 + u * 40, 6); fs(['#e84a3a', '#3ac06a', '#f2c14e', '#4a9ae8', '#e84a3a'][i], 0); glow(300 + i * 180, 120 + u * 40, 30, 'rgba(255,220,150,A)', 0.4); }
  tag(900, 180, 'MERRY CHRISTMAS', c.since('merry') / 0.35, 40);
});
// the road: the van drives RIGHT TO LEFT through the frame (overtaking the milk float on the second visit); the camera follows a little
def('van_road:van_side', c => {
  const milk = c.start >= c.w('biggest') - 0.4, z = 1.12, k = c.u;
  const px = lerp(760, 560, ease(k));                       // camera drifts left with the van
  const vx = lerp(1060, 260, k);                            // steady road speed, plate px
  plBg('van_road', z, px, 380); b3_at(z, px, 380, () => {
    b4_roadLife(c.t);
    if (milk) { const mx = lerp(1360, 900, clamp(c.tc / 3.0)); milkFloat(mx, 562, 0.72, -1); }
    X.save(); X.translate(vx, 0); X.scale(-1, 1); X.translate(-vx, 0);   // mirror: headlights, spray and reflection all face left
    b4_vanDrive(vx, 655, 1.05, c.t, { spin: (1060 - vx) / (22 * 1.05) });
    X.restore();
  });
  if (!milk) { counter(640, 110, 26000000, clamp(c.since('about') / 1.0), 72, '#f2c14e', '£'); tag(640, 180, 'ABOUT', c.since('about') / 0.35, 22); }
  else { tag(640, 100, 'THE BIGGEST ROBBERY IN BRITISH HISTORY', c.since('biggest') / 0.35, 28); tag(640, 160, '(AT THE TIME)', c.since('time') / 0.35, 22); }
}, { push: [1.0, 1.03], focus: [640, 500], hand: 1.2 });
