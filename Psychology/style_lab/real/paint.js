// paint.js: the painted 2D sleeper for style 5 "Night Painting" (psychology style lab, 7 Dec 2026).
// The figure is painted in canvas with soft blurred forms; the light is painted to match the 3D room:
// cool moonlight from the window (screen left), warm amber from the phone (screen right), deep blue shadow.
// paintHead() -> canvas for a card lying on the pillow (top of canvas = top of head, toward the headboard).
// paintHand() -> canvas for a hand resting on the duvet (fingers toward the head).

const MOON = '#9fb3d8', WARM = '#f0a868', SHADOW = '#2a2733';

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function ell(g, x, y, rx, ry, rot = 0) { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); }
// soft painted blob: fill a shape through a blur filter
function soft(g, blur, fill, alpha, shape) {
  g.save(); g.filter = `blur(${blur}px)`; g.globalAlpha = alpha; g.fillStyle = fill; shape(); g.fill(); g.restore();
}
function rand(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// face outline (lying face-up, seen from above the chest): forehead at top, chin at bottom
function facePath(g, cx, cy, s) {
  g.beginPath();
  g.moveTo(cx, cy - 250 * s);
  g.bezierCurveTo(cx + 120 * s, cy - 252 * s, cx + 178 * s, cy - 170 * s, cx + 182 * s, cy - 50 * s);
  g.bezierCurveTo(cx + 186 * s, cy + 40 * s, cx + 172 * s, cy + 110 * s, cx + 132 * s, cy + 170 * s);
  g.bezierCurveTo(cx + 96 * s, cy + 222 * s, cx + 46 * s, cy + 252 * s, cx, cy + 254 * s);
  g.bezierCurveTo(cx - 46 * s, cy + 252 * s, cx - 96 * s, cy + 222 * s, cx - 132 * s, cy + 170 * s);
  g.bezierCurveTo(cx - 172 * s, cy + 110 * s, cx - 186 * s, cy + 40 * s, cx - 182 * s, cy - 50 * s);
  g.bezierCurveTo(cx - 178 * s, cy - 170 * s, cx - 120 * s, cy - 252 * s, cx, cy - 250 * s);
  g.closePath();
}

function eye(g, x, y, s, side) {
  // side: -1 = viewer's left eye, +1 = right. Almond, wide open, iris pushed up (staring at the ceiling).
  const w = 42 * s, h = 17 * s;
  const almond = () => {
    g.beginPath();
    g.moveTo(x - w * side, y + 4 * s);                       // inner corner (toward the nose)
    g.bezierCurveTo(x - w * 0.45 * side, y - h * 1.25, x + w * 0.5 * side, y - h * 1.3, x + w * side, y - 2 * s);
    g.bezierCurveTo(x + w * 0.5 * side, y + h * 1.05, x - w * 0.5 * side, y + h * 1.1, x - w * side, y + 4 * s);
    g.closePath();
  };
  // socket shadow around the eye
  soft(g, 16 * s, '#241f2c', 0.55, () => ell(g, x, y - 6 * s, w * 1.35, h * 2.1));
  // sclera: dim, cool in the dark, warmer toward the phone side
  g.save(); almond(); g.clip();
  const sg = g.createLinearGradient(x - w, 0, x + w, 0);
  sg.addColorStop(0, '#6c6c78'); sg.addColorStop(1, '#a8907e');
  g.fillStyle = sg; g.fillRect(x - w * 1.2, y - h * 2, w * 2.4, h * 4);
  // iris high in the eye, slightly toward the phone (right)
  const ix = x + 3 * s, iy = y - 6 * s, ir = 14.5 * s;
  const ig = g.createRadialGradient(ix, iy, 2 * s, ix, iy, ir);
  ig.addColorStop(0, '#1a120e'); ig.addColorStop(0.35, '#3d2a1f'); ig.addColorStop(0.8, '#5a3d28'); ig.addColorStop(1, '#22170f');
  g.fillStyle = ig; ell(g, ix, iy, ir, ir); g.fill();
  g.fillStyle = '#0b0807'; ell(g, ix, iy, 6 * s, 6 * s); g.fill();
  // upper lid shadow falling on the eyeball
  soft(g, 6 * s, '#1c1720', 0.6, () => ell(g, x, y - h * 1.05, w * 1.1, h * 0.55));
  g.restore();
  g.fillStyle = 'rgba(150,80,80,0.5)'; ell(g, x - w * 0.92 * side, y + 3 * s, 4 * s, 3.5 * s); g.fill();
  // catchlight from the phone (warm) and a faint cool one from the window
  g.fillStyle = 'rgba(255,214,160,0.95)'; ell(g, ix + 5 * s, iy - 5 * s, 3 * s, 2.6 * s); g.fill();
  g.fillStyle = 'rgba(170,190,230,0.45)'; ell(g, ix - 6 * s, iy + 4 * s, 1.6 * s, 1.5 * s); g.fill();
  // upper lid line with lashes, lower lid
  g.save(); g.lineCap = 'round'; g.strokeStyle = '#140f12'; g.lineWidth = 4 * s;
  g.beginPath(); g.moveTo(x - w * side, y + 4 * s);
  g.bezierCurveTo(x - w * 0.45 * side, y - h * 1.25, x + w * 0.5 * side, y - h * 1.3, x + w * 1.04 * side, y - 1 * s); g.stroke();
  g.lineWidth = 2.2 * s; g.globalAlpha = 0.55;
  for (let i = 0; i < 9; i++) {                             // a few outer lashes
    const t = 0.45 + i * 0.065, lx = x + (t * 2 - 1) * w * side * 0.98, ly = y - h * 1.05 * Math.sin(Math.PI * t) - 2 * s;
    g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + 5 * s * side * t, ly - 7 * s); g.stroke();
  }
  g.globalAlpha = 0.35; g.strokeStyle = '#3a2a2a'; g.lineWidth = 2.5 * s;
  g.beginPath(); g.moveTo(x - w * 0.8 * side, y + 10 * s);
  g.bezierCurveTo(x - w * 0.3 * side, y + h * 1.15, x + w * 0.45 * side, y + h * 1.1, x + w * side, y); g.stroke();
  // lid crease above
  g.globalAlpha = 0.4; g.strokeStyle = '#2a1f24'; g.lineWidth = 3 * s;
  g.beginPath(); g.moveTo(x - w * 0.75 * side, y - h * 1.15);
  g.bezierCurveTo(x - w * 0.2 * side, y - h * 1.95, x + w * 0.55 * side, y - h * 1.85, x + w * 1.0 * side, y - h * 0.9); g.stroke();
  g.restore();
}

