module.exports = (L, a) => {
  const {C, hills, ground, skyline, flag, person, factory, coins, route} = L;
  return {
    sun: [1090, 120, 46],
    body: hills(470) + ground(470) + skyline('id', 170, 470, 0.95, '#C5CDDB') + flag('id', 340, 250, 1, 220) +
      person(520, 548, 1, C.navy) + person(590, 548, 1, '#5B6B85') + person(660, 548, 1, C.gold) +
      factory(860, 470, 1.0, '#9CA3AF') + coins(1040, 545, 6, 1) +
      route([[720, 420], [790, 360], [850, 330]], C.red, true),
  };
};
