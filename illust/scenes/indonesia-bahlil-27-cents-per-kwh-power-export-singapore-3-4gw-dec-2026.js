module.exports = (L, a) => {
  const {C, hills, ground, solar, pylon, wire, skyline, flag, coins, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(450) + ground(510) + solar(120, 520, 220) + pylon(450, 510, 1.2) + pylon(720, 510, 1.2) +
      wire([450, 330], [720, 330], 26) + skyline('sg', 930, 510, 0.9, '#CBD5E1') +
      coins(600, 520, 5, 1) + arrow(560, 250, 0.7, 'right', C.red) + flag('id', 60, 330, 0.8, 170),
  };
};