export function paintHead() {
  const W = 1400, H = 1600, c = cv(W, H), g = c.getContext('2d');
  const cx = 700, cy = 640, s = 1.0, R = rand(7);

  // ---------- collar of the t-shirt, just visible above the duvet edge ----------
  g.save();
  g.beginPath(); g.moveTo(cx - 170, 930); g.bezierCurveTo(cx - 240, 960, cx - 280, 1010, cx - 290, 1100);
  g.lineTo(cx + 290, 1100); g.bezierCurveTo(cx + 280, 1010, cx + 240, 960, cx + 170, 930); g.closePath();
  const tg = g.createLinearGradient(cx - 290, 0, cx + 290, 0);
  tg.addColorStop(0, '#3a4660'); tg.addColorStop(0.5, '#252b3a'); tg.addColorStop(1, '#4e4142');
  g.fillStyle = tg; g.fill();
  const fade = g.createRadialGradient(cx, 960, 120, cx, 980, 300); fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(1, 'rgba(0,0,0,0)');
  g.globalCompositeOperation = 'destination-in'; g.fillStyle = fade; g.fillRect(0, 0, W, H); g.restore();
  g.save(); g.strokeStyle = '#1b1f2b'; g.lineWidth = 14; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - 160, 925); g.bezierCurveTo(cx - 110, 1010, cx + 110, 1010, cx + 160, 925); g.stroke(); g.restore();

  // ---------- neck ----------
  g.save();
  g.beginPath(); g.moveTo(cx - 118, 760); g.lineTo(cx - 150, 930);
  g.bezierCurveTo(cx - 90, 995, cx + 90, 995, cx + 150, 930); g.lineTo(cx + 118, 760); g.closePath();
  const ng = g.createLinearGradient(cx - 150, 0, cx + 150, 0);
  ng.addColorStop(0, '#3a3440'); ng.addColorStop(0.5, '#3e3236'); ng.addColorStop(1, '#94603f');
  g.fillStyle = ng; g.fill(); g.clip();
  soft(g, 22, '#1e161c', 0.85, () => ell(g, cx - 20, 815, 170, 105));       // under-jaw shadow (the neck turns away under the chin)
  soft(g, 14, '#2a2027', 0.5, () => ell(g, cx - 40, 900, 14, 60, 0.3));     // sternocleidomastoid hints
  soft(g, 14, '#2a2027', 0.5, () => ell(g, cx + 40, 900, 14, 60, -0.3));
  g.restore();

  // ---------- hair pressed into the pillow behind the head: soft dark masses with a loose, tufted edge ----------
  g.save();
  soft(g, 14, '#120f15', 0.9, () => ell(g, cx, cy - 90, 250, 250));                   // soft shadow the head presses into the pillow
  soft(g, 5, '#17131a', 1, () => {
    g.beginPath(); g.moveTo(cx - 205, 700);
    g.bezierCurveTo(cx - 262, 560, cx - 262, 400, cx - 190, 330);
    g.bezierCurveTo(cx - 170, 300, cx - 140, 304, cx - 120, 290);                  // a few loose tufts on the outline
    g.bezierCurveTo(cx - 80, 262, cx - 40, 280, cx - 10, 266);
    g.bezierCurveTo(cx + 30, 252, cx + 70, 276, cx + 110, 272);
    g.bezierCurveTo(cx + 160, 270, cx + 190, 300, cx + 215, 340);
    g.bezierCurveTo(cx + 268, 420, cx + 270, 560, cx + 210, 700);
    g.lineTo(cx + 180, 560); g.lineTo(cx - 180, 560); g.closePath();
  });
  g.restore();

  // ---------- ears ----------
  for (const sd of [-1, 1]) {
    const ex = cx + 186 * sd, ey = cy + 10;
    g.save(); ell(g, ex, ey, 30, 64, 0.12 * sd);
    g.fillStyle = sd < 0 ? '#3e3844' : '#a8704f'; g.fill(); g.clip();
    soft(g, 6, '#2b1f22', 0.75, () => ell(g, ex - 2 * sd, ey + 4, 15, 40, 0.12 * sd));
    soft(g, 4, sd < 0 ? '#9aa0b8' : '#e0a070', 0.5, () => ell(g, ex + 20 * sd, ey, 6, 50, 0.12 * sd));
    soft(g, 5, '#1c1418', 0.6, () => ell(g, ex - 6 * sd, ey + 10, 6, 14));
    g.restore();
  }

  // ---------- face ----------
  g.save(); facePath(g, cx, cy, s);
  const fg = g.createLinearGradient(cx - 190, 0, cx + 190, 0);
  fg.addColorStop(0, '#3c3744'); fg.addColorStop(0.33, '#4a3a3e'); fg.addColorStop(0.58, '#7a4e3e'); fg.addColorStop(1, '#c78256');
  g.fillStyle = fg; g.fill(); g.clip();
  // big planes: forehead lit, temples turning, cheekbones, jaw shadow
  soft(g, 14, '#8a9cc8', 0.55, () => ell(g, cx - 186, cy - 40, 22, 200));   // moon rim on the far edge
  soft(g, 40, WARM, 0.55, () => ell(g, cx + 150, cy - 10, 60, 200));         // phone on the right plane
  soft(g, 45, '#d0906a', 0.35, () => ell(g, cx + 60, cy - 160, 120, 70));    // forehead top light
  soft(g, 30, '#3a2c33', 0.55, () => ell(g, cx, cy + 215, 150, 50));         // under chin turning away
  soft(g, 30, '#3c2e36', 0.45, () => ell(g, cx - 120, cy + 110, 50, 90, 0.3)); // left cheek hollow
  soft(g, 28, '#7a4b3c', 0.45, () => ell(g, cx + 115, cy + 95, 45, 80, -0.3)); // right cheek hollow (warm)
  soft(g, 25, '#d99a70', 0.45, () => ell(g, cx + 100, cy + 20, 42, 30));     // right cheekbone highlight
  soft(g, 25, '#6a7090', 0.25, () => ell(g, cx - 100, cy + 20, 40, 28));     // left cheekbone cool
  // brow ridge and sockets
  soft(g, 22, '#2a2129', 0.55, () => ell(g, cx - 82, cy - 40, 80, 46));
  soft(g, 22, '#2a2129', 0.48, () => ell(g, cx + 82, cy - 40, 80, 46));
  soft(g, 18, '#e0a57a', 0.35, () => ell(g, cx + 70, cy - 100, 70, 18));     // brow bone catching warm light
  // nose: bridge light on the phone side, shadow on the window side, tip, nostrils
  soft(g, 10, '#4a383c', 0.6, () => { g.beginPath(); g.moveTo(cx - 18, cy - 50); g.quadraticCurveTo(cx - 40, cy + 40, cx - 46, cy + 100); g.lineTo(cx - 20, cy + 104); g.quadraticCurveTo(cx - 10, cy + 40, cx - 4, cy - 50); g.closePath(); });
  soft(g, 8, '#f0b88e', 0.55, () => { g.beginPath(); g.moveTo(cx + 6, cy - 40); g.quadraticCurveTo(cx + 18, cy + 30, cx + 20, cy + 92); g.lineTo(cx + 32, cy + 90); g.quadraticCurveTo(cx + 26, cy + 30, cx + 14, cy - 40); g.closePath(); });
  soft(g, 10, '#d8946a', 0.6, () => ell(g, cx + 8, cy + 110, 34, 24));       // tip
  soft(g, 8, '#3a2428', 0.6, () => ell(g, cx, cy + 140, 50, 12));            // under the nose
  g.fillStyle = 'rgba(30,18,20,0.85)';
  ell(g, cx - 24, cy + 128, 12, 6, 0.3); g.fill(); ell(g, cx + 26, cy + 128, 12, 6, -0.3); g.fill();
  soft(g, 5, '#c07a5a', 0.6, () => ell(g, cx + 44, cy + 118, 12, 18, -0.4)); // right nostril wing lit
  // philtrum and mouth: closed, flat, corners slightly down (unease)
  soft(g, 6, '#4a3033', 0.35, () => ell(g, cx, cy + 162, 10, 16));
  const my = cy + 192;
  g.save(); g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - 62, my + 6); g.bezierCurveTo(cx - 30, my - 12, cx - 10, my - 4, cx, my - 6);
  g.bezierCurveTo(cx + 10, my - 4, cx + 30, my - 12, cx + 62, my + 6);
  g.bezierCurveTo(cx + 30, my + 4, cx - 30, my + 4, cx - 62, my + 6); g.fillStyle = '#5e3a3a'; g.fill();  // upper lip
  g.strokeStyle = '#26161a'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(cx - 64, my + 8); g.bezierCurveTo(cx - 30, my + 3, cx + 30, my + 3, cx + 64, my + 8); g.stroke();
  g.restore();
  soft(g, 8, '#8a5a50', 0.6, () => ell(g, cx + 6, my + 22, 44, 14));        // lower lip
  soft(g, 6, '#e6a884', 0.4, () => ell(g, cx + 18, my + 18, 20, 5));         // lower lip sheen
  soft(g, 10, '#2e2026', 0.4, () => ell(g, cx, my + 44, 40, 10));            // shadow under lower lip
  soft(g, 6, '#2a1c22', 0.45, () => ell(g, cx - 66, my + 8, 6, 9));          // mouth corners
  soft(g, 6, '#2a1c22', 0.45, () => ell(g, cx + 66, my + 8, 6, 9));
  // tired skin: under-eye shadows, warmth around the nose, a night's stubble on the jaw and upper lip
  soft(g, 14, '#3e2a30', 0.45, () => ell(g, cx - 80, cy + 26, 44, 14));
  soft(g, 14, '#3e2a30', 0.45, () => ell(g, cx + 80, cy + 26, 44, 14));
  soft(g, 26, '#9a4a40', 0.18, () => ell(g, cx, cy + 90, 90, 50));
  soft(g, 34, '#282c3c', 0.24, () => ell(g, cx, cy + 205, 160, 80));          // stubble's blue-grey cast, soft-edged (no band)
  g.save(); g.beginPath(); g.moveTo(cx - 175, cy + 60); g.bezierCurveTo(cx - 160, cy + 200, cx - 60, cy + 256, cx, cy + 256);
  g.bezierCurveTo(cx + 60, cy + 256, cx + 160, cy + 200, cx + 175, cy + 60); g.lineTo(cx + 120, cy + 150); g.lineTo(cx + 60, cy + 150);
  g.quadraticCurveTo(cx, cy + 140, cx - 60, cy + 150); g.lineTo(cx - 120, cy + 150); g.closePath(); g.clip();
  for (let i = 0; i < 2600; i++) { const x = cx - 180 + R() * 360, y = cy + 60 + R() * 200, f = Math.min(1, (y - cy - 60) / 70);   // fades in, no top edge
    g.fillStyle = `rgba(30,24,30,${(0.08 + R() * 0.12) * f})`; g.fillRect(x, y, 1.6, 1.6); }
  g.restore();
  // eyes
  eye(g, cx - 80, cy - 8, s, -1); eye(g, cx + 80, cy - 8, s, 1);
  // eyebrows: inner ends raised (worry), short painted strokes
  for (const sd of [-1, 1]) {
    g.save(); g.lineCap = 'round';
    g.filter = 'blur(0.8px)';
    for (let i = 0; i < 60; i++) {
      const t = i / 59, bx = cx + sd * (30 + t * 100);
      const by = cy - 66 - 10 * Math.sin(Math.PI * Math.min(1, t * 1.2)) - (1 - t) * 10 + t * 8;
      g.strokeStyle = `rgba(36,24,22,${0.62 - t * 0.2})`;
      g.lineWidth = 3.8 - t * 1.8;
      g.beginPath(); g.moveTo(bx + (R() - 0.5) * 4, by + 5 * (1 - t * 0.5)); g.lineTo(bx + sd * (10 + R() * 5), by - 4 + (R() - 0.5) * 3); g.stroke();
    }
    g.restore();
  }
  // worry lines between the brows
  g.save(); g.strokeStyle = 'rgba(40,26,28,0.16)'; g.lineWidth = 4; g.filter = 'blur(3px)';
  g.beginPath(); g.moveTo(cx - 14, cy - 90); g.quadraticCurveTo(cx - 10, cy - 115, cx - 18, cy - 140); g.stroke();
  g.beginPath(); g.moveTo(cx + 14, cy - 90); g.quadraticCurveTo(cx + 10, cy - 115, cx + 18, cy - 140); g.stroke();
  g.restore();
  // fine skin grain
  g.globalAlpha = 0.06;
  for (let i = 0; i < 2500; i++) { g.fillStyle = R() < 0.5 ? '#000' : '#fff'; g.fillRect(cx - 200 + R() * 400, cy - 260 + R() * 520, 2, 2); }
  g.restore();

  // ---------- hairline over the forehead (short, tousled, falling back onto the pillow) ----------
  g.save();
  g.beginPath(); g.moveTo(cx - 200, cy - 40);
  g.bezierCurveTo(cx - 210, cy - 200, cx - 150, cy - 280, cx - 20, cy - 296);
  g.bezierCurveTo(cx + 120, cy - 300, cx + 210, cy - 230, cx + 205, cy - 60);
  g.bezierCurveTo(cx + 190, cy - 120, cx + 175, cy - 150, cx + 140, cy - 168);
  g.bezierCurveTo(cx + 110, cy - 182, cx + 80, cy - 196, cx + 45, cy - 194);
  g.bezierCurveTo(cx + 20, cy - 190, cx + 8, cy - 178, cx - 4, cy - 176);
  g.bezierCurveTo(cx - 20, cy - 180, cx - 45, cy - 198, cx - 80, cy - 194);
  g.bezierCurveTo(cx - 120, cy - 186, cx - 160, cy - 168, cx - 178, cy - 130);
  g.bezierCurveTo(cx - 190, cy - 100, cx - 196, cy - 70, cx - 200, cy - 40); g.closePath();
  g.fillStyle = '#1a1519'; g.fill(); g.clip();
  // a few broad soft masses (light on the crown's turn: warm on the clock side, cool on the window side), then a few fine strands
  soft(g, 26, '#6a4634', 0.45, () => ell(g, cx + 120, cy - 220, 80, 46, -0.5));
  soft(g, 22, '#4a3a3a', 0.35, () => ell(g, cx + 10, cy - 250, 120, 30));
  soft(g, 26, '#56607c', 0.3, () => ell(g, cx - 140, cy - 200, 50, 70, 0.5));
  soft(g, 16, '#0c0a0e', 0.55, () => ell(g, cx, cy - 186, 170, 16));                 // where the hair lifts off the forehead
  g.lineCap = 'round'; g.filter = 'blur(1.1px)';
  for (let i = 0; i < 46; i++) {                          // fine strands sweeping back off the forehead, in clumps
    const x0 = cx - 170 + (i % 23) * 15 + R() * 8, y0 = cy - 182 + R() * 14, len = 70 + R() * 50;
    const lit = x0 > cx + 50 ? `rgba(150,98,68,${0.2 + R() * 0.15})` : x0 < cx - 90 ? `rgba(110,122,156,${0.16 + R() * 0.12})` : `rgba(80,62,58,${0.18 + R() * 0.12})`;
    g.strokeStyle = lit; g.lineWidth = 1 + R() * 1.2;
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + (x0 - cx) * 0.08, y0 - len * 0.55, x0 + (x0 - cx) * 0.22 + (R() - 0.5) * 16, y0 - len); g.stroke();
  }
  g.restore();
  // strands on the pillow
  g.save(); g.lineCap = 'round';
  for (let i = 0; i < 60; i++) {
    const a = Math.PI * (1.1 + R() * 0.8), r0 = 196 + R() * 20, x0 = cx + Math.cos(a) * r0, y0 = cy - 60 + Math.sin(a) * r0 * 1.05;
    g.strokeStyle = R() < 0.5 ? 'rgba(30,24,30,0.45)' : 'rgba(70,56,52,0.3)'; g.lineWidth = 1.2 + R() * 1.6;
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + Math.cos(a) * 30, y0 + Math.sin(a) * 30, x0 + Math.cos(a + (R() - 0.5) * 0.5) * 34, y0 + Math.sin(a + (R() - 0.5) * 0.5) * 34); g.stroke();
  }
  g.restore();
  return c;
}

