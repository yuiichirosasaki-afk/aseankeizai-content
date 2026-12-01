module.exports = (L, a) => {
  const {C, hills, ground, sea, clouds, flag, factory, gasPlant, route, coins, safe, skyline} = L;
  return {
    sun: [1060, 140, 56],
    top: '#F3EDE3', bot: '#E6D7BE',
    body: hills(470) + ground(470) + skyline('th', 100, 470, 0.9, '#C5CDDB') +
      gasPlant(330, 470, 1.4) + factory(700, 470, 1.1) +
      route([[400, 330], [560, 250], [700, 320]], C.red, true) +
      safe(1040, 560, 1.0) + coins(950, 560, 5, 1.0) + flag('th', 190, 250, 0.9, 140),
  };
};
