// Background life: the FBI listening room at night (plate fbi_wire), 25 Nov rollout.
// One layout, in the world coordinates of the wiretap_on:listen_room wide. Every listening-room angle draws the room through
// a4_listenRoom (back layer) and a4_listenDesk (desk layer), which call the two functions below, so the sleeper, the fan and
// the moth sit at the same world spots under every camera:
//   - listen_room (wide)          shows all three
//   - wiretap_on_cut1 (x 307-1093) shows the moth at the lamp (sleeper and fan are left of frame)
//   - wiretap_on_cut2 (x 398-1002) shows the moth at the left edge, by the lamp (sleeper and fan are left of frame)
// The close-ups on black (wire_cu, dark_turn_cut2, reels_cu, …) build no room, so they frame the life out.
// Quiet room, no sounds: the fan hum and a sleeper have no sound key, and nothing here is a radio.
const LF_LISTEN = {
  sleeper: { x: 150, seat: 527, floor: 566, s: 0.72 },   // night-shift agent asleep in a chair under the window, behind the desk's left end
  fan: { x: 232, y: 625, s: 0.95 },                       // desk fan on the desk's left end, between the sleeper and the lamp
  mothRest: [366, 527],                                   // on top of the lamp shade (deskLamp(330, 625, 0.95)) while the lamp is off
  mothOrbit: [414, 548, 28, 24],                          // flutters in the lamp's light: centre x, y, radius x, y (clear of the reels at x 448+)
};
const LF_LISTEN_SLEEPER = { col: '#4a4640', col2: '#d6d2c8', tie: '#5a3434', hair: 'short', hairCol: '#3a2e26', skin: '#d9a982', legCol: '#2e2c2a', shoe: '#1e1c1a' };

// back layer: drawn by a4_listenRoom, after the walls, before the cast and the desk
function lf_listenLifeBack(t) {
  const P = LF_LISTEN.sleeper, x = P.x, y = P.seat, s = P.s;
  shadowAt(x + 6, P.floor, 74, 0.3);
  // office chair: castor base on the floor, stem, seat, back (his jacket hangs over it)
  X.save(); X.translate(x, y); X.scale(s, s);
  const fy = (P.floor - y) / s;
  line(-30, fy - 4, 32, fy - 4, 5, '#22252c'); circ(-30, fy - 2, 5); fs('#15171c', 1.5); circ(32, fy - 2, 5); fs('#15171c', 1.5);
  line(0, 4, 0, fy - 4, 6, '#22252c');
  rr(-34, -4, 66, 12, 5); fs('#2c3038', 3);
  X.save(); X.rotate(-0.08); rr(-46, -96, 16, 100, 6); fs('#2c3038', 3);
  poly([[-44, -92], [-30, -94], [-26, -40], [-36, -30], [-48, -44]]); fs('#33302c', 2.5);   // jacket over the chair back
  X.restore();
  X.restore();
  // the sleeper (the kit's sitting body, but arms hanging loose): leans back, head lolled back, slow deep breathing,
  // and every ~7 s his head drops forward a little and sinks back. Eyes shut, mouth open.
  const o = LF_LISTEN_SLEEPER, br = Math.sin(t * 1.1) * 2.2, nodU = lf_loop(t, 7.2, 2), nod = nodU < 0.3 ? Math.sin(Math.PI * nodU / 0.3) * 0.22 : 0;
  X.save(); X.translate(x, y); X.scale(s, s); X.rotate(-0.07);
  for (const k of [1, -1]) { line(k * 9, -6, k * 9 + 34, -6, 5, o.legCol); line(k * 9 + 34, -6, k * 9 + 34, 46, 5, o.legCol); ell(k * 9 + 40, 48, 11, 6); fs(o.shoe, 2.5); }
  const bh = 84 + br, by = -bh;
  line(-20, by + 14, -32, by + 76, 5); mitten(-32, by + 76, o.skin);   // far arm hangs behind the seat
  rr(-30, by, 60, bh, 22); fs(o.col);
  X.beginPath(); X.moveTo(-12, by + 2); X.lineTo(0, by + 30); X.lineTo(12, by + 2); X.closePath(); fs(o.col2, 2);
  X.save(); X.translate(0, by + 8); X.rotate(0.25); X.beginPath(); X.moveTo(-4, 0); X.lineTo(4, 0); X.lineTo(6, 32); X.lineTo(0, 40); X.lineTo(-6, 32); X.closePath(); fs(o.tie, 2); X.restore();   // loosened tie
  line(22, by + 14, 30, by + 74, 5); mitten(30, by + 74, o.skin);      // near arm dangles over the seat edge
  X.save(); X.translate(0, by + 4); X.rotate(-0.22 + nod); X.translate(0, -(by + 4)); head(Object.assign({}, o, { eyes: 'shut', mouth: 'o' }), by - 52, 1); X.restore();
  X.restore();
  // a small, faint "z" drifts up from him now and then
  const zu = lf_loop(t, 3.6, 0.4);
  if (zu < 0.8) {
    const k = zu / 0.8;
    X.save(); X.globalAlpha = 0.5 * Math.sin(Math.PI * k);
    bigText(x + 18 + k * 18, y - 108 - k * 34, 'z', 15 + k * 7, '#cfd6e2', 'center', 'Hand');
    X.restore();
  }
}

