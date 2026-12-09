module.exports = (L, a) => {
  const {C, hills, ground, skyline, turbine, bank, coins, sprout, solar, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(520) + ground(520) + skyline('ph', 260, 520, 0.95, '#CBD5E1') +
      turbine(560, 520, 0.9) + bank(780, 520, 0.85) + coins(950, 530, 5, 0.9) + sprout(1080, 520, 1.1) +
      solar(430, 500, 80),
  };
};
