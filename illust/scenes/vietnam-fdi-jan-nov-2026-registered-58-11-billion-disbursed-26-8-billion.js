module.exports = (L, a) => {
  const {C, hills, ground, sea, skyline, factory, crane, cship, coins, arrow, flag} = L;
  return {
    sun: [1080, 130, 56],
    body: hills(430) + sea(430, [[700, 520, 60], [900, 580, 80], [1050, 520, 60]]) + ground(430) +
      skyline('vn', 120, 430, 0.9, '#C5CDDB') + factory(420, 450, 1.1) + crane(640, 440, 1.0, C.red) +
      cship(900, 500, 0.8, 1) + coins(300, 560, 6, 1) + arrow(1060, 330, 0.7, 'up', C.teal) + flag('vn', 520, 200, 0.8, 150),
  };
};
