module.exports = (L, a) => {
  const {C, hills, ground, skyline, stall, person, thermo, arrow, tag, coins} = L;
  return {
    sun: [1090, 130, 50],
    body: hills(470) + ground(470) + skyline('th', 180, 470, 0.95, '#C5CDDB') +
      stall(520, 545, 0.95, C.red) + stall(720, 548, 0.85, C.teal) + person(630, 548, 0.9, C.gold) +
      coins(400, 560, 4, 0.9) + thermo(930, 540, 1.3, 0.62) + arrow(1060, 330, 0.8, 'down', C.teal) + tag(740, 250, 1, -8),
  };
};
