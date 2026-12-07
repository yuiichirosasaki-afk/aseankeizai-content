module.exports = (L, a) => {
  const {C, sea, floor, skyline, cship, crane, parcel, chip, bars, flag, arrow, route} = L;
  return {
    sun: [1080, 130, 52],
    body: sea(420, [[140, 500, 70], [420, 520, 60], [700, 505, 80], [980, 530, 70]]) +
      skyline('vn', 150, 420, 0.9, '#CBD5E1') + floor(560) +
      crane(300, 440, 0.9, C.red) + parcel(380, 540, 0.9, C.gold) + parcel(440, 540, 0.8, C.red) + chip(120, 530, 0.9) +
      cship(640, 470, 1.0, 1) +
      route([[330, 330], [600, 230], [900, 330]], C.navy, true) +
      bars(930, 560, 150, [0.45, 0.6, 0.8, 0.95], [C.gray, C.gray, C.teal, C.teal], 230) +
      arrow(1090, 330, 0.7, 'up', C.teal) + flag('vn', 560, 190, 0.8, 140),
  };
};
