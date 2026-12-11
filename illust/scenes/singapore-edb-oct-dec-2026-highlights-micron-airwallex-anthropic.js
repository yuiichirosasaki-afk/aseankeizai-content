module.exports = (L, a) => {
  const {C, floor, skyline, chip, rack, brain, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('sg', 170, 540, 1.0, '#CBD5E1') + floor(540) + chip(520, 454, 1.0) + rack(660, 540, 1.0) +
      brain(900, 484, 1.0) + flag('sg', 1105, 350, 1, 190),
  };
};
