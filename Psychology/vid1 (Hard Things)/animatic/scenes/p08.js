// p08 (paragraph 8): "And effort doesn't just cost you something. It feels bad. Across many studies, the pattern is the same: the harder
// people have to think, the worse they tend to feel. That feeling isn't a sign that something's wrong with you. In that theory, it's the
// price tag, turned into a feeling."   {payoff: price_tag}
// 3D sketch (8 Dec 2026), structure from the 3D pilot scenes/p14.js: word times from the engine, one world function per place (p08_home,
// p08_lab) shared by its views, chalk arriving on its words.
// Views: k_temple (home: seated at the desk, hand to the temple on "cost", eyes shut on "feels bad"; the tag hangs still in front)
// -> k_drawers (lab: square glide right along the drawer wall; red down arrows chalk on drawer by drawer, zoom pulse on "same")
// -> k_row (lab: glide along row 1; puzzle stacks grow thicker left to right on "harder ... think", bodies sag in a ripple on "worse ... feel")
// -> k_hands (home: seated, calm, looking down at his open hands in his lap, side-on; slow pull-out shows the tidy, unbroken desk)
// -> k_tag_feeling (insert: focus on the tag 'price tag'; on "turned" the tag turns away; rack to him; on "feeling" his arms drop: the slump)

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p08_t = null;
function p08_T() {
  if (p08_t) return p08_t;
  const sh = TL.shots.find(s => s.id === 'p08'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, cost: w('cost you'), feels: w('feels bad'), across: w('Across'), pattern: w('pattern'), same: w('same'),
    harder: w('harder'), think: w('think'), worse: w('worse'), tend: w('tend to feel'), that: w('That feeling'), sign: w('sign'),
    wrong: w('wrong with'), theory: w('In that theory'), price: w('price tag'), turned: w('turned into'), feeling: w('a feeling') };
  T.feel = T.tend + 0.38;                         // "feel." (end of the k_row sentence)
  T.feeling += 0.16;                              // "feeling" itself, after "a"
  return (p08_t = T);
}

// ---------- 2. home (one world function of t): the desk, the laptop with the price tag, the calendar's old chalk ----------
function p08_calendar() {          // old chalk as p06 left it (shared HOME.calChalk: p03's smear, 'fri', the Friday ring, 'the hard thing' underlined)
  HOME.calChalk(0, { hard: true });
}
function p08_tagText(turn) {       // 'price tag' (chalked in p06) on the tag's face; gone once the face turns past ~25 deg
  if (turn > 0.14) return;
  HOME.text('tag', 'price tag', 0.5, 0.5, 0.0118, { a: 1 - turn / 0.14, name: 'p08 price tag' });
}
function p08_home(t, cam, o = {}) {
  const turn = o.turn || 0;
  PLACES.home(t, { area: 'desk', cam, tag: { turn }, phone: { glow: 0 },
    behind: () => o.hero(t),
    back: () => { if (o.calendar !== false) p08_calendar(); },
    front: () => { if (o.tagText !== false) p08_tagText(turn); } });
}
// the hero seated at the laptop, the hand comes up to his TEMPLE on "cost" and rubs (k_temple; seated like the rest of the scene)
function p08_heroTemple(t) {
  const T = p08_T(), shut = t > T.feels - 0.05;
  const rub = t > T.cost ? 0.1 * Math.sin((t - T.cost) * 6) : 0;           // a small head roll under the rubbing hand
  return S3D.person('hero', HERO, HOME.at.seat.p, { pose: [[T.t0, 'typing'], [T.cost - 0.35, 'sitTemple']], blend: 0.4, tap: t < T.cost ? 3 : 0,
    look: rub, lookY: t < T.cost ? 0.5 : 0.25, brow: lerp(0.5, 1.1, ease(clamp((t - T.cost) / 0.6))), lid: 0.55,
    eyes: shut ? 'closed' : 'open', mouth: -0.3 });
}
// the hero seated at the laptop (k_hands, k_tag_feeling)
function p08_heroSit(t, o = {}) {
  const p = HOME.at.seat.p, sink = o.sink || 0;               // sink: the slump on "feeling" lowers him a little (legs are behind the desk)
  return S3D.person('hero', HERO, [p[0], p[1] - sink, p[2]], { pose: o.pose || 'typing', blend: o.blend ?? 0.45, tap: 0, look: 0, lookY: o.lookY ?? 0.9,
    brow: o.brow ?? 'flat', lid: o.lid ?? 0.5, mouth: o.mouth ?? 0, eyes: 'open', hand: o.hand, lap: o.lap });
}

// ---------- 3. the lab (one world function of t): the drawer wall's arrows; row 1's people and their puzzle stacks ----------
const P08_ROW = [{ hair: 'crop', top: '#3A3B41' }, { hair: 'bun', top: '#34353B' }, { hair: 'side', top: '#404147' },
  { hair: 'cap', top: '#36373D' }, { hair: 'crop', top: '#3D3E44' }, { hair: 'bun', top: '#38393F' }];
