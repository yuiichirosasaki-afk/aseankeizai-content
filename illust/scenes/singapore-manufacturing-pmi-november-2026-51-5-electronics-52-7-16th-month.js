module.exports = (L, a) => {
  const {C, ground, skyline, factory, chip, bars, flag, parcel, clouds} = L;
  return {
    sun: [1090, 130, 48],
    body: clouds([[600, 120, 1], [820, 90, 0.8]]) +
      skyline('sg', 930, 520, 0.95, '#CBD5E1') + ground(520) +
      factory(110, 520, 1.25, C.gold) + chip(420, 500, 1.2) + parcel(520, 520, 0.9, C.red) + parcel(590, 520, 0.8, C.navy) +
      bars(700, 520, 150, [0.62, 0.6, 0.61], [C.blue, C.blue, C.red], 230) +
      flag('sg', 1060, 330, 0.85, 190),
  };
};
