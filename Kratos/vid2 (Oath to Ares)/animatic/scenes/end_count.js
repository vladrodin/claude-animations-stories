// end_count (142.75-161.17, field_smoke, then gaia_hill for the last image): "When the smoke cleared, Kratos had still never lost a
// battle. Technically. Ares won this one for him, and the price was his life. And his wife's question still had no honest answer.
// Soon, his oath would cost him far more than his own life."   {serious}: quiet, no jokes near the chains; the asterisk is the one wink.
// Staging:
//   end_wide      the a2_king knock-down mud WIDE again (same framing), but the giant is gone: from a3_king's end spot Kratos turns his
//                 back on the headless king on the shield pile and walks back to where he knelt (760, 1000); the smoke thins on
//                 "cleared"; the burning seam in the sky is still there, smaller. On "battle" he grips the Blades (proud).
//   count_again   MEDIUM on him; BATTLES LOST 0 pops in top-right on "Technically", a small asterisk pops beside the 0.
//     beat ares_gone ("Ares won this one"): tilt up and out to a WIDE of the sky: the seam closes shut; one ember drifts down to him.
//     beat kr_chains ("the price was his life"): CLOSE-UP: he raises his forearms and looks down at the chains, still glowing, smoking.
//   wife_mem      MEDIUM, him at the left: a memory cloud (like the opening's framed memories) rises beside his head: his wife at the
//                 lit door, their daughter on her arm. On "question" his hands open and the Blades drop to hang on their chains.
//   kr_alone_end  wider: alone in the drifting smoke, the red glow on the chains fading; he turns his head east on "his oath".
//   end_count.gaia_close   push to the hills: her stone eye (framed with gaiaCam, as the opening) looks down at him, then slowly closes;
//                 grey dawn, the storm gone; the camera pulls out; NEXT · THE GHOST OF SPARTA.

// ---------- 1. constants and times ----------
const ENDC = { x0: 978, y0: 1040, kx: 760, ky: 1000, s: 0.6, pile: [1540, 880], helm: [1190.4, 1012, -0.3] };
let endc_t = null;
function endc_T() {
  if (endc_t) return endc_t;
  const sh = TL.shots.find(s => s.id === 'end_count'), vw = n => sh.views.find(v => v.v === n), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const cv = vw('count_again'), b = n => cv.beats.find(x => x.v === n).t;
  const T = { t0: sh.t0, t1: sh.t1, vCount: cv.t, vWife: vw('wife_mem').t, vAlone: vw('kr_alone_end').t, vGaia: vw('gaia_close').t,
    smoke: w('smoke'), cleared: w('cleared'), kratos: w('Kratos'), never: w('never lost'), battle: w('battle'), tech: w('Technically'),
    ares: b('ares_gone'), forHim: w('for him'), price: b('kr_chains'), wife: w("wife's"), question: w('question'), honest: w('honest'),
    oath: w('oath'), more: w('more than'), own: w('own life'), life2: w('life', 2) };
  T.turn = T.smoke + 0.06;                  // he turns his back on the body
  T.w0 = T.turn + 0.2; T.w1 = T.kratos + 0.02;   // ... walks back to where he knelt
  T.face = T.w1 + 0.12;                     // ... turns to face east again
  T.grip = T.battle - 0.05;                 // grips the Blades on "battle"
  T.star = T.tech + 0.42;                   // the asterisk pops at the end of "Technically"
  T.cntOut = T.price - 0.32;
  T.shut = T.ares + 0.1; T.shut1 = T.forHim + 0.12;   // the seam closes
  T.arms = T.price + 0.04;                  // he raises his forearms
  T.drop = T.question + 0.02;               // his hands open, the Blades drop
  T.memIn = T.wife; T.memOut = T.vAlone - 0.2;
  T.look = T.oath - 0.05;                   // he turns his head east
  T.close0 = T.own - 0.1; T.close1 = T.close0 + 1.7;  // her eye closes
  T.next = T.close1 + 0.05;                 // NEXT · THE GHOST OF SPARTA
  return (endc_t = T);
}

