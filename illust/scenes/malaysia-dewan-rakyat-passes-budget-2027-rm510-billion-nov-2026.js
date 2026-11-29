module.exports = (L, a) => {
  const {C, skyline, floor, bars, gavel, doc, stamp, coins, flag} = L;
  return {
    sun: [1090, 110, 46],
    body: skyline('my', 960, 540, 1.1, '#CBD5E1') + floor(540) +
      gavel(200, 470, 0.9) + doc(380, 520, 1.1, -5, 6, [1, 4]) + stamp(480, 510, 0.9) +
      bars(600, 540, 260, [0.55, 0.7, 0.9], [C.blue, C.blue, C.gold], 260) +
      coins(900, 540, 3, 0.8) + flag('my', 1090, 380, 0.8, 170),
  };
};