const P08_SAG = [null, null, 'sitLookDown', 'sitChin', 'sitTemple', 'sitTemple'];   // worse to the right: eyes down, head on a hand, hand to the temple
function p08_arrows(t) {           // the same small red down arrow on every drawer front, chalked in a wave left to right
  const T = p08_T();
  for (let c = 0; c < 8; c++) for (let r = 0; r < 5; r++) {
    const t0 = T.across + 0.05 + c * 0.15 + r * 0.035; if (t < t0) continue;
    const sf = LAB.surf.drawer(c, r); if (!sf) continue; const sx = sf.at(0.5, 0.42)[0];
    surfMark(LAB.S, `drawer${c}_${r}`, 'arrowDown', 0.5, 0.42, 0.12, RED, { t0, dur: 0.16, check: sx > 230 && sx < 1690 });   // edge drawers: a glide past
  }
}
function p08_stackH(i, t) {        // puzzle stack i grows to its height (thin on the left, thick on the right) on "harder ... think"
  const T = p08_T(), H = 0.012 + i * 0.03, t0 = T.harder + i * ((T.think - T.harder) / 5);
  return t < t0 ? 0.012 : lerp(0.012, H, spring(clamp((t - t0) * 2.2)));
}
function p08_stack(i, h) {         // a stack of paper on the table: separate sheets (each its own ink edge), slightly askew, two tones
  const x = LAB.at.seat(1, i).p[0], n = Math.max(1, Math.round(h / 0.012));
  for (let k = 0; k < n; k++) {
    const m = S3D.pool(LAB.S, `p08pz${i}_${k}`, () => S3D.box(0.24, 0.0105, 0.31, k % 2 ? '#6F6C66' : '#86837C', [0, 0, 0],
      { idg: `p08pz${i}_${k}` }));
    const j = rnd(i * 31 + k * 7) - 0.5;
    m.position.set(x + j * 0.03, 0.76 + 0.006 + k * 0.012, LAB_ROWS[1] + 0.05 + (rnd(i * 13 + k * 5) - 0.5) * 0.02);
    m.rotation.y = j * 0.16;
  }
}
function p08_lab(t, cam, o = {}) {
  PLACES.lab(t, { area: o.area || 'hall', cam,
    props: () => { if (o.row) for (let i = 0; i < 6; i++) p08_stack(i, p08_stackH(i, t)); },
    cast: () => { if (o.row) { const T = p08_T();
      P08_ROW.forEach((p, i) => { const k = i / 5, st = T.worse + i * 0.13, u = ease(clamp((t - st) / 0.5));    // sag ripple, left to right
        const sag = k * (0.35 + 0.65 * u);
        S3D.person('p08r' + i, OTHER, LAB.at.seat(1, i).p, { hair: p.hair, top: p.top, s: 0.97 + 0.03 * rnd(i + 11),
          pose: i >= 2 ? [[T.t0, 'typing'], [st, P08_SAG[i]]] : 'typing', blend: 0.5, tap: lerp(4, 0, k), eyes: i === 5 && t > st + 0.3 ? 'closed' : 'open',
          lookY: lerp(0.3, 1, sag), lid: lerp(0.45, 0.9, sag), brow: lerp(0.1, 1.3, sag), mouth: lerp(0, -0.5, sag), lean: (i % 2 ? 1 : -1) * 0.1 * sag }); }); } },
    back: () => { if (o.arrows) p08_arrows(t); } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P08_C = {
  templeA: cam3([4.45, 1.2, -1.3], [6.3, 1.1, -1.5], 44, { range: 1.2, dof: 2.5 }),        // the tag low in front, the hero seated behind the laptop
  templeB: cam3([4.6, 1.21, -1.32], [6.3, 1.12, -1.5], 42, { range: 1.2, dof: 2.5 }),
  templeC: cam3([5.45, 1.3, -1.4], [6.45, 1.26, -1.55], 32, { range: 0.6, dof: 2.5 }),      // "feels bad": pushed in close on the face and the hand
  drawA: cam3([1.0, 1.3, 6.0], [-2.95, 1.15, 6.0], 40, { range: 3.0, haze: 0.08 }),           // square on to the drawer wall, glide right (-z)
  drawB: cam3([1.0, 1.3, 4.6], [-2.95, 1.15, 4.6], 40, { range: 3.0, haze: 0.08 }),
  rowA: cam3([-2.2, 1.25, -0.45], [-1.6, 1.0, -2.7], 34, { range: 1.6 }),                   // gently angled along row 1, glide left to right (pitched
  rowB: cam3([1.0, 1.25, -0.45], [1.6, 1.0, -2.7], 34, { range: 1.6 }),                     //   down enough that no ceiling strip is in frame)
  handsA: cam3([5.6, 1.42, -0.15], [6.3, 0.95, -1.55], 34, { range: 1.2 }),               // three-quarter from the window side, high enough to see his hands on the desk
  handsB: cam3([5.1, 1.5, 0.8], [6.2, 0.98, -1.55], 42, { range: 2.0 }),                   // pulled out: desk, lamp, chair, all in order
  tagN: cam3([4.92, 1.02, -1.44], [5.66, 0.98, -1.5], 42, { range: 0.3, dof: 3.5 }),         // close on the tag: 'price tag' big, his whole head soft above
  tagA: cam3([4.85, 1.3, -1.3], [6.0, 1.02, -1.5], 42, { range: 0.3, dof: 3.5 }),          // high enough to see his shoulders over the lid
};

// ---------- 5. views ----------
VIEW('k_temple', (t, V) => {        // home: hand to the temple on "cost", eyes shut on "feels bad"; the price tag hangs still in front
  const T = p08_T(), c = S3D.keys(t, [[V.t, P08_C.templeA], [T.feels - 0.3, P08_C.templeB], [T.feels + 0.05, P08_C.templeC, 'out'], [V.t1, S3D.push(P08_C.templeC, 1, 0.05)]]);
  p08_home(t, c, { hero: p08_heroTemple });
});
VIEW('k_drawers', (t, V) => {       // lab: the long drawer wall, glide right; a red down arrow chalks onto every drawer; pulse on "same"
  const T = p08_T(); let c = S3D.keys(t, [[V.t, P08_C.drawA, 'out'], [V.t1, P08_C.drawB]]);
  c = S3D.pulse(c, t, T.same, 0.05);
  p08_lab(t, c, { area: 'drawers', arrows: true });
});
VIEW('k_row', (t, V) => {           // lab: row 1, glide left to right; puzzle stacks thicken, bodies sag lower to the right
  const c = S3D.keys(t, [[V.t, P08_C.rowA], [V.t1, P08_C.rowB]]);
  p08_lab(t, c, { area: 'hall', row: true });
});
VIEW('k_hands', (t, V) => {         // home: seated, calm, eyes on his hands; slow pull-out shows nothing is broken
  const T = p08_T(), c = S3D.keys(t, [[V.t, P08_C.handsA], [V.t1, P08_C.handsB]]);
  const brow = lerp(0.45, 0, ease(clamp((t - T.wrong) / 0.5)));                  // the last of the frown lets go on "wrong with you"
  p08_home(t, c, { calendar: false, tagText: false, hero: tt => p08_heroSit(tt, { pose: [[T.t0, 'typing'], [V.t + 0.05, 'lookHands']], blend: 0.5, lookY: 3.4,   /* pupils at the bottom of the eye (6 px a unit) */ brow, lid: 0.82,
    hand: { R: 'open', L: 'open' } }) });          // 'lookHands' (cast pass 2): open hands raised just above the desk, head dropped, eyes on them
});
VIEW('k_tag_feeling', (t, V) => {   // insert: the tag sharp, 'price tag'; it turns on "turned"; rack to him; arms drop on "feeling"
  const T = p08_T(), turn = ease(clamp((t - T.turned) / 0.5));
  const f = t < T.turned + 0.15 ? 0.6 : S3D.rack(t, T.turned + 0.15, 0.45, 0.6, 1.62);
  const c = { ...S3D.keys(t, [[V.t, P08_C.tagN], [T.price + 0.45, S3D.push(P08_C.tagN, 1, 0.08)], [T.turned + 0.6, P08_C.tagA, 'smooth'],
    [V.t1, S3D.push(P08_C.tagA, 1, 0.06)]]), focus: f };
  const drop = t > T.feeling - 0.1;
  p08_home(t, c, { turn, hero: tt => p08_heroSit(tt, { pose: [[T.t0, 'typing'], [T.feeling - 0.12, 'slumpDeep']], blend: 0.35,
    sink: 0.1 * ease(clamp((t - T.feeling + 0.12) / 0.3)), lookY: drop ? 2.6 : 0.35,                // eyes drop to the desk with the slump
    brow: drop ? 0.2 : 0.6, lid: drop ? 0.78 : 0.5, mouth: drop ? -0.15 : 0 }) });
});

SHOT('p08', {
  plan(S) {
    const T = p08_T();
    // swoosh cut 10 Dec: sfx(T.across - 0.05, 'short-wind-swoosh', 0.15);        // k_drawers: the glide
    sfx(T.across + 0.05, 'chalk-line', 0.2);                 // the arrows chalking on
    sfx(T.across + 0.65, 'chalk-line', 0.12);
    sfx(T.harder, 'papers-moving', 0.18);                     // k_row: the stacks thicken
    sfx(T.think, 'paper-page-big', 0.14);
    sfx(T.turned, 'paper-flick', 0.15);                       // the tag turns
    sfx(T.feeling - 0.05, 'vox-sigh', 0.12);                  // his arms drop: the deep slump
  },
  amb: [{ name: 'suspense-ambience', gain: 0.07 }],
});
