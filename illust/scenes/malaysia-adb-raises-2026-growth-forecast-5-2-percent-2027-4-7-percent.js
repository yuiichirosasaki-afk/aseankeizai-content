module.exports = (L, a) => {
  const {C, floor, skyline, chip, bars, sprout, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + skyline('my', 1000, 540, 1.0, '#CBD5E1') + chip(230, 450, 0.9) +
      bars(430, 540, 230, [0.55, 0.7, 0.5], [C.gray, C.navy, C.blue], 230) + sprout(760, 540, 1.0) + arrow(780, 330, 0.7, 'up', C.red),
  };
};
