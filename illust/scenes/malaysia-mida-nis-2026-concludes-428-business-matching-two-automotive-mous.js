module.exports = (L, a) => {
  const {C, floor, factory, car, chip, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + factory(90, 540, 1.2, '#E9B44C') + car(410, 540, 0.9, C.navy, false) + car(700, 540, 0.8, C.gold, false) +
      chip(960, 463, 0.9) + flag('my', 1100, 350, 1, 190),
  };
};
