module.exports = (L, a) => {
  const {C, floor, skyline, board, person, sprout, coins, factory} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('vn', 1010, 540, 1.0, '#CBD5E1') + floor(540) +
      board(90, 125, 500, 270, [0.5, 0.62, 0.78, 0.92, 0.86, 0.8], '#3E9C6A') +
      person(150, 540, 1, C.navy) + person(230, 540, 0.95, C.gold) +
      sprout(350, 500, 1.0) + coins(450, 530, 5, 0.9) + factory(660, 540, 0.85, '#E9B44C'),
  };
};
