module.exports = (L, a) => {
  const {C, floor, skyline, bank, doc, bars, flag} = L;
  return {
    sun: [1060, 130, 44],
    body: skyline('id', 910, 530, 0.9, '#CBD5E1') + floor(530) +
      bank(230, 530, 0.85) + doc(445, 520, 1.0, 5, 5, [1, 3]) +
      bars(562, 530, 140, [0.95, 0.5, 0.2, 0.15], [C.navy, C.blue, C.blue, C.gold], 200) +
      flag('id', 1125, 416, 0.6, 190),
  };
};
