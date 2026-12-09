module.exports = (L, a) => {
  const {C, ground, hills, skyline, chip, plane, bars, sprout, person, flag, clouds} = L;
  return {
    sun: [1080, 120, 48],
    body: clouds([[600, 170, 1], [880, 230, 0.8]]) + hills(430) + ground(540, '#C9B68A') +
      skyline('th', 230, 540, 0.95, '#C9B68A') + chip(520, 480, 0.7, C.navy) +
      bars(690, 540, 200, [0.3, 0.45, 0.6, 0.75], [C.navy, C.teal, C.navy, C.teal], 240) +
      sprout(980, 500, 1.1) + person(1080, 540, 1, C.gold) +
      plane(900, 140, 0.6),
  };
};
