module.exports = (L, a) => {
  const {C, hills, ground, sea, clouds, cship, crane, parcel, flag, factory, bars, arrow, skyline, pump} = L;
  return {
    sun: [1090, 130, 52],
    body: clouds([[640, 120, 1.0], [900, 170, 0.8]]) + hills(440) +
      sea(440, [[100, 470, 90], [520, 495, 110]]) + ground(440, '#D8CBB0') +
      skyline('id', 120, 440, 0.9, '#C5CDDB') + factory(330, 525, 1.2, C.gold) +
      crane(520, 525, 1.2, C.navy) + parcel(610, 535, 0.9, C.gold) + parcel(680, 540, 0.8, '#C9A15A') +
      pump(740, 520, 0.9) + cship(990, 585, 0.75, -1) +
      bars(800, 400, 200, [0.55, 0.7, 1.0], [C.navy, C.red, C.navy], 160) +
      flag('id', 190, 250, 0.9, 140),
  };
};
