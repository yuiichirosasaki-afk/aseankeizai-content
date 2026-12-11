module.exports = (L, a) => {
  const {C, ground, hills, clouds, skyline, rack, chip, brain, flag, coins, tower, signal} = L;
  // 地面 y=540。ラック4台(幅90、高200)を x=420,530,640,750 に並べる。ラックの下端=540。
  return {
    sun: [1060, 130, 54],
    body: hills(500, '#A8B9C9') + ground(540, '#C9D3C0') + clouds([[720, 110, 1], [900, 190, 0.8]]) +
      skyline('sg', 250, 540, 0.8, '#B9C6D6') +
      rack(420, 540, 1) + rack(530, 540, 1) + rack(640, 540, 1) + rack(750, 540, 1) +
      brain(940, 330, 0.8) + chip(1050, 485, 0.5) +
      flag('sg', 1110, 300, 0.7, (540 - 300) / 0.7),
  };
};