// ---------- 2. world state as functions of t ----------
function endc_kpos(t) {
  const T = endc_T(), u = clamp((t - T.w0) / (T.w1 - T.w0)), e = u < 0.15 ? u * u / 0.3 : u > 0.85 ? 1 - (1 - u) * (1 - u) / 0.3 : (u - 0.075) / 0.85;
  return [lerp(ENDC.x0, ENDC.kx, e), lerp(ENDC.y0, ENDC.ky, e), t > T.w0 && t < T.w1];
}
const endc_seam = t => { const T = endc_T(); return t < T.shut ? 0.5 - 0.04 * ease((t - T.t0) / (T.shut - T.t0)) : 0.46 * (1 - ease((t - T.shut) / (T.shut1 - T.shut))); };
const endc_smoke = t => { const T = endc_T(); return lerp(1, 0.35, ease((t - T.smoke) / (T.cleared + 0.5 - T.smoke))); };
const endc_clear = t => { const T = endc_T(); return ease((t - T.smoke) / (T.cleared + 0.6 - T.smoke)); };
// the chains' heat: they glow red and smoke until the last stretch, then the glow fades out (kr_alone_end)
const endc_heat = t => { const T = endc_T(); return (0.62 + 0.08 * Math.sin(t * 5.3)) * (1 - ease((t - T.vAlone - 0.2) / (T.vGaia - T.vAlone - 0.3))); };

