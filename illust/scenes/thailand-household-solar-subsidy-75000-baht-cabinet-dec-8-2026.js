module.exports = (L, a) => {
  const {C, hills, ground, house, solar, pylon, wire, coins, doc, stamp, flag, person} = L;
  return {
    sun: [860, 130, 52],
    body: hills(470, '#A8B9C9') + ground(470, C.green) +
      house(200, 520, 1.3, true) + solar(210, 378, 150) +
      house(470, 524, 1.1, true) + solar(480, 404, 120) +
      pylon(700, 540, 0.9) + wire([700, 350], [1000, 400], 18) +
      coins(800, 540, 5, 0.9) + doc(930, 520, 0.8, -4, 4, [1]) + stamp(985, 470, 0.7) +
      person(620, 540, 0.8, C.navy) + flag('th', 1030, 150, 0.9, 175),
  };
};
