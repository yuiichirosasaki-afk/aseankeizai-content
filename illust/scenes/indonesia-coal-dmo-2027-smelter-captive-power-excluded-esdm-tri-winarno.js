module.exports = (L, a) => {
  const {C, ground, hills, train, track, factory, pylon, wire, barrier, flag, gasPlant} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(440) + ground(440) + gasPlant(120, 520, 1.1) + factory(380, 525, 1.1, '#B8C2D4') +
      pylon(600, 520, 1.0) + pylon(780, 520, 1.0) + wire([600, 330], [780, 330], 30) +
      track(580) + train(150, 580, 0.9, 5) + barrier(900, 540, 160) + flag('id', 1090, 330, 0.9, 160),
  };
};
