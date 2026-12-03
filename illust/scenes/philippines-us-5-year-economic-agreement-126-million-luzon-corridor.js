module.exports = (L, a) => {
  const {C, ground, flag, skyline, doc, stamp, route, coins, parcel, person} = L;
  return {
    sun: [1080, 130, 48],
    body: ground(480) + skyline('ph', 820, 480, 1.0, '#C5D0C0') +
      flag('ph', 560, 250, 1.0, 220) + flag('us', 400, 250, 1.0, 220) +
      doc(300, 560, 1.0, -5, 5, [0, 2]) + stamp(350, 490, 0.9) +
      route([[470, 440], [560, 400], [660, 440]], C.gold, false) +
      coins(660, 540, 5, 1.0) + parcel(520, 545, 0.9, C.gold) + person(980, 520, 1.0, C.navy),
  };
};
