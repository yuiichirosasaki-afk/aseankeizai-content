module.exports = (L, a) => {
  const {C, ground, skyline, candles, arrow, chip, warn, coins, flag, bank} = L;
  return {
    
    body: ground(500) + skyline("my", 120, 500, 0.95) + bank(470, 500, 1) +
      candles(660, 290, 260, 200, [[0.75,0.65],[0.65,0.55],[0.6,0.45],[0.5,0.4],[0.45,0.3],[0.35,0.25]]) +
      arrow(990, 430, 0.9, 'down', C.red) + chip(800, 200, 0.8) + warn(1060, 500, 0.8) + coins(780, 500, 4, 0.8) +
      flag('my', 1040, 150, 0.8, 160),
  };
};
