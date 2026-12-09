module.exports = (L, a) => {
  const {C, floor, board, factory, flag, sprout, arrow, skyline} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + board(80, 110, 440, 230, [0.2, 0.3, 0.26, 0.5, 0.85], '#3E9C6A') +
      factory(90, 540, 1.0, '#BFE3C9') +
      flag('vn', 330, 395, 0.9, (540 - 395) / 0.9) +
      sprout(570, 500, 1) +
      arrow(740, 270, 0.8, 'up', '#3E9C6A') +
      skyline('vn', 1000, 540, 0.85, '#D3DBE5'),
  };
};
