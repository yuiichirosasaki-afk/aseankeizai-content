module.exports = (L, a) => {
  const {C, hills, ground, skyline, blocks, plane, route, clouds, parcel, flag} = L;
  return {
    sun: [1060, 120, 44],
    body: hills(470) + ground(470, C.green) + clouds([[300, 190, 1], [840, 170, 0.9]]) +
      skyline('vn', 190, 470, 1.0) +
      blocks(880, 470, [[0, 60, 150], [70, 70, 110, C.blue], [150, 55, 180]], C.navy) +
      plane(600, 300, 1.4) +
      parcel(480, 570, 1.0, C.gold) + parcel(560, 575, 0.9, C.teal) +
      flag('vn', 80, 300, 0.8, 212.5),
  };
};
