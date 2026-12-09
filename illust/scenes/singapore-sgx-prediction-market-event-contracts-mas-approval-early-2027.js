module.exports = (L, a) => {
  const {C, hills, ground, skyline, bank, candles, doc} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(530) + ground(530) + skyline('sg', 1060, 530, 0.85, '#CBD5E1') +
      bank(230, 530, 1.0) +
      candles(420, 300, 280, 230, [[0.3, 0.5], [0.5, 0.45], [0.45, 0.68], [0.68, 0.6], [0.6, 0.82]]) +
      doc(800, 514, 0.7, 0, 5, [1]),
  };
};
