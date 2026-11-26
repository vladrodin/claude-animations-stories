// CAST for The War Before the Gods. Each character is one function on the look's figure (the plain look: person() in look_plain.js), so a
// character looks the same in every scene. Breathing, blinks and twos are built in; a character is never frozen.
//   HERO({ t, x, y, s, flip, L, R, eyes, mouth, talk, look, walk, acc })  -> { head, R, hands, mouth } in world px (w2s() for screen)
// Write every costume, colour and held item here AND in CONTINUITY.md, so helpers drawing scenes at the same time agree.
function HERO(o) { return person({ body: '#4f7cac', skin: '#e8c09a', hair: '#3b2a20', seed: 1, ...o }); }
