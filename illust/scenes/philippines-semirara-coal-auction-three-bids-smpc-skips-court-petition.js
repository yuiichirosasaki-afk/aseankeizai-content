module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, track, train, gavel, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(500) + gasPlant(90, 540, 1.2) + track(540) + train(330, 540, 0.8, 3) +
      gavel(890, 398, 1) + flag('ph', 1105, 350, 1, 190),
  };
};
