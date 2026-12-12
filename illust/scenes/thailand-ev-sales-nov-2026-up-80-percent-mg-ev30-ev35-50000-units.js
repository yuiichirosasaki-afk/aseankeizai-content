module.exports = (L, a) => {
  const {C, ground, hills, factory, car, charger, bars, flag, clouds} = L;
  return {
    sun: [1060, 130, 52],
    body: hills(450) + ground(450) + clouds([[600, 110, 1], [820, 190, 0.8]]) +
      factory(60, 540, 1.2, C.teal) +
      car(372, 560, 1.0, C.teal, true) + car(622, 560, 1.0, C.gold, true) + charger(790, 560, 1.0) +
      bars(930, 560, 150, [0.25, 0.4, 0.65, 1.0], [C.teal, C.teal, C.teal, C.gold], 220) +
      flag('th', 1105, 330, 0.8, 287),
  };
};
