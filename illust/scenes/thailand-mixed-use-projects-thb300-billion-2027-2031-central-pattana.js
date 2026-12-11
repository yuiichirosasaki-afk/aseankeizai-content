module.exports = (L, a) => {
  const {C, floor, skyline, blocks, bars, crane} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + skyline('th', 150, 540, 0.9, '#CBD5E1') +
      blocks(380, 540, [[0, 80, 230], [90, 70, 300], [170, 90, 200], [270, 60, 260]], '#8D97A8') +
      bars(740, 540, 240, [0.35, 0.7, 1.0], [C.teal, C.blue, C.gold], 230) + crane(1060, 540, 1.2),
  };
};
