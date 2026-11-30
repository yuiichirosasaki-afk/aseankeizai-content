module.exports = (L, a) => {
  const {C, ground, skyline, rack, chip, factory, crane, arrow, car, coins, cship, sea, tag} = L;
  return {
    sun: [1090, 120, 48],
    body: skyline('th', 230, 400, 0.85, '#D6C9B0') + ground(400, '#C9B68A') +
      rack(520, 470, 1.1) + rack(610, 470, 1.1) + chip(780, 440, 1.0) +
      factory(900, 480, 1.0, C.gold) + arrow(700, 195, 0.8, 'up', '#3E9C6A') +
      ground(500, '#B9A47A') + car(150, 560, 0.9, C.gray, false) + arrow(330, 520, 0.5, 'down', C.red) +
      coins(1080, 570, 3, 0.8),
  };
};
