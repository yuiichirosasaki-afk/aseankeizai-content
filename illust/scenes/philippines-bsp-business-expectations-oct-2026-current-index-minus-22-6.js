module.exports = (L, a) => {
  const {C, floor, skyline, board, thermo, arrow, person, flag, bank, coins} = L;
  return {
    sun: [1090, 130, 44],
    body: skyline('ph', 900, 530, 1, '#CBD5E1') + floor(530) +
      bank(150, 530, 1) + board(330, 150, 340, 230, [0.7, 0.62, 0.66, 0.4, 0.22], '#C0504D') +
      thermo(740, 520, 1.1, 0.8) + person(560, 545, 0.95, C.navy) + person(640, 545, 0.85, C.gold) +
      flag('ph', 1090, 360, 0.9, 170),
  };
};
