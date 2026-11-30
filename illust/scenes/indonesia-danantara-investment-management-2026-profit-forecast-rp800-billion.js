module.exports = (L, a) => {
  const {C, floor, bank, candles, coins, arrow, flag, safe, bars} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(530) + bank(330, 530, 1.1) + safe(520, 535, 0.9) + coins(640, 535, 3, 0.9) +
      candles(740, 380, 300, 200, [[0.3,0.9],[0.9,0.6],[0.6,0.35],[0.35,0.5],[0.5,0.25],[0.25,0.4]]) +
      arrow(1100, 300, 0.9, 'down', C.red) + flag("id", 1080, 440, 0.7, 120),
  };
};
