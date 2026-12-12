module.exports = (L, a) => {
  const {C, ground, hills, rack, bolt, pylon, wire, person, skyline} = L;
  return {
    sun: [620, 120, 44],
    body: hills(450) + skyline('my', 1010, 450, 0.9, '#CBD5E1') + ground(450) +
      rack(90, 450, 1.0) + rack(200, 450, 1.0) + rack(310, 450, 1.0) +
      bolt(135, 205, 1.0, true) + bolt(245, 205, 1.0, false) + bolt(355, 205, 1.0, false) +
      pylon(560, 450, 1.0) + pylon(760, 450, 1.0) + wire([560, 262], [760, 262], 28) +
      person(660, 450, 1.1, C.blue, C.gold),
  };
};
