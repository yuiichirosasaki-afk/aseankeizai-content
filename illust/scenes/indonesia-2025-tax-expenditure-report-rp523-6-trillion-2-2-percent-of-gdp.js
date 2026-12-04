module.exports = (L, a) => {
  const {C, hills, ground, skyline, doc, stamp, pie, coins, magnifier} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470) + skyline('id', 150, 470, 0.95, '#C5CDDB') +
      doc(560, 520, 1.2, -5, 6) + doc(680, 530, 1.1, 4, 6) + stamp(790, 480, 0.9) +
      pie(930, 280, 100, 0.08, C.red) + coins(950, 540, 5, 1) + magnifier(450, 540, 0.9),
  };
};
