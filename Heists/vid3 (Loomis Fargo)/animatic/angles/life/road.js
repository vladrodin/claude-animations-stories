// Background life for the North Carolina pine road (lf_road), 25 Nov rollout.
// One layout for every angle (world coords of the set; lf_road draws the far background unzoomed, like its pines):
//  - the far road beyond the pines: a distant car's headlights flicker through the trunks, left to right, every 11.7 s (timed so a pass is seen in van_found:van_rear, quiet_exit:street_empty,
//    morning_alarm:road_wide and closing_van:closing_van_cut2)
//    (the eye-catcher in the quiet moments: the night of the heist, the closing dawn).
//  - only while the police are at the van (van_found, van_clues, van_math, morning_alarm:road_wide): two patrol cars
//    parked on the far shoulder right of the van, facing right (they drove up the road past the van and pulled over,
//    the way morning_alarm:cruiser_road shows the first cruiser coming), light bars turning, headlights on with moths
//    in the beams. Car 1 (the officers' car, front) is there from the first frame; car 2 drives in from the left behind
//    the van and pulls in behind car 1 once, during the opening wide (t 0..2.4 s), then stays parked for every later cut.
//  - no police anywhere else: quiet_exit is the night before anyone knew, closing_van is the empty dawn afterwards,
//    morning_alarm:cruiser_road shows the first cruiser arriving on its own, bank_pipeline:truck_line is a normal day.
const ROAD_LIFE = {
  far: { y: 404, period: 11.7, phase: 6.0, pass: 0.38, x0: -120, x1: 1400 },   // distant car on the far road (behind the near pines)
  car1: { x: 1150, y: 458, s: 0.42, ph: 0 },                                  // officers' patrol car (in front), parked
  car2: { x: 1005, y: 458, s: 0.42, ph: 0.9, from: -260, t0: 0.0, t1: 2.4 },  // second patrol car: arrives once, then parked
  officerA: 300,   // officer A stands about this far right of the van's centre (world px), officer B about 255 left
  officerB: -255,
};
const ROAD_POLICE_SHOTS = ['van_found', 'van_clues', 'van_math'];
function lf_roadPolice() {
  const c = window.CUR; if (!c) return false;
  return ROAD_POLICE_SHOTS.includes(c.shot) || (c.shot === 'morning_alarm' && c.angle === 'road_wide');
}

// Far road: drawn by lf_road between the distant ridge and the near pines, so the lights show only through the gaps.
function lf_roadFarPos(t) {
  const F = ROAD_LIFE.far, u = lf_loop(t, F.period, F.phase);
  if (u >= F.pass) return null;
  const k = u / F.pass;
  return { k, x: lerp(F.x0, F.x1, k), y: F.y + Math.sin(k * 9) * 1.5 };
}
function lf_roadFar(t, dawn) {
  const p = lf_roadFarPos(t); if (!p) return;
  const { k, x, y } = p;
  if (k < 0.26) lf_sfx('car_pass');   // the first ~1.2 s of the pass: a car is heard on the far road
  glow(x + 30, y, 110, 'rgba(255,226,160,A)', 0.6);   // headlight glare, seen through the gaps in the near pines
  glow(x + 14, y, 30, 'rgba(255,244,210,A)', 1);
  circ(x + 15, y - 1, 4); fs('#fff4d6', 0);                        // headlight
  circ(x - 33, y - 1, 3); fs('#ff5a48', 0); glow(x - 33, y - 1, 18, 'rgba(255,70,50,A)', 0.7);   // tail light
}
// Drawn just after the near pines: a soft wash of the same headlights sliding over the treetops, so the pass reads.
function lf_roadFarWash(t, dawn) {
  const p = lf_roadFarPos(t); if (!p) return;
  const fade = Math.min(1, p.k / 0.08, (1 - p.k) / 0.08);
  glow(p.x + 40, p.y - 6, 150, 'rgba(255,226,170,A)', 0.16 * fade);
}

// A patrol car seen side-on, nose to the RIGHT. Same build as morning_alarm's cruiser (a2_cruiser), a little muted
// (it sits back in the mist).
function lf_roadCruiser(x, y, s, t, o = {}) {
  const ph = Math.sin(t * 10 + (o.ph || 0) * Math.PI) > 0;
  // headlight beam + moths in it (beam first, so the car body sits over its root)
  const hx = x + 168 * s, hy = y - 63 * s;
  lf_flashlight(hx, hy, 0.03, 250, 0.16);
  if (!o.moving) a2_moth(hx + 46, hy - 6, t + (o.ph || 0) * 3, 22, 3);
  X.save(); X.translate(x, y); X.scale(s, s);
  shadowAt(0, 4, 340, 0.4);
  rr(-160, -80, 320, 54, 14); fs('#dfe2e6', 3.5);
  X.save(); rr(-160, -80, 320, 54, 14); X.clip(); X.fillStyle = '#1b1d24'; X.fillRect(-170, -90, 70, 80); X.fillRect(100, -90, 70, 80); X.restore();
  rr(-160, -80, 320, 54, 14); fs(null, 3.5);
  poly([[-92, -80], [-60, -124], [62, -124], [102, -80]]); fs('#dfe2e6', 3);
  poly([[-80, -84], [-54, -118], [-2, -118], [-2, -84]]); fs('#6f8aa3', 2.5); poly([[6, -84], [6, -118], [56, -118], [88, -84]]); fs('#6f8aa3', 2.5);
  rr(-36, -136, 72, 12, 4); fs('#2a2d36', 2.5);
  rr(-34, -134, 32, 8, 3); fs(ph ? '#ff3b30' : '#5a1a18', 1.5); rr(2, -134, 32, 8, 3); fs(!ph ? '#3b7bff' : '#1a2a5a', 1.5);
  rr(150, -70, 12, 14, 3); fs('#fff6d0', 2);                                   // headlight (front)
  rr(-162, -70, 10, 14, 3); fs(o.brake ? '#ff4a3a' : '#a8322a', 2);            // tail light
  rr(160, -62, 14, 32, 3); fs('#2a2d36', 2);
  wheel(-100, -24, 26, o.spin || 0); wheel(100, -24, 26, o.spin || 0);
  X.restore();
  // light bar glow, turning red / blue
  glow(x + 18 * s, y - 130 * s, 120, 'rgba(255,50,40,A)', ph ? 0.5 : 0.05);
  glow(x - 18 * s, y - 130 * s, 120, 'rgba(50,120,255,A)', ph ? 0.05 : 0.5);
  if (o.brake) glow(x - 166 * s, y - 63 * s, 40, 'rgba(255,50,40,A)', 0.7);
  bigText(x - 4 * s, y - 54 * s, 'POLICE', 20 * s, '#1b2a52', 'center', 'Anton');
}

