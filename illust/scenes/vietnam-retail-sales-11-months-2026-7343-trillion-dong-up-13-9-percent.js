module.exports = (L, a) => {
  const {C, floor, skyline, shop, stall, person, parcel, coins, arrow, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 980, 530, 1.1, '#CBD5E1') + floor(530) +
      shop(170, 545, 1.2, C.red) + stall(360, 545, 0.95, C.gold) +
      person(520, 545, 0.95, C.navy) + parcel(580, 545, 0.8, C.gold) + person(650, 545, 0.85, C.teal) +
      coins(790, 540, 5, 0.9) + arrow(850, 400, 0.9, 'up', C.green) + flag('vn', 1090, 340, 0.9, 175),
  };
};
