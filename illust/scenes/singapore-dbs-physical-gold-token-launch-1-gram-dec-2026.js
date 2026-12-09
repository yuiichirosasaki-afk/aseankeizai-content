module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, safe, coins, phone} = L;
  return {
    sun: [1090, 130, 50],
    body: hills(450) + ground(520) +
      skyline('sg', 960, 520, 0.85, '#C5D0C0') +
      bank(190, 520, 1.0) +
      safe(470, 520, 1.0) +
      coins(640, 520, 5, 1.0) +
      phone(730, 425, 0.8, `<rect x="-36" y="-90" width="72" height="44" rx="8" fill="${C.gold}"/>`),
  };
};
