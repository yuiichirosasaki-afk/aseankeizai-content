module.exports = (L, a) => {
  const {C, hills, ground, flag, skyline, factory, coins, magnifier, route, person} = L;
  return {
    sun: [1060, 130, 54],
    body: hills(470) + ground(470) +
      skyline('id', 760, 470, 1.0, '#C5D0C0') + factory(930, 470, 1.0, C.gold) +
      route([[330, 440], [520, 330], [720, 440]], C.gold, true) +
      coins(250, 520, 6, 1.0) + coins(400, 540, 4, 0.9) +
      magnifier(560, 520, 1.1) + person(120, 520, 1.0, C.navy, C.gold) +
      flag('id', 1050, 250, 1.0, 220),
  };
};
