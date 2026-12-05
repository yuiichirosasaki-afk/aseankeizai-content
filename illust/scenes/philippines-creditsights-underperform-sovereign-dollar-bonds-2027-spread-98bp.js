module.exports = (L, a) => {
  const {C, ground, bank, candles, arrow, coins, magnifier, flag, doc} = L;
  return {
    top: '#F7F1E6', bot: '#EBDCC2',
    body: ground(500) + bank(230, 500, 1.3) +
      doc(600, 470, 1, -4, 5, [1, 3]) + magnifier(760, 420, 1) +
      candles(850, 300, 200, 180, [[0.7,0.6],[0.6,0.55],[0.55,0.45],[0.45,0.4],[0.4,0.3]]) +
      arrow(1070, 420, 0.8, 'down', C.red) + coins(960, 500, 4, 0.8) +
      flag('ph', 1040, 130, 0.9, 175),
  };
};
