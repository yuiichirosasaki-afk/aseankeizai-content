module.exports = (L, a) => {
  const {C, floor, skyline, board, thermo, arrow, stall, person} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('ph', 1030, 540, 1.0, '#CBD5E1') + floor(540) +
      board(90, 110, 480, 240, [0.7, 0.62, 0.55, 0.42, 0.34], C.red) +
      arrow(650, 300, 0.8, 'down', C.red) + thermo(770, 540, 0.9, 0.85) +
      stall(240, 545, 0.9, C.teal) + person(380, 545, 0.9, C.navy) + person(450, 545, 0.85, C.gold),
  };
};