// desk layer: drawn by a4_listenDesk, after the desk and the lamp. lampAge = seconds since the lamp clicked on (< 0: still off)
function lf_listenLifeFront(t, on, lampAge = 99) {
  // desk fan, head turning slowly side to side, blades spinning
  const F = LF_LISTEN.fan;
  X.save(); X.translate(F.x, F.y); X.scale(F.s, F.s);
  ell(0, -5, 26, 7); fs('#4e5660', 2.5);
  line(0, -8, 0, -48, 6, '#4e5660');
  const pan = Math.sin(t * 0.55) * 0.75, sq = 0.45 + 0.55 * Math.cos(pan);
  rr(-12 + Math.sin(pan) * 14, -66, 24, 20, 6); fs('#5a636e', 2.5);   // motor, behind the cage
  X.save(); X.translate(-Math.sin(pan) * 6, -62); X.scale(sq, 1);
  circ(0, 0, 30); fs('rgba(190,198,206,.18)', 3);
  for (let k = 0; k < 3; k++) {
    X.save(); X.rotate(t * 7 + k * Math.PI * 2 / 3);
    ell(14, 0, 14, 6); fs('rgba(176,184,194,.85)', 1.5);
    X.restore();
  }
  circ(0, 0, 5); fs('#5a636e', 1.5);
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; line(Math.cos(a) * 6, Math.sin(a) * 6, Math.cos(a) * 29, Math.sin(a) * 29, 1.2, 'rgba(30,34,40,.6)'); }
  X.restore();
  X.restore();
  // moth: rests on the shade while the lamp is off, takes off when it clicks on, then flutters round the light
  const [rx, ry] = LF_LISTEN.mothRest, [cx, cy, ox, oy] = LF_LISTEN.mothOrbit;
  const fx = cx + Math.sin(t * 2.3) * ox + Math.sin(t * 7.3) * 5, fy = cy + Math.sin(t * 3.1 + 1) * oy + Math.sin(t * 9.7) * 4;
  const k = on > 0 ? ease(clamp(lampAge / 0.7)) : 0;
  const mx = lerp(rx, fx, k), my = lerp(ry, fy, k) - Math.sin(Math.PI * k) * 14;
  const flap = k > 0 ? 0.25 + 0.75 * Math.abs(Math.sin(t * 34)) : 1;   // at rest: wings spread flat on the shade
  X.save(); X.translate(mx, my); X.rotate(k > 0 ? Math.sin(t * 5) * 0.4 : -0.5);
  for (const d of [-1, 1]) {
    poly([[d * 1, -4], [d * 13 * flap, -8], [d * 12 * flap, 2], [d * 1, 3]]); fs('#e2d6b8', 1.3);   // forewings
    poly([[d * 1, 1], [d * 8 * flap, 3], [d * 6 * flap, 8], [d * 1, 6]]); fs('#cbbd98', 1.2);         // hindwings
  }
  ell(0, 1, 2.2, 6); fs('#6a5a44', 1);
  line(-1, -5, -4, -10, 1, '#4a3e30'); line(1, -5, 4, -10, 1, '#4a3e30');   // feelers
  X.restore();
}
