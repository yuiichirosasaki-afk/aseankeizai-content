module.exports = (L, a) => {
  const {C, hills, ground, skyline, shop, coins, person, doc, flag, stall} = L;
  return {
    sun: [1090, 130, 50],
    body: hills(450) + ground(520) +
      skyline('th', 960, 520, 0.9, '#C5D0C0') +
      shop(180, 520, 1.0, C.teal) + shop(360, 520, 1.0, C.blue) + shop(540, 520, 1.0, C.navy) +
      person(680, 520, 1.0, C.navy) +
      coins(760, 520, 4, 1.0) +
      flag('th', 1100, 330, 0.7, 270),
  };
};
