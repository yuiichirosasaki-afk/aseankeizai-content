module.exports = (L, a) => {
  const {C, ground, bank, safe, coins, bars, arrow, warn, flag, skyline} = L;
  return {
    sun: [1060, 130, 46],
    body: skyline('ph', 900, 470, 1.0, '#CBD5E1') + ground(470) + bank(170, 530, 1.5) +
      safe(420, 530, 1.0) + coins(520, 545, 5, 1.0) +
      bars(620, 540, 240, [0.3, 0.38, 0.5, 0.62], [C.navy, C.navy, C.gold, C.red], 240) + arrow(880, 360, 0.9, 'up', C.red) +
      warn(1000, 545, 1.0) + flag('ph', 1090, 330, 0.8, 160),
  };
};
