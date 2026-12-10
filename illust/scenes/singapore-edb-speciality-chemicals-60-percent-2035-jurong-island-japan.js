module.exports = (L, a) => {
  const {C, hills, ground, factory, gasPlant, chip, cship, arrow, flag, clouds} = L;
  // 地面 y=540。旗は y=330, s=0.8, pole=262.5 → 540
  return {
    sun: [1090, 120, 44],
    body: hills(470) + clouds([[640, 130, 1]]) + ground(540) +
      factory(90, 540, 1.1, C.gold) +
      gasPlant(430, 540, 0.95) +
      chip(760, 466, 0.8, C.deep) +
      arrow(930, 486, 0.9, 'up', C.gold) +
      flag('sg', 1040, 330, 0.8, 262.5),
  };
};
