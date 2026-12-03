module.exports = (L, a) => {
  const {C, ground, flag, skyline, house, doc, stamp, coins, person} = L;
  return {
    sun: [1080, 130, 50],
    body: ground(480) + skyline('my', 900, 480, 1.0, '#C5D0C0') +
      house(220, 480, 1.5, true) + house(430, 480, 1.1, false) +
      person(560, 500, 1.0, C.navy) +
      doc(740, 470, 1.0, -6, 5, [1]) + stamp(790, 400, 1.0) +
      coins(660, 560, 3, 0.8) + flag('my', 1060, 420, 0.9, 150),
  };
};
