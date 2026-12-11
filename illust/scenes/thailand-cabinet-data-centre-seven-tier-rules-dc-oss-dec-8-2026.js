module.exports = (L, a) => {
  const {C, floor, skyline, rack, doc, stamp, tower, signal, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + skyline('th', 180, 540, 0.9, '#B4C0D4') +
      rack(390, 540, 1) + rack(490, 540, 1) + rack(590, 540, 1) +
      doc(790, 540, 0.9, -4, 5, [1, 3]) + stamp(890, 540, 0.8) +
      tower(1000, 540, 0.9) + signal(1000, 280, 26, C.red),
  };
};
