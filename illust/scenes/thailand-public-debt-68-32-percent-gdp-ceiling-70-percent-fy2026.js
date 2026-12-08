module.exports = (L, a) => {
  const {C, ground, bank, coins, bars, arrow, flag, thermo, skyline} = L;
  return {
    sun: [1060, 130, 46],
    body: skyline('th', 800, 470, 1.0, '#CBD5E1') + ground(470) + bank(180, 530, 1.5) +
      coins(430, 545, 9, 1.0) + coins(520, 545, 6, 1.0) +
      bars(620, 540, 240, [0.5, 0.62, 0.8, 0.97], [C.navy, C.navy, C.gold, C.red], 240) + arrow(930, 300, 0.7, 'up', C.red) +
      thermo(1010, 545, 1.0, 0.97) + flag('th', 1090, 330, 0.8, 160),
  };
};
