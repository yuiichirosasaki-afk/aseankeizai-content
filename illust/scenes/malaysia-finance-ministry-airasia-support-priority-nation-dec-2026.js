module.exports = (L, a) => {
  const {C, clouds, hills, ground, plane, bank, coins, doc, stamp, skyline, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: clouds([[700, 140, 1], [380, 190, 0.8]]) + hills(470) + skyline('my', 1000, 470, 1.0, '#C5D0C0') + ground(470, C.green) +
      plane(620, 250, 1.5) + bank(200, 545, 1.2) + coins(460, 560, 5, 1) + doc(640, 560, 0.9, -4, 5, [1]) + stamp(740, 550, 0.7) +
      flag('my', 1100, 300, 0.8, 212),
  };
};
