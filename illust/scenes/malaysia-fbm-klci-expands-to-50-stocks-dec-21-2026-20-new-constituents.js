module.exports = (L, a) => {
  const {C, floor, skyline, bank, pie, flag, blocks, arrow} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('my', 930, 530, 1.1, '#CBD5E1') + floor(530) +
      bank(200, 545, 1.2) +
      pie(560, 400, 95, 0.705, C.navy) +
      blocks(700, 530, [[0, 40, 90, C.gold], [50, 40, 130, C.teal], [100, 40, 70, C.gold]], '#94A3B8') +
      arrow(450, 300, 0.7, 'right', C.red) + flag('my', 1090, 360, 0.9, 175),
  };
};