// Kratos's grim face, drawn by the scene (the rig's slit eyes + goatee read as a grin "^ D" in close-ups): the rig draws blank eye
// whites (eyes 'blank', brow 'none'); here: pupils that follow his gaze, a heavy upper lid, a heavy brow pulled together, a tight
// flat mouth with down-turned corners above the goatee, and his own blink
const endc_val = (t, keys, bl = 0.35) => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [k0, val] = keys[i]; if (t >= k0) { const u = ease((t - k0) / bl); v = v.map((a, j) => lerp(a, val[j], u)); } } return v; };
function endc_gaze(t) {
  const T = endc_T();
  return endc_val(t, [[0, [0.4, 0.3]], [T.face, [0.6, -0.1]], [T.never, [0.5, -0.45]], [T.vCount, [0.5, 0]], [T.ares, [0.3, -1]], [T.arms, [0.15, 1]], [T.honest, [-0.7, 0.55]], [T.look, [1, 0]]]);
}
function endc_face(t, gz) {
  return (J, S) => atHead(J, S, r => {
    const ink = ST.faceInk || ST.ink, dl = ST.lw * (ST.faceW || 1), fx = (S.look || 0) * r * 0.26, [gx, gy] = gz, lid = 0.4 - 0.22 * Math.max(0, -gy), bl = blinking(t, 11);
    for (const k of [-1, 1]) { const x = fx + k * r * 0.33, y = r * 0.02, ew = r * 0.13, eh = r * 0.09;
      X.save(); X.beginPath(); X.ellipse(x, y, ew, eh, 0, 0, Math.PI * 2); X.clip();
      if (!bl) { X.beginPath(); X.arc(x + gx * r * 0.06, y + gy * r * 0.04, r * 0.048, 0, Math.PI * 2); X.fillStyle = ink; X.fill(); }
      X.fillStyle = ST.c.skin; X.fillRect(x - ew - 2, y - eh - 2, 2 * ew + 4, bl ? 2 * eh + 4 : 2 + eh * 2 * lid); X.restore();
      const ly = bl ? y : y - eh + eh * 2 * lid; stroke([[x - ew * 1.05, ly + (bl ? 0 : k * -r * 0.01)], [x + ew * 1.05, ly]], { lw: dl * 0.9, col: ink, detail: true });
      stroke([[x + k * r * 0.23, y - r * 0.25], [x - k * r * 0.1, y - r * 0.12]], { lw: dl * (ST.browW || 1.2) * 1.45, col: ink, detail: true }); }
    stroke([[fx - r * 0.035, -r * 0.2], [fx - r * 0.02, -r * 0.1]], { lw: dl * 0.6, col: ink, detail: true });   // a furrow between the brows
    const my = r * 0.47; stroke([[fx - r * 0.14, my + r * 0.035], [fx - r * 0.08, my], [fx + r * 0.08, my], [fx + r * 0.14, my + r * 0.035]], { lw: dl * 1.1, col: ink, detail: true });
  });
}
// the red glow and the smoke on his chained forearms (local px of the figure)
function endc_hot(t) {
  return (J) => { const g = endc_heat(t);
    for (const k of [0, 1]) { const e = J.el[k], h = J.ha[k], mx = lerp(e[0], h[0], 0.55), my = lerp(e[1], h[1], 0.55);
      if (g > 0.01) glowAt(mx, my, 62, g * 0.7, '255,80,30');
      const sm = clamp(g * 1.6);
      for (let i = 0; i < 6; i++) { const ph = (t * 0.55 + i / 6 + k * 0.37) % 1, x = mx + Math.sin(t * 1.4 + i * 1.7 + k) * 12 * ph + ph * 16, y = my - 8 - ph * 80, r = 3 + ph * 8;
        X.save(); X.globalAlpha = 0.3 * Math.sin(Math.PI * ph) * sm; circ(x, y, r); X.fillStyle = '#c4bdb2'; X.fill(); X.restore(); } } };
}
function endc_kratos(t) {
  const T = endc_T(), [x, y, walking] = endc_kpos(t), flip = t >= T.turn && t < T.face, sw = Math.sin(twos(t) * Math.PI * 2.5);
  let L, R, look = 1, headTilt = 0.04, eyes = 'half', blades = 'hold', bladeAng = 0, lift = 0, tilt = 0;
  const fA = [0.14, 0.42];                                               // forearms raised in front of his belly (the chains CU)
  if (t < T.face) {
    L = poseAt(t, -1, [[0, 'hold'], [T.turn, 'rest']], 0.3); R = poseAt(t, 1, [[0, 'hold'], [T.turn, 'rest']], 0.3);
    if (walking) { L = [L[0] + 0.1 * sw, L[1], 'fist']; R = [R[0] - 0.1 * sw, R[1], 'fist']; lift = Math.abs(sw) * 8; tilt = 0.02 * sw; }
    look = flip ? 0.6 : 1; headTilt = flip ? 0.08 : 0.06; eyes = t < T.turn ? 'half' : 'open'; bladeAng = 0.55 * ease((t - T.turn) / 0.3) * (1 - ease((t - T.w1) / 0.3));
  } else if (t < T.vCount) {
    L = poseAt(t, -1, [[0, 'rest'], [T.grip, 'hold']], 0.3); R = poseAt(t, 1, [[0, 'rest'], [T.grip, 'hold']], 0.3);
    look = 0.8; headTilt = t > T.never ? -0.1 * ease((t - T.never) / 0.4) : 0; eyes = 'open'; bladeAng = 0.3;
  } else if (t < T.price) {                                            // Medium, then the sky: chin up, then he looks up at the seam
    L = 'hold'; R = 'hold'; bladeAng = 0.3; eyes = 'open';
    look = t < T.ares ? 0.6 : 0.35; headTilt = t < T.tech ? -0.08 : t < T.ares ? -0.12 : -0.12 - 0.14 * ease((t - T.ares) / 0.4);
  } else if (t < T.vWife) {                                            // CU: he raises his forearms and looks down at the chains
    const h = pose('hold', 1), u = ease((t - T.arms) / 0.4);
    L = [lerp(-h[0], fA[0], u), lerp(h[1], fA[1], u), 'fist']; R = [lerp(h[0], -fA[0], u), lerp(h[1], fA[1], u), 'fist'];
    look = lerp(0.35, 0.05, u); headTilt = lerp(-0.26, 0.12, ease((t - T.arms) / 0.5)); eyes = 'open'; bladeAng = lerp(0.3, 2.55, u);
  } else {                                                             // the memory; the Blades drop; then he turns his head east
    const u = ease((t - T.drop) / 0.32), dn = [0.08, 0.9];
    L = [lerp(fA[0], -dn[0], u), lerp(fA[1], dn[1], u), u > 0.4 ? 'open' : 'fist']; R = [lerp(-fA[0], dn[0], u), lerp(fA[1], dn[1], u), u > 0.4 ? 'open' : 'fist'];
    blades = t < T.drop + 0.16 ? 'hold' : 'hang'; bladeAng = 2.55;
    look = t < T.honest ? 0.05 : t < T.vAlone ? lerp(0.05, -0.35, ease((t - T.honest) / 0.35)) : lerp(-0.35, 1, ease((t - T.look) / 0.4));
    headTilt = t < T.vAlone ? 0.1 : lerp(0.1, -0.04, ease((t - T.look) / 0.4)); eyes = 'open';
  }
  const sq = t >= T.drop + 0.16 && t < T.drop + 0.6 ? kick(t - T.drop - 0.16) : 1;
  const hot = endc_hot(t), face = endc_face(t, endc_gaze(t));
  const kr = KRATOS({ t, x, y, s: ENDC.s, flip, L, R, chains: true, blades: null, bloody: 1, brow: 'none', mouth: 'flat', eyes: 'blank', look, headTilt,
    lift, tilt, sq, seed: 11, front: (J, S) => { face(J, S); hot(J); } });
  endc_blades(t, kr, x, blades, bladeAng);
  return kr;
}
// the Blades of Chaos (a3_blades's look, a3b_blade): held in his fists, or hanging from the chains at his hands, pointing down
function endc_chain(a, b) {
  X.beginPath(); X.moveTo(a[0], a[1]); X.quadraticCurveTo((a[0] + b[0]) / 2 + 3, (a[1] + b[1]) / 2, b[0], b[1]); ink(4.2, 1, '#3a3430');
  X.save(); X.setLineDash([4.5, 4]); X.beginPath(); X.moveTo(a[0], a[1]); X.quadraticCurveTo((a[0] + b[0]) / 2 + 3, (a[1] + b[1]) / 2, b[0], b[1]); ink(2.2, 1, '#a8a29a'); X.restore();
}
function endc_blades(t, kr, x, mode, bladeAng) {
  const T = endc_T(), s = ENDC.s, glow = 0.25 * clamp(endc_heat(t) / 0.6);
  for (const k of [0, 1]) { const h = kr.hands[k], sg = h[0] >= x ? 1 : -1;
    if (mode === 'hold') { a3b_blade(h[0], h[1] - 4 * s, sg * (0.25 + bladeAng), s, glow, t); continue; }
    const d = t - T.drop - 0.16, ang = Math.PI + sg * 0.08 + 0.32 * sg * Math.exp(-3.5 * d) * Math.sin(8 * d) + 0.03 * Math.sin(t * 1.6 + k),
      pm = [h[0] + Math.sin(ang - Math.PI) * 30 * s, h[1] + 8 + 30 * s * (1 - 0.3 * Math.exp(-6 * d) * Math.cos(14 * d))];
    endc_chain([h[0], h[1] + 4], pm);
    a3b_blade(pm[0] - Math.sin(ang) * 22 * s, pm[1] + Math.cos(ang) * 22 * s, ang, s, glow, t); }
}

