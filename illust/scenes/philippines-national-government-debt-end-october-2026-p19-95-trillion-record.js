module.exports = (L, a) => {
  const {C, ground, flag, skyline, bank, coins, arrow, doc} = L;
  return {
    sun: [1090, 130, 48],
    body: ground(480) + skyline('ph', 120, 480, 1.1, '#C5D0C0') +
      bank(560, 480, 1.2) + coins(400, 540, 9, 1.0) + coins(760, 540, 6, 1.0) +
      arrow(860, 340, 0.9, 'up', C.red) + doc(1010, 450, 0.8, 5, 4, [1]) + flag('ph', 1130, 200, 0.8, 140),
  };
};
