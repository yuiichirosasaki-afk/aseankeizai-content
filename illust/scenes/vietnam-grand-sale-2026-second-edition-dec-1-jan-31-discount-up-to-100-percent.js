module.exports = (L, a) => {
  const {C, floor, skyline, shop, stall, person, tag, parcel, coins, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('vn', 1000, 440, 0.9, '#CBD5E1') + floor(440) +
      shop(80, 560, 1.1, C.red) + stall(380, 565, 0.85, C.gold) + stall(560, 565, 0.85, C.teal) +
      tag(300, 250, 1.1, -12) + tag(660, 290, 0.9, 10) +
      person(780, 565, 1, C.navy) + person(860, 568, 0.95, C.blue) + person(940, 565, 1, C.red) +
      parcel(1040, 565, 0.8, C.gold) + parcel(1110, 565, 0.7, C.red) + flag('vn', 1120, 200, 0.7, 150),
  };
};
