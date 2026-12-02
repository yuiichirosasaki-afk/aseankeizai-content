module.exports = (L, a) => {
  const {C, ground, skyline, rack, pylon, wire, bulb, barrier, flag, solar} = L;
  return {
    sun: [1090, 130, 44],
    body: ground(520) + skyline('my', 960, 520, 0.9, '#CBD5E1') +
      rack(200, 520, 1.3) + rack(330, 520, 1.3) + barrier(440, 440, 150) +
      pylon(680, 520, 1.2) + pylon(860, 520, 1.2) + wire([680, 300], [860, 300], 20) +
      bulb(540, 380, 1.0) + solar(100, 520, 80) +
      flag('my', 1040, 250, 0.9, 150),
  };
};
