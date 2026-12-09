// Background life for the outside of Steve Chambers's double-wide at dusk (25 Nov rollout).
// Called from the end of lf_trailer(), so it sits at the same world spots in EVERY angle that draws the trailer:
// chambers_intro, kelly_intro, two_blind_spots:trailer_ext, trust_bet, normal_rule_split and the trailer side of trailer_to_mansion.
//  - the neighbour's single-wide in the next yard (smaller = further back) with a porch light and its own moths
//  - the neighbour's dog on a chain: lies, gets up, sniffs about, tail wagging, lies down again (never barks: no bark sound)
//  - the main trailer's moths round the bug zapper, one spot for every angle (same a3_moths() the trailer_to_mansion angles use)
// No sound markers: nothing here makes a sound we have.

const LF_TRAILER_LIFE = {
  zapper: { x: 714, y: 290 },                        // main porch bug zapper (drawn by lf_trailer); a3_moths() circles this spot
  nb: { x: 1000, y: 458, w: 250, h: 88 },            // neighbour's single-wide: left edge, base on the yard line, size
  nbDoor: { x: 1046, w: 28, h: 60 },                 // its door (base on nb.y)
  nbLight: { x: 1088, y: 404 },                      // its porch light, right of the door
  stake: { x: 1166, y: 497 },                        // dog's chain stake in the neighbour's yard
  dog: { x: 1110, y: 500, s: 0.95, face: -1, period: 16, phase: 3.0 },   // dog lies here facing the main trailer
};

// Neighbour's porch-light moths: same look as a3_moths (cream dots, no outline), smaller because further back
function lf_trailerNbMoths(t) {
  const L = LF_TRAILER_LIFE.nbLight;
  for (let i = 0; i < 3; i++) {
    const a = t * (3.4 + i) + i * 2.1;
    circ(L.x + Math.cos(a) * (8 + i * 3.5), L.y + Math.sin(a * 1.3) * (6 + i * 2.5), 1.7); fs('#efe6c8', 0);
  }
}

function lf_trailerNeighbour(t) {
  const N = LF_TRAILER_LIFE.nb, D = LF_TRAILER_LIFE.nbDoor, L = LF_TRAILER_LIFE.nbLight;
  const top = N.y - N.h;
  // body + roof strip (muted, darker than the hero trailer so it sits back)
  rr(N.x, top, N.w, N.h, 5); fs('#8e8c82', 2.5);
  rr(N.x - 6, top - 10, N.w + 12, 12, 4); fs('#4f5664', 2.5);
  // two windows: one dim warm (someone's home), one dark
  rr(N.x + 120, top + 22, 46, 32, 3); fs('#c9a964', 2);
  line(N.x + 143, top + 22, N.x + 143, top + 54, 1.5);
  glow(N.x + 143, top + 38, 44, 'rgba(255,205,120,A)', 0.12);
  rr(N.x + 186, top + 22, 46, 32, 3); fs('#2c3442', 2);
  line(N.x + 209, top + 22, N.x + 209, top + 54, 1.5);
  // door + two concrete steps
  rr(D.x, N.y - D.h, D.w, D.h, 3); fs('#5c4a3a', 2);
  circ(D.x + D.w - 6, N.y - D.h / 2, 1.6); fs('#d8c890', 0);
  rr(D.x - 8, N.y - 6, D.w + 16, 8, 2); fs('#7a7a76', 2);
  // porch light: little bracket lamp with a warm pool of light
  line(L.x - 6, L.y, L.x, L.y, 2);
  circ(L.x + 3, L.y, 4.5); fs('#ffe7a0', 2);
  glow(L.x + 3, L.y, 54, 'rgba(255,214,130,A)', 0.32 + 0.03 * Math.sin(t * 7));
  glow(L.x - 10, N.y, 46, 'rgba(255,214,130,A)', 0.10);   // light falling on the steps
  lf_trailerNbMoths(t);
}

