module.exports = (L, a) => {
  const {C, ground, flag, skyline, thermo, arrow, pump, coins, shop, person} = L;
  return {
    sun: [1090, 130, 48],
    body: ground(480) + skyline('ph', 120, 480, 1.1, '#C5D0C0') +
      thermo(470, 470, 1.1, 0.7) + arrow(620, 330, 0.9, 'down', C.teal) +
      pump(780, 480, 1.1) + shop(960, 480, 1.0, C.gold) + person(1070, 480, 1.0, C.navy) +
      coins(560, 540, 4, 0.9) + flag('ph', 1100, 200, 0.9, 140),
  };
};
