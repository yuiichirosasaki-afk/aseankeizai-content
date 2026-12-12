module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, factory, pump, coins, flag} = L;
  return {
    sun: [1060, 130, 46],
    body: hills(470) + ground(470) + gasPlant(60, 530, 1.1) + factory(420, 530, 1.0, '#E9B44C') +
      coins(680, 530, 4, 0.9) + pump(840, 530, 1.1) + flag('id', 1040, 320, 1.0, 210),
  };
};