// a right hand resting on the duvet, back of the hand up, fingers loosely curled toward the head (canvas top)
export function paintHand() {
  const W = 520, H = 600, c = cv(W, H), g = c.getContext('2d'), R = rand(11);
  const skin = (x0, x1) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, '#6f6a7a'); gr.addColorStop(0.55, '#7a5a50'); gr.addColorStop(1, '#c08660'); return gr; };
  // contact shadow on the duvet
  soft(g, 22, '#0e1018', 0.55, () => ell(g, 270, 330, 200, 230));
  // forearm and wrist coming from the bottom (sleeve-less: t-shirt; the forearm runs under the duvet edge)
  g.save();
  g.beginPath(); g.moveTo(170, H); g.bezierCurveTo(175, 520, 185, 470, 190, 430); g.lineTo(350, 430);
  g.bezierCurveTo(360, 480, 370, 540, 380, H); g.closePath(); g.fillStyle = skin(170, 380); g.fill(); g.restore();
  // back of the hand
  g.save();
  g.beginPath(); g.moveTo(185, 440);
  g.bezierCurveTo(160, 380, 150, 300, 160, 245); g.bezierCurveTo(200, 225, 330, 222, 380, 245);
  g.bezierCurveTo(390, 310, 380, 390, 355, 440); g.closePath();
  g.fillStyle = skin(150, 390); g.fill(); g.clip();
  soft(g, 16, '#d49a72', 0.45, () => ell(g, 330, 320, 40, 90));    // phone light on the right edge
  soft(g, 16, '#a2a6bc', 0.25, () => ell(g, 185, 320, 30, 90));    // moon on the left edge
  g.strokeStyle = 'rgba(40,28,32,0.35)'; g.lineWidth = 6; g.filter = 'blur(3px)';
  for (const x of [205, 250, 295, 338]) { g.beginPath(); g.moveTo(x, 260); g.lineTo(265 + (x - 265) * 0.3, 420); g.stroke(); } // tendons
  g.restore();
  // fingers: four, foreshortened as they curl down over the knuckles
  const fingers = [[190, 70, 30, -0.10], [242, 40, 31, -0.03], [294, 48, 30, 0.04], [342, 92, 26, 0.12]];
  for (const [x, top, r, ang] of fingers) {
    g.save(); g.translate(x, 250); g.rotate(ang);
    const len = 250 - top;
    g.beginPath(); g.moveTo(-r, 0); g.lineTo(-r * 0.92, -len + r); g.quadraticCurveTo(-r * 0.9, -len - r * 0.2, 0, -len - r * 0.15);
    g.quadraticCurveTo(r * 0.9, -len - r * 0.2, r * 0.92, -len + r); g.lineTo(r, 0); g.closePath();
    g.fillStyle = skin(-r, r); g.fill(); g.clip();
    soft(g, 6, '#2c1f25', 0.55, () => ell(g, -r * 0.95, -len * 0.5, r * 0.35, len * 0.6));      // side shading
    soft(g, 6, '#dba27a', 0.40, () => ell(g, r * 0.55, -len * 0.5, r * 0.25, len * 0.5));       // lit side
    soft(g, 4, '#3a2a2c', 0.45, () => ell(g, 0, -len * 0.42, r * 0.9, 5));                       // joint creases
    soft(g, 4, '#3a2a2c', 0.4, () => ell(g, 0, -len * 0.75, r * 0.8, 4));
    soft(g, 5, '#d6a07e', 0.55, () => ell(g, 0, -6, r * 0.6, 10));                               // knuckle highlight
    g.fillStyle = 'rgba(200,160,150,0.55)'; ell(g, 0, -len + r * 0.35, r * 0.55, r * 0.7); g.fill(); // nail
    g.fillStyle = 'rgba(255,230,210,0.35)'; ell(g, r * 0.15, -len + r * 0.2, r * 0.2, r * 0.35); g.fill();
    g.restore();
  }
  // gaps between fingers
  g.save(); g.strokeStyle = 'rgba(20,14,18,0.6)'; g.lineWidth = 3;
  for (const x of [216, 268, 318]) { g.beginPath(); g.moveTo(x, 248); g.lineTo(x + (x - 265) * 0.04, 150); g.stroke(); }
  g.restore();
  // thumb along the left side, tucked
  g.save(); g.translate(160, 380); g.rotate(-0.55);
  g.beginPath(); g.moveTo(-26, 40); g.lineTo(-24, -110); g.quadraticCurveTo(-20, -150, 4, -150); g.quadraticCurveTo(26, -150, 26, -110); g.lineTo(28, 40); g.closePath();
  g.fillStyle = skin(-26, 28); g.fill(); g.clip();
  soft(g, 6, '#2c1f25', 0.6, () => ell(g, -24, -40, 10, 100));
  g.fillStyle = 'rgba(200,160,150,0.5)'; ell(g, 2, -125, 15, 20); g.fill();
  g.restore();
  return c;
}

