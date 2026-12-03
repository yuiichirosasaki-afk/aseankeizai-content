module.exports = (L, a) => {
  const {C, ground, hills, pylon, wire, bess, solar, turbine, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(450) + ground(510) + turbine(200, 510, 1.1) + pylon(420, 510, 1.2) + pylon(760, 510, 1.2) +
      wire([420, 330], [760, 330], 28) + bess(590, 520, 1.3) + solar(900, 520, 200) + flag('ph', 1110, 330, 0.9, 170),
  };
};
