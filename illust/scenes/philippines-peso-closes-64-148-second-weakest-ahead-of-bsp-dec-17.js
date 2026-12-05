module.exports = (L, a) => {
  const {C, ground, floor, bank, candles, arrow, coins, note, flag, board} = L;
  return {
    top: '#F7F1E6', bot: '#EBDCC2',
    body: ground(500) + bank(230, 500, 1.3) +
      candles(560, 290, 300, 220, [[0.8,0.7],[0.7,0.6],[0.65,0.5],[0.55,0.45],[0.5,0.35],[0.4,0.3],[0.35,0.2]]) +
      arrow(1000, 400, 1, 'down', C.red) + coins(900, 500, 5, 0.9) + note(1040, 500, 0.8, -8, C.gold) +
      flag('ph', 1040, 140, 0.9, 175),
  };
};
