module.exports = (L, a) => {
  const {C, ground, shop, stall, coins, bars, person, flag, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: ground(520) + shop(180, 530, 1.1, C.red) + stall(360, 540, 1.0, C.navy) + person(480, 540, 0.95, C.gold) +
      coins(620, 530, 5, 1.0) + bars(800, 520, 200, [0.5, 0.6, 0.75, 0.95], [C.blue, C.blue, C.navy, C.gold], 220) +
      flag('ph', 1110, 330, 0.9, 170),
  };
};
