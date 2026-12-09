// TRUE PAPER BILLIONS + FINN CRAFT ENGINE (pb_kit.js) — 1920x1080 native (1280x720 logical)
// Combines Paper Billions' bright flat-vector visual look with Finn's 10min-story.txt motion craft:
// - Fixed zero-slip directional walk cycle (planted stance + arced swing leg + bouncy hip bob)
// - Real two-bone IK arms (upper L1 + lower L2 + mitten/open/point/fist) with smooth pose blending
// - Finn motion primitives: pop, springIn, kick, shake, puff clouds, orange !/? pops, 0.24s push transitions
// - Kinetic letter-by-letter typing (1.45x -> 1x ease-out per glyph)
// - Soft radial 3D character shading + rich sunlit Paper Billions sets

const W = 1280, H = 720;
const INK = '#1d2028';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, u) => a + (b - a) * u;
const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const easeOut = u => { u = clamp(u); return 1 - Math.pow(1 - u, 3); };

// ---------- FINN MOTION PRIMITIVES (from 10min-story.txt) ----------
const pb_pop = (dt, dur = 0.30) => {
  if (dt <= 0) return 0;
  const p = clamp(dt / dur);
  return 1 + 2.9 * Math.pow(p - 1, 3) + 1.9 * Math.pow(p - 1, 2);
};
const pb_spring = dt => dt <= 0 ? 0 : (1 - Math.exp(-6.5 * dt) * Math.cos(13 * dt));
const pb_kick = dt => dt <= 0 ? 1 : (1 + 0.10 * Math.exp(-10 * dt) * Math.cos(22 * dt));
const pb_shake = (dt, A = 10) => dt <= 0 ? [0, 0] : [
  A * Math.exp(-8 * dt) * Math.sin(61 * dt),
  A * Math.exp(-8 * dt) * Math.cos(47 * dt),
];

let X = null;
function setCtx(ctx) { X = ctx; }

function rr(x, y, w, h, r = 8) { X.beginPath(); X.roundRect(x, y, w, h, r); }
function circ(x, y, r) { X.beginPath(); X.arc(x, y, r, 0, Math.PI * 2); }
function ell(x, y, rx, ry, rot = 0) { X.beginPath(); X.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); }
function poly(pts) { X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.closePath(); }
function line(x1, y1, x2, y2, w = 2.5, col = INK) {
  X.save(); X.strokeStyle = col; X.lineWidth = w; X.lineCap = 'round';
  X.beginPath(); X.moveTo(x1, y1); X.lineTo(x2, y2); X.stroke(); X.restore();
}
function fs(fill, sw = 2.2, stroke = INK) {
  if (fill) { X.fillStyle = fill; X.fill(); }
  if (sw > 0) { X.lineWidth = sw; X.strokeStyle = stroke; X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); }
}
function shadowAt(x, y, rx, ry = 8, a = 0.22) {
  X.save(); X.fillStyle = `rgba(15,18,28,${a})`; ell(x, y, rx, ry); X.fill(); X.restore();
}
function txt(x, y, s, size = 28, col = INK, align = 'center', font = 'Anton') {
  X.save();
  X.font = font === 'Hand' ? `italic bold ${size}px Hand` : `bold ${size}px ${font}`;
  X.fillStyle = col; X.textAlign = align; X.textBaseline = 'middle';
  X.fillText(s, x, y);
  X.restore();
}
function dof(blurPx, fn) {
  X.save();
  if (blurPx > 0.2) X.filter = `blur(${blurPx.toFixed(1)}px)`;
  fn();
  X.restore();
}

// ---------- FINN KINETIC LETTER-BY-LETTER TYPING ----------
// Each letter enters at 1.45x + 0.7em right and settles over 0.18s ease-out (28-34 chars/s)
function pb_typeKinetic(x, y, str, dt, size = 18, col = '#262b36', cps = 32, font = 'Anton') {
  if (dt <= 0) return;
  X.save();
  X.font = font === 'Hand' ? `italic bold ${size}px Hand` : `bold ${size}px ${font}`;
  X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillStyle = col;
  let cx = x;
  for (let i = 0; i < str.length; i++) {
    const lt = dt - i / cps;
    if (lt <= 0) break;
    const ch = str[i];
    const cw = X.measureText(ch).width;
    const u = easeOut(clamp(lt / 0.18));
    const sc = lerp(1.45, 1.0, u);
    const ox = lerp(size * 0.55, 0, u);
    X.save();
    X.globalAlpha = clamp(u * 1.4);
    X.translate(cx + ox, y);
    X.scale(sc, sc);
    X.fillText(ch, 0, 0);
    X.restore();
    cx += cw;
  }
  X.restore();
}

// ---------- FINN POP GRAPHICS (White Puff, Orange ! / ?, Date Card) ----------
function pb_puff(x, y, dt, s = 1) {
  if (dt <= 0 || dt > 0.45) return;
  const u = dt / 0.45;
  X.save(); X.translate(x, y); X.scale(s, s);
  X.globalAlpha = clamp(1 - u * u);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 + 0.3;
    const d = easeOut(u) * 36;
    const r = lerp(16, 4, u);
    circ(Math.cos(a) * d, Math.sin(a) * d, r); fs('#ffffff', 0);
  }
  X.restore();
}

