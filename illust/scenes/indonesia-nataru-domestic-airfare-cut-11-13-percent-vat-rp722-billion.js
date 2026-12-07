module.exports = (L, a) => {
  const {C, clouds, ground, skyline, plane, tag, arrow, train, track, person, parcel, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[330, 160, 1], [760, 120, 0.8]]) + plane(500, 230, 1.5) + ground(520) + skyline('id', 880, 520, 1.0, '#CBD5E1') +
      track(560) + train(120, 556, 0.8, 3) +
      tag(300, 400, 1, -8) + arrow(430, 370, 0.6, 'down', C.red) +
      person(640, 545, 0.95, C.red) + person(710, 545, 0.85, C.gold) + parcel(780, 545, 0.8, C.navy) +
      flag('id', 1090, 350, 0.9, 170),
  };
};
