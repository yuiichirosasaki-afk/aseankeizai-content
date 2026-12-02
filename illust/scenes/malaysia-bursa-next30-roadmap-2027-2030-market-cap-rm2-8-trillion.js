module.exports = (L, a) => {
  const {C, floor, skyline, bank, bell, candles, board, flag, arrow} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('my', 930, 530, 1.1, '#CBD5E1') + floor(530) +
      bank(215, 545, 1.2) + bell(480, 545, 1.0) +
      board(560, 380, 280, 150, [0.2, 0.3, 0.28, 0.45, 0.55, 0.7, 0.85], C.navy, {}) +
      arrow(775, 330, 0.9, 'up', C.red) + flag('my', 1090, 360, 0.9, 175),
  };
};
