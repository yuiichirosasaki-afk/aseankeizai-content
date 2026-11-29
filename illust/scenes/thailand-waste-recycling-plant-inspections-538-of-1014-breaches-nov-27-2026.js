module.exports = (L, a) => {
  const {C, hills, ground, factory, magnifier, warn, doc, stamp, parcel, skyline, flag} = L;
  return {
    sun: [1090, 130, 48],
    body: hills(480) + ground(480) + skyline('th', 980, 480, 1.0, '#CBD5E1') +
      factory(130, 480, 1.3) + factory(380, 480, 1.1) +
      parcel(600, 480, 1.2, C.gold) + parcel(660, 480, 1.0, C.gray) + parcel(715, 480, 1.1, C.gold) +
      magnifier(820, 420, 1.4) + warn(540, 330, 1.0) +
      doc(250, 300, 0.8, -6, 5, [1, 3]) +
      flag('th', 1060, 300, 0.9, 170),
  };
};
