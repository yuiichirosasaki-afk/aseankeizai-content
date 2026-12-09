module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, bars, coins, tag, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(520) + ground(520) + skyline('th', 960, 520, 0.95, '#CBD5E1') +
      bank(230, 520, 1.0) +
      bars(430, 520, 260, [1.0, 0.4], [C.navy, C.red], 260) +
      tag(770, 462, 0.6, -6),
  };
};
