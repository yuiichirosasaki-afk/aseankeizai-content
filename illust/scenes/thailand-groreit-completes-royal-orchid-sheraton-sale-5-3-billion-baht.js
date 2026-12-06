module.exports = (L, a) => {
  const {C, skyline, floor, blocks, doc, stamp, coins, safe, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: skyline('th', 190, 530, 0.8, '#D6C9B0') + floor(530) +
      blocks(380, 530, [[0, 90, 250], [100, 70, 190], [180, 80, 310]], '#A3ADC4') +
      doc(820, 500, 1.1, -4, 5, [2]) + stamp(890, 440, 0.9) + coins(990, 530, 5, 0.9) + safe(1100, 530, 0.8),
  };
};
