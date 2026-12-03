module.exports = (L, a) => {
  const {C, ground, flag, skyline, board, arrow, bank, thermo} = L;
  return {
    sun: [1090, 130, 50],
    body: ground(480) + skyline('ph', 120, 480, 1.0, '#C5D0C0') +
      board(430, 130, 400, 260, [0.8, 0.7, 0.55, 0.4, 0.3], C.red) +
      arrow(940, 330, 1.2, 'down', C.red) + bank(300, 480, 1.0) +
      flag('ph', 1000, 420, 1.0, 140),
  };
};
