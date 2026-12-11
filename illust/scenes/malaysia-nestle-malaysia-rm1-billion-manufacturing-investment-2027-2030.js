module.exports = (L, a) => {
  const {C, floor, skyline, factory, parcel, coins, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + skyline('my', 1000, 540, 0.95, '#CBD5E1') + factory(210, 540, 1.2, '#E9B44C') + factory(430, 540, 0.9, '#9CA3AF') +
      parcel(640, 540, 1.0) + parcel(720, 540, 0.9, C.gold) + coins(820, 545, 5, 1) + flag('my', 880, 330, 0.7, 300),
  };
};
