module.exports = (L, a) => {
  const {C, floor, skyline, train, track, person, doc, phone, flag, bars, clouds, ground, hills} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(430) + ground(500) + skyline('my', 980, 470, 1.0, '#CBD5E1') +
      track(500) + train(110, 500, 1.0, 3) +
      person(640, 580, 1.0, C.navy) + person(710, 580, 0.95, C.gold) + person(780, 580, 1.0, C.red) +
      phone(900, 590, 1.0, '') + flag('my', 1100, 300, 0.9, 170),
  };
};
