module.exports = (L, a) => {
  const {C, hills, ground, solar, bess, turbine, pylon, flag, arrow, clouds} = L;
  return {
    sun: [1060, 130, 52],
    body: clouds([[640, 150, 1], [900, 215, 0.8]]) + hills(470) + ground(540, C.green) +
      flag('ph', 120, 290, 1, 250) +
      solar(190, 502, 120) + solar(350, 502, 120) +
      bess(580, 540, 1) +
      turbine(780, 540, 0.95) + turbine(940, 540, 0.62) +
      pylon(1085, 540, 0.9) +
      arrow(400, 300, 0.5, 'up', C.red),
  };
};
