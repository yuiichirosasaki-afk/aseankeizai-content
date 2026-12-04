module.exports = (L, a) => {
  const {C, floor, skyline, bank, coins, note, candles, arrow, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) +
      skyline('id', 930, 540, 1.0, '#CBD5E1') +
      bank(230, 540, 1.1) +
      candles(470, 380, 300, 170, [[0.8, 0.7], [0.7, 0.72], [0.72, 0.55], [0.55, 0.58], [0.58, 0.45]]) +
      arrow(620, 240, 0.7, 'down', C.red) +
      coins(800, 540, 4, 0.9) + note(120, 540, 0.8, -6, C.gold) +
      flag('id', 470, 230, 0.8, 120),
  };
};
