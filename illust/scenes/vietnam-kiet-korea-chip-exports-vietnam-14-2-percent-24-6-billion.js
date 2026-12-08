module.exports = (L, a) => {
  const {C, hills, ground, cship, sea, chip, factory, parcel, crane, bars, flag, clouds, route} = L;
  return {
    sun: [1080, 130, 52],
    body: hills(400) + ground(400, C.green) + clouds([[640, 120, 1], [820, 90, 0.8]]) +
      factory(150, 470, 1.3, C.gold) + chip(330, 440, 1.2) + chip(430, 450, 0.9) +
      crane(600, 480, 0.9) + parcel(540, 480, 0.7, C.gold) + parcel(660, 480, 0.7, C.red) +
      sea(500, [[760, 560, 70], [980, 590, 80]]) + cship(860, 520, 0.8, 1) +
      bars(930, 420, 180, [0.9, 0.2, 0.15, 0.12], [C.navy, C.teal, C.gold, C.red], 200) +
      flag('vn', 1100, 190, 0.8, 150),
  };
};
