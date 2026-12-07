module.exports = (L, a) => {
  const {C, skyline, ground, factory, bars, chip, flag, sprout, coins} = L;
  return {
    sun: [1090, 130, 46],
    body: skyline('ph', 930, 470, 1.0, '#CBD5E1') + ground(470) +
      factory(110, 520, 1.1, C.gold) + factory(330, 530, 0.9, '#B8C2D4') + chip(560, 520, 0.9) +
      bars(660, 520, 260, [0.25, 0.4, 0.6, 0.9], [C.navy, C.navy, C.gold, C.red], 240) +
      coins(1010, 545, 4, 0.9) + flag('ph', 1090, 330, 0.9, 160),
  };
};
