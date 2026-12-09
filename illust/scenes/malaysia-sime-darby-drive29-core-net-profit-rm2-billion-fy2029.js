module.exports = (L, a) => {
  const {C, ground, hills, skyline, car, factory, bars, coins, flag} = L;
  return {
    sun: [1080, 120, 48],
    body: hills(430) + ground(540, C.green) +
      skyline('my', 1000, 540, 0.9, '#C5D0C0') +
      car(160, 540, 0.9, C.red) + car(395, 540, 0.9, C.navy, true) +
      factory(560, 540, 0.9, '#E9B44C') +
      bars(740, 540, 140, [0.5, 0.78], [C.gray, C.teal], 230),
  };
};
