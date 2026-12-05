module.exports = (L, a) => {
  const {C, floor, skyline, bank, candles, arrow, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('my', 930, 530, 1.1, '#CBD5E1') + floor(530) +
      bank(200, 545, 1.2) +
      candles(470, 150, 330, 300, [[0.82,0.74],[0.74,0.7],[0.7,0.58],[0.58,0.52],[0.52,0.4],[0.4,0.28]]) +
      arrow(860, 300, 0.7, 'down', C.red) + flag('my', 1090, 330, 0.9, 175),
  };
};
