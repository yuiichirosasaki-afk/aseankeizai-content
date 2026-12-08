module.exports = (L, a) => {
  const {C, hills, ground, skyline, rack, pylon, wire, flag, crane, palm} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(470) + ground(470, C.green) + skyline('vn', 960, 470, 0.7, '#C5D0DC') +
      pylon(150, 470, 1) + pylon(380, 470, 1) + wire([150, 250], [380, 250], 30) +
      crane(500, 470, 0.5, C.gold) +
      rack(560, 470, 1) + rack(660, 470, 1) + rack(760, 470, 1) +
      flag('vn', 1100, 300, 0.7, 140) + flag('sg', 1000, 300, 0.7, 140),
  };
};
