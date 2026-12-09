module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, bars, arrow, factory, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('th', 930, 520, 0.95, '#CBD5E1') +
      factory(70, 520, 1.0, C.gold) +
      bank(400, 520, 0.85) +
      bars(560, 520, 240, [0.95, 0.2, 0.8, 0.18, 0.65, 0.15], [C.navy, C.gray, C.navy, C.gray, C.navy, C.gray], 230) +
      arrow(700, 250, 0.6, 'up', C.red) +
      flag('th', 1110, 320, 0.8, 250),
  };
};
