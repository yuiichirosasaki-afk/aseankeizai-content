module.exports = (L, a) => {
  const {C, ground, hills, factory, skyline, car, charger, doc, stamp, coins, flag, person, route} = L;
  return {
    sun: [1080, 130, 52],
    body: hills(430) + ground(430, '#C9B68A') + skyline('th', 170, 430, 0.9) +
      factory(560, 470, 1.2, C.gold) + car(800, 470, 1, C.teal, true) + charger(900, 470, 0.9) +
      doc(330, 520, 0.9, -6, 5) + stamp(380, 470, 0.9) + coins(1010, 470, 5, 0.9) +
      person(470, 478, 0.9, C.navy) + flag('th', 1060, 250, 0.9, 175),
  };
};