// ---------- 3. the plain: a3_king's end state (headless king seated on the pile, hammer, helmet), the seam, the smoke ----------
function endc_veil(t, a) {   // drifting smoke banks in front (layer 1.12)
  if (a <= 0.01) return;
  layer(1.12, () => { for (let i = 0; i < 5; i++) { const x = ((rnd(i * 2.3) * 2400 + t * (22 + i * 7)) % 2800) - 500, y = 760 + rnd(i * 4.1) * 260;
    X.save(); X.globalAlpha = a * (0.7 + 0.3 * rnd(i)); X.drawImage(cachedC('fsmk_bank', 520, 160, (c, w, h) => { const g = c.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(206,198,186,.9)'); g.addColorStop(0.55, 'rgba(206,198,186,.45)'); g.addColorStop(1, 'rgba(206,198,186,0)'); c.save(); c.scale(1, h / w); c.fillStyle = g; c.fillRect(0, 0, w, w); c.restore(); }), x - 380, y - 110, 760, 220); X.restore(); } });
}
function endc_ember(t) {     // one burning ember drifts down from the closing seam toward him
  const T = endc_T(), d = t - (T.ares + 0.2), D = T.price - 0.1 - (T.ares + 0.2); if (d < 0 || d > D) return;
  const u = d / D, [sx, sy] = w2s(960, 262, 0.14), [ex, ey] = [700, 1140];
  const x = lerp(sx, ex, u) + Math.sin(d * 3.1) * 46, y = lerp(sy, ey, u * (0.6 + 0.4 * u)), f = 1 - easeIn((u - 0.8) / 0.2);
  X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); glowAt(x, y, 34 * f, 0.8 * f, '255,140,50'); circ(x, y, 5.5 * f); X.fillStyle = '#ffd27a'; X.fill(); X.restore();
}
function endc_seamPinch(t) { // the last bright pinch as the seam shuts
  const T = endc_T(), d = t - T.shut1 + 0.12; if (d < 0 || d > 0.5) return; const [x, y] = w2s(960, 262, 0.14);
  X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); glowAt(x, y, 90 * (1 - d / 0.5), 0.9 * (1 - d / 0.5), '255,170,80'); X.restore();
}
function endc_plain(t, o = {}) {
  PLACES.field_smoke(t, { pile: ENDC.pile, seam: endc_seam(t), smoke: o.smoke ?? endc_smoke(t) });
  endc_seamPinch(t);
  layer(1, () => { flatShadow(ENDC.helm[0], ENDC.helm[1] + 6, 120, 0.3); a3k_helm(...ENDC.helm); a3k_hammer(t); a3k_kingDraw(t); });
  let kr; layer(1, () => { kr = endc_kratos(t); });
  endc_veil(t, o.veil ?? 0);
  // dawn light coming through as the smoke clears (warm from the upper left)
  const c = o.light ?? endc_clear(t);
  if (c > 0) { X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); const g = X.createLinearGradient(0, 0, 1400, 900); g.addColorStop(0, `rgba(255,226,180,${0.16 * c})`); g.addColorStop(1, 'rgba(255,226,180,0)'); X.fillStyle = g; X.fillRect(0, 0, 1920, 1080); X.restore(); }
  return kr;
}

// ---------- 4. the memory cloud (the opening's framed-memory look): his wife at the lit door, their daughter on her arm ----------
function endc_memScene(t) {
  const g = X.createLinearGradient(0, -66, 0, 44); g.addColorStop(0, '#35617f'); g.addColorStop(0.6, '#d9896a'); g.addColorStop(1, '#f4c08a'); X.fillStyle = g; X.fillRect(-100, -70, 200, 116);
  P([[-100, 20], [-40, 0], [40, 10], [100, -6], [100, 46], [-100, 46]]); fl('#45557a', 0);           // dark hills to the east
  rr(-100, 44, 200, 30, 0); X.fillStyle = '#b08d62'; X.fill();
  rr(-96, -50, 120, 96, 2); fl('#e0d3b8', 2.5); P([[-104, -48], [-36, -72], [32, -48]]); fl('#b8573a', 2.5);   // the house, its roof
  const fk = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3);
  glowAt(-36, 6, 70, 0.55 * fk); rr(-56, -22, 40, 66, 2); X.fillStyle = '#f0b45a'; X.fill(); ink(2.5, 1, '#6a4a2a');   // the lit door
  glowAt(-36, -26, 16, 0.8 * fk); circ(-36, -26, 3.4); X.fillStyle = '#fff0b0'; X.fill();
  X.save(); X.translate(64, 44); line(0, 0, 0, -40, 4, '#5a4030'); for (let i = 0; i < 4; i++) { ell(-18 + i * 12 + Math.sin(t * 1.5 + i) * 2, -44 - (i % 2) * 10, 14, 10); fl('#5a6a44', 2); } X.restore();   // the olive tree
  WIFE({ t, x: -22, y: 44, s: 0.27, seed: 21, daughter: true, L: 'hold', R: 'rest', look: 0.45, brow: 'up', eyes: 'open', mouth: 'flat', girlLook: 0.6, girlTilt: 0.05 * Math.sin(t * 1.2), noShadow: true });
}
function endc_mem(t, head) {
  const T = endc_T(), d = t - T.memIn; if (d <= 0) return;
  const out = t > T.memOut ? 1 - easeIn((t - T.memOut) / 0.25) : 1; if (out <= 0) return;
  const bx = 1250, by = 400, k = 2.05;
  X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0);
  // the trail of small puffs from his head up to the cloud
  for (let i = 0; i < 3; i++) { const s = Math.min(pop(d - i * 0.08), 1.2) * out; if (s <= 0) continue; const u = (i + 1) / 4;
    circ(lerp(head[0] + 70, bx - 250, u), lerp(head[1] - 40, by + 120, u), (10 + i * 7) * s); fl('#f6e8d8', 3); }
  const s = Math.min(pop(d - 0.22), 1.2) * out;
  if (s > 0) { X.translate(bx, by + Math.sin(t * 1.3) * 4); X.scale(k * s, k * s); X.rotate(Math.sin(t * 0.7) * 0.02);
    for (const [px, py, r] of [[-106, 60, 36], [-62, 80, 40], [0, 88, 44], [62, 80, 40], [108, 58, 34], [-124, -18, 30], [126, -8, 32], [-40, -86, 30], [44, -84, 28]]) { circ(px, py, r); fl('#f6e8d8', 3.5); }
    rr(-112, -80, 224, 160, 18); fl('#e9dcc2', 5); rr(-98, -66, 196, 132, 10); X.save(); X.clip(); endc_memScene(t); X.restore(); rr(-98, -66, 196, 132, 10); ink(4, 1, '#6a5640'); }
  X.restore();
}

// ---------- 5. the views ----------
// Wide: the same framing as the king knocking him down (a2_king's mud wide), the giant gone; Kratos walks back to where he knelt
VIEW('end_wide', (t, V) => {
  const [hx, hy] = handheld(t, 1.2, 21);
  camPath(t, [[V.t, 1.08, 990 / 1920, 630 / 1080], [V.t1, 1.11, 982 / 1920, 636 / 1080]], hx, hy);
  endc_plain(t, { veil: 0.3 * (1 - endc_clear(t)) });
});
// Medium; beat ares_gone: tilt up and out to the sky (the seam closes, an ember drifts down); beat kr_chains: CU on his chained arms
VIEW('count_again', (t, V) => {
  const T = endc_T(), ag = V.beat('ares_gone'), kc = V.beat('kr_chains');
  if (t < kc) { const [hx, hy] = handheld(t, 1.3, 23);
    camPath(t, [[V.t, 2.42, 800 / 1920, 842 / 1080], [ag, 2.52, 796 / 1920, 838 / 1080], [ag + 0.42, 1.4, 720 / 1920, 322 / 1080], [kc, 1.44, 724 / 1920, 312 / 1080]], hx, hy); }
  else { const [hx, hy] = handheld(t, 1.0, 25); camPath(t, [[kc, 3.5, 800 / 1920, 832 / 1080], [V.t1, 3.68, 800 / 1920, 828 / 1080]], hx, hy); }
  endc_plain(t, { veil: t >= kc ? 0 : 0.08 });
  endc_ember(t);
  counterCue(t, T.tech + 0.02, T.cntOut, 'BATTLES LOST', 0);
  endc_star(t);
});
// the small asterisk at the 0's upper right (counterCue's own star sits on the word LOST), scaled with the counter's pop and exit
function endc_star(t) {
  const T = endc_T(), t0 = T.tech + 0.02, d = t - T.star; if (d <= 0) return;
  const cs = Math.min(pop(t - t0), 1.2) * (t > T.cntOut ? 1 - easeIn((t - T.cntOut) / 0.25) : 1), ss = Math.min(pop(d), 1.25); if (cs <= 0) return;
  X.save(); X.font = '30px Anton'; const w = Math.max(X.measureText('BATTLES LOST').width + 60, 280); X.restore();
  const cx = 1920 - SAFE_X - 24 - w / 2, cy = SAFE_Y + 92;
  screen(); X.save(); X.translate(cx, cy); X.scale(cs, cs); X.translate(34, 4); X.scale(ss, ss); X.rotate(0.15 * Math.sin(d * 6) * Math.exp(-3 * d));
  X.font = '52px Anton'; X.textAlign = 'center'; X.fillStyle = STONE().accText; X.fillText('*', 0, 22); X.restore();
}
// Medium, him at the left: the memory cloud beside his head; the Blades drop on "question"
VIEW('wife_mem', (t, V) => {
  const [hx, hy] = handheld(t, 1.0, 27);
  camPath(t, [[V.t, 2.55, 985 / 1920, 852 / 1080], [V.t1, 2.66, 978 / 1920, 848 / 1080]], hx, hy);
  const kr = endc_plain(t, { veil: 0.06 });
  endc_mem(t, w2s(...kr.head));
  screen();
});
// Wider: alone in the drifting smoke, the chains' glow fading; he turns his head east on "his oath"
VIEW('kr_alone_end', (t, V) => { endc_alone(t, V); });
function endc_alone(t, V) {
  const [hx, hy] = handheld(t, 2.2, 29);
  camPath(t, [[V.t, 1.66, 720 / 1920, 800 / 1080], [V.t1, 1.52, 730 / 1920, 790 / 1080]], hx, hy);
  endc_plain(t, { veil: 0.34 + 0.1 * Math.sin(t * 0.8) });
}
// the hills: her stone eye looks down at him, then slowly closes (framed as the opening's close-up); grey dawn, the storm gone
VIEW('end_count.gaia_close', (t, V) => {
  const T = endc_T(), d = t - V.t;
  if (d < PUSH) {                                          // the push from the plain to the hills (inside one shot: the engine only pushes between shots)
    const u = ease(d / PUSH), av = { ...V, t: T.vAlone, t1: T.vGaia };
    OFFX = -W * u; X.save(); endc_alone(t, av); X.restore(); OFFX = W * (1 - u);
  }
  const u = ease((t - V.t) / (V.t1 - V.t)), z = 3.55 * Math.pow(3.0 / 3.55, u);
  cam(...gaiaCam(z, ...GAIA.eye, GAIA.p, 960, lerp(395, 405, u)));
  const c = ease((t - T.close0) / (T.close1 - T.close0));
  PLACES.gaia_hill(t, { eye: lerp(0.92, 0, c), look: lerp(0.5, 0.25, c), lookY: lerp(0.62, 0.3, c), brow: 0.45 + 0.35 * ease((t - T.close0) / 0.8),
    crumble: T.close0, city: 1, ages: 1, birdsUp: T.close1 + 0.15 });
  X.save(); X.setTransform(1, 0, 0, 1, OFFX, 0); X.fillStyle = 'rgba(118,122,136,.2)'; X.fillRect(0, 0, 1920, 1080); X.restore();   // grey dawn
  OFFX = 0;
  titleCue(t, T.next, 999, 'THE GHOST OF SPARTA', 'NEXT', 860);   // = nextCue, whose tEnd 99 s is shorter than the film
});

// ---------- 6. sound: what is seen, on its frame ----------
SHOT('end_count', {
  plan(S) {
    const T = endc_T();
    sfx(T.turn, 'keys-moving', 0.16);                                   // he turns, the chains shift
    for (let k = 0, tt = T.w0 + 0.05; tt < T.w1; k++, tt += 0.4) { sfx(tt, k % 2 ? 'heavy-grass-step' : 'grass-step', 0.24); if (k % 2) sfx(tt + 0.03, 'metal-tap-pin', 0.08); }
    sfx(T.w1, 'heavy-grass-step', 0.3);                                 // he plants his feet where he knelt
    sfx(T.grip, 'keys-moving', 0.18);                                   // grips the Blades
    sfx(T.tech + 0.02, 'pop-explainer', 0.4);                           // BATTLES LOST 0 pops in
    sfx(T.star, 'pop-bubble', 0.22);                                    // ... the small asterisk
    sfx(T.ares, 'whoosh-air', 0.28);                                    // tilt up to the sky
    sfx(T.shut + 0.05, 'sweep-small', 0.22);                            // the seam closes
    sfx(T.shut1 - 0.1, 'impact-whoosh-deep', 0.25);                     // ... and shuts
    sfx(T.ares + 0.25, 'fire-flame-burning', 0.08);                     // the ember
    sfx(T.cntOut, 'sweep-small', 0.14);                                 // the counter leaves
    sfx(T.arms, 'keys-moving', 0.24); sfx(T.arms + 0.05, 'fire-crackle', 0.1);   // he raises his chained arms; they still hiss
    sfx(T.memIn, 'pop-long', 0.3);                                      // the memory cloud
    sfx(T.drop + 0.16, 'keys-moving', 0.3); sfx(T.drop + 0.22, 'metal-tap-pin', 0.22);   // the Blades drop and swing on their chains
    sfx(T.memOut, 'sweep-small', 0.14);                                 // the memory leaves
    sfx(T.vGaia - 0.02, 'whoosh-transition', 0.4);                      // push to the hills
    sfx(T.close0, 'heavy-sliding-door', 0.24); sfx(T.close0 + 0.12, 'debris-fall', 0.16);   // the stone lid grinds shut
    sfx(T.close1 + 0.17, 'short-wind-swoosh', 0.2);                     // birds lift off her cheek
    sfx(T.next + 0.28, 'stamp-thud', 0.55); typeTicks('THE GHOST OF SPARTA', T.next + 0.2, 22, 0.3);   // NEXT card
  },
  amb: [{ name: 'wind-blowing', gain: 0.12, t1: endc_T().vGaia }, { name: 'fire-crackle', gain: 0.05, t1: endc_T().vGaia },
    { name: 'sea-waves-birds', gain: 0.13, t0: endc_T().vGaia }, { name: 'wind-blowing', gain: 0.07, t0: endc_T().vGaia }],
});
