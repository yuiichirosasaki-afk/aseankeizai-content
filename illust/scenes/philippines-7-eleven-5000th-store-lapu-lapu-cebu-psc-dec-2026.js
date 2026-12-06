module.exports = (L, a) => {
  const {C, hills, ground, shop, solar, charger, car, palm, flag, clouds} = L;
  return {
    sun: [1050, 140, 56],
    body: hills(470) + ground(470) + clouds([[640, 120, 1], [900, 200, 0.7]]) +
      shop(110, 540, 1.35, C.blue) + solar(330, 520, 170) + charger(560, 545, 1) +
      car(730, 548, 1, C.teal, true) + palm(940, 545, 1) + flag('ph', 1060, 260, 0.9, 170),
  };
};
