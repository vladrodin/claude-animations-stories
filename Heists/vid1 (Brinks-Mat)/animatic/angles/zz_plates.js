// PAINTED BACKGROUND TEST (14 Nov): the guard room drawn from a Mage background instead of code, with code life on top.
// Loaded only by index_plates.html; ?plate=gr_wide_flat | gr_wide picks the background.
const PLATE = new URLSearchParams(location.search).get('plate') || 'gr_wide_flat';
const PL = {   // positions in 1280x720 units, measured on each painting
  gr_wide_flat: { door: [35, 128, 157, 365], mon: [256, 141, 262, 160], kettle: [1072, 333], clock: [560, 118, 26], cal: [709, 262, 0.62], light: 0.95 },
  gr_wide:      { door: [58, 106, 169, 377], mon: [291, 122, 240, 131], kettle: [1024, 314], clock: [600, 108, 28], cal: [646, 224, 0.6], light: 0.9 } }[PLATE];
const plateImg = new Image(); plateImg.src = `../art/img/${PLATE}.jpg`;
window.platesReady = new Promise(r => { plateImg.onload = r; });
u7_guardRoom = function (t, o = {}) {
  X.drawImage(plateImg, -20, -11, W + 40, H + 23);                     // a little bleed for the push
  const [mx, my, mw, mh] = PL.mon, fl = 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 3.1);
  glow(mx + mw / 2, my + mh / 2, mw * 0.8, 'rgba(90,220,200,A)', 0.10 + 0.08 * fl);       // CCTV flicker
  for (let s = 0; s < 3; s++) { const y = my + ((t * 40 + s * mh / 3) % mh); line(mx, y, mx + mw, y, 2, 'rgba(200,255,240,.10)'); }
  const [kx, ky] = PL.kettle; if (o.steam !== 0) { X.strokeStyle = 'rgba(235,235,240,.35)'; X.lineWidth = 4; X.beginPath(); for (let i = 0; i < 30; i++) { const yy = ky - 26 - i * 4, xx = kx + Math.sin(t * 2 + i * 0.3) * (2 + i * 0.4); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); }
  const [cx, cy, cr] = PL.clock, [h, m] = o.clock || [6, 22]; clock(cx, cy, cr, h, m);
  const [qx, qy, qs] = PL.cal, [ct, cb] = o.cal || ['NOV', '26']; calendar(qx, qy, qs, ct, cb);
  if (o.doorOpen) { const [dx, dy, dw, dh] = PL.door; rr(dx, dy, dw, dh, 2); fs('#0b0f16', 2); glow(dx + dw / 2, dy + dh / 2, dh * 0.6, 'rgba(160,190,220,A)', 0.22 * o.doorOpen); }
  const strip = 1 - (Math.sin(t * 41) > 0.92 ? 0.12 : 0); if (strip < 1) shade(0.12);   // the strip light flickers
};

// characters take the room's light: a little darker and less saturated than pure flat colour, so they sit in the painting
// o.sil 0..1 darkens a figure to a silhouette (0 = black); an outer filter (a blur) is kept, not replaced
for (const n of ['person', 'robber']) { const f = window[n]; window[n] = function (o) { X.save(); const pre = X.filter && X.filter !== 'none' ? X.filter + ' ' : ''; X.filter = pre + `brightness(${0.84 * (o.sil ?? 1)}) saturate(0.88)`; f(o); X.restore(); }; }

// ---- more painted angles of the guard room (gr_low: floor-level toward the door; gr_high: overhead of the floor) ----
const IMG = {}; for (const n of ['gr_wide_flat', 'gr_low', 'gr_high']) { IMG[n] = new Image(); IMG[n].src = `../art/img/${n}.jpg`; }
window.platesReady = Promise.all(Object.values(IMG).map(im => new Promise(r => { im.complete ? r() : im.onload = r; })));
// draw a plate so that its point (px,py) in 1280x720 units sits at the screen centre, zoomed z, optionally blurred and dimmed
function plBg(name, z = 1, px = 640, py = 360, blur = 0, dim = 0) {
  X.save(); if (blur) X.filter = `blur(${blur}px)`; X.translate(640, 360); X.scale(z, z); X.translate(-px, -py);
  X.drawImage(IMG[name], -20, -11, W + 40, H + 23); X.restore(); if (dim) shade(dim);
}
u7_floorHigh = function (c, o = {}) { plBg('gr_high'); stripLight(-999, 0, 1, c.t, 0); if (Math.sin(c.t * 41) > 0.92) shade(0.1); };
// the door bursts open, seen from the floor by the kettle: the six come in through it and toward us, left to right
def('burst_in:guard_door', c => {
  const bang = c.start + 0.15; u7_shake(c, bang, 16, 0.4);
  plBg('gr_low'); const op = ease((c.t - bang) / 0.15), D = [67, 129, 170, 359];            // door in gr_low (1280 units)
  if (op > 0) { rr(D[0], D[1], D[2], D[3], 2); fs('#0b0f16', 2); glow(D[0] + 85, D[1] + 180, 260, 'rgba(160,190,220,A)', 0.3 * op);
    const w = lerp(D[2], 26, op); X.beginPath(); X.moveTo(D[0], D[1]); X.lineTo(D[0] - (D[2] - w) * 0.3, D[1] - 20); X.lineTo(D[0] - (D[2] - w) * 0.3, D[1] + D[3] + 30); X.lineTo(D[0], D[1] + D[3]); X.closePath(); fs('#59626e'); }
  for (let i = 5; i >= 0; i--) {                     // the leader is nearest (drawn last)
    const st = bang + 0.15 + (5 - i) * 0.3, u = c.t - st; if (u < 0) continue;
    const k = clamp(u / 1.6) * (0.55 + i * 0.09), x = lerp(150, 330 + i * 150, k), y = lerp(488, 520 + i * 36, k), s = lerp(0.62, 0.95 + i * 0.07, k);
    shadowAt(x, y + 2, 120 * s); robber({ x, y, s, face: 1, walk: k < 0.55 + i * 0.09 - 0.01 ? u * 10 : 0, col: u7_COLS[i], arms: 'point', look: 1, t: c.t + i });
  }
  tag(640, 110, 'SIX ARMED MEN IN MASKS', c.since('six') / 0.35, 32);
}, { push: [1.03, 1.0], focus: [400, 400] });
// close-ups: keep their drawing, swap the code room for a blurred crop of the painting
function plPatch(key, bg) { const a = A[key]; if (!a) return; let src = a.draw.toString();
  src = src.replace(/room\([^;]*\);/, bg + ';').replace(/for \(let (i|k) = -?\d+; \1 < \d+; \1\+\+\) line\([^;]*\);/, '');
  a.draw = eval('(' + src + ')'); }
plPatch('guards_arrive:black_cu', "plBg('gr_wide_flat', 2.2, 380, 230, 5, 0.15)");
{ const a = A['guards_arrive:black_cu']; a.draw = eval('(' + a.draw.toString().replace(/rr\(-60, 80, 420, 260, 8\);[\s\S]*?glow\(150, 220, 300, 'rgba\(90,200,190,A\)', 0\.2\);/, '') + ')'); }
plPatch('burst_in:black_floor', "plBg('gr_low', 1.6, 460, 500, 4, 0.1)");
plPatch('petrol:can_insert', "plBg('gr_high', 2.0, 700, 520, 3, 0.1)");
plPatch('petrol:match_insert', "plBg('gr_wide_flat', 2.4, 480, 300, 7, 0.35)");
plPatch('petrol:guard_face', "plBg('gr_high', 2.4, 640, 560, 2, 0.05)");
