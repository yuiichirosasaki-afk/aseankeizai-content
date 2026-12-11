module.exports = (L, a) => {
  const {C, floor, skyline, bank, coins, bars, route} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + skyline('ph', 1000, 540, 1.0, '#C5D0DC') + bank(190, 540, 1.2) + coins(420, 545, 6, 1) +
      bars(540, 540, 170, [0.9, 0.78], [C.gray, C.navy], 200),
  };
};
