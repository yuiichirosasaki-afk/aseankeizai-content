module.exports = (L, a) => {
  const {C, hills, ground, pylon, bess, doc, stamp, coins, flag} = L;
  return {
    sun: [1040, 130, 52],
    body: hills(470) + ground(470) + pylon(150, 560, 1.2) + pylon(400, 560, 1.2) + bess(620, 550, 0.9) +
      doc(880, 480, 0.9, -4, 5, [1]) + stamp(950, 500, 0.8) + coins(1040, 550, 5, 0.9) +
      flag("vn", 1100, 250, 0.8, 170),
  };
};
