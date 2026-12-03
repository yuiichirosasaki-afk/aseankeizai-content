module.exports = (L, a) => {
  const {C, ground, hills, flag, skyline, factory, pylon, wire, bulb, doc, stamp} = L;
  return {
    sun: [1060, 130, 56],
    body: hills(470) + ground(470) + skyline('vn', 880, 470, 1.0, '#C5D0C0') +
      factory(260, 470, 1.3, C.teal) + pylon(520, 470, 1.0) + pylon(700, 470, 1.0) +
      wire([520, 330], [700, 330], 22) +
      doc(610, 570, 0.9, -5, 5, [0, 2]) + stamp(660, 510, 0.9) +
      bulb(620, 200, 1.0) + flag('vn', 1060, 380, 1.0, 170),
  };
};
