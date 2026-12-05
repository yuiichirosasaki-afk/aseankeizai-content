module.exports = (L, a) => {
  const {C, ground, skyline, bank, bell, doc, stamp, flag, candles} = L;
  return {
    sun: [1090, 130, 44],
    body: ground(530) + skyline('id', 880, 530, 1.0, '#CBD5E1') + bank(300, 540, 1.5) + bell(560, 540, 1) +
      doc(680, 520, 0.9, -6, 4, [1]) + stamp(740, 540, 0.9) + flag('id', 1090, 360, 0.9, 170),
  };
};
