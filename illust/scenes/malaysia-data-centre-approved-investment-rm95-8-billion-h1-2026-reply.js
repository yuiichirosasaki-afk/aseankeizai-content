module.exports = (L, a) => {
  const {C, ground, skyline, rack, pylon, waves, coins, flag, bolt} = L;
  return {
    sun: [1090, 130, 44],
    body: ground(530) + skyline('my', 880, 530, 1.1, '#CBD5E1') + rack(150, 540, 1.2) + rack(260, 540, 1.2) + rack(370, 540, 1.2) +
      pylon(560, 540, 1.3) + bolt(660, 440, 0.9, true) + coins(740, 540, 4, 1) + flag('my', 1090, 360, 0.9, 170),
  };
};
