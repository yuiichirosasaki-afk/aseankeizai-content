module.exports = (L, a) => {
  const {C, floor, skyline, bank, gavel, doc, coins, flag} = L;
  return {
    sun: [1060, 130, 44],
    body: skyline('id', 930, 530, 0.85, '#CBD5E1') + floor(530) +
      bank(230, 530, 0.85) + coins(405, 530, 5, 0.9) + doc(525, 520, 1.0, -5, 5, [0, 2]) + gavel(675, 505, 0.8) +
      flag('id', 1125, 416, 0.6, 190),
  };
};
