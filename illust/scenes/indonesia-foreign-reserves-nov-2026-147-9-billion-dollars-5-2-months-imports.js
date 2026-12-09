module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, coins, bars, flag, safe} = L;
  return {
    sun: [1080, 130, 50],
    body: hills(450) + ground(520) +
      skyline('id', 1000, 520, 0.8, '#C5D0C0') +
      bank(190, 520, 1.0) +
      safe(450, 520, 0.9) +
      coins(600, 520, 5, 1.0) +
      bars(720, 520, 60, [0.8, 0.86], [C.navy, C.gold], 200),
  };
};
