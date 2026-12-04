module.exports = (L, a) => {
  const {C, ground, flag, skyline, shop, stall, person, bars, parcel} = L;
  return {
    sun: [1090, 130, 48],
    body: ground(480) + skyline('my', 140, 480, 1.1, '#C5D0C0') +
      shop(380, 480, 1.2, C.gold) + stall(620, 480, 1.0, C.red) + person(740, 480, 1.0, C.navy) +
      parcel(810, 480, 0.8, C.gold) + bars(880, 340, 140, [1, 0.8, 0.55], [C.blue, C.blue, C.red], 130) +
      flag('my', 1130, 200, 0.8, 120),
  };
};
