// PLACES for The War Before the Gods: one set function per place, reused in every view of it (2D base STAGING: one look per place).
// World: 1920x1080 at zoom 1, the ground line at GROUND = 880 (people stand at y = GROUND .. 1000 for depth). Parallax via layer(p).
// Call after cam(...):  PLACES.<name>(t, { back: t => {...}, cast: t => {...} })   (back = behind the people, cast = the people)
// A place lives: something moves in it at all times (wind, birds, smoke, traffic), on twos for drawn life, smooth for light.
// Painted backgrounds replace a place's backdrop later (tools/plate_test.py) through the same back/cast hooks.
const GROUND = 880;
const PLACES = {};                                   // places.js loads before the engine, so it makes PLACES
PLACES.blank = function (t, o = {}) {
  X.fillStyle = '#2a3040'; X.fillRect(-4000, -4000, 12000, 12000);
  X.fillStyle = '#3a4152'; X.fillRect(-4000, GROUND, 12000, 4000);
  if (o.back) o.back(t); if (o.cast) o.cast(t);
};
