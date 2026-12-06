module.exports = (L, a) => {
  const {C, hills, ground, blocks, house, crane, factory, flag, coins, route} = L;
  return {
    sun: [1060, 130, 54],
    body: hills(450) + ground(470) +
      factory(90, 470, 1.0, C.gold) +
      blocks(330, 470, [[0, 60, 120], [75, 50, 170], [140, 70, 100], [225, 55, 150]], C.blue) +
      crane(660, 470, 1.1, C.red) +
      house(790, 470, 1.0, true) + house(880, 470, 0.9, false) + house(965, 470, 1.0, true) +
      flag('id', 1110, 300, 0.8, 170) + coins(1090, 470, 6, 1.0),
  };
};
