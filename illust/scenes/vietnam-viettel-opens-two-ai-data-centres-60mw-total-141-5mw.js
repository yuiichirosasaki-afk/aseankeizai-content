module.exports = (L, a) => {
  const {C, floor, skyline, rack, tower, signal, bars, flag} = L;
  return {
    sun: [1080, 120, 44],
    body: floor(540) + skyline('vn', 200, 540, 0.85, '#B4C0D4') +
      rack(470, 540, 1) + rack(570, 540, 1) + rack(670, 540, 1) +
      tower(850, 540, 0.9) + signal(850, 250, 26, C.red) +
      bars(990, 540, 150, [0.35, 0.85], [C.navy, C.red], 240),
  };
};
