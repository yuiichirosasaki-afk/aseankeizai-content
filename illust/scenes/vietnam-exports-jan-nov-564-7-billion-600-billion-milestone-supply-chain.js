module.exports = (L, a) => {
  const {C, skyline, sea, cship, crane, parcel, factory, bars, arrow, flag, ground} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 880, 470, 1.0, '#CBD5E1') + sea(470, [[120, 500, 140], [520, 530, 160]]) +
      crane(160, 470, 1.1, C.navy) + cship(500, 480, 1.1, 1) +
      parcel(60, 470, 0.7, C.gold) + parcel(110, 470, 0.7, C.teal) +
      bars(760, 560, 160, [0.35, 0.55, 0.8], [C.gray, C.teal, C.navy], 170) +
      arrow(700, 300, 0.7, 'up', C.red) + flag('vn', 1090, 360, 0.9, 175),
  };
};
