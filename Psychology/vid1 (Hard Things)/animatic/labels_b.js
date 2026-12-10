// labels_b.js: label batch b (Gate 1 round 1, 8 Dec 2026), rows registered with lblAdd (labels.js). Rows: labels/batch_b.txt.
// Positions are 1920x1080 screen px, read off stills of the bare frames. Where the camera moves under a label (p12 window push,
// p13 reward glide, p13 far reveal) the label follows the thing with the same move, so its arrow stays on it.
lblAdd('b', H => { const R = [], { sh, w, life, vEnd } = H;
  const cut = (id, t) => { const e = vEnd(id, t + 0.25); return { w0: e + 1, w1: e + 2, end: e, noWipe: true }; };   // the cut takes it
  const un = (a, b) => ({ x0: Math.min(a.x0, b.x0), x1: Math.max(a.x1, b.x1), y0: Math.min(a.y0, b.y0), y1: Math.max(a.y1, b.y1) });
  const mv = (p, dx, dy) => p.map(q => [q[0] + dx, q[1] + dy]);

  // 127.6 BIG "INSIDE YOUR HEAD" on "Time to go inside your head" (p10, the dive into his head; the line is said in p10, not p09)
  { const t0 = w('p10', 'inside') + 0.08, t2 = w('p10', 'your head') - 0.1;   // 16th chat: starts once the dive has passed his head (it was written over it at 128.2-128.5)
    const e = vEnd('p10', t0 + 0.25);   // a 2.2 s view: the word and its dim carry ~0.6 s over the cut into the dark room (p11), then rub out (as sample 5)
    R.push({ id: 'big inside head', style: 'BIG', t0, w0: e + 0.6, w1: e + 0.96, draw: (t, L) => lblBigX(t, L, ['INSIDE', 'YOUR HEAD'], AMBER, [t0, t2], { cx: 960 }) }); }

  // 146.2 TAG "the window" on "The room has a window", under the window in the left wall, arrow up to its sill
  { const t0 = w('p12', 'window') - 0.25;
    R.push({ id: 'tag window', style: 'TAG', t0, ...life('p12', t0), draw: (t, L) => {   // 11 Dec: pinned to the window's lower-left corner on the glass (the old screen spot, as seen at the push's end)
      const q = [-RS.hw - 0.12, 1.44, -0.50], off = (rx, uy) => { const s = S3D.toScreen([q[0], q[1] + uy, q[2] - rx]); return [s[0], s[1]]; };
      return lblTagX(t, L, 'the window', CN.chalkW, off(-0.228, -0.175), [off(-0.023, -0.11), off(-0.006, -0.055), off(0, 0)], 54); } }); }

  // 148.8 TAG "phone · couch · fridge": three small tags, each on its word, following the slow push through the glass (scale about
  // (960, 532), measured 149.4 -> 151.2: x1.35); the cut takes all three
  // Camera pass 10 Dec: the camera now PANS to each thing on its word, so every tag is pinned to its thing on the glass (P12_ON in
  // scenes/p12.js) and projected with this frame's camera: off(p, right m, up m) on the window plane (screen right = -z).
  { const off = (p, rx, uy) => { const s = S3D.toScreen([p[0], p[1] + uy, p[2] - rx]); return [s[0], s[1]]; };
    const tag = (id, word, text, k, at, arrow) => { const t0 = w('p12', word) - 0.25, p = P12_ON[k];
      R.push({ id, style: 'TAG', t0, ...cut('p12', t0), draw: (t, L) => lblTagX(t, L, text, CN.chalkW, off(p, ...at), arrow.map(q => off(p, ...q)), 50) }); };
    tag('tag phone', 'phone', 'phone', 'phone', [-0.30, 0.27], [[-0.12, 0.25], [-0.06, 0.15], [-0.015, 0.04]]);
    tag('tag couch', 'couch', 'couch', 'couch', [0.04, -0.21], [[0.03, -0.17], [0.0, -0.13], [-0.03, -0.09]]);
    tag('tag fridge', 'fridge', 'fridge', 'fridge', [0.30, 0.08], [[0.29, 0.16], [0.24, 0.16], [0.19, 0.13]]); }

  // 151.7 SUM "better view → heavier" (red) on "The better the view through that window, the heavier this side gets", upper left,
  // beside the sinking left pan and over the bright window
  { const t0 = w('p12', 'better the view') - 0.25, tEnd = w('p12', 'heavier') + 0.3;
    R.push({ id: 'sum better view', style: 'SUM', t0, ...life('p12', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'better view → heavier', RED, { tEnd, at: [150, 205], align: 'left' }) }); }

  // 157.4 TAG "report · body · exam" (green): one small tag under each far weight as the camera lands on it (m_reward_items glide:
  // the tags ride the same glide (16th chat: rubbed out before each glide starts, else they slid off the left edge), k = the weight index in the middle of the frame, 898 px apart); each rubbed out as the next glide starts
  { const T = p13_T();   // CALM 11 Dec: the camera holds on all three, so each tag is pinned under its weight (projected with this frame's camera)
    const tag = (id, i, text, t0, _b, lf) => R.push({ id, style: 'TAG', t0, ...lf, draw: (t, L) => { const W = lblLineLayout(text, 54, {}).W, P = p13_farP(i),
      h = ROOM.weightH(P13_FAR[i].shape, 1.25), s = S3D.toScreen([P[0], P[1] - h / 2, P[2]]), cx = s[0], by = s[1];
      return lblTagX(t, L, text, GREEN, [cx - W / 2, by + 150], [[cx, by + 92], [cx, by + 18]], 54); } });
    { const t0 = w('p13', 'report') - 0.25, w0 = T.body - 0.45; tag('tag report', 0, 'report', t0, 0, cut('p13', t0)); }
    { const t0 = w('p13', 'body') - 0.08, w0 = T.exam - 0.45; tag('tag body', 1, 'body', t0, 0, cut('p13', t0)); }
    { const t0 = w('p13', 'exam') - 0.14; tag('tag exam', 2, 'exam', t0, 800, cut('p13', t0)); } }

  // 161.0 TAG "long string" on "the end of a long string", above the string, the arrow running along it toward the weights
  { const t0 = w('p13', 'long string') - 0.25;
    R.push({ id: 'tag long string', style: 'TAG', t0, ...life('p13', t0), draw: (t, L) => lblTagX(t, L, 'long string', CN.chalkW, [290, 575], [[600, 578], [800, 533], [1000, 490]], 54) }); }

  // 164.8 TAG "tonight · Friday · 3 months" (amber): distance ticks across the string, nearer to farther, as he says "far off in the dark.
  // Out there"; they ride the slow reveal (165.2 -> 166.6: the weights drift ~130 px left); the cut takes them
  { const t0 = w('p13', 'far off') - 0.03, sy = x => 617 - 0.219 * (x - 549);
    const marks = [['tonight', 380, 0], ['Friday', 680, 0.5], ['3 months', 960, 1.0]];
    R.push({ id: 'tag distance marks', style: 'TAG', t0, ...cut('p13', t0), draw: (t, L) => { const dx = -92 * (t - 165.2), dy = 11 * (t - 165.2);
      let box = null;
      marks.forEach(([s, x, d]) => { const y = sy(x), W = lblLineLayout(s, 50, {}).W, b = { x0: x - W / 2 + dx - 8, x1: x + W / 2 + dx + 8, y0: y - 108 + dy, y1: y + 22 + dy };
        box = box ? un(box, b) : b;
        lblWiped(L, t, b, () => { chalkLine([[x + dx, y - 20 + dy], [x + dx, y + 20 + dy]], 4, AMBER, { t, t0: L.t0 + d, dur: 0.12 });
          lblLine(t, L.id + ' ' + s, s, x + dx, y - 44 + dy, 50, AMBER, L.t0 + d + 0.12, Math.max(0.3, lblWriteDur(s) * 0.8), { align: 'center' }); }); });
      return box; } }); }

  // 171.7 SUM "months away = lighter" (amber) on "A reward months away weighs far less tonight", above the dim far weights
  { const t0 = w('p13', 'A reward months') - 0.1, tEnd = w('p13', 'less tonight') + 0.3;
    R.push({ id: 'sum months lighter', style: 'SUM', t0, ...life('p13', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'months away = lighter', AMBER, { tEnd, at: [1080, 400] }) }); }

  // 174.4 RING "the day it arrives" (green): ring round the report as it swings close, on "the day it arrives"; the word on the left
  { const t0 = w('p13', 'day it') - 0.5;   // ring first, the words after it: started early so they are written before the cut
    R.push({ id: 'ring day arrives', style: 'RING', t0, ...cut('p13', t0), draw: (t, L) => {   // the ring follows the report as it drifts back after "arrives" (16th chat: it was left round empty air)
      const k = [[176.0, 0, 0, 1], [176.08, 135, -40, 0.8], [176.16, 220, -110, 0.64], [176.3, 235, -115, 0.62]], d0 = 0;   // keys are film times measured from stills (the drift-back eases in, so it shows only from ~176.0)
      let m = [0, 0, 1]; const tt = t - d0; if (tt > k[0][0]) { const i = Math.min(k.length - 1, k.findIndex(r => r[0] >= tt)); const a = k[Math.max(0, i - 1)], b = k[i < 0 ? k.length - 1 : i];
        const u = b[0] > a[0] ? clamp((tt - a[0]) / (b[0] - a[0])) : 1; m = [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
      return lblRing(t, L, 'the day it arrives', GREEN, [1230 + m[0], 660 + m[1]], 520 * m[2], 660 * m[2], [250, 560]); } }); }

  // 176.3 TAG "here + now" (red) on "The cost is here and now", under the cost pan, arrow up to its face
  { const t0 = w('p14', 'here and now') - 0.25;
    R.push({ id: 'tag here now', style: 'TAG', t0, ...life('p14', t0), draw: (t, L) => lblTagX(t, L, 'here + now', RED, [200, 900], [[440, 850], [500, 800], [540, 750]], 56) }); }

  // 186.4 TAG "tips →" (red) on "the scale tips toward the cost": the word, then its arrow running down along the beam to the cost end
  //   (the → of the plan is the tag's own arrow: the cost pan is screen-left here, so a drawn → after the word would point away from it)
  { const t0 = w('p14', 'tips') - 0.25;
    R.push({ id: 'tag tips', style: 'TAG', t0, ...life('p14', t0), draw: (t, L) => lblTagX(t, L, 'tips', RED, [1060, 330], [[1040, 290], [840, 225], [640, 195]], 58) }); }

  // 193.5 TAG "the dial" (amber) on "Something in this room helps set how much each side weighs", arrow to the dial on the post
  { const t0 = w('p15', 'helps set') - 0.25;
    R.push({ id: 'tag dial', style: 'TAG', t0, ...life('p15', t0, 2.0), draw: (t, L) => lblTagX(t, L, 'the dial', AMBER, [1330, 860], [[1360, 800], [1290, 720], [1215, 645]], 56) }); }

  // 204.6 TAG "dopamine ↑" (amber) on "a drug that boosts dopamine": no pill is drawn in this view (he stands at the desk), so the tag
  // stands alone in the dark upper right, clear of his face
  { const t0 = w('p15', 'drug') - 0.25;
    R.push({ id: 'tag dopamine up', style: 'TAG', t0, ...life('p15', t0), draw: (t, L) => lblTagX(t, L, 'dopamine ↑', AMBER, [1240, 330], null, 58) }); }

  // 207.1 SUM "value of hard thinking ↑" (green) on "made people value the payoff of hard thinking more", upper third, right of his head
  { const t0 = w('p15', 'value the payoff') - 0.25, tEnd = w('p15', 'thinking more') + 0.35;
    R.push({ id: 'sum value thinking', style: 'SUM', t0, ...life('p15', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'value of hard thinking ↑', GREEN, { tEnd, at: [1240, 215] }) }); }

  // 210.8 TAG "still want it" on "still want the food", above the rat at the foot of the ramp
  { const t0 = w('p15', 'still want') - 0.25;
    R.push({ id: 'tag still want', style: 'TAG', t0, ...life('p15', t0), draw: (t, L) => lblTagX(t, L, 'still want it', CN.chalkW, [260, 560], [[520, 585], [545, 630], [550, 672]], 54) }); }

  // 213.0 TAG "won't work for it" (red) on "They just won't work as hard for it", left of the sitting rat
  { const t0 = w('p15', "won't work") - 0.25;
    R.push({ id: "tag won't work", style: 'TAG', t0, ...life('p15', t0), draw: (t, L) => lblTagX(t, L, "won't work for it", RED, [140, 520], [[560, 530], [640, 600], [690, 760]], 54) }); }

  // 222.5 CROSS "battery": written under the scene's drawn battery on "worked like a battery", carried over the cut into the drain
  // insert (the battery stays in frame) and struck out on "drained it"; the cut to the labs takes it
  { const t0 = w('p16', 'like a battery') - 0.25, ts = w('p16', 'drained it') + 0.02, e = vEnd('p16', ts);
    R.push({ id: 'cross battery', style: 'CROSS', t0, w0: e + 1, w1: e + 2, end: e, noWipe: true, draw: (t, L) => lblCross(t, L, 'battery', [820, 985], ts) }); }

  // 229.1 TAG "dozens of labs" on "Then dozens of labs ran large, careful repeats", upper right, arrow down to the right-hand benches
  { const t0 = w('p16', 'dozens') - 0.25;
    R.push({ id: 'tag dozens labs', style: 'TAG', t0, ...life('p16', t0), draw: (t, L) => lblTagX(t, L, 'dozens of labs', CN.chalkW, [1290, 300], [[1440, 330], [1460, 450], [1440, 570]], 54) }); }

  // 232.2 SUM "effect → almost 0" on "and the effect shrank to almost nothing": the plan's upper third is the tank outline and
  // 'fuel tank ?' here (the camera tilts up to them), so it sits upper left, above the battery and left of the tank (clear through the whole view)
  { const t0 = w('p16', 'the effect') - 0.1, tEnd = w('p16', 'almost nothing') + 0.6;
    R.push({ id: 'sum effect zero', style: 'SUM', t0, ...life('p16', t0, 3, tEnd), draw: (t, L) => lblSum(t, L, 'effect → almost 0', CN.chalkW, { tEnd, at: [130, 215], align: 'left' }) }); }

  // 234.6 CROSS "running dry": written on "Your willpower", struck out on "isn't"; right of the hero at his desk
  { const t0 = w('p16', 'willpower probably') - 0.25, ts = w('p16', "isn't running") + 0.05;
    R.push({ id: 'cross running dry', style: 'CROSS', t0, ...cut('p16', t0), draw: (t, L) => lblCross(t, L, 'running dry', [1220, 650], ts) }); }

  // 239.1 RING "why you give up" (amber): the view opens on "is the scale in front of you" ("why you give up" is said just before
  // the cut); ring round the scale's post and dial, the words lower right
  { const t0 = vEnd('p16', 238.9) + 0.03;
    R.push({ id: 'ring give up', style: 'RING', t0, ...cut('p16', t0), draw: (t, L) => lblRing(t, L, 'why you give up', AMBER, [1185, 500], 420, 330, [1300, 940]) }); }

  // 241.1 SUM "tank: only down / scale: ⇄" (green), side by side along the bottom: the left half on "a tank can only run down",
  // the right half on "A scale can be rebalanced" (next view); carried over the cut, the cut to p18 takes it
  { const t0 = w('p17', 'tank can') - 0.25, tE1 = w('p17', 'run down') + 0.45, t2 = w('p17', 'scale can') - 0.25, tE2 = w('p17', 'rebalanced') + 0.55, e = vEnd('p17', t2 + 0.3);
    R.push({ id: 'sum tank scale', style: 'SUM', t0, w0: e + 1, w1: e + 2, end: e, noWipe: true, draw: (t, L) => {
      const a = lblSum(t, L, 'tank: only down', GREEN, { tEnd: tE1, at: [500, 955] });
      return t < t2 ? a : un(a, lblSum(t, { ...L, t0: t2 }, 'scale: ⇄', GREEN, { tEnd: tE2, at: [1420, 955] })); } }); }

  // 249.6 TAG "marathon · mountain": 'marathon' on the runners on "run marathons" (rubbed out before the crane), 'mountain' on the
  // climber on "climb mountains"
  { const t0 = w('p18', 'nobody would') - 0.1, w0 = w('p18', 'climb') - 0.4;   // early, on "nobody would run marathons": the crane at "climb" moves off the runners
    R.push({ id: 'tag marathon', style: 'TAG', t0, w0, w1: w0 + 0.36, draw: (t, L) => lblTagX(t, L, 'marathon', CN.chalkW, [150, 300], [[330, 320], [370, 360], [395, 395]], 54) }); }
  { const t0 = w('p18', 'mountains') - 0.25;
    R.push({ id: 'tag mountain', style: 'TAG', t0, ...cut('p18', t0), draw: (t, L) => lblTagX(t, L, 'mountain', CN.chalkW, [1110, 250], [[1105, 268], [1060, 300], [1010, 330]], 54) }); }

  // 255.0 SUM "avoid it ✗  value it ✓" (amber, ✗ red / ✓ green), one half in each half of the split frame, each on its words
  { const t0 = w('p18', 'avoid effort') - 0.25, tE1 = w('p18', 'avoid effort') + 0.75, t2 = w('p18', 'value it') - 0.25, tE2 = w('p18', 'value it') + 0.6;
    R.push({ id: 'sum avoid value', style: 'SUM', t0, ...cut('p18', t0), draw: (t, L) => {
      const a = lblSum(t, L, 'avoid it ✗', AMBER, { tEnd: tE1, at: [300, 955], symCol: true });
      return t < t2 ? a : un(a, lblSum(t, { ...L, t0: t2 }, 'value it ✓', AMBER, { tEnd: tE2, at: [1130, 955], symCol: true })); } }); }

  // 257.9 TAG "because it was hard" (green) on "precisely because it was hard to get", upper right of the hand closing on the medal (the arm runs across the lower right)
  { const t0 = w('p18', 'precisely') - 0.25;
    R.push({ id: 'tag because hard', style: 'TAG', t0, ...life('p18', t0), draw: (t, L) => lblTagX(t, L, 'because it was hard', GREEN, [1180, 330], [[1250, 350], [1200, 390], [1135, 420]], 54) }); }

  // 261.9 TAG "flat-pack" on "as ordinary as flat-pack furniture", arrow to the open flat-pack carton on the floor
  { const t0 = w('p19', 'flat-pack') - 0.25;
    R.push({ id: 'tag flat-pack', style: 'TAG', t0, ...life('p19', t0), draw: (t, L) => lblTagX(t, L, 'flat-pack', CN.chalkW, [130, 640], [[260, 668], [300, 720], [330, 770]], 54) }); }

  // 265.8 TAG "built it myself" (green) on "a storage box they built themselves", upper left, arrow to the box he finishes
  { const t0 = w('p19', 'built themselves') - 0.25;
    R.push({ id: 'tag built myself', style: 'TAG', t0, ...life('p19', t0), draw: (t, L) => lblTagX(t, L, 'built it myself', GREEN, [560, 380], [[760, 400], [800, 460], [830, 525]], 54) }); }

  // 271.0 RING "finished ✓" (green) on "only when the work gets finished": ring round the half-built box on the bench, word upper right
  { const t0 = w('p19', 'gets finished') - 0.25;
    R.push({ id: 'ring finished', style: 'RING', t0, ...life('p19', t0), draw: (t, L) => lblRing(t, L, 'finished ✓', GREEN, [1000, 650], 1000, 560, [1260, 300]) }); }

  // 273.2 TAG "taken apart" (red) on "When people take apart what they've made", upper right, arrow down to the pieces
  { const t0 = w('p19', 'take apart') - 0.25;
    R.push({ id: 'tag taken apart', style: 'TAG', t0, ...life('p19', t0), draw: (t, L) => lblTagX(t, L, 'taken apart', RED, [1330, 250], [[1400, 285], [1330, 380], [1255, 480]], 54) }); }

  // 275.1 TAG "value fades" (red) on "the extra value fades": the view is the board (the green ✓ above the built box crumbling),
  // no box in frame, so the arrow goes to the crumbling ✓
  { const t0 = w('p19', 'value fades') - 0.25;
    R.push({ id: 'tag value fades', style: 'TAG', t0, ...life('p19', t0), draw: (t, L) => lblTagX(t, L, 'value fades', RED, [1360, 760], [[1420, 700], [1360, 620], [1300, 555]], 56) }); }

  // 278.0 BIG "LEAVE A TRACE" (green) on "The effort has to leave a trace": upper half, the handprint on the lid stays clear below
  { const t0 = w('p19', 'leave a trace') - 0.25, t2 = w('p19', 'a trace') - 0.1;
    R.push({ id: 'big leave trace', style: 'BIG', t0, ...life('p19', t0, 3, t2 + 0.6), draw: (t, L) => lblBigX(t, L, ['LEAVE', 'A TRACE'], GREEN, [t0, t2], { cx: 960, y: 300 }) }); }
  return R; });
