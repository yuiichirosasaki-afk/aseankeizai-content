module.exports = (L, a) => {
  const {C, hills, ground, skyline, factory, coins, bars, arrow, flag, crane, parcel, clouds} = L;
  // 地面 y=540。旗は y=340, s=0.8, pole=250 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[600, 120, 1]]) + ground(540) +
      skyline('vn', 120, 540, 0.8, '#CBD5E1') +
      factory(320, 540, 1.0, C.gold) +
      crane(700, 540, 0.9, C.navy) + parcel(800, 540, 0.9, C.gold) +
      coins(560, 540, 6, 1.0) +
      bars(900, 540, 150, [0.3, 0.5, 0.7, 0.95], [C.teal, C.teal, C.navy, C.gold], 180) +
      flag('vn', 1110, 340, 0.8, 250),
  };
};
