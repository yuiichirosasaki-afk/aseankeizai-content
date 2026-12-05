module.exports = (L, a) => {
  const {C, ground, hills, sea, crane, cship, chip, bars, arrow, parcel, flag, clouds} = L;
  return {
    sun: [1080, 130, 50],
    body: hills(400) + sea(400, [[120, 470, 70], [420, 520, 80], [760, 560, 70], [960, 600, 80]]) +
      ground(500) + crane(150, 500, 1.1, C.red) + parcel(330, 500, 0.9, C.gold) + parcel(400, 500, 0.9, C.teal) +
      cship(610, 470, 0.8, 1) + chip(860, 250, 0.9) +
      bars(840, 500, 120, [0.45, 0.75], [C.gold, C.red], 130) + arrow(1030, 440, 0.9, 'up', C.red) +
      flag('ph', 1040, 160, 0.9, 175),
  };
};
