module.exports = (L, a) => {
  const {C, floor, shop, stall, person, parcel, coins, bars, flag} = L;
  return {
    sun: [1080, 120, 44],
    body: floor(530) + shop(60, 545, 1.0, C.blue) + stall(470, 548, 0.9, C.red) + stall(620, 550, 0.85, C.teal) +
      person(380, 545, 0.95, C.navy) + person(720, 548, 0.9, C.gold) + person(790, 548, 0.85, C.red) +
      parcel(860, 545, 1.0, C.gold) + parcel(930, 545, 0.9, C.red) + parcel(895, 500, 0.8, C.teal) +
      coins(1040, 540, 2, 0.9) +
      bars(240, 300, 120, [0.7, 0.62], [C.gold, C.gold], 120) +
      flag('id', 1080, 330, 0.8, 140),
  };
};
