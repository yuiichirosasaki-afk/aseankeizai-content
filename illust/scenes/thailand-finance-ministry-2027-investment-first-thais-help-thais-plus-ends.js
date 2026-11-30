module.exports = (L, a) => {
  const {C, ground, skyline, bank, factory, crane, sprout, doc, stamp, flag, coins, person, arrow} = L;
  return {
    sun: [1080, 130, 50],
    body: skyline('th', 1010, 420, 0.7, '#D6C9B0') + ground(420, '#C9B68A') +
      bank(260, 500, 1.2) + doc(520, 500, 0.9, -6, 5) + stamp(560, 440, 0.8) +
      factory(680, 500, 1.0, C.gold) + crane(860, 500, 0.7, C.navy) + sprout(1100, 500, 1.0) +
      arrow(680, 250, 0.7, 'up', '#3E9C6A') + flag('th', 120, 260, 0.9, 170) +
      ground(520, '#B9A47A') + person(300, 585, 1.0, C.navy) + coins(640, 580, 3, 0.8),
  };
};
