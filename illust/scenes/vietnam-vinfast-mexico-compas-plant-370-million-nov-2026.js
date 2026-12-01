module.exports = (L, a) => {
  const {C, hills, ground, factory, car, flag, coins, doc, stamp, route, clouds} = L;
  return {
    sun: [1070, 130, 50],
    body: hills(450) + ground(470) + clouds([[640, 120, 1], [900, 190, 0.8]]) +
      factory(110, 470, 1.5) + factory(380, 470, 1.0, C.gold) +
      car(560, 590, 0.9, C.red, true) + car(760, 590, 0.9, C.navy, true) + car(960, 590, 0.9, C.gold, true) +
      coins(700, 470, 6, 1) + doc(860, 400, 0.9, -4, 5, [1]) + stamp(920, 430, 0.8) +
      flag('vn', 1060, 250, 0.9, 170),
  };
};