// Near life: called by lf_road after the road is drawn and before its mist band (so the cars sit back in the mist).
function lf_roadLife(t, dawn) {
  if (!lf_roadPolice()) return;
  const A = ROAD_LIFE.car1, B = ROAD_LIFE.car2;
  // car 2 pulls in behind car 1 (once, in the opening wide), brakes, and stays
  const k = clamp((t - B.t0) / (B.t1 - B.t0)), moving = k > 0 && k < 1;
  const bx = lerp(B.from, B.x, 1 - Math.pow(1 - k, 3));
  if (moving && k < 0.3 && !(window.CUR && window.CUR.shot === 'morning_alarm')) lf_sfx('car_pass');   // its engine as it rolls in (the only car sound we have)
  // morning_alarm retells the first discovery: car 1 has just arrived (cruiser_road), car 2 has not come yet (it arrives in van_found)
  const c = window.CUR, car2On = !(c && c.shot === 'morning_alarm');
  if (car2On) lf_roadCruiser(bx, B.y, B.s, t, { ph: B.ph, moving, brake: k > 0.7 && t < B.t1 + 0.6, spin: moving ? t * 9 : 0 });
  lf_roadCruiser(A.x, A.y, A.s, t, { ph: A.ph });
}
// Where the officers stand, relative to the van's centre (used by the van_found / van_clues / van_math angles).
function lf_roadOfficerX(vanX, who) { return vanX + (who === 'A' ? ROAD_LIFE.officerA : ROAD_LIFE.officerB); }

// The same layout seen from straight above (van_clues:empty_road, van at 640,520, rear doors to the bottom): the two patrol
// cars parked on the right shoulder up-road of the van (car 1 in front, further up; car 2 behind it), light bars turning, and the two
// officers at the van's rear corners (B left, A right), as in every side angle.
const ROAD_AERIAL = { car1: [792, 292, 0.68], car2: [826, 440, 0.86], offB: [452, 664, 1.05], offA: [828, 652, 1.05] };
function lf_roadAerialCar(x, y, s, t, ph) {
  const on = Math.sin(t * 10 + ph * Math.PI) > 0;
  X.save(); X.translate(x, y); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.35)'; rr(-42, -86, 92, 184, 18); X.fill();
  rr(-48, -94, 96, 188, 18); fs('#dfe2e6', 3);
  rr(-40, -62, 80, 30, 8); fs('#6f8aa3', 2.5);     // windshield (nose up-road, towards the top)
  rr(-40, 42, 80, 22, 6); fs('#6f8aa3', 2.5);      // rear window
  rr(-46, -14, 92, 12, 4); fs('#2a2d36', 2);       // light bar
  rr(-44, -12, 42, 8, 3); fs(on ? '#ff3b30' : '#5a1a18', 0); rr(2, -12, 42, 8, 3); fs(!on ? '#3b7bff' : '#1a2a5a', 0);
  X.restore();
  glow(x - 20 * s, y - 8 * s, 120 * s, 'rgba(255,50,40,A)', on ? 0.5 : 0.05);
  glow(x + 20 * s, y - 8 * s, 120 * s, 'rgba(50,120,255,A)', on ? 0.05 : 0.5);
}
function lf_roadAerialOfficer(x, y, s) {   // seen from above: shoulders, cap crown and brim
  X.save(); X.translate(x, y); X.scale(s, s);
  X.fillStyle = 'rgba(0,0,0,.3)'; ell(6, 8, 30, 18); X.fill();
  ell(0, 0, 30, 17); fs('#1f2f52', 2.5);
  circ(0, 2, 15); fs('#1b2744', 2.5); rr(-13, 12, 26, 7, 3); fs('#141c30', 1.5); circ(0, 2, 3); fs('#c9a84a', 0);
  X.restore();
}
function lf_roadAerialPolice(t) {
  const A = ROAD_AERIAL;
  lf_roadAerialCar(...A.car2, t, ROAD_LIFE.car2.ph);
  lf_roadAerialCar(...A.car1, t, ROAD_LIFE.car1.ph);
  lf_roadAerialOfficer(...A.offB); lf_roadAerialOfficer(...A.offA);
}
