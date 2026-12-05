module.exports = (L, a) => {
  const {C, ground, skyline, plane, clouds, parcel, coins, flag, doc, stamp} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[350, 170, 1], [760, 130, 0.8]]) + ground(530) + skyline('ph', 860, 530, 1.1, '#CBD5E1') +
      plane(430, 290, 1.6) + parcel(190, 540, 1, C.gold) + parcel(260, 540, 0.9, C.red) + coins(640, 540, 4, 1) +
      doc(560, 520, 0.8, -5, 4, [1]) + flag('ph', 1090, 360, 0.9, 170),
  };
};
