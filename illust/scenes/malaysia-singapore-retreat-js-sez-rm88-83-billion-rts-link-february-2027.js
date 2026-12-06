module.exports = (L, a) => {
  const {C, hills, ground, skyline, track, train, flag, coins, sprout} = L;
  return {
    sun: [600, 130, 46],
    body: hills(430) + ground(430, C.green) + skyline('my', 200, 430, 0.9, '#C5D0C0') + skyline('sg', 1000, 430, 0.9, '#C5D0DC') +
      flag('my', 120, 250, 0.9, 150) + flag('sg', 1010, 250, 0.9, 150) +
      coins(560, 430, 5, 0.8) + sprout(700, 430, 1) +
      track(505) + train(330, 505, 0.9, 5),
  };
};
