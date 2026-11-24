// EXPLAINING CUES (16 Nov, user: "when you are explaining you can add more visual cues"). Small flat pictures that pop on
// the narration word they illustrate. Each registers a UI rect (kind 'tag') so bubbles and check_ui.py keep clear of it.
// Loaded before b5_bubbles.js so the bubbles see these rects.
function addCue(key, fn) { const a = A[key]; if (!a) { console.error('b6: no angle ' + key); return; } const d0 = a.draw; a.draw = c => { d0(c); fn(c); }; }
const popK = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);   // ease-out with a small overshoot
function cueAt(x, y, u, label, w, h, drawFn, rot = 0) {
  const k = popK(u); if (k <= 0) return; X.save(); X.setTransform(C.width / 1280, 0, 0, C.height / 720, 0, 0); X.translate(x, y);   // screen space: camera moves don't push cues off frame
   X.rotate(rot); X.scale(k, k); X.globalAlpha *= clamp(u * 3);
  X.fillStyle = 'rgba(10,12,20,.28)'; X.beginPath(); X.ellipse(6, h / 2 + 4, w * 0.42, 8, 0, 0, Math.PI * 2); X.fill();   // contact shadow
  drawFn(); uiBox(-w / 2, -h / 2, w / 2, h / 2, 'tag', label); X.restore();
}

// "the world price of gold, twice a day": the two daily fixes, 10:30 in the morning and 3 in the afternoon
addCue('fixing:fix_wide', c => {
  if (c.t < 69.94) return; const u = c.since('twice') / 0.35;
  cueAt(980, 225, u, 'clock 10:30', 120, 140, () => { clock(0, 0, 48, 10, 30); bigText(0, 70, 'AM', 22, '#f4efe2'); });
  cueAt(1120, 225, u - 0.6, 'clock 3:00', 120, 140, () => { clock(0, 0, 48, 3, 0); bigText(0, 70, 'PM', 22, '#f4efe2'); });
});
// "membership was by invitation only": a sealed invitation card
addCue('fixing:fix_door', c => {
  const u = c.since('invitation') / 0.35;
  cueAt(1060, 330, u, 'invitation', 210, 140, () => {
    rr(-100, -66, 200, 132, 4); fs('#f4efe2', 3);
    X.strokeStyle = 'rgba(20,22,31,.35)'; X.lineWidth = 2; X.beginPath(); X.moveTo(-100, -66); X.lineTo(0, 8); X.lineTo(100, -66); X.stroke();
    circ(0, 8, 20); fs('#a8261c', 2.5); circ(0, 8, 9); fs(null, 2);
    bigText(0, 52, 'INVITATION', 18, '#7a221c');
  }, -0.08);
});
// "So, a weekend at Heathrow": Saturday and Sunday off
addCue('quiet_sat:estate_wide', c => {
  const u = c.since('weekend') / 0.35;
  cueAt(1060, 170, u, 'weekend', 230, 150, () => {
    for (const [i, d, n] of [[-1, 'SAT', '26'], [1, 'SUN', '27']]) { X.save(); X.translate(i * 56, 0); X.rotate(i * 0.05); calendar(0, 0, 0.95, d, n); X.restore(); }
  });
});
// "between about half past six and a quarter past eight": a time bar that fills from 6:30 to 8:15
addCue('xmas:estate_wide', c => {
  const u = c.since('half') / 0.35; if (u <= 0) return; const f = clamp((c.t - c.w('half')) / Math.max(0.5, c.w('eight') - c.w('half')));
  cueAt(640, 590, u, 'time bar', 600, 90, () => {
    rr(-225, -14, 450, 28, 14); fs('#f4efe2', 3); if (f > 0) { rr(-225, -14, 450 * f, 28, 14); fs('#e0a526', 3); }
    clock(-270, 0, 28, 6, 30); clock(270, 0, 28, 8, 15);
  });
});

// FEAR (16 Nov, user: "during the narration of the guards being afraid, I do not feel that they were scared").
// From the door crashing open to the vault opening, every capped guard (and the unnamed close-up guard) wears the kit's fear face:
// big whites, tiny shaking pupils, steep brows, open grimace, sweat, a body tremble. Black (no cap) keeps his own act.
window.FEAR_FOR = o => { const t = window.CUR_T; return t >= 133.36 && t < 184.03 && (o.hair === 'cap' || o.hair === 'side'); };
{ const d0 = draw; draw = function (t) { window.CUR_T = t; return d0(t); }; }
