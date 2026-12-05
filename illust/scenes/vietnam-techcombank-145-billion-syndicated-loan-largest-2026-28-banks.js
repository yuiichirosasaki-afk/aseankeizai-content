module.exports = (L, a) => {
  const {C, skyline, floor, bank, bars, arrow, coins, flag} = L;
  return {
    sun: [1090, 120, 48],
    body: skyline('vn', 1000, 540, 1.0, '#CBD5E1') + floor(540) +
      bank(210, 540, 1.3) + coins(400, 540, 4, 0.9) +
      bars(540, 540, 260, [0.69, 1.0], [C.blue, C.gold], 280) +
      arrow(880, 250, 0.7, 'up', '#3E9C6A') + flag('vn', 1110, 380, 0.85, 170),
  };
};
