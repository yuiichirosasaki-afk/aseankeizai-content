module.exports = (L, a) => {
  const {C, floor, ground, hills, flag, train, track, crane, pylon, wire, rack, doc, coins, route, person} = L;
  return {
    sun: [1090, 120, 46],
    body: hills(470) + ground(470) + track(540) + train(260, 540, 1, 3) + crane(560, 470, 1.1, C.navy) +
      pylon(780, 470, 1.1) + pylon(960, 470, 1.1) + wire([780, 330], [960, 330], 14) +
      rack(1090, 470, 0.9) + doc(380, 400, 0.8, -5, 5, [1, 3]) + coins(700, 612, 4, 0.8) +
      flag('ph', 1000, 300, 0.8, 150) + person(120, 540, 1, C.navy) + person(180, 540, 1, C.teal),
  };
};
