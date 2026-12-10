module.exports = (L, a) => {
  const {C, hills, ground, bess, pylon, wire, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(500, C.green) +
      flag('ph', 60, 200, 1, 300) +
      bess(130, 500, 1.5) + bess(430, 500, 1.5) +
      pylon(830, 500, 1.1) + pylon(1060, 500, 1.1) + wire([830, 335], [1060, 335], 22),
  };
};
