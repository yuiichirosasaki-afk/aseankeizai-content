module.exports = (L, a) => {
  const {C, hills, ground, skyline, doc, stamp, parcel, coins, flag} = L;
  return {
    sun: [1080, 130, 46],
    body: hills(470) + ground(470) + skyline('vn', 150, 470, 0.9, '#C5CDDB') +
      doc(540, 520, 1.1, -5, 6, [1, 3]) + stamp(690, 470, 0.9) +
      parcel(780, 520, 1.0) + parcel(880, 520, 0.9, C.gold) + coins(990, 525, 4, 0.9) +
      flag('vn', 1090, 250, 0.7, 314),
  };
};
