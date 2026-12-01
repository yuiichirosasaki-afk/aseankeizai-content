module.exports = (L, a) => {
  const {C, floor, skyline, coins, gavel, doc, barrier, flag} = L;
  return {
    sun: [1090, 130, 46],
    body: skyline('vn', 960, 530, 1.1, '#CBD5E1') + floor(530) +
      coins(180, 520, 4, 1.1) + coins(380, 520, 10, 1.1) +
      doc(600, 440, 1.0, -4, 5, [1]) + gavel(700, 500, 0.6) +
      barrier(790, 530, 120) + flag('vn', 1090, 300, 0.8, 170),
  };
};
