module.exports = (L, a) => {
  const {C, ground, hills, factory, car, charger, crane, flag, clouds} = L;
  return {
    sun: [1060, 130, 52],
    body: hills(440) + ground(440) + clouds([[640, 110, 1], [860, 180, 0.8]]) +
      factory(110, 520, 1.3, C.teal) + factory(330, 520, 0.8, '#B8C2D4') +
      car(600, 560, 1.0, C.teal, true) + car(760, 560, 1.0, C.gold, true) + charger(880, 560, 1.0) +
      crane(960, 520, 0.9, C.red) + flag('vn', 1010, 300, 0.8, 150) + flag('ph', 1100, 300, 0.8, 150),
  };
};
