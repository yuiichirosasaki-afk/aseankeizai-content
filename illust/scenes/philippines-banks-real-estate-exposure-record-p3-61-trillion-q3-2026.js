module.exports = (L, a) => {
  const {C, floor, bank, flag, bars, skyline, arrow} = L;
  return {
    sun: [1090, 120, 44],
    body: floor(540) + bank(290, 540, 1.0) +
      flag('ph', 460, 330, 0.9, (540 - 330) / 0.9) +
      bars(560, 540, 150, [0.35, 0.5, 0.65, 0.9], [C.navy, C.navy, C.navy, C.red], 260) +
      arrow(635, 180, 0.7, 'up', C.red) +
      skyline('ph', 940, 540, 0.95, '#CBD5E1'),
  };
};
