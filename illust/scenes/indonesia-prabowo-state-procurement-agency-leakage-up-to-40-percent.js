module.exports = (L, a) => {
  const {C, floor, skyline, doc, stamp, coins, parcel, magnifier, house, flag, person, arrow} = L;
  return {
    sun: [1100, 120, 46],
    body: floor(540) + skyline('id', 960, 540, 1.1, '#CBD5E1') +
      house(160, 540, 1.1, true) + parcel(300, 540, 1.0, C.gold) + parcel(380, 540, 0.9, C.red) +
      doc(520, 520, 1.0, -5, 6, [1, 4]) + stamp(580, 440, 1.0) + magnifier(700, 400, 1.0) +
      coins(780, 540, 5, 0.9) + arrow(820, 280, 0.6, 'down', C.red) +
      person(450, 540, 1, C.navy) + flag('id', 1090, 330, 0.8, 160),
  };
};
