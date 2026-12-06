module.exports = (L, a) => {
  const {C, hills, ground, bank, coins, solar, turbine, flag} = L;
  return {
    sun: [1060, 130, 50],
    body: hills(470, '#A8B9C9') + ground(470, C.green) + bank(150, 545, 1) + coins(330, 545, 6, 1) +
      solar(500, 520, 190) + solar(520, 566, 190) + turbine(830, 520, 1) + turbine(980, 535, 0.8) +
      flag('ph', 1070, 270, 0.85, 170),
  };
};
