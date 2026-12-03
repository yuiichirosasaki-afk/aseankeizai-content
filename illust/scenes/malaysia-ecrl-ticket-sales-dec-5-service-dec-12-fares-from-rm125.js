module.exports = (L, a) => {
  const {C, hills, ground, track, train, palm, clouds, flag, skyline, house, sprout} = L;
  return {
    sun: [1060, 120, 50],
    body: hills(430) + ground(430, C.green) + clouds([[640, 120, 1], [860, 170, 0.8]]) +
      palm(90, 440, 1) + palm(170, 430, 0.8) + house(300, 440, 1, true) + sprout(400, 440, 1) +
      track(500) + train(420, 500, 1.0, 3) + skyline('my', 960, 440, 0.7) + flag('my', 1070, 250, 0.7, 130),
  };
};
