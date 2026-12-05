module.exports = (L, a) => {
  const {C, floor, skyline, rack, chip, barrier, magnifier, doc, person, flag, pie, warn} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(530) +
      rack(140, 540, 1.1) + rack(240, 540, 1.1) + rack(340, 540, 1.1) + chip(500, 540, 1.1) +
      barrier(590, 540, 190) + pie(860, 400, 70, 0.43, C.red) + warn(720, 380, 0.9) +
      person(660, 545, 0.95, C.navy) + magnifier(960, 520, 0.9) + flag('th', 1100, 330, 0.9, 175),
  };
};