// Chained dog. Global-time loop so it is in the same pose on both sides of every cut.
function lf_trailerDog(t) {
  const S = LF_TRAILER_LIFE.stake, D = LF_TRAILER_LIFE.dog;
  const p = lf_loop(t, D.period, D.phase);
  // 0 = lying, 1 = standing
  const up = p < 0.34 ? 0 : p < 0.40 ? ease((p - 0.34) / 0.06) : p < 0.84 ? 1 : p < 0.90 ? 1 - ease((p - 0.84) / 0.06) : 0;
  const tStand = (p - 0.40) * D.period;                   // seconds since standing up
  const standing = p >= 0.40 && p < 0.84;
  // while up: shuffle a few steps along the chain and back, nose to the gravel
  const roam = standing ? Math.sin(tStand * 0.55) * 14 : 0;
  const stepping = standing && Math.abs(Math.cos(tStand * 0.55)) > 0.35;
  const sniff = standing ? Math.max(0, Math.sin(tStand * 1.7)) : 0;   // head dips to the ground
  const nose = sniff > 0.6 ? Math.sin(t * 28) * 0.8 : 0;               // little sniff twitch
  const wag = up > 0.5 ? Math.sin(t * 16) * 0.55 : Math.sin(t * 2.2) * 0.25 * (Math.sin(t * 0.7) > 0.4 ? 1 : 0);
  const x = D.x + roam, y = D.y, s = D.s, f = D.face;

  // chain from stake to the collar (drawn first, sags on the gravel)
  const hx = lerp(17, 18, up) + sniff * 3, hy = lerp(-14, -22, up) + sniff * 15 * up;   // head in local space
  const cx = x + f * (hx - 2) * s, neckY = y + (hy + 4.8) * s;                           // collar in world space
  X.save(); X.strokeStyle = '#a9aeb7'; X.lineWidth = 1.8; X.lineCap = 'round';
  X.beginPath(); X.moveTo(S.x, S.y - 4); X.quadraticCurveTo((S.x + cx) / 2, y + 2, cx, neckY); X.stroke(); X.restore();
  rr(S.x - 2, S.y - 9, 4, 10, 1); fs('#5a5048', 1.5);

  X.save(); X.fillStyle = 'rgba(0,0,0,.28)'; ell(x, y + 1, 19 * s, 3.2 * s); X.fill(); X.restore();   // ground shadow
  X.save(); X.translate(x, y); X.scale(f * s, s);
  // dog faces +x in local space (scaled by face)
  const body = '#a4865e', dark = '#6e5238', INKW = 2;
  const bodyY = lerp(-6, -15, up), bodyRy = lerp(6, 7, up);
  // tail (from the rump, behind the body)
  X.save(); X.translate(-14, bodyY - 2); X.rotate(lerp(2.6, -2.2 + 0.2, up) + wag);
  line(0, 0, 11, 0, 3.4, INK); line(0, 0, 11, 0, 1.8, body); X.restore();
  // legs
  if (up > 0.05) {
    const footY = lerp(bodyY + 4, 0, up), ph = stepping ? t * 9 : 0;   // feet reach the gravel (y = 0) once up
    for (const [lx, o] of [[-10, 0], [-6, Math.PI], [8, Math.PI], [12, 0]]) {
      const sw = stepping ? Math.sin(ph + o) * 2.2 : 0;
      line(lx, bodyY + 4, lx + sw, footY, 3.6, INK); line(lx, bodyY + 4, lx + sw, footY, 1.8, body);
    }
  } else {
    // front paws stretched forward on the gravel
    ell(16, -2, 6, 2.6); fs(body, INKW);
  }
  // body
  ell(0, bodyY, 16, bodyRy); fs(body, INKW);
  ell(-3, bodyY - 2, 7, 3.2); fs(dark, 0);                  // darker saddle patch
  // head: up when lying/alert, down to the gravel when sniffing
  line(11, bodyY - 2, hx - 3, hy + 2, 6, INK); line(11, bodyY - 2, hx - 3, hy + 2, 3.6, body);   // neck
  circ(hx, hy, 5.6); fs(body, INKW);
  ell(hx + 5 + nose, hy + 1.6, 3.6, 2.6); fs(body, 1.6);   // snout
  circ(hx + 8 + nose, hy + 1, 1.1); fs(INK, 0);            // nose
  poly([[hx - 3, hy - 3], [hx - 6, hy + 4], [hx - 1, hy + 2]]); fs(dark, 1.4);   // floppy ear
  circ(hx + 1.6, hy - 1.4, 0.9); fs(INK, 0);               // eye
  line(hx - 4, hy + 4.5, hx + 1, hy + 5, 1.6, '#b03a2e');  // red collar
  X.restore();
}

function lf_trailerLife(t, o = {}) {
  lf_trailerNeighbour(t);
  lf_trailerDog(t);
  // main porch moths round the bug zapper in every trailer angle. trailer_to_mansion draws them itself with
  // a3_moths() after the screen door (same function, same spot), so the set leaves them to it there.
  const c = window.CUR;
  if (typeof a3_moths === 'function' && !(c && c.shot === 'trailer_to_mansion')) a3_moths(t);
}
