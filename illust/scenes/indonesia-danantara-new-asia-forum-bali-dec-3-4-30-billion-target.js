module.exports = (L, a) => {
  const {C, hills, ground, skyline, person, pie, coins, route, flag, bank} = L;
  return {
    sun: [1090, 120, 46],
    body: hills(470) + ground(470) + skyline('id', 160, 470, 0.95, '#C5CDDB') + flag('id', 330, 250, 1, 160) +
      person(520, 548, 1, C.navy) + person(590, 548, 1, '#5B6B85') + person(660, 548, 1, C.gold) + person(730, 548, 1, C.navy) +
      route([[820, 420], [700, 330], [450, 440]], C.red, true) +
      pie(960, 270, 100, 0.5, C.red) + coins(960, 540, 6, 1),
  };
};
