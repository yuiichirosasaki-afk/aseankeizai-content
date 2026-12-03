module.exports = (L, a) => {
  const {C, ground, shop, stall, coins, arrow, person, flag, skyline} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('my', 960, 520, 1.1, '#CBD5E1') + ground(520) +
      shop(190, 530, 1.2, C.red) + shop(400, 530, 1.2, C.navy) + arrow(560, 420, 1.0, 'right', C.gold) +
      coins(700, 530, 5, 1.0) + person(820, 530, 0.95, C.navy) + flag('my', 1110, 340, 0.9, 170),
  };
};
