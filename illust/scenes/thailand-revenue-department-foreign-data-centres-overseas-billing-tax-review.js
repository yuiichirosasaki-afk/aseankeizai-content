module.exports = (L, a) => {
  const {C, floor, skyline, rack, doc, magnifier, coins, stamp} = L;
  return {
    sun: [1080, 120, 44],
    body: floor(540) + skyline('th', 190, 540, 0.9, '#D6C9B0') +
      rack(450, 540, 1) + rack(550, 540, 1) +
      doc(740, 510, 0.9, -4, 5, [1]) + stamp(870, 510, 0.8) +
      coins(960, 540, 4, 0.9) + magnifier(1075, 460, 0.9),
  };
};