// fingers of his right hand curled over the duvet's top edge, holding it up under his chin (seen from above).
// Canvas top = toward the head: the knuckles come out from under the edge there; the fingertips and nails point toward the feet.
export function paintGrip() {
  const W = 420, H = 300, c = cv(W, H), g = c.getContext('2d');
  const skin = (x0, x1) => { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, '#6a6474'); gr.addColorStop(0.5, '#7a584e'); gr.addColorStop(1, '#c4885e'); return gr; };
  soft(g, 16, '#0c0e16', 0.6, () => ell(g, 215, 170, 180, 90));                          // the grip presses a soft dent into the duvet
  const fingers = [[118, 26, 0.10, 150], [180, 29, 0.03, 172], [244, 29, -0.03, 168], [302, 25, -0.10, 140]];
  for (const [x, r, ang, len] of fingers) {
    g.save(); g.translate(x, 40); g.rotate(ang);
    g.beginPath(); g.moveTo(-r, -20); g.lineTo(-r * 0.95, len - r); g.quadraticCurveTo(-r * 0.9, len + r * 0.25, 0, len + r * 0.2);
    g.quadraticCurveTo(r * 0.9, len + r * 0.25, r * 0.95, len - r); g.lineTo(r, -20); g.closePath();
    g.fillStyle = skin(-r, r); g.fill(); g.clip();
    soft(g, 7, '#2a1e24', 0.6, () => ell(g, -r, len * 0.5, r * 0.4, len * 0.7));           // shadow side (window side, cool)
    soft(g, 7, '#e0a67c', 0.45, () => ell(g, r * 0.6, len * 0.5, r * 0.3, len * 0.6));     // clock side, warm
    soft(g, 5, '#d8a07c', 0.5, () => ell(g, 0, 22, r * 0.7, 12));                          // knuckle catching light
    soft(g, 4, '#3a2a2c', 0.5, () => ell(g, 0, len * 0.5, r * 0.85, 4));                    // middle joint crease
    g.fillStyle = 'rgba(170,130,122,0.45)'; ell(g, 0, len - r * 0.35, r * 0.58, r * 0.72); g.fill();   // nail
    g.fillStyle = 'rgba(255,232,214,0.2)'; ell(g, r * 0.2, len - r * 0.5, r * 0.18, r * 0.34); g.fill();
    g.restore();
  }
  g.save(); g.strokeStyle = 'rgba(18,12,16,0.65)'; g.lineWidth = 3;                       // gaps between the fingers
  for (const x of [149, 212, 274]) { g.beginPath(); g.moveTo(x, 30); g.lineTo(x, 175); g.stroke(); }
  g.restore();
  // the duvet's edge folding over the knuckles (the hand comes from under it)
  soft(g, 10, '#1a1e2c', 0.85, () => g.rect(60, 0, 300, 40));
  return c;
}
