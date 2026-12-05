module.exports = (L, a) => {
  const {C, skyline, floor, bank, stall, shop, person, coins, bars, arrow, flag} = L;
  return {
    sun: [1080, 130, 44],
    body: skyline('id', 900, 530, 1.0, '#CBD5E1') + floor(530) +
      stall(130, 545, 1.0, C.red) + stall(300, 548, 0.9, C.teal) + shop(450, 545, 0.9, C.gold) +
      person(220, 548, 0.9, C.navy) + person(380, 550, 0.85, C.blue) +
      bank(640, 540, 1.0) + coins(760, 540, 5, 0.9) +
      bars(300, 330, 150, [0.2, 0.25, 0.9], [C.gold, C.gold, C.red], 130) +
      arrow(1000, 420, 0.9, 'up', C.red) + flag('id', 1060, 160, 0.9, 175),
  };
};