function pb_exclaim(x, y, dt, ch = '!', col = '#f48c25', s = 1) {
  if (dt <= 0) return;
  const sc = pb_pop(dt, 0.28) * s;
  const sway = Math.sin(dt * 7) * 0.08;
  X.save(); X.translate(x, y + Math.sin(dt * 5) * 4); X.rotate(sway); X.scale(sc, sc);
  txt(2, 3, ch, 54, 'rgba(0,0,0,0.22)', 'center', 'Anton');
  X.lineWidth = 5; X.strokeStyle = '#ffffff'; X.font = 'bold 54px Anton';
  X.textAlign = 'center'; X.textBaseline = 'middle';
  X.strokeText(ch, 0, 0);
  X.fillStyle = col; X.fillText(ch, 0, 0);
  X.restore();
}

function pb_dateCard(dt, label = 'DATE:', value = 'MON · OCT 6, 1997') {
  if (dt <= 0) return;
  const sc = pb_pop(dt, 0.32);
  X.save();
  X.translate(46, 42);
  X.scale(sc, sc);
  shadowAt(175, 58, 175, 42, 0.20);
  rr(0, 0, 355, 86, 16); fs('#ffffff', 2.2, '#dce0e8');
  // Orange calendar icon
  rr(16, 16, 52, 54, 10); fs('#f4a261', 2, INK);
  rr(16, 16, 52, 16, 6); fs('#d6453a', 1.8, INK);
  txt(42, 50, '6', 24, '#ffffff', 'center', 'Anton');
  txt(82, 28, label, 16, '#8a8c9c', 'left', 'Anton');
  pb_typeKinetic(82, 56, value, Math.max(0, dt - 0.08), 26, '#2b2d42', 34, 'Anton');
  X.restore();
}

