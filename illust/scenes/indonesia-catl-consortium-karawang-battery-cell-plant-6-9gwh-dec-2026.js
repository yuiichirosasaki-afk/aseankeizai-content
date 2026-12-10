module.exports = (L, a) => {
  const {C, hills, ground, factory, bess, car, charger, pylon, wire, flag} = L;
  return {
    sun: [1060, 130, 48],
    body: hills(430) + ground(540, C.green) +
      factory(90, 540, 1.15, '#E9B44C') +
      bess(320, 540, 1.0) +
      pylon(590, 540, 0.9) +
      car(770, 540, 1.0, C.navy, true) + charger(950, 540, 1.0) +
      flag('id', 1095, 330, 0.9, 233),
  };
};
