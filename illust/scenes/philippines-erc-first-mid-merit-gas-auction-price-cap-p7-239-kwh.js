module.exports = (L, a) => {
  const {C, hills, ground, gasPlant, pylon, bess, turbine} = L;
  return {
    sun: [1080, 120, 46],
    body: hills(450) + ground(450, C.green) +
      gasPlant(100, 540, 1.3) + pylon(430, 585, 0.8) + bess(600, 545, 1.0) +
      turbine(900, 545, 0.9) + turbine(1050, 550, 0.7),
  };
};