// ---------- TWO-BONE IK ARM SOLVER (Finn 10min-story.txt) ----------
// Solves elbow position for upper L1 + lower L2 from shoulder (sx, sy) to target (tx, ty)
function pb_ikArm(sx, sy, tx, ty, L1, L2, bendDir, sleeveCol, skinCol, handShape = 'mitt', thick = 6.2) {
  const dx = tx - sx, dy = ty - sy;
  const dist = Math.max(4, Math.min(L1 + L2 - 1, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx);
  const cosA = clamp((L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist), -1, 1);
  const elbowA = a + bendDir * Math.acos(cosA);
  const ex = sx + Math.cos(elbowA) * L1;
  const ey = sy + Math.sin(elbowA) * L1;

  // Upper sleeve + lower forearm with crisp dark outline
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  // Outline pass
  X.strokeStyle = INK; X.lineWidth = thick + 3.4;
  X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.lineTo(tx, ty); X.stroke();
  // Sleeve fill (shoulder -> elbow)
  X.strokeStyle = sleeveCol; X.lineWidth = thick;
  X.beginPath(); X.moveTo(sx, sy); X.lineTo(ex, ey); X.stroke();
  // Forearm fill (elbow -> wrist)
  X.strokeStyle = skinCol; X.lineWidth = thick * 0.88;
  X.beginPath(); X.moveTo(ex, ey); X.lineTo(tx, ty); X.stroke();

  // Hand (mitt | open | fist | point)
  if (handShape === 'point') {
    circ(tx, ty, 6.2); fs(skinCol, 1.8);
    const pa = Math.atan2(ty - ey, tx - ex);
    line(tx, ty, tx + Math.cos(pa) * 14, ty + Math.sin(pa) * 14, 4.2, INK);
    line(tx, ty, tx + Math.cos(pa) * 14, ty + Math.sin(pa) * 14, 2.2, skinCol);
  } else if (handShape === 'open') {
    ell(tx, ty, 7.2, 5.6, Math.atan2(ty - ey, tx - ex)); fs(skinCol, 1.8);
  } else if (handShape === 'fist') {
    rr(tx - 6, ty - 6, 12, 12, 4); fs(skinCol, 1.8);
  } else {
    circ(tx, ty, 6.2); fs(skinCol, 1.8);
  }
  X.restore();
}

// Named Finn arm poses (targets relative to shoulder in units of L = L1 + L2)
const PB_POSES = {
  down:    { l: [-0.08, 0.96], r: [0.08, 0.96], hand: 'mitt' },
  rest:    { l: [-0.14, 0.90], r: [0.14, 0.90], hand: 'mitt' },
  hips:    { l: [-0.46, 0.56], r: [0.46, 0.56], hand: 'fist' },
  point:   { l: [-0.15, 0.90], r: [0.86, -0.26], hand: 'point' },
  present: { l: [-0.14, 0.90], r: [0.76, 0.22], hand: 'open' },
  shrug:   { l: [-0.64, 0.14], r: [0.64, 0.14], hand: 'open' },
  chin:    { l: [-0.12, 0.90], r: [0.18, -0.22], hand: 'fist' },
  holdBag: { l: [-0.14, 0.90], r: [0.44, 0.68], hand: 'fist' },
  phone:   { l: [-0.14, 0.90], r: [0.58, 0.24], hand: 'mitt' },
};

// ---------- PAPER BILLIONS SOFT 3D SHADING ----------
function pb_shadeCircle(cx, cy, r) {
  X.save();
  circ(cx, cy, r - 1); X.clip();
  const g = X.createRadialGradient(cx - r * 0.32, cy - r * 0.35, r * 0.15, cx + r * 0.12, cy + r * 0.12, r * 1.18);
  g.addColorStop(0, 'rgba(255,252,240,0.22)');
  g.addColorStop(0.58, 'rgba(255,255,255,0)');
  g.addColorStop(0.84, 'rgba(20,28,48,0.16)');
  g.addColorStop(1, 'rgba(15,22,42,0.32)');
  X.fillStyle = g; X.fillRect(cx - r, cy - r, r * 2, r * 2);
  X.restore();
}
function pb_shadeRect(x, y, w, h, r) {
  X.save();
  rr(x + 1, y + 1, w - 2, h - 2, r); X.clip();
  const g = X.createLinearGradient(x, y, x + w, y + h * 0.6);
  g.addColorStop(0, 'rgba(255,252,242,0.18)');
  g.addColorStop(0.55, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(18,24,42,0.24)');
  X.fillStyle = g; X.fillRect(x, y, w, h);
  X.restore();
}

// ---------- UPGRADED ZERO-SLIP + TWO-BONE IK PAPER BILLIONS CHARACTER ----------
function pb_person(o) {
  const s = o.s || 1, f = o.face ?? 1, t = o.t || 0, sd = o.seed || 0;
  const walking = !!o.walking;
  const stridePx = 76 * s;
  const phase = walking ? ((o.walkDist || 0) / stridePx) * Math.PI * 2 : 0;

  // Finn breathing + bouncy walk bob + talking head nod!
  const bob = walking ? -Math.abs(Math.sin(phase)) * 7.5 : 0;
  const breatheScale = 1 + 0.009 * Math.sin(t * 2.3 + sd);
  const lean = walking ? 0.042 * f : Math.sin(t * 0.9 + sd) * 0.012;
  const talkNod = o.speaking ? (0.025 * Math.sin(t * 7) + 0.02 * Math.sin(t * 11.3)) : 0.018 * Math.sin(t * 2.1 + sd);
  const talkBob = o.speaking ? (o.amp || 0) * 3.0 * Math.sin(t * 19) : 0;

  X.save();
  X.translate(o.x, o.y);
  X.scale(s, s);

  if (o.shadow !== false) {
    shadowAt(0, 2, walking ? 28 : 24, 6.5, 0.22);
  }

  const hipY = -62 + bob;
  const legCol = o.legCol || '#262b36';
  const shoeCol = o.shoe || '#23262e';

  // --- LEGS: True planted support foot + arced swing leg (zero moonwalk/sliding!) ---
  if (!o.hideLegs) {
    for (let li = 0; li < 2; li++) {
      const lp = phase + li * Math.PI;
      const hipX = (li === 0 ? -7 : 7);
      if (walking) {
        const u = ((lp / (Math.PI * 2)) % 1 + 1) % 1;
        let fx, fy, shoeRot;
        const halfStride = 24;
        if (u < 0.5) {
          const su = u / 0.5;
          fx = hipX + lerp(halfStride, -halfStride, su) * f;
          fy = 0; shoeRot = 0;
        } else {
          const su = (u - 0.5) / 0.5;
          fx = hipX + lerp(-halfStride, halfStride, ease(su)) * f;
          fy = -Math.sin(su * Math.PI) * 16;
          shoeRot = -Math.sin(su * Math.PI) * 0.22 * f;
        }
        const kneeX = (hipX + fx) * 0.5 + (u >= 0.5 ? 6 * f : 2 * f);
        const kneeY = (hipY + fy) * 0.5 - (u >= 0.5 ? 4 : 0);
        X.save();
        X.strokeStyle = legCol; X.lineWidth = 4.2; X.lineCap = 'round'; X.lineJoin = 'round';
        X.beginPath(); X.moveTo(hipX, hipY); X.lineTo(kneeX, kneeY); X.lineTo(fx, fy - 3); X.stroke();
        X.translate(fx + 5 * f, fy - 3); X.rotate(shoeRot);
        ell(0, 0, 9.5, 4.8); fs(shoeCol, 2);
        X.restore();
      } else {
        const fx = hipX * 1.15;
        line(hipX, hipY, fx, -3, 4.2, legCol);
        ell(fx + 5 * f, -3, 9.5, 4.8); fs(shoeCol, 2);
      }
    }
  }

  // --- TORSO + TWO-BONE IK ARMS ---
  X.save();
  X.translate(0, hipY);
  X.rotate(lean);
  X.scale(1, breatheScale);
  const bw = o.wide ? 62 : 52, bh = 74;
  const by = -bh + 4;
  const shY = by + 16;
  const skin = o.skin || '#f2c59c';
  const col = o.col || '#3b6ea5';
  const L1 = 28, L2 = 26, L = L1 + L2;

  // Pose interpolation (smoothly blends poseFrom -> pose over poseBlend in [0,1])
  const pTo = PB_POSES[o.pose] || PB_POSES.rest;
  const pFrom = PB_POSES[o.poseFrom] || pTo;
  const pb = ease(clamp(o.poseBlend ?? 1));
  const talkG = o.speaking ? Math.sin(t * 13) * 7 * (o.amp || 0.3) : 0;
  const walkSwing = walking ? Math.sin(phase) * 20 * f : 0;

  const ltx = -18 * f + lerp(pFrom.l[0], pTo.l[0], pb) * L * f - walkSwing;
  const lty = shY + lerp(pFrom.l[1], pTo.l[1], pb) * L;
  const rtx = 16 * f + lerp(pFrom.r[0], pTo.r[0], pb) * L * f + (o.pose === 'holdBag' ? 0 : walkSwing);
  const rty = shY + lerp(pFrom.r[1], pTo.r[1], pb) * L + talkG;

  // Back arm (slightly darker sleeve behind torso — Finn rule!)
  if (o.pose !== 'desk') {
    pb_ikArm(-18 * f, shY, ltx, lty, L1, L2, -f, '#2c3442', skin, pTo.hand, 5.8);
  }

  // Torso pill with Paper Billions shading
  rr(-bw / 2, by, bw, bh, 20); fs(col, 2.2);
  pb_shadeRect(-bw / 2, by, bw, bh, 20);
  if (o.col2) { poly([[-11, by + 1], [0, by + 24], [11, by + 1]]); fs(o.col2, 1.8); }
  if (o.tie)  { poly([[-3.5, by + 5], [3.5, by + 5], [5, by + 34], [0, by + 42], [-5, by + 34]]); fs(o.tie, 1.6); }
  if (o.collar === 'v') { poly([[-12, by + 1], [0, by + 18], [12, by + 1]]); fs(skin, 1.6); }

  // --- HEAD ---
  const R = 48;
  X.save();
  X.translate(0, by + 2);
  X.rotate(talkNod + (o.headTilt || 0));
  const hc = o.hairCol || '#4a3222';
  const hcy = -R + 3 + talkBob;

  if (o.hair === 'bob' || o.hair === 'long') {
    const hLen = o.hair === 'long' ? R * 2.25 : R * 1.82;
    rr(-R - 5, -R * 2 + 2, (R + 5) * 2, hLen, 28); fs(hc, 2.2);
    pb_shadeRect(-R - 5, -R * 2 + 2, (R + 5) * 2, hLen, 28);
  } else if (o.hair === 'bun') {
    circ(-24 * f, -R * 1.75, 18); fs(hc, 2.2);
    pb_shadeCircle(-24 * f, -R * 1.75, 18);
  }

  circ(0, hcy, R); fs(skin, 2.2);
  pb_shadeCircle(0, hcy, R);

  if (o.hair === 'bob' || o.hair === 'long') {
    X.beginPath(); X.arc(0, hcy, R + 1.5, Math.PI * 1.02, Math.PI * 1.98);
    X.quadraticCurveTo(10 * f, hcy - R * 0.22, -R - 1, hcy - 6); X.closePath(); fs(hc, 2.2);
  } else if (o.hair === 'bun' || o.hair === 'neat') {
    X.beginPath(); X.arc(0, hcy, R + 1, Math.PI * 1.06, Math.PI * 1.94);
    X.quadraticCurveTo(0, hcy - R * 0.45, -R * 0.96, hcy - 10); X.closePath(); fs(hc, 2.2);
  } else if (o.hair === 'curly') {
    for (let i = 0; i < 6; i++) { circ(-R * 0.72 + i * R * 0.29, hcy - R * 0.76 + (i % 2) * 5, 14); fs(hc, 2); }
  } else {
    X.beginPath(); X.arc(0, hcy, R + 1, Math.PI * 1.08, Math.PI * 1.92);
    X.quadraticCurveTo(12 * f, hcy - R * 0.5, -R * 0.95, hcy - 12); X.closePath(); fs(hc, 2.2);
  }

  const ex = 13 * f, ey = hcy + 1;
  X.save(); X.fillStyle = 'rgba(235,120,105,0.22)';
  ell(ex - 20, ey + 13, 8, 4.5); X.fill();
  ell(ex + 20, ey + 13, 8, 4.5); X.fill();
  X.restore();

  const blink = ((t + sd * 1.7) % 3.3) < 0.13;
  const eyeStyle = o.eyes || 'idle';
  for (const k of [-1, 1]) {
    const px = ex + k * 15;
    if (blink) {
      X.save(); X.strokeStyle = INK; X.lineWidth = 2.5; X.lineCap = 'round';
      X.beginPath(); X.moveTo(px - 6, ey); X.quadraticCurveTo(px, ey + 3, px + 6, ey); X.stroke(); X.restore();
    } else if (eyeStyle === 'wide') {
      circ(px, ey, 7.5); fs('#ffffff', 1.8);
      circ(px + 1.8 * f, ey, 3.2); fs(INK, 0);
    } else {
      ell(px, ey, 3.8, 5.2); fs(INK, 0);
      circ(px - 1.1, ey - 1.8, 1.3); fs('#ffffff', 0);
    }
    const b = o.brows || 'idle';
    X.save(); X.strokeStyle = INK; X.lineWidth = 2.4; X.lineCap = 'round';
    X.beginPath();
    if (b === 'raised') { X.moveTo(px - 6, ey - 13); X.quadraticCurveTo(px, ey - 18, px + 6, ey - 13); }
    else if (b === 'skeptical') {
      if (k === -1) { X.moveTo(px - 6, ey - 11); X.lineTo(px + 6, ey - 9); }
      else { X.moveTo(px - 6, ey - 14); X.quadraticCurveTo(px, ey - 19, px + 6, ey - 14); }
    } else if (b === 'worry') { X.moveTo(px - 6, ey - 10 - k * 3 * f); X.lineTo(px + 6, ey - 14 + k * 3 * f); }
    else { X.moveTo(px - 5.5, ey - 11); X.quadraticCurveTo(px, ey - 13.5, px + 5.5, ey - 11); }
    X.stroke(); X.restore();
  }

  if (o.glasses) {
    for (const k of [-1, 1]) {
      rr(ex + k * 15 - 11, ey - 8, 22, 16, 5);
      X.fillStyle = 'rgba(255,255,255,0.22)'; X.fill();
      X.lineWidth = 2.2; X.strokeStyle = '#2a2e38'; X.stroke();
    }
    line(ex - 4, ey - 1, ex + 4, ey - 1, 2.2, '#2a2e38');
  }

  const my = ey + 21;
  let m = o.mouth || 'smile';
  if (o.speaking) {
    const a = o.amp || 0;
    if (a > 0.42) m = 'o';
    else if (a > 0.14) m = (Math.floor(t * 14) % 2 === 0) ? 'open' : 'half';
    else m = 'flat';
  }
  if (m === 'o') { ell(ex, my + 2, 6.5, 7.5); fs('#5a2024', 2); }
  else if (m === 'open') {
    X.beginPath(); X.arc(ex, my - 1, 8, 0, Math.PI); X.closePath(); fs('#5a2024', 2);
    rr(ex - 5, my - 1, 10, 3, 1); fs('#ffffff', 0);
  } else if (m === 'half') { ell(ex, my + 1, 7, 3.5); fs('#5a2024', 1.8); }
  else if (m === 'flat') { line(ex - 7, my + 1, ex + 7, my + 1, 2.4, INK); }
  else {
    X.beginPath(); X.arc(ex, my - 5, 9, 0.2 * Math.PI, 0.8 * Math.PI);
    X.lineWidth = 2.4; X.strokeStyle = INK; X.lineCap = 'round'; X.stroke();
  }
  X.restore(); // end head

  // --- FRONT TWO-BONE IK ARM + GRIPPED PROPS ---
  if (o.pose === 'holdBag') {
    // Bulging kraft bag of green $20s hanging right from IK hand!
    const bx = rtx + 4 * f, by2 = rty + 10;
    X.save(); X.translate(bx, by2);
    X.rotate(walking ? Math.sin(phase) * 0.08 : 0.03 * f);
    rr(-12, -22, 24, 14, 2); fs('#4ea860', 1.8);
    rr(-6, -24, 12, 16, 1); fs('#e8c448', 1.4);
    poly([[-18, -12], [18, -12], [22, 34], [-22, 34]]); fs('#c99a66', 2.2);
    pb_shadeRect(-20, -12, 40, 46, 4);
    line(-10, -12, -12, 34, 1.5, 'rgba(90,55,25,0.28)');
    line(8, -12, 10, 34, 1.5, 'rgba(90,55,25,0.28)');
    X.restore();
    pb_ikArm(16 * f, shY, rtx, rty, L1, L2, f, col, skin, 'fist', 6.2);
  } else if (o.pose === 'phone') {
    rr(rtx - 6, rty - 16, 14, 24, 3); fs('#2d3340', 1.8);
    rr(rtx - 4, rty - 13, 10, 16, 1); fs('#8ad4ff', 0);
    pb_ikArm(16 * f, shY, rtx, rty, L1, L2, f, col, skin, 'mitt', 6.2);
  } else if (o.pose !== 'desk') {
    pb_ikArm(16 * f, shY, rtx, rty, L1, L2, f, col, skin, pTo.hand, 6.2);
  }

  X.restore(); // end torso
  X.restore(); // end person
}

// ---------- RICH PAPER BILLIONS SETS ----------
function pb_streetBank(t) {
  const sky = X.createLinearGradient(0, 0, 0, 480);
  sky.addColorStop(0, '#9ad0f5'); sky.addColorStop(0.65, '#d6ecfc'); sky.addColorStop(1, '#f4f2e8');
  X.fillStyle = sky; X.fillRect(-120, -80, W + 240, 560);

  circ(1080, 96, 46); fs('#fff5c2', 0);
  const cOff = (t * 6) % 1400;
  for (const [cx, cy, sc] of [[180, 90, 1.0], [640, 68, 0.85], [1020, 125, 0.7]]) {
    const x = ((cx + cOff) % 1480) - 100;
    X.save(); X.fillStyle = 'rgba(255,255,255,0.88)';
    ell(x, cy, 62 * sc, 24 * sc); X.fill();
    ell(x - 28 * sc, cy + 6 * sc, 38 * sc, 18 * sc); X.fill();
    ell(x + 30 * sc, cy + 6 * sc, 42 * sc, 18 * sc); X.fill();
    X.restore();
  }

  rr(-60, 185, 310, 345, 2); fs('#b66a58', 2.2);
  for (let y = 215; y < 500; y += 26) line(-60, y, 250, y, 1.2, 'rgba(90,38,28,0.18)');
  rr(18, 238, 86, 108, 4); fs('#8ec5e8', 2); rr(128, 238, 86, 108, 4); fs('#8ec5e8', 2);
  rr(-64, 174, 318, 16, 2); fs('#8d4e3f', 2);
  for (let i = 0; i < 6; i++) { rr(8 + i * 38, 368, 38, 26, 2); fs(i % 2 ? '#faf6ee' : '#c84238', 1.6); }

  rr(1025, 200, 320, 330, 2); fs('#d2be9e', 2.2);
  rr(1020, 188, 330, 16, 2); fs('#a69274', 2);
  rr(1062, 248, 92, 112, 4); fs('#95c8e6', 2); rr(1178, 248, 92, 112, 4); fs('#95c8e6', 2);

  rr(270, 148, 740, 382, 3); fs('#ebe4d4', 2.4);
  pb_shadeRect(270, 148, 740, 382, 3);
  poly([[246, 152], [640, 56], [1034, 152]]); fs('#dfd6c2', 2.4);
  poly([[298, 142], [640, 74], [982, 142]]); fs('#d2c8b2', 1.8);
  rr(310, 154, 660, 44, 3); fs('#2d5a46', 2.2);
  txt(640, 177, 'NATIONSBANK  ·  MOUNT HOLLY', 24, '#f7f2df', 'center', 'Anton');

  for (const cx of [332, 468, 812, 948]) {
    rr(cx - 22, 202, 44, 304, 2); fs('#f5f0e4', 2.2);
    line(cx - 8, 208, cx - 8, 500, 1.4, 'rgba(130,120,100,0.32)');
    line(cx + 8, 208, cx + 8, 500, 1.4, 'rgba(130,120,100,0.32)');
    rr(cx - 28, 198, 56, 12, 2); fs('#e4dcc8', 2);
    rr(cx - 28, 496, 56, 14, 2); fs('#e4dcc8', 2);
  }
  for (const wx of [380, 858]) {
    rr(wx, 250, 62, 145, 30); fs('#9ad0eb', 2.2);
    line(wx + 31, 252, wx + 31, 394, 2, '#5a6674');
    line(wx + 2, 322, wx + 60, 322, 2, '#5a6674');
  }
  rr(568, 266, 144, 240, 6); fs('#4c3122', 2.4);
  rr(580, 280, 54, 132, 3); fs('#8ec4de', 2);
  rr(646, 280, 54, 132, 3); fs('#8ec4de', 2);
  line(640, 266, 640, 506, 2.4, INK);
  circ(626, 434, 4.5); fs('#e6be58', 1.4);
  circ(654, 434, 4.5); fs('#e6be58', 1.4);
  rr(530, 504, 220, 14, 2); fs('#dfd8c8', 2);
  rr(512, 518, 256, 14, 2); fs('#d4ccbc', 2);

  X.fillStyle = '#d6d1c6'; X.fillRect(-120, 530, W + 240, 122);
  line(-120, 530, W + 120, 530, 2.4, INK);
  for (let x = -40; x < W + 100; x += 130) line(x, 530, x - 34, 646, 1.4, 'rgba(90,85,78,0.28)');
  X.fillStyle = '#b4afa4'; X.fillRect(-120, 644, W + 240, 14);
  line(-120, 644, W + 120, 644, 2.2, INK);
  X.fillStyle = '#5c626e'; X.fillRect(-120, 658, W + 240, 90);
  for (let x = 20; x < W; x += 140) rr(x, 692, 68, 7, 2), fs('#ebd062', 0);

  rr(184, 578, 22, 46, 6); fs('#d64038', 2);
  circ(195, 576, 12); fs('#d64038', 2);
  rr(176, 590, 38, 10, 3); fs('#b8322a', 1.8);
  rr(1024, 558, 44, 66, 5); fs('#3e7054', 2.2);
  rr(1020, 552, 52, 10, 3); fs('#2d543e', 2);
  line(1134, 636, 1134, 150, 7, '#2d323c');
  rr(1122, 610, 24, 28, 4); fs('#2d323c', 2);
  poly([[1116, 150], [1152, 150], [1144, 116], [1124, 116]]); fs('#fff3c4', 2);
  poly([[1114, 116], [1154, 116], [1134, 98]]); fs('#2d323c', 2);

  for (const [px, py, ph] of [[840, 608, 0], [886, 616, 2.1]]) {
    const peck = Math.max(0, Math.sin(t * 4.5 + ph)) * 0.45;
    X.save(); X.translate(px, py); X.rotate(peck);
    ell(0, -8, 11, 7); fs('#8e98a6', 1.8);
    circ(9, -15, 5.5); fs('#7a8494', 1.8);
    poly([[14, -15], [19, -13], [14, -12]]); fs('#e6a640', 1);
    line(-2, -1, -2, 4, 1.8, '#c86852'); line(3, -1, 3, 4, 1.8, '#c86852');
    X.restore();
  }
}

function pb_bankLobbyBack(t) {
  X.fillStyle = '#efe8da'; X.fillRect(-120, -80, W + 240, 540);
  X.fillStyle = '#b99368'; X.fillRect(-120, 355, W + 240, 185);
  line(-120, 355, W + 120, 355, 3, '#7c5c3a');
  for (let x = -60; x < W + 120; x += 120) { rr(x + 14, 374, 92, 130, 3); fs('#aa845a', 1.8, '#7c5c3a'); }

  X.fillStyle = '#dfd5c3'; X.fillRect(-120, 520, W + 240, 260);
  line(-120, 520, W + 120, 520, 2.4, INK);
  for (let r = 0; r < 4; r++) {
    const y0 = 520 + r * 54;
    for (let c = -2; c < 16; c++) {
      if ((r + c) % 2 === 0) { X.fillStyle = 'rgba(130,115,96,0.14)'; X.fillRect(c * 110 - r * 18, y0, 110, 54); }
    }
  }

  for (const wx of [54, 276]) {
    rr(wx, 82, 190, 250, 5); fs('#b6e0fa', 2.4);
    X.save(); rr(wx + 2, 84, 186, 246, 4); X.clip();
    X.fillStyle = '#7ec46b'; X.fillRect(wx, 262, 194, 74);
    for (const tx of [wx + 42, wx + 132]) {
      rr(tx - 5, 224, 10, 44, 2); fs('#7c563a', 1.6);
      circ(tx, 212, 28); fs('#52a854', 1.8);
    }
    X.restore();
    line(wx + 95, 82, wx + 95, 332, 2.4, '#6d543a');
    line(wx, 208, wx + 190, 208, 2.4, '#6d543a');
    rr(wx, 82, 190, 250, 5); fs(null, 3, '#6d543a');
  }

  rr(506, 62, 240, 44, 5); fs('#244f3c', 2.2);
  txt(626, 85, 'NATIONSBANK · MOUNT HOLLY', 17, '#f7f2df', 'center', 'Anton');
  circ(542, 168, 34); fs('#faf6ec', 2.4);
  line(542, 168, 542 + Math.cos(-1.1) * 18, 168 + Math.sin(-1.1) * 18, 3, INK);
  line(542, 168, 542 + Math.cos(0.4 + t * 0.2) * 24, 168 + Math.sin(0.4 + t * 0.2) * 24, 2, '#c83b32');
  circ(542, 168, 3.5); fs(INK, 0);

  rr(122, 466, 46, 56, 5); fs('#b66a48', 2.2);
  line(145, 466, 145, 398, 4, '#5a402c');
  for (const [lx, ly, rot] of [[126, 412, -0.5], [164, 418, 0.5], [134, 386, -0.3], [158, 388, 0.3], [145, 372, 0]]) {
    ell(lx, ly, 18, 11, rot); fs('#458c4c', 1.8);
  }

  rr(758, 178, 490, 232, 4); fs('rgba(205,232,246,0.45)', 2.4, '#6f8292');
  line(758, 178, 1248, 178, 5, '#5f6f7e');
  X.save(); X.fillStyle = 'rgba(255,255,255,0.25)';
  poly([[810, 180], [875, 180], [815, 408], [758, 408]]); X.fill();
  poly([[1020, 180], [1065, 180], [1005, 408], [960, 408]]); X.fill();
  X.restore();
  circ(920, 290, 22); fs('rgba(160,185,200,0.45)', 2, '#6f8292');
}

function pb_bankLobbyCounter(t) {
  rr(738, 396, 540, 24, 4); fs('#f4eee2', 2.4);
  rr(748, 420, 520, 156, 3); fs('#8b623f', 2.4);
  pb_shadeRect(748, 420, 520, 156, 3);
  rr(774, 440, 210, 112, 4); fs('#7c5534', 1.8, '#5a3c22');
  rr(1010, 440, 226, 112, 4); fs('#7c5534', 1.8, '#5a3c22');
  rr(778, 392, 92, 10, 3); fs('#d8b458', 1.8);
  rr(1080, 378, 112, 20, 3); fs('#244f3c', 1.8);
  txt(1136, 388, 'TELLER WINDOW 2', 11, '#f4d97c', 'center', 'Anton');

  for (const sx of [210, 410]) {
    ell(sx, 588, 18, 6); fs('#c8a246', 1.8);
    line(sx, 586, sx, 490, 6, '#d8b458');
    circ(sx, 486, 8); fs('#e8c86a', 1.8);
  }
  X.save(); X.strokeStyle = '#a82c2c'; X.lineWidth = 6; X.lineCap = 'round';
  X.beginPath(); X.moveTo(210, 496); X.quadraticCurveTo(310, 542, 410, 496); X.stroke(); X.restore();

  X.save();
  const beam = X.createLinearGradient(80, 80, 560, 640);
  beam.addColorStop(0, 'rgba(255,244,200,0.22)');
  beam.addColorStop(0.65, 'rgba(255,240,190,0.09)');
  beam.addColorStop(1, 'rgba(255,240,190,0)');
  X.fillStyle = beam;
  poly([[60, 82], [240, 82], [580, 720], [280, 720]]); X.fill();
  poly([[280, 82], [462, 82], [800, 720], [520, 720]]); X.fill();
  for (let i = 0; i < 18; i++) {
    const dx = 140 + ((i * 73 + t * 9) % 520);
    const dy = 130 + ((i * 49 + Math.sin(t * 0.9 + i) * 26) % 460);
    const a = 0.25 + 0.25 * Math.sin(t * 2.2 + i * 1.3);
    X.fillStyle = `rgba(255,248,215,${a.toFixed(2)})`;
    circ(dx, dy, 2.2 + (i % 2)); X.fill();
  }
  X.restore();
}

function pb_warmDesk(t) {
  X.fillStyle = '#c89765'; X.fillRect(-100, -100, W + 200, H + 200);
  for (let y = 0; y < H; y += 88) {
    line(-100, y, W + 100, y, 2, 'rgba(92,56,28,0.16)');
    line(-100, y + 3, W + 100, y + 3, 1.2, 'rgba(255,235,205,0.12)');
  }
  const g = X.createRadialGradient(640, 260, 40, 640, 260, 560);
  g.addColorStop(0, 'rgba(255,248,220,0.22)'); g.addColorStop(1, 'rgba(30,18,8,0.14)');
  X.fillStyle = g; X.fillRect(0, 0, W, H);

  rr(28, 594, 276, 108, 10); fs('#eef0f4', 2.4);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) {
    rr(42 + k * 32, 610 + r * 28, 24, 20, 3); fs('#ffffff', 1.4, '#b8bec8');
  }
  shadowAt(1184, 622, 48, 48, 0.22);
  rr(1222, 600, 24, 20, 6); fs('#f7f4ec', 2.2);
  circ(1180, 610, 46); fs('#f7f4ec', 2.4);
  circ(1180, 610, 35); fs('#4a2d1c', 1.8);
  X.save(); X.strokeStyle = 'rgba(255,255,255,0.34)'; X.lineWidth = 3; X.lineCap = 'round';
  const sw = Math.sin(t * 2.5) * 6;
  X.beginPath(); X.moveTo(1176, 598); X.quadraticCurveTo(1176 + sw, 574, 1182 - sw, 554); X.stroke();
  X.restore();
}

function pb_blackCardSynced(t, wordsArr, tStart, tEnd) {
  X.save();
  X.fillStyle = '#000000'; X.fillRect(0, 0, W, H);
  const visible = [];
  for (const [w, wt] of wordsArr) {
    if (wt >= tStart - 0.08 && wt <= tEnd + 0.05 && t >= wt - 0.04) visible.push(w);
  }
  const shown = visible.join(' ');
  if (shown) {
    X.font = 'italic bold 56px Hand';
    X.fillStyle = '#f8f6f0';
    X.textAlign = 'center'; X.textBaseline = 'middle';
    const mw = X.measureText(shown).width;
    const sc = mw > 1100 ? 1100 / mw : 1;
    X.translate(640, 360);
    if (sc < 1) X.scale(sc, sc);
    X.fillText(shown, 0, 0);
  }
  X.restore();
}

function pb_loomisStack(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  shadowAt(4, 10, 96, 48, 0.24);
  for (let i = 4; i >= 0; i--) {
    rr(-90, -44 + i * 5, 180, 88, 6); fs(i === 0 ? '#55ad66' : '#3d824b', 2);
  }
  rr(-80, -34, 160, 68, 4); fs('#6cc47d', 1.6, '#2f6a3c');
  txt(-56, 0, '20', 22, '#23522d', 'center', 'Anton');
  txt(56, 0, '20', 22, '#23522d', 'center', 'Anton');
  rr(-34, -46, 68, 108, 3); fs('#f2d06b', 2.2);
  rr(-30, -14, 60, 26, 2); fs('#c83b32', 0);
  txt(0, -1, 'LOOMIS', 16, '#ffffff', 'center', 'Anton');
  txt(0, 28, '$9,500', 14, '#3a2b12', 'center', 'Anton');
  X.restore();
}
