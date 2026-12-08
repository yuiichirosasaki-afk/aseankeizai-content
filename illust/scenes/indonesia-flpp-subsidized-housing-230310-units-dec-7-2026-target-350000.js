module.exports = (L, a) => {
  const {C, hills, ground, house, person, doc, stamp, bars, flag, palm} = L;
  return {
    sun: [1080, 120, 50],
    body: hills(440) + ground(440, C.green) +
      house(360, 540, 1.1, true) + house(480, 550, 1.0, true) + house(610, 540, 1.1, true) + house(730, 550, 1.0, false) +
      person(820, 548, 0.9, C.navy) + person(880, 548, 0.85, C.red) +
      bars(930, 470, 190, [0.8, 0.66, 1.0], [C.gold, C.red, C.navy], 190) +
      doc(130, 560, 1.0, -6, 5, [1, 3]) + stamp(185, 490, 0.8) +
      flag('id', 1060, 220, 0.9, 175),
  };
};
