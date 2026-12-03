module.exports = (L, a) => {
  const {C, floor, bell, bank, board, shop, blocks, flag, gavel} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(530) +
      blocks(70, 530, [[0, 90, 180, C.navy], [100, 80, 130], [190, 100, 210, C.navy]], '#CBD5E1') +
      shop(330, 530, 1.4, C.red) +
      board(560, 400, 340, 170, [0.85, 0.82, 0.86, 0.1, 0.45, 0.78, 0.82], C.navy, {}) +
      bell(960, 545, 1.0) + flag('my', 1090, 330, 0.9, 190),
  };
};
