module.exports = (L, a) => {
  const {C, hills, ground, factory, car, flag, chip, parcel, clouds} = L;
  return {
    sun: [1060, 130, 50],
    body: hills(450) + ground(470) + clouds([[640, 120, 1], [880, 190, 0.8]]) +
      factory(80, 470, 1.4) + factory(330, 470, 1.0, C.gold) + chip(640, 300, 0.9) +
      car(480, 590, 0.9, C.red, true) + car(680, 590, 0.9, C.navy, true) + car(880, 590, 0.9, C.gold, true) +
      parcel(1060, 590, 0.9, C.gold) + flag('vn', 1060, 250, 0.9, 170),
  };
};
