module.exports = (L, a) => {
  const {C, ground, hills, skyline, factory, bars, house, coins, flag, bulb} = L;
  return {
    sun: [1060, 120, 50],
    body: hills(430) + ground(540, C.green) +
      skyline('id', 190, 540, 0.8, '#C5D0C0') + house(420, 540, 1.0, true) +
      factory(520, 540, 1.0, '#E9B44C') +
      bars(780, 540, 240, [0.3, 0.42, 0.55, 0.7, 0.85], [C.navy, C.navy, C.navy, C.teal, C.teal], 250) +
      flag('id', 1090, 330, 0.9, 233),
  };
};
