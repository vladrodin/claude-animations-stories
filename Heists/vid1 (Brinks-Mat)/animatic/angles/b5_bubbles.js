// PICTURE BUBBLES, test on batch 1 (15 Nov, user: "add some dialogue bubbles... visual cues of some key aspects").
// 15 Nov, user: "add some text in the bubbles". Short generic lines, mostly the masked (never identified) robbers;
// the unnamed guards only say everyday things or react; Black (named) gets no bubble.
function addBub(key, fn) { const a = A[key]; if (!a) { console.error('b5: no angle ' + key); return; } const d0 = a.draw; a.draw = c => { d0(c); fn(c); }; }
const near = (c, t) => Math.abs(c.start - t) < 0.3;

// cold open: the lid lifts and gold light floods up
addBub('lid_lift:box_top', c => { if (near(c, 13.78)) bubbleAt(c, 0.5, 830, 120, ['Gold?!', 'gold'], { tail: [670, 185], kind: 'shout' }); });
// a quiet Saturday: the guard rattles the door - all locked
addBub('quiet_sat:estate_wide', c => bubbleAt(c, 0.6, 600, 230, ['All locked.', 'lock'], { tail: [330, 330], kind: 'think', s: 0.9 }));
// the morning shift on CCTV: tea first
addBub('guards_arrive:guard_room', c => bubbleAt(c, 0.8, 1060, 340, ['Tea, anyone?', 'mug'], { tail: [1150, 455] }));
// the door crashes open: the leader shouts as he comes in (follows him)
addBub('burst_in:guard_door', c => {
  if (c.t >= c.w('masks')) return; const bang = c.start + 0.15, u = c.t - (bang + 0.15), k = clamp(u / 1.6);
  const x = lerp(150, 1080, k), y = lerp(488, 700, k), s = lerp(0.62, 1.3, k), hy = y - 205 * s;
  bubbleAt(c, 0.9, x + 150, hy - 110, ['ON THE FLOOR!'], { tail: [x + 30, hy - 40], kind: 'shout', s: 0.9 });
});
// hands up
addBub('burst_in:guard_room', c => { bubbleAt(c, 0.45, 560, 300, ['!?'], { tail: [630, 400] }); bubbleAt(c, 0.6, 1000, 290, ['Huh?!'], { tail: [925, 400], kind: 'shout', s: 0.8 }); });
// "two senior guards": the robber wants the combination
addBub('petrol:guard_high', c => bubbleAt(c, 0.7, 950, 225, ['The combination.', 'dial'], { tail: [815, 330] }));
// the guard forgets his half of the code: the robber's patience runs out
addBub('forgot:vault_low', c => { if (near(c, 173.73)) bubbleAt(c, 0.8, 460, 150, ['Hurry up!', 'clock'], { tail: [320, 245] }); });
// the cash bag: unimpressed
addBub('vault_open:vault_shelves', c => bubbleAt(c, 0.6, 700, 320, ["That's it?", 'pound'], { tail: [590, 410] }));
// the loading chain: heavy
addBub('loading:bay_wide', c => { if (near(c, 202.27)) bubbleAt(c, 0.8, 690, 300, ['Heavy...', 'gold'], { tail: [605, 395] }); });
// Christmas: a cheery wave from the cab window as the van leaves
addBub('xmas:bay_wide', c => { if (near(c, 214.1)) bubbleAt(c, 0.4, 560, 215, ['Merry Christmas!', 'tree'], { tail: [385, 335] }); });
// every frame starts with an empty UI-rect list (tags, counters, stamps and bubbles register into it; kit UI section)
// BATCH 2 (16 Nov). Detectives are not masked robbers or guards, so they only get picture bubbles (no words).
// the getaway: the masked driver's eyes in the mirror, the van heavy with gold
addBub('van_road:van_cab', c => bubbleAt(c, 0.6, 930, 150, ['Nice and easy...', 'gold'], { tail: [760, 120], kind: 'think', s: 0.85 }));
{ const d0 = draw; draw = function (t) { uiReset(); return d0(t); }; }
