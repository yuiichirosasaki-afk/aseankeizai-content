module.exports = (L, a) => {
  const {C, hills, ground, skyline, crane, track, train, flag} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(450) + ground(450) + skyline('vn', 840, 450, 1.0, '#CBD5E1') + crane(560, 450, 0.85, C.gold) +
      track(540) + train(80, 540, 0.9, 4) + flag('vn', 1090, 270, 0.9, 200),
  };
};
