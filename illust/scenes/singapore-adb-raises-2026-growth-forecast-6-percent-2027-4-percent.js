module.exports = (L, a) => {
  const {C, floor, skyline, bank, board, arrow, coins} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + skyline('sg', 990, 540, 0.85, '#CBD5E1') + bank(200, 545, 1.2) +
      board(400, 380, 280, 150, [0.3, 0.4, 0.5, 0.6, 0.75, 0.85], C.navy, {}) + arrow(740, 340, 0.7, 'up', C.red) + coins(745, 545, 5, 1),
  };
};
