module.exports = (L, a) => {
  const {C, floor, car, charger, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + car(250, 540, 0.8, C.navy, true) + car(520, 540, 0.8, C.teal, true) + car(790, 540, 0.8, C.gold, true) +
      charger(960, 540, 1) + flag('vn', 1100, 350, 1, 190),
  };
};
