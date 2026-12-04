module.exports = (L, a) => {
  const {C, hills, ground, floor, skyline, doc, stamp, gavel, magnifier, flag} = L;
  return {
    sun: [1080, 130, 50],
    body: hills(470) + ground(470) + skyline('vn', 120, 470, 0.9, '#C5CDDB') +
      doc(560, 520, 1.2, -6, 6) + doc(690, 530, 1.1, 5, 6, [1, 3]) + doc(820, 520, 1.1, -3, 6) +
      stamp(930, 470, 1.0) + gavel(1060, 480, 0.9) + magnifier(450, 540, 0.9) + flag('vn', 640, 230, 0.8, 140),
  };
};
