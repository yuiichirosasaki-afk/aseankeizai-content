module.exports = (L, a) => {
  const {C, ground, pump, arrow, car, coins, flag, hills} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(510) + pump(220, 520, 1.3) + pump(380, 520, 1.3) +
      arrow(580, 430, 1.1, 'up', C.red) + car(800, 520, 1.3, C.navy) + coins(980, 520, 3, 0.9) + flag('th', 1110, 330, 0.9, 170),
  };
};
