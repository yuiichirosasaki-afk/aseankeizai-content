module.exports = (L, a) => {
  const {C, ground, bank, candles, arrow, coins, note, flag, pump} = L;
  return {
    top: '#F7F1E6', bot: '#EBDCC2',
    body: ground(500) + bank(210, 500, 1.3) +
      candles(530, 290, 280, 210, [[0.75,0.65],[0.65,0.58],[0.6,0.45],[0.5,0.42],[0.44,0.3],[0.35,0.28],[0.3,0.18]]) +
      pump(870, 500, 1.0) + arrow(1010, 400, 0.9, 'down', C.red) + coins(940, 500, 4, 0.8) + note(1080, 500, 0.8, -8, C.gold) +
      flag('ph', 1040, 140, 0.9, 175),
  };
};
