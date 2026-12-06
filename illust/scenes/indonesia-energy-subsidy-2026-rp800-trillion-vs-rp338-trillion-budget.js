module.exports = (L, a) => {
  const {C, hills, ground, pump, coins, arrow, flag, thermo} = L;
  return {
    sun: [1050, 140, 56],
    body: hills(470) + ground(470) + pump(170, 540, 1.3) + thermo(330, 540, 1, 0.85) +
      coins(560, 540, 5, 1.1) + arrow(700, 400, 0.5, 'right', C.red) + coins(880, 540, 12, 1.1) +
      flag('id', 1080, 250, 0.9, 170),
  };
};
